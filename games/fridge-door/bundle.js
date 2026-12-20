var Pd=Object.defineProperty;var Ye=(t,e,n)=>()=>{if(n)throw n[0];try{return t&&(e=t(t=0)),e}catch(a){throw n=[a],a}};var Cd=(t,e)=>{for(var n in e)Pd(t,n,{get:e[n],enumerable:!0})};function Ji(t,e,n){t=Math.max(1,Math.round(+t||0)),e=Math.max(1,Math.round(+e||0));let a=n!==void 0&&n>0?+n:Math.min(t,e)/360,r=`${t}x${e}@${a}`,o=Qi.get(r);if(o)return o;let s=t*e/230400;return o=Object.freeze({w:t,h:e,k:a,area:s,px:(i,l=1)=>i===0?0:Math.sign(i)*Math.max(l,Math.round(Math.abs(i)*a)),len:i=>i*a,count:(i,l=1)=>Math.max(l,Math.round(i*s)),fx:i=>Math.round(i*t),fy:i=>Math.round(i*e)}),Qi.size>64&&Qi.clear(),Qi.set(r,o),o}function ts(t,e,n){let a=Ji(t,e,n);if(!sa[1]&&sa[0]>0&&a.k!==1&&!sa[2]){sa[2]=1;let r=`setFrame(${a.w}, ${a.h}): the frame was asked ${sa[0]} time(s) before it was set, and answered 640 \xD7 360 (unit 1): whatever was built then (kits, figures, feel tables at a module's top level) took its size DEFAULTS at that size and keeps them; this frame's unit is ${Math.round(a.k*1e3)/1e3}. Call setFrame(w, h) FIRST in the module (createApp calls it too, but only when it runs)`;jd.push(r),typeof console<"u"&&console.warn(`[pixelcore] ${r}`)}return sa[1]=1,Bn=a,Bn}function Fn(){return sa[1]||sa[0]++,Bn}function kc(){return Bn}function de(t){if(t==null)return sa[1]||sa[0]++,Bn;if(typeof t=="number")return t>0?Ji(Bn.w,Bn.h,t):Bn;if(Array.isArray(t)||ArrayBuffer.isView(t)){let e=t;return e.length>=2&&e[0]>0&&e[1]>0?k0(e[0],e[1]):Bn}if(typeof t!="object"&&typeof t!="function")return Bn;if(typeof t.px=="function"&&typeof t.k=="number")return t;if(t.unit!==void 0&&t.unit!==null&&t.unit!==t&&typeof t.unit!="function"){let e=t.unit;if(typeof e!="number"||e>0)return de(e)}return t.view&&t.view!==t&&typeof t.view=="object"&&t.view.length>=2?de(t.view):t.viewW>0&&t.viewH>0?k0(t.viewW,t.viewH):typeof t.width=="number"&&typeof t.height=="number"&&t.width>0&&t.height>0&&t.albedo===void 0?k0(t.width,t.height):(sa[1]||sa[0]++,Bn)}function $e(t,e){return!(t>0)||!(e>0)?(sa[1]||sa[0]++,Bn.k):t===Bn.w&&e===Bn.h?Bn.k:Math.min(t,e)/360}function sr(t,e,n,a){let r=de(n),o=r.k,s={...t};if(o===1)return s;for(let i of e){let l=s[i];typeof l=="number"?s[i]=l*o:Array.isArray(l)&&(s[i]=l.map(c=>typeof c=="number"?c*o:c))}if(a)for(let i of a){let l=s[i];typeof l=="number"?s[i]=r.px(l):Array.isArray(l)&&(s[i]=l.map(c=>typeof c=="number"?r.px(c):c))}return s}var Qi,Bn,sa,jd,k0,ne=Ye(()=>{Qi=new Map;Bn=Ji(640,360),sa=new Int32Array(3),jd=[];k0=(t,e)=>Math.round(t)===Bn.w&&Math.round(e)===Bn.h?Bn:Ji(t,e)});function Nc(t){let e=t.getContext("webgl2",{alpha:!1,antialias:!1,depth:!1,stencil:!1,premultipliedAlpha:!1,preserveDrawingBuffer:!1,powerPreference:"high-performance",desynchronized:!0});if(!e)throw new Error("WebGL2 is required but not available");let n=e.getExtension("EXT_color_buffer_float"),a=e.getExtension("EXT_color_buffer_half_float"),r=e.getExtension("OES_texture_float_linear"),o=e.getExtension("WEBGL_debug_renderer_info"),s={floatTargets:!!(n||a),floatLinear:!!r,maxTextureSize:e.getParameter(e.MAX_TEXTURE_SIZE),maxDrawBuffers:e.getParameter(e.MAX_DRAW_BUFFERS),renderer:String(o?e.getParameter(o.UNMASKED_RENDERER_WEBGL):e.getParameter(e.RENDERER)),software:!1,timerExt:e.getExtension("EXT_disjoint_timer_query_webgl2")};return s.software=/swiftshader|llvmpipe|softpipe|software|basic render/i.test(s.renderer),e.pixelStorei(e.UNPACK_ALIGNMENT,1),e.pixelStorei(e.PACK_ALIGNMENT,1),Dc(e),{gl:e,caps:s}}function Dc(t){let e=rs.get(t);if(e)return e.bytes=0,e.sizes=new WeakMap,e.kinds.clear(),e;let n=e={bytes:0,sizes:new WeakMap,kinds:new Map};rs.set(t,n);let a=r=>{let o=t[r].bind(t);try{t[r]=s=>{if(s){let i=n.sizes.get(s);if(i){n.bytes-=i.b,n.sizes.delete(s);let l=n.kinds.get(i.k);l&&(l.n--,l.bytes-=i.b,l.n<=0&&n.kinds.delete(i.k))}}o(s)}}catch{}};return a("deleteTexture"),a("deleteRenderbuffer"),n}function Gd(t,e){switch(e){case t.RGBA16F:case t.RGBA16UI:case t.RGBA16I:return 8;case t.RGBA32F:return 16;case t.R8:return 1;case t.RG8:case t.R16F:return 2;case t.RGB8:return 3;default:return 4}}function Pc(t,e,n,a){let r=rs.get(t)||Dc(t);r.sizes.set(e,{b:n,k:a}),r.bytes+=n;let o=r.kinds.get(a);o?(o.n++,o.bytes+=n):r.kinds.set(a,{n:1,bytes:n})}function $d(t,e){switch(e){case t.RGBA8:return"RGBA8";case t.RGBA16F:return"RGBA16F";case t.RGBA16UI:return"RGBA16UI";case t.RG8:return"RG8";case t.R8:return"R8";case t.RG16F:return"RG16F";case t.R16F:return"R16F";case t.RGBA32F:return"RGBA32F";case t.R11F_G11F_B10F:return"R11F_G11F_B10F";case t.RGB8:return"RGB8";default:return"0x"+e.toString(16)}}function Cc(t){let e=rs.get(t);return e?e.bytes:0}function Ee(t,e,n,a="program"){let r=Oc(t,t.VERTEX_SHADER,e,a+".vs"),o=Oc(t,t.FRAGMENT_SHADER,n,a+".fs"),s=t.createProgram();if(t.attachShader(s,r),t.attachShader(s,o),t.linkProgram(s),!t.getProgramParameter(s,t.LINK_STATUS)){let h=t.getProgramInfoLog(s);throw t.deleteProgram(s),new Error(`[gl] link failed for ${a}: ${h}`)}t.deleteShader(r),t.deleteShader(o);let i={},l={},c=t.getProgramParameter(s,t.ACTIVE_UNIFORMS);for(let h=0;h<c;h++){let d=t.getActiveUniform(s,h);if(!d)continue;let m=d.name.replace(/\[0\]$/,""),g=t.getUniformLocation(s,d.name);i[m]=g,l[m]=Hd(t,d.type,d.size,g)}let f={},u=t.getProgramParameter(s,t.ACTIVE_ATTRIBUTES);for(let h=0;h<u;h++){let d=t.getActiveAttrib(s,h);d&&(f[d.name]=t.getAttribLocation(s,d.name))}return{program:s,loc:i,attr:f,use(){t.useProgram(s)},set(h){for(let d in h){let m=l[d];m&&m(h[d])}}}}function Bc(t,e){Uc.set(t,e||"")}function Oc(t,e,n,a){let r=t.createShader(e),o=Uc.get(t);if(o){let s=/^\s*#version[^\n]*\n/.exec(n);s&&(n=s[0]+o+(o.endsWith(`
`)?"":`
`)+n.slice(s[0].length))}if(t.shaderSource(r,n),t.compileShader(r),!t.getShaderParameter(r,t.COMPILE_STATUS)){let s=t.getShaderInfoLog(r)||"",i=n.split(`
`).map((l,c)=>String(c+1).padStart(4)+": "+l).join(`
`);throw t.deleteShader(r),new Error(`[gl] compile failed for ${a}:
${s}
${i}`)}return r}function Hd(t,e,n,a){let r=n>1;switch(e){case t.FLOAT:return r?o=>t.uniform1fv(a,o):o=>t.uniform1f(a,o);case t.FLOAT_VEC2:return o=>t.uniform2fv(a,o);case t.FLOAT_VEC3:return o=>t.uniform3fv(a,o);case t.FLOAT_VEC4:return o=>t.uniform4fv(a,o);case t.INT:case t.BOOL:return r?o=>t.uniform1iv(a,o):o=>t.uniform1i(a,o);case t.INT_VEC2:case t.BOOL_VEC2:return o=>t.uniform2iv(a,o);case t.INT_VEC3:case t.BOOL_VEC3:return o=>t.uniform3iv(a,o);case t.INT_VEC4:case t.BOOL_VEC4:return o=>t.uniform4iv(a,o);case t.FLOAT_MAT2:return o=>t.uniformMatrix2fv(a,!1,o);case t.FLOAT_MAT3:return o=>t.uniformMatrix3fv(a,!1,o);case t.FLOAT_MAT4:return o=>t.uniformMatrix4fv(a,!1,o);case t.SAMPLER_2D:case t.SAMPLER_3D:case t.SAMPLER_2D_ARRAY:case t.INT_SAMPLER_2D:case t.UNSIGNED_INT_SAMPLER_2D:{let o=e===t.SAMPLER_3D?t.TEXTURE_3D:e===t.SAMPLER_2D_ARRAY?t.TEXTURE_2D_ARRAY:t.TEXTURE_2D;return s=>{if(typeof s=="number"){t.uniform1i(a,s);return}t.activeTexture(t.TEXTURE0+s.unit),t.bindTexture(s.target||o,s.tex),t.uniform1i(a,s.unit)}}default:return()=>{throw new Error("[gl] unsupported uniform type 0x"+e.toString(16))}}}function Je(t,e){let n=t.createTexture(),a=e.depth?t.TEXTURE_3D:t.TEXTURE_2D,r=e.internalFormat??t.RGBA8,o=e.format??t.RGBA,s=e.type??t.UNSIGNED_BYTE,i=e.filter??t.NEAREST,l=e.wrap??t.CLAMP_TO_EDGE;return t.bindTexture(a,n),e.depth?(t.texImage3D(a,0,r,e.width,e.height,e.depth,0,o,s,e.data??null),t.texParameteri(a,t.TEXTURE_WRAP_R,l)):t.texImage2D(a,0,r,e.width,e.height,0,o,s,e.data??null),t.texParameteri(a,t.TEXTURE_MIN_FILTER,i),t.texParameteri(a,t.TEXTURE_MAG_FILTER,i),t.texParameteri(a,t.TEXTURE_WRAP_S,l),t.texParameteri(a,t.TEXTURE_WRAP_T,l),Pc(t,n,e.width*e.height*(e.depth||1)*Gd(t,r),`${e.width}x${e.height}${e.depth?"x"+e.depth:""} ${$d(t,r)}`),n}function ye(t,e){let n=e.attachments??[{}],a=t.createFramebuffer();t.bindFramebuffer(t.FRAMEBUFFER,a);let r=n.map((l,c)=>{let f=Je(t,{width:e.width,height:e.height,...l});return t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+c,t.TEXTURE_2D,f,0),f}),o=null;e.depth&&(o=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,o),t.renderbufferStorage(t.RENDERBUFFER,t.DEPTH_COMPONENT24,e.width,e.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.RENDERBUFFER,o),o&&Pc(t,o,e.width*e.height*4,`${e.width}x${e.height} depth`));let s=t.checkFramebufferStatus(t.FRAMEBUFFER);if(s!==t.FRAMEBUFFER_COMPLETE)throw new Error("[gl] framebuffer incomplete: 0x"+s.toString(16));t.bindFramebuffer(t.FRAMEBUFFER,null);let i=r.map((l,c)=>t.COLOR_ATTACHMENT0+c);return{fbo:a,tex:r,depth:o,width:e.width,height:e.height,bind(){t.bindFramebuffer(t.FRAMEBUFFER,a),t.viewport(0,0,e.width,e.height),t.drawBuffers(i)},dispose(){t.deleteFramebuffer(a),r.forEach(l=>t.deleteTexture(l)),o&&t.deleteRenderbuffer(o)}}}function Ie(t){t.bindVertexArray(null),t.drawArrays(t.TRIANGLES,0,3)}function Oa(t,e){return e.floatTargets?{internalFormat:t.RGBA16F,format:t.RGBA,type:t.HALF_FLOAT}:{internalFormat:t.RGBA8,format:t.RGBA,type:t.UNSIGNED_BYTE}}function jc(t,e){let a=e.timerExt,r={},o=[],s=[],i=[],l=null;return{results:r,get pendingCount(){return s.length},get poolSize(){return o.length},begin(c){if(!a||l||s.length>=64)return;let f=o.length?o.pop():t.createQuery();if(!f)return;t.beginQuery(a.TIME_ELAPSED_EXT,f),l=f;let u=i.length?i.pop():{name:"",q:null};u.name=c,u.q=f,s.push(u)},end(){!a||!l||(t.endQuery(a.TIME_ELAPSED_EXT),l=null)},poll(){if(!a||s.length===0)return r;let c=t.getParameter(a.GPU_DISJOINT_EXT),f=0;for(let u=0;u<s.length;u++){let h=s[u],d=h.q;d!==l&&t.getQueryParameter(d,t.QUERY_RESULT_AVAILABLE)?(c||(r[h.name]=t.getQueryParameter(d,t.QUERY_RESULT)/1e6),o.push(d),h.q=null,i.push(h)):s[f++]=h}return s.length=f,r},dispose(){l&&(t.endQuery(a.TIME_ELAPSED_EXT),l=null);for(let c of s)c.q&&t.deleteQuery(c.q);for(let c of o)t.deleteQuery(c);s.length=0,o.length=0,i.length=0}}}var rs,je,Uc,Vn=Ye(()=>{rs=new WeakMap;je=`#version 300 es
precision highp float;
out vec2 v_uv;
void main() {
  vec2 p = vec2(float((gl_VertexID << 1) & 2), float(gl_VertexID & 2));
  v_uv = p;
  gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0);
}`;Uc=new WeakMap});function Wr(t){if(typeof t=="number"){if(!(t>=0&&t<32))throw new RangeError(`materialId: id ${t} is outside 0..31`);return t|0}if(!t)return 0;let e=os(t.receive,1,2),n=os(t.gloss,0,1),a=os(t.transl,0,1),r=os(t.reflect,0,1),o=e+n*64+a*64*32+r*64*32*32+(t.unlit?2048*32*32:0),s=Xc.get(o);if(s!==void 0)return s;if(Wo>=32)throw new RangeError("materialId: more than 32 distinct materials (light props are held in 1/16 steps: merge the ones that differ by less)");let i=Wo++,l=i*8;return lr[l]=e/Hr,lr[l+1]=n/Hr,lr[l+2]=a/Hr,lr[l+3]=r/Hr,lr[l+4]=t.unlit?1:0,Xc.set(o,i),Gc++,i}function $c(){for(let t=1;t<Wo;t++)if(lr[t*8+4]>.5)return!0;return!1}function L0(t=new Uint8Array(256)){for(let e=0;e<32;e++){let n=e*8,a=lr,r=e<Wo;t[e*4]=Math.round((r?a[n]:1)*112),t[e*4+1]=Math.round(a[n+1]*255),t[e*4+2]=Math.round(a[n+2]*255),t[e*4+3]=Math.round(a[n+3]*255);let o=(32+e)*4;t[o]=a[n+4]>.5?255:0,t[o+1]=0,t[o+2]=0,t[o+3]=0}return t}var qc,lr,Hr,Xc,Wo,Gc,os,is,F0,cr=Ye(()=>{qc=2.2767857142857144,lr=new Float32Array(256);lr[0]=1;Hr=16,Xc=new Map([[Hr,0]]),Wo=1,Gc=1,os=(t,e,n)=>{let a=t==null?e:+t;return Math.max(0,Math.min(n*Hr,Math.round((a===a?a:e)*Hr)))};is=()=>Wo,F0=()=>Gc});function Yo(t=Vo,e={}){let n=[];for(let b of Object.keys(t)){let w=t[b];if(!w||typeof w.z!="number"||!(w.z>0&&w.z<=1))throw new Error(`depth band ${b}: z must be in (0, 1]`);n.push({name:b,z:w.z,parallax:typeof w.parallax=="number"?w.parallax:1})}for(let b of Wd)if(!n.some(w=>w.name===b))throw new Error(`depth model needs a ${b} band`);n.sort((b,w)=>b.z-w.z);let a={},r={};for(let b of n)a[b.name]=b.z,r[b.name]=b.parallax;let o=a.WALL,s=a.FRONT,i=n.filter(b=>b.z>o&&b.parallax!==1&&b.z<.97),l=n.filter(b=>b.z>=.97),c=i.length?i[i.length-1].z:o,f=(b,w)=>(b+w)/2,u=e.bgStart??(i.length?f(o,i[0].z):f(o,1)),h=i.length>1?f(i[0].z,i[1].z):2,d=i.length>2?f(i[1].z,i[2].z):2,m=[];for(let b=0;b<n.length;b++){let w=n[b],E=n[b+1];if(!E){m.push([1/0,w.parallax]);break}E.parallax!==w.parallax&&m.push([f(w.z,E.z),w.parallax])}let g=b=>{for(let[w,E]of m)if(b<w)return E;return m[m.length-1][1]},y=En(m[m.length-1][1]);for(let b=m.length-2;b>=0;b--)y=`(z) < ${En(m[b][0])} ? ${En(m[b][1])} : ${y}`;let M={playMin:e.playMin??s-.05,playMax:e.playMax??o,behind:e.behind??o+.02,frameZ:e.frameZ??.18,fullFg:e.fullFg??s-.02,skyZ:e.skyZ??.97,airZ:e.airZ??.5,tol:e.tol??.045},S=Math.round(a.HERO*255),x=Math.round(a.ACTOR*255),p=[`#define Z_FRONT ${En(s)}`,`#define Z_WALL ${En(o)}`,`#define Z_FAR ${En(c)}`,`#define Z_SURFACE ${En(a.SURFACE)}`,`#define PLAY_Z_MIN ${En(M.playMin)}`,`#define PLAY_Z_MAX ${En(M.playMax)}`,`#define Z_BEHIND ${En(M.behind)}`,`#define Z_FRAME ${En(M.frameZ)}`,`#define Z_FULL_FG ${En(M.fullFg)}`,`#define Z_BG_START ${En(u)}`,`#define Z_BG_SPLIT1 ${En(h)}`,`#define Z_BG_SPLIT2 ${En(d)}`,`#define Z_AIR ${En(M.airZ)}`,`#define CLS_TOL ${En(M.tol)}`,`#define ZB_ACTOR_MIN ${En(S-1)}`,`#define ZB_ACTOR_MAX ${En(x+1)}`,`#define ZB_HERO_MAX ${En(S+1.5)}`,`#define PARALLAX_OF(z) (${y})`].join(`
`)+`
`;return Object.freeze({Z:Object.freeze(a),PARALLAX:Object.freeze(r),bands:Object.freeze(n),...M,bgStart:u,bgSplit1:h,bgSplit2:d,far:c,zToByte:cn,byteToZ:Vd,parallaxOf:g,glsl:p,parallaxGlsl:y})}var Vo,Wd,En,fr,cn,Vd,hn,bn,yx,Mx,wx,on=Ye(()=>{Vo=Object.freeze({NEAR:{z:.06,parallax:1.25},FORE:{z:.14,parallax:1.1},FRONT:{z:.3},HERO:{z:.36},ACTOR:{z:.38},SURFACE:{z:.42},PROP:{z:.46},WALL:{z:.56},BG1:{z:.68,parallax:.75},BG2:{z:.8,parallax:.5},BG3:{z:.92,parallax:.25},SKY:{z:1,parallax:.05}}),Wd=["FRONT","HERO","ACTOR","SURFACE","WALL"],En=t=>Number.isInteger(t)?t.toFixed(1):String(t),fr=.97,cn=t=>Math.max(1,Math.min(255,Math.round(t*255))),Vd=t=>t/255;hn=Yo(),bn=hn.Z,yx=hn.PARALLAX,Mx=hn.playMin,wx=hn.playMax});var Ln,ss,Na,zr,ls,cs,ur,fs,Da=Ye(()=>{Ln=`#version 300 es
precision highp float;
precision highp int;
precision highp sampler2D;
precision mediump sampler3D;
`,ss=`
// depth defines: see depth.js (Z_FRONT, Z_WALL, PLAY_Z_MIN, PLAY_Z_MAX, \u2026)
`,Na=`
vec3 srgbToLinear(vec3 c) {
  return mix(c / 12.92, pow((c + 0.055) / 1.055, vec3(2.4)), step(vec3(0.04045), c));
}
vec3 linearToSrgb(vec3 c) {
  c = max(c, vec3(0.0));
  return mix(c * 12.92, 1.055 * pow(c, vec3(1.0 / 2.4)) - 0.055, step(vec3(0.0031308), c));
}
float luma(vec3 c) { return dot(c, vec3(0.2126, 0.7152, 0.0722)); }
`,zr=`
const int BAYER4[16] = int[16](0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5);
float bayer4(ivec2 p) { return (float(BAYER4[(p.y & 3) * 4 + (p.x & 3)]) + 0.5) / 16.0; }
`,ls=`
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
`,cs=`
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
`,ur=`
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
`,fs=`
vec2 homeView(vec2 lp, vec2 par, vec2 range, out vec2 homeCam) {
  homeCam = clamp((lp - VIEW_HALF) / max(par, vec2(1.0e-3)), vec2(0.0), range);
  return lp - homeCam * par;
}
`});var I0,Hc,us,hs,ds,Wc,O0,N0,Vc,Yc,Kc,Zc=Ye(()=>{Da();I0=0,Hc=1,us=2,hs=3,ds=4,Wc=5,O0=6,N0=7,Vc=`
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
`,Kc=`${Ln}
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
${cs}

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
`});function na(t){let e={...t},n=0;t.z!==void 0&&(n|=Mo,e._zb=cn(t.z)),t.occ!==void 0&&(n|=ti,e._occ=go(t.occ)),t.emis!==void 0&&(n|=ei,e._emis=go(t.emis)),t.shade!==void 0&&(n|=ni,e._shade=t.shade==="round"?1:t.shade==="bevel"?2:0),t.outline!==void 0&&(n|=ai,e._outline=t.outline===null||t.outline===!1||t.outline<0?-1:t.outline|0);let a=t1(t);return a!==-2&&(n|=ri,e._egi=a),t.mat!==void 0&&(n|=oi,e._mat=Wr(t.mat)),e._m=n,Object.freeze(e)}var Yd,xs,Ko,po,Zo,Kd,D0,Rr,wo,la,go,Zd,Qd,xo,Qo,Ma,Jo,ms,hr,wa,dr,ps,mr,yo,Fr,Qc,Jd,t1,Mo,ti,ei,ni,ai,ri,oi,P0,Vr,ys,Yn=Ye(()=>{cr();Vn();on();Zc();Yd=cn(bn.ACTOR),xs=12,Ko=xs*4,po=64<<16,Zo=8388608,Kd=16<<24,D0=32<<24,Rr=.75,wo=6,la=(t,e)=>t>>16&255|t&65280|(t&255)<<16|e<<24,go=t=>t===!0?255:t<0?0:t>255?255:t|0,Zd=t=>{let e=t.z;return e!==void 0?cn(e):-1},Qd=t=>{let e=t.emis;return e!==void 0?go(e):-1},xo=new Float64Array(2),Qo=0,Ma=1,Jo=2,ms=3,hr=4,wa=5,dr=6,ps=7,mr=8,yo=9,Fr=10,Qc=14,Jd=t=>1+Math.round((t<0?0:t>255?255:t)*Qc/255),t1=t=>t.emisGI!==void 0?t.emisGI===null||t.emisGI===!1||t.emisGI<0?-1:t.emisGI>255?255:t.emisGI|0:t.noGI!==void 0?t.noGI?0:-1:-2,Mo=1,ti=2,ei=4,ni=8,ai=16,ri=32,oi=64;P0=class{constructor(e){this._m=0,this._zb=0,this._occ=0,this._emis=0,this._shade=0,this._outline=-1,this._egi=-1,this._mat=0,this._v=new Float64Array(3),this._sh="flat",this._ol=null,this._eg=null,e&&(e.z!==void 0&&(this.z=e.z),e.occ!==void 0&&(this.occ=e.occ),e.emis!==void 0&&(this.emis=e.emis),e.shade!==void 0&&(this.shade=e.shade),e.outline!==void 0&&(this.outline=e.outline),e.mat!==void 0&&(this.mat=e.mat),e.emisGI!==void 0?this.emisGI=e.emisGI:e.noGI!==void 0&&(this.noGI=e.noGI))}get z(){return this._m&Mo?this._v[0]:void 0}set z(e){if(e===void 0){this._m&=~Mo;return}this._m|=Mo,this._v[0]=e,this._zb=cn(e)}get zb(){return this._zb}set zb(e){this._m|=Mo,this._zb=e|0,this._v[0]=(e|0)/255}get mat(){return this._m&oi?this._mat:void 0}set mat(e){if(e===void 0){this._m&=~oi;return}this._m|=oi,this._mat=Wr(e)}get occ(){return this._m&ti?this._v[1]:void 0}set occ(e){if(e===void 0){this._m&=~ti;return}this._m|=ti,this._v[1]=e===!0?255:+e,this._occ=go(e)}get emis(){return this._m&ei?this._v[2]:void 0}set emis(e){if(e===void 0){this._m&=~ei;return}this._m|=ei,this._v[2]=e===!0?255:+e,this._emis=go(e)}get shade(){return this._m&ni?this._sh:void 0}set shade(e){if(e===void 0){this._m&=~ni;return}this._m|=ni,this._sh=e,this._shade=e==="round"?1:e==="bevel"?2:0}get outline(){return this._m&ai?this._ol:void 0}set outline(e){if(e===void 0){this._m&=~ai;return}this._m|=ai,this._ol=e,this._outline=e===null||e===!1||e<0?-1:e|0}get emisGI(){return this._m&ri?this._eg:void 0}set emisGI(e){if(e===void 0){this._m&=~ri;return}this._m|=ri,this._eg=e,this._egi=e===null||e===!1||e<0?-1:e>255?255:e|0}get noGI(){}set noGI(e){e!==void 0&&(this.emisGI=e?0:null)}},Vr=t=>new P0(t),ys=class{constructor(e=4096){this._cap=e,this._defZB=Yd,this._buf=new ArrayBuffer(e*Ko),this._f=new Float32Array(this._buf),this._u=new Uint32Array(this._buf),this.count=0,this.lastCount=0,this._scratch=new Float32Array(256),this._sx=new Float32Array(128),this._sy=new Float32Array(128),this._sw=new Float64Array(128),this._lb=new Float64Array(wo*64),this.hasEmissive=!1,this._uploaded=0,this._s=new Int32Array(12),this._s[hr]=-1,this._s[mr]=-1,this.resetStyle(),this._gl=null,this._prog=null,this._vao=null,this._vbo=null}get defaultZ(){return this._defZB/255}set defaultZ(e){this._defZB=cn(e)}resetStyle(){return this._s[Qo]=this._defZB,this._s[ps]=0,this._s[Jo]=0,this._s[ms]=0,this._s[hr]=-1,this._s[mr]=-1,this._s[yo]=0,this._restyle(),this}style(e){let n=e._m;if(n!==void 0){let f=e;return n&Mo&&(this._s[Qo]=f._zb),n&ti&&(this._s[ps]=f._occ),n&ei&&(this._s[Jo]=f._emis),n&ni&&(this._s[ms]=f._shade),n&ai&&(this._s[hr]=f._outline),n&ri&&(this._s[mr]=f._egi),n&oi&&(this._s[yo]=f._mat),this._restyle(),this}let a=e,r=this._s,o=a.occ,s=a.shade,i=a.outline,l=a.emisGI;if("z"in a){let f=Zd(a);f>=0&&(r[Qo]=f)}if(o!==void 0&&(r[ps]=go(o)),"emis"in a){let f=Qd(a);f>=0&&(r[Jo]=f)}if(s!==void 0&&(r[ms]=s==="round"?1:s==="bevel"?2:0),i!==void 0&&(r[hr]=i===null||i===!1||i<0?-1:i),l!==void 0)r[mr]=l===null||l===!1||l<0?-1:l>255?255:l|0;else{let f=a.noGI;f!==void 0&&(r[mr]=f?0:-1)}let c=a.mat;return c!==void 0&&(r[yo]=Wr(c)),this._restyle(),this}styleZ(e,n){return this.style(e),this._s[Qo]=n|0,this._restyle(),this}_restyle(){this._s[Ma]=this._s[mr]>=0?Jd(this._s[mr]):this._s[ps],this._s[wa]=(this._s[Qo]|this._s[Jo]<<8|this._s[ms]<<20|(this._s[hr]>=0?po:0))>>>0,this._s[Fr]=this._s[yo]<<24,this._s[dr]=this._s[hr]>=0?la(this._s[hr],this._s[yo]>0?this._s[yo]:255):this._s[Fr]}_next(){return this.count===this._cap&&this._grow(),(this._s[mr]<0?this._s[Jo]!==0:this._s[mr]>0)&&(this.hasEmissive=!0),this.count++*xs}_grow(){let e=this._cap*2,n=new ArrayBuffer(e*Ko);new Uint32Array(n).set(this._u),this._buf=n,this._f=new Float32Array(n),this._u=new Uint32Array(n),this._cap=e}hash(){let e=this._u,n=this.count*xs,a=2166136261^this.count,r=0;for(let o=0;o<n;o++){let s=e[o];a=Math.imul(a^s,16777619),r=r+Math.imul(s^o,2654435761)|0}return(a^r>>>7^Math.imul(r,2246822507))&1073741823}clear(){return this.count=0,this.hasEmissive=!1,this}rect(e,n,a,r,o,s=0){if(a<0&&(e+=a,a=-a),r<0&&(n+=r,r=-r),a===0||r===0)return this;let i=this._next(),l=this._f,c=this._u;return s===0?(l[i]=e,l[i+1]=n,l[i+2]=e+a,l[i+3]=n+r,l[i+4]=0,l[i+5]=0,l[i+6]=0,l[i+7]=0,c[i+9]=(this._s[wa]|I0<<16)>>>0):(l[i]=e+a*.5,l[i+1]=n+r*.5,l[i+2]=a*.5,l[i+3]=r*.5,l[i+4]=Math.cos(s),l[i+5]=Math.sin(s),l[i+6]=0,l[i+7]=0,c[i+9]=(this._s[wa]|Hc<<16)>>>0),c[i+8]=la(o,this._s[Ma]),c[i+10]=this._s[dr],l[i+11]=(a<r?a:r)*.5,this}pixel(e,n,a){let r=this._next(),o=this._f,s=this._u;return e=Math.floor(e),n=Math.floor(n),o[r]=e,o[r+1]=n,o[r+2]=e+1,o[r+3]=n+1,o[r+4]=0,o[r+5]=0,o[r+6]=0,o[r+7]=0,s[r+8]=la(a,this._s[Ma]),s[r+9]=(this._s[wa]&~po|I0<<16)>>>0,s[r+10]=this._s[Fr],o[r+11]=.5,this}line(e,n,a,r,o,s){if(!(o>=0&&o<=4096))throw new RangeError(`r.batch.line(x0, y0, x1, y1, width, color): width ${o} is not a px width (PixelBuf.line takes color, width; r.batch.line takes width, color)`);return o>=1.5?this.capsule(e,n,a,r,o*.5,o*.5,s):(this._thin(e,n,a,r,la(s,this._s[Ma]),this._s[wa]),this)}_thin(e,n,a,r,o,s){let i=a-e,l=r-n,c=0;if(Math.abs(i)>=Math.abs(l)?i<0:l<0){let d=e;e=a,a=d,d=n,n=r,r=d,c=D0}let f=this._next(),u=this._f,h=this._u;u[f]=e,u[f+1]=n,u[f+2]=a,u[f+3]=r,u[f+4]=0,u[f+5]=0,u[f+6]=0,u[f+7]=0,h[f+8]=o,h[f+9]=(s&~(po|Zo)|us<<16|c)>>>0,h[f+10]=this._s[Fr],u[f+11]=.5}capsule(e,n,a,r,o,s,i){return this._capsule(e,n,a,r,o,s,la(i,this._s[Ma]),this._s[wa],this._s[dr],0,!0),this}_capsule(e,n,a,r,o,s,i,l,c,f,u){o<0&&(o=0),s<0&&(s=0);let h=o>s?o:s;if(h<Rr){u&&this._thin(e,n,a,r,i,(l|f)>>>0);return}let d=a-e,m=r-n,g=o-s;if(d*d+m*m<=g*g+1e-6){o>=s?this._circle(e,n,o,i,l,c):this._circle(a,r,s,i,l,c);return}let y=this._next(),M=this._f,S=this._u;M[y]=e,M[y+1]=n,M[y+2]=a,M[y+3]=r,M[y+4]=o,M[y+5]=s,M[y+6]=0,M[y+7]=0,S[y+8]=i,S[y+9]=(l|hs<<16|f|(u&&(o<Rr||s<Rr)?Zo:0))>>>0,S[y+10]=c,M[y+11]=h}circle(e,n,a,r){return a<Rr?this.pixel(e,n,r):(this._circle(e,n,a,la(r,this._s[Ma]),this._s[wa],this._s[dr]),this)}_circle(e,n,a,r,o,s){let i=this._next(),l=this._f,c=this._u;l[i]=e,l[i+1]=n,l[i+2]=a,l[i+3]=0,l[i+4]=0,l[i+5]=0,l[i+6]=0,l[i+7]=0,c[i+8]=r,c[i+9]=(o|ds<<16)>>>0,c[i+10]=s,l[i+11]=a}ellipse(e,n,a,r,o,s){a<.5&&(a=.5),r<.5&&(r=.5);let i=this._next(),l=this._f,c=this._u;return l[i]=e,l[i+1]=n,l[i+2]=a,l[i+3]=r,l[i+4]=o?Math.cos(o):1,l[i+5]=o?Math.sin(o):0,l[i+6]=0,l[i+7]=0,c[i+8]=la(s,this._s[Ma]),c[i+9]=(this._s[wa]|Wc<<16)>>>0,c[i+10]=this._s[dr],l[i+11]=a<r?a:r,this}tri(e,n,a,r,o,s,i){let l=(a-e)*(s-n)-(o-e)*(r-n);if(l===0)return this;let c=a-e,f=r-n,u=o-a,h=s-r,d=e-o,m=n-s,g=Math.sqrt(c*c+f*f)+Math.sqrt(u*u+h*h)+Math.sqrt(d*d+m*m),y=la(i,this._s[Ma]);return xo[1]=Math.abs(l)/g,l>0?this._poly3(e,n,a,r,o,s,y,7):this._poly3(e,n,o,s,a,r,y,7),this}quad(e,n,a,r,o,s,i,l,c){let f=e*r-a*n+(a*s-o*r)+(o*l-i*s)+(i*n-e*l);if(f===0)return this;let u=a-e,h=r-n,d=o-a,m=s-r,g=i-o,y=l-s,M=e-i,S=n-l,x=Math.sqrt(u*u+h*h)+Math.sqrt(d*d+m*m)+Math.sqrt(g*g+y*y)+Math.sqrt(M*M+S*S),p=la(c,this._s[Ma]);return xo[1]=Math.abs(f)/x,f>0?this._poly4(e,n,a,r,o,s,i,l,p,15):this._poly4(e,n,i,l,o,s,a,r,p,15),this}_poly3(e,n,a,r,o,s,i,l){let c=this._next(),f=this._f,u=this._u;f[c]=e,f[c+1]=n,f[c+2]=a,f[c+3]=r,f[c+4]=o,f[c+5]=s,f[c+6]=o,f[c+7]=s,u[c+8]=i,u[c+9]=(this._s[wa]|N0<<16|l<<24)>>>0,u[c+10]=this._s[dr],f[c+11]=xo[1]}_poly4(e,n,a,r,o,s,i,l,c,f){let u=this._next(),h=this._f,d=this._u;h[u]=e,h[u+1]=n,h[u+2]=a,h[u+3]=r,h[u+4]=o,h[u+5]=s,h[u+6]=i,h[u+7]=l,d[u+8]=c,d[u+9]=(this._s[wa]|O0<<16|f<<24)>>>0,d[u+10]=this._s[dr],h[u+11]=xo[1]}_load(e){let n=e.length;if(n===0)return 0;if(ArrayBuffer.isView(e))return this._scratch.length<n&&(this._scratch=new Float32Array(n*2)),this._scratch.set(e),n>>1;let a=e[0];if(typeof a=="number")return this._scratch.length<n&&(this._scratch=new Float32Array(n*2)),this._scratch.set(e),n>>1;let r=n;this._scratch.length<r*2&&(this._scratch=new Float32Array(r*4));let o=this._scratch;if(a.length!==void 0)for(let s=0;s<r;s++){let i=e[s];o[s*2]=i[0],o[s*2+1]=i[1]}else for(let s=0;s<r;s++){let i=e[s];o[s*2]=i.x,o[s*2+1]=i.y}return r}poly(e,n){let a=this._load(e);if(a<3)return this;let r=this._scratch,o=0,s=0;for(let h=0,d=a-1;h<a;d=h++){o+=r[d*2]*r[h*2+1]-r[h*2]*r[d*2+1];let m=r[h*2]-r[d*2],g=r[h*2+1]-r[d*2+1];s+=Math.sqrt(m*m+g*g)}if(o===0)return this;let i=la(n,this._s[Ma]),l=Math.abs(o)/s;if(o<0)for(let h=0,d=a-1;h<d;h++,d--){let m=r[h*2];r[h*2]=r[d*2],r[d*2]=m,m=r[h*2+1],r[h*2+1]=r[d*2+1],r[d*2+1]=m}let c=this._s[wa],f=this._s[dr],u=1;for(;u+2<a;){let h=6|(u===1?1:0)|(u+2===a-1?8:0),d=u*2,m=this._next(),g=this._f,y=this._u;g[m]=r[0],g[m+1]=r[1],g[m+2]=r[d],g[m+3]=r[d+1],g[m+4]=r[d+2],g[m+5]=r[d+3],g[m+6]=r[d+4],g[m+7]=r[d+5],y[m+8]=i,y[m+9]=(c|O0<<16|h<<24)>>>0,y[m+10]=f,g[m+11]=l,u+=2}if(u+1<a){let h=u*2,d=this._next(),m=this._f,g=this._u;m[d]=r[0],m[d+1]=r[1],m[d+2]=r[h],m[d+3]=r[h+1],m[d+4]=r[h+2],m[d+5]=r[h+3],m[d+6]=r[h+2],m[d+7]=r[h+3],g[d+8]=i,g[d+9]=(c|N0<<16|(6|(u===1?1:0))<<24)>>>0,g[d+10]=f,m[d+11]=l}return this}strip(e,n,a){let r=this._load(e);if(r<2)return this;this._sx.length<r&&(this._sx=new Float32Array(r*2),this._sy=new Float32Array(r*2));let o=this._scratch,s=this._sx,i=this._sy;for(let f=0;f<r;f++)s[f]=o[f*2],i[f]=o[f*2+1];if(typeof n=="number")return this.polyline(s,i,r,n,a);let l=typeof n=="function"?r:n.length;this._sw.length<(l>r?l:r)&&(this._sw=new Float64Array((l>r?l:r)*2));let c=this._sw;if(typeof n=="function"){let f=1/(r-1);c[0]=n(0);for(let u=1;u<r;u++)c[u]=n(u*f)}else c.set(n);return this.polyline(s,i,r,c,a)}polyline(e,n,a,r,o,s=0){if(a<2)return this;if(!ArrayBuffer.isView(e)||!ArrayBuffer.isView(n)){let u=e.length>n.length?e.length:n.length;this._sx.length<u&&(this._sx=new Float32Array(u*2),this._sy=new Float32Array(u*2)),this._sx.set(e),this._sy.set(n),e=this._sx,n=this._sy}if(typeof r!="number"&&!ArrayBuffer.isView(r)){let u=r.length;this._sw.length<u&&(this._sw=new Float64Array(u*2)),this._sw.set(r),r=this._sw}let i=la(o,this._s[Ma]),l=(this._s[wa]&~po)>>>0,c=a>2?Kd:0,f=typeof r=="number"?null:r;return xo[0]=typeof r=="number"?r:0,this._s[hr]>=0?(this._chainXY(e,n,a,s,f,la(this._s[hr],this._s[Ma]),(l&-65281)>>>0,c,0,!0),this._chainXY(e,n,a,s,f,i,l,c,1,!1)):this._chainXY(e,n,a,s,f,i,l,c,0,!0),this}_chainXY(e,n,a,r,o,s,i,l,c,f){let u=((i|l)&~(po|Zo))>>>0,h=xo[0]*.5-c,d=Math.max(0,o!==null?o[r]*.5-c:h);for(let m=0;m+1<a;m++){let g=r+m,y=Math.max(0,o!==null?o[g+1]*.5-c:h),M=e[g],S=n[g],x=e[g+1],p=n[g+1],b=d>y?d:y,w=x-M,E=p-S,P=d-y;if(b<Rr){if(f){let F=0;if(Math.abs(w)>=Math.abs(E)?w<0:E<0){let q=M;M=x,x=q,q=S,S=p,p=q,F=D0}let X=this._next(),B=this._f,$=this._u;B[X]=M,B[X+1]=S,B[X+2]=x,B[X+3]=p,B[X+4]=0,B[X+5]=0,B[X+6]=0,B[X+7]=0,$[X+8]=s,$[X+9]=(u|us<<16|F)>>>0,$[X+10]=this._s[Fr],B[X+11]=.5}}else if(w*w+E*E<=P*P+1e-6){let F=this._next(),X=this._f,B=this._u;X[F]=d>=y?M:x,X[F+1]=d>=y?S:p,X[F+2]=b,X[F+3]=0,X[F+4]=0,X[F+5]=0,X[F+6]=0,X[F+7]=0,B[F+8]=s,B[F+9]=(i|ds<<16)>>>0,B[F+10]=this._s[Fr],X[F+11]=b}else{let F=this._next(),X=this._f,B=this._u;X[F]=M,X[F+1]=S,X[F+2]=x,X[F+3]=p,X[F+4]=d,X[F+5]=y,X[F+6]=0,X[F+7]=0,B[F+8]=s,B[F+9]=(i|hs<<16|l|(f&&(d<Rr||y<Rr)?Zo:0))>>>0,B[F+10]=this._s[Fr],X[F+11]=b}d=y}}lines(e,n,a=-1,r=0){if(!ArrayBuffer.isView(e)){let u=e.length;this._lb.length<u&&(this._lb=new Float64Array(u*2)),this._lb.set(e),e=this._lb}let o=this._s[Ma],s=this._s[wa],i=this._s[dr],l=(s&~(po|Zo))>>>0,c=a>=0,f=c?la(a|0,o):0;for(let u=0;u<n;u++){let h=(r+u)*wo,d=e[h],m=e[h+1],g=e[h+2],y=e[h+3],M=e[h+4]*.5,S=c?f:la(e[h+5]|0,o),x=g-d,p=y-m;if(M<Rr){let b=0;if(Math.abs(x)>=Math.abs(p)?x<0:p<0){let F=d;d=g,g=F,F=m,m=y,y=F,b=D0}let w=this._next(),E=this._f,P=this._u;E[w]=d,E[w+1]=m,E[w+2]=g,E[w+3]=y,E[w+4]=0,E[w+5]=0,E[w+6]=0,E[w+7]=0,P[w+8]=S,P[w+9]=(l|us<<16|b)>>>0,P[w+10]=this._s[Fr],E[w+11]=.5}else if(x*x+p*p<=1e-6){let b=this._next(),w=this._f,E=this._u;w[b]=d,w[b+1]=m,w[b+2]=M,w[b+3]=0,w[b+4]=0,w[b+5]=0,w[b+6]=0,w[b+7]=0,E[b+8]=S,E[b+9]=(s|ds<<16)>>>0,E[b+10]=i,w[b+11]=M}else{let b=this._next(),w=this._f,E=this._u;w[b]=d,w[b+1]=m,w[b+2]=g,w[b+3]=y,w[b+4]=M,w[b+5]=M,w[b+6]=0,w[b+7]=0,E[b+8]=S,E[b+9]=(s|hs<<16)>>>0,E[b+10]=i,w[b+11]=M}}return this}init(e){this._gl=e,this._prog=Ee(e,Yc,Kc,"batch"),this._vao=e.createVertexArray(),this._vbo=e.createBuffer(),e.bindVertexArray(this._vao),e.bindBuffer(e.ARRAY_BUFFER,this._vbo);let n=(a,r,o,s,i,l=!1)=>{e.enableVertexAttribArray(a),l?e.vertexAttribIPointer(a,r,o,Ko,i):e.vertexAttribPointer(a,r,o,s,Ko,i),e.vertexAttribDivisor(a,1)};n(0,4,e.FLOAT,!1,0),n(1,4,e.FLOAT,!1,16),n(2,4,e.UNSIGNED_BYTE,!0,32),n(3,4,e.UNSIGNED_BYTE,!1,36,!0),n(4,4,e.UNSIGNED_BYTE,!0,40),n(5,1,e.FLOAT,!1,44),e.bindVertexArray(null),e.bindBuffer(e.ARRAY_BUFFER,null)}flush(e,n,a,r){let o=this._gl,s=this.count;return this.lastCount=s,!o||!this._prog||s===0?0:(o.bindVertexArray(this._vao),o.bindBuffer(o.ARRAY_BUFFER,this._vbo),o.bufferData(o.ARRAY_BUFFER,this._cap*Ko,o.STREAM_DRAW),o.bufferSubData(o.ARRAY_BUFFER,0,this._u,0,s*xs),o.useProgram(this._prog.program),o.uniform2f(this._prog.loc.u_origin,e,n),o.uniform2f(this._prog.loc.u_bufSize,a,r),o.drawArraysInstanced(o.TRIANGLE_STRIP,0,4,s),o.bindVertexArray(null),this._uploaded=s,s)}redraw(e,n,a,r){let o=this._gl,s=this._uploaded<this.count?this._uploaded:this.count;return!o||!this._prog||s===0?0:(o.bindVertexArray(this._vao),o.useProgram(this._prog.program),o.uniform2f(this._prog.loc.u_origin,e,n),o.uniform2f(this._prog.loc.u_bufSize,a,r),o.drawArraysInstanced(o.TRIANGLE_STRIP,0,4,s),o.bindVertexArray(null),s)}dispose(){let e=this._gl;e&&(this._prog&&e.deleteProgram(this._prog.program),this._vao&&e.deleteVertexArray(this._vao),this._vbo&&e.deleteBuffer(this._vbo),this._prog=null,this._vao=null,this._vbo=null,this._gl=null)}}});function tf(t,e){C0.set(t,e),ii.delete(t),bo.delete(t)}function e1(t){return[pr(t>>16&255),pr(t>>8&255),pr(t&255)]}function ef(t,e,n){let a=Math.cbrt(.4122214708*t+.5363325363*e+.0514459929*n),r=Math.cbrt(.2119034982*t+.6806995451*e+.1073969566*n),o=Math.cbrt(.0883024619*t+.2817188376*e+.6299787005*n);xr[0]=.2104542553*a+.793617785*r-.0040720468*o,xr[1]=1.9779984951*a-2.428592205*r+.4505937099*o,xr[2]=.0259040371*a+.7827717662*r-.808675766*o}function nf(t,e={}){let n=typeof performance<"u"?()=>performance.now():()=>0,a=e.size??64,r=e.maxDitherDist??.25,o=e.deadZone??.08,s=e.chromaWeight??4,i=Math.min(256,t.length);if(i<1)throw new Error("[palette] empty palette");let l=n(),c=new Uint8Array(256*4),f=new Float64Array(i*3);for(let q=0;q<i;q++){let Z=t[q],et=Z>>16&255,V=Z>>8&255,J=Z&255;c[q*4]=et,c[q*4+1]=V,c[q*4+2]=J,c[q*4+3]=255,ef(pr(et),pr(V),pr(J)),f[q*3]=xr[0],f[q*3+1]=xr[1],f[q*3+2]=xr[2]}let u=Array.from({length:i},(q,Z)=>Z).sort((q,Z)=>f[q*3]-f[Z*3]),h=new Float64Array(i),d=new Float64Array(i),m=new Float64Array(i),g=new Int32Array(i);for(let q=0;q<i;q++){let Z=u[q];h[q]=f[Z*3],d[q]=f[Z*3+1],m[q]=f[Z*3+2],g[q]=Z}let y=new Int32Array(i+1),M=[],S=[];for(let q=0;q<i;q++){y[q]=M.length;for(let Z=0;Z<i;Z++){if(Z===q)continue;let et=f[q*3]-f[Z*3],V=(f[q*3+1]-f[Z*3+1])*s,J=(f[q*3+2]-f[Z*3+2])*s,G=et*et+V*V+J*J;if(G>1e-10&&G<=r*r){let k=f[Z*3]-f[q*3],_=f[Z*3+1]-f[q*3+1],T=f[Z*3+2]-f[q*3+2];M.push(Z),S.push(k,_,T,k*k+_*_+T*T)}}}y[i]=M.length;let x=Int32Array.from(M),p=Float64Array.from(S),b=new Float64Array(a);for(let q=0;q<a;q++){let Z=(q+.5)/a;b[q]=Z<=.04045?Z/12.92:Math.pow((Z+.055)/1.055,2.4)}let w=new Uint8Array(a*a*a*4),E={size:a,data:w,palette:c,count:i,buildMs:0},P=0,F=!1,X=n()-l;function B(q){let Z=q*a*a*4,et=b[q];for(let V=0;V<a;V++){let J=b[V],G=-1;for(let k=0;k<a;k++,Z+=4){let _=b[k],T=Math.cbrt(.4122214708*_+.5363325363*J+.0514459929*et),R=Math.cbrt(.2119034982*_+.6806995451*J+.1073969566*et),W=Math.cbrt(.0883024619*_+.2817188376*J+.6299787005*et),D=.2104542553*T+.793617785*R-.0040720468*W,N=1.9779984951*T-2.428592205*R+.4505937099*W,U=.0259040371*T+.7827717662*R-.808675766*W,v=0,z=i;for(;v<z;){let _t=v+z>>1;h[_t]<D?v=_t+1:z=_t}let O=v,C=v-1,tt=0,mt=1/0;if(G>=0){let _t=f[G*3]-D,Nt=N-f[G*3+1],Dt=U-f[G*3+2];mt=(_t*_t+Nt*Nt+Dt*Dt)*(1+1e-12)+1e-300}for(;;){let _t=!1;if(O<i){let Nt=h[O]-D;if(Nt*Nt<mt){let Dt=N-d[O],Vt=U-m[O],H=Nt*Nt+Dt*Dt+Vt*Vt;H<mt&&(mt=H,tt=g[O]),O++,_t=!0}else O=i}if(C>=0){let Nt=h[C]-D;if(Nt*Nt<mt){let Dt=N-d[C],Vt=U-m[C],H=Nt*Nt+Dt*Dt+Vt*Vt;H<mt&&(mt=H,tt=g[C]),C--,_t=!0}else C=-1}if(!_t)break}G=tt;let gt=tt,St=0,Et=mt,Mt=f[tt*3],ot=f[tt*3+1],bt=f[tt*3+2],nt=D-Mt,ut=N-ot,wt=U-bt;for(let _t=y[tt],Nt=y[tt+1];_t<Nt;_t++){let Dt=_t*4,Vt=p[Dt],H=p[Dt+1],ct=p[Dt+2],Tt=nt*Vt+ut*H+wt*ct;if(Tt<=0)continue;let pt=Tt/p[Dt+3];pt>.5&&(pt=.5);let ft=Mt+Vt*pt-D,vt=ot+H*pt-N,At=bt+ct*pt-U,It=ft*ft+vt*vt+At*At;It<Et-1e-9&&(Et=It,gt=x[_t],St=pt)}St<o&&(St=0),w[Z]=tt,w[Z+1]=gt,w[Z+2]=Math.round(St*510),w[Z+3]=255}}}function $(){let q=Z=>Math.min(a-1,Z*a/255|0);for(let Z=0;Z<i;Z++){let et=q(c[Z*4]),V=q(c[Z*4+1]),J=q(c[Z*4+2]);for(let k=-1;k<=1;k++)for(let _=-1;_<=1;_++)for(let T=-1;T<=1;T++){let R=et+T,W=V+_,D=J+k;if(R<0||W<0||D<0||R>=a||W>=a||D>=a)continue;let N=(R+a*(W+a*D))*4;w[N]===Z&&(w[N+2]=0)}let G=(et+a*(V+a*J))*4;w[G]=Z,w[G+1]=Z,w[G+2]=0}}return{lut:E,get done(){return F},get progress(){return F?1:P/(a+1)},step(q=1/0){if(F)return!0;let Z=n();do B(P++);while(P<a&&n()-Z<q);return P>=a&&($(),F=!0),X+=n()-Z,E.buildMs=X,F}}}function Jc(t,e={}){let n=nf(t,e);return n.step(1/0),n.lut}function af(t,e={}){let n=typeof t=="string"?ii.get(t):Ms.get(t);if(n)return Promise.resolve(n);let a=bo.get(t);if(a)return a.promise;let r=typeof t=="string"?C0.get(t):t;if(!r)return Promise.resolve(null);let o=nf(r),s=e.sliceMs??4,i=(async()=>{for(;!o.done;){if(await n1(),bo.get(t)!==l)return typeof t=="string"?U0(t):o.lut;o.step(s)}return rf(t,o.lut),o.lut})(),l={builder:o,promise:i};return bo.set(t,l),i}function rf(t,e){bo.delete(t),typeof t=="string"?ii.set(t,e):Ms.set(t,e)}function U0(t){let e=bo.get(t);if(e)return e.builder.step(1/0),rf(t,e.builder.lut),e.builder.lut;if(typeof t=="string"){let a=ii.get(t);if(!a){let r=C0.get(t);if(!r)return null;a=Jc(r),ii.set(t,a)}return a}let n=Ms.get(t);return n||(n=Jc(t),Ms.set(t,n)),n}function si(t){return ef(pr(t>>16&255),pr(t>>8&255),pr(t&255)),[xr[0],xr[1],xr[2]]}function ws(t,e,n){let a=(t+.3963377774*e+.2158037573*n)**3,r=(t-.1055613458*e-.0638541728*n)**3,o=(t-.0894841775*e-1.291485548*n)**3,s=i=>{let l=i<=.0031308?i*12.92:1.055*Math.pow(Math.max(0,i),.4166666666666667)-.055;return Math.max(0,Math.min(255,Math.round(l*255)))};return s(4.0767416621*a-3.3077115913*r+.2309699292*o)<<16|s(-1.2684380046*a+2.6097574011*r-.3413193965*o)<<8|s(-.0041960863*a-.7034186147*r+1.707614701*o)}function jn(t,e,n={}){if(!t||!t.length)throw new Error("rampFrom: at least one anchor");let a=Math.max(1,e|0),r=t.map(si);if(r.length===1){let[i,l,c]=r[0],f=n.spread??.3,u=Math.max(.04,i-f),h=Math.min(.98,i+f),d=[];for(let m=0;m<a;m++){let g=a===1?.5:m/(a-1),y=u+(h-u)*g,M=1-Math.min(1,Math.abs(y-i)/Math.max(.001,f))*.6;d.push(ws(y,l*M,c*M))}return d}let o=[],s=r.length-1;for(let i=0;i<a;i++){let l=a===1?0:i/(a-1)*s,c=Math.min(s-1,Math.floor(l)),f=l-c,u=r[c],h=r[c+1];o.push(ws(u[0]+(h[0]-u[0])*f,u[1]+(h[1]-u[1])*f,u[2]+(h[2]-u[2])*f))}return o}function a1(t=16,e=.15,n=.96){let a=[];for(let r=0;r<t;r++)a.push(ws(e+(n-e)*(t===1?0:r/(t-1)),0,0));return a}function of(t){let e=r1(t);if(e.count>256)throw new Error(e.message);return e.colors}function r1(t,e={}){let n=[],a=new Set,r=[],o=y=>(y=y&16777215,a.has(y)?0:(a.add(y),n.push(y),1)),s=t&&t.names||[];(t&&t.ramps||[]).forEach((y,M)=>{let S=Array.isArray(y)?y:jn(y.anchors,y.steps,{spread:y.spread}),x=0;for(let p of S)x+=o(p);r.push({name:s[M]??`ramp ${M}`,size:S.length,adds:x})});let i=0;for(let y of t&&t.colors||[])i+=o(y);if(i&&r.push({name:"colors",size:(t&&t.colors||[]).length,adds:i}),t&&t.grey){i=0;for(let y of a1(t.grey))i+=o(y);r.push({name:"grey",size:t.grey,adds:i})}let l=e.twin??.012,c=n.map(si),f=0;for(let y=0;y<c.length;y++)for(let M=0;M<y;M++)if(Math.hypot(c[y][0]-c[M][0],c[y][1]-c[M][1],c[y][2]-c[M][2])<l){f++;break}let u=n.length,h=e.near??224,d=u<=256,m=[...r].sort((y,M)=>M.adds-y.adds).slice(0,5).map(y=>`${y.name} +${y.adds}`).join(", "),g=`palette: ${u} colours of 256 (${256-u} left)`;return u>h&&(g=(d?`palette: ${u} colours (near the cap: at most 256, ${256-u} left).`:`buildPalette: ${u} colours (at most 256: ${u-256} over).`)+` Biggest additions: ${m}. ${f} colours are near-twins of another (Oklab < ${l}). What to cut: fewer steps in mix / lit ramps (4\u20135 instead of 6\u20139); slice each ramp to the steps a plane really paints (body \xB1 2) before mixRamps / litRamp; mix ramps only for materials a light covers in BIG areas (props snap fine to their own ramps); one ramp per far plane, not per object; drop \`grey\` when the materials already hold neutrals.`),{count:u,left:256-u,colors:n,ramps:r,twins:f,ok:d,message:g}}function B0(t,e={}){let n=e.exposure??1,a=e.tint??[1,1,1],r=e.shoulder??.6,o=e.contrast??1,s=e.saturation??1,i=[0,0,0];for(let f=0;f<3;f++){let u=Math.max(0,t[f]*n*a[f]);r<.999&&u>r&&(u=r+(1-r)*(1-Math.exp(-(u-r)/(1-r)))),u=Math.min(1,u),i[f]=u<=.0031308?u*12.92:1.055*Math.pow(u,1/2.4)-.055,i[f]=(i[f]-.5)*o+.5}let l=.2126*i[0]+.7152*i[1]+.0722*i[2],c=0;for(let f=0;f<3;f++)c=c<<8|Math.max(0,Math.min(255,Math.round((l+(i[f]-l)*s)*255)));return c}function o1(t,e,n={}){let a=n.fill??[.1,.1,.1],r=Math.max(2,n.steps??6),o=Math.max(2,n.levels??12),s=n.litClamp??.7,i=t.length,l=Math.round((n.from??.15)*(i-1)),c=Math.round((n.to??.85)*(i-1)),f=[];for(let m=Math.min(l,c);m<=Math.max(l,c);m++){let g=e1(t[m]);for(let y=0;y<o;y++){let M=y/(o-1),S=[0,0,0];for(let b=0;b<3;b++)S[b]=g[b]*(a[b]+e[b]*M);let x=Math.max(S[0],S[1],S[2]);if(x>s)for(let b=0;b<3;b++)S[b]*=s/x;if(n.fog&&n.fogAmount)for(let b=0;b<3;b++)S[b]+=(n.fog[b]-S[b])*n.fogAmount;let p=B0(S,n.grade);f.push([si(p)[0],p])}}f.sort((m,g)=>m[0]-g[0]);let u=f[0][0],h=f[f.length-1][0],d=[];for(let m=0;m<r;m++){let g=u+(h-u)*m/r,y=u+(h-u)*(m+1)/r,M=0,S=0,x=0,p=0;for(let[b,w]of f){if(b<g||(m<r-1?b>=y:b>h))continue;let E=si(w);M+=E[0],S+=E[1],x+=E[2],p++}if(p){let b=ws(M/p,S/p,x/p);d[d.length-1]!==b&&d.push(b)}}return d}function sf(t,e,n={}){let a=[];for(let r of t)for(let o of e)a.push(o1(r,o,n));return a}var pr,C0,ii,Ms,xr,bo,n1,_o=Ye(()=>{pr=t=>{let e=t/255;return e<=.04045?e/12.92:Math.pow((e+.055)/1.055,2.4)},C0=new Map,ii=new Map,Ms=new WeakMap;xr=new Float64Array(3);bo=new Map,n1=()=>new Promise(t=>{if(typeof MessageChannel<"u"){let e=new MessageChannel;e.port1.onmessage=()=>{e.port1.close(),t(void 0)},e.port2.postMessage(0)}else setTimeout(t,0)})});function lf(t){let e={on:!1,floor:0,ceil:2,win:120,downWins:2,n:0,slow:0,fast:0,slowWins:0,backoff:1,hold:0,probing:!1,skip:!0,verify:!1,changes:0,last:"",from:0,everFast:!1},n=new Float64Array(12),a=0,r=1,o=2,s=3,i=4,l=5,c=6,f=7,u=8,h=9,d=10,m=11;n[o]=1/0,n[l]=18.5,n[s]=18.5,n[c]=2e4,n[u]=2e3;function g(){e.n=0,e.slow=0,e.fast=0,n[r]=0,n[f]=0}function y(p,b){p>e.hold&&(e.hold=p);let w=b+750*p/45;w>n[h]&&(n[h]=w)}function M(p,b,w){t.apply(Pa[p],b),e.hold=0,n[h]=0,y(45,w),g(),e.slowWins=0,e.everFast=!1,e.changes++,e.last=b}function S(p,b,w=!1){let E=Pa.indexOf(t.tier());E<=e.floor||(e.probing&&(e.probing=!1,e.backoff=Math.min(16,e.backoff*2)),M(w?e.floor:E-1,"slow",p),e.verify=!0,e.from=E,n[m]=b)}function x(p,b){if(!e.verify||(e.verify=!1,b<=.85*n[m]))return!0;let w=Pa.indexOf(t.tier());return b>250&&(b=250),b<n[o]&&(n[o]=b),n[s]=Math.max(n[l],n[o]*1.3),w<e.ceil&&M(Math.min(e.ceil,Math.max(w+1,e.from)),"same",p),!1}return{get on(){return e.on},set(p,b=0){if(!p){e.on=!1,e.probing=!1;return}let w=typeof p=="object"?p:{},E=Pa.indexOf(w.floor??"low"),P=Pa.indexOf(w.ceil??"high");e.floor=E<0?0:E,e.ceil=Math.max(e.floor,P<0?2:P),n[l]=typeof w.slowMs=="number"&&w.slowMs>0?w.slowMs:18.5,n[c]=typeof w.upAfterMs=="number"&&w.upAfterMs>=0?w.upAfterMs:2e4,n[u]=typeof w.windowMs=="number"&&w.windowMs>0?w.windowMs:2e3,e.win=Math.max(3,(typeof w.windowFrames=="number"?w.windowFrames:120)|0),e.downWins=Math.max(1,(typeof w.downWindows=="number"?w.downWindows:2)|0),e.on||(g(),e.slowWins=0,e.backoff=1,e.probing=!1,e.skip=!0,e.verify=!1,e.everFast=!1,n[i]=0,n[o]=1/0,n[s]=n[l],n[d]=0,e.hold=0,n[h]=0,y(30,b)),e.on=!0},get floorIndex(){return e.floor},get ceilIndex(){return e.ceil},frame(p){if(!e.on)return;let b=p-n[a];if(n[a]=p,e.skip){e.skip=!1;return}if(!(b>0)||b>2e4)return;if(e.hold>0){if(p<n[h]){e.hold--;return}e.hold=0}if(e.n++,n[f]+=b,n[r]+=b>250?250:b,b>n[s]&&e.slow++,b<(n[o]<1/0?Math.max(66,n[o]*1.3):66)&&(e.fast++,e.everFast=!0),e.fast===0&&(e.n>=3&&n[f]>=1e3||e.n>=2&&n[f]>=3e3||!e.everFast&&b>=2e3)){let X=n[f]/e.n;n[d]=X,n[i]=0,g(),e.slowWins=0,x(p,X)&&S(p,X,!0);return}if(e.n<3||e.n<e.win&&n[f]<n[u])return;let w=n[r]/e.n,E=e.slow>e.n*.1,P=n[f],F=P/e.n;if(n[d]=F,Pa.indexOf(t.tier())<=e.floor&&w<n[o]&&(n[o]=w),n[s]=n[o]<1/0?Math.max(n[l],n[o]*1.3):n[l],g(),!!x(p,F)){if(!E){e.slowWins=0,n[i]+=P,e.probing&&n[i]>8e3&&(e.probing=!1,e.backoff=1);return}n[i]=0,!(++e.slowWins<e.downWins)&&(e.slowWins=0,S(p,F))}},newScene(p){if(g(),e.slowWins=0,e.verify=!1,e.hold=0,n[h]=0,y(45,p),!e.on)return;let b=Pa.indexOf(t.tier());b<e.ceil&&n[i]>=n[c]*e.backoff&&(n[i]=0,e.probing=!0,M(b+1,"probe",p))},hold(p,b){e.on&&y(p,b)},hidden(){e.skip=!0},info(p){return{tier:p,floor:Pa[e.floor],ceil:Pa[e.ceil],slowWindows:e.slowWins,probing:e.probing,changes:e.changes,last:e.last,thresholdMs:n[s],goodMs:n[i],avgMs:n[d],windowFrames:e.n,held:e.hold}}}}var Pa,j0=Ye(()=>{Pa=["low","med","high"]});var cf,ff,uf,hf=Ye(()=>{Da();cf=`${Ln}
${Na}
uniform vec2 u_view;        // view size (px)
uniform vec3 u_top;
uniform vec3 u_bottom;
uniform vec3 u_glowColor;
uniform vec3 u_glow;        // centre x, y (home view px; x = far-layer px with u_glowFar), radius (px)
uniform ivec2 u_scroll;     // layer px = buffer px + u_scroll (the sky's scroll class)
uniform vec2 u_par;         // parallax of that class
uniform vec2 u_camRange;    // camera travel of the scene
uniform vec2 u_glowPar;     // parallax the glow centre scrolls with per axis (env.well; 0 = fixed in the view)
${fs}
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
`,ff=`#version 300 es
precision highp float;
uniform vec4 u_rect;        // x0, y0, x1, y1 in buffer px
uniform vec2 u_bufSize;
void main() {
  vec2 c = vec2(float(gl_VertexID & 1), float((gl_VertexID >> 1) & 1));
  vec2 pos = mix(u_rect.xy, u_rect.zw, c);
  gl_Position = vec4(pos / u_bufSize * 2.0 - 1.0, 0.0, 1.0);
}
`,uf=`${Ln}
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
`});function yf(t,e,n){let a=n.width,r=n.height,o=n.depth||hn,s=o.bgStart,i=Math.round(o.playMin*255),l={internalFormat:t.RG8,format:t.RG,type:t.UNSIGNED_BYTE},c=ye(t,{width:a,height:r,depth:!0,attachments:[{},{},l]}),f=Je(t,{width:1,height:1,...l,data:new Uint8Array(2)}),u=Ee(t,je,cf,"sky"),h=Ee(t,ff,uf,"layer");t.useProgram(h.program),t.uniform1i(h.loc.u_albedo,0),t.uniform1i(h.loc.u_aux,1),t.uniform1i(h.loc.u_mat,2),t.uniform1i(h.loc.u_hasMat,0),t.uniform2f(h.loc.u_bufSize,a,r);let d=[],m=null,g=null,y=0,M=!1,S=new Set,x={count:1,world:0,sky:-1,far:-1,farPar:new Float32Array(2),camRange:new Float32Array(2),scroll:new Int32Array(Ne*2),par:new Float32Array(Ne*2),z:new Float32Array(Ne).fill(-10),frac:new Float64Array(Ne*2),anchor:new Int32Array(Ne*2),kind:new Uint8Array(Ne),px:new Float64Array(Ne),py:new Float64Array(Ne),lx:new Float64Array(Ne),ly:new Float64Array(Ne)},p=!1,b=new Float32Array(3),w=new Float32Array(6),E={layers:0,chunks:0,bytes:0,fullBytes:0,reused:0,created:0,uploads:0,rectUploads:0};function P(){for(let D of d)for(let N of D.chunks)N.tex&&t.deleteTexture(N.tex),N.aux&&t.deleteTexture(N.aux),N.mat&&t.deleteTexture(N.mat);d=[]}function F(D){let N=[{kind:0,z:o.Z.SURFACE,px:1,py:1,lx:0,ly:0}],U=!1,v=null;for(let z of D){let O=z.parallax?z.parallax[0]:1,C=z.parallax?z.parallax[1]:1;O===1&&C===1||(z.z>=o.skyZ&&(U=!0),z.z>s&&(!v||z.z>v.z)&&(v=z),N.push({kind:1,z:z.z,px:O,py:C,lx:z.x||0,ly:z.y||0}))}if(!U&&!v&&N.push({kind:2,z:1,px:0,py:0,lx:0,ly:0}),N.sort((z,O)=>z.z-O.z),N.length>Ne)for(p||(p=!0,console.warn(`[gbuffer] more than ${Ne-2} parallax layers: the farthest share the world scroll class`));N.length>Ne;){let z=N.length-1;for(;z>=0&&N[z].kind!==1;)z--;N.splice(z,1)}x.count=N.length,x.sky=-1,x.far=-1,x.z.fill(-10);for(let z=0;z<N.length;z++){let O=N[z];x.kind[z]=O.kind,x.px[z]=O.px,x.py[z]=O.py,x.lx[z]=O.lx,x.ly[z]=O.ly,x.par[z*2]=O.px,x.par[z*2+1]=O.py,O.kind===0?x.world=z:O.kind===2&&(x.sky=z),O.kind===1&&(x.z[z]=O.z,v&&O.z===v.z&&(x.far=z))}x.far>=0&&!U&&(x.sky=x.far),x.farPar[0]=x.far>=0?x.px[x.far]:1,x.farPar[1]=x.far>=0?x.py[x.far]:1,x.camRange[0]=v&&x.farPar[0]>0?Math.max(0,Math.round((v.width-(a-2*In))/x.farPar[0])):0,x.camRange[1]=v&&x.farPar[1]>0?Math.max(0,Math.round((v.height-(r-2*In))/x.farPar[1])):0}function X(D,N,U,v,z,O){for(let C=v;C<O;C++){let tt=C*N;for(let mt=U;mt<z;mt++)if((D[tt+mt]&255)!==0)return 1}return 0}function B(D,N,U,v,z,O){for(let C=v;C<O;C++){let tt=C*N;for(let mt=U;mt<z;mt++){let gt=D[tt+mt];if((gt&65280)!==0){let St=gt&255;if(St>=i&&St<=l1)return!0}}}return!1}function $(D,N){return(D.byteOffset&3)===0?new Uint32Array(D.buffer,D.byteOffset,N):null}function q(D,N,U,v){let z=[],O=new Map;for(let C=0;C<U;C++){let tt=new Map,mt=0;for(;mt<N;){if(!(D[C*N+mt]&1)){mt++;continue}let gt=mt;for(;gt<N&&D[C*N+gt]&1&&gt-mt<v;)gt++;let St=mt*4096+gt,Et=O.get(St);if(Et&&Et[3]<v)Et[3]++,tt.set(St,Et);else{let Mt=[mt,C,gt-mt,1];z.push(Mt),tt.set(St,Mt)}mt=gt}O=tt}return z}function Z(D,N,U){let v=D.src;if(!v)return;t.pixelStorei(t.UNPACK_ROW_LENGTH,D.w),t.pixelStorei(t.UNPACK_SKIP_PIXELS,N.cx),t.pixelStorei(t.UNPACK_SKIP_ROWS,N.cy);let z=U?U.get(N.cw*8192+N.ch):null;if(z&&z.length){let C=z.pop();N.tex=C[0],N.aux=C[1],t.bindTexture(t.TEXTURE_2D,N.tex),t.texSubImage2D(t.TEXTURE_2D,0,0,0,N.cw,N.ch,t.RGBA,t.UNSIGNED_BYTE,v.albedo),t.bindTexture(t.TEXTURE_2D,N.aux),t.texSubImage2D(t.TEXTURE_2D,0,0,0,N.cw,N.ch,t.RGBA,t.UNSIGNED_BYTE,v.aux),E.reused++}else N.tex=Je(t,{width:N.cw,height:N.ch,data:v.albedo}),N.aux=Je(t,{width:N.cw,height:N.ch,data:v.aux}),E.created++;let O=v.mat;O&&O.length>=D.w*D.h*2&&(t.pixelStorei(t.UNPACK_ALIGNMENT,1),N.mat?(t.bindTexture(t.TEXTURE_2D,N.mat),t.texSubImage2D(t.TEXTURE_2D,0,0,0,N.cw,N.ch,t.RG,t.UNSIGNED_BYTE,O)):N.mat=Je(t,{width:N.cw,height:N.ch,...l,data:O}),t.pixelStorei(t.UNPACK_ALIGNMENT,4),M=!0),t.pixelStorei(t.UNPACK_ROW_LENGTH,0),t.pixelStorei(t.UNPACK_SKIP_PIXELS,0),t.pixelStorei(t.UNPACK_SKIP_ROWS,0),E.uploads++}function et(D){if(!(!m||m.has(D.name)||!D.src)){for(let N of D.chunks)if(!N.tex)return;D.src=null}}function V(D,N){let U=new Map;for(let O of d)for(let C of O.chunks){if(C.mat&&(t.deleteTexture(C.mat),C.mat=null),!C.tex||!C.aux)continue;let tt=C.cw*8192+C.ch,mt=U.get(tt);mt||U.set(tt,mt=[]),mt.push([C.tex,C.aux])}d=[],M=!1,m=N&&N.keep?new Set(N.keep):null;let v=Math.min(e.maxTextureSize,4096),z=Math.max(1,Math.floor(v/Ke));E.reused=0,E.created=0,E.uploads=0,E.bytes=0,E.fullBytes=0,E.chunks=0;for(let O of D||[]){let C=O&&O.width|0,tt=O&&O.height|0;if(!(C>0&&tt>0)||!O.albedo||!O.aux||O.albedo.length<C*tt*4||O.aux.length<C*tt*4){N&&N.restore&&O&&O.albedo==null&&O.aux==null||console.warn(`[gbuffer] skipping malformed layer "${O&&O.name}"`);continue}let mt=Math.ceil(C/Ke),gt=Math.ceil(tt/Ke),St=new Uint8Array(mt*gt),Et=$(O.aux,C*tt),Mt=0;for(let nt=0;nt<gt;nt++)for(let ut=0;ut<mt;ut++){let wt=Et?X(Et,C,ut*Ke,nt*Ke,Math.min(C,ut*Ke+Ke),Math.min(tt,nt*Ke+Ke)):1;St[nt*mt+ut]=wt,wt&1&&Mt++}let ot=[];if(Mt>=s1*mt*gt){for(let nt=0;nt<tt;nt+=v)for(let ut=0;ut<C;ut+=v)ot.push({tex:null,aux:null,cx:ut,cy:nt,cw:Math.min(v,C-ut),ch:Math.min(v,tt-nt)});for(let nt=0;nt<St.length;nt++)St[nt]|=4}else for(let[nt,ut,wt,_t]of q(St,mt,gt,z)){let Nt=nt*Ke,Dt=ut*Ke;ot.push({tex:null,aux:null,cx:Nt,cy:Dt,cw:Math.min(C,Nt+wt*Ke)-Nt,ch:Math.min(tt,Dt+_t*Ke)-Dt});for(let Vt=ut;Vt<ut+_t;Vt++)for(let H=nt;H<nt+wt;H++)St[Vt*mt+H]|=4}let bt={name:O.name,z:O.z,px:O.parallax?O.parallax[0]:1,py:O.parallax?O.parallax[1]:1,x:O.x||0,y:O.y||0,w:C,h:tt,chunks:ot,src:O,cols:mt,rows:gt,cells:St};for(let nt of ot)E.bytes+=nt.cw*nt.ch*8,Z(bt,nt,U);E.fullBytes+=C*tt*8,E.chunks+=ot.length,d.push(bt)}for(let O of U.values())for(let C of O)t.deleteTexture(C[0]),t.deleteTexture(C[1]);for(let O of d)et(O);E.layers=d.length,d.sort((O,C)=>C.z-O.z),F(D||[]),t.bindTexture(t.TEXTURE_2D,null)}function J(D,N,U,v,z){let O=null;for(let Mt=0;Mt<d.length;Mt++)if(d[Mt].name===D){O=d[Mt];break}if(!O)return!1;let C=O.src;if(!C)return S.has(D)||(S.add(D),console.warn(`[gbuffer] updateLayerRect("${D}"): the layer's CPU arrays were released (setLayers keep list)`)),!1;let tt=Math.max(0,Math.floor(N)),mt=Math.max(0,Math.floor(U)),gt=Math.min(O.w,Math.ceil(N+v)),St=Math.min(O.h,Math.ceil(U+z));if(gt<=tt||St<=mt)return!0;let Et=$(C.aux,O.w*O.h);for(let Mt=Math.floor(mt/Ke);Mt<=Math.floor((St-1)/Ke);Mt++)for(let ot=Math.floor(tt/Ke);ot<=Math.floor((gt-1)/Ke);ot++){let bt=Mt*O.cols+ot,nt=O.cells[bt]&4,ut=ot*Ke,wt=Mt*Ke,_t=Math.min(O.w,ut+Ke)-ut,Nt=Math.min(O.h,wt+Ke)-wt,Dt=Et?X(Et,O.w,ut,wt,ut+_t,wt+Nt):1;if(O.cells[bt]=Dt|nt,!nt&&Dt&1){let Vt={tex:null,aux:null,cx:ut,cy:wt,cw:_t,ch:Nt};Z(O,Vt,null),O.chunks.push(Vt),O.cells[bt]|=4,E.chunks++,E.bytes+=_t*Nt*8}}t.pixelStorei(t.UNPACK_ROW_LENGTH,O.w);for(let Mt=0;Mt<O.chunks.length;Mt++){let ot=O.chunks[Mt];if(!ot.tex||!ot.aux)continue;let bt=Math.max(tt,ot.cx),nt=Math.max(mt,ot.cy),ut=Math.min(gt,ot.cx+ot.cw),wt=Math.min(St,ot.cy+ot.ch);if(ut<=bt||wt<=nt)continue;t.pixelStorei(t.UNPACK_SKIP_PIXELS,bt),t.pixelStorei(t.UNPACK_SKIP_ROWS,nt),t.bindTexture(t.TEXTURE_2D,ot.tex),t.texSubImage2D(t.TEXTURE_2D,0,bt-ot.cx,nt-ot.cy,ut-bt,wt-nt,t.RGBA,t.UNSIGNED_BYTE,C.albedo),t.bindTexture(t.TEXTURE_2D,ot.aux),t.texSubImage2D(t.TEXTURE_2D,0,bt-ot.cx,nt-ot.cy,ut-bt,wt-nt,t.RGBA,t.UNSIGNED_BYTE,C.aux);let _t=C.mat;_t&&_t.length>=O.w*O.h*2&&(t.pixelStorei(t.UNPACK_ALIGNMENT,1),ot.mat?(t.bindTexture(t.TEXTURE_2D,ot.mat),t.texSubImage2D(t.TEXTURE_2D,0,bt-ot.cx,nt-ot.cy,ut-bt,wt-nt,t.RG,t.UNSIGNED_BYTE,_t)):(t.pixelStorei(t.UNPACK_SKIP_PIXELS,ot.cx),t.pixelStorei(t.UNPACK_SKIP_ROWS,ot.cy),ot.mat=Je(t,{width:ot.cw,height:ot.ch,...l,data:_t}),M=!0),t.pixelStorei(t.UNPACK_ALIGNMENT,4))}return t.pixelStorei(t.UNPACK_ROW_LENGTH,0),t.pixelStorei(t.UNPACK_SKIP_PIXELS,0),t.pixelStorei(t.UNPACK_SKIP_ROWS,0),t.bindTexture(t.TEXTURE_2D,null),E.rectUploads++,!0}function G(D,N=0){for(let U=0;U<d.length;U++){let v=d[U],z=v.x-Math.floor(D[0]*v.px)+In,O=v.y-Math.floor(D[1]*v.py)+In,C=Math.max(0,Math.floor((-N-z)/Ke)),tt=Math.min(v.cols-1,Math.floor((a+N-1-z)/Ke)),mt=Math.max(0,Math.floor((-N-O)/Ke)),gt=Math.min(v.rows-1,Math.floor((r+N-1-O)/Ke));for(let St=mt;St<=gt;St++)for(let Et=C;Et<=tt;Et++){let Mt=St*v.cols+Et,ot=v.cells[Mt];if(ot&1){if(!(ot&8)){let bt=v.src,nt=bt?$(bt.aux,v.w*v.h):null,ut=nt?B(nt,v.w,Et*Ke,St*Ke,Math.min(v.w,Et*Ke+Ke),Math.min(v.h,St*Ke+Ke)):!0;ot=v.cells[Mt]=ot|8|(ut?2:0)}if(ot&2)return!0}}}return!1}function k(D){let N=2166136261;for(let U=0;U<d.length;U++){let v=d[U];N=Math.imul(N^Math.floor(D[0]*v.px),16777619),N=Math.imul(N^Math.floor(D[1]*v.py),16777619)}return N&1073741823}function _(D){let N=D[0],U=D[1];for(let v=0;v<x.count;v++){if(x.kind[v]===2){x.frac[v*2]=0,x.frac[v*2+1]=0,x.anchor[v*2]=0,x.anchor[v*2+1]=0,x.scroll[v*2]=-In,x.scroll[v*2+1]=-In;continue}let O=N*x.px[v],C=U*x.py[v],tt=Math.floor(O),mt=Math.floor(C);x.frac[v*2]=Math.round((O-tt)*4096)/4096,x.frac[v*2+1]=Math.round((C-mt)*4096)/4096,x.scroll[v*2]=tt-x.lx[v]-In,x.scroll[v*2+1]=mt-x.ly[v]-In,x.anchor[v*2]=xf(x.scroll[v*2]),x.anchor[v*2+1]=xf(x.scroll[v*2+1])}}function T(D,N,U,v,z){if(!d.length)return 0;let O=0;t.useProgram(h.program),t.uniform2f(h.loc.u_bufSize,U,v);for(let C=0;C<d.length;C++){let tt=d[C],mt=tt.x-Math.floor(D*tt.px)+In+z,gt=tt.y-Math.floor(N*tt.py)+In+z;for(let St=0;St<tt.chunks.length;St++){let Et=tt.chunks[St];if(!Et.tex)continue;let Mt=mt+Et.cx,ot=gt+Et.cy;Mt>=U||ot>=v||Mt+Et.cw<=0||ot+Et.ch<=0||(t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,Et.tex),t.activeTexture(t.TEXTURE1),t.bindTexture(t.TEXTURE_2D,Et.aux),t.activeTexture(t.TEXTURE2),t.bindTexture(t.TEXTURE_2D,Et.mat||f),t.uniform1i(h.loc.u_hasMat,Et.mat?1:0),t.uniform4f(h.loc.u_rect,Mt,ot,Mt+Et.cw,ot+Et.ch),t.uniform2i(h.loc.u_off,Mt,ot),t.drawArrays(t.TRIANGLE_STRIP,0,4),O++)}}return O}function R(D,N){let U=D.camF[0],v=D.camF[1],z=0;_(D.camF),c.bind(),t.disable(t.BLEND),t.enable(t.DEPTH_TEST),t.depthFunc(t.LEQUAL),t.depthMask(!0),t.clearBufferfv(t.COLOR,0,df),t.clearBufferfv(t.COLOR,1,mf),t.clearBufferfv(t.COLOR,2,i1),t.clearBufferfv(t.DEPTH,0,pf),t.useProgram(u.program),t.uniform2f(u.loc.u_view,a-2*In,r-2*In),t.uniform3fv(u.loc.u_top,D.skyTop),t.uniform3fv(u.loc.u_bottom,D.skyBottom),t.uniform3fv(u.loc.u_glowColor,D.skyGlowColor),b[0]=D.skyGlow[0]*(a-2*In),b[1]=D.skyGlow[1]*(r-2*In),b[2]=D.skyGlow[2]*(r-2*In),t.uniform3fv(u.loc.u_glow,b);let O=x.sky>=0?x.sky:x.world;t.uniform2i(u.loc.u_scroll,x.scroll[O*2],x.scroll[O*2+1]);let C=x.kind[O]===2;return w[0]=C?1:x.px[O],w[1]=C?1:x.py[O],w[2]=C?0:x.camRange[0],w[3]=C?0:x.camRange[1],w[4]=D.skyGlowPar||0,w[5]=D.skyGlowParY||0,t.uniform2fv(u.loc.u_par,w,0,2),t.uniform2fv(u.loc.u_camRange,w,2,2),t.uniform2fv(u.loc.u_glowPar,w,4,2),t.bindVertexArray(null),t.drawArrays(t.TRIANGLES,0,3),z++,z+=T(U,v,a,r,0),N&&N.flush(Math.floor(U)-In,Math.floor(v)-In,a,r)>0&&z++,t.disable(t.DEPTH_TEST),t.depthMask(!1),z}function W(D,N,U){(!g||y!==U)&&(g&&g.dispose(),g=ye(t,{width:a+2*U,height:r+2*U,depth:!0,attachments:[{},{}]}),y=U);let v=D.camF[0],z=D.camF[1],O=a+2*U,C=r+2*U;g.bind(),t.disable(t.BLEND),t.enable(t.DEPTH_TEST),t.depthFunc(t.LEQUAL),t.depthMask(!0),t.clearBufferfv(t.COLOR,0,df),t.clearBufferfv(t.COLOR,1,mf),t.clearBufferfv(t.DEPTH,0,pf),t.bindVertexArray(null);let tt=T(v,z,O,C,U);return N&&N.redraw(Math.floor(v)-In-U,Math.floor(z)-In-U,O,C)>0&&tt++,t.disable(t.DEPTH_TEST),t.depthMask(!1),tt}return{target:c,get albedo(){return c.tex[0]},get aux(){return c.tex[1]},get mat(){return c.tex[2]},get hasMat(){return M},get wideTarget(){return g},classes:x,setLayers:V,get pending(){return 0},updateLayerRect:J,emissiveInView:G,scrollHash:k,render:R,renderWide:W,freeWide(){g&&(g.dispose(),g=null,y=0)},stats:E,layerNames:()=>d.map(D=>D.name),scrollClasses(){let D=[];for(let N of d){let U=N.px===1&&N.py===1,v=x.world;if(!U){for(let z=0;z<x.count;z++)if(x.kind[z]===1&&x.z[z]===N.z&&x.px[z]===N.px&&x.py[z]===N.py){v=z;break}}D.push({name:N.name,z:N.z,px:N.px,py:N.py,x:N.x,y:N.y,w:N.w,h:N.h,cls:v,kind:U?"world":"layer"})}return x.sky>=0&&D.push({name:"sky",z:1,px:x.kind[x.sky]===2?0:x.px[x.sky],py:x.kind[x.sky]===2?0:x.py[x.sky],x:0,y:0,w:0,h:0,cls:x.sky,kind:"sky"}),D},describe:()=>d.map(D=>({name:D.name,w:D.w,h:D.h,kept:!!D.src,chunks:D.chunks.map(N=>[N.cx,N.cy,N.cw,N.ch,N.tex?1:0])})),dispose(){P(),g&&g.dispose(),c.dispose(),t.deleteTexture(f),t.deleteProgram(u.program),t.deleteProgram(h.program)}}}var Ne,Ke,In,df,mf,pf,i1,xf,s1,l1,Yr=Ye(()=>{Vn();hf();on();Ne=8,Ke=128,In=1,df=new Float32Array([0,0,0,0]),mf=new Float32Array([0,0,128/255,128/255]),pf=new Float32Array([1]),i1=new Float32Array([0,0,0,0]),xf=t=>(t%4+4)%4,s1=.8,l1=254});var Mf,wf,gf,bf=Ye(()=>{Da();Mf=`${Ln}
${Na}
${ss}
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
`,wf=`#version 300 es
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
`,gf=`${Ln}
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
`});function bs(t,e,n){let a=n.width,r=n.height,o=ye(t,{width:a,height:r,attachments:[{...Oa(t,e),filter:t.NEAREST}]}),s=Ee(t,je,Mf,"extract");t.useProgram(s.program),t.uniform1i(s.loc.u_albedo,0),t.uniform1i(s.loc.u_aux,1);let i=Ee(t,wf,gf,"extract.light");t.useProgram(i.program),t.uniform2f(i.loc.u_bufSize,a,r);let l=new Float32Array(gs*li),c=[t.COLOR_ATTACHMENT0],f=0,u=t.createVertexArray(),h=t.createBuffer();return t.bindVertexArray(u),t.bindBuffer(t.ARRAY_BUFFER,h),t.bufferData(t.ARRAY_BUFFER,l.byteLength,t.STREAM_DRAW),t.enableVertexAttribArray(0),t.vertexAttribPointer(0,4,t.FLOAT,!1,li*4,0),t.vertexAttribDivisor(0,1),t.enableVertexAttribArray(1),t.vertexAttribPointer(1,3,t.FLOAT,!1,li*4,16),t.vertexAttribDivisor(1,1),t.bindVertexArray(null),t.bindBuffer(t.ARRAY_BUFFER,null),{target:o,get texture(){return o.tex[0]},render(d,m,g,y,M,S=0){if(f=0,o.bind(),t.disable(t.BLEND),t.useProgram(s.program),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,d),t.activeTexture(t.TEXTURE1),t.bindTexture(t.TEXTURE_2D,m),t.uniform2fv(s.loc.u_gain,g.gain),t.bindVertexArray(null),t.drawArrays(t.TRIANGLES,0,3),M<=0)return 1;let x=0;for(let p=0;p<M&&x<gs;p++){let b=y[p];if(!(b.intensity>0)||!(b.radius>0))continue;let w=b.gi;if(w!==void 0&&!(w>0))continue;let E=!!b.soft,P=E?Math.min(32,Math.max(4,b.radius*.3)):Math.min(4,Math.max(1.5,b.radius*.04)),F=b.x+S,X=b.y+S,B=b.intensity*g.lightGain*b.radius/P*(w===void 0?1:w),$=Math.min(a-1-P,Math.max(P+1,F)),q=Math.min(r-1-P,Math.max(P+1,X));if($!==F||q!==X){let et=1-Math.sqrt(($-F)*($-F)+(q-X)*(q-X))/b.radius;if(et<=0)continue;B*=et*et,F=$,X=q}let Z=x*li;l[Z]=F,l[Z+1]=X,l[Z+2]=P,l[Z+3]=E?1:0,l[Z+4]=b.color[0]*B,l[Z+5]=b.color[1]*B,l[Z+6]=b.color[2]*B,x++}return f=x,x===0?1:(t.enable(t.BLEND),t.blendFunc(t.ONE,t.ONE),t.colorMask(!0,!0,!0,!1),t.useProgram(i.program),t.bindVertexArray(u),t.bindBuffer(t.ARRAY_BUFFER,h),t.bufferSubData(t.ARRAY_BUFFER,0,l,0,x*li),t.drawArraysInstanced(t.TRIANGLE_STRIP,0,4,x),t.bindVertexArray(null),t.colorMask(!0,!0,!0,!0),t.disable(t.BLEND),2)},get lightsDrawn(){return f},copyFrom(d,m){t.bindFramebuffer(t.READ_FRAMEBUFFER,d.fbo),t.readBuffer(t.COLOR_ATTACHMENT0),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,o.fbo),t.drawBuffers(c),t.blitFramebuffer(m,m,m+a,m+r,0,0,a,r,t.COLOR_BUFFER_BIT,t.NEAREST),t.bindFramebuffer(t.READ_FRAMEBUFFER,null),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null)},dispose(){o.dispose(),t.deleteProgram(s.program),t.deleteProgram(i.program),t.deleteVertexArray(u),t.deleteBuffer(h)}}}var gs,li,_f=Ye(()=>{Vn();bf();gs=256,li=7});var ga,Lr,vf,X0=Ye(()=>{Da();cr();ga=16,Lr=8,vf=`${Ln}
#define MAX_POINTS ${ga}
#define MAX_AREAS ${Lr}
#define PT_TAPS 72
${Na}
${ss}
${zr}
${ls}
float parallaxOf(float z) { return PARALLAX_OF(z); }
${ur}
${fs}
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
      mrow.x *= ${qc.toFixed(7)};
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
`});function kf(t,e,n){let a=n.width,r=n.height,o={...Oa(t,e),filter:t.NEAREST},s=ye(t,{width:a,height:r,attachments:[o]}),i=ye(t,{width:a,height:r,attachments:[o]}),l=Ee(t,je,vf,"composite"),c=l.loc;t.useProgram(l.program),t.uniform1i(c.u_albedo,0),t.uniform1i(c.u_aux,1),t.uniform1i(c.u_sunTex,2),t.uniform1i(c.u_giTex,3),t.uniform1i(c.u_shaftsTex,4),t.uniform1i(c.u_giDir,5),t.uniform1i(c.u_scene,6),t.uniform1i(c.u_darkMap,7),t.uniform1i(c.u_mat,8),t.uniform1i(c.u_matTab,9);let f=new Uint8Array(256),u=new Float32Array(4),h=new Float32Array(4),d=Je(t,{width:32,height:2,data:L0(f)}),m=F0(),g=()=>{let it=F0();it!==m&&(m=it,t.bindTexture(t.TEXTURE_2D,d),t.texSubImage2D(t.TEXTURE_2D,0,0,0,32,2,t.RGBA,t.UNSIGNED_BYTE,L0(f)))};t.uniform2f(c.u_invBuf,1/a,1/r);let y=new Float32Array(4),M=new Float32Array(4),S=new Float32Array(4),x=new Float32Array(ga*4),p=new Float32Array(ga*4),b=new Float32Array(ga*4),w=new Float32Array(ga),E=new Float32Array(Ca),P=new Float32Array(Ca),F=new Float32Array(Ca*4),X=new Float32Array(Ca*4),B=new Float32Array(Ca*4),$=new Float32Array(ci),q=new Float32Array(ci),Z=new Float32Array(ci),et=new Int32Array(ci).fill(-1e9),V=0,J=NaN,G=null,k=!0;function _(it,K,Kt,te){let Qt=-1,Zt=0,Ht=-1,oe=576;for(let se=0;se<ci;se++){if(V-et[se]>30){Qt<0&&(Qt=se);continue}let ve=$[se]-it,xe=q[se]-K,We=ve*ve+xe*xe;if(We<4)return et[se]!==V&&(Z[se]=Math.min(1,Z[se]+Kt),et[se]=V,$[se]=it,q[se]=K),Z[se];et[se]!==V&&We<oe&&(oe=We,Ht=se),et[se]<et[Zt]&&(Zt=se)}if(te)return-1;if(Ht>=0)return Z[Ht]=Math.min(1,Z[Ht]+Kt),et[Ht]=V,$[Ht]=it,q[Ht]=K,Z[Ht];if(Qt<0&&et[Zt]===V)return 1;let fe=Qt>=0?Qt:Zt;return $[fe]=it,q[fe]=K,Z[fe]=k||Kt>=1?1:Math.min(1,Kt),et[fe]=V,Z[fe]}let T={candidates:0,used:0,budget:G0,slots:ga,dropped:0,droppedIdx:new Int16Array(Ca),overCap:0},R=new Int16Array(Ca),W=new Float32Array(Ca),D=new Set,N=new Float32Array(Ca),U=0,v=it=>it.name||`${p1[it.kind]||"plain"} at view ${Math.round(it.x-1)},${Math.round(it.y-1)}`;function z(it,K,Kt,te){if(D.size>96)return;let Qt=[],Zt=0;for(let Ht=0;Ht<2;Ht++)for(let oe=0;oe<K;oe++){let fe=it[T.droppedIdx[oe]];if(!fe.name!=(Ht===1))continue;let se=v(fe);D.has(se)||(D.add(se),Zt++,Qt.length<4&&Qt.push(`"${se}" ${Math.round(N[oe]*100)} %`))}Zt!==0&&console.warn(`[renderer] light budget: ${Kt} analytic lights reach the view and ${te} are shown in full (env.lights.budget; important lights first, then nearest the view centre). Faded out: ${Qt.join(", ")}${Zt>Qt.length?`, +${Zt-Qt.length} more`:""}. Mark the light that must stay { important: true }, merge small lights (a string of lamps = a few lights), drop fills, or raise env.lights.budget (max ${ga}). stats.lightBudget lists them.`)}let O=new Float32Array(3),C=new Float32Array(4),tt=new Int32Array(Ne*2),mt=new Float32Array(Ne).fill(-10),gt=new Float32Array(Ne*2).fill(1),St=new Float32Array(2),Et=new Float32Array([1,1]),Mt={internalFormat:t.R8,format:t.RED,type:t.UNSIGNED_BYTE,filter:t.LINEAR},ot=Je(t,{width:1,height:1,data:new Uint8Array([255]),...Mt}),bt=null,nt=0,ut=0,wt=-1,_t=new Float32Array(4),Nt=new Float32Array(4),Dt={tex:ot,u:_t,rect:Nt};function Vt(it){let K=it.darkMap;return!K||!K.on||!K.data||!(K.cols>0&&K.rows>0)||K.data.length<K.cols*K.rows?!1:(K.version===wt&&bt||(t.activeTexture(t.TEXTURE7),t.pixelStorei(t.UNPACK_ALIGNMENT,1),!bt||K.cols!==nt||K.rows!==ut?(bt&&t.deleteTexture(bt),bt=Je(t,{width:K.cols,height:K.rows,data:K.data,...Mt}),nt=K.cols,ut=K.rows):(t.bindTexture(t.TEXTURE_2D,bt),t.texSubImage2D(t.TEXTURE_2D,0,0,0,nt,ut,t.RED,t.UNSIGNED_BYTE,K.data)),t.pixelStorei(t.UNPACK_ALIGNMENT,4),wt=K.version),!0)}let H=new Float32Array(4),ct=new Float32Array(4),Tt=new Float32Array(4),pt=new Float32Array(4),ft=new Float32Array(4),vt=new Float32Array(12),At=vt,It=vt.subarray(0,4),Pt=vt.subarray(4,8),Q=vt.subarray(8,12);function Lt(it){let K=it.ctx,Kt=K&&K.lights,te=it.pt;if(!Kt||!K.scene||te[0]<=0)return 0;let Qt=te[1],Zt=te[2],Ht=it.ptBreath[0],oe=it.ptBreath[1],fe=it.camI[0],se=it.camI[1],ve=it.pool,xe=it.ptTint,We=te[3]>=1?Math.min(ga,te[3]):G0,_e=it.time[0],he=_e>J?(_e-J)*60:_e===J?0:1e6,qe=it.ptArrive>=0?it.ptArrive:u1,vn=qe>0?he/qe:1;K.env!==G&&(G=K.env,k=!0,et.fill(-1e9)),V++,J=_e;for(let Fe=0;Fe<Kt.length;Fe++){let Ct=Kt[Fe];Ct.kind===1&&Ct.intensity>0&&Ct.radius>0&&_(Ct.x+fe,Ct.y+se,vn,!0)}K.pointRampFrame=K.frame;let Ve=0,Sn=0;for(let Fe=0;Fe<Kt.length;Fe++){let Ct=Kt[Fe];if(!(Ct.intensity>0)||!(Ct.radius>0)||Ct.kind!==1&&Ct.kind!==2&&Ct.kind!==3&&!(ve[0]>0&&Ct.intensity>=ve[2]&&Ct.radius>=24))continue;let ke=Ct.intensity,Y=Ct.radius,kt=1;if(Ct.kind===1){let ee=_(Ct.x+fe,Ct.y+se,vn,!1),fn=ee*ee*(3-2*ee);Ct.ramp=fn,ke*=fn,Ht>0&&(ke*=1+Ht*Math.sin(oe+(Ct.x+fe)*.731+(Ct.y+se)*.377))}if(Ct.kind===2){let ee=it.spark;if(ke=ee[0]*Math.min(1.6,Math.max(Ct.intensity,ee[2]*Math.min(1,Ct.intensity*10))),!(ke>.004))continue;Y=Ct.radius*ee[1],kt=-1}else if(Ct.kind===3){if(ke=Ct.intensity*it.glowL[0],Y=Ct.radius*it.glowL[1],kt=.001,!(ke>.004))continue}else if(Ct.kind!==1&&(ke=ve[0]*Math.min(1.5,Ct.intensity),Y=Ct.radius*ve[1],kt=0,!(ke>.004)))continue;let Ot=Y*Zt;if(Ct.x<-Ot||Ct.y<-Ot||Ct.x>a+Ot||Ct.y>r+Ot)continue;if(Ve>=Ca){Sn++;continue}let jt=Ct.x-a*.5,Xt=Ct.y-r*.5;E[Ve]=Math.sqrt(jt*jt+Xt*Xt)-Y+(Ct.kind===2?-4096:Ct.kind===1?0:Ct.kind===3?2048:4096)+(Ct.important?x1:0),R[Ve]=Fe;let re=Math.min(Ct.x+Ot,a+Ot-Ct.x),ae=Math.min(Ct.y+Ot,r+Ot-Ct.y);W[Ve]=Math.min(1,Math.min(re,ae)/Math.max(f1,Ot*.5)),P[Ve]=W[Ve]*(Ct.kind===1?Math.min(1,Ct.intensity*2):1);let ue=Ve*4,Ut=it.ptColor[3]>.5&&(Ct.kind===1||Ct.kind===2||Ct.kind!==3&&!(ve[3]>.5))?it.ptColor:Ct.color;F[ue]=Ct.x,F[ue+1]=Ct.y,F[ue+2]=Math.max(1,Y*Qt),F[ue+3]=Ot;let Ce=Ct.aspect;B[ue]=Ce>0?Ce:1,B[ue+1]=Ct.soft?1:0,B[ue+2]=0,B[ue+3]=0,X[ue]=Ut[0]*ke*xe[0],X[ue+1]=Ut[1]*ke*xe[1],X[ue+2]=Ut[2]*ke*xe[2],X[ue+3]=kt,Ve++}let Qn=Ve>We,De=0,Pe=0;for(let Fe=0;Fe<Ve;Fe++){let Ct=1,ke=E[Fe];if(Qn){let jt=0;for(let Xt=0;Xt<Ve;Xt++){if(Xt===Fe)continue;let re=(ke-E[Xt])*(1/c1)+.5;re>0&&(jt+=P[Xt]*(re<1?re:1))}if(Ct=We-jt,Ct<Af&&W[Fe]>=1&&(N[Pe]=Math.max(0,Ct),T.droppedIdx[Pe++]=R[Fe]),!(Ct>.004))continue;Ct>1&&(Ct=1)}let Y=De<ga?De:ga-1;if(De>=ga&&ke>=w[Y]){Qn&&Ct<Af||(N[Pe]=0,T.droppedIdx[Pe++]=R[Fe]);continue}for(;Y>0&&w[Y-1]>ke;){w[Y]=w[Y-1];for(let jt=0;jt<4;jt++)x[Y*4+jt]=x[(Y-1)*4+jt],p[Y*4+jt]=p[(Y-1)*4+jt],b[Y*4+jt]=b[(Y-1)*4+jt];Y--}w[Y]=ke;let kt=Y*4,Ot=Fe*4;x[kt]=F[Ot],x[kt+1]=F[Ot+1],x[kt+2]=F[Ot+2],x[kt+3]=F[Ot+3],p[kt]=X[Ot]*Ct,p[kt+1]=X[Ot+1]*Ct,p[kt+2]=X[Ot+2]*Ct,p[kt+3]=X[Ot+3],b[kt]=B[Ot],b[kt+1]=B[Ot+1],b[kt+2]=B[Ot+2],b[kt+3]=B[Ot+3],De<ga&&De++}k=!1,T.candidates=Ve,T.used=De,T.dropped=Pe,T.overCap=Sn;let Mn=0;for(let Fe=0;Fe<Pe;Fe++){let Ct=Kt[T.droppedIdx[Fe]];Mn=Math.imul(Mn^T.droppedIdx[Fe]+1,16777619),Mn=Math.imul(Mn^Math.round(Ct.x),16777619),Mn=Math.imul(Mn^Math.round(Ct.y),16777619)}return Pe>0&&Mn!==U&&z(Kt,Pe,Ve,We),U=Mn,Sn>0&&!D.has("#over")&&(D.add("#over"),console.warn(`[renderer] light budget: more than ${Ca} analytic lights reach the view; ${Sn} were ignored this frame. Merge small lights (a string of lamps = a few lights, not one each).`)),De}return{target:s,scratch:i,pointStats:T,get texture(){return s.tex[0]},get dark(){return Dt.tex=_t[3]>.5&&bt?bt:ot,Dt},get materials(){return t.activeTexture(t.TEXTURE9),g(),t.activeTexture(t.TEXTURE0),d},render(it,K,Kt=0,te=s){te.bind(),t.disable(t.BLEND),t.useProgram(l.program);let Qt=Lt(K);t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,it.gAlbedo),t.activeTexture(t.TEXTURE1),t.bindTexture(t.TEXTURE_2D,it.gAux),t.activeTexture(t.TEXTURE2),t.bindTexture(t.TEXTURE_2D,it.sun),t.activeTexture(t.TEXTURE3),t.bindTexture(t.TEXTURE_2D,it.gi),t.activeTexture(t.TEXTURE4),t.bindTexture(t.TEXTURE_2D,it.shafts),t.activeTexture(t.TEXTURE5),t.bindTexture(t.TEXTURE_2D,it.giDir||it.gi),t.activeTexture(t.TEXTURE6),t.bindTexture(t.TEXTURE_2D,Qt>0?K.ctx.scene:it.gAlbedo);let Zt=K.darkU[3]>.5&&Vt(K);t.activeTexture(t.TEXTURE7),t.bindTexture(t.TEXTURE_2D,Zt&&bt?bt:ot);let Ht=it.gMat;t.activeTexture(t.TEXTURE8),t.bindTexture(t.TEXTURE_2D,Ht||ot),t.activeTexture(t.TEXTURE9),g(),t.bindTexture(t.TEXTURE_2D,d);let oe=K.matK;u[0]=Ht&&it.matOn?1:0,u[1]=oe?oe[1]:.6,u[2]=oe?oe[2]:.3,u[3]=oe?oe[3]:0,t.uniform4fv(c.u_matK,u);{let he=K.grade,qe=K.tint,vn=Math.max(.001,he[0]);h[0]=1/Math.max(.001,he[1]),h[1]=1/(vn*Math.max(.001,qe[0])),h[2]=1/(vn*Math.max(.001,qe[1])),h[3]=1/(vn*Math.max(.001,qe[2])),t.uniform4fv(c.u_unlit,h)}if(Zt){let he=K.darkMap,qe=he.tile>0?he.tile:8;_t[0]=K.darkU[0],_t[1]=K.darkU[1],_t[2]=K.darkU[2],_t[3]=1,Nt[0]=he.x,Nt[1]=he.y,Nt[2]=1/(he.cols*qe),Nt[3]=1/(he.rows*qe),t.uniform4fv(c.u_darkRect,Nt),t.uniform3fv(c.u_giSky,K.giSkyL)}else _t[0]=0,_t[1]=0,_t[2]=1,_t[3]=0;t.uniform4fv(c.u_dark,_t),t.uniform4fv(c.u_ptDith,K.ptDith),t.uniform4fv(c.u_ptW,K.ptW),t.uniform4fv(c.u_poolQ,K.poolQ),t.uniform4fv(c.u_toe2,K.toe2),t.uniform4fv(c.u_ambL,K.ambL),t.uniform4fv(c.u_warm,K.warm);let fe=K.skyLv;if(fe[0]>.5){let he=a-2,qe=r-2,vn=(fe[2]>0?fe[2]:K.skyGlow[2])*qe;H[0]=K.skyTop[0],H[1]=K.skyTop[1],H[2]=K.skyTop[2],H[3]=fe[0],ct[0]=K.skyBottom[0],ct[1]=K.skyBottom[1],ct[2]=K.skyBottom[2],ct[3]=fe[1],Tt[0]=K.skyGlowColor[0],Tt[1]=K.skyGlowColor[1],Tt[2]=K.skyGlowColor[2],Tt[3]=fe[3],pt[0]=K.skyGlow[0]*he,pt[1]=K.skyGlow[1]*qe,pt[2]=1/Math.max(1,K.skyGlow[2]*qe),pt[3]=1/Math.max(1,vn),ft[0]=K.skyGlowPar||0,ft[1]=K.skyGlowParY||0,ft[2]=qe,ft[3]=0,t.uniform4fv(c.u_skyB,ct),t.uniform4fv(c.u_skyG,Tt),t.uniform4fv(c.u_skyP,pt),t.uniform4fv(c.u_skyQ,ft),fe[3]>.5&&t.uniform3fv(c.u_skyRamp,K.skyRamp)}else H[3]=0;t.uniform4fv(c.u_skyA,H),t.uniform2f(c.u_camera,K.camI[0],K.camI[1]);let se=K.cls;se?(t.uniform1fv(c.u_clsZ,se.z),t.uniform1i(c.u_clsWorld,se.world),t.uniform1i(c.u_clsSky,se.sky),t.uniform1i(c.u_clsCount,se.count),t.uniform2iv(c.u_clsScroll,se.scroll),t.uniform2fv(c.u_clsPar,se.par),t.uniform2fv(c.u_camRange,se.camRange),t.uniform2fv(c.u_farPar,se.farPar)):(t.uniform1fv(c.u_clsZ,mt),t.uniform1i(c.u_clsWorld,0),t.uniform1i(c.u_clsSky,-1),t.uniform1i(c.u_clsCount,1),tt[0]=K.camI[0]-1,tt[1]=K.camI[1]-1,t.uniform2iv(c.u_clsScroll,tt),t.uniform2fv(c.u_clsPar,gt),t.uniform2fv(c.u_camRange,St),t.uniform2fv(c.u_farPar,Et));let ve=!!it.frozen&&!!se&&K.frz[2]>.5;C[0]=ve?K.frz[0]:0,C[1]=ve?K.frz[1]:0,C[2]=ve?1:0,C[3]=0,t.uniform4fv(c.u_frz,C),ve&&t.uniform4fv(c.u_frzBand,K.frzBand),t.uniform1i(c.u_frzCls,ve&&K.frzOverlay&&se.far>=0?se.far:-1),t.uniform4fv(c.u_giFar,K.giFar),t.uniform3fv(c.u_ambNear,Zt?K.ambNear0:K.ambNear),t.uniform3fv(c.u_ambFar,Zt?K.ambFar0:K.ambFar),t.uniform3fv(c.u_sunColor,Zt?K.sunColor0:K.sunColor),t.uniform3fv(c.u_ambNearF,K.farAmbNear),t.uniform3fv(c.u_ambFarF,K.farAmbFar),t.uniform3fv(c.u_sunColorF,K.farSun),t.uniform4fv(c.u_sun,K.sun),y[0]=K.gi[0],y[1]=K.gi[1],y[2]=K.gi[2],y[3]=it.giDir?K.gi[3]:0,t.uniform4fv(c.u_gi,y),t.uniform4fv(c.u_light,K.light),t.uniform3fv(c.u_fogNear,K.fogNear),t.uniform3fv(c.u_fogFar,K.fogFar),t.uniform4fv(c.u_fog,K.fog),M[0]=K.fog2[0]===K.fog2[0]?K.fog2[0]:K.camI[1]+(r-2),M[1]=K.fog2[1],M[2]=K.fog2[2],M[3]=K.fog2[3],t.uniform4fv(c.u_fog2,M),t.uniform3fv(c.u_shaft,K.shaft),t.uniform4fv(c.u_shaftCol,K.shaftCol),t.uniform4fv(c.u_shaftQ,K.shaftQ),t.uniform4fv(c.u_far,K.far),t.uniform4fv(c.u_far2,K.far2),t.uniform4fv(c.u_misc,K.misc);let xe=ve?K.frzBeam:K.ctx&&K.ctx.shaftBeam;xe&&xe[0]>.5?(At[0]=xe[1],At[1]=xe[2],At[2]=xe[3],At[3]=xe[4],At[4]=xe[5],At[5]=xe[6],At[6]=xe[7],At[7]=xe[8],At[8]=xe[9],At[9]=xe[10],At[10]=xe[11],At[11]=xe[12]):At[0]=0,t.uniform4fv(c.u_beamA,It),t.uniform4fv(c.u_beamB,Pt),t.uniform4fv(c.u_beamC,Q);let We=K.frame;if(We[3]>0){let he=K.grade,qe=K.tint,vn=Math.max(.001,he[1]),Ve=Math.max(.001,he[0]);for(let Sn=0;Sn<3;Sn++){let Qn=(d1(We[Sn])-.5)/vn+.5;S[Sn]=h1(Math.min(1,Math.max(0,Qn)))/(Ve*Math.max(.001,qe[Sn]))}S[3]=We[3]}else S[3]=0;t.uniform4fv(c.u_frame,S),t.uniform1i(c.u_ptCount,Qt),t.uniform4fv(c.u_actor,K.actor),t.uniform4fv(c.u_toe,K.toe);let _e=Math.min(Lr,K.areaCount|0);if(t.uniform1i(c.u_areaCount,_e),_e>0&&(t.uniform4fv(c.u_area,K.area),t.uniform4fv(c.u_areaCol,K.areaCol),t.uniform4fv(c.u_areaK,K.areaK),t.uniform3fv(c.u_areaLv,K.areaLv)),t.uniform4fv(c.u_rimCol,K.rimCol),K.rimCol[3]>.5){t.uniform4fv(c.u_rim,K.rim),t.uniform4fv(c.u_rimK,K.rimK),t.uniform4fv(c.u_rimP,K.rimP);let he=K.playExt;t.uniform4i(c.u_rimExt,he[0]-K.camI[0]+1,he[1]-K.camI[1]+1,he[2]-K.camI[0]+1,he[3]-K.camI[1]+1)}if(t.uniform4fv(c.u_fogL,K.fogL),t.uniform4fv(c.u_fogLK,K.fogLK),Qt>0){t.uniform4fv(c.u_ptPos,x),t.uniform4fv(c.u_ptCol,p),t.uniform4fv(c.u_ptExt,b),t.uniform3fv(c.u_ptT,K.ptT);let he=K.ptV,qe=K.pt[0];O[0]=he[0]*qe,O[1]=he[1]*qe,O[2]=he[2]*qe,t.uniform3fv(c.u_ptV,O),t.uniform4fv(c.u_ptOpt,K.ptOpt),t.uniform4fv(c.u_ptQ,K.ptQ),t.uniform3fv(c.u_ptNear,K.ptNear),t.uniform2fv(c.u_ptN,K.ptN)}return t.uniform1f(c.u_giRange,it.giRange|0),t.uniform1i(c.u_mode,Kt),t.bindVertexArray(null),t.drawArrays(t.TRIANGLES,0,3),t.activeTexture(t.TEXTURE8),t.bindTexture(t.TEXTURE_2D,null),t.activeTexture(t.TEXTURE7),t.bindTexture(t.TEXTURE_2D,null),t.activeTexture(t.TEXTURE6),t.bindTexture(t.TEXTURE_2D,null),t.activeTexture(t.TEXTURE0),te.tex[0]},dispose(){s.dispose(),i.dispose(),bt&&t.deleteTexture(bt),t.deleteTexture(ot),t.deleteTexture(d),t.deleteProgram(l.program)}}}var fi,G0,c1,f1,Ca,u1,ci,h1,d1,m1,p1,Af,x1,$0=Ye(()=>{Vn();X0();Yr();cr();fi=Object.freeze({normal:0,fog:1,light:2,haze:3}),G0=12,c1=96,f1=48,Ca=64,u1=9,ci=48,h1=t=>t<=.04045?t/12.92:Math.pow((t+.055)/1.055,2.4),d1=t=>t<=0?0:t<=.0031308?t*12.92:1.055*Math.pow(t,1/2.4)-.055,m1=Object.freeze({plain:0,point:1,spark:2,glow:3}),p1=["plain","point","spark","glow"],Af=.25,x1=-8192});var Tf,_s,H0,W0,ui,Sf,Ef,zf,V0,Rf,Ff,Lf,If,Of,Nf,Df=Ye(()=>{Da();Tf=0,_s=1,H0=2,W0=3,ui=4,Sf=5,Ef=6,zf=7,V0=9,Rf=8,Ff=10,Lf=11,If=12,Of=`#version 300 es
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
`,Nf=`${Ln}
${Na}
${cs}
${zr}
${ls}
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
`});var Cf,hi,Ua,Pf,di,Y0=Ye(()=>{Vn();on();Df();Cf=6,hi=26,Ua=hi*4,Pf=(t,e)=>{let n=e<=0?0:e>=1?255:e*255+.5|0;return(t>>16&255|t&65280|(t&255)<<16|n<<24)>>>0},di=class{constructor(e=2048){this._cap=e,this._buf=new ArrayBuffer(e*Ua),this._f=new Float32Array(this._buf),this._u=new Uint32Array(this._buf),this.count=0,this.lastCount=0,this._gain=1,this._flags=0,this._air=!1,this._on=0,this._clear=0,this.skipAir=!1,this._vs=new Float32Array(13),this._ss=new Float32Array(5),this._hs=new Float32Array(5),this._cs=new Float32Array(10),this._ms=new Float32Array(12),this._readsScene=!1,this._sceneCopy=null,this._dummy=null,this._resetVeil(),this._gl=null,this._prog=null,this._vao=null,this._vbo=null,this._bufW=0,this._bufH=0}resetStyle(){return this._gain=1,this._flags=0,this._air=!1,this._on=0,this._clear=0,this._resetVeil(),this}_resetVeil(){let e=this._vs;e[0]=24,e[1]=24,e[2]=3,e[3]=.6,e[4]=.5,e[5]=1,e[6]=0,e[7]=.25,e[8]=Math.atan2(-1,-1),e[9]=0,e[10]=0,e[11]=0,e[12]=0;let n=this._ss;n[0]=.6,n[1]=1,n[2]=.6,n[3]=1,n[4]=0;let a=this._hs;a[0]=1,a[1]=32,a[2]=.3,a[3]=1,a[4]=0;let r=this._cs;r[0]=22,r[1]=22,r[2]=1,r[3]=.3,r[4]=.25,r[5]=1,r[6]=1,r[7]=1,r[8]=0,r[9]=0;let o=this._ms;o[0]=1,o[1]=1,o[2]=.35,o[3]=1,o[4]=0,o[5]=0,o[6]=0,o[7]=0,o[8]=0,o[9]=0,o[10]=0,o[11]=0}mirrorStyle(e){let n=this._ms;if(e.row!==void 0&&(n[0]=Math.max(1,Math.round(e.row))),e.jitter!==void 0&&(n[1]=Math.max(0,e.jitter)),e.gap!==void 0&&(n[2]=Math.max(0,Math.min(1,e.gap))),e.stretch!==void 0&&(n[3]=Math.max(.05,e.stretch)),e.src!==void 0){let a=e.src;a&&a.length>=2?(n[4]=Math.max(1,cn(Math.min(a[0],a[1]))),n[5]=Math.max(1,cn(Math.max(a[0],a[1])))):(n[4]=0,n[5]=0)}return e.seed!==void 0&&(n[6]=e.seed|0),e.axis!==void 0&&(n[7]=e.axis==="x"?1:0),e.dx!==void 0&&(n[8]=Math.round(e.dx)),e.fade!==void 0&&(n[9]=Math.max(0,Math.min(1,e.fade))),e.smear!==void 0&&(n[10]=Math.max(0,Math.round(e.smear))),e.depth!==void 0&&(n[11]=Math.max(0,e.depth)),this}mirror(e,n,a,r,o,s=16777215,i=1,l=0){if(!(a>0)||!(r>0)||!(i>0))return this;let c=this._ms,f=this._put(If,e,n,e+a,n+r,o,s,i,Math.floor(l),c[6]);if(f<0)return this;let u=this._f;return u[f+10]=c[0],u[f+11]=c[1],u[f+12]=c[2],u[f+13]=c[3],u[f+14]=c[4],u[f+15]=c[5],u[f+16]=c[7],u[f+17]=c[8],u[f+18]=c[9],u[f+19]=c[10],u[f+20]=c[11],this._readsScene=!0,this}shimmerStyle(e){let n=this._hs;return e.row!==void 0&&(n[0]=Math.max(1,Math.round(e.row))),e.cell!==void 0&&(n[1]=Math.max(0,e.cell)),e.edge!==void 0&&(n[2]=Math.max(0,e.edge)),e.parallax!==void 0&&(n[3]=e.parallax),e.seed!==void 0&&(n[4]=e.seed|0),this}causticStyle(e){let n=this._cs;return e.cell!==void 0&&(typeof e.cell=="number"?(n[0]=e.cell,n[1]=e.cell):(n[0]=e.cell[0],n[1]=e.cell[1])),e.width!==void 0&&(n[2]=Math.max(.5,e.width)),e.grain!==void 0&&(n[3]=e.grain),e.edge!==void 0&&(n[4]=e.edge),e.fade!==void 0&&(n[5]=e.fade[0],n[6]=e.fade[1]),e.parallax!==void 0&&(n[7]=e.parallax),e.seed!==void 0&&(n[8]=e.seed|0),this}shimmer(e,n,a,r,o=1,s=0){if(!(a>0)||!(r>0)||!(o>=.5)||this.skipAir)return this;let i=this._put(Ff,e,n,e+a,n+r,o,0,1,s,this._hs[4]);if(i<0)return this;let l=this._f,c=this._hs;return l[i+10]=c[0],l[i+11]=c[1],l[i+12]=c[2],l[i+13]=c[3],this._readsScene=!0,this}caustic(e,n,a,r,o,s=1,i=0){if(!(a>0)||!(r>0)||!(s>0))return this;let l=this._cs,c=this._put(Lf,e,n,e+a,n+r,l[2],o,s,i,l[8]);if(c<0)return this;let f=this._f;return f[c+10]=l[0],f[c+11]=l[1],f[c+12]=l[3],f[c+13]=l[4],f[c+14]=l[5],f[c+15]=l[6],f[c+16]=l[7],this}veilStyle(e){let n=this._vs;return e.cell!==void 0&&(typeof e.cell=="number"?(n[0]=e.cell,n[1]=e.cell):(n[0]=e.cell[0],n[1]=e.cell[1])),e.levels!==void 0&&(n[2]=Math.max(1,Math.min(15,Math.round(e.levels)))),e.grain!==void 0&&(n[3]=e.grain),e.edge!==void 0&&(n[4]=e.edge),e.parallax!==void 0&&(n[5]=e.parallax),e.shade!==void 0&&(n[6]=e.shade),e.dither!==void 0&&(n[7]=e.dither),e.light!==void 0&&(n[8]=Math.atan2(e.light[1],e.light[0])),e.wrap!==void 0&&(n[9]=Math.max(0,Math.round(e.wrap))),e.seed!==void 0&&(n[10]=e.seed|0),e.core!==void 0&&(n[11]=Math.max(0,Math.min(1,e.core))),e.turn!==void 0&&(n[12]=e.turn==="axis"?NaN:+e.turn||0),this}streakStyle(e){let n=this._ss;return e.gap!==void 0&&(n[0]=e.gap),e.jitter!==void 0&&(n[1]=e.jitter),e.taper!==void 0&&(n[2]=e.taper),e.row!==void 0&&(n[3]=Math.max(1,Math.round(e.row))),e.dir!==void 0&&(n[4]=e.dir==="right"?1:e.dir==="up"?2:e.dir==="left"?3:0),this}style(e){if(e.air!==void 0&&(this._air=!!e.air),e.on!==void 0){let a=e.on;this._on=a&&a.length>=2?Math.max(1,cn(Math.min(a[0],a[1])))*256+Math.max(1,cn(Math.max(a[0],a[1]))):0}e.absorb!==void 0&&(this._clear=1-Math.max(0,Math.min(1,e.absorb)));let n=this._flags;return e.blend!==void 0&&(n=n&-65281|(e.blend==="add"?256:e.blend==="mix"?512:0)),e.lit!==void 0&&(n=n&-65537|(e.lit?65536:0)),e.onMat!==void 0&&(n=n&-131073|(e.onMat?131072:0)),e.z!==void 0&&(n=n&16777215|(e.z>0?cn(e.z):0)<<24),e.gain!==void 0&&(this._gain=e.gain),this._flags=n>>>0,this}clear(){return this.count=0,this._readsScene=!1,this}_next(){if(this.count===this._cap){let e=this._cap*2,n=new ArrayBuffer(e*Ua);new Uint32Array(n).set(this._u),this._buf=n,this._f=new Float32Array(n),this._u=new Uint32Array(n),this._cap=e}return this.count++*hi}_put(e,n,a,r,o,s,i,l,c=0,f=0){if(this._air&&this.skipAir)return-1;let u=this._next(),h=this._f,d=this._u;h[u]=n,h[u+1]=a,h[u+2]=r,h[u+3]=o,h[u+4]=s,h[u+5]=this._gain,h[u+6]=c,h[u+7]=f,d[u+8]=Pf(i,l),d[u+9]=(this._flags|e)>>>0;for(let m=10;m<hi;m++)h[u+m]=0;return h[u+22]=this._on,h[u+24]=this._clear,(this._flags&65280)===512&&(this._readsScene=!0),u}veil(e,n,a,r,o,s=1,i=0,l=0){return this._veil(Ef,e,n,a,r,o,s,i,l)}veilRect(e,n,a,r,o,s=1,i=0,l=0){return this._veil(zf,e+a/2,n+r/2,a/2,r/2,o,s,i,l)}plume(e,n,a,r,o,s,i,l=1,c=0,f=0,u=0,h=0){if(!(l>0)||!(o>0||s>0))return this;let d=this._veilRec(V0,e,n,a,r,i,l,u,h);if(d>=0){let m=this._f;m[d+18]=o,m[d+19]=s,m[d+20]=c,m[d+21]=f,m[d+25]!==m[d+25]&&(m[d+25]=Math.atan2(a-e,r-n))}return this}_veilRec(e,n,a,r,o,s,i,l,c){let f=this._vs,u=this._put(e,n,a,r,o,f[8],s,i,l,c+f[10]*997);if(u<0)return u;let h=this._f;return h[u+10]=f[0],h[u+11]=f[1],h[u+12]=f[2]+16*f[9],h[u+13]=f[3],h[u+14]=f[4],h[u+15]=f[5],h[u+16]=f[6],h[u+17]=f[7],h[u+23]=f[11],h[u+25]=f[12]!==f[12]&&e!==V0?0:f[12],u}_veil(e,n,a,r,o,s,i,l,c){return!(i>0)||!(r>0)||!(o>0)?this:(this._veilRec(e,n,a,r,o,s,i,l,c),this)}streak(e,n,a,r,o,s=1,i=0,l=0){if(!(s>0)||!(a>0)||!(r>0))return this;let c=this._put(Rf,e,n,a,r,this._ss[4],o,s,i|0,Math.floor(l));if(c<0)return this;let f=this._f,u=this._ss;return f[c+10]=u[0],f[c+11]=u[1],f[c+12]=u[2],f[c+13]=u[3],this}tri(e,n,a,r,o,s,i,l=1){return l>0&&this._put(ui,e,n,a,r,0,i,l,o,s),this}quad(e,n,a,r,o,s,i,l,c,f=1){return f<=0?this:(this._put(ui,e,n,a,r,0,c,f,o,s),this._put(ui,e,n,o,s,0,c,f,i,l),this)}poly(e,n,a=1,r=e.length>>1){if(a<=0||r<3)return this;let o=e[0],s=e[1];for(let i=1;i+1<r;i++)this._put(ui,o,s,e[i*2],e[i*2+1],0,n,a,e[i*2+2],e[i*2+3]);return this}band(e,n,a,r,o,s,i,l=1){let c=a-e,f=r-n,u=Math.sqrt(c*c+f*f);if(l<=0||u<1e-6)return this;let h=-f/u,d=c/u,m=o*.5,g=s*.5;return this.quad(e+h*m,n+d*m,a+h*g,r+d*g,a-h*g,r-d*g,e-h*m,n-d*m,i,l)}ring(e,n,a,r,o,s=1,i=1){return s>0&&a>0&&r>0&&this._put(Sf,e,n,a,r,0,o,s,i>0?i:1,0),this}star(e,n,a,r,o=1,s=1){if(!(o>0))return this;let i=Math.floor(e),l=Math.floor(n),c=s>=2?2:1,f=Math.max(0,Math.round(a));if(this.rect(i,l,c,c,r,o),f<1)return this;let u=Math.ceil(f/2),h=f-u;if(this.rect(i-u,l,u,c,r,o).rect(i+c,l,u,c,r,o),this.rect(i,l-u,c,u,r,o).rect(i,l+c,c,u,r,o),h>0){let d=o*.5;this.rect(i-f,l,h,c,r,d).rect(i+c+u,l,h,c,r,d),this.rect(i,l-f,c,h,r,d).rect(i,l+c+u,c,h,r,d)}return this}ellipse(e,n,a,r,o,s=1){return a>0&&r>0?this.ring(e,n,a,a,o,s,r/a):this}glow(e,n,a,r,o=1,s=2){return a>0&&o>0&&this._put(Tf,e,n,a,s,0,r,o),this}rect(e,n,a,r,o,s=1){return a<0&&(e+=a,a=-a),r<0&&(n+=r,r=-r),a>0&&r>0&&s>0&&this._put(_s,e,n,e+a,n+r,0,o,s),this}line(e,n,a,r,o,s,i=1){if(i<=0)return this;if(o<1.5){let l=a-e,c=r-n;if(Math.abs(l)>=Math.abs(c)?l<0:c<0){let f=e;e=a,a=f,f=n,n=r,r=f}this._put(H0,e,n,a,r,0,s,i)}else this._put(H0,e,n,a,r,o*.5,s,i);return this}circle(e,n,a,r,o=1){return o<=0?this:a<.75?this.point(e,n,1,r,o):(this._put(W0,e,n,a,0,0,r,o),this)}point(e,n,a,r,o=1){if(o<=0)return this;let s=a<1?1:Math.round(a),i=Math.floor(e-(s-1)*.5),l=Math.floor(n-(s-1)*.5);return this._put(_s,i,l,i+s,l+s,0,r,o),this}pixel(e,n,a,r=1){return this.point(e,n,1,a,r)}points(e,n){if(this._air&&this.skipAir)return this;let a=this._flags,r=this._gain;for(let o=0,s=0;o<n;o++,s+=Cf){let i=e[s+4];if(!(i>0))continue;let l=this._next(),c=this._f,f=this._u,u=e[s+2],h=_s;if(e[s+5]>=.5&&u*.5>=.75)h=W0,c[l]=e[s],c[l+1]=e[s+1],c[l+2]=u*.5,c[l+3]=0;else{let d=e[s+5]>=.5||u<1?1:Math.round(u),m=(d-1)*.5,g=Math.floor(e[s]-m),y=Math.floor(e[s+1]-m);c[l]=g,c[l+1]=y,c[l+2]=g+d,c[l+3]=y+d}c[l+4]=0,c[l+5]=r,c[l+6]=0,c[l+7]=0,f[l+8]=Pf(e[s+3]|0,i),f[l+9]=(a|h)>>>0;for(let d=10;d<hi;d++)c[l+d]=0;c[l+22]=this._on,c[l+24]=this._clear,(a&65280)===512&&(this._readsScene=!0)}return this}init(e,n){this._gl=e,this._bufW=n.width,this._bufH=n.height;let a=this._prog=Ee(e,Of,Nf,"fx");e.useProgram(a.program),e.uniform1i(a.loc.u_aux,0),e.uniform1i(a.loc.u_sun,1),e.uniform1i(a.loc.u_giTex,2),e.uniform1i(a.loc.u_darkMap,3),e.uniform1i(a.loc.u_scene,4),e.uniform1i(a.loc.u_mat,5),e.uniform1i(a.loc.u_matTab,6),this._dummy=Je(e,{width:1,height:1,data:new Uint8Array(4)}),e.uniform2f(a.loc.u_bufSize,n.width,n.height),e.uniform2f(a.loc.u_invBuf,1/n.width,1/n.height),this._vao=e.createVertexArray(),this._vbo=e.createBuffer(),e.bindVertexArray(this._vao),e.bindBuffer(e.ARRAY_BUFFER,this._vbo),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,4,e.FLOAT,!1,Ua,0),e.vertexAttribDivisor(0,1),e.enableVertexAttribArray(1),e.vertexAttribPointer(1,4,e.FLOAT,!1,Ua,16),e.vertexAttribDivisor(1,1),e.enableVertexAttribArray(2),e.vertexAttribPointer(2,4,e.UNSIGNED_BYTE,!0,Ua,32),e.vertexAttribDivisor(2,1),e.enableVertexAttribArray(3),e.vertexAttribIPointer(3,4,e.UNSIGNED_BYTE,Ua,36),e.vertexAttribDivisor(3,1),e.enableVertexAttribArray(4),e.vertexAttribPointer(4,4,e.FLOAT,!1,Ua,40),e.vertexAttribDivisor(4,1),e.enableVertexAttribArray(5),e.vertexAttribPointer(5,4,e.FLOAT,!1,Ua,56),e.vertexAttribDivisor(5,1),e.enableVertexAttribArray(6),e.vertexAttribPointer(6,4,e.FLOAT,!1,Ua,72),e.vertexAttribDivisor(6,1),e.enableVertexAttribArray(7),e.vertexAttribPointer(7,4,e.FLOAT,!1,Ua,88),e.vertexAttribDivisor(7,1),e.bindVertexArray(null),e.bindBuffer(e.ARRAY_BUFFER,null)}flush(e,n,a){let r=this._gl,o=this.count,s=this._prog;if(this.lastCount=o,!r||!s||o===0)return 0;let i=this._readsScene?this._copyScene(r,e):null;e.bind(),r.enable(r.BLEND),r.blendFunc(r.ONE,r.ONE_MINUS_SRC_ALPHA),r.colorMask(!0,!0,!0,!1),r.useProgram(s.program),r.activeTexture(r.TEXTURE0),r.bindTexture(r.TEXTURE_2D,n.gAux),r.activeTexture(r.TEXTURE1),r.bindTexture(r.TEXTURE_2D,n.sun),r.activeTexture(r.TEXTURE2),r.bindTexture(r.TEXTURE_2D,n.gi),r.uniform2f(s.loc.u_origin,a.camI[0]-1,a.camI[1]-1),r.uniform2f(s.loc.u_camF,a.camF[0],a.camF[1]),r.uniform3fv(s.loc.u_ambient,a.ambNear),r.uniform3fv(s.loc.u_sunColor,a.sunColor),r.uniform4fv(s.loc.u_gi,a.gi),r.uniform1f(s.loc.u_giRange,n.giRange|0);let l=n.dark;return l&&l.tex?(r.activeTexture(r.TEXTURE3),r.bindTexture(r.TEXTURE_2D,l.tex),r.uniform4fv(s.loc.u_dark,l.u),r.uniform4fv(s.loc.u_darkRect,l.rect)):r.uniform4f(s.loc.u_dark,0,0,1,0),r.activeTexture(r.TEXTURE4),r.bindTexture(r.TEXTURE_2D,i||this._dummy),r.activeTexture(r.TEXTURE5),r.bindTexture(r.TEXTURE_2D,n.gMat||this._dummy),r.activeTexture(r.TEXTURE6),r.bindTexture(r.TEXTURE_2D,n.matTab||this._dummy),r.activeTexture(r.TEXTURE0),r.bindVertexArray(this._vao),r.bindBuffer(r.ARRAY_BUFFER,this._vbo),r.bufferData(r.ARRAY_BUFFER,this._cap*Ua,r.STREAM_DRAW),r.bufferSubData(r.ARRAY_BUFFER,0,this._u,0,o*hi),r.drawArraysInstanced(r.TRIANGLE_STRIP,0,4,o),r.bindVertexArray(null),r.colorMask(!0,!0,!0,!0),r.disable(r.BLEND),o}_copyScene(e,n){let a=this._sceneCopy;if(!a||a.width!==n.width||a.height!==n.height){a&&a.dispose(),e.bindFramebuffer(e.FRAMEBUFFER,n.fbo);let r=e.getFramebufferAttachmentParameter(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.FRAMEBUFFER_ATTACHMENT_COMPONENT_TYPE),o=e.getFramebufferAttachmentParameter(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.FRAMEBUFFER_ATTACHMENT_RED_SIZE),s=r===e.FLOAT?o>16?{internalFormat:e.RGBA32F,format:e.RGBA,type:e.FLOAT}:{internalFormat:e.RGBA16F,format:e.RGBA,type:e.HALF_FLOAT}:{internalFormat:e.RGBA8,format:e.RGBA,type:e.UNSIGNED_BYTE};a=this._sceneCopy=ye(e,{width:n.width,height:n.height,attachments:[s]})}return e.bindFramebuffer(e.READ_FRAMEBUFFER,n.fbo),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,a.fbo),e.blitFramebuffer(0,0,n.width,n.height,0,0,n.width,n.height,e.COLOR_BUFFER_BIT,e.NEAREST),e.bindFramebuffer(e.FRAMEBUFFER,null),a.tex[0]}dispose(){let e=this._gl;e&&(this._sceneCopy&&(this._sceneCopy.dispose(),this._sceneCopy=null),this._dummy&&(e.deleteTexture(this._dummy),this._dummy=null),this._prog&&e.deleteProgram(this._prog.program),this._vao&&e.deleteVertexArray(this._vao),this._vbo&&e.deleteBuffer(this._vbo),this._prog=null,this._vao=null,this._vbo=null,this._gl=null)}}});var Uf,K0,Bf,jf,Xf,qf=Ye(()=>{Da();Uf=`${Ln}
${Na}
${zr}
${ur}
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
`,K0=Object.freeze({albedo:1,depth:2,normal:3,emissive:4,occluder:5,scene:6,sun:7,gi:8,shafts:9,linear:10,lightHatch:11,lightStops:12,shadow:13,material:14,occlusion:15}),Bf=9,jf=3,Xf=`${Ln}
${Na}
${ur}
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
`});function Gf(t,e,n){let a=n.width,r=n.height,o=ye(t,{width:a,height:r,attachments:[{filter:t.LINEAR}]}),s=ye(t,{width:a,height:r,attachments:[{filter:t.LINEAR}]}),i=Ee(t,je,Uf,"grade"),l=i.loc;t.useProgram(i.program),t.uniform1i(l.u_hdr,0),t.uniform1i(l.u_bloom,1),t.uniform1i(l.u_aux,2),t.uniform1i(l.u_palA,3),t.uniform1i(l.u_palB,4),t.uniform1i(l.u_lutA,5),t.uniform1i(l.u_lutB,6),t.uniform1i(l.u_albedo,7),t.uniform2f(l.u_invBuf,1/a,1/r);let c=Ee(t,je,Xf,"debugview"),f=c.loc;t.useProgram(c.program),t.uniform1i(f.u_albedo,0),t.uniform1i(f.u_aux,1),t.uniform1i(f.u_tex,2),t.uniform2f(f.u_invBuf,1/a,1/r);let u=Je(t,{width:1,height:1,depth:1,data:new Uint8Array([0,0,0,255])}),h=Je(t,{width:1,height:1,data:new Uint8Array([0,0,0,255])}),d=new Float32Array(4),m=new Float32Array(1),g=new Float32Array(4),y=new Float32Array(4),M=new Float32Array(4),S=new Map,x=new Set;function p(w){if(w==null)return null;let E=S.get(w);if(E!==void 0)return E;let P=U0(w);if(!P)return x.has(w)||(x.add(w),console.warn(`[lut] palette "${String(w)}" is not registered \u2014 passing colours through`)),null;let F=P.size,X={lut:Je(t,{width:F,height:F,depth:F,data:P.data}),pal:Je(t,{width:256,height:1,data:P.palette}),size:F,buildMs:P.buildMs};return S.set(w,X),t.bindTexture(t.TEXTURE_3D,null),t.bindTexture(t.TEXTURE_2D,null),X}function b(w,E){t.uniform1fv(w.u_clsZ,E.z),t.uniform1i(w.u_clsWorld,E.world),t.uniform1i(w.u_clsSky,E.sky),t.uniform1i(w.u_clsCount,E.count)}return{target:o,scratch:s,get texture(){return o.tex[0]},resolve:p,render(w,E,P,F,X,B,$=o,q=null){let Z=B?p(F.palette):null,et=Z&&F.opts[1]>0?p(F.paletteB):null;$.bind(),t.disable(t.BLEND),t.useProgram(i.program),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,w),t.activeTexture(t.TEXTURE1),t.bindTexture(t.TEXTURE_2D,E),t.activeTexture(t.TEXTURE2),t.bindTexture(t.TEXTURE_2D,P),t.activeTexture(t.TEXTURE3),t.bindTexture(t.TEXTURE_2D,Z?Z.pal:h),t.activeTexture(t.TEXTURE4),t.bindTexture(t.TEXTURE_2D,et?et.pal:h),t.activeTexture(t.TEXTURE5),t.bindTexture(t.TEXTURE_3D,Z?Z.lut:u),t.activeTexture(t.TEXTURE6),t.bindTexture(t.TEXTURE_3D,et?et.lut:u),t.activeTexture(t.TEXTURE7),t.bindTexture(t.TEXTURE_2D,q||h),y[0]=q&&F.land?F.land[0]:0,y[1]=F.land?F.land[1]:0,y[2]=F.land?F.land[2]:0,t.uniform4fv(l.u_land,y),t.uniform4fv(l.u_grade,F.grade),t.uniform3fv(l.u_tint,F.tint),d[0]=F.opts[0],d[1]=F.opts[1],d[2]=Z?et?2:1:0,d[3]=F.opts[3],t.uniform4fv(l.u_opts,d);let V=F.post;return g[0]=V?V[0]:0,g[1]=V?V[1]:F.grade[3],g[2]=F.frame?F.frame[3]:0,F.ctx&&F.ctx.bloomQuantized&&(g[0]=0),g[3]=F.ptQ?1:0,t.uniform4fv(l.u_post,g),t.uniform2iv(l.u_clsAnchor,X.anchor),b(l,X),t.bindVertexArray(null),t.drawArrays(t.TRIANGLES,0,3),t.activeTexture(t.TEXTURE5),t.bindTexture(t.TEXTURE_3D,null),t.activeTexture(t.TEXTURE6),t.bindTexture(t.TEXTURE_3D,null),$.tex[0]},renderDebug(w,E,P,F,X,B=1,$=o){return $.bind(),t.disable(t.BLEND),t.useProgram(c.program),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,E),t.activeTexture(t.TEXTURE1),t.bindTexture(t.TEXTURE_2D,P),t.activeTexture(t.TEXTURE2),t.bindTexture(t.TEXTURE_2D,F),t.uniform1i(f.u_view,K0[w]||K0.linear),m[0]=B,t.uniform1fv(f.u_gain,m),M[0]=1,M[1]=Bf,M[2]=jf,t.uniform4fv(f.u_lview,M),b(f,X),t.bindVertexArray(null),t.drawArrays(t.TRIANGLES,0,3),$.tex[0]},dispose(){o.dispose(),s.dispose(),t.deleteProgram(i.program),t.deleteProgram(c.program),t.deleteTexture(u),t.deleteTexture(h);for(let w of S.values())w&&(t.deleteTexture(w.lut),t.deleteTexture(w.pal));S.clear()}}}var $f=Ye(()=>{Vn();qf();_o()});function vo(t,e){let n=t&&t.loop>0?+t.loop:0;return n>0&&e>0?n/Math.max(1,Math.round(n/e)):e}function Z0(t={}){let e=Math.PI/180,n=de(t.unit),a=(t.azimuth??110)*e,r=Math.min(90,Math.max(0,t.elevation??45)),o=r*e,s=!!t.behind,i=Math.sin(o),l=Math.cos(o),c=x=>Math.round(x*1e6)/1e6+0,f=[c(-Math.cos(a)),c(Math.sin(a))],u=t.color?[t.color[0],t.color[1],t.color[2]]:null,h=t.intensity??1,d=i>.001?Math.min(3,l/i):3,m=t.face!==void 0?Math.min(1,Math.max(0,t.face)):Wf(r,s),g=s?.9:.6+.35*l,y=t.length??n.len(90)*d*(s?1.5:1),M=t.caster??Math.min(n.len(48),t.length!==void 0?t.length*48/90:n.len(48)*Math.max(.25,d)),S={sun:{enabled:!0,dir:f,face:c(m),wrap:c(g),shadowLength:c(y),cast:{dist:c(Math.min(2*n.len(160),(t.length??n.len(160))*Math.max(.25,d))),casterDist:c(Math.max(0,M)),casterThrow:c(Math.max(0,t.throw??Math.max(.25,d))),actorDist:c(t.actor??n.len(24)*Math.min(1,Math.max(.75,d)))}}};return u&&(S.sun.color=u),t.intensity!==void 0&&(S.sun.intensity=h),s&&(S.rim={plane:!0,dir:f,gain:c(1.2*h),width:2},u&&(S.rim.color=u)),S}function Wf(t=45,e=!1){let n=Math.sin(Math.min(90,Math.max(0,t))*(Math.PI/180));return e?.3+.15*n:.35+.65*n}function Q0(t){if(!t||!t.palette)return"";let e=t.lights?+t.lights.dither:NaN,n=t.grade?+t.grade.dither:NaN,a=[];return e>Ja.lights&&a.push(`lights.dither ${e} is over ${Ja.lights}`),n>Ja.grade&&a.push(`grade.dither ${n} is over ${Ja.grade}`),a.length?`dither: ${a.join(" and ")} with a palette set: the seam between two palette entries becomes a stipple of single px across every lit surface. Keep lights.dither \u2264 ${Ja.lights} and grade.dither \u2264 ${Ja.grade}; steps round a lamp are cured by ramps that hold the lamp-lit tones and by lights.wobble 0.1\u20130.4, not by a wider dither.`:""}var Hf,tr,Ja,Ir=Ye(()=>{ne();Hf=Object.freeze([["palette","null","registered palette name or a STABLE colour array; null = no snap","24\u201396 colours as hue ramps"],["paletteB / paletteMix","null / 0","second palette and cross-fade 0..1",""],["grade.exposure","1","multiplies the lit image before the shoulder","0.8\u20131.2"],["grade.contrast","1","contrast about 0.5 (sRGB)","0.9\u20131.1"],["grade.saturation","1","0 = grey","0.75\u20131.1"],["grade.tint","[1,1,1]","multiplies the image (keep ~neutral: tint shifts every material)",""],["grade.shoulder","0.6","identity below, soft roll-off to 1 above","0.5\u20130.8"],["grade.dither","0.03","width of the dithered seam between two palette entries (0 hard, 1 full ordered gradient); wide dither reads as a checker at 1\xD7. Past 0.06 with a palette set the renderer says so once (ditherNotice)","0\u20130.06"],["grade.ditherFar","0","the same behind the play plane [bg]","0"],["grade.bands","0","> 0: light quantised to that many perceptual bands before shading","0"],["sky.top / sky.bottom","[.03,.03,.03] / [.05,.05,.05]","sky gradient (unlit; \xD7 sky.gain) [bg]",""],["sky.gain","1","sky brightness [bg]","0.5\u20131.5"],["sky.glow {x,y,radius,color}",".5, .1, .6, black","glow blob (x, y view fractions; radius of the view height) [bg]","radius 0.45\u20130.6"],["sky.glow {levels,dither,radiusY,ramp}","3 when sky.glow is given, else 0; 0.2, = radius, \u2013","the glow as 1\u20134 FLAT levels, layer-anchored dither, ellipse, colour per level [bg]. levels > 0 REBUILDS the gradient px the sky pass wrote (z 1.0) from these numbers; a px whose albedo is not that gradient (a painted sky layer, a kit drawn on the sky plane) keeps it, so a sky you painted whole needs no sky.glow block (or levels 0)","levels 3, dither 0.2"],["well {x, y?, parallax}","\u2013, \u2013, 0.25","anchor the glow / shaft source in FAR-LAYER px (y for scenes that scroll vertically) [bg]",""],["ambient.near / ambient.far","[.3,.3,.3] / [.4,.4,.4]","fill at z = FRONT \u2192 at the last background band","near 0.05\u20130.3, far 0.1\u20130.45"],["ambient.bg1 / bg2 / bg3","\u2013","a background band's own constant ambient [bg]",""],["ambient.ceiling","\u2013 (silent)","true, or the share of the key the fill must stay under (0.5): ONE console line per scene when ambient.near is past it \u2014 the key = the sun + the strongest light of the frame; past half of it lit and shaded sides sit under a stop apart (flat light). stats.ambientCeiling holds fill / key for every env, asked or not","true while lighting a scene"],["ambient.form","0","the fill comes from the sky: a facet facing up gets (1 + form) of it, one facing down (1 \u2212 form). The form a mass keeps where no key reaches (in shade, and behind the play plane where the GI is one constant) [rigid]","0.4\u20130.7 with relief normals"],["fgLight","0.1","share of key / GI the framing foreground (z < frameZ) gets","0\u20130.2"],["sun.enabled","true","key light on",""],["sun.dir","[0.35, 0.94]","direction the light TRAVELS (x right, y down)","mostly down"],["sun.color / sun.intensity","white / 1 (0.6 without a sun block)","key light","intensity 0\u20131.6"],["sun.wrap","0.6","normal wrap of the key (face + wrap\xB7N\xB7L)","0.3\u20130.9; relief 0.9\u20131"],["sun.face","1","share of the key a CAMERA-FACING px gets (flat normal); a facet tilted away gets face \xD7 nz. < 1 = tops, ledges and lit flanks carry the key, faces sit in half light (high suns). FIGURES TAKE IT TOO: a flat-drawn mover is all camera-facing px, so every px of it gets exactly face \xD7 the key (one tone per colour, never a split) and it sits in the same half light as the walls round it. A figure whose ramp was picked for the full key reads a step dark under face < 1: lift it with env.actorLight, or pass keyLight({ face: 1 })","noon 0.35\u20130.5; 1 elsewhere"],["sun.shadowLength / softness / bias / slack / maxDist","90 / .5 / .012 / .75 / 48","depth-offset shadows (shadowLength and maxDist are px that scale with the frame)",""],["sun.casterMin / casterClamp / farFade / shadowStrength",".24 / Z.HERO / [WALL+.015, bgStart] / 1","who casts; receivers fade before the background",""],["sun.cast {dist, floor, floorFar, near, spread, soak, topDist}","160, .2, .55, [40,88], .06, [2.5,6], = dist","play-plane cast shadow (umbra floor, steps by distance; spread = the half-tone band at a shadow's edge, 2 \xD7 spread \xD7 distance px wide and drawn from where that is a whole px: within 0.5 / spread px of its caster a shadow is crisp, so a short one is all umbra; spread 0 = crisp at any distance)","floor 0.18\u20130.25, floorFar ~0.55"],["sun.cookie {scale, contrast, speed, coverage, softness, wind, fps, far}","140, 0 (off), 0, .55, .5, [1,.25], 12, 0","dappled light patches (contrast > 0 turns them on; speed > 0 makes the scene boil)","contrast \u2264 0.3, speed 0"],["sun.cookie {kind, aspect, farAspect}","'dapple', 1.5, 3","kind 'cloud' = CLOUD SHADOW, the key that is SEEN to move: a few large masses (scale px wide, scale / aspect tall) in two flat levels (umbra + a half-tone band `softness` wide) that TRANSLATE by whole px (wind \xD7 speed), so a shadow slides and nothing boils. Evaluated at the px's own layer position: with `far` > 0 the planes behind show it too (each at its own scale and speed \xD7 its parallax, squashed by farAspect: shadows lying on a sea, a plain), moving in time only, never with the camera [bg, rigid]. The dapple (default) is leaf light: it morphs, and at contrast < 0.3 its drift changes a few px in a hundred. stats.key.cloud says which","contrast 0.3\u20130.45, scale 200\u2013300, speed 4\u201310, far 0.5\u20130.8"],["sun.cast {casterDist, self}","48, true","FORM CASTERS: a play-plane solid painted with occ OCC_CAST (176; gfx/pixelbuf.js) keeps its own light \u2014 the key never shades it with its own body \u2014 and throws its shadow at most casterDist px: nothing more than casterDist px from a form caster is shaded by it, on the ground or on another form caster. casterDist is ONE length for every form caster of the frame, the CAP: under it each caster throws as far as its own body runs along the light (the casterThrow row), so a low prop's shadow is as long as the prop is tall and only a mass taller than the cap reaches it. keyLight() writes the cap from the elevation (48 up to 45\xB0, 28 at 60\xB0, 13 at 75\xB0, never under 12; its `caster` option sets it outright). A thing whose shadow must be longer than the cap, or lie apart from its body, leaves the per-frame cast: a thin thing held off the ground (a rail, a bar on posts) is painted occ 0 with contact shade (paint/rimbake.js bakeOcclusion), a standing mass gets its own baked cast (bakeCast with its `length` and `perByte`). For a mass with its own normals over what it shades (a hull, an envelope, a tank, a boulder); ground and ledges stay occ 255. self false = every solid is a form caster. A low sun with occ 255 masses otherwise puts each mass and everything `dist` px behind it in umbra","casterDist 12\u201364"],["sun.cast.casterThrow","1 (0 with a casterDist of your own)","px of shadow a FORM CASTER throws per px of its OWN BODY along the light, up to casterDist. The cast reads a silhouette, so the body behind the face that looks at a receiver stands for the caster's height: a bar 2 px thick throws 2 px \xD7 casterThrow, a prop 9 px tall 9 px \xD7 casterThrow, a tall mass the whole casterDist, and a rounded body a rounded shadow. An upright throws from its FOOT by the body straight above it: a pole 2 px thick under a side key throws a line as long as it is tall \xD7 casterThrow from its foot (beside its length only its thickness \xD7 casterThrow). keyLight() writes cot(elevation), 0.25 \u2026 3 (1.28 at 38\xB0, 1 at 45\xB0, 0.58 at 60\xB0; its `throw` option sets it outright). A COVER is exempt: an awning, a porch roof, a roof over an open side painted occ OCC_COVER (192; gfx/pixelbuf.js) shades everything within casterDist px down-light of it however thin it is. 0 = no such limit for any form caster, and that is what an env gets that sets casterDist itself and no casterThrow (the length it names is thrown by every form caster). Not applied with self false","0.25\u20133; 0 for the plain sweep"],["sun.cast.actorDist","\u2013 (no cap of its own)","px a MOVER throws its shadow: every px the frame drew that is not the play layer's own (a figure, a carried prop, a Batch platform). Caps the depth-offset shadow (a figure onto the wall behind it) and the cast march (a Batch solid) alike; the scene's own relief keeps shadowLength / maxDist / cast.dist. keyLight() sets it (24 px \xD7 the frame unit, less under a high key), so a low key that runs the scene's shadows long leaves a figure a short one. Needs the play layer's caster map (the renderer builds it for every scene)","12\u201332 \xD7 the frame unit"],["sun.farShadowAir","1","share of the shafts and area pools (env.areas) that still lands on a background px in FULL baked key shade (needs sun.farShadow). They are added after the key, so at 1 they lift a baked shade back to the plane's mid value [bg, rigid]","0.2\u20130.5"],["fog.keepShade","0","share of the haze taken off a background px in FULL baked key shade (needs sun.farShadow; mark door voids, deep undersides, the lee of a mass with paintKeyShade / castKeyShade): the darks of a far plane survive a daylight haze [bg, rigid]","0.4\u20130.7"],["rim {plane, minThick}","false, 10","the rim as a LIT PLANE (plane: true \u2014 ask for this one): an edge that faces the light along x is round(width \xD7 |dir.x|) px wide, one that faces it along y round(width \xD7 |dir.y|) (width default 2 here: 2 px where the edge faces the key squarely, 1 where it grazes it), and only a mass at least minThick px thick, into the mass and along the edge, takes it: posts, poles, crate lips, ropes, nets and grass keep their own colour. The foreground takes none unless fg is given (true / 'all'). solid defaults to 0.3; undithered and under the bloom threshold like the line. stats.key.rim = 3","width 2, minThick 8\u201314, gain 1\u20132.5"],["sun.farWell / farWellRange","0 / [.05,.35]","farWell > 0 WITH env.shafts: background layers get the key only where the frozen shaft haze amount passes farWellRange (the well). 0 = the key reaches every far layer. Without a shafts block the gate is off (a warning says so); a well with no visible haze = shafts.intensity 0 [bg]","0; 1 with a well"],["sun.farShadow","\u2013 (off)","key share left in a baked KEY SHADE behind the play plane: on background layers the occ byte becomes how deep a px sits in the key's shadow (paint/surface.js castKeyShade, paintKeyShade). The px keeps its relief and the fill, so the shaded part stays a form [bg, rigid]","0.1\u20130.25"],["litClamp","0.7","the brightest channel a non-emissive px reaches (the colour is scaled down whole, hue kept): keeps lit surfaces under the hot palette entries. White under a warm SUN needs 1\u20131.1, or it stops at a light grey and snaps to whatever pale entry is nearest; white under a warm LAMP is the lamp case (at 1\u20131.1 its pool sits near white and takes the ramp's own top steps)","0.42\u20130.7 lamps (on white 0.6\u20130.8); 1\u20131.1 sunlit white"],["warmCap {clamp, knee, ratio}","off (clamp .45, knee .6, ratio [1.15,1.6])","light whose r/g is in ratio stops at clamp through a shoulder",""],["emissiveGain","0.5","self-brightness of emissive pixels (albedo \xD7 emis \xD7 4 \xD7 gain)","0.25\u20131"],["gi.intensity","1","scale of the bounce / emitter light","0.6\u20131.4"],["gi.emissiveGain","1","how strongly emissive pixels light the scene","1\u20133 (small emitters need more)"],["gi.bgGain","0.3","emitters on background layers, relative",""],["gi.lightGain","0.35","addLight() disc gain",""],["gi.sky / gi.skyBelow","[0,0,0] / 1","skylight radiance and its share from below (world-space sky map)","outdoors 0.1\u20130.25; closed 0"],["gi.far","0.55","constant GI behind the play plane = sky \xD7 far [bg]",""],["gi.depthFalloff / normal / dirSign","2 / .7 / 1","GI behind the wall, normal response, direction sign",""],["gi.absorption / bounce / solidDepth / emitMin / opaqueAt / emitterOpacity / bgOpacity",".008 / 1 / 4 / .02 / .5 / .1 / 0","transport details (passes/gi.js)","solidDepth 6\u201312 in caves"],["gi.cadence / cadenceFrom / lowPool / edgeFade","2 / 0 / 1 / 0","perf knobs",""],["fog {near, far, density, start}","[.21]\xD73, [.52]\xD73, .825 (0 without a block), .46","depth fog behind the play plane only; the defaults give 24 / 48 / 70 % at z .68 / .80 / .92 [bg]","bg1 ~20\u201325 %, bg2 ~45 %, bg3 ~75 %"],["fog.hue","0","share of the material's own hue the fog colour takes on (its luma unchanged): a warm far mass in bright daylight stays warm and lighter instead of going to the fog's grey-blue [bg, rigid]","0.4\u20130.6 high-key daylight"],["fog.form","0","share of the key's MODELLING (lit facets brighter, shaded facets darker than a flat face) kept through the depth fog: the fog veils the body, the form stays [bg, rigid]","0.4\u20130.7 with relief normals behind"],["fog {heightFalloff, baseY, heightRange, mist, mistScale, mistSpeed, mistFps, emissiveCut}","0, view bottom, view height, 0, 90, 6, 10, 0","height fog, quantised mist (no drift when rigid), far emitters cut through [bg]","mist \u2264 0.05"],["shafts.enabled / mode / dir / origin","true when env.shafts is given, else off / auto / sun.dir / \u2013","god rays (parallel or radial); FROZEN per scene in scrolling scenes [bg]","parallel"],["shafts.color / intensity / gain","[1,1,1] / .75 / 1","haze colour and strength [bg]","intensity 0.3\u20131"],["shafts.sky","1","share of the haze added over SKY px (z 255). Over a painted sky the haze draws its own discs and arcs round the source: 0\u20130.2 keeps it on the far layers only [bg]","0\u20130.2 over a painted sky"],["shafts.decay / density / zNear / zFar / zFrame",".985 / 1.5 / .5 / .95 / .2","march reach and the volume's depth range [bg]","decay 0.96\u20130.99"],["shafts.occlusion / midOcclusion / softness / sourceDepth / farGain / glowWeight / skyLum",".4 / .15 / .4 / 20 / .9 / 1 / 0","volume definition [bg]",""],["shafts.source {x, y, radius, radiusY, power} / sources[\u22642]","sky.glow","bright source region; radiusY \u226B radius + power 2 = flat-topped column [bg]",""],["shafts.streak {scale|count, contrast, speed, parallax, sway, breathe}","{36, .26, 0, .1, 0, 0}","beam structure (frozen at t = 0 when rigid) [bg]","contrast \u2264 0.3"],["shafts.levels / levelTop","3 / .9","haze resolved to flat levels with binary beam edges at full res [bg]","levels 3"],["shafts.peak / peakNear / peakRange","1 / 1 / [.45,.95]","frozen-light resolve: mean vs brightest moment per layer pixel [bg]",""],["shafts.noise / motes / fps / anchor / overlay","0 / 0 / 12 / world / \u2013","dust variation along the beams, mote sparkle, beam animation steps per second (0 = continuous), what the half-res grid is locked to ('world' | 'screen'). overlay: 'far' breaks the rigid rule on purpose: only for seeing a rigid check fail [bg]",""],["bloom.enabled / threshold / knee / intensity","true / .95 / .5 / 1.6","glow source and strength","threshold 0.9\u20131.2, intensity 1\u20133"],["bloom.radius / halo / tight / emissive / sky / max / gain","10 / .1 / 1.4 / .8 / .1 / 6 / 1",'shape of the glow (a wide halo on small emitters draws a flat "soap bubble")',"radius 10, halo 0.1"],["bloom.quant / hyst / half / dither / ditherFar",".05 / .2 / 0 / 0 / 0","glow as flat levels with hysteresis (no flicker between palette steps)","quant 0.05"],["bloom.land / landGain / landMax",".85 / 4 / 1.5","share of the glow that lands on a surface as light on its material (\xD7 albedo \xD7 landGain, \u2264 landMax \xD7 the plain add): bricks round a lamp brighten in their own hue, joints stay dark. Sky, emitters: plain add. 0 = a flat veil (grey / violet discs over dark walls)","land .85; 0 only for a lens-glare look"],["bloom.glow {gain, radius, window, threshold, knee, points, step, stepDither}","{1.8, 8, 10, .02, .04, true, 0, 0}","a light's presence in the air: wide smooth halo round 'point' lights' emitters","gain \u2264 2, radius 6\u201310"],["lights.enabled / k","true / 3","analytic surface term of addLight kinds point / spark / glow / pools","k 2\u20134"],["lights.falloff / cutoff / steps",".55 / 2 / [[.635,1.1],[.32,.42],[.15,.15]]","u = e^(\u2212d / (falloff\xB7radius)) \u2192 value through steps; cut at cutoff\xB7radius",""],["lights.levels / fade","0 / .4","flat levels of the falloff (0 smooth, \u22121 three hard steps); fade end. Flat levels on a standing light = hard concentric discs","levels 0"],["lights.color / tint / tintNear","own / [1,1,1] / [1,1,1]","one colour for every point / spark light; multiplier; extra tint near the light",""],["lights.soak / shadow / free / normal / stride","28 / 6 / 3 / .3 / 2","occlusion march: soak = px a light fades over INSIDE the solid it touches; shadow = px over which it fades through OTHER solids (bigger = lighter shadows); free = px passed for free; normal = how much a surface facing the light gains (bumps, bevels, tilted blocks)","speckle: shadow 2, soak 40; figures by a lamp: shadow 12\u201316"],["lights.penumbra","0","soft occluder shadows: two more rays to the light's edges (\xB1 penumbra \xD7 distance) \u2014 the shadow of an occ 255 solid gets a half-tone band that widens away from it instead of a stepped hard wedge (3\xD7 the march cost of point / glow lights)","0.15\u20130.25 by shelves, beams, props"],["lights.shadowMin","0","least share of a point light that gets through other solids: the floor of every occluder shadow (an occ 255 figure by a lamp throws a readable shadow, not a black cone)","0.25\u20130.45"],["lights.dither / wobble / wobbleScale",".02 / .4 / 9","world-anchored dither seam and noise that bends the falloff contours (0 / 0 = the palette draws contour RINGS round every light). A dither past 0.02 stipples every lamp pool with single px: with a palette set the renderer says so once (ditherNotice); break rings with wobble and with ramps that hold the lamp-lit tones instead","dither \u2264 0.02, wobble 0.1\u20130.4"],["lights.breath / breathPeriod / arrive / budget",".02 / 4.2 / 9 / 12","slow swell of point lights; ticks to come on; lights shown in full (past it the furthest from the view centre fade: addLight({ important: true }) keeps one, the renderer names the faded ones once)","breath \u2264 0.03"],["loop","0 (off)","seamless-loop length in seconds: every time-driven period (lights.breathPeriod, shafts.streak.swayPeriod / breathePeriod) snaps to a divisor of it and every drift (fog.mistSpeed, sun.cookie.speed, shafts.streak.speed, shaft noise) stops. Time-driven fields otherwise: breath 4.2 s, sway 24 s, breathe 6.5 s","the clip length (films / GIF loops)"],["lights.spark {k, reach, lit, self, levels, dither, wobble}","{.5, 1.5, .12, .2, 3, .1, .35}","small carried light; weak on the HERO band (its carrier)","levels 3"],["lights.glow {k, reach}","{1, .6}","kind 'glow': own colour, lit scenes too",""],["lights.pool {enabled, k, reach, min, own, normal, levels, dither, wobble}","{true, 2.2, 1.8, .2, true, .55, 0, 0, = lights.wobble}","'plain' lights as pools of light in a dark scene","k 2\u20132.5"],["dark / darkGain","0 / 1","darkness of the play plane + foreground (\xD7 setDarkMap map)","0\u20130.95"],["darkAmbient","0.6","share of the fill that dims with darkness (rest = floor that keeps form)","0.6\u20130.85"],["darkFar / darkFarGain / darkFarRate","= dark / 1 / 3.5","constant darkness behind the play plane, eased per second [bg]",""],["toe","\u2013","[r,g,b] darkest lit tone (soft max) or [r,g,b,K] fading lift","K 5"],["toeAlbedo","\u2013","[gain, refLuma, low]: toe follows albedo (dark keeps form)","[0.3, 0.014, 0]"],["actorLight","\u2013","least light an actor-band pixel (HERO \u2026 ACTOR) receives","open-shade level"],["frame","\u2013","[r,g,b] or {color, z}: EVERY px nearer than z (default .18: NEAR and FORE) outputs this one flat colour \u2014 no light, bloom, dither or detail. A near layer that must show lit detail goes past z (or set z lower)","the palette's darkest ink; z .1\u2013.18"],["areas / areaGlow {color, gain, levels, spread, height}","\u2013 / {[.2,.2,.2], 1, [1,.55,.25], 1, 110}","columns of glow rising from world points, in each layer's own px [bg]",""],["areas[] {x, y, w, h, color, gain, shape, falloff, onMaterial, level}","\u2264 8; color / gain = areaGlow's, column, 1, 0, 1","one SPILL of light onto everything behind the play plane, placed in each layer's own px at the point's home camera (rigid: keep x, y fixed, e.g. a lamp's pivot, never its swinging bob). shape 'column' rises from (x, y); 'pool' is an ellipse w \xD7 h round it. gain multiplies areaGlow.gain; falloff = share kept per background band further back (wall 1, bg1 f, bg2 f\xB2, bg3 f\xB3, sky f\u2074); onMaterial = share that lands \xD7 the layer's albedo (sky px: plain); level 0..1 is held to 8 steps (a lamp that kindles) [bg]","pool w 80\u2013160; falloff 0.6\u20130.8; onMaterial 0.5\u20131"],["areaGlow.wobble","0.25","how far a layer-anchored noise bends the edge of a 'pool' spill (0 = clean ellipses) [bg, rigid]","0.15\u20130.3"],["rim {dir, width, color, gain, emissive, glow, fg}","\u2013 (off); sun.dir, 1, sun.color, 1, 0, 0, true","light from BEHIND on silhouette edges: a play-plane or foreground px whose neighbour toward the light (dir = the way the light TRAVELS, snapped to 8 ways; 1\u20134 px) is a background layer or the sky adds albedo \xD7 color \xD7 gain. emissive / glow: + that share of the neighbour's own emissive light / of the area glow there (light bleeding through). fg false = play plane only. With env.frame the flat band takes the rim too. Receivers are never behind the play plane","gain 0.4\u20131.5, width 1; glow \u2264 1"],["rim {line, solid, bloom}","false, 0.5, false","the rim as ONE UNBROKEN LINE (line: true; also on when solid or bloom is given; off by default: an env with only rim {width, color, gain} gets the plain albedo \xD7 color \xD7 gain rim): the share `solid` of it is the light's own colour whatever the albedo under it (an ink outline or a flat black frame px takes it too; albedo alone leaves a dotted edge), a rim px is never dithered by the grade, and it stops just under bloom.threshold, so gain is free of the bloom (bloom true = let it glow; a blooming rim slides its halo over the planes behind). Without line = albedo \xD7 color \xD7 gain only, dithered: a dotted edge wherever the edge px is dark. fg 'all' = a foreground px takes the rim against the play plane too (rope coils, caps of a fore frame in front of a lit deck), not only against the background. A rim for the planes BEHIND the play plane is baked: paint/rimbake.js bakeRim","solid 0.4\u20130.8; gain 1\u20133"],["fog.layers {bg1, bg2, bg3: {density, amount, color}}","\u2013 (the one fog curve)","a background band's own fog: density = fog.density for that band, or amount = its fog share 0..1 outright; color = one flat fog colour for it (else fog.near \u2192 fog.far). One haze step per plane [bg, rigid]","amount .2 / .45 / .7"],["occlusion {fill, key}","0.6, 0.3","how far a px's baked ao byte (paint/rimbake.js bakeOcclusion: contact and crevice darkening from the forms, on any plane) dims the fill and the key (and lamps). 0, 0 = the ao byte is ignored [rigid: a constant of the layer's own px]","fill 0.4\u20130.8, key 0.2\u20130.4"],["dof {focus, range, strength}","\u2013 (off); the middle of the play band, its half depth + .02, 0.6","depth of field on the play band and foreground ONLY: a px mixes toward the mean of its 3 \xD7 3 neighbours of the same scroll layer by strength \xD7 how far its z lies outside focus \xB1 range (full at 2 \xD7 range). Only out-of-focus px of the same layer are tapped: silhouettes stay crisp; background softness is baked into the layers, never blurred here","strength 0.4\u20130.8"]]);tr=(t,e)=>t&&t.loop>0?0:e;Ja=Object.freeze({lights:.02,grade:.06})});var Vf,Yf,Kf=Ye(()=>{Da();Vf=`#version 300 es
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
`,Yf=`${Ln}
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
`});var J0,Kr,Or,mi,tl=Ye(()=>{Vn();Kf();J0=13,Kr=J0*4,Or=1024,mi=class{constructor(e,n,a=1024){this.width=e,this.height=n,this._cap=a,this._buf=new ArrayBuffer(a*Kr),this._f=new Float32Array(this._buf),this._u=new Uint32Array(this._buf),this.count=0,this.lastCount=0,this._cx0=0,this._cy0=0,this._cx1=e,this._cy1=n,this._atlasH=256,this._atlas=new Uint8Array(Or*this._atlasH),this._entries=new WeakMap,this._shelfX=0,this._shelfY=0,this._shelfH=0,this._dirty=!0,this._warnedFull=!1,this._gl=null,this._prog=null,this._vao=null,this._vbo=null,this._tex=null,this._texH=0,this.target=null}clear(){return this.count=0,this.unclip(),this}_next(){if(this.count===this._cap){let e=this._cap*2,n=new ArrayBuffer(e*Kr);new Uint32Array(n).set(this._u),this._buf=n,this._f=new Float32Array(n),this._u=new Uint32Array(n),this._cap=e}return this.count++*J0}_put(e,n,a,r,o,s,i,l,c){let f=this._next(),u=this._f;u[f]=e,u[f+1]=n,u[f+2]=a,u[f+3]=r,u[f+4]=o,u[f+5]=s,u[f+6]=i,u[f+7]=0,u[f+8]=this._cx0,u[f+9]=this._cy0,u[f+10]=this._cx1,u[f+11]=this._cy1;let h=c<=0?0:c>=1?255:c*255+.5|0;this._u[f+12]=(l>>16&255|l&65280|(l&255)<<16|h<<24)>>>0}rect(e,n,a,r,o,s=1){a<0&&(e+=a,a=-a),r<0&&(n+=r,r=-r);let i=Math.round(e),l=Math.round(n),c=Math.round(e+a),f=Math.round(n+r);return c>i&&f>l&&s>0&&this._put(i,l,c-i,f-l,0,0,0,o,s),this}px(e,n,a,r=1){return r>0&&this._put(Math.round(e),Math.round(n),1,1,0,0,0,a,r),this}bitmap(e,n,a,r,o,s,i=1,l=1){if(!e||i<=0||n<=0||a<=0)return this;let c=this._entries.get(e);if((!c||c.w!==n||c.h!==a)&&(c=this._add(e,n,a),!c))return this;let f=l<1?1:Math.round(l);return this._put(Math.round(r),Math.round(o),n*f,a*f,c.x,c.y,f,s,i),this}clip(e,n,a,r){return this._cx0=Math.round(e),this._cy0=Math.round(n),this._cx1=Math.round(e+a),this._cy1=Math.round(n+r),this}unclip(){return this._cx0=0,this._cy0=0,this._cx1=this.width,this._cy1=this.height,this}invalidate(e){let n=this._entries.get(e);return n&&this._copy(e,n),this}_add(e,n,a){if(n>Or||e.length<n*a)return console.warn("[ui] bitmap too large or shorter than w*h \u2014 skipped"),null;for(this._shelfX+n>Or&&(this._shelfY+=this._shelfH,this._shelfX=0,this._shelfH=0);this._shelfY+a>this._atlasH;){if(this._atlasH>=4096)return this._warnedFull||(this._warnedFull=!0,console.warn("[ui] bitmap atlas is full")),null;let o=new Uint8Array(Or*this._atlasH*2);o.set(this._atlas),this._atlas=o,this._atlasH*=2,this._dirty=!0}let r={x:this._shelfX,y:this._shelfY,w:n,h:a};return this._shelfX+=n,a>this._shelfH&&(this._shelfH=a),this._entries.set(e,r),this._copy(e,r),r}_copy(e,n){let a=this._atlas;for(let o=0;o<n.h;o++){let s=(n.y+o)*Or+n.x;for(let i=0;i<n.w;i++)a[s+i]=e[o*n.w+i]?255:0}let r=this._gl;r&&this._tex&&!this._dirty&&(r.bindTexture(r.TEXTURE_2D,this._tex),r.pixelStorei(r.UNPACK_ROW_LENGTH,Or),r.pixelStorei(r.UNPACK_SKIP_PIXELS,n.x),r.pixelStorei(r.UNPACK_SKIP_ROWS,n.y),r.texSubImage2D(r.TEXTURE_2D,0,n.x,n.y,n.w,n.h,r.RED,r.UNSIGNED_BYTE,a),r.pixelStorei(r.UNPACK_ROW_LENGTH,0),r.pixelStorei(r.UNPACK_SKIP_PIXELS,0),r.pixelStorei(r.UNPACK_SKIP_ROWS,0),r.bindTexture(r.TEXTURE_2D,null))}init(e){this._gl=e,this.target=ye(e,{width:this.width,height:this.height,attachments:[{filter:e.LINEAR}]});let n=this._prog=Ee(e,Vf,Yf,"ui");e.useProgram(n.program),e.uniform1i(n.loc.u_atlas,0),e.uniform2f(n.loc.u_viewSize,this.width,this.height),this._vao=e.createVertexArray(),this._vbo=e.createBuffer(),e.bindVertexArray(this._vao),e.bindBuffer(e.ARRAY_BUFFER,this._vbo),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,4,e.FLOAT,!1,Kr,0),e.vertexAttribDivisor(0,1),e.enableVertexAttribArray(1),e.vertexAttribPointer(1,4,e.FLOAT,!1,Kr,16),e.vertexAttribDivisor(1,1),e.enableVertexAttribArray(2),e.vertexAttribPointer(2,4,e.FLOAT,!1,Kr,32),e.vertexAttribDivisor(2,1),e.enableVertexAttribArray(3),e.vertexAttribPointer(3,4,e.UNSIGNED_BYTE,!0,Kr,48),e.vertexAttribDivisor(3,1),e.bindVertexArray(null),e.bindBuffer(e.ARRAY_BUFFER,null),this._tex=null,this._texH=0,this._dirty=!0}_uploadAtlas(){let e=this._gl;this._tex&&this._texH!==this._atlasH&&(e.deleteTexture(this._tex),this._tex=null),this._tex?(e.bindTexture(e.TEXTURE_2D,this._tex),e.texSubImage2D(e.TEXTURE_2D,0,0,0,Or,this._atlasH,e.RED,e.UNSIGNED_BYTE,this._atlas)):(this._tex=Je(e,{width:Or,height:this._atlasH,internalFormat:e.R8,format:e.RED,data:this._atlas}),this._texH=this._atlasH),this._dirty=!1}flush(){let e=this._gl,n=this._prog,a=this.target,r=this.count;return this.lastCount=r,!e||!n||!a||(a.bind(),e.disable(e.BLEND),e.clearColor(0,0,0,0),e.clear(e.COLOR_BUFFER_BIT),r===0)?0:(this._dirty&&this._uploadAtlas(),e.enable(e.BLEND),e.blendFunc(e.ONE,e.ONE_MINUS_SRC_ALPHA),e.useProgram(n.program),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,this._tex),e.bindVertexArray(this._vao),e.bindBuffer(e.ARRAY_BUFFER,this._vbo),e.bufferData(e.ARRAY_BUFFER,this._cap*Kr,e.STREAM_DRAW),e.bufferSubData(e.ARRAY_BUFFER,0,this._u,0,r*J0),e.drawArraysInstanced(e.TRIANGLE_STRIP,0,4,r),e.bindVertexArray(null),e.disable(e.BLEND),r)}dispose(){let e=this._gl;e&&(this.target&&this.target.dispose(),this._prog&&e.deleteProgram(this._prog.program),this._vao&&e.deleteVertexArray(this._vao),this._vbo&&e.deleteBuffer(this._vbo),this._tex&&e.deleteTexture(this._tex),this.target=null,this._prog=null,this._vao=null,this._vbo=null,this._tex=null,this._gl=null)}}});function Zf(t,e,n){let a=Ee(t,je,y1,"present"),r=a.loc;t.useProgram(a.program),t.uniform1i(r.u_final,0),t.uniform1i(r.u_ui,1),t.uniform2f(r.u_bufSize,n.width,n.height),t.uniform2f(r.u_viewSize,e.width,e.height);let o=Je(t,{width:1,height:1,data:new Uint8Array([0,0,0,0])}),s=new Float32Array(Ne*2),i=new Float32Array(Ne*2),l=new Float32Array(4),c=new Float32Array(2),f=new Float32Array([0,0,1]),u={scale:1,x:0,y:0,w:e.width,h:e.height,canvasW:0,canvasH:0,integer:!0};function h(d,m,g,y,M,S,x,p,b,w){t.disable(t.BLEND),t.useProgram(a.program),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,d),t.activeTexture(t.TEXTURE1),t.bindTexture(t.TEXTURE_2D,m||o),l[0]=M,l[1]=S,l[2]=x,l[3]=p,t.uniform4fv(r.u_view,l),t.uniform2fv(r.u_frac,y),c[0]=b,c[1]=w,t.uniform2fv(r.u_shake,c),t.uniform3fv(r.u_zoom,f),t.uniform1i(r.u_clsCount,g.count),t.uniform1i(r.u_clsWorld,g.world),t.bindVertexArray(null),t.drawArrays(t.TRIANGLES,0,3)}return{layout:u,zoom:f,setZoom(d,m=e.width/2,g=e.height/2){let y=Math.min(8,Math.max(1,Math.round(+d||1))),M=e.width/y,S=e.height/y;f[2]=y,f[0]=y>1?Math.min(Math.floor(e.width-M),Math.max(0,Math.round(m-M/2))):0,f[1]=y>1?Math.min(Math.floor(e.height-S),Math.max(0,Math.round(g-S/2))):0},render(d,m,g,y,M,S,x,p,b){let w=S>0?S:Math.floor(Math.min(y/e.width,M/e.height));w<1&&(w=Math.min(y/e.width,M/e.height));let E=Number.isInteger(w),P=Math.round(e.width*w),F=Math.round(e.height*w),X=Math.floor((y-P)/2),B=Math.floor((M-F)/2);u.scale=w,u.x=X,u.y=B,u.w=P,u.h=F,u.canvasW=y,u.canvasH=M,u.integer=E;let $=w*f[2];for(let et=0;et<g.count*2;et++){let V=p?g.frac[et]:0;s[et]=E?Math.round(V*$)/$:V}t.bindFramebuffer(t.FRAMEBUFFER,null),t.viewport(0,0,y,M),t.disable(t.SCISSOR_TEST),t.clearBufferfv(t.COLOR,0,x),t.enable(t.SCISSOR_TEST),t.scissor(Math.max(0,X),Math.max(0,M-B-F),P,F);let q=b?b[0]:0,Z=b?b[1]:0;E&&(q=Math.round(q*w)/w,Z=Math.round(Z*w)/w),h(d,m,g,s,X,B,w,M,q,Z),t.disable(t.SCISSOR_TEST)},compose(d,m,g,y){y.bind(),h(d,m,g,i,0,0,1,0,0,0)},dispose(){t.deleteProgram(a.program),t.deleteTexture(o)}}}var y1,Qf=Ye(()=>{Vn();Da();Yr();y1=`${Ln}
#define MAX_CLS ${Ne}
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
`});var Ba,el,yr,ja=Ye(()=>{on();cr();cr();Ba=176,el=192,yr=class{constructor(e,n){this.w=e|0,this.h=n|0,this.albedo=new Uint8Array(this.w*this.h*4),this.aux=new Uint8Array(this.w*this.h*4),this.zb=cn(bn.SURFACE),this.occ=0,this.emis=0,this.nx=128,this.ny=128,this.ztest=!0,this.mat=null,this.matId=0,this.ao=0,this.rejected=0,this.view=null}brush(e){return e.z!==void 0&&(this.zb=e.z>=fr?255:cn(e.z)),e.occ!==void 0&&(this.occ=e.occ&255),e.emis!==void 0&&(this.emis=e.emis&255),e.nx!==void 0&&(this.nx=Math.round(e.nx*127+128)),e.ny!==void 0&&(this.ny=Math.round(e.ny*127+128)),e.ztest!==void 0&&(this.ztest=e.ztest),e.mat!==void 0&&(this.matId=Wr(e.mat)),e.ao!==void 0&&(this.ao=e.ao<0?0:e.ao>255?255:e.ao|0),(this.matId!==0||this.ao!==0)&&!this.mat&&(this.mat=new Uint8Array(this.w*this.h*2)),this}needMat(){return this.mat||(this.mat=new Uint8Array(this.w*this.h*2))}inside(e,n){return e>=0&&n>=0&&e<this.w&&n<this.h}has(e,n){return e>=0&&n>=0&&e<this.w&&n<this.h&&this.aux[(n*this.w+e)*4]!==0}zAt(e,n){return e>=0&&n>=0&&e<this.w&&n<this.h?this.aux[(n*this.w+e)*4]:0}colorAt(e,n){if(!this.inside(e,n))return 0;let a=(n*this.w+e)*4;return this.albedo[a]<<16|this.albedo[a+1]<<8|this.albedo[a+2]}isEdge(e,n,a,r){return this.has(e,n)&&!this.has(e+a,n+r)}matAt(e,n){return this.mat&&e>=0&&n>=0&&e<this.w&&n<this.h?this.mat[(n*this.w+e)*2]:0}aoAt(e,n){return this.mat&&e>=0&&n>=0&&e<this.w&&n<this.h?this.mat[(n*this.w+e)*2+1]:0}clearAbove(e,n,a=8){let r=0;for(;r<a&&!this.has(e,n-1-r);)r++;return r}put(e,n,a){if(e|=0,n|=0,e<0||n<0||e>=this.w||n>=this.h)return;let r=(n*this.w+e)*4,o=this.aux[r];if(this.ztest&&o!==0&&o<this.zb){this.rejected++;return}let s=this.albedo,i=this.aux;s[r]=a>>16&255,s[r+1]=a>>8&255,s[r+2]=a&255,s[r+3]=this.occ,i[r]=this.zb,i[r+1]=this.emis,i[r+2]=this.nx,i[r+3]=this.ny;let l=this.mat;l!==null&&(l[r>>1]=this.matId,l[(r>>1)+1]=this.ao)}tint(e,n,a){if(!this.has(e,n))return;let r=(n*this.w+e)*4;this.albedo[r]=a>>16&255,this.albedo[r+1]=a>>8&255,this.albedo[r+2]=a&255}setEmis(e,n,a){this.has(e,n)&&(this.aux[(n*this.w+e)*4+1]=a&255)}setNormal(e,n,a,r){if(!this.has(e,n))return;let o=(n*this.w+e)*4;this.aux[o+2]=Math.round(a*127+128),this.aux[o+3]=Math.round(r*127+128)}setMat(e,n,a){if(!this.has(e,n))return;let r=Wr(a);r===0&&!this.mat||(this.needMat()[(n*this.w+e)*2]=r)}setAo(e,n,a,r=!1){if(!this.has(e,n))return;let o=a<0?0:a>255?255:a|0;if(o===0&&!this.mat)return;let s=this.needMat(),i=(n*this.w+e)*2+1;s[i]=r&&s[i]>o?s[i]:o}erase(e,n){if(!this.inside(e,n))return;let a=(n*this.w+e)*4;this.albedo[a]=this.albedo[a+1]=this.albedo[a+2]=this.albedo[a+3]=0,this.aux[a]=this.aux[a+1]=0,this.aux[a+2]=this.aux[a+3]=128,this.mat&&(this.mat[a>>1]=0,this.mat[(a>>1)+1]=0)}clear(){return this.albedo.fill(0),this.aux.fill(0),this.mat&&this.mat.fill(0),this}rect(e,n,a,r,o){e|=0,n|=0,a|=0,r|=0;let s=Math.max(0,e),i=Math.max(0,n),l=Math.min(this.w,e+a),c=Math.min(this.h,n+r);for(let f=i;f<c;f++)for(let u=s;u<l;u++)this.put(u,f,o);return this}hline(e,n,a,r){if(n<e){let o=e;e=n,n=o}for(let o=e|0;o<=(n|0);o++)this.put(o,a,r);return this}vline(e,n,a,r){if(a<n){let o=n;n=a,a=o}for(let o=n|0;o<=(a|0);o++)this.put(e,o,r);return this}line(e,n,a,r,o,s=1){if(!(s>=0&&s<=1024))throw new RangeError(`PixelBuf.line(x0, y0, x1, y1, color, width): width ${s} is not a px width (r.batch.line takes width, color; PixelBuf.line takes color, width)`);if(!Number.isFinite(e+n+a+r))throw new RangeError(`PixelBuf.line: endpoint not a finite number (${e}, ${n}) \u2192 (${a}, ${r})`);if(s>1.5)return this.capsule(e,n,a,r,s/2,s/2,o);e=Math.round(e),n=Math.round(n),a=Math.round(a),r=Math.round(r);let i=Math.abs(a-e),l=-Math.abs(r-n),c=e<a?1:-1,f=n<r?1:-1,u=i+l;for(;this.put(e,n,o),!(e===a&&n===r);){let h=2*u;h>=l&&(u+=l,e+=c),h<=i&&(u+=i,n+=f)}return this}disc(e,n,a,r){return this.ellipse(e,n,a,a,r)}ellipse(e,n,a,r,o){if(a<=0||r<=0)return this;if(!(a<=4096&&r<=4096))throw new RangeError(`PixelBuf.ellipse: radius ${Math.max(a,r)} (a colour passed as a size?)`);let s=Math.max(0,Math.floor(e-a)),i=Math.min(this.w-1,Math.ceil(e+a)),l=Math.max(0,Math.floor(n-r)),c=Math.min(this.h-1,Math.ceil(n+r));for(let f=l;f<=c;f++)for(let u=s;u<=i;u++){let h=(u+.5-e)/a,d=(f+.5-n)/r;h*h+d*d<=1&&this.put(u,f,o)}return this}ellipseRot(e,n,a,r,o,s){if(a<=0||r<=0)return this;let i=Math.cos(o),l=Math.sin(o);if(!(a<=4096&&r<=4096))throw new RangeError(`PixelBuf.ellipseRot: radius ${Math.max(a,r)} (a colour passed as a size?)`);let c=Math.sqrt(a*a*i*i+r*r*l*l),f=Math.sqrt(a*a*l*l+r*r*i*i),u=Math.max(0,Math.floor(n-f)),h=Math.min(this.h-1,Math.ceil(n+f)),d=Math.max(0,Math.floor(e-c)),m=Math.min(this.w-1,Math.ceil(e+c));for(let g=u;g<=h;g++)for(let y=d;y<=m;y++){let M=y+.5-e,S=g+.5-n,x=(M*i+S*l)/a,p=(-M*l+S*i)/r;x*x+p*p<=1&&this.put(y,g,s)}return this}paintRotated(e,n,a,r,o,s){let i=Math.cos(a),l=Math.sin(a),c=Math.abs(r*i)+Math.abs(o*l),f=Math.abs(r*l)+Math.abs(o*i),u=Math.max(0,Math.floor(e-c)),h=Math.min(this.w-1,Math.ceil(e+c)),d=Math.max(0,Math.floor(n-f)),m=Math.min(this.h-1,Math.ceil(n+f));for(let g=d;g<=m;g++)for(let y=u;y<=h;y++){let M=y+.5-e,S=g+.5-n,x=M*i+S*l,p=-M*l+S*i;if(x<-r||x>r||p<-o||p>o)continue;let b=s(x,p,y,g);b>=0&&this.put(y,g,b)}return this}capsule(e,n,a,r,o,s,i){let l=Math.max(o,s);if(!(l<=4096))throw new RangeError(`PixelBuf.capsule: radius ${l} (a colour passed as a size?)`);let c=Math.max(0,Math.floor(Math.min(e,a)-l)),f=Math.min(this.w-1,Math.ceil(Math.max(e,a)+l)),u=Math.max(0,Math.floor(Math.min(n,r)-l)),h=Math.min(this.h-1,Math.ceil(Math.max(n,r)+l)),d=a-e,m=r-n,g=d*d+m*m||1e-6;for(let y=u;y<=h;y++)for(let M=c;M<=f;M++){let S=M+.5-e,x=y+.5-n,p=(S*d+x*m)/g;p=p<0?0:p>1?1:p;let b=S-d*p,w=x-m*p,E=o+(s-o)*p;b*b+w*w<=E*E&&this.put(M,y,i)}return this}poly(e,n){let a=e.length;if(a<3)return this;let r=1/0,o=-1/0;for(let c of e)c[1]<r&&(r=c[1]),c[1]>o&&(o=c[1]);let s=Math.max(0,Math.floor(r)),i=Math.min(this.h-1,Math.ceil(o)),l=[];for(let c=s;c<=i;c++){let f=c+.5;l.length=0;for(let u=0,h=a-1;u<a;h=u++){let d=e[u][1],m=e[h][1];(d<=f&&m>f||m<=f&&d>f)&&l.push(e[u][0]+(f-d)/(m-d)*(e[h][0]-e[u][0]))}l.sort((u,h)=>u-h);for(let u=0;u+1<l.length;u+=2){let h=Math.ceil(l[u]-.5),d=Math.floor(l[u+1]-.5);for(let m=h;m<=d;m++)this.put(m,c,n)}}return this}tri(e,n,a,r,o,s,i){return this.poly([[e,n],[a,r],[o,s]],i)}strip(e,n,a){let r=e.length;for(let o=0;o+1<r;o++){let s=o/(r-1),i=(o+1)/(r-1),l=typeof n=="function"?n(s):n,c=typeof n=="function"?n(i):n,f=typeof a=="function"?a(s,e[o][0],e[o][1]):a;l<=1.5&&c<=1.5?this.line(e[o][0],e[o][1],e[o+1][0],e[o+1][1],f,1):this.capsule(e[o][0],e[o][1],e[o+1][0],e[o+1][1],l/2,c/2,f)}return this}paintRect(e,n,a,r,o){let s=Math.max(0,e|0),i=Math.max(0,n|0),l=Math.min(this.w,e+a|0),c=Math.min(this.h,n+r|0);for(let f=i;f<c;f++)for(let u=s;u<l;u++){let h=o(u,f);h>=0&&this.put(u,f,h)}return this}recolorRect(e,n,a,r,o){let s=Math.max(0,e|0),i=Math.max(0,n|0),l=Math.min(this.w,e+a|0),c=Math.min(this.h,n+r|0),f=this.albedo,u=this.aux,h=this.w;for(let d=i;d<c;d++)for(let m=s;m<l;m++){let g=(d*h+m)*4;if(u[g]===0)continue;let y=o(m,d,f[g]<<16|f[g+1]<<8|f[g+2]);y>=0&&(f[g]=y>>16&255,f[g+1]=y>>8&255,f[g+2]=y&255)}return this}computeNormals(e,n,a,r,o=2,s=10){let i=Math.max(0,e|0),l=Math.max(0,n|0),c=Math.min(this.w,e+a|0),f=Math.min(this.h,n+r|0),u=this.aux,h=this.w,d=this.h;for(let m=l;m<f;m++)for(let g=i;g<c;g++){let y=(m*h+g)*4,M=u[y];if(M===0)continue;let S=0,x=0;for(let b=-o;b<=o;b++)for(let w=-o;w<=o;w++){if(w===0&&b===0)continue;let E=g+w,P=m+b,F=!0;if(E>=0&&P>=0&&E<h&&P<d){let X=u[(P*h+E)*4];F=X===0||X>M+s}if(F){let X=1/Math.hypot(w,b);S+=w*X*X,x+=b*X*X}}let p=Math.hypot(S,x);if(p>1e-4){let b=Math.min(1,p/o)/p;u[y+2]=Math.round(S*b*127+128),u[y+3]=Math.round(x*b*127+128)}}return this}blit(e,n,a,r={}){let o=!!r.flipX,s=r.zShift|0,i=e.mat,l=i?this.needMat():this.mat;for(let c=0;c<e.h;c++){let f=c+a;if(!(f<0||f>=this.h))for(let u=0;u<e.w;u++){let h=(o?e.w-1-u:u)+n;if(h<0||h>=this.w)continue;let d=(c*e.w+u)*4,m=e.aux[d];if(m===0)continue;let g=Math.max(1,Math.min(255,m+s)),y=(f*this.w+h)*4,M=this.aux[y];M!==0&&M<g||(this.albedo[y]=e.albedo[d],this.albedo[y+1]=e.albedo[d+1],this.albedo[y+2]=e.albedo[d+2],this.albedo[y+3]=e.albedo[d+3],this.aux[y]=g,this.aux[y+1]=e.aux[d+1],this.aux[y+2]=o?256-e.aux[d+2]:e.aux[d+2],this.aux[y+3]=e.aux[d+3],l&&(l[y>>1]=i?i[d>>1]:0,l[(y>>1)+1]=i?i[(d>>1)+1]:0))}}return this}toLayer(e,n,a=[1,1],r=0,o=0){let s={name:e,z:n,parallax:a,x:r,y:o,width:this.w,height:this.h,albedo:this.albedo,aux:this.aux};return this.mat&&(s.mat=this.mat),s}}});function eu(t,e,n,a,r,o,s,i,l,c){if(a=Math.max(0,a|0),r=Math.max(0,r|0),o=Math.min(e,o|0),s=Math.min(n,s|0),o<=a||s<=r)return 0;let f=Ba-24,u=Ba+24,h=0;for(let d=r;d<s;d++)for(let m=a,g=(d*e+a)*2+1;m<o;m++,g+=2)t[g]<128&&(t[g]=0);for(let d=0;d<2;d++){let m=d===0,g=m?r:a,y=m?s:o,M=Math.max(0,(m?a:r)-i-1),S=Math.min(m?e:n,(m?o:s)+i+1),x=m?a:r,p=m?o:s,b=m?2:2*e;for(let w=g;w<y;w++){let E=-1,P=0;for(let F=M,X=m?(w*e+M)*2:(M*e+w)*2;F<S;F++,X+=b){let B=t[X+1];if(B<128)continue;let $=t[X],q=B>=f&&B<=u&&$>=l&&$<=c;if(q&&E>=0&&F-E>1&&F-E-1<=i)for(let Z=Math.max(E+1,x),et=X-(F-Z)*b;Z<F&&Z<p;Z++,et+=b){let V=t[et];t[et+1]!==xi&&Math.abs(V-$)<=tu&&Math.abs(V-P)<=tu&&(t[et+1]=xi,h++)}q?(E=F,P=$):E=-1}}}return h}function ru(t){let e=Math.min(1,Math.max(0,t))*10,n=Math.min(9,Math.floor(e));return al[n]+(al[n+1]-al[n])*(e-n)}function il(t,e,n){let a=$e(n.viewWidth||n.width-2,n.viewHeight||n.height-2),r=n.depth||hn,o=v1(r),s=vs(r),i=nu(a),l=g1(a),c=Math.ceil((r.playMin-.004)*255),f=Math.floor((r.playMax+.02)*255),u=r.bgStart-.02,h=r.bgStart+.01,d=[r.Z.WALL+.015,r.bgStart],m=ye(t,{width:n.width,height:n.height,attachments:[{filter:t.NEAREST}]}),g=ye(t,{width:n.width,height:n.height,attachments:[{internalFormat:t.RG8,format:t.RG,type:t.UNSIGNED_BYTE,filter:t.NEAREST}]}),y=Ee(t,je,k1(o,i),"sun.dilate"),M=Ee(t,je,A1(o,i),"sun.mapDilate"),S={},x="high",p={internalFormat:t.RG8,format:t.RG,type:t.UNSIGNED_BYTE,filter:t.NEAREST},b=Math.min(e&&e.maxTextureSize||4096,8192),w=null,E=null,P=0,F=0,X=0,B=0,$=!1,q=NaN,Z=NaN,et=16,V=new Int32Array(et*4),J=0,G=new Int32Array([0,0,-1,-1]),k=Je(t,{width:1,height:1,data:new Uint8Array([0,0]),...p}),_={u_gAlbedo:{tex:null,unit:0},u_gAux:{tex:null,unit:1},u_mapOcc:{tex:k,unit:2},u_mapRect:G,u_toLight:new Float32Array(2)},T={u_map:{tex:null,unit:0},u_toLight:_.u_toLight},R={u_gAux:{tex:null,unit:0},u_occ:{tex:g.tex[0],unit:1},u_map:{tex:k,unit:2},u_mapOcc:{tex:k,unit:3},u_mapRect:G,u_camera:new Float32Array(2),u_toLight:_.u_toLight,u_shadow:new Float32Array(4),u_range:new Float32Array(4),u_strength:1,u_clampZ:r.Z.HERO,u_cookie:new Float32Array(4),u_drift:new Float32Array(4),u_cast:new Float32Array(4),u_soak:new Float32Array(2),u_castFar:new Float32Array(3),u_castTop:192,u_form:new Float32Array(2),u_formRun:Jf,u_actor:1e4,u_cloud:new Float32Array(4),u_clsScroll:new Int32Array(Ne*2),u_clsPar:new Float32Array(Ne*2).fill(1),u_clsZ:new Float32Array(Ne).fill(-10),u_clsWorld:0,u_clsSky:-1,u_clsCount:1},W=new Float32Array(Ne).fill(-10),D=new Float32Array(Ne*2).fill(1),N=new Int32Array(Ne*2),U=v=>{let z=v in nl?v:"high";return S[z]||(S[z]=Ee(t,je,T1(nl[z],z==="low"?1:2,r,i),"sun."+z))};return U(x),{render(v){let z=v.env||{},O=z.sun||{},C=O.cookie||{},tt=O.cast||S1;if(t.disable(t.BLEND),t.disable(t.DEPTH_TEST),t.disable(t.SCISSOR_TEST),t.disable(t.CULL_FACE),t.disable(t.STENCIL_TEST),t.colorMask(!0,!0,!0,!0),O.enabled===!1||!v.gAux)return m.bind(),t.clearColor(1,1,1,1),t.clear(t.COLOR_BUFFER_BIT),t.bindFramebuffer(t.FRAMEBUFFER,null),m.tex[0];let mt=O.dir||R1,gt=+mt[0]||0,St=+mt[1]||0,Et=Math.hypot(gt,St);Et<1e-6?(gt=0,St=1):(gt/=Et,St/=Et),R.u_toLight[0]=-gt,R.u_toLight[1]=-St;let Mt=v.camera;R.u_camera[0]=Mt?Math.floor(Mt.x):0,R.u_camera[1]=Mt?Math.floor(Mt.y):0;let ot=He(O.shadowLength,90*a),bt=O.farFade||d;R.u_shadow[0]=ot,R.u_shadow[1]=He(O.bias,.012),R.u_shadow[2]=He(O.slack,.75),R.u_shadow[3]=Math.max(0,He(O.softness,.5)),R.u_range[0]=He(O.maxDist,48*a),R.u_range[1]=He(O.casterMin,.24),R.u_range[2]=Math.min(He(bt[0],d[0]),u),R.u_range[3]=Math.min(Math.max(He(bt[1],d[1]),R.u_range[2]+.001),h),R.u_clampZ=He(O.casterClamp,r.Z.HERO),R.u_strength=ot>0?Math.min(1,Math.max(0,He(O.shadowStrength,1))):0;let nt=tt.enabled!==!1&&!!v.gAlbedo,ut=tt.soak||E1;R.u_cast[0]=nt?Math.min(au*i,Math.max(0,He(tt.dist,160*a))):0,R.u_cast[1]=Math.min(1,Math.max(0,He(tt.floor,.2))),R.u_cast[2]=Math.max(0,He(tt.spread,.06)),R.u_cast[3]=Math.min(1,Math.max(0,He(C.far,0))),R.u_soak[0]=Math.max(0,He(ut[0],2.5)),R.u_soak[1]=Math.max(R.u_soak[0],He(ut[1],6));let wt=tt.near||z1;R.u_castFar[0]=Math.min(1,Math.max(R.u_cast[1],He(tt.floorFar,.55))),R.u_castFar[1]=Math.max(0,He(wt[0],40*a)),R.u_castFar[2]=Math.max(R.u_castFar[1],He(wt[1],88*a)),R.u_castTop=Math.max(0,Math.min(R.u_cast[0],He(tt.topDist,R.u_cast[0]))),R.u_form[0]=Math.max(0,Math.min(R.u_cast[0],He(tt.casterDist,48*a))),R.u_form[1]=tt.self===!1?1:0,R.u_formRun=Math.max(0,He(tt.casterThrow,typeof tt.casterDist=="number"?0:Jf)),R.u_actor=Math.max(0,He(tt.actorDist,1e4));let _t=Math.max(4,He(C.scale,140*a)),Nt=Math.min(.98,Math.max(.02,He(C.coverage,.55))),Dt=He(C.fps,12),Vt=+v.time||0,H=Dt>0?Math.floor(Vt*Dt)/Dt:Vt,ct=C.wind||F1,Tt=Math.hypot(ct[0],ct[1])||1,pt=tr(z,He(C.speed,0))*H/_t;R.u_cookie[0]=1/_t,R.u_cookie[1]=Math.min(1,Math.max(0,He(C.contrast,0))),R.u_cookie[2]=.5+(.5-Nt)*.55,R.u_cookie[3]=.004+.03*Math.max(0,He(C.softness,.5)),R.u_drift[0]=-(ct[0]/Tt)*pt,R.u_drift[1]=-(ct[1]/Tt)*pt,R.u_drift[2]=ct[1]/Tt*pt*.6+11.3,R.u_drift[3]=-(ct[0]/Tt)*pt*.45+4.7;let ft=C.kind==="cloud";if(R.u_cloud[0]=ft?1:0,ft){let Pt=tr(z,He(C.speed,0))*Vt;R.u_cookie[2]=ru(Nt),R.u_cloud[1]=Math.min(8,Math.max(.25,He(C.aspect,1.5))),R.u_cloud[2]=Math.min(8,Math.max(.25,He(C.farAspect,3))),R.u_cloud[3]=.03*Math.max(0,He(C.softness,.5)),R.u_drift[0]=ct[0]/Tt*Pt,R.u_drift[1]=ct[1]/Tt*Pt;let Q=v.cls;Q?(R.u_clsScroll=Q.scroll,R.u_clsPar=Q.par,R.u_clsZ=Q.z,R.u_clsWorld=Q.world,R.u_clsSky=Q.sky,R.u_clsCount=Q.count):(N[0]=R.u_camera[0]-1,N[1]=R.u_camera[1]-1,R.u_clsScroll=N,R.u_clsPar=D,R.u_clsZ=W,R.u_clsWorld=0,R.u_clsSky=-1,R.u_clsCount=1)}let vt=!!w&&!!E;if(vt&&E&&($||q!==R.u_toLight[0]||Z!==R.u_toLight[1]))$=!1,J=0,q=R.u_toLight[0],Z=R.u_toLight[1],T.u_map.tex=w,E.bind(),M.use(),M.set(T),Ie(t);else if(vt&&E&&J>0){T.u_map.tex=w,E.bind(),M.use(),M.set(T),t.enable(t.SCISSOR_TEST);for(let Pt=0;Pt<J;Pt++){let Q=Math.max(0,V[Pt*4]-i),Lt=Math.max(0,V[Pt*4+1]-i),it=Math.min(P,V[Pt*4]+V[Pt*4+2]+i),K=Math.min(F,V[Pt*4+1]+V[Pt*4+3]+i);it<=Q||K<=Lt||(t.scissor(Q,Lt,it-Q,K-Lt),Ie(t))}t.disable(t.SCISSOR_TEST),J=0}G[0]=R.u_camera[0]-1-X,G[1]=R.u_camera[1]-1-B,G[2]=vt?P-1:-1,G[3]=vt?F-1:-1;let At=vt&&E?E.tex[0]:k;R.u_cast[0]>.5&&(_.u_gAlbedo.tex=v.gAlbedo,_.u_gAux.tex=v.gAux,_.u_mapOcc.tex=At,g.bind(),y.use(),y.set(_),Ie(t)),R.u_gAux.tex=v.gAux,R.u_map.tex=vt?w:k,R.u_mapOcc.tex=At,m.bind();let It=U(v.quality||x);return It.use(),It.set(R),Ie(t),t.activeTexture(t.TEXTURE3),t.bindTexture(t.TEXTURE_2D,null),t.activeTexture(t.TEXTURE2),t.bindTexture(t.TEXTURE_2D,null),t.activeTexture(t.TEXTURE1),t.bindTexture(t.TEXTURE_2D,null),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,null),t.bindFramebuffer(t.FRAMEBUFFER,null),m.tex[0]},setCasterMap(v,z=0,O=0,C=0,tt=0){return!v||!(z>0&&O>0)||z>b||O>b||v.length<z*O*2?(w&&t.deleteTexture(w),E&&E.dispose(),w=null,E=null,P=F=0,!1):(eu(v,z,O,0,0,z,O,l,c,f),t.pixelStorei(t.UNPACK_ALIGNMENT,1),!w||!E||z!==P||O!==F?(w&&t.deleteTexture(w),E&&E.dispose(),w=Je(t,{width:z,height:O,data:v,...p}),E=ye(t,{width:z,height:O,attachments:[p]}),P=z,F=O):(t.bindTexture(t.TEXTURE_2D,w),t.texSubImage2D(t.TEXTURE_2D,0,0,0,z,O,t.RG,t.UNSIGNED_BYTE,v)),t.pixelStorei(t.UNPACK_ALIGNMENT,4),t.bindTexture(t.TEXTURE_2D,null),t.bindFramebuffer(t.FRAMEBUFFER,null),X=C|0,B=tt|0,$=!0,!0)},updateCasterMap(v,z,O,C,tt,mt){if(!w||!E||z!==P||!v||v.length<P*F*2)return!1;if(Math.min(P,(O|0)+(tt|0))<=Math.max(0,O|0)||Math.min(F,(C|0)+(mt|0))<=Math.max(0,C|0))return!0;let gt=Math.max(0,(O|0)-l),St=Math.max(0,(C|0)-l),Et=Math.min(P,(O|0)+(tt|0)+l),Mt=Math.min(F,(C|0)+(mt|0)+l);return eu(v,P,F,gt,St,Et,Mt,l,c,f),t.bindTexture(t.TEXTURE_2D,w),t.pixelStorei(t.UNPACK_ALIGNMENT,1),t.pixelStorei(t.UNPACK_ROW_LENGTH,P),t.pixelStorei(t.UNPACK_SKIP_PIXELS,gt),t.pixelStorei(t.UNPACK_SKIP_ROWS,St),t.texSubImage2D(t.TEXTURE_2D,0,gt,St,Et-gt,Mt-St,t.RG,t.UNSIGNED_BYTE,v),t.pixelStorei(t.UNPACK_ROW_LENGTH,0),t.pixelStorei(t.UNPACK_SKIP_PIXELS,0),t.pixelStorei(t.UNPACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_ALIGNMENT,4),t.bindTexture(t.TEXTURE_2D,null),J>=et?$=!0:(V[J*4]=gt,V[J*4+1]=St,V[J*4+2]=Et-gt,V[J*4+3]=Mt-St,J++),!0},objZByte:s,get hasCasterMap(){return!!w},setQuality(v){x=v in nl?v:"high",U(x)},get occluderTexture(){return g.tex[0]},dispose(){m.dispose(),g.dispose(),w&&t.deleteTexture(w),E&&E.dispose(),t.deleteTexture(k),t.deleteProgram(y.program),t.deleteProgram(M.program);for(let v in S)t.deleteProgram(S[v].program)}}}var nl,nu,au,pi,Jf,vs,M1,ca,w1,ol,xi,tu,g1,b1,al,rl,_1,v1,A1,k1,T1,S1,E1,z1,R1,F1,He,sl=Ye(()=>{Vn();on();Ir();ne();ja();Da();Yr();nl={high:16,med:12,low:8},nu=t=>Math.min(16,Math.max(4,Math.round(8*t))),au=24,pi=16,Jf=1,vs=t=>Math.round(t.Z.SURFACE*255)+1,M1=vs(hn),ca=t=>Number.isInteger(t)?t.toFixed(1):String(t),w1=(Ba-24)/255,ol=(Ba+24)/255,xi=64,tu=8,g1=t=>Math.min(48,Math.max(6,Math.round(24*t)));b1=(Ba+el)/2/255,al=[.95,.688,.627,.579,.537,.497,.458,.416,.369,.308,.06];rl=t=>`(${t} > ${ca((xi-24)/255)} && ${t} < ${ca((xi+24)/255)})`,_1=`
float parallaxOf(float z) { return PARALLAX_OF(z); }`,v1=t=>`z >= ${ca(t.playMin-.004)} && z <= ${ca(t.playMax+.02)}`,A1=(t,e)=>`#version 300 es
precision highp float; precision highp int; precision highp sampler2D;
uniform sampler2D u_map;     // world px: r = z byte, g = occluder opacity (${xi} / 255: a slot)
uniform vec2 u_toLight;
out vec4 o_color;
// x = what casts at q (a solid's opacity; a slot as a form caster), y = what is there (a solid's opacity, the slot mark, 0)
vec2 castAt(ivec2 q) {
  vec2 t = texelFetch(u_map, q, 0).rg;
  float z = t.r;
  if (t.g >= 0.5) { float a = (${t}) ? t.g : 0.0; return vec2(a, a); }
  return ${rl("t.g")} ? vec2(${ca(Ba/255)}, t.g) : vec2(0.0);
}
void main() {
  ivec2 ip = ivec2(gl_FragCoord.xy), hi = textureSize(u_map, 0) - 1;
  vec2 own = castAt(ip);
  float m = own.x;
  for (int j = 1; j < ${e}; j++) {
    if (m > ${ca(ol)}) break;
    m = max(m, castAt(clamp(ip + ivec2(floor(u_toLight * float(j) + 0.5)), ivec2(0), hi)).x);
  }
  o_color = vec4(m, own.y, 0.0, 1.0);
}`,k1=(t,e)=>`#version 300 es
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
    if (m > ${ca(ol)}) break;
    m = max(m, solidAt(ip + ivec2(floor(u_toLight * float(j) + 0.5)), hi));
  }
  o_color = vec4(m, own, 0.0, 1.0);
}`,T1=(t,e,n,a)=>`#version 300 es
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

${_1}
${ur}
uniform ivec2 u_clsScroll[MAX_CLS];   // per scroll class: layer px = buffer px + scroll
uniform vec2  u_clsPar[MAX_CLS];      // per scroll class: parallax
// a solid of the masks that keeps its own light (the OCC_CAST band of occluder opacity, or every solid)
bool isForm(float v) { return v > 0.5 && (u_form.y > 0.5 || (v > ${ca(w1)} && v < ${ca(ol)})); }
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
// foot, straight above it. Looked at px by px up to ${pi} px, in ${pi} even
// steps past that (a slot narrower than a step does not end a long body).
bool formHit(ivec2 q, ivec2 hi, float t) {
  float a = aheadTo(q, hi), d = t + a;
  if (d > u_form.x) return false;
  if (u_formRun <= 0.0 || u_form.y > 0.5) return true;
  if (occAt(q + ivec2(floor(u_toLight * a + 0.5)), hi).y > ${ca(b1)}) return true;   // a cover: the plain sweep
  float need = d / u_formRun;
  if (need <= 1.0) return true;
  float st = max(1.0, ceil(need / ${ca(pi)}));
  bool along = true;
  for (int j = 1; j <= ${pi}; j++) {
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
  for (int j = 1; j <= ${pi}; j++) {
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
  for (int i = 0; i < ${au}; i++) {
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
  bool castOn = u_cast.x > 0.5 && z >= u_range.y && z <= ${ca(n.Z.WALL+.04)};      // wall relief included
  // a slab's own face: a solid the frame drew, or the scene's solid when this pixel IS the scene's pixel (an actor
  // standing in front of a solid is a free receiver)
  bool solid = castOn && texelFetch(u_occ, ip, 0).g > 0.5;
  if (castOn && !solid && u_mapRect.z >= 0) {
    ivec2 rq = clamp(ip + u_mapRect.xy, ivec2(0), u_mapRect.zw);
    float rz = texelFetch(u_map, rq, 0).r;
    // (an object-owned solid is stamped with its own z byte: whatever the frame drew there is that object's face)
    solid = texelFetch(u_mapOcc, rq, 0).g > 0.5 && (abs(rz - z) < 0.003 || abs(rz * 255.0 - ${ca(vs(n))}) < 0.5);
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
      vec2 cp = lp + u_toLight * (z - ${ca(n.Z.SURFACE)}) * u_shadow.x;
      ck = mix(1.0, cookie(cp), ckAmt);
    }
  }
  o_color = vec4(lit * ck, lit, ck, 1.0);
}`;S1=Object.freeze({}),E1=[2.5,6],z1=[40,88],R1=[.35,.94],F1=[1,.25],He=(t,e)=>typeof t=="number"&&Number.isFinite(t)?t:e});function ou(t){return`#version 300 es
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
`}var iu,su,lu,cu,fu,uu,hu,du,mu,pu,ll,xu,yu,Mu,Ao,wu,gu,bu=Ye(()=>{iu=`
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
`,su=`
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
`,lu=`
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
`,cu=`
uniform sampler2D u_surf;
uniform sampler2D u_vol;
out uvec4 o_seed;
void main() {
  ivec2 p = ivec2(gl_FragCoord.xy);
  bool solid = texelFetch(u_surf, p, 0).a >= 0.5;
  bool emit = abs(texelFetch(u_vol, p, 0).a) > ALPHA_MIN;
  o_seed = uvec4(solid ? 0x80u : 0u, 0u, emit ? 64u : 0u, 64u);
}
`,fu=`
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
`,uu=`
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
`,hu=`
uniform sampler2D u_c0;       // half-res fluence, LINEAR
#ifdef DIR
uniform sampler2D u_c0dir;    // half-res direction, LINEAR
layout(location = 1) out vec4 o_dir;
#endif
uniform vec2 u_par;
uniform vec2 u_c0Inv;         // 1 / half-res size
${iu}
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
`,du=`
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
`,mu=`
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
`,pu=`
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
`,xu=`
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
`,yu=`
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
`,Mu=`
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
${iu}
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
`,Ao=32,wu=`
uniform sampler2D u_fieldL;   // half-res field (g = distance to solid in cells / DMAX)
uniform vec2 u_par;
uniform vec2 u_invLow;
uniform int u_n;
uniform vec4 u_lpos[${Ao}];     // x, y (buffer px), radius, intensity \xB7 lightGain
uniform vec3 u_lcol[${Ao}];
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
`,gu=`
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
`});function ks(t,e,n,a={}){let r=Math.max(16,n.width|0),o=Math.max(16,n.height|0),s=!!e.floatTargets,i={...Oa(t,e),filter:t.LINEAR},l={internalFormat:t.RGBA8UI,format:t.RGBA_INTEGER,type:t.UNSIGNED_BYTE},c=ou(s),f=s?`#define DIR
`:"",u=a.cellPx===2?2:1,h=u===2?`#define COV
`:"",d=0,m=r,g=o,y=1,M={};function S(Y,kt,Ot="",jt="scene"){let Xt=M[Y];if(Xt)return Xt;Xt=Ee(t,je,c+Ot+kt,"gi."+Y),Xt.use();for(let re in tn)Xt.loc[re]!=null&&t.uniform1i(Xt.loc[re],tn[re]);return Xt.sizeInt=/uniform ivec2 u_size/.test(kt),Xt.space=jt,Xt.sizeEpoch=0,M[Y]=Xt,Xt}function x(Y){if(Y.use(),Y.sizeEpoch===y)return;Y.sizeEpoch=y;let kt=Y.space==="buf"?r:m,Ot=Y.space==="buf"?o:g;Y.loc.u_size!=null&&(Y.sizeInt?t.uniform2i(Y.loc.u_size,kt,Ot):t.uniform2f(Y.loc.u_size,kt,Ot)),Y.loc.u_invSize!=null&&t.uniform2f(Y.loc.u_invSize,1/kt,1/Ot)}function p(Y,kt){t.activeTexture(t.TEXTURE0+Y),t.bindTexture(t.TEXTURE_2D,kt)}let b={internalFormat:t.RG16F,format:t.RG,type:t.HALF_FLOAT,filter:t.LINEAR},w=ye(t,{width:r,height:o,attachments:s?[i,b]:[i]}),E=Je(t,{width:1,height:1,data:new Uint8Array([128,128,128,255])}),P=Math.ceil(r/2)+1,F=Math.ceil(o/2)+1,X=null,B=null,$=null,q=S("prep",su,h),Z=S("seed",cu),et=S("jfa",mu),V=S("dist",pu);function J(){return X||(X={prep:ye(t,{width:m,height:g,attachments:[i,i]}),vol2:null,jfa:[ye(t,{width:m,height:g,attachments:[l]}),ye(t,{width:m,height:g,attachments:[l]})],field:ye(t,{width:m,height:g,attachments:[{filter:t.LINEAR}]})},Q++,At="",_e.live.includes("shared")||_e.live.push("shared"),X)}function G(){X&&(X.prep.dispose(),X.vol2&&X.vol2.dispose(),X.jfa[0].dispose(),X.jfa[1].dispose(),X.field.dispose(),X=null,At="")}let k={},_={},T={};function R(Y){return T[Y]||(T[Y]=_[Y]||{...cl[Y],...a.tiers&&a.tiers[Y]})}function W(Y){return k[Y]||D(Y)}function D(Y){let kt=R(Y),Ot=Wt=>kt.sp&&kt.sp[Wt]>0?kt.sp[Wt]|0:kt.s0*(1<<Wt),jt=kt.altFrom!=null?Math.max(1,kt.altFrom|0):99,Xt=String(kt.fix),re=Xt==="bilinear"?0:/^bilinear:\d+$/.test(Xt)?+Xt.slice(9):99,ae=/^bilinear<\d+$/.test(Xt)?+Xt.slice(9):0,ue=Wt=>Wt>=re||Wt<ae,Ut=Wt=>kt.L0*(Math.pow(4,Wt+1)-1)/3,Ce=Wt=>kt.overlap*Ot(Wt+1),ee=[];for(let Wt=0;Wt<kt.n;Wt++){let Rt=Ot(Wt),Me=1<<Wt,Gt=Wt===kt.n-1,nn=Rt===1?r:Math.ceil(r/Rt)+1,An=Rt===1?o:Math.ceil(o/Rt)+1,Dn=Wt<=1&&s,Gn=Wt===0&&s&&kt.n>1,dn=ue(Wt)&&!Gt,wn=Wt>0&&ue(Wt-1),sn="casc"+(Gt?"T":"")+(Dn?"D":"")+(Gn?"U":"")+(dn?"B":"");ee.push({c:Wt,s:Rt,T:Me,nx:nn,ny:An,top:Gt,tw:nn*Me,th:An*Me,shift:Rt===1?0:-.5,maxReloc:Rt===1?0:.75*Rt,t0:Wt===0?0:Ut(Wt-1),tB:Ut(Wt),t1:Gt?1e9:Ut(Wt)+Ce(Wt),bfix:dn,winA:Wt===0||wn?[-1e6,1]:[Ut(Wt-1),1/Ce(Wt-1)],winB:Gt||dn?[1e9,1]:[Ut(Wt),1/Ce(Wt)],angStep:Math.PI*2/Math.pow(4,Wt+1),rays:Math.pow(4,Wt+1),minStep:kt.minStep[Math.min(Wt,kt.minStep.length-1)],maxSteps:kt.maxSteps[Math.min(Wt,kt.maxSteps.length-1)],prog:S(sn+(Wt===0?"0":""),yu,(Gt?`#define TOP
`:"")+(Wt===0?`#define C0
`:"")+(Dn?`#define DIR
`:"")+(Gn?`#define UDIR
`:"")+(dn?`#define BFIX
`:"")),pad:Wt===0?aa/Rt:0,target:ye(t,{width:nn*Me+(Wt===0?aa/Rt:0),height:An*Me+(Wt===0?aa/Rt:0),attachments:Dn?[i,Wt===0?i:b]:[i]}),link:Gt?null:ye(t,{width:nn,height:An,attachments:[{}]}),lx:0,ly:0,valid:!1,linkEpoch:0,per:Math.max(1,(kt.per&&kt.per[Wt])|0||(Wt>=jt?2:1)),ph:kt.ph&&kt.ph[Wt]!=null?kt.ph[Wt]|0:Wt&1,perM:kt.perMove?Math.max(1,kt.perMove[Wt]|0):0,phM:kt.phMove&&kt.phMove[Wt]!=null?kt.phMove[Wt]|0:Wt&1,U:null})}for(let Wt=0;Wt<kt.n;Wt++){let Rt=ee[Wt],Me=Wt+1<kt.n?ee[Wt+1]:null;Rt.U=new Float32Array([Rt.t0,Rt.t1,Rt.winA[0],Rt.winA[1],Rt.winB[0],Rt.winB[1],Rt.angStep,Rt.minStep,.5+.25*Rt.minStep,Rt.tB,Me?1/Me.tw:0,Me?1/Me.th:0,Rt.maxReloc,Rt.s])}for(let Wt of ee[0].target.tex)t.bindTexture(t.TEXTURE_2D,Wt),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR_MIPMAP_LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAX_LEVEL,Math.round(Math.log2(aa/ee[0].s))),t.generateMipmap(t.TEXTURE_2D);let fn=ee[0].s!==1,Le={name:Y,def:kt,casc:ee,altFrom:jt,moveAt:kt.perMove?Math.max(0,+kt.moveAt||0):0,jfa:kt.reach===31?N1:_u,reach:kt.reach===31?31.75:63.75,visTest:kt.visTest!=null?!!kt.visTest:!0,pLink:S("link",xu),pWide:kt.wide?S("volwide",lu):null,pFinal:S("final"+(fn?"H":""),Mu,f+(fn?`#define HALF
`:"")),lastUsed:Tt};return k[Y]=Le,_e.live.includes(Y)||_e.live.push(Y),Le}function N(Y){let kt=k[Y];if(kt){for(let Ot of kt.casc)Ot.target.dispose(),Ot.link&&Ot.link.dispose();delete k[Y],At===Y&&(At="")}}let U=null,v=0;function z(){if(U)return U;let Y=ye(t,{width:P,height:F,attachments:[{...Oa(t,e),filter:t.NEAREST},{}]}),kt=ks(t,e,{width:P,height:F},{cellPx:2,quality:"high",tiers:{high:R("med").sub||{}}});return S("halfDown",uu,"","buf"),S("halfUp",hu,f,"buf"),U={down:Y,pass:kt,ctx:{gl:t,caps:e,scene:null,gAlbedo:null,env:null,time:0,camera:{x:0,y:0},quality:"high",timer:null,lights:null,fieldStatic:!1,sceneStatic:!1,sceneEmpty:!1,giFull:!1,skyScale:1,guard:0,sceneWide:null,gAlbedoWide:null}},_e.live.includes("half")||_e.live.push("half"),U}function O(){U&&(U.down.dispose(),U.pass.dispose(),U=null)}let C=Y=>Y==="med"&&R("med").half===!0;function tt(Y,kt,Ot,jt,Xt,re){let ae=z();v=Tt;let ue=fa(jt,2),Ut=fa(Xt,2),Ce=M.halfDown;ae.down.bind(),x(Ce),p(tn.u_scene,kt),p(tn.u_albedo,Y.gAlbedo||E),t.uniform2i(Ce.loc.u_par,ue,Ut),t.uniform1f(Ce.loc.u_sceneScale,Ot.sceneScale!=null?+Ot.sceneScale:1),t.uniform1f(Ce.loc.u_emitMin,Ot.emitMin!=null?+Ot.emitMin:.02),t.uniform1f(Ce.loc.u_opq,1/Math.max(.001,Ot.opaqueAt!=null?+Ot.opaqueAt:.5)),Ie(t);let ee=ae.ctx;ee.scene=ae.down.tex[0],ee.gAlbedo=ae.down.tex[1],ee.env=Y.env,ee.time=Y.time,ee.camera.x=Math.floor(jt/2)+1,ee.camera.y=Math.floor(Xt/2)+1,ee.fieldStatic=Y.fieldStatic===!0,ee.sceneStatic=Y.sceneStatic===!0,ee.giFull=Y.giFull===!0,ee.skyScale=typeof Y.skyScale=="number"?Y.skyScale:1;let fn=!re&&mt(Y);ee.skyOff=!!fn;let Le,Wt;if(re){let Gt=ae.pass.bakeSky(ee);Le=Gt?Gt.tex:null,Wt=Gt?Gt.dir:null}else Le=ae.pass.render(ee),Wt=ae.pass.directionTex;let Rt=M.halfUp;if(t.disable(t.BLEND),(re?$:w).bind(),x(Rt),p(tn.u_c0,Le),s&&p(tn.u_c0dir,Wt),t.uniform2f(Rt.loc.u_par,ue,Ut),t.uniform2f(Rt.loc.u_c0Inv,1/P,1/F),St(Rt,fn,Y,Ot,jt,Xt),Ie(t),re)return;let Me=ae.pass.debug.stats;_e.traced=Me.traced,_e.fieldSkipped=Me.fieldSkipped,_e.jumped=Me.jumped,At=""}function mt(Y){let kt=Y.skyMap;return s&&kt&&kt.tex&&kt.w>0&&kt.h>0?kt:null}let gt=new Float32Array(4);function St(Y,kt,Ot,jt,Xt,re){if(Y.loc.u_skyCol==null)return;let ae=jt.sky,ue=typeof Ot.skyScale=="number"?Ot.skyScale:1;gt[0]=kt&&ae?(+ae[0]||0)*ue:0,gt[1]=kt&&ae?(+ae[1]||0)*ue:0,gt[2]=kt&&ae?(+ae[2]||0)*ue:0,gt[3]=kt?1:0,t.uniform4fv(Y.loc.u_skyCol,gt),p(tn.u_skyMap,kt?kt.tex:E),t.uniform2i(Y.loc.u_skyOff,kt?Xt-(kt.x|0):0,kt?re-(kt.y|0):0)}function Et(){if(B)return B;B={jfa:[ye(t,{width:P,height:F,attachments:[l]}),ye(t,{width:P,height:F,attachments:[l]})],field:ye(t,{width:P,height:F,attachments:[{filter:t.LINEAR}]}),light:ye(t,{width:P+aa/2,height:F+aa/2,attachments:s?[i,i]:[i]}),emit:ye(t,{width:P+aa/2,height:F+aa/2,attachments:[i]})};for(let Y of[...B.light.tex,B.emit.tex[0]])t.bindTexture(t.TEXTURE_2D,Y),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR_MIPMAP_LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAX_LEVEL,Math.round(Math.log2(aa/2))),t.generateMipmap(t.TEXTURE_2D);return S("lowSeed",fu,"","buf"),S("lowEmit",du,"","buf"),S("lowLight",wu,f,"buf"),S("lowFinal",gu,f,"buf"),_e.live.includes("low")||_e.live.push("low"),B}function Mt(){B&&(B.jfa[0].dispose(),B.jfa[1].dispose(),B.field.dispose(),B.light.dispose(),B.emit.dispose(),B=null)}let ot=a.quality==="med"||a.quality==="low"?a.quality:"high",bt=0,nt=0,ut=0,wt=!1,_t=new Float64Array(3),Nt=0,Dt=1,Vt=2;_t[Nt]=NaN,_t[Dt]=NaN;let H=0,ct=!1,Tt=0,pt=!1,ft=0,vt=0,At="",It=0,Pt=0,Q=0,Lt=0,it="",K=0,Kt=0,te=!1,Qt=new Float32Array(2),Zt=new Float32Array(4),Ht=new Float32Array(8),oe=12,fe=13,se=new Float32Array(Ao*4),ve=new Float32Array(Ao*3),xe=new Float32Array(3),We=new Uint8Array(16),_e={fieldSkipped:!1,lights:0,jumped:!1,skipped:"none",traced:0,live:[],moving:!1,skyMap:!1},he={prep:!1,field:!1,link:!1,casc:!1,final:!1,mask:0};function qe(Y){let kt=Y.sky;_t[Vt]=(Y.bounce!=null?+Y.bounce:1)*1.37+(Y.sceneScale!=null?+Y.sceneScale:1)*2.11+(Y.emitMin!=null?+Y.emitMin:.02)*31.7+(Y.opaqueAt!=null?+Y.opaqueAt:.5)*5.3+(Y.skyBelow!=null?+Y.skyBelow:1)*7.9+(Y.absorption!=null?+Y.absorption:.008)*113.1+(Y.solidDepth!=null?+Y.solidDepth:4)*.61+(Y.emitterOpacity!=null?+Y.emitterOpacity:.1)*17.3+(Y.bgOpacity!=null?+Y.bgOpacity:0)*23.9+(Y.lightGain!=null?+Y.lightGain:.35)*3.3+(Y.edgeFade!=null?+Y.edgeFade*.0731:0)+(Y.lowPool!=null?+Y.lowPool*.0519:0)+(Y.lowShadows===!1?.77:0)+(Y.cadence!=null?+Y.cadence:2)*.013+(Y.cadenceFrom!=null?+Y.cadenceFrom:0)*.0171+(kt?(+kt[0]||0)*41.3+(+kt[1]||0)*57.1+(+kt[2]||0)*71.9:0)}function vn(){_e.live.length=0;for(let Y in k)_e.live.push(Y);U&&_e.live.push("half"),B&&_e.live.push("low"),X&&_e.live.push("shared")}function Ve(){for(let Y in k)(Y!==ot||C(ot))&&Tt-k[Y].lastUsed>As&&N(Y);B&&ot!=="low"&&Tt-K>As&&Mt(),U&&!C(ot)&&Tt-v>As&&O(),X&&(ot==="low"||C(ot))&&Tt-Kt>As&&G(),vn()}function Sn(Y){Y!==d&&(d=Y,m=r+2*Y,g=o+2*Y,y++,G(),Qn())}function Qn(){pt=!1,Lt=0,_t[Dt]=NaN,At="",nt=0,ut=0,_t[Nt]=NaN,H=0;for(let Y in k)for(let kt of k[Y].casc)kt.valid=!1;U&&U.pass.resetHistory()}function De(Y,kt,Ot,jt){et.use(),t.uniform2i(et.loc.u_fsize,kt,Ot);let Xt=0;for(let re=0;re<jt.length;re++)Y[1-Xt].bind(),p(tn.u_seeds,Y[Xt].tex[0]),t.uniform1i(et.loc.u_step,jt[re]),Ie(t),Xt=1-Xt;return Y[Xt].tex[0]}function Pe(Y,kt,Ot,jt){t.uniform2i(Y.loc.u_N,kt.nx,kt.ny),t.uniform1fv(Y.loc.u_s,kt.U,fe,1),Qt[0]=kt.shift-fa(Ot,kt.s)+d,Qt[1]=kt.shift-fa(jt,kt.s)+d,t.uniform2fv(Y.loc.u_poff,Qt),t.uniform1fv(Y.loc.u_maxReloc,kt.U,oe,1)}function Mn(Y,kt,Ot,jt){t.uniform1fv(Y.loc.u_sU,kt.U,fe,1),Qt[0]=kt.shift-fa(Ot,kt.s)+d,Qt[1]=kt.shift-fa(jt,kt.s)+d,t.uniform2fv(Y.loc.u_poffU,Qt),t.uniform1fv(Y.loc.u_maxRelocU,kt.U,oe,1)}function Fe(Y,kt,Ot,jt,Xt,re,ae,ue,Ut,Ce){let ee=jt.casc,fn=ee.length,Le=J();jt.pWide&&!Le.vol2&&(Le.vol2=ye(t,{width:m,height:g,attachments:[i]}));let Wt=pt&&!Ce?Math.max(0,Ot.bounce!=null?+Ot.bounce:1):0,Rt=Ce?null:mt(Y),Me=!Ce&&(!!Rt||Y.skyOff===!0);if(_e.skyMap=!!Rt,jt.lastUsed=Tt,Kt=Tt,Xt&&Xt.begin("gi.prep"),!he.prep){Le.prep.bind(),x(q),p(tn.u_scene,kt);let Oe=d>0&&Y.gAlbedoWide?Y.gAlbedoWide:null;p(tn.u_albedo,Oe||Y.gAlbedo||E),p(tn.u_prev,w.tex[0]),t.uniform2i(q.loc.u_prevShift,re-ft-d,ae-vt-d),t.uniform2i(q.loc.u_prevSize,r,o),t.uniform2i(q.loc.u_albOff,Oe?0:-d,Oe?0:-d);let we=jt.def.legacy?0:Math.min(d,Ot.edgeFade!=null?Math.max(0,+Ot.edgeFade):B1);Ht[0]=Wt,Ht[1]=Ot.sceneScale!=null?+Ot.sceneScale:1,Ht[2]=Ot.emitMin!=null?+Ot.emitMin:.02,Ht[3]=1/Math.max(.001,Ot.opaqueAt!=null?+Ot.opaqueAt:.5),Ht[4]=we>0?1/we:0,t.uniform1fv(q.loc.u_bounce,Ht,0,1),t.uniform1fv(q.loc.u_sceneScale,Ht,1,1),t.uniform1fv(q.loc.u_emitMin,Ht,2,1),t.uniform1fv(q.loc.u_opq,Ht,3,1),t.uniform1fv(q.loc.u_edgeFade,Ht,4,1),Ie(t)}let Gt=Le.prep.tex[1];p(tn.u_surf,Le.prep.tex[0]),p(tn.u_vol,Gt),jt.pWide&&(he.prep||(Le.vol2.bind(),x(jt.pWide),Ie(t)),Gt=Le.vol2.tex[0],p(tn.u_vol,Gt)),Xt&&Xt.end();let nn=!Ce&&(Ut||Y.fieldStatic===!0)&&At===jt.name&&It===re&&Pt===ae;if(_e.fieldSkipped=nn,!nn&&!he.field){Xt&&Xt.begin("gi.field"),Le.jfa[0].bind(),Z.use(),Ie(t);let Oe=De(Le.jfa,m,g,jt.jfa);Le.field.bind(),V.use(),p(tn.u_seeds,Oe),Ht[5]=jt.reach,t.uniform1fv(V.loc.u_reach,Ht,5,1),Ie(t),Xt&&Xt.end(),At=jt.name,It=re,Pt=ae,Q++}p(tn.u_field,Le.field.tex[0]);let An=Ot.cadence!=null?Ot.cadence|0:2,Dn=Ot.cadenceFrom!=null?Math.max(1,Ot.cadenceFrom|0):-1,Gn=jt.def.legacy?bt:nt+ut,dn=!Ce&&(ct||H>0)&&jt.moveAt>0;_e.moving=dn;let wn=0;for(let Oe=0;Oe<fn;Oe++){let we=ee[Oe],Ae=Dn>=0?Oe>=Dn?2:1:dn&&we.perM>0?we.perM:we.per,A=dn&&we.perM>0?we.phM:we.ph;We[Oe]=Ce||ue||An<2||!we.valid||Ae<2||(Gn+A)%Ae===0?1:0,We[Oe]&&!(he.casc||he.mask&1<<Oe)&&(wn|=1<<Oe)}if(Ce||(_e.traced=wn),!he.link){Xt&&Xt.begin("gi.link");let Oe=jt.pLink,we=!1;for(let Ae=0;Ae<fn-1;Ae++){let A=ee[Ae],L=ee[Ae+1];!We[Ae]||A.linkEpoch===Q||(we||(x(Oe),we=!0),A.link.bind(),t.uniform1f(Oe.loc.u_visTest,jt.visTest||!A.bfix?1:0),Pe(Oe,A,re,ae),t.uniform2i(Oe.loc.u_NUi,L.nx,L.ny),Mn(Oe,L,re,ae),Ie(t),A.linkEpoch=Q)}Xt&&Xt.end()}Xt&&Xt.begin("gi.casc");let sn=Ot.sky,Jn=typeof Y.skyScale=="number"?Y.skyScale:1;xe[0]=sn?(+sn[0]||0)*Jn:0,xe[1]=sn?(+sn[1]||0)*Jn:0,xe[2]=sn?(+sn[2]||0)*Jn:0,Ce?(xe[0]=1,xe[1]=1,xe[2]=1):Me&&(xe[0]=0,xe[1]=0,xe[2]=0);let Pn=Ot.skyBelow!=null?+Ot.skyBelow:1,qr=(Ot.absorption!=null?Math.max(0,+Ot.absorption||0):.008)*u,kr=Ot.emitterOpacity!=null?Math.min(1,Math.max(0,+Ot.emitterOpacity||0)):.1,so=Ot.bgOpacity!=null?Math.min(1,Math.max(0,+Ot.bgOpacity||0)):0;Zt[0]=Pn,Zt[1]=qr,Zt[2]=kr,Zt[3]=so;for(let Oe=fn-1;Oe>=0;Oe--){if(!(wn&1<<Oe))continue;let we=ee[Oe],Ae=we.prog;if(we.target.bind(),x(Ae),Pe(Ae,we,re,ae),Oe===0){let A=fa(Math.floor(re/we.s),we.pad),L=fa(Math.floor(ae/we.s),we.pad);t.clearBufferfv(t.COLOR,0,Zr),s&&t.clearBufferfv(t.COLOR,1,Zr),t.viewport(A,L,we.nx,we.ny),t.uniform2i(Ae.loc.u_fcOff,A,L)}else t.uniform2i(Ae.loc.u_fcOff,0,0);if(t.uniform1i(Ae.loc.u_T,we.T),t.uniform1fv(Ae.loc.u_t0,we.U,0,1),t.uniform1fv(Ae.loc.u_t1,we.U,1,1),t.uniform2fv(Ae.loc.u_winA,we.U,2,2),t.uniform2fv(Ae.loc.u_winB,we.U,4,2),t.uniform1fv(Ae.loc.u_angStep,we.U,6,1),t.uniform1fv(Ae.loc.u_minStep,we.U,7,1),t.uniform1fv(Ae.loc.u_hit,we.U,8,1),t.uniform1i(Ae.loc.u_maxSteps,we.maxSteps),t.uniform3fv(Ae.loc.u_sky,xe),t.uniform1fv(Ae.loc.u_skyBelow,Zt,0,1),t.uniform1fv(Ae.loc.u_sigma,Zt,1,1),t.uniform2fv(Ae.loc.u_absorb,Zt,2,2),!we.top){let A=ee[Oe+1];p(tn.u_upper,A.target.tex[0]),Oe===0&&s&&p(tn.u_upperDir,A.target.tex[1]),p(tn.u_link,we.link.tex[0]),t.uniform2f(Ae.loc.u_NU,A.nx,A.ny),t.uniform1i(Ae.loc.u_TU,A.T),t.uniform2fv(Ae.loc.u_invTexU,we.U,10,2),Mn(Ae,A,re,ae),t.uniform1fv(Ae.loc.u_tB,we.U,9,1),t.uniform2f(Ae.loc.u_upShift,A.valid?Math.floor(re/A.s)-A.lx:0,A.valid?Math.floor(ae/A.s)-A.ly:0)}Ie(t),we.lx=Math.floor(re/we.s),we.ly=Math.floor(ae/we.s),we.valid=!0}Xt&&Xt.end(),Xt&&Xt.begin("gi.final");let $n=ee[0],oa=jt.pFinal;if((Ce?$:w).bind(),x(oa),p(tn.u_c0,$n.target.tex[0]),he.final||t.generateMipmap(t.TEXTURE_2D),s&&(p(tn.u_c0dir,$n.target.tex[1]),he.final||t.generateMipmap(t.TEXTURE_2D)),Pe(oa,$n,re,ae),t.uniform2i(oa.loc.u_c0Off,fa(Math.floor(re/$n.s),$n.pad),fa(Math.floor(ae/$n.s),$n.pad)),Qt[0]=1/($n.nx+$n.pad),Qt[1]=1/($n.ny+$n.pad),t.uniform2fv(oa.loc.u_c0Inv,Qt),t.uniform2f(oa.loc.u_guard,d,d),Ht[6]=Math.max(.05,(Ot.solidDepth!=null?+Ot.solidDepth:4)/u),t.uniform1fv(oa.loc.u_solidDepth,Ht,6,1),St(oa,Rt,Y,Ot,re,ae),he.final||Ie(t),Xt&&Xt.end(),Ce){for(let Oe=0;Oe<fn;Oe++)ee[Oe].valid=!1;At=""}}function Ct(Y,kt,Ot,jt,Xt,re){let ae=Et();K=Tt;let ue=fa(Xt,2),Ut=fa(re,2);jt&&jt.begin("gi.field");let Ce=M.lowSeed;ae.jfa[0].bind(),x(Ce),p(tn.u_scene,kt),t.uniform2i(Ce.loc.u_par,ue,Ut),t.uniform2i(Ce.loc.u_guard,d,d),Ie(t);let ee=De(ae.jfa,P,F,D1);ae.field.bind(),V.use(),p(tn.u_seeds,ee),t.uniform1f(V.loc.u_reach,15),Ie(t),jt&&jt.end(),jt&&jt.begin("gi.final");let fn=Y.lights,Le=fn?Math.min(typeof Y.lightCount=="number"?Y.lightCount:fn.length,fn.length):0,Wt=Ot.lightGain!=null?+Ot.lightGain:.35,Rt=0;for(let wn=0;wn<Le&&Rt<Ao;wn++){let sn=fn[wn];if(!sn||!(sn.intensity>0)||!(sn.radius>0))continue;let Jn=sn.gi??1;if(!(Jn>0))continue;let Pn=sn.color;se[Rt*4]=sn.x,se[Rt*4+1]=sn.y,se[Rt*4+2]=sn.radius,se[Rt*4+3]=sn.intensity*Wt*Jn,ve[Rt*3]=Pn?Pn[0]:1,ve[Rt*3+1]=Pn?Pn[1]:1,ve[Rt*3+2]=Pn?Pn[2]:1,Rt++}_e.lights=Rt;let Me=M.lowLight,Gt=fa(Math.floor(Xt/2),aa/2),nn=fa(Math.floor(re/2),aa/2),An=Ot.lowPool!=null?Math.max(0,+Ot.lowPool||0):vu;if(An>0){let wn=M.lowEmit;ae.emit.bind(),t.clearBufferfv(t.COLOR,0,Zr),t.viewport(Gt,nn,P,F),x(wn),p(tn.u_scene,kt),t.uniform2i(wn.loc.u_par,ue,Ut),t.uniform2i(wn.loc.u_guard,d,d),t.uniform2f(wn.loc.u_fcOff,Gt,nn),t.uniform1f(wn.loc.u_sceneScale,Ot.sceneScale!=null?+Ot.sceneScale:1),t.uniform1f(wn.loc.u_emitMin,Ot.emitMin!=null?+Ot.emitMin:.02),Ie(t),p(tn.u_emit,ae.emit.tex[0]),t.generateMipmap(t.TEXTURE_2D)}else p(tn.u_emit,ae.emit.tex[0]);ae.light.bind(),t.clearBufferfv(t.COLOR,0,Zr),s&&t.clearBufferfv(t.COLOR,1,Zr),t.viewport(Gt,nn,P,F),x(Me),t.uniform2f(Me.loc.u_fcOff,Gt,nn),p(tn.u_fieldL,ae.field.tex[0]),t.uniform2f(Me.loc.u_par,ue,Ut),t.uniform2f(Me.loc.u_invLow,1/P,1/F),t.uniform1i(Me.loc.u_n,Rt),t.uniform4fv(Me.loc.u_lpos,se),t.uniform3fv(Me.loc.u_lcol,ve);let Dn=Ot.sky,Gn=typeof Y.skyScale=="number"?Y.skyScale:1;xe[0]=Dn?(+Dn[0]||0)*Gn:0,xe[1]=Dn?(+Dn[1]||0)*Gn:0,xe[2]=Dn?(+Dn[2]||0)*Gn:0,t.uniform3fv(Me.loc.u_sky,xe),t.uniform1f(Me.loc.u_sigma,Ot.absorption!=null?Math.max(0,+Ot.absorption||0):.008),t.uniform1f(Me.loc.u_shadows,Ot.lowShadows===!1?0:1),t.uniform2f(Me.loc.u_emitInv,1/(P+aa/2),1/(F+aa/2)),t.uniform1f(Me.loc.u_pool,An),Ie(t);let dn=M.lowFinal;w.bind(),x(dn),p(tn.u_scene,kt),p(tn.u_c0,ae.light.tex[0]),t.generateMipmap(t.TEXTURE_2D),s&&(p(tn.u_c0dir,ae.light.tex[1]),t.generateMipmap(t.TEXTURE_2D)),t.uniform2f(dn.loc.u_par,ue,Ut),t.uniform2f(dn.loc.u_c0Off,Gt,nn),t.uniform2f(dn.loc.u_c0Inv,1/(P+aa/2),1/(F+aa/2)),t.uniform2i(dn.loc.u_guard,d,d),t.uniform1f(dn.loc.u_solidDepth,Math.max(.05,Ot.solidDepth!=null?+Ot.solidDepth:4)),Ie(t),jt&&jt.end(),At="",_e.traced=0,_e.fieldSkipped=!1}let ke={directionTex:s?w.tex[1]:null,encoding:s?{type:"linear",range:1}:{type:"sqrt",range:16},profile:!1,render(Y){if(!Y||!Y.scene)return w.tex[0];let kt=Y.quality;kt!==ot&&(kt==="high"||kt==="med"||kt==="low")&&(ot=kt);let Ot=Y.env&&Y.env.gi||Au,jt=Y.camera,Xt=(jt?Math.floor(+jt.x||0):0)-1,re=(jt?Math.floor(+jt.y||0):0)-1,ae=ke.profile&&Y.timer?Y.timer:null,ue=Y.sceneWide&&Y.guard>0&&ke.wantsGuard(ot)?Y.guard|0:0;ue!==d&&Sn(ue),Tt++,ot==="low"?K=Tt:C(ot)?v=Tt:(Kt=Tt,k[ot]&&(k[ot].lastUsed=Tt)),(Tt&63)===0&&Ve();let Ut=ue>0?Y.sceneWide:Y.scene,Ce=typeof Y.skyScale=="number"?Y.skyScale:1,ee=ot==="low"?null:mt(Y);qe(Ot);let fn=_t[Vt]+Ce*.917+(ee?.0613+(ee.rev|0)%4096*37e-5:0)+(Y.skyOff===!0?.0291:0),Le=Ot.sky;if(Y.sceneEmpty===!0&&!(Ce>0&&Le&&(Le[0]>0||Le[1]>0||Le[2]>0))){te||(w.bind(),t.colorMask(!0,!0,!0,!0),t.clearBufferfv(t.COLOR,0,Zr),s&&t.clearBufferfv(t.COLOR,1,Zr),te=!0);for(let nn in k)for(let An of k[nn].casc)An.valid=!1;return pt=!0,ft=Xt,vt=re,Lt=0,At="",_e.skipped="empty",_e.traced=0,_e.fieldSkipped=!0,w.tex[0]}te=!1;let Wt=typeof Y.time=="number"?Y.time:NaN,Rt=Wt-_t[Nt];if(wt=pt&&(Rt<0||Rt>C1),_t[Nt]=Wt,wt){pt=!1,nt=0,ut=0;for(let nn in k)for(let An of k[nn].casc)An.valid=!1}let Me=Y.sceneStatic===!0&&pt&&Xt===ft&&re===vt&&fn===_t[Dt]&&ot===it;if(Me&&Y.giFull!==!0){if(Lt>=P1)return _e.skipped="static",w.tex[0];Lt++}else Lt=0;_t[Dt]=fn,it=ot,_e.skipped="none",wt||(Rt===0?ut++:(nt++,ut=0));let Gt=ot==="low"||C(ot)?0:W(ot).moveAt;if(Gt>0&&pt&&!wt&&Math.max(Math.abs(Xt-ft),Math.abs(re-vt))>=Gt?H=j1:H>0&&H--,t.disable(t.BLEND),t.disable(t.DEPTH_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SCISSOR_TEST),t.disable(t.CULL_FACE),t.disable(t.DITHER),t.colorMask(!0,!0,!0,!0),bt++,ot==="low")Ct(Y,Ut,Ot,ae,Xt,re);else if(C(ot))tt(Y,Ut,Ot,Xt,re,!1);else{let nn=W(ot);if(Fe(Y,Ut,Ot,nn,ae,Xt,re,Me||Y.giFull===!0||wt,!1,!1),wt&&!nn.def.legacy)for(let An=1;An<U1;An++)pt=!0,ft=Xt,vt=re,Fe(Y,Ut,Ot,nn,ae,Xt,re,!0,!0,!1)}return _e.jumped=wt,pt=!0,ft=Xt,vt=re,t.activeTexture(t.TEXTURE0),w.tex[0]},bakeSky(Y){if(!Y)return $&&($.dispose(),$=null),U&&U.pass.bakeSky(null),null;let kt=Y.quality==="med"||Y.quality==="low"||Y.quality==="high"?Y.quality:ot;if(!s||!Y.scene||kt==="low")return null;let Ot=Y.env&&Y.env.gi||Au,jt=Y.camera,Xt=(jt?Math.floor(+jt.x||0):0)-1,re=(jt?Math.floor(+jt.y||0):0)-1,ae=Y.sceneWide&&Y.guard>0&&ke.wantsGuard(kt)?Y.guard|0:0;return ae!==d&&Sn(ae),$||($=ye(t,{width:r,height:o,attachments:[i,b]})),t.disable(t.BLEND),t.disable(t.DEPTH_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SCISSOR_TEST),t.disable(t.CULL_FACE),t.disable(t.DITHER),t.colorMask(!0,!0,!0,!0),C(kt)?tt(Y,ae>0?Y.sceneWide:Y.scene,Ot,Xt,re,!0):Fe(Y,ae>0?Y.sceneWide:Y.scene,Ot,W(kt),null,Xt,re,!0,!1,!0),t.activeTexture(t.TEXTURE0),{tex:$.tex[0],dir:$.tex[1]}},lowPool(){return vu>0},wantsGuard(Y){return(Y==="high"||Y==="med")&&R(Y).guard!==!1},setQuality(Y){Y!=="high"&&Y!=="med"&&Y!=="low"||(ot=Y,Y==="low"?(Et(),K=Tt):C(Y)?(z(),v=Tt):(W(Y).lastUsed=Tt,J(),Kt=Tt),vn())},resetHistory:Qn,dispose(){for(let Y in M)t.deleteProgram(M[Y].program);for(let Y in k)N(Y);Mt(),O(),G(),w.dispose(),$&&($.dispose(),$=null),t.deleteTexture(E)},debug:{width:r,height:o,isFloat:s,stats:_e,skip:he,get quality(){return ot},get guard(){return d},get frame(){return bt},get tier(){return ot==="low"?null:C(ot)?z().pass.debug.tier:W(ot)},get half(){return U?U.pass:null},get low(){return B},out:w,get targets(){let Y=J();return{prep:Y.prep,vol2:Y.vol2,jfa:Y.jfa,field:Y.field,out:w}},freeIdle:Ve,expire(){for(let Y in k)k[Y].lastUsed=-1e9;K=-1e9,Kt=-1e9,v=-1e9,Ve()},jfaSteps:_u,useLegacy(Y){ct!==!!Y&&(ct=!!Y,Qn())},get legacy(){return ct},get moveHold(){return H},defineTier(Y,kt){kt?_[Y]={...cl[Y],...kt}:delete _[Y],delete T[Y],N(Y),Y==="med"&&O(),Qn()},taps(){if(C(ot))return U?U.pass.debug.taps():[];let Y=ot==="low"?null:k[ot];if(!Y||!s)return[];let kt=t.createFramebuffer(),Ot=[];t.bindFramebuffer(t.FRAMEBUFFER,kt);for(let jt of Y.casc){let Xt=jt.target.width,re=jt.target.height,ae=new Float32Array(Xt*re*4);t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,jt.target.tex[jt.c===0?1:0],0),t.readBuffer(t.COLOR_ATTACHMENT0),t.readPixels(0,0,Xt,re,t.RGBA,t.FLOAT,ae);let ue=0;for(let Ut=jt.c===0?2:3;Ut<ae.length;Ut+=4)ue+=ae[Ut];Ot.push(Math.round(ue))}return t.bindFramebuffer(t.FRAMEBUFFER,null),t.deleteFramebuffer(kt),Ot}}};return ke}var tn,cl,aa,_u,N1,D1,P1,C1,U1,vu,B1,j1,As,Au,Zr,fa,fl=Ye(()=>{Vn();bu();tn={u_scene:0,u_albedo:1,u_prev:2,u_surf:3,u_vol:4,u_seeds:5,u_field:6,u_upper:7,u_link:8,u_c0:9,u_c0dir:10,u_fieldL:11,u_upperDir:12,u_emit:13,u_skyMap:14},cl={high:{s0:1,L0:1,n:5,wide:!1,fix:"bilinear",overlap:1.5,per:[1,1,2,4,4],ph:[0,0,1,0,2],perMove:[1,1,1,2,2],phMove:[0,0,0,0,1],moveAt:3,maxSteps:[5,10,16,20,28],minStep:[1,1,1.25,1.5,1.75]},med:{half:!0,guard:!1,sub:{s0:1,L0:1,n:5,wide:!1,fix:"bilinear",overlap:1.5,per:[1,1,2,4,4],ph:[0,0,1,0,2],perMove:[1,1,1,2,2],phMove:[0,0,0,0,1],moveAt:2,maxSteps:[5,10,16,20,28],minStep:[1,1,1.25,1.5,1.75]}}},aa=32,_u=[1,32,16,8,4,2,1],N1=[1,16,8,4,2,1],D1=[1,8,4,2,1],P1=12,C1=.25,U1=3,vu=1,B1=0,j1=6,As=300,Au=Object.freeze({}),Zr=new Float32Array(4),fa=(t,e)=>(t%e+e)%e});function Tu(t,e,n,a={}){let r=a.pad??1,o=n.width-2*r,s=n.height-2*r,i=!!e.floatTargets,l=Math.min(e.maxTextureSize,8192),c=null,f=null,u=null,h=null,d=new Int32Array(4),m=new Float32Array(2),g=new Float32Array(4),y={tex:null,x:0,y:0,w:0,h:0,rev:0},M=!1;function S(){c||(c=Ee(t,je,X1,"sky.add"),c.use(),t.uniform1i(c.loc.u_tex,0),t.uniform1i(c.loc.u_dir,1),f=Ee(t,je,q1,"sky.resolve"),f.use(),t.uniform1i(f.loc.u_acc,0))}return{ok:i,get map(){return y.tex?y:null},get building(){return M},get bytes(){return(u?u.width*u.height*4:0)+(h?h.width*h.height*8:0)},begin(x,p,b,w,E,P){if(!i||!(b>0&&w>0)||b>l||w>l)return!1;S();let F=!!u&&u.width===b&&u.height===w&&y.x===x&&y.y===p;if(!(!!E&&F&&!!y.tex))u&&(u.width!==b||u.height!==w)&&(u.dispose(),u=null),u||(u=ye(t,{width:b,height:w,attachments:[{}]})),P&&F||(y.tex=null),y.x=x,y.y=p,y.w=b,y.h=w,d[0]=0,d[1]=0,d[2]=b,d[3]=w;else{let B=E,$=Math.max(0,Math.floor(B[0])),q=Math.max(0,Math.floor(B[1]));d[0]=$,d[1]=q,d[2]=Math.max(0,Math.min(b,Math.ceil(B[0]+B[2]))-$),d[3]=Math.max(0,Math.min(w,Math.ceil(B[1]+B[3]))-q)}return h&&(h.width!==b||h.height!==w)&&(h.dispose(),h=null),h||(h=ye(t,{width:b,height:w,attachments:[{internalFormat:t.RGBA16F,format:t.RGBA,type:t.HALF_FLOAT}]})),h.bind(),t.disable(t.BLEND),t.enable(t.SCISSOR_TEST),t.scissor(d[0],d[1],d[2],d[3]),t.clearBufferfv(t.COLOR,0,g),t.disable(t.SCISSOR_TEST),M=!0,!0},add(x,p,b,w,E,P){if(!M||!h||!c)return;let F=b-y.x,X=w-y.y,B=Math.max(d[0],F),$=Math.max(d[1],X),q=Math.min(d[0]+d[2],F+o),Z=Math.min(d[1]+d[3],X+s);q<=B||Z<=$||(h.bind(),t.enable(t.SCISSOR_TEST),t.scissor(B,$,q-B,Z-$),t.enable(t.BLEND),t.blendFunc(t.ONE,t.ONE),c.use(),t.activeTexture(t.TEXTURE1),t.bindTexture(t.TEXTURE_2D,p),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,x),t.uniform2i(c.loc.u_org,F,X),m[0]=o,m[1]=s,t.uniform2fv(c.loc.u_view,m),m[0]=1/Math.max(1,E),m[1]=1/Math.max(1,P),t.uniform2fv(c.loc.u_ramp,m),t.uniform1i(c.loc.u_pad,r),Ie(t),t.disable(t.BLEND),t.disable(t.SCISSOR_TEST))},finish(){if(!M||!h||!u||!f){M=!1;return}u.bind(),t.disable(t.BLEND),t.enable(t.SCISSOR_TEST),t.scissor(d[0],d[1],d[2],d[3]),f.use(),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,h.tex[0]),Ie(t),t.disable(t.SCISSOR_TEST),h.dispose(),h=null,M=!1,y.tex=u.tex[0],y.rev=y.rev+1|0},cancel(){h&&(h.dispose(),h=null),M=!1},release(){h&&(h.dispose(),h=null),u&&(u.dispose(),u=null),y.tex=null,y.w=0,y.h=0,M=!1},dispose(){h&&h.dispose(),u&&u.dispose(),h=null,u=null,y.tex=null,M=!1,c&&t.deleteProgram(c.program),f&&t.deleteProgram(f.program),c=null,f=null}}}var ku,X1,q1,Su=Ye(()=>{Vn();ku=`#version 300 es
precision highp float;
precision highp int;
precision highp sampler2D;
`,X1=`${ku}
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
`,q1=`${ku}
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
`});function ul(t,e,n){let a=n.width,r=n.height,o=$e(n.viewWidth||n.width-2,n.viewHeight||n.height-2),s=Math.ceil(a/2),i=Math.ceil(r/2),l=s+1,c=i+1,f=Oa(t,e),u={filter:t.LINEAR},h=ye(t,{width:l,height:c,attachments:[u]}),d=ye(t,{width:l,height:c,attachments:[{...f,...u}]}),m=ye(t,{width:l,height:c,attachments:[{...f,...u}]});for(let et of[d,m])t.bindTexture(t.TEXTURE_2D,et.tex[0]),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR_MIPMAP_LINEAR),t.generateMipmap(t.TEXTURE_2D);t.bindTexture(t.TEXTURE_2D,null);let g=ye(t,{width:s,height:i,attachments:[{...f,...u}]}),y=Ee(t,je,H1,"shafts.mask"),M={},S=et=>M[et]||(M[et]=[0,1,2].map(V=>Ee(t,je,W1(et,V),`shafts.march${V}.${et}`))),x="high",p=et=>Math.max(3,Math.min(12,Math.round(Math.cbrt(et))));S(p(ko.high));let b={u_gAux:{tex:null,unit:0},u_gAlbedo:{tex:null,unit:1},u_anchor:new Int32Array(2),u_z:new Float32Array(4),u_glow:new Float32Array(4),u_k:new Float32Array(4),u_midOcc:.15,u_glowB:new Float32Array(4),u_glowC:new Float32Array(2),u_glowD:new Float32Array(4),u_glowE:new Float32Array(2),u_glowPow:1},w={u_src:{tex:null,unit:0},u_srcTexel:new Float32Array([1/l,1/c]),u_anchor:new Float32Array(2),u_fragOff:new Float32Array(2),u_light:new Float32Array(3),u_march:new Float32Array(4),u_soft:0,u_color:new Float32Array(3),u_streak:new Float32Array(4),u_phase:new Float32Array(4),u_ref:new Float32Array(4),u_camera:new Float32Array(2),u_breathe:new Float32Array(2)},E=new Float32Array(13),P=null,F=null,X=null,B=null,$=null,q=null,Z=[];return{render(et){let V=et.env||{},J=V.shafts||{},G=J.streak||{};t.disable(t.BLEND),t.disable(t.DEPTH_TEST),t.disable(t.SCISSOR_TEST),t.disable(t.CULL_FACE),t.disable(t.STENCIL_TEST),t.colorMask(!0,!0,!0,!0);let k=be(J.intensity,.75);if(J.enabled===!1||J.enabled===void 0&&!V.shafts||k<=0||!et.gAux)return E[0]=0,et.shaftBeam=E,g.bind(),t.clearColor(0,0,0,0),t.clear(t.COLOR_BUFFER_BIT),t.bindFramebuffer(t.FRAMEBUFFER,null),g.tex[0];let _=et.camera,T=_?Math.floor(_.x):0,R=_?Math.floor(_.y):0,W=J.anchor==="screen",D=W?0:T+1&1,N=W?0:R+1&1,U=+et.time||0,v=be(J.fps,12),z=v>0?Math.floor(U*v)/v:U,O=be(J.zNear,.5),C=Math.max(be(J.zFar,.95),O+.01),tt=Math.min(1,Math.max(0,be(J.occlusion,.4))),mt=tt*tt*Ts,gt=Math.min(Ts,1/Math.max(1,be(J.sourceDepth,20*o))),St=J.source||V.sky&&V.sky.glow||null,Et=V.well&&typeof V.well.x=="number"?V.well:null,Mt=Et?be(Et.parallax,.25):0,ot=et.cameraF?+et.cameraF.x||0:T,bt=Et?Math.floor(ot*Mt):0,nt=et.cameraF?+et.cameraF.y||0:R,ut=Et&&typeof Et.y=="number"?Et.y-Math.floor(nt*Mt)+1:0;b.u_gAux.tex=et.gAux,b.u_gAlbedo.tex=et.gAlbedo||et.gAux,b.u_anchor[0]=D,b.u_anchor[1]=N,b.u_z[0]=O,b.u_z[1]=C,b.u_z[2]=be(J.zFrame,.2),b.u_z[3]=Math.max(0,be(J.farGain,.9));let wt=St?be(St.radius,.6):.6;b.u_glow[0]=Et?Et.x-bt+1:(St?be(St.x,.5):.5)*a,b.u_glow[1]=ut+(St?be(St.y,0):0)*r,b.u_glow[2]=1/Math.max(1,wt*r),b.u_glow[3]=St||Et?Math.min(1,Math.max(0,be(J.glowWeight,1))):0,b.u_glowB[0]=1/Math.max(1,(St?be(St.radiusY,wt):wt)*r),b.u_glowPow=Math.min(4,Math.max(.5,St?be(St.power,1):1));let _t=J.sources&&J.sources.length?J.sources[0]:null;if(_t&&b.u_glow[3]>0){let it=be(_t.radius,.3);b.u_glowB[1]=Math.max(0,be(_t.weight,.5)),b.u_glowB[2]=typeof _t.worldX=="number"?_t.worldX-Math.floor(ot*(Mt||.25))+1:be(_t.x,.5)*a,b.u_glowB[3]=typeof _t.worldY=="number"?_t.worldY-Math.floor(nt*(Mt||.25))+1:be(_t.y,0)*r,b.u_glowC[0]=1/Math.max(1,it*r),b.u_glowC[1]=1/Math.max(1,be(_t.radiusY,it)*r)}else b.u_glowB[1]=0;let Nt=J.sources&&J.sources.length>1?J.sources[1]:null;if(Nt&&b.u_glow[3]>0){let it=be(Nt.radius,.3);b.u_glowD[0]=Math.max(0,be(Nt.weight,.5)),b.u_glowD[1]=typeof Nt.worldX=="number"?Nt.worldX-Math.floor(ot*(Mt||.25))+1:be(Nt.x,.5)*a,b.u_glowD[2]=typeof Nt.worldY=="number"?Nt.worldY-Math.floor(nt*(Mt||.25))+1:be(Nt.y,0)*r,b.u_glowE[0]=1/Math.max(1,it*r),b.u_glowE[1]=1/Math.max(1,be(Nt.radiusY,it)*r)}else b.u_glowD[0]=0;b.u_k[0]=mt,b.u_k[1]=gt,b.u_k[2]=et.gAlbedo?Math.max(0,be(J.skyLum,0)):0,b.u_k[3]=1/Ts,b.u_midOcc=Math.max(0,be(J.midOcclusion,.15)),h.bind(),y.use(),y.set(b),Ie(t);let Dt=p(be(J.samples,ko[et.quality]||ko[x]||ko.high)),Vt=S(Dt),ct=Math.max(8,be(J.density,1.5)*r)/(Dt*Dt*Dt),Tt=Math.log(Math.min(1,Math.max(.5,be(J.decay,.985))))*32/r,pt=J.mode?J.mode==="radial":!!J.origin;if(pt){let it=J.origin||Q1;w.u_light[0]=be(it[0],.5)*a,w.u_light[1]=be(it[1],-.35)*r,w.u_light[2]=1}else{let it=J.dir||V.sun&&V.sun.dir||J1,K=+it[0]||0,Kt=+it[1]||0,te=Math.hypot(K,Kt);te<1e-6?(K=0,Kt=1):(K/=te,Kt/=te),w.u_light[0]=-K,w.u_light[1]=-Kt,w.u_light[2]=0}w.u_anchor[0]=D,w.u_anchor[1]=N;let ft=J.color||tm,vt=k*G1;w.u_color[0]=be(ft[0],1)*vt,w.u_color[1]=be(ft[1],1)*vt,w.u_color[2]=be(ft[2],1)*vt;let At=Math.max(3,G.count>0?a/G.count:be(G.scale,36*o));w.u_streak[0]=1/At,w.u_streak[1]=Math.min(1,Math.max(0,be(G.contrast,.26))),w.u_streak[2]=Math.max(0,be(J.noise,0)),w.u_streak[3]=Math.max(0,be(J.motes,0));let It=tr(V,be(G.speed,0))*z/At+(Et?0:T*be(G.parallax,.1)/At),Pt=be(G.sway,0)>0?be(G.sway,0)*Math.sin(6.2831853*U/Math.max(1,vo(V,be(G.swayPeriod,24))))/At:0;w.u_phase[0]=It+Pt+3.7,w.u_phase[1]=-It*1.7+Pt*2.37+31.7,w.u_phase[2]=It*.45+Pt*.41+7.3,w.u_phase[3]=tr(V,z*.06),w.u_ref[0]=pt?Math.max(60,Math.hypot(w.u_light[0]-a/2,w.u_light[1]-r/2)):1,w.u_ref[1]=Et?b.u_glow[0]:a/2,w.u_ref[2]=r/2,w.u_ref[3]=U,w.u_breathe[0]=Math.max(0,be(G.breathe,0)),w.u_breathe[1]=6.2831853*U/Math.max(.5,vo(V,be(G.breathePeriod,6.5))),E[0]=1,E[1]=w.u_streak[0],E[2]=w.u_phase[0],E[3]=w.u_phase[1],E[4]=w.u_phase[2],E[5]=w.u_light[0],E[6]=w.u_light[1],E[7]=w.u_ref[1],E[8]=w.u_ref[2],E[9]=w.u_light[2],E[10]=w.u_ref[0],E[11]=w.u_breathe[0],E[12]=w.u_breathe[1],et.shaftBeam=E,w.u_camera[0]=T,w.u_camera[1]=R;let Q=Math.max(0,be(J.softness,.4));w.u_soft=Q;let Lt=ct;for(let it=0;it<3;it++){let K=it===0?d:it===1?m:g;w.u_src.tex=it===0?h.tex[0]:it===1?d.tex[0]:m.tex[0],w.u_fragOff[0]=it===2?0:-D,w.u_fragOff[1]=it===2?0:-N,w.u_march[0]=Lt,w.u_march[1]=Math.exp(Tt*Lt),w.u_march[2]=1-Math.exp(-gt*ct),w.u_march[3]=Ts,K.bind(),Vt[it].use(),Vt[it].set(w),Ie(t),it<2&&Q>0&&(t.bindTexture(t.TEXTURE_2D,K.tex[0]),t.generateMipmap(t.TEXTURE_2D)),Lt*=Dt}return t.activeTexture(t.TEXTURE1),t.bindTexture(t.TEXTURE_2D,null),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,null),t.bindFramebuffer(t.FRAMEBUFFER,null),g.tex[0]},outWidth:s,outHeight:i,canFreeze:!!e.floatTargets,freezeBegin(et){let V=1,J=0,G=[];for(let k of et)G.push(J),V=Math.max(V,k.w),J+=k.h+Z1;return J=Math.max(1,J),(!P||P.width!==V||P.height!==J)&&(P&&P.dispose(),P=ye(t,{width:V,height:J,attachments:[{...f,...u}]})),(!F||F.width!==V||F.height!==J)&&(F&&F.dispose(),F=ye(t,{width:V,height:J,attachments:[{...f},{...f}]})),(!X||X.width!==V||X.height!==J)&&(X&&X.dispose(),X=ye(t,{width:V,height:J,attachments:[{...f}]})),$||($=Ee(t,je,V1,"shafts.freezeAdd"),B=Ee(t,je,Y1,"shafts.freezeMax"),q=Ee(t,je,K1,"shafts.freezeEnd")),Z=et.map((k,_)=>({y:G[_],w:k.w,h:k.h})),t.disable(t.SCISSOR_TEST),t.disable(t.BLEND),t.clearColor(0,0,0,0),F.bind(),t.clear(t.COLOR_BUFFER_BIT),X.bind(),t.clear(t.COLOR_BUFFER_BIT),t.bindFramebuffer(t.FRAMEBUFFER,null),G},freezeAdd(et,V,J){let G=Z[et];!F||!$||!G||(F.bind(),t.enable(t.SCISSOR_TEST),t.scissor(0,G.y,G.w,G.h),t.enable(t.BLEND),t.blendFunc(t.ONE,t.ONE),t.useProgram($.program),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,g.tex[0]),t.uniform1i($.loc.u_src,0),t.uniform2i($.loc.u_off,V,G.y+J),Ie(t),X&&B&&(X.bind(),t.scissor(0,G.y,G.w,G.h),t.blendEquation(t.MAX),t.useProgram(B.program),t.uniform1i(B.loc.u_src,0),t.uniform2i(B.loc.u_off,V,G.y+J),Ie(t),t.blendEquation(t.FUNC_ADD)),t.disable(t.BLEND),t.disable(t.SCISSOR_TEST),t.bindTexture(t.TEXTURE_2D,null),t.bindFramebuffer(t.FRAMEBUFFER,null))},freezeEnd(et,V=.15,J=.6){if(!(!F||!P||!q||!X)){P.bind(),t.disable(t.BLEND),t.disable(t.SCISSOR_TEST),t.clearColor(0,0,0,0),t.clear(t.COLOR_BUFFER_BIT),t.useProgram(q.program),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,F.tex[0]),t.activeTexture(t.TEXTURE1),t.bindTexture(t.TEXTURE_2D,F.tex[1]),t.activeTexture(t.TEXTURE2),t.bindTexture(t.TEXTURE_2D,X.tex[0]),t.uniform1i(q.loc.u_sum,0),t.uniform1i(q.loc.u_cnt,1),t.uniform1i(q.loc.u_max,2),t.uniform2f(q.loc.u_range,V,Math.max(J,V+.001)),t.enable(t.SCISSOR_TEST);for(let G=0;G<Z.length;G++){let k=Z[G];t.scissor(0,k.y,k.w,k.h),t.uniform1f(q.loc.u_peak,et?Math.min(1,Math.max(0,+et[G]||0)):0),Ie(t)}t.disable(t.SCISSOR_TEST),t.activeTexture(t.TEXTURE2),t.bindTexture(t.TEXTURE_2D,null),t.activeTexture(t.TEXTURE1),t.bindTexture(t.TEXTURE_2D,null),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,null),t.bindFramebuffer(t.FRAMEBUFFER,null)}},freezeRelease(){F&&(F.dispose(),F=null),X&&(X.dispose(),X=null),Z=[]},get frozenTexture(){return P?P.tex[0]:null},get frozenWidth(){return P?P.width:0},get frozenHeight(){return P?P.height:0},setQuality(et){x=et in ko?et:"high",S(p(ko[x]))},get maskTexture(){return h.tex[0]},dispose(){h.dispose(),d.dispose(),m.dispose(),g.dispose(),P&&(P.dispose(),P=null),F&&(F.dispose(),F=null),X&&(X.dispose(),X=null),B&&t.deleteProgram(B.program),$&&t.deleteProgram($.program),q&&t.deleteProgram(q.program),t.deleteProgram(y.program);for(let et in M)for(let V of M[et])t.deleteProgram(V.program)}}}var ko,Ts,G1,$1,H1,W1,V1,Y1,K1,Z1,Q1,J1,tm,be,hl=Ye(()=>{Vn();Ir();ne();ko={high:512,med:216,low:125},Ts=1,G1=.4,$1=`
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
}`,H1=`#version 300 es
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
}`,W1=(t,e)=>`#version 300 es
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
${$1}`:""}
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
}`;V1=`#version 300 es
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
}`,Y1=`#version 300 es
precision highp float; precision highp int; precision highp sampler2D;
uniform sampler2D u_src;
uniform ivec2 u_off;
out vec4 o_color;
void main() {
  ivec2 t = ivec2(gl_FragCoord.xy) - u_off;
  ivec2 size = textureSize(u_src, 0);
  if (t.x < 0 || t.y < 0 || t.x >= size.x || t.y >= size.y) discard;
  o_color = texelFetch(u_src, t, 0);
}`,K1=`#version 300 es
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
}`,Z1=2,Q1=[.5,-.35],J1=[.35,.94],tm=[1,1,1],be=(t,e)=>typeof t=="number"&&Number.isFinite(t)?t:e});function ml(t,e,n){let a=n.depth||hn,r=n.width,o=n.height,s=$e(n.viewWidth||n.width-2,n.viewHeight||n.height-2),i=Math.min(1,s),l=Math.ceil((r+8)/8)*8,c=Math.ceil((o+8)/8)*8,f=[{...Oa(t,e),filter:t.LINEAR}];if(e.floatTargets)try{let v=[{internalFormat:t.R11F_G11F_B10F,format:t.RGB,type:t.UNSIGNED_INT_10F_11F_11F_REV,filter:t.LINEAR}];ye(t,{width:4,height:4,attachments:v}).dispose(),f=v}catch{}let u=(v,z)=>ye(t,{width:v,height:z,attachments:f}),h=u(l/2,c/2),d=u(l/4,c/4),m=u(l/8,c/8),g=u(l/2,c/2),y=u(r,o),M=u(l/4,c/4),S=new Float32Array([2/l,2/c]),x=new Float32Array([4/l,4/c]),p=new Float32Array([8/l,8/c]),b=Ee(t,je,em,"bloom.extract"),w=Ee(t,je,nm,"bloom.down"),E=Ee(t,je,am,"bloom.downblur"),P=Ee(t,je,rm,"bloom.combine"),F=Ee(t,je,im,"bloom.resolve"),X=Ee(t,je,om,"bloom.glow"),B=new Float32Array([1/l,1/c,0,0]),$=new Float32Array(2),q={u_src:{tex:null,unit:0},u_srcTexel:null,u_spread:1,u_thr:new Float32Array(2),u_vsize:new Float32Array([l,c,0,0]),u_winN:0,u_win:new Float32Array(dl*4)},Z=Ee(t,je,sm,"bloom.quant"),et={internalFormat:t.R8,format:t.RED,type:t.UNSIGNED_BYTE,filter:t.NEAREST},V=null;try{V=[ye(t,{width:r,height:o,attachments:[f[0],et]}),ye(t,{width:r,height:o,attachments:[f[0],et]})]}catch{V=null}let J=0,G=NaN,k=NaN,_={u_src:{tex:y.tex[0],unit:0},u_prev:{tex:null,unit:1},u_shift:new Int32Array(2),u_q:new Float32Array(3),u_glow:{tex:M.tex[0],unit:2},u_glowP:B,u_glowAnchor:$,u_gAux:{tex:null,unit:3},u_dw:new Float32Array(4),u_gsd:0,u_clsAnchor:new Int32Array(Ne*2),u_clsZ:new Float32Array(Ne).fill(-10),u_clsWorld:0,u_clsSky:-1,u_clsCount:1},T=Math.round(a.behind*255)+.5,R={u_hdr:{tex:null,unit:0},u_gAux:{tex:null,unit:1},u_anchor:new Int32Array(2),u_p:new Float32Array(4),u_max:6},W={u_src:{tex:null,unit:0},u_srcTexel:S,u_spread:1,u_anchor:new Float32Array(2)},D={u_src:W.u_src,u_srcTexel:S,u_anchor:W.u_anchor,u_addGlow:0,u_glow:{tex:M.tex[0],unit:2},u_glowP:B,u_glowAnchor:$},N={u_l1:{tex:h.tex[0],unit:0},u_l2:{tex:d.tex[0],unit:1},u_l3:{tex:m.tex[0],unit:2},u_t1:S,u_t2:x,u_t3:p,u_w:new Float32Array(3)},U=()=>(y.bind(),t.clearColor(0,0,0,0),t.clear(t.COLOR_BUFFER_BIT),t.bindFramebuffer(t.FRAMEBUFFER,null),y.tex[0]);return{render(v,z){let O=v.env||{},C=O.bloom||{};t.disable(t.BLEND),t.disable(t.DEPTH_TEST),t.disable(t.SCISSOR_TEST),t.disable(t.CULL_FACE),t.disable(t.STENCIL_TEST),t.colorMask(!0,!0,!0,!0);let tt=Tn(C.intensity,1.6);if(C.enabled===!1||tt<=0||!z||!v.gAux)return U();let mt=v.camera,gt=mt?Math.floor(mt.x):0,St=mt?Math.floor(mt.y):0,Et=((gt-1)%8+8)%8,Mt=((St-1)%8+8)%8;R.u_hdr.tex=z,R.u_gAux.tex=v.gAux,R.u_anchor[0]=Et,R.u_anchor[1]=Mt,R.u_p[0]=Tn(C.threshold,.95),R.u_p[1]=1/Math.max(.001,Tn(C.knee,.5)),R.u_p[2]=Math.max(0,Tn(C.emissive,.8)),R.u_p[3]=Math.max(0,Tn(C.sky,.1)),R.u_max=Math.max(.1,Tn(C.max,6)),h.bind(),b.use(),b.set(R),Ie(t),t.activeTexture(t.TEXTURE1),t.bindTexture(t.TEXTURE_2D,null);let ot=Math.max(0,Tn(C.halo,.1));W.u_src.tex=h.tex[0],W.u_srcTexel=S,d.bind(),w.use(),w.set(W),Ie(t),W.u_src.tex=d.tex[0],W.u_srcTexel=x,W.u_spread=Math.min(40,Math.max(8*i,Tn(C.radius,10*s)))/22,m.bind(),E.use(),E.set(W),Ie(t);let bt=C.glow||cm,nt=Math.max(0,Tn(bt.gain,1.8))*tt;if(B[2]=nt,$[0]=Et,$[1]=Mt,nt>0){q.u_src.tex=d.tex[0],q.u_srcTexel=x,q.u_spread=Math.min(40,Math.max(6*i,Tn(bt.radius,8*s)))/11.2,q.u_thr[0]=Math.max(0,Tn(bt.threshold,.02)),q.u_thr[1]=1/Math.max(.001,Tn(bt.knee,.04)),q.u_vsize[2]=Et,q.u_vsize[3]=Mt;let _t=0,Nt=bt.points===!1?null:v.lights,Dt=Math.max(4,Tn(bt.window,10*s)),Vt=v.pointRampFrame===v.frame;if(Nt)for(let H=0;H<Nt.length&&_t<dl;H++){let ct=Nt[H];if(ct.kind!==1||ct.soft||!(ct.intensity>0)||ct.x<-48||ct.y<-48||ct.x>r+48||ct.y>o+48)continue;let Tt=_t*4,pt=Math.min(2.5,Math.max(.5,ct.radius/96));q.u_win[Tt]=ct.x,q.u_win[Tt+1]=ct.y,q.u_win[Tt+2]=Dt*pt,q.u_win[Tt+3]=Math.min(1,ct.intensity)*(Vt&&typeof ct.ramp=="number"?ct.ramp:1),_t++}q.u_winN=_t,Nt&&_t===0?B[2]=0:(M.bind(),X.use(),X.set(q),Ie(t))}let ut=Math.max(0,Tn(C.tight,1.4));N.u_w[0]=tt*ut*.6,N.u_w[1]=tt*ut*.9,N.u_w[2]=tt*ot*lm,g.bind(),P.use(),P.set(N),Ie(t),t.activeTexture(t.TEXTURE2),t.bindTexture(t.TEXTURE_2D,null),t.activeTexture(t.TEXTURE1),t.bindTexture(t.TEXTURE_2D,null);let wt=Math.max(0,Tn(C.quant,.05));if(W.u_src.tex=g.tex[0],W.u_srcTexel=S,W.u_anchor[0]=Et,W.u_anchor[1]=Mt,D.u_addGlow=wt>0&&V?0:1,y.bind(),F.use(),F.set(D),Ie(t),t.activeTexture(t.TEXTURE2),t.bindTexture(t.TEXTURE_2D,null),v.bloomQuantized=!1,wt>0&&V){let _t=V[J],Nt=V[1-J],Dt=gt-G,Vt=St-k,H=!(Math.abs(Dt)<=64&&Math.abs(Vt)<=64);_.u_prev.tex=Nt.tex[1],_.u_shift[0]=H?1e4:Dt,_.u_shift[1]=H?0:Vt,_.u_q[0]=wt,_.u_q[1]=Math.min(.45,Math.max(0,Tn(C.hyst,.2))),_.u_q[2]=Tn(C.half,0)>0?1:0;let ct=v.cls;return _.u_gAux.tex=v.gAux,_.u_dw[0]=ct?Math.min(1,Math.max(0,Tn(C.ditherFar,0))):0,_.u_dw[1]=ct?Math.min(1,Math.max(0,Tn(C.dither,0))):0,_.u_dw[2]=ct&&B[2]>0?Math.max(0,Tn(bt.step,0)):0,_.u_dw[3]=T,_.u_gsd=Math.min(1,Math.max(0,Tn(bt.stepDither,0))),ct&&(_.u_clsAnchor=ct.anchor,_.u_clsZ=ct.z,_.u_clsWorld=ct.world,_.u_clsSky=ct.sky,_.u_clsCount=ct.count),_t.bind(),Z.use(),Z.set(_),Ie(t),G=gt,k=St,J=1-J,v.bloomQuantized=!0,t.activeTexture(t.TEXTURE3),t.bindTexture(t.TEXTURE_2D,null),t.activeTexture(t.TEXTURE2),t.bindTexture(t.TEXTURE_2D,null),t.activeTexture(t.TEXTURE1),t.bindTexture(t.TEXTURE_2D,null),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,null),t.bindFramebuffer(t.FRAMEBUFFER,null),_t.tex[0]}return t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,null),t.bindFramebuffer(t.FRAMEBUFFER,null),y.tex[0]},resetHistory(){G=NaN,k=NaN},dispose(){for(let v of[h,d,m,M,g,y])v.dispose();if(V)for(let v of V)v.dispose();for(let v of[b,w,E,P,F,Z,X])t.deleteProgram(v.program)}}}var Qr,em,nm,am,rm,dl,om,Eu,im,sm,lm,cm,Tn,pl=Ye(()=>{Vn();Da();Yr();on();ne();Qr=`#version 300 es
precision highp float; precision highp int; precision highp sampler2D;
`,em=Qr+`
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
}`,nm=Qr+`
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
}`,am=Qr+`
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
}`,rm=Qr+`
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
}`,dl=6,om=Qr+`#define GLOW_LIGHTS ${dl}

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
}`,Eu=`
uniform sampler2D u_glow;    // wide glow, quarter res (world-anchored like the pyramid)
uniform vec4 u_glowP;        // xy = 1 / virtual full-res size, z = gain (0 = off)
uniform vec2 u_glowAnchor;
vec3 glowAt() {
  if (u_glowP.z <= 0.0) return vec3(0.0);
  vec2 uv = (gl_FragCoord.xy + u_glowAnchor) * u_glowP.xy, h = u_glowP.xy * 2.0;
  return 0.25 * u_glowP.z * (textureLod(u_glow, uv + vec2(-h.x, -h.y), 0.0).rgb + textureLod(u_glow, uv + vec2(h.x, -h.y), 0.0).rgb
                           + textureLod(u_glow, uv + vec2(-h.x, h.y), 0.0).rgb + textureLod(u_glow, uv + vec2(h.x, h.y), 0.0).rgb);
}`,im=Qr+`
uniform sampler2D u_src;
uniform vec2 u_srcTexel;
uniform vec2 u_anchor;
uniform float u_addGlow;     // 1: no quantise pass follows \u2014 the smooth glow is added here
${Eu}
out vec4 o_color;
void main() {
  vec3 c = textureLod(u_src, (gl_FragCoord.xy + u_anchor) * 0.5 * u_srcTexel, 0.0).rgb;
  if (u_addGlow > 0.5) c += glowAt();
  o_color = vec4(c, 1.0);
}`,sm=Qr+`
${zr}
${ur}
uniform sampler2D u_src;     // smooth glow, BUF size
uniform sampler2D u_prev;    // r = level chosen last frame (0, 1, 2 \u2192 0, 85, 170 / 255)
uniform sampler2D u_gAux;    // r = z byte: which layer the pixel belongs to
uniform ivec2 u_clsAnchor[MAX_CLS];   // per scroll class: dither anchor (the grade pass's)
uniform ivec2 u_shift;       // previous buffer px = this px + shift (camera travel); x > 9000: no history
uniform vec3 u_q;            // x quantum (linear), y hysteresis (share of a level), z = 1: a half level below the first
uniform vec4 u_dw;           // dither width of a level edge (share of a level): x behind the play plane, y on it;
                             // z = step of the smooth glow behind the play plane (linear; 0 = smooth); w = z byte above which a pixel is behind
uniform float u_gsd;         // dither between two steps of the point lights' glow (0 = flat steps, 1 = a full ordered gradient)
${Eu}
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
}`,lm=3.5;cm=Object.freeze({}),Tn=(t,e)=>typeof t=="number"&&Number.isFinite(t)?t:e});var qu={};Cd(qu,{AMBIENT_CEILING:()=>Pu,BLOOM_LAND:()=>Bu,BLOOM_LAND_GAIN:()=>ju,DEBUG_VIEW_NAMES:()=>Nu,DEFAULT_HEIGHT:()=>Iu,DEFAULT_WIDTH:()=>Lu,GI_GUARD_DEFAULT:()=>Ou,LIGHT_ENV_FIELDS:()=>Hf,LIGHT_PASS_SLOTS:()=>Du,PAD:()=>Nr,RIM_PLANE:()=>Ss,RIM_SOLID:()=>Cu,captureToDataURL:()=>Xu,createRenderer:()=>xm,createResolvedEnv:()=>Uu,getLightPass:()=>hm,registerLightPass:()=>um,resolveEnv:()=>Es});function um(t,e){if(!(t in zs))throw new Error(`registerLightPass: unknown slot "${t}" (${Du.join(", ")})`);zs[t]=e}function Uu(){let t=e=>new Float32Array(e);return{camF:new Float64Array(2),camI:new Int32Array(2),time:t(1),skyTop:t(3),skyBottom:t(3),skyGlowColor:t(3),skyGlow:t(3),ambNear:t(3),ambFar:t(3),sunColor:t(3),sun:t(4),gi:t(4),light:t(4),fogNear:t(3),fogFar:t(3),fog:t(4),fog2:t(4),shaft:t(3),gain:t(2),lightGain:.35,grade:t(8),tint:t(3),opts:t(4),palette:null,paletteB:null,dark:0,darkFar:0,darkNow:0,darkT:0,darkEnv:null,farAmbNear:t(3),farAmbFar:t(3),farSun:t(3),frame:t(4),shaftCol:t(4),shaftQ:t(4),far:t(4),far2:t(4),misc:t(4),matK:t(4),warm:t(4),pt:t(4),ptT:t(3),ptV:t(3),ptOpt:t(4),ptN:t(2),ptTint:t(3),ptColor:t(4),ptNear:t(3),ptQ:t(4),spark:t(4),pool:t(4),ptDith:t(4),ptBreath:t(2),glowL:t(2),ptW:t(4),poolQ:t(4),ptArrive:-1,actor:t(4),toe:t(4),area:t(4*Lr),areaCount:0,areaCol:t(4*Lr),areaK:t(4*Lr),areaLv:t(3),rim:t(4),rimCol:t(4),rimK:t(4),rimP:t(4),playExt:Int32Array.of(-Dr,-Dr,Dr,Dr),fogL:t(12),fogLK:t(12),post:t(4),land:t(4),cls:null,skyGlowPar:0,skyGlowParY:0,giFar:t(4),frz:t(4),frzBand:t(4*Ne),frzOverlay:!1,frzBeam:t(13),frzTex:null,ctx:null,darkMap:{on:!1,cols:0,rows:0,data:null,x:0,y:0,tile:8,mean:1,version:0},darkU:t(4),giSkyL:t(3),ambNear0:t(3),ambFar0:t(3),sunColor0:t(3),skyLv:t(4),skyRamp:t(12),toe2:t(4),ambL:t(12)}}function Es(t,e,n,a,r){let o=$e(a,r),s=t.sky||ge,i=s.glow||ge;On(e.skyTop,s.top,.03,.03,.03),On(e.skyBottom,s.bottom,.05,.05,.05),On(e.skyGlowColor,i.color,0,0,0),e.skyGlow[0]=st(i.x,.5),e.skyGlow[1]=st(i.y,.1),e.skyGlow[2]=st(i.radius,.6);let l=t.ambient||ge;On(e.ambNear,l.near,.3,.3,.3),On(e.ambFar,l.far,.4,.4,.4);let c=t.sun||ge,f=c.enabled===!1?0:st(c.intensity,t.sun?1:.6);On(e.sunColor,c.color,1,1,1),e.sunColor[0]*=f,e.sunColor[1]*=f,e.sunColor[2]*=f;let u=.35,h=.94;c.dir&&c.dir.length>=2&&(u=+c.dir[0]||0,h=+c.dir[1]||0);let d=Math.sqrt(u*u+h*h);d<1e-6?(u=0,h=1):(u/=d,h/=d),e.sun[0]=-u,e.sun[1]=-h,e.sun[2]=st(c.wrap,.6),e.sun[3]=Math.min(1,Math.max(0,st(c.face,1)));let m=t.gi||ge;e.gi[0]=st(m.intensity,1),e.gi[1]=st(m.depthFalloff,2),e.gi[2]=st(m.normal,.7),e.gi[3]=st(m.dirSign,1),e.gain[0]=st(m.emissiveGain,1),e.gain[1]=st(m.bgGain,.3)*e.gain[0],e.lightGain=st(m.lightGain,.35);let g=t.grade||ge;e.light[0]=st(t.fgLight,.1),e.light[1]=st(t.emissiveGain,.5),e.light[2]=st(g.bands,0),e.light[3]=st(s.gain,1);let y=t.fog||ge;On(e.fogNear,y.near,.21,.21,.21),On(e.fogFar,y.far,.52,.52,.52),e.fog[0]=t.fog?st(y.density,.825):0,e.fog[1]=st(y.start,.46),e.fog[2]=st(y.heightFalloff,0),e.fog[3]=st(y.mist,0),e.fog2[0]=st(y.baseY,NaN),e.fog2[1]=1/Math.max(1,st(y.heightRange,r)),e.fog2[2]=1/Math.max(4,st(y.mistScale,90*o)),e.fog2[3]=tr(t,st(y.mistSpeed,6*o));let M=t.shafts||ge;e.shaft[0]=st(M.zNear,.5),e.shaft[1]=Math.max(st(M.zFar,.95),e.shaft[0]+.01),e.shaft[2]=M.enabled===!1||M.enabled===void 0&&!t.shafts?0:st(M.gain,1),e.frzOverlay=M.overlay==="far";let S=t.bloom||ge;e.grade[0]=st(g.exposure,1),e.grade[1]=st(g.contrast,1),e.grade[2]=st(g.saturation,1),e.grade[3]=Math.min(1,Math.max(0,st(g.dither,.03)));let x=t.dof;if(x&&typeof x=="object"&&x.enabled!==!1){let nt=Math.max(.005,st(x.range,(hn.playMax-hn.playMin)*.5+.02));e.grade[4]=st(x.focus,(hn.playMin+hn.playMax)*.5),e.grade[5]=nt,e.grade[6]=Math.min(1,Math.max(0,st(x.strength,.6))),e.grade[7]=1/nt}else e.grade[4]=0,e.grade[5]=0,e.grade[6]=0,e.grade[7]=0;On(e.tint,g.tint,1,1,1),e.palette=t.palette??null,e.paletteB=t.paletteB??null,e.opts[0]=Math.min(1,Math.max(0,st(g.shoulder,.6))),e.opts[1]=e.paletteB!==null?Math.min(1,Math.max(0,st(t.paletteMix,0))):0,e.opts[2]=0,e.opts[3]=S.enabled===!1?0:st(S.gain,1),n&&(e.ctx=n,n.cls=e.cls);let p=t.well;if(e.skyGlowPar=0,e.skyGlowParY=0,p&&typeof p.x=="number"){let nt=st(p.parallax,.25);e.cls&&e.cls.far>=0?(e.skyGlow[0]=p.x/a,e.skyGlowPar=nt,typeof p.y=="number"&&(e.skyGlow[1]+=p.y/r,e.skyGlowParY=nt)):(e.skyGlow[0]=(p.x-Math.floor(e.camF[0]*nt))/a,typeof p.y=="number"&&(e.skyGlow[1]=(p.y-Math.floor(e.camF[1]*nt))/r))}let b=e.darkMap,w=!!(b&&b.on&&b.data),E=Math.min(1,Math.max(0,st(t.dark,0)*Math.max(0,st(t.darkGain,1)))),P=w?E*b.mean:E,F=1-P;e.dark=E;let X=E;if(typeof t.darkFar=="number"){let nt=Math.min(1,Math.max(0,t.darkFar*Math.max(0,st(t.darkFarGain,1)))),ut=e.time[0],wt=ut-e.darkT;e.darkEnv!==t||!(wt>=0)||wt>1?e.darkNow=nt:wt>0&&(e.darkNow+=(nt-e.darkNow)*(1-Math.exp(-wt*Math.max(0,st(t.darkFarRate,3.5)))),Math.abs(nt-e.darkNow)<.002&&(e.darkNow=nt)),e.darkT=ut,e.darkEnv=t,X=Math.round(e.darkNow*500)/500}e.darkFar=X;let B=1-X,$=Math.min(1,Math.max(0,st(t.darkAmbient,.6))),q=1-$*P;n&&(n.skyScale=F),e.darkU[0]=E,e.darkU[1]=$,e.darkU[2]=F,e.darkU[3]=w?1:0,On(e.giSkyL,m.sky,0,0,0),e.giSkyL[0]*=F,e.giSkyL[1]*=F,e.giSkyL[2]*=F;for(let nt=0;nt<3;nt++)e.ambNear0[nt]=e.ambNear[nt],e.ambFar0[nt]=e.ambFar[nt],e.sunColor0[nt]=e.sunColor[nt],e.farAmbNear[nt]=e.ambNear[nt]*B,e.farAmbFar[nt]=e.ambFar[nt]*B,e.farSun[nt]=e.sunColor[nt]*B,e.ambNear[nt]*=q,e.ambFar[nt]*=q,e.sunColor[nt]*=F,e.fogNear[nt]*=B,e.fogFar[nt]*=B;e.shaft[2]*=B,e.light[3]*=B;let Z=Math.max(0,st(m.far,pm))*B*e.gi[0];On(e.giFar,m.sky,0,0,0),e.giFar[0]*=Z,e.giFar[1]*=Z,e.giFar[2]*=Z,e.giFar[3]=e.cls&&e.cls.far>=0?1:0;let et=t.frame&&(t.frame.length>=3?t.frame:t.frame.color);et&&et.length>=3?(On(e.frame,et,0,0,0),e.frame[3]=Math.min(.5,Math.max(.01,st(t.frame.length>=3?void 0:t.frame.z,e.frameZ0??hn.frameZ)))):e.frame[3]=0;let V=M.streak||ge,J=st(M.intensity,.75)*.4;On(e.shaftCol,M.color,1,1,1),e.shaftCol[0]*=J,e.shaftCol[1]*=J,e.shaftCol[2]*=J,e.shaftCol[3]=Math.min(1,Math.max(0,st(V.contrast,.26)));let G=c.farWellRange||ge;e.shaftQ[0]=Math.max(0,Math.round(st(M.levels,3))),e.shaftQ[1]=Math.max(.001,st(M.levelTop,.9)),e.shaftQ[2]=st(G[0],.05),e.shaftQ[3]=Math.max(st(G[1],.35),e.shaftQ[2]+.001);let k=!!(t.shafts&&typeof t.shafts=="object"&&t.shafts.enabled!==!1);e.far[0]=k?Math.min(1,Math.max(0,st(c.farWell,0))):0,!k&&st(c.farWell,0)>0&&!zu&&(zu=!0,console.warn("[renderer] env.sun.farWell needs env.shafts (the well is the shaft haze): ignored, the far layers take the key everywhere. Light far planes without visible haze: shafts.intensity 0; shade part of a band: sun.farShadow + castKeyShade / paintKeyShade.")),e.far[1]=Math.max(.05,st(t.litClamp,.7)),e.far[2]=Math.max(0,st(y.mistFps,10)),e.far[3]=Math.min(1,Math.max(0,st(y.form,0)));let _=c.farShadow;e.far2[0]=_==null||_===!1?0:1,e.far2[1]=Math.min(1,Math.max(0,typeof _=="number"?_:.15)),e.far2[2]=Math.min(1,Math.max(0,st((t.ambient||ge).form,0))),e.far2[3]=Math.min(1,Math.max(0,st(y.hue,0))),e.misc[0]=Math.max(0,st(M.sky,1)),e.misc[1]=Math.min(.5,Math.max(0,st((t.lights||ge).penumbra,0))),e.misc[2]=Math.min(1,Math.max(0,st(c.farShadowAir,1))),e.misc[3]=Math.min(1,Math.max(0,st(y.keepShade,0)));let T=t.occlusion||ge,R=t.bloom||ge;e.matK[1]=Math.min(1,Math.max(0,st(T.fill,.6))),e.matK[2]=Math.min(1,Math.max(0,st(T.key,.3))),e.matK[3]=R.enabled!==!1?Math.max(.05,st(R.threshold,.95))*.98:0;let W=t.warmCap;if(W&&typeof W=="object"){let nt=W.ratio||ge;e.warm[0]=Math.max(.05,st(W.clamp,.45)),e.warm[1]=Math.min(1,Math.max(.1,st(W.knee,.6))),e.warm[2]=st(nt[0],1.15),e.warm[3]=st(nt[1],1.6)}else e.warm[0]=1,e.warm[1]=1,e.warm[2]=0,e.warm[3]=0;let D=t.lights||ge,N=D.steps||ge;e.pt[0]=D.enabled===!1?0:Math.max(0,st(D.k,3)),e.pt[1]=Math.max(.01,st(D.falloff,.55)),e.pt[2]=Math.max(.1,st(D.cutoff,2)),e.pt[3]=Math.min(16,Math.max(0,Math.round(st(D.budget,0))));for(let nt=0;nt<3;nt++){let ut=N[nt];e.ptT[nt]=ut?st(ut[0],Ru[nt]):Ru[nt],e.ptV[nt]=ut?st(ut[1],Fu[nt]):Fu[nt]}e.ptOpt[0]=Math.min(1,Math.max(0,st(D.shadowMin,0))),e.ptOpt[1]=Math.max(.5,st(D.soak,28*o)),e.ptOpt[2]=Math.max(.25,st(D.shadow,6*o)),e.ptOpt[3]=Math.max(0,st(D.free,3*o)),e.ptN[0]=st(D.normal,.3),e.ptN[1]=Math.max(1,st(D.stride,2)),On(e.ptTint,D.tint,1,1,1),D.color&&D.color.length>=3?(On(e.ptColor,D.color,1,1,1),e.ptColor[3]=1):e.ptColor[3]=0,On(e.ptNear,D.tintNear,1,1,1);let U=D.spark||ge;if(e.ptQ[0]=Math.round(st(D.levels,0)),e.ptQ[1]=Math.min(.95,Math.max(.05,st(D.fade,.4))),e.ptQ[2]=Math.min(1,Math.max(0,st(U.self,.2))),e.ptQ[3]=0,e.spark[0]=e.pt[0]>0&&U.enabled!==!1?Math.max(0,st(U.k,.5)):0,e.spark[1]=Math.max(.2,st(U.reach,1.5)),e.spark[2]=Math.min(1,Math.max(0,st(U.lit,.12))),e.spark[3]=0,t.actorLight&&t.actorLight.length>=3?(On(e.actor,t.actorLight,0,0,0),e.actor[3]=1):e.actor[3]=0,t.toe&&t.toe.length>=3){let nt=st(t.toe[3],0);On(e.toe,t.toe,0,0,0),e.toe[3]=nt>0?1+Math.max(1.5,nt):1}else e.toe[3]=0;let v=D.pool||ge,z=Math.min(1,Math.max(0,(E-.05)/.25));e.pool[0]=e.pt[0]>0&&v.enabled!==!1?Math.max(0,st(v.k,2.2))*(w?z>0?1:0:z*z*(3-2*z)):0,e.pool[1]=Math.max(.2,st(v.reach,1.8)),e.pool[2]=Math.max(0,st(v.min,.2)),e.pool[3]=v.own===!1?0:1,e.ptDith[0]=Math.min(1,Math.max(0,st(D.dither,.02))),e.ptDith[1]=Math.max(0,Math.round(st(U.levels,3))),e.ptDith[2]=Math.min(1,Math.max(0,st(U.dither,.1))),e.ptDith[3]=0;let O=D.glow||ge;e.glowL[0]=e.pt[0]>0?Math.max(0,st(O.k,1)):0,e.glowL[1]=Math.max(.1,st(O.reach,.6)),e.ptW[0]=Math.min(1,Math.max(0,st(D.wobble,.4))),e.ptW[1]=Math.min(1,Math.max(0,st(U.wobble,.35))),e.ptW[2]=Math.min(2,st(v.normal,.55)),e.ptW[3]=1/Math.max(2,st(D.wobbleScale,9*o)),e.poolQ[0]=Math.max(0,Math.round(st(v.levels,0))),e.poolQ[1]=Math.min(1,Math.max(0,st(v.dither,0))),e.poolQ[2]=Math.min(1,Math.max(0,st(v.wobble,e.ptW[0]))),e.poolQ[3]=0,e.ptArrive=st(D.arrive,-1),e.ptBreath[0]=Math.min(.1,Math.max(0,st(D.breath,.02))),e.ptBreath[1]=e.ptBreath[0]>0?6.2831853*Math.floor(e.time[0]*10)/(10*Math.max(.5,vo(t,st(D.breathPeriod,4.2)))):0;let C=i.ramp;if(e.skyLv[0]=e.cls&&e.cls.far>=0?Math.min(4,Math.max(0,Math.round(st(i.levels,s.glow?3:0)))):0,e.skyLv[1]=Math.min(1,Math.max(0,st(i.dither,.2))),e.skyLv[2]=Math.max(0,st(i.radiusY,0)),e.skyLv[3]=C&&C.length>=e.skyLv[0]&&e.skyLv[0]>0?1:0,e.skyLv[3]>0)for(let nt=0;nt<4&&nt<C.length;nt++){let ut=C[nt]||ge;e.skyRamp[nt*3]=st(ut[0],0),e.skyRamp[nt*3+1]=st(ut[1],0),e.skyRamp[nt*3+2]=st(ut[2],0)}let tt=t.toeAlbedo;e.toe2[0]=tt&&tt.length>=2?Math.min(.9,Math.max(0,st(tt[0],0))):0,e.toe2[1]=tt&&tt.length>=2?1/Math.max(1e-4,st(tt[1],.05)):0,e.toe2[2]=Math.max(0,st(y.emissiveCut,0)),e.toe2[3]=tt?Math.min(0,Math.max(-1,st(tt[2],-1))):-1;for(let nt=0;nt<3;nt++){let ut=nt===0?l.bg1:nt===1?l.bg2:l.bg3,wt=nt*4;ut&&ut.length>=3?(e.ambL[wt]=st(ut[0],0)*B,e.ambL[wt+1]=st(ut[1],0)*B,e.ambL[wt+2]=st(ut[2],0)*B,e.ambL[wt+3]=1):e.ambL[wt+3]=0}let mt=t.areaGlow||ge,gt=mt.enabled===!1?null:t.areas,St=Math.max(0,st(mt.gain,1)),Et=0;if(gt&&gt.length&&St>0){let nt=mt.color&&mt.color.length>=3?mt.color:dm,ut=st(mt.spread,1),wt=Math.min(1,Math.max(0,st(mt.wobble,.25)));for(let Nt=0;Nt<gt.length&&Et<Lr;Nt++){let Dt=gt[Nt];if(!Dt||typeof Dt.x!="number"||typeof Dt.y!="number")continue;let Vt=typeof Dt.level=="number"?Math.round(Math.min(1,Math.max(0,Dt.level))*8)/8:1;if(!(Vt>0))continue;let H=Et*4,ct=(Dt.shape??mt.shape)==="pool";e.area[H]=Dt.x,e.area[H+1]=Dt.y,ct?(e.area[H+2]=Math.max(4,st(Dt.w,80*o)*.5*ut),e.area[H+3]=Math.max(4,st(Dt.h,st(Dt.w,80*o))*.5)):(e.area[H+2]=Math.max(4,st(Dt.w,40*o)*.5*ut),e.area[H+3]=Math.max(8,st(Dt.h,st(mt.height,110*o))));let Tt=Dt.color&&Dt.color.length>=3?Dt.color:nt,pt=St*B*Math.max(0,st(Dt.gain,1))*Vt;e.areaCol[H]=Tt[0],e.areaCol[H+1]=Tt[1],e.areaCol[H+2]=Tt[2],e.areaCol[H]*=pt,e.areaCol[H+1]*=pt,e.areaCol[H+2]*=pt,e.areaCol[H+3]=Math.min(1,Math.max(0,st(Dt.onMaterial,st(mt.onMaterial,0)))),e.areaK[H]=ct?1:0,e.areaK[H+1]=Math.min(1,Math.max(0,st(Dt.falloff,st(mt.falloff,1)))),e.areaK[H+2]=ct?wt:0,e.areaK[H+3]=o===1?0:1/(9*o),Et++}let _t=mt.levels||ge;e.areaLv[0]=st(_t[0],1),e.areaLv[1]=st(_t[1],.55),e.areaLv[2]=st(_t[2],.25)}e.areaCount=Et;let Mt=t.rim,ot=Mt&&typeof Mt=="object"&&Mt.enabled!==!1?Math.max(0,st(Mt.gain,1)):0;if(ot>0||Mt&&(st(Mt.emissive,0)>0||st(Mt.glow,0)>0)&&Mt.enabled!==!1){let nt=u,ut=h;Mt.dir&&Mt.dir.length>=2&&(+Mt.dir[0]||+Mt.dir[1])&&(nt=+Mt.dir[0]||0,ut=+Mt.dir[1]||0);let wt=Math.max(Math.abs(nt),Math.abs(ut),1e-6);e.rim[0]=0-Math.round(nt/wt),e.rim[1]=0-Math.round(ut/wt),e.rim[2]=Math.min(4,Math.max(1,Math.round(st(Mt.width,1)))),e.rim[3]=Mt.fg===!1?0:Mt.fg==="all"?2:1;let _t=Mt.plane===!0;if(_t){let Vt=Math.hypot(nt,ut)||1,H=Math.min(4,Math.max(1,st(Mt.width,Ss.width))),ct=Math.round(H*Math.abs(nt)/Vt),Tt=Math.round(H*Math.abs(ut)/Vt);e.rimP[0]=nt>0?0-ct:ct,e.rimP[1]=ut>0?0-Tt:Tt,e.rimP[2]=Math.min(24,Math.max(1,Math.round(st(Mt.minThick,Ss.minThick*o)))),e.rimP[3]=0,e.rim[3]=Mt.fg===!0?1:Mt.fg==="all"?2:0}else e.rimP[0]=0,e.rimP[1]=0,e.rimP[2]=0,e.rimP[3]=0;let Nt=Mt.color&&Mt.color.length>=3?Mt.color:c.color&&c.color.length>=3?c.color:mm;e.rimCol[0]=Nt[0]*ot*B,e.rimCol[1]=Nt[1]*ot*B,e.rimCol[2]=Nt[2]*ot*B,e.rimCol[3]=1,e.rimK[0]=Math.max(0,st(Mt.emissive,0)),e.rimK[1]=Math.max(0,st(Mt.glow,0));let Dt=_t||Mt.line===!0||Mt.line!==!1&&(Mt.solid!==void 0||Mt.bloom!==void 0);e.rimK[2]=Dt?1+Math.min(1,Math.max(0,st(Mt.solid,_t?Ss.solid:Cu))):0,e.rimK[3]=Dt&&Mt.bloom!==!0&&S.enabled!==!1?Math.max(.05,st(S.threshold,.95))*.98:0}else e.rimCol[0]=0,e.rimCol[1]=0,e.rimCol[2]=0,e.rimCol[3]=0,e.rimK[0]=0,e.rimK[1]=0,e.rimK[2]=0,e.rimK[3]=0,e.rimP[2]=0;let bt=y.layers||ge;for(let nt=0;nt<3;nt++){let ut=nt===0?bt.bg1:nt===1?bt.bg2:bt.bg3,wt=nt*4,_t=ut&&ut.color;_t&&_t.length>=3?(e.fogL[wt]=st(_t[0],0)*B,e.fogL[wt+1]=st(_t[1],0)*B,e.fogL[wt+2]=st(_t[2],0)*B,e.fogL[wt+3]=1):e.fogL[wt+3]=0,ut&&typeof ut.amount=="number"?(e.fogLK[wt]=2,e.fogLK[wt+1]=Math.min(1,Math.max(0,ut.amount))):ut&&typeof ut.density=="number"?(e.fogLK[wt]=1,e.fogLK[wt+1]=Math.max(0,ut.density)):(e.fogLK[wt]=0,e.fogLK[wt+1]=0)}e.post[0]=Math.max(0,st(S.quant,.05)),e.post[1]=Math.min(1,Math.max(0,st(g.ditherFar,0))),e.land[0]=Math.min(1,Math.max(0,st(S.land,Bu))),e.land[1]=Math.max(0,st(S.landGain,ju)),e.land[2]=Math.max(0,st(S.landMax,1.5))}function xm(t,e={}){let n=Math.max(16,Math.round(e.width??Lu)),a=Math.max(16,Math.round(e.height??Iu)),r=n+2*Nr,o=a+2*Nr,s=e.depth,i=s?typeof s.glsl=="string"&&s.Z?s:Yo(s):hn,l=Object.freeze({width:r,height:o,depth:i,viewWidth:n,viewHeight:a,pad:Nr}),c=I=>Number.isInteger(I)?I.toFixed(1):String(I),f=`${i.glsl}#define VIEW_W ${c(n)}
#define VIEW_H ${c(a)}
#define VIEW_HALF vec2(${c(n/2)}, ${c(a/2)})
`,u=e.letterbox??[.027,.031,.039],h=new Float32Array([u[0],u[1],u[2],1]),d=e.autoResize!==!1,m=e.subpixel!==!1,g=!!e.debugGL,y=e.nopasses,M=y===!0||y==="1"||y==="true"||y==="all",S=new Set(Array.isArray(y)?y.map(String):typeof y=="string"&&!M?y.split(",").map(I=>I.trim()):[]),x=I=>!(M||S.has(I)),p,b,w=new ys;w.defaultZ=i.Z.ACTOR;let E=new di,P=new mi(n,a),F,X,B,$,q,Z,et,V,J=null,G=e.passes||{},k=I=>({name:I,factory:G[I]===!1||G[I]===null?null:G[I]||zs[I],pass:null,failed:!1,white:fm[I]}),_={sun:k("sun"),gi:k("gi"),shafts:k("shafts"),bloom:k("bloom")},T=Uu();T.frameZ0=i.frameZ;let R=ge,W=[],D=e.quality??"high",N=new Float64Array(4),U=0,v=1,z=2,O=3,C=!1,tt=!1,mt=!1,gt=e.profile!==!1,St=performance.now(),Et=e.scale??0,Mt=0,ot=0,bt=new Float32Array(2),nt=Math.max(0,Math.min(128,(e.guard??Ou)|0)),ut=null,wt=new Set,_t,Nt=[],Dt=[],Vt=Math.round((i.playMax+.02)*255),H=new Set,ct={layer:null,zb:0};function Tt(I,j){let rt=256,dt=-1;for(let zt=0;zt<Dt.length;zt++){let Ft=Dt[zt],le=Math.floor(I-Ft.x),qt=Math.floor(j-Ft.y);if(le<0||qt<0||le>=Ft.width||qt>=Ft.height)continue;let xt=(qt*Ft.width+le)*4,pe=Ft.aux[xt];pe===0||pe>Vt||pe>=rt||(rt=pe,dt=Ft.albedo[xt+3],ct.layer=Ft,ct.zb=pe)}return dt}let pt=0;function ft(){let I=0,j=0,rt=-1;if(Dt.length===0){Gt.lightsInSolid=0;return}for(let dt=0;dt<ue;dt++){let zt=Xt[dt];!(zt.intensity>0)||!(zt.radius>0)||Tt(zt.x,zt.y)<128||(I++,rt<0&&(rt=dt),j=Math.imul(j^dt+1,16777619),j=Math.imul(j^Math.round(zt.x),16777619),j=Math.imul(j^Math.round(zt.y),16777619))}Gt.lightsInSolid=I,I>0&&j!==pt&&H.size<64&&vt(rt),pt=j}function vt(I){let j=[],rt=0;for(let dt=I;dt<ue;dt++){let zt=Xt[dt];if(!(zt.intensity>0)||!(zt.radius>0))continue;let Ft=Tt(zt.x,zt.y);if(Ft<128)continue;let le=zt.name||`${zt.kind}@${Math.round(zt.x)},${Math.round(zt.y)}`;H.has(le)||(H.add(le),rt++,j.length<4&&j.push(`${zt.name?`"${zt.name}"`:`#${dt}`} (${["plain","point","spark","glow"][zt.kind]||"plain"} at ${Math.round(zt.x)},${Math.round(zt.y)}: layer "${ct.layer.name}", occ ${Ft}, z ${(ct.zb/255).toFixed(2)})`))}rt!==0&&console.warn(`[renderer] ${rt} light(s) sit INSIDE a play-plane occluder: ${j.join(", ")}${rt>j.length?`, +${rt-j.length} more`:""}. Blocked in every direction, such a light shows a hard star-shaped core and leaves the wall round it dark. Back walls, panels and fixtures behind the actors take occ 0 \u2014 brush({ z: Z.WALL, occ: 0 }) before painting them (a parallax-1 layer starts at occ 255) \u2014 or move the light out of the solid (stats.lightsInSolid counts them).`)}let At=!1;function It(){if(At||!R.palette)return;let I=R.lights,j=R.grade;if(!(I&&I.dither>Ja.lights||j&&j.dither>Ja.grade))return;At=!0;let rt=Q0(R);rt&&console.warn(`[renderer] ${rt}`)}let Pt=!1;function Q(){let I=R.ambient?R.ambient.ceiling:void 0,j=typeof I=="number"&&I>0?I:Pu,rt=0;for(let Ft=0;Ft<ue;Ft++){let le=Xt[Ft];if(!(le.intensity>0)||!(le.radius>0))continue;let qt=yi(le.color)*le.intensity;qt>rt&&(rt=qt)}let dt=yi(T.ambNear),zt=yi(T.sunColor)+rt;if(!(zt>1e-4)||!(dt>j*zt*1.02)){Gt.ambientCeiling=0;return}Gt.ambientCeiling=Math.round(dt/zt*100)/100,!(Pt||!I)&&(Pt=!0,console.warn(`[renderer] ambient ceiling: env.ambient.near (luma ${dt.toFixed(3)}) is ${Math.round(100*dt/zt)} % of the key (sun + the strongest light, luma ${zt.toFixed(3)}); past ${Math.round(j*100)} % the lit and the shaded side sit under one stop apart and the scene reads flat. Lower ambient.near (0.05\u20130.3 of the key) or raise the key; shade keeps its form through ambient.form and the toe, not through more fill (stats.ambientCeiling).`))}let Lt=1,it=1,K=new Float64Array(4),Kt=new Uint32Array(K.buffer),te=-1,Qt=-1,Zt=!1,Ht=!1,oe=new Uint8Array(4),fe=e.shaftMarch===!0,se=!0,ve=null,xe=-1,We=!1,_e=8,he=!1,qe=null,vn=e.skyMap!==!1,Ve=-1,Sn="",Qn=NaN,De=0,Pe=0,Mn=!1,Fe=!1,Ct=new Int32Array(10),ke=new Int32Array(5),Y=0,kt=new Int32Array(4),Ot=Pa,jt=lf({tier:()=>D,apply:(I,j)=>qr(I,j)}),Xt=[],re=[],ae=[],ue=0,Ut={gAlbedo:null,gAux:null,gMat:null,matOn:!1,matTab:null,sun:null,gi:null,giDir:null,shafts:null,giRange:0},Ce=null,ee=-1;function fn(I){if(Ce===I&&ee===is()||(Ce=I,ee=is(),!$c()))return;let j=I&&I.grade||ge,rt=[];st(j.saturation,1)!==1&&rt.push(`grade.saturation ${j.saturation} shifts it (set 1, or paint the tone you want after the desaturation)`),st(j.shoulder,.6)<.999&&st(j.exposure,1)>1.5&&rt.push(`grade.exposure ${j.exposure} pushes it into the shoulder`),b.floatTargets||rt.push("no float render targets: bloom may still land on it"),I&&I.palette&&st(j.dither,.03)>.2&&rt.push("a wide grade.dither does not touch it, but a tone that is not a palette entry snaps to the nearest one"),rt.length&&console.warn(`[renderer] an unlit material's fixed tone is not exact under this env: ${rt.join("; ")}.`)}let Le,Wt,Rt={gl:null,caps:null,width:r,height:o,viewWidth:n,viewHeight:a,pad:Nr,gAlbedo:null,gAux:null,scene:null,env:ge,time:0,dt:0,frame:0,camera:{x:0,y:0},cameraF:{x:0,y:0},quality:D,timer:null,lights:ae,sunTex:null,giTex:null,shaftsTex:null,fieldStatic:!1,sceneStatic:!1,sceneEmpty:!1,giFull:!1,guard:0,sceneWide:null,gAlbedoWide:null,skyMap:null},Me={gbuffer:0,extract:0,sun:0,gi:0,shafts:0,composite:0,fx:0,bloom:0,lut:0,ui:0,present:0,total:0},Gt={frame:0,drawCalls:0,instances:0,batchInstances:0,fxInstances:0,uiInstances:0,lights:0,submitMs:Me,passMs:Me,gpuMs:null,giSkipped:"none",calibration:null,glErrors:0,contextLost:!1,scale:1,lutBuildMs:0,lightFreezes:0,lightFreezeCams:0,lightFreezeMs:0,restoreMs:[0,0],skyMap:{bakes:0,partial:0,views:0,done:0,ready:!1,tier:"",bytes:0},autoTier:"",gpuBytes:0,passesOff:[],points:0,pointCandidates:0,lightBudget:null,lightsInSolid:0,ambientCeiling:0,key:{sun:0,shadows:0,cast:0,cookie:0,drift:0,shafts:0,rim:0,farShadow:0,cloud:0,cookieFar:0}};function nn(){let I=Gt.key,j=R.sun||ge,rt=j.cookie||ge,dt=j.cast||ge,zt=R.shafts,Ft=j.enabled!==!1&&yi(T.sunColor)>1e-4;I.sun=Ft?Math.round(yi(T.sunColor)*1e3)/1e3:0,I.shadows=Ft&&st(j.shadowLength,90)>0?Math.min(1,Math.max(0,st(j.shadowStrength,1))):0,I.cast=Ft&&dt.enabled!==!1&&st(dt.dist,160)>0?1:0,I.cookie=Ft?Math.min(1,Math.max(0,st(rt.contrast,0))):0,I.drift=I.cookie>0?Math.abs(tr(R,st(rt.speed,0))):0,I.cloud=I.cookie>0&&rt.kind==="cloud"?1:0,I.cookieFar=I.cookie>0?Math.min(1,Math.max(0,st(rt.far,0))):0,I.shafts=zt&&typeof zt=="object"&&zt.enabled!==!1?Math.max(0,st(zt.intensity,.75)):0,I.rim=T.rimCol[3]>.5?T.rimP[2]>.5?3:T.rimK[2]>.5?2:1:0,I.farShadow=T.far2[0]}let An=new Set,Dn=new Set;function Gn(I,j=!1){if(I.pass=null,I.failed=!1,!(!j&&!x(I.name)||!I.factory)){try{if(I.pass=I.factory(p,b,l),!I.pass||typeof I.pass.render!="function")throw new Error("factory did not return a pass");typeof I.pass.setQuality=="function"&&I.pass.setQuality(D)}catch(rt){I.pass=null,I.failed=!0,console.warn(`[renderer] ${I.name} pass could not be created \u2014 using a neutral texture.`,rt)}Yt()}}function dn(){Gt.passesOff.length=0;for(let I of["sun","gi","shafts","bloom"])(!_[I].pass||_[I].failed||wt.has(I))&&Gt.passesOff.push(I)}function wn(){let I=_.gi.pass;I&&!_.gi.failed&&typeof I.resetHistory=="function"&&I.resetHistory();let j=_.bloom.pass;j&&!_.bloom.failed&&typeof j.resetHistory=="function"&&j.resetHistory(),te=-1,Qt=-1}function sn(){p.bindFramebuffer(p.FRAMEBUFFER,null),p.readPixels(0,0,1,1,p.RGBA,p.UNSIGNED_BYTE,oe)}function Jn(I){pn._frame(),pn._frame(),sn();let j=performance.now();for(let dt=0;dt<I;dt++)pn._frame();sn();let rt=performance.now();return sn(),(rt-j-(performance.now()-rt))/I}function Pn(I){D=I,Rt.quality=I;for(let dt of["sun","gi","shafts","bloom"]){let zt=_[dt];if(zt.pass&&!zt.failed&&typeof zt.pass.setQuality=="function")try{zt.pass.setQuality(I)}catch(Ft){console.warn(`[renderer] ${dt}.setQuality failed`,Ft)}}let j=_.gi.pass;!(I!=="low"&&j&&!_.gi.failed&&(typeof j.wantsGuard!="function"||j.wantsGuard(I)))&&!tt&&F&&(F.freeWide(),ut&&(ut.dispose(),ut=null)),te=-1,Qt=-1,he=!1}function qr(I,j){if(Pn(I),Gt.autoTier=I,typeof pn.onAutoQuality=="function")try{pn.onAutoQuality(I,j)}catch(rt){console.warn("[renderer] onAutoQuality threw",rt)}}function kr(){!jt.on||Zt||jt.frame(performance.now())}function so(I){jt.on&&jt.hold(I,performance.now())}function $n(){jt.on&&jt.newScene(performance.now())}function oa(){if(We)return!0;if(Jt!==-1&&R===ve&&it===xe&&(Gt.frame&15)!==0)return!1;ve=R,xe=it;let I=Se();return I===Jt?!1:(Jt=I,!0)}function Oe(){let I=gt?performance.now():0,j=Fd(_e)===!0;if(We=j,!j){let rt=_.shafts.pass;if(rt&&!_.shafts.failed&&typeof rt.freezeRelease=="function")try{rt.freezeRelease()}catch{}}gt&&(Gt.lightFreezeMs=performance.now()-I),so(8),he=!1}let we=96,Ae=1,A=24,L=96;function at(){let I=null;for(let j=0;j<W.length;j++){let rt=W[j],dt=rt&&rt.parallax;rt&&(!dt||dt[0]===1&&dt[1]===1)&&(!I||rt.name==="play")&&(I=rt)}return I&&(I.width|0)>0&&(I.height|0)>0?I:null}function lt(){let I=R.gi||ge;return Math.round((st(I.skyBelow,1)*7.9+st(I.solidDepth,4)*.61+st(I.sceneScale,1)*2.11+nt*.0131)*1e3)|0}function ht(I,j,rt,dt){let zt=Ct[2],Ft=Ct[3],le=0,qt=0,xt=zt,pe=Ft;rt>0&&dt>0&&(le=Math.max(0,Math.floor(I)),qt=Math.max(0,Math.floor(j)),xt=Math.min(zt,Math.ceil(I+rt)),pe=Math.min(Ft,Math.ceil(j+dt))),ke[4]&&(le=Math.min(le,ke[0]),qt=Math.min(qt,ke[1]),xt=Math.max(xt,ke[2]),pe=Math.max(pe,ke[3])),ke[0]=le,ke[1]=qt,ke[2]=xt,ke[3]=pe,ke[4]=1,Y=Gt.frame}function yt(I,j=!1){let rt=_.gi.pass,dt=qe,zt=vn&&!!dt&&dt.ok&&!!rt&&!_.gi.failed&&!wt.has("gi")&&typeof rt.bakeSky=="function";if(!zt||D==="low"||F.pending>0){if(!zt&&dt&&(dt.map||dt.building))dt.cancel(),dt.release(),Ve=-1,Pe=0,De=0,Mn=!1;else if(dt&&dt.building&&D==="low"&&(dt.cancel(),Ve=-1,De=Pe,Mn=!1,Fe=!1,rt&&typeof rt.bakeSky=="function"))try{rt.bakeSky(null)}catch{}Rt.skyMap=null,Gt.skyMap.ready=!1;return}let Ft=dt,le=(R.gi||ge).sky;if(!Ft.building&&!(le&&(le[0]>0||le[1]>0||le[2]>0))){Rt.skyMap=null,Gt.skyMap.ready=!1;return}if(Ve!==it||Pe>0&&De>=Pe&&(Qn!==lt()||Ot.indexOf(D)>Ot.indexOf(Sn))){let qt=Ve!==it;Ve=it,ke[4]=0;let xt=at();if(Ft.cancel(),Pe=0,De=0,Mn=!1,Fe=!1,!xt||!Ft.begin(xt.x|0,xt.y|0,xt.width|0,xt.height|0,null,!qt))Ft.release();else{let pe=xt.width|0,ze=xt.height|0,xn=Math.max(0,pe-n),Te=Math.max(0,ze-a),gn=xn>0?Math.ceil(xn/(n-we))+1:1,me=Te>0?Math.ceil(Te/(a-we))+1:1;Ct[0]=xt.x|0,Ct[1]=xt.y|0,Ct[2]=pe,Ct[3]=ze,Ct[4]=gn,Ct[5]=me,Ct[6]=gn>1?Math.max(1,Math.round(n-xn/(gn-1))):1,Ct[7]=me>1?Math.max(1,Math.round(a-Te/(me-1))):1,Pe=gn*me,Mn=qt,Sn=D,Qn=lt(),Gt.skyMap.bakes++,Gt.skyMap.views=Pe,Gt.skyMap.tier=D}}else ke[4]&&Pe>0&&De>=Pe&&(I||Gt.frame-Y>=A)&&(ke[4]=0,Ft.begin(Ct[0],Ct[1],Ct[2],Ct[3],null,!0)&&(De=0,Fe=!1,Sn=D,Gt.skyMap.partial++));if(De<Pe&&Ft.building&&(I||!j)){let qt=Ct[4],xt=Ct[5],pe=Math.max(0,Ct[2]-n),ze=Math.max(0,Ct[3]-a),xn=typeof rt.wantsGuard!="function"||rt.wantsGuard(D)?nt:0,Te=T.camF[0],gn=T.camF[1],me=T.camI[0],Cn=T.camI[1],un=T.gain[0],rn=T.gain[1];T.gain[0]=0,T.gain[1]=0;let Rn=I?Pe:Ae,ma=!0;try{for(;De<Pe&&Rn>0;){let Xo=De%qt,A0=De/qt|0,pa=Ct[0]+(qt>1?Math.round(Xo*pe/(qt-1)):0),ar=Ct[1]+(xt>1?Math.round(A0*ze/(xt-1)):0);if(De++,Fe){let xa=pa-Ct[0],ya=ar-Ct[1];if(xa>=kt[0]+kt[2]||xa+n<=kt[0]||ya>=kt[1]+kt[3]||ya+a<=kt[1])continue}if(Rn--,T.camF[0]=pa,T.camF[1]=ar,T.camI[0]=pa,T.camI[1]=ar,F.render(T,null),xn>0){F.renderWide(T,null,xn);let xa=F.wideTarget;(!ut||ut.target.width!==r+2*xn)&&(ut&&ut.dispose(),ut=bs(p,b,{width:r+2*xn,height:o+2*xn})),ut.render(xa.tex[0],xa.tex[1],T,re,0,xn),X.copyFrom(ut.target,xn),Rt.sceneWide=ut.texture,Rt.gAlbedoWide=xa.tex[0],Rt.guard=xn}else X.render(F.albedo,F.aux,T,re,0),Rt.sceneWide=null,Rt.gAlbedoWide=null,Rt.guard=0;Rt.gAlbedo=F.albedo,Rt.gAux=F.aux,Rt.scene=X.texture,Rt.env=R,Rt.camera.x=pa,Rt.camera.y=ar,Rt.cameraF.x=pa,Rt.cameraF.y=ar,Rt.quality=D;let Wn=rt.bakeSky(Rt);if(!Wn){ma=!1;break}Ft.add(Wn.tex,Wn.dir,pa,ar,Ct[6],Ct[7]),Gt.skyMap.done=De}}catch(Xo){ma=!1,console.warn("[renderer] sky map bake failed \u2014 the GI pass traces the sky per frame.",Xo)}if(T.gain[0]=un,T.gain[1]=rn,T.camF[0]=Te,T.camF[1]=gn,T.camI[0]=me,T.camI[1]=Cn,Rt.camera.x=me,Rt.camera.y=Cn,Rt.cameraF.x=Te,Rt.cameraF.y=gn,Yt(),!ma)Ft.cancel(),Mn&&Ft.release(),De=Pe,Mn=!1,Fe=!1,vn=!1;else if(De>=Pe){Ft.finish(),Mn=!1,Fe=!1;try{rt.bakeSky(null)}catch{}}te=-1,Qt=-1,so(4),he=!1}Rt.skyMap=Ft.map,Gt.skyMap.ready=!!Rt.skyMap,Gt.skyMap.bytes=Ft.bytes}function $t(){let I=Nc(t);p=I.gl,b=I.caps,Rt.gl=p,Rt.caps=b,Bc(p,f),et=Je(p,{width:1,height:1,data:new Uint8Array([255,255,255,255])}),V=Je(p,{width:1,height:1,data:new Uint8Array([0,0,0,255])}),F=yf(p,b,l),X=bs(p,b,l),ut=null,qe=null;try{qe=Tu(p,b,l,{pad:Nr})}catch(rt){console.warn("[renderer] sky map unavailable \u2014 the GI pass traces the sky per frame.",rt)}Ve=-1,Pe=0,De=0,Mn=!1,Fe=!1,ke[4]=0,Rt.skyMap=null,B=kf(p,b,l),$=Gf(p,b,l),q=Zf(p,{width:n,height:a},l),Z=null,w.init(p),E.init(p,l),P.init(p),Gn(_.sun),Gn(_.gi),Gn(_.shafts),Gn(_.bloom),dn(),J=e.gpuTiming&&b.timerExt?jc(p,b):null,Gt.gpuMs=J?J.results:null;let j=typeof pn.onContextRestored=="function";F.setLayers(W,j?{..._t||ge,restore:!0}:_t),T.cls=F.classes,Jt=-1,it++,T.frz[2]=0,T.frzTex=null,Lt++,te=-1,Qt=-1,Ut.gAlbedo=F.albedo,Ut.gAux=F.aux,Ut.gMat=F.mat,Ut.sun=et,Ut.gi=V,Ut.giDir=null,Ut.shafts=V,Le=V,Wt=B.texture,mt=!1,Yt()}function Yt(){p.disable(p.BLEND),p.disable(p.DEPTH_TEST),p.disable(p.SCISSOR_TEST),p.disable(p.CULL_FACE),p.disable(p.STENCIL_TEST),p.depthMask(!1),p.colorMask(!0,!0,!0,!0),p.bindVertexArray(null),p.activeTexture(p.TEXTURE0)}let Jt=-1,Ze=96,an=1,mn=1,Tr=[.45,.95],Ue=new Float64Array(1),ia=new Uint32Array(Ue.buffer),Bt=(I,j)=>(Ue[0]=typeof j=="number"?j:j===!1?-1:j==null?-2:1,Math.imul(Math.imul(I^ia[0],16777619)^ia[1],16777619));function Se(){let I=R.shafts||ge,j=I.source||R.sky&&R.sky.glow||ge,rt=I.streak||ge,dt=R.well||ge,zt=I.sources&&I.sources[0]||ge,Ft=I.dir||R.sun&&R.sun.dir||ge,le=I.origin||ge,qt=I.color||ge,xt=2166136261^it;xt=Bt(xt,I.enabled),xt=Bt(xt,I.intensity),xt=Bt(xt,I.decay),xt=Bt(xt,I.density),xt=Bt(xt,I.zNear),xt=Bt(xt,I.zFar),xt=Bt(xt,I.zFrame),xt=Bt(xt,I.occlusion),xt=Bt(xt,I.midOcclusion),xt=Bt(xt,I.softness),xt=Bt(xt,I.sourceDepth),xt=Bt(xt,I.farGain),xt=Bt(xt,I.glowWeight),xt=Bt(xt,I.skyLum),xt=Bt(xt,I.noise),xt=Bt(xt,I.mode==="radial"?1:0),xt=Bt(xt,j.x),xt=Bt(xt,j.y),xt=Bt(xt,j.radius),xt=Bt(xt,j.radiusY),xt=Bt(xt,j.power),xt=Bt(xt,zt.worldX),xt=Bt(xt,zt.x),xt=Bt(xt,zt.y),xt=Bt(xt,zt.radius),xt=Bt(xt,zt.radiusY),xt=Bt(xt,zt.weight),xt=Bt(xt,dt.x),xt=Bt(xt,dt.y),xt=Bt(xt,dt.parallax),xt=Bt(xt,zt.worldY),xt=Bt(xt,Ft[0]),xt=Bt(xt,Ft[1]),xt=Bt(xt,le[0]),xt=Bt(xt,le[1]),xt=Bt(xt,qt[0]),xt=Bt(xt,qt[1]),xt=Bt(xt,qt[2]),xt=Bt(xt,rt.scale),xt=Bt(xt,rt.count),xt=Bt(xt,rt.contrast),xt=Bt(xt,I.peak),xt=Bt(xt,I.peakNear),xt=Bt(xt,(I.peakRange||ge)[0]),xt=Bt(xt,(I.peakRange||ge)[1]);let pe=I.sources&&I.sources[1]||ge;return xt=Bt(xt,pe.worldX),xt=Bt(xt,pe.worldY),xt=Bt(xt,pe.x),xt=Bt(xt,pe.y),xt=Bt(xt,pe.radius),xt=Bt(xt,pe.radiusY),xt=Bt(xt,pe.weight),xt>>>0}let Ge=null,Fa=!1,ta=-1,ln=-1,Be=-1,kn=0,Hn=-1,Aa=(I,j)=>{let rt=[];for(let dt=0;dt<I;dt+=j)rt.push(dt);return rt.push(I),rt},lo=(I,j)=>Math.round(I*j)>>1;function Fd(I){let j=F.classes,rt=_.shafts,dt=rt.pass,zt=kn>0&&Hn===it;if(kn>0&&kn--,Fa||(Be=it),Ge&&(Ge.epoch!==it||Ge.pass!==dt)&&(Ge=null,Jt=Se(),ve=R,xe=it),!dt||rt.failed||wt.has("shafts")||j.far<0||!dt.canFreeze||!(j.farPar[0]>0)||!(j.farPar[1]>0)){Ge=null,ta=it,T.frz[2]=0,T.frzTex=null,T.frzBand.fill(0);return}let Ft=Ge;if(!Ft){let Wn=j.farPar[0],xa=j.farPar[1],ya=dt.outWidth,Un=dt.outHeight,rr=Math.max(1,Math.round(2/Wn)),or=Math.max(1,Math.round(2/xa)),Ki=Math.floor(j.camRange[0]/rr),Zi=Math.floor(j.camRange[1]/or),_c=Ki>0&&Zi>0,Nd=Math.max(1,Math.ceil((Ki+1)/(_c?16:Ze))),Dd=Math.max(1,Math.ceil((Zi+1)/(_c?10:Ze))),vc=[];for(let fo=0;fo<j.count;fo++)(fo===j.world||j.kind[fo]===1&&j.z[fo]>i.bgStart-.02)&&vc.push(fo);Ft={epoch:it,pass:dt,ow:ya,oh:Un,bx:rr,by:or,lx:Aa(Ki,Nd),ly:Aa(Zi,Dd),ids:vc,camX1:Ki*rr,camY1:Zi*or,ys:[],at:0,slices:0,tier:D},ln!==it&&(T.frz[2]=0,T.frzTex=null,T.frzBand.fill(0))}let{ow:le,oh:qt,bx:xt,by:pe,lx:ze,ly:xn,ids:Te,camX1:gn,camY1:me}=Ft,Cn=ze.length*xn.length,rn=!(I>0)||Fa||Ht||Zt||!zt?Cn:Math.min(Cn,Ft.at+(I|0)),Rn=T.camF[0],ma=T.camF[1],Xo=T.camI[0],A0=T.camI[1],pa=!0,ar=!1;try{for(Ge||(Ft.ys=dt.freezeBegin(Te.map(Wn=>({w:le+lo(gn,j.px[Wn]),h:qt+lo(me,j.py[Wn])}))),Ge=Ft);Ft.at<rn&&pa;Ft.at++){let Wn=Ft.at%ze.length,xa=Ft.at/ze.length|0,ya=ze[Wn]*xt,Un=xn[xa]*pe;if(T.camF[0]=ya,T.camF[1]=Un,T.camI[0]=ya,T.camI[1]=Un,F.render(T,null),Rt.gAlbedo=F.albedo,Rt.gAux=F.aux,Rt.env=R,Rt.time=0,Rt.dt=0,Rt.camera.x=ya,Rt.camera.y=Un,Rt.cameraF.x=ya,Rt.cameraF.y=Un,Rt.quality=Ft.tier,!(dt.render(Rt)instanceof WebGLTexture)){pa=!1;break}for(let or=0;or<Te.length;or++)dt.freezeAdd(or,lo(ya,j.px[Te[or]]),lo(Un,j.py[Te[or]]));Ft.at===0&&Rt.shaftBeam&&T.frzBeam.set(Rt.shaftBeam)}if(Ft.slices++,pa&&Ft.at>=Cn){let Wn=R.shafts||ge,xa=[];for(let Un=0;Un<Te.length;Un++)xa.push(Te[Un]===j.far?st(Wn.peak,an):st(Wn.peakNear,mn));let ya=Wn.peakRange||ge;dt.freezeEnd(xa,st(ya[0],Tr[0]),st(ya[1],Tr[1])),T.frzBand.fill(0);for(let Un=0;Un<Te.length;Un++){let rr=Te[Un]*4;T.frzBand[rr]=Ft.ys[Un],T.frzBand[rr+1]=le+lo(gn,j.px[Te[Un]]),T.frzBand[rr+2]=qt+lo(me,j.py[Te[Un]]),T.frzBand[rr+3]=1}ar=!0}}catch(Wn){pa=!1,console.warn("[renderer] light freeze failed \u2014 the shafts pass runs per frame.",Wn)}if(T.camF[0]=Rn,T.camF[1]=ma,T.camI[0]=Xo,T.camI[1]=A0,Rt.quality=D,Yt(),pa&&!ar)return!0;if(Ge=null,ta=it,!pa||!dt.frozenTexture){T.frz[2]=0,T.frzTex=null,T.frzBand.fill(0);return}T.frzTex=dt.frozenTexture,T.frz[0]=1/dt.frozenWidth,T.frz[1]=1/dt.frozenHeight,T.frz[2]=1,ln=it,Gt.lightFreezes++,Gt.lightFreezeCams=Cn}let i0=-1,Sr=null,Gi=null,Gr=0,$i=0,Hi=0,Wi=0,hc=-1,s0=0,Vi=!1,l0="",dc=12,Po=64,ka=new Int32Array(dc*4),Ya=0,ea=new Int32Array(Po*4),co=new Int32Array(Po*4),Co=new Int32Array(Po*4),Er=new Float32Array(Po*4),c0=0;function mc(){Uo=c0;for(let I=0;I<Uo;I++){let j=I*4,rt=Math.floor(Er[j]-Hi),dt=Math.floor(Er[j+1]-Wi);ea[j]=rt,ea[j+1]=dt,ea[j+2]=Math.ceil(Er[j]+Er[j+2]-Hi)-rt,ea[j+3]=Math.ceil(Er[j+1]+Er[j+3]-Wi)-dt}}let Uo=0,f0=0;function Ld(I,j,rt,dt,zt){if(s0++,I!==l0||Ya<0)return;if(Ya>=dc){Ya=-1;return}let Ft=Ya*4;ka[Ft]=j|0,ka[Ft+1]=rt|0,ka[Ft+2]=dt|0,ka[Ft+3]=zt|0,Ya++}function pc(I,j,rt,dt,zt){let Ft=Sr,le=I.albedo,qt=I.aux,xt=Math.max(0,j),pe=Math.max(0,rt),ze=Math.min(Gr,j+dt),xn=Math.min($i,rt+zt);for(let Te=pe;Te<xn;Te++)for(let gn=xt,me=(Te*Gr+xt)*4,Cn=(Te*Gr+xt)*2;gn<ze;gn++,me+=4,Cn+=2)Ft[Cn]=qt[me],Ft[Cn+1]=le[me+3]}function xc(I){let j=Sr;for(let rt=0;rt<Uo;rt++){let dt=rt*4,zt=Math.max(0,ea[dt]),Ft=Math.max(0,ea[dt+1]),le=Math.min(Gr,ea[dt]+ea[dt+2]),qt=Math.min($i,ea[dt+1]+ea[dt+3]);for(let xt=Ft;xt<qt;xt++)for(let pe=zt,ze=(xt*Gr+zt)*2;pe<le;pe++,ze+=2)j[ze]=I,j[ze+1]=255}co.set(ea),f0=Uo}function Id(){let I=_.sun,j=I.pass;if(!j||I.failed||typeof j.setCasterMap!="function")return;let rt=at(),dt=rt&&rt.albedo&&rt.aux?rt:null,zt=dt?dt.width|0:0,Ft=dt?dt.height|0:0,le=Lt-hc,qt=s0,xt=Vi;if(hc=Lt,s0=0,Vi=!1,!dt||!(zt>0&&Ft>0)||dt.albedo.length<zt*Ft*4||dt.aux.length<zt*Ft*4){j.setCasterMap(null),Gi=null,Ya=0,l0="",f0=0;return}let pe=zt*Ft,ze=typeof j.objZByte=="number"?j.objZByte:108,xn=Gi===dt.albedo&&Gr===zt&&$i===Ft&&!!Sr&&Ya>=0&&le===qt&&typeof j.updateCasterMap=="function"&&j.hasCasterMap;try{if(xn){let Te=Sr;for(let me=0;me<Ya;me++)pc(dt,ka[me*4],ka[me*4+1],ka[me*4+2],ka[me*4+3]);let gn=xt?f0:0;for(let me=0;me<gn;me++)pc(dt,co[me*4],co[me*4+1],co[me*4+2],co[me*4+3]);Co.set(co),xt&&mc(),xc(ze);for(let me=0;me<Ya;me++)j.updateCasterMap(Te,zt,ka[me*4],ka[me*4+1],ka[me*4+2],ka[me*4+3]);for(let me=0;me<gn;me++)j.updateCasterMap(Te,zt,Co[me*4],Co[me*4+1],Co[me*4+2],Co[me*4+3]);if(xt)for(let me=0;me<Uo;me++)j.updateCasterMap(Te,zt,ea[me*4],ea[me*4+1],ea[me*4+2],ea[me*4+3])}else{(!Sr||Sr.length<pe*2)&&(Sr=new Uint8Array(pe*2)),Gr=zt,$i=Ft,Hi=dt.x||0,Wi=dt.y||0,Gi=dt.albedo,l0=dt.name||"";let Te=dt.albedo,gn=dt.aux,me=Sr;for(let Cn=0,un=0,rn=0;Cn<pe;Cn++,un+=4,rn+=2)me[rn]=gn[un],me[rn+1]=Te[un+3];mc(),xc(ze),j.setCasterMap(me,zt,Ft,Hi,Wi)}}catch(Te){console.warn("[renderer] world-space shadow mask failed \u2014 the sun pass marches the screen.",Te);try{j.setCasterMap(null)}catch{}Gi=null}Ya=0,Yt()}let u0=["gbuffer","extract","sun","gi","shafts","composite","fx","bloom","lut","ui","present"],h0=0,d0=1,m0=2,p0=3,x0=4,y0=5,M0=6,w0=7,g0=8,b0=9,_0=10,Ta=new Float64Array(u0.length),Bo=!1,v0=16;function La(I){J&&J.begin(u0[I]),Bo&&(N[z]=performance.now())}function Ia(I){if(Bo&&(Ta[I]=performance.now()-N[z]),J&&J.end(),g){let j=p.getError();j!==p.NO_ERROR&&j!==p.CONTEXT_LOST_WEBGL&&(Gt.glErrors++,An.has(I)||(An.add(I),console.error(`[renderer] GL error 0x${j.toString(16)} after pass "${u0[I]}"`)))}}function Yi(I,j){let rt=I.white?et:V;if(!I.pass||I.failed||wt.has(I.name))return rt;let dt=rt;try{let zt=j?I.pass.render(Rt,j):I.pass.render(Rt);if(!(zt instanceof WebGLTexture))throw new Error("render() did not return a WebGLTexture");dt=zt}catch(zt){I.failed=!0,dn(),console.warn(`[renderer] ${I.name} pass failed \u2014 disabled, using a neutral texture.`,zt)}return Yt(),dt}let jo=null;if(d&&typeof ResizeObserver<"u"){jo=new ResizeObserver(I=>{let j=I[I.length-1],rt=j.devicePixelContentBoxSize;if(rt&&rt[0])Mt=rt[0].inlineSize,ot=rt[0].blockSize;else{let dt=window.devicePixelRatio||1,zt=j.contentBoxSize&&j.contentBoxSize[0];Mt=Math.round((zt?zt.inlineSize:j.contentRect.width)*dt),ot=Math.round((zt?zt.blockSize:j.contentRect.height)*dt)}});try{jo.observe(t,{box:"device-pixel-content-box"})}catch{jo.observe(t)}}function Od(){if(!d)return;let I=Mt,j=ot;if(!(I>0&&j>0)){let rt=typeof window<"u"&&window.devicePixelRatio||1;I=Math.round((t.clientWidth||0)*rt),j=Math.round((t.clientHeight||0)*rt)}I>0&&j>0&&(t.width!==I||t.height!==j)&&(t.width=I,t.height=j)}let yc=I=>{I.preventDefault(),tt=!0,Gt.contextLost=!0,C=!1},Mc=()=>{try{let I=performance.now();$t(),tt=!1,Gt.contextLost=!1;let j=performance.now();typeof pn.onContextRestored=="function"&&pn.onContextRestored(),Gt.restoreMs[0]=j-I,Gt.restoreMs[1]=performance.now()-j}catch(I){console.error("[renderer] could not rebuild GL resources after context restore",I)}};t.addEventListener("webglcontextlost",yc),t.addEventListener("webglcontextrestored",Mc);function wc(I,j){let rt=F.classes;switch(I){case"final":return $.render(Wt,Le,Ut.gAux,T,rt,!0,j,Ut.gAlbedo);case"prelut":return $.render(Wt,Le,Ut.gAux,T,rt,!1,j,Ut.gAlbedo);case"albedo":case"depth":case"normal":case"emissive":case"occluder":return $.renderDebug(I,Ut.gAlbedo,Ut.gAux,Ut.gAlbedo,rt,1,j);case"scene":return $.renderDebug("scene",Ut.gAlbedo,Ut.gAux,X.texture,rt,1,j);case"sun":return $.renderDebug("sun",Ut.gAlbedo,Ut.gAux,Ut.sun,rt,1,j);case"shadow":return $.renderDebug("shadow",Ut.gAlbedo,Ut.gAux,Ut.sun,rt,1,j);case"material":case"occlusion":return $.renderDebug(I,Ut.gAlbedo,Ut.gAux,Ut.gMat,rt,1,j);case"gi":return $.renderDebug("gi",Ut.gAlbedo,Ut.gAux,Ut.gi,rt,2,j);case"shafts":return $.renderDebug("shafts",Ut.gAlbedo,Ut.gAux,Ut.shafts,rt,2,j);case"bloom":return $.renderDebug("linear",Ut.gAlbedo,Ut.gAux,Le,rt,1,j);case"hdr":return $.renderDebug("linear",Ut.gAlbedo,Ut.gAux,Wt,rt,1,j);case"fog":case"light":case"lightstops":case"haze":{let dt=B.render(Ut,T,I==="fog"?fi.fog:I==="haze"?fi.haze:fi.light,B.scratch);return I==="light"?$.renderDebug("lightHatch",Ut.gAlbedo,Ut.gAux,dt,rt,.5,j):I==="lightstops"?$.renderDebug("lightStops",Ut.gAlbedo,Ut.gAux,dt,rt,1,j):$.renderDebug("linear",Ut.gAlbedo,Ut.gAux,dt,rt,I==="haze"?2:1,j)}default:return Dn.has(I)||(Dn.add(I),console.warn(`[renderer] unknown debugView "${I}" \u2014 showing final`)),$.render(Wt,Le,Ut.gAux,T,rt,!0,j,Ut.gAlbedo)}}let gc=I=>I==="final"||I==="prelut"||!Nu.includes(I),bc=null,pn={canvas:t,get gl(){return p},get caps(){return b},width:n,height:a,bufWidth:r,bufHeight:o,depth:i,batch:w,fx:E,ui:P,debugView:"final",stats:Gt,ctx:Rt,camera:{x:0,y:0},time:0,get quality(){return D},get layout(){return q.layout},setEnvironment(I){R=I||ge},get environment(){return R},frameLights(){let I=["pool","point","spark","glow"],j=[];for(let rt=0;rt<ue;rt++){let dt=Xt[rt];j.push({name:dt.name,x:dt.x,y:dt.y,radius:dt.radius,kind:I[dt.kind]||"pool",intensity:dt.intensity,color:[dt.color[0],dt.color[1],dt.color[2]]})}return j},setLayers(I,j){W=I||[],_t=j,Dt.length=0,H.clear(),pt=0,Pt=!1;let rt=T.playExt;rt[0]=rt[1]=Dr,rt[2]=rt[3]=-Dr;for(let Ft of W){let le=Ft&&Ft.parallax,qt=Ft?Ft.width|0:0,xt=Ft?Ft.height|0:0;if(!Ft||le&&(le[0]!==1||le[1]!==1)||qt<=0||xt<=0)continue;let pe=Ft.x|0,ze=Ft.y|0;pe<rt[0]&&(rt[0]=pe),ze<rt[1]&&(rt[1]=ze),pe+qt-1>rt[2]&&(rt[2]=pe+qt-1),ze+xt-1>rt[3]&&(rt[3]=ze+xt-1)}rt[2]<rt[0]&&(rt[0]=rt[1]=-Dr,rt[2]=rt[3]=Dr);for(let Ft of W)!Ft||!Ft.aux||!Ft.albedo||!Ft.parallax||Ft.parallax[0]!==1||Ft.parallax[1]!==1||j&&j.keep&&j.keep.indexOf(Ft.name)<0||Dt.push(Ft);let dt=j&&j.keep?j.keep:null,zt=W.length!==Nt.length;for(let Ft=0;Ft<W.length&&!zt;Ft++){let le=W[Ft],qt=Nt[Ft];(!le||le!==qt&&le.albedo!==qt)&&(zt=!0)}Nt.length=0;for(let Ft=0;Ft<W.length;Ft++){let le=W[Ft];Nt.push(le?!dt||dt.indexOf(le.name)>=0?le.albedo:le:null)}tt||F.setLayers(W,j),Lt++,zt&&(it++,T.darkEnv=null),zt?(wn(),$n()):ht(0,0,0,0),he=!1},get layersPending(){return tt?0:F.pending},get layerStats(){return F.stats},updateLayerRect(I,j,rt,dt,zt){if(tt)return!1;Ld(I,j,rt,dt,zt);let Ft=at();return Ft&&Ft.name===I&&ht(j,rt,dt,zt),Lt++,F.updateLayerRect(I,j,rt,dt,zt)},setScreenShake(I,j){bt[0]=+I||0,bt[1]=+j||0},setZoom(I,j,rt){q.setZoom(I,j,rt)},get zoom(){return q.zoom},setDarkMap(I,j,rt,dt){let zt=T.darkMap;if(I|=0,j|=0,!rt||!(I>0&&j>0)||rt.length<I*j)return pn.clearDarkMap(),!1;let Ft=I*j,le=0;for(let qt=0;qt<Ft;qt++)le+=rt[qt];return zt.cols=I,zt.rows=j,zt.data=rt,zt.x=dt?st(dt.x,0):0,zt.y=dt?st(dt.y,0):0,zt.tile=dt?Math.max(1,st(dt.tile,8)):8,zt.mean=le/(255*Ft),zt.on=!0,zt.version++,he=!1,!0},clearDarkMap(){let I=T.darkMap;!I.on&&!I.data||(I.on=!1,I.data=null,I.mean=1,I.version++,he=!1)},get darkMap(){return T.darkMap.on?T.darkMap:null},setCasterRects(I,j){let rt=I?Math.max(0,Math.min(Po,Math.min(j===void 0?1/0:j|0,I.length/4|0))):0,dt=rt===c0;for(let zt=0;zt<rt*4&&dt;zt++)Er[zt]!==Math.fround(+I[zt])&&(dt=!1);if(dt)return rt;for(let zt=0;zt<rt*4;zt++)Er[zt]=+I[zt];return c0=rt,Vi=!0,he=!1,rt},onContextRestored:null,begin(I,j){T.camF[0]=+I.x||0,T.camF[1]=+I.y||0,T.camI[0]=Math.floor(T.camF[0]),T.camI[1]=Math.floor(T.camF[1]),N[v]=N[U],N[U]=j!==void 0?j:(performance.now()-St)/1e3,T.time[0]=N[U],pn.camera.x=T.camF[0],pn.camera.y=T.camF[1],pn.time=N[U],Rt.camera.x=T.camI[0],Rt.camera.y=T.camI[1],Rt.cameraF.x=T.camF[0],Rt.cameraF.y=T.camF[1],Rt.time=N[U],Rt.dt=N[U]-N[v],w.clear().resetStyle(),E.clear().resetStyle(),P.clear(),ue=0,C=!0},addLight(I){if(ue>=gs)return;let j=Xt[ue];j||(j=Xt[ue]={x:0,y:0,color:new Float32Array(3),intensity:1,radius:64,kind:0,soft:!1,aspect:1,gi:1,important:!1,name:""},re[ue]={x:0,y:0,color:j.color,intensity:1,radius:64,kind:0,soft:!1,aspect:1,gi:1,important:!1,name:""}),j.important=!!I.important,j.name=typeof I.name=="string"?I.name:"",j.x=I.x,j.y=I.y,j.intensity=st(I.intensity,1),j.radius=st(I.radius,64*$e(n,a)),j.soft=!!I.soft,j.aspect=Math.min(8,Math.max(.125,st(I.aspect,1))),j.gi=Math.min(4,Math.max(0,st(I.gi,1)));let rt=I.kind;j.kind=rt==="point"||rt===1?1:rt==="spark"||rt===2?2:rt==="glow"||rt===3?3:0,On(j.color,I.color,1,1,1),ue++},end(){if(!C||tt||p.isContextLost()){C=!1;return}C=!1,he=!1,pn._frame(),kr()},_frame(){Bo=gt&&(v0<=1||Gt.frame%v0===0),Bo&&(N[O]=performance.now());let I=T.camI[0],j=T.camI[1];Od(),Es(R,T,Rt,n,a),Yt();let rt=0,dt=!1;F.pending===0?(oa()&&(Oe(),dt=!0),i0!==Lt&&(dt=!0),(i0!==Lt||Vi)&&(i0=Lt,Id())):(T.frz[2]=0,Jt=-1),yt(Ht||Zt,dt),La(h0),rt+=F.render(T,w),Ia(h0);for(let un=0;un<ue;un++){let rn=Xt[un],Rn=re[un];Rn.x=rn.x-I+Nr,Rn.y=rn.y-j+Nr,Rn.intensity=rn.intensity,Rn.radius=rn.radius,Rn.kind=rn.kind,Rn.soft=rn.soft,Rn.aspect=rn.aspect,Rn.gi=rn.gi,Rn.important=rn.important,Rn.name=rn.name}for(ft(),Q(),It(),nn(),ae.length>ue&&(ae.length=ue);ae.length<ue;)ae.push(re[ae.length]);La(d0);let zt=!!_.gi.pass&&!_.gi.failed&&!wt.has("gi"),Ft=zt&&D!=="low"&&(typeof _.gi.pass.wantsGuard!="function"||_.gi.pass.wantsGuard(D))?nt:0,le=0;if(Ft>0){rt+=F.renderWide(T,w,Ft);let un=F.wideTarget;(!ut||ut.target.width!==r+2*Ft)&&(ut&&ut.dispose(),ut=bs(p,b,{width:r+2*Ft,height:o+2*Ft})),rt+=ut.render(un.tex[0],un.tex[1],T,re,ue,Ft),X.copyFrom(ut.target,Ft),le=ut.lightsDrawn,Rt.sceneWide=ut.texture,Rt.gAlbedoWide=un.tex[0],Rt.guard=Ft}else{let un=D==="low"&&zt&&typeof _.gi.pass.lowPool=="function"&&_.gi.pass.lowPool();rt+=X.render(Ut.gAlbedo,Ut.gAux,T,re,un?0:ue),le=un?ue:X.lightsDrawn,Rt.sceneWide=null,Rt.gAlbedoWide=null,Rt.guard=0}Ia(d0);let qt=2166136261,xt=2166136261;qt=Math.imul(qt^I,16777619),qt=Math.imul(qt^j,16777619),qt=Math.imul(qt^Lt,16777619),qt=Math.imul(qt^Ft,16777619),qt=Math.imul(qt^F.scrollHash(T.camF),16777619),qt=Math.imul(qt^w.hash(),16777619),K[0]=T.gain[0],K[1]=T.gain[1],K[2]=T.lightGain,K[3]=ue;for(let un=0;un<8;un++)qt=Math.imul(qt^Kt[un],16777619);for(let un=0;un<ue;un++){let rn=re[un];K[0]=rn.x,K[1]=rn.y,K[2]=rn.radius,K[3]=rn.intensity>0?1:0;for(let ma=0;ma<8;ma++)qt=Math.imul(qt^Kt[ma],16777619);let Rn=rn.intensity*(rn.gi??1)*(rn.soft?-1:1);K[0]=rn.color[0]*Rn,K[1]=rn.color[1]*Rn,K[2]=rn.color[2]*Rn;for(let ma=0;ma<6;ma++)xt=Math.imul(xt^Kt[ma],16777619)}qt&=1073741823,xt&=1073741823,Rt.fieldStatic=!Zt&&qt===te,Rt.sceneStatic=Rt.fieldStatic&&xt===Qt,te=qt,Qt=xt,Rt.sceneEmpty=!Zt&&le===0&&!w.hasEmissive&&!F.emissiveInView(T.camF,Ft),Rt.giFull=Ht,Rt.gAlbedo=Ut.gAlbedo,Rt.gAux=Ut.gAux,Rt.scene=X.texture,Rt.env=R,Rt.time=N[U],Rt.dt=N[U]-N[v],Rt.frame=Gt.frame,Rt.camera.x=I,Rt.camera.y=j,Rt.cameraF.x=T.camF[0],Rt.cameraF.y=T.camF[1],Rt.quality=D,La(m0),Ut.sun=Yi(_.sun),Ia(m0),Rt.sunTex=Ut.sun,La(p0),Ut.gi=Yi(_.gi),Ia(p0),Rt.giTex=Ut.gi;let pe=_.gi.pass&&!_.gi.failed?_.gi.pass.directionTex:null;Ut.giDir=pe instanceof WebGLTexture?pe:null;let ze=_.gi.pass&&!_.gi.failed&&Ut.gi!==V?_.gi.pass.encoding:null;Ut.giRange=ze&&ze.type==="sqrt"?ze.range|0:0,La(x0);let xn=T.frz[2]>.5&&!!T.frzTex&&!wt.has("shafts"),Te=_.shafts.pass,gn=fe||F.classes.far<0||!Te||!Te.canFreeze;Ut.shafts=xn?T.frzTex:gn?Yi(_.shafts):V,Ut.frozen=xn,Ia(x0),Rt.shaftsTex=Ut.shafts,La(y0),Ut.matOn=F.hasMat||is()>1,Ut.matOn&&fn(R),Wt=B.render(Ut,T),rt++,Ia(y0),La(M0),Ut.dark=B.dark,Ut.matTab=Ut.matOn?B.materials:null,E.flush(B.target,Ut,T)>0&&rt++,Ia(M0),La(w0),Le=D==="low"&&!se?V:Yi(_.bloom,Wt),Ia(w0),La(g0);let me=wc(pn.debugView,$.target);rt++,Ia(g0),La(b0),P.flush()>0&&rt++,Ia(b0),La(_0),q.render(me,gc(pn.debugView)?P.target.tex[0]:null,F.classes,p.drawingBufferWidth,p.drawingBufferHeight,Et,h,m,bt),rt++,Ia(_0);let Cn=_.gi.pass;Gt.giSkipped=Cn&&!_.gi.failed&&!wt.has("gi")&&Cn.debug?Cn.debug.stats.skipped:"none",J&&J.poll(),mt=!0,Gt.frame++,Gt.drawCalls=rt,Gt.batchInstances=w.lastCount,Gt.fxInstances=E.lastCount,Gt.uiInstances=P.lastCount,Gt.instances=w.lastCount+E.lastCount+P.lastCount,Gt.lights=ue,Gt.points=B.pointStats.used,Gt.pointCandidates=B.pointStats.candidates,Gt.lightBudget=B.pointStats,Gt.gpuBytes=Cc(p),Gt.scale=q.layout.scale,Bo&&(Me.gbuffer=Ta[h0],Me.extract=Ta[d0],Me.sun=Ta[m0],Me.gi=Ta[p0],Me.shafts=Ta[x0],Me.composite=Ta[y0],Me.fx=Ta[M0],Me.bloom=Ta[w0],Me.lut=Ta[g0],Me.ui=Ta[b0],Me.present=Ta[_0],Me.total=performance.now()-N[O])},capture(I){let j=new Uint8Array(n*a*4);if(tt||!mt)return{width:n,height:a,data:j};let rt=I??pn.debugView;Yt();let dt=rt===pn.debugView?$.texture:wc(rt,$.scratch);return Z||(Z=ye(p,{width:n,height:a,attachments:[{}]})),q.compose(dt,gc(rt)?P.target.tex[0]:null,F.classes,Z),p.readPixels(0,0,n,a,p.RGBA,p.UNSIGNED_BYTE,j),p.bindFramebuffer(p.FRAMEBUFFER,null),{width:n,height:a,data:j}},captureDataURL(I,j=1){return pn.captureSettle&&!he&&!tt&&mt&&!p.isContextLost()&&pn.settle(),Xu(pn.capture(I),j,bc||(bc=document.createElement("canvas")))},setQuality(I){jt.set(!1),Pn(I)},setAutoQuality(I){if(!I){jt.set(!1);return}jt.set(I,performance.now());let j=Ot.indexOf(D);b&&b.software&&j>jt.floorIndex?qr(Ot[jt.floorIndex],"software"):j<jt.floorIndex?Pn(Ot[jt.floorIndex]):j>jt.ceilIndex&&Pn(Ot[jt.ceilIndex]),Gt.autoTier=D},get autoQuality(){return jt.on?jt.info(D):null},noteHidden(){jt.hidden()},onAutoQuality:null,captureSettle:!0,get shaftMarch(){return fe},set shaftMarch(I){fe=!!I,Jt=-1},get lowBloom(){return se},set lowBloom(I){se=!!I},get skyPending(){return Mn&&De<Pe},finishSky(){return tt||!F||p.isContextLost()||F.pending>0?!1:(Es(R,T,Rt,n,a),yt(!0),!!Rt.skyMap)},get skyMapEnabled(){return vn},set skyMapEnabled(I){vn=!!I,Ve=-1,te=-1,Qt=-1,he=!1},get scrollClasses(){return tt||!F?[]:F.scrollClasses()},get lightPending(){return kn=3,Hn=it,We||!tt&&!!F&&(F.pending>0||ta!==it)},finishLight(){if(tt||!F||p.isContextLost()||F.pending>0||Be!==it)return!1;if(Es(R,T,Rt,n,a),Yt(),We||oa()){Fa=!0;try{Oe()}finally{Fa=!1}Yt()}return!We},get freezeQuality(){return D},setPassEnabled(I,j){let rt=_[I];if(!rt)return!1;let dt=!!rt.pass&&!rt.failed&&!wt.has(I);return j?(wt.delete(I),!rt.pass&&!rt.failed&&!tt&&Gn(rt,!0)):wt.add(I),(!!rt.pass&&!rt.failed&&!wt.has(I))===dt||(te=-1,Qt=-1,he=!1,I==="shafts"&&(Jt=-1,T.frz[2]=0),I==="gi"&&(Ve=-1),dn()),!0},passEnabled(I){let j=_[I];return!!j&&!!j.pass&&!j.failed&&!wt.has(I)},passObject(I){let j=_[I];return j&&j.pass&&!j.failed?j.pass:null},bench(I){let j=Math.max(2,(I&&I.frames||40)&-2),rt=Math.max(1,I&&I.rounds||3),dt=["gi","sun","shafts","bloom"],zt={frames:j,rounds:rt,quality:D,guard:nt,total:0,base:0,gi:0,sun:0,shafts:0,bloom:0};if(tt||p.isContextLost())return zt;let Ft=dt.map(pe=>wt.has(pe)),le=()=>{dt.forEach((pe,ze)=>{Ft[ze]?wt.add(pe):wt.delete(pe)})},qt=new Float64Array(dt.length+2).fill(1/0);Zt=!0;try{for(let pe=0;pe<rt;pe++){le(),qt[0]=Math.min(qt[0],Jn(j));for(let ze=0;ze<dt.length;ze++)le(),wt.add(dt[ze]),qt[1+ze]=Math.min(qt[1+ze],Jn(j));for(let ze of dt)wt.add(ze);qt[dt.length+1]=Math.min(qt[dt.length+1],Jn(j))}}finally{le(),Zt=!1,te=-1,Qt=-1}let xt=pe=>Math.round(pe*1e3)/1e3;return zt.total=xt(qt[0]),zt.base=xt(qt[dt.length+1]),zt.gi=xt(qt[0]-qt[1]),zt.sun=xt(qt[0]-qt[2]),zt.shafts=xt(qt[0]-qt[3]),zt.bloom=xt(qt[0]-qt[4]),zt},async calibrate(I){let j=I&&I.budgetMs||8,rt=Math.max(2,(I&&I.frames||24)&-2),dt=I&&I.gapMs!=null?Math.max(0,+I.gapMs||0):60,zt=I&&I.tiers||["high","med","low"],Ft=D,le={budgetMs:j,pick:Ft};if(tt||p.isContextLost()||!zt.length)return Ft;let qt=zt[zt.length-1],xt=!!(b&&b.software)&&!(I&&I.measure===!0);xt&&(le.software=!0),Zt=!0;try{for(let ze of xt?[]:zt){Pn(ze),pn._frame(),sn();let xn=performance.now();pn._frame(),sn();let Te=performance.now()-xn;if(Te<j*6&&(Te=Jn(4)),Te<j*4){Te=1/0;for(let gn=0;gn<3&&(Te=Math.min(Te,Jn(rt)),!(Te<j*.6||tt||p.isContextLost()));gn++)Zt=!1,await new Promise(me=>setTimeout(me,dt)),Zt=!0}if(le[ze]=Math.round(Te*100)/100,Te<j){qt=ze;break}if(tt||p.isContextLost())break}}finally{Zt=!1,te=-1,Qt=-1}le.pick=qt,Gt.calibration=le;let pe=!(I&&I.apply===!1);return Pn(pe?qt:Ft),pe&&I&&I.auto?pn.setAutoQuality({floor:zt[zt.length-1],ceil:zt[0]}):pe&&jt.set(!1),qt},settle(I=8,j=!0){if(tt||p.isContextLost())return 0;j&&wn(),Ht=!0;try{for(let rt=0;rt<I;rt++)pn._frame()}finally{Ht=!1}return he=I>=8&&j,I},setGuardBand(I){nt=Math.max(0,Math.min(128,I|0)),nt===0&&!tt&&(F.freeWide(),ut&&(ut.dispose(),ut=null)),te=-1,Qt=-1},get guardBand(){return nt},setProfile(I,j){gt=!!I,j!==void 0&&(v0=Math.max(1,j|0))},setScale(I){Et=I>0?I:0},preloadPalette(I,j){let rt=()=>{if(tt)return;let dt=$.resolve(I);dt&&(Gt.lutBuildMs=dt.buildMs)};if(j&&j.async)return af(I,j).then(rt);rt()},clientToView(I,j){let rt=t.getBoundingClientRect(),dt=q.layout,zt=rt.width>0?t.width/rt.width:1,Ft=rt.height>0?t.height/rt.height:1;return{x:((I-rt.left)*zt-dt.x)/dt.scale,y:((j-rt.top)*Ft-dt.y)/dt.scale}},get contextLost(){return tt},dispose(){if(t.removeEventListener("webglcontextlost",yc),t.removeEventListener("webglcontextrestored",Mc),jo&&jo.disconnect(),!tt){for(let I of["sun","gi","shafts","bloom"]){let j=_[I];if(j.pass&&typeof j.pass.dispose=="function")try{j.pass.dispose()}catch{}}w.dispose(),E.dispose(),P.dispose(),F.dispose(),X.dispose(),B.dispose(),$.dispose(),q.dispose(),ut&&ut.dispose(),qe&&(qe.dispose(),qe=null),J&&typeof J.dispose=="function"&&J.dispose(),Z&&Z.dispose(),p.deleteTexture(et),p.deleteTexture(V)}}};return $t(),pn}function Xu(t,e=1,n){let a=n||document.createElement("canvas"),r=Math.max(1,Math.round(e));if(a.width=t.width,a.height=t.height,a.getContext("2d").putImageData(new ImageData(new Uint8ClampedArray(t.data.buffer,t.data.byteOffset,t.data.length),t.width,t.height),0,0),r===1)return a.toDataURL("image/png");let s=document.createElement("canvas");s.width=t.width*r,s.height=t.height*r;let i=s.getContext("2d");return i.imageSmoothingEnabled=!1,i.drawImage(a,0,0,s.width,s.height),s.toDataURL("image/png")}var Nr,Dr,Lu,Iu,Ou,Nu,Du,zs,fm,hm,st,On,ge,Pu,dm,mm,Cu,Ss,yi,zu,Ru,Fu,pm,Bu,ju,xl=Ye(()=>{Vn();Yn();_o();j0();on();Yr();cr();_f();$0();X0();Y0();$f();Ir();ne();tl();Qf();sl();fl();Su();hl();pl();Ir();Nr=1,Dr=1<<29,Lu=640,Iu=360,Ou=48,Nu=Object.freeze(["final","prelut","albedo","depth","normal","emissive","occluder","scene","sun","gi","shafts","fog","light","lightstops","hdr","bloom","haze","material","occlusion","shadow"]),Du=Object.freeze(["sun","gi","shafts","bloom"]),zs={sun:il,gi:ks,shafts:ul,bloom:ml},fm={sun:!0,gi:!1,shafts:!1,bloom:!1};hm=t=>zs[t]??null,st=(t,e)=>typeof t=="number"&&t===t?t:e,On=(t,e,n,a,r)=>{e&&e.length>=3?(t[0]=e[0],t[1]=e[1],t[2]=e[2]):(t[0]=n,t[1]=a,t[2]=r)},ge=Object.freeze({}),Pu=.5,dm=Object.freeze([.2,.2,.2]),mm=Object.freeze([1,1,1]),Cu=.5,Ss=Object.freeze({width:2,minThick:10,solid:.3}),yi=t=>.2126*t[0]+.7152*t[1]+.0722*t[2],zu=!1;Ru=[.635,.32,.15],Fu=[1.1,.42,.15],pm=.55,Bu=.85,ju=4});var ir={version:1,size:[270,560],scene:[270,560],start:[.78,.9],seed:1,tones:"local",source:{kind:"brief"},palette:{colors:[528166,1515322,2502735,3687009,4937331,269118,1520218,2902648,4678800,6454953,7563333,11707772,16115384,16775373,16775376,3935006,5906997,8010318,9852777,11695493,6115653,9536373,13154472,16773601,16774887,2036269,3417413,4864606,6377844,7891595,9775,1457994,3037798,5076353,7115421,4861709,7426349,10122830,12689016,15386788,1510955,2760769,4010840,5326956,6708865,2180448,4681615,7314624,10537966,13827071,6320248,10334393,14677247,15269119,15400191,2627849,4206365,5916210,7561036,9206375,197909,659234,1317424,2106939,2896711,7677440,11095808,14711327,16755811,16769181],ramps:{r1:[528166,1515322,2502735,3687009,4937331],r2:[269118,1520218,2902648,4678800,6454953],r3:[7563333,11707772,16115384,16775373,16775376],r4:[3935006,5906997,8010318,9852777,11695493],r5:[6115653,9536373,13154472,16773601,16774887],r6:[2036269,3417413,4864606,6377844,7891595],r7:[9775,1457994,3037798,5076353,7115421],r8:[4861709,7426349,10122830,12689016,15386788],r9:[1510955,2760769,4010840,5326956,6708865],r10:[2180448,4681615,7314624,10537966,13827071],r11:[6320248,10334393,14677247,15269119,15400191],r12:[2627849,4206365,5916210,7561036,9206375],r13:[197909,659234,1317424,2106939,2896711],r14:[7677440,11095808,14711327,16755811,16769181]}},planes:[{name:"fore",depth:-1,value:[14,30]},{name:"play",depth:0,value:[33,100]},{name:"mid",depth:.5,value:[27,67]},{name:"far",depth:1,value:[30,100]},{name:"sky",depth:1,value:[24,40]}],shapes:[{id:"night-wall",plane:"sky",role:"mass",shape:{box:[0,0,1,.8]},form:{kind:"flat"},material:{ramp:"r1",body:2,pattern:{cell:.07,kind:"panels"},cast:"none"},tone:2502735},{id:"window-glass",plane:"far",role:"mass",shape:{box:[.695,.05,.26,.25]},form:{kind:"flat"},material:{ramp:"r2",body:2,emis:16,cast:"none"},tone:2902648},{id:"moon",plane:"far",role:"accent",shape:{box:[.83,.075,.085,.048],kind:"ellipse"},form:{kind:"flat"},material:{ramp:"r3",body:2,emis:60,cast:"none"},tone:16115384},{id:"curtain-l",plane:"mid",role:"accent",shape:{box:[.675,.04,.045,.28],edge:{kind:"scallop",amp:.02,cell:.04}},form:{kind:"relief"},material:{ramp:"r4",body:2,pattern:{kind:"weave",cell:.03},cast:"none"},tone:8010318},{id:"curtain-r",plane:"mid",role:"accent",shape:{box:[.94,.04,.045,.28],edge:{kind:"scallop",amp:.02,cell:.04}},form:{kind:"relief"},material:{ramp:"r4",body:2,pattern:{kind:"weave",cell:.03},cast:"none"},tone:8010318},{id:"wall-clock",plane:"far",role:"accent",shape:{box:[.63,.06,.055,.032],kind:"ellipse"},form:{kind:"flat"},material:{ramp:"r5",body:2,cast:"none"},tone:13154472},{id:"far-cabinet",plane:"far",role:"mass",shape:{box:[.63,.345,.36,.085]},form:{kind:"relief"},material:{ramp:"r6",body:2,pattern:{kind:"panels",cell:.03},cast:"none"},tone:4864606},{id:"backsplash",plane:"mid",role:"mass",shape:{box:[.615,.435,.385,.165]},form:{kind:"flat"},material:{ramp:"r7",body:2,pattern:{cell:.035,kind:"courses"},cast:"none"},tone:3037798},{id:"counter-top",plane:"mid",role:"mass",shape:{box:[.6,.6,.4,.045]},form:{kind:"relief"},material:{ramp:"r8",body:2,pattern:{kind:"boards",cell:.03},cast:"none"},tone:10122830},{id:"counter-body",plane:"mid",role:"mass",shape:{box:[.625,.645,.375,.195]},form:{kind:"relief"},material:{ramp:"r9",body:2,pattern:{kind:"panels",cell:.03},cast:"none"},tone:4010840},{id:"fridge-frame",plane:"play",role:"mass",shape:{box:[.075,.125,.53,.715]},form:{kind:"relief"},material:{ramp:"r10",body:2,pattern:{kind:"panels",cell:.03},cast:"form"},tone:7314624},{id:"fridge-inside",plane:"play",role:"mass",shape:{box:[.105,.152,.465,.66]},form:{kind:"flat"},material:{ramp:"r11",body:2,pattern:{kind:"panels",cell:.03},emis:28,cast:"none"},tone:14677247},{id:"rug",plane:"play",role:"accent",shape:{box:[.2,.875,.6,.09]},form:{kind:"plane",pitch:58,horizon:.8},material:{ramp:"r4",body:2,pattern:{kind:"weave",cell:.03},cast:"none"},tone:8010318},{id:"floor",plane:"play",role:"mass",shape:{box:[0,.84,1,.16]},form:{kind:"plane",pitch:58,horizon:.84},material:{ramp:"r12",body:2,pattern:{cell:.055,kind:"courses"},light:{reflect:.45,gloss:.7},cast:"slab"},tone:5916210},{id:"fore-left",plane:"fore",role:"mass",shape:{box:[0,0,.05,1],edge:{kind:"scallop",amp:.03,cell:.05}},form:{kind:"relief"},material:{ramp:"r13",body:2,cast:"form"},tone:1317424},{id:"fore-right",plane:"fore",role:"mass",shape:{box:[.95,0,.05,1],edge:{kind:"scallop",amp:.03,cell:.05}},form:{kind:"relief"},material:{ramp:"r13",body:2,cast:"form"},tone:1317424},{id:"hero",plane:"play",role:"mass",shape:{box:[.68,.74,.2,.16]},form:{kind:"flat"},material:{ramp:"r14",body:2,cast:"none"},tone:14711327,figure:!0},{id:"fore-top",plane:"fore",role:"mass",shape:{box:[0,0,1,.03]},form:{kind:"relief"},material:{ramp:"r13",body:2,cast:"form"},tone:1317424}],light:{key:{azimuth:250,elevation:35,behind:!1,color:9419007,intensity:.55},fill:{near:.48,far:.5},haze:{color:1845064,from:.1,to:.6},lamps:[{plane:"play",color:12577535,radius:.85,x:.32,y:.46}],mirrors:[{axis:"y",line:.84,plane:"play"}]},motion:[],regions:[{name:"fridge-light-pool",box:[.05,.45,.55,.5],shape:"fridge-inside"},{name:"floor-cold-spill",box:[.1,.79,.6,.2],shape:"floor"},{name:"window-moon",box:[.68,.04,.3,.28],shape:"window-glass"}]};var Ka=.016666666666666666,Bd=5;function Ac(t){let e=t.step??Ka,n=e*1e3,a=t.maxSteps??Bd,r=t.update,o=t.render??(()=>{}),s=t.frozenUpdate??null,i=t.now??(()=>globalThis.performance.now()),l=globalThis,c=t.raf??(typeof l.requestAnimationFrame=="function"?x=>l.requestAnimationFrame(x):x=>setTimeout(()=>x(i()),16)),f=t.caf??(typeof l.cancelAnimationFrame=="function"?x=>l.cancelAnimationFrame(x):x=>clearTimeout(x)),u=0,h=0,d=!1,m=-1,g=null;function y(){if(S.tick++,S.hitstopLeft>0){S.hitstopLeft--,s&&s(e);return}r(e),S.frame++,S.time=S.frame*e,h>0&&--h===0&&(S.timeScale=1)}function M(x){if(!S.running)return;g=c(M);let p=m<0?n:x-m;m=x,S.advance(p)}let S={running:!1,paused:!1,frame:0,tick:0,time:0,alpha:0,timeScale:1,hitstopLeft:0,stats:{stepsLastFrame:0,droppedMs:0,frames:0},start(){S.running||(S.running=!0,m=-1,g=c(M))},stop(){S.running=!1,g!==null&&f(g),g=null},pause(x=!0){S.paused=x,x||(u=0)},resume(){S.pause(!1)},step(x=1){for(let p=0;p<x;p++)y();u=0,S.alpha=0,o(0)},hitstop(x){x>S.hitstopLeft&&(S.hitstopLeft=x|0)},slowMo(x,p){S.timeScale=x>0?x:1,h=Math.max(0,p|0),h===0&&(S.timeScale=1)},resetAccumulator(){u=0,m=-1,d=!0},advance(x){let p=0;if(!S.paused){let b=x<0?0:x>250?250:x;for(Math.abs(b-n)<1.5?b=n:Math.abs(b-n*.5)<1?b=n*.5:Math.abs(b-n*2)<2&&(b=n*2),u+=b*S.timeScale,d=!1;u>=n-1e-6&&p<a;){if(y(),p++,d){u=0;break}u-=n}d=!1,u<0&&(u=0),u>=n&&(S.stats.droppedMs+=u-u%n,u%=n),S.alpha=u/n}return S.stats.stepsLastFrame=p,S.stats.frames++,o(S.paused?0:S.alpha),p}};return S}ne();function Sa(t){let e=t>>>0,n=()=>{e=e+1831565813>>>0;let a=e;return a=Math.imul(a^a>>>15,a|1),a^=a+Math.imul(a^a>>>7,a|61),((a^a>>>14)>>>0)/4294967296};return Object.assign(n,{range:(a,r)=>a+(r-a)*n(),int:(a,r)=>a+Math.floor(n()*(r-a+1)),chance:a=>n()<a,pick:a=>a[Math.floor(n()*a.length)],signed:()=>n()*2-1,fork:(a=0)=>Sa(Math.imul(e^2654435769,2246822507)+a*3266489909>>>0)})}function ie(t,e,n=0){let a=(Math.imul(t|0,668265261)^Math.imul(e|0,374761393)^Math.imul(n|0,2654435761))>>>0;return a=Math.imul(a^a>>>15,739982445)>>>0,a=Math.imul(a^a>>>12,695872825)>>>0,((a^a>>>15)>>>0)/4294967296}var es=(t,e=0)=>ie(t,20973,e);function uo(t){let e=2166136261;for(let n=0;n<t.length;n++)e^=t.charCodeAt(n),e=Math.imul(e,16777619);return e>>>0}function Qe(t,e,n=0){let a=Math.floor(t),r=Math.floor(e),o=t-a,s=e-r;o=o*o*(3-2*o),s=s*s*(3-2*s);let i=Math.imul(n|0,2654435761),l=Math.imul(a|0,668265261),c=Math.imul(a+1|0,668265261),f=Math.imul(r|0,374761393),u=Math.imul(r+1|0,374761393),h=(l^f^i)>>>0;h=Math.imul(h^h>>>15,739982445)>>>0,h=Math.imul(h^h>>>12,695872825)>>>0;let d=((h^h>>>15)>>>0)/4294967296;h=(c^f^i)>>>0,h=Math.imul(h^h>>>15,739982445)>>>0,h=Math.imul(h^h>>>12,695872825)>>>0;let m=((h^h>>>15)>>>0)/4294967296;h=(l^u^i)>>>0,h=Math.imul(h^h>>>15,739982445)>>>0,h=Math.imul(h^h>>>12,695872825)>>>0;let g=((h^h>>>15)>>>0)/4294967296;h=(c^u^i)>>>0,h=Math.imul(h^h>>>15,739982445)>>>0,h=Math.imul(h^h>>>12,695872825)>>>0;let y=((h^h>>>15)>>>0)/4294967296;return d+(m-d)*o+(g-d)*s+(d-m-g+y)*o*s}var Tc=()=>({f1:9,f2:9,id:0,dx:0,dy:0});function Sc(t,e,n,a=0){let r=Math.floor(e),o=Math.floor(n),s=9,i=9,l=0,c=0,f=0;for(let u=-1;u<=1;u++)for(let h=-1;h<=1;h++){let d=r+h,m=o+u,g=d+ie(d,m,a)-e,y=m+ie(d,m,a+7919)-n,M=Math.sqrt(g*g+y*y);M<s?(i=s,s=M,l=ie(d,m,a+104729),c=g,f=y):M<i&&(i=M)}return t.f1=s,t.f2=i,t.id=l,t.dx=c,t.dy=f,t}var ix=Math.PI*2;var lx=Math.PI*2,qo=(t,e,n)=>t<e?e:t>n?n:t,Ec=t=>t<0?0:t>1?1:t,Go=(t,e,n)=>t+(e-t)*n;var $r=(t,e,n)=>t<e?Math.min(t+n,e):Math.max(t-n,e);var $o=(t,e)=>1-Math.exp(-t*e);var T0=(t,e,n)=>(t&255)<<16|(e&255)<<8|n&255;var ho=t=>{let e=t/255;return e<=.04045?e/12.92:Math.pow((e+.055)/1.055,2.4)},mo=t=>{let e=t<=.0031308?t*12.92:1.055*Math.pow(t,.4166666666666667)-.055;return Math.round(Ec(e)*255)};function zc(t,e,n){let a=ho(t),r=ho(e),o=ho(n),s=Math.cbrt(.4122214708*a+.5363325363*r+.0514459929*o),i=Math.cbrt(.2119034982*a+.6806995451*r+.1073969566*o),l=Math.cbrt(.0883024619*a+.2817188376*r+.6299787005*o);return[.2104542553*s+.793617785*i-.0040720468*l,1.9779984951*s-2.428592205*i+.4505937099*l,.0259040371*s+.7827717662*i-.808675766*l]}function Rc(t,e,n){let a=Math.pow(t+.3963377774*e+.2158037573*n,3),r=Math.pow(t-.1055613458*e-.0638541728*n,3),o=Math.pow(t-.0894841775*e-1.291485548*n,3);return[mo(4.0767416621*a-3.3077115913*r+.2309699292*o),mo(-1.2684380046*a+2.6097574011*r-.3413193965*o),mo(-.0041960863*a-.7034186147*r+1.707614701*o)]}var Za=t=>zc(t>>16&255,t>>8&255,t&255);function Ho(t,e,n){let a=Rc(t,e,n);return T0(a[0],a[1],a[2])}var Qa=(t,e=1)=>[ho(t>>16&255)*e,ho(t>>8&255)*e,ho(t&255)*e],S0=t=>T0(mo(t[0]),mo(t[1]),mo(t[2]));function Fc(){let t=new Map,e=[],n=new Map,a=0,r=0,o={history:[],on(s,i){let l=t.get(s);return t.set(s,l?[...l,i]:[i]),()=>o.off(s,i)},once(s,i){let l=(c,f)=>{o.off(s,l),i(c,f)};return o.on(s,l)},off(s,i){let l=t.get(s);if(!l)return;let c=l.indexOf(i);c<0||(l.length===1?t.delete(s):t.set(s,l.filter((f,u)=>u!==c)))},onAny(s){return e=[...e,s],()=>{e=e.filter(i=>i!==s)}},emit(s,i){r++,n.set(s,(n.get(s)||0)+1),a>0&&(o.history.push({type:s,payload:i,seq:r}),o.history.length>a&&o.history.splice(0,o.history.length-a));let l=t.get(s);if(l)for(let f=0;f<l.length;f++)l[f](i,s);let c=e;for(let f=0;f<c.length;f++)c[f](i,s)},record(s=256){a=s,s===0&&(o.history.length=0)},count(s){return n.get(s)||0},clear(){t.clear(),e=[],n.clear(),o.history.length=0}};return o}var E0=Object.freeze(["left","right","up","down","confirm","cancel","pause"]),z0={ArrowLeft:["left"],KeyA:["left"],ArrowRight:["right"],KeyD:["right"],ArrowUp:["up"],KeyW:["up"],ArrowDown:["down"],KeyS:["down"]},R0={12:["up"],13:["down"],14:["left"],15:["right"]},as=Object.freeze({platformer:Object.freeze({actions:Object.freeze([...E0,"jump","attack","dash","interact"]),keys:Object.freeze({...z0,KeyZ:["jump","confirm"],Space:["jump","confirm"],KeyK:["jump","confirm"],KeyX:["attack","cancel"],KeyJ:["attack"],KeyC:["dash"],ShiftLeft:["dash"],KeyL:["dash"],KeyE:["interact"],Enter:["confirm","interact"],NumpadEnter:["confirm","interact"],Escape:["pause","cancel"],Backspace:["cancel"],KeyP:["pause"]}),padButtons:Object.freeze({...R0,0:["jump","confirm"],1:["dash","cancel"],2:["attack"],3:["interact"],5:["dash"],9:["pause"]})}),menu:Object.freeze({actions:E0,keys:Object.freeze({...z0,Enter:["confirm"],NumpadEnter:["confirm"],Space:["confirm"],KeyZ:["confirm"],Escape:["cancel","pause"],Backspace:["cancel"],KeyX:["cancel"]}),padButtons:Object.freeze({...R0,0:["confirm"],1:["cancel"],9:["pause"]})}),topdown:Object.freeze({actions:Object.freeze([...E0,"primary","secondary","interact"]),keys:Object.freeze({...z0,Space:["primary","confirm"],KeyZ:["primary","confirm"],KeyJ:["primary"],KeyX:["secondary","cancel"],KeyK:["secondary"],ShiftLeft:["secondary"],KeyE:["interact"],Enter:["confirm","interact"],NumpadEnter:["confirm","interact"],Escape:["pause","cancel"],Backspace:["cancel"]}),padButtons:Object.freeze({...R0,0:["primary","confirm"],1:["cancel"],2:["secondary"],3:["interact"],9:["pause"]})})}),ux=as.platformer.actions,hx=as.platformer.keys,dx=as.platformer.padButtons,Xd=.35,qd=.55,Lc=60,ns=1e9;function Ic(t={}){let e=typeof t.preset=="object"?t.preset:as[t.preset??"platformer"];if(!e)throw new Error(`createInput: unknown preset ${String(t.preset)}`);let n=t.actions??e.actions,a=t.extraActions?[...n,...t.extraActions.filter(Q=>!n.includes(Q))]:n,r=a.length;if(r>31)throw new Error("createInput: at most 31 actions (they are bits of an int mask)");let o=t.deadzoneX??Xd,s=t.deadzoneY??qd,i=Object.create(null);for(let Q=0;Q<r;Q++)i[a[Q]]=Q;let l=Q=>{let Lt=0;for(let it of Q)i[it]!==void 0&&(Lt|=1<<i[it]);return Lt},c=new Map;for(let[Q,Lt]of Object.entries({...t.keys??e.keys,...t.extraKeys??{}}))c.set(Q,l(Lt));let f=[];for(let[Q,Lt]of Object.entries(t.padButtons??e.padButtons))f.push([Number(Q),l(Lt)]);let u=Q=>i[Q]===void 0?0:1<<i[Q],h=u("left"),d=u("right"),m=u("up"),g=u("down"),y=globalThis,M=t.getGamepads??(y.navigator&&typeof y.navigator.getGamepads=="function"?()=>y.navigator.getGamepads():null),S=new Set,x=new Int16Array(r),p=0,b=0,w=new Int32Array(r),E=0,P=0,F=new Float64Array(r).fill(ns),X=null,B=0,$=!1,q=!1,Z=null,et=-1,V=-1,J=0,G=!1,k=0,_=!1,T="mouse",R=!1,W=0,D=0,N=!1,U=0,v=!1,z=null,O=null,C=!1,tt=0,mt=0,gt=[],St=0,Et=0,Mt=Q=>{if(!O)return;let Lt=O(Q.clientX,Q.clientY);et=Lt.x,V=Lt.y,_=!0,Q.pointerType==="pen"||Q.pointerType==="touch"?T=Q.pointerType:T="mouse"},_t=[["pointermove",Mt],["pointerdown",Q=>{if(Mt(Q),(Q.button===0||Q.button===void 0)&&(J|=1,G=!0),Q.target&&typeof Q.target.setPointerCapture=="function"&&Q.pointerId!==void 0)try{Q.target.setPointerCapture(Q.pointerId)}catch{}}],["pointerup",Q=>{Mt(Q),(Q.button===0||Q.button===void 0)&&(J&=-2)}],["pointerleave",()=>{J&1||(_=!1)}],["pointercancel",()=>{J=0,_=!1}],["wheel",Q=>{k+=Number(Q.deltaY)||0}]];function Nt(){let Q=It.pointer,Lt,it,K;R?(Lt=W,it=D,U>0?(K=!0,U--):K=N,Q.inside=!0,Q.type="script",Q.wheel=0):(Lt=et,it=V,K=!It.suspended&&((J&1)!==0||G),Q.inside=_,Q.type=T,Q.wheel=k),G=!1,k=0,Q.moved=Lt!==Q.x||it!==Q.y,Q.x=Lt,Q.y=it,Q.pressed=K&&!v,Q.released=!K&&v,Q.down=K,v=K}let Dt=(Q,Lt)=>{if(Q!==void 0)if(typeof Q=="string")Lt(Q);else for(let it=0;it<Q.length;it++)Lt(Q[it])},Vt=Q=>Q.at!==void 0?Math.max(0,Math.round(Q.at)):Math.max(0,Math.round((Q.t??0)*Lc));function H(Q){Dt(Q.release,Lt=>It.script.release(Lt)),Dt(Q.hold,Lt=>It.script.hold(Lt)),Dt(Q.tap,Lt=>It.script.tap(Lt,Q.ticks??1)),Q.pointer===null?R=!1:Q.pointer&&It.script.pointerTo(Q.pointer[0],Q.pointer[1]),Q.down!==void 0&&It.script.pointerButton(!!Q.down),Q.click&&It.script.click(Q.click[0],Q.click[1],Q.ticks??2),Q.stick===null?It.script.stick(null):Q.stick&&It.script.stick(Q.stick[0],Q.stick[1])}function ct(){if(St>=gt.length)return;let Q=It.frame-Et;for(;St<gt.length&&Vt(gt[St])<=Q;)H(gt[St++]);It.script.timelineDone=St>=gt.length}let Tt=Q=>{Q.ctrlKey||Q.metaKey||Q.altKey||It.handleKey(Q.code,!0)&&Q.preventDefault&&Q.preventDefault()},pt=Q=>{It.handleKey(Q.code,!1)},ft=()=>{S.clear(),x.fill(0),p=0};function vt(){if(!M)return 0;let Q=0,Lt=0,it=0,K=M();if(!K)return 0;for(let Kt=0;Kt<K.length;Kt++){let te=K[Kt];if(!te||te.connected===!1)continue;let Qt=te.buttons;for(let oe=0;oe<f.length;oe++){let fe=Qt[f[oe][0]];fe&&(fe.pressed||fe.value>.5)&&(Q|=f[oe][1])}let Zt=te.axes[0]||0,Ht=te.axes[1]||0;Math.abs(Zt)>Math.abs(Lt)&&(Lt=Zt),Math.abs(Ht)>Math.abs(it)&&(it=Ht)}return It.stickX=Math.abs(Lt)<o?0:Math.sign(Lt)*(Math.abs(Lt)-o)/(1-o),It.stickY=Math.abs(it)<s?0:Math.sign(it)*(Math.abs(it)-s)/(1-s),Lt<=-o&&(Q|=h),Lt>=o&&(Q|=d),it<=-s&&(Q|=m),it>=s&&(Q|=g),Q}let At=Q=>{let Lt=i[Q];return Lt===void 0?0:1<<Lt},It={actions:a,stickX:0,stickY:0,mask:0,frame:0,lastDevice:"keyboard",suspended:!1,update(){ct(),P=E;let Q=0;if(X)Q=X[B++]|0,B>=X.length&&($?B=0:(X=null,It.script.playing=!1));else{let it=0;if(!It.suspended){let Kt=p;for(let Qt=0;Qt<r;Qt++)x[Qt]>0&&(Kt|=1<<Qt);let te=vt();C&&(te&=~(h|d|m|g)),te&~P?It.lastDevice="gamepad":Kt&~P&&(It.lastDevice="keyboard"),it=Kt|te}let K=b;for(let Kt=0;Kt<r;Kt++)w[Kt]>0&&(K|=1<<Kt,w[Kt]--);C&&(It.stickX=tt,It.stickY=mt,tt<=-o&&(K|=h),tt>=o&&(K|=d),mt<=-s&&(K|=m),mt>=s&&(K|=g)),K&~P&&(It.lastDevice="script"),Q=it|K}p=0,E=Q,It.mask=E;let Lt=E&~P;for(let it=0;it<r;it++)Lt&1<<it?F[it]=0:F[it]<ns&&F[it]++;q&&It.script.recording.push(E),Nt(),It.frame++},down(Q){return(E&At(Q))!==0},pressed(Q){return(E&~P&At(Q))!==0},released(Q){return(~E&P&At(Q))!==0},buffered(Q,Lt){let it=i[Q];return it===void 0?!1:F[it]<Lt*Lc-1e-6},consume(Q){let Lt=i[Q];Lt!==void 0&&(F[Lt]=ns)},has(Q){return i[Q]!==void 0},axisX(){return(E&d?1:0)-(E&h?1:0)},axisY(){return(E&g?1:0)-(E&m?1:0)},any(){return(E&~P)!==0},script:{recording:[],playing:!1,hold(Q){b|=At(Q)},release(Q){b&=~At(Q);let Lt=i[Q];Lt!==void 0&&(w[Lt]=0)},tap(Q,Lt=1){let it=i[Q];it!==void 0&&(w[it]=Math.max(1,Lt|0))},releaseAll(){b=0,w.fill(0),N=!1,U=0},record(Q=!0){q=Q,Q&&(It.script.recording=[])},play(Q,Lt=!1){X=Q.length?Q:null,B=0,$=Lt,It.script.playing=!!X},timelineDone:!0,timeline(Q){let Lt=Array.from(Q||[]);for(let it of Lt)for(let K of["hold","release","tap"])Dt(it[K],Kt=>{if(i[Kt]===void 0)throw new Error(`input timeline: unknown action "${Kt}" (have: ${a.join(" ")})`)});gt=Lt.map((it,K)=>({s:it,i:K,k:Vt(it)})).sort((it,K)=>it.k-K.k||it.i-K.i).map(it=>it.s),St=0,Et=It.frame,It.script.timelineDone=gt.length===0},pointerTo(Q,Lt){R=!0,W=+Q,D=+Lt},pointerButton(Q){R=!0,N=!!Q,Q||(U=0)},click(Q,Lt,it=2){R=!0,W=+Q,D=+Lt,N=!1,U=Math.max(1,it|0)},stick(Q,Lt=0){if(Q===null){C=!1,It.stickX=0,It.stickY=0;return}C=!0,tt=Math.max(-1,Math.min(1,+Q||0)),mt=Math.max(-1,Math.min(1,+Lt||0))},pointerOff(){R=!1,N=!1,U=0}},pointer:{x:-1,y:-1,down:!1,pressed:!1,released:!1,moved:!1,inside:!1,wheel:0,type:"mouse",attach(Q,Lt){It.pointer.detach(),z=Q,O=Lt;for(let[it,K]of _t)Q.addEventListener(it,K,it==="wheel"?{passive:!0}:void 0)},detach(){if(z){for(let[Q,Lt]of _t)z.removeEventListener(Q,Lt);z=null,O=null}},feed(Q,Lt,it){it&1&&!(J&1)&&(G=!0),et=Q,V=Lt,J=it|0,_=!0}},attach(Q){It.detach(),Z=Q,Q.addEventListener("keydown",Tt),Q.addEventListener("keyup",pt),Q.addEventListener("blur",ft)},detach(){Z&&(Z.removeEventListener("keydown",Tt),Z.removeEventListener("keyup",pt),Z.removeEventListener("blur",ft),Z=null)},handleKey(Q,Lt){let it=c.get(Q);if(it===void 0)return!1;if(Lt){if(!S.has(Q)){S.add(Q);for(let K=0;K<r;K++)it&1<<K&&x[K]++;p|=it}}else if(S.delete(Q))for(let K=0;K<r;K++)it&1<<K&&x[K]>0&&x[K]--;return!0},reset(){ft(),b=0,w.fill(0),gt=[],St=0,It.script.timelineDone=!0,R=!1,N=!1,U=0,C=!1,J=0,G=!1,k=0,v=!1,It.pointer.down=It.pointer.pressed=It.pointer.released=!1,E=P=0,It.mask=0,F.fill(ns),X=null,It.script.playing=!1}},Pt=t.source!==void 0?t.source:typeof y.window<"u"?y.window:null;return Pt&&It.attach(Pt),It}xl();on();_o();ja();Yn();j0();Vn();ne();Ir();on();cr();ne();var ym=new Float32Array(256);for(let t=0;t<256;t++){let e=t/255;ym[t]=e<=.04045?e/12.92:Math.pow((e+.055)/1.055,2.4)}var gM=Math.PI*2;var _M=new Float32Array(128);Ir();$0();Y0();tl();sl();fl();hl();pl();var Re=Object.freeze({EMPTY:0,SOLID:1,ONEWAY:2,LADDER:3,SLOPE_R:4,SLOPE_L:5,HAZARD:6,WATER:7,WATER_SURFACE:8,CRUMBLE:9,BREAKABLE:10}),Mm=Object.freeze({".":[Re.EMPTY,0]," ":[Re.EMPTY,0],"#":[Re.SOLID,1],"-":[Re.ONEWAY,1],H:[Re.LADDER,0]});function yl(t,e,n={}){let a=t.length,r=0;for(let c of t)c.length>r&&(r=c.length);let o=n.useDefault===!1?{...e??{}}:{...Mm,...e??{}},s=new Uint8Array(r*a),i=new Uint8Array(r*a),l=new Map;for(let c=0;c<a;c++){let f=t[c];for(let u=0;u<r;u++){let h=u<f.length?f[u]:".",d=o[h];if(d)s[c*r+u]=d[0],i[c*r+u]=d[1];else{let m=l.get(h);m||(m=[],l.set(h,m)),m.push({tx:u,ty:c,x:u*8+8/2,y:(c+1)*8})}}}return{w:r,h:a,pxW:r*8,pxH:a*8,tile:8,seed:(n.seed??1)>>>0,kinds:s,mats:i,marks:l,exits:n.exits??[],rows:[...t]}}var Xa=t=>t===Re.SOLID||t===Re.CRUMBLE||t===Re.BREAKABLE;ja();ne();on();var wm=t=>t>=fr?255:cn(t),gm=hn.behind,qa=()=>typeof performance<"u"?performance.now():Date.now();function bm(t,e,n,a,r,o){return[Math.ceil(Math.max(0,t-r)*n)+r,Math.ceil(Math.max(0,e-o)*a)+o]}var Gu=(t,e,n)=>e*t+n/2*(1-t);function*_m(t){let e=qa(),n=Fn(),a=t.view??[n.w,n.h],r=t.grid??null,o=r?r.pxW:(t.size??a)[0],s=r?r.pxH:(t.size??a)[1],i=(t.seed??(r?r.seed:1))>>>0,l=Sa(i),c=t.budgetMs??0,f=qa(),u=[],h=[],d=[],m=new Uint8Array(o*s),g={},y={};for(let G of t.layers){if(g[G.name])throw new Error(`bakeScene: duplicate layer "${G.name}"`);let k=Array.isArray(G.parallax)?G.parallax[0]:G.parallax,_=Array.isArray(G.parallax)?G.parallax[1]:G.parallax,[T,R]=G.size??(k===1&&_===1?[o,s]:bm(o,s,k,_,a[0],a[1])),W=new yr(T,R);W.view=a;let D=G.brush??{};W.brush({z:D.z??G.z,occ:D.occ??(k===1&&G.z<=gm?255:0),emis:D.emis??0,nx:D.nx??0,ny:D.ny??0}),g[G.name]=W,y[G.name]={...G,px:k,py:_,zb:wm(G.z)},G.z>=fr&&G.z<1&&u.push(`layer "${G.name}" at z ${G.z} is SKY (z \u2265 ${fr} \u2192 byte 255: unlit, unfogged); a lit, fogged far layer needs z < ${fr}`)}for(let G=1;G<t.layers.length;G++)for(let k=0;k<G;k++)Math.abs(t.layers[G].z-t.layers[k].z)<.045&&u.push(`layers "${t.layers[k].name}" and "${t.layers[G].name}" have z closer than 0.045: the renderer may merge their scroll classes`);let M=G=>{let k=y[G];if(!k)throw new Error(`bakeScene: no layer "${G}"`);return k},S=new Set,x={seed:i,stage:"",rng:l,fork:G=>l.fork(typeof G=="string"?uo(G):G),view:a,width:o,height:s,grid:r,surface:null,layers:g,defs:y,toLayerX:(G,k)=>Gu(M(G).px,k,a[0]),toLayerY:(G,k)=>Gu(M(G).py,k,a[1]),toLayer:(G,k,_)=>[x.toLayerX(G,k),x.toLayerY(G,_)],fromLayer:(G,k,_)=>{let T=M(G);return[(k-a[0]/2*(1-T.px))/T.px,(_-a[1]/2*(1-T.py))/T.py]},keep:(G,k)=>{G|=0,k|=0,G>=0&&k>=0&&G<o&&k<s&&(m[k*o+G]=1)},addLight:G=>{h.push(G)},addDynamic:G=>{d.push(G)},due:()=>c>0&&qa()-f>=c,warn:G=>{S.has(G)||(S.add(G),u.push(G))},data:t.data??{}},p={};function*b(G,k){let _=qa(),T=0,R=k();if(R&&typeof R.next=="function")for(;;){let W=R.next();if(W.done){R=W.value;break}T+=qa()-_,(yield)!==!1&&(f=qa()),_=qa()}return T+=qa()-_,p[G]=(p[G]??0)+T,R}r&&(x.surface=yield*b("surface",()=>Sm(r,x.due)));let w={},E=()=>{let G=0;for(let k in g)G+=g[k].rejected;return G};for(let G of t.stages){x.stage=G.name,x.rng=l.fork(uo(G.name));let k=x.rng;x.fork=R=>k.fork(typeof R=="string"?uo(R):R);let _=E();yield*b(G.name,()=>G.paint(x));let T=E()-_;T>0&&(w[G.name]=(w[G.name]??0)+T),yield G.name}x.stage="finish";let P=0,F=0,X=0,B=0,$=qa();for(let G of t.layers){if(!G.finish)continue;let k=G.finish===!0?{}:G.finish,_=g[G.name],T=_.w===o&&_.h===s,R=T?m:null;if(k.join!==!1&&(P+=$u(_,R),P+=$u(_,R)),k.despeckle&&r&&x.surface&&T){let W=typeof k.despeckle=="object"?k.despeckle:{};B+=Em(_,x.surface.solid,R,W.zMin??1,W.zMax??255).orphans}k.normals!==!1&&(F+=zm(_,k.bevelRadius??2,k.bevelDepthGap??10,0,_.h,k.thinFlat!==!1)),k.normals!==!1&&k.joinNormals!==!1&&(X+=Rm(_)),x.due()&&(yield,f=qa())}p.finish=qa()-$;let q=[],Z={};for(let G of t.layers){let k=g[G.name],_=Fm(k);if(Z[G.name]={w:k.w,h:k.h,filled:_},_===0&&!t.keepEmpty)continue;let T=y[G.name];q.push(k.toLayer(G.name,G.z,[T.px,T.py]))}let et={};for(let G of t.layers){let k=y[G.name];if(k.px!==1||k.py!==1)continue;let _=Am(g[G.name]);if(_>0&&(et[G.name]=_),_>=vm){let T=`layer "${G.name}": ${Math.round(_*100)} % of its px are back-wall depth (z \u2265 ${Hu.toFixed(2)}) with occ 255 \u2014 an occluder the size of a wall. Lights in front of it show hard star-shaped cores and the wall stays dark. Back walls, panels and fixtures behind the actors take occ 0: brush({ z: Z.WALL, occ: 0 }) (a parallax-1 layer starts at occ 255).`;u.push(T),typeof console<"u"&&console.warn(`[bake] ${T}`)}}let V=0;for(let G in p)V+=p[G];p.total=V;let J=o*s/(a[0]*a[1]);return{layers:q,buffers:g,surface:x.surface,lights:h,dynamic:d,ctx:x,stats:{ms:p,screens:J,msPerScreen:V/Math.max(1e-6,J),joined:P,bevelPx:F,normalsJoined:X,orphans:B,layers:Z,warnings:u,hidden:w,wallOcc:et}}}var Hu=hn.Z.WALL-.04,vm=.08;function Am(t){let e=cn(Hu),n=cn(hn.playMax+.02),a=t.albedo,r=t.aux,o=t.w*t.h,s=0;for(let i=0;i<o;i++){let l=r[i*4];l>=e&&l<=n&&a[i*4+3]>=128&&s++}return o>0?s/o:0}function Wu(t){let e=_m({...t,budgetMs:0});for(;;){let n=e.next();if(n.done)return n.value}}function Vu(t,e,n={}){let a=n.play??"SURFACE",r=e??t.bands.filter(s=>s.parallax!==1&&s.z<.97||s.name===a).map(s=>s.name),o=[];for(let s of r){let i=t.bands.find(l=>l.name===s);if(!i)throw new Error(`layersFromDepth: no band ${s}`);o.push({name:s.toLowerCase(),z:i.z,parallax:i.parallax,finish:s===a})}return o.sort((s,i)=>i.z-s.z)}var km=Object.freeze({top:!0,bottom:!0,left:!0,right:!0});function*Tm(t,e,n,a,r){let o=e*n,s=new Uint8Array(o),i=new Uint8Array(o);a()&&(yield);let l=new Uint8Array(o),c=new Uint8Array(o);a()&&(yield);let f=n>512?31:63;for(let M=0;M<e;M++){let S=r.top?200:0;for(let x=0,p=M;x<n;x++,p+=e)S=t[p]?S<255?S+1:255:0,s[p]=S;S=r.bottom?200:0;for(let x=n-1,p=(n-1)*e+M;x>=0;x--,p-=e)S=t[p]?S<255?S+1:255:0,i[p]=S;(M&f)===f&&a()&&(yield)}for(let M=0;M<n;M++){let S=r.left?200:0;for(let x=0,p=M*e;x<e;x++,p++)S=t[p]?S<255?S+1:255:0,l[p]=S;S=r.right?200:0;for(let x=e-1,p=M*e+e-1;x>=0;x--,p--)S=t[p]?S<255?S+1:255:0,c[p]=S;(M&31)===31&&a()&&(yield)}a()&&(yield);let u=e+2,h=n+2,d=new Uint16Array(u*h),m=function*(){for(let M=1;M<=n;M++){(M&31)===0&&a()&&(yield);for(let S=1,x=M*u+1;S<=e;S++,x++){let p=d[x];if(p===0)continue;let b=d[x-1]+3;b<p&&(p=b),b=d[x-u]+3,b<p&&(p=b),b=d[x-u-1]+4,b<p&&(p=b),b=d[x-u+1]+4,b<p&&(p=b),d[x]=p}}for(let M=n;M>=1;M--){(M&31)===0&&a()&&(yield);for(let S=e,x=M*u+e;S>=1;S--,x--){let p=d[x];if(p===0)continue;let b=d[x+1]+3;b<p&&(p=b),b=d[x+u]+3,b<p&&(p=b),b=d[x+u+1]+4,b<p&&(p=b),b=d[x+u-1]+4,b<p&&(p=b),d[x]=p}}},g=new Uint8Array(o),y=new Uint8Array(o);a()&&(yield),d.fill(6e4),r.top||d.fill(0,0,u),r.bottom||d.fill(0,(h-1)*u,h*u);for(let M=0;M<h;M++)r.left||(d[M*u]=0),r.right||(d[M*u+u-1]=0);for(let M=0;M<n;M++){for(let S=0,x=M*e,p=(M+1)*u+1;S<e;S++,x++,p++)d[p]=t[x]?6e4:0;(M&127)===127&&a()&&(yield)}a()&&(yield),yield*m(),a()&&(yield);for(let M=0;M<n;M++){for(let S=0,x=M*e,p=(M+1)*u+1;S<e;S++,x++,p++){let b=(d[p]+1)/3|0;g[x]=b>255?255:b}(M&127)===127&&a()&&(yield)}a()&&(yield),d.fill(6e4);for(let M=0;M<n;M++){for(let S=0,x=M*e,p=(M+1)*u+1;S<e;S++,x++,p++)d[p]=t[x]?0:6e4;(M&127)===127&&a()&&(yield)}a()&&(yield),yield*m(),a()&&(yield);for(let M=0;M<n;M++){for(let S=0,x=M*e,p=(M+1)*u+1;S<e;S++,x++,p++){let b=(d[p]+1)/3|0;y[x]=b>255?255:b}(M&127)===127&&a()&&(yield)}return a()&&(yield),{up:s,dn:i,lf:l,rt:c,dist:g,distOut:y}}function*Sm(t,e){let n=8,a=t.w,r=t.h,o=t.pxW,s=t.pxH,i=o*s,l=t.kinds,c=t.mats,f=new Uint8Array(i),u=new Uint8Array(i),h=new Uint8Array(a*r);for(let k=0;k<a*r;k++)l[k]===Re.EMPTY&&c[k]&&(h[k]=c[k]);let d=k=>k===Re.BREAKABLE||k===Re.CRUMBLE,m=k=>k===Re.ONEWAY||k===Re.LADDER||k===Re.HAZARD||d(k);for(let k=0;k<r;k++)for(let _=0;_<a;_++){if(!m(l[k*a+_]))continue;let T=_-1,R=_+1;for(;T>=0&&m(l[k*a+T]);)T--;for(;R<a&&m(l[k*a+R]);)R++;let W=T>=0&&l[k*a+T]===Re.EMPTY?c[k*a+T]:0,D=R<a&&l[k*a+R]===Re.EMPTY?c[k*a+R]:0;if(W&&W===D){h[k*a+_]=W;continue}for(T=k-1,R=k+1;T>=0&&m(l[T*a+_]);)T--;for(;R<r&&m(l[R*a+_]);)R++;let N=T>=0&&l[T*a+_]===Re.EMPTY?c[T*a+_]:0,U=R<r&&l[R*a+_]===Re.EMPTY?c[R*a+_]:0;N&&N===U?h[k*a+_]=N:W&&N&&W===N||W&&U&&W===U?h[k*a+_]=W:D&&N&&D===N||D&&U&&D===U?h[k*a+_]=D:l[k*a+_]===Re.BREAKABLE&&(h[k*a+_]=W||D||N||U)}e()&&(yield);for(let k=0;k<r;k++){(k&7)===7&&e()&&(yield);for(let _=0;_<a;_++){let T=l[k*a+_],R=c[k*a+_],W=h[k*a+_];if(W)for(let N=0;N<n;N++)u.fill(W,(k*n+N)*o+_*n,(k*n+N)*o+_*n+n);if(T===Re.EMPTY)continue;let D=R||1;if(Xa(T))for(let N=0;N<n;N++)f.fill(D,(k*n+N)*o+_*n,(k*n+N)*o+_*n+n);else if(T===Re.SLOPE_R||T===Re.SLOPE_L)for(let N=0;N<n;N++)for(let U=0;U<n;U++){let v=T===Re.SLOPE_R?U:n-1-U;N>=n-1-v&&(f[(k*n+N)*o+_*n+U]=D)}}}e()&&(yield);let{up:g,dn:y,lf:M,rt:S,dist:x,distOut:p}=yield*Tm(f,o,s,e,km),b=(k,_)=>k<0||_<0||k>=a||_>=r?Re.SOLID:l[_*a+k],w=(k,_)=>k<0||_<0||k>=a||_>=r?0:c[_*a+k]||1,E=(k,_)=>Xa(b(k,_)),P=k=>k===Re.SLOPE_R||k===Re.SLOPE_L,F=new Float32Array(a*r),X=new Uint8Array(a*r),B=18;for(let k=0;k<r;k++){for(let _=0;_<a;_++){let T=0,R=0;for(let W=-1;W<=1;W++){let D=1;for(let N=1;;N++){let U=k-N;if(U<0)break;let v=_+Math.round(W*N*.5);if(v<0||v>=a){R++,N<=B&&(D=(N-1)/B);break}let z=l[U*a+v];if(Xa(z)||P(z)){R++,N<=B&&(D=(N-1)/B);break}}T+=D}F[k*a+_]=T/3,X[k*a+_]=R}(k&7)===7&&e()&&(yield)}let $=(k,_)=>{for(k=k<0?0:k>=a?a-1:k,_=_<0?0:_>=r?r-1:_;_>0&&(Xa(l[_*a+k])||P(l[_*a+k]));)_--;return F[_*a+k]};e()&&(yield);let q=[],Z=[],et=[],V=[],J=[];for(let k=0;k<r;k++){let _=null,T=null;for(let R=0;R<=a;R++){let W=R<a?l[k*a+R]:-1,D=R<a?w(R,k):-1,N=b(R,k-1),U=R<a&&(Xa(W)||W===Re.ONEWAY)&&!Xa(N)&&!P(N);_&&(!U||_.mat!==D||_.kind!==W)&&(_.sky/=_.len/n,q.push(_),_=null),U&&(_||(_={tx:R,ty:k,x:R*n,y:k*n,len:0,mat:D,kind:W,sky:0}),_.len+=n,_.sky+=$(R,k-1));let v=R<a&&(Xa(W)||P(W))&&!E(R,k+1);T&&(!v||T.mat!==D)&&(Z.push(T),T=null),v&&(T||(T={tx:R,ty:k,x:R*n,y:(k+1)*n,len:0,mat:D,kind:W}),T.len+=n)}(k&31)===31&&e()&&(yield)}e()&&(yield);for(let k=0;k<a;k++){(k&31)===31&&e()&&(yield);for(let T of[-1,1]){let R=null;for(let W=0;W<=r;W++){let D=W<r?l[W*a+k]:-1,N=W<r?w(k,W):-1,U=b(k+T,W),v=Xa(U)||(T<0?U===Re.SLOPE_R:U===Re.SLOPE_L),z=W<r&&Xa(D)&&!v;R&&(!z||R.mat!==N)&&(et.push(R),R=null),z&&(R||(R={tx:k,ty:W,x:T<0?k*n:(k+1)*n,y:W*n,len:0,mat:N,kind:D,side:T}),R.len+=n)}}let _=null;for(let T=0;T<=r;T++){let R=T<r&&l[T*a+k]===Re.LADDER;_&&!R&&(J.push(_),_=null),R&&(_||(_={tx:k,ty:T,x:k*n,y:T*n,len:0,mat:c[T*a+k],kind:Re.LADDER}),_.len+=n)}}e()&&(yield);for(let k=0;k<r;k++)for(let _=0;_<a;_++){let T=l[k*a+_];if(!P(T))continue;let R=T===Re.SLOPE_R?1:-1,W=w(_,k),D=_-R,N=k+1;if(D>=0&&D<a&&N<r&&l[N*a+D]===T&&w(D,N)===W)continue;let U=0,v=0;for(;;){let z=_+R*U,O=k-U;if(z<0||z>=a||O<0||l[O*a+z]!==T||w(z,O)!==W)break;v+=$(z,O-1),U++}V.push({tx:_,ty:k,x:R>0?_*n:(_+1)*n,y:(k+1)*n,len:U*n,mat:W,kind:T,dir:R,sky:v/U})}let G=[];e()&&(yield);for(let k=1;k<r;k++)for(let _=1;_<a;_++){let T=E(_-1,k-1),R=E(_,k-1),W=E(_-1,k),D=E(_,k),N=(T?1:0)+(R?1:0)+(W?1:0)+(D?1:0);if(N!==1&&N!==3)continue;let U=N===1,v=(U?T||W:!T||!W)?-1:1,z=(U?T||R:!T||!R)?-1:1,O=U?-v:v,C=U?-z:z,tt=U?_+(v<0?-1:0):_+(v<0?0:-1),mt=U?k+(z<0?-1:0):k+(z<0?0:-1);G.push({x:_*n,y:k*n,convex:U,sx:O,sy:C,mat:w(tt,mt)})}return{w:o,h:s,tw:a,th:r,solid:f,back:u,backTile:h,dist:x,distOut:p,up:g,dn:y,lf:M,rt:S,skyTile:F,roofTile:X,roofed:(k,_)=>{let T=k>>3,R=_>>3;return T<0||R<0||T>=a||R>=r?0:X[R*a+T]/3},tops:q,undersides:Z,walls:et,slopes:V,ladders:J,corners:G,sky:(k,_)=>$(k>>3,_>>3),solidAt:(k,_)=>k<0||_<0||k>=o||_>=s?255:f[_*o+k],distAt:(k,_)=>k<0||_<0||k>=o||_>=s?255:x[_*o+k]}}function Em(t,e,n,a=1,r=255,o=1,s=t.h-1){let i=t.w,l=t.h,c=t.albedo,f=t.aux,u=i*4,h=0,d=0;o<1&&(o=1),s>l-1&&(s=l-1);for(let m=o;m<s;m++)for(let g=1,y=m*i+1;g<i-1;g++,y++){if(e&&!e[y]||n&&n[y])continue;let M=y*4,S=f[M];if(S===0||S<a||S>r||f[M+1]!==0)continue;let x=M-4,p=M+4,b=M-u,w=M+u;if(f[x]===0||f[p]===0||f[b]===0||f[w]===0||(f[x]===S?1:0)+(f[p]===S?1:0)+(f[b]===S?1:0)+(f[w]===S?1:0)<3)continue;d++;let E=c[M]<<16|c[M+1]<<8|c[M+2],P=c[x]<<16|c[x+1]<<8|c[x+2];if(P===E)continue;let F=c[p]<<16|c[p+1]<<8|c[p+2];if(F===E)continue;let X=c[b]<<16|c[b+1]<<8|c[b+2];if(X===E)continue;let B=c[w]<<16|c[w+1]<<8|c[w+2];if(B===E)continue;let $=b-4,q=b+4,Z=w-4,et=w+4;if((c[$]<<16|c[$+1]<<8|c[$+2])===E&&(c[et]<<16|c[et+1]<<8|c[et+2])===E||(c[q]<<16|c[q+1]<<8|c[q+2])===E&&(c[Z]<<16|c[Z+1]<<8|c[Z+2])===E)continue;h++;let V=P;P===F||P===X||P===B?V=P:F===X||F===B?V=F:X===B&&(V=X),c[M]=V>>16&255,c[M+1]=V>>8&255,c[M+2]=V&255}return{orphans:h,tested:d}}var Ml=4,Pr=12;function $u(t,e,n=1,a=t.h-1){let r=t.w,o=t.h,s=t.albedo,i=t.aux,l=r*4,c=0;n<1&&(n=1),a>o-1&&(a=o-1);for(let f=n;f<a;f++)for(let u=1,h=f*r+1;u<r-1;u++,h++){let d=h*4,m=i[d];if(m===0||i[d+1]!==0||e&&e[h])continue;let g=s[d],y=s[d+1],M=s[d+2],S=d-4,x=d+4,p=d-l,b=d+l;if(i[S]!==0&&s[S]===g&&s[S+1]===y&&s[S+2]===M||i[x]!==0&&s[x]===g&&s[x+1]===y&&s[x+2]===M)continue;let w=i[p]!==0&&s[p]===g&&s[p+1]===y&&s[p+2]===M,E=i[b]!==0&&s[b]===g&&s[b+1]===y&&s[b+2]===M;if(w||E){let J=1;if(w)for(let G=p,k=f-1;J<Ml&&k>=0&&i[G]!==0&&s[G]===g&&s[G+1]===y&&s[G+2]===M;G-=l,k--)J++;if(E)for(let G=b,k=f+1;J<Ml&&k<o&&i[G]!==0&&s[G]===g&&s[G+1]===y&&s[G+2]===M;G+=l,k++)J++;if(J>=Ml)continue}else{let J=p-4,G=p+4,k=b-4,_=b+4;if(i[J]!==0&&i[_]!==0&&s[J]===g&&s[J+1]===y&&s[J+2]===M&&s[_]===g&&s[_+1]===y&&s[_+2]===M||i[G]!==0&&i[k]!==0&&s[G]===g&&s[G+1]===y&&s[G+2]===M&&s[k]===g&&s[k+1]===y&&s[k+2]===M)continue}let P=i[S]!==0&&i[S+1]===0&&(i[S]>m?i[S]-m:m-i[S])<=Pr,F=i[x]!==0&&i[x+1]===0&&(i[x]>m?i[x]-m:m-i[x])<=Pr,X=!w&&i[p]!==0&&i[p+1]===0&&(i[p]>m?i[p]-m:m-i[p])<=Pr,B=!E&&i[b]!==0&&i[b+1]===0&&(i[b]>m?i[b]-m:m-i[b])<=Pr,$=P?s[S]<<16|s[S+1]<<8|s[S+2]:-1,q=F?s[x]<<16|s[x+1]<<8|s[x+2]:-2,Z=X?s[p]<<16|s[p+1]<<8|s[p+2]:-3,et=B?s[b]<<16|s[b+1]<<8|s[b+2]:-4,V=-1;P&&($===q||$===Z||$===et)?V=S:F&&(q===Z||q===et)?V=x:X&&Z===et?V=p:P&&F?V=(u^f)&1?S:x:V=P?S:F?x:X?p:B?b:-1,!(V<0)&&(s[d]=s[V],s[d+1]=s[V+1],s[d+2]=s[V+2],i[d]=i[V],i[d+2]=i[V+2],i[d+3]=i[V+3],c++)}return c}function zm(t,e=2,n=10,a=0,r=t.h,o=!0){let s=t.w,i=t.h,l=t.aux,c=s*4,f=0;a<0&&(a=0),r>i&&(r=i);for(let u=a;u<r;u++){let h=u>=e&&u<i-e;for(let d=0,m=u*c;d<s;d++,m+=4){let g=l[m];if(g===0)continue;let y=g+n;if(h&&d>=e&&d<s-e){let p=l[m-4];if(p!==0&&p<=y&&(p=l[m+4],p!==0&&p<=y&&(p=l[m-c],p!==0&&p<=y&&(p=l[m+c],p!==0&&p<=y&&(p=l[m-e*4],p!==0&&p<=y&&(p=l[m+e*4],p!==0&&p<=y&&(p=l[m-e*c],p!==0&&p<=y&&(p=l[m+e*c],p!==0&&p<=y&&(p=l[m-c-4],p!==0&&p<=y&&(p=l[m-c+4],p!==0&&p<=y&&(p=l[m+c-4],p!==0&&p<=y&&(p=l[m+c+4],p!==0&&p<=y))))))))))))continue}if(o&&h&&d>=e&&d<s-e){let p=l[m-4],b=1;if(p!==0&&p<=y&&(b++,p=l[m-8],p!==0&&p<=y&&b++),p=l[m+4],p!==0&&p<=y&&(b++,p=l[m+8],p!==0&&p<=y&&b++),b<=2||(p=l[m-c],b=1,p!==0&&p<=y&&(b++,p=l[m-2*c],p!==0&&p<=y&&b++),p=l[m+c],p!==0&&p<=y&&(b++,p=l[m+2*c],p!==0&&p<=y&&b++),b<=2))continue}let M=0,S=0;for(let p=-e;p<=e;p++){let b=u+p;if(!(b<0||b>=i))for(let w=-e;w<=e;w++){if(w===0&&p===0)continue;let E=d+w;if(E<0||E>=s)continue;let P=l[(b*s+E)*4];if(P===0||P>y){let F=1/(w*w+p*p);M+=w*F,S+=p*F}}}let x=Math.sqrt(M*M+S*S);if(x>1e-4){let p=Math.min(1,x/e)/x;l[m+2]=Math.round(M*p*127+128),l[m+3]=Math.round(S*p*127+128),f++}}}return f}function Rm(t,e=1,n=t.h-1){let a=t.w,r=t.h,o=t.albedo,s=t.aux,i=a*4,l=0;e<1&&(e=1),n>r-1&&(n=r-1);for(let c=e;c<n;c++)for(let f=1,u=(c*a+1)*4;f<a-1;f++,u+=4){let h=s[u];if(h===0)continue;let d=o[u],m=o[u+1],g=o[u+2],y=s[u+2],M=s[u+3],S=u-4,x=u+4,p=u-i,b=u+i,w=s[S],E=w!==0&&o[S]===d&&o[S+1]===m&&o[S+2]===g&&(w>h?w-h:h-w)<=Pr;if(E&&s[S+2]===y&&s[S+3]===M)continue;w=s[x];let P=w!==0&&o[x]===d&&o[x+1]===m&&o[x+2]===g&&(w>h?w-h:h-w)<=Pr;if(P&&s[x+2]===y&&s[x+3]===M)continue;w=s[p];let F=w!==0&&o[p]===d&&o[p+1]===m&&o[p+2]===g&&(w>h?w-h:h-w)<=Pr;if(F&&s[p+2]===y&&s[p+3]===M)continue;w=s[b];let X=w!==0&&o[b]===d&&o[b+1]===m&&o[b+2]===g&&(w>h?w-h:h-w)<=Pr;if(X&&s[b+2]===y&&s[b+3]===M||!E&&!P&&!F&&!X)continue;let B=E?s[S+2]<<8|s[S+3]:-1,$=P?s[x+2]<<8|s[x+3]:-2,q=F?s[p+2]<<8|s[p+3]:-3,Z=X?s[b+2]<<8|s[b+3]:-4,et;E&&(B===$||B===q||B===Z)?et=S:P&&($===q||$===Z)?et=x:F&&q===Z?et=p:E&&P?et=(f^c)&1?S:x:et=E?S:P?x:F?p:b,s[u+2]=s[et+2],s[u+3]=s[et+3],l++}return l}function Fm(t){let e=t.aux,n=0;for(let a=0;a<e.length;a+=4)e[a]!==0&&n++;return n}ne();var Rs=.001,Lm={FOCUS_OFFSET_Y:-18,LOOKAHEAD_X:40,LOOKAHEAD_SPEED:110,LOOKAHEAD_EASE_PX:10,LOOKAHEAD_FLIP_TIME:.3,DEADZONE_X:24,AIR_BAND_Y:56,FALL_TRACK_SPEED:220,FALL_LOOK_Y:32,K_X:24,K_Y:5,K_FALL:10,LOOK_HOLD_TIME:.6,LOOK_PAN_Y:64,LOOK_PAN_SPEED:160,ZONE_BLEND_TIME:.4,FRAME_BOTTOM:30,FRAME_TOP:28,FRAME_SIDE:28,ARRIVE_LOOK_Y:0,ARRIVE_HOLD:.5,ARRIVE_EASE:40,LOCK_BLEND_TIME:.6,LOCK_PAN_SPEED:200,SHAKE_MAX_X:6,SHAKE_MAX_Y:4,SHAKE_SPEED:25,SHAKE_RESTART:.1,TRAUMA_DECAY:2,KICK_DECAY:14},Im=Object.freeze(["FOCUS_OFFSET_Y","LOOKAHEAD_X","LOOKAHEAD_SPEED","LOOKAHEAD_EASE_PX","DEADZONE_X","AIR_BAND_Y","FALL_TRACK_SPEED","FALL_LOOK_Y","LOOK_PAN_Y","LOOK_PAN_SPEED","FRAME_BOTTOM","FRAME_TOP","FRAME_SIDE","ARRIVE_LOOK_Y","ARRIVE_EASE","LOCK_PAN_SPEED","SHAKE_MAX_X","SHAKE_MAX_Y"]);function Yu(t={}){let e=Fn(),n=t.viewW??e.w,a=t.viewH??e.h,r={...sr(Lm,Im,t.unit??[n,a]),...t.tuning||{}},o=t.seed??11,s=0,i=0,l=0,c=0,f=0,u=0,h=0,d=NaN,m=0,g=0,y=0,M=0,S=0,x=0,p=0,b=0,w=0,E=0,P=0,F=!1,X=0,B=0,$=n,q=a,Z=[],et=null,V=1,J=r.ZONE_BLEND_TIME,G=0,k=0,_=!1,T=0,R=0,W=0,D=0,N=0,U=0,v=!1,z=0,O=r.LOCK_BLEND_TIME,C=0,tt=0,mt=0,gt=0,St=!1,Et=!1,Mt=0,ot=0,bt=0,nt=0,ut=ft=>{let vt=W+r.FRAME_SIDE-n,At=T-r.FRAME_SIDE;return vt>At?(vt+At)/2:ft<vt?vt:ft>At?At:ft},wt=ft=>{let vt=D+r.FRAME_BOTTOM-a,At=R-r.FRAME_TOP;return vt>At?(vt+At)/2:ft<vt?vt:ft>At?At:ft},_t=(ft,vt,At)=>At<=n?vt+(At-n)/2:qo(ft,vt,vt+At-n),Nt=(ft,vt,At)=>At<=a?vt+(At-a)/2:qo(ft,vt,vt+At-a);function Dt(ft,vt){for(let At=0;At<Z.length;At++){let It=Z[At].rect;if(ft>=It[0]&&ft<It[0]+It[2]&&vt>=It[1]&&vt<It[1]+It[3])return Z[At]}return null}function Vt(ft,vt){let At=Math.floor(ft),It=ft-At;It=It*It*(3-2*It);let Pt=(At&1?-1:1)*(At===0?1:.6+.4*es(At,vt)),Q=(At&1?1:-1)*(At===-1?1:.6+.4*es(At+1,vt));return Pt+(Q-Pt)*It}let H=0,ct=0;function Tt(){let ft=s+l,vt=i+g+y+N;if(et){if(et.type==="camera-offset"&&et.offset)ft+=et.offset[0],vt+=et.offset[1];else if(et.type==="camera-vista"){let Pt=et.rect;ft=et.target?et.target[0]:Pt[0]+Pt[2]/2,vt=et.target?et.target[1]:Pt[1]+Pt[3]/2}}let At=ut(ft-n/2),It=wt(vt-a/2);if(et&&et.type==="camera-lock"){let Pt=et.bounds||et.rect;et.lockX!==!1&&(At=_t(At,Pt[0],Pt[2])),et.lockY!==!1&&(It=Nt(It,Pt[1],Pt[3]))}if(Mt=At,ot=It,z>0){let Pt=z*z*(3-2*z),Q=_t(At,C,tt-C);if(At=v?bt+(Q-bt)*Pt:At+(Q-At)*Pt,St){let Lt=Nt(It,mt,gt-mt);It=v?nt+(Lt-nt)*Pt:It+(Lt-It)*Pt}}H=_t(At,X,$),ct=Nt(It,B,q)}let pt={x:0,y:0,prevX:0,prevY:0,shakeX:0,shakeY:0,viewW:n,viewH:a,trauma:0,shakeEnabled:!0,tuning:r,get cx(){return pt.x+n/2},get cy(){return pt.y+a/2},get baseX(){return x},get baseY(){return p},get lookX(){return l},get lookSide(){return c},get zone(){return et},get locked(){return v},get lockWeight(){return z},get arriveLook(){return N},get window(){return[s-r.DEADZONE_X/2,i-r.AIR_BAND_Y,r.DEADZONE_X,r.AIR_BAND_Y*2]},setBounds(ft,vt,At,It){X=ft,B=vt,$=At,q=It},setZones(ft){Z=(ft||[]).filter(vt=>vt&&typeof vt.type=="string"&&vt.type.startsWith("camera-")&&vt.rect),et=null},setScene(ft){pt.setBounds(0,0,ft.pxW,ft.pxH),pt.setZones(ft.zones??(ft.def&&ft.def.zones)??null),v=!1,z=0,Et=!1,N=0,U=0},setRoom(ft){pt.setScene(ft)},setLock(ft,vt,At){let It=Math.min(ft,vt),Pt=Math.max(ft,vt),Q=!!At&&typeof At.y0=="number"&&typeof At.y1=="number",Lt=Q&&At?Math.min(At.y0,At.y1):0,it=Q&&At?Math.max(At.y0,At.y1):0;v&&It===C&&Pt===tt&&Q===St&&(!Q||Lt===mt&&it===gt)||(C=It,tt=Pt,St=Q,mt=Lt,gt=it,O=At&&typeof At.blend=="number"?Math.max(0,At.blend):r.LOCK_BLEND_TIME,Et=!(At&&typeof At.blend=="number"),bt=x,nt=p,z=0,v=!0,(!_||O<=0)&&(z=1))},clearLock(ft){ft&&typeof ft.blend=="number"?(O=Math.max(0,ft.blend),Et=!1):v&&(O=r.LOCK_BLEND_TIME,Et=!0),v=!1,(!_||O<=0)&&(z=0)},addTrauma(ft){ft>0&&((pt.trauma<=0||ft>=r.SHAKE_RESTART)&&(b=0,w++),pt.trauma=qo(pt.trauma+ft,0,1))},kick(ft,vt){E+=ft,P+=vt},snap(ft,vt){s=ft.x+ft.w/2,i=ft.y+ft.h/2+r.FOCUS_OFFSET_Y,T=ft.x,R=ft.y,W=ft.x+ft.w,D=ft.y+ft.h,l=0,g=0,y=0,M=0,S=0,c=0,f=0,u=0,h=0,d=s,m=0,N=0,U=0;let At=vt||ft.camArrive;At&&((At.dirX>0||At.dirX<0)&&(c=At.dirX>0?1:-1,l=c*(r.LOOKAHEAD_X+r.DEADZONE_X/2)),(At.dirY>0||At.dirY<0)&&(N=(At.dirY>0?1:-1)*r.ARRIVE_LOOK_Y,U=r.ARRIVE_HOLD),ft.camArrive===At&&(ft.camArrive=null)),v&&(z=1),et=Dt(s,i),V=1,Tt(),x=G=H,p=k=ct,E=P=0,pt.x=pt.prevX=x,pt.y=pt.prevY=p,pt.shakeX=pt.shakeY=0,_=!0},place(ft,vt){return s=ft+n/2,i=vt+a/2,l=0,g=0,y=0,M=0,S=0,c=0,f=0,u=0,h=0,d=s,m=0,N=0,U=0,et=null,V=1,x=G=H=_t(ft,X,$),p=k=ct=Nt(vt,B,q),E=P=0,pt.x=pt.prevX=x,pt.y=pt.prevY=p,pt.shakeX=pt.shakeY=0,_=!0,pt},placeCentre(ft,vt){return pt.place(ft-n/2,vt-a/2)},update(ft,vt){_||pt.snap(vt),pt.prevX=pt.x,pt.prevY=pt.y;let At=vt.vx||0,It=vt.vy||0,Pt=vt.x+vt.w/2,Q=vt.y+vt.h/2+r.FOCUS_OFFSET_Y;T=vt.x,R=vt.y,W=vt.x+vt.w,D=vt.y+vt.h;let Lt=r.DEADZONE_X/2;Pt>s+Lt?s=Pt-Lt:Pt<s-Lt&&(s=Pt+Lt);let it=Pt-d;d=Pt,(it!==it||Math.abs(it)>32||vt.camHoldLook)&&(it=0);let K=it>0?1:it<0?-1:0;if(K!==0&&(K!==f&&(f=K,u=0,h=0),u+=it*K,h+=ft,f!==c&&(u>=r.DEADZONE_X||h>=r.LOOKAHEAD_FLIP_TIME-1e-6)&&(c=f,m=0),K===c)){let fe=$o(r.K_X,ft);m=Math.max(m,Math.min(Math.abs(At),200));let se=m*ft*(1-fe)/fe,ve=c*(r.LOOKAHEAD_X+Lt+se),xe=Math.abs(ve-l),We=r.LOOKAHEAD_SPEED*ft,_e=xe>=r.LOOKAHEAD_EASE_PX?We:Math.max(We*.12,We*xe/r.LOOKAHEAD_EASE_PX);l=$r(l,ve,_e)}let Kt=vt.camAnchored!==void 0?vt.camAnchored:!!vt.onGround;if(F=!Kt&&It>r.FALL_TRACK_SPEED&&Q>i,Kt||F?i=Q:Q<i-r.AIR_BAND_Y?i=Q+r.AIR_BAND_Y:Q>i+r.AIR_BAND_Y&&(i=Q-r.AIR_BAND_Y),g=$r(g,F?r.FALL_LOOK_Y:0,120*ft),N!==0&&(Kt&&U>0&&(U-=ft),U<=0&&(N=$r(N,0,r.ARRIVE_EASE*ft))),Et){Et=!1,Tt();let fe=v?bt:Mt,se=v?nt:ot,ve=Math.abs(_t(Mt,C,tt-C)-fe);St&&(ve=Math.max(ve,Math.abs(Nt(ot,mt,gt-mt)-se))),r.LOCK_PAN_SPEED>0&&ve/r.LOCK_PAN_SPEED>O&&(O=ve/r.LOCK_PAN_SPEED)}(v?z<1:z>0)&&(z=O>0?$r(z,v?1:0,ft/O):v?1:0);let te=vt.camLook||0;te!==0&&te===S?M+=ft:(M=0,S=te),y=$r(y,M>=r.LOOK_HOLD_TIME?te*r.LOOK_PAN_Y:0,r.LOOK_PAN_SPEED*ft);let Qt=Dt(Pt,Q);if(Qt!==et){Tt();let fe=V*V*(3-2*V);G+=(H-G)*fe,k+=(ct-k)*fe,J=Qt&&Qt.blend!==void 0?Qt.blend:et&&et.blend!==void 0?et.blend:r.ZONE_BLEND_TIME,et=Qt,V=J>0?0:1}V<1&&(V=Math.min(1,V+ft/J)),Tt();let Zt=V*V*(3-2*V),Ht=G+(H-G)*Zt,oe=k+(ct-k)*Zt;V<1&&z<=0&&!(et&&et.type==="camera-lock")&&(Ht=_t(ut(Ht),X,$),oe=Nt(wt(oe),B,q)),x+=(Ht-x)*$o(r.K_X,ft),p+=(oe-p)*$o(F?r.K_FALL:r.K_Y,ft),Ht-x<Rs&&x-Ht<Rs&&(x=Ht),oe-p<Rs&&p-oe<Rs&&(p=oe),x=_t(x,X,$),p=Nt(p,B,q),pt.shake(ft)},shake(ft){let vt=0,At=0;if(pt.trauma>0){let Pt=b*r.SHAKE_SPEED,Q=w&1?-1:1;vt=r.SHAKE_MAX_X*pt.trauma*Q*Vt(Pt,o+w*7),At=r.SHAKE_MAX_Y*pt.trauma*Vt(Pt-.5,o+57+w*13),pt.trauma=Math.max(0,pt.trauma-r.TRAUMA_DECAY*ft)}b+=ft;let It=$o(r.KICK_DECAY,ft);E-=E*It,P-=P*It,Math.abs(E)<.05&&(E=0),Math.abs(P)<.05&&(P=0),pt.shakeEnabled?(vt+=E,At+=P):vt=At=0,pt.x=x,pt.y=p,pt.shakeX=vt,pt.shakeY=At},interp(ft,vt){return vt.x=pt.prevX+(pt.x-pt.prevX)*ft,vt.y=pt.prevY+(pt.y-pt.prevY)*ft,vt},sees(ft,vt,At,It,Pt=16){return ft+At>pt.x-Pt&&ft<pt.x+n+Pt&&vt+It>pt.y-Pt&&vt<pt.y+a+Pt}};return pt}function Om(t){let e=new Map;return{name:t,register(n,a){e.set(n,a)},get(n){return e.get(n)},has(n){return e.has(n)},types(){return[...e.keys()]},unregister(n){return e.delete(n)},clear(){e.clear()},create(n,...a){let r=e.get(n);if(r===void 0)throw new Error(`${t} registry: unknown type "${n}" (registered: ${[...e.keys()].join(", ")||"none"})`);if(typeof r=="function")return r(...a);if(r&&typeof r.create=="function")return r.create(...a);throw new Error(`${t} registry: "${n}" has no factory`)}}}var CM=Om("entity");on();Yr();var $a=(t,e)=>t[e<=0?0:e>=t.length-1?t.length-1:e|0];function wl(t,e,n){if(n<=0)return t;if(n>=1)return e;let a=t*4096+Math.round(n*4095),r=e,o=Ku.get(r);o||(o=new Map,Ku.set(r,o));let s=o.get(a);if(s===void 0){let i=Za(t),l=Za(e);s=Ho(Go(i[0],l[0],n),Go(i[1],l[1],n),Go(i[2],l[2],n)),o.set(a,s)}return s}var Ku=new Map;var Mi=.05,Is=7,wi=.64,Fs=.94,Zu=.03,gi=1e-9,Ls=["FRONT","HERO","ACTOR","SURFACE","PROP","WALL"],Nm=[{name:"fore",z:.14,parallax:1.1},{name:"near",z:.06,parallax:1.25}],Kn=t=>Math.round(t*1e4)/1e4,bi=t=>typeof t=="number"?Qa(t).map(Kn):[Kn(t[0]),Kn(t[1]),Kn(t[2])],Jr=(t,e,n)=>[Kn(t[0]+(e[0]-t[0])*n),Kn(t[1]+(e[1]-t[1])*n),Kn(t[2]+(e[2]-t[2])*n)],to=t=>.2126*t[0]+.7152*t[1]+.0722*t[2],Dm=t=>t<=.04045?t/12.92:Math.pow((t+.055)/1.055,2.4),Pm=t=>t<=.0031308?t*12.92:1.055*Math.pow(t,1/2.4)-.055,To=Object.freeze({floor:Object.freeze({near:.1,far:.42}),hue:.5,form:.5,keepShade:.5}),Qu=Object.freeze({near:.14,far:.5}),Cm=.18,_i=Object.freeze({sun:Object.freeze({shadowStrength:1,shadowLength:120,farShadowAir:.35,cast:Object.freeze({enabled:!0,dist:160}),cookie:Object.freeze({kind:"cloud",contrast:.34,scale:240,coverage:.6,softness:.5,speed:6,wind:Object.freeze([1,.2]),fps:6,far:0,aspect:1.5,farAspect:3})}),shafts:Object.freeze({enabled:!0,intensity:.6,levels:3,sky:.15,streak:Object.freeze({contrast:.3})})});function Ju(t={}){let e=typeof t.planes=="number"||t.planes==null?Array.from({length:t.planes??3},()=>({})):t.planes,n=e.length;if(n<1||n>Is)throw new Error(`layerStack: 1 to ${Is} background planes (got ${n})`);let a=n<=5?.68:n===6?.66:wi,r=n<=6?.92:Fs,o=[],s=new Map,i=e.map((v,z)=>{let O=Kn(typeof v.z=="number"?v.z:typeof v.depth=="number"?wi+(Fs-wi)*v.depth:n===1?.8:a+(r-a)*z/(n-1)),C=String(v.name??`bg${z+1}`);if(!(O>=wi-gi&&O<=Fs+gi))throw new Error(`layerStack: plane "${C}" z ${O} is outside ${wi} \u2026 ${Fs}`);let tt={name:C.toLowerCase(),band:C.toUpperCase(),z:O,parallax:v.parallax??NaN,haze:v.haze??NaN,color:v.color!=null?bi(v.color):[],hex:0,slot:"bg1",detail:v.detail??NaN,floor:0};return typeof v.floor=="number"&&s.set(tt,v.floor),tt}).sort((v,z)=>v.z-z.z);for(let v=0;v<n;v++){let z=i[v],O=i[v-1];if(O&&z.z-O.z<Mi-gi)throw new Error(`layerStack: planes "${O.name}" (z ${O.z}) and "${z.name}" (z ${z.z}) are closer than ${Mi}`);if(Number.isNaN(z.parallax)&&(z.parallax=Math.min(15,Math.max(1,Math.round((.75-(z.z-.68)*(.5/.24))*16)))/16,O&&z.parallax>=O.parallax&&(z.parallax=Math.max(1/32,O.parallax-1/16))),!(z.parallax>0&&z.parallax<1))throw new Error(`layerStack: plane "${z.name}" parallax must be in (0, 1)`);z.slot=v===0?"bg1":v===1?"bg2":"bg3",Number.isNaN(z.detail)&&(z.detail=Kn(1-.6*(n>1?v/(n-1):.5)))}let l=typeof t.near=="number"||t.near==null?Nm.slice(0,Math.max(0,Math.min(2,t.near??1))):t.near,c=String(t.play??"SURFACE").toUpperCase();if(!Ls.includes(c))throw new Error(`layerStack: play must be one of ${Ls.join(", ")}`);let f={};for(let v of Ls)f[v]=Vo[v];let u=(v,z,O)=>{let C=v.toUpperCase();if(C in f||C==="SKY")throw new Error(`layerStack: layer name "${v}" is taken`);return f[C]={z,parallax:O},C},h=[];for(let v of l){if(!(v.z>0&&v.z<Vo.FRONT.z-Mi+gi&&v.parallax>1))throw new Error(`layerStack: near plane "${v.name}" needs z < 0.25 and parallax > 1`);h.push(u(v.name,v.z,v.parallax))}for(let v of i)h.push(u(v.name,v.z,v.parallax));h.push(c),f.SKY={z:1,parallax:typeof t.sky=="object"&&t.sky.parallax||Vo.SKY.parallax},t.sky&&h.push("SKY");let d=Yo(f),m=Vu(d,h,{play:c});for(let v=1;v<m.length;v++)if(m[v-1].z-m[v].z<Mi-gi)throw new Error(`layerStack: layers "${m[v-1].name}" and "${m[v].name}" are closer than ${Mi} in z`);let g=m.length-1;1+g>Ne&&o.push(`layerStack: ${g} parallax layers, the renderer scrolls ${Ne-1} on their own (MAX_CLS ${Ne}): the farthest will move with the play plane`);let y=typeof t.haze=="string"?{preset:t.haze}:t.haze||{};if(y.preset!=null&&y.preset!=="day")throw new Error(`layerStack: haze preset "${y.preset}" (known: 'day')`);let M=y.preset==="day";for(let v of["color","near"]){let z=y[v];typeof z=="number"&&!Number.isInteger(z)&&o.push(`layerStack: haze.${v} is a COLOUR (0xRRGGBB or linear [r, g, b]); ${z} reads as black. Shares are haze.from / haze.to`)}let S=bi(y.color??[.52,.52,.52]),x=y.near!=null?bi(y.near):Jr([0,0,0],S,.4),p=i[0].z,b=i[n-1].z,w=(v,z)=>{let O=.46;if(n>1&&v<z){let C=Math.sqrt(Math.log(1-v)/Math.log(1-z));O=Math.min(p-.02,Math.max(0,(p-C*b)/(1-C)))}return Kn(O)},E=(v,z)=>Math.min(1,Math.max(0,(v-z)/(1-z))),P=(v,z)=>Math.min(.97,Math.max(.005,Dm(Math.min(1,Math.max(0,v)))/Math.max(z,1e-4))),F=y.floor??(M?To.floor:null),X=F==null?null:typeof F=="number"?{near:F,far:F}:{near:F.near??To.floor.near,far:F.far??To.floor.far},B=Math.min(.97,Math.max(.01,y.to??.7)),$=Math.min(B,Math.max(.005,y.from??B*.34));if(X){let v=to(S),z=v;for(let O=0;O<4;O++){y.to==null&&(B=Math.max(.01,P(X.far,z))),y.from==null&&($=Math.min(B,P(n>1?X.near:X.far,v)));let C=w($,B);v=to(Jr(x,S,E(p,C))),z=to(Jr(x,S,E(b,C)))}}let q=w($,B),Z=v=>E(v,q),et=Kn(-Math.log(1-B)/(2*Z(b)*Z(b))),V=(v,z)=>Kn(-Math.log(1-v)/(2*Z(z)*Z(z))),J={};for(let v=0;v<n;v++){let z=i[v],O=Z(z.z),C=v<2||n===3,tt=s.get(z)??NaN;(!Number.isNaN(z.haze)||z.color.length>0||!Number.isNaN(tt))&&!C&&(o.push(`layerStack: plane "${z.name}" shares the bg3 haze slot with the planes behind bg2: its own haze / color is ignored`),z.haze=NaN,z.color=[],tt=NaN),z.color.length||(z.color=Jr(x,S,O)),z.haze=Kn(Number.isNaN(z.haze)?Number.isNaN(tt)?1-Math.exp(-2*et*O*O):P(tt,to(z.color)):Math.min(.97,Math.max(0,z.haze))),z.hex=S0(z.color),z.floor=Kn(Pm(z.haze*to(z.color))),C&&(J[z.slot]={density:V(z.haze,z.z),color:z.color})}let G={},k=typeof y.keepShade=="number"?Math.min(1,Math.max(0,y.keepShade)):M?To.keepShade:null;if(t.fog!==!1&&(G.fog={...M?{hue:To.hue,form:To.form}:{},...k!=null?{keepShade:k}:{},...t.fog||{},density:et,start:q,near:x,far:S,layers:J}),t.ambient){let v=bi(t.ambient.from),z=bi(t.ambient.to),O=C=>n>1?C/(n-1):1;G.ambient={bg1:Jr(v,z,O(0))},n>1&&(G.ambient.bg2=Jr(v,z,O(1))),n>2&&(G.ambient.bg3=Jr(v,z,(O(2)+1)/2))}let _=v=>{let z=String(v).toUpperCase(),O=d.Z[z];if(typeof O!="number")throw new Error(`layerStack: no layer "${v}"`);return Ls.includes(z)?[d.playMin,d.behind]:[O-Zu,Math.min(1,O+Zu)]},T=(v,z)=>{let O=_(v),C=_(z),tt=O[1]<=C[1]?O:C,mt=tt===O?C:O,gt=(tt[1]+mt[0])/2,St=mt[0]-tt[1]>=.01;return{zNear:Kn(St?tt[1]:gt-.005),zFar:Kn(St?mt[0]:gt+.005)}},R=t.light??(M?"day":!1);if(typeof R=="string"&&R!=="day")throw new Error(`layerStack: light preset "${R}" (known: 'day')`);if(R){let v=typeof R=="object"?R:{},z={};if(v.shadows!==!1){let O={..._i.sun,...v.shadows||{}};for(let C in O)C!=="cookie"&&C!=="cast"&&(z[C]=O[C]);z.cast={..._i.sun.cast,...v.shadows&&v.shadows.cast||{}}}if(v.cookie!==!1&&(z.cookie={..._i.sun.cookie,...v.cookie||{}},z.cookie.wind=[z.cookie.wind[0],z.cookie.wind[1]],z.cookie.far>0&&z.cookie.kind!=="cloud"&&(o.push(`layerStack: light.cookie.far ${z.cookie.far} with a dapple cookie would boil over the planes behind the play plane (not rigid): held at 0. kind: 'cloud' lies in each plane's own px and may`),z.cookie.far=0)),Object.keys(z).length&&(G.sun=z),v.shafts!==!1){let O={..._i.shafts,...v.shafts||{}};O.streak={..._i.shafts.streak,...v.shafts&&v.shafts.streak||{}};let C=n>1?T(i[0].name,i[Math.min(2,n-1)].name):T(c,i[0].name);O.zNear==null&&(O.zNear=C.zNear),O.zFar==null&&(O.zFar=C.zFar),G.shafts=O}}let W=y.limit,D=W===!1?null:typeof W=="number"?{near:W,far:W}:{near:(W&&W.near)??Qu.near,far:(W&&W.far)??Qu.far},N=!1,U=v=>{if(N||!D||t.fog===!1)return"";N=!0;let z=[];for(let C=0;C<n;C++){let tt=i[C],mt=n>1?D.near+(D.far-D.near)*C/(n-1):D.far;tt.floor>mt+.005&&z.push(`${tt.name} ${tt.floor.toFixed(2)} (limit ${mt.toFixed(2)}, haze ${Math.round(tt.haze*100)} %)`)}if(!z.length)return"";let O=`layerStack: ${v}: the haze lifts black to ${z.join(", ")} (sRGB 0..1). Nothing on those planes shows darker, so the picture loses its dark end and reads washed out. Fit the shares to a floor (haze: { preset: 'day', color } or haze.floor: { near, far }), lower haze.from / haze.to, give a plane its own floor, or darken haze.near; haze.limit / haze.daylight: false silence this`;return o.push(O),O};if((y.daylight===!0||M&&y.daylight!==!1)&&U("daylight haze"),!t.quiet)for(let v of o)console.warn(v);return{layers:m,depth:d,env:G,planes:i,warnings:o,tone(v,z,O=.5){let C=i.find(tt=>tt.name===String(v).toLowerCase());return C?wl(z,C.hex,Math.min(1,C.haze*O)):(_(v),z)},between:T,apply(v){let z=v;G.fog&&(z.fog={...z.fog||{},...G.fog}),G.ambient&&(z.ambient={...z.ambient||{},...G.ambient});let O=[],C=gt=>typeof gt=="object"&&gt!==null?JSON.stringify(gt):String(gt),tt=(gt,St,Et,Mt=[])=>{let ot=St&&typeof St=="object"?St:{},bt={...gt,...ot};for(let nt in gt){if(Mt.includes(nt)){bt[nt]=gt[nt]&&typeof gt[nt]=="object"?tt(gt[nt],ot[nt],`${Et}.${nt}`):ot[nt]??gt[nt];continue}ot[nt]!==void 0&&C(ot[nt])!==C(gt[nt])&&O.push(`${Et}.${nt} ${C(ot[nt])} (stack: ${C(gt[nt])})`)}return bt};if(G.sun&&(z.sun=tt(G.sun,z.sun,"sun",["cookie","cast"])),G.shafts&&(z.shafts=tt(G.shafts,z.shafts,"shafts",["streak"])),O.length){let gt=`layerStack.apply: the env's own values are kept where it sets them: ${O.join(", ")}. The stack's light preset does not replace an explicit field; drop it from the env to take the stack's, or pass it to layerStack({ light }) to say it once`;o.includes(gt)||(o.push(gt),t.quiet||console.warn(gt))}let mt=z.sky;if(y.daylight!==!1&&mt&&mt.top&&mt.bottom&&mt.top.length>=3&&mt.bottom.length>=3){let gt=.5*(to(mt.top)+to(mt.bottom))*(typeof mt.gain=="number"?mt.gain:1);if(gt>=Cm){let St=U(`a daylight env (sky luma ${gt.toFixed(2)})`);St&&!t.quiet&&console.warn(St)}}return v}}}on();var JM=Object.freeze([1,.75,.5]);var tw=new Float32Array(2);ne();Ir();_o();ja();var Um=256,cw=Object.freeze(["flat","plane","round","relief"]),fw=Object.freeze(["sphere","dome","cylinder","cylinderX","cone"]),uw=Object.freeze(["courses","boards","panels","tiles","scales","weave","clumps","streaks","cells","grain","marks","none"]),hw=Object.freeze(["move","turn","warp","flow","cycle","flicker"]),dw=Object.freeze(["wind","wave","ripple","noise","pulse","disturb"]),mw=Object.freeze(["mass","opening","accent","light"]),pw=Object.freeze(["wobble","chip","scallop","step"]),th=7,Bm=1.5,eh=.025,nh=.04,ah=12,rh=.7;var ua=t=>typeof t=="number"&&Number.isFinite(t),eo=t=>Array.isArray(t)&&t.length===2&&ua(t[0])&&ua(t[1]),Cr=t=>Number.isInteger(t)&&t>=0&&t<=16777215,zo=t=>ua(t)&&t>=0&&t<=1;function Ea(t){if(!t||typeof t!="object")return null;if(Array.isArray(t.box)&&t.box.length===4&&t.box.every(ua))return t.box.slice();if(Array.isArray(t.outline)&&t.outline.length>=3&&t.outline.every(eo)){let e=1/0,n=1/0,a=-1/0,r=-1/0;for(let o of t.outline)o[0]<e&&(e=o[0]),o[1]<n&&(n=o[1]),o[0]>a&&(a=o[0]),o[1]>r&&(r=o[1]);return[e,n,a-e,r-n]}return null}function gl(t){let e=(t.planes||[]).filter(i=>i&&typeof i.name=="string"&&ua(i.depth)),n=e.find(i=>i.name==="sky")||null,a=e.filter(i=>i!==n),r=a.find(i=>i.depth===0)||null,o=a.filter(i=>i.depth>0).sort((i,l)=>i.depth-l.depth).slice(0,Is),s=a.filter(i=>i.depth<0).sort((i,l)=>l.depth-i.depth).slice(0,2);return{sky:n,play:r,back:o,front:s}}function jm(t){let{sky:e,back:n,front:a}=gl(t),r=n.length?n:[{name:"bg1",depth:.5}],o=r.length,s=r.map((f,u)=>{let h={name:f.name,depth:o===1?.55:.12+.88*u/(o-1)};return ua(f.parallax)&&f.parallax>0&&f.parallax<1&&(h.parallax=f.parallax),h}),i=a.map((f,u)=>({name:f.name,z:u===0?.14:.06,parallax:ua(f.parallax)&&f.parallax>1?f.parallax:u===0?1.1:1.25})),l=t.light&&t.light.haze||{},c={};return Cr(l.color)&&(c.color=l.color),zo(l.to)&&(c.to=Math.min(.97,Math.max(.01,l.to))),zo(l.from)&&(c.from=Math.min(c.to??.7,Math.max(.005,l.from))),{planes:s,near:i,sky:!!e,haze:c,quiet:!0,...t.tones==="seen"?{fog:!1}:{}}}var Os=t=>{let e=t/255;return e<=.04045?e/12.92:Math.pow((e+.055)/1.055,2.4)},So=t=>[Os(t>>16&255),Os(t>>8&255),Os(t&255)];function Eo(t,e){let n=t.material||{},a=Array.isArray(n.ramp)?n.ramp:e[n.ramp];return a&&a.length?a[Math.max(0,Math.min(a.length-1,Number.isInteger(n.body)?n.body:a.length>>1))]:Cr(t.tone)?t.tone:8421504}function Xm(t,e,n,a){if(a[0]=0,a[1]=0,!!t){if(t.kind==="plane")a[1]=-Math.sin((t.pitch||0)*Math.PI/180)*.9,a[0]=-Math.sin((t.yaw||0)*Math.PI/180)*.9;else if(t.kind==="round"){let r=t.of||"sphere",o=t.bands>1?t.bands:5,s=i=>(Math.min(o-1,Math.floor(i*o))+.5)/o*2-1;r!=="cylinderX"&&(a[0]=s(e)*.9),r==="sphere"||r==="cylinderX"?a[1]=s(n)*.9:r==="dome"&&(a[1]=-(1-Math.min(1,Math.floor(n*o)/o))*.9)}}}function bl(t,e={}){if(!t||!eo(t.size))throw new Error("blockoutScene: the plan has no size (run validatePlan)");let n=e.view??[t.size[0],t.size[1]],a=de(n),r=eo(t.scene)?t.scene:t.size,o=Math.max(n[0],Math.round(r[0]/t.size[0]*n[0])),s=Math.max(n[1],Math.round(r[1]/t.size[1]*n[1])),i=Math.min(n[0],n[1]),l=e.seed??t.seed??1,{sky:c,play:f,back:u,front:h}=gl(t);if(!f)throw new Error("blockoutScene: the plan has no play plane (a plane with depth 0)");let d=Ju(jm(t)),m={[f.name]:d.layers.find(H=>H.finish)?.name??"surface"};for(let H of u)m[H.name]=H.name.toLowerCase();u.length||(m.bg1="bg1");for(let H of h)m[H.name]=H.name.toLowerCase();c&&(m.sky="sky");let g=t.palette&&t.palette.ramps||{},y=[...d.warnings],M=(t.shapes||[]).filter(H=>H&&m[H.plane]&&H.shape),S=e.figures===!1?M.filter(H=>H.figure!==!0):M,x=new Map;if(c&&t.tones!=="seen")for(let H of S)Gm(H)&&x.set(H.id,$m(H,g));let p=t.light&&t.light.key&&ua(t.light.key.azimuth)?t.light.key.azimuth*Math.PI/180:null,b=p===null?void 0:[Math.cos(p),-Math.sin(p)],w=[0,0],E={};for(let H of u)E[H.name]=d.planes.find(ct=>ct.name===H.name.toLowerCase())?.detail??1;let P=(H,ct,Tt,pt)=>{let ft=pt.shape,vt=Ea(ft);if(!vt)return;let At=fe=>fe*ct.w,It=fe=>fe*ct.h,Pt=Math.round(At(vt[0])),Q=Math.round(It(vt[1])),Lt=Math.round(At(vt[0]+vt[2])),it=Math.round(It(vt[1]+vt[3])),K=Eo(pt,g),Kt=pt.material||{},te=pt.form||null,Qt=Math.max(1,Lt-Pt),Zt=Math.max(1,it-Q);ct.brush({emis:Kt.emis?Math.round(Kt.emis):0,nx:0,ny:0,mat:Kt.light||0});let oe=te&&(te.kind==="plane"||te.kind==="round")?Vm(ct,Pt,Q,Qt,Zt):null;if(Array.isArray(ft.outline)?ct.poly(ft.outline.map(fe=>[At(fe[0]),It(fe[1])]),K):ft.kind==="ellipse"?ct.ellipse((Pt+Lt)/2,(Q+it)/2,Qt/2,Zt/2,K):ct.rect(Pt,Q,Qt,Zt,K),oe)for(let fe=Math.max(0,Q);fe<Math.min(ct.h,it);fe++)for(let se=Math.max(0,Pt);se<Math.min(ct.w,Lt);se++){let ve=(fe*ct.w+se)*4,xe=((fe-Q)*Qt+(se-Pt))*4;ct.aux[ve]===0||(ct.albedo[ve]<<16|ct.albedo[ve+1]<<8|ct.albedo[ve+2])!==K||oe[xe+3]!==0&&(oe[xe]<<16|oe[xe+1]<<8|oe[xe+2])===K||(Xm(te,(se-Pt+.5)/Qt,(fe-Q+.5)/Zt,w),ct.setNormal(se,fe,w[0],w[1]))}},F=[],X=[...c?[c]:[],...u.slice().reverse(),f,...h];for(let H of X){let ct=m[H.name],Tt=S.filter(pt=>pt.plane===H.name);Tt.length&&(Tt.sort((pt,ft)=>{let vt=Ea(pt.shape),At=Ea(ft.shape);return(At?At[2]*At[3]:0)-(vt?vt[2]*vt[3]:0)}),F.push({name:`plan:${H.name}`,paint:pt=>{let ft=pt.layers[ct];if(!ft){pt.warn(`blockout: no layer "${ct}" for plane "${H.name}"`);return}let vt=pt.defs[ct],At=H===f||h.includes(H),It=[0,0,ft.w,ft.h];for(let Pt of Tt){let Q=Pt.material||{},it=(Pt.role==="light"||Pt.role==="opening"||Q.emis>0||Pt.figure===!0)&&Q.cast!=="none"?{...Q,cast:"none"}:Q;ft.brush({z:vt.z,occ:At?it.cast==="slab"?255:it.cast==="form"?Ba:0:0,emis:0,nx:0,ny:0});let K=x.get(Pt.id);if(K){Hm(ft,Ea(Pt.shape),K,i,l);continue}if(e.paint)try{let Kt=e.paint,te={short:i,seed:l+F.length*131+Tt.indexOf(Pt)},Qt=Kt.shapeOf(Pt.shape,It,te),Zt=Kt.formOf(Pt.form||{kind:"flat"},It,{...te,shape:Qt,light:b}),Ht=Kt.materialOf(it.ramp!=null?it:{...it,ramp:[Eo(Pt,g)]},g,{...te,detail:E[H.name]});Kt.paintSurface(ft,Qt,Zt,Ht,{z:vt.z,ztest:!1});continue}catch(Kt){pt.warn(`blockout: shape "${Pt.id}" fell back to a flat fill (${Kt.message})`)}P(pt,ft,ct,Pt)}ft.brush({z:vt.z,occ:0,emis:0,nx:0,ny:0,mat:0})}}))}let B=t.light||{},$=B.key||null,q={};if($&&ua($.azimuth)){let H=Tt=>Math.round(Tt*1e4)/1e4,ct=Z0({azimuth:$.azimuth,elevation:ua($.elevation)?$.elevation:45,behind:!!$.behind,color:So(Cr($.color)?$.color:16777215).map(H),intensity:ua($.intensity)?$.intensity:1,unit:a});q.sun=ct.sun,ct.rim&&(q.rim=ct.rim)}if(B.fill&&zo(B.fill.near)&&zo(B.fill.far)){let H=Cr(B.haze&&B.haze.color)?So(B.haze.color):[1,1,1],ct=Math.max(H[0],H[1],H[2],.001),Tt=pt=>H.map(ft=>Math.round(Os(pt*255)*(.5+.5*(ft/ct))*1e4)/1e4);q.ambient={near:Tt(B.fill.near),far:Tt(B.fill.far)}}let Z=c?S.filter(H=>H.plane==="sky"):[];if(Z.length){let H=Z.slice().sort((pt,ft)=>(Ea(pt.shape)||[0,0])[1]-(Ea(ft.shape)||[0,0])[1]),ct=x.get(H[0].id),Tt=x.get(H[H.length-1].id);q.sky={top:So(ct?ct[0]:Eo(H[0],g)),bottom:So(Tt?Tt[Tt.length-1]:Eo(H[H.length-1],g))}}let et={};for(let H of d.layers){let ct=Array.isArray(H.parallax)?H.parallax:[H.parallax,H.parallax];et[H.name]=[Math.round(n[0]+(o-n[0])*ct[0]),Math.round(n[1]+(s-n[1])*ct[1])]}let V=H=>(et[H]||[o,s])[0],J=H=>(et[H]||[o,s])[1],G=(H,ct,Tt,pt)=>{let ft=0,vt=1/0,At=V(m[H.plane]),It=J(m[H.plane]);for(let Pt of S){let Q=Pt.material&&Pt.material.emis,Lt=Pt.plane===H.plane&&Q>0?Ea(Pt.shape):null;if(!Lt)continue;let it=Math.max(Lt[0]*At-ct,0,ct-(Lt[0]+Lt[2])*At),K=Math.max(Lt[1]*It-Tt,0,Tt-(Lt[1]+Lt[3])*It),Kt=Math.hypot(it,K);Kt<=pt&&Kt<vt&&(vt=Kt,ft=Math.round(Q))}return ft},k=(B.lamps||[]).filter(H=>m[H.plane]&&ua(H.x)&&ua(H.y)).map(H=>{let ct=Math.round(H.x*V(m[H.plane])),Tt=Math.round(H.y*J(m[H.plane])),pt=Math.max(2,Math.round((H.radius||.15)*i)),ft=G(H,ct,Tt,pt);return{x:ct,y:Tt,layer:m[H.plane],color:Cr(H.color)?H.color:16777215,radius:pt,...ft?{emis:ft}:{}}}),_=(B.mirrors||[]).filter(H=>m[H.plane]&&ua(H.line)).map(H=>({axis:H.axis==="x"?"x":"y",line:Math.round(H.line*(H.axis==="x"?V(m[H.plane]):J(m[H.plane]))),layer:m[H.plane]})),T=(H,ct="")=>{let Tt=ct?V(ct):o,pt=ct?J(ct):s;return[Math.round(H[0]*Tt),Math.round(H[1]*pt),Math.max(1,Math.round(H[2]*Tt)),Math.max(1,Math.round(H[3]*pt))]},R=new Map(S.map(H=>[H.id,H])),W=(t.motion||[]).filter(H=>R.has(H.shape)).map(H=>{let ct=R.get(H.shape);return{shape:H.shape,layer:m[ct.plane],op:H.op,field:H.field??null,amp:Math.max(1,Math.round((H.amp??.006)*i)),period:H.period??null,box:T(Ea(ct.shape)||[0,0,1,1],m[ct.plane])}}),D=(t.regions||[]).filter(H=>H&&Array.isArray(H.box)).map(H=>({name:H.name,shape:H.shape??null,box:T(H.box)})),N=M.filter(H=>H.figure===!0&&Ea(H.shape)).map(H=>({id:H.id,layer:m[H.plane],box:T(Ea(H.shape),m[H.plane])})),U=new Set;for(let H of t.palette&&t.palette.colors||[])Cr(H)&&U.add(H);for(let H of Object.values(g))if(Array.isArray(H))for(let ct of H)Cr(ct)&&U.add(ct);for(let H of x.values())for(let ct of H)U.add(ct);let v=Um-Math.max(0,e.spare??40),z=q.ambient||{near:[.1,.1,.1],far:[.1,.1,.1]},O=q.sun?q.sun.color.map(H=>H*(q.sun.intensity??1)*1.75):null,C=new Map(d.planes.map(H=>[H.name,H])),tt=new Map,mt=[],gt=[],St=[],Et=new Set,Mt=[0,0,0],ot=(H,ct,Tt,pt,ft,vt)=>{let At=`${ct}|${Tt}|${pt}|${ft?ft.haze:0}|${vt}`;if(Et.has(At))return;Et.add(At);let It=O?ah:1,Pt=pt?ah:1;for(let Q of ct){let Lt=So(Q);for(let it=0;it<It;it++)for(let K=0;K<Pt;K++){let Kt=It>1?(it/(It-1))**3:0,te=Pt>1?(K/(Pt-1))**3:0,Qt=0;for(let oe=0;oe<3;oe++)Mt[oe]=Lt[oe]*(Tt[oe]+(O?O[oe]*Kt:0)+(pt?pt[oe]*te:0)),Mt[oe]>Qt&&(Qt=Mt[oe]);if(Qt>rh)for(let oe=0;oe<3;oe++)Mt[oe]*=rh/Qt;if(ft)for(let oe=0;oe<3;oe++)Mt[oe]+=(ft.color[oe]-Mt[oe])*ft.haze;let Zt=B0(Mt),Ht=tt.get(Zt);Ht===void 0?(tt.set(Zt,mt.length),mt.push(Zt),gt.push(vt),St.push(H)):gt[Ht]<vt&&(gt[Ht]=vt,St[Ht]=H)}}};for(let H of S){let ct=H.material||{},Tt=H.plane,pt=m[Tt],ft=Ea(H.shape);if(Tt==="sky"||!ft||ct.light&&ct.light.unlit||ct.emis>0||h.some(Ht=>Ht.name===Tt))continue;let vt=Array.isArray(ct.ramp)?ct.ramp:g[ct.ramp],At=vt?Math.max(0,Math.min(vt.length-1,Number.isInteger(ct.body)?ct.body:vt.length>>1)):0,It=vt&&vt.length?vt.slice(Math.max(0,At-2),At+3).filter(Cr):[Eo(H,g)];if(!It.length)continue;let Pt=Tt===f.name?null:C.get(pt),Q=Pt&&t.tones!=="seen"&&Pt.haze>0?Pt:null,Lt=(Tt===f.name?1:.7)*(ft[2]*ft[3]<.01?.8:1),it=Tt===f.name?z.near:z.far,[K,Kt,te,Qt]=T(ft,pt),Zt=!1;for(let Ht of k){if(Ht.layer!==pt)continue;let oe=Math.max(K-Ht.x,0,Ht.x-(K+te)),fe=Math.max(Kt-Ht.y,0,Ht.y-(Kt+Qt));oe*oe+fe*fe>=Ht.radius*Ht.radius||(Zt=!0,ot(H.id,It,it,So(Ht.color).map(se=>se*Bm),Q,Lt))}Zt||ot(H.id,It,it,null,Q,Lt)}let bt=mt.length,nt=new Float64Array(bt),ut=new Float64Array(bt),wt=new Float64Array(bt),_t=new Float64Array(bt).fill(1/0);for(let H=0;H<bt;H++){let ct=Za(mt[H]);nt[H]=ct[0],ut[H]=ct[1],wt[H]=ct[2]}let Nt=H=>{let ct=Za(H);for(let Tt=0;Tt<bt;Tt++){let pt=(nt[Tt]-ct[0])**2+(ut[Tt]-ct[1])**2+(wt[Tt]-ct[2])**2;pt<_t[Tt]&&(_t[Tt]=pt)}};for(let H of U)Nt(H);for(;;){let H=-1,ct=eh*eh;for(let Tt=0;Tt<bt;Tt++){let pt=_t[Tt]*gt[Tt]*gt[Tt];pt>ct&&(ct=pt,H=Tt)}if(H<0)break;if(U.size>=v){let Tt=0,pt=-1;for(let ft=0;ft<bt;ft++)_t[ft]>Tt&&(Tt=_t[ft],pt=ft);Math.sqrt(Tt)>nh&&y.push(`blockout: the palette is full (${U.size} of ${v} colours): a lit tone of shape "${St[pt]}" is left ${Math.sqrt(Tt).toFixed(3)} (Oklab) from its nearest entry, far enough to snap to another hue (${nh} at most); merge ramps in the plan or lower \`spare\``);break}U.add(mt[H]),Nt(mt[H])}let{start:Dt,first:Vt}=qm(t,n);return{stack:d,stages:F,size:[o,s],view:n,seed:l,env:q,key:$,layerOf:m,layerBox:et,lamps:k,mirrors:_,motion:W,regions:D,figures:N,colors:[...U],start:Dt,first:Vt,warnings:y}}function qm(t,e){let n=e??t.size,a=eo(t.scene)?t.scene:t.size,r=Math.max(n[0],Math.round(a[0]/t.size[0]*n[0])),o=Math.max(n[1],Math.round(a[1]/t.size[1]*n[1])),s=eo(t.start)&&zo(t.start[0])&&zo(t.start[1]),i=s?t.start:[0,1],l=Math.max(0,Math.min(r-n[0],Math.round(i[0]*r-n[0]/2))),c=Math.max(0,Math.min(o-n[1],Math.round(i[1]*o-n[1]/2)));return{size:[r,o],start:s?[Math.round(i[0]*r),Math.round(i[1]*o)]:[l+(n[0]>>1),c+(n[1]>>1)],first:[l,c,n[0],n[1]]}}function Gm(t){let e=t.shape,n=t.material||{};return t.plane==="sky"&&e&&Array.isArray(e.box)&&e.kind!=="ellipse"&&!e.edge&&!(n.emis>0)&&(!t.form||t.form.kind==="flat")&&(!n.pattern||n.pattern.kind==="none")}function $m(t,e){let n=t.material||{},a=Array.isArray(n.ramp)?n.ramp:e[n.ramp],r=Eo(t,e);if(!a||a.length<2)return[r];let o=a.length,s=Math.max(0,Math.min(o-1,Number.isInteger(n.body)?n.body:o>>1)),i=Za(r),l=Za(a[Math.max(0,s-1)]),c=Za(a[Math.min(o-1,s+1)]),f=[];for(let u=0;u<th;u++){let h=u/(th-1)*2-1,d=h<0?l:c,m=Math.abs(h)*.6,g=Ho(i[0]+(d[0]-i[0])*m,i[1]+(d[1]-i[1])*m,i[2]+(d[2]-i[2])*m);f[f.length-1]!==g&&f.push(g)}return f}function Hm(t,e,n,a,r){let o=Math.max(0,Math.round(e[0]*t.w)),s=Math.min(t.w,Math.round((e[0]+e[2])*t.w)),i=Math.max(0,Math.round(e[1]*t.h)),l=Math.min(t.h,Math.round((e[1]+e[3])*t.h)),c=n.length;if(c<2||l-i<c*3){t.rect(o,i,s-o,l-i,n[c>>1]);return}let f=(l-i)/c,u=Math.min(f*.3,a*.02),h=2*Math.PI/(a*1.3),d=r%97*.37;for(let m=o;m<s;m++){let g=i;for(let y=0;y<c;y++){let M=Math.sin(m*h+y*1.7+d)+.5*Math.sin(m*h*2.3+y*2.9+d),S=y===c-1?l:Math.max(g,Math.min(l,Math.round(i+f*(y+1)+u*M)+(m+y&1)));S>g&&t.rect(m,g,1,S-g,n[y]),g=S}}}function oh(t,e,n={}){if(!t||!eo(t.size))throw new Error("planGrid: the plan has no size (run validatePlan)");let a=e??t.size,r=eo(t.scene)?t.scene:t.size,o=Math.max(a[0],Math.round(r[0]/t.size[0]*a[0])),s=Math.max(a[1],Math.round(r[1]/t.size[1]*a[1])),i=Math.ceil(o/8),l=Math.ceil(s/8),{play:c}=gl(t),f=Array.from({length:l},()=>new Array(i).fill("."));for(let h of t.shapes||[]){let d=h&&h.material,m=h&&Ea(h.shape);if(!m||!c||h.plane!==c.name||!d||d.cast!=="slab"||h.role==="light"||h.role==="opening"||h.figure===!0)continue;let g=h.shape,y=Math.max(0,Math.round(m[0]*o/8)),M=Math.max(0,Math.round(m[1]*s/8)),S=Math.min(i,Math.max(y+1,Math.round((m[0]+m[2])*o/8))),x=Math.min(l,Math.max(M+1,Math.round((m[1]+m[3])*s/8)));for(let p=M;p<x;p++)for(let b=y;b<S;b++){let w=(b+.5)*8/o,E=(p+.5)*8/s;(Array.isArray(g.outline)?Wm(g.outline,w,E):g.kind!=="ellipse"||((w-m[0]-m[2]/2)/(m[2]/2))**2+((E-m[1]-m[3]/2)/(m[3]/2))**2<=1)&&(f[p][b]="#")}}let u=Math.max(0,Math.min(i>>2,Math.round(n.ends??0)));for(let h=0;h<l;h++)for(let d=0;d<u;d++)f[h][d]="#",f[h][i-1-d]="#";if(n.slopes){let h=(d,m)=>d<0||d>=i||m<0||m>=l?"#":f[m][d];for(let d=1;d<l-1;d++)for(let m=1;m<i-1;m++)h(m,d)!=="."||h(m,d+1)!=="#"||h(m,d-1)!=="."||(h(m+1,d)==="#"&&h(m+1,d-1)==="."&&h(m-1,d)==="."?f[d][m]="/":h(m-1,d)==="#"&&h(m-1,d-1)==="."&&h(m+1,d)==="."&&(f[d][m]="\\"))}return yl(f.map(h=>h.join("")),{"/":[Re.SLOPE_R,1],"\\":[Re.SLOPE_L,1]},{seed:t.seed??1})}function Wm(t,e,n){let a=!1;for(let r=0,o=t.length-1;r<t.length;o=r++){let s=t[r],i=t[o];s[1]>n!=i[1]>n&&e<(i[0]-s[0])*(n-s[1])/(i[1]-s[1])+s[0]&&(a=!a)}return a}function Vm(t,e,n,a,r){let o=new Uint8Array(a*r*4);for(let s=0;s<r;s++)for(let i=0;i<a;i++){let l=e+i,c=n+s;if(l<0||c<0||l>=t.w||c>=t.h)continue;let f=(c*t.w+l)*4,u=(s*a+i)*4;o[u]=t.albedo[f],o[u+1]=t.albedo[f+1],o[u+2]=t.albedo[f+2],o[u+3]=t.aux[f]}return o}ne();ne();function ih(t,e,n,a){return n=Math.max(0,Math.round(n)),a=Math.max(0,Math.round(a)),{x:Math.round(t),y:Math.round(e),w:n,h:a,m:new Uint8Array(n*a),f:null}}function ba(t,e,n,a){let r=ih(t,e,n,a);return r.m.fill(1),r}function Ns(t,e,n,a,r){let o=ih(t,e,n,a);for(let s=0;s<o.h;s++)for(let i=0;i<o.w;i++){let l=r(o.x+i,o.y+s);o.m[s*o.w+i]=l>0?l>=255?255:l<1?1:l|0:0}return o}function sh(t,e,n,a=0,r=0){if(t.length<(e|0)*(n|0))throw new Error(`shapeMask: mask has ${t.length} px, needs ${(e|0)*(n|0)}`);return{x:Math.round(a),y:Math.round(r),w:e|0,h:n|0,m:t,f:null}}function lh(t,e,n){let a=e-t.x,r=n-t.y;return a>=0&&r>=0&&a<t.w&&r<t.h?t.m[r*t.w+a]:0}function ch(t){if(t.f)return t.f;let e=t.w,n=t.h,a=e*n,r=t.m,o=new Uint16Array(a),s=6e4;for(let m=0;m<a;m++)o[m]=r[m]?s:0;let i=(m,g)=>m<0||g<0||m>=e||g>=n?0:o[g*e+m];for(let m=0;m<n;m++)for(let g=0;g<e;g++){let y=m*e+g;if(!o[y])continue;let M=Math.min(i(g-1,m)+3,i(g,m-1)+3,i(g-1,m-1)+4,i(g+1,m-1)+4);M<o[y]&&(o[y]=M)}let l=0,c=new Uint8Array(a);for(let m=n-1;m>=0;m--)for(let g=e-1;g>=0;g--){let y=m*e+g;if(!o[y])continue;let M=Math.min(i(g+1,m)+3,i(g,m+1)+3,i(g+1,m+1)+4,i(g-1,m+1)+4);M<o[y]&&(o[y]=M);let S=Math.min(255,Math.max(1,Math.round(o[y]/3)));c[y]=S,S>l&&(l=S)}let f=new Uint8Array(a),u=new Uint8Array(a),h=new Uint8Array(a),d=new Uint8Array(a);for(let m=0;m<n;m++)for(let g=0;g<e;g++){let y=m*e+g;r[y]&&(f[y]=Math.min(255,(m>0?f[y-e]:0)+1),h[y]=Math.min(255,(g>0?h[y-1]:0)+1))}for(let m=n-1;m>=0;m--)for(let g=e-1;g>=0;g--){let y=m*e+g;r[y]&&(u[y]=Math.min(255,(m<n-1?u[y+e]:0)+1),d[y]=Math.min(255,(g<e-1?d[y+1]:0)+1))}return t.f={dist:c,raw:o,up:f,dn:u,lf:h,rt:d,max:l},t.f}function fh(t){let e=ch(t),n=t.w,a=t.h,r=n*a,o=new Uint8Array(r);for(let h=0;h<r;h++)o[h]=t.m[h];let s=new Uint16Array(r);for(let h=0;h<r;h++)s[h]=o[h]?0:6e4;let i=(h,d)=>h<0||d<0||h>=n||d>=a?6e4:s[d*n+h];for(let h=0;h<a;h++)for(let d=0;d<n;d++){let m=h*n+d;s[m]&&(s[m]=Math.min(s[m],i(d-1,h)+3,i(d,h-1)+3,i(d-1,h-1)+4,i(d+1,h-1)+4))}let l=new Uint8Array(r);for(let h=a-1;h>=0;h--)for(let d=n-1;d>=0;d--){let m=h*n+d;s[m]&&(s[m]=Math.min(s[m],i(d+1,h)+3,i(d,h+1)+3,i(d+1,h+1)+4,i(d-1,h+1)+4),l[m]=Math.min(255,Math.max(1,Math.round(s[m]/3))))}let c=Math.ceil(n/4),f=Math.ceil(a/4),u=new Uint8Array(c*f);return{w:n,h:a,tw:c,th:f,solid:o,back:new Uint8Array(r),backTile:u,dist:e.dist,distOut:l,up:e.up,dn:e.dn,lf:e.lf,rt:e.rt,skyTile:new Float32Array(c*f).fill(1),roofTile:u,roofed:()=>0,sky:()=>1,tops:[],undersides:[],walls:[],slopes:[],ladders:[],corners:[],solidAt:(h,d)=>h<0||d<0||h>=n||d>=a?0:o[d*n+h],distAt:(h,d)=>h<0||d<0||h>=n||d>=a?0:e.dist[d*n+h]}}ne();ja();ne();ne();ja();ne();var _l=()=>({joint:0,corner:0,id:0,lx:0,ly:0,w:0,h:0,cx:0,cy:0,row:0,tall:0});function vl(t={}){let e=de(t.unit),n=t.courses&&t.courses.length?t.courses.slice():[8,7,9,8,7,9].map(V=>e.px(V,2)),a=n.length,r=new Int32Array(a+1);for(let V=0;V<a;V++)r[V+1]=r[V]+n[V];let o=r[a],s=Math.max(4,t.joint??e.px(18)),i=Math.max(0,Math.min(s/2-1,t.jitter??e.px(5))),l=t.tall??.27,c=t.seed??0,f=t.chamfer!==!1,u=Math.max(1,t.mortar??1),h=_l(),d=0,m=0,g=0,y=1,M=0,S=1,x=0,p=0,b=0,w=0,E=0,P=0,F=0,X=0,B=(V,J)=>V*s+Math.round((ie(V,J,c+1)-.5)*2*i),$=V=>ie(V,17,c)*s|0,q=(V,J)=>{let G=$(J),k=V+G,_=Math.floor(k/s),T=B(_,J),R=B(_+1,J);k<T?(_--,R=T,T=B(_,J)):k>=R&&(_++,T=R,R=B(_+1,J)),d=_,m=T-G,g=R-G},Z=(V,J)=>l>0&&ie(V,J,c+3)<l;function et(V,J){if(V=Math.floor(V),J=Math.floor(J),V<y||V>=M||J<S||J>=x){let D=Math.floor(J/o),N=J-D*o,U=a-1;for(;N<r[U];)U--;let v=D*a+U,z=D*o+r[U],O,C,tt=z,mt=n[U],gt,St=v,Et=0;if((v&1)===0)q(V,v),O=m,C=g,gt=d,Z(d,v)&&(Et=1,mt+=n[(U+1)%a]);else{q(V,v-1);let Mt=d,ot=m,bt=g;if(Z(Mt,v-1)){Et=1,O=ot,C=bt,gt=Mt,St=v-1;let nt=n[(U-1+a)%a];tt=z-nt,mt+=nt}else{q(V,v),O=m,C=g,gt=d;let nt=$(v-1),ut=Mt,wt=ot;for(;wt>O;){if(ut--,Z(ut,v-1)){O=wt;break}wt=B(ut,v-1)-nt}for(ut=Mt,wt=bt;wt<C;){if(ut++,Z(ut,v-1)){C=wt;break}wt=B(ut+1,v-1)-nt}}}y=O,M=C,S=tt,x=tt+mt,E=O,P=tt,F=C-O,X=mt,p=ie(gt,St,c+2),b=St,w=Et}let G=V-E,k=J-P,_=F,T=X,R=G<u||k<u||_<4?1:0,W=0;return!R&&f&&_>=6&&(G===u||G===_-1)&&(k===u||k===T-1)&&(R=1,W=1),h.joint=R,h.corner=W,h.id=p,h.lx=G,h.ly=k,h.w=_,h.h=T,h.cx=E+_/2,h.cy=P+T/2,h.row=b,h.tall=w,h}return{at:et,cell:h,period:o}}function uh(t={}){let e=de(t.unit),n=Math.max(2,t.width??e.px(5)),a=Math.max(6,t.length??e.px(34)),r=t.jitter??.45,o=t.gap??1,s=t.seed??0,i=t.nails!==!1,l={..._l(),nail:0},c=1e9,f=1,u=0,h=0,d=(g,y)=>Math.round(y*a+(ie(y,g,s+5)-.5)*a*r)+(ie(g,9,s)*a|0);function m(g,y){g=Math.floor(g),y=Math.floor(y);let M=Math.floor(y/n),S=y-M*n;if(M!==c||g<f||g>=u){let b=Math.floor((g-(ie(M,9,s)*a|0))/a),w=d(M,b),E=d(M,b+1);for(;g<w;)b--,E=w,w=d(M,b);for(;g>=E;)b++,w=E,E=d(M,b+1);c=M,f=w,u=E,h=ie(b,M,s+7)}let x=g-f,p=u-f;return l.joint=o>0&&S<o||x===0?1:0,l.corner=0,l.nail=i&&!l.joint&&n>=4&&(x===2||x===p-3)&&S===n+o>>1?1:0,l.nail&&ie(c,f,s+8)<.4&&(l.nail=0),l.id=h,l.lx=x,l.ly=S,l.w=p,l.h=n,l.cx=f+p/2,l.cy=M*n+n/2,l.row=M,l.tall=0,l}return{at:m,cell:l}}function hh(t={}){let e=de(t.unit),n=Math.max(3,t.w??e.px(24)),a=Math.max(3,t.h??e.px(16)),r=t.offset??0,o=t.jitter??0,s=t.seam??1,i=t.bevel??0,l=t.rivet??0,c=t.seed??0,f={..._l(),edge:0,rivet:0},u=(d,m)=>d*n+Math.round((m&1)*r*n)+(o>0?Math.round((ie(d,m,c+1)-.5)*o*n):0);function h(d,m){d=Math.floor(d),m=Math.floor(m);let g=Math.floor(m/a),y=m-g*a,M=Math.floor((d-Math.round((g&1)*r*n))/n),S=u(M,g),x=u(M+1,g);for(;d<S;)M--,x=S,S=u(M,g);for(;d>=x;)M++,S=x,x=u(M+1,g);let p=d-S,b=x-S;if(f.joint=p<s||y<s?1:0,f.corner=0,f.edge=0,!f.joint&&i>0&&(p<s+i||y<s+i?f.edge=1:(p>=b-i||y>=a-i)&&(f.edge=-1)),f.rivet=0,!f.joint&&l>0&&b>2*l+4&&a>2*l+2){let w=p===s+l||p===s+l+1||p===b-l-1||p===b-l-2,E=y===s+l||y===a-l-1;w&&E&&(f.rivet=1)}return f.id=ie(M,g,c+2),f.lx=p,f.ly=y,f.w=b,f.h=a,f.cx=S+b/2,f.cy=g*a+a/2,f.row=g,f.tall=0,f}return{at:h,cell:f}}function dh(t,e,n,a={}){let r=a.freq??.022/$e(),o=Math.max(.1,a.aspect??2.5),s=Math.sqrt(o),i=Qe(t*r/s,e*r*s,n+61);return i>1-(a.up??.3)?1:i<(a.down??.1)?-1:0}var Xe={dz:0,nx:0,ny:0,emis:-1},ha=3,no=(t,e,n,a)=>n/t.du<ha||a/t.dv<ha||(e.detail??1)<.34,vi=(t,e,n)=>t.du>e||t.dv>n,za=(t,e,n,a)=>n>1&&t+(e-Math.floor(e))+n>=a+1;function Ai(t,e,n,a,r,o,s){let i=1;for(;n*i<2*ha*a&&i<1024;)i*=2;let l=n*i,c=(Math.floor(t/l)+.5)*l;return s?wr(e,c,r,o,.4,l):wr(c,e,r,o,2.5,l)}var Xn=Object.freeze({courses:Object.freeze([18,8]),boards:Object.freeze([34,5]),panels:Object.freeze([24,16]),tiles:Object.freeze([12,12]),scales:Object.freeze([10,8]),weave:Object.freeze([6,6]),clumps:Object.freeze([11,8]),streaks:Object.freeze([70,5]),cells:Object.freeze([17,28]),grain:Object.freeze([38,10])});function Mr(t,e,n){if(typeof t=="number"){let a=Math.max(2,t),r=a/Math.min(e,n);return[Math.max(2,Math.round(e*r)),Math.max(2,Math.round(n*r))]}return t&&t.length>=2?[Math.max(2,t[0]),Math.max(2,t[1])]:[e,n]}var ki={up:.3,down:.1,freq:.022,aspect:2.5},Ti={cell:8,aspect:1.4,gap:.14,lightY:-1},Ds={fx:.014,fy:.2,amount:.3},Ps={size:[17,28],shear:.35},Cs={big:1,bigFreq:.016,mid:1,cell:7,small:.035,course:10,run:38,align:"rows",grain:1},Ym={big:1,bigFreq:.016,mid:0,small:0,course:10,run:38,align:"rows",grain:1};function Ro(t,e={}){let n=de(e.unit),a=e.seed??0,r=e.step??-1,o=e.relief??2,s=Math.max(1,e.joint??1),i=e.along==="v";switch(t){case"none":return Km;case"courses":{let[l,c]=Mr(e.cell,n.px(Xn.courses[0]),n.px(Xn.courses[1])),f=Math.round(c),u={courses:f>=6?[f,f-1,f+1]:[f],joint:l,jitter:(e.jitter??.28)*l,tall:f>=4?e.tall??.2:0,mortar:s,seed:a},h=vl(u),d=[],m=g=>d[g]||(d[g]=vl({...u,joint:l*g,jitter:u.jitter*g,tall:0}));return(g,y)=>{let M=l/g.du,S=c/g.dv,x=S>ha?S:ha;if(M<x&&S>=ha&&(y.detail??1)>=.34){let w=2;for(;w<8&&M*w<x;)w*=2;let E=m(M*w<x?1024:w).at(Math.floor(g.u),Math.floor(g.v));return M*w<x?E.ly<s||za(E.ly,g.v,g.dv,E.h)?(Xe.dz=o,r):Ai(g.u,E.cy,l,g.du,a,y):E.joint||za(E.lx,g.u,g.du,E.w)||za(E.ly,g.v,g.dv,E.h)?(Xe.dz=o,r):wr(E.cx,E.cy,a,y,2.5,l*w)}let p=h.at(Math.floor(g.u),Math.floor(g.v)),b=wr(p.cx,p.cy,a,y,2.5,l);return no(g,y,l,c)?vi(g,l,c)?0:b:p.joint||za(p.lx,g.u,g.du,p.w)||za(p.ly,g.v,g.dv,p.h)?(Xe.dz=o,r):b}}case"boards":{let[l,c]=Mr(e.cell,n.px(Xn.boards[0]),n.px(Xn.boards[1])),f=uh({width:Math.round(c),length:l,jitter:e.jitter??.45,gap:s,nails:!!e.nails,seed:a});return(u,h)=>{let d=i?u.v:u.u,m=i?u.u:u.v,g=i?u.dv:u.du,y=i?u.du:u.dv,M=f.at(Math.floor(d),Math.floor(m)),S=wr(i?M.cy:M.cx,i?M.cx:M.cy,a,h,i?.4:2.5,l);return l/g<ha&&c/y>=ha&&(h.detail??1)>=.34?s>0&&M.ly<s||za(M.ly,m,y,M.h)?(Xe.dz=o,r):Ai(d,M.cy,l,g,a,h,i):l/g<ha||c/y<ha||(h.detail??1)<.34?g>l||y>c?0:S:M.joint||za(M.lx,d,g,M.w)||za(M.ly,m,y,M.h)?(Xe.dz=o,r):M.nail?-1:S}}case"tiles":case"panels":{let[l,c]=Mr(e.cell,n.px(Xn[t][0]),n.px(Xn[t][1])),f=e.stagger??(t==="tiles"?.5:0),u=hh({w:Math.round(l),h:Math.round(c),offset:f,jitter:e.jitter??0,seam:s,bevel:e.bevel??0,seed:a});return(h,d)=>{let m=u.at(Math.floor(h.u),Math.floor(h.v)),g=wr(m.cx,m.cy,a,d,1.6,l);if((d.detail??1)>=.34){let y=l/h.du<ha,M=c/h.dv<ha;if(y&&!M)return m.ly<s||za(m.ly,h.v,h.dv,m.h)?(Xe.dz=o,r):Ai(h.u,m.cy,l,h.du,a,d);if(M&&!y&&f===0&&!(e.jitter>0))return m.lx<s||za(m.lx,h.u,h.du,m.w)?(Xe.dz=o,r):Ai(h.v,m.cx,c,h.dv,a,d,!0)}return no(h,d,l,c)?vi(h,l,c)?0:g:m.joint||za(m.lx,h.u,h.du,m.w)||za(m.ly,h.v,h.dv,m.h)?(Xe.dz=o,r):g+m.edge}}case"scales":{let[l,c]=Mr(e.cell,n.px(Xn.scales[0]),n.px(Xn.scales[1]));return(f,u)=>{let h=Math.floor(f.v/c),d=h&1?l/2:0,m=Math.floor((f.u-d)/l),g=wr((m+.5)*l+d,(h+.5)*c,a,u,1.6,l);if(l/f.du<ha&&c/f.dv>=ha&&(u.detail??1)>=.34)return f.v-h*c>=c-f.dv?(Xe.dz=o,r):Ai(f.u,(h+.5)*c,l,f.du,a,u);if(no(f,u,l,c))return vi(f,l,c)?0:g;let y=(f.u-d-m*l-l/2)/(l/2),M=(f.v-h*c)/c;if(y*y+M*M>1)return Xe.dz=o,r;let S=M+f.dv/c,x=Math.abs(y)+f.du/(l/2);if(y*y+S*S>1||x*x+M*M>1)return Xe.dz=-1,g;Xe.nx=y>.5?.3:y<-.5?-.3:0,Xe.ny=M<.3?-.25:0;let p=ie(m,h,a+571),b=u.vary??.3;return g+(p<b*.5?-1:p>1-b*.4?1:0)}}case"weave":{let[l,c]=Mr(e.cell,n.px(Xn.weave[0]),n.px(Xn.weave[1]));return(f,u)=>{let h=Math.floor(f.u/l),d=Math.floor(f.v/c),m=wr((h+.5)*l,(d+.5)*c,a,u,1,l*3);if(no(f,u,l,c))return vi(f,l,c)?0:m;let g=f.u-h*l,y=f.v-d*c;return(h+d&1)===0?y<f.dv*s||y>=c-f.dv*.999?r:(Xe.ny=y<c/2?-.3:.3,Xe.dz=-1,m):g<f.du*s||g>=l-f.du*.999?(Xe.dz=o,r):(Xe.nx=g<l/2?-.3:.3,Xe.dz=1,m-(g<f.du*(s+1)||g>=l-f.du*2?1:0))}}case"clumps":{let[l,c]=Mr(e.cell,n.px(Xn.clumps[0]),n.px(Xn.clumps[1])),f=e.gap??.14,u=e.lightV??-1;return(h,d)=>{if(no(h,d,l,c))return wr(h.u,h.v,a,d,1.4,l*2);Ti.cell=c,Ti.aspect=l/c,Ti.gap=f,Ti.lightY=u;let m=Us(h.u,h.v,a+573,Ti);return m<0&&(Xe.dz=Math.min(o,1)),m}}case"streaks":{let[l,c]=Mr(e.cell,n.px(Xn.streaks[0]),n.px(Xn.streaks[1])),f=e.amount??.3;return(u,h)=>{let d=i?u.v:u.u,m=i?u.u:u.v,g=i?u.du:u.dv;return c/g<2||(h.detail??1)<.34?0:(Ds.fx=1/l,Ds.fy=1/c,Ds.amount=f,ph(d,m,a+575,Ds)?r:0)}}case"cells":{let[l,c]=Mr(e.cell,n.px(Xn.cells[0]),n.px(Xn.cells[1])),f=e.cracks??.35,u=e.shear??.35;return(h,d)=>{Ps.size[0]=l,Ps.size[1]=c,Ps.shear=u,Si(h.u,h.v,a+577,Ps);let m=d.vary??.3,g=(ra.id>>>4)%100/100,y=g<m*.6?-1:g>1-m*.5?1:0;return no(h,d,l,c)?vi(h,l,c)?0:y:ra.edge*Math.min(l,c)<Math.max(h.du,h.dv)*.9&&((ra.id^ra.nid)>>>3)%100<f*100?(Xe.dz=o,r):y}}case"grain":{let l=n.k,c=e.small??.035,f=e.align??"rows",[u,h]=Mr(e.cell,n.px(Xn.grain[0]),n.px(Xn.grain[1])),d=Math.max(3,Math.round(h*.7));return(m,g)=>{let y=no(m,g,d*2,d)?Ym:Cs;return y.bigFreq=.016/l,y.course=h,y.run=u,y.align=f,y.big=(g.vary??.3)>0?1:0,y===Cs&&(Cs.cell=d,Cs.small=m.du>1.5||m.dv>1.5?0:c),xh(Math.floor(m.u),Math.floor(m.v),a+579,y)}}case"marks":{let l=e.amount??.05;return(c,f)=>{if((f.detail??1)<.67)return 0;let u=Math.max(c.du,c.dv),h=u>1.5;if(h&&!(c.x===c.x&&c.y===c.y))return 0;let d=Math.floor(h?c.x:c.u),m=Math.floor(h?c.y:c.v);return ie(d>>1,m,a+581)<(h?l/u:l)*(.4+1.6*Qe(d*.045,m*.045,a+582))?r:0}}default:throw new Error(`patternOf: unknown kind '${t}' (courses, boards, panels, tiles, scales, weave, clumps, streaks, cells, grain, marks, none)`)}}var Km=()=>0;function wr(t,e,n,a,r,o){let s=a.vary??.3;return s<=0?0:(ki.up=s,ki.down=s/3,ki.aspect=r,ki.freq=.4/Math.max(4,o),dh(t,e,n+583,ki))}function mh(t,e){let n=e.wear;if(!n)return 0;let a=de(e.unit),r=typeof n=="number"?Zm:n,o=typeof n=="number"?n:n.amount??.5;if(o<=0||(e.detail??1)<.67)return 0;let s=Math.max(3,r.run??a.px(5,3)),i=Math.max(s*2,r.cluster??a.px(26)),l=(e.seed??0)+587;if(i/Math.max(t.du,t.dv)<s)return 0;let c=Qe(t.u/i,t.v/i,l);if(c<.56)return 0;let f=t.x,u=t.y;t.uy!==0&&(f=Math.floor(t.x*t.ux+t.y*t.uy),u=Math.floor(t.y*t.ux-t.x*t.uy));let h=u>>1,d=ie(h>>1,3,l+1)*s,m=Math.floor(f+d),g=Math.floor(m/s),y=m-g*s;if(((h^g)&1)!==(ie(g,h>>1,l+6)<.5?0:1)||ie(g,h,l+2)>=o*Math.min(1,(c-.56)*5)*Math.min(1,t.k))return 0;let M=2+Math.floor(ie(g,u,l+3)*(s-2)),S=Math.floor(ie(g,u,l+4)*(s-M));return y<S||y>=S+M||(u&1)===1&&ie(g,h,l+5)<.45?0:r.step??-1}var Zm=Object.freeze({});on();var Bs=6,ao={mat:0,ao:0};function qn(t,e,n,a,r={}){let o=a,s=o.ramp,i=o.body??s.length>>1,l=o.pattern??null,c=o.emis??0,f=r.clip??null,u=r.part??0,h=!!o.wear,d=t.zb,m=t.occ,g=t.emis,y=t.nx,M=t.ny,S=t.ztest,x=t.matId,p=t.ao,b=r.z!==void 0&&r.z>=fr,w=r.z!==void 0?b?255:cn(r.z):t.zb,E=!!(o.light&&o.light.unlit),P=E&&r.shade?r.shade:null,F=0,X=0,B=0;if(P){let k=P.light??Qm,_=Math.hypot(k[0],k[1])||1;F=k[0]/_,X=k[1]/_,B=P.steps??1}ao.mat=o.light??0,ao.ao=0,t.brush(ao),t.occ=(o.occ??0)&255,r.ztest!==void 0&&(t.ztest=r.ztest);let $=yh,q=e.w,Z=e.m,et=t.rejected,V=r.origin?Math.round(r.origin[0]):0,J=r.origin?Math.round(r.origin[1]):0;_a.x=V,_a.y=J;let G=0;for(let k=0;k<e.h;k++){let _=e.y+k;if(!(_<0||_>=t.h))for(let T=0;T<q;T++){let R=Z[k*q+T];if(!R||u&&R!==u)continue;let W=e.x+T;if(W<0||W>=t.w||f&&!lh(f,W,_)||!n.at(W,_,$))continue;$.x=W-V,$.y=_-J,Xe.dz=0,Xe.nx=0,Xe.ny=0,Xe.emis=-1;let D=i+(l?l($,o):0);h&&(D+=mh($,o));let N=$.nx,U=$.ny;if(Xe.nx!==0||Xe.ny!==0){N+=Xe.nx*$.ux+Xe.ny*$.vx,U+=Xe.nx*$.uy+Xe.ny*$.vy;let O=Math.hypot(N,U);O>1&&(N/=O,U/=O)}P&&(D+=Math.round((N*F+U*X)*B*1.4));let v=$.dz+Xe.dz;v=v<-Bs?-Bs:v>Bs?Bs:v;let z=b?255:w+v;t.zb=z<1?1:z>254&&!b?254:z,t.emis=(Xe.emis>=0?Xe.emis:c)&255,t.nx=Math.round(N*127+128),t.ny=Math.round(U*127+128),t.put(W,_,$a(s,D)),G++}}return _a.x=0,_a.y=0,G-=t.rejected-et,ao.mat=x,ao.ao=p,t.brush(ao),ao.mat=0,t.zb=d,t.occ=m,t.emis=g,t.nx=y,t.ny=M,t.ztest=S,G}var Qm=Object.freeze([-.5,-1]);var kl=6,er=16,Uw=new Int32Array(er).fill(2147483647),Bw=new Int32Array(er),jw=new Int32Array(er),Xw=new Float32Array(er),qw=new Uint8Array(er),Gw=new Float32Array(er),$w=new Int8Array(er),Hw=new Float32Array(er*kl),Ww=new Float32Array(er*kl),Vw=new Float32Array(er*kl);var Al=new Float32Array(0),Mh=new Float32Array(0),wh=new Int16Array(0),gh=new Int16Array(0),Jm=Object.freeze([[.02,3.5],[.065,1.2]]);function bh(t,e,n={}){let a=de(n.unit??t).k,r=n.seed??0,o=Math.max(1,n.round??Math.max(1,Math.round(10*a))),s=n.bulge??o*.8,i=n.bumps??(a===1?Jm:[[.02/a,3.5*a],[.065/a,1.2*a]]),l=n.grain??1,c=Math.max(3,n.facets??8),f=n.tilt??[.4,.75],u=n.strength??1,h=f.length,d=n.ox??0,m=n.oy??0,g=n.mat??0,y=n.zMin===void 0?1:Math.round(n.zMin*255),M=n.zMax===void 0?255:Math.round(n.zMax*255),S=Math.max(0,n.x0??0),x=Math.max(0,n.y0??0),p=Math.min(e.w-1,n.x1??e.w-1),b=Math.min(e.h-1,n.y1??e.h-1);if(p<S||b<x)return 0;let w=Math.max(0,S-1),E=Math.max(0,x-1),P=Math.min(e.w-1,p+1)-w+1,F=Math.min(e.h-1,b+1)-E+1,X=P*F;Al.length<X&&(Al=new Float32Array(X+(X>>2)),Mh=new Float32Array(X+(X>>2)),wh=new Int16Array(X+(X>>2)),gh=new Int16Array(X+(X>>2)));let B=Al,$=wh,q=gh,Z=t.aux,et=t.w,V=t.h,J=(R,W)=>{let D=e.solid[W*e.w+R];if(!D||g&&D!==g)return!1;let N=R+d,U=W+m;if(N<0||U<0||N>=et||U>=V)return!1;let v=Z[(U*et+N)*4];return v!==0&&v>=y&&v<=M};for(let R=0;R<F;R++)for(let W=0;W<P;W++){let D=w+W,N=E+R,U=R*P+W;if(!J(D,N)){B[U]=0;continue}let v=e.dist[N*e.w+D]/o,z=v>=1?0:1-v,O=s*Math.sqrt(1-z*z);for(let C=0;C<i.length;C++){let tt=i[C][0];O+=i[C][1]*(Qe(D*tt/l,N*tt,r+701+C*37)-.5)*2}B[U]=O}for(let R=0;R<(n.smooth??1);R++){let W=Mh;for(let D=0;D<F;D++)for(let N=0;N<P;N++){let U=D*P+N;W[U]=(B[N>0?U-1:U]+B[U]+B[N<P-1?U+1:U])/3}for(let D=0;D<F;D++)for(let N=0;N<P;N++){let U=D*P+N;B[U]=(W[D>0?U-P:U]+W[U]+W[D<F-1?U+P:U])/3}}let G=Math.PI*2,k=G/c;for(let R=0;R<F;R++)for(let W=0;W<P;W++){let D=R*P+W,N=w+W,U=E+R;if(N<S||U<x||N>p||U>b||!J(N,U)){$[D]=-1;continue}let v=W>0?B[D-1]:B[D],z=W<P-1?B[D+1]:B[D],O=R>0?B[D-P]:B[D],C=R<F-1?B[D+P]:B[D],tt=(z-v)*.5,mt=(C-O)*.5,gt=1/Math.sqrt(1+tt*tt+mt*mt),St=-tt*gt,Et=-mt*gt,Mt=Math.sqrt(St*St+Et*Et),ot=-1;for(let nt=0;nt<h;nt++)Mt>=f[nt]*(nt===0?.5:.5+.5*f[nt-1]/f[nt])&&(ot=nt);if(ot<0){$[D]=0;continue}let bt=Math.round(Math.atan2(Et,St)/k);bt=(bt%c+c)%c,$[D]=1+ot*c+bt}let _=n.ledges;if(_){let R=Math.max(4,_.every??Math.round(14*a)),W=Math.max(1,_.lip??1),D=Math.max(0,_.shade??2),N=_.gaps??.35,U=_.wobble??2,v=h-1,z=1+v*c+(Math.round(-Math.PI/2/k)%c+c)%c,O=1+v*c+(Math.round(Math.PI/2/k)%c+c)%c;for(let C=0;C<F;C++)for(let tt=0;tt<P;tt++){let mt=C*P+tt;if($[mt]<0)continue;let gt=w+tt,St=E+C,Et=St*e.w+gt;if(e.up[Et]<=W+1||e.dn[Et]<=D+1||e.lf[Et]<=1||e.rt[Et]<=1)continue;let Mt=St+(_.phase??0)+Math.round(U*(Qe(gt*.045/(l*a),.5,r+801)-.5)*2),ot=Math.floor(Mt/R),bt=Mt-ot*R;bt>=W+D||Qe(gt*.03/(l*a),ot*1.7+.3,r+803)<N||($[mt]=bt<W?z:O)}}for(let R=0;R<2;R++){q.set($.subarray(0,X));for(let W=1;W<F-1;W++)for(let D=1;D<P-1;D++){let N=W*P+D,U=q[N];if(U<0)continue;let v=q[N-1],z=q[N+1],O=q[N-P],C=q[N+P];if(v===U||z===U||O===U||C===U)continue;let tt=-1;v>=0&&(v===z||v===O||v===C)?tt=v:z>=0&&(z===O||z===C)?tt=z:O>=0&&O===C?tt=O:tt=v>=0?v:z>=0?z:O>=0?O:C,tt>=0&&($[N]=tt)}}let T=0;for(let R=0;R<F;R++)for(let W=0;W<P;W++){let D=$[R*P+W];if(D<0)continue;let N=((E+R+m)*et+w+W+d)*4;if(D===0){Z[N+2]=128,Z[N+3]=128,T++;continue}let U=(D-1)/c|0,v=(D-1)%c,z=Math.min(1,f[U]*u),O=v*k;Z[N+2]=Math.round(128+127*z*Math.cos(O)),Z[N+3]=Math.round(128+127*z*Math.sin(O)),T++}return T}var Yw=Object.freeze([.4,.75]),Kw=Object.freeze([.35,.75]);var Zw=Object.freeze([Object.freeze([.75,.15,-.55]),Object.freeze([.8,.4,-.1,-.6]),Object.freeze([.8,.5,.2,-.25,-.65]),Object.freeze([.82,.58,.32,.08,-.3,-.68])]),Qw=Object.freeze([Object.freeze([.3,.72]),Object.freeze([.2,.47,.76]),Object.freeze([.14,.34,.57,.8]),Object.freeze([.11,.27,.45,.64,.83])]);var Jw=Object.freeze([-.5,-1]);var yh={u:0,v:0,du:1,dv:1,nx:0,ny:0,dz:0,k:1,ux:1,uy:0,vx:0,vy:1,x:0,y:0},_a={x:0,y:0},_h=Math.PI/180,Tl=8,hg=Object.freeze([-.5,-1]);function Ah(t){t.ux=1,t.uy=0,t.vx=0,t.vy=1,t.k=1,t.dz=0}function Ra(t={}){let e=t.origin?t.origin[0]:0,n=t.origin?t.origin[1]:0,a=!t.origin;return{kind:"flat",free:a,at(r,o,s){return s.u=r-e,s.v=o-n,a&&(s.u-=_a.x,s.v-=_a.y),s.du=1,s.dv=1,s.nx=0,s.ny=0,Ah(s),!0},to(r,o,s){return s[0]=e+r+(a?_a.x:0),s[1]=n+o+(a?_a.y:0),s[2]=1,!0}}}function Ei(t={}){let e=de(t.unit),n=t.origin?t.origin[0]:0,a=t.origin?t.origin[1]:0,r=t.horizon===void 0?null:t.horizon,o=t.vanish===void 0?null:t.vanish,s=r===null&&o!==null&&typeof o!="number",i=t.pitch??0;r!==null&&i===0&&(i=a>r?60:-60);let l=N=>Math.max(-83,Math.min(83,N))*_h,c=l(i),f=l(t.yaw??0),u=(t.roll??0)*_h,h=Math.cos(c),d=Math.sin(c),m=Math.cos(f),g=Math.sin(f),y=Math.cos(u),M=Math.sin(u),S=(t.tilt??.6)/Math.SQRT1_2,x=-g*S,p=-m*d*S;{let N=Math.hypot(x,p);N>1&&(x/=N,p/=N)}let b=t.depth??0,w=Math.max(1,t.span??e.px(64));if(r!==null||s){let N=s?o[0]:typeof o=="number"?o:n,U=s?o[1]:r,v=s?n-N:a-U;if(!v)throw new Error("formPlane: the origin lies on the horizon (or the vanishing point): no size there");let z=!s&&g!==0,O=z?m:1,C=z?g:0,tt=1/(s?m:h),mt=z?1:1/(s?h:m);z&&(x=0);let gt=M!==0,St=!z&&!gt,Et=x*y-p*M,Mt=x*M+p*y,ot=Tl*4;return{kind:"plane",at(bt,nt,ut){let wt=bt+.5,_t=nt+.5;if(gt){let It=wt-n,Pt=_t-a;wt=n+It*y+Pt*M,_t=a-It*M+Pt*y}let Nt=s?wt-N:_t-U,Dt=Nt/v;if(!(Dt>.02))return!1;let Vt=v*tt*(1-1/Dt),H=s?(_t-U)/Dt-(a-U):(wt-N)/Dt-(n-N),ct=tt/(Dt*Dt),Tt=mt/Dt;if(s)ut.u=Vt,ut.v=H*mt,ut.du=Math.min(ot,ct),ut.dv=Math.min(ot,Tt);else if(!z)ut.v=Vt,ut.u=H*mt,ut.dv=Math.min(ot,ct),ut.du=Math.min(ot,Tt);else{ut.u=H*O-Vt*C,ut.v=H*C+Vt*O;let It=Math.abs(O),Pt=Math.abs(C);ut.du=Math.min(ot,It*Tt+Pt*ct),ut.dv=Math.min(ot,Pt*Tt+It*ct)}if(ut.k=Dt,ut.dz=b?Math.round(Math.max(-1,Math.min(1,1-Dt))*b):0,St)return ut.nx=x,ut.ny=p,ut.ux=1,ut.uy=0,ut.vx=0,ut.vy=1,!0;let pt=1,ft=0,vt=0,At=1;if(z){let It=(H+(n-N))*Dt*Dt/(v*tt),Pt=Dt*Dt/tt,Q=Dt;pt=O*Q-C*It,ft=0-C*Pt,vt=C*Q+O*It,At=O*Pt;let Lt=Math.hypot(pt,ft)||1,it=Math.hypot(vt,At)||1;pt/=Lt,ft/=Lt,vt/=it,At/=it}return ut.ux=pt*y-ft*M,ut.uy=pt*M+ft*y,ut.vx=vt*y-At*M,ut.vy=vt*M+At*y,ut.nx=Et||0,ut.ny=Mt||0,!0},to(bt,nt,ut){let wt=z?bt*O+nt*C:s?nt:bt,_t=z?nt*O-bt*C:s?bt:nt,Nt=wt/mt,Dt=1-_t/(v*tt);if(!(Dt>0))return!1;let Vt=1/Dt,H,ct;if(s?(H=N+v*Vt,ct=U+(Nt+(a-U))*Vt):(ct=U+v*Vt,H=N+(Nt+(n-N))*Vt),gt){let Tt=H-n,pt=ct-a;H=n+Tt*y-pt*M,ct=a+Tt*M+pt*y}return ut[0]=H,ut[1]=ct,ut[2]=Vt,Vt>.02}}}let E=m,P=-g*d,F=0,X=h,B=t.axes??null,$=B?B[0]:E*y-P*M,q=B?B[1]:E*M+P*y,Z=B?B[2]:F*y-X*M,et=B?B[3]:F*M+X*y,V=$*et-q*Z||1e-6,J=Math.hypot($,q)||1e-6,G=Math.hypot(Z,et)||1e-6,k=Math.min(Tl,1/J),_=Math.min(Tl,1/G),T=t.normal?t.normal[0]:x*y-p*M,R=t.normal?t.normal[1]:x*M+p*y,W=-g*h,D=-d;return{kind:"plane",at(N,U,v){let z=N+.5-n,O=U+.5-a;return v.u=(z*et-O*Z)/V,v.v=(O*$-z*q)/V,v.du=k,v.dv=_,v.nx=T||0,v.ny=R||0,v.ux=$/J,v.uy=q/J,v.vx=Z/G,v.vy=et/G,v.k=1,v.dz=b?Math.round(Math.max(-1,Math.min(1,(v.u*W+v.v*D)/w))*b):0,!0},to(N,U,v){return v[0]=n+N*$+U*Z,v[1]=a+N*q+U*et,v[2]=1,!0}}}var dg=Object.freeze([.3,.72]),mg=Object.freeze([.2,.47,.76]),pg=Object.freeze([.14,.34,.57,.8]),xg=Object.freeze([.11,.27,.45,.64,.83]),Sl=[];function ep(t,e,n,a,r,o,s){let i=0,l=0;for(let h=0;h<o;h++)!n[h]||a[h]<s||(i++,(r[h*2]!==0||r[h*2+1]!==0)&&l++);if(i<256||l*10>=i)return;let c=JSON.stringify(t);if(Sl.indexOf(c)>=0||Sl.length>=8)return;Sl.push(c);let f=.5*(e&&e.length?e[0]:.4),u=t.reduce((h,d)=>Math.max(h,d[0]*d[1]),0);typeof console<"u"&&console.warn(`[formRelief] bumps ${c} turn ${Math.round(100*l/i)} % of the face (${i} px more than round ${s} px from the outline): they are under the facet cut-off (a px turns where the height changes by ${Math.round(f*100)/100} px per px; the steepest of these has height \xD7 frequency ${Math.round(u*1e3)/1e3}), so the face stays flat and takes one tone. Raise a bump's height \xD7 frequency to about 0.2 (at 640 \xD7 360 [[0.05, 4], [0.14, 1.4]] turns over half the face), add \`ledges\`, or lower tilt[0].`)}function Fo(t){let e=de(t.unit),n=e.k,a=t.shape??null,r=t.surface??(a?fh(a):null);if(!r)throw new Error("formRelief: needs a shape or a surface");let o=a?a.x:t.x??0,s=a?a.y:t.y??0,i=r.w,l=r.h,c=Math.max(1,t.round??e.px(10)),f=t.depth??3,u=t.bumps??[[.02/n,3.5*n],[.065/n,1.2*n]],h=new yr(i,l);for(let g=0;g<i*l;g++)r.solid[g]&&(h.aux[g*4]=128);bh(h,r,{seed:t.seed??0,round:c,bulge:t.bulge,bumps:u,facets:t.facets,tilt:t.tilt,grain:t.grain,ledges:t.ledges});let d=new Int8Array(i*l*2),m=r.dist;for(let g=0;g<i*l;g++)d[g*2]=h.aux[g*4+2]-128,d[g*2+1]=h.aux[g*4+3]-128;return t.bumps&&!t.ledges&&ep(t.bumps,t.tilt,r.solid,m,d,i*l,c),{kind:"relief",free:!0,at(g,y,M){let S=g-o,x=y-s;if(S<0||x<0||S>=i||x>=l)return!1;let p=x*i+S;return r.solid[p]?(M.u=g-_a.x,M.v=y-_a.y,M.du=1,M.dv=1,M.nx=d[p*2]/127,M.ny=d[p*2+1]/127,Ah(M),M.dz=-Math.round(Math.min(1,m[p]/c)*f),!0):!1},to(g,y,M){return M[0]=g+_a.x,M[1]=y+_a.y,M[2]=1,!0}}}var yg=Object.freeze([.4,.75]);var Mg=Object.freeze([-.55,-.6,0,-.8,.55,-.6,-.8,-.15,.8,-.15,0,0,-.45,-.2,.2,.4]);var ra={id:0,edge:0,cx:0,cy:0,nid:0},ap=Object.freeze([17,28]),rp=Object.freeze({});function Si(t,e,n,a=rp){let r=a.size??ap,o=a.size?1:$e(),s=Math.max(3,r[0]*o),i=Math.max(3,r[1]*o),l=a.shear??.35,c=a.jitter??.8,f=t/s,u=e/i,h=Math.floor(f),d=Math.floor(u),m=1/0,g=1/0,y=0,M=0,S=0,x=0,p=0,b=0;for(let w=d-1;w<=d+1;w++)for(let E=h-2;E<=h+2;E++){let P=E+.5+(ie(E,w,n+71)-.5)*c,F=w+.5+(ie(E,w,n+72)-.5)*c,X=u-F,B=f-P+l*X,$=Math.abs(B)+Math.abs(X)*.85+Math.abs(B-X)*.3;$<m?(g=m,S=y,x=M,m=$,y=E,M=w,p=P,b=F):$<g&&(g=$,S=E,x=w)}return ra.id=ie(y,M,n+73)*2147483647|0,ra.nid=ie(S,x,n+73)*2147483647|0,ra.edge=Math.min(1,(g-m)*2),ra.cx=p*s,ra.cy=b*i,ra}var Eg=Object.freeze([-.55,-.6,0,-.8,.55,-.6,-.8,-.15,.8,-.15,0,0,-.45,-.2,.2,.4]);ne();var Xs=t=>t.unit===void 0||t.unit===null?$e():typeof t.unit=="number"&&t.unit>0?t.unit:de(t.unit).k;function Th(t,e,n,a={}){let r=a.quiet??.62,o=a.fx===void 0||a.fy===void 0?Xs(a):1,s=Qe(t*(a.fx??.028/o),e*(a.fy??.045/o),n+977);return s<=r?0:Math.min(1,(s-r)/Math.max(.05,(1-r)*.5))}var zi=Tc();function Us(t,e,n,a={}){let r=a.cell??Math.max(3,8*Xs(a)),o=a.aspect??1.4;Sc(zi,t/(r*o),e/r,n);let s=a.gap??.14,i=a.lightY??-1;if(zi.f2-zi.f1<s)return-1;let l=-zi.dy*i,c=zi.id;return c>1-(a.paleShare??.3)?l>-.02?1:0:c<(a.darkShare??.22)?l>.14?0:-1:l>.2?1:l<-.24?-1:0}var Ig=Object.freeze([4,10,19]);function ph(t,e,n,a={}){let r=a.fx===void 0||a.fy===void 0?Xs(a):1;return Qe(t*(a.fx??.014/r),e*(a.fy??Math.min(.5,.2/r)),n+313)>1-(a.amount??.3)}var kh=Object.freeze({}),Rl={quiet:.62,unit:1},js={cell:7,aspect:1.4,gap:.08};function xh(t,e,n,a=kh){let r=a.grain??1,o=t/r,s=Xs(a),i=0,l=a.big??1;if(l){let f=a.bigFreq??.016/s,u=a.align??"rows",h=a.block,d=o,m=e,g=f,y=f;if(h)d=h.cx/r,m=h.cy,g=f*.7,y=f*1.6;else if(u==="facets")Si(t,e,n+1310,a.facet??kh),d=ra.cx/r,m=ra.cy,g=f*1.3,y=f*1.3;else if(u!=="none"){let S=u==="cols",x=Math.max(2,a.course??Math.round(10*s)),p=Math.max(4,a.run??Math.round(38*s)),b=S?e:o,E=Math.floor((S?o:e)/x),P=ie(E,7,n+1309)*p,X=(Math.floor((b+P)/p)+.5)*p-P,B=(E+.5)*x;S?(d=B,m=X,g=f*1.6,y=f*.7):(d=X,m=B,g=f*.7,y=f*1.6)}let M=Qe(d*g,m*y,n+1301)*.75+Qe(d*g*2.7,m*y*2.7,n+1302)*.25;i+=M>.63?l:M<.33?-l:0}(a.mid??1)&&(Rl.quiet=a.quiet??.7,Rl.unit=s,Th(o,e,n+1303,Rl)>.5&&(js.cell=a.cell??Math.max(3,Math.round(7*s)),js.aspect=(a.aspect??2.1)*r,js.gap=a.gap??.08,i+=Us(t,e,n+1304,js)));let c=a.small??.035;return c>0&&(ie(t>>1,e>>1,n+1305)<.3?ie(t>>1,e>>1,n+1307):ie(t>>1,e,n+1308))<c*(.4+1.6*Qe(o*.045/s,e*.045/s,n+1306))&&(i-=1),i}ne();var Ug=new Float32Array(3);ne();var qg=new Float64Array(256);var Gg=new Uint16Array(0),$g=new Uint16Array(0),Hg=new Int32Array(0),Wg=new Float32Array(0);ne();var ip=Object.freeze([0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5]),ab=(()=>{let t=[0,2,3,1],e=new Float32Array(64);for(let n=0;n<8;n++)for(let a=0;a<8;a++)e[n*8+a]=(4*ip[(n&3)*4+(a&3)]+t[(n>>2)*2+(a>>2)]+.5)/64;return e})();ja();on();ne();ja();var xb=Object.freeze({wide:[.84,1.2],tall:[.84,1.2],lean:[-1,1],sag:[0,1],wear:[0,1],tone:[-1,1,"int"]});var yb=Object.freeze({wide:1,tall:1,lean:0,sag:0,wear:.5,tone:0});ne();ja();var Ob=Object.freeze([.5,1]),Nb=Object.freeze([.6,-.3]);ne();Yn();ne();ne();ne();cr();var f_=Uint8Array.of(0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5);ne();var g_=Object.freeze([0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5]);ne();var k_=Object.freeze({unlit:!0});ne();var U_=Object.freeze([.45,.8]);var q_=Object.freeze({NONE:0,BACK:1,FLOOR:2,CEIL:3,LEFT:4,RIGHT:5});ne();var a5=Object.freeze([0,0]),r5=Object.freeze([.35,.75]),o5=Object.freeze([.06,.11]),i5=Object.freeze([Object.freeze([.75,.1,-.6]),Object.freeze([.8,.4,-.1,-.6]),Object.freeze([.8,.5,.15,-.4,-.7]),Object.freeze([.82,.58,.3,.05,-.4,-.7])]);ne();var S5=Object.freeze([.4,.75]),E5=Object.freeze([.35,.75]);var z5=Object.freeze([Object.freeze([.75,.25,-.55]),Object.freeze([.78,.42,.14,-.55]),Object.freeze([.8,.52,.26,-.22,-.62]),Object.freeze([.82,.58,.34,.12,-.28,-.66])]);var R5=Object.freeze([Object.freeze([.75,0,-.6]),Object.freeze([.8,.4,0,-.62]),Object.freeze([.8,.46,0,-.44,-.72]),Object.freeze([.82,.56,.28,0,-.44,-.72])]);ne();var O5=Object.freeze({unlit:!0});ne();var C5=Int8Array.of(1,-1,0,0,1,1,-1,-1),U5=Int8Array.of(0,0,1,-1,1,-1,1,-1);var{EMPTY:bv,SOLID:_v,ONEWAY:vv,LADDER:Av,SLOPE_R:kv,SLOPE_L:Tv,HAZARD:Sv,WATER:Ev,WATER_SURFACE:zv,CRUMBLE:Rv,BREAKABLE:Fv}=Re;ne();var mp=Object.freeze({BODY_W:8,BODY_H:16,END_MARGIN:4,RUN_MAX:120,RUN_ACCEL:1200,RUN_DECEL:1400,RUN_TURN:1800,RUN_REDUCE:400,AIR_MULT:.65,GRAVITY:900,HALF_GRAV_THRESHOLD:40,MAX_FALL:300,FAST_FALL_MAX:400,JUMP_SPEED:285,JUMP_CUT_MULT:.45,COYOTE_TIME:.1,INPUT_BUFFER:.1,CORNER_CORRECTION:4,LEDGE_POP:4,ONEWAY_DROP_TIME:.15,LADDER_UP:60,LADDER_DOWN:90,LADDER_SNAP:120,HARD_LANDING_PX:48,STEP_UP:1,SLIDE_ANGLE:0,SLIDE_ACCEL:700,SLIDE_MAX:240,WALL_SLIDE_MAX:0,WALL_JUMP_X:0,WALL_JUMP_Y:270,WALL_JUMP_LOCK:.14,WALL_REACH:2,WALL_COYOTE:.08,SWIM:0,SWIM_DEPTH:8,SWIM_FLOAT:.75,SWIM_RUN_MAX:60,SWIM_DRAG:.5,SWIM_ACCEL:500,SWIM_RISE:50,SWIM_SINK:70,SWIM_STROKE:120,SWIM_JUMP:240}),qv=Object.freeze(["BODY_W","BODY_H","END_MARGIN","RUN_MAX","RUN_ACCEL","RUN_DECEL","RUN_TURN","RUN_REDUCE","GRAVITY","HALF_GRAV_THRESHOLD","MAX_FALL","FAST_FALL_MAX","JUMP_SPEED","CORNER_CORRECTION","LEDGE_POP","LADDER_UP","LADDER_DOWN","LADDER_SNAP","HARD_LANDING_PX","SLIDE_ACCEL","SLIDE_MAX","WALL_SLIDE_MAX","WALL_JUMP_X","WALL_JUMP_Y","WALL_REACH","SWIM_DEPTH","SWIM_RUN_MAX","SWIM_ACCEL","SWIM_RISE","SWIM_SINK","SWIM_STROKE","SWIM_JUMP"]);ne();ne();var f3=Math.PI/180,u3=Object.freeze({}),Fl=6,pp=256,h3=new Float32Array(pp*Fl);var d3=new Float32Array(1);ne();on();Yn();ne();var w3=Math.PI*2;var g3=new Float32Array(2),b3=Object.freeze(["wind","wave","ripple","noise","pulse","disturb"]);var F3=Math.PI*2,L3=new Float32Array(2);var I3=na({});ne();var $3=Object.freeze({blend:"alpha",lit:!1,gain:1,z:0,air:!1,on:null,absorb:1});ne();Yn();on();ne();var tA=Math.PI*2;Yn();on();ne();ne();_o();var nA=Math.PI*2,aA=Object.freeze({squash:Object.freeze({f:7,z:.35}),lean:Object.freeze({f:5,z:.9}),look:Object.freeze({f:4,z:.8}),tip:Object.freeze({f:3,z:.3}),cloth:Object.freeze({f:4.5,z:.45}),pose:Object.freeze({f:6,z:1}),snap:Object.freeze({f:14,z:1}),whip:Object.freeze({f:11,z:.55}),drift:Object.freeze({f:1.2,z:1}),aim:Object.freeze({f:6,z:.5}),heavy:Object.freeze({f:2.5,z:.7})}),rA=new Float64Array(2);Yn();on();var AA=Object.freeze({steady:{base:1,breath:.006,breathS:5.2,share:0,wave:"none",hz:0,amp:0,reach:1,duty:1},flame:{base:1,breath:.006,breathS:5.2,share:.3,wave:"step",hz:6,amp:.1,reach:.45,duty:1},gutter:{base:.4,breath:0,breathS:5.2,share:.6,wave:"drop",hz:5,amp:.5,reach:.7,duty:.6},pulse:{base:.4,breath:0,breathS:5.2,share:.6,wave:"sine",hz:1/2.4,amp:0,reach:1,duty:1},neon:{base:.65,breath:0,breathS:5.2,share:.35,wave:"drop",hz:12,amp:.25,reach:1,duty:.94},strobe:{base:0,breath:0,breathS:5.2,share:1,wave:"square",hz:2,amp:0,reach:1,duty:.5}});var kA=Object.freeze({intensity:.4,radius:.6,spill:.5,spillGain:.45,gi:.5,glass:.65,warm:.5,cap:.3}),TA=Object.freeze({bracket:{w:5,h:7,arm:5,post:0},post:{w:5,h:7,arm:0,post:22},lantern:{w:6,h:8,arm:0,post:0}});var SA=Math.PI*2;var jA=Math.PI*2;Yn();on();ne();var VA=Math.PI*2,zn=t=>new Int8Array(t),Ol=[-2,-1,4,0,-2,0,4,0,2,-1,1,0,3,-1,1,2,-3,0,1,0],Nl=[-1,-1,2,0,-1,0,2,0],Ri=[-1,-1,3,0,-2,0,5,0,-1,1,3,0,1,-1,1,2],YA={birds:{rest:zn([1,-6,2,0,1,-5,2,0,3,-5,1,2,0,-4,3,0,-1,-3,4,0,-1,-3,2,1,-2,-2,3,0,0,-1,1,1]),alt:zn([-1,-4,3,0,-2,-3,5,0,-1,-2,2,0,2,-2,1,0,3,-1,1,2,0,-1,1,1]),fly:[zn([...Ol,-1,-3,2,1,-1,-2,2,1]),zn([...Ol,-3,-1,5,1]),zn([...Ol,-1,1,2,1,-1,2,2,1])]},bats:{rest:zn([0,0,1,1,-1,1,3,1,-1,2,3,0,-1,3,3,0,0,4,1,0,-1,5,1,0,1,5,1,0]),alt:zn([0,0,1,1,-2,1,5,1,-1,2,3,0,-1,3,3,0,0,4,1,0,-1,5,1,0,1,5,1,0]),fly:[zn([...Nl,-3,-2,2,1,1,-2,2,1,-4,-3,2,1,2,-3,2,1]),zn([...Nl,-5,-1,4,1,1,-1,4,1]),zn([...Nl,-3,1,2,1,1,1,2,1,-4,2,2,1,2,2,2,1])]},fish:{rest:zn([...Ri,-4,-1,1,1,-3,0,1,1,-4,1,1,1]),alt:zn([...Ri,-3,0,2,1]),fly:[zn([...Ri,-4,-1,1,1,-3,0,1,1]),zn([...Ri,-4,0,2,1]),zn([...Ri,-3,0,1,1,-4,1,1,1])]},insects:{rest:zn([0,0,1,0]),alt:zn([0,0,1,0,-1,-1,1,1,1,-1,1,1]),fly:[zn([0,0,1,0,-1,-1,1,1,1,-1,1,1]),zn([0,0,1,0,-1,0,1,1,1,0,1,1]),zn([0,0,1,0,0,-1,1,1])]}};ne();var ek=Math.PI*2;var nk=Object.freeze({blend:"add",lit:!1,gain:1,z:0,air:!0,on:null,absorb:1}),ak=Object.freeze({blend:"alpha",lit:!1,gain:1,z:0,air:!1,on:null,absorb:1});Yn();on();ne();ja();on();ne();var ck=Math.PI*2;var fk=Math.PI/180,uk=new Float32Array(2),hk={n:0,m:new Uint8Array(0),d:new Uint8Array(0),use:new Uint8Array(0),on:0,src:new Int32Array(0),u:new Float32Array(0),v:new Float32Array(0),om:new Uint8Array(0),od:new Uint8Array(0)};var bk=Math.PI*2;var _k=new Float64Array(8);ne();Yn();on();ne();ne();Yn();on();var Dl=[16777215,14211288,10132122],Nh=[11579568,7368816],Io=[15263976,12632256],Ik=Math.PI*2,Ok=Math.PI/180,Dh=Object.freeze({smoke:{rate:10,angle:-90,spread:25,speed:[14,30],life:[.8,1.6],gravity:-12,drag:.8,wind:2.5,size:[2,5],colors:[9211020,6974058],alpha:[0,.45,.25,0]},steam:{rate:8,angle:-90,spread:30,speed:[10,24],life:[.6,1.2],gravity:-18,drag:1.2,wind:2,size:[2,4],colors:Io,alpha:[0,.35,.15,0]},fire:{rate:26,angle:-90,spread:30,speed:[16,40],life:[.25,.55],gravity:-40,drag:1.5,wind:.8,size:[2.4,1],colors:Dl,alpha:[1,.9,0],emissive:[1,.5],blend:"add",area:[4,2]},embers:{rate:5,angle:-90,spread:50,speed:[10,34],life:[1,2.2],gravity:-14,drag:.6,wind:1.6,wander:26,size:[1.4,1],colors:Dl,alpha:[1,.9,0],emissive:[1,.3],blend:"add",dieInWater:!0},sparks:{burst:6,angle:-90,spread:120,speed:[60,160],life:[.25,.6],gravity:420,drag:1,size:[1.4,1],colors:Dl,alpha:[1,.9,.2],emissive:[1,.4],blend:"add",collide:"bounce",bounce:.45,friction:.3,dieInWater:!0,report:!0},rain:{rate:120,angle:98,spread:3,speed:[280,330],life:[1.2,1.5],size:[1,1],colors:[13158600],alpha:[.5,.5],collide:"die",dieInWater:!0,report:!0,area:[700,8]},snow:{rate:14,angle:90,spread:30,speed:[18,34],life:[9,13],wind:1.2,wander:18,size:[2,2],colors:Io,alpha:[0,.9,.9,.9],collide:"die",dieInWater:!0,report:!0,area:[700,8]},leaves:{rate:2,angle:100,spread:50,speed:[14,30],life:[6,10],gravity:10,drag:.6,wind:2.2,wander:44,size:[2,2],colors:Nh,alpha:[1,1,1,0],collide:"stick",blend:"solid",area:[700,8]},petals:{rate:3,angle:100,spread:60,speed:[8,20],life:[7,11],gravity:6,drag:.8,wind:2.6,wander:36,size:[2,2],colors:Io,alpha:[1,1,1,0],collide:"stick",blend:"solid",area:[700,8]},dust:{burst:8,angle:-90,spread:170,speed:[20,60],life:[.25,.5],gravity:80,drag:5,wind:1,size:[2.4,1],colors:Nh,alpha:[.85,0]},motes:{rate:6,spread:360,speed:[1,6],life:[3,7],wander:14,wind:.8,size:[1,1],colors:[14737632],alpha:[0,.8,.8,0],emissive:[.6,.6],blend:"add",area:[64,64]},spores:{rate:3,angle:-90,spread:80,speed:[3,10],life:[4,8],gravity:-3,wander:22,wind:1.2,size:[2,2],colors:Io,alpha:[0,.7,.7,0],emissive:[.4,.4],blend:"add",area:[48,8]},drip:{rate:.7,angle:90,spread:0,speed:[4,10],life:[1.5,2.5],gravity:520,size:[2,2],colors:[13684944],alpha:[.9,.9],collide:"die",dieInWater:!0,report:!0},splash:{burst:3,angle:-90,spread:110,speed:[24,70],life:[.18,.4],gravity:380,drag:1,size:[1.6,1],colors:Io,alpha:[.8,.6,0]},spray:{rate:30,burst:4,angle:-90,spread:70,speed:[30,90],life:[.3,.7],gravity:260,drag:1.2,wind:1,size:[2,1],colors:Io,alpha:[.7,.4,0]},bubbles:{rate:4,angle:-90,spread:20,speed:[10,22],life:[1,2.4],gravity:-20,drag:1.5,wander:30,size:[1.6,2.6],colors:[15263976],alpha:[0,.6,.6,0]},ash:{rate:8,angle:95,spread:40,speed:[8,20],life:[5,9],gravity:4,drag:.5,wind:2,wander:20,size:[2,2],colors:[10132122,6974058],alpha:[0,.7,.7,0],collide:"die",area:[700,8]}});for(let t of Object.keys(Dh))Object.freeze(Dh[t]);var Nk=Object.freeze(["speed","gravity","wander","area"]);var bp=128,Dk=new Float32Array(bp*Fl),Pk=Object.freeze({blend:"alpha",lit:!1,gain:1,z:0,air:!1,on:null,absorb:1});var _p={smoke:{life:3.2,len:54,sizes:[2,3,5,6],lean:22,wob:3,grow:.62,colors:[11579568,9211020,6974058]},steam:{life:1.6,len:34,sizes:[2,3,4],lean:14,wob:2,grow:.5,colors:[16777215,15263976,12632256]}},Ck=Object.freeze(Object.keys(_p));var Wk=Math.PI*2;ne();ne();Yn();var u4=Object.freeze({crest:{len:[3,12],drift:.25,period:[2.4,5]},tuft:{len:[2,7],drift:.12,period:[3,6]},streak:{len:[5,34],drift:.5,period:[0,0]}}),h4=new Float32Array(2);var d4=Math.PI*2;on();ne();var vp=Object.freeze({EMPTY:0,SOLID:1,SAND:2,WATER:3,SMOKE:4,FIRE:5});var{EMPTY:Pl,SOLID:g4,SAND:b4,WATER:Ap,SMOKE:Ph,FIRE:_4}=vp;var v4=1<<Pl|1<<Ap|1<<Ph,A4=1<<Pl|1<<Ph,k4=1<<Pl;ne();var z4=new Float32Array(2);ne();var Cl=Object.freeze({biped:Object.freeze([0,.5]),hop:Object.freeze([0,0]),walk:Object.freeze([0,.5,.75,.25]),trot:Object.freeze([0,.5,.5,0]),gallop:Object.freeze([0,.1,.6,.5]),bound:Object.freeze([0,0,.5,.5]),tripod:Object.freeze([0,.5,.5,0,0,.5]),ripple:Object.freeze([0,.5,1/3,5/6,2/3,1/6]),tetrapod:Object.freeze([0,.5,.5,0,0,.5,.5,0])});function Fi(){return{x:0,y:0,planted:!0,swing:0,stanceT:0}}ne();var N4=Math.PI*2;var Ul=48,D4=new Float64Array(Ul+1),P4=new Float64Array(Ul+1),C4=new Float64Array(Ul+1);ne();var tT=Math.PI*2;var eT=Fi();ne();var aT=Math.PI*2;var Tp=()=>({x:0,y:0,tx:1,ty:0,curv:0});var oT=Tp();var sT=new Float64Array(3);ne();var uT=Object.freeze({front:Math.PI/2,threeQuarter:Math.PI/4,side:0,threeQuarterBack:-Math.PI/4,back:-Math.PI/2,sideLeft:Math.PI,threeQuarterLeft:3*Math.PI/4,threeQuarterBackLeft:-3*Math.PI/4}),hT={1:[["side",0]],2:[["front",Math.PI/2],["side",0]],3:[["front",Math.PI/2],["side",0],["back",-Math.PI/2]],4:[["front",Math.PI/2],["3/4",Math.PI/4],["side",0],["back",-Math.PI/2]],5:[["front",Math.PI/2],["3/4",Math.PI/4],["side",0],["3/4 back",-Math.PI/4],["back",-Math.PI/2]],8:[["front",Math.PI/2],["3/4",Math.PI/4],["side",0],["3/4 back",-Math.PI/4],["back",-Math.PI/2],["3/4 back L",-3*Math.PI/4],["side L",Math.PI],["3/4 L",3*Math.PI/4]]};var Li=[];function Ch(t,e,n,a,r,o=0){let s=null;for(let i=0;i<Li.length;i++)if(Li[i].name===t){s=Li[i];break}return s||(s={name:t,x:0,y:0,w:0,h:0,t:0},Li.push(s)),s.x=e,s.y=n,s.w=a,s.h=r,s.t=o,s}var dT=new Float64Array(4),Sp=new Map,Ep=new Map;var Ii=t=>Sp.get(t),Uh=t=>Ep.get(t),Oi=()=>Li;ne();ne();var Bh=Object.freeze({hero:24,actor:14,subject:40,crowd:10,tiny:6,closeup:80}),qh=24,zp=Object.freeze(["face","snout","muzzle","beak","bill","nose","mouth","jaw","eye","eyes","brow"]),Rp=-.2,Fp=40;function jl(t,e){let n=(t>>16&255)-(e>>16&255),a=(t>>8&255)-(e>>8&255),r=(t&255)-(e&255);return Math.sqrt(.3*n*n+.59*a*a+.11*r*r)/255}function Lp(t,e={}){let n=t.G,a=n.w,r=n.bb,o=t.rig,s=t.info,i=[],l=[];if(r[2]<r[0])return{problems:i,notes:l};let c=Object.keys(t.part),f=r[3]-r[1]+1,u=new Uint32Array(33);for(let w=r[1];w<=r[3];w++)for(let E=r[0];E<=r[2];E++)u[n.part[w*a+E]]++;for(let w of c)t.squeezed[t.part[w]]&&u[t.part[w]]&&l.push(`part '${w}' is placed with fig.z() and drawn without fig.solid(k): in this view it is 0\u20131 px wide (wrap its shapes in fig.solid(k), k = its width across / its depth along u)`);for(let[w,E]of e.pairs??(o?o.pairs:[])){let P=t.part[w],F=t.part[E];if(P===void 0||F===void 0||!u[P]||!u[F])continue;let X=s.steps[P],B=s.base[P]-s.dim[P],$=s.base[F]-s.dim[F],q=X===s.steps[F];for(let Z=0;q&&Z<X;Z++)q=t.colors[s.key0[P]+Z]===t.colors[s.key0[F]+Z];if(q){let Z=Math.abs(B-$);Z<2?i.push(`limb-split: '${w}' and its far twin '${E}' are ${Z} ramp step${Z===1?"":"s"} apart (far: { dim: 2 } or far: { ramp })`):B>$&&B<=0&&i.push(`limb-split: '${w}' has its mid tone on the ramp's darkest step, so its far twin '${E}' cannot go under it (base: 1 or more on the near limb, or far: { ramp })`)}else{let Z=(V,J)=>t.colors[s.key0[V]+Math.max(0,Math.min(s.steps[V]-1,J))],et=jl(Z(P,B),Z(F,$));et<.12&&i.push(`limb-split: '${w}' and its far twin '${E}' are ${et.toFixed(2)} apart in colour, 0.12 needed (a darker or another-hued far ramp)`)}}if(!o)return{problems:i,notes:l};o.v[1]>.05&&f<Bh.closeup&&i.push(`whole-px: the body sits ${o.v[1].toFixed(2)} px off the px grid, smooth on a ${f} px figure (leave smooth off under ${Bh.closeup} px)`);let h=t.front,d=h>=.85?"front":h<=-.85?"back":"";if(!d||f<Fp)return{problems:i,notes:l};let m=w=>w.map(E=>t.part[E]).filter(E=>E!==void 0),g=m(o.head),y=m(o.face),M=(w,E,P)=>{if(w<1||E<1||w>=a-1||E>=n.h-1)return!1;let F=E*a+w;return P.includes(n.part[F])&&n.part[F-1]!==0&&n.part[F+1]!==0&&n.part[F-a]!==0&&n.part[F+a]!==0},S=o.eyes;if(S&&S.want>0){let w=S.on[0]+S.on[1];if(d==="back")w&&i.push(`view-drawn: back view shows ${w===1?"an eye":"eyes"}`);else if(w<S.want)i.push(`view-drawn: front view shows ${w} of ${S.want} eye${S.want===1?"":"s"} (eyes.spread: about half the head's half width)`);else{let E=0;for(let P=0;P<2;P++)if(S.on[P]){let F=!0,X=0;for(let B=0;B<S.h;B++)for(let $=0;$<S.w;$++){let q=S.x[P]+$+n.ox,Z=S.y[P]+B+n.oy;M(q,Z,g)?y.includes(n.part[Z*a+q])&&X++:F=!1}(!F||X*2>S.w*S.h)&&E++}E&&i.push(`view-drawn: front view: ${E===1?"an eye is":"both eyes are"} off the head, on its outline or on the snout (spread + w / 2 inside the head's half width \u2212 1, clear of the snout)`)}}if(d==="back"){let w=c.filter(P=>o.face.includes(P)||P.replace(/([a-z0-9])([A-Z])/g,"$1 $2").toLowerCase().split(/[^a-z]+/).some(F=>zp.includes(F))),E=m(w);for(let P of w){let F=t.part[P];if(F===void 0||!u[F])continue;let X=0;for(let B=r[1];B<=r[3];B++){let $=-1,q=-1;for(let Z=r[0];Z<=r[2];Z++)g.includes(n.part[B*a+Z])&&!E.includes(n.part[B*a+Z])&&($<0&&($=Z),q=Z);for(let Z=$+1;Z<q;Z++)n.part[B*a+Z]===F&&X++}X>=4&&i.push(`view-drawn: back view shows '${P}' on the back of the head, ${X} px (draw a face part before the head while fig.front < -0.2)`)}}let x=new Int8Array(33).fill(-1);o.legs.forEach((w,E)=>{let P=t.part[w];P!==void 0&&(x[P]=E)}),o.feet.forEach((w,E)=>{let P=t.part[w];P!==void 0&&x[P]<0&&(x[P]=E)});let p=1e9,b=-1;for(let w=r[1];w<=r[3];w++)for(let E=r[0];E<=r[2];E++)x[n.part[w*a+E]]>=0&&(w<p&&(p=w),w>b&&(b=w));if(o.v[0]>=2&&b>=p){let w=b-p+1,E=Math.max(3,Math.round(w*.2)),P=0,F=0,X=1e9,B=1e9,$=-1;for(let q=r[0];q<=r[2];q++)x[n.part[b*a+q]]>=0&&(q<B&&(B=q),$=q);for(let q=p;q<=r[3];q++){let Z=0,et=0,V=-1,J=0,G=0,k=!1,_=0;for(let T=r[0];T<=r[2]+1;T++){let R=T<=r[2]?n.part[q*a+T]:0,W=R?x[R]:-1;W!==V&&(V>=0&&(Z++,et>J&&(J=et)),et=0,V=W),et++,R?(G++,(W>=0||q>b&&T>=B&&T<=$)&&(k=!0)):(k&&G>_&&(_=G),G=0,k=!1)}if(q>b){_>F&&(F=_);continue}q>=p+(w>>1)&&Z>P&&(P=Z),q>b-E?_>F&&(F=_):q>b-2*E&&J>0&&J<X&&(X=J)}P<2?i.push(`view-drawn: ${d} view shows one leg (set the pair's roots apart across the body: the z of \`at\`)`):o.v[2]&&X<1e9&&F<=X&&i.push(`view-drawn: ${d} view: the feet are no wider than the legs, ${F} px on ${X} px (a plan limb's foot: [len, r, across])`)}return{problems:i,notes:l}}function qs(t,e){let n=t.G,a=n.bb,r=n.w;if(a[2]<a[0])return{w:0,h:0,bits:new Uint8Array(0)};let o=a[2]-a[0]+1,s=a[3]-a[1]+1,i=new Uint8Array(o*s),l=e?e.map(c=>t.part[c]).filter(c=>c!==void 0):null;for(let c=0;c<s;c++)for(let f=0;f<o;f++){let u=(c+a[1])*r+f+a[0],h=n.part[u];i[c*o+f]=h?l?l.includes(h)&&n.tone[u]!==1?1:0:1:0}return{w:o,h:s,bits:i}}var br=(t,e)=>(.2126*t.data[e]+.7152*t.data[e+1]+.0722*t.data[e+2])/255,Zn=(t,e)=>{if(!t.length)return NaN;let n=t.slice().sort((a,r)=>a-r);return n[Math.min(n.length-1,Math.max(0,Math.round(e*(n.length-1))))]};function jh(t,e,n={}){let a=t.width,r=t.height,o=de([a,r]),s=n.ring??o.px(4,3),i=Math.round(e.x),l=Math.round(e.y),c=Math.round(e.w),f=Math.round(e.h),u=(z,O)=>z>=0&&O>=0&&z<a&&O<r,h=[],d=[];for(let z=l-s;z<l+f+s;z++)for(let O=i-s;O<i+c+s;O++){if(O>=i&&O<i+c&&z>=l&&z<l+f||!u(O,z))continue;let C=(z*a+O)*4;h.push(br(t,C)),d.push(t.data[C]<<16|t.data[C+1]<<8|t.data[C+2])}let m=new Uint8Array(Math.max(0,c*f)),g=n.mask,y=[...new Set(d)],M=(z,O)=>{let C=((l+O)*a+i+z)*4,tt=t.data[C],mt=t.data[C+1],gt=t.data[C+2],St=1e9;for(let Et of y){let Mt=tt-(Et>>16),ot=mt-(Et>>8&255),bt=gt-(Et&255),nt=Mt*Mt+ot*ot+bt*bt;if(nt<St&&(St=nt),St<400)break}return St>=400},S=NaN;if(g&&g.w===c&&g.h===f){m.set(g.bits);let z=0,O=0;for(let C=0;C<f;C++)for(let tt=0;tt<c;tt++)m[C*c+tt]&&u(i+tt,l+C)&&(z++,M(tt,C)&&O++);S=z?O/z:0}else for(let z=0;z<f;z++)for(let O=0;O<c;O++)u(i+O,l+z)&&(m[z*c+O]=M(O,z)?1:0);let x=[],p=0,b=0,w=[-1,1,0,0],E=[0,0,-1,1];for(let z=0;z<f;z++)for(let O=0;O<c;O++){if(!m[z*c+O]||!u(i+O,l+z))continue;let C=br(t,((l+z)*a+i+O)*4);x.push(C);let tt=!1,mt=0;for(let gt=0;gt<4;gt++){let St=O+w[gt],Et=z+E[gt];if(St>=0&&Et>=0&&St<c&&Et<f&&m[Et*c+St]||!u(i+St,l+Et))continue;tt=!0;let ot=Math.abs(C-br(t,((l+Et)*a+i+St)*4));ot>mt&&(mt=ot)}tt&&(p++,mt>=.08&&b++)}let P=Zn(x,.5),F=Zn(h,.5),X=Math.abs(P-F),B=Zn(x,.9)-Zn(x,.1),$=p?b/p:0,q=NaN,Z=NaN,et=NaN,V=NaN,J=NaN,G=NaN,k=n.face;if(k&&k.w===c&&k.h===f){let z=[],O=[],C=[],tt=1e9,mt=1e9,gt=-1,St=-1;for(let Et=0;Et<f;Et++)for(let Mt=0;Mt<c;Mt++)if(k.bits[Et*c+Mt]&&u(i+Mt,l+Et)){let ot=br(t,((l+Et)*a+i+Mt)*4);z.push(ot),k.bits[Et*c+Mt]===1&&O.push(ot),Mt<tt&&(tt=Mt),Mt>gt&&(gt=Mt),Et<mt&&(mt=Et),Et>St&&(St=Et)}if(z.length>=6){let Et=Zn(O.length>=6?O:z,.5);J=Zn(z,.5),et=Et,q=0,G=O.length>=Np?Et:J;let Mt=J,ot=[0,0,0,0,0,0,0,0];for(let wt=mt;wt<=St;wt++)for(let _t=tt;_t<=gt;_t++){if(!k.bits[wt*c+_t]||!u(i+_t,l+wt))continue;let Nt=0;for(let H=-1;H<=1;H++)for(let ct=-1;ct<=1;ct++){let Tt=_t+ct,pt=wt+H;(ct||H)&&(Tt<0||pt<0||Tt>=c||pt>=f||!k.bits[pt*c+Tt]||!u(i+Tt,l+pt)||(ot[Nt++]=br(t,((l+pt)*a+i+Tt)*4)))}if(Nt<5)continue;let Dt=ot.slice(0,Nt).sort((H,ct)=>H-ct),Vt=Dt[Nt>>1]-br(t,((l+wt)*a+i+_t)*4);Vt>q&&(q=Vt,Mt=Dt[Nt>>1])}V=0;for(let wt=0;wt<z.length;wt++)Math.abs(z[wt]-Mt)<=.12&&V++;let bt=n.over&&n.over.w===c&&n.over.h===f?n.over:null,nt=!!bt;if(bt){for(let wt=0;wt<bt.bits.length;wt++)if(bt.bits[wt]){nt=!1;break}}let ut=[];if(!nt)for(let wt=mt-3;wt<=St+3;wt++)for(let _t=tt-3;_t<=gt+3;_t++){if(_t<0||wt<0||_t>=c||wt>=f||k.bits[wt*c+_t]||!m[wt*c+_t]||!u(i+_t,l+wt))continue;let Nt=Math.abs(br(t,((l+wt)*a+i+_t)*4)-Et);_t>0&&wt>0&&_t<c-1&&wt<f-1&&m[wt*c+_t-1]&&m[wt*c+_t+1]&&m[(wt-1)*c+_t]&&m[(wt+1)*c+_t]?C.push(Nt):ut.push(Nt)}if(C.length<4)for(let wt=0;wt<ut.length;wt++)C.push(ut[wt]);C.length>=4&&(Z=Zn(C,.5))}}let _=0,T=0,R=NaN,W=0;{let z=f,O=-1;for(let ot=0;ot<f;ot++)for(let bt=0;bt<c;bt++)m[ot*c+bt]&&(ot<z&&(z=ot),ot>O&&(O=ot));W=O>=z?O-z+1:0;let C=z+Math.ceil(W*(n.headShare??.34)),tt=[],mt=(ot,bt)=>br(t,((l+bt)*a+i+ot)*4),gt=(ot,bt)=>ot>0&&bt>0&&ot<c-1&&bt<f-1&&u(i+ot,l+bt)&&m[bt*c+ot]&&m[bt*c+ot-1]&&m[bt*c+ot+1]&&m[(bt-1)*c+ot]&&m[(bt+1)*c+ot];for(let ot=z;ot<C&&ot<f;ot++)for(let bt=0;bt<c;bt++)gt(bt,ot)&&tt.push(mt(bt,ot));let St=tt.length>=4?(Zn(tt,.1)+Zn(tt,.9))/2:0,Et=NaN,Mt=[0,0,0,0,0,0,0,0];for(let ot=z;ot<C&&ot<f;ot++)for(let bt=0;bt<c;bt++){if(!gt(bt,ot))continue;let nt=mt(bt,ot);if(nt>St)continue;let ut=0,wt=0;for(let Vt=-1;Vt<=1;Vt++)for(let H=-1;H<=1;H++){if(!(H||Vt))continue;let ct=bt+H,Tt=ot+Vt;if(ct<0||Tt<0||ct>=c||Tt>=f||!m[Tt*c+ct]||!u(i+ct,l+Tt))continue;let pt=mt(ct,Tt);Mt[ut++]=pt,pt>St&&wt++}if(ut<7||wt<5)continue;let _t=Mt.slice(0,ut).sort((Vt,H)=>Vt-H),Nt=_t[ut>>1],Dt=Nt-nt;Dt>_&&(_=Dt,Et=Nt)}if(tt.length>=4&&(R=Zn(tt,.9)-Zn(tt,.1)),Et===Et)for(let ot=0;ot<tt.length;ot++)Math.abs(tt[ot]-Et)<=.08&&T++}let D={},N=n.minPart??.12,U=n.partRing??o.px(3,2);if(n.parts)for(let z of Object.keys(n.parts)){let O=n.parts[z];if(!O||O.w!==c||O.h!==f){D[z]={px:0,contrast:NaN,ok:!0,range:NaN};continue}let C=[],tt=c+2*U,mt=new Uint8Array(tt*(f+2*U)),gt=[[],[],[]],St=[[],[],[]];for(let ot=0;ot<f;ot++)for(let bt=0;bt<c;bt++){if(!O.bits[ot*c+bt]||!u(i+bt,l+ot))continue;let nt=((l+ot)*a+i+bt)*4;gt[0].push(t.data[nt]),gt[1].push(t.data[nt+1]),gt[2].push(t.data[nt+2]),C.push(br(t,nt));for(let ut=-U;ut<=U;ut++)for(let wt=-U;wt<=U;wt++){let _t=bt+wt,Nt=ot+ut,Dt=(Nt+U)*tt+_t+U;if(mt[Dt]||!u(i+_t,l+Nt)||(mt[Dt]=1,_t>=0&&Nt>=0&&_t<c&&Nt<f&&m[Nt*c+_t]))continue;let Vt=((l+Nt)*a+i+_t)*4;St[0].push(t.data[Vt]),St[1].push(t.data[Vt+1]),St[2].push(t.data[Vt+2])}}let Et=ot=>Math.round(Zn(ot[0],.5))<<16|Math.round(Zn(ot[1],.5))<<8|Math.round(Zn(ot[2],.5)),Mt=gt[0].length>=2&&St[0].length>=4?jl(Et(gt),Et(St)):NaN;D[z]={px:gt[0].length,contrast:Mt,ok:!(Mt<N),range:C.length?Zn(C,.9)-Zn(C,.1):NaN}}let v=[];if(x.length<8)v.push(`only ${x.length} figure px found in the box: pass o.mask (figureMask) or check the box`);else{(n.features??n.role==="hero")&&W>=qh&&(_<(n.minMark??.25)?v.push(`face: no eye with skin round it in the head (the top ${Math.round((n.headShare??.34)*100)} % of the figure; strongest dark mark ${_.toFixed(2)} < ${n.minMark??.25}): it reads as a blob (an eye in the outline colour on a lighter face patch: createBiped face: true, head share \u2265 0.3)`):T<8&&v.push(`face: the tone round the eye covers only ${T} px: the face is too small to read (head share \u2265 0.3, a shorter hair cap, createBiped face: true)`),R===R&&R<.15&&v.push(`head: its inside spans only ${R.toFixed(2)} in luma: hair, skin and eye are one value under this light (hair 2+ steps off the skin, a lighter face patch)`));for(let z of Object.keys(D)){let O=D[z];O.ok||v.push(`part '${z}': only ${O.contrast.toFixed(2)} (colour distance) from what is behind it: it vanishes (contrastRamp(color, against), or a hue the background does not have)`)}$<.55&&v.push(`silhouette: only ${Math.round($*100)} % of its edge stands \u2265 0.08 off what is beside it: it melts into the surroundings (darken the outline side away from the key, add a rim on the lit side, or move it off a same-value area)`),X<.05&&$<.75&&v.push(`value: the figure (${P.toFixed(2)}) sits on the same value as its surroundings (${F.toFixed(2)}): step its ramps apart or put it on a lighter / darker area`),B<.1&&v.push(`form: the inside spans only ${B.toFixed(2)} in luma under this light: the key flattens it (a ramp with more value range, a lit edge, less ambient on it)`),q===q&&q<Math.max(.15,.5*G)&&v.push(`face: the darkest marks sit only ${q.toFixed(2)} under the skin (${G.toFixed(2)}): the eye and brow do not read (an eye in the outline colour, a brow mark, form tones turned to the light, characters.md \xA70.6)`),Z===Z&&Z<.1&&v.push(`face: the skin (\xB1${Z.toFixed(2)}) is the same value as the hair and top round it under this light: the head reads as one blob (hair 2+ steps darker, a top off the key's hue, characters.md \xA70.6)`)}return{ok:v.length===0,problems:v,px:x.length,edge:$,figLuma:P,bgLuma:F,sep:X,range:B,faceLuma:et,faceMark:q,faceSep:Z,faceSkin:V,visible:S,headMark:_,skinPx:T,headRange:R,parts:D}}var Xh=Object.freeze({head:Object.freeze(["head","face","hair","hat","hood","ear","ears","beak","snout","jaw","horn","horns","brow","eye","eyes"]),legs:Object.freeze(["leg","legs","shoe","shoes","foot","feet","boot","boots","thigh","shin","knee","paw","paws","hoof","hooves"])});function Ip(t){let e={},n=t.rig;for(let a of Object.keys(t.part)){let r=a.replace(/([a-z0-9])([A-Z])/g,"$1 $2").toLowerCase().split(/[^a-z]+/),o=n&&(n.head.includes(a)||n.face.includes(a))?"head":n&&(n.legs.includes(a)||n.feet.includes(a))?"legs":r.some(s=>Xh.head.includes(s))?"head":r.some(s=>Xh.legs.includes(s))?"legs":"body";(e[o]||(e[o]=[])).push(a)}return e}var Gh=Object.freeze(["head","face"]),Op=Object.freeze(["hair","hat","hood","cap","helm","helmet"]),Np=12,Dp=new Uint8Array(0);function Pp(t){let e=t.rig,n=Object.keys(t.part),a=e&&Array.isArray(e.head)?n.filter(r=>e.head.includes(r)&&!Gh.includes(r)):n.filter(r=>r.replace(/([a-z0-9])([A-Z])/g,"$1 $2").toLowerCase().split(/[^a-z]+/).some(o=>Op.includes(o)));return a.length?qs(t,a):null}function Cp(t,e=Gh){let n=e.filter(l=>t.part[l]!==void 0);if(!n.length)return null;let a=qs(t,n),r=t.G,o=r.bb,s=r.w,i=t.info;for(let l=0;l<a.h;l++)for(let c=0;c<a.w;c++){if(!a.bits[l*a.w+c])continue;let f=(l+o[1])*s+c+o[0],u=r.part[f];!i.flat[u]&&i.base[u]>i.dim[u]&&r.tone[f]===i.key0[u]&&(a.bits[l*a.w+c]=2)}return a}function $h(t,e={}){let n=[],a=Math.floor(e.camX??0),r=Math.floor(e.camY??0);for(let o of Oi()){if(e.names&&!e.names.includes(o.name))continue;let s=Ii(o.name)?Uh(o.name):void 0,i={x:o.x-a,y:o.y-r,w:o.w,h:o.h},l={};if(e.roles&&e.roles[o.name]&&(l.role=e.roles[o.name]),s){l.mask=qs(s);let u=s.front<=Rp,h=u?null:Cp(s);h&&(l.face=h,l.over=Pp(s)??{w:l.mask.w,h:l.mask.h,bits:Dp}),u&&(l.features=!1)}let c=jh(t,i,l),f=[];if(s){let u=Lp(s);f=u.notes;for(let h of u.problems)c.problems.push(h);u.problems.length&&(c.ok=!1)}if(s&&e.parts!==!1){let u=e.parts||Ip(s),h={};for(let d of Object.keys(u)){let m=u[d].filter(g=>s.part[g]!==void 0);m.length&&(h[d]=qs(s,m))}Object.keys(h).length&&(c.parts=jh(t,i,{mask:l.mask,parts:h}).parts)}n.push({name:o.name,...c,notes:f})}return n}Yn();on();var ET=Math.PI*2;Yn();on();ne();var PT=Math.PI*2;var UT=new Float64Array(2);var jT=Math.PI*2,XT=Object.freeze({});var GT=Object.freeze({});ne();Yn();on();var f6=Math.PI*2,u6=Object.freeze(["idle","run","anticipate","rise","apex","fall","land","climb"]);var h6=new Uint8Array([0,1,2,3,3,3,4,5]);var d6=Object.freeze(["idle","travel","air","land","slide","wall","climb","sit","swim"]),Xp=Object.freeze({PHASE:0,CLIMB:1,AIRK:2,LANDK:3,SPEEDK:4,TIME:5,SWIM:9,K:10,STRIDE:11,TURN:12});ne();var w6=Math.PI*2,qp=8,Gp=9,$p=10,Hp=11,Wp=12,Vp=13,Yp=14,g6=Object.freeze({FEET:0,PITCH:qp,LIFT:Gp,SY:$p,TAIL:Hp,HEAD:Wp,EAR:Vp,SIZE:Yp});var T6=Math.PI*2,S6=Object.freeze(["sine","linear","hold","bounce","in","out"]);var Kp=Object.freeze({left:"\u25C0",right:"\u25B6",up:"\u25B2",down:"\u25BC",arrowL:"\u2190",arrowR:"\u2192",arrowU:"\u2191",arrowD:"\u2193",heart:"\u2665",bolt:"\u26A1",diamond:"\u25C6",dot:"\u2022",ellipsis:"\u2026",times:"\xD7",check:"\u2713",cursor:"\uE002"});var Zp={A:".###./#...#/#...#/#####/#...#/#...#/#...#",B:"####./#...#/#...#/####./#...#/#...#/####.",C:".####/#..../#..../#..../#..../#..../.####",D:"####./#...#/#...#/#...#/#...#/#...#/####.",E:"#####/#..../#..../####./#..../#..../#####",F:"#####/#..../#..../####./#..../#..../#....",G:".####/#..../#..../#.###/#...#/#...#/.####",H:"#...#/#...#/#...#/#####/#...#/#...#/#...#",I:"###/.#./.#./.#./.#./.#./###",J:"..###/...#./...#./...#./...#./#..#./.##..",K:"#...#/#..#./#.#../##.../#.#../#..#./#...#",L:"#..../#..../#..../#..../#..../#..../#####",M:"#...#/##.##/#.#.#/#.#.#/#...#/#...#/#...#",N:"#...#/##..#/##..#/#.#.#/#..##/#..##/#...#",O:".###./#...#/#...#/#...#/#...#/#...#/.###.",P:"####./#...#/#...#/####./#..../#..../#....",Q:".###./#...#/#...#/#...#/#.#.#/#..#./.##.#",R:"####./#...#/#...#/####./#.#../#..#./#...#",S:".####/#..../#..../.###./....#/....#/####.",T:"#####/..#../..#../..#../..#../..#../..#..",U:"#...#/#...#/#...#/#...#/#...#/#...#/.###.",V:"#...#/#...#/#...#/#...#/.#.#./.#.#./..#..",W:"#...#/#...#/#...#/#.#.#/#.#.#/#.#.#/.#.#.",X:"#...#/#...#/.#.#./..#../.#.#./#...#/#...#",Y:"#...#/#...#/.#.#./..#../..#../..#../..#..",Z:"#####/....#/...#./..#../.#.../#..../#####",0:".###./#...#/#..##/#.#.#/##..#/#...#/.###.",1:".#./##./.#./.#./.#./.#./###",2:".###./#...#/....#/...#./..#../.#.../#####",3:"####./....#/....#/.###./....#/....#/####.",4:"...#./..##./.#.#./#..#./#####/...#./...#.",5:"#####/#..../####./....#/....#/#...#/.###.",6:".###./#..../#..../####./#...#/#...#/.###.",7:"#####/....#/...#./...#./..#../..#../..#..",8:".###./#...#/#...#/.###./#...#/#...#/.###.",9:".###./#...#/#...#/.####/....#/....#/.###.",".":"./././././#/#",",":"./././././#/#/#",":":"./#/#/././#/#",";":"./#/#/././#/#/#","!":"#/#/#/#/#/./#","?":".###./#...#/....#/..##./..#../...../..#..","'":"#/#",'"':"#.#/#.#","-":"..../..../..../####","+":"...../..#../..#../#####/..#../..#..","/":"....#/....#/...#./..#../.#.../#..../#....","\\":"#..../#..../.#.../..#../...#./....#/....#","(":".#/#./#./#./#./#./.#",")":"#./.#/.#/.#/.#/.#/#.","[":"##/#./#./#./#./#./##","]":"##/.#/.#/.#/.#/.#/##","%":"##..#/##.#./...#./..#../.#.../.#.##/#..##","#":".#.#./.#.#./#####/.#.#./#####/.#.#./.#.#.","*":"...../#.#.#/.###./#####/.###./#.#.#","=":"..../..../####/..../####","<":"...#/..#./.#../#.../.#../..#./...#",">":"#.../.#../..#./...#/..#./.#../#...",_:"...../...../...../...../...../...../#####","`":"#./.#","{":".##/.#./.#./#../.#./.#./.##","}":"##./.#./.#./..#/.#./.#./##.","&":".##../#..#./#..#./.##../#.#.#/#..#./.##.#","@":".###./#...#/#.###/#.#.#/#.###/#..../.####",$:"..#../.####/#.#../.###./..#.#/####./..#..","~":"...../...../.#..#/#.##.","^":".#./#.#","|":"#/#/#/#/#/#/#","\u25C0":"...#/..##/.###/####/.###/..##/...#","\u25B6":"#.../##../###./####/###./##../#...","\u25B2":"......./...#.../..###../.#####./#######","\u25BC":"......./......./#######/.#####./..###../...#...","\u2190":"...../..#../.#.../#####/.#.../..#..","\u2192":"...../..#../...#./#####/...#./..#..","\u2191":"..#../.###./#.#.#/..#../..#../..#../..#..","\u2193":"..#../..#../..#../..#../#.#.#/.###./..#..","\u2665":"......./.##.##./#######/#######/.#####./..###../...#...","\u26A1":"...##/..##./.##../#####/..##./.##../##...","\uE002":"#..../##.../###../####./###../##.../#....","\u25C6":"...../..#../.###./#####/.###./..#..","\u2022":".../.../.#./###/.#.","\u2026":"...../...../...../...../...../...../#.#.#","\xD7":".../.../#.#/.#./#.#","\u2713":"...../....#/...#./#.#../.#...","\u2013":"...../...../...../#####","\u2014":"......./......./......./#######","\u2018":".#/##","\u2019":"##/#.","\u201C":".#.#/####","\u201D":"####/#.#.","\xB0":".#./#.#/.#.","\xB7":"./././#","\u2212":"..../..../..../####","\xF7":"...../..#../...../#####/...../..#..","\xB1":"...../..#../..#../#####/..#../..#../#####"},Qp={a:".##./#..#/####/#..#/#..#",b:"###./#..#/###./#..#/###.",c:".###/#.../#.../#.../.###",d:"###./#..#/#..#/#..#/###.",e:"####/#.../###./#.../####",f:"####/#.../###./#.../#...",g:".###/#.../#.##/#..#/.###",h:"#..#/#..#/####/#..#/#..#",i:"#/#/#/#/#",j:"..#/..#/..#/#.#/.#.",k:"#..#/#.#./##../#.#./#..#",l:"#../#../#../#../###",m:"#...#/##.##/#.#.#/#...#/#...#",n:"#..#/##.#/#.##/#..#/#..#",o:".##./#..#/#..#/#..#/.##.",p:"###./#..#/###./#.../#...",q:".##./#..#/#..#/#.#./.#.#",r:"###./#..#/###./#.#./#..#",s:".###/#.../.##./...#/###.",t:"###/.#./.#./.#./.#.",u:"#..#/#..#/#..#/#..#/.##.",v:"#...#/#...#/.#.#./.#.#./..#..",w:"#...#/#...#/#.#.#/#.#.#/.#.#.",x:"#..#/#..#/.##./#..#/#..#",y:"#.#/#.#/.#./.#./.#.",z:"####/...#/.##./#.../####"},Jp={M:"##...##/###.###/#######/##.#.##/##...##/##...##/##...##",N:"##..##/###.##/###.##/######/##.###/##.###/##..##",W:"##...##/##...##/##...##/##.#.##/##.#.##/#######/.##.##.",X:"##..##/##..##/.####./..##../.####./##..##/##..##",K:"##..##/##.##./####../###.../####../##.##./##..##",V:"##..##/##..##/##..##/##..##/.####./.####./..##..",Y:"##..##/##..##/.####./..##../..##../..##../..##..",Z:"######/...###/...##./..##../.##.../###.../######",0:".####./##..##/##.###/######/###.##/##..##/.####.",2:".####./##..##/....##/...##./..##../.##.../######",4:"...##./..###./.####./##.##./######/...##./...##.",7:"######/....##/...##./...##./..##../..##../..##..","%":"##..##/##.##./...##./..##../.##.../.##.##/##..##","#":".##.##./.##.##./#######/.##.##./#######/.##.##./.##.##.","*":"....../#.##.#/.####./######/.####./#.##.#","/":"....##/....##/...##./..##../.##.../##..../##....","?":".####./##..##/....##/...##./..##../....../..##..","&":".###../##.##./##.##./.###../##.###/##.##./.###.#","@":".####./##..##/##.###/##.#.#/##.###/##..../.#####","\u2665":"......./.##.##./#######/#######/.#####./..###../...#...","\u26A1":"...###/..###./.###../######/..###./.###../###...","\u25C0":"...#/..##/.###/####/.###/..##/...#","\u25B6":"#.../##../###./####/###./##../#...","\u25B2":"......./...#.../..###../.#####./#######","\u25BC":"......./......./#######/.#####./..###../...#...","\uE002":"#..../##.../###../####./###../##.../#....","\u25C6":"...../..#../.###./#####/.###./..#..","\u2713":"....../....##/...##./##.##./.###../..#...","\u2026":"......../......../......../......../......../##.##.##/##.##.##","\xB0":".##./#..#/#..#/.##."},t2={A:".#./#.#/###/#.#/#.#",B:"##./#.#/##./#.#/##.",C:".##/#../#../#../.##",D:"##./#.#/#.#/#.#/##.",E:"###/#../##./#../###",F:"###/#../##./#../#..",G:".##/#../#.#/#.#/.##",H:"#.#/#.#/###/#.#/#.#",I:"#/#/#/#/#",J:"..#/..#/..#/#.#/.#.",K:"#.#/#.#/##./#.#/#.#",L:"#../#../#../#../###",M:"#...#/##.##/#.#.#/#...#/#...#",N:"#..#/##.#/#.##/#..#/#..#",O:".#./#.#/#.#/#.#/.#.",P:"##./#.#/##./#../#..",Q:".#./#.#/#.#/#.#/.##",R:"##./#.#/##./#.#/#.#",S:".##/#../.#./..#/##.",T:"###/.#./.#./.#./.#.",U:"#.#/#.#/#.#/#.#/###",V:"#.#/#.#/#.#/#.#/.#.",W:"#...#/#...#/#.#.#/#.#.#/.#.#.",X:"#.#/#.#/.#./#.#/#.#",Y:"#.#/#.#/.#./.#./.#.",Z:"###/..#/.#./#../###",0:"###/#.#/#.#/#.#/###",1:".#/##/.#/.#/.#",2:"##./..#/.#./#../###",3:"##./..#/.#./..#/##.",4:"#.#/#.#/###/..#/..#",5:"###/#../##./..#/##.",6:".##/#../###/#.#/###",7:"###/..#/.#./.#./.#.",8:"###/#.#/###/#.#/###",9:"###/#.#/###/..#/##.",".":"./././#",",":"./././#/#",":":"./#/./#","!":"#/#/#/./#","?":"##./..#/.#./.../.#.","-":".../.../###","+":".../.#./###/.#.","/":"..#/..#/.#./#../#..","(":".#/#./#./#./.#",")":"#./.#/.#/.#/#.","'":"#/#","%":"#.#/..#/.#./#../#.#","=":".../###/.../###","<":"..#/.#./#../.#./..#",">":"#../.#./..#/.#./#..","[":"##/#./#./#./##","]":"##/.#/.#/.#/##",_:".../.../.../.../###","*":".../#.#/.#./#.#","\u25C0":"..#/.##/###/.##/..#","\u25B6":"#../##./###/##./#..","\u25B2":"...../..#../.###./#####","\u25BC":"...../#####/.###./..#..","\u2665":"#.#/###/###/.#.","\u26A1":"..#/.#./###/.#./#..","\u25C6":".../.#./###/.#.","\u2022":".../.../#","\xD7":".../#.#/.#./#.#","\u2713":".../..#/#.#/.#.","\uE002":"#../##./###/##./#..",'"':"#.#/#.#","#":"#.#/###/#.#/###/#.#",$:".##/##./.#./.##/##.","&":".#./#.#/.#./#.#/.##",";":"./#/./#/#","@":".##./#..#/#.##/#.../.###","\\":"#../#../.#./..#/..#","^":".#./#.#","`":"#./.#","{":".#/.#/#./.#/.#","|":"#/#/#/#/#","}":"#./#./.#/#./#.","~":"..../..../.#.#/#.#.","\u2190":"..#../.#.../#####/.#.../..#..","\u2192":"..#../...#./#####/...#./..#..","\u2191":"..#../.###./#.#.#/..#../..#..","\u2193":"..#../..#../#.#.#/.###./..#..","\u2026":"...../...../...../...../#.#.#","\u2013":"..../..../####","\u2014":"....../....../######","\u2018":".#/##","\u2019":"##/#.","\u201C":".#.#/####","\u201D":"####/#.#.","\xB0":".#./#.#/.#.","\xB7":"././#","\u2212":".../.../###","\xF7":".#./.../###/.../.#.","\xB1":".#./###/.#./.../###"},e2={"\u201A":",","\u201E":'"',"\u2032":"'","\u2033":'"',"\u2010":"-","\u2011":"-","\u2012":"-","\u2015":"\u2014","\u2039":"<","\u203A":">","\xAB":"<","\xBB":">","\u2715":"\xD7","\u2716":"\xD7","\u2219":"\xB7","\xB4":"'",\u02BC:"\u2019"};function ql(t,e){t.set(160,{bits:null,w:0,h:0,adv:e,yo:0});for(let[n,a]of Object.entries(e2)){let r=t.get(a.charCodeAt(0));r&&!t.has(n.charCodeAt(0))&&t.set(n.charCodeAt(0),r)}}function oo(t,e=0){let n=t.split("/"),a=0;for(let i of n)i.length>a&&(a=i.length);let r=0;for(;r<n.length-1&&!n[r].includes("#");)r++;let o=n.length-r,s=new Uint8Array(a*o);for(let i=0;i<o;i++){let l=n[r+i];for(let c=0;c<l.length;c++)l.charCodeAt(c)===35&&(s[i*a+c]=1)}return{bits:s,w:a,h:o,adv:a+1,yo:e+r}}function n2(t){let e=t.w+1,n=t.h,a=t.bits,r=new Uint8Array(e*n);for(let o=0;o<n;o++)for(let s=0;s<t.w;s++)a[o*t.w+s]&&(r[o*e+s]=1,r[o*e+s+1]=1);return{bits:r,w:e,h:n,adv:e+1,yo:t.yo}}function io(t,e,n){for(let a of t.split(" "))a.length===2&&n.set(a.charCodeAt(0)<<16|a.charCodeAt(1),e)}var Xl="LT LV LY TA AT AV VA AY YA TJ FA PA FJ PJ VJ YJ WA AW T. T, Y. Y, V. V, P. P, F. F, W. W, 7. 7, L' A' 'A /A A\\ T- -T Y- -Y",a2="lt lv ly ta at av va ay ya tj fa pa fj pj Ta Tc Td Te Tg To Tq Ts Va Ya Fa Pa Ty Tu Tr Tm Tn t. t, y. y, v. v, p. p, f. f, r. r,";function r2(){let t=new Map;for(let[n,a]of Object.entries(Zp))t.set(n.charCodeAt(0),oo(a));for(let[n,a]of Object.entries(Qp))t.set(n.charCodeAt(0),oo(a,2));let e=new Map;return io(Xl,-1,e),io(a2,-1,e),io("L'",-2,e),ql(t,4),{name:"ui",height:7,lineHeight:10,space:4,glyphs:t,kern:e,missing:oo("####/#..#/#..#/#..#/#..#/#..#/####"),scale:1}}function o2(t){let e=new Map;for(let[a,r]of t.glyphs)a>=97&&a<=122||e.set(a,n2(r));for(let[a,r]of Object.entries(Jp))e.set(a.charCodeAt(0),oo(r));for(let a=97;a<=122;a++)e.set(a,e.get(a-32));let n=new Map;return io(Xl,-1,n),io(Xl.toLowerCase(),-1,n),ql(e,5),{name:"bold",height:7,lineHeight:11,space:5,glyphs:e,kern:n,missing:oo("#####/#...#/#...#/#...#/#...#/#...#/#####"),scale:1}}function i2(){let t=new Map;for(let[n,a]of Object.entries(t2))t.set(n.charCodeAt(0),oo(a));for(let n=97;n<=122;n++)t.set(n,t.get(n-32));let e=new Map;return io("LT LY LV TA AT TJ",-1,e),io("lt ly lv ta at tj",-1,e),ql(t,3),{name:"tiny",height:5,lineHeight:7,space:3,glyphs:t,kern:e,missing:oo("###/#.#/#.#/#.#/###"),scale:1}}var Gl=r2(),Hh=o2(Gl),Wh=i2();ne();function $l(t){return Math.max(1,Math.round(de(t).k))}var Vh=new WeakMap;function Yh(t,e=$l(t)){let n=Math.max(1,Math.round(e));if(n===1)return t;let a=Vh.get(t);a||Vh.set(t,a=new Map);let r=a.get(n);return r||(r={unit:n,base:t,get width(){return Math.floor((t.width??Fn().w)/n)},get height(){return Math.floor((t.height??Fn().h)/n)},rect:(o,s,i,l,c,f)=>t.rect(o*n,s*n,i*n,l*n,c,f),px:(o,s,i,l)=>t.rect(Math.round(o)*n,Math.round(s)*n,n,n,i,l),bitmap:(o,s,i,l,c,f,u,h=1)=>t.bitmap(o,s,i,Math.round(l)*n,Math.round(c)*n,f,u,h*n),clip:(o,s,i,l)=>t.clip(o*n,s*n,i*n,l*n),unclip:()=>t.unclip()},a.set(n,r)),r}var Kh=Object.freeze({ink:789518,fill:1842208,fillAlpha:.94,cell:2500139,frame:9211028,frameLo:5921378,inner:1118484,text:14606050,textHi:16777215,textDim:10132130,textOff:6052964,accent:13684952,barFrom:6974066,barTo:11842748,ghost:15790320,keyCap:12895436,keyLip:8026754,keyLegend:1842208});function c2(t={}){let e={...Kh,...t},n={window:{fill:e.fill,fillAlpha:e.fillAlpha,frame:e.frame,frameLo:e.frameLo,inner:e.inner,cut:1,ornament:!0,accent:e.accent},tag:{fill:e.fill,fillAlpha:e.fillAlpha,frame:e.frame,frameLo:e.frameLo,inner:null,cut:1},cell:{fill:e.cell,frame:e.frameLo,inner:null,cut:1},strip:{fill:e.fill,fillAlpha:Math.min(e.fillAlpha,.86),frame:e.frame,frameLo:e.frame,inner:null,cut:0},...t.panels??{}};return{...e,font:t.font??Gl,fontBold:t.fontBold??Hh,fontTiny:t.fontTiny??Wh,shadow:t.shadow===void 0?e.ink:t.shadow,panels:n,keyLabels:{left:"\u2190",right:"\u2192",up:"\u2191",down:"\u2193",confirm:"Z",cancel:"X",pause:"ESC",...t.keyLabels??{}},actions:{up:"up",down:"down",left:"left",right:"right",confirm:"confirm",cancel:"cancel",...t.actions??{}},cursor:t.cursor??"\uE002"}}var oS=c2();function Ni(t,e={}){let n=t.split("/"),a=n.length,r=0;for(let i of n)i.length>r&&(r=i.length);let o=new Map;for(let i=0;i<a;i++){let l=n[i];for(let c=0;c<l.length;c++){let f=l[c];if(f==="."||f===" ")continue;let u=o.get(f);u||(u=new Uint8Array(r*a),o.set(f,u)),u[i*r+c]=1}}let s=[];for(let[i,l]of o){let c=e[i]!==void 0?e[i]:e["#"]!==void 0?e["#"]:Kh.text;s.push({bits:l,color:c})}return{w:r,h:a,layers:s}}var iS=Object.freeze({heart:Ni(".##.##./#######/#######/.#####./..###../...#..."),diamond:Ni("..#../.###./#####/.###./..#.."),more:Ni("#####/.###./..#.."),cursor:Ni("#.../##../###./####/###./##../#..."),marker:Ni(".###./#####/##.##/#####/.###.")});ne();var Hl=new WeakMap;function Zh(t){return!!t&&typeof t.startRendering=="function"}function ce(t,e){let n=e.context;if(!Zh(n)){t.connect(e);return}let a=Hl.get(e);if(!a){Hl.set(e,e),t.connect(e);return}let r=n.createGain();r.connect(a),t.connect(r),Hl.set(e,r)}var Qh=new WeakMap;function td(t){let e=Qh.get(t);if(e)return e;let n=Math.floor(t.sampleRate);e=t.createBuffer(1,n,t.sampleRate);let a=e.getChannelData(0),r=Sa(24301);for(let o=0;o<n;o++)a[o]=r()*2-1;return Qh.set(t,e),e}function en(t,e,n,a,r,o,s,i,l=.004){let c=t.createOscillator(),f=t.createGain();return c.type=n,c.frequency.setValueAtTime(Math.max(1,r),a),o!==r&&c.frequency.exponentialRampToValueAtTime(Math.max(1,o),a+s),f.gain.setValueAtTime(0,a),f.gain.linearRampToValueAtTime(i,a+l),f.gain.exponentialRampToValueAtTime(8e-4,a+s),ce(c,f),ce(f,e),c.start(a),c.stop(a+s+.02),c}function Nn(t,e,n,a,r,o,s,i,l,c=.003,f=0){let u=t.createBufferSource(),h=t.createBiquadFilter(),d=t.createGain();u.buffer=td(t),u.loop=!0,h.type=n,h.Q.value=s,h.frequency.setValueAtTime(Math.max(10,r),a),o!==r&&h.frequency.exponentialRampToValueAtTime(Math.max(10,o),a+i),d.gain.setValueAtTime(0,a),d.gain.linearRampToValueAtTime(l,a+c),d.gain.exponentialRampToValueAtTime(8e-4,a+i),ce(u,h),ce(h,d),ce(d,e),u.start(a,f%.9),u.stop(a+i+.02)}var Yl={jump(t,e,n,a,r){return en(t,e,"square",n,250*a,540*a,.1,.1*r),en(t,e,"triangle",n,500*a,1080*a,.08,.1*r),.12},land(t,e,n,a,r){return en(t,e,"sine",n,130*a,48*a,.14,.5*r,.002),Nn(t,e,"lowpass",n,900,220,.7,.07,.22*r),.16},land_hard(t,e,n,a,r){return en(t,e,"sine",n,110*a,36*a,.24,.7*r,.002),Nn(t,e,"lowpass",n,1600,180,.7,.16,.4*r),.26},whoosh(t,e,n,a,r){return Nn(t,e,"bandpass",n,700*a,3200*a,1.4,.17,.5*r,.03,.31),.19},hit(t,e,n,a,r){return Nn(t,e,"highpass",n,900,2400,.7,.07,.42*r,.001,.12),en(t,e,"square",n,210*a,80*a,.09,.22*r,.001),en(t,e,"sine",n,95*a,50*a,.12,.4*r,.001),.13},hurt(t,e,n,a,r){let o=en(t,e,"sawtooth",n,330*a,110*a,.28,.2*r,.004),s=t.createOscillator(),i=t.createGain();return s.frequency.value=28,i.gain.value=26,ce(s,i),i.connect(o.frequency),s.start(n),s.stop(n+.3),Nn(t,e,"bandpass",n,1200,400,1,.16,.22*r,.002,.5),.3},pickup(t,e,n,a,r){return en(t,e,"sine",n,1175*a,1175*a,.22,.2*r,.002),en(t,e,"sine",n+.06,1760*a,1760*a,.32,.2*r,.002),en(t,e,"triangle",n+.06,3520*a,3520*a,.14,.05*r,.002),.4},ignite(t,e,n,a,r){return Nn(t,e,"bandpass",n,240,2600,.9,.55,.45*r,.12,.2),en(t,e,"sine",n,196*a,392*a,.7,.22*r,.15),en(t,e,"sine",n+.22,784*a,784*a,.5,.12*r,.01),en(t,e,"sine",n+.3,1175*a,1175*a,.5,.1*r,.01),.85},ui_move(t,e,n,a,r){return en(t,e,"triangle",n,700*a,700*a,.045,.22*r,.002),.06},ui_select(t,e,n,a,r){return en(t,e,"triangle",n,660*a,660*a,.06,.22*r,.002),en(t,e,"triangle",n+.055,990*a,990*a,.12,.22*r,.002),.19},ui_back(t,e,n,a,r){return en(t,e,"triangle",n,560*a,560*a,.06,.2*r,.002),en(t,e,"triangle",n+.055,392*a,392*a,.12,.2*r,.002),.19},dash(t,e,n,a,r){return Nn(t,e,"bandpass",n,500,2600,.8,.2,.5*r,.012,.66),en(t,e,"sawtooth",n,420*a,140*a,.16,.08*r,.004),.22},step(t,e,n,a,r){return Nn(t,e,"lowpass",n,1400*a,500*a,.8,.045,.22*r,.001,.4),.05},blip(t,e,n,a,r){return en(t,e,"square",n,440*a,420*a,.04,.09*r,.002),.05},error(t,e,n,a,r){return en(t,e,"square",n,150*a,140*a,.07,.14*r,.002),en(t,e,"square",n+.1,120*a,110*a,.1,.14*r,.002),.22},death(t,e,n,a,r){return en(t,e,"sawtooth",n,420*a,55*a,.9,.2*r,.006),en(t,e,"sine",n,210*a,40*a,.9,.3*r,.006),Nn(t,e,"lowpass",n,3e3,200,.7,.7,.25*r,.01,.05),.95},splash(t,e,n,a,r){return Nn(t,e,"lowpass",n,3800*a,500*a,.6,.36,.45*r,.006,.77),en(t,e,"sine",n,300*a,90*a,.12,.2*r,.002),.4},growl(t,e,n,a,r){let o=en(t,e,"sawtooth",n,90*a,60*a,.6,.3*r,.05),s=t.createOscillator(),i=t.createGain();return s.frequency.value=17,i.gain.value=14,ce(s,i),i.connect(o.frequency),s.start(n),s.stop(n+.62),Nn(t,e,"lowpass",n,500,260,1,.5,.2*r,.05,.6),.62},explosion(t,e,n,a,r){return Nn(t,e,"lowpass",n,2400*a,120*a,.8,.9,.7*r,.004,.1),en(t,e,"sine",n,90*a,30*a,.7,.8*r,.003),Nn(t,e,"highpass",n,2500,1200,.7,.08,.3*r,.001,.45),.95},generic(t,e,n,a,r){return en(t,e,"sine",n,520*a,480*a,.08,.2*r,.003),.1}},dS=Object.freeze(Object.keys(Yl)),Jh={land_soft:["land",1],land_heavy:["land_hard",1],double_jump:["jump",1.5],wall_jump:["jump",1.18],swing:["whoosh",1],swish:["whoosh",1.2],throw:["whoosh",1.3],flap:["whoosh",.6],gust:["whoosh",.4],footstep:["step",1],footstep_stone:["step",1.2],footstep_metal:["step",1.6],footstep_wood:["step",1],footstep_soft:["step",.8],footstep_water:["splash",2.2],ladder_step:["step",1.4],break:["hit",.8],smash:["hit",.7],crumble:["hit",.6],coin:["pickup",1.2],save:["pickup",.75],power_on:["ignite",1],power_up:["ignite",1.3],ui_pause:["ui_select",.75],ui_open:["ui_select",1.25],ui_close:["ui_back",1],splash_in:["splash",1],splash_out:["splash",1.3],drip:["pickup",2.2],thunder:["explosion",.5],boom:["explosion",1],roar:["growl",.8],creak:["growl",1.8]};var f2=[[/step|foot/,"step",1],[/jump|bounce|boing|hop/,"jump",1],[/land|thud|drop/,"land",1],[/explo|boom|blast|thunder/,"explosion",1],[/swing|whip|swish|whoosh|throw|gust|flap|puff|vent|slash|swipe/,"whoosh",1],[/hit|smash|break|clank|fire|impact|punch|slam|knock/,"hit",1],[/hurt|pain|damage/,"hurt",1],[/pickup|chime|coin|gem|collect|get|recover|read/,"pickup",1],[/ignite|light|power|burn|activate/,"ignite",1],[/select|confirm|open/,"ui_select",1],[/back|cancel|close/,"ui_back",1],[/^ui|move|tick|hover/,"ui_move",1],[/dash|charge|rush/,"dash",1],[/die|death/,"death",1],[/splash|water|drip|swim/,"splash",1],[/blip|talk|voice/,"blip",1],[/fail|error|deny/,"error",1],[/roar|growl|rumble|creak/,"growl",1]],Wl=new Map;function ed(t){let e=Wl.get(t);if(e)return e;let n=t.replace(/-/g,"_");if(n!==t)return e=ed(n),Wl.set(t,e),e;if(Yl[t])e=[t,1];else if(Jh[t])e=Jh[t];else{for(let[a,r,o]of f2)if(a.test(t)){e=[r,o];break}if(!e){let a=0;for(let r=0;r<t.length;r++)a=a*31+t.charCodeAt(r)>>>0;e=["generic",.7+a%13/12]}}return Wl.set(t,e),e}function Gs(t,e,n,a){let[r,o]=ed(n),s=a&&a.gain!==void 0?a.gain:1;if(s<=0)return 0;let i=o*(a&&a.pitch!==void 0?a.pitch:1),l=Math.max(t.currentTime,a&&a.when!==void 0?a.when:0)+.001;return Yl[r](t,e,l,i,s)}var Di={hum:["lowpass",260,1.2,.14,55,0,0],machine:["lowpass",320,1.5,.18,48,3.3,80],rain:["highpass",2400,.5,.12,0,0,0],wind:["bandpass",520,.8,.16,0,.13,320],water:["lowpass",900,.7,.12,0,.4,260],fire:["bandpass",1300,.6,.1,0,7,500],default:["lowpass",800,.6,.1,0,0,0]},u2=Object.freeze(Object.keys(Di).filter(t=>t!=="default"));function h2(t){if(Di[t])return Di[t];let e=t.replace(/-/g,"_");for(let n of u2)if(e.includes(n))return Di[n];return Di.default}function nd(t,e,n,a){let[r,o,s,i,l,c,f]=h2(n),u=(a&&a.gain!==void 0?a.gain:1)*i,h=t.currentTime+.001,d=t.createBufferSource(),m=t.createBiquadFilter(),g=t.createGain();d.buffer=td(t),d.loop=!0,m.type=r,m.frequency.value=o,m.Q.value=s,g.gain.setValueAtTime(0,h),g.gain.linearRampToValueAtTime(u,h+.08),ce(d,m),ce(m,g),ce(g,e),d.start(h);let y=null;if(l>0){y=t.createOscillator();let x=t.createGain();y.type="triangle",y.frequency.value=l,x.gain.value=.5,ce(y,x),ce(x,g),y.start(h)}let M=null;if(c>0){M=t.createOscillator();let x=t.createGain();M.frequency.value=c,x.gain.value=f,ce(M,x),x.connect(m.frequency),M.start(h)}let S=!1;return{stop(x=.1){if(S)return;S=!0;let p=t.currentTime;g.gain.cancelScheduledValues(p),g.gain.setTargetAtTime(0,p,Math.max(.005,x/4)),d.stop(p+x+.05),y&&y.stop(p+x+.05),M&&M.stop(p+x+.05)}}}var d2={c:0,d:2,e:4,f:5,g:7,a:9,b:11};function ad(t){if(typeof t=="number")return t;let e=/^([A-Ga-g])([#b]?)(-?\d)$/.exec(String(t).trim());if(!e)throw new Error(`note "${t}" is not a note (C4, F#3, Bb2 or a MIDI number)`);let n=d2[e[1].toLowerCase()]+(e[2]==="#"?1:e[2]==="b"?-1:0);return(Number(e[3])+1)*12+n}var rd=t=>440*Math.pow(2,(ad(t)-69)/12);function Br(t,e,n,a,r,o){let s=t.createGain();return s.gain.setValueAtTime(0,e),s.gain.linearRampToValueAtTime(a,e+n),r>n&&s.gain.setValueAtTime(a,e+r),s.gain.setTargetAtTime(0,Math.max(e+n,e+r),o/4),s}function da(t,e,n,a,r,o,s=0){let i=t.createOscillator();return i.type=n,i.frequency.setValueAtTime(Math.max(1,a),r),s&&i.detune.setValueAtTime(s,r),ce(i,e),i.start(r),i.stop(o),i}var Vl={pluck:{len:.3,play(t,e,n,a,r,o){let i=n+r+.18,l=t.createBiquadFilter();l.type="lowpass",l.Q.value=2,l.frequency.setValueAtTime(Math.min(16e3,a*8),n),l.frequency.exponentialRampToValueAtTime(Math.max(80,a*1.5),n+r+.18);let c=Br(t,n,.004,.16*o,.02,r+.18);return ce(l,c),ce(c,e),da(t,l,"sawtooth",a,n,i+.05),da(t,l,"triangle",a*2,n,i+.05),r+.18}},bass:{len:.28,play(t,e,n,a,r,o){let i=n+r+.08,l=t.createBiquadFilter();l.type="lowpass",l.Q.value=4,l.frequency.setValueAtTime(Math.min(4e3,a*6),n),l.frequency.exponentialRampToValueAtTime(Math.max(60,a*2),n+Math.min(.2,r));let c=Br(t,n,.006,.22*o,r,.08);return ce(l,c),ce(c,e),da(t,l,"sawtooth",a,n,i+.05),da(t,c,"sine",a/2,n,i+.05),r+.08}},lead:{len:.25,play(t,e,n,a,r,o){let i=n+r+.06,l=Br(t,n,.01,.09*o,r,.06);ce(l,e);let c=da(t,l,"square",a,n,i+.05),f=t.createOscillator(),u=t.createGain();return f.frequency.value=5.5,u.gain.setValueAtTime(0,n),u.gain.linearRampToValueAtTime(a*.012,n+Math.min(.3,r)),ce(f,u),u.connect(c.frequency),f.start(n),f.stop(i+.05),r+.06}},pad:{len:1.2,play(t,e,n,a,r,o){let i=n+r+.6,l=t.createBiquadFilter();l.type="lowpass",l.Q.value=.7,l.frequency.value=Math.min(6e3,a*3);let c=Br(t,n,Math.min(.35,r*.4),.07*o,r,.6);return ce(l,c),ce(c,e),da(t,l,"sawtooth",a,n,i+.05,-7),da(t,l,"sawtooth",a,n,i+.05,7),r+.6}},bell:{len:.1,play(t,e,n,a,r,o){let s=1.4+r,i=n+s,l=Br(t,n,.002,.14*o,.002,s);ce(l,e);let c=Br(t,n,.002,.06*o,.002,s*.4);return ce(c,e),da(t,l,"sine",a,n,i+.05),da(t,c,"sine",a*2.76,n,i+.05),s}},organ:{len:.4,play(t,e,n,a,r,o){let i=n+r+.05,l=Br(t,n,.01,.08*o,r,.05);return ce(l,e),da(t,l,"sine",a,n,i+.05),da(t,l,"sine",a*2,n,i+.05),da(t,l,"triangle",a/2,n,i+.05),r+.05}},bowed:{len:.6,play(t,e,n,a,r,o){let i=n+r+.16,l=t.createBiquadFilter();l.type="lowpass",l.Q.value=1.2,l.frequency.value=Math.min(9e3,a*5);let c=t.createBiquadFilter();c.type="peaking",c.frequency.value=900,c.Q.value=1.4,c.gain.value=5;let f=Br(t,n,Math.min(.09,r*.3),.1*o,r,.16);ce(l,c),ce(c,f),ce(f,e);let u=da(t,l,"sawtooth",a,n,i+.05),h=da(t,l,"sawtooth",a,n,i+.05,4),d=t.createOscillator(),m=t.createGain();return d.frequency.value=5.2,m.gain.setValueAtTime(0,n),m.gain.setValueAtTime(0,n+Math.min(.15,r*.5)),m.gain.linearRampToValueAtTime(a*.009,n+Math.min(.4,r)),ce(d,m),m.connect(u.frequency),m.connect(h.frequency),d.start(n),d.stop(i+.05),Nn(t,f,"bandpass",n,a*3,a*3,1.5,r+.16*.5,.05,Math.min(.08,r*.3)),r+.16}},kick:{len:.25,play(t,e,n,a,r,o){let s=a>0?a:140;return en(t,e,"sine",n,s,s*.32,r,.75*o,.002),Nn(t,e,"lowpass",n,2400,300,.7,.03,.2*o,.001),r}},snare:{len:.16,play(t,e,n,a,r,o){return Nn(t,e,"bandpass",n,2600,1400,.8,r,.45*o,.001,.4),en(t,e,"triangle",n,a>0?a:200,(a>0?a:200)*.7,r*.6,.25*o,.001),r}},clap:{len:.14,play(t,e,n,a,r,o){let s=a>0?a:1500;for(let i=0;i<3;i++)Nn(t,e,"bandpass",n+i*.011,s,s,1.1,.02,.38*o,.001,.13*i);return Nn(t,e,"bandpass",n+.03,s,s*.7,.9,r,.2*o,.002,.5),r+.03}},hat:{len:.05,play(t,e,n,a,r,o){return Nn(t,e,"highpass",n,a>0?a:7e3,a>0?a:7e3,.9,r,.22*o,.001,.7),r}}},m2=Object.freeze(Object.keys(Vl));function od(t,e,n,a,r={}){let o=Vl[n]??Vl.pluck,s=Math.max(t.currentTime,r.when??t.currentTime);return o.play(t,e,s,a,Math.max(.01,r.len??o.len),r.gain??1)}var $s=Math.PI/2,p2=1.5;function Oo(t,e,n,a,r){if(t.setValueAtTime(a,e),n<=0){t.setValueAtTime(r,e);return}let o=r>a;for(let s=1;s<=8;s++){let i=s/8,l=o?Math.sin(i*$s):1-Math.cos(i*$s);t.linearRampToValueAtTime(a+(r-a)*l,e+n*i)}}function Kl(t,e){let n=e,a=e,r=0,o=0;t.value=e;let s={valueAt(i){if(o<=0||i>=r+o)return a;if(i<=r)return n;let l=(i-r)/o,c=a>n?Math.sin(l*$s):1-Math.cos(l*$s);return n+(a-n)*c},fade(i,l,c){let f=s.valueAt(l);t.cancelScheduledValues(l),Oo(t,l,c,f,i),n=f,a=i,r=l,o=c},get target(){return a}};return s}function Zl(t,e,n){let a=e&&n.loopEnd&&n.loopEnd>.1&&n.loopEnd<t?n.loopEnd:t,r=e&&n.loopStart&&n.loopStart>0&&n.loopStart<a-.2?n.loopStart:0,o=e?Math.max(0,Math.min(n.xfade||0,(a-r)/3)):0;return{S:r,E:a,X:o}}function Hs(t,e,n,a){let r=t.createGain();ce(r,n);let o=Kl(r.gain,0),s=a.rate&&a.rate>0?a.rate:1,i=!!a.loop,l=e.duration,c=a.duration&&a.duration>.05&&a.duration<l?a.duration:l,{S:f,E:u,X:h}=Zl(c,i,a),d=(u-h)/s,m=(u-h-f)/s,g=h/s,y=[],M=0,S=!1,x=!1,p=0;function b(E,P,F,X){let B=t.createBufferSource(),$=t.createGain();B.buffer=e,B.playbackRate.value=s,ce(B,$),ce($,r);let q=1/0;i&&h>0?(P?Oo($.gain,E,g,0,1):$.gain.setValueAtTime(1,E),Oo($.gain,E+X,g,1,0),q=E+X+g+.03,B.start(E,F),B.stop(q)):i?(B.loop=!0,B.loopStart=f,B.loopEnd=u,B.start(E,0)):(B.start(E,0),q=E+l/s+.03),y.push({src:B,g:$,end:q})}return{out:r,fader:o,loop:i,period:m,xfade:g,length:c,stream:!1,get stopped(){return x},done(E){return x?y.length===0||E>y[y.length-1].end:!i&&S&&E>y[0].end},start(E,P,F){S||(S=!0,p=E,o.fade(P,E,F),b(E,!1,0,d),M=E+d)},tick(E){if(!(!S||x)){if(i&&h>0)for(M<E&&(M=E+.02);M-E<p2;)b(M,!0,f,m),M+=m;for(;y.length>1&&y[0].end<E;)y.shift().g.disconnect()}},stop(E,P){if(x)return;x=!0,o.fade(0,E,P);let F=E+P+.05;for(let X of y){try{X.src.stop(F)}catch{}X.end=Math.min(X.end,F)}},dispose(){for(let E of y)E.g.disconnect();y.length=0,r.disconnect()},position(E){if(!S)return 0;let P=E-p;return P<d||m<=0?P*s:f+(P-d)%m*s},pause(){},resume(){}}}var Ws=new WeakMap,Ql=new WeakMap;function x2(t){let e=Ws.get(t),n=e&&e.pop();if(!n){let a=new Audio;a.preload="auto";let r=t.createMediaElementSource(a),o=t.createGain();ce(r,o),n={el:a,src:r,g:o,until:0,resume:!1},Ql.set(t,(Ql.get(t)||0)+1)}return n.until=0,n.resume=!1,n.g.gain.cancelScheduledValues(t.currentTime),n.g.gain.value=0,n}function y2(t,e){e.el.pause(),e.el.removeAttribute("src");try{e.el.load()}catch{}e.g.disconnect();let n=Ws.get(t);n||(n=[],Ws.set(t,n)),n.push(e)}function id(t){let e=Ws.get(t);return{made:Ql.get(t)||0,idle:e?e.length:0}}function Jl(t,e,n,a){let r=t.createGain();ce(r,n);let o=Kl(r.gain,0),s=!!a.loop,i=[],l=0,c=!1,f=!1,u=1/0,h=!1,d=!1,m=!1,g=!1,y=!1,M=null;function S(){let $=x2(t);return $.el.src=e,ce($.g,r),i.push($),$}function x($,q){try{Math.abs($.el.currentTime-q)>.01&&($.el.currentTime=q)}catch{}let Z=$.el.play();Z&&typeof Z.catch=="function"&&Z.catch(et=>{et&&et.name==="NotAllowedError"&&!m&&!y&&(y=!0,a.onBlocked&&a.onBlocked())})}let p=S(),b=()=>{},w=new Promise($=>{let q=!1,Z=G=>{q||(q=!0,clearTimeout(J),p.el.removeEventListener("canplay",et),p.el.removeEventListener("error",V),g=!G,$(G))};b=Z;let et=()=>Z(!0),V=()=>Z(!1);p.el.addEventListener("canplay",et),p.el.addEventListener("error",V);let J=setTimeout(()=>Z(!p.el.error),a.timeout||6e3);p.el.readyState>=3&&Z(!0)}),E=()=>a.duration&&a.duration>.05?a.duration:Number.isFinite(p.el.duration)?p.el.duration:0,P=null,F=()=>{if(P)return P;let $=E(),q=Zl($,s,a);return s&&q.X<.05&&(q.X=Math.min(.05,q.E/3)),$>0&&(P=q),q};function X($){if(d=!1,f||h||m)return;let{S:q,X:Z}=F(),et=i[l],V=i[1-l]||S();V.until=0,x(V,q),V.g.gain.cancelScheduledValues($),et.g.gain.cancelScheduledValues($),Oo(V.g.gain,$,Z,0,1),Oo(et.g.gain,$,Z,1,0),et.until=$+Z+.15,l=i.indexOf(V),B.loops++}let B={out:r,fader:o,loop:s,stream:!0,ready:w,get failed(){return g},loops:0,get stopped(){return f},get elements(){return i.length},done($){return f?$>u:!s&&c&&p.el.ended},start($,q,Z){if(!(c||m)&&(c=!0,o.fade(q,$,Z),p.g.gain.setValueAtTime(1,t.currentTime),x(p,0),s)){let et=S(),{S:V}=F();if(V>0)try{et.el.currentTime=V}catch{}}},tick($){if(!c||f||h||m)return;let q=F();for(let V=0;V<i.length;V++){let J=i[V];if(J.until&&$>J.until){J.until=0,J.el.pause();try{J.el.currentTime=q.S}catch{}}}if(!s||d||q.E<=0)return;let Z=i[l],et=q.E-q.X-Z.el.currentTime;Z.el.ended||et<=.02?X($):et<.3&&(d=!0,M=setTimeout(()=>{M=null,X(t.currentTime)},et*1e3))},stop($,q){f||(f=!0,M&&(clearTimeout(M),M=null),o.fade(0,$,q),u=$+q+.1)},dispose(){if(!m){m=!0,f=!0,M&&(clearTimeout(M),M=null),b(!1);for(let $ of i)y2(t,$);i.length=0,r.disconnect()}},position(){return c&&i[l]?i[l].el.currentTime:0},pause(){if(!(h||m)){h=!0,M&&(clearTimeout(M),M=null,d=!1);for(let $ of i)$.resume=!$.el.paused,$.resume&&$.el.pause()}},resume(){if(!(!h||m)){h=!1;for(let $ of i){if(!$.resume)continue;$.resume=!1;let q=$.el.play();q&&typeof q.catch=="function"&&q.catch(()=>{})}}}};return B}var M2=new Set(["play","stinger","duck","stopv","note"]);async function Vs(t,e){let n=globalThis.OfflineAudioContext;if(typeof n!="function")throw new Error("renderAudioTrace: no OfflineAudioContext (browser only)");let a=e.sampleRate??44100,r=e.from??0,o=Math.max(.05,e.seconds),s=Math.ceil(o*a),i=new n(e.channels??2,s,a),l=Zs({context:i,manifest:e.manifestUrl?void 0:e.manifest??{},manifestUrl:e.manifestUrl||void 0,storageKey:null,seed:e.seed,pauseWhenHidden:!1});if(e.volumes)for(let[x,p]of Object.entries(e.volumes))l.setVolume(x,p);await l.unlock(),await l.preloadAsync();let c=128/a,f=new Map;for(let x of t){let p=x.t-r;if(p<0){if(M2.has(x.op)&&p<-.25)continue;p=0}if(p>=o)continue;let b=Math.floor(p/c+1e-6),w=f.get(b);w||(w=[],f.set(b,w)),w.push(x)}let u=Math.max(c,e.tickEvery??.1);for(let x=u;x<o;x+=u){let p=Math.floor(x/c+1e-6);f.has(p)||f.set(p,[])}let h=new Map,d=new Map,m=x=>{let p=x.id;switch(x.op){case"play":{let b=l.play(p,x.o);b&&x.h!==void 0&&d.set(x.h,b);break}case"stopv":l.stop(d.get(x.h)??0,x.a);break;case"loop":h.set(x.h,l.loop(p,x.o));break;case"hstop":h.get(x.h)?.stop(x.a);break;case"hgain":h.get(x.h)?.setGain(x.a,x.b);break;case"hpos":h.get(x.h)?.setPosition(x.a,x.b);break;case"music":p===null?l.stopMusic(x.a):l.playMusic(p,{fade:x.a});break;case"amb":l.playAmbience(p,{fade:x.a});break;case"scene":l.setScene(p,{fade:x.a});break;case"stinger":l.stinger(p,x.o);break;case"note":l.note(p,x.a,x.o);break;case"duck":l.duck(x.a,x.b,x.c,x.d);break;case"lowpass":l.setLowpass(x.a,x.b);break;case"volume":l.setVolume(p,x.a);break;case"muted":l.setMuted(x.a);break;case"listener":l.setListener(x.a,x.b);break;default:break}},g=async()=>{for(let x=0;x<200&&l.stats().queued>0;x++)await new Promise(p=>setTimeout(p,10))},y=[...f.keys()].sort((x,p)=>x-p),M=f.get(0);if(M){for(let x of M)m(x);l.update(),await g()}for(let x of y){if(x===0)continue;let p=f.get(x);i.suspend(x*c).then(async()=>{for(let b of p)m(b);l.update(),await g(),i.resume()})}let S=await i.startRendering();return l.dispose(),S}async function tc(t,e){let n=e.sampleRate??44100,a=e.from??0,r=Math.max(.05,e.seconds),o=Math.max(0,e.pre??2),s=t.loop>0?r/t.loop:0,i=s>0&&Math.abs(s-Math.round(s))<1e-6,l=i?Math.min(e.xfade??.5,r/4):0,c=a-o,f=a+r+l,u=t.events(c,f,c),h=await Vs(u,{from:0,seconds:f-c,sampleRate:n,manifest:e.manifest,manifestUrl:e.manifestUrl,volumes:e.volumes,seed:e.seed}),d=Math.round(o*n),m=Math.round(r*n),g=Math.round(l*n),y=[];for(let S=0;S<h.numberOfChannels;S++){let x=h.getChannelData(S),p=new Float32Array(m);p.set(x.subarray(d,d+m));for(let b=0;b<g;b++){let w=b/g;p[b]=x[d+b]*w+x[d+m+b]*(1-w)}y.push(p)}return{buffer:{sampleRate:n,numberOfChannels:y.length,length:m,getChannelData:S=>y[S]},seamless:i,xfade:l,events:u.length}}function Ys(t){let e=t.numberOfChannels,n=t.length,a=t.sampleRate,r=44+n*e*2,o=new Uint8Array(r),s=new DataView(o.buffer),i=(f,u)=>{for(let h=0;h<u.length;h++)o[f+h]=u.charCodeAt(h)};i(0,"RIFF"),s.setUint32(4,r-8,!0),i(8,"WAVE"),i(12,"fmt "),s.setUint32(16,16,!0),s.setUint16(20,1,!0),s.setUint16(22,e,!0),s.setUint32(24,a,!0),s.setUint32(28,a*e*2,!0),s.setUint16(32,e*2,!0),s.setUint16(34,16,!0),i(36,"data"),s.setUint32(40,n*e*2,!0);let l=[];for(let f=0;f<e;f++)l.push(t.getChannelData(f));let c=44;for(let f=0;f<n;f++)for(let u=0;u<e;u++){let h=Math.max(-1,Math.min(1,l[u][f]));s.setInt16(c,h<0?Math.round(h*32768):Math.round(h*32767),!0),c+=2}return o}function Ks(t){let e=0,n=0,a=0;for(let r=0;r<t.numberOfChannels;r++){let o=t.getChannelData(r);for(let s=0;s<o.length;s++){let i=Math.abs(o[s]);i>e&&(e=i),n+=i*i,a++}}return{peakDb:e>0?20*Math.log10(e):-1/0,rmsDb:n>0?10*Math.log10(n/a):-1/0}}var AS=1/60;var ec=Object.freeze(["master","music","ambience","sfx","ui"]),w2=Object.freeze({master:1,music:.8,ambience:.8,sfx:1,ui:.9}),Qs=24,g2=6,Js=8,b2=12,_2=.5,v2=340,nc=150,sd=780,Pi=Object.freeze({off:2e4,pause:900,underwater:520}),A2=Object.freeze({music:2,ambience:2}),k2=16,ld=.15,T2=8,cd=2,S2=Object.freeze(["jump","land","land_*","step*","hit","hit_*","hurt","pickup","ui_*"]),E2=()=>({music:{},ambience:{},sfx:{},scenes:{}}),fd=Object.freeze({id:"",playing:!1,pending:!1,stop(){},setPosition(){},setGain(){}}),ud=32,z2=Object.freeze(["x","y","gain","pitch","pan","delay","bus","fadeIn","fade","duck","len"]);function Zs(t={}){let e=typeof window<"u"?window:null,n=!!t.context,a=e?e.AudioContext||e.webkitAudioContext:void 0,r=e&&e.location?e.location.search:"",o=!n&&/[?&]mute=1(&|$)/.test(r)||t.muted===!0,s=(n||!!a)&&!o,i=s&&!n&&t.stream!==!1&&!/[?&]audiostream=0(&|$)/.test(r)&&!!e&&typeof e.Audio=="function"&&!!a&&typeof a.prototype.createMediaElementSource=="function",l=t.storageKey===void 0?"pixelcore.audio":t.storageKey,c=new Map,f=new Int16Array(Js+1);for(let[A,L]of Object.entries(t.voiceBudgets??{})){if(c.size>=Js)break;c.set(A,c.size+1),f[c.size]=Math.max(1,L|0)}let u=new Int16Array(Js+1),h=new Array(Js+1).fill(null),d=Sa(t.seed===void 0?658704:t.seed),m=(t.sfxCapMB===void 0?k2:t.sfxCapMB)*1048576,g=Object.assign({},w2),y=!1;try{if(l&&e&&e.localStorage){let A=JSON.parse(e.localStorage.getItem(l)||"null");if(A&&typeof A=="object"){for(let L of ec)typeof A[L]=="number"&&(g[L]=Math.min(1,Math.max(0,A[L])));y=!!A.muted}}}catch{}let M=t.manifest?dd(t.manifest).manifest:E2(),S="",x=!!t.manifest,p=null,b,w={},E=null,P=null,F=1,X=null,B=!1,$=null,q=0,Z=0,et=0,V=t.trace===!0||/[?&]audiotrace=1(&|$)/.test(r),J=0,G=0,k=[],_=()=>p?p.currentTime:0;function T(A,L,at,lt,ht,yt,$t,Yt){let Jt={t:_(),op:A,id:L};if(at){let Ze={};for(let an of z2)at[an]!==void 0&&(Ze[an]=at[an]);Jt.o=Ze}lt!==void 0&&(Jt.h=lt),ht!==void 0&&(Jt.a=ht),yt!==void 0&&(Jt.b=yt),$t!==void 0&&(Jt.c=$t),Yt!==void 0&&(Jt.d=Yt),k.push(Jt)}function R(A,L){return{id:L,playing:!1,pending:!1,stop(at=.12){V&&!J&&T("hstop",null,null,A,at)},setPosition(at,lt){V&&!J&&T("hpos",null,null,A,at,lt)},setGain(at,lt=.05){V&&!J&&T("hgain",null,null,A,at,lt)}}}let W=new Map,D=[],N=0,U=0,v=0,z=1,O=5,C=null,tt=0,mt=0,gt=0,St=0,Et=[],Mt=[],ot=[];function bt(A){return/^([a-z]+:)?\/\//i.test(A)||A.startsWith("/")||A.startsWith("data:")||A.startsWith("mem:")?A:S+A}function nt(A,L){let at=W.get(A);return at||(at={url:A,kind:L,data:null,buffer:null,fetching:null,decoding:null,failed:!1,used:0,pins:0,bytes:0,core:!1,set:0,hz:0},W.set(A,at)),at}function ut(A){if(A.data)return Promise.resolve(A.data);if(A.failed||typeof fetch!="function")return Promise.resolve(null);if(!A.fetching){let L=typeof performance<"u"?performance.now():0;A.fetching=fetch(A.url).then(at=>at.ok?at.arrayBuffer():null).then(at=>(A.fetching=null,!at||at.byteLength===0?(A.failed=!0,null):(L&&(O+=(performance.now()-L-O)*.25),A.data=at,at)),()=>(A.fetching=null,A.failed=!0,null))}return A.fetching}function wt(A=0){if(n)return p;if(b===void 0){b=null;try{let L=e?e.OfflineAudioContext||e.webkitOfflineAudioContext:void 0;L&&s&&(b=new L(1,1,44100))}catch{b=null}}if(A>0&&A!==44100&&b){let L=_t.get(A);if(L===void 0){L=null;try{L=new b.constructor(1,1,A)}catch{L=null}_t.set(A,L)}if(L)return L}return b||p}let _t=new Map;function Nt(A){if(A.used=++et,A.buffer)return Promise.resolve(A.buffer);let L=wt(A.hz);return A.failed||!L?Promise.resolve(null):(A.decoding||(A.decoding=ut(A).then(at=>at?L.decodeAudioData(at.slice(0)).then(lt=>lt,()=>(A.failed=!0,null)):null).then(at=>(A.decoding=null,at&&(A.buffer=at,A.kind==="sfx"?(A.bytes=at.length*at.numberOfChannels*4,U+=A.bytes,Vt(A)):Dt(A.kind)),at))),A.decoding)}function Dt(A){if(A==="sfx")return;let L=A2[A];for(;;){let at=0,lt=null;for(let ht of W.values())ht.kind!==A||!ht.buffer||(at++,ht.pins===0&&(!lt||ht.used<lt.used)&&(lt=ht));if(at<=L||!lt)return;lt.buffer=null}}function Vt(A){for(;U>m;){let L=null,at=!0;for(let lt of W.values()){if(lt.kind!=="sfx"||!lt.buffer||lt.bytes===0||lt.pins>0||lt.core||lt===A)continue;let ht=lt.set===z;(!L||at&&!ht||ht===at&&lt.used<L.used)&&(L=lt,at=ht)}if(!L)return;L.buffer=null,U-=L.bytes,L.bytes=0,v++}}function H(){for(;N<3&&D.length;){let A=D.shift(),L=W.get(A.url);if(!L||L.buffer||L.failed)continue;N++,(A.decode&&L.kind==="sfx"&&wt()?Nt(L):ut(L)).then(()=>{N--,H()})}}function ct(A,L,at=!0){let lt=nt(A,L);if(lt.buffer||lt.failed||lt.data&&(L!=="sfx"||!at))return;let ht=D.find(yt=>yt.url===A);ht?ht.decode=ht.decode||at:D.push({url:A,decode:at}),H()}let Tt=[],pt=[],ft=new Map,vt=0,At=new Float64Array(ud),It=0,Pt=0;function Q(A,L,at,lt){for(let ht=0;ht<at;ht++){let yt=A.createGain(),$t=typeof A.createStereoPanner=="function"?A.createStereoPanner():null;$t?(ce(yt,$t),ce($t,L)):ce(yt,L),lt.push({gain:yt,pan:$t,src:null,id:"",start:0,end:0,gen:0,wait:-1,cat:0})}}function Lt(){let A=p,L=A.createDynamicsCompressor();L.threshold.value=-6,L.knee.value=6,L.ratio.value=12,L.attack.value=.003,L.release.value=.15,ce(L,A.destination);for(let at of ec)w[at]=A.createGain();ce(w.master,L),X=A.createBiquadFilter(),X.type="lowpass",X.frequency.value=Pi.off,X.Q.value=.7,ce(X,w.master),ce(w.music,X),ce(w.ambience,X),ce(w.sfx,w.master),ce(w.ui,w.master),E=A.createGain(),ce(E,w.music),P=A.createGain(),ce(P,w.ambience),Q(A,w.sfx,Qs,Tt),Q(A,w.ui,g2,pt),it(0)}function it(A){if(!p)return;let L=p.currentTime;for(let at of ec){let lt=at==="master"&&y?0:g[at];A<=0?w[at].gain.value=lt:w[at].gain.setTargetAtTime(lt,L,A)}}function K(){try{l&&e&&e.localStorage&&e.localStorage.setItem(l,JSON.stringify(Object.assign({muted:y},g)))}catch{}}function Kt(){return p||!s||(p=t.context||new a({latencyHint:"interactive"}),Lt()),p}let te=()=>!!p&&(n||p.state==="running");function Qt(A){let L=null,at=[],lt=null,ht=null,yt=1.5,$t=0,Yt=null,Jt=Bt=>M[A][Bt],Ze=()=>A==="music"?E:P,an=Bt=>({loop:Bt.loop!==!1,xfade:Bt.loopXfade||0,duration:Bt.duration,loopStart:Bt.loopStart,loopEnd:Bt.loopEnd,onBlocked:mn});function mn(){i=!1,lt&&(lt.looper.dispose(),lt=null),L&&L.looper.stream&&(L.looper.dispose(),L=null),Yt=null,Ue()}let Tr=(Bt,Se)=>{let Ge=W.get(bt(Se.file));return i&&!!p&&!(Ge&&Ge.buffer)&&Bt!==""};function Ue(){if(!te()||!x)return;let Bt=p;if(L&&L.id===ht)return;if(!ht){ia(Bt.currentTime,yt);return}let Se=ht,Ge=Jt(Se);if(!Ge){ia(Bt.currentTime,yt);return}if(Yt===Se)return;Yt=Se;let Fa=++$t,ta=Ge.gain===void 0?1:Ge.gain;if(Tr(Se,Ge)){let Be;lt&&lt.id===Se?(Be=lt.looper,lt=null):Be=Jl(Bt,bt(Ge.file),Ze(),an(Ge)),Be.ready.then(kn=>{if(Yt===Se&&(Yt=null),Fa!==$t||ht!==Se||!p){Be.dispose();return}let Hn=p.currentTime,Aa=!!L;if(ia(Hn,yt),!kn){Be.dispose();return}Be.start(Hn+.02,ta,Aa?yt:Math.min(yt,.8)),L={id:Se,looper:Be,entry:null}});return}let ln=nt(bt(Ge.file),A);ln.pins++,Nt(ln).then(Be=>{if(ln.pins--,Yt===Se&&(Yt=null),Fa!==$t||ht!==Se||!p)return;let kn=p.currentTime,Hn=!!L;if(ia(kn,yt),!Be)return;let Aa=Hs(p,Be,Ze(),an(Ge));ln.pins++,Aa.start(kn+.02,ta,Hn?yt:Math.min(yt,.8)),L={id:Se,looper:Aa,entry:ln}})}function ia(Bt,Se){L&&(L.looper.stop(Bt,Se),at.push(L),L=null)}return{get id(){return L?L.id:null},get want(){return ht},get streamed(){return!!L&&L.looper.stream},get elements(){let Bt=lt?lt.looper.elements:0;L&&L.looper.stream&&(Bt+=L.looper.elements);for(let Se of at)Se.looper.stream&&(Bt+=Se.looper.elements);return Bt},get loops(){return L&&L.looper.stream?L.looper.loops:0},set(Bt,Se){ht=Bt,yt=Se,Ue()},apply:Ue,warm(Bt){if(!Bt||!te()||L&&L.id===Bt||Yt===Bt||lt&&lt.id===Bt)return;let Se=Jt(Bt);!Se||!Tr(Bt,Se)||(lt&&lt.looper.dispose(),lt={id:Bt,looper:Jl(p,bt(Se.file),Ze(),an(Se))})},tick(Bt){L&&L.looper.tick(Bt);for(let Se=at.length-1;Se>=0;Se--){let Ge=at[Se];Ge.looper.done(Bt)&&(Ge.looper.dispose(),Ge.entry&&Ge.entry.pins--,at.splice(Se,1),Dt(A))}},position(Bt){return L?L.looper.position(Bt):0},hold(Bt){L&&(Bt?L.looper.pause():L.looper.resume());for(let Se of at)Bt?Se.looper.pause():Se.looper.resume()},dispose(){L&&L.looper.dispose();for(let Bt of at)Bt.looper.dispose();lt&&lt.looper.dispose(),L=null,lt=null,at.length=0}}}let Zt=Qt("music"),Ht=Qt("ambience"),oe=null,fe=2;function se(A){let L=ft.get(A);return L||(L={last:-1,variant:-1,urls:null,tokens:1e3,tAt:0,loud:0,loudAt:-1,calls:0,starts:0,limited:0},ft.set(A,L)),L}function ve(A){let L=se(A);if(L.urls)return L.urls;let at=M.sfx[A];if(!at||!at.files||!at.files.length)return null;if(L.urls=at.files.map(bt),at.hz)for(let lt of L.urls)nt(lt,"sfx").hz=at.hz;return L.urls}function xe(A){if(M.sfx[A]||!M.aliases)return A;let L=M.aliases[A];return L===void 0?A:L}let We=null;function _e(A){if(!We){We=new Map;let at=M.sets;if(at)for(let lt of Object.keys(at)){if(lt==="core"||lt==="common")continue;let ht=he(at[lt]);for(let yt of ht)We.has(yt)||We.set(yt,ht)}}let L=We.get(A);if(!(!L||t.preloadSfx===!1))for(let at=0;at<L.length;at++)re(L[at],!0,!0)}function he(A){let L=[];if(!A)return L;let at=Object.keys(M.sfx);for(let lt of A)if(lt.startsWith("set:")){let ht=M.sets&&M.sets[lt.slice(4)];if(ht&&lt!=="set:core"&&lt!=="set:common")for(let yt of he(ht.filter($t=>!$t.startsWith("set:"))))L.includes(yt)||L.push(yt)}else if(lt.startsWith("category:")){let ht=lt.slice(9);for(let yt of at)M.sfx[yt].category===ht&&!L.includes(yt)&&L.push(yt)}else if(lt.endsWith("*")){let ht=lt.slice(0,-1);for(let yt of at)yt.startsWith(ht)&&!L.includes(yt)&&L.push(yt)}else M.sfx[lt]&&!L.includes(lt)&&L.push(lt);return L}function qe(){if(!(!s||t.preloadSfx===!1||!x))for(let A of he(M.sets&&M.sets.core||S2)){let L=ve(A);if(L)for(let at of L)nt(at,"sfx").core=!0,ct(at,"sfx")}}function vn(A,L){let at=b?44100:p?p.sampleRate:44100,lt=0;for(let ht of W.values())(ht.core||ht.pins>0)&&(lt+=ht.bytes);for(let ht of A){let yt=ve(ht),$t=M.sfx[ht];if(yt){if(kt($t)){L&&re(ht,!0,!1);continue}for(let Yt=0;Yt<yt.length;Yt++){let Jt=nt(yt[Yt],"sfx");L&&(Jt.set=z),!Jt.core&&(lt+=Jt.bytes||($t.durations&&$t.durations[Yt]?$t.durations[Yt]:1)*($t.hz||at)*4,ct(yt[Yt],"sfx",L&&lt<=m))}}}}function Ve(A){let L=M.scenes[A];return he(M.sets&&M.sets.common).concat(he(L&&L.sfx)).filter((at,lt,ht)=>ht.indexOf(at)===lt)}function Sn(A){if(!s||t.preloadSfx===!1||!x)return;z++,vn(Ve(A),!0);let L=M.sets;if(L)for(let at of Object.keys(L))at!=="core"&&at!=="common"&&vn(he(L[at]),!1);Vt(null)}function Qn(A,L){let at=A-q,lt=L-Z;De=at/v2,De<-1?De=-1:De>1&&(De=1);let ht=Math.sqrt(at*at+lt*lt);if(ht<=nc)Pe=1;else if(ht>=sd)Pe=0;else{let yt=1-(ht-nc)/(sd-nc);Pe=yt*yt}}let De=0,Pe=1;function Mn(A,L,at,lt,ht){let yt=null,$t=null,Yt=null,Jt=null,Ze=0;u.fill(0),h.fill(null);for(let an=0;an<A.length;an++){let mn=A[an];if(mn.end<=lt){yt||(yt=mn);continue}(!Yt||mn.start<Yt.start)&&(Yt=mn),mn.id===L&&(Ze++,(!$t||mn.start<$t.start)&&($t=mn)),mn.cat>0&&mn.id!==""&&(u[mn.cat]++,(!h[mn.cat]||mn.start<h[mn.cat].start)&&(h[mn.cat]=mn),(!Jt||mn.start<Jt.start)&&(Jt=mn))}if(Ze>=at&&$t&&($t.cat>0&&(u[$t.cat]--,h[$t.cat]===$t&&(h[$t.cat]=null)),$t===Jt&&(Jt=null),Fe($t,lt)),ht>0&&u[ht]>=f[ht]&&h[ht]){let an=h[ht];an===Jt&&(Jt=null),Fe(an,lt)}if(!yt&&Yt){let an=Jt||Yt;if(Fe(an,lt),an.src)try{an.src.stop(lt)}catch{}yt=an}return yt}function Fe(A,L){if(A.gain.gain.cancelScheduledValues(L),A.gain.gain.setTargetAtTime(0,L,.006),A.src)try{A.src.stop(L+.04)}catch{}A.end=L+.04,A.wait=-1,A.id=""}function Ct(A,L,at,lt){let yt=p.createBufferSource();yt.buffer=L,yt.playbackRate.value=lt,ce(yt,A.gain),yt.start(at),A.src=yt,A.end=at+L.duration/lt+.02}let ke=(A,L)=>{A.length<40&&!A.includes(L)&&A.push(L)},Y=new Map,kt=A=>!!A&&A.stream===!0&&i&&!!p;function Ot(A,L){let at=Y.get(A);if(!at){let lt=p,ht=new Audio;ht.preload="auto",ht.preservesPitch=!1,ht.src=bt(L.files[0]);let yt=lt.createMediaElementSource(ht),$t=lt.createGain(),Yt=typeof lt.createStereoPanner=="function"?lt.createStereoPanner():null;ce(yt,$t),Yt?(ce($t,Yt),ce(Yt,w.sfx)):ce($t,w.sfx),at={el:ht,src:yt,g:$t,pan:Yt},Y.set(A,at)}return at}function jt(A,L,at,lt,ht,yt){let $t=Ot(A,L);$t.g.gain.cancelScheduledValues(yt),$t.g.gain.setValueAtTime(at,yt),$t.pan&&$t.pan.pan.setValueAtTime(lt,yt);try{$t.el.currentTime=0}catch{}$t.el.playbackRate=ht;let Yt=$t.el.play();Yt&&typeof Yt.catch=="function"&&Yt.catch(Jt=>{if(!Jt||Jt.name==="AbortError")return;L.stream=!1,Xt++;let Ze=ft.get(A);Ze&&(Ze.last=-1,Ze.tokens+=1),t0.gain=at/(L.gain!==void 0?L.gain:1),t0.pan=lt,t0.pitch=ht,ae(A,t0)})}let Xt=0;function re(A,L,at){let lt=M.sfx[A];if(kt(lt)){L&&te()&&Ot(A,lt);return}let ht=ve(A);if(ht)for(let yt=0;yt<ht.length;yt++)at&&(nt(ht[yt],"sfx").set=z),ct(ht[yt],"sfx",L)}function ae(A,L){let at=++G;V&&!J&&T("play",A,L,at);let lt=Ut(A,L);return lt&&V&&ue.set(lt,at),lt}let ue=new Map;function Ut(A,L){if(!te())return 0;let at=p,lt=at.currentTime;M.sfx[A]===void 0&&(A=xe(A));let ht=M.sfx[A],yt=se(A);yt.calls++;let $t=ht&&ht.cooldown!==void 0?ht.cooldown:.02;if(lt-yt.last<$t)return yt.limited++,vt++,0;let Yt=L&&L.pan!==void 0?L.pan:0,Jt=1;if(L&&L.x!==void 0&&L.y!==void 0&&(Qn(L.x,L.y),Yt=De,Jt=Pe,Jt<=.002))return 0;let Ze=ht&&ht.rate!==void 0?ht.rate:b2;if(Ze>0){let ln=ht&&ht.burst!==void 0?ht.burst:Ze<6?2:3,Be=yt.tokens+(lt-yt.tAt)*Ze;Be>ln&&(Be=ln);let kn=(L&&L.gain!==void 0?L.gain:1)*Jt;if(lt-yt.loudAt>.6&&(yt.loud=0),yt.tokens=Be,yt.tAt=lt,Be<1||Be<2&&kn<yt.loud*_2)return yt.limited++,vt++,0;yt.tokens=Be-1,kn>=yt.loud&&(yt.loud=kn,yt.loudAt=lt)}if(kt(ht)){yt.last=lt,yt.starts++;let ln=(ht.gain!==void 0?ht.gain:1)*(L&&L.gain!==void 0?L.gain:1)*Jt,Be=L&&L.pitch!==void 0?L.pitch:1;return ht.pitchVar&&(Be*=1+(d()*2-1)*ht.pitchVar),ln*=1+(d()*2-1)*(ht.gainVar!==void 0?ht.gainVar:.05),jt(A,ht,ln,Yt,Be,lt),0}let mn=L&&L.bus==="ui"||ht&&ht.bus==="ui"||(!L||!L.bus)&&A.startsWith("ui_")?pt:Tt,Tr=ht&&ht.category?c.get(ht.category)??0:0,Ue=Mn(mn,A,ht&&ht.max!==void 0?ht.max:3,lt,Tr);if(!Ue)return 0;yt.last=lt,yt.starts++;let ia=lt+(L&&L.delay?L.delay:0),Bt=(ht&&ht.gain!==void 0?ht.gain:1)*(L&&L.gain!==void 0?L.gain:1)*Jt,Se=L&&L.pitch!==void 0?L.pitch:1;ht&&ht.pitchVar&&(Se*=1+(d()*2-1)*ht.pitchVar),Bt*=1+(d()*2-1)*(ht&&ht.gainVar!==void 0?ht.gainVar:.05);let Ge=null,Fa=null,ta=ve(A);if(ta){let ln=ta.length===1?0:Math.floor(d()*ta.length);ta.length>1&&ln===yt.variant&&(ln=(ln+1)%ta.length);let Be=nt(ta[ln],"sfx");if(Be.buffer)Ge=Be.buffer,Be.used=++et;else if(!Be.failed){for(let Hn=0;Hn<ta.length&&!Ge;Hn++){let Aa=W.get(ta[Hn]);Aa&&Aa.buffer&&(Ge=Aa.buffer,Aa.used=++et,ln=Hn)}_e(A);let kn=Nt(Be);!Ge&&!n&&(Be.data||O<60)&&(Fa=kn)}yt.variant=ln,ht.gains&&ht.gains[ln]!==void 0&&(Bt*=ht.gains[ln])}else ht||ke(Et,A);if(Ue.gen++,Ue.id=A,Ue.start=lt,Ue.wait=-1,Ue.cat=Tr,Ue.gain.gain.cancelScheduledValues(lt),Ue.gain.gain.setValueAtTime(Bt,lt),Ue.pan&&Ue.pan.pan.setValueAtTime(Yt,lt),Ge)Ct(Ue,Ge,ia,Se);else if(Fa){let ln=Ue.gen;Ue.src=null,Ue.wait=ln,Ue.end=ia+ld+.05,tt++,ke(Mt,A),Fa.then(Be=>{if(!p||Ue.wait!==ln||Ue.gen!==ln)return;Ue.wait=-1;let kn=p.currentTime,Hn=kn-lt;Be&&Hn<=ld?(Ct(Ue,Be,Math.max(ia,kn),Se),Hn*1e3>mt&&(mt=Hn*1e3)):Be?(St++,Ue.end=kn):(gt++,ke(ot,A),Ue.end=kn+Gs(p,Ue.gain,A,{pitch:Se,when:Math.max(ia,kn)})+.03)})}else Ue.src=null,gt++,ke(ot,A),Ue.end=ia+Gs(at,Ue.gain,A,{pitch:Se,when:ia})+.03;return((mn===pt?Qs:0)+mn.indexOf(Ue)+1)*65536+(Ue.gen&65535)}function Ce(A,L=.03){if(V&&!J&&A&&T("stopv",null,null,ue.get(A)??0,L),!p||!A)return;let at=Math.floor(A/65536)-1,lt=A&65535,ht=at<Qs?Tt[at]:pt[at-Qs];if(!ht||(ht.gen&65535)!==lt)return;let yt=p.currentTime;if(!(ht.end<=yt)){if(ht.wait=-1,ht.gain.gain.cancelScheduledValues(yt),ht.gain.gain.setTargetAtTime(0,yt,Math.max(.004,L/4)),ht.src)try{ht.src.stop(yt+L+.02)}catch{}ht.end=yt+L+.02}}let ee=[];function fn(A){let L=0;for(let at=0;at<ee.length;at++)ee[at].id===A&&ee[at].playing&&L++;return L>cd?Math.sqrt(cd/L):1}function Le(A,L){if(!A._node||!p)return;let at=0,lt=1;A._pos&&(Qn(A._x,A._y),at=De,lt=Pe);let ht=p.currentTime;A._node.gain.setTargetAtTime(A._base*A._gain*lt*fn(A.id),ht,L),A._pan&&A._pan.pan.setTargetAtTime(at,ht,L)}function Wt(A){for(let L=0;L<ee.length;L++)ee[L].id===A&&ee[L].playing&&Le(ee[L],.05)}function Rt(A,L){let at=++G;if(V&&!J&&T("loop",A,L,at),!s)return V?R(at,A):fd;x&&M.sfx[A]===void 0&&(A=xe(A));let lt=M.sfx[A],ht=0;for(let $t=0;$t<ee.length;$t++)ee[$t].id===A&&ee[$t].playing&&ht++;if(ht>=(lt&&lt.maxLoops!==void 0?lt.maxLoops:T2))return V?R(at,A):fd;let yt={id:A,playing:!0,pending:!0,_x:L&&L.x!==void 0?L.x:0,_y:L&&L.y!==void 0?L.y:0,_pos:!!(L&&L.x!==void 0&&L.y!==void 0),_gain:L&&L.gain!==void 0?L.gain:1,_base:1,_pitch:L&&L.pitch!==void 0?L.pitch:1,_fadeIn:L&&L.fadeIn!==void 0?L.fadeIn:.08,_node:null,_pan:null,_looper:null,_synth:null,_stopAt:1/0,_serial:at,stop($t=.12){if(V&&!J&&T("hstop",null,null,at,$t),!yt.playing)return;if(yt.playing=!1,!p||!yt._node){yt._stopAt=-1;return}let Yt=p.currentTime;yt._looper&&yt._looper.stop(Yt,$t),yt._synth&&yt._synth.stop($t),yt._stopAt=Yt+$t+.1,Wt(yt.id)},setPosition($t,Yt){V&&!J&&T("hpos",null,null,at,$t,Yt),yt._x=$t,yt._y=Yt,yt._pos=!0,Le(yt,.03)},setGain($t,Yt=.05){V&&!J&&T("hgain",null,null,at,$t,Yt),yt._gain=$t,Le(yt,Math.max(.005,Yt/3))}};return ee.push(yt),te()&&Me(yt),yt}function Me(A){let L=p;M.sfx[A.id]===void 0&&(A.id=xe(A.id));let at=A.id,lt=M.sfx[at];A.pending=!1,A._base=lt&&lt.gain!==void 0?lt.gain:1;let ht=L.createGain(),yt=typeof L.createStereoPanner=="function"?L.createStereoPanner():null;yt?(ce(ht,yt),ce(yt,w.sfx)):ce(ht,w.sfx),A._node=ht,A._pan=yt,ht.gain.value=0,Le(A,.005),fn(at)<1&&Wt(at);let $t=ve(at),Yt=Jt=>{if(!(!A.playing||!p||!A._node))if(Jt){let Ze=lt&&lt.loopXfade!==void 0?lt.loopXfade:0;A._looper=Hs(p,Jt,A._node,{loop:!0,xfade:Ze,rate:A._pitch}),A._looper.start(p.currentTime+.01,1,A._fadeIn)}else lt||ke(Et,at),gt++,ke(ot,at),A._synth=nd(p,A._node,at,{gain:1})};if($t){let Jt=nt($t[0],"sfx");Jt.buffer?(Jt.used=++et,Yt(Jt.buffer)):(_e(at),Nt(Jt).then(Yt))}else Yt(null)}let Gt=new Map,nn=new Map;function An(A,L){let at=nn.get(A);if(!at){let lt=p,ht=new Audio;ht.preload="auto",ht.src=bt(L.file);let yt=lt.createMediaElementSource(ht),$t=lt.createGain();ce(yt,$t),ce($t,w.music),at={el:ht,src:yt,g:$t},nn.set(A,at)}return at}function Dn(){if(!(!i||!te()||!x))for(let A of Object.keys(M.music)){let L=M.music[A];L.loop===!1&&An(A,L)}}function Gn(){if(!p)return;let A=p.currentTime;Zt.tick(A),Ht.tick(A);let L=Zt.want,at=L?M.music[L]:void 0,lt=at&&at.duckAmbience!==void 0?at.duckAmbience:1;lt!==F&&P&&(P.gain.cancelScheduledValues(A),P.gain.setTargetAtTime(lt,A,lt<F?.2:.5),F=lt);for(let ht=ee.length-1;ht>=0;ht--){let yt=ee[ht];yt._looper&&yt._looper.tick(A),A>yt._stopAt&&(yt._looper&&yt._looper.dispose(),yt._node&&yt._node.disconnect(),yt._pan&&yt._pan.disconnect(),yt._node=null,yt._pan=null,yt._looper=null,yt._synth=null,ee.splice(ht,1))}for(let ht=dn.length-1;ht>=0;ht--)dn[ht].done(A)&&(dn[ht].dispose(),dn.splice(ht,1))}let dn=[];function wn(){if(!B){B=!0,Ae.unlocked=!0,$n(),!n&&!$&&($=setInterval(Gn,120)),sn(),qe();for(let A=0;A<ee.length;A++)ee[A].pending&&ee[A].playing&&Me(ee[A])}}function sn(){if(x){if(oe!==null){let A=M.scenes[oe];A&&(Zt.set(A.music||null,fe),Ht.set(A.ambience||null,fe)),oe=null,Dn()}Zt.apply(),Ht.apply()}}function Jn(){let A=Kt();if(!A)return Promise.resolve(!1);if(n)return wn(),Promise.resolve(!0);let L=A;return L.state==="running"?(wn(),Promise.resolve(!0)):L.resume().then(()=>(L.state==="running"&&wn(),L.state==="running"),()=>!1)}let Pn=["pointerdown","keydown","touchend"],qr=()=>{Jn()},kr=!1;function so(){if(!(!e||!s||n||kr)){kr=!0;for(let A of Pn)e.addEventListener(A,qr,{capture:!0,passive:!0})}}function $n(){if(!(!e||!kr)){kr=!1;for(let A of Pn)e.removeEventListener(A,qr,{capture:!0})}}so();let oa=!1;e&&s&&!n&&t.pauseWhenHidden!==!1&&e.document&&e.document.addEventListener("visibilitychange",()=>{let A=p;!A||!B||(e.document.hidden?A.state==="running"&&(oa=!0,Zt.hold(!0),Ht.hold(!0),A.suspend()):oa&&(oa=!1,A.resume(),Zt.hold(!1),Ht.hold(!1)))});function Oe(){x=!0,ft.clear(),We=null,qe(),C!==null&&Sn(C),B&&sn()}let we;if(t.manifest)S=t.manifestUrl?t.manifestUrl.replace(/[^/]*$/,""):"",we=Promise.resolve();else if(!s||typeof fetch!="function"||!t.manifestUrl)x=!0,we=Promise.resolve();else{let A=t.manifestUrl;S=A.replace(/[^/]*$/,""),we=fetch(A).then(L=>L.ok?L.json():null).then(L=>{L&&typeof L=="object"&&(M=dd(L).manifest,Ae.manifest=M)},()=>{}).then(Oe)}let Ae={enabled:s,unlocked:!1,ready:we,manifest:M,manifestUrl:t.manifestUrl??"",seed:t.seed===void 0?658704:t.seed,get context(){return p},unlock:Jn,trace(A=!0){V=!!A,A&&(k=[])},get tracing(){return V},traceEvents(){return k},setClock(A){_=A},async preloadAsync(A){if(!s)return;await we;let L=A?he(A):Object.keys(M.sfx),at=[];for(let lt of L){let ht=ve(lt);if(ht)for(let yt of ht)at.push(Nt(nt(yt,"sfx")))}await Promise.all(at)},update:Gn,setVolume(A,L){V&&!J&&T("volume",A,null,void 0,L),A in g&&(g[A]=Math.min(1,Math.max(0,L)),it(.02),K())},getVolume(A){return g[A]===void 0?0:g[A]},setMuted(A){V&&!J&&T("muted",null,null,void 0,!!A),y=!!A,it(.02),K()},get muted(){return y||!s},setListener(A,L){if(!(A===q&&L===Z)){V&&!J&&T("listener",null,null,void 0,A,L),q=A,Z=L;for(let at=0;at<ee.length;at++)ee[at]._pos&&ee[at].playing&&Le(ee[at],.04)}},play:ae,stop:Ce,loop:Rt,sfxLoop(A){if(!A||typeof A.id!="string")return null;let L=A.key===void 0?A.id:String(A.key),at=Gt.get(L);if(A.on===!1)return at&&(at.stop(A.fade===void 0?.15:A.fade),Gt.delete(L)),null;if(at&&at.playing&&(at.id===A.id||at.id===xe(A.id)))return A.x!==void 0&&A.y!==void 0&&at.setPosition(A.x,A.y),A.gain!==void 0&&at.setGain(A.gain),at;at&&(at.stop(.1),Gt.delete(L));let lt=Rt(A.id,A);return lt.playing&&Gt.set(L,lt),lt},sfxLoopOn(A){let L=Gt.get(String(A));return!!L&&L.playing},stopLoops(A=.1){for(let L of Gt.values())L.stop(A);Gt.clear()},ui(A,L=1){return hd.gain=L,ae(A,hd)},playMusic(A,L){let at=L&&L.fade!==void 0?L.fade:1.5;V&&!J&&T("music",A,null,void 0,at),Zt.set(A,at)},stopMusic(A=1.5){V&&!J&&T("music",null,null,void 0,A),Zt.set(null,A)},playAmbience(A,L){let at=L&&L.fade!==void 0?L.fade:2;V&&!J&&T("amb",A,null,void 0,at),Ht.set(A,at)},setScene(A,L){fe=L&&L.fade!==void 0?L.fade:2,V&&!J&&T("scene",A,null,void 0,fe),oe=A,C!==A&&(C=A,Sn(A)),Ae.preloadScene(A),te()&&sn()},preloadScene(A){if(!s||!x)return;let L=M.scenes[A];L&&(i?(Zt.warm(L.music),Ht.warm(L.ambience)):(L.music&&M.music[L.music]&&ct(bt(M.music[L.music].file),"music"),L.ambience&&M.ambience[L.ambience]&&ct(bt(M.ambience[L.ambience].file),"ambience")),A!==C&&t.preloadSfx!==!1&&vn(Ve(A),!1))},preload(A){if(!(!s||!x))for(let L of he(A))re(L,!0,!0)},stinger(A,L){if(V&&!J&&T("stinger",A,L),!!te()){J++;try{Ae._stinger(A,L)}finally{J--}}},_stinger(A,L){let at=p;!M.music[A]&&M.aliases&&M.aliases[A]&&(A=M.aliases[A]);let lt=M.music[A],ht=L&&L.duck!==void 0?L.duck:.3,yt=(L&&L.gain!==void 0?L.gain:1)*(lt&&lt.gain!==void 0?lt.gain:1);if(!lt){Ae.duck(ht,.8),ae(A,R2);return}let $t=()=>{let Jt=nt(bt(lt.file),"sfx");Nt(Jt).then(Ze=>{if(!p)return;if(!Ze){Ae.duck(ht,.8),Gs(at,w.music,"pickup",{gain:yt});return}let an=Hs(p,Ze,w.music,{loop:!1});an.start(p.currentTime+.01,yt,0),dn.push(an),Ae.duck(ht,Math.max(.3,Ze.duration-.6))})},Yt=W.get(bt(lt.file));if(i&&!(Yt&&Yt.buffer)){let Jt=An(A,lt);Jt.g.gain.cancelScheduledValues(at.currentTime),Jt.g.gain.setValueAtTime(yt,at.currentTime);try{Jt.el.currentTime=0}catch{}let Ze=Jt.el.play();Ze&&typeof Ze.catch=="function"&&Ze.catch(an=>{!an||an.name==="AbortError"||(an.name==="NotAllowedError"&&(i=!1),$t())}),Ae.duck(ht,Math.max(.3,(lt.duration||3)-.6));return}$t()},duck(A=.35,L=1,at=.08,lt=.9){if(V&&!J&&T("duck",null,null,void 0,A,L,at,lt),!p||!E)return;let ht=p.currentTime,yt=E.gain;yt.cancelScheduledValues(ht),yt.setTargetAtTime(A,ht,at/3),yt.setTargetAtTime(1,ht+at+L,lt/3)},setLowpass(A,L=.25){if(V&&!J&&T("lowpass",null,null,void 0,A,L),!p||!X)return;let at=typeof A=="number"?A:A===!0?Pi.pause:A===!1?Pi.off:Pi[A]||Pi.off,lt=p.currentTime;X.frequency.cancelScheduledValues(lt),X.frequency.setTargetAtTime(at,lt,Math.max(.005,L/3)),X.Q.setTargetAtTime(A==="underwater"?1.6:.7,lt,.05)},registerBuffer(A,L,at="sfx"){let lt=nt(bt(A),at);lt.buffer=L,lt.failed=!1,lt.pins++},stats(){let A=0,L=0,at=0,lt=0,ht=0;for(let Jt of W.values())Jt.buffer&&(A++,at+=Jt.buffer.length*Jt.buffer.numberOfChannels*4,Jt.core&&(lt+=Jt.bytes)),Jt.data&&(ht+=Jt.data.byteLength),Jt.failed&&L++;let yt=p?p.currentTime:0,$t=0;for(let Jt of Tt)Jt.end>yt&&$t++;for(let Jt of pt)Jt.end>yt&&$t++;let Yt=Jt=>Math.round(Jt/1048576*10)/10;return{enabled:s,unlocked:B,state:p?p.state:"none",time:yt,music:Zt.id,musicWanted:Zt.want,ambience:Ht.id,ambienceWanted:Ht.want,musicPos:Zt.position(yt),voices:$t,loops:ee.length,files:W.size,decoded:A,failed:L,queued:D.length+N,decodedMB:Yt(at),sfxIds:Object.keys(M.sfx).length,musicIds:Object.keys(M.music).length,sfxMB:Yt(U),capMB:Yt(m),coreMB:Yt(lt),compressedMB:Yt(ht),evictions:v,streaming:i,musicStreamed:Zt.streamed,ambienceStreamed:Ht.streamed,streams:Zt.elements+Ht.elements+nn.size+Y.size,musicLoops:Zt.loops,sfxStreams:Y.size,streamFallbacks:Xt,decks:p?id(p).made:0,scene:C,ambienceDuck:F,deferred:tt,lateMaxMs:Math.round(mt*10)/10,lateIds:Mt.slice(),dropped:St,fallbacks:gt,fallbackIds:ot.slice(),missing:Et.slice(),limited:vt,notesPlayed:It,notesDropped:Pt}},note(A,L,at){if(V&&!J&&T("note",A,at,void 0,L),!te())return 0;let lt=p,ht=lt.currentTime+(at&&at.delay?Math.max(0,at.delay):0),yt=-1;for(let Yt=0;Yt<ud;Yt++)if(At[Yt]<=ht){yt=Yt;break}if(yt<0)return Pt++,0;let $t=od(lt,E??w.music,A,L===0?0:rd(L),{len:at&&at.len,gain:at&&at.gain!==void 0?at.gain:1,when:ht});return At[yt]=ht+$t,It++,$t},idStats(A){let L=ft.get(A);return L?{calls:L.calls,starts:L.starts,limited:L.limited}:{calls:0,starts:0,limited:0}},dispose(){$&&(clearInterval($),$=null),$n(),Zt.dispose(),Ht.dispose();for(let A of nn.values()){A.el.pause(),A.el.removeAttribute("src");try{A.el.load()}catch{}A.src.disconnect(),A.g.disconnect()}for(let A of Y.values()){A.el.pause(),A.el.removeAttribute("src");try{A.el.load()}catch{}A.src.disconnect(),A.g.disconnect(),A.pan&&A.pan.disconnect()}if(nn.clear(),Y.clear(),Gt.clear(),p&&!n){let A=p;A.state!=="closed"&&A.close()}p=null}};return t.manifest&&qe(),Ae}var hd={bus:"ui",gain:1},R2={gain:1},t0={gain:1,pan:0,pitch:1};function dd(t){let e=[],n=[],a={music:{},ambience:{},sfx:{},scenes:{}};if(!t||typeof t!="object")return e.push("manifest is not an object"),{manifest:a,errors:e,warnings:n};let r=i=>typeof i=="number"&&Number.isFinite(i);for(let i of["music","ambience"]){let l=t[i]||{};for(let c of Object.keys(l)){let f=l[c];if(!f||typeof f.file!="string"||!f.file){e.push(`${i}.${c}: needs a "file"`);continue}for(let u of["duration","loopXfade","loopStart","loopEnd","gain","duckAmbience"])f[u]!==void 0&&!r(f[u])&&e.push(`${i}.${c}.${u}: not a number`);r(f.loopStart)&&r(f.loopEnd)&&f.loopEnd<=f.loopStart&&e.push(`${i}.${c}: loopEnd <= loopStart`),a[i][c]={...f}}}let o=t.sfx||{};for(let i of Object.keys(o)){let l=o[i];if(!l||!Array.isArray(l.files)||!l.files.length||!l.files.every(c=>typeof c=="string"&&c)){e.push(`sfx.${i}: needs "files": [non-empty strings]`);continue}for(let c of["gain","pitchVar","gainVar","max","cooldown","rate","burst","maxLoops","loopXfade","hz"])l[c]!==void 0&&!r(l[c])&&e.push(`sfx.${i}.${c}: not a number`);l.gains!==void 0&&(!Array.isArray(l.gains)||l.gains.length!==l.files.length)&&n.push(`sfx.${i}.gains: length differs from files`),a.sfx[i]={...l}}if(t.sets&&typeof t.sets=="object"){let i={};for(let l of Object.keys(t.sets)){let c=t.sets[l];if(!Array.isArray(c)){e.push(`sets.${l}: not a list`);continue}i[l]=c.filter(f=>typeof f=="string");for(let f of i[l])md(a,f,t.sets)||n.push(`sets.${l}: "${f}" matches no sfx`)}a.sets=i}let s=t.scenes||{};for(let i of Object.keys(s)){let l=s[i]||{};l.music&&!a.music[l.music]&&n.push(`scenes.${i}.music: no music "${l.music}"`),l.ambience&&!a.ambience[l.ambience]&&n.push(`scenes.${i}.ambience: no ambience "${l.ambience}"`);let c=Array.isArray(l.sfx)?l.sfx.filter(f=>typeof f=="string"):[];for(let f of c)md(a,f,t.sets)||n.push(`scenes.${i}.sfx: "${f}" matches no sfx`);a.scenes[i]={music:l.music,ambience:l.ambience,sfx:c}}if(t.aliases&&typeof t.aliases=="object"){let i={};for(let l of Object.keys(t.aliases)){let c=t.aliases[l];if(typeof c!="string"||!a.sfx[c]){n.push(`aliases.${l}: no sfx "${c}"`);continue}i[l]=c}a.aliases=i}return t.meta&&typeof t.meta=="object"&&(a.meta={...t.meta}),{manifest:a,errors:e,warnings:n}}function md(t,e,n){let a=Object.keys(t.sfx);if(e.startsWith("set:"))return!!(n&&n[e.slice(4)]);if(e.startsWith("category:")){let r=e.slice(9);return a.some(o=>t.sfx[o].category===r)}if(e.endsWith("*")){let r=e.slice(0,-1);return a.some(o=>o.startsWith(r))}return!!t.sfx[e]}ne();var e0=1<<20,jr=t=>Math.round(t*10)/10;function Ci(t,e=0,n=new Set){if(t===null||typeof t!="object")return typeof t=="function"?void 0:typeof t=="number"&&!Number.isFinite(t)?String(t):t;if(n.has(t)||e>6)return"[\u2026]";if(n.add(t),ArrayBuffer.isView(t))return Array.from(t).slice(0,256);if(Array.isArray(t))return t.slice(0,256).map(r=>Ci(r,e+1,n));let a={};for(let r of Object.keys(t)){let o=Ci(t[r],e+1,n);o!==void 0&&(a[r]=o)}return a}function pd(t,e={}){let n=e.target??globalThis,a=e.name??"__px",r=null,o=()=>{let l=t.stack||[];for(let c=l.length-1;c>=0;c--)if(l[c].scene&&l[c].scene.score)return l[c].scene.score;return null},s=()=>({frame:t.loop.frame,tick:t.tick,sceneTick:t.sceneTick,scene:t.sceneName,fps:Math.round(t.fps*10)/10,paused:t.loop.paused}),i={get ready(){return!!t.ready},set ready(l){t.ready=l},stats(){return{...t.renderer&&t.renderer.stats?t.renderer.stats:{},...s(),enterMs:jr(t.enterMs||0),bake:t.bake?{totalMs:jr(t.bake.totalMs),msPerScreen:jr(t.bake.msPerScreen)}:null}},state(){let l=t.scene,c=t.camera,f={...s(),time:t.renderer&&Number.isFinite(t.renderer.time)?t.renderer.time:t.tick/60,cam:c?{x:c.x,y:c.y}:null};return l&&typeof l.inspect=="function"&&Object.assign(f,Ci(l.inspect(t))),f},boxes(){let l=t.scene,c=t.camera||{x:0,y:0};return!l||typeof l.boxes!="function"?[]:(l.boxes(t)||[]).map(f=>({name:String(f.name),x:+f.x,y:+f.y,w:+f.w,h:+f.h,vx:Math.round(+f.x-Math.floor(c.x)),vy:Math.round(+f.y-Math.floor(c.y)),...f.role?{role:String(f.role)}:null,...f.state?{state:String(f.state)}:null}))},figures(){let l=t.renderer;if(!l||typeof l.capture!="function")return null;let c=-1/0,f=[];for(let m of Oi())Ii(m.name)&&m.t>c&&(c=m.t);for(let m of Oi())Ii(m.name)&&m.t===c&&f.push(m.name);if(!f.length)return null;t.loop.step(0);let u=t.camera||{x:0,y:0},h=t.scene,d={};if(h&&typeof h.boxes=="function")for(let m of h.boxes(t)||[])m&&m.role&&(d[String(m.name)]=String(m.role));return Ci($h(l.capture("final"),{camX:u.x,camY:u.y,names:f,roles:d}))},bake(){return t.bake?{...t.bake,totalMs:jr(t.bake.totalMs),msPerScreen:jr(t.bake.msPerScreen),enterMs:jr(t.enterMs||0),stages:t.bake.stages.map(l=>({name:l.name,ms:jr(l.ms)}))}:t.enterMs?{scene:t.sceneName,enterMs:jr(t.enterMs),stages:[],totalMs:0,msPerScreen:0,warnings:[]}:null},step(l=1){return t.loop.pause(!0),typeof t.releaseTime=="function"?t.releaseTime():t.timeOverride=null,t.loop.step(Math.max(0,l|0)),s()},pause(l=!0){return!l&&typeof t.releaseTime=="function"&&t.releaseTime(),t.loop.pause(!!l),t.loop.paused},async time(l){return await t.seek(Number(l)||0),s()},set(l){let c={};for(let u of Object.keys(l||{})){let h=l[u];u==="cam"?typeof t.setCam=="function"?t.setCam(h):t.camOverride=h&&Number.isFinite(h.x)&&Number.isFinite(h.y)?{x:+h.x,y:+h.y}:null:u==="hud"?t.hud=!!h:u==="view"&&t.renderer?t.renderer.debugView=String(h):u==="env"&&t.renderer&&t.renderer.patchEnvironment?t.renderer.patchEnvironment(h):c[u]=h}if(Object.keys(c).length){Object.assign(t.extras,c);let u=t.scene;u&&typeof u.set=="function"&&u.set(c,t)}t.loop.paused&&t.loop.step(0);let f=t.camOverride?{x:t.camOverride.x,y:t.camOverride.y}:t.camName&&t.camera?{x:t.camera.x,y:t.camera.y}:null;return t.camName?{...s(),cam:f,camName:t.camName}:{...s(),cam:f}},capture(l="final",c=1){let f=t.renderer;return!f||typeof f.captureDataURL!="function"?null:(t.loop.step(0),f.captureDataURL(l,c))},layers(){return t.layers.map(l=>({name:l.name,z:l.z,parallax:l.parallax}))},lights(){let l=t.renderer,c=l&&typeof l.frameLights=="function"?l.frameLights():null;return Array.isArray(c)?c:[]},env(){let l=t.renderer?t.renderer.environment:null;return!l||typeof l!="object"?null:Ci({palette:typeof l.palette=="string"?l.palette:null,litClamp:l.litClamp,emissiveGain:l.emissiveGain,lights:l.lights,bloom:l.bloom,grade:l.grade})},get input(){return t.input.script},audio:{events(){let l=t.audio;return l&&typeof l.traceEvents=="function"?l.traceEvents().slice():[]},score(){let l=o();return l?{loop:l.loop,beds:(l.beds||[]).map(c=>c.id),hits:l.hits??0}:null},async render(l){let c=t.audio;if(!c||typeof c.traceEvents!="function")return null;let f={};for(let d of["master","music","ambience","sfx","ui"])f[d]=c.getVolume(d);if(l.score){let d=o();if(!d)return{error:"the scene has no score (give it score: createScore({ \u2026 }), sound.md \xA79)"};let m=await tc(d,{from:l.from??0,seconds:l.seconds,manifest:c.manifest,manifestUrl:c.manifestUrl,volumes:f,seed:c.seed});return r=Ys(m.buffer),{bytes:r.length,chunks:Math.ceil(r.length/e0),sampleRate:m.buffer.sampleRate,channels:m.buffer.numberOfChannels,events:m.events,seamless:m.seamless,xfade:m.xfade,loop:d.loop,...Ks(m.buffer)}}let u=c.traceEvents(),h=await Vs(u,{from:l.from??0,seconds:l.seconds,manifest:c.manifest,manifestUrl:c.manifestUrl,volumes:f,seed:c.seed});return r=Ys(h),{bytes:r.length,chunks:Math.ceil(r.length/e0),sampleRate:h.sampleRate,channels:h.numberOfChannels,events:u.length,...Ks(h)}},chunk(l){if(!r)return"";let c=r.subarray(l*e0,Math.min(r.length,(l+1)*e0)),f="";for(let u=0;u<c.length;u+=32768)f+=String.fromCharCode.apply(null,c.subarray(u,u+32768));return btoa(f)}},get renderer(){return t.renderer},get app(){return t}};try{n[a]=i}catch{}return i}var jS=new Float32Array(2);ne();function F2(){let t,e=function(){};return t=new Proxy(e,{get(n,a){if(a===Symbol.toPrimitive)return r=>r==="string"?"":0;if(a!=="then")return a==="length"?0:t},apply(){return t},set(){return!0}}),t}function xd(t=Fn().w,e=Fn().h){let n=F2(),a=[],r={headless:!0,width:t,height:e,time:0,camera:{x:0,y:0},stats:{drawCalls:0,lights:0},lightPending:!1,skyPending:!1,layersPending:!1,contextLost:!1,debugView:"final",layers:[],env:null,batch:n,fx:n,ui:n,begin(o,s){r.camera.x=o?o.x:0,r.camera.y=o?o.y:0,s!==void 0&&(r.time=s),a.length=0},end(){},setLayers(o){r.layers=o},setEnvironment(o){r.env=o},get environment(){return r.env},preloadPalette(){},addLight(o){o&&a.length<64&&a.push(o)},frameLights(){return a.map(o=>({name:typeof o.name=="string"?o.name:"",x:o.x,y:o.y,radius:o.radius,kind:typeof o.kind=="string"?o.kind:"pool",intensity:o.intensity??1,color:o.color?[o.color[0],o.color[1],o.color[2]]:[1,1,1]}))},finishLight(){},finishSky(){},settle(){},capture(){return null},captureDataURL(){return null},setScreenShake(){},clientToView(o,s){return{x:o,y:s}},dispose(){}};return new Proxy(r,{get(o,s){return s in o?o[s]:n}})}function ac(t=""){let e={},n=t.startsWith("?")?t.slice(1):t;for(let s of n.split("&")){if(!s)continue;let i=s.indexOf("="),l=decodeURIComponent(i<0?s:s.slice(0,i));e[l]=i<0?"1":decodeURIComponent(s.slice(i+1).replace(/\+/g," "))}let a={raw:e},r=s=>{let i=Number(e[s]);return e[s]!==void 0&&Number.isFinite(i)?i:void 0},o=s=>e[s]!==void 0&&e[s]!=="0"&&e[s]!=="false";if(r("seed")!==void 0&&(a.seed=r("seed")>>>0),e.paused!==void 0&&(a.paused=o("paused")),r("t")!==void 0&&(a.t=r("t")),e.cam){let[s,i]=e.cam.split(",").map(Number);e.cam.includes(",")&&Number.isFinite(s)&&Number.isFinite(i)?a.cam={x:s,y:i}:a.camName=e.cam}if(e.view&&(a.view=e.view),e.nohud!==void 0&&(a.nohud=o("nohud")),(e.q==="high"||e.q==="med"||e.q==="low"||e.q==="auto")&&(a.q=e.q),e.nopasses&&(a.nopasses=e.nopasses),(o("nofx")||e.nopasses!==void 0&&e.nopasses.split(",").map(s=>s.trim()).includes("fx"))&&(a.nofx=!0),o("noair")&&(a.noair=!0),o("baketime")&&(a.baketime=!0),e.mute!==void 0&&(a.mute=o("mute")),r("scale")!==void 0&&(a.scale=r("scale")),e.env)try{let s=JSON.parse(e.env);s&&typeof s=="object"&&!Array.isArray(s)?a.env=s:a.envError="not a JSON object"}catch(s){a.envError=String(s.message||s)}return a}function L2(t,e,n){let r=(typeof t=="string"?ac(t).raw:t&&typeof t.raw=="object"&&t.raw!==null?t.raw:t||{})[e];if(r===void 0)return n;if(typeof n=="number"){let o=Number(r);return r.trim()!==""&&Number.isFinite(o)?o:n}return typeof n=="boolean"?!(r==="0"||r==="false"||r==="off"||r==="no"):r}function yd(t,e){let n=e??(typeof location<"u"?location.search:""),a=ac(n);return a.env?Ui(t,a.env):t}function Ui(t,e){if(!e)return t;let n={...t};for(let a of Object.keys(e)){let r=e[a],o=n[a];n[a]=r&&typeof r=="object"&&!Array.isArray(r)&&o&&typeof o=="object"&&!Array.isArray(o)?Ui(o,r):r}return n}async function Md(t){let e=globalThis,n=typeof t.params=="object"?t.params:ac(t.params??(e.location?String(e.location.search):"")),a=kc(),r=t.renderer&&typeof t.renderer=="object"&&t.renderer.width>0&&t.renderer.height>0?t.renderer:null,o=t.width??(r?r.width:a.w),s=t.height??(r?r.height:a.h);ts(o,s,t.unit??(a.w===o&&a.h===s?a.k:void 0));let i=null;if(t.renderer&&typeof t.renderer=="object")i=t.renderer;else if(e.__PX_NODE_RUN__)i=xd(o,s);else if(t.canvas||typeof t.renderer=="function"){let h={width:o,height:s,...t.rendererOptions??{}};n.q&&n.q!=="auto"&&(h.quality=n.q),n.nopasses&&(h.nopasses=n.nopasses),n.scale&&(h.scale=n.scale),i=(typeof t.renderer=="function"?t.renderer:(await Promise.resolve().then(()=>(xl(),qu))).createRenderer)(t.canvas,h),n.q==="auto"&&typeof i.setAutoQuality=="function"&&i.setAutoQuality(!0)}i&&n.view&&(i.debugView=n.view),i&&n.noair&&i.fx&&(i.fx.skipAir=!0);let l={base:null,patch:n.env??null};if(n.envError&&e.console&&e.console.error(`pixelcore: env= URL parameter ignored (${n.envError})`),i&&typeof i.setEnvironment=="function"){let h=i.setEnvironment.bind(i);i.setEnvironment=(d,...m)=>(l.base=d,h(Ui(d,l.patch),...m)),i.patchEnvironment=d=>(l.patch=d?Ui(l.patch??{},d):null,l.base&&h(Ui(l.base,l.patch)),l.patch)}let c=t.input&&typeof t.input.update=="function"?t.input:Ic(t.input??{}),f=null;t.audio&&typeof t.audio.play=="function"?f=t.audio:t.audio&&(f=Zs({...t.audio,muted:n.mute===!0||t.audio.muted===!0}));let u=I2(t,n,i,c,f,o,s);return t.canvas&&i&&typeof i.clientToView=="function"&&c.pointer&&t.pointer!==!1&&c.pointer.attach(t.canvas,(h,d)=>i.clientToView(h,d)),f&&typeof f.setClock=="function"&&f.setClock(()=>u.tick*Ka),t.pageContract!==!1&&(typeof e.window<"u"||t.pageContract===!0)&&pd(u),await u.enterInitial(),u}function I2(t,e,n,a,r,o,s){let i=globalThis,l=()=>typeof performance<"u"?performance.now():Date.now(),c=(e.seed??t.seed??1)>>>0,f=Fc(),u=[],h={x:0,y:0},d={x:0,y:0};function m(_){for(let T=u.length-1;T>=0;T--){let R=u[T].scene.cameras,W=R?R[_]:void 0;if(W!==void 0)return typeof W=="function"&&(W=W(k)),W?(Array.isArray(W)?(d.x=+W[0],d.y=+W[1]):Number.isFinite(W.cx)&&Number.isFinite(W.cy)?(d.x=W.cx-o/2,d.y=W.cy-s/2):(d.x=+W.x,d.y=+W.y),Number.isFinite(d.x)&&Number.isFinite(d.y)?d:null):null}return null}let g=0,y=0,M=0,S=0,x=null,p=0,b=0;function w(_,T){let R=t.scenes[_];if(!R)throw new Error(`app: no scene "${_}" (have: ${Object.keys(t.scenes).join(", ")})`);let W=typeof R=="function"?R(k,T):R;return W.name||(W.name=_),W}function E(){for(let _ of a.actions)a.consume(_)}function P(_,T){let R=w(_,T);if(u.push({name:_,scene:R,data:T}),k.sceneTick=0,k.sceneRng=k.rng.fork(uo(_)),!R.enter)return;let W=l(),D=R.enter(k,T);return D&&typeof D.then=="function"?D.then(()=>{k.enterMs=l()-W,F(_)}):(k.enterMs=l()-W,F(_),D)}function F(_){if(!e.baketime||!i.console)return;let T=k.bake&&k.bake.scene===_?k.bake:null,R=`[bake] scene "${_}": enter ${k.enterMs.toFixed(1)} ms`;if(!T){i.console.info(`${R} (per-stage times: pass the whole bakeScene result to app.setLayers(baked))`);return}let W=T.stages.map(D=>`  ${D.name.padEnd(18)} ${D.ms.toFixed(1).padStart(8)} ms`).join(`
`);i.console.info(`${R}, bake ${T.totalMs.toFixed(1)} ms (${T.msPerScreen.toFixed(1)} ms per screen)
${W}${T.warnings.length?`
  warnings: ${T.warnings.join(" | ")}`:""}`)}function X(_){_.exit&&_.exit(k),_.score&&typeof _.score.stop=="function"&&_.score.stop()}function B(){for(;u.length;)X(u.pop().scene)}function $(){let _=u.length-1;for(;_>0&&u[_].scene.modal===!1;)_--;return _<0?0:_}function q(){let _=u.length-1;for(;_>0&&u[_].scene.transparent;)_--;return _<0?0:_}function Z(_){if(k.tick++,a.update(),x&&V(),!x||x.phase==="in"){let T=u.slice($());for(let W=T.length-1;W>=0;W--){let D=T[W];u.includes(D)&&D.scene.update&&D.scene.update(_,k)}k.sceneTick++;let R=u[u.length-1];R&&R.scene.score&&r&&k.timeOverride===null&&R.scene.score.update(k.loop.frame*Ka+k.timeOffset,r)}k.feel&&typeof k.feel.tick=="function"&&k.feel.tick(_),t.onTick&&t.onTick(k)}function et(_){k.tick++,a.update();let T=u[u.length-1];T&&T.scene.frozenUpdate&&T.scene.frozenUpdate(_,k),k.feel&&typeof k.feel.tick=="function"&&k.feel.tick(_),t.onTick&&t.onTick(k)}function V(){if(!x)return;let _=x.o;if(x.t++,x.phase==="out"){if(p=_.out>0?Math.min(1,x.t/_.out):1,x.t>=_.out){x.phase="enter",x.t=0,p=1,B(),E();let T=P(x.name,x.data);if(T&&typeof T.then=="function"){let R=x;x.pending=T.then(()=>{R.done=!0},W=>{R.done=!0,k.error=W,console.error(W)})}else x.done=!0}}else if(x.phase==="enter")p=1,x.done&&(x.phase="hold",x.t=0,k.loop.resetAccumulator());else if(x.phase==="hold"){p=1;let T=n&&n.lightPending&&x.t<90;x.t>=_.hold&&!T&&(x.phase="in",x.t=0)}else if(p=_.in>0?Math.max(0,1-x.t/_.in):0,x.t>=_.in){p=0;let T=x.resolve;x=null,T()}}function J(_){let T=typeof performance<"u"?performance.now():Date.now();if(S&&(g+=T-S,y++,g>=500&&(M=y*1e3/g,g=0,y=0)),S=T,k.frames++,!n){x||(k.ready=!0);return}let R=q(),W=null;for(let U=u.length-1;U>=R;U--)if(u[U].scene.camera){W=u[U].scene.camera;break}let D=k.camName&&!k.camOverride?m(k.camName):null;if(k.camOverride?(h.x=k.camOverride.x,h.y=k.camOverride.y):D?(h.x=D.x,h.y=D.y):W&&typeof W.interp=="function"?W.interp(_,h):W?(h.x=W.x,h.y=W.y):(h.x=0,h.y=0),typeof n.setScreenShake=="function"){let U=W&&!k.camOverride&&!D&&!x;n.setScreenShake(U&&W.shakeX||0,U&&W.shakeY||0)}let N=k.timeOverride!==null?k.timeOverride:(k.loop.frame+_)*Ka+k.timeOffset;n.begin(h,N);for(let U=R;U<u.length;U++){let v=u[U].scene;v.render&&v.render(n,_,k)}if(!k.fx&&n.fx&&typeof n.fx.clear=="function"&&n.fx.clear(),k.hud&&n.ui){let U=k.uiUnit>1?Yh(n.ui,k.uiUnit):n.ui;for(let v=R;v<u.length;v++){let z=u[v].scene;z.drawUi&&z.drawUi(U,k)}}p>0&&n.ui&&n.ui.rect(0,0,o,s,b,p),n.end(),r&&typeof r.setListener=="function"&&(r.setListener(h.x+o/2,h.y+s/2),r.update()),k.firstFrame?!k.ready&&!n.lightPending&&!x&&(k.ready=!0):(k.firstFrame=!0,n.lightPending||(k.ready=!0))}let G=Ac({update:Z,frozenUpdate:et,render:J,now:t.clock?.now,raf:t.clock?.raf,caf:t.clock?.caf}),k={opts:t,params:e,width:o,height:s,frame:Fn(),seed:c,renderer:n,input:a,audio:r,events:f,loop:G,rng:Sa(c),sceneRng:Sa(c),feel:null,tick:0,sceneTick:0,frames:0,hud:e.nohud!==!0,uiUnit:t.uiUnit==="frame"?$l(Fn()):Math.max(1,Math.round(t.uiUnit||1)),fx:e.nofx!==!0,camOverride:e.cam??null,camName:e.camName??"",setCam(_){if(k.camOverride=null,k.camName="",_==null||_==="")return null;if(typeof _=="string"){let D=_.split(",").map(Number);if(_.includes(",")&&Number.isFinite(D[0])&&Number.isFinite(D[1]))return k.camOverride={x:D[0],y:D[1]},k.camOverride;k.camName=_;let N=m(_);return N?{x:N.x,y:N.y}:_}let T=_,R=Array.isArray(T)||ArrayBuffer.isView(T)?+T[0]:+T.x,W=Array.isArray(T)||ArrayBuffer.isView(T)?+T[1]:+T.y;return Number.isFinite(R)&&Number.isFinite(W)&&(k.camOverride={x:R,y:W}),k.camOverride},timeOverride:null,timeOffset:0,ready:!1,firstFrame:!1,error:null,layers:[],extras:{},stack:u,get scene(){return u.length?u[u.length-1].scene:null},get sceneName(){return u.length?u[u.length-1].name:""},get transitioning(){return x!==null},get fade(){return p},get fps(){return M},get camera(){return h},enterMs:0,bake:null,param(_,T){return L2(e,_,T)},start(){G.start()},releaseTime(){k.timeOverride!==null&&(k.timeOffset=k.timeOverride-k.loop.frame*Ka,k.timeOverride=null)},stop(){G.stop()},setLayers(_,T){if(!Array.isArray(_)){let R=_&&_.stats;if(R&&R.ms){let W=Object.keys(R.ms).filter(D=>D!=="total").map(D=>({name:D,ms:+R.ms[D]||0}));k.bake={scene:k.sceneName,stages:W,totalMs:+R.ms.total||W.reduce((D,N)=>D+N.ms,0),msPerScreen:+R.msPerScreen||0,warnings:(R.warnings||[]).map(String)}}_=_.layers}if(!Array.isArray(_))throw new Error("app.setLayers: expected the layers array or a bakeScene result ({ layers, stats })");k.layers=_.map(R=>({name:R.name,z:R.z,parallax:R.parallax})),n&&typeof n.setLayers=="function"&&n.setLayers(_,T)},switchTo(_,T,R={}){let W=()=>{},D=new Promise(U=>{W=U}),N={out:R.out??11,hold:R.hold??2,in:R.in??14,color:R.color??0};return b=N.color,x={phase:"out",t:0,o:N,name:_,data:T,pending:null,done:!1,resolve:W},D},replace(_,T){return B(),E(),P(_,T)},push(_,T){return E(),P(_,T)},pop(){let _=u.pop();return _&&X(_.scene),E(),_?_.scene:null},async seek(_){G.pause(!0);let T=u[u.length-1];if(!T)return;if(T.scene.score&&T.scene.score.seek(_),T.scene.time){k.timeOverride=_,T.scene.time(_,k),G.step(0);return}k.timeOverride=null;let R=Math.max(0,Math.round(_/Ka));if(R<k.sceneTick){let{name:D,data:N}=T;u.pop(),X(T.scene),a.reset();let U=P(D,N);U&&typeof U.then=="function"&&await U}let W=R-k.sceneTick;G.step(W>0?W:0)},async enterInitial(){let _=P(t.initial,t.initialData);_&&typeof _.then=="function"&&await _,e.t!==void 0?await k.seek(e.t):G.step(0),n&&!k.ready&&typeof n.finishLight=="function"&&!x&&(n.finishLight(),G.step(0)),e.paused&&G.pause(!0)}};return k}on();var O2=jn([9063708,12876340,15179602,16171130,16507056],5),N2=jn([12614712,14522960,15776890],3),D2=jn([10127990,14207150,16248024,16775920],4),P2=jn([5530222,9150638,12899291,15660278],3),C2=jn([4007954,7228962,11045210,14272158],3),U2=jn([10376544,14256786,16040644],3),gd=[O2,D2,P2,C2,U2,N2],wd="0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz!#$%&()*+,-.:;<=>?@[]^_{|}~",rc=[9417928,5913890,15239830,7027998,16249572,15986141,15985883,16050647,15787990,15720650,15326666,15389622,14602171,15451032,14795681,15186047,14792581,14272690,14269851,13811626,13220262,15118963,14922095,14856561,14725754,14725230,14986350,14723945,14658155,14397054,14395502,14394473,13806471,12561048,14196334,13802607,14261854,14064219,13801317,13932119,13733977,13342824,13406041,13339219,12751982,12683611,11704713,11373170,13075276,12550995,12549193,11894611,11892554,11172954,10189930,11432522,11168836,10448206,9465177,10380352,9396810,8738106],_r={side:{w:62,h:51,rows:["v!0B1X0!","t!0E090607050H","s!0j0D09180A0X","4!0x3!0Z0jg!1h0O090K0X0!","4!0q0x1!0i0W0i0je!0i0G0c0h0W0l1!","4!0i0t0x0l0r1W0j0Fd!0W090B0Z0p2!","4!0l0n1x0i0I0W0l0pc!0F0T0E090K0D2!","4!0w0t0n0p0Y0I0W0r0g0xb!0Y0o0h0T0l3!","3!0i0e0d0V0O0G0W020r0h0x0za!0Y1o0m0t3!","2!0j0Y0V2R0N0D0W0i0n0x0u0xZ!0Y0a0b0g0v3!","1!0D0T0Z0F0S2R0N0G0Z0q0u1o0jY!0Y0Q1O0r3!","1!0J0G0T0G0O0N5R0g0m0h0xY!0c0o0V0G0s3!","1!0K0B1s0l0U0V0R0d0a1R0a0h0a0n0cX!0u1o0g0r3!","1!0A090s000k0T0n0m0a0d3b0S0e0xX!0j0a0m0j0l3!","0!0A060E0r0k0T0b0Q0c0o0h0g0h0b1a0V0q0LV!0t0c0O0T1W3!","0E290E0Y0h0a0F0D0G0c1m1V1a0h0x0FT!0T0q0m0S0G0k4!","0i0k15080T0b0a0h0g0U0c0h0R0G0V0R0a0b0q1x0p3!0j0p4u2q0j0n0L9!0F0q0m0o0d0Z0l4!","0!0K0609180B0D0G0U0h0m0a0O0G0a0V0d0b0m0q0h0q1x0u0t1h0m0o0h0d0h0m0b0a0d0m1o0t0q5!0j0u0h0V0a0e0r5!","0!0I0H1A0C160B0O0V0U0O0E0U0M0a0R0e0b0h0b0e0u0q0m0o0e0a0d0o1d0h0o0m0h0a0h0m0d0h0m0o0t1n0p0t0m0h0m0V0U0i0Z5!","1!0B0K1C0A0C0H0C0A090C0I0O0P0R0a0b0a0h0V0a0o0q0d1o0a0b1m0d0b0m0o0d0a0m0h1a0h0d0h0o0x0u0m0b0R0a0c0i0r6!","4!040k0X1K0C0H0C090G0D0U0V0M1d1R0d0o0e0d0o0a0M0a0h0a0R0h0m0d0R0a0m0S0e0a1d0m1o0m0d0V0Z0i0r7!","6!0k0X0K1H071B0O0a0P0S0e1R0a0R0m0e0b0m0b0M0Q0h0a0R0a0m1d0R0a0P1b0R0d0e1o0u0o0j0r0W8!","6!0I0X1H0C160B0V0a0R0e0a0P0R0d0R0e0a0V0h0b0M0R0m0R0a0R0h0a0d0h0a0M0a0b0R0V0h0d0o0q0x0yA!","7!0X1C0807080G0d0N0a0R0P1R0e0R0V1M0a0d0M0R0d0P0d0V1R0a0m0h0P0a0d0R0a0e0b0e0q0x0XA!","7!0k0A16070G0d0T0F0P0R0a0b0R0d1M0R0S0V0R0Q0a0R0M0d0b0N0d0b1m1R0a0R0a1V0d0h0u0sA!","7!0K06150E0b0G0D1P0R0h0a0P0b0P0M0R0a0N0P0R0d0R0Q1h0P0d0h1m0V1R0a0R0M1V0d0q0vA!","7!0K16071B0D0P0R0F0S0b1R0a0d0R0L0d0Q0M0a0m0R0Q0e0h0P0b0m0o0h0b1R0e0Q0P0h0e0b0o0xA!","7!0K1607060B0N1R0V0d0P0a0V0a0m0b0L0V0d0Q0a0m1M0d0h0R0b0h0o0b0a0V0R0h2R0d0m0q0vA!","7!0I080506080G0R0P0R0a0R0V0g0R0d0m0h0M0Q0e0M0S0h0P0M0a0d0b0d1m0M0b0L0a0V0R0d0R0a0h0q0vA!","8!0H080A0B0P0R1P0S0V0h0b0L0e0q0m0a0M0e0N0L0g0N0M0R0a0d0h0o0b0V0a0N1M0d0m0d0a0h0q0jA!","8!0X0H0A090B0P0a0d0V1a0R0b0h0t0h0a0P0d0M0L0a0N1M0R0d0o0m0R0g1S0P0V1h0b0m0o0q0GA!","9!0X0H0C0H0Y0h0R0L0R0P0e1h0q0n0d0V2R3S0d0e0o0d0R1V0e0P0g0V1M0a0o0xB!","A!0X0J0H0W0N1M1P1R0b0p0n0Y0e0b0V0e0S0V1b1d0b0S0P0V0m0a0P0R0M0S0b0m0o0xB!","A!0c0s1K0Z0V0m0h2a0P0n0i0J0Z0c0g0e0d0b0d0Z0Y1W0E0P0h0b0P0R0V2m0h0q0ZB!","B!0y0r0X0l0g2m0d0a0g0c0r0H0J0I0W0i0W0Z0W1I0H0X0K0D0a0N0R0h0m0h0R0P0d0o0WB!","B!0c0q0x0w0j0P2R0P0V0g0r0X0K4J0H0J2H0X0B0N0V0h0o0d1R0a0o0t0WB!","B!0D0q0t0x0t0M0P0b1d0g0p0s1k3s1X0K0J1K0k0X0O1m0a0Q0b0h0e0n0t0WB!","C!0z1t0x0L0P0V1h0m0v0k0G4!1W3s1v0W0P0R0a0h0m0a0N0b0h0vB!","C!1x0u0z0g0h0b0L0S0o0i9!0w0x0v1u0x0W0N0o0m0a0N0M0b0m0uB!","C!1p0u0x0j0V0L0N0S0pB!0v0t2u0y0l0O0G0U0a0h1d0o0tA!","C!0f0j0n0v0f0P0d0e0m0vC!0v0p0t0v0u0x0v0W0c0e0a0V0a0h0qA!","C!0F0j0n0u0f0M0R0V0c0iD!0v0j0p1t0v090W0G0F0S0V0a0pA!","D!1f0t0g0b0M0P0f0DD!0s1j1p0v1!0B0G0D1U0pA!","D!1f0r0f1h0g0vE!0s0i1j0r3!0l0G0D0O0lA!","D!1f0p0f0P0N0O0vE!0s0W0i1j3!0k09040D0iA!","C!0F0i0f0p0Z1F0T0iD!0I0K0J0I0r4!0X0!040H0DA!","C!0k0W0Z0r0T1F0G0ZB!090k0X1K0X5!0X0!040JB!","A!042J1k091B0XC!0X0k2K0E4!0X0C0!040XB!","A!1k0J0k0C050805060IC!0k0s1l0k4!0A070A0!040XB!","B!0W0E0l0H080C060H0BM!0X080J040KC!","E!1l0w0l07O!070I09D!"]},front:{w:48,h:72,rows:["I!0y0v0DG!040X1v0W3!","H!0y1Z0j0WF!0B0p0f0W0i3!","H!0v1W0i0j0YE!0p0i1W0i3!","H!0v0W1I0i0n0TB!0D0p0i0W0I0W0i3!","H!0v1W0J0I0i0j0Z9!0W0j0f2I0W0j3!","H!0v1W0I0H0I1j0r0T1v1y1v0i0v0p0Z0I1E0I0W0j3!","H!0v0Z1W0H0C0i0g0j0c0n0a0m0h0m0h0c0g0S0j0E0B0E1W0j3!","H!0v0Z0W0I1H0W0Z0N0Q0o0a0o0h1m0a0S0O0Z0I1E0I0W0j3!","H!0w0j1W0I0G0N1O0S0o0a0h0e0h0m0d0O0F0O0G0I2W0s3!","H!0s0j1W0I0O0P0U0D0V0o0V0c0g0Q0m0h0G0O1N0D2W0s3!","H!0w0j1W0F1P0F0G0Y0U0n0c0g1c0n1F0O0P0N0G1W0s3!","H!0s0r0T0O0N0P0a0U0D0n0F2c0g0G0f1O0d0R0P0N0O0j0s3!","H!0s0x0U0M1P0V0U0D0n0F0U0I0E0Z0D0f0G0O0a0S1P0R0n0s3!","H!0y0c0N0P0N0O0G1I0T0F0G09070D1G0E0I1G0F0N0R0V0p3!","H!0y0P0L0S0O0r2z0i0G0E140B0G0I0w0y0z0w0T0F1R0n3!","H!0j0b0g0q0j0z0s0H110E0B0504090E0w000C000w0i0q0m0d0g0Z2!","G!0q0U0g0o0c0D0w1z130G0B15090E0y200s0D0N0q0o0c0y2!","G!0q0c0o0c0a0O0G2y0z0i09080A090W0z0k0X0k0I0F0e0V0q0o0y2!","G!0t0j0c0D0c0e0c0T1W0Z0W07280W0f0I0W0I0Z0g0c0D0Y0q0y2!","H!0t0O1D0N0e0g0V0I0B19160A0B0E0D0V1g0Y1D0O0n0G2!","H!0v0U0G0Y1V0c0I0704050C1B0E0A07090E0c1U0c1U0r3!","H!0j1n0g0T0W0E07240k0i020r0C16080E1W0Z0q0p0v3!","I!0l0T0Z0W0G0E05060804070W0i0C06080A050C1G1W0i0I3!","I!0y0r0I0J0H0C051804050H0k06051A080B2E0i0z0H3!","I!0k0s0X0I0J0C0H0A09080J0k0s0K0A080A0C0H0J1I0W0s0H3!","I!0y0j0K2H0C0K0J1X0H0A1X0K0X0K0C0H0C0H0l0v0K3!","I!0w0E0X0J0H0J2K0H0A06070A0H0X1K0J0C0J0I0W0i0s3!","I!0i0T0W1C0J2K0k3X0k0X2K0H0C0I1i0k3!","H!0G0Y0T0J0A1C0H1K1X2k0X1K0J2C0H0W0i0l3!","H!0x0U0I1A061C0H0J5X0K1H0C2A0H0T0t3!","H!0x0a0E0A040506092H0J0K1J1C0H0C0807060A0B0Z0t3!","1!0K0HD!0v0e0G0715070A0H0C3H4C0A0706080B0g0u3!","0!0J05060CB!0Z0t0b0g0E151608090C0A0C0H0B0C0A082607090U0m0n0v2!","0l0A06180iA!0z0t0V0e0Y0B36070605080A0706080625090G0m0e0p0z2!","0w0C280sA!0z0u0a0S0b0O0936453605060E0c0e0V0q0z2!","0w0J0908090r9!0O0t0u0d0N0S0b0G077526170E0c0V0F0c0q0y0p1!","0w0K0H0B0I0r9!0T0u0x0h0S0O0N0O0B098506070B0F0L1F0e0q0y0v1!","0l0X0W0U0V0j9!0t0n0x1a0V0N0D0E090655060507090E0D0N0L0b0V0q1x0E0!","0!0r0m0d0V0T0W8!0u0o0x0V0L0a0S0D08070A353619070D0N0V0S0F0q1x0K0!","0!0v0j0U0E0B0i0G7!0x0q0x0b1F0L0O0B0604050936080706070B0G0P0O0F0N0q0z0x0I0!","0!0l0i0I1E0Y0j0D5!0y0g0n0u0g0U0F0O1F0E0906090A0706070C070A0E0O0L0N0F0L0g0q0x0o0y0!","1!0l0Z0I0Z1m0c0r4!0z0b0n0u1g0c0L1F0G0E0B070908070A080B0I0G0O1L0V0e0g0q0x0o0x04","1!0l0i0j1m0a0N0U0t0x0r0j0w0p0d0n0x0c0N1V1c0G0E0H0C09280A0E0H0I2c0U0L0U1x0q0p0r","2!0y0q0o0h1U0b0o0q0h0o0z1b0h0u0g0P0L0U2V0W1H1A071A0H0I0V0a1V0N0O0f0x0q0o0h0z","3!0y0u0q1g0h0q0o0g0o0z1a0h0u0n0P1L1N0P0U2H0A060A1H0I2M0N1L0j0x0q0m0h0z","4!0y0x0q0o1q0o0h0q0z1a0g0q0o0Q0e0V1M0P0U0I0J0H0A060C0H0J0T0P2M0g0R0n0t0q1g0z","6!0y0z0t3q0z0h0a0g0n0u0V0h0o0d0a0V0S0T2H0A1H0I0P0V1a0m0h0R0p0u0q1g0z","8!0v0y2u0z0h1m0o0z0P0R0b2o0g0O0X1H2J0W0V1o0m0h0V0R0p0x0q0p0n0z","B!0Y0Z0z0t0o0m0o0z0P1M0Q0d0m0q0U0W1H0J0H0X0T0n0o0h0S0M1P0p0x0q1p0y","D!0D0z0q0m0q0z1h0Q1M0V0o0j0X0K2J0X0i0n0c0N1M0a0h0t0x1q0v0G","E!0z0u0t0u0x0u0m0d0Q1L0U0q0l1X0J0X0k0r0c0N0L0N0a0o0q0z0u1t0z0!","E!0r0x1u0x0u0d0V2L0O0g0r3k0l0p0V2L0R0b0n0z0u0t0x0v0!","F!0z1u1x1g2e0c0a0t0s2k0y0g0c3e0b0p0x1t0x1!","F!0r0x1u0z0Z0Y2m0o0q0t0w2k0z0q0o2m0g0O0y1t0u0y1!","G!0y1u0x0t0F0V1c0n0q0x0w2k0z0u0o0c1a0P0f0z0q0t0y2!","H!0z0t0x0y1O1F0V0q0x0y1z0w0z0u0g0M2L0j0x0q0x0D2!","H!0W0z0t0x0h0g0N0O0L0b0x0z1!0l0z0o0P0M0L0g0n0t0x0v0r3!","I!0y1z0j0U0N0L0N0P0t0D2!0y0V2N0V0g0x1z4!","I!0w0v0z0p1L0V0R0N0p0D2!0y0N0P0a0P0M0N0z0v0y4!","I!0w1t0z1g0h0R0P0p0D2!0w0O0P0g1h0t0z0p0y4!","I!0w0t0p030q0m0R1N0p0D2!0w1O0N0d0o0z0x0p0y4!","I!0w0r0j0z0n0R0b0d0N0p0D2!0w0O0U0d0a0V0z0r0j0y4!","I!0w1X0s0p0g0c0N0L0j0D2!0v1O0U0e0Z0z1k0w4!","I!0s1X0l0v0N2O0j0D2!0v2O0L0Z0z1X0k4!","H!0s0k1X0k0v0M0N1O0f0i2!0i0P2O0Z0y0k1X0l3!","G!0I0X1H0J0K0r0N1F0O0U0w1!0i0f0U0G0D0F0Z0s2H0J0l2!","G!0l0k0H0J0k0K0r1O0G0N0U0w1!0Z0f0U0O1G0W0s0J0K0H0X0k2!","G!0l0k1K0l0s0K090A0B0I0G0y1!0i0Z0G0E2A0w0l0k0K0k0l2!","H!2s0z0K0927080A0w1!0i0K0608060805080s0w0l0s3!","K!0l0X0A2708090s2!0J050J050H0A0C0s6!","L!0s0C170C0X0k3!0k0J0k0C0K0C0X0w6!","M!0l0w0s1w0B4!0l0w0l0s0l0w0s6!"]}},_z={source:"reference-sheet",side:[_r.side.w,_r.side.h],front:[_r.front.w,_r.front.h],palette:rc.length},B2=Math.PI*2;function bd(t){let e={mode:"stand",stride:0,halfStride:t*.13,breath:0,ear:0,tail:0,head:0,headTilt:0,look:0,blink:0,turn:1,dx:0,sy:1,yaw:NaN,feet:new Float64Array(8),pitch:0,lift:0,air:0},n={L:t,bodyU:0,bodyV:t*.45,headU:t*.42,headV:t*.72,headR:t*.2,tailU:-t*.45,tailV:t*.55,backV:t*.8},a=Vr({z:bn.ACTOR,occ:0,emis:0,shade:"flat"}),r=Vr({z:bn.ACTOR,occ:0,emis:0,shade:"flat"}),o=_r.side.w,s=_r.side.h;function i(){}function l(u,h,d,m,g){let y=e.mode==="sit"||e.mode==="lie"||e.mode==="curl",M=y?_r.front:_r.side,S=!y&&e.turn>0,x=Math.max(.7,Math.min(1.3,e.sy||1)),p=Math.max(.8,Math.min(1.25,2-x)),b=M.w*p,w=M.h*x;o=b,s=w;let E=0,P=0;if(e.mode==="walk"){let Z=B2*(e.stride||0);E=-Math.abs(Math.sin(Z))*2,P=Math.sin(Z)*.035}else y?(E=Math.round((e.breath||0)*.5),P=(e.headTilt||0)*.12):E=Math.round((e.breath||0)*.5);let F=e.mode==="free"&&e.pitch||0,X=P-F*(e.turn<0?-1:1),B=Math.round(h),$=Math.round(d-(e.lift||0)*.5),q=m===void 0?bn.ACTOR:m;if(u.batch){r.z=q+.004,u.batch.style(r),u.batch.ellipse(B,$+1,b*.34,3,0,1314846),a.z=q,u.batch.style(a);let Z=Math.cos(X),et=Math.sin(X),V=B,J=$-w*.45;for(let G=0;G<M.h;G++){let k=M.rows[G],_=0;for(let T=0;T<k.length;T+=2){let R=wd.indexOf(k[T])+1,W=wd.indexOf(k[T+1]);if(W<rc.length){let D=S?M.w-_-R:_,N=B+(D+R/2-M.w/2)*p,U=$-w+(G+.5)*x+E;if(X!==0){let v=N-V,z=U-J;N=V+v*Z-z*et,U=J+v*et+z*Z}u.batch.rect(N-R*p/2,U-x/2,R*p,x,rc[W],X)}_+=R}}}g&&Ch(g,B-b/2,$-w+E,b,w,u.time??0)}return{pose:e,J:n,L:t,build:i,draw:l,at:(u,h,d)=>(d[0]=u,d[1]=-h,d),bounds:(u,h)=>[u-o/2,h-s,o,s],H:_r.front.h}}var[Wa,Va]=ir.size,Bi=ts(Wa,Va),oc=Bi.px,j2=(ir.planes.find(t=>t.depth===0&&t.name!=="sky")??{}).name,Ed=t=>t.plane===j2&&t.material?.cast==="slab"&&t.figure!==!0,nr=bl(ir,{view:[Wa,Va],figures:!1}),X2=bl({...ir,shapes:ir.shapes.filter(t=>!Ed(t))},{view:[Wa,Va],figures:!1}),q2=oh(ir,[Wa,Va],{slopes:!0}),cc=ir.shapes.filter(Ed)[0],Xi=cc&&ir.palette.ramps[cc.material.ramp]||[3023128,4863526,6966838,9071178,11045214],_d=Math.min(Xi.length-2,Math.max(1,cc?.material.body??Xi.length>>1)),vd=jn([5909520,11031576,14711327,16162876,16763274],6),fc=jn([9075304,13351328,15984336,16775142],5),vr=jn([4868690,10133672,14212578,15858316],5),Ar=jn([3756142,7314624,11062248,14216442,16055295],6),G2=Qa(12577535).map(t=>t*3);tf("plan",of({colors:nr.colors,ramps:[...gd,vd,fc,vr,Ar,jn([10336472,14412542,16317180],3),jn([10370396,15170203,16761553],3),...sf([vd.slice(1,5),fc.slice(1,4),Ar.slice(1,5),Xi.slice(1,4)],[G2],{steps:5,from:0,to:1,fill:[.04,.05,.09],litClamp:.8})]}));var $2=yd(nr.stack.apply({...nr.env,palette:"plan",areas:[],bloom:{halo:.35},lights:{dither:.02},sky:{top:[.03,.05,.12],bottom:[.07,.1,.22]},litClamp:.8})),H2={name:"ground",paint(t){let e=t.layers.surface,n=t.surface,a=t.seed,r=sh(n.solid,n.w,n.h),o=Ns(0,0,n.w,n.h,(s,i)=>n.solid[i*n.w+s]&&n.up[i*n.w+s]<=2?1:0);qn(e,r,Fo({surface:n,round:oc(8),bumps:[[.02/Bi.k,Bi.len(9)],[.06/Bi.k,Bi.len(4)]],seed:a}),{ramp:Xi,body:_d,pattern:Ro("courses",{cell:[oc(42),oc(7)],seed:a+1}),wear:.3,occ:255,seed:a+1,reflect:.45,gloss:.7},{z:bn.SURFACE}),qn(e,o,Ei({pitch:58}),{ramp:Xi,body:_d+1,occ:255,reflect:.5,gloss:.75},{z:bn.SURFACE,ztest:!1})}};function zd(t){let e=t>>>0;return()=>(e=e*1664525+1013904223>>>0)/4294967296}var n0=[14964509,16765503,8111231,16739229,15984336,9357807].map(t=>jn([t,16777215],3)),ic=(t,e,n,a,r,o,s)=>{let i=ba(e,n,a,r);qn(t,i,Fo({shape:i,round:4}),o,{z:s,ztest:!1})},W2={name:"detail",paint(t){let e=zd(20261219),n=t.layers.mid,a=t.layers.far,r=t.layers.surface;for(let o=0;o<4;o++){let s=163+o*79;qn(r,ba(30,s,122,4),Ra(),{ramp:Ar,body:2,emis:30,occ:0},{z:.52,ztest:!1});for(let i=0;i<5;i++){let l=36+i*24+Math.floor(e()*6),c=16+Math.floor(e()*22),f=12+Math.floor(e()*8);ic(r,l,s-c,f,c,{ramp:n0[Math.floor(e()*n0.length)],body:1,emis:18,occ:0},.51)}}qn(r,ba(78,91,30,6),Ra(),{ramp:jn([12577535,16777215],3),body:2,emis:125,occ:0},{z:.5,ztest:!1}),qn(a,ba(220,28,4,140),Ra(),{ramp:Ar,body:0,occ:0},{z:.9,ztest:!1}),qn(a,ba(188,96,70,4),Ra(),{ramp:Ar,body:0,occ:0},{z:.9,ztest:!1});for(let o=0;o<26;o++)qn(a,ba(190+Math.floor(e()*64),33+Math.floor(e()*130),2,2),Ra(),{ramp:fc,body:3,emis:26,occ:0},{z:.92,ztest:!1});for(let o=0;o<6;o++){let s=176+o*15,i=12+Math.floor(e()*8);ic(a,s,194-i,9,i,{ramp:n0[o%n0.length],body:1,emis:6,occ:0},.8)}ic(n,196,306,26,24,{ramp:vr,body:2,occ:0},.6),qn(n,ba(204,294,10,10),Ra(),{ramp:vr,body:1,occ:0},{z:.6,ztest:!1}),qn(n,ba(232,327,30,6),Ra(),{ramp:vr,body:0,occ:0},{z:.6,ztest:!1}),qn(n,ba(238,271,18,18),Ra(),{ramp:vr,body:1,occ:0},{z:.62,ztest:!1}),qn(n,ba(245,250,4,18),Ra(),{ramp:vr,body:0,occ:0},{z:.62,ztest:!1})}},Ez=jn([10336472,14412542,16317180],3),No=bd(62),_n=t=>document.getElementById(t),sc=29,r0=11,a0=30,Ad=["\u55B5\uFF1F\uFF01\u9580\uFF01","\u51B7\u51B7\u51B7\u51B7\uFF01","\u6211\u7684\u88AB\u7AA9\uFF01","\u8AB0\u958B\u7684\uFF01\u55B5\uFF01","\u8033\u6735\u8981\u7D50\u51B0\u4E86\uFF01"],kd=["\u7830\u3002\u597D\u3002","\u95DC\u597D\u3002\u55B5\u3002","\u5B88\u4F4F\u4E86\uFF01","\u518D\u958B\u6211\u54AC\u4F60\u3002\u55B5\u3002"],Xr=null,ji=null;function qi(){if(!Xr)try{Xr=new(window.AudioContext||window.webkitAudioContext)}catch{}return Xr&&Xr.state==="suspended"&&Xr.resume(),Xr}function V2(){let t=qi();if(!t)return;let e=t.createOscillator(),n=t.createGain();e.type="sawtooth",e.frequency.setValueAtTime(1400,t.currentTime),e.frequency.exponentialRampToValueAtTime(2300,t.currentTime+.18),e.frequency.exponentialRampToValueAtTime(1100,t.currentTime+.34),n.gain.setValueAtTime(1e-4,t.currentTime),n.gain.exponentialRampToValueAtTime(.05,t.currentTime+.05),n.gain.exponentialRampToValueAtTime(1e-4,t.currentTime+.36),e.connect(n).connect(t.destination),e.start(),e.stop(t.currentTime+.4)}function Y2(){let t=qi();if(!t)return;let e=t.currentTime,n=t.createOscillator(),a=t.createGain();n.type="sine",n.frequency.setValueAtTime(160,e),n.frequency.exponentialRampToValueAtTime(45,e+.22),a.gain.setValueAtTime(.6,e),a.gain.exponentialRampToValueAtTime(1e-4,e+.28),n.connect(a).connect(t.destination),n.start(),n.stop(e+.3);let r=t.sampleRate*.12,o=t.createBuffer(1,r,t.sampleRate),s=o.getChannelData(0);for(let f=0;f<r;f++)s[f]=(Math.random()*2-1)*(1-f/r);let i=t.createBufferSource();i.buffer=o;let l=t.createBiquadFilter();l.type="lowpass",l.frequency.value=900;let c=t.createGain();c.gain.value=.5,i.connect(l).connect(c).connect(t.destination),i.start()}function Td(t){let e=qi();if(!e)return;let n=e.currentTime,a=e.createOscillator(),r=e.createGain(),o=e.createBiquadFilter();a.type="triangle",o.type="bandpass",o.frequency.value=1100,o.Q.value=1.2;let s=t?720:520;a.frequency.setValueAtTime(s,n),a.frequency.exponentialRampToValueAtTime(s*1.5,n+.12),a.frequency.exponentialRampToValueAtTime(s*.8,n+.34),r.gain.setValueAtTime(1e-4,n),r.gain.exponentialRampToValueAtTime(.22,n+.06),r.gain.exponentialRampToValueAtTime(1e-4,n+.38),a.connect(o).connect(r).connect(e.destination),a.start(),a.stop(n+.42)}function K2(){let t=qi();if(!t||ji)return;let e=t.sampleRate*2,n=t.createBuffer(1,e,t.sampleRate),a=n.getChannelData(0);for(let i=0;i<e;i++)a[i]=Math.random()*2-1;let r=t.createBufferSource();r.buffer=n,r.loop=!0;let o=t.createBiquadFilter();o.type="bandpass",o.frequency.value=600,o.Q.value=.6;let s=t.createGain();s.gain.setValueAtTime(1e-4,t.currentTime),s.gain.exponentialRampToValueAtTime(.16,t.currentTime+.15),r.connect(o).connect(s).connect(t.destination),r.start(),ji={src:r,g:s}}function Z2(){if(!ji||!Xr)return;let{src:t,g:e}=ji;ji=null,e.gain.exponentialRampToValueAtTime(1e-4,Xr.currentTime+.12),setTimeout(()=>{try{t.stop()}catch{}},180)}function Q2(t){let e=t.seed,n=zd(e^20907),a=Yu({viewW:Wa,viewH:Va,seed:e});a.setScene({pxW:Wa,pxH:Va}),a.snap({x:Wa/2,y:Va/2,w:1,h:1});let r={cam:a,state:"menu",door:"closed",openness:0,temp:sc,timeLeft:a0,elapsed:0,closes:0,cansGot:0,openTime:0,nextWarnAt:1.4,warnEndsAt:0,can:null,bubbleT:0,shake:0,lastWin:!1,difficulty(){return Math.min(1,r.elapsed/a0)},scheduleNext(){let o=r.difficulty();r.nextWarnAt=r.elapsed+(1.6-.8*o)+n()*(.6-.25*o)},say(o,s=1100){let i=_n("bubble");i&&(i.textContent=o,i.classList.add("show"),r.bubbleT=s/1e3)},setDoor(o){r.door=o;let s=_n("doorBanner");s&&(s.textContent=o==="warn"?"\u9580\u5728\u6296\uFF01\u5FEB\u6309\u4F4F\u5B83\uFF01":"\u9580\u958B\u4E86\uFF01\u9EDE\u756B\u9762\u95DC\u9580\uFF01",s.classList.toggle("show",o!=="closed"&&r.state==="play"),s.classList.toggle("open",o==="open")),o==="warn"&&V2(),o==="open"&&(K2(),r.say(Ad[Math.floor(n()*Ad.length)]),!r.can&&n()<.34&&r.spawnCan()),o==="closed"&&Z2()},spawnCan(){r.can={x:60,y:457,vx:55+n()*50,vy:-30,rot:0,rest:0,got:0}},closeDoor(){if(r.state!=="play"||r.door==="closed")return;let o=r.door==="open";r.setDoor("closed"),r.closes++,Y2(),r.shake=.22,o&&(r.temp=Math.min(sc,r.temp+.2),n()<.4&&r.say(kd[Math.floor(n()*kd.length)],800)),r.scheduleNext(),r.hud()},tap(o,s){if(r.state!=="play")return;let i=r.can;if(i&&!i.got&&Math.hypot(o-i.x,s-i.y)<26){i.got=.001,r.cansGot++,Td(!0),r.say("\u7F50\u982D\uFF01\u55B5\u55B5\u55B5\uFF01",900),r.hud();return}r.closeDoor()},start(){qi(),r.state="play",r.temp=sc,r.timeLeft=a0,r.elapsed=0,r.closes=0,r.cansGot=0,r.openTime=0,r.can=null,r.nextWarnAt=1.4,r.setDoor("closed"),_n("startOv")?.classList.add("hidden"),_n("endOv")?.classList.add("hidden"),r.say("\u5B88\u9580\u958B\u59CB\uFF01\u55B5\uFF01",1e3),r.hud()},end(o){r.state="end",r.lastWin=!o,r.setDoor("closed"),r.hud();try{window.JumiPlay?.complete()}catch{}let s=Math.max(r0,r.temp);if(_n("endTitle")){_n("endTitle").textContent=o?"\u51CD\u6210\u51B0\u68D2\u4E86\uFF01":"\u5B88\u4F4F\u4E86\uFF01",_n("finalTemp").innerHTML=s.toFixed(1)+"<small>\xB0C</small>";let i=o?"":s>=26?"\u51B0\u7BB1\u9580\uFF1F\u4E0D\u5B58\u5728\u7684\u3002\u88AB\u7AA9\u662F\u6696\u7684\uFF0C\u7F50\u982D\u662F\u6211\u7684\u3002\u55B5\uFF01":s>=21?"\u51B7\u98A8\u9032\u4F86\u4E00\u9EDE\u9EDE\uFF0C\u6211\u8E6D\u8E6D\u5C31\u6696\u4E86\u3002\u55B5\u3002":s>=16?"\u8033\u6735\u6DBC\u6DBC\u7684\u2026\u2026\u4F46\u9084\u6D3B\u8457\u3002\u55B5\u3002":"\u5DEE\u4E00\u9EDE\u5C31\u8B8A\u51B7\u51CD\u7117\u7C73\u3002\u55B5\u55DA\u3002";_n("endText").innerHTML=(o?`<b>\u6B7B\u56E0\uFF1A\u5BA4\u6EAB\u6389\u5230 11\xB0C</b>\u2014\u2014\u9580\u7D2F\u8A08\u958B\u4E86\u7D04 ${r.openTime.toFixed(1)} \u79D2\uFF0C\u51B7\u7A7A\u6C23\u628A\u5EDA\u623F\u704C\u6EFF\uFF0C\u7117\u7C73\u51CD\u6210\u51B0\u68D2\u3002<br>\u4E0B\u6B21\u9580\u4E00\u6296\u5C31\u5148\u95DC\uFF0C\u7F50\u982D\u7B49\u9580\u95DC\u597D\u518D\u64BF\u3002<br>`:i+"<br>")+`\u7830\u5730\u95DC\u9580 <b>${r.closes} \u6B21</b> \xB7 \u64BF\u5230\u7F50\u982D <b>${r.cansGot} \u9846</b> \xB7 \u9580\u7D2F\u8A08\u958B\u4E86 ${r.openTime.toFixed(1)} \u79D2`,_n("endOv").classList.remove("hidden")}Td(!o)},hud(){if(!_n("tempPill"))return;_n("tempPill").innerHTML=r.temp.toFixed(1)+"<small>\xB0C</small>",_n("tempPill").classList.toggle("danger",r.temp<16),_n("tempPill").classList.toggle("cold",r.temp>=16&&r.temp<21),_n("tempLabel").textContent=r.door==="open"?"\u51B7\u7A7A\u6C23\u704C\u9032\u4F86\uFF01\u5BA4\u6EAB\u5728\u6389\uFF01":r.door==="warn"?"\u9580\u5728\u6296\u2026\u2026\u8981\u958B\u4E86\uFF01":"\u5BA4\u6EAB\u30FB\u5B88\u4F4F\u5B83\uFF01",_n("timer").textContent=Math.ceil(r.timeLeft)+" \u79D2",_n("cans").textContent="\u7F50\u982D \xD7 "+r.cansGot;let o=_n("coldVig");o&&(o.style.opacity=r.door==="open"?"1":"0")},step(o){let s=r.door==="open"?1:r.door==="warn"?.08+Math.abs(Math.sin(r.elapsed*40))*.05:0;r.openness+=(s-r.openness)*Math.min(1,o*(r.door==="closed"?18:10)),r.shake>0&&(r.shake-=o),r.bubbleT>0&&(r.bubbleT-=o,r.bubbleT<=0&&_n("bubble")?.classList.remove("show"));let i=r.can;i&&(i.got?(i.got+=o*2.6,i.x+=(212-i.x)*o*7,i.y+=(476-i.y)*o*7,i.rot+=o*9,i.got>1&&(r.can=null)):(i.vy+=320*o,i.x+=i.vx*o,i.y+=i.vy*o,i.rot+=i.vx*o*.06,i.y>511&&(i.y=511,i.vy*=-.35,i.vx*=.82,Math.abs(i.vy)<18&&(i.vy=0)),i.x>168&&(i.x=168,i.vx*=-.4),i.rest+=o,i.rest>4.2&&(r.can=null))),r.state==="play"&&(r.elapsed+=o,r.timeLeft=Math.max(0,a0-r.elapsed),r.door==="closed"&&r.elapsed>=r.nextWarnAt?(r.setDoor("warn"),r.warnEndsAt=r.elapsed+(.75-.3*r.difficulty())):r.door==="warn"&&r.elapsed>=r.warnEndsAt&&r.setDoor("open"),r.door==="open"&&(r.openTime+=o,r.temp-=o*(1.05+1*r.difficulty())),r.hud(),r.temp<=r0?(r.temp=r0,r.end(!0)):r.timeLeft<=0&&r.end(!1))}};return r.hud(),t.param("auto",!1)&&(r.state="play"),t.param("open",!1)&&(r.state="play",r.setDoor("open"),r.openness=1),r}var yn=null;function J2(t){let e=Wu({grid:q2,layers:nr.stack.layers,stages:[H2,...X2.stages,W2],view:[Wa,Va],size:nr.size,seed:nr.seed}),n=Q2(t);yn=n;let a=na({z:.3,emis:0,emisGI:0}),r=na({z:.36,emis:22,emisGI:0}),o=na({z:.34,emis:0,emisGI:0}),s=na({z:.32,emis:34,emisGI:0});return{camera:n.cam,enter(){t.renderer.setEnvironment($2),t.renderer.preloadPalette("plan"),t.setLayers(e),t.renderer.setAutoQuality?.(!0)},update(i){n.step(i)},time(i){n.start();for(let l=0,c=Math.round(i/Ka);l<c;l++)n.step(Ka)},render(i){let l=i.time,c=n.openness,f=n.shake>0?Math.round(Math.sin(l*90)*2*n.shake*4):0;i.batch.style(o),i.batch.ellipse(214+f,523,46,15,0,12734494),i.batch.ellipse(214+f,518,42,13,0,14964509),i.batch.ellipse(214+f,516,34,10,0,15889966);let u=24+f,h=72,d=136,m=396,g=Math.max(10,Math.round(d*(1-c*.88))),y=Math.round(c*14);i.batch.style(a),i.batch.quad(u,h+y,u+g,h,u+g,h+m,u,h+m-y,Ar[2]),i.batch.quad(u+4,h+y+4,u+g-3,h+4,u+g-3,h+m-4,u+4,h+m-y-4,Ar[3]);let M=h+Math.round(m*.34);if(i.batch.rect(u+3,M,Math.max(4,g-6),4,Ar[1]),g>26){i.batch.rect(u+g-12,h+175,6,107,Ar[0]),i.batch.rect(u+g-11,h+180,3,40,16765503);let E=[[.22,.52,16765503],[.4,.64,16739229],[.24,.78,8376575],[.55,.2,14964509]];for(let[P,F,X]of E)i.batch.ellipse(u+Math.round(g*P),h+Math.round(m*F),5,5,0,X)}i.batch.style(s);let S=2+Math.round(c*10);if(i.batch.rect(u+g,h+6,S,m-12,14677247),c>.25)for(let E=0;E<14;E++){let P=(l*.35+E*.173)%1,F=Math.round(u+g+14+P*120),X=Math.round(140+E*61%327+Math.sin(l*2+E)*4+P*46),B=3+Math.round(P*6);i.batch.ellipse(F,X,B,Math.max(2,B>>1),0,E%3?8366280:11062248)}let x=n.can;if(x){let E=x.got?Math.max(.3,1-x.got*.7):1,P=Math.round(15*E),F=Math.round(19*E);i.batch.style(r),i.batch.rect(Math.round(x.x-P/2),Math.round(x.y-F/2),P,F,vr[1]),i.batch.rect(Math.round(x.x-P/2),Math.round(x.y-F/2),Math.max(2,P>>2),F,vr[3]),i.batch.ellipse(Math.round(x.x),Math.round(x.y-F/2),P/2,3,0,vr[3]),i.batch.rect(Math.round(x.x-P/2),Math.round(x.y-3*E),P,Math.round(7*E),15228164)}let p=n.door==="open"?Math.round(Math.sin(l*55)*1.4):0;No.pose.mode="sit",No.pose.turn=-1,No.pose.tail=Math.sin(l*2.4)*.7,No.pose.head=n.door==="warn"?.5:n.door==="open"?-.3:.15+Math.sin(l*.9)*.1,No.build(),No.draw(i,192+p+f,521,bn.ACTOR,"jumi");let b=n.door==="warn"?.5+Math.abs(Math.sin(l*34))*.9:1,w=(.38+c*1.15)*b;i.addLight({x:96,y:270,color:Qa(12577535),intensity:w,radius:165+c*125,kind:"point"}),i.addLight({x:222,y:98,color:Qa(9419007),intensity:.45,radius:130,kind:"point"}),i.addLight({x:247,y:330,color:Qa(16757611),intensity:.34,radius:115,kind:"point"})},inspect(){return{state:n.state,door:n.door,openness:+n.openness.toFixed(2),temp:+n.temp.toFixed(1),timeLeft:Math.ceil(n.timeLeft),closes:n.closes,cans:n.cansGot,openTime:+n.openTime.toFixed(1),can:!!n.can,warnings:[...nr.warnings],regions:nr.regions.length}},boxes(){return[{name:"jumi",role:"hero",x:184,y:450,w:64,h:72},{name:"fridge-door",x:24,y:72,w:136,h:396}]}}}var Do=document.getElementById("view");function Rd(){let t=Do.getBoundingClientRect();return Math.max(.1,Math.min(t.width/Wa,t.height/Va))}var uc=await Md({canvas:Do,width:Wa,height:Va,seed:nr.seed,scenes:{level:J2},initial:"level",input:{preset:"platformer"},rendererOptions:{depth:nr.stack.depth,quality:"low",letterbox:[.04,.06,.14],scale:Rd()},audio:{manifest:{},storageKey:"fridge-door.audio"}}),Sd=globalThis.__px;Sd&&(Sd.lights=()=>[{name:"fridge-cold",x:96,y:270,emis:125}]);uc.start();Do.focus();var o0=()=>uc.renderer.setScale(Rd());addEventListener("resize",o0);addEventListener("orientationchange",()=>setTimeout(o0,60));window.visualViewport?.addEventListener("resize",o0);o0();_n("stage").addEventListener("pointerdown",t=>{if(!yn||yn.state!=="play"||t.target.closest(".overlay"))return;let e=Do.getBoundingClientRect();yn.tap((t.clientX-e.left)/e.width*Wa,(t.clientY-e.top)/e.height*Va)});window.addEventListener("keydown",t=>{(t.code==="Space"||t.code==="Enter")&&(t.preventDefault(),yn?.state==="play"?yn.closeDoor():yn?.start())});_n("startBtn")?.addEventListener("click",()=>yn.start());_n("againBtn")?.addEventListener("click",()=>yn.start());_n("shareBtn")?.addEventListener("click",async()=>{let e=`\u51B0\u7BB1\u9580\u8981\u958B\u4E86\uFF01\u6211\u5E6B\u7117\u7C73\u5B88\u4F4F ${Math.max(r0,yn.temp).toFixed(1)}\xB0C\u3001\u7830\u5730\u95DC\u9580 ${yn.closes} \u6B21\u3001\u64BF\u5230 ${yn.cansGot} \u9846\u7F50\u982D${yn.lastWin?"":"\uFF0C\u6700\u5F8C\u51CD\u6210\u51B0\u68D2"}\u3002\u4F60\u5B88\u5F97\u4F4F\u55CE\uFF1F\u55B5\uFF01`,n="https://jumi-games.pages.dev/games/fridge-door/?utm_source=share&utm_medium=endcard&utm_campaign=fridge-door";try{if(window.JumiShare){let a=await JumiShare.share({text:e,medium:"endcard",campaign:"fridge-door"});lc(a==="cancelled"?"\u6C92\u5206\u4EAB\u4E5F\u6C92\u95DC\u4FC2":"\u6230\u5831\u9001\u51FA\u53BB\u4E86")}else navigator.share?await navigator.share({title:"\u51B0\u7BB1\u9580\u95DC\u597D\uFF01",text:e,url:n}):(await navigator.clipboard.writeText(e+" "+n),lc("\u6230\u5831\u8907\u88FD\u597D\u4E86"))}catch(a){a?.name!=="AbortError"&&lc("\u5206\u4EAB\u5931\u6557\uFF0C\u518D\u8A66\u4E00\u6B21")}});function lc(t){let e=_n("toast");e&&(e.textContent=t,e.classList.add("show"),setTimeout(()=>e.classList.remove("show"),1800))}window.__fridge={start:()=>yn.start(),tap:(t,e)=>yn.tap(t,e),state:()=>yn&&{state:yn.state,door:yn.door,openness:+yn.openness.toFixed(2),temp:+yn.temp.toFixed(1),closes:yn.closes,cans:yn.cansGot,timeLeft:Math.ceil(yn.timeLeft),openTime:+yn.openTime.toFixed(1),viewFill:Do.getBoundingClientRect().width?+(uc.renderer.layout.w/Do.getBoundingClientRect().width).toFixed(3):0,endText:document.getElementById("endText")?.textContent||""}};
