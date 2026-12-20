var Uh=Object.defineProperty;var Ve=(t,e,n)=>()=>{if(n)throw n[0];try{return t&&(e=t(t=0)),e}catch(a){throw n=[a],a}};var Yh=(t,e)=>{for(var n in e)Uh(t,n,{get:e[n],enumerable:!0})};function Lo(t,e,n){t=Math.max(1,Math.round(+t||0)),e=Math.max(1,Math.round(+e||0));let a=n!==void 0&&n>0?+n:Math.min(t,e)/360,r=`${t}x${e}@${a}`,o=Io.get(r);if(o)return o;let s=t*e/230400;return o=Object.freeze({w:t,h:e,k:a,area:s,px:(i,l=1)=>i===0?0:Math.sign(i)*Math.max(l,Math.round(Math.abs(i)*a)),len:i=>i*a,count:(i,l=1)=>Math.max(l,Math.round(i*s)),fx:i=>Math.round(i*t),fy:i=>Math.round(i*e)}),Io.size>64&&Io.clear(),Io.set(r,o),o}function Fo(t,e,n){let a=Lo(t,e,n);if(!a0[1]&&a0[0]>0&&a.k!==1&&!a0[2]){a0[2]=1;let r=`setFrame(${a.w}, ${a.h}): the frame was asked ${a0[0]} time(s) before it was set, and answered 640 \xD7 360 (unit 1): whatever was built then (kits, figures, feel tables at a module's top level) took its size DEFAULTS at that size and keeps them; this frame's unit is ${Math.round(a.k*1e3)/1e3}. Call setFrame(w, h) FIRST in the module (createApp calls it too, but only when it runs)`;Kh.push(r),typeof console<"u"&&console.warn(`[pixelcore] ${r}`)}return a0[1]=1,Bn=a,Bn}function In(){return a0[1]||a0[0]++,Bn}function Dl(){return Bn}function Me(t){if(t==null)return a0[1]||a0[0]++,Bn;if(typeof t=="number")return t>0?Lo(Bn.w,Bn.h,t):Bn;if(Array.isArray(t)||ArrayBuffer.isView(t)){let e=t;return e.length>=2&&e[0]>0&&e[1]>0?Ji(e[0],e[1]):Bn}if(typeof t!="object"&&typeof t!="function")return Bn;if(typeof t.px=="function"&&typeof t.k=="number")return t;if(t.unit!==void 0&&t.unit!==null&&t.unit!==t&&typeof t.unit!="function"){let e=t.unit;if(typeof e!="number"||e>0)return Me(e)}return t.view&&t.view!==t&&typeof t.view=="object"&&t.view.length>=2?Me(t.view):t.viewW>0&&t.viewH>0?Ji(t.viewW,t.viewH):typeof t.width=="number"&&typeof t.height=="number"&&t.width>0&&t.height>0&&t.albedo===void 0?Ji(t.width,t.height):(a0[1]||a0[0]++,Bn)}function Je(t,e){return!(t>0)||!(e>0)?(a0[1]||a0[0]++,Bn.k):t===Bn.w&&e===Bn.h?Bn.k:Math.min(t,e)/360}function J0(t,e,n,a){let r=Me(n),o=r.k,s={...t};if(o===1)return s;for(let i of e){let l=s[i];typeof l=="number"?s[i]=l*o:Array.isArray(l)&&(s[i]=l.map(c=>typeof c=="number"?c*o:c))}if(a)for(let i of a){let l=s[i];typeof l=="number"?s[i]=r.px(l):Array.isArray(l)&&(s[i]=l.map(c=>typeof c=="number"?r.px(c):c))}return s}var Io,Bn,a0,Kh,Ji,ee=Ve(()=>{Io=new Map;Bn=Lo(640,360),a0=new Int32Array(3),Kh=[];Ji=(t,e)=>Math.round(t)===Bn.w&&Math.round(e)===Bn.h?Bn:Lo(t,e)});function Xl(t){let e=t.getContext("webgl2",{alpha:!1,antialias:!1,depth:!1,stencil:!1,premultipliedAlpha:!1,preserveDrawingBuffer:!1,powerPreference:"high-performance",desynchronized:!0});if(!e)throw new Error("WebGL2 is required but not available");let n=e.getExtension("EXT_color_buffer_float"),a=e.getExtension("EXT_color_buffer_half_float"),r=e.getExtension("OES_texture_float_linear"),o=e.getExtension("WEBGL_debug_renderer_info"),s={floatTargets:!!(n||a),floatLinear:!!r,maxTextureSize:e.getParameter(e.MAX_TEXTURE_SIZE),maxDrawBuffers:e.getParameter(e.MAX_DRAW_BUFFERS),renderer:String(o?e.getParameter(o.UNMASKED_RENDERER_WEBGL):e.getParameter(e.RENDERER)),software:!1,timerExt:e.getExtension("EXT_disjoint_timer_query_webgl2")};return s.software=/swiftshader|llvmpipe|softpipe|software|basic render/i.test(s.renderer),e.pixelStorei(e.UNPACK_ALIGNMENT,1),e.pixelStorei(e.PACK_ALIGNMENT,1),Vl(e),{gl:e,caps:s}}function Vl(t){let e=Co.get(t);if(e)return e.bytes=0,e.sizes=new WeakMap,e.kinds.clear(),e;let n=e={bytes:0,sizes:new WeakMap,kinds:new Map};Co.set(t,n);let a=r=>{let o=t[r].bind(t);try{t[r]=s=>{if(s){let i=n.sizes.get(s);if(i){n.bytes-=i.b,n.sizes.delete(s);let l=n.kinds.get(i.k);l&&(l.n--,l.bytes-=i.b,l.n<=0&&n.kinds.delete(i.k))}}o(s)}}catch{}};return a("deleteTexture"),a("deleteRenderbuffer"),n}function Hh(t,e){switch(e){case t.RGBA16F:case t.RGBA16UI:case t.RGBA16I:return 8;case t.RGBA32F:return 16;case t.R8:return 1;case t.RG8:case t.R16F:return 2;case t.RGB8:return 3;default:return 4}}function Hl(t,e,n,a){let r=Co.get(t)||Vl(t);r.sizes.set(e,{b:n,k:a}),r.bytes+=n;let o=r.kinds.get(a);o?(o.n++,o.bytes+=n):r.kinds.set(a,{n:1,bytes:n})}function $h(t,e){switch(e){case t.RGBA8:return"RGBA8";case t.RGBA16F:return"RGBA16F";case t.RGBA16UI:return"RGBA16UI";case t.RG8:return"RG8";case t.R8:return"R8";case t.RG16F:return"RG16F";case t.R16F:return"R16F";case t.RGBA32F:return"RGBA32F";case t.R11F_G11F_B10F:return"R11F_G11F_B10F";case t.RGB8:return"RGB8";default:return"0x"+e.toString(16)}}function $l(t){let e=Co.get(t);return e?e.bytes:0}function Ee(t,e,n,a="program"){let r=Kl(t,t.VERTEX_SHADER,e,a+".vs"),o=Kl(t,t.FRAGMENT_SHADER,n,a+".fs"),s=t.createProgram();if(t.attachShader(s,r),t.attachShader(s,o),t.linkProgram(s),!t.getProgramParameter(s,t.LINK_STATUS)){let d=t.getProgramInfoLog(s);throw t.deleteProgram(s),new Error(`[gl] link failed for ${a}: ${d}`)}t.deleteShader(r),t.deleteShader(o);let i={},l={},c=t.getProgramParameter(s,t.ACTIVE_UNIFORMS);for(let d=0;d<c;d++){let p=t.getActiveUniform(s,d);if(!p)continue;let x=p.name.replace(/\[0\]$/,""),I=t.getUniformLocation(s,p.name);i[x]=I,l[x]=Jh(t,p.type,p.size,I)}let f={},u=t.getProgramParameter(s,t.ACTIVE_ATTRIBUTES);for(let d=0;d<u;d++){let p=t.getActiveAttrib(s,d);p&&(f[p.name]=t.getAttribLocation(s,p.name))}return{program:s,loc:i,attr:f,use(){t.useProgram(s)},set(d){for(let p in d){let x=l[p];x&&x(d[p])}}}}function Zl(t,e){Jl.set(t,e||"")}function Kl(t,e,n,a){let r=t.createShader(e),o=Jl.get(t);if(o){let s=/^\s*#version[^\n]*\n/.exec(n);s&&(n=s[0]+o+(o.endsWith(`
`)?"":`
`)+n.slice(s[0].length))}if(t.shaderSource(r,n),t.compileShader(r),!t.getShaderParameter(r,t.COMPILE_STATUS)){let s=t.getShaderInfoLog(r)||"",i=n.split(`
`).map((l,c)=>String(c+1).padStart(4)+": "+l).join(`
`);throw t.deleteShader(r),new Error(`[gl] compile failed for ${a}:
${s}
${i}`)}return r}function Jh(t,e,n,a){let r=n>1;switch(e){case t.FLOAT:return r?o=>t.uniform1fv(a,o):o=>t.uniform1f(a,o);case t.FLOAT_VEC2:return o=>t.uniform2fv(a,o);case t.FLOAT_VEC3:return o=>t.uniform3fv(a,o);case t.FLOAT_VEC4:return o=>t.uniform4fv(a,o);case t.INT:case t.BOOL:return r?o=>t.uniform1iv(a,o):o=>t.uniform1i(a,o);case t.INT_VEC2:case t.BOOL_VEC2:return o=>t.uniform2iv(a,o);case t.INT_VEC3:case t.BOOL_VEC3:return o=>t.uniform3iv(a,o);case t.INT_VEC4:case t.BOOL_VEC4:return o=>t.uniform4iv(a,o);case t.FLOAT_MAT2:return o=>t.uniformMatrix2fv(a,!1,o);case t.FLOAT_MAT3:return o=>t.uniformMatrix3fv(a,!1,o);case t.FLOAT_MAT4:return o=>t.uniformMatrix4fv(a,!1,o);case t.SAMPLER_2D:case t.SAMPLER_3D:case t.SAMPLER_2D_ARRAY:case t.INT_SAMPLER_2D:case t.UNSIGNED_INT_SAMPLER_2D:{let o=e===t.SAMPLER_3D?t.TEXTURE_3D:e===t.SAMPLER_2D_ARRAY?t.TEXTURE_2D_ARRAY:t.TEXTURE_2D;return s=>{if(typeof s=="number"){t.uniform1i(a,s);return}t.activeTexture(t.TEXTURE0+s.unit),t.bindTexture(s.target||o,s.tex),t.uniform1i(a,s.unit)}}default:return()=>{throw new Error("[gl] unsupported uniform type 0x"+e.toString(16))}}}function Ze(t,e){let n=t.createTexture(),a=e.depth?t.TEXTURE_3D:t.TEXTURE_2D,r=e.internalFormat??t.RGBA8,o=e.format??t.RGBA,s=e.type??t.UNSIGNED_BYTE,i=e.filter??t.NEAREST,l=e.wrap??t.CLAMP_TO_EDGE;return t.bindTexture(a,n),e.depth?(t.texImage3D(a,0,r,e.width,e.height,e.depth,0,o,s,e.data??null),t.texParameteri(a,t.TEXTURE_WRAP_R,l)):t.texImage2D(a,0,r,e.width,e.height,0,o,s,e.data??null),t.texParameteri(a,t.TEXTURE_MIN_FILTER,i),t.texParameteri(a,t.TEXTURE_MAG_FILTER,i),t.texParameteri(a,t.TEXTURE_WRAP_S,l),t.texParameteri(a,t.TEXTURE_WRAP_T,l),Hl(t,n,e.width*e.height*(e.depth||1)*Hh(t,r),`${e.width}x${e.height}${e.depth?"x"+e.depth:""} ${$h(t,r)}`),n}function pe(t,e){let n=e.attachments??[{}],a=t.createFramebuffer();t.bindFramebuffer(t.FRAMEBUFFER,a);let r=n.map((l,c)=>{let f=Ze(t,{width:e.width,height:e.height,...l});return t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+c,t.TEXTURE_2D,f,0),f}),o=null;e.depth&&(o=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,o),t.renderbufferStorage(t.RENDERBUFFER,t.DEPTH_COMPONENT24,e.width,e.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.RENDERBUFFER,o),o&&Hl(t,o,e.width*e.height*4,`${e.width}x${e.height} depth`));let s=t.checkFramebufferStatus(t.FRAMEBUFFER);if(s!==t.FRAMEBUFFER_COMPLETE)throw new Error("[gl] framebuffer incomplete: 0x"+s.toString(16));t.bindFramebuffer(t.FRAMEBUFFER,null);let i=r.map((l,c)=>t.COLOR_ATTACHMENT0+c);return{fbo:a,tex:r,depth:o,width:e.width,height:e.height,bind(){t.bindFramebuffer(t.FRAMEBUFFER,a),t.viewport(0,0,e.width,e.height),t.drawBuffers(i)},dispose(){t.deleteFramebuffer(a),r.forEach(l=>t.deleteTexture(l)),o&&t.deleteRenderbuffer(o)}}}function Le(t){t.bindVertexArray(null),t.drawArrays(t.TRIANGLES,0,3)}function T0(t,e){return e.floatTargets?{internalFormat:t.RGBA16F,format:t.RGBA,type:t.HALF_FLOAT}:{internalFormat:t.RGBA8,format:t.RGBA,type:t.UNSIGNED_BYTE}}function Ql(t,e){let a=e.timerExt,r={},o=[],s=[],i=[],l=null;return{results:r,get pendingCount(){return s.length},get poolSize(){return o.length},begin(c){if(!a||l||s.length>=64)return;let f=o.length?o.pop():t.createQuery();if(!f)return;t.beginQuery(a.TIME_ELAPSED_EXT,f),l=f;let u=i.length?i.pop():{name:"",q:null};u.name=c,u.q=f,s.push(u)},end(){!a||!l||(t.endQuery(a.TIME_ELAPSED_EXT),l=null)},poll(){if(!a||s.length===0)return r;let c=t.getParameter(a.GPU_DISJOINT_EXT),f=0;for(let u=0;u<s.length;u++){let d=s[u],p=d.q;p!==l&&t.getQueryParameter(p,t.QUERY_RESULT_AVAILABLE)?(c||(r[d.name]=t.getQueryParameter(p,t.QUERY_RESULT)/1e6),o.push(p),d.q=null,i.push(d)):s[f++]=d}return s.length=f,r},dispose(){l&&(t.endQuery(a.TIME_ELAPSED_EXT),l=null);for(let c of s)c.q&&t.deleteQuery(c.q);for(let c of o)t.deleteQuery(c);s.length=0,o.length=0,i.length=0}}}var Co,Ge,Jl,Kn=Ve(()=>{Co=new WeakMap;Ge=`#version 300 es
precision highp float;
out vec2 v_uv;
void main() {
  vec2 p = vec2(float((gl_VertexID << 1) & 2), float(gl_VertexID & 2));
  v_uv = p;
  gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0);
}`;Jl=new WeakMap});function za(t){if(typeof t=="number"){if(!(t>=0&&t<32))throw new RangeError(`materialId: id ${t} is outside 0..31`);return t|0}if(!t)return 0;let e=Do(t.receive,1,2),n=Do(t.gloss,0,1),a=Do(t.transl,0,1),r=Do(t.reflect,0,1),o=e+n*64+a*64*32+r*64*32*32+(t.unlit?2048*32*32:0),s=tc.get(o);if(s!==void 0)return s;if(Lr>=32)throw new RangeError("materialId: more than 32 distinct materials (light props are held in 1/16 steps: merge the ones that differ by less)");let i=Lr++,l=i*8;return Z0[l]=e/Fa,Z0[l+1]=n/Fa,Z0[l+2]=a/Fa,Z0[l+3]=r/Fa,Z0[l+4]=t.unlit?1:0,tc.set(o,i),nc++,i}function ac(){for(let t=1;t<Lr;t++)if(Z0[t*8+4]>.5)return!0;return!1}function rs(t=new Uint8Array(256)){for(let e=0;e<32;e++){let n=e*8,a=Z0,r=e<Lr;t[e*4]=Math.round((r?a[n]:1)*112),t[e*4+1]=Math.round(a[n+1]*255),t[e*4+2]=Math.round(a[n+2]*255),t[e*4+3]=Math.round(a[n+3]*255);let o=(32+e)*4;t[o]=a[n+4]>.5?255:0,t[o+1]=0,t[o+2]=0,t[o+3]=0}return t}var ec,Z0,Fa,tc,Lr,nc,Do,Po,as,Q0=Ve(()=>{ec=2.2767857142857144,Z0=new Float32Array(256);Z0[0]=1;Fa=16,tc=new Map([[Fa,0]]),Lr=1,nc=1,Do=(t,e,n)=>{let a=t==null?e:+t;return Math.max(0,Math.min(n*Fa,Math.round((a===a?a:e)*Fa)))};Po=()=>Lr,as=()=>nc});function zr(t=Fr,e={}){let n=[];for(let M of Object.keys(t)){let y=t[M];if(!y||typeof y.z!="number"||!(y.z>0&&y.z<=1))throw new Error(`depth band ${M}: z must be in (0, 1]`);n.push({name:M,z:y.z,parallax:typeof y.parallax=="number"?y.parallax:1})}for(let M of Zh)if(!n.some(y=>y.name===M))throw new Error(`depth model needs a ${M} band`);n.sort((M,y)=>M.z-y.z);let a={},r={};for(let M of n)a[M.name]=M.z,r[M.name]=M.parallax;let o=a.WALL,s=a.FRONT,i=n.filter(M=>M.z>o&&M.parallax!==1&&M.z<.97),l=n.filter(M=>M.z>=.97),c=i.length?i[i.length-1].z:o,f=(M,y)=>(M+y)/2,u=e.bgStart??(i.length?f(o,i[0].z):f(o,1)),d=i.length>1?f(i[0].z,i[1].z):2,p=i.length>2?f(i[1].z,i[2].z):2,x=[];for(let M=0;M<n.length;M++){let y=n[M],L=n[M+1];if(!L){x.push([1/0,y.parallax]);break}L.parallax!==y.parallax&&x.push([f(y.z,L.z),y.parallax])}let I=M=>{for(let[y,L]of x)if(M<y)return L;return x[x.length-1][1]},b=Sn(x[x.length-1][1]);for(let M=x.length-2;M>=0;M--)b=`(z) < ${Sn(x[M][0])} ? ${Sn(x[M][1])} : ${b}`;let w={playMin:e.playMin??s-.05,playMax:e.playMax??o,behind:e.behind??o+.02,frameZ:e.frameZ??.18,fullFg:e.fullFg??s-.02,skyZ:e.skyZ??.97,airZ:e.airZ??.5,tol:e.tol??.045},S=Math.round(a.HERO*255),m=Math.round(a.ACTOR*255),h=[`#define Z_FRONT ${Sn(s)}`,`#define Z_WALL ${Sn(o)}`,`#define Z_FAR ${Sn(c)}`,`#define Z_SURFACE ${Sn(a.SURFACE)}`,`#define PLAY_Z_MIN ${Sn(w.playMin)}`,`#define PLAY_Z_MAX ${Sn(w.playMax)}`,`#define Z_BEHIND ${Sn(w.behind)}`,`#define Z_FRAME ${Sn(w.frameZ)}`,`#define Z_FULL_FG ${Sn(w.fullFg)}`,`#define Z_BG_START ${Sn(u)}`,`#define Z_BG_SPLIT1 ${Sn(d)}`,`#define Z_BG_SPLIT2 ${Sn(p)}`,`#define Z_AIR ${Sn(w.airZ)}`,`#define CLS_TOL ${Sn(w.tol)}`,`#define ZB_ACTOR_MIN ${Sn(S-1)}`,`#define ZB_ACTOR_MAX ${Sn(m+1)}`,`#define ZB_HERO_MAX ${Sn(S+1.5)}`,`#define PARALLAX_OF(z) (${b})`].join(`
`)+`
`;return Object.freeze({Z:Object.freeze(a),PARALLAX:Object.freeze(r),bands:Object.freeze(n),...w,bgStart:u,bgSplit1:d,bgSplit2:p,far:c,zToByte:ln,byteToZ:Qh,parallaxOf:I,glsl:h,parallaxGlsl:b})}var Fr,Zh,Sn,ta,ln,Qh,un,_n,d2,m2,p2,rn=Ve(()=>{Fr=Object.freeze({NEAR:{z:.06,parallax:1.25},FORE:{z:.14,parallax:1.1},FRONT:{z:.3},HERO:{z:.36},ACTOR:{z:.38},SURFACE:{z:.42},PROP:{z:.46},WALL:{z:.56},BG1:{z:.68,parallax:.75},BG2:{z:.8,parallax:.5},BG3:{z:.92,parallax:.25},SKY:{z:1,parallax:.05}}),Zh=["FRONT","HERO","ACTOR","SURFACE","WALL"],Sn=t=>Number.isInteger(t)?t.toFixed(1):String(t),ta=.97,ln=t=>Math.max(1,Math.min(255,Math.round(t*255))),Qh=t=>t/255;un=zr(),_n=un.Z,d2=un.PARALLAX,m2=un.playMin,p2=un.playMax});var Ln,Bo,S0,pa,Go,Uo,ea,Yo,E0=Ve(()=>{Ln=`#version 300 es
precision highp float;
precision highp int;
precision highp sampler2D;
precision mediump sampler3D;
`,Bo=`
// depth defines: see depth.js (Z_FRONT, Z_WALL, PLAY_Z_MIN, PLAY_Z_MAX, \u2026)
`,S0=`
vec3 srgbToLinear(vec3 c) {
  return mix(c / 12.92, pow((c + 0.055) / 1.055, vec3(2.4)), step(vec3(0.04045), c));
}
vec3 linearToSrgb(vec3 c) {
  c = max(c, vec3(0.0));
  return mix(c * 12.92, 1.055 * pow(c, vec3(1.0 / 2.4)) - 0.055, step(vec3(0.0031308), c));
}
float luma(vec3 c) { return dot(c, vec3(0.2126, 0.7152, 0.0722)); }
`,pa=`
const int BAYER4[16] = int[16](0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5);
float bayer4(ivec2 p) { return (float(BAYER4[(p.y & 3) * 4 + (p.x & 3)]) + 0.5) / 16.0; }
`,Go=`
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
`,Uo=`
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
`,ea=`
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
`,Yo=`
vec2 homeView(vec2 lp, vec2 par, vec2 range, out vec2 homeCam) {
  homeCam = clamp((lp - VIEW_HALF) / max(par, vec2(1.0e-3)), vec2(0.0), range);
  return lp - homeCam * par;
}
`});var os,rc,jo,Wo,Ko,oc,is,ss,ic,sc,lc,cc=Ve(()=>{E0();os=0,rc=1,jo=2,Wo=3,Ko=4,oc=5,is=6,ss=7,ic=`
#define T_RECT 0
#define T_RECT_ROT 1
#define T_LINE 2
#define T_CAPSULE 3
#define T_CIRCLE 4
#define T_ELLIPSE 5
#define T_QUAD 6
#define T_TRI 7
`,sc=`#version 300 es
precision highp float;
precision highp int;
${ic}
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
`,lc=`${Ln}
${ic}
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
${Uo}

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
`});function Gn(t){let e={...t},n=0;t.z!==void 0&&(n|=rr,e._zb=ln(t.z)),t.occ!==void 0&&(n|=Pr,e._occ=ir(t.occ)),t.emis!==void 0&&(n|=Br,e._emis=ir(t.emis)),t.shade!==void 0&&(n|=Gr,e._shade=t.shade==="round"?1:t.shade==="bevel"?2:0),t.outline!==void 0&&(n|=Ur,e._outline=t.outline===null||t.outline===!1||t.outline<0?-1:t.outline|0);let a=o1(t);return a!==-2&&(n|=Yr,e._egi=a),t.mat!==void 0&&(n|=jr,e._mat=za(t.mat)),e._m=n,Object.freeze(e)}var t1,Ho,Or,er,Nr,e1,ls,xa,or,r0,ir,n1,a1,nr,Cr,m0,Dr,Xo,na,p0,aa,Vo,ra,ar,ya,fc,r1,o1,rr,Pr,Br,Gr,Ur,Yr,jr,cs,Oa,$o,Xn=Ve(()=>{Q0();Kn();rn();cc();t1=ln(_n.ACTOR),Ho=12,Or=Ho*4,er=64<<16,Nr=8388608,e1=16<<24,ls=32<<24,xa=.75,or=6,r0=(t,e)=>t>>16&255|t&65280|(t&255)<<16|e<<24,ir=t=>t===!0?255:t<0?0:t>255?255:t|0,n1=t=>{let e=t.z;return e!==void 0?ln(e):-1},a1=t=>{let e=t.emis;return e!==void 0?ir(e):-1},nr=new Float64Array(2),Cr=0,m0=1,Dr=2,Xo=3,na=4,p0=5,aa=6,Vo=7,ra=8,ar=9,ya=10,fc=14,r1=t=>1+Math.round((t<0?0:t>255?255:t)*fc/255),o1=t=>t.emisGI!==void 0?t.emisGI===null||t.emisGI===!1||t.emisGI<0?-1:t.emisGI>255?255:t.emisGI|0:t.noGI!==void 0?t.noGI?0:-1:-2,rr=1,Pr=2,Br=4,Gr=8,Ur=16,Yr=32,jr=64;cs=class{constructor(e){this._m=0,this._zb=0,this._occ=0,this._emis=0,this._shade=0,this._outline=-1,this._egi=-1,this._mat=0,this._v=new Float64Array(3),this._sh="flat",this._ol=null,this._eg=null,e&&(e.z!==void 0&&(this.z=e.z),e.occ!==void 0&&(this.occ=e.occ),e.emis!==void 0&&(this.emis=e.emis),e.shade!==void 0&&(this.shade=e.shade),e.outline!==void 0&&(this.outline=e.outline),e.mat!==void 0&&(this.mat=e.mat),e.emisGI!==void 0?this.emisGI=e.emisGI:e.noGI!==void 0&&(this.noGI=e.noGI))}get z(){return this._m&rr?this._v[0]:void 0}set z(e){if(e===void 0){this._m&=~rr;return}this._m|=rr,this._v[0]=e,this._zb=ln(e)}get zb(){return this._zb}set zb(e){this._m|=rr,this._zb=e|0,this._v[0]=(e|0)/255}get mat(){return this._m&jr?this._mat:void 0}set mat(e){if(e===void 0){this._m&=~jr;return}this._m|=jr,this._mat=za(e)}get occ(){return this._m&Pr?this._v[1]:void 0}set occ(e){if(e===void 0){this._m&=~Pr;return}this._m|=Pr,this._v[1]=e===!0?255:+e,this._occ=ir(e)}get emis(){return this._m&Br?this._v[2]:void 0}set emis(e){if(e===void 0){this._m&=~Br;return}this._m|=Br,this._v[2]=e===!0?255:+e,this._emis=ir(e)}get shade(){return this._m&Gr?this._sh:void 0}set shade(e){if(e===void 0){this._m&=~Gr;return}this._m|=Gr,this._sh=e,this._shade=e==="round"?1:e==="bevel"?2:0}get outline(){return this._m&Ur?this._ol:void 0}set outline(e){if(e===void 0){this._m&=~Ur;return}this._m|=Ur,this._ol=e,this._outline=e===null||e===!1||e<0?-1:e|0}get emisGI(){return this._m&Yr?this._eg:void 0}set emisGI(e){if(e===void 0){this._m&=~Yr;return}this._m|=Yr,this._eg=e,this._egi=e===null||e===!1||e<0?-1:e>255?255:e|0}get noGI(){}set noGI(e){e!==void 0&&(this.emisGI=e?0:null)}},Oa=t=>new cs(t),$o=class{constructor(e=4096){this._cap=e,this._defZB=t1,this._buf=new ArrayBuffer(e*Or),this._f=new Float32Array(this._buf),this._u=new Uint32Array(this._buf),this.count=0,this.lastCount=0,this._scratch=new Float32Array(256),this._sx=new Float32Array(128),this._sy=new Float32Array(128),this._sw=new Float64Array(128),this._lb=new Float64Array(or*64),this.hasEmissive=!1,this._uploaded=0,this._s=new Int32Array(12),this._s[na]=-1,this._s[ra]=-1,this.resetStyle(),this._gl=null,this._prog=null,this._vao=null,this._vbo=null}get defaultZ(){return this._defZB/255}set defaultZ(e){this._defZB=ln(e)}resetStyle(){return this._s[Cr]=this._defZB,this._s[Vo]=0,this._s[Dr]=0,this._s[Xo]=0,this._s[na]=-1,this._s[ra]=-1,this._s[ar]=0,this._restyle(),this}style(e){let n=e._m;if(n!==void 0){let f=e;return n&rr&&(this._s[Cr]=f._zb),n&Pr&&(this._s[Vo]=f._occ),n&Br&&(this._s[Dr]=f._emis),n&Gr&&(this._s[Xo]=f._shade),n&Ur&&(this._s[na]=f._outline),n&Yr&&(this._s[ra]=f._egi),n&jr&&(this._s[ar]=f._mat),this._restyle(),this}let a=e,r=this._s,o=a.occ,s=a.shade,i=a.outline,l=a.emisGI;if("z"in a){let f=n1(a);f>=0&&(r[Cr]=f)}if(o!==void 0&&(r[Vo]=ir(o)),"emis"in a){let f=a1(a);f>=0&&(r[Dr]=f)}if(s!==void 0&&(r[Xo]=s==="round"?1:s==="bevel"?2:0),i!==void 0&&(r[na]=i===null||i===!1||i<0?-1:i),l!==void 0)r[ra]=l===null||l===!1||l<0?-1:l>255?255:l|0;else{let f=a.noGI;f!==void 0&&(r[ra]=f?0:-1)}let c=a.mat;return c!==void 0&&(r[ar]=za(c)),this._restyle(),this}styleZ(e,n){return this.style(e),this._s[Cr]=n|0,this._restyle(),this}_restyle(){this._s[m0]=this._s[ra]>=0?r1(this._s[ra]):this._s[Vo],this._s[p0]=(this._s[Cr]|this._s[Dr]<<8|this._s[Xo]<<20|(this._s[na]>=0?er:0))>>>0,this._s[ya]=this._s[ar]<<24,this._s[aa]=this._s[na]>=0?r0(this._s[na],this._s[ar]>0?this._s[ar]:255):this._s[ya]}_next(){return this.count===this._cap&&this._grow(),(this._s[ra]<0?this._s[Dr]!==0:this._s[ra]>0)&&(this.hasEmissive=!0),this.count++*Ho}_grow(){let e=this._cap*2,n=new ArrayBuffer(e*Or);new Uint32Array(n).set(this._u),this._buf=n,this._f=new Float32Array(n),this._u=new Uint32Array(n),this._cap=e}hash(){let e=this._u,n=this.count*Ho,a=2166136261^this.count,r=0;for(let o=0;o<n;o++){let s=e[o];a=Math.imul(a^s,16777619),r=r+Math.imul(s^o,2654435761)|0}return(a^r>>>7^Math.imul(r,2246822507))&1073741823}clear(){return this.count=0,this.hasEmissive=!1,this}rect(e,n,a,r,o,s=0){if(a<0&&(e+=a,a=-a),r<0&&(n+=r,r=-r),a===0||r===0)return this;let i=this._next(),l=this._f,c=this._u;return s===0?(l[i]=e,l[i+1]=n,l[i+2]=e+a,l[i+3]=n+r,l[i+4]=0,l[i+5]=0,l[i+6]=0,l[i+7]=0,c[i+9]=(this._s[p0]|os<<16)>>>0):(l[i]=e+a*.5,l[i+1]=n+r*.5,l[i+2]=a*.5,l[i+3]=r*.5,l[i+4]=Math.cos(s),l[i+5]=Math.sin(s),l[i+6]=0,l[i+7]=0,c[i+9]=(this._s[p0]|rc<<16)>>>0),c[i+8]=r0(o,this._s[m0]),c[i+10]=this._s[aa],l[i+11]=(a<r?a:r)*.5,this}pixel(e,n,a){let r=this._next(),o=this._f,s=this._u;return e=Math.floor(e),n=Math.floor(n),o[r]=e,o[r+1]=n,o[r+2]=e+1,o[r+3]=n+1,o[r+4]=0,o[r+5]=0,o[r+6]=0,o[r+7]=0,s[r+8]=r0(a,this._s[m0]),s[r+9]=(this._s[p0]&~er|os<<16)>>>0,s[r+10]=this._s[ya],o[r+11]=.5,this}line(e,n,a,r,o,s){if(!(o>=0&&o<=4096))throw new RangeError(`r.batch.line(x0, y0, x1, y1, width, color): width ${o} is not a px width (PixelBuf.line takes color, width; r.batch.line takes width, color)`);return o>=1.5?this.capsule(e,n,a,r,o*.5,o*.5,s):(this._thin(e,n,a,r,r0(s,this._s[m0]),this._s[p0]),this)}_thin(e,n,a,r,o,s){let i=a-e,l=r-n,c=0;if(Math.abs(i)>=Math.abs(l)?i<0:l<0){let p=e;e=a,a=p,p=n,n=r,r=p,c=ls}let f=this._next(),u=this._f,d=this._u;u[f]=e,u[f+1]=n,u[f+2]=a,u[f+3]=r,u[f+4]=0,u[f+5]=0,u[f+6]=0,u[f+7]=0,d[f+8]=o,d[f+9]=(s&~(er|Nr)|jo<<16|c)>>>0,d[f+10]=this._s[ya],u[f+11]=.5}capsule(e,n,a,r,o,s,i){return this._capsule(e,n,a,r,o,s,r0(i,this._s[m0]),this._s[p0],this._s[aa],0,!0),this}_capsule(e,n,a,r,o,s,i,l,c,f,u){o<0&&(o=0),s<0&&(s=0);let d=o>s?o:s;if(d<xa){u&&this._thin(e,n,a,r,i,(l|f)>>>0);return}let p=a-e,x=r-n,I=o-s;if(p*p+x*x<=I*I+1e-6){o>=s?this._circle(e,n,o,i,l,c):this._circle(a,r,s,i,l,c);return}let b=this._next(),w=this._f,S=this._u;w[b]=e,w[b+1]=n,w[b+2]=a,w[b+3]=r,w[b+4]=o,w[b+5]=s,w[b+6]=0,w[b+7]=0,S[b+8]=i,S[b+9]=(l|Wo<<16|f|(u&&(o<xa||s<xa)?Nr:0))>>>0,S[b+10]=c,w[b+11]=d}circle(e,n,a,r){return a<xa?this.pixel(e,n,r):(this._circle(e,n,a,r0(r,this._s[m0]),this._s[p0],this._s[aa]),this)}_circle(e,n,a,r,o,s){let i=this._next(),l=this._f,c=this._u;l[i]=e,l[i+1]=n,l[i+2]=a,l[i+3]=0,l[i+4]=0,l[i+5]=0,l[i+6]=0,l[i+7]=0,c[i+8]=r,c[i+9]=(o|Ko<<16)>>>0,c[i+10]=s,l[i+11]=a}ellipse(e,n,a,r,o,s){a<.5&&(a=.5),r<.5&&(r=.5);let i=this._next(),l=this._f,c=this._u;return l[i]=e,l[i+1]=n,l[i+2]=a,l[i+3]=r,l[i+4]=o?Math.cos(o):1,l[i+5]=o?Math.sin(o):0,l[i+6]=0,l[i+7]=0,c[i+8]=r0(s,this._s[m0]),c[i+9]=(this._s[p0]|oc<<16)>>>0,c[i+10]=this._s[aa],l[i+11]=a<r?a:r,this}tri(e,n,a,r,o,s,i){let l=(a-e)*(s-n)-(o-e)*(r-n);if(l===0)return this;let c=a-e,f=r-n,u=o-a,d=s-r,p=e-o,x=n-s,I=Math.sqrt(c*c+f*f)+Math.sqrt(u*u+d*d)+Math.sqrt(p*p+x*x),b=r0(i,this._s[m0]);return nr[1]=Math.abs(l)/I,l>0?this._poly3(e,n,a,r,o,s,b,7):this._poly3(e,n,o,s,a,r,b,7),this}quad(e,n,a,r,o,s,i,l,c){let f=e*r-a*n+(a*s-o*r)+(o*l-i*s)+(i*n-e*l);if(f===0)return this;let u=a-e,d=r-n,p=o-a,x=s-r,I=i-o,b=l-s,w=e-i,S=n-l,m=Math.sqrt(u*u+d*d)+Math.sqrt(p*p+x*x)+Math.sqrt(I*I+b*b)+Math.sqrt(w*w+S*S),h=r0(c,this._s[m0]);return nr[1]=Math.abs(f)/m,f>0?this._poly4(e,n,a,r,o,s,i,l,h,15):this._poly4(e,n,i,l,o,s,a,r,h,15),this}_poly3(e,n,a,r,o,s,i,l){let c=this._next(),f=this._f,u=this._u;f[c]=e,f[c+1]=n,f[c+2]=a,f[c+3]=r,f[c+4]=o,f[c+5]=s,f[c+6]=o,f[c+7]=s,u[c+8]=i,u[c+9]=(this._s[p0]|ss<<16|l<<24)>>>0,u[c+10]=this._s[aa],f[c+11]=nr[1]}_poly4(e,n,a,r,o,s,i,l,c,f){let u=this._next(),d=this._f,p=this._u;d[u]=e,d[u+1]=n,d[u+2]=a,d[u+3]=r,d[u+4]=o,d[u+5]=s,d[u+6]=i,d[u+7]=l,p[u+8]=c,p[u+9]=(this._s[p0]|is<<16|f<<24)>>>0,p[u+10]=this._s[aa],d[u+11]=nr[1]}_load(e){let n=e.length;if(n===0)return 0;if(ArrayBuffer.isView(e))return this._scratch.length<n&&(this._scratch=new Float32Array(n*2)),this._scratch.set(e),n>>1;let a=e[0];if(typeof a=="number")return this._scratch.length<n&&(this._scratch=new Float32Array(n*2)),this._scratch.set(e),n>>1;let r=n;this._scratch.length<r*2&&(this._scratch=new Float32Array(r*4));let o=this._scratch;if(a.length!==void 0)for(let s=0;s<r;s++){let i=e[s];o[s*2]=i[0],o[s*2+1]=i[1]}else for(let s=0;s<r;s++){let i=e[s];o[s*2]=i.x,o[s*2+1]=i.y}return r}poly(e,n){let a=this._load(e);if(a<3)return this;let r=this._scratch,o=0,s=0;for(let d=0,p=a-1;d<a;p=d++){o+=r[p*2]*r[d*2+1]-r[d*2]*r[p*2+1];let x=r[d*2]-r[p*2],I=r[d*2+1]-r[p*2+1];s+=Math.sqrt(x*x+I*I)}if(o===0)return this;let i=r0(n,this._s[m0]),l=Math.abs(o)/s;if(o<0)for(let d=0,p=a-1;d<p;d++,p--){let x=r[d*2];r[d*2]=r[p*2],r[p*2]=x,x=r[d*2+1],r[d*2+1]=r[p*2+1],r[p*2+1]=x}let c=this._s[p0],f=this._s[aa],u=1;for(;u+2<a;){let d=6|(u===1?1:0)|(u+2===a-1?8:0),p=u*2,x=this._next(),I=this._f,b=this._u;I[x]=r[0],I[x+1]=r[1],I[x+2]=r[p],I[x+3]=r[p+1],I[x+4]=r[p+2],I[x+5]=r[p+3],I[x+6]=r[p+4],I[x+7]=r[p+5],b[x+8]=i,b[x+9]=(c|is<<16|d<<24)>>>0,b[x+10]=f,I[x+11]=l,u+=2}if(u+1<a){let d=u*2,p=this._next(),x=this._f,I=this._u;x[p]=r[0],x[p+1]=r[1],x[p+2]=r[d],x[p+3]=r[d+1],x[p+4]=r[d+2],x[p+5]=r[d+3],x[p+6]=r[d+2],x[p+7]=r[d+3],I[p+8]=i,I[p+9]=(c|ss<<16|(6|(u===1?1:0))<<24)>>>0,I[p+10]=f,x[p+11]=l}return this}strip(e,n,a){let r=this._load(e);if(r<2)return this;this._sx.length<r&&(this._sx=new Float32Array(r*2),this._sy=new Float32Array(r*2));let o=this._scratch,s=this._sx,i=this._sy;for(let f=0;f<r;f++)s[f]=o[f*2],i[f]=o[f*2+1];if(typeof n=="number")return this.polyline(s,i,r,n,a);let l=typeof n=="function"?r:n.length;this._sw.length<(l>r?l:r)&&(this._sw=new Float64Array((l>r?l:r)*2));let c=this._sw;if(typeof n=="function"){let f=1/(r-1);c[0]=n(0);for(let u=1;u<r;u++)c[u]=n(u*f)}else c.set(n);return this.polyline(s,i,r,c,a)}polyline(e,n,a,r,o,s=0){if(a<2)return this;if(!ArrayBuffer.isView(e)||!ArrayBuffer.isView(n)){let u=e.length>n.length?e.length:n.length;this._sx.length<u&&(this._sx=new Float32Array(u*2),this._sy=new Float32Array(u*2)),this._sx.set(e),this._sy.set(n),e=this._sx,n=this._sy}if(typeof r!="number"&&!ArrayBuffer.isView(r)){let u=r.length;this._sw.length<u&&(this._sw=new Float64Array(u*2)),this._sw.set(r),r=this._sw}let i=r0(o,this._s[m0]),l=(this._s[p0]&~er)>>>0,c=a>2?e1:0,f=typeof r=="number"?null:r;return nr[0]=typeof r=="number"?r:0,this._s[na]>=0?(this._chainXY(e,n,a,s,f,r0(this._s[na],this._s[m0]),(l&-65281)>>>0,c,0,!0),this._chainXY(e,n,a,s,f,i,l,c,1,!1)):this._chainXY(e,n,a,s,f,i,l,c,0,!0),this}_chainXY(e,n,a,r,o,s,i,l,c,f){let u=((i|l)&~(er|Nr))>>>0,d=nr[0]*.5-c,p=Math.max(0,o!==null?o[r]*.5-c:d);for(let x=0;x+1<a;x++){let I=r+x,b=Math.max(0,o!==null?o[I+1]*.5-c:d),w=e[I],S=n[I],m=e[I+1],h=n[I+1],M=p>b?p:b,y=m-w,L=h-S,D=p-b;if(M<xa){if(f){let R=0;if(Math.abs(y)>=Math.abs(L)?y<0:L<0){let B=w;w=m,m=B,B=S,S=h,h=B,R=ls}let W=this._next(),X=this._f,K=this._u;X[W]=w,X[W+1]=S,X[W+2]=m,X[W+3]=h,X[W+4]=0,X[W+5]=0,X[W+6]=0,X[W+7]=0,K[W+8]=s,K[W+9]=(u|jo<<16|R)>>>0,K[W+10]=this._s[ya],X[W+11]=.5}}else if(y*y+L*L<=D*D+1e-6){let R=this._next(),W=this._f,X=this._u;W[R]=p>=b?w:m,W[R+1]=p>=b?S:h,W[R+2]=M,W[R+3]=0,W[R+4]=0,W[R+5]=0,W[R+6]=0,W[R+7]=0,X[R+8]=s,X[R+9]=(i|Ko<<16)>>>0,X[R+10]=this._s[ya],W[R+11]=M}else{let R=this._next(),W=this._f,X=this._u;W[R]=w,W[R+1]=S,W[R+2]=m,W[R+3]=h,W[R+4]=p,W[R+5]=b,W[R+6]=0,W[R+7]=0,X[R+8]=s,X[R+9]=(i|Wo<<16|l|(f&&(p<xa||b<xa)?Nr:0))>>>0,X[R+10]=this._s[ya],W[R+11]=M}p=b}}lines(e,n,a=-1,r=0){if(!ArrayBuffer.isView(e)){let u=e.length;this._lb.length<u&&(this._lb=new Float64Array(u*2)),this._lb.set(e),e=this._lb}let o=this._s[m0],s=this._s[p0],i=this._s[aa],l=(s&~(er|Nr))>>>0,c=a>=0,f=c?r0(a|0,o):0;for(let u=0;u<n;u++){let d=(r+u)*or,p=e[d],x=e[d+1],I=e[d+2],b=e[d+3],w=e[d+4]*.5,S=c?f:r0(e[d+5]|0,o),m=I-p,h=b-x;if(w<xa){let M=0;if(Math.abs(m)>=Math.abs(h)?m<0:h<0){let R=p;p=I,I=R,R=x,x=b,b=R,M=ls}let y=this._next(),L=this._f,D=this._u;L[y]=p,L[y+1]=x,L[y+2]=I,L[y+3]=b,L[y+4]=0,L[y+5]=0,L[y+6]=0,L[y+7]=0,D[y+8]=S,D[y+9]=(l|jo<<16|M)>>>0,D[y+10]=this._s[ya],L[y+11]=.5}else if(m*m+h*h<=1e-6){let M=this._next(),y=this._f,L=this._u;y[M]=p,y[M+1]=x,y[M+2]=w,y[M+3]=0,y[M+4]=0,y[M+5]=0,y[M+6]=0,y[M+7]=0,L[M+8]=S,L[M+9]=(s|Ko<<16)>>>0,L[M+10]=i,y[M+11]=w}else{let M=this._next(),y=this._f,L=this._u;y[M]=p,y[M+1]=x,y[M+2]=I,y[M+3]=b,y[M+4]=w,y[M+5]=w,y[M+6]=0,y[M+7]=0,L[M+8]=S,L[M+9]=(s|Wo<<16)>>>0,L[M+10]=i,y[M+11]=w}}return this}init(e){this._gl=e,this._prog=Ee(e,sc,lc,"batch"),this._vao=e.createVertexArray(),this._vbo=e.createBuffer(),e.bindVertexArray(this._vao),e.bindBuffer(e.ARRAY_BUFFER,this._vbo);let n=(a,r,o,s,i,l=!1)=>{e.enableVertexAttribArray(a),l?e.vertexAttribIPointer(a,r,o,Or,i):e.vertexAttribPointer(a,r,o,s,Or,i),e.vertexAttribDivisor(a,1)};n(0,4,e.FLOAT,!1,0),n(1,4,e.FLOAT,!1,16),n(2,4,e.UNSIGNED_BYTE,!0,32),n(3,4,e.UNSIGNED_BYTE,!1,36,!0),n(4,4,e.UNSIGNED_BYTE,!0,40),n(5,1,e.FLOAT,!1,44),e.bindVertexArray(null),e.bindBuffer(e.ARRAY_BUFFER,null)}flush(e,n,a,r){let o=this._gl,s=this.count;return this.lastCount=s,!o||!this._prog||s===0?0:(o.bindVertexArray(this._vao),o.bindBuffer(o.ARRAY_BUFFER,this._vbo),o.bufferData(o.ARRAY_BUFFER,this._cap*Or,o.STREAM_DRAW),o.bufferSubData(o.ARRAY_BUFFER,0,this._u,0,s*Ho),o.useProgram(this._prog.program),o.uniform2f(this._prog.loc.u_origin,e,n),o.uniform2f(this._prog.loc.u_bufSize,a,r),o.drawArraysInstanced(o.TRIANGLE_STRIP,0,4,s),o.bindVertexArray(null),this._uploaded=s,s)}redraw(e,n,a,r){let o=this._gl,s=this._uploaded<this.count?this._uploaded:this.count;return!o||!this._prog||s===0?0:(o.bindVertexArray(this._vao),o.useProgram(this._prog.program),o.uniform2f(this._prog.loc.u_origin,e,n),o.uniform2f(this._prog.loc.u_bufSize,a,r),o.drawArraysInstanced(o.TRIANGLE_STRIP,0,4,s),o.bindVertexArray(null),s)}dispose(){let e=this._gl;e&&(this._prog&&e.deleteProgram(this._prog.program),this._vao&&e.deleteVertexArray(this._vao),this._vbo&&e.deleteBuffer(this._vbo),this._prog=null,this._vao=null,this._vbo=null,this._gl=null)}}});function hc(t,e){fs.set(t,e),Wr.delete(t),sr.delete(t)}function i1(t){return[oa(t>>16&255),oa(t>>8&255),oa(t&255)]}function dc(t,e,n){let a=Math.cbrt(.4122214708*t+.5363325363*e+.0514459929*n),r=Math.cbrt(.2119034982*t+.6806995451*e+.1073969566*n),o=Math.cbrt(.0883024619*t+.2817188376*e+.6299787005*n);ia[0]=.2104542553*a+.793617785*r-.0040720468*o,ia[1]=1.9779984951*a-2.428592205*r+.4505937099*o,ia[2]=.0259040371*a+.7827717662*r-.808675766*o}function mc(t,e={}){let n=typeof performance<"u"?()=>performance.now():()=>0,a=e.size??64,r=e.maxDitherDist??.25,o=e.deadZone??.08,s=e.chromaWeight??4,i=Math.min(256,t.length);if(i<1)throw new Error("[palette] empty palette");let l=n(),c=new Uint8Array(256*4),f=new Float64Array(i*3);for(let B=0;B<i;B++){let H=t[B],et=H>>16&255,$=H>>8&255,nt=H&255;c[B*4]=et,c[B*4+1]=$,c[B*4+2]=nt,c[B*4+3]=255,dc(oa(et),oa($),oa(nt)),f[B*3]=ia[0],f[B*3+1]=ia[1],f[B*3+2]=ia[2]}let u=Array.from({length:i},(B,H)=>H).sort((B,H)=>f[B*3]-f[H*3]),d=new Float64Array(i),p=new Float64Array(i),x=new Float64Array(i),I=new Int32Array(i);for(let B=0;B<i;B++){let H=u[B];d[B]=f[H*3],p[B]=f[H*3+1],x[B]=f[H*3+2],I[B]=H}let b=new Int32Array(i+1),w=[],S=[];for(let B=0;B<i;B++){b[B]=w.length;for(let H=0;H<i;H++){if(H===B)continue;let et=f[B*3]-f[H*3],$=(f[B*3+1]-f[H*3+1])*s,nt=(f[B*3+2]-f[H*3+2])*s,U=et*et+$*$+nt*nt;if(U>1e-10&&U<=r*r){let _=f[H*3]-f[B*3],v=f[H*3+1]-f[B*3+1],k=f[H*3+2]-f[B*3+2];w.push(H),S.push(_,v,k,_*_+v*v+k*k)}}}b[i]=w.length;let m=Int32Array.from(w),h=Float64Array.from(S),M=new Float64Array(a);for(let B=0;B<a;B++){let H=(B+.5)/a;M[B]=H<=.04045?H/12.92:Math.pow((H+.055)/1.055,2.4)}let y=new Uint8Array(a*a*a*4),L={size:a,data:y,palette:c,count:i,buildMs:0},D=0,R=!1,W=n()-l;function X(B){let H=B*a*a*4,et=M[B];for(let $=0;$<a;$++){let nt=M[$],U=-1;for(let _=0;_<a;_++,H+=4){let v=M[_],k=Math.cbrt(.4122214708*v+.5363325363*nt+.0514459929*et),F=Math.cbrt(.2119034982*v+.6806995451*nt+.1073969566*et),Z=Math.cbrt(.0883024619*v+.2817188376*nt+.6299787005*et),N=.2104542553*k+.793617785*F-.0040720468*Z,P=1.9779984951*k-2.428592205*F+.4505937099*Z,J=.0259040371*k+.7827717662*F-.808675766*Z,A=0,q=i;for(;A<q;){let wt=A+q>>1;d[wt]<N?A=wt+1:q=wt}let z=A,C=A-1,at=0,xt=1/0;if(U>=0){let wt=f[U*3]-N,Ot=P-f[U*3+1],Gt=J-f[U*3+2];xt=(wt*wt+Ot*Ot+Gt*Gt)*(1+1e-12)+1e-300}for(;;){let wt=!1;if(z<i){let Ot=d[z]-N;if(Ot*Ot<xt){let Gt=P-p[z],oe=J-x[z],Y=Ot*Ot+Gt*Gt+oe*oe;Y<xt&&(xt=Y,at=I[z]),z++,wt=!0}else z=i}if(C>=0){let Ot=d[C]-N;if(Ot*Ot<xt){let Gt=P-p[C],oe=J-x[C],Y=Ot*Ot+Gt*Gt+oe*oe;Y<xt&&(xt=Y,at=I[C]),C--,wt=!0}else C=-1}if(!wt)break}U=at;let _t=at,qt=0,It=xt,Mt=f[at*3],it=f[at*3+1],St=f[at*3+2],rt=N-Mt,Tt=P-it,vt=J-St;for(let wt=b[at],Ot=b[at+1];wt<Ot;wt++){let Gt=wt*4,oe=h[Gt],Y=h[Gt+1],ut=h[Gt+2],Et=rt*oe+Tt*Y+vt*ut;if(Et<=0)continue;let pt=Et/h[Gt+3];pt>.5&&(pt=.5);let ft=Mt+oe*pt-N,gt=it+Y*pt-P,bt=St+ut*pt-J,zt=ft*ft+gt*gt+bt*bt;zt<It-1e-9&&(It=zt,_t=m[wt],qt=pt)}qt<o&&(qt=0),y[H]=at,y[H+1]=_t,y[H+2]=Math.round(qt*510),y[H+3]=255}}}function K(){let B=H=>Math.min(a-1,H*a/255|0);for(let H=0;H<i;H++){let et=B(c[H*4]),$=B(c[H*4+1]),nt=B(c[H*4+2]);for(let _=-1;_<=1;_++)for(let v=-1;v<=1;v++)for(let k=-1;k<=1;k++){let F=et+k,Z=$+v,N=nt+_;if(F<0||Z<0||N<0||F>=a||Z>=a||N>=a)continue;let P=(F+a*(Z+a*N))*4;y[P]===H&&(y[P+2]=0)}let U=(et+a*($+a*nt))*4;y[U]=H,y[U+1]=H,y[U+2]=0}}return{lut:L,get done(){return R},get progress(){return R?1:D/(a+1)},step(B=1/0){if(R)return!0;let H=n();do X(D++);while(D<a&&n()-H<B);return D>=a&&(K(),R=!0),W+=n()-H,L.buildMs=W,R}}}function uc(t,e={}){let n=mc(t,e);return n.step(1/0),n.lut}function pc(t,e={}){let n=typeof t=="string"?Wr.get(t):Jo.get(t);if(n)return Promise.resolve(n);let a=sr.get(t);if(a)return a.promise;let r=typeof t=="string"?fs.get(t):t;if(!r)return Promise.resolve(null);let o=mc(r),s=e.sliceMs??4,i=(async()=>{for(;!o.done;){if(await s1(),sr.get(t)!==l)return typeof t=="string"?us(t):o.lut;o.step(s)}return xc(t,o.lut),o.lut})(),l={builder:o,promise:i};return sr.set(t,l),i}function xc(t,e){sr.delete(t),typeof t=="string"?Wr.set(t,e):Jo.set(t,e)}function us(t){let e=sr.get(t);if(e)return e.builder.step(1/0),xc(t,e.builder.lut),e.builder.lut;if(typeof t=="string"){let a=Wr.get(t);if(!a){let r=fs.get(t);if(!r)return null;a=uc(r),Wr.set(t,a)}return a}let n=Jo.get(t);return n||(n=uc(t),Jo.set(t,n)),n}function Kr(t){return dc(oa(t>>16&255),oa(t>>8&255),oa(t&255)),[ia[0],ia[1],ia[2]]}function Zo(t,e,n){let a=(t+.3963377774*e+.2158037573*n)**3,r=(t-.1055613458*e-.0638541728*n)**3,o=(t-.0894841775*e-1.291485548*n)**3,s=i=>{let l=i<=.0031308?i*12.92:1.055*Math.pow(Math.max(0,i),.4166666666666667)-.055;return Math.max(0,Math.min(255,Math.round(l*255)))};return s(4.0767416621*a-3.3077115913*r+.2309699292*o)<<16|s(-1.2684380046*a+2.6097574011*r-.3413193965*o)<<8|s(-.0041960863*a-.7034186147*r+1.707614701*o)}function En(t,e,n={}){if(!t||!t.length)throw new Error("rampFrom: at least one anchor");let a=Math.max(1,e|0),r=t.map(Kr);if(r.length===1){let[i,l,c]=r[0],f=n.spread??.3,u=Math.max(.04,i-f),d=Math.min(.98,i+f),p=[];for(let x=0;x<a;x++){let I=a===1?.5:x/(a-1),b=u+(d-u)*I,w=1-Math.min(1,Math.abs(b-i)/Math.max(.001,f))*.6;p.push(Zo(b,l*w,c*w))}return p}let o=[],s=r.length-1;for(let i=0;i<a;i++){let l=a===1?0:i/(a-1)*s,c=Math.min(s-1,Math.floor(l)),f=l-c,u=r[c],d=r[c+1];o.push(Zo(u[0]+(d[0]-u[0])*f,u[1]+(d[1]-u[1])*f,u[2]+(d[2]-u[2])*f))}return o}function l1(t=16,e=.15,n=.96){let a=[];for(let r=0;r<t;r++)a.push(Zo(e+(n-e)*(t===1?0:r/(t-1)),0,0));return a}function yc(t){let e=c1(t);if(e.count>256)throw new Error(e.message);return e.colors}function c1(t,e={}){let n=[],a=new Set,r=[],o=b=>(b=b&16777215,a.has(b)?0:(a.add(b),n.push(b),1)),s=t&&t.names||[];(t&&t.ramps||[]).forEach((b,w)=>{let S=Array.isArray(b)?b:En(b.anchors,b.steps,{spread:b.spread}),m=0;for(let h of S)m+=o(h);r.push({name:s[w]??`ramp ${w}`,size:S.length,adds:m})});let i=0;for(let b of t&&t.colors||[])i+=o(b);if(i&&r.push({name:"colors",size:(t&&t.colors||[]).length,adds:i}),t&&t.grey){i=0;for(let b of l1(t.grey))i+=o(b);r.push({name:"grey",size:t.grey,adds:i})}let l=e.twin??.012,c=n.map(Kr),f=0;for(let b=0;b<c.length;b++)for(let w=0;w<b;w++)if(Math.hypot(c[b][0]-c[w][0],c[b][1]-c[w][1],c[b][2]-c[w][2])<l){f++;break}let u=n.length,d=e.near??224,p=u<=256,x=[...r].sort((b,w)=>w.adds-b.adds).slice(0,5).map(b=>`${b.name} +${b.adds}`).join(", "),I=`palette: ${u} colours of 256 (${256-u} left)`;return u>d&&(I=(p?`palette: ${u} colours (near the cap: at most 256, ${256-u} left).`:`buildPalette: ${u} colours (at most 256: ${u-256} over).`)+` Biggest additions: ${x}. ${f} colours are near-twins of another (Oklab < ${l}). What to cut: fewer steps in mix / lit ramps (4\u20135 instead of 6\u20139); slice each ramp to the steps a plane really paints (body \xB1 2) before mixRamps / litRamp; mix ramps only for materials a light covers in BIG areas (props snap fine to their own ramps); one ramp per far plane, not per object; drop \`grey\` when the materials already hold neutrals.`),{count:u,left:256-u,colors:n,ramps:r,twins:f,ok:p,message:I}}function hs(t,e={}){let n=e.exposure??1,a=e.tint??[1,1,1],r=e.shoulder??.6,o=e.contrast??1,s=e.saturation??1,i=[0,0,0];for(let f=0;f<3;f++){let u=Math.max(0,t[f]*n*a[f]);r<.999&&u>r&&(u=r+(1-r)*(1-Math.exp(-(u-r)/(1-r)))),u=Math.min(1,u),i[f]=u<=.0031308?u*12.92:1.055*Math.pow(u,1/2.4)-.055,i[f]=(i[f]-.5)*o+.5}let l=.2126*i[0]+.7152*i[1]+.0722*i[2],c=0;for(let f=0;f<3;f++)c=c<<8|Math.max(0,Math.min(255,Math.round((l+(i[f]-l)*s)*255)));return c}function f1(t,e,n={}){let a=n.fill??[.1,.1,.1],r=Math.max(2,n.steps??6),o=Math.max(2,n.levels??12),s=n.litClamp??.7,i=t.length,l=Math.round((n.from??.15)*(i-1)),c=Math.round((n.to??.85)*(i-1)),f=[];for(let x=Math.min(l,c);x<=Math.max(l,c);x++){let I=i1(t[x]);for(let b=0;b<o;b++){let w=b/(o-1),S=[0,0,0];for(let M=0;M<3;M++)S[M]=I[M]*(a[M]+e[M]*w);let m=Math.max(S[0],S[1],S[2]);if(m>s)for(let M=0;M<3;M++)S[M]*=s/m;if(n.fog&&n.fogAmount)for(let M=0;M<3;M++)S[M]+=(n.fog[M]-S[M])*n.fogAmount;let h=hs(S,n.grade);f.push([Kr(h)[0],h])}}f.sort((x,I)=>x[0]-I[0]);let u=f[0][0],d=f[f.length-1][0],p=[];for(let x=0;x<r;x++){let I=u+(d-u)*x/r,b=u+(d-u)*(x+1)/r,w=0,S=0,m=0,h=0;for(let[M,y]of f){if(M<I||(x<r-1?M>=b:M>d))continue;let L=Kr(y);w+=L[0],S+=L[1],m+=L[2],h++}if(h){let M=Zo(w/h,S/h,m/h);p[p.length-1]!==M&&p.push(M)}}return p}function Mc(t,e,n={}){let a=[];for(let r of t)for(let o of e)a.push(f1(r,o,n));return a}var oa,fs,Wr,Jo,ia,sr,s1,lr=Ve(()=>{oa=t=>{let e=t/255;return e<=.04045?e/12.92:Math.pow((e+.055)/1.055,2.4)},fs=new Map,Wr=new Map,Jo=new WeakMap;ia=new Float64Array(3);sr=new Map,s1=()=>new Promise(t=>{if(typeof MessageChannel<"u"){let e=new MessageChannel;e.port1.onmessage=()=>{e.port1.close(),t(void 0)},e.port2.postMessage(0)}else setTimeout(t,0)})});function wc(t){let e={on:!1,floor:0,ceil:2,win:120,downWins:2,n:0,slow:0,fast:0,slowWins:0,backoff:1,hold:0,probing:!1,skip:!0,verify:!1,changes:0,last:"",from:0,everFast:!1},n=new Float64Array(12),a=0,r=1,o=2,s=3,i=4,l=5,c=6,f=7,u=8,d=9,p=10,x=11;n[o]=1/0,n[l]=18.5,n[s]=18.5,n[c]=2e4,n[u]=2e3;function I(){e.n=0,e.slow=0,e.fast=0,n[r]=0,n[f]=0}function b(h,M){h>e.hold&&(e.hold=h);let y=M+750*h/45;y>n[d]&&(n[d]=y)}function w(h,M,y){t.apply(q0[h],M),e.hold=0,n[d]=0,b(45,y),I(),e.slowWins=0,e.everFast=!1,e.changes++,e.last=M}function S(h,M,y=!1){let L=q0.indexOf(t.tier());L<=e.floor||(e.probing&&(e.probing=!1,e.backoff=Math.min(16,e.backoff*2)),w(y?e.floor:L-1,"slow",h),e.verify=!0,e.from=L,n[x]=M)}function m(h,M){if(!e.verify||(e.verify=!1,M<=.85*n[x]))return!0;let y=q0.indexOf(t.tier());return M>250&&(M=250),M<n[o]&&(n[o]=M),n[s]=Math.max(n[l],n[o]*1.3),y<e.ceil&&w(Math.min(e.ceil,Math.max(y+1,e.from)),"same",h),!1}return{get on(){return e.on},set(h,M=0){if(!h){e.on=!1,e.probing=!1;return}let y=typeof h=="object"?h:{},L=q0.indexOf(y.floor??"low"),D=q0.indexOf(y.ceil??"high");e.floor=L<0?0:L,e.ceil=Math.max(e.floor,D<0?2:D),n[l]=typeof y.slowMs=="number"&&y.slowMs>0?y.slowMs:18.5,n[c]=typeof y.upAfterMs=="number"&&y.upAfterMs>=0?y.upAfterMs:2e4,n[u]=typeof y.windowMs=="number"&&y.windowMs>0?y.windowMs:2e3,e.win=Math.max(3,(typeof y.windowFrames=="number"?y.windowFrames:120)|0),e.downWins=Math.max(1,(typeof y.downWindows=="number"?y.downWindows:2)|0),e.on||(I(),e.slowWins=0,e.backoff=1,e.probing=!1,e.skip=!0,e.verify=!1,e.everFast=!1,n[i]=0,n[o]=1/0,n[s]=n[l],n[p]=0,e.hold=0,n[d]=0,b(30,M)),e.on=!0},get floorIndex(){return e.floor},get ceilIndex(){return e.ceil},frame(h){if(!e.on)return;let M=h-n[a];if(n[a]=h,e.skip){e.skip=!1;return}if(!(M>0)||M>2e4)return;if(e.hold>0){if(h<n[d]){e.hold--;return}e.hold=0}if(e.n++,n[f]+=M,n[r]+=M>250?250:M,M>n[s]&&e.slow++,M<(n[o]<1/0?Math.max(66,n[o]*1.3):66)&&(e.fast++,e.everFast=!0),e.fast===0&&(e.n>=3&&n[f]>=1e3||e.n>=2&&n[f]>=3e3||!e.everFast&&M>=2e3)){let W=n[f]/e.n;n[p]=W,n[i]=0,I(),e.slowWins=0,m(h,W)&&S(h,W,!0);return}if(e.n<3||e.n<e.win&&n[f]<n[u])return;let y=n[r]/e.n,L=e.slow>e.n*.1,D=n[f],R=D/e.n;if(n[p]=R,q0.indexOf(t.tier())<=e.floor&&y<n[o]&&(n[o]=y),n[s]=n[o]<1/0?Math.max(n[l],n[o]*1.3):n[l],I(),!!m(h,R)){if(!L){e.slowWins=0,n[i]+=D,e.probing&&n[i]>8e3&&(e.probing=!1,e.backoff=1);return}n[i]=0,!(++e.slowWins<e.downWins)&&(e.slowWins=0,S(h,R))}},newScene(h){if(I(),e.slowWins=0,e.verify=!1,e.hold=0,n[d]=0,b(45,h),!e.on)return;let M=q0.indexOf(t.tier());M<e.ceil&&n[i]>=n[c]*e.backoff&&(n[i]=0,e.probing=!0,w(M+1,"probe",h))},hold(h,M){e.on&&b(h,M)},hidden(){e.skip=!0},info(h){return{tier:h,floor:q0[e.floor],ceil:q0[e.ceil],slowWindows:e.slowWins,probing:e.probing,changes:e.changes,last:e.last,thresholdMs:n[s],goodMs:n[i],avgMs:n[p],windowFrames:e.n,held:e.hold}}}}var q0,ds=Ve(()=>{q0=["low","med","high"]});var gc,bc,_c,vc=Ve(()=>{E0();gc=`${Ln}
${S0}
uniform vec2 u_view;        // view size (px)
uniform vec3 u_top;
uniform vec3 u_bottom;
uniform vec3 u_glowColor;
uniform vec3 u_glow;        // centre x, y (home view px; x = far-layer px with u_glowFar), radius (px)
uniform ivec2 u_scroll;     // layer px = buffer px + u_scroll (the sky's scroll class)
uniform vec2 u_par;         // parallax of that class
uniform vec2 u_camRange;    // camera travel of the scene
uniform vec2 u_glowPar;     // parallax the glow centre scrolls with per axis (env.well; 0 = fixed in the view)
${Yo}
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
`,bc=`#version 300 es
precision highp float;
uniform vec4 u_rect;        // x0, y0, x1, y1 in buffer px
uniform vec2 u_bufSize;
void main() {
  vec2 c = vec2(float(gl_VertexID & 1), float((gl_VertexID >> 1) & 1));
  vec2 pos = mix(u_rect.xy, u_rect.zw, c);
  gl_Position = vec4(pos / u_bufSize * 2.0 - 1.0, 0.0, 1.0);
}
`,_c=`${Ln}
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
`});function Ec(t,e,n){let a=n.width,r=n.height,o=n.depth||un,s=o.bgStart,i=Math.round(o.playMin*255),l={internalFormat:t.RG8,format:t.RG,type:t.UNSIGNED_BYTE},c=pe(t,{width:a,height:r,depth:!0,attachments:[{},{},l]}),f=Ze(t,{width:1,height:1,...l,data:new Uint8Array(2)}),u=Ee(t,Ge,gc,"sky"),d=Ee(t,bc,_c,"layer");t.useProgram(d.program),t.uniform1i(d.loc.u_albedo,0),t.uniform1i(d.loc.u_aux,1),t.uniform1i(d.loc.u_mat,2),t.uniform1i(d.loc.u_hasMat,0),t.uniform2f(d.loc.u_bufSize,a,r);let p=[],x=null,I=null,b=0,w=!1,S=new Set,m={count:1,world:0,sky:-1,far:-1,farPar:new Float32Array(2),camRange:new Float32Array(2),scroll:new Int32Array(ze*2),par:new Float32Array(ze*2),z:new Float32Array(ze).fill(-10),frac:new Float64Array(ze*2),anchor:new Int32Array(ze*2),kind:new Uint8Array(ze),px:new Float64Array(ze),py:new Float64Array(ze),lx:new Float64Array(ze),ly:new Float64Array(ze)},h=!1,M=new Float32Array(3),y=new Float32Array(6),L={layers:0,chunks:0,bytes:0,fullBytes:0,reused:0,created:0,uploads:0,rectUploads:0};function D(){for(let N of p)for(let P of N.chunks)P.tex&&t.deleteTexture(P.tex),P.aux&&t.deleteTexture(P.aux),P.mat&&t.deleteTexture(P.mat);p=[]}function R(N){let P=[{kind:0,z:o.Z.SURFACE,px:1,py:1,lx:0,ly:0}],J=!1,A=null;for(let q of N){let z=q.parallax?q.parallax[0]:1,C=q.parallax?q.parallax[1]:1;z===1&&C===1||(q.z>=o.skyZ&&(J=!0),q.z>s&&(!A||q.z>A.z)&&(A=q),P.push({kind:1,z:q.z,px:z,py:C,lx:q.x||0,ly:q.y||0}))}if(!J&&!A&&P.push({kind:2,z:1,px:0,py:0,lx:0,ly:0}),P.sort((q,z)=>q.z-z.z),P.length>ze)for(h||(h=!0,console.warn(`[gbuffer] more than ${ze-2} parallax layers: the farthest share the world scroll class`));P.length>ze;){let q=P.length-1;for(;q>=0&&P[q].kind!==1;)q--;P.splice(q,1)}m.count=P.length,m.sky=-1,m.far=-1,m.z.fill(-10);for(let q=0;q<P.length;q++){let z=P[q];m.kind[q]=z.kind,m.px[q]=z.px,m.py[q]=z.py,m.lx[q]=z.lx,m.ly[q]=z.ly,m.par[q*2]=z.px,m.par[q*2+1]=z.py,z.kind===0?m.world=q:z.kind===2&&(m.sky=q),z.kind===1&&(m.z[q]=z.z,A&&z.z===A.z&&(m.far=q))}m.far>=0&&!J&&(m.sky=m.far),m.farPar[0]=m.far>=0?m.px[m.far]:1,m.farPar[1]=m.far>=0?m.py[m.far]:1,m.camRange[0]=A&&m.farPar[0]>0?Math.max(0,Math.round((A.width-(a-2*Fn))/m.farPar[0])):0,m.camRange[1]=A&&m.farPar[1]>0?Math.max(0,Math.round((A.height-(r-2*Fn))/m.farPar[1])):0}function W(N,P,J,A,q,z){for(let C=A;C<z;C++){let at=C*P;for(let xt=J;xt<q;xt++)if((N[at+xt]&255)!==0)return 1}return 0}function X(N,P,J,A,q,z){for(let C=A;C<z;C++){let at=C*P;for(let xt=J;xt<q;xt++){let _t=N[at+xt];if((_t&65280)!==0){let qt=_t&255;if(qt>=i&&qt<=d1)return!0}}}return!1}function K(N,P){return(N.byteOffset&3)===0?new Uint32Array(N.buffer,N.byteOffset,P):null}function B(N,P,J,A){let q=[],z=new Map;for(let C=0;C<J;C++){let at=new Map,xt=0;for(;xt<P;){if(!(N[C*P+xt]&1)){xt++;continue}let _t=xt;for(;_t<P&&N[C*P+_t]&1&&_t-xt<A;)_t++;let qt=xt*4096+_t,It=z.get(qt);if(It&&It[3]<A)It[3]++,at.set(qt,It);else{let Mt=[xt,C,_t-xt,1];q.push(Mt),at.set(qt,Mt)}xt=_t}z=at}return q}function H(N,P,J){let A=N.src;if(!A)return;t.pixelStorei(t.UNPACK_ROW_LENGTH,N.w),t.pixelStorei(t.UNPACK_SKIP_PIXELS,P.cx),t.pixelStorei(t.UNPACK_SKIP_ROWS,P.cy);let q=J?J.get(P.cw*8192+P.ch):null;if(q&&q.length){let C=q.pop();P.tex=C[0],P.aux=C[1],t.bindTexture(t.TEXTURE_2D,P.tex),t.texSubImage2D(t.TEXTURE_2D,0,0,0,P.cw,P.ch,t.RGBA,t.UNSIGNED_BYTE,A.albedo),t.bindTexture(t.TEXTURE_2D,P.aux),t.texSubImage2D(t.TEXTURE_2D,0,0,0,P.cw,P.ch,t.RGBA,t.UNSIGNED_BYTE,A.aux),L.reused++}else P.tex=Ze(t,{width:P.cw,height:P.ch,data:A.albedo}),P.aux=Ze(t,{width:P.cw,height:P.ch,data:A.aux}),L.created++;let z=A.mat;z&&z.length>=N.w*N.h*2&&(t.pixelStorei(t.UNPACK_ALIGNMENT,1),P.mat?(t.bindTexture(t.TEXTURE_2D,P.mat),t.texSubImage2D(t.TEXTURE_2D,0,0,0,P.cw,P.ch,t.RG,t.UNSIGNED_BYTE,z)):P.mat=Ze(t,{width:P.cw,height:P.ch,...l,data:z}),t.pixelStorei(t.UNPACK_ALIGNMENT,4),w=!0),t.pixelStorei(t.UNPACK_ROW_LENGTH,0),t.pixelStorei(t.UNPACK_SKIP_PIXELS,0),t.pixelStorei(t.UNPACK_SKIP_ROWS,0),L.uploads++}function et(N){if(!(!x||x.has(N.name)||!N.src)){for(let P of N.chunks)if(!P.tex)return;N.src=null}}function $(N,P){let J=new Map;for(let z of p)for(let C of z.chunks){if(C.mat&&(t.deleteTexture(C.mat),C.mat=null),!C.tex||!C.aux)continue;let at=C.cw*8192+C.ch,xt=J.get(at);xt||J.set(at,xt=[]),xt.push([C.tex,C.aux])}p=[],w=!1,x=P&&P.keep?new Set(P.keep):null;let A=Math.min(e.maxTextureSize,4096),q=Math.max(1,Math.floor(A/He));L.reused=0,L.created=0,L.uploads=0,L.bytes=0,L.fullBytes=0,L.chunks=0;for(let z of N||[]){let C=z&&z.width|0,at=z&&z.height|0;if(!(C>0&&at>0)||!z.albedo||!z.aux||z.albedo.length<C*at*4||z.aux.length<C*at*4){P&&P.restore&&z&&z.albedo==null&&z.aux==null||console.warn(`[gbuffer] skipping malformed layer "${z&&z.name}"`);continue}let xt=Math.ceil(C/He),_t=Math.ceil(at/He),qt=new Uint8Array(xt*_t),It=K(z.aux,C*at),Mt=0;for(let rt=0;rt<_t;rt++)for(let Tt=0;Tt<xt;Tt++){let vt=It?W(It,C,Tt*He,rt*He,Math.min(C,Tt*He+He),Math.min(at,rt*He+He)):1;qt[rt*xt+Tt]=vt,vt&1&&Mt++}let it=[];if(Mt>=h1*xt*_t){for(let rt=0;rt<at;rt+=A)for(let Tt=0;Tt<C;Tt+=A)it.push({tex:null,aux:null,cx:Tt,cy:rt,cw:Math.min(A,C-Tt),ch:Math.min(A,at-rt)});for(let rt=0;rt<qt.length;rt++)qt[rt]|=4}else for(let[rt,Tt,vt,wt]of B(qt,xt,_t,q)){let Ot=rt*He,Gt=Tt*He;it.push({tex:null,aux:null,cx:Ot,cy:Gt,cw:Math.min(C,Ot+vt*He)-Ot,ch:Math.min(at,Gt+wt*He)-Gt});for(let oe=Tt;oe<Tt+wt;oe++)for(let Y=rt;Y<rt+vt;Y++)qt[oe*xt+Y]|=4}let St={name:z.name,z:z.z,px:z.parallax?z.parallax[0]:1,py:z.parallax?z.parallax[1]:1,x:z.x||0,y:z.y||0,w:C,h:at,chunks:it,src:z,cols:xt,rows:_t,cells:qt};for(let rt of it)L.bytes+=rt.cw*rt.ch*8,H(St,rt,J);L.fullBytes+=C*at*8,L.chunks+=it.length,p.push(St)}for(let z of J.values())for(let C of z)t.deleteTexture(C[0]),t.deleteTexture(C[1]);for(let z of p)et(z);L.layers=p.length,p.sort((z,C)=>C.z-z.z),R(N||[]),t.bindTexture(t.TEXTURE_2D,null)}function nt(N,P,J,A,q){let z=null;for(let Mt=0;Mt<p.length;Mt++)if(p[Mt].name===N){z=p[Mt];break}if(!z)return!1;let C=z.src;if(!C)return S.has(N)||(S.add(N),console.warn(`[gbuffer] updateLayerRect("${N}"): the layer's CPU arrays were released (setLayers keep list)`)),!1;let at=Math.max(0,Math.floor(P)),xt=Math.max(0,Math.floor(J)),_t=Math.min(z.w,Math.ceil(P+A)),qt=Math.min(z.h,Math.ceil(J+q));if(_t<=at||qt<=xt)return!0;let It=K(C.aux,z.w*z.h);for(let Mt=Math.floor(xt/He);Mt<=Math.floor((qt-1)/He);Mt++)for(let it=Math.floor(at/He);it<=Math.floor((_t-1)/He);it++){let St=Mt*z.cols+it,rt=z.cells[St]&4,Tt=it*He,vt=Mt*He,wt=Math.min(z.w,Tt+He)-Tt,Ot=Math.min(z.h,vt+He)-vt,Gt=It?W(It,z.w,Tt,vt,Tt+wt,vt+Ot):1;if(z.cells[St]=Gt|rt,!rt&&Gt&1){let oe={tex:null,aux:null,cx:Tt,cy:vt,cw:wt,ch:Ot};H(z,oe,null),z.chunks.push(oe),z.cells[St]|=4,L.chunks++,L.bytes+=wt*Ot*8}}t.pixelStorei(t.UNPACK_ROW_LENGTH,z.w);for(let Mt=0;Mt<z.chunks.length;Mt++){let it=z.chunks[Mt];if(!it.tex||!it.aux)continue;let St=Math.max(at,it.cx),rt=Math.max(xt,it.cy),Tt=Math.min(_t,it.cx+it.cw),vt=Math.min(qt,it.cy+it.ch);if(Tt<=St||vt<=rt)continue;t.pixelStorei(t.UNPACK_SKIP_PIXELS,St),t.pixelStorei(t.UNPACK_SKIP_ROWS,rt),t.bindTexture(t.TEXTURE_2D,it.tex),t.texSubImage2D(t.TEXTURE_2D,0,St-it.cx,rt-it.cy,Tt-St,vt-rt,t.RGBA,t.UNSIGNED_BYTE,C.albedo),t.bindTexture(t.TEXTURE_2D,it.aux),t.texSubImage2D(t.TEXTURE_2D,0,St-it.cx,rt-it.cy,Tt-St,vt-rt,t.RGBA,t.UNSIGNED_BYTE,C.aux);let wt=C.mat;wt&&wt.length>=z.w*z.h*2&&(t.pixelStorei(t.UNPACK_ALIGNMENT,1),it.mat?(t.bindTexture(t.TEXTURE_2D,it.mat),t.texSubImage2D(t.TEXTURE_2D,0,St-it.cx,rt-it.cy,Tt-St,vt-rt,t.RG,t.UNSIGNED_BYTE,wt)):(t.pixelStorei(t.UNPACK_SKIP_PIXELS,it.cx),t.pixelStorei(t.UNPACK_SKIP_ROWS,it.cy),it.mat=Ze(t,{width:it.cw,height:it.ch,...l,data:wt}),w=!0),t.pixelStorei(t.UNPACK_ALIGNMENT,4))}return t.pixelStorei(t.UNPACK_ROW_LENGTH,0),t.pixelStorei(t.UNPACK_SKIP_PIXELS,0),t.pixelStorei(t.UNPACK_SKIP_ROWS,0),t.bindTexture(t.TEXTURE_2D,null),L.rectUploads++,!0}function U(N,P=0){for(let J=0;J<p.length;J++){let A=p[J],q=A.x-Math.floor(N[0]*A.px)+Fn,z=A.y-Math.floor(N[1]*A.py)+Fn,C=Math.max(0,Math.floor((-P-q)/He)),at=Math.min(A.cols-1,Math.floor((a+P-1-q)/He)),xt=Math.max(0,Math.floor((-P-z)/He)),_t=Math.min(A.rows-1,Math.floor((r+P-1-z)/He));for(let qt=xt;qt<=_t;qt++)for(let It=C;It<=at;It++){let Mt=qt*A.cols+It,it=A.cells[Mt];if(it&1){if(!(it&8)){let St=A.src,rt=St?K(St.aux,A.w*A.h):null,Tt=rt?X(rt,A.w,It*He,qt*He,Math.min(A.w,It*He+He),Math.min(A.h,qt*He+He)):!0;it=A.cells[Mt]=it|8|(Tt?2:0)}if(it&2)return!0}}}return!1}function _(N){let P=2166136261;for(let J=0;J<p.length;J++){let A=p[J];P=Math.imul(P^Math.floor(N[0]*A.px),16777619),P=Math.imul(P^Math.floor(N[1]*A.py),16777619)}return P&1073741823}function v(N){let P=N[0],J=N[1];for(let A=0;A<m.count;A++){if(m.kind[A]===2){m.frac[A*2]=0,m.frac[A*2+1]=0,m.anchor[A*2]=0,m.anchor[A*2+1]=0,m.scroll[A*2]=-Fn,m.scroll[A*2+1]=-Fn;continue}let z=P*m.px[A],C=J*m.py[A],at=Math.floor(z),xt=Math.floor(C);m.frac[A*2]=Math.round((z-at)*4096)/4096,m.frac[A*2+1]=Math.round((C-xt)*4096)/4096,m.scroll[A*2]=at-m.lx[A]-Fn,m.scroll[A*2+1]=xt-m.ly[A]-Fn,m.anchor[A*2]=Sc(m.scroll[A*2]),m.anchor[A*2+1]=Sc(m.scroll[A*2+1])}}function k(N,P,J,A,q){if(!p.length)return 0;let z=0;t.useProgram(d.program),t.uniform2f(d.loc.u_bufSize,J,A);for(let C=0;C<p.length;C++){let at=p[C],xt=at.x-Math.floor(N*at.px)+Fn+q,_t=at.y-Math.floor(P*at.py)+Fn+q;for(let qt=0;qt<at.chunks.length;qt++){let It=at.chunks[qt];if(!It.tex)continue;let Mt=xt+It.cx,it=_t+It.cy;Mt>=J||it>=A||Mt+It.cw<=0||it+It.ch<=0||(t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,It.tex),t.activeTexture(t.TEXTURE1),t.bindTexture(t.TEXTURE_2D,It.aux),t.activeTexture(t.TEXTURE2),t.bindTexture(t.TEXTURE_2D,It.mat||f),t.uniform1i(d.loc.u_hasMat,It.mat?1:0),t.uniform4f(d.loc.u_rect,Mt,it,Mt+It.cw,it+It.ch),t.uniform2i(d.loc.u_off,Mt,it),t.drawArrays(t.TRIANGLE_STRIP,0,4),z++)}}return z}function F(N,P){let J=N.camF[0],A=N.camF[1],q=0;v(N.camF),c.bind(),t.disable(t.BLEND),t.enable(t.DEPTH_TEST),t.depthFunc(t.LEQUAL),t.depthMask(!0),t.clearBufferfv(t.COLOR,0,kc),t.clearBufferfv(t.COLOR,1,Ac),t.clearBufferfv(t.COLOR,2,u1),t.clearBufferfv(t.DEPTH,0,Tc),t.useProgram(u.program),t.uniform2f(u.loc.u_view,a-2*Fn,r-2*Fn),t.uniform3fv(u.loc.u_top,N.skyTop),t.uniform3fv(u.loc.u_bottom,N.skyBottom),t.uniform3fv(u.loc.u_glowColor,N.skyGlowColor),M[0]=N.skyGlow[0]*(a-2*Fn),M[1]=N.skyGlow[1]*(r-2*Fn),M[2]=N.skyGlow[2]*(r-2*Fn),t.uniform3fv(u.loc.u_glow,M);let z=m.sky>=0?m.sky:m.world;t.uniform2i(u.loc.u_scroll,m.scroll[z*2],m.scroll[z*2+1]);let C=m.kind[z]===2;return y[0]=C?1:m.px[z],y[1]=C?1:m.py[z],y[2]=C?0:m.camRange[0],y[3]=C?0:m.camRange[1],y[4]=N.skyGlowPar||0,y[5]=N.skyGlowParY||0,t.uniform2fv(u.loc.u_par,y,0,2),t.uniform2fv(u.loc.u_camRange,y,2,2),t.uniform2fv(u.loc.u_glowPar,y,4,2),t.bindVertexArray(null),t.drawArrays(t.TRIANGLES,0,3),q++,q+=k(J,A,a,r,0),P&&P.flush(Math.floor(J)-Fn,Math.floor(A)-Fn,a,r)>0&&q++,t.disable(t.DEPTH_TEST),t.depthMask(!1),q}function Z(N,P,J){(!I||b!==J)&&(I&&I.dispose(),I=pe(t,{width:a+2*J,height:r+2*J,depth:!0,attachments:[{},{}]}),b=J);let A=N.camF[0],q=N.camF[1],z=a+2*J,C=r+2*J;I.bind(),t.disable(t.BLEND),t.enable(t.DEPTH_TEST),t.depthFunc(t.LEQUAL),t.depthMask(!0),t.clearBufferfv(t.COLOR,0,kc),t.clearBufferfv(t.COLOR,1,Ac),t.clearBufferfv(t.DEPTH,0,Tc),t.bindVertexArray(null);let at=k(A,q,z,C,J);return P&&P.redraw(Math.floor(A)-Fn-J,Math.floor(q)-Fn-J,z,C)>0&&at++,t.disable(t.DEPTH_TEST),t.depthMask(!1),at}return{target:c,get albedo(){return c.tex[0]},get aux(){return c.tex[1]},get mat(){return c.tex[2]},get hasMat(){return w},get wideTarget(){return I},classes:m,setLayers:$,get pending(){return 0},updateLayerRect:nt,emissiveInView:U,scrollHash:_,render:F,renderWide:Z,freeWide(){I&&(I.dispose(),I=null,b=0)},stats:L,layerNames:()=>p.map(N=>N.name),scrollClasses(){let N=[];for(let P of p){let J=P.px===1&&P.py===1,A=m.world;if(!J){for(let q=0;q<m.count;q++)if(m.kind[q]===1&&m.z[q]===P.z&&m.px[q]===P.px&&m.py[q]===P.py){A=q;break}}N.push({name:P.name,z:P.z,px:P.px,py:P.py,x:P.x,y:P.y,w:P.w,h:P.h,cls:A,kind:J?"world":"layer"})}return m.sky>=0&&N.push({name:"sky",z:1,px:m.kind[m.sky]===2?0:m.px[m.sky],py:m.kind[m.sky]===2?0:m.py[m.sky],x:0,y:0,w:0,h:0,cls:m.sky,kind:"sky"}),N},describe:()=>p.map(N=>({name:N.name,w:N.w,h:N.h,kept:!!N.src,chunks:N.chunks.map(P=>[P.cx,P.cy,P.cw,P.ch,P.tex?1:0])})),dispose(){D(),I&&I.dispose(),c.dispose(),t.deleteTexture(f),t.deleteProgram(u.program),t.deleteProgram(d.program)}}}var ze,He,Fn,kc,Ac,Tc,u1,Sc,h1,d1,Na=Ve(()=>{Kn();vc();rn();ze=8,He=128,Fn=1,kc=new Float32Array([0,0,0,0]),Ac=new Float32Array([0,0,128/255,128/255]),Tc=new Float32Array([1]),u1=new Float32Array([0,0,0,0]),Sc=t=>(t%4+4)%4,h1=.8,d1=254});var qc,Rc,Ic,Lc=Ve(()=>{E0();qc=`${Ln}
${S0}
${Bo}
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
`,Rc=`#version 300 es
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
`,Ic=`${Ln}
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
`});function ti(t,e,n){let a=n.width,r=n.height,o=pe(t,{width:a,height:r,attachments:[{...T0(t,e),filter:t.NEAREST}]}),s=Ee(t,Ge,qc,"extract");t.useProgram(s.program),t.uniform1i(s.loc.u_albedo,0),t.uniform1i(s.loc.u_aux,1);let i=Ee(t,Rc,Ic,"extract.light");t.useProgram(i.program),t.uniform2f(i.loc.u_bufSize,a,r);let l=new Float32Array(Qo*Xr),c=[t.COLOR_ATTACHMENT0],f=0,u=t.createVertexArray(),d=t.createBuffer();return t.bindVertexArray(u),t.bindBuffer(t.ARRAY_BUFFER,d),t.bufferData(t.ARRAY_BUFFER,l.byteLength,t.STREAM_DRAW),t.enableVertexAttribArray(0),t.vertexAttribPointer(0,4,t.FLOAT,!1,Xr*4,0),t.vertexAttribDivisor(0,1),t.enableVertexAttribArray(1),t.vertexAttribPointer(1,3,t.FLOAT,!1,Xr*4,16),t.vertexAttribDivisor(1,1),t.bindVertexArray(null),t.bindBuffer(t.ARRAY_BUFFER,null),{target:o,get texture(){return o.tex[0]},render(p,x,I,b,w,S=0){if(f=0,o.bind(),t.disable(t.BLEND),t.useProgram(s.program),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,p),t.activeTexture(t.TEXTURE1),t.bindTexture(t.TEXTURE_2D,x),t.uniform2fv(s.loc.u_gain,I.gain),t.bindVertexArray(null),t.drawArrays(t.TRIANGLES,0,3),w<=0)return 1;let m=0;for(let h=0;h<w&&m<Qo;h++){let M=b[h];if(!(M.intensity>0)||!(M.radius>0))continue;let y=M.gi;if(y!==void 0&&!(y>0))continue;let L=!!M.soft,D=L?Math.min(32,Math.max(4,M.radius*.3)):Math.min(4,Math.max(1.5,M.radius*.04)),R=M.x+S,W=M.y+S,X=M.intensity*I.lightGain*M.radius/D*(y===void 0?1:y),K=Math.min(a-1-D,Math.max(D+1,R)),B=Math.min(r-1-D,Math.max(D+1,W));if(K!==R||B!==W){let et=1-Math.sqrt((K-R)*(K-R)+(B-W)*(B-W))/M.radius;if(et<=0)continue;X*=et*et,R=K,W=B}let H=m*Xr;l[H]=R,l[H+1]=W,l[H+2]=D,l[H+3]=L?1:0,l[H+4]=M.color[0]*X,l[H+5]=M.color[1]*X,l[H+6]=M.color[2]*X,m++}return f=m,m===0?1:(t.enable(t.BLEND),t.blendFunc(t.ONE,t.ONE),t.colorMask(!0,!0,!0,!1),t.useProgram(i.program),t.bindVertexArray(u),t.bindBuffer(t.ARRAY_BUFFER,d),t.bufferSubData(t.ARRAY_BUFFER,0,l,0,m*Xr),t.drawArraysInstanced(t.TRIANGLE_STRIP,0,4,m),t.bindVertexArray(null),t.colorMask(!0,!0,!0,!0),t.disable(t.BLEND),2)},get lightsDrawn(){return f},copyFrom(p,x){t.bindFramebuffer(t.READ_FRAMEBUFFER,p.fbo),t.readBuffer(t.COLOR_ATTACHMENT0),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,o.fbo),t.drawBuffers(c),t.blitFramebuffer(x,x,x+a,x+r,0,0,a,r,t.COLOR_BUFFER_BIT,t.NEAREST),t.bindFramebuffer(t.READ_FRAMEBUFFER,null),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null)},dispose(){o.dispose(),t.deleteProgram(s.program),t.deleteProgram(i.program),t.deleteVertexArray(u),t.deleteBuffer(d)}}}var Qo,Xr,Fc=Ve(()=>{Kn();Lc();Qo=256,Xr=7});var x0,Ma,zc,ms=Ve(()=>{E0();Q0();x0=16,Ma=8,zc=`${Ln}
#define MAX_POINTS ${x0}
#define MAX_AREAS ${Ma}
#define PT_TAPS 72
${S0}
${Bo}
${pa}
${Go}
float parallaxOf(float z) { return PARALLAX_OF(z); }
${ea}
${Yo}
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
      mrow.x *= ${ec.toFixed(7)};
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
`});function Nc(t,e,n){let a=n.width,r=n.height,o={...T0(t,e),filter:t.NEAREST},s=pe(t,{width:a,height:r,attachments:[o]}),i=pe(t,{width:a,height:r,attachments:[o]}),l=Ee(t,Ge,zc,"composite"),c=l.loc;t.useProgram(l.program),t.uniform1i(c.u_albedo,0),t.uniform1i(c.u_aux,1),t.uniform1i(c.u_sunTex,2),t.uniform1i(c.u_giTex,3),t.uniform1i(c.u_shaftsTex,4),t.uniform1i(c.u_giDir,5),t.uniform1i(c.u_scene,6),t.uniform1i(c.u_darkMap,7),t.uniform1i(c.u_mat,8),t.uniform1i(c.u_matTab,9);let f=new Uint8Array(256),u=new Float32Array(4),d=new Float32Array(4),p=Ze(t,{width:32,height:2,data:rs(f)}),x=as(),I=()=>{let ot=as();ot!==x&&(x=ot,t.bindTexture(t.TEXTURE_2D,p),t.texSubImage2D(t.TEXTURE_2D,0,0,0,32,2,t.RGBA,t.UNSIGNED_BYTE,rs(f)))};t.uniform2f(c.u_invBuf,1/a,1/r);let b=new Float32Array(4),w=new Float32Array(4),S=new Float32Array(4),m=new Float32Array(x0*4),h=new Float32Array(x0*4),M=new Float32Array(x0*4),y=new Float32Array(x0),L=new Float32Array(R0),D=new Float32Array(R0),R=new Float32Array(R0*4),W=new Float32Array(R0*4),X=new Float32Array(R0*4),K=new Float32Array(Vr),B=new Float32Array(Vr),H=new Float32Array(Vr),et=new Int32Array(Vr).fill(-1e9),$=0,nt=NaN,U=null,_=!0;function v(ot,j,Ht,Qt){let Jt=-1,$t=0,Kt=-1,re=576;for(let ie=0;ie<Vr;ie++){if($-et[ie]>30){Jt<0&&(Jt=ie);continue}let _e=K[ie]-ot,me=B[ie]-j,We=_e*_e+me*me;if(We<4)return et[ie]!==$&&(H[ie]=Math.min(1,H[ie]+Ht),et[ie]=$,K[ie]=ot,B[ie]=j),H[ie];et[ie]!==$&&We<re&&(re=We,Kt=ie),et[ie]<et[$t]&&($t=ie)}if(Qt)return-1;if(Kt>=0)return H[Kt]=Math.min(1,H[Kt]+Ht),et[Kt]=$,K[Kt]=ot,B[Kt]=j,H[Kt];if(Jt<0&&et[$t]===$)return 1;let ce=Jt>=0?Jt:$t;return K[ce]=ot,B[ce]=j,H[ce]=_||Ht>=1?1:Math.min(1,Ht),et[ce]=$,H[ce]}let k={candidates:0,used:0,budget:xs,slots:x0,dropped:0,droppedIdx:new Int16Array(R0),overCap:0},F=new Int16Array(R0),Z=new Float32Array(R0),N=new Set,P=new Float32Array(R0),J=0,A=ot=>ot.name||`${g1[ot.kind]||"plain"} at view ${Math.round(ot.x-1)},${Math.round(ot.y-1)}`;function q(ot,j,Ht,Qt){if(N.size>96)return;let Jt=[],$t=0;for(let Kt=0;Kt<2;Kt++)for(let re=0;re<j;re++){let ce=ot[k.droppedIdx[re]];if(!ce.name!=(Kt===1))continue;let ie=A(ce);N.has(ie)||(N.add(ie),$t++,Jt.length<4&&Jt.push(`"${ie}" ${Math.round(P[re]*100)} %`))}$t!==0&&console.warn(`[renderer] light budget: ${Ht} analytic lights reach the view and ${Qt} are shown in full (env.lights.budget; important lights first, then nearest the view centre). Faded out: ${Jt.join(", ")}${$t>Jt.length?`, +${$t-Jt.length} more`:""}. Mark the light that must stay { important: true }, merge small lights (a string of lamps = a few lights), drop fills, or raise env.lights.budget (max ${x0}). stats.lightBudget lists them.`)}let z=new Float32Array(3),C=new Float32Array(4),at=new Int32Array(ze*2),xt=new Float32Array(ze).fill(-10),_t=new Float32Array(ze*2).fill(1),qt=new Float32Array(2),It=new Float32Array([1,1]),Mt={internalFormat:t.R8,format:t.RED,type:t.UNSIGNED_BYTE,filter:t.LINEAR},it=Ze(t,{width:1,height:1,data:new Uint8Array([255]),...Mt}),St=null,rt=0,Tt=0,vt=-1,wt=new Float32Array(4),Ot=new Float32Array(4),Gt={tex:it,u:wt,rect:Ot};function oe(ot){let j=ot.darkMap;return!j||!j.on||!j.data||!(j.cols>0&&j.rows>0)||j.data.length<j.cols*j.rows?!1:(j.version===vt&&St||(t.activeTexture(t.TEXTURE7),t.pixelStorei(t.UNPACK_ALIGNMENT,1),!St||j.cols!==rt||j.rows!==Tt?(St&&t.deleteTexture(St),St=Ze(t,{width:j.cols,height:j.rows,data:j.data,...Mt}),rt=j.cols,Tt=j.rows):(t.bindTexture(t.TEXTURE_2D,St),t.texSubImage2D(t.TEXTURE_2D,0,0,0,rt,Tt,t.RED,t.UNSIGNED_BYTE,j.data)),t.pixelStorei(t.UNPACK_ALIGNMENT,4),vt=j.version),!0)}let Y=new Float32Array(4),ut=new Float32Array(4),Et=new Float32Array(4),pt=new Float32Array(4),ft=new Float32Array(4),gt=new Float32Array(12),bt=gt,zt=gt.subarray(0,4),Nt=gt.subarray(4,8),V=gt.subarray(8,12);function Lt(ot){let j=ot.ctx,Ht=j&&j.lights,Qt=ot.pt;if(!Ht||!j.scene||Qt[0]<=0)return 0;let Jt=Qt[1],$t=Qt[2],Kt=ot.ptBreath[0],re=ot.ptBreath[1],ce=ot.camI[0],ie=ot.camI[1],_e=ot.pool,me=ot.ptTint,We=Qt[3]>=1?Math.min(x0,Qt[3]):xs,be=ot.time[0],ue=be>nt?(be-nt)*60:be===nt?0:1e6,Ue=ot.ptArrive>=0?ot.ptArrive:x1,wn=Ue>0?ue/Ue:1;j.env!==U&&(U=j.env,_=!0,et.fill(-1e9)),$++,nt=be;for(let Re=0;Re<Ht.length;Re++){let Ct=Ht[Re];Ct.kind===1&&Ct.intensity>0&&Ct.radius>0&&v(Ct.x+ce,Ct.y+ie,wn,!0)}j.pointRampFrame=j.frame;let Xe=0,An=0;for(let Re=0;Re<Ht.length;Re++){let Ct=Ht[Re];if(!(Ct.intensity>0)||!(Ct.radius>0)||Ct.kind!==1&&Ct.kind!==2&&Ct.kind!==3&&!(_e[0]>0&&Ct.intensity>=_e[2]&&Ct.radius>=24))continue;let ke=Ct.intensity,G=Ct.radius,yt=1;if(Ct.kind===1){let te=v(Ct.x+ce,Ct.y+ie,wn,!1),cn=te*te*(3-2*te);Ct.ramp=cn,ke*=cn,Kt>0&&(ke*=1+Kt*Math.sin(re+(Ct.x+ce)*.731+(Ct.y+ie)*.377))}if(Ct.kind===2){let te=ot.spark;if(ke=te[0]*Math.min(1.6,Math.max(Ct.intensity,te[2]*Math.min(1,Ct.intensity*10))),!(ke>.004))continue;G=Ct.radius*te[1],yt=-1}else if(Ct.kind===3){if(ke=Ct.intensity*ot.glowL[0],G=Ct.radius*ot.glowL[1],yt=.001,!(ke>.004))continue}else if(Ct.kind!==1&&(ke=_e[0]*Math.min(1.5,Ct.intensity),G=Ct.radius*_e[1],yt=0,!(ke>.004)))continue;let Ft=G*$t;if(Ct.x<-Ft||Ct.y<-Ft||Ct.x>a+Ft||Ct.y>r+Ft)continue;if(Xe>=R0){An++;continue}let Bt=Ct.x-a*.5,Ut=Ct.y-r*.5;L[Xe]=Math.sqrt(Bt*Bt+Ut*Ut)-G+(Ct.kind===2?-4096:Ct.kind===1?0:Ct.kind===3?2048:4096)+(Ct.important?b1:0),F[Xe]=Re;let ae=Math.min(Ct.x+Ft,a+Ft-Ct.x),ne=Math.min(Ct.y+Ft,r+Ft-Ct.y);Z[Xe]=Math.min(1,Math.min(ae,ne)/Math.max(p1,Ft*.5)),D[Xe]=Z[Xe]*(Ct.kind===1?Math.min(1,Ct.intensity*2):1);let fe=Xe*4,Dt=ot.ptColor[3]>.5&&(Ct.kind===1||Ct.kind===2||Ct.kind!==3&&!(_e[3]>.5))?ot.ptColor:Ct.color;R[fe]=Ct.x,R[fe+1]=Ct.y,R[fe+2]=Math.max(1,G*Jt),R[fe+3]=Ft;let De=Ct.aspect;X[fe]=De>0?De:1,X[fe+1]=Ct.soft?1:0,X[fe+2]=0,X[fe+3]=0,W[fe]=Dt[0]*ke*me[0],W[fe+1]=Dt[1]*ke*me[1],W[fe+2]=Dt[2]*ke*me[2],W[fe+3]=yt,Xe++}let $n=Xe>We,Ne=0,Ce=0;for(let Re=0;Re<Xe;Re++){let Ct=1,ke=L[Re];if($n){let Bt=0;for(let Ut=0;Ut<Xe;Ut++){if(Ut===Re)continue;let ae=(ke-L[Ut])*(1/m1)+.5;ae>0&&(Bt+=D[Ut]*(ae<1?ae:1))}if(Ct=We-Bt,Ct<Oc&&Z[Re]>=1&&(P[Ce]=Math.max(0,Ct),k.droppedIdx[Ce++]=F[Re]),!(Ct>.004))continue;Ct>1&&(Ct=1)}let G=Ne<x0?Ne:x0-1;if(Ne>=x0&&ke>=y[G]){$n&&Ct<Oc||(P[Ce]=0,k.droppedIdx[Ce++]=F[Re]);continue}for(;G>0&&y[G-1]>ke;){y[G]=y[G-1];for(let Bt=0;Bt<4;Bt++)m[G*4+Bt]=m[(G-1)*4+Bt],h[G*4+Bt]=h[(G-1)*4+Bt],M[G*4+Bt]=M[(G-1)*4+Bt];G--}y[G]=ke;let yt=G*4,Ft=Re*4;m[yt]=R[Ft],m[yt+1]=R[Ft+1],m[yt+2]=R[Ft+2],m[yt+3]=R[Ft+3],h[yt]=W[Ft]*Ct,h[yt+1]=W[Ft+1]*Ct,h[yt+2]=W[Ft+2]*Ct,h[yt+3]=W[Ft+3],M[yt]=X[Ft],M[yt+1]=X[Ft+1],M[yt+2]=X[Ft+2],M[yt+3]=X[Ft+3],Ne<x0&&Ne++}_=!1,k.candidates=Xe,k.used=Ne,k.dropped=Ce,k.overCap=An;let xn=0;for(let Re=0;Re<Ce;Re++){let Ct=Ht[k.droppedIdx[Re]];xn=Math.imul(xn^k.droppedIdx[Re]+1,16777619),xn=Math.imul(xn^Math.round(Ct.x),16777619),xn=Math.imul(xn^Math.round(Ct.y),16777619)}return Ce>0&&xn!==J&&q(Ht,Ce,Xe,We),J=xn,An>0&&!N.has("#over")&&(N.add("#over"),console.warn(`[renderer] light budget: more than ${R0} analytic lights reach the view; ${An} were ignored this frame. Merge small lights (a string of lamps = a few lights, not one each).`)),Ne}return{target:s,scratch:i,pointStats:k,get texture(){return s.tex[0]},get dark(){return Gt.tex=wt[3]>.5&&St?St:it,Gt},get materials(){return t.activeTexture(t.TEXTURE9),I(),t.activeTexture(t.TEXTURE0),p},render(ot,j,Ht=0,Qt=s){Qt.bind(),t.disable(t.BLEND),t.useProgram(l.program);let Jt=Lt(j);t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,ot.gAlbedo),t.activeTexture(t.TEXTURE1),t.bindTexture(t.TEXTURE_2D,ot.gAux),t.activeTexture(t.TEXTURE2),t.bindTexture(t.TEXTURE_2D,ot.sun),t.activeTexture(t.TEXTURE3),t.bindTexture(t.TEXTURE_2D,ot.gi),t.activeTexture(t.TEXTURE4),t.bindTexture(t.TEXTURE_2D,ot.shafts),t.activeTexture(t.TEXTURE5),t.bindTexture(t.TEXTURE_2D,ot.giDir||ot.gi),t.activeTexture(t.TEXTURE6),t.bindTexture(t.TEXTURE_2D,Jt>0?j.ctx.scene:ot.gAlbedo);let $t=j.darkU[3]>.5&&oe(j);t.activeTexture(t.TEXTURE7),t.bindTexture(t.TEXTURE_2D,$t&&St?St:it);let Kt=ot.gMat;t.activeTexture(t.TEXTURE8),t.bindTexture(t.TEXTURE_2D,Kt||it),t.activeTexture(t.TEXTURE9),I(),t.bindTexture(t.TEXTURE_2D,p);let re=j.matK;u[0]=Kt&&ot.matOn?1:0,u[1]=re?re[1]:.6,u[2]=re?re[2]:.3,u[3]=re?re[3]:0,t.uniform4fv(c.u_matK,u);{let ue=j.grade,Ue=j.tint,wn=Math.max(.001,ue[0]);d[0]=1/Math.max(.001,ue[1]),d[1]=1/(wn*Math.max(.001,Ue[0])),d[2]=1/(wn*Math.max(.001,Ue[1])),d[3]=1/(wn*Math.max(.001,Ue[2])),t.uniform4fv(c.u_unlit,d)}if($t){let ue=j.darkMap,Ue=ue.tile>0?ue.tile:8;wt[0]=j.darkU[0],wt[1]=j.darkU[1],wt[2]=j.darkU[2],wt[3]=1,Ot[0]=ue.x,Ot[1]=ue.y,Ot[2]=1/(ue.cols*Ue),Ot[3]=1/(ue.rows*Ue),t.uniform4fv(c.u_darkRect,Ot),t.uniform3fv(c.u_giSky,j.giSkyL)}else wt[0]=0,wt[1]=0,wt[2]=1,wt[3]=0;t.uniform4fv(c.u_dark,wt),t.uniform4fv(c.u_ptDith,j.ptDith),t.uniform4fv(c.u_ptW,j.ptW),t.uniform4fv(c.u_poolQ,j.poolQ),t.uniform4fv(c.u_toe2,j.toe2),t.uniform4fv(c.u_ambL,j.ambL),t.uniform4fv(c.u_warm,j.warm);let ce=j.skyLv;if(ce[0]>.5){let ue=a-2,Ue=r-2,wn=(ce[2]>0?ce[2]:j.skyGlow[2])*Ue;Y[0]=j.skyTop[0],Y[1]=j.skyTop[1],Y[2]=j.skyTop[2],Y[3]=ce[0],ut[0]=j.skyBottom[0],ut[1]=j.skyBottom[1],ut[2]=j.skyBottom[2],ut[3]=ce[1],Et[0]=j.skyGlowColor[0],Et[1]=j.skyGlowColor[1],Et[2]=j.skyGlowColor[2],Et[3]=ce[3],pt[0]=j.skyGlow[0]*ue,pt[1]=j.skyGlow[1]*Ue,pt[2]=1/Math.max(1,j.skyGlow[2]*Ue),pt[3]=1/Math.max(1,wn),ft[0]=j.skyGlowPar||0,ft[1]=j.skyGlowParY||0,ft[2]=Ue,ft[3]=0,t.uniform4fv(c.u_skyB,ut),t.uniform4fv(c.u_skyG,Et),t.uniform4fv(c.u_skyP,pt),t.uniform4fv(c.u_skyQ,ft),ce[3]>.5&&t.uniform3fv(c.u_skyRamp,j.skyRamp)}else Y[3]=0;t.uniform4fv(c.u_skyA,Y),t.uniform2f(c.u_camera,j.camI[0],j.camI[1]);let ie=j.cls;ie?(t.uniform1fv(c.u_clsZ,ie.z),t.uniform1i(c.u_clsWorld,ie.world),t.uniform1i(c.u_clsSky,ie.sky),t.uniform1i(c.u_clsCount,ie.count),t.uniform2iv(c.u_clsScroll,ie.scroll),t.uniform2fv(c.u_clsPar,ie.par),t.uniform2fv(c.u_camRange,ie.camRange),t.uniform2fv(c.u_farPar,ie.farPar)):(t.uniform1fv(c.u_clsZ,xt),t.uniform1i(c.u_clsWorld,0),t.uniform1i(c.u_clsSky,-1),t.uniform1i(c.u_clsCount,1),at[0]=j.camI[0]-1,at[1]=j.camI[1]-1,t.uniform2iv(c.u_clsScroll,at),t.uniform2fv(c.u_clsPar,_t),t.uniform2fv(c.u_camRange,qt),t.uniform2fv(c.u_farPar,It));let _e=!!ot.frozen&&!!ie&&j.frz[2]>.5;C[0]=_e?j.frz[0]:0,C[1]=_e?j.frz[1]:0,C[2]=_e?1:0,C[3]=0,t.uniform4fv(c.u_frz,C),_e&&t.uniform4fv(c.u_frzBand,j.frzBand),t.uniform1i(c.u_frzCls,_e&&j.frzOverlay&&ie.far>=0?ie.far:-1),t.uniform4fv(c.u_giFar,j.giFar),t.uniform3fv(c.u_ambNear,$t?j.ambNear0:j.ambNear),t.uniform3fv(c.u_ambFar,$t?j.ambFar0:j.ambFar),t.uniform3fv(c.u_sunColor,$t?j.sunColor0:j.sunColor),t.uniform3fv(c.u_ambNearF,j.farAmbNear),t.uniform3fv(c.u_ambFarF,j.farAmbFar),t.uniform3fv(c.u_sunColorF,j.farSun),t.uniform4fv(c.u_sun,j.sun),b[0]=j.gi[0],b[1]=j.gi[1],b[2]=j.gi[2],b[3]=ot.giDir?j.gi[3]:0,t.uniform4fv(c.u_gi,b),t.uniform4fv(c.u_light,j.light),t.uniform3fv(c.u_fogNear,j.fogNear),t.uniform3fv(c.u_fogFar,j.fogFar),t.uniform4fv(c.u_fog,j.fog),w[0]=j.fog2[0]===j.fog2[0]?j.fog2[0]:j.camI[1]+(r-2),w[1]=j.fog2[1],w[2]=j.fog2[2],w[3]=j.fog2[3],t.uniform4fv(c.u_fog2,w),t.uniform3fv(c.u_shaft,j.shaft),t.uniform4fv(c.u_shaftCol,j.shaftCol),t.uniform4fv(c.u_shaftQ,j.shaftQ),t.uniform4fv(c.u_far,j.far),t.uniform4fv(c.u_far2,j.far2),t.uniform4fv(c.u_misc,j.misc);let me=_e?j.frzBeam:j.ctx&&j.ctx.shaftBeam;me&&me[0]>.5?(bt[0]=me[1],bt[1]=me[2],bt[2]=me[3],bt[3]=me[4],bt[4]=me[5],bt[5]=me[6],bt[6]=me[7],bt[7]=me[8],bt[8]=me[9],bt[9]=me[10],bt[10]=me[11],bt[11]=me[12]):bt[0]=0,t.uniform4fv(c.u_beamA,zt),t.uniform4fv(c.u_beamB,Nt),t.uniform4fv(c.u_beamC,V);let We=j.frame;if(We[3]>0){let ue=j.grade,Ue=j.tint,wn=Math.max(.001,ue[1]),Xe=Math.max(.001,ue[0]);for(let An=0;An<3;An++){let $n=(M1(We[An])-.5)/wn+.5;S[An]=y1(Math.min(1,Math.max(0,$n)))/(Xe*Math.max(.001,Ue[An]))}S[3]=We[3]}else S[3]=0;t.uniform4fv(c.u_frame,S),t.uniform1i(c.u_ptCount,Jt),t.uniform4fv(c.u_actor,j.actor),t.uniform4fv(c.u_toe,j.toe);let be=Math.min(Ma,j.areaCount|0);if(t.uniform1i(c.u_areaCount,be),be>0&&(t.uniform4fv(c.u_area,j.area),t.uniform4fv(c.u_areaCol,j.areaCol),t.uniform4fv(c.u_areaK,j.areaK),t.uniform3fv(c.u_areaLv,j.areaLv)),t.uniform4fv(c.u_rimCol,j.rimCol),j.rimCol[3]>.5){t.uniform4fv(c.u_rim,j.rim),t.uniform4fv(c.u_rimK,j.rimK),t.uniform4fv(c.u_rimP,j.rimP);let ue=j.playExt;t.uniform4i(c.u_rimExt,ue[0]-j.camI[0]+1,ue[1]-j.camI[1]+1,ue[2]-j.camI[0]+1,ue[3]-j.camI[1]+1)}if(t.uniform4fv(c.u_fogL,j.fogL),t.uniform4fv(c.u_fogLK,j.fogLK),Jt>0){t.uniform4fv(c.u_ptPos,m),t.uniform4fv(c.u_ptCol,h),t.uniform4fv(c.u_ptExt,M),t.uniform3fv(c.u_ptT,j.ptT);let ue=j.ptV,Ue=j.pt[0];z[0]=ue[0]*Ue,z[1]=ue[1]*Ue,z[2]=ue[2]*Ue,t.uniform3fv(c.u_ptV,z),t.uniform4fv(c.u_ptOpt,j.ptOpt),t.uniform4fv(c.u_ptQ,j.ptQ),t.uniform3fv(c.u_ptNear,j.ptNear),t.uniform2fv(c.u_ptN,j.ptN)}return t.uniform1f(c.u_giRange,ot.giRange|0),t.uniform1i(c.u_mode,Ht),t.bindVertexArray(null),t.drawArrays(t.TRIANGLES,0,3),t.activeTexture(t.TEXTURE8),t.bindTexture(t.TEXTURE_2D,null),t.activeTexture(t.TEXTURE7),t.bindTexture(t.TEXTURE_2D,null),t.activeTexture(t.TEXTURE6),t.bindTexture(t.TEXTURE_2D,null),t.activeTexture(t.TEXTURE0),Qt.tex[0]},dispose(){s.dispose(),i.dispose(),St&&t.deleteTexture(St),t.deleteTexture(it),t.deleteTexture(p),t.deleteProgram(l.program)}}}var Hr,xs,m1,p1,R0,x1,Vr,y1,M1,w1,g1,Oc,b1,ys=Ve(()=>{Kn();ms();Na();Q0();Hr=Object.freeze({normal:0,fog:1,light:2,haze:3}),xs=12,m1=96,p1=48,R0=64,x1=9,Vr=48,y1=t=>t<=.04045?t/12.92:Math.pow((t+.055)/1.055,2.4),M1=t=>t<=0?0:t<=.0031308?t*12.92:1.055*Math.pow(t,1/2.4)-.055,w1=Object.freeze({plain:0,point:1,spark:2,glow:3}),g1=["plain","point","spark","glow"],Oc=.25,b1=-8192});var Cc,ei,Ms,ws,$r,Dc,Pc,Bc,gs,Gc,Uc,Yc,jc,Wc,Kc,Xc=Ve(()=>{E0();Cc=0,ei=1,Ms=2,ws=3,$r=4,Dc=5,Pc=6,Bc=7,gs=9,Gc=8,Uc=10,Yc=11,jc=12,Wc=`#version 300 es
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
`,Kc=`${Ln}
${S0}
${Uo}
${pa}
${Go}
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
`});var Hc,Jr,I0,Vc,Zr,bs=Ve(()=>{Kn();rn();Xc();Hc=6,Jr=26,I0=Jr*4,Vc=(t,e)=>{let n=e<=0?0:e>=1?255:e*255+.5|0;return(t>>16&255|t&65280|(t&255)<<16|n<<24)>>>0},Zr=class{constructor(e=2048){this._cap=e,this._buf=new ArrayBuffer(e*I0),this._f=new Float32Array(this._buf),this._u=new Uint32Array(this._buf),this.count=0,this.lastCount=0,this._gain=1,this._flags=0,this._air=!1,this._on=0,this._clear=0,this.skipAir=!1,this._vs=new Float32Array(13),this._ss=new Float32Array(5),this._hs=new Float32Array(5),this._cs=new Float32Array(10),this._ms=new Float32Array(12),this._readsScene=!1,this._sceneCopy=null,this._dummy=null,this._resetVeil(),this._gl=null,this._prog=null,this._vao=null,this._vbo=null,this._bufW=0,this._bufH=0}resetStyle(){return this._gain=1,this._flags=0,this._air=!1,this._on=0,this._clear=0,this._resetVeil(),this}_resetVeil(){let e=this._vs;e[0]=24,e[1]=24,e[2]=3,e[3]=.6,e[4]=.5,e[5]=1,e[6]=0,e[7]=.25,e[8]=Math.atan2(-1,-1),e[9]=0,e[10]=0,e[11]=0,e[12]=0;let n=this._ss;n[0]=.6,n[1]=1,n[2]=.6,n[3]=1,n[4]=0;let a=this._hs;a[0]=1,a[1]=32,a[2]=.3,a[3]=1,a[4]=0;let r=this._cs;r[0]=22,r[1]=22,r[2]=1,r[3]=.3,r[4]=.25,r[5]=1,r[6]=1,r[7]=1,r[8]=0,r[9]=0;let o=this._ms;o[0]=1,o[1]=1,o[2]=.35,o[3]=1,o[4]=0,o[5]=0,o[6]=0,o[7]=0,o[8]=0,o[9]=0,o[10]=0,o[11]=0}mirrorStyle(e){let n=this._ms;if(e.row!==void 0&&(n[0]=Math.max(1,Math.round(e.row))),e.jitter!==void 0&&(n[1]=Math.max(0,e.jitter)),e.gap!==void 0&&(n[2]=Math.max(0,Math.min(1,e.gap))),e.stretch!==void 0&&(n[3]=Math.max(.05,e.stretch)),e.src!==void 0){let a=e.src;a&&a.length>=2?(n[4]=Math.max(1,ln(Math.min(a[0],a[1]))),n[5]=Math.max(1,ln(Math.max(a[0],a[1])))):(n[4]=0,n[5]=0)}return e.seed!==void 0&&(n[6]=e.seed|0),e.axis!==void 0&&(n[7]=e.axis==="x"?1:0),e.dx!==void 0&&(n[8]=Math.round(e.dx)),e.fade!==void 0&&(n[9]=Math.max(0,Math.min(1,e.fade))),e.smear!==void 0&&(n[10]=Math.max(0,Math.round(e.smear))),e.depth!==void 0&&(n[11]=Math.max(0,e.depth)),this}mirror(e,n,a,r,o,s=16777215,i=1,l=0){if(!(a>0)||!(r>0)||!(i>0))return this;let c=this._ms,f=this._put(jc,e,n,e+a,n+r,o,s,i,Math.floor(l),c[6]);if(f<0)return this;let u=this._f;return u[f+10]=c[0],u[f+11]=c[1],u[f+12]=c[2],u[f+13]=c[3],u[f+14]=c[4],u[f+15]=c[5],u[f+16]=c[7],u[f+17]=c[8],u[f+18]=c[9],u[f+19]=c[10],u[f+20]=c[11],this._readsScene=!0,this}shimmerStyle(e){let n=this._hs;return e.row!==void 0&&(n[0]=Math.max(1,Math.round(e.row))),e.cell!==void 0&&(n[1]=Math.max(0,e.cell)),e.edge!==void 0&&(n[2]=Math.max(0,e.edge)),e.parallax!==void 0&&(n[3]=e.parallax),e.seed!==void 0&&(n[4]=e.seed|0),this}causticStyle(e){let n=this._cs;return e.cell!==void 0&&(typeof e.cell=="number"?(n[0]=e.cell,n[1]=e.cell):(n[0]=e.cell[0],n[1]=e.cell[1])),e.width!==void 0&&(n[2]=Math.max(.5,e.width)),e.grain!==void 0&&(n[3]=e.grain),e.edge!==void 0&&(n[4]=e.edge),e.fade!==void 0&&(n[5]=e.fade[0],n[6]=e.fade[1]),e.parallax!==void 0&&(n[7]=e.parallax),e.seed!==void 0&&(n[8]=e.seed|0),this}shimmer(e,n,a,r,o=1,s=0){if(!(a>0)||!(r>0)||!(o>=.5)||this.skipAir)return this;let i=this._put(Uc,e,n,e+a,n+r,o,0,1,s,this._hs[4]);if(i<0)return this;let l=this._f,c=this._hs;return l[i+10]=c[0],l[i+11]=c[1],l[i+12]=c[2],l[i+13]=c[3],this._readsScene=!0,this}caustic(e,n,a,r,o,s=1,i=0){if(!(a>0)||!(r>0)||!(s>0))return this;let l=this._cs,c=this._put(Yc,e,n,e+a,n+r,l[2],o,s,i,l[8]);if(c<0)return this;let f=this._f;return f[c+10]=l[0],f[c+11]=l[1],f[c+12]=l[3],f[c+13]=l[4],f[c+14]=l[5],f[c+15]=l[6],f[c+16]=l[7],this}veilStyle(e){let n=this._vs;return e.cell!==void 0&&(typeof e.cell=="number"?(n[0]=e.cell,n[1]=e.cell):(n[0]=e.cell[0],n[1]=e.cell[1])),e.levels!==void 0&&(n[2]=Math.max(1,Math.min(15,Math.round(e.levels)))),e.grain!==void 0&&(n[3]=e.grain),e.edge!==void 0&&(n[4]=e.edge),e.parallax!==void 0&&(n[5]=e.parallax),e.shade!==void 0&&(n[6]=e.shade),e.dither!==void 0&&(n[7]=e.dither),e.light!==void 0&&(n[8]=Math.atan2(e.light[1],e.light[0])),e.wrap!==void 0&&(n[9]=Math.max(0,Math.round(e.wrap))),e.seed!==void 0&&(n[10]=e.seed|0),e.core!==void 0&&(n[11]=Math.max(0,Math.min(1,e.core))),e.turn!==void 0&&(n[12]=e.turn==="axis"?NaN:+e.turn||0),this}streakStyle(e){let n=this._ss;return e.gap!==void 0&&(n[0]=e.gap),e.jitter!==void 0&&(n[1]=e.jitter),e.taper!==void 0&&(n[2]=e.taper),e.row!==void 0&&(n[3]=Math.max(1,Math.round(e.row))),e.dir!==void 0&&(n[4]=e.dir==="right"?1:e.dir==="up"?2:e.dir==="left"?3:0),this}style(e){if(e.air!==void 0&&(this._air=!!e.air),e.on!==void 0){let a=e.on;this._on=a&&a.length>=2?Math.max(1,ln(Math.min(a[0],a[1])))*256+Math.max(1,ln(Math.max(a[0],a[1]))):0}e.absorb!==void 0&&(this._clear=1-Math.max(0,Math.min(1,e.absorb)));let n=this._flags;return e.blend!==void 0&&(n=n&-65281|(e.blend==="add"?256:e.blend==="mix"?512:0)),e.lit!==void 0&&(n=n&-65537|(e.lit?65536:0)),e.onMat!==void 0&&(n=n&-131073|(e.onMat?131072:0)),e.z!==void 0&&(n=n&16777215|(e.z>0?ln(e.z):0)<<24),e.gain!==void 0&&(this._gain=e.gain),this._flags=n>>>0,this}clear(){return this.count=0,this._readsScene=!1,this}_next(){if(this.count===this._cap){let e=this._cap*2,n=new ArrayBuffer(e*I0);new Uint32Array(n).set(this._u),this._buf=n,this._f=new Float32Array(n),this._u=new Uint32Array(n),this._cap=e}return this.count++*Jr}_put(e,n,a,r,o,s,i,l,c=0,f=0){if(this._air&&this.skipAir)return-1;let u=this._next(),d=this._f,p=this._u;d[u]=n,d[u+1]=a,d[u+2]=r,d[u+3]=o,d[u+4]=s,d[u+5]=this._gain,d[u+6]=c,d[u+7]=f,p[u+8]=Vc(i,l),p[u+9]=(this._flags|e)>>>0;for(let x=10;x<Jr;x++)d[u+x]=0;return d[u+22]=this._on,d[u+24]=this._clear,(this._flags&65280)===512&&(this._readsScene=!0),u}veil(e,n,a,r,o,s=1,i=0,l=0){return this._veil(Pc,e,n,a,r,o,s,i,l)}veilRect(e,n,a,r,o,s=1,i=0,l=0){return this._veil(Bc,e+a/2,n+r/2,a/2,r/2,o,s,i,l)}plume(e,n,a,r,o,s,i,l=1,c=0,f=0,u=0,d=0){if(!(l>0)||!(o>0||s>0))return this;let p=this._veilRec(gs,e,n,a,r,i,l,u,d);if(p>=0){let x=this._f;x[p+18]=o,x[p+19]=s,x[p+20]=c,x[p+21]=f,x[p+25]!==x[p+25]&&(x[p+25]=Math.atan2(a-e,r-n))}return this}_veilRec(e,n,a,r,o,s,i,l,c){let f=this._vs,u=this._put(e,n,a,r,o,f[8],s,i,l,c+f[10]*997);if(u<0)return u;let d=this._f;return d[u+10]=f[0],d[u+11]=f[1],d[u+12]=f[2]+16*f[9],d[u+13]=f[3],d[u+14]=f[4],d[u+15]=f[5],d[u+16]=f[6],d[u+17]=f[7],d[u+23]=f[11],d[u+25]=f[12]!==f[12]&&e!==gs?0:f[12],u}_veil(e,n,a,r,o,s,i,l,c){return!(i>0)||!(r>0)||!(o>0)?this:(this._veilRec(e,n,a,r,o,s,i,l,c),this)}streak(e,n,a,r,o,s=1,i=0,l=0){if(!(s>0)||!(a>0)||!(r>0))return this;let c=this._put(Gc,e,n,a,r,this._ss[4],o,s,i|0,Math.floor(l));if(c<0)return this;let f=this._f,u=this._ss;return f[c+10]=u[0],f[c+11]=u[1],f[c+12]=u[2],f[c+13]=u[3],this}tri(e,n,a,r,o,s,i,l=1){return l>0&&this._put($r,e,n,a,r,0,i,l,o,s),this}quad(e,n,a,r,o,s,i,l,c,f=1){return f<=0?this:(this._put($r,e,n,a,r,0,c,f,o,s),this._put($r,e,n,o,s,0,c,f,i,l),this)}poly(e,n,a=1,r=e.length>>1){if(a<=0||r<3)return this;let o=e[0],s=e[1];for(let i=1;i+1<r;i++)this._put($r,o,s,e[i*2],e[i*2+1],0,n,a,e[i*2+2],e[i*2+3]);return this}band(e,n,a,r,o,s,i,l=1){let c=a-e,f=r-n,u=Math.sqrt(c*c+f*f);if(l<=0||u<1e-6)return this;let d=-f/u,p=c/u,x=o*.5,I=s*.5;return this.quad(e+d*x,n+p*x,a+d*I,r+p*I,a-d*I,r-p*I,e-d*x,n-p*x,i,l)}ring(e,n,a,r,o,s=1,i=1){return s>0&&a>0&&r>0&&this._put(Dc,e,n,a,r,0,o,s,i>0?i:1,0),this}star(e,n,a,r,o=1,s=1){if(!(o>0))return this;let i=Math.floor(e),l=Math.floor(n),c=s>=2?2:1,f=Math.max(0,Math.round(a));if(this.rect(i,l,c,c,r,o),f<1)return this;let u=Math.ceil(f/2),d=f-u;if(this.rect(i-u,l,u,c,r,o).rect(i+c,l,u,c,r,o),this.rect(i,l-u,c,u,r,o).rect(i,l+c,c,u,r,o),d>0){let p=o*.5;this.rect(i-f,l,d,c,r,p).rect(i+c+u,l,d,c,r,p),this.rect(i,l-f,c,d,r,p).rect(i,l+c+u,c,d,r,p)}return this}ellipse(e,n,a,r,o,s=1){return a>0&&r>0?this.ring(e,n,a,a,o,s,r/a):this}glow(e,n,a,r,o=1,s=2){return a>0&&o>0&&this._put(Cc,e,n,a,s,0,r,o),this}rect(e,n,a,r,o,s=1){return a<0&&(e+=a,a=-a),r<0&&(n+=r,r=-r),a>0&&r>0&&s>0&&this._put(ei,e,n,e+a,n+r,0,o,s),this}line(e,n,a,r,o,s,i=1){if(i<=0)return this;if(o<1.5){let l=a-e,c=r-n;if(Math.abs(l)>=Math.abs(c)?l<0:c<0){let f=e;e=a,a=f,f=n,n=r,r=f}this._put(Ms,e,n,a,r,0,s,i)}else this._put(Ms,e,n,a,r,o*.5,s,i);return this}circle(e,n,a,r,o=1){return o<=0?this:a<.75?this.point(e,n,1,r,o):(this._put(ws,e,n,a,0,0,r,o),this)}point(e,n,a,r,o=1){if(o<=0)return this;let s=a<1?1:Math.round(a),i=Math.floor(e-(s-1)*.5),l=Math.floor(n-(s-1)*.5);return this._put(ei,i,l,i+s,l+s,0,r,o),this}pixel(e,n,a,r=1){return this.point(e,n,1,a,r)}points(e,n){if(this._air&&this.skipAir)return this;let a=this._flags,r=this._gain;for(let o=0,s=0;o<n;o++,s+=Hc){let i=e[s+4];if(!(i>0))continue;let l=this._next(),c=this._f,f=this._u,u=e[s+2],d=ei;if(e[s+5]>=.5&&u*.5>=.75)d=ws,c[l]=e[s],c[l+1]=e[s+1],c[l+2]=u*.5,c[l+3]=0;else{let p=e[s+5]>=.5||u<1?1:Math.round(u),x=(p-1)*.5,I=Math.floor(e[s]-x),b=Math.floor(e[s+1]-x);c[l]=I,c[l+1]=b,c[l+2]=I+p,c[l+3]=b+p}c[l+4]=0,c[l+5]=r,c[l+6]=0,c[l+7]=0,f[l+8]=Vc(e[s+3]|0,i),f[l+9]=(a|d)>>>0;for(let p=10;p<Jr;p++)c[l+p]=0;c[l+22]=this._on,c[l+24]=this._clear,(a&65280)===512&&(this._readsScene=!0)}return this}init(e,n){this._gl=e,this._bufW=n.width,this._bufH=n.height;let a=this._prog=Ee(e,Wc,Kc,"fx");e.useProgram(a.program),e.uniform1i(a.loc.u_aux,0),e.uniform1i(a.loc.u_sun,1),e.uniform1i(a.loc.u_giTex,2),e.uniform1i(a.loc.u_darkMap,3),e.uniform1i(a.loc.u_scene,4),e.uniform1i(a.loc.u_mat,5),e.uniform1i(a.loc.u_matTab,6),this._dummy=Ze(e,{width:1,height:1,data:new Uint8Array(4)}),e.uniform2f(a.loc.u_bufSize,n.width,n.height),e.uniform2f(a.loc.u_invBuf,1/n.width,1/n.height),this._vao=e.createVertexArray(),this._vbo=e.createBuffer(),e.bindVertexArray(this._vao),e.bindBuffer(e.ARRAY_BUFFER,this._vbo),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,4,e.FLOAT,!1,I0,0),e.vertexAttribDivisor(0,1),e.enableVertexAttribArray(1),e.vertexAttribPointer(1,4,e.FLOAT,!1,I0,16),e.vertexAttribDivisor(1,1),e.enableVertexAttribArray(2),e.vertexAttribPointer(2,4,e.UNSIGNED_BYTE,!0,I0,32),e.vertexAttribDivisor(2,1),e.enableVertexAttribArray(3),e.vertexAttribIPointer(3,4,e.UNSIGNED_BYTE,I0,36),e.vertexAttribDivisor(3,1),e.enableVertexAttribArray(4),e.vertexAttribPointer(4,4,e.FLOAT,!1,I0,40),e.vertexAttribDivisor(4,1),e.enableVertexAttribArray(5),e.vertexAttribPointer(5,4,e.FLOAT,!1,I0,56),e.vertexAttribDivisor(5,1),e.enableVertexAttribArray(6),e.vertexAttribPointer(6,4,e.FLOAT,!1,I0,72),e.vertexAttribDivisor(6,1),e.enableVertexAttribArray(7),e.vertexAttribPointer(7,4,e.FLOAT,!1,I0,88),e.vertexAttribDivisor(7,1),e.bindVertexArray(null),e.bindBuffer(e.ARRAY_BUFFER,null)}flush(e,n,a){let r=this._gl,o=this.count,s=this._prog;if(this.lastCount=o,!r||!s||o===0)return 0;let i=this._readsScene?this._copyScene(r,e):null;e.bind(),r.enable(r.BLEND),r.blendFunc(r.ONE,r.ONE_MINUS_SRC_ALPHA),r.colorMask(!0,!0,!0,!1),r.useProgram(s.program),r.activeTexture(r.TEXTURE0),r.bindTexture(r.TEXTURE_2D,n.gAux),r.activeTexture(r.TEXTURE1),r.bindTexture(r.TEXTURE_2D,n.sun),r.activeTexture(r.TEXTURE2),r.bindTexture(r.TEXTURE_2D,n.gi),r.uniform2f(s.loc.u_origin,a.camI[0]-1,a.camI[1]-1),r.uniform2f(s.loc.u_camF,a.camF[0],a.camF[1]),r.uniform3fv(s.loc.u_ambient,a.ambNear),r.uniform3fv(s.loc.u_sunColor,a.sunColor),r.uniform4fv(s.loc.u_gi,a.gi),r.uniform1f(s.loc.u_giRange,n.giRange|0);let l=n.dark;return l&&l.tex?(r.activeTexture(r.TEXTURE3),r.bindTexture(r.TEXTURE_2D,l.tex),r.uniform4fv(s.loc.u_dark,l.u),r.uniform4fv(s.loc.u_darkRect,l.rect)):r.uniform4f(s.loc.u_dark,0,0,1,0),r.activeTexture(r.TEXTURE4),r.bindTexture(r.TEXTURE_2D,i||this._dummy),r.activeTexture(r.TEXTURE5),r.bindTexture(r.TEXTURE_2D,n.gMat||this._dummy),r.activeTexture(r.TEXTURE6),r.bindTexture(r.TEXTURE_2D,n.matTab||this._dummy),r.activeTexture(r.TEXTURE0),r.bindVertexArray(this._vao),r.bindBuffer(r.ARRAY_BUFFER,this._vbo),r.bufferData(r.ARRAY_BUFFER,this._cap*I0,r.STREAM_DRAW),r.bufferSubData(r.ARRAY_BUFFER,0,this._u,0,o*Jr),r.drawArraysInstanced(r.TRIANGLE_STRIP,0,4,o),r.bindVertexArray(null),r.colorMask(!0,!0,!0,!0),r.disable(r.BLEND),o}_copyScene(e,n){let a=this._sceneCopy;if(!a||a.width!==n.width||a.height!==n.height){a&&a.dispose(),e.bindFramebuffer(e.FRAMEBUFFER,n.fbo);let r=e.getFramebufferAttachmentParameter(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.FRAMEBUFFER_ATTACHMENT_COMPONENT_TYPE),o=e.getFramebufferAttachmentParameter(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.FRAMEBUFFER_ATTACHMENT_RED_SIZE),s=r===e.FLOAT?o>16?{internalFormat:e.RGBA32F,format:e.RGBA,type:e.FLOAT}:{internalFormat:e.RGBA16F,format:e.RGBA,type:e.HALF_FLOAT}:{internalFormat:e.RGBA8,format:e.RGBA,type:e.UNSIGNED_BYTE};a=this._sceneCopy=pe(e,{width:n.width,height:n.height,attachments:[s]})}return e.bindFramebuffer(e.READ_FRAMEBUFFER,n.fbo),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,a.fbo),e.blitFramebuffer(0,0,n.width,n.height,0,0,n.width,n.height,e.COLOR_BUFFER_BIT,e.NEAREST),e.bindFramebuffer(e.FRAMEBUFFER,null),a.tex[0]}dispose(){let e=this._gl;e&&(this._sceneCopy&&(this._sceneCopy.dispose(),this._sceneCopy=null),this._dummy&&(e.deleteTexture(this._dummy),this._dummy=null),this._prog&&e.deleteProgram(this._prog.program),this._vao&&e.deleteVertexArray(this._vao),this._vbo&&e.deleteBuffer(this._vbo),this._prog=null,this._vao=null,this._vbo=null,this._gl=null)}}});var $c,_s,Jc,Zc,Qc,tf=Ve(()=>{E0();$c=`${Ln}
${S0}
${pa}
${ea}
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
`,_s=Object.freeze({albedo:1,depth:2,normal:3,emissive:4,occluder:5,scene:6,sun:7,gi:8,shafts:9,linear:10,lightHatch:11,lightStops:12,shadow:13,material:14,occlusion:15}),Jc=9,Zc=3,Qc=`${Ln}
${S0}
${ea}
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
`});function ef(t,e,n){let a=n.width,r=n.height,o=pe(t,{width:a,height:r,attachments:[{filter:t.LINEAR}]}),s=pe(t,{width:a,height:r,attachments:[{filter:t.LINEAR}]}),i=Ee(t,Ge,$c,"grade"),l=i.loc;t.useProgram(i.program),t.uniform1i(l.u_hdr,0),t.uniform1i(l.u_bloom,1),t.uniform1i(l.u_aux,2),t.uniform1i(l.u_palA,3),t.uniform1i(l.u_palB,4),t.uniform1i(l.u_lutA,5),t.uniform1i(l.u_lutB,6),t.uniform1i(l.u_albedo,7),t.uniform2f(l.u_invBuf,1/a,1/r);let c=Ee(t,Ge,Qc,"debugview"),f=c.loc;t.useProgram(c.program),t.uniform1i(f.u_albedo,0),t.uniform1i(f.u_aux,1),t.uniform1i(f.u_tex,2),t.uniform2f(f.u_invBuf,1/a,1/r);let u=Ze(t,{width:1,height:1,depth:1,data:new Uint8Array([0,0,0,255])}),d=Ze(t,{width:1,height:1,data:new Uint8Array([0,0,0,255])}),p=new Float32Array(4),x=new Float32Array(1),I=new Float32Array(4),b=new Float32Array(4),w=new Float32Array(4),S=new Map,m=new Set;function h(y){if(y==null)return null;let L=S.get(y);if(L!==void 0)return L;let D=us(y);if(!D)return m.has(y)||(m.add(y),console.warn(`[lut] palette "${String(y)}" is not registered \u2014 passing colours through`)),null;let R=D.size,W={lut:Ze(t,{width:R,height:R,depth:R,data:D.data}),pal:Ze(t,{width:256,height:1,data:D.palette}),size:R,buildMs:D.buildMs};return S.set(y,W),t.bindTexture(t.TEXTURE_3D,null),t.bindTexture(t.TEXTURE_2D,null),W}function M(y,L){t.uniform1fv(y.u_clsZ,L.z),t.uniform1i(y.u_clsWorld,L.world),t.uniform1i(y.u_clsSky,L.sky),t.uniform1i(y.u_clsCount,L.count)}return{target:o,scratch:s,get texture(){return o.tex[0]},resolve:h,render(y,L,D,R,W,X,K=o,B=null){let H=X?h(R.palette):null,et=H&&R.opts[1]>0?h(R.paletteB):null;K.bind(),t.disable(t.BLEND),t.useProgram(i.program),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,y),t.activeTexture(t.TEXTURE1),t.bindTexture(t.TEXTURE_2D,L),t.activeTexture(t.TEXTURE2),t.bindTexture(t.TEXTURE_2D,D),t.activeTexture(t.TEXTURE3),t.bindTexture(t.TEXTURE_2D,H?H.pal:d),t.activeTexture(t.TEXTURE4),t.bindTexture(t.TEXTURE_2D,et?et.pal:d),t.activeTexture(t.TEXTURE5),t.bindTexture(t.TEXTURE_3D,H?H.lut:u),t.activeTexture(t.TEXTURE6),t.bindTexture(t.TEXTURE_3D,et?et.lut:u),t.activeTexture(t.TEXTURE7),t.bindTexture(t.TEXTURE_2D,B||d),b[0]=B&&R.land?R.land[0]:0,b[1]=R.land?R.land[1]:0,b[2]=R.land?R.land[2]:0,t.uniform4fv(l.u_land,b),t.uniform4fv(l.u_grade,R.grade),t.uniform3fv(l.u_tint,R.tint),p[0]=R.opts[0],p[1]=R.opts[1],p[2]=H?et?2:1:0,p[3]=R.opts[3],t.uniform4fv(l.u_opts,p);let $=R.post;return I[0]=$?$[0]:0,I[1]=$?$[1]:R.grade[3],I[2]=R.frame?R.frame[3]:0,R.ctx&&R.ctx.bloomQuantized&&(I[0]=0),I[3]=R.ptQ?1:0,t.uniform4fv(l.u_post,I),t.uniform2iv(l.u_clsAnchor,W.anchor),M(l,W),t.bindVertexArray(null),t.drawArrays(t.TRIANGLES,0,3),t.activeTexture(t.TEXTURE5),t.bindTexture(t.TEXTURE_3D,null),t.activeTexture(t.TEXTURE6),t.bindTexture(t.TEXTURE_3D,null),K.tex[0]},renderDebug(y,L,D,R,W,X=1,K=o){return K.bind(),t.disable(t.BLEND),t.useProgram(c.program),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,L),t.activeTexture(t.TEXTURE1),t.bindTexture(t.TEXTURE_2D,D),t.activeTexture(t.TEXTURE2),t.bindTexture(t.TEXTURE_2D,R),t.uniform1i(f.u_view,_s[y]||_s.linear),x[0]=X,t.uniform1fv(f.u_gain,x),w[0]=1,w[1]=Jc,w[2]=Zc,t.uniform4fv(f.u_lview,w),M(f,W),t.bindVertexArray(null),t.drawArrays(t.TRIANGLES,0,3),K.tex[0]},dispose(){o.dispose(),s.dispose(),t.deleteProgram(i.program),t.deleteProgram(c.program),t.deleteTexture(u),t.deleteTexture(d);for(let y of S.values())y&&(t.deleteTexture(y.lut),t.deleteTexture(y.pal));S.clear()}}}var nf=Ve(()=>{Kn();tf();lr()});function cr(t,e){let n=t&&t.loop>0?+t.loop:0;return n>0&&e>0?n/Math.max(1,Math.round(n/e)):e}function vs(t={}){let e=Math.PI/180,n=Me(t.unit),a=(t.azimuth??110)*e,r=Math.min(90,Math.max(0,t.elevation??45)),o=r*e,s=!!t.behind,i=Math.sin(o),l=Math.cos(o),c=m=>Math.round(m*1e6)/1e6+0,f=[c(-Math.cos(a)),c(Math.sin(a))],u=t.color?[t.color[0],t.color[1],t.color[2]]:null,d=t.intensity??1,p=i>.001?Math.min(3,l/i):3,x=t.face!==void 0?Math.min(1,Math.max(0,t.face)):rf(r,s),I=s?.9:.6+.35*l,b=t.length??n.len(90)*p*(s?1.5:1),w=t.caster??Math.min(n.len(48),t.length!==void 0?t.length*48/90:n.len(48)*Math.max(.25,p)),S={sun:{enabled:!0,dir:f,face:c(x),wrap:c(I),shadowLength:c(b),cast:{dist:c(Math.min(2*n.len(160),(t.length??n.len(160))*Math.max(.25,p))),casterDist:c(Math.max(0,w)),casterThrow:c(Math.max(0,t.throw??Math.max(.25,p))),actorDist:c(t.actor??n.len(24)*Math.min(1,Math.max(.75,p)))}}};return u&&(S.sun.color=u),t.intensity!==void 0&&(S.sun.intensity=d),s&&(S.rim={plane:!0,dir:f,gain:c(1.2*d),width:2},u&&(S.rim.color=u)),S}function rf(t=45,e=!1){let n=Math.sin(Math.min(90,Math.max(0,t))*(Math.PI/180));return e?.3+.15*n:.35+.65*n}function ks(t){if(!t||!t.palette)return"";let e=t.lights?+t.lights.dither:NaN,n=t.grade?+t.grade.dither:NaN,a=[];return e>Y0.lights&&a.push(`lights.dither ${e} is over ${Y0.lights}`),n>Y0.grade&&a.push(`grade.dither ${n} is over ${Y0.grade}`),a.length?`dither: ${a.join(" and ")} with a palette set: the seam between two palette entries becomes a stipple of single px across every lit surface. Keep lights.dither \u2264 ${Y0.lights} and grade.dither \u2264 ${Y0.grade}; steps round a lamp are cured by ramps that hold the lamp-lit tones and by lights.wobble 0.1\u20130.4, not by a wider dither.`:""}var af,j0,Y0,wa=Ve(()=>{ee();af=Object.freeze([["palette","null","registered palette name or a STABLE colour array; null = no snap","24\u201396 colours as hue ramps"],["paletteB / paletteMix","null / 0","second palette and cross-fade 0..1",""],["grade.exposure","1","multiplies the lit image before the shoulder","0.8\u20131.2"],["grade.contrast","1","contrast about 0.5 (sRGB)","0.9\u20131.1"],["grade.saturation","1","0 = grey","0.75\u20131.1"],["grade.tint","[1,1,1]","multiplies the image (keep ~neutral: tint shifts every material)",""],["grade.shoulder","0.6","identity below, soft roll-off to 1 above","0.5\u20130.8"],["grade.dither","0.03","width of the dithered seam between two palette entries (0 hard, 1 full ordered gradient); wide dither reads as a checker at 1\xD7. Past 0.06 with a palette set the renderer says so once (ditherNotice)","0\u20130.06"],["grade.ditherFar","0","the same behind the play plane [bg]","0"],["grade.bands","0","> 0: light quantised to that many perceptual bands before shading","0"],["sky.top / sky.bottom","[.03,.03,.03] / [.05,.05,.05]","sky gradient (unlit; \xD7 sky.gain) [bg]",""],["sky.gain","1","sky brightness [bg]","0.5\u20131.5"],["sky.glow {x,y,radius,color}",".5, .1, .6, black","glow blob (x, y view fractions; radius of the view height) [bg]","radius 0.45\u20130.6"],["sky.glow {levels,dither,radiusY,ramp}","3 when sky.glow is given, else 0; 0.2, = radius, \u2013","the glow as 1\u20134 FLAT levels, layer-anchored dither, ellipse, colour per level [bg]. levels > 0 REBUILDS the gradient px the sky pass wrote (z 1.0) from these numbers; a px whose albedo is not that gradient (a painted sky layer, a kit drawn on the sky plane) keeps it, so a sky you painted whole needs no sky.glow block (or levels 0)","levels 3, dither 0.2"],["well {x, y?, parallax}","\u2013, \u2013, 0.25","anchor the glow / shaft source in FAR-LAYER px (y for scenes that scroll vertically) [bg]",""],["ambient.near / ambient.far","[.3,.3,.3] / [.4,.4,.4]","fill at z = FRONT \u2192 at the last background band","near 0.05\u20130.3, far 0.1\u20130.45"],["ambient.bg1 / bg2 / bg3","\u2013","a background band's own constant ambient [bg]",""],["ambient.ceiling","\u2013 (silent)","true, or the share of the key the fill must stay under (0.5): ONE console line per scene when ambient.near is past it \u2014 the key = the sun + the strongest light of the frame; past half of it lit and shaded sides sit under a stop apart (flat light). stats.ambientCeiling holds fill / key for every env, asked or not","true while lighting a scene"],["ambient.form","0","the fill comes from the sky: a facet facing up gets (1 + form) of it, one facing down (1 \u2212 form). The form a mass keeps where no key reaches (in shade, and behind the play plane where the GI is one constant) [rigid]","0.4\u20130.7 with relief normals"],["fgLight","0.1","share of key / GI the framing foreground (z < frameZ) gets","0\u20130.2"],["sun.enabled","true","key light on",""],["sun.dir","[0.35, 0.94]","direction the light TRAVELS (x right, y down)","mostly down"],["sun.color / sun.intensity","white / 1 (0.6 without a sun block)","key light","intensity 0\u20131.6"],["sun.wrap","0.6","normal wrap of the key (face + wrap\xB7N\xB7L)","0.3\u20130.9; relief 0.9\u20131"],["sun.face","1","share of the key a CAMERA-FACING px gets (flat normal); a facet tilted away gets face \xD7 nz. < 1 = tops, ledges and lit flanks carry the key, faces sit in half light (high suns). FIGURES TAKE IT TOO: a flat-drawn mover is all camera-facing px, so every px of it gets exactly face \xD7 the key (one tone per colour, never a split) and it sits in the same half light as the walls round it. A figure whose ramp was picked for the full key reads a step dark under face < 1: lift it with env.actorLight, or pass keyLight({ face: 1 })","noon 0.35\u20130.5; 1 elsewhere"],["sun.shadowLength / softness / bias / slack / maxDist","90 / .5 / .012 / .75 / 48","depth-offset shadows (shadowLength and maxDist are px that scale with the frame)",""],["sun.casterMin / casterClamp / farFade / shadowStrength",".24 / Z.HERO / [WALL+.015, bgStart] / 1","who casts; receivers fade before the background",""],["sun.cast {dist, floor, floorFar, near, spread, soak, topDist}","160, .2, .55, [40,88], .06, [2.5,6], = dist","play-plane cast shadow (umbra floor, steps by distance; spread = the half-tone band at a shadow's edge, 2 \xD7 spread \xD7 distance px wide and drawn from where that is a whole px: within 0.5 / spread px of its caster a shadow is crisp, so a short one is all umbra; spread 0 = crisp at any distance)","floor 0.18\u20130.25, floorFar ~0.55"],["sun.cookie {scale, contrast, speed, coverage, softness, wind, fps, far}","140, 0 (off), 0, .55, .5, [1,.25], 12, 0","dappled light patches (contrast > 0 turns them on; speed > 0 makes the scene boil)","contrast \u2264 0.3, speed 0"],["sun.cookie {kind, aspect, farAspect}","'dapple', 1.5, 3","kind 'cloud' = CLOUD SHADOW, the key that is SEEN to move: a few large masses (scale px wide, scale / aspect tall) in two flat levels (umbra + a half-tone band `softness` wide) that TRANSLATE by whole px (wind \xD7 speed), so a shadow slides and nothing boils. Evaluated at the px's own layer position: with `far` > 0 the planes behind show it too (each at its own scale and speed \xD7 its parallax, squashed by farAspect: shadows lying on a sea, a plain), moving in time only, never with the camera [bg, rigid]. The dapple (default) is leaf light: it morphs, and at contrast < 0.3 its drift changes a few px in a hundred. stats.key.cloud says which","contrast 0.3\u20130.45, scale 200\u2013300, speed 4\u201310, far 0.5\u20130.8"],["sun.cast {casterDist, self}","48, true","FORM CASTERS: a play-plane solid painted with occ OCC_CAST (176; gfx/pixelbuf.js) keeps its own light \u2014 the key never shades it with its own body \u2014 and throws its shadow at most casterDist px: nothing more than casterDist px from a form caster is shaded by it, on the ground or on another form caster. casterDist is ONE length for every form caster of the frame, the CAP: under it each caster throws as far as its own body runs along the light (the casterThrow row), so a low prop's shadow is as long as the prop is tall and only a mass taller than the cap reaches it. keyLight() writes the cap from the elevation (48 up to 45\xB0, 28 at 60\xB0, 13 at 75\xB0, never under 12; its `caster` option sets it outright). A thing whose shadow must be longer than the cap, or lie apart from its body, leaves the per-frame cast: a thin thing held off the ground (a rail, a bar on posts) is painted occ 0 with contact shade (paint/rimbake.js bakeOcclusion), a standing mass gets its own baked cast (bakeCast with its `length` and `perByte`). For a mass with its own normals over what it shades (a hull, an envelope, a tank, a boulder); ground and ledges stay occ 255. self false = every solid is a form caster. A low sun with occ 255 masses otherwise puts each mass and everything `dist` px behind it in umbra","casterDist 12\u201364"],["sun.cast.casterThrow","1 (0 with a casterDist of your own)","px of shadow a FORM CASTER throws per px of its OWN BODY along the light, up to casterDist. The cast reads a silhouette, so the body behind the face that looks at a receiver stands for the caster's height: a bar 2 px thick throws 2 px \xD7 casterThrow, a prop 9 px tall 9 px \xD7 casterThrow, a tall mass the whole casterDist, and a rounded body a rounded shadow. An upright throws from its FOOT by the body straight above it: a pole 2 px thick under a side key throws a line as long as it is tall \xD7 casterThrow from its foot (beside its length only its thickness \xD7 casterThrow). keyLight() writes cot(elevation), 0.25 \u2026 3 (1.28 at 38\xB0, 1 at 45\xB0, 0.58 at 60\xB0; its `throw` option sets it outright). A COVER is exempt: an awning, a porch roof, a roof over an open side painted occ OCC_COVER (192; gfx/pixelbuf.js) shades everything within casterDist px down-light of it however thin it is. 0 = no such limit for any form caster, and that is what an env gets that sets casterDist itself and no casterThrow (the length it names is thrown by every form caster). Not applied with self false","0.25\u20133; 0 for the plain sweep"],["sun.cast.actorDist","\u2013 (no cap of its own)","px a MOVER throws its shadow: every px the frame drew that is not the play layer's own (a figure, a carried prop, a Batch platform). Caps the depth-offset shadow (a figure onto the wall behind it) and the cast march (a Batch solid) alike; the scene's own relief keeps shadowLength / maxDist / cast.dist. keyLight() sets it (24 px \xD7 the frame unit, less under a high key), so a low key that runs the scene's shadows long leaves a figure a short one. Needs the play layer's caster map (the renderer builds it for every scene)","12\u201332 \xD7 the frame unit"],["sun.farShadowAir","1","share of the shafts and area pools (env.areas) that still lands on a background px in FULL baked key shade (needs sun.farShadow). They are added after the key, so at 1 they lift a baked shade back to the plane's mid value [bg, rigid]","0.2\u20130.5"],["fog.keepShade","0","share of the haze taken off a background px in FULL baked key shade (needs sun.farShadow; mark door voids, deep undersides, the lee of a mass with paintKeyShade / castKeyShade): the darks of a far plane survive a daylight haze [bg, rigid]","0.4\u20130.7"],["rim {plane, minThick}","false, 10","the rim as a LIT PLANE (plane: true \u2014 ask for this one): an edge that faces the light along x is round(width \xD7 |dir.x|) px wide, one that faces it along y round(width \xD7 |dir.y|) (width default 2 here: 2 px where the edge faces the key squarely, 1 where it grazes it), and only a mass at least minThick px thick, into the mass and along the edge, takes it: posts, poles, crate lips, ropes, nets and grass keep their own colour. The foreground takes none unless fg is given (true / 'all'). solid defaults to 0.3; undithered and under the bloom threshold like the line. stats.key.rim = 3","width 2, minThick 8\u201314, gain 1\u20132.5"],["sun.farWell / farWellRange","0 / [.05,.35]","farWell > 0 WITH env.shafts: background layers get the key only where the frozen shaft haze amount passes farWellRange (the well). 0 = the key reaches every far layer. Without a shafts block the gate is off (a warning says so); a well with no visible haze = shafts.intensity 0 [bg]","0; 1 with a well"],["sun.farShadow","\u2013 (off)","key share left in a baked KEY SHADE behind the play plane: on background layers the occ byte becomes how deep a px sits in the key's shadow (paint/surface.js castKeyShade, paintKeyShade). The px keeps its relief and the fill, so the shaded part stays a form [bg, rigid]","0.1\u20130.25"],["litClamp","0.7","the brightest channel a non-emissive px reaches (the colour is scaled down whole, hue kept): keeps lit surfaces under the hot palette entries. White under a warm SUN needs 1\u20131.1, or it stops at a light grey and snaps to whatever pale entry is nearest; white under a warm LAMP is the lamp case (at 1\u20131.1 its pool sits near white and takes the ramp's own top steps)","0.42\u20130.7 lamps (on white 0.6\u20130.8); 1\u20131.1 sunlit white"],["warmCap {clamp, knee, ratio}","off (clamp .45, knee .6, ratio [1.15,1.6])","light whose r/g is in ratio stops at clamp through a shoulder",""],["emissiveGain","0.5","self-brightness of emissive pixels (albedo \xD7 emis \xD7 4 \xD7 gain)","0.25\u20131"],["gi.intensity","1","scale of the bounce / emitter light","0.6\u20131.4"],["gi.emissiveGain","1","how strongly emissive pixels light the scene","1\u20133 (small emitters need more)"],["gi.bgGain","0.3","emitters on background layers, relative",""],["gi.lightGain","0.35","addLight() disc gain",""],["gi.sky / gi.skyBelow","[0,0,0] / 1","skylight radiance and its share from below (world-space sky map)","outdoors 0.1\u20130.25; closed 0"],["gi.far","0.55","constant GI behind the play plane = sky \xD7 far [bg]",""],["gi.depthFalloff / normal / dirSign","2 / .7 / 1","GI behind the wall, normal response, direction sign",""],["gi.absorption / bounce / solidDepth / emitMin / opaqueAt / emitterOpacity / bgOpacity",".008 / 1 / 4 / .02 / .5 / .1 / 0","transport details (passes/gi.js)","solidDepth 6\u201312 in caves"],["gi.cadence / cadenceFrom / lowPool / edgeFade","2 / 0 / 1 / 0","perf knobs",""],["fog {near, far, density, start}","[.21]\xD73, [.52]\xD73, .825 (0 without a block), .46","depth fog behind the play plane only; the defaults give 24 / 48 / 70 % at z .68 / .80 / .92 [bg]","bg1 ~20\u201325 %, bg2 ~45 %, bg3 ~75 %"],["fog.hue","0","share of the material's own hue the fog colour takes on (its luma unchanged): a warm far mass in bright daylight stays warm and lighter instead of going to the fog's grey-blue [bg, rigid]","0.4\u20130.6 high-key daylight"],["fog.form","0","share of the key's MODELLING (lit facets brighter, shaded facets darker than a flat face) kept through the depth fog: the fog veils the body, the form stays [bg, rigid]","0.4\u20130.7 with relief normals behind"],["fog {heightFalloff, baseY, heightRange, mist, mistScale, mistSpeed, mistFps, emissiveCut}","0, view bottom, view height, 0, 90, 6, 10, 0","height fog, quantised mist (no drift when rigid), far emitters cut through [bg]","mist \u2264 0.05"],["shafts.enabled / mode / dir / origin","true when env.shafts is given, else off / auto / sun.dir / \u2013","god rays (parallel or radial); FROZEN per scene in scrolling scenes [bg]","parallel"],["shafts.color / intensity / gain","[1,1,1] / .75 / 1","haze colour and strength [bg]","intensity 0.3\u20131"],["shafts.sky","1","share of the haze added over SKY px (z 255). Over a painted sky the haze draws its own discs and arcs round the source: 0\u20130.2 keeps it on the far layers only [bg]","0\u20130.2 over a painted sky"],["shafts.decay / density / zNear / zFar / zFrame",".985 / 1.5 / .5 / .95 / .2","march reach and the volume's depth range [bg]","decay 0.96\u20130.99"],["shafts.occlusion / midOcclusion / softness / sourceDepth / farGain / glowWeight / skyLum",".4 / .15 / .4 / 20 / .9 / 1 / 0","volume definition [bg]",""],["shafts.source {x, y, radius, radiusY, power} / sources[\u22642]","sky.glow","bright source region; radiusY \u226B radius + power 2 = flat-topped column [bg]",""],["shafts.streak {scale|count, contrast, speed, parallax, sway, breathe}","{36, .26, 0, .1, 0, 0}","beam structure (frozen at t = 0 when rigid) [bg]","contrast \u2264 0.3"],["shafts.levels / levelTop","3 / .9","haze resolved to flat levels with binary beam edges at full res [bg]","levels 3"],["shafts.peak / peakNear / peakRange","1 / 1 / [.45,.95]","frozen-light resolve: mean vs brightest moment per layer pixel [bg]",""],["shafts.noise / motes / fps / anchor / overlay","0 / 0 / 12 / world / \u2013","dust variation along the beams, mote sparkle, beam animation steps per second (0 = continuous), what the half-res grid is locked to ('world' | 'screen'). overlay: 'far' breaks the rigid rule on purpose: only for seeing a rigid check fail [bg]",""],["bloom.enabled / threshold / knee / intensity","true / .95 / .5 / 1.6","glow source and strength","threshold 0.9\u20131.2, intensity 1\u20133"],["bloom.radius / halo / tight / emissive / sky / max / gain","10 / .1 / 1.4 / .8 / .1 / 6 / 1",'shape of the glow (a wide halo on small emitters draws a flat "soap bubble")',"radius 10, halo 0.1"],["bloom.quant / hyst / half / dither / ditherFar",".05 / .2 / 0 / 0 / 0","glow as flat levels with hysteresis (no flicker between palette steps)","quant 0.05"],["bloom.land / landGain / landMax",".85 / 4 / 1.5","share of the glow that lands on a surface as light on its material (\xD7 albedo \xD7 landGain, \u2264 landMax \xD7 the plain add): bricks round a lamp brighten in their own hue, joints stay dark. Sky, emitters: plain add. 0 = a flat veil (grey / violet discs over dark walls)","land .85; 0 only for a lens-glare look"],["bloom.glow {gain, radius, window, threshold, knee, points, step, stepDither}","{1.8, 8, 10, .02, .04, true, 0, 0}","a light's presence in the air: wide smooth halo round 'point' lights' emitters","gain \u2264 2, radius 6\u201310"],["lights.enabled / k","true / 3","analytic surface term of addLight kinds point / spark / glow / pools","k 2\u20134"],["lights.falloff / cutoff / steps",".55 / 2 / [[.635,1.1],[.32,.42],[.15,.15]]","u = e^(\u2212d / (falloff\xB7radius)) \u2192 value through steps; cut at cutoff\xB7radius",""],["lights.levels / fade","0 / .4","flat levels of the falloff (0 smooth, \u22121 three hard steps); fade end. Flat levels on a standing light = hard concentric discs","levels 0"],["lights.color / tint / tintNear","own / [1,1,1] / [1,1,1]","one colour for every point / spark light; multiplier; extra tint near the light",""],["lights.soak / shadow / free / normal / stride","28 / 6 / 3 / .3 / 2","occlusion march: soak = px a light fades over INSIDE the solid it touches; shadow = px over which it fades through OTHER solids (bigger = lighter shadows); free = px passed for free; normal = how much a surface facing the light gains (bumps, bevels, tilted blocks)","speckle: shadow 2, soak 40; figures by a lamp: shadow 12\u201316"],["lights.penumbra","0","soft occluder shadows: two more rays to the light's edges (\xB1 penumbra \xD7 distance) \u2014 the shadow of an occ 255 solid gets a half-tone band that widens away from it instead of a stepped hard wedge (3\xD7 the march cost of point / glow lights)","0.15\u20130.25 by shelves, beams, props"],["lights.shadowMin","0","least share of a point light that gets through other solids: the floor of every occluder shadow (an occ 255 figure by a lamp throws a readable shadow, not a black cone)","0.25\u20130.45"],["lights.dither / wobble / wobbleScale",".02 / .4 / 9","world-anchored dither seam and noise that bends the falloff contours (0 / 0 = the palette draws contour RINGS round every light). A dither past 0.02 stipples every lamp pool with single px: with a palette set the renderer says so once (ditherNotice); break rings with wobble and with ramps that hold the lamp-lit tones instead","dither \u2264 0.02, wobble 0.1\u20130.4"],["lights.breath / breathPeriod / arrive / budget",".02 / 4.2 / 9 / 12","slow swell of point lights; ticks to come on; lights shown in full (past it the furthest from the view centre fade: addLight({ important: true }) keeps one, the renderer names the faded ones once)","breath \u2264 0.03"],["loop","0 (off)","seamless-loop length in seconds: every time-driven period (lights.breathPeriod, shafts.streak.swayPeriod / breathePeriod) snaps to a divisor of it and every drift (fog.mistSpeed, sun.cookie.speed, shafts.streak.speed, shaft noise) stops. Time-driven fields otherwise: breath 4.2 s, sway 24 s, breathe 6.5 s","the clip length (films / GIF loops)"],["lights.spark {k, reach, lit, self, levels, dither, wobble}","{.5, 1.5, .12, .2, 3, .1, .35}","small carried light; weak on the HERO band (its carrier)","levels 3"],["lights.glow {k, reach}","{1, .6}","kind 'glow': own colour, lit scenes too",""],["lights.pool {enabled, k, reach, min, own, normal, levels, dither, wobble}","{true, 2.2, 1.8, .2, true, .55, 0, 0, = lights.wobble}","'plain' lights as pools of light in a dark scene","k 2\u20132.5"],["dark / darkGain","0 / 1","darkness of the play plane + foreground (\xD7 setDarkMap map)","0\u20130.95"],["darkAmbient","0.6","share of the fill that dims with darkness (rest = floor that keeps form)","0.6\u20130.85"],["darkFar / darkFarGain / darkFarRate","= dark / 1 / 3.5","constant darkness behind the play plane, eased per second [bg]",""],["toe","\u2013","[r,g,b] darkest lit tone (soft max) or [r,g,b,K] fading lift","K 5"],["toeAlbedo","\u2013","[gain, refLuma, low]: toe follows albedo (dark keeps form)","[0.3, 0.014, 0]"],["actorLight","\u2013","least light an actor-band pixel (HERO \u2026 ACTOR) receives","open-shade level"],["frame","\u2013","[r,g,b] or {color, z}: EVERY px nearer than z (default .18: NEAR and FORE) outputs this one flat colour \u2014 no light, bloom, dither or detail. A near layer that must show lit detail goes past z (or set z lower)","the palette's darkest ink; z .1\u2013.18"],["areas / areaGlow {color, gain, levels, spread, height}","\u2013 / {[.2,.2,.2], 1, [1,.55,.25], 1, 110}","columns of glow rising from world points, in each layer's own px [bg]",""],["areas[] {x, y, w, h, color, gain, shape, falloff, onMaterial, level}","\u2264 8; color / gain = areaGlow's, column, 1, 0, 1","one SPILL of light onto everything behind the play plane, placed in each layer's own px at the point's home camera (rigid: keep x, y fixed, e.g. a lamp's pivot, never its swinging bob). shape 'column' rises from (x, y); 'pool' is an ellipse w \xD7 h round it. gain multiplies areaGlow.gain; falloff = share kept per background band further back (wall 1, bg1 f, bg2 f\xB2, bg3 f\xB3, sky f\u2074); onMaterial = share that lands \xD7 the layer's albedo (sky px: plain); level 0..1 is held to 8 steps (a lamp that kindles) [bg]","pool w 80\u2013160; falloff 0.6\u20130.8; onMaterial 0.5\u20131"],["areaGlow.wobble","0.25","how far a layer-anchored noise bends the edge of a 'pool' spill (0 = clean ellipses) [bg, rigid]","0.15\u20130.3"],["rim {dir, width, color, gain, emissive, glow, fg}","\u2013 (off); sun.dir, 1, sun.color, 1, 0, 0, true","light from BEHIND on silhouette edges: a play-plane or foreground px whose neighbour toward the light (dir = the way the light TRAVELS, snapped to 8 ways; 1\u20134 px) is a background layer or the sky adds albedo \xD7 color \xD7 gain. emissive / glow: + that share of the neighbour's own emissive light / of the area glow there (light bleeding through). fg false = play plane only. With env.frame the flat band takes the rim too. Receivers are never behind the play plane","gain 0.4\u20131.5, width 1; glow \u2264 1"],["rim {line, solid, bloom}","false, 0.5, false","the rim as ONE UNBROKEN LINE (line: true; also on when solid or bloom is given; off by default: an env with only rim {width, color, gain} gets the plain albedo \xD7 color \xD7 gain rim): the share `solid` of it is the light's own colour whatever the albedo under it (an ink outline or a flat black frame px takes it too; albedo alone leaves a dotted edge), a rim px is never dithered by the grade, and it stops just under bloom.threshold, so gain is free of the bloom (bloom true = let it glow; a blooming rim slides its halo over the planes behind). Without line = albedo \xD7 color \xD7 gain only, dithered: a dotted edge wherever the edge px is dark. fg 'all' = a foreground px takes the rim against the play plane too (rope coils, caps of a fore frame in front of a lit deck), not only against the background. A rim for the planes BEHIND the play plane is baked: paint/rimbake.js bakeRim","solid 0.4\u20130.8; gain 1\u20133"],["fog.layers {bg1, bg2, bg3: {density, amount, color}}","\u2013 (the one fog curve)","a background band's own fog: density = fog.density for that band, or amount = its fog share 0..1 outright; color = one flat fog colour for it (else fog.near \u2192 fog.far). One haze step per plane [bg, rigid]","amount .2 / .45 / .7"],["occlusion {fill, key}","0.6, 0.3","how far a px's baked ao byte (paint/rimbake.js bakeOcclusion: contact and crevice darkening from the forms, on any plane) dims the fill and the key (and lamps). 0, 0 = the ao byte is ignored [rigid: a constant of the layer's own px]","fill 0.4\u20130.8, key 0.2\u20130.4"],["dof {focus, range, strength}","\u2013 (off); the middle of the play band, its half depth + .02, 0.6","depth of field on the play band and foreground ONLY: a px mixes toward the mean of its 3 \xD7 3 neighbours of the same scroll layer by strength \xD7 how far its z lies outside focus \xB1 range (full at 2 \xD7 range). Only out-of-focus px of the same layer are tapped: silhouettes stay crisp; background softness is baked into the layers, never blurred here","strength 0.4\u20130.8"]]);j0=(t,e)=>t&&t.loop>0?0:e;Y0=Object.freeze({lights:.02,grade:.06})});var of,sf,lf=Ve(()=>{E0();of=`#version 300 es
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
`,sf=`${Ln}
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
`});var As,Ca,ga,Qr,Ts=Ve(()=>{Kn();lf();As=13,Ca=As*4,ga=1024,Qr=class{constructor(e,n,a=1024){this.width=e,this.height=n,this._cap=a,this._buf=new ArrayBuffer(a*Ca),this._f=new Float32Array(this._buf),this._u=new Uint32Array(this._buf),this.count=0,this.lastCount=0,this._cx0=0,this._cy0=0,this._cx1=e,this._cy1=n,this._atlasH=256,this._atlas=new Uint8Array(ga*this._atlasH),this._entries=new WeakMap,this._shelfX=0,this._shelfY=0,this._shelfH=0,this._dirty=!0,this._warnedFull=!1,this._gl=null,this._prog=null,this._vao=null,this._vbo=null,this._tex=null,this._texH=0,this.target=null}clear(){return this.count=0,this.unclip(),this}_next(){if(this.count===this._cap){let e=this._cap*2,n=new ArrayBuffer(e*Ca);new Uint32Array(n).set(this._u),this._buf=n,this._f=new Float32Array(n),this._u=new Uint32Array(n),this._cap=e}return this.count++*As}_put(e,n,a,r,o,s,i,l,c){let f=this._next(),u=this._f;u[f]=e,u[f+1]=n,u[f+2]=a,u[f+3]=r,u[f+4]=o,u[f+5]=s,u[f+6]=i,u[f+7]=0,u[f+8]=this._cx0,u[f+9]=this._cy0,u[f+10]=this._cx1,u[f+11]=this._cy1;let d=c<=0?0:c>=1?255:c*255+.5|0;this._u[f+12]=(l>>16&255|l&65280|(l&255)<<16|d<<24)>>>0}rect(e,n,a,r,o,s=1){a<0&&(e+=a,a=-a),r<0&&(n+=r,r=-r);let i=Math.round(e),l=Math.round(n),c=Math.round(e+a),f=Math.round(n+r);return c>i&&f>l&&s>0&&this._put(i,l,c-i,f-l,0,0,0,o,s),this}px(e,n,a,r=1){return r>0&&this._put(Math.round(e),Math.round(n),1,1,0,0,0,a,r),this}bitmap(e,n,a,r,o,s,i=1,l=1){if(!e||i<=0||n<=0||a<=0)return this;let c=this._entries.get(e);if((!c||c.w!==n||c.h!==a)&&(c=this._add(e,n,a),!c))return this;let f=l<1?1:Math.round(l);return this._put(Math.round(r),Math.round(o),n*f,a*f,c.x,c.y,f,s,i),this}clip(e,n,a,r){return this._cx0=Math.round(e),this._cy0=Math.round(n),this._cx1=Math.round(e+a),this._cy1=Math.round(n+r),this}unclip(){return this._cx0=0,this._cy0=0,this._cx1=this.width,this._cy1=this.height,this}invalidate(e){let n=this._entries.get(e);return n&&this._copy(e,n),this}_add(e,n,a){if(n>ga||e.length<n*a)return console.warn("[ui] bitmap too large or shorter than w*h \u2014 skipped"),null;for(this._shelfX+n>ga&&(this._shelfY+=this._shelfH,this._shelfX=0,this._shelfH=0);this._shelfY+a>this._atlasH;){if(this._atlasH>=4096)return this._warnedFull||(this._warnedFull=!0,console.warn("[ui] bitmap atlas is full")),null;let o=new Uint8Array(ga*this._atlasH*2);o.set(this._atlas),this._atlas=o,this._atlasH*=2,this._dirty=!0}let r={x:this._shelfX,y:this._shelfY,w:n,h:a};return this._shelfX+=n,a>this._shelfH&&(this._shelfH=a),this._entries.set(e,r),this._copy(e,r),r}_copy(e,n){let a=this._atlas;for(let o=0;o<n.h;o++){let s=(n.y+o)*ga+n.x;for(let i=0;i<n.w;i++)a[s+i]=e[o*n.w+i]?255:0}let r=this._gl;r&&this._tex&&!this._dirty&&(r.bindTexture(r.TEXTURE_2D,this._tex),r.pixelStorei(r.UNPACK_ROW_LENGTH,ga),r.pixelStorei(r.UNPACK_SKIP_PIXELS,n.x),r.pixelStorei(r.UNPACK_SKIP_ROWS,n.y),r.texSubImage2D(r.TEXTURE_2D,0,n.x,n.y,n.w,n.h,r.RED,r.UNSIGNED_BYTE,a),r.pixelStorei(r.UNPACK_ROW_LENGTH,0),r.pixelStorei(r.UNPACK_SKIP_PIXELS,0),r.pixelStorei(r.UNPACK_SKIP_ROWS,0),r.bindTexture(r.TEXTURE_2D,null))}init(e){this._gl=e,this.target=pe(e,{width:this.width,height:this.height,attachments:[{filter:e.LINEAR}]});let n=this._prog=Ee(e,of,sf,"ui");e.useProgram(n.program),e.uniform1i(n.loc.u_atlas,0),e.uniform2f(n.loc.u_viewSize,this.width,this.height),this._vao=e.createVertexArray(),this._vbo=e.createBuffer(),e.bindVertexArray(this._vao),e.bindBuffer(e.ARRAY_BUFFER,this._vbo),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,4,e.FLOAT,!1,Ca,0),e.vertexAttribDivisor(0,1),e.enableVertexAttribArray(1),e.vertexAttribPointer(1,4,e.FLOAT,!1,Ca,16),e.vertexAttribDivisor(1,1),e.enableVertexAttribArray(2),e.vertexAttribPointer(2,4,e.FLOAT,!1,Ca,32),e.vertexAttribDivisor(2,1),e.enableVertexAttribArray(3),e.vertexAttribPointer(3,4,e.UNSIGNED_BYTE,!0,Ca,48),e.vertexAttribDivisor(3,1),e.bindVertexArray(null),e.bindBuffer(e.ARRAY_BUFFER,null),this._tex=null,this._texH=0,this._dirty=!0}_uploadAtlas(){let e=this._gl;this._tex&&this._texH!==this._atlasH&&(e.deleteTexture(this._tex),this._tex=null),this._tex?(e.bindTexture(e.TEXTURE_2D,this._tex),e.texSubImage2D(e.TEXTURE_2D,0,0,0,ga,this._atlasH,e.RED,e.UNSIGNED_BYTE,this._atlas)):(this._tex=Ze(e,{width:ga,height:this._atlasH,internalFormat:e.R8,format:e.RED,data:this._atlas}),this._texH=this._atlasH),this._dirty=!1}flush(){let e=this._gl,n=this._prog,a=this.target,r=this.count;return this.lastCount=r,!e||!n||!a||(a.bind(),e.disable(e.BLEND),e.clearColor(0,0,0,0),e.clear(e.COLOR_BUFFER_BIT),r===0)?0:(this._dirty&&this._uploadAtlas(),e.enable(e.BLEND),e.blendFunc(e.ONE,e.ONE_MINUS_SRC_ALPHA),e.useProgram(n.program),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,this._tex),e.bindVertexArray(this._vao),e.bindBuffer(e.ARRAY_BUFFER,this._vbo),e.bufferData(e.ARRAY_BUFFER,this._cap*Ca,e.STREAM_DRAW),e.bufferSubData(e.ARRAY_BUFFER,0,this._u,0,r*As),e.drawArraysInstanced(e.TRIANGLE_STRIP,0,4,r),e.bindVertexArray(null),e.disable(e.BLEND),r)}dispose(){let e=this._gl;e&&(this.target&&this.target.dispose(),this._prog&&e.deleteProgram(this._prog.program),this._vao&&e.deleteVertexArray(this._vao),this._vbo&&e.deleteBuffer(this._vbo),this._tex&&e.deleteTexture(this._tex),this.target=null,this._prog=null,this._vao=null,this._vbo=null,this._tex=null,this._gl=null)}}});function cf(t,e,n){let a=Ee(t,Ge,_1,"present"),r=a.loc;t.useProgram(a.program),t.uniform1i(r.u_final,0),t.uniform1i(r.u_ui,1),t.uniform2f(r.u_bufSize,n.width,n.height),t.uniform2f(r.u_viewSize,e.width,e.height);let o=Ze(t,{width:1,height:1,data:new Uint8Array([0,0,0,0])}),s=new Float32Array(ze*2),i=new Float32Array(ze*2),l=new Float32Array(4),c=new Float32Array(2),f=new Float32Array([0,0,1]),u={scale:1,x:0,y:0,w:e.width,h:e.height,canvasW:0,canvasH:0,integer:!0};function d(p,x,I,b,w,S,m,h,M,y){t.disable(t.BLEND),t.useProgram(a.program),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,p),t.activeTexture(t.TEXTURE1),t.bindTexture(t.TEXTURE_2D,x||o),l[0]=w,l[1]=S,l[2]=m,l[3]=h,t.uniform4fv(r.u_view,l),t.uniform2fv(r.u_frac,b),c[0]=M,c[1]=y,t.uniform2fv(r.u_shake,c),t.uniform3fv(r.u_zoom,f),t.uniform1i(r.u_clsCount,I.count),t.uniform1i(r.u_clsWorld,I.world),t.bindVertexArray(null),t.drawArrays(t.TRIANGLES,0,3)}return{layout:u,zoom:f,setZoom(p,x=e.width/2,I=e.height/2){let b=Math.min(8,Math.max(1,Math.round(+p||1))),w=e.width/b,S=e.height/b;f[2]=b,f[0]=b>1?Math.min(Math.floor(e.width-w),Math.max(0,Math.round(x-w/2))):0,f[1]=b>1?Math.min(Math.floor(e.height-S),Math.max(0,Math.round(I-S/2))):0},render(p,x,I,b,w,S,m,h,M){let y=S>0?S:Math.floor(Math.min(b/e.width,w/e.height));y<1&&(y=Math.min(b/e.width,w/e.height));let L=Number.isInteger(y),D=Math.round(e.width*y),R=Math.round(e.height*y),W=Math.floor((b-D)/2),X=Math.floor((w-R)/2);u.scale=y,u.x=W,u.y=X,u.w=D,u.h=R,u.canvasW=b,u.canvasH=w,u.integer=L;let K=y*f[2];for(let et=0;et<I.count*2;et++){let $=h?I.frac[et]:0;s[et]=L?Math.round($*K)/K:$}t.bindFramebuffer(t.FRAMEBUFFER,null),t.viewport(0,0,b,w),t.disable(t.SCISSOR_TEST),t.clearBufferfv(t.COLOR,0,m),t.enable(t.SCISSOR_TEST),t.scissor(Math.max(0,W),Math.max(0,w-X-R),D,R);let B=M?M[0]:0,H=M?M[1]:0;L&&(B=Math.round(B*y)/y,H=Math.round(H*y)/y),d(p,x,I,s,W,X,y,w,B,H),t.disable(t.SCISSOR_TEST)},compose(p,x,I,b){b.bind(),d(p,x,I,i,0,0,1,0,0,0)},dispose(){t.deleteProgram(a.program),t.deleteTexture(o)}}}var _1,ff=Ve(()=>{Kn();E0();Na();_1=`${Ln}
#define MAX_CLS ${ze}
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
`});var L0,Ss,ba,F0=Ve(()=>{rn();Q0();Q0();L0=176,Ss=192,ba=class{constructor(e,n){this.w=e|0,this.h=n|0,this.albedo=new Uint8Array(this.w*this.h*4),this.aux=new Uint8Array(this.w*this.h*4),this.zb=ln(_n.SURFACE),this.occ=0,this.emis=0,this.nx=128,this.ny=128,this.ztest=!0,this.mat=null,this.matId=0,this.ao=0,this.rejected=0,this.view=null}brush(e){return e.z!==void 0&&(this.zb=e.z>=ta?255:ln(e.z)),e.occ!==void 0&&(this.occ=e.occ&255),e.emis!==void 0&&(this.emis=e.emis&255),e.nx!==void 0&&(this.nx=Math.round(e.nx*127+128)),e.ny!==void 0&&(this.ny=Math.round(e.ny*127+128)),e.ztest!==void 0&&(this.ztest=e.ztest),e.mat!==void 0&&(this.matId=za(e.mat)),e.ao!==void 0&&(this.ao=e.ao<0?0:e.ao>255?255:e.ao|0),(this.matId!==0||this.ao!==0)&&!this.mat&&(this.mat=new Uint8Array(this.w*this.h*2)),this}needMat(){return this.mat||(this.mat=new Uint8Array(this.w*this.h*2))}inside(e,n){return e>=0&&n>=0&&e<this.w&&n<this.h}has(e,n){return e>=0&&n>=0&&e<this.w&&n<this.h&&this.aux[(n*this.w+e)*4]!==0}zAt(e,n){return e>=0&&n>=0&&e<this.w&&n<this.h?this.aux[(n*this.w+e)*4]:0}colorAt(e,n){if(!this.inside(e,n))return 0;let a=(n*this.w+e)*4;return this.albedo[a]<<16|this.albedo[a+1]<<8|this.albedo[a+2]}isEdge(e,n,a,r){return this.has(e,n)&&!this.has(e+a,n+r)}matAt(e,n){return this.mat&&e>=0&&n>=0&&e<this.w&&n<this.h?this.mat[(n*this.w+e)*2]:0}aoAt(e,n){return this.mat&&e>=0&&n>=0&&e<this.w&&n<this.h?this.mat[(n*this.w+e)*2+1]:0}clearAbove(e,n,a=8){let r=0;for(;r<a&&!this.has(e,n-1-r);)r++;return r}put(e,n,a){if(e|=0,n|=0,e<0||n<0||e>=this.w||n>=this.h)return;let r=(n*this.w+e)*4,o=this.aux[r];if(this.ztest&&o!==0&&o<this.zb){this.rejected++;return}let s=this.albedo,i=this.aux;s[r]=a>>16&255,s[r+1]=a>>8&255,s[r+2]=a&255,s[r+3]=this.occ,i[r]=this.zb,i[r+1]=this.emis,i[r+2]=this.nx,i[r+3]=this.ny;let l=this.mat;l!==null&&(l[r>>1]=this.matId,l[(r>>1)+1]=this.ao)}tint(e,n,a){if(!this.has(e,n))return;let r=(n*this.w+e)*4;this.albedo[r]=a>>16&255,this.albedo[r+1]=a>>8&255,this.albedo[r+2]=a&255}setEmis(e,n,a){this.has(e,n)&&(this.aux[(n*this.w+e)*4+1]=a&255)}setNormal(e,n,a,r){if(!this.has(e,n))return;let o=(n*this.w+e)*4;this.aux[o+2]=Math.round(a*127+128),this.aux[o+3]=Math.round(r*127+128)}setMat(e,n,a){if(!this.has(e,n))return;let r=za(a);r===0&&!this.mat||(this.needMat()[(n*this.w+e)*2]=r)}setAo(e,n,a,r=!1){if(!this.has(e,n))return;let o=a<0?0:a>255?255:a|0;if(o===0&&!this.mat)return;let s=this.needMat(),i=(n*this.w+e)*2+1;s[i]=r&&s[i]>o?s[i]:o}erase(e,n){if(!this.inside(e,n))return;let a=(n*this.w+e)*4;this.albedo[a]=this.albedo[a+1]=this.albedo[a+2]=this.albedo[a+3]=0,this.aux[a]=this.aux[a+1]=0,this.aux[a+2]=this.aux[a+3]=128,this.mat&&(this.mat[a>>1]=0,this.mat[(a>>1)+1]=0)}clear(){return this.albedo.fill(0),this.aux.fill(0),this.mat&&this.mat.fill(0),this}rect(e,n,a,r,o){e|=0,n|=0,a|=0,r|=0;let s=Math.max(0,e),i=Math.max(0,n),l=Math.min(this.w,e+a),c=Math.min(this.h,n+r);for(let f=i;f<c;f++)for(let u=s;u<l;u++)this.put(u,f,o);return this}hline(e,n,a,r){if(n<e){let o=e;e=n,n=o}for(let o=e|0;o<=(n|0);o++)this.put(o,a,r);return this}vline(e,n,a,r){if(a<n){let o=n;n=a,a=o}for(let o=n|0;o<=(a|0);o++)this.put(e,o,r);return this}line(e,n,a,r,o,s=1){if(!(s>=0&&s<=1024))throw new RangeError(`PixelBuf.line(x0, y0, x1, y1, color, width): width ${s} is not a px width (r.batch.line takes width, color; PixelBuf.line takes color, width)`);if(!Number.isFinite(e+n+a+r))throw new RangeError(`PixelBuf.line: endpoint not a finite number (${e}, ${n}) \u2192 (${a}, ${r})`);if(s>1.5)return this.capsule(e,n,a,r,s/2,s/2,o);e=Math.round(e),n=Math.round(n),a=Math.round(a),r=Math.round(r);let i=Math.abs(a-e),l=-Math.abs(r-n),c=e<a?1:-1,f=n<r?1:-1,u=i+l;for(;this.put(e,n,o),!(e===a&&n===r);){let d=2*u;d>=l&&(u+=l,e+=c),d<=i&&(u+=i,n+=f)}return this}disc(e,n,a,r){return this.ellipse(e,n,a,a,r)}ellipse(e,n,a,r,o){if(a<=0||r<=0)return this;if(!(a<=4096&&r<=4096))throw new RangeError(`PixelBuf.ellipse: radius ${Math.max(a,r)} (a colour passed as a size?)`);let s=Math.max(0,Math.floor(e-a)),i=Math.min(this.w-1,Math.ceil(e+a)),l=Math.max(0,Math.floor(n-r)),c=Math.min(this.h-1,Math.ceil(n+r));for(let f=l;f<=c;f++)for(let u=s;u<=i;u++){let d=(u+.5-e)/a,p=(f+.5-n)/r;d*d+p*p<=1&&this.put(u,f,o)}return this}ellipseRot(e,n,a,r,o,s){if(a<=0||r<=0)return this;let i=Math.cos(o),l=Math.sin(o);if(!(a<=4096&&r<=4096))throw new RangeError(`PixelBuf.ellipseRot: radius ${Math.max(a,r)} (a colour passed as a size?)`);let c=Math.sqrt(a*a*i*i+r*r*l*l),f=Math.sqrt(a*a*l*l+r*r*i*i),u=Math.max(0,Math.floor(n-f)),d=Math.min(this.h-1,Math.ceil(n+f)),p=Math.max(0,Math.floor(e-c)),x=Math.min(this.w-1,Math.ceil(e+c));for(let I=u;I<=d;I++)for(let b=p;b<=x;b++){let w=b+.5-e,S=I+.5-n,m=(w*i+S*l)/a,h=(-w*l+S*i)/r;m*m+h*h<=1&&this.put(b,I,s)}return this}paintRotated(e,n,a,r,o,s){let i=Math.cos(a),l=Math.sin(a),c=Math.abs(r*i)+Math.abs(o*l),f=Math.abs(r*l)+Math.abs(o*i),u=Math.max(0,Math.floor(e-c)),d=Math.min(this.w-1,Math.ceil(e+c)),p=Math.max(0,Math.floor(n-f)),x=Math.min(this.h-1,Math.ceil(n+f));for(let I=p;I<=x;I++)for(let b=u;b<=d;b++){let w=b+.5-e,S=I+.5-n,m=w*i+S*l,h=-w*l+S*i;if(m<-r||m>r||h<-o||h>o)continue;let M=s(m,h,b,I);M>=0&&this.put(b,I,M)}return this}capsule(e,n,a,r,o,s,i){let l=Math.max(o,s);if(!(l<=4096))throw new RangeError(`PixelBuf.capsule: radius ${l} (a colour passed as a size?)`);let c=Math.max(0,Math.floor(Math.min(e,a)-l)),f=Math.min(this.w-1,Math.ceil(Math.max(e,a)+l)),u=Math.max(0,Math.floor(Math.min(n,r)-l)),d=Math.min(this.h-1,Math.ceil(Math.max(n,r)+l)),p=a-e,x=r-n,I=p*p+x*x||1e-6;for(let b=u;b<=d;b++)for(let w=c;w<=f;w++){let S=w+.5-e,m=b+.5-n,h=(S*p+m*x)/I;h=h<0?0:h>1?1:h;let M=S-p*h,y=m-x*h,L=o+(s-o)*h;M*M+y*y<=L*L&&this.put(w,b,i)}return this}poly(e,n){let a=e.length;if(a<3)return this;let r=1/0,o=-1/0;for(let c of e)c[1]<r&&(r=c[1]),c[1]>o&&(o=c[1]);let s=Math.max(0,Math.floor(r)),i=Math.min(this.h-1,Math.ceil(o)),l=[];for(let c=s;c<=i;c++){let f=c+.5;l.length=0;for(let u=0,d=a-1;u<a;d=u++){let p=e[u][1],x=e[d][1];(p<=f&&x>f||x<=f&&p>f)&&l.push(e[u][0]+(f-p)/(x-p)*(e[d][0]-e[u][0]))}l.sort((u,d)=>u-d);for(let u=0;u+1<l.length;u+=2){let d=Math.ceil(l[u]-.5),p=Math.floor(l[u+1]-.5);for(let x=d;x<=p;x++)this.put(x,c,n)}}return this}tri(e,n,a,r,o,s,i){return this.poly([[e,n],[a,r],[o,s]],i)}strip(e,n,a){let r=e.length;for(let o=0;o+1<r;o++){let s=o/(r-1),i=(o+1)/(r-1),l=typeof n=="function"?n(s):n,c=typeof n=="function"?n(i):n,f=typeof a=="function"?a(s,e[o][0],e[o][1]):a;l<=1.5&&c<=1.5?this.line(e[o][0],e[o][1],e[o+1][0],e[o+1][1],f,1):this.capsule(e[o][0],e[o][1],e[o+1][0],e[o+1][1],l/2,c/2,f)}return this}paintRect(e,n,a,r,o){let s=Math.max(0,e|0),i=Math.max(0,n|0),l=Math.min(this.w,e+a|0),c=Math.min(this.h,n+r|0);for(let f=i;f<c;f++)for(let u=s;u<l;u++){let d=o(u,f);d>=0&&this.put(u,f,d)}return this}recolorRect(e,n,a,r,o){let s=Math.max(0,e|0),i=Math.max(0,n|0),l=Math.min(this.w,e+a|0),c=Math.min(this.h,n+r|0),f=this.albedo,u=this.aux,d=this.w;for(let p=i;p<c;p++)for(let x=s;x<l;x++){let I=(p*d+x)*4;if(u[I]===0)continue;let b=o(x,p,f[I]<<16|f[I+1]<<8|f[I+2]);b>=0&&(f[I]=b>>16&255,f[I+1]=b>>8&255,f[I+2]=b&255)}return this}computeNormals(e,n,a,r,o=2,s=10){let i=Math.max(0,e|0),l=Math.max(0,n|0),c=Math.min(this.w,e+a|0),f=Math.min(this.h,n+r|0),u=this.aux,d=this.w,p=this.h;for(let x=l;x<f;x++)for(let I=i;I<c;I++){let b=(x*d+I)*4,w=u[b];if(w===0)continue;let S=0,m=0;for(let M=-o;M<=o;M++)for(let y=-o;y<=o;y++){if(y===0&&M===0)continue;let L=I+y,D=x+M,R=!0;if(L>=0&&D>=0&&L<d&&D<p){let W=u[(D*d+L)*4];R=W===0||W>w+s}if(R){let W=1/Math.hypot(y,M);S+=y*W*W,m+=M*W*W}}let h=Math.hypot(S,m);if(h>1e-4){let M=Math.min(1,h/o)/h;u[b+2]=Math.round(S*M*127+128),u[b+3]=Math.round(m*M*127+128)}}return this}blit(e,n,a,r={}){let o=!!r.flipX,s=r.zShift|0,i=e.mat,l=i?this.needMat():this.mat;for(let c=0;c<e.h;c++){let f=c+a;if(!(f<0||f>=this.h))for(let u=0;u<e.w;u++){let d=(o?e.w-1-u:u)+n;if(d<0||d>=this.w)continue;let p=(c*e.w+u)*4,x=e.aux[p];if(x===0)continue;let I=Math.max(1,Math.min(255,x+s)),b=(f*this.w+d)*4,w=this.aux[b];w!==0&&w<I||(this.albedo[b]=e.albedo[p],this.albedo[b+1]=e.albedo[p+1],this.albedo[b+2]=e.albedo[p+2],this.albedo[b+3]=e.albedo[p+3],this.aux[b]=I,this.aux[b+1]=e.aux[p+1],this.aux[b+2]=o?256-e.aux[p+2]:e.aux[p+2],this.aux[b+3]=e.aux[p+3],l&&(l[b>>1]=i?i[p>>1]:0,l[(b>>1)+1]=i?i[(p>>1)+1]:0))}}return this}toLayer(e,n,a=[1,1],r=0,o=0){let s={name:e,z:n,parallax:a,x:r,y:o,width:this.w,height:this.h,albedo:this.albedo,aux:this.aux};return this.mat&&(s.mat=this.mat),s}}});function df(t,e,n,a,r,o,s,i,l,c){if(a=Math.max(0,a|0),r=Math.max(0,r|0),o=Math.min(e,o|0),s=Math.min(n,s|0),o<=a||s<=r)return 0;let f=L0-24,u=L0+24,d=0;for(let p=r;p<s;p++)for(let x=a,I=(p*e+a)*2+1;x<o;x++,I+=2)t[I]<128&&(t[I]=0);for(let p=0;p<2;p++){let x=p===0,I=x?r:a,b=x?s:o,w=Math.max(0,(x?a:r)-i-1),S=Math.min(x?e:n,(x?o:s)+i+1),m=x?a:r,h=x?o:s,M=x?2:2*e;for(let y=I;y<b;y++){let L=-1,D=0;for(let R=w,W=x?(y*e+w)*2:(w*e+y)*2;R<S;R++,W+=M){let X=t[W+1];if(X<128)continue;let K=t[W],B=X>=f&&X<=u&&K>=l&&K<=c;if(B&&L>=0&&R-L>1&&R-L-1<=i)for(let H=Math.max(L+1,m),et=W-(R-H)*M;H<R&&H<h;H++,et+=M){let $=t[et];t[et+1]!==eo&&Math.abs($-K)<=hf&&Math.abs($-D)<=hf&&(t[et+1]=eo,d++)}B?(L=R,D=K):L=-1}}}return d}function xf(t){let e=Math.min(1,Math.max(0,t))*10,n=Math.min(9,Math.floor(e));return qs[n]+(qs[n+1]-qs[n])*(e-n)}function Ls(t,e,n){let a=Je(n.viewWidth||n.width-2,n.viewHeight||n.height-2),r=n.depth||un,o=E1(r),s=ni(r),i=mf(a),l=A1(a),c=Math.ceil((r.playMin-.004)*255),f=Math.floor((r.playMax+.02)*255),u=r.bgStart-.02,d=r.bgStart+.01,p=[r.Z.WALL+.015,r.bgStart],x=pe(t,{width:n.width,height:n.height,attachments:[{filter:t.NEAREST}]}),I=pe(t,{width:n.width,height:n.height,attachments:[{internalFormat:t.RG8,format:t.RG,type:t.UNSIGNED_BYTE,filter:t.NEAREST}]}),b=Ee(t,Ge,R1(o,i),"sun.dilate"),w=Ee(t,Ge,q1(o,i),"sun.mapDilate"),S={},m="high",h={internalFormat:t.RG8,format:t.RG,type:t.UNSIGNED_BYTE,filter:t.NEAREST},M=Math.min(e&&e.maxTextureSize||4096,8192),y=null,L=null,D=0,R=0,W=0,X=0,K=!1,B=NaN,H=NaN,et=16,$=new Int32Array(et*4),nt=0,U=new Int32Array([0,0,-1,-1]),_=Ze(t,{width:1,height:1,data:new Uint8Array([0,0]),...h}),v={u_gAlbedo:{tex:null,unit:0},u_gAux:{tex:null,unit:1},u_mapOcc:{tex:_,unit:2},u_mapRect:U,u_toLight:new Float32Array(2)},k={u_map:{tex:null,unit:0},u_toLight:v.u_toLight},F={u_gAux:{tex:null,unit:0},u_occ:{tex:I.tex[0],unit:1},u_map:{tex:_,unit:2},u_mapOcc:{tex:_,unit:3},u_mapRect:U,u_camera:new Float32Array(2),u_toLight:v.u_toLight,u_shadow:new Float32Array(4),u_range:new Float32Array(4),u_strength:1,u_clampZ:r.Z.HERO,u_cookie:new Float32Array(4),u_drift:new Float32Array(4),u_cast:new Float32Array(4),u_soak:new Float32Array(2),u_castFar:new Float32Array(3),u_castTop:192,u_form:new Float32Array(2),u_formRun:uf,u_actor:1e4,u_cloud:new Float32Array(4),u_clsScroll:new Int32Array(ze*2),u_clsPar:new Float32Array(ze*2).fill(1),u_clsZ:new Float32Array(ze).fill(-10),u_clsWorld:0,u_clsSky:-1,u_clsCount:1},Z=new Float32Array(ze).fill(-10),N=new Float32Array(ze*2).fill(1),P=new Int32Array(ze*2),J=A=>{let q=A in Es?A:"high";return S[q]||(S[q]=Ee(t,Ge,I1(Es[q],q==="low"?1:2,r,i),"sun."+q))};return J(m),{render(A){let q=A.env||{},z=q.sun||{},C=z.cookie||{},at=z.cast||L1;if(t.disable(t.BLEND),t.disable(t.DEPTH_TEST),t.disable(t.SCISSOR_TEST),t.disable(t.CULL_FACE),t.disable(t.STENCIL_TEST),t.colorMask(!0,!0,!0,!0),z.enabled===!1||!A.gAux)return x.bind(),t.clearColor(1,1,1,1),t.clear(t.COLOR_BUFFER_BIT),t.bindFramebuffer(t.FRAMEBUFFER,null),x.tex[0];let xt=z.dir||O1,_t=+xt[0]||0,qt=+xt[1]||0,It=Math.hypot(_t,qt);It<1e-6?(_t=0,qt=1):(_t/=It,qt/=It),F.u_toLight[0]=-_t,F.u_toLight[1]=-qt;let Mt=A.camera;F.u_camera[0]=Mt?Math.floor(Mt.x):0,F.u_camera[1]=Mt?Math.floor(Mt.y):0;let it=je(z.shadowLength,90*a),St=z.farFade||p;F.u_shadow[0]=it,F.u_shadow[1]=je(z.bias,.012),F.u_shadow[2]=je(z.slack,.75),F.u_shadow[3]=Math.max(0,je(z.softness,.5)),F.u_range[0]=je(z.maxDist,48*a),F.u_range[1]=je(z.casterMin,.24),F.u_range[2]=Math.min(je(St[0],p[0]),u),F.u_range[3]=Math.min(Math.max(je(St[1],p[1]),F.u_range[2]+.001),d),F.u_clampZ=je(z.casterClamp,r.Z.HERO),F.u_strength=it>0?Math.min(1,Math.max(0,je(z.shadowStrength,1))):0;let rt=at.enabled!==!1&&!!A.gAlbedo,Tt=at.soak||F1;F.u_cast[0]=rt?Math.min(pf*i,Math.max(0,je(at.dist,160*a))):0,F.u_cast[1]=Math.min(1,Math.max(0,je(at.floor,.2))),F.u_cast[2]=Math.max(0,je(at.spread,.06)),F.u_cast[3]=Math.min(1,Math.max(0,je(C.far,0))),F.u_soak[0]=Math.max(0,je(Tt[0],2.5)),F.u_soak[1]=Math.max(F.u_soak[0],je(Tt[1],6));let vt=at.near||z1;F.u_castFar[0]=Math.min(1,Math.max(F.u_cast[1],je(at.floorFar,.55))),F.u_castFar[1]=Math.max(0,je(vt[0],40*a)),F.u_castFar[2]=Math.max(F.u_castFar[1],je(vt[1],88*a)),F.u_castTop=Math.max(0,Math.min(F.u_cast[0],je(at.topDist,F.u_cast[0]))),F.u_form[0]=Math.max(0,Math.min(F.u_cast[0],je(at.casterDist,48*a))),F.u_form[1]=at.self===!1?1:0,F.u_formRun=Math.max(0,je(at.casterThrow,typeof at.casterDist=="number"?0:uf)),F.u_actor=Math.max(0,je(at.actorDist,1e4));let wt=Math.max(4,je(C.scale,140*a)),Ot=Math.min(.98,Math.max(.02,je(C.coverage,.55))),Gt=je(C.fps,12),oe=+A.time||0,Y=Gt>0?Math.floor(oe*Gt)/Gt:oe,ut=C.wind||N1,Et=Math.hypot(ut[0],ut[1])||1,pt=j0(q,je(C.speed,0))*Y/wt;F.u_cookie[0]=1/wt,F.u_cookie[1]=Math.min(1,Math.max(0,je(C.contrast,0))),F.u_cookie[2]=.5+(.5-Ot)*.55,F.u_cookie[3]=.004+.03*Math.max(0,je(C.softness,.5)),F.u_drift[0]=-(ut[0]/Et)*pt,F.u_drift[1]=-(ut[1]/Et)*pt,F.u_drift[2]=ut[1]/Et*pt*.6+11.3,F.u_drift[3]=-(ut[0]/Et)*pt*.45+4.7;let ft=C.kind==="cloud";if(F.u_cloud[0]=ft?1:0,ft){let Nt=j0(q,je(C.speed,0))*oe;F.u_cookie[2]=xf(Ot),F.u_cloud[1]=Math.min(8,Math.max(.25,je(C.aspect,1.5))),F.u_cloud[2]=Math.min(8,Math.max(.25,je(C.farAspect,3))),F.u_cloud[3]=.03*Math.max(0,je(C.softness,.5)),F.u_drift[0]=ut[0]/Et*Nt,F.u_drift[1]=ut[1]/Et*Nt;let V=A.cls;V?(F.u_clsScroll=V.scroll,F.u_clsPar=V.par,F.u_clsZ=V.z,F.u_clsWorld=V.world,F.u_clsSky=V.sky,F.u_clsCount=V.count):(P[0]=F.u_camera[0]-1,P[1]=F.u_camera[1]-1,F.u_clsScroll=P,F.u_clsPar=N,F.u_clsZ=Z,F.u_clsWorld=0,F.u_clsSky=-1,F.u_clsCount=1)}let gt=!!y&&!!L;if(gt&&L&&(K||B!==F.u_toLight[0]||H!==F.u_toLight[1]))K=!1,nt=0,B=F.u_toLight[0],H=F.u_toLight[1],k.u_map.tex=y,L.bind(),w.use(),w.set(k),Le(t);else if(gt&&L&&nt>0){k.u_map.tex=y,L.bind(),w.use(),w.set(k),t.enable(t.SCISSOR_TEST);for(let Nt=0;Nt<nt;Nt++){let V=Math.max(0,$[Nt*4]-i),Lt=Math.max(0,$[Nt*4+1]-i),ot=Math.min(D,$[Nt*4]+$[Nt*4+2]+i),j=Math.min(R,$[Nt*4+1]+$[Nt*4+3]+i);ot<=V||j<=Lt||(t.scissor(V,Lt,ot-V,j-Lt),Le(t))}t.disable(t.SCISSOR_TEST),nt=0}U[0]=F.u_camera[0]-1-W,U[1]=F.u_camera[1]-1-X,U[2]=gt?D-1:-1,U[3]=gt?R-1:-1;let bt=gt&&L?L.tex[0]:_;F.u_cast[0]>.5&&(v.u_gAlbedo.tex=A.gAlbedo,v.u_gAux.tex=A.gAux,v.u_mapOcc.tex=bt,I.bind(),b.use(),b.set(v),Le(t)),F.u_gAux.tex=A.gAux,F.u_map.tex=gt?y:_,F.u_mapOcc.tex=bt,x.bind();let zt=J(A.quality||m);return zt.use(),zt.set(F),Le(t),t.activeTexture(t.TEXTURE3),t.bindTexture(t.TEXTURE_2D,null),t.activeTexture(t.TEXTURE2),t.bindTexture(t.TEXTURE_2D,null),t.activeTexture(t.TEXTURE1),t.bindTexture(t.TEXTURE_2D,null),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,null),t.bindFramebuffer(t.FRAMEBUFFER,null),x.tex[0]},setCasterMap(A,q=0,z=0,C=0,at=0){return!A||!(q>0&&z>0)||q>M||z>M||A.length<q*z*2?(y&&t.deleteTexture(y),L&&L.dispose(),y=null,L=null,D=R=0,!1):(df(A,q,z,0,0,q,z,l,c,f),t.pixelStorei(t.UNPACK_ALIGNMENT,1),!y||!L||q!==D||z!==R?(y&&t.deleteTexture(y),L&&L.dispose(),y=Ze(t,{width:q,height:z,data:A,...h}),L=pe(t,{width:q,height:z,attachments:[h]}),D=q,R=z):(t.bindTexture(t.TEXTURE_2D,y),t.texSubImage2D(t.TEXTURE_2D,0,0,0,q,z,t.RG,t.UNSIGNED_BYTE,A)),t.pixelStorei(t.UNPACK_ALIGNMENT,4),t.bindTexture(t.TEXTURE_2D,null),t.bindFramebuffer(t.FRAMEBUFFER,null),W=C|0,X=at|0,K=!0,!0)},updateCasterMap(A,q,z,C,at,xt){if(!y||!L||q!==D||!A||A.length<D*R*2)return!1;if(Math.min(D,(z|0)+(at|0))<=Math.max(0,z|0)||Math.min(R,(C|0)+(xt|0))<=Math.max(0,C|0))return!0;let _t=Math.max(0,(z|0)-l),qt=Math.max(0,(C|0)-l),It=Math.min(D,(z|0)+(at|0)+l),Mt=Math.min(R,(C|0)+(xt|0)+l);return df(A,D,R,_t,qt,It,Mt,l,c,f),t.bindTexture(t.TEXTURE_2D,y),t.pixelStorei(t.UNPACK_ALIGNMENT,1),t.pixelStorei(t.UNPACK_ROW_LENGTH,D),t.pixelStorei(t.UNPACK_SKIP_PIXELS,_t),t.pixelStorei(t.UNPACK_SKIP_ROWS,qt),t.texSubImage2D(t.TEXTURE_2D,0,_t,qt,It-_t,Mt-qt,t.RG,t.UNSIGNED_BYTE,A),t.pixelStorei(t.UNPACK_ROW_LENGTH,0),t.pixelStorei(t.UNPACK_SKIP_PIXELS,0),t.pixelStorei(t.UNPACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_ALIGNMENT,4),t.bindTexture(t.TEXTURE_2D,null),nt>=et?K=!0:($[nt*4]=_t,$[nt*4+1]=qt,$[nt*4+2]=It-_t,$[nt*4+3]=Mt-qt,nt++),!0},objZByte:s,get hasCasterMap(){return!!y},setQuality(A){m=A in Es?A:"high",J(m)},get occluderTexture(){return I.tex[0]},dispose(){x.dispose(),I.dispose(),y&&t.deleteTexture(y),L&&L.dispose(),t.deleteTexture(_),t.deleteProgram(b.program),t.deleteProgram(w.program);for(let A in S)t.deleteProgram(S[A].program)}}}var Es,mf,pf,to,uf,ni,v1,o0,k1,Is,eo,hf,A1,T1,qs,Rs,S1,E1,q1,R1,I1,L1,F1,z1,O1,N1,je,Fs=Ve(()=>{Kn();rn();wa();ee();F0();E0();Na();Es={high:16,med:12,low:8},mf=t=>Math.min(16,Math.max(4,Math.round(8*t))),pf=24,to=16,uf=1,ni=t=>Math.round(t.Z.SURFACE*255)+1,v1=ni(un),o0=t=>Number.isInteger(t)?t.toFixed(1):String(t),k1=(L0-24)/255,Is=(L0+24)/255,eo=64,hf=8,A1=t=>Math.min(48,Math.max(6,Math.round(24*t)));T1=(L0+Ss)/2/255,qs=[.95,.688,.627,.579,.537,.497,.458,.416,.369,.308,.06];Rs=t=>`(${t} > ${o0((eo-24)/255)} && ${t} < ${o0((eo+24)/255)})`,S1=`
float parallaxOf(float z) { return PARALLAX_OF(z); }`,E1=t=>`z >= ${o0(t.playMin-.004)} && z <= ${o0(t.playMax+.02)}`,q1=(t,e)=>`#version 300 es
precision highp float; precision highp int; precision highp sampler2D;
uniform sampler2D u_map;     // world px: r = z byte, g = occluder opacity (${eo} / 255: a slot)
uniform vec2 u_toLight;
out vec4 o_color;
// x = what casts at q (a solid's opacity; a slot as a form caster), y = what is there (a solid's opacity, the slot mark, 0)
vec2 castAt(ivec2 q) {
  vec2 t = texelFetch(u_map, q, 0).rg;
  float z = t.r;
  if (t.g >= 0.5) { float a = (${t}) ? t.g : 0.0; return vec2(a, a); }
  return ${Rs("t.g")} ? vec2(${o0(L0/255)}, t.g) : vec2(0.0);
}
void main() {
  ivec2 ip = ivec2(gl_FragCoord.xy), hi = textureSize(u_map, 0) - 1;
  vec2 own = castAt(ip);
  float m = own.x;
  for (int j = 1; j < ${e}; j++) {
    if (m > ${o0(Is)}) break;
    m = max(m, castAt(clamp(ip + ivec2(floor(u_toLight * float(j) + 0.5)), ivec2(0), hi)).x);
  }
  o_color = vec4(m, own.y, 0.0, 1.0);
}`,R1=(t,e)=>`#version 300 es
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
    if (m > ${o0(Is)}) break;
    m = max(m, solidAt(ip + ivec2(floor(u_toLight * float(j) + 0.5)), hi));
  }
  o_color = vec4(m, own, 0.0, 1.0);
}`,I1=(t,e,n,a)=>`#version 300 es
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

${S1}
${ea}
uniform ivec2 u_clsScroll[MAX_CLS];   // per scroll class: layer px = buffer px + scroll
uniform vec2  u_clsPar[MAX_CLS];      // per scroll class: parallax
// a solid of the masks that keeps its own light (the OCC_CAST band of occluder opacity, or every solid)
bool isForm(float v) { return v > 0.5 && (u_form.y > 0.5 || (v > ${o0(k1)} && v < ${o0(Is)})); }
// the BODY of a form caster: its solid px, and the marks painted on it (the mask's slots: no solids, yet part of it)
bool isBody(float v) { return isForm(v) || ${Rs("v")}; }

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
  for (int j = 0; j < ${a}; j++) { float v = occAt(q + ivec2(floor(u_toLight * float(j) + 0.5)), hi).y; if (v > 0.5 || ${Rs("v")}) return float(j); }
  return float(${a-1});
}

// Does the FORM CASTER a march sample saw at q (dilated: its face is aheadTo px on) shade a receiver t px from q?
// Only within u_form.x px of its face, and (unless it is a cover) only as far as its own body runs along the light \xD7
// u_formRun: the body must go on for (distance / u_formRun) px behind that face, or, where the face is the body's
// foot, straight above it. Looked at px by px up to ${to} px, in ${to} even
// steps past that (a slot narrower than a step does not end a long body).
bool formHit(ivec2 q, ivec2 hi, float t) {
  float a = aheadTo(q, hi), d = t + a;
  if (d > u_form.x) return false;
  if (u_formRun <= 0.0 || u_form.y > 0.5) return true;
  if (occAt(q + ivec2(floor(u_toLight * a + 0.5)), hi).y > ${o0(T1)}) return true;   // a cover: the plain sweep
  float need = d / u_formRun;
  if (need <= 1.0) return true;
  float st = max(1.0, ceil(need / ${o0(to)}));
  bool along = true;
  for (int j = 1; j <= ${to}; j++) {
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
  for (int j = 1; j <= ${to}; j++) {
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
  for (int i = 0; i < ${pf}; i++) {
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
  bool castOn = u_cast.x > 0.5 && z >= u_range.y && z <= ${o0(n.Z.WALL+.04)};      // wall relief included
  // a slab's own face: a solid the frame drew, or the scene's solid when this pixel IS the scene's pixel (an actor
  // standing in front of a solid is a free receiver)
  bool solid = castOn && texelFetch(u_occ, ip, 0).g > 0.5;
  if (castOn && !solid && u_mapRect.z >= 0) {
    ivec2 rq = clamp(ip + u_mapRect.xy, ivec2(0), u_mapRect.zw);
    float rz = texelFetch(u_map, rq, 0).r;
    // (an object-owned solid is stamped with its own z byte: whatever the frame drew there is that object's face)
    solid = texelFetch(u_mapOcc, rq, 0).g > 0.5 && (abs(rz - z) < 0.003 || abs(rz * 255.0 - ${o0(ni(n))}) < 0.5);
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
      vec2 cp = lp + u_toLight * (z - ${o0(n.Z.SURFACE)}) * u_shadow.x;
      ck = mix(1.0, cookie(cp), ckAmt);
    }
  }
  o_color = vec4(lit * ck, lit, ck, 1.0);
}`;L1=Object.freeze({}),F1=[2.5,6],z1=[40,88],O1=[.35,.94],N1=[1,.25],je=(t,e)=>typeof t=="number"&&Number.isFinite(t)?t:e});function yf(t){return`#version 300 es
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
`}var Mf,wf,gf,bf,_f,vf,kf,Af,Tf,Sf,zs,Ef,qf,Rf,fr,If,Lf,Ff=Ve(()=>{Mf=`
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
`,wf=`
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
`,gf=`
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
`,bf=`
uniform sampler2D u_surf;
uniform sampler2D u_vol;
out uvec4 o_seed;
void main() {
  ivec2 p = ivec2(gl_FragCoord.xy);
  bool solid = texelFetch(u_surf, p, 0).a >= 0.5;
  bool emit = abs(texelFetch(u_vol, p, 0).a) > ALPHA_MIN;
  o_seed = uvec4(solid ? 0x80u : 0u, 0u, emit ? 64u : 0u, 64u);
}
`,_f=`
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
`,vf=`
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
`,kf=`
uniform sampler2D u_c0;       // half-res fluence, LINEAR
#ifdef DIR
uniform sampler2D u_c0dir;    // half-res direction, LINEAR
layout(location = 1) out vec4 o_dir;
#endif
uniform vec2 u_par;
uniform vec2 u_c0Inv;         // 1 / half-res size
${Mf}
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
`,Af=`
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
`,Tf=`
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
`,Sf=`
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
`,zs=`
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
`,Ef=`
${zs}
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
`,qf=`
${zs}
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
`,Rf=`
${zs}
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
${Mf}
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
`,fr=32,If=`
uniform sampler2D u_fieldL;   // half-res field (g = distance to solid in cells / DMAX)
uniform vec2 u_par;
uniform vec2 u_invLow;
uniform int u_n;
uniform vec4 u_lpos[${fr}];     // x, y (buffer px), radius, intensity \xB7 lightGain
uniform vec3 u_lcol[${fr}];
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
`,Lf=`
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
`});function ri(t,e,n,a={}){let r=Math.max(16,n.width|0),o=Math.max(16,n.height|0),s=!!e.floatTargets,i={...T0(t,e),filter:t.LINEAR},l={internalFormat:t.RGBA8UI,format:t.RGBA_INTEGER,type:t.UNSIGNED_BYTE},c=yf(s),f=s?`#define DIR
`:"",u=a.cellPx===2?2:1,d=u===2?`#define COV
`:"",p=0,x=r,I=o,b=1,w={};function S(G,yt,Ft="",Bt="scene"){let Ut=w[G];if(Ut)return Ut;Ut=Ee(t,Ge,c+Ft+yt,"gi."+G),Ut.use();for(let ae in Qe)Ut.loc[ae]!=null&&t.uniform1i(Ut.loc[ae],Qe[ae]);return Ut.sizeInt=/uniform ivec2 u_size/.test(yt),Ut.space=Bt,Ut.sizeEpoch=0,w[G]=Ut,Ut}function m(G){if(G.use(),G.sizeEpoch===b)return;G.sizeEpoch=b;let yt=G.space==="buf"?r:x,Ft=G.space==="buf"?o:I;G.loc.u_size!=null&&(G.sizeInt?t.uniform2i(G.loc.u_size,yt,Ft):t.uniform2f(G.loc.u_size,yt,Ft)),G.loc.u_invSize!=null&&t.uniform2f(G.loc.u_invSize,1/yt,1/Ft)}function h(G,yt){t.activeTexture(t.TEXTURE0+G),t.bindTexture(t.TEXTURE_2D,yt)}let M={internalFormat:t.RG16F,format:t.RG,type:t.HALF_FLOAT,filter:t.LINEAR},y=pe(t,{width:r,height:o,attachments:s?[i,M]:[i]}),L=Ze(t,{width:1,height:1,data:new Uint8Array([128,128,128,255])}),D=Math.ceil(r/2)+1,R=Math.ceil(o/2)+1,W=null,X=null,K=null,B=S("prep",wf,d),H=S("seed",bf),et=S("jfa",Tf),$=S("dist",Sf);function nt(){return W||(W={prep:pe(t,{width:x,height:I,attachments:[i,i]}),vol2:null,jfa:[pe(t,{width:x,height:I,attachments:[l]}),pe(t,{width:x,height:I,attachments:[l]})],field:pe(t,{width:x,height:I,attachments:[{filter:t.LINEAR}]})},V++,bt="",be.live.includes("shared")||be.live.push("shared"),W)}function U(){W&&(W.prep.dispose(),W.vol2&&W.vol2.dispose(),W.jfa[0].dispose(),W.jfa[1].dispose(),W.field.dispose(),W=null,bt="")}let _={},v={},k={};function F(G){return k[G]||(k[G]=v[G]||{...Os[G],...a.tiers&&a.tiers[G]})}function Z(G){return _[G]||N(G)}function N(G){let yt=F(G),Ft=Xt=>yt.sp&&yt.sp[Xt]>0?yt.sp[Xt]|0:yt.s0*(1<<Xt),Bt=yt.altFrom!=null?Math.max(1,yt.altFrom|0):99,Ut=String(yt.fix),ae=Ut==="bilinear"?0:/^bilinear:\d+$/.test(Ut)?+Ut.slice(9):99,ne=/^bilinear<\d+$/.test(Ut)?+Ut.slice(9):0,fe=Xt=>Xt>=ae||Xt<ne,Dt=Xt=>yt.L0*(Math.pow(4,Xt+1)-1)/3,De=Xt=>yt.overlap*Ft(Xt+1),te=[];for(let Xt=0;Xt<yt.n;Xt++){let At=Ft(Xt),xe=1<<Xt,jt=Xt===yt.n-1,en=At===1?r:Math.ceil(r/At)+1,gn=At===1?o:Math.ceil(o/At)+1,Nn=Xt<=1&&s,Un=Xt===0&&s&&yt.n>1,hn=fe(Xt)&&!jt,yn=Xt>0&&fe(Xt-1),on="casc"+(jt?"T":"")+(Nn?"D":"")+(Un?"U":"")+(hn?"B":"");te.push({c:Xt,s:At,T:xe,nx:en,ny:gn,top:jt,tw:en*xe,th:gn*xe,shift:At===1?0:-.5,maxReloc:At===1?0:.75*At,t0:Xt===0?0:Dt(Xt-1),tB:Dt(Xt),t1:jt?1e9:Dt(Xt)+De(Xt),bfix:hn,winA:Xt===0||yn?[-1e6,1]:[Dt(Xt-1),1/De(Xt-1)],winB:jt||hn?[1e9,1]:[Dt(Xt),1/De(Xt)],angStep:Math.PI*2/Math.pow(4,Xt+1),rays:Math.pow(4,Xt+1),minStep:yt.minStep[Math.min(Xt,yt.minStep.length-1)],maxSteps:yt.maxSteps[Math.min(Xt,yt.maxSteps.length-1)],prog:S(on+(Xt===0?"0":""),qf,(jt?`#define TOP
`:"")+(Xt===0?`#define C0
`:"")+(Nn?`#define DIR
`:"")+(Un?`#define UDIR
`:"")+(hn?`#define BFIX
`:"")),pad:Xt===0?t0/At:0,target:pe(t,{width:en*xe+(Xt===0?t0/At:0),height:gn*xe+(Xt===0?t0/At:0),attachments:Nn?[i,Xt===0?i:M]:[i]}),link:jt?null:pe(t,{width:en,height:gn,attachments:[{}]}),lx:0,ly:0,valid:!1,linkEpoch:0,per:Math.max(1,(yt.per&&yt.per[Xt])|0||(Xt>=Bt?2:1)),ph:yt.ph&&yt.ph[Xt]!=null?yt.ph[Xt]|0:Xt&1,perM:yt.perMove?Math.max(1,yt.perMove[Xt]|0):0,phM:yt.phMove&&yt.phMove[Xt]!=null?yt.phMove[Xt]|0:Xt&1,U:null})}for(let Xt=0;Xt<yt.n;Xt++){let At=te[Xt],xe=Xt+1<yt.n?te[Xt+1]:null;At.U=new Float32Array([At.t0,At.t1,At.winA[0],At.winA[1],At.winB[0],At.winB[1],At.angStep,At.minStep,.5+.25*At.minStep,At.tB,xe?1/xe.tw:0,xe?1/xe.th:0,At.maxReloc,At.s])}for(let Xt of te[0].target.tex)t.bindTexture(t.TEXTURE_2D,Xt),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR_MIPMAP_LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAX_LEVEL,Math.round(Math.log2(t0/te[0].s))),t.generateMipmap(t.TEXTURE_2D);let cn=te[0].s!==1,Ie={name:G,def:yt,casc:te,altFrom:Bt,moveAt:yt.perMove?Math.max(0,+yt.moveAt||0):0,jfa:yt.reach===31?B1:zf,reach:yt.reach===31?31.75:63.75,visTest:yt.visTest!=null?!!yt.visTest:!0,pLink:S("link",Ef),pWide:yt.wide?S("volwide",gf):null,pFinal:S("final"+(cn?"H":""),Rf,f+(cn?`#define HALF
`:"")),lastUsed:Et};return _[G]=Ie,be.live.includes(G)||be.live.push(G),Ie}function P(G){let yt=_[G];if(yt){for(let Ft of yt.casc)Ft.target.dispose(),Ft.link&&Ft.link.dispose();delete _[G],bt===G&&(bt="")}}let J=null,A=0;function q(){if(J)return J;let G=pe(t,{width:D,height:R,attachments:[{...T0(t,e),filter:t.NEAREST},{}]}),yt=ri(t,e,{width:D,height:R},{cellPx:2,quality:"high",tiers:{high:F("med").sub||{}}});return S("halfDown",vf,"","buf"),S("halfUp",kf,f,"buf"),J={down:G,pass:yt,ctx:{gl:t,caps:e,scene:null,gAlbedo:null,env:null,time:0,camera:{x:0,y:0},quality:"high",timer:null,lights:null,fieldStatic:!1,sceneStatic:!1,sceneEmpty:!1,giFull:!1,skyScale:1,guard:0,sceneWide:null,gAlbedoWide:null}},be.live.includes("half")||be.live.push("half"),J}function z(){J&&(J.down.dispose(),J.pass.dispose(),J=null)}let C=G=>G==="med"&&F("med").half===!0;function at(G,yt,Ft,Bt,Ut,ae){let ne=q();A=Et;let fe=i0(Bt,2),Dt=i0(Ut,2),De=w.halfDown;ne.down.bind(),m(De),h(Qe.u_scene,yt),h(Qe.u_albedo,G.gAlbedo||L),t.uniform2i(De.loc.u_par,fe,Dt),t.uniform1f(De.loc.u_sceneScale,Ft.sceneScale!=null?+Ft.sceneScale:1),t.uniform1f(De.loc.u_emitMin,Ft.emitMin!=null?+Ft.emitMin:.02),t.uniform1f(De.loc.u_opq,1/Math.max(.001,Ft.opaqueAt!=null?+Ft.opaqueAt:.5)),Le(t);let te=ne.ctx;te.scene=ne.down.tex[0],te.gAlbedo=ne.down.tex[1],te.env=G.env,te.time=G.time,te.camera.x=Math.floor(Bt/2)+1,te.camera.y=Math.floor(Ut/2)+1,te.fieldStatic=G.fieldStatic===!0,te.sceneStatic=G.sceneStatic===!0,te.giFull=G.giFull===!0,te.skyScale=typeof G.skyScale=="number"?G.skyScale:1;let cn=!ae&&xt(G);te.skyOff=!!cn;let Ie,Xt;if(ae){let jt=ne.pass.bakeSky(te);Ie=jt?jt.tex:null,Xt=jt?jt.dir:null}else Ie=ne.pass.render(te),Xt=ne.pass.directionTex;let At=w.halfUp;if(t.disable(t.BLEND),(ae?K:y).bind(),m(At),h(Qe.u_c0,Ie),s&&h(Qe.u_c0dir,Xt),t.uniform2f(At.loc.u_par,fe,Dt),t.uniform2f(At.loc.u_c0Inv,1/D,1/R),qt(At,cn,G,Ft,Bt,Ut),Le(t),ae)return;let xe=ne.pass.debug.stats;be.traced=xe.traced,be.fieldSkipped=xe.fieldSkipped,be.jumped=xe.jumped,bt=""}function xt(G){let yt=G.skyMap;return s&&yt&&yt.tex&&yt.w>0&&yt.h>0?yt:null}let _t=new Float32Array(4);function qt(G,yt,Ft,Bt,Ut,ae){if(G.loc.u_skyCol==null)return;let ne=Bt.sky,fe=typeof Ft.skyScale=="number"?Ft.skyScale:1;_t[0]=yt&&ne?(+ne[0]||0)*fe:0,_t[1]=yt&&ne?(+ne[1]||0)*fe:0,_t[2]=yt&&ne?(+ne[2]||0)*fe:0,_t[3]=yt?1:0,t.uniform4fv(G.loc.u_skyCol,_t),h(Qe.u_skyMap,yt?yt.tex:L),t.uniform2i(G.loc.u_skyOff,yt?Ut-(yt.x|0):0,yt?ae-(yt.y|0):0)}function It(){if(X)return X;X={jfa:[pe(t,{width:D,height:R,attachments:[l]}),pe(t,{width:D,height:R,attachments:[l]})],field:pe(t,{width:D,height:R,attachments:[{filter:t.LINEAR}]}),light:pe(t,{width:D+t0/2,height:R+t0/2,attachments:s?[i,i]:[i]}),emit:pe(t,{width:D+t0/2,height:R+t0/2,attachments:[i]})};for(let G of[...X.light.tex,X.emit.tex[0]])t.bindTexture(t.TEXTURE_2D,G),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR_MIPMAP_LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAX_LEVEL,Math.round(Math.log2(t0/2))),t.generateMipmap(t.TEXTURE_2D);return S("lowSeed",_f,"","buf"),S("lowEmit",Af,"","buf"),S("lowLight",If,f,"buf"),S("lowFinal",Lf,f,"buf"),be.live.includes("low")||be.live.push("low"),X}function Mt(){X&&(X.jfa[0].dispose(),X.jfa[1].dispose(),X.field.dispose(),X.light.dispose(),X.emit.dispose(),X=null)}let it=a.quality==="med"||a.quality==="low"?a.quality:"high",St=0,rt=0,Tt=0,vt=!1,wt=new Float64Array(3),Ot=0,Gt=1,oe=2;wt[Ot]=NaN,wt[Gt]=NaN;let Y=0,ut=!1,Et=0,pt=!1,ft=0,gt=0,bt="",zt=0,Nt=0,V=0,Lt=0,ot="",j=0,Ht=0,Qt=!1,Jt=new Float32Array(2),$t=new Float32Array(4),Kt=new Float32Array(8),re=12,ce=13,ie=new Float32Array(fr*4),_e=new Float32Array(fr*3),me=new Float32Array(3),We=new Uint8Array(16),be={fieldSkipped:!1,lights:0,jumped:!1,skipped:"none",traced:0,live:[],moving:!1,skyMap:!1},ue={prep:!1,field:!1,link:!1,casc:!1,final:!1,mask:0};function Ue(G){let yt=G.sky;wt[oe]=(G.bounce!=null?+G.bounce:1)*1.37+(G.sceneScale!=null?+G.sceneScale:1)*2.11+(G.emitMin!=null?+G.emitMin:.02)*31.7+(G.opaqueAt!=null?+G.opaqueAt:.5)*5.3+(G.skyBelow!=null?+G.skyBelow:1)*7.9+(G.absorption!=null?+G.absorption:.008)*113.1+(G.solidDepth!=null?+G.solidDepth:4)*.61+(G.emitterOpacity!=null?+G.emitterOpacity:.1)*17.3+(G.bgOpacity!=null?+G.bgOpacity:0)*23.9+(G.lightGain!=null?+G.lightGain:.35)*3.3+(G.edgeFade!=null?+G.edgeFade*.0731:0)+(G.lowPool!=null?+G.lowPool*.0519:0)+(G.lowShadows===!1?.77:0)+(G.cadence!=null?+G.cadence:2)*.013+(G.cadenceFrom!=null?+G.cadenceFrom:0)*.0171+(yt?(+yt[0]||0)*41.3+(+yt[1]||0)*57.1+(+yt[2]||0)*71.9:0)}function wn(){be.live.length=0;for(let G in _)be.live.push(G);J&&be.live.push("half"),X&&be.live.push("low"),W&&be.live.push("shared")}function Xe(){for(let G in _)(G!==it||C(it))&&Et-_[G].lastUsed>ai&&P(G);X&&it!=="low"&&Et-j>ai&&Mt(),J&&!C(it)&&Et-A>ai&&z(),W&&(it==="low"||C(it))&&Et-Ht>ai&&U(),wn()}function An(G){G!==p&&(p=G,x=r+2*G,I=o+2*G,b++,U(),$n())}function $n(){pt=!1,Lt=0,wt[Gt]=NaN,bt="",rt=0,Tt=0,wt[Ot]=NaN,Y=0;for(let G in _)for(let yt of _[G].casc)yt.valid=!1;J&&J.pass.resetHistory()}function Ne(G,yt,Ft,Bt){et.use(),t.uniform2i(et.loc.u_fsize,yt,Ft);let Ut=0;for(let ae=0;ae<Bt.length;ae++)G[1-Ut].bind(),h(Qe.u_seeds,G[Ut].tex[0]),t.uniform1i(et.loc.u_step,Bt[ae]),Le(t),Ut=1-Ut;return G[Ut].tex[0]}function Ce(G,yt,Ft,Bt){t.uniform2i(G.loc.u_N,yt.nx,yt.ny),t.uniform1fv(G.loc.u_s,yt.U,ce,1),Jt[0]=yt.shift-i0(Ft,yt.s)+p,Jt[1]=yt.shift-i0(Bt,yt.s)+p,t.uniform2fv(G.loc.u_poff,Jt),t.uniform1fv(G.loc.u_maxReloc,yt.U,re,1)}function xn(G,yt,Ft,Bt){t.uniform1fv(G.loc.u_sU,yt.U,ce,1),Jt[0]=yt.shift-i0(Ft,yt.s)+p,Jt[1]=yt.shift-i0(Bt,yt.s)+p,t.uniform2fv(G.loc.u_poffU,Jt),t.uniform1fv(G.loc.u_maxRelocU,yt.U,re,1)}function Re(G,yt,Ft,Bt,Ut,ae,ne,fe,Dt,De){let te=Bt.casc,cn=te.length,Ie=nt();Bt.pWide&&!Ie.vol2&&(Ie.vol2=pe(t,{width:x,height:I,attachments:[i]}));let Xt=pt&&!De?Math.max(0,Ft.bounce!=null?+Ft.bounce:1):0,At=De?null:xt(G),xe=!De&&(!!At||G.skyOff===!0);if(be.skyMap=!!At,Bt.lastUsed=Et,Ht=Et,Ut&&Ut.begin("gi.prep"),!ue.prep){Ie.prep.bind(),m(B),h(Qe.u_scene,yt);let Fe=p>0&&G.gAlbedoWide?G.gAlbedoWide:null;h(Qe.u_albedo,Fe||G.gAlbedo||L),h(Qe.u_prev,y.tex[0]),t.uniform2i(B.loc.u_prevShift,ae-ft-p,ne-gt-p),t.uniform2i(B.loc.u_prevSize,r,o),t.uniform2i(B.loc.u_albOff,Fe?0:-p,Fe?0:-p);let ye=Bt.def.legacy?0:Math.min(p,Ft.edgeFade!=null?Math.max(0,+Ft.edgeFade):W1);Kt[0]=Xt,Kt[1]=Ft.sceneScale!=null?+Ft.sceneScale:1,Kt[2]=Ft.emitMin!=null?+Ft.emitMin:.02,Kt[3]=1/Math.max(.001,Ft.opaqueAt!=null?+Ft.opaqueAt:.5),Kt[4]=ye>0?1/ye:0,t.uniform1fv(B.loc.u_bounce,Kt,0,1),t.uniform1fv(B.loc.u_sceneScale,Kt,1,1),t.uniform1fv(B.loc.u_emitMin,Kt,2,1),t.uniform1fv(B.loc.u_opq,Kt,3,1),t.uniform1fv(B.loc.u_edgeFade,Kt,4,1),Le(t)}let jt=Ie.prep.tex[1];h(Qe.u_surf,Ie.prep.tex[0]),h(Qe.u_vol,jt),Bt.pWide&&(ue.prep||(Ie.vol2.bind(),m(Bt.pWide),Le(t)),jt=Ie.vol2.tex[0],h(Qe.u_vol,jt)),Ut&&Ut.end();let en=!De&&(Dt||G.fieldStatic===!0)&&bt===Bt.name&&zt===ae&&Nt===ne;if(be.fieldSkipped=en,!en&&!ue.field){Ut&&Ut.begin("gi.field"),Ie.jfa[0].bind(),H.use(),Le(t);let Fe=Ne(Ie.jfa,x,I,Bt.jfa);Ie.field.bind(),$.use(),h(Qe.u_seeds,Fe),Kt[5]=Bt.reach,t.uniform1fv($.loc.u_reach,Kt,5,1),Le(t),Ut&&Ut.end(),bt=Bt.name,zt=ae,Nt=ne,V++}h(Qe.u_field,Ie.field.tex[0]);let gn=Ft.cadence!=null?Ft.cadence|0:2,Nn=Ft.cadenceFrom!=null?Math.max(1,Ft.cadenceFrom|0):-1,Un=Bt.def.legacy?St:rt+Tt,hn=!De&&(ut||Y>0)&&Bt.moveAt>0;be.moving=hn;let yn=0;for(let Fe=0;Fe<cn;Fe++){let ye=te[Fe],ve=Nn>=0?Fe>=Nn?2:1:hn&&ye.perM>0?ye.perM:ye.per,g=hn&&ye.perM>0?ye.phM:ye.ph;We[Fe]=De||fe||gn<2||!ye.valid||ve<2||(Un+g)%ve===0?1:0,We[Fe]&&!(ue.casc||ue.mask&1<<Fe)&&(yn|=1<<Fe)}if(De||(be.traced=yn),!ue.link){Ut&&Ut.begin("gi.link");let Fe=Bt.pLink,ye=!1;for(let ve=0;ve<cn-1;ve++){let g=te[ve],T=te[ve+1];!We[ve]||g.linkEpoch===V||(ye||(m(Fe),ye=!0),g.link.bind(),t.uniform1f(Fe.loc.u_visTest,Bt.visTest||!g.bfix?1:0),Ce(Fe,g,ae,ne),t.uniform2i(Fe.loc.u_NUi,T.nx,T.ny),xn(Fe,T,ae,ne),Le(t),g.linkEpoch=V)}Ut&&Ut.end()}Ut&&Ut.begin("gi.casc");let on=Ft.sky,Jn=typeof G.skyScale=="number"?G.skyScale:1;me[0]=on?(+on[0]||0)*Jn:0,me[1]=on?(+on[1]||0)*Jn:0,me[2]=on?(+on[2]||0)*Jn:0,De?(me[0]=1,me[1]=1,me[2]=1):xe&&(me[0]=0,me[1]=0,me[2]=0);let Cn=Ft.skyBelow!=null?+Ft.skyBelow:1,Ra=(Ft.absorption!=null?Math.max(0,+Ft.absorption||0):.008)*u,fa=Ft.emitterOpacity!=null?Math.min(1,Math.max(0,+Ft.emitterOpacity||0)):.1,Va=Ft.bgOpacity!=null?Math.min(1,Math.max(0,+Ft.bgOpacity||0)):0;$t[0]=Cn,$t[1]=Ra,$t[2]=fa,$t[3]=Va;for(let Fe=cn-1;Fe>=0;Fe--){if(!(yn&1<<Fe))continue;let ye=te[Fe],ve=ye.prog;if(ye.target.bind(),m(ve),Ce(ve,ye,ae,ne),Fe===0){let g=i0(Math.floor(ae/ye.s),ye.pad),T=i0(Math.floor(ne/ye.s),ye.pad);t.clearBufferfv(t.COLOR,0,Da),s&&t.clearBufferfv(t.COLOR,1,Da),t.viewport(g,T,ye.nx,ye.ny),t.uniform2i(ve.loc.u_fcOff,g,T)}else t.uniform2i(ve.loc.u_fcOff,0,0);if(t.uniform1i(ve.loc.u_T,ye.T),t.uniform1fv(ve.loc.u_t0,ye.U,0,1),t.uniform1fv(ve.loc.u_t1,ye.U,1,1),t.uniform2fv(ve.loc.u_winA,ye.U,2,2),t.uniform2fv(ve.loc.u_winB,ye.U,4,2),t.uniform1fv(ve.loc.u_angStep,ye.U,6,1),t.uniform1fv(ve.loc.u_minStep,ye.U,7,1),t.uniform1fv(ve.loc.u_hit,ye.U,8,1),t.uniform1i(ve.loc.u_maxSteps,ye.maxSteps),t.uniform3fv(ve.loc.u_sky,me),t.uniform1fv(ve.loc.u_skyBelow,$t,0,1),t.uniform1fv(ve.loc.u_sigma,$t,1,1),t.uniform2fv(ve.loc.u_absorb,$t,2,2),!ye.top){let g=te[Fe+1];h(Qe.u_upper,g.target.tex[0]),Fe===0&&s&&h(Qe.u_upperDir,g.target.tex[1]),h(Qe.u_link,ye.link.tex[0]),t.uniform2f(ve.loc.u_NU,g.nx,g.ny),t.uniform1i(ve.loc.u_TU,g.T),t.uniform2fv(ve.loc.u_invTexU,ye.U,10,2),xn(ve,g,ae,ne),t.uniform1fv(ve.loc.u_tB,ye.U,9,1),t.uniform2f(ve.loc.u_upShift,g.valid?Math.floor(ae/g.s)-g.lx:0,g.valid?Math.floor(ne/g.s)-g.ly:0)}Le(t),ye.lx=Math.floor(ae/ye.s),ye.ly=Math.floor(ne/ye.s),ye.valid=!0}Ut&&Ut.end(),Ut&&Ut.begin("gi.final");let Yn=te[0],e0=Bt.pFinal;if((De?K:y).bind(),m(e0),h(Qe.u_c0,Yn.target.tex[0]),ue.final||t.generateMipmap(t.TEXTURE_2D),s&&(h(Qe.u_c0dir,Yn.target.tex[1]),ue.final||t.generateMipmap(t.TEXTURE_2D)),Ce(e0,Yn,ae,ne),t.uniform2i(e0.loc.u_c0Off,i0(Math.floor(ae/Yn.s),Yn.pad),i0(Math.floor(ne/Yn.s),Yn.pad)),Jt[0]=1/(Yn.nx+Yn.pad),Jt[1]=1/(Yn.ny+Yn.pad),t.uniform2fv(e0.loc.u_c0Inv,Jt),t.uniform2f(e0.loc.u_guard,p,p),Kt[6]=Math.max(.05,(Ft.solidDepth!=null?+Ft.solidDepth:4)/u),t.uniform1fv(e0.loc.u_solidDepth,Kt,6,1),qt(e0,At,G,Ft,ae,ne),ue.final||Le(t),Ut&&Ut.end(),De){for(let Fe=0;Fe<cn;Fe++)te[Fe].valid=!1;bt=""}}function Ct(G,yt,Ft,Bt,Ut,ae){let ne=It();j=Et;let fe=i0(Ut,2),Dt=i0(ae,2);Bt&&Bt.begin("gi.field");let De=w.lowSeed;ne.jfa[0].bind(),m(De),h(Qe.u_scene,yt),t.uniform2i(De.loc.u_par,fe,Dt),t.uniform2i(De.loc.u_guard,p,p),Le(t);let te=Ne(ne.jfa,D,R,G1);ne.field.bind(),$.use(),h(Qe.u_seeds,te),t.uniform1f($.loc.u_reach,15),Le(t),Bt&&Bt.end(),Bt&&Bt.begin("gi.final");let cn=G.lights,Ie=cn?Math.min(typeof G.lightCount=="number"?G.lightCount:cn.length,cn.length):0,Xt=Ft.lightGain!=null?+Ft.lightGain:.35,At=0;for(let yn=0;yn<Ie&&At<fr;yn++){let on=cn[yn];if(!on||!(on.intensity>0)||!(on.radius>0))continue;let Jn=on.gi??1;if(!(Jn>0))continue;let Cn=on.color;ie[At*4]=on.x,ie[At*4+1]=on.y,ie[At*4+2]=on.radius,ie[At*4+3]=on.intensity*Xt*Jn,_e[At*3]=Cn?Cn[0]:1,_e[At*3+1]=Cn?Cn[1]:1,_e[At*3+2]=Cn?Cn[2]:1,At++}be.lights=At;let xe=w.lowLight,jt=i0(Math.floor(Ut/2),t0/2),en=i0(Math.floor(ae/2),t0/2),gn=Ft.lowPool!=null?Math.max(0,+Ft.lowPool||0):Of;if(gn>0){let yn=w.lowEmit;ne.emit.bind(),t.clearBufferfv(t.COLOR,0,Da),t.viewport(jt,en,D,R),m(yn),h(Qe.u_scene,yt),t.uniform2i(yn.loc.u_par,fe,Dt),t.uniform2i(yn.loc.u_guard,p,p),t.uniform2f(yn.loc.u_fcOff,jt,en),t.uniform1f(yn.loc.u_sceneScale,Ft.sceneScale!=null?+Ft.sceneScale:1),t.uniform1f(yn.loc.u_emitMin,Ft.emitMin!=null?+Ft.emitMin:.02),Le(t),h(Qe.u_emit,ne.emit.tex[0]),t.generateMipmap(t.TEXTURE_2D)}else h(Qe.u_emit,ne.emit.tex[0]);ne.light.bind(),t.clearBufferfv(t.COLOR,0,Da),s&&t.clearBufferfv(t.COLOR,1,Da),t.viewport(jt,en,D,R),m(xe),t.uniform2f(xe.loc.u_fcOff,jt,en),h(Qe.u_fieldL,ne.field.tex[0]),t.uniform2f(xe.loc.u_par,fe,Dt),t.uniform2f(xe.loc.u_invLow,1/D,1/R),t.uniform1i(xe.loc.u_n,At),t.uniform4fv(xe.loc.u_lpos,ie),t.uniform3fv(xe.loc.u_lcol,_e);let Nn=Ft.sky,Un=typeof G.skyScale=="number"?G.skyScale:1;me[0]=Nn?(+Nn[0]||0)*Un:0,me[1]=Nn?(+Nn[1]||0)*Un:0,me[2]=Nn?(+Nn[2]||0)*Un:0,t.uniform3fv(xe.loc.u_sky,me),t.uniform1f(xe.loc.u_sigma,Ft.absorption!=null?Math.max(0,+Ft.absorption||0):.008),t.uniform1f(xe.loc.u_shadows,Ft.lowShadows===!1?0:1),t.uniform2f(xe.loc.u_emitInv,1/(D+t0/2),1/(R+t0/2)),t.uniform1f(xe.loc.u_pool,gn),Le(t);let hn=w.lowFinal;y.bind(),m(hn),h(Qe.u_scene,yt),h(Qe.u_c0,ne.light.tex[0]),t.generateMipmap(t.TEXTURE_2D),s&&(h(Qe.u_c0dir,ne.light.tex[1]),t.generateMipmap(t.TEXTURE_2D)),t.uniform2f(hn.loc.u_par,fe,Dt),t.uniform2f(hn.loc.u_c0Off,jt,en),t.uniform2f(hn.loc.u_c0Inv,1/(D+t0/2),1/(R+t0/2)),t.uniform2i(hn.loc.u_guard,p,p),t.uniform1f(hn.loc.u_solidDepth,Math.max(.05,Ft.solidDepth!=null?+Ft.solidDepth:4)),Le(t),Bt&&Bt.end(),bt="",be.traced=0,be.fieldSkipped=!1}let ke={directionTex:s?y.tex[1]:null,encoding:s?{type:"linear",range:1}:{type:"sqrt",range:16},profile:!1,render(G){if(!G||!G.scene)return y.tex[0];let yt=G.quality;yt!==it&&(yt==="high"||yt==="med"||yt==="low")&&(it=yt);let Ft=G.env&&G.env.gi||Nf,Bt=G.camera,Ut=(Bt?Math.floor(+Bt.x||0):0)-1,ae=(Bt?Math.floor(+Bt.y||0):0)-1,ne=ke.profile&&G.timer?G.timer:null,fe=G.sceneWide&&G.guard>0&&ke.wantsGuard(it)?G.guard|0:0;fe!==p&&An(fe),Et++,it==="low"?j=Et:C(it)?A=Et:(Ht=Et,_[it]&&(_[it].lastUsed=Et)),(Et&63)===0&&Xe();let Dt=fe>0?G.sceneWide:G.scene,De=typeof G.skyScale=="number"?G.skyScale:1,te=it==="low"?null:xt(G);Ue(Ft);let cn=wt[oe]+De*.917+(te?.0613+(te.rev|0)%4096*37e-5:0)+(G.skyOff===!0?.0291:0),Ie=Ft.sky;if(G.sceneEmpty===!0&&!(De>0&&Ie&&(Ie[0]>0||Ie[1]>0||Ie[2]>0))){Qt||(y.bind(),t.colorMask(!0,!0,!0,!0),t.clearBufferfv(t.COLOR,0,Da),s&&t.clearBufferfv(t.COLOR,1,Da),Qt=!0);for(let en in _)for(let gn of _[en].casc)gn.valid=!1;return pt=!0,ft=Ut,gt=ae,Lt=0,bt="",be.skipped="empty",be.traced=0,be.fieldSkipped=!0,y.tex[0]}Qt=!1;let Xt=typeof G.time=="number"?G.time:NaN,At=Xt-wt[Ot];if(vt=pt&&(At<0||At>Y1),wt[Ot]=Xt,vt){pt=!1,rt=0,Tt=0;for(let en in _)for(let gn of _[en].casc)gn.valid=!1}let xe=G.sceneStatic===!0&&pt&&Ut===ft&&ae===gt&&cn===wt[Gt]&&it===ot;if(xe&&G.giFull!==!0){if(Lt>=U1)return be.skipped="static",y.tex[0];Lt++}else Lt=0;wt[Gt]=cn,ot=it,be.skipped="none",vt||(At===0?Tt++:(rt++,Tt=0));let jt=it==="low"||C(it)?0:Z(it).moveAt;if(jt>0&&pt&&!vt&&Math.max(Math.abs(Ut-ft),Math.abs(ae-gt))>=jt?Y=K1:Y>0&&Y--,t.disable(t.BLEND),t.disable(t.DEPTH_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SCISSOR_TEST),t.disable(t.CULL_FACE),t.disable(t.DITHER),t.colorMask(!0,!0,!0,!0),St++,it==="low")Ct(G,Dt,Ft,ne,Ut,ae);else if(C(it))at(G,Dt,Ft,Ut,ae,!1);else{let en=Z(it);if(Re(G,Dt,Ft,en,ne,Ut,ae,xe||G.giFull===!0||vt,!1,!1),vt&&!en.def.legacy)for(let gn=1;gn<j1;gn++)pt=!0,ft=Ut,gt=ae,Re(G,Dt,Ft,en,ne,Ut,ae,!0,!0,!1)}return be.jumped=vt,pt=!0,ft=Ut,gt=ae,t.activeTexture(t.TEXTURE0),y.tex[0]},bakeSky(G){if(!G)return K&&(K.dispose(),K=null),J&&J.pass.bakeSky(null),null;let yt=G.quality==="med"||G.quality==="low"||G.quality==="high"?G.quality:it;if(!s||!G.scene||yt==="low")return null;let Ft=G.env&&G.env.gi||Nf,Bt=G.camera,Ut=(Bt?Math.floor(+Bt.x||0):0)-1,ae=(Bt?Math.floor(+Bt.y||0):0)-1,ne=G.sceneWide&&G.guard>0&&ke.wantsGuard(yt)?G.guard|0:0;return ne!==p&&An(ne),K||(K=pe(t,{width:r,height:o,attachments:[i,M]})),t.disable(t.BLEND),t.disable(t.DEPTH_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SCISSOR_TEST),t.disable(t.CULL_FACE),t.disable(t.DITHER),t.colorMask(!0,!0,!0,!0),C(yt)?at(G,ne>0?G.sceneWide:G.scene,Ft,Ut,ae,!0):Re(G,ne>0?G.sceneWide:G.scene,Ft,Z(yt),null,Ut,ae,!0,!1,!0),t.activeTexture(t.TEXTURE0),{tex:K.tex[0],dir:K.tex[1]}},lowPool(){return Of>0},wantsGuard(G){return(G==="high"||G==="med")&&F(G).guard!==!1},setQuality(G){G!=="high"&&G!=="med"&&G!=="low"||(it=G,G==="low"?(It(),j=Et):C(G)?(q(),A=Et):(Z(G).lastUsed=Et,nt(),Ht=Et),wn())},resetHistory:$n,dispose(){for(let G in w)t.deleteProgram(w[G].program);for(let G in _)P(G);Mt(),z(),U(),y.dispose(),K&&(K.dispose(),K=null),t.deleteTexture(L)},debug:{width:r,height:o,isFloat:s,stats:be,skip:ue,get quality(){return it},get guard(){return p},get frame(){return St},get tier(){return it==="low"?null:C(it)?q().pass.debug.tier:Z(it)},get half(){return J?J.pass:null},get low(){return X},out:y,get targets(){let G=nt();return{prep:G.prep,vol2:G.vol2,jfa:G.jfa,field:G.field,out:y}},freeIdle:Xe,expire(){for(let G in _)_[G].lastUsed=-1e9;j=-1e9,Ht=-1e9,A=-1e9,Xe()},jfaSteps:zf,useLegacy(G){ut!==!!G&&(ut=!!G,$n())},get legacy(){return ut},get moveHold(){return Y},defineTier(G,yt){yt?v[G]={...Os[G],...yt}:delete v[G],delete k[G],P(G),G==="med"&&z(),$n()},taps(){if(C(it))return J?J.pass.debug.taps():[];let G=it==="low"?null:_[it];if(!G||!s)return[];let yt=t.createFramebuffer(),Ft=[];t.bindFramebuffer(t.FRAMEBUFFER,yt);for(let Bt of G.casc){let Ut=Bt.target.width,ae=Bt.target.height,ne=new Float32Array(Ut*ae*4);t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,Bt.target.tex[Bt.c===0?1:0],0),t.readBuffer(t.COLOR_ATTACHMENT0),t.readPixels(0,0,Ut,ae,t.RGBA,t.FLOAT,ne);let fe=0;for(let Dt=Bt.c===0?2:3;Dt<ne.length;Dt+=4)fe+=ne[Dt];Ft.push(Math.round(fe))}return t.bindFramebuffer(t.FRAMEBUFFER,null),t.deleteFramebuffer(yt),Ft}}};return ke}var Qe,Os,t0,zf,B1,G1,U1,Y1,j1,Of,W1,K1,ai,Nf,Da,i0,Ns=Ve(()=>{Kn();Ff();Qe={u_scene:0,u_albedo:1,u_prev:2,u_surf:3,u_vol:4,u_seeds:5,u_field:6,u_upper:7,u_link:8,u_c0:9,u_c0dir:10,u_fieldL:11,u_upperDir:12,u_emit:13,u_skyMap:14},Os={high:{s0:1,L0:1,n:5,wide:!1,fix:"bilinear",overlap:1.5,per:[1,1,2,4,4],ph:[0,0,1,0,2],perMove:[1,1,1,2,2],phMove:[0,0,0,0,1],moveAt:3,maxSteps:[5,10,16,20,28],minStep:[1,1,1.25,1.5,1.75]},med:{half:!0,guard:!1,sub:{s0:1,L0:1,n:5,wide:!1,fix:"bilinear",overlap:1.5,per:[1,1,2,4,4],ph:[0,0,1,0,2],perMove:[1,1,1,2,2],phMove:[0,0,0,0,1],moveAt:2,maxSteps:[5,10,16,20,28],minStep:[1,1,1.25,1.5,1.75]}}},t0=32,zf=[1,32,16,8,4,2,1],B1=[1,16,8,4,2,1],G1=[1,8,4,2,1],U1=12,Y1=.25,j1=3,Of=1,W1=0,K1=6,ai=300,Nf=Object.freeze({}),Da=new Float32Array(4),i0=(t,e)=>(t%e+e)%e});function Df(t,e,n,a={}){let r=a.pad??1,o=n.width-2*r,s=n.height-2*r,i=!!e.floatTargets,l=Math.min(e.maxTextureSize,8192),c=null,f=null,u=null,d=null,p=new Int32Array(4),x=new Float32Array(2),I=new Float32Array(4),b={tex:null,x:0,y:0,w:0,h:0,rev:0},w=!1;function S(){c||(c=Ee(t,Ge,X1,"sky.add"),c.use(),t.uniform1i(c.loc.u_tex,0),t.uniform1i(c.loc.u_dir,1),f=Ee(t,Ge,V1,"sky.resolve"),f.use(),t.uniform1i(f.loc.u_acc,0))}return{ok:i,get map(){return b.tex?b:null},get building(){return w},get bytes(){return(u?u.width*u.height*4:0)+(d?d.width*d.height*8:0)},begin(m,h,M,y,L,D){if(!i||!(M>0&&y>0)||M>l||y>l)return!1;S();let R=!!u&&u.width===M&&u.height===y&&b.x===m&&b.y===h;if(!(!!L&&R&&!!b.tex))u&&(u.width!==M||u.height!==y)&&(u.dispose(),u=null),u||(u=pe(t,{width:M,height:y,attachments:[{}]})),D&&R||(b.tex=null),b.x=m,b.y=h,b.w=M,b.h=y,p[0]=0,p[1]=0,p[2]=M,p[3]=y;else{let X=L,K=Math.max(0,Math.floor(X[0])),B=Math.max(0,Math.floor(X[1]));p[0]=K,p[1]=B,p[2]=Math.max(0,Math.min(M,Math.ceil(X[0]+X[2]))-K),p[3]=Math.max(0,Math.min(y,Math.ceil(X[1]+X[3]))-B)}return d&&(d.width!==M||d.height!==y)&&(d.dispose(),d=null),d||(d=pe(t,{width:M,height:y,attachments:[{internalFormat:t.RGBA16F,format:t.RGBA,type:t.HALF_FLOAT}]})),d.bind(),t.disable(t.BLEND),t.enable(t.SCISSOR_TEST),t.scissor(p[0],p[1],p[2],p[3]),t.clearBufferfv(t.COLOR,0,I),t.disable(t.SCISSOR_TEST),w=!0,!0},add(m,h,M,y,L,D){if(!w||!d||!c)return;let R=M-b.x,W=y-b.y,X=Math.max(p[0],R),K=Math.max(p[1],W),B=Math.min(p[0]+p[2],R+o),H=Math.min(p[1]+p[3],W+s);B<=X||H<=K||(d.bind(),t.enable(t.SCISSOR_TEST),t.scissor(X,K,B-X,H-K),t.enable(t.BLEND),t.blendFunc(t.ONE,t.ONE),c.use(),t.activeTexture(t.TEXTURE1),t.bindTexture(t.TEXTURE_2D,h),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,m),t.uniform2i(c.loc.u_org,R,W),x[0]=o,x[1]=s,t.uniform2fv(c.loc.u_view,x),x[0]=1/Math.max(1,L),x[1]=1/Math.max(1,D),t.uniform2fv(c.loc.u_ramp,x),t.uniform1i(c.loc.u_pad,r),Le(t),t.disable(t.BLEND),t.disable(t.SCISSOR_TEST))},finish(){if(!w||!d||!u||!f){w=!1;return}u.bind(),t.disable(t.BLEND),t.enable(t.SCISSOR_TEST),t.scissor(p[0],p[1],p[2],p[3]),f.use(),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,d.tex[0]),Le(t),t.disable(t.SCISSOR_TEST),d.dispose(),d=null,w=!1,b.tex=u.tex[0],b.rev=b.rev+1|0},cancel(){d&&(d.dispose(),d=null),w=!1},release(){d&&(d.dispose(),d=null),u&&(u.dispose(),u=null),b.tex=null,b.w=0,b.h=0,w=!1},dispose(){d&&d.dispose(),u&&u.dispose(),d=null,u=null,b.tex=null,w=!1,c&&t.deleteProgram(c.program),f&&t.deleteProgram(f.program),c=null,f=null}}}var Cf,X1,V1,Pf=Ve(()=>{Kn();Cf=`#version 300 es
precision highp float;
precision highp int;
precision highp sampler2D;
`,X1=`${Cf}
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
`,V1=`${Cf}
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
`});function Cs(t,e,n){let a=n.width,r=n.height,o=Je(n.viewWidth||n.width-2,n.viewHeight||n.height-2),s=Math.ceil(a/2),i=Math.ceil(r/2),l=s+1,c=i+1,f=T0(t,e),u={filter:t.LINEAR},d=pe(t,{width:l,height:c,attachments:[u]}),p=pe(t,{width:l,height:c,attachments:[{...f,...u}]}),x=pe(t,{width:l,height:c,attachments:[{...f,...u}]});for(let et of[p,x])t.bindTexture(t.TEXTURE_2D,et.tex[0]),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR_MIPMAP_LINEAR),t.generateMipmap(t.TEXTURE_2D);t.bindTexture(t.TEXTURE_2D,null);let I=pe(t,{width:s,height:i,attachments:[{...f,...u}]}),b=Ee(t,Ge,J1,"shafts.mask"),w={},S=et=>w[et]||(w[et]=[0,1,2].map($=>Ee(t,Ge,Z1(et,$),`shafts.march${$}.${et}`))),m="high",h=et=>Math.max(3,Math.min(12,Math.round(Math.cbrt(et))));S(h(ur.high));let M={u_gAux:{tex:null,unit:0},u_gAlbedo:{tex:null,unit:1},u_anchor:new Int32Array(2),u_z:new Float32Array(4),u_glow:new Float32Array(4),u_k:new Float32Array(4),u_midOcc:.15,u_glowB:new Float32Array(4),u_glowC:new Float32Array(2),u_glowD:new Float32Array(4),u_glowE:new Float32Array(2),u_glowPow:1},y={u_src:{tex:null,unit:0},u_srcTexel:new Float32Array([1/l,1/c]),u_anchor:new Float32Array(2),u_fragOff:new Float32Array(2),u_light:new Float32Array(3),u_march:new Float32Array(4),u_soft:0,u_color:new Float32Array(3),u_streak:new Float32Array(4),u_phase:new Float32Array(4),u_ref:new Float32Array(4),u_camera:new Float32Array(2),u_breathe:new Float32Array(2)},L=new Float32Array(13),D=null,R=null,W=null,X=null,K=null,B=null,H=[];return{render(et){let $=et.env||{},nt=$.shafts||{},U=nt.streak||{};t.disable(t.BLEND),t.disable(t.DEPTH_TEST),t.disable(t.SCISSOR_TEST),t.disable(t.CULL_FACE),t.disable(t.STENCIL_TEST),t.colorMask(!0,!0,!0,!0);let _=ge(nt.intensity,.75);if(nt.enabled===!1||nt.enabled===void 0&&!$.shafts||_<=0||!et.gAux)return L[0]=0,et.shaftBeam=L,I.bind(),t.clearColor(0,0,0,0),t.clear(t.COLOR_BUFFER_BIT),t.bindFramebuffer(t.FRAMEBUFFER,null),I.tex[0];let v=et.camera,k=v?Math.floor(v.x):0,F=v?Math.floor(v.y):0,Z=nt.anchor==="screen",N=Z?0:k+1&1,P=Z?0:F+1&1,J=+et.time||0,A=ge(nt.fps,12),q=A>0?Math.floor(J*A)/A:J,z=ge(nt.zNear,.5),C=Math.max(ge(nt.zFar,.95),z+.01),at=Math.min(1,Math.max(0,ge(nt.occlusion,.4))),xt=at*at*oi,_t=Math.min(oi,1/Math.max(1,ge(nt.sourceDepth,20*o))),qt=nt.source||$.sky&&$.sky.glow||null,It=$.well&&typeof $.well.x=="number"?$.well:null,Mt=It?ge(It.parallax,.25):0,it=et.cameraF?+et.cameraF.x||0:k,St=It?Math.floor(it*Mt):0,rt=et.cameraF?+et.cameraF.y||0:F,Tt=It&&typeof It.y=="number"?It.y-Math.floor(rt*Mt)+1:0;M.u_gAux.tex=et.gAux,M.u_gAlbedo.tex=et.gAlbedo||et.gAux,M.u_anchor[0]=N,M.u_anchor[1]=P,M.u_z[0]=z,M.u_z[1]=C,M.u_z[2]=ge(nt.zFrame,.2),M.u_z[3]=Math.max(0,ge(nt.farGain,.9));let vt=qt?ge(qt.radius,.6):.6;M.u_glow[0]=It?It.x-St+1:(qt?ge(qt.x,.5):.5)*a,M.u_glow[1]=Tt+(qt?ge(qt.y,0):0)*r,M.u_glow[2]=1/Math.max(1,vt*r),M.u_glow[3]=qt||It?Math.min(1,Math.max(0,ge(nt.glowWeight,1))):0,M.u_glowB[0]=1/Math.max(1,(qt?ge(qt.radiusY,vt):vt)*r),M.u_glowPow=Math.min(4,Math.max(.5,qt?ge(qt.power,1):1));let wt=nt.sources&&nt.sources.length?nt.sources[0]:null;if(wt&&M.u_glow[3]>0){let ot=ge(wt.radius,.3);M.u_glowB[1]=Math.max(0,ge(wt.weight,.5)),M.u_glowB[2]=typeof wt.worldX=="number"?wt.worldX-Math.floor(it*(Mt||.25))+1:ge(wt.x,.5)*a,M.u_glowB[3]=typeof wt.worldY=="number"?wt.worldY-Math.floor(rt*(Mt||.25))+1:ge(wt.y,0)*r,M.u_glowC[0]=1/Math.max(1,ot*r),M.u_glowC[1]=1/Math.max(1,ge(wt.radiusY,ot)*r)}else M.u_glowB[1]=0;let Ot=nt.sources&&nt.sources.length>1?nt.sources[1]:null;if(Ot&&M.u_glow[3]>0){let ot=ge(Ot.radius,.3);M.u_glowD[0]=Math.max(0,ge(Ot.weight,.5)),M.u_glowD[1]=typeof Ot.worldX=="number"?Ot.worldX-Math.floor(it*(Mt||.25))+1:ge(Ot.x,.5)*a,M.u_glowD[2]=typeof Ot.worldY=="number"?Ot.worldY-Math.floor(rt*(Mt||.25))+1:ge(Ot.y,0)*r,M.u_glowE[0]=1/Math.max(1,ot*r),M.u_glowE[1]=1/Math.max(1,ge(Ot.radiusY,ot)*r)}else M.u_glowD[0]=0;M.u_k[0]=xt,M.u_k[1]=_t,M.u_k[2]=et.gAlbedo?Math.max(0,ge(nt.skyLum,0)):0,M.u_k[3]=1/oi,M.u_midOcc=Math.max(0,ge(nt.midOcclusion,.15)),d.bind(),b.use(),b.set(M),Le(t);let Gt=h(ge(nt.samples,ur[et.quality]||ur[m]||ur.high)),oe=S(Gt),ut=Math.max(8,ge(nt.density,1.5)*r)/(Gt*Gt*Gt),Et=Math.log(Math.min(1,Math.max(.5,ge(nt.decay,.985))))*32/r,pt=nt.mode?nt.mode==="radial":!!nt.origin;if(pt){let ot=nt.origin||ad;y.u_light[0]=ge(ot[0],.5)*a,y.u_light[1]=ge(ot[1],-.35)*r,y.u_light[2]=1}else{let ot=nt.dir||$.sun&&$.sun.dir||rd,j=+ot[0]||0,Ht=+ot[1]||0,Qt=Math.hypot(j,Ht);Qt<1e-6?(j=0,Ht=1):(j/=Qt,Ht/=Qt),y.u_light[0]=-j,y.u_light[1]=-Ht,y.u_light[2]=0}y.u_anchor[0]=N,y.u_anchor[1]=P;let ft=nt.color||od,gt=_*H1;y.u_color[0]=ge(ft[0],1)*gt,y.u_color[1]=ge(ft[1],1)*gt,y.u_color[2]=ge(ft[2],1)*gt;let bt=Math.max(3,U.count>0?a/U.count:ge(U.scale,36*o));y.u_streak[0]=1/bt,y.u_streak[1]=Math.min(1,Math.max(0,ge(U.contrast,.26))),y.u_streak[2]=Math.max(0,ge(nt.noise,0)),y.u_streak[3]=Math.max(0,ge(nt.motes,0));let zt=j0($,ge(U.speed,0))*q/bt+(It?0:k*ge(U.parallax,.1)/bt),Nt=ge(U.sway,0)>0?ge(U.sway,0)*Math.sin(6.2831853*J/Math.max(1,cr($,ge(U.swayPeriod,24))))/bt:0;y.u_phase[0]=zt+Nt+3.7,y.u_phase[1]=-zt*1.7+Nt*2.37+31.7,y.u_phase[2]=zt*.45+Nt*.41+7.3,y.u_phase[3]=j0($,q*.06),y.u_ref[0]=pt?Math.max(60,Math.hypot(y.u_light[0]-a/2,y.u_light[1]-r/2)):1,y.u_ref[1]=It?M.u_glow[0]:a/2,y.u_ref[2]=r/2,y.u_ref[3]=J,y.u_breathe[0]=Math.max(0,ge(U.breathe,0)),y.u_breathe[1]=6.2831853*J/Math.max(.5,cr($,ge(U.breathePeriod,6.5))),L[0]=1,L[1]=y.u_streak[0],L[2]=y.u_phase[0],L[3]=y.u_phase[1],L[4]=y.u_phase[2],L[5]=y.u_light[0],L[6]=y.u_light[1],L[7]=y.u_ref[1],L[8]=y.u_ref[2],L[9]=y.u_light[2],L[10]=y.u_ref[0],L[11]=y.u_breathe[0],L[12]=y.u_breathe[1],et.shaftBeam=L,y.u_camera[0]=k,y.u_camera[1]=F;let V=Math.max(0,ge(nt.softness,.4));y.u_soft=V;let Lt=ut;for(let ot=0;ot<3;ot++){let j=ot===0?p:ot===1?x:I;y.u_src.tex=ot===0?d.tex[0]:ot===1?p.tex[0]:x.tex[0],y.u_fragOff[0]=ot===2?0:-N,y.u_fragOff[1]=ot===2?0:-P,y.u_march[0]=Lt,y.u_march[1]=Math.exp(Et*Lt),y.u_march[2]=1-Math.exp(-_t*ut),y.u_march[3]=oi,j.bind(),oe[ot].use(),oe[ot].set(y),Le(t),ot<2&&V>0&&(t.bindTexture(t.TEXTURE_2D,j.tex[0]),t.generateMipmap(t.TEXTURE_2D)),Lt*=Gt}return t.activeTexture(t.TEXTURE1),t.bindTexture(t.TEXTURE_2D,null),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,null),t.bindFramebuffer(t.FRAMEBUFFER,null),I.tex[0]},outWidth:s,outHeight:i,canFreeze:!!e.floatTargets,freezeBegin(et){let $=1,nt=0,U=[];for(let _ of et)U.push(nt),$=Math.max($,_.w),nt+=_.h+nd;return nt=Math.max(1,nt),(!D||D.width!==$||D.height!==nt)&&(D&&D.dispose(),D=pe(t,{width:$,height:nt,attachments:[{...f,...u}]})),(!R||R.width!==$||R.height!==nt)&&(R&&R.dispose(),R=pe(t,{width:$,height:nt,attachments:[{...f},{...f}]})),(!W||W.width!==$||W.height!==nt)&&(W&&W.dispose(),W=pe(t,{width:$,height:nt,attachments:[{...f}]})),K||(K=Ee(t,Ge,Q1,"shafts.freezeAdd"),X=Ee(t,Ge,td,"shafts.freezeMax"),B=Ee(t,Ge,ed,"shafts.freezeEnd")),H=et.map((_,v)=>({y:U[v],w:_.w,h:_.h})),t.disable(t.SCISSOR_TEST),t.disable(t.BLEND),t.clearColor(0,0,0,0),R.bind(),t.clear(t.COLOR_BUFFER_BIT),W.bind(),t.clear(t.COLOR_BUFFER_BIT),t.bindFramebuffer(t.FRAMEBUFFER,null),U},freezeAdd(et,$,nt){let U=H[et];!R||!K||!U||(R.bind(),t.enable(t.SCISSOR_TEST),t.scissor(0,U.y,U.w,U.h),t.enable(t.BLEND),t.blendFunc(t.ONE,t.ONE),t.useProgram(K.program),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,I.tex[0]),t.uniform1i(K.loc.u_src,0),t.uniform2i(K.loc.u_off,$,U.y+nt),Le(t),W&&X&&(W.bind(),t.scissor(0,U.y,U.w,U.h),t.blendEquation(t.MAX),t.useProgram(X.program),t.uniform1i(X.loc.u_src,0),t.uniform2i(X.loc.u_off,$,U.y+nt),Le(t),t.blendEquation(t.FUNC_ADD)),t.disable(t.BLEND),t.disable(t.SCISSOR_TEST),t.bindTexture(t.TEXTURE_2D,null),t.bindFramebuffer(t.FRAMEBUFFER,null))},freezeEnd(et,$=.15,nt=.6){if(!(!R||!D||!B||!W)){D.bind(),t.disable(t.BLEND),t.disable(t.SCISSOR_TEST),t.clearColor(0,0,0,0),t.clear(t.COLOR_BUFFER_BIT),t.useProgram(B.program),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,R.tex[0]),t.activeTexture(t.TEXTURE1),t.bindTexture(t.TEXTURE_2D,R.tex[1]),t.activeTexture(t.TEXTURE2),t.bindTexture(t.TEXTURE_2D,W.tex[0]),t.uniform1i(B.loc.u_sum,0),t.uniform1i(B.loc.u_cnt,1),t.uniform1i(B.loc.u_max,2),t.uniform2f(B.loc.u_range,$,Math.max(nt,$+.001)),t.enable(t.SCISSOR_TEST);for(let U=0;U<H.length;U++){let _=H[U];t.scissor(0,_.y,_.w,_.h),t.uniform1f(B.loc.u_peak,et?Math.min(1,Math.max(0,+et[U]||0)):0),Le(t)}t.disable(t.SCISSOR_TEST),t.activeTexture(t.TEXTURE2),t.bindTexture(t.TEXTURE_2D,null),t.activeTexture(t.TEXTURE1),t.bindTexture(t.TEXTURE_2D,null),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,null),t.bindFramebuffer(t.FRAMEBUFFER,null)}},freezeRelease(){R&&(R.dispose(),R=null),W&&(W.dispose(),W=null),H=[]},get frozenTexture(){return D?D.tex[0]:null},get frozenWidth(){return D?D.width:0},get frozenHeight(){return D?D.height:0},setQuality(et){m=et in ur?et:"high",S(h(ur[m]))},get maskTexture(){return d.tex[0]},dispose(){d.dispose(),p.dispose(),x.dispose(),I.dispose(),D&&(D.dispose(),D=null),R&&(R.dispose(),R=null),W&&(W.dispose(),W=null),X&&t.deleteProgram(X.program),K&&t.deleteProgram(K.program),B&&t.deleteProgram(B.program),t.deleteProgram(b.program);for(let et in w)for(let $ of w[et])t.deleteProgram($.program)}}}var ur,oi,H1,$1,J1,Z1,Q1,td,ed,nd,ad,rd,od,ge,Ds=Ve(()=>{Kn();wa();ee();ur={high:512,med:216,low:125},oi=1,H1=.4,$1=`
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
}`,J1=`#version 300 es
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
}`,Z1=(t,e)=>`#version 300 es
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
}`;Q1=`#version 300 es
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
}`,td=`#version 300 es
precision highp float; precision highp int; precision highp sampler2D;
uniform sampler2D u_src;
uniform ivec2 u_off;
out vec4 o_color;
void main() {
  ivec2 t = ivec2(gl_FragCoord.xy) - u_off;
  ivec2 size = textureSize(u_src, 0);
  if (t.x < 0 || t.y < 0 || t.x >= size.x || t.y >= size.y) discard;
  o_color = texelFetch(u_src, t, 0);
}`,ed=`#version 300 es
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
}`,nd=2,ad=[.5,-.35],rd=[.35,.94],od=[1,1,1],ge=(t,e)=>typeof t=="number"&&Number.isFinite(t)?t:e});function Bs(t,e,n){let a=n.depth||un,r=n.width,o=n.height,s=Je(n.viewWidth||n.width-2,n.viewHeight||n.height-2),i=Math.min(1,s),l=Math.ceil((r+8)/8)*8,c=Math.ceil((o+8)/8)*8,f=[{...T0(t,e),filter:t.LINEAR}];if(e.floatTargets)try{let A=[{internalFormat:t.R11F_G11F_B10F,format:t.RGB,type:t.UNSIGNED_INT_10F_11F_11F_REV,filter:t.LINEAR}];pe(t,{width:4,height:4,attachments:A}).dispose(),f=A}catch{}let u=(A,q)=>pe(t,{width:A,height:q,attachments:f}),d=u(l/2,c/2),p=u(l/4,c/4),x=u(l/8,c/8),I=u(l/2,c/2),b=u(r,o),w=u(l/4,c/4),S=new Float32Array([2/l,2/c]),m=new Float32Array([4/l,4/c]),h=new Float32Array([8/l,8/c]),M=Ee(t,Ge,id,"bloom.extract"),y=Ee(t,Ge,sd,"bloom.down"),L=Ee(t,Ge,ld,"bloom.downblur"),D=Ee(t,Ge,cd,"bloom.combine"),R=Ee(t,Ge,ud,"bloom.resolve"),W=Ee(t,Ge,fd,"bloom.glow"),X=new Float32Array([1/l,1/c,0,0]),K=new Float32Array(2),B={u_src:{tex:null,unit:0},u_srcTexel:null,u_spread:1,u_thr:new Float32Array(2),u_vsize:new Float32Array([l,c,0,0]),u_winN:0,u_win:new Float32Array(Ps*4)},H=Ee(t,Ge,hd,"bloom.quant"),et={internalFormat:t.R8,format:t.RED,type:t.UNSIGNED_BYTE,filter:t.NEAREST},$=null;try{$=[pe(t,{width:r,height:o,attachments:[f[0],et]}),pe(t,{width:r,height:o,attachments:[f[0],et]})]}catch{$=null}let nt=0,U=NaN,_=NaN,v={u_src:{tex:b.tex[0],unit:0},u_prev:{tex:null,unit:1},u_shift:new Int32Array(2),u_q:new Float32Array(3),u_glow:{tex:w.tex[0],unit:2},u_glowP:X,u_glowAnchor:K,u_gAux:{tex:null,unit:3},u_dw:new Float32Array(4),u_gsd:0,u_clsAnchor:new Int32Array(ze*2),u_clsZ:new Float32Array(ze).fill(-10),u_clsWorld:0,u_clsSky:-1,u_clsCount:1},k=Math.round(a.behind*255)+.5,F={u_hdr:{tex:null,unit:0},u_gAux:{tex:null,unit:1},u_anchor:new Int32Array(2),u_p:new Float32Array(4),u_max:6},Z={u_src:{tex:null,unit:0},u_srcTexel:S,u_spread:1,u_anchor:new Float32Array(2)},N={u_src:Z.u_src,u_srcTexel:S,u_anchor:Z.u_anchor,u_addGlow:0,u_glow:{tex:w.tex[0],unit:2},u_glowP:X,u_glowAnchor:K},P={u_l1:{tex:d.tex[0],unit:0},u_l2:{tex:p.tex[0],unit:1},u_l3:{tex:x.tex[0],unit:2},u_t1:S,u_t2:m,u_t3:h,u_w:new Float32Array(3)},J=()=>(b.bind(),t.clearColor(0,0,0,0),t.clear(t.COLOR_BUFFER_BIT),t.bindFramebuffer(t.FRAMEBUFFER,null),b.tex[0]);return{render(A,q){let z=A.env||{},C=z.bloom||{};t.disable(t.BLEND),t.disable(t.DEPTH_TEST),t.disable(t.SCISSOR_TEST),t.disable(t.CULL_FACE),t.disable(t.STENCIL_TEST),t.colorMask(!0,!0,!0,!0);let at=vn(C.intensity,1.6);if(C.enabled===!1||at<=0||!q||!A.gAux)return J();let xt=A.camera,_t=xt?Math.floor(xt.x):0,qt=xt?Math.floor(xt.y):0,It=((_t-1)%8+8)%8,Mt=((qt-1)%8+8)%8;F.u_hdr.tex=q,F.u_gAux.tex=A.gAux,F.u_anchor[0]=It,F.u_anchor[1]=Mt,F.u_p[0]=vn(C.threshold,.95),F.u_p[1]=1/Math.max(.001,vn(C.knee,.5)),F.u_p[2]=Math.max(0,vn(C.emissive,.8)),F.u_p[3]=Math.max(0,vn(C.sky,.1)),F.u_max=Math.max(.1,vn(C.max,6)),d.bind(),M.use(),M.set(F),Le(t),t.activeTexture(t.TEXTURE1),t.bindTexture(t.TEXTURE_2D,null);let it=Math.max(0,vn(C.halo,.1));Z.u_src.tex=d.tex[0],Z.u_srcTexel=S,p.bind(),y.use(),y.set(Z),Le(t),Z.u_src.tex=p.tex[0],Z.u_srcTexel=m,Z.u_spread=Math.min(40,Math.max(8*i,vn(C.radius,10*s)))/22,x.bind(),L.use(),L.set(Z),Le(t);let St=C.glow||md,rt=Math.max(0,vn(St.gain,1.8))*at;if(X[2]=rt,K[0]=It,K[1]=Mt,rt>0){B.u_src.tex=p.tex[0],B.u_srcTexel=m,B.u_spread=Math.min(40,Math.max(6*i,vn(St.radius,8*s)))/11.2,B.u_thr[0]=Math.max(0,vn(St.threshold,.02)),B.u_thr[1]=1/Math.max(.001,vn(St.knee,.04)),B.u_vsize[2]=It,B.u_vsize[3]=Mt;let wt=0,Ot=St.points===!1?null:A.lights,Gt=Math.max(4,vn(St.window,10*s)),oe=A.pointRampFrame===A.frame;if(Ot)for(let Y=0;Y<Ot.length&&wt<Ps;Y++){let ut=Ot[Y];if(ut.kind!==1||ut.soft||!(ut.intensity>0)||ut.x<-48||ut.y<-48||ut.x>r+48||ut.y>o+48)continue;let Et=wt*4,pt=Math.min(2.5,Math.max(.5,ut.radius/96));B.u_win[Et]=ut.x,B.u_win[Et+1]=ut.y,B.u_win[Et+2]=Gt*pt,B.u_win[Et+3]=Math.min(1,ut.intensity)*(oe&&typeof ut.ramp=="number"?ut.ramp:1),wt++}B.u_winN=wt,Ot&&wt===0?X[2]=0:(w.bind(),W.use(),W.set(B),Le(t))}let Tt=Math.max(0,vn(C.tight,1.4));P.u_w[0]=at*Tt*.6,P.u_w[1]=at*Tt*.9,P.u_w[2]=at*it*dd,I.bind(),D.use(),D.set(P),Le(t),t.activeTexture(t.TEXTURE2),t.bindTexture(t.TEXTURE_2D,null),t.activeTexture(t.TEXTURE1),t.bindTexture(t.TEXTURE_2D,null);let vt=Math.max(0,vn(C.quant,.05));if(Z.u_src.tex=I.tex[0],Z.u_srcTexel=S,Z.u_anchor[0]=It,Z.u_anchor[1]=Mt,N.u_addGlow=vt>0&&$?0:1,b.bind(),R.use(),R.set(N),Le(t),t.activeTexture(t.TEXTURE2),t.bindTexture(t.TEXTURE_2D,null),A.bloomQuantized=!1,vt>0&&$){let wt=$[nt],Ot=$[1-nt],Gt=_t-U,oe=qt-_,Y=!(Math.abs(Gt)<=64&&Math.abs(oe)<=64);v.u_prev.tex=Ot.tex[1],v.u_shift[0]=Y?1e4:Gt,v.u_shift[1]=Y?0:oe,v.u_q[0]=vt,v.u_q[1]=Math.min(.45,Math.max(0,vn(C.hyst,.2))),v.u_q[2]=vn(C.half,0)>0?1:0;let ut=A.cls;return v.u_gAux.tex=A.gAux,v.u_dw[0]=ut?Math.min(1,Math.max(0,vn(C.ditherFar,0))):0,v.u_dw[1]=ut?Math.min(1,Math.max(0,vn(C.dither,0))):0,v.u_dw[2]=ut&&X[2]>0?Math.max(0,vn(St.step,0)):0,v.u_dw[3]=k,v.u_gsd=Math.min(1,Math.max(0,vn(St.stepDither,0))),ut&&(v.u_clsAnchor=ut.anchor,v.u_clsZ=ut.z,v.u_clsWorld=ut.world,v.u_clsSky=ut.sky,v.u_clsCount=ut.count),wt.bind(),H.use(),H.set(v),Le(t),U=_t,_=qt,nt=1-nt,A.bloomQuantized=!0,t.activeTexture(t.TEXTURE3),t.bindTexture(t.TEXTURE_2D,null),t.activeTexture(t.TEXTURE2),t.bindTexture(t.TEXTURE_2D,null),t.activeTexture(t.TEXTURE1),t.bindTexture(t.TEXTURE_2D,null),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,null),t.bindFramebuffer(t.FRAMEBUFFER,null),wt.tex[0]}return t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,null),t.bindFramebuffer(t.FRAMEBUFFER,null),b.tex[0]},resetHistory(){U=NaN,_=NaN},dispose(){for(let A of[d,p,x,w,I,b])A.dispose();if($)for(let A of $)A.dispose();for(let A of[M,y,L,D,R,H,W])t.deleteProgram(A.program)}}}var Pa,id,sd,ld,cd,Ps,fd,Bf,ud,hd,dd,md,vn,Gs=Ve(()=>{Kn();E0();Na();rn();ee();Pa=`#version 300 es
precision highp float; precision highp int; precision highp sampler2D;
`,id=Pa+`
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
}`,sd=Pa+`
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
}`,ld=Pa+`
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
}`,cd=Pa+`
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
}`,Ps=6,fd=Pa+`#define GLOW_LIGHTS ${Ps}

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
}`,Bf=`
uniform sampler2D u_glow;    // wide glow, quarter res (world-anchored like the pyramid)
uniform vec4 u_glowP;        // xy = 1 / virtual full-res size, z = gain (0 = off)
uniform vec2 u_glowAnchor;
vec3 glowAt() {
  if (u_glowP.z <= 0.0) return vec3(0.0);
  vec2 uv = (gl_FragCoord.xy + u_glowAnchor) * u_glowP.xy, h = u_glowP.xy * 2.0;
  return 0.25 * u_glowP.z * (textureLod(u_glow, uv + vec2(-h.x, -h.y), 0.0).rgb + textureLod(u_glow, uv + vec2(h.x, -h.y), 0.0).rgb
                           + textureLod(u_glow, uv + vec2(-h.x, h.y), 0.0).rgb + textureLod(u_glow, uv + vec2(h.x, h.y), 0.0).rgb);
}`,ud=Pa+`
uniform sampler2D u_src;
uniform vec2 u_srcTexel;
uniform vec2 u_anchor;
uniform float u_addGlow;     // 1: no quantise pass follows \u2014 the smooth glow is added here
${Bf}
out vec4 o_color;
void main() {
  vec3 c = textureLod(u_src, (gl_FragCoord.xy + u_anchor) * 0.5 * u_srcTexel, 0.0).rgb;
  if (u_addGlow > 0.5) c += glowAt();
  o_color = vec4(c, 1.0);
}`,hd=Pa+`
${pa}
${ea}
uniform sampler2D u_src;     // smooth glow, BUF size
uniform sampler2D u_prev;    // r = level chosen last frame (0, 1, 2 \u2192 0, 85, 170 / 255)
uniform sampler2D u_gAux;    // r = z byte: which layer the pixel belongs to
uniform ivec2 u_clsAnchor[MAX_CLS];   // per scroll class: dither anchor (the grade pass's)
uniform ivec2 u_shift;       // previous buffer px = this px + shift (camera travel); x > 9000: no history
uniform vec3 u_q;            // x quantum (linear), y hysteresis (share of a level), z = 1: a half level below the first
uniform vec4 u_dw;           // dither width of a level edge (share of a level): x behind the play plane, y on it;
                             // z = step of the smooth glow behind the play plane (linear; 0 = smooth); w = z byte above which a pixel is behind
uniform float u_gsd;         // dither between two steps of the point lights' glow (0 = flat steps, 1 = a full ordered gradient)
${Bf}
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
}`,dd=3.5;md=Object.freeze({}),vn=(t,e)=>typeof t=="number"&&Number.isFinite(t)?t:e});var eu={};Yh(eu,{AMBIENT_CEILING:()=>Hf,BLOOM_LAND:()=>Zf,BLOOM_LAND_GAIN:()=>Qf,DEBUG_VIEW_NAMES:()=>Xf,DEFAULT_HEIGHT:()=>Wf,DEFAULT_WIDTH:()=>jf,GI_GUARD_DEFAULT:()=>Kf,LIGHT_ENV_FIELDS:()=>af,LIGHT_PASS_SLOTS:()=>Vf,PAD:()=>_a,RIM_PLANE:()=>ii,RIM_SOLID:()=>$f,captureToDataURL:()=>tu,createRenderer:()=>bd,createResolvedEnv:()=>Jf,getLightPass:()=>yd,registerLightPass:()=>xd,resolveEnv:()=>si});function xd(t,e){if(!(t in li))throw new Error(`registerLightPass: unknown slot "${t}" (${Vf.join(", ")})`);li[t]=e}function Jf(){let t=e=>new Float32Array(e);return{camF:new Float64Array(2),camI:new Int32Array(2),time:t(1),skyTop:t(3),skyBottom:t(3),skyGlowColor:t(3),skyGlow:t(3),ambNear:t(3),ambFar:t(3),sunColor:t(3),sun:t(4),gi:t(4),light:t(4),fogNear:t(3),fogFar:t(3),fog:t(4),fog2:t(4),shaft:t(3),gain:t(2),lightGain:.35,grade:t(8),tint:t(3),opts:t(4),palette:null,paletteB:null,dark:0,darkFar:0,darkNow:0,darkT:0,darkEnv:null,farAmbNear:t(3),farAmbFar:t(3),farSun:t(3),frame:t(4),shaftCol:t(4),shaftQ:t(4),far:t(4),far2:t(4),misc:t(4),matK:t(4),warm:t(4),pt:t(4),ptT:t(3),ptV:t(3),ptOpt:t(4),ptN:t(2),ptTint:t(3),ptColor:t(4),ptNear:t(3),ptQ:t(4),spark:t(4),pool:t(4),ptDith:t(4),ptBreath:t(2),glowL:t(2),ptW:t(4),poolQ:t(4),ptArrive:-1,actor:t(4),toe:t(4),area:t(4*Ma),areaCount:0,areaCol:t(4*Ma),areaK:t(4*Ma),areaLv:t(3),rim:t(4),rimCol:t(4),rimK:t(4),rimP:t(4),playExt:Int32Array.of(-va,-va,va,va),fogL:t(12),fogLK:t(12),post:t(4),land:t(4),cls:null,skyGlowPar:0,skyGlowParY:0,giFar:t(4),frz:t(4),frzBand:t(4*ze),frzOverlay:!1,frzBeam:t(13),frzTex:null,ctx:null,darkMap:{on:!1,cols:0,rows:0,data:null,x:0,y:0,tile:8,mean:1,version:0},darkU:t(4),giSkyL:t(3),ambNear0:t(3),ambFar0:t(3),sunColor0:t(3),skyLv:t(4),skyRamp:t(12),toe2:t(4),ambL:t(12)}}function si(t,e,n,a,r){let o=Je(a,r),s=t.sky||we,i=s.glow||we;zn(e.skyTop,s.top,.03,.03,.03),zn(e.skyBottom,s.bottom,.05,.05,.05),zn(e.skyGlowColor,i.color,0,0,0),e.skyGlow[0]=st(i.x,.5),e.skyGlow[1]=st(i.y,.1),e.skyGlow[2]=st(i.radius,.6);let l=t.ambient||we;zn(e.ambNear,l.near,.3,.3,.3),zn(e.ambFar,l.far,.4,.4,.4);let c=t.sun||we,f=c.enabled===!1?0:st(c.intensity,t.sun?1:.6);zn(e.sunColor,c.color,1,1,1),e.sunColor[0]*=f,e.sunColor[1]*=f,e.sunColor[2]*=f;let u=.35,d=.94;c.dir&&c.dir.length>=2&&(u=+c.dir[0]||0,d=+c.dir[1]||0);let p=Math.sqrt(u*u+d*d);p<1e-6?(u=0,d=1):(u/=p,d/=p),e.sun[0]=-u,e.sun[1]=-d,e.sun[2]=st(c.wrap,.6),e.sun[3]=Math.min(1,Math.max(0,st(c.face,1)));let x=t.gi||we;e.gi[0]=st(x.intensity,1),e.gi[1]=st(x.depthFalloff,2),e.gi[2]=st(x.normal,.7),e.gi[3]=st(x.dirSign,1),e.gain[0]=st(x.emissiveGain,1),e.gain[1]=st(x.bgGain,.3)*e.gain[0],e.lightGain=st(x.lightGain,.35);let I=t.grade||we;e.light[0]=st(t.fgLight,.1),e.light[1]=st(t.emissiveGain,.5),e.light[2]=st(I.bands,0),e.light[3]=st(s.gain,1);let b=t.fog||we;zn(e.fogNear,b.near,.21,.21,.21),zn(e.fogFar,b.far,.52,.52,.52),e.fog[0]=t.fog?st(b.density,.825):0,e.fog[1]=st(b.start,.46),e.fog[2]=st(b.heightFalloff,0),e.fog[3]=st(b.mist,0),e.fog2[0]=st(b.baseY,NaN),e.fog2[1]=1/Math.max(1,st(b.heightRange,r)),e.fog2[2]=1/Math.max(4,st(b.mistScale,90*o)),e.fog2[3]=j0(t,st(b.mistSpeed,6*o));let w=t.shafts||we;e.shaft[0]=st(w.zNear,.5),e.shaft[1]=Math.max(st(w.zFar,.95),e.shaft[0]+.01),e.shaft[2]=w.enabled===!1||w.enabled===void 0&&!t.shafts?0:st(w.gain,1),e.frzOverlay=w.overlay==="far";let S=t.bloom||we;e.grade[0]=st(I.exposure,1),e.grade[1]=st(I.contrast,1),e.grade[2]=st(I.saturation,1),e.grade[3]=Math.min(1,Math.max(0,st(I.dither,.03)));let m=t.dof;if(m&&typeof m=="object"&&m.enabled!==!1){let rt=Math.max(.005,st(m.range,(un.playMax-un.playMin)*.5+.02));e.grade[4]=st(m.focus,(un.playMin+un.playMax)*.5),e.grade[5]=rt,e.grade[6]=Math.min(1,Math.max(0,st(m.strength,.6))),e.grade[7]=1/rt}else e.grade[4]=0,e.grade[5]=0,e.grade[6]=0,e.grade[7]=0;zn(e.tint,I.tint,1,1,1),e.palette=t.palette??null,e.paletteB=t.paletteB??null,e.opts[0]=Math.min(1,Math.max(0,st(I.shoulder,.6))),e.opts[1]=e.paletteB!==null?Math.min(1,Math.max(0,st(t.paletteMix,0))):0,e.opts[2]=0,e.opts[3]=S.enabled===!1?0:st(S.gain,1),n&&(e.ctx=n,n.cls=e.cls);let h=t.well;if(e.skyGlowPar=0,e.skyGlowParY=0,h&&typeof h.x=="number"){let rt=st(h.parallax,.25);e.cls&&e.cls.far>=0?(e.skyGlow[0]=h.x/a,e.skyGlowPar=rt,typeof h.y=="number"&&(e.skyGlow[1]+=h.y/r,e.skyGlowParY=rt)):(e.skyGlow[0]=(h.x-Math.floor(e.camF[0]*rt))/a,typeof h.y=="number"&&(e.skyGlow[1]=(h.y-Math.floor(e.camF[1]*rt))/r))}let M=e.darkMap,y=!!(M&&M.on&&M.data),L=Math.min(1,Math.max(0,st(t.dark,0)*Math.max(0,st(t.darkGain,1)))),D=y?L*M.mean:L,R=1-D;e.dark=L;let W=L;if(typeof t.darkFar=="number"){let rt=Math.min(1,Math.max(0,t.darkFar*Math.max(0,st(t.darkFarGain,1)))),Tt=e.time[0],vt=Tt-e.darkT;e.darkEnv!==t||!(vt>=0)||vt>1?e.darkNow=rt:vt>0&&(e.darkNow+=(rt-e.darkNow)*(1-Math.exp(-vt*Math.max(0,st(t.darkFarRate,3.5)))),Math.abs(rt-e.darkNow)<.002&&(e.darkNow=rt)),e.darkT=Tt,e.darkEnv=t,W=Math.round(e.darkNow*500)/500}e.darkFar=W;let X=1-W,K=Math.min(1,Math.max(0,st(t.darkAmbient,.6))),B=1-K*D;n&&(n.skyScale=R),e.darkU[0]=L,e.darkU[1]=K,e.darkU[2]=R,e.darkU[3]=y?1:0,zn(e.giSkyL,x.sky,0,0,0),e.giSkyL[0]*=R,e.giSkyL[1]*=R,e.giSkyL[2]*=R;for(let rt=0;rt<3;rt++)e.ambNear0[rt]=e.ambNear[rt],e.ambFar0[rt]=e.ambFar[rt],e.sunColor0[rt]=e.sunColor[rt],e.farAmbNear[rt]=e.ambNear[rt]*X,e.farAmbFar[rt]=e.ambFar[rt]*X,e.farSun[rt]=e.sunColor[rt]*X,e.ambNear[rt]*=B,e.ambFar[rt]*=B,e.sunColor[rt]*=R,e.fogNear[rt]*=X,e.fogFar[rt]*=X;e.shaft[2]*=X,e.light[3]*=X;let H=Math.max(0,st(x.far,gd))*X*e.gi[0];zn(e.giFar,x.sky,0,0,0),e.giFar[0]*=H,e.giFar[1]*=H,e.giFar[2]*=H,e.giFar[3]=e.cls&&e.cls.far>=0?1:0;let et=t.frame&&(t.frame.length>=3?t.frame:t.frame.color);et&&et.length>=3?(zn(e.frame,et,0,0,0),e.frame[3]=Math.min(.5,Math.max(.01,st(t.frame.length>=3?void 0:t.frame.z,e.frameZ0??un.frameZ)))):e.frame[3]=0;let $=w.streak||we,nt=st(w.intensity,.75)*.4;zn(e.shaftCol,w.color,1,1,1),e.shaftCol[0]*=nt,e.shaftCol[1]*=nt,e.shaftCol[2]*=nt,e.shaftCol[3]=Math.min(1,Math.max(0,st($.contrast,.26)));let U=c.farWellRange||we;e.shaftQ[0]=Math.max(0,Math.round(st(w.levels,3))),e.shaftQ[1]=Math.max(.001,st(w.levelTop,.9)),e.shaftQ[2]=st(U[0],.05),e.shaftQ[3]=Math.max(st(U[1],.35),e.shaftQ[2]+.001);let _=!!(t.shafts&&typeof t.shafts=="object"&&t.shafts.enabled!==!1);e.far[0]=_?Math.min(1,Math.max(0,st(c.farWell,0))):0,!_&&st(c.farWell,0)>0&&!Gf&&(Gf=!0,console.warn("[renderer] env.sun.farWell needs env.shafts (the well is the shaft haze): ignored, the far layers take the key everywhere. Light far planes without visible haze: shafts.intensity 0; shade part of a band: sun.farShadow + castKeyShade / paintKeyShade.")),e.far[1]=Math.max(.05,st(t.litClamp,.7)),e.far[2]=Math.max(0,st(b.mistFps,10)),e.far[3]=Math.min(1,Math.max(0,st(b.form,0)));let v=c.farShadow;e.far2[0]=v==null||v===!1?0:1,e.far2[1]=Math.min(1,Math.max(0,typeof v=="number"?v:.15)),e.far2[2]=Math.min(1,Math.max(0,st((t.ambient||we).form,0))),e.far2[3]=Math.min(1,Math.max(0,st(b.hue,0))),e.misc[0]=Math.max(0,st(w.sky,1)),e.misc[1]=Math.min(.5,Math.max(0,st((t.lights||we).penumbra,0))),e.misc[2]=Math.min(1,Math.max(0,st(c.farShadowAir,1))),e.misc[3]=Math.min(1,Math.max(0,st(b.keepShade,0)));let k=t.occlusion||we,F=t.bloom||we;e.matK[1]=Math.min(1,Math.max(0,st(k.fill,.6))),e.matK[2]=Math.min(1,Math.max(0,st(k.key,.3))),e.matK[3]=F.enabled!==!1?Math.max(.05,st(F.threshold,.95))*.98:0;let Z=t.warmCap;if(Z&&typeof Z=="object"){let rt=Z.ratio||we;e.warm[0]=Math.max(.05,st(Z.clamp,.45)),e.warm[1]=Math.min(1,Math.max(.1,st(Z.knee,.6))),e.warm[2]=st(rt[0],1.15),e.warm[3]=st(rt[1],1.6)}else e.warm[0]=1,e.warm[1]=1,e.warm[2]=0,e.warm[3]=0;let N=t.lights||we,P=N.steps||we;e.pt[0]=N.enabled===!1?0:Math.max(0,st(N.k,3)),e.pt[1]=Math.max(.01,st(N.falloff,.55)),e.pt[2]=Math.max(.1,st(N.cutoff,2)),e.pt[3]=Math.min(16,Math.max(0,Math.round(st(N.budget,0))));for(let rt=0;rt<3;rt++){let Tt=P[rt];e.ptT[rt]=Tt?st(Tt[0],Uf[rt]):Uf[rt],e.ptV[rt]=Tt?st(Tt[1],Yf[rt]):Yf[rt]}e.ptOpt[0]=Math.min(1,Math.max(0,st(N.shadowMin,0))),e.ptOpt[1]=Math.max(.5,st(N.soak,28*o)),e.ptOpt[2]=Math.max(.25,st(N.shadow,6*o)),e.ptOpt[3]=Math.max(0,st(N.free,3*o)),e.ptN[0]=st(N.normal,.3),e.ptN[1]=Math.max(1,st(N.stride,2)),zn(e.ptTint,N.tint,1,1,1),N.color&&N.color.length>=3?(zn(e.ptColor,N.color,1,1,1),e.ptColor[3]=1):e.ptColor[3]=0,zn(e.ptNear,N.tintNear,1,1,1);let J=N.spark||we;if(e.ptQ[0]=Math.round(st(N.levels,0)),e.ptQ[1]=Math.min(.95,Math.max(.05,st(N.fade,.4))),e.ptQ[2]=Math.min(1,Math.max(0,st(J.self,.2))),e.ptQ[3]=0,e.spark[0]=e.pt[0]>0&&J.enabled!==!1?Math.max(0,st(J.k,.5)):0,e.spark[1]=Math.max(.2,st(J.reach,1.5)),e.spark[2]=Math.min(1,Math.max(0,st(J.lit,.12))),e.spark[3]=0,t.actorLight&&t.actorLight.length>=3?(zn(e.actor,t.actorLight,0,0,0),e.actor[3]=1):e.actor[3]=0,t.toe&&t.toe.length>=3){let rt=st(t.toe[3],0);zn(e.toe,t.toe,0,0,0),e.toe[3]=rt>0?1+Math.max(1.5,rt):1}else e.toe[3]=0;let A=N.pool||we,q=Math.min(1,Math.max(0,(L-.05)/.25));e.pool[0]=e.pt[0]>0&&A.enabled!==!1?Math.max(0,st(A.k,2.2))*(y?q>0?1:0:q*q*(3-2*q)):0,e.pool[1]=Math.max(.2,st(A.reach,1.8)),e.pool[2]=Math.max(0,st(A.min,.2)),e.pool[3]=A.own===!1?0:1,e.ptDith[0]=Math.min(1,Math.max(0,st(N.dither,.02))),e.ptDith[1]=Math.max(0,Math.round(st(J.levels,3))),e.ptDith[2]=Math.min(1,Math.max(0,st(J.dither,.1))),e.ptDith[3]=0;let z=N.glow||we;e.glowL[0]=e.pt[0]>0?Math.max(0,st(z.k,1)):0,e.glowL[1]=Math.max(.1,st(z.reach,.6)),e.ptW[0]=Math.min(1,Math.max(0,st(N.wobble,.4))),e.ptW[1]=Math.min(1,Math.max(0,st(J.wobble,.35))),e.ptW[2]=Math.min(2,st(A.normal,.55)),e.ptW[3]=1/Math.max(2,st(N.wobbleScale,9*o)),e.poolQ[0]=Math.max(0,Math.round(st(A.levels,0))),e.poolQ[1]=Math.min(1,Math.max(0,st(A.dither,0))),e.poolQ[2]=Math.min(1,Math.max(0,st(A.wobble,e.ptW[0]))),e.poolQ[3]=0,e.ptArrive=st(N.arrive,-1),e.ptBreath[0]=Math.min(.1,Math.max(0,st(N.breath,.02))),e.ptBreath[1]=e.ptBreath[0]>0?6.2831853*Math.floor(e.time[0]*10)/(10*Math.max(.5,cr(t,st(N.breathPeriod,4.2)))):0;let C=i.ramp;if(e.skyLv[0]=e.cls&&e.cls.far>=0?Math.min(4,Math.max(0,Math.round(st(i.levels,s.glow?3:0)))):0,e.skyLv[1]=Math.min(1,Math.max(0,st(i.dither,.2))),e.skyLv[2]=Math.max(0,st(i.radiusY,0)),e.skyLv[3]=C&&C.length>=e.skyLv[0]&&e.skyLv[0]>0?1:0,e.skyLv[3]>0)for(let rt=0;rt<4&&rt<C.length;rt++){let Tt=C[rt]||we;e.skyRamp[rt*3]=st(Tt[0],0),e.skyRamp[rt*3+1]=st(Tt[1],0),e.skyRamp[rt*3+2]=st(Tt[2],0)}let at=t.toeAlbedo;e.toe2[0]=at&&at.length>=2?Math.min(.9,Math.max(0,st(at[0],0))):0,e.toe2[1]=at&&at.length>=2?1/Math.max(1e-4,st(at[1],.05)):0,e.toe2[2]=Math.max(0,st(b.emissiveCut,0)),e.toe2[3]=at?Math.min(0,Math.max(-1,st(at[2],-1))):-1;for(let rt=0;rt<3;rt++){let Tt=rt===0?l.bg1:rt===1?l.bg2:l.bg3,vt=rt*4;Tt&&Tt.length>=3?(e.ambL[vt]=st(Tt[0],0)*X,e.ambL[vt+1]=st(Tt[1],0)*X,e.ambL[vt+2]=st(Tt[2],0)*X,e.ambL[vt+3]=1):e.ambL[vt+3]=0}let xt=t.areaGlow||we,_t=xt.enabled===!1?null:t.areas,qt=Math.max(0,st(xt.gain,1)),It=0;if(_t&&_t.length&&qt>0){let rt=xt.color&&xt.color.length>=3?xt.color:Md,Tt=st(xt.spread,1),vt=Math.min(1,Math.max(0,st(xt.wobble,.25)));for(let Ot=0;Ot<_t.length&&It<Ma;Ot++){let Gt=_t[Ot];if(!Gt||typeof Gt.x!="number"||typeof Gt.y!="number")continue;let oe=typeof Gt.level=="number"?Math.round(Math.min(1,Math.max(0,Gt.level))*8)/8:1;if(!(oe>0))continue;let Y=It*4,ut=(Gt.shape??xt.shape)==="pool";e.area[Y]=Gt.x,e.area[Y+1]=Gt.y,ut?(e.area[Y+2]=Math.max(4,st(Gt.w,80*o)*.5*Tt),e.area[Y+3]=Math.max(4,st(Gt.h,st(Gt.w,80*o))*.5)):(e.area[Y+2]=Math.max(4,st(Gt.w,40*o)*.5*Tt),e.area[Y+3]=Math.max(8,st(Gt.h,st(xt.height,110*o))));let Et=Gt.color&&Gt.color.length>=3?Gt.color:rt,pt=qt*X*Math.max(0,st(Gt.gain,1))*oe;e.areaCol[Y]=Et[0],e.areaCol[Y+1]=Et[1],e.areaCol[Y+2]=Et[2],e.areaCol[Y]*=pt,e.areaCol[Y+1]*=pt,e.areaCol[Y+2]*=pt,e.areaCol[Y+3]=Math.min(1,Math.max(0,st(Gt.onMaterial,st(xt.onMaterial,0)))),e.areaK[Y]=ut?1:0,e.areaK[Y+1]=Math.min(1,Math.max(0,st(Gt.falloff,st(xt.falloff,1)))),e.areaK[Y+2]=ut?vt:0,e.areaK[Y+3]=o===1?0:1/(9*o),It++}let wt=xt.levels||we;e.areaLv[0]=st(wt[0],1),e.areaLv[1]=st(wt[1],.55),e.areaLv[2]=st(wt[2],.25)}e.areaCount=It;let Mt=t.rim,it=Mt&&typeof Mt=="object"&&Mt.enabled!==!1?Math.max(0,st(Mt.gain,1)):0;if(it>0||Mt&&(st(Mt.emissive,0)>0||st(Mt.glow,0)>0)&&Mt.enabled!==!1){let rt=u,Tt=d;Mt.dir&&Mt.dir.length>=2&&(+Mt.dir[0]||+Mt.dir[1])&&(rt=+Mt.dir[0]||0,Tt=+Mt.dir[1]||0);let vt=Math.max(Math.abs(rt),Math.abs(Tt),1e-6);e.rim[0]=0-Math.round(rt/vt),e.rim[1]=0-Math.round(Tt/vt),e.rim[2]=Math.min(4,Math.max(1,Math.round(st(Mt.width,1)))),e.rim[3]=Mt.fg===!1?0:Mt.fg==="all"?2:1;let wt=Mt.plane===!0;if(wt){let oe=Math.hypot(rt,Tt)||1,Y=Math.min(4,Math.max(1,st(Mt.width,ii.width))),ut=Math.round(Y*Math.abs(rt)/oe),Et=Math.round(Y*Math.abs(Tt)/oe);e.rimP[0]=rt>0?0-ut:ut,e.rimP[1]=Tt>0?0-Et:Et,e.rimP[2]=Math.min(24,Math.max(1,Math.round(st(Mt.minThick,ii.minThick*o)))),e.rimP[3]=0,e.rim[3]=Mt.fg===!0?1:Mt.fg==="all"?2:0}else e.rimP[0]=0,e.rimP[1]=0,e.rimP[2]=0,e.rimP[3]=0;let Ot=Mt.color&&Mt.color.length>=3?Mt.color:c.color&&c.color.length>=3?c.color:wd;e.rimCol[0]=Ot[0]*it*X,e.rimCol[1]=Ot[1]*it*X,e.rimCol[2]=Ot[2]*it*X,e.rimCol[3]=1,e.rimK[0]=Math.max(0,st(Mt.emissive,0)),e.rimK[1]=Math.max(0,st(Mt.glow,0));let Gt=wt||Mt.line===!0||Mt.line!==!1&&(Mt.solid!==void 0||Mt.bloom!==void 0);e.rimK[2]=Gt?1+Math.min(1,Math.max(0,st(Mt.solid,wt?ii.solid:$f))):0,e.rimK[3]=Gt&&Mt.bloom!==!0&&S.enabled!==!1?Math.max(.05,st(S.threshold,.95))*.98:0}else e.rimCol[0]=0,e.rimCol[1]=0,e.rimCol[2]=0,e.rimCol[3]=0,e.rimK[0]=0,e.rimK[1]=0,e.rimK[2]=0,e.rimK[3]=0,e.rimP[2]=0;let St=b.layers||we;for(let rt=0;rt<3;rt++){let Tt=rt===0?St.bg1:rt===1?St.bg2:St.bg3,vt=rt*4,wt=Tt&&Tt.color;wt&&wt.length>=3?(e.fogL[vt]=st(wt[0],0)*X,e.fogL[vt+1]=st(wt[1],0)*X,e.fogL[vt+2]=st(wt[2],0)*X,e.fogL[vt+3]=1):e.fogL[vt+3]=0,Tt&&typeof Tt.amount=="number"?(e.fogLK[vt]=2,e.fogLK[vt+1]=Math.min(1,Math.max(0,Tt.amount))):Tt&&typeof Tt.density=="number"?(e.fogLK[vt]=1,e.fogLK[vt+1]=Math.max(0,Tt.density)):(e.fogLK[vt]=0,e.fogLK[vt+1]=0)}e.post[0]=Math.max(0,st(S.quant,.05)),e.post[1]=Math.min(1,Math.max(0,st(I.ditherFar,0))),e.land[0]=Math.min(1,Math.max(0,st(S.land,Zf))),e.land[1]=Math.max(0,st(S.landGain,Qf)),e.land[2]=Math.max(0,st(S.landMax,1.5))}function bd(t,e={}){let n=Math.max(16,Math.round(e.width??jf)),a=Math.max(16,Math.round(e.height??Wf)),r=n+2*_a,o=a+2*_a,s=e.depth,i=s?typeof s.glsl=="string"&&s.Z?s:zr(s):un,l=Object.freeze({width:r,height:o,depth:i,viewWidth:n,viewHeight:a,pad:_a}),c=E=>Number.isInteger(E)?E.toFixed(1):String(E),f=`${i.glsl}#define VIEW_W ${c(n)}
#define VIEW_H ${c(a)}
#define VIEW_HALF vec2(${c(n/2)}, ${c(a/2)})
`,u=e.letterbox??[.027,.031,.039],d=new Float32Array([u[0],u[1],u[2],1]),p=e.autoResize!==!1,x=e.subpixel!==!1,I=!!e.debugGL,b=e.nopasses,w=b===!0||b==="1"||b==="true"||b==="all",S=new Set(Array.isArray(b)?b.map(String):typeof b=="string"&&!w?b.split(",").map(E=>E.trim()):[]),m=E=>!(w||S.has(E)),h,M,y=new $o;y.defaultZ=i.Z.ACTOR;let L=new Zr,D=new Qr(n,a),R,W,X,K,B,H,et,$,nt=null,U=e.passes||{},_=E=>({name:E,factory:U[E]===!1||U[E]===null?null:U[E]||li[E],pass:null,failed:!1,white:pd[E]}),v={sun:_("sun"),gi:_("gi"),shafts:_("shafts"),bloom:_("bloom")},k=Jf();k.frameZ0=i.frameZ;let F=we,Z=[],N=e.quality??"high",P=new Float64Array(4),J=0,A=1,q=2,z=3,C=!1,at=!1,xt=!1,_t=e.profile!==!1,qt=performance.now(),It=e.scale??0,Mt=0,it=0,St=new Float32Array(2),rt=Math.max(0,Math.min(128,(e.guard??Kf)|0)),Tt=null,vt=new Set,wt,Ot=[],Gt=[],oe=Math.round((i.playMax+.02)*255),Y=new Set,ut={layer:null,zb:0};function Et(E,O){let tt=256,ht=-1;for(let kt=0;kt<Gt.length;kt++){let Rt=Gt[kt],se=Math.floor(E-Rt.x),Yt=Math.floor(O-Rt.y);if(se<0||Yt<0||se>=Rt.width||Yt>=Rt.height)continue;let dt=(Yt*Rt.width+se)*4,de=Rt.aux[dt];de===0||de>oe||de>=tt||(tt=de,ht=Rt.albedo[dt+3],ut.layer=Rt,ut.zb=de)}return ht}let pt=0;function ft(){let E=0,O=0,tt=-1;if(Gt.length===0){jt.lightsInSolid=0;return}for(let ht=0;ht<fe;ht++){let kt=Ut[ht];!(kt.intensity>0)||!(kt.radius>0)||Et(kt.x,kt.y)<128||(E++,tt<0&&(tt=ht),O=Math.imul(O^ht+1,16777619),O=Math.imul(O^Math.round(kt.x),16777619),O=Math.imul(O^Math.round(kt.y),16777619))}jt.lightsInSolid=E,E>0&&O!==pt&&Y.size<64&&gt(tt),pt=O}function gt(E){let O=[],tt=0;for(let ht=E;ht<fe;ht++){let kt=Ut[ht];if(!(kt.intensity>0)||!(kt.radius>0))continue;let Rt=Et(kt.x,kt.y);if(Rt<128)continue;let se=kt.name||`${kt.kind}@${Math.round(kt.x)},${Math.round(kt.y)}`;Y.has(se)||(Y.add(se),tt++,O.length<4&&O.push(`${kt.name?`"${kt.name}"`:`#${ht}`} (${["plain","point","spark","glow"][kt.kind]||"plain"} at ${Math.round(kt.x)},${Math.round(kt.y)}: layer "${ut.layer.name}", occ ${Rt}, z ${(ut.zb/255).toFixed(2)})`))}tt!==0&&console.warn(`[renderer] ${tt} light(s) sit INSIDE a play-plane occluder: ${O.join(", ")}${tt>O.length?`, +${tt-O.length} more`:""}. Blocked in every direction, such a light shows a hard star-shaped core and leaves the wall round it dark. Back walls, panels and fixtures behind the actors take occ 0 \u2014 brush({ z: Z.WALL, occ: 0 }) before painting them (a parallax-1 layer starts at occ 255) \u2014 or move the light out of the solid (stats.lightsInSolid counts them).`)}let bt=!1;function zt(){if(bt||!F.palette)return;let E=F.lights,O=F.grade;if(!(E&&E.dither>Y0.lights||O&&O.dither>Y0.grade))return;bt=!0;let tt=ks(F);tt&&console.warn(`[renderer] ${tt}`)}let Nt=!1;function V(){let E=F.ambient?F.ambient.ceiling:void 0,O=typeof E=="number"&&E>0?E:Hf,tt=0;for(let Rt=0;Rt<fe;Rt++){let se=Ut[Rt];if(!(se.intensity>0)||!(se.radius>0))continue;let Yt=no(se.color)*se.intensity;Yt>tt&&(tt=Yt)}let ht=no(k.ambNear),kt=no(k.sunColor)+tt;if(!(kt>1e-4)||!(ht>O*kt*1.02)){jt.ambientCeiling=0;return}jt.ambientCeiling=Math.round(ht/kt*100)/100,!(Nt||!E)&&(Nt=!0,console.warn(`[renderer] ambient ceiling: env.ambient.near (luma ${ht.toFixed(3)}) is ${Math.round(100*ht/kt)} % of the key (sun + the strongest light, luma ${kt.toFixed(3)}); past ${Math.round(O*100)} % the lit and the shaded side sit under one stop apart and the scene reads flat. Lower ambient.near (0.05\u20130.3 of the key) or raise the key; shade keeps its form through ambient.form and the toe, not through more fill (stats.ambientCeiling).`))}let Lt=1,ot=1,j=new Float64Array(4),Ht=new Uint32Array(j.buffer),Qt=-1,Jt=-1,$t=!1,Kt=!1,re=new Uint8Array(4),ce=e.shaftMarch===!0,ie=!0,_e=null,me=-1,We=!1,be=8,ue=!1,Ue=null,wn=e.skyMap!==!1,Xe=-1,An="",$n=NaN,Ne=0,Ce=0,xn=!1,Re=!1,Ct=new Int32Array(10),ke=new Int32Array(5),G=0,yt=new Int32Array(4),Ft=q0,Bt=wc({tier:()=>N,apply:(E,O)=>Ra(E,O)}),Ut=[],ae=[],ne=[],fe=0,Dt={gAlbedo:null,gAux:null,gMat:null,matOn:!1,matTab:null,sun:null,gi:null,giDir:null,shafts:null,giRange:0},De=null,te=-1;function cn(E){if(De===E&&te===Po()||(De=E,te=Po(),!ac()))return;let O=E&&E.grade||we,tt=[];st(O.saturation,1)!==1&&tt.push(`grade.saturation ${O.saturation} shifts it (set 1, or paint the tone you want after the desaturation)`),st(O.shoulder,.6)<.999&&st(O.exposure,1)>1.5&&tt.push(`grade.exposure ${O.exposure} pushes it into the shoulder`),M.floatTargets||tt.push("no float render targets: bloom may still land on it"),E&&E.palette&&st(O.dither,.03)>.2&&tt.push("a wide grade.dither does not touch it, but a tone that is not a palette entry snaps to the nearest one"),tt.length&&console.warn(`[renderer] an unlit material's fixed tone is not exact under this env: ${tt.join("; ")}.`)}let Ie,Xt,At={gl:null,caps:null,width:r,height:o,viewWidth:n,viewHeight:a,pad:_a,gAlbedo:null,gAux:null,scene:null,env:we,time:0,dt:0,frame:0,camera:{x:0,y:0},cameraF:{x:0,y:0},quality:N,timer:null,lights:ne,sunTex:null,giTex:null,shaftsTex:null,fieldStatic:!1,sceneStatic:!1,sceneEmpty:!1,giFull:!1,guard:0,sceneWide:null,gAlbedoWide:null,skyMap:null},xe={gbuffer:0,extract:0,sun:0,gi:0,shafts:0,composite:0,fx:0,bloom:0,lut:0,ui:0,present:0,total:0},jt={frame:0,drawCalls:0,instances:0,batchInstances:0,fxInstances:0,uiInstances:0,lights:0,submitMs:xe,passMs:xe,gpuMs:null,giSkipped:"none",calibration:null,glErrors:0,contextLost:!1,scale:1,lutBuildMs:0,lightFreezes:0,lightFreezeCams:0,lightFreezeMs:0,restoreMs:[0,0],skyMap:{bakes:0,partial:0,views:0,done:0,ready:!1,tier:"",bytes:0},autoTier:"",gpuBytes:0,passesOff:[],points:0,pointCandidates:0,lightBudget:null,lightsInSolid:0,ambientCeiling:0,key:{sun:0,shadows:0,cast:0,cookie:0,drift:0,shafts:0,rim:0,farShadow:0,cloud:0,cookieFar:0}};function en(){let E=jt.key,O=F.sun||we,tt=O.cookie||we,ht=O.cast||we,kt=F.shafts,Rt=O.enabled!==!1&&no(k.sunColor)>1e-4;E.sun=Rt?Math.round(no(k.sunColor)*1e3)/1e3:0,E.shadows=Rt&&st(O.shadowLength,90)>0?Math.min(1,Math.max(0,st(O.shadowStrength,1))):0,E.cast=Rt&&ht.enabled!==!1&&st(ht.dist,160)>0?1:0,E.cookie=Rt?Math.min(1,Math.max(0,st(tt.contrast,0))):0,E.drift=E.cookie>0?Math.abs(j0(F,st(tt.speed,0))):0,E.cloud=E.cookie>0&&tt.kind==="cloud"?1:0,E.cookieFar=E.cookie>0?Math.min(1,Math.max(0,st(tt.far,0))):0,E.shafts=kt&&typeof kt=="object"&&kt.enabled!==!1?Math.max(0,st(kt.intensity,.75)):0,E.rim=k.rimCol[3]>.5?k.rimP[2]>.5?3:k.rimK[2]>.5?2:1:0,E.farShadow=k.far2[0]}let gn=new Set,Nn=new Set;function Un(E,O=!1){if(E.pass=null,E.failed=!1,!(!O&&!m(E.name)||!E.factory)){try{if(E.pass=E.factory(h,M,l),!E.pass||typeof E.pass.render!="function")throw new Error("factory did not return a pass");typeof E.pass.setQuality=="function"&&E.pass.setQuality(N)}catch(tt){E.pass=null,E.failed=!0,console.warn(`[renderer] ${E.name} pass could not be created \u2014 using a neutral texture.`,tt)}Vt()}}function hn(){jt.passesOff.length=0;for(let E of["sun","gi","shafts","bloom"])(!v[E].pass||v[E].failed||vt.has(E))&&jt.passesOff.push(E)}function yn(){let E=v.gi.pass;E&&!v.gi.failed&&typeof E.resetHistory=="function"&&E.resetHistory();let O=v.bloom.pass;O&&!v.bloom.failed&&typeof O.resetHistory=="function"&&O.resetHistory(),Qt=-1,Jt=-1}function on(){h.bindFramebuffer(h.FRAMEBUFFER,null),h.readPixels(0,0,1,1,h.RGBA,h.UNSIGNED_BYTE,re)}function Jn(E){mn._frame(),mn._frame(),on();let O=performance.now();for(let ht=0;ht<E;ht++)mn._frame();on();let tt=performance.now();return on(),(tt-O-(performance.now()-tt))/E}function Cn(E){N=E,At.quality=E;for(let ht of["sun","gi","shafts","bloom"]){let kt=v[ht];if(kt.pass&&!kt.failed&&typeof kt.pass.setQuality=="function")try{kt.pass.setQuality(E)}catch(Rt){console.warn(`[renderer] ${ht}.setQuality failed`,Rt)}}let O=v.gi.pass;!(E!=="low"&&O&&!v.gi.failed&&(typeof O.wantsGuard!="function"||O.wantsGuard(E)))&&!at&&R&&(R.freeWide(),Tt&&(Tt.dispose(),Tt=null)),Qt=-1,Jt=-1,ue=!1}function Ra(E,O){if(Cn(E),jt.autoTier=E,typeof mn.onAutoQuality=="function")try{mn.onAutoQuality(E,O)}catch(tt){console.warn("[renderer] onAutoQuality threw",tt)}}function fa(){!Bt.on||$t||Bt.frame(performance.now())}function Va(E){Bt.on&&Bt.hold(E,performance.now())}function Yn(){Bt.on&&Bt.newScene(performance.now())}function e0(){if(We)return!0;if(Zt!==-1&&F===_e&&ot===me&&(jt.frame&15)!==0)return!1;_e=F,me=ot;let E=Se();return E===Zt?!1:(Zt=E,!0)}function Fe(){let E=_t?performance.now():0,O=Nh(be)===!0;if(We=O,!O){let tt=v.shafts.pass;if(tt&&!v.shafts.failed&&typeof tt.freezeRelease=="function")try{tt.freezeRelease()}catch{}}_t&&(jt.lightFreezeMs=performance.now()-E),Va(8),ue=!1}let ye=96,ve=1,g=24,T=96;function Q(){let E=null;for(let O=0;O<Z.length;O++){let tt=Z[O],ht=tt&&tt.parallax;tt&&(!ht||ht[0]===1&&ht[1]===1)&&(!E||tt.name==="play")&&(E=tt)}return E&&(E.width|0)>0&&(E.height|0)>0?E:null}function lt(){let E=F.gi||we;return Math.round((st(E.skyBelow,1)*7.9+st(E.solidDepth,4)*.61+st(E.sceneScale,1)*2.11+rt*.0131)*1e3)|0}function ct(E,O,tt,ht){let kt=Ct[2],Rt=Ct[3],se=0,Yt=0,dt=kt,de=Rt;tt>0&&ht>0&&(se=Math.max(0,Math.floor(E)),Yt=Math.max(0,Math.floor(O)),dt=Math.min(kt,Math.ceil(E+tt)),de=Math.min(Rt,Math.ceil(O+ht))),ke[4]&&(se=Math.min(se,ke[0]),Yt=Math.min(Yt,ke[1]),dt=Math.max(dt,ke[2]),de=Math.max(de,ke[3])),ke[0]=se,ke[1]=Yt,ke[2]=dt,ke[3]=de,ke[4]=1,G=jt.frame}function mt(E,O=!1){let tt=v.gi.pass,ht=Ue,kt=wn&&!!ht&&ht.ok&&!!tt&&!v.gi.failed&&!vt.has("gi")&&typeof tt.bakeSky=="function";if(!kt||N==="low"||R.pending>0){if(!kt&&ht&&(ht.map||ht.building))ht.cancel(),ht.release(),Xe=-1,Ce=0,Ne=0,xn=!1;else if(ht&&ht.building&&N==="low"&&(ht.cancel(),Xe=-1,Ne=Ce,xn=!1,Re=!1,tt&&typeof tt.bakeSky=="function"))try{tt.bakeSky(null)}catch{}At.skyMap=null,jt.skyMap.ready=!1;return}let Rt=ht,se=(F.gi||we).sky;if(!Rt.building&&!(se&&(se[0]>0||se[1]>0||se[2]>0))){At.skyMap=null,jt.skyMap.ready=!1;return}if(Xe!==ot||Ce>0&&Ne>=Ce&&($n!==lt()||Ft.indexOf(N)>Ft.indexOf(An))){let Yt=Xe!==ot;Xe=ot,ke[4]=0;let dt=Q();if(Rt.cancel(),Ce=0,Ne=0,xn=!1,Re=!1,!dt||!Rt.begin(dt.x|0,dt.y|0,dt.width|0,dt.height|0,null,!Yt))Rt.release();else{let de=dt.width|0,qe=dt.height|0,pn=Math.max(0,de-n),Ae=Math.max(0,qe-a),Mn=pn>0?Math.ceil(pn/(n-ye))+1:1,he=Ae>0?Math.ceil(Ae/(a-ye))+1:1;Ct[0]=dt.x|0,Ct[1]=dt.y|0,Ct[2]=de,Ct[3]=qe,Ct[4]=Mn,Ct[5]=he,Ct[6]=Mn>1?Math.max(1,Math.round(n-pn/(Mn-1))):1,Ct[7]=he>1?Math.max(1,Math.round(a-Ae/(he-1))):1,Ce=Mn*he,xn=Yt,An=N,$n=lt(),jt.skyMap.bakes++,jt.skyMap.views=Ce,jt.skyMap.tier=N}}else ke[4]&&Ce>0&&Ne>=Ce&&(E||jt.frame-G>=g)&&(ke[4]=0,Rt.begin(Ct[0],Ct[1],Ct[2],Ct[3],null,!0)&&(Ne=0,Re=!1,An=N,jt.skyMap.partial++));if(Ne<Ce&&Rt.building&&(E||!O)){let Yt=Ct[4],dt=Ct[5],de=Math.max(0,Ct[2]-n),qe=Math.max(0,Ct[3]-a),pn=typeof tt.wantsGuard!="function"||tt.wantsGuard(N)?rt:0,Ae=k.camF[0],Mn=k.camF[1],he=k.camI[0],Dn=k.camI[1],fn=k.gain[0],an=k.gain[1];k.gain[0]=0,k.gain[1]=0;let Rn=E?Ce:ve,f0=!0;try{for(;Ne<Ce&&Rn>0;){let Sr=Ne%Yt,Hi=Ne/Yt|0,u0=Ct[0]+(Yt>1?Math.round(Sr*de/(Yt-1)):0),V0=Ct[1]+(dt>1?Math.round(Hi*qe/(dt-1)):0);if(Ne++,Re){let h0=u0-Ct[0],d0=V0-Ct[1];if(h0>=yt[0]+yt[2]||h0+n<=yt[0]||d0>=yt[1]+yt[3]||d0+a<=yt[1])continue}if(Rn--,k.camF[0]=u0,k.camF[1]=V0,k.camI[0]=u0,k.camI[1]=V0,R.render(k,null),pn>0){R.renderWide(k,null,pn);let h0=R.wideTarget;(!Tt||Tt.target.width!==r+2*pn)&&(Tt&&Tt.dispose(),Tt=ti(h,M,{width:r+2*pn,height:o+2*pn})),Tt.render(h0.tex[0],h0.tex[1],k,ae,0,pn),W.copyFrom(Tt.target,pn),At.sceneWide=Tt.texture,At.gAlbedoWide=h0.tex[0],At.guard=pn}else W.render(R.albedo,R.aux,k,ae,0),At.sceneWide=null,At.gAlbedoWide=null,At.guard=0;At.gAlbedo=R.albedo,At.gAux=R.aux,At.scene=W.texture,At.env=F,At.camera.x=u0,At.camera.y=V0,At.cameraF.x=u0,At.cameraF.y=V0,At.quality=N;let Wn=tt.bakeSky(At);if(!Wn){f0=!1;break}Rt.add(Wn.tex,Wn.dir,u0,V0,Ct[6],Ct[7]),jt.skyMap.done=Ne}}catch(Sr){f0=!1,console.warn("[renderer] sky map bake failed \u2014 the GI pass traces the sky per frame.",Sr)}if(k.gain[0]=fn,k.gain[1]=an,k.camF[0]=Ae,k.camF[1]=Mn,k.camI[0]=he,k.camI[1]=Dn,At.camera.x=he,At.camera.y=Dn,At.cameraF.x=Ae,At.cameraF.y=Mn,Vt(),!f0)Rt.cancel(),xn&&Rt.release(),Ne=Ce,xn=!1,Re=!1,wn=!1;else if(Ne>=Ce){Rt.finish(),xn=!1,Re=!1;try{tt.bakeSky(null)}catch{}}Qt=-1,Jt=-1,Va(4),ue=!1}At.skyMap=Rt.map,jt.skyMap.ready=!!At.skyMap,jt.skyMap.bytes=Rt.bytes}function Wt(){let E=Xl(t);h=E.gl,M=E.caps,At.gl=h,At.caps=M,Zl(h,f),et=Ze(h,{width:1,height:1,data:new Uint8Array([255,255,255,255])}),$=Ze(h,{width:1,height:1,data:new Uint8Array([0,0,0,255])}),R=Ec(h,M,l),W=ti(h,M,l),Tt=null,Ue=null;try{Ue=Df(h,M,l,{pad:_a})}catch(tt){console.warn("[renderer] sky map unavailable \u2014 the GI pass traces the sky per frame.",tt)}Xe=-1,Ce=0,Ne=0,xn=!1,Re=!1,ke[4]=0,At.skyMap=null,X=Nc(h,M,l),K=ef(h,M,l),B=cf(h,{width:n,height:a},l),H=null,y.init(h),L.init(h,l),D.init(h),Un(v.sun),Un(v.gi),Un(v.shafts),Un(v.bloom),hn(),nt=e.gpuTiming&&M.timerExt?Ql(h,M):null,jt.gpuMs=nt?nt.results:null;let O=typeof mn.onContextRestored=="function";R.setLayers(Z,O?{...wt||we,restore:!0}:wt),k.cls=R.classes,Zt=-1,ot++,k.frz[2]=0,k.frzTex=null,Lt++,Qt=-1,Jt=-1,Dt.gAlbedo=R.albedo,Dt.gAux=R.aux,Dt.gMat=R.mat,Dt.sun=et,Dt.gi=$,Dt.giDir=null,Dt.shafts=$,Ie=$,Xt=X.texture,xt=!1,Vt()}function Vt(){h.disable(h.BLEND),h.disable(h.DEPTH_TEST),h.disable(h.SCISSOR_TEST),h.disable(h.CULL_FACE),h.disable(h.STENCIL_TEST),h.depthMask(!1),h.colorMask(!0,!0,!0,!0),h.bindVertexArray(null),h.activeTexture(h.TEXTURE0)}let Zt=-1,$e=96,nn=1,dn=1,ua=[.45,.95],Pe=new Float64Array(1),n0=new Uint32Array(Pe.buffer),Pt=(E,O)=>(Pe[0]=typeof O=="number"?O:O===!1?-1:O==null?-2:1,Math.imul(Math.imul(E^n0[0],16777619)^n0[1],16777619));function Se(){let E=F.shafts||we,O=E.source||F.sky&&F.sky.glow||we,tt=E.streak||we,ht=F.well||we,kt=E.sources&&E.sources[0]||we,Rt=E.dir||F.sun&&F.sun.dir||we,se=E.origin||we,Yt=E.color||we,dt=2166136261^ot;dt=Pt(dt,E.enabled),dt=Pt(dt,E.intensity),dt=Pt(dt,E.decay),dt=Pt(dt,E.density),dt=Pt(dt,E.zNear),dt=Pt(dt,E.zFar),dt=Pt(dt,E.zFrame),dt=Pt(dt,E.occlusion),dt=Pt(dt,E.midOcclusion),dt=Pt(dt,E.softness),dt=Pt(dt,E.sourceDepth),dt=Pt(dt,E.farGain),dt=Pt(dt,E.glowWeight),dt=Pt(dt,E.skyLum),dt=Pt(dt,E.noise),dt=Pt(dt,E.mode==="radial"?1:0),dt=Pt(dt,O.x),dt=Pt(dt,O.y),dt=Pt(dt,O.radius),dt=Pt(dt,O.radiusY),dt=Pt(dt,O.power),dt=Pt(dt,kt.worldX),dt=Pt(dt,kt.x),dt=Pt(dt,kt.y),dt=Pt(dt,kt.radius),dt=Pt(dt,kt.radiusY),dt=Pt(dt,kt.weight),dt=Pt(dt,ht.x),dt=Pt(dt,ht.y),dt=Pt(dt,ht.parallax),dt=Pt(dt,kt.worldY),dt=Pt(dt,Rt[0]),dt=Pt(dt,Rt[1]),dt=Pt(dt,se[0]),dt=Pt(dt,se[1]),dt=Pt(dt,Yt[0]),dt=Pt(dt,Yt[1]),dt=Pt(dt,Yt[2]),dt=Pt(dt,tt.scale),dt=Pt(dt,tt.count),dt=Pt(dt,tt.contrast),dt=Pt(dt,E.peak),dt=Pt(dt,E.peakNear),dt=Pt(dt,(E.peakRange||we)[0]),dt=Pt(dt,(E.peakRange||we)[1]);let de=E.sources&&E.sources[1]||we;return dt=Pt(dt,de.worldX),dt=Pt(dt,de.worldY),dt=Pt(dt,de.x),dt=Pt(dt,de.y),dt=Pt(dt,de.radius),dt=Pt(dt,de.radiusY),dt=Pt(dt,de.weight),dt>>>0}let Ye=null,v0=!1,Zn=-1,sn=-1,Be=-1,bn=0,jn=-1,w0=(E,O)=>{let tt=[];for(let ht=0;ht<E;ht+=O)tt.push(ht);return tt.push(E),tt},Ha=(E,O)=>Math.round(E*O)>>1;function Nh(E){let O=R.classes,tt=v.shafts,ht=tt.pass,kt=bn>0&&jn===ot;if(bn>0&&bn--,v0||(Be=ot),Ye&&(Ye.epoch!==ot||Ye.pass!==ht)&&(Ye=null,Zt=Se(),_e=F,me=ot),!ht||tt.failed||vt.has("shafts")||O.far<0||!ht.canFreeze||!(O.farPar[0]>0)||!(O.farPar[1]>0)){Ye=null,Zn=ot,k.frz[2]=0,k.frzTex=null,k.frzBand.fill(0);return}let Rt=Ye;if(!Rt){let Wn=O.farPar[0],h0=O.farPar[1],d0=ht.outWidth,Pn=ht.outHeight,H0=Math.max(1,Math.round(2/Wn)),$0=Math.max(1,Math.round(2/h0)),qo=Math.floor(O.camRange[0]/H0),Ro=Math.floor(O.camRange[1]/$0),Ol=qo>0&&Ro>0,Bh=Math.max(1,Math.ceil((qo+1)/(Ol?16:$e))),Gh=Math.max(1,Math.ceil((Ro+1)/(Ol?10:$e))),Nl=[];for(let Ja=0;Ja<O.count;Ja++)(Ja===O.world||O.kind[Ja]===1&&O.z[Ja]>i.bgStart-.02)&&Nl.push(Ja);Rt={epoch:ot,pass:ht,ow:d0,oh:Pn,bx:H0,by:$0,lx:w0(qo,Bh),ly:w0(Ro,Gh),ids:Nl,camX1:qo*H0,camY1:Ro*$0,ys:[],at:0,slices:0,tier:N},sn!==ot&&(k.frz[2]=0,k.frzTex=null,k.frzBand.fill(0))}let{ow:se,oh:Yt,bx:dt,by:de,lx:qe,ly:pn,ids:Ae,camX1:Mn,camY1:he}=Rt,Dn=qe.length*pn.length,an=!(E>0)||v0||Kt||$t||!kt?Dn:Math.min(Dn,Rt.at+(E|0)),Rn=k.camF[0],f0=k.camF[1],Sr=k.camI[0],Hi=k.camI[1],u0=!0,V0=!1;try{for(Ye||(Rt.ys=ht.freezeBegin(Ae.map(Wn=>({w:se+Ha(Mn,O.px[Wn]),h:Yt+Ha(he,O.py[Wn])}))),Ye=Rt);Rt.at<an&&u0;Rt.at++){let Wn=Rt.at%qe.length,h0=Rt.at/qe.length|0,d0=qe[Wn]*dt,Pn=pn[h0]*de;if(k.camF[0]=d0,k.camF[1]=Pn,k.camI[0]=d0,k.camI[1]=Pn,R.render(k,null),At.gAlbedo=R.albedo,At.gAux=R.aux,At.env=F,At.time=0,At.dt=0,At.camera.x=d0,At.camera.y=Pn,At.cameraF.x=d0,At.cameraF.y=Pn,At.quality=Rt.tier,!(ht.render(At)instanceof WebGLTexture)){u0=!1;break}for(let $0=0;$0<Ae.length;$0++)ht.freezeAdd($0,Ha(d0,O.px[Ae[$0]]),Ha(Pn,O.py[Ae[$0]]));Rt.at===0&&At.shaftBeam&&k.frzBeam.set(At.shaftBeam)}if(Rt.slices++,u0&&Rt.at>=Dn){let Wn=F.shafts||we,h0=[];for(let Pn=0;Pn<Ae.length;Pn++)h0.push(Ae[Pn]===O.far?st(Wn.peak,nn):st(Wn.peakNear,dn));let d0=Wn.peakRange||we;ht.freezeEnd(h0,st(d0[0],ua[0]),st(d0[1],ua[1])),k.frzBand.fill(0);for(let Pn=0;Pn<Ae.length;Pn++){let H0=Ae[Pn]*4;k.frzBand[H0]=Rt.ys[Pn],k.frzBand[H0+1]=se+Ha(Mn,O.px[Ae[Pn]]),k.frzBand[H0+2]=Yt+Ha(he,O.py[Ae[Pn]]),k.frzBand[H0+3]=1}V0=!0}}catch(Wn){u0=!1,console.warn("[renderer] light freeze failed \u2014 the shafts pass runs per frame.",Wn)}if(k.camF[0]=Rn,k.camF[1]=f0,k.camI[0]=Sr,k.camI[1]=Hi,At.quality=N,Vt(),u0&&!V0)return!0;if(Ye=null,Zn=ot,!u0||!ht.frozenTexture){k.frz[2]=0,k.frzTex=null,k.frzBand.fill(0);return}k.frzTex=ht.frozenTexture,k.frz[0]=1/ht.frozenWidth,k.frz[1]=1/ht.frozenHeight,k.frz[2]=1,sn=ot,jt.lightFreezes++,jt.lightFreezeCams=Dn}let Ii=-1,ha=null,vo=null,Ia=0,ko=0,Ao=0,To=0,Al=-1,Li=0,So=!1,Fi="",Tl=12,_r=64,g0=new Int32Array(Tl*4),B0=0,Qn=new Int32Array(_r*4),$a=new Int32Array(_r*4),vr=new Int32Array(_r*4),da=new Float32Array(_r*4),zi=0;function Sl(){kr=zi;for(let E=0;E<kr;E++){let O=E*4,tt=Math.floor(da[O]-Ao),ht=Math.floor(da[O+1]-To);Qn[O]=tt,Qn[O+1]=ht,Qn[O+2]=Math.ceil(da[O]+da[O+2]-Ao)-tt,Qn[O+3]=Math.ceil(da[O+1]+da[O+3]-To)-ht}}let kr=0,Oi=0;function Ch(E,O,tt,ht,kt){if(Li++,E!==Fi||B0<0)return;if(B0>=Tl){B0=-1;return}let Rt=B0*4;g0[Rt]=O|0,g0[Rt+1]=tt|0,g0[Rt+2]=ht|0,g0[Rt+3]=kt|0,B0++}function El(E,O,tt,ht,kt){let Rt=ha,se=E.albedo,Yt=E.aux,dt=Math.max(0,O),de=Math.max(0,tt),qe=Math.min(Ia,O+ht),pn=Math.min(ko,tt+kt);for(let Ae=de;Ae<pn;Ae++)for(let Mn=dt,he=(Ae*Ia+dt)*4,Dn=(Ae*Ia+dt)*2;Mn<qe;Mn++,he+=4,Dn+=2)Rt[Dn]=Yt[he],Rt[Dn+1]=se[he+3]}function ql(E){let O=ha;for(let tt=0;tt<kr;tt++){let ht=tt*4,kt=Math.max(0,Qn[ht]),Rt=Math.max(0,Qn[ht+1]),se=Math.min(Ia,Qn[ht]+Qn[ht+2]),Yt=Math.min(ko,Qn[ht+1]+Qn[ht+3]);for(let dt=Rt;dt<Yt;dt++)for(let de=kt,qe=(dt*Ia+kt)*2;de<se;de++,qe+=2)O[qe]=E,O[qe+1]=255}$a.set(Qn),Oi=kr}function Dh(){let E=v.sun,O=E.pass;if(!O||E.failed||typeof O.setCasterMap!="function")return;let tt=Q(),ht=tt&&tt.albedo&&tt.aux?tt:null,kt=ht?ht.width|0:0,Rt=ht?ht.height|0:0,se=Lt-Al,Yt=Li,dt=So;if(Al=Lt,Li=0,So=!1,!ht||!(kt>0&&Rt>0)||ht.albedo.length<kt*Rt*4||ht.aux.length<kt*Rt*4){O.setCasterMap(null),vo=null,B0=0,Fi="",Oi=0;return}let de=kt*Rt,qe=typeof O.objZByte=="number"?O.objZByte:108,pn=vo===ht.albedo&&Ia===kt&&ko===Rt&&!!ha&&B0>=0&&se===Yt&&typeof O.updateCasterMap=="function"&&O.hasCasterMap;try{if(pn){let Ae=ha;for(let he=0;he<B0;he++)El(ht,g0[he*4],g0[he*4+1],g0[he*4+2],g0[he*4+3]);let Mn=dt?Oi:0;for(let he=0;he<Mn;he++)El(ht,$a[he*4],$a[he*4+1],$a[he*4+2],$a[he*4+3]);vr.set($a),dt&&Sl(),ql(qe);for(let he=0;he<B0;he++)O.updateCasterMap(Ae,kt,g0[he*4],g0[he*4+1],g0[he*4+2],g0[he*4+3]);for(let he=0;he<Mn;he++)O.updateCasterMap(Ae,kt,vr[he*4],vr[he*4+1],vr[he*4+2],vr[he*4+3]);if(dt)for(let he=0;he<kr;he++)O.updateCasterMap(Ae,kt,Qn[he*4],Qn[he*4+1],Qn[he*4+2],Qn[he*4+3])}else{(!ha||ha.length<de*2)&&(ha=new Uint8Array(de*2)),Ia=kt,ko=Rt,Ao=ht.x||0,To=ht.y||0,vo=ht.albedo,Fi=ht.name||"";let Ae=ht.albedo,Mn=ht.aux,he=ha;for(let Dn=0,fn=0,an=0;Dn<de;Dn++,fn+=4,an+=2)he[an]=Mn[fn],he[an+1]=Ae[fn+3];Sl(),ql(qe),O.setCasterMap(he,kt,Rt,Ao,To)}}catch(Ae){console.warn("[renderer] world-space shadow mask failed \u2014 the sun pass marches the screen.",Ae);try{O.setCasterMap(null)}catch{}vo=null}B0=0,Vt()}let Ni=["gbuffer","extract","sun","gi","shafts","composite","fx","bloom","lut","ui","present"],Ci=0,Di=1,Pi=2,Bi=3,Gi=4,Ui=5,Yi=6,ji=7,Wi=8,Ki=9,Xi=10,b0=new Float64Array(Ni.length),Ar=!1,Vi=16;function k0(E){nt&&nt.begin(Ni[E]),Ar&&(P[q]=performance.now())}function A0(E){if(Ar&&(b0[E]=performance.now()-P[q]),nt&&nt.end(),I){let O=h.getError();O!==h.NO_ERROR&&O!==h.CONTEXT_LOST_WEBGL&&(jt.glErrors++,gn.has(E)||(gn.add(E),console.error(`[renderer] GL error 0x${O.toString(16)} after pass "${Ni[E]}"`)))}}function Eo(E,O){let tt=E.white?et:$;if(!E.pass||E.failed||vt.has(E.name))return tt;let ht=tt;try{let kt=O?E.pass.render(At,O):E.pass.render(At);if(!(kt instanceof WebGLTexture))throw new Error("render() did not return a WebGLTexture");ht=kt}catch(kt){E.failed=!0,hn(),console.warn(`[renderer] ${E.name} pass failed \u2014 disabled, using a neutral texture.`,kt)}return Vt(),ht}let Tr=null;if(p&&typeof ResizeObserver<"u"){Tr=new ResizeObserver(E=>{let O=E[E.length-1],tt=O.devicePixelContentBoxSize;if(tt&&tt[0])Mt=tt[0].inlineSize,it=tt[0].blockSize;else{let ht=window.devicePixelRatio||1,kt=O.contentBoxSize&&O.contentBoxSize[0];Mt=Math.round((kt?kt.inlineSize:O.contentRect.width)*ht),it=Math.round((kt?kt.blockSize:O.contentRect.height)*ht)}});try{Tr.observe(t,{box:"device-pixel-content-box"})}catch{Tr.observe(t)}}function Ph(){if(!p)return;let E=Mt,O=it;if(!(E>0&&O>0)){let tt=typeof window<"u"&&window.devicePixelRatio||1;E=Math.round((t.clientWidth||0)*tt),O=Math.round((t.clientHeight||0)*tt)}E>0&&O>0&&(t.width!==E||t.height!==O)&&(t.width=E,t.height=O)}let Rl=E=>{E.preventDefault(),at=!0,jt.contextLost=!0,C=!1},Il=()=>{try{let E=performance.now();Wt(),at=!1,jt.contextLost=!1;let O=performance.now();typeof mn.onContextRestored=="function"&&mn.onContextRestored(),jt.restoreMs[0]=O-E,jt.restoreMs[1]=performance.now()-O}catch(E){console.error("[renderer] could not rebuild GL resources after context restore",E)}};t.addEventListener("webglcontextlost",Rl),t.addEventListener("webglcontextrestored",Il);function Ll(E,O){let tt=R.classes;switch(E){case"final":return K.render(Xt,Ie,Dt.gAux,k,tt,!0,O,Dt.gAlbedo);case"prelut":return K.render(Xt,Ie,Dt.gAux,k,tt,!1,O,Dt.gAlbedo);case"albedo":case"depth":case"normal":case"emissive":case"occluder":return K.renderDebug(E,Dt.gAlbedo,Dt.gAux,Dt.gAlbedo,tt,1,O);case"scene":return K.renderDebug("scene",Dt.gAlbedo,Dt.gAux,W.texture,tt,1,O);case"sun":return K.renderDebug("sun",Dt.gAlbedo,Dt.gAux,Dt.sun,tt,1,O);case"shadow":return K.renderDebug("shadow",Dt.gAlbedo,Dt.gAux,Dt.sun,tt,1,O);case"material":case"occlusion":return K.renderDebug(E,Dt.gAlbedo,Dt.gAux,Dt.gMat,tt,1,O);case"gi":return K.renderDebug("gi",Dt.gAlbedo,Dt.gAux,Dt.gi,tt,2,O);case"shafts":return K.renderDebug("shafts",Dt.gAlbedo,Dt.gAux,Dt.shafts,tt,2,O);case"bloom":return K.renderDebug("linear",Dt.gAlbedo,Dt.gAux,Ie,tt,1,O);case"hdr":return K.renderDebug("linear",Dt.gAlbedo,Dt.gAux,Xt,tt,1,O);case"fog":case"light":case"lightstops":case"haze":{let ht=X.render(Dt,k,E==="fog"?Hr.fog:E==="haze"?Hr.haze:Hr.light,X.scratch);return E==="light"?K.renderDebug("lightHatch",Dt.gAlbedo,Dt.gAux,ht,tt,.5,O):E==="lightstops"?K.renderDebug("lightStops",Dt.gAlbedo,Dt.gAux,ht,tt,1,O):K.renderDebug("linear",Dt.gAlbedo,Dt.gAux,ht,tt,E==="haze"?2:1,O)}default:return Nn.has(E)||(Nn.add(E),console.warn(`[renderer] unknown debugView "${E}" \u2014 showing final`)),K.render(Xt,Ie,Dt.gAux,k,tt,!0,O,Dt.gAlbedo)}}let Fl=E=>E==="final"||E==="prelut"||!Xf.includes(E),zl=null,mn={canvas:t,get gl(){return h},get caps(){return M},width:n,height:a,bufWidth:r,bufHeight:o,depth:i,batch:y,fx:L,ui:D,debugView:"final",stats:jt,ctx:At,camera:{x:0,y:0},time:0,get quality(){return N},get layout(){return B.layout},setEnvironment(E){F=E||we},get environment(){return F},frameLights(){let E=["pool","point","spark","glow"],O=[];for(let tt=0;tt<fe;tt++){let ht=Ut[tt];O.push({name:ht.name,x:ht.x,y:ht.y,radius:ht.radius,kind:E[ht.kind]||"pool",intensity:ht.intensity,color:[ht.color[0],ht.color[1],ht.color[2]]})}return O},setLayers(E,O){Z=E||[],wt=O,Gt.length=0,Y.clear(),pt=0,Nt=!1;let tt=k.playExt;tt[0]=tt[1]=va,tt[2]=tt[3]=-va;for(let Rt of Z){let se=Rt&&Rt.parallax,Yt=Rt?Rt.width|0:0,dt=Rt?Rt.height|0:0;if(!Rt||se&&(se[0]!==1||se[1]!==1)||Yt<=0||dt<=0)continue;let de=Rt.x|0,qe=Rt.y|0;de<tt[0]&&(tt[0]=de),qe<tt[1]&&(tt[1]=qe),de+Yt-1>tt[2]&&(tt[2]=de+Yt-1),qe+dt-1>tt[3]&&(tt[3]=qe+dt-1)}tt[2]<tt[0]&&(tt[0]=tt[1]=-va,tt[2]=tt[3]=va);for(let Rt of Z)!Rt||!Rt.aux||!Rt.albedo||!Rt.parallax||Rt.parallax[0]!==1||Rt.parallax[1]!==1||O&&O.keep&&O.keep.indexOf(Rt.name)<0||Gt.push(Rt);let ht=O&&O.keep?O.keep:null,kt=Z.length!==Ot.length;for(let Rt=0;Rt<Z.length&&!kt;Rt++){let se=Z[Rt],Yt=Ot[Rt];(!se||se!==Yt&&se.albedo!==Yt)&&(kt=!0)}Ot.length=0;for(let Rt=0;Rt<Z.length;Rt++){let se=Z[Rt];Ot.push(se?!ht||ht.indexOf(se.name)>=0?se.albedo:se:null)}at||R.setLayers(Z,O),Lt++,kt&&(ot++,k.darkEnv=null),kt?(yn(),Yn()):ct(0,0,0,0),ue=!1},get layersPending(){return at?0:R.pending},get layerStats(){return R.stats},updateLayerRect(E,O,tt,ht,kt){if(at)return!1;Ch(E,O,tt,ht,kt);let Rt=Q();return Rt&&Rt.name===E&&ct(O,tt,ht,kt),Lt++,R.updateLayerRect(E,O,tt,ht,kt)},setScreenShake(E,O){St[0]=+E||0,St[1]=+O||0},setZoom(E,O,tt){B.setZoom(E,O,tt)},get zoom(){return B.zoom},setDarkMap(E,O,tt,ht){let kt=k.darkMap;if(E|=0,O|=0,!tt||!(E>0&&O>0)||tt.length<E*O)return mn.clearDarkMap(),!1;let Rt=E*O,se=0;for(let Yt=0;Yt<Rt;Yt++)se+=tt[Yt];return kt.cols=E,kt.rows=O,kt.data=tt,kt.x=ht?st(ht.x,0):0,kt.y=ht?st(ht.y,0):0,kt.tile=ht?Math.max(1,st(ht.tile,8)):8,kt.mean=se/(255*Rt),kt.on=!0,kt.version++,ue=!1,!0},clearDarkMap(){let E=k.darkMap;!E.on&&!E.data||(E.on=!1,E.data=null,E.mean=1,E.version++,ue=!1)},get darkMap(){return k.darkMap.on?k.darkMap:null},setCasterRects(E,O){let tt=E?Math.max(0,Math.min(_r,Math.min(O===void 0?1/0:O|0,E.length/4|0))):0,ht=tt===zi;for(let kt=0;kt<tt*4&&ht;kt++)da[kt]!==Math.fround(+E[kt])&&(ht=!1);if(ht)return tt;for(let kt=0;kt<tt*4;kt++)da[kt]=+E[kt];return zi=tt,So=!0,ue=!1,tt},onContextRestored:null,begin(E,O){k.camF[0]=+E.x||0,k.camF[1]=+E.y||0,k.camI[0]=Math.floor(k.camF[0]),k.camI[1]=Math.floor(k.camF[1]),P[A]=P[J],P[J]=O!==void 0?O:(performance.now()-qt)/1e3,k.time[0]=P[J],mn.camera.x=k.camF[0],mn.camera.y=k.camF[1],mn.time=P[J],At.camera.x=k.camI[0],At.camera.y=k.camI[1],At.cameraF.x=k.camF[0],At.cameraF.y=k.camF[1],At.time=P[J],At.dt=P[J]-P[A],y.clear().resetStyle(),L.clear().resetStyle(),D.clear(),fe=0,C=!0},addLight(E){if(fe>=Qo)return;let O=Ut[fe];O||(O=Ut[fe]={x:0,y:0,color:new Float32Array(3),intensity:1,radius:64,kind:0,soft:!1,aspect:1,gi:1,important:!1,name:""},ae[fe]={x:0,y:0,color:O.color,intensity:1,radius:64,kind:0,soft:!1,aspect:1,gi:1,important:!1,name:""}),O.important=!!E.important,O.name=typeof E.name=="string"?E.name:"",O.x=E.x,O.y=E.y,O.intensity=st(E.intensity,1),O.radius=st(E.radius,64*Je(n,a)),O.soft=!!E.soft,O.aspect=Math.min(8,Math.max(.125,st(E.aspect,1))),O.gi=Math.min(4,Math.max(0,st(E.gi,1)));let tt=E.kind;O.kind=tt==="point"||tt===1?1:tt==="spark"||tt===2?2:tt==="glow"||tt===3?3:0,zn(O.color,E.color,1,1,1),fe++},end(){if(!C||at||h.isContextLost()){C=!1;return}C=!1,ue=!1,mn._frame(),fa()},_frame(){Ar=_t&&(Vi<=1||jt.frame%Vi===0),Ar&&(P[z]=performance.now());let E=k.camI[0],O=k.camI[1];Ph(),si(F,k,At,n,a),Vt();let tt=0,ht=!1;R.pending===0?(e0()&&(Fe(),ht=!0),Ii!==Lt&&(ht=!0),(Ii!==Lt||So)&&(Ii=Lt,Dh())):(k.frz[2]=0,Zt=-1),mt(Kt||$t,ht),k0(Ci),tt+=R.render(k,y),A0(Ci);for(let fn=0;fn<fe;fn++){let an=Ut[fn],Rn=ae[fn];Rn.x=an.x-E+_a,Rn.y=an.y-O+_a,Rn.intensity=an.intensity,Rn.radius=an.radius,Rn.kind=an.kind,Rn.soft=an.soft,Rn.aspect=an.aspect,Rn.gi=an.gi,Rn.important=an.important,Rn.name=an.name}for(ft(),V(),zt(),en(),ne.length>fe&&(ne.length=fe);ne.length<fe;)ne.push(ae[ne.length]);k0(Di);let kt=!!v.gi.pass&&!v.gi.failed&&!vt.has("gi"),Rt=kt&&N!=="low"&&(typeof v.gi.pass.wantsGuard!="function"||v.gi.pass.wantsGuard(N))?rt:0,se=0;if(Rt>0){tt+=R.renderWide(k,y,Rt);let fn=R.wideTarget;(!Tt||Tt.target.width!==r+2*Rt)&&(Tt&&Tt.dispose(),Tt=ti(h,M,{width:r+2*Rt,height:o+2*Rt})),tt+=Tt.render(fn.tex[0],fn.tex[1],k,ae,fe,Rt),W.copyFrom(Tt.target,Rt),se=Tt.lightsDrawn,At.sceneWide=Tt.texture,At.gAlbedoWide=fn.tex[0],At.guard=Rt}else{let fn=N==="low"&&kt&&typeof v.gi.pass.lowPool=="function"&&v.gi.pass.lowPool();tt+=W.render(Dt.gAlbedo,Dt.gAux,k,ae,fn?0:fe),se=fn?fe:W.lightsDrawn,At.sceneWide=null,At.gAlbedoWide=null,At.guard=0}A0(Di);let Yt=2166136261,dt=2166136261;Yt=Math.imul(Yt^E,16777619),Yt=Math.imul(Yt^O,16777619),Yt=Math.imul(Yt^Lt,16777619),Yt=Math.imul(Yt^Rt,16777619),Yt=Math.imul(Yt^R.scrollHash(k.camF),16777619),Yt=Math.imul(Yt^y.hash(),16777619),j[0]=k.gain[0],j[1]=k.gain[1],j[2]=k.lightGain,j[3]=fe;for(let fn=0;fn<8;fn++)Yt=Math.imul(Yt^Ht[fn],16777619);for(let fn=0;fn<fe;fn++){let an=ae[fn];j[0]=an.x,j[1]=an.y,j[2]=an.radius,j[3]=an.intensity>0?1:0;for(let f0=0;f0<8;f0++)Yt=Math.imul(Yt^Ht[f0],16777619);let Rn=an.intensity*(an.gi??1)*(an.soft?-1:1);j[0]=an.color[0]*Rn,j[1]=an.color[1]*Rn,j[2]=an.color[2]*Rn;for(let f0=0;f0<6;f0++)dt=Math.imul(dt^Ht[f0],16777619)}Yt&=1073741823,dt&=1073741823,At.fieldStatic=!$t&&Yt===Qt,At.sceneStatic=At.fieldStatic&&dt===Jt,Qt=Yt,Jt=dt,At.sceneEmpty=!$t&&se===0&&!y.hasEmissive&&!R.emissiveInView(k.camF,Rt),At.giFull=Kt,At.gAlbedo=Dt.gAlbedo,At.gAux=Dt.gAux,At.scene=W.texture,At.env=F,At.time=P[J],At.dt=P[J]-P[A],At.frame=jt.frame,At.camera.x=E,At.camera.y=O,At.cameraF.x=k.camF[0],At.cameraF.y=k.camF[1],At.quality=N,k0(Pi),Dt.sun=Eo(v.sun),A0(Pi),At.sunTex=Dt.sun,k0(Bi),Dt.gi=Eo(v.gi),A0(Bi),At.giTex=Dt.gi;let de=v.gi.pass&&!v.gi.failed?v.gi.pass.directionTex:null;Dt.giDir=de instanceof WebGLTexture?de:null;let qe=v.gi.pass&&!v.gi.failed&&Dt.gi!==$?v.gi.pass.encoding:null;Dt.giRange=qe&&qe.type==="sqrt"?qe.range|0:0,k0(Gi);let pn=k.frz[2]>.5&&!!k.frzTex&&!vt.has("shafts"),Ae=v.shafts.pass,Mn=ce||R.classes.far<0||!Ae||!Ae.canFreeze;Dt.shafts=pn?k.frzTex:Mn?Eo(v.shafts):$,Dt.frozen=pn,A0(Gi),At.shaftsTex=Dt.shafts,k0(Ui),Dt.matOn=R.hasMat||Po()>1,Dt.matOn&&cn(F),Xt=X.render(Dt,k),tt++,A0(Ui),k0(Yi),Dt.dark=X.dark,Dt.matTab=Dt.matOn?X.materials:null,L.flush(X.target,Dt,k)>0&&tt++,A0(Yi),k0(ji),Ie=N==="low"&&!ie?$:Eo(v.bloom,Xt),A0(ji),k0(Wi);let he=Ll(mn.debugView,K.target);tt++,A0(Wi),k0(Ki),D.flush()>0&&tt++,A0(Ki),k0(Xi),B.render(he,Fl(mn.debugView)?D.target.tex[0]:null,R.classes,h.drawingBufferWidth,h.drawingBufferHeight,It,d,x,St),tt++,A0(Xi);let Dn=v.gi.pass;jt.giSkipped=Dn&&!v.gi.failed&&!vt.has("gi")&&Dn.debug?Dn.debug.stats.skipped:"none",nt&&nt.poll(),xt=!0,jt.frame++,jt.drawCalls=tt,jt.batchInstances=y.lastCount,jt.fxInstances=L.lastCount,jt.uiInstances=D.lastCount,jt.instances=y.lastCount+L.lastCount+D.lastCount,jt.lights=fe,jt.points=X.pointStats.used,jt.pointCandidates=X.pointStats.candidates,jt.lightBudget=X.pointStats,jt.gpuBytes=$l(h),jt.scale=B.layout.scale,Ar&&(xe.gbuffer=b0[Ci],xe.extract=b0[Di],xe.sun=b0[Pi],xe.gi=b0[Bi],xe.shafts=b0[Gi],xe.composite=b0[Ui],xe.fx=b0[Yi],xe.bloom=b0[ji],xe.lut=b0[Wi],xe.ui=b0[Ki],xe.present=b0[Xi],xe.total=performance.now()-P[z])},capture(E){let O=new Uint8Array(n*a*4);if(at||!xt)return{width:n,height:a,data:O};let tt=E??mn.debugView;Vt();let ht=tt===mn.debugView?K.texture:Ll(tt,K.scratch);return H||(H=pe(h,{width:n,height:a,attachments:[{}]})),B.compose(ht,Fl(tt)?D.target.tex[0]:null,R.classes,H),h.readPixels(0,0,n,a,h.RGBA,h.UNSIGNED_BYTE,O),h.bindFramebuffer(h.FRAMEBUFFER,null),{width:n,height:a,data:O}},captureDataURL(E,O=1){return mn.captureSettle&&!ue&&!at&&xt&&!h.isContextLost()&&mn.settle(),tu(mn.capture(E),O,zl||(zl=document.createElement("canvas")))},setQuality(E){Bt.set(!1),Cn(E)},setAutoQuality(E){if(!E){Bt.set(!1);return}Bt.set(E,performance.now());let O=Ft.indexOf(N);M&&M.software&&O>Bt.floorIndex?Ra(Ft[Bt.floorIndex],"software"):O<Bt.floorIndex?Cn(Ft[Bt.floorIndex]):O>Bt.ceilIndex&&Cn(Ft[Bt.ceilIndex]),jt.autoTier=N},get autoQuality(){return Bt.on?Bt.info(N):null},noteHidden(){Bt.hidden()},onAutoQuality:null,captureSettle:!0,get shaftMarch(){return ce},set shaftMarch(E){ce=!!E,Zt=-1},get lowBloom(){return ie},set lowBloom(E){ie=!!E},get skyPending(){return xn&&Ne<Ce},finishSky(){return at||!R||h.isContextLost()||R.pending>0?!1:(si(F,k,At,n,a),mt(!0),!!At.skyMap)},get skyMapEnabled(){return wn},set skyMapEnabled(E){wn=!!E,Xe=-1,Qt=-1,Jt=-1,ue=!1},get scrollClasses(){return at||!R?[]:R.scrollClasses()},get lightPending(){return bn=3,jn=ot,We||!at&&!!R&&(R.pending>0||Zn!==ot)},finishLight(){if(at||!R||h.isContextLost()||R.pending>0||Be!==ot)return!1;if(si(F,k,At,n,a),Vt(),We||e0()){v0=!0;try{Fe()}finally{v0=!1}Vt()}return!We},get freezeQuality(){return N},setPassEnabled(E,O){let tt=v[E];if(!tt)return!1;let ht=!!tt.pass&&!tt.failed&&!vt.has(E);return O?(vt.delete(E),!tt.pass&&!tt.failed&&!at&&Un(tt,!0)):vt.add(E),(!!tt.pass&&!tt.failed&&!vt.has(E))===ht||(Qt=-1,Jt=-1,ue=!1,E==="shafts"&&(Zt=-1,k.frz[2]=0),E==="gi"&&(Xe=-1),hn()),!0},passEnabled(E){let O=v[E];return!!O&&!!O.pass&&!O.failed&&!vt.has(E)},passObject(E){let O=v[E];return O&&O.pass&&!O.failed?O.pass:null},bench(E){let O=Math.max(2,(E&&E.frames||40)&-2),tt=Math.max(1,E&&E.rounds||3),ht=["gi","sun","shafts","bloom"],kt={frames:O,rounds:tt,quality:N,guard:rt,total:0,base:0,gi:0,sun:0,shafts:0,bloom:0};if(at||h.isContextLost())return kt;let Rt=ht.map(de=>vt.has(de)),se=()=>{ht.forEach((de,qe)=>{Rt[qe]?vt.add(de):vt.delete(de)})},Yt=new Float64Array(ht.length+2).fill(1/0);$t=!0;try{for(let de=0;de<tt;de++){se(),Yt[0]=Math.min(Yt[0],Jn(O));for(let qe=0;qe<ht.length;qe++)se(),vt.add(ht[qe]),Yt[1+qe]=Math.min(Yt[1+qe],Jn(O));for(let qe of ht)vt.add(qe);Yt[ht.length+1]=Math.min(Yt[ht.length+1],Jn(O))}}finally{se(),$t=!1,Qt=-1,Jt=-1}let dt=de=>Math.round(de*1e3)/1e3;return kt.total=dt(Yt[0]),kt.base=dt(Yt[ht.length+1]),kt.gi=dt(Yt[0]-Yt[1]),kt.sun=dt(Yt[0]-Yt[2]),kt.shafts=dt(Yt[0]-Yt[3]),kt.bloom=dt(Yt[0]-Yt[4]),kt},async calibrate(E){let O=E&&E.budgetMs||8,tt=Math.max(2,(E&&E.frames||24)&-2),ht=E&&E.gapMs!=null?Math.max(0,+E.gapMs||0):60,kt=E&&E.tiers||["high","med","low"],Rt=N,se={budgetMs:O,pick:Rt};if(at||h.isContextLost()||!kt.length)return Rt;let Yt=kt[kt.length-1],dt=!!(M&&M.software)&&!(E&&E.measure===!0);dt&&(se.software=!0),$t=!0;try{for(let qe of dt?[]:kt){Cn(qe),mn._frame(),on();let pn=performance.now();mn._frame(),on();let Ae=performance.now()-pn;if(Ae<O*6&&(Ae=Jn(4)),Ae<O*4){Ae=1/0;for(let Mn=0;Mn<3&&(Ae=Math.min(Ae,Jn(tt)),!(Ae<O*.6||at||h.isContextLost()));Mn++)$t=!1,await new Promise(he=>setTimeout(he,ht)),$t=!0}if(se[qe]=Math.round(Ae*100)/100,Ae<O){Yt=qe;break}if(at||h.isContextLost())break}}finally{$t=!1,Qt=-1,Jt=-1}se.pick=Yt,jt.calibration=se;let de=!(E&&E.apply===!1);return Cn(de?Yt:Rt),de&&E&&E.auto?mn.setAutoQuality({floor:kt[kt.length-1],ceil:kt[0]}):de&&Bt.set(!1),Yt},settle(E=8,O=!0){if(at||h.isContextLost())return 0;O&&yn(),Kt=!0;try{for(let tt=0;tt<E;tt++)mn._frame()}finally{Kt=!1}return ue=E>=8&&O,E},setGuardBand(E){rt=Math.max(0,Math.min(128,E|0)),rt===0&&!at&&(R.freeWide(),Tt&&(Tt.dispose(),Tt=null)),Qt=-1,Jt=-1},get guardBand(){return rt},setProfile(E,O){_t=!!E,O!==void 0&&(Vi=Math.max(1,O|0))},setScale(E){It=E>0?E:0},preloadPalette(E,O){let tt=()=>{if(at)return;let ht=K.resolve(E);ht&&(jt.lutBuildMs=ht.buildMs)};if(O&&O.async)return pc(E,O).then(tt);tt()},clientToView(E,O){let tt=t.getBoundingClientRect(),ht=B.layout,kt=tt.width>0?t.width/tt.width:1,Rt=tt.height>0?t.height/tt.height:1;return{x:((E-tt.left)*kt-ht.x)/ht.scale,y:((O-tt.top)*Rt-ht.y)/ht.scale}},get contextLost(){return at},dispose(){if(t.removeEventListener("webglcontextlost",Rl),t.removeEventListener("webglcontextrestored",Il),Tr&&Tr.disconnect(),!at){for(let E of["sun","gi","shafts","bloom"]){let O=v[E];if(O.pass&&typeof O.pass.dispose=="function")try{O.pass.dispose()}catch{}}y.dispose(),L.dispose(),D.dispose(),R.dispose(),W.dispose(),X.dispose(),K.dispose(),B.dispose(),Tt&&Tt.dispose(),Ue&&(Ue.dispose(),Ue=null),nt&&typeof nt.dispose=="function"&&nt.dispose(),H&&H.dispose(),h.deleteTexture(et),h.deleteTexture($)}}};return Wt(),mn}function tu(t,e=1,n){let a=n||document.createElement("canvas"),r=Math.max(1,Math.round(e));if(a.width=t.width,a.height=t.height,a.getContext("2d").putImageData(new ImageData(new Uint8ClampedArray(t.data.buffer,t.data.byteOffset,t.data.length),t.width,t.height),0,0),r===1)return a.toDataURL("image/png");let s=document.createElement("canvas");s.width=t.width*r,s.height=t.height*r;let i=s.getContext("2d");return i.imageSmoothingEnabled=!1,i.drawImage(a,0,0,s.width,s.height),s.toDataURL("image/png")}var _a,va,jf,Wf,Kf,Xf,Vf,li,pd,yd,st,zn,we,Hf,Md,wd,$f,ii,no,Gf,Uf,Yf,gd,Zf,Qf,Us=Ve(()=>{Kn();Xn();lr();ds();rn();Na();Q0();Fc();ys();ms();bs();nf();wa();ee();Ts();ff();Fs();Ns();Pf();Ds();Gs();wa();_a=1,va=1<<29,jf=640,Wf=360,Kf=48,Xf=Object.freeze(["final","prelut","albedo","depth","normal","emissive","occluder","scene","sun","gi","shafts","fog","light","lightstops","hdr","bloom","haze","material","occlusion","shadow"]),Vf=Object.freeze(["sun","gi","shafts","bloom"]),li={sun:Ls,gi:ri,shafts:Cs,bloom:Bs},pd={sun:!0,gi:!1,shafts:!1,bloom:!1};yd=t=>li[t]??null,st=(t,e)=>typeof t=="number"&&t===t?t:e,zn=(t,e,n,a,r)=>{e&&e.length>=3?(t[0]=e[0],t[1]=e[1],t[2]=e[2]):(t[0]=n,t[1]=a,t[2]=r)},we=Object.freeze({}),Hf=.5,Md=Object.freeze([.2,.2,.2]),wd=Object.freeze([1,1,1]),$f=.5,ii=Object.freeze({width:2,minThick:10,solid:.3}),no=t=>.2126*t[0]+.7152*t[1]+.0722*t[2],Gf=!1;Uf=[.635,.32,.15],Yf=[1.1,.42,.15],gd=.55,Zf=.85,Qf=4});var $i={version:1,size:[270,480],scene:[270,480],start:[.18,.66],seed:7,tones:"local",source:{kind:"brief"},palette:{colors:[2828894,5917322,11037338,15239802,16763274,11752478,14711327,16753980,16767370,16774089,3025493,4537717,6247572,8220590,10128066,2373706,3496042,4881018,6527626,8830110,1720422,2581130,3705006,5615314,9427178,3810325,5913120,8213552,11041352,13213802,2375722,3498042,5079624,6989918,9751678,1980454,3036726,4421706,6199902,8830074,7223824,11754516,15239711,16763230,16771496,5909520,11031576,16162876,2896956,4872294,7372944,11058376,14478578,4867192,8022686,11045556,14198964,15912372],ramps:{r1:[2828894,5917322,11037338,15239802,16763274],r2:[11752478,14711327,16753980,16767370,16774089],r3:[3025493,4537717,6247572,8220590,10128066],r4:[2373706,3496042,4881018,6527626,8830110],r5:[1720422,2581130,3705006,5615314,9427178],r6:[3810325,5913120,8213552,11041352,13213802],r7:[2375722,3498042,5079624,6989918,9751678],r8:[1980454,3036726,4421706,6199902,8830074],r9:[7223824,11754516,15239711,16763230,16771496],r10:[5909520,11031576,14711327,16162876,16763274],r11:[2896956,4872294,7372944,11058376,14478578],r12:[4867192,8022686,11045556,14198964,15912372]}},planes:[{name:"fore",depth:-1,value:[12,40]},{name:"play",depth:0,value:[15,85]},{name:"mid",depth:.5,value:[25,75]},{name:"far",depth:1,value:[30,65]},{name:"sky",depth:1,value:[20,95]}],shapes:[{id:"cloud-a",plane:"sky",role:"mass",shape:{box:[.04,.07,.36,.05],kind:"ellipse"},form:{kind:"flat"},material:{ramp:"r12",body:2,cast:"none"},tone:11045556},{id:"cloud-b",plane:"sky",role:"mass",shape:{box:[.5,.13,.44,.045],kind:"ellipse"},form:{kind:"flat"},material:{ramp:"r12",body:3,cast:"none"},tone:14198964},{id:"cloud-c",plane:"sky",role:"mass",shape:{box:[.1,.2,.28,.04],kind:"ellipse"},form:{kind:"flat"},material:{ramp:"r12",body:1,cast:"none"},tone:8022686},{id:"sun",plane:"sky",role:"accent",shape:{box:[.66,.19,.19,.105],kind:"ellipse"},form:{kind:"flat"},material:{ramp:"r2",body:3,emis:120,cast:"none"},tone:16767370},{id:"far-mountains",plane:"far",role:"mass",shape:{box:[0,.26,1,.21],edge:{kind:"step",amp:.28,cell:.11}},form:{kind:"relief"},material:{ramp:"r3",body:2,cast:"none"},tone:6247572},{id:"far-ridge",plane:"far",role:"mass",shape:{box:[0,.38,1,.09],edge:{kind:"step",amp:.3,cell:.07}},form:{kind:"relief"},material:{ramp:"r3",body:1,cast:"none"},tone:4537717},{id:"mid-bank",plane:"mid",role:"mass",shape:{box:[0,.425,1,.05]},form:{kind:"relief"},material:{ramp:"r4",body:2,pattern:{kind:"clumps",cell:.04},cast:"none"},tone:4881018},{id:"mid-trees-l",plane:"mid",role:"mass",shape:{box:[0,.33,.32,.115],edge:{kind:"scallop",amp:.3,cell:.06}},form:{kind:"relief"},material:{ramp:"r4",body:2,pattern:{kind:"clumps",cell:.035},cast:"none"},tone:4881018},{id:"mid-trees-r",plane:"mid",role:"mass",shape:{box:[.76,.34,.24,.105],edge:{kind:"scallop",amp:.3,cell:.07}},form:{kind:"relief"},material:{ramp:"r4",body:2,pattern:{kind:"clumps",cell:.035},cast:"none"},tone:4881018},{id:"water",plane:"play",role:"mass",shape:{box:[0,.46,1,.54]},form:{kind:"plane",pitch:64,horizon:.44},material:{ramp:"r5",body:3,pattern:{kind:"streaks",cell:.045},light:{reflect:.9,gloss:.95,receive:.55},cast:"form"},tone:5615314},{id:"dock",plane:"play",role:"mass",shape:{box:[0,.645,.46,.045]},form:{kind:"plane",pitch:52,horizon:.6},material:{ramp:"r6",body:2,pattern:{kind:"boards",cell:.05},cast:"form"},tone:8213552},{id:"dock-post-a",plane:"play",role:"mass",shape:{box:[.05,.68,.035,.14]},form:{kind:"round",of:"cylinder"},material:{ramp:"r6",body:1,cast:"form"},tone:5913120},{id:"dock-post-b",plane:"play",role:"mass",shape:{box:[.38,.68,.035,.17]},form:{kind:"round",of:"cylinder"},material:{ramp:"r6",body:1,cast:"form"},tone:5913120},{id:"lantern-post",plane:"play",role:"mass",shape:{box:[.405,.5,.022,.15]},form:{kind:"round",of:"cylinder"},material:{ramp:"r6",body:0,cast:"none"},tone:3810325},{id:"lantern",plane:"play",role:"accent",shape:{box:[.385,.465,.062,.045]},form:{kind:"relief"},material:{ramp:"r9",body:3,emis:110,cast:"none"},tone:16763230},{id:"bucket",plane:"play",role:"mass",shape:{box:[.265,.585,.085,.062]},form:{kind:"round",of:"cylinder"},material:{ramp:"r11",body:2,cast:"form"},tone:7372944},{id:"hero",plane:"play",role:"mass",shape:{box:[.13,.545,.17,.105]},form:{kind:"flat"},material:{ramp:"r10",body:2,cast:"none"},tone:14711327,figure:!0},{id:"fore-grass-l",plane:"fore",role:"mass",shape:{box:[0,.9,.42,.1],edge:{kind:"scallop",amp:.3,cell:.05}},form:{kind:"relief"},material:{ramp:"r7",body:3,pattern:{kind:"clumps",cell:.04},cast:"form"},tone:6989918},{id:"fore-grass-r",plane:"fore",role:"mass",shape:{box:[.66,.925,.34,.075],edge:{kind:"scallop",amp:.3,cell:.06}},form:{kind:"relief"},material:{ramp:"r7",body:2,pattern:{kind:"clumps",cell:.04},cast:"form"},tone:5079624},{id:"fore-reeds-l",plane:"fore",role:"mass",shape:{box:[0,.74,.055,.26],edge:{kind:"scallop",amp:.18,cell:.045}},form:{kind:"relief"},material:{ramp:"r8",body:2,pattern:{kind:"streaks",cell:.03},cast:"none"},tone:4421706},{id:"fore-reeds-r",plane:"fore",role:"mass",shape:{box:[.945,.7,.055,.3],edge:{kind:"scallop",amp:.18,cell:.05}},form:{kind:"relief"},material:{ramp:"r8",body:2,pattern:{kind:"streaks",cell:.03},cast:"none"},tone:4421706}],light:{key:{azimuth:65,elevation:16,behind:!1,color:16757611,intensity:.85},fill:{near:.38,far:.52},haze:{color:9071262,from:.12,to:.62},lamps:[{plane:"play",color:16753980,radius:.85,x:.74,y:.4},{plane:"play",color:16757611,radius:.34,x:.416,y:.487}],mirrors:[{axis:"y",line:.46,plane:"play"}]},motion:[{shape:"fore-reeds-l",op:"warp",field:"wind"},{shape:"fore-reeds-r",op:"warp",field:"wind"},{shape:"lantern",op:"flicker"},{shape:"water",op:"flow",field:"wind"}],regions:[{name:"sun-gloss",box:[.55,.46,.4,.3],shape:"water"},{name:"far-haze",box:[0,.28,.45,.18],shape:"far-mountains"},{name:"dock-cat",box:[.02,.5,.44,.2],shape:"dock"}]};var G0=.016666666666666666,Wh=5;function Cl(t){let e=t.step??G0,n=e*1e3,a=t.maxSteps??Wh,r=t.update,o=t.render??(()=>{}),s=t.frozenUpdate??null,i=t.now??(()=>globalThis.performance.now()),l=globalThis,c=t.raf??(typeof l.requestAnimationFrame=="function"?m=>l.requestAnimationFrame(m):m=>setTimeout(()=>m(i()),16)),f=t.caf??(typeof l.cancelAnimationFrame=="function"?m=>l.cancelAnimationFrame(m):m=>clearTimeout(m)),u=0,d=0,p=!1,x=-1,I=null;function b(){if(S.tick++,S.hitstopLeft>0){S.hitstopLeft--,s&&s(e);return}r(e),S.frame++,S.time=S.frame*e,d>0&&--d===0&&(S.timeScale=1)}function w(m){if(!S.running)return;I=c(w);let h=x<0?n:m-x;x=m,S.advance(h)}let S={running:!1,paused:!1,frame:0,tick:0,time:0,alpha:0,timeScale:1,hitstopLeft:0,stats:{stepsLastFrame:0,droppedMs:0,frames:0},start(){S.running||(S.running=!0,x=-1,I=c(w))},stop(){S.running=!1,I!==null&&f(I),I=null},pause(m=!0){S.paused=m,m||(u=0)},resume(){S.pause(!1)},step(m=1){for(let h=0;h<m;h++)b();u=0,S.alpha=0,o(0)},hitstop(m){m>S.hitstopLeft&&(S.hitstopLeft=m|0)},slowMo(m,h){S.timeScale=m>0?m:1,d=Math.max(0,h|0),d===0&&(S.timeScale=1)},resetAccumulator(){u=0,x=-1,p=!0},advance(m){let h=0;if(!S.paused){let M=m<0?0:m>250?250:m;for(Math.abs(M-n)<1.5?M=n:Math.abs(M-n*.5)<1?M=n*.5:Math.abs(M-n*2)<2&&(M=n*2),u+=M*S.timeScale,p=!1;u>=n-1e-6&&h<a;){if(b(),h++,p){u=0;break}u-=n}p=!1,u<0&&(u=0),u>=n&&(S.stats.droppedMs+=u-u%n,u%=n),S.alpha=u/n}return S.stats.stepsLastFrame=h,S.stats.frames++,o(S.paused?0:S.alpha),h}};return S}ee();function _0(t){let e=t>>>0,n=()=>{e=e+1831565813>>>0;let a=e;return a=Math.imul(a^a>>>15,a|1),a^=a+Math.imul(a^a>>>7,a|61),((a^a>>>14)>>>0)/4294967296};return Object.assign(n,{range:(a,r)=>a+(r-a)*n(),int:(a,r)=>a+Math.floor(n()*(r-a+1)),chance:a=>n()<a,pick:a=>a[Math.floor(n()*a.length)],signed:()=>n()*2-1,fork:(a=0)=>_0(Math.imul(e^2654435769,2246822507)+a*3266489909>>>0)})}function Te(t,e,n=0){let a=(Math.imul(t|0,668265261)^Math.imul(e|0,374761393)^Math.imul(n|0,2654435761))>>>0;return a=Math.imul(a^a>>>15,739982445)>>>0,a=Math.imul(a^a>>>12,695872825)>>>0,((a^a>>>15)>>>0)/4294967296}var zo=(t,e=0)=>Te(t,20973,e);function Za(t){let e=2166136261;for(let n=0;n<t.length;n++)e^=t.charCodeAt(n),e=Math.imul(e,16777619);return e>>>0}function Tn(t,e,n=0){let a=Math.floor(t),r=Math.floor(e),o=t-a,s=e-r;o=o*o*(3-2*o),s=s*s*(3-2*s);let i=Math.imul(n|0,2654435761),l=Math.imul(a|0,668265261),c=Math.imul(a+1|0,668265261),f=Math.imul(r|0,374761393),u=Math.imul(r+1|0,374761393),d=(l^f^i)>>>0;d=Math.imul(d^d>>>15,739982445)>>>0,d=Math.imul(d^d>>>12,695872825)>>>0;let p=((d^d>>>15)>>>0)/4294967296;d=(c^f^i)>>>0,d=Math.imul(d^d>>>15,739982445)>>>0,d=Math.imul(d^d>>>12,695872825)>>>0;let x=((d^d>>>15)>>>0)/4294967296;d=(l^u^i)>>>0,d=Math.imul(d^d>>>15,739982445)>>>0,d=Math.imul(d^d>>>12,695872825)>>>0;let I=((d^d>>>15)>>>0)/4294967296;d=(c^u^i)>>>0,d=Math.imul(d^d>>>15,739982445)>>>0,d=Math.imul(d^d>>>12,695872825)>>>0;let b=((d^d>>>15)>>>0)/4294967296;return p+(x-p)*o+(I-p)*s+(p-x-I+b)*o*s}var Pl=()=>({f1:9,f2:9,id:0,dx:0,dy:0});var n2=Math.PI*2;var r2=Math.PI*2,Er=(t,e,n)=>t<e?e:t>n?n:t,Bl=t=>t<0?0:t>1?1:t,qr=(t,e,n)=>t+(e-t)*n;var La=(t,e,n)=>t<e?Math.min(t+n,e):Math.max(t-n,e);var Rr=(t,e)=>1-Math.exp(-t*e);var Zi=(t,e,n)=>(t&255)<<16|(e&255)<<8|n&255;var Qa=t=>{let e=t/255;return e<=.04045?e/12.92:Math.pow((e+.055)/1.055,2.4)},tr=t=>{let e=t<=.0031308?t*12.92:1.055*Math.pow(t,.4166666666666667)-.055;return Math.round(Bl(e)*255)};function Gl(t,e,n){let a=Qa(t),r=Qa(e),o=Qa(n),s=Math.cbrt(.4122214708*a+.5363325363*r+.0514459929*o),i=Math.cbrt(.2119034982*a+.6806995451*r+.1073969566*o),l=Math.cbrt(.0883024619*a+.2817188376*r+.6299787005*o);return[.2104542553*s+.793617785*i-.0040720468*l,1.9779984951*s-2.428592205*i+.4505937099*l,.0259040371*s+.7827717662*i-.808675766*l]}function Ul(t,e,n){let a=Math.pow(t+.3963377774*e+.2158037573*n,3),r=Math.pow(t-.1055613458*e-.0638541728*n,3),o=Math.pow(t-.0894841775*e-1.291485548*n,3);return[tr(4.0767416621*a-3.3077115913*r+.2309699292*o),tr(-1.2684380046*a+2.6097574011*r-.3413193965*o),tr(-.0041960863*a-.7034186147*r+1.707614701*o)]}var U0=t=>Gl(t>>16&255,t>>8&255,t&255);function Ir(t,e,n){let a=Ul(t,e,n);return Zi(a[0],a[1],a[2])}var ma=(t,e=1)=>[Qa(t>>16&255)*e,Qa(t>>8&255)*e,Qa(t&255)*e],Qi=t=>Zi(tr(t[0]),tr(t[1]),tr(t[2]));function Yl(){let t=new Map,e=[],n=new Map,a=0,r=0,o={history:[],on(s,i){let l=t.get(s);return t.set(s,l?[...l,i]:[i]),()=>o.off(s,i)},once(s,i){let l=(c,f)=>{o.off(s,l),i(c,f)};return o.on(s,l)},off(s,i){let l=t.get(s);if(!l)return;let c=l.indexOf(i);c<0||(l.length===1?t.delete(s):t.set(s,l.filter((f,u)=>u!==c)))},onAny(s){return e=[...e,s],()=>{e=e.filter(i=>i!==s)}},emit(s,i){r++,n.set(s,(n.get(s)||0)+1),a>0&&(o.history.push({type:s,payload:i,seq:r}),o.history.length>a&&o.history.splice(0,o.history.length-a));let l=t.get(s);if(l)for(let f=0;f<l.length;f++)l[f](i,s);let c=e;for(let f=0;f<c.length;f++)c[f](i,s)},record(s=256){a=s,s===0&&(o.history.length=0)},count(s){return n.get(s)||0},clear(){t.clear(),e=[],n.clear(),o.history.length=0}};return o}var ts=Object.freeze(["left","right","up","down","confirm","cancel","pause"]),es={ArrowLeft:["left"],KeyA:["left"],ArrowRight:["right"],KeyD:["right"],ArrowUp:["up"],KeyW:["up"],ArrowDown:["down"],KeyS:["down"]},ns={12:["up"],13:["down"],14:["left"],15:["right"]},No=Object.freeze({platformer:Object.freeze({actions:Object.freeze([...ts,"jump","attack","dash","interact"]),keys:Object.freeze({...es,KeyZ:["jump","confirm"],Space:["jump","confirm"],KeyK:["jump","confirm"],KeyX:["attack","cancel"],KeyJ:["attack"],KeyC:["dash"],ShiftLeft:["dash"],KeyL:["dash"],KeyE:["interact"],Enter:["confirm","interact"],NumpadEnter:["confirm","interact"],Escape:["pause","cancel"],Backspace:["cancel"],KeyP:["pause"]}),padButtons:Object.freeze({...ns,0:["jump","confirm"],1:["dash","cancel"],2:["attack"],3:["interact"],5:["dash"],9:["pause"]})}),menu:Object.freeze({actions:ts,keys:Object.freeze({...es,Enter:["confirm"],NumpadEnter:["confirm"],Space:["confirm"],KeyZ:["confirm"],Escape:["cancel","pause"],Backspace:["cancel"],KeyX:["cancel"]}),padButtons:Object.freeze({...ns,0:["confirm"],1:["cancel"],9:["pause"]})}),topdown:Object.freeze({actions:Object.freeze([...ts,"primary","secondary","interact"]),keys:Object.freeze({...es,Space:["primary","confirm"],KeyZ:["primary","confirm"],KeyJ:["primary"],KeyX:["secondary","cancel"],KeyK:["secondary"],ShiftLeft:["secondary"],KeyE:["interact"],Enter:["confirm","interact"],NumpadEnter:["confirm","interact"],Escape:["pause","cancel"],Backspace:["cancel"]}),padButtons:Object.freeze({...ns,0:["primary","confirm"],1:["cancel"],2:["secondary"],3:["interact"],9:["pause"]})})}),s2=No.platformer.actions,l2=No.platformer.keys,c2=No.platformer.padButtons,Xh=.35,Vh=.55,jl=60,Oo=1e9;function Wl(t={}){let e=typeof t.preset=="object"?t.preset:No[t.preset??"platformer"];if(!e)throw new Error(`createInput: unknown preset ${String(t.preset)}`);let n=t.actions??e.actions,a=t.extraActions?[...n,...t.extraActions.filter(V=>!n.includes(V))]:n,r=a.length;if(r>31)throw new Error("createInput: at most 31 actions (they are bits of an int mask)");let o=t.deadzoneX??Xh,s=t.deadzoneY??Vh,i=Object.create(null);for(let V=0;V<r;V++)i[a[V]]=V;let l=V=>{let Lt=0;for(let ot of V)i[ot]!==void 0&&(Lt|=1<<i[ot]);return Lt},c=new Map;for(let[V,Lt]of Object.entries({...t.keys??e.keys,...t.extraKeys??{}}))c.set(V,l(Lt));let f=[];for(let[V,Lt]of Object.entries(t.padButtons??e.padButtons))f.push([Number(V),l(Lt)]);let u=V=>i[V]===void 0?0:1<<i[V],d=u("left"),p=u("right"),x=u("up"),I=u("down"),b=globalThis,w=t.getGamepads??(b.navigator&&typeof b.navigator.getGamepads=="function"?()=>b.navigator.getGamepads():null),S=new Set,m=new Int16Array(r),h=0,M=0,y=new Int32Array(r),L=0,D=0,R=new Float64Array(r).fill(Oo),W=null,X=0,K=!1,B=!1,H=null,et=-1,$=-1,nt=0,U=!1,_=0,v=!1,k="mouse",F=!1,Z=0,N=0,P=!1,J=0,A=!1,q=null,z=null,C=!1,at=0,xt=0,_t=[],qt=0,It=0,Mt=V=>{if(!z)return;let Lt=z(V.clientX,V.clientY);et=Lt.x,$=Lt.y,v=!0,V.pointerType==="pen"||V.pointerType==="touch"?k=V.pointerType:k="mouse"},wt=[["pointermove",Mt],["pointerdown",V=>{if(Mt(V),(V.button===0||V.button===void 0)&&(nt|=1,U=!0),V.target&&typeof V.target.setPointerCapture=="function"&&V.pointerId!==void 0)try{V.target.setPointerCapture(V.pointerId)}catch{}}],["pointerup",V=>{Mt(V),(V.button===0||V.button===void 0)&&(nt&=-2)}],["pointerleave",()=>{nt&1||(v=!1)}],["pointercancel",()=>{nt=0,v=!1}],["wheel",V=>{_+=Number(V.deltaY)||0}]];function Ot(){let V=zt.pointer,Lt,ot,j;F?(Lt=Z,ot=N,J>0?(j=!0,J--):j=P,V.inside=!0,V.type="script",V.wheel=0):(Lt=et,ot=$,j=!zt.suspended&&((nt&1)!==0||U),V.inside=v,V.type=k,V.wheel=_),U=!1,_=0,V.moved=Lt!==V.x||ot!==V.y,V.x=Lt,V.y=ot,V.pressed=j&&!A,V.released=!j&&A,V.down=j,A=j}let Gt=(V,Lt)=>{if(V!==void 0)if(typeof V=="string")Lt(V);else for(let ot=0;ot<V.length;ot++)Lt(V[ot])},oe=V=>V.at!==void 0?Math.max(0,Math.round(V.at)):Math.max(0,Math.round((V.t??0)*jl));function Y(V){Gt(V.release,Lt=>zt.script.release(Lt)),Gt(V.hold,Lt=>zt.script.hold(Lt)),Gt(V.tap,Lt=>zt.script.tap(Lt,V.ticks??1)),V.pointer===null?F=!1:V.pointer&&zt.script.pointerTo(V.pointer[0],V.pointer[1]),V.down!==void 0&&zt.script.pointerButton(!!V.down),V.click&&zt.script.click(V.click[0],V.click[1],V.ticks??2),V.stick===null?zt.script.stick(null):V.stick&&zt.script.stick(V.stick[0],V.stick[1])}function ut(){if(qt>=_t.length)return;let V=zt.frame-It;for(;qt<_t.length&&oe(_t[qt])<=V;)Y(_t[qt++]);zt.script.timelineDone=qt>=_t.length}let Et=V=>{V.ctrlKey||V.metaKey||V.altKey||zt.handleKey(V.code,!0)&&V.preventDefault&&V.preventDefault()},pt=V=>{zt.handleKey(V.code,!1)},ft=()=>{S.clear(),m.fill(0),h=0};function gt(){if(!w)return 0;let V=0,Lt=0,ot=0,j=w();if(!j)return 0;for(let Ht=0;Ht<j.length;Ht++){let Qt=j[Ht];if(!Qt||Qt.connected===!1)continue;let Jt=Qt.buttons;for(let re=0;re<f.length;re++){let ce=Jt[f[re][0]];ce&&(ce.pressed||ce.value>.5)&&(V|=f[re][1])}let $t=Qt.axes[0]||0,Kt=Qt.axes[1]||0;Math.abs($t)>Math.abs(Lt)&&(Lt=$t),Math.abs(Kt)>Math.abs(ot)&&(ot=Kt)}return zt.stickX=Math.abs(Lt)<o?0:Math.sign(Lt)*(Math.abs(Lt)-o)/(1-o),zt.stickY=Math.abs(ot)<s?0:Math.sign(ot)*(Math.abs(ot)-s)/(1-s),Lt<=-o&&(V|=d),Lt>=o&&(V|=p),ot<=-s&&(V|=x),ot>=s&&(V|=I),V}let bt=V=>{let Lt=i[V];return Lt===void 0?0:1<<Lt},zt={actions:a,stickX:0,stickY:0,mask:0,frame:0,lastDevice:"keyboard",suspended:!1,update(){ut(),D=L;let V=0;if(W)V=W[X++]|0,X>=W.length&&(K?X=0:(W=null,zt.script.playing=!1));else{let ot=0;if(!zt.suspended){let Ht=h;for(let Jt=0;Jt<r;Jt++)m[Jt]>0&&(Ht|=1<<Jt);let Qt=gt();C&&(Qt&=~(d|p|x|I)),Qt&~D?zt.lastDevice="gamepad":Ht&~D&&(zt.lastDevice="keyboard"),ot=Ht|Qt}let j=M;for(let Ht=0;Ht<r;Ht++)y[Ht]>0&&(j|=1<<Ht,y[Ht]--);C&&(zt.stickX=at,zt.stickY=xt,at<=-o&&(j|=d),at>=o&&(j|=p),xt<=-s&&(j|=x),xt>=s&&(j|=I)),j&~D&&(zt.lastDevice="script"),V=ot|j}h=0,L=V,zt.mask=L;let Lt=L&~D;for(let ot=0;ot<r;ot++)Lt&1<<ot?R[ot]=0:R[ot]<Oo&&R[ot]++;B&&zt.script.recording.push(L),Ot(),zt.frame++},down(V){return(L&bt(V))!==0},pressed(V){return(L&~D&bt(V))!==0},released(V){return(~L&D&bt(V))!==0},buffered(V,Lt){let ot=i[V];return ot===void 0?!1:R[ot]<Lt*jl-1e-6},consume(V){let Lt=i[V];Lt!==void 0&&(R[Lt]=Oo)},has(V){return i[V]!==void 0},axisX(){return(L&p?1:0)-(L&d?1:0)},axisY(){return(L&I?1:0)-(L&x?1:0)},any(){return(L&~D)!==0},script:{recording:[],playing:!1,hold(V){M|=bt(V)},release(V){M&=~bt(V);let Lt=i[V];Lt!==void 0&&(y[Lt]=0)},tap(V,Lt=1){let ot=i[V];ot!==void 0&&(y[ot]=Math.max(1,Lt|0))},releaseAll(){M=0,y.fill(0),P=!1,J=0},record(V=!0){B=V,V&&(zt.script.recording=[])},play(V,Lt=!1){W=V.length?V:null,X=0,K=Lt,zt.script.playing=!!W},timelineDone:!0,timeline(V){let Lt=Array.from(V||[]);for(let ot of Lt)for(let j of["hold","release","tap"])Gt(ot[j],Ht=>{if(i[Ht]===void 0)throw new Error(`input timeline: unknown action "${Ht}" (have: ${a.join(" ")})`)});_t=Lt.map((ot,j)=>({s:ot,i:j,k:oe(ot)})).sort((ot,j)=>ot.k-j.k||ot.i-j.i).map(ot=>ot.s),qt=0,It=zt.frame,zt.script.timelineDone=_t.length===0},pointerTo(V,Lt){F=!0,Z=+V,N=+Lt},pointerButton(V){F=!0,P=!!V,V||(J=0)},click(V,Lt,ot=2){F=!0,Z=+V,N=+Lt,P=!1,J=Math.max(1,ot|0)},stick(V,Lt=0){if(V===null){C=!1,zt.stickX=0,zt.stickY=0;return}C=!0,at=Math.max(-1,Math.min(1,+V||0)),xt=Math.max(-1,Math.min(1,+Lt||0))},pointerOff(){F=!1,P=!1,J=0}},pointer:{x:-1,y:-1,down:!1,pressed:!1,released:!1,moved:!1,inside:!1,wheel:0,type:"mouse",attach(V,Lt){zt.pointer.detach(),q=V,z=Lt;for(let[ot,j]of wt)V.addEventListener(ot,j,ot==="wheel"?{passive:!0}:void 0)},detach(){if(q){for(let[V,Lt]of wt)q.removeEventListener(V,Lt);q=null,z=null}},feed(V,Lt,ot){ot&1&&!(nt&1)&&(U=!0),et=V,$=Lt,nt=ot|0,v=!0}},attach(V){zt.detach(),H=V,V.addEventListener("keydown",Et),V.addEventListener("keyup",pt),V.addEventListener("blur",ft)},detach(){H&&(H.removeEventListener("keydown",Et),H.removeEventListener("keyup",pt),H.removeEventListener("blur",ft),H=null)},handleKey(V,Lt){let ot=c.get(V);if(ot===void 0)return!1;if(Lt){if(!S.has(V)){S.add(V);for(let j=0;j<r;j++)ot&1<<j&&m[j]++;h|=ot}}else if(S.delete(V))for(let j=0;j<r;j++)ot&1<<j&&m[j]>0&&m[j]--;return!0},reset(){ft(),M=0,y.fill(0),_t=[],qt=0,zt.script.timelineDone=!0,F=!1,P=!1,J=0,C=!1,nt=0,U=!1,_=0,A=!1,zt.pointer.down=zt.pointer.pressed=zt.pointer.released=!1,L=D=0,zt.mask=0,R.fill(Oo),W=null,zt.script.playing=!1}},Nt=t.source!==void 0?t.source:typeof b.window<"u"?b.window:null;return Nt&&zt.attach(Nt),zt}Us();rn();lr();F0();Xn();ds();Kn();ee();wa();rn();Q0();ee();var _d=new Float32Array(256);for(let t=0;t<256;t++){let e=t/255;_d[t]=e<=.04045?e/12.92:Math.pow((e+.055)/1.055,2.4)}var xy=Math.PI*2;var My=new Float32Array(128);wa();ys();bs();Ts();Fs();Ns();Ds();Gs();var Oe=Object.freeze({EMPTY:0,SOLID:1,ONEWAY:2,LADDER:3,SLOPE_R:4,SLOPE_L:5,HAZARD:6,WATER:7,WATER_SURFACE:8,CRUMBLE:9,BREAKABLE:10}),_y=Object.freeze({".":[Oe.EMPTY,0]," ":[Oe.EMPTY,0],"#":[Oe.SOLID,1],"-":[Oe.ONEWAY,1],H:[Oe.LADDER,0]});var z0=t=>t===Oe.SOLID||t===Oe.CRUMBLE||t===Oe.BREAKABLE;F0();ee();rn();var kd=t=>t>=ta?255:ln(t),Ad=un.behind,O0=()=>typeof performance<"u"?performance.now():Date.now();function Td(t,e,n,a,r,o){return[Math.ceil(Math.max(0,t-r)*n)+r,Math.ceil(Math.max(0,e-o)*a)+o]}var nu=(t,e,n)=>e*t+n/2*(1-t);function*Sd(t){let e=O0(),n=In(),a=t.view??[n.w,n.h],r=t.grid??null,o=r?r.pxW:(t.size??a)[0],s=r?r.pxH:(t.size??a)[1],i=(t.seed??(r?r.seed:1))>>>0,l=_0(i),c=t.budgetMs??0,f=O0(),u=[],d=[],p=[],x=new Uint8Array(o*s),I={},b={};for(let U of t.layers){if(I[U.name])throw new Error(`bakeScene: duplicate layer "${U.name}"`);let _=Array.isArray(U.parallax)?U.parallax[0]:U.parallax,v=Array.isArray(U.parallax)?U.parallax[1]:U.parallax,[k,F]=U.size??(_===1&&v===1?[o,s]:Td(o,s,_,v,a[0],a[1])),Z=new ba(k,F);Z.view=a;let N=U.brush??{};Z.brush({z:N.z??U.z,occ:N.occ??(_===1&&U.z<=Ad?255:0),emis:N.emis??0,nx:N.nx??0,ny:N.ny??0}),I[U.name]=Z,b[U.name]={...U,px:_,py:v,zb:kd(U.z)},U.z>=ta&&U.z<1&&u.push(`layer "${U.name}" at z ${U.z} is SKY (z \u2265 ${ta} \u2192 byte 255: unlit, unfogged); a lit, fogged far layer needs z < ${ta}`)}for(let U=1;U<t.layers.length;U++)for(let _=0;_<U;_++)Math.abs(t.layers[U].z-t.layers[_].z)<.045&&u.push(`layers "${t.layers[_].name}" and "${t.layers[U].name}" have z closer than 0.045: the renderer may merge their scroll classes`);let w=U=>{let _=b[U];if(!_)throw new Error(`bakeScene: no layer "${U}"`);return _},S=new Set,m={seed:i,stage:"",rng:l,fork:U=>l.fork(typeof U=="string"?Za(U):U),view:a,width:o,height:s,grid:r,surface:null,layers:I,defs:b,toLayerX:(U,_)=>nu(w(U).px,_,a[0]),toLayerY:(U,_)=>nu(w(U).py,_,a[1]),toLayer:(U,_,v)=>[m.toLayerX(U,_),m.toLayerY(U,v)],fromLayer:(U,_,v)=>{let k=w(U);return[(_-a[0]/2*(1-k.px))/k.px,(v-a[1]/2*(1-k.py))/k.py]},keep:(U,_)=>{U|=0,_|=0,U>=0&&_>=0&&U<o&&_<s&&(x[_*o+U]=1)},addLight:U=>{d.push(U)},addDynamic:U=>{p.push(U)},due:()=>c>0&&O0()-f>=c,warn:U=>{S.has(U)||(S.add(U),u.push(U))},data:t.data??{}},h={};function*M(U,_){let v=O0(),k=0,F=_();if(F&&typeof F.next=="function")for(;;){let Z=F.next();if(Z.done){F=Z.value;break}k+=O0()-v,(yield)!==!1&&(f=O0()),v=O0()}return k+=O0()-v,h[U]=(h[U]??0)+k,F}r&&(m.surface=yield*M("surface",()=>Ld(r,m.due)));let y={},L=()=>{let U=0;for(let _ in I)U+=I[_].rejected;return U};for(let U of t.stages){m.stage=U.name,m.rng=l.fork(Za(U.name));let _=m.rng;m.fork=F=>_.fork(typeof F=="string"?Za(F):F);let v=L();yield*M(U.name,()=>U.paint(m));let k=L()-v;k>0&&(y[U.name]=(y[U.name]??0)+k),yield U.name}m.stage="finish";let D=0,R=0,W=0,X=0,K=O0();for(let U of t.layers){if(!U.finish)continue;let _=U.finish===!0?{}:U.finish,v=I[U.name],k=v.w===o&&v.h===s,F=k?x:null;if(_.join!==!1&&(D+=au(v,F),D+=au(v,F)),_.despeckle&&r&&m.surface&&k){let Z=typeof _.despeckle=="object"?_.despeckle:{};X+=Fd(v,m.surface.solid,F,Z.zMin??1,Z.zMax??255).orphans}_.normals!==!1&&(R+=zd(v,_.bevelRadius??2,_.bevelDepthGap??10,0,v.h,_.thinFlat!==!1)),_.normals!==!1&&_.joinNormals!==!1&&(W+=Od(v)),m.due()&&(yield,f=O0())}h.finish=O0()-K;let B=[],H={};for(let U of t.layers){let _=I[U.name],v=Nd(_);if(H[U.name]={w:_.w,h:_.h,filled:v},v===0&&!t.keepEmpty)continue;let k=b[U.name];B.push(_.toLayer(U.name,U.z,[k.px,k.py]))}let et={};for(let U of t.layers){let _=b[U.name];if(_.px!==1||_.py!==1)continue;let v=qd(I[U.name]);if(v>0&&(et[U.name]=v),v>=Ed){let k=`layer "${U.name}": ${Math.round(v*100)} % of its px are back-wall depth (z \u2265 ${ru.toFixed(2)}) with occ 255 \u2014 an occluder the size of a wall. Lights in front of it show hard star-shaped cores and the wall stays dark. Back walls, panels and fixtures behind the actors take occ 0: brush({ z: Z.WALL, occ: 0 }) (a parallax-1 layer starts at occ 255).`;u.push(k),typeof console<"u"&&console.warn(`[bake] ${k}`)}}let $=0;for(let U in h)$+=h[U];h.total=$;let nt=o*s/(a[0]*a[1]);return{layers:B,buffers:I,surface:m.surface,lights:d,dynamic:p,ctx:m,stats:{ms:h,screens:nt,msPerScreen:$/Math.max(1e-6,nt),joined:D,bevelPx:R,normalsJoined:W,orphans:X,layers:H,warnings:u,hidden:y,wallOcc:et}}}var ru=un.Z.WALL-.04,Ed=.08;function qd(t){let e=ln(ru),n=ln(un.playMax+.02),a=t.albedo,r=t.aux,o=t.w*t.h,s=0;for(let i=0;i<o;i++){let l=r[i*4];l>=e&&l<=n&&a[i*4+3]>=128&&s++}return o>0?s/o:0}function ou(t){let e=Sd({...t,budgetMs:0});for(;;){let n=e.next();if(n.done)return n.value}}function iu(t,e,n={}){let a=n.play??"SURFACE",r=e??t.bands.filter(s=>s.parallax!==1&&s.z<.97||s.name===a).map(s=>s.name),o=[];for(let s of r){let i=t.bands.find(l=>l.name===s);if(!i)throw new Error(`layersFromDepth: no band ${s}`);o.push({name:s.toLowerCase(),z:i.z,parallax:i.parallax,finish:s===a})}return o.sort((s,i)=>i.z-s.z)}var Rd=Object.freeze({top:!0,bottom:!0,left:!0,right:!0});function*Id(t,e,n,a,r){let o=e*n,s=new Uint8Array(o),i=new Uint8Array(o);a()&&(yield);let l=new Uint8Array(o),c=new Uint8Array(o);a()&&(yield);let f=n>512?31:63;for(let w=0;w<e;w++){let S=r.top?200:0;for(let m=0,h=w;m<n;m++,h+=e)S=t[h]?S<255?S+1:255:0,s[h]=S;S=r.bottom?200:0;for(let m=n-1,h=(n-1)*e+w;m>=0;m--,h-=e)S=t[h]?S<255?S+1:255:0,i[h]=S;(w&f)===f&&a()&&(yield)}for(let w=0;w<n;w++){let S=r.left?200:0;for(let m=0,h=w*e;m<e;m++,h++)S=t[h]?S<255?S+1:255:0,l[h]=S;S=r.right?200:0;for(let m=e-1,h=w*e+e-1;m>=0;m--,h--)S=t[h]?S<255?S+1:255:0,c[h]=S;(w&31)===31&&a()&&(yield)}a()&&(yield);let u=e+2,d=n+2,p=new Uint16Array(u*d),x=function*(){for(let w=1;w<=n;w++){(w&31)===0&&a()&&(yield);for(let S=1,m=w*u+1;S<=e;S++,m++){let h=p[m];if(h===0)continue;let M=p[m-1]+3;M<h&&(h=M),M=p[m-u]+3,M<h&&(h=M),M=p[m-u-1]+4,M<h&&(h=M),M=p[m-u+1]+4,M<h&&(h=M),p[m]=h}}for(let w=n;w>=1;w--){(w&31)===0&&a()&&(yield);for(let S=e,m=w*u+e;S>=1;S--,m--){let h=p[m];if(h===0)continue;let M=p[m+1]+3;M<h&&(h=M),M=p[m+u]+3,M<h&&(h=M),M=p[m+u+1]+4,M<h&&(h=M),M=p[m+u-1]+4,M<h&&(h=M),p[m]=h}}},I=new Uint8Array(o),b=new Uint8Array(o);a()&&(yield),p.fill(6e4),r.top||p.fill(0,0,u),r.bottom||p.fill(0,(d-1)*u,d*u);for(let w=0;w<d;w++)r.left||(p[w*u]=0),r.right||(p[w*u+u-1]=0);for(let w=0;w<n;w++){for(let S=0,m=w*e,h=(w+1)*u+1;S<e;S++,m++,h++)p[h]=t[m]?6e4:0;(w&127)===127&&a()&&(yield)}a()&&(yield),yield*x(),a()&&(yield);for(let w=0;w<n;w++){for(let S=0,m=w*e,h=(w+1)*u+1;S<e;S++,m++,h++){let M=(p[h]+1)/3|0;I[m]=M>255?255:M}(w&127)===127&&a()&&(yield)}a()&&(yield),p.fill(6e4);for(let w=0;w<n;w++){for(let S=0,m=w*e,h=(w+1)*u+1;S<e;S++,m++,h++)p[h]=t[m]?0:6e4;(w&127)===127&&a()&&(yield)}a()&&(yield),yield*x(),a()&&(yield);for(let w=0;w<n;w++){for(let S=0,m=w*e,h=(w+1)*u+1;S<e;S++,m++,h++){let M=(p[h]+1)/3|0;b[m]=M>255?255:M}(w&127)===127&&a()&&(yield)}return a()&&(yield),{up:s,dn:i,lf:l,rt:c,dist:I,distOut:b}}function*Ld(t,e){let n=8,a=t.w,r=t.h,o=t.pxW,s=t.pxH,i=o*s,l=t.kinds,c=t.mats,f=new Uint8Array(i),u=new Uint8Array(i),d=new Uint8Array(a*r);for(let _=0;_<a*r;_++)l[_]===Oe.EMPTY&&c[_]&&(d[_]=c[_]);let p=_=>_===Oe.BREAKABLE||_===Oe.CRUMBLE,x=_=>_===Oe.ONEWAY||_===Oe.LADDER||_===Oe.HAZARD||p(_);for(let _=0;_<r;_++)for(let v=0;v<a;v++){if(!x(l[_*a+v]))continue;let k=v-1,F=v+1;for(;k>=0&&x(l[_*a+k]);)k--;for(;F<a&&x(l[_*a+F]);)F++;let Z=k>=0&&l[_*a+k]===Oe.EMPTY?c[_*a+k]:0,N=F<a&&l[_*a+F]===Oe.EMPTY?c[_*a+F]:0;if(Z&&Z===N){d[_*a+v]=Z;continue}for(k=_-1,F=_+1;k>=0&&x(l[k*a+v]);)k--;for(;F<r&&x(l[F*a+v]);)F++;let P=k>=0&&l[k*a+v]===Oe.EMPTY?c[k*a+v]:0,J=F<r&&l[F*a+v]===Oe.EMPTY?c[F*a+v]:0;P&&P===J?d[_*a+v]=P:Z&&P&&Z===P||Z&&J&&Z===J?d[_*a+v]=Z:N&&P&&N===P||N&&J&&N===J?d[_*a+v]=N:l[_*a+v]===Oe.BREAKABLE&&(d[_*a+v]=Z||N||P||J)}e()&&(yield);for(let _=0;_<r;_++){(_&7)===7&&e()&&(yield);for(let v=0;v<a;v++){let k=l[_*a+v],F=c[_*a+v],Z=d[_*a+v];if(Z)for(let P=0;P<n;P++)u.fill(Z,(_*n+P)*o+v*n,(_*n+P)*o+v*n+n);if(k===Oe.EMPTY)continue;let N=F||1;if(z0(k))for(let P=0;P<n;P++)f.fill(N,(_*n+P)*o+v*n,(_*n+P)*o+v*n+n);else if(k===Oe.SLOPE_R||k===Oe.SLOPE_L)for(let P=0;P<n;P++)for(let J=0;J<n;J++){let A=k===Oe.SLOPE_R?J:n-1-J;P>=n-1-A&&(f[(_*n+P)*o+v*n+J]=N)}}}e()&&(yield);let{up:I,dn:b,lf:w,rt:S,dist:m,distOut:h}=yield*Id(f,o,s,e,Rd),M=(_,v)=>_<0||v<0||_>=a||v>=r?Oe.SOLID:l[v*a+_],y=(_,v)=>_<0||v<0||_>=a||v>=r?0:c[v*a+_]||1,L=(_,v)=>z0(M(_,v)),D=_=>_===Oe.SLOPE_R||_===Oe.SLOPE_L,R=new Float32Array(a*r),W=new Uint8Array(a*r),X=18;for(let _=0;_<r;_++){for(let v=0;v<a;v++){let k=0,F=0;for(let Z=-1;Z<=1;Z++){let N=1;for(let P=1;;P++){let J=_-P;if(J<0)break;let A=v+Math.round(Z*P*.5);if(A<0||A>=a){F++,P<=X&&(N=(P-1)/X);break}let q=l[J*a+A];if(z0(q)||D(q)){F++,P<=X&&(N=(P-1)/X);break}}k+=N}R[_*a+v]=k/3,W[_*a+v]=F}(_&7)===7&&e()&&(yield)}let K=(_,v)=>{for(_=_<0?0:_>=a?a-1:_,v=v<0?0:v>=r?r-1:v;v>0&&(z0(l[v*a+_])||D(l[v*a+_]));)v--;return R[v*a+_]};e()&&(yield);let B=[],H=[],et=[],$=[],nt=[];for(let _=0;_<r;_++){let v=null,k=null;for(let F=0;F<=a;F++){let Z=F<a?l[_*a+F]:-1,N=F<a?y(F,_):-1,P=M(F,_-1),J=F<a&&(z0(Z)||Z===Oe.ONEWAY)&&!z0(P)&&!D(P);v&&(!J||v.mat!==N||v.kind!==Z)&&(v.sky/=v.len/n,B.push(v),v=null),J&&(v||(v={tx:F,ty:_,x:F*n,y:_*n,len:0,mat:N,kind:Z,sky:0}),v.len+=n,v.sky+=K(F,_-1));let A=F<a&&(z0(Z)||D(Z))&&!L(F,_+1);k&&(!A||k.mat!==N)&&(H.push(k),k=null),A&&(k||(k={tx:F,ty:_,x:F*n,y:(_+1)*n,len:0,mat:N,kind:Z}),k.len+=n)}(_&31)===31&&e()&&(yield)}e()&&(yield);for(let _=0;_<a;_++){(_&31)===31&&e()&&(yield);for(let k of[-1,1]){let F=null;for(let Z=0;Z<=r;Z++){let N=Z<r?l[Z*a+_]:-1,P=Z<r?y(_,Z):-1,J=M(_+k,Z),A=z0(J)||(k<0?J===Oe.SLOPE_R:J===Oe.SLOPE_L),q=Z<r&&z0(N)&&!A;F&&(!q||F.mat!==P)&&(et.push(F),F=null),q&&(F||(F={tx:_,ty:Z,x:k<0?_*n:(_+1)*n,y:Z*n,len:0,mat:P,kind:N,side:k}),F.len+=n)}}let v=null;for(let k=0;k<=r;k++){let F=k<r&&l[k*a+_]===Oe.LADDER;v&&!F&&(nt.push(v),v=null),F&&(v||(v={tx:_,ty:k,x:_*n,y:k*n,len:0,mat:c[k*a+_],kind:Oe.LADDER}),v.len+=n)}}e()&&(yield);for(let _=0;_<r;_++)for(let v=0;v<a;v++){let k=l[_*a+v];if(!D(k))continue;let F=k===Oe.SLOPE_R?1:-1,Z=y(v,_),N=v-F,P=_+1;if(N>=0&&N<a&&P<r&&l[P*a+N]===k&&y(N,P)===Z)continue;let J=0,A=0;for(;;){let q=v+F*J,z=_-J;if(q<0||q>=a||z<0||l[z*a+q]!==k||y(q,z)!==Z)break;A+=K(q,z-1),J++}$.push({tx:v,ty:_,x:F>0?v*n:(v+1)*n,y:(_+1)*n,len:J*n,mat:Z,kind:k,dir:F,sky:A/J})}let U=[];e()&&(yield);for(let _=1;_<r;_++)for(let v=1;v<a;v++){let k=L(v-1,_-1),F=L(v,_-1),Z=L(v-1,_),N=L(v,_),P=(k?1:0)+(F?1:0)+(Z?1:0)+(N?1:0);if(P!==1&&P!==3)continue;let J=P===1,A=(J?k||Z:!k||!Z)?-1:1,q=(J?k||F:!k||!F)?-1:1,z=J?-A:A,C=J?-q:q,at=J?v+(A<0?-1:0):v+(A<0?0:-1),xt=J?_+(q<0?-1:0):_+(q<0?0:-1);U.push({x:v*n,y:_*n,convex:J,sx:z,sy:C,mat:y(at,xt)})}return{w:o,h:s,tw:a,th:r,solid:f,back:u,backTile:d,dist:m,distOut:h,up:I,dn:b,lf:w,rt:S,skyTile:R,roofTile:W,roofed:(_,v)=>{let k=_>>3,F=v>>3;return k<0||F<0||k>=a||F>=r?0:W[F*a+k]/3},tops:B,undersides:H,walls:et,slopes:$,ladders:nt,corners:U,sky:(_,v)=>K(_>>3,v>>3),solidAt:(_,v)=>_<0||v<0||_>=o||v>=s?255:f[v*o+_],distAt:(_,v)=>_<0||v<0||_>=o||v>=s?255:m[v*o+_]}}function Fd(t,e,n,a=1,r=255,o=1,s=t.h-1){let i=t.w,l=t.h,c=t.albedo,f=t.aux,u=i*4,d=0,p=0;o<1&&(o=1),s>l-1&&(s=l-1);for(let x=o;x<s;x++)for(let I=1,b=x*i+1;I<i-1;I++,b++){if(e&&!e[b]||n&&n[b])continue;let w=b*4,S=f[w];if(S===0||S<a||S>r||f[w+1]!==0)continue;let m=w-4,h=w+4,M=w-u,y=w+u;if(f[m]===0||f[h]===0||f[M]===0||f[y]===0||(f[m]===S?1:0)+(f[h]===S?1:0)+(f[M]===S?1:0)+(f[y]===S?1:0)<3)continue;p++;let L=c[w]<<16|c[w+1]<<8|c[w+2],D=c[m]<<16|c[m+1]<<8|c[m+2];if(D===L)continue;let R=c[h]<<16|c[h+1]<<8|c[h+2];if(R===L)continue;let W=c[M]<<16|c[M+1]<<8|c[M+2];if(W===L)continue;let X=c[y]<<16|c[y+1]<<8|c[y+2];if(X===L)continue;let K=M-4,B=M+4,H=y-4,et=y+4;if((c[K]<<16|c[K+1]<<8|c[K+2])===L&&(c[et]<<16|c[et+1]<<8|c[et+2])===L||(c[B]<<16|c[B+1]<<8|c[B+2])===L&&(c[H]<<16|c[H+1]<<8|c[H+2])===L)continue;d++;let $=D;D===R||D===W||D===X?$=D:R===W||R===X?$=R:W===X&&($=W),c[w]=$>>16&255,c[w+1]=$>>8&255,c[w+2]=$&255}return{orphans:d,tested:p}}var Ys=4,ka=12;function au(t,e,n=1,a=t.h-1){let r=t.w,o=t.h,s=t.albedo,i=t.aux,l=r*4,c=0;n<1&&(n=1),a>o-1&&(a=o-1);for(let f=n;f<a;f++)for(let u=1,d=f*r+1;u<r-1;u++,d++){let p=d*4,x=i[p];if(x===0||i[p+1]!==0||e&&e[d])continue;let I=s[p],b=s[p+1],w=s[p+2],S=p-4,m=p+4,h=p-l,M=p+l;if(i[S]!==0&&s[S]===I&&s[S+1]===b&&s[S+2]===w||i[m]!==0&&s[m]===I&&s[m+1]===b&&s[m+2]===w)continue;let y=i[h]!==0&&s[h]===I&&s[h+1]===b&&s[h+2]===w,L=i[M]!==0&&s[M]===I&&s[M+1]===b&&s[M+2]===w;if(y||L){let nt=1;if(y)for(let U=h,_=f-1;nt<Ys&&_>=0&&i[U]!==0&&s[U]===I&&s[U+1]===b&&s[U+2]===w;U-=l,_--)nt++;if(L)for(let U=M,_=f+1;nt<Ys&&_<o&&i[U]!==0&&s[U]===I&&s[U+1]===b&&s[U+2]===w;U+=l,_++)nt++;if(nt>=Ys)continue}else{let nt=h-4,U=h+4,_=M-4,v=M+4;if(i[nt]!==0&&i[v]!==0&&s[nt]===I&&s[nt+1]===b&&s[nt+2]===w&&s[v]===I&&s[v+1]===b&&s[v+2]===w||i[U]!==0&&i[_]!==0&&s[U]===I&&s[U+1]===b&&s[U+2]===w&&s[_]===I&&s[_+1]===b&&s[_+2]===w)continue}let D=i[S]!==0&&i[S+1]===0&&(i[S]>x?i[S]-x:x-i[S])<=ka,R=i[m]!==0&&i[m+1]===0&&(i[m]>x?i[m]-x:x-i[m])<=ka,W=!y&&i[h]!==0&&i[h+1]===0&&(i[h]>x?i[h]-x:x-i[h])<=ka,X=!L&&i[M]!==0&&i[M+1]===0&&(i[M]>x?i[M]-x:x-i[M])<=ka,K=D?s[S]<<16|s[S+1]<<8|s[S+2]:-1,B=R?s[m]<<16|s[m+1]<<8|s[m+2]:-2,H=W?s[h]<<16|s[h+1]<<8|s[h+2]:-3,et=X?s[M]<<16|s[M+1]<<8|s[M+2]:-4,$=-1;D&&(K===B||K===H||K===et)?$=S:R&&(B===H||B===et)?$=m:W&&H===et?$=h:D&&R?$=(u^f)&1?S:m:$=D?S:R?m:W?h:X?M:-1,!($<0)&&(s[p]=s[$],s[p+1]=s[$+1],s[p+2]=s[$+2],i[p]=i[$],i[p+2]=i[$+2],i[p+3]=i[$+3],c++)}return c}function zd(t,e=2,n=10,a=0,r=t.h,o=!0){let s=t.w,i=t.h,l=t.aux,c=s*4,f=0;a<0&&(a=0),r>i&&(r=i);for(let u=a;u<r;u++){let d=u>=e&&u<i-e;for(let p=0,x=u*c;p<s;p++,x+=4){let I=l[x];if(I===0)continue;let b=I+n;if(d&&p>=e&&p<s-e){let h=l[x-4];if(h!==0&&h<=b&&(h=l[x+4],h!==0&&h<=b&&(h=l[x-c],h!==0&&h<=b&&(h=l[x+c],h!==0&&h<=b&&(h=l[x-e*4],h!==0&&h<=b&&(h=l[x+e*4],h!==0&&h<=b&&(h=l[x-e*c],h!==0&&h<=b&&(h=l[x+e*c],h!==0&&h<=b&&(h=l[x-c-4],h!==0&&h<=b&&(h=l[x-c+4],h!==0&&h<=b&&(h=l[x+c-4],h!==0&&h<=b&&(h=l[x+c+4],h!==0&&h<=b))))))))))))continue}if(o&&d&&p>=e&&p<s-e){let h=l[x-4],M=1;if(h!==0&&h<=b&&(M++,h=l[x-8],h!==0&&h<=b&&M++),h=l[x+4],h!==0&&h<=b&&(M++,h=l[x+8],h!==0&&h<=b&&M++),M<=2||(h=l[x-c],M=1,h!==0&&h<=b&&(M++,h=l[x-2*c],h!==0&&h<=b&&M++),h=l[x+c],h!==0&&h<=b&&(M++,h=l[x+2*c],h!==0&&h<=b&&M++),M<=2))continue}let w=0,S=0;for(let h=-e;h<=e;h++){let M=u+h;if(!(M<0||M>=i))for(let y=-e;y<=e;y++){if(y===0&&h===0)continue;let L=p+y;if(L<0||L>=s)continue;let D=l[(M*s+L)*4];if(D===0||D>b){let R=1/(y*y+h*h);w+=y*R,S+=h*R}}}let m=Math.sqrt(w*w+S*S);if(m>1e-4){let h=Math.min(1,m/e)/m;l[x+2]=Math.round(w*h*127+128),l[x+3]=Math.round(S*h*127+128),f++}}}return f}function Od(t,e=1,n=t.h-1){let a=t.w,r=t.h,o=t.albedo,s=t.aux,i=a*4,l=0;e<1&&(e=1),n>r-1&&(n=r-1);for(let c=e;c<n;c++)for(let f=1,u=(c*a+1)*4;f<a-1;f++,u+=4){let d=s[u];if(d===0)continue;let p=o[u],x=o[u+1],I=o[u+2],b=s[u+2],w=s[u+3],S=u-4,m=u+4,h=u-i,M=u+i,y=s[S],L=y!==0&&o[S]===p&&o[S+1]===x&&o[S+2]===I&&(y>d?y-d:d-y)<=ka;if(L&&s[S+2]===b&&s[S+3]===w)continue;y=s[m];let D=y!==0&&o[m]===p&&o[m+1]===x&&o[m+2]===I&&(y>d?y-d:d-y)<=ka;if(D&&s[m+2]===b&&s[m+3]===w)continue;y=s[h];let R=y!==0&&o[h]===p&&o[h+1]===x&&o[h+2]===I&&(y>d?y-d:d-y)<=ka;if(R&&s[h+2]===b&&s[h+3]===w)continue;y=s[M];let W=y!==0&&o[M]===p&&o[M+1]===x&&o[M+2]===I&&(y>d?y-d:d-y)<=ka;if(W&&s[M+2]===b&&s[M+3]===w||!L&&!D&&!R&&!W)continue;let X=L?s[S+2]<<8|s[S+3]:-1,K=D?s[m+2]<<8|s[m+3]:-2,B=R?s[h+2]<<8|s[h+3]:-3,H=W?s[M+2]<<8|s[M+3]:-4,et;L&&(X===K||X===B||X===H)?et=S:D&&(K===B||K===H)?et=m:R&&B===H?et=h:L&&D?et=(f^c)&1?S:m:et=L?S:D?m:R?h:M,s[u+2]=s[et+2],s[u+3]=s[et+3],l++}return l}function Nd(t){let e=t.aux,n=0;for(let a=0;a<e.length;a+=4)e[a]!==0&&n++;return n}ee();var ci=.001,Cd={FOCUS_OFFSET_Y:-18,LOOKAHEAD_X:40,LOOKAHEAD_SPEED:110,LOOKAHEAD_EASE_PX:10,LOOKAHEAD_FLIP_TIME:.3,DEADZONE_X:24,AIR_BAND_Y:56,FALL_TRACK_SPEED:220,FALL_LOOK_Y:32,K_X:24,K_Y:5,K_FALL:10,LOOK_HOLD_TIME:.6,LOOK_PAN_Y:64,LOOK_PAN_SPEED:160,ZONE_BLEND_TIME:.4,FRAME_BOTTOM:30,FRAME_TOP:28,FRAME_SIDE:28,ARRIVE_LOOK_Y:0,ARRIVE_HOLD:.5,ARRIVE_EASE:40,LOCK_BLEND_TIME:.6,LOCK_PAN_SPEED:200,SHAKE_MAX_X:6,SHAKE_MAX_Y:4,SHAKE_SPEED:25,SHAKE_RESTART:.1,TRAUMA_DECAY:2,KICK_DECAY:14},Dd=Object.freeze(["FOCUS_OFFSET_Y","LOOKAHEAD_X","LOOKAHEAD_SPEED","LOOKAHEAD_EASE_PX","DEADZONE_X","AIR_BAND_Y","FALL_TRACK_SPEED","FALL_LOOK_Y","LOOK_PAN_Y","LOOK_PAN_SPEED","FRAME_BOTTOM","FRAME_TOP","FRAME_SIDE","ARRIVE_LOOK_Y","ARRIVE_EASE","LOCK_PAN_SPEED","SHAKE_MAX_X","SHAKE_MAX_Y"]);function su(t={}){let e=In(),n=t.viewW??e.w,a=t.viewH??e.h,r={...J0(Cd,Dd,t.unit??[n,a]),...t.tuning||{}},o=t.seed??11,s=0,i=0,l=0,c=0,f=0,u=0,d=0,p=NaN,x=0,I=0,b=0,w=0,S=0,m=0,h=0,M=0,y=0,L=0,D=0,R=!1,W=0,X=0,K=n,B=a,H=[],et=null,$=1,nt=r.ZONE_BLEND_TIME,U=0,_=0,v=!1,k=0,F=0,Z=0,N=0,P=0,J=0,A=!1,q=0,z=r.LOCK_BLEND_TIME,C=0,at=0,xt=0,_t=0,qt=!1,It=!1,Mt=0,it=0,St=0,rt=0,Tt=ft=>{let gt=Z+r.FRAME_SIDE-n,bt=k-r.FRAME_SIDE;return gt>bt?(gt+bt)/2:ft<gt?gt:ft>bt?bt:ft},vt=ft=>{let gt=N+r.FRAME_BOTTOM-a,bt=F-r.FRAME_TOP;return gt>bt?(gt+bt)/2:ft<gt?gt:ft>bt?bt:ft},wt=(ft,gt,bt)=>bt<=n?gt+(bt-n)/2:Er(ft,gt,gt+bt-n),Ot=(ft,gt,bt)=>bt<=a?gt+(bt-a)/2:Er(ft,gt,gt+bt-a);function Gt(ft,gt){for(let bt=0;bt<H.length;bt++){let zt=H[bt].rect;if(ft>=zt[0]&&ft<zt[0]+zt[2]&&gt>=zt[1]&&gt<zt[1]+zt[3])return H[bt]}return null}function oe(ft,gt){let bt=Math.floor(ft),zt=ft-bt;zt=zt*zt*(3-2*zt);let Nt=(bt&1?-1:1)*(bt===0?1:.6+.4*zo(bt,gt)),V=(bt&1?1:-1)*(bt===-1?1:.6+.4*zo(bt+1,gt));return Nt+(V-Nt)*zt}let Y=0,ut=0;function Et(){let ft=s+l,gt=i+I+b+P;if(et){if(et.type==="camera-offset"&&et.offset)ft+=et.offset[0],gt+=et.offset[1];else if(et.type==="camera-vista"){let Nt=et.rect;ft=et.target?et.target[0]:Nt[0]+Nt[2]/2,gt=et.target?et.target[1]:Nt[1]+Nt[3]/2}}let bt=Tt(ft-n/2),zt=vt(gt-a/2);if(et&&et.type==="camera-lock"){let Nt=et.bounds||et.rect;et.lockX!==!1&&(bt=wt(bt,Nt[0],Nt[2])),et.lockY!==!1&&(zt=Ot(zt,Nt[1],Nt[3]))}if(Mt=bt,it=zt,q>0){let Nt=q*q*(3-2*q),V=wt(bt,C,at-C);if(bt=A?St+(V-St)*Nt:bt+(V-bt)*Nt,qt){let Lt=Ot(zt,xt,_t-xt);zt=A?rt+(Lt-rt)*Nt:zt+(Lt-zt)*Nt}}Y=wt(bt,W,K),ut=Ot(zt,X,B)}let pt={x:0,y:0,prevX:0,prevY:0,shakeX:0,shakeY:0,viewW:n,viewH:a,trauma:0,shakeEnabled:!0,tuning:r,get cx(){return pt.x+n/2},get cy(){return pt.y+a/2},get baseX(){return m},get baseY(){return h},get lookX(){return l},get lookSide(){return c},get zone(){return et},get locked(){return A},get lockWeight(){return q},get arriveLook(){return P},get window(){return[s-r.DEADZONE_X/2,i-r.AIR_BAND_Y,r.DEADZONE_X,r.AIR_BAND_Y*2]},setBounds(ft,gt,bt,zt){W=ft,X=gt,K=bt,B=zt},setZones(ft){H=(ft||[]).filter(gt=>gt&&typeof gt.type=="string"&&gt.type.startsWith("camera-")&&gt.rect),et=null},setScene(ft){pt.setBounds(0,0,ft.pxW,ft.pxH),pt.setZones(ft.zones??(ft.def&&ft.def.zones)??null),A=!1,q=0,It=!1,P=0,J=0},setRoom(ft){pt.setScene(ft)},setLock(ft,gt,bt){let zt=Math.min(ft,gt),Nt=Math.max(ft,gt),V=!!bt&&typeof bt.y0=="number"&&typeof bt.y1=="number",Lt=V&&bt?Math.min(bt.y0,bt.y1):0,ot=V&&bt?Math.max(bt.y0,bt.y1):0;A&&zt===C&&Nt===at&&V===qt&&(!V||Lt===xt&&ot===_t)||(C=zt,at=Nt,qt=V,xt=Lt,_t=ot,z=bt&&typeof bt.blend=="number"?Math.max(0,bt.blend):r.LOCK_BLEND_TIME,It=!(bt&&typeof bt.blend=="number"),St=m,rt=h,q=0,A=!0,(!v||z<=0)&&(q=1))},clearLock(ft){ft&&typeof ft.blend=="number"?(z=Math.max(0,ft.blend),It=!1):A&&(z=r.LOCK_BLEND_TIME,It=!0),A=!1,(!v||z<=0)&&(q=0)},addTrauma(ft){ft>0&&((pt.trauma<=0||ft>=r.SHAKE_RESTART)&&(M=0,y++),pt.trauma=Er(pt.trauma+ft,0,1))},kick(ft,gt){L+=ft,D+=gt},snap(ft,gt){s=ft.x+ft.w/2,i=ft.y+ft.h/2+r.FOCUS_OFFSET_Y,k=ft.x,F=ft.y,Z=ft.x+ft.w,N=ft.y+ft.h,l=0,I=0,b=0,w=0,S=0,c=0,f=0,u=0,d=0,p=s,x=0,P=0,J=0;let bt=gt||ft.camArrive;bt&&((bt.dirX>0||bt.dirX<0)&&(c=bt.dirX>0?1:-1,l=c*(r.LOOKAHEAD_X+r.DEADZONE_X/2)),(bt.dirY>0||bt.dirY<0)&&(P=(bt.dirY>0?1:-1)*r.ARRIVE_LOOK_Y,J=r.ARRIVE_HOLD),ft.camArrive===bt&&(ft.camArrive=null)),A&&(q=1),et=Gt(s,i),$=1,Et(),m=U=Y,h=_=ut,L=D=0,pt.x=pt.prevX=m,pt.y=pt.prevY=h,pt.shakeX=pt.shakeY=0,v=!0},place(ft,gt){return s=ft+n/2,i=gt+a/2,l=0,I=0,b=0,w=0,S=0,c=0,f=0,u=0,d=0,p=s,x=0,P=0,J=0,et=null,$=1,m=U=Y=wt(ft,W,K),h=_=ut=Ot(gt,X,B),L=D=0,pt.x=pt.prevX=m,pt.y=pt.prevY=h,pt.shakeX=pt.shakeY=0,v=!0,pt},placeCentre(ft,gt){return pt.place(ft-n/2,gt-a/2)},update(ft,gt){v||pt.snap(gt),pt.prevX=pt.x,pt.prevY=pt.y;let bt=gt.vx||0,zt=gt.vy||0,Nt=gt.x+gt.w/2,V=gt.y+gt.h/2+r.FOCUS_OFFSET_Y;k=gt.x,F=gt.y,Z=gt.x+gt.w,N=gt.y+gt.h;let Lt=r.DEADZONE_X/2;Nt>s+Lt?s=Nt-Lt:Nt<s-Lt&&(s=Nt+Lt);let ot=Nt-p;p=Nt,(ot!==ot||Math.abs(ot)>32||gt.camHoldLook)&&(ot=0);let j=ot>0?1:ot<0?-1:0;if(j!==0&&(j!==f&&(f=j,u=0,d=0),u+=ot*j,d+=ft,f!==c&&(u>=r.DEADZONE_X||d>=r.LOOKAHEAD_FLIP_TIME-1e-6)&&(c=f,x=0),j===c)){let ce=Rr(r.K_X,ft);x=Math.max(x,Math.min(Math.abs(bt),200));let ie=x*ft*(1-ce)/ce,_e=c*(r.LOOKAHEAD_X+Lt+ie),me=Math.abs(_e-l),We=r.LOOKAHEAD_SPEED*ft,be=me>=r.LOOKAHEAD_EASE_PX?We:Math.max(We*.12,We*me/r.LOOKAHEAD_EASE_PX);l=La(l,_e,be)}let Ht=gt.camAnchored!==void 0?gt.camAnchored:!!gt.onGround;if(R=!Ht&&zt>r.FALL_TRACK_SPEED&&V>i,Ht||R?i=V:V<i-r.AIR_BAND_Y?i=V+r.AIR_BAND_Y:V>i+r.AIR_BAND_Y&&(i=V-r.AIR_BAND_Y),I=La(I,R?r.FALL_LOOK_Y:0,120*ft),P!==0&&(Ht&&J>0&&(J-=ft),J<=0&&(P=La(P,0,r.ARRIVE_EASE*ft))),It){It=!1,Et();let ce=A?St:Mt,ie=A?rt:it,_e=Math.abs(wt(Mt,C,at-C)-ce);qt&&(_e=Math.max(_e,Math.abs(Ot(it,xt,_t-xt)-ie))),r.LOCK_PAN_SPEED>0&&_e/r.LOCK_PAN_SPEED>z&&(z=_e/r.LOCK_PAN_SPEED)}(A?q<1:q>0)&&(q=z>0?La(q,A?1:0,ft/z):A?1:0);let Qt=gt.camLook||0;Qt!==0&&Qt===S?w+=ft:(w=0,S=Qt),b=La(b,w>=r.LOOK_HOLD_TIME?Qt*r.LOOK_PAN_Y:0,r.LOOK_PAN_SPEED*ft);let Jt=Gt(Nt,V);if(Jt!==et){Et();let ce=$*$*(3-2*$);U+=(Y-U)*ce,_+=(ut-_)*ce,nt=Jt&&Jt.blend!==void 0?Jt.blend:et&&et.blend!==void 0?et.blend:r.ZONE_BLEND_TIME,et=Jt,$=nt>0?0:1}$<1&&($=Math.min(1,$+ft/nt)),Et();let $t=$*$*(3-2*$),Kt=U+(Y-U)*$t,re=_+(ut-_)*$t;$<1&&q<=0&&!(et&&et.type==="camera-lock")&&(Kt=wt(Tt(Kt),W,K),re=Ot(vt(re),X,B)),m+=(Kt-m)*Rr(r.K_X,ft),h+=(re-h)*Rr(R?r.K_FALL:r.K_Y,ft),Kt-m<ci&&m-Kt<ci&&(m=Kt),re-h<ci&&h-re<ci&&(h=re),m=wt(m,W,K),h=Ot(h,X,B),pt.shake(ft)},shake(ft){let gt=0,bt=0;if(pt.trauma>0){let Nt=M*r.SHAKE_SPEED,V=y&1?-1:1;gt=r.SHAKE_MAX_X*pt.trauma*V*oe(Nt,o+y*7),bt=r.SHAKE_MAX_Y*pt.trauma*oe(Nt-.5,o+57+y*13),pt.trauma=Math.max(0,pt.trauma-r.TRAUMA_DECAY*ft)}M+=ft;let zt=Rr(r.KICK_DECAY,ft);L-=L*zt,D-=D*zt,Math.abs(L)<.05&&(L=0),Math.abs(D)<.05&&(D=0),pt.shakeEnabled?(gt+=L,bt+=D):gt=bt=0,pt.x=m,pt.y=h,pt.shakeX=gt,pt.shakeY=bt},interp(ft,gt){return gt.x=pt.prevX+(pt.x-pt.prevX)*ft,gt.y=pt.prevY+(pt.y-pt.prevY)*ft,gt},sees(ft,gt,bt,zt,Nt=16){return ft+bt>pt.x-Nt&&ft<pt.x+n+Nt&&gt+zt>pt.y-Nt&&gt<pt.y+a+Nt}};return pt}function Pd(t){let e=new Map;return{name:t,register(n,a){e.set(n,a)},get(n){return e.get(n)},has(n){return e.has(n)},types(){return[...e.keys()]},unregister(n){return e.delete(n)},clear(){e.clear()},create(n,...a){let r=e.get(n);if(r===void 0)throw new Error(`${t} registry: unknown type "${n}" (registered: ${[...e.keys()].join(", ")||"none"})`);if(typeof r=="function")return r(...a);if(r&&typeof r.create=="function")return r.create(...a);throw new Error(`${t} registry: "${n}" has no factory`)}}}var Oy=Pd("entity");rn();Na();var N0=(t,e)=>t[e<=0?0:e>=t.length-1?t.length-1:e|0];function Ws(t,e,n){if(n<=0)return t;if(n>=1)return e;let a=t*4096+Math.round(n*4095),r=e,o=lu.get(r);o||(o=new Map,lu.set(r,o));let s=o.get(a);if(s===void 0){let i=U0(t),l=U0(e);s=Ir(qr(i[0],l[0],n),qr(i[1],l[1],n),qr(i[2],l[2],n)),o.set(a,s)}return s}var lu=new Map;var ao=.05,hi=7,ro=.64,fi=.94,cu=.03,oo=1e-9,ui=["FRONT","HERO","ACTOR","SURFACE","PROP","WALL"],Bd=[{name:"fore",z:.14,parallax:1.1},{name:"near",z:.06,parallax:1.25}],Vn=t=>Math.round(t*1e4)/1e4,io=t=>typeof t=="number"?ma(t).map(Vn):[Vn(t[0]),Vn(t[1]),Vn(t[2])],Ba=(t,e,n)=>[Vn(t[0]+(e[0]-t[0])*n),Vn(t[1]+(e[1]-t[1])*n),Vn(t[2]+(e[2]-t[2])*n)],Ga=t=>.2126*t[0]+.7152*t[1]+.0722*t[2],Gd=t=>t<=.04045?t/12.92:Math.pow((t+.055)/1.055,2.4),Ud=t=>t<=.0031308?t*12.92:1.055*Math.pow(t,1/2.4)-.055,hr=Object.freeze({floor:Object.freeze({near:.1,far:.42}),hue:.5,form:.5,keepShade:.5}),fu=Object.freeze({near:.14,far:.5}),Yd=.18,so=Object.freeze({sun:Object.freeze({shadowStrength:1,shadowLength:120,farShadowAir:.35,cast:Object.freeze({enabled:!0,dist:160}),cookie:Object.freeze({kind:"cloud",contrast:.34,scale:240,coverage:.6,softness:.5,speed:6,wind:Object.freeze([1,.2]),fps:6,far:0,aspect:1.5,farAspect:3})}),shafts:Object.freeze({enabled:!0,intensity:.6,levels:3,sky:.15,streak:Object.freeze({contrast:.3})})});function uu(t={}){let e=typeof t.planes=="number"||t.planes==null?Array.from({length:t.planes??3},()=>({})):t.planes,n=e.length;if(n<1||n>hi)throw new Error(`layerStack: 1 to ${hi} background planes (got ${n})`);let a=n<=5?.68:n===6?.66:ro,r=n<=6?.92:fi,o=[],s=new Map,i=e.map((A,q)=>{let z=Vn(typeof A.z=="number"?A.z:typeof A.depth=="number"?ro+(fi-ro)*A.depth:n===1?.8:a+(r-a)*q/(n-1)),C=String(A.name??`bg${q+1}`);if(!(z>=ro-oo&&z<=fi+oo))throw new Error(`layerStack: plane "${C}" z ${z} is outside ${ro} \u2026 ${fi}`);let at={name:C.toLowerCase(),band:C.toUpperCase(),z,parallax:A.parallax??NaN,haze:A.haze??NaN,color:A.color!=null?io(A.color):[],hex:0,slot:"bg1",detail:A.detail??NaN,floor:0};return typeof A.floor=="number"&&s.set(at,A.floor),at}).sort((A,q)=>A.z-q.z);for(let A=0;A<n;A++){let q=i[A],z=i[A-1];if(z&&q.z-z.z<ao-oo)throw new Error(`layerStack: planes "${z.name}" (z ${z.z}) and "${q.name}" (z ${q.z}) are closer than ${ao}`);if(Number.isNaN(q.parallax)&&(q.parallax=Math.min(15,Math.max(1,Math.round((.75-(q.z-.68)*(.5/.24))*16)))/16,z&&q.parallax>=z.parallax&&(q.parallax=Math.max(1/32,z.parallax-1/16))),!(q.parallax>0&&q.parallax<1))throw new Error(`layerStack: plane "${q.name}" parallax must be in (0, 1)`);q.slot=A===0?"bg1":A===1?"bg2":"bg3",Number.isNaN(q.detail)&&(q.detail=Vn(1-.6*(n>1?A/(n-1):.5)))}let l=typeof t.near=="number"||t.near==null?Bd.slice(0,Math.max(0,Math.min(2,t.near??1))):t.near,c=String(t.play??"SURFACE").toUpperCase();if(!ui.includes(c))throw new Error(`layerStack: play must be one of ${ui.join(", ")}`);let f={};for(let A of ui)f[A]=Fr[A];let u=(A,q,z)=>{let C=A.toUpperCase();if(C in f||C==="SKY")throw new Error(`layerStack: layer name "${A}" is taken`);return f[C]={z:q,parallax:z},C},d=[];for(let A of l){if(!(A.z>0&&A.z<Fr.FRONT.z-ao+oo&&A.parallax>1))throw new Error(`layerStack: near plane "${A.name}" needs z < 0.25 and parallax > 1`);d.push(u(A.name,A.z,A.parallax))}for(let A of i)d.push(u(A.name,A.z,A.parallax));d.push(c),f.SKY={z:1,parallax:typeof t.sky=="object"&&t.sky.parallax||Fr.SKY.parallax},t.sky&&d.push("SKY");let p=zr(f),x=iu(p,d,{play:c});for(let A=1;A<x.length;A++)if(x[A-1].z-x[A].z<ao-oo)throw new Error(`layerStack: layers "${x[A-1].name}" and "${x[A].name}" are closer than ${ao} in z`);let I=x.length-1;1+I>ze&&o.push(`layerStack: ${I} parallax layers, the renderer scrolls ${ze-1} on their own (MAX_CLS ${ze}): the farthest will move with the play plane`);let b=typeof t.haze=="string"?{preset:t.haze}:t.haze||{};if(b.preset!=null&&b.preset!=="day")throw new Error(`layerStack: haze preset "${b.preset}" (known: 'day')`);let w=b.preset==="day";for(let A of["color","near"]){let q=b[A];typeof q=="number"&&!Number.isInteger(q)&&o.push(`layerStack: haze.${A} is a COLOUR (0xRRGGBB or linear [r, g, b]); ${q} reads as black. Shares are haze.from / haze.to`)}let S=io(b.color??[.52,.52,.52]),m=b.near!=null?io(b.near):Ba([0,0,0],S,.4),h=i[0].z,M=i[n-1].z,y=(A,q)=>{let z=.46;if(n>1&&A<q){let C=Math.sqrt(Math.log(1-A)/Math.log(1-q));z=Math.min(h-.02,Math.max(0,(h-C*M)/(1-C)))}return Vn(z)},L=(A,q)=>Math.min(1,Math.max(0,(A-q)/(1-q))),D=(A,q)=>Math.min(.97,Math.max(.005,Gd(Math.min(1,Math.max(0,A)))/Math.max(q,1e-4))),R=b.floor??(w?hr.floor:null),W=R==null?null:typeof R=="number"?{near:R,far:R}:{near:R.near??hr.floor.near,far:R.far??hr.floor.far},X=Math.min(.97,Math.max(.01,b.to??.7)),K=Math.min(X,Math.max(.005,b.from??X*.34));if(W){let A=Ga(S),q=A;for(let z=0;z<4;z++){b.to==null&&(X=Math.max(.01,D(W.far,q))),b.from==null&&(K=Math.min(X,D(n>1?W.near:W.far,A)));let C=y(K,X);A=Ga(Ba(m,S,L(h,C))),q=Ga(Ba(m,S,L(M,C)))}}let B=y(K,X),H=A=>L(A,B),et=Vn(-Math.log(1-X)/(2*H(M)*H(M))),$=(A,q)=>Vn(-Math.log(1-A)/(2*H(q)*H(q))),nt={};for(let A=0;A<n;A++){let q=i[A],z=H(q.z),C=A<2||n===3,at=s.get(q)??NaN;(!Number.isNaN(q.haze)||q.color.length>0||!Number.isNaN(at))&&!C&&(o.push(`layerStack: plane "${q.name}" shares the bg3 haze slot with the planes behind bg2: its own haze / color is ignored`),q.haze=NaN,q.color=[],at=NaN),q.color.length||(q.color=Ba(m,S,z)),q.haze=Vn(Number.isNaN(q.haze)?Number.isNaN(at)?1-Math.exp(-2*et*z*z):D(at,Ga(q.color)):Math.min(.97,Math.max(0,q.haze))),q.hex=Qi(q.color),q.floor=Vn(Ud(q.haze*Ga(q.color))),C&&(nt[q.slot]={density:$(q.haze,q.z),color:q.color})}let U={},_=typeof b.keepShade=="number"?Math.min(1,Math.max(0,b.keepShade)):w?hr.keepShade:null;if(t.fog!==!1&&(U.fog={...w?{hue:hr.hue,form:hr.form}:{},..._!=null?{keepShade:_}:{},...t.fog||{},density:et,start:B,near:m,far:S,layers:nt}),t.ambient){let A=io(t.ambient.from),q=io(t.ambient.to),z=C=>n>1?C/(n-1):1;U.ambient={bg1:Ba(A,q,z(0))},n>1&&(U.ambient.bg2=Ba(A,q,z(1))),n>2&&(U.ambient.bg3=Ba(A,q,(z(2)+1)/2))}let v=A=>{let q=String(A).toUpperCase(),z=p.Z[q];if(typeof z!="number")throw new Error(`layerStack: no layer "${A}"`);return ui.includes(q)?[p.playMin,p.behind]:[z-cu,Math.min(1,z+cu)]},k=(A,q)=>{let z=v(A),C=v(q),at=z[1]<=C[1]?z:C,xt=at===z?C:z,_t=(at[1]+xt[0])/2,qt=xt[0]-at[1]>=.01;return{zNear:Vn(qt?at[1]:_t-.005),zFar:Vn(qt?xt[0]:_t+.005)}},F=t.light??(w?"day":!1);if(typeof F=="string"&&F!=="day")throw new Error(`layerStack: light preset "${F}" (known: 'day')`);if(F){let A=typeof F=="object"?F:{},q={};if(A.shadows!==!1){let z={...so.sun,...A.shadows||{}};for(let C in z)C!=="cookie"&&C!=="cast"&&(q[C]=z[C]);q.cast={...so.sun.cast,...A.shadows&&A.shadows.cast||{}}}if(A.cookie!==!1&&(q.cookie={...so.sun.cookie,...A.cookie||{}},q.cookie.wind=[q.cookie.wind[0],q.cookie.wind[1]],q.cookie.far>0&&q.cookie.kind!=="cloud"&&(o.push(`layerStack: light.cookie.far ${q.cookie.far} with a dapple cookie would boil over the planes behind the play plane (not rigid): held at 0. kind: 'cloud' lies in each plane's own px and may`),q.cookie.far=0)),Object.keys(q).length&&(U.sun=q),A.shafts!==!1){let z={...so.shafts,...A.shafts||{}};z.streak={...so.shafts.streak,...A.shafts&&A.shafts.streak||{}};let C=n>1?k(i[0].name,i[Math.min(2,n-1)].name):k(c,i[0].name);z.zNear==null&&(z.zNear=C.zNear),z.zFar==null&&(z.zFar=C.zFar),U.shafts=z}}let Z=b.limit,N=Z===!1?null:typeof Z=="number"?{near:Z,far:Z}:{near:(Z&&Z.near)??fu.near,far:(Z&&Z.far)??fu.far},P=!1,J=A=>{if(P||!N||t.fog===!1)return"";P=!0;let q=[];for(let C=0;C<n;C++){let at=i[C],xt=n>1?N.near+(N.far-N.near)*C/(n-1):N.far;at.floor>xt+.005&&q.push(`${at.name} ${at.floor.toFixed(2)} (limit ${xt.toFixed(2)}, haze ${Math.round(at.haze*100)} %)`)}if(!q.length)return"";let z=`layerStack: ${A}: the haze lifts black to ${q.join(", ")} (sRGB 0..1). Nothing on those planes shows darker, so the picture loses its dark end and reads washed out. Fit the shares to a floor (haze: { preset: 'day', color } or haze.floor: { near, far }), lower haze.from / haze.to, give a plane its own floor, or darken haze.near; haze.limit / haze.daylight: false silence this`;return o.push(z),z};if((b.daylight===!0||w&&b.daylight!==!1)&&J("daylight haze"),!t.quiet)for(let A of o)console.warn(A);return{layers:x,depth:p,env:U,planes:i,warnings:o,tone(A,q,z=.5){let C=i.find(at=>at.name===String(A).toLowerCase());return C?Ws(q,C.hex,Math.min(1,C.haze*z)):(v(A),q)},between:k,apply(A){let q=A;U.fog&&(q.fog={...q.fog||{},...U.fog}),U.ambient&&(q.ambient={...q.ambient||{},...U.ambient});let z=[],C=_t=>typeof _t=="object"&&_t!==null?JSON.stringify(_t):String(_t),at=(_t,qt,It,Mt=[])=>{let it=qt&&typeof qt=="object"?qt:{},St={..._t,...it};for(let rt in _t){if(Mt.includes(rt)){St[rt]=_t[rt]&&typeof _t[rt]=="object"?at(_t[rt],it[rt],`${It}.${rt}`):it[rt]??_t[rt];continue}it[rt]!==void 0&&C(it[rt])!==C(_t[rt])&&z.push(`${It}.${rt} ${C(it[rt])} (stack: ${C(_t[rt])})`)}return St};if(U.sun&&(q.sun=at(U.sun,q.sun,"sun",["cookie","cast"])),U.shafts&&(q.shafts=at(U.shafts,q.shafts,"shafts",["streak"])),z.length){let _t=`layerStack.apply: the env's own values are kept where it sets them: ${z.join(", ")}. The stack's light preset does not replace an explicit field; drop it from the env to take the stack's, or pass it to layerStack({ light }) to say it once`;o.includes(_t)||(o.push(_t),t.quiet||console.warn(_t))}let xt=q.sky;if(b.daylight!==!1&&xt&&xt.top&&xt.bottom&&xt.top.length>=3&&xt.bottom.length>=3){let _t=.5*(Ga(xt.top)+Ga(xt.bottom))*(typeof xt.gain=="number"?xt.gain:1);if(_t>=Yd){let qt=J(`a daylight env (sky luma ${_t.toFixed(2)})`);qt&&!t.quiet&&console.warn(qt)}}return A}}}rn();var $y=Object.freeze([1,.75,.5]);var Jy=new Float32Array(2);ee();wa();lr();F0();var jd=256,iM=Object.freeze(["flat","plane","round","relief"]),sM=Object.freeze(["sphere","dome","cylinder","cylinderX","cone"]),lM=Object.freeze(["courses","boards","panels","tiles","scales","weave","clumps","streaks","cells","grain","marks","none"]),cM=Object.freeze(["move","turn","warp","flow","cycle","flicker"]),fM=Object.freeze(["wind","wave","ripple","noise","pulse","disturb"]),uM=Object.freeze(["mass","opening","accent","light"]),hM=Object.freeze(["wobble","chip","scallop","step"]),hu=7,Wd=1.5,du=.025,mu=.04,pu=12,xu=.7;var s0=t=>typeof t=="number"&&Number.isFinite(t),lo=t=>Array.isArray(t)&&t.length===2&&s0(t[0])&&s0(t[1]),Aa=t=>Number.isInteger(t)&&t>=0&&t<=16777215,pr=t=>s0(t)&&t>=0&&t<=1;function C0(t){if(!t||typeof t!="object")return null;if(Array.isArray(t.box)&&t.box.length===4&&t.box.every(s0))return t.box.slice();if(Array.isArray(t.outline)&&t.outline.length>=3&&t.outline.every(lo)){let e=1/0,n=1/0,a=-1/0,r=-1/0;for(let o of t.outline)o[0]<e&&(e=o[0]),o[1]<n&&(n=o[1]),o[0]>a&&(a=o[0]),o[1]>r&&(r=o[1]);return[e,n,a-e,r-n]}return null}function yu(t){let e=(t.planes||[]).filter(i=>i&&typeof i.name=="string"&&s0(i.depth)),n=e.find(i=>i.name==="sky")||null,a=e.filter(i=>i!==n),r=a.find(i=>i.depth===0)||null,o=a.filter(i=>i.depth>0).sort((i,l)=>i.depth-l.depth).slice(0,hi),s=a.filter(i=>i.depth<0).sort((i,l)=>l.depth-i.depth).slice(0,2);return{sky:n,play:r,back:o,front:s}}function Kd(t){let{sky:e,back:n,front:a}=yu(t),r=n.length?n:[{name:"bg1",depth:.5}],o=r.length,s=r.map((f,u)=>{let d={name:f.name,depth:o===1?.55:.12+.88*u/(o-1)};return s0(f.parallax)&&f.parallax>0&&f.parallax<1&&(d.parallax=f.parallax),d}),i=a.map((f,u)=>({name:f.name,z:u===0?.14:.06,parallax:s0(f.parallax)&&f.parallax>1?f.parallax:u===0?1.1:1.25})),l=t.light&&t.light.haze||{},c={};return Aa(l.color)&&(c.color=l.color),pr(l.to)&&(c.to=Math.min(.97,Math.max(.01,l.to))),pr(l.from)&&(c.from=Math.min(c.to??.7,Math.max(.005,l.from))),{planes:s,near:i,sky:!!e,haze:c,quiet:!0,...t.tones==="seen"?{fog:!1}:{}}}var di=t=>{let e=t/255;return e<=.04045?e/12.92:Math.pow((e+.055)/1.055,2.4)},dr=t=>[di(t>>16&255),di(t>>8&255),di(t&255)];function mr(t,e){let n=t.material||{},a=Array.isArray(n.ramp)?n.ramp:e[n.ramp];return a&&a.length?a[Math.max(0,Math.min(a.length-1,Number.isInteger(n.body)?n.body:a.length>>1))]:Aa(t.tone)?t.tone:8421504}function Xd(t,e,n,a){if(a[0]=0,a[1]=0,!!t){if(t.kind==="plane")a[1]=-Math.sin((t.pitch||0)*Math.PI/180)*.9,a[0]=-Math.sin((t.yaw||0)*Math.PI/180)*.9;else if(t.kind==="round"){let r=t.of||"sphere",o=t.bands>1?t.bands:5,s=i=>(Math.min(o-1,Math.floor(i*o))+.5)/o*2-1;r!=="cylinderX"&&(a[0]=s(e)*.9),r==="sphere"||r==="cylinderX"?a[1]=s(n)*.9:r==="dome"&&(a[1]=-(1-Math.min(1,Math.floor(n*o)/o))*.9)}}}function Mu(t,e={}){if(!t||!lo(t.size))throw new Error("blockoutScene: the plan has no size (run validatePlan)");let n=e.view??[t.size[0],t.size[1]],a=Me(n),r=lo(t.scene)?t.scene:t.size,o=Math.max(n[0],Math.round(r[0]/t.size[0]*n[0])),s=Math.max(n[1],Math.round(r[1]/t.size[1]*n[1])),i=Math.min(n[0],n[1]),l=e.seed??t.seed??1,{sky:c,play:f,back:u,front:d}=yu(t);if(!f)throw new Error("blockoutScene: the plan has no play plane (a plane with depth 0)");let p=uu(Kd(t)),x={[f.name]:p.layers.find(Y=>Y.finish)?.name??"surface"};for(let Y of u)x[Y.name]=Y.name.toLowerCase();u.length||(x.bg1="bg1");for(let Y of d)x[Y.name]=Y.name.toLowerCase();c&&(x.sky="sky");let I=t.palette&&t.palette.ramps||{},b=[...p.warnings],w=(t.shapes||[]).filter(Y=>Y&&x[Y.plane]&&Y.shape),S=e.figures===!1?w.filter(Y=>Y.figure!==!0):w,m=new Map;if(c&&t.tones!=="seen")for(let Y of S)Hd(Y)&&m.set(Y.id,$d(Y,I));let h=t.light&&t.light.key&&s0(t.light.key.azimuth)?t.light.key.azimuth*Math.PI/180:null,M=h===null?void 0:[Math.cos(h),-Math.sin(h)],y=[0,0],L={};for(let Y of u)L[Y.name]=p.planes.find(ut=>ut.name===Y.name.toLowerCase())?.detail??1;let D=(Y,ut,Et,pt)=>{let ft=pt.shape,gt=C0(ft);if(!gt)return;let bt=ce=>ce*ut.w,zt=ce=>ce*ut.h,Nt=Math.round(bt(gt[0])),V=Math.round(zt(gt[1])),Lt=Math.round(bt(gt[0]+gt[2])),ot=Math.round(zt(gt[1]+gt[3])),j=mr(pt,I),Ht=pt.material||{},Qt=pt.form||null,Jt=Math.max(1,Lt-Nt),$t=Math.max(1,ot-V);ut.brush({emis:Ht.emis?Math.round(Ht.emis):0,nx:0,ny:0,mat:Ht.light||0});let re=Qt&&(Qt.kind==="plane"||Qt.kind==="round")?Zd(ut,Nt,V,Jt,$t):null;if(Array.isArray(ft.outline)?ut.poly(ft.outline.map(ce=>[bt(ce[0]),zt(ce[1])]),j):ft.kind==="ellipse"?ut.ellipse((Nt+Lt)/2,(V+ot)/2,Jt/2,$t/2,j):ut.rect(Nt,V,Jt,$t,j),re)for(let ce=Math.max(0,V);ce<Math.min(ut.h,ot);ce++)for(let ie=Math.max(0,Nt);ie<Math.min(ut.w,Lt);ie++){let _e=(ce*ut.w+ie)*4,me=((ce-V)*Jt+(ie-Nt))*4;ut.aux[_e]===0||(ut.albedo[_e]<<16|ut.albedo[_e+1]<<8|ut.albedo[_e+2])!==j||re[me+3]!==0&&(re[me]<<16|re[me+1]<<8|re[me+2])===j||(Xd(Qt,(ie-Nt+.5)/Jt,(ce-V+.5)/$t,y),ut.setNormal(ie,ce,y[0],y[1]))}},R=[],W=[...c?[c]:[],...u.slice().reverse(),f,...d];for(let Y of W){let ut=x[Y.name],Et=S.filter(pt=>pt.plane===Y.name);Et.length&&(Et.sort((pt,ft)=>{let gt=C0(pt.shape),bt=C0(ft.shape);return(bt?bt[2]*bt[3]:0)-(gt?gt[2]*gt[3]:0)}),R.push({name:`plan:${Y.name}`,paint:pt=>{let ft=pt.layers[ut];if(!ft){pt.warn(`blockout: no layer "${ut}" for plane "${Y.name}"`);return}let gt=pt.defs[ut],bt=Y===f||d.includes(Y),zt=[0,0,ft.w,ft.h];for(let Nt of Et){let V=Nt.material||{},ot=(Nt.role==="light"||Nt.role==="opening"||V.emis>0||Nt.figure===!0)&&V.cast!=="none"?{...V,cast:"none"}:V;ft.brush({z:gt.z,occ:bt?ot.cast==="slab"?255:ot.cast==="form"?L0:0:0,emis:0,nx:0,ny:0});let j=m.get(Nt.id);if(j){Jd(ft,C0(Nt.shape),j,i,l);continue}if(e.paint)try{let Ht=e.paint,Qt={short:i,seed:l+R.length*131+Et.indexOf(Nt)},Jt=Ht.shapeOf(Nt.shape,zt,Qt),$t=Ht.formOf(Nt.form||{kind:"flat"},zt,{...Qt,shape:Jt,light:M}),Kt=Ht.materialOf(ot.ramp!=null?ot:{...ot,ramp:[mr(Nt,I)]},I,{...Qt,detail:L[Y.name]});Ht.paintSurface(ft,Jt,$t,Kt,{z:gt.z,ztest:!1});continue}catch(Ht){pt.warn(`blockout: shape "${Nt.id}" fell back to a flat fill (${Ht.message})`)}D(pt,ft,ut,Nt)}ft.brush({z:gt.z,occ:0,emis:0,nx:0,ny:0,mat:0})}}))}let X=t.light||{},K=X.key||null,B={};if(K&&s0(K.azimuth)){let Y=Et=>Math.round(Et*1e4)/1e4,ut=vs({azimuth:K.azimuth,elevation:s0(K.elevation)?K.elevation:45,behind:!!K.behind,color:dr(Aa(K.color)?K.color:16777215).map(Y),intensity:s0(K.intensity)?K.intensity:1,unit:a});B.sun=ut.sun,ut.rim&&(B.rim=ut.rim)}if(X.fill&&pr(X.fill.near)&&pr(X.fill.far)){let Y=Aa(X.haze&&X.haze.color)?dr(X.haze.color):[1,1,1],ut=Math.max(Y[0],Y[1],Y[2],.001),Et=pt=>Y.map(ft=>Math.round(di(pt*255)*(.5+.5*(ft/ut))*1e4)/1e4);B.ambient={near:Et(X.fill.near),far:Et(X.fill.far)}}let H=c?S.filter(Y=>Y.plane==="sky"):[];if(H.length){let Y=H.slice().sort((pt,ft)=>(C0(pt.shape)||[0,0])[1]-(C0(ft.shape)||[0,0])[1]),ut=m.get(Y[0].id),Et=m.get(Y[Y.length-1].id);B.sky={top:dr(ut?ut[0]:mr(Y[0],I)),bottom:dr(Et?Et[Et.length-1]:mr(Y[Y.length-1],I))}}let et={};for(let Y of p.layers){let ut=Array.isArray(Y.parallax)?Y.parallax:[Y.parallax,Y.parallax];et[Y.name]=[Math.round(n[0]+(o-n[0])*ut[0]),Math.round(n[1]+(s-n[1])*ut[1])]}let $=Y=>(et[Y]||[o,s])[0],nt=Y=>(et[Y]||[o,s])[1],U=(Y,ut,Et,pt)=>{let ft=0,gt=1/0,bt=$(x[Y.plane]),zt=nt(x[Y.plane]);for(let Nt of S){let V=Nt.material&&Nt.material.emis,Lt=Nt.plane===Y.plane&&V>0?C0(Nt.shape):null;if(!Lt)continue;let ot=Math.max(Lt[0]*bt-ut,0,ut-(Lt[0]+Lt[2])*bt),j=Math.max(Lt[1]*zt-Et,0,Et-(Lt[1]+Lt[3])*zt),Ht=Math.hypot(ot,j);Ht<=pt&&Ht<gt&&(gt=Ht,ft=Math.round(V))}return ft},_=(X.lamps||[]).filter(Y=>x[Y.plane]&&s0(Y.x)&&s0(Y.y)).map(Y=>{let ut=Math.round(Y.x*$(x[Y.plane])),Et=Math.round(Y.y*nt(x[Y.plane])),pt=Math.max(2,Math.round((Y.radius||.15)*i)),ft=U(Y,ut,Et,pt);return{x:ut,y:Et,layer:x[Y.plane],color:Aa(Y.color)?Y.color:16777215,radius:pt,...ft?{emis:ft}:{}}}),v=(X.mirrors||[]).filter(Y=>x[Y.plane]&&s0(Y.line)).map(Y=>({axis:Y.axis==="x"?"x":"y",line:Math.round(Y.line*(Y.axis==="x"?$(x[Y.plane]):nt(x[Y.plane]))),layer:x[Y.plane]})),k=(Y,ut="")=>{let Et=ut?$(ut):o,pt=ut?nt(ut):s;return[Math.round(Y[0]*Et),Math.round(Y[1]*pt),Math.max(1,Math.round(Y[2]*Et)),Math.max(1,Math.round(Y[3]*pt))]},F=new Map(S.map(Y=>[Y.id,Y])),Z=(t.motion||[]).filter(Y=>F.has(Y.shape)).map(Y=>{let ut=F.get(Y.shape);return{shape:Y.shape,layer:x[ut.plane],op:Y.op,field:Y.field??null,amp:Math.max(1,Math.round((Y.amp??.006)*i)),period:Y.period??null,box:k(C0(ut.shape)||[0,0,1,1],x[ut.plane])}}),N=(t.regions||[]).filter(Y=>Y&&Array.isArray(Y.box)).map(Y=>({name:Y.name,shape:Y.shape??null,box:k(Y.box)})),P=w.filter(Y=>Y.figure===!0&&C0(Y.shape)).map(Y=>({id:Y.id,layer:x[Y.plane],box:k(C0(Y.shape),x[Y.plane])})),J=new Set;for(let Y of t.palette&&t.palette.colors||[])Aa(Y)&&J.add(Y);for(let Y of Object.values(I))if(Array.isArray(Y))for(let ut of Y)Aa(ut)&&J.add(ut);for(let Y of m.values())for(let ut of Y)J.add(ut);let A=jd-Math.max(0,e.spare??40),q=B.ambient||{near:[.1,.1,.1],far:[.1,.1,.1]},z=B.sun?B.sun.color.map(Y=>Y*(B.sun.intensity??1)*1.75):null,C=new Map(p.planes.map(Y=>[Y.name,Y])),at=new Map,xt=[],_t=[],qt=[],It=new Set,Mt=[0,0,0],it=(Y,ut,Et,pt,ft,gt)=>{let bt=`${ut}|${Et}|${pt}|${ft?ft.haze:0}|${gt}`;if(It.has(bt))return;It.add(bt);let zt=z?pu:1,Nt=pt?pu:1;for(let V of ut){let Lt=dr(V);for(let ot=0;ot<zt;ot++)for(let j=0;j<Nt;j++){let Ht=zt>1?(ot/(zt-1))**3:0,Qt=Nt>1?(j/(Nt-1))**3:0,Jt=0;for(let re=0;re<3;re++)Mt[re]=Lt[re]*(Et[re]+(z?z[re]*Ht:0)+(pt?pt[re]*Qt:0)),Mt[re]>Jt&&(Jt=Mt[re]);if(Jt>xu)for(let re=0;re<3;re++)Mt[re]*=xu/Jt;if(ft)for(let re=0;re<3;re++)Mt[re]+=(ft.color[re]-Mt[re])*ft.haze;let $t=hs(Mt),Kt=at.get($t);Kt===void 0?(at.set($t,xt.length),xt.push($t),_t.push(gt),qt.push(Y)):_t[Kt]<gt&&(_t[Kt]=gt,qt[Kt]=Y)}}};for(let Y of S){let ut=Y.material||{},Et=Y.plane,pt=x[Et],ft=C0(Y.shape);if(Et==="sky"||!ft||ut.light&&ut.light.unlit||ut.emis>0||d.some(Kt=>Kt.name===Et))continue;let gt=Array.isArray(ut.ramp)?ut.ramp:I[ut.ramp],bt=gt?Math.max(0,Math.min(gt.length-1,Number.isInteger(ut.body)?ut.body:gt.length>>1)):0,zt=gt&&gt.length?gt.slice(Math.max(0,bt-2),bt+3).filter(Aa):[mr(Y,I)];if(!zt.length)continue;let Nt=Et===f.name?null:C.get(pt),V=Nt&&t.tones!=="seen"&&Nt.haze>0?Nt:null,Lt=(Et===f.name?1:.7)*(ft[2]*ft[3]<.01?.8:1),ot=Et===f.name?q.near:q.far,[j,Ht,Qt,Jt]=k(ft,pt),$t=!1;for(let Kt of _){if(Kt.layer!==pt)continue;let re=Math.max(j-Kt.x,0,Kt.x-(j+Qt)),ce=Math.max(Ht-Kt.y,0,Kt.y-(Ht+Jt));re*re+ce*ce>=Kt.radius*Kt.radius||($t=!0,it(Y.id,zt,ot,dr(Kt.color).map(ie=>ie*Wd),V,Lt))}$t||it(Y.id,zt,ot,null,V,Lt)}let St=xt.length,rt=new Float64Array(St),Tt=new Float64Array(St),vt=new Float64Array(St),wt=new Float64Array(St).fill(1/0);for(let Y=0;Y<St;Y++){let ut=U0(xt[Y]);rt[Y]=ut[0],Tt[Y]=ut[1],vt[Y]=ut[2]}let Ot=Y=>{let ut=U0(Y);for(let Et=0;Et<St;Et++){let pt=(rt[Et]-ut[0])**2+(Tt[Et]-ut[1])**2+(vt[Et]-ut[2])**2;pt<wt[Et]&&(wt[Et]=pt)}};for(let Y of J)Ot(Y);for(;;){let Y=-1,ut=du*du;for(let Et=0;Et<St;Et++){let pt=wt[Et]*_t[Et]*_t[Et];pt>ut&&(ut=pt,Y=Et)}if(Y<0)break;if(J.size>=A){let Et=0,pt=-1;for(let ft=0;ft<St;ft++)wt[ft]>Et&&(Et=wt[ft],pt=ft);Math.sqrt(Et)>mu&&b.push(`blockout: the palette is full (${J.size} of ${A} colours): a lit tone of shape "${qt[pt]}" is left ${Math.sqrt(Et).toFixed(3)} (Oklab) from its nearest entry, far enough to snap to another hue (${mu} at most); merge ramps in the plan or lower \`spare\``);break}J.add(xt[Y]),Ot(xt[Y])}let{start:Gt,first:oe}=Vd(t,n);return{stack:p,stages:R,size:[o,s],view:n,seed:l,env:B,key:K,layerOf:x,layerBox:et,lamps:_,mirrors:v,motion:Z,regions:N,figures:P,colors:[...J],start:Gt,first:oe,warnings:b}}function Vd(t,e){let n=e??t.size,a=lo(t.scene)?t.scene:t.size,r=Math.max(n[0],Math.round(a[0]/t.size[0]*n[0])),o=Math.max(n[1],Math.round(a[1]/t.size[1]*n[1])),s=lo(t.start)&&pr(t.start[0])&&pr(t.start[1]),i=s?t.start:[0,1],l=Math.max(0,Math.min(r-n[0],Math.round(i[0]*r-n[0]/2))),c=Math.max(0,Math.min(o-n[1],Math.round(i[1]*o-n[1]/2)));return{size:[r,o],start:s?[Math.round(i[0]*r),Math.round(i[1]*o)]:[l+(n[0]>>1),c+(n[1]>>1)],first:[l,c,n[0],n[1]]}}function Hd(t){let e=t.shape,n=t.material||{};return t.plane==="sky"&&e&&Array.isArray(e.box)&&e.kind!=="ellipse"&&!e.edge&&!(n.emis>0)&&(!t.form||t.form.kind==="flat")&&(!n.pattern||n.pattern.kind==="none")}function $d(t,e){let n=t.material||{},a=Array.isArray(n.ramp)?n.ramp:e[n.ramp],r=mr(t,e);if(!a||a.length<2)return[r];let o=a.length,s=Math.max(0,Math.min(o-1,Number.isInteger(n.body)?n.body:o>>1)),i=U0(r),l=U0(a[Math.max(0,s-1)]),c=U0(a[Math.min(o-1,s+1)]),f=[];for(let u=0;u<hu;u++){let d=u/(hu-1)*2-1,p=d<0?l:c,x=Math.abs(d)*.6,I=Ir(i[0]+(p[0]-i[0])*x,i[1]+(p[1]-i[1])*x,i[2]+(p[2]-i[2])*x);f[f.length-1]!==I&&f.push(I)}return f}function Jd(t,e,n,a,r){let o=Math.max(0,Math.round(e[0]*t.w)),s=Math.min(t.w,Math.round((e[0]+e[2])*t.w)),i=Math.max(0,Math.round(e[1]*t.h)),l=Math.min(t.h,Math.round((e[1]+e[3])*t.h)),c=n.length;if(c<2||l-i<c*3){t.rect(o,i,s-o,l-i,n[c>>1]);return}let f=(l-i)/c,u=Math.min(f*.3,a*.02),d=2*Math.PI/(a*1.3),p=r%97*.37;for(let x=o;x<s;x++){let I=i;for(let b=0;b<c;b++){let w=Math.sin(x*d+b*1.7+p)+.5*Math.sin(x*d*2.3+b*2.9+p),S=b===c-1?l:Math.max(I,Math.min(l,Math.round(i+f*(b+1)+u*w)+(x+b&1)));S>I&&t.rect(x,I,1,S-I,n[b]),I=S}}}function Zd(t,e,n,a,r){let o=new Uint8Array(a*r*4);for(let s=0;s<r;s++)for(let i=0;i<a;i++){let l=e+i,c=n+s;if(l<0||c<0||l>=t.w||c>=t.h)continue;let f=(c*t.w+l)*4,u=(s*a+i)*4;o[u]=t.albedo[f],o[u+1]=t.albedo[f+1],o[u+2]=t.albedo[f+2],o[u+3]=t.aux[f]}return o}ee();ee();function wu(t,e,n,a){return n=Math.max(0,Math.round(n)),a=Math.max(0,Math.round(a)),{x:Math.round(t),y:Math.round(e),w:n,h:a,m:new Uint8Array(n*a),f:null}}function Ua(t,e,n,a){let r=wu(t,e,n,a);return r.m.fill(1),r}function xr(t,e,n,a,r){let o=wu(t,e,n,a);for(let s=0;s<o.h;s++)for(let i=0;i<o.w;i++){let l=r(o.x+i,o.y+s);o.m[s*o.w+i]=l>0?l>=255?255:l<1?1:l|0:0}return o}function gu(t,e,n){let a=e-t.x,r=n-t.y;return a>=0&&r>=0&&a<t.w&&r<t.h?t.m[r*t.w+a]:0}ee();F0();ee();ee();F0();ee();var l0={dz:0,nx:0,ny:0,emis:-1};var RM=Object.freeze({courses:Object.freeze([18,8]),boards:Object.freeze([34,5]),panels:Object.freeze([24,16]),tiles:Object.freeze([12,12]),scales:Object.freeze([10,8]),weave:Object.freeze([6,6]),clumps:Object.freeze([11,8]),streaks:Object.freeze([70,5]),cells:Object.freeze([17,28]),grain:Object.freeze([38,10])});function bu(t,e){let n=e.wear;if(!n)return 0;let a=Me(e.unit),r=typeof n=="number"?Qd:n,o=typeof n=="number"?n:n.amount??.5;if(o<=0||(e.detail??1)<.67)return 0;let s=Math.max(3,r.run??a.px(5,3)),i=Math.max(s*2,r.cluster??a.px(26)),l=(e.seed??0)+587;if(i/Math.max(t.du,t.dv)<s)return 0;let c=Tn(t.u/i,t.v/i,l);if(c<.56)return 0;let f=t.x,u=t.y;t.uy!==0&&(f=Math.floor(t.x*t.ux+t.y*t.uy),u=Math.floor(t.y*t.ux-t.x*t.uy));let d=u>>1,p=Te(d>>1,3,l+1)*s,x=Math.floor(f+p),I=Math.floor(x/s),b=x-I*s;if(((d^I)&1)!==(Te(I,d>>1,l+6)<.5?0:1)||Te(I,d,l+2)>=o*Math.min(1,(c-.56)*5)*Math.min(1,t.k))return 0;let w=2+Math.floor(Te(I,u,l+3)*(s-2)),S=Math.floor(Te(I,u,l+4)*(s-w));return b<S||b>=S+w||(u&1)===1&&Te(I,d,l+5)<.45?0:r.step??-1}var Qd=Object.freeze({});rn();var mi=6,Ya={mat:0,ao:0};function y0(t,e,n,a,r={}){let o=a,s=o.ramp,i=o.body??s.length>>1,l=o.pattern??null,c=o.emis??0,f=r.clip??null,u=r.part??0,d=!!o.wear,p=t.zb,x=t.occ,I=t.emis,b=t.nx,w=t.ny,S=t.ztest,m=t.matId,h=t.ao,M=r.z!==void 0&&r.z>=ta,y=r.z!==void 0?M?255:ln(r.z):t.zb,L=!!(o.light&&o.light.unlit),D=L&&r.shade?r.shade:null,R=0,W=0,X=0;if(D){let _=D.light??em,v=Math.hypot(_[0],_[1])||1;R=_[0]/v,W=_[1]/v,X=D.steps??1}Ya.mat=o.light??0,Ya.ao=0,t.brush(Ya),t.occ=(o.occ??0)&255,r.ztest!==void 0&&(t.ztest=r.ztest);let K=ku,B=e.w,H=e.m,et=t.rejected,$=r.origin?Math.round(r.origin[0]):0,nt=r.origin?Math.round(r.origin[1]):0;sa.x=$,sa.y=nt;let U=0;for(let _=0;_<e.h;_++){let v=e.y+_;if(!(v<0||v>=t.h))for(let k=0;k<B;k++){let F=H[_*B+k];if(!F||u&&F!==u)continue;let Z=e.x+k;if(Z<0||Z>=t.w||f&&!gu(f,Z,v)||!n.at(Z,v,K))continue;K.x=Z-$,K.y=v-nt,l0.dz=0,l0.nx=0,l0.ny=0,l0.emis=-1;let N=i+(l?l(K,o):0);d&&(N+=bu(K,o));let P=K.nx,J=K.ny;if(l0.nx!==0||l0.ny!==0){P+=l0.nx*K.ux+l0.ny*K.vx,J+=l0.nx*K.uy+l0.ny*K.vy;let z=Math.hypot(P,J);z>1&&(P/=z,J/=z)}D&&(N+=Math.round((P*R+J*W)*X*1.4));let A=K.dz+l0.dz;A=A<-mi?-mi:A>mi?mi:A;let q=M?255:y+A;t.zb=q<1?1:q>254&&!M?254:q,t.emis=(l0.emis>=0?l0.emis:c)&255,t.nx=Math.round(P*127+128),t.ny=Math.round(J*127+128),t.put(Z,v,N0(s,N)),U++}}return sa.x=0,sa.y=0,U-=t.rejected-et,Ya.mat=m,Ya.ao=h,t.brush(Ya),Ya.mat=0,t.zb=p,t.occ=x,t.emis=I,t.nx=b,t.ny=w,t.ztest=S,U}var em=Object.freeze([-.5,-1]);var Ks=6,W0=16,YM=new Int32Array(W0).fill(2147483647),jM=new Int32Array(W0),WM=new Int32Array(W0),KM=new Float32Array(W0),XM=new Uint8Array(W0),VM=new Float32Array(W0),HM=new Int8Array(W0),$M=new Float32Array(W0*Ks),JM=new Float32Array(W0*Ks),ZM=new Float32Array(W0*Ks);var QM=new Float32Array(0),tw=new Float32Array(0),ew=new Int16Array(0),nw=new Int16Array(0),aw=Object.freeze([[.02,3.5],[.065,1.2]]);var rw=Object.freeze([.4,.75]),ow=Object.freeze([.35,.75]);var iw=Object.freeze([Object.freeze([.75,.15,-.55]),Object.freeze([.8,.4,-.1,-.6]),Object.freeze([.8,.5,.2,-.25,-.65]),Object.freeze([.82,.58,.32,.08,-.3,-.68])]),sw=Object.freeze([Object.freeze([.3,.72]),Object.freeze([.2,.47,.76]),Object.freeze([.14,.34,.57,.8]),Object.freeze([.11,.27,.45,.64,.83])]);var lw=Object.freeze([-.5,-1]);var ku={u:0,v:0,du:1,dv:1,nx:0,ny:0,dz:0,k:1,ux:1,uy:0,vx:0,vy:1,x:0,y:0},sa={x:0,y:0},kw=Math.PI/180;var Aw=Object.freeze([-.5,-1]);function am(t){t.ux=1,t.uy=0,t.vx=0,t.vy=1,t.k=1,t.dz=0}function K0(t={}){let e=t.origin?t.origin[0]:0,n=t.origin?t.origin[1]:0,a=!t.origin;return{kind:"flat",free:a,at(r,o,s){return s.u=r-e,s.v=o-n,a&&(s.u-=sa.x,s.v-=sa.y),s.du=1,s.dv=1,s.nx=0,s.ny=0,am(s),!0},to(r,o,s){return s[0]=e+r+(a?sa.x:0),s[1]=n+o+(a?sa.y:0),s[2]=1,!0}}}var Tw=Object.freeze([.3,.72]),Sw=Object.freeze([.2,.47,.76]),Ew=Object.freeze([.14,.34,.57,.8]),qw=Object.freeze([.11,.27,.45,.64,.83]);var Rw=Object.freeze([.4,.75]);var Iw=Object.freeze([-.55,-.6,0,-.8,.55,-.6,-.8,-.15,.8,-.15,0,0,-.45,-.2,.2,.4]);var Gw=Object.freeze([17,28]),Uw=Object.freeze({});var Yw=Object.freeze([-.55,-.6,0,-.8,.55,-.6,-.8,-.15,.8,-.15,0,0,-.45,-.2,.2,.4]);ee();var Hw=Pl();var $w=Object.freeze([4,10,19]);var Jw=Object.freeze({});ee();var ag=new Float32Array(3);ee();var sg=new Float64Array(256);var lg=new Uint16Array(0),cg=new Uint16Array(0),fg=new Int32Array(0),ug=new Float32Array(0);ee();var im=Object.freeze([0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5]),bg=(()=>{let t=[0,2,3,1],e=new Float32Array(64);for(let n=0;n<8;n++)for(let a=0;a<8;a++)e[n*8+a]=(4*im[(n&3)*4+(a&3)]+t[(n>>2)*2+(a>>2)]+.5)/64;return e})();F0();rn();ee();F0();var zg=Object.freeze({wide:[.84,1.2],tall:[.84,1.2],lean:[-1,1],sag:[0,1],wear:[0,1],tone:[-1,1,"int"]});var Og=Object.freeze({wide:1,tall:1,lean:0,sag:0,wear:.5,tone:0});ee();F0();var Zg=Object.freeze([.5,1]),Qg=Object.freeze([.6,-.3]);ee();Xn();ee();ee();ee();Q0();var qb=Uint8Array.of(0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5);ee();var Pb=Object.freeze([0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5]);ee();var jb=Object.freeze({unlit:!0});ee();var r5=Object.freeze([.45,.8]);var l5=Object.freeze({NONE:0,BACK:1,FLOOR:2,CEIL:3,LEFT:4,RIGHT:5});ee();var _5=Object.freeze([0,0]),v5=Object.freeze([.35,.75]),k5=Object.freeze([.06,.11]),A5=Object.freeze([Object.freeze([.75,.1,-.6]),Object.freeze([.8,.4,-.1,-.6]),Object.freeze([.8,.5,.15,-.4,-.7]),Object.freeze([.82,.58,.3,.05,-.4,-.7])]);ee();var K5=Object.freeze([.4,.75]),X5=Object.freeze([.35,.75]);var V5=Object.freeze([Object.freeze([.75,.25,-.55]),Object.freeze([.78,.42,.14,-.55]),Object.freeze([.8,.52,.26,-.22,-.62]),Object.freeze([.82,.58,.34,.12,-.28,-.66])]);var H5=Object.freeze([Object.freeze([.75,0,-.6]),Object.freeze([.8,.4,0,-.62]),Object.freeze([.8,.46,0,-.44,-.72]),Object.freeze([.82,.56,.28,0,-.44,-.72])]);ee();var Q5=Object.freeze({unlit:!0});ee();var a_=Int8Array.of(1,-1,0,0,1,1,-1,-1),r_=Int8Array.of(0,0,1,-1,1,-1,1,-1);var{EMPTY:B_,SOLID:G_,ONEWAY:U_,LADDER:Y_,SLOPE_R:j_,SLOPE_L:W_,HAZARD:K_,WATER:X_,WATER_SURFACE:V_,CRUMBLE:H_,BREAKABLE:$_}=Oe;ee();var mm=Object.freeze({BODY_W:8,BODY_H:16,END_MARGIN:4,RUN_MAX:120,RUN_ACCEL:1200,RUN_DECEL:1400,RUN_TURN:1800,RUN_REDUCE:400,AIR_MULT:.65,GRAVITY:900,HALF_GRAV_THRESHOLD:40,MAX_FALL:300,FAST_FALL_MAX:400,JUMP_SPEED:285,JUMP_CUT_MULT:.45,COYOTE_TIME:.1,INPUT_BUFFER:.1,CORNER_CORRECTION:4,LEDGE_POP:4,ONEWAY_DROP_TIME:.15,LADDER_UP:60,LADDER_DOWN:90,LADDER_SNAP:120,HARD_LANDING_PX:48,STEP_UP:1,SLIDE_ANGLE:0,SLIDE_ACCEL:700,SLIDE_MAX:240,WALL_SLIDE_MAX:0,WALL_JUMP_X:0,WALL_JUMP_Y:270,WALL_JUMP_LOCK:.14,WALL_REACH:2,WALL_COYOTE:.08,SWIM:0,SWIM_DEPTH:8,SWIM_FLOAT:.75,SWIM_RUN_MAX:60,SWIM_DRAG:.5,SWIM_ACCEL:500,SWIM_RISE:50,SWIM_SINK:70,SWIM_STROKE:120,SWIM_JUMP:240}),lv=Object.freeze(["BODY_W","BODY_H","END_MARGIN","RUN_MAX","RUN_ACCEL","RUN_DECEL","RUN_TURN","RUN_REDUCE","GRAVITY","HALF_GRAV_THRESHOLD","MAX_FALL","FAST_FALL_MAX","JUMP_SPEED","CORNER_CORRECTION","LEDGE_POP","LADDER_UP","LADDER_DOWN","LADDER_SNAP","HARD_LANDING_PX","SLIDE_ACCEL","SLIDE_MAX","WALL_SLIDE_MAX","WALL_JUMP_X","WALL_JUMP_Y","WALL_REACH","SWIM_DEPTH","SWIM_RUN_MAX","SWIM_ACCEL","SWIM_RISE","SWIM_SINK","SWIM_STROKE","SWIM_JUMP"]);ee();ee();var qv=Math.PI/180,Rv=Object.freeze({}),$s=6,pm=256,Iv=new Float32Array(pm*$s);var Lv=new Float32Array(1);ee();rn();Xn();ee();var Dv=Math.PI*2;var Pv=new Float32Array(2),Bv=Object.freeze(["wind","wave","ripple","noise","pulse","disturb"]);var $v=Math.PI*2,Jv=new Float32Array(2);var Zv=Gn({});ee();var f3=Object.freeze({blend:"alpha",lit:!1,gain:1,z:0,air:!1,on:null,absorb:1});ee();Xn();rn();ee();var w3=Math.PI*2;Xn();rn();ee();ee();lr();var b3=Math.PI*2,_3=Object.freeze({squash:Object.freeze({f:7,z:.35}),lean:Object.freeze({f:5,z:.9}),look:Object.freeze({f:4,z:.8}),tip:Object.freeze({f:3,z:.3}),cloth:Object.freeze({f:4.5,z:.45}),pose:Object.freeze({f:6,z:1}),snap:Object.freeze({f:14,z:1}),whip:Object.freeze({f:11,z:.55}),drift:Object.freeze({f:1.2,z:1}),aim:Object.freeze({f:6,z:.5}),heavy:Object.freeze({f:2.5,z:.7})}),v3=new Float64Array(2);Xn();rn();var Y3=Object.freeze({steady:{base:1,breath:.006,breathS:5.2,share:0,wave:"none",hz:0,amp:0,reach:1,duty:1},flame:{base:1,breath:.006,breathS:5.2,share:.3,wave:"step",hz:6,amp:.1,reach:.45,duty:1},gutter:{base:.4,breath:0,breathS:5.2,share:.6,wave:"drop",hz:5,amp:.5,reach:.7,duty:.6},pulse:{base:.4,breath:0,breathS:5.2,share:.6,wave:"sine",hz:1/2.4,amp:0,reach:1,duty:1},neon:{base:.65,breath:0,breathS:5.2,share:.35,wave:"drop",hz:12,amp:.25,reach:1,duty:.94},strobe:{base:0,breath:0,breathS:5.2,share:1,wave:"square",hz:2,amp:0,reach:1,duty:.5}});var j3=Object.freeze({intensity:.4,radius:.6,spill:.5,spillGain:.45,gi:.5,glass:.65,warm:.5,cap:.3}),W3=Object.freeze({bracket:{w:5,h:7,arm:5,post:0},post:{w:5,h:7,arm:0,post:22},lantern:{w:6,h:8,arm:0,post:0}});var K3=Math.PI*2;var ik=Math.PI*2;Xn();rn();ee();var dk=Math.PI*2,qn=t=>new Int8Array(t),Qs=[-2,-1,4,0,-2,0,4,0,2,-1,1,0,3,-1,1,2,-3,0,1,0],tl=[-1,-1,2,0,-1,0,2,0],co=[-1,-1,3,0,-2,0,5,0,-1,1,3,0,1,-1,1,2],mk={birds:{rest:qn([1,-6,2,0,1,-5,2,0,3,-5,1,2,0,-4,3,0,-1,-3,4,0,-1,-3,2,1,-2,-2,3,0,0,-1,1,1]),alt:qn([-1,-4,3,0,-2,-3,5,0,-1,-2,2,0,2,-2,1,0,3,-1,1,2,0,-1,1,1]),fly:[qn([...Qs,-1,-3,2,1,-1,-2,2,1]),qn([...Qs,-3,-1,5,1]),qn([...Qs,-1,1,2,1,-1,2,2,1])]},bats:{rest:qn([0,0,1,1,-1,1,3,1,-1,2,3,0,-1,3,3,0,0,4,1,0,-1,5,1,0,1,5,1,0]),alt:qn([0,0,1,1,-2,1,5,1,-1,2,3,0,-1,3,3,0,0,4,1,0,-1,5,1,0,1,5,1,0]),fly:[qn([...tl,-3,-2,2,1,1,-2,2,1,-4,-3,2,1,2,-3,2,1]),qn([...tl,-5,-1,4,1,1,-1,4,1]),qn([...tl,-3,1,2,1,1,1,2,1,-4,2,2,1,2,2,2,1])]},fish:{rest:qn([...co,-4,-1,1,1,-3,0,1,1,-4,1,1,1]),alt:qn([...co,-3,0,2,1]),fly:[qn([...co,-4,-1,1,1,-3,0,1,1]),qn([...co,-4,0,2,1]),qn([...co,-3,0,1,1,-4,1,1,1])]},insects:{rest:qn([0,0,1,0]),alt:qn([0,0,1,0,-1,-1,1,1,1,-1,1,1]),fly:[qn([0,0,1,0,-1,-1,1,1,1,-1,1,1]),qn([0,0,1,0,-1,0,1,1,1,0,1,1]),qn([0,0,1,0,0,-1,1,1])]}};ee();var gk=Math.PI*2;var bk=Object.freeze({blend:"add",lit:!1,gain:1,z:0,air:!0,on:null,absorb:1}),_k=Object.freeze({blend:"alpha",lit:!1,gain:1,z:0,air:!1,on:null,absorb:1});Xn();rn();ee();F0();rn();ee();var Ek=Math.PI*2;var qk=Math.PI/180,Rk=new Float32Array(2),Ik={n:0,m:new Uint8Array(0),d:new Uint8Array(0),use:new Uint8Array(0),on:0,src:new Int32Array(0),u:new Float32Array(0),v:new Float32Array(0),om:new Uint8Array(0),od:new Uint8Array(0)};var Bk=Math.PI*2;var Gk=new Float64Array(8);ee();Xn();rn();ee();ee();Xn();rn();var el=[16777215,14211288,10132122],Nu=[11579568,7368816],Mr=[15263976,12632256],Zk=Math.PI*2,Qk=Math.PI/180,Cu=Object.freeze({smoke:{rate:10,angle:-90,spread:25,speed:[14,30],life:[.8,1.6],gravity:-12,drag:.8,wind:2.5,size:[2,5],colors:[9211020,6974058],alpha:[0,.45,.25,0]},steam:{rate:8,angle:-90,spread:30,speed:[10,24],life:[.6,1.2],gravity:-18,drag:1.2,wind:2,size:[2,4],colors:Mr,alpha:[0,.35,.15,0]},fire:{rate:26,angle:-90,spread:30,speed:[16,40],life:[.25,.55],gravity:-40,drag:1.5,wind:.8,size:[2.4,1],colors:el,alpha:[1,.9,0],emissive:[1,.5],blend:"add",area:[4,2]},embers:{rate:5,angle:-90,spread:50,speed:[10,34],life:[1,2.2],gravity:-14,drag:.6,wind:1.6,wander:26,size:[1.4,1],colors:el,alpha:[1,.9,0],emissive:[1,.3],blend:"add",dieInWater:!0},sparks:{burst:6,angle:-90,spread:120,speed:[60,160],life:[.25,.6],gravity:420,drag:1,size:[1.4,1],colors:el,alpha:[1,.9,.2],emissive:[1,.4],blend:"add",collide:"bounce",bounce:.45,friction:.3,dieInWater:!0,report:!0},rain:{rate:120,angle:98,spread:3,speed:[280,330],life:[1.2,1.5],size:[1,1],colors:[13158600],alpha:[.5,.5],collide:"die",dieInWater:!0,report:!0,area:[700,8]},snow:{rate:14,angle:90,spread:30,speed:[18,34],life:[9,13],wind:1.2,wander:18,size:[2,2],colors:Mr,alpha:[0,.9,.9,.9],collide:"die",dieInWater:!0,report:!0,area:[700,8]},leaves:{rate:2,angle:100,spread:50,speed:[14,30],life:[6,10],gravity:10,drag:.6,wind:2.2,wander:44,size:[2,2],colors:Nu,alpha:[1,1,1,0],collide:"stick",blend:"solid",area:[700,8]},petals:{rate:3,angle:100,spread:60,speed:[8,20],life:[7,11],gravity:6,drag:.8,wind:2.6,wander:36,size:[2,2],colors:Mr,alpha:[1,1,1,0],collide:"stick",blend:"solid",area:[700,8]},dust:{burst:8,angle:-90,spread:170,speed:[20,60],life:[.25,.5],gravity:80,drag:5,wind:1,size:[2.4,1],colors:Nu,alpha:[.85,0]},motes:{rate:6,spread:360,speed:[1,6],life:[3,7],wander:14,wind:.8,size:[1,1],colors:[14737632],alpha:[0,.8,.8,0],emissive:[.6,.6],blend:"add",area:[64,64]},spores:{rate:3,angle:-90,spread:80,speed:[3,10],life:[4,8],gravity:-3,wander:22,wind:1.2,size:[2,2],colors:Mr,alpha:[0,.7,.7,0],emissive:[.4,.4],blend:"add",area:[48,8]},drip:{rate:.7,angle:90,spread:0,speed:[4,10],life:[1.5,2.5],gravity:520,size:[2,2],colors:[13684944],alpha:[.9,.9],collide:"die",dieInWater:!0,report:!0},splash:{burst:3,angle:-90,spread:110,speed:[24,70],life:[.18,.4],gravity:380,drag:1,size:[1.6,1],colors:Mr,alpha:[.8,.6,0]},spray:{rate:30,burst:4,angle:-90,spread:70,speed:[30,90],life:[.3,.7],gravity:260,drag:1.2,wind:1,size:[2,1],colors:Mr,alpha:[.7,.4,0]},bubbles:{rate:4,angle:-90,spread:20,speed:[10,22],life:[1,2.4],gravity:-20,drag:1.5,wander:30,size:[1.6,2.6],colors:[15263976],alpha:[0,.6,.6,0]},ash:{rate:8,angle:95,spread:40,speed:[8,20],life:[5,9],gravity:4,drag:.5,wind:2,wander:20,size:[2,2],colors:[10132122,6974058],alpha:[0,.7,.7,0],collide:"die",area:[700,8]}});for(let t of Object.keys(Cu))Object.freeze(Cu[t]);var tA=Object.freeze(["speed","gravity","wander","area"]);var bm=128,eA=new Float32Array(bm*$s),nA=Object.freeze({blend:"alpha",lit:!1,gain:1,z:0,air:!1,on:null,absorb:1});var _m={smoke:{life:3.2,len:54,sizes:[2,3,5,6],lean:22,wob:3,grow:.62,colors:[11579568,9211020,6974058]},steam:{life:1.6,len:34,sizes:[2,3,4],lean:14,wob:2,grow:.5,colors:[16777215,15263976,12632256]}},aA=Object.freeze(Object.keys(_m));var hA=Math.PI*2;ee();ee();Xn();var RA=Object.freeze({crest:{len:[3,12],drift:.25,period:[2.4,5]},tuft:{len:[2,7],drift:.12,period:[3,6]},streak:{len:[5,34],drift:.5,period:[0,0]}}),IA=new Float32Array(2);var LA=Math.PI*2;rn();ee();var vm=Object.freeze({EMPTY:0,SOLID:1,SAND:2,WATER:3,SMOKE:4,FIRE:5});var{EMPTY:nl,SOLID:PA,SAND:BA,WATER:km,SMOKE:Du,FIRE:GA}=vm;var UA=1<<nl|1<<km|1<<Du,YA=1<<nl|1<<Du,jA=1<<nl;ee();var VA=new Float32Array(2);ee();var al=Object.freeze({biped:Object.freeze([0,.5]),hop:Object.freeze([0,0]),walk:Object.freeze([0,.5,.75,.25]),trot:Object.freeze([0,.5,.5,0]),gallop:Object.freeze([0,.1,.6,.5]),bound:Object.freeze([0,0,.5,.5]),tripod:Object.freeze([0,.5,.5,0,0,.5]),ripple:Object.freeze([0,.5,1/3,5/6,2/3,1/6]),tetrapod:Object.freeze([0,.5,.5,0,0,.5,.5,0])});function fo(){return{x:0,y:0,planted:!0,swing:0,stanceT:0}}ee();var t4=Math.PI*2;var rl=48,e4=new Float64Array(rl+1),n4=new Float64Array(rl+1),a4=new Float64Array(rl+1);ee();var w4=Math.PI*2;var g4=fo();ee();var _4=Math.PI*2;var Tm=()=>({x:0,y:0,tx:1,ty:0,curv:0});var k4=Tm();var T4=new Float64Array(3);ee();var R4=Object.freeze({front:Math.PI/2,threeQuarter:Math.PI/4,side:0,threeQuarterBack:-Math.PI/4,back:-Math.PI/2,sideLeft:Math.PI,threeQuarterLeft:3*Math.PI/4,threeQuarterBackLeft:-3*Math.PI/4}),I4={1:[["side",0]],2:[["front",Math.PI/2],["side",0]],3:[["front",Math.PI/2],["side",0],["back",-Math.PI/2]],4:[["front",Math.PI/2],["3/4",Math.PI/4],["side",0],["back",-Math.PI/2]],5:[["front",Math.PI/2],["3/4",Math.PI/4],["side",0],["3/4 back",-Math.PI/4],["back",-Math.PI/2]],8:[["front",Math.PI/2],["3/4",Math.PI/4],["side",0],["3/4 back",-Math.PI/4],["back",-Math.PI/2],["3/4 back L",-3*Math.PI/4],["side L",Math.PI],["3/4 L",3*Math.PI/4]]};var uo=[];function Pu(t,e,n,a,r,o=0){let s=null;for(let i=0;i<uo.length;i++)if(uo[i].name===t){s=uo[i];break}return s||(s={name:t,x:0,y:0,w:0,h:0,t:0},uo.push(s)),s.x=e,s.y=n,s.w=a,s.h=r,s.t=o,s}var L4=new Float64Array(4),Sm=new Map,Em=new Map;var ho=t=>Sm.get(t),Bu=t=>Em.get(t),mo=()=>uo;ee();ee();var Gu=Object.freeze({hero:24,actor:14,subject:40,crowd:10,tiny:6,closeup:80}),ju=24,qm=Object.freeze(["face","snout","muzzle","beak","bill","nose","mouth","jaw","eye","eyes","brow"]),Rm=-.2,Im=40;function il(t,e){let n=(t>>16&255)-(e>>16&255),a=(t>>8&255)-(e>>8&255),r=(t&255)-(e&255);return Math.sqrt(.3*n*n+.59*a*a+.11*r*r)/255}function Lm(t,e={}){let n=t.G,a=n.w,r=n.bb,o=t.rig,s=t.info,i=[],l=[];if(r[2]<r[0])return{problems:i,notes:l};let c=Object.keys(t.part),f=r[3]-r[1]+1,u=new Uint32Array(33);for(let y=r[1];y<=r[3];y++)for(let L=r[0];L<=r[2];L++)u[n.part[y*a+L]]++;for(let y of c)t.squeezed[t.part[y]]&&u[t.part[y]]&&l.push(`part '${y}' is placed with fig.z() and drawn without fig.solid(k): in this view it is 0\u20131 px wide (wrap its shapes in fig.solid(k), k = its width across / its depth along u)`);for(let[y,L]of e.pairs??(o?o.pairs:[])){let D=t.part[y],R=t.part[L];if(D===void 0||R===void 0||!u[D]||!u[R])continue;let W=s.steps[D],X=s.base[D]-s.dim[D],K=s.base[R]-s.dim[R],B=W===s.steps[R];for(let H=0;B&&H<W;H++)B=t.colors[s.key0[D]+H]===t.colors[s.key0[R]+H];if(B){let H=Math.abs(X-K);H<2?i.push(`limb-split: '${y}' and its far twin '${L}' are ${H} ramp step${H===1?"":"s"} apart (far: { dim: 2 } or far: { ramp })`):X>K&&X<=0&&i.push(`limb-split: '${y}' has its mid tone on the ramp's darkest step, so its far twin '${L}' cannot go under it (base: 1 or more on the near limb, or far: { ramp })`)}else{let H=($,nt)=>t.colors[s.key0[$]+Math.max(0,Math.min(s.steps[$]-1,nt))],et=il(H(D,X),H(R,K));et<.12&&i.push(`limb-split: '${y}' and its far twin '${L}' are ${et.toFixed(2)} apart in colour, 0.12 needed (a darker or another-hued far ramp)`)}}if(!o)return{problems:i,notes:l};o.v[1]>.05&&f<Gu.closeup&&i.push(`whole-px: the body sits ${o.v[1].toFixed(2)} px off the px grid, smooth on a ${f} px figure (leave smooth off under ${Gu.closeup} px)`);let d=t.front,p=d>=.85?"front":d<=-.85?"back":"";if(!p||f<Im)return{problems:i,notes:l};let x=y=>y.map(L=>t.part[L]).filter(L=>L!==void 0),I=x(o.head),b=x(o.face),w=(y,L,D)=>{if(y<1||L<1||y>=a-1||L>=n.h-1)return!1;let R=L*a+y;return D.includes(n.part[R])&&n.part[R-1]!==0&&n.part[R+1]!==0&&n.part[R-a]!==0&&n.part[R+a]!==0},S=o.eyes;if(S&&S.want>0){let y=S.on[0]+S.on[1];if(p==="back")y&&i.push(`view-drawn: back view shows ${y===1?"an eye":"eyes"}`);else if(y<S.want)i.push(`view-drawn: front view shows ${y} of ${S.want} eye${S.want===1?"":"s"} (eyes.spread: about half the head's half width)`);else{let L=0;for(let D=0;D<2;D++)if(S.on[D]){let R=!0,W=0;for(let X=0;X<S.h;X++)for(let K=0;K<S.w;K++){let B=S.x[D]+K+n.ox,H=S.y[D]+X+n.oy;w(B,H,I)?b.includes(n.part[H*a+B])&&W++:R=!1}(!R||W*2>S.w*S.h)&&L++}L&&i.push(`view-drawn: front view: ${L===1?"an eye is":"both eyes are"} off the head, on its outline or on the snout (spread + w / 2 inside the head's half width \u2212 1, clear of the snout)`)}}if(p==="back"){let y=c.filter(D=>o.face.includes(D)||D.replace(/([a-z0-9])([A-Z])/g,"$1 $2").toLowerCase().split(/[^a-z]+/).some(R=>qm.includes(R))),L=x(y);for(let D of y){let R=t.part[D];if(R===void 0||!u[R])continue;let W=0;for(let X=r[1];X<=r[3];X++){let K=-1,B=-1;for(let H=r[0];H<=r[2];H++)I.includes(n.part[X*a+H])&&!L.includes(n.part[X*a+H])&&(K<0&&(K=H),B=H);for(let H=K+1;H<B;H++)n.part[X*a+H]===R&&W++}W>=4&&i.push(`view-drawn: back view shows '${D}' on the back of the head, ${W} px (draw a face part before the head while fig.front < -0.2)`)}}let m=new Int8Array(33).fill(-1);o.legs.forEach((y,L)=>{let D=t.part[y];D!==void 0&&(m[D]=L)}),o.feet.forEach((y,L)=>{let D=t.part[y];D!==void 0&&m[D]<0&&(m[D]=L)});let h=1e9,M=-1;for(let y=r[1];y<=r[3];y++)for(let L=r[0];L<=r[2];L++)m[n.part[y*a+L]]>=0&&(y<h&&(h=y),y>M&&(M=y));if(o.v[0]>=2&&M>=h){let y=M-h+1,L=Math.max(3,Math.round(y*.2)),D=0,R=0,W=1e9,X=1e9,K=-1;for(let B=r[0];B<=r[2];B++)m[n.part[M*a+B]]>=0&&(B<X&&(X=B),K=B);for(let B=h;B<=r[3];B++){let H=0,et=0,$=-1,nt=0,U=0,_=!1,v=0;for(let k=r[0];k<=r[2]+1;k++){let F=k<=r[2]?n.part[B*a+k]:0,Z=F?m[F]:-1;Z!==$&&($>=0&&(H++,et>nt&&(nt=et)),et=0,$=Z),et++,F?(U++,(Z>=0||B>M&&k>=X&&k<=K)&&(_=!0)):(_&&U>v&&(v=U),U=0,_=!1)}if(B>M){v>R&&(R=v);continue}B>=h+(y>>1)&&H>D&&(D=H),B>M-L?v>R&&(R=v):B>M-2*L&&nt>0&&nt<W&&(W=nt)}D<2?i.push(`view-drawn: ${p} view shows one leg (set the pair's roots apart across the body: the z of \`at\`)`):o.v[2]&&W<1e9&&R<=W&&i.push(`view-drawn: ${p} view: the feet are no wider than the legs, ${R} px on ${W} px (a plan limb's foot: [len, r, across])`)}return{problems:i,notes:l}}function pi(t,e){let n=t.G,a=n.bb,r=n.w;if(a[2]<a[0])return{w:0,h:0,bits:new Uint8Array(0)};let o=a[2]-a[0]+1,s=a[3]-a[1]+1,i=new Uint8Array(o*s),l=e?e.map(c=>t.part[c]).filter(c=>c!==void 0):null;for(let c=0;c<s;c++)for(let f=0;f<o;f++){let u=(c+a[1])*r+f+a[0],d=n.part[u];i[c*o+f]=d?l?l.includes(d)&&n.tone[u]!==1?1:0:1:0}return{w:o,h:s,bits:i}}var ca=(t,e)=>(.2126*t.data[e]+.7152*t.data[e+1]+.0722*t.data[e+2])/255,Hn=(t,e)=>{if(!t.length)return NaN;let n=t.slice().sort((a,r)=>a-r);return n[Math.min(n.length-1,Math.max(0,Math.round(e*(n.length-1))))]};function Uu(t,e,n={}){let a=t.width,r=t.height,o=Me([a,r]),s=n.ring??o.px(4,3),i=Math.round(e.x),l=Math.round(e.y),c=Math.round(e.w),f=Math.round(e.h),u=(q,z)=>q>=0&&z>=0&&q<a&&z<r,d=[],p=[];for(let q=l-s;q<l+f+s;q++)for(let z=i-s;z<i+c+s;z++){if(z>=i&&z<i+c&&q>=l&&q<l+f||!u(z,q))continue;let C=(q*a+z)*4;d.push(ca(t,C)),p.push(t.data[C]<<16|t.data[C+1]<<8|t.data[C+2])}let x=new Uint8Array(Math.max(0,c*f)),I=n.mask,b=[...new Set(p)],w=(q,z)=>{let C=((l+z)*a+i+q)*4,at=t.data[C],xt=t.data[C+1],_t=t.data[C+2],qt=1e9;for(let It of b){let Mt=at-(It>>16),it=xt-(It>>8&255),St=_t-(It&255),rt=Mt*Mt+it*it+St*St;if(rt<qt&&(qt=rt),qt<400)break}return qt>=400},S=NaN;if(I&&I.w===c&&I.h===f){x.set(I.bits);let q=0,z=0;for(let C=0;C<f;C++)for(let at=0;at<c;at++)x[C*c+at]&&u(i+at,l+C)&&(q++,w(at,C)&&z++);S=q?z/q:0}else for(let q=0;q<f;q++)for(let z=0;z<c;z++)u(i+z,l+q)&&(x[q*c+z]=w(z,q)?1:0);let m=[],h=0,M=0,y=[-1,1,0,0],L=[0,0,-1,1];for(let q=0;q<f;q++)for(let z=0;z<c;z++){if(!x[q*c+z]||!u(i+z,l+q))continue;let C=ca(t,((l+q)*a+i+z)*4);m.push(C);let at=!1,xt=0;for(let _t=0;_t<4;_t++){let qt=z+y[_t],It=q+L[_t];if(qt>=0&&It>=0&&qt<c&&It<f&&x[It*c+qt]||!u(i+qt,l+It))continue;at=!0;let it=Math.abs(C-ca(t,((l+It)*a+i+qt)*4));it>xt&&(xt=it)}at&&(h++,xt>=.08&&M++)}let D=Hn(m,.5),R=Hn(d,.5),W=Math.abs(D-R),X=Hn(m,.9)-Hn(m,.1),K=h?M/h:0,B=NaN,H=NaN,et=NaN,$=NaN,nt=NaN,U=NaN,_=n.face;if(_&&_.w===c&&_.h===f){let q=[],z=[],C=[],at=1e9,xt=1e9,_t=-1,qt=-1;for(let It=0;It<f;It++)for(let Mt=0;Mt<c;Mt++)if(_.bits[It*c+Mt]&&u(i+Mt,l+It)){let it=ca(t,((l+It)*a+i+Mt)*4);q.push(it),_.bits[It*c+Mt]===1&&z.push(it),Mt<at&&(at=Mt),Mt>_t&&(_t=Mt),It<xt&&(xt=It),It>qt&&(qt=It)}if(q.length>=6){let It=Hn(z.length>=6?z:q,.5);nt=Hn(q,.5),et=It,B=0,U=z.length>=Om?It:nt;let Mt=nt,it=[0,0,0,0,0,0,0,0];for(let vt=xt;vt<=qt;vt++)for(let wt=at;wt<=_t;wt++){if(!_.bits[vt*c+wt]||!u(i+wt,l+vt))continue;let Ot=0;for(let Y=-1;Y<=1;Y++)for(let ut=-1;ut<=1;ut++){let Et=wt+ut,pt=vt+Y;(ut||Y)&&(Et<0||pt<0||Et>=c||pt>=f||!_.bits[pt*c+Et]||!u(i+Et,l+pt)||(it[Ot++]=ca(t,((l+pt)*a+i+Et)*4)))}if(Ot<5)continue;let Gt=it.slice(0,Ot).sort((Y,ut)=>Y-ut),oe=Gt[Ot>>1]-ca(t,((l+vt)*a+i+wt)*4);oe>B&&(B=oe,Mt=Gt[Ot>>1])}$=0;for(let vt=0;vt<q.length;vt++)Math.abs(q[vt]-Mt)<=.12&&$++;let St=n.over&&n.over.w===c&&n.over.h===f?n.over:null,rt=!!St;if(St){for(let vt=0;vt<St.bits.length;vt++)if(St.bits[vt]){rt=!1;break}}let Tt=[];if(!rt)for(let vt=xt-3;vt<=qt+3;vt++)for(let wt=at-3;wt<=_t+3;wt++){if(wt<0||vt<0||wt>=c||vt>=f||_.bits[vt*c+wt]||!x[vt*c+wt]||!u(i+wt,l+vt))continue;let Ot=Math.abs(ca(t,((l+vt)*a+i+wt)*4)-It);wt>0&&vt>0&&wt<c-1&&vt<f-1&&x[vt*c+wt-1]&&x[vt*c+wt+1]&&x[(vt-1)*c+wt]&&x[(vt+1)*c+wt]?C.push(Ot):Tt.push(Ot)}if(C.length<4)for(let vt=0;vt<Tt.length;vt++)C.push(Tt[vt]);C.length>=4&&(H=Hn(C,.5))}}let v=0,k=0,F=NaN,Z=0;{let q=f,z=-1;for(let it=0;it<f;it++)for(let St=0;St<c;St++)x[it*c+St]&&(it<q&&(q=it),it>z&&(z=it));Z=z>=q?z-q+1:0;let C=q+Math.ceil(Z*(n.headShare??.34)),at=[],xt=(it,St)=>ca(t,((l+St)*a+i+it)*4),_t=(it,St)=>it>0&&St>0&&it<c-1&&St<f-1&&u(i+it,l+St)&&x[St*c+it]&&x[St*c+it-1]&&x[St*c+it+1]&&x[(St-1)*c+it]&&x[(St+1)*c+it];for(let it=q;it<C&&it<f;it++)for(let St=0;St<c;St++)_t(St,it)&&at.push(xt(St,it));let qt=at.length>=4?(Hn(at,.1)+Hn(at,.9))/2:0,It=NaN,Mt=[0,0,0,0,0,0,0,0];for(let it=q;it<C&&it<f;it++)for(let St=0;St<c;St++){if(!_t(St,it))continue;let rt=xt(St,it);if(rt>qt)continue;let Tt=0,vt=0;for(let oe=-1;oe<=1;oe++)for(let Y=-1;Y<=1;Y++){if(!(Y||oe))continue;let ut=St+Y,Et=it+oe;if(ut<0||Et<0||ut>=c||Et>=f||!x[Et*c+ut]||!u(i+ut,l+Et))continue;let pt=xt(ut,Et);Mt[Tt++]=pt,pt>qt&&vt++}if(Tt<7||vt<5)continue;let wt=Mt.slice(0,Tt).sort((oe,Y)=>oe-Y),Ot=wt[Tt>>1],Gt=Ot-rt;Gt>v&&(v=Gt,It=Ot)}if(at.length>=4&&(F=Hn(at,.9)-Hn(at,.1)),It===It)for(let it=0;it<at.length;it++)Math.abs(at[it]-It)<=.08&&k++}let N={},P=n.minPart??.12,J=n.partRing??o.px(3,2);if(n.parts)for(let q of Object.keys(n.parts)){let z=n.parts[q];if(!z||z.w!==c||z.h!==f){N[q]={px:0,contrast:NaN,ok:!0,range:NaN};continue}let C=[],at=c+2*J,xt=new Uint8Array(at*(f+2*J)),_t=[[],[],[]],qt=[[],[],[]];for(let it=0;it<f;it++)for(let St=0;St<c;St++){if(!z.bits[it*c+St]||!u(i+St,l+it))continue;let rt=((l+it)*a+i+St)*4;_t[0].push(t.data[rt]),_t[1].push(t.data[rt+1]),_t[2].push(t.data[rt+2]),C.push(ca(t,rt));for(let Tt=-J;Tt<=J;Tt++)for(let vt=-J;vt<=J;vt++){let wt=St+vt,Ot=it+Tt,Gt=(Ot+J)*at+wt+J;if(xt[Gt]||!u(i+wt,l+Ot)||(xt[Gt]=1,wt>=0&&Ot>=0&&wt<c&&Ot<f&&x[Ot*c+wt]))continue;let oe=((l+Ot)*a+i+wt)*4;qt[0].push(t.data[oe]),qt[1].push(t.data[oe+1]),qt[2].push(t.data[oe+2])}}let It=it=>Math.round(Hn(it[0],.5))<<16|Math.round(Hn(it[1],.5))<<8|Math.round(Hn(it[2],.5)),Mt=_t[0].length>=2&&qt[0].length>=4?il(It(_t),It(qt)):NaN;N[q]={px:_t[0].length,contrast:Mt,ok:!(Mt<P),range:C.length?Hn(C,.9)-Hn(C,.1):NaN}}let A=[];if(m.length<8)A.push(`only ${m.length} figure px found in the box: pass o.mask (figureMask) or check the box`);else{(n.features??n.role==="hero")&&Z>=ju&&(v<(n.minMark??.25)?A.push(`face: no eye with skin round it in the head (the top ${Math.round((n.headShare??.34)*100)} % of the figure; strongest dark mark ${v.toFixed(2)} < ${n.minMark??.25}): it reads as a blob (an eye in the outline colour on a lighter face patch: createBiped face: true, head share \u2265 0.3)`):k<8&&A.push(`face: the tone round the eye covers only ${k} px: the face is too small to read (head share \u2265 0.3, a shorter hair cap, createBiped face: true)`),F===F&&F<.15&&A.push(`head: its inside spans only ${F.toFixed(2)} in luma: hair, skin and eye are one value under this light (hair 2+ steps off the skin, a lighter face patch)`));for(let q of Object.keys(N)){let z=N[q];z.ok||A.push(`part '${q}': only ${z.contrast.toFixed(2)} (colour distance) from what is behind it: it vanishes (contrastRamp(color, against), or a hue the background does not have)`)}K<.55&&A.push(`silhouette: only ${Math.round(K*100)} % of its edge stands \u2265 0.08 off what is beside it: it melts into the surroundings (darken the outline side away from the key, add a rim on the lit side, or move it off a same-value area)`),W<.05&&K<.75&&A.push(`value: the figure (${D.toFixed(2)}) sits on the same value as its surroundings (${R.toFixed(2)}): step its ramps apart or put it on a lighter / darker area`),X<.1&&A.push(`form: the inside spans only ${X.toFixed(2)} in luma under this light: the key flattens it (a ramp with more value range, a lit edge, less ambient on it)`),B===B&&B<Math.max(.15,.5*U)&&A.push(`face: the darkest marks sit only ${B.toFixed(2)} under the skin (${U.toFixed(2)}): the eye and brow do not read (an eye in the outline colour, a brow mark, form tones turned to the light, characters.md \xA70.6)`),H===H&&H<.1&&A.push(`face: the skin (\xB1${H.toFixed(2)}) is the same value as the hair and top round it under this light: the head reads as one blob (hair 2+ steps darker, a top off the key's hue, characters.md \xA70.6)`)}return{ok:A.length===0,problems:A,px:m.length,edge:K,figLuma:D,bgLuma:R,sep:W,range:X,faceLuma:et,faceMark:B,faceSep:H,faceSkin:$,visible:S,headMark:v,skinPx:k,headRange:F,parts:N}}var Yu=Object.freeze({head:Object.freeze(["head","face","hair","hat","hood","ear","ears","beak","snout","jaw","horn","horns","brow","eye","eyes"]),legs:Object.freeze(["leg","legs","shoe","shoes","foot","feet","boot","boots","thigh","shin","knee","paw","paws","hoof","hooves"])});function Fm(t){let e={},n=t.rig;for(let a of Object.keys(t.part)){let r=a.replace(/([a-z0-9])([A-Z])/g,"$1 $2").toLowerCase().split(/[^a-z]+/),o=n&&(n.head.includes(a)||n.face.includes(a))?"head":n&&(n.legs.includes(a)||n.feet.includes(a))?"legs":r.some(s=>Yu.head.includes(s))?"head":r.some(s=>Yu.legs.includes(s))?"legs":"body";(e[o]||(e[o]=[])).push(a)}return e}var Wu=Object.freeze(["head","face"]),zm=Object.freeze(["hair","hat","hood","cap","helm","helmet"]),Om=12,Nm=new Uint8Array(0);function Cm(t){let e=t.rig,n=Object.keys(t.part),a=e&&Array.isArray(e.head)?n.filter(r=>e.head.includes(r)&&!Wu.includes(r)):n.filter(r=>r.replace(/([a-z0-9])([A-Z])/g,"$1 $2").toLowerCase().split(/[^a-z]+/).some(o=>zm.includes(o)));return a.length?pi(t,a):null}function Dm(t,e=Wu){let n=e.filter(l=>t.part[l]!==void 0);if(!n.length)return null;let a=pi(t,n),r=t.G,o=r.bb,s=r.w,i=t.info;for(let l=0;l<a.h;l++)for(let c=0;c<a.w;c++){if(!a.bits[l*a.w+c])continue;let f=(l+o[1])*s+c+o[0],u=r.part[f];!i.flat[u]&&i.base[u]>i.dim[u]&&r.tone[f]===i.key0[u]&&(a.bits[l*a.w+c]=2)}return a}function Ku(t,e={}){let n=[],a=Math.floor(e.camX??0),r=Math.floor(e.camY??0);for(let o of mo()){if(e.names&&!e.names.includes(o.name))continue;let s=ho(o.name)?Bu(o.name):void 0,i={x:o.x-a,y:o.y-r,w:o.w,h:o.h},l={};if(e.roles&&e.roles[o.name]&&(l.role=e.roles[o.name]),s){l.mask=pi(s);let u=s.front<=Rm,d=u?null:Dm(s);d&&(l.face=d,l.over=Cm(s)??{w:l.mask.w,h:l.mask.h,bits:Nm}),u&&(l.features=!1)}let c=Uu(t,i,l),f=[];if(s){let u=Lm(s);f=u.notes;for(let d of u.problems)c.problems.push(d);u.problems.length&&(c.ok=!1)}if(s&&e.parts!==!1){let u=e.parts||Fm(s),d={};for(let p of Object.keys(u)){let x=u[p].filter(I=>s.part[I]!==void 0);x.length&&(d[p]=pi(s,x))}Object.keys(d).length&&(c.parts=Uu(t,i,{mask:l.mask,parts:d}).parts)}n.push({name:o.name,...c,notes:f})}return n}Xn();rn();var X4=Math.PI*2;Xn();rn();ee();var nT=Math.PI*2;var rT=new Float64Array(2);var iT=Math.PI*2,sT=Object.freeze({});var cT=Object.freeze({});ee();Xn();rn();var qT=Math.PI*2,RT=Object.freeze(["idle","run","anticipate","rise","apex","fall","land","climb"]);var IT=new Uint8Array([0,1,2,3,3,3,4,5]);var LT=Object.freeze(["idle","travel","air","land","slide","wall","climb","sit","swim"]),Um=Object.freeze({PHASE:0,CLIMB:1,AIRK:2,LANDK:3,SPEEDK:4,TIME:5,SWIM:9,K:10,STRIDE:11,TURN:12});ee();var DT=Math.PI*2,Ym=8,jm=9,Wm=10,Km=11,Xm=12,Vm=13,Hm=14,PT=Object.freeze({FEET:0,PITCH:Ym,LIFT:jm,SY:Wm,TAIL:Km,HEAD:Xm,EAR:Vm,SIZE:Hm});var WT=Math.PI*2,KT=Object.freeze(["sine","linear","hold","bounce","in","out"]);var $m=Object.freeze({left:"\u25C0",right:"\u25B6",up:"\u25B2",down:"\u25BC",arrowL:"\u2190",arrowR:"\u2192",arrowU:"\u2191",arrowD:"\u2193",heart:"\u2665",bolt:"\u26A1",diamond:"\u25C6",dot:"\u2022",ellipsis:"\u2026",times:"\xD7",check:"\u2713",cursor:"\uE002"});var Jm={A:".###./#...#/#...#/#####/#...#/#...#/#...#",B:"####./#...#/#...#/####./#...#/#...#/####.",C:".####/#..../#..../#..../#..../#..../.####",D:"####./#...#/#...#/#...#/#...#/#...#/####.",E:"#####/#..../#..../####./#..../#..../#####",F:"#####/#..../#..../####./#..../#..../#....",G:".####/#..../#..../#.###/#...#/#...#/.####",H:"#...#/#...#/#...#/#####/#...#/#...#/#...#",I:"###/.#./.#./.#./.#./.#./###",J:"..###/...#./...#./...#./...#./#..#./.##..",K:"#...#/#..#./#.#../##.../#.#../#..#./#...#",L:"#..../#..../#..../#..../#..../#..../#####",M:"#...#/##.##/#.#.#/#.#.#/#...#/#...#/#...#",N:"#...#/##..#/##..#/#.#.#/#..##/#..##/#...#",O:".###./#...#/#...#/#...#/#...#/#...#/.###.",P:"####./#...#/#...#/####./#..../#..../#....",Q:".###./#...#/#...#/#...#/#.#.#/#..#./.##.#",R:"####./#...#/#...#/####./#.#../#..#./#...#",S:".####/#..../#..../.###./....#/....#/####.",T:"#####/..#../..#../..#../..#../..#../..#..",U:"#...#/#...#/#...#/#...#/#...#/#...#/.###.",V:"#...#/#...#/#...#/#...#/.#.#./.#.#./..#..",W:"#...#/#...#/#...#/#.#.#/#.#.#/#.#.#/.#.#.",X:"#...#/#...#/.#.#./..#../.#.#./#...#/#...#",Y:"#...#/#...#/.#.#./..#../..#../..#../..#..",Z:"#####/....#/...#./..#../.#.../#..../#####",0:".###./#...#/#..##/#.#.#/##..#/#...#/.###.",1:".#./##./.#./.#./.#./.#./###",2:".###./#...#/....#/...#./..#../.#.../#####",3:"####./....#/....#/.###./....#/....#/####.",4:"...#./..##./.#.#./#..#./#####/...#./...#.",5:"#####/#..../####./....#/....#/#...#/.###.",6:".###./#..../#..../####./#...#/#...#/.###.",7:"#####/....#/...#./...#./..#../..#../..#..",8:".###./#...#/#...#/.###./#...#/#...#/.###.",9:".###./#...#/#...#/.####/....#/....#/.###.",".":"./././././#/#",",":"./././././#/#/#",":":"./#/#/././#/#",";":"./#/#/././#/#/#","!":"#/#/#/#/#/./#","?":".###./#...#/....#/..##./..#../...../..#..","'":"#/#",'"':"#.#/#.#","-":"..../..../..../####","+":"...../..#../..#../#####/..#../..#..","/":"....#/....#/...#./..#../.#.../#..../#....","\\":"#..../#..../.#.../..#../...#./....#/....#","(":".#/#./#./#./#./#./.#",")":"#./.#/.#/.#/.#/.#/#.","[":"##/#./#./#./#./#./##","]":"##/.#/.#/.#/.#/.#/##","%":"##..#/##.#./...#./..#../.#.../.#.##/#..##","#":".#.#./.#.#./#####/.#.#./#####/.#.#./.#.#.","*":"...../#.#.#/.###./#####/.###./#.#.#","=":"..../..../####/..../####","<":"...#/..#./.#../#.../.#../..#./...#",">":"#.../.#../..#./...#/..#./.#../#...",_:"...../...../...../...../...../...../#####","`":"#./.#","{":".##/.#./.#./#../.#./.#./.##","}":"##./.#./.#./..#/.#./.#./##.","&":".##../#..#./#..#./.##../#.#.#/#..#./.##.#","@":".###./#...#/#.###/#.#.#/#.###/#..../.####",$:"..#../.####/#.#../.###./..#.#/####./..#..","~":"...../...../.#..#/#.##.","^":".#./#.#","|":"#/#/#/#/#/#/#","\u25C0":"...#/..##/.###/####/.###/..##/...#","\u25B6":"#.../##../###./####/###./##../#...","\u25B2":"......./...#.../..###../.#####./#######","\u25BC":"......./......./#######/.#####./..###../...#...","\u2190":"...../..#../.#.../#####/.#.../..#..","\u2192":"...../..#../...#./#####/...#./..#..","\u2191":"..#../.###./#.#.#/..#../..#../..#../..#..","\u2193":"..#../..#../..#../..#../#.#.#/.###./..#..","\u2665":"......./.##.##./#######/#######/.#####./..###../...#...","\u26A1":"...##/..##./.##../#####/..##./.##../##...","\uE002":"#..../##.../###../####./###../##.../#....","\u25C6":"...../..#../.###./#####/.###./..#..","\u2022":".../.../.#./###/.#.","\u2026":"...../...../...../...../...../...../#.#.#","\xD7":".../.../#.#/.#./#.#","\u2713":"...../....#/...#./#.#../.#...","\u2013":"...../...../...../#####","\u2014":"......./......./......./#######","\u2018":".#/##","\u2019":"##/#.","\u201C":".#.#/####","\u201D":"####/#.#.","\xB0":".#./#.#/.#.","\xB7":"./././#","\u2212":"..../..../..../####","\xF7":"...../..#../...../#####/...../..#..","\xB1":"...../..#../..#../#####/..#../..#../#####"},Zm={a:".##./#..#/####/#..#/#..#",b:"###./#..#/###./#..#/###.",c:".###/#.../#.../#.../.###",d:"###./#..#/#..#/#..#/###.",e:"####/#.../###./#.../####",f:"####/#.../###./#.../#...",g:".###/#.../#.##/#..#/.###",h:"#..#/#..#/####/#..#/#..#",i:"#/#/#/#/#",j:"..#/..#/..#/#.#/.#.",k:"#..#/#.#./##../#.#./#..#",l:"#../#../#../#../###",m:"#...#/##.##/#.#.#/#...#/#...#",n:"#..#/##.#/#.##/#..#/#..#",o:".##./#..#/#..#/#..#/.##.",p:"###./#..#/###./#.../#...",q:".##./#..#/#..#/#.#./.#.#",r:"###./#..#/###./#.#./#..#",s:".###/#.../.##./...#/###.",t:"###/.#./.#./.#./.#.",u:"#..#/#..#/#..#/#..#/.##.",v:"#...#/#...#/.#.#./.#.#./..#..",w:"#...#/#...#/#.#.#/#.#.#/.#.#.",x:"#..#/#..#/.##./#..#/#..#",y:"#.#/#.#/.#./.#./.#.",z:"####/...#/.##./#.../####"},Qm={M:"##...##/###.###/#######/##.#.##/##...##/##...##/##...##",N:"##..##/###.##/###.##/######/##.###/##.###/##..##",W:"##...##/##...##/##...##/##.#.##/##.#.##/#######/.##.##.",X:"##..##/##..##/.####./..##../.####./##..##/##..##",K:"##..##/##.##./####../###.../####../##.##./##..##",V:"##..##/##..##/##..##/##..##/.####./.####./..##..",Y:"##..##/##..##/.####./..##../..##../..##../..##..",Z:"######/...###/...##./..##../.##.../###.../######",0:".####./##..##/##.###/######/###.##/##..##/.####.",2:".####./##..##/....##/...##./..##../.##.../######",4:"...##./..###./.####./##.##./######/...##./...##.",7:"######/....##/...##./...##./..##../..##../..##..","%":"##..##/##.##./...##./..##../.##.../.##.##/##..##","#":".##.##./.##.##./#######/.##.##./#######/.##.##./.##.##.","*":"....../#.##.#/.####./######/.####./#.##.#","/":"....##/....##/...##./..##../.##.../##..../##....","?":".####./##..##/....##/...##./..##../....../..##..","&":".###../##.##./##.##./.###../##.###/##.##./.###.#","@":".####./##..##/##.###/##.#.#/##.###/##..../.#####","\u2665":"......./.##.##./#######/#######/.#####./..###../...#...","\u26A1":"...###/..###./.###../######/..###./.###../###...","\u25C0":"...#/..##/.###/####/.###/..##/...#","\u25B6":"#.../##../###./####/###./##../#...","\u25B2":"......./...#.../..###../.#####./#######","\u25BC":"......./......./#######/.#####./..###../...#...","\uE002":"#..../##.../###../####./###../##.../#....","\u25C6":"...../..#../.###./#####/.###./..#..","\u2713":"....../....##/...##./##.##./.###../..#...","\u2026":"......../......../......../......../......../##.##.##/##.##.##","\xB0":".##./#..#/#..#/.##."},tp={A:".#./#.#/###/#.#/#.#",B:"##./#.#/##./#.#/##.",C:".##/#../#../#../.##",D:"##./#.#/#.#/#.#/##.",E:"###/#../##./#../###",F:"###/#../##./#../#..",G:".##/#../#.#/#.#/.##",H:"#.#/#.#/###/#.#/#.#",I:"#/#/#/#/#",J:"..#/..#/..#/#.#/.#.",K:"#.#/#.#/##./#.#/#.#",L:"#../#../#../#../###",M:"#...#/##.##/#.#.#/#...#/#...#",N:"#..#/##.#/#.##/#..#/#..#",O:".#./#.#/#.#/#.#/.#.",P:"##./#.#/##./#../#..",Q:".#./#.#/#.#/#.#/.##",R:"##./#.#/##./#.#/#.#",S:".##/#../.#./..#/##.",T:"###/.#./.#./.#./.#.",U:"#.#/#.#/#.#/#.#/###",V:"#.#/#.#/#.#/#.#/.#.",W:"#...#/#...#/#.#.#/#.#.#/.#.#.",X:"#.#/#.#/.#./#.#/#.#",Y:"#.#/#.#/.#./.#./.#.",Z:"###/..#/.#./#../###",0:"###/#.#/#.#/#.#/###",1:".#/##/.#/.#/.#",2:"##./..#/.#./#../###",3:"##./..#/.#./..#/##.",4:"#.#/#.#/###/..#/..#",5:"###/#../##./..#/##.",6:".##/#../###/#.#/###",7:"###/..#/.#./.#./.#.",8:"###/#.#/###/#.#/###",9:"###/#.#/###/..#/##.",".":"./././#",",":"./././#/#",":":"./#/./#","!":"#/#/#/./#","?":"##./..#/.#./.../.#.","-":".../.../###","+":".../.#./###/.#.","/":"..#/..#/.#./#../#..","(":".#/#./#./#./.#",")":"#./.#/.#/.#/#.","'":"#/#","%":"#.#/..#/.#./#../#.#","=":".../###/.../###","<":"..#/.#./#../.#./..#",">":"#../.#./..#/.#./#..","[":"##/#./#./#./##","]":"##/.#/.#/.#/##",_:".../.../.../.../###","*":".../#.#/.#./#.#","\u25C0":"..#/.##/###/.##/..#","\u25B6":"#../##./###/##./#..","\u25B2":"...../..#../.###./#####","\u25BC":"...../#####/.###./..#..","\u2665":"#.#/###/###/.#.","\u26A1":"..#/.#./###/.#./#..","\u25C6":".../.#./###/.#.","\u2022":".../.../#","\xD7":".../#.#/.#./#.#","\u2713":".../..#/#.#/.#.","\uE002":"#../##./###/##./#..",'"':"#.#/#.#","#":"#.#/###/#.#/###/#.#",$:".##/##./.#./.##/##.","&":".#./#.#/.#./#.#/.##",";":"./#/./#/#","@":".##./#..#/#.##/#.../.###","\\":"#../#../.#./..#/..#","^":".#./#.#","`":"#./.#","{":".#/.#/#./.#/.#","|":"#/#/#/#/#","}":"#./#./.#/#./#.","~":"..../..../.#.#/#.#.","\u2190":"..#../.#.../#####/.#.../..#..","\u2192":"..#../...#./#####/...#./..#..","\u2191":"..#../.###./#.#.#/..#../..#..","\u2193":"..#../..#../#.#.#/.###./..#..","\u2026":"...../...../...../...../#.#.#","\u2013":"..../..../####","\u2014":"....../....../######","\u2018":".#/##","\u2019":"##/#.","\u201C":".#.#/####","\u201D":"####/#.#.","\xB0":".#./#.#/.#.","\xB7":"././#","\u2212":".../.../###","\xF7":".#./.../###/.../.#.","\xB1":".#./###/.#./.../###"},ep={"\u201A":",","\u201E":'"',"\u2032":"'","\u2033":'"',"\u2010":"-","\u2011":"-","\u2012":"-","\u2015":"\u2014","\u2039":"<","\u203A":">","\xAB":"<","\xBB":">","\u2715":"\xD7","\u2716":"\xD7","\u2219":"\xB7","\xB4":"'",\u02BC:"\u2019"};function ll(t,e){t.set(160,{bits:null,w:0,h:0,adv:e,yo:0});for(let[n,a]of Object.entries(ep)){let r=t.get(a.charCodeAt(0));r&&!t.has(n.charCodeAt(0))&&t.set(n.charCodeAt(0),r)}}function Wa(t,e=0){let n=t.split("/"),a=0;for(let i of n)i.length>a&&(a=i.length);let r=0;for(;r<n.length-1&&!n[r].includes("#");)r++;let o=n.length-r,s=new Uint8Array(a*o);for(let i=0;i<o;i++){let l=n[r+i];for(let c=0;c<l.length;c++)l.charCodeAt(c)===35&&(s[i*a+c]=1)}return{bits:s,w:a,h:o,adv:a+1,yo:e+r}}function np(t){let e=t.w+1,n=t.h,a=t.bits,r=new Uint8Array(e*n);for(let o=0;o<n;o++)for(let s=0;s<t.w;s++)a[o*t.w+s]&&(r[o*e+s]=1,r[o*e+s+1]=1);return{bits:r,w:e,h:n,adv:e+1,yo:t.yo}}function Ka(t,e,n){for(let a of t.split(" "))a.length===2&&n.set(a.charCodeAt(0)<<16|a.charCodeAt(1),e)}var sl="LT LV LY TA AT AV VA AY YA TJ FA PA FJ PJ VJ YJ WA AW T. T, Y. Y, V. V, P. P, F. F, W. W, 7. 7, L' A' 'A /A A\\ T- -T Y- -Y",ap="lt lv ly ta at av va ay ya tj fa pa fj pj Ta Tc Td Te Tg To Tq Ts Va Ya Fa Pa Ty Tu Tr Tm Tn t. t, y. y, v. v, p. p, f. f, r. r,";function rp(){let t=new Map;for(let[n,a]of Object.entries(Jm))t.set(n.charCodeAt(0),Wa(a));for(let[n,a]of Object.entries(Zm))t.set(n.charCodeAt(0),Wa(a,2));let e=new Map;return Ka(sl,-1,e),Ka(ap,-1,e),Ka("L'",-2,e),ll(t,4),{name:"ui",height:7,lineHeight:10,space:4,glyphs:t,kern:e,missing:Wa("####/#..#/#..#/#..#/#..#/#..#/####"),scale:1}}function op(t){let e=new Map;for(let[a,r]of t.glyphs)a>=97&&a<=122||e.set(a,np(r));for(let[a,r]of Object.entries(Qm))e.set(a.charCodeAt(0),Wa(r));for(let a=97;a<=122;a++)e.set(a,e.get(a-32));let n=new Map;return Ka(sl,-1,n),Ka(sl.toLowerCase(),-1,n),ll(e,5),{name:"bold",height:7,lineHeight:11,space:5,glyphs:e,kern:n,missing:Wa("#####/#...#/#...#/#...#/#...#/#...#/#####"),scale:1}}function ip(){let t=new Map;for(let[n,a]of Object.entries(tp))t.set(n.charCodeAt(0),Wa(a));for(let n=97;n<=122;n++)t.set(n,t.get(n-32));let e=new Map;return Ka("LT LY LV TA AT TJ",-1,e),Ka("lt ly lv ta at tj",-1,e),ll(t,3),{name:"tiny",height:5,lineHeight:7,space:3,glyphs:t,kern:e,missing:Wa("###/#.#/#.#/#.#/###"),scale:1}}var cl=rp(),Xu=op(cl),Vu=ip();ee();function fl(t){return Math.max(1,Math.round(Me(t).k))}var Hu=new WeakMap;function $u(t,e=fl(t)){let n=Math.max(1,Math.round(e));if(n===1)return t;let a=Hu.get(t);a||Hu.set(t,a=new Map);let r=a.get(n);return r||(r={unit:n,base:t,get width(){return Math.floor((t.width??In().w)/n)},get height(){return Math.floor((t.height??In().h)/n)},rect:(o,s,i,l,c,f)=>t.rect(o*n,s*n,i*n,l*n,c,f),px:(o,s,i,l)=>t.rect(Math.round(o)*n,Math.round(s)*n,n,n,i,l),bitmap:(o,s,i,l,c,f,u,d=1)=>t.bitmap(o,s,i,Math.round(l)*n,Math.round(c)*n,f,u,d*n),clip:(o,s,i,l)=>t.clip(o*n,s*n,i*n,l*n),unclip:()=>t.unclip()},a.set(n,r)),r}var Ju=Object.freeze({ink:789518,fill:1842208,fillAlpha:.94,cell:2500139,frame:9211028,frameLo:5921378,inner:1118484,text:14606050,textHi:16777215,textDim:10132130,textOff:6052964,accent:13684952,barFrom:6974066,barTo:11842748,ghost:15790320,keyCap:12895436,keyLip:8026754,keyLegend:1842208});function cp(t={}){let e={...Ju,...t},n={window:{fill:e.fill,fillAlpha:e.fillAlpha,frame:e.frame,frameLo:e.frameLo,inner:e.inner,cut:1,ornament:!0,accent:e.accent},tag:{fill:e.fill,fillAlpha:e.fillAlpha,frame:e.frame,frameLo:e.frameLo,inner:null,cut:1},cell:{fill:e.cell,frame:e.frameLo,inner:null,cut:1},strip:{fill:e.fill,fillAlpha:Math.min(e.fillAlpha,.86),frame:e.frame,frameLo:e.frame,inner:null,cut:0},...t.panels??{}};return{...e,font:t.font??cl,fontBold:t.fontBold??Xu,fontTiny:t.fontTiny??Vu,shadow:t.shadow===void 0?e.ink:t.shadow,panels:n,keyLabels:{left:"\u2190",right:"\u2192",up:"\u2191",down:"\u2193",confirm:"Z",cancel:"X",pause:"ESC",...t.keyLabels??{}},actions:{up:"up",down:"down",left:"left",right:"right",confirm:"confirm",cancel:"cancel",...t.actions??{}},cursor:t.cursor??"\uE002"}}var k6=cp();function po(t,e={}){let n=t.split("/"),a=n.length,r=0;for(let i of n)i.length>r&&(r=i.length);let o=new Map;for(let i=0;i<a;i++){let l=n[i];for(let c=0;c<l.length;c++){let f=l[c];if(f==="."||f===" ")continue;let u=o.get(f);u||(u=new Uint8Array(r*a),o.set(f,u)),u[i*r+c]=1}}let s=[];for(let[i,l]of o){let c=e[i]!==void 0?e[i]:e["#"]!==void 0?e["#"]:Ju.text;s.push({bits:l,color:c})}return{w:r,h:a,layers:s}}var A6=Object.freeze({heart:po(".##.##./#######/#######/.#####./..###../...#..."),diamond:po("..#../.###./#####/.###./..#.."),more:po("#####/.###./..#.."),cursor:po("#.../##../###./####/###./##../#..."),marker:po(".###./#####/##.##/#####/.###.")});ee();var ul=new WeakMap;function Zu(t){return!!t&&typeof t.startRendering=="function"}function le(t,e){let n=e.context;if(!Zu(n)){t.connect(e);return}let a=ul.get(e);if(!a){ul.set(e,e),t.connect(e);return}let r=n.createGain();r.connect(a),t.connect(r),ul.set(e,r)}var Qu=new WeakMap;function eh(t){let e=Qu.get(t);if(e)return e;let n=Math.floor(t.sampleRate);e=t.createBuffer(1,n,t.sampleRate);let a=e.getChannelData(0),r=_0(24301);for(let o=0;o<n;o++)a[o]=r()*2-1;return Qu.set(t,e),e}function tn(t,e,n,a,r,o,s,i,l=.004){let c=t.createOscillator(),f=t.createGain();return c.type=n,c.frequency.setValueAtTime(Math.max(1,r),a),o!==r&&c.frequency.exponentialRampToValueAtTime(Math.max(1,o),a+s),f.gain.setValueAtTime(0,a),f.gain.linearRampToValueAtTime(i,a+l),f.gain.exponentialRampToValueAtTime(8e-4,a+s),le(c,f),le(f,e),c.start(a),c.stop(a+s+.02),c}function On(t,e,n,a,r,o,s,i,l,c=.003,f=0){let u=t.createBufferSource(),d=t.createBiquadFilter(),p=t.createGain();u.buffer=eh(t),u.loop=!0,d.type=n,d.Q.value=s,d.frequency.setValueAtTime(Math.max(10,r),a),o!==r&&d.frequency.exponentialRampToValueAtTime(Math.max(10,o),a+i),p.gain.setValueAtTime(0,a),p.gain.linearRampToValueAtTime(l,a+c),p.gain.exponentialRampToValueAtTime(8e-4,a+i),le(u,d),le(d,p),le(p,e),u.start(a,f%.9),u.stop(a+i+.02)}var ml={jump(t,e,n,a,r){return tn(t,e,"square",n,250*a,540*a,.1,.1*r),tn(t,e,"triangle",n,500*a,1080*a,.08,.1*r),.12},land(t,e,n,a,r){return tn(t,e,"sine",n,130*a,48*a,.14,.5*r,.002),On(t,e,"lowpass",n,900,220,.7,.07,.22*r),.16},land_hard(t,e,n,a,r){return tn(t,e,"sine",n,110*a,36*a,.24,.7*r,.002),On(t,e,"lowpass",n,1600,180,.7,.16,.4*r),.26},whoosh(t,e,n,a,r){return On(t,e,"bandpass",n,700*a,3200*a,1.4,.17,.5*r,.03,.31),.19},hit(t,e,n,a,r){return On(t,e,"highpass",n,900,2400,.7,.07,.42*r,.001,.12),tn(t,e,"square",n,210*a,80*a,.09,.22*r,.001),tn(t,e,"sine",n,95*a,50*a,.12,.4*r,.001),.13},hurt(t,e,n,a,r){let o=tn(t,e,"sawtooth",n,330*a,110*a,.28,.2*r,.004),s=t.createOscillator(),i=t.createGain();return s.frequency.value=28,i.gain.value=26,le(s,i),i.connect(o.frequency),s.start(n),s.stop(n+.3),On(t,e,"bandpass",n,1200,400,1,.16,.22*r,.002,.5),.3},pickup(t,e,n,a,r){return tn(t,e,"sine",n,1175*a,1175*a,.22,.2*r,.002),tn(t,e,"sine",n+.06,1760*a,1760*a,.32,.2*r,.002),tn(t,e,"triangle",n+.06,3520*a,3520*a,.14,.05*r,.002),.4},ignite(t,e,n,a,r){return On(t,e,"bandpass",n,240,2600,.9,.55,.45*r,.12,.2),tn(t,e,"sine",n,196*a,392*a,.7,.22*r,.15),tn(t,e,"sine",n+.22,784*a,784*a,.5,.12*r,.01),tn(t,e,"sine",n+.3,1175*a,1175*a,.5,.1*r,.01),.85},ui_move(t,e,n,a,r){return tn(t,e,"triangle",n,700*a,700*a,.045,.22*r,.002),.06},ui_select(t,e,n,a,r){return tn(t,e,"triangle",n,660*a,660*a,.06,.22*r,.002),tn(t,e,"triangle",n+.055,990*a,990*a,.12,.22*r,.002),.19},ui_back(t,e,n,a,r){return tn(t,e,"triangle",n,560*a,560*a,.06,.2*r,.002),tn(t,e,"triangle",n+.055,392*a,392*a,.12,.2*r,.002),.19},dash(t,e,n,a,r){return On(t,e,"bandpass",n,500,2600,.8,.2,.5*r,.012,.66),tn(t,e,"sawtooth",n,420*a,140*a,.16,.08*r,.004),.22},step(t,e,n,a,r){return On(t,e,"lowpass",n,1400*a,500*a,.8,.045,.22*r,.001,.4),.05},blip(t,e,n,a,r){return tn(t,e,"square",n,440*a,420*a,.04,.09*r,.002),.05},error(t,e,n,a,r){return tn(t,e,"square",n,150*a,140*a,.07,.14*r,.002),tn(t,e,"square",n+.1,120*a,110*a,.1,.14*r,.002),.22},death(t,e,n,a,r){return tn(t,e,"sawtooth",n,420*a,55*a,.9,.2*r,.006),tn(t,e,"sine",n,210*a,40*a,.9,.3*r,.006),On(t,e,"lowpass",n,3e3,200,.7,.7,.25*r,.01,.05),.95},splash(t,e,n,a,r){return On(t,e,"lowpass",n,3800*a,500*a,.6,.36,.45*r,.006,.77),tn(t,e,"sine",n,300*a,90*a,.12,.2*r,.002),.4},growl(t,e,n,a,r){let o=tn(t,e,"sawtooth",n,90*a,60*a,.6,.3*r,.05),s=t.createOscillator(),i=t.createGain();return s.frequency.value=17,i.gain.value=14,le(s,i),i.connect(o.frequency),s.start(n),s.stop(n+.62),On(t,e,"lowpass",n,500,260,1,.5,.2*r,.05,.6),.62},explosion(t,e,n,a,r){return On(t,e,"lowpass",n,2400*a,120*a,.8,.9,.7*r,.004,.1),tn(t,e,"sine",n,90*a,30*a,.7,.8*r,.003),On(t,e,"highpass",n,2500,1200,.7,.08,.3*r,.001,.45),.95},generic(t,e,n,a,r){return tn(t,e,"sine",n,520*a,480*a,.08,.2*r,.003),.1}},L6=Object.freeze(Object.keys(ml)),th={land_soft:["land",1],land_heavy:["land_hard",1],double_jump:["jump",1.5],wall_jump:["jump",1.18],swing:["whoosh",1],swish:["whoosh",1.2],throw:["whoosh",1.3],flap:["whoosh",.6],gust:["whoosh",.4],footstep:["step",1],footstep_stone:["step",1.2],footstep_metal:["step",1.6],footstep_wood:["step",1],footstep_soft:["step",.8],footstep_water:["splash",2.2],ladder_step:["step",1.4],break:["hit",.8],smash:["hit",.7],crumble:["hit",.6],coin:["pickup",1.2],save:["pickup",.75],power_on:["ignite",1],power_up:["ignite",1.3],ui_pause:["ui_select",.75],ui_open:["ui_select",1.25],ui_close:["ui_back",1],splash_in:["splash",1],splash_out:["splash",1.3],drip:["pickup",2.2],thunder:["explosion",.5],boom:["explosion",1],roar:["growl",.8],creak:["growl",1.8]};var fp=[[/step|foot/,"step",1],[/jump|bounce|boing|hop/,"jump",1],[/land|thud|drop/,"land",1],[/explo|boom|blast|thunder/,"explosion",1],[/swing|whip|swish|whoosh|throw|gust|flap|puff|vent|slash|swipe/,"whoosh",1],[/hit|smash|break|clank|fire|impact|punch|slam|knock/,"hit",1],[/hurt|pain|damage/,"hurt",1],[/pickup|chime|coin|gem|collect|get|recover|read/,"pickup",1],[/ignite|light|power|burn|activate/,"ignite",1],[/select|confirm|open/,"ui_select",1],[/back|cancel|close/,"ui_back",1],[/^ui|move|tick|hover/,"ui_move",1],[/dash|charge|rush/,"dash",1],[/die|death/,"death",1],[/splash|water|drip|swim/,"splash",1],[/blip|talk|voice/,"blip",1],[/fail|error|deny/,"error",1],[/roar|growl|rumble|creak/,"growl",1]],hl=new Map;function nh(t){let e=hl.get(t);if(e)return e;let n=t.replace(/-/g,"_");if(n!==t)return e=nh(n),hl.set(t,e),e;if(ml[t])e=[t,1];else if(th[t])e=th[t];else{for(let[a,r,o]of fp)if(a.test(t)){e=[r,o];break}if(!e){let a=0;for(let r=0;r<t.length;r++)a=a*31+t.charCodeAt(r)>>>0;e=["generic",.7+a%13/12]}}return hl.set(t,e),e}function xi(t,e,n,a){let[r,o]=nh(n),s=a&&a.gain!==void 0?a.gain:1;if(s<=0)return 0;let i=o*(a&&a.pitch!==void 0?a.pitch:1),l=Math.max(t.currentTime,a&&a.when!==void 0?a.when:0)+.001;return ml[r](t,e,l,i,s)}var xo={hum:["lowpass",260,1.2,.14,55,0,0],machine:["lowpass",320,1.5,.18,48,3.3,80],rain:["highpass",2400,.5,.12,0,0,0],wind:["bandpass",520,.8,.16,0,.13,320],water:["lowpass",900,.7,.12,0,.4,260],fire:["bandpass",1300,.6,.1,0,7,500],default:["lowpass",800,.6,.1,0,0,0]},up=Object.freeze(Object.keys(xo).filter(t=>t!=="default"));function hp(t){if(xo[t])return xo[t];let e=t.replace(/-/g,"_");for(let n of up)if(e.includes(n))return xo[n];return xo.default}function ah(t,e,n,a){let[r,o,s,i,l,c,f]=hp(n),u=(a&&a.gain!==void 0?a.gain:1)*i,d=t.currentTime+.001,p=t.createBufferSource(),x=t.createBiquadFilter(),I=t.createGain();p.buffer=eh(t),p.loop=!0,x.type=r,x.frequency.value=o,x.Q.value=s,I.gain.setValueAtTime(0,d),I.gain.linearRampToValueAtTime(u,d+.08),le(p,x),le(x,I),le(I,e),p.start(d);let b=null;if(l>0){b=t.createOscillator();let m=t.createGain();b.type="triangle",b.frequency.value=l,m.gain.value=.5,le(b,m),le(m,I),b.start(d)}let w=null;if(c>0){w=t.createOscillator();let m=t.createGain();w.frequency.value=c,m.gain.value=f,le(w,m),m.connect(x.frequency),w.start(d)}let S=!1;return{stop(m=.1){if(S)return;S=!0;let h=t.currentTime;I.gain.cancelScheduledValues(h),I.gain.setTargetAtTime(0,h,Math.max(.005,m/4)),p.stop(h+m+.05),b&&b.stop(h+m+.05),w&&w.stop(h+m+.05)}}}var dp={c:0,d:2,e:4,f:5,g:7,a:9,b:11};function rh(t){if(typeof t=="number")return t;let e=/^([A-Ga-g])([#b]?)(-?\d)$/.exec(String(t).trim());if(!e)throw new Error(`note "${t}" is not a note (C4, F#3, Bb2 or a MIDI number)`);let n=dp[e[1].toLowerCase()]+(e[2]==="#"?1:e[2]==="b"?-1:0);return(Number(e[3])+1)*12+n}var oh=t=>440*Math.pow(2,(rh(t)-69)/12);function Sa(t,e,n,a,r,o){let s=t.createGain();return s.gain.setValueAtTime(0,e),s.gain.linearRampToValueAtTime(a,e+n),r>n&&s.gain.setValueAtTime(a,e+r),s.gain.setTargetAtTime(0,Math.max(e+n,e+r),o/4),s}function c0(t,e,n,a,r,o,s=0){let i=t.createOscillator();return i.type=n,i.frequency.setValueAtTime(Math.max(1,a),r),s&&i.detune.setValueAtTime(s,r),le(i,e),i.start(r),i.stop(o),i}var dl={pluck:{len:.3,play(t,e,n,a,r,o){let i=n+r+.18,l=t.createBiquadFilter();l.type="lowpass",l.Q.value=2,l.frequency.setValueAtTime(Math.min(16e3,a*8),n),l.frequency.exponentialRampToValueAtTime(Math.max(80,a*1.5),n+r+.18);let c=Sa(t,n,.004,.16*o,.02,r+.18);return le(l,c),le(c,e),c0(t,l,"sawtooth",a,n,i+.05),c0(t,l,"triangle",a*2,n,i+.05),r+.18}},bass:{len:.28,play(t,e,n,a,r,o){let i=n+r+.08,l=t.createBiquadFilter();l.type="lowpass",l.Q.value=4,l.frequency.setValueAtTime(Math.min(4e3,a*6),n),l.frequency.exponentialRampToValueAtTime(Math.max(60,a*2),n+Math.min(.2,r));let c=Sa(t,n,.006,.22*o,r,.08);return le(l,c),le(c,e),c0(t,l,"sawtooth",a,n,i+.05),c0(t,c,"sine",a/2,n,i+.05),r+.08}},lead:{len:.25,play(t,e,n,a,r,o){let i=n+r+.06,l=Sa(t,n,.01,.09*o,r,.06);le(l,e);let c=c0(t,l,"square",a,n,i+.05),f=t.createOscillator(),u=t.createGain();return f.frequency.value=5.5,u.gain.setValueAtTime(0,n),u.gain.linearRampToValueAtTime(a*.012,n+Math.min(.3,r)),le(f,u),u.connect(c.frequency),f.start(n),f.stop(i+.05),r+.06}},pad:{len:1.2,play(t,e,n,a,r,o){let i=n+r+.6,l=t.createBiquadFilter();l.type="lowpass",l.Q.value=.7,l.frequency.value=Math.min(6e3,a*3);let c=Sa(t,n,Math.min(.35,r*.4),.07*o,r,.6);return le(l,c),le(c,e),c0(t,l,"sawtooth",a,n,i+.05,-7),c0(t,l,"sawtooth",a,n,i+.05,7),r+.6}},bell:{len:.1,play(t,e,n,a,r,o){let s=1.4+r,i=n+s,l=Sa(t,n,.002,.14*o,.002,s);le(l,e);let c=Sa(t,n,.002,.06*o,.002,s*.4);return le(c,e),c0(t,l,"sine",a,n,i+.05),c0(t,c,"sine",a*2.76,n,i+.05),s}},organ:{len:.4,play(t,e,n,a,r,o){let i=n+r+.05,l=Sa(t,n,.01,.08*o,r,.05);return le(l,e),c0(t,l,"sine",a,n,i+.05),c0(t,l,"sine",a*2,n,i+.05),c0(t,l,"triangle",a/2,n,i+.05),r+.05}},bowed:{len:.6,play(t,e,n,a,r,o){let i=n+r+.16,l=t.createBiquadFilter();l.type="lowpass",l.Q.value=1.2,l.frequency.value=Math.min(9e3,a*5);let c=t.createBiquadFilter();c.type="peaking",c.frequency.value=900,c.Q.value=1.4,c.gain.value=5;let f=Sa(t,n,Math.min(.09,r*.3),.1*o,r,.16);le(l,c),le(c,f),le(f,e);let u=c0(t,l,"sawtooth",a,n,i+.05),d=c0(t,l,"sawtooth",a,n,i+.05,4),p=t.createOscillator(),x=t.createGain();return p.frequency.value=5.2,x.gain.setValueAtTime(0,n),x.gain.setValueAtTime(0,n+Math.min(.15,r*.5)),x.gain.linearRampToValueAtTime(a*.009,n+Math.min(.4,r)),le(p,x),x.connect(u.frequency),x.connect(d.frequency),p.start(n),p.stop(i+.05),On(t,f,"bandpass",n,a*3,a*3,1.5,r+.16*.5,.05,Math.min(.08,r*.3)),r+.16}},kick:{len:.25,play(t,e,n,a,r,o){let s=a>0?a:140;return tn(t,e,"sine",n,s,s*.32,r,.75*o,.002),On(t,e,"lowpass",n,2400,300,.7,.03,.2*o,.001),r}},snare:{len:.16,play(t,e,n,a,r,o){return On(t,e,"bandpass",n,2600,1400,.8,r,.45*o,.001,.4),tn(t,e,"triangle",n,a>0?a:200,(a>0?a:200)*.7,r*.6,.25*o,.001),r}},clap:{len:.14,play(t,e,n,a,r,o){let s=a>0?a:1500;for(let i=0;i<3;i++)On(t,e,"bandpass",n+i*.011,s,s,1.1,.02,.38*o,.001,.13*i);return On(t,e,"bandpass",n+.03,s,s*.7,.9,r,.2*o,.002,.5),r+.03}},hat:{len:.05,play(t,e,n,a,r,o){return On(t,e,"highpass",n,a>0?a:7e3,a>0?a:7e3,.9,r,.22*o,.001,.7),r}}},mp=Object.freeze(Object.keys(dl));function ih(t,e,n,a,r={}){let o=dl[n]??dl.pluck,s=Math.max(t.currentTime,r.when??t.currentTime);return o.play(t,e,s,a,Math.max(.01,r.len??o.len),r.gain??1)}var yi=Math.PI/2,pp=1.5;function wr(t,e,n,a,r){if(t.setValueAtTime(a,e),n<=0){t.setValueAtTime(r,e);return}let o=r>a;for(let s=1;s<=8;s++){let i=s/8,l=o?Math.sin(i*yi):1-Math.cos(i*yi);t.linearRampToValueAtTime(a+(r-a)*l,e+n*i)}}function pl(t,e){let n=e,a=e,r=0,o=0;t.value=e;let s={valueAt(i){if(o<=0||i>=r+o)return a;if(i<=r)return n;let l=(i-r)/o,c=a>n?Math.sin(l*yi):1-Math.cos(l*yi);return n+(a-n)*c},fade(i,l,c){let f=s.valueAt(l);t.cancelScheduledValues(l),wr(t,l,c,f,i),n=f,a=i,r=l,o=c},get target(){return a}};return s}function xl(t,e,n){let a=e&&n.loopEnd&&n.loopEnd>.1&&n.loopEnd<t?n.loopEnd:t,r=e&&n.loopStart&&n.loopStart>0&&n.loopStart<a-.2?n.loopStart:0,o=e?Math.max(0,Math.min(n.xfade||0,(a-r)/3)):0;return{S:r,E:a,X:o}}function Mi(t,e,n,a){let r=t.createGain();le(r,n);let o=pl(r.gain,0),s=a.rate&&a.rate>0?a.rate:1,i=!!a.loop,l=e.duration,c=a.duration&&a.duration>.05&&a.duration<l?a.duration:l,{S:f,E:u,X:d}=xl(c,i,a),p=(u-d)/s,x=(u-d-f)/s,I=d/s,b=[],w=0,S=!1,m=!1,h=0;function M(L,D,R,W){let X=t.createBufferSource(),K=t.createGain();X.buffer=e,X.playbackRate.value=s,le(X,K),le(K,r);let B=1/0;i&&d>0?(D?wr(K.gain,L,I,0,1):K.gain.setValueAtTime(1,L),wr(K.gain,L+W,I,1,0),B=L+W+I+.03,X.start(L,R),X.stop(B)):i?(X.loop=!0,X.loopStart=f,X.loopEnd=u,X.start(L,0)):(X.start(L,0),B=L+l/s+.03),b.push({src:X,g:K,end:B})}return{out:r,fader:o,loop:i,period:x,xfade:I,length:c,stream:!1,get stopped(){return m},done(L){return m?b.length===0||L>b[b.length-1].end:!i&&S&&L>b[0].end},start(L,D,R){S||(S=!0,h=L,o.fade(D,L,R),M(L,!1,0,p),w=L+p)},tick(L){if(!(!S||m)){if(i&&d>0)for(w<L&&(w=L+.02);w-L<pp;)M(w,!0,f,x),w+=x;for(;b.length>1&&b[0].end<L;)b.shift().g.disconnect()}},stop(L,D){if(m)return;m=!0,o.fade(0,L,D);let R=L+D+.05;for(let W of b){try{W.src.stop(R)}catch{}W.end=Math.min(W.end,R)}},dispose(){for(let L of b)L.g.disconnect();b.length=0,r.disconnect()},position(L){if(!S)return 0;let D=L-h;return D<p||x<=0?D*s:f+(D-p)%x*s},pause(){},resume(){}}}var wi=new WeakMap,yl=new WeakMap;function xp(t){let e=wi.get(t),n=e&&e.pop();if(!n){let a=new Audio;a.preload="auto";let r=t.createMediaElementSource(a),o=t.createGain();le(r,o),n={el:a,src:r,g:o,until:0,resume:!1},yl.set(t,(yl.get(t)||0)+1)}return n.until=0,n.resume=!1,n.g.gain.cancelScheduledValues(t.currentTime),n.g.gain.value=0,n}function yp(t,e){e.el.pause(),e.el.removeAttribute("src");try{e.el.load()}catch{}e.g.disconnect();let n=wi.get(t);n||(n=[],wi.set(t,n)),n.push(e)}function sh(t){let e=wi.get(t);return{made:yl.get(t)||0,idle:e?e.length:0}}function Ml(t,e,n,a){let r=t.createGain();le(r,n);let o=pl(r.gain,0),s=!!a.loop,i=[],l=0,c=!1,f=!1,u=1/0,d=!1,p=!1,x=!1,I=!1,b=!1,w=null;function S(){let K=xp(t);return K.el.src=e,le(K.g,r),i.push(K),K}function m(K,B){try{Math.abs(K.el.currentTime-B)>.01&&(K.el.currentTime=B)}catch{}let H=K.el.play();H&&typeof H.catch=="function"&&H.catch(et=>{et&&et.name==="NotAllowedError"&&!x&&!b&&(b=!0,a.onBlocked&&a.onBlocked())})}let h=S(),M=()=>{},y=new Promise(K=>{let B=!1,H=U=>{B||(B=!0,clearTimeout(nt),h.el.removeEventListener("canplay",et),h.el.removeEventListener("error",$),I=!U,K(U))};M=H;let et=()=>H(!0),$=()=>H(!1);h.el.addEventListener("canplay",et),h.el.addEventListener("error",$);let nt=setTimeout(()=>H(!h.el.error),a.timeout||6e3);h.el.readyState>=3&&H(!0)}),L=()=>a.duration&&a.duration>.05?a.duration:Number.isFinite(h.el.duration)?h.el.duration:0,D=null,R=()=>{if(D)return D;let K=L(),B=xl(K,s,a);return s&&B.X<.05&&(B.X=Math.min(.05,B.E/3)),K>0&&(D=B),B};function W(K){if(p=!1,f||d||x)return;let{S:B,X:H}=R(),et=i[l],$=i[1-l]||S();$.until=0,m($,B),$.g.gain.cancelScheduledValues(K),et.g.gain.cancelScheduledValues(K),wr($.g.gain,K,H,0,1),wr(et.g.gain,K,H,1,0),et.until=K+H+.15,l=i.indexOf($),X.loops++}let X={out:r,fader:o,loop:s,stream:!0,ready:y,get failed(){return I},loops:0,get stopped(){return f},get elements(){return i.length},done(K){return f?K>u:!s&&c&&h.el.ended},start(K,B,H){if(!(c||x)&&(c=!0,o.fade(B,K,H),h.g.gain.setValueAtTime(1,t.currentTime),m(h,0),s)){let et=S(),{S:$}=R();if($>0)try{et.el.currentTime=$}catch{}}},tick(K){if(!c||f||d||x)return;let B=R();for(let $=0;$<i.length;$++){let nt=i[$];if(nt.until&&K>nt.until){nt.until=0,nt.el.pause();try{nt.el.currentTime=B.S}catch{}}}if(!s||p||B.E<=0)return;let H=i[l],et=B.E-B.X-H.el.currentTime;H.el.ended||et<=.02?W(K):et<.3&&(p=!0,w=setTimeout(()=>{w=null,W(t.currentTime)},et*1e3))},stop(K,B){f||(f=!0,w&&(clearTimeout(w),w=null),o.fade(0,K,B),u=K+B+.1)},dispose(){if(!x){x=!0,f=!0,w&&(clearTimeout(w),w=null),M(!1);for(let K of i)yp(t,K);i.length=0,r.disconnect()}},position(){return c&&i[l]?i[l].el.currentTime:0},pause(){if(!(d||x)){d=!0,w&&(clearTimeout(w),w=null,p=!1);for(let K of i)K.resume=!K.el.paused,K.resume&&K.el.pause()}},resume(){if(!(!d||x)){d=!1;for(let K of i){if(!K.resume)continue;K.resume=!1;let B=K.el.play();B&&typeof B.catch=="function"&&B.catch(()=>{})}}}};return X}var Mp=new Set(["play","stinger","duck","stopv","note"]);async function gi(t,e){let n=globalThis.OfflineAudioContext;if(typeof n!="function")throw new Error("renderAudioTrace: no OfflineAudioContext (browser only)");let a=e.sampleRate??44100,r=e.from??0,o=Math.max(.05,e.seconds),s=Math.ceil(o*a),i=new n(e.channels??2,s,a),l=vi({context:i,manifest:e.manifestUrl?void 0:e.manifest??{},manifestUrl:e.manifestUrl||void 0,storageKey:null,seed:e.seed,pauseWhenHidden:!1});if(e.volumes)for(let[m,h]of Object.entries(e.volumes))l.setVolume(m,h);await l.unlock(),await l.preloadAsync();let c=128/a,f=new Map;for(let m of t){let h=m.t-r;if(h<0){if(Mp.has(m.op)&&h<-.25)continue;h=0}if(h>=o)continue;let M=Math.floor(h/c+1e-6),y=f.get(M);y||(y=[],f.set(M,y)),y.push(m)}let u=Math.max(c,e.tickEvery??.1);for(let m=u;m<o;m+=u){let h=Math.floor(m/c+1e-6);f.has(h)||f.set(h,[])}let d=new Map,p=new Map,x=m=>{let h=m.id;switch(m.op){case"play":{let M=l.play(h,m.o);M&&m.h!==void 0&&p.set(m.h,M);break}case"stopv":l.stop(p.get(m.h)??0,m.a);break;case"loop":d.set(m.h,l.loop(h,m.o));break;case"hstop":d.get(m.h)?.stop(m.a);break;case"hgain":d.get(m.h)?.setGain(m.a,m.b);break;case"hpos":d.get(m.h)?.setPosition(m.a,m.b);break;case"music":h===null?l.stopMusic(m.a):l.playMusic(h,{fade:m.a});break;case"amb":l.playAmbience(h,{fade:m.a});break;case"scene":l.setScene(h,{fade:m.a});break;case"stinger":l.stinger(h,m.o);break;case"note":l.note(h,m.a,m.o);break;case"duck":l.duck(m.a,m.b,m.c,m.d);break;case"lowpass":l.setLowpass(m.a,m.b);break;case"volume":l.setVolume(h,m.a);break;case"muted":l.setMuted(m.a);break;case"listener":l.setListener(m.a,m.b);break;default:break}},I=async()=>{for(let m=0;m<200&&l.stats().queued>0;m++)await new Promise(h=>setTimeout(h,10))},b=[...f.keys()].sort((m,h)=>m-h),w=f.get(0);if(w){for(let m of w)x(m);l.update(),await I()}for(let m of b){if(m===0)continue;let h=f.get(m);i.suspend(m*c).then(async()=>{for(let M of h)x(M);l.update(),await I(),i.resume()})}let S=await i.startRendering();return l.dispose(),S}async function wl(t,e){let n=e.sampleRate??44100,a=e.from??0,r=Math.max(.05,e.seconds),o=Math.max(0,e.pre??2),s=t.loop>0?r/t.loop:0,i=s>0&&Math.abs(s-Math.round(s))<1e-6,l=i?Math.min(e.xfade??.5,r/4):0,c=a-o,f=a+r+l,u=t.events(c,f,c),d=await gi(u,{from:0,seconds:f-c,sampleRate:n,manifest:e.manifest,manifestUrl:e.manifestUrl,volumes:e.volumes,seed:e.seed}),p=Math.round(o*n),x=Math.round(r*n),I=Math.round(l*n),b=[];for(let S=0;S<d.numberOfChannels;S++){let m=d.getChannelData(S),h=new Float32Array(x);h.set(m.subarray(p,p+x));for(let M=0;M<I;M++){let y=M/I;h[M]=m[p+M]*y+m[p+x+M]*(1-y)}b.push(h)}return{buffer:{sampleRate:n,numberOfChannels:b.length,length:x,getChannelData:S=>b[S]},seamless:i,xfade:l,events:u.length}}function bi(t){let e=t.numberOfChannels,n=t.length,a=t.sampleRate,r=44+n*e*2,o=new Uint8Array(r),s=new DataView(o.buffer),i=(f,u)=>{for(let d=0;d<u.length;d++)o[f+d]=u.charCodeAt(d)};i(0,"RIFF"),s.setUint32(4,r-8,!0),i(8,"WAVE"),i(12,"fmt "),s.setUint32(16,16,!0),s.setUint16(20,1,!0),s.setUint16(22,e,!0),s.setUint32(24,a,!0),s.setUint32(28,a*e*2,!0),s.setUint16(32,e*2,!0),s.setUint16(34,16,!0),i(36,"data"),s.setUint32(40,n*e*2,!0);let l=[];for(let f=0;f<e;f++)l.push(t.getChannelData(f));let c=44;for(let f=0;f<n;f++)for(let u=0;u<e;u++){let d=Math.max(-1,Math.min(1,l[u][f]));s.setInt16(c,d<0?Math.round(d*32768):Math.round(d*32767),!0),c+=2}return o}function _i(t){let e=0,n=0,a=0;for(let r=0;r<t.numberOfChannels;r++){let o=t.getChannelData(r);for(let s=0;s<o.length;s++){let i=Math.abs(o[s]);i>e&&(e=i),n+=i*i,a++}}return{peakDb:e>0?20*Math.log10(e):-1/0,rmsDb:n>0?10*Math.log10(n/a):-1/0}}var Y6=1/60;var gl=Object.freeze(["master","music","ambience","sfx","ui"]),wp=Object.freeze({master:1,music:.8,ambience:.8,sfx:1,ui:.9}),ki=24,gp=6,Ai=8,bp=12,_p=.5,vp=340,bl=150,lh=780,yo=Object.freeze({off:2e4,pause:900,underwater:520}),kp=Object.freeze({music:2,ambience:2}),Ap=16,ch=.15,Tp=8,fh=2,Sp=Object.freeze(["jump","land","land_*","step*","hit","hit_*","hurt","pickup","ui_*"]),Ep=()=>({music:{},ambience:{},sfx:{},scenes:{}}),uh=Object.freeze({id:"",playing:!1,pending:!1,stop(){},setPosition(){},setGain(){}}),hh=32,qp=Object.freeze(["x","y","gain","pitch","pan","delay","bus","fadeIn","fade","duck","len"]);function vi(t={}){let e=typeof window<"u"?window:null,n=!!t.context,a=e?e.AudioContext||e.webkitAudioContext:void 0,r=e&&e.location?e.location.search:"",o=!n&&/[?&]mute=1(&|$)/.test(r)||t.muted===!0,s=(n||!!a)&&!o,i=s&&!n&&t.stream!==!1&&!/[?&]audiostream=0(&|$)/.test(r)&&!!e&&typeof e.Audio=="function"&&!!a&&typeof a.prototype.createMediaElementSource=="function",l=t.storageKey===void 0?"pixelcore.audio":t.storageKey,c=new Map,f=new Int16Array(Ai+1);for(let[g,T]of Object.entries(t.voiceBudgets??{})){if(c.size>=Ai)break;c.set(g,c.size+1),f[c.size]=Math.max(1,T|0)}let u=new Int16Array(Ai+1),d=new Array(Ai+1).fill(null),p=_0(t.seed===void 0?658704:t.seed),x=(t.sfxCapMB===void 0?Ap:t.sfxCapMB)*1048576,I=Object.assign({},wp),b=!1;try{if(l&&e&&e.localStorage){let g=JSON.parse(e.localStorage.getItem(l)||"null");if(g&&typeof g=="object"){for(let T of gl)typeof g[T]=="number"&&(I[T]=Math.min(1,Math.max(0,g[T])));b=!!g.muted}}}catch{}let w=t.manifest?mh(t.manifest).manifest:Ep(),S="",m=!!t.manifest,h=null,M,y={},L=null,D=null,R=1,W=null,X=!1,K=null,B=0,H=0,et=0,$=t.trace===!0||/[?&]audiotrace=1(&|$)/.test(r),nt=0,U=0,_=[],v=()=>h?h.currentTime:0;function k(g,T,Q,lt,ct,mt,Wt,Vt){let Zt={t:v(),op:g,id:T};if(Q){let $e={};for(let nn of qp)Q[nn]!==void 0&&($e[nn]=Q[nn]);Zt.o=$e}lt!==void 0&&(Zt.h=lt),ct!==void 0&&(Zt.a=ct),mt!==void 0&&(Zt.b=mt),Wt!==void 0&&(Zt.c=Wt),Vt!==void 0&&(Zt.d=Vt),_.push(Zt)}function F(g,T){return{id:T,playing:!1,pending:!1,stop(Q=.12){$&&!nt&&k("hstop",null,null,g,Q)},setPosition(Q,lt){$&&!nt&&k("hpos",null,null,g,Q,lt)},setGain(Q,lt=.05){$&&!nt&&k("hgain",null,null,g,Q,lt)}}}let Z=new Map,N=[],P=0,J=0,A=0,q=1,z=5,C=null,at=0,xt=0,_t=0,qt=0,It=[],Mt=[],it=[];function St(g){return/^([a-z]+:)?\/\//i.test(g)||g.startsWith("/")||g.startsWith("data:")||g.startsWith("mem:")?g:S+g}function rt(g,T){let Q=Z.get(g);return Q||(Q={url:g,kind:T,data:null,buffer:null,fetching:null,decoding:null,failed:!1,used:0,pins:0,bytes:0,core:!1,set:0,hz:0},Z.set(g,Q)),Q}function Tt(g){if(g.data)return Promise.resolve(g.data);if(g.failed||typeof fetch!="function")return Promise.resolve(null);if(!g.fetching){let T=typeof performance<"u"?performance.now():0;g.fetching=fetch(g.url).then(Q=>Q.ok?Q.arrayBuffer():null).then(Q=>(g.fetching=null,!Q||Q.byteLength===0?(g.failed=!0,null):(T&&(z+=(performance.now()-T-z)*.25),g.data=Q,Q)),()=>(g.fetching=null,g.failed=!0,null))}return g.fetching}function vt(g=0){if(n)return h;if(M===void 0){M=null;try{let T=e?e.OfflineAudioContext||e.webkitOfflineAudioContext:void 0;T&&s&&(M=new T(1,1,44100))}catch{M=null}}if(g>0&&g!==44100&&M){let T=wt.get(g);if(T===void 0){T=null;try{T=new M.constructor(1,1,g)}catch{T=null}wt.set(g,T)}if(T)return T}return M||h}let wt=new Map;function Ot(g){if(g.used=++et,g.buffer)return Promise.resolve(g.buffer);let T=vt(g.hz);return g.failed||!T?Promise.resolve(null):(g.decoding||(g.decoding=Tt(g).then(Q=>Q?T.decodeAudioData(Q.slice(0)).then(lt=>lt,()=>(g.failed=!0,null)):null).then(Q=>(g.decoding=null,Q&&(g.buffer=Q,g.kind==="sfx"?(g.bytes=Q.length*Q.numberOfChannels*4,J+=g.bytes,oe(g)):Gt(g.kind)),Q))),g.decoding)}function Gt(g){if(g==="sfx")return;let T=kp[g];for(;;){let Q=0,lt=null;for(let ct of Z.values())ct.kind!==g||!ct.buffer||(Q++,ct.pins===0&&(!lt||ct.used<lt.used)&&(lt=ct));if(Q<=T||!lt)return;lt.buffer=null}}function oe(g){for(;J>x;){let T=null,Q=!0;for(let lt of Z.values()){if(lt.kind!=="sfx"||!lt.buffer||lt.bytes===0||lt.pins>0||lt.core||lt===g)continue;let ct=lt.set===q;(!T||Q&&!ct||ct===Q&&lt.used<T.used)&&(T=lt,Q=ct)}if(!T)return;T.buffer=null,J-=T.bytes,T.bytes=0,A++}}function Y(){for(;P<3&&N.length;){let g=N.shift(),T=Z.get(g.url);if(!T||T.buffer||T.failed)continue;P++,(g.decode&&T.kind==="sfx"&&vt()?Ot(T):Tt(T)).then(()=>{P--,Y()})}}function ut(g,T,Q=!0){let lt=rt(g,T);if(lt.buffer||lt.failed||lt.data&&(T!=="sfx"||!Q))return;let ct=N.find(mt=>mt.url===g);ct?ct.decode=ct.decode||Q:N.push({url:g,decode:Q}),Y()}let Et=[],pt=[],ft=new Map,gt=0,bt=new Float64Array(hh),zt=0,Nt=0;function V(g,T,Q,lt){for(let ct=0;ct<Q;ct++){let mt=g.createGain(),Wt=typeof g.createStereoPanner=="function"?g.createStereoPanner():null;Wt?(le(mt,Wt),le(Wt,T)):le(mt,T),lt.push({gain:mt,pan:Wt,src:null,id:"",start:0,end:0,gen:0,wait:-1,cat:0})}}function Lt(){let g=h,T=g.createDynamicsCompressor();T.threshold.value=-6,T.knee.value=6,T.ratio.value=12,T.attack.value=.003,T.release.value=.15,le(T,g.destination);for(let Q of gl)y[Q]=g.createGain();le(y.master,T),W=g.createBiquadFilter(),W.type="lowpass",W.frequency.value=yo.off,W.Q.value=.7,le(W,y.master),le(y.music,W),le(y.ambience,W),le(y.sfx,y.master),le(y.ui,y.master),L=g.createGain(),le(L,y.music),D=g.createGain(),le(D,y.ambience),V(g,y.sfx,ki,Et),V(g,y.ui,gp,pt),ot(0)}function ot(g){if(!h)return;let T=h.currentTime;for(let Q of gl){let lt=Q==="master"&&b?0:I[Q];g<=0?y[Q].gain.value=lt:y[Q].gain.setTargetAtTime(lt,T,g)}}function j(){try{l&&e&&e.localStorage&&e.localStorage.setItem(l,JSON.stringify(Object.assign({muted:b},I)))}catch{}}function Ht(){return h||!s||(h=t.context||new a({latencyHint:"interactive"}),Lt()),h}let Qt=()=>!!h&&(n||h.state==="running");function Jt(g){let T=null,Q=[],lt=null,ct=null,mt=1.5,Wt=0,Vt=null,Zt=Pt=>w[g][Pt],$e=()=>g==="music"?L:D,nn=Pt=>({loop:Pt.loop!==!1,xfade:Pt.loopXfade||0,duration:Pt.duration,loopStart:Pt.loopStart,loopEnd:Pt.loopEnd,onBlocked:dn});function dn(){i=!1,lt&&(lt.looper.dispose(),lt=null),T&&T.looper.stream&&(T.looper.dispose(),T=null),Vt=null,Pe()}let ua=(Pt,Se)=>{let Ye=Z.get(St(Se.file));return i&&!!h&&!(Ye&&Ye.buffer)&&Pt!==""};function Pe(){if(!Qt()||!m)return;let Pt=h;if(T&&T.id===ct)return;if(!ct){n0(Pt.currentTime,mt);return}let Se=ct,Ye=Zt(Se);if(!Ye){n0(Pt.currentTime,mt);return}if(Vt===Se)return;Vt=Se;let v0=++Wt,Zn=Ye.gain===void 0?1:Ye.gain;if(ua(Se,Ye)){let Be;lt&&lt.id===Se?(Be=lt.looper,lt=null):Be=Ml(Pt,St(Ye.file),$e(),nn(Ye)),Be.ready.then(bn=>{if(Vt===Se&&(Vt=null),v0!==Wt||ct!==Se||!h){Be.dispose();return}let jn=h.currentTime,w0=!!T;if(n0(jn,mt),!bn){Be.dispose();return}Be.start(jn+.02,Zn,w0?mt:Math.min(mt,.8)),T={id:Se,looper:Be,entry:null}});return}let sn=rt(St(Ye.file),g);sn.pins++,Ot(sn).then(Be=>{if(sn.pins--,Vt===Se&&(Vt=null),v0!==Wt||ct!==Se||!h)return;let bn=h.currentTime,jn=!!T;if(n0(bn,mt),!Be)return;let w0=Mi(h,Be,$e(),nn(Ye));sn.pins++,w0.start(bn+.02,Zn,jn?mt:Math.min(mt,.8)),T={id:Se,looper:w0,entry:sn}})}function n0(Pt,Se){T&&(T.looper.stop(Pt,Se),Q.push(T),T=null)}return{get id(){return T?T.id:null},get want(){return ct},get streamed(){return!!T&&T.looper.stream},get elements(){let Pt=lt?lt.looper.elements:0;T&&T.looper.stream&&(Pt+=T.looper.elements);for(let Se of Q)Se.looper.stream&&(Pt+=Se.looper.elements);return Pt},get loops(){return T&&T.looper.stream?T.looper.loops:0},set(Pt,Se){ct=Pt,mt=Se,Pe()},apply:Pe,warm(Pt){if(!Pt||!Qt()||T&&T.id===Pt||Vt===Pt||lt&&lt.id===Pt)return;let Se=Zt(Pt);!Se||!ua(Pt,Se)||(lt&&lt.looper.dispose(),lt={id:Pt,looper:Ml(h,St(Se.file),$e(),nn(Se))})},tick(Pt){T&&T.looper.tick(Pt);for(let Se=Q.length-1;Se>=0;Se--){let Ye=Q[Se];Ye.looper.done(Pt)&&(Ye.looper.dispose(),Ye.entry&&Ye.entry.pins--,Q.splice(Se,1),Gt(g))}},position(Pt){return T?T.looper.position(Pt):0},hold(Pt){T&&(Pt?T.looper.pause():T.looper.resume());for(let Se of Q)Pt?Se.looper.pause():Se.looper.resume()},dispose(){T&&T.looper.dispose();for(let Pt of Q)Pt.looper.dispose();lt&&lt.looper.dispose(),T=null,lt=null,Q.length=0}}}let $t=Jt("music"),Kt=Jt("ambience"),re=null,ce=2;function ie(g){let T=ft.get(g);return T||(T={last:-1,variant:-1,urls:null,tokens:1e3,tAt:0,loud:0,loudAt:-1,calls:0,starts:0,limited:0},ft.set(g,T)),T}function _e(g){let T=ie(g);if(T.urls)return T.urls;let Q=w.sfx[g];if(!Q||!Q.files||!Q.files.length)return null;if(T.urls=Q.files.map(St),Q.hz)for(let lt of T.urls)rt(lt,"sfx").hz=Q.hz;return T.urls}function me(g){if(w.sfx[g]||!w.aliases)return g;let T=w.aliases[g];return T===void 0?g:T}let We=null;function be(g){if(!We){We=new Map;let Q=w.sets;if(Q)for(let lt of Object.keys(Q)){if(lt==="core"||lt==="common")continue;let ct=ue(Q[lt]);for(let mt of ct)We.has(mt)||We.set(mt,ct)}}let T=We.get(g);if(!(!T||t.preloadSfx===!1))for(let Q=0;Q<T.length;Q++)ae(T[Q],!0,!0)}function ue(g){let T=[];if(!g)return T;let Q=Object.keys(w.sfx);for(let lt of g)if(lt.startsWith("set:")){let ct=w.sets&&w.sets[lt.slice(4)];if(ct&&lt!=="set:core"&&lt!=="set:common")for(let mt of ue(ct.filter(Wt=>!Wt.startsWith("set:"))))T.includes(mt)||T.push(mt)}else if(lt.startsWith("category:")){let ct=lt.slice(9);for(let mt of Q)w.sfx[mt].category===ct&&!T.includes(mt)&&T.push(mt)}else if(lt.endsWith("*")){let ct=lt.slice(0,-1);for(let mt of Q)mt.startsWith(ct)&&!T.includes(mt)&&T.push(mt)}else w.sfx[lt]&&!T.includes(lt)&&T.push(lt);return T}function Ue(){if(!(!s||t.preloadSfx===!1||!m))for(let g of ue(w.sets&&w.sets.core||Sp)){let T=_e(g);if(T)for(let Q of T)rt(Q,"sfx").core=!0,ut(Q,"sfx")}}function wn(g,T){let Q=M?44100:h?h.sampleRate:44100,lt=0;for(let ct of Z.values())(ct.core||ct.pins>0)&&(lt+=ct.bytes);for(let ct of g){let mt=_e(ct),Wt=w.sfx[ct];if(mt){if(yt(Wt)){T&&ae(ct,!0,!1);continue}for(let Vt=0;Vt<mt.length;Vt++){let Zt=rt(mt[Vt],"sfx");T&&(Zt.set=q),!Zt.core&&(lt+=Zt.bytes||(Wt.durations&&Wt.durations[Vt]?Wt.durations[Vt]:1)*(Wt.hz||Q)*4,ut(mt[Vt],"sfx",T&&lt<=x))}}}}function Xe(g){let T=w.scenes[g];return ue(w.sets&&w.sets.common).concat(ue(T&&T.sfx)).filter((Q,lt,ct)=>ct.indexOf(Q)===lt)}function An(g){if(!s||t.preloadSfx===!1||!m)return;q++,wn(Xe(g),!0);let T=w.sets;if(T)for(let Q of Object.keys(T))Q!=="core"&&Q!=="common"&&wn(ue(T[Q]),!1);oe(null)}function $n(g,T){let Q=g-B,lt=T-H;Ne=Q/vp,Ne<-1?Ne=-1:Ne>1&&(Ne=1);let ct=Math.sqrt(Q*Q+lt*lt);if(ct<=bl)Ce=1;else if(ct>=lh)Ce=0;else{let mt=1-(ct-bl)/(lh-bl);Ce=mt*mt}}let Ne=0,Ce=1;function xn(g,T,Q,lt,ct){let mt=null,Wt=null,Vt=null,Zt=null,$e=0;u.fill(0),d.fill(null);for(let nn=0;nn<g.length;nn++){let dn=g[nn];if(dn.end<=lt){mt||(mt=dn);continue}(!Vt||dn.start<Vt.start)&&(Vt=dn),dn.id===T&&($e++,(!Wt||dn.start<Wt.start)&&(Wt=dn)),dn.cat>0&&dn.id!==""&&(u[dn.cat]++,(!d[dn.cat]||dn.start<d[dn.cat].start)&&(d[dn.cat]=dn),(!Zt||dn.start<Zt.start)&&(Zt=dn))}if($e>=Q&&Wt&&(Wt.cat>0&&(u[Wt.cat]--,d[Wt.cat]===Wt&&(d[Wt.cat]=null)),Wt===Zt&&(Zt=null),Re(Wt,lt)),ct>0&&u[ct]>=f[ct]&&d[ct]){let nn=d[ct];nn===Zt&&(Zt=null),Re(nn,lt)}if(!mt&&Vt){let nn=Zt||Vt;if(Re(nn,lt),nn.src)try{nn.src.stop(lt)}catch{}mt=nn}return mt}function Re(g,T){if(g.gain.gain.cancelScheduledValues(T),g.gain.gain.setTargetAtTime(0,T,.006),g.src)try{g.src.stop(T+.04)}catch{}g.end=T+.04,g.wait=-1,g.id=""}function Ct(g,T,Q,lt){let mt=h.createBufferSource();mt.buffer=T,mt.playbackRate.value=lt,le(mt,g.gain),mt.start(Q),g.src=mt,g.end=Q+T.duration/lt+.02}let ke=(g,T)=>{g.length<40&&!g.includes(T)&&g.push(T)},G=new Map,yt=g=>!!g&&g.stream===!0&&i&&!!h;function Ft(g,T){let Q=G.get(g);if(!Q){let lt=h,ct=new Audio;ct.preload="auto",ct.preservesPitch=!1,ct.src=St(T.files[0]);let mt=lt.createMediaElementSource(ct),Wt=lt.createGain(),Vt=typeof lt.createStereoPanner=="function"?lt.createStereoPanner():null;le(mt,Wt),Vt?(le(Wt,Vt),le(Vt,y.sfx)):le(Wt,y.sfx),Q={el:ct,src:mt,g:Wt,pan:Vt},G.set(g,Q)}return Q}function Bt(g,T,Q,lt,ct,mt){let Wt=Ft(g,T);Wt.g.gain.cancelScheduledValues(mt),Wt.g.gain.setValueAtTime(Q,mt),Wt.pan&&Wt.pan.pan.setValueAtTime(lt,mt);try{Wt.el.currentTime=0}catch{}Wt.el.playbackRate=ct;let Vt=Wt.el.play();Vt&&typeof Vt.catch=="function"&&Vt.catch(Zt=>{if(!Zt||Zt.name==="AbortError")return;T.stream=!1,Ut++;let $e=ft.get(g);$e&&($e.last=-1,$e.tokens+=1),Ti.gain=Q/(T.gain!==void 0?T.gain:1),Ti.pan=lt,Ti.pitch=ct,ne(g,Ti)})}let Ut=0;function ae(g,T,Q){let lt=w.sfx[g];if(yt(lt)){T&&Qt()&&Ft(g,lt);return}let ct=_e(g);if(ct)for(let mt=0;mt<ct.length;mt++)Q&&(rt(ct[mt],"sfx").set=q),ut(ct[mt],"sfx",T)}function ne(g,T){let Q=++U;$&&!nt&&k("play",g,T,Q);let lt=Dt(g,T);return lt&&$&&fe.set(lt,Q),lt}let fe=new Map;function Dt(g,T){if(!Qt())return 0;let Q=h,lt=Q.currentTime;w.sfx[g]===void 0&&(g=me(g));let ct=w.sfx[g],mt=ie(g);mt.calls++;let Wt=ct&&ct.cooldown!==void 0?ct.cooldown:.02;if(lt-mt.last<Wt)return mt.limited++,gt++,0;let Vt=T&&T.pan!==void 0?T.pan:0,Zt=1;if(T&&T.x!==void 0&&T.y!==void 0&&($n(T.x,T.y),Vt=Ne,Zt=Ce,Zt<=.002))return 0;let $e=ct&&ct.rate!==void 0?ct.rate:bp;if($e>0){let sn=ct&&ct.burst!==void 0?ct.burst:$e<6?2:3,Be=mt.tokens+(lt-mt.tAt)*$e;Be>sn&&(Be=sn);let bn=(T&&T.gain!==void 0?T.gain:1)*Zt;if(lt-mt.loudAt>.6&&(mt.loud=0),mt.tokens=Be,mt.tAt=lt,Be<1||Be<2&&bn<mt.loud*_p)return mt.limited++,gt++,0;mt.tokens=Be-1,bn>=mt.loud&&(mt.loud=bn,mt.loudAt=lt)}if(yt(ct)){mt.last=lt,mt.starts++;let sn=(ct.gain!==void 0?ct.gain:1)*(T&&T.gain!==void 0?T.gain:1)*Zt,Be=T&&T.pitch!==void 0?T.pitch:1;return ct.pitchVar&&(Be*=1+(p()*2-1)*ct.pitchVar),sn*=1+(p()*2-1)*(ct.gainVar!==void 0?ct.gainVar:.05),Bt(g,ct,sn,Vt,Be,lt),0}let dn=T&&T.bus==="ui"||ct&&ct.bus==="ui"||(!T||!T.bus)&&g.startsWith("ui_")?pt:Et,ua=ct&&ct.category?c.get(ct.category)??0:0,Pe=xn(dn,g,ct&&ct.max!==void 0?ct.max:3,lt,ua);if(!Pe)return 0;mt.last=lt,mt.starts++;let n0=lt+(T&&T.delay?T.delay:0),Pt=(ct&&ct.gain!==void 0?ct.gain:1)*(T&&T.gain!==void 0?T.gain:1)*Zt,Se=T&&T.pitch!==void 0?T.pitch:1;ct&&ct.pitchVar&&(Se*=1+(p()*2-1)*ct.pitchVar),Pt*=1+(p()*2-1)*(ct&&ct.gainVar!==void 0?ct.gainVar:.05);let Ye=null,v0=null,Zn=_e(g);if(Zn){let sn=Zn.length===1?0:Math.floor(p()*Zn.length);Zn.length>1&&sn===mt.variant&&(sn=(sn+1)%Zn.length);let Be=rt(Zn[sn],"sfx");if(Be.buffer)Ye=Be.buffer,Be.used=++et;else if(!Be.failed){for(let jn=0;jn<Zn.length&&!Ye;jn++){let w0=Z.get(Zn[jn]);w0&&w0.buffer&&(Ye=w0.buffer,w0.used=++et,sn=jn)}be(g);let bn=Ot(Be);!Ye&&!n&&(Be.data||z<60)&&(v0=bn)}mt.variant=sn,ct.gains&&ct.gains[sn]!==void 0&&(Pt*=ct.gains[sn])}else ct||ke(It,g);if(Pe.gen++,Pe.id=g,Pe.start=lt,Pe.wait=-1,Pe.cat=ua,Pe.gain.gain.cancelScheduledValues(lt),Pe.gain.gain.setValueAtTime(Pt,lt),Pe.pan&&Pe.pan.pan.setValueAtTime(Vt,lt),Ye)Ct(Pe,Ye,n0,Se);else if(v0){let sn=Pe.gen;Pe.src=null,Pe.wait=sn,Pe.end=n0+ch+.05,at++,ke(Mt,g),v0.then(Be=>{if(!h||Pe.wait!==sn||Pe.gen!==sn)return;Pe.wait=-1;let bn=h.currentTime,jn=bn-lt;Be&&jn<=ch?(Ct(Pe,Be,Math.max(n0,bn),Se),jn*1e3>xt&&(xt=jn*1e3)):Be?(qt++,Pe.end=bn):(_t++,ke(it,g),Pe.end=bn+xi(h,Pe.gain,g,{pitch:Se,when:Math.max(n0,bn)})+.03)})}else Pe.src=null,_t++,ke(it,g),Pe.end=n0+xi(Q,Pe.gain,g,{pitch:Se,when:n0})+.03;return((dn===pt?ki:0)+dn.indexOf(Pe)+1)*65536+(Pe.gen&65535)}function De(g,T=.03){if($&&!nt&&g&&k("stopv",null,null,fe.get(g)??0,T),!h||!g)return;let Q=Math.floor(g/65536)-1,lt=g&65535,ct=Q<ki?Et[Q]:pt[Q-ki];if(!ct||(ct.gen&65535)!==lt)return;let mt=h.currentTime;if(!(ct.end<=mt)){if(ct.wait=-1,ct.gain.gain.cancelScheduledValues(mt),ct.gain.gain.setTargetAtTime(0,mt,Math.max(.004,T/4)),ct.src)try{ct.src.stop(mt+T+.02)}catch{}ct.end=mt+T+.02}}let te=[];function cn(g){let T=0;for(let Q=0;Q<te.length;Q++)te[Q].id===g&&te[Q].playing&&T++;return T>fh?Math.sqrt(fh/T):1}function Ie(g,T){if(!g._node||!h)return;let Q=0,lt=1;g._pos&&($n(g._x,g._y),Q=Ne,lt=Ce);let ct=h.currentTime;g._node.gain.setTargetAtTime(g._base*g._gain*lt*cn(g.id),ct,T),g._pan&&g._pan.pan.setTargetAtTime(Q,ct,T)}function Xt(g){for(let T=0;T<te.length;T++)te[T].id===g&&te[T].playing&&Ie(te[T],.05)}function At(g,T){let Q=++U;if($&&!nt&&k("loop",g,T,Q),!s)return $?F(Q,g):uh;m&&w.sfx[g]===void 0&&(g=me(g));let lt=w.sfx[g],ct=0;for(let Wt=0;Wt<te.length;Wt++)te[Wt].id===g&&te[Wt].playing&&ct++;if(ct>=(lt&&lt.maxLoops!==void 0?lt.maxLoops:Tp))return $?F(Q,g):uh;let mt={id:g,playing:!0,pending:!0,_x:T&&T.x!==void 0?T.x:0,_y:T&&T.y!==void 0?T.y:0,_pos:!!(T&&T.x!==void 0&&T.y!==void 0),_gain:T&&T.gain!==void 0?T.gain:1,_base:1,_pitch:T&&T.pitch!==void 0?T.pitch:1,_fadeIn:T&&T.fadeIn!==void 0?T.fadeIn:.08,_node:null,_pan:null,_looper:null,_synth:null,_stopAt:1/0,_serial:Q,stop(Wt=.12){if($&&!nt&&k("hstop",null,null,Q,Wt),!mt.playing)return;if(mt.playing=!1,!h||!mt._node){mt._stopAt=-1;return}let Vt=h.currentTime;mt._looper&&mt._looper.stop(Vt,Wt),mt._synth&&mt._synth.stop(Wt),mt._stopAt=Vt+Wt+.1,Xt(mt.id)},setPosition(Wt,Vt){$&&!nt&&k("hpos",null,null,Q,Wt,Vt),mt._x=Wt,mt._y=Vt,mt._pos=!0,Ie(mt,.03)},setGain(Wt,Vt=.05){$&&!nt&&k("hgain",null,null,Q,Wt,Vt),mt._gain=Wt,Ie(mt,Math.max(.005,Vt/3))}};return te.push(mt),Qt()&&xe(mt),mt}function xe(g){let T=h;w.sfx[g.id]===void 0&&(g.id=me(g.id));let Q=g.id,lt=w.sfx[Q];g.pending=!1,g._base=lt&&lt.gain!==void 0?lt.gain:1;let ct=T.createGain(),mt=typeof T.createStereoPanner=="function"?T.createStereoPanner():null;mt?(le(ct,mt),le(mt,y.sfx)):le(ct,y.sfx),g._node=ct,g._pan=mt,ct.gain.value=0,Ie(g,.005),cn(Q)<1&&Xt(Q);let Wt=_e(Q),Vt=Zt=>{if(!(!g.playing||!h||!g._node))if(Zt){let $e=lt&&lt.loopXfade!==void 0?lt.loopXfade:0;g._looper=Mi(h,Zt,g._node,{loop:!0,xfade:$e,rate:g._pitch}),g._looper.start(h.currentTime+.01,1,g._fadeIn)}else lt||ke(It,Q),_t++,ke(it,Q),g._synth=ah(h,g._node,Q,{gain:1})};if(Wt){let Zt=rt(Wt[0],"sfx");Zt.buffer?(Zt.used=++et,Vt(Zt.buffer)):(be(Q),Ot(Zt).then(Vt))}else Vt(null)}let jt=new Map,en=new Map;function gn(g,T){let Q=en.get(g);if(!Q){let lt=h,ct=new Audio;ct.preload="auto",ct.src=St(T.file);let mt=lt.createMediaElementSource(ct),Wt=lt.createGain();le(mt,Wt),le(Wt,y.music),Q={el:ct,src:mt,g:Wt},en.set(g,Q)}return Q}function Nn(){if(!(!i||!Qt()||!m))for(let g of Object.keys(w.music)){let T=w.music[g];T.loop===!1&&gn(g,T)}}function Un(){if(!h)return;let g=h.currentTime;$t.tick(g),Kt.tick(g);let T=$t.want,Q=T?w.music[T]:void 0,lt=Q&&Q.duckAmbience!==void 0?Q.duckAmbience:1;lt!==R&&D&&(D.gain.cancelScheduledValues(g),D.gain.setTargetAtTime(lt,g,lt<R?.2:.5),R=lt);for(let ct=te.length-1;ct>=0;ct--){let mt=te[ct];mt._looper&&mt._looper.tick(g),g>mt._stopAt&&(mt._looper&&mt._looper.dispose(),mt._node&&mt._node.disconnect(),mt._pan&&mt._pan.disconnect(),mt._node=null,mt._pan=null,mt._looper=null,mt._synth=null,te.splice(ct,1))}for(let ct=hn.length-1;ct>=0;ct--)hn[ct].done(g)&&(hn[ct].dispose(),hn.splice(ct,1))}let hn=[];function yn(){if(!X){X=!0,ve.unlocked=!0,Yn(),!n&&!K&&(K=setInterval(Un,120)),on(),Ue();for(let g=0;g<te.length;g++)te[g].pending&&te[g].playing&&xe(te[g])}}function on(){if(m){if(re!==null){let g=w.scenes[re];g&&($t.set(g.music||null,ce),Kt.set(g.ambience||null,ce)),re=null,Nn()}$t.apply(),Kt.apply()}}function Jn(){let g=Ht();if(!g)return Promise.resolve(!1);if(n)return yn(),Promise.resolve(!0);let T=g;return T.state==="running"?(yn(),Promise.resolve(!0)):T.resume().then(()=>(T.state==="running"&&yn(),T.state==="running"),()=>!1)}let Cn=["pointerdown","keydown","touchend"],Ra=()=>{Jn()},fa=!1;function Va(){if(!(!e||!s||n||fa)){fa=!0;for(let g of Cn)e.addEventListener(g,Ra,{capture:!0,passive:!0})}}function Yn(){if(!(!e||!fa)){fa=!1;for(let g of Cn)e.removeEventListener(g,Ra,{capture:!0})}}Va();let e0=!1;e&&s&&!n&&t.pauseWhenHidden!==!1&&e.document&&e.document.addEventListener("visibilitychange",()=>{let g=h;!g||!X||(e.document.hidden?g.state==="running"&&(e0=!0,$t.hold(!0),Kt.hold(!0),g.suspend()):e0&&(e0=!1,g.resume(),$t.hold(!1),Kt.hold(!1)))});function Fe(){m=!0,ft.clear(),We=null,Ue(),C!==null&&An(C),X&&on()}let ye;if(t.manifest)S=t.manifestUrl?t.manifestUrl.replace(/[^/]*$/,""):"",ye=Promise.resolve();else if(!s||typeof fetch!="function"||!t.manifestUrl)m=!0,ye=Promise.resolve();else{let g=t.manifestUrl;S=g.replace(/[^/]*$/,""),ye=fetch(g).then(T=>T.ok?T.json():null).then(T=>{T&&typeof T=="object"&&(w=mh(T).manifest,ve.manifest=w)},()=>{}).then(Fe)}let ve={enabled:s,unlocked:!1,ready:ye,manifest:w,manifestUrl:t.manifestUrl??"",seed:t.seed===void 0?658704:t.seed,get context(){return h},unlock:Jn,trace(g=!0){$=!!g,g&&(_=[])},get tracing(){return $},traceEvents(){return _},setClock(g){v=g},async preloadAsync(g){if(!s)return;await ye;let T=g?ue(g):Object.keys(w.sfx),Q=[];for(let lt of T){let ct=_e(lt);if(ct)for(let mt of ct)Q.push(Ot(rt(mt,"sfx")))}await Promise.all(Q)},update:Un,setVolume(g,T){$&&!nt&&k("volume",g,null,void 0,T),g in I&&(I[g]=Math.min(1,Math.max(0,T)),ot(.02),j())},getVolume(g){return I[g]===void 0?0:I[g]},setMuted(g){$&&!nt&&k("muted",null,null,void 0,!!g),b=!!g,ot(.02),j()},get muted(){return b||!s},setListener(g,T){if(!(g===B&&T===H)){$&&!nt&&k("listener",null,null,void 0,g,T),B=g,H=T;for(let Q=0;Q<te.length;Q++)te[Q]._pos&&te[Q].playing&&Ie(te[Q],.04)}},play:ne,stop:De,loop:At,sfxLoop(g){if(!g||typeof g.id!="string")return null;let T=g.key===void 0?g.id:String(g.key),Q=jt.get(T);if(g.on===!1)return Q&&(Q.stop(g.fade===void 0?.15:g.fade),jt.delete(T)),null;if(Q&&Q.playing&&(Q.id===g.id||Q.id===me(g.id)))return g.x!==void 0&&g.y!==void 0&&Q.setPosition(g.x,g.y),g.gain!==void 0&&Q.setGain(g.gain),Q;Q&&(Q.stop(.1),jt.delete(T));let lt=At(g.id,g);return lt.playing&&jt.set(T,lt),lt},sfxLoopOn(g){let T=jt.get(String(g));return!!T&&T.playing},stopLoops(g=.1){for(let T of jt.values())T.stop(g);jt.clear()},ui(g,T=1){return dh.gain=T,ne(g,dh)},playMusic(g,T){let Q=T&&T.fade!==void 0?T.fade:1.5;$&&!nt&&k("music",g,null,void 0,Q),$t.set(g,Q)},stopMusic(g=1.5){$&&!nt&&k("music",null,null,void 0,g),$t.set(null,g)},playAmbience(g,T){let Q=T&&T.fade!==void 0?T.fade:2;$&&!nt&&k("amb",g,null,void 0,Q),Kt.set(g,Q)},setScene(g,T){ce=T&&T.fade!==void 0?T.fade:2,$&&!nt&&k("scene",g,null,void 0,ce),re=g,C!==g&&(C=g,An(g)),ve.preloadScene(g),Qt()&&on()},preloadScene(g){if(!s||!m)return;let T=w.scenes[g];T&&(i?($t.warm(T.music),Kt.warm(T.ambience)):(T.music&&w.music[T.music]&&ut(St(w.music[T.music].file),"music"),T.ambience&&w.ambience[T.ambience]&&ut(St(w.ambience[T.ambience].file),"ambience")),g!==C&&t.preloadSfx!==!1&&wn(Xe(g),!1))},preload(g){if(!(!s||!m))for(let T of ue(g))ae(T,!0,!0)},stinger(g,T){if($&&!nt&&k("stinger",g,T),!!Qt()){nt++;try{ve._stinger(g,T)}finally{nt--}}},_stinger(g,T){let Q=h;!w.music[g]&&w.aliases&&w.aliases[g]&&(g=w.aliases[g]);let lt=w.music[g],ct=T&&T.duck!==void 0?T.duck:.3,mt=(T&&T.gain!==void 0?T.gain:1)*(lt&&lt.gain!==void 0?lt.gain:1);if(!lt){ve.duck(ct,.8),ne(g,Rp);return}let Wt=()=>{let Zt=rt(St(lt.file),"sfx");Ot(Zt).then($e=>{if(!h)return;if(!$e){ve.duck(ct,.8),xi(Q,y.music,"pickup",{gain:mt});return}let nn=Mi(h,$e,y.music,{loop:!1});nn.start(h.currentTime+.01,mt,0),hn.push(nn),ve.duck(ct,Math.max(.3,$e.duration-.6))})},Vt=Z.get(St(lt.file));if(i&&!(Vt&&Vt.buffer)){let Zt=gn(g,lt);Zt.g.gain.cancelScheduledValues(Q.currentTime),Zt.g.gain.setValueAtTime(mt,Q.currentTime);try{Zt.el.currentTime=0}catch{}let $e=Zt.el.play();$e&&typeof $e.catch=="function"&&$e.catch(nn=>{!nn||nn.name==="AbortError"||(nn.name==="NotAllowedError"&&(i=!1),Wt())}),ve.duck(ct,Math.max(.3,(lt.duration||3)-.6));return}Wt()},duck(g=.35,T=1,Q=.08,lt=.9){if($&&!nt&&k("duck",null,null,void 0,g,T,Q,lt),!h||!L)return;let ct=h.currentTime,mt=L.gain;mt.cancelScheduledValues(ct),mt.setTargetAtTime(g,ct,Q/3),mt.setTargetAtTime(1,ct+Q+T,lt/3)},setLowpass(g,T=.25){if($&&!nt&&k("lowpass",null,null,void 0,g,T),!h||!W)return;let Q=typeof g=="number"?g:g===!0?yo.pause:g===!1?yo.off:yo[g]||yo.off,lt=h.currentTime;W.frequency.cancelScheduledValues(lt),W.frequency.setTargetAtTime(Q,lt,Math.max(.005,T/3)),W.Q.setTargetAtTime(g==="underwater"?1.6:.7,lt,.05)},registerBuffer(g,T,Q="sfx"){let lt=rt(St(g),Q);lt.buffer=T,lt.failed=!1,lt.pins++},stats(){let g=0,T=0,Q=0,lt=0,ct=0;for(let Zt of Z.values())Zt.buffer&&(g++,Q+=Zt.buffer.length*Zt.buffer.numberOfChannels*4,Zt.core&&(lt+=Zt.bytes)),Zt.data&&(ct+=Zt.data.byteLength),Zt.failed&&T++;let mt=h?h.currentTime:0,Wt=0;for(let Zt of Et)Zt.end>mt&&Wt++;for(let Zt of pt)Zt.end>mt&&Wt++;let Vt=Zt=>Math.round(Zt/1048576*10)/10;return{enabled:s,unlocked:X,state:h?h.state:"none",time:mt,music:$t.id,musicWanted:$t.want,ambience:Kt.id,ambienceWanted:Kt.want,musicPos:$t.position(mt),voices:Wt,loops:te.length,files:Z.size,decoded:g,failed:T,queued:N.length+P,decodedMB:Vt(Q),sfxIds:Object.keys(w.sfx).length,musicIds:Object.keys(w.music).length,sfxMB:Vt(J),capMB:Vt(x),coreMB:Vt(lt),compressedMB:Vt(ct),evictions:A,streaming:i,musicStreamed:$t.streamed,ambienceStreamed:Kt.streamed,streams:$t.elements+Kt.elements+en.size+G.size,musicLoops:$t.loops,sfxStreams:G.size,streamFallbacks:Ut,decks:h?sh(h).made:0,scene:C,ambienceDuck:R,deferred:at,lateMaxMs:Math.round(xt*10)/10,lateIds:Mt.slice(),dropped:qt,fallbacks:_t,fallbackIds:it.slice(),missing:It.slice(),limited:gt,notesPlayed:zt,notesDropped:Nt}},note(g,T,Q){if($&&!nt&&k("note",g,Q,void 0,T),!Qt())return 0;let lt=h,ct=lt.currentTime+(Q&&Q.delay?Math.max(0,Q.delay):0),mt=-1;for(let Vt=0;Vt<hh;Vt++)if(bt[Vt]<=ct){mt=Vt;break}if(mt<0)return Nt++,0;let Wt=ih(lt,L??y.music,g,T===0?0:oh(T),{len:Q&&Q.len,gain:Q&&Q.gain!==void 0?Q.gain:1,when:ct});return bt[mt]=ct+Wt,zt++,Wt},idStats(g){let T=ft.get(g);return T?{calls:T.calls,starts:T.starts,limited:T.limited}:{calls:0,starts:0,limited:0}},dispose(){K&&(clearInterval(K),K=null),Yn(),$t.dispose(),Kt.dispose();for(let g of en.values()){g.el.pause(),g.el.removeAttribute("src");try{g.el.load()}catch{}g.src.disconnect(),g.g.disconnect()}for(let g of G.values()){g.el.pause(),g.el.removeAttribute("src");try{g.el.load()}catch{}g.src.disconnect(),g.g.disconnect(),g.pan&&g.pan.disconnect()}if(en.clear(),G.clear(),jt.clear(),h&&!n){let g=h;g.state!=="closed"&&g.close()}h=null}};return t.manifest&&Ue(),ve}var dh={bus:"ui",gain:1},Rp={gain:1},Ti={gain:1,pan:0,pitch:1};function mh(t){let e=[],n=[],a={music:{},ambience:{},sfx:{},scenes:{}};if(!t||typeof t!="object")return e.push("manifest is not an object"),{manifest:a,errors:e,warnings:n};let r=i=>typeof i=="number"&&Number.isFinite(i);for(let i of["music","ambience"]){let l=t[i]||{};for(let c of Object.keys(l)){let f=l[c];if(!f||typeof f.file!="string"||!f.file){e.push(`${i}.${c}: needs a "file"`);continue}for(let u of["duration","loopXfade","loopStart","loopEnd","gain","duckAmbience"])f[u]!==void 0&&!r(f[u])&&e.push(`${i}.${c}.${u}: not a number`);r(f.loopStart)&&r(f.loopEnd)&&f.loopEnd<=f.loopStart&&e.push(`${i}.${c}: loopEnd <= loopStart`),a[i][c]={...f}}}let o=t.sfx||{};for(let i of Object.keys(o)){let l=o[i];if(!l||!Array.isArray(l.files)||!l.files.length||!l.files.every(c=>typeof c=="string"&&c)){e.push(`sfx.${i}: needs "files": [non-empty strings]`);continue}for(let c of["gain","pitchVar","gainVar","max","cooldown","rate","burst","maxLoops","loopXfade","hz"])l[c]!==void 0&&!r(l[c])&&e.push(`sfx.${i}.${c}: not a number`);l.gains!==void 0&&(!Array.isArray(l.gains)||l.gains.length!==l.files.length)&&n.push(`sfx.${i}.gains: length differs from files`),a.sfx[i]={...l}}if(t.sets&&typeof t.sets=="object"){let i={};for(let l of Object.keys(t.sets)){let c=t.sets[l];if(!Array.isArray(c)){e.push(`sets.${l}: not a list`);continue}i[l]=c.filter(f=>typeof f=="string");for(let f of i[l])ph(a,f,t.sets)||n.push(`sets.${l}: "${f}" matches no sfx`)}a.sets=i}let s=t.scenes||{};for(let i of Object.keys(s)){let l=s[i]||{};l.music&&!a.music[l.music]&&n.push(`scenes.${i}.music: no music "${l.music}"`),l.ambience&&!a.ambience[l.ambience]&&n.push(`scenes.${i}.ambience: no ambience "${l.ambience}"`);let c=Array.isArray(l.sfx)?l.sfx.filter(f=>typeof f=="string"):[];for(let f of c)ph(a,f,t.sets)||n.push(`scenes.${i}.sfx: "${f}" matches no sfx`);a.scenes[i]={music:l.music,ambience:l.ambience,sfx:c}}if(t.aliases&&typeof t.aliases=="object"){let i={};for(let l of Object.keys(t.aliases)){let c=t.aliases[l];if(typeof c!="string"||!a.sfx[c]){n.push(`aliases.${l}: no sfx "${c}"`);continue}i[l]=c}a.aliases=i}return t.meta&&typeof t.meta=="object"&&(a.meta={...t.meta}),{manifest:a,errors:e,warnings:n}}function ph(t,e,n){let a=Object.keys(t.sfx);if(e.startsWith("set:"))return!!(n&&n[e.slice(4)]);if(e.startsWith("category:")){let r=e.slice(9);return a.some(o=>t.sfx[o].category===r)}if(e.endsWith("*")){let r=e.slice(0,-1);return a.some(o=>o.startsWith(r))}return!!t.sfx[e]}ee();var Si=1<<20,Ea=t=>Math.round(t*10)/10;function Mo(t,e=0,n=new Set){if(t===null||typeof t!="object")return typeof t=="function"?void 0:typeof t=="number"&&!Number.isFinite(t)?String(t):t;if(n.has(t)||e>6)return"[\u2026]";if(n.add(t),ArrayBuffer.isView(t))return Array.from(t).slice(0,256);if(Array.isArray(t))return t.slice(0,256).map(r=>Mo(r,e+1,n));let a={};for(let r of Object.keys(t)){let o=Mo(t[r],e+1,n);o!==void 0&&(a[r]=o)}return a}function xh(t,e={}){let n=e.target??globalThis,a=e.name??"__px",r=null,o=()=>{let l=t.stack||[];for(let c=l.length-1;c>=0;c--)if(l[c].scene&&l[c].scene.score)return l[c].scene.score;return null},s=()=>({frame:t.loop.frame,tick:t.tick,sceneTick:t.sceneTick,scene:t.sceneName,fps:Math.round(t.fps*10)/10,paused:t.loop.paused}),i={get ready(){return!!t.ready},set ready(l){t.ready=l},stats(){return{...t.renderer&&t.renderer.stats?t.renderer.stats:{},...s(),enterMs:Ea(t.enterMs||0),bake:t.bake?{totalMs:Ea(t.bake.totalMs),msPerScreen:Ea(t.bake.msPerScreen)}:null}},state(){let l=t.scene,c=t.camera,f={...s(),time:t.renderer&&Number.isFinite(t.renderer.time)?t.renderer.time:t.tick/60,cam:c?{x:c.x,y:c.y}:null};return l&&typeof l.inspect=="function"&&Object.assign(f,Mo(l.inspect(t))),f},boxes(){let l=t.scene,c=t.camera||{x:0,y:0};return!l||typeof l.boxes!="function"?[]:(l.boxes(t)||[]).map(f=>({name:String(f.name),x:+f.x,y:+f.y,w:+f.w,h:+f.h,vx:Math.round(+f.x-Math.floor(c.x)),vy:Math.round(+f.y-Math.floor(c.y)),...f.role?{role:String(f.role)}:null,...f.state?{state:String(f.state)}:null}))},figures(){let l=t.renderer;if(!l||typeof l.capture!="function")return null;let c=-1/0,f=[];for(let x of mo())ho(x.name)&&x.t>c&&(c=x.t);for(let x of mo())ho(x.name)&&x.t===c&&f.push(x.name);if(!f.length)return null;t.loop.step(0);let u=t.camera||{x:0,y:0},d=t.scene,p={};if(d&&typeof d.boxes=="function")for(let x of d.boxes(t)||[])x&&x.role&&(p[String(x.name)]=String(x.role));return Mo(Ku(l.capture("final"),{camX:u.x,camY:u.y,names:f,roles:p}))},bake(){return t.bake?{...t.bake,totalMs:Ea(t.bake.totalMs),msPerScreen:Ea(t.bake.msPerScreen),enterMs:Ea(t.enterMs||0),stages:t.bake.stages.map(l=>({name:l.name,ms:Ea(l.ms)}))}:t.enterMs?{scene:t.sceneName,enterMs:Ea(t.enterMs),stages:[],totalMs:0,msPerScreen:0,warnings:[]}:null},step(l=1){return t.loop.pause(!0),typeof t.releaseTime=="function"?t.releaseTime():t.timeOverride=null,t.loop.step(Math.max(0,l|0)),s()},pause(l=!0){return!l&&typeof t.releaseTime=="function"&&t.releaseTime(),t.loop.pause(!!l),t.loop.paused},async time(l){return await t.seek(Number(l)||0),s()},set(l){let c={};for(let u of Object.keys(l||{})){let d=l[u];u==="cam"?typeof t.setCam=="function"?t.setCam(d):t.camOverride=d&&Number.isFinite(d.x)&&Number.isFinite(d.y)?{x:+d.x,y:+d.y}:null:u==="hud"?t.hud=!!d:u==="view"&&t.renderer?t.renderer.debugView=String(d):u==="env"&&t.renderer&&t.renderer.patchEnvironment?t.renderer.patchEnvironment(d):c[u]=d}if(Object.keys(c).length){Object.assign(t.extras,c);let u=t.scene;u&&typeof u.set=="function"&&u.set(c,t)}t.loop.paused&&t.loop.step(0);let f=t.camOverride?{x:t.camOverride.x,y:t.camOverride.y}:t.camName&&t.camera?{x:t.camera.x,y:t.camera.y}:null;return t.camName?{...s(),cam:f,camName:t.camName}:{...s(),cam:f}},capture(l="final",c=1){let f=t.renderer;return!f||typeof f.captureDataURL!="function"?null:(t.loop.step(0),f.captureDataURL(l,c))},layers(){return t.layers.map(l=>({name:l.name,z:l.z,parallax:l.parallax}))},lights(){let l=t.renderer,c=l&&typeof l.frameLights=="function"?l.frameLights():null;return Array.isArray(c)?c:[]},env(){let l=t.renderer?t.renderer.environment:null;return!l||typeof l!="object"?null:Mo({palette:typeof l.palette=="string"?l.palette:null,litClamp:l.litClamp,emissiveGain:l.emissiveGain,lights:l.lights,bloom:l.bloom,grade:l.grade})},get input(){return t.input.script},audio:{events(){let l=t.audio;return l&&typeof l.traceEvents=="function"?l.traceEvents().slice():[]},score(){let l=o();return l?{loop:l.loop,beds:(l.beds||[]).map(c=>c.id),hits:l.hits??0}:null},async render(l){let c=t.audio;if(!c||typeof c.traceEvents!="function")return null;let f={};for(let p of["master","music","ambience","sfx","ui"])f[p]=c.getVolume(p);if(l.score){let p=o();if(!p)return{error:"the scene has no score (give it score: createScore({ \u2026 }), sound.md \xA79)"};let x=await wl(p,{from:l.from??0,seconds:l.seconds,manifest:c.manifest,manifestUrl:c.manifestUrl,volumes:f,seed:c.seed});return r=bi(x.buffer),{bytes:r.length,chunks:Math.ceil(r.length/Si),sampleRate:x.buffer.sampleRate,channels:x.buffer.numberOfChannels,events:x.events,seamless:x.seamless,xfade:x.xfade,loop:p.loop,..._i(x.buffer)}}let u=c.traceEvents(),d=await gi(u,{from:l.from??0,seconds:l.seconds,manifest:c.manifest,manifestUrl:c.manifestUrl,volumes:f,seed:c.seed});return r=bi(d),{bytes:r.length,chunks:Math.ceil(r.length/Si),sampleRate:d.sampleRate,channels:d.numberOfChannels,events:u.length,..._i(d)}},chunk(l){if(!r)return"";let c=r.subarray(l*Si,Math.min(r.length,(l+1)*Si)),f="";for(let u=0;u<c.length;u+=32768)f+=String.fromCharCode.apply(null,c.subarray(u,u+32768));return btoa(f)}},get renderer(){return t.renderer},get app(){return t}};try{n[a]=i}catch{}return i}var iS=new Float32Array(2);ee();function Ip(){let t,e=function(){};return t=new Proxy(e,{get(n,a){if(a===Symbol.toPrimitive)return r=>r==="string"?"":0;if(a!=="then")return a==="length"?0:t},apply(){return t},set(){return!0}}),t}function yh(t=In().w,e=In().h){let n=Ip(),a=[],r={headless:!0,width:t,height:e,time:0,camera:{x:0,y:0},stats:{drawCalls:0,lights:0},lightPending:!1,skyPending:!1,layersPending:!1,contextLost:!1,debugView:"final",layers:[],env:null,batch:n,fx:n,ui:n,begin(o,s){r.camera.x=o?o.x:0,r.camera.y=o?o.y:0,s!==void 0&&(r.time=s),a.length=0},end(){},setLayers(o){r.layers=o},setEnvironment(o){r.env=o},get environment(){return r.env},preloadPalette(){},addLight(o){o&&a.length<64&&a.push(o)},frameLights(){return a.map(o=>({name:typeof o.name=="string"?o.name:"",x:o.x,y:o.y,radius:o.radius,kind:typeof o.kind=="string"?o.kind:"pool",intensity:o.intensity??1,color:o.color?[o.color[0],o.color[1],o.color[2]]:[1,1,1]}))},finishLight(){},finishSky(){},settle(){},capture(){return null},captureDataURL(){return null},setScreenShake(){},clientToView(o,s){return{x:o,y:s}},dispose(){}};return new Proxy(r,{get(o,s){return s in o?o[s]:n}})}function _l(t=""){let e={},n=t.startsWith("?")?t.slice(1):t;for(let s of n.split("&")){if(!s)continue;let i=s.indexOf("="),l=decodeURIComponent(i<0?s:s.slice(0,i));e[l]=i<0?"1":decodeURIComponent(s.slice(i+1).replace(/\+/g," "))}let a={raw:e},r=s=>{let i=Number(e[s]);return e[s]!==void 0&&Number.isFinite(i)?i:void 0},o=s=>e[s]!==void 0&&e[s]!=="0"&&e[s]!=="false";if(r("seed")!==void 0&&(a.seed=r("seed")>>>0),e.paused!==void 0&&(a.paused=o("paused")),r("t")!==void 0&&(a.t=r("t")),e.cam){let[s,i]=e.cam.split(",").map(Number);e.cam.includes(",")&&Number.isFinite(s)&&Number.isFinite(i)?a.cam={x:s,y:i}:a.camName=e.cam}if(e.view&&(a.view=e.view),e.nohud!==void 0&&(a.nohud=o("nohud")),(e.q==="high"||e.q==="med"||e.q==="low"||e.q==="auto")&&(a.q=e.q),e.nopasses&&(a.nopasses=e.nopasses),(o("nofx")||e.nopasses!==void 0&&e.nopasses.split(",").map(s=>s.trim()).includes("fx"))&&(a.nofx=!0),o("noair")&&(a.noair=!0),o("baketime")&&(a.baketime=!0),e.mute!==void 0&&(a.mute=o("mute")),r("scale")!==void 0&&(a.scale=r("scale")),e.env)try{let s=JSON.parse(e.env);s&&typeof s=="object"&&!Array.isArray(s)?a.env=s:a.envError="not a JSON object"}catch(s){a.envError=String(s.message||s)}return a}function Lp(t,e,n){let r=(typeof t=="string"?_l(t).raw:t&&typeof t.raw=="object"&&t.raw!==null?t.raw:t||{})[e];if(r===void 0)return n;if(typeof n=="number"){let o=Number(r);return r.trim()!==""&&Number.isFinite(o)?o:n}return typeof n=="boolean"?!(r==="0"||r==="false"||r==="off"||r==="no"):r}function Mh(t,e){let n=e??(typeof location<"u"?location.search:""),a=_l(n);return a.env?wo(t,a.env):t}function wo(t,e){if(!e)return t;let n={...t};for(let a of Object.keys(e)){let r=e[a],o=n[a];n[a]=r&&typeof r=="object"&&!Array.isArray(r)&&o&&typeof o=="object"&&!Array.isArray(o)?wo(o,r):r}return n}async function wh(t){let e=globalThis,n=typeof t.params=="object"?t.params:_l(t.params??(e.location?String(e.location.search):"")),a=Dl(),r=t.renderer&&typeof t.renderer=="object"&&t.renderer.width>0&&t.renderer.height>0?t.renderer:null,o=t.width??(r?r.width:a.w),s=t.height??(r?r.height:a.h);Fo(o,s,t.unit??(a.w===o&&a.h===s?a.k:void 0));let i=null;if(t.renderer&&typeof t.renderer=="object")i=t.renderer;else if(e.__PX_NODE_RUN__)i=yh(o,s);else if(t.canvas||typeof t.renderer=="function"){let d={width:o,height:s,...t.rendererOptions??{}};n.q&&n.q!=="auto"&&(d.quality=n.q),n.nopasses&&(d.nopasses=n.nopasses),n.scale&&(d.scale=n.scale),i=(typeof t.renderer=="function"?t.renderer:(await Promise.resolve().then(()=>(Us(),eu))).createRenderer)(t.canvas,d),n.q==="auto"&&typeof i.setAutoQuality=="function"&&i.setAutoQuality(!0)}i&&n.view&&(i.debugView=n.view),i&&n.noair&&i.fx&&(i.fx.skipAir=!0);let l={base:null,patch:n.env??null};if(n.envError&&e.console&&e.console.error(`pixelcore: env= URL parameter ignored (${n.envError})`),i&&typeof i.setEnvironment=="function"){let d=i.setEnvironment.bind(i);i.setEnvironment=(p,...x)=>(l.base=p,d(wo(p,l.patch),...x)),i.patchEnvironment=p=>(l.patch=p?wo(l.patch??{},p):null,l.base&&d(wo(l.base,l.patch)),l.patch)}let c=t.input&&typeof t.input.update=="function"?t.input:Wl(t.input??{}),f=null;t.audio&&typeof t.audio.play=="function"?f=t.audio:t.audio&&(f=vi({...t.audio,muted:n.mute===!0||t.audio.muted===!0}));let u=Fp(t,n,i,c,f,o,s);return t.canvas&&i&&typeof i.clientToView=="function"&&c.pointer&&t.pointer!==!1&&c.pointer.attach(t.canvas,(d,p)=>i.clientToView(d,p)),f&&typeof f.setClock=="function"&&f.setClock(()=>u.tick*G0),t.pageContract!==!1&&(typeof e.window<"u"||t.pageContract===!0)&&xh(u),await u.enterInitial(),u}function Fp(t,e,n,a,r,o,s){let i=globalThis,l=()=>typeof performance<"u"?performance.now():Date.now(),c=(e.seed??t.seed??1)>>>0,f=Yl(),u=[],d={x:0,y:0},p={x:0,y:0};function x(v){for(let k=u.length-1;k>=0;k--){let F=u[k].scene.cameras,Z=F?F[v]:void 0;if(Z!==void 0)return typeof Z=="function"&&(Z=Z(_)),Z?(Array.isArray(Z)?(p.x=+Z[0],p.y=+Z[1]):Number.isFinite(Z.cx)&&Number.isFinite(Z.cy)?(p.x=Z.cx-o/2,p.y=Z.cy-s/2):(p.x=+Z.x,p.y=+Z.y),Number.isFinite(p.x)&&Number.isFinite(p.y)?p:null):null}return null}let I=0,b=0,w=0,S=0,m=null,h=0,M=0;function y(v,k){let F=t.scenes[v];if(!F)throw new Error(`app: no scene "${v}" (have: ${Object.keys(t.scenes).join(", ")})`);let Z=typeof F=="function"?F(_,k):F;return Z.name||(Z.name=v),Z}function L(){for(let v of a.actions)a.consume(v)}function D(v,k){let F=y(v,k);if(u.push({name:v,scene:F,data:k}),_.sceneTick=0,_.sceneRng=_.rng.fork(Za(v)),!F.enter)return;let Z=l(),N=F.enter(_,k);return N&&typeof N.then=="function"?N.then(()=>{_.enterMs=l()-Z,R(v)}):(_.enterMs=l()-Z,R(v),N)}function R(v){if(!e.baketime||!i.console)return;let k=_.bake&&_.bake.scene===v?_.bake:null,F=`[bake] scene "${v}": enter ${_.enterMs.toFixed(1)} ms`;if(!k){i.console.info(`${F} (per-stage times: pass the whole bakeScene result to app.setLayers(baked))`);return}let Z=k.stages.map(N=>`  ${N.name.padEnd(18)} ${N.ms.toFixed(1).padStart(8)} ms`).join(`
`);i.console.info(`${F}, bake ${k.totalMs.toFixed(1)} ms (${k.msPerScreen.toFixed(1)} ms per screen)
${Z}${k.warnings.length?`
  warnings: ${k.warnings.join(" | ")}`:""}`)}function W(v){v.exit&&v.exit(_),v.score&&typeof v.score.stop=="function"&&v.score.stop()}function X(){for(;u.length;)W(u.pop().scene)}function K(){let v=u.length-1;for(;v>0&&u[v].scene.modal===!1;)v--;return v<0?0:v}function B(){let v=u.length-1;for(;v>0&&u[v].scene.transparent;)v--;return v<0?0:v}function H(v){if(_.tick++,a.update(),m&&$(),!m||m.phase==="in"){let k=u.slice(K());for(let Z=k.length-1;Z>=0;Z--){let N=k[Z];u.includes(N)&&N.scene.update&&N.scene.update(v,_)}_.sceneTick++;let F=u[u.length-1];F&&F.scene.score&&r&&_.timeOverride===null&&F.scene.score.update(_.loop.frame*G0+_.timeOffset,r)}_.feel&&typeof _.feel.tick=="function"&&_.feel.tick(v),t.onTick&&t.onTick(_)}function et(v){_.tick++,a.update();let k=u[u.length-1];k&&k.scene.frozenUpdate&&k.scene.frozenUpdate(v,_),_.feel&&typeof _.feel.tick=="function"&&_.feel.tick(v),t.onTick&&t.onTick(_)}function $(){if(!m)return;let v=m.o;if(m.t++,m.phase==="out"){if(h=v.out>0?Math.min(1,m.t/v.out):1,m.t>=v.out){m.phase="enter",m.t=0,h=1,X(),L();let k=D(m.name,m.data);if(k&&typeof k.then=="function"){let F=m;m.pending=k.then(()=>{F.done=!0},Z=>{F.done=!0,_.error=Z,console.error(Z)})}else m.done=!0}}else if(m.phase==="enter")h=1,m.done&&(m.phase="hold",m.t=0,_.loop.resetAccumulator());else if(m.phase==="hold"){h=1;let k=n&&n.lightPending&&m.t<90;m.t>=v.hold&&!k&&(m.phase="in",m.t=0)}else if(h=v.in>0?Math.max(0,1-m.t/v.in):0,m.t>=v.in){h=0;let k=m.resolve;m=null,k()}}function nt(v){let k=typeof performance<"u"?performance.now():Date.now();if(S&&(I+=k-S,b++,I>=500&&(w=b*1e3/I,I=0,b=0)),S=k,_.frames++,!n){m||(_.ready=!0);return}let F=B(),Z=null;for(let J=u.length-1;J>=F;J--)if(u[J].scene.camera){Z=u[J].scene.camera;break}let N=_.camName&&!_.camOverride?x(_.camName):null;if(_.camOverride?(d.x=_.camOverride.x,d.y=_.camOverride.y):N?(d.x=N.x,d.y=N.y):Z&&typeof Z.interp=="function"?Z.interp(v,d):Z?(d.x=Z.x,d.y=Z.y):(d.x=0,d.y=0),typeof n.setScreenShake=="function"){let J=Z&&!_.camOverride&&!N&&!m;n.setScreenShake(J&&Z.shakeX||0,J&&Z.shakeY||0)}let P=_.timeOverride!==null?_.timeOverride:(_.loop.frame+v)*G0+_.timeOffset;n.begin(d,P);for(let J=F;J<u.length;J++){let A=u[J].scene;A.render&&A.render(n,v,_)}if(!_.fx&&n.fx&&typeof n.fx.clear=="function"&&n.fx.clear(),_.hud&&n.ui){let J=_.uiUnit>1?$u(n.ui,_.uiUnit):n.ui;for(let A=F;A<u.length;A++){let q=u[A].scene;q.drawUi&&q.drawUi(J,_)}}h>0&&n.ui&&n.ui.rect(0,0,o,s,M,h),n.end(),r&&typeof r.setListener=="function"&&(r.setListener(d.x+o/2,d.y+s/2),r.update()),_.firstFrame?!_.ready&&!n.lightPending&&!m&&(_.ready=!0):(_.firstFrame=!0,n.lightPending||(_.ready=!0))}let U=Cl({update:H,frozenUpdate:et,render:nt,now:t.clock?.now,raf:t.clock?.raf,caf:t.clock?.caf}),_={opts:t,params:e,width:o,height:s,frame:In(),seed:c,renderer:n,input:a,audio:r,events:f,loop:U,rng:_0(c),sceneRng:_0(c),feel:null,tick:0,sceneTick:0,frames:0,hud:e.nohud!==!0,uiUnit:t.uiUnit==="frame"?fl(In()):Math.max(1,Math.round(t.uiUnit||1)),fx:e.nofx!==!0,camOverride:e.cam??null,camName:e.camName??"",setCam(v){if(_.camOverride=null,_.camName="",v==null||v==="")return null;if(typeof v=="string"){let N=v.split(",").map(Number);if(v.includes(",")&&Number.isFinite(N[0])&&Number.isFinite(N[1]))return _.camOverride={x:N[0],y:N[1]},_.camOverride;_.camName=v;let P=x(v);return P?{x:P.x,y:P.y}:v}let k=v,F=Array.isArray(k)||ArrayBuffer.isView(k)?+k[0]:+k.x,Z=Array.isArray(k)||ArrayBuffer.isView(k)?+k[1]:+k.y;return Number.isFinite(F)&&Number.isFinite(Z)&&(_.camOverride={x:F,y:Z}),_.camOverride},timeOverride:null,timeOffset:0,ready:!1,firstFrame:!1,error:null,layers:[],extras:{},stack:u,get scene(){return u.length?u[u.length-1].scene:null},get sceneName(){return u.length?u[u.length-1].name:""},get transitioning(){return m!==null},get fade(){return h},get fps(){return w},get camera(){return d},enterMs:0,bake:null,param(v,k){return Lp(e,v,k)},start(){U.start()},releaseTime(){_.timeOverride!==null&&(_.timeOffset=_.timeOverride-_.loop.frame*G0,_.timeOverride=null)},stop(){U.stop()},setLayers(v,k){if(!Array.isArray(v)){let F=v&&v.stats;if(F&&F.ms){let Z=Object.keys(F.ms).filter(N=>N!=="total").map(N=>({name:N,ms:+F.ms[N]||0}));_.bake={scene:_.sceneName,stages:Z,totalMs:+F.ms.total||Z.reduce((N,P)=>N+P.ms,0),msPerScreen:+F.msPerScreen||0,warnings:(F.warnings||[]).map(String)}}v=v.layers}if(!Array.isArray(v))throw new Error("app.setLayers: expected the layers array or a bakeScene result ({ layers, stats })");_.layers=v.map(F=>({name:F.name,z:F.z,parallax:F.parallax})),n&&typeof n.setLayers=="function"&&n.setLayers(v,k)},switchTo(v,k,F={}){let Z=()=>{},N=new Promise(J=>{Z=J}),P={out:F.out??11,hold:F.hold??2,in:F.in??14,color:F.color??0};return M=P.color,m={phase:"out",t:0,o:P,name:v,data:k,pending:null,done:!1,resolve:Z},N},replace(v,k){return X(),L(),D(v,k)},push(v,k){return L(),D(v,k)},pop(){let v=u.pop();return v&&W(v.scene),L(),v?v.scene:null},async seek(v){U.pause(!0);let k=u[u.length-1];if(!k)return;if(k.scene.score&&k.scene.score.seek(v),k.scene.time){_.timeOverride=v,k.scene.time(v,_),U.step(0);return}_.timeOverride=null;let F=Math.max(0,Math.round(v/G0));if(F<_.sceneTick){let{name:N,data:P}=k;u.pop(),W(k.scene),a.reset();let J=D(N,P);J&&typeof J.then=="function"&&await J}let Z=F-_.sceneTick;U.step(Z>0?Z:0)},async enterInitial(){let v=D(t.initial,t.initialData);v&&typeof v.then=="function"&&await v,e.t!==void 0?await _.seek(e.t):U.step(0),n&&!_.ready&&typeof n.finishLight=="function"&&!m&&(n.finishLight(),U.step(0)),e.paused&&U.pause(!0)}};return _}rn();var zp=En([9063708,12876340,15179602,16171130,16507056],5),Op=En([12614712,14522960,15776890],3),Np=En([10127990,14207150,16248024,16775920],4),Cp=En([5530222,9150638,12899291,15660278],3),Dp=En([4007954,7228962,11045210,14272158],3),Pp=En([10376544,14256786,16040644],3),vh=[zp,Np,Cp,Dp,Pp,Op];var gh="0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz!#$%&()*+,-.:;<=>?@[]^_{|}~",bh=[16646143,16187391,16056319,16383486,16316649,15924476,15201780,16375710,16632644,16695858,16761126,14148834,12771037,13356736,11520972,16759852,16759847,16759590,16759589,16759843,16759331,16693023,16562471,16561696,16298787,12301717,15836724,16033561,16032531,15702799,15502653,15438346,15305219,14258473,14188056,11375980,8360860,10516043,12281409,9658670,10504539,7946539,12191162,8457845,5790555,5325622,4927526,5577784,5703758,2823452,11075758,5963873],go={walk1:{w:61,h:48,rows:["7q1n9q2nWq2n1q","6q0n1Y0k7q0l0X0Q0X0lTq0n0f0O0R0O0f0q","6q0l0Y0V0Y0l5q0l0X0Q0Z090d0nQq0l0d1S0N1A0Q0n","5q0n0e0c0Y0V0Y0k3q0n0X0Q0e0a080d0nPq0n0d0L2W0T0M0O0n","5q0n1e0c0W0V0d3n0X0U0e1a0P0d0nOq0l0d090M0A0S1W0T0d0n","5q0n2e0Y0Q070Z1d0Y0F0e0a0Z0a0P0d0nOq0k0A1G0I0G0T0W0d0n0q","5q0n0i0e0U080407090T0S0A0M0U0Z1a0P0d0nOq0k0O0K0G0F0O0V0d2q","5q0n0c0T09140L0T0V0M0I1J0Q0Z0a0P0d0nOq0n1W0T0O0V0f0n2q","5q0f0T0R0704080R0V0N0G1I0M0J0Q0P070d0nOq0n2T0W0Y0n3q","4q0f0O0T0804070J0T0X0M0O0F1G0H0J0F090d0nOq0n0M1G0R0Y0n3q","4q0k0O0L140N0A0f2n0d0A0M0K0I0K0A0T0fOq0n0M0H0M0A0Y0n3q","3q0i0j0k08140A0b1i0j1n0d0A2K0H0A0T0kNq0n0O0I0M0A0Y0n3q","3q0P0D0n0a00040d0j000a1i1n0d0A3G0O0kNq0n1W0S0I0Y0n3q","3q0a0D0n0a101j000a1i0j0n0k0N0R2O0N0Y0nMq0n2W0V0d0n3q","3q0j0k0n0a101j0E0a1i0j0n0k0S1V2W0Y0nMq0k2N0L0d0n3q","3q2n0P100i0n3i1n0f0A0I0G0S0V0T0Y0nMq0n0G0I0K0J0d0n3q","2q0f0d0k0a030503050i0n0a0i1n0j0F0K0G0F0A0G0A0Y0nMq0k0R0O0K0A0Y0n3q","2q0f0O0i2a0B00050i2n0k0R1L0S0V2T0Y0nLq0f0V1W0N0R0f4q","0q060D0P07040a1e0B0103062a570Q1W0Y0n7q0n7f0n2q0f0O0A0R0T0V0Y0n4q","2q0a06000D0i0B03050201200347080R0N0Y0d0f3n0d0f0d0X090S0W0T0J090S0T1d0n0k0O0A0N0G0J0T0Y0n4q","2q0D05000D0i000301123504080K0F0A090F1R0A0X0d0Y0X0Y0T0W0S0A0M0R1W0T0A0N1W0L1X0A0M1K0J0S0k5q","1q030B0i0E0i1a0B06014201031405060Z0T0G0O0J0S0W1A0T1W0M0I0K1W0S0A0G0V0W0T0A0J0K0I1J0S0d0n5q","0q0B2q0l0B000a0j0E0305120301260B1P0Q0G1K0J0T0W0O0K0R0W0V0H0K0I0R0W0R0A0G0O0W0T0I0N0I0N0L0Y0f7q","5q0a0B400103060B1E0P07080L3K0J1V1K0I0V0W0I0K0I0N0W0R0A0I0K0W0T0I0K0I0R0Y0n8q","6q4i0E1B1E0B0D0L09070M0I1K0L0G0T0O0A0K0I1W0G0K0I0O0W0S0G0K0N0W0T0I0N0A0Y0l9q","Aq0n0a0C0E0B0602040G0K0L3K0G0R0T0K0J1I0V0R0G0K0G0O0V0N0K0I0N0V0N0I0M0G0T0k9q","Bq0a02051102080L1H1K0J0K0J1R0A0K0I0G0V0N0I0K0I0O0S0G0K0I0N0S0H0I0K0F0L0k9q","Aq0n0a11020504090L0H0K3J1K1I2J0R0N0I1K1G1K0I1G1H0G0O0V0f9q","Aq0n0a03050203081G0H0K3J2K0I2J1I2K0I0K0I2K2H0R1W0V0k8q","Bq0i060001070I0J0I0G3K0I7G2H5K0G0K0N0V0W0S0M0O0k8q","Bq0n0a0E070A0J1G2J0K1IAL0J0I0K0J0K0I0O0V0W0V0N1G0T0Y0n7q","Cq1n0Y0R0O0G0H1I0K0I0K0FA81L0A0I0K0H0S0T0S1I0K0T0W0Y0n7q","Cq0f0R0T1W0S0I2K0I0L0701120102013203170T0O0G0K1G0I1K0V0W0R0A0d0n0k5q","Bq0k0Q0A0M1R0T1K0I0G0L0703154221060B0C0U0T0M0G3K0T0W0R0G0A1Y0N0f4q","Aq0f0Y0S0O0H0G0F1R1G0L0f0E0B0541050B0C0B1C0B0E0d0V0M1J0N0V0T0N1G0R0W0L0A090i3q","9q0f0M0J0V0W0R0G1H0I0F0O0d0a0E0C5B3C2a0i0k0f0Y1K0N0M2G0M0W0O0M0L080B0i2q","8q0f0S0G0M090S0W0O0G0H0G0L0Y0iAE1i1f0k0d0T0d0k0Y0T0G0A0M0G0F1R0A0G0L08000i2q","7q0f0T0W0O0G0H0G0T0S0I0M0R0Y0d0fBn0k0Y1T0V0Y0V0Y0f2Y0R0G0J0K0G0O0G0907000a0n1q","6q0f0M0J0S0W0R1G0F0G0M0L0Y1n0Y0V4Y0f0n2q0n0d0V4Y0V0d2n4d0T0L070201060i1q","5q0f0F0J0M0A0R0S0F0G0H0O0X0f0k1q0k0Y0V2Y0V0Y0n4q0d4Y0V0d0n1q4n0b07040201060i1q","1q2n0k0O0L0M2K0M0G0T0X1k4q0k0Y0V1Y0V0Y0n4q0n5Y0d0n6q0l0E000501050a1q","0q0i2E0D07080K1M0A0S0Y0f0n7q0k0Y0W1Y0V0d0n3q0k5Y0n8q0i05010501060j0q","0n0E0002100203081A0Y0d1n8q0l0b2U0Z0a0n1q1j0P0U0W1Y0V0d0n8q0i0C0502010B0j0q","0l1C0B2502070X0d0k0n9q0l0P3C0B0a0n0l0a2C0D0Z0X0V0d0nAq0i00160B0j0q","0q0i0C001102060P0k0nAq0j0E0C1E2C0i0n0a0C1E2C0D0b0nBq0j1C0E0C0j0q","1q0i2C0E0i0lCq0i0B1E2C0i0q0n0C1E3C0E0lDq0j1E0a0l0q","2q3nFq0a3E0i2q0i4E0i0lFq0l0k0l1q","Mq4n4q4nMq"]},walk2:{w:63,h:48,rows:["7q1n8q0k0n0keq","6q0n0W0Y0k6q0l0X1Q0fdq","6q0l0Y0W0Y0k4q0k0X0U0Z080X0ncq","5q0n0e0c0Y0W0Y0k2q0n0X0U0e0a0P0X0ncq","5q0n1e0U1W0Y2n0X0Q0e1a0P0X0ncq","5q0n1e0c0X170X1d0F0Z2a0P0X0ncq","5q0n0e0U080407080T0S0A0M0U0Z1a0P0X0ncq","5q0n0c0F14090S0W0O0M0K0J0F0Z0a0P0X0ncq","4q0n0d0L0701080O0T0L0A0I0K0H0J0F0Z0P0X0nXq0n0k0l1q","4q0d0L0804070J0R0Y1X0O0A0M1G0H0G0O0fWq0k1W0f1q","4q0k0R07050M0A0d2n0f0M0G0H0I1K0A0R0kUq0f0Y2W0n0q","3q0a0k0d0406090d0a0E1a0i0f0G0I2K0N0J0X0nSq0n0d0V2W0n0q","3q0D0a0i00030b0i000C0a0E0a0i0f0A0I0G0I1J0A0kSq0n0d0V2W0n0q","3q0P1i101i030C0a0E0a0i0n0R1S3R0Y0nRq0n0d0J0O0N0L0k0q","3q0j0n0i101i3E0a0i0n2T3W0Y0nSq0d0A0M0I0A0k0q","3q0k0n0a100a0j0a2E0a0i0f1G0A0N2S0Y0nRq0n0d0L0O0A0N0n0q","2q0d0f0i1605000a0i2a0i0f0M1I1G2A0d0n0fRq0k0Y1V0W0d0n","2q0f0P1a0e0D100a2n0f0N1K0R0V3T0Y0d0A0d2k0j3k0nHq0n0Y0T0W0T0W0n","0B060B0D040D0e0a0B11052D0B572W0Y0R0G0A0T0W0S0A0R1W0Y1d2nDq0n0X0A0M0A0R0n","2q0300060j0B03051220010738090L0K0O0V0M0H0G0V1W0N0R1W0V0A0G2d0f1nAq0n0Y0A0M0A0R0n","2q0B050B0i0B10123514481R1M0H0A0R1W0N0G0T0W0V0M0N0T1W0T0R0X0l9q0n0Y0N0M0A0O0n","1q030q1a0E0i0D0B01421100260P0X0K2I0H0I0V0W0K0I0N0W0V0I0G0R1W0S0A0L0Y0f0l6q0k0X0V0W0T0J0d0q","0q062q0a000E0j0a030512113B0E0P0Q0H0G0I1K0I0G0T0V0I0G0K0W0V0I0K0N0T0W0S0G0N0S0V0c0n3q0n0k0Q0A0R0V0W0T0n0q","0B4q0a4011060B1E0B0306070A1G0H2K0I0T0N0A0G0I0W0V0G0M0G0N0W0S0I0J0R0W0L0d2n0d0X0Y0R2K0T0Y0l0q","6q4i1C1E0C060521080L1G0I0K0J0I0S0N1G0K0W0V0G0M0G0O0W0S1I0S0W0R0M2X0M0J1W0R0I0J0Y0k1q","Bq0i0E0B15012201080K0G0H1K0J0I0N1I0G0L0W0R0G0H0G0R0V0N0K0I0S0W0O3A0J0A0T0W0S0L0Y0k2q","Bq0k05120142040F0I0H1K5I0K0R0I1H0G0R0T0G0K0G0S0T0I0J1G0M1O0V0W0T0Y0k3q","Bq0j000162040F0K0I3K4I0G1I1H0N0R0I0K0G1S0G0K0J0f0Y0V1Y0d0k0l4q","Bq0l0D050152040F6K3I0K1I0H0K0I0G2K1N0I0G0R5n6q","Cq0j06020542070H0K1J1K1A1G3I1H0I3K0G0A0G0O0S0W0nBq","Cq0l0a02053201080L0I2K0A0X0Y090M0G3I4K0A0O1R2W0nBq","Cq1n0C01052201080L0A1G0M0A0d0f0A0N0L0K0G0K1G1K0G0N0S0W0V2T0V0nBq","Aq1n1f0j0E03010201050Q2T0R0G090d0i27090L0G1O0I0G0O1V0R0K0I0J0N0W0nBq","9q0n1d0V0T0Y0j0E0B06050P4W0R090d0i00020104070O0W0R1G0N0O0K0I0K0L0T1W0nBq","8q0n0d1V1Y0V0Y0j0E060a0f0N3R0O090d0i160102050B0U0W0M0G0I1G0I0K0V1W0V0Y0nAq","7q0l0c0T4Y0V0Y0j0E0i0f0A0M2G090X0b0C0E0C161C0P0X0R0G0H0G0R0S1V0T0O0I0V0kAq","7q0i0B0X3Y0V0Y0T0Y0k0n0Y0V0W0T0K0M0A0X0j0B4C1E0i0d0N0M0I0O1R0N0G0I0T0W0V0d0l8q","7q0a0C0D0X5Y0f0n0k0V2W0S0G0M0d0j4E0a3n0Y0R0G0I0A0G0I0G0R0W0V0O0A0d0n7q","6q0i0C0E0C0D0U0V0f2n1q0n1M0I0K0N0A0X6n0k3Y0f0Y0J0A1M0N0T0W0R1M0I0d0n7q","6q0j0C1E0C0D0f4q0n0f0W0V0M0I0K0J0f0n1q1n0Y0V3Y0T0Y0n0k0Q0I0J0L0S0R1F0M0G0d0n7q","6q0j0C1E0C0a0n4q0f3T0N0A0d0n3q0j5Y0f2q0n0d0Y0d0T0L0N1L0V0f8q","6q0j2E0C0a0n3q0j180F0L0O0A0R0k2q0l0i0P0X0W2Y0f4q2n0d380Y0n8q","7q0i2E0n2q1i0C010207080L0S0f2q0j0E0B0C0D0Z0X0Y0f7q0j0E0112010b0n8q","8q2i2q0a10032205070c2q0n0a0C2E0C0P0k6q0i0a0C030512010j9q","Dq0n0D051605020503060a2q0n0a0C0E0B1C0a0n5q0j0B0001051201060k9q","Dq0n0D0B050C0603010C0i4q0i4a0n6q0i060B060B0001050aAq","Eq0i0E060C0B060C0i6q4n7q0i0E2C160a0nAq","Fq5nLq6nBq"]},walk3:{w:63,h:48,rows:["7q1n9q2ndq","6q0n1Y0n7q0k0X0Q0X0kWq0n2k1q","6q0l0Y0V0Y0k5q0k0Q0U0Z090dVq0j0d090A090d0q","5q0n0e0c0Y0V0Y0k3q0k0Q0U0e0Z080dUq0n0X0L0R1G0M0n","5q0n1e0U1W0d2n0k0X0U0e1a0P0dUq0d0S1W0T0M0O0n","5q0n2e0Y08070X1d0Y090e2a0P0dTq0f0M0N0O0T1W0c0l","5q0n0e0c0Q0804070L0V0L0A0O0U0Z1a0P0dTq0f0A0N0G0J0S0Y0l0q","5q0n0c0V0803070L0W0V1M0J0A0Q0Z0a0P0dTq0f0A0K0I0J0V0k1q","5q0d0T0O14090R0V0L0A0K0H0G0J090P0U0dSq0k0Y1V0R0Y0k2q","4q0d0A0V0804080L0V0T1O0A0G1I0J0M090dSq0k3W0Y0n2q","3q0n0f0M0N04070L0M0f2n0X0A0M0K0I0K0A0R0fRq0k0N0O0N0T0Y0n2q","3q0i0n0k0804070L0d3a0j0Y0A3K0G0R0kQq0k0A1M0J0Y0n2q","2q0n0D0a0n0E00040f0a001E1a0j0X0A1G1I0O0nQq0k0A0M0I0A0Y0n2q","3q0D0a0n0D00050n0a000E0a0E0a0i0f0J1R1N0K0d0nPq0k1V0N0J0Y0n2q","3q0j1n0E00060n0a3E0a0i0k0S1V2W0Y0nPq0k3W0Y0n2q","3q0k1n0D00050j0i2E1a0j0d0A0K0G0R1T0Y0nPq0k0N1R0N0Y0n2q","2q1d0k0E0305030B0i0a0E1a0i0d0F0K0G0F2A0Y0nPq0k090M0G0A0Y0n2q","2q0d0Q0a0P1a06000B0i1k0n0d2L0S0V2T0Y0nOq0n0Y2M0N0d0n2q","0q030D0P040B1e0a0602000C2a570Q1W0Y0d0f0n4q2n0f0d1f1d1f0k0n3q0n0d1W0S0F0T0n3q","2q0a06000P0i040112300447080N0M0X0J0O0d0f2n0f2d0M0L0W0V0S0A0L0T0Y0d0f1q0n0d0J0R0T0W0T0W0n3q","2q0D03000P0i0011023514070M1F191R0N0K0L0W0Y1X0T0W0V0A0I0O2W0N0M0S0W0T0M0d0k0X0O0J0G0I0T0W0d0n3q","1q030D0i0P0i1a0B0601420113260P0R0J0I0K0G0R0W0L0A0O1W0O1I0T0W0V0K0G0R1W0K0J0O0A1K0I0R0S0d0l4q","0q0B2q0i06030a0k0D0315020305260B1P0Q0G0K0I0K0G0R0W0R0G0N0V0W0O0I0K0N1W1K0N0V0W0N0K0J1K0I0N0V0d0n5q","5q0a065001060B1E0B04080L0J0H1I0K0G0R0W0N1G0S0W0N0I0K0G0V0W1K0G0T0W0N0I0K0J0I0K0V0f0n6q","6q0i4a0E0B1E0C0B05170I0G0H2I0A0S0T0F0I0F0S0W0O0G0K0G0V0W0I0K0G0T0W0K0I0M0A0X0d0f0n7q","Bq0n0a1C06050302080L0F0I0H1I0G0N0V0N1H0A0S0T2H0G0V0R0G0K0G0T0R0G0K0N0A0Y0n9q","Cq0a0105031207091G1H0I0K0I0N0S0G1I0G0T0S0G2K0S0K0G0I0G0R0N0G0K0I0A0dAq","Cq0a0005020104080L0G1I0H0I1K0I0G0I1K0I1O3K0G0I0K1I3G0R0V0Y0k9q","Bq0n0P001501080K0F0G0H0I0H0I2K1I2K0J0I6K0I1K0G0H0R1W0T0d9q","Cq0i0C0003070F0K0G0H1G0H0I0K0H6G0H1G0I4K1G0O1W0R0M0J0d0n8q","Cq0n0a0E070G0J0H0I0H1G1H0GBL0G2K0G0N0S0W0V0O0F0M0T0W0k8q","Dq0n0k0Y1S0N2I1H0G0LA8090L0I0G0H0A0O0T0R1G0N0V0W0T0d1k6q","Dq0f0T2W0T1I1K0I0L070311620104070Q0R0F0H0G1A0G0N0V0W0R0A0N1W0f5q","Cq0f0O0A1R1W0N0G0K0F0L0703010502351103060B0C0P0X0R0G0I0H0G0K0V0W0R0G0A0S0W0R0S0f4q","Bq0d0T0V0O0I1K0S0R0G0I0O0f0a0B0601021102010B5C0b0Y0O0H1G1T0N1K0S0W0R0F0L080i3q","9q0n0c0A0H1R0N1K0L0K0A0T0d0i0E1C5B2C0a2i1k0d0R0H1M0K0H0K0N0W0R0G0F0L070C0k2q","8q0n0d0W0O0G091R0I1K0G1Y0j1E3a3E0a1i0j2f0V0Y0k0f0V0N0A1M0G0T0R0A0G0F0L070B0k2q","7q0l0d0S0W0S0G0H0M0S0K0G0A0X0n0k0d4n0k6n0Y2T2Y0d0f1Y0V0N0G0M0G0H0O0I0804050i2q","6q0n0X0A0G0O0V0K0H0M0A0N0S0Y0k1q0f0T3Y0V0d0n3q0k6Y0V0k1n4f0d0V080301050B0i0n0q","5q0k0X0A0M0H0G0S0M0H0A0R0Y0f0n2q0n0d0V3Y0V0n4q0k5Y0V0k1q5n0d0702250i1q","1q0i2j0Q090M0G0H0G0M0G0R0Y0f0n5q0n0d0V3Y0f5q0f0T4Y0k7q0l0a000502060a0j0q","0l0i0200030003070K1G0I0O0d0f1n7q0n0d0W1Y0W0X0n3q0n0d0V2Y0T0f9q0j1512050i0q","0n0C060B2502070A0J0Y0f0nBq0i0Q2U0P0n1q1j0a0P0Y0W2Y0k9q0j0E0215060i0q","0k0E0B06020501000B0Y0k0nBq0n0a5C0n0q0i0E0B1C0P0Z1Y0kBq0i020B0C060i0q","0q0j0E0613020B0a0nCq0l0a0B1E0C0E0C0a0n0i0C1E3C0P0kCq0l0E060C0a0l0q","1q0n3a1nDq0n0C1E2C0a1n0a0C0a0E3C0iEq0l1i0l1q","2q3nGq0i3E0a0n1q0l0a2E0C0i0kLq","Oq3n0l3q5nMq"]},walk4:{w:63,h:50,rows:["tq4n1q","rq1k0X2O0X0n0q","7q1n9q1nTq0n0k0Y0A0H0K0I0J0K0Y0n","6q0f0V0f8q0f1Q0fSq0d0T0W0V0N1M0K0R0Y0n","5q0n0f0V0W0f6q0d090Z0U0A0kQq0d0A0O0V0W0V0M0O0T1Y0n","5q0l0e0U0Y0W0f4q0d090Z0a0P0Q0kOq0n0d0A0N0G0K0T0W1T1V0d0n","5q0k0e0c1Y0W0k2n0f0F0c0e0a0P0Q0kOq0n0X0A0M0K0I0A0Y2k0f0n0q","5q0l0Z1c0W172d0R0U0e2a080kOq0f0W1V0T0J0Y0k5q","5q0l0e0U0Q0704080L0V1L0Q0Z1a0P080kNq0n0d0T3W0n6q","5q0k0U0T0703080S0W0R0M0K0J0M0U1P0Q0kNq0n0d0A0M0O0T0Y0n6q","4q0n0Y0S0805070M1T0H0I0K0I1J0U0P0Q0kNq0n0d0A0O0H0O0k7q","3q0l0X0N0V0704080L0W2O0I0M0G0J0M0Q0F0kNq0n0d0A0O0I0S0k7q","3q0n0X0L0803080J0X1k0n0k0O0A0M0G0J0L0J0Y0nMq0n0d0T0W0S0T0k7q","3q0i0n0Y0702070R0b3a0f0O0A0K1I1K0d0nLq0n0d0W1V0W0k7q","2q0n030j0n01030P0j0B002E0a0j0X0A0H1I0A0Y0nLq0n0d0L0O0I0V0n7q","2q0n060a0k05000P0j05061E1C0a0X0L0O2N0R0fLq0n0d0A0N0K0T0n7q","2q0n0E0a0n05000P0k0E2C2E0X2V2W0d0nKq0k0Y0R0O0A0T0n7q","2q0n0a0i0j02000P0n0a4E0a0Q0L0I0N2T0f0nKq0k0Y0W0V0T0Y0n7q","2q0d1i060003050a0i0a1E0a0i0b090M0G1F090G0f0nKq0n0Y2W0Y0n7q","1q0n0R0d0a0P0a0D100a2j0k0Y1L0R1T2R0f0n9q5f0k0f0n1q0d0A1N0V0Y0k7q","06030a07040P1e0P0002002a0Z570V1W1d0f4n0k2d0R0V0W0R1A1V0Y0f0k0R0A0K0J0L0f8q","0q060D0E130e0P00120530570M0N0R0W090R4d0Y0V0J0A0G0T1W0R0N0T0W0V0W0X0J0N0J0R0V0f8q","2q0B03000i0E0022350407092L090O0T0O0M0G0L1V0L0A0S0W0V0M0J0I0V0W0S0J0L0V0W0T0A0N0J0O0V0d0l8q","1q030a0E0i1a0B05010201220103340D0b0R0F0G0H0G0V0W0N0A0T0W0V0I0K0J0V0W0S0G0I0V0W0V0M0I0O0Y0d0l9q","0q0B1q0n0a000D0k0i25120305261D0Z0R0G0I1H0G0V0W0N0J0N0W0V0I0K0J0R0W0T1I0O0W0V0G0H0N0f0nAq","063q0i0D000103200305060C1E0607090K0I0G2H0G0V0T0K0I0J0W0V0I0K0G0N0W0T0I0K0I0W0V0I0N0A0d0nAq","5q0n4a0C060B1E0C060307080L1G2H0I0V0O2I0W0V0I0K0I0N0W0S0G1K0W0V0I0N0A0Y0nAq","Bq0i0E0C0B0621080L2G1K0G1S0G1I0K0V0O0G0K0G0O0V3I0V0N1K0M0N0fAq","Bq0n0P0305010502070M0I1H2K0I0R0O0G1I0K0W0N0G0I0G0N0S0I0K0G0I0S0L0K0I0M0L0fAq","Bq0n0E0005020504080L0H4K0J0G0J3K0R0N2H1I0K0H0G0H0G0K0I0H0T0V0d0k9q","Bq0n0E001501080L0HCK0G0I3H0K1H0G0I0K0I0N0T1W0S0f9q","Cq0i0B000107090K0I4K0I6G0H2G1H0I0H1I0G0A0R1W0O0M0K0f9q","Cq0n0E0C0P0F0J0H2K2J0KAL1G0K2I0R0T0W0T0O0A0O1W0n8q","Eq0n0d0S0R0N0J1K0J0I0L0997080M0L1G0H0G0R0T0O0A0G0O1W0T0f8q","Eq0f0V1W0T1K0J0I0J0M0732212201170T0R0G0H0G0A1G0O1W0O0A0X0n0f0l5q","Dq0f0A0N1S0V0K0J0I0K0O070365211B0C0Z0T0O0F1I0H0O1W0O0G0A0V0Y0I0c0l4q","Cq0f0S0M0I0G0A0O0S0G0A0G0f0C0B0501120501051B2C0B0E0d0Y0N0H0G0R0W0S0N1G0S0V0L0G0F0P0l3q","Bq0f0J0T0W0R1G0H0N0I0O0d0a2C1B1C1B2C0a2i1f0Y0N0G1M2G0O0W0N0G0K0M0B0a0n2q","Aq0f0S0A0N0R0V0N0J0I0F0A0d0i0E4a0E0a1E0P1i2f0d0R0Y0k0Y0T0M090M0G0F0T0R0A1K0M040a0n2q","9q0f0W0T0I0K0A0O0S0J1G0Y0d0f2n1k6n0k0V1T0V0Y0V0Y0f1d0Y0S0G0H0L0J0O0G0L07000C0j2q","8q0f0O0L0W0T0H1K1J0L0d1n0Y0T0Y2V0Y0f0n3q0f5Y0V0Y2n4f0Y0L080405010a0n1q","7q0f0M0J0F0O0V0K0J0I1R0f0n1q0l0Y0V2Y0V0Y0n4q0f4Y0V0Y0n1q4n0f07040205020a2q","3q2n0k0R0A0M0H0G0O0M0H0R0Y0k0n3q0k0Y0V3Y0k4q0n0Y0V3Y0c0n7q0a0B220a0k1q","2q0l0P1E0D071K1G0F0N0V0f0n6q0k0Y0W1Y0V0d0n3q0k5Y0n8q0n0C0105120i1q","1q0l0D200302070F0O0N0Y0d0f8q0l0b2U0Z0a0n1q1j0P0U0W1Y0V0c0n8q0l0E0511050i1q","0q0n0E050B3501070T0f0k0n8q0j0P0B3C0a0n0l0a2C0D0Z0U0V0Y0nAq0j0516020i1q","0q0n0D063103060P0f0n9q0i0E0C1E2C0i0n0a0C1E0C0E1C0b0kBq0l0E060E0B0a1q","2q0i3C0B0a0nBq0i0B1E2C0i0q0n3E2C0E0jDq0l0a0C0a0j1q","3q3n0k0nCq0n0a3E0i2q0i4E0i0lFq0l0j0l2q","Nq0l3n4q3n0lNq"]},crouch:{w:58,h:49,rows:["hq3n9q","fq1n0X0Q0X0Q0k1n6q","eq0l0d0M0J0A0J0G0V0T0Y0n5q","eq0f0A2N0K0S0W0R0A0Y0l4q","eq0f0S0O1G0R0W0R0F0M0A0X0n3q","eq0l0d2T0V0W0S1G0M0A0Y0n2q","fq0l4n0Y0S1O0T0V0Y0k1q","lq0k0Y3W0T0d0n0q","mq0k0Y1V1N0A0k0q","6q0k0f0l9q0l1d0lPq0k0X0J0N0M0A0f0q","5q0n0d0S0Y0k7q0k0X180X0nPq0d0A0M0N0K0M0k","5q0l0c0Y0V0Y0l5q0l0Q0U0Z08090nPq0l0Y0L0V0T0F0k","5q0j0Z0U0W0V0d0n3q0k0Q0U0e0Z0P0Q0nPq0n0Y2W0V0n","5q0j0Z0c0Y0W0Y1j0k1n0X0U0e0a0Z0P0Q0nPq0n0Y0S0R0N0V0n","5q0f0e0c0U0W0800070R0W0V0L0c0e0P0a0P0Q0nPq0n0X0A0K0G0M0k","5q0j0U0T0S0803070N0W0T0I1M0Q2P0Q0nPq0n0X0A0M0H0F0k","5q0d090V0Q140F0S0W0R1M1J0Q1P0Q0nPq0n0Y0R0O0F0R0n","4q0d091T0703080N0T0L1A0M0I0H0J0Q0U0Q0n9q0l0f7k5q0n0d1W0T0Y0n","3q0n0f0X0L0Q04070M091d0f0d0F0I0K0I1J0M0k6q0n0f0d0X190S1W0T1A0X0k4q0n0Y0V1W0Y0n","2q0n1i0j0X0801080A0c0j1i0j0d0J0I0K0I0K0A0X0k3q0n0f0Y0T0J0A2M0V1W1N0A0X0f0l1q0n0b090M0V0W0Y0n","2q0i060E0a0k0D03070d0a0B2E0i0d1M1K0I0J0f2q0f0Y3W0M0G1I0N1W0S0G0K0J0T0Y0k0q0n0X0A0F0M0V0f0q","2q0i000C0E0a06000D0n0B001E0C0a0j0d090M0G0I0A0d0n0q0f0R0L0R2W0T0G2K1W0T1I0N1W0Y0k0d0F0M0F0R0W0k0q","2q0i1C0E0a06000E0n0E062C0E0i0f0S1V1T0V0k0f0V0S0G0I0S1W0T0G2K0S0W0V0G0H0N1W0N0F0G0I0H0G0S0Y0k0q","2q0n0a0C0E0a0B000E0n0a0C3E0i0f0L0R0S2W0k0Y0W0V1K0I0R0W0T2K0I0K0W0V0G0H0N1W0O0G0K0I0G0R0Y0k1q","1q0l0f0i0E0a0E01000B1i1E1a0i0j0X0A1G0N0M0R0k0d1W0S0G0I0K1W0R0G0K0I0N0V0S1G0N0W0V0N0H0I0O0T0Y0f2q","1q0n0O0Z1a1D0B00061i1a0i0k0T0J2L0K0A0R0k0X0V0W0T0G1K0T0W0R0G0M0H0N0T0J0H0G0K0W0R0G0K0I0T0Y0f3q","1q0j0807050a0e1a0301050i2j0Q281Q1W0Y0d0O0N1W0R0G0I0K0T0R0A0K0I0K0N1K0G0N0T0K0J0K0G0T0f4q","160D040501060a0e0B0305210501041714070Q0V0Y0X0N0G0R0W0R0G0K0A0T0S0A0K0I0K0I1K0I0N0R0G0I0K0I0T0n4q","1q0n0Z0006001a0006321107183L0R0Y0O0J0G0R0W0R0F0H0G1R0I0A3K1I0K0I0H0G0H0I0T0n4q","1q060a0B000B0i0a050001322105270P0Y0O0I0K0A0R0T1I0H1I0J0I0X0I5K0I3G0T0n4q","0q0B040q0i0E0i0D0E1i06223103021B0P0R0G1K0A0R0S0G2K0N0A0d0f0G0I5G0I0H0G0A0T0n4q","0B3q0j0a100D0E1031061C0B07080M0J1K0I0J5K0A0d0f090K0I0N3R0N1A0M0R0T0n4q","5q0l0j0C1B0C0B15061C0B1605080L0G0K1I2J2K0A0d0f0F0G1I0R0V0T0V0W0V0R0S0T0W0d0l4q","7q3n0i0C0E1C061311070F0K4I2K0G0A0n0X0A0M1K0J0A0G0K1R2W0V0k5q","Bq0i1B06112211080L0H3I1K0A0S080j0X0A0K2G1J0K1G0T0V0T0Y0l5q","Bq0i0B06015201080L0H0I1G0H0K0A0X0b040i0Y0A0M0S2V0R0H1N0K0L0Y0k6q","Bq0n0a155201080L0K0N0M0H0G0M090d0a000j0Y0A0M0N0O0S4W0V0Y0n7q","Cq0i0B054211070V2W0V1M090d0i000j0Y0A0M1G0I0H0R0S0V1W0f8q","Cq0n0i0C023103050i0V0T0V0T0V0R0M0A0d0i060j0Y0A0M0I0K0I2F1R0Y0n8q","Bq0n0d0Y0j0E0526010B0n0R0J0N2G0M0G0f0i0C0E0k0R0A0M0I0N2T1W0Y0n8q","Bq0d1V0d0j0E2C0E0a0d2W0N0G0M1G0f0i0B0E0n0d0M1K0N4R0Y0n8q","9q0k0f1V0T0S0d0i2a0j0k0K0N1V0W0O0G0M0A0d0k0a0j0k0n0f0A0M0H2G0J0A0Y0n8q","3q0n4i0Z0T0Y0f1k0f1n0f0k0X1T0G0I0K0S0R0F0G0R0f0j0k0d0f0n0k0V0R0K0H0I1K0J0Y0n8q","2q0i0a0E1B2C0P0f4a0P0A090F0N0W0T0K0I0G0F0K0R0f0i0C0j0k0a0P0D270L1K0G0T0d0n8q","2q0i0C5E0i0E50071M0H0N0O0M0H0G0N0d0n0i0C0i0E0C2001020504070L0R0d0l9q","2q0i3E0C0B0i0P260C061501070L0F1A090R0T0d0i0a0B0i0P0001050B0E0B030501050P0k0lAq","3q0i0E1a1E0j0a0C051B2103070V1X0T0d1k1n0i0j0n0E062B1511060a0jCq","4q6n0a060C0B150B0C0i4n6q0i1E0C0E260a0k0nDq","Bq3n1k1n0mCq7nFq"]},jump:{w:62,h:56,rows:["Mq2nZq","Kq0n0k0Y0W0Y0nYq","Jq0k0Y0V0W0V0Y0nYq","Iq7n3q3nQq","Gq0n0k1d0b0E0Z2d1q0n0k3X0dPq","Fq0f0Q0T0O070407091S0A0d0f0Q0X490kOq","Eq0n0d0Y0N0701070A1R0M1G0A0Q0c0Z1e0Z090fOq","Dq0i0a1n0701070X1f0Y0A1M0G0Q0U2P080X0lOq","Cq0j1B0n0i01070X0j1i0j0d0A0G0M0A0U1P080O0kPq","Cq0j0Z0n0j05000Z0j050C0E0a0j0d0M1G0J1U090fQq","0q0l3i6q1n0j0601000j0i052E0a0n0X0A0M0I1F0d0nQq","0n0a1E0B0E0a1n1q0D0a0Z0i0B0405000j0i2E1a0n0X0A1K0A0X0nRq","0n0P0E0a0E1C0E0a2n060D0e1a03000a0j0a0E1a0i0j0O0A1G0A0Y0nRq","0q0i1P2E0D0U0P1a161e0D0302000a3n0j0O0A3R0Y0nRq","1q0i0E0P0e0D0Q0T170P060B0i0D00050205000P0b1d0T0L1R0S0V0W0Y0nRq","2q0n0j1a1d1W0n0a1n0E1001020510070827080L0A0R0Y0nRq","2q5i0f1Y0k060B0i0a0P0112151237090S0A0Y0nRq","1q0i0E400a0b0k0n0i00050a0P25021105071L180V0S0V0nRq","1q0a020C062500070Y0X0f0k0D0630150112070A0J0A0R0W0d0nRq","1q0i0E0605010215070J090R0Y0k0n0i1a0C1005020300071J0M0X0nSq","2q0j0E0506010004070N0F1S0F0N0d0k0f0d1a00050B1607091Y0fSq","3q0j0i0j0P06070J0M0F0S0T0F0O0W0R080X0f0d0i0Z28040F0S0R0K0fRq","6q0n0j0i0X0A0F0R0S0F0O0W0T0F0N0V0L0Y0T1L0J090K0I0K0J0R0fQq","9q0k0Y0A0F1G0O0V0R0G0R0W0T090A0H1G2K0N0I0R0W0f0nOq","Aq0n0f0A1G0H0O0I0G0R0W0O0M0K2I0H0I1K0I0R0W0R0d0nNq","Bq0n0f0F0H0M0G0M0G0N0R0I0K2I2H1I0N0W0T0G0N0d0k1nKq","Dq0f1V0O0G0H1G0I1H0I0K2H0G0N1V0N0H0O1V0X0Y0k0nIq","Eq0f0Y0T0R0G0A0M0H3G0H1K0H0M1N0K0G0R0W0R0A0V0W0V0f0nGq","Fq0k0f0Y0T0O1A1G0K0I0G1K0I0H0I0K0I0R0W0S0G0N1W0H090c0kFq","Fq0n0a1k0f0Y0T0L0M190L0K0I3K0S0W0S0G0I0K0W0T0H0M0A0O0kEq","Gq0i1E0a0n0f0X0P14081K0I2K0N0O2K0R0W0K0G0H0M0T0Y0k1nBq","Hq0a0C3E060311070L0K0I1K0I0G1H0I0W0V0M0G0H0F2V0Y0f0nAq","Iq0a0C1E0C05011201070L0K0I0K2I0G0R0W0O0G1H0R0W0R0G0R0Y0d0k9q","Iq0n0a0C1E0B011211070L0I4G0I2K0G0O0W0T0K0A0X0Y1V0f8q","Kq0a0C0E0C06010221070L0K0F4G0H0K0I0K0I0G0N0A0d0k0S0Y0V0f7q","Lq0a0C0E0B21051107080L0F3G0H1K1I0G0T0W0Y0f0d0V1Y0f6q","Mq0i2C06050302050204080L0F0H0I0G0H1G0N0S1V0W0T0k0f0V2Y0f5q","Nq0a1C0E0C0605130104080L0G0I0G0K1R1V0R0H0K0A0Y0f3Y0V0f4q","Oq1i0E0C0E1B06030104080I1G0J0S0T0R0J0K0G0O0T0S0k0n1V1Y0V0f3q","Qq1i0E0C0E0C0B0C0B0C0X0N0F0I0G0A0J1K0R1W0N0f0n0Y0V1Y0V0Y0n2q","Sq0l1j0a0C2E0D0Q1G1K0J0N0V0W0S0N090Y1n4Y0f0n1q","Wq1n0k0i0E0Z0Y0A1K0J0S0T0N0G0F0G0Y0n0q0f0V2Y0d0n1q","Xq0n1d0n1k0Y0J0M0K0I2G0M0V0W0k0q0k3Y0d0n1q","Yq0n0d1T0Y0k0X0A0M1I0M0N0W0T0N0X1n0d0T1Y0T0f1q","Zq0n0d1V0Y0k0Y0J0M0N0T1V0M0G0A0d1n0d0V0Y0T0f1q","aq0n0d0Y0V0Y0k0Y0A0I0N1M0G0M0I0G0d0n0d0T0Y0T0d0n0q","bq1n0f0Y0d1k0X1A0F0H0G0F0L070a0k3Y0k0q","eq0n0k1d0k0d1Y0F0M0G0K070C0n0d2Y0f0n","gq0f0V0Y0d0n0k0Q0A0907030B0i0d3Y0n","hq0d0Q0X0Z0E0i0704220E0k0Y0d1Y0n","hq0n0a0C0E0C0a0i0B0302010C0i0f1Y0d0n","iq0n2E0B0j0D0015000a0n1f0n0q","jq0j0a1E0j0i0B060E060E2n1q","kq0a0E0j0q0n0a021B0a0n3q","lq0n3q0a050B0i4q","rq0n0l5q"]},fall:{w:63,h:61,rows:["mq4n8q","kq0k0n0d0O0X0T0Y0l7q","jq0l0X0R0K0A2L0c0n6q","iq0k0X0T0W0V0N0H0O0J0d0n6q","hq0k0X0A0M0S0W0V0R0M0A0d0n6q","gq0k0Q0A1M0G0R1W1Y0l7q","fq0n0Y0L0R0G0H0M0T0Y0f1n8q","fq0f1W0V0R0O0R0Y1nAq","eq0n0X0S0T0V0W0V0Y0lCq","eq0n0X0A0F0R0W0Y0kDq","eq0d2M0G0T0kEq","dq0n0d0T0W0T0A0T0nEq","dq0n0d2W0R0d0nEq","dq0n0d0T1R0S0kFq","dq0n0Y0A0M0F0O0kFq","dq0n0Y0A0N0G0O0kFq","dq0n0d0A0G0F0O0kFq","dq0n0d2R0V0kFq","dq0n0d3W0kFq","dq0n0d0L1R0T0kFq","dq0n0X0A0N0A0R0kFq","dq0f0A1N0J0dGq","Bq1nAq1nAq0n0k0X0J0N0J0L0fGq","Aq0k0T0d0n8q0d1Q0d7q1n0d0Y0L2K0L0fGq","9q0n0f1V0c0n6q0d090Z0U0A0k4q1n0d0X2W0N0G0K0J0Q0k0nEq","9q0l0e0c0Y0V0d0l4q0d080Z0a0P0Q0k3q0l0Y0T0K0J0R0S1W0R0G0H0A0M0X0nDq","9q0n1c0Y1W4n0f090Z1a0P080k2q0l0Y1W0T0N0G0I0N0T0V0K1G0A0L0Y0lCq","9q0l2c0Y0Q0D0Z0Y1d0O0U0e1a0P080k1q0k0X3W0V0N1K0G0R0T2G0R0W0Y0l1q2n6q","9q0n0e0U0X0Q14091T0A0J0Q0Z0P0a0P0Q0k0q0k0Y0A2O0T0W0V0O1K0I0N1G0M1W0S0Y0n0c2X0n5q","9q0n0U0V0O140M0V0W0O0M0H0J0M0U1P0Q1n0Y0V0T0N1A0I0V0W0T0G1K1I0G0S0W0V0N0T0Y0S1A0J0Q0i4q","8q0l0X0R0T0703080N0V0S0A0I1H0K0J0U0P0Q0n0Y2W0V0N0K0G0O0V0W0O0G0K0J0G0H1V0N0T0W0R0W0R0M0L080B0a0j2q","7q0n0d090T0Q04070F0O0Y1R0O0G0K0H0I0K1F0n0X0O0R0V1W0V0N0I0K0V0R0G0K0I0K1V0I0G0V0S0M0V0S0G0L0803000D0j1q","7q1n0X0L0702090A0X2n0f0O0I0K1I0J0G0k0X0A1F0R1W0T1H1N1K0A0S0W0O0K0G0V0R0F0R0S0F0K0815010E0i0q","6q0n0i1n0X0705080X3a0i0f0O0J0K0H0G0M0n0Y0V0S0F0O0R1V0H0K0I1K0J0O0V0R1G0O0V0O0G1S0A0J0825000C0l","6q0n050j0n0i00030Z0j05061E0a0i0j0O0A0F1G1f1W0T0K0G0N0V0R0I2K0J1R0G0I0A1T0G0K0R0N0Y0d0P0003160B0n","6q0n0D0k0n0i100a0j050B0a0E1a0n0X0O1R0N0Y0n0Y1W0O0H0G1S0G1K0I0J0I0J1K0R0S0O0M0G0A0Y0k1n0a06050C0a0l","6q0n0k1n0j100a0j3E1a0n0Y1T0V0W0Y0n0R0V0W0S0K0G1R0G0K1I0G0A0I2G0I0A0L0X0d0k2q0n0i1a0j0q","6q3n0a100a0k0a2E0a0i0j0O1F0O0S0Y0n0Q0L1W0N0M0K0I0K0I0H0I0N0V1T0R0T0R0d1kAq","5q0k0Q0f0n0a030605000a0j2a0i0k0Q0F2G0A0Y0n0Q0I0R0T0N1K0I0H1K0M170d3n0k0d0nAq","5q0n0A083a0D100a1n1k0X0J1N2T0Y0d0O0K0G0I2K0I0G09070402000C0j0f1d0Y0X0kAq","3q030B0P0704000P1e0D0105001E0P0D570W1Y6K0G0L0711030B0a0d0S0T0V0X0D0E0j9q","5q0i0P0006000i0D00051230070807280O0Y0R0I4K0G0L08040105060E0n2Y0X0D0E0C0E0i8q","6q0P00150i0C1012351407180Q0Y0R0I4K0G0L080401050B0E0a3n0b0C1E0C0i8q","5q050i0a060i0P0a0D0B01421100150P0V0G0M0I2K0G0L08040105060E0i4q0l0E0B1E0i8q","4q0B1q0l0i0D000C0i0a0305120103060B160P0X0K2I0K0I0H0L080401050C0a0n6q0j2i0j8q","3q0B3q0h0a0E300311060B1E0C0a08090H0K1I0H0M0K070405060C0i0nLq","8q0n1f3i3C0E1C0i0d081O0G0I1H0A0804061C0i0nMq","7q0k0Y0T0Y2d0n3E0C0E0j0d3W0R0G0M0A0Y0P0B0C0E0iOq","4q1n0k0Y0V1Y1T0V0d0a1C0E0C0a0f0L1R0S1W0R0M090k0a0C0E0iPq","1q0n0k0i0E0X7Y0T0Y0i0E0B0a0f0V0W0V1G0N0K1M0R0k1a0nQq","0q0n0a0C0E0C0D0X2Y0V2T0Y0d0k0j0a0d0N0R0V0W0T1G0H0G0R0Y0k1nRq","0l0a0C2E0C0P0W0T0X3f0k1n0k0f0W0O1G0N0V0O0H0G0O0Y0fUq","0k0C3E0C0D0f1k4q0n0f0X0L0S0V0O0K0G0O0N0A0R0Y0fVq","0l2E1C0E0a0n5q0n0Z080J0M0I0O0S0K0O0K0R0Y0f0nWq","0q0j3a1n4q0j0i0E0004080L0M0G0F0H0R0d0f0nYq","1q3n5q0i0B0003050204080L0G0R0d0k0naq","Aq0i0B0105062204080Y0d0ncq","Aq0a060B060B0502010B0i1ndq","Aq0i06030B02100C0igq","Aq0n0i0E0a2E0ihq","Bq5niq"]},land:{w:58,h:47,rows:["kq0l0k0n7q","kq0d0F0O0f6q","iq0l0c0A0G0A0O0n5q","iq0k0A0H0M0A0O0n5q","6q0k0f0n9q0f0d0fLq0n0M0A0F0A0O0n5q","5q0n0Y0S0d0l7q0f0Q0U090dKq0n0R2V0Y0n5q","5q0l0c0Y0V0Y0l5q0f0Q0U0Z080X0nJq0n3W0Y0n5q","4q0n0e0Z0c0W0V0d0n3q0k090U0e0Z0P0X0nJq0n0W0T2O0d0n4q","5q0f0U0c0Y0W0Y0j1k0n0k0O0U0e0Z1P0X0nJq0n0X0A1G0A0J0f0n3q","5q0f1c0X0V0700070S0W0T0H0e0a2P0X0nKq0f0Q0A0F0M0S0W0d0k2q","5q0f0U0Y0S0803070R0W0S0J0M0Q0U2P0X0nLq0f090O2W0T0f2q","4q0n0b0A0V0904070J0T0W0O0N0K1J0Q1P0X0nMq0d2V0W0S0Q0f1q","3q0l0c0A1T0703080N0T0J1A0K1I0J0Q0U0X0nNq0d0L0G0K0M0G0M0k0q","3q0k0d0Q0R0Q04070I0O2d0Y0A0K0H0G0J0A0Q0kOq0d0S0O0G0M090k0q","2q2n0k0R0701080J0d3n0d0A2H0M0G0Y0kNq0n0d0S1V0T0f0q","2q0j0P1n0j0402070d0j0D2i0n0f0O0H0K0N0K0N0k7q6n9q0k0Y3W0n","2q0i061n0k03000P0n0P000C1a0i0n0X0A0I1G0A0f3q2n0f6d0k1n7q0d0L0R0O0R0n","2q0j0b1n0k01000E0n0Z0B2a0i0n0Y4T0V0n0q0n0f0Y1X0R0T0W0S2A0S1Y0X0d1n3q0n0Y0A0M0G0O0n","2q4n05000P0n0k0j1i1k0n0Y0N0R0S1W0Y0n0k1W0S2A0T1W0S0M0G0T0W0V0J0M0O0d0n2q0n0d0L0M0I0O0n","1q0l0k2n0P100B0j0k0j1n1k0f0O2F0O0N0Y0f0Y2W0T0K0I0N1W0S0G0K0N1W0O0K0I0S0d0n1q0f1W2V0n","1q0n0O0f0n0i0B0D0B000B0j3k0f0O1L0N0L0K0I0X0Y0K0M0T1W0L0I0N0V0W0R0I0K0G0V0W2K0V0Y0k0n0k0X0R0T1W0f0q","1q0j08070C0a1e0a03000B0j0n0k0j381Q1W1Y0N0F0R1W0L0K0G0O0W0R0I0K0I0V0W0N1K0V0W0X0n0X0A0G0F0T0W0k0q","160D0403000B0e0a0B010503150605040724070R0V0Y0O0G0K0G0T0W1K0G0R0W0R0G0K0G0V0W1K0I0V0W0J0X0I0K0M0F0R0Y0k0q","1q0n0Z0006000i0E0005123107180L0J0L0N0X0Y0O0G0K0G1T1K0G0R0V0N0K0I0G0T0O0I0K0G0V0W0K0A0J0G0F0J0Y0n1q","1q0D0a0B000B0i0a10422104270Z0Y0O0G0I0K0G0T0R0G0K0G0R0T0F0N1H0K0I0K0I0O0W0S0M0A0d0Y0A0Y0k2q","0q0B030a0i0a0i0D0P0i0a01124100060C0B0Z0N0G1H0K0I0R0N1H0G0N0R0G0A0H0M0I1K0G0T0V0K0M0A1f0Y0n3q","0B3q0l0E03001P00410B1C0B07080O0I0M1H1K1I2H0G1F0d0X0A2K0J1R0G0N0A0f1n4q","5q0k0i0B160B0615060C0E0C1604080L0G2H1K0I2H0M1F1d1M0I2K2I0O0A0d6q","7q3n0i0C0E1C0B31080L0G8H0G0O1d0A0I1H0I0K0H0I1K0N0A0f6q","Bq0i0B0C06211201080L0F0G1H1I0H0G0J0N0A0d0f090N0G0R0W0V0W0O0F1G0F0L0f6q","Bq0i115205080R1O0H0I0K0I0G0R0Q191d0A0M0G0N0R0V1W0R2O0R0f6q","Aq0k0j0C00053205000U2W0S0K0I0K0A0d0a040D0f090M1H1G0N0V4W0d7q","8q0k0f0T0d0a06052103000D0d3V0S0N0M090Y0a000E0k090M0H1K0H0G1H0T2W0f7q","7q0f0Y0T0Y0V0f0a260B0E0i0f0V0S1K0G1R0A0M0f0a030a0k090G0R1T0V1W0V2W0k8q","6q0k0Y0V3Y0k0a0C0B0a0n0Y0R0S0W0S0G0I0H1G0Y0k1C0a0k090M0I0K0G0T3W0Y0f0n8q","5q0k5Y0V0Y0j1a0k0Y0S0J0N0O0W0S1M0O0T0d0a1C0a0k090M1I0H1G0O0S0d1n9q","4q0n0Y0V5Y0V0Y0n0k0R0S0W0T0L0I0O0V0M0G0T0f0i0C0a0k0j0f0d0A0O1H0N0M0O0V0Y0kAq","4q0n1P2Y0V1Y1n0f0M0A0M0N0T0N1G0H0K0Y0f2n0k1Y0d0k0R0A0M0N2V0W0T0dAq","3q0n0a0C0E0P0Y0V0Y0k0n0q0j180L0H0G0I0A0G0N0d0f0n3q0k0T0Y0T0d0f0X0A0M0H2K0G0R0k9q","3q0i0C1E0C0P0f0n1q0l060304080L0M0A0L0Y0k1n1q2n0k0V1Y0V0Y0n0Y0J0N0M0H0M0G0T0n9q","3q0i0C3E0n1q0l0C00050104080S0Y0k0n3q0n0a1E0P0D0X0d1k0n0c190K0L0M0A0V0n9q","3q0i0C1E0C0i1q0n0E0305020501060b0n5q0a1E1C0E0i0j1B062407080K0T0kAq","3q0i1E0a0B0i1q0n0B00050102050E0k5q0i0E0a2E0i0C000310012200080kBq","3q0j2E0a0l1q0n0C1506120i6q0i0C0E0C0B0i0a05160C0B150100060iCq","4q2i0j2q0n0E06050C030C0j6q0l2j0i0n0a0B150B0210050B0iDq","Cq0n0a0E0a0C0iDq0l0a0D1E0C1D0i0nEq","Dq3n0mEq6nGq"]},sit:{w:46,h:58,rows:["4q2nEq1nKq","3q0n1X0dDq0d1Q0fJq","2q0n0i0U0F0A0c0lAq0d0A0U0Z0Q0nIq","2q0n0e0a0c0Q0A0c0n8q0d0A0U0Z0P0Q0nIq","2q0n0e1a0c0O0A0d0n6q0d0A0U0e0a0P0Q0nIq","2q0n0e1a0e0U0A0N0f0n1j1k0n0d0A0U0e1a0Z0Q0nIq","2q0n0e1a0Z0Q0I0V0W0800040A0S0T0A0I0c0e1a0P0Q0nIq","2q0n0e0a0Z0Q0A0O0W0N14080R0W0N0M0I0G0Z0a1P0Q0nIq","2q0n0c0U0Q1M0T0S0904070L0T0V0I0K0I0J0F0U1P0Q0nIq","2q0n0X290G0V0L0705090G1R0G1N0H0G0J0Q0U0Q0nIq","2q0k0Q0d0f0d0X1N0705080A0O3k0f0O0F0M1F0nIq","1q0n0c0d3n0X080504080O0d3a0i0f0M0G0K0A0Y0nHq","1q2n0D0i2n070105080f0E001E1a0i0f0R1G0L0kHq","2q0n0k000a2n0601000E0n0B002E1a0n0X090F0L0kHq","1q0f1n0Z0j2n0B01000E0n0E0C2E1a0n0Y0S1T0d0lGq","1q0d0f0n0k3n0B01000P0n0a3E1a0n0Y0R0V1W0kGq","0q0n0d0Q1k2n0a210B1i3E0a0i0d0O0A0G0T0Y0nGq","0q0k1L0V2n0D3603054i0j0f1L0R0S0R0V0nGq","0a0Z27080D0B000a0e0a0e0601030a2i0b37080Q0W0kGq","1D2713110D1e0P040501300447080d0nGq","0q0n0d0T0735000P0e0305123504080L0S0T1W0kHq","1q0i0P00150201000E0i000301520304280fIq","1q001B0003010B0E2a0B060112211502060iJq","3q0i0E06020i0j0B050a0j0C00020105160C0E0P070iJq","4q0n0j0E06051110030506050B0E0D1X0R0M070fIq","5q0j2E460C1E0C0B080L0K0J0K0L0X0kHq","4q0n0E001B3E0C3600080L0H0L0K0N0A0d0nGq","4q0n0P00114611030102070F0L3K0S0nGq","4q0n0E000502414205090L1K0G0R0W0Y0nFq","4q0a0305B204090L0K0I0K0V1W0f4q3n6q","4q0a000501A204090L0I0N0V1W0R0X0n2q0f4d0n4q","4q0a0005B204090L0K0V0W0T1N0M0f1q0k0O3A0O0d0l3q","4q0a0005B205090L0K0N1K0J0K0A0R0k0n0Y0A0O2N0S0T0X0l2q","4q0a0005920501070N2K0I1K0J0N0V0Y0n0Y0N0I0K0J0T0W0T0A0X0k1q","4q0a0305A207090L0I2K0G0J0N0V0W0T0d0f3T0W0S0I0N0A0f1q","4q0n0E00058201080L0G1K0I0G0N0V1W0T0H0F0f2n0d0T0G0K0N0L0X0k0q","4q0n0a00057204070K0I1K0I0N1R1V0O0G0M0A0X0n1q0n0f0Y2W0V0f0q","4q0n0a92040L2K0J0I0N0T0A290A0H0M0S0f2q0n0f0Y2W0Y0n","4q0n0d0D0B0511220104080N3K0A0R0f090d1k0d0A0T0W0Y0k2q0k0Y0T0N0K0R0n","4q0n1d0a1B06020100060j0O0A0I0G0J0K0A0X0k1d0X1Y0V0W0R0L0f2q0n0d0V0R0A0Q0n","4q0n0d0A0f0a0C0E0B160E0n0R0N1O0N1A0R0n0d2A0J0N0L0J0A0V0n1q0n0d0Y0V0N0R0n","4q0n0f0S0W0k0a0C3E0k4W0N0A1d0A0K1N0L2K0J0R0f1q0n0d1Y0W0Y0n","4q0l0n0Y0L0T0k0a0C0E0C0E0k0S3R0N0O0n0O0J4K0N1K0A0Y0n0q0n0d1Y0W0Y0n","4q0f0k0X190T0n0E0C1E0k0M2A0I0A0X0k0O0J2K0J0S1V1W0Y0n0q0n0d0V2Y0n","4q0f0k0Y0L0R0L0Y0a1C0E0k0T1R1K0A0X0k0O0J2K0I0K0N0R0W0V0Y0n0q0n4Y0n","4q0f0d0f2W0V0f0i0a0E0k0Y1W0T0N0G0T0n0R0J0K0I3G0A0G0A0X1n0d4Y0n","4q0f0T0k0T1R0S0T0k0i0C0k0T1R0S0N0R0f0d0N1K0N4T0N0J0Q0n0k0V3Y0f0n","4q0f0Y0k0O0G1F0T0d0i0C0k0O0H0I0G0J0R0k0d0J0N1K2R2W0V0Y0n0d4Y0n0q","4q0n0d0k0Y0W0V0O0T0f0i0C0k2W0S0K0R0k0d0T1K0I0G1A0N0T1W0Y0n3Y0V0Y0n0q","5q0k0f1S0T0O0R0f0i0C0k0T2S0L0R0k0d0V0R0A0G0I0N1O0N0T0W1f4Y0k1q","6q0X0A0L0J0I0F0f0i0C0n0O0A0G0A0N0T0k0d0V0Y0T0O0F0R4W0n4Y0k2q","4q1n0b280M0J0d0i0E0j09080F0L0O0Y0Z0k0d2X0W0T0O0V1W0Y0k3Y0l3q","3q0i0E0i0P03060507080b0j0i0D040507080L0f0i0j0a03050B0U0X1Y1W0k0f0S0Y0d0l4q","2q0n0a0i0P0005010201061i13010311071k0603020311070X0Y0T0f0k1Y0k0n5q","2q0n0a0i0106050B06030B0n1605060B0501000i0P0005060B0605030D0X0Y1k0d0n7q","2q0n0a0i16050C02000C0k1B001B0001060i0a0601060B0100060C0i0n0kAq","3q0n0j0E0C0B0E0B0C0j0n1E0B0E0C0B0C0a0n0a0E0B1C0B0E0i1nCq","5q5n1q6n1q7nEq"]},lie:{w:62,h:32,rows:["5q2nEq1nZq","4q0n0d0M0dDq0k1X0kYq","4q0n0Z0Q0A0dBq0d090Z0U0X0nXq","4q0n0a0e0Q0A0d9q0c090Z0e070X0nXq","4q0k0P0Z0U0M0K0f7n0d0A0U0e1P0Q0kXq","4q0k0P0Z0e0U0A1Y0O070B0D0X0Y0X0A0U0e0a1P080fXq","4q0k1P0Z0Q0A0R0T080004081S1A0U0Z2P080fXq","4q0k1P0Q0A0O0W080405080R0W0R0G0K0J0Q0U1P080fXq","4q0k0P0F0L0M0T0W0801070L0R0V0J0K0J0K0L0M0U0P080f6qCnDq","4q0n0F0K0G0R0W0R04070M0L0W0T4K0L0H0Q0A0f2q3n0d1Y2X0Y0d1Y1X0d0nCq","3q0n0d0A2I0L0R01070L0N0V0N5K1L0J0V0k1n0d0T1O0V1W0L2A0L1V1A0K0R0f0k0n9q","3q0n0F0G1K0J0L0Q01070L0K0S2N6K0N3W0V0L0J0R2W1M0K0J0T0W0N0K0J0A0V0W0d0n8q","3q0n0O3A0L0801070L0H0G4A4K0I0T0W0T1W0T0K0N0V0W0V3K0V0S0J0K0J0G0V0W0L0d8q","3q0n0X0k0n0k0X0A0701070L0G0O4k0O0J0K0I1J0O0Y0A0R1W0K0A0S0W0V0N0K0N0A0S0R0J0K0J0K1W0N0A0d7q","3q1n0i0a1n0X040204081k0n1i2n0X0L0N0K0S0W0Y0M0N1W0K0I0K1W0K0N0A1Y0L0I0K0G0S0T0N0K0N0A0d6q","2q0n0d0n0P0B2n0D03000i0n0B0E1a0i0k0n0X0S1T1W0Y0T0A0O0W0N0J0L0W0V0I0A0d0f0d0L0I0K0G0N0K0G1K0N0M0k5q","2q0n0d0n0b0a2n0D03000i0n0P1i1j0k0n0X0A0J0I0R0T0Y0X0A0O0W0N0J0L0V0L0A0X0d0O0A0K0I1K0G0I0K1I0K0A0k5q","2q0n0Q0X0k1n0d0804100D1k3n0k0X0A0K2G0T0Y0T0A0O0W0N0J0K0S0J1d090G0N0J0N3T0V0W2V0Y0n4q","2q0n0Y0A0d0n0d07041B06000X4n0X0J1L0R0T1W0Y0G0I0K0O1J0N0A0d0f0A0N0K1J0L3N0S0W0V1W0Y1n3q","1q060P270B000D0h0a0e0P03070P3D57080W0R0I1K2J0M0A0d0f0A0N1K0J7A0N0T0Y0Q090d2q","3q0i0P0112060P0i0Z041230030447090Y0K0I1K1J0K0M0A0d0f0A0N0K0J0N2S6R0Y0X0F0A0d1q","4q0P00060502000j0B017534070X0R1G3K0I0M0A0d0f0A0N0K0M0O0R0T6W0Y0d0n0O0F0A0d0q","4q000B0001000B0i0D105501100C0Z0d0X0N1R0K0G1I0J0I0A0X0f0Q0J0I1A092A0L2V0W0Y0f0n0W0R0J0M0n","3q0B0q0n0P060D0i0E1a0D500B0a0P0D0j0k0Y0S0T0W0T0G0I1J0N1L0Y0d0A0R0d0c3d0Y2d1f0k0X0R0W0R0O0n","1q1B0q4i0B000B6i0a0i0k0f09070Q0T1A0O1T0G0A0J0R070Z0f0n1f5k0n4k0Y1J1V0R0n","0q0i1C0B0C0B0E1f0a06000P5a0d0Y0L0W0V181V0K0G0F0R0T0A0G0f1i0a0n0f0Y0V0W0S2A1T2A0S0W0N0A0R0W0Y0n","0l0a4E0C0P0Y0f1k0a0B4004090K0N1V0L0G0V0T0G0H0G0M0R0f0a0D0B0a0d0T3W0S2N0W0S1K0H0T0R0A0M0V0d0n","0k5E0C0D1V0k0E0665080L0A0R0V0G0J0N0R0G0A0M0O0f0a200j0Y4W0S0I0K0N0W0S0I0N0G1T0O0V0Y0l0q","0n0a1C0E1B0C0b0d0f0k050E160C1211070L0G0N0O3J0O0R1T0k0E0B160k0Y4W0S0A0K0S0W0R0G0I0O0W0V0T0Y0k1q","0q0n5i0n0q1n0C06030C0600060B06080T4R0S0R0V0Y0d0k0n0a0C060C0a0f4Y0V1T1Y0V1T1Y0d1k2q","Bq0n0i0B0E160a0k0j0k8n0k0l2q1j0k0jEn0k0n4q","Cq2n1k0ngq"]},swipe:{w:63,h:59,rows:["Gq2ngq","Fq0n0c0M0X0nCq2nPq","Fq0l0Z0U0A0Y0nAq0l0X0Q0c0lOq","Fq0i0P0e0U0A0X0k8q0l0X0U0e0U0dOq","Fq0i0P0a0e0U0A0Y0n6q0k0X0Q0e0i0U0dOq","Fq0i0P0Z0a0c0J0Y7n0X0U1e0a0U0dOq","Fq0e0P0a0Z0U0R0Y0R0704080T0Y0R0M0Q0e0i0a0Z0P0dOq","Fq0e0P0U0Q0N0W0S0800070L0T0S090A0Q0Z0e1Z0U0dOq","Fq0d080F0A0T0V0904070G0O0W0O1M0G0M0U1P0U0dOq","Eq0k0Q291S0804080J0O0S091A0H0K0F0U0P0U0dOq","Eq1d1n0f1M140N0A0Q3k0M0G0K0M1Q0dOq","Dq0k0d0k2n0f080504090O0k3n0k0O0A0K0J0L0fOq","Dq1n0B0E2n0P00010P0n0k042a0n0k0X0J0M0K0fOq","Dq1n0D0P2n0P100a0n0i051E1a0n0d090F0G0fOq","Cq0k0d0n0j3n0P100a0n0j3a0i0n0d0R0S0T0Y0kNq","2q3i5q0n0X0n0k2n0k0E03000a0n0k0n1j0n0k0n0f0S0V1W0kNq","0q0n0i0B01000B0a0l2q0n0d0A0Y0k1n0i0D200B0j0k0f1n1j0k0Q090F0R0W0kNq","0i0a0E020C0601000D0l1q0k0Q180Z1a0D2P0B000B5k0R0J2L0S0kNq","0j050E260105000E0i030D27200B0e0a0e0D03000B2j0i0Z0708070807080kEq2n5q","0n0E0B0a0B0a0B0602070c0q0n0d0U0P0215030D0i0D001513010300570Z0kDq0f1O0Q0f4q","0q0l0i0j0P1e0D070N0A0X1n0501050201000B0j0311420507081S0T0W0fDq0f0G0A0G0A0X0n3q","1q1n0i0P0D07090K0I0A0X0P06000105162a050652010427080fCq0n0O0J0M0N0A0X0n3q","4q0j0X0O2G170d0j0E05000a0j0E050a0j0a00051241050B0iDq0n0Q0A0G0H0A0X0n3q","5q0f0Y0O0L170M0R0O0f0a0D160311163125060P170eDq0n0O0N1T0S0Y0n3q","6q0k0Y0O0F0H0L0G0J090d0n0a0506110301360C0E1P0X0V170nCq0n0V2W0V0d0n3q","7q0f0Y0R3K0A0R0f0n0E0C360C2E0C0B0X0V0K0A0J0L0Y0nCq0f0W0V0R0N0V0k3q","8q0f0X0M0K1G0R1Y0j060B3E0B260503070J0I2K0A0Y0lBq0n0R0L0A0G0I0W0f2q","8q0n0Y0V0X1R2Y0j00013601032102040G0K0I1K0M0S0Y0k0nAq0d0A0K0R0V1W0f1q","9q0n6Y0j123152040G0K0I0K0A0R1W0M0d0k0n9q0f0T3W0Y0n0q","Aq0k5Y0j01A2040G0K0J0I0N0T0W0T0J0T0W0d1f8q0f0W0V0R0O0L0k0q","Bq0k4Y0j019201070J0K0J0G0R0W0T0I0G0T0W0T0A0R0f8q0f1G0H0A0k0q","Cq0n0f2Y0jA201080L1J0K1T0G0I0G0T0W0O0M0R0W0f7q0n2R0L0X0k","Dq0l0d0T0Y0j019203080L0J0K0J0K0J1K0N0T0N1I0R1W0f7q0f1W0V0R0k","Eq0n0d0Y0k0B017201070J0K0J0K2J0K0A0R0W0N1I0R1W0R0d0l5q0n3W0n","Gq0k0n0a00056204080L0I3J0K0J0R0V0T1K0I0R0W0T0N0A0Y0k4q0k0R0S0R0V0n","Iq0j0501420501070L0G4J0K0J0T0W1J1K0S0W0R0G0M0S0k3q0n0Q0A0H0A0T0n","Iq0i0605320501070F4J0I0K1J0K0J1K0G0N0W0T0K0G0R0W0Y0l1q0n0Y0T0N0K0A0f0q","Iq0n0a0605120502070K0LBJ0I0G1T1K0I0T0W0L0X1k0Y0T1W0N0L0k0q","Jq0i0E0B051204080L0I2J0K0O0G0I3J2I0N2K0S0W0T0M0Q0X0A0G0O0V0W0S0R0k0q","Kq0i0E0B0100080L0J0K0J0K0A0X0f1L0I0J0K0I5J0K0V0S0O0A0X0k0A0M0F0R1W0f1q","Lq0i1E0Z0A2J0I0M0A0Y0k180L0G0I7J0K0I0H0A0X0k0A0M0O1Y0f2q","Mq1i0f0S0W1V0S0M090d0k0604080L9J0G0R0S0Y0f0I1Y0k0n3q","Nq0n0d0V3W0O0G0d0n0B010407090L0G2J2L0N0V1W0d0f0X1n5q","Oq0d0A0M0G0K0N0A0X0k0E0C0611070G0I2J0T2V0W0S0L0X0n0l7q","Nq0n0d0A0O0N0J0K0A0Y0n2C0B0504090I0G0I0J0K2N0K0I0A0Y0n8q","Nq0n0d2W0S0L0M0d0i2C0E0C0B0O0M1G0I0J2I0K0T0S0d0n8q","Oq0d0S0V1T0K0Y0k2E3C0Z0R0A1G0K1O0R1W0V0d0n8q","Nq0n0Y0A0M1G0I0d3n0a2E0P0Y0A0M0G0N0T1S0T0R0A0Y0l8q","Nq0f0T0W0T0N0K0O0n0q0n0d0Y0k3n0k0X0A0M0I2G1A0O0R0d0n7q","Nq0f0S1V0R0J0R0n1q0f6Y0k0Y0A0M1K0G0R0T1W0d0n7q","Nq0f091G0K0I0d0n2q0k4Y0T0f0n0Y0A1J0S0W0T0S0T0d0n7q","Nq0f0A0N0H0I0J0k4q0k0Y0W1Y0V0f0n0q0f0Y0G0N0O0G0F0K0d0n7q","Mq0n0Z180L0J0X0n4q0l1U0X0Y0T0f2q0n0S0J3L0d0n7q","Lq0i0a00020407080k4q0j0i1C0P1X0k1q0n0a570a0n7q","Kq0a1002030102040j3q0i0E0C2E0B0a0n0q0l0P050122030E0j8q","Jq0n0D15060C0601060i2q0n0a0B0a0E1C0E0i0q0n0E003503060a0n8q","Jq0n0E06010B0C02010a0n2q0n0a0C0E2C0i1q0n1B001B01050E0j9q","Jq0n0a0C060C0B060P0n4q0l2n1k2q0n0E0C060C0B060C0iAq","Kq6nFq0l5nBq"]},dance:{w:49,h:64,rows:["Fq1nUq","Eq0l0U0Q0kTq","Dq0l0j0e0U0X0kBq0n1fDq","Dq0l1a0c0F0Q0f9q0n0c080U0dCq","Dq0n1a0Z0U090d8q0l0X0Q0e0Z0Q0nBq","Dq0l2a0c090d0n6q0l0X080e0a0P0X0nBq","2q0j3i0l4q0k0a0P0Z0U0O0T0Y0f1j3k0X0Q0e1a0Z0X0nBq","0q0l0i0P0B00130D0l3q0l0P0Q1A0S0W0R0804070J1T0N090Z0e1a0Z0X0nBq","0l0P000D0e060B0Z040j3q0n0U0J0F0M0V0S0L07080J0S0V1M0F0U0e1a0P0X0n2q3i0a0i2q","0k040P0D0B00040D060j2q0n0c08190O0V0L0804090G0S0J191A0U0Z0a0P0X0n1q0a000B00040D0B0i1q","0n1P040B0P0D00030j2q0c0Q2k0M0L0804070N090Y3f0X0A0U0Z0P0X0n0q0n1D0Z030D0a03050i0q","0q0k0E042a0D000j1q0f0X3n0k0R0701080A0X0j3i0k0O0A1U0X0n0q0n0E1304130B030a0n","1q0i0D1a1D000k0q0n0b0n0b032n0j0405070X0b0B0E0a0E0a0i0j0Q1A0Y0n0q0n0D000B0a0D030a0P0a0n","2q0i0P0D0300070Y1n0c0n0Z002n0i100B0n0E000C0E1C0E0i0k0M0A0Y0n0q0a000B2a0B040P0i0q","2q0n0a0005070N0J0d0f0T0n0f0i2n0j00030B0n0E052C0B0C0a0k0M0A0Y0n0q0a00060D1a040B0i1q","3q0k0Q081N0A0Y0k0L0n0k3n0i100B0n0a0E062C0E0a0k0K0R0W0f0k090401001B0E0j2q","3q0n0X0A0M0A0X0k0X0A0d0n0k1n0j0B06040B0n0a4E0a0i0k2W0f0d0A090704000E0j3q","3q0n0d0A0M0L0X0n0T1L0d1n4a050E0j0a2E0a0i0j0R0M0S0Y0k0A0M1K090P0l4q","4q0k0A0I170P270416030P1e0a04000P0j0i2j0k0R0J0A0O0k0c0A0K0I0H0L0f5q","4q0n0R0H180i0P070402030005000a0e0315000C3P470P090L0I0M0A0X0k5q","5q0f0A0N0J0d0i0006030D0i00060i0j06100a012004280d0b080M0J1I0A0d0n5q","5q0f0A0M0L080C000105060a1j1e0j0i0j0P033507080d0f0A0N0I0G0I0J0Y0k6q","5q0f0L0N270P0B0301030a0n1e0l0n0P050122150a0f0R0A1G0I0G0A0d0n6q","5q0k0Y17090L0Y0j050100060j0e0Z0e0i002211000B0n07080L0I1G1A0d0n6q","6q0f080M0L0F0R0d0i0C02000D0i0e0i06051100061B0i0Y08172G0A0X0n7q","6q0f0L0I0H0K0I0R0d0b0C06000E0i0B0001260B0C0i0Y0A0L0F07090J0A0T0k8q","6q0n0Y0A0I1K0G0N08060C0B0605061B2C0B01070L0G1H0L0G0A0M0Y0n8q","7q0k0O0A0K0I0L080401065C0631070L0G1K0I0G0M0T0f0n4q0n2q","8q0f0O0G0K0907020571120502070L0G1K0I0G0V0f0n4q0k0W0f0n0q","8q0n0V0O0L0801B20502070L0G1K0G0O0d0n4q0k2W0f0q","8q0n0f0R0J0805C204080L0H0K0I0R0Y0k4q0n0Y3W0n","9q0n0d0G07D2040L0G1H0R0Y0k5q0n0Y3W0n","Aq0n0d04B20502040I0H0A0O1Y0n5q0n0Y3W0n","Bq0n0B0005920502070L0G0H0R0Y0k6q0n0Y2V0W0n","Bq0n0B0005920502070L0G0O1Y0n6q0n0d0T0M0I0S0n","Bq0n0Q00A20502070L0A0T1Y0n6q0n0Y0J0M0K0M0k","Bq0n0Q00A20502070L0G0R1Y0n6q0n0X0A0M0A0O0k","Bq0n0B0005920502070L0G0A0O0Y0n6q0n0Y0W0V0R0Y0n","Bq0n0B000592050107091K0J0T0n6q0n0Y0S1W0d0n","Bq0n0B0005A211080L0I0J0T0n6q0d0A0G0S0W0k0q","Bq0n0D0005B205080L0A0O0W0k5q0n0X0A0M0K0S0k0q","Bq0n0800C201080L0R1W0n4q0n0d0T0R0F0A0d1q","Bq0n0b04B20104080L1O0R0f3q0n0c0T1W1R0k1q","Cq0n0DA20501070L0G1J0G0V2n0f0d0T0Y0V1Y0d0l1q","Cq0n0815820502070L0I1K0J0R0n1d5Y0d0n2q","Bq0n0Y0X06019205070L0I0J0K0I0O0k5Y0T0d0n3q","Bq0n0O0X0P0601620502070L0H0K0J0A1N0Y0k3Y0T0Y0k4q","Bq0n0O0J0X0D0B0511320103070L0I0J0N0S0V0W0Y0k3Y0d0k5q","Bq0n0V0G0L0Q0E0B15022102070L0I0K0J0N1V0T0Y0k1Y0d0k7q","Bq0n0T0R0I0O0Z2C0B260C0X0K0G0K0J0K1J0A0Y0n0k1n8q","Bq0n0M0A0M0A0S0Z0D0C4E0Y0L0G2J1G0L0Y0nBq","Bq0n0T0R1G0F0V0X0D2C0B0C0P0K1J0K0S1T0W0Y0nBq","Bq0n0d0O0I0G0F0X0Y0U0D3i0Z1K0J0K0R0S0T0S0Y0nBq","Cq0k0A2G0T1Y0Q1n1q0n0S0G1K2G0A0Y0nBq","Cq0n0Y090F0A0R0Y0X0d0k2q0n0d0K0G2K0M0O0Y0nBq","Dq0k0T2R0Y0T0n4q0n0d0L0K0H0I0G0V0Y0nBq","Eq0f3Y0V0k5q0n0Y0A2L0V0d0nBq","Dq0j0c1U0X0Y0V0k5q0n0f0L380U0dBq","Cq0i06000501041X0k6q0f0Q0402010201000PAq","Bq0i06001102010B0P0j6q0n0a000502030105000a9q","Aq0n0E05060B0615020i7q0n0a0105020B060306050j8q","Aq0n0a160C05100E0j8q0j0E03000C06000B0C0j8q","Bq0l0E0B0E060C0P0lAq0j0E0B0E0C0B0E0i9q","Cq5nCq5nAq"]},side:{w:63,h:48,rows:["7q1n8q0k0n0keq","6q0n0W0Y0k6q0l0X1Q0fdq","6q0l0Y0W0Y0k4q0k0X0U0Z080X0ncq","5q0n0e0c0Y0W0Y0k2q0n0X0U0e0a0P0X0ncq","5q0n1e0U1W0Y2n0X0Q0e1a0P0X0ncq","5q0n1e0c0X170X1d0F0Z2a0P0X0ncq","5q0n0e0U080407080T0S0A0M0U0Z1a0P0X0ncq","5q0n0c0F14090S0W0O0M0K0J0F0Z0a0P0X0ncq","4q0n0d0L0701080O0T0L0A0I0K0H0J0F0Z0P0X0nXq0n0k0l1q","4q0d0L0804070J0R0Y1X0O0A0M1G0H0G0O0fWq0k1W0f1q","4q0k0R07050M0A0d2n0f0M0G0H0I1K0A0R0kUq0f0Y2W0n0q","3q0a0k0d0406090d0a0E1a0i0f0G0I2K0N0J0X0nSq0n0d0V2W0n0q","3q0D0a0i00030b0i000C0a0E0a0i0f0A0I0G0I1J0A0kSq0n0d0V2W0n0q","3q0P1i101i030C0a0E0a0i0n0R1S3R0Y0nRq0n0d0J0O0N0L0k0q","3q0j0n0i101i3E0a0i0n2T3W0Y0nSq0d0A0M0I0A0k0q","3q0k0n0a100a0j0a2E0a0i0f1G0A0N2S0Y0nRq0n0d0L0O0A0N0n0q","2q0d0f0i1605000a0i2a0i0f0M1I1G2A0d0n0fRq0k0Y1V0W0d0n","2q0f0P1a0e0D100a2n0f0N1K0R0V3T0Y0d0A0d2k0j3k0nHq0n0Y0T0W0T0W0n","0B060B0D040D0e0a0B11052D0B572W0Y0R0G0A0T0W0S0A0R1W0Y1d2nDq0n0X0A0M0A0R0n","2q0300060j0B03051220010738090L0K0O0V0M0H0G0V1W0N0R1W0V0A0G2d0f1nAq0n0Y0A0M0A0R0n","2q0B050B0i0B10123514481R1M0H0A0R1W0N0G0T0W0V0M0N0T1W0T0R0X0l9q0n0Y0N0M0A0O0n","1q030q1a0E0i0D0B01421100260P0X0K2I0H0I0V0W0K0I0N0W0V0I0G0R1W0S0A0L0Y0f0l6q0k0X0V0W0T0J0d0q","0q062q0a000E0j0a030512113B0E0P0Q0H0G0I1K0I0G0T0V0I0G0K0W0V0I0K0N0T0W0S0G0N0S0V0c0n3q0n0k0Q0A0R0V0W0T0n0q","0B4q0a4011060B1E0B0306070A1G0H2K0I0T0N0A0G0I0W0V0G0M0G0N0W0S0I0J0R0W0L0d2n0d0X0Y0R2K0T0Y0l0q","6q4i1C1E0C060521080L1G0I0K0J0I0S0N1G0K0W0V0G0M0G0O0W0S1I0S0W0R0M2X0M0J1W0R0I0J0Y0k1q","Bq0i0E0B15012201080K0G0H1K0J0I0N1I0G0L0W0R0G0H0G0R0V0N0K0I0S0W0O3A0J0A0T0W0S0L0Y0k2q","Bq0k05120142040F0I0H1K5I0K0R0I1H0G0R0T0G0K0G0S0T0I0J1G0M1O0V0W0T0Y0k3q","Bq0j000162040F0K0I3K4I0G1I1H0N0R0I0K0G1S0G0K0J0f0Y0V1Y0d0k0l4q","Bq0l0D050152040F6K3I0K1I0H0K0I0G2K1N0I0G0R5n6q","Cq0j06020542070H0K1J1K1A1G3I1H0I3K0G0A0G0O0S0W0nBq","Cq0l0a02053201080L0I2K0A0X0Y090M0G3I4K0A0O1R2W0nBq","Cq1n0C01052201080L0A1G0M0A0d0f0A0N0L0K0G0K1G1K0G0N0S0W0V2T0V0nBq","Aq1n1f0j0E03010201050Q2T0R0G090d0i27090L0G1O0I0G0O1V0R0K0I0J0N0W0nBq","9q0n1d0V0T0Y0j0E0B06050P4W0R090d0i00020104070O0W0R1G0N0O0K0I0K0L0T1W0nBq","8q0n0d1V1Y0V0Y0j0E060a0f0N3R0O090d0i160102050B0U0W0M0G0I1G0I0K0V1W0V0Y0nAq","7q0l0c0T4Y0V0Y0j0E0i0f0A0M2G090X0b0C0E0C161C0P0X0R0G0H0G0R0S1V0T0O0I0V0kAq","7q0i0B0X3Y0V0Y0T0Y0k0n0Y0V0W0T0K0M0A0X0j0B4C1E0i0d0N0M0I0O1R0N0G0I0T0W0V0d0l8q","7q0a0C0D0X5Y0f0n0k0V2W0S0G0M0d0j4E0a3n0Y0R0G0I0A0G0I0G0R0W0V0O0A0d0n7q","6q0i0C0E0C0D0U0V0f2n1q0n1M0I0K0N0A0X6n0k3Y0f0Y0J0A1M0N0T0W0R1M0I0d0n7q","6q0j0C1E0C0D0f4q0n0f0W0V0M0I0K0J0f0n1q1n0Y0V3Y0T0Y0n0k0Q0I0J0L0S0R1F0M0G0d0n7q","6q0j0C1E0C0a0n4q0f3T0N0A0d0n3q0j5Y0f2q0n0d0Y0d0T0L0N1L0V0f8q","6q0j2E0C0a0n3q0j180F0L0O0A0R0k2q0l0i0P0X0W2Y0f4q2n0d380Y0n8q","7q0i2E0n2q1i0C010207080L0S0f2q0j0E0B0C0D0Z0X0Y0f7q0j0E0112010b0n8q","8q2i2q0a10032205070c2q0n0a0C2E0C0P0k6q0i0a0C030512010j9q","Dq0n0D051605020503060a2q0n0a0C0E0B1C0a0n5q0j0B0001051201060k9q","Dq0n0D0B050C0603010C0i4q0i4a0n6q0i060B060B0001050aAq","Eq0i0E060C0B060C0i6q4n7q0i0E2C160a0nAq","Fq5nLq6nBq"]},front:{w:46,h:58,rows:["4q2nEq1nKq","3q0n1X0dDq0d1Q0fJq","2q0n0i0U0F0A0c0lAq0d0A0U0Z0Q0nIq","2q0n0e0a0c0Q0A0c0n8q0d0A0U0Z0P0Q0nIq","2q0n0e1a0c0O0A0d0n6q0d0A0U0e0a0P0Q0nIq","2q0n0e1a0e0U0A0N0f0n1j1k0n0d0A0U0e1a0Z0Q0nIq","2q0n0e1a0Z0Q0I0V0W0800040A0S0T0A0I0c0e1a0P0Q0nIq","2q0n0e0a0Z0Q0A0O0W0N14080R0W0N0M0I0G0Z0a1P0Q0nIq","2q0n0c0U0Q1M0T0S0904070L0T0V0I0K0I0J0F0U1P0Q0nIq","2q0n0X290G0V0L0705090G1R0G1N0H0G0J0Q0U0Q0nIq","2q0k0Q0d0f0d0X1N0705080A0O3k0f0O0F0M1F0nIq","1q0n0c0d3n0X080504080O0d3a0i0f0M0G0K0A0Y0nHq","1q2n0D0i2n070105080f0E001E1a0i0f0R1G0L0kHq","2q0n0k000a2n0601000E0n0B002E1a0n0X090F0L0kHq","1q0f1n0Z0j2n0B01000E0n0E0C2E1a0n0Y0S1T0d0lGq","1q0d0f0n0k3n0B01000P0n0a3E1a0n0Y0R0V1W0kGq","0q0n0d0Q1k2n0a210B1i3E0a0i0d0O0A0G0T0Y0nGq","0q0k1L0V2n0D3603054i0j0f1L0R0S0R0V0nGq","0a0Z27080D0B000a0e0a0e0601030a2i0b37080Q0W0kGq","1D2713110D1e0P040501300447080d0nGq","0q0n0d0T0735000P0e0305123504080L0S0T1W0kHq","1q0i0P00150201000E0i000301520304280fIq","1q001B0003010B0E2a0B060112211502060iJq","3q0i0E06020i0j0B050a0j0C00020105160C0E0P070iJq","4q0n0j0E06051110030506050B0E0D1X0R0M070fIq","5q0j2E460C1E0C0B080L0K0J0K0L0X0kHq","4q0n0E001B3E0C3600080L0H0L0K0N0A0d0nGq","4q0n0P00114611030102070F0L3K0S0nGq","4q0n0E000502414205090L1K0G0R0W0Y0nFq","4q0a0305B204090L0K0I0K0V1W0f4q3n6q","4q0a000501A204090L0I0N0V1W0R0X0n2q0f4d0n4q","4q0a0005B204090L0K0V0W0T1N0M0f1q0k0O3A0O0d0l3q","4q0a0005B205090L0K0N1K0J0K0A0R0k0n0Y0A0O2N0S0T0X0l2q","4q0a0005920501070N2K0I1K0J0N0V0Y0n0Y0N0I0K0J0T0W0T0A0X0k1q","4q0a0305A207090L0I2K0G0J0N0V0W0T0d0f3T0W0S0I0N0A0f1q","4q0n0E00058201080L0G1K0I0G0N0V1W0T0H0F0f2n0d0T0G0K0N0L0X0k0q","4q0n0a00057204070K0I1K0I0N1R1V0O0G0M0A0X0n1q0n0f0Y2W0V0f0q","4q0n0a92040L2K0J0I0N0T0A290A0H0M0S0f2q0n0f0Y2W0Y0n","4q0n0d0D0B0511220104080N3K0A0R0f090d1k0d0A0T0W0Y0k2q0k0Y0T0N0K0R0n","4q0n1d0a1B06020100060j0O0A0I0G0J0K0A0X0k1d0X1Y0V0W0R0L0f2q0n0d0V0R0A0Q0n","4q0n0d0A0f0a0C0E0B160E0n0R0N1O0N1A0R0n0d2A0J0N0L0J0A0V0n1q0n0d0Y0V0N0R0n","4q0n0f0S0W0k0a0C3E0k4W0N0A1d0A0K1N0L2K0J0R0f1q0n0d1Y0W0Y0n","4q0l0n0Y0L0T0k0a0C0E0C0E0k0S3R0N0O0n0O0J4K0N1K0A0Y0n0q0n0d1Y0W0Y0n","4q0f0k0X190T0n0E0C1E0k0M2A0I0A0X0k0O0J2K0J0S1V1W0Y0n0q0n0d0V2Y0n","4q0f0k0Y0L0R0L0Y0a1C0E0k0T1R1K0A0X0k0O0J2K0I0K0N0R0W0V0Y0n0q0n4Y0n","4q0f0d0f2W0V0f0i0a0E0k0Y1W0T0N0G0T0n0R0J0K0I3G0A0G0A0X1n0d4Y0n","4q0f0T0k0T1R0S0T0k0i0C0k0T1R0S0N0R0f0d0N1K0N4T0N0J0Q0n0k0V3Y0f0n","4q0f0Y0k0O0G1F0T0d0i0C0k0O0H0I0G0J0R0k0d0J0N1K2R2W0V0Y0n0d4Y0n0q","4q0n0d0k0Y0W0V0O0T0f0i0C0k2W0S0K0R0k0d0T1K0I0G1A0N0T1W0Y0n3Y0V0Y0n0q","5q0k0f1S0T0O0R0f0i0C0k0T2S0L0R0k0d0V0R0A0G0I0N1O0N0T0W1f4Y0k1q","6q0X0A0L0J0I0F0f0i0C0n0O0A0G0A0N0T0k0d0V0Y0T0O0F0R4W0n4Y0k2q","4q1n0b280M0J0d0i0E0j09080F0L0O0Y0Z0k0d2X0W0T0O0V1W0Y0k3Y0l3q","3q0i0E0i0P03060507080b0j0i0D040507080L0f0i0j0a03050B0U0X1Y1W0k0f0S0Y0d0l4q","2q0n0a0i0P0005010201061i13010311071k0603020311070X0Y0T0f0k1Y0k0n5q","2q0n0a0i0106050B06030B0n1605060B0501000i0P0005060B0605030D0X0Y1k0d0n7q","2q0n0a0i16050C02000C0k1B001B0001060i0a0601060B0100060C0i0n0kAq","3q0n0j0E0C0B0E0B0C0j0n1E0B0E0C0B0C0a0n0a0E0B1C0B0E0i1nCq","5q5n1q6n1q7nEq"]}},Bp={sit:1,dance:1,swipe:1},_h=["walk1","walk2","walk3","walk4"];function kh(t){let e={mode:"stand",stride:0,halfStride:t*.13,breath:0,ear:0,tail:0,head:0,headTilt:0,look:0,blink:0,turn:1,dx:0,sy:1,yaw:NaN,feet:new Float64Array(8),pitch:0,lift:0,air:0,action:null},n={L:t,bodyU:0,bodyV:t*.45,headU:t*.42,headV:t*.72,headR:t*.2,tailU:-t*.45,tailV:t*.55,backV:t*.8},a=Oa({z:_n.ACTOR,occ:0,emis:0,shade:"flat"}),r=Oa({z:_n.ACTOR,occ:0,emis:0,shade:"flat"}),o=go.walk2.w,s=go.walk2.h,i=null,l=null,c=0,f=0,u=0;function d(){}function p(w,S,m){if(e.action&&go[e.action])return e.action;if(e.mode==="sit")return"sit";if(e.mode==="lie"||e.mode==="curl")return"lie";let h=i===null?0:w-i,M=l===null?0:S-l;m>0&&(f=f*.6+M/m*.4),c+=Math.abs(h);let y=Math.abs(h)>.05;return u=y?0:u+m,e.mode==="walk"?_h[Math.floor((e.stride||0)%1*4)%4]:f<-60?"jump":f>90?"fall":(e.sy||1)<.92?"land":y?_h[Math.floor(c/(t*.32))%4]:u>5?"sit":"walk2"}function x(w,S,m,h,M){let y=w.time??0,L=x._t===void 0?0:Math.min(.1,Math.max(0,y-x._t));x._t=y;let D=p(S,m,L);i=S,l=m;let R=go[D],W=!Bp[D]&&e.turn>0,X=Math.max(.7,Math.min(1.3,e.sy||1)),K=Math.max(.8,Math.min(1.25,2-X)),B=R.w*K,H=R.h*X;o=B,s=H;let et=0,$=0;D==="sit"||D==="lie"?(et=Math.round((e.breath||0)*.5),$=(e.headTilt||0)*.12):D==="dance"?(et=-Math.abs(Math.sin(y*6))*3,$=Math.sin(y*6)*.06):et=Math.round((e.breath||0)*.5);let nt=D==="jump"||D==="fall"?(e.pitch||0)*.4:0,U=$-nt*(e.turn<0?-1:1),_=Math.round(S),v=Math.round(m-(e.lift||0)*.5),k=h===void 0?_n.ACTOR:h;if(w.batch){r.z=k+.004,w.batch.style(r),w.batch.ellipse(_,v+1,B*.34,3,0,1314846),a.z=k,w.batch.style(a);let F=Math.cos(U),Z=Math.sin(U),N=_,P=v-H*.45;for(let J=0;J<R.h;J++){let A=R.rows[J],q=0;for(let z=0;z<A.length;z+=2){let C=gh.indexOf(A[z])+1,at=gh.indexOf(A[z+1]);if(at<bh.length){let xt=W?R.w-q-C:q,_t=_+(xt+C/2-R.w/2)*K,qt=v-H+(J+.5)*X+et;if(U!==0){let It=_t-N,Mt=qt-P;_t=N+It*F-Mt*Z,qt=P+It*Z+Mt*F}w.batch.rect(_t-C*K/2,qt-X/2,C*K,X,bh[at],U)}q+=C}}}M&&Pu(M,_-B/2,v-H+et,B,H,w.time??0)}return{pose:e,J:n,L:t,build:d,draw:x,at:(w,S,m)=>(m[0]=w,m[1]=-S,m),bounds:(w,S)=>[w-o/2,S-s,o,s],H:go.sit.h}}var[P0,br]=$i.size;Fo(P0,br);var X0=Mu($i,{view:[P0,br],figures:!1}),Ah=En([5909520,11031576,14711327,16162876,16763274],6),Th=En([9075304,13351328,15984336,16775142],5),Gp=En([10336472,14412542,16317180],3),bo={goldfish:En([8006672,12735518,15759916,16753980],5),carp:En([2898506,4876922,8038580,11851996],5),golden:En([9067008,14196748,16765500,16774056],5)},Lh=ma(16753980).map(t=>t*2.2);hc("plan",yc({colors:X0.colors,ramps:[...vh,Ah,Th,Gp,En([10370396,15170203,16761553],3),...Object.values(bo),...Mc([Ah.slice(1,5),Th.slice(1,4)],[Lh],{steps:5,from:0,to:1,fill:[.06,.05,.09],litClamp:.8})]}));var Up=Mh(X0.stack.apply({...X0.env,palette:"plan",areas:[],bloom:{halo:.12},lights:{dither:.02},sky:{top:[.1,.09,.28],bottom:[.98,.62,.42]},litClamp:.8}));function Fh(t){let e=t>>>0;return()=>(e=e*1664525+1013904223>>>0)/4294967296}var Sh=En([9079490,14211314],3),Yp=En([1841722,3288670],3),Eh=En([1851432,3041852,5084245],4),qh=En([3810325,6964262],3),jp={name:"detail",paint(t){let e=Fh(20261219),n=t.layers.sky,a=t.layers.surface,r=t.layers.fore,o=t.layers.mid,s=t.layers.far;for(let i=0;i<46;i++){let l=Math.floor(e()*P0),c=Math.floor(e()*92);e()<.75&&y0(n,Ua(l,c,2,2),K0(),{ramp:Sh,body:1,emis:26,occ:0},{z:.95,ztest:!1})}for(let[i,l,c]of[[52,58,7],[78,44,5],[196,38,6],[222,54,4]]){let f=xr(i-c,l-3,c*2,7,(u,d)=>Math.abs(d-(l-Math.abs(u-i)*.45))<1.1?1:0);y0(n,f,K0(),{ramp:Yp,body:0,occ:0},{z:.94,ztest:!1})}for(let i=0;i<26;i++){let l=Math.floor(e()*P0),c=196+Math.floor(e()*18),f=7+Math.floor(e()*9),u=xr(l-f,c-f,f*2,f*2,(d,p)=>(d-l)**2+(p-c)**2<f*f?1:0);y0(o,u,K0(),{ramp:Eh,body:1+i%2,occ:0},{z:.66,ztest:!1})}for(let i=0;i<40;i++){let l=Math.floor(e()*P0),c=132+Math.floor(e()*60);y0(s,Ua(l,c,5,2),K0(),{ramp:Sh,body:0,occ:0},{z:.9,ztest:!1})}for(let[i,l,c]of[[168,402,13],[226,438,16],[138,452,11],[248,356,9]]){let f=xr(i-c,l-4,c*2,9,(u,d)=>((u-i)/c)**2+((d-l)/4)**2<1&&!(u>i&&Math.abs(d-l)<1.4)?1:0);y0(a,f,K0(),{ramp:Eh,body:1,occ:0},{z:.42,ztest:!1})}for(let i=0;i<9;i++){let l=4+Math.floor(e()*18),c=356+Math.floor(e()*60);y0(r,Ua(l,c,3,12),K0(),{ramp:qh,body:1,occ:0},{z:.2,ztest:!1})}for(let i=0;i<7;i++){let l=248+Math.floor(e()*18),c=340+Math.floor(e()*70);y0(r,Ua(l,c,3,12),K0(),{ramp:qh,body:1,occ:0},{z:.2,ztest:!1})}}},gr=kh(58),Rh=66,Ih=310,Ei={goldfish:{name:"\u91D1\u9B5A",points:10},carp:{name:"\u9BC9\u9B5A",points:30},golden:{name:"\u91D1\u8272\u5927\u9B5A",points:100}},vl=90,Wp=.5,zh=1.5,kn=t=>document.getElementById(t),qa=null;function Xa(t,e=.09,n="triangle",a=.14){try{qa=qa||new(window.AudioContext||window.webkitAudioContext);let r=qa.createOscillator(),o=qa.createGain();r.type=n,r.frequency.value=t,o.gain.setValueAtTime(a,qa.currentTime),o.gain.exponentialRampToValueAtTime(.001,qa.currentTime+e),r.connect(o).connect(qa.destination),r.start(),r.stop(qa.currentTime+e)}catch{}}var kl=()=>{Xa(300,.12,"sine",.1),setTimeout(()=>Xa(210,.15,"sine",.09),90)},Kp=()=>[660,880,1320].forEach((t,e)=>setTimeout(()=>Xa(t,.14,"triangle",.16),e*90)),Xp=()=>Xa(170,.28,"sawtooth",.07);function Vp(t){let e=Fh((t.seed^20907)>>>0),a={cam:su({viewW:P0,viewH:br,seed:t.seed}),state:"menu",sub:"idle",t:0,timeLeft:vl,score:0,combo:0,maxCombo:0,caught:0,bites:0,goldenBiteAt:0,goldenDone:!1,goldenMissed:!1,curFish:null,fails:{early:0,late:0,idle:0},bob:{x:196,y:322},ripples:[],fly:null,splash:[],shadows:[{x:40,y:368,v:13,s:1},{x:230,y:416,v:-10,s:1.3},{x:120,y:448,v:8,s:.8}],happyT:0,toastT:0,lastWin:!1,toast(r,o){let s=kn("toast");s&&(s.textContent=r,s.classList.add("show")),a.toastT=o?2.4:1.5},prompt(r,o){let s=kn("prompt");s&&(s.textContent=r,s.classList.toggle("hot",!!o)),kn("reelBtn")?.classList.toggle("ready",!!o)},hud(){if(!kn("score"))return;kn("score").textContent=a.score+" \u5206",kn("timer").textContent=Math.ceil(a.timeLeft)+" \u79D2",kn("combo").textContent="\u9023\u64CA "+a.combo,kn("caught").textContent=a.caught+" \u689D";let r=kn("timeFill");r&&(r.style.width=a.timeLeft/vl*100+"%"),kn("timer")?.classList.toggle("danger",a.state==="play"&&a.timeLeft<=10)},placeBobber(){a.bob.x=Math.round(152+e()*96),a.bob.y=Math.round(268+e()*118)},ripple(r,o,s){a.ripples.push({x:r,y:o,t:0,big:!!s})},pickFish(){return a.bites++,a.bites===a.goldenBiteAt&&!a.goldenDone?(a.goldenDone=!0,"golden"):e()<.6?"goldfish":"carp"},schedule(r){a.sub="idle",a.t=r?1.5+e():2+e()*2.5,a.prompt("\u7B49\u9B5A\u4E0A\u9264\u2026\u770B\u6D6E\u6A19")},start(){a.state="play",a.timeLeft=vl,a.score=0,a.combo=0,a.maxCombo=0,a.caught=0,a.bites=0,a.goldenDone=!1,a.goldenMissed=!1,a.goldenBiteAt=3+Math.floor(e()*5),a.fails={early:0,late:0,idle:0},a.fly=null,a.ripples=[],a.placeBobber(),a.schedule(!0),kn("startOv")?.classList.add("hidden"),kn("endOv")?.classList.add("hidden"),Xa(523,.08),setTimeout(()=>Xa(784,.09),90),a.hud()},end(){a.state="end",a.lastWin=a.score>=200,a.prompt("",!1);let r=0;try{r=parseInt(localStorage.getItem("jumi-fishing-best")||"0",10)||0}catch{}if(a.score>r){r=a.score;try{localStorage.setItem("jumi-fishing-best",String(r))}catch{}}let o=a.fails,s=o.late>=o.early&&o.late>0?`\u6700\u5927\u6F0F\u5206\uFF1A<b>\u592A\u665A\u62C9 ${o.late} \u6B21</b>\u2014\u2014\u6D6E\u6A19\u6C89\u4E0B\u53EA\u6709 1.5 \u79D2\uFF0C\u770B\u5230\u6C89\u5C31\u6309\uFF0C\u5225\u7B49\u3002`:o.early>0?`\u6700\u5927\u6F0F\u5206\uFF1A<b>\u592A\u65E9\u62C9 ${o.early} \u6B21</b>\u2014\u2014\u6D6E\u6A19\u6643\u53EA\u662F\u9B5A\u5728\u8A66\u63A2\uFF0C\u8981\u7B49\u5B83<b>\u6C89\u4E0B\u53BB</b>\u518D\u62C9\u3002`:o.idle>0?`\u4F60\u6709 ${o.idle} \u6B21\u6C92\u9B5A\u5C31\u4E82\u62C9\u2014\u2014\u5148\u770B\u6D6E\u6A19\u6C89\u4E86\u6C92\u3002`:"\u7BC0\u594F\u6293\u5F97\u5F88\u597D\uFF0C\u6C92\u4E82\u62C9\u4E5F\u6C92\u9072\u5230\u3002";kn("endText")&&(kn("endTitle").textContent=a.score>=300?"\u6293\u9B5A\u9AD8\u624B\uFF01":a.score>=150?"\u6C34\u6876\u6EFF\u6EFF\uFF01":"\u6642\u9593\u5230\uFF01",kn("endText").innerHTML=`<b id="final-score">${a.score}</b> \u5206 \xB7 \u91E3\u5230 ${a.caught} \u689D \xB7 \u6700\u9AD8\u9023\u64CA ${a.maxCombo}<br>`+(a.goldenMissed?"<b>\u91D1\u8272\u5927\u9B5A\u4F86\u904E\uFF0C\u4F46\u8DD1\u6389\u4E86</b>\uFF08\u4E00\u5C40\u53EA\u4F86\u4E00\u6B21\uFF0C100 \u5206\u98DB\u4E86\uFF09\u3002<br>":"")+s+`<br>\u6700\u9AD8\u5206 ${r} \u5206\u3002`+(a.score>=300?"<br>\u7117\u7C73\u4ECA\u665A\u5403\u5230\u6490\u3002":a.score>=150?"<br>\u7117\u7C73\u6279\u51C6\uFF0C\u518D\u4F86\u4E00\u5C40\uFF1F":"<br>\u7117\u7C73\u9084\u9913\u8457\uFF0C\u518D\u8A66\u4E00\u6B21\u3002"),kn("endOv").classList.remove("hidden"));try{window.JumiPlay?.complete()}catch{}a.hud()},reel(){if(a.state==="play"){if(a.sub==="bite"){let r=Ei[a.curFish];a.combo++,a.maxCombo=Math.max(a.maxCombo,a.combo);let o=a.combo>=3?10:0,s=r.points+o;a.score+=s,a.caught++,a.happyT=.9,a.fly={kind:a.curFish,x0:a.bob.x,y0:a.bob.y,t:0},a.ripple(a.bob.x,a.bob.y,!0),Kp(),a.toast(a.curFish==="golden"?`\u91D1\u8272\u5927\u9B5A\uFF01+${s} \u5206`:`\u91E3\u5230${r.name}\uFF01+${s} \u5206${o?"\uFF08\u9023\u64CA +10\uFF09":""}`,a.curFish==="golden"),a.prompt("\u91E3\u5230\u4E86\uFF01"),a.placeBobber(),a.schedule(!1)}else a.sub==="wobble"?(a.fails.early++,kl(),a.toast("\u592A\u65E9\u4E86\uFF01\u6D6E\u6A19\u6643\u662F\u9B5A\u5728\u8A66\u63A2\uFF0C\u7B49\u5B83\u6C89\u4E0B\u53BB\u518D\u62C9"),a.prompt("\u7B49\u5B83\u6C89\u2026")):(a.fails.idle++,kl(),a.toast("\u9084\u6C92\u9B5A\u4E0A\u9264\u2014\u2014\u6D6E\u6A19\u6C89\u4E0B\u53BB\u624D\u62C9"));a.hud()}},step(r){for(let o of a.shadows)o.x+=o.v*r,o.x>P0+30&&(o.x=-30),o.x<-30&&(o.x=P0+30);if(a.ripples=a.ripples.filter(o=>(o.t+=r)<1.1),a.splash=a.splash.filter(o=>(o.t+=r)<.55),a.fly&&(a.fly.t+=r)>.85&&(a.fly=null),a.happyT>0&&(a.happyT-=r),a.toastT>0&&(a.toastT-=r)<=0&&kn("toast")?.classList.remove("show"),a.state==="play"){if(a.timeLeft-=r,a.timeLeft<=0){a.timeLeft=0,a.end();return}if(a.t-=r,a.t>0){a.hud();return}if(a.sub==="idle")a.curFish=a.pickFish(),a.sub="wobble",a.t=Wp,a.prompt("\u6D6E\u6A19\u5728\u6643\u2026\u5225\u6025"),Xa(520,.08,"triangle",.1),a.ripple(a.bob.x,a.bob.y);else if(a.sub==="wobble"){a.sub="bite",a.t=zh,a.prompt("\u6C89\u4E0B\u53BB\u4E86\uFF01\u5FEB\u62C9\u7AFF\uFF01",!0),kl(),a.ripple(a.bob.x,a.bob.y,!0);for(let o=0;o<10;o++)a.splash.push({x:a.bob.x+(e()-.5)*16,y:a.bob.y,vx:(e()-.5)*36,vy:-34-e()*30,t:0})}else if(a.sub==="bite"){let o=Ei[a.curFish];a.fails.late++,a.combo=0,a.curFish==="golden"&&(a.goldenMissed=!0),Xp(),a.ripple(a.bob.x,a.bob.y,!0),a.toast(`${o.name}\u8DD1\u6389\u4E86\u2014\u2014\u6C89\u4E0B\u8D85\u904E 1.5 \u79D2\u6C92\u62C9\uFF0C\u9023\u64CA\u6B78\u96F6`,!0),a.placeBobber(),a.schedule(!1)}a.hud()}}};return t.param("auto",!1)&&a.start(),a.hud(),a}var Ke=null;function Hp(t){let e=ou({layers:X0.stack.layers,stages:[...X0.stages,jp],view:[P0,br],size:X0.size,seed:X0.seed}),n=Vp(t);Ke=n;let a=Gn({z:.38,emis:8,emisGI:0}),r=Gn({z:.38,emis:85,emisGI:0}),o=Gn({z:.4,emis:22,emisGI:0}),s=(i,l,c,f,u,d)=>{let p=d?-1:1;i.batch.ellipse(l,c,11*f,5*f,0,u[2]),i.batch.tri(l-p*9*f,c,l-p*17*f,c-6*f,l-p*17*f,c+6*f,u[1]),i.batch.ellipse(l+p*6*f,c-1,2,2,0,u[3]),i.batch.rect(l-2,c-5*f,5*f,2,u[1])};return{camera:n.cam,enter(){t.renderer.setEnvironment(Up),t.renderer.preloadPalette("plan"),t.setLayers(e),t.renderer.setAutoQuality?.(!0)},update(i){n.step(i)},time(i){n.start();for(let l=0,c=Math.round(i/G0);l<c;l++)n.step(G0)},render(i){let l=i.time;i.addLight({x:204,y:205,radius:190,color:Lh,kind:"point",intensity:1.25});let c=.86+.14*Math.sin(l*11)*Math.sin(l*5.3+1);i.addLight({x:112,y:234,radius:78,color:ma(16757611).map(w=>w*1.6*c),kind:"point",intensity:1}),i.batch.style(Gn({z:.44,emis:0,emisGI:0}));for(let w of n.shadows)s(i,Math.round(w.x),Math.round(w.y+Math.sin(l*2+w.y)*2),w.s,bo.carp,w.v<0);(n.sub==="wobble"||n.sub==="bite")&&s(i,Math.round(n.bob.x-14+Math.sin(l*6)*3),Math.round(n.bob.y+14),1,bo[n.curFish]||bo.carp,!1),i.batch.style(Gn({z:.43,emis:30,emisGI:0}));for(let w of n.ripples){let S=w.t/1.1,m=(w.big?30:18)*S+4,h=m*.3;for(let M=0;M<22;M++){let y=M/22*Math.PI*2;i.batch.rect(Math.round(w.x+Math.cos(y)*m),Math.round(w.y+Math.sin(y)*h),2,1,14217976)}}let f=n.sub==="bite"?7:n.sub==="wobble"?Math.sin(l*30)*2:Math.sin(l*1.6)*1.5,u=168,d=238+f,p=98,x=288,I=n.bob.y+(n.sub==="bite"?6:Math.round(Math.sin(l*2.4)*2)),b=n.bob.x+(n.sub==="wobble"?Math.round(Math.sin(l*26)*3):0);i.batch.style(Gn({z:.36,emis:0,emisGI:0})),i.batch.line(p,x,u,d,3,5913120),i.batch.line(u,d,b,I-8,1,15919832),i.batch.style(o),n.sub==="bite"?i.batch.capsule(b,I-2,b,I+4,3,2,16729943):(i.batch.capsule(b,I-11,b,I-3,4,4,16729943),i.batch.rect(b-4,I-3,8,4,16775142),i.batch.capsule(b,I+1,b,I+7,3,1,16729943)),i.batch.style(Gn({z:.35,emis:40,emisGI:0}));for(let w of n.splash)i.batch.rect(Math.round(w.x+w.vx*w.t),Math.round(w.y+w.vy*w.t+130*w.t*w.t),2,2,15398911);if(n.fly){let w=n.fly.t/.85,S=n.fly.x0+(100-n.fly.x0)*w,m=n.fly.y0+(292-n.fly.y0)*w-Math.sin(w*Math.PI)*84;i.batch.style(n.fly.kind==="golden"?r:a),s(i,Math.round(S),Math.round(m),n.fly.kind==="golden"?1.5:1.15,bo[n.fly.kind],!0)}gr.pose.mode="sit",gr.pose.turn=1,gr.pose.tail=Math.sin(l*(n.happyT>0?14:3))*.7,gr.pose.headTilt=n.sub==="bite"?.35:.18+Math.sin(l*1.3)*.06,gr.build(),gr.draw(i,Rh,Ih-(n.happyT>0?Math.round(Math.abs(Math.sin(n.happyT*12))*5):0),_n.ACTOR,"jumi")},inspect(){return{state:n.state,sub:n.sub,score:n.score,combo:n.combo,caught:n.caught,timeLeft:Math.ceil(n.timeLeft),fails:{...n.fails},warnings:X0.warnings}},boxes(){return[{name:"jumi",role:"hero",x:Rh-30,y:Ih-62,w:62,h:64},{name:"bobber",x:n.bob.x-8,y:n.bob.y-14,w:16,h:24}]}}}var qi=document.getElementById("view");function Oh(){let t=qi.getBoundingClientRect();return Math.max(.1,Math.min(t.width/P0,t.height/br))}var _o=await wh({canvas:qi,width:P0,height:br,seed:X0.seed,scenes:{level:Hp},initial:"level",input:{preset:"platformer"},rendererOptions:{depth:X0.stack.depth,quality:"low",letterbox:[.1,.09,.28],scale:Oh()}});_o.start();qi.focus();var Ri=()=>_o.renderer.setScale(Oh());addEventListener("resize",Ri);addEventListener("orientationchange",()=>setTimeout(Ri,60));window.visualViewport?.addEventListener("resize",Ri);Ri();kn("startBtn")?.addEventListener("click",()=>Ke.start());kn("againBtn")?.addEventListener("click",()=>Ke.start());kn("reelBtn")?.addEventListener("click",()=>Ke.reel());qi.addEventListener("pointerdown",()=>Ke.reel());addEventListener("keydown",t=>{t.code==="Space"&&(t.preventDefault(),Ke.reel())});kn("shareBtn")?.addEventListener("click",async()=>{let t=`\u7117\u7C73\u6293\u9B5A\u9AD8\u624B\uFF1A\u6211 90 \u79D2\u91E3\u4E86 ${Ke.caught} \u689D\u3001${Ke.score} \u5206\uFF0C\u6700\u9AD8\u9023\u64CA ${Ke.maxCombo}${Ke.goldenMissed?"\uFF0C\u91D1\u8272\u5927\u9B5A\u9084\u88AB\u6211\u653E\u8DD1\u4E86":""}\u3002\u6D6E\u6A19\u6C89\u4E0B 1.5 \u79D2\uFF0C\u4F60\u62C9\u5F97\u53CA\u55CE\uFF1F`;try{if(window.JumiShare){let e=await JumiShare.share({text:t,medium:"endcard",campaign:"fishing"});Ke.toast(e==="cancelled"?"\u6C92\u5206\u4EAB\u4E5F\u6C92\u95DC\u4FC2":"\u6230\u5831\u9001\u51FA\u53BB\u4E86")}else await navigator.clipboard.writeText(t+" https://jumi-games.pages.dev/games/fishing/?utm_source=share&utm_medium=endcard&utm_campaign=fishing"),Ke.toast("\u6230\u5831\u8907\u88FD\u597D\u4E86")}catch{Ke.toast("\u5206\u4EAB\u5931\u6557\uFF0C\u518D\u8A66\u4E00\u6B21")}});window.__fishing={start:()=>Ke.start(),reel:()=>Ke.reel(),state:()=>Ke&&{state:Ke.state,sub:Ke.sub,score:Ke.score,combo:Ke.combo,caught:Ke.caught,timeLeft:Math.ceil(Ke.timeLeft),fish:Ke.curFish,fails:{...Ke.fails},viewFill:_o.renderer.layout.canvasW?+(_o.renderer.layout.w/_o.renderer.layout.canvasW).toFixed(3):0,endText:document.getElementById("endText")?.textContent||""},forceFish(t){Ei[t]&&(Ke.curFish=t)},forceBite(t){Ke.state!=="play"&&Ke.start(),Ei[t]&&(Ke.curFish=t),Ke.sub="bite",Ke.t=zh,Ke.prompt("\u6C89\u4E0B\u53BB\u4E86\uFF01\u5FEB\u62C9\u7AFF\uFF01",!0)},forceEnd(){Ke.timeLeft=.01}};
