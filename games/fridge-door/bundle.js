var D1=Object.defineProperty;var Zt=(e,t,n)=>()=>{if(n)throw n[0];try{return e&&(t=e(e=0)),t}catch(a){throw n=[a],a}};var P1=(e,t)=>{for(var n in t)D1(e,n,{get:t[n],enumerable:!0})};function Qo(e,t,n){e=Math.max(1,Math.round(+e||0)),t=Math.max(1,Math.round(+t||0));let a=n!==void 0&&n>0?+n:Math.min(e,t)/360,r=`${e}x${t}@${a}`,o=Jo.get(r);if(o)return o;let s=e*t/230400;return o=Object.freeze({w:e,h:t,k:a,area:s,px:(i,l=1)=>i===0?0:Math.sign(i)*Math.max(l,Math.round(Math.abs(i)*a)),len:i=>i*a,count:(i,l=1)=>Math.max(l,Math.round(i*s)),fx:i=>Math.round(i*e),fy:i=>Math.round(i*t)}),Jo.size>64&&Jo.clear(),Jo.set(r,o),o}function ei(e,t,n){let a=Qo(e,t,n);if(!sn[1]&&sn[0]>0&&a.k!==1&&!sn[2]){sn[2]=1;let r=`setFrame(${a.w}, ${a.h}): the frame was asked ${sn[0]} time(s) before it was set, and answered 640 \xD7 360 (unit 1): whatever was built then (kits, figures, feel tables at a module's top level) took its size DEFAULTS at that size and keeps them; this frame's unit is ${Math.round(a.k*1e3)/1e3}. Call setFrame(w, h) FIRST in the module (createApp calls it too, but only when it runs)`;G1.push(r),typeof console<"u"&&console.warn(`[pixelcore] ${r}`)}return sn[1]=1,P0=a,P0}function F0(){return sn[1]||sn[0]++,P0}function Ac(){return P0}function dt(e){if(e==null)return sn[1]||sn[0]++,P0;if(typeof e=="number")return e>0?Qo(P0.w,P0.h,e):P0;if(Array.isArray(e)||ArrayBuffer.isView(e)){let t=e;return t.length>=2&&t[0]>0&&t[1]>0?ks(t[0],t[1]):P0}if(typeof e!="object"&&typeof e!="function")return P0;if(typeof e.px=="function"&&typeof e.k=="number")return e;if(e.unit!==void 0&&e.unit!==null&&e.unit!==e&&typeof e.unit!="function"){let t=e.unit;if(typeof t!="number"||t>0)return dt(t)}return e.view&&e.view!==e&&typeof e.view=="object"&&e.view.length>=2?dt(e.view):e.viewW>0&&e.viewH>0?ks(e.viewW,e.viewH):typeof e.width=="number"&&typeof e.height=="number"&&e.width>0&&e.height>0&&e.albedo===void 0?ks(e.width,e.height):(sn[1]||sn[0]++,P0)}function Wt(e,t){return!(e>0)||!(t>0)?(sn[1]||sn[0]++,P0.k):e===P0.w&&t===P0.h?P0.k:Math.min(e,t)/360}function sa(e,t,n,a){let r=dt(n),o=r.k,s={...e};if(o===1)return s;for(let i of t){let l=s[i];typeof l=="number"?s[i]=l*o:Array.isArray(l)&&(s[i]=l.map(c=>typeof c=="number"?c*o:c))}if(a)for(let i of a){let l=s[i];typeof l=="number"?s[i]=r.px(l):Array.isArray(l)&&(s[i]=l.map(c=>typeof c=="number"?r.px(c):c))}return s}var Jo,P0,sn,G1,ks,nt=Zt(()=>{Jo=new Map;P0=Qo(640,360),sn=new Int32Array(3),G1=[];ks=(e,t)=>Math.round(e)===P0.w&&Math.round(t)===P0.h?P0:Qo(e,t)});function Oc(e){let t=e.getContext("webgl2",{alpha:!1,antialias:!1,depth:!1,stencil:!1,premultipliedAlpha:!1,preserveDrawingBuffer:!1,powerPreference:"high-performance",desynchronized:!0});if(!t)throw new Error("WebGL2 is required but not available");let n=t.getExtension("EXT_color_buffer_float"),a=t.getExtension("EXT_color_buffer_half_float"),r=t.getExtension("OES_texture_float_linear"),o=t.getExtension("WEBGL_debug_renderer_info"),s={floatTargets:!!(n||a),floatLinear:!!r,maxTextureSize:t.getParameter(t.MAX_TEXTURE_SIZE),maxDrawBuffers:t.getParameter(t.MAX_DRAW_BUFFERS),renderer:String(o?t.getParameter(o.UNMASKED_RENDERER_WEBGL):t.getParameter(t.RENDERER)),software:!1,timerExt:t.getExtension("EXT_disjoint_timer_query_webgl2")};return s.software=/swiftshader|llvmpipe|softpipe|software|basic render/i.test(s.renderer),t.pixelStorei(t.UNPACK_ALIGNMENT,1),t.pixelStorei(t.PACK_ALIGNMENT,1),Ic(t),{gl:t,caps:s}}function Ic(e){let t=ri.get(e);if(t)return t.bytes=0,t.sizes=new WeakMap,t.kinds.clear(),t;let n=t={bytes:0,sizes:new WeakMap,kinds:new Map};ri.set(e,n);let a=r=>{let o=e[r].bind(e);try{e[r]=s=>{if(s){let i=n.sizes.get(s);if(i){n.bytes-=i.b,n.sizes.delete(s);let l=n.kinds.get(i.k);l&&(l.n--,l.bytes-=i.b,l.n<=0&&n.kinds.delete(i.k))}}o(s)}}catch{}};return a("deleteTexture"),a("deleteRenderbuffer"),n}function W1(e,t){switch(t){case e.RGBA16F:case e.RGBA16UI:case e.RGBA16I:return 8;case e.RGBA32F:return 16;case e.R8:return 1;case e.RG8:case e.R16F:return 2;case e.RGB8:return 3;default:return 4}}function Uc(e,t,n,a){let r=ri.get(e)||Ic(e);r.sizes.set(t,{b:n,k:a}),r.bytes+=n;let o=r.kinds.get(a);o?(o.n++,o.bytes+=n):r.kinds.set(a,{n:1,bytes:n})}function X1(e,t){switch(t){case e.RGBA8:return"RGBA8";case e.RGBA16F:return"RGBA16F";case e.RGBA16UI:return"RGBA16UI";case e.RG8:return"RG8";case e.R8:return"R8";case e.RG16F:return"RG16F";case e.R16F:return"R16F";case e.RGBA32F:return"RGBA32F";case e.R11F_G11F_B10F:return"R11F_G11F_B10F";case e.RGB8:return"RGB8";default:return"0x"+t.toString(16)}}function Cc(e){let t=ri.get(e);return t?t.bytes:0}function Et(e,t,n,a="program"){let r=zc(e,e.VERTEX_SHADER,t,a+".vs"),o=zc(e,e.FRAGMENT_SHADER,n,a+".fs"),s=e.createProgram();if(e.attachShader(s,r),e.attachShader(s,o),e.linkProgram(s),!e.getProgramParameter(s,e.LINK_STATUS)){let u=e.getProgramInfoLog(s);throw e.deleteProgram(s),new Error(`[gl] link failed for ${a}: ${u}`)}e.deleteShader(r),e.deleteShader(o);let i={},l={},c=e.getProgramParameter(s,e.ACTIVE_UNIFORMS);for(let u=0;u<c;u++){let d=e.getActiveUniform(s,u);if(!d)continue;let p=d.name.replace(/\[0\]$/,""),g=e.getUniformLocation(s,d.name);i[p]=g,l[p]=V1(e,d.type,d.size,g)}let f={},h=e.getProgramParameter(s,e.ACTIVE_ATTRIBUTES);for(let u=0;u<h;u++){let d=e.getActiveAttrib(s,u);d&&(f[d.name]=e.getAttribLocation(s,d.name))}return{program:s,loc:i,attr:f,use(){e.useProgram(s)},set(u){for(let d in u){let p=l[d];p&&p(u[d])}}}}function Pc(e,t){Dc.set(e,t||"")}function zc(e,t,n,a){let r=e.createShader(t),o=Dc.get(e);if(o){let s=/^\s*#version[^\n]*\n/.exec(n);s&&(n=s[0]+o+(o.endsWith(`
`)?"":`
`)+n.slice(s[0].length))}if(e.shaderSource(r,n),e.compileShader(r),!e.getShaderParameter(r,e.COMPILE_STATUS)){let s=e.getShaderInfoLog(r)||"",i=n.split(`
`).map((l,c)=>String(c+1).padStart(4)+": "+l).join(`
`);throw e.deleteShader(r),new Error(`[gl] compile failed for ${a}:
${s}
${i}`)}return r}function V1(e,t,n,a){let r=n>1;switch(t){case e.FLOAT:return r?o=>e.uniform1fv(a,o):o=>e.uniform1f(a,o);case e.FLOAT_VEC2:return o=>e.uniform2fv(a,o);case e.FLOAT_VEC3:return o=>e.uniform3fv(a,o);case e.FLOAT_VEC4:return o=>e.uniform4fv(a,o);case e.INT:case e.BOOL:return r?o=>e.uniform1iv(a,o):o=>e.uniform1i(a,o);case e.INT_VEC2:case e.BOOL_VEC2:return o=>e.uniform2iv(a,o);case e.INT_VEC3:case e.BOOL_VEC3:return o=>e.uniform3iv(a,o);case e.INT_VEC4:case e.BOOL_VEC4:return o=>e.uniform4iv(a,o);case e.FLOAT_MAT2:return o=>e.uniformMatrix2fv(a,!1,o);case e.FLOAT_MAT3:return o=>e.uniformMatrix3fv(a,!1,o);case e.FLOAT_MAT4:return o=>e.uniformMatrix4fv(a,!1,o);case e.SAMPLER_2D:case e.SAMPLER_3D:case e.SAMPLER_2D_ARRAY:case e.INT_SAMPLER_2D:case e.UNSIGNED_INT_SAMPLER_2D:{let o=t===e.SAMPLER_3D?e.TEXTURE_3D:t===e.SAMPLER_2D_ARRAY?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D;return s=>{if(typeof s=="number"){e.uniform1i(a,s);return}e.activeTexture(e.TEXTURE0+s.unit),e.bindTexture(s.target||o,s.tex),e.uniform1i(a,s.unit)}}default:return()=>{throw new Error("[gl] unsupported uniform type 0x"+t.toString(16))}}}function Qt(e,t){let n=e.createTexture(),a=t.depth?e.TEXTURE_3D:e.TEXTURE_2D,r=t.internalFormat??e.RGBA8,o=t.format??e.RGBA,s=t.type??e.UNSIGNED_BYTE,i=t.filter??e.NEAREST,l=t.wrap??e.CLAMP_TO_EDGE;return e.bindTexture(a,n),t.depth?(e.texImage3D(a,0,r,t.width,t.height,t.depth,0,o,s,t.data??null),e.texParameteri(a,e.TEXTURE_WRAP_R,l)):e.texImage2D(a,0,r,t.width,t.height,0,o,s,t.data??null),e.texParameteri(a,e.TEXTURE_MIN_FILTER,i),e.texParameteri(a,e.TEXTURE_MAG_FILTER,i),e.texParameteri(a,e.TEXTURE_WRAP_S,l),e.texParameteri(a,e.TEXTURE_WRAP_T,l),Uc(e,n,t.width*t.height*(t.depth||1)*W1(e,r),`${t.width}x${t.height}${t.depth?"x"+t.depth:""} ${X1(e,r)}`),n}function yt(e,t){let n=t.attachments??[{}],a=e.createFramebuffer();e.bindFramebuffer(e.FRAMEBUFFER,a);let r=n.map((l,c)=>{let f=Qt(e,{width:t.width,height:t.height,...l});return e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+c,e.TEXTURE_2D,f,0),f}),o=null;t.depth&&(o=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,o),e.renderbufferStorage(e.RENDERBUFFER,e.DEPTH_COMPONENT24,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.RENDERBUFFER,o),o&&Uc(e,o,t.width*t.height*4,`${t.width}x${t.height} depth`));let s=e.checkFramebufferStatus(e.FRAMEBUFFER);if(s!==e.FRAMEBUFFER_COMPLETE)throw new Error("[gl] framebuffer incomplete: 0x"+s.toString(16));e.bindFramebuffer(e.FRAMEBUFFER,null);let i=r.map((l,c)=>e.COLOR_ATTACHMENT0+c);return{fbo:a,tex:r,depth:o,width:t.width,height:t.height,bind(){e.bindFramebuffer(e.FRAMEBUFFER,a),e.viewport(0,0,t.width,t.height),e.drawBuffers(i)},dispose(){e.deleteFramebuffer(a),r.forEach(l=>e.deleteTexture(l)),o&&e.deleteRenderbuffer(o)}}}function zt(e){e.bindVertexArray(null),e.drawArrays(e.TRIANGLES,0,3)}function On(e,t){return t.floatTargets?{internalFormat:e.RGBA16F,format:e.RGBA,type:e.HALF_FLOAT}:{internalFormat:e.RGBA8,format:e.RGBA,type:e.UNSIGNED_BYTE}}function jc(e,t){let a=t.timerExt,r={},o=[],s=[],i=[],l=null;return{results:r,get pendingCount(){return s.length},get poolSize(){return o.length},begin(c){if(!a||l||s.length>=64)return;let f=o.length?o.pop():e.createQuery();if(!f)return;e.beginQuery(a.TIME_ELAPSED_EXT,f),l=f;let h=i.length?i.pop():{name:"",q:null};h.name=c,h.q=f,s.push(h)},end(){!a||!l||(e.endQuery(a.TIME_ELAPSED_EXT),l=null)},poll(){if(!a||s.length===0)return r;let c=e.getParameter(a.GPU_DISJOINT_EXT),f=0;for(let h=0;h<s.length;h++){let u=s[h],d=u.q;d!==l&&e.getQueryParameter(d,e.QUERY_RESULT_AVAILABLE)?(c||(r[u.name]=e.getQueryParameter(d,e.QUERY_RESULT)/1e6),o.push(d),u.q=null,i.push(u)):s[f++]=u}return s.length=f,r},dispose(){l&&(e.endQuery(a.TIME_ELAPSED_EXT),l=null);for(let c of s)c.q&&e.deleteQuery(c.q);for(let c of o)e.deleteQuery(c);s.length=0,o.length=0,i.length=0}}}var ri,Bt,Dc,V0=Zt(()=>{ri=new WeakMap;Bt=`#version 300 es
precision highp float;
out vec2 v_uv;
void main() {
  vec2 p = vec2(float((gl_VertexID << 1) & 2), float(gl_VertexID & 2));
  v_uv = p;
  gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0);
}`;Dc=new WeakMap});function Xa(e){if(typeof e=="number"){if(!(e>=0&&e<32))throw new RangeError(`materialId: id ${e} is outside 0..31`);return e|0}if(!e)return 0;let t=oi(e.receive,1,2),n=oi(e.gloss,0,1),a=oi(e.transl,0,1),r=oi(e.reflect,0,1),o=t+n*64+a*64*32+r*64*32*32+(e.unlit?2048*32*32:0),s=Bc.get(o);if(s!==void 0)return s;if(Wr>=32)throw new RangeError("materialId: more than 32 distinct materials (light props are held in 1/16 steps: merge the ones that differ by less)");let i=Wr++,l=i*8;return la[l]=t/Wa,la[l+1]=n/Wa,la[l+2]=a/Wa,la[l+3]=r/Wa,la[l+4]=e.unlit?1:0,Bc.set(o,i),Hc++,i}function Kc(){for(let e=1;e<Wr;e++)if(la[e*8+4]>.5)return!0;return!1}function Ns(e=new Uint8Array(256)){for(let t=0;t<32;t++){let n=t*8,a=la,r=t<Wr;e[t*4]=Math.round((r?a[n]:1)*112),e[t*4+1]=Math.round(a[n+1]*255),e[t*4+2]=Math.round(a[n+2]*255),e[t*4+3]=Math.round(a[n+3]*255);let o=(32+t)*4;e[o]=a[n+4]>.5?255:0,e[o+1]=0,e[o+2]=0,e[o+3]=0}return e}var Gc,la,Wa,Bc,Wr,Hc,oi,ii,Ls,ca=Zt(()=>{Gc=2.2767857142857144,la=new Float32Array(256);la[0]=1;Wa=16,Bc=new Map([[Wa,0]]),Wr=1,Hc=1,oi=(e,t,n)=>{let a=e==null?t:+e;return Math.max(0,Math.min(n*Wa,Math.round((a===a?a:t)*Wa)))};ii=()=>Wr,Ls=()=>Hc});function Vr(e=Xr,t={}){let n=[];for(let b of Object.keys(e)){let w=e[b];if(!w||typeof w.z!="number"||!(w.z>0&&w.z<=1))throw new Error(`depth band ${b}: z must be in (0, 1]`);n.push({name:b,z:w.z,parallax:typeof w.parallax=="number"?w.parallax:1})}for(let b of Y1)if(!n.some(w=>w.name===b))throw new Error(`depth model needs a ${b} band`);n.sort((b,w)=>b.z-w.z);let a={},r={};for(let b of n)a[b.name]=b.z,r[b.name]=b.parallax;let o=a.WALL,s=a.FRONT,i=n.filter(b=>b.z>o&&b.parallax!==1&&b.z<.97),l=n.filter(b=>b.z>=.97),c=i.length?i[i.length-1].z:o,f=(b,w)=>(b+w)/2,h=t.bgStart??(i.length?f(o,i[0].z):f(o,1)),u=i.length>1?f(i[0].z,i[1].z):2,d=i.length>2?f(i[1].z,i[2].z):2,p=[];for(let b=0;b<n.length;b++){let w=n[b],E=n[b+1];if(!E){p.push([1/0,w.parallax]);break}E.parallax!==w.parallax&&p.push([f(w.z,E.z),w.parallax])}let g=b=>{for(let[w,E]of p)if(b<w)return E;return p[p.length-1][1]},y=T0(p[p.length-1][1]);for(let b=p.length-2;b>=0;b--)y=`(z) < ${T0(p[b][0])} ? ${T0(p[b][1])} : ${y}`;let M={playMin:t.playMin??s-.05,playMax:t.playMax??o,behind:t.behind??o+.02,frameZ:t.frameZ??.18,fullFg:t.fullFg??s-.02,skyZ:t.skyZ??.97,airZ:t.airZ??.5,tol:t.tol??.045},S=Math.round(a.HERO*255),x=Math.round(a.ACTOR*255),m=[`#define Z_FRONT ${T0(s)}`,`#define Z_WALL ${T0(o)}`,`#define Z_FAR ${T0(c)}`,`#define Z_SURFACE ${T0(a.SURFACE)}`,`#define PLAY_Z_MIN ${T0(M.playMin)}`,`#define PLAY_Z_MAX ${T0(M.playMax)}`,`#define Z_BEHIND ${T0(M.behind)}`,`#define Z_FRAME ${T0(M.frameZ)}`,`#define Z_FULL_FG ${T0(M.fullFg)}`,`#define Z_BG_START ${T0(h)}`,`#define Z_BG_SPLIT1 ${T0(u)}`,`#define Z_BG_SPLIT2 ${T0(d)}`,`#define Z_AIR ${T0(M.airZ)}`,`#define CLS_TOL ${T0(M.tol)}`,`#define ZB_ACTOR_MIN ${T0(S-1)}`,`#define ZB_ACTOR_MAX ${T0(x+1)}`,`#define ZB_HERO_MAX ${T0(S+1.5)}`,`#define PARALLAX_OF(z) (${y})`].join(`
`)+`
`;return Object.freeze({Z:Object.freeze(a),PARALLAX:Object.freeze(r),bands:Object.freeze(n),...M,bgStart:h,bgSplit1:u,bgSplit2:d,far:c,zToByte:l0,byteToZ:Z1,parallaxOf:g,glsl:m,parallaxGlsl:y})}var Xr,Y1,T0,fa,l0,Z1,h0,g0,Mx,wx,gx,o0=Zt(()=>{Xr=Object.freeze({NEAR:{z:.06,parallax:1.25},FORE:{z:.14,parallax:1.1},FRONT:{z:.3},HERO:{z:.36},ACTOR:{z:.38},SURFACE:{z:.42},PROP:{z:.46},WALL:{z:.56},BG1:{z:.68,parallax:.75},BG2:{z:.8,parallax:.5},BG3:{z:.92,parallax:.25},SKY:{z:1,parallax:.05}}),Y1=["FRONT","HERO","ACTOR","SURFACE","WALL"],T0=e=>Number.isInteger(e)?e.toFixed(1):String(e),fa=.97,l0=e=>Math.max(1,Math.min(255,Math.round(e*255))),Z1=e=>e/255;h0=Vr(),g0=h0.Z,Mx=h0.PARALLAX,wx=h0.playMin,gx=h0.playMax});var L0,si,In,Ea,li,ci,ha,fi,Un=Zt(()=>{L0=`#version 300 es
precision highp float;
precision highp int;
precision highp sampler2D;
precision mediump sampler3D;
`,si=`
// depth defines: see depth.js (Z_FRONT, Z_WALL, PLAY_Z_MIN, PLAY_Z_MAX, \u2026)
`,In=`
vec3 srgbToLinear(vec3 c) {
  return mix(c / 12.92, pow((c + 0.055) / 1.055, vec3(2.4)), step(vec3(0.04045), c));
}
vec3 linearToSrgb(vec3 c) {
  c = max(c, vec3(0.0));
  return mix(c * 12.92, 1.055 * pow(c, vec3(1.0 / 2.4)) - 0.055, step(vec3(0.0031308), c));
}
float luma(vec3 c) { return dot(c, vec3(0.2126, 0.7152, 0.0722)); }
`,Ea=`
const int BAYER4[16] = int[16](0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5);
float bayer4(ivec2 p) { return (float(BAYER4[(p.y & 3) * 4 + (p.x & 3)]) + 0.5) / 16.0; }
`,li=`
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
`,ci=`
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
`,ha=`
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
`,fi=`
vec2 homeView(vec2 lp, vec2 par, vec2 range, out vec2 homeCam) {
  homeCam = clamp((lp - VIEW_HALF) / max(par, vec2(1.0e-3)), vec2(0.0), range);
  return lp - homeCam * par;
}
`});var zs,Wc,hi,ui,di,Xc,Os,Is,Vc,Yc,Zc,qc=Zt(()=>{Un();zs=0,Wc=1,hi=2,ui=3,di=4,Xc=5,Os=6,Is=7,Vc=`
#define T_RECT 0
#define T_RECT_ROT 1
#define T_LINE 2
#define T_CAPSULE 3
#define T_CIRCLE 4
#define T_ELLIPSE 5
#define T_QUAD 6
#define T_TRI 7
`,Yc=`#version 300 es
precision highp float;
precision highp int;
${Vc}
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
`,Zc=`${L0}
${Vc}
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
${ci}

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
`});function tn(e){let t={...e},n=0;e.z!==void 0&&(n|=xr,t._zb=l0(e.z)),e.occ!==void 0&&(n|=Jr,t._occ=Mr(e.occ)),e.emis!==void 0&&(n|=Qr,t._emis=Mr(e.emis)),e.shade!==void 0&&(n|=eo,t._shade=e.shade==="round"?1:e.shade==="bevel"?2:0),e.outline!==void 0&&(n|=to,t._outline=e.outline===null||e.outline===!1||e.outline<0?-1:e.outline|0);let a=td(e);return a!==-2&&(n|=no,t._egi=a),e.mat!==void 0&&(n|=ao,t._mat=Xa(e.mat)),t._m=n,Object.freeze(t)}var q1,xi,Yr,dr,Zr,$1,Us,Ra,yr,ln,Mr,J1,Q1,pr,qr,Mn,$r,pi,ua,wn,da,mi,pa,mr,Fa,$c,ed,td,xr,Jr,Qr,eo,to,no,ao,Cs,Va,yi,Y0=Zt(()=>{ca();V0();o0();qc();q1=l0(g0.ACTOR),xi=12,Yr=xi*4,dr=64<<16,Zr=8388608,$1=16<<24,Us=32<<24,Ra=.75,yr=6,ln=(e,t)=>e>>16&255|e&65280|(e&255)<<16|t<<24,Mr=e=>e===!0?255:e<0?0:e>255?255:e|0,J1=e=>{let t=e.z;return t!==void 0?l0(t):-1},Q1=e=>{let t=e.emis;return t!==void 0?Mr(t):-1},pr=new Float64Array(2),qr=0,Mn=1,$r=2,pi=3,ua=4,wn=5,da=6,mi=7,pa=8,mr=9,Fa=10,$c=14,ed=e=>1+Math.round((e<0?0:e>255?255:e)*$c/255),td=e=>e.emisGI!==void 0?e.emisGI===null||e.emisGI===!1||e.emisGI<0?-1:e.emisGI>255?255:e.emisGI|0:e.noGI!==void 0?e.noGI?0:-1:-2,xr=1,Jr=2,Qr=4,eo=8,to=16,no=32,ao=64;Cs=class{constructor(t){this._m=0,this._zb=0,this._occ=0,this._emis=0,this._shade=0,this._outline=-1,this._egi=-1,this._mat=0,this._v=new Float64Array(3),this._sh="flat",this._ol=null,this._eg=null,t&&(t.z!==void 0&&(this.z=t.z),t.occ!==void 0&&(this.occ=t.occ),t.emis!==void 0&&(this.emis=t.emis),t.shade!==void 0&&(this.shade=t.shade),t.outline!==void 0&&(this.outline=t.outline),t.mat!==void 0&&(this.mat=t.mat),t.emisGI!==void 0?this.emisGI=t.emisGI:t.noGI!==void 0&&(this.noGI=t.noGI))}get z(){return this._m&xr?this._v[0]:void 0}set z(t){if(t===void 0){this._m&=~xr;return}this._m|=xr,this._v[0]=t,this._zb=l0(t)}get zb(){return this._zb}set zb(t){this._m|=xr,this._zb=t|0,this._v[0]=(t|0)/255}get mat(){return this._m&ao?this._mat:void 0}set mat(t){if(t===void 0){this._m&=~ao;return}this._m|=ao,this._mat=Xa(t)}get occ(){return this._m&Jr?this._v[1]:void 0}set occ(t){if(t===void 0){this._m&=~Jr;return}this._m|=Jr,this._v[1]=t===!0?255:+t,this._occ=Mr(t)}get emis(){return this._m&Qr?this._v[2]:void 0}set emis(t){if(t===void 0){this._m&=~Qr;return}this._m|=Qr,this._v[2]=t===!0?255:+t,this._emis=Mr(t)}get shade(){return this._m&eo?this._sh:void 0}set shade(t){if(t===void 0){this._m&=~eo;return}this._m|=eo,this._sh=t,this._shade=t==="round"?1:t==="bevel"?2:0}get outline(){return this._m&to?this._ol:void 0}set outline(t){if(t===void 0){this._m&=~to;return}this._m|=to,this._ol=t,this._outline=t===null||t===!1||t<0?-1:t|0}get emisGI(){return this._m&no?this._eg:void 0}set emisGI(t){if(t===void 0){this._m&=~no;return}this._m|=no,this._eg=t,this._egi=t===null||t===!1||t<0?-1:t>255?255:t|0}get noGI(){}set noGI(t){t!==void 0&&(this.emisGI=t?0:null)}},Va=e=>new Cs(e),yi=class{constructor(t=4096){this._cap=t,this._defZB=q1,this._buf=new ArrayBuffer(t*Yr),this._f=new Float32Array(this._buf),this._u=new Uint32Array(this._buf),this.count=0,this.lastCount=0,this._scratch=new Float32Array(256),this._sx=new Float32Array(128),this._sy=new Float32Array(128),this._sw=new Float64Array(128),this._lb=new Float64Array(yr*64),this.hasEmissive=!1,this._uploaded=0,this._s=new Int32Array(12),this._s[ua]=-1,this._s[pa]=-1,this.resetStyle(),this._gl=null,this._prog=null,this._vao=null,this._vbo=null}get defaultZ(){return this._defZB/255}set defaultZ(t){this._defZB=l0(t)}resetStyle(){return this._s[qr]=this._defZB,this._s[mi]=0,this._s[$r]=0,this._s[pi]=0,this._s[ua]=-1,this._s[pa]=-1,this._s[mr]=0,this._restyle(),this}style(t){let n=t._m;if(n!==void 0){let f=t;return n&xr&&(this._s[qr]=f._zb),n&Jr&&(this._s[mi]=f._occ),n&Qr&&(this._s[$r]=f._emis),n&eo&&(this._s[pi]=f._shade),n&to&&(this._s[ua]=f._outline),n&no&&(this._s[pa]=f._egi),n&ao&&(this._s[mr]=f._mat),this._restyle(),this}let a=t,r=this._s,o=a.occ,s=a.shade,i=a.outline,l=a.emisGI;if("z"in a){let f=J1(a);f>=0&&(r[qr]=f)}if(o!==void 0&&(r[mi]=Mr(o)),"emis"in a){let f=Q1(a);f>=0&&(r[$r]=f)}if(s!==void 0&&(r[pi]=s==="round"?1:s==="bevel"?2:0),i!==void 0&&(r[ua]=i===null||i===!1||i<0?-1:i),l!==void 0)r[pa]=l===null||l===!1||l<0?-1:l>255?255:l|0;else{let f=a.noGI;f!==void 0&&(r[pa]=f?0:-1)}let c=a.mat;return c!==void 0&&(r[mr]=Xa(c)),this._restyle(),this}styleZ(t,n){return this.style(t),this._s[qr]=n|0,this._restyle(),this}_restyle(){this._s[Mn]=this._s[pa]>=0?ed(this._s[pa]):this._s[mi],this._s[wn]=(this._s[qr]|this._s[$r]<<8|this._s[pi]<<20|(this._s[ua]>=0?dr:0))>>>0,this._s[Fa]=this._s[mr]<<24,this._s[da]=this._s[ua]>=0?ln(this._s[ua],this._s[mr]>0?this._s[mr]:255):this._s[Fa]}_next(){return this.count===this._cap&&this._grow(),(this._s[pa]<0?this._s[$r]!==0:this._s[pa]>0)&&(this.hasEmissive=!0),this.count++*xi}_grow(){let t=this._cap*2,n=new ArrayBuffer(t*Yr);new Uint32Array(n).set(this._u),this._buf=n,this._f=new Float32Array(n),this._u=new Uint32Array(n),this._cap=t}hash(){let t=this._u,n=this.count*xi,a=2166136261^this.count,r=0;for(let o=0;o<n;o++){let s=t[o];a=Math.imul(a^s,16777619),r=r+Math.imul(s^o,2654435761)|0}return(a^r>>>7^Math.imul(r,2246822507))&1073741823}clear(){return this.count=0,this.hasEmissive=!1,this}rect(t,n,a,r,o,s=0){if(a<0&&(t+=a,a=-a),r<0&&(n+=r,r=-r),a===0||r===0)return this;let i=this._next(),l=this._f,c=this._u;return s===0?(l[i]=t,l[i+1]=n,l[i+2]=t+a,l[i+3]=n+r,l[i+4]=0,l[i+5]=0,l[i+6]=0,l[i+7]=0,c[i+9]=(this._s[wn]|zs<<16)>>>0):(l[i]=t+a*.5,l[i+1]=n+r*.5,l[i+2]=a*.5,l[i+3]=r*.5,l[i+4]=Math.cos(s),l[i+5]=Math.sin(s),l[i+6]=0,l[i+7]=0,c[i+9]=(this._s[wn]|Wc<<16)>>>0),c[i+8]=ln(o,this._s[Mn]),c[i+10]=this._s[da],l[i+11]=(a<r?a:r)*.5,this}pixel(t,n,a){let r=this._next(),o=this._f,s=this._u;return t=Math.floor(t),n=Math.floor(n),o[r]=t,o[r+1]=n,o[r+2]=t+1,o[r+3]=n+1,o[r+4]=0,o[r+5]=0,o[r+6]=0,o[r+7]=0,s[r+8]=ln(a,this._s[Mn]),s[r+9]=(this._s[wn]&~dr|zs<<16)>>>0,s[r+10]=this._s[Fa],o[r+11]=.5,this}line(t,n,a,r,o,s){if(!(o>=0&&o<=4096))throw new RangeError(`r.batch.line(x0, y0, x1, y1, width, color): width ${o} is not a px width (PixelBuf.line takes color, width; r.batch.line takes width, color)`);return o>=1.5?this.capsule(t,n,a,r,o*.5,o*.5,s):(this._thin(t,n,a,r,ln(s,this._s[Mn]),this._s[wn]),this)}_thin(t,n,a,r,o,s){let i=a-t,l=r-n,c=0;if(Math.abs(i)>=Math.abs(l)?i<0:l<0){let d=t;t=a,a=d,d=n,n=r,r=d,c=Us}let f=this._next(),h=this._f,u=this._u;h[f]=t,h[f+1]=n,h[f+2]=a,h[f+3]=r,h[f+4]=0,h[f+5]=0,h[f+6]=0,h[f+7]=0,u[f+8]=o,u[f+9]=(s&~(dr|Zr)|hi<<16|c)>>>0,u[f+10]=this._s[Fa],h[f+11]=.5}capsule(t,n,a,r,o,s,i){return this._capsule(t,n,a,r,o,s,ln(i,this._s[Mn]),this._s[wn],this._s[da],0,!0),this}_capsule(t,n,a,r,o,s,i,l,c,f,h){o<0&&(o=0),s<0&&(s=0);let u=o>s?o:s;if(u<Ra){h&&this._thin(t,n,a,r,i,(l|f)>>>0);return}let d=a-t,p=r-n,g=o-s;if(d*d+p*p<=g*g+1e-6){o>=s?this._circle(t,n,o,i,l,c):this._circle(a,r,s,i,l,c);return}let y=this._next(),M=this._f,S=this._u;M[y]=t,M[y+1]=n,M[y+2]=a,M[y+3]=r,M[y+4]=o,M[y+5]=s,M[y+6]=0,M[y+7]=0,S[y+8]=i,S[y+9]=(l|ui<<16|f|(h&&(o<Ra||s<Ra)?Zr:0))>>>0,S[y+10]=c,M[y+11]=u}circle(t,n,a,r){return a<Ra?this.pixel(t,n,r):(this._circle(t,n,a,ln(r,this._s[Mn]),this._s[wn],this._s[da]),this)}_circle(t,n,a,r,o,s){let i=this._next(),l=this._f,c=this._u;l[i]=t,l[i+1]=n,l[i+2]=a,l[i+3]=0,l[i+4]=0,l[i+5]=0,l[i+6]=0,l[i+7]=0,c[i+8]=r,c[i+9]=(o|di<<16)>>>0,c[i+10]=s,l[i+11]=a}ellipse(t,n,a,r,o,s){a<.5&&(a=.5),r<.5&&(r=.5);let i=this._next(),l=this._f,c=this._u;return l[i]=t,l[i+1]=n,l[i+2]=a,l[i+3]=r,l[i+4]=o?Math.cos(o):1,l[i+5]=o?Math.sin(o):0,l[i+6]=0,l[i+7]=0,c[i+8]=ln(s,this._s[Mn]),c[i+9]=(this._s[wn]|Xc<<16)>>>0,c[i+10]=this._s[da],l[i+11]=a<r?a:r,this}tri(t,n,a,r,o,s,i){let l=(a-t)*(s-n)-(o-t)*(r-n);if(l===0)return this;let c=a-t,f=r-n,h=o-a,u=s-r,d=t-o,p=n-s,g=Math.sqrt(c*c+f*f)+Math.sqrt(h*h+u*u)+Math.sqrt(d*d+p*p),y=ln(i,this._s[Mn]);return pr[1]=Math.abs(l)/g,l>0?this._poly3(t,n,a,r,o,s,y,7):this._poly3(t,n,o,s,a,r,y,7),this}quad(t,n,a,r,o,s,i,l,c){let f=t*r-a*n+(a*s-o*r)+(o*l-i*s)+(i*n-t*l);if(f===0)return this;let h=a-t,u=r-n,d=o-a,p=s-r,g=i-o,y=l-s,M=t-i,S=n-l,x=Math.sqrt(h*h+u*u)+Math.sqrt(d*d+p*p)+Math.sqrt(g*g+y*y)+Math.sqrt(M*M+S*S),m=ln(c,this._s[Mn]);return pr[1]=Math.abs(f)/x,f>0?this._poly4(t,n,a,r,o,s,i,l,m,15):this._poly4(t,n,i,l,o,s,a,r,m,15),this}_poly3(t,n,a,r,o,s,i,l){let c=this._next(),f=this._f,h=this._u;f[c]=t,f[c+1]=n,f[c+2]=a,f[c+3]=r,f[c+4]=o,f[c+5]=s,f[c+6]=o,f[c+7]=s,h[c+8]=i,h[c+9]=(this._s[wn]|Is<<16|l<<24)>>>0,h[c+10]=this._s[da],f[c+11]=pr[1]}_poly4(t,n,a,r,o,s,i,l,c,f){let h=this._next(),u=this._f,d=this._u;u[h]=t,u[h+1]=n,u[h+2]=a,u[h+3]=r,u[h+4]=o,u[h+5]=s,u[h+6]=i,u[h+7]=l,d[h+8]=c,d[h+9]=(this._s[wn]|Os<<16|f<<24)>>>0,d[h+10]=this._s[da],u[h+11]=pr[1]}_load(t){let n=t.length;if(n===0)return 0;if(ArrayBuffer.isView(t))return this._scratch.length<n&&(this._scratch=new Float32Array(n*2)),this._scratch.set(t),n>>1;let a=t[0];if(typeof a=="number")return this._scratch.length<n&&(this._scratch=new Float32Array(n*2)),this._scratch.set(t),n>>1;let r=n;this._scratch.length<r*2&&(this._scratch=new Float32Array(r*4));let o=this._scratch;if(a.length!==void 0)for(let s=0;s<r;s++){let i=t[s];o[s*2]=i[0],o[s*2+1]=i[1]}else for(let s=0;s<r;s++){let i=t[s];o[s*2]=i.x,o[s*2+1]=i.y}return r}poly(t,n){let a=this._load(t);if(a<3)return this;let r=this._scratch,o=0,s=0;for(let u=0,d=a-1;u<a;d=u++){o+=r[d*2]*r[u*2+1]-r[u*2]*r[d*2+1];let p=r[u*2]-r[d*2],g=r[u*2+1]-r[d*2+1];s+=Math.sqrt(p*p+g*g)}if(o===0)return this;let i=ln(n,this._s[Mn]),l=Math.abs(o)/s;if(o<0)for(let u=0,d=a-1;u<d;u++,d--){let p=r[u*2];r[u*2]=r[d*2],r[d*2]=p,p=r[u*2+1],r[u*2+1]=r[d*2+1],r[d*2+1]=p}let c=this._s[wn],f=this._s[da],h=1;for(;h+2<a;){let u=6|(h===1?1:0)|(h+2===a-1?8:0),d=h*2,p=this._next(),g=this._f,y=this._u;g[p]=r[0],g[p+1]=r[1],g[p+2]=r[d],g[p+3]=r[d+1],g[p+4]=r[d+2],g[p+5]=r[d+3],g[p+6]=r[d+4],g[p+7]=r[d+5],y[p+8]=i,y[p+9]=(c|Os<<16|u<<24)>>>0,y[p+10]=f,g[p+11]=l,h+=2}if(h+1<a){let u=h*2,d=this._next(),p=this._f,g=this._u;p[d]=r[0],p[d+1]=r[1],p[d+2]=r[u],p[d+3]=r[u+1],p[d+4]=r[u+2],p[d+5]=r[u+3],p[d+6]=r[u+2],p[d+7]=r[u+3],g[d+8]=i,g[d+9]=(c|Is<<16|(6|(h===1?1:0))<<24)>>>0,g[d+10]=f,p[d+11]=l}return this}strip(t,n,a){let r=this._load(t);if(r<2)return this;this._sx.length<r&&(this._sx=new Float32Array(r*2),this._sy=new Float32Array(r*2));let o=this._scratch,s=this._sx,i=this._sy;for(let f=0;f<r;f++)s[f]=o[f*2],i[f]=o[f*2+1];if(typeof n=="number")return this.polyline(s,i,r,n,a);let l=typeof n=="function"?r:n.length;this._sw.length<(l>r?l:r)&&(this._sw=new Float64Array((l>r?l:r)*2));let c=this._sw;if(typeof n=="function"){let f=1/(r-1);c[0]=n(0);for(let h=1;h<r;h++)c[h]=n(h*f)}else c.set(n);return this.polyline(s,i,r,c,a)}polyline(t,n,a,r,o,s=0){if(a<2)return this;if(!ArrayBuffer.isView(t)||!ArrayBuffer.isView(n)){let h=t.length>n.length?t.length:n.length;this._sx.length<h&&(this._sx=new Float32Array(h*2),this._sy=new Float32Array(h*2)),this._sx.set(t),this._sy.set(n),t=this._sx,n=this._sy}if(typeof r!="number"&&!ArrayBuffer.isView(r)){let h=r.length;this._sw.length<h&&(this._sw=new Float64Array(h*2)),this._sw.set(r),r=this._sw}let i=ln(o,this._s[Mn]),l=(this._s[wn]&~dr)>>>0,c=a>2?$1:0,f=typeof r=="number"?null:r;return pr[0]=typeof r=="number"?r:0,this._s[ua]>=0?(this._chainXY(t,n,a,s,f,ln(this._s[ua],this._s[Mn]),(l&-65281)>>>0,c,0,!0),this._chainXY(t,n,a,s,f,i,l,c,1,!1)):this._chainXY(t,n,a,s,f,i,l,c,0,!0),this}_chainXY(t,n,a,r,o,s,i,l,c,f){let h=((i|l)&~(dr|Zr))>>>0,u=pr[0]*.5-c,d=Math.max(0,o!==null?o[r]*.5-c:u);for(let p=0;p+1<a;p++){let g=r+p,y=Math.max(0,o!==null?o[g+1]*.5-c:u),M=t[g],S=n[g],x=t[g+1],m=n[g+1],b=d>y?d:y,w=x-M,E=m-S,C=d-y;if(b<Ra){if(f){let F=0;if(Math.abs(w)>=Math.abs(E)?w<0:E<0){let G=M;M=x,x=G,G=S,S=m,m=G,F=Us}let H=this._next(),j=this._f,W=this._u;j[H]=M,j[H+1]=S,j[H+2]=x,j[H+3]=m,j[H+4]=0,j[H+5]=0,j[H+6]=0,j[H+7]=0,W[H+8]=s,W[H+9]=(h|hi<<16|F)>>>0,W[H+10]=this._s[Fa],j[H+11]=.5}}else if(w*w+E*E<=C*C+1e-6){let F=this._next(),H=this._f,j=this._u;H[F]=d>=y?M:x,H[F+1]=d>=y?S:m,H[F+2]=b,H[F+3]=0,H[F+4]=0,H[F+5]=0,H[F+6]=0,H[F+7]=0,j[F+8]=s,j[F+9]=(i|di<<16)>>>0,j[F+10]=this._s[Fa],H[F+11]=b}else{let F=this._next(),H=this._f,j=this._u;H[F]=M,H[F+1]=S,H[F+2]=x,H[F+3]=m,H[F+4]=d,H[F+5]=y,H[F+6]=0,H[F+7]=0,j[F+8]=s,j[F+9]=(i|ui<<16|l|(f&&(d<Ra||y<Ra)?Zr:0))>>>0,j[F+10]=this._s[Fa],H[F+11]=b}d=y}}lines(t,n,a=-1,r=0){if(!ArrayBuffer.isView(t)){let h=t.length;this._lb.length<h&&(this._lb=new Float64Array(h*2)),this._lb.set(t),t=this._lb}let o=this._s[Mn],s=this._s[wn],i=this._s[da],l=(s&~(dr|Zr))>>>0,c=a>=0,f=c?ln(a|0,o):0;for(let h=0;h<n;h++){let u=(r+h)*yr,d=t[u],p=t[u+1],g=t[u+2],y=t[u+3],M=t[u+4]*.5,S=c?f:ln(t[u+5]|0,o),x=g-d,m=y-p;if(M<Ra){let b=0;if(Math.abs(x)>=Math.abs(m)?x<0:m<0){let F=d;d=g,g=F,F=p,p=y,y=F,b=Us}let w=this._next(),E=this._f,C=this._u;E[w]=d,E[w+1]=p,E[w+2]=g,E[w+3]=y,E[w+4]=0,E[w+5]=0,E[w+6]=0,E[w+7]=0,C[w+8]=S,C[w+9]=(l|hi<<16|b)>>>0,C[w+10]=this._s[Fa],E[w+11]=.5}else if(x*x+m*m<=1e-6){let b=this._next(),w=this._f,E=this._u;w[b]=d,w[b+1]=p,w[b+2]=M,w[b+3]=0,w[b+4]=0,w[b+5]=0,w[b+6]=0,w[b+7]=0,E[b+8]=S,E[b+9]=(s|di<<16)>>>0,E[b+10]=i,w[b+11]=M}else{let b=this._next(),w=this._f,E=this._u;w[b]=d,w[b+1]=p,w[b+2]=g,w[b+3]=y,w[b+4]=M,w[b+5]=M,w[b+6]=0,w[b+7]=0,E[b+8]=S,E[b+9]=(s|ui<<16)>>>0,E[b+10]=i,w[b+11]=M}}return this}init(t){this._gl=t,this._prog=Et(t,Yc,Zc,"batch"),this._vao=t.createVertexArray(),this._vbo=t.createBuffer(),t.bindVertexArray(this._vao),t.bindBuffer(t.ARRAY_BUFFER,this._vbo);let n=(a,r,o,s,i,l=!1)=>{t.enableVertexAttribArray(a),l?t.vertexAttribIPointer(a,r,o,Yr,i):t.vertexAttribPointer(a,r,o,s,Yr,i),t.vertexAttribDivisor(a,1)};n(0,4,t.FLOAT,!1,0),n(1,4,t.FLOAT,!1,16),n(2,4,t.UNSIGNED_BYTE,!0,32),n(3,4,t.UNSIGNED_BYTE,!1,36,!0),n(4,4,t.UNSIGNED_BYTE,!0,40),n(5,1,t.FLOAT,!1,44),t.bindVertexArray(null),t.bindBuffer(t.ARRAY_BUFFER,null)}flush(t,n,a,r){let o=this._gl,s=this.count;return this.lastCount=s,!o||!this._prog||s===0?0:(o.bindVertexArray(this._vao),o.bindBuffer(o.ARRAY_BUFFER,this._vbo),o.bufferData(o.ARRAY_BUFFER,this._cap*Yr,o.STREAM_DRAW),o.bufferSubData(o.ARRAY_BUFFER,0,this._u,0,s*xi),o.useProgram(this._prog.program),o.uniform2f(this._prog.loc.u_origin,t,n),o.uniform2f(this._prog.loc.u_bufSize,a,r),o.drawArraysInstanced(o.TRIANGLE_STRIP,0,4,s),o.bindVertexArray(null),this._uploaded=s,s)}redraw(t,n,a,r){let o=this._gl,s=this._uploaded<this.count?this._uploaded:this.count;return!o||!this._prog||s===0?0:(o.bindVertexArray(this._vao),o.useProgram(this._prog.program),o.uniform2f(this._prog.loc.u_origin,t,n),o.uniform2f(this._prog.loc.u_bufSize,a,r),o.drawArraysInstanced(o.TRIANGLE_STRIP,0,4,s),o.bindVertexArray(null),s)}dispose(){let t=this._gl;t&&(this._prog&&t.deleteProgram(this._prog.program),this._vao&&t.deleteVertexArray(this._vao),this._vbo&&t.deleteBuffer(this._vbo),this._prog=null,this._vao=null,this._vbo=null,this._gl=null)}}});function Qc(e,t){Ds.set(e,t),ro.delete(e),wr.delete(e)}function nd(e){return[ma(e>>16&255),ma(e>>8&255),ma(e&255)]}function ef(e,t,n){let a=Math.cbrt(.4122214708*e+.5363325363*t+.0514459929*n),r=Math.cbrt(.2119034982*e+.6806995451*t+.1073969566*n),o=Math.cbrt(.0883024619*e+.2817188376*t+.6299787005*n);xa[0]=.2104542553*a+.793617785*r-.0040720468*o,xa[1]=1.9779984951*a-2.428592205*r+.4505937099*o,xa[2]=.0259040371*a+.7827717662*r-.808675766*o}function tf(e,t={}){let n=typeof performance<"u"?()=>performance.now():()=>0,a=t.size??64,r=t.maxDitherDist??.25,o=t.deadZone??.08,s=t.chromaWeight??4,i=Math.min(256,e.length);if(i<1)throw new Error("[palette] empty palette");let l=n(),c=new Uint8Array(256*4),f=new Float64Array(i*3);for(let G=0;G<i;G++){let $=e[G],te=$>>16&255,Y=$>>8&255,ee=$&255;c[G*4]=te,c[G*4+1]=Y,c[G*4+2]=ee,c[G*4+3]=255,ef(ma(te),ma(Y),ma(ee)),f[G*3]=xa[0],f[G*3+1]=xa[1],f[G*3+2]=xa[2]}let h=Array.from({length:i},(G,$)=>$).sort((G,$)=>f[G*3]-f[$*3]),u=new Float64Array(i),d=new Float64Array(i),p=new Float64Array(i),g=new Int32Array(i);for(let G=0;G<i;G++){let $=h[G];u[G]=f[$*3],d[G]=f[$*3+1],p[G]=f[$*3+2],g[G]=$}let y=new Int32Array(i+1),M=[],S=[];for(let G=0;G<i;G++){y[G]=M.length;for(let $=0;$<i;$++){if($===G)continue;let te=f[G*3]-f[$*3],Y=(f[G*3+1]-f[$*3+1])*s,ee=(f[G*3+2]-f[$*3+2])*s,K=te*te+Y*Y+ee*ee;if(K>1e-10&&K<=r*r){let k=f[$*3]-f[G*3],_=f[$*3+1]-f[G*3+1],T=f[$*3+2]-f[G*3+2];M.push($),S.push(k,_,T,k*k+_*_+T*T)}}}y[i]=M.length;let x=Int32Array.from(M),m=Float64Array.from(S),b=new Float64Array(a);for(let G=0;G<a;G++){let $=(G+.5)/a;b[G]=$<=.04045?$/12.92:Math.pow(($+.055)/1.055,2.4)}let w=new Uint8Array(a*a*a*4),E={size:a,data:w,palette:c,count:i,buildMs:0},C=0,F=!1,H=n()-l;function j(G){let $=G*a*a*4,te=b[G];for(let Y=0;Y<a;Y++){let ee=b[Y],K=-1;for(let k=0;k<a;k++,$+=4){let _=b[k],T=Math.cbrt(.4122214708*_+.5363325363*ee+.0514459929*te),L=Math.cbrt(.2119034982*_+.6806995451*ee+.1073969566*te),V=Math.cbrt(.0883024619*_+.2817188376*ee+.6299787005*te),U=.2104542553*T+.793617785*L-.0040720468*V,I=1.9779984951*T-2.428592205*L+.4505937099*V,P=.0259040371*T+.7827717662*L-.808675766*V,v=0,R=i;for(;v<R;){let _e=v+R>>1;u[_e]<U?v=_e+1:R=_e}let z=v,D=v-1,Q=0,de=1/0;if(K>=0){let _e=f[K*3]-U,Ie=I-f[K*3+1],Ue=P-f[K*3+2];de=(_e*_e+Ie*Ie+Ue*Ue)*(1+1e-12)+1e-300}for(;;){let _e=!1;if(z<i){let Ie=u[z]-U;if(Ie*Ie<de){let Ue=I-d[z],Ye=P-p[z],X=Ie*Ie+Ue*Ue+Ye*Ye;X<de&&(de=X,Q=g[z]),z++,_e=!0}else z=i}if(D>=0){let Ie=u[D]-U;if(Ie*Ie<de){let Ue=I-d[D],Ye=P-p[D],X=Ie*Ie+Ue*Ue+Ye*Ye;X<de&&(de=X,Q=g[D]),D--,_e=!0}else D=-1}if(!_e)break}K=Q;let we=Q,Se=0,Te=de,ye=f[Q*3],oe=f[Q*3+1],be=f[Q*3+2],ne=U-ye,he=I-oe,ge=P-be;for(let _e=y[Q],Ie=y[Q+1];_e<Ie;_e++){let Ue=_e*4,Ye=m[Ue],X=m[Ue+1],ce=m[Ue+2],Ee=ne*Ye+he*X+ge*ce;if(Ee<=0)continue;let me=Ee/m[Ue+3];me>.5&&(me=.5);let fe=ye+Ye*me-U,ve=oe+X*me-I,Ae=be+ce*me-P,ze=fe*fe+ve*ve+Ae*Ae;ze<Te-1e-9&&(Te=ze,we=x[_e],Se=me)}Se<o&&(Se=0),w[$]=Q,w[$+1]=we,w[$+2]=Math.round(Se*510),w[$+3]=255}}}function W(){let G=$=>Math.min(a-1,$*a/255|0);for(let $=0;$<i;$++){let te=G(c[$*4]),Y=G(c[$*4+1]),ee=G(c[$*4+2]);for(let k=-1;k<=1;k++)for(let _=-1;_<=1;_++)for(let T=-1;T<=1;T++){let L=te+T,V=Y+_,U=ee+k;if(L<0||V<0||U<0||L>=a||V>=a||U>=a)continue;let I=(L+a*(V+a*U))*4;w[I]===$&&(w[I+2]=0)}let K=(te+a*(Y+a*ee))*4;w[K]=$,w[K+1]=$,w[K+2]=0}}return{lut:E,get done(){return F},get progress(){return F?1:C/(a+1)},step(G=1/0){if(F)return!0;let $=n();do j(C++);while(C<a&&n()-$<G);return C>=a&&(W(),F=!0),H+=n()-$,E.buildMs=H,F}}}function Jc(e,t={}){let n=tf(e,t);return n.step(1/0),n.lut}function nf(e,t={}){let n=typeof e=="string"?ro.get(e):Mi.get(e);if(n)return Promise.resolve(n);let a=wr.get(e);if(a)return a.promise;let r=typeof e=="string"?Ds.get(e):e;if(!r)return Promise.resolve(null);let o=tf(r),s=t.sliceMs??4,i=(async()=>{for(;!o.done;){if(await ad(),wr.get(e)!==l)return typeof e=="string"?Ps(e):o.lut;o.step(s)}return af(e,o.lut),o.lut})(),l={builder:o,promise:i};return wr.set(e,l),i}function af(e,t){wr.delete(e),typeof e=="string"?ro.set(e,t):Mi.set(e,t)}function Ps(e){let t=wr.get(e);if(t)return t.builder.step(1/0),af(e,t.builder.lut),t.builder.lut;if(typeof e=="string"){let a=ro.get(e);if(!a){let r=Ds.get(e);if(!r)return null;a=Jc(r),ro.set(e,a)}return a}let n=Mi.get(e);return n||(n=Jc(e),Mi.set(e,n)),n}function oo(e){return ef(ma(e>>16&255),ma(e>>8&255),ma(e&255)),[xa[0],xa[1],xa[2]]}function wi(e,t,n){let a=(e+.3963377774*t+.2158037573*n)**3,r=(e-.1055613458*t-.0638541728*n)**3,o=(e-.0894841775*t-1.291485548*n)**3,s=i=>{let l=i<=.0031308?i*12.92:1.055*Math.pow(Math.max(0,i),.4166666666666667)-.055;return Math.max(0,Math.min(255,Math.round(l*255)))};return s(4.0767416621*a-3.3077115913*r+.2309699292*o)<<16|s(-1.2684380046*a+2.6097574011*r-.3413193965*o)<<8|s(-.0041960863*a-.7034186147*r+1.707614701*o)}function j0(e,t,n={}){if(!e||!e.length)throw new Error("rampFrom: at least one anchor");let a=Math.max(1,t|0),r=e.map(oo);if(r.length===1){let[i,l,c]=r[0],f=n.spread??.3,h=Math.max(.04,i-f),u=Math.min(.98,i+f),d=[];for(let p=0;p<a;p++){let g=a===1?.5:p/(a-1),y=h+(u-h)*g,M=1-Math.min(1,Math.abs(y-i)/Math.max(.001,f))*.6;d.push(wi(y,l*M,c*M))}return d}let o=[],s=r.length-1;for(let i=0;i<a;i++){let l=a===1?0:i/(a-1)*s,c=Math.min(s-1,Math.floor(l)),f=l-c,h=r[c],u=r[c+1];o.push(wi(h[0]+(u[0]-h[0])*f,h[1]+(u[1]-h[1])*f,h[2]+(u[2]-h[2])*f))}return o}function rd(e=16,t=.15,n=.96){let a=[];for(let r=0;r<e;r++)a.push(wi(t+(n-t)*(e===1?0:r/(e-1)),0,0));return a}function rf(e){let t=od(e);if(t.count>256)throw new Error(t.message);return t.colors}function od(e,t={}){let n=[],a=new Set,r=[],o=y=>(y=y&16777215,a.has(y)?0:(a.add(y),n.push(y),1)),s=e&&e.names||[];(e&&e.ramps||[]).forEach((y,M)=>{let S=Array.isArray(y)?y:j0(y.anchors,y.steps,{spread:y.spread}),x=0;for(let m of S)x+=o(m);r.push({name:s[M]??`ramp ${M}`,size:S.length,adds:x})});let i=0;for(let y of e&&e.colors||[])i+=o(y);if(i&&r.push({name:"colors",size:(e&&e.colors||[]).length,adds:i}),e&&e.grey){i=0;for(let y of rd(e.grey))i+=o(y);r.push({name:"grey",size:e.grey,adds:i})}let l=t.twin??.012,c=n.map(oo),f=0;for(let y=0;y<c.length;y++)for(let M=0;M<y;M++)if(Math.hypot(c[y][0]-c[M][0],c[y][1]-c[M][1],c[y][2]-c[M][2])<l){f++;break}let h=n.length,u=t.near??224,d=h<=256,p=[...r].sort((y,M)=>M.adds-y.adds).slice(0,5).map(y=>`${y.name} +${y.adds}`).join(", "),g=`palette: ${h} colours of 256 (${256-h} left)`;return h>u&&(g=(d?`palette: ${h} colours (near the cap: at most 256, ${256-h} left).`:`buildPalette: ${h} colours (at most 256: ${h-256} over).`)+` Biggest additions: ${p}. ${f} colours are near-twins of another (Oklab < ${l}). What to cut: fewer steps in mix / lit ramps (4\u20135 instead of 6\u20139); slice each ramp to the steps a plane really paints (body \xB1 2) before mixRamps / litRamp; mix ramps only for materials a light covers in BIG areas (props snap fine to their own ramps); one ramp per far plane, not per object; drop \`grey\` when the materials already hold neutrals.`),{count:h,left:256-h,colors:n,ramps:r,twins:f,ok:d,message:g}}function js(e,t={}){let n=t.exposure??1,a=t.tint??[1,1,1],r=t.shoulder??.6,o=t.contrast??1,s=t.saturation??1,i=[0,0,0];for(let f=0;f<3;f++){let h=Math.max(0,e[f]*n*a[f]);r<.999&&h>r&&(h=r+(1-r)*(1-Math.exp(-(h-r)/(1-r)))),h=Math.min(1,h),i[f]=h<=.0031308?h*12.92:1.055*Math.pow(h,1/2.4)-.055,i[f]=(i[f]-.5)*o+.5}let l=.2126*i[0]+.7152*i[1]+.0722*i[2],c=0;for(let f=0;f<3;f++)c=c<<8|Math.max(0,Math.min(255,Math.round((l+(i[f]-l)*s)*255)));return c}function id(e,t,n={}){let a=n.fill??[.1,.1,.1],r=Math.max(2,n.steps??6),o=Math.max(2,n.levels??12),s=n.litClamp??.7,i=e.length,l=Math.round((n.from??.15)*(i-1)),c=Math.round((n.to??.85)*(i-1)),f=[];for(let p=Math.min(l,c);p<=Math.max(l,c);p++){let g=nd(e[p]);for(let y=0;y<o;y++){let M=y/(o-1),S=[0,0,0];for(let b=0;b<3;b++)S[b]=g[b]*(a[b]+t[b]*M);let x=Math.max(S[0],S[1],S[2]);if(x>s)for(let b=0;b<3;b++)S[b]*=s/x;if(n.fog&&n.fogAmount)for(let b=0;b<3;b++)S[b]+=(n.fog[b]-S[b])*n.fogAmount;let m=js(S,n.grade);f.push([oo(m)[0],m])}}f.sort((p,g)=>p[0]-g[0]);let h=f[0][0],u=f[f.length-1][0],d=[];for(let p=0;p<r;p++){let g=h+(u-h)*p/r,y=h+(u-h)*(p+1)/r,M=0,S=0,x=0,m=0;for(let[b,w]of f){if(b<g||(p<r-1?b>=y:b>u))continue;let E=oo(w);M+=E[0],S+=E[1],x+=E[2],m++}if(m){let b=wi(M/m,S/m,x/m);d[d.length-1]!==b&&d.push(b)}}return d}function of(e,t,n={}){let a=[];for(let r of e)for(let o of t)a.push(id(r,o,n));return a}var ma,Ds,ro,Mi,xa,wr,ad,gr=Zt(()=>{ma=e=>{let t=e/255;return t<=.04045?t/12.92:Math.pow((t+.055)/1.055,2.4)},Ds=new Map,ro=new Map,Mi=new WeakMap;xa=new Float64Array(3);wr=new Map,ad=()=>new Promise(e=>{if(typeof MessageChannel<"u"){let t=new MessageChannel;t.port1.onmessage=()=>{t.port1.close(),e(void 0)},t.port2.postMessage(0)}else setTimeout(e,0)})});function sf(e){let t={on:!1,floor:0,ceil:2,win:120,downWins:2,n:0,slow:0,fast:0,slowWins:0,backoff:1,hold:0,probing:!1,skip:!0,verify:!1,changes:0,last:"",from:0,everFast:!1},n=new Float64Array(12),a=0,r=1,o=2,s=3,i=4,l=5,c=6,f=7,h=8,u=9,d=10,p=11;n[o]=1/0,n[l]=18.5,n[s]=18.5,n[c]=2e4,n[h]=2e3;function g(){t.n=0,t.slow=0,t.fast=0,n[r]=0,n[f]=0}function y(m,b){m>t.hold&&(t.hold=m);let w=b+750*m/45;w>n[u]&&(n[u]=w)}function M(m,b,w){e.apply(Cn[m],b),t.hold=0,n[u]=0,y(45,w),g(),t.slowWins=0,t.everFast=!1,t.changes++,t.last=b}function S(m,b,w=!1){let E=Cn.indexOf(e.tier());E<=t.floor||(t.probing&&(t.probing=!1,t.backoff=Math.min(16,t.backoff*2)),M(w?t.floor:E-1,"slow",m),t.verify=!0,t.from=E,n[p]=b)}function x(m,b){if(!t.verify||(t.verify=!1,b<=.85*n[p]))return!0;let w=Cn.indexOf(e.tier());return b>250&&(b=250),b<n[o]&&(n[o]=b),n[s]=Math.max(n[l],n[o]*1.3),w<t.ceil&&M(Math.min(t.ceil,Math.max(w+1,t.from)),"same",m),!1}return{get on(){return t.on},set(m,b=0){if(!m){t.on=!1,t.probing=!1;return}let w=typeof m=="object"?m:{},E=Cn.indexOf(w.floor??"low"),C=Cn.indexOf(w.ceil??"high");t.floor=E<0?0:E,t.ceil=Math.max(t.floor,C<0?2:C),n[l]=typeof w.slowMs=="number"&&w.slowMs>0?w.slowMs:18.5,n[c]=typeof w.upAfterMs=="number"&&w.upAfterMs>=0?w.upAfterMs:2e4,n[h]=typeof w.windowMs=="number"&&w.windowMs>0?w.windowMs:2e3,t.win=Math.max(3,(typeof w.windowFrames=="number"?w.windowFrames:120)|0),t.downWins=Math.max(1,(typeof w.downWindows=="number"?w.downWindows:2)|0),t.on||(g(),t.slowWins=0,t.backoff=1,t.probing=!1,t.skip=!0,t.verify=!1,t.everFast=!1,n[i]=0,n[o]=1/0,n[s]=n[l],n[d]=0,t.hold=0,n[u]=0,y(30,b)),t.on=!0},get floorIndex(){return t.floor},get ceilIndex(){return t.ceil},frame(m){if(!t.on)return;let b=m-n[a];if(n[a]=m,t.skip){t.skip=!1;return}if(!(b>0)||b>2e4)return;if(t.hold>0){if(m<n[u]){t.hold--;return}t.hold=0}if(t.n++,n[f]+=b,n[r]+=b>250?250:b,b>n[s]&&t.slow++,b<(n[o]<1/0?Math.max(66,n[o]*1.3):66)&&(t.fast++,t.everFast=!0),t.fast===0&&(t.n>=3&&n[f]>=1e3||t.n>=2&&n[f]>=3e3||!t.everFast&&b>=2e3)){let H=n[f]/t.n;n[d]=H,n[i]=0,g(),t.slowWins=0,x(m,H)&&S(m,H,!0);return}if(t.n<3||t.n<t.win&&n[f]<n[h])return;let w=n[r]/t.n,E=t.slow>t.n*.1,C=n[f],F=C/t.n;if(n[d]=F,Cn.indexOf(e.tier())<=t.floor&&w<n[o]&&(n[o]=w),n[s]=n[o]<1/0?Math.max(n[l],n[o]*1.3):n[l],g(),!!x(m,F)){if(!E){t.slowWins=0,n[i]+=C,t.probing&&n[i]>8e3&&(t.probing=!1,t.backoff=1);return}n[i]=0,!(++t.slowWins<t.downWins)&&(t.slowWins=0,S(m,F))}},newScene(m){if(g(),t.slowWins=0,t.verify=!1,t.hold=0,n[u]=0,y(45,m),!t.on)return;let b=Cn.indexOf(e.tier());b<t.ceil&&n[i]>=n[c]*t.backoff&&(n[i]=0,t.probing=!0,M(b+1,"probe",m))},hold(m,b){t.on&&y(m,b)},hidden(){t.skip=!0},info(m){return{tier:m,floor:Cn[t.floor],ceil:Cn[t.ceil],slowWindows:t.slowWins,probing:t.probing,changes:t.changes,last:t.last,thresholdMs:n[s],goodMs:n[i],avgMs:n[d],windowFrames:t.n,held:t.hold}}}}var Cn,Bs=Zt(()=>{Cn=["low","med","high"]});var lf,cf,ff,hf=Zt(()=>{Un();lf=`${L0}
${In}
uniform vec2 u_view;        // view size (px)
uniform vec3 u_top;
uniform vec3 u_bottom;
uniform vec3 u_glowColor;
uniform vec3 u_glow;        // centre x, y (home view px; x = far-layer px with u_glowFar), radius (px)
uniform ivec2 u_scroll;     // layer px = buffer px + u_scroll (the sky's scroll class)
uniform vec2 u_par;         // parallax of that class
uniform vec2 u_camRange;    // camera travel of the scene
uniform vec2 u_glowPar;     // parallax the glow centre scrolls with per axis (env.well; 0 = fixed in the view)
${fi}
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
`,cf=`#version 300 es
precision highp float;
uniform vec4 u_rect;        // x0, y0, x1, y1 in buffer px
uniform vec2 u_bufSize;
void main() {
  vec2 c = vec2(float(gl_VertexID & 1), float((gl_VertexID >> 1) & 1));
  vec2 pos = mix(u_rect.xy, u_rect.zw, c);
  gl_Position = vec4(pos / u_bufSize * 2.0 - 1.0, 0.0, 1.0);
}
`,ff=`${L0}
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
`});function xf(e,t,n){let a=n.width,r=n.height,o=n.depth||h0,s=o.bgStart,i=Math.round(o.playMin*255),l={internalFormat:e.RG8,format:e.RG,type:e.UNSIGNED_BYTE},c=yt(e,{width:a,height:r,depth:!0,attachments:[{},{},l]}),f=Qt(e,{width:1,height:1,...l,data:new Uint8Array(2)}),h=Et(e,Bt,lf,"sky"),u=Et(e,cf,ff,"layer");e.useProgram(u.program),e.uniform1i(u.loc.u_albedo,0),e.uniform1i(u.loc.u_aux,1),e.uniform1i(u.loc.u_mat,2),e.uniform1i(u.loc.u_hasMat,0),e.uniform2f(u.loc.u_bufSize,a,r);let d=[],p=null,g=null,y=0,M=!1,S=new Set,x={count:1,world:0,sky:-1,far:-1,farPar:new Float32Array(2),camRange:new Float32Array(2),scroll:new Int32Array(It*2),par:new Float32Array(It*2),z:new Float32Array(It).fill(-10),frac:new Float64Array(It*2),anchor:new Int32Array(It*2),kind:new Uint8Array(It),px:new Float64Array(It),py:new Float64Array(It),lx:new Float64Array(It),ly:new Float64Array(It)},m=!1,b=new Float32Array(3),w=new Float32Array(6),E={layers:0,chunks:0,bytes:0,fullBytes:0,reused:0,created:0,uploads:0,rectUploads:0};function C(){for(let U of d)for(let I of U.chunks)I.tex&&e.deleteTexture(I.tex),I.aux&&e.deleteTexture(I.aux),I.mat&&e.deleteTexture(I.mat);d=[]}function F(U){let I=[{kind:0,z:o.Z.SURFACE,px:1,py:1,lx:0,ly:0}],P=!1,v=null;for(let R of U){let z=R.parallax?R.parallax[0]:1,D=R.parallax?R.parallax[1]:1;z===1&&D===1||(R.z>=o.skyZ&&(P=!0),R.z>s&&(!v||R.z>v.z)&&(v=R),I.push({kind:1,z:R.z,px:z,py:D,lx:R.x||0,ly:R.y||0}))}if(!P&&!v&&I.push({kind:2,z:1,px:0,py:0,lx:0,ly:0}),I.sort((R,z)=>R.z-z.z),I.length>It)for(m||(m=!0,console.warn(`[gbuffer] more than ${It-2} parallax layers: the farthest share the world scroll class`));I.length>It;){let R=I.length-1;for(;R>=0&&I[R].kind!==1;)R--;I.splice(R,1)}x.count=I.length,x.sky=-1,x.far=-1,x.z.fill(-10);for(let R=0;R<I.length;R++){let z=I[R];x.kind[R]=z.kind,x.px[R]=z.px,x.py[R]=z.py,x.lx[R]=z.lx,x.ly[R]=z.ly,x.par[R*2]=z.px,x.par[R*2+1]=z.py,z.kind===0?x.world=R:z.kind===2&&(x.sky=R),z.kind===1&&(x.z[R]=z.z,v&&z.z===v.z&&(x.far=R))}x.far>=0&&!P&&(x.sky=x.far),x.farPar[0]=x.far>=0?x.px[x.far]:1,x.farPar[1]=x.far>=0?x.py[x.far]:1,x.camRange[0]=v&&x.farPar[0]>0?Math.max(0,Math.round((v.width-(a-2*N0))/x.farPar[0])):0,x.camRange[1]=v&&x.farPar[1]>0?Math.max(0,Math.round((v.height-(r-2*N0))/x.farPar[1])):0}function H(U,I,P,v,R,z){for(let D=v;D<z;D++){let Q=D*I;for(let de=P;de<R;de++)if((U[Q+de]&255)!==0)return 1}return 0}function j(U,I,P,v,R,z){for(let D=v;D<z;D++){let Q=D*I;for(let de=P;de<R;de++){let we=U[Q+de];if((we&65280)!==0){let Se=we&255;if(Se>=i&&Se<=cd)return!0}}}return!1}function W(U,I){return(U.byteOffset&3)===0?new Uint32Array(U.buffer,U.byteOffset,I):null}function G(U,I,P,v){let R=[],z=new Map;for(let D=0;D<P;D++){let Q=new Map,de=0;for(;de<I;){if(!(U[D*I+de]&1)){de++;continue}let we=de;for(;we<I&&U[D*I+we]&1&&we-de<v;)we++;let Se=de*4096+we,Te=z.get(Se);if(Te&&Te[3]<v)Te[3]++,Q.set(Se,Te);else{let ye=[de,D,we-de,1];R.push(ye),Q.set(Se,ye)}de=we}z=Q}return R}function $(U,I,P){let v=U.src;if(!v)return;e.pixelStorei(e.UNPACK_ROW_LENGTH,U.w),e.pixelStorei(e.UNPACK_SKIP_PIXELS,I.cx),e.pixelStorei(e.UNPACK_SKIP_ROWS,I.cy);let R=P?P.get(I.cw*8192+I.ch):null;if(R&&R.length){let D=R.pop();I.tex=D[0],I.aux=D[1],e.bindTexture(e.TEXTURE_2D,I.tex),e.texSubImage2D(e.TEXTURE_2D,0,0,0,I.cw,I.ch,e.RGBA,e.UNSIGNED_BYTE,v.albedo),e.bindTexture(e.TEXTURE_2D,I.aux),e.texSubImage2D(e.TEXTURE_2D,0,0,0,I.cw,I.ch,e.RGBA,e.UNSIGNED_BYTE,v.aux),E.reused++}else I.tex=Qt(e,{width:I.cw,height:I.ch,data:v.albedo}),I.aux=Qt(e,{width:I.cw,height:I.ch,data:v.aux}),E.created++;let z=v.mat;z&&z.length>=U.w*U.h*2&&(e.pixelStorei(e.UNPACK_ALIGNMENT,1),I.mat?(e.bindTexture(e.TEXTURE_2D,I.mat),e.texSubImage2D(e.TEXTURE_2D,0,0,0,I.cw,I.ch,e.RG,e.UNSIGNED_BYTE,z)):I.mat=Qt(e,{width:I.cw,height:I.ch,...l,data:z}),e.pixelStorei(e.UNPACK_ALIGNMENT,4),M=!0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),E.uploads++}function te(U){if(!(!p||p.has(U.name)||!U.src)){for(let I of U.chunks)if(!I.tex)return;U.src=null}}function Y(U,I){let P=new Map;for(let z of d)for(let D of z.chunks){if(D.mat&&(e.deleteTexture(D.mat),D.mat=null),!D.tex||!D.aux)continue;let Q=D.cw*8192+D.ch,de=P.get(Q);de||P.set(Q,de=[]),de.push([D.tex,D.aux])}d=[],M=!1,p=I&&I.keep?new Set(I.keep):null;let v=Math.min(t.maxTextureSize,4096),R=Math.max(1,Math.floor(v/qt));E.reused=0,E.created=0,E.uploads=0,E.bytes=0,E.fullBytes=0,E.chunks=0;for(let z of U||[]){let D=z&&z.width|0,Q=z&&z.height|0;if(!(D>0&&Q>0)||!z.albedo||!z.aux||z.albedo.length<D*Q*4||z.aux.length<D*Q*4){I&&I.restore&&z&&z.albedo==null&&z.aux==null||console.warn(`[gbuffer] skipping malformed layer "${z&&z.name}"`);continue}let de=Math.ceil(D/qt),we=Math.ceil(Q/qt),Se=new Uint8Array(de*we),Te=W(z.aux,D*Q),ye=0;for(let ne=0;ne<we;ne++)for(let he=0;he<de;he++){let ge=Te?H(Te,D,he*qt,ne*qt,Math.min(D,he*qt+qt),Math.min(Q,ne*qt+qt)):1;Se[ne*de+he]=ge,ge&1&&ye++}let oe=[];if(ye>=ld*de*we){for(let ne=0;ne<Q;ne+=v)for(let he=0;he<D;he+=v)oe.push({tex:null,aux:null,cx:he,cy:ne,cw:Math.min(v,D-he),ch:Math.min(v,Q-ne)});for(let ne=0;ne<Se.length;ne++)Se[ne]|=4}else for(let[ne,he,ge,_e]of G(Se,de,we,R)){let Ie=ne*qt,Ue=he*qt;oe.push({tex:null,aux:null,cx:Ie,cy:Ue,cw:Math.min(D,Ie+ge*qt)-Ie,ch:Math.min(Q,Ue+_e*qt)-Ue});for(let Ye=he;Ye<he+_e;Ye++)for(let X=ne;X<ne+ge;X++)Se[Ye*de+X]|=4}let be={name:z.name,z:z.z,px:z.parallax?z.parallax[0]:1,py:z.parallax?z.parallax[1]:1,x:z.x||0,y:z.y||0,w:D,h:Q,chunks:oe,src:z,cols:de,rows:we,cells:Se};for(let ne of oe)E.bytes+=ne.cw*ne.ch*8,$(be,ne,P);E.fullBytes+=D*Q*8,E.chunks+=oe.length,d.push(be)}for(let z of P.values())for(let D of z)e.deleteTexture(D[0]),e.deleteTexture(D[1]);for(let z of d)te(z);E.layers=d.length,d.sort((z,D)=>D.z-z.z),F(U||[]),e.bindTexture(e.TEXTURE_2D,null)}function ee(U,I,P,v,R){let z=null;for(let ye=0;ye<d.length;ye++)if(d[ye].name===U){z=d[ye];break}if(!z)return!1;let D=z.src;if(!D)return S.has(U)||(S.add(U),console.warn(`[gbuffer] updateLayerRect("${U}"): the layer's CPU arrays were released (setLayers keep list)`)),!1;let Q=Math.max(0,Math.floor(I)),de=Math.max(0,Math.floor(P)),we=Math.min(z.w,Math.ceil(I+v)),Se=Math.min(z.h,Math.ceil(P+R));if(we<=Q||Se<=de)return!0;let Te=W(D.aux,z.w*z.h);for(let ye=Math.floor(de/qt);ye<=Math.floor((Se-1)/qt);ye++)for(let oe=Math.floor(Q/qt);oe<=Math.floor((we-1)/qt);oe++){let be=ye*z.cols+oe,ne=z.cells[be]&4,he=oe*qt,ge=ye*qt,_e=Math.min(z.w,he+qt)-he,Ie=Math.min(z.h,ge+qt)-ge,Ue=Te?H(Te,z.w,he,ge,he+_e,ge+Ie):1;if(z.cells[be]=Ue|ne,!ne&&Ue&1){let Ye={tex:null,aux:null,cx:he,cy:ge,cw:_e,ch:Ie};$(z,Ye,null),z.chunks.push(Ye),z.cells[be]|=4,E.chunks++,E.bytes+=_e*Ie*8}}e.pixelStorei(e.UNPACK_ROW_LENGTH,z.w);for(let ye=0;ye<z.chunks.length;ye++){let oe=z.chunks[ye];if(!oe.tex||!oe.aux)continue;let be=Math.max(Q,oe.cx),ne=Math.max(de,oe.cy),he=Math.min(we,oe.cx+oe.cw),ge=Math.min(Se,oe.cy+oe.ch);if(he<=be||ge<=ne)continue;e.pixelStorei(e.UNPACK_SKIP_PIXELS,be),e.pixelStorei(e.UNPACK_SKIP_ROWS,ne),e.bindTexture(e.TEXTURE_2D,oe.tex),e.texSubImage2D(e.TEXTURE_2D,0,be-oe.cx,ne-oe.cy,he-be,ge-ne,e.RGBA,e.UNSIGNED_BYTE,D.albedo),e.bindTexture(e.TEXTURE_2D,oe.aux),e.texSubImage2D(e.TEXTURE_2D,0,be-oe.cx,ne-oe.cy,he-be,ge-ne,e.RGBA,e.UNSIGNED_BYTE,D.aux);let _e=D.mat;_e&&_e.length>=z.w*z.h*2&&(e.pixelStorei(e.UNPACK_ALIGNMENT,1),oe.mat?(e.bindTexture(e.TEXTURE_2D,oe.mat),e.texSubImage2D(e.TEXTURE_2D,0,be-oe.cx,ne-oe.cy,he-be,ge-ne,e.RG,e.UNSIGNED_BYTE,_e)):(e.pixelStorei(e.UNPACK_SKIP_PIXELS,oe.cx),e.pixelStorei(e.UNPACK_SKIP_ROWS,oe.cy),oe.mat=Qt(e,{width:oe.cw,height:oe.ch,...l,data:_e}),M=!0),e.pixelStorei(e.UNPACK_ALIGNMENT,4))}return e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.bindTexture(e.TEXTURE_2D,null),E.rectUploads++,!0}function K(U,I=0){for(let P=0;P<d.length;P++){let v=d[P],R=v.x-Math.floor(U[0]*v.px)+N0,z=v.y-Math.floor(U[1]*v.py)+N0,D=Math.max(0,Math.floor((-I-R)/qt)),Q=Math.min(v.cols-1,Math.floor((a+I-1-R)/qt)),de=Math.max(0,Math.floor((-I-z)/qt)),we=Math.min(v.rows-1,Math.floor((r+I-1-z)/qt));for(let Se=de;Se<=we;Se++)for(let Te=D;Te<=Q;Te++){let ye=Se*v.cols+Te,oe=v.cells[ye];if(oe&1){if(!(oe&8)){let be=v.src,ne=be?W(be.aux,v.w*v.h):null,he=ne?j(ne,v.w,Te*qt,Se*qt,Math.min(v.w,Te*qt+qt),Math.min(v.h,Se*qt+qt)):!0;oe=v.cells[ye]=oe|8|(he?2:0)}if(oe&2)return!0}}}return!1}function k(U){let I=2166136261;for(let P=0;P<d.length;P++){let v=d[P];I=Math.imul(I^Math.floor(U[0]*v.px),16777619),I=Math.imul(I^Math.floor(U[1]*v.py),16777619)}return I&1073741823}function _(U){let I=U[0],P=U[1];for(let v=0;v<x.count;v++){if(x.kind[v]===2){x.frac[v*2]=0,x.frac[v*2+1]=0,x.anchor[v*2]=0,x.anchor[v*2+1]=0,x.scroll[v*2]=-N0,x.scroll[v*2+1]=-N0;continue}let z=I*x.px[v],D=P*x.py[v],Q=Math.floor(z),de=Math.floor(D);x.frac[v*2]=Math.round((z-Q)*4096)/4096,x.frac[v*2+1]=Math.round((D-de)*4096)/4096,x.scroll[v*2]=Q-x.lx[v]-N0,x.scroll[v*2+1]=de-x.ly[v]-N0,x.anchor[v*2]=mf(x.scroll[v*2]),x.anchor[v*2+1]=mf(x.scroll[v*2+1])}}function T(U,I,P,v,R){if(!d.length)return 0;let z=0;e.useProgram(u.program),e.uniform2f(u.loc.u_bufSize,P,v);for(let D=0;D<d.length;D++){let Q=d[D],de=Q.x-Math.floor(U*Q.px)+N0+R,we=Q.y-Math.floor(I*Q.py)+N0+R;for(let Se=0;Se<Q.chunks.length;Se++){let Te=Q.chunks[Se];if(!Te.tex)continue;let ye=de+Te.cx,oe=we+Te.cy;ye>=P||oe>=v||ye+Te.cw<=0||oe+Te.ch<=0||(e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,Te.tex),e.activeTexture(e.TEXTURE1),e.bindTexture(e.TEXTURE_2D,Te.aux),e.activeTexture(e.TEXTURE2),e.bindTexture(e.TEXTURE_2D,Te.mat||f),e.uniform1i(u.loc.u_hasMat,Te.mat?1:0),e.uniform4f(u.loc.u_rect,ye,oe,ye+Te.cw,oe+Te.ch),e.uniform2i(u.loc.u_off,ye,oe),e.drawArrays(e.TRIANGLE_STRIP,0,4),z++)}}return z}function L(U,I){let P=U.camF[0],v=U.camF[1],R=0;_(U.camF),c.bind(),e.disable(e.BLEND),e.enable(e.DEPTH_TEST),e.depthFunc(e.LEQUAL),e.depthMask(!0),e.clearBufferfv(e.COLOR,0,uf),e.clearBufferfv(e.COLOR,1,df),e.clearBufferfv(e.COLOR,2,sd),e.clearBufferfv(e.DEPTH,0,pf),e.useProgram(h.program),e.uniform2f(h.loc.u_view,a-2*N0,r-2*N0),e.uniform3fv(h.loc.u_top,U.skyTop),e.uniform3fv(h.loc.u_bottom,U.skyBottom),e.uniform3fv(h.loc.u_glowColor,U.skyGlowColor),b[0]=U.skyGlow[0]*(a-2*N0),b[1]=U.skyGlow[1]*(r-2*N0),b[2]=U.skyGlow[2]*(r-2*N0),e.uniform3fv(h.loc.u_glow,b);let z=x.sky>=0?x.sky:x.world;e.uniform2i(h.loc.u_scroll,x.scroll[z*2],x.scroll[z*2+1]);let D=x.kind[z]===2;return w[0]=D?1:x.px[z],w[1]=D?1:x.py[z],w[2]=D?0:x.camRange[0],w[3]=D?0:x.camRange[1],w[4]=U.skyGlowPar||0,w[5]=U.skyGlowParY||0,e.uniform2fv(h.loc.u_par,w,0,2),e.uniform2fv(h.loc.u_camRange,w,2,2),e.uniform2fv(h.loc.u_glowPar,w,4,2),e.bindVertexArray(null),e.drawArrays(e.TRIANGLES,0,3),R++,R+=T(P,v,a,r,0),I&&I.flush(Math.floor(P)-N0,Math.floor(v)-N0,a,r)>0&&R++,e.disable(e.DEPTH_TEST),e.depthMask(!1),R}function V(U,I,P){(!g||y!==P)&&(g&&g.dispose(),g=yt(e,{width:a+2*P,height:r+2*P,depth:!0,attachments:[{},{}]}),y=P);let v=U.camF[0],R=U.camF[1],z=a+2*P,D=r+2*P;g.bind(),e.disable(e.BLEND),e.enable(e.DEPTH_TEST),e.depthFunc(e.LEQUAL),e.depthMask(!0),e.clearBufferfv(e.COLOR,0,uf),e.clearBufferfv(e.COLOR,1,df),e.clearBufferfv(e.DEPTH,0,pf),e.bindVertexArray(null);let Q=T(v,R,z,D,P);return I&&I.redraw(Math.floor(v)-N0-P,Math.floor(R)-N0-P,z,D)>0&&Q++,e.disable(e.DEPTH_TEST),e.depthMask(!1),Q}return{target:c,get albedo(){return c.tex[0]},get aux(){return c.tex[1]},get mat(){return c.tex[2]},get hasMat(){return M},get wideTarget(){return g},classes:x,setLayers:Y,get pending(){return 0},updateLayerRect:ee,emissiveInView:K,scrollHash:k,render:L,renderWide:V,freeWide(){g&&(g.dispose(),g=null,y=0)},stats:E,layerNames:()=>d.map(U=>U.name),scrollClasses(){let U=[];for(let I of d){let P=I.px===1&&I.py===1,v=x.world;if(!P){for(let R=0;R<x.count;R++)if(x.kind[R]===1&&x.z[R]===I.z&&x.px[R]===I.px&&x.py[R]===I.py){v=R;break}}U.push({name:I.name,z:I.z,px:I.px,py:I.py,x:I.x,y:I.y,w:I.w,h:I.h,cls:v,kind:P?"world":"layer"})}return x.sky>=0&&U.push({name:"sky",z:1,px:x.kind[x.sky]===2?0:x.px[x.sky],py:x.kind[x.sky]===2?0:x.py[x.sky],x:0,y:0,w:0,h:0,cls:x.sky,kind:"sky"}),U},describe:()=>d.map(U=>({name:U.name,w:U.w,h:U.h,kept:!!U.src,chunks:U.chunks.map(I=>[I.cx,I.cy,I.cw,I.ch,I.tex?1:0])})),dispose(){C(),g&&g.dispose(),c.dispose(),e.deleteTexture(f),e.deleteProgram(h.program),e.deleteProgram(u.program)}}}var It,qt,N0,uf,df,pf,sd,mf,ld,cd,Ya=Zt(()=>{V0();hf();o0();It=8,qt=128,N0=1,uf=new Float32Array([0,0,0,0]),df=new Float32Array([0,0,128/255,128/255]),pf=new Float32Array([1]),sd=new Float32Array([0,0,0,0]),mf=e=>(e%4+4)%4,ld=.8,cd=254});var yf,Mf,wf,gf=Zt(()=>{Un();yf=`${L0}
${In}
${si}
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
`,Mf=`#version 300 es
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
`,wf=`${L0}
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
`});function bi(e,t,n){let a=n.width,r=n.height,o=yt(e,{width:a,height:r,attachments:[{...On(e,t),filter:e.NEAREST}]}),s=Et(e,Bt,yf,"extract");e.useProgram(s.program),e.uniform1i(s.loc.u_albedo,0),e.uniform1i(s.loc.u_aux,1);let i=Et(e,Mf,wf,"extract.light");e.useProgram(i.program),e.uniform2f(i.loc.u_bufSize,a,r);let l=new Float32Array(gi*io),c=[e.COLOR_ATTACHMENT0],f=0,h=e.createVertexArray(),u=e.createBuffer();return e.bindVertexArray(h),e.bindBuffer(e.ARRAY_BUFFER,u),e.bufferData(e.ARRAY_BUFFER,l.byteLength,e.STREAM_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,4,e.FLOAT,!1,io*4,0),e.vertexAttribDivisor(0,1),e.enableVertexAttribArray(1),e.vertexAttribPointer(1,3,e.FLOAT,!1,io*4,16),e.vertexAttribDivisor(1,1),e.bindVertexArray(null),e.bindBuffer(e.ARRAY_BUFFER,null),{target:o,get texture(){return o.tex[0]},render(d,p,g,y,M,S=0){if(f=0,o.bind(),e.disable(e.BLEND),e.useProgram(s.program),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,d),e.activeTexture(e.TEXTURE1),e.bindTexture(e.TEXTURE_2D,p),e.uniform2fv(s.loc.u_gain,g.gain),e.bindVertexArray(null),e.drawArrays(e.TRIANGLES,0,3),M<=0)return 1;let x=0;for(let m=0;m<M&&x<gi;m++){let b=y[m];if(!(b.intensity>0)||!(b.radius>0))continue;let w=b.gi;if(w!==void 0&&!(w>0))continue;let E=!!b.soft,C=E?Math.min(32,Math.max(4,b.radius*.3)):Math.min(4,Math.max(1.5,b.radius*.04)),F=b.x+S,H=b.y+S,j=b.intensity*g.lightGain*b.radius/C*(w===void 0?1:w),W=Math.min(a-1-C,Math.max(C+1,F)),G=Math.min(r-1-C,Math.max(C+1,H));if(W!==F||G!==H){let te=1-Math.sqrt((W-F)*(W-F)+(G-H)*(G-H))/b.radius;if(te<=0)continue;j*=te*te,F=W,H=G}let $=x*io;l[$]=F,l[$+1]=H,l[$+2]=C,l[$+3]=E?1:0,l[$+4]=b.color[0]*j,l[$+5]=b.color[1]*j,l[$+6]=b.color[2]*j,x++}return f=x,x===0?1:(e.enable(e.BLEND),e.blendFunc(e.ONE,e.ONE),e.colorMask(!0,!0,!0,!1),e.useProgram(i.program),e.bindVertexArray(h),e.bindBuffer(e.ARRAY_BUFFER,u),e.bufferSubData(e.ARRAY_BUFFER,0,l,0,x*io),e.drawArraysInstanced(e.TRIANGLE_STRIP,0,4,x),e.bindVertexArray(null),e.colorMask(!0,!0,!0,!0),e.disable(e.BLEND),2)},get lightsDrawn(){return f},copyFrom(d,p){e.bindFramebuffer(e.READ_FRAMEBUFFER,d.fbo),e.readBuffer(e.COLOR_ATTACHMENT0),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,o.fbo),e.drawBuffers(c),e.blitFramebuffer(p,p,p+a,p+r,0,0,a,r,e.COLOR_BUFFER_BIT,e.NEAREST),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null)},dispose(){o.dispose(),e.deleteProgram(s.program),e.deleteProgram(i.program),e.deleteVertexArray(h),e.deleteBuffer(u)}}}var gi,io,bf=Zt(()=>{V0();gf();gi=256,io=7});var gn,La,_f,Gs=Zt(()=>{Un();ca();gn=16,La=8,_f=`${L0}
#define MAX_POINTS ${gn}
#define MAX_AREAS ${La}
#define PT_TAPS 72
${In}
${si}
${Ea}
${li}
float parallaxOf(float z) { return PARALLAX_OF(z); }
${ha}
${fi}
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
      mrow.x *= ${Gc.toFixed(7)};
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
`});function Af(e,t,n){let a=n.width,r=n.height,o={...On(e,t),filter:e.NEAREST},s=yt(e,{width:a,height:r,attachments:[o]}),i=yt(e,{width:a,height:r,attachments:[o]}),l=Et(e,Bt,_f,"composite"),c=l.loc;e.useProgram(l.program),e.uniform1i(c.u_albedo,0),e.uniform1i(c.u_aux,1),e.uniform1i(c.u_sunTex,2),e.uniform1i(c.u_giTex,3),e.uniform1i(c.u_shaftsTex,4),e.uniform1i(c.u_giDir,5),e.uniform1i(c.u_scene,6),e.uniform1i(c.u_darkMap,7),e.uniform1i(c.u_mat,8),e.uniform1i(c.u_matTab,9);let f=new Uint8Array(256),h=new Float32Array(4),u=new Float32Array(4),d=Qt(e,{width:32,height:2,data:Ns(f)}),p=Ls(),g=()=>{let ie=Ls();ie!==p&&(p=ie,e.bindTexture(e.TEXTURE_2D,d),e.texSubImage2D(e.TEXTURE_2D,0,0,0,32,2,e.RGBA,e.UNSIGNED_BYTE,Ns(f)))};e.uniform2f(c.u_invBuf,1/a,1/r);let y=new Float32Array(4),M=new Float32Array(4),S=new Float32Array(4),x=new Float32Array(gn*4),m=new Float32Array(gn*4),b=new Float32Array(gn*4),w=new Float32Array(gn),E=new Float32Array(Dn),C=new Float32Array(Dn),F=new Float32Array(Dn*4),H=new Float32Array(Dn*4),j=new Float32Array(Dn*4),W=new Float32Array(so),G=new Float32Array(so),$=new Float32Array(so),te=new Int32Array(so).fill(-1e9),Y=0,ee=NaN,K=null,k=!0;function _(ie,q,qe,et){let Je=-1,$e=0,Xe=-1,ot=576;for(let st=0;st<so;st++){if(Y-te[st]>30){Je<0&&(Je=st);continue}let vt=W[st]-ie,xt=G[st]-q,Vt=vt*vt+xt*xt;if(Vt<4)return te[st]!==Y&&($[st]=Math.min(1,$[st]+qe),te[st]=Y,W[st]=ie,G[st]=q),$[st];te[st]!==Y&&Vt<ot&&(ot=Vt,Xe=st),te[st]<te[$e]&&($e=st)}if(et)return-1;if(Xe>=0)return $[Xe]=Math.min(1,$[Xe]+qe),te[Xe]=Y,W[Xe]=ie,G[Xe]=q,$[Xe];if(Je<0&&te[$e]===Y)return 1;let ft=Je>=0?Je:$e;return W[ft]=ie,G[ft]=q,$[ft]=k||qe>=1?1:Math.min(1,qe),te[ft]=Y,$[ft]}let T={candidates:0,used:0,budget:Ks,slots:gn,dropped:0,droppedIdx:new Int16Array(Dn),overCap:0},L=new Int16Array(Dn),V=new Float32Array(Dn),U=new Set,I=new Float32Array(Dn),P=0,v=ie=>ie.name||`${xd[ie.kind]||"plain"} at view ${Math.round(ie.x-1)},${Math.round(ie.y-1)}`;function R(ie,q,qe,et){if(U.size>96)return;let Je=[],$e=0;for(let Xe=0;Xe<2;Xe++)for(let ot=0;ot<q;ot++){let ft=ie[T.droppedIdx[ot]];if(!ft.name!=(Xe===1))continue;let st=v(ft);U.has(st)||(U.add(st),$e++,Je.length<4&&Je.push(`"${st}" ${Math.round(I[ot]*100)} %`))}$e!==0&&console.warn(`[renderer] light budget: ${qe} analytic lights reach the view and ${et} are shown in full (env.lights.budget; important lights first, then nearest the view centre). Faded out: ${Je.join(", ")}${$e>Je.length?`, +${$e-Je.length} more`:""}. Mark the light that must stay { important: true }, merge small lights (a string of lamps = a few lights), drop fills, or raise env.lights.budget (max ${gn}). stats.lightBudget lists them.`)}let z=new Float32Array(3),D=new Float32Array(4),Q=new Int32Array(It*2),de=new Float32Array(It).fill(-10),we=new Float32Array(It*2).fill(1),Se=new Float32Array(2),Te=new Float32Array([1,1]),ye={internalFormat:e.R8,format:e.RED,type:e.UNSIGNED_BYTE,filter:e.LINEAR},oe=Qt(e,{width:1,height:1,data:new Uint8Array([255]),...ye}),be=null,ne=0,he=0,ge=-1,_e=new Float32Array(4),Ie=new Float32Array(4),Ue={tex:oe,u:_e,rect:Ie};function Ye(ie){let q=ie.darkMap;return!q||!q.on||!q.data||!(q.cols>0&&q.rows>0)||q.data.length<q.cols*q.rows?!1:(q.version===ge&&be||(e.activeTexture(e.TEXTURE7),e.pixelStorei(e.UNPACK_ALIGNMENT,1),!be||q.cols!==ne||q.rows!==he?(be&&e.deleteTexture(be),be=Qt(e,{width:q.cols,height:q.rows,data:q.data,...ye}),ne=q.cols,he=q.rows):(e.bindTexture(e.TEXTURE_2D,be),e.texSubImage2D(e.TEXTURE_2D,0,0,0,ne,he,e.RED,e.UNSIGNED_BYTE,q.data)),e.pixelStorei(e.UNPACK_ALIGNMENT,4),ge=q.version),!0)}let X=new Float32Array(4),ce=new Float32Array(4),Ee=new Float32Array(4),me=new Float32Array(4),fe=new Float32Array(4),ve=new Float32Array(12),Ae=ve,ze=ve.subarray(0,4),Ce=ve.subarray(4,8),J=ve.subarray(8,12);function Ne(ie){let q=ie.ctx,qe=q&&q.lights,et=ie.pt;if(!qe||!q.scene||et[0]<=0)return 0;let Je=et[1],$e=et[2],Xe=ie.ptBreath[0],ot=ie.ptBreath[1],ft=ie.camI[0],st=ie.camI[1],vt=ie.pool,xt=ie.ptTint,Vt=et[3]>=1?Math.min(gn,et[3]):Ks,_t=ie.time[0],ut=_t>ee?(_t-ee)*60:_t===ee?0:1e6,Ht=ie.ptArrive>=0?ie.ptArrive:ud,_0=Ht>0?ut/Ht:1;q.env!==K&&(K=q.env,k=!0,te.fill(-1e9)),Y++,ee=_t;for(let Lt=0;Lt<qe.length;Lt++){let De=qe[Lt];De.kind===1&&De.intensity>0&&De.radius>0&&_(De.x+ft,De.y+st,_0,!0)}q.pointRampFrame=q.frame;let Yt=0,S0=0;for(let Lt=0;Lt<qe.length;Lt++){let De=qe[Lt];if(!(De.intensity>0)||!(De.radius>0)||De.kind!==1&&De.kind!==2&&De.kind!==3&&!(vt[0]>0&&De.intensity>=vt[2]&&De.radius>=24))continue;let kt=De.intensity,Z=De.radius,ke=1;if(De.kind===1){let tt=_(De.x+ft,De.y+st,_0,!1),c0=tt*tt*(3-2*tt);De.ramp=c0,kt*=c0,Xe>0&&(kt*=1+Xe*Math.sin(ot+(De.x+ft)*.731+(De.y+st)*.377))}if(De.kind===2){let tt=ie.spark;if(kt=tt[0]*Math.min(1.6,Math.max(De.intensity,tt[2]*Math.min(1,De.intensity*10))),!(kt>.004))continue;Z=De.radius*tt[1],ke=-1}else if(De.kind===3){if(kt=De.intensity*ie.glowL[0],Z=De.radius*ie.glowL[1],ke=.001,!(kt>.004))continue}else if(De.kind!==1&&(kt=vt[0]*Math.min(1.5,De.intensity),Z=De.radius*vt[1],ke=0,!(kt>.004)))continue;let Oe=Z*$e;if(De.x<-Oe||De.y<-Oe||De.x>a+Oe||De.y>r+Oe)continue;if(Yt>=Dn){S0++;continue}let Be=De.x-a*.5,Ge=De.y-r*.5;E[Yt]=Math.sqrt(Be*Be+Ge*Ge)-Z+(De.kind===2?-4096:De.kind===1?0:De.kind===3?2048:4096)+(De.important?yd:0),L[Yt]=Lt;let rt=Math.min(De.x+Oe,a+Oe-De.x),at=Math.min(De.y+Oe,r+Oe-De.y);V[Yt]=Math.min(1,Math.min(rt,at)/Math.max(hd,Oe*.5)),C[Yt]=V[Yt]*(De.kind===1?Math.min(1,De.intensity*2):1);let ht=Yt*4,Pe=ie.ptColor[3]>.5&&(De.kind===1||De.kind===2||De.kind!==3&&!(vt[3]>.5))?ie.ptColor:De.color;F[ht]=De.x,F[ht+1]=De.y,F[ht+2]=Math.max(1,Z*Je),F[ht+3]=Oe;let Dt=De.aspect;j[ht]=Dt>0?Dt:1,j[ht+1]=De.soft?1:0,j[ht+2]=0,j[ht+3]=0,H[ht]=Pe[0]*kt*xt[0],H[ht+1]=Pe[1]*kt*xt[1],H[ht+2]=Pe[2]*kt*xt[2],H[ht+3]=ke,Yt++}let $0=Yt>Vt,Ut=0,Ct=0;for(let Lt=0;Lt<Yt;Lt++){let De=1,kt=E[Lt];if($0){let Be=0;for(let Ge=0;Ge<Yt;Ge++){if(Ge===Lt)continue;let rt=(kt-E[Ge])*(1/fd)+.5;rt>0&&(Be+=C[Ge]*(rt<1?rt:1))}if(De=Vt-Be,De<vf&&V[Lt]>=1&&(I[Ct]=Math.max(0,De),T.droppedIdx[Ct++]=L[Lt]),!(De>.004))continue;De>1&&(De=1)}let Z=Ut<gn?Ut:gn-1;if(Ut>=gn&&kt>=w[Z]){$0&&De<vf||(I[Ct]=0,T.droppedIdx[Ct++]=L[Lt]);continue}for(;Z>0&&w[Z-1]>kt;){w[Z]=w[Z-1];for(let Be=0;Be<4;Be++)x[Z*4+Be]=x[(Z-1)*4+Be],m[Z*4+Be]=m[(Z-1)*4+Be],b[Z*4+Be]=b[(Z-1)*4+Be];Z--}w[Z]=kt;let ke=Z*4,Oe=Lt*4;x[ke]=F[Oe],x[ke+1]=F[Oe+1],x[ke+2]=F[Oe+2],x[ke+3]=F[Oe+3],m[ke]=H[Oe]*De,m[ke+1]=H[Oe+1]*De,m[ke+2]=H[Oe+2]*De,m[ke+3]=H[Oe+3],b[ke]=j[Oe],b[ke+1]=j[Oe+1],b[ke+2]=j[Oe+2],b[ke+3]=j[Oe+3],Ut<gn&&Ut++}k=!1,T.candidates=Yt,T.used=Ut,T.dropped=Ct,T.overCap=S0;let y0=0;for(let Lt=0;Lt<Ct;Lt++){let De=qe[T.droppedIdx[Lt]];y0=Math.imul(y0^T.droppedIdx[Lt]+1,16777619),y0=Math.imul(y0^Math.round(De.x),16777619),y0=Math.imul(y0^Math.round(De.y),16777619)}return Ct>0&&y0!==P&&R(qe,Ct,Yt,Vt),P=y0,S0>0&&!U.has("#over")&&(U.add("#over"),console.warn(`[renderer] light budget: more than ${Dn} analytic lights reach the view; ${S0} were ignored this frame. Merge small lights (a string of lamps = a few lights, not one each).`)),Ut}return{target:s,scratch:i,pointStats:T,get texture(){return s.tex[0]},get dark(){return Ue.tex=_e[3]>.5&&be?be:oe,Ue},get materials(){return e.activeTexture(e.TEXTURE9),g(),e.activeTexture(e.TEXTURE0),d},render(ie,q,qe=0,et=s){et.bind(),e.disable(e.BLEND),e.useProgram(l.program);let Je=Ne(q);e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,ie.gAlbedo),e.activeTexture(e.TEXTURE1),e.bindTexture(e.TEXTURE_2D,ie.gAux),e.activeTexture(e.TEXTURE2),e.bindTexture(e.TEXTURE_2D,ie.sun),e.activeTexture(e.TEXTURE3),e.bindTexture(e.TEXTURE_2D,ie.gi),e.activeTexture(e.TEXTURE4),e.bindTexture(e.TEXTURE_2D,ie.shafts),e.activeTexture(e.TEXTURE5),e.bindTexture(e.TEXTURE_2D,ie.giDir||ie.gi),e.activeTexture(e.TEXTURE6),e.bindTexture(e.TEXTURE_2D,Je>0?q.ctx.scene:ie.gAlbedo);let $e=q.darkU[3]>.5&&Ye(q);e.activeTexture(e.TEXTURE7),e.bindTexture(e.TEXTURE_2D,$e&&be?be:oe);let Xe=ie.gMat;e.activeTexture(e.TEXTURE8),e.bindTexture(e.TEXTURE_2D,Xe||oe),e.activeTexture(e.TEXTURE9),g(),e.bindTexture(e.TEXTURE_2D,d);let ot=q.matK;h[0]=Xe&&ie.matOn?1:0,h[1]=ot?ot[1]:.6,h[2]=ot?ot[2]:.3,h[3]=ot?ot[3]:0,e.uniform4fv(c.u_matK,h);{let ut=q.grade,Ht=q.tint,_0=Math.max(.001,ut[0]);u[0]=1/Math.max(.001,ut[1]),u[1]=1/(_0*Math.max(.001,Ht[0])),u[2]=1/(_0*Math.max(.001,Ht[1])),u[3]=1/(_0*Math.max(.001,Ht[2])),e.uniform4fv(c.u_unlit,u)}if($e){let ut=q.darkMap,Ht=ut.tile>0?ut.tile:8;_e[0]=q.darkU[0],_e[1]=q.darkU[1],_e[2]=q.darkU[2],_e[3]=1,Ie[0]=ut.x,Ie[1]=ut.y,Ie[2]=1/(ut.cols*Ht),Ie[3]=1/(ut.rows*Ht),e.uniform4fv(c.u_darkRect,Ie),e.uniform3fv(c.u_giSky,q.giSkyL)}else _e[0]=0,_e[1]=0,_e[2]=1,_e[3]=0;e.uniform4fv(c.u_dark,_e),e.uniform4fv(c.u_ptDith,q.ptDith),e.uniform4fv(c.u_ptW,q.ptW),e.uniform4fv(c.u_poolQ,q.poolQ),e.uniform4fv(c.u_toe2,q.toe2),e.uniform4fv(c.u_ambL,q.ambL),e.uniform4fv(c.u_warm,q.warm);let ft=q.skyLv;if(ft[0]>.5){let ut=a-2,Ht=r-2,_0=(ft[2]>0?ft[2]:q.skyGlow[2])*Ht;X[0]=q.skyTop[0],X[1]=q.skyTop[1],X[2]=q.skyTop[2],X[3]=ft[0],ce[0]=q.skyBottom[0],ce[1]=q.skyBottom[1],ce[2]=q.skyBottom[2],ce[3]=ft[1],Ee[0]=q.skyGlowColor[0],Ee[1]=q.skyGlowColor[1],Ee[2]=q.skyGlowColor[2],Ee[3]=ft[3],me[0]=q.skyGlow[0]*ut,me[1]=q.skyGlow[1]*Ht,me[2]=1/Math.max(1,q.skyGlow[2]*Ht),me[3]=1/Math.max(1,_0),fe[0]=q.skyGlowPar||0,fe[1]=q.skyGlowParY||0,fe[2]=Ht,fe[3]=0,e.uniform4fv(c.u_skyB,ce),e.uniform4fv(c.u_skyG,Ee),e.uniform4fv(c.u_skyP,me),e.uniform4fv(c.u_skyQ,fe),ft[3]>.5&&e.uniform3fv(c.u_skyRamp,q.skyRamp)}else X[3]=0;e.uniform4fv(c.u_skyA,X),e.uniform2f(c.u_camera,q.camI[0],q.camI[1]);let st=q.cls;st?(e.uniform1fv(c.u_clsZ,st.z),e.uniform1i(c.u_clsWorld,st.world),e.uniform1i(c.u_clsSky,st.sky),e.uniform1i(c.u_clsCount,st.count),e.uniform2iv(c.u_clsScroll,st.scroll),e.uniform2fv(c.u_clsPar,st.par),e.uniform2fv(c.u_camRange,st.camRange),e.uniform2fv(c.u_farPar,st.farPar)):(e.uniform1fv(c.u_clsZ,de),e.uniform1i(c.u_clsWorld,0),e.uniform1i(c.u_clsSky,-1),e.uniform1i(c.u_clsCount,1),Q[0]=q.camI[0]-1,Q[1]=q.camI[1]-1,e.uniform2iv(c.u_clsScroll,Q),e.uniform2fv(c.u_clsPar,we),e.uniform2fv(c.u_camRange,Se),e.uniform2fv(c.u_farPar,Te));let vt=!!ie.frozen&&!!st&&q.frz[2]>.5;D[0]=vt?q.frz[0]:0,D[1]=vt?q.frz[1]:0,D[2]=vt?1:0,D[3]=0,e.uniform4fv(c.u_frz,D),vt&&e.uniform4fv(c.u_frzBand,q.frzBand),e.uniform1i(c.u_frzCls,vt&&q.frzOverlay&&st.far>=0?st.far:-1),e.uniform4fv(c.u_giFar,q.giFar),e.uniform3fv(c.u_ambNear,$e?q.ambNear0:q.ambNear),e.uniform3fv(c.u_ambFar,$e?q.ambFar0:q.ambFar),e.uniform3fv(c.u_sunColor,$e?q.sunColor0:q.sunColor),e.uniform3fv(c.u_ambNearF,q.farAmbNear),e.uniform3fv(c.u_ambFarF,q.farAmbFar),e.uniform3fv(c.u_sunColorF,q.farSun),e.uniform4fv(c.u_sun,q.sun),y[0]=q.gi[0],y[1]=q.gi[1],y[2]=q.gi[2],y[3]=ie.giDir?q.gi[3]:0,e.uniform4fv(c.u_gi,y),e.uniform4fv(c.u_light,q.light),e.uniform3fv(c.u_fogNear,q.fogNear),e.uniform3fv(c.u_fogFar,q.fogFar),e.uniform4fv(c.u_fog,q.fog),M[0]=q.fog2[0]===q.fog2[0]?q.fog2[0]:q.camI[1]+(r-2),M[1]=q.fog2[1],M[2]=q.fog2[2],M[3]=q.fog2[3],e.uniform4fv(c.u_fog2,M),e.uniform3fv(c.u_shaft,q.shaft),e.uniform4fv(c.u_shaftCol,q.shaftCol),e.uniform4fv(c.u_shaftQ,q.shaftQ),e.uniform4fv(c.u_far,q.far),e.uniform4fv(c.u_far2,q.far2),e.uniform4fv(c.u_misc,q.misc);let xt=vt?q.frzBeam:q.ctx&&q.ctx.shaftBeam;xt&&xt[0]>.5?(Ae[0]=xt[1],Ae[1]=xt[2],Ae[2]=xt[3],Ae[3]=xt[4],Ae[4]=xt[5],Ae[5]=xt[6],Ae[6]=xt[7],Ae[7]=xt[8],Ae[8]=xt[9],Ae[9]=xt[10],Ae[10]=xt[11],Ae[11]=xt[12]):Ae[0]=0,e.uniform4fv(c.u_beamA,ze),e.uniform4fv(c.u_beamB,Ce),e.uniform4fv(c.u_beamC,J);let Vt=q.frame;if(Vt[3]>0){let ut=q.grade,Ht=q.tint,_0=Math.max(.001,ut[1]),Yt=Math.max(.001,ut[0]);for(let S0=0;S0<3;S0++){let $0=(pd(Vt[S0])-.5)/_0+.5;S[S0]=dd(Math.min(1,Math.max(0,$0)))/(Yt*Math.max(.001,Ht[S0]))}S[3]=Vt[3]}else S[3]=0;e.uniform4fv(c.u_frame,S),e.uniform1i(c.u_ptCount,Je),e.uniform4fv(c.u_actor,q.actor),e.uniform4fv(c.u_toe,q.toe);let _t=Math.min(La,q.areaCount|0);if(e.uniform1i(c.u_areaCount,_t),_t>0&&(e.uniform4fv(c.u_area,q.area),e.uniform4fv(c.u_areaCol,q.areaCol),e.uniform4fv(c.u_areaK,q.areaK),e.uniform3fv(c.u_areaLv,q.areaLv)),e.uniform4fv(c.u_rimCol,q.rimCol),q.rimCol[3]>.5){e.uniform4fv(c.u_rim,q.rim),e.uniform4fv(c.u_rimK,q.rimK),e.uniform4fv(c.u_rimP,q.rimP);let ut=q.playExt;e.uniform4i(c.u_rimExt,ut[0]-q.camI[0]+1,ut[1]-q.camI[1]+1,ut[2]-q.camI[0]+1,ut[3]-q.camI[1]+1)}if(e.uniform4fv(c.u_fogL,q.fogL),e.uniform4fv(c.u_fogLK,q.fogLK),Je>0){e.uniform4fv(c.u_ptPos,x),e.uniform4fv(c.u_ptCol,m),e.uniform4fv(c.u_ptExt,b),e.uniform3fv(c.u_ptT,q.ptT);let ut=q.ptV,Ht=q.pt[0];z[0]=ut[0]*Ht,z[1]=ut[1]*Ht,z[2]=ut[2]*Ht,e.uniform3fv(c.u_ptV,z),e.uniform4fv(c.u_ptOpt,q.ptOpt),e.uniform4fv(c.u_ptQ,q.ptQ),e.uniform3fv(c.u_ptNear,q.ptNear),e.uniform2fv(c.u_ptN,q.ptN)}return e.uniform1f(c.u_giRange,ie.giRange|0),e.uniform1i(c.u_mode,qe),e.bindVertexArray(null),e.drawArrays(e.TRIANGLES,0,3),e.activeTexture(e.TEXTURE8),e.bindTexture(e.TEXTURE_2D,null),e.activeTexture(e.TEXTURE7),e.bindTexture(e.TEXTURE_2D,null),e.activeTexture(e.TEXTURE6),e.bindTexture(e.TEXTURE_2D,null),e.activeTexture(e.TEXTURE0),et.tex[0]},dispose(){s.dispose(),i.dispose(),be&&e.deleteTexture(be),e.deleteTexture(oe),e.deleteTexture(d),e.deleteProgram(l.program)}}}var lo,Ks,fd,hd,Dn,ud,so,dd,pd,md,xd,vf,yd,Ws=Zt(()=>{V0();Gs();Ya();ca();lo=Object.freeze({normal:0,fog:1,light:2,haze:3}),Ks=12,fd=96,hd=48,Dn=64,ud=9,so=48,dd=e=>e<=.04045?e/12.92:Math.pow((e+.055)/1.055,2.4),pd=e=>e<=0?0:e<=.0031308?e*12.92:1.055*Math.pow(e,1/2.4)-.055,md=Object.freeze({plain:0,point:1,spark:2,glow:3}),xd=["plain","point","spark","glow"],vf=.25,yd=-8192});var kf,_i,Xs,Vs,co,Sf,Tf,Ef,Ys,Rf,Ff,Lf,Nf,zf,Of,If=Zt(()=>{Un();kf=0,_i=1,Xs=2,Vs=3,co=4,Sf=5,Tf=6,Ef=7,Ys=9,Rf=8,Ff=10,Lf=11,Nf=12,zf=`#version 300 es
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
`,Of=`${L0}
${In}
${ci}
${Ea}
${li}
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
`});var Cf,fo,Pn,Uf,ho,Zs=Zt(()=>{V0();o0();If();Cf=6,fo=26,Pn=fo*4,Uf=(e,t)=>{let n=t<=0?0:t>=1?255:t*255+.5|0;return(e>>16&255|e&65280|(e&255)<<16|n<<24)>>>0},ho=class{constructor(t=2048){this._cap=t,this._buf=new ArrayBuffer(t*Pn),this._f=new Float32Array(this._buf),this._u=new Uint32Array(this._buf),this.count=0,this.lastCount=0,this._gain=1,this._flags=0,this._air=!1,this._on=0,this._clear=0,this.skipAir=!1,this._vs=new Float32Array(13),this._ss=new Float32Array(5),this._hs=new Float32Array(5),this._cs=new Float32Array(10),this._ms=new Float32Array(12),this._readsScene=!1,this._sceneCopy=null,this._dummy=null,this._resetVeil(),this._gl=null,this._prog=null,this._vao=null,this._vbo=null,this._bufW=0,this._bufH=0}resetStyle(){return this._gain=1,this._flags=0,this._air=!1,this._on=0,this._clear=0,this._resetVeil(),this}_resetVeil(){let t=this._vs;t[0]=24,t[1]=24,t[2]=3,t[3]=.6,t[4]=.5,t[5]=1,t[6]=0,t[7]=.25,t[8]=Math.atan2(-1,-1),t[9]=0,t[10]=0,t[11]=0,t[12]=0;let n=this._ss;n[0]=.6,n[1]=1,n[2]=.6,n[3]=1,n[4]=0;let a=this._hs;a[0]=1,a[1]=32,a[2]=.3,a[3]=1,a[4]=0;let r=this._cs;r[0]=22,r[1]=22,r[2]=1,r[3]=.3,r[4]=.25,r[5]=1,r[6]=1,r[7]=1,r[8]=0,r[9]=0;let o=this._ms;o[0]=1,o[1]=1,o[2]=.35,o[3]=1,o[4]=0,o[5]=0,o[6]=0,o[7]=0,o[8]=0,o[9]=0,o[10]=0,o[11]=0}mirrorStyle(t){let n=this._ms;if(t.row!==void 0&&(n[0]=Math.max(1,Math.round(t.row))),t.jitter!==void 0&&(n[1]=Math.max(0,t.jitter)),t.gap!==void 0&&(n[2]=Math.max(0,Math.min(1,t.gap))),t.stretch!==void 0&&(n[3]=Math.max(.05,t.stretch)),t.src!==void 0){let a=t.src;a&&a.length>=2?(n[4]=Math.max(1,l0(Math.min(a[0],a[1]))),n[5]=Math.max(1,l0(Math.max(a[0],a[1])))):(n[4]=0,n[5]=0)}return t.seed!==void 0&&(n[6]=t.seed|0),t.axis!==void 0&&(n[7]=t.axis==="x"?1:0),t.dx!==void 0&&(n[8]=Math.round(t.dx)),t.fade!==void 0&&(n[9]=Math.max(0,Math.min(1,t.fade))),t.smear!==void 0&&(n[10]=Math.max(0,Math.round(t.smear))),t.depth!==void 0&&(n[11]=Math.max(0,t.depth)),this}mirror(t,n,a,r,o,s=16777215,i=1,l=0){if(!(a>0)||!(r>0)||!(i>0))return this;let c=this._ms,f=this._put(Nf,t,n,t+a,n+r,o,s,i,Math.floor(l),c[6]);if(f<0)return this;let h=this._f;return h[f+10]=c[0],h[f+11]=c[1],h[f+12]=c[2],h[f+13]=c[3],h[f+14]=c[4],h[f+15]=c[5],h[f+16]=c[7],h[f+17]=c[8],h[f+18]=c[9],h[f+19]=c[10],h[f+20]=c[11],this._readsScene=!0,this}shimmerStyle(t){let n=this._hs;return t.row!==void 0&&(n[0]=Math.max(1,Math.round(t.row))),t.cell!==void 0&&(n[1]=Math.max(0,t.cell)),t.edge!==void 0&&(n[2]=Math.max(0,t.edge)),t.parallax!==void 0&&(n[3]=t.parallax),t.seed!==void 0&&(n[4]=t.seed|0),this}causticStyle(t){let n=this._cs;return t.cell!==void 0&&(typeof t.cell=="number"?(n[0]=t.cell,n[1]=t.cell):(n[0]=t.cell[0],n[1]=t.cell[1])),t.width!==void 0&&(n[2]=Math.max(.5,t.width)),t.grain!==void 0&&(n[3]=t.grain),t.edge!==void 0&&(n[4]=t.edge),t.fade!==void 0&&(n[5]=t.fade[0],n[6]=t.fade[1]),t.parallax!==void 0&&(n[7]=t.parallax),t.seed!==void 0&&(n[8]=t.seed|0),this}shimmer(t,n,a,r,o=1,s=0){if(!(a>0)||!(r>0)||!(o>=.5)||this.skipAir)return this;let i=this._put(Ff,t,n,t+a,n+r,o,0,1,s,this._hs[4]);if(i<0)return this;let l=this._f,c=this._hs;return l[i+10]=c[0],l[i+11]=c[1],l[i+12]=c[2],l[i+13]=c[3],this._readsScene=!0,this}caustic(t,n,a,r,o,s=1,i=0){if(!(a>0)||!(r>0)||!(s>0))return this;let l=this._cs,c=this._put(Lf,t,n,t+a,n+r,l[2],o,s,i,l[8]);if(c<0)return this;let f=this._f;return f[c+10]=l[0],f[c+11]=l[1],f[c+12]=l[3],f[c+13]=l[4],f[c+14]=l[5],f[c+15]=l[6],f[c+16]=l[7],this}veilStyle(t){let n=this._vs;return t.cell!==void 0&&(typeof t.cell=="number"?(n[0]=t.cell,n[1]=t.cell):(n[0]=t.cell[0],n[1]=t.cell[1])),t.levels!==void 0&&(n[2]=Math.max(1,Math.min(15,Math.round(t.levels)))),t.grain!==void 0&&(n[3]=t.grain),t.edge!==void 0&&(n[4]=t.edge),t.parallax!==void 0&&(n[5]=t.parallax),t.shade!==void 0&&(n[6]=t.shade),t.dither!==void 0&&(n[7]=t.dither),t.light!==void 0&&(n[8]=Math.atan2(t.light[1],t.light[0])),t.wrap!==void 0&&(n[9]=Math.max(0,Math.round(t.wrap))),t.seed!==void 0&&(n[10]=t.seed|0),t.core!==void 0&&(n[11]=Math.max(0,Math.min(1,t.core))),t.turn!==void 0&&(n[12]=t.turn==="axis"?NaN:+t.turn||0),this}streakStyle(t){let n=this._ss;return t.gap!==void 0&&(n[0]=t.gap),t.jitter!==void 0&&(n[1]=t.jitter),t.taper!==void 0&&(n[2]=t.taper),t.row!==void 0&&(n[3]=Math.max(1,Math.round(t.row))),t.dir!==void 0&&(n[4]=t.dir==="right"?1:t.dir==="up"?2:t.dir==="left"?3:0),this}style(t){if(t.air!==void 0&&(this._air=!!t.air),t.on!==void 0){let a=t.on;this._on=a&&a.length>=2?Math.max(1,l0(Math.min(a[0],a[1])))*256+Math.max(1,l0(Math.max(a[0],a[1]))):0}t.absorb!==void 0&&(this._clear=1-Math.max(0,Math.min(1,t.absorb)));let n=this._flags;return t.blend!==void 0&&(n=n&-65281|(t.blend==="add"?256:t.blend==="mix"?512:0)),t.lit!==void 0&&(n=n&-65537|(t.lit?65536:0)),t.onMat!==void 0&&(n=n&-131073|(t.onMat?131072:0)),t.z!==void 0&&(n=n&16777215|(t.z>0?l0(t.z):0)<<24),t.gain!==void 0&&(this._gain=t.gain),this._flags=n>>>0,this}clear(){return this.count=0,this._readsScene=!1,this}_next(){if(this.count===this._cap){let t=this._cap*2,n=new ArrayBuffer(t*Pn);new Uint32Array(n).set(this._u),this._buf=n,this._f=new Float32Array(n),this._u=new Uint32Array(n),this._cap=t}return this.count++*fo}_put(t,n,a,r,o,s,i,l,c=0,f=0){if(this._air&&this.skipAir)return-1;let h=this._next(),u=this._f,d=this._u;u[h]=n,u[h+1]=a,u[h+2]=r,u[h+3]=o,u[h+4]=s,u[h+5]=this._gain,u[h+6]=c,u[h+7]=f,d[h+8]=Uf(i,l),d[h+9]=(this._flags|t)>>>0;for(let p=10;p<fo;p++)u[h+p]=0;return u[h+22]=this._on,u[h+24]=this._clear,(this._flags&65280)===512&&(this._readsScene=!0),h}veil(t,n,a,r,o,s=1,i=0,l=0){return this._veil(Tf,t,n,a,r,o,s,i,l)}veilRect(t,n,a,r,o,s=1,i=0,l=0){return this._veil(Ef,t+a/2,n+r/2,a/2,r/2,o,s,i,l)}plume(t,n,a,r,o,s,i,l=1,c=0,f=0,h=0,u=0){if(!(l>0)||!(o>0||s>0))return this;let d=this._veilRec(Ys,t,n,a,r,i,l,h,u);if(d>=0){let p=this._f;p[d+18]=o,p[d+19]=s,p[d+20]=c,p[d+21]=f,p[d+25]!==p[d+25]&&(p[d+25]=Math.atan2(a-t,r-n))}return this}_veilRec(t,n,a,r,o,s,i,l,c){let f=this._vs,h=this._put(t,n,a,r,o,f[8],s,i,l,c+f[10]*997);if(h<0)return h;let u=this._f;return u[h+10]=f[0],u[h+11]=f[1],u[h+12]=f[2]+16*f[9],u[h+13]=f[3],u[h+14]=f[4],u[h+15]=f[5],u[h+16]=f[6],u[h+17]=f[7],u[h+23]=f[11],u[h+25]=f[12]!==f[12]&&t!==Ys?0:f[12],h}_veil(t,n,a,r,o,s,i,l,c){return!(i>0)||!(r>0)||!(o>0)?this:(this._veilRec(t,n,a,r,o,s,i,l,c),this)}streak(t,n,a,r,o,s=1,i=0,l=0){if(!(s>0)||!(a>0)||!(r>0))return this;let c=this._put(Rf,t,n,a,r,this._ss[4],o,s,i|0,Math.floor(l));if(c<0)return this;let f=this._f,h=this._ss;return f[c+10]=h[0],f[c+11]=h[1],f[c+12]=h[2],f[c+13]=h[3],this}tri(t,n,a,r,o,s,i,l=1){return l>0&&this._put(co,t,n,a,r,0,i,l,o,s),this}quad(t,n,a,r,o,s,i,l,c,f=1){return f<=0?this:(this._put(co,t,n,a,r,0,c,f,o,s),this._put(co,t,n,o,s,0,c,f,i,l),this)}poly(t,n,a=1,r=t.length>>1){if(a<=0||r<3)return this;let o=t[0],s=t[1];for(let i=1;i+1<r;i++)this._put(co,o,s,t[i*2],t[i*2+1],0,n,a,t[i*2+2],t[i*2+3]);return this}band(t,n,a,r,o,s,i,l=1){let c=a-t,f=r-n,h=Math.sqrt(c*c+f*f);if(l<=0||h<1e-6)return this;let u=-f/h,d=c/h,p=o*.5,g=s*.5;return this.quad(t+u*p,n+d*p,a+u*g,r+d*g,a-u*g,r-d*g,t-u*p,n-d*p,i,l)}ring(t,n,a,r,o,s=1,i=1){return s>0&&a>0&&r>0&&this._put(Sf,t,n,a,r,0,o,s,i>0?i:1,0),this}star(t,n,a,r,o=1,s=1){if(!(o>0))return this;let i=Math.floor(t),l=Math.floor(n),c=s>=2?2:1,f=Math.max(0,Math.round(a));if(this.rect(i,l,c,c,r,o),f<1)return this;let h=Math.ceil(f/2),u=f-h;if(this.rect(i-h,l,h,c,r,o).rect(i+c,l,h,c,r,o),this.rect(i,l-h,c,h,r,o).rect(i,l+c,c,h,r,o),u>0){let d=o*.5;this.rect(i-f,l,u,c,r,d).rect(i+c+h,l,u,c,r,d),this.rect(i,l-f,c,u,r,d).rect(i,l+c+h,c,u,r,d)}return this}ellipse(t,n,a,r,o,s=1){return a>0&&r>0?this.ring(t,n,a,a,o,s,r/a):this}glow(t,n,a,r,o=1,s=2){return a>0&&o>0&&this._put(kf,t,n,a,s,0,r,o),this}rect(t,n,a,r,o,s=1){return a<0&&(t+=a,a=-a),r<0&&(n+=r,r=-r),a>0&&r>0&&s>0&&this._put(_i,t,n,t+a,n+r,0,o,s),this}line(t,n,a,r,o,s,i=1){if(i<=0)return this;if(o<1.5){let l=a-t,c=r-n;if(Math.abs(l)>=Math.abs(c)?l<0:c<0){let f=t;t=a,a=f,f=n,n=r,r=f}this._put(Xs,t,n,a,r,0,s,i)}else this._put(Xs,t,n,a,r,o*.5,s,i);return this}circle(t,n,a,r,o=1){return o<=0?this:a<.75?this.point(t,n,1,r,o):(this._put(Vs,t,n,a,0,0,r,o),this)}point(t,n,a,r,o=1){if(o<=0)return this;let s=a<1?1:Math.round(a),i=Math.floor(t-(s-1)*.5),l=Math.floor(n-(s-1)*.5);return this._put(_i,i,l,i+s,l+s,0,r,o),this}pixel(t,n,a,r=1){return this.point(t,n,1,a,r)}points(t,n){if(this._air&&this.skipAir)return this;let a=this._flags,r=this._gain;for(let o=0,s=0;o<n;o++,s+=Cf){let i=t[s+4];if(!(i>0))continue;let l=this._next(),c=this._f,f=this._u,h=t[s+2],u=_i;if(t[s+5]>=.5&&h*.5>=.75)u=Vs,c[l]=t[s],c[l+1]=t[s+1],c[l+2]=h*.5,c[l+3]=0;else{let d=t[s+5]>=.5||h<1?1:Math.round(h),p=(d-1)*.5,g=Math.floor(t[s]-p),y=Math.floor(t[s+1]-p);c[l]=g,c[l+1]=y,c[l+2]=g+d,c[l+3]=y+d}c[l+4]=0,c[l+5]=r,c[l+6]=0,c[l+7]=0,f[l+8]=Uf(t[s+3]|0,i),f[l+9]=(a|u)>>>0;for(let d=10;d<fo;d++)c[l+d]=0;c[l+22]=this._on,c[l+24]=this._clear,(a&65280)===512&&(this._readsScene=!0)}return this}init(t,n){this._gl=t,this._bufW=n.width,this._bufH=n.height;let a=this._prog=Et(t,zf,Of,"fx");t.useProgram(a.program),t.uniform1i(a.loc.u_aux,0),t.uniform1i(a.loc.u_sun,1),t.uniform1i(a.loc.u_giTex,2),t.uniform1i(a.loc.u_darkMap,3),t.uniform1i(a.loc.u_scene,4),t.uniform1i(a.loc.u_mat,5),t.uniform1i(a.loc.u_matTab,6),this._dummy=Qt(t,{width:1,height:1,data:new Uint8Array(4)}),t.uniform2f(a.loc.u_bufSize,n.width,n.height),t.uniform2f(a.loc.u_invBuf,1/n.width,1/n.height),this._vao=t.createVertexArray(),this._vbo=t.createBuffer(),t.bindVertexArray(this._vao),t.bindBuffer(t.ARRAY_BUFFER,this._vbo),t.enableVertexAttribArray(0),t.vertexAttribPointer(0,4,t.FLOAT,!1,Pn,0),t.vertexAttribDivisor(0,1),t.enableVertexAttribArray(1),t.vertexAttribPointer(1,4,t.FLOAT,!1,Pn,16),t.vertexAttribDivisor(1,1),t.enableVertexAttribArray(2),t.vertexAttribPointer(2,4,t.UNSIGNED_BYTE,!0,Pn,32),t.vertexAttribDivisor(2,1),t.enableVertexAttribArray(3),t.vertexAttribIPointer(3,4,t.UNSIGNED_BYTE,Pn,36),t.vertexAttribDivisor(3,1),t.enableVertexAttribArray(4),t.vertexAttribPointer(4,4,t.FLOAT,!1,Pn,40),t.vertexAttribDivisor(4,1),t.enableVertexAttribArray(5),t.vertexAttribPointer(5,4,t.FLOAT,!1,Pn,56),t.vertexAttribDivisor(5,1),t.enableVertexAttribArray(6),t.vertexAttribPointer(6,4,t.FLOAT,!1,Pn,72),t.vertexAttribDivisor(6,1),t.enableVertexAttribArray(7),t.vertexAttribPointer(7,4,t.FLOAT,!1,Pn,88),t.vertexAttribDivisor(7,1),t.bindVertexArray(null),t.bindBuffer(t.ARRAY_BUFFER,null)}flush(t,n,a){let r=this._gl,o=this.count,s=this._prog;if(this.lastCount=o,!r||!s||o===0)return 0;let i=this._readsScene?this._copyScene(r,t):null;t.bind(),r.enable(r.BLEND),r.blendFunc(r.ONE,r.ONE_MINUS_SRC_ALPHA),r.colorMask(!0,!0,!0,!1),r.useProgram(s.program),r.activeTexture(r.TEXTURE0),r.bindTexture(r.TEXTURE_2D,n.gAux),r.activeTexture(r.TEXTURE1),r.bindTexture(r.TEXTURE_2D,n.sun),r.activeTexture(r.TEXTURE2),r.bindTexture(r.TEXTURE_2D,n.gi),r.uniform2f(s.loc.u_origin,a.camI[0]-1,a.camI[1]-1),r.uniform2f(s.loc.u_camF,a.camF[0],a.camF[1]),r.uniform3fv(s.loc.u_ambient,a.ambNear),r.uniform3fv(s.loc.u_sunColor,a.sunColor),r.uniform4fv(s.loc.u_gi,a.gi),r.uniform1f(s.loc.u_giRange,n.giRange|0);let l=n.dark;return l&&l.tex?(r.activeTexture(r.TEXTURE3),r.bindTexture(r.TEXTURE_2D,l.tex),r.uniform4fv(s.loc.u_dark,l.u),r.uniform4fv(s.loc.u_darkRect,l.rect)):r.uniform4f(s.loc.u_dark,0,0,1,0),r.activeTexture(r.TEXTURE4),r.bindTexture(r.TEXTURE_2D,i||this._dummy),r.activeTexture(r.TEXTURE5),r.bindTexture(r.TEXTURE_2D,n.gMat||this._dummy),r.activeTexture(r.TEXTURE6),r.bindTexture(r.TEXTURE_2D,n.matTab||this._dummy),r.activeTexture(r.TEXTURE0),r.bindVertexArray(this._vao),r.bindBuffer(r.ARRAY_BUFFER,this._vbo),r.bufferData(r.ARRAY_BUFFER,this._cap*Pn,r.STREAM_DRAW),r.bufferSubData(r.ARRAY_BUFFER,0,this._u,0,o*fo),r.drawArraysInstanced(r.TRIANGLE_STRIP,0,4,o),r.bindVertexArray(null),r.colorMask(!0,!0,!0,!0),r.disable(r.BLEND),o}_copyScene(t,n){let a=this._sceneCopy;if(!a||a.width!==n.width||a.height!==n.height){a&&a.dispose(),t.bindFramebuffer(t.FRAMEBUFFER,n.fbo);let r=t.getFramebufferAttachmentParameter(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.FRAMEBUFFER_ATTACHMENT_COMPONENT_TYPE),o=t.getFramebufferAttachmentParameter(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.FRAMEBUFFER_ATTACHMENT_RED_SIZE),s=r===t.FLOAT?o>16?{internalFormat:t.RGBA32F,format:t.RGBA,type:t.FLOAT}:{internalFormat:t.RGBA16F,format:t.RGBA,type:t.HALF_FLOAT}:{internalFormat:t.RGBA8,format:t.RGBA,type:t.UNSIGNED_BYTE};a=this._sceneCopy=yt(t,{width:n.width,height:n.height,attachments:[s]})}return t.bindFramebuffer(t.READ_FRAMEBUFFER,n.fbo),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,a.fbo),t.blitFramebuffer(0,0,n.width,n.height,0,0,n.width,n.height,t.COLOR_BUFFER_BIT,t.NEAREST),t.bindFramebuffer(t.FRAMEBUFFER,null),a.tex[0]}dispose(){let t=this._gl;t&&(this._sceneCopy&&(this._sceneCopy.dispose(),this._sceneCopy=null),this._dummy&&(t.deleteTexture(this._dummy),this._dummy=null),this._prog&&t.deleteProgram(this._prog.program),this._vao&&t.deleteVertexArray(this._vao),this._vbo&&t.deleteBuffer(this._vbo),this._prog=null,this._vao=null,this._vbo=null,this._gl=null)}}});var Df,qs,Pf,jf,Bf,Gf=Zt(()=>{Un();Df=`${L0}
${In}
${Ea}
${ha}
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
`,qs=Object.freeze({albedo:1,depth:2,normal:3,emissive:4,occluder:5,scene:6,sun:7,gi:8,shafts:9,linear:10,lightHatch:11,lightStops:12,shadow:13,material:14,occlusion:15}),Pf=9,jf=3,Bf=`${L0}
${In}
${ha}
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
`});function Hf(e,t,n){let a=n.width,r=n.height,o=yt(e,{width:a,height:r,attachments:[{filter:e.LINEAR}]}),s=yt(e,{width:a,height:r,attachments:[{filter:e.LINEAR}]}),i=Et(e,Bt,Df,"grade"),l=i.loc;e.useProgram(i.program),e.uniform1i(l.u_hdr,0),e.uniform1i(l.u_bloom,1),e.uniform1i(l.u_aux,2),e.uniform1i(l.u_palA,3),e.uniform1i(l.u_palB,4),e.uniform1i(l.u_lutA,5),e.uniform1i(l.u_lutB,6),e.uniform1i(l.u_albedo,7),e.uniform2f(l.u_invBuf,1/a,1/r);let c=Et(e,Bt,Bf,"debugview"),f=c.loc;e.useProgram(c.program),e.uniform1i(f.u_albedo,0),e.uniform1i(f.u_aux,1),e.uniform1i(f.u_tex,2),e.uniform2f(f.u_invBuf,1/a,1/r);let h=Qt(e,{width:1,height:1,depth:1,data:new Uint8Array([0,0,0,255])}),u=Qt(e,{width:1,height:1,data:new Uint8Array([0,0,0,255])}),d=new Float32Array(4),p=new Float32Array(1),g=new Float32Array(4),y=new Float32Array(4),M=new Float32Array(4),S=new Map,x=new Set;function m(w){if(w==null)return null;let E=S.get(w);if(E!==void 0)return E;let C=Ps(w);if(!C)return x.has(w)||(x.add(w),console.warn(`[lut] palette "${String(w)}" is not registered \u2014 passing colours through`)),null;let F=C.size,H={lut:Qt(e,{width:F,height:F,depth:F,data:C.data}),pal:Qt(e,{width:256,height:1,data:C.palette}),size:F,buildMs:C.buildMs};return S.set(w,H),e.bindTexture(e.TEXTURE_3D,null),e.bindTexture(e.TEXTURE_2D,null),H}function b(w,E){e.uniform1fv(w.u_clsZ,E.z),e.uniform1i(w.u_clsWorld,E.world),e.uniform1i(w.u_clsSky,E.sky),e.uniform1i(w.u_clsCount,E.count)}return{target:o,scratch:s,get texture(){return o.tex[0]},resolve:m,render(w,E,C,F,H,j,W=o,G=null){let $=j?m(F.palette):null,te=$&&F.opts[1]>0?m(F.paletteB):null;W.bind(),e.disable(e.BLEND),e.useProgram(i.program),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,w),e.activeTexture(e.TEXTURE1),e.bindTexture(e.TEXTURE_2D,E),e.activeTexture(e.TEXTURE2),e.bindTexture(e.TEXTURE_2D,C),e.activeTexture(e.TEXTURE3),e.bindTexture(e.TEXTURE_2D,$?$.pal:u),e.activeTexture(e.TEXTURE4),e.bindTexture(e.TEXTURE_2D,te?te.pal:u),e.activeTexture(e.TEXTURE5),e.bindTexture(e.TEXTURE_3D,$?$.lut:h),e.activeTexture(e.TEXTURE6),e.bindTexture(e.TEXTURE_3D,te?te.lut:h),e.activeTexture(e.TEXTURE7),e.bindTexture(e.TEXTURE_2D,G||u),y[0]=G&&F.land?F.land[0]:0,y[1]=F.land?F.land[1]:0,y[2]=F.land?F.land[2]:0,e.uniform4fv(l.u_land,y),e.uniform4fv(l.u_grade,F.grade),e.uniform3fv(l.u_tint,F.tint),d[0]=F.opts[0],d[1]=F.opts[1],d[2]=$?te?2:1:0,d[3]=F.opts[3],e.uniform4fv(l.u_opts,d);let Y=F.post;return g[0]=Y?Y[0]:0,g[1]=Y?Y[1]:F.grade[3],g[2]=F.frame?F.frame[3]:0,F.ctx&&F.ctx.bloomQuantized&&(g[0]=0),g[3]=F.ptQ?1:0,e.uniform4fv(l.u_post,g),e.uniform2iv(l.u_clsAnchor,H.anchor),b(l,H),e.bindVertexArray(null),e.drawArrays(e.TRIANGLES,0,3),e.activeTexture(e.TEXTURE5),e.bindTexture(e.TEXTURE_3D,null),e.activeTexture(e.TEXTURE6),e.bindTexture(e.TEXTURE_3D,null),W.tex[0]},renderDebug(w,E,C,F,H,j=1,W=o){return W.bind(),e.disable(e.BLEND),e.useProgram(c.program),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,E),e.activeTexture(e.TEXTURE1),e.bindTexture(e.TEXTURE_2D,C),e.activeTexture(e.TEXTURE2),e.bindTexture(e.TEXTURE_2D,F),e.uniform1i(f.u_view,qs[w]||qs.linear),p[0]=j,e.uniform1fv(f.u_gain,p),M[0]=1,M[1]=Pf,M[2]=jf,e.uniform4fv(f.u_lview,M),b(f,H),e.bindVertexArray(null),e.drawArrays(e.TRIANGLES,0,3),W.tex[0]},dispose(){o.dispose(),s.dispose(),e.deleteProgram(i.program),e.deleteProgram(c.program),e.deleteTexture(h),e.deleteTexture(u);for(let w of S.values())w&&(e.deleteTexture(w.lut),e.deleteTexture(w.pal));S.clear()}}}var Kf=Zt(()=>{V0();Gf();gr()});function br(e,t){let n=e&&e.loop>0?+e.loop:0;return n>0&&t>0?n/Math.max(1,Math.round(n/t)):t}function $s(e={}){let t=Math.PI/180,n=dt(e.unit),a=(e.azimuth??110)*t,r=Math.min(90,Math.max(0,e.elevation??45)),o=r*t,s=!!e.behind,i=Math.sin(o),l=Math.cos(o),c=x=>Math.round(x*1e6)/1e6+0,f=[c(-Math.cos(a)),c(Math.sin(a))],h=e.color?[e.color[0],e.color[1],e.color[2]]:null,u=e.intensity??1,d=i>.001?Math.min(3,l/i):3,p=e.face!==void 0?Math.min(1,Math.max(0,e.face)):Xf(r,s),g=s?.9:.6+.35*l,y=e.length??n.len(90)*d*(s?1.5:1),M=e.caster??Math.min(n.len(48),e.length!==void 0?e.length*48/90:n.len(48)*Math.max(.25,d)),S={sun:{enabled:!0,dir:f,face:c(p),wrap:c(g),shadowLength:c(y),cast:{dist:c(Math.min(2*n.len(160),(e.length??n.len(160))*Math.max(.25,d))),casterDist:c(Math.max(0,M)),casterThrow:c(Math.max(0,e.throw??Math.max(.25,d))),actorDist:c(e.actor??n.len(24)*Math.min(1,Math.max(.75,d)))}}};return h&&(S.sun.color=h),e.intensity!==void 0&&(S.sun.intensity=u),s&&(S.rim={plane:!0,dir:f,gain:c(1.2*u),width:2},h&&(S.rim.color=h)),S}function Xf(e=45,t=!1){let n=Math.sin(Math.min(90,Math.max(0,e))*(Math.PI/180));return t?.3+.15*n:.35+.65*n}function Js(e){if(!e||!e.palette)return"";let t=e.lights?+e.lights.dither:NaN,n=e.grade?+e.grade.dither:NaN,a=[];return t>Qn.lights&&a.push(`lights.dither ${t} is over ${Qn.lights}`),n>Qn.grade&&a.push(`grade.dither ${n} is over ${Qn.grade}`),a.length?`dither: ${a.join(" and ")} with a palette set: the seam between two palette entries becomes a stipple of single px across every lit surface. Keep lights.dither \u2264 ${Qn.lights} and grade.dither \u2264 ${Qn.grade}; steps round a lamp are cured by ramps that hold the lamp-lit tones and by lights.wobble 0.1\u20130.4, not by a wider dither.`:""}var Wf,ea,Qn,Na=Zt(()=>{nt();Wf=Object.freeze([["palette","null","registered palette name or a STABLE colour array; null = no snap","24\u201396 colours as hue ramps"],["paletteB / paletteMix","null / 0","second palette and cross-fade 0..1",""],["grade.exposure","1","multiplies the lit image before the shoulder","0.8\u20131.2"],["grade.contrast","1","contrast about 0.5 (sRGB)","0.9\u20131.1"],["grade.saturation","1","0 = grey","0.75\u20131.1"],["grade.tint","[1,1,1]","multiplies the image (keep ~neutral: tint shifts every material)",""],["grade.shoulder","0.6","identity below, soft roll-off to 1 above","0.5\u20130.8"],["grade.dither","0.03","width of the dithered seam between two palette entries (0 hard, 1 full ordered gradient); wide dither reads as a checker at 1\xD7. Past 0.06 with a palette set the renderer says so once (ditherNotice)","0\u20130.06"],["grade.ditherFar","0","the same behind the play plane [bg]","0"],["grade.bands","0","> 0: light quantised to that many perceptual bands before shading","0"],["sky.top / sky.bottom","[.03,.03,.03] / [.05,.05,.05]","sky gradient (unlit; \xD7 sky.gain) [bg]",""],["sky.gain","1","sky brightness [bg]","0.5\u20131.5"],["sky.glow {x,y,radius,color}",".5, .1, .6, black","glow blob (x, y view fractions; radius of the view height) [bg]","radius 0.45\u20130.6"],["sky.glow {levels,dither,radiusY,ramp}","3 when sky.glow is given, else 0; 0.2, = radius, \u2013","the glow as 1\u20134 FLAT levels, layer-anchored dither, ellipse, colour per level [bg]. levels > 0 REBUILDS the gradient px the sky pass wrote (z 1.0) from these numbers; a px whose albedo is not that gradient (a painted sky layer, a kit drawn on the sky plane) keeps it, so a sky you painted whole needs no sky.glow block (or levels 0)","levels 3, dither 0.2"],["well {x, y?, parallax}","\u2013, \u2013, 0.25","anchor the glow / shaft source in FAR-LAYER px (y for scenes that scroll vertically) [bg]",""],["ambient.near / ambient.far","[.3,.3,.3] / [.4,.4,.4]","fill at z = FRONT \u2192 at the last background band","near 0.05\u20130.3, far 0.1\u20130.45"],["ambient.bg1 / bg2 / bg3","\u2013","a background band's own constant ambient [bg]",""],["ambient.ceiling","\u2013 (silent)","true, or the share of the key the fill must stay under (0.5): ONE console line per scene when ambient.near is past it \u2014 the key = the sun + the strongest light of the frame; past half of it lit and shaded sides sit under a stop apart (flat light). stats.ambientCeiling holds fill / key for every env, asked or not","true while lighting a scene"],["ambient.form","0","the fill comes from the sky: a facet facing up gets (1 + form) of it, one facing down (1 \u2212 form). The form a mass keeps where no key reaches (in shade, and behind the play plane where the GI is one constant) [rigid]","0.4\u20130.7 with relief normals"],["fgLight","0.1","share of key / GI the framing foreground (z < frameZ) gets","0\u20130.2"],["sun.enabled","true","key light on",""],["sun.dir","[0.35, 0.94]","direction the light TRAVELS (x right, y down)","mostly down"],["sun.color / sun.intensity","white / 1 (0.6 without a sun block)","key light","intensity 0\u20131.6"],["sun.wrap","0.6","normal wrap of the key (face + wrap\xB7N\xB7L)","0.3\u20130.9; relief 0.9\u20131"],["sun.face","1","share of the key a CAMERA-FACING px gets (flat normal); a facet tilted away gets face \xD7 nz. < 1 = tops, ledges and lit flanks carry the key, faces sit in half light (high suns). FIGURES TAKE IT TOO: a flat-drawn mover is all camera-facing px, so every px of it gets exactly face \xD7 the key (one tone per colour, never a split) and it sits in the same half light as the walls round it. A figure whose ramp was picked for the full key reads a step dark under face < 1: lift it with env.actorLight, or pass keyLight({ face: 1 })","noon 0.35\u20130.5; 1 elsewhere"],["sun.shadowLength / softness / bias / slack / maxDist","90 / .5 / .012 / .75 / 48","depth-offset shadows (shadowLength and maxDist are px that scale with the frame)",""],["sun.casterMin / casterClamp / farFade / shadowStrength",".24 / Z.HERO / [WALL+.015, bgStart] / 1","who casts; receivers fade before the background",""],["sun.cast {dist, floor, floorFar, near, spread, soak, topDist}","160, .2, .55, [40,88], .06, [2.5,6], = dist","play-plane cast shadow (umbra floor, steps by distance; spread = the half-tone band at a shadow's edge, 2 \xD7 spread \xD7 distance px wide and drawn from where that is a whole px: within 0.5 / spread px of its caster a shadow is crisp, so a short one is all umbra; spread 0 = crisp at any distance)","floor 0.18\u20130.25, floorFar ~0.55"],["sun.cookie {scale, contrast, speed, coverage, softness, wind, fps, far}","140, 0 (off), 0, .55, .5, [1,.25], 12, 0","dappled light patches (contrast > 0 turns them on; speed > 0 makes the scene boil)","contrast \u2264 0.3, speed 0"],["sun.cookie {kind, aspect, farAspect}","'dapple', 1.5, 3","kind 'cloud' = CLOUD SHADOW, the key that is SEEN to move: a few large masses (scale px wide, scale / aspect tall) in two flat levels (umbra + a half-tone band `softness` wide) that TRANSLATE by whole px (wind \xD7 speed), so a shadow slides and nothing boils. Evaluated at the px's own layer position: with `far` > 0 the planes behind show it too (each at its own scale and speed \xD7 its parallax, squashed by farAspect: shadows lying on a sea, a plain), moving in time only, never with the camera [bg, rigid]. The dapple (default) is leaf light: it morphs, and at contrast < 0.3 its drift changes a few px in a hundred. stats.key.cloud says which","contrast 0.3\u20130.45, scale 200\u2013300, speed 4\u201310, far 0.5\u20130.8"],["sun.cast {casterDist, self}","48, true","FORM CASTERS: a play-plane solid painted with occ OCC_CAST (176; gfx/pixelbuf.js) keeps its own light \u2014 the key never shades it with its own body \u2014 and throws its shadow at most casterDist px: nothing more than casterDist px from a form caster is shaded by it, on the ground or on another form caster. casterDist is ONE length for every form caster of the frame, the CAP: under it each caster throws as far as its own body runs along the light (the casterThrow row), so a low prop's shadow is as long as the prop is tall and only a mass taller than the cap reaches it. keyLight() writes the cap from the elevation (48 up to 45\xB0, 28 at 60\xB0, 13 at 75\xB0, never under 12; its `caster` option sets it outright). A thing whose shadow must be longer than the cap, or lie apart from its body, leaves the per-frame cast: a thin thing held off the ground (a rail, a bar on posts) is painted occ 0 with contact shade (paint/rimbake.js bakeOcclusion), a standing mass gets its own baked cast (bakeCast with its `length` and `perByte`). For a mass with its own normals over what it shades (a hull, an envelope, a tank, a boulder); ground and ledges stay occ 255. self false = every solid is a form caster. A low sun with occ 255 masses otherwise puts each mass and everything `dist` px behind it in umbra","casterDist 12\u201364"],["sun.cast.casterThrow","1 (0 with a casterDist of your own)","px of shadow a FORM CASTER throws per px of its OWN BODY along the light, up to casterDist. The cast reads a silhouette, so the body behind the face that looks at a receiver stands for the caster's height: a bar 2 px thick throws 2 px \xD7 casterThrow, a prop 9 px tall 9 px \xD7 casterThrow, a tall mass the whole casterDist, and a rounded body a rounded shadow. An upright throws from its FOOT by the body straight above it: a pole 2 px thick under a side key throws a line as long as it is tall \xD7 casterThrow from its foot (beside its length only its thickness \xD7 casterThrow). keyLight() writes cot(elevation), 0.25 \u2026 3 (1.28 at 38\xB0, 1 at 45\xB0, 0.58 at 60\xB0; its `throw` option sets it outright). A COVER is exempt: an awning, a porch roof, a roof over an open side painted occ OCC_COVER (192; gfx/pixelbuf.js) shades everything within casterDist px down-light of it however thin it is. 0 = no such limit for any form caster, and that is what an env gets that sets casterDist itself and no casterThrow (the length it names is thrown by every form caster). Not applied with self false","0.25\u20133; 0 for the plain sweep"],["sun.cast.actorDist","\u2013 (no cap of its own)","px a MOVER throws its shadow: every px the frame drew that is not the play layer's own (a figure, a carried prop, a Batch platform). Caps the depth-offset shadow (a figure onto the wall behind it) and the cast march (a Batch solid) alike; the scene's own relief keeps shadowLength / maxDist / cast.dist. keyLight() sets it (24 px \xD7 the frame unit, less under a high key), so a low key that runs the scene's shadows long leaves a figure a short one. Needs the play layer's caster map (the renderer builds it for every scene)","12\u201332 \xD7 the frame unit"],["sun.farShadowAir","1","share of the shafts and area pools (env.areas) that still lands on a background px in FULL baked key shade (needs sun.farShadow). They are added after the key, so at 1 they lift a baked shade back to the plane's mid value [bg, rigid]","0.2\u20130.5"],["fog.keepShade","0","share of the haze taken off a background px in FULL baked key shade (needs sun.farShadow; mark door voids, deep undersides, the lee of a mass with paintKeyShade / castKeyShade): the darks of a far plane survive a daylight haze [bg, rigid]","0.4\u20130.7"],["rim {plane, minThick}","false, 10","the rim as a LIT PLANE (plane: true \u2014 ask for this one): an edge that faces the light along x is round(width \xD7 |dir.x|) px wide, one that faces it along y round(width \xD7 |dir.y|) (width default 2 here: 2 px where the edge faces the key squarely, 1 where it grazes it), and only a mass at least minThick px thick, into the mass and along the edge, takes it: posts, poles, crate lips, ropes, nets and grass keep their own colour. The foreground takes none unless fg is given (true / 'all'). solid defaults to 0.3; undithered and under the bloom threshold like the line. stats.key.rim = 3","width 2, minThick 8\u201314, gain 1\u20132.5"],["sun.farWell / farWellRange","0 / [.05,.35]","farWell > 0 WITH env.shafts: background layers get the key only where the frozen shaft haze amount passes farWellRange (the well). 0 = the key reaches every far layer. Without a shafts block the gate is off (a warning says so); a well with no visible haze = shafts.intensity 0 [bg]","0; 1 with a well"],["sun.farShadow","\u2013 (off)","key share left in a baked KEY SHADE behind the play plane: on background layers the occ byte becomes how deep a px sits in the key's shadow (paint/surface.js castKeyShade, paintKeyShade). The px keeps its relief and the fill, so the shaded part stays a form [bg, rigid]","0.1\u20130.25"],["litClamp","0.7","the brightest channel a non-emissive px reaches (the colour is scaled down whole, hue kept): keeps lit surfaces under the hot palette entries. White under a warm SUN needs 1\u20131.1, or it stops at a light grey and snaps to whatever pale entry is nearest; white under a warm LAMP is the lamp case (at 1\u20131.1 its pool sits near white and takes the ramp's own top steps)","0.42\u20130.7 lamps (on white 0.6\u20130.8); 1\u20131.1 sunlit white"],["warmCap {clamp, knee, ratio}","off (clamp .45, knee .6, ratio [1.15,1.6])","light whose r/g is in ratio stops at clamp through a shoulder",""],["emissiveGain","0.5","self-brightness of emissive pixels (albedo \xD7 emis \xD7 4 \xD7 gain)","0.25\u20131"],["gi.intensity","1","scale of the bounce / emitter light","0.6\u20131.4"],["gi.emissiveGain","1","how strongly emissive pixels light the scene","1\u20133 (small emitters need more)"],["gi.bgGain","0.3","emitters on background layers, relative",""],["gi.lightGain","0.35","addLight() disc gain",""],["gi.sky / gi.skyBelow","[0,0,0] / 1","skylight radiance and its share from below (world-space sky map)","outdoors 0.1\u20130.25; closed 0"],["gi.far","0.55","constant GI behind the play plane = sky \xD7 far [bg]",""],["gi.depthFalloff / normal / dirSign","2 / .7 / 1","GI behind the wall, normal response, direction sign",""],["gi.absorption / bounce / solidDepth / emitMin / opaqueAt / emitterOpacity / bgOpacity",".008 / 1 / 4 / .02 / .5 / .1 / 0","transport details (passes/gi.js)","solidDepth 6\u201312 in caves"],["gi.cadence / cadenceFrom / lowPool / edgeFade","2 / 0 / 1 / 0","perf knobs",""],["fog {near, far, density, start}","[.21]\xD73, [.52]\xD73, .825 (0 without a block), .46","depth fog behind the play plane only; the defaults give 24 / 48 / 70 % at z .68 / .80 / .92 [bg]","bg1 ~20\u201325 %, bg2 ~45 %, bg3 ~75 %"],["fog.hue","0","share of the material's own hue the fog colour takes on (its luma unchanged): a warm far mass in bright daylight stays warm and lighter instead of going to the fog's grey-blue [bg, rigid]","0.4\u20130.6 high-key daylight"],["fog.form","0","share of the key's MODELLING (lit facets brighter, shaded facets darker than a flat face) kept through the depth fog: the fog veils the body, the form stays [bg, rigid]","0.4\u20130.7 with relief normals behind"],["fog {heightFalloff, baseY, heightRange, mist, mistScale, mistSpeed, mistFps, emissiveCut}","0, view bottom, view height, 0, 90, 6, 10, 0","height fog, quantised mist (no drift when rigid), far emitters cut through [bg]","mist \u2264 0.05"],["shafts.enabled / mode / dir / origin","true when env.shafts is given, else off / auto / sun.dir / \u2013","god rays (parallel or radial); FROZEN per scene in scrolling scenes [bg]","parallel"],["shafts.color / intensity / gain","[1,1,1] / .75 / 1","haze colour and strength [bg]","intensity 0.3\u20131"],["shafts.sky","1","share of the haze added over SKY px (z 255). Over a painted sky the haze draws its own discs and arcs round the source: 0\u20130.2 keeps it on the far layers only [bg]","0\u20130.2 over a painted sky"],["shafts.decay / density / zNear / zFar / zFrame",".985 / 1.5 / .5 / .95 / .2","march reach and the volume's depth range [bg]","decay 0.96\u20130.99"],["shafts.occlusion / midOcclusion / softness / sourceDepth / farGain / glowWeight / skyLum",".4 / .15 / .4 / 20 / .9 / 1 / 0","volume definition [bg]",""],["shafts.source {x, y, radius, radiusY, power} / sources[\u22642]","sky.glow","bright source region; radiusY \u226B radius + power 2 = flat-topped column [bg]",""],["shafts.streak {scale|count, contrast, speed, parallax, sway, breathe}","{36, .26, 0, .1, 0, 0}","beam structure (frozen at t = 0 when rigid) [bg]","contrast \u2264 0.3"],["shafts.levels / levelTop","3 / .9","haze resolved to flat levels with binary beam edges at full res [bg]","levels 3"],["shafts.peak / peakNear / peakRange","1 / 1 / [.45,.95]","frozen-light resolve: mean vs brightest moment per layer pixel [bg]",""],["shafts.noise / motes / fps / anchor / overlay","0 / 0 / 12 / world / \u2013","dust variation along the beams, mote sparkle, beam animation steps per second (0 = continuous), what the half-res grid is locked to ('world' | 'screen'). overlay: 'far' breaks the rigid rule on purpose: only for seeing a rigid check fail [bg]",""],["bloom.enabled / threshold / knee / intensity","true / .95 / .5 / 1.6","glow source and strength","threshold 0.9\u20131.2, intensity 1\u20133"],["bloom.radius / halo / tight / emissive / sky / max / gain","10 / .1 / 1.4 / .8 / .1 / 6 / 1",'shape of the glow (a wide halo on small emitters draws a flat "soap bubble")',"radius 10, halo 0.1"],["bloom.quant / hyst / half / dither / ditherFar",".05 / .2 / 0 / 0 / 0","glow as flat levels with hysteresis (no flicker between palette steps)","quant 0.05"],["bloom.land / landGain / landMax",".85 / 4 / 1.5","share of the glow that lands on a surface as light on its material (\xD7 albedo \xD7 landGain, \u2264 landMax \xD7 the plain add): bricks round a lamp brighten in their own hue, joints stay dark. Sky, emitters: plain add. 0 = a flat veil (grey / violet discs over dark walls)","land .85; 0 only for a lens-glare look"],["bloom.glow {gain, radius, window, threshold, knee, points, step, stepDither}","{1.8, 8, 10, .02, .04, true, 0, 0}","a light's presence in the air: wide smooth halo round 'point' lights' emitters","gain \u2264 2, radius 6\u201310"],["lights.enabled / k","true / 3","analytic surface term of addLight kinds point / spark / glow / pools","k 2\u20134"],["lights.falloff / cutoff / steps",".55 / 2 / [[.635,1.1],[.32,.42],[.15,.15]]","u = e^(\u2212d / (falloff\xB7radius)) \u2192 value through steps; cut at cutoff\xB7radius",""],["lights.levels / fade","0 / .4","flat levels of the falloff (0 smooth, \u22121 three hard steps); fade end. Flat levels on a standing light = hard concentric discs","levels 0"],["lights.color / tint / tintNear","own / [1,1,1] / [1,1,1]","one colour for every point / spark light; multiplier; extra tint near the light",""],["lights.soak / shadow / free / normal / stride","28 / 6 / 3 / .3 / 2","occlusion march: soak = px a light fades over INSIDE the solid it touches; shadow = px over which it fades through OTHER solids (bigger = lighter shadows); free = px passed for free; normal = how much a surface facing the light gains (bumps, bevels, tilted blocks)","speckle: shadow 2, soak 40; figures by a lamp: shadow 12\u201316"],["lights.penumbra","0","soft occluder shadows: two more rays to the light's edges (\xB1 penumbra \xD7 distance) \u2014 the shadow of an occ 255 solid gets a half-tone band that widens away from it instead of a stepped hard wedge (3\xD7 the march cost of point / glow lights)","0.15\u20130.25 by shelves, beams, props"],["lights.shadowMin","0","least share of a point light that gets through other solids: the floor of every occluder shadow (an occ 255 figure by a lamp throws a readable shadow, not a black cone)","0.25\u20130.45"],["lights.dither / wobble / wobbleScale",".02 / .4 / 9","world-anchored dither seam and noise that bends the falloff contours (0 / 0 = the palette draws contour RINGS round every light). A dither past 0.02 stipples every lamp pool with single px: with a palette set the renderer says so once (ditherNotice); break rings with wobble and with ramps that hold the lamp-lit tones instead","dither \u2264 0.02, wobble 0.1\u20130.4"],["lights.breath / breathPeriod / arrive / budget",".02 / 4.2 / 9 / 12","slow swell of point lights; ticks to come on; lights shown in full (past it the furthest from the view centre fade: addLight({ important: true }) keeps one, the renderer names the faded ones once)","breath \u2264 0.03"],["loop","0 (off)","seamless-loop length in seconds: every time-driven period (lights.breathPeriod, shafts.streak.swayPeriod / breathePeriod) snaps to a divisor of it and every drift (fog.mistSpeed, sun.cookie.speed, shafts.streak.speed, shaft noise) stops. Time-driven fields otherwise: breath 4.2 s, sway 24 s, breathe 6.5 s","the clip length (films / GIF loops)"],["lights.spark {k, reach, lit, self, levels, dither, wobble}","{.5, 1.5, .12, .2, 3, .1, .35}","small carried light; weak on the HERO band (its carrier)","levels 3"],["lights.glow {k, reach}","{1, .6}","kind 'glow': own colour, lit scenes too",""],["lights.pool {enabled, k, reach, min, own, normal, levels, dither, wobble}","{true, 2.2, 1.8, .2, true, .55, 0, 0, = lights.wobble}","'plain' lights as pools of light in a dark scene","k 2\u20132.5"],["dark / darkGain","0 / 1","darkness of the play plane + foreground (\xD7 setDarkMap map)","0\u20130.95"],["darkAmbient","0.6","share of the fill that dims with darkness (rest = floor that keeps form)","0.6\u20130.85"],["darkFar / darkFarGain / darkFarRate","= dark / 1 / 3.5","constant darkness behind the play plane, eased per second [bg]",""],["toe","\u2013","[r,g,b] darkest lit tone (soft max) or [r,g,b,K] fading lift","K 5"],["toeAlbedo","\u2013","[gain, refLuma, low]: toe follows albedo (dark keeps form)","[0.3, 0.014, 0]"],["actorLight","\u2013","least light an actor-band pixel (HERO \u2026 ACTOR) receives","open-shade level"],["frame","\u2013","[r,g,b] or {color, z}: EVERY px nearer than z (default .18: NEAR and FORE) outputs this one flat colour \u2014 no light, bloom, dither or detail. A near layer that must show lit detail goes past z (or set z lower)","the palette's darkest ink; z .1\u2013.18"],["areas / areaGlow {color, gain, levels, spread, height}","\u2013 / {[.2,.2,.2], 1, [1,.55,.25], 1, 110}","columns of glow rising from world points, in each layer's own px [bg]",""],["areas[] {x, y, w, h, color, gain, shape, falloff, onMaterial, level}","\u2264 8; color / gain = areaGlow's, column, 1, 0, 1","one SPILL of light onto everything behind the play plane, placed in each layer's own px at the point's home camera (rigid: keep x, y fixed, e.g. a lamp's pivot, never its swinging bob). shape 'column' rises from (x, y); 'pool' is an ellipse w \xD7 h round it. gain multiplies areaGlow.gain; falloff = share kept per background band further back (wall 1, bg1 f, bg2 f\xB2, bg3 f\xB3, sky f\u2074); onMaterial = share that lands \xD7 the layer's albedo (sky px: plain); level 0..1 is held to 8 steps (a lamp that kindles) [bg]","pool w 80\u2013160; falloff 0.6\u20130.8; onMaterial 0.5\u20131"],["areaGlow.wobble","0.25","how far a layer-anchored noise bends the edge of a 'pool' spill (0 = clean ellipses) [bg, rigid]","0.15\u20130.3"],["rim {dir, width, color, gain, emissive, glow, fg}","\u2013 (off); sun.dir, 1, sun.color, 1, 0, 0, true","light from BEHIND on silhouette edges: a play-plane or foreground px whose neighbour toward the light (dir = the way the light TRAVELS, snapped to 8 ways; 1\u20134 px) is a background layer or the sky adds albedo \xD7 color \xD7 gain. emissive / glow: + that share of the neighbour's own emissive light / of the area glow there (light bleeding through). fg false = play plane only. With env.frame the flat band takes the rim too. Receivers are never behind the play plane","gain 0.4\u20131.5, width 1; glow \u2264 1"],["rim {line, solid, bloom}","false, 0.5, false","the rim as ONE UNBROKEN LINE (line: true; also on when solid or bloom is given; off by default: an env with only rim {width, color, gain} gets the plain albedo \xD7 color \xD7 gain rim): the share `solid` of it is the light's own colour whatever the albedo under it (an ink outline or a flat black frame px takes it too; albedo alone leaves a dotted edge), a rim px is never dithered by the grade, and it stops just under bloom.threshold, so gain is free of the bloom (bloom true = let it glow; a blooming rim slides its halo over the planes behind). Without line = albedo \xD7 color \xD7 gain only, dithered: a dotted edge wherever the edge px is dark. fg 'all' = a foreground px takes the rim against the play plane too (rope coils, caps of a fore frame in front of a lit deck), not only against the background. A rim for the planes BEHIND the play plane is baked: paint/rimbake.js bakeRim","solid 0.4\u20130.8; gain 1\u20133"],["fog.layers {bg1, bg2, bg3: {density, amount, color}}","\u2013 (the one fog curve)","a background band's own fog: density = fog.density for that band, or amount = its fog share 0..1 outright; color = one flat fog colour for it (else fog.near \u2192 fog.far). One haze step per plane [bg, rigid]","amount .2 / .45 / .7"],["occlusion {fill, key}","0.6, 0.3","how far a px's baked ao byte (paint/rimbake.js bakeOcclusion: contact and crevice darkening from the forms, on any plane) dims the fill and the key (and lamps). 0, 0 = the ao byte is ignored [rigid: a constant of the layer's own px]","fill 0.4\u20130.8, key 0.2\u20130.4"],["dof {focus, range, strength}","\u2013 (off); the middle of the play band, its half depth + .02, 0.6","depth of field on the play band and foreground ONLY: a px mixes toward the mean of its 3 \xD7 3 neighbours of the same scroll layer by strength \xD7 how far its z lies outside focus \xB1 range (full at 2 \xD7 range). Only out-of-focus px of the same layer are tapped: silhouettes stay crisp; background softness is baked into the layers, never blurred here","strength 0.4\u20130.8"]]);ea=(e,t)=>e&&e.loop>0?0:t;Qn=Object.freeze({lights:.02,grade:.06})});var Vf,Yf,Zf=Zt(()=>{Un();Vf=`#version 300 es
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
`,Yf=`${L0}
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
`});var Qs,Za,za,uo,el=Zt(()=>{V0();Zf();Qs=13,Za=Qs*4,za=1024,uo=class{constructor(t,n,a=1024){this.width=t,this.height=n,this._cap=a,this._buf=new ArrayBuffer(a*Za),this._f=new Float32Array(this._buf),this._u=new Uint32Array(this._buf),this.count=0,this.lastCount=0,this._cx0=0,this._cy0=0,this._cx1=t,this._cy1=n,this._atlasH=256,this._atlas=new Uint8Array(za*this._atlasH),this._entries=new WeakMap,this._shelfX=0,this._shelfY=0,this._shelfH=0,this._dirty=!0,this._warnedFull=!1,this._gl=null,this._prog=null,this._vao=null,this._vbo=null,this._tex=null,this._texH=0,this.target=null}clear(){return this.count=0,this.unclip(),this}_next(){if(this.count===this._cap){let t=this._cap*2,n=new ArrayBuffer(t*Za);new Uint32Array(n).set(this._u),this._buf=n,this._f=new Float32Array(n),this._u=new Uint32Array(n),this._cap=t}return this.count++*Qs}_put(t,n,a,r,o,s,i,l,c){let f=this._next(),h=this._f;h[f]=t,h[f+1]=n,h[f+2]=a,h[f+3]=r,h[f+4]=o,h[f+5]=s,h[f+6]=i,h[f+7]=0,h[f+8]=this._cx0,h[f+9]=this._cy0,h[f+10]=this._cx1,h[f+11]=this._cy1;let u=c<=0?0:c>=1?255:c*255+.5|0;this._u[f+12]=(l>>16&255|l&65280|(l&255)<<16|u<<24)>>>0}rect(t,n,a,r,o,s=1){a<0&&(t+=a,a=-a),r<0&&(n+=r,r=-r);let i=Math.round(t),l=Math.round(n),c=Math.round(t+a),f=Math.round(n+r);return c>i&&f>l&&s>0&&this._put(i,l,c-i,f-l,0,0,0,o,s),this}px(t,n,a,r=1){return r>0&&this._put(Math.round(t),Math.round(n),1,1,0,0,0,a,r),this}bitmap(t,n,a,r,o,s,i=1,l=1){if(!t||i<=0||n<=0||a<=0)return this;let c=this._entries.get(t);if((!c||c.w!==n||c.h!==a)&&(c=this._add(t,n,a),!c))return this;let f=l<1?1:Math.round(l);return this._put(Math.round(r),Math.round(o),n*f,a*f,c.x,c.y,f,s,i),this}clip(t,n,a,r){return this._cx0=Math.round(t),this._cy0=Math.round(n),this._cx1=Math.round(t+a),this._cy1=Math.round(n+r),this}unclip(){return this._cx0=0,this._cy0=0,this._cx1=this.width,this._cy1=this.height,this}invalidate(t){let n=this._entries.get(t);return n&&this._copy(t,n),this}_add(t,n,a){if(n>za||t.length<n*a)return console.warn("[ui] bitmap too large or shorter than w*h \u2014 skipped"),null;for(this._shelfX+n>za&&(this._shelfY+=this._shelfH,this._shelfX=0,this._shelfH=0);this._shelfY+a>this._atlasH;){if(this._atlasH>=4096)return this._warnedFull||(this._warnedFull=!0,console.warn("[ui] bitmap atlas is full")),null;let o=new Uint8Array(za*this._atlasH*2);o.set(this._atlas),this._atlas=o,this._atlasH*=2,this._dirty=!0}let r={x:this._shelfX,y:this._shelfY,w:n,h:a};return this._shelfX+=n,a>this._shelfH&&(this._shelfH=a),this._entries.set(t,r),this._copy(t,r),r}_copy(t,n){let a=this._atlas;for(let o=0;o<n.h;o++){let s=(n.y+o)*za+n.x;for(let i=0;i<n.w;i++)a[s+i]=t[o*n.w+i]?255:0}let r=this._gl;r&&this._tex&&!this._dirty&&(r.bindTexture(r.TEXTURE_2D,this._tex),r.pixelStorei(r.UNPACK_ROW_LENGTH,za),r.pixelStorei(r.UNPACK_SKIP_PIXELS,n.x),r.pixelStorei(r.UNPACK_SKIP_ROWS,n.y),r.texSubImage2D(r.TEXTURE_2D,0,n.x,n.y,n.w,n.h,r.RED,r.UNSIGNED_BYTE,a),r.pixelStorei(r.UNPACK_ROW_LENGTH,0),r.pixelStorei(r.UNPACK_SKIP_PIXELS,0),r.pixelStorei(r.UNPACK_SKIP_ROWS,0),r.bindTexture(r.TEXTURE_2D,null))}init(t){this._gl=t,this.target=yt(t,{width:this.width,height:this.height,attachments:[{filter:t.LINEAR}]});let n=this._prog=Et(t,Vf,Yf,"ui");t.useProgram(n.program),t.uniform1i(n.loc.u_atlas,0),t.uniform2f(n.loc.u_viewSize,this.width,this.height),this._vao=t.createVertexArray(),this._vbo=t.createBuffer(),t.bindVertexArray(this._vao),t.bindBuffer(t.ARRAY_BUFFER,this._vbo),t.enableVertexAttribArray(0),t.vertexAttribPointer(0,4,t.FLOAT,!1,Za,0),t.vertexAttribDivisor(0,1),t.enableVertexAttribArray(1),t.vertexAttribPointer(1,4,t.FLOAT,!1,Za,16),t.vertexAttribDivisor(1,1),t.enableVertexAttribArray(2),t.vertexAttribPointer(2,4,t.FLOAT,!1,Za,32),t.vertexAttribDivisor(2,1),t.enableVertexAttribArray(3),t.vertexAttribPointer(3,4,t.UNSIGNED_BYTE,!0,Za,48),t.vertexAttribDivisor(3,1),t.bindVertexArray(null),t.bindBuffer(t.ARRAY_BUFFER,null),this._tex=null,this._texH=0,this._dirty=!0}_uploadAtlas(){let t=this._gl;this._tex&&this._texH!==this._atlasH&&(t.deleteTexture(this._tex),this._tex=null),this._tex?(t.bindTexture(t.TEXTURE_2D,this._tex),t.texSubImage2D(t.TEXTURE_2D,0,0,0,za,this._atlasH,t.RED,t.UNSIGNED_BYTE,this._atlas)):(this._tex=Qt(t,{width:za,height:this._atlasH,internalFormat:t.R8,format:t.RED,data:this._atlas}),this._texH=this._atlasH),this._dirty=!1}flush(){let t=this._gl,n=this._prog,a=this.target,r=this.count;return this.lastCount=r,!t||!n||!a||(a.bind(),t.disable(t.BLEND),t.clearColor(0,0,0,0),t.clear(t.COLOR_BUFFER_BIT),r===0)?0:(this._dirty&&this._uploadAtlas(),t.enable(t.BLEND),t.blendFunc(t.ONE,t.ONE_MINUS_SRC_ALPHA),t.useProgram(n.program),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,this._tex),t.bindVertexArray(this._vao),t.bindBuffer(t.ARRAY_BUFFER,this._vbo),t.bufferData(t.ARRAY_BUFFER,this._cap*Za,t.STREAM_DRAW),t.bufferSubData(t.ARRAY_BUFFER,0,this._u,0,r*Qs),t.drawArraysInstanced(t.TRIANGLE_STRIP,0,4,r),t.bindVertexArray(null),t.disable(t.BLEND),r)}dispose(){let t=this._gl;t&&(this.target&&this.target.dispose(),this._prog&&t.deleteProgram(this._prog.program),this._vao&&t.deleteVertexArray(this._vao),this._vbo&&t.deleteBuffer(this._vbo),this._tex&&t.deleteTexture(this._tex),this.target=null,this._prog=null,this._vao=null,this._vbo=null,this._tex=null,this._gl=null)}}});function qf(e,t,n){let a=Et(e,Bt,Md,"present"),r=a.loc;e.useProgram(a.program),e.uniform1i(r.u_final,0),e.uniform1i(r.u_ui,1),e.uniform2f(r.u_bufSize,n.width,n.height),e.uniform2f(r.u_viewSize,t.width,t.height);let o=Qt(e,{width:1,height:1,data:new Uint8Array([0,0,0,0])}),s=new Float32Array(It*2),i=new Float32Array(It*2),l=new Float32Array(4),c=new Float32Array(2),f=new Float32Array([0,0,1]),h={scale:1,x:0,y:0,w:t.width,h:t.height,canvasW:0,canvasH:0,integer:!0};function u(d,p,g,y,M,S,x,m,b,w){e.disable(e.BLEND),e.useProgram(a.program),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,d),e.activeTexture(e.TEXTURE1),e.bindTexture(e.TEXTURE_2D,p||o),l[0]=M,l[1]=S,l[2]=x,l[3]=m,e.uniform4fv(r.u_view,l),e.uniform2fv(r.u_frac,y),c[0]=b,c[1]=w,e.uniform2fv(r.u_shake,c),e.uniform3fv(r.u_zoom,f),e.uniform1i(r.u_clsCount,g.count),e.uniform1i(r.u_clsWorld,g.world),e.bindVertexArray(null),e.drawArrays(e.TRIANGLES,0,3)}return{layout:h,zoom:f,setZoom(d,p=t.width/2,g=t.height/2){let y=Math.min(8,Math.max(1,Math.round(+d||1))),M=t.width/y,S=t.height/y;f[2]=y,f[0]=y>1?Math.min(Math.floor(t.width-M),Math.max(0,Math.round(p-M/2))):0,f[1]=y>1?Math.min(Math.floor(t.height-S),Math.max(0,Math.round(g-S/2))):0},render(d,p,g,y,M,S,x,m,b){let w=S>0?S:Math.floor(Math.min(y/t.width,M/t.height));w<1&&(w=Math.min(y/t.width,M/t.height));let E=Number.isInteger(w),C=Math.round(t.width*w),F=Math.round(t.height*w),H=Math.floor((y-C)/2),j=Math.floor((M-F)/2);h.scale=w,h.x=H,h.y=j,h.w=C,h.h=F,h.canvasW=y,h.canvasH=M,h.integer=E;let W=w*f[2];for(let te=0;te<g.count*2;te++){let Y=m?g.frac[te]:0;s[te]=E?Math.round(Y*W)/W:Y}e.bindFramebuffer(e.FRAMEBUFFER,null),e.viewport(0,0,y,M),e.disable(e.SCISSOR_TEST),e.clearBufferfv(e.COLOR,0,x),e.enable(e.SCISSOR_TEST),e.scissor(Math.max(0,H),Math.max(0,M-j-F),C,F);let G=b?b[0]:0,$=b?b[1]:0;E&&(G=Math.round(G*w)/w,$=Math.round($*w)/w),u(d,p,g,s,H,j,w,M,G,$),e.disable(e.SCISSOR_TEST)},compose(d,p,g,y){y.bind(),u(d,p,g,i,0,0,1,0,0,0)},dispose(){e.deleteProgram(a.program),e.deleteTexture(o)}}}var Md,$f=Zt(()=>{V0();Un();Ya();Md=`${L0}
#define MAX_CLS ${It}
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
`});var jn,tl,ya,Bn=Zt(()=>{o0();ca();ca();jn=176,tl=192,ya=class{constructor(t,n){this.w=t|0,this.h=n|0,this.albedo=new Uint8Array(this.w*this.h*4),this.aux=new Uint8Array(this.w*this.h*4),this.zb=l0(g0.SURFACE),this.occ=0,this.emis=0,this.nx=128,this.ny=128,this.ztest=!0,this.mat=null,this.matId=0,this.ao=0,this.rejected=0,this.view=null}brush(t){return t.z!==void 0&&(this.zb=t.z>=fa?255:l0(t.z)),t.occ!==void 0&&(this.occ=t.occ&255),t.emis!==void 0&&(this.emis=t.emis&255),t.nx!==void 0&&(this.nx=Math.round(t.nx*127+128)),t.ny!==void 0&&(this.ny=Math.round(t.ny*127+128)),t.ztest!==void 0&&(this.ztest=t.ztest),t.mat!==void 0&&(this.matId=Xa(t.mat)),t.ao!==void 0&&(this.ao=t.ao<0?0:t.ao>255?255:t.ao|0),(this.matId!==0||this.ao!==0)&&!this.mat&&(this.mat=new Uint8Array(this.w*this.h*2)),this}needMat(){return this.mat||(this.mat=new Uint8Array(this.w*this.h*2))}inside(t,n){return t>=0&&n>=0&&t<this.w&&n<this.h}has(t,n){return t>=0&&n>=0&&t<this.w&&n<this.h&&this.aux[(n*this.w+t)*4]!==0}zAt(t,n){return t>=0&&n>=0&&t<this.w&&n<this.h?this.aux[(n*this.w+t)*4]:0}colorAt(t,n){if(!this.inside(t,n))return 0;let a=(n*this.w+t)*4;return this.albedo[a]<<16|this.albedo[a+1]<<8|this.albedo[a+2]}isEdge(t,n,a,r){return this.has(t,n)&&!this.has(t+a,n+r)}matAt(t,n){return this.mat&&t>=0&&n>=0&&t<this.w&&n<this.h?this.mat[(n*this.w+t)*2]:0}aoAt(t,n){return this.mat&&t>=0&&n>=0&&t<this.w&&n<this.h?this.mat[(n*this.w+t)*2+1]:0}clearAbove(t,n,a=8){let r=0;for(;r<a&&!this.has(t,n-1-r);)r++;return r}put(t,n,a){if(t|=0,n|=0,t<0||n<0||t>=this.w||n>=this.h)return;let r=(n*this.w+t)*4,o=this.aux[r];if(this.ztest&&o!==0&&o<this.zb){this.rejected++;return}let s=this.albedo,i=this.aux;s[r]=a>>16&255,s[r+1]=a>>8&255,s[r+2]=a&255,s[r+3]=this.occ,i[r]=this.zb,i[r+1]=this.emis,i[r+2]=this.nx,i[r+3]=this.ny;let l=this.mat;l!==null&&(l[r>>1]=this.matId,l[(r>>1)+1]=this.ao)}tint(t,n,a){if(!this.has(t,n))return;let r=(n*this.w+t)*4;this.albedo[r]=a>>16&255,this.albedo[r+1]=a>>8&255,this.albedo[r+2]=a&255}setEmis(t,n,a){this.has(t,n)&&(this.aux[(n*this.w+t)*4+1]=a&255)}setNormal(t,n,a,r){if(!this.has(t,n))return;let o=(n*this.w+t)*4;this.aux[o+2]=Math.round(a*127+128),this.aux[o+3]=Math.round(r*127+128)}setMat(t,n,a){if(!this.has(t,n))return;let r=Xa(a);r===0&&!this.mat||(this.needMat()[(n*this.w+t)*2]=r)}setAo(t,n,a,r=!1){if(!this.has(t,n))return;let o=a<0?0:a>255?255:a|0;if(o===0&&!this.mat)return;let s=this.needMat(),i=(n*this.w+t)*2+1;s[i]=r&&s[i]>o?s[i]:o}erase(t,n){if(!this.inside(t,n))return;let a=(n*this.w+t)*4;this.albedo[a]=this.albedo[a+1]=this.albedo[a+2]=this.albedo[a+3]=0,this.aux[a]=this.aux[a+1]=0,this.aux[a+2]=this.aux[a+3]=128,this.mat&&(this.mat[a>>1]=0,this.mat[(a>>1)+1]=0)}clear(){return this.albedo.fill(0),this.aux.fill(0),this.mat&&this.mat.fill(0),this}rect(t,n,a,r,o){t|=0,n|=0,a|=0,r|=0;let s=Math.max(0,t),i=Math.max(0,n),l=Math.min(this.w,t+a),c=Math.min(this.h,n+r);for(let f=i;f<c;f++)for(let h=s;h<l;h++)this.put(h,f,o);return this}hline(t,n,a,r){if(n<t){let o=t;t=n,n=o}for(let o=t|0;o<=(n|0);o++)this.put(o,a,r);return this}vline(t,n,a,r){if(a<n){let o=n;n=a,a=o}for(let o=n|0;o<=(a|0);o++)this.put(t,o,r);return this}line(t,n,a,r,o,s=1){if(!(s>=0&&s<=1024))throw new RangeError(`PixelBuf.line(x0, y0, x1, y1, color, width): width ${s} is not a px width (r.batch.line takes width, color; PixelBuf.line takes color, width)`);if(!Number.isFinite(t+n+a+r))throw new RangeError(`PixelBuf.line: endpoint not a finite number (${t}, ${n}) \u2192 (${a}, ${r})`);if(s>1.5)return this.capsule(t,n,a,r,s/2,s/2,o);t=Math.round(t),n=Math.round(n),a=Math.round(a),r=Math.round(r);let i=Math.abs(a-t),l=-Math.abs(r-n),c=t<a?1:-1,f=n<r?1:-1,h=i+l;for(;this.put(t,n,o),!(t===a&&n===r);){let u=2*h;u>=l&&(h+=l,t+=c),u<=i&&(h+=i,n+=f)}return this}disc(t,n,a,r){return this.ellipse(t,n,a,a,r)}ellipse(t,n,a,r,o){if(a<=0||r<=0)return this;if(!(a<=4096&&r<=4096))throw new RangeError(`PixelBuf.ellipse: radius ${Math.max(a,r)} (a colour passed as a size?)`);let s=Math.max(0,Math.floor(t-a)),i=Math.min(this.w-1,Math.ceil(t+a)),l=Math.max(0,Math.floor(n-r)),c=Math.min(this.h-1,Math.ceil(n+r));for(let f=l;f<=c;f++)for(let h=s;h<=i;h++){let u=(h+.5-t)/a,d=(f+.5-n)/r;u*u+d*d<=1&&this.put(h,f,o)}return this}ellipseRot(t,n,a,r,o,s){if(a<=0||r<=0)return this;let i=Math.cos(o),l=Math.sin(o);if(!(a<=4096&&r<=4096))throw new RangeError(`PixelBuf.ellipseRot: radius ${Math.max(a,r)} (a colour passed as a size?)`);let c=Math.sqrt(a*a*i*i+r*r*l*l),f=Math.sqrt(a*a*l*l+r*r*i*i),h=Math.max(0,Math.floor(n-f)),u=Math.min(this.h-1,Math.ceil(n+f)),d=Math.max(0,Math.floor(t-c)),p=Math.min(this.w-1,Math.ceil(t+c));for(let g=h;g<=u;g++)for(let y=d;y<=p;y++){let M=y+.5-t,S=g+.5-n,x=(M*i+S*l)/a,m=(-M*l+S*i)/r;x*x+m*m<=1&&this.put(y,g,s)}return this}paintRotated(t,n,a,r,o,s){let i=Math.cos(a),l=Math.sin(a),c=Math.abs(r*i)+Math.abs(o*l),f=Math.abs(r*l)+Math.abs(o*i),h=Math.max(0,Math.floor(t-c)),u=Math.min(this.w-1,Math.ceil(t+c)),d=Math.max(0,Math.floor(n-f)),p=Math.min(this.h-1,Math.ceil(n+f));for(let g=d;g<=p;g++)for(let y=h;y<=u;y++){let M=y+.5-t,S=g+.5-n,x=M*i+S*l,m=-M*l+S*i;if(x<-r||x>r||m<-o||m>o)continue;let b=s(x,m,y,g);b>=0&&this.put(y,g,b)}return this}capsule(t,n,a,r,o,s,i){let l=Math.max(o,s);if(!(l<=4096))throw new RangeError(`PixelBuf.capsule: radius ${l} (a colour passed as a size?)`);let c=Math.max(0,Math.floor(Math.min(t,a)-l)),f=Math.min(this.w-1,Math.ceil(Math.max(t,a)+l)),h=Math.max(0,Math.floor(Math.min(n,r)-l)),u=Math.min(this.h-1,Math.ceil(Math.max(n,r)+l)),d=a-t,p=r-n,g=d*d+p*p||1e-6;for(let y=h;y<=u;y++)for(let M=c;M<=f;M++){let S=M+.5-t,x=y+.5-n,m=(S*d+x*p)/g;m=m<0?0:m>1?1:m;let b=S-d*m,w=x-p*m,E=o+(s-o)*m;b*b+w*w<=E*E&&this.put(M,y,i)}return this}poly(t,n){let a=t.length;if(a<3)return this;let r=1/0,o=-1/0;for(let c of t)c[1]<r&&(r=c[1]),c[1]>o&&(o=c[1]);let s=Math.max(0,Math.floor(r)),i=Math.min(this.h-1,Math.ceil(o)),l=[];for(let c=s;c<=i;c++){let f=c+.5;l.length=0;for(let h=0,u=a-1;h<a;u=h++){let d=t[h][1],p=t[u][1];(d<=f&&p>f||p<=f&&d>f)&&l.push(t[h][0]+(f-d)/(p-d)*(t[u][0]-t[h][0]))}l.sort((h,u)=>h-u);for(let h=0;h+1<l.length;h+=2){let u=Math.ceil(l[h]-.5),d=Math.floor(l[h+1]-.5);for(let p=u;p<=d;p++)this.put(p,c,n)}}return this}tri(t,n,a,r,o,s,i){return this.poly([[t,n],[a,r],[o,s]],i)}strip(t,n,a){let r=t.length;for(let o=0;o+1<r;o++){let s=o/(r-1),i=(o+1)/(r-1),l=typeof n=="function"?n(s):n,c=typeof n=="function"?n(i):n,f=typeof a=="function"?a(s,t[o][0],t[o][1]):a;l<=1.5&&c<=1.5?this.line(t[o][0],t[o][1],t[o+1][0],t[o+1][1],f,1):this.capsule(t[o][0],t[o][1],t[o+1][0],t[o+1][1],l/2,c/2,f)}return this}paintRect(t,n,a,r,o){let s=Math.max(0,t|0),i=Math.max(0,n|0),l=Math.min(this.w,t+a|0),c=Math.min(this.h,n+r|0);for(let f=i;f<c;f++)for(let h=s;h<l;h++){let u=o(h,f);u>=0&&this.put(h,f,u)}return this}recolorRect(t,n,a,r,o){let s=Math.max(0,t|0),i=Math.max(0,n|0),l=Math.min(this.w,t+a|0),c=Math.min(this.h,n+r|0),f=this.albedo,h=this.aux,u=this.w;for(let d=i;d<c;d++)for(let p=s;p<l;p++){let g=(d*u+p)*4;if(h[g]===0)continue;let y=o(p,d,f[g]<<16|f[g+1]<<8|f[g+2]);y>=0&&(f[g]=y>>16&255,f[g+1]=y>>8&255,f[g+2]=y&255)}return this}computeNormals(t,n,a,r,o=2,s=10){let i=Math.max(0,t|0),l=Math.max(0,n|0),c=Math.min(this.w,t+a|0),f=Math.min(this.h,n+r|0),h=this.aux,u=this.w,d=this.h;for(let p=l;p<f;p++)for(let g=i;g<c;g++){let y=(p*u+g)*4,M=h[y];if(M===0)continue;let S=0,x=0;for(let b=-o;b<=o;b++)for(let w=-o;w<=o;w++){if(w===0&&b===0)continue;let E=g+w,C=p+b,F=!0;if(E>=0&&C>=0&&E<u&&C<d){let H=h[(C*u+E)*4];F=H===0||H>M+s}if(F){let H=1/Math.hypot(w,b);S+=w*H*H,x+=b*H*H}}let m=Math.hypot(S,x);if(m>1e-4){let b=Math.min(1,m/o)/m;h[y+2]=Math.round(S*b*127+128),h[y+3]=Math.round(x*b*127+128)}}return this}blit(t,n,a,r={}){let o=!!r.flipX,s=r.zShift|0,i=t.mat,l=i?this.needMat():this.mat;for(let c=0;c<t.h;c++){let f=c+a;if(!(f<0||f>=this.h))for(let h=0;h<t.w;h++){let u=(o?t.w-1-h:h)+n;if(u<0||u>=this.w)continue;let d=(c*t.w+h)*4,p=t.aux[d];if(p===0)continue;let g=Math.max(1,Math.min(255,p+s)),y=(f*this.w+u)*4,M=this.aux[y];M!==0&&M<g||(this.albedo[y]=t.albedo[d],this.albedo[y+1]=t.albedo[d+1],this.albedo[y+2]=t.albedo[d+2],this.albedo[y+3]=t.albedo[d+3],this.aux[y]=g,this.aux[y+1]=t.aux[d+1],this.aux[y+2]=o?256-t.aux[d+2]:t.aux[d+2],this.aux[y+3]=t.aux[d+3],l&&(l[y>>1]=i?i[d>>1]:0,l[(y>>1)+1]=i?i[(d>>1)+1]:0))}}return this}toLayer(t,n,a=[1,1],r=0,o=0){let s={name:t,z:n,parallax:a,x:r,y:o,width:this.w,height:this.h,albedo:this.albedo,aux:this.aux};return this.mat&&(s.mat=this.mat),s}}});function eh(e,t,n,a,r,o,s,i,l,c){if(a=Math.max(0,a|0),r=Math.max(0,r|0),o=Math.min(t,o|0),s=Math.min(n,s|0),o<=a||s<=r)return 0;let f=jn-24,h=jn+24,u=0;for(let d=r;d<s;d++)for(let p=a,g=(d*t+a)*2+1;p<o;p++,g+=2)e[g]<128&&(e[g]=0);for(let d=0;d<2;d++){let p=d===0,g=p?r:a,y=p?s:o,M=Math.max(0,(p?a:r)-i-1),S=Math.min(p?t:n,(p?o:s)+i+1),x=p?a:r,m=p?o:s,b=p?2:2*t;for(let w=g;w<y;w++){let E=-1,C=0;for(let F=M,H=p?(w*t+M)*2:(M*t+w)*2;F<S;F++,H+=b){let j=e[H+1];if(j<128)continue;let W=e[H],G=j>=f&&j<=h&&W>=l&&W<=c;if(G&&E>=0&&F-E>1&&F-E-1<=i)for(let $=Math.max(E+1,x),te=H-(F-$)*b;$<F&&$<m;$++,te+=b){let Y=e[te];e[te+1]!==mo&&Math.abs(Y-W)<=Qf&&Math.abs(Y-C)<=Qf&&(e[te+1]=mo,u++)}G?(E=F,C=W):E=-1}}}return u}function ah(e){let t=Math.min(1,Math.max(0,e))*10,n=Math.min(9,Math.floor(t));return al[n]+(al[n+1]-al[n])*(t-n)}function il(e,t,n){let a=Wt(n.viewWidth||n.width-2,n.viewHeight||n.height-2),r=n.depth||h0,o=Ad(r),s=vi(r),i=th(a),l=bd(a),c=Math.ceil((r.playMin-.004)*255),f=Math.floor((r.playMax+.02)*255),h=r.bgStart-.02,u=r.bgStart+.01,d=[r.Z.WALL+.015,r.bgStart],p=yt(e,{width:n.width,height:n.height,attachments:[{filter:e.NEAREST}]}),g=yt(e,{width:n.width,height:n.height,attachments:[{internalFormat:e.RG8,format:e.RG,type:e.UNSIGNED_BYTE,filter:e.NEAREST}]}),y=Et(e,Bt,Sd(o,i),"sun.dilate"),M=Et(e,Bt,kd(o,i),"sun.mapDilate"),S={},x="high",m={internalFormat:e.RG8,format:e.RG,type:e.UNSIGNED_BYTE,filter:e.NEAREST},b=Math.min(t&&t.maxTextureSize||4096,8192),w=null,E=null,C=0,F=0,H=0,j=0,W=!1,G=NaN,$=NaN,te=16,Y=new Int32Array(te*4),ee=0,K=new Int32Array([0,0,-1,-1]),k=Qt(e,{width:1,height:1,data:new Uint8Array([0,0]),...m}),_={u_gAlbedo:{tex:null,unit:0},u_gAux:{tex:null,unit:1},u_mapOcc:{tex:k,unit:2},u_mapRect:K,u_toLight:new Float32Array(2)},T={u_map:{tex:null,unit:0},u_toLight:_.u_toLight},L={u_gAux:{tex:null,unit:0},u_occ:{tex:g.tex[0],unit:1},u_map:{tex:k,unit:2},u_mapOcc:{tex:k,unit:3},u_mapRect:K,u_camera:new Float32Array(2),u_toLight:_.u_toLight,u_shadow:new Float32Array(4),u_range:new Float32Array(4),u_strength:1,u_clampZ:r.Z.HERO,u_cookie:new Float32Array(4),u_drift:new Float32Array(4),u_cast:new Float32Array(4),u_soak:new Float32Array(2),u_castFar:new Float32Array(3),u_castTop:192,u_form:new Float32Array(2),u_formRun:Jf,u_actor:1e4,u_cloud:new Float32Array(4),u_clsScroll:new Int32Array(It*2),u_clsPar:new Float32Array(It*2).fill(1),u_clsZ:new Float32Array(It).fill(-10),u_clsWorld:0,u_clsSky:-1,u_clsCount:1},V=new Float32Array(It).fill(-10),U=new Float32Array(It*2).fill(1),I=new Int32Array(It*2),P=v=>{let R=v in nl?v:"high";return S[R]||(S[R]=Et(e,Bt,Td(nl[R],R==="low"?1:2,r,i),"sun."+R))};return P(x),{render(v){let R=v.env||{},z=R.sun||{},D=z.cookie||{},Q=z.cast||Ed;if(e.disable(e.BLEND),e.disable(e.DEPTH_TEST),e.disable(e.SCISSOR_TEST),e.disable(e.CULL_FACE),e.disable(e.STENCIL_TEST),e.colorMask(!0,!0,!0,!0),z.enabled===!1||!v.gAux)return p.bind(),e.clearColor(1,1,1,1),e.clear(e.COLOR_BUFFER_BIT),e.bindFramebuffer(e.FRAMEBUFFER,null),p.tex[0];let de=z.dir||Ld,we=+de[0]||0,Se=+de[1]||0,Te=Math.hypot(we,Se);Te<1e-6?(we=0,Se=1):(we/=Te,Se/=Te),L.u_toLight[0]=-we,L.u_toLight[1]=-Se;let ye=v.camera;L.u_camera[0]=ye?Math.floor(ye.x):0,L.u_camera[1]=ye?Math.floor(ye.y):0;let oe=Xt(z.shadowLength,90*a),be=z.farFade||d;L.u_shadow[0]=oe,L.u_shadow[1]=Xt(z.bias,.012),L.u_shadow[2]=Xt(z.slack,.75),L.u_shadow[3]=Math.max(0,Xt(z.softness,.5)),L.u_range[0]=Xt(z.maxDist,48*a),L.u_range[1]=Xt(z.casterMin,.24),L.u_range[2]=Math.min(Xt(be[0],d[0]),h),L.u_range[3]=Math.min(Math.max(Xt(be[1],d[1]),L.u_range[2]+.001),u),L.u_clampZ=Xt(z.casterClamp,r.Z.HERO),L.u_strength=oe>0?Math.min(1,Math.max(0,Xt(z.shadowStrength,1))):0;let ne=Q.enabled!==!1&&!!v.gAlbedo,he=Q.soak||Rd;L.u_cast[0]=ne?Math.min(nh*i,Math.max(0,Xt(Q.dist,160*a))):0,L.u_cast[1]=Math.min(1,Math.max(0,Xt(Q.floor,.2))),L.u_cast[2]=Math.max(0,Xt(Q.spread,.06)),L.u_cast[3]=Math.min(1,Math.max(0,Xt(D.far,0))),L.u_soak[0]=Math.max(0,Xt(he[0],2.5)),L.u_soak[1]=Math.max(L.u_soak[0],Xt(he[1],6));let ge=Q.near||Fd;L.u_castFar[0]=Math.min(1,Math.max(L.u_cast[1],Xt(Q.floorFar,.55))),L.u_castFar[1]=Math.max(0,Xt(ge[0],40*a)),L.u_castFar[2]=Math.max(L.u_castFar[1],Xt(ge[1],88*a)),L.u_castTop=Math.max(0,Math.min(L.u_cast[0],Xt(Q.topDist,L.u_cast[0]))),L.u_form[0]=Math.max(0,Math.min(L.u_cast[0],Xt(Q.casterDist,48*a))),L.u_form[1]=Q.self===!1?1:0,L.u_formRun=Math.max(0,Xt(Q.casterThrow,typeof Q.casterDist=="number"?0:Jf)),L.u_actor=Math.max(0,Xt(Q.actorDist,1e4));let _e=Math.max(4,Xt(D.scale,140*a)),Ie=Math.min(.98,Math.max(.02,Xt(D.coverage,.55))),Ue=Xt(D.fps,12),Ye=+v.time||0,X=Ue>0?Math.floor(Ye*Ue)/Ue:Ye,ce=D.wind||Nd,Ee=Math.hypot(ce[0],ce[1])||1,me=ea(R,Xt(D.speed,0))*X/_e;L.u_cookie[0]=1/_e,L.u_cookie[1]=Math.min(1,Math.max(0,Xt(D.contrast,0))),L.u_cookie[2]=.5+(.5-Ie)*.55,L.u_cookie[3]=.004+.03*Math.max(0,Xt(D.softness,.5)),L.u_drift[0]=-(ce[0]/Ee)*me,L.u_drift[1]=-(ce[1]/Ee)*me,L.u_drift[2]=ce[1]/Ee*me*.6+11.3,L.u_drift[3]=-(ce[0]/Ee)*me*.45+4.7;let fe=D.kind==="cloud";if(L.u_cloud[0]=fe?1:0,fe){let Ce=ea(R,Xt(D.speed,0))*Ye;L.u_cookie[2]=ah(Ie),L.u_cloud[1]=Math.min(8,Math.max(.25,Xt(D.aspect,1.5))),L.u_cloud[2]=Math.min(8,Math.max(.25,Xt(D.farAspect,3))),L.u_cloud[3]=.03*Math.max(0,Xt(D.softness,.5)),L.u_drift[0]=ce[0]/Ee*Ce,L.u_drift[1]=ce[1]/Ee*Ce;let J=v.cls;J?(L.u_clsScroll=J.scroll,L.u_clsPar=J.par,L.u_clsZ=J.z,L.u_clsWorld=J.world,L.u_clsSky=J.sky,L.u_clsCount=J.count):(I[0]=L.u_camera[0]-1,I[1]=L.u_camera[1]-1,L.u_clsScroll=I,L.u_clsPar=U,L.u_clsZ=V,L.u_clsWorld=0,L.u_clsSky=-1,L.u_clsCount=1)}let ve=!!w&&!!E;if(ve&&E&&(W||G!==L.u_toLight[0]||$!==L.u_toLight[1]))W=!1,ee=0,G=L.u_toLight[0],$=L.u_toLight[1],T.u_map.tex=w,E.bind(),M.use(),M.set(T),zt(e);else if(ve&&E&&ee>0){T.u_map.tex=w,E.bind(),M.use(),M.set(T),e.enable(e.SCISSOR_TEST);for(let Ce=0;Ce<ee;Ce++){let J=Math.max(0,Y[Ce*4]-i),Ne=Math.max(0,Y[Ce*4+1]-i),ie=Math.min(C,Y[Ce*4]+Y[Ce*4+2]+i),q=Math.min(F,Y[Ce*4+1]+Y[Ce*4+3]+i);ie<=J||q<=Ne||(e.scissor(J,Ne,ie-J,q-Ne),zt(e))}e.disable(e.SCISSOR_TEST),ee=0}K[0]=L.u_camera[0]-1-H,K[1]=L.u_camera[1]-1-j,K[2]=ve?C-1:-1,K[3]=ve?F-1:-1;let Ae=ve&&E?E.tex[0]:k;L.u_cast[0]>.5&&(_.u_gAlbedo.tex=v.gAlbedo,_.u_gAux.tex=v.gAux,_.u_mapOcc.tex=Ae,g.bind(),y.use(),y.set(_),zt(e)),L.u_gAux.tex=v.gAux,L.u_map.tex=ve?w:k,L.u_mapOcc.tex=Ae,p.bind();let ze=P(v.quality||x);return ze.use(),ze.set(L),zt(e),e.activeTexture(e.TEXTURE3),e.bindTexture(e.TEXTURE_2D,null),e.activeTexture(e.TEXTURE2),e.bindTexture(e.TEXTURE_2D,null),e.activeTexture(e.TEXTURE1),e.bindTexture(e.TEXTURE_2D,null),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,null),e.bindFramebuffer(e.FRAMEBUFFER,null),p.tex[0]},setCasterMap(v,R=0,z=0,D=0,Q=0){return!v||!(R>0&&z>0)||R>b||z>b||v.length<R*z*2?(w&&e.deleteTexture(w),E&&E.dispose(),w=null,E=null,C=F=0,!1):(eh(v,R,z,0,0,R,z,l,c,f),e.pixelStorei(e.UNPACK_ALIGNMENT,1),!w||!E||R!==C||z!==F?(w&&e.deleteTexture(w),E&&E.dispose(),w=Qt(e,{width:R,height:z,data:v,...m}),E=yt(e,{width:R,height:z,attachments:[m]}),C=R,F=z):(e.bindTexture(e.TEXTURE_2D,w),e.texSubImage2D(e.TEXTURE_2D,0,0,0,R,z,e.RG,e.UNSIGNED_BYTE,v)),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.bindTexture(e.TEXTURE_2D,null),e.bindFramebuffer(e.FRAMEBUFFER,null),H=D|0,j=Q|0,W=!0,!0)},updateCasterMap(v,R,z,D,Q,de){if(!w||!E||R!==C||!v||v.length<C*F*2)return!1;if(Math.min(C,(z|0)+(Q|0))<=Math.max(0,z|0)||Math.min(F,(D|0)+(de|0))<=Math.max(0,D|0))return!0;let we=Math.max(0,(z|0)-l),Se=Math.max(0,(D|0)-l),Te=Math.min(C,(z|0)+(Q|0)+l),ye=Math.min(F,(D|0)+(de|0)+l);return eh(v,C,F,we,Se,Te,ye,l,c,f),e.bindTexture(e.TEXTURE_2D,w),e.pixelStorei(e.UNPACK_ALIGNMENT,1),e.pixelStorei(e.UNPACK_ROW_LENGTH,C),e.pixelStorei(e.UNPACK_SKIP_PIXELS,we),e.pixelStorei(e.UNPACK_SKIP_ROWS,Se),e.texSubImage2D(e.TEXTURE_2D,0,we,Se,Te-we,ye-Se,e.RG,e.UNSIGNED_BYTE,v),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.bindTexture(e.TEXTURE_2D,null),ee>=te?W=!0:(Y[ee*4]=we,Y[ee*4+1]=Se,Y[ee*4+2]=Te-we,Y[ee*4+3]=ye-Se,ee++),!0},objZByte:s,get hasCasterMap(){return!!w},setQuality(v){x=v in nl?v:"high",P(x)},get occluderTexture(){return g.tex[0]},dispose(){p.dispose(),g.dispose(),w&&e.deleteTexture(w),E&&E.dispose(),e.deleteTexture(k),e.deleteProgram(y.program),e.deleteProgram(M.program);for(let v in S)e.deleteProgram(S[v].program)}}}var nl,th,nh,po,Jf,vi,wd,cn,gd,ol,mo,Qf,bd,_d,al,rl,vd,Ad,kd,Sd,Td,Ed,Rd,Fd,Ld,Nd,Xt,sl=Zt(()=>{V0();o0();Na();nt();Bn();Un();Ya();nl={high:16,med:12,low:8},th=e=>Math.min(16,Math.max(4,Math.round(8*e))),nh=24,po=16,Jf=1,vi=e=>Math.round(e.Z.SURFACE*255)+1,wd=vi(h0),cn=e=>Number.isInteger(e)?e.toFixed(1):String(e),gd=(jn-24)/255,ol=(jn+24)/255,mo=64,Qf=8,bd=e=>Math.min(48,Math.max(6,Math.round(24*e)));_d=(jn+tl)/2/255,al=[.95,.688,.627,.579,.537,.497,.458,.416,.369,.308,.06];rl=e=>`(${e} > ${cn((mo-24)/255)} && ${e} < ${cn((mo+24)/255)})`,vd=`
float parallaxOf(float z) { return PARALLAX_OF(z); }`,Ad=e=>`z >= ${cn(e.playMin-.004)} && z <= ${cn(e.playMax+.02)}`,kd=(e,t)=>`#version 300 es
precision highp float; precision highp int; precision highp sampler2D;
uniform sampler2D u_map;     // world px: r = z byte, g = occluder opacity (${mo} / 255: a slot)
uniform vec2 u_toLight;
out vec4 o_color;
// x = what casts at q (a solid's opacity; a slot as a form caster), y = what is there (a solid's opacity, the slot mark, 0)
vec2 castAt(ivec2 q) {
  vec2 t = texelFetch(u_map, q, 0).rg;
  float z = t.r;
  if (t.g >= 0.5) { float a = (${e}) ? t.g : 0.0; return vec2(a, a); }
  return ${rl("t.g")} ? vec2(${cn(jn/255)}, t.g) : vec2(0.0);
}
void main() {
  ivec2 ip = ivec2(gl_FragCoord.xy), hi = textureSize(u_map, 0) - 1;
  vec2 own = castAt(ip);
  float m = own.x;
  for (int j = 1; j < ${t}; j++) {
    if (m > ${cn(ol)}) break;
    m = max(m, castAt(clamp(ip + ivec2(floor(u_toLight * float(j) + 0.5)), ivec2(0), hi)).x);
  }
  o_color = vec4(m, own.y, 0.0, 1.0);
}`,Sd=(e,t)=>`#version 300 es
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
  if (!(${e} && a >= 0.5)) return 0.0;
  if (u_mapRect.z >= 0 && texelFetch(u_mapOcc, clamp(q + u_mapRect.xy, ivec2(0), u_mapRect.zw), 0).g > 0.5) return 0.0;
  return a;
}
void main() {
  ivec2 ip = ivec2(gl_FragCoord.xy), hi = textureSize(u_gAux, 0) - 1;
  float own = solidAt(ip, hi), m = own;
  for (int j = 1; j < ${t}; j++) {
    if (m > ${cn(ol)}) break;
    m = max(m, solidAt(ip + ivec2(floor(u_toLight * float(j) + 0.5)), hi));
  }
  o_color = vec4(m, own, 0.0, 1.0);
}`,Td=(e,t,n,a)=>`#version 300 es
precision highp float; precision highp int; precision highp sampler2D;
#define STEPS ${e}
#define NEAR ${e>=12?8:4}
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

${vd}
${ha}
uniform ivec2 u_clsScroll[MAX_CLS];   // per scroll class: layer px = buffer px + scroll
uniform vec2  u_clsPar[MAX_CLS];      // per scroll class: parallax
// a solid of the masks that keeps its own light (the OCC_CAST band of occluder opacity, or every solid)
bool isForm(float v) { return v > 0.5 && (u_form.y > 0.5 || (v > ${cn(gd)} && v < ${cn(ol)})); }
// the BODY of a form caster: its solid px, and the marks painted on it (the mask's slots: no solids, yet part of it)
bool isBody(float v) { return isForm(v) || ${rl("v")}; }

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
  for (int j = 0; j < ${a}; j++) { float v = occAt(q + ivec2(floor(u_toLight * float(j) + 0.5)), hi).y; if (v > 0.5 || ${rl("v")}) return float(j); }
  return float(${a-1});
}

// Does the FORM CASTER a march sample saw at q (dilated: its face is aheadTo px on) shade a receiver t px from q?
// Only within u_form.x px of its face, and (unless it is a cover) only as far as its own body runs along the light \xD7
// u_formRun: the body must go on for (distance / u_formRun) px behind that face, or, where the face is the body's
// foot, straight above it. Looked at px by px up to ${po} px, in ${po} even
// steps past that (a slot narrower than a step does not end a long body).
bool formHit(ivec2 q, ivec2 hi, float t) {
  float a = aheadTo(q, hi), d = t + a;
  if (d > u_form.x) return false;
  if (u_formRun <= 0.0 || u_form.y > 0.5) return true;
  if (occAt(q + ivec2(floor(u_toLight * a + 0.5)), hi).y > ${cn(_d)}) return true;   // a cover: the plain sweep
  float need = d / u_formRun;
  if (need <= 1.0) return true;
  float st = max(1.0, ceil(need / ${cn(po)}));
  bool along = true;
  for (int j = 1; j <= ${po}; j++) {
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
  for (int j = 1; j <= ${po}; j++) {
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
  for (int i = 0; i < ${nh}; i++) {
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
${t>1?`    if (!fan) tb = ta;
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
  bool castOn = u_cast.x > 0.5 && z >= u_range.y && z <= ${cn(n.Z.WALL+.04)};      // wall relief included
  // a slab's own face: a solid the frame drew, or the scene's solid when this pixel IS the scene's pixel (an actor
  // standing in front of a solid is a free receiver)
  bool solid = castOn && texelFetch(u_occ, ip, 0).g > 0.5;
  if (castOn && !solid && u_mapRect.z >= 0) {
    ivec2 rq = clamp(ip + u_mapRect.xy, ivec2(0), u_mapRect.zw);
    float rz = texelFetch(u_map, rq, 0).r;
    // (an object-owned solid is stamped with its own z byte: whatever the frame drew there is that object's face)
    solid = texelFetch(u_mapOcc, rq, 0).g > 0.5 && (abs(rz - z) < 0.003 || abs(rz * 255.0 - ${cn(vi(n))}) < 0.5);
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
      vec2 cp = lp + u_toLight * (z - ${cn(n.Z.SURFACE)}) * u_shadow.x;
      ck = mix(1.0, cookie(cp), ckAmt);
    }
  }
  o_color = vec4(lit * ck, lit, ck, 1.0);
}`;Ed=Object.freeze({}),Rd=[2.5,6],Fd=[40,88],Ld=[.35,.94],Nd=[1,.25],Xt=(e,t)=>typeof e=="number"&&Number.isFinite(e)?e:t});function rh(e){return`#version 300 es
precision highp float;
precision highp int;
precision highp sampler2D;
precision highp usampler2D;
const float DMAX = ${63.75.toFixed(2)};
const float TAU = 6.283185307179586;
${e?`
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
`}var oh,ih,sh,lh,ch,fh,hh,uh,dh,ph,ll,mh,xh,yh,_r,Mh,wh,gh=Zt(()=>{oh=`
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
`,ih=`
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
`,sh=`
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
`,lh=`
uniform sampler2D u_surf;
uniform sampler2D u_vol;
out uvec4 o_seed;
void main() {
  ivec2 p = ivec2(gl_FragCoord.xy);
  bool solid = texelFetch(u_surf, p, 0).a >= 0.5;
  bool emit = abs(texelFetch(u_vol, p, 0).a) > ALPHA_MIN;
  o_seed = uvec4(solid ? 0x80u : 0u, 0u, emit ? 64u : 0u, 64u);
}
`,ch=`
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
`,fh=`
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
`,hh=`
uniform sampler2D u_c0;       // half-res fluence, LINEAR
#ifdef DIR
uniform sampler2D u_c0dir;    // half-res direction, LINEAR
layout(location = 1) out vec4 o_dir;
#endif
uniform vec2 u_par;
uniform vec2 u_c0Inv;         // 1 / half-res size
${oh}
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
`,uh=`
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
`,dh=`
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
`,ph=`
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
`,ll=`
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
`,mh=`
${ll}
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
`,xh=`
${ll}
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
`,yh=`
${ll}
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
${oh}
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
`,_r=32,Mh=`
uniform sampler2D u_fieldL;   // half-res field (g = distance to solid in cells / DMAX)
uniform vec2 u_par;
uniform vec2 u_invLow;
uniform int u_n;
uniform vec4 u_lpos[${_r}];     // x, y (buffer px), radius, intensity \xB7 lightGain
uniform vec3 u_lcol[${_r}];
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
`,wh=`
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
`});function ki(e,t,n,a={}){let r=Math.max(16,n.width|0),o=Math.max(16,n.height|0),s=!!t.floatTargets,i={...On(e,t),filter:e.LINEAR},l={internalFormat:e.RGBA8UI,format:e.RGBA_INTEGER,type:e.UNSIGNED_BYTE},c=rh(s),f=s?`#define DIR
`:"",h=a.cellPx===2?2:1,u=h===2?`#define COV
`:"",d=0,p=r,g=o,y=1,M={};function S(Z,ke,Oe="",Be="scene"){let Ge=M[Z];if(Ge)return Ge;Ge=Et(e,Bt,c+Oe+ke,"gi."+Z),Ge.use();for(let rt in e0)Ge.loc[rt]!=null&&e.uniform1i(Ge.loc[rt],e0[rt]);return Ge.sizeInt=/uniform ivec2 u_size/.test(ke),Ge.space=Be,Ge.sizeEpoch=0,M[Z]=Ge,Ge}function x(Z){if(Z.use(),Z.sizeEpoch===y)return;Z.sizeEpoch=y;let ke=Z.space==="buf"?r:p,Oe=Z.space==="buf"?o:g;Z.loc.u_size!=null&&(Z.sizeInt?e.uniform2i(Z.loc.u_size,ke,Oe):e.uniform2f(Z.loc.u_size,ke,Oe)),Z.loc.u_invSize!=null&&e.uniform2f(Z.loc.u_invSize,1/ke,1/Oe)}function m(Z,ke){e.activeTexture(e.TEXTURE0+Z),e.bindTexture(e.TEXTURE_2D,ke)}let b={internalFormat:e.RG16F,format:e.RG,type:e.HALF_FLOAT,filter:e.LINEAR},w=yt(e,{width:r,height:o,attachments:s?[i,b]:[i]}),E=Qt(e,{width:1,height:1,data:new Uint8Array([128,128,128,255])}),C=Math.ceil(r/2)+1,F=Math.ceil(o/2)+1,H=null,j=null,W=null,G=S("prep",ih,u),$=S("seed",lh),te=S("jfa",dh),Y=S("dist",ph);function ee(){return H||(H={prep:yt(e,{width:p,height:g,attachments:[i,i]}),vol2:null,jfa:[yt(e,{width:p,height:g,attachments:[l]}),yt(e,{width:p,height:g,attachments:[l]})],field:yt(e,{width:p,height:g,attachments:[{filter:e.LINEAR}]})},J++,Ae="",_t.live.includes("shared")||_t.live.push("shared"),H)}function K(){H&&(H.prep.dispose(),H.vol2&&H.vol2.dispose(),H.jfa[0].dispose(),H.jfa[1].dispose(),H.field.dispose(),H=null,Ae="")}let k={},_={},T={};function L(Z){return T[Z]||(T[Z]=_[Z]||{...cl[Z],...a.tiers&&a.tiers[Z]})}function V(Z){return k[Z]||U(Z)}function U(Z){let ke=L(Z),Oe=Ve=>ke.sp&&ke.sp[Ve]>0?ke.sp[Ve]|0:ke.s0*(1<<Ve),Be=ke.altFrom!=null?Math.max(1,ke.altFrom|0):99,Ge=String(ke.fix),rt=Ge==="bilinear"?0:/^bilinear:\d+$/.test(Ge)?+Ge.slice(9):99,at=/^bilinear<\d+$/.test(Ge)?+Ge.slice(9):0,ht=Ve=>Ve>=rt||Ve<at,Pe=Ve=>ke.L0*(Math.pow(4,Ve+1)-1)/3,Dt=Ve=>ke.overlap*Oe(Ve+1),tt=[];for(let Ve=0;Ve<ke.n;Ve++){let Fe=Oe(Ve),Mt=1<<Ve,Ke=Ve===ke.n-1,n0=Fe===1?r:Math.ceil(r/Fe)+1,v0=Fe===1?o:Math.ceil(o/Fe)+1,I0=Ve<=1&&s,H0=Ve===0&&s&&ke.n>1,u0=ht(Ve)&&!Ke,M0=Ve>0&&ht(Ve-1),i0="casc"+(Ke?"T":"")+(I0?"D":"")+(H0?"U":"")+(u0?"B":"");tt.push({c:Ve,s:Fe,T:Mt,nx:n0,ny:v0,top:Ke,tw:n0*Mt,th:v0*Mt,shift:Fe===1?0:-.5,maxReloc:Fe===1?0:.75*Fe,t0:Ve===0?0:Pe(Ve-1),tB:Pe(Ve),t1:Ke?1e9:Pe(Ve)+Dt(Ve),bfix:u0,winA:Ve===0||M0?[-1e6,1]:[Pe(Ve-1),1/Dt(Ve-1)],winB:Ke||u0?[1e9,1]:[Pe(Ve),1/Dt(Ve)],angStep:Math.PI*2/Math.pow(4,Ve+1),rays:Math.pow(4,Ve+1),minStep:ke.minStep[Math.min(Ve,ke.minStep.length-1)],maxSteps:ke.maxSteps[Math.min(Ve,ke.maxSteps.length-1)],prog:S(i0+(Ve===0?"0":""),xh,(Ke?`#define TOP
`:"")+(Ve===0?`#define C0
`:"")+(I0?`#define DIR
`:"")+(H0?`#define UDIR
`:"")+(u0?`#define BFIX
`:"")),pad:Ve===0?nn/Fe:0,target:yt(e,{width:n0*Mt+(Ve===0?nn/Fe:0),height:v0*Mt+(Ve===0?nn/Fe:0),attachments:I0?[i,Ve===0?i:b]:[i]}),link:Ke?null:yt(e,{width:n0,height:v0,attachments:[{}]}),lx:0,ly:0,valid:!1,linkEpoch:0,per:Math.max(1,(ke.per&&ke.per[Ve])|0||(Ve>=Be?2:1)),ph:ke.ph&&ke.ph[Ve]!=null?ke.ph[Ve]|0:Ve&1,perM:ke.perMove?Math.max(1,ke.perMove[Ve]|0):0,phM:ke.phMove&&ke.phMove[Ve]!=null?ke.phMove[Ve]|0:Ve&1,U:null})}for(let Ve=0;Ve<ke.n;Ve++){let Fe=tt[Ve],Mt=Ve+1<ke.n?tt[Ve+1]:null;Fe.U=new Float32Array([Fe.t0,Fe.t1,Fe.winA[0],Fe.winA[1],Fe.winB[0],Fe.winB[1],Fe.angStep,Fe.minStep,.5+.25*Fe.minStep,Fe.tB,Mt?1/Mt.tw:0,Mt?1/Mt.th:0,Fe.maxReloc,Fe.s])}for(let Ve of tt[0].target.tex)e.bindTexture(e.TEXTURE_2D,Ve),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR_MIPMAP_LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAX_LEVEL,Math.round(Math.log2(nn/tt[0].s))),e.generateMipmap(e.TEXTURE_2D);let c0=tt[0].s!==1,Nt={name:Z,def:ke,casc:tt,altFrom:Be,moveAt:ke.perMove?Math.max(0,+ke.moveAt||0):0,jfa:ke.reach===31?Ud:bh,reach:ke.reach===31?31.75:63.75,visTest:ke.visTest!=null?!!ke.visTest:!0,pLink:S("link",mh),pWide:ke.wide?S("volwide",sh):null,pFinal:S("final"+(c0?"H":""),yh,f+(c0?`#define HALF
`:"")),lastUsed:Ee};return k[Z]=Nt,_t.live.includes(Z)||_t.live.push(Z),Nt}function I(Z){let ke=k[Z];if(ke){for(let Oe of ke.casc)Oe.target.dispose(),Oe.link&&Oe.link.dispose();delete k[Z],Ae===Z&&(Ae="")}}let P=null,v=0;function R(){if(P)return P;let Z=yt(e,{width:C,height:F,attachments:[{...On(e,t),filter:e.NEAREST},{}]}),ke=ki(e,t,{width:C,height:F},{cellPx:2,quality:"high",tiers:{high:L("med").sub||{}}});return S("halfDown",fh,"","buf"),S("halfUp",hh,f,"buf"),P={down:Z,pass:ke,ctx:{gl:e,caps:t,scene:null,gAlbedo:null,env:null,time:0,camera:{x:0,y:0},quality:"high",timer:null,lights:null,fieldStatic:!1,sceneStatic:!1,sceneEmpty:!1,giFull:!1,skyScale:1,guard:0,sceneWide:null,gAlbedoWide:null}},_t.live.includes("half")||_t.live.push("half"),P}function z(){P&&(P.down.dispose(),P.pass.dispose(),P=null)}let D=Z=>Z==="med"&&L("med").half===!0;function Q(Z,ke,Oe,Be,Ge,rt){let at=R();v=Ee;let ht=fn(Be,2),Pe=fn(Ge,2),Dt=M.halfDown;at.down.bind(),x(Dt),m(e0.u_scene,ke),m(e0.u_albedo,Z.gAlbedo||E),e.uniform2i(Dt.loc.u_par,ht,Pe),e.uniform1f(Dt.loc.u_sceneScale,Oe.sceneScale!=null?+Oe.sceneScale:1),e.uniform1f(Dt.loc.u_emitMin,Oe.emitMin!=null?+Oe.emitMin:.02),e.uniform1f(Dt.loc.u_opq,1/Math.max(.001,Oe.opaqueAt!=null?+Oe.opaqueAt:.5)),zt(e);let tt=at.ctx;tt.scene=at.down.tex[0],tt.gAlbedo=at.down.tex[1],tt.env=Z.env,tt.time=Z.time,tt.camera.x=Math.floor(Be/2)+1,tt.camera.y=Math.floor(Ge/2)+1,tt.fieldStatic=Z.fieldStatic===!0,tt.sceneStatic=Z.sceneStatic===!0,tt.giFull=Z.giFull===!0,tt.skyScale=typeof Z.skyScale=="number"?Z.skyScale:1;let c0=!rt&&de(Z);tt.skyOff=!!c0;let Nt,Ve;if(rt){let Ke=at.pass.bakeSky(tt);Nt=Ke?Ke.tex:null,Ve=Ke?Ke.dir:null}else Nt=at.pass.render(tt),Ve=at.pass.directionTex;let Fe=M.halfUp;if(e.disable(e.BLEND),(rt?W:w).bind(),x(Fe),m(e0.u_c0,Nt),s&&m(e0.u_c0dir,Ve),e.uniform2f(Fe.loc.u_par,ht,Pe),e.uniform2f(Fe.loc.u_c0Inv,1/C,1/F),Se(Fe,c0,Z,Oe,Be,Ge),zt(e),rt)return;let Mt=at.pass.debug.stats;_t.traced=Mt.traced,_t.fieldSkipped=Mt.fieldSkipped,_t.jumped=Mt.jumped,Ae=""}function de(Z){let ke=Z.skyMap;return s&&ke&&ke.tex&&ke.w>0&&ke.h>0?ke:null}let we=new Float32Array(4);function Se(Z,ke,Oe,Be,Ge,rt){if(Z.loc.u_skyCol==null)return;let at=Be.sky,ht=typeof Oe.skyScale=="number"?Oe.skyScale:1;we[0]=ke&&at?(+at[0]||0)*ht:0,we[1]=ke&&at?(+at[1]||0)*ht:0,we[2]=ke&&at?(+at[2]||0)*ht:0,we[3]=ke?1:0,e.uniform4fv(Z.loc.u_skyCol,we),m(e0.u_skyMap,ke?ke.tex:E),e.uniform2i(Z.loc.u_skyOff,ke?Ge-(ke.x|0):0,ke?rt-(ke.y|0):0)}function Te(){if(j)return j;j={jfa:[yt(e,{width:C,height:F,attachments:[l]}),yt(e,{width:C,height:F,attachments:[l]})],field:yt(e,{width:C,height:F,attachments:[{filter:e.LINEAR}]}),light:yt(e,{width:C+nn/2,height:F+nn/2,attachments:s?[i,i]:[i]}),emit:yt(e,{width:C+nn/2,height:F+nn/2,attachments:[i]})};for(let Z of[...j.light.tex,j.emit.tex[0]])e.bindTexture(e.TEXTURE_2D,Z),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR_MIPMAP_LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAX_LEVEL,Math.round(Math.log2(nn/2))),e.generateMipmap(e.TEXTURE_2D);return S("lowSeed",ch,"","buf"),S("lowEmit",uh,"","buf"),S("lowLight",Mh,f,"buf"),S("lowFinal",wh,f,"buf"),_t.live.includes("low")||_t.live.push("low"),j}function ye(){j&&(j.jfa[0].dispose(),j.jfa[1].dispose(),j.field.dispose(),j.light.dispose(),j.emit.dispose(),j=null)}let oe=a.quality==="med"||a.quality==="low"?a.quality:"high",be=0,ne=0,he=0,ge=!1,_e=new Float64Array(3),Ie=0,Ue=1,Ye=2;_e[Ie]=NaN,_e[Ue]=NaN;let X=0,ce=!1,Ee=0,me=!1,fe=0,ve=0,Ae="",ze=0,Ce=0,J=0,Ne=0,ie="",q=0,qe=0,et=!1,Je=new Float32Array(2),$e=new Float32Array(4),Xe=new Float32Array(8),ot=12,ft=13,st=new Float32Array(_r*4),vt=new Float32Array(_r*3),xt=new Float32Array(3),Vt=new Uint8Array(16),_t={fieldSkipped:!1,lights:0,jumped:!1,skipped:"none",traced:0,live:[],moving:!1,skyMap:!1},ut={prep:!1,field:!1,link:!1,casc:!1,final:!1,mask:0};function Ht(Z){let ke=Z.sky;_e[Ye]=(Z.bounce!=null?+Z.bounce:1)*1.37+(Z.sceneScale!=null?+Z.sceneScale:1)*2.11+(Z.emitMin!=null?+Z.emitMin:.02)*31.7+(Z.opaqueAt!=null?+Z.opaqueAt:.5)*5.3+(Z.skyBelow!=null?+Z.skyBelow:1)*7.9+(Z.absorption!=null?+Z.absorption:.008)*113.1+(Z.solidDepth!=null?+Z.solidDepth:4)*.61+(Z.emitterOpacity!=null?+Z.emitterOpacity:.1)*17.3+(Z.bgOpacity!=null?+Z.bgOpacity:0)*23.9+(Z.lightGain!=null?+Z.lightGain:.35)*3.3+(Z.edgeFade!=null?+Z.edgeFade*.0731:0)+(Z.lowPool!=null?+Z.lowPool*.0519:0)+(Z.lowShadows===!1?.77:0)+(Z.cadence!=null?+Z.cadence:2)*.013+(Z.cadenceFrom!=null?+Z.cadenceFrom:0)*.0171+(ke?(+ke[0]||0)*41.3+(+ke[1]||0)*57.1+(+ke[2]||0)*71.9:0)}function _0(){_t.live.length=0;for(let Z in k)_t.live.push(Z);P&&_t.live.push("half"),j&&_t.live.push("low"),H&&_t.live.push("shared")}function Yt(){for(let Z in k)(Z!==oe||D(oe))&&Ee-k[Z].lastUsed>Ai&&I(Z);j&&oe!=="low"&&Ee-q>Ai&&ye(),P&&!D(oe)&&Ee-v>Ai&&z(),H&&(oe==="low"||D(oe))&&Ee-qe>Ai&&K(),_0()}function S0(Z){Z!==d&&(d=Z,p=r+2*Z,g=o+2*Z,y++,K(),$0())}function $0(){me=!1,Ne=0,_e[Ue]=NaN,Ae="",ne=0,he=0,_e[Ie]=NaN,X=0;for(let Z in k)for(let ke of k[Z].casc)ke.valid=!1;P&&P.pass.resetHistory()}function Ut(Z,ke,Oe,Be){te.use(),e.uniform2i(te.loc.u_fsize,ke,Oe);let Ge=0;for(let rt=0;rt<Be.length;rt++)Z[1-Ge].bind(),m(e0.u_seeds,Z[Ge].tex[0]),e.uniform1i(te.loc.u_step,Be[rt]),zt(e),Ge=1-Ge;return Z[Ge].tex[0]}function Ct(Z,ke,Oe,Be){e.uniform2i(Z.loc.u_N,ke.nx,ke.ny),e.uniform1fv(Z.loc.u_s,ke.U,ft,1),Je[0]=ke.shift-fn(Oe,ke.s)+d,Je[1]=ke.shift-fn(Be,ke.s)+d,e.uniform2fv(Z.loc.u_poff,Je),e.uniform1fv(Z.loc.u_maxReloc,ke.U,ot,1)}function y0(Z,ke,Oe,Be){e.uniform1fv(Z.loc.u_sU,ke.U,ft,1),Je[0]=ke.shift-fn(Oe,ke.s)+d,Je[1]=ke.shift-fn(Be,ke.s)+d,e.uniform2fv(Z.loc.u_poffU,Je),e.uniform1fv(Z.loc.u_maxRelocU,ke.U,ot,1)}function Lt(Z,ke,Oe,Be,Ge,rt,at,ht,Pe,Dt){let tt=Be.casc,c0=tt.length,Nt=ee();Be.pWide&&!Nt.vol2&&(Nt.vol2=yt(e,{width:p,height:g,attachments:[i]}));let Ve=me&&!Dt?Math.max(0,Oe.bounce!=null?+Oe.bounce:1):0,Fe=Dt?null:de(Z),Mt=!Dt&&(!!Fe||Z.skyOff===!0);if(_t.skyMap=!!Fe,Be.lastUsed=Ee,qe=Ee,Ge&&Ge.begin("gi.prep"),!ut.prep){Nt.prep.bind(),x(G),m(e0.u_scene,ke);let Ot=d>0&&Z.gAlbedoWide?Z.gAlbedoWide:null;m(e0.u_albedo,Ot||Z.gAlbedo||E),m(e0.u_prev,w.tex[0]),e.uniform2i(G.loc.u_prevShift,rt-fe-d,at-ve-d),e.uniform2i(G.loc.u_prevSize,r,o),e.uniform2i(G.loc.u_albOff,Ot?0:-d,Ot?0:-d);let wt=Be.def.legacy?0:Math.min(d,Oe.edgeFade!=null?Math.max(0,+Oe.edgeFade):Bd);Xe[0]=Ve,Xe[1]=Oe.sceneScale!=null?+Oe.sceneScale:1,Xe[2]=Oe.emitMin!=null?+Oe.emitMin:.02,Xe[3]=1/Math.max(.001,Oe.opaqueAt!=null?+Oe.opaqueAt:.5),Xe[4]=wt>0?1/wt:0,e.uniform1fv(G.loc.u_bounce,Xe,0,1),e.uniform1fv(G.loc.u_sceneScale,Xe,1,1),e.uniform1fv(G.loc.u_emitMin,Xe,2,1),e.uniform1fv(G.loc.u_opq,Xe,3,1),e.uniform1fv(G.loc.u_edgeFade,Xe,4,1),zt(e)}let Ke=Nt.prep.tex[1];m(e0.u_surf,Nt.prep.tex[0]),m(e0.u_vol,Ke),Be.pWide&&(ut.prep||(Nt.vol2.bind(),x(Be.pWide),zt(e)),Ke=Nt.vol2.tex[0],m(e0.u_vol,Ke)),Ge&&Ge.end();let n0=!Dt&&(Pe||Z.fieldStatic===!0)&&Ae===Be.name&&ze===rt&&Ce===at;if(_t.fieldSkipped=n0,!n0&&!ut.field){Ge&&Ge.begin("gi.field"),Nt.jfa[0].bind(),$.use(),zt(e);let Ot=Ut(Nt.jfa,p,g,Be.jfa);Nt.field.bind(),Y.use(),m(e0.u_seeds,Ot),Xe[5]=Be.reach,e.uniform1fv(Y.loc.u_reach,Xe,5,1),zt(e),Ge&&Ge.end(),Ae=Be.name,ze=rt,Ce=at,J++}m(e0.u_field,Nt.field.tex[0]);let v0=Oe.cadence!=null?Oe.cadence|0:2,I0=Oe.cadenceFrom!=null?Math.max(1,Oe.cadenceFrom|0):-1,H0=Be.def.legacy?be:ne+he,u0=!Dt&&(ce||X>0)&&Be.moveAt>0;_t.moving=u0;let M0=0;for(let Ot=0;Ot<c0;Ot++){let wt=tt[Ot],At=I0>=0?Ot>=I0?2:1:u0&&wt.perM>0?wt.perM:wt.per,A=u0&&wt.perM>0?wt.phM:wt.ph;Vt[Ot]=Dt||ht||v0<2||!wt.valid||At<2||(H0+A)%At===0?1:0,Vt[Ot]&&!(ut.casc||ut.mask&1<<Ot)&&(M0|=1<<Ot)}if(Dt||(_t.traced=M0),!ut.link){Ge&&Ge.begin("gi.link");let Ot=Be.pLink,wt=!1;for(let At=0;At<c0-1;At++){let A=tt[At],N=tt[At+1];!Vt[At]||A.linkEpoch===J||(wt||(x(Ot),wt=!0),A.link.bind(),e.uniform1f(Ot.loc.u_visTest,Be.visTest||!A.bfix?1:0),Ct(Ot,A,rt,at),e.uniform2i(Ot.loc.u_NUi,N.nx,N.ny),y0(Ot,N,rt,at),zt(e),A.linkEpoch=J)}Ge&&Ge.end()}Ge&&Ge.begin("gi.casc");let i0=Oe.sky,J0=typeof Z.skyScale=="number"?Z.skyScale:1;xt[0]=i0?(+i0[0]||0)*J0:0,xt[1]=i0?(+i0[1]||0)*J0:0,xt[2]=i0?(+i0[2]||0)*J0:0,Dt?(xt[0]=1,xt[1]=1,xt[2]=1):Mt&&(xt[0]=0,xt[1]=0,xt[2]=0);let U0=Oe.skyBelow!=null?+Oe.skyBelow:1,Ga=(Oe.absorption!=null?Math.max(0,+Oe.absorption||0):.008)*h,Aa=Oe.emitterOpacity!=null?Math.min(1,Math.max(0,+Oe.emitterOpacity||0)):.1,ir=Oe.bgOpacity!=null?Math.min(1,Math.max(0,+Oe.bgOpacity||0)):0;$e[0]=U0,$e[1]=Ga,$e[2]=Aa,$e[3]=ir;for(let Ot=c0-1;Ot>=0;Ot--){if(!(M0&1<<Ot))continue;let wt=tt[Ot],At=wt.prog;if(wt.target.bind(),x(At),Ct(At,wt,rt,at),Ot===0){let A=fn(Math.floor(rt/wt.s),wt.pad),N=fn(Math.floor(at/wt.s),wt.pad);e.clearBufferfv(e.COLOR,0,qa),s&&e.clearBufferfv(e.COLOR,1,qa),e.viewport(A,N,wt.nx,wt.ny),e.uniform2i(At.loc.u_fcOff,A,N)}else e.uniform2i(At.loc.u_fcOff,0,0);if(e.uniform1i(At.loc.u_T,wt.T),e.uniform1fv(At.loc.u_t0,wt.U,0,1),e.uniform1fv(At.loc.u_t1,wt.U,1,1),e.uniform2fv(At.loc.u_winA,wt.U,2,2),e.uniform2fv(At.loc.u_winB,wt.U,4,2),e.uniform1fv(At.loc.u_angStep,wt.U,6,1),e.uniform1fv(At.loc.u_minStep,wt.U,7,1),e.uniform1fv(At.loc.u_hit,wt.U,8,1),e.uniform1i(At.loc.u_maxSteps,wt.maxSteps),e.uniform3fv(At.loc.u_sky,xt),e.uniform1fv(At.loc.u_skyBelow,$e,0,1),e.uniform1fv(At.loc.u_sigma,$e,1,1),e.uniform2fv(At.loc.u_absorb,$e,2,2),!wt.top){let A=tt[Ot+1];m(e0.u_upper,A.target.tex[0]),Ot===0&&s&&m(e0.u_upperDir,A.target.tex[1]),m(e0.u_link,wt.link.tex[0]),e.uniform2f(At.loc.u_NU,A.nx,A.ny),e.uniform1i(At.loc.u_TU,A.T),e.uniform2fv(At.loc.u_invTexU,wt.U,10,2),y0(At,A,rt,at),e.uniform1fv(At.loc.u_tB,wt.U,9,1),e.uniform2f(At.loc.u_upShift,A.valid?Math.floor(rt/A.s)-A.lx:0,A.valid?Math.floor(at/A.s)-A.ly:0)}zt(e),wt.lx=Math.floor(rt/wt.s),wt.ly=Math.floor(at/wt.s),wt.valid=!0}Ge&&Ge.end(),Ge&&Ge.begin("gi.final");let K0=tt[0],rn=Be.pFinal;if((Dt?W:w).bind(),x(rn),m(e0.u_c0,K0.target.tex[0]),ut.final||e.generateMipmap(e.TEXTURE_2D),s&&(m(e0.u_c0dir,K0.target.tex[1]),ut.final||e.generateMipmap(e.TEXTURE_2D)),Ct(rn,K0,rt,at),e.uniform2i(rn.loc.u_c0Off,fn(Math.floor(rt/K0.s),K0.pad),fn(Math.floor(at/K0.s),K0.pad)),Je[0]=1/(K0.nx+K0.pad),Je[1]=1/(K0.ny+K0.pad),e.uniform2fv(rn.loc.u_c0Inv,Je),e.uniform2f(rn.loc.u_guard,d,d),Xe[6]=Math.max(.05,(Oe.solidDepth!=null?+Oe.solidDepth:4)/h),e.uniform1fv(rn.loc.u_solidDepth,Xe,6,1),Se(rn,Fe,Z,Oe,rt,at),ut.final||zt(e),Ge&&Ge.end(),Dt){for(let Ot=0;Ot<c0;Ot++)tt[Ot].valid=!1;Ae=""}}function De(Z,ke,Oe,Be,Ge,rt){let at=Te();q=Ee;let ht=fn(Ge,2),Pe=fn(rt,2);Be&&Be.begin("gi.field");let Dt=M.lowSeed;at.jfa[0].bind(),x(Dt),m(e0.u_scene,ke),e.uniform2i(Dt.loc.u_par,ht,Pe),e.uniform2i(Dt.loc.u_guard,d,d),zt(e);let tt=Ut(at.jfa,C,F,Cd);at.field.bind(),Y.use(),m(e0.u_seeds,tt),e.uniform1f(Y.loc.u_reach,15),zt(e),Be&&Be.end(),Be&&Be.begin("gi.final");let c0=Z.lights,Nt=c0?Math.min(typeof Z.lightCount=="number"?Z.lightCount:c0.length,c0.length):0,Ve=Oe.lightGain!=null?+Oe.lightGain:.35,Fe=0;for(let M0=0;M0<Nt&&Fe<_r;M0++){let i0=c0[M0];if(!i0||!(i0.intensity>0)||!(i0.radius>0))continue;let J0=i0.gi??1;if(!(J0>0))continue;let U0=i0.color;st[Fe*4]=i0.x,st[Fe*4+1]=i0.y,st[Fe*4+2]=i0.radius,st[Fe*4+3]=i0.intensity*Ve*J0,vt[Fe*3]=U0?U0[0]:1,vt[Fe*3+1]=U0?U0[1]:1,vt[Fe*3+2]=U0?U0[2]:1,Fe++}_t.lights=Fe;let Mt=M.lowLight,Ke=fn(Math.floor(Ge/2),nn/2),n0=fn(Math.floor(rt/2),nn/2),v0=Oe.lowPool!=null?Math.max(0,+Oe.lowPool||0):_h;if(v0>0){let M0=M.lowEmit;at.emit.bind(),e.clearBufferfv(e.COLOR,0,qa),e.viewport(Ke,n0,C,F),x(M0),m(e0.u_scene,ke),e.uniform2i(M0.loc.u_par,ht,Pe),e.uniform2i(M0.loc.u_guard,d,d),e.uniform2f(M0.loc.u_fcOff,Ke,n0),e.uniform1f(M0.loc.u_sceneScale,Oe.sceneScale!=null?+Oe.sceneScale:1),e.uniform1f(M0.loc.u_emitMin,Oe.emitMin!=null?+Oe.emitMin:.02),zt(e),m(e0.u_emit,at.emit.tex[0]),e.generateMipmap(e.TEXTURE_2D)}else m(e0.u_emit,at.emit.tex[0]);at.light.bind(),e.clearBufferfv(e.COLOR,0,qa),s&&e.clearBufferfv(e.COLOR,1,qa),e.viewport(Ke,n0,C,F),x(Mt),e.uniform2f(Mt.loc.u_fcOff,Ke,n0),m(e0.u_fieldL,at.field.tex[0]),e.uniform2f(Mt.loc.u_par,ht,Pe),e.uniform2f(Mt.loc.u_invLow,1/C,1/F),e.uniform1i(Mt.loc.u_n,Fe),e.uniform4fv(Mt.loc.u_lpos,st),e.uniform3fv(Mt.loc.u_lcol,vt);let I0=Oe.sky,H0=typeof Z.skyScale=="number"?Z.skyScale:1;xt[0]=I0?(+I0[0]||0)*H0:0,xt[1]=I0?(+I0[1]||0)*H0:0,xt[2]=I0?(+I0[2]||0)*H0:0,e.uniform3fv(Mt.loc.u_sky,xt),e.uniform1f(Mt.loc.u_sigma,Oe.absorption!=null?Math.max(0,+Oe.absorption||0):.008),e.uniform1f(Mt.loc.u_shadows,Oe.lowShadows===!1?0:1),e.uniform2f(Mt.loc.u_emitInv,1/(C+nn/2),1/(F+nn/2)),e.uniform1f(Mt.loc.u_pool,v0),zt(e);let u0=M.lowFinal;w.bind(),x(u0),m(e0.u_scene,ke),m(e0.u_c0,at.light.tex[0]),e.generateMipmap(e.TEXTURE_2D),s&&(m(e0.u_c0dir,at.light.tex[1]),e.generateMipmap(e.TEXTURE_2D)),e.uniform2f(u0.loc.u_par,ht,Pe),e.uniform2f(u0.loc.u_c0Off,Ke,n0),e.uniform2f(u0.loc.u_c0Inv,1/(C+nn/2),1/(F+nn/2)),e.uniform2i(u0.loc.u_guard,d,d),e.uniform1f(u0.loc.u_solidDepth,Math.max(.05,Oe.solidDepth!=null?+Oe.solidDepth:4)),zt(e),Be&&Be.end(),Ae="",_t.traced=0,_t.fieldSkipped=!1}let kt={directionTex:s?w.tex[1]:null,encoding:s?{type:"linear",range:1}:{type:"sqrt",range:16},profile:!1,render(Z){if(!Z||!Z.scene)return w.tex[0];let ke=Z.quality;ke!==oe&&(ke==="high"||ke==="med"||ke==="low")&&(oe=ke);let Oe=Z.env&&Z.env.gi||vh,Be=Z.camera,Ge=(Be?Math.floor(+Be.x||0):0)-1,rt=(Be?Math.floor(+Be.y||0):0)-1,at=kt.profile&&Z.timer?Z.timer:null,ht=Z.sceneWide&&Z.guard>0&&kt.wantsGuard(oe)?Z.guard|0:0;ht!==d&&S0(ht),Ee++,oe==="low"?q=Ee:D(oe)?v=Ee:(qe=Ee,k[oe]&&(k[oe].lastUsed=Ee)),(Ee&63)===0&&Yt();let Pe=ht>0?Z.sceneWide:Z.scene,Dt=typeof Z.skyScale=="number"?Z.skyScale:1,tt=oe==="low"?null:de(Z);Ht(Oe);let c0=_e[Ye]+Dt*.917+(tt?.0613+(tt.rev|0)%4096*37e-5:0)+(Z.skyOff===!0?.0291:0),Nt=Oe.sky;if(Z.sceneEmpty===!0&&!(Dt>0&&Nt&&(Nt[0]>0||Nt[1]>0||Nt[2]>0))){et||(w.bind(),e.colorMask(!0,!0,!0,!0),e.clearBufferfv(e.COLOR,0,qa),s&&e.clearBufferfv(e.COLOR,1,qa),et=!0);for(let n0 in k)for(let v0 of k[n0].casc)v0.valid=!1;return me=!0,fe=Ge,ve=rt,Ne=0,Ae="",_t.skipped="empty",_t.traced=0,_t.fieldSkipped=!0,w.tex[0]}et=!1;let Ve=typeof Z.time=="number"?Z.time:NaN,Fe=Ve-_e[Ie];if(ge=me&&(Fe<0||Fe>Pd),_e[Ie]=Ve,ge){me=!1,ne=0,he=0;for(let n0 in k)for(let v0 of k[n0].casc)v0.valid=!1}let Mt=Z.sceneStatic===!0&&me&&Ge===fe&&rt===ve&&c0===_e[Ue]&&oe===ie;if(Mt&&Z.giFull!==!0){if(Ne>=Dd)return _t.skipped="static",w.tex[0];Ne++}else Ne=0;_e[Ue]=c0,ie=oe,_t.skipped="none",ge||(Fe===0?he++:(ne++,he=0));let Ke=oe==="low"||D(oe)?0:V(oe).moveAt;if(Ke>0&&me&&!ge&&Math.max(Math.abs(Ge-fe),Math.abs(rt-ve))>=Ke?X=Gd:X>0&&X--,e.disable(e.BLEND),e.disable(e.DEPTH_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SCISSOR_TEST),e.disable(e.CULL_FACE),e.disable(e.DITHER),e.colorMask(!0,!0,!0,!0),be++,oe==="low")De(Z,Pe,Oe,at,Ge,rt);else if(D(oe))Q(Z,Pe,Oe,Ge,rt,!1);else{let n0=V(oe);if(Lt(Z,Pe,Oe,n0,at,Ge,rt,Mt||Z.giFull===!0||ge,!1,!1),ge&&!n0.def.legacy)for(let v0=1;v0<jd;v0++)me=!0,fe=Ge,ve=rt,Lt(Z,Pe,Oe,n0,at,Ge,rt,!0,!0,!1)}return _t.jumped=ge,me=!0,fe=Ge,ve=rt,e.activeTexture(e.TEXTURE0),w.tex[0]},bakeSky(Z){if(!Z)return W&&(W.dispose(),W=null),P&&P.pass.bakeSky(null),null;let ke=Z.quality==="med"||Z.quality==="low"||Z.quality==="high"?Z.quality:oe;if(!s||!Z.scene||ke==="low")return null;let Oe=Z.env&&Z.env.gi||vh,Be=Z.camera,Ge=(Be?Math.floor(+Be.x||0):0)-1,rt=(Be?Math.floor(+Be.y||0):0)-1,at=Z.sceneWide&&Z.guard>0&&kt.wantsGuard(ke)?Z.guard|0:0;return at!==d&&S0(at),W||(W=yt(e,{width:r,height:o,attachments:[i,b]})),e.disable(e.BLEND),e.disable(e.DEPTH_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SCISSOR_TEST),e.disable(e.CULL_FACE),e.disable(e.DITHER),e.colorMask(!0,!0,!0,!0),D(ke)?Q(Z,at>0?Z.sceneWide:Z.scene,Oe,Ge,rt,!0):Lt(Z,at>0?Z.sceneWide:Z.scene,Oe,V(ke),null,Ge,rt,!0,!1,!0),e.activeTexture(e.TEXTURE0),{tex:W.tex[0],dir:W.tex[1]}},lowPool(){return _h>0},wantsGuard(Z){return(Z==="high"||Z==="med")&&L(Z).guard!==!1},setQuality(Z){Z!=="high"&&Z!=="med"&&Z!=="low"||(oe=Z,Z==="low"?(Te(),q=Ee):D(Z)?(R(),v=Ee):(V(Z).lastUsed=Ee,ee(),qe=Ee),_0())},resetHistory:$0,dispose(){for(let Z in M)e.deleteProgram(M[Z].program);for(let Z in k)I(Z);ye(),z(),K(),w.dispose(),W&&(W.dispose(),W=null),e.deleteTexture(E)},debug:{width:r,height:o,isFloat:s,stats:_t,skip:ut,get quality(){return oe},get guard(){return d},get frame(){return be},get tier(){return oe==="low"?null:D(oe)?R().pass.debug.tier:V(oe)},get half(){return P?P.pass:null},get low(){return j},out:w,get targets(){let Z=ee();return{prep:Z.prep,vol2:Z.vol2,jfa:Z.jfa,field:Z.field,out:w}},freeIdle:Yt,expire(){for(let Z in k)k[Z].lastUsed=-1e9;q=-1e9,qe=-1e9,v=-1e9,Yt()},jfaSteps:bh,useLegacy(Z){ce!==!!Z&&(ce=!!Z,$0())},get legacy(){return ce},get moveHold(){return X},defineTier(Z,ke){ke?_[Z]={...cl[Z],...ke}:delete _[Z],delete T[Z],I(Z),Z==="med"&&z(),$0()},taps(){if(D(oe))return P?P.pass.debug.taps():[];let Z=oe==="low"?null:k[oe];if(!Z||!s)return[];let ke=e.createFramebuffer(),Oe=[];e.bindFramebuffer(e.FRAMEBUFFER,ke);for(let Be of Z.casc){let Ge=Be.target.width,rt=Be.target.height,at=new Float32Array(Ge*rt*4);e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,Be.target.tex[Be.c===0?1:0],0),e.readBuffer(e.COLOR_ATTACHMENT0),e.readPixels(0,0,Ge,rt,e.RGBA,e.FLOAT,at);let ht=0;for(let Pe=Be.c===0?2:3;Pe<at.length;Pe+=4)ht+=at[Pe];Oe.push(Math.round(ht))}return e.bindFramebuffer(e.FRAMEBUFFER,null),e.deleteFramebuffer(ke),Oe}}};return kt}var e0,cl,nn,bh,Ud,Cd,Dd,Pd,jd,_h,Bd,Gd,Ai,vh,qa,fn,fl=Zt(()=>{V0();gh();e0={u_scene:0,u_albedo:1,u_prev:2,u_surf:3,u_vol:4,u_seeds:5,u_field:6,u_upper:7,u_link:8,u_c0:9,u_c0dir:10,u_fieldL:11,u_upperDir:12,u_emit:13,u_skyMap:14},cl={high:{s0:1,L0:1,n:5,wide:!1,fix:"bilinear",overlap:1.5,per:[1,1,2,4,4],ph:[0,0,1,0,2],perMove:[1,1,1,2,2],phMove:[0,0,0,0,1],moveAt:3,maxSteps:[5,10,16,20,28],minStep:[1,1,1.25,1.5,1.75]},med:{half:!0,guard:!1,sub:{s0:1,L0:1,n:5,wide:!1,fix:"bilinear",overlap:1.5,per:[1,1,2,4,4],ph:[0,0,1,0,2],perMove:[1,1,1,2,2],phMove:[0,0,0,0,1],moveAt:2,maxSteps:[5,10,16,20,28],minStep:[1,1,1.25,1.5,1.75]}}},nn=32,bh=[1,32,16,8,4,2,1],Ud=[1,16,8,4,2,1],Cd=[1,8,4,2,1],Dd=12,Pd=.25,jd=3,_h=1,Bd=0,Gd=6,Ai=300,vh=Object.freeze({}),qa=new Float32Array(4),fn=(e,t)=>(e%t+t)%t});function kh(e,t,n,a={}){let r=a.pad??1,o=n.width-2*r,s=n.height-2*r,i=!!t.floatTargets,l=Math.min(t.maxTextureSize,8192),c=null,f=null,h=null,u=null,d=new Int32Array(4),p=new Float32Array(2),g=new Float32Array(4),y={tex:null,x:0,y:0,w:0,h:0,rev:0},M=!1;function S(){c||(c=Et(e,Bt,Hd,"sky.add"),c.use(),e.uniform1i(c.loc.u_tex,0),e.uniform1i(c.loc.u_dir,1),f=Et(e,Bt,Kd,"sky.resolve"),f.use(),e.uniform1i(f.loc.u_acc,0))}return{ok:i,get map(){return y.tex?y:null},get building(){return M},get bytes(){return(h?h.width*h.height*4:0)+(u?u.width*u.height*8:0)},begin(x,m,b,w,E,C){if(!i||!(b>0&&w>0)||b>l||w>l)return!1;S();let F=!!h&&h.width===b&&h.height===w&&y.x===x&&y.y===m;if(!(!!E&&F&&!!y.tex))h&&(h.width!==b||h.height!==w)&&(h.dispose(),h=null),h||(h=yt(e,{width:b,height:w,attachments:[{}]})),C&&F||(y.tex=null),y.x=x,y.y=m,y.w=b,y.h=w,d[0]=0,d[1]=0,d[2]=b,d[3]=w;else{let j=E,W=Math.max(0,Math.floor(j[0])),G=Math.max(0,Math.floor(j[1]));d[0]=W,d[1]=G,d[2]=Math.max(0,Math.min(b,Math.ceil(j[0]+j[2]))-W),d[3]=Math.max(0,Math.min(w,Math.ceil(j[1]+j[3]))-G)}return u&&(u.width!==b||u.height!==w)&&(u.dispose(),u=null),u||(u=yt(e,{width:b,height:w,attachments:[{internalFormat:e.RGBA16F,format:e.RGBA,type:e.HALF_FLOAT}]})),u.bind(),e.disable(e.BLEND),e.enable(e.SCISSOR_TEST),e.scissor(d[0],d[1],d[2],d[3]),e.clearBufferfv(e.COLOR,0,g),e.disable(e.SCISSOR_TEST),M=!0,!0},add(x,m,b,w,E,C){if(!M||!u||!c)return;let F=b-y.x,H=w-y.y,j=Math.max(d[0],F),W=Math.max(d[1],H),G=Math.min(d[0]+d[2],F+o),$=Math.min(d[1]+d[3],H+s);G<=j||$<=W||(u.bind(),e.enable(e.SCISSOR_TEST),e.scissor(j,W,G-j,$-W),e.enable(e.BLEND),e.blendFunc(e.ONE,e.ONE),c.use(),e.activeTexture(e.TEXTURE1),e.bindTexture(e.TEXTURE_2D,m),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,x),e.uniform2i(c.loc.u_org,F,H),p[0]=o,p[1]=s,e.uniform2fv(c.loc.u_view,p),p[0]=1/Math.max(1,E),p[1]=1/Math.max(1,C),e.uniform2fv(c.loc.u_ramp,p),e.uniform1i(c.loc.u_pad,r),zt(e),e.disable(e.BLEND),e.disable(e.SCISSOR_TEST))},finish(){if(!M||!u||!h||!f){M=!1;return}h.bind(),e.disable(e.BLEND),e.enable(e.SCISSOR_TEST),e.scissor(d[0],d[1],d[2],d[3]),f.use(),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,u.tex[0]),zt(e),e.disable(e.SCISSOR_TEST),u.dispose(),u=null,M=!1,y.tex=h.tex[0],y.rev=y.rev+1|0},cancel(){u&&(u.dispose(),u=null),M=!1},release(){u&&(u.dispose(),u=null),h&&(h.dispose(),h=null),y.tex=null,y.w=0,y.h=0,M=!1},dispose(){u&&u.dispose(),h&&h.dispose(),u=null,h=null,y.tex=null,M=!1,c&&e.deleteProgram(c.program),f&&e.deleteProgram(f.program),c=null,f=null}}}var Ah,Hd,Kd,Sh=Zt(()=>{V0();Ah=`#version 300 es
precision highp float;
precision highp int;
precision highp sampler2D;
`,Hd=`${Ah}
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
`,Kd=`${Ah}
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
`});function hl(e,t,n){let a=n.width,r=n.height,o=Wt(n.viewWidth||n.width-2,n.viewHeight||n.height-2),s=Math.ceil(a/2),i=Math.ceil(r/2),l=s+1,c=i+1,f=On(e,t),h={filter:e.LINEAR},u=yt(e,{width:l,height:c,attachments:[h]}),d=yt(e,{width:l,height:c,attachments:[{...f,...h}]}),p=yt(e,{width:l,height:c,attachments:[{...f,...h}]});for(let te of[d,p])e.bindTexture(e.TEXTURE_2D,te.tex[0]),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR_MIPMAP_LINEAR),e.generateMipmap(e.TEXTURE_2D);e.bindTexture(e.TEXTURE_2D,null);let g=yt(e,{width:s,height:i,attachments:[{...f,...h}]}),y=Et(e,Bt,Vd,"shafts.mask"),M={},S=te=>M[te]||(M[te]=[0,1,2].map(Y=>Et(e,Bt,Yd(te,Y),`shafts.march${Y}.${te}`))),x="high",m=te=>Math.max(3,Math.min(12,Math.round(Math.cbrt(te))));S(m(vr.high));let b={u_gAux:{tex:null,unit:0},u_gAlbedo:{tex:null,unit:1},u_anchor:new Int32Array(2),u_z:new Float32Array(4),u_glow:new Float32Array(4),u_k:new Float32Array(4),u_midOcc:.15,u_glowB:new Float32Array(4),u_glowC:new Float32Array(2),u_glowD:new Float32Array(4),u_glowE:new Float32Array(2),u_glowPow:1},w={u_src:{tex:null,unit:0},u_srcTexel:new Float32Array([1/l,1/c]),u_anchor:new Float32Array(2),u_fragOff:new Float32Array(2),u_light:new Float32Array(3),u_march:new Float32Array(4),u_soft:0,u_color:new Float32Array(3),u_streak:new Float32Array(4),u_phase:new Float32Array(4),u_ref:new Float32Array(4),u_camera:new Float32Array(2),u_breathe:new Float32Array(2)},E=new Float32Array(13),C=null,F=null,H=null,j=null,W=null,G=null,$=[];return{render(te){let Y=te.env||{},ee=Y.shafts||{},K=ee.streak||{};e.disable(e.BLEND),e.disable(e.DEPTH_TEST),e.disable(e.SCISSOR_TEST),e.disable(e.CULL_FACE),e.disable(e.STENCIL_TEST),e.colorMask(!0,!0,!0,!0);let k=bt(ee.intensity,.75);if(ee.enabled===!1||ee.enabled===void 0&&!Y.shafts||k<=0||!te.gAux)return E[0]=0,te.shaftBeam=E,g.bind(),e.clearColor(0,0,0,0),e.clear(e.COLOR_BUFFER_BIT),e.bindFramebuffer(e.FRAMEBUFFER,null),g.tex[0];let _=te.camera,T=_?Math.floor(_.x):0,L=_?Math.floor(_.y):0,V=ee.anchor==="screen",U=V?0:T+1&1,I=V?0:L+1&1,P=+te.time||0,v=bt(ee.fps,12),R=v>0?Math.floor(P*v)/v:P,z=bt(ee.zNear,.5),D=Math.max(bt(ee.zFar,.95),z+.01),Q=Math.min(1,Math.max(0,bt(ee.occlusion,.4))),de=Q*Q*Si,we=Math.min(Si,1/Math.max(1,bt(ee.sourceDepth,20*o))),Se=ee.source||Y.sky&&Y.sky.glow||null,Te=Y.well&&typeof Y.well.x=="number"?Y.well:null,ye=Te?bt(Te.parallax,.25):0,oe=te.cameraF?+te.cameraF.x||0:T,be=Te?Math.floor(oe*ye):0,ne=te.cameraF?+te.cameraF.y||0:L,he=Te&&typeof Te.y=="number"?Te.y-Math.floor(ne*ye)+1:0;b.u_gAux.tex=te.gAux,b.u_gAlbedo.tex=te.gAlbedo||te.gAux,b.u_anchor[0]=U,b.u_anchor[1]=I,b.u_z[0]=z,b.u_z[1]=D,b.u_z[2]=bt(ee.zFrame,.2),b.u_z[3]=Math.max(0,bt(ee.farGain,.9));let ge=Se?bt(Se.radius,.6):.6;b.u_glow[0]=Te?Te.x-be+1:(Se?bt(Se.x,.5):.5)*a,b.u_glow[1]=he+(Se?bt(Se.y,0):0)*r,b.u_glow[2]=1/Math.max(1,ge*r),b.u_glow[3]=Se||Te?Math.min(1,Math.max(0,bt(ee.glowWeight,1))):0,b.u_glowB[0]=1/Math.max(1,(Se?bt(Se.radiusY,ge):ge)*r),b.u_glowPow=Math.min(4,Math.max(.5,Se?bt(Se.power,1):1));let _e=ee.sources&&ee.sources.length?ee.sources[0]:null;if(_e&&b.u_glow[3]>0){let ie=bt(_e.radius,.3);b.u_glowB[1]=Math.max(0,bt(_e.weight,.5)),b.u_glowB[2]=typeof _e.worldX=="number"?_e.worldX-Math.floor(oe*(ye||.25))+1:bt(_e.x,.5)*a,b.u_glowB[3]=typeof _e.worldY=="number"?_e.worldY-Math.floor(ne*(ye||.25))+1:bt(_e.y,0)*r,b.u_glowC[0]=1/Math.max(1,ie*r),b.u_glowC[1]=1/Math.max(1,bt(_e.radiusY,ie)*r)}else b.u_glowB[1]=0;let Ie=ee.sources&&ee.sources.length>1?ee.sources[1]:null;if(Ie&&b.u_glow[3]>0){let ie=bt(Ie.radius,.3);b.u_glowD[0]=Math.max(0,bt(Ie.weight,.5)),b.u_glowD[1]=typeof Ie.worldX=="number"?Ie.worldX-Math.floor(oe*(ye||.25))+1:bt(Ie.x,.5)*a,b.u_glowD[2]=typeof Ie.worldY=="number"?Ie.worldY-Math.floor(ne*(ye||.25))+1:bt(Ie.y,0)*r,b.u_glowE[0]=1/Math.max(1,ie*r),b.u_glowE[1]=1/Math.max(1,bt(Ie.radiusY,ie)*r)}else b.u_glowD[0]=0;b.u_k[0]=de,b.u_k[1]=we,b.u_k[2]=te.gAlbedo?Math.max(0,bt(ee.skyLum,0)):0,b.u_k[3]=1/Si,b.u_midOcc=Math.max(0,bt(ee.midOcclusion,.15)),u.bind(),y.use(),y.set(b),zt(e);let Ue=m(bt(ee.samples,vr[te.quality]||vr[x]||vr.high)),Ye=S(Ue),ce=Math.max(8,bt(ee.density,1.5)*r)/(Ue*Ue*Ue),Ee=Math.log(Math.min(1,Math.max(.5,bt(ee.decay,.985))))*32/r,me=ee.mode?ee.mode==="radial":!!ee.origin;if(me){let ie=ee.origin||Qd;w.u_light[0]=bt(ie[0],.5)*a,w.u_light[1]=bt(ie[1],-.35)*r,w.u_light[2]=1}else{let ie=ee.dir||Y.sun&&Y.sun.dir||ep,q=+ie[0]||0,qe=+ie[1]||0,et=Math.hypot(q,qe);et<1e-6?(q=0,qe=1):(q/=et,qe/=et),w.u_light[0]=-q,w.u_light[1]=-qe,w.u_light[2]=0}w.u_anchor[0]=U,w.u_anchor[1]=I;let fe=ee.color||tp,ve=k*Wd;w.u_color[0]=bt(fe[0],1)*ve,w.u_color[1]=bt(fe[1],1)*ve,w.u_color[2]=bt(fe[2],1)*ve;let Ae=Math.max(3,K.count>0?a/K.count:bt(K.scale,36*o));w.u_streak[0]=1/Ae,w.u_streak[1]=Math.min(1,Math.max(0,bt(K.contrast,.26))),w.u_streak[2]=Math.max(0,bt(ee.noise,0)),w.u_streak[3]=Math.max(0,bt(ee.motes,0));let ze=ea(Y,bt(K.speed,0))*R/Ae+(Te?0:T*bt(K.parallax,.1)/Ae),Ce=bt(K.sway,0)>0?bt(K.sway,0)*Math.sin(6.2831853*P/Math.max(1,br(Y,bt(K.swayPeriod,24))))/Ae:0;w.u_phase[0]=ze+Ce+3.7,w.u_phase[1]=-ze*1.7+Ce*2.37+31.7,w.u_phase[2]=ze*.45+Ce*.41+7.3,w.u_phase[3]=ea(Y,R*.06),w.u_ref[0]=me?Math.max(60,Math.hypot(w.u_light[0]-a/2,w.u_light[1]-r/2)):1,w.u_ref[1]=Te?b.u_glow[0]:a/2,w.u_ref[2]=r/2,w.u_ref[3]=P,w.u_breathe[0]=Math.max(0,bt(K.breathe,0)),w.u_breathe[1]=6.2831853*P/Math.max(.5,br(Y,bt(K.breathePeriod,6.5))),E[0]=1,E[1]=w.u_streak[0],E[2]=w.u_phase[0],E[3]=w.u_phase[1],E[4]=w.u_phase[2],E[5]=w.u_light[0],E[6]=w.u_light[1],E[7]=w.u_ref[1],E[8]=w.u_ref[2],E[9]=w.u_light[2],E[10]=w.u_ref[0],E[11]=w.u_breathe[0],E[12]=w.u_breathe[1],te.shaftBeam=E,w.u_camera[0]=T,w.u_camera[1]=L;let J=Math.max(0,bt(ee.softness,.4));w.u_soft=J;let Ne=ce;for(let ie=0;ie<3;ie++){let q=ie===0?d:ie===1?p:g;w.u_src.tex=ie===0?u.tex[0]:ie===1?d.tex[0]:p.tex[0],w.u_fragOff[0]=ie===2?0:-U,w.u_fragOff[1]=ie===2?0:-I,w.u_march[0]=Ne,w.u_march[1]=Math.exp(Ee*Ne),w.u_march[2]=1-Math.exp(-we*ce),w.u_march[3]=Si,q.bind(),Ye[ie].use(),Ye[ie].set(w),zt(e),ie<2&&J>0&&(e.bindTexture(e.TEXTURE_2D,q.tex[0]),e.generateMipmap(e.TEXTURE_2D)),Ne*=Ue}return e.activeTexture(e.TEXTURE1),e.bindTexture(e.TEXTURE_2D,null),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,null),e.bindFramebuffer(e.FRAMEBUFFER,null),g.tex[0]},outWidth:s,outHeight:i,canFreeze:!!t.floatTargets,freezeBegin(te){let Y=1,ee=0,K=[];for(let k of te)K.push(ee),Y=Math.max(Y,k.w),ee+=k.h+Jd;return ee=Math.max(1,ee),(!C||C.width!==Y||C.height!==ee)&&(C&&C.dispose(),C=yt(e,{width:Y,height:ee,attachments:[{...f,...h}]})),(!F||F.width!==Y||F.height!==ee)&&(F&&F.dispose(),F=yt(e,{width:Y,height:ee,attachments:[{...f},{...f}]})),(!H||H.width!==Y||H.height!==ee)&&(H&&H.dispose(),H=yt(e,{width:Y,height:ee,attachments:[{...f}]})),W||(W=Et(e,Bt,Zd,"shafts.freezeAdd"),j=Et(e,Bt,qd,"shafts.freezeMax"),G=Et(e,Bt,$d,"shafts.freezeEnd")),$=te.map((k,_)=>({y:K[_],w:k.w,h:k.h})),e.disable(e.SCISSOR_TEST),e.disable(e.BLEND),e.clearColor(0,0,0,0),F.bind(),e.clear(e.COLOR_BUFFER_BIT),H.bind(),e.clear(e.COLOR_BUFFER_BIT),e.bindFramebuffer(e.FRAMEBUFFER,null),K},freezeAdd(te,Y,ee){let K=$[te];!F||!W||!K||(F.bind(),e.enable(e.SCISSOR_TEST),e.scissor(0,K.y,K.w,K.h),e.enable(e.BLEND),e.blendFunc(e.ONE,e.ONE),e.useProgram(W.program),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,g.tex[0]),e.uniform1i(W.loc.u_src,0),e.uniform2i(W.loc.u_off,Y,K.y+ee),zt(e),H&&j&&(H.bind(),e.scissor(0,K.y,K.w,K.h),e.blendEquation(e.MAX),e.useProgram(j.program),e.uniform1i(j.loc.u_src,0),e.uniform2i(j.loc.u_off,Y,K.y+ee),zt(e),e.blendEquation(e.FUNC_ADD)),e.disable(e.BLEND),e.disable(e.SCISSOR_TEST),e.bindTexture(e.TEXTURE_2D,null),e.bindFramebuffer(e.FRAMEBUFFER,null))},freezeEnd(te,Y=.15,ee=.6){if(!(!F||!C||!G||!H)){C.bind(),e.disable(e.BLEND),e.disable(e.SCISSOR_TEST),e.clearColor(0,0,0,0),e.clear(e.COLOR_BUFFER_BIT),e.useProgram(G.program),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,F.tex[0]),e.activeTexture(e.TEXTURE1),e.bindTexture(e.TEXTURE_2D,F.tex[1]),e.activeTexture(e.TEXTURE2),e.bindTexture(e.TEXTURE_2D,H.tex[0]),e.uniform1i(G.loc.u_sum,0),e.uniform1i(G.loc.u_cnt,1),e.uniform1i(G.loc.u_max,2),e.uniform2f(G.loc.u_range,Y,Math.max(ee,Y+.001)),e.enable(e.SCISSOR_TEST);for(let K=0;K<$.length;K++){let k=$[K];e.scissor(0,k.y,k.w,k.h),e.uniform1f(G.loc.u_peak,te?Math.min(1,Math.max(0,+te[K]||0)):0),zt(e)}e.disable(e.SCISSOR_TEST),e.activeTexture(e.TEXTURE2),e.bindTexture(e.TEXTURE_2D,null),e.activeTexture(e.TEXTURE1),e.bindTexture(e.TEXTURE_2D,null),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,null),e.bindFramebuffer(e.FRAMEBUFFER,null)}},freezeRelease(){F&&(F.dispose(),F=null),H&&(H.dispose(),H=null),$=[]},get frozenTexture(){return C?C.tex[0]:null},get frozenWidth(){return C?C.width:0},get frozenHeight(){return C?C.height:0},setQuality(te){x=te in vr?te:"high",S(m(vr[x]))},get maskTexture(){return u.tex[0]},dispose(){u.dispose(),d.dispose(),p.dispose(),g.dispose(),C&&(C.dispose(),C=null),F&&(F.dispose(),F=null),H&&(H.dispose(),H=null),j&&e.deleteProgram(j.program),W&&e.deleteProgram(W.program),G&&e.deleteProgram(G.program),e.deleteProgram(y.program);for(let te in M)for(let Y of M[te])e.deleteProgram(Y.program)}}}var vr,Si,Wd,Xd,Vd,Yd,Zd,qd,$d,Jd,Qd,ep,tp,bt,ul=Zt(()=>{V0();Na();nt();vr={high:512,med:216,low:125},Si=1,Wd=.4,Xd=`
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
}`,Vd=`#version 300 es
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
}`,Yd=(e,t)=>`#version 300 es
precision highp float; precision highp int; precision highp sampler2D;
#define TAPS ${e}
uniform sampler2D u_src;      // mask (stage 0) or (L, T) of the previous stage
uniform vec2  u_srcTexel;     // 1 / size of the anchored half-res textures
uniform vec2  u_anchor;       // world-anchoring offset of those textures (buffer px)
uniform vec2  u_fragOff;      // buffer px = gl_FragCoord.xy * 2 + u_fragOff
uniform vec3  u_light;        // radial: xy = origin (buffer px), z = 1 \xB7 parallel: xy = unit vector toward the light, z = 0
uniform vec4  u_march;        // x step (px), y decay per tap, z emission per tap (stage 0), w KMAX
uniform float u_soft;         // penumbra: cone width per px of distance (stages 1, 2 read mips)
${t===2?`
uniform vec3  u_color;        // colour \xD7 intensity
uniform vec4  u_streak;       // x 1/scale, y contrast, z dust amount, w motes amount
uniform vec4  u_phase;        // xyz = beam octave phases, w = dust phase
uniform vec4  u_ref;          // x reference radius (px), yz = lateral origin of the beam pattern (px), w time (s)
uniform vec2  u_breathe;      // x amplitude, y phase (2\u03C0 t / period)
uniform vec2  u_camera;
${Xd}`:""}
out vec4 o_color;
void main() {
  vec2 bufPx = gl_FragCoord.xy * 2.0 + u_fragOff;
  vec2 toL; float maxT;
  if (u_light.z > 0.5) { vec2 d = u_light.xy - bufPx; maxT = length(d); toL = d / max(maxT, 1.0e-3); }
  else { toL = u_light.xy; maxT = 1.0e9; }
  float L = 0.0, T = 1.0, w = 1.0;
  for (int j = 0; j < TAPS; j++) {
    float t = (float(j)${t===0?" + 0.5":""}) * u_march.x;
    if (t > maxT) break;
${t===0?`
    vec4 s = textureLod(u_src, (bufPx + toL * t + u_anchor) * 0.5 * u_srcTexel, 0.0);`:`
    // cone: segments farther from the pixel are read from a wider footprint (mip) \u2192 penumbrae widen with distance
    float lod = j == 0 ? 0.0 : log2(max(u_soft * (t + 0.5 * u_march.x), 1.0));
    vec4 s = textureLod(u_src, (bufPx + toL * t + u_anchor) * 0.5 * u_srcTexel, lod);`}
${t===0?`
    L += T * w * s.r * u_march.z;
    T *= exp(-s.g * s.g * u_march.w * u_march.x);`:`
    L += T * w * s.r;
    T *= s.g;`}
    w *= u_march.y;
  }
${t===2?`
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
}`;Zd=`#version 300 es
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
}`,qd=`#version 300 es
precision highp float; precision highp int; precision highp sampler2D;
uniform sampler2D u_src;
uniform ivec2 u_off;
out vec4 o_color;
void main() {
  ivec2 t = ivec2(gl_FragCoord.xy) - u_off;
  ivec2 size = textureSize(u_src, 0);
  if (t.x < 0 || t.y < 0 || t.x >= size.x || t.y >= size.y) discard;
  o_color = texelFetch(u_src, t, 0);
}`,$d=`#version 300 es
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
}`,Jd=2,Qd=[.5,-.35],ep=[.35,.94],tp=[1,1,1],bt=(e,t)=>typeof e=="number"&&Number.isFinite(e)?e:t});function pl(e,t,n){let a=n.depth||h0,r=n.width,o=n.height,s=Wt(n.viewWidth||n.width-2,n.viewHeight||n.height-2),i=Math.min(1,s),l=Math.ceil((r+8)/8)*8,c=Math.ceil((o+8)/8)*8,f=[{...On(e,t),filter:e.LINEAR}];if(t.floatTargets)try{let v=[{internalFormat:e.R11F_G11F_B10F,format:e.RGB,type:e.UNSIGNED_INT_10F_11F_11F_REV,filter:e.LINEAR}];yt(e,{width:4,height:4,attachments:v}).dispose(),f=v}catch{}let h=(v,R)=>yt(e,{width:v,height:R,attachments:f}),u=h(l/2,c/2),d=h(l/4,c/4),p=h(l/8,c/8),g=h(l/2,c/2),y=h(r,o),M=h(l/4,c/4),S=new Float32Array([2/l,2/c]),x=new Float32Array([4/l,4/c]),m=new Float32Array([8/l,8/c]),b=Et(e,Bt,np,"bloom.extract"),w=Et(e,Bt,ap,"bloom.down"),E=Et(e,Bt,rp,"bloom.downblur"),C=Et(e,Bt,op,"bloom.combine"),F=Et(e,Bt,sp,"bloom.resolve"),H=Et(e,Bt,ip,"bloom.glow"),j=new Float32Array([1/l,1/c,0,0]),W=new Float32Array(2),G={u_src:{tex:null,unit:0},u_srcTexel:null,u_spread:1,u_thr:new Float32Array(2),u_vsize:new Float32Array([l,c,0,0]),u_winN:0,u_win:new Float32Array(dl*4)},$=Et(e,Bt,lp,"bloom.quant"),te={internalFormat:e.R8,format:e.RED,type:e.UNSIGNED_BYTE,filter:e.NEAREST},Y=null;try{Y=[yt(e,{width:r,height:o,attachments:[f[0],te]}),yt(e,{width:r,height:o,attachments:[f[0],te]})]}catch{Y=null}let ee=0,K=NaN,k=NaN,_={u_src:{tex:y.tex[0],unit:0},u_prev:{tex:null,unit:1},u_shift:new Int32Array(2),u_q:new Float32Array(3),u_glow:{tex:M.tex[0],unit:2},u_glowP:j,u_glowAnchor:W,u_gAux:{tex:null,unit:3},u_dw:new Float32Array(4),u_gsd:0,u_clsAnchor:new Int32Array(It*2),u_clsZ:new Float32Array(It).fill(-10),u_clsWorld:0,u_clsSky:-1,u_clsCount:1},T=Math.round(a.behind*255)+.5,L={u_hdr:{tex:null,unit:0},u_gAux:{tex:null,unit:1},u_anchor:new Int32Array(2),u_p:new Float32Array(4),u_max:6},V={u_src:{tex:null,unit:0},u_srcTexel:S,u_spread:1,u_anchor:new Float32Array(2)},U={u_src:V.u_src,u_srcTexel:S,u_anchor:V.u_anchor,u_addGlow:0,u_glow:{tex:M.tex[0],unit:2},u_glowP:j,u_glowAnchor:W},I={u_l1:{tex:u.tex[0],unit:0},u_l2:{tex:d.tex[0],unit:1},u_l3:{tex:p.tex[0],unit:2},u_t1:S,u_t2:x,u_t3:m,u_w:new Float32Array(3)},P=()=>(y.bind(),e.clearColor(0,0,0,0),e.clear(e.COLOR_BUFFER_BIT),e.bindFramebuffer(e.FRAMEBUFFER,null),y.tex[0]);return{render(v,R){let z=v.env||{},D=z.bloom||{};e.disable(e.BLEND),e.disable(e.DEPTH_TEST),e.disable(e.SCISSOR_TEST),e.disable(e.CULL_FACE),e.disable(e.STENCIL_TEST),e.colorMask(!0,!0,!0,!0);let Q=k0(D.intensity,1.6);if(D.enabled===!1||Q<=0||!R||!v.gAux)return P();let de=v.camera,we=de?Math.floor(de.x):0,Se=de?Math.floor(de.y):0,Te=((we-1)%8+8)%8,ye=((Se-1)%8+8)%8;L.u_hdr.tex=R,L.u_gAux.tex=v.gAux,L.u_anchor[0]=Te,L.u_anchor[1]=ye,L.u_p[0]=k0(D.threshold,.95),L.u_p[1]=1/Math.max(.001,k0(D.knee,.5)),L.u_p[2]=Math.max(0,k0(D.emissive,.8)),L.u_p[3]=Math.max(0,k0(D.sky,.1)),L.u_max=Math.max(.1,k0(D.max,6)),u.bind(),b.use(),b.set(L),zt(e),e.activeTexture(e.TEXTURE1),e.bindTexture(e.TEXTURE_2D,null);let oe=Math.max(0,k0(D.halo,.1));V.u_src.tex=u.tex[0],V.u_srcTexel=S,d.bind(),w.use(),w.set(V),zt(e),V.u_src.tex=d.tex[0],V.u_srcTexel=x,V.u_spread=Math.min(40,Math.max(8*i,k0(D.radius,10*s)))/22,p.bind(),E.use(),E.set(V),zt(e);let be=D.glow||fp,ne=Math.max(0,k0(be.gain,1.8))*Q;if(j[2]=ne,W[0]=Te,W[1]=ye,ne>0){G.u_src.tex=d.tex[0],G.u_srcTexel=x,G.u_spread=Math.min(40,Math.max(6*i,k0(be.radius,8*s)))/11.2,G.u_thr[0]=Math.max(0,k0(be.threshold,.02)),G.u_thr[1]=1/Math.max(.001,k0(be.knee,.04)),G.u_vsize[2]=Te,G.u_vsize[3]=ye;let _e=0,Ie=be.points===!1?null:v.lights,Ue=Math.max(4,k0(be.window,10*s)),Ye=v.pointRampFrame===v.frame;if(Ie)for(let X=0;X<Ie.length&&_e<dl;X++){let ce=Ie[X];if(ce.kind!==1||ce.soft||!(ce.intensity>0)||ce.x<-48||ce.y<-48||ce.x>r+48||ce.y>o+48)continue;let Ee=_e*4,me=Math.min(2.5,Math.max(.5,ce.radius/96));G.u_win[Ee]=ce.x,G.u_win[Ee+1]=ce.y,G.u_win[Ee+2]=Ue*me,G.u_win[Ee+3]=Math.min(1,ce.intensity)*(Ye&&typeof ce.ramp=="number"?ce.ramp:1),_e++}G.u_winN=_e,Ie&&_e===0?j[2]=0:(M.bind(),H.use(),H.set(G),zt(e))}let he=Math.max(0,k0(D.tight,1.4));I.u_w[0]=Q*he*.6,I.u_w[1]=Q*he*.9,I.u_w[2]=Q*oe*cp,g.bind(),C.use(),C.set(I),zt(e),e.activeTexture(e.TEXTURE2),e.bindTexture(e.TEXTURE_2D,null),e.activeTexture(e.TEXTURE1),e.bindTexture(e.TEXTURE_2D,null);let ge=Math.max(0,k0(D.quant,.05));if(V.u_src.tex=g.tex[0],V.u_srcTexel=S,V.u_anchor[0]=Te,V.u_anchor[1]=ye,U.u_addGlow=ge>0&&Y?0:1,y.bind(),F.use(),F.set(U),zt(e),e.activeTexture(e.TEXTURE2),e.bindTexture(e.TEXTURE_2D,null),v.bloomQuantized=!1,ge>0&&Y){let _e=Y[ee],Ie=Y[1-ee],Ue=we-K,Ye=Se-k,X=!(Math.abs(Ue)<=64&&Math.abs(Ye)<=64);_.u_prev.tex=Ie.tex[1],_.u_shift[0]=X?1e4:Ue,_.u_shift[1]=X?0:Ye,_.u_q[0]=ge,_.u_q[1]=Math.min(.45,Math.max(0,k0(D.hyst,.2))),_.u_q[2]=k0(D.half,0)>0?1:0;let ce=v.cls;return _.u_gAux.tex=v.gAux,_.u_dw[0]=ce?Math.min(1,Math.max(0,k0(D.ditherFar,0))):0,_.u_dw[1]=ce?Math.min(1,Math.max(0,k0(D.dither,0))):0,_.u_dw[2]=ce&&j[2]>0?Math.max(0,k0(be.step,0)):0,_.u_dw[3]=T,_.u_gsd=Math.min(1,Math.max(0,k0(be.stepDither,0))),ce&&(_.u_clsAnchor=ce.anchor,_.u_clsZ=ce.z,_.u_clsWorld=ce.world,_.u_clsSky=ce.sky,_.u_clsCount=ce.count),_e.bind(),$.use(),$.set(_),zt(e),K=we,k=Se,ee=1-ee,v.bloomQuantized=!0,e.activeTexture(e.TEXTURE3),e.bindTexture(e.TEXTURE_2D,null),e.activeTexture(e.TEXTURE2),e.bindTexture(e.TEXTURE_2D,null),e.activeTexture(e.TEXTURE1),e.bindTexture(e.TEXTURE_2D,null),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,null),e.bindFramebuffer(e.FRAMEBUFFER,null),_e.tex[0]}return e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,null),e.bindFramebuffer(e.FRAMEBUFFER,null),y.tex[0]},resetHistory(){K=NaN,k=NaN},dispose(){for(let v of[u,d,p,M,g,y])v.dispose();if(Y)for(let v of Y)v.dispose();for(let v of[b,w,E,C,F,$,H])e.deleteProgram(v.program)}}}var $a,np,ap,rp,op,dl,ip,Th,sp,lp,cp,fp,k0,ml=Zt(()=>{V0();Un();Ya();o0();nt();$a=`#version 300 es
precision highp float; precision highp int; precision highp sampler2D;
`,np=$a+`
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
}`,ap=$a+`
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
}`,rp=$a+`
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
}`,op=$a+`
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
}`,dl=6,ip=$a+`#define GLOW_LIGHTS ${dl}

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
}`,Th=`
uniform sampler2D u_glow;    // wide glow, quarter res (world-anchored like the pyramid)
uniform vec4 u_glowP;        // xy = 1 / virtual full-res size, z = gain (0 = off)
uniform vec2 u_glowAnchor;
vec3 glowAt() {
  if (u_glowP.z <= 0.0) return vec3(0.0);
  vec2 uv = (gl_FragCoord.xy + u_glowAnchor) * u_glowP.xy, h = u_glowP.xy * 2.0;
  return 0.25 * u_glowP.z * (textureLod(u_glow, uv + vec2(-h.x, -h.y), 0.0).rgb + textureLod(u_glow, uv + vec2(h.x, -h.y), 0.0).rgb
                           + textureLod(u_glow, uv + vec2(-h.x, h.y), 0.0).rgb + textureLod(u_glow, uv + vec2(h.x, h.y), 0.0).rgb);
}`,sp=$a+`
uniform sampler2D u_src;
uniform vec2 u_srcTexel;
uniform vec2 u_anchor;
uniform float u_addGlow;     // 1: no quantise pass follows \u2014 the smooth glow is added here
${Th}
out vec4 o_color;
void main() {
  vec3 c = textureLod(u_src, (gl_FragCoord.xy + u_anchor) * 0.5 * u_srcTexel, 0.0).rgb;
  if (u_addGlow > 0.5) c += glowAt();
  o_color = vec4(c, 1.0);
}`,lp=$a+`
${Ea}
${ha}
uniform sampler2D u_src;     // smooth glow, BUF size
uniform sampler2D u_prev;    // r = level chosen last frame (0, 1, 2 \u2192 0, 85, 170 / 255)
uniform sampler2D u_gAux;    // r = z byte: which layer the pixel belongs to
uniform ivec2 u_clsAnchor[MAX_CLS];   // per scroll class: dither anchor (the grade pass's)
uniform ivec2 u_shift;       // previous buffer px = this px + shift (camera travel); x > 9000: no history
uniform vec3 u_q;            // x quantum (linear), y hysteresis (share of a level), z = 1: a half level below the first
uniform vec4 u_dw;           // dither width of a level edge (share of a level): x behind the play plane, y on it;
                             // z = step of the smooth glow behind the play plane (linear; 0 = smooth); w = z byte above which a pixel is behind
uniform float u_gsd;         // dither between two steps of the point lights' glow (0 = flat steps, 1 = a full ordered gradient)
${Th}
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
}`,cp=3.5;fp=Object.freeze({}),k0=(e,t)=>typeof e=="number"&&Number.isFinite(e)?e:t});var Gh={};P1(Gh,{AMBIENT_CEILING:()=>Uh,BLOOM_LAND:()=>Ph,BLOOM_LAND_GAIN:()=>jh,DEBUG_VIEW_NAMES:()=>Oh,DEFAULT_HEIGHT:()=>Nh,DEFAULT_WIDTH:()=>Lh,GI_GUARD_DEFAULT:()=>zh,LIGHT_ENV_FIELDS:()=>Wf,LIGHT_PASS_SLOTS:()=>Ih,PAD:()=>Oa,RIM_PLANE:()=>Ti,RIM_SOLID:()=>Ch,captureToDataURL:()=>Bh,createRenderer:()=>yp,createResolvedEnv:()=>Dh,getLightPass:()=>dp,registerLightPass:()=>up,resolveEnv:()=>Ei});function up(e,t){if(!(e in Ri))throw new Error(`registerLightPass: unknown slot "${e}" (${Ih.join(", ")})`);Ri[e]=t}function Dh(){let e=t=>new Float32Array(t);return{camF:new Float64Array(2),camI:new Int32Array(2),time:e(1),skyTop:e(3),skyBottom:e(3),skyGlowColor:e(3),skyGlow:e(3),ambNear:e(3),ambFar:e(3),sunColor:e(3),sun:e(4),gi:e(4),light:e(4),fogNear:e(3),fogFar:e(3),fog:e(4),fog2:e(4),shaft:e(3),gain:e(2),lightGain:.35,grade:e(8),tint:e(3),opts:e(4),palette:null,paletteB:null,dark:0,darkFar:0,darkNow:0,darkT:0,darkEnv:null,farAmbNear:e(3),farAmbFar:e(3),farSun:e(3),frame:e(4),shaftCol:e(4),shaftQ:e(4),far:e(4),far2:e(4),misc:e(4),matK:e(4),warm:e(4),pt:e(4),ptT:e(3),ptV:e(3),ptOpt:e(4),ptN:e(2),ptTint:e(3),ptColor:e(4),ptNear:e(3),ptQ:e(4),spark:e(4),pool:e(4),ptDith:e(4),ptBreath:e(2),glowL:e(2),ptW:e(4),poolQ:e(4),ptArrive:-1,actor:e(4),toe:e(4),area:e(4*La),areaCount:0,areaCol:e(4*La),areaK:e(4*La),areaLv:e(3),rim:e(4),rimCol:e(4),rimK:e(4),rimP:e(4),playExt:Int32Array.of(-Ia,-Ia,Ia,Ia),fogL:e(12),fogLK:e(12),post:e(4),land:e(4),cls:null,skyGlowPar:0,skyGlowParY:0,giFar:e(4),frz:e(4),frzBand:e(4*It),frzOverlay:!1,frzBeam:e(13),frzTex:null,ctx:null,darkMap:{on:!1,cols:0,rows:0,data:null,x:0,y:0,tile:8,mean:1,version:0},darkU:e(4),giSkyL:e(3),ambNear0:e(3),ambFar0:e(3),sunColor0:e(3),skyLv:e(4),skyRamp:e(12),toe2:e(4),ambL:e(12)}}function Ei(e,t,n,a,r){let o=Wt(a,r),s=e.sky||gt,i=s.glow||gt;z0(t.skyTop,s.top,.03,.03,.03),z0(t.skyBottom,s.bottom,.05,.05,.05),z0(t.skyGlowColor,i.color,0,0,0),t.skyGlow[0]=se(i.x,.5),t.skyGlow[1]=se(i.y,.1),t.skyGlow[2]=se(i.radius,.6);let l=e.ambient||gt;z0(t.ambNear,l.near,.3,.3,.3),z0(t.ambFar,l.far,.4,.4,.4);let c=e.sun||gt,f=c.enabled===!1?0:se(c.intensity,e.sun?1:.6);z0(t.sunColor,c.color,1,1,1),t.sunColor[0]*=f,t.sunColor[1]*=f,t.sunColor[2]*=f;let h=.35,u=.94;c.dir&&c.dir.length>=2&&(h=+c.dir[0]||0,u=+c.dir[1]||0);let d=Math.sqrt(h*h+u*u);d<1e-6?(h=0,u=1):(h/=d,u/=d),t.sun[0]=-h,t.sun[1]=-u,t.sun[2]=se(c.wrap,.6),t.sun[3]=Math.min(1,Math.max(0,se(c.face,1)));let p=e.gi||gt;t.gi[0]=se(p.intensity,1),t.gi[1]=se(p.depthFalloff,2),t.gi[2]=se(p.normal,.7),t.gi[3]=se(p.dirSign,1),t.gain[0]=se(p.emissiveGain,1),t.gain[1]=se(p.bgGain,.3)*t.gain[0],t.lightGain=se(p.lightGain,.35);let g=e.grade||gt;t.light[0]=se(e.fgLight,.1),t.light[1]=se(e.emissiveGain,.5),t.light[2]=se(g.bands,0),t.light[3]=se(s.gain,1);let y=e.fog||gt;z0(t.fogNear,y.near,.21,.21,.21),z0(t.fogFar,y.far,.52,.52,.52),t.fog[0]=e.fog?se(y.density,.825):0,t.fog[1]=se(y.start,.46),t.fog[2]=se(y.heightFalloff,0),t.fog[3]=se(y.mist,0),t.fog2[0]=se(y.baseY,NaN),t.fog2[1]=1/Math.max(1,se(y.heightRange,r)),t.fog2[2]=1/Math.max(4,se(y.mistScale,90*o)),t.fog2[3]=ea(e,se(y.mistSpeed,6*o));let M=e.shafts||gt;t.shaft[0]=se(M.zNear,.5),t.shaft[1]=Math.max(se(M.zFar,.95),t.shaft[0]+.01),t.shaft[2]=M.enabled===!1||M.enabled===void 0&&!e.shafts?0:se(M.gain,1),t.frzOverlay=M.overlay==="far";let S=e.bloom||gt;t.grade[0]=se(g.exposure,1),t.grade[1]=se(g.contrast,1),t.grade[2]=se(g.saturation,1),t.grade[3]=Math.min(1,Math.max(0,se(g.dither,.03)));let x=e.dof;if(x&&typeof x=="object"&&x.enabled!==!1){let ne=Math.max(.005,se(x.range,(h0.playMax-h0.playMin)*.5+.02));t.grade[4]=se(x.focus,(h0.playMin+h0.playMax)*.5),t.grade[5]=ne,t.grade[6]=Math.min(1,Math.max(0,se(x.strength,.6))),t.grade[7]=1/ne}else t.grade[4]=0,t.grade[5]=0,t.grade[6]=0,t.grade[7]=0;z0(t.tint,g.tint,1,1,1),t.palette=e.palette??null,t.paletteB=e.paletteB??null,t.opts[0]=Math.min(1,Math.max(0,se(g.shoulder,.6))),t.opts[1]=t.paletteB!==null?Math.min(1,Math.max(0,se(e.paletteMix,0))):0,t.opts[2]=0,t.opts[3]=S.enabled===!1?0:se(S.gain,1),n&&(t.ctx=n,n.cls=t.cls);let m=e.well;if(t.skyGlowPar=0,t.skyGlowParY=0,m&&typeof m.x=="number"){let ne=se(m.parallax,.25);t.cls&&t.cls.far>=0?(t.skyGlow[0]=m.x/a,t.skyGlowPar=ne,typeof m.y=="number"&&(t.skyGlow[1]+=m.y/r,t.skyGlowParY=ne)):(t.skyGlow[0]=(m.x-Math.floor(t.camF[0]*ne))/a,typeof m.y=="number"&&(t.skyGlow[1]=(m.y-Math.floor(t.camF[1]*ne))/r))}let b=t.darkMap,w=!!(b&&b.on&&b.data),E=Math.min(1,Math.max(0,se(e.dark,0)*Math.max(0,se(e.darkGain,1)))),C=w?E*b.mean:E,F=1-C;t.dark=E;let H=E;if(typeof e.darkFar=="number"){let ne=Math.min(1,Math.max(0,e.darkFar*Math.max(0,se(e.darkFarGain,1)))),he=t.time[0],ge=he-t.darkT;t.darkEnv!==e||!(ge>=0)||ge>1?t.darkNow=ne:ge>0&&(t.darkNow+=(ne-t.darkNow)*(1-Math.exp(-ge*Math.max(0,se(e.darkFarRate,3.5)))),Math.abs(ne-t.darkNow)<.002&&(t.darkNow=ne)),t.darkT=he,t.darkEnv=e,H=Math.round(t.darkNow*500)/500}t.darkFar=H;let j=1-H,W=Math.min(1,Math.max(0,se(e.darkAmbient,.6))),G=1-W*C;n&&(n.skyScale=F),t.darkU[0]=E,t.darkU[1]=W,t.darkU[2]=F,t.darkU[3]=w?1:0,z0(t.giSkyL,p.sky,0,0,0),t.giSkyL[0]*=F,t.giSkyL[1]*=F,t.giSkyL[2]*=F;for(let ne=0;ne<3;ne++)t.ambNear0[ne]=t.ambNear[ne],t.ambFar0[ne]=t.ambFar[ne],t.sunColor0[ne]=t.sunColor[ne],t.farAmbNear[ne]=t.ambNear[ne]*j,t.farAmbFar[ne]=t.ambFar[ne]*j,t.farSun[ne]=t.sunColor[ne]*j,t.ambNear[ne]*=G,t.ambFar[ne]*=G,t.sunColor[ne]*=F,t.fogNear[ne]*=j,t.fogFar[ne]*=j;t.shaft[2]*=j,t.light[3]*=j;let $=Math.max(0,se(p.far,xp))*j*t.gi[0];z0(t.giFar,p.sky,0,0,0),t.giFar[0]*=$,t.giFar[1]*=$,t.giFar[2]*=$,t.giFar[3]=t.cls&&t.cls.far>=0?1:0;let te=e.frame&&(e.frame.length>=3?e.frame:e.frame.color);te&&te.length>=3?(z0(t.frame,te,0,0,0),t.frame[3]=Math.min(.5,Math.max(.01,se(e.frame.length>=3?void 0:e.frame.z,t.frameZ0??h0.frameZ)))):t.frame[3]=0;let Y=M.streak||gt,ee=se(M.intensity,.75)*.4;z0(t.shaftCol,M.color,1,1,1),t.shaftCol[0]*=ee,t.shaftCol[1]*=ee,t.shaftCol[2]*=ee,t.shaftCol[3]=Math.min(1,Math.max(0,se(Y.contrast,.26)));let K=c.farWellRange||gt;t.shaftQ[0]=Math.max(0,Math.round(se(M.levels,3))),t.shaftQ[1]=Math.max(.001,se(M.levelTop,.9)),t.shaftQ[2]=se(K[0],.05),t.shaftQ[3]=Math.max(se(K[1],.35),t.shaftQ[2]+.001);let k=!!(e.shafts&&typeof e.shafts=="object"&&e.shafts.enabled!==!1);t.far[0]=k?Math.min(1,Math.max(0,se(c.farWell,0))):0,!k&&se(c.farWell,0)>0&&!Eh&&(Eh=!0,console.warn("[renderer] env.sun.farWell needs env.shafts (the well is the shaft haze): ignored, the far layers take the key everywhere. Light far planes without visible haze: shafts.intensity 0; shade part of a band: sun.farShadow + castKeyShade / paintKeyShade.")),t.far[1]=Math.max(.05,se(e.litClamp,.7)),t.far[2]=Math.max(0,se(y.mistFps,10)),t.far[3]=Math.min(1,Math.max(0,se(y.form,0)));let _=c.farShadow;t.far2[0]=_==null||_===!1?0:1,t.far2[1]=Math.min(1,Math.max(0,typeof _=="number"?_:.15)),t.far2[2]=Math.min(1,Math.max(0,se((e.ambient||gt).form,0))),t.far2[3]=Math.min(1,Math.max(0,se(y.hue,0))),t.misc[0]=Math.max(0,se(M.sky,1)),t.misc[1]=Math.min(.5,Math.max(0,se((e.lights||gt).penumbra,0))),t.misc[2]=Math.min(1,Math.max(0,se(c.farShadowAir,1))),t.misc[3]=Math.min(1,Math.max(0,se(y.keepShade,0)));let T=e.occlusion||gt,L=e.bloom||gt;t.matK[1]=Math.min(1,Math.max(0,se(T.fill,.6))),t.matK[2]=Math.min(1,Math.max(0,se(T.key,.3))),t.matK[3]=L.enabled!==!1?Math.max(.05,se(L.threshold,.95))*.98:0;let V=e.warmCap;if(V&&typeof V=="object"){let ne=V.ratio||gt;t.warm[0]=Math.max(.05,se(V.clamp,.45)),t.warm[1]=Math.min(1,Math.max(.1,se(V.knee,.6))),t.warm[2]=se(ne[0],1.15),t.warm[3]=se(ne[1],1.6)}else t.warm[0]=1,t.warm[1]=1,t.warm[2]=0,t.warm[3]=0;let U=e.lights||gt,I=U.steps||gt;t.pt[0]=U.enabled===!1?0:Math.max(0,se(U.k,3)),t.pt[1]=Math.max(.01,se(U.falloff,.55)),t.pt[2]=Math.max(.1,se(U.cutoff,2)),t.pt[3]=Math.min(16,Math.max(0,Math.round(se(U.budget,0))));for(let ne=0;ne<3;ne++){let he=I[ne];t.ptT[ne]=he?se(he[0],Rh[ne]):Rh[ne],t.ptV[ne]=he?se(he[1],Fh[ne]):Fh[ne]}t.ptOpt[0]=Math.min(1,Math.max(0,se(U.shadowMin,0))),t.ptOpt[1]=Math.max(.5,se(U.soak,28*o)),t.ptOpt[2]=Math.max(.25,se(U.shadow,6*o)),t.ptOpt[3]=Math.max(0,se(U.free,3*o)),t.ptN[0]=se(U.normal,.3),t.ptN[1]=Math.max(1,se(U.stride,2)),z0(t.ptTint,U.tint,1,1,1),U.color&&U.color.length>=3?(z0(t.ptColor,U.color,1,1,1),t.ptColor[3]=1):t.ptColor[3]=0,z0(t.ptNear,U.tintNear,1,1,1);let P=U.spark||gt;if(t.ptQ[0]=Math.round(se(U.levels,0)),t.ptQ[1]=Math.min(.95,Math.max(.05,se(U.fade,.4))),t.ptQ[2]=Math.min(1,Math.max(0,se(P.self,.2))),t.ptQ[3]=0,t.spark[0]=t.pt[0]>0&&P.enabled!==!1?Math.max(0,se(P.k,.5)):0,t.spark[1]=Math.max(.2,se(P.reach,1.5)),t.spark[2]=Math.min(1,Math.max(0,se(P.lit,.12))),t.spark[3]=0,e.actorLight&&e.actorLight.length>=3?(z0(t.actor,e.actorLight,0,0,0),t.actor[3]=1):t.actor[3]=0,e.toe&&e.toe.length>=3){let ne=se(e.toe[3],0);z0(t.toe,e.toe,0,0,0),t.toe[3]=ne>0?1+Math.max(1.5,ne):1}else t.toe[3]=0;let v=U.pool||gt,R=Math.min(1,Math.max(0,(E-.05)/.25));t.pool[0]=t.pt[0]>0&&v.enabled!==!1?Math.max(0,se(v.k,2.2))*(w?R>0?1:0:R*R*(3-2*R)):0,t.pool[1]=Math.max(.2,se(v.reach,1.8)),t.pool[2]=Math.max(0,se(v.min,.2)),t.pool[3]=v.own===!1?0:1,t.ptDith[0]=Math.min(1,Math.max(0,se(U.dither,.02))),t.ptDith[1]=Math.max(0,Math.round(se(P.levels,3))),t.ptDith[2]=Math.min(1,Math.max(0,se(P.dither,.1))),t.ptDith[3]=0;let z=U.glow||gt;t.glowL[0]=t.pt[0]>0?Math.max(0,se(z.k,1)):0,t.glowL[1]=Math.max(.1,se(z.reach,.6)),t.ptW[0]=Math.min(1,Math.max(0,se(U.wobble,.4))),t.ptW[1]=Math.min(1,Math.max(0,se(P.wobble,.35))),t.ptW[2]=Math.min(2,se(v.normal,.55)),t.ptW[3]=1/Math.max(2,se(U.wobbleScale,9*o)),t.poolQ[0]=Math.max(0,Math.round(se(v.levels,0))),t.poolQ[1]=Math.min(1,Math.max(0,se(v.dither,0))),t.poolQ[2]=Math.min(1,Math.max(0,se(v.wobble,t.ptW[0]))),t.poolQ[3]=0,t.ptArrive=se(U.arrive,-1),t.ptBreath[0]=Math.min(.1,Math.max(0,se(U.breath,.02))),t.ptBreath[1]=t.ptBreath[0]>0?6.2831853*Math.floor(t.time[0]*10)/(10*Math.max(.5,br(e,se(U.breathPeriod,4.2)))):0;let D=i.ramp;if(t.skyLv[0]=t.cls&&t.cls.far>=0?Math.min(4,Math.max(0,Math.round(se(i.levels,s.glow?3:0)))):0,t.skyLv[1]=Math.min(1,Math.max(0,se(i.dither,.2))),t.skyLv[2]=Math.max(0,se(i.radiusY,0)),t.skyLv[3]=D&&D.length>=t.skyLv[0]&&t.skyLv[0]>0?1:0,t.skyLv[3]>0)for(let ne=0;ne<4&&ne<D.length;ne++){let he=D[ne]||gt;t.skyRamp[ne*3]=se(he[0],0),t.skyRamp[ne*3+1]=se(he[1],0),t.skyRamp[ne*3+2]=se(he[2],0)}let Q=e.toeAlbedo;t.toe2[0]=Q&&Q.length>=2?Math.min(.9,Math.max(0,se(Q[0],0))):0,t.toe2[1]=Q&&Q.length>=2?1/Math.max(1e-4,se(Q[1],.05)):0,t.toe2[2]=Math.max(0,se(y.emissiveCut,0)),t.toe2[3]=Q?Math.min(0,Math.max(-1,se(Q[2],-1))):-1;for(let ne=0;ne<3;ne++){let he=ne===0?l.bg1:ne===1?l.bg2:l.bg3,ge=ne*4;he&&he.length>=3?(t.ambL[ge]=se(he[0],0)*j,t.ambL[ge+1]=se(he[1],0)*j,t.ambL[ge+2]=se(he[2],0)*j,t.ambL[ge+3]=1):t.ambL[ge+3]=0}let de=e.areaGlow||gt,we=de.enabled===!1?null:e.areas,Se=Math.max(0,se(de.gain,1)),Te=0;if(we&&we.length&&Se>0){let ne=de.color&&de.color.length>=3?de.color:pp,he=se(de.spread,1),ge=Math.min(1,Math.max(0,se(de.wobble,.25)));for(let Ie=0;Ie<we.length&&Te<La;Ie++){let Ue=we[Ie];if(!Ue||typeof Ue.x!="number"||typeof Ue.y!="number")continue;let Ye=typeof Ue.level=="number"?Math.round(Math.min(1,Math.max(0,Ue.level))*8)/8:1;if(!(Ye>0))continue;let X=Te*4,ce=(Ue.shape??de.shape)==="pool";t.area[X]=Ue.x,t.area[X+1]=Ue.y,ce?(t.area[X+2]=Math.max(4,se(Ue.w,80*o)*.5*he),t.area[X+3]=Math.max(4,se(Ue.h,se(Ue.w,80*o))*.5)):(t.area[X+2]=Math.max(4,se(Ue.w,40*o)*.5*he),t.area[X+3]=Math.max(8,se(Ue.h,se(de.height,110*o))));let Ee=Ue.color&&Ue.color.length>=3?Ue.color:ne,me=Se*j*Math.max(0,se(Ue.gain,1))*Ye;t.areaCol[X]=Ee[0],t.areaCol[X+1]=Ee[1],t.areaCol[X+2]=Ee[2],t.areaCol[X]*=me,t.areaCol[X+1]*=me,t.areaCol[X+2]*=me,t.areaCol[X+3]=Math.min(1,Math.max(0,se(Ue.onMaterial,se(de.onMaterial,0)))),t.areaK[X]=ce?1:0,t.areaK[X+1]=Math.min(1,Math.max(0,se(Ue.falloff,se(de.falloff,1)))),t.areaK[X+2]=ce?ge:0,t.areaK[X+3]=o===1?0:1/(9*o),Te++}let _e=de.levels||gt;t.areaLv[0]=se(_e[0],1),t.areaLv[1]=se(_e[1],.55),t.areaLv[2]=se(_e[2],.25)}t.areaCount=Te;let ye=e.rim,oe=ye&&typeof ye=="object"&&ye.enabled!==!1?Math.max(0,se(ye.gain,1)):0;if(oe>0||ye&&(se(ye.emissive,0)>0||se(ye.glow,0)>0)&&ye.enabled!==!1){let ne=h,he=u;ye.dir&&ye.dir.length>=2&&(+ye.dir[0]||+ye.dir[1])&&(ne=+ye.dir[0]||0,he=+ye.dir[1]||0);let ge=Math.max(Math.abs(ne),Math.abs(he),1e-6);t.rim[0]=0-Math.round(ne/ge),t.rim[1]=0-Math.round(he/ge),t.rim[2]=Math.min(4,Math.max(1,Math.round(se(ye.width,1)))),t.rim[3]=ye.fg===!1?0:ye.fg==="all"?2:1;let _e=ye.plane===!0;if(_e){let Ye=Math.hypot(ne,he)||1,X=Math.min(4,Math.max(1,se(ye.width,Ti.width))),ce=Math.round(X*Math.abs(ne)/Ye),Ee=Math.round(X*Math.abs(he)/Ye);t.rimP[0]=ne>0?0-ce:ce,t.rimP[1]=he>0?0-Ee:Ee,t.rimP[2]=Math.min(24,Math.max(1,Math.round(se(ye.minThick,Ti.minThick*o)))),t.rimP[3]=0,t.rim[3]=ye.fg===!0?1:ye.fg==="all"?2:0}else t.rimP[0]=0,t.rimP[1]=0,t.rimP[2]=0,t.rimP[3]=0;let Ie=ye.color&&ye.color.length>=3?ye.color:c.color&&c.color.length>=3?c.color:mp;t.rimCol[0]=Ie[0]*oe*j,t.rimCol[1]=Ie[1]*oe*j,t.rimCol[2]=Ie[2]*oe*j,t.rimCol[3]=1,t.rimK[0]=Math.max(0,se(ye.emissive,0)),t.rimK[1]=Math.max(0,se(ye.glow,0));let Ue=_e||ye.line===!0||ye.line!==!1&&(ye.solid!==void 0||ye.bloom!==void 0);t.rimK[2]=Ue?1+Math.min(1,Math.max(0,se(ye.solid,_e?Ti.solid:Ch))):0,t.rimK[3]=Ue&&ye.bloom!==!0&&S.enabled!==!1?Math.max(.05,se(S.threshold,.95))*.98:0}else t.rimCol[0]=0,t.rimCol[1]=0,t.rimCol[2]=0,t.rimCol[3]=0,t.rimK[0]=0,t.rimK[1]=0,t.rimK[2]=0,t.rimK[3]=0,t.rimP[2]=0;let be=y.layers||gt;for(let ne=0;ne<3;ne++){let he=ne===0?be.bg1:ne===1?be.bg2:be.bg3,ge=ne*4,_e=he&&he.color;_e&&_e.length>=3?(t.fogL[ge]=se(_e[0],0)*j,t.fogL[ge+1]=se(_e[1],0)*j,t.fogL[ge+2]=se(_e[2],0)*j,t.fogL[ge+3]=1):t.fogL[ge+3]=0,he&&typeof he.amount=="number"?(t.fogLK[ge]=2,t.fogLK[ge+1]=Math.min(1,Math.max(0,he.amount))):he&&typeof he.density=="number"?(t.fogLK[ge]=1,t.fogLK[ge+1]=Math.max(0,he.density)):(t.fogLK[ge]=0,t.fogLK[ge+1]=0)}t.post[0]=Math.max(0,se(S.quant,.05)),t.post[1]=Math.min(1,Math.max(0,se(g.ditherFar,0))),t.land[0]=Math.min(1,Math.max(0,se(S.land,Ph))),t.land[1]=Math.max(0,se(S.landGain,jh)),t.land[2]=Math.max(0,se(S.landMax,1.5))}function yp(e,t={}){let n=Math.max(16,Math.round(t.width??Lh)),a=Math.max(16,Math.round(t.height??Nh)),r=n+2*Oa,o=a+2*Oa,s=t.depth,i=s?typeof s.glsl=="string"&&s.Z?s:Vr(s):h0,l=Object.freeze({width:r,height:o,depth:i,viewWidth:n,viewHeight:a,pad:Oa}),c=O=>Number.isInteger(O)?O.toFixed(1):String(O),f=`${i.glsl}#define VIEW_W ${c(n)}
#define VIEW_H ${c(a)}
#define VIEW_HALF vec2(${c(n/2)}, ${c(a/2)})
`,h=t.letterbox??[.027,.031,.039],u=new Float32Array([h[0],h[1],h[2],1]),d=t.autoResize!==!1,p=t.subpixel!==!1,g=!!t.debugGL,y=t.nopasses,M=y===!0||y==="1"||y==="true"||y==="all",S=new Set(Array.isArray(y)?y.map(String):typeof y=="string"&&!M?y.split(",").map(O=>O.trim()):[]),x=O=>!(M||S.has(O)),m,b,w=new yi;w.defaultZ=i.Z.ACTOR;let E=new ho,C=new uo(n,a),F,H,j,W,G,$,te,Y,ee=null,K=t.passes||{},k=O=>({name:O,factory:K[O]===!1||K[O]===null?null:K[O]||Ri[O],pass:null,failed:!1,white:hp[O]}),_={sun:k("sun"),gi:k("gi"),shafts:k("shafts"),bloom:k("bloom")},T=Dh();T.frameZ0=i.frameZ;let L=gt,V=[],U=t.quality??"high",I=new Float64Array(4),P=0,v=1,R=2,z=3,D=!1,Q=!1,de=!1,we=t.profile!==!1,Se=performance.now(),Te=t.scale??0,ye=0,oe=0,be=new Float32Array(2),ne=Math.max(0,Math.min(128,(t.guard??zh)|0)),he=null,ge=new Set,_e,Ie=[],Ue=[],Ye=Math.round((i.playMax+.02)*255),X=new Set,ce={layer:null,zb:0};function Ee(O,B){let re=256,pe=-1;for(let Re=0;Re<Ue.length;Re++){let Le=Ue[Re],lt=Math.floor(O-Le.x),He=Math.floor(B-Le.y);if(lt<0||He<0||lt>=Le.width||He>=Le.height)continue;let xe=(He*Le.width+lt)*4,mt=Le.aux[xe];mt===0||mt>Ye||mt>=re||(re=mt,pe=Le.albedo[xe+3],ce.layer=Le,ce.zb=mt)}return pe}let me=0;function fe(){let O=0,B=0,re=-1;if(Ue.length===0){Ke.lightsInSolid=0;return}for(let pe=0;pe<ht;pe++){let Re=Ge[pe];!(Re.intensity>0)||!(Re.radius>0)||Ee(Re.x,Re.y)<128||(O++,re<0&&(re=pe),B=Math.imul(B^pe+1,16777619),B=Math.imul(B^Math.round(Re.x),16777619),B=Math.imul(B^Math.round(Re.y),16777619))}Ke.lightsInSolid=O,O>0&&B!==me&&X.size<64&&ve(re),me=B}function ve(O){let B=[],re=0;for(let pe=O;pe<ht;pe++){let Re=Ge[pe];if(!(Re.intensity>0)||!(Re.radius>0))continue;let Le=Ee(Re.x,Re.y);if(Le<128)continue;let lt=Re.name||`${Re.kind}@${Math.round(Re.x)},${Math.round(Re.y)}`;X.has(lt)||(X.add(lt),re++,B.length<4&&B.push(`${Re.name?`"${Re.name}"`:`#${pe}`} (${["plain","point","spark","glow"][Re.kind]||"plain"} at ${Math.round(Re.x)},${Math.round(Re.y)}: layer "${ce.layer.name}", occ ${Le}, z ${(ce.zb/255).toFixed(2)})`))}re!==0&&console.warn(`[renderer] ${re} light(s) sit INSIDE a play-plane occluder: ${B.join(", ")}${re>B.length?`, +${re-B.length} more`:""}. Blocked in every direction, such a light shows a hard star-shaped core and leaves the wall round it dark. Back walls, panels and fixtures behind the actors take occ 0 \u2014 brush({ z: Z.WALL, occ: 0 }) before painting them (a parallax-1 layer starts at occ 255) \u2014 or move the light out of the solid (stats.lightsInSolid counts them).`)}let Ae=!1;function ze(){if(Ae||!L.palette)return;let O=L.lights,B=L.grade;if(!(O&&O.dither>Qn.lights||B&&B.dither>Qn.grade))return;Ae=!0;let re=Js(L);re&&console.warn(`[renderer] ${re}`)}let Ce=!1;function J(){let O=L.ambient?L.ambient.ceiling:void 0,B=typeof O=="number"&&O>0?O:Uh,re=0;for(let Le=0;Le<ht;Le++){let lt=Ge[Le];if(!(lt.intensity>0)||!(lt.radius>0))continue;let He=xo(lt.color)*lt.intensity;He>re&&(re=He)}let pe=xo(T.ambNear),Re=xo(T.sunColor)+re;if(!(Re>1e-4)||!(pe>B*Re*1.02)){Ke.ambientCeiling=0;return}Ke.ambientCeiling=Math.round(pe/Re*100)/100,!(Ce||!O)&&(Ce=!0,console.warn(`[renderer] ambient ceiling: env.ambient.near (luma ${pe.toFixed(3)}) is ${Math.round(100*pe/Re)} % of the key (sun + the strongest light, luma ${Re.toFixed(3)}); past ${Math.round(B*100)} % the lit and the shaded side sit under one stop apart and the scene reads flat. Lower ambient.near (0.05\u20130.3 of the key) or raise the key; shade keeps its form through ambient.form and the toe, not through more fill (stats.ambientCeiling).`))}let Ne=1,ie=1,q=new Float64Array(4),qe=new Uint32Array(q.buffer),et=-1,Je=-1,$e=!1,Xe=!1,ot=new Uint8Array(4),ft=t.shaftMarch===!0,st=!0,vt=null,xt=-1,Vt=!1,_t=8,ut=!1,Ht=null,_0=t.skyMap!==!1,Yt=-1,S0="",$0=NaN,Ut=0,Ct=0,y0=!1,Lt=!1,De=new Int32Array(10),kt=new Int32Array(5),Z=0,ke=new Int32Array(4),Oe=Cn,Be=sf({tier:()=>U,apply:(O,B)=>Ga(O,B)}),Ge=[],rt=[],at=[],ht=0,Pe={gAlbedo:null,gAux:null,gMat:null,matOn:!1,matTab:null,sun:null,gi:null,giDir:null,shafts:null,giRange:0},Dt=null,tt=-1;function c0(O){if(Dt===O&&tt===ii()||(Dt=O,tt=ii(),!Kc()))return;let B=O&&O.grade||gt,re=[];se(B.saturation,1)!==1&&re.push(`grade.saturation ${B.saturation} shifts it (set 1, or paint the tone you want after the desaturation)`),se(B.shoulder,.6)<.999&&se(B.exposure,1)>1.5&&re.push(`grade.exposure ${B.exposure} pushes it into the shoulder`),b.floatTargets||re.push("no float render targets: bloom may still land on it"),O&&O.palette&&se(B.dither,.03)>.2&&re.push("a wide grade.dither does not touch it, but a tone that is not a palette entry snaps to the nearest one"),re.length&&console.warn(`[renderer] an unlit material's fixed tone is not exact under this env: ${re.join("; ")}.`)}let Nt,Ve,Fe={gl:null,caps:null,width:r,height:o,viewWidth:n,viewHeight:a,pad:Oa,gAlbedo:null,gAux:null,scene:null,env:gt,time:0,dt:0,frame:0,camera:{x:0,y:0},cameraF:{x:0,y:0},quality:U,timer:null,lights:at,sunTex:null,giTex:null,shaftsTex:null,fieldStatic:!1,sceneStatic:!1,sceneEmpty:!1,giFull:!1,guard:0,sceneWide:null,gAlbedoWide:null,skyMap:null},Mt={gbuffer:0,extract:0,sun:0,gi:0,shafts:0,composite:0,fx:0,bloom:0,lut:0,ui:0,present:0,total:0},Ke={frame:0,drawCalls:0,instances:0,batchInstances:0,fxInstances:0,uiInstances:0,lights:0,submitMs:Mt,passMs:Mt,gpuMs:null,giSkipped:"none",calibration:null,glErrors:0,contextLost:!1,scale:1,lutBuildMs:0,lightFreezes:0,lightFreezeCams:0,lightFreezeMs:0,restoreMs:[0,0],skyMap:{bakes:0,partial:0,views:0,done:0,ready:!1,tier:"",bytes:0},autoTier:"",gpuBytes:0,passesOff:[],points:0,pointCandidates:0,lightBudget:null,lightsInSolid:0,ambientCeiling:0,key:{sun:0,shadows:0,cast:0,cookie:0,drift:0,shafts:0,rim:0,farShadow:0,cloud:0,cookieFar:0}};function n0(){let O=Ke.key,B=L.sun||gt,re=B.cookie||gt,pe=B.cast||gt,Re=L.shafts,Le=B.enabled!==!1&&xo(T.sunColor)>1e-4;O.sun=Le?Math.round(xo(T.sunColor)*1e3)/1e3:0,O.shadows=Le&&se(B.shadowLength,90)>0?Math.min(1,Math.max(0,se(B.shadowStrength,1))):0,O.cast=Le&&pe.enabled!==!1&&se(pe.dist,160)>0?1:0,O.cookie=Le?Math.min(1,Math.max(0,se(re.contrast,0))):0,O.drift=O.cookie>0?Math.abs(ea(L,se(re.speed,0))):0,O.cloud=O.cookie>0&&re.kind==="cloud"?1:0,O.cookieFar=O.cookie>0?Math.min(1,Math.max(0,se(re.far,0))):0,O.shafts=Re&&typeof Re=="object"&&Re.enabled!==!1?Math.max(0,se(Re.intensity,.75)):0,O.rim=T.rimCol[3]>.5?T.rimP[2]>.5?3:T.rimK[2]>.5?2:1:0,O.farShadow=T.far2[0]}let v0=new Set,I0=new Set;function H0(O,B=!1){if(O.pass=null,O.failed=!1,!(!B&&!x(O.name)||!O.factory)){try{if(O.pass=O.factory(m,b,l),!O.pass||typeof O.pass.render!="function")throw new Error("factory did not return a pass");typeof O.pass.setQuality=="function"&&O.pass.setQuality(U)}catch(re){O.pass=null,O.failed=!0,console.warn(`[renderer] ${O.name} pass could not be created \u2014 using a neutral texture.`,re)}Ze()}}function u0(){Ke.passesOff.length=0;for(let O of["sun","gi","shafts","bloom"])(!_[O].pass||_[O].failed||ge.has(O))&&Ke.passesOff.push(O)}function M0(){let O=_.gi.pass;O&&!_.gi.failed&&typeof O.resetHistory=="function"&&O.resetHistory();let B=_.bloom.pass;B&&!_.bloom.failed&&typeof B.resetHistory=="function"&&B.resetHistory(),et=-1,Je=-1}function i0(){m.bindFramebuffer(m.FRAMEBUFFER,null),m.readPixels(0,0,1,1,m.RGBA,m.UNSIGNED_BYTE,ot)}function J0(O){p0._frame(),p0._frame(),i0();let B=performance.now();for(let pe=0;pe<O;pe++)p0._frame();i0();let re=performance.now();return i0(),(re-B-(performance.now()-re))/O}function U0(O){U=O,Fe.quality=O;for(let pe of["sun","gi","shafts","bloom"]){let Re=_[pe];if(Re.pass&&!Re.failed&&typeof Re.pass.setQuality=="function")try{Re.pass.setQuality(O)}catch(Le){console.warn(`[renderer] ${pe}.setQuality failed`,Le)}}let B=_.gi.pass;!(O!=="low"&&B&&!_.gi.failed&&(typeof B.wantsGuard!="function"||B.wantsGuard(O)))&&!Q&&F&&(F.freeWide(),he&&(he.dispose(),he=null)),et=-1,Je=-1,ut=!1}function Ga(O,B){if(U0(O),Ke.autoTier=O,typeof p0.onAutoQuality=="function")try{p0.onAutoQuality(O,B)}catch(re){console.warn("[renderer] onAutoQuality threw",re)}}function Aa(){!Be.on||$e||Be.frame(performance.now())}function ir(O){Be.on&&Be.hold(O,performance.now())}function K0(){Be.on&&Be.newScene(performance.now())}function rn(){if(Vt)return!0;if(Qe!==-1&&L===vt&&ie===xt&&(Ke.frame&15)!==0)return!1;vt=L,xt=ie;let O=Tt();return O===Qe?!1:(Qe=O,!0)}function Ot(){let O=we?performance.now():0,B=N1(_t)===!0;if(Vt=B,!B){let re=_.shafts.pass;if(re&&!_.shafts.failed&&typeof re.freezeRelease=="function")try{re.freezeRelease()}catch{}}we&&(Ke.lightFreezeMs=performance.now()-O),ir(8),ut=!1}let wt=96,At=1,A=24,N=96;function ae(){let O=null;for(let B=0;B<V.length;B++){let re=V[B],pe=re&&re.parallax;re&&(!pe||pe[0]===1&&pe[1]===1)&&(!O||re.name==="play")&&(O=re)}return O&&(O.width|0)>0&&(O.height|0)>0?O:null}function le(){let O=L.gi||gt;return Math.round((se(O.skyBelow,1)*7.9+se(O.solidDepth,4)*.61+se(O.sceneScale,1)*2.11+ne*.0131)*1e3)|0}function ue(O,B,re,pe){let Re=De[2],Le=De[3],lt=0,He=0,xe=Re,mt=Le;re>0&&pe>0&&(lt=Math.max(0,Math.floor(O)),He=Math.max(0,Math.floor(B)),xe=Math.min(Re,Math.ceil(O+re)),mt=Math.min(Le,Math.ceil(B+pe))),kt[4]&&(lt=Math.min(lt,kt[0]),He=Math.min(He,kt[1]),xe=Math.max(xe,kt[2]),mt=Math.max(mt,kt[3])),kt[0]=lt,kt[1]=He,kt[2]=xe,kt[3]=mt,kt[4]=1,Z=Ke.frame}function Me(O,B=!1){let re=_.gi.pass,pe=Ht,Re=_0&&!!pe&&pe.ok&&!!re&&!_.gi.failed&&!ge.has("gi")&&typeof re.bakeSky=="function";if(!Re||U==="low"||F.pending>0){if(!Re&&pe&&(pe.map||pe.building))pe.cancel(),pe.release(),Yt=-1,Ct=0,Ut=0,y0=!1;else if(pe&&pe.building&&U==="low"&&(pe.cancel(),Yt=-1,Ut=Ct,y0=!1,Lt=!1,re&&typeof re.bakeSky=="function"))try{re.bakeSky(null)}catch{}Fe.skyMap=null,Ke.skyMap.ready=!1;return}let Le=pe,lt=(L.gi||gt).sky;if(!Le.building&&!(lt&&(lt[0]>0||lt[1]>0||lt[2]>0))){Fe.skyMap=null,Ke.skyMap.ready=!1;return}if(Yt!==ie||Ct>0&&Ut>=Ct&&($0!==le()||Oe.indexOf(U)>Oe.indexOf(S0))){let He=Yt!==ie;Yt=ie,kt[4]=0;let xe=ae();if(Le.cancel(),Ct=0,Ut=0,y0=!1,Lt=!1,!xe||!Le.begin(xe.x|0,xe.y|0,xe.width|0,xe.height|0,null,!He))Le.release();else{let mt=xe.width|0,Rt=xe.height|0,m0=Math.max(0,mt-n),St=Math.max(0,Rt-a),w0=m0>0?Math.ceil(m0/(n-wt))+1:1,pt=St>0?Math.ceil(St/(a-wt))+1:1;De[0]=xe.x|0,De[1]=xe.y|0,De[2]=mt,De[3]=Rt,De[4]=w0,De[5]=pt,De[6]=w0>1?Math.max(1,Math.round(n-m0/(w0-1))):1,De[7]=pt>1?Math.max(1,Math.round(a-St/(pt-1))):1,Ct=w0*pt,y0=He,S0=U,$0=le(),Ke.skyMap.bakes++,Ke.skyMap.views=Ct,Ke.skyMap.tier=U}}else kt[4]&&Ct>0&&Ut>=Ct&&(O||Ke.frame-Z>=A)&&(kt[4]=0,Le.begin(De[0],De[1],De[2],De[3],null,!0)&&(Ut=0,Lt=!1,S0=U,Ke.skyMap.partial++));if(Ut<Ct&&Le.building&&(O||!B)){let He=De[4],xe=De[5],mt=Math.max(0,De[2]-n),Rt=Math.max(0,De[3]-a),m0=typeof re.wantsGuard!="function"||re.wantsGuard(U)?ne:0,St=T.camF[0],w0=T.camF[1],pt=T.camI[0],C0=T.camI[1],f0=T.gain[0],r0=T.gain[1];T.gain[0]=0,T.gain[1]=0;let R0=O?Ct:At,pn=!0;try{for(;Ut<Ct&&R0>0;){let jr=Ut%He,As=Ut/He|0,mn=De[0]+(He>1?Math.round(jr*mt/(He-1)):0),aa=De[1]+(xe>1?Math.round(As*Rt/(xe-1)):0);if(Ut++,Lt){let xn=mn-De[0],yn=aa-De[1];if(xn>=ke[0]+ke[2]||xn+n<=ke[0]||yn>=ke[1]+ke[3]||yn+a<=ke[1])continue}if(R0--,T.camF[0]=mn,T.camF[1]=aa,T.camI[0]=mn,T.camI[1]=aa,F.render(T,null),m0>0){F.renderWide(T,null,m0);let xn=F.wideTarget;(!he||he.target.width!==r+2*m0)&&(he&&he.dispose(),he=bi(m,b,{width:r+2*m0,height:o+2*m0})),he.render(xn.tex[0],xn.tex[1],T,rt,0,m0),H.copyFrom(he.target,m0),Fe.sceneWide=he.texture,Fe.gAlbedoWide=xn.tex[0],Fe.guard=m0}else H.render(F.albedo,F.aux,T,rt,0),Fe.sceneWide=null,Fe.gAlbedoWide=null,Fe.guard=0;Fe.gAlbedo=F.albedo,Fe.gAux=F.aux,Fe.scene=H.texture,Fe.env=L,Fe.camera.x=mn,Fe.camera.y=aa,Fe.cameraF.x=mn,Fe.cameraF.y=aa,Fe.quality=U;let X0=re.bakeSky(Fe);if(!X0){pn=!1;break}Le.add(X0.tex,X0.dir,mn,aa,De[6],De[7]),Ke.skyMap.done=Ut}}catch(jr){pn=!1,console.warn("[renderer] sky map bake failed \u2014 the GI pass traces the sky per frame.",jr)}if(T.gain[0]=f0,T.gain[1]=r0,T.camF[0]=St,T.camF[1]=w0,T.camI[0]=pt,T.camI[1]=C0,Fe.camera.x=pt,Fe.camera.y=C0,Fe.cameraF.x=St,Fe.cameraF.y=w0,Ze(),!pn)Le.cancel(),y0&&Le.release(),Ut=Ct,y0=!1,Lt=!1,_0=!1;else if(Ut>=Ct){Le.finish(),y0=!1,Lt=!1;try{re.bakeSky(null)}catch{}}et=-1,Je=-1,ir(4),ut=!1}Fe.skyMap=Le.map,Ke.skyMap.ready=!!Fe.skyMap,Ke.skyMap.bytes=Le.bytes}function We(){let O=Oc(e);m=O.gl,b=O.caps,Fe.gl=m,Fe.caps=b,Pc(m,f),te=Qt(m,{width:1,height:1,data:new Uint8Array([255,255,255,255])}),Y=Qt(m,{width:1,height:1,data:new Uint8Array([0,0,0,255])}),F=xf(m,b,l),H=bi(m,b,l),he=null,Ht=null;try{Ht=kh(m,b,l,{pad:Oa})}catch(re){console.warn("[renderer] sky map unavailable \u2014 the GI pass traces the sky per frame.",re)}Yt=-1,Ct=0,Ut=0,y0=!1,Lt=!1,kt[4]=0,Fe.skyMap=null,j=Af(m,b,l),W=Hf(m,b,l),G=qf(m,{width:n,height:a},l),$=null,w.init(m),E.init(m,l),C.init(m),H0(_.sun),H0(_.gi),H0(_.shafts),H0(_.bloom),u0(),ee=t.gpuTiming&&b.timerExt?jc(m,b):null,Ke.gpuMs=ee?ee.results:null;let B=typeof p0.onContextRestored=="function";F.setLayers(V,B?{..._e||gt,restore:!0}:_e),T.cls=F.classes,Qe=-1,ie++,T.frz[2]=0,T.frzTex=null,Ne++,et=-1,Je=-1,Pe.gAlbedo=F.albedo,Pe.gAux=F.aux,Pe.gMat=F.mat,Pe.sun=te,Pe.gi=Y,Pe.giDir=null,Pe.shafts=Y,Nt=Y,Ve=j.texture,de=!1,Ze()}function Ze(){m.disable(m.BLEND),m.disable(m.DEPTH_TEST),m.disable(m.SCISSOR_TEST),m.disable(m.CULL_FACE),m.disable(m.STENCIL_TEST),m.depthMask(!1),m.colorMask(!0,!0,!0,!0),m.bindVertexArray(null),m.activeTexture(m.TEXTURE0)}let Qe=-1,$t=96,a0=1,d0=1,ka=[.45,.95],Pt=new Float64Array(1),on=new Uint32Array(Pt.buffer),je=(O,B)=>(Pt[0]=typeof B=="number"?B:B===!1?-1:B==null?-2:1,Math.imul(Math.imul(O^on[0],16777619)^on[1],16777619));function Tt(){let O=L.shafts||gt,B=O.source||L.sky&&L.sky.glow||gt,re=O.streak||gt,pe=L.well||gt,Re=O.sources&&O.sources[0]||gt,Le=O.dir||L.sun&&L.sun.dir||gt,lt=O.origin||gt,He=O.color||gt,xe=2166136261^ie;xe=je(xe,O.enabled),xe=je(xe,O.intensity),xe=je(xe,O.decay),xe=je(xe,O.density),xe=je(xe,O.zNear),xe=je(xe,O.zFar),xe=je(xe,O.zFrame),xe=je(xe,O.occlusion),xe=je(xe,O.midOcclusion),xe=je(xe,O.softness),xe=je(xe,O.sourceDepth),xe=je(xe,O.farGain),xe=je(xe,O.glowWeight),xe=je(xe,O.skyLum),xe=je(xe,O.noise),xe=je(xe,O.mode==="radial"?1:0),xe=je(xe,B.x),xe=je(xe,B.y),xe=je(xe,B.radius),xe=je(xe,B.radiusY),xe=je(xe,B.power),xe=je(xe,Re.worldX),xe=je(xe,Re.x),xe=je(xe,Re.y),xe=je(xe,Re.radius),xe=je(xe,Re.radiusY),xe=je(xe,Re.weight),xe=je(xe,pe.x),xe=je(xe,pe.y),xe=je(xe,pe.parallax),xe=je(xe,Re.worldY),xe=je(xe,Le[0]),xe=je(xe,Le[1]),xe=je(xe,lt[0]),xe=je(xe,lt[1]),xe=je(xe,He[0]),xe=je(xe,He[1]),xe=je(xe,He[2]),xe=je(xe,re.scale),xe=je(xe,re.count),xe=je(xe,re.contrast),xe=je(xe,O.peak),xe=je(xe,O.peakNear),xe=je(xe,(O.peakRange||gt)[0]),xe=je(xe,(O.peakRange||gt)[1]);let mt=O.sources&&O.sources[1]||gt;return xe=je(xe,mt.worldX),xe=je(xe,mt.worldY),xe=je(xe,mt.x),xe=je(xe,mt.y),xe=je(xe,mt.radius),xe=je(xe,mt.radiusY),xe=je(xe,mt.weight),xe>>>0}let Kt=null,Ln=!1,Q0=-1,s0=-1,jt=-1,A0=0,W0=-1,An=(O,B)=>{let re=[];for(let pe=0;pe<O;pe+=B)re.push(pe);return re.push(O),re},sr=(O,B)=>Math.round(O*B)>>1;function N1(O){let B=F.classes,re=_.shafts,pe=re.pass,Re=A0>0&&W0===ie;if(A0>0&&A0--,Ln||(jt=ie),Kt&&(Kt.epoch!==ie||Kt.pass!==pe)&&(Kt=null,Qe=Tt(),vt=L,xt=ie),!pe||re.failed||ge.has("shafts")||B.far<0||!pe.canFreeze||!(B.farPar[0]>0)||!(B.farPar[1]>0)){Kt=null,Q0=ie,T.frz[2]=0,T.frzTex=null,T.frzBand.fill(0);return}let Le=Kt;if(!Le){let X0=B.farPar[0],xn=B.farPar[1],yn=pe.outWidth,D0=pe.outHeight,ra=Math.max(1,Math.round(2/X0)),oa=Math.max(1,Math.round(2/xn)),qo=Math.floor(B.camRange[0]/ra),$o=Math.floor(B.camRange[1]/oa),bc=qo>0&&$o>0,U1=Math.max(1,Math.ceil((qo+1)/(bc?16:$t))),C1=Math.max(1,Math.ceil(($o+1)/(bc?10:$t))),_c=[];for(let cr=0;cr<B.count;cr++)(cr===B.world||B.kind[cr]===1&&B.z[cr]>i.bgStart-.02)&&_c.push(cr);Le={epoch:ie,pass:pe,ow:yn,oh:D0,bx:ra,by:oa,lx:An(qo,U1),ly:An($o,C1),ids:_c,camX1:qo*ra,camY1:$o*oa,ys:[],at:0,slices:0,tier:U},s0!==ie&&(T.frz[2]=0,T.frzTex=null,T.frzBand.fill(0))}let{ow:lt,oh:He,bx:xe,by:mt,lx:Rt,ly:m0,ids:St,camX1:w0,camY1:pt}=Le,C0=Rt.length*m0.length,r0=!(O>0)||Ln||Xe||$e||!Re?C0:Math.min(C0,Le.at+(O|0)),R0=T.camF[0],pn=T.camF[1],jr=T.camI[0],As=T.camI[1],mn=!0,aa=!1;try{for(Kt||(Le.ys=pe.freezeBegin(St.map(X0=>({w:lt+sr(w0,B.px[X0]),h:He+sr(pt,B.py[X0])}))),Kt=Le);Le.at<r0&&mn;Le.at++){let X0=Le.at%Rt.length,xn=Le.at/Rt.length|0,yn=Rt[X0]*xe,D0=m0[xn]*mt;if(T.camF[0]=yn,T.camF[1]=D0,T.camI[0]=yn,T.camI[1]=D0,F.render(T,null),Fe.gAlbedo=F.albedo,Fe.gAux=F.aux,Fe.env=L,Fe.time=0,Fe.dt=0,Fe.camera.x=yn,Fe.camera.y=D0,Fe.cameraF.x=yn,Fe.cameraF.y=D0,Fe.quality=Le.tier,!(pe.render(Fe)instanceof WebGLTexture)){mn=!1;break}for(let oa=0;oa<St.length;oa++)pe.freezeAdd(oa,sr(yn,B.px[St[oa]]),sr(D0,B.py[St[oa]]));Le.at===0&&Fe.shaftBeam&&T.frzBeam.set(Fe.shaftBeam)}if(Le.slices++,mn&&Le.at>=C0){let X0=L.shafts||gt,xn=[];for(let D0=0;D0<St.length;D0++)xn.push(St[D0]===B.far?se(X0.peak,a0):se(X0.peakNear,d0));let yn=X0.peakRange||gt;pe.freezeEnd(xn,se(yn[0],ka[0]),se(yn[1],ka[1])),T.frzBand.fill(0);for(let D0=0;D0<St.length;D0++){let ra=St[D0]*4;T.frzBand[ra]=Le.ys[D0],T.frzBand[ra+1]=lt+sr(w0,B.px[St[D0]]),T.frzBand[ra+2]=He+sr(pt,B.py[St[D0]]),T.frzBand[ra+3]=1}aa=!0}}catch(X0){mn=!1,console.warn("[renderer] light freeze failed \u2014 the shafts pass runs per frame.",X0)}if(T.camF[0]=R0,T.camF[1]=pn,T.camI[0]=jr,T.camI[1]=As,Fe.quality=U,Ze(),mn&&!aa)return!0;if(Kt=null,Q0=ie,!mn||!pe.frozenTexture){T.frz[2]=0,T.frzTex=null,T.frzBand.fill(0);return}T.frzTex=pe.frozenTexture,T.frz[0]=1/pe.frozenWidth,T.frz[1]=1/pe.frozenHeight,T.frz[2]=1,s0=ie,Ke.lightFreezes++,Ke.lightFreezeCams=C0}let is=-1,Sa=null,Ko=null,Ha=0,Wo=0,Xo=0,Vo=0,hc=-1,ss=0,Yo=!1,ls="",uc=12,Ir=64,kn=new Int32Array(uc*4),Zn=0,en=new Int32Array(Ir*4),lr=new Int32Array(Ir*4),Ur=new Int32Array(Ir*4),Ta=new Float32Array(Ir*4),cs=0;function dc(){Cr=cs;for(let O=0;O<Cr;O++){let B=O*4,re=Math.floor(Ta[B]-Xo),pe=Math.floor(Ta[B+1]-Vo);en[B]=re,en[B+1]=pe,en[B+2]=Math.ceil(Ta[B]+Ta[B+2]-Xo)-re,en[B+3]=Math.ceil(Ta[B+1]+Ta[B+3]-Vo)-pe}}let Cr=0,fs=0;function z1(O,B,re,pe,Re){if(ss++,O!==ls||Zn<0)return;if(Zn>=uc){Zn=-1;return}let Le=Zn*4;kn[Le]=B|0,kn[Le+1]=re|0,kn[Le+2]=pe|0,kn[Le+3]=Re|0,Zn++}function pc(O,B,re,pe,Re){let Le=Sa,lt=O.albedo,He=O.aux,xe=Math.max(0,B),mt=Math.max(0,re),Rt=Math.min(Ha,B+pe),m0=Math.min(Wo,re+Re);for(let St=mt;St<m0;St++)for(let w0=xe,pt=(St*Ha+xe)*4,C0=(St*Ha+xe)*2;w0<Rt;w0++,pt+=4,C0+=2)Le[C0]=He[pt],Le[C0+1]=lt[pt+3]}function mc(O){let B=Sa;for(let re=0;re<Cr;re++){let pe=re*4,Re=Math.max(0,en[pe]),Le=Math.max(0,en[pe+1]),lt=Math.min(Ha,en[pe]+en[pe+2]),He=Math.min(Wo,en[pe+1]+en[pe+3]);for(let xe=Le;xe<He;xe++)for(let mt=Re,Rt=(xe*Ha+Re)*2;mt<lt;mt++,Rt+=2)B[Rt]=O,B[Rt+1]=255}lr.set(en),fs=Cr}function O1(){let O=_.sun,B=O.pass;if(!B||O.failed||typeof B.setCasterMap!="function")return;let re=ae(),pe=re&&re.albedo&&re.aux?re:null,Re=pe?pe.width|0:0,Le=pe?pe.height|0:0,lt=Ne-hc,He=ss,xe=Yo;if(hc=Ne,ss=0,Yo=!1,!pe||!(Re>0&&Le>0)||pe.albedo.length<Re*Le*4||pe.aux.length<Re*Le*4){B.setCasterMap(null),Ko=null,Zn=0,ls="",fs=0;return}let mt=Re*Le,Rt=typeof B.objZByte=="number"?B.objZByte:108,m0=Ko===pe.albedo&&Ha===Re&&Wo===Le&&!!Sa&&Zn>=0&&lt===He&&typeof B.updateCasterMap=="function"&&B.hasCasterMap;try{if(m0){let St=Sa;for(let pt=0;pt<Zn;pt++)pc(pe,kn[pt*4],kn[pt*4+1],kn[pt*4+2],kn[pt*4+3]);let w0=xe?fs:0;for(let pt=0;pt<w0;pt++)pc(pe,lr[pt*4],lr[pt*4+1],lr[pt*4+2],lr[pt*4+3]);Ur.set(lr),xe&&dc(),mc(Rt);for(let pt=0;pt<Zn;pt++)B.updateCasterMap(St,Re,kn[pt*4],kn[pt*4+1],kn[pt*4+2],kn[pt*4+3]);for(let pt=0;pt<w0;pt++)B.updateCasterMap(St,Re,Ur[pt*4],Ur[pt*4+1],Ur[pt*4+2],Ur[pt*4+3]);if(xe)for(let pt=0;pt<Cr;pt++)B.updateCasterMap(St,Re,en[pt*4],en[pt*4+1],en[pt*4+2],en[pt*4+3])}else{(!Sa||Sa.length<mt*2)&&(Sa=new Uint8Array(mt*2)),Ha=Re,Wo=Le,Xo=pe.x||0,Vo=pe.y||0,Ko=pe.albedo,ls=pe.name||"";let St=pe.albedo,w0=pe.aux,pt=Sa;for(let C0=0,f0=0,r0=0;C0<mt;C0++,f0+=4,r0+=2)pt[r0]=w0[f0],pt[r0+1]=St[f0+3];dc(),mc(Rt),B.setCasterMap(pt,Re,Le,Xo,Vo)}}catch(St){console.warn("[renderer] world-space shadow mask failed \u2014 the sun pass marches the screen.",St);try{B.setCasterMap(null)}catch{}Ko=null}Zn=0,Ze()}let hs=["gbuffer","extract","sun","gi","shafts","composite","fx","bloom","lut","ui","present"],us=0,ds=1,ps=2,ms=3,xs=4,ys=5,Ms=6,ws=7,gs=8,bs=9,_s=10,Sn=new Float64Array(hs.length),Dr=!1,vs=16;function Nn(O){ee&&ee.begin(hs[O]),Dr&&(I[R]=performance.now())}function zn(O){if(Dr&&(Sn[O]=performance.now()-I[R]),ee&&ee.end(),g){let B=m.getError();B!==m.NO_ERROR&&B!==m.CONTEXT_LOST_WEBGL&&(Ke.glErrors++,v0.has(O)||(v0.add(O),console.error(`[renderer] GL error 0x${B.toString(16)} after pass "${hs[O]}"`)))}}function Zo(O,B){let re=O.white?te:Y;if(!O.pass||O.failed||ge.has(O.name))return re;let pe=re;try{let Re=B?O.pass.render(Fe,B):O.pass.render(Fe);if(!(Re instanceof WebGLTexture))throw new Error("render() did not return a WebGLTexture");pe=Re}catch(Re){O.failed=!0,u0(),console.warn(`[renderer] ${O.name} pass failed \u2014 disabled, using a neutral texture.`,Re)}return Ze(),pe}let Pr=null;if(d&&typeof ResizeObserver<"u"){Pr=new ResizeObserver(O=>{let B=O[O.length-1],re=B.devicePixelContentBoxSize;if(re&&re[0])ye=re[0].inlineSize,oe=re[0].blockSize;else{let pe=window.devicePixelRatio||1,Re=B.contentBoxSize&&B.contentBoxSize[0];ye=Math.round((Re?Re.inlineSize:B.contentRect.width)*pe),oe=Math.round((Re?Re.blockSize:B.contentRect.height)*pe)}});try{Pr.observe(e,{box:"device-pixel-content-box"})}catch{Pr.observe(e)}}function I1(){if(!d)return;let O=ye,B=oe;if(!(O>0&&B>0)){let re=typeof window<"u"&&window.devicePixelRatio||1;O=Math.round((e.clientWidth||0)*re),B=Math.round((e.clientHeight||0)*re)}O>0&&B>0&&(e.width!==O||e.height!==B)&&(e.width=O,e.height=B)}let xc=O=>{O.preventDefault(),Q=!0,Ke.contextLost=!0,D=!1},yc=()=>{try{let O=performance.now();We(),Q=!1,Ke.contextLost=!1;let B=performance.now();typeof p0.onContextRestored=="function"&&p0.onContextRestored(),Ke.restoreMs[0]=B-O,Ke.restoreMs[1]=performance.now()-B}catch(O){console.error("[renderer] could not rebuild GL resources after context restore",O)}};e.addEventListener("webglcontextlost",xc),e.addEventListener("webglcontextrestored",yc);function Mc(O,B){let re=F.classes;switch(O){case"final":return W.render(Ve,Nt,Pe.gAux,T,re,!0,B,Pe.gAlbedo);case"prelut":return W.render(Ve,Nt,Pe.gAux,T,re,!1,B,Pe.gAlbedo);case"albedo":case"depth":case"normal":case"emissive":case"occluder":return W.renderDebug(O,Pe.gAlbedo,Pe.gAux,Pe.gAlbedo,re,1,B);case"scene":return W.renderDebug("scene",Pe.gAlbedo,Pe.gAux,H.texture,re,1,B);case"sun":return W.renderDebug("sun",Pe.gAlbedo,Pe.gAux,Pe.sun,re,1,B);case"shadow":return W.renderDebug("shadow",Pe.gAlbedo,Pe.gAux,Pe.sun,re,1,B);case"material":case"occlusion":return W.renderDebug(O,Pe.gAlbedo,Pe.gAux,Pe.gMat,re,1,B);case"gi":return W.renderDebug("gi",Pe.gAlbedo,Pe.gAux,Pe.gi,re,2,B);case"shafts":return W.renderDebug("shafts",Pe.gAlbedo,Pe.gAux,Pe.shafts,re,2,B);case"bloom":return W.renderDebug("linear",Pe.gAlbedo,Pe.gAux,Nt,re,1,B);case"hdr":return W.renderDebug("linear",Pe.gAlbedo,Pe.gAux,Ve,re,1,B);case"fog":case"light":case"lightstops":case"haze":{let pe=j.render(Pe,T,O==="fog"?lo.fog:O==="haze"?lo.haze:lo.light,j.scratch);return O==="light"?W.renderDebug("lightHatch",Pe.gAlbedo,Pe.gAux,pe,re,.5,B):O==="lightstops"?W.renderDebug("lightStops",Pe.gAlbedo,Pe.gAux,pe,re,1,B):W.renderDebug("linear",Pe.gAlbedo,Pe.gAux,pe,re,O==="haze"?2:1,B)}default:return I0.has(O)||(I0.add(O),console.warn(`[renderer] unknown debugView "${O}" \u2014 showing final`)),W.render(Ve,Nt,Pe.gAux,T,re,!0,B,Pe.gAlbedo)}}let wc=O=>O==="final"||O==="prelut"||!Oh.includes(O),gc=null,p0={canvas:e,get gl(){return m},get caps(){return b},width:n,height:a,bufWidth:r,bufHeight:o,depth:i,batch:w,fx:E,ui:C,debugView:"final",stats:Ke,ctx:Fe,camera:{x:0,y:0},time:0,get quality(){return U},get layout(){return G.layout},setEnvironment(O){L=O||gt},get environment(){return L},frameLights(){let O=["pool","point","spark","glow"],B=[];for(let re=0;re<ht;re++){let pe=Ge[re];B.push({name:pe.name,x:pe.x,y:pe.y,radius:pe.radius,kind:O[pe.kind]||"pool",intensity:pe.intensity,color:[pe.color[0],pe.color[1],pe.color[2]]})}return B},setLayers(O,B){V=O||[],_e=B,Ue.length=0,X.clear(),me=0,Ce=!1;let re=T.playExt;re[0]=re[1]=Ia,re[2]=re[3]=-Ia;for(let Le of V){let lt=Le&&Le.parallax,He=Le?Le.width|0:0,xe=Le?Le.height|0:0;if(!Le||lt&&(lt[0]!==1||lt[1]!==1)||He<=0||xe<=0)continue;let mt=Le.x|0,Rt=Le.y|0;mt<re[0]&&(re[0]=mt),Rt<re[1]&&(re[1]=Rt),mt+He-1>re[2]&&(re[2]=mt+He-1),Rt+xe-1>re[3]&&(re[3]=Rt+xe-1)}re[2]<re[0]&&(re[0]=re[1]=-Ia,re[2]=re[3]=Ia);for(let Le of V)!Le||!Le.aux||!Le.albedo||!Le.parallax||Le.parallax[0]!==1||Le.parallax[1]!==1||B&&B.keep&&B.keep.indexOf(Le.name)<0||Ue.push(Le);let pe=B&&B.keep?B.keep:null,Re=V.length!==Ie.length;for(let Le=0;Le<V.length&&!Re;Le++){let lt=V[Le],He=Ie[Le];(!lt||lt!==He&&lt.albedo!==He)&&(Re=!0)}Ie.length=0;for(let Le=0;Le<V.length;Le++){let lt=V[Le];Ie.push(lt?!pe||pe.indexOf(lt.name)>=0?lt.albedo:lt:null)}Q||F.setLayers(V,B),Ne++,Re&&(ie++,T.darkEnv=null),Re?(M0(),K0()):ue(0,0,0,0),ut=!1},get layersPending(){return Q?0:F.pending},get layerStats(){return F.stats},updateLayerRect(O,B,re,pe,Re){if(Q)return!1;z1(O,B,re,pe,Re);let Le=ae();return Le&&Le.name===O&&ue(B,re,pe,Re),Ne++,F.updateLayerRect(O,B,re,pe,Re)},setScreenShake(O,B){be[0]=+O||0,be[1]=+B||0},setZoom(O,B,re){G.setZoom(O,B,re)},get zoom(){return G.zoom},setDarkMap(O,B,re,pe){let Re=T.darkMap;if(O|=0,B|=0,!re||!(O>0&&B>0)||re.length<O*B)return p0.clearDarkMap(),!1;let Le=O*B,lt=0;for(let He=0;He<Le;He++)lt+=re[He];return Re.cols=O,Re.rows=B,Re.data=re,Re.x=pe?se(pe.x,0):0,Re.y=pe?se(pe.y,0):0,Re.tile=pe?Math.max(1,se(pe.tile,8)):8,Re.mean=lt/(255*Le),Re.on=!0,Re.version++,ut=!1,!0},clearDarkMap(){let O=T.darkMap;!O.on&&!O.data||(O.on=!1,O.data=null,O.mean=1,O.version++,ut=!1)},get darkMap(){return T.darkMap.on?T.darkMap:null},setCasterRects(O,B){let re=O?Math.max(0,Math.min(Ir,Math.min(B===void 0?1/0:B|0,O.length/4|0))):0,pe=re===cs;for(let Re=0;Re<re*4&&pe;Re++)Ta[Re]!==Math.fround(+O[Re])&&(pe=!1);if(pe)return re;for(let Re=0;Re<re*4;Re++)Ta[Re]=+O[Re];return cs=re,Yo=!0,ut=!1,re},onContextRestored:null,begin(O,B){T.camF[0]=+O.x||0,T.camF[1]=+O.y||0,T.camI[0]=Math.floor(T.camF[0]),T.camI[1]=Math.floor(T.camF[1]),I[v]=I[P],I[P]=B!==void 0?B:(performance.now()-Se)/1e3,T.time[0]=I[P],p0.camera.x=T.camF[0],p0.camera.y=T.camF[1],p0.time=I[P],Fe.camera.x=T.camI[0],Fe.camera.y=T.camI[1],Fe.cameraF.x=T.camF[0],Fe.cameraF.y=T.camF[1],Fe.time=I[P],Fe.dt=I[P]-I[v],w.clear().resetStyle(),E.clear().resetStyle(),C.clear(),ht=0,D=!0},addLight(O){if(ht>=gi)return;let B=Ge[ht];B||(B=Ge[ht]={x:0,y:0,color:new Float32Array(3),intensity:1,radius:64,kind:0,soft:!1,aspect:1,gi:1,important:!1,name:""},rt[ht]={x:0,y:0,color:B.color,intensity:1,radius:64,kind:0,soft:!1,aspect:1,gi:1,important:!1,name:""}),B.important=!!O.important,B.name=typeof O.name=="string"?O.name:"",B.x=O.x,B.y=O.y,B.intensity=se(O.intensity,1),B.radius=se(O.radius,64*Wt(n,a)),B.soft=!!O.soft,B.aspect=Math.min(8,Math.max(.125,se(O.aspect,1))),B.gi=Math.min(4,Math.max(0,se(O.gi,1)));let re=O.kind;B.kind=re==="point"||re===1?1:re==="spark"||re===2?2:re==="glow"||re===3?3:0,z0(B.color,O.color,1,1,1),ht++},end(){if(!D||Q||m.isContextLost()){D=!1;return}D=!1,ut=!1,p0._frame(),Aa()},_frame(){Dr=we&&(vs<=1||Ke.frame%vs===0),Dr&&(I[z]=performance.now());let O=T.camI[0],B=T.camI[1];I1(),Ei(L,T,Fe,n,a),Ze();let re=0,pe=!1;F.pending===0?(rn()&&(Ot(),pe=!0),is!==Ne&&(pe=!0),(is!==Ne||Yo)&&(is=Ne,O1())):(T.frz[2]=0,Qe=-1),Me(Xe||$e,pe),Nn(us),re+=F.render(T,w),zn(us);for(let f0=0;f0<ht;f0++){let r0=Ge[f0],R0=rt[f0];R0.x=r0.x-O+Oa,R0.y=r0.y-B+Oa,R0.intensity=r0.intensity,R0.radius=r0.radius,R0.kind=r0.kind,R0.soft=r0.soft,R0.aspect=r0.aspect,R0.gi=r0.gi,R0.important=r0.important,R0.name=r0.name}for(fe(),J(),ze(),n0(),at.length>ht&&(at.length=ht);at.length<ht;)at.push(rt[at.length]);Nn(ds);let Re=!!_.gi.pass&&!_.gi.failed&&!ge.has("gi"),Le=Re&&U!=="low"&&(typeof _.gi.pass.wantsGuard!="function"||_.gi.pass.wantsGuard(U))?ne:0,lt=0;if(Le>0){re+=F.renderWide(T,w,Le);let f0=F.wideTarget;(!he||he.target.width!==r+2*Le)&&(he&&he.dispose(),he=bi(m,b,{width:r+2*Le,height:o+2*Le})),re+=he.render(f0.tex[0],f0.tex[1],T,rt,ht,Le),H.copyFrom(he.target,Le),lt=he.lightsDrawn,Fe.sceneWide=he.texture,Fe.gAlbedoWide=f0.tex[0],Fe.guard=Le}else{let f0=U==="low"&&Re&&typeof _.gi.pass.lowPool=="function"&&_.gi.pass.lowPool();re+=H.render(Pe.gAlbedo,Pe.gAux,T,rt,f0?0:ht),lt=f0?ht:H.lightsDrawn,Fe.sceneWide=null,Fe.gAlbedoWide=null,Fe.guard=0}zn(ds);let He=2166136261,xe=2166136261;He=Math.imul(He^O,16777619),He=Math.imul(He^B,16777619),He=Math.imul(He^Ne,16777619),He=Math.imul(He^Le,16777619),He=Math.imul(He^F.scrollHash(T.camF),16777619),He=Math.imul(He^w.hash(),16777619),q[0]=T.gain[0],q[1]=T.gain[1],q[2]=T.lightGain,q[3]=ht;for(let f0=0;f0<8;f0++)He=Math.imul(He^qe[f0],16777619);for(let f0=0;f0<ht;f0++){let r0=rt[f0];q[0]=r0.x,q[1]=r0.y,q[2]=r0.radius,q[3]=r0.intensity>0?1:0;for(let pn=0;pn<8;pn++)He=Math.imul(He^qe[pn],16777619);let R0=r0.intensity*(r0.gi??1)*(r0.soft?-1:1);q[0]=r0.color[0]*R0,q[1]=r0.color[1]*R0,q[2]=r0.color[2]*R0;for(let pn=0;pn<6;pn++)xe=Math.imul(xe^qe[pn],16777619)}He&=1073741823,xe&=1073741823,Fe.fieldStatic=!$e&&He===et,Fe.sceneStatic=Fe.fieldStatic&&xe===Je,et=He,Je=xe,Fe.sceneEmpty=!$e&&lt===0&&!w.hasEmissive&&!F.emissiveInView(T.camF,Le),Fe.giFull=Xe,Fe.gAlbedo=Pe.gAlbedo,Fe.gAux=Pe.gAux,Fe.scene=H.texture,Fe.env=L,Fe.time=I[P],Fe.dt=I[P]-I[v],Fe.frame=Ke.frame,Fe.camera.x=O,Fe.camera.y=B,Fe.cameraF.x=T.camF[0],Fe.cameraF.y=T.camF[1],Fe.quality=U,Nn(ps),Pe.sun=Zo(_.sun),zn(ps),Fe.sunTex=Pe.sun,Nn(ms),Pe.gi=Zo(_.gi),zn(ms),Fe.giTex=Pe.gi;let mt=_.gi.pass&&!_.gi.failed?_.gi.pass.directionTex:null;Pe.giDir=mt instanceof WebGLTexture?mt:null;let Rt=_.gi.pass&&!_.gi.failed&&Pe.gi!==Y?_.gi.pass.encoding:null;Pe.giRange=Rt&&Rt.type==="sqrt"?Rt.range|0:0,Nn(xs);let m0=T.frz[2]>.5&&!!T.frzTex&&!ge.has("shafts"),St=_.shafts.pass,w0=ft||F.classes.far<0||!St||!St.canFreeze;Pe.shafts=m0?T.frzTex:w0?Zo(_.shafts):Y,Pe.frozen=m0,zn(xs),Fe.shaftsTex=Pe.shafts,Nn(ys),Pe.matOn=F.hasMat||ii()>1,Pe.matOn&&c0(L),Ve=j.render(Pe,T),re++,zn(ys),Nn(Ms),Pe.dark=j.dark,Pe.matTab=Pe.matOn?j.materials:null,E.flush(j.target,Pe,T)>0&&re++,zn(Ms),Nn(ws),Nt=U==="low"&&!st?Y:Zo(_.bloom,Ve),zn(ws),Nn(gs);let pt=Mc(p0.debugView,W.target);re++,zn(gs),Nn(bs),C.flush()>0&&re++,zn(bs),Nn(_s),G.render(pt,wc(p0.debugView)?C.target.tex[0]:null,F.classes,m.drawingBufferWidth,m.drawingBufferHeight,Te,u,p,be),re++,zn(_s);let C0=_.gi.pass;Ke.giSkipped=C0&&!_.gi.failed&&!ge.has("gi")&&C0.debug?C0.debug.stats.skipped:"none",ee&&ee.poll(),de=!0,Ke.frame++,Ke.drawCalls=re,Ke.batchInstances=w.lastCount,Ke.fxInstances=E.lastCount,Ke.uiInstances=C.lastCount,Ke.instances=w.lastCount+E.lastCount+C.lastCount,Ke.lights=ht,Ke.points=j.pointStats.used,Ke.pointCandidates=j.pointStats.candidates,Ke.lightBudget=j.pointStats,Ke.gpuBytes=Cc(m),Ke.scale=G.layout.scale,Dr&&(Mt.gbuffer=Sn[us],Mt.extract=Sn[ds],Mt.sun=Sn[ps],Mt.gi=Sn[ms],Mt.shafts=Sn[xs],Mt.composite=Sn[ys],Mt.fx=Sn[Ms],Mt.bloom=Sn[ws],Mt.lut=Sn[gs],Mt.ui=Sn[bs],Mt.present=Sn[_s],Mt.total=performance.now()-I[z])},capture(O){let B=new Uint8Array(n*a*4);if(Q||!de)return{width:n,height:a,data:B};let re=O??p0.debugView;Ze();let pe=re===p0.debugView?W.texture:Mc(re,W.scratch);return $||($=yt(m,{width:n,height:a,attachments:[{}]})),G.compose(pe,wc(re)?C.target.tex[0]:null,F.classes,$),m.readPixels(0,0,n,a,m.RGBA,m.UNSIGNED_BYTE,B),m.bindFramebuffer(m.FRAMEBUFFER,null),{width:n,height:a,data:B}},captureDataURL(O,B=1){return p0.captureSettle&&!ut&&!Q&&de&&!m.isContextLost()&&p0.settle(),Bh(p0.capture(O),B,gc||(gc=document.createElement("canvas")))},setQuality(O){Be.set(!1),U0(O)},setAutoQuality(O){if(!O){Be.set(!1);return}Be.set(O,performance.now());let B=Oe.indexOf(U);b&&b.software&&B>Be.floorIndex?Ga(Oe[Be.floorIndex],"software"):B<Be.floorIndex?U0(Oe[Be.floorIndex]):B>Be.ceilIndex&&U0(Oe[Be.ceilIndex]),Ke.autoTier=U},get autoQuality(){return Be.on?Be.info(U):null},noteHidden(){Be.hidden()},onAutoQuality:null,captureSettle:!0,get shaftMarch(){return ft},set shaftMarch(O){ft=!!O,Qe=-1},get lowBloom(){return st},set lowBloom(O){st=!!O},get skyPending(){return y0&&Ut<Ct},finishSky(){return Q||!F||m.isContextLost()||F.pending>0?!1:(Ei(L,T,Fe,n,a),Me(!0),!!Fe.skyMap)},get skyMapEnabled(){return _0},set skyMapEnabled(O){_0=!!O,Yt=-1,et=-1,Je=-1,ut=!1},get scrollClasses(){return Q||!F?[]:F.scrollClasses()},get lightPending(){return A0=3,W0=ie,Vt||!Q&&!!F&&(F.pending>0||Q0!==ie)},finishLight(){if(Q||!F||m.isContextLost()||F.pending>0||jt!==ie)return!1;if(Ei(L,T,Fe,n,a),Ze(),Vt||rn()){Ln=!0;try{Ot()}finally{Ln=!1}Ze()}return!Vt},get freezeQuality(){return U},setPassEnabled(O,B){let re=_[O];if(!re)return!1;let pe=!!re.pass&&!re.failed&&!ge.has(O);return B?(ge.delete(O),!re.pass&&!re.failed&&!Q&&H0(re,!0)):ge.add(O),(!!re.pass&&!re.failed&&!ge.has(O))===pe||(et=-1,Je=-1,ut=!1,O==="shafts"&&(Qe=-1,T.frz[2]=0),O==="gi"&&(Yt=-1),u0()),!0},passEnabled(O){let B=_[O];return!!B&&!!B.pass&&!B.failed&&!ge.has(O)},passObject(O){let B=_[O];return B&&B.pass&&!B.failed?B.pass:null},bench(O){let B=Math.max(2,(O&&O.frames||40)&-2),re=Math.max(1,O&&O.rounds||3),pe=["gi","sun","shafts","bloom"],Re={frames:B,rounds:re,quality:U,guard:ne,total:0,base:0,gi:0,sun:0,shafts:0,bloom:0};if(Q||m.isContextLost())return Re;let Le=pe.map(mt=>ge.has(mt)),lt=()=>{pe.forEach((mt,Rt)=>{Le[Rt]?ge.add(mt):ge.delete(mt)})},He=new Float64Array(pe.length+2).fill(1/0);$e=!0;try{for(let mt=0;mt<re;mt++){lt(),He[0]=Math.min(He[0],J0(B));for(let Rt=0;Rt<pe.length;Rt++)lt(),ge.add(pe[Rt]),He[1+Rt]=Math.min(He[1+Rt],J0(B));for(let Rt of pe)ge.add(Rt);He[pe.length+1]=Math.min(He[pe.length+1],J0(B))}}finally{lt(),$e=!1,et=-1,Je=-1}let xe=mt=>Math.round(mt*1e3)/1e3;return Re.total=xe(He[0]),Re.base=xe(He[pe.length+1]),Re.gi=xe(He[0]-He[1]),Re.sun=xe(He[0]-He[2]),Re.shafts=xe(He[0]-He[3]),Re.bloom=xe(He[0]-He[4]),Re},async calibrate(O){let B=O&&O.budgetMs||8,re=Math.max(2,(O&&O.frames||24)&-2),pe=O&&O.gapMs!=null?Math.max(0,+O.gapMs||0):60,Re=O&&O.tiers||["high","med","low"],Le=U,lt={budgetMs:B,pick:Le};if(Q||m.isContextLost()||!Re.length)return Le;let He=Re[Re.length-1],xe=!!(b&&b.software)&&!(O&&O.measure===!0);xe&&(lt.software=!0),$e=!0;try{for(let Rt of xe?[]:Re){U0(Rt),p0._frame(),i0();let m0=performance.now();p0._frame(),i0();let St=performance.now()-m0;if(St<B*6&&(St=J0(4)),St<B*4){St=1/0;for(let w0=0;w0<3&&(St=Math.min(St,J0(re)),!(St<B*.6||Q||m.isContextLost()));w0++)$e=!1,await new Promise(pt=>setTimeout(pt,pe)),$e=!0}if(lt[Rt]=Math.round(St*100)/100,St<B){He=Rt;break}if(Q||m.isContextLost())break}}finally{$e=!1,et=-1,Je=-1}lt.pick=He,Ke.calibration=lt;let mt=!(O&&O.apply===!1);return U0(mt?He:Le),mt&&O&&O.auto?p0.setAutoQuality({floor:Re[Re.length-1],ceil:Re[0]}):mt&&Be.set(!1),He},settle(O=8,B=!0){if(Q||m.isContextLost())return 0;B&&M0(),Xe=!0;try{for(let re=0;re<O;re++)p0._frame()}finally{Xe=!1}return ut=O>=8&&B,O},setGuardBand(O){ne=Math.max(0,Math.min(128,O|0)),ne===0&&!Q&&(F.freeWide(),he&&(he.dispose(),he=null)),et=-1,Je=-1},get guardBand(){return ne},setProfile(O,B){we=!!O,B!==void 0&&(vs=Math.max(1,B|0))},setScale(O){Te=O>0?O:0},preloadPalette(O,B){let re=()=>{if(Q)return;let pe=W.resolve(O);pe&&(Ke.lutBuildMs=pe.buildMs)};if(B&&B.async)return nf(O,B).then(re);re()},clientToView(O,B){let re=e.getBoundingClientRect(),pe=G.layout,Re=re.width>0?e.width/re.width:1,Le=re.height>0?e.height/re.height:1;return{x:((O-re.left)*Re-pe.x)/pe.scale,y:((B-re.top)*Le-pe.y)/pe.scale}},get contextLost(){return Q},dispose(){if(e.removeEventListener("webglcontextlost",xc),e.removeEventListener("webglcontextrestored",yc),Pr&&Pr.disconnect(),!Q){for(let O of["sun","gi","shafts","bloom"]){let B=_[O];if(B.pass&&typeof B.pass.dispose=="function")try{B.pass.dispose()}catch{}}w.dispose(),E.dispose(),C.dispose(),F.dispose(),H.dispose(),j.dispose(),W.dispose(),G.dispose(),he&&he.dispose(),Ht&&(Ht.dispose(),Ht=null),ee&&typeof ee.dispose=="function"&&ee.dispose(),$&&$.dispose(),m.deleteTexture(te),m.deleteTexture(Y)}}};return We(),p0}function Bh(e,t=1,n){let a=n||document.createElement("canvas"),r=Math.max(1,Math.round(t));if(a.width=e.width,a.height=e.height,a.getContext("2d").putImageData(new ImageData(new Uint8ClampedArray(e.data.buffer,e.data.byteOffset,e.data.length),e.width,e.height),0,0),r===1)return a.toDataURL("image/png");let s=document.createElement("canvas");s.width=e.width*r,s.height=e.height*r;let i=s.getContext("2d");return i.imageSmoothingEnabled=!1,i.drawImage(a,0,0,s.width,s.height),s.toDataURL("image/png")}var Oa,Ia,Lh,Nh,zh,Oh,Ih,Ri,hp,dp,se,z0,gt,Uh,pp,mp,Ch,Ti,xo,Eh,Rh,Fh,xp,Ph,jh,xl=Zt(()=>{V0();Y0();gr();Bs();o0();Ya();ca();bf();Ws();Gs();Zs();Kf();Na();nt();el();$f();sl();fl();Sh();ul();ml();Na();Oa=1,Ia=1<<29,Lh=640,Nh=360,zh=48,Oh=Object.freeze(["final","prelut","albedo","depth","normal","emissive","occluder","scene","sun","gi","shafts","fog","light","lightstops","hdr","bloom","haze","material","occlusion","shadow"]),Ih=Object.freeze(["sun","gi","shafts","bloom"]),Ri={sun:il,gi:ki,shafts:hl,bloom:pl},hp={sun:!0,gi:!1,shafts:!1,bloom:!1};dp=e=>Ri[e]??null,se=(e,t)=>typeof e=="number"&&e===e?e:t,z0=(e,t,n,a,r)=>{t&&t.length>=3?(e[0]=t[0],e[1]=t[1],e[2]=t[2]):(e[0]=n,e[1]=a,e[2]=r)},gt=Object.freeze({}),Uh=.5,pp=Object.freeze([.2,.2,.2]),mp=Object.freeze([1,1,1]),Ch=.5,Ti=Object.freeze({width:2,minThick:10,solid:.3}),xo=e=>.2126*e[0]+.7152*e[1]+.0722*e[2],Eh=!1;Rh=[.635,.32,.15],Fh=[1.1,.42,.15],xp=.55,Ph=.85,jh=4});var ia={version:1,size:[270,560],scene:[270,560],start:[.78,.9],seed:1,tones:"local",source:{kind:"brief"},palette:{colors:[528166,1515322,2502735,3687009,4937331,269118,1520218,2902648,4678800,6454953,7563333,11707772,16115384,16775373,16775376,3935006,5906997,8010318,9852777,11695493,6115653,9536373,13154472,16773601,16774887,2036269,3417413,4864606,6377844,7891595,9775,1457994,3037798,5076353,7115421,4861709,7426349,10122830,12689016,15386788,1510955,2760769,4010840,5326956,6708865,2180448,4681615,7314624,10537966,13827071,6320248,10334393,14677247,15269119,15400191,2627849,4206365,5916210,7561036,9206375,197909,659234,1317424,2106939,2896711,7677440,11095808,14711327,16755811,16769181],ramps:{r1:[528166,1515322,2502735,3687009,4937331],r2:[269118,1520218,2902648,4678800,6454953],r3:[7563333,11707772,16115384,16775373,16775376],r4:[3935006,5906997,8010318,9852777,11695493],r5:[6115653,9536373,13154472,16773601,16774887],r6:[2036269,3417413,4864606,6377844,7891595],r7:[9775,1457994,3037798,5076353,7115421],r8:[4861709,7426349,10122830,12689016,15386788],r9:[1510955,2760769,4010840,5326956,6708865],r10:[2180448,4681615,7314624,10537966,13827071],r11:[6320248,10334393,14677247,15269119,15400191],r12:[2627849,4206365,5916210,7561036,9206375],r13:[197909,659234,1317424,2106939,2896711],r14:[7677440,11095808,14711327,16755811,16769181]}},planes:[{name:"fore",depth:-1,value:[14,30]},{name:"play",depth:0,value:[33,100]},{name:"mid",depth:.5,value:[27,67]},{name:"far",depth:1,value:[30,100]},{name:"sky",depth:1,value:[24,40]}],shapes:[{id:"night-wall",plane:"sky",role:"mass",shape:{box:[0,0,1,.8]},form:{kind:"flat"},material:{ramp:"r1",body:2,pattern:{cell:.07,kind:"panels"},cast:"none"},tone:2502735},{id:"window-glass",plane:"far",role:"mass",shape:{box:[.695,.05,.26,.25]},form:{kind:"flat"},material:{ramp:"r2",body:2,emis:16,cast:"none"},tone:2902648},{id:"moon",plane:"far",role:"accent",shape:{box:[.83,.075,.085,.048],kind:"ellipse"},form:{kind:"flat"},material:{ramp:"r3",body:2,emis:60,cast:"none"},tone:16115384},{id:"curtain-l",plane:"mid",role:"accent",shape:{box:[.675,.04,.045,.28],edge:{kind:"scallop",amp:.02,cell:.04}},form:{kind:"relief"},material:{ramp:"r4",body:2,pattern:{kind:"weave",cell:.03},cast:"none"},tone:8010318},{id:"curtain-r",plane:"mid",role:"accent",shape:{box:[.94,.04,.045,.28],edge:{kind:"scallop",amp:.02,cell:.04}},form:{kind:"relief"},material:{ramp:"r4",body:2,pattern:{kind:"weave",cell:.03},cast:"none"},tone:8010318},{id:"wall-clock",plane:"far",role:"accent",shape:{box:[.63,.06,.055,.032],kind:"ellipse"},form:{kind:"flat"},material:{ramp:"r5",body:2,cast:"none"},tone:13154472},{id:"far-cabinet",plane:"far",role:"mass",shape:{box:[.63,.345,.36,.085]},form:{kind:"relief"},material:{ramp:"r6",body:2,pattern:{kind:"panels",cell:.03},cast:"none"},tone:4864606},{id:"backsplash",plane:"mid",role:"mass",shape:{box:[.615,.435,.385,.165]},form:{kind:"flat"},material:{ramp:"r7",body:2,pattern:{cell:.035,kind:"courses"},cast:"none"},tone:3037798},{id:"counter-top",plane:"mid",role:"mass",shape:{box:[.6,.6,.4,.045]},form:{kind:"relief"},material:{ramp:"r8",body:2,pattern:{kind:"boards",cell:.03},cast:"none"},tone:10122830},{id:"counter-body",plane:"mid",role:"mass",shape:{box:[.625,.645,.375,.195]},form:{kind:"relief"},material:{ramp:"r9",body:2,pattern:{kind:"panels",cell:.03},cast:"none"},tone:4010840},{id:"fridge-frame",plane:"play",role:"mass",shape:{box:[.075,.125,.53,.715]},form:{kind:"relief"},material:{ramp:"r10",body:2,pattern:{kind:"panels",cell:.03},cast:"form"},tone:7314624},{id:"fridge-inside",plane:"play",role:"mass",shape:{box:[.105,.152,.465,.66]},form:{kind:"flat"},material:{ramp:"r11",body:2,pattern:{kind:"panels",cell:.03},emis:28,cast:"none"},tone:14677247},{id:"rug",plane:"play",role:"accent",shape:{box:[.2,.875,.6,.09]},form:{kind:"plane",pitch:58,horizon:.8},material:{ramp:"r4",body:2,pattern:{kind:"weave",cell:.03},cast:"none"},tone:8010318},{id:"floor",plane:"play",role:"mass",shape:{box:[0,.84,1,.16]},form:{kind:"plane",pitch:58,horizon:.84},material:{ramp:"r12",body:2,pattern:{cell:.055,kind:"courses"},light:{reflect:.45,gloss:.7},cast:"slab"},tone:5916210},{id:"fore-left",plane:"fore",role:"mass",shape:{box:[0,0,.05,1],edge:{kind:"scallop",amp:.03,cell:.05}},form:{kind:"relief"},material:{ramp:"r13",body:2,cast:"form"},tone:1317424},{id:"fore-right",plane:"fore",role:"mass",shape:{box:[.95,0,.05,1],edge:{kind:"scallop",amp:.03,cell:.05}},form:{kind:"relief"},material:{ramp:"r13",body:2,cast:"form"},tone:1317424},{id:"hero",plane:"play",role:"mass",shape:{box:[.68,.74,.2,.16]},form:{kind:"flat"},material:{ramp:"r14",body:2,cast:"none"},tone:14711327,figure:!0},{id:"fore-top",plane:"fore",role:"mass",shape:{box:[0,0,1,.03]},form:{kind:"relief"},material:{ramp:"r13",body:2,cast:"form"},tone:1317424}],light:{key:{azimuth:250,elevation:35,behind:!1,color:9419007,intensity:.55},fill:{near:.48,far:.5},haze:{color:1845064,from:.1,to:.6},lamps:[{plane:"play",color:12577535,radius:.85,x:.32,y:.46}],mirrors:[{axis:"y",line:.84,plane:"play"}]},motion:[],regions:[{name:"fridge-light-pool",box:[.05,.45,.55,.5],shape:"fridge-inside"},{name:"floor-cold-spill",box:[.1,.79,.6,.2],shape:"floor"},{name:"window-moon",box:[.68,.04,.3,.28],shape:"window-glass"}]};var qn=.016666666666666666,B1=5;function vc(e){let t=e.step??qn,n=t*1e3,a=e.maxSteps??B1,r=e.update,o=e.render??(()=>{}),s=e.frozenUpdate??null,i=e.now??(()=>globalThis.performance.now()),l=globalThis,c=e.raf??(typeof l.requestAnimationFrame=="function"?x=>l.requestAnimationFrame(x):x=>setTimeout(()=>x(i()),16)),f=e.caf??(typeof l.cancelAnimationFrame=="function"?x=>l.cancelAnimationFrame(x):x=>clearTimeout(x)),h=0,u=0,d=!1,p=-1,g=null;function y(){if(S.tick++,S.hitstopLeft>0){S.hitstopLeft--,s&&s(t);return}r(t),S.frame++,S.time=S.frame*t,u>0&&--u===0&&(S.timeScale=1)}function M(x){if(!S.running)return;g=c(M);let m=p<0?n:x-p;p=x,S.advance(m)}let S={running:!1,paused:!1,frame:0,tick:0,time:0,alpha:0,timeScale:1,hitstopLeft:0,stats:{stepsLastFrame:0,droppedMs:0,frames:0},start(){S.running||(S.running=!0,p=-1,g=c(M))},stop(){S.running=!1,g!==null&&f(g),g=null},pause(x=!0){S.paused=x,x||(h=0)},resume(){S.pause(!1)},step(x=1){for(let m=0;m<x;m++)y();h=0,S.alpha=0,o(0)},hitstop(x){x>S.hitstopLeft&&(S.hitstopLeft=x|0)},slowMo(x,m){S.timeScale=x>0?x:1,u=Math.max(0,m|0),u===0&&(S.timeScale=1)},resetAccumulator(){h=0,p=-1,d=!0},advance(x){let m=0;if(!S.paused){let b=x<0?0:x>250?250:x;for(Math.abs(b-n)<1.5?b=n:Math.abs(b-n*.5)<1?b=n*.5:Math.abs(b-n*2)<2&&(b=n*2),h+=b*S.timeScale,d=!1;h>=n-1e-6&&m<a;){if(y(),m++,d){h=0;break}h-=n}d=!1,h<0&&(h=0),h>=n&&(S.stats.droppedMs+=h-h%n,h%=n),S.alpha=h/n}return S.stats.stepsLastFrame=m,S.stats.frames++,o(S.paused?0:S.alpha),m}};return S}nt();function Tn(e){let t=e>>>0,n=()=>{t=t+1831565813>>>0;let a=t;return a=Math.imul(a^a>>>15,a|1),a^=a+Math.imul(a^a>>>7,a|61),((a^a>>>14)>>>0)/4294967296};return Object.assign(n,{range:(a,r)=>a+(r-a)*n(),int:(a,r)=>a+Math.floor(n()*(r-a+1)),chance:a=>n()<a,pick:a=>a[Math.floor(n()*a.length)],signed:()=>n()*2-1,fork:(a=0)=>Tn(Math.imul(t^2654435769,2246822507)+a*3266489909>>>0)})}function it(e,t,n=0){let a=(Math.imul(e|0,668265261)^Math.imul(t|0,374761393)^Math.imul(n|0,2654435761))>>>0;return a=Math.imul(a^a>>>15,739982445)>>>0,a=Math.imul(a^a>>>12,695872825)>>>0,((a^a>>>15)>>>0)/4294967296}var ti=(e,t=0)=>it(e,20973,t);function fr(e){let t=2166136261;for(let n=0;n<e.length;n++)t^=e.charCodeAt(n),t=Math.imul(t,16777619);return t>>>0}function Jt(e,t,n=0){let a=Math.floor(e),r=Math.floor(t),o=e-a,s=t-r;o=o*o*(3-2*o),s=s*s*(3-2*s);let i=Math.imul(n|0,2654435761),l=Math.imul(a|0,668265261),c=Math.imul(a+1|0,668265261),f=Math.imul(r|0,374761393),h=Math.imul(r+1|0,374761393),u=(l^f^i)>>>0;u=Math.imul(u^u>>>15,739982445)>>>0,u=Math.imul(u^u>>>12,695872825)>>>0;let d=((u^u>>>15)>>>0)/4294967296;u=(c^f^i)>>>0,u=Math.imul(u^u>>>15,739982445)>>>0,u=Math.imul(u^u>>>12,695872825)>>>0;let p=((u^u>>>15)>>>0)/4294967296;u=(l^h^i)>>>0,u=Math.imul(u^u>>>15,739982445)>>>0,u=Math.imul(u^u>>>12,695872825)>>>0;let g=((u^u>>>15)>>>0)/4294967296;u=(c^h^i)>>>0,u=Math.imul(u^u>>>15,739982445)>>>0,u=Math.imul(u^u>>>12,695872825)>>>0;let y=((u^u>>>15)>>>0)/4294967296;return d+(p-d)*o+(g-d)*s+(d-p-g+y)*o*s}var kc=()=>({f1:9,f2:9,id:0,dx:0,dy:0});function Sc(e,t,n,a=0){let r=Math.floor(t),o=Math.floor(n),s=9,i=9,l=0,c=0,f=0;for(let h=-1;h<=1;h++)for(let u=-1;u<=1;u++){let d=r+u,p=o+h,g=d+it(d,p,a)-t,y=p+it(d,p,a+7919)-n,M=Math.sqrt(g*g+y*y);M<s?(i=s,s=M,l=it(d,p,a+104729),c=g,f=y):M<i&&(i=M)}return e.f1=s,e.f2=i,e.id=l,e.dx=c,e.dy=f,e}var sx=Math.PI*2;var cx=Math.PI*2,Br=(e,t,n)=>e<t?t:e>n?n:e,Tc=e=>e<0?0:e>1?1:e,Gr=(e,t,n)=>e+(t-e)*n;var Ka=(e,t,n)=>e<t?Math.min(e+n,t):Math.max(e-n,t);var Hr=(e,t)=>1-Math.exp(-e*t);var Ss=(e,t,n)=>(e&255)<<16|(t&255)<<8|n&255;var hr=e=>{let t=e/255;return t<=.04045?t/12.92:Math.pow((t+.055)/1.055,2.4)},ur=e=>{let t=e<=.0031308?e*12.92:1.055*Math.pow(e,.4166666666666667)-.055;return Math.round(Tc(t)*255)};function Ec(e,t,n){let a=hr(e),r=hr(t),o=hr(n),s=Math.cbrt(.4122214708*a+.5363325363*r+.0514459929*o),i=Math.cbrt(.2119034982*a+.6806995451*r+.1073969566*o),l=Math.cbrt(.0883024619*a+.2817188376*r+.6299787005*o);return[.2104542553*s+.793617785*i-.0040720468*l,1.9779984951*s-2.428592205*i+.4505937099*l,.0259040371*s+.7827717662*i-.808675766*l]}function Rc(e,t,n){let a=Math.pow(e+.3963377774*t+.2158037573*n,3),r=Math.pow(e-.1055613458*t-.0638541728*n,3),o=Math.pow(e-.0894841775*t-1.291485548*n,3);return[ur(4.0767416621*a-3.3077115913*r+.2309699292*o),ur(-1.2684380046*a+2.6097574011*r-.3413193965*o),ur(-.0041960863*a-.7034186147*r+1.707614701*o)]}var $n=e=>Ec(e>>16&255,e>>8&255,e&255);function Kr(e,t,n){let a=Rc(e,t,n);return Ss(a[0],a[1],a[2])}var Jn=(e,t=1)=>[hr(e>>16&255)*t,hr(e>>8&255)*t,hr(e&255)*t],Ts=e=>Ss(ur(e[0]),ur(e[1]),ur(e[2]));function Fc(){let e=new Map,t=[],n=new Map,a=0,r=0,o={history:[],on(s,i){let l=e.get(s);return e.set(s,l?[...l,i]:[i]),()=>o.off(s,i)},once(s,i){let l=(c,f)=>{o.off(s,l),i(c,f)};return o.on(s,l)},off(s,i){let l=e.get(s);if(!l)return;let c=l.indexOf(i);c<0||(l.length===1?e.delete(s):e.set(s,l.filter((f,h)=>h!==c)))},onAny(s){return t=[...t,s],()=>{t=t.filter(i=>i!==s)}},emit(s,i){r++,n.set(s,(n.get(s)||0)+1),a>0&&(o.history.push({type:s,payload:i,seq:r}),o.history.length>a&&o.history.splice(0,o.history.length-a));let l=e.get(s);if(l)for(let f=0;f<l.length;f++)l[f](i,s);let c=t;for(let f=0;f<c.length;f++)c[f](i,s)},record(s=256){a=s,s===0&&(o.history.length=0)},count(s){return n.get(s)||0},clear(){e.clear(),t=[],n.clear(),o.history.length=0}};return o}var Es=Object.freeze(["left","right","up","down","confirm","cancel","pause"]),Rs={ArrowLeft:["left"],KeyA:["left"],ArrowRight:["right"],KeyD:["right"],ArrowUp:["up"],KeyW:["up"],ArrowDown:["down"],KeyS:["down"]},Fs={12:["up"],13:["down"],14:["left"],15:["right"]},ai=Object.freeze({platformer:Object.freeze({actions:Object.freeze([...Es,"jump","attack","dash","interact"]),keys:Object.freeze({...Rs,KeyZ:["jump","confirm"],Space:["jump","confirm"],KeyK:["jump","confirm"],KeyX:["attack","cancel"],KeyJ:["attack"],KeyC:["dash"],ShiftLeft:["dash"],KeyL:["dash"],KeyE:["interact"],Enter:["confirm","interact"],NumpadEnter:["confirm","interact"],Escape:["pause","cancel"],Backspace:["cancel"],KeyP:["pause"]}),padButtons:Object.freeze({...Fs,0:["jump","confirm"],1:["dash","cancel"],2:["attack"],3:["interact"],5:["dash"],9:["pause"]})}),menu:Object.freeze({actions:Es,keys:Object.freeze({...Rs,Enter:["confirm"],NumpadEnter:["confirm"],Space:["confirm"],KeyZ:["confirm"],Escape:["cancel","pause"],Backspace:["cancel"],KeyX:["cancel"]}),padButtons:Object.freeze({...Fs,0:["confirm"],1:["cancel"],9:["pause"]})}),topdown:Object.freeze({actions:Object.freeze([...Es,"primary","secondary","interact"]),keys:Object.freeze({...Rs,Space:["primary","confirm"],KeyZ:["primary","confirm"],KeyJ:["primary"],KeyX:["secondary","cancel"],KeyK:["secondary"],ShiftLeft:["secondary"],KeyE:["interact"],Enter:["confirm","interact"],NumpadEnter:["confirm","interact"],Escape:["pause","cancel"],Backspace:["cancel"]}),padButtons:Object.freeze({...Fs,0:["primary","confirm"],1:["cancel"],2:["secondary"],3:["interact"],9:["pause"]})})}),ux=ai.platformer.actions,dx=ai.platformer.keys,px=ai.platformer.padButtons,H1=.35,K1=.55,Lc=60,ni=1e9;function Nc(e={}){let t=typeof e.preset=="object"?e.preset:ai[e.preset??"platformer"];if(!t)throw new Error(`createInput: unknown preset ${String(e.preset)}`);let n=e.actions??t.actions,a=e.extraActions?[...n,...e.extraActions.filter(J=>!n.includes(J))]:n,r=a.length;if(r>31)throw new Error("createInput: at most 31 actions (they are bits of an int mask)");let o=e.deadzoneX??H1,s=e.deadzoneY??K1,i=Object.create(null);for(let J=0;J<r;J++)i[a[J]]=J;let l=J=>{let Ne=0;for(let ie of J)i[ie]!==void 0&&(Ne|=1<<i[ie]);return Ne},c=new Map;for(let[J,Ne]of Object.entries({...e.keys??t.keys,...e.extraKeys??{}}))c.set(J,l(Ne));let f=[];for(let[J,Ne]of Object.entries(e.padButtons??t.padButtons))f.push([Number(J),l(Ne)]);let h=J=>i[J]===void 0?0:1<<i[J],u=h("left"),d=h("right"),p=h("up"),g=h("down"),y=globalThis,M=e.getGamepads??(y.navigator&&typeof y.navigator.getGamepads=="function"?()=>y.navigator.getGamepads():null),S=new Set,x=new Int16Array(r),m=0,b=0,w=new Int32Array(r),E=0,C=0,F=new Float64Array(r).fill(ni),H=null,j=0,W=!1,G=!1,$=null,te=-1,Y=-1,ee=0,K=!1,k=0,_=!1,T="mouse",L=!1,V=0,U=0,I=!1,P=0,v=!1,R=null,z=null,D=!1,Q=0,de=0,we=[],Se=0,Te=0,ye=J=>{if(!z)return;let Ne=z(J.clientX,J.clientY);te=Ne.x,Y=Ne.y,_=!0,J.pointerType==="pen"||J.pointerType==="touch"?T=J.pointerType:T="mouse"},_e=[["pointermove",ye],["pointerdown",J=>{if(ye(J),(J.button===0||J.button===void 0)&&(ee|=1,K=!0),J.target&&typeof J.target.setPointerCapture=="function"&&J.pointerId!==void 0)try{J.target.setPointerCapture(J.pointerId)}catch{}}],["pointerup",J=>{ye(J),(J.button===0||J.button===void 0)&&(ee&=-2)}],["pointerleave",()=>{ee&1||(_=!1)}],["pointercancel",()=>{ee=0,_=!1}],["wheel",J=>{k+=Number(J.deltaY)||0}]];function Ie(){let J=ze.pointer,Ne,ie,q;L?(Ne=V,ie=U,P>0?(q=!0,P--):q=I,J.inside=!0,J.type="script",J.wheel=0):(Ne=te,ie=Y,q=!ze.suspended&&((ee&1)!==0||K),J.inside=_,J.type=T,J.wheel=k),K=!1,k=0,J.moved=Ne!==J.x||ie!==J.y,J.x=Ne,J.y=ie,J.pressed=q&&!v,J.released=!q&&v,J.down=q,v=q}let Ue=(J,Ne)=>{if(J!==void 0)if(typeof J=="string")Ne(J);else for(let ie=0;ie<J.length;ie++)Ne(J[ie])},Ye=J=>J.at!==void 0?Math.max(0,Math.round(J.at)):Math.max(0,Math.round((J.t??0)*Lc));function X(J){Ue(J.release,Ne=>ze.script.release(Ne)),Ue(J.hold,Ne=>ze.script.hold(Ne)),Ue(J.tap,Ne=>ze.script.tap(Ne,J.ticks??1)),J.pointer===null?L=!1:J.pointer&&ze.script.pointerTo(J.pointer[0],J.pointer[1]),J.down!==void 0&&ze.script.pointerButton(!!J.down),J.click&&ze.script.click(J.click[0],J.click[1],J.ticks??2),J.stick===null?ze.script.stick(null):J.stick&&ze.script.stick(J.stick[0],J.stick[1])}function ce(){if(Se>=we.length)return;let J=ze.frame-Te;for(;Se<we.length&&Ye(we[Se])<=J;)X(we[Se++]);ze.script.timelineDone=Se>=we.length}let Ee=J=>{J.ctrlKey||J.metaKey||J.altKey||ze.handleKey(J.code,!0)&&J.preventDefault&&J.preventDefault()},me=J=>{ze.handleKey(J.code,!1)},fe=()=>{S.clear(),x.fill(0),m=0};function ve(){if(!M)return 0;let J=0,Ne=0,ie=0,q=M();if(!q)return 0;for(let qe=0;qe<q.length;qe++){let et=q[qe];if(!et||et.connected===!1)continue;let Je=et.buttons;for(let ot=0;ot<f.length;ot++){let ft=Je[f[ot][0]];ft&&(ft.pressed||ft.value>.5)&&(J|=f[ot][1])}let $e=et.axes[0]||0,Xe=et.axes[1]||0;Math.abs($e)>Math.abs(Ne)&&(Ne=$e),Math.abs(Xe)>Math.abs(ie)&&(ie=Xe)}return ze.stickX=Math.abs(Ne)<o?0:Math.sign(Ne)*(Math.abs(Ne)-o)/(1-o),ze.stickY=Math.abs(ie)<s?0:Math.sign(ie)*(Math.abs(ie)-s)/(1-s),Ne<=-o&&(J|=u),Ne>=o&&(J|=d),ie<=-s&&(J|=p),ie>=s&&(J|=g),J}let Ae=J=>{let Ne=i[J];return Ne===void 0?0:1<<Ne},ze={actions:a,stickX:0,stickY:0,mask:0,frame:0,lastDevice:"keyboard",suspended:!1,update(){ce(),C=E;let J=0;if(H)J=H[j++]|0,j>=H.length&&(W?j=0:(H=null,ze.script.playing=!1));else{let ie=0;if(!ze.suspended){let qe=m;for(let Je=0;Je<r;Je++)x[Je]>0&&(qe|=1<<Je);let et=ve();D&&(et&=~(u|d|p|g)),et&~C?ze.lastDevice="gamepad":qe&~C&&(ze.lastDevice="keyboard"),ie=qe|et}let q=b;for(let qe=0;qe<r;qe++)w[qe]>0&&(q|=1<<qe,w[qe]--);D&&(ze.stickX=Q,ze.stickY=de,Q<=-o&&(q|=u),Q>=o&&(q|=d),de<=-s&&(q|=p),de>=s&&(q|=g)),q&~C&&(ze.lastDevice="script"),J=ie|q}m=0,E=J,ze.mask=E;let Ne=E&~C;for(let ie=0;ie<r;ie++)Ne&1<<ie?F[ie]=0:F[ie]<ni&&F[ie]++;G&&ze.script.recording.push(E),Ie(),ze.frame++},down(J){return(E&Ae(J))!==0},pressed(J){return(E&~C&Ae(J))!==0},released(J){return(~E&C&Ae(J))!==0},buffered(J,Ne){let ie=i[J];return ie===void 0?!1:F[ie]<Ne*Lc-1e-6},consume(J){let Ne=i[J];Ne!==void 0&&(F[Ne]=ni)},has(J){return i[J]!==void 0},axisX(){return(E&d?1:0)-(E&u?1:0)},axisY(){return(E&g?1:0)-(E&p?1:0)},any(){return(E&~C)!==0},script:{recording:[],playing:!1,hold(J){b|=Ae(J)},release(J){b&=~Ae(J);let Ne=i[J];Ne!==void 0&&(w[Ne]=0)},tap(J,Ne=1){let ie=i[J];ie!==void 0&&(w[ie]=Math.max(1,Ne|0))},releaseAll(){b=0,w.fill(0),I=!1,P=0},record(J=!0){G=J,J&&(ze.script.recording=[])},play(J,Ne=!1){H=J.length?J:null,j=0,W=Ne,ze.script.playing=!!H},timelineDone:!0,timeline(J){let Ne=Array.from(J||[]);for(let ie of Ne)for(let q of["hold","release","tap"])Ue(ie[q],qe=>{if(i[qe]===void 0)throw new Error(`input timeline: unknown action "${qe}" (have: ${a.join(" ")})`)});we=Ne.map((ie,q)=>({s:ie,i:q,k:Ye(ie)})).sort((ie,q)=>ie.k-q.k||ie.i-q.i).map(ie=>ie.s),Se=0,Te=ze.frame,ze.script.timelineDone=we.length===0},pointerTo(J,Ne){L=!0,V=+J,U=+Ne},pointerButton(J){L=!0,I=!!J,J||(P=0)},click(J,Ne,ie=2){L=!0,V=+J,U=+Ne,I=!1,P=Math.max(1,ie|0)},stick(J,Ne=0){if(J===null){D=!1,ze.stickX=0,ze.stickY=0;return}D=!0,Q=Math.max(-1,Math.min(1,+J||0)),de=Math.max(-1,Math.min(1,+Ne||0))},pointerOff(){L=!1,I=!1,P=0}},pointer:{x:-1,y:-1,down:!1,pressed:!1,released:!1,moved:!1,inside:!1,wheel:0,type:"mouse",attach(J,Ne){ze.pointer.detach(),R=J,z=Ne;for(let[ie,q]of _e)J.addEventListener(ie,q,ie==="wheel"?{passive:!0}:void 0)},detach(){if(R){for(let[J,Ne]of _e)R.removeEventListener(J,Ne);R=null,z=null}},feed(J,Ne,ie){ie&1&&!(ee&1)&&(K=!0),te=J,Y=Ne,ee=ie|0,_=!0}},attach(J){ze.detach(),$=J,J.addEventListener("keydown",Ee),J.addEventListener("keyup",me),J.addEventListener("blur",fe)},detach(){$&&($.removeEventListener("keydown",Ee),$.removeEventListener("keyup",me),$.removeEventListener("blur",fe),$=null)},handleKey(J,Ne){let ie=c.get(J);if(ie===void 0)return!1;if(Ne){if(!S.has(J)){S.add(J);for(let q=0;q<r;q++)ie&1<<q&&x[q]++;m|=ie}}else if(S.delete(J))for(let q=0;q<r;q++)ie&1<<q&&x[q]>0&&x[q]--;return!0},reset(){fe(),b=0,w.fill(0),we=[],Se=0,ze.script.timelineDone=!0,L=!1,I=!1,P=0,D=!1,ee=0,K=!1,k=0,v=!1,ze.pointer.down=ze.pointer.pressed=ze.pointer.released=!1,E=C=0,ze.mask=0,F.fill(ni),H=null,ze.script.playing=!1}},Ce=e.source!==void 0?e.source:typeof y.window<"u"?y.window:null;return Ce&&ze.attach(Ce),ze}xl();o0();gr();Bn();Y0();Bs();V0();nt();Na();o0();ca();nt();var Mp=new Float32Array(256);for(let e=0;e<256;e++){let t=e/255;Mp[e]=t<=.04045?t/12.92:Math.pow((t+.055)/1.055,2.4)}var bM=Math.PI*2;var vM=new Float32Array(128);Na();Ws();Zs();el();sl();fl();ul();ml();var Ft=Object.freeze({EMPTY:0,SOLID:1,ONEWAY:2,LADDER:3,SLOPE_R:4,SLOPE_L:5,HAZARD:6,WATER:7,WATER_SURFACE:8,CRUMBLE:9,BREAKABLE:10}),wp=Object.freeze({".":[Ft.EMPTY,0]," ":[Ft.EMPTY,0],"#":[Ft.SOLID,1],"-":[Ft.ONEWAY,1],H:[Ft.LADDER,0]});function yl(e,t,n={}){let a=e.length,r=0;for(let c of e)c.length>r&&(r=c.length);let o=n.useDefault===!1?{...t??{}}:{...wp,...t??{}},s=new Uint8Array(r*a),i=new Uint8Array(r*a),l=new Map;for(let c=0;c<a;c++){let f=e[c];for(let h=0;h<r;h++){let u=h<f.length?f[h]:".",d=o[u];if(d)s[c*r+h]=d[0],i[c*r+h]=d[1];else{let p=l.get(u);p||(p=[],l.set(u,p)),p.push({tx:h,ty:c,x:h*8+8/2,y:(c+1)*8})}}}return{w:r,h:a,pxW:r*8,pxH:a*8,tile:8,seed:(n.seed??1)>>>0,kinds:s,mats:i,marks:l,exits:n.exits??[],rows:[...e]}}var Gn=e=>e===Ft.SOLID||e===Ft.CRUMBLE||e===Ft.BREAKABLE;Bn();nt();o0();var gp=e=>e>=fa?255:l0(e),bp=h0.behind,Hn=()=>typeof performance<"u"?performance.now():Date.now();function _p(e,t,n,a,r,o){return[Math.ceil(Math.max(0,e-r)*n)+r,Math.ceil(Math.max(0,t-o)*a)+o]}var Hh=(e,t,n)=>t*e+n/2*(1-e);function*vp(e){let t=Hn(),n=F0(),a=e.view??[n.w,n.h],r=e.grid??null,o=r?r.pxW:(e.size??a)[0],s=r?r.pxH:(e.size??a)[1],i=(e.seed??(r?r.seed:1))>>>0,l=Tn(i),c=e.budgetMs??0,f=Hn(),h=[],u=[],d=[],p=new Uint8Array(o*s),g={},y={};for(let K of e.layers){if(g[K.name])throw new Error(`bakeScene: duplicate layer "${K.name}"`);let k=Array.isArray(K.parallax)?K.parallax[0]:K.parallax,_=Array.isArray(K.parallax)?K.parallax[1]:K.parallax,[T,L]=K.size??(k===1&&_===1?[o,s]:_p(o,s,k,_,a[0],a[1])),V=new ya(T,L);V.view=a;let U=K.brush??{};V.brush({z:U.z??K.z,occ:U.occ??(k===1&&K.z<=bp?255:0),emis:U.emis??0,nx:U.nx??0,ny:U.ny??0}),g[K.name]=V,y[K.name]={...K,px:k,py:_,zb:gp(K.z)},K.z>=fa&&K.z<1&&h.push(`layer "${K.name}" at z ${K.z} is SKY (z \u2265 ${fa} \u2192 byte 255: unlit, unfogged); a lit, fogged far layer needs z < ${fa}`)}for(let K=1;K<e.layers.length;K++)for(let k=0;k<K;k++)Math.abs(e.layers[K].z-e.layers[k].z)<.045&&h.push(`layers "${e.layers[k].name}" and "${e.layers[K].name}" have z closer than 0.045: the renderer may merge their scroll classes`);let M=K=>{let k=y[K];if(!k)throw new Error(`bakeScene: no layer "${K}"`);return k},S=new Set,x={seed:i,stage:"",rng:l,fork:K=>l.fork(typeof K=="string"?fr(K):K),view:a,width:o,height:s,grid:r,surface:null,layers:g,defs:y,toLayerX:(K,k)=>Hh(M(K).px,k,a[0]),toLayerY:(K,k)=>Hh(M(K).py,k,a[1]),toLayer:(K,k,_)=>[x.toLayerX(K,k),x.toLayerY(K,_)],fromLayer:(K,k,_)=>{let T=M(K);return[(k-a[0]/2*(1-T.px))/T.px,(_-a[1]/2*(1-T.py))/T.py]},keep:(K,k)=>{K|=0,k|=0,K>=0&&k>=0&&K<o&&k<s&&(p[k*o+K]=1)},addLight:K=>{u.push(K)},addDynamic:K=>{d.push(K)},due:()=>c>0&&Hn()-f>=c,warn:K=>{S.has(K)||(S.add(K),h.push(K))},data:e.data??{}},m={};function*b(K,k){let _=Hn(),T=0,L=k();if(L&&typeof L.next=="function")for(;;){let V=L.next();if(V.done){L=V.value;break}T+=Hn()-_,(yield)!==!1&&(f=Hn()),_=Hn()}return T+=Hn()-_,m[K]=(m[K]??0)+T,L}r&&(x.surface=yield*b("surface",()=>Ep(r,x.due)));let w={},E=()=>{let K=0;for(let k in g)K+=g[k].rejected;return K};for(let K of e.stages){x.stage=K.name,x.rng=l.fork(fr(K.name));let k=x.rng;x.fork=L=>k.fork(typeof L=="string"?fr(L):L);let _=E();yield*b(K.name,()=>K.paint(x));let T=E()-_;T>0&&(w[K.name]=(w[K.name]??0)+T),yield K.name}x.stage="finish";let C=0,F=0,H=0,j=0,W=Hn();for(let K of e.layers){if(!K.finish)continue;let k=K.finish===!0?{}:K.finish,_=g[K.name],T=_.w===o&&_.h===s,L=T?p:null;if(k.join!==!1&&(C+=Kh(_,L),C+=Kh(_,L)),k.despeckle&&r&&x.surface&&T){let V=typeof k.despeckle=="object"?k.despeckle:{};j+=Rp(_,x.surface.solid,L,V.zMin??1,V.zMax??255).orphans}k.normals!==!1&&(F+=Fp(_,k.bevelRadius??2,k.bevelDepthGap??10,0,_.h,k.thinFlat!==!1)),k.normals!==!1&&k.joinNormals!==!1&&(H+=Lp(_)),x.due()&&(yield,f=Hn())}m.finish=Hn()-W;let G=[],$={};for(let K of e.layers){let k=g[K.name],_=Np(k);if($[K.name]={w:k.w,h:k.h,filled:_},_===0&&!e.keepEmpty)continue;let T=y[K.name];G.push(k.toLayer(K.name,K.z,[T.px,T.py]))}let te={};for(let K of e.layers){let k=y[K.name];if(k.px!==1||k.py!==1)continue;let _=kp(g[K.name]);if(_>0&&(te[K.name]=_),_>=Ap){let T=`layer "${K.name}": ${Math.round(_*100)} % of its px are back-wall depth (z \u2265 ${Wh.toFixed(2)}) with occ 255 \u2014 an occluder the size of a wall. Lights in front of it show hard star-shaped cores and the wall stays dark. Back walls, panels and fixtures behind the actors take occ 0: brush({ z: Z.WALL, occ: 0 }) (a parallax-1 layer starts at occ 255).`;h.push(T),typeof console<"u"&&console.warn(`[bake] ${T}`)}}let Y=0;for(let K in m)Y+=m[K];m.total=Y;let ee=o*s/(a[0]*a[1]);return{layers:G,buffers:g,surface:x.surface,lights:u,dynamic:d,ctx:x,stats:{ms:m,screens:ee,msPerScreen:Y/Math.max(1e-6,ee),joined:C,bevelPx:F,normalsJoined:H,orphans:j,layers:$,warnings:h,hidden:w,wallOcc:te}}}var Wh=h0.Z.WALL-.04,Ap=.08;function kp(e){let t=l0(Wh),n=l0(h0.playMax+.02),a=e.albedo,r=e.aux,o=e.w*e.h,s=0;for(let i=0;i<o;i++){let l=r[i*4];l>=t&&l<=n&&a[i*4+3]>=128&&s++}return o>0?s/o:0}function Xh(e){let t=vp({...e,budgetMs:0});for(;;){let n=t.next();if(n.done)return n.value}}function Vh(e,t,n={}){let a=n.play??"SURFACE",r=t??e.bands.filter(s=>s.parallax!==1&&s.z<.97||s.name===a).map(s=>s.name),o=[];for(let s of r){let i=e.bands.find(l=>l.name===s);if(!i)throw new Error(`layersFromDepth: no band ${s}`);o.push({name:s.toLowerCase(),z:i.z,parallax:i.parallax,finish:s===a})}return o.sort((s,i)=>i.z-s.z)}var Sp=Object.freeze({top:!0,bottom:!0,left:!0,right:!0});function*Tp(e,t,n,a,r){let o=t*n,s=new Uint8Array(o),i=new Uint8Array(o);a()&&(yield);let l=new Uint8Array(o),c=new Uint8Array(o);a()&&(yield);let f=n>512?31:63;for(let M=0;M<t;M++){let S=r.top?200:0;for(let x=0,m=M;x<n;x++,m+=t)S=e[m]?S<255?S+1:255:0,s[m]=S;S=r.bottom?200:0;for(let x=n-1,m=(n-1)*t+M;x>=0;x--,m-=t)S=e[m]?S<255?S+1:255:0,i[m]=S;(M&f)===f&&a()&&(yield)}for(let M=0;M<n;M++){let S=r.left?200:0;for(let x=0,m=M*t;x<t;x++,m++)S=e[m]?S<255?S+1:255:0,l[m]=S;S=r.right?200:0;for(let x=t-1,m=M*t+t-1;x>=0;x--,m--)S=e[m]?S<255?S+1:255:0,c[m]=S;(M&31)===31&&a()&&(yield)}a()&&(yield);let h=t+2,u=n+2,d=new Uint16Array(h*u),p=function*(){for(let M=1;M<=n;M++){(M&31)===0&&a()&&(yield);for(let S=1,x=M*h+1;S<=t;S++,x++){let m=d[x];if(m===0)continue;let b=d[x-1]+3;b<m&&(m=b),b=d[x-h]+3,b<m&&(m=b),b=d[x-h-1]+4,b<m&&(m=b),b=d[x-h+1]+4,b<m&&(m=b),d[x]=m}}for(let M=n;M>=1;M--){(M&31)===0&&a()&&(yield);for(let S=t,x=M*h+t;S>=1;S--,x--){let m=d[x];if(m===0)continue;let b=d[x+1]+3;b<m&&(m=b),b=d[x+h]+3,b<m&&(m=b),b=d[x+h+1]+4,b<m&&(m=b),b=d[x+h-1]+4,b<m&&(m=b),d[x]=m}}},g=new Uint8Array(o),y=new Uint8Array(o);a()&&(yield),d.fill(6e4),r.top||d.fill(0,0,h),r.bottom||d.fill(0,(u-1)*h,u*h);for(let M=0;M<u;M++)r.left||(d[M*h]=0),r.right||(d[M*h+h-1]=0);for(let M=0;M<n;M++){for(let S=0,x=M*t,m=(M+1)*h+1;S<t;S++,x++,m++)d[m]=e[x]?6e4:0;(M&127)===127&&a()&&(yield)}a()&&(yield),yield*p(),a()&&(yield);for(let M=0;M<n;M++){for(let S=0,x=M*t,m=(M+1)*h+1;S<t;S++,x++,m++){let b=(d[m]+1)/3|0;g[x]=b>255?255:b}(M&127)===127&&a()&&(yield)}a()&&(yield),d.fill(6e4);for(let M=0;M<n;M++){for(let S=0,x=M*t,m=(M+1)*h+1;S<t;S++,x++,m++)d[m]=e[x]?0:6e4;(M&127)===127&&a()&&(yield)}a()&&(yield),yield*p(),a()&&(yield);for(let M=0;M<n;M++){for(let S=0,x=M*t,m=(M+1)*h+1;S<t;S++,x++,m++){let b=(d[m]+1)/3|0;y[x]=b>255?255:b}(M&127)===127&&a()&&(yield)}return a()&&(yield),{up:s,dn:i,lf:l,rt:c,dist:g,distOut:y}}function*Ep(e,t){let n=8,a=e.w,r=e.h,o=e.pxW,s=e.pxH,i=o*s,l=e.kinds,c=e.mats,f=new Uint8Array(i),h=new Uint8Array(i),u=new Uint8Array(a*r);for(let k=0;k<a*r;k++)l[k]===Ft.EMPTY&&c[k]&&(u[k]=c[k]);let d=k=>k===Ft.BREAKABLE||k===Ft.CRUMBLE,p=k=>k===Ft.ONEWAY||k===Ft.LADDER||k===Ft.HAZARD||d(k);for(let k=0;k<r;k++)for(let _=0;_<a;_++){if(!p(l[k*a+_]))continue;let T=_-1,L=_+1;for(;T>=0&&p(l[k*a+T]);)T--;for(;L<a&&p(l[k*a+L]);)L++;let V=T>=0&&l[k*a+T]===Ft.EMPTY?c[k*a+T]:0,U=L<a&&l[k*a+L]===Ft.EMPTY?c[k*a+L]:0;if(V&&V===U){u[k*a+_]=V;continue}for(T=k-1,L=k+1;T>=0&&p(l[T*a+_]);)T--;for(;L<r&&p(l[L*a+_]);)L++;let I=T>=0&&l[T*a+_]===Ft.EMPTY?c[T*a+_]:0,P=L<r&&l[L*a+_]===Ft.EMPTY?c[L*a+_]:0;I&&I===P?u[k*a+_]=I:V&&I&&V===I||V&&P&&V===P?u[k*a+_]=V:U&&I&&U===I||U&&P&&U===P?u[k*a+_]=U:l[k*a+_]===Ft.BREAKABLE&&(u[k*a+_]=V||U||I||P)}t()&&(yield);for(let k=0;k<r;k++){(k&7)===7&&t()&&(yield);for(let _=0;_<a;_++){let T=l[k*a+_],L=c[k*a+_],V=u[k*a+_];if(V)for(let I=0;I<n;I++)h.fill(V,(k*n+I)*o+_*n,(k*n+I)*o+_*n+n);if(T===Ft.EMPTY)continue;let U=L||1;if(Gn(T))for(let I=0;I<n;I++)f.fill(U,(k*n+I)*o+_*n,(k*n+I)*o+_*n+n);else if(T===Ft.SLOPE_R||T===Ft.SLOPE_L)for(let I=0;I<n;I++)for(let P=0;P<n;P++){let v=T===Ft.SLOPE_R?P:n-1-P;I>=n-1-v&&(f[(k*n+I)*o+_*n+P]=U)}}}t()&&(yield);let{up:g,dn:y,lf:M,rt:S,dist:x,distOut:m}=yield*Tp(f,o,s,t,Sp),b=(k,_)=>k<0||_<0||k>=a||_>=r?Ft.SOLID:l[_*a+k],w=(k,_)=>k<0||_<0||k>=a||_>=r?0:c[_*a+k]||1,E=(k,_)=>Gn(b(k,_)),C=k=>k===Ft.SLOPE_R||k===Ft.SLOPE_L,F=new Float32Array(a*r),H=new Uint8Array(a*r),j=18;for(let k=0;k<r;k++){for(let _=0;_<a;_++){let T=0,L=0;for(let V=-1;V<=1;V++){let U=1;for(let I=1;;I++){let P=k-I;if(P<0)break;let v=_+Math.round(V*I*.5);if(v<0||v>=a){L++,I<=j&&(U=(I-1)/j);break}let R=l[P*a+v];if(Gn(R)||C(R)){L++,I<=j&&(U=(I-1)/j);break}}T+=U}F[k*a+_]=T/3,H[k*a+_]=L}(k&7)===7&&t()&&(yield)}let W=(k,_)=>{for(k=k<0?0:k>=a?a-1:k,_=_<0?0:_>=r?r-1:_;_>0&&(Gn(l[_*a+k])||C(l[_*a+k]));)_--;return F[_*a+k]};t()&&(yield);let G=[],$=[],te=[],Y=[],ee=[];for(let k=0;k<r;k++){let _=null,T=null;for(let L=0;L<=a;L++){let V=L<a?l[k*a+L]:-1,U=L<a?w(L,k):-1,I=b(L,k-1),P=L<a&&(Gn(V)||V===Ft.ONEWAY)&&!Gn(I)&&!C(I);_&&(!P||_.mat!==U||_.kind!==V)&&(_.sky/=_.len/n,G.push(_),_=null),P&&(_||(_={tx:L,ty:k,x:L*n,y:k*n,len:0,mat:U,kind:V,sky:0}),_.len+=n,_.sky+=W(L,k-1));let v=L<a&&(Gn(V)||C(V))&&!E(L,k+1);T&&(!v||T.mat!==U)&&($.push(T),T=null),v&&(T||(T={tx:L,ty:k,x:L*n,y:(k+1)*n,len:0,mat:U,kind:V}),T.len+=n)}(k&31)===31&&t()&&(yield)}t()&&(yield);for(let k=0;k<a;k++){(k&31)===31&&t()&&(yield);for(let T of[-1,1]){let L=null;for(let V=0;V<=r;V++){let U=V<r?l[V*a+k]:-1,I=V<r?w(k,V):-1,P=b(k+T,V),v=Gn(P)||(T<0?P===Ft.SLOPE_R:P===Ft.SLOPE_L),R=V<r&&Gn(U)&&!v;L&&(!R||L.mat!==I)&&(te.push(L),L=null),R&&(L||(L={tx:k,ty:V,x:T<0?k*n:(k+1)*n,y:V*n,len:0,mat:I,kind:U,side:T}),L.len+=n)}}let _=null;for(let T=0;T<=r;T++){let L=T<r&&l[T*a+k]===Ft.LADDER;_&&!L&&(ee.push(_),_=null),L&&(_||(_={tx:k,ty:T,x:k*n,y:T*n,len:0,mat:c[T*a+k],kind:Ft.LADDER}),_.len+=n)}}t()&&(yield);for(let k=0;k<r;k++)for(let _=0;_<a;_++){let T=l[k*a+_];if(!C(T))continue;let L=T===Ft.SLOPE_R?1:-1,V=w(_,k),U=_-L,I=k+1;if(U>=0&&U<a&&I<r&&l[I*a+U]===T&&w(U,I)===V)continue;let P=0,v=0;for(;;){let R=_+L*P,z=k-P;if(R<0||R>=a||z<0||l[z*a+R]!==T||w(R,z)!==V)break;v+=W(R,z-1),P++}Y.push({tx:_,ty:k,x:L>0?_*n:(_+1)*n,y:(k+1)*n,len:P*n,mat:V,kind:T,dir:L,sky:v/P})}let K=[];t()&&(yield);for(let k=1;k<r;k++)for(let _=1;_<a;_++){let T=E(_-1,k-1),L=E(_,k-1),V=E(_-1,k),U=E(_,k),I=(T?1:0)+(L?1:0)+(V?1:0)+(U?1:0);if(I!==1&&I!==3)continue;let P=I===1,v=(P?T||V:!T||!V)?-1:1,R=(P?T||L:!T||!L)?-1:1,z=P?-v:v,D=P?-R:R,Q=P?_+(v<0?-1:0):_+(v<0?0:-1),de=P?k+(R<0?-1:0):k+(R<0?0:-1);K.push({x:_*n,y:k*n,convex:P,sx:z,sy:D,mat:w(Q,de)})}return{w:o,h:s,tw:a,th:r,solid:f,back:h,backTile:u,dist:x,distOut:m,up:g,dn:y,lf:M,rt:S,skyTile:F,roofTile:H,roofed:(k,_)=>{let T=k>>3,L=_>>3;return T<0||L<0||T>=a||L>=r?0:H[L*a+T]/3},tops:G,undersides:$,walls:te,slopes:Y,ladders:ee,corners:K,sky:(k,_)=>W(k>>3,_>>3),solidAt:(k,_)=>k<0||_<0||k>=o||_>=s?255:f[_*o+k],distAt:(k,_)=>k<0||_<0||k>=o||_>=s?255:x[_*o+k]}}function Rp(e,t,n,a=1,r=255,o=1,s=e.h-1){let i=e.w,l=e.h,c=e.albedo,f=e.aux,h=i*4,u=0,d=0;o<1&&(o=1),s>l-1&&(s=l-1);for(let p=o;p<s;p++)for(let g=1,y=p*i+1;g<i-1;g++,y++){if(t&&!t[y]||n&&n[y])continue;let M=y*4,S=f[M];if(S===0||S<a||S>r||f[M+1]!==0)continue;let x=M-4,m=M+4,b=M-h,w=M+h;if(f[x]===0||f[m]===0||f[b]===0||f[w]===0||(f[x]===S?1:0)+(f[m]===S?1:0)+(f[b]===S?1:0)+(f[w]===S?1:0)<3)continue;d++;let E=c[M]<<16|c[M+1]<<8|c[M+2],C=c[x]<<16|c[x+1]<<8|c[x+2];if(C===E)continue;let F=c[m]<<16|c[m+1]<<8|c[m+2];if(F===E)continue;let H=c[b]<<16|c[b+1]<<8|c[b+2];if(H===E)continue;let j=c[w]<<16|c[w+1]<<8|c[w+2];if(j===E)continue;let W=b-4,G=b+4,$=w-4,te=w+4;if((c[W]<<16|c[W+1]<<8|c[W+2])===E&&(c[te]<<16|c[te+1]<<8|c[te+2])===E||(c[G]<<16|c[G+1]<<8|c[G+2])===E&&(c[$]<<16|c[$+1]<<8|c[$+2])===E)continue;u++;let Y=C;C===F||C===H||C===j?Y=C:F===H||F===j?Y=F:H===j&&(Y=H),c[M]=Y>>16&255,c[M+1]=Y>>8&255,c[M+2]=Y&255}return{orphans:u,tested:d}}var Ml=4,Ua=12;function Kh(e,t,n=1,a=e.h-1){let r=e.w,o=e.h,s=e.albedo,i=e.aux,l=r*4,c=0;n<1&&(n=1),a>o-1&&(a=o-1);for(let f=n;f<a;f++)for(let h=1,u=f*r+1;h<r-1;h++,u++){let d=u*4,p=i[d];if(p===0||i[d+1]!==0||t&&t[u])continue;let g=s[d],y=s[d+1],M=s[d+2],S=d-4,x=d+4,m=d-l,b=d+l;if(i[S]!==0&&s[S]===g&&s[S+1]===y&&s[S+2]===M||i[x]!==0&&s[x]===g&&s[x+1]===y&&s[x+2]===M)continue;let w=i[m]!==0&&s[m]===g&&s[m+1]===y&&s[m+2]===M,E=i[b]!==0&&s[b]===g&&s[b+1]===y&&s[b+2]===M;if(w||E){let ee=1;if(w)for(let K=m,k=f-1;ee<Ml&&k>=0&&i[K]!==0&&s[K]===g&&s[K+1]===y&&s[K+2]===M;K-=l,k--)ee++;if(E)for(let K=b,k=f+1;ee<Ml&&k<o&&i[K]!==0&&s[K]===g&&s[K+1]===y&&s[K+2]===M;K+=l,k++)ee++;if(ee>=Ml)continue}else{let ee=m-4,K=m+4,k=b-4,_=b+4;if(i[ee]!==0&&i[_]!==0&&s[ee]===g&&s[ee+1]===y&&s[ee+2]===M&&s[_]===g&&s[_+1]===y&&s[_+2]===M||i[K]!==0&&i[k]!==0&&s[K]===g&&s[K+1]===y&&s[K+2]===M&&s[k]===g&&s[k+1]===y&&s[k+2]===M)continue}let C=i[S]!==0&&i[S+1]===0&&(i[S]>p?i[S]-p:p-i[S])<=Ua,F=i[x]!==0&&i[x+1]===0&&(i[x]>p?i[x]-p:p-i[x])<=Ua,H=!w&&i[m]!==0&&i[m+1]===0&&(i[m]>p?i[m]-p:p-i[m])<=Ua,j=!E&&i[b]!==0&&i[b+1]===0&&(i[b]>p?i[b]-p:p-i[b])<=Ua,W=C?s[S]<<16|s[S+1]<<8|s[S+2]:-1,G=F?s[x]<<16|s[x+1]<<8|s[x+2]:-2,$=H?s[m]<<16|s[m+1]<<8|s[m+2]:-3,te=j?s[b]<<16|s[b+1]<<8|s[b+2]:-4,Y=-1;C&&(W===G||W===$||W===te)?Y=S:F&&(G===$||G===te)?Y=x:H&&$===te?Y=m:C&&F?Y=(h^f)&1?S:x:Y=C?S:F?x:H?m:j?b:-1,!(Y<0)&&(s[d]=s[Y],s[d+1]=s[Y+1],s[d+2]=s[Y+2],i[d]=i[Y],i[d+2]=i[Y+2],i[d+3]=i[Y+3],c++)}return c}function Fp(e,t=2,n=10,a=0,r=e.h,o=!0){let s=e.w,i=e.h,l=e.aux,c=s*4,f=0;a<0&&(a=0),r>i&&(r=i);for(let h=a;h<r;h++){let u=h>=t&&h<i-t;for(let d=0,p=h*c;d<s;d++,p+=4){let g=l[p];if(g===0)continue;let y=g+n;if(u&&d>=t&&d<s-t){let m=l[p-4];if(m!==0&&m<=y&&(m=l[p+4],m!==0&&m<=y&&(m=l[p-c],m!==0&&m<=y&&(m=l[p+c],m!==0&&m<=y&&(m=l[p-t*4],m!==0&&m<=y&&(m=l[p+t*4],m!==0&&m<=y&&(m=l[p-t*c],m!==0&&m<=y&&(m=l[p+t*c],m!==0&&m<=y&&(m=l[p-c-4],m!==0&&m<=y&&(m=l[p-c+4],m!==0&&m<=y&&(m=l[p+c-4],m!==0&&m<=y&&(m=l[p+c+4],m!==0&&m<=y))))))))))))continue}if(o&&u&&d>=t&&d<s-t){let m=l[p-4],b=1;if(m!==0&&m<=y&&(b++,m=l[p-8],m!==0&&m<=y&&b++),m=l[p+4],m!==0&&m<=y&&(b++,m=l[p+8],m!==0&&m<=y&&b++),b<=2||(m=l[p-c],b=1,m!==0&&m<=y&&(b++,m=l[p-2*c],m!==0&&m<=y&&b++),m=l[p+c],m!==0&&m<=y&&(b++,m=l[p+2*c],m!==0&&m<=y&&b++),b<=2))continue}let M=0,S=0;for(let m=-t;m<=t;m++){let b=h+m;if(!(b<0||b>=i))for(let w=-t;w<=t;w++){if(w===0&&m===0)continue;let E=d+w;if(E<0||E>=s)continue;let C=l[(b*s+E)*4];if(C===0||C>y){let F=1/(w*w+m*m);M+=w*F,S+=m*F}}}let x=Math.sqrt(M*M+S*S);if(x>1e-4){let m=Math.min(1,x/t)/x;l[p+2]=Math.round(M*m*127+128),l[p+3]=Math.round(S*m*127+128),f++}}}return f}function Lp(e,t=1,n=e.h-1){let a=e.w,r=e.h,o=e.albedo,s=e.aux,i=a*4,l=0;t<1&&(t=1),n>r-1&&(n=r-1);for(let c=t;c<n;c++)for(let f=1,h=(c*a+1)*4;f<a-1;f++,h+=4){let u=s[h];if(u===0)continue;let d=o[h],p=o[h+1],g=o[h+2],y=s[h+2],M=s[h+3],S=h-4,x=h+4,m=h-i,b=h+i,w=s[S],E=w!==0&&o[S]===d&&o[S+1]===p&&o[S+2]===g&&(w>u?w-u:u-w)<=Ua;if(E&&s[S+2]===y&&s[S+3]===M)continue;w=s[x];let C=w!==0&&o[x]===d&&o[x+1]===p&&o[x+2]===g&&(w>u?w-u:u-w)<=Ua;if(C&&s[x+2]===y&&s[x+3]===M)continue;w=s[m];let F=w!==0&&o[m]===d&&o[m+1]===p&&o[m+2]===g&&(w>u?w-u:u-w)<=Ua;if(F&&s[m+2]===y&&s[m+3]===M)continue;w=s[b];let H=w!==0&&o[b]===d&&o[b+1]===p&&o[b+2]===g&&(w>u?w-u:u-w)<=Ua;if(H&&s[b+2]===y&&s[b+3]===M||!E&&!C&&!F&&!H)continue;let j=E?s[S+2]<<8|s[S+3]:-1,W=C?s[x+2]<<8|s[x+3]:-2,G=F?s[m+2]<<8|s[m+3]:-3,$=H?s[b+2]<<8|s[b+3]:-4,te;E&&(j===W||j===G||j===$)?te=S:C&&(W===G||W===$)?te=x:F&&G===$?te=m:E&&C?te=(f^c)&1?S:x:te=E?S:C?x:F?m:b,s[h+2]=s[te+2],s[h+3]=s[te+3],l++}return l}function Np(e){let t=e.aux,n=0;for(let a=0;a<t.length;a+=4)t[a]!==0&&n++;return n}nt();var Fi=.001,zp={FOCUS_OFFSET_Y:-18,LOOKAHEAD_X:40,LOOKAHEAD_SPEED:110,LOOKAHEAD_EASE_PX:10,LOOKAHEAD_FLIP_TIME:.3,DEADZONE_X:24,AIR_BAND_Y:56,FALL_TRACK_SPEED:220,FALL_LOOK_Y:32,K_X:24,K_Y:5,K_FALL:10,LOOK_HOLD_TIME:.6,LOOK_PAN_Y:64,LOOK_PAN_SPEED:160,ZONE_BLEND_TIME:.4,FRAME_BOTTOM:30,FRAME_TOP:28,FRAME_SIDE:28,ARRIVE_LOOK_Y:0,ARRIVE_HOLD:.5,ARRIVE_EASE:40,LOCK_BLEND_TIME:.6,LOCK_PAN_SPEED:200,SHAKE_MAX_X:6,SHAKE_MAX_Y:4,SHAKE_SPEED:25,SHAKE_RESTART:.1,TRAUMA_DECAY:2,KICK_DECAY:14},Op=Object.freeze(["FOCUS_OFFSET_Y","LOOKAHEAD_X","LOOKAHEAD_SPEED","LOOKAHEAD_EASE_PX","DEADZONE_X","AIR_BAND_Y","FALL_TRACK_SPEED","FALL_LOOK_Y","LOOK_PAN_Y","LOOK_PAN_SPEED","FRAME_BOTTOM","FRAME_TOP","FRAME_SIDE","ARRIVE_LOOK_Y","ARRIVE_EASE","LOCK_PAN_SPEED","SHAKE_MAX_X","SHAKE_MAX_Y"]);function Yh(e={}){let t=F0(),n=e.viewW??t.w,a=e.viewH??t.h,r={...sa(zp,Op,e.unit??[n,a]),...e.tuning||{}},o=e.seed??11,s=0,i=0,l=0,c=0,f=0,h=0,u=0,d=NaN,p=0,g=0,y=0,M=0,S=0,x=0,m=0,b=0,w=0,E=0,C=0,F=!1,H=0,j=0,W=n,G=a,$=[],te=null,Y=1,ee=r.ZONE_BLEND_TIME,K=0,k=0,_=!1,T=0,L=0,V=0,U=0,I=0,P=0,v=!1,R=0,z=r.LOCK_BLEND_TIME,D=0,Q=0,de=0,we=0,Se=!1,Te=!1,ye=0,oe=0,be=0,ne=0,he=fe=>{let ve=V+r.FRAME_SIDE-n,Ae=T-r.FRAME_SIDE;return ve>Ae?(ve+Ae)/2:fe<ve?ve:fe>Ae?Ae:fe},ge=fe=>{let ve=U+r.FRAME_BOTTOM-a,Ae=L-r.FRAME_TOP;return ve>Ae?(ve+Ae)/2:fe<ve?ve:fe>Ae?Ae:fe},_e=(fe,ve,Ae)=>Ae<=n?ve+(Ae-n)/2:Br(fe,ve,ve+Ae-n),Ie=(fe,ve,Ae)=>Ae<=a?ve+(Ae-a)/2:Br(fe,ve,ve+Ae-a);function Ue(fe,ve){for(let Ae=0;Ae<$.length;Ae++){let ze=$[Ae].rect;if(fe>=ze[0]&&fe<ze[0]+ze[2]&&ve>=ze[1]&&ve<ze[1]+ze[3])return $[Ae]}return null}function Ye(fe,ve){let Ae=Math.floor(fe),ze=fe-Ae;ze=ze*ze*(3-2*ze);let Ce=(Ae&1?-1:1)*(Ae===0?1:.6+.4*ti(Ae,ve)),J=(Ae&1?1:-1)*(Ae===-1?1:.6+.4*ti(Ae+1,ve));return Ce+(J-Ce)*ze}let X=0,ce=0;function Ee(){let fe=s+l,ve=i+g+y+I;if(te){if(te.type==="camera-offset"&&te.offset)fe+=te.offset[0],ve+=te.offset[1];else if(te.type==="camera-vista"){let Ce=te.rect;fe=te.target?te.target[0]:Ce[0]+Ce[2]/2,ve=te.target?te.target[1]:Ce[1]+Ce[3]/2}}let Ae=he(fe-n/2),ze=ge(ve-a/2);if(te&&te.type==="camera-lock"){let Ce=te.bounds||te.rect;te.lockX!==!1&&(Ae=_e(Ae,Ce[0],Ce[2])),te.lockY!==!1&&(ze=Ie(ze,Ce[1],Ce[3]))}if(ye=Ae,oe=ze,R>0){let Ce=R*R*(3-2*R),J=_e(Ae,D,Q-D);if(Ae=v?be+(J-be)*Ce:Ae+(J-Ae)*Ce,Se){let Ne=Ie(ze,de,we-de);ze=v?ne+(Ne-ne)*Ce:ze+(Ne-ze)*Ce}}X=_e(Ae,H,W),ce=Ie(ze,j,G)}let me={x:0,y:0,prevX:0,prevY:0,shakeX:0,shakeY:0,viewW:n,viewH:a,trauma:0,shakeEnabled:!0,tuning:r,get cx(){return me.x+n/2},get cy(){return me.y+a/2},get baseX(){return x},get baseY(){return m},get lookX(){return l},get lookSide(){return c},get zone(){return te},get locked(){return v},get lockWeight(){return R},get arriveLook(){return I},get window(){return[s-r.DEADZONE_X/2,i-r.AIR_BAND_Y,r.DEADZONE_X,r.AIR_BAND_Y*2]},setBounds(fe,ve,Ae,ze){H=fe,j=ve,W=Ae,G=ze},setZones(fe){$=(fe||[]).filter(ve=>ve&&typeof ve.type=="string"&&ve.type.startsWith("camera-")&&ve.rect),te=null},setScene(fe){me.setBounds(0,0,fe.pxW,fe.pxH),me.setZones(fe.zones??(fe.def&&fe.def.zones)??null),v=!1,R=0,Te=!1,I=0,P=0},setRoom(fe){me.setScene(fe)},setLock(fe,ve,Ae){let ze=Math.min(fe,ve),Ce=Math.max(fe,ve),J=!!Ae&&typeof Ae.y0=="number"&&typeof Ae.y1=="number",Ne=J&&Ae?Math.min(Ae.y0,Ae.y1):0,ie=J&&Ae?Math.max(Ae.y0,Ae.y1):0;v&&ze===D&&Ce===Q&&J===Se&&(!J||Ne===de&&ie===we)||(D=ze,Q=Ce,Se=J,de=Ne,we=ie,z=Ae&&typeof Ae.blend=="number"?Math.max(0,Ae.blend):r.LOCK_BLEND_TIME,Te=!(Ae&&typeof Ae.blend=="number"),be=x,ne=m,R=0,v=!0,(!_||z<=0)&&(R=1))},clearLock(fe){fe&&typeof fe.blend=="number"?(z=Math.max(0,fe.blend),Te=!1):v&&(z=r.LOCK_BLEND_TIME,Te=!0),v=!1,(!_||z<=0)&&(R=0)},addTrauma(fe){fe>0&&((me.trauma<=0||fe>=r.SHAKE_RESTART)&&(b=0,w++),me.trauma=Br(me.trauma+fe,0,1))},kick(fe,ve){E+=fe,C+=ve},snap(fe,ve){s=fe.x+fe.w/2,i=fe.y+fe.h/2+r.FOCUS_OFFSET_Y,T=fe.x,L=fe.y,V=fe.x+fe.w,U=fe.y+fe.h,l=0,g=0,y=0,M=0,S=0,c=0,f=0,h=0,u=0,d=s,p=0,I=0,P=0;let Ae=ve||fe.camArrive;Ae&&((Ae.dirX>0||Ae.dirX<0)&&(c=Ae.dirX>0?1:-1,l=c*(r.LOOKAHEAD_X+r.DEADZONE_X/2)),(Ae.dirY>0||Ae.dirY<0)&&(I=(Ae.dirY>0?1:-1)*r.ARRIVE_LOOK_Y,P=r.ARRIVE_HOLD),fe.camArrive===Ae&&(fe.camArrive=null)),v&&(R=1),te=Ue(s,i),Y=1,Ee(),x=K=X,m=k=ce,E=C=0,me.x=me.prevX=x,me.y=me.prevY=m,me.shakeX=me.shakeY=0,_=!0},place(fe,ve){return s=fe+n/2,i=ve+a/2,l=0,g=0,y=0,M=0,S=0,c=0,f=0,h=0,u=0,d=s,p=0,I=0,P=0,te=null,Y=1,x=K=X=_e(fe,H,W),m=k=ce=Ie(ve,j,G),E=C=0,me.x=me.prevX=x,me.y=me.prevY=m,me.shakeX=me.shakeY=0,_=!0,me},placeCentre(fe,ve){return me.place(fe-n/2,ve-a/2)},update(fe,ve){_||me.snap(ve),me.prevX=me.x,me.prevY=me.y;let Ae=ve.vx||0,ze=ve.vy||0,Ce=ve.x+ve.w/2,J=ve.y+ve.h/2+r.FOCUS_OFFSET_Y;T=ve.x,L=ve.y,V=ve.x+ve.w,U=ve.y+ve.h;let Ne=r.DEADZONE_X/2;Ce>s+Ne?s=Ce-Ne:Ce<s-Ne&&(s=Ce+Ne);let ie=Ce-d;d=Ce,(ie!==ie||Math.abs(ie)>32||ve.camHoldLook)&&(ie=0);let q=ie>0?1:ie<0?-1:0;if(q!==0&&(q!==f&&(f=q,h=0,u=0),h+=ie*q,u+=fe,f!==c&&(h>=r.DEADZONE_X||u>=r.LOOKAHEAD_FLIP_TIME-1e-6)&&(c=f,p=0),q===c)){let ft=Hr(r.K_X,fe);p=Math.max(p,Math.min(Math.abs(Ae),200));let st=p*fe*(1-ft)/ft,vt=c*(r.LOOKAHEAD_X+Ne+st),xt=Math.abs(vt-l),Vt=r.LOOKAHEAD_SPEED*fe,_t=xt>=r.LOOKAHEAD_EASE_PX?Vt:Math.max(Vt*.12,Vt*xt/r.LOOKAHEAD_EASE_PX);l=Ka(l,vt,_t)}let qe=ve.camAnchored!==void 0?ve.camAnchored:!!ve.onGround;if(F=!qe&&ze>r.FALL_TRACK_SPEED&&J>i,qe||F?i=J:J<i-r.AIR_BAND_Y?i=J+r.AIR_BAND_Y:J>i+r.AIR_BAND_Y&&(i=J-r.AIR_BAND_Y),g=Ka(g,F?r.FALL_LOOK_Y:0,120*fe),I!==0&&(qe&&P>0&&(P-=fe),P<=0&&(I=Ka(I,0,r.ARRIVE_EASE*fe))),Te){Te=!1,Ee();let ft=v?be:ye,st=v?ne:oe,vt=Math.abs(_e(ye,D,Q-D)-ft);Se&&(vt=Math.max(vt,Math.abs(Ie(oe,de,we-de)-st))),r.LOCK_PAN_SPEED>0&&vt/r.LOCK_PAN_SPEED>z&&(z=vt/r.LOCK_PAN_SPEED)}(v?R<1:R>0)&&(R=z>0?Ka(R,v?1:0,fe/z):v?1:0);let et=ve.camLook||0;et!==0&&et===S?M+=fe:(M=0,S=et),y=Ka(y,M>=r.LOOK_HOLD_TIME?et*r.LOOK_PAN_Y:0,r.LOOK_PAN_SPEED*fe);let Je=Ue(Ce,J);if(Je!==te){Ee();let ft=Y*Y*(3-2*Y);K+=(X-K)*ft,k+=(ce-k)*ft,ee=Je&&Je.blend!==void 0?Je.blend:te&&te.blend!==void 0?te.blend:r.ZONE_BLEND_TIME,te=Je,Y=ee>0?0:1}Y<1&&(Y=Math.min(1,Y+fe/ee)),Ee();let $e=Y*Y*(3-2*Y),Xe=K+(X-K)*$e,ot=k+(ce-k)*$e;Y<1&&R<=0&&!(te&&te.type==="camera-lock")&&(Xe=_e(he(Xe),H,W),ot=Ie(ge(ot),j,G)),x+=(Xe-x)*Hr(r.K_X,fe),m+=(ot-m)*Hr(F?r.K_FALL:r.K_Y,fe),Xe-x<Fi&&x-Xe<Fi&&(x=Xe),ot-m<Fi&&m-ot<Fi&&(m=ot),x=_e(x,H,W),m=Ie(m,j,G),me.shake(fe)},shake(fe){let ve=0,Ae=0;if(me.trauma>0){let Ce=b*r.SHAKE_SPEED,J=w&1?-1:1;ve=r.SHAKE_MAX_X*me.trauma*J*Ye(Ce,o+w*7),Ae=r.SHAKE_MAX_Y*me.trauma*Ye(Ce-.5,o+57+w*13),me.trauma=Math.max(0,me.trauma-r.TRAUMA_DECAY*fe)}b+=fe;let ze=Hr(r.KICK_DECAY,fe);E-=E*ze,C-=C*ze,Math.abs(E)<.05&&(E=0),Math.abs(C)<.05&&(C=0),me.shakeEnabled?(ve+=E,Ae+=C):ve=Ae=0,me.x=x,me.y=m,me.shakeX=ve,me.shakeY=Ae},interp(fe,ve){return ve.x=me.prevX+(me.x-me.prevX)*fe,ve.y=me.prevY+(me.y-me.prevY)*fe,ve},sees(fe,ve,Ae,ze,Ce=16){return fe+Ae>me.x-Ce&&fe<me.x+n+Ce&&ve+ze>me.y-Ce&&ve<me.y+a+Ce}};return me}function Ip(e){let t=new Map;return{name:e,register(n,a){t.set(n,a)},get(n){return t.get(n)},has(n){return t.has(n)},types(){return[...t.keys()]},unregister(n){return t.delete(n)},clear(){t.clear()},create(n,...a){let r=t.get(n);if(r===void 0)throw new Error(`${e} registry: unknown type "${n}" (registered: ${[...t.keys()].join(", ")||"none"})`);if(typeof r=="function")return r(...a);if(r&&typeof r.create=="function")return r.create(...a);throw new Error(`${e} registry: "${n}" has no factory`)}}}var PM=Ip("entity");o0();Ya();var Wn=(e,t)=>e[t<=0?0:t>=e.length-1?e.length-1:t|0];function wl(e,t,n){if(n<=0)return e;if(n>=1)return t;let a=e*4096+Math.round(n*4095),r=t,o=Zh.get(r);o||(o=new Map,Zh.set(r,o));let s=o.get(a);if(s===void 0){let i=$n(e),l=$n(t);s=Kr(Gr(i[0],l[0],n),Gr(i[1],l[1],n),Gr(i[2],l[2],n)),o.set(a,s)}return s}var Zh=new Map;var yo=.05,zi=7,Mo=.64,Li=.94,qh=.03,wo=1e-9,Ni=["FRONT","HERO","ACTOR","SURFACE","PROP","WALL"],Up=[{name:"fore",z:.14,parallax:1.1},{name:"near",z:.06,parallax:1.25}],Z0=e=>Math.round(e*1e4)/1e4,go=e=>typeof e=="number"?Jn(e).map(Z0):[Z0(e[0]),Z0(e[1]),Z0(e[2])],Ja=(e,t,n)=>[Z0(e[0]+(t[0]-e[0])*n),Z0(e[1]+(t[1]-e[1])*n),Z0(e[2]+(t[2]-e[2])*n)],Qa=e=>.2126*e[0]+.7152*e[1]+.0722*e[2],Cp=e=>e<=.04045?e/12.92:Math.pow((e+.055)/1.055,2.4),Dp=e=>e<=.0031308?e*12.92:1.055*Math.pow(e,1/2.4)-.055,Ar=Object.freeze({floor:Object.freeze({near:.1,far:.42}),hue:.5,form:.5,keepShade:.5}),$h=Object.freeze({near:.14,far:.5}),Pp=.18,bo=Object.freeze({sun:Object.freeze({shadowStrength:1,shadowLength:120,farShadowAir:.35,cast:Object.freeze({enabled:!0,dist:160}),cookie:Object.freeze({kind:"cloud",contrast:.34,scale:240,coverage:.6,softness:.5,speed:6,wind:Object.freeze([1,.2]),fps:6,far:0,aspect:1.5,farAspect:3})}),shafts:Object.freeze({enabled:!0,intensity:.6,levels:3,sky:.15,streak:Object.freeze({contrast:.3})})});function Jh(e={}){let t=typeof e.planes=="number"||e.planes==null?Array.from({length:e.planes??3},()=>({})):e.planes,n=t.length;if(n<1||n>zi)throw new Error(`layerStack: 1 to ${zi} background planes (got ${n})`);let a=n<=5?.68:n===6?.66:Mo,r=n<=6?.92:Li,o=[],s=new Map,i=t.map((v,R)=>{let z=Z0(typeof v.z=="number"?v.z:typeof v.depth=="number"?Mo+(Li-Mo)*v.depth:n===1?.8:a+(r-a)*R/(n-1)),D=String(v.name??`bg${R+1}`);if(!(z>=Mo-wo&&z<=Li+wo))throw new Error(`layerStack: plane "${D}" z ${z} is outside ${Mo} \u2026 ${Li}`);let Q={name:D.toLowerCase(),band:D.toUpperCase(),z,parallax:v.parallax??NaN,haze:v.haze??NaN,color:v.color!=null?go(v.color):[],hex:0,slot:"bg1",detail:v.detail??NaN,floor:0};return typeof v.floor=="number"&&s.set(Q,v.floor),Q}).sort((v,R)=>v.z-R.z);for(let v=0;v<n;v++){let R=i[v],z=i[v-1];if(z&&R.z-z.z<yo-wo)throw new Error(`layerStack: planes "${z.name}" (z ${z.z}) and "${R.name}" (z ${R.z}) are closer than ${yo}`);if(Number.isNaN(R.parallax)&&(R.parallax=Math.min(15,Math.max(1,Math.round((.75-(R.z-.68)*(.5/.24))*16)))/16,z&&R.parallax>=z.parallax&&(R.parallax=Math.max(1/32,z.parallax-1/16))),!(R.parallax>0&&R.parallax<1))throw new Error(`layerStack: plane "${R.name}" parallax must be in (0, 1)`);R.slot=v===0?"bg1":v===1?"bg2":"bg3",Number.isNaN(R.detail)&&(R.detail=Z0(1-.6*(n>1?v/(n-1):.5)))}let l=typeof e.near=="number"||e.near==null?Up.slice(0,Math.max(0,Math.min(2,e.near??1))):e.near,c=String(e.play??"SURFACE").toUpperCase();if(!Ni.includes(c))throw new Error(`layerStack: play must be one of ${Ni.join(", ")}`);let f={};for(let v of Ni)f[v]=Xr[v];let h=(v,R,z)=>{let D=v.toUpperCase();if(D in f||D==="SKY")throw new Error(`layerStack: layer name "${v}" is taken`);return f[D]={z:R,parallax:z},D},u=[];for(let v of l){if(!(v.z>0&&v.z<Xr.FRONT.z-yo+wo&&v.parallax>1))throw new Error(`layerStack: near plane "${v.name}" needs z < 0.25 and parallax > 1`);u.push(h(v.name,v.z,v.parallax))}for(let v of i)u.push(h(v.name,v.z,v.parallax));u.push(c),f.SKY={z:1,parallax:typeof e.sky=="object"&&e.sky.parallax||Xr.SKY.parallax},e.sky&&u.push("SKY");let d=Vr(f),p=Vh(d,u,{play:c});for(let v=1;v<p.length;v++)if(p[v-1].z-p[v].z<yo-wo)throw new Error(`layerStack: layers "${p[v-1].name}" and "${p[v].name}" are closer than ${yo} in z`);let g=p.length-1;1+g>It&&o.push(`layerStack: ${g} parallax layers, the renderer scrolls ${It-1} on their own (MAX_CLS ${It}): the farthest will move with the play plane`);let y=typeof e.haze=="string"?{preset:e.haze}:e.haze||{};if(y.preset!=null&&y.preset!=="day")throw new Error(`layerStack: haze preset "${y.preset}" (known: 'day')`);let M=y.preset==="day";for(let v of["color","near"]){let R=y[v];typeof R=="number"&&!Number.isInteger(R)&&o.push(`layerStack: haze.${v} is a COLOUR (0xRRGGBB or linear [r, g, b]); ${R} reads as black. Shares are haze.from / haze.to`)}let S=go(y.color??[.52,.52,.52]),x=y.near!=null?go(y.near):Ja([0,0,0],S,.4),m=i[0].z,b=i[n-1].z,w=(v,R)=>{let z=.46;if(n>1&&v<R){let D=Math.sqrt(Math.log(1-v)/Math.log(1-R));z=Math.min(m-.02,Math.max(0,(m-D*b)/(1-D)))}return Z0(z)},E=(v,R)=>Math.min(1,Math.max(0,(v-R)/(1-R))),C=(v,R)=>Math.min(.97,Math.max(.005,Cp(Math.min(1,Math.max(0,v)))/Math.max(R,1e-4))),F=y.floor??(M?Ar.floor:null),H=F==null?null:typeof F=="number"?{near:F,far:F}:{near:F.near??Ar.floor.near,far:F.far??Ar.floor.far},j=Math.min(.97,Math.max(.01,y.to??.7)),W=Math.min(j,Math.max(.005,y.from??j*.34));if(H){let v=Qa(S),R=v;for(let z=0;z<4;z++){y.to==null&&(j=Math.max(.01,C(H.far,R))),y.from==null&&(W=Math.min(j,C(n>1?H.near:H.far,v)));let D=w(W,j);v=Qa(Ja(x,S,E(m,D))),R=Qa(Ja(x,S,E(b,D)))}}let G=w(W,j),$=v=>E(v,G),te=Z0(-Math.log(1-j)/(2*$(b)*$(b))),Y=(v,R)=>Z0(-Math.log(1-v)/(2*$(R)*$(R))),ee={};for(let v=0;v<n;v++){let R=i[v],z=$(R.z),D=v<2||n===3,Q=s.get(R)??NaN;(!Number.isNaN(R.haze)||R.color.length>0||!Number.isNaN(Q))&&!D&&(o.push(`layerStack: plane "${R.name}" shares the bg3 haze slot with the planes behind bg2: its own haze / color is ignored`),R.haze=NaN,R.color=[],Q=NaN),R.color.length||(R.color=Ja(x,S,z)),R.haze=Z0(Number.isNaN(R.haze)?Number.isNaN(Q)?1-Math.exp(-2*te*z*z):C(Q,Qa(R.color)):Math.min(.97,Math.max(0,R.haze))),R.hex=Ts(R.color),R.floor=Z0(Dp(R.haze*Qa(R.color))),D&&(ee[R.slot]={density:Y(R.haze,R.z),color:R.color})}let K={},k=typeof y.keepShade=="number"?Math.min(1,Math.max(0,y.keepShade)):M?Ar.keepShade:null;if(e.fog!==!1&&(K.fog={...M?{hue:Ar.hue,form:Ar.form}:{},...k!=null?{keepShade:k}:{},...e.fog||{},density:te,start:G,near:x,far:S,layers:ee}),e.ambient){let v=go(e.ambient.from),R=go(e.ambient.to),z=D=>n>1?D/(n-1):1;K.ambient={bg1:Ja(v,R,z(0))},n>1&&(K.ambient.bg2=Ja(v,R,z(1))),n>2&&(K.ambient.bg3=Ja(v,R,(z(2)+1)/2))}let _=v=>{let R=String(v).toUpperCase(),z=d.Z[R];if(typeof z!="number")throw new Error(`layerStack: no layer "${v}"`);return Ni.includes(R)?[d.playMin,d.behind]:[z-qh,Math.min(1,z+qh)]},T=(v,R)=>{let z=_(v),D=_(R),Q=z[1]<=D[1]?z:D,de=Q===z?D:z,we=(Q[1]+de[0])/2,Se=de[0]-Q[1]>=.01;return{zNear:Z0(Se?Q[1]:we-.005),zFar:Z0(Se?de[0]:we+.005)}},L=e.light??(M?"day":!1);if(typeof L=="string"&&L!=="day")throw new Error(`layerStack: light preset "${L}" (known: 'day')`);if(L){let v=typeof L=="object"?L:{},R={};if(v.shadows!==!1){let z={...bo.sun,...v.shadows||{}};for(let D in z)D!=="cookie"&&D!=="cast"&&(R[D]=z[D]);R.cast={...bo.sun.cast,...v.shadows&&v.shadows.cast||{}}}if(v.cookie!==!1&&(R.cookie={...bo.sun.cookie,...v.cookie||{}},R.cookie.wind=[R.cookie.wind[0],R.cookie.wind[1]],R.cookie.far>0&&R.cookie.kind!=="cloud"&&(o.push(`layerStack: light.cookie.far ${R.cookie.far} with a dapple cookie would boil over the planes behind the play plane (not rigid): held at 0. kind: 'cloud' lies in each plane's own px and may`),R.cookie.far=0)),Object.keys(R).length&&(K.sun=R),v.shafts!==!1){let z={...bo.shafts,...v.shafts||{}};z.streak={...bo.shafts.streak,...v.shafts&&v.shafts.streak||{}};let D=n>1?T(i[0].name,i[Math.min(2,n-1)].name):T(c,i[0].name);z.zNear==null&&(z.zNear=D.zNear),z.zFar==null&&(z.zFar=D.zFar),K.shafts=z}}let V=y.limit,U=V===!1?null:typeof V=="number"?{near:V,far:V}:{near:(V&&V.near)??$h.near,far:(V&&V.far)??$h.far},I=!1,P=v=>{if(I||!U||e.fog===!1)return"";I=!0;let R=[];for(let D=0;D<n;D++){let Q=i[D],de=n>1?U.near+(U.far-U.near)*D/(n-1):U.far;Q.floor>de+.005&&R.push(`${Q.name} ${Q.floor.toFixed(2)} (limit ${de.toFixed(2)}, haze ${Math.round(Q.haze*100)} %)`)}if(!R.length)return"";let z=`layerStack: ${v}: the haze lifts black to ${R.join(", ")} (sRGB 0..1). Nothing on those planes shows darker, so the picture loses its dark end and reads washed out. Fit the shares to a floor (haze: { preset: 'day', color } or haze.floor: { near, far }), lower haze.from / haze.to, give a plane its own floor, or darken haze.near; haze.limit / haze.daylight: false silence this`;return o.push(z),z};if((y.daylight===!0||M&&y.daylight!==!1)&&P("daylight haze"),!e.quiet)for(let v of o)console.warn(v);return{layers:p,depth:d,env:K,planes:i,warnings:o,tone(v,R,z=.5){let D=i.find(Q=>Q.name===String(v).toLowerCase());return D?wl(R,D.hex,Math.min(1,D.haze*z)):(_(v),R)},between:T,apply(v){let R=v;K.fog&&(R.fog={...R.fog||{},...K.fog}),K.ambient&&(R.ambient={...R.ambient||{},...K.ambient});let z=[],D=we=>typeof we=="object"&&we!==null?JSON.stringify(we):String(we),Q=(we,Se,Te,ye=[])=>{let oe=Se&&typeof Se=="object"?Se:{},be={...we,...oe};for(let ne in we){if(ye.includes(ne)){be[ne]=we[ne]&&typeof we[ne]=="object"?Q(we[ne],oe[ne],`${Te}.${ne}`):oe[ne]??we[ne];continue}oe[ne]!==void 0&&D(oe[ne])!==D(we[ne])&&z.push(`${Te}.${ne} ${D(oe[ne])} (stack: ${D(we[ne])})`)}return be};if(K.sun&&(R.sun=Q(K.sun,R.sun,"sun",["cookie","cast"])),K.shafts&&(R.shafts=Q(K.shafts,R.shafts,"shafts",["streak"])),z.length){let we=`layerStack.apply: the env's own values are kept where it sets them: ${z.join(", ")}. The stack's light preset does not replace an explicit field; drop it from the env to take the stack's, or pass it to layerStack({ light }) to say it once`;o.includes(we)||(o.push(we),e.quiet||console.warn(we))}let de=R.sky;if(y.daylight!==!1&&de&&de.top&&de.bottom&&de.top.length>=3&&de.bottom.length>=3){let we=.5*(Qa(de.top)+Qa(de.bottom))*(typeof de.gain=="number"?de.gain:1);if(we>=Pp){let Se=P(`a daylight env (sky luma ${we.toFixed(2)})`);Se&&!e.quiet&&console.warn(Se)}}return v}}}o0();var ew=Object.freeze([1,.75,.5]);var tw=new Float32Array(2);nt();Na();gr();Bn();var jp=256,fw=Object.freeze(["flat","plane","round","relief"]),hw=Object.freeze(["sphere","dome","cylinder","cylinderX","cone"]),uw=Object.freeze(["courses","boards","panels","tiles","scales","weave","clumps","streaks","cells","grain","marks","none"]),dw=Object.freeze(["move","turn","warp","flow","cycle","flicker"]),pw=Object.freeze(["wind","wave","ripple","noise","pulse","disturb"]),mw=Object.freeze(["mass","opening","accent","light"]),xw=Object.freeze(["wobble","chip","scallop","step"]),Qh=7,Bp=1.5,eu=.025,tu=.04,nu=12,au=.7;var hn=e=>typeof e=="number"&&Number.isFinite(e),er=e=>Array.isArray(e)&&e.length===2&&hn(e[0])&&hn(e[1]),Ca=e=>Number.isInteger(e)&&e>=0&&e<=16777215,Tr=e=>hn(e)&&e>=0&&e<=1;function En(e){if(!e||typeof e!="object")return null;if(Array.isArray(e.box)&&e.box.length===4&&e.box.every(hn))return e.box.slice();if(Array.isArray(e.outline)&&e.outline.length>=3&&e.outline.every(er)){let t=1/0,n=1/0,a=-1/0,r=-1/0;for(let o of e.outline)o[0]<t&&(t=o[0]),o[1]<n&&(n=o[1]),o[0]>a&&(a=o[0]),o[1]>r&&(r=o[1]);return[t,n,a-t,r-n]}return null}function gl(e){let t=(e.planes||[]).filter(i=>i&&typeof i.name=="string"&&hn(i.depth)),n=t.find(i=>i.name==="sky")||null,a=t.filter(i=>i!==n),r=a.find(i=>i.depth===0)||null,o=a.filter(i=>i.depth>0).sort((i,l)=>i.depth-l.depth).slice(0,zi),s=a.filter(i=>i.depth<0).sort((i,l)=>l.depth-i.depth).slice(0,2);return{sky:n,play:r,back:o,front:s}}function Gp(e){let{sky:t,back:n,front:a}=gl(e),r=n.length?n:[{name:"bg1",depth:.5}],o=r.length,s=r.map((f,h)=>{let u={name:f.name,depth:o===1?.55:.12+.88*h/(o-1)};return hn(f.parallax)&&f.parallax>0&&f.parallax<1&&(u.parallax=f.parallax),u}),i=a.map((f,h)=>({name:f.name,z:h===0?.14:.06,parallax:hn(f.parallax)&&f.parallax>1?f.parallax:h===0?1.1:1.25})),l=e.light&&e.light.haze||{},c={};return Ca(l.color)&&(c.color=l.color),Tr(l.to)&&(c.to=Math.min(.97,Math.max(.01,l.to))),Tr(l.from)&&(c.from=Math.min(c.to??.7,Math.max(.005,l.from))),{planes:s,near:i,sky:!!t,haze:c,quiet:!0,...e.tones==="seen"?{fog:!1}:{}}}var Oi=e=>{let t=e/255;return t<=.04045?t/12.92:Math.pow((t+.055)/1.055,2.4)},kr=e=>[Oi(e>>16&255),Oi(e>>8&255),Oi(e&255)];function Sr(e,t){let n=e.material||{},a=Array.isArray(n.ramp)?n.ramp:t[n.ramp];return a&&a.length?a[Math.max(0,Math.min(a.length-1,Number.isInteger(n.body)?n.body:a.length>>1))]:Ca(e.tone)?e.tone:8421504}function Hp(e,t,n,a){if(a[0]=0,a[1]=0,!!e){if(e.kind==="plane")a[1]=-Math.sin((e.pitch||0)*Math.PI/180)*.9,a[0]=-Math.sin((e.yaw||0)*Math.PI/180)*.9;else if(e.kind==="round"){let r=e.of||"sphere",o=e.bands>1?e.bands:5,s=i=>(Math.min(o-1,Math.floor(i*o))+.5)/o*2-1;r!=="cylinderX"&&(a[0]=s(t)*.9),r==="sphere"||r==="cylinderX"?a[1]=s(n)*.9:r==="dome"&&(a[1]=-(1-Math.min(1,Math.floor(n*o)/o))*.9)}}}function bl(e,t={}){if(!e||!er(e.size))throw new Error("blockoutScene: the plan has no size (run validatePlan)");let n=t.view??[e.size[0],e.size[1]],a=dt(n),r=er(e.scene)?e.scene:e.size,o=Math.max(n[0],Math.round(r[0]/e.size[0]*n[0])),s=Math.max(n[1],Math.round(r[1]/e.size[1]*n[1])),i=Math.min(n[0],n[1]),l=t.seed??e.seed??1,{sky:c,play:f,back:h,front:u}=gl(e);if(!f)throw new Error("blockoutScene: the plan has no play plane (a plane with depth 0)");let d=Jh(Gp(e)),p={[f.name]:d.layers.find(X=>X.finish)?.name??"surface"};for(let X of h)p[X.name]=X.name.toLowerCase();h.length||(p.bg1="bg1");for(let X of u)p[X.name]=X.name.toLowerCase();c&&(p.sky="sky");let g=e.palette&&e.palette.ramps||{},y=[...d.warnings],M=(e.shapes||[]).filter(X=>X&&p[X.plane]&&X.shape),S=t.figures===!1?M.filter(X=>X.figure!==!0):M,x=new Map;if(c&&e.tones!=="seen")for(let X of S)Wp(X)&&x.set(X.id,Xp(X,g));let m=e.light&&e.light.key&&hn(e.light.key.azimuth)?e.light.key.azimuth*Math.PI/180:null,b=m===null?void 0:[Math.cos(m),-Math.sin(m)],w=[0,0],E={};for(let X of h)E[X.name]=d.planes.find(ce=>ce.name===X.name.toLowerCase())?.detail??1;let C=(X,ce,Ee,me)=>{let fe=me.shape,ve=En(fe);if(!ve)return;let Ae=ft=>ft*ce.w,ze=ft=>ft*ce.h,Ce=Math.round(Ae(ve[0])),J=Math.round(ze(ve[1])),Ne=Math.round(Ae(ve[0]+ve[2])),ie=Math.round(ze(ve[1]+ve[3])),q=Sr(me,g),qe=me.material||{},et=me.form||null,Je=Math.max(1,Ne-Ce),$e=Math.max(1,ie-J);ce.brush({emis:qe.emis?Math.round(qe.emis):0,nx:0,ny:0,mat:qe.light||0});let ot=et&&(et.kind==="plane"||et.kind==="round")?Zp(ce,Ce,J,Je,$e):null;if(Array.isArray(fe.outline)?ce.poly(fe.outline.map(ft=>[Ae(ft[0]),ze(ft[1])]),q):fe.kind==="ellipse"?ce.ellipse((Ce+Ne)/2,(J+ie)/2,Je/2,$e/2,q):ce.rect(Ce,J,Je,$e,q),ot)for(let ft=Math.max(0,J);ft<Math.min(ce.h,ie);ft++)for(let st=Math.max(0,Ce);st<Math.min(ce.w,Ne);st++){let vt=(ft*ce.w+st)*4,xt=((ft-J)*Je+(st-Ce))*4;ce.aux[vt]===0||(ce.albedo[vt]<<16|ce.albedo[vt+1]<<8|ce.albedo[vt+2])!==q||ot[xt+3]!==0&&(ot[xt]<<16|ot[xt+1]<<8|ot[xt+2])===q||(Hp(et,(st-Ce+.5)/Je,(ft-J+.5)/$e,w),ce.setNormal(st,ft,w[0],w[1]))}},F=[],H=[...c?[c]:[],...h.slice().reverse(),f,...u];for(let X of H){let ce=p[X.name],Ee=S.filter(me=>me.plane===X.name);Ee.length&&(Ee.sort((me,fe)=>{let ve=En(me.shape),Ae=En(fe.shape);return(Ae?Ae[2]*Ae[3]:0)-(ve?ve[2]*ve[3]:0)}),F.push({name:`plan:${X.name}`,paint:me=>{let fe=me.layers[ce];if(!fe){me.warn(`blockout: no layer "${ce}" for plane "${X.name}"`);return}let ve=me.defs[ce],Ae=X===f||u.includes(X),ze=[0,0,fe.w,fe.h];for(let Ce of Ee){let J=Ce.material||{},ie=(Ce.role==="light"||Ce.role==="opening"||J.emis>0||Ce.figure===!0)&&J.cast!=="none"?{...J,cast:"none"}:J;fe.brush({z:ve.z,occ:Ae?ie.cast==="slab"?255:ie.cast==="form"?jn:0:0,emis:0,nx:0,ny:0});let q=x.get(Ce.id);if(q){Vp(fe,En(Ce.shape),q,i,l);continue}if(t.paint)try{let qe=t.paint,et={short:i,seed:l+F.length*131+Ee.indexOf(Ce)},Je=qe.shapeOf(Ce.shape,ze,et),$e=qe.formOf(Ce.form||{kind:"flat"},ze,{...et,shape:Je,light:b}),Xe=qe.materialOf(ie.ramp!=null?ie:{...ie,ramp:[Sr(Ce,g)]},g,{...et,detail:E[X.name]});qe.paintSurface(fe,Je,$e,Xe,{z:ve.z,ztest:!1});continue}catch(qe){me.warn(`blockout: shape "${Ce.id}" fell back to a flat fill (${qe.message})`)}C(me,fe,ce,Ce)}fe.brush({z:ve.z,occ:0,emis:0,nx:0,ny:0,mat:0})}}))}let j=e.light||{},W=j.key||null,G={};if(W&&hn(W.azimuth)){let X=Ee=>Math.round(Ee*1e4)/1e4,ce=$s({azimuth:W.azimuth,elevation:hn(W.elevation)?W.elevation:45,behind:!!W.behind,color:kr(Ca(W.color)?W.color:16777215).map(X),intensity:hn(W.intensity)?W.intensity:1,unit:a});G.sun=ce.sun,ce.rim&&(G.rim=ce.rim)}if(j.fill&&Tr(j.fill.near)&&Tr(j.fill.far)){let X=Ca(j.haze&&j.haze.color)?kr(j.haze.color):[1,1,1],ce=Math.max(X[0],X[1],X[2],.001),Ee=me=>X.map(fe=>Math.round(Oi(me*255)*(.5+.5*(fe/ce))*1e4)/1e4);G.ambient={near:Ee(j.fill.near),far:Ee(j.fill.far)}}let $=c?S.filter(X=>X.plane==="sky"):[];if($.length){let X=$.slice().sort((me,fe)=>(En(me.shape)||[0,0])[1]-(En(fe.shape)||[0,0])[1]),ce=x.get(X[0].id),Ee=x.get(X[X.length-1].id);G.sky={top:kr(ce?ce[0]:Sr(X[0],g)),bottom:kr(Ee?Ee[Ee.length-1]:Sr(X[X.length-1],g))}}let te={};for(let X of d.layers){let ce=Array.isArray(X.parallax)?X.parallax:[X.parallax,X.parallax];te[X.name]=[Math.round(n[0]+(o-n[0])*ce[0]),Math.round(n[1]+(s-n[1])*ce[1])]}let Y=X=>(te[X]||[o,s])[0],ee=X=>(te[X]||[o,s])[1],K=(X,ce,Ee,me)=>{let fe=0,ve=1/0,Ae=Y(p[X.plane]),ze=ee(p[X.plane]);for(let Ce of S){let J=Ce.material&&Ce.material.emis,Ne=Ce.plane===X.plane&&J>0?En(Ce.shape):null;if(!Ne)continue;let ie=Math.max(Ne[0]*Ae-ce,0,ce-(Ne[0]+Ne[2])*Ae),q=Math.max(Ne[1]*ze-Ee,0,Ee-(Ne[1]+Ne[3])*ze),qe=Math.hypot(ie,q);qe<=me&&qe<ve&&(ve=qe,fe=Math.round(J))}return fe},k=(j.lamps||[]).filter(X=>p[X.plane]&&hn(X.x)&&hn(X.y)).map(X=>{let ce=Math.round(X.x*Y(p[X.plane])),Ee=Math.round(X.y*ee(p[X.plane])),me=Math.max(2,Math.round((X.radius||.15)*i)),fe=K(X,ce,Ee,me);return{x:ce,y:Ee,layer:p[X.plane],color:Ca(X.color)?X.color:16777215,radius:me,...fe?{emis:fe}:{}}}),_=(j.mirrors||[]).filter(X=>p[X.plane]&&hn(X.line)).map(X=>({axis:X.axis==="x"?"x":"y",line:Math.round(X.line*(X.axis==="x"?Y(p[X.plane]):ee(p[X.plane]))),layer:p[X.plane]})),T=(X,ce="")=>{let Ee=ce?Y(ce):o,me=ce?ee(ce):s;return[Math.round(X[0]*Ee),Math.round(X[1]*me),Math.max(1,Math.round(X[2]*Ee)),Math.max(1,Math.round(X[3]*me))]},L=new Map(S.map(X=>[X.id,X])),V=(e.motion||[]).filter(X=>L.has(X.shape)).map(X=>{let ce=L.get(X.shape);return{shape:X.shape,layer:p[ce.plane],op:X.op,field:X.field??null,amp:Math.max(1,Math.round((X.amp??.006)*i)),period:X.period??null,box:T(En(ce.shape)||[0,0,1,1],p[ce.plane])}}),U=(e.regions||[]).filter(X=>X&&Array.isArray(X.box)).map(X=>({name:X.name,shape:X.shape??null,box:T(X.box)})),I=M.filter(X=>X.figure===!0&&En(X.shape)).map(X=>({id:X.id,layer:p[X.plane],box:T(En(X.shape),p[X.plane])})),P=new Set;for(let X of e.palette&&e.palette.colors||[])Ca(X)&&P.add(X);for(let X of Object.values(g))if(Array.isArray(X))for(let ce of X)Ca(ce)&&P.add(ce);for(let X of x.values())for(let ce of X)P.add(ce);let v=jp-Math.max(0,t.spare??40),R=G.ambient||{near:[.1,.1,.1],far:[.1,.1,.1]},z=G.sun?G.sun.color.map(X=>X*(G.sun.intensity??1)*1.75):null,D=new Map(d.planes.map(X=>[X.name,X])),Q=new Map,de=[],we=[],Se=[],Te=new Set,ye=[0,0,0],oe=(X,ce,Ee,me,fe,ve)=>{let Ae=`${ce}|${Ee}|${me}|${fe?fe.haze:0}|${ve}`;if(Te.has(Ae))return;Te.add(Ae);let ze=z?nu:1,Ce=me?nu:1;for(let J of ce){let Ne=kr(J);for(let ie=0;ie<ze;ie++)for(let q=0;q<Ce;q++){let qe=ze>1?(ie/(ze-1))**3:0,et=Ce>1?(q/(Ce-1))**3:0,Je=0;for(let ot=0;ot<3;ot++)ye[ot]=Ne[ot]*(Ee[ot]+(z?z[ot]*qe:0)+(me?me[ot]*et:0)),ye[ot]>Je&&(Je=ye[ot]);if(Je>au)for(let ot=0;ot<3;ot++)ye[ot]*=au/Je;if(fe)for(let ot=0;ot<3;ot++)ye[ot]+=(fe.color[ot]-ye[ot])*fe.haze;let $e=js(ye),Xe=Q.get($e);Xe===void 0?(Q.set($e,de.length),de.push($e),we.push(ve),Se.push(X)):we[Xe]<ve&&(we[Xe]=ve,Se[Xe]=X)}}};for(let X of S){let ce=X.material||{},Ee=X.plane,me=p[Ee],fe=En(X.shape);if(Ee==="sky"||!fe||ce.light&&ce.light.unlit||ce.emis>0||u.some(Xe=>Xe.name===Ee))continue;let ve=Array.isArray(ce.ramp)?ce.ramp:g[ce.ramp],Ae=ve?Math.max(0,Math.min(ve.length-1,Number.isInteger(ce.body)?ce.body:ve.length>>1)):0,ze=ve&&ve.length?ve.slice(Math.max(0,Ae-2),Ae+3).filter(Ca):[Sr(X,g)];if(!ze.length)continue;let Ce=Ee===f.name?null:D.get(me),J=Ce&&e.tones!=="seen"&&Ce.haze>0?Ce:null,Ne=(Ee===f.name?1:.7)*(fe[2]*fe[3]<.01?.8:1),ie=Ee===f.name?R.near:R.far,[q,qe,et,Je]=T(fe,me),$e=!1;for(let Xe of k){if(Xe.layer!==me)continue;let ot=Math.max(q-Xe.x,0,Xe.x-(q+et)),ft=Math.max(qe-Xe.y,0,Xe.y-(qe+Je));ot*ot+ft*ft>=Xe.radius*Xe.radius||($e=!0,oe(X.id,ze,ie,kr(Xe.color).map(st=>st*Bp),J,Ne))}$e||oe(X.id,ze,ie,null,J,Ne)}let be=de.length,ne=new Float64Array(be),he=new Float64Array(be),ge=new Float64Array(be),_e=new Float64Array(be).fill(1/0);for(let X=0;X<be;X++){let ce=$n(de[X]);ne[X]=ce[0],he[X]=ce[1],ge[X]=ce[2]}let Ie=X=>{let ce=$n(X);for(let Ee=0;Ee<be;Ee++){let me=(ne[Ee]-ce[0])**2+(he[Ee]-ce[1])**2+(ge[Ee]-ce[2])**2;me<_e[Ee]&&(_e[Ee]=me)}};for(let X of P)Ie(X);for(;;){let X=-1,ce=eu*eu;for(let Ee=0;Ee<be;Ee++){let me=_e[Ee]*we[Ee]*we[Ee];me>ce&&(ce=me,X=Ee)}if(X<0)break;if(P.size>=v){let Ee=0,me=-1;for(let fe=0;fe<be;fe++)_e[fe]>Ee&&(Ee=_e[fe],me=fe);Math.sqrt(Ee)>tu&&y.push(`blockout: the palette is full (${P.size} of ${v} colours): a lit tone of shape "${Se[me]}" is left ${Math.sqrt(Ee).toFixed(3)} (Oklab) from its nearest entry, far enough to snap to another hue (${tu} at most); merge ramps in the plan or lower \`spare\``);break}P.add(de[X]),Ie(de[X])}let{start:Ue,first:Ye}=Kp(e,n);return{stack:d,stages:F,size:[o,s],view:n,seed:l,env:G,key:W,layerOf:p,layerBox:te,lamps:k,mirrors:_,motion:V,regions:U,figures:I,colors:[...P],start:Ue,first:Ye,warnings:y}}function Kp(e,t){let n=t??e.size,a=er(e.scene)?e.scene:e.size,r=Math.max(n[0],Math.round(a[0]/e.size[0]*n[0])),o=Math.max(n[1],Math.round(a[1]/e.size[1]*n[1])),s=er(e.start)&&Tr(e.start[0])&&Tr(e.start[1]),i=s?e.start:[0,1],l=Math.max(0,Math.min(r-n[0],Math.round(i[0]*r-n[0]/2))),c=Math.max(0,Math.min(o-n[1],Math.round(i[1]*o-n[1]/2)));return{size:[r,o],start:s?[Math.round(i[0]*r),Math.round(i[1]*o)]:[l+(n[0]>>1),c+(n[1]>>1)],first:[l,c,n[0],n[1]]}}function Wp(e){let t=e.shape,n=e.material||{};return e.plane==="sky"&&t&&Array.isArray(t.box)&&t.kind!=="ellipse"&&!t.edge&&!(n.emis>0)&&(!e.form||e.form.kind==="flat")&&(!n.pattern||n.pattern.kind==="none")}function Xp(e,t){let n=e.material||{},a=Array.isArray(n.ramp)?n.ramp:t[n.ramp],r=Sr(e,t);if(!a||a.length<2)return[r];let o=a.length,s=Math.max(0,Math.min(o-1,Number.isInteger(n.body)?n.body:o>>1)),i=$n(r),l=$n(a[Math.max(0,s-1)]),c=$n(a[Math.min(o-1,s+1)]),f=[];for(let h=0;h<Qh;h++){let u=h/(Qh-1)*2-1,d=u<0?l:c,p=Math.abs(u)*.6,g=Kr(i[0]+(d[0]-i[0])*p,i[1]+(d[1]-i[1])*p,i[2]+(d[2]-i[2])*p);f[f.length-1]!==g&&f.push(g)}return f}function Vp(e,t,n,a,r){let o=Math.max(0,Math.round(t[0]*e.w)),s=Math.min(e.w,Math.round((t[0]+t[2])*e.w)),i=Math.max(0,Math.round(t[1]*e.h)),l=Math.min(e.h,Math.round((t[1]+t[3])*e.h)),c=n.length;if(c<2||l-i<c*3){e.rect(o,i,s-o,l-i,n[c>>1]);return}let f=(l-i)/c,h=Math.min(f*.3,a*.02),u=2*Math.PI/(a*1.3),d=r%97*.37;for(let p=o;p<s;p++){let g=i;for(let y=0;y<c;y++){let M=Math.sin(p*u+y*1.7+d)+.5*Math.sin(p*u*2.3+y*2.9+d),S=y===c-1?l:Math.max(g,Math.min(l,Math.round(i+f*(y+1)+h*M)+(p+y&1)));S>g&&e.rect(p,g,1,S-g,n[y]),g=S}}}function ru(e,t,n={}){if(!e||!er(e.size))throw new Error("planGrid: the plan has no size (run validatePlan)");let a=t??e.size,r=er(e.scene)?e.scene:e.size,o=Math.max(a[0],Math.round(r[0]/e.size[0]*a[0])),s=Math.max(a[1],Math.round(r[1]/e.size[1]*a[1])),i=Math.ceil(o/8),l=Math.ceil(s/8),{play:c}=gl(e),f=Array.from({length:l},()=>new Array(i).fill("."));for(let u of e.shapes||[]){let d=u&&u.material,p=u&&En(u.shape);if(!p||!c||u.plane!==c.name||!d||d.cast!=="slab"||u.role==="light"||u.role==="opening"||u.figure===!0)continue;let g=u.shape,y=Math.max(0,Math.round(p[0]*o/8)),M=Math.max(0,Math.round(p[1]*s/8)),S=Math.min(i,Math.max(y+1,Math.round((p[0]+p[2])*o/8))),x=Math.min(l,Math.max(M+1,Math.round((p[1]+p[3])*s/8)));for(let m=M;m<x;m++)for(let b=y;b<S;b++){let w=(b+.5)*8/o,E=(m+.5)*8/s;(Array.isArray(g.outline)?Yp(g.outline,w,E):g.kind!=="ellipse"||((w-p[0]-p[2]/2)/(p[2]/2))**2+((E-p[1]-p[3]/2)/(p[3]/2))**2<=1)&&(f[m][b]="#")}}let h=Math.max(0,Math.min(i>>2,Math.round(n.ends??0)));for(let u=0;u<l;u++)for(let d=0;d<h;d++)f[u][d]="#",f[u][i-1-d]="#";if(n.slopes){let u=(d,p)=>d<0||d>=i||p<0||p>=l?"#":f[p][d];for(let d=1;d<l-1;d++)for(let p=1;p<i-1;p++)u(p,d)!=="."||u(p,d+1)!=="#"||u(p,d-1)!=="."||(u(p+1,d)==="#"&&u(p+1,d-1)==="."&&u(p-1,d)==="."?f[d][p]="/":u(p-1,d)==="#"&&u(p-1,d-1)==="."&&u(p+1,d)==="."&&(f[d][p]="\\"))}return yl(f.map(u=>u.join("")),{"/":[Ft.SLOPE_R,1],"\\":[Ft.SLOPE_L,1]},{seed:e.seed??1})}function Yp(e,t,n){let a=!1;for(let r=0,o=e.length-1;r<e.length;o=r++){let s=e[r],i=e[o];s[1]>n!=i[1]>n&&t<(i[0]-s[0])*(n-s[1])/(i[1]-s[1])+s[0]&&(a=!a)}return a}function Zp(e,t,n,a,r){let o=new Uint8Array(a*r*4);for(let s=0;s<r;s++)for(let i=0;i<a;i++){let l=t+i,c=n+s;if(l<0||c<0||l>=e.w||c>=e.h)continue;let f=(c*e.w+l)*4,h=(s*a+i)*4;o[h]=e.albedo[f],o[h+1]=e.albedo[f+1],o[h+2]=e.albedo[f+2],o[h+3]=e.aux[f]}return o}nt();nt();function ou(e,t,n,a){return n=Math.max(0,Math.round(n)),a=Math.max(0,Math.round(a)),{x:Math.round(e),y:Math.round(t),w:n,h:a,m:new Uint8Array(n*a),f:null}}function bn(e,t,n,a){let r=ou(e,t,n,a);return r.m.fill(1),r}function Ii(e,t,n,a,r){let o=ou(e,t,n,a);for(let s=0;s<o.h;s++)for(let i=0;i<o.w;i++){let l=r(o.x+i,o.y+s);o.m[s*o.w+i]=l>0?l>=255?255:l<1?1:l|0:0}return o}function iu(e,t,n,a=0,r=0){if(e.length<(t|0)*(n|0))throw new Error(`shapeMask: mask has ${e.length} px, needs ${(t|0)*(n|0)}`);return{x:Math.round(a),y:Math.round(r),w:t|0,h:n|0,m:e,f:null}}function su(e,t,n){let a=t-e.x,r=n-e.y;return a>=0&&r>=0&&a<e.w&&r<e.h?e.m[r*e.w+a]:0}function lu(e){if(e.f)return e.f;let t=e.w,n=e.h,a=t*n,r=e.m,o=new Uint16Array(a),s=6e4;for(let p=0;p<a;p++)o[p]=r[p]?s:0;let i=(p,g)=>p<0||g<0||p>=t||g>=n?0:o[g*t+p];for(let p=0;p<n;p++)for(let g=0;g<t;g++){let y=p*t+g;if(!o[y])continue;let M=Math.min(i(g-1,p)+3,i(g,p-1)+3,i(g-1,p-1)+4,i(g+1,p-1)+4);M<o[y]&&(o[y]=M)}let l=0,c=new Uint8Array(a);for(let p=n-1;p>=0;p--)for(let g=t-1;g>=0;g--){let y=p*t+g;if(!o[y])continue;let M=Math.min(i(g+1,p)+3,i(g,p+1)+3,i(g+1,p+1)+4,i(g-1,p+1)+4);M<o[y]&&(o[y]=M);let S=Math.min(255,Math.max(1,Math.round(o[y]/3)));c[y]=S,S>l&&(l=S)}let f=new Uint8Array(a),h=new Uint8Array(a),u=new Uint8Array(a),d=new Uint8Array(a);for(let p=0;p<n;p++)for(let g=0;g<t;g++){let y=p*t+g;r[y]&&(f[y]=Math.min(255,(p>0?f[y-t]:0)+1),u[y]=Math.min(255,(g>0?u[y-1]:0)+1))}for(let p=n-1;p>=0;p--)for(let g=t-1;g>=0;g--){let y=p*t+g;r[y]&&(h[y]=Math.min(255,(p<n-1?h[y+t]:0)+1),d[y]=Math.min(255,(g<t-1?d[y+1]:0)+1))}return e.f={dist:c,raw:o,up:f,dn:h,lf:u,rt:d,max:l},e.f}function cu(e){let t=lu(e),n=e.w,a=e.h,r=n*a,o=new Uint8Array(r);for(let u=0;u<r;u++)o[u]=e.m[u];let s=new Uint16Array(r);for(let u=0;u<r;u++)s[u]=o[u]?0:6e4;let i=(u,d)=>u<0||d<0||u>=n||d>=a?6e4:s[d*n+u];for(let u=0;u<a;u++)for(let d=0;d<n;d++){let p=u*n+d;s[p]&&(s[p]=Math.min(s[p],i(d-1,u)+3,i(d,u-1)+3,i(d-1,u-1)+4,i(d+1,u-1)+4))}let l=new Uint8Array(r);for(let u=a-1;u>=0;u--)for(let d=n-1;d>=0;d--){let p=u*n+d;s[p]&&(s[p]=Math.min(s[p],i(d+1,u)+3,i(d,u+1)+3,i(d+1,u+1)+4,i(d-1,u+1)+4),l[p]=Math.min(255,Math.max(1,Math.round(s[p]/3))))}let c=Math.ceil(n/4),f=Math.ceil(a/4),h=new Uint8Array(c*f);return{w:n,h:a,tw:c,th:f,solid:o,back:new Uint8Array(r),backTile:h,dist:t.dist,distOut:l,up:t.up,dn:t.dn,lf:t.lf,rt:t.rt,skyTile:new Float32Array(c*f).fill(1),roofTile:h,roofed:()=>0,sky:()=>1,tops:[],undersides:[],walls:[],slopes:[],ladders:[],corners:[],solidAt:(u,d)=>u<0||d<0||u>=n||d>=a?0:o[d*n+u],distAt:(u,d)=>u<0||d<0||u>=n||d>=a?0:t.dist[d*n+u]}}nt();Bn();nt();nt();Bn();nt();var _l=()=>({joint:0,corner:0,id:0,lx:0,ly:0,w:0,h:0,cx:0,cy:0,row:0,tall:0});function vl(e={}){let t=dt(e.unit),n=e.courses&&e.courses.length?e.courses.slice():[8,7,9,8,7,9].map(Y=>t.px(Y,2)),a=n.length,r=new Int32Array(a+1);for(let Y=0;Y<a;Y++)r[Y+1]=r[Y]+n[Y];let o=r[a],s=Math.max(4,e.joint??t.px(18)),i=Math.max(0,Math.min(s/2-1,e.jitter??t.px(5))),l=e.tall??.27,c=e.seed??0,f=e.chamfer!==!1,h=Math.max(1,e.mortar??1),u=_l(),d=0,p=0,g=0,y=1,M=0,S=1,x=0,m=0,b=0,w=0,E=0,C=0,F=0,H=0,j=(Y,ee)=>Y*s+Math.round((it(Y,ee,c+1)-.5)*2*i),W=Y=>it(Y,17,c)*s|0,G=(Y,ee)=>{let K=W(ee),k=Y+K,_=Math.floor(k/s),T=j(_,ee),L=j(_+1,ee);k<T?(_--,L=T,T=j(_,ee)):k>=L&&(_++,T=L,L=j(_+1,ee)),d=_,p=T-K,g=L-K},$=(Y,ee)=>l>0&&it(Y,ee,c+3)<l;function te(Y,ee){if(Y=Math.floor(Y),ee=Math.floor(ee),Y<y||Y>=M||ee<S||ee>=x){let U=Math.floor(ee/o),I=ee-U*o,P=a-1;for(;I<r[P];)P--;let v=U*a+P,R=U*o+r[P],z,D,Q=R,de=n[P],we,Se=v,Te=0;if((v&1)===0)G(Y,v),z=p,D=g,we=d,$(d,v)&&(Te=1,de+=n[(P+1)%a]);else{G(Y,v-1);let ye=d,oe=p,be=g;if($(ye,v-1)){Te=1,z=oe,D=be,we=ye,Se=v-1;let ne=n[(P-1+a)%a];Q=R-ne,de+=ne}else{G(Y,v),z=p,D=g,we=d;let ne=W(v-1),he=ye,ge=oe;for(;ge>z;){if(he--,$(he,v-1)){z=ge;break}ge=j(he,v-1)-ne}for(he=ye,ge=be;ge<D;){if(he++,$(he,v-1)){D=ge;break}ge=j(he+1,v-1)-ne}}}y=z,M=D,S=Q,x=Q+de,E=z,C=Q,F=D-z,H=de,m=it(we,Se,c+2),b=Se,w=Te}let K=Y-E,k=ee-C,_=F,T=H,L=K<h||k<h||_<4?1:0,V=0;return!L&&f&&_>=6&&(K===h||K===_-1)&&(k===h||k===T-1)&&(L=1,V=1),u.joint=L,u.corner=V,u.id=m,u.lx=K,u.ly=k,u.w=_,u.h=T,u.cx=E+_/2,u.cy=C+T/2,u.row=b,u.tall=w,u}return{at:te,cell:u,period:o}}function fu(e={}){let t=dt(e.unit),n=Math.max(2,e.width??t.px(5)),a=Math.max(6,e.length??t.px(34)),r=e.jitter??.45,o=e.gap??1,s=e.seed??0,i=e.nails!==!1,l={..._l(),nail:0},c=1e9,f=1,h=0,u=0,d=(g,y)=>Math.round(y*a+(it(y,g,s+5)-.5)*a*r)+(it(g,9,s)*a|0);function p(g,y){g=Math.floor(g),y=Math.floor(y);let M=Math.floor(y/n),S=y-M*n;if(M!==c||g<f||g>=h){let b=Math.floor((g-(it(M,9,s)*a|0))/a),w=d(M,b),E=d(M,b+1);for(;g<w;)b--,E=w,w=d(M,b);for(;g>=E;)b++,w=E,E=d(M,b+1);c=M,f=w,h=E,u=it(b,M,s+7)}let x=g-f,m=h-f;return l.joint=o>0&&S<o||x===0?1:0,l.corner=0,l.nail=i&&!l.joint&&n>=4&&(x===2||x===m-3)&&S===n+o>>1?1:0,l.nail&&it(c,f,s+8)<.4&&(l.nail=0),l.id=u,l.lx=x,l.ly=S,l.w=m,l.h=n,l.cx=f+m/2,l.cy=M*n+n/2,l.row=M,l.tall=0,l}return{at:p,cell:l}}function hu(e={}){let t=dt(e.unit),n=Math.max(3,e.w??t.px(24)),a=Math.max(3,e.h??t.px(16)),r=e.offset??0,o=e.jitter??0,s=e.seam??1,i=e.bevel??0,l=e.rivet??0,c=e.seed??0,f={..._l(),edge:0,rivet:0},h=(d,p)=>d*n+Math.round((p&1)*r*n)+(o>0?Math.round((it(d,p,c+1)-.5)*o*n):0);function u(d,p){d=Math.floor(d),p=Math.floor(p);let g=Math.floor(p/a),y=p-g*a,M=Math.floor((d-Math.round((g&1)*r*n))/n),S=h(M,g),x=h(M+1,g);for(;d<S;)M--,x=S,S=h(M,g);for(;d>=x;)M++,S=x,x=h(M+1,g);let m=d-S,b=x-S;if(f.joint=m<s||y<s?1:0,f.corner=0,f.edge=0,!f.joint&&i>0&&(m<s+i||y<s+i?f.edge=1:(m>=b-i||y>=a-i)&&(f.edge=-1)),f.rivet=0,!f.joint&&l>0&&b>2*l+4&&a>2*l+2){let w=m===s+l||m===s+l+1||m===b-l-1||m===b-l-2,E=y===s+l||y===a-l-1;w&&E&&(f.rivet=1)}return f.id=it(M,g,c+2),f.lx=m,f.ly=y,f.w=b,f.h=a,f.cx=S+b/2,f.cy=g*a+a/2,f.row=g,f.tall=0,f}return{at:u,cell:f}}function uu(e,t,n,a={}){let r=a.freq??.022/Wt(),o=Math.max(.1,a.aspect??2.5),s=Math.sqrt(o),i=Jt(e*r/s,t*r*s,n+61);return i>1-(a.up??.3)?1:i<(a.down??.1)?-1:0}var Gt={dz:0,nx:0,ny:0,emis:-1},un=3,tr=(e,t,n,a)=>n/e.du<un||a/e.dv<un||(t.detail??1)<.34,_o=(e,t,n)=>e.du>t||e.dv>n,Rn=(e,t,n,a)=>n>1&&e+(t-Math.floor(t))+n>=a+1;function vo(e,t,n,a,r,o,s){let i=1;for(;n*i<2*un*a&&i<1024;)i*=2;let l=n*i,c=(Math.floor(e/l)+.5)*l;return s?wa(t,c,r,o,.4,l):wa(c,t,r,o,2.5,l)}var B0=Object.freeze({courses:Object.freeze([18,8]),boards:Object.freeze([34,5]),panels:Object.freeze([24,16]),tiles:Object.freeze([12,12]),scales:Object.freeze([10,8]),weave:Object.freeze([6,6]),clumps:Object.freeze([11,8]),streaks:Object.freeze([70,5]),cells:Object.freeze([17,28]),grain:Object.freeze([38,10])});function Ma(e,t,n){if(typeof e=="number"){let a=Math.max(2,e),r=a/Math.min(t,n);return[Math.max(2,Math.round(t*r)),Math.max(2,Math.round(n*r))]}return e&&e.length>=2?[Math.max(2,e[0]),Math.max(2,e[1])]:[t,n]}var Ao={up:.3,down:.1,freq:.022,aspect:2.5},ko={cell:8,aspect:1.4,gap:.14,lightY:-1},Ui={fx:.014,fy:.2,amount:.3},Ci={size:[17,28],shear:.35},Di={big:1,bigFreq:.016,mid:1,cell:7,small:.035,course:10,run:38,align:"rows",grain:1},qp={big:1,bigFreq:.016,mid:0,small:0,course:10,run:38,align:"rows",grain:1};function Er(e,t={}){let n=dt(t.unit),a=t.seed??0,r=t.step??-1,o=t.relief??2,s=Math.max(1,t.joint??1),i=t.along==="v";switch(e){case"none":return $p;case"courses":{let[l,c]=Ma(t.cell,n.px(B0.courses[0]),n.px(B0.courses[1])),f=Math.round(c),h={courses:f>=6?[f,f-1,f+1]:[f],joint:l,jitter:(t.jitter??.28)*l,tall:f>=4?t.tall??.2:0,mortar:s,seed:a},u=vl(h),d=[],p=g=>d[g]||(d[g]=vl({...h,joint:l*g,jitter:h.jitter*g,tall:0}));return(g,y)=>{let M=l/g.du,S=c/g.dv,x=S>un?S:un;if(M<x&&S>=un&&(y.detail??1)>=.34){let w=2;for(;w<8&&M*w<x;)w*=2;let E=p(M*w<x?1024:w).at(Math.floor(g.u),Math.floor(g.v));return M*w<x?E.ly<s||Rn(E.ly,g.v,g.dv,E.h)?(Gt.dz=o,r):vo(g.u,E.cy,l,g.du,a,y):E.joint||Rn(E.lx,g.u,g.du,E.w)||Rn(E.ly,g.v,g.dv,E.h)?(Gt.dz=o,r):wa(E.cx,E.cy,a,y,2.5,l*w)}let m=u.at(Math.floor(g.u),Math.floor(g.v)),b=wa(m.cx,m.cy,a,y,2.5,l);return tr(g,y,l,c)?_o(g,l,c)?0:b:m.joint||Rn(m.lx,g.u,g.du,m.w)||Rn(m.ly,g.v,g.dv,m.h)?(Gt.dz=o,r):b}}case"boards":{let[l,c]=Ma(t.cell,n.px(B0.boards[0]),n.px(B0.boards[1])),f=fu({width:Math.round(c),length:l,jitter:t.jitter??.45,gap:s,nails:!!t.nails,seed:a});return(h,u)=>{let d=i?h.v:h.u,p=i?h.u:h.v,g=i?h.dv:h.du,y=i?h.du:h.dv,M=f.at(Math.floor(d),Math.floor(p)),S=wa(i?M.cy:M.cx,i?M.cx:M.cy,a,u,i?.4:2.5,l);return l/g<un&&c/y>=un&&(u.detail??1)>=.34?s>0&&M.ly<s||Rn(M.ly,p,y,M.h)?(Gt.dz=o,r):vo(d,M.cy,l,g,a,u,i):l/g<un||c/y<un||(u.detail??1)<.34?g>l||y>c?0:S:M.joint||Rn(M.lx,d,g,M.w)||Rn(M.ly,p,y,M.h)?(Gt.dz=o,r):M.nail?-1:S}}case"tiles":case"panels":{let[l,c]=Ma(t.cell,n.px(B0[e][0]),n.px(B0[e][1])),f=t.stagger??(e==="tiles"?.5:0),h=hu({w:Math.round(l),h:Math.round(c),offset:f,jitter:t.jitter??0,seam:s,bevel:t.bevel??0,seed:a});return(u,d)=>{let p=h.at(Math.floor(u.u),Math.floor(u.v)),g=wa(p.cx,p.cy,a,d,1.6,l);if((d.detail??1)>=.34){let y=l/u.du<un,M=c/u.dv<un;if(y&&!M)return p.ly<s||Rn(p.ly,u.v,u.dv,p.h)?(Gt.dz=o,r):vo(u.u,p.cy,l,u.du,a,d);if(M&&!y&&f===0&&!(t.jitter>0))return p.lx<s||Rn(p.lx,u.u,u.du,p.w)?(Gt.dz=o,r):vo(u.v,p.cx,c,u.dv,a,d,!0)}return tr(u,d,l,c)?_o(u,l,c)?0:g:p.joint||Rn(p.lx,u.u,u.du,p.w)||Rn(p.ly,u.v,u.dv,p.h)?(Gt.dz=o,r):g+p.edge}}case"scales":{let[l,c]=Ma(t.cell,n.px(B0.scales[0]),n.px(B0.scales[1]));return(f,h)=>{let u=Math.floor(f.v/c),d=u&1?l/2:0,p=Math.floor((f.u-d)/l),g=wa((p+.5)*l+d,(u+.5)*c,a,h,1.6,l);if(l/f.du<un&&c/f.dv>=un&&(h.detail??1)>=.34)return f.v-u*c>=c-f.dv?(Gt.dz=o,r):vo(f.u,(u+.5)*c,l,f.du,a,h);if(tr(f,h,l,c))return _o(f,l,c)?0:g;let y=(f.u-d-p*l-l/2)/(l/2),M=(f.v-u*c)/c;if(y*y+M*M>1)return Gt.dz=o,r;let S=M+f.dv/c,x=Math.abs(y)+f.du/(l/2);if(y*y+S*S>1||x*x+M*M>1)return Gt.dz=-1,g;Gt.nx=y>.5?.3:y<-.5?-.3:0,Gt.ny=M<.3?-.25:0;let m=it(p,u,a+571),b=h.vary??.3;return g+(m<b*.5?-1:m>1-b*.4?1:0)}}case"weave":{let[l,c]=Ma(t.cell,n.px(B0.weave[0]),n.px(B0.weave[1]));return(f,h)=>{let u=Math.floor(f.u/l),d=Math.floor(f.v/c),p=wa((u+.5)*l,(d+.5)*c,a,h,1,l*3);if(tr(f,h,l,c))return _o(f,l,c)?0:p;let g=f.u-u*l,y=f.v-d*c;return(u+d&1)===0?y<f.dv*s||y>=c-f.dv*.999?r:(Gt.ny=y<c/2?-.3:.3,Gt.dz=-1,p):g<f.du*s||g>=l-f.du*.999?(Gt.dz=o,r):(Gt.nx=g<l/2?-.3:.3,Gt.dz=1,p-(g<f.du*(s+1)||g>=l-f.du*2?1:0))}}case"clumps":{let[l,c]=Ma(t.cell,n.px(B0.clumps[0]),n.px(B0.clumps[1])),f=t.gap??.14,h=t.lightV??-1;return(u,d)=>{if(tr(u,d,l,c))return wa(u.u,u.v,a,d,1.4,l*2);ko.cell=c,ko.aspect=l/c,ko.gap=f,ko.lightY=h;let p=Pi(u.u,u.v,a+573,ko);return p<0&&(Gt.dz=Math.min(o,1)),p}}case"streaks":{let[l,c]=Ma(t.cell,n.px(B0.streaks[0]),n.px(B0.streaks[1])),f=t.amount??.3;return(h,u)=>{let d=i?h.v:h.u,p=i?h.u:h.v,g=i?h.du:h.dv;return c/g<2||(u.detail??1)<.34?0:(Ui.fx=1/l,Ui.fy=1/c,Ui.amount=f,pu(d,p,a+575,Ui)?r:0)}}case"cells":{let[l,c]=Ma(t.cell,n.px(B0.cells[0]),n.px(B0.cells[1])),f=t.cracks??.35,h=t.shear??.35;return(u,d)=>{Ci.size[0]=l,Ci.size[1]=c,Ci.shear=h,So(u.u,u.v,a+577,Ci);let p=d.vary??.3,g=(an.id>>>4)%100/100,y=g<p*.6?-1:g>1-p*.5?1:0;return tr(u,d,l,c)?_o(u,l,c)?0:y:an.edge*Math.min(l,c)<Math.max(u.du,u.dv)*.9&&((an.id^an.nid)>>>3)%100<f*100?(Gt.dz=o,r):y}}case"grain":{let l=n.k,c=t.small??.035,f=t.align??"rows",[h,u]=Ma(t.cell,n.px(B0.grain[0]),n.px(B0.grain[1])),d=Math.max(3,Math.round(u*.7));return(p,g)=>{let y=tr(p,g,d*2,d)?qp:Di;return y.bigFreq=.016/l,y.course=u,y.run=h,y.align=f,y.big=(g.vary??.3)>0?1:0,y===Di&&(Di.cell=d,Di.small=p.du>1.5||p.dv>1.5?0:c),mu(Math.floor(p.u),Math.floor(p.v),a+579,y)}}case"marks":{let l=t.amount??.05;return(c,f)=>{if((f.detail??1)<.67)return 0;let h=Math.max(c.du,c.dv),u=h>1.5;if(u&&!(c.x===c.x&&c.y===c.y))return 0;let d=Math.floor(u?c.x:c.u),p=Math.floor(u?c.y:c.v);return it(d>>1,p,a+581)<(u?l/h:l)*(.4+1.6*Jt(d*.045,p*.045,a+582))?r:0}}default:throw new Error(`patternOf: unknown kind '${e}' (courses, boards, panels, tiles, scales, weave, clumps, streaks, cells, grain, marks, none)`)}}var $p=()=>0;function wa(e,t,n,a,r,o){let s=a.vary??.3;return s<=0?0:(Ao.up=s,Ao.down=s/3,Ao.aspect=r,Ao.freq=.4/Math.max(4,o),uu(e,t,n+583,Ao))}function du(e,t){let n=t.wear;if(!n)return 0;let a=dt(t.unit),r=typeof n=="number"?Jp:n,o=typeof n=="number"?n:n.amount??.5;if(o<=0||(t.detail??1)<.67)return 0;let s=Math.max(3,r.run??a.px(5,3)),i=Math.max(s*2,r.cluster??a.px(26)),l=(t.seed??0)+587;if(i/Math.max(e.du,e.dv)<s)return 0;let c=Jt(e.u/i,e.v/i,l);if(c<.56)return 0;let f=e.x,h=e.y;e.uy!==0&&(f=Math.floor(e.x*e.ux+e.y*e.uy),h=Math.floor(e.y*e.ux-e.x*e.uy));let u=h>>1,d=it(u>>1,3,l+1)*s,p=Math.floor(f+d),g=Math.floor(p/s),y=p-g*s;if(((u^g)&1)!==(it(g,u>>1,l+6)<.5?0:1)||it(g,u,l+2)>=o*Math.min(1,(c-.56)*5)*Math.min(1,e.k))return 0;let M=2+Math.floor(it(g,h,l+3)*(s-2)),S=Math.floor(it(g,h,l+4)*(s-M));return y<S||y>=S+M||(h&1)===1&&it(g,u,l+5)<.45?0:r.step??-1}var Jp=Object.freeze({});o0();var ji=6,nr={mat:0,ao:0};function G0(e,t,n,a,r={}){let o=a,s=o.ramp,i=o.body??s.length>>1,l=o.pattern??null,c=o.emis??0,f=r.clip??null,h=r.part??0,u=!!o.wear,d=e.zb,p=e.occ,g=e.emis,y=e.nx,M=e.ny,S=e.ztest,x=e.matId,m=e.ao,b=r.z!==void 0&&r.z>=fa,w=r.z!==void 0?b?255:l0(r.z):e.zb,E=!!(o.light&&o.light.unlit),C=E&&r.shade?r.shade:null,F=0,H=0,j=0;if(C){let k=C.light??Qp,_=Math.hypot(k[0],k[1])||1;F=k[0]/_,H=k[1]/_,j=C.steps??1}nr.mat=o.light??0,nr.ao=0,e.brush(nr),e.occ=(o.occ??0)&255,r.ztest!==void 0&&(e.ztest=r.ztest);let W=xu,G=t.w,$=t.m,te=e.rejected,Y=r.origin?Math.round(r.origin[0]):0,ee=r.origin?Math.round(r.origin[1]):0;_n.x=Y,_n.y=ee;let K=0;for(let k=0;k<t.h;k++){let _=t.y+k;if(!(_<0||_>=e.h))for(let T=0;T<G;T++){let L=$[k*G+T];if(!L||h&&L!==h)continue;let V=t.x+T;if(V<0||V>=e.w||f&&!su(f,V,_)||!n.at(V,_,W))continue;W.x=V-Y,W.y=_-ee,Gt.dz=0,Gt.nx=0,Gt.ny=0,Gt.emis=-1;let U=i+(l?l(W,o):0);u&&(U+=du(W,o));let I=W.nx,P=W.ny;if(Gt.nx!==0||Gt.ny!==0){I+=Gt.nx*W.ux+Gt.ny*W.vx,P+=Gt.nx*W.uy+Gt.ny*W.vy;let z=Math.hypot(I,P);z>1&&(I/=z,P/=z)}C&&(U+=Math.round((I*F+P*H)*j*1.4));let v=W.dz+Gt.dz;v=v<-ji?-ji:v>ji?ji:v;let R=b?255:w+v;e.zb=R<1?1:R>254&&!b?254:R,e.emis=(Gt.emis>=0?Gt.emis:c)&255,e.nx=Math.round(I*127+128),e.ny=Math.round(P*127+128),e.put(V,_,Wn(s,U)),K++}}return _n.x=0,_n.y=0,K-=e.rejected-te,nr.mat=x,nr.ao=m,e.brush(nr),nr.mat=0,e.zb=d,e.occ=p,e.emis=g,e.nx=y,e.ny=M,e.ztest=S,K}var Qp=Object.freeze([-.5,-1]);var kl=6,ta=16,jw=new Int32Array(ta).fill(2147483647),Bw=new Int32Array(ta),Gw=new Int32Array(ta),Hw=new Float32Array(ta),Kw=new Uint8Array(ta),Ww=new Float32Array(ta),Xw=new Int8Array(ta),Vw=new Float32Array(ta*kl),Yw=new Float32Array(ta*kl),Zw=new Float32Array(ta*kl);var Al=new Float32Array(0),yu=new Float32Array(0),Mu=new Int16Array(0),wu=new Int16Array(0),em=Object.freeze([[.02,3.5],[.065,1.2]]);function gu(e,t,n={}){let a=dt(n.unit??e).k,r=n.seed??0,o=Math.max(1,n.round??Math.max(1,Math.round(10*a))),s=n.bulge??o*.8,i=n.bumps??(a===1?em:[[.02/a,3.5*a],[.065/a,1.2*a]]),l=n.grain??1,c=Math.max(3,n.facets??8),f=n.tilt??[.4,.75],h=n.strength??1,u=f.length,d=n.ox??0,p=n.oy??0,g=n.mat??0,y=n.zMin===void 0?1:Math.round(n.zMin*255),M=n.zMax===void 0?255:Math.round(n.zMax*255),S=Math.max(0,n.x0??0),x=Math.max(0,n.y0??0),m=Math.min(t.w-1,n.x1??t.w-1),b=Math.min(t.h-1,n.y1??t.h-1);if(m<S||b<x)return 0;let w=Math.max(0,S-1),E=Math.max(0,x-1),C=Math.min(t.w-1,m+1)-w+1,F=Math.min(t.h-1,b+1)-E+1,H=C*F;Al.length<H&&(Al=new Float32Array(H+(H>>2)),yu=new Float32Array(H+(H>>2)),Mu=new Int16Array(H+(H>>2)),wu=new Int16Array(H+(H>>2)));let j=Al,W=Mu,G=wu,$=e.aux,te=e.w,Y=e.h,ee=(L,V)=>{let U=t.solid[V*t.w+L];if(!U||g&&U!==g)return!1;let I=L+d,P=V+p;if(I<0||P<0||I>=te||P>=Y)return!1;let v=$[(P*te+I)*4];return v!==0&&v>=y&&v<=M};for(let L=0;L<F;L++)for(let V=0;V<C;V++){let U=w+V,I=E+L,P=L*C+V;if(!ee(U,I)){j[P]=0;continue}let v=t.dist[I*t.w+U]/o,R=v>=1?0:1-v,z=s*Math.sqrt(1-R*R);for(let D=0;D<i.length;D++){let Q=i[D][0];z+=i[D][1]*(Jt(U*Q/l,I*Q,r+701+D*37)-.5)*2}j[P]=z}for(let L=0;L<(n.smooth??1);L++){let V=yu;for(let U=0;U<F;U++)for(let I=0;I<C;I++){let P=U*C+I;V[P]=(j[I>0?P-1:P]+j[P]+j[I<C-1?P+1:P])/3}for(let U=0;U<F;U++)for(let I=0;I<C;I++){let P=U*C+I;j[P]=(V[U>0?P-C:P]+V[P]+V[U<F-1?P+C:P])/3}}let K=Math.PI*2,k=K/c;for(let L=0;L<F;L++)for(let V=0;V<C;V++){let U=L*C+V,I=w+V,P=E+L;if(I<S||P<x||I>m||P>b||!ee(I,P)){W[U]=-1;continue}let v=V>0?j[U-1]:j[U],R=V<C-1?j[U+1]:j[U],z=L>0?j[U-C]:j[U],D=L<F-1?j[U+C]:j[U],Q=(R-v)*.5,de=(D-z)*.5,we=1/Math.sqrt(1+Q*Q+de*de),Se=-Q*we,Te=-de*we,ye=Math.sqrt(Se*Se+Te*Te),oe=-1;for(let ne=0;ne<u;ne++)ye>=f[ne]*(ne===0?.5:.5+.5*f[ne-1]/f[ne])&&(oe=ne);if(oe<0){W[U]=0;continue}let be=Math.round(Math.atan2(Te,Se)/k);be=(be%c+c)%c,W[U]=1+oe*c+be}let _=n.ledges;if(_){let L=Math.max(4,_.every??Math.round(14*a)),V=Math.max(1,_.lip??1),U=Math.max(0,_.shade??2),I=_.gaps??.35,P=_.wobble??2,v=u-1,R=1+v*c+(Math.round(-Math.PI/2/k)%c+c)%c,z=1+v*c+(Math.round(Math.PI/2/k)%c+c)%c;for(let D=0;D<F;D++)for(let Q=0;Q<C;Q++){let de=D*C+Q;if(W[de]<0)continue;let we=w+Q,Se=E+D,Te=Se*t.w+we;if(t.up[Te]<=V+1||t.dn[Te]<=U+1||t.lf[Te]<=1||t.rt[Te]<=1)continue;let ye=Se+(_.phase??0)+Math.round(P*(Jt(we*.045/(l*a),.5,r+801)-.5)*2),oe=Math.floor(ye/L),be=ye-oe*L;be>=V+U||Jt(we*.03/(l*a),oe*1.7+.3,r+803)<I||(W[de]=be<V?R:z)}}for(let L=0;L<2;L++){G.set(W.subarray(0,H));for(let V=1;V<F-1;V++)for(let U=1;U<C-1;U++){let I=V*C+U,P=G[I];if(P<0)continue;let v=G[I-1],R=G[I+1],z=G[I-C],D=G[I+C];if(v===P||R===P||z===P||D===P)continue;let Q=-1;v>=0&&(v===R||v===z||v===D)?Q=v:R>=0&&(R===z||R===D)?Q=R:z>=0&&z===D?Q=z:Q=v>=0?v:R>=0?R:z>=0?z:D,Q>=0&&(W[I]=Q)}}let T=0;for(let L=0;L<F;L++)for(let V=0;V<C;V++){let U=W[L*C+V];if(U<0)continue;let I=((E+L+p)*te+w+V+d)*4;if(U===0){$[I+2]=128,$[I+3]=128,T++;continue}let P=(U-1)/c|0,v=(U-1)%c,R=Math.min(1,f[P]*h),z=v*k;$[I+2]=Math.round(128+127*R*Math.cos(z)),$[I+3]=Math.round(128+127*R*Math.sin(z)),T++}return T}var qw=Object.freeze([.4,.75]),$w=Object.freeze([.35,.75]);var Jw=Object.freeze([Object.freeze([.75,.15,-.55]),Object.freeze([.8,.4,-.1,-.6]),Object.freeze([.8,.5,.2,-.25,-.65]),Object.freeze([.82,.58,.32,.08,-.3,-.68])]),Qw=Object.freeze([Object.freeze([.3,.72]),Object.freeze([.2,.47,.76]),Object.freeze([.14,.34,.57,.8]),Object.freeze([.11,.27,.45,.64,.83])]);var eg=Object.freeze([-.5,-1]);var xu={u:0,v:0,du:1,dv:1,nx:0,ny:0,dz:0,k:1,ux:1,uy:0,vx:0,vy:1,x:0,y:0},_n={x:0,y:0},bu=Math.PI/180,Sl=8,dg=Object.freeze([-.5,-1]);function vu(e){e.ux=1,e.uy=0,e.vx=0,e.vy=1,e.k=1,e.dz=0}function Fn(e={}){let t=e.origin?e.origin[0]:0,n=e.origin?e.origin[1]:0,a=!e.origin;return{kind:"flat",free:a,at(r,o,s){return s.u=r-t,s.v=o-n,a&&(s.u-=_n.x,s.v-=_n.y),s.du=1,s.dv=1,s.nx=0,s.ny=0,vu(s),!0},to(r,o,s){return s[0]=t+r+(a?_n.x:0),s[1]=n+o+(a?_n.y:0),s[2]=1,!0}}}function To(e={}){let t=dt(e.unit),n=e.origin?e.origin[0]:0,a=e.origin?e.origin[1]:0,r=e.horizon===void 0?null:e.horizon,o=e.vanish===void 0?null:e.vanish,s=r===null&&o!==null&&typeof o!="number",i=e.pitch??0;r!==null&&i===0&&(i=a>r?60:-60);let l=I=>Math.max(-83,Math.min(83,I))*bu,c=l(i),f=l(e.yaw??0),h=(e.roll??0)*bu,u=Math.cos(c),d=Math.sin(c),p=Math.cos(f),g=Math.sin(f),y=Math.cos(h),M=Math.sin(h),S=(e.tilt??.6)/Math.SQRT1_2,x=-g*S,m=-p*d*S;{let I=Math.hypot(x,m);I>1&&(x/=I,m/=I)}let b=e.depth??0,w=Math.max(1,e.span??t.px(64));if(r!==null||s){let I=s?o[0]:typeof o=="number"?o:n,P=s?o[1]:r,v=s?n-I:a-P;if(!v)throw new Error("formPlane: the origin lies on the horizon (or the vanishing point): no size there");let R=!s&&g!==0,z=R?p:1,D=R?g:0,Q=1/(s?p:u),de=R?1:1/(s?u:p);R&&(x=0);let we=M!==0,Se=!R&&!we,Te=x*y-m*M,ye=x*M+m*y,oe=Sl*4;return{kind:"plane",at(be,ne,he){let ge=be+.5,_e=ne+.5;if(we){let ze=ge-n,Ce=_e-a;ge=n+ze*y+Ce*M,_e=a-ze*M+Ce*y}let Ie=s?ge-I:_e-P,Ue=Ie/v;if(!(Ue>.02))return!1;let Ye=v*Q*(1-1/Ue),X=s?(_e-P)/Ue-(a-P):(ge-I)/Ue-(n-I),ce=Q/(Ue*Ue),Ee=de/Ue;if(s)he.u=Ye,he.v=X*de,he.du=Math.min(oe,ce),he.dv=Math.min(oe,Ee);else if(!R)he.v=Ye,he.u=X*de,he.dv=Math.min(oe,ce),he.du=Math.min(oe,Ee);else{he.u=X*z-Ye*D,he.v=X*D+Ye*z;let ze=Math.abs(z),Ce=Math.abs(D);he.du=Math.min(oe,ze*Ee+Ce*ce),he.dv=Math.min(oe,Ce*Ee+ze*ce)}if(he.k=Ue,he.dz=b?Math.round(Math.max(-1,Math.min(1,1-Ue))*b):0,Se)return he.nx=x,he.ny=m,he.ux=1,he.uy=0,he.vx=0,he.vy=1,!0;let me=1,fe=0,ve=0,Ae=1;if(R){let ze=(X+(n-I))*Ue*Ue/(v*Q),Ce=Ue*Ue/Q,J=Ue;me=z*J-D*ze,fe=0-D*Ce,ve=D*J+z*ze,Ae=z*Ce;let Ne=Math.hypot(me,fe)||1,ie=Math.hypot(ve,Ae)||1;me/=Ne,fe/=Ne,ve/=ie,Ae/=ie}return he.ux=me*y-fe*M,he.uy=me*M+fe*y,he.vx=ve*y-Ae*M,he.vy=ve*M+Ae*y,he.nx=Te||0,he.ny=ye||0,!0},to(be,ne,he){let ge=R?be*z+ne*D:s?ne:be,_e=R?ne*z-be*D:s?be:ne,Ie=ge/de,Ue=1-_e/(v*Q);if(!(Ue>0))return!1;let Ye=1/Ue,X,ce;if(s?(X=I+v*Ye,ce=P+(Ie+(a-P))*Ye):(ce=P+v*Ye,X=I+(Ie+(n-I))*Ye),we){let Ee=X-n,me=ce-a;X=n+Ee*y-me*M,ce=a+Ee*M+me*y}return he[0]=X,he[1]=ce,he[2]=Ye,Ye>.02}}}let E=p,C=-g*d,F=0,H=u,j=e.axes??null,W=j?j[0]:E*y-C*M,G=j?j[1]:E*M+C*y,$=j?j[2]:F*y-H*M,te=j?j[3]:F*M+H*y,Y=W*te-G*$||1e-6,ee=Math.hypot(W,G)||1e-6,K=Math.hypot($,te)||1e-6,k=Math.min(Sl,1/ee),_=Math.min(Sl,1/K),T=e.normal?e.normal[0]:x*y-m*M,L=e.normal?e.normal[1]:x*M+m*y,V=-g*u,U=-d;return{kind:"plane",at(I,P,v){let R=I+.5-n,z=P+.5-a;return v.u=(R*te-z*$)/Y,v.v=(z*W-R*G)/Y,v.du=k,v.dv=_,v.nx=T||0,v.ny=L||0,v.ux=W/ee,v.uy=G/ee,v.vx=$/K,v.vy=te/K,v.k=1,v.dz=b?Math.round(Math.max(-1,Math.min(1,(v.u*V+v.v*U)/w))*b):0,!0},to(I,P,v){return v[0]=n+I*W+P*$,v[1]=a+I*G+P*te,v[2]=1,!0}}}var pg=Object.freeze([.3,.72]),mg=Object.freeze([.2,.47,.76]),xg=Object.freeze([.14,.34,.57,.8]),yg=Object.freeze([.11,.27,.45,.64,.83]),Tl=[];function nm(e,t,n,a,r,o,s){let i=0,l=0;for(let u=0;u<o;u++)!n[u]||a[u]<s||(i++,(r[u*2]!==0||r[u*2+1]!==0)&&l++);if(i<256||l*10>=i)return;let c=JSON.stringify(e);if(Tl.indexOf(c)>=0||Tl.length>=8)return;Tl.push(c);let f=.5*(t&&t.length?t[0]:.4),h=e.reduce((u,d)=>Math.max(u,d[0]*d[1]),0);typeof console<"u"&&console.warn(`[formRelief] bumps ${c} turn ${Math.round(100*l/i)} % of the face (${i} px more than round ${s} px from the outline): they are under the facet cut-off (a px turns where the height changes by ${Math.round(f*100)/100} px per px; the steepest of these has height \xD7 frequency ${Math.round(h*1e3)/1e3}), so the face stays flat and takes one tone. Raise a bump's height \xD7 frequency to about 0.2 (at 640 \xD7 360 [[0.05, 4], [0.14, 1.4]] turns over half the face), add \`ledges\`, or lower tilt[0].`)}function Rr(e){let t=dt(e.unit),n=t.k,a=e.shape??null,r=e.surface??(a?cu(a):null);if(!r)throw new Error("formRelief: needs a shape or a surface");let o=a?a.x:e.x??0,s=a?a.y:e.y??0,i=r.w,l=r.h,c=Math.max(1,e.round??t.px(10)),f=e.depth??3,h=e.bumps??[[.02/n,3.5*n],[.065/n,1.2*n]],u=new ya(i,l);for(let g=0;g<i*l;g++)r.solid[g]&&(u.aux[g*4]=128);gu(u,r,{seed:e.seed??0,round:c,bulge:e.bulge,bumps:h,facets:e.facets,tilt:e.tilt,grain:e.grain,ledges:e.ledges});let d=new Int8Array(i*l*2),p=r.dist;for(let g=0;g<i*l;g++)d[g*2]=u.aux[g*4+2]-128,d[g*2+1]=u.aux[g*4+3]-128;return e.bumps&&!e.ledges&&nm(e.bumps,e.tilt,r.solid,p,d,i*l,c),{kind:"relief",free:!0,at(g,y,M){let S=g-o,x=y-s;if(S<0||x<0||S>=i||x>=l)return!1;let m=x*i+S;return r.solid[m]?(M.u=g-_n.x,M.v=y-_n.y,M.du=1,M.dv=1,M.nx=d[m*2]/127,M.ny=d[m*2+1]/127,vu(M),M.dz=-Math.round(Math.min(1,p[m]/c)*f),!0):!1},to(g,y,M){return M[0]=g+_n.x,M[1]=y+_n.y,M[2]=1,!0}}}var Mg=Object.freeze([.4,.75]);var wg=Object.freeze([-.55,-.6,0,-.8,.55,-.6,-.8,-.15,.8,-.15,0,0,-.45,-.2,.2,.4]);var an={id:0,edge:0,cx:0,cy:0,nid:0},rm=Object.freeze([17,28]),om=Object.freeze({});function So(e,t,n,a=om){let r=a.size??rm,o=a.size?1:Wt(),s=Math.max(3,r[0]*o),i=Math.max(3,r[1]*o),l=a.shear??.35,c=a.jitter??.8,f=e/s,h=t/i,u=Math.floor(f),d=Math.floor(h),p=1/0,g=1/0,y=0,M=0,S=0,x=0,m=0,b=0;for(let w=d-1;w<=d+1;w++)for(let E=u-2;E<=u+2;E++){let C=E+.5+(it(E,w,n+71)-.5)*c,F=w+.5+(it(E,w,n+72)-.5)*c,H=h-F,j=f-C+l*H,W=Math.abs(j)+Math.abs(H)*.85+Math.abs(j-H)*.3;W<p?(g=p,S=y,x=M,p=W,y=E,M=w,m=C,b=F):W<g&&(g=W,S=E,x=w)}return an.id=it(y,M,n+73)*2147483647|0,an.nid=it(S,x,n+73)*2147483647|0,an.edge=Math.min(1,(g-p)*2),an.cx=m*s,an.cy=b*i,an}var Rg=Object.freeze([-.55,-.6,0,-.8,.55,-.6,-.8,-.15,.8,-.15,0,0,-.45,-.2,.2,.4]);nt();var Gi=e=>e.unit===void 0||e.unit===null?Wt():typeof e.unit=="number"&&e.unit>0?e.unit:dt(e.unit).k;function ku(e,t,n,a={}){let r=a.quiet??.62,o=a.fx===void 0||a.fy===void 0?Gi(a):1,s=Jt(e*(a.fx??.028/o),t*(a.fy??.045/o),n+977);return s<=r?0:Math.min(1,(s-r)/Math.max(.05,(1-r)*.5))}var Eo=kc();function Pi(e,t,n,a={}){let r=a.cell??Math.max(3,8*Gi(a)),o=a.aspect??1.4;Sc(Eo,e/(r*o),t/r,n);let s=a.gap??.14,i=a.lightY??-1;if(Eo.f2-Eo.f1<s)return-1;let l=-Eo.dy*i,c=Eo.id;return c>1-(a.paleShare??.3)?l>-.02?1:0:c<(a.darkShare??.22)?l>.14?0:-1:l>.2?1:l<-.24?-1:0}var Og=Object.freeze([4,10,19]);function pu(e,t,n,a={}){let r=a.fx===void 0||a.fy===void 0?Gi(a):1;return Jt(e*(a.fx??.014/r),t*(a.fy??Math.min(.5,.2/r)),n+313)>1-(a.amount??.3)}var Au=Object.freeze({}),Fl={quiet:.62,unit:1},Bi={cell:7,aspect:1.4,gap:.08};function mu(e,t,n,a=Au){let r=a.grain??1,o=e/r,s=Gi(a),i=0,l=a.big??1;if(l){let f=a.bigFreq??.016/s,h=a.align??"rows",u=a.block,d=o,p=t,g=f,y=f;if(u)d=u.cx/r,p=u.cy,g=f*.7,y=f*1.6;else if(h==="facets")So(e,t,n+1310,a.facet??Au),d=an.cx/r,p=an.cy,g=f*1.3,y=f*1.3;else if(h!=="none"){let S=h==="cols",x=Math.max(2,a.course??Math.round(10*s)),m=Math.max(4,a.run??Math.round(38*s)),b=S?t:o,E=Math.floor((S?o:t)/x),C=it(E,7,n+1309)*m,H=(Math.floor((b+C)/m)+.5)*m-C,j=(E+.5)*x;S?(d=j,p=H,g=f*1.6,y=f*.7):(d=H,p=j,g=f*.7,y=f*1.6)}let M=Jt(d*g,p*y,n+1301)*.75+Jt(d*g*2.7,p*y*2.7,n+1302)*.25;i+=M>.63?l:M<.33?-l:0}(a.mid??1)&&(Fl.quiet=a.quiet??.7,Fl.unit=s,ku(o,t,n+1303,Fl)>.5&&(Bi.cell=a.cell??Math.max(3,Math.round(7*s)),Bi.aspect=(a.aspect??2.1)*r,Bi.gap=a.gap??.08,i+=Pi(e,t,n+1304,Bi)));let c=a.small??.035;return c>0&&(it(e>>1,t>>1,n+1305)<.3?it(e>>1,t>>1,n+1307):it(e>>1,t,n+1308))<c*(.4+1.6*Jt(o*.045/s,t*.045/s,n+1306))&&(i-=1),i}nt();var jg=new Float32Array(3);nt();var Kg=new Float64Array(256);var Wg=new Uint16Array(0),Xg=new Uint16Array(0),Vg=new Int32Array(0),Yg=new Float32Array(0);nt();var sm=Object.freeze([0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5]),rb=(()=>{let e=[0,2,3,1],t=new Float32Array(64);for(let n=0;n<8;n++)for(let a=0;a<8;a++)t[n*8+a]=(4*sm[(n&3)*4+(a&3)]+e[(n>>2)*2+(a>>2)]+.5)/64;return t})();Bn();o0();nt();Bn();var yb=Object.freeze({wide:[.84,1.2],tall:[.84,1.2],lean:[-1,1],sag:[0,1],wear:[0,1],tone:[-1,1,"int"]});var Mb=Object.freeze({wide:1,tall:1,lean:0,sag:0,wear:.5,tone:0});nt();Bn();var Ib=Object.freeze([.5,1]),Ub=Object.freeze([.6,-.3]);nt();Y0();nt();nt();nt();ca();var h5=Uint8Array.of(0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5);nt();var b5=Object.freeze([0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5]);nt();var S5=Object.freeze({unlit:!0});nt();var j5=Object.freeze([.45,.8]);var K5=Object.freeze({NONE:0,BACK:1,FLOOR:2,CEIL:3,LEFT:4,RIGHT:5});nt();var r_=Object.freeze([0,0]),o_=Object.freeze([.35,.75]),i_=Object.freeze([.06,.11]),s_=Object.freeze([Object.freeze([.75,.1,-.6]),Object.freeze([.8,.4,-.1,-.6]),Object.freeze([.8,.5,.15,-.4,-.7]),Object.freeze([.82,.58,.3,.05,-.4,-.7])]);nt();var E_=Object.freeze([.4,.75]),R_=Object.freeze([.35,.75]);var F_=Object.freeze([Object.freeze([.75,.25,-.55]),Object.freeze([.78,.42,.14,-.55]),Object.freeze([.8,.52,.26,-.22,-.62]),Object.freeze([.82,.58,.34,.12,-.28,-.66])]);var L_=Object.freeze([Object.freeze([.75,0,-.6]),Object.freeze([.8,.4,0,-.62]),Object.freeze([.8,.46,0,-.44,-.72]),Object.freeze([.82,.56,.28,0,-.44,-.72])]);nt();var I_=Object.freeze({unlit:!0});nt();var P_=Int8Array.of(1,-1,0,0,1,1,-1,-1),j_=Int8Array.of(0,0,1,-1,1,-1,1,-1);var{EMPTY:_3,SOLID:v3,ONEWAY:A3,LADDER:k3,SLOPE_R:S3,SLOPE_L:T3,HAZARD:E3,WATER:R3,WATER_SURFACE:F3,CRUMBLE:L3,BREAKABLE:N3}=Ft;nt();var mm=Object.freeze({BODY_W:8,BODY_H:16,END_MARGIN:4,RUN_MAX:120,RUN_ACCEL:1200,RUN_DECEL:1400,RUN_TURN:1800,RUN_REDUCE:400,AIR_MULT:.65,GRAVITY:900,HALF_GRAV_THRESHOLD:40,MAX_FALL:300,FAST_FALL_MAX:400,JUMP_SPEED:285,JUMP_CUT_MULT:.45,COYOTE_TIME:.1,INPUT_BUFFER:.1,CORNER_CORRECTION:4,LEDGE_POP:4,ONEWAY_DROP_TIME:.15,LADDER_UP:60,LADDER_DOWN:90,LADDER_SNAP:120,HARD_LANDING_PX:48,STEP_UP:1,SLIDE_ANGLE:0,SLIDE_ACCEL:700,SLIDE_MAX:240,WALL_SLIDE_MAX:0,WALL_JUMP_X:0,WALL_JUMP_Y:270,WALL_JUMP_LOCK:.14,WALL_REACH:2,WALL_COYOTE:.08,SWIM:0,SWIM_DEPTH:8,SWIM_FLOAT:.75,SWIM_RUN_MAX:60,SWIM_DRAG:.5,SWIM_ACCEL:500,SWIM_RISE:50,SWIM_SINK:70,SWIM_STROKE:120,SWIM_JUMP:240}),K3=Object.freeze(["BODY_W","BODY_H","END_MARGIN","RUN_MAX","RUN_ACCEL","RUN_DECEL","RUN_TURN","RUN_REDUCE","GRAVITY","HALF_GRAV_THRESHOLD","MAX_FALL","FAST_FALL_MAX","JUMP_SPEED","CORNER_CORRECTION","LEDGE_POP","LADDER_UP","LADDER_DOWN","LADDER_SNAP","HARD_LANDING_PX","SLIDE_ACCEL","SLIDE_MAX","WALL_SLIDE_MAX","WALL_JUMP_X","WALL_JUMP_Y","WALL_REACH","SWIM_DEPTH","SWIM_RUN_MAX","SWIM_ACCEL","SWIM_RISE","SWIM_SINK","SWIM_STROKE","SWIM_JUMP"]);nt();nt();var hv=Math.PI/180,uv=Object.freeze({}),Ll=6,xm=256,dv=new Float32Array(xm*Ll);var pv=new Float32Array(1);nt();o0();Y0();nt();var gv=Math.PI*2;var bv=new Float32Array(2),_v=Object.freeze(["wind","wave","ripple","noise","pulse","disturb"]);var Nv=Math.PI*2,zv=new Float32Array(2);var Ov=tn({});nt();var Xv=Object.freeze({blend:"alpha",lit:!1,gain:1,z:0,air:!1,on:null,absorb:1});nt();Y0();o0();nt();var tA=Math.PI*2;Y0();o0();nt();nt();gr();var aA=Math.PI*2,rA=Object.freeze({squash:Object.freeze({f:7,z:.35}),lean:Object.freeze({f:5,z:.9}),look:Object.freeze({f:4,z:.8}),tip:Object.freeze({f:3,z:.3}),cloth:Object.freeze({f:4.5,z:.45}),pose:Object.freeze({f:6,z:1}),snap:Object.freeze({f:14,z:1}),whip:Object.freeze({f:11,z:.55}),drift:Object.freeze({f:1.2,z:1}),aim:Object.freeze({f:6,z:.5}),heavy:Object.freeze({f:2.5,z:.7})}),oA=new Float64Array(2);Y0();o0();var kA=Object.freeze({steady:{base:1,breath:.006,breathS:5.2,share:0,wave:"none",hz:0,amp:0,reach:1,duty:1},flame:{base:1,breath:.006,breathS:5.2,share:.3,wave:"step",hz:6,amp:.1,reach:.45,duty:1},gutter:{base:.4,breath:0,breathS:5.2,share:.6,wave:"drop",hz:5,amp:.5,reach:.7,duty:.6},pulse:{base:.4,breath:0,breathS:5.2,share:.6,wave:"sine",hz:1/2.4,amp:0,reach:1,duty:1},neon:{base:.65,breath:0,breathS:5.2,share:.35,wave:"drop",hz:12,amp:.25,reach:1,duty:.94},strobe:{base:0,breath:0,breathS:5.2,share:1,wave:"square",hz:2,amp:0,reach:1,duty:.5}});var SA=Object.freeze({intensity:.4,radius:.6,spill:.5,spillGain:.45,gi:.5,glass:.65,warm:.5,cap:.3}),TA=Object.freeze({bracket:{w:5,h:7,arm:5,post:0},post:{w:5,h:7,arm:0,post:22},lantern:{w:6,h:8,arm:0,post:0}});var EA=Math.PI*2;var GA=Math.PI*2;Y0();o0();nt();var ZA=Math.PI*2,E0=e=>new Int8Array(e),Ol=[-2,-1,4,0,-2,0,4,0,2,-1,1,0,3,-1,1,2,-3,0,1,0],Il=[-1,-1,2,0,-1,0,2,0],Ro=[-1,-1,3,0,-2,0,5,0,-1,1,3,0,1,-1,1,2],qA={birds:{rest:E0([1,-6,2,0,1,-5,2,0,3,-5,1,2,0,-4,3,0,-1,-3,4,0,-1,-3,2,1,-2,-2,3,0,0,-1,1,1]),alt:E0([-1,-4,3,0,-2,-3,5,0,-1,-2,2,0,2,-2,1,0,3,-1,1,2,0,-1,1,1]),fly:[E0([...Ol,-1,-3,2,1,-1,-2,2,1]),E0([...Ol,-3,-1,5,1]),E0([...Ol,-1,1,2,1,-1,2,2,1])]},bats:{rest:E0([0,0,1,1,-1,1,3,1,-1,2,3,0,-1,3,3,0,0,4,1,0,-1,5,1,0,1,5,1,0]),alt:E0([0,0,1,1,-2,1,5,1,-1,2,3,0,-1,3,3,0,0,4,1,0,-1,5,1,0,1,5,1,0]),fly:[E0([...Il,-3,-2,2,1,1,-2,2,1,-4,-3,2,1,2,-3,2,1]),E0([...Il,-5,-1,4,1,1,-1,4,1]),E0([...Il,-3,1,2,1,1,1,2,1,-4,2,2,1,2,2,2,1])]},fish:{rest:E0([...Ro,-4,-1,1,1,-3,0,1,1,-4,1,1,1]),alt:E0([...Ro,-3,0,2,1]),fly:[E0([...Ro,-4,-1,1,1,-3,0,1,1]),E0([...Ro,-4,0,2,1]),E0([...Ro,-3,0,1,1,-4,1,1,1])]},insects:{rest:E0([0,0,1,0]),alt:E0([0,0,1,0,-1,-1,1,1,1,-1,1,1]),fly:[E0([0,0,1,0,-1,-1,1,1,1,-1,1,1]),E0([0,0,1,0,-1,0,1,1,1,0,1,1]),E0([0,0,1,0,0,-1,1,1])]}};nt();var nk=Math.PI*2;var ak=Object.freeze({blend:"add",lit:!1,gain:1,z:0,air:!0,on:null,absorb:1}),rk=Object.freeze({blend:"alpha",lit:!1,gain:1,z:0,air:!1,on:null,absorb:1});Y0();o0();nt();Bn();o0();nt();var fk=Math.PI*2;var hk=Math.PI/180,uk=new Float32Array(2),dk={n:0,m:new Uint8Array(0),d:new Uint8Array(0),use:new Uint8Array(0),on:0,src:new Int32Array(0),u:new Float32Array(0),v:new Float32Array(0),om:new Uint8Array(0),od:new Uint8Array(0)};var _k=Math.PI*2;var vk=new Float64Array(8);nt();Y0();o0();nt();nt();Y0();o0();var Ul=[16777215,14211288,10132122],Ou=[11579568,7368816],Lr=[15263976,12632256],Ok=Math.PI*2,Ik=Math.PI/180,Iu=Object.freeze({smoke:{rate:10,angle:-90,spread:25,speed:[14,30],life:[.8,1.6],gravity:-12,drag:.8,wind:2.5,size:[2,5],colors:[9211020,6974058],alpha:[0,.45,.25,0]},steam:{rate:8,angle:-90,spread:30,speed:[10,24],life:[.6,1.2],gravity:-18,drag:1.2,wind:2,size:[2,4],colors:Lr,alpha:[0,.35,.15,0]},fire:{rate:26,angle:-90,spread:30,speed:[16,40],life:[.25,.55],gravity:-40,drag:1.5,wind:.8,size:[2.4,1],colors:Ul,alpha:[1,.9,0],emissive:[1,.5],blend:"add",area:[4,2]},embers:{rate:5,angle:-90,spread:50,speed:[10,34],life:[1,2.2],gravity:-14,drag:.6,wind:1.6,wander:26,size:[1.4,1],colors:Ul,alpha:[1,.9,0],emissive:[1,.3],blend:"add",dieInWater:!0},sparks:{burst:6,angle:-90,spread:120,speed:[60,160],life:[.25,.6],gravity:420,drag:1,size:[1.4,1],colors:Ul,alpha:[1,.9,.2],emissive:[1,.4],blend:"add",collide:"bounce",bounce:.45,friction:.3,dieInWater:!0,report:!0},rain:{rate:120,angle:98,spread:3,speed:[280,330],life:[1.2,1.5],size:[1,1],colors:[13158600],alpha:[.5,.5],collide:"die",dieInWater:!0,report:!0,area:[700,8]},snow:{rate:14,angle:90,spread:30,speed:[18,34],life:[9,13],wind:1.2,wander:18,size:[2,2],colors:Lr,alpha:[0,.9,.9,.9],collide:"die",dieInWater:!0,report:!0,area:[700,8]},leaves:{rate:2,angle:100,spread:50,speed:[14,30],life:[6,10],gravity:10,drag:.6,wind:2.2,wander:44,size:[2,2],colors:Ou,alpha:[1,1,1,0],collide:"stick",blend:"solid",area:[700,8]},petals:{rate:3,angle:100,spread:60,speed:[8,20],life:[7,11],gravity:6,drag:.8,wind:2.6,wander:36,size:[2,2],colors:Lr,alpha:[1,1,1,0],collide:"stick",blend:"solid",area:[700,8]},dust:{burst:8,angle:-90,spread:170,speed:[20,60],life:[.25,.5],gravity:80,drag:5,wind:1,size:[2.4,1],colors:Ou,alpha:[.85,0]},motes:{rate:6,spread:360,speed:[1,6],life:[3,7],wander:14,wind:.8,size:[1,1],colors:[14737632],alpha:[0,.8,.8,0],emissive:[.6,.6],blend:"add",area:[64,64]},spores:{rate:3,angle:-90,spread:80,speed:[3,10],life:[4,8],gravity:-3,wander:22,wind:1.2,size:[2,2],colors:Lr,alpha:[0,.7,.7,0],emissive:[.4,.4],blend:"add",area:[48,8]},drip:{rate:.7,angle:90,spread:0,speed:[4,10],life:[1.5,2.5],gravity:520,size:[2,2],colors:[13684944],alpha:[.9,.9],collide:"die",dieInWater:!0,report:!0},splash:{burst:3,angle:-90,spread:110,speed:[24,70],life:[.18,.4],gravity:380,drag:1,size:[1.6,1],colors:Lr,alpha:[.8,.6,0]},spray:{rate:30,burst:4,angle:-90,spread:70,speed:[30,90],life:[.3,.7],gravity:260,drag:1.2,wind:1,size:[2,1],colors:Lr,alpha:[.7,.4,0]},bubbles:{rate:4,angle:-90,spread:20,speed:[10,22],life:[1,2.4],gravity:-20,drag:1.5,wander:30,size:[1.6,2.6],colors:[15263976],alpha:[0,.6,.6,0]},ash:{rate:8,angle:95,spread:40,speed:[8,20],life:[5,9],gravity:4,drag:.5,wind:2,wander:20,size:[2,2],colors:[10132122,6974058],alpha:[0,.7,.7,0],collide:"die",area:[700,8]}});for(let e of Object.keys(Iu))Object.freeze(Iu[e]);var Uk=Object.freeze(["speed","gravity","wander","area"]);var _m=128,Ck=new Float32Array(_m*Ll),Dk=Object.freeze({blend:"alpha",lit:!1,gain:1,z:0,air:!1,on:null,absorb:1});var vm={smoke:{life:3.2,len:54,sizes:[2,3,5,6],lean:22,wob:3,grow:.62,colors:[11579568,9211020,6974058]},steam:{life:1.6,len:34,sizes:[2,3,4],lean:14,wob:2,grow:.5,colors:[16777215,15263976,12632256]}},Pk=Object.freeze(Object.keys(vm));var Yk=Math.PI*2;nt();nt();Y0();var u4=Object.freeze({crest:{len:[3,12],drift:.25,period:[2.4,5]},tuft:{len:[2,7],drift:.12,period:[3,6]},streak:{len:[5,34],drift:.5,period:[0,0]}}),d4=new Float32Array(2);var p4=Math.PI*2;o0();nt();var Am=Object.freeze({EMPTY:0,SOLID:1,SAND:2,WATER:3,SMOKE:4,FIRE:5});var{EMPTY:Cl,SOLID:b4,SAND:_4,WATER:km,SMOKE:Uu,FIRE:v4}=Am;var A4=1<<Cl|1<<km|1<<Uu,k4=1<<Cl|1<<Uu,S4=1<<Cl;nt();var F4=new Float32Array(2);nt();var Dl=Object.freeze({biped:Object.freeze([0,.5]),hop:Object.freeze([0,0]),walk:Object.freeze([0,.5,.75,.25]),trot:Object.freeze([0,.5,.5,0]),gallop:Object.freeze([0,.1,.6,.5]),bound:Object.freeze([0,0,.5,.5]),tripod:Object.freeze([0,.5,.5,0,0,.5]),ripple:Object.freeze([0,.5,1/3,5/6,2/3,1/6]),tetrapod:Object.freeze([0,.5,.5,0,0,.5,.5,0])});function Fo(){return{x:0,y:0,planted:!0,swing:0,stanceT:0}}nt();var U4=Math.PI*2;var Pl=48,C4=new Float64Array(Pl+1),D4=new Float64Array(Pl+1),P4=new Float64Array(Pl+1);nt();var tS=Math.PI*2;var nS=Fo();nt();var rS=Math.PI*2;var Tm=()=>({x:0,y:0,tx:1,ty:0,curv:0});var iS=Tm();var lS=new Float64Array(3);nt();var uS=Object.freeze({front:Math.PI/2,threeQuarter:Math.PI/4,side:0,threeQuarterBack:-Math.PI/4,back:-Math.PI/2,sideLeft:Math.PI,threeQuarterLeft:3*Math.PI/4,threeQuarterBackLeft:-3*Math.PI/4}),dS={1:[["side",0]],2:[["front",Math.PI/2],["side",0]],3:[["front",Math.PI/2],["side",0],["back",-Math.PI/2]],4:[["front",Math.PI/2],["3/4",Math.PI/4],["side",0],["back",-Math.PI/2]],5:[["front",Math.PI/2],["3/4",Math.PI/4],["side",0],["3/4 back",-Math.PI/4],["back",-Math.PI/2]],8:[["front",Math.PI/2],["3/4",Math.PI/4],["side",0],["3/4 back",-Math.PI/4],["back",-Math.PI/2],["3/4 back L",-3*Math.PI/4],["side L",Math.PI],["3/4 L",3*Math.PI/4]]};var Lo=[];function Cu(e,t,n,a,r,o=0){let s=null;for(let i=0;i<Lo.length;i++)if(Lo[i].name===e){s=Lo[i];break}return s||(s={name:e,x:0,y:0,w:0,h:0,t:0},Lo.push(s)),s.x=t,s.y=n,s.w=a,s.h=r,s.t=o,s}var pS=new Float64Array(4),Em=new Map,Rm=new Map;var No=e=>Em.get(e),Du=e=>Rm.get(e),zo=()=>Lo;nt();nt();var Pu=Object.freeze({hero:24,actor:14,subject:40,crowd:10,tiny:6,closeup:80}),Gu=24,Fm=Object.freeze(["face","snout","muzzle","beak","bill","nose","mouth","jaw","eye","eyes","brow"]),Lm=-.2,Nm=40;function Bl(e,t){let n=(e>>16&255)-(t>>16&255),a=(e>>8&255)-(t>>8&255),r=(e&255)-(t&255);return Math.sqrt(.3*n*n+.59*a*a+.11*r*r)/255}function zm(e,t={}){let n=e.G,a=n.w,r=n.bb,o=e.rig,s=e.info,i=[],l=[];if(r[2]<r[0])return{problems:i,notes:l};let c=Object.keys(e.part),f=r[3]-r[1]+1,h=new Uint32Array(33);for(let w=r[1];w<=r[3];w++)for(let E=r[0];E<=r[2];E++)h[n.part[w*a+E]]++;for(let w of c)e.squeezed[e.part[w]]&&h[e.part[w]]&&l.push(`part '${w}' is placed with fig.z() and drawn without fig.solid(k): in this view it is 0\u20131 px wide (wrap its shapes in fig.solid(k), k = its width across / its depth along u)`);for(let[w,E]of t.pairs??(o?o.pairs:[])){let C=e.part[w],F=e.part[E];if(C===void 0||F===void 0||!h[C]||!h[F])continue;let H=s.steps[C],j=s.base[C]-s.dim[C],W=s.base[F]-s.dim[F],G=H===s.steps[F];for(let $=0;G&&$<H;$++)G=e.colors[s.key0[C]+$]===e.colors[s.key0[F]+$];if(G){let $=Math.abs(j-W);$<2?i.push(`limb-split: '${w}' and its far twin '${E}' are ${$} ramp step${$===1?"":"s"} apart (far: { dim: 2 } or far: { ramp })`):j>W&&j<=0&&i.push(`limb-split: '${w}' has its mid tone on the ramp's darkest step, so its far twin '${E}' cannot go under it (base: 1 or more on the near limb, or far: { ramp })`)}else{let $=(Y,ee)=>e.colors[s.key0[Y]+Math.max(0,Math.min(s.steps[Y]-1,ee))],te=Bl($(C,j),$(F,W));te<.12&&i.push(`limb-split: '${w}' and its far twin '${E}' are ${te.toFixed(2)} apart in colour, 0.12 needed (a darker or another-hued far ramp)`)}}if(!o)return{problems:i,notes:l};o.v[1]>.05&&f<Pu.closeup&&i.push(`whole-px: the body sits ${o.v[1].toFixed(2)} px off the px grid, smooth on a ${f} px figure (leave smooth off under ${Pu.closeup} px)`);let u=e.front,d=u>=.85?"front":u<=-.85?"back":"";if(!d||f<Nm)return{problems:i,notes:l};let p=w=>w.map(E=>e.part[E]).filter(E=>E!==void 0),g=p(o.head),y=p(o.face),M=(w,E,C)=>{if(w<1||E<1||w>=a-1||E>=n.h-1)return!1;let F=E*a+w;return C.includes(n.part[F])&&n.part[F-1]!==0&&n.part[F+1]!==0&&n.part[F-a]!==0&&n.part[F+a]!==0},S=o.eyes;if(S&&S.want>0){let w=S.on[0]+S.on[1];if(d==="back")w&&i.push(`view-drawn: back view shows ${w===1?"an eye":"eyes"}`);else if(w<S.want)i.push(`view-drawn: front view shows ${w} of ${S.want} eye${S.want===1?"":"s"} (eyes.spread: about half the head's half width)`);else{let E=0;for(let C=0;C<2;C++)if(S.on[C]){let F=!0,H=0;for(let j=0;j<S.h;j++)for(let W=0;W<S.w;W++){let G=S.x[C]+W+n.ox,$=S.y[C]+j+n.oy;M(G,$,g)?y.includes(n.part[$*a+G])&&H++:F=!1}(!F||H*2>S.w*S.h)&&E++}E&&i.push(`view-drawn: front view: ${E===1?"an eye is":"both eyes are"} off the head, on its outline or on the snout (spread + w / 2 inside the head's half width \u2212 1, clear of the snout)`)}}if(d==="back"){let w=c.filter(C=>o.face.includes(C)||C.replace(/([a-z0-9])([A-Z])/g,"$1 $2").toLowerCase().split(/[^a-z]+/).some(F=>Fm.includes(F))),E=p(w);for(let C of w){let F=e.part[C];if(F===void 0||!h[F])continue;let H=0;for(let j=r[1];j<=r[3];j++){let W=-1,G=-1;for(let $=r[0];$<=r[2];$++)g.includes(n.part[j*a+$])&&!E.includes(n.part[j*a+$])&&(W<0&&(W=$),G=$);for(let $=W+1;$<G;$++)n.part[j*a+$]===F&&H++}H>=4&&i.push(`view-drawn: back view shows '${C}' on the back of the head, ${H} px (draw a face part before the head while fig.front < -0.2)`)}}let x=new Int8Array(33).fill(-1);o.legs.forEach((w,E)=>{let C=e.part[w];C!==void 0&&(x[C]=E)}),o.feet.forEach((w,E)=>{let C=e.part[w];C!==void 0&&x[C]<0&&(x[C]=E)});let m=1e9,b=-1;for(let w=r[1];w<=r[3];w++)for(let E=r[0];E<=r[2];E++)x[n.part[w*a+E]]>=0&&(w<m&&(m=w),w>b&&(b=w));if(o.v[0]>=2&&b>=m){let w=b-m+1,E=Math.max(3,Math.round(w*.2)),C=0,F=0,H=1e9,j=1e9,W=-1;for(let G=r[0];G<=r[2];G++)x[n.part[b*a+G]]>=0&&(G<j&&(j=G),W=G);for(let G=m;G<=r[3];G++){let $=0,te=0,Y=-1,ee=0,K=0,k=!1,_=0;for(let T=r[0];T<=r[2]+1;T++){let L=T<=r[2]?n.part[G*a+T]:0,V=L?x[L]:-1;V!==Y&&(Y>=0&&($++,te>ee&&(ee=te)),te=0,Y=V),te++,L?(K++,(V>=0||G>b&&T>=j&&T<=W)&&(k=!0)):(k&&K>_&&(_=K),K=0,k=!1)}if(G>b){_>F&&(F=_);continue}G>=m+(w>>1)&&$>C&&(C=$),G>b-E?_>F&&(F=_):G>b-2*E&&ee>0&&ee<H&&(H=ee)}C<2?i.push(`view-drawn: ${d} view shows one leg (set the pair's roots apart across the body: the z of \`at\`)`):o.v[2]&&H<1e9&&F<=H&&i.push(`view-drawn: ${d} view: the feet are no wider than the legs, ${F} px on ${H} px (a plan limb's foot: [len, r, across])`)}return{problems:i,notes:l}}function Hi(e,t){let n=e.G,a=n.bb,r=n.w;if(a[2]<a[0])return{w:0,h:0,bits:new Uint8Array(0)};let o=a[2]-a[0]+1,s=a[3]-a[1]+1,i=new Uint8Array(o*s),l=t?t.map(c=>e.part[c]).filter(c=>c!==void 0):null;for(let c=0;c<s;c++)for(let f=0;f<o;f++){let h=(c+a[1])*r+f+a[0],u=n.part[h];i[c*o+f]=u?l?l.includes(u)&&n.tone[h]!==1?1:0:1:0}return{w:o,h:s,bits:i}}var ba=(e,t)=>(.2126*e.data[t]+.7152*e.data[t+1]+.0722*e.data[t+2])/255,q0=(e,t)=>{if(!e.length)return NaN;let n=e.slice().sort((a,r)=>a-r);return n[Math.min(n.length-1,Math.max(0,Math.round(t*(n.length-1))))]};function ju(e,t,n={}){let a=e.width,r=e.height,o=dt([a,r]),s=n.ring??o.px(4,3),i=Math.round(t.x),l=Math.round(t.y),c=Math.round(t.w),f=Math.round(t.h),h=(R,z)=>R>=0&&z>=0&&R<a&&z<r,u=[],d=[];for(let R=l-s;R<l+f+s;R++)for(let z=i-s;z<i+c+s;z++){if(z>=i&&z<i+c&&R>=l&&R<l+f||!h(z,R))continue;let D=(R*a+z)*4;u.push(ba(e,D)),d.push(e.data[D]<<16|e.data[D+1]<<8|e.data[D+2])}let p=new Uint8Array(Math.max(0,c*f)),g=n.mask,y=[...new Set(d)],M=(R,z)=>{let D=((l+z)*a+i+R)*4,Q=e.data[D],de=e.data[D+1],we=e.data[D+2],Se=1e9;for(let Te of y){let ye=Q-(Te>>16),oe=de-(Te>>8&255),be=we-(Te&255),ne=ye*ye+oe*oe+be*be;if(ne<Se&&(Se=ne),Se<400)break}return Se>=400},S=NaN;if(g&&g.w===c&&g.h===f){p.set(g.bits);let R=0,z=0;for(let D=0;D<f;D++)for(let Q=0;Q<c;Q++)p[D*c+Q]&&h(i+Q,l+D)&&(R++,M(Q,D)&&z++);S=R?z/R:0}else for(let R=0;R<f;R++)for(let z=0;z<c;z++)h(i+z,l+R)&&(p[R*c+z]=M(z,R)?1:0);let x=[],m=0,b=0,w=[-1,1,0,0],E=[0,0,-1,1];for(let R=0;R<f;R++)for(let z=0;z<c;z++){if(!p[R*c+z]||!h(i+z,l+R))continue;let D=ba(e,((l+R)*a+i+z)*4);x.push(D);let Q=!1,de=0;for(let we=0;we<4;we++){let Se=z+w[we],Te=R+E[we];if(Se>=0&&Te>=0&&Se<c&&Te<f&&p[Te*c+Se]||!h(i+Se,l+Te))continue;Q=!0;let oe=Math.abs(D-ba(e,((l+Te)*a+i+Se)*4));oe>de&&(de=oe)}Q&&(m++,de>=.08&&b++)}let C=q0(x,.5),F=q0(u,.5),H=Math.abs(C-F),j=q0(x,.9)-q0(x,.1),W=m?b/m:0,G=NaN,$=NaN,te=NaN,Y=NaN,ee=NaN,K=NaN,k=n.face;if(k&&k.w===c&&k.h===f){let R=[],z=[],D=[],Q=1e9,de=1e9,we=-1,Se=-1;for(let Te=0;Te<f;Te++)for(let ye=0;ye<c;ye++)if(k.bits[Te*c+ye]&&h(i+ye,l+Te)){let oe=ba(e,((l+Te)*a+i+ye)*4);R.push(oe),k.bits[Te*c+ye]===1&&z.push(oe),ye<Q&&(Q=ye),ye>we&&(we=ye),Te<de&&(de=Te),Te>Se&&(Se=Te)}if(R.length>=6){let Te=q0(z.length>=6?z:R,.5);ee=q0(R,.5),te=Te,G=0,K=z.length>=Um?Te:ee;let ye=ee,oe=[0,0,0,0,0,0,0,0];for(let ge=de;ge<=Se;ge++)for(let _e=Q;_e<=we;_e++){if(!k.bits[ge*c+_e]||!h(i+_e,l+ge))continue;let Ie=0;for(let X=-1;X<=1;X++)for(let ce=-1;ce<=1;ce++){let Ee=_e+ce,me=ge+X;(ce||X)&&(Ee<0||me<0||Ee>=c||me>=f||!k.bits[me*c+Ee]||!h(i+Ee,l+me)||(oe[Ie++]=ba(e,((l+me)*a+i+Ee)*4)))}if(Ie<5)continue;let Ue=oe.slice(0,Ie).sort((X,ce)=>X-ce),Ye=Ue[Ie>>1]-ba(e,((l+ge)*a+i+_e)*4);Ye>G&&(G=Ye,ye=Ue[Ie>>1])}Y=0;for(let ge=0;ge<R.length;ge++)Math.abs(R[ge]-ye)<=.12&&Y++;let be=n.over&&n.over.w===c&&n.over.h===f?n.over:null,ne=!!be;if(be){for(let ge=0;ge<be.bits.length;ge++)if(be.bits[ge]){ne=!1;break}}let he=[];if(!ne)for(let ge=de-3;ge<=Se+3;ge++)for(let _e=Q-3;_e<=we+3;_e++){if(_e<0||ge<0||_e>=c||ge>=f||k.bits[ge*c+_e]||!p[ge*c+_e]||!h(i+_e,l+ge))continue;let Ie=Math.abs(ba(e,((l+ge)*a+i+_e)*4)-Te);_e>0&&ge>0&&_e<c-1&&ge<f-1&&p[ge*c+_e-1]&&p[ge*c+_e+1]&&p[(ge-1)*c+_e]&&p[(ge+1)*c+_e]?D.push(Ie):he.push(Ie)}if(D.length<4)for(let ge=0;ge<he.length;ge++)D.push(he[ge]);D.length>=4&&($=q0(D,.5))}}let _=0,T=0,L=NaN,V=0;{let R=f,z=-1;for(let oe=0;oe<f;oe++)for(let be=0;be<c;be++)p[oe*c+be]&&(oe<R&&(R=oe),oe>z&&(z=oe));V=z>=R?z-R+1:0;let D=R+Math.ceil(V*(n.headShare??.34)),Q=[],de=(oe,be)=>ba(e,((l+be)*a+i+oe)*4),we=(oe,be)=>oe>0&&be>0&&oe<c-1&&be<f-1&&h(i+oe,l+be)&&p[be*c+oe]&&p[be*c+oe-1]&&p[be*c+oe+1]&&p[(be-1)*c+oe]&&p[(be+1)*c+oe];for(let oe=R;oe<D&&oe<f;oe++)for(let be=0;be<c;be++)we(be,oe)&&Q.push(de(be,oe));let Se=Q.length>=4?(q0(Q,.1)+q0(Q,.9))/2:0,Te=NaN,ye=[0,0,0,0,0,0,0,0];for(let oe=R;oe<D&&oe<f;oe++)for(let be=0;be<c;be++){if(!we(be,oe))continue;let ne=de(be,oe);if(ne>Se)continue;let he=0,ge=0;for(let Ye=-1;Ye<=1;Ye++)for(let X=-1;X<=1;X++){if(!(X||Ye))continue;let ce=be+X,Ee=oe+Ye;if(ce<0||Ee<0||ce>=c||Ee>=f||!p[Ee*c+ce]||!h(i+ce,l+Ee))continue;let me=de(ce,Ee);ye[he++]=me,me>Se&&ge++}if(he<7||ge<5)continue;let _e=ye.slice(0,he).sort((Ye,X)=>Ye-X),Ie=_e[he>>1],Ue=Ie-ne;Ue>_&&(_=Ue,Te=Ie)}if(Q.length>=4&&(L=q0(Q,.9)-q0(Q,.1)),Te===Te)for(let oe=0;oe<Q.length;oe++)Math.abs(Q[oe]-Te)<=.08&&T++}let U={},I=n.minPart??.12,P=n.partRing??o.px(3,2);if(n.parts)for(let R of Object.keys(n.parts)){let z=n.parts[R];if(!z||z.w!==c||z.h!==f){U[R]={px:0,contrast:NaN,ok:!0,range:NaN};continue}let D=[],Q=c+2*P,de=new Uint8Array(Q*(f+2*P)),we=[[],[],[]],Se=[[],[],[]];for(let oe=0;oe<f;oe++)for(let be=0;be<c;be++){if(!z.bits[oe*c+be]||!h(i+be,l+oe))continue;let ne=((l+oe)*a+i+be)*4;we[0].push(e.data[ne]),we[1].push(e.data[ne+1]),we[2].push(e.data[ne+2]),D.push(ba(e,ne));for(let he=-P;he<=P;he++)for(let ge=-P;ge<=P;ge++){let _e=be+ge,Ie=oe+he,Ue=(Ie+P)*Q+_e+P;if(de[Ue]||!h(i+_e,l+Ie)||(de[Ue]=1,_e>=0&&Ie>=0&&_e<c&&Ie<f&&p[Ie*c+_e]))continue;let Ye=((l+Ie)*a+i+_e)*4;Se[0].push(e.data[Ye]),Se[1].push(e.data[Ye+1]),Se[2].push(e.data[Ye+2])}}let Te=oe=>Math.round(q0(oe[0],.5))<<16|Math.round(q0(oe[1],.5))<<8|Math.round(q0(oe[2],.5)),ye=we[0].length>=2&&Se[0].length>=4?Bl(Te(we),Te(Se)):NaN;U[R]={px:we[0].length,contrast:ye,ok:!(ye<I),range:D.length?q0(D,.9)-q0(D,.1):NaN}}let v=[];if(x.length<8)v.push(`only ${x.length} figure px found in the box: pass o.mask (figureMask) or check the box`);else{(n.features??n.role==="hero")&&V>=Gu&&(_<(n.minMark??.25)?v.push(`face: no eye with skin round it in the head (the top ${Math.round((n.headShare??.34)*100)} % of the figure; strongest dark mark ${_.toFixed(2)} < ${n.minMark??.25}): it reads as a blob (an eye in the outline colour on a lighter face patch: createBiped face: true, head share \u2265 0.3)`):T<8&&v.push(`face: the tone round the eye covers only ${T} px: the face is too small to read (head share \u2265 0.3, a shorter hair cap, createBiped face: true)`),L===L&&L<.15&&v.push(`head: its inside spans only ${L.toFixed(2)} in luma: hair, skin and eye are one value under this light (hair 2+ steps off the skin, a lighter face patch)`));for(let R of Object.keys(U)){let z=U[R];z.ok||v.push(`part '${R}': only ${z.contrast.toFixed(2)} (colour distance) from what is behind it: it vanishes (contrastRamp(color, against), or a hue the background does not have)`)}W<.55&&v.push(`silhouette: only ${Math.round(W*100)} % of its edge stands \u2265 0.08 off what is beside it: it melts into the surroundings (darken the outline side away from the key, add a rim on the lit side, or move it off a same-value area)`),H<.05&&W<.75&&v.push(`value: the figure (${C.toFixed(2)}) sits on the same value as its surroundings (${F.toFixed(2)}): step its ramps apart or put it on a lighter / darker area`),j<.1&&v.push(`form: the inside spans only ${j.toFixed(2)} in luma under this light: the key flattens it (a ramp with more value range, a lit edge, less ambient on it)`),G===G&&G<Math.max(.15,.5*K)&&v.push(`face: the darkest marks sit only ${G.toFixed(2)} under the skin (${K.toFixed(2)}): the eye and brow do not read (an eye in the outline colour, a brow mark, form tones turned to the light, characters.md \xA70.6)`),$===$&&$<.1&&v.push(`face: the skin (\xB1${$.toFixed(2)}) is the same value as the hair and top round it under this light: the head reads as one blob (hair 2+ steps darker, a top off the key's hue, characters.md \xA70.6)`)}return{ok:v.length===0,problems:v,px:x.length,edge:W,figLuma:C,bgLuma:F,sep:H,range:j,faceLuma:te,faceMark:G,faceSep:$,faceSkin:Y,visible:S,headMark:_,skinPx:T,headRange:L,parts:U}}var Bu=Object.freeze({head:Object.freeze(["head","face","hair","hat","hood","ear","ears","beak","snout","jaw","horn","horns","brow","eye","eyes"]),legs:Object.freeze(["leg","legs","shoe","shoes","foot","feet","boot","boots","thigh","shin","knee","paw","paws","hoof","hooves"])});function Om(e){let t={},n=e.rig;for(let a of Object.keys(e.part)){let r=a.replace(/([a-z0-9])([A-Z])/g,"$1 $2").toLowerCase().split(/[^a-z]+/),o=n&&(n.head.includes(a)||n.face.includes(a))?"head":n&&(n.legs.includes(a)||n.feet.includes(a))?"legs":r.some(s=>Bu.head.includes(s))?"head":r.some(s=>Bu.legs.includes(s))?"legs":"body";(t[o]||(t[o]=[])).push(a)}return t}var Hu=Object.freeze(["head","face"]),Im=Object.freeze(["hair","hat","hood","cap","helm","helmet"]),Um=12,Cm=new Uint8Array(0);function Dm(e){let t=e.rig,n=Object.keys(e.part),a=t&&Array.isArray(t.head)?n.filter(r=>t.head.includes(r)&&!Hu.includes(r)):n.filter(r=>r.replace(/([a-z0-9])([A-Z])/g,"$1 $2").toLowerCase().split(/[^a-z]+/).some(o=>Im.includes(o)));return a.length?Hi(e,a):null}function Pm(e,t=Hu){let n=t.filter(l=>e.part[l]!==void 0);if(!n.length)return null;let a=Hi(e,n),r=e.G,o=r.bb,s=r.w,i=e.info;for(let l=0;l<a.h;l++)for(let c=0;c<a.w;c++){if(!a.bits[l*a.w+c])continue;let f=(l+o[1])*s+c+o[0],h=r.part[f];!i.flat[h]&&i.base[h]>i.dim[h]&&r.tone[f]===i.key0[h]&&(a.bits[l*a.w+c]=2)}return a}function Ku(e,t={}){let n=[],a=Math.floor(t.camX??0),r=Math.floor(t.camY??0);for(let o of zo()){if(t.names&&!t.names.includes(o.name))continue;let s=No(o.name)?Du(o.name):void 0,i={x:o.x-a,y:o.y-r,w:o.w,h:o.h},l={};if(t.roles&&t.roles[o.name]&&(l.role=t.roles[o.name]),s){l.mask=Hi(s);let h=s.front<=Lm,u=h?null:Pm(s);u&&(l.face=u,l.over=Dm(s)??{w:l.mask.w,h:l.mask.h,bits:Cm}),h&&(l.features=!1)}let c=ju(e,i,l),f=[];if(s){let h=zm(s);f=h.notes;for(let u of h.problems)c.problems.push(u);h.problems.length&&(c.ok=!1)}if(s&&t.parts!==!1){let h=t.parts||Om(s),u={};for(let d of Object.keys(h)){let p=h[d].filter(g=>s.part[g]!==void 0);p.length&&(u[d]=Hi(s,p))}Object.keys(u).length&&(c.parts=ju(e,i,{mask:l.mask,parts:u}).parts)}n.push({name:o.name,...c,notes:f})}return n}Y0();o0();var RS=Math.PI*2;Y0();o0();nt();var DS=Math.PI*2;var jS=new Float64Array(2);var GS=Math.PI*2,HS=Object.freeze({});var WS=Object.freeze({});nt();Y0();o0();var h6=Math.PI*2,u6=Object.freeze(["idle","run","anticipate","rise","apex","fall","land","climb"]);var d6=new Uint8Array([0,1,2,3,3,3,4,5]);var p6=Object.freeze(["idle","travel","air","land","slide","wall","climb","sit","swim"]),Hm=Object.freeze({PHASE:0,CLIMB:1,AIRK:2,LANDK:3,SPEEDK:4,TIME:5,SWIM:9,K:10,STRIDE:11,TURN:12});nt();var g6=Math.PI*2,Km=8,Wm=9,Xm=10,Vm=11,Ym=12,Zm=13,qm=14,b6=Object.freeze({FEET:0,PITCH:Km,LIFT:Wm,SY:Xm,TAIL:Vm,HEAD:Ym,EAR:Zm,SIZE:qm});var T6=Math.PI*2,E6=Object.freeze(["sine","linear","hold","bounce","in","out"]);var $m=Object.freeze({left:"\u25C0",right:"\u25B6",up:"\u25B2",down:"\u25BC",arrowL:"\u2190",arrowR:"\u2192",arrowU:"\u2191",arrowD:"\u2193",heart:"\u2665",bolt:"\u26A1",diamond:"\u25C6",dot:"\u2022",ellipsis:"\u2026",times:"\xD7",check:"\u2713",cursor:"\uE002"});var Jm={A:".###./#...#/#...#/#####/#...#/#...#/#...#",B:"####./#...#/#...#/####./#...#/#...#/####.",C:".####/#..../#..../#..../#..../#..../.####",D:"####./#...#/#...#/#...#/#...#/#...#/####.",E:"#####/#..../#..../####./#..../#..../#####",F:"#####/#..../#..../####./#..../#..../#....",G:".####/#..../#..../#.###/#...#/#...#/.####",H:"#...#/#...#/#...#/#####/#...#/#...#/#...#",I:"###/.#./.#./.#./.#./.#./###",J:"..###/...#./...#./...#./...#./#..#./.##..",K:"#...#/#..#./#.#../##.../#.#../#..#./#...#",L:"#..../#..../#..../#..../#..../#..../#####",M:"#...#/##.##/#.#.#/#.#.#/#...#/#...#/#...#",N:"#...#/##..#/##..#/#.#.#/#..##/#..##/#...#",O:".###./#...#/#...#/#...#/#...#/#...#/.###.",P:"####./#...#/#...#/####./#..../#..../#....",Q:".###./#...#/#...#/#...#/#.#.#/#..#./.##.#",R:"####./#...#/#...#/####./#.#../#..#./#...#",S:".####/#..../#..../.###./....#/....#/####.",T:"#####/..#../..#../..#../..#../..#../..#..",U:"#...#/#...#/#...#/#...#/#...#/#...#/.###.",V:"#...#/#...#/#...#/#...#/.#.#./.#.#./..#..",W:"#...#/#...#/#...#/#.#.#/#.#.#/#.#.#/.#.#.",X:"#...#/#...#/.#.#./..#../.#.#./#...#/#...#",Y:"#...#/#...#/.#.#./..#../..#../..#../..#..",Z:"#####/....#/...#./..#../.#.../#..../#####",0:".###./#...#/#..##/#.#.#/##..#/#...#/.###.",1:".#./##./.#./.#./.#./.#./###",2:".###./#...#/....#/...#./..#../.#.../#####",3:"####./....#/....#/.###./....#/....#/####.",4:"...#./..##./.#.#./#..#./#####/...#./...#.",5:"#####/#..../####./....#/....#/#...#/.###.",6:".###./#..../#..../####./#...#/#...#/.###.",7:"#####/....#/...#./...#./..#../..#../..#..",8:".###./#...#/#...#/.###./#...#/#...#/.###.",9:".###./#...#/#...#/.####/....#/....#/.###.",".":"./././././#/#",",":"./././././#/#/#",":":"./#/#/././#/#",";":"./#/#/././#/#/#","!":"#/#/#/#/#/./#","?":".###./#...#/....#/..##./..#../...../..#..","'":"#/#",'"':"#.#/#.#","-":"..../..../..../####","+":"...../..#../..#../#####/..#../..#..","/":"....#/....#/...#./..#../.#.../#..../#....","\\":"#..../#..../.#.../..#../...#./....#/....#","(":".#/#./#./#./#./#./.#",")":"#./.#/.#/.#/.#/.#/#.","[":"##/#./#./#./#./#./##","]":"##/.#/.#/.#/.#/.#/##","%":"##..#/##.#./...#./..#../.#.../.#.##/#..##","#":".#.#./.#.#./#####/.#.#./#####/.#.#./.#.#.","*":"...../#.#.#/.###./#####/.###./#.#.#","=":"..../..../####/..../####","<":"...#/..#./.#../#.../.#../..#./...#",">":"#.../.#../..#./...#/..#./.#../#...",_:"...../...../...../...../...../...../#####","`":"#./.#","{":".##/.#./.#./#../.#./.#./.##","}":"##./.#./.#./..#/.#./.#./##.","&":".##../#..#./#..#./.##../#.#.#/#..#./.##.#","@":".###./#...#/#.###/#.#.#/#.###/#..../.####",$:"..#../.####/#.#../.###./..#.#/####./..#..","~":"...../...../.#..#/#.##.","^":".#./#.#","|":"#/#/#/#/#/#/#","\u25C0":"...#/..##/.###/####/.###/..##/...#","\u25B6":"#.../##../###./####/###./##../#...","\u25B2":"......./...#.../..###../.#####./#######","\u25BC":"......./......./#######/.#####./..###../...#...","\u2190":"...../..#../.#.../#####/.#.../..#..","\u2192":"...../..#../...#./#####/...#./..#..","\u2191":"..#../.###./#.#.#/..#../..#../..#../..#..","\u2193":"..#../..#../..#../..#../#.#.#/.###./..#..","\u2665":"......./.##.##./#######/#######/.#####./..###../...#...","\u26A1":"...##/..##./.##../#####/..##./.##../##...","\uE002":"#..../##.../###../####./###../##.../#....","\u25C6":"...../..#../.###./#####/.###./..#..","\u2022":".../.../.#./###/.#.","\u2026":"...../...../...../...../...../...../#.#.#","\xD7":".../.../#.#/.#./#.#","\u2713":"...../....#/...#./#.#../.#...","\u2013":"...../...../...../#####","\u2014":"......./......./......./#######","\u2018":".#/##","\u2019":"##/#.","\u201C":".#.#/####","\u201D":"####/#.#.","\xB0":".#./#.#/.#.","\xB7":"./././#","\u2212":"..../..../..../####","\xF7":"...../..#../...../#####/...../..#..","\xB1":"...../..#../..#../#####/..#../..#../#####"},Qm={a:".##./#..#/####/#..#/#..#",b:"###./#..#/###./#..#/###.",c:".###/#.../#.../#.../.###",d:"###./#..#/#..#/#..#/###.",e:"####/#.../###./#.../####",f:"####/#.../###./#.../#...",g:".###/#.../#.##/#..#/.###",h:"#..#/#..#/####/#..#/#..#",i:"#/#/#/#/#",j:"..#/..#/..#/#.#/.#.",k:"#..#/#.#./##../#.#./#..#",l:"#../#../#../#../###",m:"#...#/##.##/#.#.#/#...#/#...#",n:"#..#/##.#/#.##/#..#/#..#",o:".##./#..#/#..#/#..#/.##.",p:"###./#..#/###./#.../#...",q:".##./#..#/#..#/#.#./.#.#",r:"###./#..#/###./#.#./#..#",s:".###/#.../.##./...#/###.",t:"###/.#./.#./.#./.#.",u:"#..#/#..#/#..#/#..#/.##.",v:"#...#/#...#/.#.#./.#.#./..#..",w:"#...#/#...#/#.#.#/#.#.#/.#.#.",x:"#..#/#..#/.##./#..#/#..#",y:"#.#/#.#/.#./.#./.#.",z:"####/...#/.##./#.../####"},e2={M:"##...##/###.###/#######/##.#.##/##...##/##...##/##...##",N:"##..##/###.##/###.##/######/##.###/##.###/##..##",W:"##...##/##...##/##...##/##.#.##/##.#.##/#######/.##.##.",X:"##..##/##..##/.####./..##../.####./##..##/##..##",K:"##..##/##.##./####../###.../####../##.##./##..##",V:"##..##/##..##/##..##/##..##/.####./.####./..##..",Y:"##..##/##..##/.####./..##../..##../..##../..##..",Z:"######/...###/...##./..##../.##.../###.../######",0:".####./##..##/##.###/######/###.##/##..##/.####.",2:".####./##..##/....##/...##./..##../.##.../######",4:"...##./..###./.####./##.##./######/...##./...##.",7:"######/....##/...##./...##./..##../..##../..##..","%":"##..##/##.##./...##./..##../.##.../.##.##/##..##","#":".##.##./.##.##./#######/.##.##./#######/.##.##./.##.##.","*":"....../#.##.#/.####./######/.####./#.##.#","/":"....##/....##/...##./..##../.##.../##..../##....","?":".####./##..##/....##/...##./..##../....../..##..","&":".###../##.##./##.##./.###../##.###/##.##./.###.#","@":".####./##..##/##.###/##.#.#/##.###/##..../.#####","\u2665":"......./.##.##./#######/#######/.#####./..###../...#...","\u26A1":"...###/..###./.###../######/..###./.###../###...","\u25C0":"...#/..##/.###/####/.###/..##/...#","\u25B6":"#.../##../###./####/###./##../#...","\u25B2":"......./...#.../..###../.#####./#######","\u25BC":"......./......./#######/.#####./..###../...#...","\uE002":"#..../##.../###../####./###../##.../#....","\u25C6":"...../..#../.###./#####/.###./..#..","\u2713":"....../....##/...##./##.##./.###../..#...","\u2026":"......../......../......../......../......../##.##.##/##.##.##","\xB0":".##./#..#/#..#/.##."},t2={A:".#./#.#/###/#.#/#.#",B:"##./#.#/##./#.#/##.",C:".##/#../#../#../.##",D:"##./#.#/#.#/#.#/##.",E:"###/#../##./#../###",F:"###/#../##./#../#..",G:".##/#../#.#/#.#/.##",H:"#.#/#.#/###/#.#/#.#",I:"#/#/#/#/#",J:"..#/..#/..#/#.#/.#.",K:"#.#/#.#/##./#.#/#.#",L:"#../#../#../#../###",M:"#...#/##.##/#.#.#/#...#/#...#",N:"#..#/##.#/#.##/#..#/#..#",O:".#./#.#/#.#/#.#/.#.",P:"##./#.#/##./#../#..",Q:".#./#.#/#.#/#.#/.##",R:"##./#.#/##./#.#/#.#",S:".##/#../.#./..#/##.",T:"###/.#./.#./.#./.#.",U:"#.#/#.#/#.#/#.#/###",V:"#.#/#.#/#.#/#.#/.#.",W:"#...#/#...#/#.#.#/#.#.#/.#.#.",X:"#.#/#.#/.#./#.#/#.#",Y:"#.#/#.#/.#./.#./.#.",Z:"###/..#/.#./#../###",0:"###/#.#/#.#/#.#/###",1:".#/##/.#/.#/.#",2:"##./..#/.#./#../###",3:"##./..#/.#./..#/##.",4:"#.#/#.#/###/..#/..#",5:"###/#../##./..#/##.",6:".##/#../###/#.#/###",7:"###/..#/.#./.#./.#.",8:"###/#.#/###/#.#/###",9:"###/#.#/###/..#/##.",".":"./././#",",":"./././#/#",":":"./#/./#","!":"#/#/#/./#","?":"##./..#/.#./.../.#.","-":".../.../###","+":".../.#./###/.#.","/":"..#/..#/.#./#../#..","(":".#/#./#./#./.#",")":"#./.#/.#/.#/#.","'":"#/#","%":"#.#/..#/.#./#../#.#","=":".../###/.../###","<":"..#/.#./#../.#./..#",">":"#../.#./..#/.#./#..","[":"##/#./#./#./##","]":"##/.#/.#/.#/##",_:".../.../.../.../###","*":".../#.#/.#./#.#","\u25C0":"..#/.##/###/.##/..#","\u25B6":"#../##./###/##./#..","\u25B2":"...../..#../.###./#####","\u25BC":"...../#####/.###./..#..","\u2665":"#.#/###/###/.#.","\u26A1":"..#/.#./###/.#./#..","\u25C6":".../.#./###/.#.","\u2022":".../.../#","\xD7":".../#.#/.#./#.#","\u2713":".../..#/#.#/.#.","\uE002":"#../##./###/##./#..",'"':"#.#/#.#","#":"#.#/###/#.#/###/#.#",$:".##/##./.#./.##/##.","&":".#./#.#/.#./#.#/.##",";":"./#/./#/#","@":".##./#..#/#.##/#.../.###","\\":"#../#../.#./..#/..#","^":".#./#.#","`":"#./.#","{":".#/.#/#./.#/.#","|":"#/#/#/#/#","}":"#./#./.#/#./#.","~":"..../..../.#.#/#.#.","\u2190":"..#../.#.../#####/.#.../..#..","\u2192":"..#../...#./#####/...#./..#..","\u2191":"..#../.###./#.#.#/..#../..#..","\u2193":"..#../..#../#.#.#/.###./..#..","\u2026":"...../...../...../...../#.#.#","\u2013":"..../..../####","\u2014":"....../....../######","\u2018":".#/##","\u2019":"##/#.","\u201C":".#.#/####","\u201D":"####/#.#.","\xB0":".#./#.#/.#.","\xB7":"././#","\u2212":".../.../###","\xF7":".#./.../###/.../.#.","\xB1":".#./###/.#./.../###"},n2={"\u201A":",","\u201E":'"',"\u2032":"'","\u2033":'"',"\u2010":"-","\u2011":"-","\u2012":"-","\u2015":"\u2014","\u2039":"<","\u203A":">","\xAB":"<","\xBB":">","\u2715":"\xD7","\u2716":"\xD7","\u2219":"\xB7","\xB4":"'",\u02BC:"\u2019"};function Hl(e,t){e.set(160,{bits:null,w:0,h:0,adv:t,yo:0});for(let[n,a]of Object.entries(n2)){let r=e.get(a.charCodeAt(0));r&&!e.has(n.charCodeAt(0))&&e.set(n.charCodeAt(0),r)}}function rr(e,t=0){let n=e.split("/"),a=0;for(let i of n)i.length>a&&(a=i.length);let r=0;for(;r<n.length-1&&!n[r].includes("#");)r++;let o=n.length-r,s=new Uint8Array(a*o);for(let i=0;i<o;i++){let l=n[r+i];for(let c=0;c<l.length;c++)l.charCodeAt(c)===35&&(s[i*a+c]=1)}return{bits:s,w:a,h:o,adv:a+1,yo:t+r}}function a2(e){let t=e.w+1,n=e.h,a=e.bits,r=new Uint8Array(t*n);for(let o=0;o<n;o++)for(let s=0;s<e.w;s++)a[o*e.w+s]&&(r[o*t+s]=1,r[o*t+s+1]=1);return{bits:r,w:t,h:n,adv:t+1,yo:e.yo}}function or(e,t,n){for(let a of e.split(" "))a.length===2&&n.set(a.charCodeAt(0)<<16|a.charCodeAt(1),t)}var Gl="LT LV LY TA AT AV VA AY YA TJ FA PA FJ PJ VJ YJ WA AW T. T, Y. Y, V. V, P. P, F. F, W. W, 7. 7, L' A' 'A /A A\\ T- -T Y- -Y",r2="lt lv ly ta at av va ay ya tj fa pa fj pj Ta Tc Td Te Tg To Tq Ts Va Ya Fa Pa Ty Tu Tr Tm Tn t. t, y. y, v. v, p. p, f. f, r. r,";function o2(){let e=new Map;for(let[n,a]of Object.entries(Jm))e.set(n.charCodeAt(0),rr(a));for(let[n,a]of Object.entries(Qm))e.set(n.charCodeAt(0),rr(a,2));let t=new Map;return or(Gl,-1,t),or(r2,-1,t),or("L'",-2,t),Hl(e,4),{name:"ui",height:7,lineHeight:10,space:4,glyphs:e,kern:t,missing:rr("####/#..#/#..#/#..#/#..#/#..#/####"),scale:1}}function i2(e){let t=new Map;for(let[a,r]of e.glyphs)a>=97&&a<=122||t.set(a,a2(r));for(let[a,r]of Object.entries(e2))t.set(a.charCodeAt(0),rr(r));for(let a=97;a<=122;a++)t.set(a,t.get(a-32));let n=new Map;return or(Gl,-1,n),or(Gl.toLowerCase(),-1,n),Hl(t,5),{name:"bold",height:7,lineHeight:11,space:5,glyphs:t,kern:n,missing:rr("#####/#...#/#...#/#...#/#...#/#...#/#####"),scale:1}}function s2(){let e=new Map;for(let[n,a]of Object.entries(t2))e.set(n.charCodeAt(0),rr(a));for(let n=97;n<=122;n++)e.set(n,e.get(n-32));let t=new Map;return or("LT LY LV TA AT TJ",-1,t),or("lt ly lv ta at tj",-1,t),Hl(e,3),{name:"tiny",height:5,lineHeight:7,space:3,glyphs:e,kern:t,missing:rr("###/#.#/#.#/#.#/###"),scale:1}}var Kl=o2(),Wu=i2(Kl),Xu=s2();nt();function Wl(e){return Math.max(1,Math.round(dt(e).k))}var Vu=new WeakMap;function Yu(e,t=Wl(e)){let n=Math.max(1,Math.round(t));if(n===1)return e;let a=Vu.get(e);a||Vu.set(e,a=new Map);let r=a.get(n);return r||(r={unit:n,base:e,get width(){return Math.floor((e.width??F0().w)/n)},get height(){return Math.floor((e.height??F0().h)/n)},rect:(o,s,i,l,c,f)=>e.rect(o*n,s*n,i*n,l*n,c,f),px:(o,s,i,l)=>e.rect(Math.round(o)*n,Math.round(s)*n,n,n,i,l),bitmap:(o,s,i,l,c,f,h,u=1)=>e.bitmap(o,s,i,Math.round(l)*n,Math.round(c)*n,f,h,u*n),clip:(o,s,i,l)=>e.clip(o*n,s*n,i*n,l*n),unclip:()=>e.unclip()},a.set(n,r)),r}var Zu=Object.freeze({ink:789518,fill:1842208,fillAlpha:.94,cell:2500139,frame:9211028,frameLo:5921378,inner:1118484,text:14606050,textHi:16777215,textDim:10132130,textOff:6052964,accent:13684952,barFrom:6974066,barTo:11842748,ghost:15790320,keyCap:12895436,keyLip:8026754,keyLegend:1842208});function f2(e={}){let t={...Zu,...e},n={window:{fill:t.fill,fillAlpha:t.fillAlpha,frame:t.frame,frameLo:t.frameLo,inner:t.inner,cut:1,ornament:!0,accent:t.accent},tag:{fill:t.fill,fillAlpha:t.fillAlpha,frame:t.frame,frameLo:t.frameLo,inner:null,cut:1},cell:{fill:t.cell,frame:t.frameLo,inner:null,cut:1},strip:{fill:t.fill,fillAlpha:Math.min(t.fillAlpha,.86),frame:t.frame,frameLo:t.frame,inner:null,cut:0},...e.panels??{}};return{...t,font:e.font??Kl,fontBold:e.fontBold??Wu,fontTiny:e.fontTiny??Xu,shadow:e.shadow===void 0?t.ink:e.shadow,panels:n,keyLabels:{left:"\u2190",right:"\u2192",up:"\u2191",down:"\u2193",confirm:"Z",cancel:"X",pause:"ESC",...e.keyLabels??{}},actions:{up:"up",down:"down",left:"left",right:"right",confirm:"confirm",cancel:"cancel",...e.actions??{}},cursor:e.cursor??"\uE002"}}var iT=f2();function Oo(e,t={}){let n=e.split("/"),a=n.length,r=0;for(let i of n)i.length>r&&(r=i.length);let o=new Map;for(let i=0;i<a;i++){let l=n[i];for(let c=0;c<l.length;c++){let f=l[c];if(f==="."||f===" ")continue;let h=o.get(f);h||(h=new Uint8Array(r*a),o.set(f,h)),h[i*r+c]=1}}let s=[];for(let[i,l]of o){let c=t[i]!==void 0?t[i]:t["#"]!==void 0?t["#"]:Zu.text;s.push({bits:l,color:c})}return{w:r,h:a,layers:s}}var sT=Object.freeze({heart:Oo(".##.##./#######/#######/.#####./..###../...#..."),diamond:Oo("..#../.###./#####/.###./..#.."),more:Oo("#####/.###./..#.."),cursor:Oo("#.../##../###./####/###./##../#..."),marker:Oo(".###./#####/##.##/#####/.###.")});nt();var Xl=new WeakMap;function qu(e){return!!e&&typeof e.startRendering=="function"}function ct(e,t){let n=t.context;if(!qu(n)){e.connect(t);return}let a=Xl.get(t);if(!a){Xl.set(t,t),e.connect(t);return}let r=n.createGain();r.connect(a),e.connect(r),Xl.set(t,r)}var $u=new WeakMap;function Qu(e){let t=$u.get(e);if(t)return t;let n=Math.floor(e.sampleRate);t=e.createBuffer(1,n,e.sampleRate);let a=t.getChannelData(0),r=Tn(24301);for(let o=0;o<n;o++)a[o]=r()*2-1;return $u.set(e,t),t}function t0(e,t,n,a,r,o,s,i,l=.004){let c=e.createOscillator(),f=e.createGain();return c.type=n,c.frequency.setValueAtTime(Math.max(1,r),a),o!==r&&c.frequency.exponentialRampToValueAtTime(Math.max(1,o),a+s),f.gain.setValueAtTime(0,a),f.gain.linearRampToValueAtTime(i,a+l),f.gain.exponentialRampToValueAtTime(8e-4,a+s),ct(c,f),ct(f,t),c.start(a),c.stop(a+s+.02),c}function O0(e,t,n,a,r,o,s,i,l,c=.003,f=0){let h=e.createBufferSource(),u=e.createBiquadFilter(),d=e.createGain();h.buffer=Qu(e),h.loop=!0,u.type=n,u.Q.value=s,u.frequency.setValueAtTime(Math.max(10,r),a),o!==r&&u.frequency.exponentialRampToValueAtTime(Math.max(10,o),a+i),d.gain.setValueAtTime(0,a),d.gain.linearRampToValueAtTime(l,a+c),d.gain.exponentialRampToValueAtTime(8e-4,a+i),ct(h,u),ct(u,d),ct(d,t),h.start(a,f%.9),h.stop(a+i+.02)}var Zl={jump(e,t,n,a,r){return t0(e,t,"square",n,250*a,540*a,.1,.1*r),t0(e,t,"triangle",n,500*a,1080*a,.08,.1*r),.12},land(e,t,n,a,r){return t0(e,t,"sine",n,130*a,48*a,.14,.5*r,.002),O0(e,t,"lowpass",n,900,220,.7,.07,.22*r),.16},land_hard(e,t,n,a,r){return t0(e,t,"sine",n,110*a,36*a,.24,.7*r,.002),O0(e,t,"lowpass",n,1600,180,.7,.16,.4*r),.26},whoosh(e,t,n,a,r){return O0(e,t,"bandpass",n,700*a,3200*a,1.4,.17,.5*r,.03,.31),.19},hit(e,t,n,a,r){return O0(e,t,"highpass",n,900,2400,.7,.07,.42*r,.001,.12),t0(e,t,"square",n,210*a,80*a,.09,.22*r,.001),t0(e,t,"sine",n,95*a,50*a,.12,.4*r,.001),.13},hurt(e,t,n,a,r){let o=t0(e,t,"sawtooth",n,330*a,110*a,.28,.2*r,.004),s=e.createOscillator(),i=e.createGain();return s.frequency.value=28,i.gain.value=26,ct(s,i),i.connect(o.frequency),s.start(n),s.stop(n+.3),O0(e,t,"bandpass",n,1200,400,1,.16,.22*r,.002,.5),.3},pickup(e,t,n,a,r){return t0(e,t,"sine",n,1175*a,1175*a,.22,.2*r,.002),t0(e,t,"sine",n+.06,1760*a,1760*a,.32,.2*r,.002),t0(e,t,"triangle",n+.06,3520*a,3520*a,.14,.05*r,.002),.4},ignite(e,t,n,a,r){return O0(e,t,"bandpass",n,240,2600,.9,.55,.45*r,.12,.2),t0(e,t,"sine",n,196*a,392*a,.7,.22*r,.15),t0(e,t,"sine",n+.22,784*a,784*a,.5,.12*r,.01),t0(e,t,"sine",n+.3,1175*a,1175*a,.5,.1*r,.01),.85},ui_move(e,t,n,a,r){return t0(e,t,"triangle",n,700*a,700*a,.045,.22*r,.002),.06},ui_select(e,t,n,a,r){return t0(e,t,"triangle",n,660*a,660*a,.06,.22*r,.002),t0(e,t,"triangle",n+.055,990*a,990*a,.12,.22*r,.002),.19},ui_back(e,t,n,a,r){return t0(e,t,"triangle",n,560*a,560*a,.06,.2*r,.002),t0(e,t,"triangle",n+.055,392*a,392*a,.12,.2*r,.002),.19},dash(e,t,n,a,r){return O0(e,t,"bandpass",n,500,2600,.8,.2,.5*r,.012,.66),t0(e,t,"sawtooth",n,420*a,140*a,.16,.08*r,.004),.22},step(e,t,n,a,r){return O0(e,t,"lowpass",n,1400*a,500*a,.8,.045,.22*r,.001,.4),.05},blip(e,t,n,a,r){return t0(e,t,"square",n,440*a,420*a,.04,.09*r,.002),.05},error(e,t,n,a,r){return t0(e,t,"square",n,150*a,140*a,.07,.14*r,.002),t0(e,t,"square",n+.1,120*a,110*a,.1,.14*r,.002),.22},death(e,t,n,a,r){return t0(e,t,"sawtooth",n,420*a,55*a,.9,.2*r,.006),t0(e,t,"sine",n,210*a,40*a,.9,.3*r,.006),O0(e,t,"lowpass",n,3e3,200,.7,.7,.25*r,.01,.05),.95},splash(e,t,n,a,r){return O0(e,t,"lowpass",n,3800*a,500*a,.6,.36,.45*r,.006,.77),t0(e,t,"sine",n,300*a,90*a,.12,.2*r,.002),.4},growl(e,t,n,a,r){let o=t0(e,t,"sawtooth",n,90*a,60*a,.6,.3*r,.05),s=e.createOscillator(),i=e.createGain();return s.frequency.value=17,i.gain.value=14,ct(s,i),i.connect(o.frequency),s.start(n),s.stop(n+.62),O0(e,t,"lowpass",n,500,260,1,.5,.2*r,.05,.6),.62},explosion(e,t,n,a,r){return O0(e,t,"lowpass",n,2400*a,120*a,.8,.9,.7*r,.004,.1),t0(e,t,"sine",n,90*a,30*a,.7,.8*r,.003),O0(e,t,"highpass",n,2500,1200,.7,.08,.3*r,.001,.45),.95},generic(e,t,n,a,r){return t0(e,t,"sine",n,520*a,480*a,.08,.2*r,.003),.1}},pT=Object.freeze(Object.keys(Zl)),Ju={land_soft:["land",1],land_heavy:["land_hard",1],double_jump:["jump",1.5],wall_jump:["jump",1.18],swing:["whoosh",1],swish:["whoosh",1.2],throw:["whoosh",1.3],flap:["whoosh",.6],gust:["whoosh",.4],footstep:["step",1],footstep_stone:["step",1.2],footstep_metal:["step",1.6],footstep_wood:["step",1],footstep_soft:["step",.8],footstep_water:["splash",2.2],ladder_step:["step",1.4],break:["hit",.8],smash:["hit",.7],crumble:["hit",.6],coin:["pickup",1.2],save:["pickup",.75],power_on:["ignite",1],power_up:["ignite",1.3],ui_pause:["ui_select",.75],ui_open:["ui_select",1.25],ui_close:["ui_back",1],splash_in:["splash",1],splash_out:["splash",1.3],drip:["pickup",2.2],thunder:["explosion",.5],boom:["explosion",1],roar:["growl",.8],creak:["growl",1.8]};var h2=[[/step|foot/,"step",1],[/jump|bounce|boing|hop/,"jump",1],[/land|thud|drop/,"land",1],[/explo|boom|blast|thunder/,"explosion",1],[/swing|whip|swish|whoosh|throw|gust|flap|puff|vent|slash|swipe/,"whoosh",1],[/hit|smash|break|clank|fire|impact|punch|slam|knock/,"hit",1],[/hurt|pain|damage/,"hurt",1],[/pickup|chime|coin|gem|collect|get|recover|read/,"pickup",1],[/ignite|light|power|burn|activate/,"ignite",1],[/select|confirm|open/,"ui_select",1],[/back|cancel|close/,"ui_back",1],[/^ui|move|tick|hover/,"ui_move",1],[/dash|charge|rush/,"dash",1],[/die|death/,"death",1],[/splash|water|drip|swim/,"splash",1],[/blip|talk|voice/,"blip",1],[/fail|error|deny/,"error",1],[/roar|growl|rumble|creak/,"growl",1]],Vl=new Map;function e1(e){let t=Vl.get(e);if(t)return t;let n=e.replace(/-/g,"_");if(n!==e)return t=e1(n),Vl.set(e,t),t;if(Zl[e])t=[e,1];else if(Ju[e])t=Ju[e];else{for(let[a,r,o]of h2)if(a.test(e)){t=[r,o];break}if(!t){let a=0;for(let r=0;r<e.length;r++)a=a*31+e.charCodeAt(r)>>>0;t=["generic",.7+a%13/12]}}return Vl.set(e,t),t}function Ki(e,t,n,a){let[r,o]=e1(n),s=a&&a.gain!==void 0?a.gain:1;if(s<=0)return 0;let i=o*(a&&a.pitch!==void 0?a.pitch:1),l=Math.max(e.currentTime,a&&a.when!==void 0?a.when:0)+.001;return Zl[r](e,t,l,i,s)}var Io={hum:["lowpass",260,1.2,.14,55,0,0],machine:["lowpass",320,1.5,.18,48,3.3,80],rain:["highpass",2400,.5,.12,0,0,0],wind:["bandpass",520,.8,.16,0,.13,320],water:["lowpass",900,.7,.12,0,.4,260],fire:["bandpass",1300,.6,.1,0,7,500],default:["lowpass",800,.6,.1,0,0,0]},u2=Object.freeze(Object.keys(Io).filter(e=>e!=="default"));function d2(e){if(Io[e])return Io[e];let t=e.replace(/-/g,"_");for(let n of u2)if(t.includes(n))return Io[n];return Io.default}function t1(e,t,n,a){let[r,o,s,i,l,c,f]=d2(n),h=(a&&a.gain!==void 0?a.gain:1)*i,u=e.currentTime+.001,d=e.createBufferSource(),p=e.createBiquadFilter(),g=e.createGain();d.buffer=Qu(e),d.loop=!0,p.type=r,p.frequency.value=o,p.Q.value=s,g.gain.setValueAtTime(0,u),g.gain.linearRampToValueAtTime(h,u+.08),ct(d,p),ct(p,g),ct(g,t),d.start(u);let y=null;if(l>0){y=e.createOscillator();let x=e.createGain();y.type="triangle",y.frequency.value=l,x.gain.value=.5,ct(y,x),ct(x,g),y.start(u)}let M=null;if(c>0){M=e.createOscillator();let x=e.createGain();M.frequency.value=c,x.gain.value=f,ct(M,x),x.connect(p.frequency),M.start(u)}let S=!1;return{stop(x=.1){if(S)return;S=!0;let m=e.currentTime;g.gain.cancelScheduledValues(m),g.gain.setTargetAtTime(0,m,Math.max(.005,x/4)),d.stop(m+x+.05),y&&y.stop(m+x+.05),M&&M.stop(m+x+.05)}}}var p2={c:0,d:2,e:4,f:5,g:7,a:9,b:11};function n1(e){if(typeof e=="number")return e;let t=/^([A-Ga-g])([#b]?)(-?\d)$/.exec(String(e).trim());if(!t)throw new Error(`note "${e}" is not a note (C4, F#3, Bb2 or a MIDI number)`);let n=p2[t[1].toLowerCase()]+(t[2]==="#"?1:t[2]==="b"?-1:0);return(Number(t[3])+1)*12+n}var a1=e=>440*Math.pow(2,(n1(e)-69)/12);function Pa(e,t,n,a,r,o){let s=e.createGain();return s.gain.setValueAtTime(0,t),s.gain.linearRampToValueAtTime(a,t+n),r>n&&s.gain.setValueAtTime(a,t+r),s.gain.setTargetAtTime(0,Math.max(t+n,t+r),o/4),s}function dn(e,t,n,a,r,o,s=0){let i=e.createOscillator();return i.type=n,i.frequency.setValueAtTime(Math.max(1,a),r),s&&i.detune.setValueAtTime(s,r),ct(i,t),i.start(r),i.stop(o),i}var Yl={pluck:{len:.3,play(e,t,n,a,r,o){let i=n+r+.18,l=e.createBiquadFilter();l.type="lowpass",l.Q.value=2,l.frequency.setValueAtTime(Math.min(16e3,a*8),n),l.frequency.exponentialRampToValueAtTime(Math.max(80,a*1.5),n+r+.18);let c=Pa(e,n,.004,.16*o,.02,r+.18);return ct(l,c),ct(c,t),dn(e,l,"sawtooth",a,n,i+.05),dn(e,l,"triangle",a*2,n,i+.05),r+.18}},bass:{len:.28,play(e,t,n,a,r,o){let i=n+r+.08,l=e.createBiquadFilter();l.type="lowpass",l.Q.value=4,l.frequency.setValueAtTime(Math.min(4e3,a*6),n),l.frequency.exponentialRampToValueAtTime(Math.max(60,a*2),n+Math.min(.2,r));let c=Pa(e,n,.006,.22*o,r,.08);return ct(l,c),ct(c,t),dn(e,l,"sawtooth",a,n,i+.05),dn(e,c,"sine",a/2,n,i+.05),r+.08}},lead:{len:.25,play(e,t,n,a,r,o){let i=n+r+.06,l=Pa(e,n,.01,.09*o,r,.06);ct(l,t);let c=dn(e,l,"square",a,n,i+.05),f=e.createOscillator(),h=e.createGain();return f.frequency.value=5.5,h.gain.setValueAtTime(0,n),h.gain.linearRampToValueAtTime(a*.012,n+Math.min(.3,r)),ct(f,h),h.connect(c.frequency),f.start(n),f.stop(i+.05),r+.06}},pad:{len:1.2,play(e,t,n,a,r,o){let i=n+r+.6,l=e.createBiquadFilter();l.type="lowpass",l.Q.value=.7,l.frequency.value=Math.min(6e3,a*3);let c=Pa(e,n,Math.min(.35,r*.4),.07*o,r,.6);return ct(l,c),ct(c,t),dn(e,l,"sawtooth",a,n,i+.05,-7),dn(e,l,"sawtooth",a,n,i+.05,7),r+.6}},bell:{len:.1,play(e,t,n,a,r,o){let s=1.4+r,i=n+s,l=Pa(e,n,.002,.14*o,.002,s);ct(l,t);let c=Pa(e,n,.002,.06*o,.002,s*.4);return ct(c,t),dn(e,l,"sine",a,n,i+.05),dn(e,c,"sine",a*2.76,n,i+.05),s}},organ:{len:.4,play(e,t,n,a,r,o){let i=n+r+.05,l=Pa(e,n,.01,.08*o,r,.05);return ct(l,t),dn(e,l,"sine",a,n,i+.05),dn(e,l,"sine",a*2,n,i+.05),dn(e,l,"triangle",a/2,n,i+.05),r+.05}},bowed:{len:.6,play(e,t,n,a,r,o){let i=n+r+.16,l=e.createBiquadFilter();l.type="lowpass",l.Q.value=1.2,l.frequency.value=Math.min(9e3,a*5);let c=e.createBiquadFilter();c.type="peaking",c.frequency.value=900,c.Q.value=1.4,c.gain.value=5;let f=Pa(e,n,Math.min(.09,r*.3),.1*o,r,.16);ct(l,c),ct(c,f),ct(f,t);let h=dn(e,l,"sawtooth",a,n,i+.05),u=dn(e,l,"sawtooth",a,n,i+.05,4),d=e.createOscillator(),p=e.createGain();return d.frequency.value=5.2,p.gain.setValueAtTime(0,n),p.gain.setValueAtTime(0,n+Math.min(.15,r*.5)),p.gain.linearRampToValueAtTime(a*.009,n+Math.min(.4,r)),ct(d,p),p.connect(h.frequency),p.connect(u.frequency),d.start(n),d.stop(i+.05),O0(e,f,"bandpass",n,a*3,a*3,1.5,r+.16*.5,.05,Math.min(.08,r*.3)),r+.16}},kick:{len:.25,play(e,t,n,a,r,o){let s=a>0?a:140;return t0(e,t,"sine",n,s,s*.32,r,.75*o,.002),O0(e,t,"lowpass",n,2400,300,.7,.03,.2*o,.001),r}},snare:{len:.16,play(e,t,n,a,r,o){return O0(e,t,"bandpass",n,2600,1400,.8,r,.45*o,.001,.4),t0(e,t,"triangle",n,a>0?a:200,(a>0?a:200)*.7,r*.6,.25*o,.001),r}},clap:{len:.14,play(e,t,n,a,r,o){let s=a>0?a:1500;for(let i=0;i<3;i++)O0(e,t,"bandpass",n+i*.011,s,s,1.1,.02,.38*o,.001,.13*i);return O0(e,t,"bandpass",n+.03,s,s*.7,.9,r,.2*o,.002,.5),r+.03}},hat:{len:.05,play(e,t,n,a,r,o){return O0(e,t,"highpass",n,a>0?a:7e3,a>0?a:7e3,.9,r,.22*o,.001,.7),r}}},m2=Object.freeze(Object.keys(Yl));function r1(e,t,n,a,r={}){let o=Yl[n]??Yl.pluck,s=Math.max(e.currentTime,r.when??e.currentTime);return o.play(e,t,s,a,Math.max(.01,r.len??o.len),r.gain??1)}var Wi=Math.PI/2,x2=1.5;function Nr(e,t,n,a,r){if(e.setValueAtTime(a,t),n<=0){e.setValueAtTime(r,t);return}let o=r>a;for(let s=1;s<=8;s++){let i=s/8,l=o?Math.sin(i*Wi):1-Math.cos(i*Wi);e.linearRampToValueAtTime(a+(r-a)*l,t+n*i)}}function ql(e,t){let n=t,a=t,r=0,o=0;e.value=t;let s={valueAt(i){if(o<=0||i>=r+o)return a;if(i<=r)return n;let l=(i-r)/o,c=a>n?Math.sin(l*Wi):1-Math.cos(l*Wi);return n+(a-n)*c},fade(i,l,c){let f=s.valueAt(l);e.cancelScheduledValues(l),Nr(e,l,c,f,i),n=f,a=i,r=l,o=c},get target(){return a}};return s}function $l(e,t,n){let a=t&&n.loopEnd&&n.loopEnd>.1&&n.loopEnd<e?n.loopEnd:e,r=t&&n.loopStart&&n.loopStart>0&&n.loopStart<a-.2?n.loopStart:0,o=t?Math.max(0,Math.min(n.xfade||0,(a-r)/3)):0;return{S:r,E:a,X:o}}function Xi(e,t,n,a){let r=e.createGain();ct(r,n);let o=ql(r.gain,0),s=a.rate&&a.rate>0?a.rate:1,i=!!a.loop,l=t.duration,c=a.duration&&a.duration>.05&&a.duration<l?a.duration:l,{S:f,E:h,X:u}=$l(c,i,a),d=(h-u)/s,p=(h-u-f)/s,g=u/s,y=[],M=0,S=!1,x=!1,m=0;function b(E,C,F,H){let j=e.createBufferSource(),W=e.createGain();j.buffer=t,j.playbackRate.value=s,ct(j,W),ct(W,r);let G=1/0;i&&u>0?(C?Nr(W.gain,E,g,0,1):W.gain.setValueAtTime(1,E),Nr(W.gain,E+H,g,1,0),G=E+H+g+.03,j.start(E,F),j.stop(G)):i?(j.loop=!0,j.loopStart=f,j.loopEnd=h,j.start(E,0)):(j.start(E,0),G=E+l/s+.03),y.push({src:j,g:W,end:G})}return{out:r,fader:o,loop:i,period:p,xfade:g,length:c,stream:!1,get stopped(){return x},done(E){return x?y.length===0||E>y[y.length-1].end:!i&&S&&E>y[0].end},start(E,C,F){S||(S=!0,m=E,o.fade(C,E,F),b(E,!1,0,d),M=E+d)},tick(E){if(!(!S||x)){if(i&&u>0)for(M<E&&(M=E+.02);M-E<x2;)b(M,!0,f,p),M+=p;for(;y.length>1&&y[0].end<E;)y.shift().g.disconnect()}},stop(E,C){if(x)return;x=!0,o.fade(0,E,C);let F=E+C+.05;for(let H of y){try{H.src.stop(F)}catch{}H.end=Math.min(H.end,F)}},dispose(){for(let E of y)E.g.disconnect();y.length=0,r.disconnect()},position(E){if(!S)return 0;let C=E-m;return C<d||p<=0?C*s:f+(C-d)%p*s},pause(){},resume(){}}}var Vi=new WeakMap,Jl=new WeakMap;function y2(e){let t=Vi.get(e),n=t&&t.pop();if(!n){let a=new Audio;a.preload="auto";let r=e.createMediaElementSource(a),o=e.createGain();ct(r,o),n={el:a,src:r,g:o,until:0,resume:!1},Jl.set(e,(Jl.get(e)||0)+1)}return n.until=0,n.resume=!1,n.g.gain.cancelScheduledValues(e.currentTime),n.g.gain.value=0,n}function M2(e,t){t.el.pause(),t.el.removeAttribute("src");try{t.el.load()}catch{}t.g.disconnect();let n=Vi.get(e);n||(n=[],Vi.set(e,n)),n.push(t)}function o1(e){let t=Vi.get(e);return{made:Jl.get(e)||0,idle:t?t.length:0}}function Ql(e,t,n,a){let r=e.createGain();ct(r,n);let o=ql(r.gain,0),s=!!a.loop,i=[],l=0,c=!1,f=!1,h=1/0,u=!1,d=!1,p=!1,g=!1,y=!1,M=null;function S(){let W=y2(e);return W.el.src=t,ct(W.g,r),i.push(W),W}function x(W,G){try{Math.abs(W.el.currentTime-G)>.01&&(W.el.currentTime=G)}catch{}let $=W.el.play();$&&typeof $.catch=="function"&&$.catch(te=>{te&&te.name==="NotAllowedError"&&!p&&!y&&(y=!0,a.onBlocked&&a.onBlocked())})}let m=S(),b=()=>{},w=new Promise(W=>{let G=!1,$=K=>{G||(G=!0,clearTimeout(ee),m.el.removeEventListener("canplay",te),m.el.removeEventListener("error",Y),g=!K,W(K))};b=$;let te=()=>$(!0),Y=()=>$(!1);m.el.addEventListener("canplay",te),m.el.addEventListener("error",Y);let ee=setTimeout(()=>$(!m.el.error),a.timeout||6e3);m.el.readyState>=3&&$(!0)}),E=()=>a.duration&&a.duration>.05?a.duration:Number.isFinite(m.el.duration)?m.el.duration:0,C=null,F=()=>{if(C)return C;let W=E(),G=$l(W,s,a);return s&&G.X<.05&&(G.X=Math.min(.05,G.E/3)),W>0&&(C=G),G};function H(W){if(d=!1,f||u||p)return;let{S:G,X:$}=F(),te=i[l],Y=i[1-l]||S();Y.until=0,x(Y,G),Y.g.gain.cancelScheduledValues(W),te.g.gain.cancelScheduledValues(W),Nr(Y.g.gain,W,$,0,1),Nr(te.g.gain,W,$,1,0),te.until=W+$+.15,l=i.indexOf(Y),j.loops++}let j={out:r,fader:o,loop:s,stream:!0,ready:w,get failed(){return g},loops:0,get stopped(){return f},get elements(){return i.length},done(W){return f?W>h:!s&&c&&m.el.ended},start(W,G,$){if(!(c||p)&&(c=!0,o.fade(G,W,$),m.g.gain.setValueAtTime(1,e.currentTime),x(m,0),s)){let te=S(),{S:Y}=F();if(Y>0)try{te.el.currentTime=Y}catch{}}},tick(W){if(!c||f||u||p)return;let G=F();for(let Y=0;Y<i.length;Y++){let ee=i[Y];if(ee.until&&W>ee.until){ee.until=0,ee.el.pause();try{ee.el.currentTime=G.S}catch{}}}if(!s||d||G.E<=0)return;let $=i[l],te=G.E-G.X-$.el.currentTime;$.el.ended||te<=.02?H(W):te<.3&&(d=!0,M=setTimeout(()=>{M=null,H(e.currentTime)},te*1e3))},stop(W,G){f||(f=!0,M&&(clearTimeout(M),M=null),o.fade(0,W,G),h=W+G+.1)},dispose(){if(!p){p=!0,f=!0,M&&(clearTimeout(M),M=null),b(!1);for(let W of i)M2(e,W);i.length=0,r.disconnect()}},position(){return c&&i[l]?i[l].el.currentTime:0},pause(){if(!(u||p)){u=!0,M&&(clearTimeout(M),M=null,d=!1);for(let W of i)W.resume=!W.el.paused,W.resume&&W.el.pause()}},resume(){if(!(!u||p)){u=!1;for(let W of i){if(!W.resume)continue;W.resume=!1;let G=W.el.play();G&&typeof G.catch=="function"&&G.catch(()=>{})}}}};return j}var w2=new Set(["play","stinger","duck","stopv","note"]);async function Yi(e,t){let n=globalThis.OfflineAudioContext;if(typeof n!="function")throw new Error("renderAudioTrace: no OfflineAudioContext (browser only)");let a=t.sampleRate??44100,r=t.from??0,o=Math.max(.05,t.seconds),s=Math.ceil(o*a),i=new n(t.channels??2,s,a),l=$i({context:i,manifest:t.manifestUrl?void 0:t.manifest??{},manifestUrl:t.manifestUrl||void 0,storageKey:null,seed:t.seed,pauseWhenHidden:!1});if(t.volumes)for(let[x,m]of Object.entries(t.volumes))l.setVolume(x,m);await l.unlock(),await l.preloadAsync();let c=128/a,f=new Map;for(let x of e){let m=x.t-r;if(m<0){if(w2.has(x.op)&&m<-.25)continue;m=0}if(m>=o)continue;let b=Math.floor(m/c+1e-6),w=f.get(b);w||(w=[],f.set(b,w)),w.push(x)}let h=Math.max(c,t.tickEvery??.1);for(let x=h;x<o;x+=h){let m=Math.floor(x/c+1e-6);f.has(m)||f.set(m,[])}let u=new Map,d=new Map,p=x=>{let m=x.id;switch(x.op){case"play":{let b=l.play(m,x.o);b&&x.h!==void 0&&d.set(x.h,b);break}case"stopv":l.stop(d.get(x.h)??0,x.a);break;case"loop":u.set(x.h,l.loop(m,x.o));break;case"hstop":u.get(x.h)?.stop(x.a);break;case"hgain":u.get(x.h)?.setGain(x.a,x.b);break;case"hpos":u.get(x.h)?.setPosition(x.a,x.b);break;case"music":m===null?l.stopMusic(x.a):l.playMusic(m,{fade:x.a});break;case"amb":l.playAmbience(m,{fade:x.a});break;case"scene":l.setScene(m,{fade:x.a});break;case"stinger":l.stinger(m,x.o);break;case"note":l.note(m,x.a,x.o);break;case"duck":l.duck(x.a,x.b,x.c,x.d);break;case"lowpass":l.setLowpass(x.a,x.b);break;case"volume":l.setVolume(m,x.a);break;case"muted":l.setMuted(x.a);break;case"listener":l.setListener(x.a,x.b);break;default:break}},g=async()=>{for(let x=0;x<200&&l.stats().queued>0;x++)await new Promise(m=>setTimeout(m,10))},y=[...f.keys()].sort((x,m)=>x-m),M=f.get(0);if(M){for(let x of M)p(x);l.update(),await g()}for(let x of y){if(x===0)continue;let m=f.get(x);i.suspend(x*c).then(async()=>{for(let b of m)p(b);l.update(),await g(),i.resume()})}let S=await i.startRendering();return l.dispose(),S}async function ec(e,t){let n=t.sampleRate??44100,a=t.from??0,r=Math.max(.05,t.seconds),o=Math.max(0,t.pre??2),s=e.loop>0?r/e.loop:0,i=s>0&&Math.abs(s-Math.round(s))<1e-6,l=i?Math.min(t.xfade??.5,r/4):0,c=a-o,f=a+r+l,h=e.events(c,f,c),u=await Yi(h,{from:0,seconds:f-c,sampleRate:n,manifest:t.manifest,manifestUrl:t.manifestUrl,volumes:t.volumes,seed:t.seed}),d=Math.round(o*n),p=Math.round(r*n),g=Math.round(l*n),y=[];for(let S=0;S<u.numberOfChannels;S++){let x=u.getChannelData(S),m=new Float32Array(p);m.set(x.subarray(d,d+p));for(let b=0;b<g;b++){let w=b/g;m[b]=x[d+b]*w+x[d+p+b]*(1-w)}y.push(m)}return{buffer:{sampleRate:n,numberOfChannels:y.length,length:p,getChannelData:S=>y[S]},seamless:i,xfade:l,events:h.length}}function Zi(e){let t=e.numberOfChannels,n=e.length,a=e.sampleRate,r=44+n*t*2,o=new Uint8Array(r),s=new DataView(o.buffer),i=(f,h)=>{for(let u=0;u<h.length;u++)o[f+u]=h.charCodeAt(u)};i(0,"RIFF"),s.setUint32(4,r-8,!0),i(8,"WAVE"),i(12,"fmt "),s.setUint32(16,16,!0),s.setUint16(20,1,!0),s.setUint16(22,t,!0),s.setUint32(24,a,!0),s.setUint32(28,a*t*2,!0),s.setUint16(32,t*2,!0),s.setUint16(34,16,!0),i(36,"data"),s.setUint32(40,n*t*2,!0);let l=[];for(let f=0;f<t;f++)l.push(e.getChannelData(f));let c=44;for(let f=0;f<n;f++)for(let h=0;h<t;h++){let u=Math.max(-1,Math.min(1,l[h][f]));s.setInt16(c,u<0?Math.round(u*32768):Math.round(u*32767),!0),c+=2}return o}function qi(e){let t=0,n=0,a=0;for(let r=0;r<e.numberOfChannels;r++){let o=e.getChannelData(r);for(let s=0;s<o.length;s++){let i=Math.abs(o[s]);i>t&&(t=i),n+=i*i,a++}}return{peakDb:t>0?20*Math.log10(t):-1/0,rmsDb:n>0?10*Math.log10(n/a):-1/0}}var kT=1/60;var tc=Object.freeze(["master","music","ambience","sfx","ui"]),g2=Object.freeze({master:1,music:.8,ambience:.8,sfx:1,ui:.9}),Ji=24,b2=6,Qi=8,_2=12,v2=.5,A2=340,nc=150,i1=780,Uo=Object.freeze({off:2e4,pause:900,underwater:520}),k2=Object.freeze({music:2,ambience:2}),S2=16,s1=.15,T2=8,l1=2,E2=Object.freeze(["jump","land","land_*","step*","hit","hit_*","hurt","pickup","ui_*"]),R2=()=>({music:{},ambience:{},sfx:{},scenes:{}}),c1=Object.freeze({id:"",playing:!1,pending:!1,stop(){},setPosition(){},setGain(){}}),f1=32,F2=Object.freeze(["x","y","gain","pitch","pan","delay","bus","fadeIn","fade","duck","len"]);function $i(e={}){let t=typeof window<"u"?window:null,n=!!e.context,a=t?t.AudioContext||t.webkitAudioContext:void 0,r=t&&t.location?t.location.search:"",o=!n&&/[?&]mute=1(&|$)/.test(r)||e.muted===!0,s=(n||!!a)&&!o,i=s&&!n&&e.stream!==!1&&!/[?&]audiostream=0(&|$)/.test(r)&&!!t&&typeof t.Audio=="function"&&!!a&&typeof a.prototype.createMediaElementSource=="function",l=e.storageKey===void 0?"pixelcore.audio":e.storageKey,c=new Map,f=new Int16Array(Qi+1);for(let[A,N]of Object.entries(e.voiceBudgets??{})){if(c.size>=Qi)break;c.set(A,c.size+1),f[c.size]=Math.max(1,N|0)}let h=new Int16Array(Qi+1),u=new Array(Qi+1).fill(null),d=Tn(e.seed===void 0?658704:e.seed),p=(e.sfxCapMB===void 0?S2:e.sfxCapMB)*1048576,g=Object.assign({},g2),y=!1;try{if(l&&t&&t.localStorage){let A=JSON.parse(t.localStorage.getItem(l)||"null");if(A&&typeof A=="object"){for(let N of tc)typeof A[N]=="number"&&(g[N]=Math.min(1,Math.max(0,A[N])));y=!!A.muted}}}catch{}let M=e.manifest?u1(e.manifest).manifest:R2(),S="",x=!!e.manifest,m=null,b,w={},E=null,C=null,F=1,H=null,j=!1,W=null,G=0,$=0,te=0,Y=e.trace===!0||/[?&]audiotrace=1(&|$)/.test(r),ee=0,K=0,k=[],_=()=>m?m.currentTime:0;function T(A,N,ae,le,ue,Me,We,Ze){let Qe={t:_(),op:A,id:N};if(ae){let $t={};for(let a0 of F2)ae[a0]!==void 0&&($t[a0]=ae[a0]);Qe.o=$t}le!==void 0&&(Qe.h=le),ue!==void 0&&(Qe.a=ue),Me!==void 0&&(Qe.b=Me),We!==void 0&&(Qe.c=We),Ze!==void 0&&(Qe.d=Ze),k.push(Qe)}function L(A,N){return{id:N,playing:!1,pending:!1,stop(ae=.12){Y&&!ee&&T("hstop",null,null,A,ae)},setPosition(ae,le){Y&&!ee&&T("hpos",null,null,A,ae,le)},setGain(ae,le=.05){Y&&!ee&&T("hgain",null,null,A,ae,le)}}}let V=new Map,U=[],I=0,P=0,v=0,R=1,z=5,D=null,Q=0,de=0,we=0,Se=0,Te=[],ye=[],oe=[];function be(A){return/^([a-z]+:)?\/\//i.test(A)||A.startsWith("/")||A.startsWith("data:")||A.startsWith("mem:")?A:S+A}function ne(A,N){let ae=V.get(A);return ae||(ae={url:A,kind:N,data:null,buffer:null,fetching:null,decoding:null,failed:!1,used:0,pins:0,bytes:0,core:!1,set:0,hz:0},V.set(A,ae)),ae}function he(A){if(A.data)return Promise.resolve(A.data);if(A.failed||typeof fetch!="function")return Promise.resolve(null);if(!A.fetching){let N=typeof performance<"u"?performance.now():0;A.fetching=fetch(A.url).then(ae=>ae.ok?ae.arrayBuffer():null).then(ae=>(A.fetching=null,!ae||ae.byteLength===0?(A.failed=!0,null):(N&&(z+=(performance.now()-N-z)*.25),A.data=ae,ae)),()=>(A.fetching=null,A.failed=!0,null))}return A.fetching}function ge(A=0){if(n)return m;if(b===void 0){b=null;try{let N=t?t.OfflineAudioContext||t.webkitOfflineAudioContext:void 0;N&&s&&(b=new N(1,1,44100))}catch{b=null}}if(A>0&&A!==44100&&b){let N=_e.get(A);if(N===void 0){N=null;try{N=new b.constructor(1,1,A)}catch{N=null}_e.set(A,N)}if(N)return N}return b||m}let _e=new Map;function Ie(A){if(A.used=++te,A.buffer)return Promise.resolve(A.buffer);let N=ge(A.hz);return A.failed||!N?Promise.resolve(null):(A.decoding||(A.decoding=he(A).then(ae=>ae?N.decodeAudioData(ae.slice(0)).then(le=>le,()=>(A.failed=!0,null)):null).then(ae=>(A.decoding=null,ae&&(A.buffer=ae,A.kind==="sfx"?(A.bytes=ae.length*ae.numberOfChannels*4,P+=A.bytes,Ye(A)):Ue(A.kind)),ae))),A.decoding)}function Ue(A){if(A==="sfx")return;let N=k2[A];for(;;){let ae=0,le=null;for(let ue of V.values())ue.kind!==A||!ue.buffer||(ae++,ue.pins===0&&(!le||ue.used<le.used)&&(le=ue));if(ae<=N||!le)return;le.buffer=null}}function Ye(A){for(;P>p;){let N=null,ae=!0;for(let le of V.values()){if(le.kind!=="sfx"||!le.buffer||le.bytes===0||le.pins>0||le.core||le===A)continue;let ue=le.set===R;(!N||ae&&!ue||ue===ae&&le.used<N.used)&&(N=le,ae=ue)}if(!N)return;N.buffer=null,P-=N.bytes,N.bytes=0,v++}}function X(){for(;I<3&&U.length;){let A=U.shift(),N=V.get(A.url);if(!N||N.buffer||N.failed)continue;I++,(A.decode&&N.kind==="sfx"&&ge()?Ie(N):he(N)).then(()=>{I--,X()})}}function ce(A,N,ae=!0){let le=ne(A,N);if(le.buffer||le.failed||le.data&&(N!=="sfx"||!ae))return;let ue=U.find(Me=>Me.url===A);ue?ue.decode=ue.decode||ae:U.push({url:A,decode:ae}),X()}let Ee=[],me=[],fe=new Map,ve=0,Ae=new Float64Array(f1),ze=0,Ce=0;function J(A,N,ae,le){for(let ue=0;ue<ae;ue++){let Me=A.createGain(),We=typeof A.createStereoPanner=="function"?A.createStereoPanner():null;We?(ct(Me,We),ct(We,N)):ct(Me,N),le.push({gain:Me,pan:We,src:null,id:"",start:0,end:0,gen:0,wait:-1,cat:0})}}function Ne(){let A=m,N=A.createDynamicsCompressor();N.threshold.value=-6,N.knee.value=6,N.ratio.value=12,N.attack.value=.003,N.release.value=.15,ct(N,A.destination);for(let ae of tc)w[ae]=A.createGain();ct(w.master,N),H=A.createBiquadFilter(),H.type="lowpass",H.frequency.value=Uo.off,H.Q.value=.7,ct(H,w.master),ct(w.music,H),ct(w.ambience,H),ct(w.sfx,w.master),ct(w.ui,w.master),E=A.createGain(),ct(E,w.music),C=A.createGain(),ct(C,w.ambience),J(A,w.sfx,Ji,Ee),J(A,w.ui,b2,me),ie(0)}function ie(A){if(!m)return;let N=m.currentTime;for(let ae of tc){let le=ae==="master"&&y?0:g[ae];A<=0?w[ae].gain.value=le:w[ae].gain.setTargetAtTime(le,N,A)}}function q(){try{l&&t&&t.localStorage&&t.localStorage.setItem(l,JSON.stringify(Object.assign({muted:y},g)))}catch{}}function qe(){return m||!s||(m=e.context||new a({latencyHint:"interactive"}),Ne()),m}let et=()=>!!m&&(n||m.state==="running");function Je(A){let N=null,ae=[],le=null,ue=null,Me=1.5,We=0,Ze=null,Qe=je=>M[A][je],$t=()=>A==="music"?E:C,a0=je=>({loop:je.loop!==!1,xfade:je.loopXfade||0,duration:je.duration,loopStart:je.loopStart,loopEnd:je.loopEnd,onBlocked:d0});function d0(){i=!1,le&&(le.looper.dispose(),le=null),N&&N.looper.stream&&(N.looper.dispose(),N=null),Ze=null,Pt()}let ka=(je,Tt)=>{let Kt=V.get(be(Tt.file));return i&&!!m&&!(Kt&&Kt.buffer)&&je!==""};function Pt(){if(!et()||!x)return;let je=m;if(N&&N.id===ue)return;if(!ue){on(je.currentTime,Me);return}let Tt=ue,Kt=Qe(Tt);if(!Kt){on(je.currentTime,Me);return}if(Ze===Tt)return;Ze=Tt;let Ln=++We,Q0=Kt.gain===void 0?1:Kt.gain;if(ka(Tt,Kt)){let jt;le&&le.id===Tt?(jt=le.looper,le=null):jt=Ql(je,be(Kt.file),$t(),a0(Kt)),jt.ready.then(A0=>{if(Ze===Tt&&(Ze=null),Ln!==We||ue!==Tt||!m){jt.dispose();return}let W0=m.currentTime,An=!!N;if(on(W0,Me),!A0){jt.dispose();return}jt.start(W0+.02,Q0,An?Me:Math.min(Me,.8)),N={id:Tt,looper:jt,entry:null}});return}let s0=ne(be(Kt.file),A);s0.pins++,Ie(s0).then(jt=>{if(s0.pins--,Ze===Tt&&(Ze=null),Ln!==We||ue!==Tt||!m)return;let A0=m.currentTime,W0=!!N;if(on(A0,Me),!jt)return;let An=Xi(m,jt,$t(),a0(Kt));s0.pins++,An.start(A0+.02,Q0,W0?Me:Math.min(Me,.8)),N={id:Tt,looper:An,entry:s0}})}function on(je,Tt){N&&(N.looper.stop(je,Tt),ae.push(N),N=null)}return{get id(){return N?N.id:null},get want(){return ue},get streamed(){return!!N&&N.looper.stream},get elements(){let je=le?le.looper.elements:0;N&&N.looper.stream&&(je+=N.looper.elements);for(let Tt of ae)Tt.looper.stream&&(je+=Tt.looper.elements);return je},get loops(){return N&&N.looper.stream?N.looper.loops:0},set(je,Tt){ue=je,Me=Tt,Pt()},apply:Pt,warm(je){if(!je||!et()||N&&N.id===je||Ze===je||le&&le.id===je)return;let Tt=Qe(je);!Tt||!ka(je,Tt)||(le&&le.looper.dispose(),le={id:je,looper:Ql(m,be(Tt.file),$t(),a0(Tt))})},tick(je){N&&N.looper.tick(je);for(let Tt=ae.length-1;Tt>=0;Tt--){let Kt=ae[Tt];Kt.looper.done(je)&&(Kt.looper.dispose(),Kt.entry&&Kt.entry.pins--,ae.splice(Tt,1),Ue(A))}},position(je){return N?N.looper.position(je):0},hold(je){N&&(je?N.looper.pause():N.looper.resume());for(let Tt of ae)je?Tt.looper.pause():Tt.looper.resume()},dispose(){N&&N.looper.dispose();for(let je of ae)je.looper.dispose();le&&le.looper.dispose(),N=null,le=null,ae.length=0}}}let $e=Je("music"),Xe=Je("ambience"),ot=null,ft=2;function st(A){let N=fe.get(A);return N||(N={last:-1,variant:-1,urls:null,tokens:1e3,tAt:0,loud:0,loudAt:-1,calls:0,starts:0,limited:0},fe.set(A,N)),N}function vt(A){let N=st(A);if(N.urls)return N.urls;let ae=M.sfx[A];if(!ae||!ae.files||!ae.files.length)return null;if(N.urls=ae.files.map(be),ae.hz)for(let le of N.urls)ne(le,"sfx").hz=ae.hz;return N.urls}function xt(A){if(M.sfx[A]||!M.aliases)return A;let N=M.aliases[A];return N===void 0?A:N}let Vt=null;function _t(A){if(!Vt){Vt=new Map;let ae=M.sets;if(ae)for(let le of Object.keys(ae)){if(le==="core"||le==="common")continue;let ue=ut(ae[le]);for(let Me of ue)Vt.has(Me)||Vt.set(Me,ue)}}let N=Vt.get(A);if(!(!N||e.preloadSfx===!1))for(let ae=0;ae<N.length;ae++)rt(N[ae],!0,!0)}function ut(A){let N=[];if(!A)return N;let ae=Object.keys(M.sfx);for(let le of A)if(le.startsWith("set:")){let ue=M.sets&&M.sets[le.slice(4)];if(ue&&le!=="set:core"&&le!=="set:common")for(let Me of ut(ue.filter(We=>!We.startsWith("set:"))))N.includes(Me)||N.push(Me)}else if(le.startsWith("category:")){let ue=le.slice(9);for(let Me of ae)M.sfx[Me].category===ue&&!N.includes(Me)&&N.push(Me)}else if(le.endsWith("*")){let ue=le.slice(0,-1);for(let Me of ae)Me.startsWith(ue)&&!N.includes(Me)&&N.push(Me)}else M.sfx[le]&&!N.includes(le)&&N.push(le);return N}function Ht(){if(!(!s||e.preloadSfx===!1||!x))for(let A of ut(M.sets&&M.sets.core||E2)){let N=vt(A);if(N)for(let ae of N)ne(ae,"sfx").core=!0,ce(ae,"sfx")}}function _0(A,N){let ae=b?44100:m?m.sampleRate:44100,le=0;for(let ue of V.values())(ue.core||ue.pins>0)&&(le+=ue.bytes);for(let ue of A){let Me=vt(ue),We=M.sfx[ue];if(Me){if(ke(We)){N&&rt(ue,!0,!1);continue}for(let Ze=0;Ze<Me.length;Ze++){let Qe=ne(Me[Ze],"sfx");N&&(Qe.set=R),!Qe.core&&(le+=Qe.bytes||(We.durations&&We.durations[Ze]?We.durations[Ze]:1)*(We.hz||ae)*4,ce(Me[Ze],"sfx",N&&le<=p))}}}}function Yt(A){let N=M.scenes[A];return ut(M.sets&&M.sets.common).concat(ut(N&&N.sfx)).filter((ae,le,ue)=>ue.indexOf(ae)===le)}function S0(A){if(!s||e.preloadSfx===!1||!x)return;R++,_0(Yt(A),!0);let N=M.sets;if(N)for(let ae of Object.keys(N))ae!=="core"&&ae!=="common"&&_0(ut(N[ae]),!1);Ye(null)}function $0(A,N){let ae=A-G,le=N-$;Ut=ae/A2,Ut<-1?Ut=-1:Ut>1&&(Ut=1);let ue=Math.sqrt(ae*ae+le*le);if(ue<=nc)Ct=1;else if(ue>=i1)Ct=0;else{let Me=1-(ue-nc)/(i1-nc);Ct=Me*Me}}let Ut=0,Ct=1;function y0(A,N,ae,le,ue){let Me=null,We=null,Ze=null,Qe=null,$t=0;h.fill(0),u.fill(null);for(let a0=0;a0<A.length;a0++){let d0=A[a0];if(d0.end<=le){Me||(Me=d0);continue}(!Ze||d0.start<Ze.start)&&(Ze=d0),d0.id===N&&($t++,(!We||d0.start<We.start)&&(We=d0)),d0.cat>0&&d0.id!==""&&(h[d0.cat]++,(!u[d0.cat]||d0.start<u[d0.cat].start)&&(u[d0.cat]=d0),(!Qe||d0.start<Qe.start)&&(Qe=d0))}if($t>=ae&&We&&(We.cat>0&&(h[We.cat]--,u[We.cat]===We&&(u[We.cat]=null)),We===Qe&&(Qe=null),Lt(We,le)),ue>0&&h[ue]>=f[ue]&&u[ue]){let a0=u[ue];a0===Qe&&(Qe=null),Lt(a0,le)}if(!Me&&Ze){let a0=Qe||Ze;if(Lt(a0,le),a0.src)try{a0.src.stop(le)}catch{}Me=a0}return Me}function Lt(A,N){if(A.gain.gain.cancelScheduledValues(N),A.gain.gain.setTargetAtTime(0,N,.006),A.src)try{A.src.stop(N+.04)}catch{}A.end=N+.04,A.wait=-1,A.id=""}function De(A,N,ae,le){let Me=m.createBufferSource();Me.buffer=N,Me.playbackRate.value=le,ct(Me,A.gain),Me.start(ae),A.src=Me,A.end=ae+N.duration/le+.02}let kt=(A,N)=>{A.length<40&&!A.includes(N)&&A.push(N)},Z=new Map,ke=A=>!!A&&A.stream===!0&&i&&!!m;function Oe(A,N){let ae=Z.get(A);if(!ae){let le=m,ue=new Audio;ue.preload="auto",ue.preservesPitch=!1,ue.src=be(N.files[0]);let Me=le.createMediaElementSource(ue),We=le.createGain(),Ze=typeof le.createStereoPanner=="function"?le.createStereoPanner():null;ct(Me,We),Ze?(ct(We,Ze),ct(Ze,w.sfx)):ct(We,w.sfx),ae={el:ue,src:Me,g:We,pan:Ze},Z.set(A,ae)}return ae}function Be(A,N,ae,le,ue,Me){let We=Oe(A,N);We.g.gain.cancelScheduledValues(Me),We.g.gain.setValueAtTime(ae,Me),We.pan&&We.pan.pan.setValueAtTime(le,Me);try{We.el.currentTime=0}catch{}We.el.playbackRate=ue;let Ze=We.el.play();Ze&&typeof Ze.catch=="function"&&Ze.catch(Qe=>{if(!Qe||Qe.name==="AbortError")return;N.stream=!1,Ge++;let $t=fe.get(A);$t&&($t.last=-1,$t.tokens+=1),es.gain=ae/(N.gain!==void 0?N.gain:1),es.pan=le,es.pitch=ue,at(A,es)})}let Ge=0;function rt(A,N,ae){let le=M.sfx[A];if(ke(le)){N&&et()&&Oe(A,le);return}let ue=vt(A);if(ue)for(let Me=0;Me<ue.length;Me++)ae&&(ne(ue[Me],"sfx").set=R),ce(ue[Me],"sfx",N)}function at(A,N){let ae=++K;Y&&!ee&&T("play",A,N,ae);let le=Pe(A,N);return le&&Y&&ht.set(le,ae),le}let ht=new Map;function Pe(A,N){if(!et())return 0;let ae=m,le=ae.currentTime;M.sfx[A]===void 0&&(A=xt(A));let ue=M.sfx[A],Me=st(A);Me.calls++;let We=ue&&ue.cooldown!==void 0?ue.cooldown:.02;if(le-Me.last<We)return Me.limited++,ve++,0;let Ze=N&&N.pan!==void 0?N.pan:0,Qe=1;if(N&&N.x!==void 0&&N.y!==void 0&&($0(N.x,N.y),Ze=Ut,Qe=Ct,Qe<=.002))return 0;let $t=ue&&ue.rate!==void 0?ue.rate:_2;if($t>0){let s0=ue&&ue.burst!==void 0?ue.burst:$t<6?2:3,jt=Me.tokens+(le-Me.tAt)*$t;jt>s0&&(jt=s0);let A0=(N&&N.gain!==void 0?N.gain:1)*Qe;if(le-Me.loudAt>.6&&(Me.loud=0),Me.tokens=jt,Me.tAt=le,jt<1||jt<2&&A0<Me.loud*v2)return Me.limited++,ve++,0;Me.tokens=jt-1,A0>=Me.loud&&(Me.loud=A0,Me.loudAt=le)}if(ke(ue)){Me.last=le,Me.starts++;let s0=(ue.gain!==void 0?ue.gain:1)*(N&&N.gain!==void 0?N.gain:1)*Qe,jt=N&&N.pitch!==void 0?N.pitch:1;return ue.pitchVar&&(jt*=1+(d()*2-1)*ue.pitchVar),s0*=1+(d()*2-1)*(ue.gainVar!==void 0?ue.gainVar:.05),Be(A,ue,s0,Ze,jt,le),0}let d0=N&&N.bus==="ui"||ue&&ue.bus==="ui"||(!N||!N.bus)&&A.startsWith("ui_")?me:Ee,ka=ue&&ue.category?c.get(ue.category)??0:0,Pt=y0(d0,A,ue&&ue.max!==void 0?ue.max:3,le,ka);if(!Pt)return 0;Me.last=le,Me.starts++;let on=le+(N&&N.delay?N.delay:0),je=(ue&&ue.gain!==void 0?ue.gain:1)*(N&&N.gain!==void 0?N.gain:1)*Qe,Tt=N&&N.pitch!==void 0?N.pitch:1;ue&&ue.pitchVar&&(Tt*=1+(d()*2-1)*ue.pitchVar),je*=1+(d()*2-1)*(ue&&ue.gainVar!==void 0?ue.gainVar:.05);let Kt=null,Ln=null,Q0=vt(A);if(Q0){let s0=Q0.length===1?0:Math.floor(d()*Q0.length);Q0.length>1&&s0===Me.variant&&(s0=(s0+1)%Q0.length);let jt=ne(Q0[s0],"sfx");if(jt.buffer)Kt=jt.buffer,jt.used=++te;else if(!jt.failed){for(let W0=0;W0<Q0.length&&!Kt;W0++){let An=V.get(Q0[W0]);An&&An.buffer&&(Kt=An.buffer,An.used=++te,s0=W0)}_t(A);let A0=Ie(jt);!Kt&&!n&&(jt.data||z<60)&&(Ln=A0)}Me.variant=s0,ue.gains&&ue.gains[s0]!==void 0&&(je*=ue.gains[s0])}else ue||kt(Te,A);if(Pt.gen++,Pt.id=A,Pt.start=le,Pt.wait=-1,Pt.cat=ka,Pt.gain.gain.cancelScheduledValues(le),Pt.gain.gain.setValueAtTime(je,le),Pt.pan&&Pt.pan.pan.setValueAtTime(Ze,le),Kt)De(Pt,Kt,on,Tt);else if(Ln){let s0=Pt.gen;Pt.src=null,Pt.wait=s0,Pt.end=on+s1+.05,Q++,kt(ye,A),Ln.then(jt=>{if(!m||Pt.wait!==s0||Pt.gen!==s0)return;Pt.wait=-1;let A0=m.currentTime,W0=A0-le;jt&&W0<=s1?(De(Pt,jt,Math.max(on,A0),Tt),W0*1e3>de&&(de=W0*1e3)):jt?(Se++,Pt.end=A0):(we++,kt(oe,A),Pt.end=A0+Ki(m,Pt.gain,A,{pitch:Tt,when:Math.max(on,A0)})+.03)})}else Pt.src=null,we++,kt(oe,A),Pt.end=on+Ki(ae,Pt.gain,A,{pitch:Tt,when:on})+.03;return((d0===me?Ji:0)+d0.indexOf(Pt)+1)*65536+(Pt.gen&65535)}function Dt(A,N=.03){if(Y&&!ee&&A&&T("stopv",null,null,ht.get(A)??0,N),!m||!A)return;let ae=Math.floor(A/65536)-1,le=A&65535,ue=ae<Ji?Ee[ae]:me[ae-Ji];if(!ue||(ue.gen&65535)!==le)return;let Me=m.currentTime;if(!(ue.end<=Me)){if(ue.wait=-1,ue.gain.gain.cancelScheduledValues(Me),ue.gain.gain.setTargetAtTime(0,Me,Math.max(.004,N/4)),ue.src)try{ue.src.stop(Me+N+.02)}catch{}ue.end=Me+N+.02}}let tt=[];function c0(A){let N=0;for(let ae=0;ae<tt.length;ae++)tt[ae].id===A&&tt[ae].playing&&N++;return N>l1?Math.sqrt(l1/N):1}function Nt(A,N){if(!A._node||!m)return;let ae=0,le=1;A._pos&&($0(A._x,A._y),ae=Ut,le=Ct);let ue=m.currentTime;A._node.gain.setTargetAtTime(A._base*A._gain*le*c0(A.id),ue,N),A._pan&&A._pan.pan.setTargetAtTime(ae,ue,N)}function Ve(A){for(let N=0;N<tt.length;N++)tt[N].id===A&&tt[N].playing&&Nt(tt[N],.05)}function Fe(A,N){let ae=++K;if(Y&&!ee&&T("loop",A,N,ae),!s)return Y?L(ae,A):c1;x&&M.sfx[A]===void 0&&(A=xt(A));let le=M.sfx[A],ue=0;for(let We=0;We<tt.length;We++)tt[We].id===A&&tt[We].playing&&ue++;if(ue>=(le&&le.maxLoops!==void 0?le.maxLoops:T2))return Y?L(ae,A):c1;let Me={id:A,playing:!0,pending:!0,_x:N&&N.x!==void 0?N.x:0,_y:N&&N.y!==void 0?N.y:0,_pos:!!(N&&N.x!==void 0&&N.y!==void 0),_gain:N&&N.gain!==void 0?N.gain:1,_base:1,_pitch:N&&N.pitch!==void 0?N.pitch:1,_fadeIn:N&&N.fadeIn!==void 0?N.fadeIn:.08,_node:null,_pan:null,_looper:null,_synth:null,_stopAt:1/0,_serial:ae,stop(We=.12){if(Y&&!ee&&T("hstop",null,null,ae,We),!Me.playing)return;if(Me.playing=!1,!m||!Me._node){Me._stopAt=-1;return}let Ze=m.currentTime;Me._looper&&Me._looper.stop(Ze,We),Me._synth&&Me._synth.stop(We),Me._stopAt=Ze+We+.1,Ve(Me.id)},setPosition(We,Ze){Y&&!ee&&T("hpos",null,null,ae,We,Ze),Me._x=We,Me._y=Ze,Me._pos=!0,Nt(Me,.03)},setGain(We,Ze=.05){Y&&!ee&&T("hgain",null,null,ae,We,Ze),Me._gain=We,Nt(Me,Math.max(.005,Ze/3))}};return tt.push(Me),et()&&Mt(Me),Me}function Mt(A){let N=m;M.sfx[A.id]===void 0&&(A.id=xt(A.id));let ae=A.id,le=M.sfx[ae];A.pending=!1,A._base=le&&le.gain!==void 0?le.gain:1;let ue=N.createGain(),Me=typeof N.createStereoPanner=="function"?N.createStereoPanner():null;Me?(ct(ue,Me),ct(Me,w.sfx)):ct(ue,w.sfx),A._node=ue,A._pan=Me,ue.gain.value=0,Nt(A,.005),c0(ae)<1&&Ve(ae);let We=vt(ae),Ze=Qe=>{if(!(!A.playing||!m||!A._node))if(Qe){let $t=le&&le.loopXfade!==void 0?le.loopXfade:0;A._looper=Xi(m,Qe,A._node,{loop:!0,xfade:$t,rate:A._pitch}),A._looper.start(m.currentTime+.01,1,A._fadeIn)}else le||kt(Te,ae),we++,kt(oe,ae),A._synth=t1(m,A._node,ae,{gain:1})};if(We){let Qe=ne(We[0],"sfx");Qe.buffer?(Qe.used=++te,Ze(Qe.buffer)):(_t(ae),Ie(Qe).then(Ze))}else Ze(null)}let Ke=new Map,n0=new Map;function v0(A,N){let ae=n0.get(A);if(!ae){let le=m,ue=new Audio;ue.preload="auto",ue.src=be(N.file);let Me=le.createMediaElementSource(ue),We=le.createGain();ct(Me,We),ct(We,w.music),ae={el:ue,src:Me,g:We},n0.set(A,ae)}return ae}function I0(){if(!(!i||!et()||!x))for(let A of Object.keys(M.music)){let N=M.music[A];N.loop===!1&&v0(A,N)}}function H0(){if(!m)return;let A=m.currentTime;$e.tick(A),Xe.tick(A);let N=$e.want,ae=N?M.music[N]:void 0,le=ae&&ae.duckAmbience!==void 0?ae.duckAmbience:1;le!==F&&C&&(C.gain.cancelScheduledValues(A),C.gain.setTargetAtTime(le,A,le<F?.2:.5),F=le);for(let ue=tt.length-1;ue>=0;ue--){let Me=tt[ue];Me._looper&&Me._looper.tick(A),A>Me._stopAt&&(Me._looper&&Me._looper.dispose(),Me._node&&Me._node.disconnect(),Me._pan&&Me._pan.disconnect(),Me._node=null,Me._pan=null,Me._looper=null,Me._synth=null,tt.splice(ue,1))}for(let ue=u0.length-1;ue>=0;ue--)u0[ue].done(A)&&(u0[ue].dispose(),u0.splice(ue,1))}let u0=[];function M0(){if(!j){j=!0,At.unlocked=!0,K0(),!n&&!W&&(W=setInterval(H0,120)),i0(),Ht();for(let A=0;A<tt.length;A++)tt[A].pending&&tt[A].playing&&Mt(tt[A])}}function i0(){if(x){if(ot!==null){let A=M.scenes[ot];A&&($e.set(A.music||null,ft),Xe.set(A.ambience||null,ft)),ot=null,I0()}$e.apply(),Xe.apply()}}function J0(){let A=qe();if(!A)return Promise.resolve(!1);if(n)return M0(),Promise.resolve(!0);let N=A;return N.state==="running"?(M0(),Promise.resolve(!0)):N.resume().then(()=>(N.state==="running"&&M0(),N.state==="running"),()=>!1)}let U0=["pointerdown","keydown","touchend"],Ga=()=>{J0()},Aa=!1;function ir(){if(!(!t||!s||n||Aa)){Aa=!0;for(let A of U0)t.addEventListener(A,Ga,{capture:!0,passive:!0})}}function K0(){if(!(!t||!Aa)){Aa=!1;for(let A of U0)t.removeEventListener(A,Ga,{capture:!0})}}ir();let rn=!1;t&&s&&!n&&e.pauseWhenHidden!==!1&&t.document&&t.document.addEventListener("visibilitychange",()=>{let A=m;!A||!j||(t.document.hidden?A.state==="running"&&(rn=!0,$e.hold(!0),Xe.hold(!0),A.suspend()):rn&&(rn=!1,A.resume(),$e.hold(!1),Xe.hold(!1)))});function Ot(){x=!0,fe.clear(),Vt=null,Ht(),D!==null&&S0(D),j&&i0()}let wt;if(e.manifest)S=e.manifestUrl?e.manifestUrl.replace(/[^/]*$/,""):"",wt=Promise.resolve();else if(!s||typeof fetch!="function"||!e.manifestUrl)x=!0,wt=Promise.resolve();else{let A=e.manifestUrl;S=A.replace(/[^/]*$/,""),wt=fetch(A).then(N=>N.ok?N.json():null).then(N=>{N&&typeof N=="object"&&(M=u1(N).manifest,At.manifest=M)},()=>{}).then(Ot)}let At={enabled:s,unlocked:!1,ready:wt,manifest:M,manifestUrl:e.manifestUrl??"",seed:e.seed===void 0?658704:e.seed,get context(){return m},unlock:J0,trace(A=!0){Y=!!A,A&&(k=[])},get tracing(){return Y},traceEvents(){return k},setClock(A){_=A},async preloadAsync(A){if(!s)return;await wt;let N=A?ut(A):Object.keys(M.sfx),ae=[];for(let le of N){let ue=vt(le);if(ue)for(let Me of ue)ae.push(Ie(ne(Me,"sfx")))}await Promise.all(ae)},update:H0,setVolume(A,N){Y&&!ee&&T("volume",A,null,void 0,N),A in g&&(g[A]=Math.min(1,Math.max(0,N)),ie(.02),q())},getVolume(A){return g[A]===void 0?0:g[A]},setMuted(A){Y&&!ee&&T("muted",null,null,void 0,!!A),y=!!A,ie(.02),q()},get muted(){return y||!s},setListener(A,N){if(!(A===G&&N===$)){Y&&!ee&&T("listener",null,null,void 0,A,N),G=A,$=N;for(let ae=0;ae<tt.length;ae++)tt[ae]._pos&&tt[ae].playing&&Nt(tt[ae],.04)}},play:at,stop:Dt,loop:Fe,sfxLoop(A){if(!A||typeof A.id!="string")return null;let N=A.key===void 0?A.id:String(A.key),ae=Ke.get(N);if(A.on===!1)return ae&&(ae.stop(A.fade===void 0?.15:A.fade),Ke.delete(N)),null;if(ae&&ae.playing&&(ae.id===A.id||ae.id===xt(A.id)))return A.x!==void 0&&A.y!==void 0&&ae.setPosition(A.x,A.y),A.gain!==void 0&&ae.setGain(A.gain),ae;ae&&(ae.stop(.1),Ke.delete(N));let le=Fe(A.id,A);return le.playing&&Ke.set(N,le),le},sfxLoopOn(A){let N=Ke.get(String(A));return!!N&&N.playing},stopLoops(A=.1){for(let N of Ke.values())N.stop(A);Ke.clear()},ui(A,N=1){return h1.gain=N,at(A,h1)},playMusic(A,N){let ae=N&&N.fade!==void 0?N.fade:1.5;Y&&!ee&&T("music",A,null,void 0,ae),$e.set(A,ae)},stopMusic(A=1.5){Y&&!ee&&T("music",null,null,void 0,A),$e.set(null,A)},playAmbience(A,N){let ae=N&&N.fade!==void 0?N.fade:2;Y&&!ee&&T("amb",A,null,void 0,ae),Xe.set(A,ae)},setScene(A,N){ft=N&&N.fade!==void 0?N.fade:2,Y&&!ee&&T("scene",A,null,void 0,ft),ot=A,D!==A&&(D=A,S0(A)),At.preloadScene(A),et()&&i0()},preloadScene(A){if(!s||!x)return;let N=M.scenes[A];N&&(i?($e.warm(N.music),Xe.warm(N.ambience)):(N.music&&M.music[N.music]&&ce(be(M.music[N.music].file),"music"),N.ambience&&M.ambience[N.ambience]&&ce(be(M.ambience[N.ambience].file),"ambience")),A!==D&&e.preloadSfx!==!1&&_0(Yt(A),!1))},preload(A){if(!(!s||!x))for(let N of ut(A))rt(N,!0,!0)},stinger(A,N){if(Y&&!ee&&T("stinger",A,N),!!et()){ee++;try{At._stinger(A,N)}finally{ee--}}},_stinger(A,N){let ae=m;!M.music[A]&&M.aliases&&M.aliases[A]&&(A=M.aliases[A]);let le=M.music[A],ue=N&&N.duck!==void 0?N.duck:.3,Me=(N&&N.gain!==void 0?N.gain:1)*(le&&le.gain!==void 0?le.gain:1);if(!le){At.duck(ue,.8),at(A,L2);return}let We=()=>{let Qe=ne(be(le.file),"sfx");Ie(Qe).then($t=>{if(!m)return;if(!$t){At.duck(ue,.8),Ki(ae,w.music,"pickup",{gain:Me});return}let a0=Xi(m,$t,w.music,{loop:!1});a0.start(m.currentTime+.01,Me,0),u0.push(a0),At.duck(ue,Math.max(.3,$t.duration-.6))})},Ze=V.get(be(le.file));if(i&&!(Ze&&Ze.buffer)){let Qe=v0(A,le);Qe.g.gain.cancelScheduledValues(ae.currentTime),Qe.g.gain.setValueAtTime(Me,ae.currentTime);try{Qe.el.currentTime=0}catch{}let $t=Qe.el.play();$t&&typeof $t.catch=="function"&&$t.catch(a0=>{!a0||a0.name==="AbortError"||(a0.name==="NotAllowedError"&&(i=!1),We())}),At.duck(ue,Math.max(.3,(le.duration||3)-.6));return}We()},duck(A=.35,N=1,ae=.08,le=.9){if(Y&&!ee&&T("duck",null,null,void 0,A,N,ae,le),!m||!E)return;let ue=m.currentTime,Me=E.gain;Me.cancelScheduledValues(ue),Me.setTargetAtTime(A,ue,ae/3),Me.setTargetAtTime(1,ue+ae+N,le/3)},setLowpass(A,N=.25){if(Y&&!ee&&T("lowpass",null,null,void 0,A,N),!m||!H)return;let ae=typeof A=="number"?A:A===!0?Uo.pause:A===!1?Uo.off:Uo[A]||Uo.off,le=m.currentTime;H.frequency.cancelScheduledValues(le),H.frequency.setTargetAtTime(ae,le,Math.max(.005,N/3)),H.Q.setTargetAtTime(A==="underwater"?1.6:.7,le,.05)},registerBuffer(A,N,ae="sfx"){let le=ne(be(A),ae);le.buffer=N,le.failed=!1,le.pins++},stats(){let A=0,N=0,ae=0,le=0,ue=0;for(let Qe of V.values())Qe.buffer&&(A++,ae+=Qe.buffer.length*Qe.buffer.numberOfChannels*4,Qe.core&&(le+=Qe.bytes)),Qe.data&&(ue+=Qe.data.byteLength),Qe.failed&&N++;let Me=m?m.currentTime:0,We=0;for(let Qe of Ee)Qe.end>Me&&We++;for(let Qe of me)Qe.end>Me&&We++;let Ze=Qe=>Math.round(Qe/1048576*10)/10;return{enabled:s,unlocked:j,state:m?m.state:"none",time:Me,music:$e.id,musicWanted:$e.want,ambience:Xe.id,ambienceWanted:Xe.want,musicPos:$e.position(Me),voices:We,loops:tt.length,files:V.size,decoded:A,failed:N,queued:U.length+I,decodedMB:Ze(ae),sfxIds:Object.keys(M.sfx).length,musicIds:Object.keys(M.music).length,sfxMB:Ze(P),capMB:Ze(p),coreMB:Ze(le),compressedMB:Ze(ue),evictions:v,streaming:i,musicStreamed:$e.streamed,ambienceStreamed:Xe.streamed,streams:$e.elements+Xe.elements+n0.size+Z.size,musicLoops:$e.loops,sfxStreams:Z.size,streamFallbacks:Ge,decks:m?o1(m).made:0,scene:D,ambienceDuck:F,deferred:Q,lateMaxMs:Math.round(de*10)/10,lateIds:ye.slice(),dropped:Se,fallbacks:we,fallbackIds:oe.slice(),missing:Te.slice(),limited:ve,notesPlayed:ze,notesDropped:Ce}},note(A,N,ae){if(Y&&!ee&&T("note",A,ae,void 0,N),!et())return 0;let le=m,ue=le.currentTime+(ae&&ae.delay?Math.max(0,ae.delay):0),Me=-1;for(let Ze=0;Ze<f1;Ze++)if(Ae[Ze]<=ue){Me=Ze;break}if(Me<0)return Ce++,0;let We=r1(le,E??w.music,A,N===0?0:a1(N),{len:ae&&ae.len,gain:ae&&ae.gain!==void 0?ae.gain:1,when:ue});return Ae[Me]=ue+We,ze++,We},idStats(A){let N=fe.get(A);return N?{calls:N.calls,starts:N.starts,limited:N.limited}:{calls:0,starts:0,limited:0}},dispose(){W&&(clearInterval(W),W=null),K0(),$e.dispose(),Xe.dispose();for(let A of n0.values()){A.el.pause(),A.el.removeAttribute("src");try{A.el.load()}catch{}A.src.disconnect(),A.g.disconnect()}for(let A of Z.values()){A.el.pause(),A.el.removeAttribute("src");try{A.el.load()}catch{}A.src.disconnect(),A.g.disconnect(),A.pan&&A.pan.disconnect()}if(n0.clear(),Z.clear(),Ke.clear(),m&&!n){let A=m;A.state!=="closed"&&A.close()}m=null}};return e.manifest&&Ht(),At}var h1={bus:"ui",gain:1},L2={gain:1},es={gain:1,pan:0,pitch:1};function u1(e){let t=[],n=[],a={music:{},ambience:{},sfx:{},scenes:{}};if(!e||typeof e!="object")return t.push("manifest is not an object"),{manifest:a,errors:t,warnings:n};let r=i=>typeof i=="number"&&Number.isFinite(i);for(let i of["music","ambience"]){let l=e[i]||{};for(let c of Object.keys(l)){let f=l[c];if(!f||typeof f.file!="string"||!f.file){t.push(`${i}.${c}: needs a "file"`);continue}for(let h of["duration","loopXfade","loopStart","loopEnd","gain","duckAmbience"])f[h]!==void 0&&!r(f[h])&&t.push(`${i}.${c}.${h}: not a number`);r(f.loopStart)&&r(f.loopEnd)&&f.loopEnd<=f.loopStart&&t.push(`${i}.${c}: loopEnd <= loopStart`),a[i][c]={...f}}}let o=e.sfx||{};for(let i of Object.keys(o)){let l=o[i];if(!l||!Array.isArray(l.files)||!l.files.length||!l.files.every(c=>typeof c=="string"&&c)){t.push(`sfx.${i}: needs "files": [non-empty strings]`);continue}for(let c of["gain","pitchVar","gainVar","max","cooldown","rate","burst","maxLoops","loopXfade","hz"])l[c]!==void 0&&!r(l[c])&&t.push(`sfx.${i}.${c}: not a number`);l.gains!==void 0&&(!Array.isArray(l.gains)||l.gains.length!==l.files.length)&&n.push(`sfx.${i}.gains: length differs from files`),a.sfx[i]={...l}}if(e.sets&&typeof e.sets=="object"){let i={};for(let l of Object.keys(e.sets)){let c=e.sets[l];if(!Array.isArray(c)){t.push(`sets.${l}: not a list`);continue}i[l]=c.filter(f=>typeof f=="string");for(let f of i[l])d1(a,f,e.sets)||n.push(`sets.${l}: "${f}" matches no sfx`)}a.sets=i}let s=e.scenes||{};for(let i of Object.keys(s)){let l=s[i]||{};l.music&&!a.music[l.music]&&n.push(`scenes.${i}.music: no music "${l.music}"`),l.ambience&&!a.ambience[l.ambience]&&n.push(`scenes.${i}.ambience: no ambience "${l.ambience}"`);let c=Array.isArray(l.sfx)?l.sfx.filter(f=>typeof f=="string"):[];for(let f of c)d1(a,f,e.sets)||n.push(`scenes.${i}.sfx: "${f}" matches no sfx`);a.scenes[i]={music:l.music,ambience:l.ambience,sfx:c}}if(e.aliases&&typeof e.aliases=="object"){let i={};for(let l of Object.keys(e.aliases)){let c=e.aliases[l];if(typeof c!="string"||!a.sfx[c]){n.push(`aliases.${l}: no sfx "${c}"`);continue}i[l]=c}a.aliases=i}return e.meta&&typeof e.meta=="object"&&(a.meta={...e.meta}),{manifest:a,errors:t,warnings:n}}function d1(e,t,n){let a=Object.keys(e.sfx);if(t.startsWith("set:"))return!!(n&&n[t.slice(4)]);if(t.startsWith("category:")){let r=t.slice(9);return a.some(o=>e.sfx[o].category===r)}if(t.endsWith("*")){let r=t.slice(0,-1);return a.some(o=>o.startsWith(r))}return!!e.sfx[t]}nt();var ts=1<<20,ja=e=>Math.round(e*10)/10;function Co(e,t=0,n=new Set){if(e===null||typeof e!="object")return typeof e=="function"?void 0:typeof e=="number"&&!Number.isFinite(e)?String(e):e;if(n.has(e)||t>6)return"[\u2026]";if(n.add(e),ArrayBuffer.isView(e))return Array.from(e).slice(0,256);if(Array.isArray(e))return e.slice(0,256).map(r=>Co(r,t+1,n));let a={};for(let r of Object.keys(e)){let o=Co(e[r],t+1,n);o!==void 0&&(a[r]=o)}return a}function p1(e,t={}){let n=t.target??globalThis,a=t.name??"__px",r=null,o=()=>{let l=e.stack||[];for(let c=l.length-1;c>=0;c--)if(l[c].scene&&l[c].scene.score)return l[c].scene.score;return null},s=()=>({frame:e.loop.frame,tick:e.tick,sceneTick:e.sceneTick,scene:e.sceneName,fps:Math.round(e.fps*10)/10,paused:e.loop.paused}),i={get ready(){return!!e.ready},set ready(l){e.ready=l},stats(){return{...e.renderer&&e.renderer.stats?e.renderer.stats:{},...s(),enterMs:ja(e.enterMs||0),bake:e.bake?{totalMs:ja(e.bake.totalMs),msPerScreen:ja(e.bake.msPerScreen)}:null}},state(){let l=e.scene,c=e.camera,f={...s(),time:e.renderer&&Number.isFinite(e.renderer.time)?e.renderer.time:e.tick/60,cam:c?{x:c.x,y:c.y}:null};return l&&typeof l.inspect=="function"&&Object.assign(f,Co(l.inspect(e))),f},boxes(){let l=e.scene,c=e.camera||{x:0,y:0};return!l||typeof l.boxes!="function"?[]:(l.boxes(e)||[]).map(f=>({name:String(f.name),x:+f.x,y:+f.y,w:+f.w,h:+f.h,vx:Math.round(+f.x-Math.floor(c.x)),vy:Math.round(+f.y-Math.floor(c.y)),...f.role?{role:String(f.role)}:null,...f.state?{state:String(f.state)}:null}))},figures(){let l=e.renderer;if(!l||typeof l.capture!="function")return null;let c=-1/0,f=[];for(let p of zo())No(p.name)&&p.t>c&&(c=p.t);for(let p of zo())No(p.name)&&p.t===c&&f.push(p.name);if(!f.length)return null;e.loop.step(0);let h=e.camera||{x:0,y:0},u=e.scene,d={};if(u&&typeof u.boxes=="function")for(let p of u.boxes(e)||[])p&&p.role&&(d[String(p.name)]=String(p.role));return Co(Ku(l.capture("final"),{camX:h.x,camY:h.y,names:f,roles:d}))},bake(){return e.bake?{...e.bake,totalMs:ja(e.bake.totalMs),msPerScreen:ja(e.bake.msPerScreen),enterMs:ja(e.enterMs||0),stages:e.bake.stages.map(l=>({name:l.name,ms:ja(l.ms)}))}:e.enterMs?{scene:e.sceneName,enterMs:ja(e.enterMs),stages:[],totalMs:0,msPerScreen:0,warnings:[]}:null},step(l=1){return e.loop.pause(!0),typeof e.releaseTime=="function"?e.releaseTime():e.timeOverride=null,e.loop.step(Math.max(0,l|0)),s()},pause(l=!0){return!l&&typeof e.releaseTime=="function"&&e.releaseTime(),e.loop.pause(!!l),e.loop.paused},async time(l){return await e.seek(Number(l)||0),s()},set(l){let c={};for(let h of Object.keys(l||{})){let u=l[h];h==="cam"?typeof e.setCam=="function"?e.setCam(u):e.camOverride=u&&Number.isFinite(u.x)&&Number.isFinite(u.y)?{x:+u.x,y:+u.y}:null:h==="hud"?e.hud=!!u:h==="view"&&e.renderer?e.renderer.debugView=String(u):h==="env"&&e.renderer&&e.renderer.patchEnvironment?e.renderer.patchEnvironment(u):c[h]=u}if(Object.keys(c).length){Object.assign(e.extras,c);let h=e.scene;h&&typeof h.set=="function"&&h.set(c,e)}e.loop.paused&&e.loop.step(0);let f=e.camOverride?{x:e.camOverride.x,y:e.camOverride.y}:e.camName&&e.camera?{x:e.camera.x,y:e.camera.y}:null;return e.camName?{...s(),cam:f,camName:e.camName}:{...s(),cam:f}},capture(l="final",c=1){let f=e.renderer;return!f||typeof f.captureDataURL!="function"?null:(e.loop.step(0),f.captureDataURL(l,c))},layers(){return e.layers.map(l=>({name:l.name,z:l.z,parallax:l.parallax}))},lights(){let l=e.renderer,c=l&&typeof l.frameLights=="function"?l.frameLights():null;return Array.isArray(c)?c:[]},env(){let l=e.renderer?e.renderer.environment:null;return!l||typeof l!="object"?null:Co({palette:typeof l.palette=="string"?l.palette:null,litClamp:l.litClamp,emissiveGain:l.emissiveGain,lights:l.lights,bloom:l.bloom,grade:l.grade})},get input(){return e.input.script},audio:{events(){let l=e.audio;return l&&typeof l.traceEvents=="function"?l.traceEvents().slice():[]},score(){let l=o();return l?{loop:l.loop,beds:(l.beds||[]).map(c=>c.id),hits:l.hits??0}:null},async render(l){let c=e.audio;if(!c||typeof c.traceEvents!="function")return null;let f={};for(let d of["master","music","ambience","sfx","ui"])f[d]=c.getVolume(d);if(l.score){let d=o();if(!d)return{error:"the scene has no score (give it score: createScore({ \u2026 }), sound.md \xA79)"};let p=await ec(d,{from:l.from??0,seconds:l.seconds,manifest:c.manifest,manifestUrl:c.manifestUrl,volumes:f,seed:c.seed});return r=Zi(p.buffer),{bytes:r.length,chunks:Math.ceil(r.length/ts),sampleRate:p.buffer.sampleRate,channels:p.buffer.numberOfChannels,events:p.events,seamless:p.seamless,xfade:p.xfade,loop:d.loop,...qi(p.buffer)}}let h=c.traceEvents(),u=await Yi(h,{from:l.from??0,seconds:l.seconds,manifest:c.manifest,manifestUrl:c.manifestUrl,volumes:f,seed:c.seed});return r=Zi(u),{bytes:r.length,chunks:Math.ceil(r.length/ts),sampleRate:u.sampleRate,channels:u.numberOfChannels,events:h.length,...qi(u)}},chunk(l){if(!r)return"";let c=r.subarray(l*ts,Math.min(r.length,(l+1)*ts)),f="";for(let h=0;h<c.length;h+=32768)f+=String.fromCharCode.apply(null,c.subarray(h,h+32768));return btoa(f)}},get renderer(){return e.renderer},get app(){return e}};try{n[a]=i}catch{}return i}var GT=new Float32Array(2);nt();function N2(){let e,t=function(){};return e=new Proxy(t,{get(n,a){if(a===Symbol.toPrimitive)return r=>r==="string"?"":0;if(a!=="then")return a==="length"?0:e},apply(){return e},set(){return!0}}),e}function m1(e=F0().w,t=F0().h){let n=N2(),a=[],r={headless:!0,width:e,height:t,time:0,camera:{x:0,y:0},stats:{drawCalls:0,lights:0},lightPending:!1,skyPending:!1,layersPending:!1,contextLost:!1,debugView:"final",layers:[],env:null,batch:n,fx:n,ui:n,begin(o,s){r.camera.x=o?o.x:0,r.camera.y=o?o.y:0,s!==void 0&&(r.time=s),a.length=0},end(){},setLayers(o){r.layers=o},setEnvironment(o){r.env=o},get environment(){return r.env},preloadPalette(){},addLight(o){o&&a.length<64&&a.push(o)},frameLights(){return a.map(o=>({name:typeof o.name=="string"?o.name:"",x:o.x,y:o.y,radius:o.radius,kind:typeof o.kind=="string"?o.kind:"pool",intensity:o.intensity??1,color:o.color?[o.color[0],o.color[1],o.color[2]]:[1,1,1]}))},finishLight(){},finishSky(){},settle(){},capture(){return null},captureDataURL(){return null},setScreenShake(){},clientToView(o,s){return{x:o,y:s}},dispose(){}};return new Proxy(r,{get(o,s){return s in o?o[s]:n}})}function ac(e=""){let t={},n=e.startsWith("?")?e.slice(1):e;for(let s of n.split("&")){if(!s)continue;let i=s.indexOf("="),l=decodeURIComponent(i<0?s:s.slice(0,i));t[l]=i<0?"1":decodeURIComponent(s.slice(i+1).replace(/\+/g," "))}let a={raw:t},r=s=>{let i=Number(t[s]);return t[s]!==void 0&&Number.isFinite(i)?i:void 0},o=s=>t[s]!==void 0&&t[s]!=="0"&&t[s]!=="false";if(r("seed")!==void 0&&(a.seed=r("seed")>>>0),t.paused!==void 0&&(a.paused=o("paused")),r("t")!==void 0&&(a.t=r("t")),t.cam){let[s,i]=t.cam.split(",").map(Number);t.cam.includes(",")&&Number.isFinite(s)&&Number.isFinite(i)?a.cam={x:s,y:i}:a.camName=t.cam}if(t.view&&(a.view=t.view),t.nohud!==void 0&&(a.nohud=o("nohud")),(t.q==="high"||t.q==="med"||t.q==="low"||t.q==="auto")&&(a.q=t.q),t.nopasses&&(a.nopasses=t.nopasses),(o("nofx")||t.nopasses!==void 0&&t.nopasses.split(",").map(s=>s.trim()).includes("fx"))&&(a.nofx=!0),o("noair")&&(a.noair=!0),o("baketime")&&(a.baketime=!0),t.mute!==void 0&&(a.mute=o("mute")),r("scale")!==void 0&&(a.scale=r("scale")),t.env)try{let s=JSON.parse(t.env);s&&typeof s=="object"&&!Array.isArray(s)?a.env=s:a.envError="not a JSON object"}catch(s){a.envError=String(s.message||s)}return a}function z2(e,t,n){let r=(typeof e=="string"?ac(e).raw:e&&typeof e.raw=="object"&&e.raw!==null?e.raw:e||{})[t];if(r===void 0)return n;if(typeof n=="number"){let o=Number(r);return r.trim()!==""&&Number.isFinite(o)?o:n}return typeof n=="boolean"?!(r==="0"||r==="false"||r==="off"||r==="no"):r}function x1(e,t){let n=t??(typeof location<"u"?location.search:""),a=ac(n);return a.env?Do(e,a.env):e}function Do(e,t){if(!t)return e;let n={...e};for(let a of Object.keys(t)){let r=t[a],o=n[a];n[a]=r&&typeof r=="object"&&!Array.isArray(r)&&o&&typeof o=="object"&&!Array.isArray(o)?Do(o,r):r}return n}async function y1(e){let t=globalThis,n=typeof e.params=="object"?e.params:ac(e.params??(t.location?String(t.location.search):"")),a=Ac(),r=e.renderer&&typeof e.renderer=="object"&&e.renderer.width>0&&e.renderer.height>0?e.renderer:null,o=e.width??(r?r.width:a.w),s=e.height??(r?r.height:a.h);ei(o,s,e.unit??(a.w===o&&a.h===s?a.k:void 0));let i=null;if(e.renderer&&typeof e.renderer=="object")i=e.renderer;else if(t.__PX_NODE_RUN__)i=m1(o,s);else if(e.canvas||typeof e.renderer=="function"){let u={width:o,height:s,...e.rendererOptions??{}};n.q&&n.q!=="auto"&&(u.quality=n.q),n.nopasses&&(u.nopasses=n.nopasses),n.scale&&(u.scale=n.scale),i=(typeof e.renderer=="function"?e.renderer:(await Promise.resolve().then(()=>(xl(),Gh))).createRenderer)(e.canvas,u),n.q==="auto"&&typeof i.setAutoQuality=="function"&&i.setAutoQuality(!0)}i&&n.view&&(i.debugView=n.view),i&&n.noair&&i.fx&&(i.fx.skipAir=!0);let l={base:null,patch:n.env??null};if(n.envError&&t.console&&t.console.error(`pixelcore: env= URL parameter ignored (${n.envError})`),i&&typeof i.setEnvironment=="function"){let u=i.setEnvironment.bind(i);i.setEnvironment=(d,...p)=>(l.base=d,u(Do(d,l.patch),...p)),i.patchEnvironment=d=>(l.patch=d?Do(l.patch??{},d):null,l.base&&u(Do(l.base,l.patch)),l.patch)}let c=e.input&&typeof e.input.update=="function"?e.input:Nc(e.input??{}),f=null;e.audio&&typeof e.audio.play=="function"?f=e.audio:e.audio&&(f=$i({...e.audio,muted:n.mute===!0||e.audio.muted===!0}));let h=O2(e,n,i,c,f,o,s);return e.canvas&&i&&typeof i.clientToView=="function"&&c.pointer&&e.pointer!==!1&&c.pointer.attach(e.canvas,(u,d)=>i.clientToView(u,d)),f&&typeof f.setClock=="function"&&f.setClock(()=>h.tick*qn),e.pageContract!==!1&&(typeof t.window<"u"||e.pageContract===!0)&&p1(h),await h.enterInitial(),h}function O2(e,t,n,a,r,o,s){let i=globalThis,l=()=>typeof performance<"u"?performance.now():Date.now(),c=(t.seed??e.seed??1)>>>0,f=Fc(),h=[],u={x:0,y:0},d={x:0,y:0};function p(_){for(let T=h.length-1;T>=0;T--){let L=h[T].scene.cameras,V=L?L[_]:void 0;if(V!==void 0)return typeof V=="function"&&(V=V(k)),V?(Array.isArray(V)?(d.x=+V[0],d.y=+V[1]):Number.isFinite(V.cx)&&Number.isFinite(V.cy)?(d.x=V.cx-o/2,d.y=V.cy-s/2):(d.x=+V.x,d.y=+V.y),Number.isFinite(d.x)&&Number.isFinite(d.y)?d:null):null}return null}let g=0,y=0,M=0,S=0,x=null,m=0,b=0;function w(_,T){let L=e.scenes[_];if(!L)throw new Error(`app: no scene "${_}" (have: ${Object.keys(e.scenes).join(", ")})`);let V=typeof L=="function"?L(k,T):L;return V.name||(V.name=_),V}function E(){for(let _ of a.actions)a.consume(_)}function C(_,T){let L=w(_,T);if(h.push({name:_,scene:L,data:T}),k.sceneTick=0,k.sceneRng=k.rng.fork(fr(_)),!L.enter)return;let V=l(),U=L.enter(k,T);return U&&typeof U.then=="function"?U.then(()=>{k.enterMs=l()-V,F(_)}):(k.enterMs=l()-V,F(_),U)}function F(_){if(!t.baketime||!i.console)return;let T=k.bake&&k.bake.scene===_?k.bake:null,L=`[bake] scene "${_}": enter ${k.enterMs.toFixed(1)} ms`;if(!T){i.console.info(`${L} (per-stage times: pass the whole bakeScene result to app.setLayers(baked))`);return}let V=T.stages.map(U=>`  ${U.name.padEnd(18)} ${U.ms.toFixed(1).padStart(8)} ms`).join(`
`);i.console.info(`${L}, bake ${T.totalMs.toFixed(1)} ms (${T.msPerScreen.toFixed(1)} ms per screen)
${V}${T.warnings.length?`
  warnings: ${T.warnings.join(" | ")}`:""}`)}function H(_){_.exit&&_.exit(k),_.score&&typeof _.score.stop=="function"&&_.score.stop()}function j(){for(;h.length;)H(h.pop().scene)}function W(){let _=h.length-1;for(;_>0&&h[_].scene.modal===!1;)_--;return _<0?0:_}function G(){let _=h.length-1;for(;_>0&&h[_].scene.transparent;)_--;return _<0?0:_}function $(_){if(k.tick++,a.update(),x&&Y(),!x||x.phase==="in"){let T=h.slice(W());for(let V=T.length-1;V>=0;V--){let U=T[V];h.includes(U)&&U.scene.update&&U.scene.update(_,k)}k.sceneTick++;let L=h[h.length-1];L&&L.scene.score&&r&&k.timeOverride===null&&L.scene.score.update(k.loop.frame*qn+k.timeOffset,r)}k.feel&&typeof k.feel.tick=="function"&&k.feel.tick(_),e.onTick&&e.onTick(k)}function te(_){k.tick++,a.update();let T=h[h.length-1];T&&T.scene.frozenUpdate&&T.scene.frozenUpdate(_,k),k.feel&&typeof k.feel.tick=="function"&&k.feel.tick(_),e.onTick&&e.onTick(k)}function Y(){if(!x)return;let _=x.o;if(x.t++,x.phase==="out"){if(m=_.out>0?Math.min(1,x.t/_.out):1,x.t>=_.out){x.phase="enter",x.t=0,m=1,j(),E();let T=C(x.name,x.data);if(T&&typeof T.then=="function"){let L=x;x.pending=T.then(()=>{L.done=!0},V=>{L.done=!0,k.error=V,console.error(V)})}else x.done=!0}}else if(x.phase==="enter")m=1,x.done&&(x.phase="hold",x.t=0,k.loop.resetAccumulator());else if(x.phase==="hold"){m=1;let T=n&&n.lightPending&&x.t<90;x.t>=_.hold&&!T&&(x.phase="in",x.t=0)}else if(m=_.in>0?Math.max(0,1-x.t/_.in):0,x.t>=_.in){m=0;let T=x.resolve;x=null,T()}}function ee(_){let T=typeof performance<"u"?performance.now():Date.now();if(S&&(g+=T-S,y++,g>=500&&(M=y*1e3/g,g=0,y=0)),S=T,k.frames++,!n){x||(k.ready=!0);return}let L=G(),V=null;for(let P=h.length-1;P>=L;P--)if(h[P].scene.camera){V=h[P].scene.camera;break}let U=k.camName&&!k.camOverride?p(k.camName):null;if(k.camOverride?(u.x=k.camOverride.x,u.y=k.camOverride.y):U?(u.x=U.x,u.y=U.y):V&&typeof V.interp=="function"?V.interp(_,u):V?(u.x=V.x,u.y=V.y):(u.x=0,u.y=0),typeof n.setScreenShake=="function"){let P=V&&!k.camOverride&&!U&&!x;n.setScreenShake(P&&V.shakeX||0,P&&V.shakeY||0)}let I=k.timeOverride!==null?k.timeOverride:(k.loop.frame+_)*qn+k.timeOffset;n.begin(u,I);for(let P=L;P<h.length;P++){let v=h[P].scene;v.render&&v.render(n,_,k)}if(!k.fx&&n.fx&&typeof n.fx.clear=="function"&&n.fx.clear(),k.hud&&n.ui){let P=k.uiUnit>1?Yu(n.ui,k.uiUnit):n.ui;for(let v=L;v<h.length;v++){let R=h[v].scene;R.drawUi&&R.drawUi(P,k)}}m>0&&n.ui&&n.ui.rect(0,0,o,s,b,m),n.end(),r&&typeof r.setListener=="function"&&(r.setListener(u.x+o/2,u.y+s/2),r.update()),k.firstFrame?!k.ready&&!n.lightPending&&!x&&(k.ready=!0):(k.firstFrame=!0,n.lightPending||(k.ready=!0))}let K=vc({update:$,frozenUpdate:te,render:ee,now:e.clock?.now,raf:e.clock?.raf,caf:e.clock?.caf}),k={opts:e,params:t,width:o,height:s,frame:F0(),seed:c,renderer:n,input:a,audio:r,events:f,loop:K,rng:Tn(c),sceneRng:Tn(c),feel:null,tick:0,sceneTick:0,frames:0,hud:t.nohud!==!0,uiUnit:e.uiUnit==="frame"?Wl(F0()):Math.max(1,Math.round(e.uiUnit||1)),fx:t.nofx!==!0,camOverride:t.cam??null,camName:t.camName??"",setCam(_){if(k.camOverride=null,k.camName="",_==null||_==="")return null;if(typeof _=="string"){let U=_.split(",").map(Number);if(_.includes(",")&&Number.isFinite(U[0])&&Number.isFinite(U[1]))return k.camOverride={x:U[0],y:U[1]},k.camOverride;k.camName=_;let I=p(_);return I?{x:I.x,y:I.y}:_}let T=_,L=Array.isArray(T)||ArrayBuffer.isView(T)?+T[0]:+T.x,V=Array.isArray(T)||ArrayBuffer.isView(T)?+T[1]:+T.y;return Number.isFinite(L)&&Number.isFinite(V)&&(k.camOverride={x:L,y:V}),k.camOverride},timeOverride:null,timeOffset:0,ready:!1,firstFrame:!1,error:null,layers:[],extras:{},stack:h,get scene(){return h.length?h[h.length-1].scene:null},get sceneName(){return h.length?h[h.length-1].name:""},get transitioning(){return x!==null},get fade(){return m},get fps(){return M},get camera(){return u},enterMs:0,bake:null,param(_,T){return z2(t,_,T)},start(){K.start()},releaseTime(){k.timeOverride!==null&&(k.timeOffset=k.timeOverride-k.loop.frame*qn,k.timeOverride=null)},stop(){K.stop()},setLayers(_,T){if(!Array.isArray(_)){let L=_&&_.stats;if(L&&L.ms){let V=Object.keys(L.ms).filter(U=>U!=="total").map(U=>({name:U,ms:+L.ms[U]||0}));k.bake={scene:k.sceneName,stages:V,totalMs:+L.ms.total||V.reduce((U,I)=>U+I.ms,0),msPerScreen:+L.msPerScreen||0,warnings:(L.warnings||[]).map(String)}}_=_.layers}if(!Array.isArray(_))throw new Error("app.setLayers: expected the layers array or a bakeScene result ({ layers, stats })");k.layers=_.map(L=>({name:L.name,z:L.z,parallax:L.parallax})),n&&typeof n.setLayers=="function"&&n.setLayers(_,T)},switchTo(_,T,L={}){let V=()=>{},U=new Promise(P=>{V=P}),I={out:L.out??11,hold:L.hold??2,in:L.in??14,color:L.color??0};return b=I.color,x={phase:"out",t:0,o:I,name:_,data:T,pending:null,done:!1,resolve:V},U},replace(_,T){return j(),E(),C(_,T)},push(_,T){return E(),C(_,T)},pop(){let _=h.pop();return _&&H(_.scene),E(),_?_.scene:null},async seek(_){K.pause(!0);let T=h[h.length-1];if(!T)return;if(T.scene.score&&T.scene.score.seek(_),T.scene.time){k.timeOverride=_,T.scene.time(_,k),K.step(0);return}k.timeOverride=null;let L=Math.max(0,Math.round(_/qn));if(L<k.sceneTick){let{name:U,data:I}=T;h.pop(),H(T.scene),a.reset();let P=C(U,I);P&&typeof P.then=="function"&&await P}let V=L-k.sceneTick;K.step(V>0?V:0)},async enterInitial(){let _=C(e.initial,e.initialData);_&&typeof _.then=="function"&&await _,t.t!==void 0?await k.seek(t.t):K.step(0),n&&!k.ready&&typeof n.finishLight=="function"&&!x&&(n.finishLight(),K.step(0)),t.paused&&K.pause(!0)}};return k}o0();var I2=j0([9063708,12876340,15179602,16171130,16507056],5),U2=j0([12614712,14522960,15776890],3),C2=j0([10127990,14207150,16248024,16775920],4),D2=j0([5530222,9150638,12899291,15660278],3),P2=j0([4007954,7228962,11045210,14272158],3),j2=j0([10376544,14256786,16040644],3),b1=[I2,C2,D2,P2,j2,U2];var M1="0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz!#$%&()*+,-.:;<=>?@[]^_{|}~",w1=[16515071,16056319,16449023,16187133,16316130,15924733,15267317,16310695,16633161,16630066,16761126,14149093,12771037,12964040,11586508,16760105,16759846,16759845,16759080,16759843,16759331,16758559,16562470,16561695,16299046,11974301,15968304,16099610,15900690,15568194,15504396,15437317,15173122,14325815,14584080,14384915,10328195,10713428,12020022,11556441,8539943,11339435,8131433,5725020,5259313,4664870,4922410,5179463,2363930,10944686,5439576],Po={walk1:{w:65,h:51,rows:["8p1m9p2mYp3m1p","7p0i0Y0e0m8p0e1X0iVp1m0c0O1X0j0p","6p0m0e0U0V0e0m6p0e091T0O0jTp0k0c1R0J0F0A0X0m","6p0k0d0T0Y0U0e0m3p0m0e090d0a0T090jSp0k0S0U1W0V0R0F0Q0m","6p0k1d1Y0V0e3p0e091d1a080jRp0k0X0A0J0N0V1W0N0c0m","6p0k1d0T0W0X080e1j0e0F0d0h2a080jQp0m0X0A0M1G0R0W0V0c0m0p","6p0k0a0d0T0Q14091S0R0M1d2a0Q0jQp0m0X0A0F1G0O0U0c0k1p","6p0k0d0U0804070F0S0W0N0G0M0G0T2a0Q0jQp0m0Z1S0I0O0U0e0m2p","6p0e1R0703080N0Y0S0G0M0H1J0Q0a0P0Q0jQp0m0c0V0W1U0e0m3p","5p0i0R0V0800070N1S090A0G0I0G0H0J0Q0T090jQp0m0Z0J0O0S0V0e4p","4p0j090N0Q17090A0Z0e1c0Q0A0M0H0K2J0jQp0m0X0A1M0N0e4p","4p0m0e0L0801070L0X0j2m0j0O0G1K0H0M0G0Y0ePp0m0Z0A1M0L0e4p","3p0h0a0m0e0703070S0h0P0a0h0j0m0j0O0H0M0K0H0G0A0Z0mOp0m0Z0J0R0F0L0e4p","3p0h001m0100040j0a000a1h0i0m0j1F0G1F0A0X0mOp0m0Z0V0W1R0e4p","3p0i061m05000B0m0a000a1h0i1m6R0e0mNp0m0Z0U1V0U0e4p","3p0m0i1m06000B0m0h0P2h0i1m3U2W0e0mNp0m0X0A0M0K0N0e4p","3p0m0j0m0i06000B0m0j3h1m0j0M0A0F0N1U0S0e0mNp0m0X0A1M0R0j4p","2p0k0c0j0h06220B0m0j0a0h1m0j0Q0H0G1F0A0G0J0e0mNp0m0Y1N0H0L0e4p","2p0m0J0e0a0P0a0P03000D4m0S0L0N0R0U3S0e0mMp0k0Z0V0W0S0A0Y0j4p","0p060D0a07040a1h0a0305000D2h0P47082W0e0m8p8j3p0k0c0A0R0S0W0S0e0m4p","0p120D0C00060h0a0203010540572R0c0i0k2p0m1j0i0e0Q0L1V0R1A1U1e1m0c0A0N0G0A0S0V0e0m4p","3p06100h0E0005114507080R2N0J0H1R0A0c3e0U0V0S090F0N0V1W0N0A0R0W0V0L1c0A0N1K1J0Z0k5p","2p020a0B2a06007104470X0S0G0N0L1U1A0S1W0R0H0A0S1W0N0F0J1W0U1A0M0H0K0H0N0S0e6p","1p061p1h0B0P1h060341030100060C0B0P0Q0H0M0K0H0U0W0N0G0R1W0N1H0R1W0N0F0H0U0W0S0M0N0K1H0N0U0e7p","0p0B3p0a100D0P01001113052C0607080O0L0G2K0V0W0N0K0H0U0W0N0H0K0F0S0W0M1G0N0W0S0H0K0H0O0S0e0j8p","6p0h0B161B06150C2E1807080L0I2K0H0V0R0G0K0G0U0W0N0G0K0F0S0W0N1H0N0W0S0H0K0H0O0e0m9p","7p4m0E0C0E1C16090L090F4K0N0U0N0H0K0G0U0V0M0G0K0F0S0V0N0K0H0N0W0S0H0M0A0S0kAp","Bp0m0P0B0C06030104090L2K1J0K0A0S0R0F0K0H0A0U0R0F1K0F0U0R0F0K0G0R0U0G2M0L0e0m9p","Bp0m0P000321080L0G0H1K3J0R0N0G0H0K0F0S0R0A0K0H0G0R0N0H0K0G0M0R0H0M0K0F0L0e0m9p","Bp0m0P210304080L0G1K3J0K1H1J1H0N0L0H1K0H0F0G0H0K0H0G0F0I0G0F0R0V0Z0e9p","Bp0m0E00050103080L0F0G0H9K3H5K0H2K0H0G0N0R1W0S0e9p","Cp0h060001070F0G0H0G0H3K0H4G1F3G0H5K0G0N0R1V0S0M0A0e0m8p","Cp0m0a0E0P1J0H0G1H1J0K0G0KBL0G0J0K0J1K0R0V0W0U0N0H0F0S0W0j8p","Dp1m0Z1R0H0G2H0K0G0LB8090N0J0F1K0M2S0G0H0K0R0W0U0e8p","Dp0e0O0S1W0S3K0H0L090491020407090S0F1K1F0H0L0H0S0W0S0F0R1m0k5p","Cp0e0O0A0M1R0U0N0H0K0G0J09040265030200160B0P0Y0S0F0H2K0H0S0W0S0K0F0R0c0S0Y0k4p","Bp0i0Y0R0N1G0F0R0S0G0M0A0Y0e1600121002033B2C0a0Z0R0M1J0N1U0R0G0F0M1V1A0X0h3p","Ap0e090R0W0U0N0G0I0G0N1F0U0e0a0E0C6B1E0C0E2P0i0j0c0R1H1N0K0F0I0F1U0N0M0L080E0h2p","9p0e0N0H0G0F1U0M0G0I1G0U0e0a0B9C1P0h2m1Z0i0e1S0H0A0F0I0F0O0U0M1F0L07060i2p","8p0e0V0U0F0H0F0N0V0S1G0M0S0Z0e0i0j0i1j1i0j3i1m0e0U3Y0Z1e0Y2R0F0A0N0O0A1G0904050h2p","7p0e0O0R0V0S0M0I0F0M0N0K0H0S0e0m0e0c3e0c0e1m2p0m0e0U0Z2Y0Z1Y0e1m0j0Z4Y0O0F0701000E0i1p","6p0e0O0A0G0N0V0R0F0I1F0I0Z0c0k0p0k0Z0U1Y0U0Y0S0c0m3p0l0e0Y0Z2Y0Z0U0e0m1p4m0e0F0804110B0i1p","5p0e0F0G1K0F0R0M0F0K0L1c1m2p0k0Z0Y0Z0Y0Z0Y0c0m4p0m0e0U0Z1Y0Z0U0e0m6p0k0a040301030B0j1p","1p2j0i08090K0G0H0K0G0O0N0Z0e1m5p0k0Z3Y0Z0e0m3p0m0e0U0Z0Y0Z0Y0Z0j8p0m0C000503060P0k0p","0p0h13011304080L0I0F0K0Z0e0k0m8p0m2Z0W0U0b0m2p0m0i0c2Y0Z0U0c0m8p0m0P000105030C0m0p","0k0C050B3104080A0R0e0j0m9p0m0h4P0a0m0p0m1h0P0D0Z0W0Z0Y0Z0jAp0h0C210C0m0p","0k0E0C0B110503060Q0e0jBp0m0a4C0B0a0m0i0a0C0B1C1P0X0Y0iBp0m0E000C060C0m0p","0p0i0E000301020B0E0i0mBp0m0a0C2E0D0C0E0j0m0P0C1E3C0D0iDp0h0B2E0j0p","1p0i2E0D0h0mDp0m0E0C1E1C0E0i0p0m2E4C0hFp0h1E0h1p","2p3mGp0k1P2E0h2p0i1P1E0C0a0mHp1m2p","Op4m4p4m0kNp"]},walk2:{w:67,h:51,rows:["7p0k1m8p0k1m0kgp","7p0e0U0e0k7p0c1Q0egp","6p0k0e0U0V0e0m5p0c090d0T090jfp","6p0i0d0T0Y0V0e0k2p0m0c090d0a0P080jfp","6p0j1d0Y1W0e2p0e090d0h1a080jfp","6p0k1d0c0Y170e0j0e0F0T0h2a080jfp","6p0i0d1T0704071S0L0K0T0d2a080jfp","6p0i0T0814090S0W0N0G0H0J0T2a080jfp","5p0m0c0G0704080R0U0S0M1K0M0J090P0a080jap1m2p","4p0k0e0L0803070N0S0R2A0K0G0I0J090T090iZp0k1e0k1p","4p0i0J0O04070M090Z2e0X0A0M0G0I2J0R0jXp0k0c1V0c0m0p","4p0m0e0801070L0X0i2h0i0X0A0M0H0K0M0K0A0Y0kVp0m0Z0V2W0m0p","3p0h0a0m0703070S0h0C1E0a0h0j0X0H3K0N0A0c0mUp0m4W0m0p","3p0h060m0600040j0a002E0a0h0j0O0A1G0A0J0A0Y0kUp0m0Y2V0Y0m0p","3p0h0D0m0600060m0a052E0a0h0m0Y6S0e0mTp0m0O2K0R0m0p","3p2m0600060m0a3E0a0h0m0Y1S0U2W0V0eUp0m0O0A0M0H0O0m0p","3p0m0j0h0302061h3E0a0h0i0O0A0F0K2R0S0e0mTp0m1R0G0A0R0m0p","2p0i0e0i0B1600061h0E1a0h0i0O0F0M1F2A0L1j0iTp0e0W1U0W0e0m","2p0j083a06020B0h2j0i0R0L1N1U2S0U0e0Z0F0i4j1m0kKp0m0V1W0U0Y0m","0B060D0P040B0d0h0P15000B2P670U2W0Z0O1F0U0V0R0A0R2W1e0jHp0j0M0K0I0A0X0m","3p03020b0a02110540072807080O0N0L0U0Y0A1M0V1W0N0R2W0J0A0c2e1mCp0m0F0H0M0A0X0m","2p06100h0a000511450407082N0G0M0S1O0F0H0F0S0W0V0N0G0S1W0R0F0S2V0Z0c0eBp0m0S0G0M0A0R0m","1p024a0D000371340D0X0S0F2H0G0N1W0N0H0N0V0W0N0H0N0V1W0L0A0N0e0m8p0j0Z0W0U0N0A0c0k","0p062p0h060B0i0j0C030531050605060E0C0P0Q0F0H0K2H0G0U0W0K0H0G0U0W0N0H0K0U1W0N0M0R0V0Y0e6p0i0Q0K0V1W0S0m0p","063p0k0P001B20010305060C0E0C060B070N0H0F0G0H2K0H0U0R0F0G0F0U0W0N0M0N0G0S0W0N0K0H0S0W0R0e2p0k0i0j0S0J0M0N0S0W0Z0m0p","5p0m0a3D0C05060C0E1C0B020103070K0F0G0H2K0G0U0N0F0H0A0U0W0N0G0M0G0S0W0N1H0S0W0N0Q2e0c0A0U0W0R1K0H0Y0j1p","6p4m0j0P0E0D1B210501070L0F1G0H0K0J0H0R0K2G0U0W0N2G0U0W0N1H0S0W0R4A0N0R1W0N0J0S0e2p","Cp0h0B0600034104080K0F0H1K0J1K1H1G0U0R1G0H0F0S0R0G0K0H0S0V0N0G0M1A0H0A0L1W0L0Y0e3p","Cp0h0015410301070L0F2K6H0N0K1G0K0F0S0R0H0K0F1S0A0K0A0Q2R0S0Z0W0Z0e4p","Cp0h00055113080L0G4K7H0G1H1N0H0K0F1S0H0M0A1e2Z0e0k0m5p","Cp0h0P05510301070L0G0J2K0M0K1G4H1G0K1H3K0N0H0G0R0j4m7p","Dp0h06154104080L0H0J2K1A0I0F3H2G4K0F0A0G0R0S0V0jCp","Dp0k0a0105210301070N0H3K0A1c0A0M0G0H0K1H4K0H0G0R1S1W0V0jCp","Dp1m0C01051113070L0A1F0H0M0A1e0A0N0L0K0F0K0H0F0H0K0H0A0R0S0W0U3S0jCp","Bp1m1e0i0E001115070U2S0N0F090e0b27080L0H0G0R0K0H0G0R0V0S0R2H0N0U0jCp","Ap0k0e0c0U0S0c0i0E0B0601040X4W0O090e0a00110407090V0U2G0N0R1H1K0S1W0jCp","9p0k0c0U0Y1Z0U0c0i0E0B0E0i0S3R0S0O090e0h06050311040P0Y0R0F1H0G1H0K0U2W0Z0kBp","8p0k0Z0U1Z1Y0Z0U0c0i0E0P0m0O1A0F0G0F090Y0b0E1C06050B0C0D0Z0S0M2G1R0U0W0V0R0N0S0jBp","7p0m0P080Z4Y0Z0Y0Z0i0m0j2S0N0H0N090c0h0B1E4C0P0e0S0M1G1S0U0N0G0H0R0W0Y0e0k9p","7p0m0E0C0X0Z0Y0Z0Y1U0S0c0j0m0Z2W0V0N0M0F0e0h0B4C0h0i0j0m0e0S0O0M0G1F0M0G0N0V0W0S0L0Z0k8p","6p0m0a0D0C0D0X0Z0U0c1j0i0k0p0m0Y0N2R0N0A0Z1m5i2e0c0i0e0L0A0N2M0N1U0R0O0I0R0m8p","6p0m0P0C0E1C0P0c0k4p0m0Z0R0I0F0G0H0J0e0m1p1m0e0c0e0Z0U0Y0U0Y0j0e0X0A1G0N1V0M0F0M0I0S0m8p","6p0m0a1C0E0C0a0m4p0m0c1W0U0N0M0H0Z0m3p0m0Z0S0U0Y0Z0Y1Z0e0m0k0e0S1R0L1M0I0F0O0U0m8p","6p0m0P0C1E0B0a0m4p0c0N0R0N1S0A0R0m3p0m0b0Z4Y0e4p2j0c2N0K0U0e9p","7p0h0C2E0h2p1m0h270N0L0F0J0e3p0h0a0E0P3Y0i7p0m0b37080j9p","8p0h1E0a2p0l1P0B00010307080S0e0m2p0h0E1C1D0X0Y0j7p0m0a0B21000a0k9p","9p1j0l1p0m0P20131104070e2p0m0P4E0C0i0m6p0a0D0600050305000aAp","Ep0m0D36030503050P3p0m2E0B0C0B0a0k6p0h060005060105110hAp","Ep0m0D0B050B0610060a0m3p0m5h0k7p0a062B0002050a0mAp","Fp0i0P0B0D0C060B0a0m6p0m0p0m0p0m8p0a0E0C0D0C160a0mBp","Gp6mMp6mCp"]},walk3:{w:67,h:51,rows:["7p0k0m0l9p2mgp","7p0e0Y0e8p0m0c0Q0X0iZp0k2j1p","6p0m0e0U0Y0e6p0m0c090T0Q0O0kWp0l0j0c0A0M090e0p","6p0i0d0T0Y0U0e0l3p0k0c090d0a0T0Q0mWp0j0A0N0M0F0A0Q0m","6p0i1d1Y0W0j2p0m0e080d0h1a0Q0mVp0m0Y1W0V0O0A0Q0m","6p0i1d0c0W0T080e0i0j0e090d0h2a0Q0mUp0k0e0H1S1W0U0X0m","6p0i1d0X0803070F0U0S0N0O0d3a0Q0mUp0m0O0J0H0G0R0V0Z0k0p","6p0i0T0S0804070N0W0V0N1H0F0T2a0Q0mUp0m0Q0A0H0K0J0S0e1p","5p0m0e0S0Q0704080R0W0R0M0K1H0A0T1P0Q0mUp0j0S1R0K0U0e2p","5p0e0R0U0703080N0U0R1A0H2G0J0Q0T0Q0mTp0m0Z2W0S0e0m2p","4p0i090S0Q04070M0A0c0e1c0M0A0H1K1J0N0jTp0m0Z1U1V0e0m2p","4p0m0c0L0803080J0Z0j1i0j0e0F0H3K0H0U0eSp0m0X0A1M0S0e0m2p","3p0h0a0m0b0405080Y0h2E0a0h0e090H3K0A0c0mRp0m0X0A1M0L0e0m2p","3p0a060m0h100P0m0E002E0a0h0e0A1F1G0A0Z0mRp0m0X0J0M0A0J0e0m2p","3p0h0D0m0h100P0m0D022E0a0h0j0N5R0e0mQp0m0Z0V0S0O0N0e0m2p","3p1j0m0i100P0m4E0a0h0j0S1U0V2W0e0mQp0m0Z0V1W0V0e0m2p","3p0m0j0m0h100E0m0a3E0a0h0i0A0H0A0N2S0e0mQp0m0X0N2R0e0m2p","2p0i0c0j0h00220P0i0a1E0a0h0e0F0H2F1A0K0e0mQp0m0X0A0I0F0J0e0m2p","2p0j0N0h1P0a0P100P3i0e0N1L0R0U3S0e0mQp0e0O0M0I0M0O0e0m2p","1p0D0a07041a0h0P0005000P0h1a57082W0c0i0j0m7p0k0e1j0i1e0j0i0k5p0j0W0V0U0M0A0c0m3p","0p160E0B00040h0P0011053003571R0S0Y0A0Z0e0k2m0j2e0Z0A1V0S0L0A0R0U0c0e0i1p0m0j0X0N0S0W0U0R0c0m3p","3p03100i0B0205113504170N0R1N0J0F1R0M0N0S0Z0e0c0e0Y1V0L0A0N0U1W0U0M0N0U0W0S0Q0e0m0e0X0A0M0F0S1W0e4p","1p06020a062a108104370X0R0F0K0J0M0S0V0L0A0N1W0S0G0J0N1W0S0G0F0S1W0J0G0Z1A0M0K0G0R0U0e0k4p","1p0B1p0h0a060a0i0h05511502060C0B0P0Q0H0K0H0K0A0S0W0R0G0M0U0W0S0G1K0U0W0S0H0K0R0W0V0N0K0A0K0M0K0G0R0V0e0m5p","0p0B3p0a100P0E10021103062C0608090O0L0G1H0K0G0S0W0R0F0G0R0W0S0F0K0G0N0W0S0G0N0F0U0W0N1M1J0A0R0U0e0k6p","6p0h0B151B06151C1E0617090K0F2H0K0A1S0F0G0F0R0W0S0G0K0G0R0W0S0G0K0G0U0W0N0K0M0K0G0S0Y0i0m7p","7p5m0P0C1E0B050107191G2H0G0M0U0R0F0M0F0R0W0R0G0M0F0R0W0R0G0K0G1U0G0H0M0H0O0j0m9p","Cp0m0a1B150304070L0F0G0H0G0H0K0F0R0U0F0M0G0F0R0U0F0M0K0F0R0U0F1H0G0U0N0F1K0G0Y0mAp","Cp0m0E0005010501070N0F0H1G1H0K0H1N1H0K0G0R0U0H1K0H0N0R1G0H0G0N0M0G0K0H0K0Z0mAp","Cp0m0E00051304080L0F0G1H0G0H1K0H0G0H2K1N3K1H0K2H0F0G1F0R1W0e0m9p","Cp0m0D001503080L0F4G0H0K3H1K0H0K0HAK0F0N0S0W0V0U0Z0m9p","Dp0h0C10070F3G0F0G2H0G0F0I0F7G4K0H0G0H0R0W0V0R1G0Y0k9p","Dp0m0a0E0P0H0J0I1H4G0JBL1G1K0H0F0R0S0W0U0N0F0G0S0W0c0m8p","Ep0m0j0Z1S0R0H0J2H0G0J0FB80N0L0A1G0A0R0S0R0A0G0N0S0W0U0Z1j0k6p","Ep0i0S0V1W0V0L0H1K0M0L0M07A10307080U0O0F0G0F0A0F0H0K0U0W0S0F0G0U0V0Z0k5p","Dp0e0O0A0R0S0V0W0R0F0K1H0I070065010200051B0C0X0U0O0F2G0F0S0W0S0K0F0N1V0N0Z0k4p","Bp0k0c0Y0U0O0H0J0N0S0U0F0H0G0Y0e0C0B0112100300062B2C0E0c0Y0N0M0I0G1U0R0N0K0N1V0N0F0A0P0l3p","Ap0k0c0A0N0U0R1K0J0L0N0G0O0U0j0h1E0C5B3C1a0P0h0j0e0Y0N1F1N0G0N0H1U0M0F0I0G0D0E0m2p","9p0m0e0S0N0I090S0R0G1K0G0O0S0e0a3C1E0C1E0C0E2a0j1m0e0U0e0j0c0S0O0A0F0M0H0R0U0M1G0F0L070E0m2p","8p0m0c0V0W0N1G0M0S0N1G0K0e0j0c0i8j0i0j1m0j3Y0Z0Y0e0j0c2S0O0F0O0I2F0L08040C0m2p","7p0k0X1N0U0S0G2M0O0L0K0c0k0p0j0Z5c0j0m3p0m0Z0Y2Z0Y0Z0U0Z0j0m0k0c3Z1Y0R0813060P0i1p","6p0j0X0A0M0F0N0U0G0M1G0L0Z0e0m1p0k0e0S0Y0U3Y0m4p0k0Z0Y0Z2Y0Z0Y0k1p5m0e0R040103060B0i1p","1p3m0j0R0A0M1G0M0R0F0O0N0Z0e0j0m3p0k0e0Y0Z0Y1Z0Y0m5p0j4Y0Z0Y0j7p0k0a05030501060h1p","0p0m0a2P0D070N1I0M0F0M0R0Z0j0k7p0k0e4Y0c0k4p0m3Y0Z0Y0e0k8p0m0D000501060C0i0p","0k0a013005070M0F0A0R0Z0m0kAp0m0e0V2Z0X0m2p1m0b0Z2Y0Z0U0k9p0m0a2100060i0p","0m0C060C062503080R0Y0e0mCp0h4P0D0j1p0h1a0C0X2Z0U0e0kAp0h0D00260i0p","0k0P0C062100020a0j0mDp0h0E5C0j0m0h0E0B1C0D0P0a0Y0c0mBp0m0a001C0B0i0p","0p0m0a0E11020D0P0hEp0h1C1E0C0D0C0h0m0h0C0E0P0E3C0b0mDp0k0D0C0E0h0k0p","1p0m0h2a0j0mFp0h0B1E2C0h0p0m0h0C1E3C0a0kFp0k1j0l1p","2p3mHp0m0a3E0a2p0m0a0P2E0P0j0kMp","Pp0k3m0l3p0k4mOp"]},walk4:{w:67,h:53,rows:["xp4m1p","vp0m0i3Q0c0m0p","7p1mAp2mVp0k0j0R0I0K2H0N0Z0m","6p0m1c0k8p0k1X0c0mTp0j0Y1V0R0M0N1K0R0Z0m","6p0m0Z0U0c0k6p0k0X0Q0T0A0eSp0i0Q0L0U1W0R0G0O0S0Y0Z0m","5p0m0h0d0Z0U0c0m4p0k0X0Q0d0a080c0mQp0e0Q0J0M0K0S0W0U0R0S1Y0c0m","5p0m1d0T0Y0U0c0m2p0m0X0Q0d1a0T0c0mPp0m0c0A0M0G0K0F0R0Z3c0k0p","5p0m2d0Z0Y0T0b1j0m0Z090d2a0P0c0mPp0k0c2R0N0A0Z0k3m1p","5p0m2d0Z0800070N0V0U0N0T0d2a0T0c0mPp0e0V2W0S0Z0k6p","5p0m0d0T0N0700070R0W0S1K0I0Q2a0T0c0mPp0e0N1S0W0V0e0m6p","5p0m0X0U0803070K0U0W0O0M0K1J0I0T0a0T0c0mPp0e0A0M0I0N0Z0k7p","4p0m0c0S0R14090R0U0L1A0K1H0J0I0a0T0c0mPp0e0A1M0J0e0m7p","3p0m0c0A0U0804080F0O0Z0Y0Z0Y0A0M1G0J0N0A0c0mPp0e0L0R0N0J0e0m7p","3p0m0e0O0L140M0A0e2m0j0X0A0M1H0K0H0N0e0kOp0e0U0W0V0R0e0m7p","3p0a1j0814090c0a0E2a0i0X0A0M1H0K0H0R0jOp0e1V0S0V0e0m7p","2p0m0B0P0m0P00030b0h00061E0C0E0i0Z0A0H0G1H0G0jOp0e0L0N0A0N0e0m7p","2p0m0D0C0m0P101h000B0E1C0B0E0b0N1R2N0Z0kNp0e0A1N0K0e0m7p","2p0m0a0E0m0P101h0E0B1C2E0X0V0U0V3W0jNp0c1R0H0K0e0m7p","2p0m1a0m0P02001h5E0a0X0L0M0K0S1U0Y0jMp0k0Z0W0V1S0e0m7p","2p0i0h0i0P10020B1h2E0a0h0b090M3F0A0S0mMp0m0e0V2W0e0m7p","1p0m0X0c0h0D1P0B000B3h0i0e0L0N0L0R0S2R0U0mAp0k7j0m1p0e0O1N0U0V0e0m7p","1p0h0X070D0h0a0d0B03000B2h0b580X1W0Z0j0i0k4p0k0e1i0Z0S0W0V0K0A0L0W0V0e0k0m0X0A2J0Z0k8p","0B160E01020a0h0D02051130041724080S0R1Y090c3e0j0e0V0L1A0R1W0S1N0V0W0U0Z0c0A0N1K0S0c0m8p","2p0a100E0h000621350708090R0N0R0L0A0M0U0O0F0L0S0V0U0R0L0S0W0V0N0K0F0S1W0N0K0R1W0S0A0N0J0H0S0Z0e9p","1p020B0D0C1h0D1071470P0Z0O0F1G0N1W0K0A0S1W0N0J0A0R1W0N1K0V0W0U0M0K0M0R0Y0eAp","0p0B020p0h1a0D0h0a0D0005310210031B0C0b0R3G0H0V0W0N0J0R1W0N0H0J0R0V0W0N0H0K0U0W0U0G0H0O0Z0jBp","063p0i02000D0h0D00052102061C1B180S0G0M0H1G0K0V0W0N0K0H0U0W0N0H0K0F0U0W0N1H0K0W0U0G0M0K0c0mBp","5p0h0D2001030102061C0E0C0604070L0F0H3G0H0V0R1K0H0U0W0N0H0K0G0S0W0R1H0N0W0U0H0M0A0X0mBp","6p0k2j1i0E1C0E0C06050007080F2G1H0G0R0U0K0H0K0G0U0V0K0H0K0F0S0U0M1H0K0V0S0H0K0H0R0jBp","Cp0j0E0C0605010305070L0F1G0H1K0G0U0R0F0H0K0G0U0R0F1K0F0U0R0F0K0G0N0U2K0M0J0Z0mAp","Cp0m0C00110501070N0G0K1H2K0H1N1H0K0G0U0R0F0I1G0R0N1H0G0M0R1K0G0I0R0c0mAp","Cp0m0C0005010304080N0G5K1H0J3K1N3G2H3G0K0H0M0U0W0Y0eAp","Cp0m0B001501070L0IDK2H1G0I0K0H2G2H0N0U0W0V0S0c0m9p","Dp0h0B1007090K0H5K5G0I3G0F1G1H0G0K0H0F0G0R0W0V0N0F0H0Z0k9p","Dp0m1E0P0F0K0H2K2J0HBL0K0F0H0K0G0H0K0R0S0V0S0N0F0N0U0V0e0m8p","Ep0a0m0e0S0R0N0H1K0J0K0G0LC80N0H0F0H0G0K1S0R0F0G0O0U0W0S0c0m8p","Fp0e0U1W0U0N0K1J0F0N0804A104070Q0S0I1G3F0O0V0W0R1F0j0m0j6p","Ep0e0F0N0U0S0V0R0G0J0G0L08040365030200160B0P0X0S1F1H0F0M0V0W0R1F0N0c0Y0R0j5p","Dp0e0R0G0K0H0F0N0S1M090Y0b060B004200062B2C0P0c0S0M0H0G0R0V0S0R0I0F0O0V0U0H0A080h4p","Cp0e0R0V0U0N1H0F0R0N0A0S0e0a1E6B2C0E2a0i0j0e0S0M0A0N0R0M0F0G0F0V0S1M0L080C0h3p","Bp0j0R0A0R0S0U0K1H0F0A0R0i0aAC0P0a0h2m0Z0Y1e0R0S0I0A0F0M0F0R0U1H0G0L08050h0m2p","Ap0e0W0R0H0K0A0R0S0J0H0F0O0c0e0i6j3i1m0e0U4Y1e1Y0S0R1F0O0H0G0K0J0L07000a0m2p","9p0j0O0U0V0N0H1K0N0K0F0N0e0m0c0Z4c0e1m3p0j0U2Z0Y0Z1Y0e1m0j2Z2Y0R0L080503060h2p","8p0i0O0H0M1U0G1K0M0J0U0e0m0p0k0Z0S0Y0U1Y0S0c0m4p0e0Y1Z1Y0Z0Y0c0m1p4m0e0O08040105060h2p","7p0j0O0H0M0F0M0S1H0K0S0Z0j0m2p0k0Z0Y0Z0Y0Z0Y0c0m4p0m0e0U0Z1Y0Z0U0c0m7p0a0B1501060h2p","3p2j0i080A0M2I0F0O0N0Z0e0m5p0k0Z3Y0Z0e0m4p0e0S0Z2Y0Z0e8p0m0a0511050E0h1p","2p0i0B030513071K1F0R0S0c0j0m7p0m2Y0Z0U0b0m2p0m0i0c2Y0Z0Y0Z0m8p0m0a001501060h1p","1p0h0B060531070F1S0c0j0k8p0m0a5P0m0p0m0h0a0P0D0X0W2Y0eAp0h0E21060h1p","0p0m0P050B0511030103080Z0j0k9p0m0a4C0B0P0m0l0a0C0B1C1P0X0Y0eBp0m0a000B160h1p","1p0P0B050023050C0a0mAp0l0a0B1E0C0D0C0E0i0m0a0C3E1C0D0iDp0i0D0C0E0C0h1p","2p0i5E0j0mBp0m0E0C0E2C0E0i0p0m2E2C0E0C0hFp0i1E0h2p","3p5mEp0i0E0P2E0h2p0i0E0P2E0a0mHp1m0l2p","Pp4m4p4m0lOp"]},crouch:{w:61,h:52,rows:["jp3m0k9p","ip0m0e2X0c1m7p","hp0e0R0O0A0J0A0R0Z0Y0e6p","gp0j0G0J0K0N0K0N0U0V0L0O0i5p","gp0j0R0O0M0K0M0U0V0O0I0H0F0e4p","gp0k0c0R0L0N0R0V0S0M0G0M0H0O0e3p","hp0k4e0c0S0O0G0M0S0Y0j2p","ip5m0Z2U2W0j1p","op0m0Z0V0W0V0S0R0Z0k0p","7p1mBp1mRp0k0Z1R0H0M0A0j0p","6p0k0Z0c0m9p0e1X0eRp0j0O0H0N0M0G0c0k","6p0j0S0U0c0k7p0e0O1T0A0jQp0k0Z0N0F0R0K090j","5p0k0d0T0Y0U0c0k5p0e090T0a0T080jRp0m0U0R0W0U0O0m","5p0m1d0Z0W0S0j0m3p0e090T0d0a0P080jRp0m3W0Y0m","5p0k1d0T0Y0V0c0h0i2j0M0T0h2a080jRp0m1S0N0K0U0m","5p0k1d0T0U0S0700080S0V0S0L0b0d2a080jRp0m0N0J0K0G0O0j","5p0k0b0Q0U0M0704080S0W0R0G0M0I0Q0a1P080jRp0m0M0A1G0M0j","5p0i090S0U0803070L0U0W0N1M1J090T0P080jRp0m1S0O0F0R0m","4p0e090O0U0M140J0R0U2A0M0H0G0J0Q0T080jAp0k8j6p0m1W0U0S0Z0m","3p0m0e0c0F0U0704080F0O0e1c0Z0A0M1K0J0L0A0e7p0k1i0X090F0S0W1V0L0A0O0i5p0m0Z2W0Z0m","2p0m0i1j0c0J140M090e2m0j0c0A0N0K0H0K0H0S0j4p0k0e0c0R0A0F0M0I0N0V1W0R0M0H0O0i0k2p0m0X0F0R1W0Z0m","2p0m0C0E0a0j0b14090c0a0E0a0E0a0j0c0A0M2K0A0Z0m1p0m0e0Z1V0W0S0F0G0H0G0R0V0W0S0G0K0G0R0W0j1p0m090A090O0W0e0k","2p0i000C0E0h0P00030b0h00062E0a0j0c0A2G0A0Z0m0p0m0e0S0N0V1W0V0R0H1K0H0V0W0V1K0G0S0W0Y0j0m0c0M0G0F0R0Z0m0p","2p0i060B0C0a0E101h05062C0E0i0e0N4R0e0m0e0S0N0G0R2W0S0G2K0U0W0V0N0K0G0S0W0S0Q0X0F0G0M0F0U0Z0k0p","2p0m0a1C0a0E101h0E1C2E0h0e0S1U1W0V0e0j0V0W0R0H0K0N0U0W0R0F3K1V1M0G0S0W0S0F0A0M0K0F0R0Y0e1p","2p0m0h1E0a0E100h0i3E1a0i0c0A1H2S0e0j0V0W0U0N0K0F0R0W0V0N0H1K0H1V1M0G0U0W0U0F0M0G0F0R0Y0e0m1p","1p0m0X0h1a0E12131h2E0a0h0c0A0M4F0e0j0U1W0N0H0G0R1W0R0G0K1H0U0R0G0M0F0U0W0N0H0J0M0U0Y0e0k2p","1p0m0U090E0P0a0P0a0B00030h2i0j0e0L0R0L2S1R1e0L1W0R2K0S0W0R0F0M0H0K0S0K0H0G0F0S0U0H0K0H0N0Y0e0m3p","0p020a17000B0d0a0d0D0203053a570X0W1Z0S0A0R1W0K0G0H0F0U0R0G1H0K0H1K0H0F0S0N0G0K0H0J0Z0m4p","0B060a070005000D0h0D0021300447080R1Z0O0K0F0U0W0M0G0H0G0U0R0G0M4K1H0R0N0G1H0J0Z0m4p","2p0h0005000B0i0005213504171L0N0L0R0Z0R0H0K0H0U0V0M0I1G1N0H0A6K0H2G0H0J0Z0m4p","1p020a0P00031a0P1041032124070X0R0G0K1H0U0N0H0K0G1H0A0O0Z0H6K0G1F0G0J0Z0m4p","0p061p0k0P0h0a060a0h0a02052133051C0P0O0H1K1H0S0N0H2K1M1e0F0M0G4F0G0H0G0F0A0Z0m4p","0B3p0k0a0B00030D0B00020302130B0C0D0B0708092K1H1J3K0H0A1e090K0H0N0S3R0F1A0O0R0Z0m4p","5p0l0m0P2B0C06150B0D0C0B1605070L0F0K2H1J3K0M1e090M1H0N2U1W2S0V0Z0i5p","7p4m0a0C0E1C0610030107090K4H2K0M0F0O0m0Q0H0M1K0J0A0G0F1R0U2W0Z0m5p","Bp0m0a0B0C05410301070L0G3H2K0A0R080j0Q0A0K0G0A0F1H1K0F0R2V0c0k5p","Bp0m0P0605510301070L0G0K0H1G0H0M0A0Z0X040j0R0A0H0R0U1S0R0F0G1H0K0N0c0k6p","Cp0h0E05510301080N0F1G0F0I0G0M090j0E000j0R0F0G0R1S1W3U0S0e0m7p","Cp0m0P0605410301070R3U0N0G0M090i0E000j0S0F0M0G0A0H0N0R0U0V1W0Z0k8p","Dp0m0E064105000E0X3W0U0G0M090j0P0B0m0R0G0M0H1K2F0N1S0e9p","Cp0k1e0a051312130i0Z0A0O2N0M0G0N0j0a0C0a0e2M1K0N0R0N0S1U0e9p","Bp0m0e0S0Z0j0a0B0C1B060C0i0Z0S0U0R0F0G0M0F0R0j0a0C0E0m0R0A0K0H0N3U0V0U0e9p","Ap0m0e2Y0Z0i0a0B1C0a0i0Z0S1W0V0N0G0M0I0R0j0a0B0h0m0j0c0A0M2H0G0H0J0L0e9p","4p5m0c0Z0Y2Z0c0i0h1i1e0R091R0U0V0N1F0L0j0m0h1e0m0j1N0L2H0K0J0L0e9p","3p0m0h0E4P0Y0e3j0m0j0Z0c0O0L0V0R0H0G0K0N0G0F0L0e0h0a0e0c0j0m0e0S0Q091L0G0K0M0R0e9p","2p0h1E5C0b0h060B060B0607090A0F0M0S0V0N1G0F0O0S0c0i0E0a0i0h1615030408090L0F0S0c0k9p","2p0h0C0P0E0P2E1a2003100107091G0H1G0H0G0L0Y0m0i0E0P0h0110050605011304090S0c0kAp","2p0j3E1C0E0i050B050B0C2501070L0F0G1F0O0Y0Z0j0a1E0i360B0E0B030102060D0i0mBp","3p0i2a1P0a0j0E0C010C06100300070Z0Y0Z0Y0e3m1j1m060C061B00010005060a0jDp","4p6m0j0E0B0E0B161C0h4m6p0m0a0E0D0E0D2B0a0m0kEp","Cp4m0j1m0lCp8mGp"]},jump:{w:66,h:59,rows:["Np0k1m0kbp","Lp0k0m0e1Z0ebp","Kp0k0e0Y1V0S0ebp","Jp1m4j0m4p3mSp","Hp1m2e0h0a2e0k1p1m3c0eRp","Gp0k1c0S0I0700070A0S0L0X1j1c490eQp","Fp0m0c0O0J090405080L1S0M0A0Q0O0Q0T0d0b1d090c0mPp","Ep0l0j0m0j0X0403080Y1Z0F0G0M1A0T0d0P1a0T090c0mPp","Dp0k0P061m0B03080c2m0e1H0M0I0F0T1P0T090Y0mQp","Dp0h0B0h0m0P01070c0a1E0a0h0e090F0I0G090T0P080X0mRp","1p3m7p0j0i0m0a100a0j06001E0a0h0e0F1I0J1T0I0jSp","0p0h0P0a0E0P0j4p0D0m0i0m0P0005000h0i1C1E0P0h0m1G0H0M0H0N0eTp","0m1E0a0C0E0C0h0i0h1p0a0B0P0h0D0B05000h0j0a1E1a0h0j0F0H1K0G0U0mTp","0m0a0P0a0P2C0D0b0j1m000P0h1a03010B1h1a1h0j0c1H2G0Y0mTp","0p0j0a0P0D1P0D0X08040E0D03021d0B0501000B0h3m0X0A0K1S0U0S0Y0mTp","1p0h2a0P070V0Q180a050P0i0B01050105000B0P081Y0L0N0R0N0R0S0V0W0mTp","2p1m0a1h0e0c0U0Z0j0a0m0i0P101105021047080L0A0N0Y0mTp","2p0h0a4h0j0Z0c0i000B1h0a062115010437090S0F0U0mTp","1p0h0P05300B0a0e1m0a02031P0615111304081L08091U0S0kTp","1p0h010C0B25100X0Z0X0e0j0D0630152103081J0A0R0Y0c0kTp","1p0h0E16051115080J090S0Z0j0m0h1P0E20050310080L0G0M0Y0mUp","2p0k0P0305011204080N0F1S0M0O0e1j0i1a0B00260B08090Y0Z0eUp","3p0l1h0a16080L0I0F0U0S0F0N0W0S090F0e0j1h0P1807040O1S0N0eTp","6p0m1h0X0L1F1S0F0N0W0V0F0G0U0S0Y0e0N1L09080L0G1H0N0eSp","9p0m0e0O0F0O0M0F0M0V0S0G0M1W1A0F0G0F0H0L0H2K0R0W0e0mQp","Ap0m0e0X090M0F0M0R0H1K0V0U0K0M2H0G0I3K0N0W0S0c0mPp","Bp0m0j0c092F0M0H0G0S0N0H0K2H2G0H1K0U0V0N0A0e0jOp","Dp0k0c0R0S0I0G1I0F3H0K0H3G0K0S0W0S0G0M0S0W1e0j1mJp","Ep0k0c0Y0S0M0I0M0I3G1H0G1H0I0M1S1K0G0U0W0A0L0Z1e0kIp","Fp0k0c0Z0U0N090F2G2F0H1K1I1H0K0G0R0W0S0M0S0W0S0L0X0iHp","Gp0m0i2e0R0A1F2L0F5K0N0U0W0S0G0F0R0W0S0F0A0X0cGp","Gp0k0a2h1e0R0S0807080L0G0H2K0H0R0V0S0H0K0F0R0U0N1M0A0L0eFp","Hp0m0E0B0C1h1a040004070N0L0H2K0H1G0K0G0N0V0U0F0M0G0M1V0e0i0jCp","Ip0i0E3C0B1311070M0K0G4K1G0S0W0R0F2G0V0U0R0U0c0j0mAp","Jp0i0E0C1E0B0503010501071K0G0K0H2G0M0U0S0G0K0G0N0U0W0R0A0R0U0Z0e0k9p","Kp0i0E0C1E060105010302070F0K0F4G0A0H0K0J0A0R0U0R0G0A0Q0e0Y0S0c0k8p","Lp0h0E0C0E0C05111302070M0L0F5G1H0K0H1F0N0J0Z0m0U0Z0U0Z0k7p","Mp0h0E0C0E061311030104080L0F4G0H1K0H0K0M0U1W1e0U1Z0c0k6p","Np0k0P0C0E0B06050001050103080L0F0G3H0A0H0N0U0V0U0V0S0e0j0S3Z0k5p","Op0l0P1C0E0B060500030103070N1G0H0G0N0R0S0V0U0R0G0M0A0Y0e0c2Z0U0Z0k4p","Pp0l0h0a1C0E1B06000200070H0F0G0F0N1U0R0H0K0F0N1S0e0m0c0U1Y0U0Z0k3p","Rp0m1h0E2C0B1C0B0P0S0F0G0H0G0H0J0K0H0R0V0W0R0c0m0e3Y0S0e0m2p","Tp0m2h0a3C0D0X0N0F0H1K0J0K0U0W0U0N0A0X1m0c3Y0Z0j2p","Yp2i0h1E0X0N0F0K1J0S0U0R0M1F0R0j0m0k0Z0Y1Z0W0e2p","Zp0m1e2m0e0L1M0J0N0K2F0R0V0e0p0m0c3Z0e0m1p","ap0k0e2Z0j0e0A0M0K1G1F0S0V1S0k0p0k4Y0j1p","bp0m0e0S0Y0Z0j0e0N0G0M0N0S0U0W0R0F0A0c0m0p0e1Y0Z0U0j1p","cp0m0e1U0Z0j0e0L0A0N0S1R1I0M0A0e1m0U1Y0U0j1p","dp0k1e1Y0j0e0Y0I0A1F2I0H090b0i0Z1Y0Z0e0k0p","gp0j0e0c0e0m0e0X1L0M1F0L09000h0m3Z0m0p","ip0k0Z0Y3e0F1K0907030h0m3Z0e0m","jp0j0Z0V0Z0i0h0e180701000D0h0e2Z0c0m","kp0e0P0X0P0C0h0a05010501060h0e0Z0c0Z0c0m","kp0m0h0C0E1C0h0a000501030D0j0e1Z0e0k","lp0m0P1E0B1h0005260h0m1j0m0p","mp0k0a0E0P0h0m0P010C0E050h0m3p","np0h0E0h1p0i0C050C0B0h4p","op0m3p0j0D060P5p","up1m0k5p"]},fall:{w:67,h:65,rows:["pp4m9p","np1m0e0Q0X1Y0e8p","mp0k0Y0R0O0A0J1L0R0k7p","lp0k0c0S0W0S0N0I1N0R0j7p","kp0k0X0A0M0U0W0U0O1M0L0j7p","jp0k0X0A0M0I0M0S1W1S0c0k7p","ip0k0c0A0N0I0M0F0O0W0Z1j0k8p","ip0j0S0W0S1I0O0U0e0mBp","hp0k0Z1W1V0S0U0e0mCp","hp0m0K0R0N0U1W0e0mDp","hp0i0F0A0F0R0V0c0mEp","gp0m0R0N0R0N0A0Y0mFp","gp0m2W0U0A0Y0mFp","gp0m2W0V0S0e0kFp","gp0m0W0U0O0N0S0kGp","gp0m0O0H0G0F0R0jGp","gp0m0O0H0M0F0R0jGp","gp0m0R0A1F0R0jGp","gp0m0Y0N1R0U0mGp","gp0m4W0jGp","gp0m0U0S0U0S0V0jGp","gp0m0O1J0F0R0jGp","fp0m0e0M0K0N0J0c0kGp","fp0j0O0H0N0K0R0jHp","Bp0i0e0jAp2e0k9p1k0X0J0N0L0H0R0jHp","Ap0m0e0S0Z0i8p0e090T080c0m6p0k0j0Z1V0N0I0K0M0N0eHp","Ap0l0d0Z0U0Z0k6p0e090T0a1Q0m4p1i0c0A0U0V0W0V0N0H0M0G0F0e0jFp","9p0m0e1d0Y0V0Z0m4p0e090T0h0a0P0X0m3p0k0Y1R0H1K0S0V0W0R0F1G090O0jEp","9p0m0i1d0Z0W0Y4m0i0Q0T0d1a0P0Q0m2p0j0Z2W0R0H0K0G0N0S0U0M1F0M0N0W0eDp","9p0m0e1d0c0Z0806070S1Z0S090d2a0P0Q0m1p0i0R0V3W0S0N1K0F0R0S0F1G0R0W0U0e1p2m7p","9p0m0i1T0R0804070F1U0K0A0O0T0a0P0a0P0X0m0p0j0U0H2N0R1W0S0N1K0H2G0N1W0S0U0k0e0Q0X0Q0e0m5p","Ap0e0Q0V09140K0S0W0R0G0M0H0J0Q0P0a0T0X0m0j0Y0V0U0R0A0G0A0R1W0N0H0K2H0F0S0W0V0N0S0Z0W0J1A0N0X0h4p","9p0i0X0S0R0703080M0U0S0K0H0M0G0I0J091T0X0m0Z2W0V0R0K1G0S0W0S0G0K1H0G0M0V0U0N0S0W0R0V0U0M0I0L070C0h0l2p","8p0i0X0A0V0904070F0O0Y2O0G0M1I0J0M090X0m0O1R0U0W1V0N0I0G0R0V1K1H0N1U0K0A1U0M0S0V0M0I0L07100P0m1p","7p1m0e0O0N07030O0A0X1j0m0j0Q0A0M1H0K0A0X0m0O0A0F0M0R1W0V0N0G0H0N1K0H0A0S0W0N0K0A1S0F0N0U1I0L070105010P0l0p","7p2m0i0O0405090Q0h2a0h0j0R0A1K0M0F0X0m0S0U0R0F0O1U0W0N0H0K0H1K0H0N0U0R1G0M0U0S0F0N0U0G0F0R070315030E0k","7p0a0D1m0a00050X0i0B051E0a0h0i0X0H1I0A0Q0j0Z1W0R0M0F0M0V0S0H3K0H0S0R1G0F0S0V1K0N0S0O0U0X0B0015020B0m","7p0a0D1m0a100h0i05062E0a0i0e090M0I0M0G0c0m0Z1W0R1G0R0U0H2K0H0J0H0J1K0N0S0R1M0J0R0c1m0h06000B0C0E0k","7p1i1m0a100a0i1C2E0a0i0e0S0V2U0Z0m0S1W0R0M0G0N0U4H1F1H0G0N0O0A0H0L0Q0c0m2p0h2E0h0p","7p3m0a100h0j4E0a0i0e0A1O0S0V0Z0m0M0R1W0N0G1N1K0H0F0G0N0R0N0K1I0K0R0c0e0k0m4p2m1p","6p0c1j0m0h06100D1h2E0a0h0i0Q0F0I0G0M0K0Z0m0O0H0S0W0N0G0K2H0M0N0G080X0c4e0j0mBp","5p0m0X090j0k2D0B000B0i3h0j0R0A1L1N0K0Z0j0O0K0M1N0J1K1G0M080703040b3m0i0U0mBp","5p0m0X080B0P0h0a0h0D02000B0i1j0i0Q0809081Q0U0W1Z0K1M0H0J0K0H0K0I0G07030105000E0i0Z1Y0Z0X0a0mAp","3p06020D0B0400060P0h0P06150015060554080U0Z0Y6K0I0K0804230E0i0Y0S0Y0Z0X0D0C0a0m9p","6p0i0005000B0i000105010521030418091F0M0R0Y0M5K0G0L0804131B0a0m2e0X2E0C0a0m8p","6p0a0B100E0h0B10413307180X0Z0O0K0M3K0G0L090401031B0P0h3m0e0C2E0P0m8p","5p060D0k0B0E0h0D0h0P0D023105011002060B0X0R0F1M2K0I0L09040100060C0a0i4p0l0a0B1E0a0m8p","4p0B2p0h0a03000D0h0a02052100061B060D0X0R0I3M0K0I0L090701030B0E0h7p0k3h9p","3p0B4p0a0h0B400302050B0C0E0C0E0a080F0I0K3M0L080401050B0E0jNp","9p0k0e4h0C0B1C1E0C0P0i0Z080R0N0G0M0G0I0A0904050C0B0a0mOp","7p0m0e0Z0S0c2e0m4E0C0a0j0Z2W0U0O0F0M0F0Y0a0B0D0C0a0kPp","4p2m0e0Y0U0Z0Y1U0Y0e0a0C2E0C0i0Y0R1S0V0W0V0R0M090j0h1C0a0mQp","2p1m0a0b0c1Y0Z0Y3Z0Y0e0a1C0E0h0c1V0N0A0O0R1N0I0R0j0h0C0h0kRp","1p0h1E0C0D0X2Z4Y1Z0e0h0E0h0Z0N0V0W0V0N3F0R0Y0j0m0jTp","0p0h0E1C1E0D0X1U0Y2c0Z0e2m0j0c0L0I1N1U0G0M0G0O0U0e0kVp","0k6E0X0e0c0e3m1p0m0e0U1V0N0F0G0N0S0H0G0L0S0e0mWp","0m1E0P1E1C0h2m3p0m0i0c0A0K0J0R0U0R0M0I0F0N0R0c0e0mXp","0k0h1E0C0B0a0h0l5p0m0h170M1K0G1N0G0S0R0e0j0kZp","0p0l0h0i1h0k5p0m0a0D060005070M0K1M0I0U0c0j0kbp","Bp0m0P1002050301070K0G0R0Z1mdp","Ap0m0P16010605010500071e0kfp","Ap0m0P1B060B15000B0h1mgp","Ap0m0a06000C01100B0hjp","Bp0m0a0E0a2E0hkp","Cp5mlp"]},land:{w:62,h:50,rows:["op0k0m0k7p","np0i0Q0O0c0k6p","mp0e0O0A0H0A0e0m5p","lp0m0O0A1M0A0e0m5p","7p1kBp1j0kMp0m0Q0A1F0A0e6p","6p0j0U0Z0j9p0e090Q0X0kLp0m0X0R1S0N0e6p","5p0l0i0Z0V0Y0i7p0e091T090eLp0m0Z0V1W0V0e6p","5p0k1d0Z0V0Z0j4p0m0e090d0a0P080eLp0m0Z0V1U0S0e0k5p","5p0m1d0Z0W0S0e4m0e090T0d0a0P080eLp0m0Z0R0I0F0M0A0c0m4p","5p0m2d0Z0V0X0a0b2e0J0T0h0a1P080eLp0m0e090M0I0M0F0R0e0k3p","5p0k1d0T0S0Q14080S0V1L0T0d0a1P080eNp0e0A0F0I0S0W0V0Z0k2p","5p0m0T0R0V0A14090S0W0R1K0H0I0T1P080eNp0k0X0J3W0S0i2p","5p0e0F0S0R0704070L0U0V0O0N1K0J0F0T0P080eOp0k0Z2S0U0N0O0e1p","4p0e090N0Y0H140H0R0U2A1K0G0H0F0T080ePp0k0Z0H0F2G0A0j0p","3p0m1e0F0S0704080H0R3e0F0J0K0I0H0J0A0c0mPp0k0Z0S0M0G0I0F0j0p","2p3m0c0A141F0e3m0e0F0G3I0N0e0kPp0m0W0U2V0e0p","2p0m0D0j1m0a0304080e0h0D2h0m0j0X0F0M0K0N0H0Y0m7p7m9p0m0e3W0Y0m","2p0m000i1m0P100a0m0D000C2a0m0e0A0M2G0O0j3p2m0k2e2c1e0k1m7p0m3R0S0m","2p0m0P2m0P100h0m0P0B0E2a0m0e0R0U2S0R0Z0m0p0m0j1Z0c0X0R0V0U0J1A0H0S0Z0e0Z0e1m4p0k0M0G0I0G0Q0m","2p4m0a100h0m0i2h1i0m0e0N0S0R0V1W0Z0m0j1Z0R2A0S1W0V1O0F0V0W0U0A0O0X0c0m3p0m0S0K0F0A0O0m","2p0j2m0i0D100a0m1i2m0i0m0c0A1F0N1R0Z0j0Z0V1W0S1M0H0U1W0N1H0R1W0O0M0A0S0Z0m1p0m0e0W1U1S0m","1p0m0X0e1m0P26000a0m0e0i0j0i0j0c0A0I4F1Z0K0R0U1W0N0H0G0U0W0V0N1K0G0V0W0M0N0M0S0W0j1p0j0U0S2W0e0k","1p0m0S084a0D100a3m0Z0J0N0L0S2U0S1Z0K090R1W0N0H0K0N0V0W0N2K1V1M0H0S0W0Y1m0O0G0F0O0W0V0k0p","0B060P070400042a0B0305003P57081W0Z0R0K0M0K0U0W0N0H0K0F0U0W0N2K0V0W0M0K0G0S0W0L1c0A0M0G0F0S0Z0k0p","1p0h0a0006000D0h0B001105300408071807080I0Y0Z0M0G0M0G0S0W0N0H0K0H0V0U0K1H0I0V0S0H0K0G0S0W0R2A0G0F0K0Z0j1p","2p0i0005000C0i0031350417090H0F0O0Y0Z0Q0I0H0K0G1S0G1K0H0U0N0G0K0G0H0R2K0F0S0W0N0H0O0Y0M0F0U0j2p","1p020P0a030B0h1a020541030103020304060B0X0R0I1G0K0G0S0R0A0K0H0G0U0N2G0I0G0H0K0H0R0W0S0G0A0X0m0R0Y0e3p","0p0B2p0h0i0D030a0i0a020521000316050C0D0P0R0G0M1G1K1N0H2G0N0I0F0Q1M2K0H0S0U1K0A0Q0m0e0i4p","064p0a0D0600060510030001060B0E0D0C04080M0K3G1K1H2G0I0F090c0e1M2K0H0N0R0H0M0H0Q1m5p","5p1m0a3E0B160B0E1C1605070L4G1K0H2G0I0F090c0e0O1H0G1H0K1H1M0H0Q0m6p","8p3m0h0C0E1C0B03010301070K0I7G0M1I0F0c0e0M1G0M1K0N1G2M0H0X0m6p","Bp0m0h0B0C0600210301070K2F1G0K0H1G0H0L0H0F0m0Q0A0M0F0S2W0R4F0Z0m6p","Bp0m0h0203410301070L1R0N0G0H1K0H0O0X190Q0j0Q0F0M0G0N0R0V1W0S3O0c0m6p","Ap0k0j0h0B0005310503040Z2W0R0H0K0M0A0Y0h03040i0X090M0G0H0G0F0N1V4W0m7p","9p0j0e0R0e0P06052103100a0c0U2V0R0K0M0A0Y0h100i0Y0A0M0F2G0F0I0G0S1W0V0Z0k7p","8p0e0Y0U0Z0Y0h0E0B151B0a0h0c0S0R1K0F0S0R0F0A0Z0h000B0j0Y0A0N2S3U0V0W0V0e0k8p","7p0e0U0Y0Z1Y0e0i0E2C0h0j0Z0R1V0N1G0I0M0G0U0j0E0C0E0j0Y0A0M2N4W0Y0Z0k9p","6p0e0Z4Y0U0c0i0P0E0h0e0Y0A1N0U0V0M1G0M0R0c0i0E0C0B0j0X0A0M2G0O0N0R0U0Z0i0mAp","5p0i1Y0Z3Y0Z0S0Z1m0c0S1U0N0K0N0U0V0F0O0S0c0h0C0E1h0i0e0O0H0M0I0G1F0M0R0Z0kBp","5p0i0P0Z2Y0Z0U0Y0e0j0m0c0A0M0R0U0S0G0K0G0O0F0S0c0m0i1h1e0Z0m0Z0A0M0G0N0U0S0U0W0V0e0mAp","4p0j0P0C0P3Y0e0j1m0c0A1M0G1N1F0I0Y0Z1m2p0m1S0Y0c0j0X0A0G0N4R0S0eAp","3p0k0a0C0E0C0P0X0c0k0l0p0m0P170F0L0G2A0Y0c1m4p0m0Z0Y0Z0S0Z0e0c3F1G0F0N0jAp","3p0i0C2E0C0a0m2p0a031107090N0O0R0c0j0m3p0i2h1X0S0c1e0m0S0L0N1I1M0L0eAp","3p0j1E0C1E0a0m1p0h0602051304080c0j0m4p0i0P0B2C0P0e0i2h0807080F0N0M0H0Z0kAp","3p0j4E0m1p0m0600051103010P0k5p0h0P2E0C0E0h0a0D200211170F0Z0kBp","3p0j1E0a1E0m1p0m06030503110E0i6p0h0E0a0E0C0E0h0D1035030501000P0kCp","3p0m0h0C0P0E0h2p0j0B06050B05000a0m6p0h0E0P0E0C0a0h000C030B0C0615100C0hDp","4p0l0i0j0i3p0k0E0B010C010B0h8p1m1j0m0h1B000B0520060E0iEp","Dp0m0a0E0a0E0h0mEp0h0P0D0P0E1D0E0i0mFp","Ep3m0lGp6mHp"]},sit:{w:49,h:62,rows:["4p0l2mEp2mLp","4p0e1X0jDp0k0X0Q0c0kKp","3p0k0b090A0X0iBp0k0X090d0T0c0mJp","3p0h0a0d0Q0A0Q0i9p0i0Q090d0a0T0X0mJp","3p0h0P0a0d0Q0A0S0k7p0k0X090d1a0T0X0mJp","3p0h2a0d0M0J0Z0k5m0k0Q090d0h1a0T0Z0mJp","3p0h2a0d1I0U0Z0c0C0P0X1Z0X0A0T0d2a0T0Z0mJp","3p0h2a0Q0F0S0W0I0700070A0S0R0A0M0O0d2a0T0Z0mJp","2p0m0e0P0T0Q1F0U0S0902070N0S0W0N1M0J0I0T0a0P0T0X0mJp","2p0m0e080Q0H0F0R0U0N0704080J1S3A0G0I0Q1T0X0mJp","3p0e090F190R0S0G140K0F0L4Y0F0M0H0Q080X0mJp","2p0i0X0e0m0j0i0O0L0814190R0j3m0c0A1M0A0X0mJp","2p0e0c3m0j0R0701040A0R0b3a0h0j0c0A1M0A0c0mIp","2p1m0a0D2m0i0405030X0i0E002E1a0i0c0G0M0F0U0mIp","2p1m0P062m0h0006000a0m0B003E0a0h0j091F0S0mIp","1p0k0j0m0b0a2m0h0005000P0m0E0C3E0a0h0j0S0U0S0U0e0kHp","1p0e0c0m0i3m0h0006000a0m5E0a0h0j1S0V0W0Z0mHp","1p0e0Q2j1m0j0P0005030D1h3E0a0h0i0c0A0F0N0V0Z0mHp","0p0j0O0J0R0j1m0i0D001203000B1h2a0h0j0Z0J1N0L0N0Z0mHp","0p0i0809080X0b0P0D022a0P05000B0h2m0j0X0809080Q0X0U0Z0mHp","1B3420062d0a030500063B3407040X0Z0mHp","0p0i0X0N09042501061d0411050130080J0A0R0S0Y0U0kIp","1p0m0c0701051106000h0a00064105010407080L0J0R0c0kIp","1p0B0C002503000B0h0a06007100140D0b0kJp","0p0B0p0D0a05100B1h0D0P1h0B0305110001051B010E0mKp","3p0m0h0a0B0D0a0P100P0a06000300011B0D0P0a08070aKp","6p0h0C151120062B1E0X0U0S0N180jJp","5p0i0P0C1E4B2E0C06070R0A0J0H0N0L0X0kIp","5p0h00160B3E0C3600070L0M0N0L0K0N0J0c0mHp","5p0h000102014523010504080L2K0N0K0Y0mHp","5p0h0005A10301070N2K0F0S0W0c0mGp","4p0i06C10301070N0I0K0G0R1W0Z0e4p0m0p0m0p0m6p","4p0i00C10301070N0M0H0N0V1W0N0Z0m2p0k3e0c0k5p","4p0i03C10301070N0G0R1W0S0R0K0O0e1p0k0c4A0Z0e4p","4p0j03C10301070N0G0N0R0N0K0H0N0A0Y0k0m0c0A1O2N0S0U0e3p","4p0j03D104080L1K1H1K0J0N0S0Z0m0Z0N1M0H0N0S0W0S0M0e2p","4p0i00B10504070N0M1K1H0K1H0U0W0V0i0e0S1L0N0S0W0S0N0J0O0j1p","4p0l0a0005810301070N0F3K0H0F0S0U0W0V0R0O0j2e0c0V0R0A0F0G0A0e1p","5p0i00059104080L0G2K1H0S1W0S0N0F0A0X2m0k0e0Y3S0R0m0p","5p0i05810504080N3K0F0S0R1N0L0A0F0M0F0R0e2p0m0j0Z3W0e0m","5p0j0C0605025100040N4K0A1U090O0Q0X0O0F0O0U0Z0m2p0m0e0Z0U1S0Y0m","5p0j0X0P0B0603021105010D082M0K0J0N0A1e0O0j1m0e0N0V0W0U0e0m2p0j0Y0S1F0X0m","5p0j0X0j0P0C1B010200060j0R0A1G0F0J0M0A0e0j0e0X1O0R1U0R0A0Z0k2p0k0Y0Z0O0A0X0m","5p0j0A0Y0i0E0C0E2B0E0j0Y3R0H0M0A0e0m0Q0A1L2J0K0H0L0e2p0k1Z0U0R0X0m","5p0m0Z0U0Z0i0E0C3E0j0Z3W0U0A0X0e0X0A0N0J0K0L2K0J0L0Z0k1p0m2Z0W0Z0m","5p0m0j1N0Z0i0E0C0E0C0E0j0U0N3R0A0e0i0A0N0H0K0J4K0J0N0j1p0m2Z0W0Z0m","4p0k0e0j090F090Z0m0E0C1E0j0R2A0H0G0J1e0A0M2K0H0R1U1W0V0j1p0m3Y0Z0m","4p0k0e0j0J1R0N0e0a1C0E0j0Y0N0R0N0H0K0J1e0A0M3K0M1N0V0W0V0j1p0j2Z0Y0Z0m","4p0k0c0j0Z1W0S0W0i0a0P0C0j0Z1W0U0N0H0J0e0i0A0N0K0H1F1A0F0G0M0L0j0m0k4Z0c0m","4p0m0U1e0S2U0Z0m0h0C0j0Y1S0U0R0K0Y0e0c0A0N0H0N3S0R0N0M0A0i0m5Z0e0m","4p0k0U1e091F0O0U0e0h0C0j0R0A1F1K0c0j0R0J1K0N2S1W1U0S0j0m0Z2Y1Z0m0p","5p2e0S0U0N0O0U0e0h0C0j0Y1U0R0K0J0c0j0Y0R0H0K0H2A0N0V2W0j0e3Z0Y0Z0m0p","5p0k1e0V0W0U0R0U0e0h0C0j0Z2V0R0J0c0j0Z0U2H0K0H0G0H0K0R1W0j0e2Z0Y0Z0j1p","6p0j0F1G1M0R0e0h0C0j0R0A0F0K0N0L0c0m0Y0Z0R0O0I0A0R0V1U1V1e0Y3Z0i2p","7p0I2L0G0F0e0h0B0m0U1L1G0U0c0i0c2Z0S0R0S0U0V1W0V0j0e0U2Z0j3p","4p1h0m370M0A0e0h0a0h17080N0J0Z0e0a0m0X070P0T0Z0Y0Q0U0W0V0Z0e0c0Y1Z0i4p","3p0h0E0h0a0321170b0j0a0602010307080Z0m0h0a0B000304070T1Z1Y1j0S0Y0e0k5p","2p0m0a0h0a00051305000C0h0P10030011040a0m0D000305030100040T0Z0U0e0j0S0e0j0m6p","2p0m0a0i0D06050B0C06000D0m010B05060C0603000E0i0006050B0C0605000B0X0Z0e0m0i0k8p","2p0m0a0i0D0B001B00010P0j060B00060B10060P0i060B000B06100B0E0h1mBp","3p0k0m0a0E0B0E0D0B0E1m1E0C1E1D0E1j1E0B0E1D0E0h1mDp","5p6m1p6m2p7mFp"]},lie:{w:66,h:34,rows:["6p1mFp0k1mbp","5p0j1X0kDp0m0e0Q0c0map","4p0m0h0T0A0X0kBp0k0X0Q0d090eap","4p0m0h0a0T0A0X0i9p0i0X090d0a080eap","4p0m0d0a0d0Q0A0Y0k0p0m3p0m0p0j0X090d0a0P0T0c0mZp","4p0m0d0P1d090R0c0e0c0b0P0a0c1e0Q090d0h0a0P0T090jZp","4p0m0d1a0d090M1S080400070A0U1A0Q0d0a0P0T0P0Q0jZp","4p0m0d1P0Q0I0N0U090702070N0V0U0F1M1T0P1T0Q0jZp","4p0m0d0T0Q0J0F0U0V0702070F0N0V0N0K0J0K0J0Q0T1P0Q0jZp","4p0m0b090N0M0R0W0R0704080N0S0W0N0L2K0L0K1T0O0m6p0kCjEp","4p0m0X0A0M0H0R0U0803070N0M0W0S0L4K2L0K0e0m1p0k2e0c0V0W0R2A0R1V0U1A0Q0i0kCp","3p0m0c1M1K0A0S0Q02070L0K0V0N0K0L7K0U1e0j0Z0S1A0R2W0R0H0K0J0R0W0V0L1K0A0c0e0iAp","3p0m0Z0A1H0J0H0N0803070L0I0R0L3J5K0N0U1V1W0R1N2W0R0G1K0J1V0L0J0K0G0S0V0U0i9p","3p0m0c0A1O0M0F0N0803070N0F0A0F3O0H0J3K0J0S0Y0R1W0V0N0H0S1W0R0H1K0N0V0R0J0K0J0A0U0W0S0Q0j8p","3p0m0c0i1m0j0O090401070J0O0R0j3m0c0O0N0J0H1K0R0Y0A0N1W0N0F0N0V0W0R0J1N0A0S0N0H0K1J0U0W0R0A0R0e7p","3p2m0D0j0m0j0Q1503082j0h0a0j1m0e0J0R1N0U0W0Z0M0N0U0W0N1H0S0W0R1J0A0e0Y0L0H0K0A0S0U0N0K0N0A0O0k6p","2p0m0e0m0i000h1m0j0305000h0m0B0C1a0h0i0m0i0L0U0S0U1W0Z0S0F0M0V0N0J0H0S0W0R0A0Q1e0Z2K0G1N0G1K0N0A0X0m5p","2p0m0c1j0P0j2m15000h0m0P2h1i0m0e0A0J0H0K1S0Z0S0A0M0V0R1J1S0J0M1e1A0H1G0H1G1H1G0A0X0m5p","2p0m0c0Q1j1m1X0501000P0m1j1m0j0m0e0F0K0H0G0F0G0S0Z0S0A0M0W0R1H1R0M0e0X0A0M0K0H0N9U0e0m4p","2p0m0e0A0S1m0c141605000X4m0e0L0N0L0N0R0U0V0W0Z0M1H0R0N0J0K0H0G0i0Z0A0M0K0J0K0N2R0N0R4W0e1m3p","2p0a0P07080P0B040a0h0a0d0D02074a670R0V0R0G1K0H1J1K0M0j0X0A0M1K0J0H0A0H1A0H2K0U1Z1X0e2p","1p0B020a0P0400130P0d0h0d0B11400157090Z0A3K0J2K0F0j0X0A0M0K0J0N0R7N0K0S0Y090A0Q0i1p","4p0e0425000D0i0B037504370P0Y0U4K0J1K0J0F0j0X0A1K0H0R1U7W0Z1e1A0Q0i0p","4p0D00030105000B0i00111521051100060C071Q0J0K0H0K3H1K0M0j0X0H2K0H0F0N2S3W1Z1j0R0O0A0Q0m","3p0B0p0h0D0003060h1a02030012000302000506030a0m0j0Y1U0V0R0A1H0J0H0K0L0Y0e0O0H0F190F290A2R1Z0c0j0Z0V0U0L0Q0m","2p0B0p2m0a0E0h0D060a0j0a060B360B0i0j0X070b0c0R0K0N0S0V0R0A0H0A0R0I090U1e0M0e9j1m0j0Z0A0R0W0R0Q0m","1p0B1C2E0i0m0a05100D0h6j1c0W09070Q0V0N0A1N0S0R0M090U0a0P0i2m0e0Z0c0Z0X1Z0c0e1c0Z0c0Z0S0K0J0U0V0Y0m","0p0h5C0P0Z0e0h0E0D0h0a3B06070R0A0S1V190S0V0N0G1F0S0A0R0e1i0D0a0e0Y0W1V0U0L1A0L0U0L2A0S0U0A0H0R0W0Z0m","0m4E0C0E0C0X0W0e0m0j0B0003200300070L0G0N0V0S1A0U0S0F0G0I090Y0e0P100E0j0U4W0S0M0N0K1V0N0M0G0N0U0N0G0O0Y0e0m","0m4E0C0E0C0X0U0Z0h050B06010635040L0M0G0S0R0H0J1N0H0F0M0R0e0h000B000E0j0V4W0S0H1K0V0U0H1K0N0V1S0Y0e0m0p","0p0h0E0C0E1C0B0a0i0e0j0h050E060B0C0521070L0F0G1K2J0H0R1Y0U0e0h060C000a0j0U4W0S0A0K0S0W0U0G1K3Y0e0m1p","1p1i0j2i0l2p0h0C0B020C0600061C0P0Y0U0Y1U3Y1Z0e0j0m0h0C0D0B0E0a0e5Z1Y2Z2Y1Z1j0k2p","Cp0m0a0C0P0B060aDm0k2p0iKm5p","Dp0l4mjp"]},swipe:{w:67,h:63,rows:["Hp2mjp","Hp0e0Q0X0kEp1mRp","Gp0k0d0T0A0X0kCp0e1X0iQp","Gp0i0P0d0T0A0X0jAp0e090b0d0X0mPp","Gp0h0P0a0d0T0A0X0j8p0e090d0h0a0Q0mPp","Gp0h2a0d0I0N0e7m0c0Q0d0h1a0X0mPp","Gp0h0P1a0d0I0U0c0e0a0P0c1e1c090d0h1a0P0Q0mPp","Gp0e0P1a0Q0R0W0N0700070A0S0R090A0Q0d0h0a1P0X0mPp","Gp0e1T0I0N0W0S0804070M0R0W0R0M0O0F0T0d1a0P0X0mPp","Gp0e090F090R0U0R0703080J1S0A0G0F0I0J0Q1P0T0X0mPp","Fp0i092X0L0S0904070N090R0Y1Q0O0A0M0J0Q1T0X0mPp","Ep0k0c0j2m0X0J0703080N090e3m0X0A0M0J0I0Q0Z0mPp","Ep0j0e1h2m0X0701070A0c0m0i3m0X0A1K0J0Z0mPp","Ep1m1B2m0h0005030b0m0a000h1a0i0m0X0H0M0F0Z0mPp","Ep1m0P0D2m0h00151m0a0B1E1a0m0i090F0A0Z0mPp","Dp0j0c0m0i3m0h00150j0m0h1a2h0m0e0R1S0U0e0mOp","2p0i2h6p0j0X0m0j3m0h02150m2j1h0m0i0m0j0S0U0W0V0c0mOp","0p0m0j0P0002000a0h3p0k0c090c0j1m0j0a20020a0m0e0i1m1i0j0X0F090R0V0c0mOp","0p0h0P051B0500060h2p0m0O0F0A0X1h0P3D02000a0m0e1j0i0m0X0A0K0L0H0N0c0mOp","0i060E010B06000600060h0P060D171410020d2a0305020a0m0j0m0j0c08490c0mEp2m6p","0m0C0B0P061D000500070e0p0j1X0P0115030B1d0B0105113B54070e0mDp0l2c0e5p","0p0h0a0h1a0d0P02070A0Q0j0m0j1405010506000h0P0006213018090O0Q0Y0Z0mDp0m0c3A0e4p","1p1m0a0P0a0D070G0K0A0R0j0h00010501100B0h0a201115010503070F290Z0mDp0e0A1M0O0A0e0m3p","3p0m0h0P07090H0G0N181a0500030E0a0h0D2a0B0031050103240D0iDp0m0c0A0M0H0M0A0e4p","5p0e0W0O0F0H17081e0h0D000P0h0D00050a0h0C0205110210010B060B0eEp0m0c0A1N0O0A0e0m3p","6p0e0Y0O0F07090L1A0c1h0B100501200220060B060B0a0X170lDp0m0c0L2W0V0e4p","6p0m0e0U0O0L0K0G0M0O090Z0m0i0C0B030013063B1E0a0X0R0S0Q070c0mCp0m0e0V1W0U0S0e0m3p","8p0e0Y0R0H1K0H0M0S0c0m0E0C3B0C3E1B0R0S0M0A0J0N0L0e0mCp0k0Z0V0R0M0N0S0j3p","8p0m0e0R0O0K0A0H0S1Z0j0B060C2E0C350103070F2K1H0L0c0kBp0m0c0J0F0G0F0R0W0e2p","9p0j0Z1Y0R0S2Z0m0B004551040F0K0H2K0R0V0c0jBp0k0X0A0N0S2W0e1p","Ap0j6Z0j0B00A1040F2K0H0K0V0W0S090e0jAp0k0Z0V2W0V0c0k0p","Bp0j5Z0j0B00A1040F0L1J0K0R1W0R0N1V1e0i8p0m0Z0V0U0R0N0R0j0p","Cp0i4Z0j0B00A1040G0K1J0H1W0R0F0N0V0W0S0A0S0j8p0k0Z0A0I0G0K0m0p","Dp0k0e2Z0m0B009103080L0H0K0H0S0V0N0F0H0K1V0N0M0R0Z0j8p0e0A0R0N0J0c0k","Ep0k0Z0Y0Z0j0B00058102080L0H0K0J1N0H0K0H0N0U0N0H0G0S0W0Z0j7p0j0c0V0W0S0N0j","Fp0k0c0Z0j0C009107090K0J0K2J1K0A0U0V0G0K0H0S1W0U0i0k6p0e0V1W0Y0m","Gp0m0e0m0a02710304080L0G0J0K2J0H0K0R0V0U0H0K0G0R0W0V0N0A0c0k5p0e0S1U0W0m","Ip1m0B610501080L0G6J0N0W0U0H1K0H0R0W0R1G0L0e4p0i0X0A0M0G0U0m","Jp0m0C02510304080L1J1H1K0J0H0N0R0N0H0K0G0N1V0N0G0O0S0c0k2p0m0c0J0M0K0A0c0k","Jp0k0a0B010511030104090L0H0J1H5J0H0J0K0H0G0S0W0N0H0G0R0W0S0c0m0p0m0c0V0W0R0H0O0j0p","Kp0i0C0B2113080L0G1J1H0A4J0K1J0G0K0S0R0H0K0N0V0W0S092c0L0V1W0N0R0k0p","Lp0h0C0B030501070N0H3J0N0Y0O0G3J3H0A0H1K0U0W0S0I0F0e0O0A0M0O0V0W0S0c0k0p","Mp0h0C0B03070G2J0H0M0J0O0j0S0L0K0J1K0H2J1K0J0K0S0N0K0H0F0j0X0A0F0M0U0W0c0k1p","Np0a0E0h0O0J2N0H0G0A0S0m171K0H8J2H1M0j0X0G0I0Y0Z0e0k2p","Op0h0m0Z3W0S0M0A0Z0m0C02071L4H4J0H0R1V0j0Q0Y0Z0e1m3p","Op1m0Y1V0U1V0O0M0Z0m0E13170L0G2H0J3N0V2W0j0X0j1m5p","Pp0m0O0A0F0G0J0K0J0S0j0E0C0B050103080L0G1H0K1U0V0U0V0S1N0j0m8p","Pp0m0O0J1N0J0L0J0S0m0E0C0E0B0601070L0F0G1H0J0K1N0K0H0A0O0k9p","Pp0m0Y1W0V0R0L0H0Z0j0E2C0D06070N0F1G0H0J1H0K0H0R0S0U0m9p","Pp0m0Y0V2U0K0Y0j0E2C1E0C0P0X0N0F0G0H0K2N0U1W0Z0m9p","Pp0m0O0A0I0K0H0K0Z0m2j0a0B2C0X0N0F0G0A0N3U0S0N0S0m9p","Op0m0c1S0R0G0K0O0j0p0m0j0Z0i3j0m0c0H0G0H0J0K2H0A0H0N0Z0m8p","Op0m0Z0V0W0V0R0H0R0m1p0i0U0Z0e3c1e0H0A0M1K0G0L0R0S0W0Z0m8p","Op0m0Y0J2N0K0Z0m2p0e0Z0U0Y0U2Y0m0e0N0A0H0J0N0U0W0V0W0Z0m8p","Op0m0X0A0F0G0H0M0j4p0j0Z0Y2Z0Y0j0m0e0Z0L0F0R0U0N0F0O0Z0m8p","Op0m0X0L0N0I0H0R0m5p0c0W0Z2Y0j1p0k0e0N0F0G1K0G0Y0m8p","Np0m0a0B170N0H0e0m3p0l0m0a1P0X0W0Y0k2p0j0O390F0X0m8p","Mp0h0P0100010407080j4p0h0P0E1C0P080e0m1p0i0D440D0E0k8p","Lp0h0600150311040j3p0h0E0C1E0D0C0B0h1p0h0641030B0i9p","Lp0a0106031C05030C0j2p0m0h062E1C0a0k0p0i06013502060E0k9p","Lp0a16000C0601060h4p0h0C0P1E0C0a0m1p0i060B001B110C0hAp","Lp0h1C060E1B0a6p5m2p0i0C0D060E0B060C0hBp","Lp0l5m0kGp6m0lBp"]},dance:{w:52,h:68,rows:["Gp1mWp","Fp0k0T0X0jVp","Ep0m0i0d0T0X0jCp0k1jEp","Ep0k1a0d0I0Q0iAp0m0e090Q0eDp","Ep0k2a0T0A0X0m8p0m0e091d0Q0jCp","Ep0k2a0d090Z0m7p0m0c080d0a0P0Q0jCp","3p4m5p0k2a0d0Q0O0c0j6m0c091d1a0Q0jCp","1p0m0h4D0l4p0k0P0T090Q0N0W0S0R0P0D0X0Y2Z090b0h2a0Q0mCp","0p0h0B0D0a0B000D020D0m3p0k0T0F0M0A0R0W0R080408090R0S0K0A091d2a0Q0m3p4m3p","0k0B000B0a0B001P0D0m3p0i080A090I0V0S0L170N0O0U0N1F0I0T0d2a0Q0m1p0l0a0B0D0B1D0h0m1p","0m0B0a0P021402000E0m2p0i092Q0I0U0N0804080J0F0U1M0O0M0A0Q0P1a0Q0m1p0h021D001P030a0k0p","0k0a0D040D1a0B000E0m1p0m090e2m0X0A0803070N090X0j2m0j0X0A0Q1a0Q0m1p0h040P0B001D100a0m","0p0m0a063a020E0m0p0m0c0e0j0h2m0c0803070L0Q0i4h0j0Q0A0Q0T0Q0m1p0h10060B100D040a0m","1p0j0E0P0a0D0B000E0m0p0m0c0m0P003m0603040X0i0B002E0a0h0i0X1A0Y0m1p0a000B0P0a0D040d0D0a0m","2p0k0a0D060004090e0m0j0c0m0a053m0501001h02001E1C0E0h0j0M0F0Y0m0p0h100P2a04060a0j0p","3p0h010007090L0N0j0c0Z0m0e0i3m0605001h162C0B0E0h0j0M0A0Y0m0p0h0003040D1a020E0i1p","3p0m0b080F0L0O0A0i0c0S0m0i3m0j0501001h0E0C0B1C1E0h0j0M0R0W0e0m0S07030002160a0k2p","4p0e0A0N0M0A0c0e0R0F0e0m0j1m0j0D0506021h5E0a0h0j2W0c0j0J0L070403050a0k3p","3p0m0e0K0G0N0J0e0j0L0N0R0e1m0h3a0D061h3E0a0h0i0Q0O0S0Y0m0Q0H0K1G080a0m4p","4p0m0X0A08070P0a27041B060P0h0a0h0D000B5h0j0S1L0N1e0M0K0H0M0G0U0m5p","4p0m0Z0A08071a1704011005030a0h0B030600054a470a080L1H0M0F0c0k5p","5p0j0R0K0N0Y0j0P0406030B0a100a0j06101D3027080a0b07090L0H0K0F0O0j6p","5p0m0Q0A0O0A0b0E0005020D0h1a0k0g0h0P0a0h0E032504090A0X0j0Y0N0K1G0J0M0Z0k6p","5p0m0X0L0N08140B000500060i0m1d0g0m0j0a000531040D0i0c090M0G1H0A0S0j7p","5p0m0Z0917080O0e0P000500060m2d0m0C00052105000B0j0P0J0N3G0A0R0j7p","6p0k08070N0L0A0Z0i0E0100060a0e0P0d0h06151115000a0e17080K0F0G0F0A0Z0k7p","6p0m0Y0L0G0K0J0R0Z0i0P06120a0k0h060201200B0E0a0i0N0G0807080K0G0A0Y0j8p","6p0m0c0A0K0H0K0G0O0Z0b1C150E0B0001064B0b0N0F0K0N08090J0F0O0e0m8p","7p0m0X0A1K0J0K0907052C0B3C2B0500080L0G0H0I0L0K0F0O0Y0j0m8p","8p0e0G0M0K0H0L08216B021011080L0G1K0G0H0M0U0e0m4p0k0e0k1p","9p0e0J0G0L08040103010200022002210301080L0G2K0F0Y0e0m4p0m0c0U0e0m0p","9p0e0S0O0L0801037105210301080L0G0K1H0R0Z0m4p0k0e0V0W0V0e0p","9p0k0c0G0L0803B1030107090K0H0K0H0R0Z0j5p0k0V2W0Y0m","Ap0k0Z0904C10301070L0F0H0G0R0Y0j6p0k3W0Z0m","Bp0k0c00C10301070L0F0A0O1Z0k6p0k3W0Z0m","Cp0j05C10301080L0F0G0R0Y0j7p0k1W1V0Z0m","Cp0jD10301080L0F0R0Z0Y0j7p0m0W0S0H0K0Y0m","Cp0j07C10301080L0G0S1Z0j7p0j0S0R0H0J0O0m","Cp0m08C10301080L0H0U1Z0j7p0j090F0I0H0O0k","Cp0j04E1080L0G0F0R0Y0j7p0j0V0U0R0K0Y0m","Cp0j03E1080L0I0H0N0S0j7p0m0U1W0V0Z0m","Cp0j04E104090L0K0J0R0j6p0k0e0A0R0V0W0j0p","Cp0j05E103080L0H0J0S0j6p0m1G0F0R0V0m0p","Cp0j07E103080L0N0S0W0j5p0m0c0R0F0M0F0Z0k0p","Cp0j0802E1080L0S1U0j4p0m0e0U0V0R090O0j1p","Dp0e06C103070F0K0G0H0L0Z0k1p1m0c0S0U1W0S0Y0k1p","Dp0j0705B103080L0H0J0K0G0R2m1e2Y2Z0e2p","Dp0j0815B1080L0H2K0F0m0e3Z1Y1Z0j3p","Cp0j0R0X0601059104080L0H0J0K0H0A1e0Y3Z1Y0e0m3p","Cp0j0J0X0P06810301080L0G0K0J0A0N1R0m3Z0Y0U0e0m4p","Cp0j090N0X0P0B0551030104080L0K0J0N0S0U0W0Z0j3Z0c0e0m5p","Cp0j0S0F0L0X0E0C05034104080L0G0K0J0N0V1U0Y0m2Z0e0m7p","Cp0j0S0R0H0O0P0D1C0B250B0P0U0A0K1J0K0H0J0G0Y0m0j0m0k9p","Cp0j0A0H0G0A0S0a0D0C3D0C0P0Y0A0K2J1H0N0Y0mCp","Cp0j0L0N1G0O0Y0X0D4C0D0X0J0K0J0L2R0V0Z0mCp","Cp0k0Z0S1G0F0R0Z0X0D0E2a0P080L1J0K0S2U0Y0mCp","Dp0e0A0M1F0S0Z0Y0T0h3m0c0L2K0H1G0F0Y0mCp","Dp0e0R090I0F0R0Z1Y0e3p0j0R0F0M1K1M0G0Y0mCp","Dp0m0e0G0O0M0O0Y0S0e0m4p0e0R0H2K0G0S0Z0mCp","Ep0k0c3Y0U0e0m4p0m0e0L2G0F0Y0Z0mCp","Ep0m0e3Z0U0e0m5p0m0Z0A0N1L0U0Z0kCp","Dp0l0a370Z0W0e0m5p0m0e0R470P0hBp","Cp0l0P00010203000P0X0b0m6p0j0P003100050hAp","Bp0k0P0005130503050E0h7p0m0E0005230500060h9p","Bp0m0B160C0B13010a0m7p0m0P11051B0306050a0m8p","Bp0m0P160B01100E0j9p0i0E03000C0B00060C0a9p","Cp0i1D0E0B0E0P0iBp0j0P0B0E0D0C0E0a0k9p","Dp5mDp6mAp"]},side:{w:67,h:51,rows:["7p0k1m8p0k1m0kgp","7p0e0U0e0k7p0c1Q0egp","6p0k0e0U0V0e0m5p0c090d0T090jfp","6p0i0d0T0Y0V0e0k2p0m0c090d0a0P080jfp","6p0j1d0Y1W0e2p0e090d0h1a080jfp","6p0k1d0c0Y170e0j0e0F0T0h2a080jfp","6p0i0d1T0704071S0L0K0T0d2a080jfp","6p0i0T0814090S0W0N0G0H0J0T2a080jfp","5p0m0c0G0704080R0U0S0M1K0M0J090P0a080jap1m2p","4p0k0e0L0803070N0S0R2A0K0G0I0J090T090iZp0k1e0k1p","4p0i0J0O04070M090Z2e0X0A0M0G0I2J0R0jXp0k0c1V0c0m0p","4p0m0e0801070L0X0i2h0i0X0A0M0H0K0M0K0A0Y0kVp0m0Z0V2W0m0p","3p0h0a0m0703070S0h0C1E0a0h0j0X0H3K0N0A0c0mUp0m4W0m0p","3p0h060m0600040j0a002E0a0h0j0O0A1G0A0J0A0Y0kUp0m0Y2V0Y0m0p","3p0h0D0m0600060m0a052E0a0h0m0Y6S0e0mTp0m0O2K0R0m0p","3p2m0600060m0a3E0a0h0m0Y1S0U2W0V0eUp0m0O0A0M0H0O0m0p","3p0m0j0h0302061h3E0a0h0i0O0A0F0K2R0S0e0mTp0m1R0G0A0R0m0p","2p0i0e0i0B1600061h0E1a0h0i0O0F0M1F2A0L1j0iTp0e0W1U0W0e0m","2p0j083a06020B0h2j0i0R0L1N1U2S0U0e0Z0F0i4j1m0kKp0m0V1W0U0Y0m","0B060D0P040B0d0h0P15000B2P670U2W0Z0O1F0U0V0R0A0R2W1e0jHp0j0M0K0I0A0X0m","3p03020b0a02110540072807080O0N0L0U0Y0A1M0V1W0N0R2W0J0A0c2e1mCp0m0F0H0M0A0X0m","2p06100h0a000511450407082N0G0M0S1O0F0H0F0S0W0V0N0G0S1W0R0F0S2V0Z0c0eBp0m0S0G0M0A0R0m","1p024a0D000371340D0X0S0F2H0G0N1W0N0H0N0V0W0N0H0N0V1W0L0A0N0e0m8p0j0Z0W0U0N0A0c0k","0p062p0h060B0i0j0C030531050605060E0C0P0Q0F0H0K2H0G0U0W0K0H0G0U0W0N0H0K0U1W0N0M0R0V0Y0e6p0i0Q0K0V1W0S0m0p","063p0k0P001B20010305060C0E0C060B070N0H0F0G0H2K0H0U0R0F0G0F0U0W0N0M0N0G0S0W0N0K0H0S0W0R0e2p0k0i0j0S0J0M0N0S0W0Z0m0p","5p0m0a3D0C05060C0E1C0B020103070K0F0G0H2K0G0U0N0F0H0A0U0W0N0G0M0G0S0W0N1H0S0W0N0Q2e0c0A0U0W0R1K0H0Y0j1p","6p4m0j0P0E0D1B210501070L0F1G0H0K0J0H0R0K2G0U0W0N2G0U0W0N1H0S0W0R4A0N0R1W0N0J0S0e2p","Cp0h0B0600034104080K0F0H1K0J1K1H1G0U0R1G0H0F0S0R0G0K0H0S0V0N0G0M1A0H0A0L1W0L0Y0e3p","Cp0h0015410301070L0F2K6H0N0K1G0K0F0S0R0H0K0F1S0A0K0A0Q2R0S0Z0W0Z0e4p","Cp0h00055113080L0G4K7H0G1H1N0H0K0F1S0H0M0A1e2Z0e0k0m5p","Cp0h0P05510301070L0G0J2K0M0K1G4H1G0K1H3K0N0H0G0R0j4m7p","Dp0h06154104080L0H0J2K1A0I0F3H2G4K0F0A0G0R0S0V0jCp","Dp0k0a0105210301070N0H3K0A1c0A0M0G0H0K1H4K0H0G0R1S1W0V0jCp","Dp1m0C01051113070L0A1F0H0M0A1e0A0N0L0K0F0K0H0F0H0K0H0A0R0S0W0U3S0jCp","Bp1m1e0i0E001115070U2S0N0F090e0b27080L0H0G0R0K0H0G0R0V0S0R2H0N0U0jCp","Ap0k0e0c0U0S0c0i0E0B0601040X4W0O090e0a00110407090V0U2G0N0R1H1K0S1W0jCp","9p0k0c0U0Y1Z0U0c0i0E0B0E0i0S3R0S0O090e0h06050311040P0Y0R0F1H0G1H0K0U2W0Z0kBp","8p0k0Z0U1Z1Y0Z0U0c0i0E0P0m0O1A0F0G0F090Y0b0E1C06050B0C0D0Z0S0M2G1R0U0W0V0R0N0S0jBp","7p0m0P080Z4Y0Z0Y0Z0i0m0j2S0N0H0N090c0h0B1E4C0P0e0S0M1G1S0U0N0G0H0R0W0Y0e0k9p","7p0m0E0C0X0Z0Y0Z0Y1U0S0c0j0m0Z2W0V0N0M0F0e0h0B4C0h0i0j0m0e0S0O0M0G1F0M0G0N0V0W0S0L0Z0k8p","6p0m0a0D0C0D0X0Z0U0c1j0i0k0p0m0Y0N2R0N0A0Z1m5i2e0c0i0e0L0A0N2M0N1U0R0O0I0R0m8p","6p0m0P0C0E1C0P0c0k4p0m0Z0R0I0F0G0H0J0e0m1p1m0e0c0e0Z0U0Y0U0Y0j0e0X0A1G0N1V0M0F0M0I0S0m8p","6p0m0a1C0E0C0a0m4p0m0c1W0U0N0M0H0Z0m3p0m0Z0S0U0Y0Z0Y1Z0e0m0k0e0S1R0L1M0I0F0O0U0m8p","6p0m0P0C1E0B0a0m4p0c0N0R0N1S0A0R0m3p0m0b0Z4Y0e4p2j0c2N0K0U0e9p","7p0h0C2E0h2p1m0h270N0L0F0J0e3p0h0a0E0P3Y0i7p0m0b37080j9p","8p0h1E0a2p0l1P0B00010307080S0e0m2p0h0E1C1D0X0Y0j7p0m0a0B21000a0k9p","9p1j0l1p0m0P20131104070e2p0m0P4E0C0i0m6p0a0D0600050305000aAp","Ep0m0D36030503050P3p0m2E0B0C0B0a0k6p0h060005060105110hAp","Ep0m0D0B050B0610060a0m3p0m5h0k7p0a062B0002050a0mAp","Fp0i0P0B0D0C060B0a0m6p0m0p0m0p0m8p0a0E0C0D0C160a0mBp","Gp6mMp6mCp"]},front:{w:49,h:62,rows:["4p0l2mEp2mLp","4p0e1X0jDp0k0X0Q0c0kKp","3p0k0b090A0X0iBp0k0X090d0T0c0mJp","3p0h0a0d0Q0A0Q0i9p0i0Q090d0a0T0X0mJp","3p0h0P0a0d0Q0A0S0k7p0k0X090d1a0T0X0mJp","3p0h2a0d0M0J0Z0k5m0k0Q090d0h1a0T0Z0mJp","3p0h2a0d1I0U0Z0c0C0P0X1Z0X0A0T0d2a0T0Z0mJp","3p0h2a0Q0F0S0W0I0700070A0S0R0A0M0O0d2a0T0Z0mJp","2p0m0e0P0T0Q1F0U0S0902070N0S0W0N1M0J0I0T0a0P0T0X0mJp","2p0m0e080Q0H0F0R0U0N0704080J1S3A0G0I0Q1T0X0mJp","3p0e090F190R0S0G140K0F0L4Y0F0M0H0Q080X0mJp","2p0i0X0e0m0j0i0O0L0814190R0j3m0c0A1M0A0X0mJp","2p0e0c3m0j0R0701040A0R0b3a0h0j0c0A1M0A0c0mIp","2p1m0a0D2m0i0405030X0i0E002E1a0i0c0G0M0F0U0mIp","2p1m0P062m0h0006000a0m0B003E0a0h0j091F0S0mIp","1p0k0j0m0b0a2m0h0005000P0m0E0C3E0a0h0j0S0U0S0U0e0kHp","1p0e0c0m0i3m0h0006000a0m5E0a0h0j1S0V0W0Z0mHp","1p0e0Q2j1m0j0P0005030D1h3E0a0h0i0c0A0F0N0V0Z0mHp","0p0j0O0J0R0j1m0i0D001203000B1h2a0h0j0Z0J1N0L0N0Z0mHp","0p0i0809080X0b0P0D022a0P05000B0h2m0j0X0809080Q0X0U0Z0mHp","1B3420062d0a030500063B3407040X0Z0mHp","0p0i0X0N09042501061d0411050130080J0A0R0S0Y0U0kIp","1p0m0c0701051106000h0a00064105010407080L0J0R0c0kIp","1p0B0C002503000B0h0a06007100140D0b0kJp","0p0B0p0D0a05100B1h0D0P1h0B0305110001051B010E0mKp","3p0m0h0a0B0D0a0P100P0a06000300011B0D0P0a08070aKp","6p0h0C151120062B1E0X0U0S0N180jJp","5p0i0P0C1E4B2E0C06070R0A0J0H0N0L0X0kIp","5p0h00160B3E0C3600070L0M0N0L0K0N0J0c0mHp","5p0h000102014523010504080L2K0N0K0Y0mHp","5p0h0005A10301070N2K0F0S0W0c0mGp","4p0i06C10301070N0I0K0G0R1W0Z0e4p0m0p0m0p0m6p","4p0i00C10301070N0M0H0N0V1W0N0Z0m2p0k3e0c0k5p","4p0i03C10301070N0G0R1W0S0R0K0O0e1p0k0c4A0Z0e4p","4p0j03C10301070N0G0N0R0N0K0H0N0A0Y0k0m0c0A1O2N0S0U0e3p","4p0j03D104080L1K1H1K0J0N0S0Z0m0Z0N1M0H0N0S0W0S0M0e2p","4p0i00B10504070N0M1K1H0K1H0U0W0V0i0e0S1L0N0S0W0S0N0J0O0j1p","4p0l0a0005810301070N0F3K0H0F0S0U0W0V0R0O0j2e0c0V0R0A0F0G0A0e1p","5p0i00059104080L0G2K1H0S1W0S0N0F0A0X2m0k0e0Y3S0R0m0p","5p0i05810504080N3K0F0S0R1N0L0A0F0M0F0R0e2p0m0j0Z3W0e0m","5p0j0C0605025100040N4K0A1U090O0Q0X0O0F0O0U0Z0m2p0m0e0Z0U1S0Y0m","5p0j0X0P0B0603021105010D082M0K0J0N0A1e0O0j1m0e0N0V0W0U0e0m2p0j0Y0S1F0X0m","5p0j0X0j0P0C1B010200060j0R0A1G0F0J0M0A0e0j0e0X1O0R1U0R0A0Z0k2p0k0Y0Z0O0A0X0m","5p0j0A0Y0i0E0C0E2B0E0j0Y3R0H0M0A0e0m0Q0A1L2J0K0H0L0e2p0k1Z0U0R0X0m","5p0m0Z0U0Z0i0E0C3E0j0Z3W0U0A0X0e0X0A0N0J0K0L2K0J0L0Z0k1p0m2Z0W0Z0m","5p0m0j1N0Z0i0E0C0E0C0E0j0U0N3R0A0e0i0A0N0H0K0J4K0J0N0j1p0m2Z0W0Z0m","4p0k0e0j090F090Z0m0E0C1E0j0R2A0H0G0J1e0A0M2K0H0R1U1W0V0j1p0m3Y0Z0m","4p0k0e0j0J1R0N0e0a1C0E0j0Y0N0R0N0H0K0J1e0A0M3K0M1N0V0W0V0j1p0j2Z0Y0Z0m","4p0k0c0j0Z1W0S0W0i0a0P0C0j0Z1W0U0N0H0J0e0i0A0N0K0H1F1A0F0G0M0L0j0m0k4Z0c0m","4p0m0U1e0S2U0Z0m0h0C0j0Y1S0U0R0K0Y0e0c0A0N0H0N3S0R0N0M0A0i0m5Z0e0m","4p0k0U1e091F0O0U0e0h0C0j0R0A1F1K0c0j0R0J1K0N2S1W1U0S0j0m0Z2Y1Z0m0p","5p2e0S0U0N0O0U0e0h0C0j0Y1U0R0K0J0c0j0Y0R0H0K0H2A0N0V2W0j0e3Z0Y0Z0m0p","5p0k1e0V0W0U0R0U0e0h0C0j0Z2V0R0J0c0j0Z0U2H0K0H0G0H0K0R1W0j0e2Z0Y0Z0j1p","6p0j0F1G1M0R0e0h0C0j0R0A0F0K0N0L0c0m0Y0Z0R0O0I0A0R0V1U1V1e0Y3Z0i2p","7p0I2L0G0F0e0h0B0m0U1L1G0U0c0i0c2Z0S0R0S0U0V1W0V0j0e0U2Z0j3p","4p1h0m370M0A0e0h0a0h17080N0J0Z0e0a0m0X070P0T0Z0Y0Q0U0W0V0Z0e0c0Y1Z0i4p","3p0h0E0h0a0321170b0j0a0602010307080Z0m0h0a0B000304070T1Z1Y1j0S0Y0e0k5p","2p0m0a0h0a00051305000C0h0P10030011040a0m0D000305030100040T0Z0U0e0j0S0e0j0m6p","2p0m0a0i0D06050B0C06000D0m010B05060C0603000E0i0006050B0C0605000B0X0Z0e0m0i0k8p","2p0m0a0i0D0B001B00010P0j060B00060B10060P0i060B000B06100B0E0h1mBp","3p0k0m0a0E0B0E0D0B0E1m1E0C1E1D0E1j1E0B0E1D0E0h1mDp","5p6m1p6m2p7mFp"]}},B2={sit:1,dance:1,swipe:1},g1=["walk1","walk2","walk3","walk4"];function _1(e){let t={mode:"stand",stride:0,halfStride:e*.13,breath:0,ear:0,tail:0,head:0,headTilt:0,look:0,blink:0,turn:1,dx:0,sy:1,yaw:NaN,feet:new Float64Array(8),pitch:0,lift:0,air:0,action:null},n={L:e,bodyU:0,bodyV:e*.45,headU:e*.42,headV:e*.72,headR:e*.2,tailU:-e*.45,tailV:e*.55,backV:e*.8},a=Va({z:g0.ACTOR,occ:0,emis:0,shade:"flat"}),r=Va({z:g0.ACTOR,occ:0,emis:0,shade:"flat"}),o=Po.walk2.w,s=Po.walk2.h,i=null,l=null,c=0,f=0,h=0;function u(){}function d(M,S,x){if(t.action&&Po[t.action])return t.action;if(t.mode==="sit")return"sit";if(t.mode==="lie"||t.mode==="curl")return"lie";let m=i===null?0:M-i,b=l===null?0:S-l;x>0&&(f=f*.6+b/x*.4),c+=Math.abs(m);let w=Math.abs(m)>.05;return h=w?0:h+x,t.mode==="walk"?g1[Math.floor((t.stride||0)%1*4)%4]:f<-60?"jump":f>90?"fall":(t.sy||1)<.92?"land":w?g1[Math.floor(c/(e*.32))%4]:h>5?"sit":"walk2"}function p(M,S,x,m,b){let w=M.time??0,E=p._t===void 0?0:Math.min(.1,Math.max(0,w-p._t));p._t=w;let C=d(S,x,E);i=S,l=x;let F=Po[C],H=!B2[C]&&t.turn>0,j=Math.max(.7,Math.min(1.3,t.sy||1)),W=Math.max(.8,Math.min(1.25,2-j)),G=F.w*W,$=F.h*j;o=G,s=$;let te=0,Y=0;C==="sit"||C==="lie"?(te=Math.round((t.breath||0)*.5),Y=(t.headTilt||0)*.12):C==="dance"?(te=-Math.abs(Math.sin(w*6))*3,Y=Math.sin(w*6)*.06):te=Math.round((t.breath||0)*.5);let ee=C==="jump"||C==="fall"?(t.pitch||0)*.4:0,K=Y-ee*(t.turn<0?-1:1),k=Math.round(S),_=Math.round(x-(t.lift||0)*.5),T=m===void 0?g0.ACTOR:m;if(M.batch){r.z=T+.004,M.batch.style(r),M.batch.ellipse(k,_+1,G*.34,3,0,1314846),a.z=T,M.batch.style(a);let L=Math.cos(K),V=Math.sin(K),U=k,I=_-$*.45;for(let P=0;P<F.h;P++){let v=F.rows[P],R=0;for(let z=0;z<v.length;z+=2){let D=M1.indexOf(v[z])+1,Q=M1.indexOf(v[z+1]);if(Q<w1.length){let de=H?F.w-R-D:R,we=k+(de+D/2-F.w/2)*W,Se=_-$+(P+.5)*j+te;if(K!==0){let Te=we-U,ye=Se-I;we=U+Te*L-ye*V,Se=I+Te*V+ye*L}M.batch.rect(we-D*W/2,Se-j/2,D*W,j,w1[Q],K)}R+=D}}}b&&Cu(b,k-G/2,_-$+te,G,$,M.time??0)}return{pose:t,J:n,L:e,build:u,draw:p,at:(M,S,x)=>(x[0]=M,x[1]=-S,x),bounds:(M,S)=>[M-o/2,S-s,o,s],H:Po.sit.h}}var[Vn,Yn]=ia.size,jo=ei(Vn,Yn),rc=jo.px,G2=(ia.planes.find(e=>e.depth===0&&e.name!=="sky")??{}).name,R1=e=>e.plane===G2&&e.material?.cast==="slab"&&e.figure!==!0,na=bl(ia,{view:[Vn,Yn],figures:!1}),H2=bl({...ia,shapes:ia.shapes.filter(e=>!R1(e))},{view:[Vn,Yn],figures:!1}),K2=ru(ia,[Vn,Yn],{slopes:!0}),lc=ia.shapes.filter(R1)[0],Go=lc&&ia.palette.ramps[lc.material.ramp]||[3023128,4863526,6966838,9071178,11045214],v1=Math.min(Go.length-2,Math.max(1,lc?.material.body??Go.length>>1)),A1=j0([5909520,11031576,14711327,16162876,16763274],6),cc=j0([9075304,13351328,15984336,16775142],5),_a=j0([4868690,10133672,14212578,15858316],5),va=j0([3756142,7314624,11062248,14216442,16055295],6),W2=Jn(12577535).map(e=>e*3);Qc("plan",rf({colors:na.colors,ramps:[...b1,A1,cc,_a,va,j0([10336472,14412542,16317180],3),j0([10370396,15170203,16761553],3),...of([A1.slice(1,5),cc.slice(1,4),va.slice(1,5),Go.slice(1,4)],[W2],{steps:5,from:0,to:1,fill:[.04,.05,.09],litClamp:.8})]}));var X2=x1(na.stack.apply({...na.env,palette:"plan",areas:[],bloom:{halo:.35},lights:{dither:.02},sky:{top:[.03,.05,.12],bottom:[.07,.1,.22]},litClamp:.8})),V2={name:"ground",paint(e){let t=e.layers.surface,n=e.surface,a=e.seed,r=iu(n.solid,n.w,n.h),o=Ii(0,0,n.w,n.h,(s,i)=>n.solid[i*n.w+s]&&n.up[i*n.w+s]<=2?1:0);G0(t,r,Rr({surface:n,round:rc(8),bumps:[[.02/jo.k,jo.len(9)],[.06/jo.k,jo.len(4)]],seed:a}),{ramp:Go,body:v1,pattern:Er("courses",{cell:[rc(42),rc(7)],seed:a+1}),wear:.3,occ:255,seed:a+1,reflect:.45,gloss:.7},{z:g0.SURFACE}),G0(t,o,To({pitch:58}),{ramp:Go,body:v1+1,occ:255,reflect:.5,gloss:.75},{z:g0.SURFACE,ztest:!1})}};function F1(e){let t=e>>>0;return()=>(t=t*1664525+1013904223>>>0)/4294967296}var ns=[14964509,16765503,8111231,16739229,15984336,9357807].map(e=>j0([e,16777215],3)),oc=(e,t,n,a,r,o,s)=>{let i=bn(t,n,a,r);G0(e,i,Rr({shape:i,round:4}),o,{z:s,ztest:!1})},Y2={name:"detail",paint(e){let t=F1(20261219),n=e.layers.mid,a=e.layers.far,r=e.layers.surface;for(let o=0;o<4;o++){let s=163+o*79;G0(r,bn(30,s,122,4),Fn(),{ramp:va,body:2,emis:30,occ:0},{z:.52,ztest:!1});for(let i=0;i<5;i++){let l=36+i*24+Math.floor(t()*6),c=16+Math.floor(t()*22),f=12+Math.floor(t()*8);oc(r,l,s-c,f,c,{ramp:ns[Math.floor(t()*ns.length)],body:1,emis:18,occ:0},.51)}}G0(r,bn(78,91,30,6),Fn(),{ramp:j0([12577535,16777215],3),body:2,emis:125,occ:0},{z:.5,ztest:!1}),G0(a,bn(220,28,4,140),Fn(),{ramp:va,body:0,occ:0},{z:.9,ztest:!1}),G0(a,bn(188,96,70,4),Fn(),{ramp:va,body:0,occ:0},{z:.9,ztest:!1});for(let o=0;o<26;o++)G0(a,bn(190+Math.floor(t()*64),33+Math.floor(t()*130),2,2),Fn(),{ramp:cc,body:3,emis:26,occ:0},{z:.92,ztest:!1});for(let o=0;o<6;o++){let s=176+o*15,i=12+Math.floor(t()*8);oc(a,s,194-i,9,i,{ramp:ns[o%ns.length],body:1,emis:6,occ:0},.8)}oc(n,196,306,26,24,{ramp:_a,body:2,occ:0},.6),G0(n,bn(204,294,10,10),Fn(),{ramp:_a,body:1,occ:0},{z:.6,ztest:!1}),G0(n,bn(232,327,30,6),Fn(),{ramp:_a,body:0,occ:0},{z:.6,ztest:!1}),G0(n,bn(238,271,18,18),Fn(),{ramp:_a,body:1,occ:0},{z:.62,ztest:!1}),G0(n,bn(245,250,4,18),Fn(),{ramp:_a,body:0,occ:0},{z:.62,ztest:!1})}},ER=j0([10336472,14412542,16317180],3),zr=_1(62),b0=e=>document.getElementById(e),ic=29,rs=11,as=30,k1=["\u55B5\uFF1F\uFF01\u9580\uFF01","\u51B7\u51B7\u51B7\u51B7\uFF01","\u6211\u7684\u88AB\u7AA9\uFF01","\u8AB0\u958B\u7684\uFF01\u55B5\uFF01","\u8033\u6735\u8981\u7D50\u51B0\u4E86\uFF01"],S1=["\u7830\u3002\u597D\u3002","\u95DC\u597D\u3002\u55B5\u3002","\u5B88\u4F4F\u4E86\uFF01","\u518D\u958B\u6211\u54AC\u4F60\u3002\u55B5\u3002"],Ba=null,Bo=null;function Ho(){if(!Ba)try{Ba=new(window.AudioContext||window.webkitAudioContext)}catch{}return Ba&&Ba.state==="suspended"&&Ba.resume(),Ba}function Z2(){let e=Ho();if(!e)return;let t=e.createOscillator(),n=e.createGain();t.type="sawtooth",t.frequency.setValueAtTime(1400,e.currentTime),t.frequency.exponentialRampToValueAtTime(2300,e.currentTime+.18),t.frequency.exponentialRampToValueAtTime(1100,e.currentTime+.34),n.gain.setValueAtTime(1e-4,e.currentTime),n.gain.exponentialRampToValueAtTime(.05,e.currentTime+.05),n.gain.exponentialRampToValueAtTime(1e-4,e.currentTime+.36),t.connect(n).connect(e.destination),t.start(),t.stop(e.currentTime+.4)}function q2(){let e=Ho();if(!e)return;let t=e.currentTime,n=e.createOscillator(),a=e.createGain();n.type="sine",n.frequency.setValueAtTime(160,t),n.frequency.exponentialRampToValueAtTime(45,t+.22),a.gain.setValueAtTime(.6,t),a.gain.exponentialRampToValueAtTime(1e-4,t+.28),n.connect(a).connect(e.destination),n.start(),n.stop(t+.3);let r=e.sampleRate*.12,o=e.createBuffer(1,r,e.sampleRate),s=o.getChannelData(0);for(let f=0;f<r;f++)s[f]=(Math.random()*2-1)*(1-f/r);let i=e.createBufferSource();i.buffer=o;let l=e.createBiquadFilter();l.type="lowpass",l.frequency.value=900;let c=e.createGain();c.gain.value=.5,i.connect(l).connect(c).connect(e.destination),i.start()}function T1(e){let t=Ho();if(!t)return;let n=t.currentTime,a=t.createOscillator(),r=t.createGain(),o=t.createBiquadFilter();a.type="triangle",o.type="bandpass",o.frequency.value=1100,o.Q.value=1.2;let s=e?720:520;a.frequency.setValueAtTime(s,n),a.frequency.exponentialRampToValueAtTime(s*1.5,n+.12),a.frequency.exponentialRampToValueAtTime(s*.8,n+.34),r.gain.setValueAtTime(1e-4,n),r.gain.exponentialRampToValueAtTime(.22,n+.06),r.gain.exponentialRampToValueAtTime(1e-4,n+.38),a.connect(o).connect(r).connect(t.destination),a.start(),a.stop(n+.42)}function $2(){let e=Ho();if(!e||Bo)return;let t=e.sampleRate*2,n=e.createBuffer(1,t,e.sampleRate),a=n.getChannelData(0);for(let i=0;i<t;i++)a[i]=Math.random()*2-1;let r=e.createBufferSource();r.buffer=n,r.loop=!0;let o=e.createBiquadFilter();o.type="bandpass",o.frequency.value=600,o.Q.value=.6;let s=e.createGain();s.gain.setValueAtTime(1e-4,e.currentTime),s.gain.exponentialRampToValueAtTime(.16,e.currentTime+.15),r.connect(o).connect(s).connect(e.destination),r.start(),Bo={src:r,g:s}}function J2(){if(!Bo||!Ba)return;let{src:e,g:t}=Bo;Bo=null,t.gain.exponentialRampToValueAtTime(1e-4,Ba.currentTime+.12),setTimeout(()=>{try{e.stop()}catch{}},180)}function Q2(e){let t=e.seed,n=F1(t^20907),a=Yh({viewW:Vn,viewH:Yn,seed:t});a.setScene({pxW:Vn,pxH:Yn}),a.snap({x:Vn/2,y:Yn/2,w:1,h:1});let r={cam:a,state:"menu",door:"closed",openness:0,temp:ic,timeLeft:as,elapsed:0,closes:0,cansGot:0,openTime:0,nextWarnAt:1.4,warnEndsAt:0,can:null,bubbleT:0,shake:0,lastWin:!1,difficulty(){return Math.min(1,r.elapsed/as)},scheduleNext(){let o=r.difficulty();r.nextWarnAt=r.elapsed+(1.6-.8*o)+n()*(.6-.25*o)},say(o,s=1100){let i=b0("bubble");i&&(i.textContent=o,i.classList.add("show"),r.bubbleT=s/1e3)},setDoor(o){r.door=o;let s=b0("doorBanner");s&&(s.textContent=o==="warn"?"\u9580\u5728\u6296\uFF01\u5FEB\u6309\u4F4F\u5B83\uFF01":"\u9580\u958B\u4E86\uFF01\u9EDE\u756B\u9762\u95DC\u9580\uFF01",s.classList.toggle("show",o!=="closed"&&r.state==="play"),s.classList.toggle("open",o==="open")),o==="warn"&&Z2(),o==="open"&&($2(),r.say(k1[Math.floor(n()*k1.length)]),!r.can&&n()<.34&&r.spawnCan()),o==="closed"&&J2()},spawnCan(){r.can={x:60,y:457,vx:55+n()*50,vy:-30,rot:0,rest:0,got:0}},closeDoor(){if(r.state!=="play"||r.door==="closed")return;let o=r.door==="open";r.setDoor("closed"),r.closes++,q2(),r.shake=.22,o&&(r.temp=Math.min(ic,r.temp+.2),n()<.4&&r.say(S1[Math.floor(n()*S1.length)],800)),r.scheduleNext(),r.hud()},tap(o,s){if(r.state!=="play")return;let i=r.can;if(i&&!i.got&&Math.hypot(o-i.x,s-i.y)<26){i.got=.001,r.cansGot++,T1(!0),r.say("\u7F50\u982D\uFF01\u55B5\u55B5\u55B5\uFF01",900),r.hud();return}r.closeDoor()},start(){Ho(),r.state="play",r.temp=ic,r.timeLeft=as,r.elapsed=0,r.closes=0,r.cansGot=0,r.openTime=0,r.can=null,r.nextWarnAt=1.4,r.setDoor("closed"),b0("startOv")?.classList.add("hidden"),b0("endOv")?.classList.add("hidden"),r.say("\u5B88\u9580\u958B\u59CB\uFF01\u55B5\uFF01",1e3),r.hud()},end(o){r.state="end",r.lastWin=!o,r.setDoor("closed"),r.hud();try{window.JumiPlay?.complete()}catch{}let s=Math.max(rs,r.temp);if(b0("endTitle")){b0("endTitle").textContent=o?"\u51CD\u6210\u51B0\u68D2\u4E86\uFF01":"\u5B88\u4F4F\u4E86\uFF01",b0("finalTemp").innerHTML=s.toFixed(1)+"<small>\xB0C</small>";let i=o?"":s>=26?"\u51B0\u7BB1\u9580\uFF1F\u4E0D\u5B58\u5728\u7684\u3002\u88AB\u7AA9\u662F\u6696\u7684\uFF0C\u7F50\u982D\u662F\u6211\u7684\u3002\u55B5\uFF01":s>=21?"\u51B7\u98A8\u9032\u4F86\u4E00\u9EDE\u9EDE\uFF0C\u6211\u8E6D\u8E6D\u5C31\u6696\u4E86\u3002\u55B5\u3002":s>=16?"\u8033\u6735\u6DBC\u6DBC\u7684\u2026\u2026\u4F46\u9084\u6D3B\u8457\u3002\u55B5\u3002":"\u5DEE\u4E00\u9EDE\u5C31\u8B8A\u51B7\u51CD\u7117\u7C73\u3002\u55B5\u55DA\u3002";b0("endText").innerHTML=(o?`<b>\u6B7B\u56E0\uFF1A\u5BA4\u6EAB\u6389\u5230 11\xB0C</b>\u2014\u2014\u9580\u7D2F\u8A08\u958B\u4E86\u7D04 ${r.openTime.toFixed(1)} \u79D2\uFF0C\u51B7\u7A7A\u6C23\u628A\u5EDA\u623F\u704C\u6EFF\uFF0C\u7117\u7C73\u51CD\u6210\u51B0\u68D2\u3002<br>\u4E0B\u6B21\u9580\u4E00\u6296\u5C31\u5148\u95DC\uFF0C\u7F50\u982D\u7B49\u9580\u95DC\u597D\u518D\u64BF\u3002<br>`:i+"<br>")+`\u7830\u5730\u95DC\u9580 <b>${r.closes} \u6B21</b> \xB7 \u64BF\u5230\u7F50\u982D <b>${r.cansGot} \u9846</b> \xB7 \u9580\u7D2F\u8A08\u958B\u4E86 ${r.openTime.toFixed(1)} \u79D2`,b0("endOv").classList.remove("hidden")}T1(!o)},hud(){if(!b0("tempPill"))return;b0("tempPill").innerHTML=r.temp.toFixed(1)+"<small>\xB0C</small>",b0("tempPill").classList.toggle("danger",r.temp<16),b0("tempPill").classList.toggle("cold",r.temp>=16&&r.temp<21),b0("tempLabel").textContent=r.door==="open"?"\u51B7\u7A7A\u6C23\u704C\u9032\u4F86\uFF01\u5BA4\u6EAB\u5728\u6389\uFF01":r.door==="warn"?"\u9580\u5728\u6296\u2026\u2026\u8981\u958B\u4E86\uFF01":"\u5BA4\u6EAB\u30FB\u5B88\u4F4F\u5B83\uFF01",b0("timer").textContent=Math.ceil(r.timeLeft)+" \u79D2",b0("cans").textContent="\u7F50\u982D \xD7 "+r.cansGot;let o=b0("coldVig");o&&(o.style.opacity=r.door==="open"?"1":"0")},step(o){let s=r.door==="open"?1:r.door==="warn"?.08+Math.abs(Math.sin(r.elapsed*40))*.05:0;r.openness+=(s-r.openness)*Math.min(1,o*(r.door==="closed"?18:10)),r.shake>0&&(r.shake-=o),r.bubbleT>0&&(r.bubbleT-=o,r.bubbleT<=0&&b0("bubble")?.classList.remove("show"));let i=r.can;i&&(i.got?(i.got+=o*2.6,i.x+=(212-i.x)*o*7,i.y+=(476-i.y)*o*7,i.rot+=o*9,i.got>1&&(r.can=null)):(i.vy+=320*o,i.x+=i.vx*o,i.y+=i.vy*o,i.rot+=i.vx*o*.06,i.y>511&&(i.y=511,i.vy*=-.35,i.vx*=.82,Math.abs(i.vy)<18&&(i.vy=0)),i.x>168&&(i.x=168,i.vx*=-.4),i.rest+=o,i.rest>4.2&&(r.can=null))),r.state==="play"&&(r.elapsed+=o,r.timeLeft=Math.max(0,as-r.elapsed),r.door==="closed"&&r.elapsed>=r.nextWarnAt?(r.setDoor("warn"),r.warnEndsAt=r.elapsed+(.75-.3*r.difficulty())):r.door==="warn"&&r.elapsed>=r.warnEndsAt&&r.setDoor("open"),r.door==="open"&&(r.openTime+=o,r.temp-=o*(1.05+1*r.difficulty())),r.hud(),r.temp<=rs?(r.temp=rs,r.end(!0)):r.timeLeft<=0&&r.end(!1))}};return r.hud(),e.param("auto",!1)&&(r.state="play"),e.param("open",!1)&&(r.state="play",r.setDoor("open"),r.openness=1),r}var x0=null;function ex(e){let t=Xh({grid:K2,layers:na.stack.layers,stages:[V2,...H2.stages,Y2],view:[Vn,Yn],size:na.size,seed:na.seed}),n=Q2(e);x0=n;let a=tn({z:.3,emis:0,emisGI:0}),r=tn({z:.36,emis:22,emisGI:0}),o=tn({z:.34,emis:0,emisGI:0}),s=tn({z:.32,emis:34,emisGI:0});return{camera:n.cam,enter(){e.renderer.setEnvironment(X2),e.renderer.preloadPalette("plan"),e.setLayers(t),e.renderer.setAutoQuality?.(!0)},update(i){n.step(i)},time(i){n.start();for(let l=0,c=Math.round(i/qn);l<c;l++)n.step(qn)},render(i){let l=i.time,c=n.openness,f=n.shake>0?Math.round(Math.sin(l*90)*2*n.shake*4):0;i.batch.style(o),i.batch.ellipse(214+f,523,46,15,0,12734494),i.batch.ellipse(214+f,518,42,13,0,14964509),i.batch.ellipse(214+f,516,34,10,0,15889966);let h=24+f,u=72,d=136,p=396,g=Math.max(10,Math.round(d*(1-c*.88))),y=Math.round(c*14);i.batch.style(a),i.batch.quad(h,u+y,h+g,u,h+g,u+p,h,u+p-y,va[2]),i.batch.quad(h+4,u+y+4,h+g-3,u+4,h+g-3,u+p-4,h+4,u+p-y-4,va[3]);let M=u+Math.round(p*.34);if(i.batch.rect(h+3,M,Math.max(4,g-6),4,va[1]),g>26){i.batch.rect(h+g-12,u+175,6,107,va[0]),i.batch.rect(h+g-11,u+180,3,40,16765503);let E=[[.22,.52,16765503],[.4,.64,16739229],[.24,.78,8376575],[.55,.2,14964509]];for(let[C,F,H]of E)i.batch.ellipse(h+Math.round(g*C),u+Math.round(p*F),5,5,0,H)}i.batch.style(s);let S=2+Math.round(c*10);if(i.batch.rect(h+g,u+6,S,p-12,14677247),c>.25)for(let E=0;E<14;E++){let C=(l*.35+E*.173)%1,F=Math.round(h+g+14+C*120),H=Math.round(140+E*61%327+Math.sin(l*2+E)*4+C*46),j=3+Math.round(C*6);i.batch.ellipse(F,H,j,Math.max(2,j>>1),0,E%3?8366280:11062248)}let x=n.can;if(x){let E=x.got?Math.max(.3,1-x.got*.7):1,C=Math.round(15*E),F=Math.round(19*E);i.batch.style(r),i.batch.rect(Math.round(x.x-C/2),Math.round(x.y-F/2),C,F,_a[1]),i.batch.rect(Math.round(x.x-C/2),Math.round(x.y-F/2),Math.max(2,C>>2),F,_a[3]),i.batch.ellipse(Math.round(x.x),Math.round(x.y-F/2),C/2,3,0,_a[3]),i.batch.rect(Math.round(x.x-C/2),Math.round(x.y-3*E),C,Math.round(7*E),15228164)}let m=n.door==="open"?Math.round(Math.sin(l*55)*1.4):0;zr.pose.mode="sit",zr.pose.turn=-1,zr.pose.tail=Math.sin(l*2.4)*.7,zr.pose.head=n.door==="warn"?.5:n.door==="open"?-.3:.15+Math.sin(l*.9)*.1,zr.build(),zr.draw(i,192+m+f,521,g0.ACTOR,"jumi");let b=n.door==="warn"?.5+Math.abs(Math.sin(l*34))*.9:1,w=(.38+c*1.15)*b;i.addLight({x:96,y:270,color:Jn(12577535),intensity:w,radius:165+c*125,kind:"point"}),i.addLight({x:222,y:98,color:Jn(9419007),intensity:.45,radius:130,kind:"point"}),i.addLight({x:247,y:330,color:Jn(16757611),intensity:.34,radius:115,kind:"point"})},inspect(){return{state:n.state,door:n.door,openness:+n.openness.toFixed(2),temp:+n.temp.toFixed(1),timeLeft:Math.ceil(n.timeLeft),closes:n.closes,cans:n.cansGot,openTime:+n.openTime.toFixed(1),can:!!n.can,warnings:[...na.warnings],regions:na.regions.length}},boxes(){return[{name:"jumi",role:"hero",x:184,y:450,w:64,h:72},{name:"fridge-door",x:24,y:72,w:136,h:396}]}}}var Or=document.getElementById("view");function L1(){let e=Or.getBoundingClientRect();return Math.max(.1,Math.min(e.width/Vn,e.height/Yn))}var fc=await y1({canvas:Or,width:Vn,height:Yn,seed:na.seed,scenes:{level:ex},initial:"level",input:{preset:"platformer"},rendererOptions:{depth:na.stack.depth,quality:"low",letterbox:[.04,.06,.14],scale:L1()},audio:{manifest:{},storageKey:"fridge-door.audio"}}),E1=globalThis.__px;E1&&(E1.lights=()=>[{name:"fridge-cold",x:96,y:270,emis:125}]);fc.start();Or.focus();var os=()=>fc.renderer.setScale(L1());addEventListener("resize",os);addEventListener("orientationchange",()=>setTimeout(os,60));window.visualViewport?.addEventListener("resize",os);os();b0("stage").addEventListener("pointerdown",e=>{if(!x0||x0.state!=="play"||e.target.closest(".overlay"))return;let t=Or.getBoundingClientRect();x0.tap((e.clientX-t.left)/t.width*Vn,(e.clientY-t.top)/t.height*Yn)});window.addEventListener("keydown",e=>{(e.code==="Space"||e.code==="Enter")&&(e.preventDefault(),x0?.state==="play"?x0.closeDoor():x0?.start())});b0("startBtn")?.addEventListener("click",()=>x0.start());b0("againBtn")?.addEventListener("click",()=>x0.start());b0("shareBtn")?.addEventListener("click",async()=>{let t=`\u51B0\u7BB1\u9580\u8981\u958B\u4E86\uFF01\u6211\u5E6B\u7117\u7C73\u5B88\u4F4F ${Math.max(rs,x0.temp).toFixed(1)}\xB0C\u3001\u7830\u5730\u95DC\u9580 ${x0.closes} \u6B21\u3001\u64BF\u5230 ${x0.cansGot} \u9846\u7F50\u982D${x0.lastWin?"":"\uFF0C\u6700\u5F8C\u51CD\u6210\u51B0\u68D2"}\u3002\u4F60\u5B88\u5F97\u4F4F\u55CE\uFF1F\u55B5\uFF01`,n="https://jumi-games.pages.dev/games/fridge-door/?utm_source=share&utm_medium=endcard&utm_campaign=fridge-door";try{if(window.JumiShare){let a=await JumiShare.share({text:t,medium:"endcard",campaign:"fridge-door"});sc(a==="cancelled"?"\u6C92\u5206\u4EAB\u4E5F\u6C92\u95DC\u4FC2":"\u6230\u5831\u9001\u51FA\u53BB\u4E86")}else navigator.share?await navigator.share({title:"\u51B0\u7BB1\u9580\u95DC\u597D\uFF01",text:t,url:n}):(await navigator.clipboard.writeText(t+" "+n),sc("\u6230\u5831\u8907\u88FD\u597D\u4E86"))}catch(a){a?.name!=="AbortError"&&sc("\u5206\u4EAB\u5931\u6557\uFF0C\u518D\u8A66\u4E00\u6B21")}});function sc(e){let t=b0("toast");t&&(t.textContent=e,t.classList.add("show"),setTimeout(()=>t.classList.remove("show"),1800))}window.__fridge={start:()=>x0.start(),tap:(e,t)=>x0.tap(e,t),state:()=>x0&&{state:x0.state,door:x0.door,openness:+x0.openness.toFixed(2),temp:+x0.temp.toFixed(1),closes:x0.closes,cans:x0.cansGot,timeLeft:Math.ceil(x0.timeLeft),openTime:+x0.openTime.toFixed(1),viewFill:Or.getBoundingClientRect().width?+(fc.renderer.layout.w/Or.getBoundingClientRect().width).toFixed(3):0,endText:document.getElementById("endText")?.textContent||""}};
