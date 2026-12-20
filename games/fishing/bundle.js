var qh=Object.defineProperty;var Ye=(t,e,n)=>()=>{if(n)throw n[0];try{return t&&(e=t(t=0)),e}catch(r){throw n=[r],r}};var Gh=(t,e)=>{for(var n in e)qh(t,n,{get:e[n],enumerable:!0})};function Ri(t,e,n){t=Math.max(1,Math.round(+t||0)),e=Math.max(1,Math.round(+e||0));let r=n!==void 0&&n>0?+n:Math.min(t,e)/360,a=`${t}x${e}@${r}`,o=Li.get(a);if(o)return o;let s=t*e/230400;return o=Object.freeze({w:t,h:e,k:r,area:s,px:(i,l=1)=>i===0?0:Math.sign(i)*Math.max(l,Math.round(Math.abs(i)*r)),len:i=>i*r,count:(i,l=1)=>Math.max(l,Math.round(i*s)),fx:i=>Math.round(i*t),fy:i=>Math.round(i*e)}),Li.size>64&&Li.clear(),Li.set(a,o),o}function Ii(t,e,n){let r=Ri(t,e,n);if(!rr[1]&&rr[0]>0&&r.k!==1&&!rr[2]){rr[2]=1;let a=`setFrame(${r.w}, ${r.h}): the frame was asked ${rr[0]} time(s) before it was set, and answered 640 \xD7 360 (unit 1): whatever was built then (kits, figures, feel tables at a module's top level) took its size DEFAULTS at that size and keeps them; this frame's unit is ${Math.round(r.k*1e3)/1e3}. Call setFrame(w, h) FIRST in the module (createApp calls it too, but only when it runs)`;Hh.push(a),typeof console<"u"&&console.warn(`[pixelcore] ${a}`)}return rr[1]=1,Bn=r,Bn}function Ln(){return rr[1]||rr[0]++,Bn}function Ul(){return Bn}function Me(t){if(t==null)return rr[1]||rr[0]++,Bn;if(typeof t=="number")return t>0?Ri(Bn.w,Bn.h,t):Bn;if(Array.isArray(t)||ArrayBuffer.isView(t)){let e=t;return e.length>=2&&e[0]>0&&e[1]>0?Zs(e[0],e[1]):Bn}if(typeof t!="object"&&typeof t!="function")return Bn;if(typeof t.px=="function"&&typeof t.k=="number")return t;if(t.unit!==void 0&&t.unit!==null&&t.unit!==t&&typeof t.unit!="function"){let e=t.unit;if(typeof e!="number"||e>0)return Me(e)}return t.view&&t.view!==t&&typeof t.view=="object"&&t.view.length>=2?Me(t.view):t.viewW>0&&t.viewH>0?Zs(t.viewW,t.viewH):typeof t.width=="number"&&typeof t.height=="number"&&t.width>0&&t.height>0&&t.albedo===void 0?Zs(t.width,t.height):(rr[1]||rr[0]++,Bn)}function Ze(t,e){return!(t>0)||!(e>0)?(rr[1]||rr[0]++,Bn.k):t===Bn.w&&e===Bn.h?Bn.k:Math.min(t,e)/360}function Zr(t,e,n,r){let a=Me(n),o=a.k,s={...t};if(o===1)return s;for(let i of e){let l=s[i];typeof l=="number"?s[i]=l*o:Array.isArray(l)&&(s[i]=l.map(c=>typeof c=="number"?c*o:c))}if(r)for(let i of r){let l=s[i];typeof l=="number"?s[i]=a.px(l):Array.isArray(l)&&(s[i]=l.map(c=>typeof c=="number"?a.px(c):c))}return s}var Li,Bn,rr,Hh,Zs,ee=Ye(()=>{Li=new Map;Bn=Ri(640,360),rr=new Int32Array(3),Hh=[];Zs=(t,e)=>Math.round(t)===Bn.w&&Math.round(e)===Bn.h?Bn:Ri(t,e)});function Yl(t){let e=t.getContext("webgl2",{alpha:!1,antialias:!1,depth:!1,stencil:!1,premultipliedAlpha:!1,preserveDrawingBuffer:!1,powerPreference:"high-performance",desynchronized:!0});if(!e)throw new Error("WebGL2 is required but not available");let n=e.getExtension("EXT_color_buffer_float"),r=e.getExtension("EXT_color_buffer_half_float"),a=e.getExtension("OES_texture_float_linear"),o=e.getExtension("WEBGL_debug_renderer_info"),s={floatTargets:!!(n||r),floatLinear:!!a,maxTextureSize:e.getParameter(e.MAX_TEXTURE_SIZE),maxDrawBuffers:e.getParameter(e.MAX_DRAW_BUFFERS),renderer:String(o?e.getParameter(o.UNMASKED_RENDERER_WEBGL):e.getParameter(e.RENDERER)),software:!1,timerExt:e.getExtension("EXT_disjoint_timer_query_webgl2")};return s.software=/swiftshader|llvmpipe|softpipe|software|basic render/i.test(s.renderer),e.pixelStorei(e.UNPACK_ALIGNMENT,1),e.pixelStorei(e.PACK_ALIGNMENT,1),Vl(e),{gl:e,caps:s}}function Vl(t){let e=Pi.get(t);if(e)return e.bytes=0,e.sizes=new WeakMap,e.kinds.clear(),e;let n=e={bytes:0,sizes:new WeakMap,kinds:new Map};Pi.set(t,n);let r=a=>{let o=t[a].bind(t);try{t[a]=s=>{if(s){let i=n.sizes.get(s);if(i){n.bytes-=i.b,n.sizes.delete(s);let l=n.kinds.get(i.k);l&&(l.n--,l.bytes-=i.b,l.n<=0&&n.kinds.delete(i.k))}}o(s)}}catch{}};return r("deleteTexture"),r("deleteRenderbuffer"),n}function Kh(t,e){switch(e){case t.RGBA16F:case t.RGBA16UI:case t.RGBA16I:return 8;case t.RGBA32F:return 16;case t.R8:return 1;case t.RG8:case t.R16F:return 2;case t.RGB8:return 3;default:return 4}}function Kl(t,e,n,r){let a=Pi.get(t)||Vl(t);a.sizes.set(e,{b:n,k:r}),a.bytes+=n;let o=a.kinds.get(r);o?(o.n++,o.bytes+=n):a.kinds.set(r,{n:1,bytes:n})}function Zh(t,e){switch(e){case t.RGBA8:return"RGBA8";case t.RGBA16F:return"RGBA16F";case t.RGBA16UI:return"RGBA16UI";case t.RG8:return"RG8";case t.R8:return"R8";case t.RG16F:return"RG16F";case t.R16F:return"R16F";case t.RGBA32F:return"RGBA32F";case t.R11F_G11F_B10F:return"R11F_G11F_B10F";case t.RGB8:return"RGB8";default:return"0x"+e.toString(16)}}function Zl(t){let e=Pi.get(t);return e?e.bytes:0}function Ee(t,e,n,r="program"){let a=Hl(t,t.VERTEX_SHADER,e,r+".vs"),o=Hl(t,t.FRAGMENT_SHADER,n,r+".fs"),s=t.createProgram();if(t.attachShader(s,a),t.attachShader(s,o),t.linkProgram(s),!t.getProgramParameter(s,t.LINK_STATUS)){let d=t.getProgramInfoLog(s);throw t.deleteProgram(s),new Error(`[gl] link failed for ${r}: ${d}`)}t.deleteShader(a),t.deleteShader(o);let i={},l={},c=t.getProgramParameter(s,t.ACTIVE_UNIFORMS);for(let d=0;d<c;d++){let m=t.getActiveUniform(s,d);if(!m)continue;let x=m.name.replace(/\[0\]$/,""),F=t.getUniformLocation(s,m.name);i[x]=F,l[x]=Qh(t,m.type,m.size,F)}let f={},u=t.getProgramParameter(s,t.ACTIVE_ATTRIBUTES);for(let d=0;d<u;d++){let m=t.getActiveAttrib(s,d);m&&(f[m.name]=t.getAttribLocation(s,m.name))}return{program:s,loc:i,attr:f,use(){t.useProgram(s)},set(d){for(let m in d){let x=l[m];x&&x(d[m])}}}}function Jl(t,e){Ql.set(t,e||"")}function Hl(t,e,n,r){let a=t.createShader(e),o=Ql.get(t);if(o){let s=/^\s*#version[^\n]*\n/.exec(n);s&&(n=s[0]+o+(o.endsWith(`
`)?"":`
`)+n.slice(s[0].length))}if(t.shaderSource(a,n),t.compileShader(a),!t.getShaderParameter(a,t.COMPILE_STATUS)){let s=t.getShaderInfoLog(a)||"",i=n.split(`
`).map((l,c)=>String(c+1).padStart(4)+": "+l).join(`
`);throw t.deleteShader(a),new Error(`[gl] compile failed for ${r}:
${s}
${i}`)}return a}function Qh(t,e,n,r){let a=n>1;switch(e){case t.FLOAT:return a?o=>t.uniform1fv(r,o):o=>t.uniform1f(r,o);case t.FLOAT_VEC2:return o=>t.uniform2fv(r,o);case t.FLOAT_VEC3:return o=>t.uniform3fv(r,o);case t.FLOAT_VEC4:return o=>t.uniform4fv(r,o);case t.INT:case t.BOOL:return a?o=>t.uniform1iv(r,o):o=>t.uniform1i(r,o);case t.INT_VEC2:case t.BOOL_VEC2:return o=>t.uniform2iv(r,o);case t.INT_VEC3:case t.BOOL_VEC3:return o=>t.uniform3iv(r,o);case t.INT_VEC4:case t.BOOL_VEC4:return o=>t.uniform4iv(r,o);case t.FLOAT_MAT2:return o=>t.uniformMatrix2fv(r,!1,o);case t.FLOAT_MAT3:return o=>t.uniformMatrix3fv(r,!1,o);case t.FLOAT_MAT4:return o=>t.uniformMatrix4fv(r,!1,o);case t.SAMPLER_2D:case t.SAMPLER_3D:case t.SAMPLER_2D_ARRAY:case t.INT_SAMPLER_2D:case t.UNSIGNED_INT_SAMPLER_2D:{let o=e===t.SAMPLER_3D?t.TEXTURE_3D:e===t.SAMPLER_2D_ARRAY?t.TEXTURE_2D_ARRAY:t.TEXTURE_2D;return s=>{if(typeof s=="number"){t.uniform1i(r,s);return}t.activeTexture(t.TEXTURE0+s.unit),t.bindTexture(s.target||o,s.tex),t.uniform1i(r,s.unit)}}default:return()=>{throw new Error("[gl] unsupported uniform type 0x"+e.toString(16))}}}function Qe(t,e){let n=t.createTexture(),r=e.depth?t.TEXTURE_3D:t.TEXTURE_2D,a=e.internalFormat??t.RGBA8,o=e.format??t.RGBA,s=e.type??t.UNSIGNED_BYTE,i=e.filter??t.NEAREST,l=e.wrap??t.CLAMP_TO_EDGE;return t.bindTexture(r,n),e.depth?(t.texImage3D(r,0,a,e.width,e.height,e.depth,0,o,s,e.data??null),t.texParameteri(r,t.TEXTURE_WRAP_R,l)):t.texImage2D(r,0,a,e.width,e.height,0,o,s,e.data??null),t.texParameteri(r,t.TEXTURE_MIN_FILTER,i),t.texParameteri(r,t.TEXTURE_MAG_FILTER,i),t.texParameteri(r,t.TEXTURE_WRAP_S,l),t.texParameteri(r,t.TEXTURE_WRAP_T,l),Kl(t,n,e.width*e.height*(e.depth||1)*Kh(t,a),`${e.width}x${e.height}${e.depth?"x"+e.depth:""} ${Zh(t,a)}`),n}function pe(t,e){let n=e.attachments??[{}],r=t.createFramebuffer();t.bindFramebuffer(t.FRAMEBUFFER,r);let a=n.map((l,c)=>{let f=Qe(t,{width:e.width,height:e.height,...l});return t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+c,t.TEXTURE_2D,f,0),f}),o=null;e.depth&&(o=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,o),t.renderbufferStorage(t.RENDERBUFFER,t.DEPTH_COMPONENT24,e.width,e.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.RENDERBUFFER,o),o&&Kl(t,o,e.width*e.height*4,`${e.width}x${e.height} depth`));let s=t.checkFramebufferStatus(t.FRAMEBUFFER);if(s!==t.FRAMEBUFFER_COMPLETE)throw new Error("[gl] framebuffer incomplete: 0x"+s.toString(16));t.bindFramebuffer(t.FRAMEBUFFER,null);let i=a.map((l,c)=>t.COLOR_ATTACHMENT0+c);return{fbo:r,tex:a,depth:o,width:e.width,height:e.height,bind(){t.bindFramebuffer(t.FRAMEBUFFER,r),t.viewport(0,0,e.width,e.height),t.drawBuffers(i)},dispose(){t.deleteFramebuffer(r),a.forEach(l=>t.deleteTexture(l)),o&&t.deleteRenderbuffer(o)}}}function Re(t){t.bindVertexArray(null),t.drawArrays(t.TRIANGLES,0,3)}function Tr(t,e){return e.floatTargets?{internalFormat:t.RGBA16F,format:t.RGBA,type:t.HALF_FLOAT}:{internalFormat:t.RGBA8,format:t.RGBA,type:t.UNSIGNED_BYTE}}function tc(t,e){let r=e.timerExt,a={},o=[],s=[],i=[],l=null;return{results:a,get pendingCount(){return s.length},get poolSize(){return o.length},begin(c){if(!r||l||s.length>=64)return;let f=o.length?o.pop():t.createQuery();if(!f)return;t.beginQuery(r.TIME_ELAPSED_EXT,f),l=f;let u=i.length?i.pop():{name:"",q:null};u.name=c,u.q=f,s.push(u)},end(){!r||!l||(t.endQuery(r.TIME_ELAPSED_EXT),l=null)},poll(){if(!r||s.length===0)return a;let c=t.getParameter(r.GPU_DISJOINT_EXT),f=0;for(let u=0;u<s.length;u++){let d=s[u],m=d.q;m!==l&&t.getQueryParameter(m,t.QUERY_RESULT_AVAILABLE)?(c||(a[d.name]=t.getQueryParameter(m,t.QUERY_RESULT)/1e6),o.push(m),d.q=null,i.push(d)):s[f++]=d}return s.length=f,a},dispose(){l&&(t.endQuery(r.TIME_ELAPSED_EXT),l=null);for(let c of s)c.q&&t.deleteQuery(c.q);for(let c of o)t.deleteQuery(c);s.length=0,o.length=0,i.length=0}}}var Pi,je,Ql,Wn=Ye(()=>{Pi=new WeakMap;je=`#version 300 es
precision highp float;
out vec2 v_uv;
void main() {
  vec2 p = vec2(float((gl_VertexID << 1) & 2), float(gl_VertexID & 2));
  v_uv = p;
  gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0);
}`;Ql=new WeakMap});function Na(t){if(typeof t=="number"){if(!(t>=0&&t<32))throw new RangeError(`materialId: id ${t} is outside 0..31`);return t|0}if(!t)return 0;let e=Ci(t.receive,1,2),n=Ci(t.gloss,0,1),r=Ci(t.transl,0,1),a=Ci(t.reflect,0,1),o=e+n*64+r*64*32+a*64*32*32+(t.unlit?2048*32*32:0),s=ec.get(o);if(s!==void 0)return s;if(Oo>=32)throw new RangeError("materialId: more than 32 distinct materials (light props are held in 1/16 steps: merge the ones that differ by less)");let i=Oo++,l=i*8;return Qr[l]=e/Oa,Qr[l+1]=n/Oa,Qr[l+2]=r/Oa,Qr[l+3]=a/Oa,Qr[l+4]=t.unlit?1:0,ec.set(o,i),rc++,i}function ac(){for(let t=1;t<Oo;t++)if(Qr[t*8+4]>.5)return!0;return!1}function a0(t=new Uint8Array(256)){for(let e=0;e<32;e++){let n=e*8,r=Qr,a=e<Oo;t[e*4]=Math.round((a?r[n]:1)*112),t[e*4+1]=Math.round(r[n+1]*255),t[e*4+2]=Math.round(r[n+2]*255),t[e*4+3]=Math.round(r[n+3]*255);let o=(32+e)*4;t[o]=r[n+4]>.5?255:0,t[o+1]=0,t[o+2]=0,t[o+3]=0}return t}var nc,Qr,Oa,ec,Oo,rc,Ci,Ui,r0,Jr=Ye(()=>{nc=2.2767857142857144,Qr=new Float32Array(256);Qr[0]=1;Oa=16,ec=new Map([[Oa,0]]),Oo=1,rc=1,Ci=(t,e,n)=>{let r=t==null?e:+t;return Math.max(0,Math.min(n*Oa,Math.round((r===r?r:e)*Oa)))};Ui=()=>Oo,r0=()=>rc});function Do(t=No,e={}){let n=[];for(let M of Object.keys(t)){let y=t[M];if(!y||typeof y.z!="number"||!(y.z>0&&y.z<=1))throw new Error(`depth band ${M}: z must be in (0, 1]`);n.push({name:M,z:y.z,parallax:typeof y.parallax=="number"?y.parallax:1})}for(let M of Jh)if(!n.some(y=>y.name===M))throw new Error(`depth model needs a ${M} band`);n.sort((M,y)=>M.z-y.z);let r={},a={};for(let M of n)r[M.name]=M.z,a[M.name]=M.parallax;let o=r.WALL,s=r.FRONT,i=n.filter(M=>M.z>o&&M.parallax!==1&&M.z<.97),l=n.filter(M=>M.z>=.97),c=i.length?i[i.length-1].z:o,f=(M,y)=>(M+y)/2,u=e.bgStart??(i.length?f(o,i[0].z):f(o,1)),d=i.length>1?f(i[0].z,i[1].z):2,m=i.length>2?f(i[1].z,i[2].z):2,x=[];for(let M=0;M<n.length;M++){let y=n[M],R=n[M+1];if(!R){x.push([1/0,y.parallax]);break}R.parallax!==y.parallax&&x.push([f(y.z,R.z),y.parallax])}let F=M=>{for(let[y,R]of x)if(M<y)return R;return x[x.length-1][1]},b=Sn(x[x.length-1][1]);for(let M=x.length-2;M>=0;M--)b=`(z) < ${Sn(x[M][0])} ? ${Sn(x[M][1])} : ${b}`;let w={playMin:e.playMin??s-.05,playMax:e.playMax??o,behind:e.behind??o+.02,frameZ:e.frameZ??.18,fullFg:e.fullFg??s-.02,skyZ:e.skyZ??.97,airZ:e.airZ??.5,tol:e.tol??.045},E=Math.round(r.HERO*255),p=Math.round(r.ACTOR*255),h=[`#define Z_FRONT ${Sn(s)}`,`#define Z_WALL ${Sn(o)}`,`#define Z_FAR ${Sn(c)}`,`#define Z_SURFACE ${Sn(r.SURFACE)}`,`#define PLAY_Z_MIN ${Sn(w.playMin)}`,`#define PLAY_Z_MAX ${Sn(w.playMax)}`,`#define Z_BEHIND ${Sn(w.behind)}`,`#define Z_FRAME ${Sn(w.frameZ)}`,`#define Z_FULL_FG ${Sn(w.fullFg)}`,`#define Z_BG_START ${Sn(u)}`,`#define Z_BG_SPLIT1 ${Sn(d)}`,`#define Z_BG_SPLIT2 ${Sn(m)}`,`#define Z_AIR ${Sn(w.airZ)}`,`#define CLS_TOL ${Sn(w.tol)}`,`#define ZB_ACTOR_MIN ${Sn(E-1)}`,`#define ZB_ACTOR_MAX ${Sn(p+1)}`,`#define ZB_HERO_MAX ${Sn(E+1.5)}`,`#define PARALLAX_OF(z) (${b})`].join(`
`)+`
`;return Object.freeze({Z:Object.freeze(r),PARALLAX:Object.freeze(a),bands:Object.freeze(n),...w,bgStart:u,bgSplit1:d,bgSplit2:m,far:c,zToByte:ln,byteToZ:td,parallaxOf:F,glsl:h,parallaxGlsl:b})}var No,Jh,Sn,ta,ln,td,un,_n,p2,x2,y2,an=Ye(()=>{No=Object.freeze({NEAR:{z:.06,parallax:1.25},FORE:{z:.14,parallax:1.1},FRONT:{z:.3},HERO:{z:.36},ACTOR:{z:.38},SURFACE:{z:.42},PROP:{z:.46},WALL:{z:.56},BG1:{z:.68,parallax:.75},BG2:{z:.8,parallax:.5},BG3:{z:.92,parallax:.25},SKY:{z:1,parallax:.05}}),Jh=["FRONT","HERO","ACTOR","SURFACE","WALL"],Sn=t=>Number.isInteger(t)?t.toFixed(1):String(t),ta=.97,ln=t=>Math.max(1,Math.min(255,Math.round(t*255))),td=t=>t/255;un=Do(),_n=un.Z,p2=un.PARALLAX,x2=un.playMin,y2=un.playMax});var Rn,Bi,Sr,xa,ji,Xi,ea,qi,Er=Ye(()=>{Rn=`#version 300 es
precision highp float;
precision highp int;
precision highp sampler2D;
precision mediump sampler3D;
`,Bi=`
// depth defines: see depth.js (Z_FRONT, Z_WALL, PLAY_Z_MIN, PLAY_Z_MAX, \u2026)
`,Sr=`
vec3 srgbToLinear(vec3 c) {
  return mix(c / 12.92, pow((c + 0.055) / 1.055, vec3(2.4)), step(vec3(0.04045), c));
}
vec3 linearToSrgb(vec3 c) {
  c = max(c, vec3(0.0));
  return mix(c * 12.92, 1.055 * pow(c, vec3(1.0 / 2.4)) - 0.055, step(vec3(0.0031308), c));
}
float luma(vec3 c) { return dot(c, vec3(0.2126, 0.7152, 0.0722)); }
`,xa=`
const int BAYER4[16] = int[16](0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5);
float bayer4(ivec2 p) { return (float(BAYER4[(p.y & 3) * 4 + (p.x & 3)]) + 0.5) / 16.0; }
`,ji=`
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
`,Xi=`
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
`,qi=`
vec2 homeView(vec2 lp, vec2 par, vec2 range, out vec2 homeCam) {
  homeCam = clamp((lp - VIEW_HALF) / max(par, vec2(1.0e-3)), vec2(0.0), range);
  return lp - homeCam * par;
}
`});var o0,oc,Gi,$i,Wi,ic,i0,s0,sc,lc,cc,fc=Ye(()=>{Er();o0=0,oc=1,Gi=2,$i=3,Wi=4,ic=5,i0=6,s0=7,sc=`
#define T_RECT 0
#define T_RECT_ROT 1
#define T_LINE 2
#define T_CAPSULE 3
#define T_CIRCLE 4
#define T_ELLIPSE 5
#define T_QUAD 6
#define T_TRI 7
`,lc=`#version 300 es
precision highp float;
precision highp int;
${sc}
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
`,cc=`${Rn}
${sc}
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
${Xi}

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
`});function jn(t){let e={...t},n=0;t.z!==void 0&&(n|=oo,e._zb=ln(t.z)),t.occ!==void 0&&(n|=jo,e._occ=so(t.occ)),t.emis!==void 0&&(n|=Xo,e._emis=so(t.emis)),t.shade!==void 0&&(n|=qo,e._shade=t.shade==="round"?1:t.shade==="bevel"?2:0),t.outline!==void 0&&(n|=Go,e._outline=t.outline===null||t.outline===!1||t.outline<0?-1:t.outline|0);let r=id(t);return r!==-2&&(n|=$o,e._egi=r),t.mat!==void 0&&(n|=Wo,e._mat=Na(t.mat)),e._m=n,Object.freeze(e)}var ed,Vi,Po,no,Co,nd,l0,ya,io,ar,so,rd,ad,ro,Uo,mr,Bo,Hi,na,pr,ra,Yi,aa,ao,Ma,uc,od,id,oo,jo,Xo,qo,Go,$o,Wo,c0,Da,Ki,Hn=Ye(()=>{Jr();Wn();an();fc();ed=ln(_n.ACTOR),Vi=12,Po=Vi*4,no=64<<16,Co=8388608,nd=16<<24,l0=32<<24,ya=.75,io=6,ar=(t,e)=>t>>16&255|t&65280|(t&255)<<16|e<<24,so=t=>t===!0?255:t<0?0:t>255?255:t|0,rd=t=>{let e=t.z;return e!==void 0?ln(e):-1},ad=t=>{let e=t.emis;return e!==void 0?so(e):-1},ro=new Float64Array(2),Uo=0,mr=1,Bo=2,Hi=3,na=4,pr=5,ra=6,Yi=7,aa=8,ao=9,Ma=10,uc=14,od=t=>1+Math.round((t<0?0:t>255?255:t)*uc/255),id=t=>t.emisGI!==void 0?t.emisGI===null||t.emisGI===!1||t.emisGI<0?-1:t.emisGI>255?255:t.emisGI|0:t.noGI!==void 0?t.noGI?0:-1:-2,oo=1,jo=2,Xo=4,qo=8,Go=16,$o=32,Wo=64;c0=class{constructor(e){this._m=0,this._zb=0,this._occ=0,this._emis=0,this._shade=0,this._outline=-1,this._egi=-1,this._mat=0,this._v=new Float64Array(3),this._sh="flat",this._ol=null,this._eg=null,e&&(e.z!==void 0&&(this.z=e.z),e.occ!==void 0&&(this.occ=e.occ),e.emis!==void 0&&(this.emis=e.emis),e.shade!==void 0&&(this.shade=e.shade),e.outline!==void 0&&(this.outline=e.outline),e.mat!==void 0&&(this.mat=e.mat),e.emisGI!==void 0?this.emisGI=e.emisGI:e.noGI!==void 0&&(this.noGI=e.noGI))}get z(){return this._m&oo?this._v[0]:void 0}set z(e){if(e===void 0){this._m&=~oo;return}this._m|=oo,this._v[0]=e,this._zb=ln(e)}get zb(){return this._zb}set zb(e){this._m|=oo,this._zb=e|0,this._v[0]=(e|0)/255}get mat(){return this._m&Wo?this._mat:void 0}set mat(e){if(e===void 0){this._m&=~Wo;return}this._m|=Wo,this._mat=Na(e)}get occ(){return this._m&jo?this._v[1]:void 0}set occ(e){if(e===void 0){this._m&=~jo;return}this._m|=jo,this._v[1]=e===!0?255:+e,this._occ=so(e)}get emis(){return this._m&Xo?this._v[2]:void 0}set emis(e){if(e===void 0){this._m&=~Xo;return}this._m|=Xo,this._v[2]=e===!0?255:+e,this._emis=so(e)}get shade(){return this._m&qo?this._sh:void 0}set shade(e){if(e===void 0){this._m&=~qo;return}this._m|=qo,this._sh=e,this._shade=e==="round"?1:e==="bevel"?2:0}get outline(){return this._m&Go?this._ol:void 0}set outline(e){if(e===void 0){this._m&=~Go;return}this._m|=Go,this._ol=e,this._outline=e===null||e===!1||e<0?-1:e|0}get emisGI(){return this._m&$o?this._eg:void 0}set emisGI(e){if(e===void 0){this._m&=~$o;return}this._m|=$o,this._eg=e,this._egi=e===null||e===!1||e<0?-1:e>255?255:e|0}get noGI(){}set noGI(e){e!==void 0&&(this.emisGI=e?0:null)}},Da=t=>new c0(t),Ki=class{constructor(e=4096){this._cap=e,this._defZB=ed,this._buf=new ArrayBuffer(e*Po),this._f=new Float32Array(this._buf),this._u=new Uint32Array(this._buf),this.count=0,this.lastCount=0,this._scratch=new Float32Array(256),this._sx=new Float32Array(128),this._sy=new Float32Array(128),this._sw=new Float64Array(128),this._lb=new Float64Array(io*64),this.hasEmissive=!1,this._uploaded=0,this._s=new Int32Array(12),this._s[na]=-1,this._s[aa]=-1,this.resetStyle(),this._gl=null,this._prog=null,this._vao=null,this._vbo=null}get defaultZ(){return this._defZB/255}set defaultZ(e){this._defZB=ln(e)}resetStyle(){return this._s[Uo]=this._defZB,this._s[Yi]=0,this._s[Bo]=0,this._s[Hi]=0,this._s[na]=-1,this._s[aa]=-1,this._s[ao]=0,this._restyle(),this}style(e){let n=e._m;if(n!==void 0){let f=e;return n&oo&&(this._s[Uo]=f._zb),n&jo&&(this._s[Yi]=f._occ),n&Xo&&(this._s[Bo]=f._emis),n&qo&&(this._s[Hi]=f._shade),n&Go&&(this._s[na]=f._outline),n&$o&&(this._s[aa]=f._egi),n&Wo&&(this._s[ao]=f._mat),this._restyle(),this}let r=e,a=this._s,o=r.occ,s=r.shade,i=r.outline,l=r.emisGI;if("z"in r){let f=rd(r);f>=0&&(a[Uo]=f)}if(o!==void 0&&(a[Yi]=so(o)),"emis"in r){let f=ad(r);f>=0&&(a[Bo]=f)}if(s!==void 0&&(a[Hi]=s==="round"?1:s==="bevel"?2:0),i!==void 0&&(a[na]=i===null||i===!1||i<0?-1:i),l!==void 0)a[aa]=l===null||l===!1||l<0?-1:l>255?255:l|0;else{let f=r.noGI;f!==void 0&&(a[aa]=f?0:-1)}let c=r.mat;return c!==void 0&&(a[ao]=Na(c)),this._restyle(),this}styleZ(e,n){return this.style(e),this._s[Uo]=n|0,this._restyle(),this}_restyle(){this._s[mr]=this._s[aa]>=0?od(this._s[aa]):this._s[Yi],this._s[pr]=(this._s[Uo]|this._s[Bo]<<8|this._s[Hi]<<20|(this._s[na]>=0?no:0))>>>0,this._s[Ma]=this._s[ao]<<24,this._s[ra]=this._s[na]>=0?ar(this._s[na],this._s[ao]>0?this._s[ao]:255):this._s[Ma]}_next(){return this.count===this._cap&&this._grow(),(this._s[aa]<0?this._s[Bo]!==0:this._s[aa]>0)&&(this.hasEmissive=!0),this.count++*Vi}_grow(){let e=this._cap*2,n=new ArrayBuffer(e*Po);new Uint32Array(n).set(this._u),this._buf=n,this._f=new Float32Array(n),this._u=new Uint32Array(n),this._cap=e}hash(){let e=this._u,n=this.count*Vi,r=2166136261^this.count,a=0;for(let o=0;o<n;o++){let s=e[o];r=Math.imul(r^s,16777619),a=a+Math.imul(s^o,2654435761)|0}return(r^a>>>7^Math.imul(a,2246822507))&1073741823}clear(){return this.count=0,this.hasEmissive=!1,this}rect(e,n,r,a,o,s=0){if(r<0&&(e+=r,r=-r),a<0&&(n+=a,a=-a),r===0||a===0)return this;let i=this._next(),l=this._f,c=this._u;return s===0?(l[i]=e,l[i+1]=n,l[i+2]=e+r,l[i+3]=n+a,l[i+4]=0,l[i+5]=0,l[i+6]=0,l[i+7]=0,c[i+9]=(this._s[pr]|o0<<16)>>>0):(l[i]=e+r*.5,l[i+1]=n+a*.5,l[i+2]=r*.5,l[i+3]=a*.5,l[i+4]=Math.cos(s),l[i+5]=Math.sin(s),l[i+6]=0,l[i+7]=0,c[i+9]=(this._s[pr]|oc<<16)>>>0),c[i+8]=ar(o,this._s[mr]),c[i+10]=this._s[ra],l[i+11]=(r<a?r:a)*.5,this}pixel(e,n,r){let a=this._next(),o=this._f,s=this._u;return e=Math.floor(e),n=Math.floor(n),o[a]=e,o[a+1]=n,o[a+2]=e+1,o[a+3]=n+1,o[a+4]=0,o[a+5]=0,o[a+6]=0,o[a+7]=0,s[a+8]=ar(r,this._s[mr]),s[a+9]=(this._s[pr]&~no|o0<<16)>>>0,s[a+10]=this._s[Ma],o[a+11]=.5,this}line(e,n,r,a,o,s){if(!(o>=0&&o<=4096))throw new RangeError(`r.batch.line(x0, y0, x1, y1, width, color): width ${o} is not a px width (PixelBuf.line takes color, width; r.batch.line takes width, color)`);return o>=1.5?this.capsule(e,n,r,a,o*.5,o*.5,s):(this._thin(e,n,r,a,ar(s,this._s[mr]),this._s[pr]),this)}_thin(e,n,r,a,o,s){let i=r-e,l=a-n,c=0;if(Math.abs(i)>=Math.abs(l)?i<0:l<0){let m=e;e=r,r=m,m=n,n=a,a=m,c=l0}let f=this._next(),u=this._f,d=this._u;u[f]=e,u[f+1]=n,u[f+2]=r,u[f+3]=a,u[f+4]=0,u[f+5]=0,u[f+6]=0,u[f+7]=0,d[f+8]=o,d[f+9]=(s&~(no|Co)|Gi<<16|c)>>>0,d[f+10]=this._s[Ma],u[f+11]=.5}capsule(e,n,r,a,o,s,i){return this._capsule(e,n,r,a,o,s,ar(i,this._s[mr]),this._s[pr],this._s[ra],0,!0),this}_capsule(e,n,r,a,o,s,i,l,c,f,u){o<0&&(o=0),s<0&&(s=0);let d=o>s?o:s;if(d<ya){u&&this._thin(e,n,r,a,i,(l|f)>>>0);return}let m=r-e,x=a-n,F=o-s;if(m*m+x*x<=F*F+1e-6){o>=s?this._circle(e,n,o,i,l,c):this._circle(r,a,s,i,l,c);return}let b=this._next(),w=this._f,E=this._u;w[b]=e,w[b+1]=n,w[b+2]=r,w[b+3]=a,w[b+4]=o,w[b+5]=s,w[b+6]=0,w[b+7]=0,E[b+8]=i,E[b+9]=(l|$i<<16|f|(u&&(o<ya||s<ya)?Co:0))>>>0,E[b+10]=c,w[b+11]=d}circle(e,n,r,a){return r<ya?this.pixel(e,n,a):(this._circle(e,n,r,ar(a,this._s[mr]),this._s[pr],this._s[ra]),this)}_circle(e,n,r,a,o,s){let i=this._next(),l=this._f,c=this._u;l[i]=e,l[i+1]=n,l[i+2]=r,l[i+3]=0,l[i+4]=0,l[i+5]=0,l[i+6]=0,l[i+7]=0,c[i+8]=a,c[i+9]=(o|Wi<<16)>>>0,c[i+10]=s,l[i+11]=r}ellipse(e,n,r,a,o,s){r<.5&&(r=.5),a<.5&&(a=.5);let i=this._next(),l=this._f,c=this._u;return l[i]=e,l[i+1]=n,l[i+2]=r,l[i+3]=a,l[i+4]=o?Math.cos(o):1,l[i+5]=o?Math.sin(o):0,l[i+6]=0,l[i+7]=0,c[i+8]=ar(s,this._s[mr]),c[i+9]=(this._s[pr]|ic<<16)>>>0,c[i+10]=this._s[ra],l[i+11]=r<a?r:a,this}tri(e,n,r,a,o,s,i){let l=(r-e)*(s-n)-(o-e)*(a-n);if(l===0)return this;let c=r-e,f=a-n,u=o-r,d=s-a,m=e-o,x=n-s,F=Math.sqrt(c*c+f*f)+Math.sqrt(u*u+d*d)+Math.sqrt(m*m+x*x),b=ar(i,this._s[mr]);return ro[1]=Math.abs(l)/F,l>0?this._poly3(e,n,r,a,o,s,b,7):this._poly3(e,n,o,s,r,a,b,7),this}quad(e,n,r,a,o,s,i,l,c){let f=e*a-r*n+(r*s-o*a)+(o*l-i*s)+(i*n-e*l);if(f===0)return this;let u=r-e,d=a-n,m=o-r,x=s-a,F=i-o,b=l-s,w=e-i,E=n-l,p=Math.sqrt(u*u+d*d)+Math.sqrt(m*m+x*x)+Math.sqrt(F*F+b*b)+Math.sqrt(w*w+E*E),h=ar(c,this._s[mr]);return ro[1]=Math.abs(f)/p,f>0?this._poly4(e,n,r,a,o,s,i,l,h,15):this._poly4(e,n,i,l,o,s,r,a,h,15),this}_poly3(e,n,r,a,o,s,i,l){let c=this._next(),f=this._f,u=this._u;f[c]=e,f[c+1]=n,f[c+2]=r,f[c+3]=a,f[c+4]=o,f[c+5]=s,f[c+6]=o,f[c+7]=s,u[c+8]=i,u[c+9]=(this._s[pr]|s0<<16|l<<24)>>>0,u[c+10]=this._s[ra],f[c+11]=ro[1]}_poly4(e,n,r,a,o,s,i,l,c,f){let u=this._next(),d=this._f,m=this._u;d[u]=e,d[u+1]=n,d[u+2]=r,d[u+3]=a,d[u+4]=o,d[u+5]=s,d[u+6]=i,d[u+7]=l,m[u+8]=c,m[u+9]=(this._s[pr]|i0<<16|f<<24)>>>0,m[u+10]=this._s[ra],d[u+11]=ro[1]}_load(e){let n=e.length;if(n===0)return 0;if(ArrayBuffer.isView(e))return this._scratch.length<n&&(this._scratch=new Float32Array(n*2)),this._scratch.set(e),n>>1;let r=e[0];if(typeof r=="number")return this._scratch.length<n&&(this._scratch=new Float32Array(n*2)),this._scratch.set(e),n>>1;let a=n;this._scratch.length<a*2&&(this._scratch=new Float32Array(a*4));let o=this._scratch;if(r.length!==void 0)for(let s=0;s<a;s++){let i=e[s];o[s*2]=i[0],o[s*2+1]=i[1]}else for(let s=0;s<a;s++){let i=e[s];o[s*2]=i.x,o[s*2+1]=i.y}return a}poly(e,n){let r=this._load(e);if(r<3)return this;let a=this._scratch,o=0,s=0;for(let d=0,m=r-1;d<r;m=d++){o+=a[m*2]*a[d*2+1]-a[d*2]*a[m*2+1];let x=a[d*2]-a[m*2],F=a[d*2+1]-a[m*2+1];s+=Math.sqrt(x*x+F*F)}if(o===0)return this;let i=ar(n,this._s[mr]),l=Math.abs(o)/s;if(o<0)for(let d=0,m=r-1;d<m;d++,m--){let x=a[d*2];a[d*2]=a[m*2],a[m*2]=x,x=a[d*2+1],a[d*2+1]=a[m*2+1],a[m*2+1]=x}let c=this._s[pr],f=this._s[ra],u=1;for(;u+2<r;){let d=6|(u===1?1:0)|(u+2===r-1?8:0),m=u*2,x=this._next(),F=this._f,b=this._u;F[x]=a[0],F[x+1]=a[1],F[x+2]=a[m],F[x+3]=a[m+1],F[x+4]=a[m+2],F[x+5]=a[m+3],F[x+6]=a[m+4],F[x+7]=a[m+5],b[x+8]=i,b[x+9]=(c|i0<<16|d<<24)>>>0,b[x+10]=f,F[x+11]=l,u+=2}if(u+1<r){let d=u*2,m=this._next(),x=this._f,F=this._u;x[m]=a[0],x[m+1]=a[1],x[m+2]=a[d],x[m+3]=a[d+1],x[m+4]=a[d+2],x[m+5]=a[d+3],x[m+6]=a[d+2],x[m+7]=a[d+3],F[m+8]=i,F[m+9]=(c|s0<<16|(6|(u===1?1:0))<<24)>>>0,F[m+10]=f,x[m+11]=l}return this}strip(e,n,r){let a=this._load(e);if(a<2)return this;this._sx.length<a&&(this._sx=new Float32Array(a*2),this._sy=new Float32Array(a*2));let o=this._scratch,s=this._sx,i=this._sy;for(let f=0;f<a;f++)s[f]=o[f*2],i[f]=o[f*2+1];if(typeof n=="number")return this.polyline(s,i,a,n,r);let l=typeof n=="function"?a:n.length;this._sw.length<(l>a?l:a)&&(this._sw=new Float64Array((l>a?l:a)*2));let c=this._sw;if(typeof n=="function"){let f=1/(a-1);c[0]=n(0);for(let u=1;u<a;u++)c[u]=n(u*f)}else c.set(n);return this.polyline(s,i,a,c,r)}polyline(e,n,r,a,o,s=0){if(r<2)return this;if(!ArrayBuffer.isView(e)||!ArrayBuffer.isView(n)){let u=e.length>n.length?e.length:n.length;this._sx.length<u&&(this._sx=new Float32Array(u*2),this._sy=new Float32Array(u*2)),this._sx.set(e),this._sy.set(n),e=this._sx,n=this._sy}if(typeof a!="number"&&!ArrayBuffer.isView(a)){let u=a.length;this._sw.length<u&&(this._sw=new Float64Array(u*2)),this._sw.set(a),a=this._sw}let i=ar(o,this._s[mr]),l=(this._s[pr]&~no)>>>0,c=r>2?nd:0,f=typeof a=="number"?null:a;return ro[0]=typeof a=="number"?a:0,this._s[na]>=0?(this._chainXY(e,n,r,s,f,ar(this._s[na],this._s[mr]),(l&-65281)>>>0,c,0,!0),this._chainXY(e,n,r,s,f,i,l,c,1,!1)):this._chainXY(e,n,r,s,f,i,l,c,0,!0),this}_chainXY(e,n,r,a,o,s,i,l,c,f){let u=((i|l)&~(no|Co))>>>0,d=ro[0]*.5-c,m=Math.max(0,o!==null?o[a]*.5-c:d);for(let x=0;x+1<r;x++){let F=a+x,b=Math.max(0,o!==null?o[F+1]*.5-c:d),w=e[F],E=n[F],p=e[F+1],h=n[F+1],M=m>b?m:b,y=p-w,R=h-E,U=m-b;if(M<ya){if(f){let L=0;if(Math.abs(y)>=Math.abs(R)?y<0:R<0){let C=w;w=p,p=C,C=E,E=h,h=C,L=l0}let $=this._next(),H=this._f,W=this._u;H[$]=w,H[$+1]=E,H[$+2]=p,H[$+3]=h,H[$+4]=0,H[$+5]=0,H[$+6]=0,H[$+7]=0,W[$+8]=s,W[$+9]=(u|Gi<<16|L)>>>0,W[$+10]=this._s[Ma],H[$+11]=.5}}else if(y*y+R*R<=U*U+1e-6){let L=this._next(),$=this._f,H=this._u;$[L]=m>=b?w:p,$[L+1]=m>=b?E:h,$[L+2]=M,$[L+3]=0,$[L+4]=0,$[L+5]=0,$[L+6]=0,$[L+7]=0,H[L+8]=s,H[L+9]=(i|Wi<<16)>>>0,H[L+10]=this._s[Ma],$[L+11]=M}else{let L=this._next(),$=this._f,H=this._u;$[L]=w,$[L+1]=E,$[L+2]=p,$[L+3]=h,$[L+4]=m,$[L+5]=b,$[L+6]=0,$[L+7]=0,H[L+8]=s,H[L+9]=(i|$i<<16|l|(f&&(m<ya||b<ya)?Co:0))>>>0,H[L+10]=this._s[Ma],$[L+11]=M}m=b}}lines(e,n,r=-1,a=0){if(!ArrayBuffer.isView(e)){let u=e.length;this._lb.length<u&&(this._lb=new Float64Array(u*2)),this._lb.set(e),e=this._lb}let o=this._s[mr],s=this._s[pr],i=this._s[ra],l=(s&~(no|Co))>>>0,c=r>=0,f=c?ar(r|0,o):0;for(let u=0;u<n;u++){let d=(a+u)*io,m=e[d],x=e[d+1],F=e[d+2],b=e[d+3],w=e[d+4]*.5,E=c?f:ar(e[d+5]|0,o),p=F-m,h=b-x;if(w<ya){let M=0;if(Math.abs(p)>=Math.abs(h)?p<0:h<0){let L=m;m=F,F=L,L=x,x=b,b=L,M=l0}let y=this._next(),R=this._f,U=this._u;R[y]=m,R[y+1]=x,R[y+2]=F,R[y+3]=b,R[y+4]=0,R[y+5]=0,R[y+6]=0,R[y+7]=0,U[y+8]=E,U[y+9]=(l|Gi<<16|M)>>>0,U[y+10]=this._s[Ma],R[y+11]=.5}else if(p*p+h*h<=1e-6){let M=this._next(),y=this._f,R=this._u;y[M]=m,y[M+1]=x,y[M+2]=w,y[M+3]=0,y[M+4]=0,y[M+5]=0,y[M+6]=0,y[M+7]=0,R[M+8]=E,R[M+9]=(s|Wi<<16)>>>0,R[M+10]=i,y[M+11]=w}else{let M=this._next(),y=this._f,R=this._u;y[M]=m,y[M+1]=x,y[M+2]=F,y[M+3]=b,y[M+4]=w,y[M+5]=w,y[M+6]=0,y[M+7]=0,R[M+8]=E,R[M+9]=(s|$i<<16)>>>0,R[M+10]=i,y[M+11]=w}}return this}init(e){this._gl=e,this._prog=Ee(e,lc,cc,"batch"),this._vao=e.createVertexArray(),this._vbo=e.createBuffer(),e.bindVertexArray(this._vao),e.bindBuffer(e.ARRAY_BUFFER,this._vbo);let n=(r,a,o,s,i,l=!1)=>{e.enableVertexAttribArray(r),l?e.vertexAttribIPointer(r,a,o,Po,i):e.vertexAttribPointer(r,a,o,s,Po,i),e.vertexAttribDivisor(r,1)};n(0,4,e.FLOAT,!1,0),n(1,4,e.FLOAT,!1,16),n(2,4,e.UNSIGNED_BYTE,!0,32),n(3,4,e.UNSIGNED_BYTE,!1,36,!0),n(4,4,e.UNSIGNED_BYTE,!0,40),n(5,1,e.FLOAT,!1,44),e.bindVertexArray(null),e.bindBuffer(e.ARRAY_BUFFER,null)}flush(e,n,r,a){let o=this._gl,s=this.count;return this.lastCount=s,!o||!this._prog||s===0?0:(o.bindVertexArray(this._vao),o.bindBuffer(o.ARRAY_BUFFER,this._vbo),o.bufferData(o.ARRAY_BUFFER,this._cap*Po,o.STREAM_DRAW),o.bufferSubData(o.ARRAY_BUFFER,0,this._u,0,s*Vi),o.useProgram(this._prog.program),o.uniform2f(this._prog.loc.u_origin,e,n),o.uniform2f(this._prog.loc.u_bufSize,r,a),o.drawArraysInstanced(o.TRIANGLE_STRIP,0,4,s),o.bindVertexArray(null),this._uploaded=s,s)}redraw(e,n,r,a){let o=this._gl,s=this._uploaded<this.count?this._uploaded:this.count;return!o||!this._prog||s===0?0:(o.bindVertexArray(this._vao),o.useProgram(this._prog.program),o.uniform2f(this._prog.loc.u_origin,e,n),o.uniform2f(this._prog.loc.u_bufSize,r,a),o.drawArraysInstanced(o.TRIANGLE_STRIP,0,4,s),o.bindVertexArray(null),s)}dispose(){let e=this._gl;e&&(this._prog&&e.deleteProgram(this._prog.program),this._vao&&e.deleteVertexArray(this._vao),this._vbo&&e.deleteBuffer(this._vbo),this._prog=null,this._vao=null,this._vbo=null,this._gl=null)}}});function dc(t,e){f0.set(t,e),Ho.delete(t),lo.delete(t)}function sd(t){return[oa(t>>16&255),oa(t>>8&255),oa(t&255)]}function mc(t,e,n){let r=Math.cbrt(.4122214708*t+.5363325363*e+.0514459929*n),a=Math.cbrt(.2119034982*t+.6806995451*e+.1073969566*n),o=Math.cbrt(.0883024619*t+.2817188376*e+.6299787005*n);ia[0]=.2104542553*r+.793617785*a-.0040720468*o,ia[1]=1.9779984951*r-2.428592205*a+.4505937099*o,ia[2]=.0259040371*r+.7827717662*a-.808675766*o}function pc(t,e={}){let n=typeof performance<"u"?()=>performance.now():()=>0,r=e.size??64,a=e.maxDitherDist??.25,o=e.deadZone??.08,s=e.chromaWeight??4,i=Math.min(256,t.length);if(i<1)throw new Error("[palette] empty palette");let l=n(),c=new Uint8Array(256*4),f=new Float64Array(i*3);for(let C=0;C<i;C++){let V=t[C],et=V>>16&255,K=V>>8&255,nt=V&255;c[C*4]=et,c[C*4+1]=K,c[C*4+2]=nt,c[C*4+3]=255,mc(oa(et),oa(K),oa(nt)),f[C*3]=ia[0],f[C*3+1]=ia[1],f[C*3+2]=ia[2]}let u=Array.from({length:i},(C,V)=>V).sort((C,V)=>f[C*3]-f[V*3]),d=new Float64Array(i),m=new Float64Array(i),x=new Float64Array(i),F=new Int32Array(i);for(let C=0;C<i;C++){let V=u[C];d[C]=f[V*3],m[C]=f[V*3+1],x[C]=f[V*3+2],F[C]=V}let b=new Int32Array(i+1),w=[],E=[];for(let C=0;C<i;C++){b[C]=w.length;for(let V=0;V<i;V++){if(V===C)continue;let et=f[C*3]-f[V*3],K=(f[C*3+1]-f[V*3+1])*s,nt=(f[C*3+2]-f[V*3+2])*s,X=et*et+K*K+nt*nt;if(X>1e-10&&X<=a*a){let _=f[V*3]-f[C*3],v=f[V*3+1]-f[C*3+1],A=f[V*3+2]-f[C*3+2];w.push(V),E.push(_,v,A,_*_+v*v+A*A)}}}b[i]=w.length;let p=Int32Array.from(w),h=Float64Array.from(E),M=new Float64Array(r);for(let C=0;C<r;C++){let V=(C+.5)/r;M[C]=V<=.04045?V/12.92:Math.pow((V+.055)/1.055,2.4)}let y=new Uint8Array(r*r*r*4),R={size:r,data:y,palette:c,count:i,buildMs:0},U=0,L=!1,$=n()-l;function H(C){let V=C*r*r*4,et=M[C];for(let K=0;K<r;K++){let nt=M[K],X=-1;for(let _=0;_<r;_++,V+=4){let v=M[_],A=Math.cbrt(.4122214708*v+.5363325363*nt+.0514459929*et),I=Math.cbrt(.2119034982*v+.6806995451*nt+.1073969566*et),Q=Math.cbrt(.0883024619*v+.2817188376*nt+.6299787005*et),D=.2104542553*A+.793617785*I-.0040720468*Q,P=1.9779984951*A-2.428592205*I+.4505937099*Q,Z=.0259040371*A+.7827717662*I-.808675766*Q,k=0,z=i;for(;k<z;){let Mt=k+z>>1;d[Mt]<D?k=Mt+1:z=Mt}let O=k,B=k-1,at=0,xt=1/0;if(X>=0){let Mt=f[X*3]-D,Nt=P-f[X*3+1],jt=Z-f[X*3+2];xt=(Mt*Mt+Nt*Nt+jt*jt)*(1+1e-12)+1e-300}for(;;){let Mt=!1;if(O<i){let Nt=d[O]-D;if(Nt*Nt<xt){let jt=P-m[O],oe=Z-x[O],q=Nt*Nt+jt*jt+oe*oe;q<xt&&(xt=q,at=F[O]),O++,Mt=!0}else O=i}if(B>=0){let Nt=d[B]-D;if(Nt*Nt<xt){let jt=P-m[B],oe=Z-x[B],q=Nt*Nt+jt*jt+oe*oe;q<xt&&(xt=q,at=F[B]),B--,Mt=!0}else B=-1}if(!Mt)break}X=at;let At=at,Ft=0,Rt=xt,bt=f[at*3],it=f[at*3+1],St=f[at*3+2],rt=D-bt,Tt=P-it,_t=Z-St;for(let Mt=b[at],Nt=b[at+1];Mt<Nt;Mt++){let jt=Mt*4,oe=h[jt],q=h[jt+1],ut=h[jt+2],Et=rt*oe+Tt*q+_t*ut;if(Et<=0)continue;let pt=Et/h[jt+3];pt>.5&&(pt=.5);let ft=bt+oe*pt-D,wt=it+q*pt-P,gt=St+ut*pt-Z,Ot=ft*ft+wt*wt+gt*gt;Ot<Rt-1e-9&&(Rt=Ot,At=p[Mt],Ft=pt)}Ft<o&&(Ft=0),y[V]=at,y[V+1]=At,y[V+2]=Math.round(Ft*510),y[V+3]=255}}}function W(){let C=V=>Math.min(r-1,V*r/255|0);for(let V=0;V<i;V++){let et=C(c[V*4]),K=C(c[V*4+1]),nt=C(c[V*4+2]);for(let _=-1;_<=1;_++)for(let v=-1;v<=1;v++)for(let A=-1;A<=1;A++){let I=et+A,Q=K+v,D=nt+_;if(I<0||Q<0||D<0||I>=r||Q>=r||D>=r)continue;let P=(I+r*(Q+r*D))*4;y[P]===V&&(y[P+2]=0)}let X=(et+r*(K+r*nt))*4;y[X]=V,y[X+1]=V,y[X+2]=0}}return{lut:R,get done(){return L},get progress(){return L?1:U/(r+1)},step(C=1/0){if(L)return!0;let V=n();do H(U++);while(U<r&&n()-V<C);return U>=r&&(W(),L=!0),$+=n()-V,R.buildMs=$,L}}}function hc(t,e={}){let n=pc(t,e);return n.step(1/0),n.lut}function xc(t,e={}){let n=typeof t=="string"?Ho.get(t):Zi.get(t);if(n)return Promise.resolve(n);let r=lo.get(t);if(r)return r.promise;let a=typeof t=="string"?f0.get(t):t;if(!a)return Promise.resolve(null);let o=pc(a),s=e.sliceMs??4,i=(async()=>{for(;!o.done;){if(await ld(),lo.get(t)!==l)return typeof t=="string"?u0(t):o.lut;o.step(s)}return yc(t,o.lut),o.lut})(),l={builder:o,promise:i};return lo.set(t,l),i}function yc(t,e){lo.delete(t),typeof t=="string"?Ho.set(t,e):Zi.set(t,e)}function u0(t){let e=lo.get(t);if(e)return e.builder.step(1/0),yc(t,e.builder.lut),e.builder.lut;if(typeof t=="string"){let r=Ho.get(t);if(!r){let a=f0.get(t);if(!a)return null;r=hc(a),Ho.set(t,r)}return r}let n=Zi.get(t);return n||(n=hc(t),Zi.set(t,n)),n}function Yo(t){return mc(oa(t>>16&255),oa(t>>8&255),oa(t&255)),[ia[0],ia[1],ia[2]]}function Qi(t,e,n){let r=(t+.3963377774*e+.2158037573*n)**3,a=(t-.1055613458*e-.0638541728*n)**3,o=(t-.0894841775*e-1.291485548*n)**3,s=i=>{let l=i<=.0031308?i*12.92:1.055*Math.pow(Math.max(0,i),.4166666666666667)-.055;return Math.max(0,Math.min(255,Math.round(l*255)))};return s(4.0767416621*r-3.3077115913*a+.2309699292*o)<<16|s(-1.2684380046*r+2.6097574011*a-.3413193965*o)<<8|s(-.0041960863*r-.7034186147*a+1.707614701*o)}function En(t,e,n={}){if(!t||!t.length)throw new Error("rampFrom: at least one anchor");let r=Math.max(1,e|0),a=t.map(Yo);if(a.length===1){let[i,l,c]=a[0],f=n.spread??.3,u=Math.max(.04,i-f),d=Math.min(.98,i+f),m=[];for(let x=0;x<r;x++){let F=r===1?.5:x/(r-1),b=u+(d-u)*F,w=1-Math.min(1,Math.abs(b-i)/Math.max(.001,f))*.6;m.push(Qi(b,l*w,c*w))}return m}let o=[],s=a.length-1;for(let i=0;i<r;i++){let l=r===1?0:i/(r-1)*s,c=Math.min(s-1,Math.floor(l)),f=l-c,u=a[c],d=a[c+1];o.push(Qi(u[0]+(d[0]-u[0])*f,u[1]+(d[1]-u[1])*f,u[2]+(d[2]-u[2])*f))}return o}function cd(t=16,e=.15,n=.96){let r=[];for(let a=0;a<t;a++)r.push(Qi(e+(n-e)*(t===1?0:a/(t-1)),0,0));return r}function Mc(t){let e=fd(t);if(e.count>256)throw new Error(e.message);return e.colors}function fd(t,e={}){let n=[],r=new Set,a=[],o=b=>(b=b&16777215,r.has(b)?0:(r.add(b),n.push(b),1)),s=t&&t.names||[];(t&&t.ramps||[]).forEach((b,w)=>{let E=Array.isArray(b)?b:En(b.anchors,b.steps,{spread:b.spread}),p=0;for(let h of E)p+=o(h);a.push({name:s[w]??`ramp ${w}`,size:E.length,adds:p})});let i=0;for(let b of t&&t.colors||[])i+=o(b);if(i&&a.push({name:"colors",size:(t&&t.colors||[]).length,adds:i}),t&&t.grey){i=0;for(let b of cd(t.grey))i+=o(b);a.push({name:"grey",size:t.grey,adds:i})}let l=e.twin??.012,c=n.map(Yo),f=0;for(let b=0;b<c.length;b++)for(let w=0;w<b;w++)if(Math.hypot(c[b][0]-c[w][0],c[b][1]-c[w][1],c[b][2]-c[w][2])<l){f++;break}let u=n.length,d=e.near??224,m=u<=256,x=[...a].sort((b,w)=>w.adds-b.adds).slice(0,5).map(b=>`${b.name} +${b.adds}`).join(", "),F=`palette: ${u} colours of 256 (${256-u} left)`;return u>d&&(F=(m?`palette: ${u} colours (near the cap: at most 256, ${256-u} left).`:`buildPalette: ${u} colours (at most 256: ${u-256} over).`)+` Biggest additions: ${x}. ${f} colours are near-twins of another (Oklab < ${l}). What to cut: fewer steps in mix / lit ramps (4\u20135 instead of 6\u20139); slice each ramp to the steps a plane really paints (body \xB1 2) before mixRamps / litRamp; mix ramps only for materials a light covers in BIG areas (props snap fine to their own ramps); one ramp per far plane, not per object; drop \`grey\` when the materials already hold neutrals.`),{count:u,left:256-u,colors:n,ramps:a,twins:f,ok:m,message:F}}function h0(t,e={}){let n=e.exposure??1,r=e.tint??[1,1,1],a=e.shoulder??.6,o=e.contrast??1,s=e.saturation??1,i=[0,0,0];for(let f=0;f<3;f++){let u=Math.max(0,t[f]*n*r[f]);a<.999&&u>a&&(u=a+(1-a)*(1-Math.exp(-(u-a)/(1-a)))),u=Math.min(1,u),i[f]=u<=.0031308?u*12.92:1.055*Math.pow(u,1/2.4)-.055,i[f]=(i[f]-.5)*o+.5}let l=.2126*i[0]+.7152*i[1]+.0722*i[2],c=0;for(let f=0;f<3;f++)c=c<<8|Math.max(0,Math.min(255,Math.round((l+(i[f]-l)*s)*255)));return c}function ud(t,e,n={}){let r=n.fill??[.1,.1,.1],a=Math.max(2,n.steps??6),o=Math.max(2,n.levels??12),s=n.litClamp??.7,i=t.length,l=Math.round((n.from??.15)*(i-1)),c=Math.round((n.to??.85)*(i-1)),f=[];for(let x=Math.min(l,c);x<=Math.max(l,c);x++){let F=sd(t[x]);for(let b=0;b<o;b++){let w=b/(o-1),E=[0,0,0];for(let M=0;M<3;M++)E[M]=F[M]*(r[M]+e[M]*w);let p=Math.max(E[0],E[1],E[2]);if(p>s)for(let M=0;M<3;M++)E[M]*=s/p;if(n.fog&&n.fogAmount)for(let M=0;M<3;M++)E[M]+=(n.fog[M]-E[M])*n.fogAmount;let h=h0(E,n.grade);f.push([Yo(h)[0],h])}}f.sort((x,F)=>x[0]-F[0]);let u=f[0][0],d=f[f.length-1][0],m=[];for(let x=0;x<a;x++){let F=u+(d-u)*x/a,b=u+(d-u)*(x+1)/a,w=0,E=0,p=0,h=0;for(let[M,y]of f){if(M<F||(x<a-1?M>=b:M>d))continue;let R=Yo(y);w+=R[0],E+=R[1],p+=R[2],h++}if(h){let M=Qi(w/h,E/h,p/h);m[m.length-1]!==M&&m.push(M)}}return m}function wc(t,e,n={}){let r=[];for(let a of t)for(let o of e)r.push(ud(a,o,n));return r}var oa,f0,Ho,Zi,ia,lo,ld,co=Ye(()=>{oa=t=>{let e=t/255;return e<=.04045?e/12.92:Math.pow((e+.055)/1.055,2.4)},f0=new Map,Ho=new Map,Zi=new WeakMap;ia=new Float64Array(3);lo=new Map,ld=()=>new Promise(t=>{if(typeof MessageChannel<"u"){let e=new MessageChannel;e.port1.onmessage=()=>{e.port1.close(),t(void 0)},e.port2.postMessage(0)}else setTimeout(t,0)})});function gc(t){let e={on:!1,floor:0,ceil:2,win:120,downWins:2,n:0,slow:0,fast:0,slowWins:0,backoff:1,hold:0,probing:!1,skip:!0,verify:!1,changes:0,last:"",from:0,everFast:!1},n=new Float64Array(12),r=0,a=1,o=2,s=3,i=4,l=5,c=6,f=7,u=8,d=9,m=10,x=11;n[o]=1/0,n[l]=18.5,n[s]=18.5,n[c]=2e4,n[u]=2e3;function F(){e.n=0,e.slow=0,e.fast=0,n[a]=0,n[f]=0}function b(h,M){h>e.hold&&(e.hold=h);let y=M+750*h/45;y>n[d]&&(n[d]=y)}function w(h,M,y){t.apply(zr[h],M),e.hold=0,n[d]=0,b(45,y),F(),e.slowWins=0,e.everFast=!1,e.changes++,e.last=M}function E(h,M,y=!1){let R=zr.indexOf(t.tier());R<=e.floor||(e.probing&&(e.probing=!1,e.backoff=Math.min(16,e.backoff*2)),w(y?e.floor:R-1,"slow",h),e.verify=!0,e.from=R,n[x]=M)}function p(h,M){if(!e.verify||(e.verify=!1,M<=.85*n[x]))return!0;let y=zr.indexOf(t.tier());return M>250&&(M=250),M<n[o]&&(n[o]=M),n[s]=Math.max(n[l],n[o]*1.3),y<e.ceil&&w(Math.min(e.ceil,Math.max(y+1,e.from)),"same",h),!1}return{get on(){return e.on},set(h,M=0){if(!h){e.on=!1,e.probing=!1;return}let y=typeof h=="object"?h:{},R=zr.indexOf(y.floor??"low"),U=zr.indexOf(y.ceil??"high");e.floor=R<0?0:R,e.ceil=Math.max(e.floor,U<0?2:U),n[l]=typeof y.slowMs=="number"&&y.slowMs>0?y.slowMs:18.5,n[c]=typeof y.upAfterMs=="number"&&y.upAfterMs>=0?y.upAfterMs:2e4,n[u]=typeof y.windowMs=="number"&&y.windowMs>0?y.windowMs:2e3,e.win=Math.max(3,(typeof y.windowFrames=="number"?y.windowFrames:120)|0),e.downWins=Math.max(1,(typeof y.downWindows=="number"?y.downWindows:2)|0),e.on||(F(),e.slowWins=0,e.backoff=1,e.probing=!1,e.skip=!0,e.verify=!1,e.everFast=!1,n[i]=0,n[o]=1/0,n[s]=n[l],n[m]=0,e.hold=0,n[d]=0,b(30,M)),e.on=!0},get floorIndex(){return e.floor},get ceilIndex(){return e.ceil},frame(h){if(!e.on)return;let M=h-n[r];if(n[r]=h,e.skip){e.skip=!1;return}if(!(M>0)||M>2e4)return;if(e.hold>0){if(h<n[d]){e.hold--;return}e.hold=0}if(e.n++,n[f]+=M,n[a]+=M>250?250:M,M>n[s]&&e.slow++,M<(n[o]<1/0?Math.max(66,n[o]*1.3):66)&&(e.fast++,e.everFast=!0),e.fast===0&&(e.n>=3&&n[f]>=1e3||e.n>=2&&n[f]>=3e3||!e.everFast&&M>=2e3)){let $=n[f]/e.n;n[m]=$,n[i]=0,F(),e.slowWins=0,p(h,$)&&E(h,$,!0);return}if(e.n<3||e.n<e.win&&n[f]<n[u])return;let y=n[a]/e.n,R=e.slow>e.n*.1,U=n[f],L=U/e.n;if(n[m]=L,zr.indexOf(t.tier())<=e.floor&&y<n[o]&&(n[o]=y),n[s]=n[o]<1/0?Math.max(n[l],n[o]*1.3):n[l],F(),!!p(h,L)){if(!R){e.slowWins=0,n[i]+=U,e.probing&&n[i]>8e3&&(e.probing=!1,e.backoff=1);return}n[i]=0,!(++e.slowWins<e.downWins)&&(e.slowWins=0,E(h,L))}},newScene(h){if(F(),e.slowWins=0,e.verify=!1,e.hold=0,n[d]=0,b(45,h),!e.on)return;let M=zr.indexOf(t.tier());M<e.ceil&&n[i]>=n[c]*e.backoff&&(n[i]=0,e.probing=!0,w(M+1,"probe",h))},hold(h,M){e.on&&b(h,M)},hidden(){e.skip=!0},info(h){return{tier:h,floor:zr[e.floor],ceil:zr[e.ceil],slowWindows:e.slowWins,probing:e.probing,changes:e.changes,last:e.last,thresholdMs:n[s],goodMs:n[i],avgMs:n[m],windowFrames:e.n,held:e.hold}}}}var zr,d0=Ye(()=>{zr=["low","med","high"]});var bc,_c,vc,Ac=Ye(()=>{Er();bc=`${Rn}
${Sr}
uniform vec2 u_view;        // view size (px)
uniform vec3 u_top;
uniform vec3 u_bottom;
uniform vec3 u_glowColor;
uniform vec3 u_glow;        // centre x, y (home view px; x = far-layer px with u_glowFar), radius (px)
uniform ivec2 u_scroll;     // layer px = buffer px + u_scroll (the sky's scroll class)
uniform vec2 u_par;         // parallax of that class
uniform vec2 u_camRange;    // camera travel of the scene
uniform vec2 u_glowPar;     // parallax the glow centre scrolls with per axis (env.well; 0 = fixed in the view)
${qi}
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
`,_c=`#version 300 es
precision highp float;
uniform vec4 u_rect;        // x0, y0, x1, y1 in buffer px
uniform vec2 u_bufSize;
void main() {
  vec2 c = vec2(float(gl_VertexID & 1), float((gl_VertexID >> 1) & 1));
  vec2 pos = mix(u_rect.xy, u_rect.zw, c);
  gl_Position = vec4(pos / u_bufSize * 2.0 - 1.0, 0.0, 1.0);
}
`,vc=`${Rn}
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
`});function zc(t,e,n){let r=n.width,a=n.height,o=n.depth||un,s=o.bgStart,i=Math.round(o.playMin*255),l={internalFormat:t.RG8,format:t.RG,type:t.UNSIGNED_BYTE},c=pe(t,{width:r,height:a,depth:!0,attachments:[{},{},l]}),f=Qe(t,{width:1,height:1,...l,data:new Uint8Array(2)}),u=Ee(t,je,bc,"sky"),d=Ee(t,_c,vc,"layer");t.useProgram(d.program),t.uniform1i(d.loc.u_albedo,0),t.uniform1i(d.loc.u_aux,1),t.uniform1i(d.loc.u_mat,2),t.uniform1i(d.loc.u_hasMat,0),t.uniform2f(d.loc.u_bufSize,r,a);let m=[],x=null,F=null,b=0,w=!1,E=new Set,p={count:1,world:0,sky:-1,far:-1,farPar:new Float32Array(2),camRange:new Float32Array(2),scroll:new Int32Array(Oe*2),par:new Float32Array(Oe*2),z:new Float32Array(Oe).fill(-10),frac:new Float64Array(Oe*2),anchor:new Int32Array(Oe*2),kind:new Uint8Array(Oe),px:new Float64Array(Oe),py:new Float64Array(Oe),lx:new Float64Array(Oe),ly:new Float64Array(Oe)},h=!1,M=new Float32Array(3),y=new Float32Array(6),R={layers:0,chunks:0,bytes:0,fullBytes:0,reused:0,created:0,uploads:0,rectUploads:0};function U(){for(let D of m)for(let P of D.chunks)P.tex&&t.deleteTexture(P.tex),P.aux&&t.deleteTexture(P.aux),P.mat&&t.deleteTexture(P.mat);m=[]}function L(D){let P=[{kind:0,z:o.Z.SURFACE,px:1,py:1,lx:0,ly:0}],Z=!1,k=null;for(let z of D){let O=z.parallax?z.parallax[0]:1,B=z.parallax?z.parallax[1]:1;O===1&&B===1||(z.z>=o.skyZ&&(Z=!0),z.z>s&&(!k||z.z>k.z)&&(k=z),P.push({kind:1,z:z.z,px:O,py:B,lx:z.x||0,ly:z.y||0}))}if(!Z&&!k&&P.push({kind:2,z:1,px:0,py:0,lx:0,ly:0}),P.sort((z,O)=>z.z-O.z),P.length>Oe)for(h||(h=!0,console.warn(`[gbuffer] more than ${Oe-2} parallax layers: the farthest share the world scroll class`));P.length>Oe;){let z=P.length-1;for(;z>=0&&P[z].kind!==1;)z--;P.splice(z,1)}p.count=P.length,p.sky=-1,p.far=-1,p.z.fill(-10);for(let z=0;z<P.length;z++){let O=P[z];p.kind[z]=O.kind,p.px[z]=O.px,p.py[z]=O.py,p.lx[z]=O.lx,p.ly[z]=O.ly,p.par[z*2]=O.px,p.par[z*2+1]=O.py,O.kind===0?p.world=z:O.kind===2&&(p.sky=z),O.kind===1&&(p.z[z]=O.z,k&&O.z===k.z&&(p.far=z))}p.far>=0&&!Z&&(p.sky=p.far),p.farPar[0]=p.far>=0?p.px[p.far]:1,p.farPar[1]=p.far>=0?p.py[p.far]:1,p.camRange[0]=k&&p.farPar[0]>0?Math.max(0,Math.round((k.width-(r-2*In))/p.farPar[0])):0,p.camRange[1]=k&&p.farPar[1]>0?Math.max(0,Math.round((k.height-(a-2*In))/p.farPar[1])):0}function $(D,P,Z,k,z,O){for(let B=k;B<O;B++){let at=B*P;for(let xt=Z;xt<z;xt++)if((D[at+xt]&255)!==0)return 1}return 0}function H(D,P,Z,k,z,O){for(let B=k;B<O;B++){let at=B*P;for(let xt=Z;xt<z;xt++){let At=D[at+xt];if((At&65280)!==0){let Ft=At&255;if(Ft>=i&&Ft<=md)return!0}}}return!1}function W(D,P){return(D.byteOffset&3)===0?new Uint32Array(D.buffer,D.byteOffset,P):null}function C(D,P,Z,k){let z=[],O=new Map;for(let B=0;B<Z;B++){let at=new Map,xt=0;for(;xt<P;){if(!(D[B*P+xt]&1)){xt++;continue}let At=xt;for(;At<P&&D[B*P+At]&1&&At-xt<k;)At++;let Ft=xt*4096+At,Rt=O.get(Ft);if(Rt&&Rt[3]<k)Rt[3]++,at.set(Ft,Rt);else{let bt=[xt,B,At-xt,1];z.push(bt),at.set(Ft,bt)}xt=At}O=at}return z}function V(D,P,Z){let k=D.src;if(!k)return;t.pixelStorei(t.UNPACK_ROW_LENGTH,D.w),t.pixelStorei(t.UNPACK_SKIP_PIXELS,P.cx),t.pixelStorei(t.UNPACK_SKIP_ROWS,P.cy);let z=Z?Z.get(P.cw*8192+P.ch):null;if(z&&z.length){let B=z.pop();P.tex=B[0],P.aux=B[1],t.bindTexture(t.TEXTURE_2D,P.tex),t.texSubImage2D(t.TEXTURE_2D,0,0,0,P.cw,P.ch,t.RGBA,t.UNSIGNED_BYTE,k.albedo),t.bindTexture(t.TEXTURE_2D,P.aux),t.texSubImage2D(t.TEXTURE_2D,0,0,0,P.cw,P.ch,t.RGBA,t.UNSIGNED_BYTE,k.aux),R.reused++}else P.tex=Qe(t,{width:P.cw,height:P.ch,data:k.albedo}),P.aux=Qe(t,{width:P.cw,height:P.ch,data:k.aux}),R.created++;let O=k.mat;O&&O.length>=D.w*D.h*2&&(t.pixelStorei(t.UNPACK_ALIGNMENT,1),P.mat?(t.bindTexture(t.TEXTURE_2D,P.mat),t.texSubImage2D(t.TEXTURE_2D,0,0,0,P.cw,P.ch,t.RG,t.UNSIGNED_BYTE,O)):P.mat=Qe(t,{width:P.cw,height:P.ch,...l,data:O}),t.pixelStorei(t.UNPACK_ALIGNMENT,4),w=!0),t.pixelStorei(t.UNPACK_ROW_LENGTH,0),t.pixelStorei(t.UNPACK_SKIP_PIXELS,0),t.pixelStorei(t.UNPACK_SKIP_ROWS,0),R.uploads++}function et(D){if(!(!x||x.has(D.name)||!D.src)){for(let P of D.chunks)if(!P.tex)return;D.src=null}}function K(D,P){let Z=new Map;for(let O of m)for(let B of O.chunks){if(B.mat&&(t.deleteTexture(B.mat),B.mat=null),!B.tex||!B.aux)continue;let at=B.cw*8192+B.ch,xt=Z.get(at);xt||Z.set(at,xt=[]),xt.push([B.tex,B.aux])}m=[],w=!1,x=P&&P.keep?new Set(P.keep):null;let k=Math.min(e.maxTextureSize,4096),z=Math.max(1,Math.floor(k/Ve));R.reused=0,R.created=0,R.uploads=0,R.bytes=0,R.fullBytes=0,R.chunks=0;for(let O of D||[]){let B=O&&O.width|0,at=O&&O.height|0;if(!(B>0&&at>0)||!O.albedo||!O.aux||O.albedo.length<B*at*4||O.aux.length<B*at*4){P&&P.restore&&O&&O.albedo==null&&O.aux==null||console.warn(`[gbuffer] skipping malformed layer "${O&&O.name}"`);continue}let xt=Math.ceil(B/Ve),At=Math.ceil(at/Ve),Ft=new Uint8Array(xt*At),Rt=W(O.aux,B*at),bt=0;for(let rt=0;rt<At;rt++)for(let Tt=0;Tt<xt;Tt++){let _t=Rt?$(Rt,B,Tt*Ve,rt*Ve,Math.min(B,Tt*Ve+Ve),Math.min(at,rt*Ve+Ve)):1;Ft[rt*xt+Tt]=_t,_t&1&&bt++}let it=[];if(bt>=dd*xt*At){for(let rt=0;rt<at;rt+=k)for(let Tt=0;Tt<B;Tt+=k)it.push({tex:null,aux:null,cx:Tt,cy:rt,cw:Math.min(k,B-Tt),ch:Math.min(k,at-rt)});for(let rt=0;rt<Ft.length;rt++)Ft[rt]|=4}else for(let[rt,Tt,_t,Mt]of C(Ft,xt,At,z)){let Nt=rt*Ve,jt=Tt*Ve;it.push({tex:null,aux:null,cx:Nt,cy:jt,cw:Math.min(B,Nt+_t*Ve)-Nt,ch:Math.min(at,jt+Mt*Ve)-jt});for(let oe=Tt;oe<Tt+Mt;oe++)for(let q=rt;q<rt+_t;q++)Ft[oe*xt+q]|=4}let St={name:O.name,z:O.z,px:O.parallax?O.parallax[0]:1,py:O.parallax?O.parallax[1]:1,x:O.x||0,y:O.y||0,w:B,h:at,chunks:it,src:O,cols:xt,rows:At,cells:Ft};for(let rt of it)R.bytes+=rt.cw*rt.ch*8,V(St,rt,Z);R.fullBytes+=B*at*8,R.chunks+=it.length,m.push(St)}for(let O of Z.values())for(let B of O)t.deleteTexture(B[0]),t.deleteTexture(B[1]);for(let O of m)et(O);R.layers=m.length,m.sort((O,B)=>B.z-O.z),L(D||[]),t.bindTexture(t.TEXTURE_2D,null)}function nt(D,P,Z,k,z){let O=null;for(let bt=0;bt<m.length;bt++)if(m[bt].name===D){O=m[bt];break}if(!O)return!1;let B=O.src;if(!B)return E.has(D)||(E.add(D),console.warn(`[gbuffer] updateLayerRect("${D}"): the layer's CPU arrays were released (setLayers keep list)`)),!1;let at=Math.max(0,Math.floor(P)),xt=Math.max(0,Math.floor(Z)),At=Math.min(O.w,Math.ceil(P+k)),Ft=Math.min(O.h,Math.ceil(Z+z));if(At<=at||Ft<=xt)return!0;let Rt=W(B.aux,O.w*O.h);for(let bt=Math.floor(xt/Ve);bt<=Math.floor((Ft-1)/Ve);bt++)for(let it=Math.floor(at/Ve);it<=Math.floor((At-1)/Ve);it++){let St=bt*O.cols+it,rt=O.cells[St]&4,Tt=it*Ve,_t=bt*Ve,Mt=Math.min(O.w,Tt+Ve)-Tt,Nt=Math.min(O.h,_t+Ve)-_t,jt=Rt?$(Rt,O.w,Tt,_t,Tt+Mt,_t+Nt):1;if(O.cells[St]=jt|rt,!rt&&jt&1){let oe={tex:null,aux:null,cx:Tt,cy:_t,cw:Mt,ch:Nt};V(O,oe,null),O.chunks.push(oe),O.cells[St]|=4,R.chunks++,R.bytes+=Mt*Nt*8}}t.pixelStorei(t.UNPACK_ROW_LENGTH,O.w);for(let bt=0;bt<O.chunks.length;bt++){let it=O.chunks[bt];if(!it.tex||!it.aux)continue;let St=Math.max(at,it.cx),rt=Math.max(xt,it.cy),Tt=Math.min(At,it.cx+it.cw),_t=Math.min(Ft,it.cy+it.ch);if(Tt<=St||_t<=rt)continue;t.pixelStorei(t.UNPACK_SKIP_PIXELS,St),t.pixelStorei(t.UNPACK_SKIP_ROWS,rt),t.bindTexture(t.TEXTURE_2D,it.tex),t.texSubImage2D(t.TEXTURE_2D,0,St-it.cx,rt-it.cy,Tt-St,_t-rt,t.RGBA,t.UNSIGNED_BYTE,B.albedo),t.bindTexture(t.TEXTURE_2D,it.aux),t.texSubImage2D(t.TEXTURE_2D,0,St-it.cx,rt-it.cy,Tt-St,_t-rt,t.RGBA,t.UNSIGNED_BYTE,B.aux);let Mt=B.mat;Mt&&Mt.length>=O.w*O.h*2&&(t.pixelStorei(t.UNPACK_ALIGNMENT,1),it.mat?(t.bindTexture(t.TEXTURE_2D,it.mat),t.texSubImage2D(t.TEXTURE_2D,0,St-it.cx,rt-it.cy,Tt-St,_t-rt,t.RG,t.UNSIGNED_BYTE,Mt)):(t.pixelStorei(t.UNPACK_SKIP_PIXELS,it.cx),t.pixelStorei(t.UNPACK_SKIP_ROWS,it.cy),it.mat=Qe(t,{width:it.cw,height:it.ch,...l,data:Mt}),w=!0),t.pixelStorei(t.UNPACK_ALIGNMENT,4))}return t.pixelStorei(t.UNPACK_ROW_LENGTH,0),t.pixelStorei(t.UNPACK_SKIP_PIXELS,0),t.pixelStorei(t.UNPACK_SKIP_ROWS,0),t.bindTexture(t.TEXTURE_2D,null),R.rectUploads++,!0}function X(D,P=0){for(let Z=0;Z<m.length;Z++){let k=m[Z],z=k.x-Math.floor(D[0]*k.px)+In,O=k.y-Math.floor(D[1]*k.py)+In,B=Math.max(0,Math.floor((-P-z)/Ve)),at=Math.min(k.cols-1,Math.floor((r+P-1-z)/Ve)),xt=Math.max(0,Math.floor((-P-O)/Ve)),At=Math.min(k.rows-1,Math.floor((a+P-1-O)/Ve));for(let Ft=xt;Ft<=At;Ft++)for(let Rt=B;Rt<=at;Rt++){let bt=Ft*k.cols+Rt,it=k.cells[bt];if(it&1){if(!(it&8)){let St=k.src,rt=St?W(St.aux,k.w*k.h):null,Tt=rt?H(rt,k.w,Rt*Ve,Ft*Ve,Math.min(k.w,Rt*Ve+Ve),Math.min(k.h,Ft*Ve+Ve)):!0;it=k.cells[bt]=it|8|(Tt?2:0)}if(it&2)return!0}}}return!1}function _(D){let P=2166136261;for(let Z=0;Z<m.length;Z++){let k=m[Z];P=Math.imul(P^Math.floor(D[0]*k.px),16777619),P=Math.imul(P^Math.floor(D[1]*k.py),16777619)}return P&1073741823}function v(D){let P=D[0],Z=D[1];for(let k=0;k<p.count;k++){if(p.kind[k]===2){p.frac[k*2]=0,p.frac[k*2+1]=0,p.anchor[k*2]=0,p.anchor[k*2+1]=0,p.scroll[k*2]=-In,p.scroll[k*2+1]=-In;continue}let O=P*p.px[k],B=Z*p.py[k],at=Math.floor(O),xt=Math.floor(B);p.frac[k*2]=Math.round((O-at)*4096)/4096,p.frac[k*2+1]=Math.round((B-xt)*4096)/4096,p.scroll[k*2]=at-p.lx[k]-In,p.scroll[k*2+1]=xt-p.ly[k]-In,p.anchor[k*2]=Ec(p.scroll[k*2]),p.anchor[k*2+1]=Ec(p.scroll[k*2+1])}}function A(D,P,Z,k,z){if(!m.length)return 0;let O=0;t.useProgram(d.program),t.uniform2f(d.loc.u_bufSize,Z,k);for(let B=0;B<m.length;B++){let at=m[B],xt=at.x-Math.floor(D*at.px)+In+z,At=at.y-Math.floor(P*at.py)+In+z;for(let Ft=0;Ft<at.chunks.length;Ft++){let Rt=at.chunks[Ft];if(!Rt.tex)continue;let bt=xt+Rt.cx,it=At+Rt.cy;bt>=Z||it>=k||bt+Rt.cw<=0||it+Rt.ch<=0||(t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,Rt.tex),t.activeTexture(t.TEXTURE1),t.bindTexture(t.TEXTURE_2D,Rt.aux),t.activeTexture(t.TEXTURE2),t.bindTexture(t.TEXTURE_2D,Rt.mat||f),t.uniform1i(d.loc.u_hasMat,Rt.mat?1:0),t.uniform4f(d.loc.u_rect,bt,it,bt+Rt.cw,it+Rt.ch),t.uniform2i(d.loc.u_off,bt,it),t.drawArrays(t.TRIANGLE_STRIP,0,4),O++)}}return O}function I(D,P){let Z=D.camF[0],k=D.camF[1],z=0;v(D.camF),c.bind(),t.disable(t.BLEND),t.enable(t.DEPTH_TEST),t.depthFunc(t.LEQUAL),t.depthMask(!0),t.clearBufferfv(t.COLOR,0,kc),t.clearBufferfv(t.COLOR,1,Tc),t.clearBufferfv(t.COLOR,2,hd),t.clearBufferfv(t.DEPTH,0,Sc),t.useProgram(u.program),t.uniform2f(u.loc.u_view,r-2*In,a-2*In),t.uniform3fv(u.loc.u_top,D.skyTop),t.uniform3fv(u.loc.u_bottom,D.skyBottom),t.uniform3fv(u.loc.u_glowColor,D.skyGlowColor),M[0]=D.skyGlow[0]*(r-2*In),M[1]=D.skyGlow[1]*(a-2*In),M[2]=D.skyGlow[2]*(a-2*In),t.uniform3fv(u.loc.u_glow,M);let O=p.sky>=0?p.sky:p.world;t.uniform2i(u.loc.u_scroll,p.scroll[O*2],p.scroll[O*2+1]);let B=p.kind[O]===2;return y[0]=B?1:p.px[O],y[1]=B?1:p.py[O],y[2]=B?0:p.camRange[0],y[3]=B?0:p.camRange[1],y[4]=D.skyGlowPar||0,y[5]=D.skyGlowParY||0,t.uniform2fv(u.loc.u_par,y,0,2),t.uniform2fv(u.loc.u_camRange,y,2,2),t.uniform2fv(u.loc.u_glowPar,y,4,2),t.bindVertexArray(null),t.drawArrays(t.TRIANGLES,0,3),z++,z+=A(Z,k,r,a,0),P&&P.flush(Math.floor(Z)-In,Math.floor(k)-In,r,a)>0&&z++,t.disable(t.DEPTH_TEST),t.depthMask(!1),z}function Q(D,P,Z){(!F||b!==Z)&&(F&&F.dispose(),F=pe(t,{width:r+2*Z,height:a+2*Z,depth:!0,attachments:[{},{}]}),b=Z);let k=D.camF[0],z=D.camF[1],O=r+2*Z,B=a+2*Z;F.bind(),t.disable(t.BLEND),t.enable(t.DEPTH_TEST),t.depthFunc(t.LEQUAL),t.depthMask(!0),t.clearBufferfv(t.COLOR,0,kc),t.clearBufferfv(t.COLOR,1,Tc),t.clearBufferfv(t.DEPTH,0,Sc),t.bindVertexArray(null);let at=A(k,z,O,B,Z);return P&&P.redraw(Math.floor(k)-In-Z,Math.floor(z)-In-Z,O,B)>0&&at++,t.disable(t.DEPTH_TEST),t.depthMask(!1),at}return{target:c,get albedo(){return c.tex[0]},get aux(){return c.tex[1]},get mat(){return c.tex[2]},get hasMat(){return w},get wideTarget(){return F},classes:p,setLayers:K,get pending(){return 0},updateLayerRect:nt,emissiveInView:X,scrollHash:_,render:I,renderWide:Q,freeWide(){F&&(F.dispose(),F=null,b=0)},stats:R,layerNames:()=>m.map(D=>D.name),scrollClasses(){let D=[];for(let P of m){let Z=P.px===1&&P.py===1,k=p.world;if(!Z){for(let z=0;z<p.count;z++)if(p.kind[z]===1&&p.z[z]===P.z&&p.px[z]===P.px&&p.py[z]===P.py){k=z;break}}D.push({name:P.name,z:P.z,px:P.px,py:P.py,x:P.x,y:P.y,w:P.w,h:P.h,cls:k,kind:Z?"world":"layer"})}return p.sky>=0&&D.push({name:"sky",z:1,px:p.kind[p.sky]===2?0:p.px[p.sky],py:p.kind[p.sky]===2?0:p.py[p.sky],x:0,y:0,w:0,h:0,cls:p.sky,kind:"sky"}),D},describe:()=>m.map(D=>({name:D.name,w:D.w,h:D.h,kept:!!D.src,chunks:D.chunks.map(P=>[P.cx,P.cy,P.cw,P.ch,P.tex?1:0])})),dispose(){U(),F&&F.dispose(),c.dispose(),t.deleteTexture(f),t.deleteProgram(u.program),t.deleteProgram(d.program)}}}var Oe,Ve,In,kc,Tc,Sc,hd,Ec,dd,md,Pa=Ye(()=>{Wn();Ac();an();Oe=8,Ve=128,In=1,kc=new Float32Array([0,0,0,0]),Tc=new Float32Array([0,0,128/255,128/255]),Sc=new Float32Array([1]),hd=new Float32Array([0,0,0,0]),Ec=t=>(t%4+4)%4,dd=.8,md=254});var Fc,Lc,Rc,Ic=Ye(()=>{Er();Fc=`${Rn}
${Sr}
${Bi}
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
`,Lc=`#version 300 es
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
`,Rc=`${Rn}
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
`});function ts(t,e,n){let r=n.width,a=n.height,o=pe(t,{width:r,height:a,attachments:[{...Tr(t,e),filter:t.NEAREST}]}),s=Ee(t,je,Fc,"extract");t.useProgram(s.program),t.uniform1i(s.loc.u_albedo,0),t.uniform1i(s.loc.u_aux,1);let i=Ee(t,Lc,Rc,"extract.light");t.useProgram(i.program),t.uniform2f(i.loc.u_bufSize,r,a);let l=new Float32Array(Ji*Vo),c=[t.COLOR_ATTACHMENT0],f=0,u=t.createVertexArray(),d=t.createBuffer();return t.bindVertexArray(u),t.bindBuffer(t.ARRAY_BUFFER,d),t.bufferData(t.ARRAY_BUFFER,l.byteLength,t.STREAM_DRAW),t.enableVertexAttribArray(0),t.vertexAttribPointer(0,4,t.FLOAT,!1,Vo*4,0),t.vertexAttribDivisor(0,1),t.enableVertexAttribArray(1),t.vertexAttribPointer(1,3,t.FLOAT,!1,Vo*4,16),t.vertexAttribDivisor(1,1),t.bindVertexArray(null),t.bindBuffer(t.ARRAY_BUFFER,null),{target:o,get texture(){return o.tex[0]},render(m,x,F,b,w,E=0){if(f=0,o.bind(),t.disable(t.BLEND),t.useProgram(s.program),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,m),t.activeTexture(t.TEXTURE1),t.bindTexture(t.TEXTURE_2D,x),t.uniform2fv(s.loc.u_gain,F.gain),t.bindVertexArray(null),t.drawArrays(t.TRIANGLES,0,3),w<=0)return 1;let p=0;for(let h=0;h<w&&p<Ji;h++){let M=b[h];if(!(M.intensity>0)||!(M.radius>0))continue;let y=M.gi;if(y!==void 0&&!(y>0))continue;let R=!!M.soft,U=R?Math.min(32,Math.max(4,M.radius*.3)):Math.min(4,Math.max(1.5,M.radius*.04)),L=M.x+E,$=M.y+E,H=M.intensity*F.lightGain*M.radius/U*(y===void 0?1:y),W=Math.min(r-1-U,Math.max(U+1,L)),C=Math.min(a-1-U,Math.max(U+1,$));if(W!==L||C!==$){let et=1-Math.sqrt((W-L)*(W-L)+(C-$)*(C-$))/M.radius;if(et<=0)continue;H*=et*et,L=W,$=C}let V=p*Vo;l[V]=L,l[V+1]=$,l[V+2]=U,l[V+3]=R?1:0,l[V+4]=M.color[0]*H,l[V+5]=M.color[1]*H,l[V+6]=M.color[2]*H,p++}return f=p,p===0?1:(t.enable(t.BLEND),t.blendFunc(t.ONE,t.ONE),t.colorMask(!0,!0,!0,!1),t.useProgram(i.program),t.bindVertexArray(u),t.bindBuffer(t.ARRAY_BUFFER,d),t.bufferSubData(t.ARRAY_BUFFER,0,l,0,p*Vo),t.drawArraysInstanced(t.TRIANGLE_STRIP,0,4,p),t.bindVertexArray(null),t.colorMask(!0,!0,!0,!0),t.disable(t.BLEND),2)},get lightsDrawn(){return f},copyFrom(m,x){t.bindFramebuffer(t.READ_FRAMEBUFFER,m.fbo),t.readBuffer(t.COLOR_ATTACHMENT0),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,o.fbo),t.drawBuffers(c),t.blitFramebuffer(x,x,x+r,x+a,0,0,r,a,t.COLOR_BUFFER_BIT,t.NEAREST),t.bindFramebuffer(t.READ_FRAMEBUFFER,null),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null)},dispose(){o.dispose(),t.deleteProgram(s.program),t.deleteProgram(i.program),t.deleteVertexArray(u),t.deleteBuffer(d)}}}var Ji,Vo,Oc=Ye(()=>{Wn();Ic();Ji=256,Vo=7});var xr,wa,Nc,m0=Ye(()=>{Er();Jr();xr=16,wa=8,Nc=`${Rn}
#define MAX_POINTS ${xr}
#define MAX_AREAS ${wa}
#define PT_TAPS 72
${Sr}
${Bi}
${xa}
${ji}
float parallaxOf(float z) { return PARALLAX_OF(z); }
${ea}
${qi}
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
      mrow.x *= ${nc.toFixed(7)};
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
`});function Pc(t,e,n){let r=n.width,a=n.height,o={...Tr(t,e),filter:t.NEAREST},s=pe(t,{width:r,height:a,attachments:[o]}),i=pe(t,{width:r,height:a,attachments:[o]}),l=Ee(t,je,Nc,"composite"),c=l.loc;t.useProgram(l.program),t.uniform1i(c.u_albedo,0),t.uniform1i(c.u_aux,1),t.uniform1i(c.u_sunTex,2),t.uniform1i(c.u_giTex,3),t.uniform1i(c.u_shaftsTex,4),t.uniform1i(c.u_giDir,5),t.uniform1i(c.u_scene,6),t.uniform1i(c.u_darkMap,7),t.uniform1i(c.u_mat,8),t.uniform1i(c.u_matTab,9);let f=new Uint8Array(256),u=new Float32Array(4),d=new Float32Array(4),m=Qe(t,{width:32,height:2,data:a0(f)}),x=r0(),F=()=>{let ot=r0();ot!==x&&(x=ot,t.bindTexture(t.TEXTURE_2D,m),t.texSubImage2D(t.TEXTURE_2D,0,0,0,32,2,t.RGBA,t.UNSIGNED_BYTE,a0(f)))};t.uniform2f(c.u_invBuf,1/r,1/a);let b=new Float32Array(4),w=new Float32Array(4),E=new Float32Array(4),p=new Float32Array(xr*4),h=new Float32Array(xr*4),M=new Float32Array(xr*4),y=new Float32Array(xr),R=new Float32Array(Fr),U=new Float32Array(Fr),L=new Float32Array(Fr*4),$=new Float32Array(Fr*4),H=new Float32Array(Fr*4),W=new Float32Array(Ko),C=new Float32Array(Ko),V=new Float32Array(Ko),et=new Int32Array(Ko).fill(-1e9),K=0,nt=NaN,X=null,_=!0;function v(ot,G,Vt,Jt){let Zt=-1,Kt=0,Wt=-1,ae=576;for(let ie=0;ie<Ko;ie++){if(K-et[ie]>30){Zt<0&&(Zt=ie);continue}let _e=W[ie]-ot,me=C[ie]-G,We=_e*_e+me*me;if(We<4)return et[ie]!==K&&(V[ie]=Math.min(1,V[ie]+Vt),et[ie]=K,W[ie]=ot,C[ie]=G),V[ie];et[ie]!==K&&We<ae&&(ae=We,Wt=ie),et[ie]<et[Kt]&&(Kt=ie)}if(Jt)return-1;if(Wt>=0)return V[Wt]=Math.min(1,V[Wt]+Vt),et[Wt]=K,W[Wt]=ot,C[Wt]=G,V[Wt];if(Zt<0&&et[Kt]===K)return 1;let ce=Zt>=0?Zt:Kt;return W[ce]=ot,C[ce]=G,V[ce]=_||Vt>=1?1:Math.min(1,Vt),et[ce]=K,V[ce]}let A={candidates:0,used:0,budget:x0,slots:xr,dropped:0,droppedIdx:new Int16Array(Fr),overCap:0},I=new Int16Array(Fr),Q=new Float32Array(Fr),D=new Set,P=new Float32Array(Fr),Z=0,k=ot=>ot.name||`${bd[ot.kind]||"plain"} at view ${Math.round(ot.x-1)},${Math.round(ot.y-1)}`;function z(ot,G,Vt,Jt){if(D.size>96)return;let Zt=[],Kt=0;for(let Wt=0;Wt<2;Wt++)for(let ae=0;ae<G;ae++){let ce=ot[A.droppedIdx[ae]];if(!ce.name!=(Wt===1))continue;let ie=k(ce);D.has(ie)||(D.add(ie),Kt++,Zt.length<4&&Zt.push(`"${ie}" ${Math.round(P[ae]*100)} %`))}Kt!==0&&console.warn(`[renderer] light budget: ${Vt} analytic lights reach the view and ${Jt} are shown in full (env.lights.budget; important lights first, then nearest the view centre). Faded out: ${Zt.join(", ")}${Kt>Zt.length?`, +${Kt-Zt.length} more`:""}. Mark the light that must stay { important: true }, merge small lights (a string of lamps = a few lights), drop fills, or raise env.lights.budget (max ${xr}). stats.lightBudget lists them.`)}let O=new Float32Array(3),B=new Float32Array(4),at=new Int32Array(Oe*2),xt=new Float32Array(Oe).fill(-10),At=new Float32Array(Oe*2).fill(1),Ft=new Float32Array(2),Rt=new Float32Array([1,1]),bt={internalFormat:t.R8,format:t.RED,type:t.UNSIGNED_BYTE,filter:t.LINEAR},it=Qe(t,{width:1,height:1,data:new Uint8Array([255]),...bt}),St=null,rt=0,Tt=0,_t=-1,Mt=new Float32Array(4),Nt=new Float32Array(4),jt={tex:it,u:Mt,rect:Nt};function oe(ot){let G=ot.darkMap;return!G||!G.on||!G.data||!(G.cols>0&&G.rows>0)||G.data.length<G.cols*G.rows?!1:(G.version===_t&&St||(t.activeTexture(t.TEXTURE7),t.pixelStorei(t.UNPACK_ALIGNMENT,1),!St||G.cols!==rt||G.rows!==Tt?(St&&t.deleteTexture(St),St=Qe(t,{width:G.cols,height:G.rows,data:G.data,...bt}),rt=G.cols,Tt=G.rows):(t.bindTexture(t.TEXTURE_2D,St),t.texSubImage2D(t.TEXTURE_2D,0,0,0,rt,Tt,t.RED,t.UNSIGNED_BYTE,G.data)),t.pixelStorei(t.UNPACK_ALIGNMENT,4),_t=G.version),!0)}let q=new Float32Array(4),ut=new Float32Array(4),Et=new Float32Array(4),pt=new Float32Array(4),ft=new Float32Array(4),wt=new Float32Array(12),gt=wt,Ot=wt.subarray(0,4),Dt=wt.subarray(4,8),Y=wt.subarray(8,12);function Lt(ot){let G=ot.ctx,Vt=G&&G.lights,Jt=ot.pt;if(!Vt||!G.scene||Jt[0]<=0)return 0;let Zt=Jt[1],Kt=Jt[2],Wt=ot.ptBreath[0],ae=ot.ptBreath[1],ce=ot.camI[0],ie=ot.camI[1],_e=ot.pool,me=ot.ptTint,We=Jt[3]>=1?Math.min(xr,Jt[3]):x0,be=ot.time[0],ue=be>nt?(be-nt)*60:be===nt?0:1e6,Xe=ot.ptArrive>=0?ot.ptArrive:yd,wn=Xe>0?ue/Xe:1;G.env!==X&&(X=G.env,_=!0,et.fill(-1e9)),K++,nt=be;for(let Fe=0;Fe<Vt.length;Fe++){let Pt=Vt[Fe];Pt.kind===1&&Pt.intensity>0&&Pt.radius>0&&v(Pt.x+ce,Pt.y+ie,wn,!0)}G.pointRampFrame=G.frame;let He=0,kn=0;for(let Fe=0;Fe<Vt.length;Fe++){let Pt=Vt[Fe];if(!(Pt.intensity>0)||!(Pt.radius>0)||Pt.kind!==1&&Pt.kind!==2&&Pt.kind!==3&&!(_e[0]>0&&Pt.intensity>=_e[2]&&Pt.radius>=24))continue;let Ae=Pt.intensity,j=Pt.radius,yt=1;if(Pt.kind===1){let te=v(Pt.x+ce,Pt.y+ie,wn,!1),cn=te*te*(3-2*te);Pt.ramp=cn,Ae*=cn,Wt>0&&(Ae*=1+Wt*Math.sin(ae+(Pt.x+ce)*.731+(Pt.y+ie)*.377))}if(Pt.kind===2){let te=ot.spark;if(Ae=te[0]*Math.min(1.6,Math.max(Pt.intensity,te[2]*Math.min(1,Pt.intensity*10))),!(Ae>.004))continue;j=Pt.radius*te[1],yt=-1}else if(Pt.kind===3){if(Ae=Pt.intensity*ot.glowL[0],j=Pt.radius*ot.glowL[1],yt=.001,!(Ae>.004))continue}else if(Pt.kind!==1&&(Ae=_e[0]*Math.min(1.5,Pt.intensity),j=Pt.radius*_e[1],yt=0,!(Ae>.004)))continue;let It=j*Kt;if(Pt.x<-It||Pt.y<-It||Pt.x>r+It||Pt.y>a+It)continue;if(He>=Fr){kn++;continue}let Bt=Pt.x-r*.5,Xt=Pt.y-a*.5;R[He]=Math.sqrt(Bt*Bt+Xt*Xt)-j+(Pt.kind===2?-4096:Pt.kind===1?0:Pt.kind===3?2048:4096)+(Pt.important?_d:0),I[He]=Fe;let re=Math.min(Pt.x+It,r+It-Pt.x),ne=Math.min(Pt.y+It,a+It-Pt.y);Q[He]=Math.min(1,Math.min(re,ne)/Math.max(xd,It*.5)),U[He]=Q[He]*(Pt.kind===1?Math.min(1,Pt.intensity*2):1);let fe=He*4,Ct=ot.ptColor[3]>.5&&(Pt.kind===1||Pt.kind===2||Pt.kind!==3&&!(_e[3]>.5))?ot.ptColor:Pt.color;L[fe]=Pt.x,L[fe+1]=Pt.y,L[fe+2]=Math.max(1,j*Zt),L[fe+3]=It;let Ce=Pt.aspect;H[fe]=Ce>0?Ce:1,H[fe+1]=Pt.soft?1:0,H[fe+2]=0,H[fe+3]=0,$[fe]=Ct[0]*Ae*me[0],$[fe+1]=Ct[1]*Ae*me[1],$[fe+2]=Ct[2]*Ae*me[2],$[fe+3]=yt,He++}let Kn=He>We,De=0,Pe=0;for(let Fe=0;Fe<He;Fe++){let Pt=1,Ae=R[Fe];if(Kn){let Bt=0;for(let Xt=0;Xt<He;Xt++){if(Xt===Fe)continue;let re=(Ae-R[Xt])*(1/pd)+.5;re>0&&(Bt+=U[Xt]*(re<1?re:1))}if(Pt=We-Bt,Pt<Dc&&Q[Fe]>=1&&(P[Pe]=Math.max(0,Pt),A.droppedIdx[Pe++]=I[Fe]),!(Pt>.004))continue;Pt>1&&(Pt=1)}let j=De<xr?De:xr-1;if(De>=xr&&Ae>=y[j]){Kn&&Pt<Dc||(P[Pe]=0,A.droppedIdx[Pe++]=I[Fe]);continue}for(;j>0&&y[j-1]>Ae;){y[j]=y[j-1];for(let Bt=0;Bt<4;Bt++)p[j*4+Bt]=p[(j-1)*4+Bt],h[j*4+Bt]=h[(j-1)*4+Bt],M[j*4+Bt]=M[(j-1)*4+Bt];j--}y[j]=Ae;let yt=j*4,It=Fe*4;p[yt]=L[It],p[yt+1]=L[It+1],p[yt+2]=L[It+2],p[yt+3]=L[It+3],h[yt]=$[It]*Pt,h[yt+1]=$[It+1]*Pt,h[yt+2]=$[It+2]*Pt,h[yt+3]=$[It+3],M[yt]=H[It],M[yt+1]=H[It+1],M[yt+2]=H[It+2],M[yt+3]=H[It+3],De<xr&&De++}_=!1,A.candidates=He,A.used=De,A.dropped=Pe,A.overCap=kn;let xn=0;for(let Fe=0;Fe<Pe;Fe++){let Pt=Vt[A.droppedIdx[Fe]];xn=Math.imul(xn^A.droppedIdx[Fe]+1,16777619),xn=Math.imul(xn^Math.round(Pt.x),16777619),xn=Math.imul(xn^Math.round(Pt.y),16777619)}return Pe>0&&xn!==Z&&z(Vt,Pe,He,We),Z=xn,kn>0&&!D.has("#over")&&(D.add("#over"),console.warn(`[renderer] light budget: more than ${Fr} analytic lights reach the view; ${kn} were ignored this frame. Merge small lights (a string of lamps = a few lights, not one each).`)),De}return{target:s,scratch:i,pointStats:A,get texture(){return s.tex[0]},get dark(){return jt.tex=Mt[3]>.5&&St?St:it,jt},get materials(){return t.activeTexture(t.TEXTURE9),F(),t.activeTexture(t.TEXTURE0),m},render(ot,G,Vt=0,Jt=s){Jt.bind(),t.disable(t.BLEND),t.useProgram(l.program);let Zt=Lt(G);t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,ot.gAlbedo),t.activeTexture(t.TEXTURE1),t.bindTexture(t.TEXTURE_2D,ot.gAux),t.activeTexture(t.TEXTURE2),t.bindTexture(t.TEXTURE_2D,ot.sun),t.activeTexture(t.TEXTURE3),t.bindTexture(t.TEXTURE_2D,ot.gi),t.activeTexture(t.TEXTURE4),t.bindTexture(t.TEXTURE_2D,ot.shafts),t.activeTexture(t.TEXTURE5),t.bindTexture(t.TEXTURE_2D,ot.giDir||ot.gi),t.activeTexture(t.TEXTURE6),t.bindTexture(t.TEXTURE_2D,Zt>0?G.ctx.scene:ot.gAlbedo);let Kt=G.darkU[3]>.5&&oe(G);t.activeTexture(t.TEXTURE7),t.bindTexture(t.TEXTURE_2D,Kt&&St?St:it);let Wt=ot.gMat;t.activeTexture(t.TEXTURE8),t.bindTexture(t.TEXTURE_2D,Wt||it),t.activeTexture(t.TEXTURE9),F(),t.bindTexture(t.TEXTURE_2D,m);let ae=G.matK;u[0]=Wt&&ot.matOn?1:0,u[1]=ae?ae[1]:.6,u[2]=ae?ae[2]:.3,u[3]=ae?ae[3]:0,t.uniform4fv(c.u_matK,u);{let ue=G.grade,Xe=G.tint,wn=Math.max(.001,ue[0]);d[0]=1/Math.max(.001,ue[1]),d[1]=1/(wn*Math.max(.001,Xe[0])),d[2]=1/(wn*Math.max(.001,Xe[1])),d[3]=1/(wn*Math.max(.001,Xe[2])),t.uniform4fv(c.u_unlit,d)}if(Kt){let ue=G.darkMap,Xe=ue.tile>0?ue.tile:8;Mt[0]=G.darkU[0],Mt[1]=G.darkU[1],Mt[2]=G.darkU[2],Mt[3]=1,Nt[0]=ue.x,Nt[1]=ue.y,Nt[2]=1/(ue.cols*Xe),Nt[3]=1/(ue.rows*Xe),t.uniform4fv(c.u_darkRect,Nt),t.uniform3fv(c.u_giSky,G.giSkyL)}else Mt[0]=0,Mt[1]=0,Mt[2]=1,Mt[3]=0;t.uniform4fv(c.u_dark,Mt),t.uniform4fv(c.u_ptDith,G.ptDith),t.uniform4fv(c.u_ptW,G.ptW),t.uniform4fv(c.u_poolQ,G.poolQ),t.uniform4fv(c.u_toe2,G.toe2),t.uniform4fv(c.u_ambL,G.ambL),t.uniform4fv(c.u_warm,G.warm);let ce=G.skyLv;if(ce[0]>.5){let ue=r-2,Xe=a-2,wn=(ce[2]>0?ce[2]:G.skyGlow[2])*Xe;q[0]=G.skyTop[0],q[1]=G.skyTop[1],q[2]=G.skyTop[2],q[3]=ce[0],ut[0]=G.skyBottom[0],ut[1]=G.skyBottom[1],ut[2]=G.skyBottom[2],ut[3]=ce[1],Et[0]=G.skyGlowColor[0],Et[1]=G.skyGlowColor[1],Et[2]=G.skyGlowColor[2],Et[3]=ce[3],pt[0]=G.skyGlow[0]*ue,pt[1]=G.skyGlow[1]*Xe,pt[2]=1/Math.max(1,G.skyGlow[2]*Xe),pt[3]=1/Math.max(1,wn),ft[0]=G.skyGlowPar||0,ft[1]=G.skyGlowParY||0,ft[2]=Xe,ft[3]=0,t.uniform4fv(c.u_skyB,ut),t.uniform4fv(c.u_skyG,Et),t.uniform4fv(c.u_skyP,pt),t.uniform4fv(c.u_skyQ,ft),ce[3]>.5&&t.uniform3fv(c.u_skyRamp,G.skyRamp)}else q[3]=0;t.uniform4fv(c.u_skyA,q),t.uniform2f(c.u_camera,G.camI[0],G.camI[1]);let ie=G.cls;ie?(t.uniform1fv(c.u_clsZ,ie.z),t.uniform1i(c.u_clsWorld,ie.world),t.uniform1i(c.u_clsSky,ie.sky),t.uniform1i(c.u_clsCount,ie.count),t.uniform2iv(c.u_clsScroll,ie.scroll),t.uniform2fv(c.u_clsPar,ie.par),t.uniform2fv(c.u_camRange,ie.camRange),t.uniform2fv(c.u_farPar,ie.farPar)):(t.uniform1fv(c.u_clsZ,xt),t.uniform1i(c.u_clsWorld,0),t.uniform1i(c.u_clsSky,-1),t.uniform1i(c.u_clsCount,1),at[0]=G.camI[0]-1,at[1]=G.camI[1]-1,t.uniform2iv(c.u_clsScroll,at),t.uniform2fv(c.u_clsPar,At),t.uniform2fv(c.u_camRange,Ft),t.uniform2fv(c.u_farPar,Rt));let _e=!!ot.frozen&&!!ie&&G.frz[2]>.5;B[0]=_e?G.frz[0]:0,B[1]=_e?G.frz[1]:0,B[2]=_e?1:0,B[3]=0,t.uniform4fv(c.u_frz,B),_e&&t.uniform4fv(c.u_frzBand,G.frzBand),t.uniform1i(c.u_frzCls,_e&&G.frzOverlay&&ie.far>=0?ie.far:-1),t.uniform4fv(c.u_giFar,G.giFar),t.uniform3fv(c.u_ambNear,Kt?G.ambNear0:G.ambNear),t.uniform3fv(c.u_ambFar,Kt?G.ambFar0:G.ambFar),t.uniform3fv(c.u_sunColor,Kt?G.sunColor0:G.sunColor),t.uniform3fv(c.u_ambNearF,G.farAmbNear),t.uniform3fv(c.u_ambFarF,G.farAmbFar),t.uniform3fv(c.u_sunColorF,G.farSun),t.uniform4fv(c.u_sun,G.sun),b[0]=G.gi[0],b[1]=G.gi[1],b[2]=G.gi[2],b[3]=ot.giDir?G.gi[3]:0,t.uniform4fv(c.u_gi,b),t.uniform4fv(c.u_light,G.light),t.uniform3fv(c.u_fogNear,G.fogNear),t.uniform3fv(c.u_fogFar,G.fogFar),t.uniform4fv(c.u_fog,G.fog),w[0]=G.fog2[0]===G.fog2[0]?G.fog2[0]:G.camI[1]+(a-2),w[1]=G.fog2[1],w[2]=G.fog2[2],w[3]=G.fog2[3],t.uniform4fv(c.u_fog2,w),t.uniform3fv(c.u_shaft,G.shaft),t.uniform4fv(c.u_shaftCol,G.shaftCol),t.uniform4fv(c.u_shaftQ,G.shaftQ),t.uniform4fv(c.u_far,G.far),t.uniform4fv(c.u_far2,G.far2),t.uniform4fv(c.u_misc,G.misc);let me=_e?G.frzBeam:G.ctx&&G.ctx.shaftBeam;me&&me[0]>.5?(gt[0]=me[1],gt[1]=me[2],gt[2]=me[3],gt[3]=me[4],gt[4]=me[5],gt[5]=me[6],gt[6]=me[7],gt[7]=me[8],gt[8]=me[9],gt[9]=me[10],gt[10]=me[11],gt[11]=me[12]):gt[0]=0,t.uniform4fv(c.u_beamA,Ot),t.uniform4fv(c.u_beamB,Dt),t.uniform4fv(c.u_beamC,Y);let We=G.frame;if(We[3]>0){let ue=G.grade,Xe=G.tint,wn=Math.max(.001,ue[1]),He=Math.max(.001,ue[0]);for(let kn=0;kn<3;kn++){let Kn=(wd(We[kn])-.5)/wn+.5;E[kn]=Md(Math.min(1,Math.max(0,Kn)))/(He*Math.max(.001,Xe[kn]))}E[3]=We[3]}else E[3]=0;t.uniform4fv(c.u_frame,E),t.uniform1i(c.u_ptCount,Zt),t.uniform4fv(c.u_actor,G.actor),t.uniform4fv(c.u_toe,G.toe);let be=Math.min(wa,G.areaCount|0);if(t.uniform1i(c.u_areaCount,be),be>0&&(t.uniform4fv(c.u_area,G.area),t.uniform4fv(c.u_areaCol,G.areaCol),t.uniform4fv(c.u_areaK,G.areaK),t.uniform3fv(c.u_areaLv,G.areaLv)),t.uniform4fv(c.u_rimCol,G.rimCol),G.rimCol[3]>.5){t.uniform4fv(c.u_rim,G.rim),t.uniform4fv(c.u_rimK,G.rimK),t.uniform4fv(c.u_rimP,G.rimP);let ue=G.playExt;t.uniform4i(c.u_rimExt,ue[0]-G.camI[0]+1,ue[1]-G.camI[1]+1,ue[2]-G.camI[0]+1,ue[3]-G.camI[1]+1)}if(t.uniform4fv(c.u_fogL,G.fogL),t.uniform4fv(c.u_fogLK,G.fogLK),Zt>0){t.uniform4fv(c.u_ptPos,p),t.uniform4fv(c.u_ptCol,h),t.uniform4fv(c.u_ptExt,M),t.uniform3fv(c.u_ptT,G.ptT);let ue=G.ptV,Xe=G.pt[0];O[0]=ue[0]*Xe,O[1]=ue[1]*Xe,O[2]=ue[2]*Xe,t.uniform3fv(c.u_ptV,O),t.uniform4fv(c.u_ptOpt,G.ptOpt),t.uniform4fv(c.u_ptQ,G.ptQ),t.uniform3fv(c.u_ptNear,G.ptNear),t.uniform2fv(c.u_ptN,G.ptN)}return t.uniform1f(c.u_giRange,ot.giRange|0),t.uniform1i(c.u_mode,Vt),t.bindVertexArray(null),t.drawArrays(t.TRIANGLES,0,3),t.activeTexture(t.TEXTURE8),t.bindTexture(t.TEXTURE_2D,null),t.activeTexture(t.TEXTURE7),t.bindTexture(t.TEXTURE_2D,null),t.activeTexture(t.TEXTURE6),t.bindTexture(t.TEXTURE_2D,null),t.activeTexture(t.TEXTURE0),Jt.tex[0]},dispose(){s.dispose(),i.dispose(),St&&t.deleteTexture(St),t.deleteTexture(it),t.deleteTexture(m),t.deleteProgram(l.program)}}}var Zo,x0,pd,xd,Fr,yd,Ko,Md,wd,gd,bd,Dc,_d,y0=Ye(()=>{Wn();m0();Pa();Jr();Zo=Object.freeze({normal:0,fog:1,light:2,haze:3}),x0=12,pd=96,xd=48,Fr=64,yd=9,Ko=48,Md=t=>t<=.04045?t/12.92:Math.pow((t+.055)/1.055,2.4),wd=t=>t<=0?0:t<=.0031308?t*12.92:1.055*Math.pow(t,1/2.4)-.055,gd=Object.freeze({plain:0,point:1,spark:2,glow:3}),bd=["plain","point","spark","glow"],Dc=.25,_d=-8192});var Cc,es,M0,w0,Qo,Uc,Bc,jc,g0,Xc,qc,Gc,$c,Wc,Hc,Yc=Ye(()=>{Er();Cc=0,es=1,M0=2,w0=3,Qo=4,Uc=5,Bc=6,jc=7,g0=9,Xc=8,qc=10,Gc=11,$c=12,Wc=`#version 300 es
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
`,Hc=`${Rn}
${Sr}
${Xi}
${xa}
${ji}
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
`});var Kc,Jo,Lr,Vc,ti,b0=Ye(()=>{Wn();an();Yc();Kc=6,Jo=26,Lr=Jo*4,Vc=(t,e)=>{let n=e<=0?0:e>=1?255:e*255+.5|0;return(t>>16&255|t&65280|(t&255)<<16|n<<24)>>>0},ti=class{constructor(e=2048){this._cap=e,this._buf=new ArrayBuffer(e*Lr),this._f=new Float32Array(this._buf),this._u=new Uint32Array(this._buf),this.count=0,this.lastCount=0,this._gain=1,this._flags=0,this._air=!1,this._on=0,this._clear=0,this.skipAir=!1,this._vs=new Float32Array(13),this._ss=new Float32Array(5),this._hs=new Float32Array(5),this._cs=new Float32Array(10),this._ms=new Float32Array(12),this._readsScene=!1,this._sceneCopy=null,this._dummy=null,this._resetVeil(),this._gl=null,this._prog=null,this._vao=null,this._vbo=null,this._bufW=0,this._bufH=0}resetStyle(){return this._gain=1,this._flags=0,this._air=!1,this._on=0,this._clear=0,this._resetVeil(),this}_resetVeil(){let e=this._vs;e[0]=24,e[1]=24,e[2]=3,e[3]=.6,e[4]=.5,e[5]=1,e[6]=0,e[7]=.25,e[8]=Math.atan2(-1,-1),e[9]=0,e[10]=0,e[11]=0,e[12]=0;let n=this._ss;n[0]=.6,n[1]=1,n[2]=.6,n[3]=1,n[4]=0;let r=this._hs;r[0]=1,r[1]=32,r[2]=.3,r[3]=1,r[4]=0;let a=this._cs;a[0]=22,a[1]=22,a[2]=1,a[3]=.3,a[4]=.25,a[5]=1,a[6]=1,a[7]=1,a[8]=0,a[9]=0;let o=this._ms;o[0]=1,o[1]=1,o[2]=.35,o[3]=1,o[4]=0,o[5]=0,o[6]=0,o[7]=0,o[8]=0,o[9]=0,o[10]=0,o[11]=0}mirrorStyle(e){let n=this._ms;if(e.row!==void 0&&(n[0]=Math.max(1,Math.round(e.row))),e.jitter!==void 0&&(n[1]=Math.max(0,e.jitter)),e.gap!==void 0&&(n[2]=Math.max(0,Math.min(1,e.gap))),e.stretch!==void 0&&(n[3]=Math.max(.05,e.stretch)),e.src!==void 0){let r=e.src;r&&r.length>=2?(n[4]=Math.max(1,ln(Math.min(r[0],r[1]))),n[5]=Math.max(1,ln(Math.max(r[0],r[1])))):(n[4]=0,n[5]=0)}return e.seed!==void 0&&(n[6]=e.seed|0),e.axis!==void 0&&(n[7]=e.axis==="x"?1:0),e.dx!==void 0&&(n[8]=Math.round(e.dx)),e.fade!==void 0&&(n[9]=Math.max(0,Math.min(1,e.fade))),e.smear!==void 0&&(n[10]=Math.max(0,Math.round(e.smear))),e.depth!==void 0&&(n[11]=Math.max(0,e.depth)),this}mirror(e,n,r,a,o,s=16777215,i=1,l=0){if(!(r>0)||!(a>0)||!(i>0))return this;let c=this._ms,f=this._put($c,e,n,e+r,n+a,o,s,i,Math.floor(l),c[6]);if(f<0)return this;let u=this._f;return u[f+10]=c[0],u[f+11]=c[1],u[f+12]=c[2],u[f+13]=c[3],u[f+14]=c[4],u[f+15]=c[5],u[f+16]=c[7],u[f+17]=c[8],u[f+18]=c[9],u[f+19]=c[10],u[f+20]=c[11],this._readsScene=!0,this}shimmerStyle(e){let n=this._hs;return e.row!==void 0&&(n[0]=Math.max(1,Math.round(e.row))),e.cell!==void 0&&(n[1]=Math.max(0,e.cell)),e.edge!==void 0&&(n[2]=Math.max(0,e.edge)),e.parallax!==void 0&&(n[3]=e.parallax),e.seed!==void 0&&(n[4]=e.seed|0),this}causticStyle(e){let n=this._cs;return e.cell!==void 0&&(typeof e.cell=="number"?(n[0]=e.cell,n[1]=e.cell):(n[0]=e.cell[0],n[1]=e.cell[1])),e.width!==void 0&&(n[2]=Math.max(.5,e.width)),e.grain!==void 0&&(n[3]=e.grain),e.edge!==void 0&&(n[4]=e.edge),e.fade!==void 0&&(n[5]=e.fade[0],n[6]=e.fade[1]),e.parallax!==void 0&&(n[7]=e.parallax),e.seed!==void 0&&(n[8]=e.seed|0),this}shimmer(e,n,r,a,o=1,s=0){if(!(r>0)||!(a>0)||!(o>=.5)||this.skipAir)return this;let i=this._put(qc,e,n,e+r,n+a,o,0,1,s,this._hs[4]);if(i<0)return this;let l=this._f,c=this._hs;return l[i+10]=c[0],l[i+11]=c[1],l[i+12]=c[2],l[i+13]=c[3],this._readsScene=!0,this}caustic(e,n,r,a,o,s=1,i=0){if(!(r>0)||!(a>0)||!(s>0))return this;let l=this._cs,c=this._put(Gc,e,n,e+r,n+a,l[2],o,s,i,l[8]);if(c<0)return this;let f=this._f;return f[c+10]=l[0],f[c+11]=l[1],f[c+12]=l[3],f[c+13]=l[4],f[c+14]=l[5],f[c+15]=l[6],f[c+16]=l[7],this}veilStyle(e){let n=this._vs;return e.cell!==void 0&&(typeof e.cell=="number"?(n[0]=e.cell,n[1]=e.cell):(n[0]=e.cell[0],n[1]=e.cell[1])),e.levels!==void 0&&(n[2]=Math.max(1,Math.min(15,Math.round(e.levels)))),e.grain!==void 0&&(n[3]=e.grain),e.edge!==void 0&&(n[4]=e.edge),e.parallax!==void 0&&(n[5]=e.parallax),e.shade!==void 0&&(n[6]=e.shade),e.dither!==void 0&&(n[7]=e.dither),e.light!==void 0&&(n[8]=Math.atan2(e.light[1],e.light[0])),e.wrap!==void 0&&(n[9]=Math.max(0,Math.round(e.wrap))),e.seed!==void 0&&(n[10]=e.seed|0),e.core!==void 0&&(n[11]=Math.max(0,Math.min(1,e.core))),e.turn!==void 0&&(n[12]=e.turn==="axis"?NaN:+e.turn||0),this}streakStyle(e){let n=this._ss;return e.gap!==void 0&&(n[0]=e.gap),e.jitter!==void 0&&(n[1]=e.jitter),e.taper!==void 0&&(n[2]=e.taper),e.row!==void 0&&(n[3]=Math.max(1,Math.round(e.row))),e.dir!==void 0&&(n[4]=e.dir==="right"?1:e.dir==="up"?2:e.dir==="left"?3:0),this}style(e){if(e.air!==void 0&&(this._air=!!e.air),e.on!==void 0){let r=e.on;this._on=r&&r.length>=2?Math.max(1,ln(Math.min(r[0],r[1])))*256+Math.max(1,ln(Math.max(r[0],r[1]))):0}e.absorb!==void 0&&(this._clear=1-Math.max(0,Math.min(1,e.absorb)));let n=this._flags;return e.blend!==void 0&&(n=n&-65281|(e.blend==="add"?256:e.blend==="mix"?512:0)),e.lit!==void 0&&(n=n&-65537|(e.lit?65536:0)),e.onMat!==void 0&&(n=n&-131073|(e.onMat?131072:0)),e.z!==void 0&&(n=n&16777215|(e.z>0?ln(e.z):0)<<24),e.gain!==void 0&&(this._gain=e.gain),this._flags=n>>>0,this}clear(){return this.count=0,this._readsScene=!1,this}_next(){if(this.count===this._cap){let e=this._cap*2,n=new ArrayBuffer(e*Lr);new Uint32Array(n).set(this._u),this._buf=n,this._f=new Float32Array(n),this._u=new Uint32Array(n),this._cap=e}return this.count++*Jo}_put(e,n,r,a,o,s,i,l,c=0,f=0){if(this._air&&this.skipAir)return-1;let u=this._next(),d=this._f,m=this._u;d[u]=n,d[u+1]=r,d[u+2]=a,d[u+3]=o,d[u+4]=s,d[u+5]=this._gain,d[u+6]=c,d[u+7]=f,m[u+8]=Vc(i,l),m[u+9]=(this._flags|e)>>>0;for(let x=10;x<Jo;x++)d[u+x]=0;return d[u+22]=this._on,d[u+24]=this._clear,(this._flags&65280)===512&&(this._readsScene=!0),u}veil(e,n,r,a,o,s=1,i=0,l=0){return this._veil(Bc,e,n,r,a,o,s,i,l)}veilRect(e,n,r,a,o,s=1,i=0,l=0){return this._veil(jc,e+r/2,n+a/2,r/2,a/2,o,s,i,l)}plume(e,n,r,a,o,s,i,l=1,c=0,f=0,u=0,d=0){if(!(l>0)||!(o>0||s>0))return this;let m=this._veilRec(g0,e,n,r,a,i,l,u,d);if(m>=0){let x=this._f;x[m+18]=o,x[m+19]=s,x[m+20]=c,x[m+21]=f,x[m+25]!==x[m+25]&&(x[m+25]=Math.atan2(r-e,a-n))}return this}_veilRec(e,n,r,a,o,s,i,l,c){let f=this._vs,u=this._put(e,n,r,a,o,f[8],s,i,l,c+f[10]*997);if(u<0)return u;let d=this._f;return d[u+10]=f[0],d[u+11]=f[1],d[u+12]=f[2]+16*f[9],d[u+13]=f[3],d[u+14]=f[4],d[u+15]=f[5],d[u+16]=f[6],d[u+17]=f[7],d[u+23]=f[11],d[u+25]=f[12]!==f[12]&&e!==g0?0:f[12],u}_veil(e,n,r,a,o,s,i,l,c){return!(i>0)||!(a>0)||!(o>0)?this:(this._veilRec(e,n,r,a,o,s,i,l,c),this)}streak(e,n,r,a,o,s=1,i=0,l=0){if(!(s>0)||!(r>0)||!(a>0))return this;let c=this._put(Xc,e,n,r,a,this._ss[4],o,s,i|0,Math.floor(l));if(c<0)return this;let f=this._f,u=this._ss;return f[c+10]=u[0],f[c+11]=u[1],f[c+12]=u[2],f[c+13]=u[3],this}tri(e,n,r,a,o,s,i,l=1){return l>0&&this._put(Qo,e,n,r,a,0,i,l,o,s),this}quad(e,n,r,a,o,s,i,l,c,f=1){return f<=0?this:(this._put(Qo,e,n,r,a,0,c,f,o,s),this._put(Qo,e,n,o,s,0,c,f,i,l),this)}poly(e,n,r=1,a=e.length>>1){if(r<=0||a<3)return this;let o=e[0],s=e[1];for(let i=1;i+1<a;i++)this._put(Qo,o,s,e[i*2],e[i*2+1],0,n,r,e[i*2+2],e[i*2+3]);return this}band(e,n,r,a,o,s,i,l=1){let c=r-e,f=a-n,u=Math.sqrt(c*c+f*f);if(l<=0||u<1e-6)return this;let d=-f/u,m=c/u,x=o*.5,F=s*.5;return this.quad(e+d*x,n+m*x,r+d*F,a+m*F,r-d*F,a-m*F,e-d*x,n-m*x,i,l)}ring(e,n,r,a,o,s=1,i=1){return s>0&&r>0&&a>0&&this._put(Uc,e,n,r,a,0,o,s,i>0?i:1,0),this}star(e,n,r,a,o=1,s=1){if(!(o>0))return this;let i=Math.floor(e),l=Math.floor(n),c=s>=2?2:1,f=Math.max(0,Math.round(r));if(this.rect(i,l,c,c,a,o),f<1)return this;let u=Math.ceil(f/2),d=f-u;if(this.rect(i-u,l,u,c,a,o).rect(i+c,l,u,c,a,o),this.rect(i,l-u,c,u,a,o).rect(i,l+c,c,u,a,o),d>0){let m=o*.5;this.rect(i-f,l,d,c,a,m).rect(i+c+u,l,d,c,a,m),this.rect(i,l-f,c,d,a,m).rect(i,l+c+u,c,d,a,m)}return this}ellipse(e,n,r,a,o,s=1){return r>0&&a>0?this.ring(e,n,r,r,o,s,a/r):this}glow(e,n,r,a,o=1,s=2){return r>0&&o>0&&this._put(Cc,e,n,r,s,0,a,o),this}rect(e,n,r,a,o,s=1){return r<0&&(e+=r,r=-r),a<0&&(n+=a,a=-a),r>0&&a>0&&s>0&&this._put(es,e,n,e+r,n+a,0,o,s),this}line(e,n,r,a,o,s,i=1){if(i<=0)return this;if(o<1.5){let l=r-e,c=a-n;if(Math.abs(l)>=Math.abs(c)?l<0:c<0){let f=e;e=r,r=f,f=n,n=a,a=f}this._put(M0,e,n,r,a,0,s,i)}else this._put(M0,e,n,r,a,o*.5,s,i);return this}circle(e,n,r,a,o=1){return o<=0?this:r<.75?this.point(e,n,1,a,o):(this._put(w0,e,n,r,0,0,a,o),this)}point(e,n,r,a,o=1){if(o<=0)return this;let s=r<1?1:Math.round(r),i=Math.floor(e-(s-1)*.5),l=Math.floor(n-(s-1)*.5);return this._put(es,i,l,i+s,l+s,0,a,o),this}pixel(e,n,r,a=1){return this.point(e,n,1,r,a)}points(e,n){if(this._air&&this.skipAir)return this;let r=this._flags,a=this._gain;for(let o=0,s=0;o<n;o++,s+=Kc){let i=e[s+4];if(!(i>0))continue;let l=this._next(),c=this._f,f=this._u,u=e[s+2],d=es;if(e[s+5]>=.5&&u*.5>=.75)d=w0,c[l]=e[s],c[l+1]=e[s+1],c[l+2]=u*.5,c[l+3]=0;else{let m=e[s+5]>=.5||u<1?1:Math.round(u),x=(m-1)*.5,F=Math.floor(e[s]-x),b=Math.floor(e[s+1]-x);c[l]=F,c[l+1]=b,c[l+2]=F+m,c[l+3]=b+m}c[l+4]=0,c[l+5]=a,c[l+6]=0,c[l+7]=0,f[l+8]=Vc(e[s+3]|0,i),f[l+9]=(r|d)>>>0;for(let m=10;m<Jo;m++)c[l+m]=0;c[l+22]=this._on,c[l+24]=this._clear,(r&65280)===512&&(this._readsScene=!0)}return this}init(e,n){this._gl=e,this._bufW=n.width,this._bufH=n.height;let r=this._prog=Ee(e,Wc,Hc,"fx");e.useProgram(r.program),e.uniform1i(r.loc.u_aux,0),e.uniform1i(r.loc.u_sun,1),e.uniform1i(r.loc.u_giTex,2),e.uniform1i(r.loc.u_darkMap,3),e.uniform1i(r.loc.u_scene,4),e.uniform1i(r.loc.u_mat,5),e.uniform1i(r.loc.u_matTab,6),this._dummy=Qe(e,{width:1,height:1,data:new Uint8Array(4)}),e.uniform2f(r.loc.u_bufSize,n.width,n.height),e.uniform2f(r.loc.u_invBuf,1/n.width,1/n.height),this._vao=e.createVertexArray(),this._vbo=e.createBuffer(),e.bindVertexArray(this._vao),e.bindBuffer(e.ARRAY_BUFFER,this._vbo),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,4,e.FLOAT,!1,Lr,0),e.vertexAttribDivisor(0,1),e.enableVertexAttribArray(1),e.vertexAttribPointer(1,4,e.FLOAT,!1,Lr,16),e.vertexAttribDivisor(1,1),e.enableVertexAttribArray(2),e.vertexAttribPointer(2,4,e.UNSIGNED_BYTE,!0,Lr,32),e.vertexAttribDivisor(2,1),e.enableVertexAttribArray(3),e.vertexAttribIPointer(3,4,e.UNSIGNED_BYTE,Lr,36),e.vertexAttribDivisor(3,1),e.enableVertexAttribArray(4),e.vertexAttribPointer(4,4,e.FLOAT,!1,Lr,40),e.vertexAttribDivisor(4,1),e.enableVertexAttribArray(5),e.vertexAttribPointer(5,4,e.FLOAT,!1,Lr,56),e.vertexAttribDivisor(5,1),e.enableVertexAttribArray(6),e.vertexAttribPointer(6,4,e.FLOAT,!1,Lr,72),e.vertexAttribDivisor(6,1),e.enableVertexAttribArray(7),e.vertexAttribPointer(7,4,e.FLOAT,!1,Lr,88),e.vertexAttribDivisor(7,1),e.bindVertexArray(null),e.bindBuffer(e.ARRAY_BUFFER,null)}flush(e,n,r){let a=this._gl,o=this.count,s=this._prog;if(this.lastCount=o,!a||!s||o===0)return 0;let i=this._readsScene?this._copyScene(a,e):null;e.bind(),a.enable(a.BLEND),a.blendFunc(a.ONE,a.ONE_MINUS_SRC_ALPHA),a.colorMask(!0,!0,!0,!1),a.useProgram(s.program),a.activeTexture(a.TEXTURE0),a.bindTexture(a.TEXTURE_2D,n.gAux),a.activeTexture(a.TEXTURE1),a.bindTexture(a.TEXTURE_2D,n.sun),a.activeTexture(a.TEXTURE2),a.bindTexture(a.TEXTURE_2D,n.gi),a.uniform2f(s.loc.u_origin,r.camI[0]-1,r.camI[1]-1),a.uniform2f(s.loc.u_camF,r.camF[0],r.camF[1]),a.uniform3fv(s.loc.u_ambient,r.ambNear),a.uniform3fv(s.loc.u_sunColor,r.sunColor),a.uniform4fv(s.loc.u_gi,r.gi),a.uniform1f(s.loc.u_giRange,n.giRange|0);let l=n.dark;return l&&l.tex?(a.activeTexture(a.TEXTURE3),a.bindTexture(a.TEXTURE_2D,l.tex),a.uniform4fv(s.loc.u_dark,l.u),a.uniform4fv(s.loc.u_darkRect,l.rect)):a.uniform4f(s.loc.u_dark,0,0,1,0),a.activeTexture(a.TEXTURE4),a.bindTexture(a.TEXTURE_2D,i||this._dummy),a.activeTexture(a.TEXTURE5),a.bindTexture(a.TEXTURE_2D,n.gMat||this._dummy),a.activeTexture(a.TEXTURE6),a.bindTexture(a.TEXTURE_2D,n.matTab||this._dummy),a.activeTexture(a.TEXTURE0),a.bindVertexArray(this._vao),a.bindBuffer(a.ARRAY_BUFFER,this._vbo),a.bufferData(a.ARRAY_BUFFER,this._cap*Lr,a.STREAM_DRAW),a.bufferSubData(a.ARRAY_BUFFER,0,this._u,0,o*Jo),a.drawArraysInstanced(a.TRIANGLE_STRIP,0,4,o),a.bindVertexArray(null),a.colorMask(!0,!0,!0,!0),a.disable(a.BLEND),o}_copyScene(e,n){let r=this._sceneCopy;if(!r||r.width!==n.width||r.height!==n.height){r&&r.dispose(),e.bindFramebuffer(e.FRAMEBUFFER,n.fbo);let a=e.getFramebufferAttachmentParameter(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.FRAMEBUFFER_ATTACHMENT_COMPONENT_TYPE),o=e.getFramebufferAttachmentParameter(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.FRAMEBUFFER_ATTACHMENT_RED_SIZE),s=a===e.FLOAT?o>16?{internalFormat:e.RGBA32F,format:e.RGBA,type:e.FLOAT}:{internalFormat:e.RGBA16F,format:e.RGBA,type:e.HALF_FLOAT}:{internalFormat:e.RGBA8,format:e.RGBA,type:e.UNSIGNED_BYTE};r=this._sceneCopy=pe(e,{width:n.width,height:n.height,attachments:[s]})}return e.bindFramebuffer(e.READ_FRAMEBUFFER,n.fbo),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,r.fbo),e.blitFramebuffer(0,0,n.width,n.height,0,0,n.width,n.height,e.COLOR_BUFFER_BIT,e.NEAREST),e.bindFramebuffer(e.FRAMEBUFFER,null),r.tex[0]}dispose(){let e=this._gl;e&&(this._sceneCopy&&(this._sceneCopy.dispose(),this._sceneCopy=null),this._dummy&&(e.deleteTexture(this._dummy),this._dummy=null),this._prog&&e.deleteProgram(this._prog.program),this._vao&&e.deleteVertexArray(this._vao),this._vbo&&e.deleteBuffer(this._vbo),this._prog=null,this._vao=null,this._vbo=null,this._gl=null)}}});var Zc,_0,Qc,Jc,tf,ef=Ye(()=>{Er();Zc=`${Rn}
${Sr}
${xa}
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
`,_0=Object.freeze({albedo:1,depth:2,normal:3,emissive:4,occluder:5,scene:6,sun:7,gi:8,shafts:9,linear:10,lightHatch:11,lightStops:12,shadow:13,material:14,occlusion:15}),Qc=9,Jc=3,tf=`${Rn}
${Sr}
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
`});function nf(t,e,n){let r=n.width,a=n.height,o=pe(t,{width:r,height:a,attachments:[{filter:t.LINEAR}]}),s=pe(t,{width:r,height:a,attachments:[{filter:t.LINEAR}]}),i=Ee(t,je,Zc,"grade"),l=i.loc;t.useProgram(i.program),t.uniform1i(l.u_hdr,0),t.uniform1i(l.u_bloom,1),t.uniform1i(l.u_aux,2),t.uniform1i(l.u_palA,3),t.uniform1i(l.u_palB,4),t.uniform1i(l.u_lutA,5),t.uniform1i(l.u_lutB,6),t.uniform1i(l.u_albedo,7),t.uniform2f(l.u_invBuf,1/r,1/a);let c=Ee(t,je,tf,"debugview"),f=c.loc;t.useProgram(c.program),t.uniform1i(f.u_albedo,0),t.uniform1i(f.u_aux,1),t.uniform1i(f.u_tex,2),t.uniform2f(f.u_invBuf,1/r,1/a);let u=Qe(t,{width:1,height:1,depth:1,data:new Uint8Array([0,0,0,255])}),d=Qe(t,{width:1,height:1,data:new Uint8Array([0,0,0,255])}),m=new Float32Array(4),x=new Float32Array(1),F=new Float32Array(4),b=new Float32Array(4),w=new Float32Array(4),E=new Map,p=new Set;function h(y){if(y==null)return null;let R=E.get(y);if(R!==void 0)return R;let U=u0(y);if(!U)return p.has(y)||(p.add(y),console.warn(`[lut] palette "${String(y)}" is not registered \u2014 passing colours through`)),null;let L=U.size,$={lut:Qe(t,{width:L,height:L,depth:L,data:U.data}),pal:Qe(t,{width:256,height:1,data:U.palette}),size:L,buildMs:U.buildMs};return E.set(y,$),t.bindTexture(t.TEXTURE_3D,null),t.bindTexture(t.TEXTURE_2D,null),$}function M(y,R){t.uniform1fv(y.u_clsZ,R.z),t.uniform1i(y.u_clsWorld,R.world),t.uniform1i(y.u_clsSky,R.sky),t.uniform1i(y.u_clsCount,R.count)}return{target:o,scratch:s,get texture(){return o.tex[0]},resolve:h,render(y,R,U,L,$,H,W=o,C=null){let V=H?h(L.palette):null,et=V&&L.opts[1]>0?h(L.paletteB):null;W.bind(),t.disable(t.BLEND),t.useProgram(i.program),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,y),t.activeTexture(t.TEXTURE1),t.bindTexture(t.TEXTURE_2D,R),t.activeTexture(t.TEXTURE2),t.bindTexture(t.TEXTURE_2D,U),t.activeTexture(t.TEXTURE3),t.bindTexture(t.TEXTURE_2D,V?V.pal:d),t.activeTexture(t.TEXTURE4),t.bindTexture(t.TEXTURE_2D,et?et.pal:d),t.activeTexture(t.TEXTURE5),t.bindTexture(t.TEXTURE_3D,V?V.lut:u),t.activeTexture(t.TEXTURE6),t.bindTexture(t.TEXTURE_3D,et?et.lut:u),t.activeTexture(t.TEXTURE7),t.bindTexture(t.TEXTURE_2D,C||d),b[0]=C&&L.land?L.land[0]:0,b[1]=L.land?L.land[1]:0,b[2]=L.land?L.land[2]:0,t.uniform4fv(l.u_land,b),t.uniform4fv(l.u_grade,L.grade),t.uniform3fv(l.u_tint,L.tint),m[0]=L.opts[0],m[1]=L.opts[1],m[2]=V?et?2:1:0,m[3]=L.opts[3],t.uniform4fv(l.u_opts,m);let K=L.post;return F[0]=K?K[0]:0,F[1]=K?K[1]:L.grade[3],F[2]=L.frame?L.frame[3]:0,L.ctx&&L.ctx.bloomQuantized&&(F[0]=0),F[3]=L.ptQ?1:0,t.uniform4fv(l.u_post,F),t.uniform2iv(l.u_clsAnchor,$.anchor),M(l,$),t.bindVertexArray(null),t.drawArrays(t.TRIANGLES,0,3),t.activeTexture(t.TEXTURE5),t.bindTexture(t.TEXTURE_3D,null),t.activeTexture(t.TEXTURE6),t.bindTexture(t.TEXTURE_3D,null),W.tex[0]},renderDebug(y,R,U,L,$,H=1,W=o){return W.bind(),t.disable(t.BLEND),t.useProgram(c.program),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,R),t.activeTexture(t.TEXTURE1),t.bindTexture(t.TEXTURE_2D,U),t.activeTexture(t.TEXTURE2),t.bindTexture(t.TEXTURE_2D,L),t.uniform1i(f.u_view,_0[y]||_0.linear),x[0]=H,t.uniform1fv(f.u_gain,x),w[0]=1,w[1]=Qc,w[2]=Jc,t.uniform4fv(f.u_lview,w),M(f,$),t.bindVertexArray(null),t.drawArrays(t.TRIANGLES,0,3),W.tex[0]},dispose(){o.dispose(),s.dispose(),t.deleteProgram(i.program),t.deleteProgram(c.program),t.deleteTexture(u),t.deleteTexture(d);for(let y of E.values())y&&(t.deleteTexture(y.lut),t.deleteTexture(y.pal));E.clear()}}}var rf=Ye(()=>{Wn();ef();co()});function fo(t,e){let n=t&&t.loop>0?+t.loop:0;return n>0&&e>0?n/Math.max(1,Math.round(n/e)):e}function v0(t={}){let e=Math.PI/180,n=Me(t.unit),r=(t.azimuth??110)*e,a=Math.min(90,Math.max(0,t.elevation??45)),o=a*e,s=!!t.behind,i=Math.sin(o),l=Math.cos(o),c=p=>Math.round(p*1e6)/1e6+0,f=[c(-Math.cos(r)),c(Math.sin(r))],u=t.color?[t.color[0],t.color[1],t.color[2]]:null,d=t.intensity??1,m=i>.001?Math.min(3,l/i):3,x=t.face!==void 0?Math.min(1,Math.max(0,t.face)):of(a,s),F=s?.9:.6+.35*l,b=t.length??n.len(90)*m*(s?1.5:1),w=t.caster??Math.min(n.len(48),t.length!==void 0?t.length*48/90:n.len(48)*Math.max(.25,m)),E={sun:{enabled:!0,dir:f,face:c(x),wrap:c(F),shadowLength:c(b),cast:{dist:c(Math.min(2*n.len(160),(t.length??n.len(160))*Math.max(.25,m))),casterDist:c(Math.max(0,w)),casterThrow:c(Math.max(0,t.throw??Math.max(.25,m))),actorDist:c(t.actor??n.len(24)*Math.min(1,Math.max(.75,m)))}}};return u&&(E.sun.color=u),t.intensity!==void 0&&(E.sun.intensity=d),s&&(E.rim={plane:!0,dir:f,gain:c(1.2*d),width:2},u&&(E.rim.color=u)),E}function of(t=45,e=!1){let n=Math.sin(Math.min(90,Math.max(0,t))*(Math.PI/180));return e?.3+.15*n:.35+.65*n}function A0(t){if(!t||!t.palette)return"";let e=t.lights?+t.lights.dither:NaN,n=t.grade?+t.grade.dither:NaN,r=[];return e>qr.lights&&r.push(`lights.dither ${e} is over ${qr.lights}`),n>qr.grade&&r.push(`grade.dither ${n} is over ${qr.grade}`),r.length?`dither: ${r.join(" and ")} with a palette set: the seam between two palette entries becomes a stipple of single px across every lit surface. Keep lights.dither \u2264 ${qr.lights} and grade.dither \u2264 ${qr.grade}; steps round a lamp are cured by ramps that hold the lamp-lit tones and by lights.wobble 0.1\u20130.4, not by a wider dither.`:""}var af,Gr,qr,ga=Ye(()=>{ee();af=Object.freeze([["palette","null","registered palette name or a STABLE colour array; null = no snap","24\u201396 colours as hue ramps"],["paletteB / paletteMix","null / 0","second palette and cross-fade 0..1",""],["grade.exposure","1","multiplies the lit image before the shoulder","0.8\u20131.2"],["grade.contrast","1","contrast about 0.5 (sRGB)","0.9\u20131.1"],["grade.saturation","1","0 = grey","0.75\u20131.1"],["grade.tint","[1,1,1]","multiplies the image (keep ~neutral: tint shifts every material)",""],["grade.shoulder","0.6","identity below, soft roll-off to 1 above","0.5\u20130.8"],["grade.dither","0.03","width of the dithered seam between two palette entries (0 hard, 1 full ordered gradient); wide dither reads as a checker at 1\xD7. Past 0.06 with a palette set the renderer says so once (ditherNotice)","0\u20130.06"],["grade.ditherFar","0","the same behind the play plane [bg]","0"],["grade.bands","0","> 0: light quantised to that many perceptual bands before shading","0"],["sky.top / sky.bottom","[.03,.03,.03] / [.05,.05,.05]","sky gradient (unlit; \xD7 sky.gain) [bg]",""],["sky.gain","1","sky brightness [bg]","0.5\u20131.5"],["sky.glow {x,y,radius,color}",".5, .1, .6, black","glow blob (x, y view fractions; radius of the view height) [bg]","radius 0.45\u20130.6"],["sky.glow {levels,dither,radiusY,ramp}","3 when sky.glow is given, else 0; 0.2, = radius, \u2013","the glow as 1\u20134 FLAT levels, layer-anchored dither, ellipse, colour per level [bg]. levels > 0 REBUILDS the gradient px the sky pass wrote (z 1.0) from these numbers; a px whose albedo is not that gradient (a painted sky layer, a kit drawn on the sky plane) keeps it, so a sky you painted whole needs no sky.glow block (or levels 0)","levels 3, dither 0.2"],["well {x, y?, parallax}","\u2013, \u2013, 0.25","anchor the glow / shaft source in FAR-LAYER px (y for scenes that scroll vertically) [bg]",""],["ambient.near / ambient.far","[.3,.3,.3] / [.4,.4,.4]","fill at z = FRONT \u2192 at the last background band","near 0.05\u20130.3, far 0.1\u20130.45"],["ambient.bg1 / bg2 / bg3","\u2013","a background band's own constant ambient [bg]",""],["ambient.ceiling","\u2013 (silent)","true, or the share of the key the fill must stay under (0.5): ONE console line per scene when ambient.near is past it \u2014 the key = the sun + the strongest light of the frame; past half of it lit and shaded sides sit under a stop apart (flat light). stats.ambientCeiling holds fill / key for every env, asked or not","true while lighting a scene"],["ambient.form","0","the fill comes from the sky: a facet facing up gets (1 + form) of it, one facing down (1 \u2212 form). The form a mass keeps where no key reaches (in shade, and behind the play plane where the GI is one constant) [rigid]","0.4\u20130.7 with relief normals"],["fgLight","0.1","share of key / GI the framing foreground (z < frameZ) gets","0\u20130.2"],["sun.enabled","true","key light on",""],["sun.dir","[0.35, 0.94]","direction the light TRAVELS (x right, y down)","mostly down"],["sun.color / sun.intensity","white / 1 (0.6 without a sun block)","key light","intensity 0\u20131.6"],["sun.wrap","0.6","normal wrap of the key (face + wrap\xB7N\xB7L)","0.3\u20130.9; relief 0.9\u20131"],["sun.face","1","share of the key a CAMERA-FACING px gets (flat normal); a facet tilted away gets face \xD7 nz. < 1 = tops, ledges and lit flanks carry the key, faces sit in half light (high suns). FIGURES TAKE IT TOO: a flat-drawn mover is all camera-facing px, so every px of it gets exactly face \xD7 the key (one tone per colour, never a split) and it sits in the same half light as the walls round it. A figure whose ramp was picked for the full key reads a step dark under face < 1: lift it with env.actorLight, or pass keyLight({ face: 1 })","noon 0.35\u20130.5; 1 elsewhere"],["sun.shadowLength / softness / bias / slack / maxDist","90 / .5 / .012 / .75 / 48","depth-offset shadows (shadowLength and maxDist are px that scale with the frame)",""],["sun.casterMin / casterClamp / farFade / shadowStrength",".24 / Z.HERO / [WALL+.015, bgStart] / 1","who casts; receivers fade before the background",""],["sun.cast {dist, floor, floorFar, near, spread, soak, topDist}","160, .2, .55, [40,88], .06, [2.5,6], = dist","play-plane cast shadow (umbra floor, steps by distance; spread = the half-tone band at a shadow's edge, 2 \xD7 spread \xD7 distance px wide and drawn from where that is a whole px: within 0.5 / spread px of its caster a shadow is crisp, so a short one is all umbra; spread 0 = crisp at any distance)","floor 0.18\u20130.25, floorFar ~0.55"],["sun.cookie {scale, contrast, speed, coverage, softness, wind, fps, far}","140, 0 (off), 0, .55, .5, [1,.25], 12, 0","dappled light patches (contrast > 0 turns them on; speed > 0 makes the scene boil)","contrast \u2264 0.3, speed 0"],["sun.cookie {kind, aspect, farAspect}","'dapple', 1.5, 3","kind 'cloud' = CLOUD SHADOW, the key that is SEEN to move: a few large masses (scale px wide, scale / aspect tall) in two flat levels (umbra + a half-tone band `softness` wide) that TRANSLATE by whole px (wind \xD7 speed), so a shadow slides and nothing boils. Evaluated at the px's own layer position: with `far` > 0 the planes behind show it too (each at its own scale and speed \xD7 its parallax, squashed by farAspect: shadows lying on a sea, a plain), moving in time only, never with the camera [bg, rigid]. The dapple (default) is leaf light: it morphs, and at contrast < 0.3 its drift changes a few px in a hundred. stats.key.cloud says which","contrast 0.3\u20130.45, scale 200\u2013300, speed 4\u201310, far 0.5\u20130.8"],["sun.cast {casterDist, self}","48, true","FORM CASTERS: a play-plane solid painted with occ OCC_CAST (176; gfx/pixelbuf.js) keeps its own light \u2014 the key never shades it with its own body \u2014 and throws its shadow at most casterDist px: nothing more than casterDist px from a form caster is shaded by it, on the ground or on another form caster. casterDist is ONE length for every form caster of the frame, the CAP: under it each caster throws as far as its own body runs along the light (the casterThrow row), so a low prop's shadow is as long as the prop is tall and only a mass taller than the cap reaches it. keyLight() writes the cap from the elevation (48 up to 45\xB0, 28 at 60\xB0, 13 at 75\xB0, never under 12; its `caster` option sets it outright). A thing whose shadow must be longer than the cap, or lie apart from its body, leaves the per-frame cast: a thin thing held off the ground (a rail, a bar on posts) is painted occ 0 with contact shade (paint/rimbake.js bakeOcclusion), a standing mass gets its own baked cast (bakeCast with its `length` and `perByte`). For a mass with its own normals over what it shades (a hull, an envelope, a tank, a boulder); ground and ledges stay occ 255. self false = every solid is a form caster. A low sun with occ 255 masses otherwise puts each mass and everything `dist` px behind it in umbra","casterDist 12\u201364"],["sun.cast.casterThrow","1 (0 with a casterDist of your own)","px of shadow a FORM CASTER throws per px of its OWN BODY along the light, up to casterDist. The cast reads a silhouette, so the body behind the face that looks at a receiver stands for the caster's height: a bar 2 px thick throws 2 px \xD7 casterThrow, a prop 9 px tall 9 px \xD7 casterThrow, a tall mass the whole casterDist, and a rounded body a rounded shadow. An upright throws from its FOOT by the body straight above it: a pole 2 px thick under a side key throws a line as long as it is tall \xD7 casterThrow from its foot (beside its length only its thickness \xD7 casterThrow). keyLight() writes cot(elevation), 0.25 \u2026 3 (1.28 at 38\xB0, 1 at 45\xB0, 0.58 at 60\xB0; its `throw` option sets it outright). A COVER is exempt: an awning, a porch roof, a roof over an open side painted occ OCC_COVER (192; gfx/pixelbuf.js) shades everything within casterDist px down-light of it however thin it is. 0 = no such limit for any form caster, and that is what an env gets that sets casterDist itself and no casterThrow (the length it names is thrown by every form caster). Not applied with self false","0.25\u20133; 0 for the plain sweep"],["sun.cast.actorDist","\u2013 (no cap of its own)","px a MOVER throws its shadow: every px the frame drew that is not the play layer's own (a figure, a carried prop, a Batch platform). Caps the depth-offset shadow (a figure onto the wall behind it) and the cast march (a Batch solid) alike; the scene's own relief keeps shadowLength / maxDist / cast.dist. keyLight() sets it (24 px \xD7 the frame unit, less under a high key), so a low key that runs the scene's shadows long leaves a figure a short one. Needs the play layer's caster map (the renderer builds it for every scene)","12\u201332 \xD7 the frame unit"],["sun.farShadowAir","1","share of the shafts and area pools (env.areas) that still lands on a background px in FULL baked key shade (needs sun.farShadow). They are added after the key, so at 1 they lift a baked shade back to the plane's mid value [bg, rigid]","0.2\u20130.5"],["fog.keepShade","0","share of the haze taken off a background px in FULL baked key shade (needs sun.farShadow; mark door voids, deep undersides, the lee of a mass with paintKeyShade / castKeyShade): the darks of a far plane survive a daylight haze [bg, rigid]","0.4\u20130.7"],["rim {plane, minThick}","false, 10","the rim as a LIT PLANE (plane: true \u2014 ask for this one): an edge that faces the light along x is round(width \xD7 |dir.x|) px wide, one that faces it along y round(width \xD7 |dir.y|) (width default 2 here: 2 px where the edge faces the key squarely, 1 where it grazes it), and only a mass at least minThick px thick, into the mass and along the edge, takes it: posts, poles, crate lips, ropes, nets and grass keep their own colour. The foreground takes none unless fg is given (true / 'all'). solid defaults to 0.3; undithered and under the bloom threshold like the line. stats.key.rim = 3","width 2, minThick 8\u201314, gain 1\u20132.5"],["sun.farWell / farWellRange","0 / [.05,.35]","farWell > 0 WITH env.shafts: background layers get the key only where the frozen shaft haze amount passes farWellRange (the well). 0 = the key reaches every far layer. Without a shafts block the gate is off (a warning says so); a well with no visible haze = shafts.intensity 0 [bg]","0; 1 with a well"],["sun.farShadow","\u2013 (off)","key share left in a baked KEY SHADE behind the play plane: on background layers the occ byte becomes how deep a px sits in the key's shadow (paint/surface.js castKeyShade, paintKeyShade). The px keeps its relief and the fill, so the shaded part stays a form [bg, rigid]","0.1\u20130.25"],["litClamp","0.7","the brightest channel a non-emissive px reaches (the colour is scaled down whole, hue kept): keeps lit surfaces under the hot palette entries. White under a warm SUN needs 1\u20131.1, or it stops at a light grey and snaps to whatever pale entry is nearest; white under a warm LAMP is the lamp case (at 1\u20131.1 its pool sits near white and takes the ramp's own top steps)","0.42\u20130.7 lamps (on white 0.6\u20130.8); 1\u20131.1 sunlit white"],["warmCap {clamp, knee, ratio}","off (clamp .45, knee .6, ratio [1.15,1.6])","light whose r/g is in ratio stops at clamp through a shoulder",""],["emissiveGain","0.5","self-brightness of emissive pixels (albedo \xD7 emis \xD7 4 \xD7 gain)","0.25\u20131"],["gi.intensity","1","scale of the bounce / emitter light","0.6\u20131.4"],["gi.emissiveGain","1","how strongly emissive pixels light the scene","1\u20133 (small emitters need more)"],["gi.bgGain","0.3","emitters on background layers, relative",""],["gi.lightGain","0.35","addLight() disc gain",""],["gi.sky / gi.skyBelow","[0,0,0] / 1","skylight radiance and its share from below (world-space sky map)","outdoors 0.1\u20130.25; closed 0"],["gi.far","0.55","constant GI behind the play plane = sky \xD7 far [bg]",""],["gi.depthFalloff / normal / dirSign","2 / .7 / 1","GI behind the wall, normal response, direction sign",""],["gi.absorption / bounce / solidDepth / emitMin / opaqueAt / emitterOpacity / bgOpacity",".008 / 1 / 4 / .02 / .5 / .1 / 0","transport details (passes/gi.js)","solidDepth 6\u201312 in caves"],["gi.cadence / cadenceFrom / lowPool / edgeFade","2 / 0 / 1 / 0","perf knobs",""],["fog {near, far, density, start}","[.21]\xD73, [.52]\xD73, .825 (0 without a block), .46","depth fog behind the play plane only; the defaults give 24 / 48 / 70 % at z .68 / .80 / .92 [bg]","bg1 ~20\u201325 %, bg2 ~45 %, bg3 ~75 %"],["fog.hue","0","share of the material's own hue the fog colour takes on (its luma unchanged): a warm far mass in bright daylight stays warm and lighter instead of going to the fog's grey-blue [bg, rigid]","0.4\u20130.6 high-key daylight"],["fog.form","0","share of the key's MODELLING (lit facets brighter, shaded facets darker than a flat face) kept through the depth fog: the fog veils the body, the form stays [bg, rigid]","0.4\u20130.7 with relief normals behind"],["fog {heightFalloff, baseY, heightRange, mist, mistScale, mistSpeed, mistFps, emissiveCut}","0, view bottom, view height, 0, 90, 6, 10, 0","height fog, quantised mist (no drift when rigid), far emitters cut through [bg]","mist \u2264 0.05"],["shafts.enabled / mode / dir / origin","true when env.shafts is given, else off / auto / sun.dir / \u2013","god rays (parallel or radial); FROZEN per scene in scrolling scenes [bg]","parallel"],["shafts.color / intensity / gain","[1,1,1] / .75 / 1","haze colour and strength [bg]","intensity 0.3\u20131"],["shafts.sky","1","share of the haze added over SKY px (z 255). Over a painted sky the haze draws its own discs and arcs round the source: 0\u20130.2 keeps it on the far layers only [bg]","0\u20130.2 over a painted sky"],["shafts.decay / density / zNear / zFar / zFrame",".985 / 1.5 / .5 / .95 / .2","march reach and the volume's depth range [bg]","decay 0.96\u20130.99"],["shafts.occlusion / midOcclusion / softness / sourceDepth / farGain / glowWeight / skyLum",".4 / .15 / .4 / 20 / .9 / 1 / 0","volume definition [bg]",""],["shafts.source {x, y, radius, radiusY, power} / sources[\u22642]","sky.glow","bright source region; radiusY \u226B radius + power 2 = flat-topped column [bg]",""],["shafts.streak {scale|count, contrast, speed, parallax, sway, breathe}","{36, .26, 0, .1, 0, 0}","beam structure (frozen at t = 0 when rigid) [bg]","contrast \u2264 0.3"],["shafts.levels / levelTop","3 / .9","haze resolved to flat levels with binary beam edges at full res [bg]","levels 3"],["shafts.peak / peakNear / peakRange","1 / 1 / [.45,.95]","frozen-light resolve: mean vs brightest moment per layer pixel [bg]",""],["shafts.noise / motes / fps / anchor / overlay","0 / 0 / 12 / world / \u2013","dust variation along the beams, mote sparkle, beam animation steps per second (0 = continuous), what the half-res grid is locked to ('world' | 'screen'). overlay: 'far' breaks the rigid rule on purpose: only for seeing a rigid check fail [bg]",""],["bloom.enabled / threshold / knee / intensity","true / .95 / .5 / 1.6","glow source and strength","threshold 0.9\u20131.2, intensity 1\u20133"],["bloom.radius / halo / tight / emissive / sky / max / gain","10 / .1 / 1.4 / .8 / .1 / 6 / 1",'shape of the glow (a wide halo on small emitters draws a flat "soap bubble")',"radius 10, halo 0.1"],["bloom.quant / hyst / half / dither / ditherFar",".05 / .2 / 0 / 0 / 0","glow as flat levels with hysteresis (no flicker between palette steps)","quant 0.05"],["bloom.land / landGain / landMax",".85 / 4 / 1.5","share of the glow that lands on a surface as light on its material (\xD7 albedo \xD7 landGain, \u2264 landMax \xD7 the plain add): bricks round a lamp brighten in their own hue, joints stay dark. Sky, emitters: plain add. 0 = a flat veil (grey / violet discs over dark walls)","land .85; 0 only for a lens-glare look"],["bloom.glow {gain, radius, window, threshold, knee, points, step, stepDither}","{1.8, 8, 10, .02, .04, true, 0, 0}","a light's presence in the air: wide smooth halo round 'point' lights' emitters","gain \u2264 2, radius 6\u201310"],["lights.enabled / k","true / 3","analytic surface term of addLight kinds point / spark / glow / pools","k 2\u20134"],["lights.falloff / cutoff / steps",".55 / 2 / [[.635,1.1],[.32,.42],[.15,.15]]","u = e^(\u2212d / (falloff\xB7radius)) \u2192 value through steps; cut at cutoff\xB7radius",""],["lights.levels / fade","0 / .4","flat levels of the falloff (0 smooth, \u22121 three hard steps); fade end. Flat levels on a standing light = hard concentric discs","levels 0"],["lights.color / tint / tintNear","own / [1,1,1] / [1,1,1]","one colour for every point / spark light; multiplier; extra tint near the light",""],["lights.soak / shadow / free / normal / stride","28 / 6 / 3 / .3 / 2","occlusion march: soak = px a light fades over INSIDE the solid it touches; shadow = px over which it fades through OTHER solids (bigger = lighter shadows); free = px passed for free; normal = how much a surface facing the light gains (bumps, bevels, tilted blocks)","speckle: shadow 2, soak 40; figures by a lamp: shadow 12\u201316"],["lights.penumbra","0","soft occluder shadows: two more rays to the light's edges (\xB1 penumbra \xD7 distance) \u2014 the shadow of an occ 255 solid gets a half-tone band that widens away from it instead of a stepped hard wedge (3\xD7 the march cost of point / glow lights)","0.15\u20130.25 by shelves, beams, props"],["lights.shadowMin","0","least share of a point light that gets through other solids: the floor of every occluder shadow (an occ 255 figure by a lamp throws a readable shadow, not a black cone)","0.25\u20130.45"],["lights.dither / wobble / wobbleScale",".02 / .4 / 9","world-anchored dither seam and noise that bends the falloff contours (0 / 0 = the palette draws contour RINGS round every light). A dither past 0.02 stipples every lamp pool with single px: with a palette set the renderer says so once (ditherNotice); break rings with wobble and with ramps that hold the lamp-lit tones instead","dither \u2264 0.02, wobble 0.1\u20130.4"],["lights.breath / breathPeriod / arrive / budget",".02 / 4.2 / 9 / 12","slow swell of point lights; ticks to come on; lights shown in full (past it the furthest from the view centre fade: addLight({ important: true }) keeps one, the renderer names the faded ones once)","breath \u2264 0.03"],["loop","0 (off)","seamless-loop length in seconds: every time-driven period (lights.breathPeriod, shafts.streak.swayPeriod / breathePeriod) snaps to a divisor of it and every drift (fog.mistSpeed, sun.cookie.speed, shafts.streak.speed, shaft noise) stops. Time-driven fields otherwise: breath 4.2 s, sway 24 s, breathe 6.5 s","the clip length (films / GIF loops)"],["lights.spark {k, reach, lit, self, levels, dither, wobble}","{.5, 1.5, .12, .2, 3, .1, .35}","small carried light; weak on the HERO band (its carrier)","levels 3"],["lights.glow {k, reach}","{1, .6}","kind 'glow': own colour, lit scenes too",""],["lights.pool {enabled, k, reach, min, own, normal, levels, dither, wobble}","{true, 2.2, 1.8, .2, true, .55, 0, 0, = lights.wobble}","'plain' lights as pools of light in a dark scene","k 2\u20132.5"],["dark / darkGain","0 / 1","darkness of the play plane + foreground (\xD7 setDarkMap map)","0\u20130.95"],["darkAmbient","0.6","share of the fill that dims with darkness (rest = floor that keeps form)","0.6\u20130.85"],["darkFar / darkFarGain / darkFarRate","= dark / 1 / 3.5","constant darkness behind the play plane, eased per second [bg]",""],["toe","\u2013","[r,g,b] darkest lit tone (soft max) or [r,g,b,K] fading lift","K 5"],["toeAlbedo","\u2013","[gain, refLuma, low]: toe follows albedo (dark keeps form)","[0.3, 0.014, 0]"],["actorLight","\u2013","least light an actor-band pixel (HERO \u2026 ACTOR) receives","open-shade level"],["frame","\u2013","[r,g,b] or {color, z}: EVERY px nearer than z (default .18: NEAR and FORE) outputs this one flat colour \u2014 no light, bloom, dither or detail. A near layer that must show lit detail goes past z (or set z lower)","the palette's darkest ink; z .1\u2013.18"],["areas / areaGlow {color, gain, levels, spread, height}","\u2013 / {[.2,.2,.2], 1, [1,.55,.25], 1, 110}","columns of glow rising from world points, in each layer's own px [bg]",""],["areas[] {x, y, w, h, color, gain, shape, falloff, onMaterial, level}","\u2264 8; color / gain = areaGlow's, column, 1, 0, 1","one SPILL of light onto everything behind the play plane, placed in each layer's own px at the point's home camera (rigid: keep x, y fixed, e.g. a lamp's pivot, never its swinging bob). shape 'column' rises from (x, y); 'pool' is an ellipse w \xD7 h round it. gain multiplies areaGlow.gain; falloff = share kept per background band further back (wall 1, bg1 f, bg2 f\xB2, bg3 f\xB3, sky f\u2074); onMaterial = share that lands \xD7 the layer's albedo (sky px: plain); level 0..1 is held to 8 steps (a lamp that kindles) [bg]","pool w 80\u2013160; falloff 0.6\u20130.8; onMaterial 0.5\u20131"],["areaGlow.wobble","0.25","how far a layer-anchored noise bends the edge of a 'pool' spill (0 = clean ellipses) [bg, rigid]","0.15\u20130.3"],["rim {dir, width, color, gain, emissive, glow, fg}","\u2013 (off); sun.dir, 1, sun.color, 1, 0, 0, true","light from BEHIND on silhouette edges: a play-plane or foreground px whose neighbour toward the light (dir = the way the light TRAVELS, snapped to 8 ways; 1\u20134 px) is a background layer or the sky adds albedo \xD7 color \xD7 gain. emissive / glow: + that share of the neighbour's own emissive light / of the area glow there (light bleeding through). fg false = play plane only. With env.frame the flat band takes the rim too. Receivers are never behind the play plane","gain 0.4\u20131.5, width 1; glow \u2264 1"],["rim {line, solid, bloom}","false, 0.5, false","the rim as ONE UNBROKEN LINE (line: true; also on when solid or bloom is given; off by default: an env with only rim {width, color, gain} gets the plain albedo \xD7 color \xD7 gain rim): the share `solid` of it is the light's own colour whatever the albedo under it (an ink outline or a flat black frame px takes it too; albedo alone leaves a dotted edge), a rim px is never dithered by the grade, and it stops just under bloom.threshold, so gain is free of the bloom (bloom true = let it glow; a blooming rim slides its halo over the planes behind). Without line = albedo \xD7 color \xD7 gain only, dithered: a dotted edge wherever the edge px is dark. fg 'all' = a foreground px takes the rim against the play plane too (rope coils, caps of a fore frame in front of a lit deck), not only against the background. A rim for the planes BEHIND the play plane is baked: paint/rimbake.js bakeRim","solid 0.4\u20130.8; gain 1\u20133"],["fog.layers {bg1, bg2, bg3: {density, amount, color}}","\u2013 (the one fog curve)","a background band's own fog: density = fog.density for that band, or amount = its fog share 0..1 outright; color = one flat fog colour for it (else fog.near \u2192 fog.far). One haze step per plane [bg, rigid]","amount .2 / .45 / .7"],["occlusion {fill, key}","0.6, 0.3","how far a px's baked ao byte (paint/rimbake.js bakeOcclusion: contact and crevice darkening from the forms, on any plane) dims the fill and the key (and lamps). 0, 0 = the ao byte is ignored [rigid: a constant of the layer's own px]","fill 0.4\u20130.8, key 0.2\u20130.4"],["dof {focus, range, strength}","\u2013 (off); the middle of the play band, its half depth + .02, 0.6","depth of field on the play band and foreground ONLY: a px mixes toward the mean of its 3 \xD7 3 neighbours of the same scroll layer by strength \xD7 how far its z lies outside focus \xB1 range (full at 2 \xD7 range). Only out-of-focus px of the same layer are tapped: silhouettes stay crisp; background softness is baked into the layers, never blurred here","strength 0.4\u20130.8"]]);Gr=(t,e)=>t&&t.loop>0?0:e;qr=Object.freeze({lights:.02,grade:.06})});var sf,lf,cf=Ye(()=>{Er();sf=`#version 300 es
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
`,lf=`${Rn}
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
`});var k0,Ca,ba,ei,T0=Ye(()=>{Wn();cf();k0=13,Ca=k0*4,ba=1024,ei=class{constructor(e,n,r=1024){this.width=e,this.height=n,this._cap=r,this._buf=new ArrayBuffer(r*Ca),this._f=new Float32Array(this._buf),this._u=new Uint32Array(this._buf),this.count=0,this.lastCount=0,this._cx0=0,this._cy0=0,this._cx1=e,this._cy1=n,this._atlasH=256,this._atlas=new Uint8Array(ba*this._atlasH),this._entries=new WeakMap,this._shelfX=0,this._shelfY=0,this._shelfH=0,this._dirty=!0,this._warnedFull=!1,this._gl=null,this._prog=null,this._vao=null,this._vbo=null,this._tex=null,this._texH=0,this.target=null}clear(){return this.count=0,this.unclip(),this}_next(){if(this.count===this._cap){let e=this._cap*2,n=new ArrayBuffer(e*Ca);new Uint32Array(n).set(this._u),this._buf=n,this._f=new Float32Array(n),this._u=new Uint32Array(n),this._cap=e}return this.count++*k0}_put(e,n,r,a,o,s,i,l,c){let f=this._next(),u=this._f;u[f]=e,u[f+1]=n,u[f+2]=r,u[f+3]=a,u[f+4]=o,u[f+5]=s,u[f+6]=i,u[f+7]=0,u[f+8]=this._cx0,u[f+9]=this._cy0,u[f+10]=this._cx1,u[f+11]=this._cy1;let d=c<=0?0:c>=1?255:c*255+.5|0;this._u[f+12]=(l>>16&255|l&65280|(l&255)<<16|d<<24)>>>0}rect(e,n,r,a,o,s=1){r<0&&(e+=r,r=-r),a<0&&(n+=a,a=-a);let i=Math.round(e),l=Math.round(n),c=Math.round(e+r),f=Math.round(n+a);return c>i&&f>l&&s>0&&this._put(i,l,c-i,f-l,0,0,0,o,s),this}px(e,n,r,a=1){return a>0&&this._put(Math.round(e),Math.round(n),1,1,0,0,0,r,a),this}bitmap(e,n,r,a,o,s,i=1,l=1){if(!e||i<=0||n<=0||r<=0)return this;let c=this._entries.get(e);if((!c||c.w!==n||c.h!==r)&&(c=this._add(e,n,r),!c))return this;let f=l<1?1:Math.round(l);return this._put(Math.round(a),Math.round(o),n*f,r*f,c.x,c.y,f,s,i),this}clip(e,n,r,a){return this._cx0=Math.round(e),this._cy0=Math.round(n),this._cx1=Math.round(e+r),this._cy1=Math.round(n+a),this}unclip(){return this._cx0=0,this._cy0=0,this._cx1=this.width,this._cy1=this.height,this}invalidate(e){let n=this._entries.get(e);return n&&this._copy(e,n),this}_add(e,n,r){if(n>ba||e.length<n*r)return console.warn("[ui] bitmap too large or shorter than w*h \u2014 skipped"),null;for(this._shelfX+n>ba&&(this._shelfY+=this._shelfH,this._shelfX=0,this._shelfH=0);this._shelfY+r>this._atlasH;){if(this._atlasH>=4096)return this._warnedFull||(this._warnedFull=!0,console.warn("[ui] bitmap atlas is full")),null;let o=new Uint8Array(ba*this._atlasH*2);o.set(this._atlas),this._atlas=o,this._atlasH*=2,this._dirty=!0}let a={x:this._shelfX,y:this._shelfY,w:n,h:r};return this._shelfX+=n,r>this._shelfH&&(this._shelfH=r),this._entries.set(e,a),this._copy(e,a),a}_copy(e,n){let r=this._atlas;for(let o=0;o<n.h;o++){let s=(n.y+o)*ba+n.x;for(let i=0;i<n.w;i++)r[s+i]=e[o*n.w+i]?255:0}let a=this._gl;a&&this._tex&&!this._dirty&&(a.bindTexture(a.TEXTURE_2D,this._tex),a.pixelStorei(a.UNPACK_ROW_LENGTH,ba),a.pixelStorei(a.UNPACK_SKIP_PIXELS,n.x),a.pixelStorei(a.UNPACK_SKIP_ROWS,n.y),a.texSubImage2D(a.TEXTURE_2D,0,n.x,n.y,n.w,n.h,a.RED,a.UNSIGNED_BYTE,r),a.pixelStorei(a.UNPACK_ROW_LENGTH,0),a.pixelStorei(a.UNPACK_SKIP_PIXELS,0),a.pixelStorei(a.UNPACK_SKIP_ROWS,0),a.bindTexture(a.TEXTURE_2D,null))}init(e){this._gl=e,this.target=pe(e,{width:this.width,height:this.height,attachments:[{filter:e.LINEAR}]});let n=this._prog=Ee(e,sf,lf,"ui");e.useProgram(n.program),e.uniform1i(n.loc.u_atlas,0),e.uniform2f(n.loc.u_viewSize,this.width,this.height),this._vao=e.createVertexArray(),this._vbo=e.createBuffer(),e.bindVertexArray(this._vao),e.bindBuffer(e.ARRAY_BUFFER,this._vbo),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,4,e.FLOAT,!1,Ca,0),e.vertexAttribDivisor(0,1),e.enableVertexAttribArray(1),e.vertexAttribPointer(1,4,e.FLOAT,!1,Ca,16),e.vertexAttribDivisor(1,1),e.enableVertexAttribArray(2),e.vertexAttribPointer(2,4,e.FLOAT,!1,Ca,32),e.vertexAttribDivisor(2,1),e.enableVertexAttribArray(3),e.vertexAttribPointer(3,4,e.UNSIGNED_BYTE,!0,Ca,48),e.vertexAttribDivisor(3,1),e.bindVertexArray(null),e.bindBuffer(e.ARRAY_BUFFER,null),this._tex=null,this._texH=0,this._dirty=!0}_uploadAtlas(){let e=this._gl;this._tex&&this._texH!==this._atlasH&&(e.deleteTexture(this._tex),this._tex=null),this._tex?(e.bindTexture(e.TEXTURE_2D,this._tex),e.texSubImage2D(e.TEXTURE_2D,0,0,0,ba,this._atlasH,e.RED,e.UNSIGNED_BYTE,this._atlas)):(this._tex=Qe(e,{width:ba,height:this._atlasH,internalFormat:e.R8,format:e.RED,data:this._atlas}),this._texH=this._atlasH),this._dirty=!1}flush(){let e=this._gl,n=this._prog,r=this.target,a=this.count;return this.lastCount=a,!e||!n||!r||(r.bind(),e.disable(e.BLEND),e.clearColor(0,0,0,0),e.clear(e.COLOR_BUFFER_BIT),a===0)?0:(this._dirty&&this._uploadAtlas(),e.enable(e.BLEND),e.blendFunc(e.ONE,e.ONE_MINUS_SRC_ALPHA),e.useProgram(n.program),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,this._tex),e.bindVertexArray(this._vao),e.bindBuffer(e.ARRAY_BUFFER,this._vbo),e.bufferData(e.ARRAY_BUFFER,this._cap*Ca,e.STREAM_DRAW),e.bufferSubData(e.ARRAY_BUFFER,0,this._u,0,a*k0),e.drawArraysInstanced(e.TRIANGLE_STRIP,0,4,a),e.bindVertexArray(null),e.disable(e.BLEND),a)}dispose(){let e=this._gl;e&&(this.target&&this.target.dispose(),this._prog&&e.deleteProgram(this._prog.program),this._vao&&e.deleteVertexArray(this._vao),this._vbo&&e.deleteBuffer(this._vbo),this._tex&&e.deleteTexture(this._tex),this.target=null,this._prog=null,this._vao=null,this._vbo=null,this._tex=null,this._gl=null)}}});function ff(t,e,n){let r=Ee(t,je,vd,"present"),a=r.loc;t.useProgram(r.program),t.uniform1i(a.u_final,0),t.uniform1i(a.u_ui,1),t.uniform2f(a.u_bufSize,n.width,n.height),t.uniform2f(a.u_viewSize,e.width,e.height);let o=Qe(t,{width:1,height:1,data:new Uint8Array([0,0,0,0])}),s=new Float32Array(Oe*2),i=new Float32Array(Oe*2),l=new Float32Array(4),c=new Float32Array(2),f=new Float32Array([0,0,1]),u={scale:1,x:0,y:0,w:e.width,h:e.height,canvasW:0,canvasH:0,integer:!0};function d(m,x,F,b,w,E,p,h,M,y){t.disable(t.BLEND),t.useProgram(r.program),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,m),t.activeTexture(t.TEXTURE1),t.bindTexture(t.TEXTURE_2D,x||o),l[0]=w,l[1]=E,l[2]=p,l[3]=h,t.uniform4fv(a.u_view,l),t.uniform2fv(a.u_frac,b),c[0]=M,c[1]=y,t.uniform2fv(a.u_shake,c),t.uniform3fv(a.u_zoom,f),t.uniform1i(a.u_clsCount,F.count),t.uniform1i(a.u_clsWorld,F.world),t.bindVertexArray(null),t.drawArrays(t.TRIANGLES,0,3)}return{layout:u,zoom:f,setZoom(m,x=e.width/2,F=e.height/2){let b=Math.min(8,Math.max(1,Math.round(+m||1))),w=e.width/b,E=e.height/b;f[2]=b,f[0]=b>1?Math.min(Math.floor(e.width-w),Math.max(0,Math.round(x-w/2))):0,f[1]=b>1?Math.min(Math.floor(e.height-E),Math.max(0,Math.round(F-E/2))):0},render(m,x,F,b,w,E,p,h,M){let y=E>0?E:Math.floor(Math.min(b/e.width,w/e.height));y<1&&(y=Math.min(b/e.width,w/e.height));let R=Number.isInteger(y),U=Math.round(e.width*y),L=Math.round(e.height*y),$=Math.floor((b-U)/2),H=Math.floor((w-L)/2);u.scale=y,u.x=$,u.y=H,u.w=U,u.h=L,u.canvasW=b,u.canvasH=w,u.integer=R;let W=y*f[2];for(let et=0;et<F.count*2;et++){let K=h?F.frac[et]:0;s[et]=R?Math.round(K*W)/W:K}t.bindFramebuffer(t.FRAMEBUFFER,null),t.viewport(0,0,b,w),t.disable(t.SCISSOR_TEST),t.clearBufferfv(t.COLOR,0,p),t.enable(t.SCISSOR_TEST),t.scissor(Math.max(0,$),Math.max(0,w-H-L),U,L);let C=M?M[0]:0,V=M?M[1]:0;R&&(C=Math.round(C*y)/y,V=Math.round(V*y)/y),d(m,x,F,s,$,H,y,w,C,V),t.disable(t.SCISSOR_TEST)},compose(m,x,F,b){b.bind(),d(m,x,F,i,0,0,1,0,0,0)},dispose(){t.deleteProgram(r.program),t.deleteTexture(o)}}}var vd,uf=Ye(()=>{Wn();Er();Pa();vd=`${Rn}
#define MAX_CLS ${Oe}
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
`});var Rr,S0,_a,Ir=Ye(()=>{an();Jr();Jr();Rr=176,S0=192,_a=class{constructor(e,n){this.w=e|0,this.h=n|0,this.albedo=new Uint8Array(this.w*this.h*4),this.aux=new Uint8Array(this.w*this.h*4),this.zb=ln(_n.SURFACE),this.occ=0,this.emis=0,this.nx=128,this.ny=128,this.ztest=!0,this.mat=null,this.matId=0,this.ao=0,this.rejected=0,this.view=null}brush(e){return e.z!==void 0&&(this.zb=e.z>=ta?255:ln(e.z)),e.occ!==void 0&&(this.occ=e.occ&255),e.emis!==void 0&&(this.emis=e.emis&255),e.nx!==void 0&&(this.nx=Math.round(e.nx*127+128)),e.ny!==void 0&&(this.ny=Math.round(e.ny*127+128)),e.ztest!==void 0&&(this.ztest=e.ztest),e.mat!==void 0&&(this.matId=Na(e.mat)),e.ao!==void 0&&(this.ao=e.ao<0?0:e.ao>255?255:e.ao|0),(this.matId!==0||this.ao!==0)&&!this.mat&&(this.mat=new Uint8Array(this.w*this.h*2)),this}needMat(){return this.mat||(this.mat=new Uint8Array(this.w*this.h*2))}inside(e,n){return e>=0&&n>=0&&e<this.w&&n<this.h}has(e,n){return e>=0&&n>=0&&e<this.w&&n<this.h&&this.aux[(n*this.w+e)*4]!==0}zAt(e,n){return e>=0&&n>=0&&e<this.w&&n<this.h?this.aux[(n*this.w+e)*4]:0}colorAt(e,n){if(!this.inside(e,n))return 0;let r=(n*this.w+e)*4;return this.albedo[r]<<16|this.albedo[r+1]<<8|this.albedo[r+2]}isEdge(e,n,r,a){return this.has(e,n)&&!this.has(e+r,n+a)}matAt(e,n){return this.mat&&e>=0&&n>=0&&e<this.w&&n<this.h?this.mat[(n*this.w+e)*2]:0}aoAt(e,n){return this.mat&&e>=0&&n>=0&&e<this.w&&n<this.h?this.mat[(n*this.w+e)*2+1]:0}clearAbove(e,n,r=8){let a=0;for(;a<r&&!this.has(e,n-1-a);)a++;return a}put(e,n,r){if(e|=0,n|=0,e<0||n<0||e>=this.w||n>=this.h)return;let a=(n*this.w+e)*4,o=this.aux[a];if(this.ztest&&o!==0&&o<this.zb){this.rejected++;return}let s=this.albedo,i=this.aux;s[a]=r>>16&255,s[a+1]=r>>8&255,s[a+2]=r&255,s[a+3]=this.occ,i[a]=this.zb,i[a+1]=this.emis,i[a+2]=this.nx,i[a+3]=this.ny;let l=this.mat;l!==null&&(l[a>>1]=this.matId,l[(a>>1)+1]=this.ao)}tint(e,n,r){if(!this.has(e,n))return;let a=(n*this.w+e)*4;this.albedo[a]=r>>16&255,this.albedo[a+1]=r>>8&255,this.albedo[a+2]=r&255}setEmis(e,n,r){this.has(e,n)&&(this.aux[(n*this.w+e)*4+1]=r&255)}setNormal(e,n,r,a){if(!this.has(e,n))return;let o=(n*this.w+e)*4;this.aux[o+2]=Math.round(r*127+128),this.aux[o+3]=Math.round(a*127+128)}setMat(e,n,r){if(!this.has(e,n))return;let a=Na(r);a===0&&!this.mat||(this.needMat()[(n*this.w+e)*2]=a)}setAo(e,n,r,a=!1){if(!this.has(e,n))return;let o=r<0?0:r>255?255:r|0;if(o===0&&!this.mat)return;let s=this.needMat(),i=(n*this.w+e)*2+1;s[i]=a&&s[i]>o?s[i]:o}erase(e,n){if(!this.inside(e,n))return;let r=(n*this.w+e)*4;this.albedo[r]=this.albedo[r+1]=this.albedo[r+2]=this.albedo[r+3]=0,this.aux[r]=this.aux[r+1]=0,this.aux[r+2]=this.aux[r+3]=128,this.mat&&(this.mat[r>>1]=0,this.mat[(r>>1)+1]=0)}clear(){return this.albedo.fill(0),this.aux.fill(0),this.mat&&this.mat.fill(0),this}rect(e,n,r,a,o){e|=0,n|=0,r|=0,a|=0;let s=Math.max(0,e),i=Math.max(0,n),l=Math.min(this.w,e+r),c=Math.min(this.h,n+a);for(let f=i;f<c;f++)for(let u=s;u<l;u++)this.put(u,f,o);return this}hline(e,n,r,a){if(n<e){let o=e;e=n,n=o}for(let o=e|0;o<=(n|0);o++)this.put(o,r,a);return this}vline(e,n,r,a){if(r<n){let o=n;n=r,r=o}for(let o=n|0;o<=(r|0);o++)this.put(e,o,a);return this}line(e,n,r,a,o,s=1){if(!(s>=0&&s<=1024))throw new RangeError(`PixelBuf.line(x0, y0, x1, y1, color, width): width ${s} is not a px width (r.batch.line takes width, color; PixelBuf.line takes color, width)`);if(!Number.isFinite(e+n+r+a))throw new RangeError(`PixelBuf.line: endpoint not a finite number (${e}, ${n}) \u2192 (${r}, ${a})`);if(s>1.5)return this.capsule(e,n,r,a,s/2,s/2,o);e=Math.round(e),n=Math.round(n),r=Math.round(r),a=Math.round(a);let i=Math.abs(r-e),l=-Math.abs(a-n),c=e<r?1:-1,f=n<a?1:-1,u=i+l;for(;this.put(e,n,o),!(e===r&&n===a);){let d=2*u;d>=l&&(u+=l,e+=c),d<=i&&(u+=i,n+=f)}return this}disc(e,n,r,a){return this.ellipse(e,n,r,r,a)}ellipse(e,n,r,a,o){if(r<=0||a<=0)return this;if(!(r<=4096&&a<=4096))throw new RangeError(`PixelBuf.ellipse: radius ${Math.max(r,a)} (a colour passed as a size?)`);let s=Math.max(0,Math.floor(e-r)),i=Math.min(this.w-1,Math.ceil(e+r)),l=Math.max(0,Math.floor(n-a)),c=Math.min(this.h-1,Math.ceil(n+a));for(let f=l;f<=c;f++)for(let u=s;u<=i;u++){let d=(u+.5-e)/r,m=(f+.5-n)/a;d*d+m*m<=1&&this.put(u,f,o)}return this}ellipseRot(e,n,r,a,o,s){if(r<=0||a<=0)return this;let i=Math.cos(o),l=Math.sin(o);if(!(r<=4096&&a<=4096))throw new RangeError(`PixelBuf.ellipseRot: radius ${Math.max(r,a)} (a colour passed as a size?)`);let c=Math.sqrt(r*r*i*i+a*a*l*l),f=Math.sqrt(r*r*l*l+a*a*i*i),u=Math.max(0,Math.floor(n-f)),d=Math.min(this.h-1,Math.ceil(n+f)),m=Math.max(0,Math.floor(e-c)),x=Math.min(this.w-1,Math.ceil(e+c));for(let F=u;F<=d;F++)for(let b=m;b<=x;b++){let w=b+.5-e,E=F+.5-n,p=(w*i+E*l)/r,h=(-w*l+E*i)/a;p*p+h*h<=1&&this.put(b,F,s)}return this}paintRotated(e,n,r,a,o,s){let i=Math.cos(r),l=Math.sin(r),c=Math.abs(a*i)+Math.abs(o*l),f=Math.abs(a*l)+Math.abs(o*i),u=Math.max(0,Math.floor(e-c)),d=Math.min(this.w-1,Math.ceil(e+c)),m=Math.max(0,Math.floor(n-f)),x=Math.min(this.h-1,Math.ceil(n+f));for(let F=m;F<=x;F++)for(let b=u;b<=d;b++){let w=b+.5-e,E=F+.5-n,p=w*i+E*l,h=-w*l+E*i;if(p<-a||p>a||h<-o||h>o)continue;let M=s(p,h,b,F);M>=0&&this.put(b,F,M)}return this}capsule(e,n,r,a,o,s,i){let l=Math.max(o,s);if(!(l<=4096))throw new RangeError(`PixelBuf.capsule: radius ${l} (a colour passed as a size?)`);let c=Math.max(0,Math.floor(Math.min(e,r)-l)),f=Math.min(this.w-1,Math.ceil(Math.max(e,r)+l)),u=Math.max(0,Math.floor(Math.min(n,a)-l)),d=Math.min(this.h-1,Math.ceil(Math.max(n,a)+l)),m=r-e,x=a-n,F=m*m+x*x||1e-6;for(let b=u;b<=d;b++)for(let w=c;w<=f;w++){let E=w+.5-e,p=b+.5-n,h=(E*m+p*x)/F;h=h<0?0:h>1?1:h;let M=E-m*h,y=p-x*h,R=o+(s-o)*h;M*M+y*y<=R*R&&this.put(w,b,i)}return this}poly(e,n){let r=e.length;if(r<3)return this;let a=1/0,o=-1/0;for(let c of e)c[1]<a&&(a=c[1]),c[1]>o&&(o=c[1]);let s=Math.max(0,Math.floor(a)),i=Math.min(this.h-1,Math.ceil(o)),l=[];for(let c=s;c<=i;c++){let f=c+.5;l.length=0;for(let u=0,d=r-1;u<r;d=u++){let m=e[u][1],x=e[d][1];(m<=f&&x>f||x<=f&&m>f)&&l.push(e[u][0]+(f-m)/(x-m)*(e[d][0]-e[u][0]))}l.sort((u,d)=>u-d);for(let u=0;u+1<l.length;u+=2){let d=Math.ceil(l[u]-.5),m=Math.floor(l[u+1]-.5);for(let x=d;x<=m;x++)this.put(x,c,n)}}return this}tri(e,n,r,a,o,s,i){return this.poly([[e,n],[r,a],[o,s]],i)}strip(e,n,r){let a=e.length;for(let o=0;o+1<a;o++){let s=o/(a-1),i=(o+1)/(a-1),l=typeof n=="function"?n(s):n,c=typeof n=="function"?n(i):n,f=typeof r=="function"?r(s,e[o][0],e[o][1]):r;l<=1.5&&c<=1.5?this.line(e[o][0],e[o][1],e[o+1][0],e[o+1][1],f,1):this.capsule(e[o][0],e[o][1],e[o+1][0],e[o+1][1],l/2,c/2,f)}return this}paintRect(e,n,r,a,o){let s=Math.max(0,e|0),i=Math.max(0,n|0),l=Math.min(this.w,e+r|0),c=Math.min(this.h,n+a|0);for(let f=i;f<c;f++)for(let u=s;u<l;u++){let d=o(u,f);d>=0&&this.put(u,f,d)}return this}recolorRect(e,n,r,a,o){let s=Math.max(0,e|0),i=Math.max(0,n|0),l=Math.min(this.w,e+r|0),c=Math.min(this.h,n+a|0),f=this.albedo,u=this.aux,d=this.w;for(let m=i;m<c;m++)for(let x=s;x<l;x++){let F=(m*d+x)*4;if(u[F]===0)continue;let b=o(x,m,f[F]<<16|f[F+1]<<8|f[F+2]);b>=0&&(f[F]=b>>16&255,f[F+1]=b>>8&255,f[F+2]=b&255)}return this}computeNormals(e,n,r,a,o=2,s=10){let i=Math.max(0,e|0),l=Math.max(0,n|0),c=Math.min(this.w,e+r|0),f=Math.min(this.h,n+a|0),u=this.aux,d=this.w,m=this.h;for(let x=l;x<f;x++)for(let F=i;F<c;F++){let b=(x*d+F)*4,w=u[b];if(w===0)continue;let E=0,p=0;for(let M=-o;M<=o;M++)for(let y=-o;y<=o;y++){if(y===0&&M===0)continue;let R=F+y,U=x+M,L=!0;if(R>=0&&U>=0&&R<d&&U<m){let $=u[(U*d+R)*4];L=$===0||$>w+s}if(L){let $=1/Math.hypot(y,M);E+=y*$*$,p+=M*$*$}}let h=Math.hypot(E,p);if(h>1e-4){let M=Math.min(1,h/o)/h;u[b+2]=Math.round(E*M*127+128),u[b+3]=Math.round(p*M*127+128)}}return this}blit(e,n,r,a={}){let o=!!a.flipX,s=a.zShift|0,i=e.mat,l=i?this.needMat():this.mat;for(let c=0;c<e.h;c++){let f=c+r;if(!(f<0||f>=this.h))for(let u=0;u<e.w;u++){let d=(o?e.w-1-u:u)+n;if(d<0||d>=this.w)continue;let m=(c*e.w+u)*4,x=e.aux[m];if(x===0)continue;let F=Math.max(1,Math.min(255,x+s)),b=(f*this.w+d)*4,w=this.aux[b];w!==0&&w<F||(this.albedo[b]=e.albedo[m],this.albedo[b+1]=e.albedo[m+1],this.albedo[b+2]=e.albedo[m+2],this.albedo[b+3]=e.albedo[m+3],this.aux[b]=F,this.aux[b+1]=e.aux[m+1],this.aux[b+2]=o?256-e.aux[m+2]:e.aux[m+2],this.aux[b+3]=e.aux[m+3],l&&(l[b>>1]=i?i[m>>1]:0,l[(b>>1)+1]=i?i[(m>>1)+1]:0))}}return this}toLayer(e,n,r=[1,1],a=0,o=0){let s={name:e,z:n,parallax:r,x:a,y:o,width:this.w,height:this.h,albedo:this.albedo,aux:this.aux};return this.mat&&(s.mat=this.mat),s}}});function mf(t,e,n,r,a,o,s,i,l,c){if(r=Math.max(0,r|0),a=Math.max(0,a|0),o=Math.min(e,o|0),s=Math.min(n,s|0),o<=r||s<=a)return 0;let f=Rr-24,u=Rr+24,d=0;for(let m=a;m<s;m++)for(let x=r,F=(m*e+r)*2+1;x<o;x++,F+=2)t[F]<128&&(t[F]=0);for(let m=0;m<2;m++){let x=m===0,F=x?a:r,b=x?s:o,w=Math.max(0,(x?r:a)-i-1),E=Math.min(x?e:n,(x?o:s)+i+1),p=x?r:a,h=x?o:s,M=x?2:2*e;for(let y=F;y<b;y++){let R=-1,U=0;for(let L=w,$=x?(y*e+w)*2:(w*e+y)*2;L<E;L++,$+=M){let H=t[$+1];if(H<128)continue;let W=t[$],C=H>=f&&H<=u&&W>=l&&W<=c;if(C&&R>=0&&L-R>1&&L-R-1<=i)for(let V=Math.max(R+1,p),et=$-(L-V)*M;V<L&&V<h;V++,et+=M){let K=t[et];t[et+1]!==ri&&Math.abs(K-W)<=df&&Math.abs(K-U)<=df&&(t[et+1]=ri,d++)}C?(R=L,U=W):R=-1}}}return d}function yf(t){let e=Math.min(1,Math.max(0,t))*10,n=Math.min(9,Math.floor(e));return z0[n]+(z0[n+1]-z0[n])*(e-n)}function R0(t,e,n){let r=Ze(n.viewWidth||n.width-2,n.viewHeight||n.height-2),a=n.depth||un,o=zd(a),s=ns(a),i=pf(r),l=Td(r),c=Math.ceil((a.playMin-.004)*255),f=Math.floor((a.playMax+.02)*255),u=a.bgStart-.02,d=a.bgStart+.01,m=[a.Z.WALL+.015,a.bgStart],x=pe(t,{width:n.width,height:n.height,attachments:[{filter:t.NEAREST}]}),F=pe(t,{width:n.width,height:n.height,attachments:[{internalFormat:t.RG8,format:t.RG,type:t.UNSIGNED_BYTE,filter:t.NEAREST}]}),b=Ee(t,je,Ld(o,i),"sun.dilate"),w=Ee(t,je,Fd(o,i),"sun.mapDilate"),E={},p="high",h={internalFormat:t.RG8,format:t.RG,type:t.UNSIGNED_BYTE,filter:t.NEAREST},M=Math.min(e&&e.maxTextureSize||4096,8192),y=null,R=null,U=0,L=0,$=0,H=0,W=!1,C=NaN,V=NaN,et=16,K=new Int32Array(et*4),nt=0,X=new Int32Array([0,0,-1,-1]),_=Qe(t,{width:1,height:1,data:new Uint8Array([0,0]),...h}),v={u_gAlbedo:{tex:null,unit:0},u_gAux:{tex:null,unit:1},u_mapOcc:{tex:_,unit:2},u_mapRect:X,u_toLight:new Float32Array(2)},A={u_map:{tex:null,unit:0},u_toLight:v.u_toLight},I={u_gAux:{tex:null,unit:0},u_occ:{tex:F.tex[0],unit:1},u_map:{tex:_,unit:2},u_mapOcc:{tex:_,unit:3},u_mapRect:X,u_camera:new Float32Array(2),u_toLight:v.u_toLight,u_shadow:new Float32Array(4),u_range:new Float32Array(4),u_strength:1,u_clampZ:a.Z.HERO,u_cookie:new Float32Array(4),u_drift:new Float32Array(4),u_cast:new Float32Array(4),u_soak:new Float32Array(2),u_castFar:new Float32Array(3),u_castTop:192,u_form:new Float32Array(2),u_formRun:hf,u_actor:1e4,u_cloud:new Float32Array(4),u_clsScroll:new Int32Array(Oe*2),u_clsPar:new Float32Array(Oe*2).fill(1),u_clsZ:new Float32Array(Oe).fill(-10),u_clsWorld:0,u_clsSky:-1,u_clsCount:1},Q=new Float32Array(Oe).fill(-10),D=new Float32Array(Oe*2).fill(1),P=new Int32Array(Oe*2),Z=k=>{let z=k in E0?k:"high";return E[z]||(E[z]=Ee(t,je,Rd(E0[z],z==="low"?1:2,a,i),"sun."+z))};return Z(p),{render(k){let z=k.env||{},O=z.sun||{},B=O.cookie||{},at=O.cast||Id;if(t.disable(t.BLEND),t.disable(t.DEPTH_TEST),t.disable(t.SCISSOR_TEST),t.disable(t.CULL_FACE),t.disable(t.STENCIL_TEST),t.colorMask(!0,!0,!0,!0),O.enabled===!1||!k.gAux)return x.bind(),t.clearColor(1,1,1,1),t.clear(t.COLOR_BUFFER_BIT),t.bindFramebuffer(t.FRAMEBUFFER,null),x.tex[0];let xt=O.dir||Dd,At=+xt[0]||0,Ft=+xt[1]||0,Rt=Math.hypot(At,Ft);Rt<1e-6?(At=0,Ft=1):(At/=Rt,Ft/=Rt),I.u_toLight[0]=-At,I.u_toLight[1]=-Ft;let bt=k.camera;I.u_camera[0]=bt?Math.floor(bt.x):0,I.u_camera[1]=bt?Math.floor(bt.y):0;let it=Ge(O.shadowLength,90*r),St=O.farFade||m;I.u_shadow[0]=it,I.u_shadow[1]=Ge(O.bias,.012),I.u_shadow[2]=Ge(O.slack,.75),I.u_shadow[3]=Math.max(0,Ge(O.softness,.5)),I.u_range[0]=Ge(O.maxDist,48*r),I.u_range[1]=Ge(O.casterMin,.24),I.u_range[2]=Math.min(Ge(St[0],m[0]),u),I.u_range[3]=Math.min(Math.max(Ge(St[1],m[1]),I.u_range[2]+.001),d),I.u_clampZ=Ge(O.casterClamp,a.Z.HERO),I.u_strength=it>0?Math.min(1,Math.max(0,Ge(O.shadowStrength,1))):0;let rt=at.enabled!==!1&&!!k.gAlbedo,Tt=at.soak||Od;I.u_cast[0]=rt?Math.min(xf*i,Math.max(0,Ge(at.dist,160*r))):0,I.u_cast[1]=Math.min(1,Math.max(0,Ge(at.floor,.2))),I.u_cast[2]=Math.max(0,Ge(at.spread,.06)),I.u_cast[3]=Math.min(1,Math.max(0,Ge(B.far,0))),I.u_soak[0]=Math.max(0,Ge(Tt[0],2.5)),I.u_soak[1]=Math.max(I.u_soak[0],Ge(Tt[1],6));let _t=at.near||Nd;I.u_castFar[0]=Math.min(1,Math.max(I.u_cast[1],Ge(at.floorFar,.55))),I.u_castFar[1]=Math.max(0,Ge(_t[0],40*r)),I.u_castFar[2]=Math.max(I.u_castFar[1],Ge(_t[1],88*r)),I.u_castTop=Math.max(0,Math.min(I.u_cast[0],Ge(at.topDist,I.u_cast[0]))),I.u_form[0]=Math.max(0,Math.min(I.u_cast[0],Ge(at.casterDist,48*r))),I.u_form[1]=at.self===!1?1:0,I.u_formRun=Math.max(0,Ge(at.casterThrow,typeof at.casterDist=="number"?0:hf)),I.u_actor=Math.max(0,Ge(at.actorDist,1e4));let Mt=Math.max(4,Ge(B.scale,140*r)),Nt=Math.min(.98,Math.max(.02,Ge(B.coverage,.55))),jt=Ge(B.fps,12),oe=+k.time||0,q=jt>0?Math.floor(oe*jt)/jt:oe,ut=B.wind||Pd,Et=Math.hypot(ut[0],ut[1])||1,pt=Gr(z,Ge(B.speed,0))*q/Mt;I.u_cookie[0]=1/Mt,I.u_cookie[1]=Math.min(1,Math.max(0,Ge(B.contrast,0))),I.u_cookie[2]=.5+(.5-Nt)*.55,I.u_cookie[3]=.004+.03*Math.max(0,Ge(B.softness,.5)),I.u_drift[0]=-(ut[0]/Et)*pt,I.u_drift[1]=-(ut[1]/Et)*pt,I.u_drift[2]=ut[1]/Et*pt*.6+11.3,I.u_drift[3]=-(ut[0]/Et)*pt*.45+4.7;let ft=B.kind==="cloud";if(I.u_cloud[0]=ft?1:0,ft){let Dt=Gr(z,Ge(B.speed,0))*oe;I.u_cookie[2]=yf(Nt),I.u_cloud[1]=Math.min(8,Math.max(.25,Ge(B.aspect,1.5))),I.u_cloud[2]=Math.min(8,Math.max(.25,Ge(B.farAspect,3))),I.u_cloud[3]=.03*Math.max(0,Ge(B.softness,.5)),I.u_drift[0]=ut[0]/Et*Dt,I.u_drift[1]=ut[1]/Et*Dt;let Y=k.cls;Y?(I.u_clsScroll=Y.scroll,I.u_clsPar=Y.par,I.u_clsZ=Y.z,I.u_clsWorld=Y.world,I.u_clsSky=Y.sky,I.u_clsCount=Y.count):(P[0]=I.u_camera[0]-1,P[1]=I.u_camera[1]-1,I.u_clsScroll=P,I.u_clsPar=D,I.u_clsZ=Q,I.u_clsWorld=0,I.u_clsSky=-1,I.u_clsCount=1)}let wt=!!y&&!!R;if(wt&&R&&(W||C!==I.u_toLight[0]||V!==I.u_toLight[1]))W=!1,nt=0,C=I.u_toLight[0],V=I.u_toLight[1],A.u_map.tex=y,R.bind(),w.use(),w.set(A),Re(t);else if(wt&&R&&nt>0){A.u_map.tex=y,R.bind(),w.use(),w.set(A),t.enable(t.SCISSOR_TEST);for(let Dt=0;Dt<nt;Dt++){let Y=Math.max(0,K[Dt*4]-i),Lt=Math.max(0,K[Dt*4+1]-i),ot=Math.min(U,K[Dt*4]+K[Dt*4+2]+i),G=Math.min(L,K[Dt*4+1]+K[Dt*4+3]+i);ot<=Y||G<=Lt||(t.scissor(Y,Lt,ot-Y,G-Lt),Re(t))}t.disable(t.SCISSOR_TEST),nt=0}X[0]=I.u_camera[0]-1-$,X[1]=I.u_camera[1]-1-H,X[2]=wt?U-1:-1,X[3]=wt?L-1:-1;let gt=wt&&R?R.tex[0]:_;I.u_cast[0]>.5&&(v.u_gAlbedo.tex=k.gAlbedo,v.u_gAux.tex=k.gAux,v.u_mapOcc.tex=gt,F.bind(),b.use(),b.set(v),Re(t)),I.u_gAux.tex=k.gAux,I.u_map.tex=wt?y:_,I.u_mapOcc.tex=gt,x.bind();let Ot=Z(k.quality||p);return Ot.use(),Ot.set(I),Re(t),t.activeTexture(t.TEXTURE3),t.bindTexture(t.TEXTURE_2D,null),t.activeTexture(t.TEXTURE2),t.bindTexture(t.TEXTURE_2D,null),t.activeTexture(t.TEXTURE1),t.bindTexture(t.TEXTURE_2D,null),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,null),t.bindFramebuffer(t.FRAMEBUFFER,null),x.tex[0]},setCasterMap(k,z=0,O=0,B=0,at=0){return!k||!(z>0&&O>0)||z>M||O>M||k.length<z*O*2?(y&&t.deleteTexture(y),R&&R.dispose(),y=null,R=null,U=L=0,!1):(mf(k,z,O,0,0,z,O,l,c,f),t.pixelStorei(t.UNPACK_ALIGNMENT,1),!y||!R||z!==U||O!==L?(y&&t.deleteTexture(y),R&&R.dispose(),y=Qe(t,{width:z,height:O,data:k,...h}),R=pe(t,{width:z,height:O,attachments:[h]}),U=z,L=O):(t.bindTexture(t.TEXTURE_2D,y),t.texSubImage2D(t.TEXTURE_2D,0,0,0,z,O,t.RG,t.UNSIGNED_BYTE,k)),t.pixelStorei(t.UNPACK_ALIGNMENT,4),t.bindTexture(t.TEXTURE_2D,null),t.bindFramebuffer(t.FRAMEBUFFER,null),$=B|0,H=at|0,W=!0,!0)},updateCasterMap(k,z,O,B,at,xt){if(!y||!R||z!==U||!k||k.length<U*L*2)return!1;if(Math.min(U,(O|0)+(at|0))<=Math.max(0,O|0)||Math.min(L,(B|0)+(xt|0))<=Math.max(0,B|0))return!0;let At=Math.max(0,(O|0)-l),Ft=Math.max(0,(B|0)-l),Rt=Math.min(U,(O|0)+(at|0)+l),bt=Math.min(L,(B|0)+(xt|0)+l);return mf(k,U,L,At,Ft,Rt,bt,l,c,f),t.bindTexture(t.TEXTURE_2D,y),t.pixelStorei(t.UNPACK_ALIGNMENT,1),t.pixelStorei(t.UNPACK_ROW_LENGTH,U),t.pixelStorei(t.UNPACK_SKIP_PIXELS,At),t.pixelStorei(t.UNPACK_SKIP_ROWS,Ft),t.texSubImage2D(t.TEXTURE_2D,0,At,Ft,Rt-At,bt-Ft,t.RG,t.UNSIGNED_BYTE,k),t.pixelStorei(t.UNPACK_ROW_LENGTH,0),t.pixelStorei(t.UNPACK_SKIP_PIXELS,0),t.pixelStorei(t.UNPACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_ALIGNMENT,4),t.bindTexture(t.TEXTURE_2D,null),nt>=et?W=!0:(K[nt*4]=At,K[nt*4+1]=Ft,K[nt*4+2]=Rt-At,K[nt*4+3]=bt-Ft,nt++),!0},objZByte:s,get hasCasterMap(){return!!y},setQuality(k){p=k in E0?k:"high",Z(p)},get occluderTexture(){return F.tex[0]},dispose(){x.dispose(),F.dispose(),y&&t.deleteTexture(y),R&&R.dispose(),t.deleteTexture(_),t.deleteProgram(b.program),t.deleteProgram(w.program);for(let k in E)t.deleteProgram(E[k].program)}}}var E0,pf,xf,ni,hf,ns,Ad,or,kd,L0,ri,df,Td,Sd,z0,F0,Ed,zd,Fd,Ld,Rd,Id,Od,Nd,Dd,Pd,Ge,I0=Ye(()=>{Wn();an();ga();ee();Ir();Er();Pa();E0={high:16,med:12,low:8},pf=t=>Math.min(16,Math.max(4,Math.round(8*t))),xf=24,ni=16,hf=1,ns=t=>Math.round(t.Z.SURFACE*255)+1,Ad=ns(un),or=t=>Number.isInteger(t)?t.toFixed(1):String(t),kd=(Rr-24)/255,L0=(Rr+24)/255,ri=64,df=8,Td=t=>Math.min(48,Math.max(6,Math.round(24*t)));Sd=(Rr+S0)/2/255,z0=[.95,.688,.627,.579,.537,.497,.458,.416,.369,.308,.06];F0=t=>`(${t} > ${or((ri-24)/255)} && ${t} < ${or((ri+24)/255)})`,Ed=`
float parallaxOf(float z) { return PARALLAX_OF(z); }`,zd=t=>`z >= ${or(t.playMin-.004)} && z <= ${or(t.playMax+.02)}`,Fd=(t,e)=>`#version 300 es
precision highp float; precision highp int; precision highp sampler2D;
uniform sampler2D u_map;     // world px: r = z byte, g = occluder opacity (${ri} / 255: a slot)
uniform vec2 u_toLight;
out vec4 o_color;
// x = what casts at q (a solid's opacity; a slot as a form caster), y = what is there (a solid's opacity, the slot mark, 0)
vec2 castAt(ivec2 q) {
  vec2 t = texelFetch(u_map, q, 0).rg;
  float z = t.r;
  if (t.g >= 0.5) { float a = (${t}) ? t.g : 0.0; return vec2(a, a); }
  return ${F0("t.g")} ? vec2(${or(Rr/255)}, t.g) : vec2(0.0);
}
void main() {
  ivec2 ip = ivec2(gl_FragCoord.xy), hi = textureSize(u_map, 0) - 1;
  vec2 own = castAt(ip);
  float m = own.x;
  for (int j = 1; j < ${e}; j++) {
    if (m > ${or(L0)}) break;
    m = max(m, castAt(clamp(ip + ivec2(floor(u_toLight * float(j) + 0.5)), ivec2(0), hi)).x);
  }
  o_color = vec4(m, own.y, 0.0, 1.0);
}`,Ld=(t,e)=>`#version 300 es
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
    if (m > ${or(L0)}) break;
    m = max(m, solidAt(ip + ivec2(floor(u_toLight * float(j) + 0.5)), hi));
  }
  o_color = vec4(m, own, 0.0, 1.0);
}`,Rd=(t,e,n,r)=>`#version 300 es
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

${Ed}
${ea}
uniform ivec2 u_clsScroll[MAX_CLS];   // per scroll class: layer px = buffer px + scroll
uniform vec2  u_clsPar[MAX_CLS];      // per scroll class: parallax
// a solid of the masks that keeps its own light (the OCC_CAST band of occluder opacity, or every solid)
bool isForm(float v) { return v > 0.5 && (u_form.y > 0.5 || (v > ${or(kd)} && v < ${or(L0)})); }
// the BODY of a form caster: its solid px, and the marks painted on it (the mask's slots: no solids, yet part of it)
bool isBody(float v) { return isForm(v) || ${F0("v")}; }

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
  for (int j = 0; j < ${r}; j++) { float v = occAt(q + ivec2(floor(u_toLight * float(j) + 0.5)), hi).y; if (v > 0.5 || ${F0("v")}) return float(j); }
  return float(${r-1});
}

// Does the FORM CASTER a march sample saw at q (dilated: its face is aheadTo px on) shade a receiver t px from q?
// Only within u_form.x px of its face, and (unless it is a cover) only as far as its own body runs along the light \xD7
// u_formRun: the body must go on for (distance / u_formRun) px behind that face, or, where the face is the body's
// foot, straight above it. Looked at px by px up to ${ni} px, in ${ni} even
// steps past that (a slot narrower than a step does not end a long body).
bool formHit(ivec2 q, ivec2 hi, float t) {
  float a = aheadTo(q, hi), d = t + a;
  if (d > u_form.x) return false;
  if (u_formRun <= 0.0 || u_form.y > 0.5) return true;
  if (occAt(q + ivec2(floor(u_toLight * a + 0.5)), hi).y > ${or(Sd)}) return true;   // a cover: the plain sweep
  float need = d / u_formRun;
  if (need <= 1.0) return true;
  float st = max(1.0, ceil(need / ${or(ni)}));
  bool along = true;
  for (int j = 1; j <= ${ni}; j++) {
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
  for (int j = 1; j <= ${ni}; j++) {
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
  for (int i = 0; i < ${xf}; i++) {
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
  bool castOn = u_cast.x > 0.5 && z >= u_range.y && z <= ${or(n.Z.WALL+.04)};      // wall relief included
  // a slab's own face: a solid the frame drew, or the scene's solid when this pixel IS the scene's pixel (an actor
  // standing in front of a solid is a free receiver)
  bool solid = castOn && texelFetch(u_occ, ip, 0).g > 0.5;
  if (castOn && !solid && u_mapRect.z >= 0) {
    ivec2 rq = clamp(ip + u_mapRect.xy, ivec2(0), u_mapRect.zw);
    float rz = texelFetch(u_map, rq, 0).r;
    // (an object-owned solid is stamped with its own z byte: whatever the frame drew there is that object's face)
    solid = texelFetch(u_mapOcc, rq, 0).g > 0.5 && (abs(rz - z) < 0.003 || abs(rz * 255.0 - ${or(ns(n))}) < 0.5);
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
      vec2 cp = lp + u_toLight * (z - ${or(n.Z.SURFACE)}) * u_shadow.x;
      ck = mix(1.0, cookie(cp), ckAmt);
    }
  }
  o_color = vec4(lit * ck, lit, ck, 1.0);
}`;Id=Object.freeze({}),Od=[2.5,6],Nd=[40,88],Dd=[.35,.94],Pd=[1,.25],Ge=(t,e)=>typeof t=="number"&&Number.isFinite(t)?t:e});function Mf(t){return`#version 300 es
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
`}var wf,gf,bf,_f,vf,Af,kf,Tf,Sf,Ef,O0,zf,Ff,Lf,uo,Rf,If,Of=Ye(()=>{wf=`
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
`,gf=`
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
`,bf=`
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
`,_f=`
uniform sampler2D u_surf;
uniform sampler2D u_vol;
out uvec4 o_seed;
void main() {
  ivec2 p = ivec2(gl_FragCoord.xy);
  bool solid = texelFetch(u_surf, p, 0).a >= 0.5;
  bool emit = abs(texelFetch(u_vol, p, 0).a) > ALPHA_MIN;
  o_seed = uvec4(solid ? 0x80u : 0u, 0u, emit ? 64u : 0u, 64u);
}
`,vf=`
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
`,Af=`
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
${wf}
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
`,Tf=`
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
`,Sf=`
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
`,Ef=`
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
`,O0=`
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
`,zf=`
${O0}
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
`,Ff=`
${O0}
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
`,Lf=`
${O0}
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
${wf}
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
`,uo=32,Rf=`
uniform sampler2D u_fieldL;   // half-res field (g = distance to solid in cells / DMAX)
uniform vec2 u_par;
uniform vec2 u_invLow;
uniform int u_n;
uniform vec4 u_lpos[${uo}];     // x, y (buffer px), radius, intensity \xB7 lightGain
uniform vec3 u_lcol[${uo}];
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
`,If=`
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
`});function as(t,e,n,r={}){let a=Math.max(16,n.width|0),o=Math.max(16,n.height|0),s=!!e.floatTargets,i={...Tr(t,e),filter:t.LINEAR},l={internalFormat:t.RGBA8UI,format:t.RGBA_INTEGER,type:t.UNSIGNED_BYTE},c=Mf(s),f=s?`#define DIR
`:"",u=r.cellPx===2?2:1,d=u===2?`#define COV
`:"",m=0,x=a,F=o,b=1,w={};function E(j,yt,It="",Bt="scene"){let Xt=w[j];if(Xt)return Xt;Xt=Ee(t,je,c+It+yt,"gi."+j),Xt.use();for(let re in Je)Xt.loc[re]!=null&&t.uniform1i(Xt.loc[re],Je[re]);return Xt.sizeInt=/uniform ivec2 u_size/.test(yt),Xt.space=Bt,Xt.sizeEpoch=0,w[j]=Xt,Xt}function p(j){if(j.use(),j.sizeEpoch===b)return;j.sizeEpoch=b;let yt=j.space==="buf"?a:x,It=j.space==="buf"?o:F;j.loc.u_size!=null&&(j.sizeInt?t.uniform2i(j.loc.u_size,yt,It):t.uniform2f(j.loc.u_size,yt,It)),j.loc.u_invSize!=null&&t.uniform2f(j.loc.u_invSize,1/yt,1/It)}function h(j,yt){t.activeTexture(t.TEXTURE0+j),t.bindTexture(t.TEXTURE_2D,yt)}let M={internalFormat:t.RG16F,format:t.RG,type:t.HALF_FLOAT,filter:t.LINEAR},y=pe(t,{width:a,height:o,attachments:s?[i,M]:[i]}),R=Qe(t,{width:1,height:1,data:new Uint8Array([128,128,128,255])}),U=Math.ceil(a/2)+1,L=Math.ceil(o/2)+1,$=null,H=null,W=null,C=E("prep",gf,d),V=E("seed",_f),et=E("jfa",Sf),K=E("dist",Ef);function nt(){return $||($={prep:pe(t,{width:x,height:F,attachments:[i,i]}),vol2:null,jfa:[pe(t,{width:x,height:F,attachments:[l]}),pe(t,{width:x,height:F,attachments:[l]})],field:pe(t,{width:x,height:F,attachments:[{filter:t.LINEAR}]})},Y++,gt="",be.live.includes("shared")||be.live.push("shared"),$)}function X(){$&&($.prep.dispose(),$.vol2&&$.vol2.dispose(),$.jfa[0].dispose(),$.jfa[1].dispose(),$.field.dispose(),$=null,gt="")}let _={},v={},A={};function I(j){return A[j]||(A[j]=v[j]||{...N0[j],...r.tiers&&r.tiers[j]})}function Q(j){return _[j]||D(j)}function D(j){let yt=I(j),It=Ht=>yt.sp&&yt.sp[Ht]>0?yt.sp[Ht]|0:yt.s0*(1<<Ht),Bt=yt.altFrom!=null?Math.max(1,yt.altFrom|0):99,Xt=String(yt.fix),re=Xt==="bilinear"?0:/^bilinear:\d+$/.test(Xt)?+Xt.slice(9):99,ne=/^bilinear<\d+$/.test(Xt)?+Xt.slice(9):0,fe=Ht=>Ht>=re||Ht<ne,Ct=Ht=>yt.L0*(Math.pow(4,Ht+1)-1)/3,Ce=Ht=>yt.overlap*It(Ht+1),te=[];for(let Ht=0;Ht<yt.n;Ht++){let kt=It(Ht),xe=1<<Ht,Gt=Ht===yt.n-1,en=kt===1?a:Math.ceil(a/kt)+1,gn=kt===1?o:Math.ceil(o/kt)+1,Dn=Ht<=1&&s,Xn=Ht===0&&s&&yt.n>1,hn=fe(Ht)&&!Gt,yn=Ht>0&&fe(Ht-1),on="casc"+(Gt?"T":"")+(Dn?"D":"")+(Xn?"U":"")+(hn?"B":"");te.push({c:Ht,s:kt,T:xe,nx:en,ny:gn,top:Gt,tw:en*xe,th:gn*xe,shift:kt===1?0:-.5,maxReloc:kt===1?0:.75*kt,t0:Ht===0?0:Ct(Ht-1),tB:Ct(Ht),t1:Gt?1e9:Ct(Ht)+Ce(Ht),bfix:hn,winA:Ht===0||yn?[-1e6,1]:[Ct(Ht-1),1/Ce(Ht-1)],winB:Gt||hn?[1e9,1]:[Ct(Ht),1/Ce(Ht)],angStep:Math.PI*2/Math.pow(4,Ht+1),rays:Math.pow(4,Ht+1),minStep:yt.minStep[Math.min(Ht,yt.minStep.length-1)],maxSteps:yt.maxSteps[Math.min(Ht,yt.maxSteps.length-1)],prog:E(on+(Ht===0?"0":""),Ff,(Gt?`#define TOP
`:"")+(Ht===0?`#define C0
`:"")+(Dn?`#define DIR
`:"")+(Xn?`#define UDIR
`:"")+(hn?`#define BFIX
`:"")),pad:Ht===0?tr/kt:0,target:pe(t,{width:en*xe+(Ht===0?tr/kt:0),height:gn*xe+(Ht===0?tr/kt:0),attachments:Dn?[i,Ht===0?i:M]:[i]}),link:Gt?null:pe(t,{width:en,height:gn,attachments:[{}]}),lx:0,ly:0,valid:!1,linkEpoch:0,per:Math.max(1,(yt.per&&yt.per[Ht])|0||(Ht>=Bt?2:1)),ph:yt.ph&&yt.ph[Ht]!=null?yt.ph[Ht]|0:Ht&1,perM:yt.perMove?Math.max(1,yt.perMove[Ht]|0):0,phM:yt.phMove&&yt.phMove[Ht]!=null?yt.phMove[Ht]|0:Ht&1,U:null})}for(let Ht=0;Ht<yt.n;Ht++){let kt=te[Ht],xe=Ht+1<yt.n?te[Ht+1]:null;kt.U=new Float32Array([kt.t0,kt.t1,kt.winA[0],kt.winA[1],kt.winB[0],kt.winB[1],kt.angStep,kt.minStep,.5+.25*kt.minStep,kt.tB,xe?1/xe.tw:0,xe?1/xe.th:0,kt.maxReloc,kt.s])}for(let Ht of te[0].target.tex)t.bindTexture(t.TEXTURE_2D,Ht),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR_MIPMAP_LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAX_LEVEL,Math.round(Math.log2(tr/te[0].s))),t.generateMipmap(t.TEXTURE_2D);let cn=te[0].s!==1,Le={name:j,def:yt,casc:te,altFrom:Bt,moveAt:yt.perMove?Math.max(0,+yt.moveAt||0):0,jfa:yt.reach===31?jd:Nf,reach:yt.reach===31?31.75:63.75,visTest:yt.visTest!=null?!!yt.visTest:!0,pLink:E("link",zf),pWide:yt.wide?E("volwide",bf):null,pFinal:E("final"+(cn?"H":""),Lf,f+(cn?`#define HALF
`:"")),lastUsed:Et};return _[j]=Le,be.live.includes(j)||be.live.push(j),Le}function P(j){let yt=_[j];if(yt){for(let It of yt.casc)It.target.dispose(),It.link&&It.link.dispose();delete _[j],gt===j&&(gt="")}}let Z=null,k=0;function z(){if(Z)return Z;let j=pe(t,{width:U,height:L,attachments:[{...Tr(t,e),filter:t.NEAREST},{}]}),yt=as(t,e,{width:U,height:L},{cellPx:2,quality:"high",tiers:{high:I("med").sub||{}}});return E("halfDown",Af,"","buf"),E("halfUp",kf,f,"buf"),Z={down:j,pass:yt,ctx:{gl:t,caps:e,scene:null,gAlbedo:null,env:null,time:0,camera:{x:0,y:0},quality:"high",timer:null,lights:null,fieldStatic:!1,sceneStatic:!1,sceneEmpty:!1,giFull:!1,skyScale:1,guard:0,sceneWide:null,gAlbedoWide:null}},be.live.includes("half")||be.live.push("half"),Z}function O(){Z&&(Z.down.dispose(),Z.pass.dispose(),Z=null)}let B=j=>j==="med"&&I("med").half===!0;function at(j,yt,It,Bt,Xt,re){let ne=z();k=Et;let fe=ir(Bt,2),Ct=ir(Xt,2),Ce=w.halfDown;ne.down.bind(),p(Ce),h(Je.u_scene,yt),h(Je.u_albedo,j.gAlbedo||R),t.uniform2i(Ce.loc.u_par,fe,Ct),t.uniform1f(Ce.loc.u_sceneScale,It.sceneScale!=null?+It.sceneScale:1),t.uniform1f(Ce.loc.u_emitMin,It.emitMin!=null?+It.emitMin:.02),t.uniform1f(Ce.loc.u_opq,1/Math.max(.001,It.opaqueAt!=null?+It.opaqueAt:.5)),Re(t);let te=ne.ctx;te.scene=ne.down.tex[0],te.gAlbedo=ne.down.tex[1],te.env=j.env,te.time=j.time,te.camera.x=Math.floor(Bt/2)+1,te.camera.y=Math.floor(Xt/2)+1,te.fieldStatic=j.fieldStatic===!0,te.sceneStatic=j.sceneStatic===!0,te.giFull=j.giFull===!0,te.skyScale=typeof j.skyScale=="number"?j.skyScale:1;let cn=!re&&xt(j);te.skyOff=!!cn;let Le,Ht;if(re){let Gt=ne.pass.bakeSky(te);Le=Gt?Gt.tex:null,Ht=Gt?Gt.dir:null}else Le=ne.pass.render(te),Ht=ne.pass.directionTex;let kt=w.halfUp;if(t.disable(t.BLEND),(re?W:y).bind(),p(kt),h(Je.u_c0,Le),s&&h(Je.u_c0dir,Ht),t.uniform2f(kt.loc.u_par,fe,Ct),t.uniform2f(kt.loc.u_c0Inv,1/U,1/L),Ft(kt,cn,j,It,Bt,Xt),Re(t),re)return;let xe=ne.pass.debug.stats;be.traced=xe.traced,be.fieldSkipped=xe.fieldSkipped,be.jumped=xe.jumped,gt=""}function xt(j){let yt=j.skyMap;return s&&yt&&yt.tex&&yt.w>0&&yt.h>0?yt:null}let At=new Float32Array(4);function Ft(j,yt,It,Bt,Xt,re){if(j.loc.u_skyCol==null)return;let ne=Bt.sky,fe=typeof It.skyScale=="number"?It.skyScale:1;At[0]=yt&&ne?(+ne[0]||0)*fe:0,At[1]=yt&&ne?(+ne[1]||0)*fe:0,At[2]=yt&&ne?(+ne[2]||0)*fe:0,At[3]=yt?1:0,t.uniform4fv(j.loc.u_skyCol,At),h(Je.u_skyMap,yt?yt.tex:R),t.uniform2i(j.loc.u_skyOff,yt?Xt-(yt.x|0):0,yt?re-(yt.y|0):0)}function Rt(){if(H)return H;H={jfa:[pe(t,{width:U,height:L,attachments:[l]}),pe(t,{width:U,height:L,attachments:[l]})],field:pe(t,{width:U,height:L,attachments:[{filter:t.LINEAR}]}),light:pe(t,{width:U+tr/2,height:L+tr/2,attachments:s?[i,i]:[i]}),emit:pe(t,{width:U+tr/2,height:L+tr/2,attachments:[i]})};for(let j of[...H.light.tex,H.emit.tex[0]])t.bindTexture(t.TEXTURE_2D,j),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR_MIPMAP_LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAX_LEVEL,Math.round(Math.log2(tr/2))),t.generateMipmap(t.TEXTURE_2D);return E("lowSeed",vf,"","buf"),E("lowEmit",Tf,"","buf"),E("lowLight",Rf,f,"buf"),E("lowFinal",If,f,"buf"),be.live.includes("low")||be.live.push("low"),H}function bt(){H&&(H.jfa[0].dispose(),H.jfa[1].dispose(),H.field.dispose(),H.light.dispose(),H.emit.dispose(),H=null)}let it=r.quality==="med"||r.quality==="low"?r.quality:"high",St=0,rt=0,Tt=0,_t=!1,Mt=new Float64Array(3),Nt=0,jt=1,oe=2;Mt[Nt]=NaN,Mt[jt]=NaN;let q=0,ut=!1,Et=0,pt=!1,ft=0,wt=0,gt="",Ot=0,Dt=0,Y=0,Lt=0,ot="",G=0,Vt=0,Jt=!1,Zt=new Float32Array(2),Kt=new Float32Array(4),Wt=new Float32Array(8),ae=12,ce=13,ie=new Float32Array(uo*4),_e=new Float32Array(uo*3),me=new Float32Array(3),We=new Uint8Array(16),be={fieldSkipped:!1,lights:0,jumped:!1,skipped:"none",traced:0,live:[],moving:!1,skyMap:!1},ue={prep:!1,field:!1,link:!1,casc:!1,final:!1,mask:0};function Xe(j){let yt=j.sky;Mt[oe]=(j.bounce!=null?+j.bounce:1)*1.37+(j.sceneScale!=null?+j.sceneScale:1)*2.11+(j.emitMin!=null?+j.emitMin:.02)*31.7+(j.opaqueAt!=null?+j.opaqueAt:.5)*5.3+(j.skyBelow!=null?+j.skyBelow:1)*7.9+(j.absorption!=null?+j.absorption:.008)*113.1+(j.solidDepth!=null?+j.solidDepth:4)*.61+(j.emitterOpacity!=null?+j.emitterOpacity:.1)*17.3+(j.bgOpacity!=null?+j.bgOpacity:0)*23.9+(j.lightGain!=null?+j.lightGain:.35)*3.3+(j.edgeFade!=null?+j.edgeFade*.0731:0)+(j.lowPool!=null?+j.lowPool*.0519:0)+(j.lowShadows===!1?.77:0)+(j.cadence!=null?+j.cadence:2)*.013+(j.cadenceFrom!=null?+j.cadenceFrom:0)*.0171+(yt?(+yt[0]||0)*41.3+(+yt[1]||0)*57.1+(+yt[2]||0)*71.9:0)}function wn(){be.live.length=0;for(let j in _)be.live.push(j);Z&&be.live.push("half"),H&&be.live.push("low"),$&&be.live.push("shared")}function He(){for(let j in _)(j!==it||B(it))&&Et-_[j].lastUsed>rs&&P(j);H&&it!=="low"&&Et-G>rs&&bt(),Z&&!B(it)&&Et-k>rs&&O(),$&&(it==="low"||B(it))&&Et-Vt>rs&&X(),wn()}function kn(j){j!==m&&(m=j,x=a+2*j,F=o+2*j,b++,X(),Kn())}function Kn(){pt=!1,Lt=0,Mt[jt]=NaN,gt="",rt=0,Tt=0,Mt[Nt]=NaN,q=0;for(let j in _)for(let yt of _[j].casc)yt.valid=!1;Z&&Z.pass.resetHistory()}function De(j,yt,It,Bt){et.use(),t.uniform2i(et.loc.u_fsize,yt,It);let Xt=0;for(let re=0;re<Bt.length;re++)j[1-Xt].bind(),h(Je.u_seeds,j[Xt].tex[0]),t.uniform1i(et.loc.u_step,Bt[re]),Re(t),Xt=1-Xt;return j[Xt].tex[0]}function Pe(j,yt,It,Bt){t.uniform2i(j.loc.u_N,yt.nx,yt.ny),t.uniform1fv(j.loc.u_s,yt.U,ce,1),Zt[0]=yt.shift-ir(It,yt.s)+m,Zt[1]=yt.shift-ir(Bt,yt.s)+m,t.uniform2fv(j.loc.u_poff,Zt),t.uniform1fv(j.loc.u_maxReloc,yt.U,ae,1)}function xn(j,yt,It,Bt){t.uniform1fv(j.loc.u_sU,yt.U,ce,1),Zt[0]=yt.shift-ir(It,yt.s)+m,Zt[1]=yt.shift-ir(Bt,yt.s)+m,t.uniform2fv(j.loc.u_poffU,Zt),t.uniform1fv(j.loc.u_maxRelocU,yt.U,ae,1)}function Fe(j,yt,It,Bt,Xt,re,ne,fe,Ct,Ce){let te=Bt.casc,cn=te.length,Le=nt();Bt.pWide&&!Le.vol2&&(Le.vol2=pe(t,{width:x,height:F,attachments:[i]}));let Ht=pt&&!Ce?Math.max(0,It.bounce!=null?+It.bounce:1):0,kt=Ce?null:xt(j),xe=!Ce&&(!!kt||j.skyOff===!0);if(be.skyMap=!!kt,Bt.lastUsed=Et,Vt=Et,Xt&&Xt.begin("gi.prep"),!ue.prep){Le.prep.bind(),p(C),h(Je.u_scene,yt);let Ie=m>0&&j.gAlbedoWide?j.gAlbedoWide:null;h(Je.u_albedo,Ie||j.gAlbedo||R),h(Je.u_prev,y.tex[0]),t.uniform2i(C.loc.u_prevShift,re-ft-m,ne-wt-m),t.uniform2i(C.loc.u_prevSize,a,o),t.uniform2i(C.loc.u_albOff,Ie?0:-m,Ie?0:-m);let ye=Bt.def.legacy?0:Math.min(m,It.edgeFade!=null?Math.max(0,+It.edgeFade):Wd);Wt[0]=Ht,Wt[1]=It.sceneScale!=null?+It.sceneScale:1,Wt[2]=It.emitMin!=null?+It.emitMin:.02,Wt[3]=1/Math.max(.001,It.opaqueAt!=null?+It.opaqueAt:.5),Wt[4]=ye>0?1/ye:0,t.uniform1fv(C.loc.u_bounce,Wt,0,1),t.uniform1fv(C.loc.u_sceneScale,Wt,1,1),t.uniform1fv(C.loc.u_emitMin,Wt,2,1),t.uniform1fv(C.loc.u_opq,Wt,3,1),t.uniform1fv(C.loc.u_edgeFade,Wt,4,1),Re(t)}let Gt=Le.prep.tex[1];h(Je.u_surf,Le.prep.tex[0]),h(Je.u_vol,Gt),Bt.pWide&&(ue.prep||(Le.vol2.bind(),p(Bt.pWide),Re(t)),Gt=Le.vol2.tex[0],h(Je.u_vol,Gt)),Xt&&Xt.end();let en=!Ce&&(Ct||j.fieldStatic===!0)&&gt===Bt.name&&Ot===re&&Dt===ne;if(be.fieldSkipped=en,!en&&!ue.field){Xt&&Xt.begin("gi.field"),Le.jfa[0].bind(),V.use(),Re(t);let Ie=De(Le.jfa,x,F,Bt.jfa);Le.field.bind(),K.use(),h(Je.u_seeds,Ie),Wt[5]=Bt.reach,t.uniform1fv(K.loc.u_reach,Wt,5,1),Re(t),Xt&&Xt.end(),gt=Bt.name,Ot=re,Dt=ne,Y++}h(Je.u_field,Le.field.tex[0]);let gn=It.cadence!=null?It.cadence|0:2,Dn=It.cadenceFrom!=null?Math.max(1,It.cadenceFrom|0):-1,Xn=Bt.def.legacy?St:rt+Tt,hn=!Ce&&(ut||q>0)&&Bt.moveAt>0;be.moving=hn;let yn=0;for(let Ie=0;Ie<cn;Ie++){let ye=te[Ie],ve=Dn>=0?Ie>=Dn?2:1:hn&&ye.perM>0?ye.perM:ye.per,g=hn&&ye.perM>0?ye.phM:ye.ph;We[Ie]=Ce||fe||gn<2||!ye.valid||ve<2||(Xn+g)%ve===0?1:0,We[Ie]&&!(ue.casc||ue.mask&1<<Ie)&&(yn|=1<<Ie)}if(Ce||(be.traced=yn),!ue.link){Xt&&Xt.begin("gi.link");let Ie=Bt.pLink,ye=!1;for(let ve=0;ve<cn-1;ve++){let g=te[ve],T=te[ve+1];!We[ve]||g.linkEpoch===Y||(ye||(p(Ie),ye=!0),g.link.bind(),t.uniform1f(Ie.loc.u_visTest,Bt.visTest||!g.bfix?1:0),Pe(Ie,g,re,ne),t.uniform2i(Ie.loc.u_NUi,T.nx,T.ny),xn(Ie,T,re,ne),Re(t),g.linkEpoch=Y)}Xt&&Xt.end()}Xt&&Xt.begin("gi.casc");let on=It.sky,Zn=typeof j.skyScale=="number"?j.skyScale:1;me[0]=on?(+on[0]||0)*Zn:0,me[1]=on?(+on[1]||0)*Zn:0,me[2]=on?(+on[2]||0)*Zn:0,Ce?(me[0]=1,me[1]=1,me[2]=1):xe&&(me[0]=0,me[1]=0,me[2]=0);let Pn=It.skyBelow!=null?+It.skyBelow:1,La=(It.absorption!=null?Math.max(0,+It.absorption||0):.008)*u,ua=It.emitterOpacity!=null?Math.min(1,Math.max(0,+It.emitterOpacity||0)):.1,Va=It.bgOpacity!=null?Math.min(1,Math.max(0,+It.bgOpacity||0)):0;Kt[0]=Pn,Kt[1]=La,Kt[2]=ua,Kt[3]=Va;for(let Ie=cn-1;Ie>=0;Ie--){if(!(yn&1<<Ie))continue;let ye=te[Ie],ve=ye.prog;if(ye.target.bind(),p(ve),Pe(ve,ye,re,ne),Ie===0){let g=ir(Math.floor(re/ye.s),ye.pad),T=ir(Math.floor(ne/ye.s),ye.pad);t.clearBufferfv(t.COLOR,0,Ua),s&&t.clearBufferfv(t.COLOR,1,Ua),t.viewport(g,T,ye.nx,ye.ny),t.uniform2i(ve.loc.u_fcOff,g,T)}else t.uniform2i(ve.loc.u_fcOff,0,0);if(t.uniform1i(ve.loc.u_T,ye.T),t.uniform1fv(ve.loc.u_t0,ye.U,0,1),t.uniform1fv(ve.loc.u_t1,ye.U,1,1),t.uniform2fv(ve.loc.u_winA,ye.U,2,2),t.uniform2fv(ve.loc.u_winB,ye.U,4,2),t.uniform1fv(ve.loc.u_angStep,ye.U,6,1),t.uniform1fv(ve.loc.u_minStep,ye.U,7,1),t.uniform1fv(ve.loc.u_hit,ye.U,8,1),t.uniform1i(ve.loc.u_maxSteps,ye.maxSteps),t.uniform3fv(ve.loc.u_sky,me),t.uniform1fv(ve.loc.u_skyBelow,Kt,0,1),t.uniform1fv(ve.loc.u_sigma,Kt,1,1),t.uniform2fv(ve.loc.u_absorb,Kt,2,2),!ye.top){let g=te[Ie+1];h(Je.u_upper,g.target.tex[0]),Ie===0&&s&&h(Je.u_upperDir,g.target.tex[1]),h(Je.u_link,ye.link.tex[0]),t.uniform2f(ve.loc.u_NU,g.nx,g.ny),t.uniform1i(ve.loc.u_TU,g.T),t.uniform2fv(ve.loc.u_invTexU,ye.U,10,2),xn(ve,g,re,ne),t.uniform1fv(ve.loc.u_tB,ye.U,9,1),t.uniform2f(ve.loc.u_upShift,g.valid?Math.floor(re/g.s)-g.lx:0,g.valid?Math.floor(ne/g.s)-g.ly:0)}Re(t),ye.lx=Math.floor(re/ye.s),ye.ly=Math.floor(ne/ye.s),ye.valid=!0}Xt&&Xt.end(),Xt&&Xt.begin("gi.final");let qn=te[0],er=Bt.pFinal;if((Ce?W:y).bind(),p(er),h(Je.u_c0,qn.target.tex[0]),ue.final||t.generateMipmap(t.TEXTURE_2D),s&&(h(Je.u_c0dir,qn.target.tex[1]),ue.final||t.generateMipmap(t.TEXTURE_2D)),Pe(er,qn,re,ne),t.uniform2i(er.loc.u_c0Off,ir(Math.floor(re/qn.s),qn.pad),ir(Math.floor(ne/qn.s),qn.pad)),Zt[0]=1/(qn.nx+qn.pad),Zt[1]=1/(qn.ny+qn.pad),t.uniform2fv(er.loc.u_c0Inv,Zt),t.uniform2f(er.loc.u_guard,m,m),Wt[6]=Math.max(.05,(It.solidDepth!=null?+It.solidDepth:4)/u),t.uniform1fv(er.loc.u_solidDepth,Wt,6,1),Ft(er,kt,j,It,re,ne),ue.final||Re(t),Xt&&Xt.end(),Ce){for(let Ie=0;Ie<cn;Ie++)te[Ie].valid=!1;gt=""}}function Pt(j,yt,It,Bt,Xt,re){let ne=Rt();G=Et;let fe=ir(Xt,2),Ct=ir(re,2);Bt&&Bt.begin("gi.field");let Ce=w.lowSeed;ne.jfa[0].bind(),p(Ce),h(Je.u_scene,yt),t.uniform2i(Ce.loc.u_par,fe,Ct),t.uniform2i(Ce.loc.u_guard,m,m),Re(t);let te=De(ne.jfa,U,L,Xd);ne.field.bind(),K.use(),h(Je.u_seeds,te),t.uniform1f(K.loc.u_reach,15),Re(t),Bt&&Bt.end(),Bt&&Bt.begin("gi.final");let cn=j.lights,Le=cn?Math.min(typeof j.lightCount=="number"?j.lightCount:cn.length,cn.length):0,Ht=It.lightGain!=null?+It.lightGain:.35,kt=0;for(let yn=0;yn<Le&&kt<uo;yn++){let on=cn[yn];if(!on||!(on.intensity>0)||!(on.radius>0))continue;let Zn=on.gi??1;if(!(Zn>0))continue;let Pn=on.color;ie[kt*4]=on.x,ie[kt*4+1]=on.y,ie[kt*4+2]=on.radius,ie[kt*4+3]=on.intensity*Ht*Zn,_e[kt*3]=Pn?Pn[0]:1,_e[kt*3+1]=Pn?Pn[1]:1,_e[kt*3+2]=Pn?Pn[2]:1,kt++}be.lights=kt;let xe=w.lowLight,Gt=ir(Math.floor(Xt/2),tr/2),en=ir(Math.floor(re/2),tr/2),gn=It.lowPool!=null?Math.max(0,+It.lowPool||0):Df;if(gn>0){let yn=w.lowEmit;ne.emit.bind(),t.clearBufferfv(t.COLOR,0,Ua),t.viewport(Gt,en,U,L),p(yn),h(Je.u_scene,yt),t.uniform2i(yn.loc.u_par,fe,Ct),t.uniform2i(yn.loc.u_guard,m,m),t.uniform2f(yn.loc.u_fcOff,Gt,en),t.uniform1f(yn.loc.u_sceneScale,It.sceneScale!=null?+It.sceneScale:1),t.uniform1f(yn.loc.u_emitMin,It.emitMin!=null?+It.emitMin:.02),Re(t),h(Je.u_emit,ne.emit.tex[0]),t.generateMipmap(t.TEXTURE_2D)}else h(Je.u_emit,ne.emit.tex[0]);ne.light.bind(),t.clearBufferfv(t.COLOR,0,Ua),s&&t.clearBufferfv(t.COLOR,1,Ua),t.viewport(Gt,en,U,L),p(xe),t.uniform2f(xe.loc.u_fcOff,Gt,en),h(Je.u_fieldL,ne.field.tex[0]),t.uniform2f(xe.loc.u_par,fe,Ct),t.uniform2f(xe.loc.u_invLow,1/U,1/L),t.uniform1i(xe.loc.u_n,kt),t.uniform4fv(xe.loc.u_lpos,ie),t.uniform3fv(xe.loc.u_lcol,_e);let Dn=It.sky,Xn=typeof j.skyScale=="number"?j.skyScale:1;me[0]=Dn?(+Dn[0]||0)*Xn:0,me[1]=Dn?(+Dn[1]||0)*Xn:0,me[2]=Dn?(+Dn[2]||0)*Xn:0,t.uniform3fv(xe.loc.u_sky,me),t.uniform1f(xe.loc.u_sigma,It.absorption!=null?Math.max(0,+It.absorption||0):.008),t.uniform1f(xe.loc.u_shadows,It.lowShadows===!1?0:1),t.uniform2f(xe.loc.u_emitInv,1/(U+tr/2),1/(L+tr/2)),t.uniform1f(xe.loc.u_pool,gn),Re(t);let hn=w.lowFinal;y.bind(),p(hn),h(Je.u_scene,yt),h(Je.u_c0,ne.light.tex[0]),t.generateMipmap(t.TEXTURE_2D),s&&(h(Je.u_c0dir,ne.light.tex[1]),t.generateMipmap(t.TEXTURE_2D)),t.uniform2f(hn.loc.u_par,fe,Ct),t.uniform2f(hn.loc.u_c0Off,Gt,en),t.uniform2f(hn.loc.u_c0Inv,1/(U+tr/2),1/(L+tr/2)),t.uniform2i(hn.loc.u_guard,m,m),t.uniform1f(hn.loc.u_solidDepth,Math.max(.05,It.solidDepth!=null?+It.solidDepth:4)),Re(t),Bt&&Bt.end(),gt="",be.traced=0,be.fieldSkipped=!1}let Ae={directionTex:s?y.tex[1]:null,encoding:s?{type:"linear",range:1}:{type:"sqrt",range:16},profile:!1,render(j){if(!j||!j.scene)return y.tex[0];let yt=j.quality;yt!==it&&(yt==="high"||yt==="med"||yt==="low")&&(it=yt);let It=j.env&&j.env.gi||Pf,Bt=j.camera,Xt=(Bt?Math.floor(+Bt.x||0):0)-1,re=(Bt?Math.floor(+Bt.y||0):0)-1,ne=Ae.profile&&j.timer?j.timer:null,fe=j.sceneWide&&j.guard>0&&Ae.wantsGuard(it)?j.guard|0:0;fe!==m&&kn(fe),Et++,it==="low"?G=Et:B(it)?k=Et:(Vt=Et,_[it]&&(_[it].lastUsed=Et)),(Et&63)===0&&He();let Ct=fe>0?j.sceneWide:j.scene,Ce=typeof j.skyScale=="number"?j.skyScale:1,te=it==="low"?null:xt(j);Xe(It);let cn=Mt[oe]+Ce*.917+(te?.0613+(te.rev|0)%4096*37e-5:0)+(j.skyOff===!0?.0291:0),Le=It.sky;if(j.sceneEmpty===!0&&!(Ce>0&&Le&&(Le[0]>0||Le[1]>0||Le[2]>0))){Jt||(y.bind(),t.colorMask(!0,!0,!0,!0),t.clearBufferfv(t.COLOR,0,Ua),s&&t.clearBufferfv(t.COLOR,1,Ua),Jt=!0);for(let en in _)for(let gn of _[en].casc)gn.valid=!1;return pt=!0,ft=Xt,wt=re,Lt=0,gt="",be.skipped="empty",be.traced=0,be.fieldSkipped=!0,y.tex[0]}Jt=!1;let Ht=typeof j.time=="number"?j.time:NaN,kt=Ht-Mt[Nt];if(_t=pt&&(kt<0||kt>Gd),Mt[Nt]=Ht,_t){pt=!1,rt=0,Tt=0;for(let en in _)for(let gn of _[en].casc)gn.valid=!1}let xe=j.sceneStatic===!0&&pt&&Xt===ft&&re===wt&&cn===Mt[jt]&&it===ot;if(xe&&j.giFull!==!0){if(Lt>=qd)return be.skipped="static",y.tex[0];Lt++}else Lt=0;Mt[jt]=cn,ot=it,be.skipped="none",_t||(kt===0?Tt++:(rt++,Tt=0));let Gt=it==="low"||B(it)?0:Q(it).moveAt;if(Gt>0&&pt&&!_t&&Math.max(Math.abs(Xt-ft),Math.abs(re-wt))>=Gt?q=Hd:q>0&&q--,t.disable(t.BLEND),t.disable(t.DEPTH_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SCISSOR_TEST),t.disable(t.CULL_FACE),t.disable(t.DITHER),t.colorMask(!0,!0,!0,!0),St++,it==="low")Pt(j,Ct,It,ne,Xt,re);else if(B(it))at(j,Ct,It,Xt,re,!1);else{let en=Q(it);if(Fe(j,Ct,It,en,ne,Xt,re,xe||j.giFull===!0||_t,!1,!1),_t&&!en.def.legacy)for(let gn=1;gn<$d;gn++)pt=!0,ft=Xt,wt=re,Fe(j,Ct,It,en,ne,Xt,re,!0,!0,!1)}return be.jumped=_t,pt=!0,ft=Xt,wt=re,t.activeTexture(t.TEXTURE0),y.tex[0]},bakeSky(j){if(!j)return W&&(W.dispose(),W=null),Z&&Z.pass.bakeSky(null),null;let yt=j.quality==="med"||j.quality==="low"||j.quality==="high"?j.quality:it;if(!s||!j.scene||yt==="low")return null;let It=j.env&&j.env.gi||Pf,Bt=j.camera,Xt=(Bt?Math.floor(+Bt.x||0):0)-1,re=(Bt?Math.floor(+Bt.y||0):0)-1,ne=j.sceneWide&&j.guard>0&&Ae.wantsGuard(yt)?j.guard|0:0;return ne!==m&&kn(ne),W||(W=pe(t,{width:a,height:o,attachments:[i,M]})),t.disable(t.BLEND),t.disable(t.DEPTH_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SCISSOR_TEST),t.disable(t.CULL_FACE),t.disable(t.DITHER),t.colorMask(!0,!0,!0,!0),B(yt)?at(j,ne>0?j.sceneWide:j.scene,It,Xt,re,!0):Fe(j,ne>0?j.sceneWide:j.scene,It,Q(yt),null,Xt,re,!0,!1,!0),t.activeTexture(t.TEXTURE0),{tex:W.tex[0],dir:W.tex[1]}},lowPool(){return Df>0},wantsGuard(j){return(j==="high"||j==="med")&&I(j).guard!==!1},setQuality(j){j!=="high"&&j!=="med"&&j!=="low"||(it=j,j==="low"?(Rt(),G=Et):B(j)?(z(),k=Et):(Q(j).lastUsed=Et,nt(),Vt=Et),wn())},resetHistory:Kn,dispose(){for(let j in w)t.deleteProgram(w[j].program);for(let j in _)P(j);bt(),O(),X(),y.dispose(),W&&(W.dispose(),W=null),t.deleteTexture(R)},debug:{width:a,height:o,isFloat:s,stats:be,skip:ue,get quality(){return it},get guard(){return m},get frame(){return St},get tier(){return it==="low"?null:B(it)?z().pass.debug.tier:Q(it)},get half(){return Z?Z.pass:null},get low(){return H},out:y,get targets(){let j=nt();return{prep:j.prep,vol2:j.vol2,jfa:j.jfa,field:j.field,out:y}},freeIdle:He,expire(){for(let j in _)_[j].lastUsed=-1e9;G=-1e9,Vt=-1e9,k=-1e9,He()},jfaSteps:Nf,useLegacy(j){ut!==!!j&&(ut=!!j,Kn())},get legacy(){return ut},get moveHold(){return q},defineTier(j,yt){yt?v[j]={...N0[j],...yt}:delete v[j],delete A[j],P(j),j==="med"&&O(),Kn()},taps(){if(B(it))return Z?Z.pass.debug.taps():[];let j=it==="low"?null:_[it];if(!j||!s)return[];let yt=t.createFramebuffer(),It=[];t.bindFramebuffer(t.FRAMEBUFFER,yt);for(let Bt of j.casc){let Xt=Bt.target.width,re=Bt.target.height,ne=new Float32Array(Xt*re*4);t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,Bt.target.tex[Bt.c===0?1:0],0),t.readBuffer(t.COLOR_ATTACHMENT0),t.readPixels(0,0,Xt,re,t.RGBA,t.FLOAT,ne);let fe=0;for(let Ct=Bt.c===0?2:3;Ct<ne.length;Ct+=4)fe+=ne[Ct];It.push(Math.round(fe))}return t.bindFramebuffer(t.FRAMEBUFFER,null),t.deleteFramebuffer(yt),It}}};return Ae}var Je,N0,tr,Nf,jd,Xd,qd,Gd,$d,Df,Wd,Hd,rs,Pf,Ua,ir,D0=Ye(()=>{Wn();Of();Je={u_scene:0,u_albedo:1,u_prev:2,u_surf:3,u_vol:4,u_seeds:5,u_field:6,u_upper:7,u_link:8,u_c0:9,u_c0dir:10,u_fieldL:11,u_upperDir:12,u_emit:13,u_skyMap:14},N0={high:{s0:1,L0:1,n:5,wide:!1,fix:"bilinear",overlap:1.5,per:[1,1,2,4,4],ph:[0,0,1,0,2],perMove:[1,1,1,2,2],phMove:[0,0,0,0,1],moveAt:3,maxSteps:[5,10,16,20,28],minStep:[1,1,1.25,1.5,1.75]},med:{half:!0,guard:!1,sub:{s0:1,L0:1,n:5,wide:!1,fix:"bilinear",overlap:1.5,per:[1,1,2,4,4],ph:[0,0,1,0,2],perMove:[1,1,1,2,2],phMove:[0,0,0,0,1],moveAt:2,maxSteps:[5,10,16,20,28],minStep:[1,1,1.25,1.5,1.75]}}},tr=32,Nf=[1,32,16,8,4,2,1],jd=[1,16,8,4,2,1],Xd=[1,8,4,2,1],qd=12,Gd=.25,$d=3,Df=1,Wd=0,Hd=6,rs=300,Pf=Object.freeze({}),Ua=new Float32Array(4),ir=(t,e)=>(t%e+e)%e});function Uf(t,e,n,r={}){let a=r.pad??1,o=n.width-2*a,s=n.height-2*a,i=!!e.floatTargets,l=Math.min(e.maxTextureSize,8192),c=null,f=null,u=null,d=null,m=new Int32Array(4),x=new Float32Array(2),F=new Float32Array(4),b={tex:null,x:0,y:0,w:0,h:0,rev:0},w=!1;function E(){c||(c=Ee(t,je,Yd,"sky.add"),c.use(),t.uniform1i(c.loc.u_tex,0),t.uniform1i(c.loc.u_dir,1),f=Ee(t,je,Vd,"sky.resolve"),f.use(),t.uniform1i(f.loc.u_acc,0))}return{ok:i,get map(){return b.tex?b:null},get building(){return w},get bytes(){return(u?u.width*u.height*4:0)+(d?d.width*d.height*8:0)},begin(p,h,M,y,R,U){if(!i||!(M>0&&y>0)||M>l||y>l)return!1;E();let L=!!u&&u.width===M&&u.height===y&&b.x===p&&b.y===h;if(!(!!R&&L&&!!b.tex))u&&(u.width!==M||u.height!==y)&&(u.dispose(),u=null),u||(u=pe(t,{width:M,height:y,attachments:[{}]})),U&&L||(b.tex=null),b.x=p,b.y=h,b.w=M,b.h=y,m[0]=0,m[1]=0,m[2]=M,m[3]=y;else{let H=R,W=Math.max(0,Math.floor(H[0])),C=Math.max(0,Math.floor(H[1]));m[0]=W,m[1]=C,m[2]=Math.max(0,Math.min(M,Math.ceil(H[0]+H[2]))-W),m[3]=Math.max(0,Math.min(y,Math.ceil(H[1]+H[3]))-C)}return d&&(d.width!==M||d.height!==y)&&(d.dispose(),d=null),d||(d=pe(t,{width:M,height:y,attachments:[{internalFormat:t.RGBA16F,format:t.RGBA,type:t.HALF_FLOAT}]})),d.bind(),t.disable(t.BLEND),t.enable(t.SCISSOR_TEST),t.scissor(m[0],m[1],m[2],m[3]),t.clearBufferfv(t.COLOR,0,F),t.disable(t.SCISSOR_TEST),w=!0,!0},add(p,h,M,y,R,U){if(!w||!d||!c)return;let L=M-b.x,$=y-b.y,H=Math.max(m[0],L),W=Math.max(m[1],$),C=Math.min(m[0]+m[2],L+o),V=Math.min(m[1]+m[3],$+s);C<=H||V<=W||(d.bind(),t.enable(t.SCISSOR_TEST),t.scissor(H,W,C-H,V-W),t.enable(t.BLEND),t.blendFunc(t.ONE,t.ONE),c.use(),t.activeTexture(t.TEXTURE1),t.bindTexture(t.TEXTURE_2D,h),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,p),t.uniform2i(c.loc.u_org,L,$),x[0]=o,x[1]=s,t.uniform2fv(c.loc.u_view,x),x[0]=1/Math.max(1,R),x[1]=1/Math.max(1,U),t.uniform2fv(c.loc.u_ramp,x),t.uniform1i(c.loc.u_pad,a),Re(t),t.disable(t.BLEND),t.disable(t.SCISSOR_TEST))},finish(){if(!w||!d||!u||!f){w=!1;return}u.bind(),t.disable(t.BLEND),t.enable(t.SCISSOR_TEST),t.scissor(m[0],m[1],m[2],m[3]),f.use(),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,d.tex[0]),Re(t),t.disable(t.SCISSOR_TEST),d.dispose(),d=null,w=!1,b.tex=u.tex[0],b.rev=b.rev+1|0},cancel(){d&&(d.dispose(),d=null),w=!1},release(){d&&(d.dispose(),d=null),u&&(u.dispose(),u=null),b.tex=null,b.w=0,b.h=0,w=!1},dispose(){d&&d.dispose(),u&&u.dispose(),d=null,u=null,b.tex=null,w=!1,c&&t.deleteProgram(c.program),f&&t.deleteProgram(f.program),c=null,f=null}}}var Cf,Yd,Vd,Bf=Ye(()=>{Wn();Cf=`#version 300 es
precision highp float;
precision highp int;
precision highp sampler2D;
`,Yd=`${Cf}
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
`,Vd=`${Cf}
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
`});function P0(t,e,n){let r=n.width,a=n.height,o=Ze(n.viewWidth||n.width-2,n.viewHeight||n.height-2),s=Math.ceil(r/2),i=Math.ceil(a/2),l=s+1,c=i+1,f=Tr(t,e),u={filter:t.LINEAR},d=pe(t,{width:l,height:c,attachments:[u]}),m=pe(t,{width:l,height:c,attachments:[{...f,...u}]}),x=pe(t,{width:l,height:c,attachments:[{...f,...u}]});for(let et of[m,x])t.bindTexture(t.TEXTURE_2D,et.tex[0]),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR_MIPMAP_LINEAR),t.generateMipmap(t.TEXTURE_2D);t.bindTexture(t.TEXTURE_2D,null);let F=pe(t,{width:s,height:i,attachments:[{...f,...u}]}),b=Ee(t,je,Qd,"shafts.mask"),w={},E=et=>w[et]||(w[et]=[0,1,2].map(K=>Ee(t,je,Jd(et,K),`shafts.march${K}.${et}`))),p="high",h=et=>Math.max(3,Math.min(12,Math.round(Math.cbrt(et))));E(h(ho.high));let M={u_gAux:{tex:null,unit:0},u_gAlbedo:{tex:null,unit:1},u_anchor:new Int32Array(2),u_z:new Float32Array(4),u_glow:new Float32Array(4),u_k:new Float32Array(4),u_midOcc:.15,u_glowB:new Float32Array(4),u_glowC:new Float32Array(2),u_glowD:new Float32Array(4),u_glowE:new Float32Array(2),u_glowPow:1},y={u_src:{tex:null,unit:0},u_srcTexel:new Float32Array([1/l,1/c]),u_anchor:new Float32Array(2),u_fragOff:new Float32Array(2),u_light:new Float32Array(3),u_march:new Float32Array(4),u_soft:0,u_color:new Float32Array(3),u_streak:new Float32Array(4),u_phase:new Float32Array(4),u_ref:new Float32Array(4),u_camera:new Float32Array(2),u_breathe:new Float32Array(2)},R=new Float32Array(13),U=null,L=null,$=null,H=null,W=null,C=null,V=[];return{render(et){let K=et.env||{},nt=K.shafts||{},X=nt.streak||{};t.disable(t.BLEND),t.disable(t.DEPTH_TEST),t.disable(t.SCISSOR_TEST),t.disable(t.CULL_FACE),t.disable(t.STENCIL_TEST),t.colorMask(!0,!0,!0,!0);let _=ge(nt.intensity,.75);if(nt.enabled===!1||nt.enabled===void 0&&!K.shafts||_<=0||!et.gAux)return R[0]=0,et.shaftBeam=R,F.bind(),t.clearColor(0,0,0,0),t.clear(t.COLOR_BUFFER_BIT),t.bindFramebuffer(t.FRAMEBUFFER,null),F.tex[0];let v=et.camera,A=v?Math.floor(v.x):0,I=v?Math.floor(v.y):0,Q=nt.anchor==="screen",D=Q?0:A+1&1,P=Q?0:I+1&1,Z=+et.time||0,k=ge(nt.fps,12),z=k>0?Math.floor(Z*k)/k:Z,O=ge(nt.zNear,.5),B=Math.max(ge(nt.zFar,.95),O+.01),at=Math.min(1,Math.max(0,ge(nt.occlusion,.4))),xt=at*at*os,At=Math.min(os,1/Math.max(1,ge(nt.sourceDepth,20*o))),Ft=nt.source||K.sky&&K.sky.glow||null,Rt=K.well&&typeof K.well.x=="number"?K.well:null,bt=Rt?ge(Rt.parallax,.25):0,it=et.cameraF?+et.cameraF.x||0:A,St=Rt?Math.floor(it*bt):0,rt=et.cameraF?+et.cameraF.y||0:I,Tt=Rt&&typeof Rt.y=="number"?Rt.y-Math.floor(rt*bt)+1:0;M.u_gAux.tex=et.gAux,M.u_gAlbedo.tex=et.gAlbedo||et.gAux,M.u_anchor[0]=D,M.u_anchor[1]=P,M.u_z[0]=O,M.u_z[1]=B,M.u_z[2]=ge(nt.zFrame,.2),M.u_z[3]=Math.max(0,ge(nt.farGain,.9));let _t=Ft?ge(Ft.radius,.6):.6;M.u_glow[0]=Rt?Rt.x-St+1:(Ft?ge(Ft.x,.5):.5)*r,M.u_glow[1]=Tt+(Ft?ge(Ft.y,0):0)*a,M.u_glow[2]=1/Math.max(1,_t*a),M.u_glow[3]=Ft||Rt?Math.min(1,Math.max(0,ge(nt.glowWeight,1))):0,M.u_glowB[0]=1/Math.max(1,(Ft?ge(Ft.radiusY,_t):_t)*a),M.u_glowPow=Math.min(4,Math.max(.5,Ft?ge(Ft.power,1):1));let Mt=nt.sources&&nt.sources.length?nt.sources[0]:null;if(Mt&&M.u_glow[3]>0){let ot=ge(Mt.radius,.3);M.u_glowB[1]=Math.max(0,ge(Mt.weight,.5)),M.u_glowB[2]=typeof Mt.worldX=="number"?Mt.worldX-Math.floor(it*(bt||.25))+1:ge(Mt.x,.5)*r,M.u_glowB[3]=typeof Mt.worldY=="number"?Mt.worldY-Math.floor(rt*(bt||.25))+1:ge(Mt.y,0)*a,M.u_glowC[0]=1/Math.max(1,ot*a),M.u_glowC[1]=1/Math.max(1,ge(Mt.radiusY,ot)*a)}else M.u_glowB[1]=0;let Nt=nt.sources&&nt.sources.length>1?nt.sources[1]:null;if(Nt&&M.u_glow[3]>0){let ot=ge(Nt.radius,.3);M.u_glowD[0]=Math.max(0,ge(Nt.weight,.5)),M.u_glowD[1]=typeof Nt.worldX=="number"?Nt.worldX-Math.floor(it*(bt||.25))+1:ge(Nt.x,.5)*r,M.u_glowD[2]=typeof Nt.worldY=="number"?Nt.worldY-Math.floor(rt*(bt||.25))+1:ge(Nt.y,0)*a,M.u_glowE[0]=1/Math.max(1,ot*a),M.u_glowE[1]=1/Math.max(1,ge(Nt.radiusY,ot)*a)}else M.u_glowD[0]=0;M.u_k[0]=xt,M.u_k[1]=At,M.u_k[2]=et.gAlbedo?Math.max(0,ge(nt.skyLum,0)):0,M.u_k[3]=1/os,M.u_midOcc=Math.max(0,ge(nt.midOcclusion,.15)),d.bind(),b.use(),b.set(M),Re(t);let jt=h(ge(nt.samples,ho[et.quality]||ho[p]||ho.high)),oe=E(jt),ut=Math.max(8,ge(nt.density,1.5)*a)/(jt*jt*jt),Et=Math.log(Math.min(1,Math.max(.5,ge(nt.decay,.985))))*32/a,pt=nt.mode?nt.mode==="radial":!!nt.origin;if(pt){let ot=nt.origin||a1;y.u_light[0]=ge(ot[0],.5)*r,y.u_light[1]=ge(ot[1],-.35)*a,y.u_light[2]=1}else{let ot=nt.dir||K.sun&&K.sun.dir||o1,G=+ot[0]||0,Vt=+ot[1]||0,Jt=Math.hypot(G,Vt);Jt<1e-6?(G=0,Vt=1):(G/=Jt,Vt/=Jt),y.u_light[0]=-G,y.u_light[1]=-Vt,y.u_light[2]=0}y.u_anchor[0]=D,y.u_anchor[1]=P;let ft=nt.color||i1,wt=_*Kd;y.u_color[0]=ge(ft[0],1)*wt,y.u_color[1]=ge(ft[1],1)*wt,y.u_color[2]=ge(ft[2],1)*wt;let gt=Math.max(3,X.count>0?r/X.count:ge(X.scale,36*o));y.u_streak[0]=1/gt,y.u_streak[1]=Math.min(1,Math.max(0,ge(X.contrast,.26))),y.u_streak[2]=Math.max(0,ge(nt.noise,0)),y.u_streak[3]=Math.max(0,ge(nt.motes,0));let Ot=Gr(K,ge(X.speed,0))*z/gt+(Rt?0:A*ge(X.parallax,.1)/gt),Dt=ge(X.sway,0)>0?ge(X.sway,0)*Math.sin(6.2831853*Z/Math.max(1,fo(K,ge(X.swayPeriod,24))))/gt:0;y.u_phase[0]=Ot+Dt+3.7,y.u_phase[1]=-Ot*1.7+Dt*2.37+31.7,y.u_phase[2]=Ot*.45+Dt*.41+7.3,y.u_phase[3]=Gr(K,z*.06),y.u_ref[0]=pt?Math.max(60,Math.hypot(y.u_light[0]-r/2,y.u_light[1]-a/2)):1,y.u_ref[1]=Rt?M.u_glow[0]:r/2,y.u_ref[2]=a/2,y.u_ref[3]=Z,y.u_breathe[0]=Math.max(0,ge(X.breathe,0)),y.u_breathe[1]=6.2831853*Z/Math.max(.5,fo(K,ge(X.breathePeriod,6.5))),R[0]=1,R[1]=y.u_streak[0],R[2]=y.u_phase[0],R[3]=y.u_phase[1],R[4]=y.u_phase[2],R[5]=y.u_light[0],R[6]=y.u_light[1],R[7]=y.u_ref[1],R[8]=y.u_ref[2],R[9]=y.u_light[2],R[10]=y.u_ref[0],R[11]=y.u_breathe[0],R[12]=y.u_breathe[1],et.shaftBeam=R,y.u_camera[0]=A,y.u_camera[1]=I;let Y=Math.max(0,ge(nt.softness,.4));y.u_soft=Y;let Lt=ut;for(let ot=0;ot<3;ot++){let G=ot===0?m:ot===1?x:F;y.u_src.tex=ot===0?d.tex[0]:ot===1?m.tex[0]:x.tex[0],y.u_fragOff[0]=ot===2?0:-D,y.u_fragOff[1]=ot===2?0:-P,y.u_march[0]=Lt,y.u_march[1]=Math.exp(Et*Lt),y.u_march[2]=1-Math.exp(-At*ut),y.u_march[3]=os,G.bind(),oe[ot].use(),oe[ot].set(y),Re(t),ot<2&&Y>0&&(t.bindTexture(t.TEXTURE_2D,G.tex[0]),t.generateMipmap(t.TEXTURE_2D)),Lt*=jt}return t.activeTexture(t.TEXTURE1),t.bindTexture(t.TEXTURE_2D,null),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,null),t.bindFramebuffer(t.FRAMEBUFFER,null),F.tex[0]},outWidth:s,outHeight:i,canFreeze:!!e.floatTargets,freezeBegin(et){let K=1,nt=0,X=[];for(let _ of et)X.push(nt),K=Math.max(K,_.w),nt+=_.h+r1;return nt=Math.max(1,nt),(!U||U.width!==K||U.height!==nt)&&(U&&U.dispose(),U=pe(t,{width:K,height:nt,attachments:[{...f,...u}]})),(!L||L.width!==K||L.height!==nt)&&(L&&L.dispose(),L=pe(t,{width:K,height:nt,attachments:[{...f},{...f}]})),(!$||$.width!==K||$.height!==nt)&&($&&$.dispose(),$=pe(t,{width:K,height:nt,attachments:[{...f}]})),W||(W=Ee(t,je,t1,"shafts.freezeAdd"),H=Ee(t,je,e1,"shafts.freezeMax"),C=Ee(t,je,n1,"shafts.freezeEnd")),V=et.map((_,v)=>({y:X[v],w:_.w,h:_.h})),t.disable(t.SCISSOR_TEST),t.disable(t.BLEND),t.clearColor(0,0,0,0),L.bind(),t.clear(t.COLOR_BUFFER_BIT),$.bind(),t.clear(t.COLOR_BUFFER_BIT),t.bindFramebuffer(t.FRAMEBUFFER,null),X},freezeAdd(et,K,nt){let X=V[et];!L||!W||!X||(L.bind(),t.enable(t.SCISSOR_TEST),t.scissor(0,X.y,X.w,X.h),t.enable(t.BLEND),t.blendFunc(t.ONE,t.ONE),t.useProgram(W.program),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,F.tex[0]),t.uniform1i(W.loc.u_src,0),t.uniform2i(W.loc.u_off,K,X.y+nt),Re(t),$&&H&&($.bind(),t.scissor(0,X.y,X.w,X.h),t.blendEquation(t.MAX),t.useProgram(H.program),t.uniform1i(H.loc.u_src,0),t.uniform2i(H.loc.u_off,K,X.y+nt),Re(t),t.blendEquation(t.FUNC_ADD)),t.disable(t.BLEND),t.disable(t.SCISSOR_TEST),t.bindTexture(t.TEXTURE_2D,null),t.bindFramebuffer(t.FRAMEBUFFER,null))},freezeEnd(et,K=.15,nt=.6){if(!(!L||!U||!C||!$)){U.bind(),t.disable(t.BLEND),t.disable(t.SCISSOR_TEST),t.clearColor(0,0,0,0),t.clear(t.COLOR_BUFFER_BIT),t.useProgram(C.program),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,L.tex[0]),t.activeTexture(t.TEXTURE1),t.bindTexture(t.TEXTURE_2D,L.tex[1]),t.activeTexture(t.TEXTURE2),t.bindTexture(t.TEXTURE_2D,$.tex[0]),t.uniform1i(C.loc.u_sum,0),t.uniform1i(C.loc.u_cnt,1),t.uniform1i(C.loc.u_max,2),t.uniform2f(C.loc.u_range,K,Math.max(nt,K+.001)),t.enable(t.SCISSOR_TEST);for(let X=0;X<V.length;X++){let _=V[X];t.scissor(0,_.y,_.w,_.h),t.uniform1f(C.loc.u_peak,et?Math.min(1,Math.max(0,+et[X]||0)):0),Re(t)}t.disable(t.SCISSOR_TEST),t.activeTexture(t.TEXTURE2),t.bindTexture(t.TEXTURE_2D,null),t.activeTexture(t.TEXTURE1),t.bindTexture(t.TEXTURE_2D,null),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,null),t.bindFramebuffer(t.FRAMEBUFFER,null)}},freezeRelease(){L&&(L.dispose(),L=null),$&&($.dispose(),$=null),V=[]},get frozenTexture(){return U?U.tex[0]:null},get frozenWidth(){return U?U.width:0},get frozenHeight(){return U?U.height:0},setQuality(et){p=et in ho?et:"high",E(h(ho[p]))},get maskTexture(){return d.tex[0]},dispose(){d.dispose(),m.dispose(),x.dispose(),F.dispose(),U&&(U.dispose(),U=null),L&&(L.dispose(),L=null),$&&($.dispose(),$=null),H&&t.deleteProgram(H.program),W&&t.deleteProgram(W.program),C&&t.deleteProgram(C.program),t.deleteProgram(b.program);for(let et in w)for(let K of w[et])t.deleteProgram(K.program)}}}var ho,os,Kd,Zd,Qd,Jd,t1,e1,n1,r1,a1,o1,i1,ge,C0=Ye(()=>{Wn();ga();ee();ho={high:512,med:216,low:125},os=1,Kd=.4,Zd=`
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
}`,Qd=`#version 300 es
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
}`,Jd=(t,e)=>`#version 300 es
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
${Zd}`:""}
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
}`;t1=`#version 300 es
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
}`,e1=`#version 300 es
precision highp float; precision highp int; precision highp sampler2D;
uniform sampler2D u_src;
uniform ivec2 u_off;
out vec4 o_color;
void main() {
  ivec2 t = ivec2(gl_FragCoord.xy) - u_off;
  ivec2 size = textureSize(u_src, 0);
  if (t.x < 0 || t.y < 0 || t.x >= size.x || t.y >= size.y) discard;
  o_color = texelFetch(u_src, t, 0);
}`,n1=`#version 300 es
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
}`,r1=2,a1=[.5,-.35],o1=[.35,.94],i1=[1,1,1],ge=(t,e)=>typeof t=="number"&&Number.isFinite(t)?t:e});function B0(t,e,n){let r=n.depth||un,a=n.width,o=n.height,s=Ze(n.viewWidth||n.width-2,n.viewHeight||n.height-2),i=Math.min(1,s),l=Math.ceil((a+8)/8)*8,c=Math.ceil((o+8)/8)*8,f=[{...Tr(t,e),filter:t.LINEAR}];if(e.floatTargets)try{let k=[{internalFormat:t.R11F_G11F_B10F,format:t.RGB,type:t.UNSIGNED_INT_10F_11F_11F_REV,filter:t.LINEAR}];pe(t,{width:4,height:4,attachments:k}).dispose(),f=k}catch{}let u=(k,z)=>pe(t,{width:k,height:z,attachments:f}),d=u(l/2,c/2),m=u(l/4,c/4),x=u(l/8,c/8),F=u(l/2,c/2),b=u(a,o),w=u(l/4,c/4),E=new Float32Array([2/l,2/c]),p=new Float32Array([4/l,4/c]),h=new Float32Array([8/l,8/c]),M=Ee(t,je,s1,"bloom.extract"),y=Ee(t,je,l1,"bloom.down"),R=Ee(t,je,c1,"bloom.downblur"),U=Ee(t,je,f1,"bloom.combine"),L=Ee(t,je,h1,"bloom.resolve"),$=Ee(t,je,u1,"bloom.glow"),H=new Float32Array([1/l,1/c,0,0]),W=new Float32Array(2),C={u_src:{tex:null,unit:0},u_srcTexel:null,u_spread:1,u_thr:new Float32Array(2),u_vsize:new Float32Array([l,c,0,0]),u_winN:0,u_win:new Float32Array(U0*4)},V=Ee(t,je,d1,"bloom.quant"),et={internalFormat:t.R8,format:t.RED,type:t.UNSIGNED_BYTE,filter:t.NEAREST},K=null;try{K=[pe(t,{width:a,height:o,attachments:[f[0],et]}),pe(t,{width:a,height:o,attachments:[f[0],et]})]}catch{K=null}let nt=0,X=NaN,_=NaN,v={u_src:{tex:b.tex[0],unit:0},u_prev:{tex:null,unit:1},u_shift:new Int32Array(2),u_q:new Float32Array(3),u_glow:{tex:w.tex[0],unit:2},u_glowP:H,u_glowAnchor:W,u_gAux:{tex:null,unit:3},u_dw:new Float32Array(4),u_gsd:0,u_clsAnchor:new Int32Array(Oe*2),u_clsZ:new Float32Array(Oe).fill(-10),u_clsWorld:0,u_clsSky:-1,u_clsCount:1},A=Math.round(r.behind*255)+.5,I={u_hdr:{tex:null,unit:0},u_gAux:{tex:null,unit:1},u_anchor:new Int32Array(2),u_p:new Float32Array(4),u_max:6},Q={u_src:{tex:null,unit:0},u_srcTexel:E,u_spread:1,u_anchor:new Float32Array(2)},D={u_src:Q.u_src,u_srcTexel:E,u_anchor:Q.u_anchor,u_addGlow:0,u_glow:{tex:w.tex[0],unit:2},u_glowP:H,u_glowAnchor:W},P={u_l1:{tex:d.tex[0],unit:0},u_l2:{tex:m.tex[0],unit:1},u_l3:{tex:x.tex[0],unit:2},u_t1:E,u_t2:p,u_t3:h,u_w:new Float32Array(3)},Z=()=>(b.bind(),t.clearColor(0,0,0,0),t.clear(t.COLOR_BUFFER_BIT),t.bindFramebuffer(t.FRAMEBUFFER,null),b.tex[0]);return{render(k,z){let O=k.env||{},B=O.bloom||{};t.disable(t.BLEND),t.disable(t.DEPTH_TEST),t.disable(t.SCISSOR_TEST),t.disable(t.CULL_FACE),t.disable(t.STENCIL_TEST),t.colorMask(!0,!0,!0,!0);let at=vn(B.intensity,1.6);if(B.enabled===!1||at<=0||!z||!k.gAux)return Z();let xt=k.camera,At=xt?Math.floor(xt.x):0,Ft=xt?Math.floor(xt.y):0,Rt=((At-1)%8+8)%8,bt=((Ft-1)%8+8)%8;I.u_hdr.tex=z,I.u_gAux.tex=k.gAux,I.u_anchor[0]=Rt,I.u_anchor[1]=bt,I.u_p[0]=vn(B.threshold,.95),I.u_p[1]=1/Math.max(.001,vn(B.knee,.5)),I.u_p[2]=Math.max(0,vn(B.emissive,.8)),I.u_p[3]=Math.max(0,vn(B.sky,.1)),I.u_max=Math.max(.1,vn(B.max,6)),d.bind(),M.use(),M.set(I),Re(t),t.activeTexture(t.TEXTURE1),t.bindTexture(t.TEXTURE_2D,null);let it=Math.max(0,vn(B.halo,.1));Q.u_src.tex=d.tex[0],Q.u_srcTexel=E,m.bind(),y.use(),y.set(Q),Re(t),Q.u_src.tex=m.tex[0],Q.u_srcTexel=p,Q.u_spread=Math.min(40,Math.max(8*i,vn(B.radius,10*s)))/22,x.bind(),R.use(),R.set(Q),Re(t);let St=B.glow||p1,rt=Math.max(0,vn(St.gain,1.8))*at;if(H[2]=rt,W[0]=Rt,W[1]=bt,rt>0){C.u_src.tex=m.tex[0],C.u_srcTexel=p,C.u_spread=Math.min(40,Math.max(6*i,vn(St.radius,8*s)))/11.2,C.u_thr[0]=Math.max(0,vn(St.threshold,.02)),C.u_thr[1]=1/Math.max(.001,vn(St.knee,.04)),C.u_vsize[2]=Rt,C.u_vsize[3]=bt;let Mt=0,Nt=St.points===!1?null:k.lights,jt=Math.max(4,vn(St.window,10*s)),oe=k.pointRampFrame===k.frame;if(Nt)for(let q=0;q<Nt.length&&Mt<U0;q++){let ut=Nt[q];if(ut.kind!==1||ut.soft||!(ut.intensity>0)||ut.x<-48||ut.y<-48||ut.x>a+48||ut.y>o+48)continue;let Et=Mt*4,pt=Math.min(2.5,Math.max(.5,ut.radius/96));C.u_win[Et]=ut.x,C.u_win[Et+1]=ut.y,C.u_win[Et+2]=jt*pt,C.u_win[Et+3]=Math.min(1,ut.intensity)*(oe&&typeof ut.ramp=="number"?ut.ramp:1),Mt++}C.u_winN=Mt,Nt&&Mt===0?H[2]=0:(w.bind(),$.use(),$.set(C),Re(t))}let Tt=Math.max(0,vn(B.tight,1.4));P.u_w[0]=at*Tt*.6,P.u_w[1]=at*Tt*.9,P.u_w[2]=at*it*m1,F.bind(),U.use(),U.set(P),Re(t),t.activeTexture(t.TEXTURE2),t.bindTexture(t.TEXTURE_2D,null),t.activeTexture(t.TEXTURE1),t.bindTexture(t.TEXTURE_2D,null);let _t=Math.max(0,vn(B.quant,.05));if(Q.u_src.tex=F.tex[0],Q.u_srcTexel=E,Q.u_anchor[0]=Rt,Q.u_anchor[1]=bt,D.u_addGlow=_t>0&&K?0:1,b.bind(),L.use(),L.set(D),Re(t),t.activeTexture(t.TEXTURE2),t.bindTexture(t.TEXTURE_2D,null),k.bloomQuantized=!1,_t>0&&K){let Mt=K[nt],Nt=K[1-nt],jt=At-X,oe=Ft-_,q=!(Math.abs(jt)<=64&&Math.abs(oe)<=64);v.u_prev.tex=Nt.tex[1],v.u_shift[0]=q?1e4:jt,v.u_shift[1]=q?0:oe,v.u_q[0]=_t,v.u_q[1]=Math.min(.45,Math.max(0,vn(B.hyst,.2))),v.u_q[2]=vn(B.half,0)>0?1:0;let ut=k.cls;return v.u_gAux.tex=k.gAux,v.u_dw[0]=ut?Math.min(1,Math.max(0,vn(B.ditherFar,0))):0,v.u_dw[1]=ut?Math.min(1,Math.max(0,vn(B.dither,0))):0,v.u_dw[2]=ut&&H[2]>0?Math.max(0,vn(St.step,0)):0,v.u_dw[3]=A,v.u_gsd=Math.min(1,Math.max(0,vn(St.stepDither,0))),ut&&(v.u_clsAnchor=ut.anchor,v.u_clsZ=ut.z,v.u_clsWorld=ut.world,v.u_clsSky=ut.sky,v.u_clsCount=ut.count),Mt.bind(),V.use(),V.set(v),Re(t),X=At,_=Ft,nt=1-nt,k.bloomQuantized=!0,t.activeTexture(t.TEXTURE3),t.bindTexture(t.TEXTURE_2D,null),t.activeTexture(t.TEXTURE2),t.bindTexture(t.TEXTURE_2D,null),t.activeTexture(t.TEXTURE1),t.bindTexture(t.TEXTURE_2D,null),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,null),t.bindFramebuffer(t.FRAMEBUFFER,null),Mt.tex[0]}return t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,null),t.bindFramebuffer(t.FRAMEBUFFER,null),b.tex[0]},resetHistory(){X=NaN,_=NaN},dispose(){for(let k of[d,m,x,w,F,b])k.dispose();if(K)for(let k of K)k.dispose();for(let k of[M,y,R,U,L,V,$])t.deleteProgram(k.program)}}}var Ba,s1,l1,c1,f1,U0,u1,jf,h1,d1,m1,p1,vn,j0=Ye(()=>{Wn();Er();Pa();an();ee();Ba=`#version 300 es
precision highp float; precision highp int; precision highp sampler2D;
`,s1=Ba+`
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
}`,l1=Ba+`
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
}`,c1=Ba+`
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
}`,f1=Ba+`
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
}`,U0=6,u1=Ba+`#define GLOW_LIGHTS ${U0}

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
}`,jf=`
uniform sampler2D u_glow;    // wide glow, quarter res (world-anchored like the pyramid)
uniform vec4 u_glowP;        // xy = 1 / virtual full-res size, z = gain (0 = off)
uniform vec2 u_glowAnchor;
vec3 glowAt() {
  if (u_glowP.z <= 0.0) return vec3(0.0);
  vec2 uv = (gl_FragCoord.xy + u_glowAnchor) * u_glowP.xy, h = u_glowP.xy * 2.0;
  return 0.25 * u_glowP.z * (textureLod(u_glow, uv + vec2(-h.x, -h.y), 0.0).rgb + textureLod(u_glow, uv + vec2(h.x, -h.y), 0.0).rgb
                           + textureLod(u_glow, uv + vec2(-h.x, h.y), 0.0).rgb + textureLod(u_glow, uv + vec2(h.x, h.y), 0.0).rgb);
}`,h1=Ba+`
uniform sampler2D u_src;
uniform vec2 u_srcTexel;
uniform vec2 u_anchor;
uniform float u_addGlow;     // 1: no quantise pass follows \u2014 the smooth glow is added here
${jf}
out vec4 o_color;
void main() {
  vec3 c = textureLod(u_src, (gl_FragCoord.xy + u_anchor) * 0.5 * u_srcTexel, 0.0).rgb;
  if (u_addGlow > 0.5) c += glowAt();
  o_color = vec4(c, 1.0);
}`,d1=Ba+`
${xa}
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
${jf}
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
}`,m1=3.5;p1=Object.freeze({}),vn=(t,e)=>typeof t=="number"&&Number.isFinite(t)?t:e});var nu={};Gh(nu,{AMBIENT_CEILING:()=>Kf,BLOOM_LAND:()=>Jf,BLOOM_LAND_GAIN:()=>tu,DEBUG_VIEW_NAMES:()=>Yf,DEFAULT_HEIGHT:()=>Wf,DEFAULT_WIDTH:()=>$f,GI_GUARD_DEFAULT:()=>Hf,LIGHT_ENV_FIELDS:()=>af,LIGHT_PASS_SLOTS:()=>Vf,PAD:()=>va,RIM_PLANE:()=>is,RIM_SOLID:()=>Zf,captureToDataURL:()=>eu,createRenderer:()=>_1,createResolvedEnv:()=>Qf,getLightPass:()=>M1,registerLightPass:()=>y1,resolveEnv:()=>ss});function y1(t,e){if(!(t in ls))throw new Error(`registerLightPass: unknown slot "${t}" (${Vf.join(", ")})`);ls[t]=e}function Qf(){let t=e=>new Float32Array(e);return{camF:new Float64Array(2),camI:new Int32Array(2),time:t(1),skyTop:t(3),skyBottom:t(3),skyGlowColor:t(3),skyGlow:t(3),ambNear:t(3),ambFar:t(3),sunColor:t(3),sun:t(4),gi:t(4),light:t(4),fogNear:t(3),fogFar:t(3),fog:t(4),fog2:t(4),shaft:t(3),gain:t(2),lightGain:.35,grade:t(8),tint:t(3),opts:t(4),palette:null,paletteB:null,dark:0,darkFar:0,darkNow:0,darkT:0,darkEnv:null,farAmbNear:t(3),farAmbFar:t(3),farSun:t(3),frame:t(4),shaftCol:t(4),shaftQ:t(4),far:t(4),far2:t(4),misc:t(4),matK:t(4),warm:t(4),pt:t(4),ptT:t(3),ptV:t(3),ptOpt:t(4),ptN:t(2),ptTint:t(3),ptColor:t(4),ptNear:t(3),ptQ:t(4),spark:t(4),pool:t(4),ptDith:t(4),ptBreath:t(2),glowL:t(2),ptW:t(4),poolQ:t(4),ptArrive:-1,actor:t(4),toe:t(4),area:t(4*wa),areaCount:0,areaCol:t(4*wa),areaK:t(4*wa),areaLv:t(3),rim:t(4),rimCol:t(4),rimK:t(4),rimP:t(4),playExt:Int32Array.of(-Aa,-Aa,Aa,Aa),fogL:t(12),fogLK:t(12),post:t(4),land:t(4),cls:null,skyGlowPar:0,skyGlowParY:0,giFar:t(4),frz:t(4),frzBand:t(4*Oe),frzOverlay:!1,frzBeam:t(13),frzTex:null,ctx:null,darkMap:{on:!1,cols:0,rows:0,data:null,x:0,y:0,tile:8,mean:1,version:0},darkU:t(4),giSkyL:t(3),ambNear0:t(3),ambFar0:t(3),sunColor0:t(3),skyLv:t(4),skyRamp:t(12),toe2:t(4),ambL:t(12)}}function ss(t,e,n,r,a){let o=Ze(r,a),s=t.sky||we,i=s.glow||we;On(e.skyTop,s.top,.03,.03,.03),On(e.skyBottom,s.bottom,.05,.05,.05),On(e.skyGlowColor,i.color,0,0,0),e.skyGlow[0]=st(i.x,.5),e.skyGlow[1]=st(i.y,.1),e.skyGlow[2]=st(i.radius,.6);let l=t.ambient||we;On(e.ambNear,l.near,.3,.3,.3),On(e.ambFar,l.far,.4,.4,.4);let c=t.sun||we,f=c.enabled===!1?0:st(c.intensity,t.sun?1:.6);On(e.sunColor,c.color,1,1,1),e.sunColor[0]*=f,e.sunColor[1]*=f,e.sunColor[2]*=f;let u=.35,d=.94;c.dir&&c.dir.length>=2&&(u=+c.dir[0]||0,d=+c.dir[1]||0);let m=Math.sqrt(u*u+d*d);m<1e-6?(u=0,d=1):(u/=m,d/=m),e.sun[0]=-u,e.sun[1]=-d,e.sun[2]=st(c.wrap,.6),e.sun[3]=Math.min(1,Math.max(0,st(c.face,1)));let x=t.gi||we;e.gi[0]=st(x.intensity,1),e.gi[1]=st(x.depthFalloff,2),e.gi[2]=st(x.normal,.7),e.gi[3]=st(x.dirSign,1),e.gain[0]=st(x.emissiveGain,1),e.gain[1]=st(x.bgGain,.3)*e.gain[0],e.lightGain=st(x.lightGain,.35);let F=t.grade||we;e.light[0]=st(t.fgLight,.1),e.light[1]=st(t.emissiveGain,.5),e.light[2]=st(F.bands,0),e.light[3]=st(s.gain,1);let b=t.fog||we;On(e.fogNear,b.near,.21,.21,.21),On(e.fogFar,b.far,.52,.52,.52),e.fog[0]=t.fog?st(b.density,.825):0,e.fog[1]=st(b.start,.46),e.fog[2]=st(b.heightFalloff,0),e.fog[3]=st(b.mist,0),e.fog2[0]=st(b.baseY,NaN),e.fog2[1]=1/Math.max(1,st(b.heightRange,a)),e.fog2[2]=1/Math.max(4,st(b.mistScale,90*o)),e.fog2[3]=Gr(t,st(b.mistSpeed,6*o));let w=t.shafts||we;e.shaft[0]=st(w.zNear,.5),e.shaft[1]=Math.max(st(w.zFar,.95),e.shaft[0]+.01),e.shaft[2]=w.enabled===!1||w.enabled===void 0&&!t.shafts?0:st(w.gain,1),e.frzOverlay=w.overlay==="far";let E=t.bloom||we;e.grade[0]=st(F.exposure,1),e.grade[1]=st(F.contrast,1),e.grade[2]=st(F.saturation,1),e.grade[3]=Math.min(1,Math.max(0,st(F.dither,.03)));let p=t.dof;if(p&&typeof p=="object"&&p.enabled!==!1){let rt=Math.max(.005,st(p.range,(un.playMax-un.playMin)*.5+.02));e.grade[4]=st(p.focus,(un.playMin+un.playMax)*.5),e.grade[5]=rt,e.grade[6]=Math.min(1,Math.max(0,st(p.strength,.6))),e.grade[7]=1/rt}else e.grade[4]=0,e.grade[5]=0,e.grade[6]=0,e.grade[7]=0;On(e.tint,F.tint,1,1,1),e.palette=t.palette??null,e.paletteB=t.paletteB??null,e.opts[0]=Math.min(1,Math.max(0,st(F.shoulder,.6))),e.opts[1]=e.paletteB!==null?Math.min(1,Math.max(0,st(t.paletteMix,0))):0,e.opts[2]=0,e.opts[3]=E.enabled===!1?0:st(E.gain,1),n&&(e.ctx=n,n.cls=e.cls);let h=t.well;if(e.skyGlowPar=0,e.skyGlowParY=0,h&&typeof h.x=="number"){let rt=st(h.parallax,.25);e.cls&&e.cls.far>=0?(e.skyGlow[0]=h.x/r,e.skyGlowPar=rt,typeof h.y=="number"&&(e.skyGlow[1]+=h.y/a,e.skyGlowParY=rt)):(e.skyGlow[0]=(h.x-Math.floor(e.camF[0]*rt))/r,typeof h.y=="number"&&(e.skyGlow[1]=(h.y-Math.floor(e.camF[1]*rt))/a))}let M=e.darkMap,y=!!(M&&M.on&&M.data),R=Math.min(1,Math.max(0,st(t.dark,0)*Math.max(0,st(t.darkGain,1)))),U=y?R*M.mean:R,L=1-U;e.dark=R;let $=R;if(typeof t.darkFar=="number"){let rt=Math.min(1,Math.max(0,t.darkFar*Math.max(0,st(t.darkFarGain,1)))),Tt=e.time[0],_t=Tt-e.darkT;e.darkEnv!==t||!(_t>=0)||_t>1?e.darkNow=rt:_t>0&&(e.darkNow+=(rt-e.darkNow)*(1-Math.exp(-_t*Math.max(0,st(t.darkFarRate,3.5)))),Math.abs(rt-e.darkNow)<.002&&(e.darkNow=rt)),e.darkT=Tt,e.darkEnv=t,$=Math.round(e.darkNow*500)/500}e.darkFar=$;let H=1-$,W=Math.min(1,Math.max(0,st(t.darkAmbient,.6))),C=1-W*U;n&&(n.skyScale=L),e.darkU[0]=R,e.darkU[1]=W,e.darkU[2]=L,e.darkU[3]=y?1:0,On(e.giSkyL,x.sky,0,0,0),e.giSkyL[0]*=L,e.giSkyL[1]*=L,e.giSkyL[2]*=L;for(let rt=0;rt<3;rt++)e.ambNear0[rt]=e.ambNear[rt],e.ambFar0[rt]=e.ambFar[rt],e.sunColor0[rt]=e.sunColor[rt],e.farAmbNear[rt]=e.ambNear[rt]*H,e.farAmbFar[rt]=e.ambFar[rt]*H,e.farSun[rt]=e.sunColor[rt]*H,e.ambNear[rt]*=C,e.ambFar[rt]*=C,e.sunColor[rt]*=L,e.fogNear[rt]*=H,e.fogFar[rt]*=H;e.shaft[2]*=H,e.light[3]*=H;let V=Math.max(0,st(x.far,b1))*H*e.gi[0];On(e.giFar,x.sky,0,0,0),e.giFar[0]*=V,e.giFar[1]*=V,e.giFar[2]*=V,e.giFar[3]=e.cls&&e.cls.far>=0?1:0;let et=t.frame&&(t.frame.length>=3?t.frame:t.frame.color);et&&et.length>=3?(On(e.frame,et,0,0,0),e.frame[3]=Math.min(.5,Math.max(.01,st(t.frame.length>=3?void 0:t.frame.z,e.frameZ0??un.frameZ)))):e.frame[3]=0;let K=w.streak||we,nt=st(w.intensity,.75)*.4;On(e.shaftCol,w.color,1,1,1),e.shaftCol[0]*=nt,e.shaftCol[1]*=nt,e.shaftCol[2]*=nt,e.shaftCol[3]=Math.min(1,Math.max(0,st(K.contrast,.26)));let X=c.farWellRange||we;e.shaftQ[0]=Math.max(0,Math.round(st(w.levels,3))),e.shaftQ[1]=Math.max(.001,st(w.levelTop,.9)),e.shaftQ[2]=st(X[0],.05),e.shaftQ[3]=Math.max(st(X[1],.35),e.shaftQ[2]+.001);let _=!!(t.shafts&&typeof t.shafts=="object"&&t.shafts.enabled!==!1);e.far[0]=_?Math.min(1,Math.max(0,st(c.farWell,0))):0,!_&&st(c.farWell,0)>0&&!Xf&&(Xf=!0,console.warn("[renderer] env.sun.farWell needs env.shafts (the well is the shaft haze): ignored, the far layers take the key everywhere. Light far planes without visible haze: shafts.intensity 0; shade part of a band: sun.farShadow + castKeyShade / paintKeyShade.")),e.far[1]=Math.max(.05,st(t.litClamp,.7)),e.far[2]=Math.max(0,st(b.mistFps,10)),e.far[3]=Math.min(1,Math.max(0,st(b.form,0)));let v=c.farShadow;e.far2[0]=v==null||v===!1?0:1,e.far2[1]=Math.min(1,Math.max(0,typeof v=="number"?v:.15)),e.far2[2]=Math.min(1,Math.max(0,st((t.ambient||we).form,0))),e.far2[3]=Math.min(1,Math.max(0,st(b.hue,0))),e.misc[0]=Math.max(0,st(w.sky,1)),e.misc[1]=Math.min(.5,Math.max(0,st((t.lights||we).penumbra,0))),e.misc[2]=Math.min(1,Math.max(0,st(c.farShadowAir,1))),e.misc[3]=Math.min(1,Math.max(0,st(b.keepShade,0)));let A=t.occlusion||we,I=t.bloom||we;e.matK[1]=Math.min(1,Math.max(0,st(A.fill,.6))),e.matK[2]=Math.min(1,Math.max(0,st(A.key,.3))),e.matK[3]=I.enabled!==!1?Math.max(.05,st(I.threshold,.95))*.98:0;let Q=t.warmCap;if(Q&&typeof Q=="object"){let rt=Q.ratio||we;e.warm[0]=Math.max(.05,st(Q.clamp,.45)),e.warm[1]=Math.min(1,Math.max(.1,st(Q.knee,.6))),e.warm[2]=st(rt[0],1.15),e.warm[3]=st(rt[1],1.6)}else e.warm[0]=1,e.warm[1]=1,e.warm[2]=0,e.warm[3]=0;let D=t.lights||we,P=D.steps||we;e.pt[0]=D.enabled===!1?0:Math.max(0,st(D.k,3)),e.pt[1]=Math.max(.01,st(D.falloff,.55)),e.pt[2]=Math.max(.1,st(D.cutoff,2)),e.pt[3]=Math.min(16,Math.max(0,Math.round(st(D.budget,0))));for(let rt=0;rt<3;rt++){let Tt=P[rt];e.ptT[rt]=Tt?st(Tt[0],qf[rt]):qf[rt],e.ptV[rt]=Tt?st(Tt[1],Gf[rt]):Gf[rt]}e.ptOpt[0]=Math.min(1,Math.max(0,st(D.shadowMin,0))),e.ptOpt[1]=Math.max(.5,st(D.soak,28*o)),e.ptOpt[2]=Math.max(.25,st(D.shadow,6*o)),e.ptOpt[3]=Math.max(0,st(D.free,3*o)),e.ptN[0]=st(D.normal,.3),e.ptN[1]=Math.max(1,st(D.stride,2)),On(e.ptTint,D.tint,1,1,1),D.color&&D.color.length>=3?(On(e.ptColor,D.color,1,1,1),e.ptColor[3]=1):e.ptColor[3]=0,On(e.ptNear,D.tintNear,1,1,1);let Z=D.spark||we;if(e.ptQ[0]=Math.round(st(D.levels,0)),e.ptQ[1]=Math.min(.95,Math.max(.05,st(D.fade,.4))),e.ptQ[2]=Math.min(1,Math.max(0,st(Z.self,.2))),e.ptQ[3]=0,e.spark[0]=e.pt[0]>0&&Z.enabled!==!1?Math.max(0,st(Z.k,.5)):0,e.spark[1]=Math.max(.2,st(Z.reach,1.5)),e.spark[2]=Math.min(1,Math.max(0,st(Z.lit,.12))),e.spark[3]=0,t.actorLight&&t.actorLight.length>=3?(On(e.actor,t.actorLight,0,0,0),e.actor[3]=1):e.actor[3]=0,t.toe&&t.toe.length>=3){let rt=st(t.toe[3],0);On(e.toe,t.toe,0,0,0),e.toe[3]=rt>0?1+Math.max(1.5,rt):1}else e.toe[3]=0;let k=D.pool||we,z=Math.min(1,Math.max(0,(R-.05)/.25));e.pool[0]=e.pt[0]>0&&k.enabled!==!1?Math.max(0,st(k.k,2.2))*(y?z>0?1:0:z*z*(3-2*z)):0,e.pool[1]=Math.max(.2,st(k.reach,1.8)),e.pool[2]=Math.max(0,st(k.min,.2)),e.pool[3]=k.own===!1?0:1,e.ptDith[0]=Math.min(1,Math.max(0,st(D.dither,.02))),e.ptDith[1]=Math.max(0,Math.round(st(Z.levels,3))),e.ptDith[2]=Math.min(1,Math.max(0,st(Z.dither,.1))),e.ptDith[3]=0;let O=D.glow||we;e.glowL[0]=e.pt[0]>0?Math.max(0,st(O.k,1)):0,e.glowL[1]=Math.max(.1,st(O.reach,.6)),e.ptW[0]=Math.min(1,Math.max(0,st(D.wobble,.4))),e.ptW[1]=Math.min(1,Math.max(0,st(Z.wobble,.35))),e.ptW[2]=Math.min(2,st(k.normal,.55)),e.ptW[3]=1/Math.max(2,st(D.wobbleScale,9*o)),e.poolQ[0]=Math.max(0,Math.round(st(k.levels,0))),e.poolQ[1]=Math.min(1,Math.max(0,st(k.dither,0))),e.poolQ[2]=Math.min(1,Math.max(0,st(k.wobble,e.ptW[0]))),e.poolQ[3]=0,e.ptArrive=st(D.arrive,-1),e.ptBreath[0]=Math.min(.1,Math.max(0,st(D.breath,.02))),e.ptBreath[1]=e.ptBreath[0]>0?6.2831853*Math.floor(e.time[0]*10)/(10*Math.max(.5,fo(t,st(D.breathPeriod,4.2)))):0;let B=i.ramp;if(e.skyLv[0]=e.cls&&e.cls.far>=0?Math.min(4,Math.max(0,Math.round(st(i.levels,s.glow?3:0)))):0,e.skyLv[1]=Math.min(1,Math.max(0,st(i.dither,.2))),e.skyLv[2]=Math.max(0,st(i.radiusY,0)),e.skyLv[3]=B&&B.length>=e.skyLv[0]&&e.skyLv[0]>0?1:0,e.skyLv[3]>0)for(let rt=0;rt<4&&rt<B.length;rt++){let Tt=B[rt]||we;e.skyRamp[rt*3]=st(Tt[0],0),e.skyRamp[rt*3+1]=st(Tt[1],0),e.skyRamp[rt*3+2]=st(Tt[2],0)}let at=t.toeAlbedo;e.toe2[0]=at&&at.length>=2?Math.min(.9,Math.max(0,st(at[0],0))):0,e.toe2[1]=at&&at.length>=2?1/Math.max(1e-4,st(at[1],.05)):0,e.toe2[2]=Math.max(0,st(b.emissiveCut,0)),e.toe2[3]=at?Math.min(0,Math.max(-1,st(at[2],-1))):-1;for(let rt=0;rt<3;rt++){let Tt=rt===0?l.bg1:rt===1?l.bg2:l.bg3,_t=rt*4;Tt&&Tt.length>=3?(e.ambL[_t]=st(Tt[0],0)*H,e.ambL[_t+1]=st(Tt[1],0)*H,e.ambL[_t+2]=st(Tt[2],0)*H,e.ambL[_t+3]=1):e.ambL[_t+3]=0}let xt=t.areaGlow||we,At=xt.enabled===!1?null:t.areas,Ft=Math.max(0,st(xt.gain,1)),Rt=0;if(At&&At.length&&Ft>0){let rt=xt.color&&xt.color.length>=3?xt.color:w1,Tt=st(xt.spread,1),_t=Math.min(1,Math.max(0,st(xt.wobble,.25)));for(let Nt=0;Nt<At.length&&Rt<wa;Nt++){let jt=At[Nt];if(!jt||typeof jt.x!="number"||typeof jt.y!="number")continue;let oe=typeof jt.level=="number"?Math.round(Math.min(1,Math.max(0,jt.level))*8)/8:1;if(!(oe>0))continue;let q=Rt*4,ut=(jt.shape??xt.shape)==="pool";e.area[q]=jt.x,e.area[q+1]=jt.y,ut?(e.area[q+2]=Math.max(4,st(jt.w,80*o)*.5*Tt),e.area[q+3]=Math.max(4,st(jt.h,st(jt.w,80*o))*.5)):(e.area[q+2]=Math.max(4,st(jt.w,40*o)*.5*Tt),e.area[q+3]=Math.max(8,st(jt.h,st(xt.height,110*o))));let Et=jt.color&&jt.color.length>=3?jt.color:rt,pt=Ft*H*Math.max(0,st(jt.gain,1))*oe;e.areaCol[q]=Et[0],e.areaCol[q+1]=Et[1],e.areaCol[q+2]=Et[2],e.areaCol[q]*=pt,e.areaCol[q+1]*=pt,e.areaCol[q+2]*=pt,e.areaCol[q+3]=Math.min(1,Math.max(0,st(jt.onMaterial,st(xt.onMaterial,0)))),e.areaK[q]=ut?1:0,e.areaK[q+1]=Math.min(1,Math.max(0,st(jt.falloff,st(xt.falloff,1)))),e.areaK[q+2]=ut?_t:0,e.areaK[q+3]=o===1?0:1/(9*o),Rt++}let Mt=xt.levels||we;e.areaLv[0]=st(Mt[0],1),e.areaLv[1]=st(Mt[1],.55),e.areaLv[2]=st(Mt[2],.25)}e.areaCount=Rt;let bt=t.rim,it=bt&&typeof bt=="object"&&bt.enabled!==!1?Math.max(0,st(bt.gain,1)):0;if(it>0||bt&&(st(bt.emissive,0)>0||st(bt.glow,0)>0)&&bt.enabled!==!1){let rt=u,Tt=d;bt.dir&&bt.dir.length>=2&&(+bt.dir[0]||+bt.dir[1])&&(rt=+bt.dir[0]||0,Tt=+bt.dir[1]||0);let _t=Math.max(Math.abs(rt),Math.abs(Tt),1e-6);e.rim[0]=0-Math.round(rt/_t),e.rim[1]=0-Math.round(Tt/_t),e.rim[2]=Math.min(4,Math.max(1,Math.round(st(bt.width,1)))),e.rim[3]=bt.fg===!1?0:bt.fg==="all"?2:1;let Mt=bt.plane===!0;if(Mt){let oe=Math.hypot(rt,Tt)||1,q=Math.min(4,Math.max(1,st(bt.width,is.width))),ut=Math.round(q*Math.abs(rt)/oe),Et=Math.round(q*Math.abs(Tt)/oe);e.rimP[0]=rt>0?0-ut:ut,e.rimP[1]=Tt>0?0-Et:Et,e.rimP[2]=Math.min(24,Math.max(1,Math.round(st(bt.minThick,is.minThick*o)))),e.rimP[3]=0,e.rim[3]=bt.fg===!0?1:bt.fg==="all"?2:0}else e.rimP[0]=0,e.rimP[1]=0,e.rimP[2]=0,e.rimP[3]=0;let Nt=bt.color&&bt.color.length>=3?bt.color:c.color&&c.color.length>=3?c.color:g1;e.rimCol[0]=Nt[0]*it*H,e.rimCol[1]=Nt[1]*it*H,e.rimCol[2]=Nt[2]*it*H,e.rimCol[3]=1,e.rimK[0]=Math.max(0,st(bt.emissive,0)),e.rimK[1]=Math.max(0,st(bt.glow,0));let jt=Mt||bt.line===!0||bt.line!==!1&&(bt.solid!==void 0||bt.bloom!==void 0);e.rimK[2]=jt?1+Math.min(1,Math.max(0,st(bt.solid,Mt?is.solid:Zf))):0,e.rimK[3]=jt&&bt.bloom!==!0&&E.enabled!==!1?Math.max(.05,st(E.threshold,.95))*.98:0}else e.rimCol[0]=0,e.rimCol[1]=0,e.rimCol[2]=0,e.rimCol[3]=0,e.rimK[0]=0,e.rimK[1]=0,e.rimK[2]=0,e.rimK[3]=0,e.rimP[2]=0;let St=b.layers||we;for(let rt=0;rt<3;rt++){let Tt=rt===0?St.bg1:rt===1?St.bg2:St.bg3,_t=rt*4,Mt=Tt&&Tt.color;Mt&&Mt.length>=3?(e.fogL[_t]=st(Mt[0],0)*H,e.fogL[_t+1]=st(Mt[1],0)*H,e.fogL[_t+2]=st(Mt[2],0)*H,e.fogL[_t+3]=1):e.fogL[_t+3]=0,Tt&&typeof Tt.amount=="number"?(e.fogLK[_t]=2,e.fogLK[_t+1]=Math.min(1,Math.max(0,Tt.amount))):Tt&&typeof Tt.density=="number"?(e.fogLK[_t]=1,e.fogLK[_t+1]=Math.max(0,Tt.density)):(e.fogLK[_t]=0,e.fogLK[_t+1]=0)}e.post[0]=Math.max(0,st(E.quant,.05)),e.post[1]=Math.min(1,Math.max(0,st(F.ditherFar,0))),e.land[0]=Math.min(1,Math.max(0,st(E.land,Jf))),e.land[1]=Math.max(0,st(E.landGain,tu)),e.land[2]=Math.max(0,st(E.landMax,1.5))}function _1(t,e={}){let n=Math.max(16,Math.round(e.width??$f)),r=Math.max(16,Math.round(e.height??Wf)),a=n+2*va,o=r+2*va,s=e.depth,i=s?typeof s.glsl=="string"&&s.Z?s:Do(s):un,l=Object.freeze({width:a,height:o,depth:i,viewWidth:n,viewHeight:r,pad:va}),c=S=>Number.isInteger(S)?S.toFixed(1):String(S),f=`${i.glsl}#define VIEW_W ${c(n)}
#define VIEW_H ${c(r)}
#define VIEW_HALF vec2(${c(n/2)}, ${c(r/2)})
`,u=e.letterbox??[.027,.031,.039],d=new Float32Array([u[0],u[1],u[2],1]),m=e.autoResize!==!1,x=e.subpixel!==!1,F=!!e.debugGL,b=e.nopasses,w=b===!0||b==="1"||b==="true"||b==="all",E=new Set(Array.isArray(b)?b.map(String):typeof b=="string"&&!w?b.split(",").map(S=>S.trim()):[]),p=S=>!(w||E.has(S)),h,M,y=new Ki;y.defaultZ=i.Z.ACTOR;let R=new ti,U=new ei(n,r),L,$,H,W,C,V,et,K,nt=null,X=e.passes||{},_=S=>({name:S,factory:X[S]===!1||X[S]===null?null:X[S]||ls[S],pass:null,failed:!1,white:x1[S]}),v={sun:_("sun"),gi:_("gi"),shafts:_("shafts"),bloom:_("bloom")},A=Qf();A.frameZ0=i.frameZ;let I=we,Q=[],D=e.quality??"high",P=new Float64Array(4),Z=0,k=1,z=2,O=3,B=!1,at=!1,xt=!1,At=e.profile!==!1,Ft=performance.now(),Rt=e.scale??0,bt=0,it=0,St=new Float32Array(2),rt=Math.max(0,Math.min(128,(e.guard??Hf)|0)),Tt=null,_t=new Set,Mt,Nt=[],jt=[],oe=Math.round((i.playMax+.02)*255),q=new Set,ut={layer:null,zb:0};function Et(S,N){let tt=256,ht=-1;for(let vt=0;vt<jt.length;vt++){let zt=jt[vt],se=Math.floor(S-zt.x),qt=Math.floor(N-zt.y);if(se<0||qt<0||se>=zt.width||qt>=zt.height)continue;let dt=(qt*zt.width+se)*4,de=zt.aux[dt];de===0||de>oe||de>=tt||(tt=de,ht=zt.albedo[dt+3],ut.layer=zt,ut.zb=de)}return ht}let pt=0;function ft(){let S=0,N=0,tt=-1;if(jt.length===0){Gt.lightsInSolid=0;return}for(let ht=0;ht<fe;ht++){let vt=Xt[ht];!(vt.intensity>0)||!(vt.radius>0)||Et(vt.x,vt.y)<128||(S++,tt<0&&(tt=ht),N=Math.imul(N^ht+1,16777619),N=Math.imul(N^Math.round(vt.x),16777619),N=Math.imul(N^Math.round(vt.y),16777619))}Gt.lightsInSolid=S,S>0&&N!==pt&&q.size<64&&wt(tt),pt=N}function wt(S){let N=[],tt=0;for(let ht=S;ht<fe;ht++){let vt=Xt[ht];if(!(vt.intensity>0)||!(vt.radius>0))continue;let zt=Et(vt.x,vt.y);if(zt<128)continue;let se=vt.name||`${vt.kind}@${Math.round(vt.x)},${Math.round(vt.y)}`;q.has(se)||(q.add(se),tt++,N.length<4&&N.push(`${vt.name?`"${vt.name}"`:`#${ht}`} (${["plain","point","spark","glow"][vt.kind]||"plain"} at ${Math.round(vt.x)},${Math.round(vt.y)}: layer "${ut.layer.name}", occ ${zt}, z ${(ut.zb/255).toFixed(2)})`))}tt!==0&&console.warn(`[renderer] ${tt} light(s) sit INSIDE a play-plane occluder: ${N.join(", ")}${tt>N.length?`, +${tt-N.length} more`:""}. Blocked in every direction, such a light shows a hard star-shaped core and leaves the wall round it dark. Back walls, panels and fixtures behind the actors take occ 0 \u2014 brush({ z: Z.WALL, occ: 0 }) before painting them (a parallax-1 layer starts at occ 255) \u2014 or move the light out of the solid (stats.lightsInSolid counts them).`)}let gt=!1;function Ot(){if(gt||!I.palette)return;let S=I.lights,N=I.grade;if(!(S&&S.dither>qr.lights||N&&N.dither>qr.grade))return;gt=!0;let tt=A0(I);tt&&console.warn(`[renderer] ${tt}`)}let Dt=!1;function Y(){let S=I.ambient?I.ambient.ceiling:void 0,N=typeof S=="number"&&S>0?S:Kf,tt=0;for(let zt=0;zt<fe;zt++){let se=Xt[zt];if(!(se.intensity>0)||!(se.radius>0))continue;let qt=ai(se.color)*se.intensity;qt>tt&&(tt=qt)}let ht=ai(A.ambNear),vt=ai(A.sunColor)+tt;if(!(vt>1e-4)||!(ht>N*vt*1.02)){Gt.ambientCeiling=0;return}Gt.ambientCeiling=Math.round(ht/vt*100)/100,!(Dt||!S)&&(Dt=!0,console.warn(`[renderer] ambient ceiling: env.ambient.near (luma ${ht.toFixed(3)}) is ${Math.round(100*ht/vt)} % of the key (sun + the strongest light, luma ${vt.toFixed(3)}); past ${Math.round(N*100)} % the lit and the shaded side sit under one stop apart and the scene reads flat. Lower ambient.near (0.05\u20130.3 of the key) or raise the key; shade keeps its form through ambient.form and the toe, not through more fill (stats.ambientCeiling).`))}let Lt=1,ot=1,G=new Float64Array(4),Vt=new Uint32Array(G.buffer),Jt=-1,Zt=-1,Kt=!1,Wt=!1,ae=new Uint8Array(4),ce=e.shaftMarch===!0,ie=!0,_e=null,me=-1,We=!1,be=8,ue=!1,Xe=null,wn=e.skyMap!==!1,He=-1,kn="",Kn=NaN,De=0,Pe=0,xn=!1,Fe=!1,Pt=new Int32Array(10),Ae=new Int32Array(5),j=0,yt=new Int32Array(4),It=zr,Bt=gc({tier:()=>D,apply:(S,N)=>La(S,N)}),Xt=[],re=[],ne=[],fe=0,Ct={gAlbedo:null,gAux:null,gMat:null,matOn:!1,matTab:null,sun:null,gi:null,giDir:null,shafts:null,giRange:0},Ce=null,te=-1;function cn(S){if(Ce===S&&te===Ui()||(Ce=S,te=Ui(),!ac()))return;let N=S&&S.grade||we,tt=[];st(N.saturation,1)!==1&&tt.push(`grade.saturation ${N.saturation} shifts it (set 1, or paint the tone you want after the desaturation)`),st(N.shoulder,.6)<.999&&st(N.exposure,1)>1.5&&tt.push(`grade.exposure ${N.exposure} pushes it into the shoulder`),M.floatTargets||tt.push("no float render targets: bloom may still land on it"),S&&S.palette&&st(N.dither,.03)>.2&&tt.push("a wide grade.dither does not touch it, but a tone that is not a palette entry snaps to the nearest one"),tt.length&&console.warn(`[renderer] an unlit material's fixed tone is not exact under this env: ${tt.join("; ")}.`)}let Le,Ht,kt={gl:null,caps:null,width:a,height:o,viewWidth:n,viewHeight:r,pad:va,gAlbedo:null,gAux:null,scene:null,env:we,time:0,dt:0,frame:0,camera:{x:0,y:0},cameraF:{x:0,y:0},quality:D,timer:null,lights:ne,sunTex:null,giTex:null,shaftsTex:null,fieldStatic:!1,sceneStatic:!1,sceneEmpty:!1,giFull:!1,guard:0,sceneWide:null,gAlbedoWide:null,skyMap:null},xe={gbuffer:0,extract:0,sun:0,gi:0,shafts:0,composite:0,fx:0,bloom:0,lut:0,ui:0,present:0,total:0},Gt={frame:0,drawCalls:0,instances:0,batchInstances:0,fxInstances:0,uiInstances:0,lights:0,submitMs:xe,passMs:xe,gpuMs:null,giSkipped:"none",calibration:null,glErrors:0,contextLost:!1,scale:1,lutBuildMs:0,lightFreezes:0,lightFreezeCams:0,lightFreezeMs:0,restoreMs:[0,0],skyMap:{bakes:0,partial:0,views:0,done:0,ready:!1,tier:"",bytes:0},autoTier:"",gpuBytes:0,passesOff:[],points:0,pointCandidates:0,lightBudget:null,lightsInSolid:0,ambientCeiling:0,key:{sun:0,shadows:0,cast:0,cookie:0,drift:0,shafts:0,rim:0,farShadow:0,cloud:0,cookieFar:0}};function en(){let S=Gt.key,N=I.sun||we,tt=N.cookie||we,ht=N.cast||we,vt=I.shafts,zt=N.enabled!==!1&&ai(A.sunColor)>1e-4;S.sun=zt?Math.round(ai(A.sunColor)*1e3)/1e3:0,S.shadows=zt&&st(N.shadowLength,90)>0?Math.min(1,Math.max(0,st(N.shadowStrength,1))):0,S.cast=zt&&ht.enabled!==!1&&st(ht.dist,160)>0?1:0,S.cookie=zt?Math.min(1,Math.max(0,st(tt.contrast,0))):0,S.drift=S.cookie>0?Math.abs(Gr(I,st(tt.speed,0))):0,S.cloud=S.cookie>0&&tt.kind==="cloud"?1:0,S.cookieFar=S.cookie>0?Math.min(1,Math.max(0,st(tt.far,0))):0,S.shafts=vt&&typeof vt=="object"&&vt.enabled!==!1?Math.max(0,st(vt.intensity,.75)):0,S.rim=A.rimCol[3]>.5?A.rimP[2]>.5?3:A.rimK[2]>.5?2:1:0,S.farShadow=A.far2[0]}let gn=new Set,Dn=new Set;function Xn(S,N=!1){if(S.pass=null,S.failed=!1,!(!N&&!p(S.name)||!S.factory)){try{if(S.pass=S.factory(h,M,l),!S.pass||typeof S.pass.render!="function")throw new Error("factory did not return a pass");typeof S.pass.setQuality=="function"&&S.pass.setQuality(D)}catch(tt){S.pass=null,S.failed=!0,console.warn(`[renderer] ${S.name} pass could not be created \u2014 using a neutral texture.`,tt)}Yt()}}function hn(){Gt.passesOff.length=0;for(let S of["sun","gi","shafts","bloom"])(!v[S].pass||v[S].failed||_t.has(S))&&Gt.passesOff.push(S)}function yn(){let S=v.gi.pass;S&&!v.gi.failed&&typeof S.resetHistory=="function"&&S.resetHistory();let N=v.bloom.pass;N&&!v.bloom.failed&&typeof N.resetHistory=="function"&&N.resetHistory(),Jt=-1,Zt=-1}function on(){h.bindFramebuffer(h.FRAMEBUFFER,null),h.readPixels(0,0,1,1,h.RGBA,h.UNSIGNED_BYTE,ae)}function Zn(S){mn._frame(),mn._frame(),on();let N=performance.now();for(let ht=0;ht<S;ht++)mn._frame();on();let tt=performance.now();return on(),(tt-N-(performance.now()-tt))/S}function Pn(S){D=S,kt.quality=S;for(let ht of["sun","gi","shafts","bloom"]){let vt=v[ht];if(vt.pass&&!vt.failed&&typeof vt.pass.setQuality=="function")try{vt.pass.setQuality(S)}catch(zt){console.warn(`[renderer] ${ht}.setQuality failed`,zt)}}let N=v.gi.pass;!(S!=="low"&&N&&!v.gi.failed&&(typeof N.wantsGuard!="function"||N.wantsGuard(S)))&&!at&&L&&(L.freeWide(),Tt&&(Tt.dispose(),Tt=null)),Jt=-1,Zt=-1,ue=!1}function La(S,N){if(Pn(S),Gt.autoTier=S,typeof mn.onAutoQuality=="function")try{mn.onAutoQuality(S,N)}catch(tt){console.warn("[renderer] onAutoQuality threw",tt)}}function ua(){!Bt.on||Kt||Bt.frame(performance.now())}function Va(S){Bt.on&&Bt.hold(S,performance.now())}function qn(){Bt.on&&Bt.newScene(performance.now())}function er(){if(We)return!0;if(Qt!==-1&&I===_e&&ot===me&&(Gt.frame&15)!==0)return!1;_e=I,me=ot;let S=Se();return S===Qt?!1:(Qt=S,!0)}function Ie(){let S=At?performance.now():0,N=Ph(be)===!0;if(We=N,!N){let tt=v.shafts.pass;if(tt&&!v.shafts.failed&&typeof tt.freezeRelease=="function")try{tt.freezeRelease()}catch{}}At&&(Gt.lightFreezeMs=performance.now()-S),Va(8),ue=!1}let ye=96,ve=1,g=24,T=96;function J(){let S=null;for(let N=0;N<Q.length;N++){let tt=Q[N],ht=tt&&tt.parallax;tt&&(!ht||ht[0]===1&&ht[1]===1)&&(!S||tt.name==="play")&&(S=tt)}return S&&(S.width|0)>0&&(S.height|0)>0?S:null}function lt(){let S=I.gi||we;return Math.round((st(S.skyBelow,1)*7.9+st(S.solidDepth,4)*.61+st(S.sceneScale,1)*2.11+rt*.0131)*1e3)|0}function ct(S,N,tt,ht){let vt=Pt[2],zt=Pt[3],se=0,qt=0,dt=vt,de=zt;tt>0&&ht>0&&(se=Math.max(0,Math.floor(S)),qt=Math.max(0,Math.floor(N)),dt=Math.min(vt,Math.ceil(S+tt)),de=Math.min(zt,Math.ceil(N+ht))),Ae[4]&&(se=Math.min(se,Ae[0]),qt=Math.min(qt,Ae[1]),dt=Math.max(dt,Ae[2]),de=Math.max(de,Ae[3])),Ae[0]=se,Ae[1]=qt,Ae[2]=dt,Ae[3]=de,Ae[4]=1,j=Gt.frame}function mt(S,N=!1){let tt=v.gi.pass,ht=Xe,vt=wn&&!!ht&&ht.ok&&!!tt&&!v.gi.failed&&!_t.has("gi")&&typeof tt.bakeSky=="function";if(!vt||D==="low"||L.pending>0){if(!vt&&ht&&(ht.map||ht.building))ht.cancel(),ht.release(),He=-1,Pe=0,De=0,xn=!1;else if(ht&&ht.building&&D==="low"&&(ht.cancel(),He=-1,De=Pe,xn=!1,Fe=!1,tt&&typeof tt.bakeSky=="function"))try{tt.bakeSky(null)}catch{}kt.skyMap=null,Gt.skyMap.ready=!1;return}let zt=ht,se=(I.gi||we).sky;if(!zt.building&&!(se&&(se[0]>0||se[1]>0||se[2]>0))){kt.skyMap=null,Gt.skyMap.ready=!1;return}if(He!==ot||Pe>0&&De>=Pe&&(Kn!==lt()||It.indexOf(D)>It.indexOf(kn))){let qt=He!==ot;He=ot,Ae[4]=0;let dt=J();if(zt.cancel(),Pe=0,De=0,xn=!1,Fe=!1,!dt||!zt.begin(dt.x|0,dt.y|0,dt.width|0,dt.height|0,null,!qt))zt.release();else{let de=dt.width|0,ze=dt.height|0,pn=Math.max(0,de-n),ke=Math.max(0,ze-r),Mn=pn>0?Math.ceil(pn/(n-ye))+1:1,he=ke>0?Math.ceil(ke/(r-ye))+1:1;Pt[0]=dt.x|0,Pt[1]=dt.y|0,Pt[2]=de,Pt[3]=ze,Pt[4]=Mn,Pt[5]=he,Pt[6]=Mn>1?Math.max(1,Math.round(n-pn/(Mn-1))):1,Pt[7]=he>1?Math.max(1,Math.round(r-ke/(he-1))):1,Pe=Mn*he,xn=qt,kn=D,Kn=lt(),Gt.skyMap.bakes++,Gt.skyMap.views=Pe,Gt.skyMap.tier=D}}else Ae[4]&&Pe>0&&De>=Pe&&(S||Gt.frame-j>=g)&&(Ae[4]=0,zt.begin(Pt[0],Pt[1],Pt[2],Pt[3],null,!0)&&(De=0,Fe=!1,kn=D,Gt.skyMap.partial++));if(De<Pe&&zt.building&&(S||!N)){let qt=Pt[4],dt=Pt[5],de=Math.max(0,Pt[2]-n),ze=Math.max(0,Pt[3]-r),pn=typeof tt.wantsGuard!="function"||tt.wantsGuard(D)?rt:0,ke=A.camF[0],Mn=A.camF[1],he=A.camI[0],Cn=A.camI[1],fn=A.gain[0],rn=A.gain[1];A.gain[0]=0,A.gain[1]=0;let Fn=S?Pe:ve,fr=!0;try{for(;De<Pe&&Fn>0;){let zo=De%qt,Vs=De/qt|0,ur=Pt[0]+(qt>1?Math.round(zo*de/(qt-1)):0),Yr=Pt[1]+(dt>1?Math.round(Vs*ze/(dt-1)):0);if(De++,Fe){let hr=ur-Pt[0],dr=Yr-Pt[1];if(hr>=yt[0]+yt[2]||hr+n<=yt[0]||dr>=yt[1]+yt[3]||dr+r<=yt[1])continue}if(Fn--,A.camF[0]=ur,A.camF[1]=Yr,A.camI[0]=ur,A.camI[1]=Yr,L.render(A,null),pn>0){L.renderWide(A,null,pn);let hr=L.wideTarget;(!Tt||Tt.target.width!==a+2*pn)&&(Tt&&Tt.dispose(),Tt=ts(h,M,{width:a+2*pn,height:o+2*pn})),Tt.render(hr.tex[0],hr.tex[1],A,re,0,pn),$.copyFrom(Tt.target,pn),kt.sceneWide=Tt.texture,kt.gAlbedoWide=hr.tex[0],kt.guard=pn}else $.render(L.albedo,L.aux,A,re,0),kt.sceneWide=null,kt.gAlbedoWide=null,kt.guard=0;kt.gAlbedo=L.albedo,kt.gAux=L.aux,kt.scene=$.texture,kt.env=I,kt.camera.x=ur,kt.camera.y=Yr,kt.cameraF.x=ur,kt.cameraF.y=Yr,kt.quality=D;let $n=tt.bakeSky(kt);if(!$n){fr=!1;break}zt.add($n.tex,$n.dir,ur,Yr,Pt[6],Pt[7]),Gt.skyMap.done=De}}catch(zo){fr=!1,console.warn("[renderer] sky map bake failed \u2014 the GI pass traces the sky per frame.",zo)}if(A.gain[0]=fn,A.gain[1]=rn,A.camF[0]=ke,A.camF[1]=Mn,A.camI[0]=he,A.camI[1]=Cn,kt.camera.x=he,kt.camera.y=Cn,kt.cameraF.x=ke,kt.cameraF.y=Mn,Yt(),!fr)zt.cancel(),xn&&zt.release(),De=Pe,xn=!1,Fe=!1,wn=!1;else if(De>=Pe){zt.finish(),xn=!1,Fe=!1;try{tt.bakeSky(null)}catch{}}Jt=-1,Zt=-1,Va(4),ue=!1}kt.skyMap=zt.map,Gt.skyMap.ready=!!kt.skyMap,Gt.skyMap.bytes=zt.bytes}function $t(){let S=Yl(t);h=S.gl,M=S.caps,kt.gl=h,kt.caps=M,Jl(h,f),et=Qe(h,{width:1,height:1,data:new Uint8Array([255,255,255,255])}),K=Qe(h,{width:1,height:1,data:new Uint8Array([0,0,0,255])}),L=zc(h,M,l),$=ts(h,M,l),Tt=null,Xe=null;try{Xe=Uf(h,M,l,{pad:va})}catch(tt){console.warn("[renderer] sky map unavailable \u2014 the GI pass traces the sky per frame.",tt)}He=-1,Pe=0,De=0,xn=!1,Fe=!1,Ae[4]=0,kt.skyMap=null,H=Pc(h,M,l),W=nf(h,M,l),C=ff(h,{width:n,height:r},l),V=null,y.init(h),R.init(h,l),U.init(h),Xn(v.sun),Xn(v.gi),Xn(v.shafts),Xn(v.bloom),hn(),nt=e.gpuTiming&&M.timerExt?tc(h,M):null,Gt.gpuMs=nt?nt.results:null;let N=typeof mn.onContextRestored=="function";L.setLayers(Q,N?{...Mt||we,restore:!0}:Mt),A.cls=L.classes,Qt=-1,ot++,A.frz[2]=0,A.frzTex=null,Lt++,Jt=-1,Zt=-1,Ct.gAlbedo=L.albedo,Ct.gAux=L.aux,Ct.gMat=L.mat,Ct.sun=et,Ct.gi=K,Ct.giDir=null,Ct.shafts=K,Le=K,Ht=H.texture,xt=!1,Yt()}function Yt(){h.disable(h.BLEND),h.disable(h.DEPTH_TEST),h.disable(h.SCISSOR_TEST),h.disable(h.CULL_FACE),h.disable(h.STENCIL_TEST),h.depthMask(!1),h.colorMask(!0,!0,!0,!0),h.bindVertexArray(null),h.activeTexture(h.TEXTURE0)}let Qt=-1,Ke=96,nn=1,dn=1,ha=[.45,.95],Ue=new Float64Array(1),nr=new Uint32Array(Ue.buffer),Ut=(S,N)=>(Ue[0]=typeof N=="number"?N:N===!1?-1:N==null?-2:1,Math.imul(Math.imul(S^nr[0],16777619)^nr[1],16777619));function Se(){let S=I.shafts||we,N=S.source||I.sky&&I.sky.glow||we,tt=S.streak||we,ht=I.well||we,vt=S.sources&&S.sources[0]||we,zt=S.dir||I.sun&&I.sun.dir||we,se=S.origin||we,qt=S.color||we,dt=2166136261^ot;dt=Ut(dt,S.enabled),dt=Ut(dt,S.intensity),dt=Ut(dt,S.decay),dt=Ut(dt,S.density),dt=Ut(dt,S.zNear),dt=Ut(dt,S.zFar),dt=Ut(dt,S.zFrame),dt=Ut(dt,S.occlusion),dt=Ut(dt,S.midOcclusion),dt=Ut(dt,S.softness),dt=Ut(dt,S.sourceDepth),dt=Ut(dt,S.farGain),dt=Ut(dt,S.glowWeight),dt=Ut(dt,S.skyLum),dt=Ut(dt,S.noise),dt=Ut(dt,S.mode==="radial"?1:0),dt=Ut(dt,N.x),dt=Ut(dt,N.y),dt=Ut(dt,N.radius),dt=Ut(dt,N.radiusY),dt=Ut(dt,N.power),dt=Ut(dt,vt.worldX),dt=Ut(dt,vt.x),dt=Ut(dt,vt.y),dt=Ut(dt,vt.radius),dt=Ut(dt,vt.radiusY),dt=Ut(dt,vt.weight),dt=Ut(dt,ht.x),dt=Ut(dt,ht.y),dt=Ut(dt,ht.parallax),dt=Ut(dt,vt.worldY),dt=Ut(dt,zt[0]),dt=Ut(dt,zt[1]),dt=Ut(dt,se[0]),dt=Ut(dt,se[1]),dt=Ut(dt,qt[0]),dt=Ut(dt,qt[1]),dt=Ut(dt,qt[2]),dt=Ut(dt,tt.scale),dt=Ut(dt,tt.count),dt=Ut(dt,tt.contrast),dt=Ut(dt,S.peak),dt=Ut(dt,S.peakNear),dt=Ut(dt,(S.peakRange||we)[0]),dt=Ut(dt,(S.peakRange||we)[1]);let de=S.sources&&S.sources[1]||we;return dt=Ut(dt,de.worldX),dt=Ut(dt,de.worldY),dt=Ut(dt,de.x),dt=Ut(dt,de.y),dt=Ut(dt,de.radius),dt=Ut(dt,de.radiusY),dt=Ut(dt,de.weight),dt>>>0}let qe=null,vr=!1,Qn=-1,sn=-1,Be=-1,bn=0,Gn=-1,wr=(S,N)=>{let tt=[];for(let ht=0;ht<S;ht+=N)tt.push(ht);return tt.push(S),tt},Ka=(S,N)=>Math.round(S*N)>>1;function Ph(S){let N=L.classes,tt=v.shafts,ht=tt.pass,vt=bn>0&&Gn===ot;if(bn>0&&bn--,vr||(Be=ot),qe&&(qe.epoch!==ot||qe.pass!==ht)&&(qe=null,Qt=Se(),_e=I,me=ot),!ht||tt.failed||_t.has("shafts")||N.far<0||!ht.canFreeze||!(N.farPar[0]>0)||!(N.farPar[1]>0)){qe=null,Qn=ot,A.frz[2]=0,A.frzTex=null,A.frzBand.fill(0);return}let zt=qe;if(!zt){let $n=N.farPar[0],hr=N.farPar[1],dr=ht.outWidth,Un=ht.outHeight,Vr=Math.max(1,Math.round(2/$n)),Kr=Math.max(1,Math.round(2/hr)),zi=Math.floor(N.camRange[0]/Vr),Fi=Math.floor(N.camRange[1]/Kr),Dl=zi>0&&Fi>0,jh=Math.max(1,Math.ceil((zi+1)/(Dl?16:Ke))),Xh=Math.max(1,Math.ceil((Fi+1)/(Dl?10:Ke))),Pl=[];for(let Qa=0;Qa<N.count;Qa++)(Qa===N.world||N.kind[Qa]===1&&N.z[Qa]>i.bgStart-.02)&&Pl.push(Qa);zt={epoch:ot,pass:ht,ow:dr,oh:Un,bx:Vr,by:Kr,lx:wr(zi,jh),ly:wr(Fi,Xh),ids:Pl,camX1:zi*Vr,camY1:Fi*Kr,ys:[],at:0,slices:0,tier:D},sn!==ot&&(A.frz[2]=0,A.frzTex=null,A.frzBand.fill(0))}let{ow:se,oh:qt,bx:dt,by:de,lx:ze,ly:pn,ids:ke,camX1:Mn,camY1:he}=zt,Cn=ze.length*pn.length,rn=!(S>0)||vr||Wt||Kt||!vt?Cn:Math.min(Cn,zt.at+(S|0)),Fn=A.camF[0],fr=A.camF[1],zo=A.camI[0],Vs=A.camI[1],ur=!0,Yr=!1;try{for(qe||(zt.ys=ht.freezeBegin(ke.map($n=>({w:se+Ka(Mn,N.px[$n]),h:qt+Ka(he,N.py[$n])}))),qe=zt);zt.at<rn&&ur;zt.at++){let $n=zt.at%ze.length,hr=zt.at/ze.length|0,dr=ze[$n]*dt,Un=pn[hr]*de;if(A.camF[0]=dr,A.camF[1]=Un,A.camI[0]=dr,A.camI[1]=Un,L.render(A,null),kt.gAlbedo=L.albedo,kt.gAux=L.aux,kt.env=I,kt.time=0,kt.dt=0,kt.camera.x=dr,kt.camera.y=Un,kt.cameraF.x=dr,kt.cameraF.y=Un,kt.quality=zt.tier,!(ht.render(kt)instanceof WebGLTexture)){ur=!1;break}for(let Kr=0;Kr<ke.length;Kr++)ht.freezeAdd(Kr,Ka(dr,N.px[ke[Kr]]),Ka(Un,N.py[ke[Kr]]));zt.at===0&&kt.shaftBeam&&A.frzBeam.set(kt.shaftBeam)}if(zt.slices++,ur&&zt.at>=Cn){let $n=I.shafts||we,hr=[];for(let Un=0;Un<ke.length;Un++)hr.push(ke[Un]===N.far?st($n.peak,nn):st($n.peakNear,dn));let dr=$n.peakRange||we;ht.freezeEnd(hr,st(dr[0],ha[0]),st(dr[1],ha[1])),A.frzBand.fill(0);for(let Un=0;Un<ke.length;Un++){let Vr=ke[Un]*4;A.frzBand[Vr]=zt.ys[Un],A.frzBand[Vr+1]=se+Ka(Mn,N.px[ke[Un]]),A.frzBand[Vr+2]=qt+Ka(he,N.py[ke[Un]]),A.frzBand[Vr+3]=1}Yr=!0}}catch($n){ur=!1,console.warn("[renderer] light freeze failed \u2014 the shafts pass runs per frame.",$n)}if(A.camF[0]=Fn,A.camF[1]=fr,A.camI[0]=zo,A.camI[1]=Vs,kt.quality=D,Yt(),ur&&!Yr)return!0;if(qe=null,Qn=ot,!ur||!ht.frozenTexture){A.frz[2]=0,A.frzTex=null,A.frzBand.fill(0);return}A.frzTex=ht.frozenTexture,A.frz[0]=1/ht.frozenWidth,A.frz[1]=1/ht.frozenHeight,A.frz[2]=1,sn=ot,Gt.lightFreezes++,Gt.lightFreezeCams=Cn}let Ls=-1,da=null,vi=null,Ra=0,Ai=0,ki=0,Ti=0,Tl=-1,Rs=0,Si=!1,Is="",Sl=12,Ao=64,gr=new Int32Array(Sl*4),Br=0,Jn=new Int32Array(Ao*4),Za=new Int32Array(Ao*4),ko=new Int32Array(Ao*4),ma=new Float32Array(Ao*4),Os=0;function El(){To=Os;for(let S=0;S<To;S++){let N=S*4,tt=Math.floor(ma[N]-ki),ht=Math.floor(ma[N+1]-Ti);Jn[N]=tt,Jn[N+1]=ht,Jn[N+2]=Math.ceil(ma[N]+ma[N+2]-ki)-tt,Jn[N+3]=Math.ceil(ma[N+1]+ma[N+3]-Ti)-ht}}let To=0,Ns=0;function Ch(S,N,tt,ht,vt){if(Rs++,S!==Is||Br<0)return;if(Br>=Sl){Br=-1;return}let zt=Br*4;gr[zt]=N|0,gr[zt+1]=tt|0,gr[zt+2]=ht|0,gr[zt+3]=vt|0,Br++}function zl(S,N,tt,ht,vt){let zt=da,se=S.albedo,qt=S.aux,dt=Math.max(0,N),de=Math.max(0,tt),ze=Math.min(Ra,N+ht),pn=Math.min(Ai,tt+vt);for(let ke=de;ke<pn;ke++)for(let Mn=dt,he=(ke*Ra+dt)*4,Cn=(ke*Ra+dt)*2;Mn<ze;Mn++,he+=4,Cn+=2)zt[Cn]=qt[he],zt[Cn+1]=se[he+3]}function Fl(S){let N=da;for(let tt=0;tt<To;tt++){let ht=tt*4,vt=Math.max(0,Jn[ht]),zt=Math.max(0,Jn[ht+1]),se=Math.min(Ra,Jn[ht]+Jn[ht+2]),qt=Math.min(Ai,Jn[ht+1]+Jn[ht+3]);for(let dt=zt;dt<qt;dt++)for(let de=vt,ze=(dt*Ra+vt)*2;de<se;de++,ze+=2)N[ze]=S,N[ze+1]=255}Za.set(Jn),Ns=To}function Uh(){let S=v.sun,N=S.pass;if(!N||S.failed||typeof N.setCasterMap!="function")return;let tt=J(),ht=tt&&tt.albedo&&tt.aux?tt:null,vt=ht?ht.width|0:0,zt=ht?ht.height|0:0,se=Lt-Tl,qt=Rs,dt=Si;if(Tl=Lt,Rs=0,Si=!1,!ht||!(vt>0&&zt>0)||ht.albedo.length<vt*zt*4||ht.aux.length<vt*zt*4){N.setCasterMap(null),vi=null,Br=0,Is="",Ns=0;return}let de=vt*zt,ze=typeof N.objZByte=="number"?N.objZByte:108,pn=vi===ht.albedo&&Ra===vt&&Ai===zt&&!!da&&Br>=0&&se===qt&&typeof N.updateCasterMap=="function"&&N.hasCasterMap;try{if(pn){let ke=da;for(let he=0;he<Br;he++)zl(ht,gr[he*4],gr[he*4+1],gr[he*4+2],gr[he*4+3]);let Mn=dt?Ns:0;for(let he=0;he<Mn;he++)zl(ht,Za[he*4],Za[he*4+1],Za[he*4+2],Za[he*4+3]);ko.set(Za),dt&&El(),Fl(ze);for(let he=0;he<Br;he++)N.updateCasterMap(ke,vt,gr[he*4],gr[he*4+1],gr[he*4+2],gr[he*4+3]);for(let he=0;he<Mn;he++)N.updateCasterMap(ke,vt,ko[he*4],ko[he*4+1],ko[he*4+2],ko[he*4+3]);if(dt)for(let he=0;he<To;he++)N.updateCasterMap(ke,vt,Jn[he*4],Jn[he*4+1],Jn[he*4+2],Jn[he*4+3])}else{(!da||da.length<de*2)&&(da=new Uint8Array(de*2)),Ra=vt,Ai=zt,ki=ht.x||0,Ti=ht.y||0,vi=ht.albedo,Is=ht.name||"";let ke=ht.albedo,Mn=ht.aux,he=da;for(let Cn=0,fn=0,rn=0;Cn<de;Cn++,fn+=4,rn+=2)he[rn]=Mn[fn],he[rn+1]=ke[fn+3];El(),Fl(ze),N.setCasterMap(he,vt,zt,ki,Ti)}}catch(ke){console.warn("[renderer] world-space shadow mask failed \u2014 the sun pass marches the screen.",ke);try{N.setCasterMap(null)}catch{}vi=null}Br=0,Yt()}let Ds=["gbuffer","extract","sun","gi","shafts","composite","fx","bloom","lut","ui","present"],Ps=0,Cs=1,Us=2,Bs=3,js=4,Xs=5,qs=6,Gs=7,$s=8,Ws=9,Hs=10,br=new Float64Array(Ds.length),So=!1,Ys=16;function Ar(S){nt&&nt.begin(Ds[S]),So&&(P[z]=performance.now())}function kr(S){if(So&&(br[S]=performance.now()-P[z]),nt&&nt.end(),F){let N=h.getError();N!==h.NO_ERROR&&N!==h.CONTEXT_LOST_WEBGL&&(Gt.glErrors++,gn.has(S)||(gn.add(S),console.error(`[renderer] GL error 0x${N.toString(16)} after pass "${Ds[S]}"`)))}}function Ei(S,N){let tt=S.white?et:K;if(!S.pass||S.failed||_t.has(S.name))return tt;let ht=tt;try{let vt=N?S.pass.render(kt,N):S.pass.render(kt);if(!(vt instanceof WebGLTexture))throw new Error("render() did not return a WebGLTexture");ht=vt}catch(vt){S.failed=!0,hn(),console.warn(`[renderer] ${S.name} pass failed \u2014 disabled, using a neutral texture.`,vt)}return Yt(),ht}let Eo=null;if(m&&typeof ResizeObserver<"u"){Eo=new ResizeObserver(S=>{let N=S[S.length-1],tt=N.devicePixelContentBoxSize;if(tt&&tt[0])bt=tt[0].inlineSize,it=tt[0].blockSize;else{let ht=window.devicePixelRatio||1,vt=N.contentBoxSize&&N.contentBoxSize[0];bt=Math.round((vt?vt.inlineSize:N.contentRect.width)*ht),it=Math.round((vt?vt.blockSize:N.contentRect.height)*ht)}});try{Eo.observe(t,{box:"device-pixel-content-box"})}catch{Eo.observe(t)}}function Bh(){if(!m)return;let S=bt,N=it;if(!(S>0&&N>0)){let tt=typeof window<"u"&&window.devicePixelRatio||1;S=Math.round((t.clientWidth||0)*tt),N=Math.round((t.clientHeight||0)*tt)}S>0&&N>0&&(t.width!==S||t.height!==N)&&(t.width=S,t.height=N)}let Ll=S=>{S.preventDefault(),at=!0,Gt.contextLost=!0,B=!1},Rl=()=>{try{let S=performance.now();$t(),at=!1,Gt.contextLost=!1;let N=performance.now();typeof mn.onContextRestored=="function"&&mn.onContextRestored(),Gt.restoreMs[0]=N-S,Gt.restoreMs[1]=performance.now()-N}catch(S){console.error("[renderer] could not rebuild GL resources after context restore",S)}};t.addEventListener("webglcontextlost",Ll),t.addEventListener("webglcontextrestored",Rl);function Il(S,N){let tt=L.classes;switch(S){case"final":return W.render(Ht,Le,Ct.gAux,A,tt,!0,N,Ct.gAlbedo);case"prelut":return W.render(Ht,Le,Ct.gAux,A,tt,!1,N,Ct.gAlbedo);case"albedo":case"depth":case"normal":case"emissive":case"occluder":return W.renderDebug(S,Ct.gAlbedo,Ct.gAux,Ct.gAlbedo,tt,1,N);case"scene":return W.renderDebug("scene",Ct.gAlbedo,Ct.gAux,$.texture,tt,1,N);case"sun":return W.renderDebug("sun",Ct.gAlbedo,Ct.gAux,Ct.sun,tt,1,N);case"shadow":return W.renderDebug("shadow",Ct.gAlbedo,Ct.gAux,Ct.sun,tt,1,N);case"material":case"occlusion":return W.renderDebug(S,Ct.gAlbedo,Ct.gAux,Ct.gMat,tt,1,N);case"gi":return W.renderDebug("gi",Ct.gAlbedo,Ct.gAux,Ct.gi,tt,2,N);case"shafts":return W.renderDebug("shafts",Ct.gAlbedo,Ct.gAux,Ct.shafts,tt,2,N);case"bloom":return W.renderDebug("linear",Ct.gAlbedo,Ct.gAux,Le,tt,1,N);case"hdr":return W.renderDebug("linear",Ct.gAlbedo,Ct.gAux,Ht,tt,1,N);case"fog":case"light":case"lightstops":case"haze":{let ht=H.render(Ct,A,S==="fog"?Zo.fog:S==="haze"?Zo.haze:Zo.light,H.scratch);return S==="light"?W.renderDebug("lightHatch",Ct.gAlbedo,Ct.gAux,ht,tt,.5,N):S==="lightstops"?W.renderDebug("lightStops",Ct.gAlbedo,Ct.gAux,ht,tt,1,N):W.renderDebug("linear",Ct.gAlbedo,Ct.gAux,ht,tt,S==="haze"?2:1,N)}default:return Dn.has(S)||(Dn.add(S),console.warn(`[renderer] unknown debugView "${S}" \u2014 showing final`)),W.render(Ht,Le,Ct.gAux,A,tt,!0,N,Ct.gAlbedo)}}let Ol=S=>S==="final"||S==="prelut"||!Yf.includes(S),Nl=null,mn={canvas:t,get gl(){return h},get caps(){return M},width:n,height:r,bufWidth:a,bufHeight:o,depth:i,batch:y,fx:R,ui:U,debugView:"final",stats:Gt,ctx:kt,camera:{x:0,y:0},time:0,get quality(){return D},get layout(){return C.layout},setEnvironment(S){I=S||we},get environment(){return I},frameLights(){let S=["pool","point","spark","glow"],N=[];for(let tt=0;tt<fe;tt++){let ht=Xt[tt];N.push({name:ht.name,x:ht.x,y:ht.y,radius:ht.radius,kind:S[ht.kind]||"pool",intensity:ht.intensity,color:[ht.color[0],ht.color[1],ht.color[2]]})}return N},setLayers(S,N){Q=S||[],Mt=N,jt.length=0,q.clear(),pt=0,Dt=!1;let tt=A.playExt;tt[0]=tt[1]=Aa,tt[2]=tt[3]=-Aa;for(let zt of Q){let se=zt&&zt.parallax,qt=zt?zt.width|0:0,dt=zt?zt.height|0:0;if(!zt||se&&(se[0]!==1||se[1]!==1)||qt<=0||dt<=0)continue;let de=zt.x|0,ze=zt.y|0;de<tt[0]&&(tt[0]=de),ze<tt[1]&&(tt[1]=ze),de+qt-1>tt[2]&&(tt[2]=de+qt-1),ze+dt-1>tt[3]&&(tt[3]=ze+dt-1)}tt[2]<tt[0]&&(tt[0]=tt[1]=-Aa,tt[2]=tt[3]=Aa);for(let zt of Q)!zt||!zt.aux||!zt.albedo||!zt.parallax||zt.parallax[0]!==1||zt.parallax[1]!==1||N&&N.keep&&N.keep.indexOf(zt.name)<0||jt.push(zt);let ht=N&&N.keep?N.keep:null,vt=Q.length!==Nt.length;for(let zt=0;zt<Q.length&&!vt;zt++){let se=Q[zt],qt=Nt[zt];(!se||se!==qt&&se.albedo!==qt)&&(vt=!0)}Nt.length=0;for(let zt=0;zt<Q.length;zt++){let se=Q[zt];Nt.push(se?!ht||ht.indexOf(se.name)>=0?se.albedo:se:null)}at||L.setLayers(Q,N),Lt++,vt&&(ot++,A.darkEnv=null),vt?(yn(),qn()):ct(0,0,0,0),ue=!1},get layersPending(){return at?0:L.pending},get layerStats(){return L.stats},updateLayerRect(S,N,tt,ht,vt){if(at)return!1;Ch(S,N,tt,ht,vt);let zt=J();return zt&&zt.name===S&&ct(N,tt,ht,vt),Lt++,L.updateLayerRect(S,N,tt,ht,vt)},setScreenShake(S,N){St[0]=+S||0,St[1]=+N||0},setZoom(S,N,tt){C.setZoom(S,N,tt)},get zoom(){return C.zoom},setDarkMap(S,N,tt,ht){let vt=A.darkMap;if(S|=0,N|=0,!tt||!(S>0&&N>0)||tt.length<S*N)return mn.clearDarkMap(),!1;let zt=S*N,se=0;for(let qt=0;qt<zt;qt++)se+=tt[qt];return vt.cols=S,vt.rows=N,vt.data=tt,vt.x=ht?st(ht.x,0):0,vt.y=ht?st(ht.y,0):0,vt.tile=ht?Math.max(1,st(ht.tile,8)):8,vt.mean=se/(255*zt),vt.on=!0,vt.version++,ue=!1,!0},clearDarkMap(){let S=A.darkMap;!S.on&&!S.data||(S.on=!1,S.data=null,S.mean=1,S.version++,ue=!1)},get darkMap(){return A.darkMap.on?A.darkMap:null},setCasterRects(S,N){let tt=S?Math.max(0,Math.min(Ao,Math.min(N===void 0?1/0:N|0,S.length/4|0))):0,ht=tt===Os;for(let vt=0;vt<tt*4&&ht;vt++)ma[vt]!==Math.fround(+S[vt])&&(ht=!1);if(ht)return tt;for(let vt=0;vt<tt*4;vt++)ma[vt]=+S[vt];return Os=tt,Si=!0,ue=!1,tt},onContextRestored:null,begin(S,N){A.camF[0]=+S.x||0,A.camF[1]=+S.y||0,A.camI[0]=Math.floor(A.camF[0]),A.camI[1]=Math.floor(A.camF[1]),P[k]=P[Z],P[Z]=N!==void 0?N:(performance.now()-Ft)/1e3,A.time[0]=P[Z],mn.camera.x=A.camF[0],mn.camera.y=A.camF[1],mn.time=P[Z],kt.camera.x=A.camI[0],kt.camera.y=A.camI[1],kt.cameraF.x=A.camF[0],kt.cameraF.y=A.camF[1],kt.time=P[Z],kt.dt=P[Z]-P[k],y.clear().resetStyle(),R.clear().resetStyle(),U.clear(),fe=0,B=!0},addLight(S){if(fe>=Ji)return;let N=Xt[fe];N||(N=Xt[fe]={x:0,y:0,color:new Float32Array(3),intensity:1,radius:64,kind:0,soft:!1,aspect:1,gi:1,important:!1,name:""},re[fe]={x:0,y:0,color:N.color,intensity:1,radius:64,kind:0,soft:!1,aspect:1,gi:1,important:!1,name:""}),N.important=!!S.important,N.name=typeof S.name=="string"?S.name:"",N.x=S.x,N.y=S.y,N.intensity=st(S.intensity,1),N.radius=st(S.radius,64*Ze(n,r)),N.soft=!!S.soft,N.aspect=Math.min(8,Math.max(.125,st(S.aspect,1))),N.gi=Math.min(4,Math.max(0,st(S.gi,1)));let tt=S.kind;N.kind=tt==="point"||tt===1?1:tt==="spark"||tt===2?2:tt==="glow"||tt===3?3:0,On(N.color,S.color,1,1,1),fe++},end(){if(!B||at||h.isContextLost()){B=!1;return}B=!1,ue=!1,mn._frame(),ua()},_frame(){So=At&&(Ys<=1||Gt.frame%Ys===0),So&&(P[O]=performance.now());let S=A.camI[0],N=A.camI[1];Bh(),ss(I,A,kt,n,r),Yt();let tt=0,ht=!1;L.pending===0?(er()&&(Ie(),ht=!0),Ls!==Lt&&(ht=!0),(Ls!==Lt||Si)&&(Ls=Lt,Uh())):(A.frz[2]=0,Qt=-1),mt(Wt||Kt,ht),Ar(Ps),tt+=L.render(A,y),kr(Ps);for(let fn=0;fn<fe;fn++){let rn=Xt[fn],Fn=re[fn];Fn.x=rn.x-S+va,Fn.y=rn.y-N+va,Fn.intensity=rn.intensity,Fn.radius=rn.radius,Fn.kind=rn.kind,Fn.soft=rn.soft,Fn.aspect=rn.aspect,Fn.gi=rn.gi,Fn.important=rn.important,Fn.name=rn.name}for(ft(),Y(),Ot(),en(),ne.length>fe&&(ne.length=fe);ne.length<fe;)ne.push(re[ne.length]);Ar(Cs);let vt=!!v.gi.pass&&!v.gi.failed&&!_t.has("gi"),zt=vt&&D!=="low"&&(typeof v.gi.pass.wantsGuard!="function"||v.gi.pass.wantsGuard(D))?rt:0,se=0;if(zt>0){tt+=L.renderWide(A,y,zt);let fn=L.wideTarget;(!Tt||Tt.target.width!==a+2*zt)&&(Tt&&Tt.dispose(),Tt=ts(h,M,{width:a+2*zt,height:o+2*zt})),tt+=Tt.render(fn.tex[0],fn.tex[1],A,re,fe,zt),$.copyFrom(Tt.target,zt),se=Tt.lightsDrawn,kt.sceneWide=Tt.texture,kt.gAlbedoWide=fn.tex[0],kt.guard=zt}else{let fn=D==="low"&&vt&&typeof v.gi.pass.lowPool=="function"&&v.gi.pass.lowPool();tt+=$.render(Ct.gAlbedo,Ct.gAux,A,re,fn?0:fe),se=fn?fe:$.lightsDrawn,kt.sceneWide=null,kt.gAlbedoWide=null,kt.guard=0}kr(Cs);let qt=2166136261,dt=2166136261;qt=Math.imul(qt^S,16777619),qt=Math.imul(qt^N,16777619),qt=Math.imul(qt^Lt,16777619),qt=Math.imul(qt^zt,16777619),qt=Math.imul(qt^L.scrollHash(A.camF),16777619),qt=Math.imul(qt^y.hash(),16777619),G[0]=A.gain[0],G[1]=A.gain[1],G[2]=A.lightGain,G[3]=fe;for(let fn=0;fn<8;fn++)qt=Math.imul(qt^Vt[fn],16777619);for(let fn=0;fn<fe;fn++){let rn=re[fn];G[0]=rn.x,G[1]=rn.y,G[2]=rn.radius,G[3]=rn.intensity>0?1:0;for(let fr=0;fr<8;fr++)qt=Math.imul(qt^Vt[fr],16777619);let Fn=rn.intensity*(rn.gi??1)*(rn.soft?-1:1);G[0]=rn.color[0]*Fn,G[1]=rn.color[1]*Fn,G[2]=rn.color[2]*Fn;for(let fr=0;fr<6;fr++)dt=Math.imul(dt^Vt[fr],16777619)}qt&=1073741823,dt&=1073741823,kt.fieldStatic=!Kt&&qt===Jt,kt.sceneStatic=kt.fieldStatic&&dt===Zt,Jt=qt,Zt=dt,kt.sceneEmpty=!Kt&&se===0&&!y.hasEmissive&&!L.emissiveInView(A.camF,zt),kt.giFull=Wt,kt.gAlbedo=Ct.gAlbedo,kt.gAux=Ct.gAux,kt.scene=$.texture,kt.env=I,kt.time=P[Z],kt.dt=P[Z]-P[k],kt.frame=Gt.frame,kt.camera.x=S,kt.camera.y=N,kt.cameraF.x=A.camF[0],kt.cameraF.y=A.camF[1],kt.quality=D,Ar(Us),Ct.sun=Ei(v.sun),kr(Us),kt.sunTex=Ct.sun,Ar(Bs),Ct.gi=Ei(v.gi),kr(Bs),kt.giTex=Ct.gi;let de=v.gi.pass&&!v.gi.failed?v.gi.pass.directionTex:null;Ct.giDir=de instanceof WebGLTexture?de:null;let ze=v.gi.pass&&!v.gi.failed&&Ct.gi!==K?v.gi.pass.encoding:null;Ct.giRange=ze&&ze.type==="sqrt"?ze.range|0:0,Ar(js);let pn=A.frz[2]>.5&&!!A.frzTex&&!_t.has("shafts"),ke=v.shafts.pass,Mn=ce||L.classes.far<0||!ke||!ke.canFreeze;Ct.shafts=pn?A.frzTex:Mn?Ei(v.shafts):K,Ct.frozen=pn,kr(js),kt.shaftsTex=Ct.shafts,Ar(Xs),Ct.matOn=L.hasMat||Ui()>1,Ct.matOn&&cn(I),Ht=H.render(Ct,A),tt++,kr(Xs),Ar(qs),Ct.dark=H.dark,Ct.matTab=Ct.matOn?H.materials:null,R.flush(H.target,Ct,A)>0&&tt++,kr(qs),Ar(Gs),Le=D==="low"&&!ie?K:Ei(v.bloom,Ht),kr(Gs),Ar($s);let he=Il(mn.debugView,W.target);tt++,kr($s),Ar(Ws),U.flush()>0&&tt++,kr(Ws),Ar(Hs),C.render(he,Ol(mn.debugView)?U.target.tex[0]:null,L.classes,h.drawingBufferWidth,h.drawingBufferHeight,Rt,d,x,St),tt++,kr(Hs);let Cn=v.gi.pass;Gt.giSkipped=Cn&&!v.gi.failed&&!_t.has("gi")&&Cn.debug?Cn.debug.stats.skipped:"none",nt&&nt.poll(),xt=!0,Gt.frame++,Gt.drawCalls=tt,Gt.batchInstances=y.lastCount,Gt.fxInstances=R.lastCount,Gt.uiInstances=U.lastCount,Gt.instances=y.lastCount+R.lastCount+U.lastCount,Gt.lights=fe,Gt.points=H.pointStats.used,Gt.pointCandidates=H.pointStats.candidates,Gt.lightBudget=H.pointStats,Gt.gpuBytes=Zl(h),Gt.scale=C.layout.scale,So&&(xe.gbuffer=br[Ps],xe.extract=br[Cs],xe.sun=br[Us],xe.gi=br[Bs],xe.shafts=br[js],xe.composite=br[Xs],xe.fx=br[qs],xe.bloom=br[Gs],xe.lut=br[$s],xe.ui=br[Ws],xe.present=br[Hs],xe.total=performance.now()-P[O])},capture(S){let N=new Uint8Array(n*r*4);if(at||!xt)return{width:n,height:r,data:N};let tt=S??mn.debugView;Yt();let ht=tt===mn.debugView?W.texture:Il(tt,W.scratch);return V||(V=pe(h,{width:n,height:r,attachments:[{}]})),C.compose(ht,Ol(tt)?U.target.tex[0]:null,L.classes,V),h.readPixels(0,0,n,r,h.RGBA,h.UNSIGNED_BYTE,N),h.bindFramebuffer(h.FRAMEBUFFER,null),{width:n,height:r,data:N}},captureDataURL(S,N=1){return mn.captureSettle&&!ue&&!at&&xt&&!h.isContextLost()&&mn.settle(),eu(mn.capture(S),N,Nl||(Nl=document.createElement("canvas")))},setQuality(S){Bt.set(!1),Pn(S)},setAutoQuality(S){if(!S){Bt.set(!1);return}Bt.set(S,performance.now());let N=It.indexOf(D);M&&M.software&&N>Bt.floorIndex?La(It[Bt.floorIndex],"software"):N<Bt.floorIndex?Pn(It[Bt.floorIndex]):N>Bt.ceilIndex&&Pn(It[Bt.ceilIndex]),Gt.autoTier=D},get autoQuality(){return Bt.on?Bt.info(D):null},noteHidden(){Bt.hidden()},onAutoQuality:null,captureSettle:!0,get shaftMarch(){return ce},set shaftMarch(S){ce=!!S,Qt=-1},get lowBloom(){return ie},set lowBloom(S){ie=!!S},get skyPending(){return xn&&De<Pe},finishSky(){return at||!L||h.isContextLost()||L.pending>0?!1:(ss(I,A,kt,n,r),mt(!0),!!kt.skyMap)},get skyMapEnabled(){return wn},set skyMapEnabled(S){wn=!!S,He=-1,Jt=-1,Zt=-1,ue=!1},get scrollClasses(){return at||!L?[]:L.scrollClasses()},get lightPending(){return bn=3,Gn=ot,We||!at&&!!L&&(L.pending>0||Qn!==ot)},finishLight(){if(at||!L||h.isContextLost()||L.pending>0||Be!==ot)return!1;if(ss(I,A,kt,n,r),Yt(),We||er()){vr=!0;try{Ie()}finally{vr=!1}Yt()}return!We},get freezeQuality(){return D},setPassEnabled(S,N){let tt=v[S];if(!tt)return!1;let ht=!!tt.pass&&!tt.failed&&!_t.has(S);return N?(_t.delete(S),!tt.pass&&!tt.failed&&!at&&Xn(tt,!0)):_t.add(S),(!!tt.pass&&!tt.failed&&!_t.has(S))===ht||(Jt=-1,Zt=-1,ue=!1,S==="shafts"&&(Qt=-1,A.frz[2]=0),S==="gi"&&(He=-1),hn()),!0},passEnabled(S){let N=v[S];return!!N&&!!N.pass&&!N.failed&&!_t.has(S)},passObject(S){let N=v[S];return N&&N.pass&&!N.failed?N.pass:null},bench(S){let N=Math.max(2,(S&&S.frames||40)&-2),tt=Math.max(1,S&&S.rounds||3),ht=["gi","sun","shafts","bloom"],vt={frames:N,rounds:tt,quality:D,guard:rt,total:0,base:0,gi:0,sun:0,shafts:0,bloom:0};if(at||h.isContextLost())return vt;let zt=ht.map(de=>_t.has(de)),se=()=>{ht.forEach((de,ze)=>{zt[ze]?_t.add(de):_t.delete(de)})},qt=new Float64Array(ht.length+2).fill(1/0);Kt=!0;try{for(let de=0;de<tt;de++){se(),qt[0]=Math.min(qt[0],Zn(N));for(let ze=0;ze<ht.length;ze++)se(),_t.add(ht[ze]),qt[1+ze]=Math.min(qt[1+ze],Zn(N));for(let ze of ht)_t.add(ze);qt[ht.length+1]=Math.min(qt[ht.length+1],Zn(N))}}finally{se(),Kt=!1,Jt=-1,Zt=-1}let dt=de=>Math.round(de*1e3)/1e3;return vt.total=dt(qt[0]),vt.base=dt(qt[ht.length+1]),vt.gi=dt(qt[0]-qt[1]),vt.sun=dt(qt[0]-qt[2]),vt.shafts=dt(qt[0]-qt[3]),vt.bloom=dt(qt[0]-qt[4]),vt},async calibrate(S){let N=S&&S.budgetMs||8,tt=Math.max(2,(S&&S.frames||24)&-2),ht=S&&S.gapMs!=null?Math.max(0,+S.gapMs||0):60,vt=S&&S.tiers||["high","med","low"],zt=D,se={budgetMs:N,pick:zt};if(at||h.isContextLost()||!vt.length)return zt;let qt=vt[vt.length-1],dt=!!(M&&M.software)&&!(S&&S.measure===!0);dt&&(se.software=!0),Kt=!0;try{for(let ze of dt?[]:vt){Pn(ze),mn._frame(),on();let pn=performance.now();mn._frame(),on();let ke=performance.now()-pn;if(ke<N*6&&(ke=Zn(4)),ke<N*4){ke=1/0;for(let Mn=0;Mn<3&&(ke=Math.min(ke,Zn(tt)),!(ke<N*.6||at||h.isContextLost()));Mn++)Kt=!1,await new Promise(he=>setTimeout(he,ht)),Kt=!0}if(se[ze]=Math.round(ke*100)/100,ke<N){qt=ze;break}if(at||h.isContextLost())break}}finally{Kt=!1,Jt=-1,Zt=-1}se.pick=qt,Gt.calibration=se;let de=!(S&&S.apply===!1);return Pn(de?qt:zt),de&&S&&S.auto?mn.setAutoQuality({floor:vt[vt.length-1],ceil:vt[0]}):de&&Bt.set(!1),qt},settle(S=8,N=!0){if(at||h.isContextLost())return 0;N&&yn(),Wt=!0;try{for(let tt=0;tt<S;tt++)mn._frame()}finally{Wt=!1}return ue=S>=8&&N,S},setGuardBand(S){rt=Math.max(0,Math.min(128,S|0)),rt===0&&!at&&(L.freeWide(),Tt&&(Tt.dispose(),Tt=null)),Jt=-1,Zt=-1},get guardBand(){return rt},setProfile(S,N){At=!!S,N!==void 0&&(Ys=Math.max(1,N|0))},setScale(S){Rt=S>0?S:0},preloadPalette(S,N){let tt=()=>{if(at)return;let ht=W.resolve(S);ht&&(Gt.lutBuildMs=ht.buildMs)};if(N&&N.async)return xc(S,N).then(tt);tt()},clientToView(S,N){let tt=t.getBoundingClientRect(),ht=C.layout,vt=tt.width>0?t.width/tt.width:1,zt=tt.height>0?t.height/tt.height:1;return{x:((S-tt.left)*vt-ht.x)/ht.scale,y:((N-tt.top)*zt-ht.y)/ht.scale}},get contextLost(){return at},dispose(){if(t.removeEventListener("webglcontextlost",Ll),t.removeEventListener("webglcontextrestored",Rl),Eo&&Eo.disconnect(),!at){for(let S of["sun","gi","shafts","bloom"]){let N=v[S];if(N.pass&&typeof N.pass.dispose=="function")try{N.pass.dispose()}catch{}}y.dispose(),R.dispose(),U.dispose(),L.dispose(),$.dispose(),H.dispose(),W.dispose(),C.dispose(),Tt&&Tt.dispose(),Xe&&(Xe.dispose(),Xe=null),nt&&typeof nt.dispose=="function"&&nt.dispose(),V&&V.dispose(),h.deleteTexture(et),h.deleteTexture(K)}}};return $t(),mn}function eu(t,e=1,n){let r=n||document.createElement("canvas"),a=Math.max(1,Math.round(e));if(r.width=t.width,r.height=t.height,r.getContext("2d").putImageData(new ImageData(new Uint8ClampedArray(t.data.buffer,t.data.byteOffset,t.data.length),t.width,t.height),0,0),a===1)return r.toDataURL("image/png");let s=document.createElement("canvas");s.width=t.width*a,s.height=t.height*a;let i=s.getContext("2d");return i.imageSmoothingEnabled=!1,i.drawImage(r,0,0,s.width,s.height),s.toDataURL("image/png")}var va,Aa,$f,Wf,Hf,Yf,Vf,ls,x1,M1,st,On,we,Kf,w1,g1,Zf,is,ai,Xf,qf,Gf,b1,Jf,tu,X0=Ye(()=>{Wn();Hn();co();d0();an();Pa();Jr();Oc();y0();m0();b0();rf();ga();ee();T0();uf();I0();D0();Bf();C0();j0();ga();va=1,Aa=1<<29,$f=640,Wf=360,Hf=48,Yf=Object.freeze(["final","prelut","albedo","depth","normal","emissive","occluder","scene","sun","gi","shafts","fog","light","lightstops","hdr","bloom","haze","material","occlusion","shadow"]),Vf=Object.freeze(["sun","gi","shafts","bloom"]),ls={sun:R0,gi:as,shafts:P0,bloom:B0},x1={sun:!0,gi:!1,shafts:!1,bloom:!1};M1=t=>ls[t]??null,st=(t,e)=>typeof t=="number"&&t===t?t:e,On=(t,e,n,r,a)=>{e&&e.length>=3?(t[0]=e[0],t[1]=e[1],t[2]=e[2]):(t[0]=n,t[1]=r,t[2]=a)},we=Object.freeze({}),Kf=.5,w1=Object.freeze([.2,.2,.2]),g1=Object.freeze([1,1,1]),Zf=.5,is=Object.freeze({width:2,minThick:10,solid:.3}),ai=t=>.2126*t[0]+.7152*t[1]+.0722*t[2],Xf=!1;qf=[.635,.32,.15],Gf=[1.1,.42,.15],b1=.55,Jf=.85,tu=4});var Ks={version:1,size:[270,480],scene:[270,480],start:[.18,.66],seed:7,tones:"local",source:{kind:"brief"},palette:{colors:[2828894,5917322,11037338,15239802,16763274,11752478,14711327,16753980,16767370,16774089,3025493,4537717,6247572,8220590,10128066,2373706,3496042,4881018,6527626,8830110,1720422,2581130,3705006,5615314,9427178,3810325,5913120,8213552,11041352,13213802,2375722,3498042,5079624,6989918,9751678,1980454,3036726,4421706,6199902,8830074,7223824,11754516,15239711,16763230,16771496,5909520,11031576,16162876,2896956,4872294,7372944,11058376,14478578,4867192,8022686,11045556,14198964,15912372],ramps:{r1:[2828894,5917322,11037338,15239802,16763274],r2:[11752478,14711327,16753980,16767370,16774089],r3:[3025493,4537717,6247572,8220590,10128066],r4:[2373706,3496042,4881018,6527626,8830110],r5:[1720422,2581130,3705006,5615314,9427178],r6:[3810325,5913120,8213552,11041352,13213802],r7:[2375722,3498042,5079624,6989918,9751678],r8:[1980454,3036726,4421706,6199902,8830074],r9:[7223824,11754516,15239711,16763230,16771496],r10:[5909520,11031576,14711327,16162876,16763274],r11:[2896956,4872294,7372944,11058376,14478578],r12:[4867192,8022686,11045556,14198964,15912372]}},planes:[{name:"fore",depth:-1,value:[12,40]},{name:"play",depth:0,value:[15,85]},{name:"mid",depth:.5,value:[25,75]},{name:"far",depth:1,value:[30,65]},{name:"sky",depth:1,value:[20,95]}],shapes:[{id:"cloud-a",plane:"sky",role:"mass",shape:{box:[.04,.07,.36,.05],kind:"ellipse"},form:{kind:"flat"},material:{ramp:"r12",body:2,cast:"none"},tone:11045556},{id:"cloud-b",plane:"sky",role:"mass",shape:{box:[.5,.13,.44,.045],kind:"ellipse"},form:{kind:"flat"},material:{ramp:"r12",body:3,cast:"none"},tone:14198964},{id:"cloud-c",plane:"sky",role:"mass",shape:{box:[.1,.2,.28,.04],kind:"ellipse"},form:{kind:"flat"},material:{ramp:"r12",body:1,cast:"none"},tone:8022686},{id:"sun",plane:"sky",role:"accent",shape:{box:[.66,.19,.19,.105],kind:"ellipse"},form:{kind:"flat"},material:{ramp:"r2",body:3,emis:120,cast:"none"},tone:16767370},{id:"far-mountains",plane:"far",role:"mass",shape:{box:[0,.26,1,.21],edge:{kind:"step",amp:.28,cell:.11}},form:{kind:"relief"},material:{ramp:"r3",body:2,cast:"none"},tone:6247572},{id:"far-ridge",plane:"far",role:"mass",shape:{box:[0,.38,1,.09],edge:{kind:"step",amp:.3,cell:.07}},form:{kind:"relief"},material:{ramp:"r3",body:1,cast:"none"},tone:4537717},{id:"mid-bank",plane:"mid",role:"mass",shape:{box:[0,.425,1,.05]},form:{kind:"relief"},material:{ramp:"r4",body:2,pattern:{kind:"clumps",cell:.04},cast:"none"},tone:4881018},{id:"mid-trees-l",plane:"mid",role:"mass",shape:{box:[0,.33,.32,.115],edge:{kind:"scallop",amp:.3,cell:.06}},form:{kind:"relief"},material:{ramp:"r4",body:2,pattern:{kind:"clumps",cell:.035},cast:"none"},tone:4881018},{id:"mid-trees-r",plane:"mid",role:"mass",shape:{box:[.76,.34,.24,.105],edge:{kind:"scallop",amp:.3,cell:.07}},form:{kind:"relief"},material:{ramp:"r4",body:2,pattern:{kind:"clumps",cell:.035},cast:"none"},tone:4881018},{id:"water",plane:"play",role:"mass",shape:{box:[0,.46,1,.54]},form:{kind:"plane",pitch:64,horizon:.44},material:{ramp:"r5",body:3,pattern:{kind:"streaks",cell:.045},light:{reflect:.9,gloss:.95,receive:.55},cast:"form"},tone:5615314},{id:"dock",plane:"play",role:"mass",shape:{box:[0,.645,.46,.045]},form:{kind:"plane",pitch:52,horizon:.6},material:{ramp:"r6",body:2,pattern:{kind:"boards",cell:.05},cast:"form"},tone:8213552},{id:"dock-post-a",plane:"play",role:"mass",shape:{box:[.05,.68,.035,.14]},form:{kind:"round",of:"cylinder"},material:{ramp:"r6",body:1,cast:"form"},tone:5913120},{id:"dock-post-b",plane:"play",role:"mass",shape:{box:[.38,.68,.035,.17]},form:{kind:"round",of:"cylinder"},material:{ramp:"r6",body:1,cast:"form"},tone:5913120},{id:"lantern-post",plane:"play",role:"mass",shape:{box:[.405,.5,.022,.15]},form:{kind:"round",of:"cylinder"},material:{ramp:"r6",body:0,cast:"none"},tone:3810325},{id:"lantern",plane:"play",role:"accent",shape:{box:[.385,.465,.062,.045]},form:{kind:"relief"},material:{ramp:"r9",body:3,emis:110,cast:"none"},tone:16763230},{id:"bucket",plane:"play",role:"mass",shape:{box:[.265,.585,.085,.062]},form:{kind:"round",of:"cylinder"},material:{ramp:"r11",body:2,cast:"form"},tone:7372944},{id:"hero",plane:"play",role:"mass",shape:{box:[.13,.545,.17,.105]},form:{kind:"flat"},material:{ramp:"r10",body:2,cast:"none"},tone:14711327,figure:!0},{id:"fore-grass-l",plane:"fore",role:"mass",shape:{box:[0,.9,.42,.1],edge:{kind:"scallop",amp:.3,cell:.05}},form:{kind:"relief"},material:{ramp:"r7",body:3,pattern:{kind:"clumps",cell:.04},cast:"form"},tone:6989918},{id:"fore-grass-r",plane:"fore",role:"mass",shape:{box:[.66,.925,.34,.075],edge:{kind:"scallop",amp:.3,cell:.06}},form:{kind:"relief"},material:{ramp:"r7",body:2,pattern:{kind:"clumps",cell:.04},cast:"form"},tone:5079624},{id:"fore-reeds-l",plane:"fore",role:"mass",shape:{box:[0,.74,.055,.26],edge:{kind:"scallop",amp:.18,cell:.045}},form:{kind:"relief"},material:{ramp:"r8",body:2,pattern:{kind:"streaks",cell:.03},cast:"none"},tone:4421706},{id:"fore-reeds-r",plane:"fore",role:"mass",shape:{box:[.945,.7,.055,.3],edge:{kind:"scallop",amp:.18,cell:.05}},form:{kind:"relief"},material:{ramp:"r8",body:2,pattern:{kind:"streaks",cell:.03},cast:"none"},tone:4421706}],light:{key:{azimuth:65,elevation:16,behind:!1,color:16757611,intensity:.85},fill:{near:.38,far:.52},haze:{color:9071262,from:.12,to:.62},lamps:[{plane:"play",color:16753980,radius:.85,x:.74,y:.4},{plane:"play",color:16757611,radius:.34,x:.416,y:.487}],mirrors:[{axis:"y",line:.46,plane:"play"}]},motion:[{shape:"fore-reeds-l",op:"warp",field:"wind"},{shape:"fore-reeds-r",op:"warp",field:"wind"},{shape:"lantern",op:"flicker"},{shape:"water",op:"flow",field:"wind"}],regions:[{name:"sun-gloss",box:[.55,.46,.4,.3],shape:"water"},{name:"far-haze",box:[0,.28,.45,.18],shape:"far-mountains"},{name:"dock-cat",box:[.02,.5,.44,.2],shape:"dock"}]};var jr=.016666666666666666,Wh=5;function Cl(t){let e=t.step??jr,n=e*1e3,r=t.maxSteps??Wh,a=t.update,o=t.render??(()=>{}),s=t.frozenUpdate??null,i=t.now??(()=>globalThis.performance.now()),l=globalThis,c=t.raf??(typeof l.requestAnimationFrame=="function"?p=>l.requestAnimationFrame(p):p=>setTimeout(()=>p(i()),16)),f=t.caf??(typeof l.cancelAnimationFrame=="function"?p=>l.cancelAnimationFrame(p):p=>clearTimeout(p)),u=0,d=0,m=!1,x=-1,F=null;function b(){if(E.tick++,E.hitstopLeft>0){E.hitstopLeft--,s&&s(e);return}a(e),E.frame++,E.time=E.frame*e,d>0&&--d===0&&(E.timeScale=1)}function w(p){if(!E.running)return;F=c(w);let h=x<0?n:p-x;x=p,E.advance(h)}let E={running:!1,paused:!1,frame:0,tick:0,time:0,alpha:0,timeScale:1,hitstopLeft:0,stats:{stepsLastFrame:0,droppedMs:0,frames:0},start(){E.running||(E.running=!0,x=-1,F=c(w))},stop(){E.running=!1,F!==null&&f(F),F=null},pause(p=!0){E.paused=p,p||(u=0)},resume(){E.pause(!1)},step(p=1){for(let h=0;h<p;h++)b();u=0,E.alpha=0,o(0)},hitstop(p){p>E.hitstopLeft&&(E.hitstopLeft=p|0)},slowMo(p,h){E.timeScale=p>0?p:1,d=Math.max(0,h|0),d===0&&(E.timeScale=1)},resetAccumulator(){u=0,x=-1,m=!0},advance(p){let h=0;if(!E.paused){let M=p<0?0:p>250?250:p;for(Math.abs(M-n)<1.5?M=n:Math.abs(M-n*.5)<1?M=n*.5:Math.abs(M-n*2)<2&&(M=n*2),u+=M*E.timeScale,m=!1;u>=n-1e-6&&h<r;){if(b(),h++,m){u=0;break}u-=n}m=!1,u<0&&(u=0),u>=n&&(E.stats.droppedMs+=u-u%n,u%=n),E.alpha=u/n}return E.stats.stepsLastFrame=h,E.stats.frames++,o(E.paused?0:E.alpha),h}};return E}ee();function _r(t){let e=t>>>0,n=()=>{e=e+1831565813>>>0;let r=e;return r=Math.imul(r^r>>>15,r|1),r^=r+Math.imul(r^r>>>7,r|61),((r^r>>>14)>>>0)/4294967296};return Object.assign(n,{range:(r,a)=>r+(a-r)*n(),int:(r,a)=>r+Math.floor(n()*(a-r+1)),chance:r=>n()<r,pick:r=>r[Math.floor(n()*r.length)],signed:()=>n()*2-1,fork:(r=0)=>_r(Math.imul(e^2654435769,2246822507)+r*3266489909>>>0)})}function Te(t,e,n=0){let r=(Math.imul(t|0,668265261)^Math.imul(e|0,374761393)^Math.imul(n|0,2654435761))>>>0;return r=Math.imul(r^r>>>15,739982445)>>>0,r=Math.imul(r^r>>>12,695872825)>>>0,((r^r>>>15)>>>0)/4294967296}var Oi=(t,e=0)=>Te(t,20973,e);function Ja(t){let e=2166136261;for(let n=0;n<t.length;n++)e^=t.charCodeAt(n),e=Math.imul(e,16777619);return e>>>0}function Tn(t,e,n=0){let r=Math.floor(t),a=Math.floor(e),o=t-r,s=e-a;o=o*o*(3-2*o),s=s*s*(3-2*s);let i=Math.imul(n|0,2654435761),l=Math.imul(r|0,668265261),c=Math.imul(r+1|0,668265261),f=Math.imul(a|0,374761393),u=Math.imul(a+1|0,374761393),d=(l^f^i)>>>0;d=Math.imul(d^d>>>15,739982445)>>>0,d=Math.imul(d^d>>>12,695872825)>>>0;let m=((d^d>>>15)>>>0)/4294967296;d=(c^f^i)>>>0,d=Math.imul(d^d>>>15,739982445)>>>0,d=Math.imul(d^d>>>12,695872825)>>>0;let x=((d^d>>>15)>>>0)/4294967296;d=(l^u^i)>>>0,d=Math.imul(d^d>>>15,739982445)>>>0,d=Math.imul(d^d>>>12,695872825)>>>0;let F=((d^d>>>15)>>>0)/4294967296;d=(c^u^i)>>>0,d=Math.imul(d^d>>>15,739982445)>>>0,d=Math.imul(d^d>>>12,695872825)>>>0;let b=((d^d>>>15)>>>0)/4294967296;return m+(x-m)*o+(F-m)*s+(m-x-F+b)*o*s}var Bl=()=>({f1:9,f2:9,id:0,dx:0,dy:0});var a2=Math.PI*2;var i2=Math.PI*2,Fo=(t,e,n)=>t<e?e:t>n?n:t,jl=t=>t<0?0:t>1?1:t,Lo=(t,e,n)=>t+(e-t)*n;var Ia=(t,e,n)=>t<e?Math.min(t+n,e):Math.max(t-n,e);var Ro=(t,e)=>1-Math.exp(-t*e);var Qs=(t,e,n)=>(t&255)<<16|(e&255)<<8|n&255;var to=t=>{let e=t/255;return e<=.04045?e/12.92:Math.pow((e+.055)/1.055,2.4)},eo=t=>{let e=t<=.0031308?t*12.92:1.055*Math.pow(t,.4166666666666667)-.055;return Math.round(jl(e)*255)};function Xl(t,e,n){let r=to(t),a=to(e),o=to(n),s=Math.cbrt(.4122214708*r+.5363325363*a+.0514459929*o),i=Math.cbrt(.2119034982*r+.6806995451*a+.1073969566*o),l=Math.cbrt(.0883024619*r+.2817188376*a+.6299787005*o);return[.2104542553*s+.793617785*i-.0040720468*l,1.9779984951*s-2.428592205*i+.4505937099*l,.0259040371*s+.7827717662*i-.808675766*l]}function ql(t,e,n){let r=Math.pow(t+.3963377774*e+.2158037573*n,3),a=Math.pow(t-.1055613458*e-.0638541728*n,3),o=Math.pow(t-.0894841775*e-1.291485548*n,3);return[eo(4.0767416621*r-3.3077115913*a+.2309699292*o),eo(-1.2684380046*r+2.6097574011*a-.3413193965*o),eo(-.0041960863*r-.7034186147*a+1.707614701*o)]}var Xr=t=>Xl(t>>16&255,t>>8&255,t&255);function Io(t,e,n){let r=ql(t,e,n);return Qs(r[0],r[1],r[2])}var pa=(t,e=1)=>[to(t>>16&255)*e,to(t>>8&255)*e,to(t&255)*e],Js=t=>Qs(eo(t[0]),eo(t[1]),eo(t[2]));function Gl(){let t=new Map,e=[],n=new Map,r=0,a=0,o={history:[],on(s,i){let l=t.get(s);return t.set(s,l?[...l,i]:[i]),()=>o.off(s,i)},once(s,i){let l=(c,f)=>{o.off(s,l),i(c,f)};return o.on(s,l)},off(s,i){let l=t.get(s);if(!l)return;let c=l.indexOf(i);c<0||(l.length===1?t.delete(s):t.set(s,l.filter((f,u)=>u!==c)))},onAny(s){return e=[...e,s],()=>{e=e.filter(i=>i!==s)}},emit(s,i){a++,n.set(s,(n.get(s)||0)+1),r>0&&(o.history.push({type:s,payload:i,seq:a}),o.history.length>r&&o.history.splice(0,o.history.length-r));let l=t.get(s);if(l)for(let f=0;f<l.length;f++)l[f](i,s);let c=e;for(let f=0;f<c.length;f++)c[f](i,s)},record(s=256){r=s,s===0&&(o.history.length=0)},count(s){return n.get(s)||0},clear(){t.clear(),e=[],n.clear(),o.history.length=0}};return o}var t0=Object.freeze(["left","right","up","down","confirm","cancel","pause"]),e0={ArrowLeft:["left"],KeyA:["left"],ArrowRight:["right"],KeyD:["right"],ArrowUp:["up"],KeyW:["up"],ArrowDown:["down"],KeyS:["down"]},n0={12:["up"],13:["down"],14:["left"],15:["right"]},Di=Object.freeze({platformer:Object.freeze({actions:Object.freeze([...t0,"jump","attack","dash","interact"]),keys:Object.freeze({...e0,KeyZ:["jump","confirm"],Space:["jump","confirm"],KeyK:["jump","confirm"],KeyX:["attack","cancel"],KeyJ:["attack"],KeyC:["dash"],ShiftLeft:["dash"],KeyL:["dash"],KeyE:["interact"],Enter:["confirm","interact"],NumpadEnter:["confirm","interact"],Escape:["pause","cancel"],Backspace:["cancel"],KeyP:["pause"]}),padButtons:Object.freeze({...n0,0:["jump","confirm"],1:["dash","cancel"],2:["attack"],3:["interact"],5:["dash"],9:["pause"]})}),menu:Object.freeze({actions:t0,keys:Object.freeze({...e0,Enter:["confirm"],NumpadEnter:["confirm"],Space:["confirm"],KeyZ:["confirm"],Escape:["cancel","pause"],Backspace:["cancel"],KeyX:["cancel"]}),padButtons:Object.freeze({...n0,0:["confirm"],1:["cancel"],9:["pause"]})}),topdown:Object.freeze({actions:Object.freeze([...t0,"primary","secondary","interact"]),keys:Object.freeze({...e0,Space:["primary","confirm"],KeyZ:["primary","confirm"],KeyJ:["primary"],KeyX:["secondary","cancel"],KeyK:["secondary"],ShiftLeft:["secondary"],KeyE:["interact"],Enter:["confirm","interact"],NumpadEnter:["confirm","interact"],Escape:["pause","cancel"],Backspace:["cancel"]}),padButtons:Object.freeze({...n0,0:["primary","confirm"],1:["cancel"],2:["secondary"],3:["interact"],9:["pause"]})})}),c2=Di.platformer.actions,f2=Di.platformer.keys,u2=Di.platformer.padButtons,Yh=.35,Vh=.55,$l=60,Ni=1e9;function Wl(t={}){let e=typeof t.preset=="object"?t.preset:Di[t.preset??"platformer"];if(!e)throw new Error(`createInput: unknown preset ${String(t.preset)}`);let n=t.actions??e.actions,r=t.extraActions?[...n,...t.extraActions.filter(Y=>!n.includes(Y))]:n,a=r.length;if(a>31)throw new Error("createInput: at most 31 actions (they are bits of an int mask)");let o=t.deadzoneX??Yh,s=t.deadzoneY??Vh,i=Object.create(null);for(let Y=0;Y<a;Y++)i[r[Y]]=Y;let l=Y=>{let Lt=0;for(let ot of Y)i[ot]!==void 0&&(Lt|=1<<i[ot]);return Lt},c=new Map;for(let[Y,Lt]of Object.entries({...t.keys??e.keys,...t.extraKeys??{}}))c.set(Y,l(Lt));let f=[];for(let[Y,Lt]of Object.entries(t.padButtons??e.padButtons))f.push([Number(Y),l(Lt)]);let u=Y=>i[Y]===void 0?0:1<<i[Y],d=u("left"),m=u("right"),x=u("up"),F=u("down"),b=globalThis,w=t.getGamepads??(b.navigator&&typeof b.navigator.getGamepads=="function"?()=>b.navigator.getGamepads():null),E=new Set,p=new Int16Array(a),h=0,M=0,y=new Int32Array(a),R=0,U=0,L=new Float64Array(a).fill(Ni),$=null,H=0,W=!1,C=!1,V=null,et=-1,K=-1,nt=0,X=!1,_=0,v=!1,A="mouse",I=!1,Q=0,D=0,P=!1,Z=0,k=!1,z=null,O=null,B=!1,at=0,xt=0,At=[],Ft=0,Rt=0,bt=Y=>{if(!O)return;let Lt=O(Y.clientX,Y.clientY);et=Lt.x,K=Lt.y,v=!0,Y.pointerType==="pen"||Y.pointerType==="touch"?A=Y.pointerType:A="mouse"},Mt=[["pointermove",bt],["pointerdown",Y=>{if(bt(Y),(Y.button===0||Y.button===void 0)&&(nt|=1,X=!0),Y.target&&typeof Y.target.setPointerCapture=="function"&&Y.pointerId!==void 0)try{Y.target.setPointerCapture(Y.pointerId)}catch{}}],["pointerup",Y=>{bt(Y),(Y.button===0||Y.button===void 0)&&(nt&=-2)}],["pointerleave",()=>{nt&1||(v=!1)}],["pointercancel",()=>{nt=0,v=!1}],["wheel",Y=>{_+=Number(Y.deltaY)||0}]];function Nt(){let Y=Ot.pointer,Lt,ot,G;I?(Lt=Q,ot=D,Z>0?(G=!0,Z--):G=P,Y.inside=!0,Y.type="script",Y.wheel=0):(Lt=et,ot=K,G=!Ot.suspended&&((nt&1)!==0||X),Y.inside=v,Y.type=A,Y.wheel=_),X=!1,_=0,Y.moved=Lt!==Y.x||ot!==Y.y,Y.x=Lt,Y.y=ot,Y.pressed=G&&!k,Y.released=!G&&k,Y.down=G,k=G}let jt=(Y,Lt)=>{if(Y!==void 0)if(typeof Y=="string")Lt(Y);else for(let ot=0;ot<Y.length;ot++)Lt(Y[ot])},oe=Y=>Y.at!==void 0?Math.max(0,Math.round(Y.at)):Math.max(0,Math.round((Y.t??0)*$l));function q(Y){jt(Y.release,Lt=>Ot.script.release(Lt)),jt(Y.hold,Lt=>Ot.script.hold(Lt)),jt(Y.tap,Lt=>Ot.script.tap(Lt,Y.ticks??1)),Y.pointer===null?I=!1:Y.pointer&&Ot.script.pointerTo(Y.pointer[0],Y.pointer[1]),Y.down!==void 0&&Ot.script.pointerButton(!!Y.down),Y.click&&Ot.script.click(Y.click[0],Y.click[1],Y.ticks??2),Y.stick===null?Ot.script.stick(null):Y.stick&&Ot.script.stick(Y.stick[0],Y.stick[1])}function ut(){if(Ft>=At.length)return;let Y=Ot.frame-Rt;for(;Ft<At.length&&oe(At[Ft])<=Y;)q(At[Ft++]);Ot.script.timelineDone=Ft>=At.length}let Et=Y=>{Y.ctrlKey||Y.metaKey||Y.altKey||Ot.handleKey(Y.code,!0)&&Y.preventDefault&&Y.preventDefault()},pt=Y=>{Ot.handleKey(Y.code,!1)},ft=()=>{E.clear(),p.fill(0),h=0};function wt(){if(!w)return 0;let Y=0,Lt=0,ot=0,G=w();if(!G)return 0;for(let Vt=0;Vt<G.length;Vt++){let Jt=G[Vt];if(!Jt||Jt.connected===!1)continue;let Zt=Jt.buttons;for(let ae=0;ae<f.length;ae++){let ce=Zt[f[ae][0]];ce&&(ce.pressed||ce.value>.5)&&(Y|=f[ae][1])}let Kt=Jt.axes[0]||0,Wt=Jt.axes[1]||0;Math.abs(Kt)>Math.abs(Lt)&&(Lt=Kt),Math.abs(Wt)>Math.abs(ot)&&(ot=Wt)}return Ot.stickX=Math.abs(Lt)<o?0:Math.sign(Lt)*(Math.abs(Lt)-o)/(1-o),Ot.stickY=Math.abs(ot)<s?0:Math.sign(ot)*(Math.abs(ot)-s)/(1-s),Lt<=-o&&(Y|=d),Lt>=o&&(Y|=m),ot<=-s&&(Y|=x),ot>=s&&(Y|=F),Y}let gt=Y=>{let Lt=i[Y];return Lt===void 0?0:1<<Lt},Ot={actions:r,stickX:0,stickY:0,mask:0,frame:0,lastDevice:"keyboard",suspended:!1,update(){ut(),U=R;let Y=0;if($)Y=$[H++]|0,H>=$.length&&(W?H=0:($=null,Ot.script.playing=!1));else{let ot=0;if(!Ot.suspended){let Vt=h;for(let Zt=0;Zt<a;Zt++)p[Zt]>0&&(Vt|=1<<Zt);let Jt=wt();B&&(Jt&=~(d|m|x|F)),Jt&~U?Ot.lastDevice="gamepad":Vt&~U&&(Ot.lastDevice="keyboard"),ot=Vt|Jt}let G=M;for(let Vt=0;Vt<a;Vt++)y[Vt]>0&&(G|=1<<Vt,y[Vt]--);B&&(Ot.stickX=at,Ot.stickY=xt,at<=-o&&(G|=d),at>=o&&(G|=m),xt<=-s&&(G|=x),xt>=s&&(G|=F)),G&~U&&(Ot.lastDevice="script"),Y=ot|G}h=0,R=Y,Ot.mask=R;let Lt=R&~U;for(let ot=0;ot<a;ot++)Lt&1<<ot?L[ot]=0:L[ot]<Ni&&L[ot]++;C&&Ot.script.recording.push(R),Nt(),Ot.frame++},down(Y){return(R&gt(Y))!==0},pressed(Y){return(R&~U&gt(Y))!==0},released(Y){return(~R&U&gt(Y))!==0},buffered(Y,Lt){let ot=i[Y];return ot===void 0?!1:L[ot]<Lt*$l-1e-6},consume(Y){let Lt=i[Y];Lt!==void 0&&(L[Lt]=Ni)},has(Y){return i[Y]!==void 0},axisX(){return(R&m?1:0)-(R&d?1:0)},axisY(){return(R&F?1:0)-(R&x?1:0)},any(){return(R&~U)!==0},script:{recording:[],playing:!1,hold(Y){M|=gt(Y)},release(Y){M&=~gt(Y);let Lt=i[Y];Lt!==void 0&&(y[Lt]=0)},tap(Y,Lt=1){let ot=i[Y];ot!==void 0&&(y[ot]=Math.max(1,Lt|0))},releaseAll(){M=0,y.fill(0),P=!1,Z=0},record(Y=!0){C=Y,Y&&(Ot.script.recording=[])},play(Y,Lt=!1){$=Y.length?Y:null,H=0,W=Lt,Ot.script.playing=!!$},timelineDone:!0,timeline(Y){let Lt=Array.from(Y||[]);for(let ot of Lt)for(let G of["hold","release","tap"])jt(ot[G],Vt=>{if(i[Vt]===void 0)throw new Error(`input timeline: unknown action "${Vt}" (have: ${r.join(" ")})`)});At=Lt.map((ot,G)=>({s:ot,i:G,k:oe(ot)})).sort((ot,G)=>ot.k-G.k||ot.i-G.i).map(ot=>ot.s),Ft=0,Rt=Ot.frame,Ot.script.timelineDone=At.length===0},pointerTo(Y,Lt){I=!0,Q=+Y,D=+Lt},pointerButton(Y){I=!0,P=!!Y,Y||(Z=0)},click(Y,Lt,ot=2){I=!0,Q=+Y,D=+Lt,P=!1,Z=Math.max(1,ot|0)},stick(Y,Lt=0){if(Y===null){B=!1,Ot.stickX=0,Ot.stickY=0;return}B=!0,at=Math.max(-1,Math.min(1,+Y||0)),xt=Math.max(-1,Math.min(1,+Lt||0))},pointerOff(){I=!1,P=!1,Z=0}},pointer:{x:-1,y:-1,down:!1,pressed:!1,released:!1,moved:!1,inside:!1,wheel:0,type:"mouse",attach(Y,Lt){Ot.pointer.detach(),z=Y,O=Lt;for(let[ot,G]of Mt)Y.addEventListener(ot,G,ot==="wheel"?{passive:!0}:void 0)},detach(){if(z){for(let[Y,Lt]of Mt)z.removeEventListener(Y,Lt);z=null,O=null}},feed(Y,Lt,ot){ot&1&&!(nt&1)&&(X=!0),et=Y,K=Lt,nt=ot|0,v=!0}},attach(Y){Ot.detach(),V=Y,Y.addEventListener("keydown",Et),Y.addEventListener("keyup",pt),Y.addEventListener("blur",ft)},detach(){V&&(V.removeEventListener("keydown",Et),V.removeEventListener("keyup",pt),V.removeEventListener("blur",ft),V=null)},handleKey(Y,Lt){let ot=c.get(Y);if(ot===void 0)return!1;if(Lt){if(!E.has(Y)){E.add(Y);for(let G=0;G<a;G++)ot&1<<G&&p[G]++;h|=ot}}else if(E.delete(Y))for(let G=0;G<a;G++)ot&1<<G&&p[G]>0&&p[G]--;return!0},reset(){ft(),M=0,y.fill(0),At=[],Ft=0,Ot.script.timelineDone=!0,I=!1,P=!1,Z=0,B=!1,nt=0,X=!1,_=0,k=!1,Ot.pointer.down=Ot.pointer.pressed=Ot.pointer.released=!1,R=U=0,Ot.mask=0,L.fill(Ni),$=null,Ot.script.playing=!1}},Dt=t.source!==void 0?t.source:typeof b.window<"u"?b.window:null;return Dt&&Ot.attach(Dt),Ot}X0();an();co();Ir();Hn();d0();Wn();ee();ga();an();Jr();ee();var v1=new Float32Array(256);for(let t=0;t<256;t++){let e=t/255;v1[t]=e<=.04045?e/12.92:Math.pow((e+.055)/1.055,2.4)}var My=Math.PI*2;var gy=new Float32Array(128);ga();y0();b0();T0();I0();D0();C0();j0();var Ne=Object.freeze({EMPTY:0,SOLID:1,ONEWAY:2,LADDER:3,SLOPE_R:4,SLOPE_L:5,HAZARD:6,WATER:7,WATER_SURFACE:8,CRUMBLE:9,BREAKABLE:10}),Ay=Object.freeze({".":[Ne.EMPTY,0]," ":[Ne.EMPTY,0],"#":[Ne.SOLID,1],"-":[Ne.ONEWAY,1],H:[Ne.LADDER,0]});var Or=t=>t===Ne.SOLID||t===Ne.CRUMBLE||t===Ne.BREAKABLE;Ir();ee();an();var k1=t=>t>=ta?255:ln(t),T1=un.behind,Nr=()=>typeof performance<"u"?performance.now():Date.now();function S1(t,e,n,r,a,o){return[Math.ceil(Math.max(0,t-a)*n)+a,Math.ceil(Math.max(0,e-o)*r)+o]}var ru=(t,e,n)=>e*t+n/2*(1-t);function*E1(t){let e=Nr(),n=Ln(),r=t.view??[n.w,n.h],a=t.grid??null,o=a?a.pxW:(t.size??r)[0],s=a?a.pxH:(t.size??r)[1],i=(t.seed??(a?a.seed:1))>>>0,l=_r(i),c=t.budgetMs??0,f=Nr(),u=[],d=[],m=[],x=new Uint8Array(o*s),F={},b={};for(let X of t.layers){if(F[X.name])throw new Error(`bakeScene: duplicate layer "${X.name}"`);let _=Array.isArray(X.parallax)?X.parallax[0]:X.parallax,v=Array.isArray(X.parallax)?X.parallax[1]:X.parallax,[A,I]=X.size??(_===1&&v===1?[o,s]:S1(o,s,_,v,r[0],r[1])),Q=new _a(A,I);Q.view=r;let D=X.brush??{};Q.brush({z:D.z??X.z,occ:D.occ??(_===1&&X.z<=T1?255:0),emis:D.emis??0,nx:D.nx??0,ny:D.ny??0}),F[X.name]=Q,b[X.name]={...X,px:_,py:v,zb:k1(X.z)},X.z>=ta&&X.z<1&&u.push(`layer "${X.name}" at z ${X.z} is SKY (z \u2265 ${ta} \u2192 byte 255: unlit, unfogged); a lit, fogged far layer needs z < ${ta}`)}for(let X=1;X<t.layers.length;X++)for(let _=0;_<X;_++)Math.abs(t.layers[X].z-t.layers[_].z)<.045&&u.push(`layers "${t.layers[_].name}" and "${t.layers[X].name}" have z closer than 0.045: the renderer may merge their scroll classes`);let w=X=>{let _=b[X];if(!_)throw new Error(`bakeScene: no layer "${X}"`);return _},E=new Set,p={seed:i,stage:"",rng:l,fork:X=>l.fork(typeof X=="string"?Ja(X):X),view:r,width:o,height:s,grid:a,surface:null,layers:F,defs:b,toLayerX:(X,_)=>ru(w(X).px,_,r[0]),toLayerY:(X,_)=>ru(w(X).py,_,r[1]),toLayer:(X,_,v)=>[p.toLayerX(X,_),p.toLayerY(X,v)],fromLayer:(X,_,v)=>{let A=w(X);return[(_-r[0]/2*(1-A.px))/A.px,(v-r[1]/2*(1-A.py))/A.py]},keep:(X,_)=>{X|=0,_|=0,X>=0&&_>=0&&X<o&&_<s&&(x[_*o+X]=1)},addLight:X=>{d.push(X)},addDynamic:X=>{m.push(X)},due:()=>c>0&&Nr()-f>=c,warn:X=>{E.has(X)||(E.add(X),u.push(X))},data:t.data??{}},h={};function*M(X,_){let v=Nr(),A=0,I=_();if(I&&typeof I.next=="function")for(;;){let Q=I.next();if(Q.done){I=Q.value;break}A+=Nr()-v,(yield)!==!1&&(f=Nr()),v=Nr()}return A+=Nr()-v,h[X]=(h[X]??0)+A,I}a&&(p.surface=yield*M("surface",()=>I1(a,p.due)));let y={},R=()=>{let X=0;for(let _ in F)X+=F[_].rejected;return X};for(let X of t.stages){p.stage=X.name,p.rng=l.fork(Ja(X.name));let _=p.rng;p.fork=I=>_.fork(typeof I=="string"?Ja(I):I);let v=R();yield*M(X.name,()=>X.paint(p));let A=R()-v;A>0&&(y[X.name]=(y[X.name]??0)+A),yield X.name}p.stage="finish";let U=0,L=0,$=0,H=0,W=Nr();for(let X of t.layers){if(!X.finish)continue;let _=X.finish===!0?{}:X.finish,v=F[X.name],A=v.w===o&&v.h===s,I=A?x:null;if(_.join!==!1&&(U+=au(v,I),U+=au(v,I)),_.despeckle&&a&&p.surface&&A){let Q=typeof _.despeckle=="object"?_.despeckle:{};H+=O1(v,p.surface.solid,I,Q.zMin??1,Q.zMax??255).orphans}_.normals!==!1&&(L+=N1(v,_.bevelRadius??2,_.bevelDepthGap??10,0,v.h,_.thinFlat!==!1)),_.normals!==!1&&_.joinNormals!==!1&&($+=D1(v)),p.due()&&(yield,f=Nr())}h.finish=Nr()-W;let C=[],V={};for(let X of t.layers){let _=F[X.name],v=P1(_);if(V[X.name]={w:_.w,h:_.h,filled:v},v===0&&!t.keepEmpty)continue;let A=b[X.name];C.push(_.toLayer(X.name,X.z,[A.px,A.py]))}let et={};for(let X of t.layers){let _=b[X.name];if(_.px!==1||_.py!==1)continue;let v=F1(F[X.name]);if(v>0&&(et[X.name]=v),v>=z1){let A=`layer "${X.name}": ${Math.round(v*100)} % of its px are back-wall depth (z \u2265 ${ou.toFixed(2)}) with occ 255 \u2014 an occluder the size of a wall. Lights in front of it show hard star-shaped cores and the wall stays dark. Back walls, panels and fixtures behind the actors take occ 0: brush({ z: Z.WALL, occ: 0 }) (a parallax-1 layer starts at occ 255).`;u.push(A),typeof console<"u"&&console.warn(`[bake] ${A}`)}}let K=0;for(let X in h)K+=h[X];h.total=K;let nt=o*s/(r[0]*r[1]);return{layers:C,buffers:F,surface:p.surface,lights:d,dynamic:m,ctx:p,stats:{ms:h,screens:nt,msPerScreen:K/Math.max(1e-6,nt),joined:U,bevelPx:L,normalsJoined:$,orphans:H,layers:V,warnings:u,hidden:y,wallOcc:et}}}var ou=un.Z.WALL-.04,z1=.08;function F1(t){let e=ln(ou),n=ln(un.playMax+.02),r=t.albedo,a=t.aux,o=t.w*t.h,s=0;for(let i=0;i<o;i++){let l=a[i*4];l>=e&&l<=n&&r[i*4+3]>=128&&s++}return o>0?s/o:0}function iu(t){let e=E1({...t,budgetMs:0});for(;;){let n=e.next();if(n.done)return n.value}}function su(t,e,n={}){let r=n.play??"SURFACE",a=e??t.bands.filter(s=>s.parallax!==1&&s.z<.97||s.name===r).map(s=>s.name),o=[];for(let s of a){let i=t.bands.find(l=>l.name===s);if(!i)throw new Error(`layersFromDepth: no band ${s}`);o.push({name:s.toLowerCase(),z:i.z,parallax:i.parallax,finish:s===r})}return o.sort((s,i)=>i.z-s.z)}var L1=Object.freeze({top:!0,bottom:!0,left:!0,right:!0});function*R1(t,e,n,r,a){let o=e*n,s=new Uint8Array(o),i=new Uint8Array(o);r()&&(yield);let l=new Uint8Array(o),c=new Uint8Array(o);r()&&(yield);let f=n>512?31:63;for(let w=0;w<e;w++){let E=a.top?200:0;for(let p=0,h=w;p<n;p++,h+=e)E=t[h]?E<255?E+1:255:0,s[h]=E;E=a.bottom?200:0;for(let p=n-1,h=(n-1)*e+w;p>=0;p--,h-=e)E=t[h]?E<255?E+1:255:0,i[h]=E;(w&f)===f&&r()&&(yield)}for(let w=0;w<n;w++){let E=a.left?200:0;for(let p=0,h=w*e;p<e;p++,h++)E=t[h]?E<255?E+1:255:0,l[h]=E;E=a.right?200:0;for(let p=e-1,h=w*e+e-1;p>=0;p--,h--)E=t[h]?E<255?E+1:255:0,c[h]=E;(w&31)===31&&r()&&(yield)}r()&&(yield);let u=e+2,d=n+2,m=new Uint16Array(u*d),x=function*(){for(let w=1;w<=n;w++){(w&31)===0&&r()&&(yield);for(let E=1,p=w*u+1;E<=e;E++,p++){let h=m[p];if(h===0)continue;let M=m[p-1]+3;M<h&&(h=M),M=m[p-u]+3,M<h&&(h=M),M=m[p-u-1]+4,M<h&&(h=M),M=m[p-u+1]+4,M<h&&(h=M),m[p]=h}}for(let w=n;w>=1;w--){(w&31)===0&&r()&&(yield);for(let E=e,p=w*u+e;E>=1;E--,p--){let h=m[p];if(h===0)continue;let M=m[p+1]+3;M<h&&(h=M),M=m[p+u]+3,M<h&&(h=M),M=m[p+u+1]+4,M<h&&(h=M),M=m[p+u-1]+4,M<h&&(h=M),m[p]=h}}},F=new Uint8Array(o),b=new Uint8Array(o);r()&&(yield),m.fill(6e4),a.top||m.fill(0,0,u),a.bottom||m.fill(0,(d-1)*u,d*u);for(let w=0;w<d;w++)a.left||(m[w*u]=0),a.right||(m[w*u+u-1]=0);for(let w=0;w<n;w++){for(let E=0,p=w*e,h=(w+1)*u+1;E<e;E++,p++,h++)m[h]=t[p]?6e4:0;(w&127)===127&&r()&&(yield)}r()&&(yield),yield*x(),r()&&(yield);for(let w=0;w<n;w++){for(let E=0,p=w*e,h=(w+1)*u+1;E<e;E++,p++,h++){let M=(m[h]+1)/3|0;F[p]=M>255?255:M}(w&127)===127&&r()&&(yield)}r()&&(yield),m.fill(6e4);for(let w=0;w<n;w++){for(let E=0,p=w*e,h=(w+1)*u+1;E<e;E++,p++,h++)m[h]=t[p]?0:6e4;(w&127)===127&&r()&&(yield)}r()&&(yield),yield*x(),r()&&(yield);for(let w=0;w<n;w++){for(let E=0,p=w*e,h=(w+1)*u+1;E<e;E++,p++,h++){let M=(m[h]+1)/3|0;b[p]=M>255?255:M}(w&127)===127&&r()&&(yield)}return r()&&(yield),{up:s,dn:i,lf:l,rt:c,dist:F,distOut:b}}function*I1(t,e){let n=8,r=t.w,a=t.h,o=t.pxW,s=t.pxH,i=o*s,l=t.kinds,c=t.mats,f=new Uint8Array(i),u=new Uint8Array(i),d=new Uint8Array(r*a);for(let _=0;_<r*a;_++)l[_]===Ne.EMPTY&&c[_]&&(d[_]=c[_]);let m=_=>_===Ne.BREAKABLE||_===Ne.CRUMBLE,x=_=>_===Ne.ONEWAY||_===Ne.LADDER||_===Ne.HAZARD||m(_);for(let _=0;_<a;_++)for(let v=0;v<r;v++){if(!x(l[_*r+v]))continue;let A=v-1,I=v+1;for(;A>=0&&x(l[_*r+A]);)A--;for(;I<r&&x(l[_*r+I]);)I++;let Q=A>=0&&l[_*r+A]===Ne.EMPTY?c[_*r+A]:0,D=I<r&&l[_*r+I]===Ne.EMPTY?c[_*r+I]:0;if(Q&&Q===D){d[_*r+v]=Q;continue}for(A=_-1,I=_+1;A>=0&&x(l[A*r+v]);)A--;for(;I<a&&x(l[I*r+v]);)I++;let P=A>=0&&l[A*r+v]===Ne.EMPTY?c[A*r+v]:0,Z=I<a&&l[I*r+v]===Ne.EMPTY?c[I*r+v]:0;P&&P===Z?d[_*r+v]=P:Q&&P&&Q===P||Q&&Z&&Q===Z?d[_*r+v]=Q:D&&P&&D===P||D&&Z&&D===Z?d[_*r+v]=D:l[_*r+v]===Ne.BREAKABLE&&(d[_*r+v]=Q||D||P||Z)}e()&&(yield);for(let _=0;_<a;_++){(_&7)===7&&e()&&(yield);for(let v=0;v<r;v++){let A=l[_*r+v],I=c[_*r+v],Q=d[_*r+v];if(Q)for(let P=0;P<n;P++)u.fill(Q,(_*n+P)*o+v*n,(_*n+P)*o+v*n+n);if(A===Ne.EMPTY)continue;let D=I||1;if(Or(A))for(let P=0;P<n;P++)f.fill(D,(_*n+P)*o+v*n,(_*n+P)*o+v*n+n);else if(A===Ne.SLOPE_R||A===Ne.SLOPE_L)for(let P=0;P<n;P++)for(let Z=0;Z<n;Z++){let k=A===Ne.SLOPE_R?Z:n-1-Z;P>=n-1-k&&(f[(_*n+P)*o+v*n+Z]=D)}}}e()&&(yield);let{up:F,dn:b,lf:w,rt:E,dist:p,distOut:h}=yield*R1(f,o,s,e,L1),M=(_,v)=>_<0||v<0||_>=r||v>=a?Ne.SOLID:l[v*r+_],y=(_,v)=>_<0||v<0||_>=r||v>=a?0:c[v*r+_]||1,R=(_,v)=>Or(M(_,v)),U=_=>_===Ne.SLOPE_R||_===Ne.SLOPE_L,L=new Float32Array(r*a),$=new Uint8Array(r*a),H=18;for(let _=0;_<a;_++){for(let v=0;v<r;v++){let A=0,I=0;for(let Q=-1;Q<=1;Q++){let D=1;for(let P=1;;P++){let Z=_-P;if(Z<0)break;let k=v+Math.round(Q*P*.5);if(k<0||k>=r){I++,P<=H&&(D=(P-1)/H);break}let z=l[Z*r+k];if(Or(z)||U(z)){I++,P<=H&&(D=(P-1)/H);break}}A+=D}L[_*r+v]=A/3,$[_*r+v]=I}(_&7)===7&&e()&&(yield)}let W=(_,v)=>{for(_=_<0?0:_>=r?r-1:_,v=v<0?0:v>=a?a-1:v;v>0&&(Or(l[v*r+_])||U(l[v*r+_]));)v--;return L[v*r+_]};e()&&(yield);let C=[],V=[],et=[],K=[],nt=[];for(let _=0;_<a;_++){let v=null,A=null;for(let I=0;I<=r;I++){let Q=I<r?l[_*r+I]:-1,D=I<r?y(I,_):-1,P=M(I,_-1),Z=I<r&&(Or(Q)||Q===Ne.ONEWAY)&&!Or(P)&&!U(P);v&&(!Z||v.mat!==D||v.kind!==Q)&&(v.sky/=v.len/n,C.push(v),v=null),Z&&(v||(v={tx:I,ty:_,x:I*n,y:_*n,len:0,mat:D,kind:Q,sky:0}),v.len+=n,v.sky+=W(I,_-1));let k=I<r&&(Or(Q)||U(Q))&&!R(I,_+1);A&&(!k||A.mat!==D)&&(V.push(A),A=null),k&&(A||(A={tx:I,ty:_,x:I*n,y:(_+1)*n,len:0,mat:D,kind:Q}),A.len+=n)}(_&31)===31&&e()&&(yield)}e()&&(yield);for(let _=0;_<r;_++){(_&31)===31&&e()&&(yield);for(let A of[-1,1]){let I=null;for(let Q=0;Q<=a;Q++){let D=Q<a?l[Q*r+_]:-1,P=Q<a?y(_,Q):-1,Z=M(_+A,Q),k=Or(Z)||(A<0?Z===Ne.SLOPE_R:Z===Ne.SLOPE_L),z=Q<a&&Or(D)&&!k;I&&(!z||I.mat!==P)&&(et.push(I),I=null),z&&(I||(I={tx:_,ty:Q,x:A<0?_*n:(_+1)*n,y:Q*n,len:0,mat:P,kind:D,side:A}),I.len+=n)}}let v=null;for(let A=0;A<=a;A++){let I=A<a&&l[A*r+_]===Ne.LADDER;v&&!I&&(nt.push(v),v=null),I&&(v||(v={tx:_,ty:A,x:_*n,y:A*n,len:0,mat:c[A*r+_],kind:Ne.LADDER}),v.len+=n)}}e()&&(yield);for(let _=0;_<a;_++)for(let v=0;v<r;v++){let A=l[_*r+v];if(!U(A))continue;let I=A===Ne.SLOPE_R?1:-1,Q=y(v,_),D=v-I,P=_+1;if(D>=0&&D<r&&P<a&&l[P*r+D]===A&&y(D,P)===Q)continue;let Z=0,k=0;for(;;){let z=v+I*Z,O=_-Z;if(z<0||z>=r||O<0||l[O*r+z]!==A||y(z,O)!==Q)break;k+=W(z,O-1),Z++}K.push({tx:v,ty:_,x:I>0?v*n:(v+1)*n,y:(_+1)*n,len:Z*n,mat:Q,kind:A,dir:I,sky:k/Z})}let X=[];e()&&(yield);for(let _=1;_<a;_++)for(let v=1;v<r;v++){let A=R(v-1,_-1),I=R(v,_-1),Q=R(v-1,_),D=R(v,_),P=(A?1:0)+(I?1:0)+(Q?1:0)+(D?1:0);if(P!==1&&P!==3)continue;let Z=P===1,k=(Z?A||Q:!A||!Q)?-1:1,z=(Z?A||I:!A||!I)?-1:1,O=Z?-k:k,B=Z?-z:z,at=Z?v+(k<0?-1:0):v+(k<0?0:-1),xt=Z?_+(z<0?-1:0):_+(z<0?0:-1);X.push({x:v*n,y:_*n,convex:Z,sx:O,sy:B,mat:y(at,xt)})}return{w:o,h:s,tw:r,th:a,solid:f,back:u,backTile:d,dist:p,distOut:h,up:F,dn:b,lf:w,rt:E,skyTile:L,roofTile:$,roofed:(_,v)=>{let A=_>>3,I=v>>3;return A<0||I<0||A>=r||I>=a?0:$[I*r+A]/3},tops:C,undersides:V,walls:et,slopes:K,ladders:nt,corners:X,sky:(_,v)=>W(_>>3,v>>3),solidAt:(_,v)=>_<0||v<0||_>=o||v>=s?255:f[v*o+_],distAt:(_,v)=>_<0||v<0||_>=o||v>=s?255:p[v*o+_]}}function O1(t,e,n,r=1,a=255,o=1,s=t.h-1){let i=t.w,l=t.h,c=t.albedo,f=t.aux,u=i*4,d=0,m=0;o<1&&(o=1),s>l-1&&(s=l-1);for(let x=o;x<s;x++)for(let F=1,b=x*i+1;F<i-1;F++,b++){if(e&&!e[b]||n&&n[b])continue;let w=b*4,E=f[w];if(E===0||E<r||E>a||f[w+1]!==0)continue;let p=w-4,h=w+4,M=w-u,y=w+u;if(f[p]===0||f[h]===0||f[M]===0||f[y]===0||(f[p]===E?1:0)+(f[h]===E?1:0)+(f[M]===E?1:0)+(f[y]===E?1:0)<3)continue;m++;let R=c[w]<<16|c[w+1]<<8|c[w+2],U=c[p]<<16|c[p+1]<<8|c[p+2];if(U===R)continue;let L=c[h]<<16|c[h+1]<<8|c[h+2];if(L===R)continue;let $=c[M]<<16|c[M+1]<<8|c[M+2];if($===R)continue;let H=c[y]<<16|c[y+1]<<8|c[y+2];if(H===R)continue;let W=M-4,C=M+4,V=y-4,et=y+4;if((c[W]<<16|c[W+1]<<8|c[W+2])===R&&(c[et]<<16|c[et+1]<<8|c[et+2])===R||(c[C]<<16|c[C+1]<<8|c[C+2])===R&&(c[V]<<16|c[V+1]<<8|c[V+2])===R)continue;d++;let K=U;U===L||U===$||U===H?K=U:L===$||L===H?K=L:$===H&&(K=$),c[w]=K>>16&255,c[w+1]=K>>8&255,c[w+2]=K&255}return{orphans:d,tested:m}}var q0=4,ka=12;function au(t,e,n=1,r=t.h-1){let a=t.w,o=t.h,s=t.albedo,i=t.aux,l=a*4,c=0;n<1&&(n=1),r>o-1&&(r=o-1);for(let f=n;f<r;f++)for(let u=1,d=f*a+1;u<a-1;u++,d++){let m=d*4,x=i[m];if(x===0||i[m+1]!==0||e&&e[d])continue;let F=s[m],b=s[m+1],w=s[m+2],E=m-4,p=m+4,h=m-l,M=m+l;if(i[E]!==0&&s[E]===F&&s[E+1]===b&&s[E+2]===w||i[p]!==0&&s[p]===F&&s[p+1]===b&&s[p+2]===w)continue;let y=i[h]!==0&&s[h]===F&&s[h+1]===b&&s[h+2]===w,R=i[M]!==0&&s[M]===F&&s[M+1]===b&&s[M+2]===w;if(y||R){let nt=1;if(y)for(let X=h,_=f-1;nt<q0&&_>=0&&i[X]!==0&&s[X]===F&&s[X+1]===b&&s[X+2]===w;X-=l,_--)nt++;if(R)for(let X=M,_=f+1;nt<q0&&_<o&&i[X]!==0&&s[X]===F&&s[X+1]===b&&s[X+2]===w;X+=l,_++)nt++;if(nt>=q0)continue}else{let nt=h-4,X=h+4,_=M-4,v=M+4;if(i[nt]!==0&&i[v]!==0&&s[nt]===F&&s[nt+1]===b&&s[nt+2]===w&&s[v]===F&&s[v+1]===b&&s[v+2]===w||i[X]!==0&&i[_]!==0&&s[X]===F&&s[X+1]===b&&s[X+2]===w&&s[_]===F&&s[_+1]===b&&s[_+2]===w)continue}let U=i[E]!==0&&i[E+1]===0&&(i[E]>x?i[E]-x:x-i[E])<=ka,L=i[p]!==0&&i[p+1]===0&&(i[p]>x?i[p]-x:x-i[p])<=ka,$=!y&&i[h]!==0&&i[h+1]===0&&(i[h]>x?i[h]-x:x-i[h])<=ka,H=!R&&i[M]!==0&&i[M+1]===0&&(i[M]>x?i[M]-x:x-i[M])<=ka,W=U?s[E]<<16|s[E+1]<<8|s[E+2]:-1,C=L?s[p]<<16|s[p+1]<<8|s[p+2]:-2,V=$?s[h]<<16|s[h+1]<<8|s[h+2]:-3,et=H?s[M]<<16|s[M+1]<<8|s[M+2]:-4,K=-1;U&&(W===C||W===V||W===et)?K=E:L&&(C===V||C===et)?K=p:$&&V===et?K=h:U&&L?K=(u^f)&1?E:p:K=U?E:L?p:$?h:H?M:-1,!(K<0)&&(s[m]=s[K],s[m+1]=s[K+1],s[m+2]=s[K+2],i[m]=i[K],i[m+2]=i[K+2],i[m+3]=i[K+3],c++)}return c}function N1(t,e=2,n=10,r=0,a=t.h,o=!0){let s=t.w,i=t.h,l=t.aux,c=s*4,f=0;r<0&&(r=0),a>i&&(a=i);for(let u=r;u<a;u++){let d=u>=e&&u<i-e;for(let m=0,x=u*c;m<s;m++,x+=4){let F=l[x];if(F===0)continue;let b=F+n;if(d&&m>=e&&m<s-e){let h=l[x-4];if(h!==0&&h<=b&&(h=l[x+4],h!==0&&h<=b&&(h=l[x-c],h!==0&&h<=b&&(h=l[x+c],h!==0&&h<=b&&(h=l[x-e*4],h!==0&&h<=b&&(h=l[x+e*4],h!==0&&h<=b&&(h=l[x-e*c],h!==0&&h<=b&&(h=l[x+e*c],h!==0&&h<=b&&(h=l[x-c-4],h!==0&&h<=b&&(h=l[x-c+4],h!==0&&h<=b&&(h=l[x+c-4],h!==0&&h<=b&&(h=l[x+c+4],h!==0&&h<=b))))))))))))continue}if(o&&d&&m>=e&&m<s-e){let h=l[x-4],M=1;if(h!==0&&h<=b&&(M++,h=l[x-8],h!==0&&h<=b&&M++),h=l[x+4],h!==0&&h<=b&&(M++,h=l[x+8],h!==0&&h<=b&&M++),M<=2||(h=l[x-c],M=1,h!==0&&h<=b&&(M++,h=l[x-2*c],h!==0&&h<=b&&M++),h=l[x+c],h!==0&&h<=b&&(M++,h=l[x+2*c],h!==0&&h<=b&&M++),M<=2))continue}let w=0,E=0;for(let h=-e;h<=e;h++){let M=u+h;if(!(M<0||M>=i))for(let y=-e;y<=e;y++){if(y===0&&h===0)continue;let R=m+y;if(R<0||R>=s)continue;let U=l[(M*s+R)*4];if(U===0||U>b){let L=1/(y*y+h*h);w+=y*L,E+=h*L}}}let p=Math.sqrt(w*w+E*E);if(p>1e-4){let h=Math.min(1,p/e)/p;l[x+2]=Math.round(w*h*127+128),l[x+3]=Math.round(E*h*127+128),f++}}}return f}function D1(t,e=1,n=t.h-1){let r=t.w,a=t.h,o=t.albedo,s=t.aux,i=r*4,l=0;e<1&&(e=1),n>a-1&&(n=a-1);for(let c=e;c<n;c++)for(let f=1,u=(c*r+1)*4;f<r-1;f++,u+=4){let d=s[u];if(d===0)continue;let m=o[u],x=o[u+1],F=o[u+2],b=s[u+2],w=s[u+3],E=u-4,p=u+4,h=u-i,M=u+i,y=s[E],R=y!==0&&o[E]===m&&o[E+1]===x&&o[E+2]===F&&(y>d?y-d:d-y)<=ka;if(R&&s[E+2]===b&&s[E+3]===w)continue;y=s[p];let U=y!==0&&o[p]===m&&o[p+1]===x&&o[p+2]===F&&(y>d?y-d:d-y)<=ka;if(U&&s[p+2]===b&&s[p+3]===w)continue;y=s[h];let L=y!==0&&o[h]===m&&o[h+1]===x&&o[h+2]===F&&(y>d?y-d:d-y)<=ka;if(L&&s[h+2]===b&&s[h+3]===w)continue;y=s[M];let $=y!==0&&o[M]===m&&o[M+1]===x&&o[M+2]===F&&(y>d?y-d:d-y)<=ka;if($&&s[M+2]===b&&s[M+3]===w||!R&&!U&&!L&&!$)continue;let H=R?s[E+2]<<8|s[E+3]:-1,W=U?s[p+2]<<8|s[p+3]:-2,C=L?s[h+2]<<8|s[h+3]:-3,V=$?s[M+2]<<8|s[M+3]:-4,et;R&&(H===W||H===C||H===V)?et=E:U&&(W===C||W===V)?et=p:L&&C===V?et=h:R&&U?et=(f^c)&1?E:p:et=R?E:U?p:L?h:M,s[u+2]=s[et+2],s[u+3]=s[et+3],l++}return l}function P1(t){let e=t.aux,n=0;for(let r=0;r<e.length;r+=4)e[r]!==0&&n++;return n}ee();var cs=.001,C1={FOCUS_OFFSET_Y:-18,LOOKAHEAD_X:40,LOOKAHEAD_SPEED:110,LOOKAHEAD_EASE_PX:10,LOOKAHEAD_FLIP_TIME:.3,DEADZONE_X:24,AIR_BAND_Y:56,FALL_TRACK_SPEED:220,FALL_LOOK_Y:32,K_X:24,K_Y:5,K_FALL:10,LOOK_HOLD_TIME:.6,LOOK_PAN_Y:64,LOOK_PAN_SPEED:160,ZONE_BLEND_TIME:.4,FRAME_BOTTOM:30,FRAME_TOP:28,FRAME_SIDE:28,ARRIVE_LOOK_Y:0,ARRIVE_HOLD:.5,ARRIVE_EASE:40,LOCK_BLEND_TIME:.6,LOCK_PAN_SPEED:200,SHAKE_MAX_X:6,SHAKE_MAX_Y:4,SHAKE_SPEED:25,SHAKE_RESTART:.1,TRAUMA_DECAY:2,KICK_DECAY:14},U1=Object.freeze(["FOCUS_OFFSET_Y","LOOKAHEAD_X","LOOKAHEAD_SPEED","LOOKAHEAD_EASE_PX","DEADZONE_X","AIR_BAND_Y","FALL_TRACK_SPEED","FALL_LOOK_Y","LOOK_PAN_Y","LOOK_PAN_SPEED","FRAME_BOTTOM","FRAME_TOP","FRAME_SIDE","ARRIVE_LOOK_Y","ARRIVE_EASE","LOCK_PAN_SPEED","SHAKE_MAX_X","SHAKE_MAX_Y"]);function lu(t={}){let e=Ln(),n=t.viewW??e.w,r=t.viewH??e.h,a={...Zr(C1,U1,t.unit??[n,r]),...t.tuning||{}},o=t.seed??11,s=0,i=0,l=0,c=0,f=0,u=0,d=0,m=NaN,x=0,F=0,b=0,w=0,E=0,p=0,h=0,M=0,y=0,R=0,U=0,L=!1,$=0,H=0,W=n,C=r,V=[],et=null,K=1,nt=a.ZONE_BLEND_TIME,X=0,_=0,v=!1,A=0,I=0,Q=0,D=0,P=0,Z=0,k=!1,z=0,O=a.LOCK_BLEND_TIME,B=0,at=0,xt=0,At=0,Ft=!1,Rt=!1,bt=0,it=0,St=0,rt=0,Tt=ft=>{let wt=Q+a.FRAME_SIDE-n,gt=A-a.FRAME_SIDE;return wt>gt?(wt+gt)/2:ft<wt?wt:ft>gt?gt:ft},_t=ft=>{let wt=D+a.FRAME_BOTTOM-r,gt=I-a.FRAME_TOP;return wt>gt?(wt+gt)/2:ft<wt?wt:ft>gt?gt:ft},Mt=(ft,wt,gt)=>gt<=n?wt+(gt-n)/2:Fo(ft,wt,wt+gt-n),Nt=(ft,wt,gt)=>gt<=r?wt+(gt-r)/2:Fo(ft,wt,wt+gt-r);function jt(ft,wt){for(let gt=0;gt<V.length;gt++){let Ot=V[gt].rect;if(ft>=Ot[0]&&ft<Ot[0]+Ot[2]&&wt>=Ot[1]&&wt<Ot[1]+Ot[3])return V[gt]}return null}function oe(ft,wt){let gt=Math.floor(ft),Ot=ft-gt;Ot=Ot*Ot*(3-2*Ot);let Dt=(gt&1?-1:1)*(gt===0?1:.6+.4*Oi(gt,wt)),Y=(gt&1?1:-1)*(gt===-1?1:.6+.4*Oi(gt+1,wt));return Dt+(Y-Dt)*Ot}let q=0,ut=0;function Et(){let ft=s+l,wt=i+F+b+P;if(et){if(et.type==="camera-offset"&&et.offset)ft+=et.offset[0],wt+=et.offset[1];else if(et.type==="camera-vista"){let Dt=et.rect;ft=et.target?et.target[0]:Dt[0]+Dt[2]/2,wt=et.target?et.target[1]:Dt[1]+Dt[3]/2}}let gt=Tt(ft-n/2),Ot=_t(wt-r/2);if(et&&et.type==="camera-lock"){let Dt=et.bounds||et.rect;et.lockX!==!1&&(gt=Mt(gt,Dt[0],Dt[2])),et.lockY!==!1&&(Ot=Nt(Ot,Dt[1],Dt[3]))}if(bt=gt,it=Ot,z>0){let Dt=z*z*(3-2*z),Y=Mt(gt,B,at-B);if(gt=k?St+(Y-St)*Dt:gt+(Y-gt)*Dt,Ft){let Lt=Nt(Ot,xt,At-xt);Ot=k?rt+(Lt-rt)*Dt:Ot+(Lt-Ot)*Dt}}q=Mt(gt,$,W),ut=Nt(Ot,H,C)}let pt={x:0,y:0,prevX:0,prevY:0,shakeX:0,shakeY:0,viewW:n,viewH:r,trauma:0,shakeEnabled:!0,tuning:a,get cx(){return pt.x+n/2},get cy(){return pt.y+r/2},get baseX(){return p},get baseY(){return h},get lookX(){return l},get lookSide(){return c},get zone(){return et},get locked(){return k},get lockWeight(){return z},get arriveLook(){return P},get window(){return[s-a.DEADZONE_X/2,i-a.AIR_BAND_Y,a.DEADZONE_X,a.AIR_BAND_Y*2]},setBounds(ft,wt,gt,Ot){$=ft,H=wt,W=gt,C=Ot},setZones(ft){V=(ft||[]).filter(wt=>wt&&typeof wt.type=="string"&&wt.type.startsWith("camera-")&&wt.rect),et=null},setScene(ft){pt.setBounds(0,0,ft.pxW,ft.pxH),pt.setZones(ft.zones??(ft.def&&ft.def.zones)??null),k=!1,z=0,Rt=!1,P=0,Z=0},setRoom(ft){pt.setScene(ft)},setLock(ft,wt,gt){let Ot=Math.min(ft,wt),Dt=Math.max(ft,wt),Y=!!gt&&typeof gt.y0=="number"&&typeof gt.y1=="number",Lt=Y&&gt?Math.min(gt.y0,gt.y1):0,ot=Y&&gt?Math.max(gt.y0,gt.y1):0;k&&Ot===B&&Dt===at&&Y===Ft&&(!Y||Lt===xt&&ot===At)||(B=Ot,at=Dt,Ft=Y,xt=Lt,At=ot,O=gt&&typeof gt.blend=="number"?Math.max(0,gt.blend):a.LOCK_BLEND_TIME,Rt=!(gt&&typeof gt.blend=="number"),St=p,rt=h,z=0,k=!0,(!v||O<=0)&&(z=1))},clearLock(ft){ft&&typeof ft.blend=="number"?(O=Math.max(0,ft.blend),Rt=!1):k&&(O=a.LOCK_BLEND_TIME,Rt=!0),k=!1,(!v||O<=0)&&(z=0)},addTrauma(ft){ft>0&&((pt.trauma<=0||ft>=a.SHAKE_RESTART)&&(M=0,y++),pt.trauma=Fo(pt.trauma+ft,0,1))},kick(ft,wt){R+=ft,U+=wt},snap(ft,wt){s=ft.x+ft.w/2,i=ft.y+ft.h/2+a.FOCUS_OFFSET_Y,A=ft.x,I=ft.y,Q=ft.x+ft.w,D=ft.y+ft.h,l=0,F=0,b=0,w=0,E=0,c=0,f=0,u=0,d=0,m=s,x=0,P=0,Z=0;let gt=wt||ft.camArrive;gt&&((gt.dirX>0||gt.dirX<0)&&(c=gt.dirX>0?1:-1,l=c*(a.LOOKAHEAD_X+a.DEADZONE_X/2)),(gt.dirY>0||gt.dirY<0)&&(P=(gt.dirY>0?1:-1)*a.ARRIVE_LOOK_Y,Z=a.ARRIVE_HOLD),ft.camArrive===gt&&(ft.camArrive=null)),k&&(z=1),et=jt(s,i),K=1,Et(),p=X=q,h=_=ut,R=U=0,pt.x=pt.prevX=p,pt.y=pt.prevY=h,pt.shakeX=pt.shakeY=0,v=!0},place(ft,wt){return s=ft+n/2,i=wt+r/2,l=0,F=0,b=0,w=0,E=0,c=0,f=0,u=0,d=0,m=s,x=0,P=0,Z=0,et=null,K=1,p=X=q=Mt(ft,$,W),h=_=ut=Nt(wt,H,C),R=U=0,pt.x=pt.prevX=p,pt.y=pt.prevY=h,pt.shakeX=pt.shakeY=0,v=!0,pt},placeCentre(ft,wt){return pt.place(ft-n/2,wt-r/2)},update(ft,wt){v||pt.snap(wt),pt.prevX=pt.x,pt.prevY=pt.y;let gt=wt.vx||0,Ot=wt.vy||0,Dt=wt.x+wt.w/2,Y=wt.y+wt.h/2+a.FOCUS_OFFSET_Y;A=wt.x,I=wt.y,Q=wt.x+wt.w,D=wt.y+wt.h;let Lt=a.DEADZONE_X/2;Dt>s+Lt?s=Dt-Lt:Dt<s-Lt&&(s=Dt+Lt);let ot=Dt-m;m=Dt,(ot!==ot||Math.abs(ot)>32||wt.camHoldLook)&&(ot=0);let G=ot>0?1:ot<0?-1:0;if(G!==0&&(G!==f&&(f=G,u=0,d=0),u+=ot*G,d+=ft,f!==c&&(u>=a.DEADZONE_X||d>=a.LOOKAHEAD_FLIP_TIME-1e-6)&&(c=f,x=0),G===c)){let ce=Ro(a.K_X,ft);x=Math.max(x,Math.min(Math.abs(gt),200));let ie=x*ft*(1-ce)/ce,_e=c*(a.LOOKAHEAD_X+Lt+ie),me=Math.abs(_e-l),We=a.LOOKAHEAD_SPEED*ft,be=me>=a.LOOKAHEAD_EASE_PX?We:Math.max(We*.12,We*me/a.LOOKAHEAD_EASE_PX);l=Ia(l,_e,be)}let Vt=wt.camAnchored!==void 0?wt.camAnchored:!!wt.onGround;if(L=!Vt&&Ot>a.FALL_TRACK_SPEED&&Y>i,Vt||L?i=Y:Y<i-a.AIR_BAND_Y?i=Y+a.AIR_BAND_Y:Y>i+a.AIR_BAND_Y&&(i=Y-a.AIR_BAND_Y),F=Ia(F,L?a.FALL_LOOK_Y:0,120*ft),P!==0&&(Vt&&Z>0&&(Z-=ft),Z<=0&&(P=Ia(P,0,a.ARRIVE_EASE*ft))),Rt){Rt=!1,Et();let ce=k?St:bt,ie=k?rt:it,_e=Math.abs(Mt(bt,B,at-B)-ce);Ft&&(_e=Math.max(_e,Math.abs(Nt(it,xt,At-xt)-ie))),a.LOCK_PAN_SPEED>0&&_e/a.LOCK_PAN_SPEED>O&&(O=_e/a.LOCK_PAN_SPEED)}(k?z<1:z>0)&&(z=O>0?Ia(z,k?1:0,ft/O):k?1:0);let Jt=wt.camLook||0;Jt!==0&&Jt===E?w+=ft:(w=0,E=Jt),b=Ia(b,w>=a.LOOK_HOLD_TIME?Jt*a.LOOK_PAN_Y:0,a.LOOK_PAN_SPEED*ft);let Zt=jt(Dt,Y);if(Zt!==et){Et();let ce=K*K*(3-2*K);X+=(q-X)*ce,_+=(ut-_)*ce,nt=Zt&&Zt.blend!==void 0?Zt.blend:et&&et.blend!==void 0?et.blend:a.ZONE_BLEND_TIME,et=Zt,K=nt>0?0:1}K<1&&(K=Math.min(1,K+ft/nt)),Et();let Kt=K*K*(3-2*K),Wt=X+(q-X)*Kt,ae=_+(ut-_)*Kt;K<1&&z<=0&&!(et&&et.type==="camera-lock")&&(Wt=Mt(Tt(Wt),$,W),ae=Nt(_t(ae),H,C)),p+=(Wt-p)*Ro(a.K_X,ft),h+=(ae-h)*Ro(L?a.K_FALL:a.K_Y,ft),Wt-p<cs&&p-Wt<cs&&(p=Wt),ae-h<cs&&h-ae<cs&&(h=ae),p=Mt(p,$,W),h=Nt(h,H,C),pt.shake(ft)},shake(ft){let wt=0,gt=0;if(pt.trauma>0){let Dt=M*a.SHAKE_SPEED,Y=y&1?-1:1;wt=a.SHAKE_MAX_X*pt.trauma*Y*oe(Dt,o+y*7),gt=a.SHAKE_MAX_Y*pt.trauma*oe(Dt-.5,o+57+y*13),pt.trauma=Math.max(0,pt.trauma-a.TRAUMA_DECAY*ft)}M+=ft;let Ot=Ro(a.KICK_DECAY,ft);R-=R*Ot,U-=U*Ot,Math.abs(R)<.05&&(R=0),Math.abs(U)<.05&&(U=0),pt.shakeEnabled?(wt+=R,gt+=U):wt=gt=0,pt.x=p,pt.y=h,pt.shakeX=wt,pt.shakeY=gt},interp(ft,wt){return wt.x=pt.prevX+(pt.x-pt.prevX)*ft,wt.y=pt.prevY+(pt.y-pt.prevY)*ft,wt},sees(ft,wt,gt,Ot,Dt=16){return ft+gt>pt.x-Dt&&ft<pt.x+n+Dt&&wt+Ot>pt.y-Dt&&wt<pt.y+r+Dt}};return pt}function B1(t){let e=new Map;return{name:t,register(n,r){e.set(n,r)},get(n){return e.get(n)},has(n){return e.has(n)},types(){return[...e.keys()]},unregister(n){return e.delete(n)},clear(){e.clear()},create(n,...r){let a=e.get(n);if(a===void 0)throw new Error(`${t} registry: unknown type "${n}" (registered: ${[...e.keys()].join(", ")||"none"})`);if(typeof a=="function")return a(...r);if(a&&typeof a.create=="function")return a.create(...r);throw new Error(`${t} registry: "${n}" has no factory`)}}}var Py=B1("entity");an();Pa();var Dr=(t,e)=>t[e<=0?0:e>=t.length-1?t.length-1:e|0];function $0(t,e,n){if(n<=0)return t;if(n>=1)return e;let r=t*4096+Math.round(n*4095),a=e,o=cu.get(a);o||(o=new Map,cu.set(a,o));let s=o.get(r);if(s===void 0){let i=Xr(t),l=Xr(e);s=Io(Lo(i[0],l[0],n),Lo(i[1],l[1],n),Lo(i[2],l[2],n)),o.set(r,s)}return s}var cu=new Map;var oi=.05,hs=7,ii=.64,fs=.94,fu=.03,si=1e-9,us=["FRONT","HERO","ACTOR","SURFACE","PROP","WALL"],j1=[{name:"fore",z:.14,parallax:1.1},{name:"near",z:.06,parallax:1.25}],Yn=t=>Math.round(t*1e4)/1e4,li=t=>typeof t=="number"?pa(t).map(Yn):[Yn(t[0]),Yn(t[1]),Yn(t[2])],ja=(t,e,n)=>[Yn(t[0]+(e[0]-t[0])*n),Yn(t[1]+(e[1]-t[1])*n),Yn(t[2]+(e[2]-t[2])*n)],Xa=t=>.2126*t[0]+.7152*t[1]+.0722*t[2],X1=t=>t<=.04045?t/12.92:Math.pow((t+.055)/1.055,2.4),q1=t=>t<=.0031308?t*12.92:1.055*Math.pow(t,1/2.4)-.055,mo=Object.freeze({floor:Object.freeze({near:.1,far:.42}),hue:.5,form:.5,keepShade:.5}),uu=Object.freeze({near:.14,far:.5}),G1=.18,ci=Object.freeze({sun:Object.freeze({shadowStrength:1,shadowLength:120,farShadowAir:.35,cast:Object.freeze({enabled:!0,dist:160}),cookie:Object.freeze({kind:"cloud",contrast:.34,scale:240,coverage:.6,softness:.5,speed:6,wind:Object.freeze([1,.2]),fps:6,far:0,aspect:1.5,farAspect:3})}),shafts:Object.freeze({enabled:!0,intensity:.6,levels:3,sky:.15,streak:Object.freeze({contrast:.3})})});function hu(t={}){let e=typeof t.planes=="number"||t.planes==null?Array.from({length:t.planes??3},()=>({})):t.planes,n=e.length;if(n<1||n>hs)throw new Error(`layerStack: 1 to ${hs} background planes (got ${n})`);let r=n<=5?.68:n===6?.66:ii,a=n<=6?.92:fs,o=[],s=new Map,i=e.map((k,z)=>{let O=Yn(typeof k.z=="number"?k.z:typeof k.depth=="number"?ii+(fs-ii)*k.depth:n===1?.8:r+(a-r)*z/(n-1)),B=String(k.name??`bg${z+1}`);if(!(O>=ii-si&&O<=fs+si))throw new Error(`layerStack: plane "${B}" z ${O} is outside ${ii} \u2026 ${fs}`);let at={name:B.toLowerCase(),band:B.toUpperCase(),z:O,parallax:k.parallax??NaN,haze:k.haze??NaN,color:k.color!=null?li(k.color):[],hex:0,slot:"bg1",detail:k.detail??NaN,floor:0};return typeof k.floor=="number"&&s.set(at,k.floor),at}).sort((k,z)=>k.z-z.z);for(let k=0;k<n;k++){let z=i[k],O=i[k-1];if(O&&z.z-O.z<oi-si)throw new Error(`layerStack: planes "${O.name}" (z ${O.z}) and "${z.name}" (z ${z.z}) are closer than ${oi}`);if(Number.isNaN(z.parallax)&&(z.parallax=Math.min(15,Math.max(1,Math.round((.75-(z.z-.68)*(.5/.24))*16)))/16,O&&z.parallax>=O.parallax&&(z.parallax=Math.max(1/32,O.parallax-1/16))),!(z.parallax>0&&z.parallax<1))throw new Error(`layerStack: plane "${z.name}" parallax must be in (0, 1)`);z.slot=k===0?"bg1":k===1?"bg2":"bg3",Number.isNaN(z.detail)&&(z.detail=Yn(1-.6*(n>1?k/(n-1):.5)))}let l=typeof t.near=="number"||t.near==null?j1.slice(0,Math.max(0,Math.min(2,t.near??1))):t.near,c=String(t.play??"SURFACE").toUpperCase();if(!us.includes(c))throw new Error(`layerStack: play must be one of ${us.join(", ")}`);let f={};for(let k of us)f[k]=No[k];let u=(k,z,O)=>{let B=k.toUpperCase();if(B in f||B==="SKY")throw new Error(`layerStack: layer name "${k}" is taken`);return f[B]={z,parallax:O},B},d=[];for(let k of l){if(!(k.z>0&&k.z<No.FRONT.z-oi+si&&k.parallax>1))throw new Error(`layerStack: near plane "${k.name}" needs z < 0.25 and parallax > 1`);d.push(u(k.name,k.z,k.parallax))}for(let k of i)d.push(u(k.name,k.z,k.parallax));d.push(c),f.SKY={z:1,parallax:typeof t.sky=="object"&&t.sky.parallax||No.SKY.parallax},t.sky&&d.push("SKY");let m=Do(f),x=su(m,d,{play:c});for(let k=1;k<x.length;k++)if(x[k-1].z-x[k].z<oi-si)throw new Error(`layerStack: layers "${x[k-1].name}" and "${x[k].name}" are closer than ${oi} in z`);let F=x.length-1;1+F>Oe&&o.push(`layerStack: ${F} parallax layers, the renderer scrolls ${Oe-1} on their own (MAX_CLS ${Oe}): the farthest will move with the play plane`);let b=typeof t.haze=="string"?{preset:t.haze}:t.haze||{};if(b.preset!=null&&b.preset!=="day")throw new Error(`layerStack: haze preset "${b.preset}" (known: 'day')`);let w=b.preset==="day";for(let k of["color","near"]){let z=b[k];typeof z=="number"&&!Number.isInteger(z)&&o.push(`layerStack: haze.${k} is a COLOUR (0xRRGGBB or linear [r, g, b]); ${z} reads as black. Shares are haze.from / haze.to`)}let E=li(b.color??[.52,.52,.52]),p=b.near!=null?li(b.near):ja([0,0,0],E,.4),h=i[0].z,M=i[n-1].z,y=(k,z)=>{let O=.46;if(n>1&&k<z){let B=Math.sqrt(Math.log(1-k)/Math.log(1-z));O=Math.min(h-.02,Math.max(0,(h-B*M)/(1-B)))}return Yn(O)},R=(k,z)=>Math.min(1,Math.max(0,(k-z)/(1-z))),U=(k,z)=>Math.min(.97,Math.max(.005,X1(Math.min(1,Math.max(0,k)))/Math.max(z,1e-4))),L=b.floor??(w?mo.floor:null),$=L==null?null:typeof L=="number"?{near:L,far:L}:{near:L.near??mo.floor.near,far:L.far??mo.floor.far},H=Math.min(.97,Math.max(.01,b.to??.7)),W=Math.min(H,Math.max(.005,b.from??H*.34));if($){let k=Xa(E),z=k;for(let O=0;O<4;O++){b.to==null&&(H=Math.max(.01,U($.far,z))),b.from==null&&(W=Math.min(H,U(n>1?$.near:$.far,k)));let B=y(W,H);k=Xa(ja(p,E,R(h,B))),z=Xa(ja(p,E,R(M,B)))}}let C=y(W,H),V=k=>R(k,C),et=Yn(-Math.log(1-H)/(2*V(M)*V(M))),K=(k,z)=>Yn(-Math.log(1-k)/(2*V(z)*V(z))),nt={};for(let k=0;k<n;k++){let z=i[k],O=V(z.z),B=k<2||n===3,at=s.get(z)??NaN;(!Number.isNaN(z.haze)||z.color.length>0||!Number.isNaN(at))&&!B&&(o.push(`layerStack: plane "${z.name}" shares the bg3 haze slot with the planes behind bg2: its own haze / color is ignored`),z.haze=NaN,z.color=[],at=NaN),z.color.length||(z.color=ja(p,E,O)),z.haze=Yn(Number.isNaN(z.haze)?Number.isNaN(at)?1-Math.exp(-2*et*O*O):U(at,Xa(z.color)):Math.min(.97,Math.max(0,z.haze))),z.hex=Js(z.color),z.floor=Yn(q1(z.haze*Xa(z.color))),B&&(nt[z.slot]={density:K(z.haze,z.z),color:z.color})}let X={},_=typeof b.keepShade=="number"?Math.min(1,Math.max(0,b.keepShade)):w?mo.keepShade:null;if(t.fog!==!1&&(X.fog={...w?{hue:mo.hue,form:mo.form}:{},..._!=null?{keepShade:_}:{},...t.fog||{},density:et,start:C,near:p,far:E,layers:nt}),t.ambient){let k=li(t.ambient.from),z=li(t.ambient.to),O=B=>n>1?B/(n-1):1;X.ambient={bg1:ja(k,z,O(0))},n>1&&(X.ambient.bg2=ja(k,z,O(1))),n>2&&(X.ambient.bg3=ja(k,z,(O(2)+1)/2))}let v=k=>{let z=String(k).toUpperCase(),O=m.Z[z];if(typeof O!="number")throw new Error(`layerStack: no layer "${k}"`);return us.includes(z)?[m.playMin,m.behind]:[O-fu,Math.min(1,O+fu)]},A=(k,z)=>{let O=v(k),B=v(z),at=O[1]<=B[1]?O:B,xt=at===O?B:O,At=(at[1]+xt[0])/2,Ft=xt[0]-at[1]>=.01;return{zNear:Yn(Ft?at[1]:At-.005),zFar:Yn(Ft?xt[0]:At+.005)}},I=t.light??(w?"day":!1);if(typeof I=="string"&&I!=="day")throw new Error(`layerStack: light preset "${I}" (known: 'day')`);if(I){let k=typeof I=="object"?I:{},z={};if(k.shadows!==!1){let O={...ci.sun,...k.shadows||{}};for(let B in O)B!=="cookie"&&B!=="cast"&&(z[B]=O[B]);z.cast={...ci.sun.cast,...k.shadows&&k.shadows.cast||{}}}if(k.cookie!==!1&&(z.cookie={...ci.sun.cookie,...k.cookie||{}},z.cookie.wind=[z.cookie.wind[0],z.cookie.wind[1]],z.cookie.far>0&&z.cookie.kind!=="cloud"&&(o.push(`layerStack: light.cookie.far ${z.cookie.far} with a dapple cookie would boil over the planes behind the play plane (not rigid): held at 0. kind: 'cloud' lies in each plane's own px and may`),z.cookie.far=0)),Object.keys(z).length&&(X.sun=z),k.shafts!==!1){let O={...ci.shafts,...k.shafts||{}};O.streak={...ci.shafts.streak,...k.shafts&&k.shafts.streak||{}};let B=n>1?A(i[0].name,i[Math.min(2,n-1)].name):A(c,i[0].name);O.zNear==null&&(O.zNear=B.zNear),O.zFar==null&&(O.zFar=B.zFar),X.shafts=O}}let Q=b.limit,D=Q===!1?null:typeof Q=="number"?{near:Q,far:Q}:{near:(Q&&Q.near)??uu.near,far:(Q&&Q.far)??uu.far},P=!1,Z=k=>{if(P||!D||t.fog===!1)return"";P=!0;let z=[];for(let B=0;B<n;B++){let at=i[B],xt=n>1?D.near+(D.far-D.near)*B/(n-1):D.far;at.floor>xt+.005&&z.push(`${at.name} ${at.floor.toFixed(2)} (limit ${xt.toFixed(2)}, haze ${Math.round(at.haze*100)} %)`)}if(!z.length)return"";let O=`layerStack: ${k}: the haze lifts black to ${z.join(", ")} (sRGB 0..1). Nothing on those planes shows darker, so the picture loses its dark end and reads washed out. Fit the shares to a floor (haze: { preset: 'day', color } or haze.floor: { near, far }), lower haze.from / haze.to, give a plane its own floor, or darken haze.near; haze.limit / haze.daylight: false silence this`;return o.push(O),O};if((b.daylight===!0||w&&b.daylight!==!1)&&Z("daylight haze"),!t.quiet)for(let k of o)console.warn(k);return{layers:x,depth:m,env:X,planes:i,warnings:o,tone(k,z,O=.5){let B=i.find(at=>at.name===String(k).toLowerCase());return B?$0(z,B.hex,Math.min(1,B.haze*O)):(v(k),z)},between:A,apply(k){let z=k;X.fog&&(z.fog={...z.fog||{},...X.fog}),X.ambient&&(z.ambient={...z.ambient||{},...X.ambient});let O=[],B=At=>typeof At=="object"&&At!==null?JSON.stringify(At):String(At),at=(At,Ft,Rt,bt=[])=>{let it=Ft&&typeof Ft=="object"?Ft:{},St={...At,...it};for(let rt in At){if(bt.includes(rt)){St[rt]=At[rt]&&typeof At[rt]=="object"?at(At[rt],it[rt],`${Rt}.${rt}`):it[rt]??At[rt];continue}it[rt]!==void 0&&B(it[rt])!==B(At[rt])&&O.push(`${Rt}.${rt} ${B(it[rt])} (stack: ${B(At[rt])})`)}return St};if(X.sun&&(z.sun=at(X.sun,z.sun,"sun",["cookie","cast"])),X.shafts&&(z.shafts=at(X.shafts,z.shafts,"shafts",["streak"])),O.length){let At=`layerStack.apply: the env's own values are kept where it sets them: ${O.join(", ")}. The stack's light preset does not replace an explicit field; drop it from the env to take the stack's, or pass it to layerStack({ light }) to say it once`;o.includes(At)||(o.push(At),t.quiet||console.warn(At))}let xt=z.sky;if(b.daylight!==!1&&xt&&xt.top&&xt.bottom&&xt.top.length>=3&&xt.bottom.length>=3){let At=.5*(Xa(xt.top)+Xa(xt.bottom))*(typeof xt.gain=="number"?xt.gain:1);if(At>=G1){let Ft=Z(`a daylight env (sky luma ${At.toFixed(2)})`);Ft&&!t.quiet&&console.warn(Ft)}}return k}}}an();var Qy=Object.freeze([1,.75,.5]);var Jy=new Float32Array(2);ee();ga();co();Ir();var $1=256,lM=Object.freeze(["flat","plane","round","relief"]),cM=Object.freeze(["sphere","dome","cylinder","cylinderX","cone"]),fM=Object.freeze(["courses","boards","panels","tiles","scales","weave","clumps","streaks","cells","grain","marks","none"]),uM=Object.freeze(["move","turn","warp","flow","cycle","flicker"]),hM=Object.freeze(["wind","wave","ripple","noise","pulse","disturb"]),dM=Object.freeze(["mass","opening","accent","light"]),mM=Object.freeze(["wobble","chip","scallop","step"]),du=7,W1=1.5,mu=.025,pu=.04,xu=12,yu=.7;var sr=t=>typeof t=="number"&&Number.isFinite(t),fi=t=>Array.isArray(t)&&t.length===2&&sr(t[0])&&sr(t[1]),Ta=t=>Number.isInteger(t)&&t>=0&&t<=16777215,yo=t=>sr(t)&&t>=0&&t<=1;function Pr(t){if(!t||typeof t!="object")return null;if(Array.isArray(t.box)&&t.box.length===4&&t.box.every(sr))return t.box.slice();if(Array.isArray(t.outline)&&t.outline.length>=3&&t.outline.every(fi)){let e=1/0,n=1/0,r=-1/0,a=-1/0;for(let o of t.outline)o[0]<e&&(e=o[0]),o[1]<n&&(n=o[1]),o[0]>r&&(r=o[0]),o[1]>a&&(a=o[1]);return[e,n,r-e,a-n]}return null}function Mu(t){let e=(t.planes||[]).filter(i=>i&&typeof i.name=="string"&&sr(i.depth)),n=e.find(i=>i.name==="sky")||null,r=e.filter(i=>i!==n),a=r.find(i=>i.depth===0)||null,o=r.filter(i=>i.depth>0).sort((i,l)=>i.depth-l.depth).slice(0,hs),s=r.filter(i=>i.depth<0).sort((i,l)=>l.depth-i.depth).slice(0,2);return{sky:n,play:a,back:o,front:s}}function H1(t){let{sky:e,back:n,front:r}=Mu(t),a=n.length?n:[{name:"bg1",depth:.5}],o=a.length,s=a.map((f,u)=>{let d={name:f.name,depth:o===1?.55:.12+.88*u/(o-1)};return sr(f.parallax)&&f.parallax>0&&f.parallax<1&&(d.parallax=f.parallax),d}),i=r.map((f,u)=>({name:f.name,z:u===0?.14:.06,parallax:sr(f.parallax)&&f.parallax>1?f.parallax:u===0?1.1:1.25})),l=t.light&&t.light.haze||{},c={};return Ta(l.color)&&(c.color=l.color),yo(l.to)&&(c.to=Math.min(.97,Math.max(.01,l.to))),yo(l.from)&&(c.from=Math.min(c.to??.7,Math.max(.005,l.from))),{planes:s,near:i,sky:!!e,haze:c,quiet:!0,...t.tones==="seen"?{fog:!1}:{}}}var ds=t=>{let e=t/255;return e<=.04045?e/12.92:Math.pow((e+.055)/1.055,2.4)},po=t=>[ds(t>>16&255),ds(t>>8&255),ds(t&255)];function xo(t,e){let n=t.material||{},r=Array.isArray(n.ramp)?n.ramp:e[n.ramp];return r&&r.length?r[Math.max(0,Math.min(r.length-1,Number.isInteger(n.body)?n.body:r.length>>1))]:Ta(t.tone)?t.tone:8421504}function Y1(t,e,n,r){if(r[0]=0,r[1]=0,!!t){if(t.kind==="plane")r[1]=-Math.sin((t.pitch||0)*Math.PI/180)*.9,r[0]=-Math.sin((t.yaw||0)*Math.PI/180)*.9;else if(t.kind==="round"){let a=t.of||"sphere",o=t.bands>1?t.bands:5,s=i=>(Math.min(o-1,Math.floor(i*o))+.5)/o*2-1;a!=="cylinderX"&&(r[0]=s(e)*.9),a==="sphere"||a==="cylinderX"?r[1]=s(n)*.9:a==="dome"&&(r[1]=-(1-Math.min(1,Math.floor(n*o)/o))*.9)}}}function wu(t,e={}){if(!t||!fi(t.size))throw new Error("blockoutScene: the plan has no size (run validatePlan)");let n=e.view??[t.size[0],t.size[1]],r=Me(n),a=fi(t.scene)?t.scene:t.size,o=Math.max(n[0],Math.round(a[0]/t.size[0]*n[0])),s=Math.max(n[1],Math.round(a[1]/t.size[1]*n[1])),i=Math.min(n[0],n[1]),l=e.seed??t.seed??1,{sky:c,play:f,back:u,front:d}=Mu(t);if(!f)throw new Error("blockoutScene: the plan has no play plane (a plane with depth 0)");let m=hu(H1(t)),x={[f.name]:m.layers.find(q=>q.finish)?.name??"surface"};for(let q of u)x[q.name]=q.name.toLowerCase();u.length||(x.bg1="bg1");for(let q of d)x[q.name]=q.name.toLowerCase();c&&(x.sky="sky");let F=t.palette&&t.palette.ramps||{},b=[...m.warnings],w=(t.shapes||[]).filter(q=>q&&x[q.plane]&&q.shape),E=e.figures===!1?w.filter(q=>q.figure!==!0):w,p=new Map;if(c&&t.tones!=="seen")for(let q of E)K1(q)&&p.set(q.id,Z1(q,F));let h=t.light&&t.light.key&&sr(t.light.key.azimuth)?t.light.key.azimuth*Math.PI/180:null,M=h===null?void 0:[Math.cos(h),-Math.sin(h)],y=[0,0],R={};for(let q of u)R[q.name]=m.planes.find(ut=>ut.name===q.name.toLowerCase())?.detail??1;let U=(q,ut,Et,pt)=>{let ft=pt.shape,wt=Pr(ft);if(!wt)return;let gt=ce=>ce*ut.w,Ot=ce=>ce*ut.h,Dt=Math.round(gt(wt[0])),Y=Math.round(Ot(wt[1])),Lt=Math.round(gt(wt[0]+wt[2])),ot=Math.round(Ot(wt[1]+wt[3])),G=xo(pt,F),Vt=pt.material||{},Jt=pt.form||null,Zt=Math.max(1,Lt-Dt),Kt=Math.max(1,ot-Y);ut.brush({emis:Vt.emis?Math.round(Vt.emis):0,nx:0,ny:0,mat:Vt.light||0});let ae=Jt&&(Jt.kind==="plane"||Jt.kind==="round")?J1(ut,Dt,Y,Zt,Kt):null;if(Array.isArray(ft.outline)?ut.poly(ft.outline.map(ce=>[gt(ce[0]),Ot(ce[1])]),G):ft.kind==="ellipse"?ut.ellipse((Dt+Lt)/2,(Y+ot)/2,Zt/2,Kt/2,G):ut.rect(Dt,Y,Zt,Kt,G),ae)for(let ce=Math.max(0,Y);ce<Math.min(ut.h,ot);ce++)for(let ie=Math.max(0,Dt);ie<Math.min(ut.w,Lt);ie++){let _e=(ce*ut.w+ie)*4,me=((ce-Y)*Zt+(ie-Dt))*4;ut.aux[_e]===0||(ut.albedo[_e]<<16|ut.albedo[_e+1]<<8|ut.albedo[_e+2])!==G||ae[me+3]!==0&&(ae[me]<<16|ae[me+1]<<8|ae[me+2])===G||(Y1(Jt,(ie-Dt+.5)/Zt,(ce-Y+.5)/Kt,y),ut.setNormal(ie,ce,y[0],y[1]))}},L=[],$=[...c?[c]:[],...u.slice().reverse(),f,...d];for(let q of $){let ut=x[q.name],Et=E.filter(pt=>pt.plane===q.name);Et.length&&(Et.sort((pt,ft)=>{let wt=Pr(pt.shape),gt=Pr(ft.shape);return(gt?gt[2]*gt[3]:0)-(wt?wt[2]*wt[3]:0)}),L.push({name:`plan:${q.name}`,paint:pt=>{let ft=pt.layers[ut];if(!ft){pt.warn(`blockout: no layer "${ut}" for plane "${q.name}"`);return}let wt=pt.defs[ut],gt=q===f||d.includes(q),Ot=[0,0,ft.w,ft.h];for(let Dt of Et){let Y=Dt.material||{},ot=(Dt.role==="light"||Dt.role==="opening"||Y.emis>0||Dt.figure===!0)&&Y.cast!=="none"?{...Y,cast:"none"}:Y;ft.brush({z:wt.z,occ:gt?ot.cast==="slab"?255:ot.cast==="form"?Rr:0:0,emis:0,nx:0,ny:0});let G=p.get(Dt.id);if(G){Q1(ft,Pr(Dt.shape),G,i,l);continue}if(e.paint)try{let Vt=e.paint,Jt={short:i,seed:l+L.length*131+Et.indexOf(Dt)},Zt=Vt.shapeOf(Dt.shape,Ot,Jt),Kt=Vt.formOf(Dt.form||{kind:"flat"},Ot,{...Jt,shape:Zt,light:M}),Wt=Vt.materialOf(ot.ramp!=null?ot:{...ot,ramp:[xo(Dt,F)]},F,{...Jt,detail:R[q.name]});Vt.paintSurface(ft,Zt,Kt,Wt,{z:wt.z,ztest:!1});continue}catch(Vt){pt.warn(`blockout: shape "${Dt.id}" fell back to a flat fill (${Vt.message})`)}U(pt,ft,ut,Dt)}ft.brush({z:wt.z,occ:0,emis:0,nx:0,ny:0,mat:0})}}))}let H=t.light||{},W=H.key||null,C={};if(W&&sr(W.azimuth)){let q=Et=>Math.round(Et*1e4)/1e4,ut=v0({azimuth:W.azimuth,elevation:sr(W.elevation)?W.elevation:45,behind:!!W.behind,color:po(Ta(W.color)?W.color:16777215).map(q),intensity:sr(W.intensity)?W.intensity:1,unit:r});C.sun=ut.sun,ut.rim&&(C.rim=ut.rim)}if(H.fill&&yo(H.fill.near)&&yo(H.fill.far)){let q=Ta(H.haze&&H.haze.color)?po(H.haze.color):[1,1,1],ut=Math.max(q[0],q[1],q[2],.001),Et=pt=>q.map(ft=>Math.round(ds(pt*255)*(.5+.5*(ft/ut))*1e4)/1e4);C.ambient={near:Et(H.fill.near),far:Et(H.fill.far)}}let V=c?E.filter(q=>q.plane==="sky"):[];if(V.length){let q=V.slice().sort((pt,ft)=>(Pr(pt.shape)||[0,0])[1]-(Pr(ft.shape)||[0,0])[1]),ut=p.get(q[0].id),Et=p.get(q[q.length-1].id);C.sky={top:po(ut?ut[0]:xo(q[0],F)),bottom:po(Et?Et[Et.length-1]:xo(q[q.length-1],F))}}let et={};for(let q of m.layers){let ut=Array.isArray(q.parallax)?q.parallax:[q.parallax,q.parallax];et[q.name]=[Math.round(n[0]+(o-n[0])*ut[0]),Math.round(n[1]+(s-n[1])*ut[1])]}let K=q=>(et[q]||[o,s])[0],nt=q=>(et[q]||[o,s])[1],X=(q,ut,Et,pt)=>{let ft=0,wt=1/0,gt=K(x[q.plane]),Ot=nt(x[q.plane]);for(let Dt of E){let Y=Dt.material&&Dt.material.emis,Lt=Dt.plane===q.plane&&Y>0?Pr(Dt.shape):null;if(!Lt)continue;let ot=Math.max(Lt[0]*gt-ut,0,ut-(Lt[0]+Lt[2])*gt),G=Math.max(Lt[1]*Ot-Et,0,Et-(Lt[1]+Lt[3])*Ot),Vt=Math.hypot(ot,G);Vt<=pt&&Vt<wt&&(wt=Vt,ft=Math.round(Y))}return ft},_=(H.lamps||[]).filter(q=>x[q.plane]&&sr(q.x)&&sr(q.y)).map(q=>{let ut=Math.round(q.x*K(x[q.plane])),Et=Math.round(q.y*nt(x[q.plane])),pt=Math.max(2,Math.round((q.radius||.15)*i)),ft=X(q,ut,Et,pt);return{x:ut,y:Et,layer:x[q.plane],color:Ta(q.color)?q.color:16777215,radius:pt,...ft?{emis:ft}:{}}}),v=(H.mirrors||[]).filter(q=>x[q.plane]&&sr(q.line)).map(q=>({axis:q.axis==="x"?"x":"y",line:Math.round(q.line*(q.axis==="x"?K(x[q.plane]):nt(x[q.plane]))),layer:x[q.plane]})),A=(q,ut="")=>{let Et=ut?K(ut):o,pt=ut?nt(ut):s;return[Math.round(q[0]*Et),Math.round(q[1]*pt),Math.max(1,Math.round(q[2]*Et)),Math.max(1,Math.round(q[3]*pt))]},I=new Map(E.map(q=>[q.id,q])),Q=(t.motion||[]).filter(q=>I.has(q.shape)).map(q=>{let ut=I.get(q.shape);return{shape:q.shape,layer:x[ut.plane],op:q.op,field:q.field??null,amp:Math.max(1,Math.round((q.amp??.006)*i)),period:q.period??null,box:A(Pr(ut.shape)||[0,0,1,1],x[ut.plane])}}),D=(t.regions||[]).filter(q=>q&&Array.isArray(q.box)).map(q=>({name:q.name,shape:q.shape??null,box:A(q.box)})),P=w.filter(q=>q.figure===!0&&Pr(q.shape)).map(q=>({id:q.id,layer:x[q.plane],box:A(Pr(q.shape),x[q.plane])})),Z=new Set;for(let q of t.palette&&t.palette.colors||[])Ta(q)&&Z.add(q);for(let q of Object.values(F))if(Array.isArray(q))for(let ut of q)Ta(ut)&&Z.add(ut);for(let q of p.values())for(let ut of q)Z.add(ut);let k=$1-Math.max(0,e.spare??40),z=C.ambient||{near:[.1,.1,.1],far:[.1,.1,.1]},O=C.sun?C.sun.color.map(q=>q*(C.sun.intensity??1)*1.75):null,B=new Map(m.planes.map(q=>[q.name,q])),at=new Map,xt=[],At=[],Ft=[],Rt=new Set,bt=[0,0,0],it=(q,ut,Et,pt,ft,wt)=>{let gt=`${ut}|${Et}|${pt}|${ft?ft.haze:0}|${wt}`;if(Rt.has(gt))return;Rt.add(gt);let Ot=O?xu:1,Dt=pt?xu:1;for(let Y of ut){let Lt=po(Y);for(let ot=0;ot<Ot;ot++)for(let G=0;G<Dt;G++){let Vt=Ot>1?(ot/(Ot-1))**3:0,Jt=Dt>1?(G/(Dt-1))**3:0,Zt=0;for(let ae=0;ae<3;ae++)bt[ae]=Lt[ae]*(Et[ae]+(O?O[ae]*Vt:0)+(pt?pt[ae]*Jt:0)),bt[ae]>Zt&&(Zt=bt[ae]);if(Zt>yu)for(let ae=0;ae<3;ae++)bt[ae]*=yu/Zt;if(ft)for(let ae=0;ae<3;ae++)bt[ae]+=(ft.color[ae]-bt[ae])*ft.haze;let Kt=h0(bt),Wt=at.get(Kt);Wt===void 0?(at.set(Kt,xt.length),xt.push(Kt),At.push(wt),Ft.push(q)):At[Wt]<wt&&(At[Wt]=wt,Ft[Wt]=q)}}};for(let q of E){let ut=q.material||{},Et=q.plane,pt=x[Et],ft=Pr(q.shape);if(Et==="sky"||!ft||ut.light&&ut.light.unlit||ut.emis>0||d.some(Wt=>Wt.name===Et))continue;let wt=Array.isArray(ut.ramp)?ut.ramp:F[ut.ramp],gt=wt?Math.max(0,Math.min(wt.length-1,Number.isInteger(ut.body)?ut.body:wt.length>>1)):0,Ot=wt&&wt.length?wt.slice(Math.max(0,gt-2),gt+3).filter(Ta):[xo(q,F)];if(!Ot.length)continue;let Dt=Et===f.name?null:B.get(pt),Y=Dt&&t.tones!=="seen"&&Dt.haze>0?Dt:null,Lt=(Et===f.name?1:.7)*(ft[2]*ft[3]<.01?.8:1),ot=Et===f.name?z.near:z.far,[G,Vt,Jt,Zt]=A(ft,pt),Kt=!1;for(let Wt of _){if(Wt.layer!==pt)continue;let ae=Math.max(G-Wt.x,0,Wt.x-(G+Jt)),ce=Math.max(Vt-Wt.y,0,Wt.y-(Vt+Zt));ae*ae+ce*ce>=Wt.radius*Wt.radius||(Kt=!0,it(q.id,Ot,ot,po(Wt.color).map(ie=>ie*W1),Y,Lt))}Kt||it(q.id,Ot,ot,null,Y,Lt)}let St=xt.length,rt=new Float64Array(St),Tt=new Float64Array(St),_t=new Float64Array(St),Mt=new Float64Array(St).fill(1/0);for(let q=0;q<St;q++){let ut=Xr(xt[q]);rt[q]=ut[0],Tt[q]=ut[1],_t[q]=ut[2]}let Nt=q=>{let ut=Xr(q);for(let Et=0;Et<St;Et++){let pt=(rt[Et]-ut[0])**2+(Tt[Et]-ut[1])**2+(_t[Et]-ut[2])**2;pt<Mt[Et]&&(Mt[Et]=pt)}};for(let q of Z)Nt(q);for(;;){let q=-1,ut=mu*mu;for(let Et=0;Et<St;Et++){let pt=Mt[Et]*At[Et]*At[Et];pt>ut&&(ut=pt,q=Et)}if(q<0)break;if(Z.size>=k){let Et=0,pt=-1;for(let ft=0;ft<St;ft++)Mt[ft]>Et&&(Et=Mt[ft],pt=ft);Math.sqrt(Et)>pu&&b.push(`blockout: the palette is full (${Z.size} of ${k} colours): a lit tone of shape "${Ft[pt]}" is left ${Math.sqrt(Et).toFixed(3)} (Oklab) from its nearest entry, far enough to snap to another hue (${pu} at most); merge ramps in the plan or lower \`spare\``);break}Z.add(xt[q]),Nt(xt[q])}let{start:jt,first:oe}=V1(t,n);return{stack:m,stages:L,size:[o,s],view:n,seed:l,env:C,key:W,layerOf:x,layerBox:et,lamps:_,mirrors:v,motion:Q,regions:D,figures:P,colors:[...Z],start:jt,first:oe,warnings:b}}function V1(t,e){let n=e??t.size,r=fi(t.scene)?t.scene:t.size,a=Math.max(n[0],Math.round(r[0]/t.size[0]*n[0])),o=Math.max(n[1],Math.round(r[1]/t.size[1]*n[1])),s=fi(t.start)&&yo(t.start[0])&&yo(t.start[1]),i=s?t.start:[0,1],l=Math.max(0,Math.min(a-n[0],Math.round(i[0]*a-n[0]/2))),c=Math.max(0,Math.min(o-n[1],Math.round(i[1]*o-n[1]/2)));return{size:[a,o],start:s?[Math.round(i[0]*a),Math.round(i[1]*o)]:[l+(n[0]>>1),c+(n[1]>>1)],first:[l,c,n[0],n[1]]}}function K1(t){let e=t.shape,n=t.material||{};return t.plane==="sky"&&e&&Array.isArray(e.box)&&e.kind!=="ellipse"&&!e.edge&&!(n.emis>0)&&(!t.form||t.form.kind==="flat")&&(!n.pattern||n.pattern.kind==="none")}function Z1(t,e){let n=t.material||{},r=Array.isArray(n.ramp)?n.ramp:e[n.ramp],a=xo(t,e);if(!r||r.length<2)return[a];let o=r.length,s=Math.max(0,Math.min(o-1,Number.isInteger(n.body)?n.body:o>>1)),i=Xr(a),l=Xr(r[Math.max(0,s-1)]),c=Xr(r[Math.min(o-1,s+1)]),f=[];for(let u=0;u<du;u++){let d=u/(du-1)*2-1,m=d<0?l:c,x=Math.abs(d)*.6,F=Io(i[0]+(m[0]-i[0])*x,i[1]+(m[1]-i[1])*x,i[2]+(m[2]-i[2])*x);f[f.length-1]!==F&&f.push(F)}return f}function Q1(t,e,n,r,a){let o=Math.max(0,Math.round(e[0]*t.w)),s=Math.min(t.w,Math.round((e[0]+e[2])*t.w)),i=Math.max(0,Math.round(e[1]*t.h)),l=Math.min(t.h,Math.round((e[1]+e[3])*t.h)),c=n.length;if(c<2||l-i<c*3){t.rect(o,i,s-o,l-i,n[c>>1]);return}let f=(l-i)/c,u=Math.min(f*.3,r*.02),d=2*Math.PI/(r*1.3),m=a%97*.37;for(let x=o;x<s;x++){let F=i;for(let b=0;b<c;b++){let w=Math.sin(x*d+b*1.7+m)+.5*Math.sin(x*d*2.3+b*2.9+m),E=b===c-1?l:Math.max(F,Math.min(l,Math.round(i+f*(b+1)+u*w)+(x+b&1)));E>F&&t.rect(x,F,1,E-F,n[b]),F=E}}}function J1(t,e,n,r,a){let o=new Uint8Array(r*a*4);for(let s=0;s<a;s++)for(let i=0;i<r;i++){let l=e+i,c=n+s;if(l<0||c<0||l>=t.w||c>=t.h)continue;let f=(c*t.w+l)*4,u=(s*r+i)*4;o[u]=t.albedo[f],o[u+1]=t.albedo[f+1],o[u+2]=t.albedo[f+2],o[u+3]=t.aux[f]}return o}ee();ee();function gu(t,e,n,r){return n=Math.max(0,Math.round(n)),r=Math.max(0,Math.round(r)),{x:Math.round(t),y:Math.round(e),w:n,h:r,m:new Uint8Array(n*r),f:null}}function qa(t,e,n,r){let a=gu(t,e,n,r);return a.m.fill(1),a}function Mo(t,e,n,r,a){let o=gu(t,e,n,r);for(let s=0;s<o.h;s++)for(let i=0;i<o.w;i++){let l=a(o.x+i,o.y+s);o.m[s*o.w+i]=l>0?l>=255?255:l<1?1:l|0:0}return o}function bu(t,e,n){let r=e-t.x,a=n-t.y;return r>=0&&a>=0&&r<t.w&&a<t.h?t.m[a*t.w+r]:0}ee();Ir();ee();ee();Ir();ee();var lr={dz:0,nx:0,ny:0,emis:-1};var RM=Object.freeze({courses:Object.freeze([18,8]),boards:Object.freeze([34,5]),panels:Object.freeze([24,16]),tiles:Object.freeze([12,12]),scales:Object.freeze([10,8]),weave:Object.freeze([6,6]),clumps:Object.freeze([11,8]),streaks:Object.freeze([70,5]),cells:Object.freeze([17,28]),grain:Object.freeze([38,10])});function _u(t,e){let n=e.wear;if(!n)return 0;let r=Me(e.unit),a=typeof n=="number"?tm:n,o=typeof n=="number"?n:n.amount??.5;if(o<=0||(e.detail??1)<.67)return 0;let s=Math.max(3,a.run??r.px(5,3)),i=Math.max(s*2,a.cluster??r.px(26)),l=(e.seed??0)+587;if(i/Math.max(t.du,t.dv)<s)return 0;let c=Tn(t.u/i,t.v/i,l);if(c<.56)return 0;let f=t.x,u=t.y;t.uy!==0&&(f=Math.floor(t.x*t.ux+t.y*t.uy),u=Math.floor(t.y*t.ux-t.x*t.uy));let d=u>>1,m=Te(d>>1,3,l+1)*s,x=Math.floor(f+m),F=Math.floor(x/s),b=x-F*s;if(((d^F)&1)!==(Te(F,d>>1,l+6)<.5?0:1)||Te(F,d,l+2)>=o*Math.min(1,(c-.56)*5)*Math.min(1,t.k))return 0;let w=2+Math.floor(Te(F,u,l+3)*(s-2)),E=Math.floor(Te(F,u,l+4)*(s-w));return b<E||b>=E+w||(u&1)===1&&Te(F,d,l+5)<.45?0:a.step??-1}var tm=Object.freeze({});an();var ms=6,Ga={mat:0,ao:0};function yr(t,e,n,r,a={}){let o=r,s=o.ramp,i=o.body??s.length>>1,l=o.pattern??null,c=o.emis??0,f=a.clip??null,u=a.part??0,d=!!o.wear,m=t.zb,x=t.occ,F=t.emis,b=t.nx,w=t.ny,E=t.ztest,p=t.matId,h=t.ao,M=a.z!==void 0&&a.z>=ta,y=a.z!==void 0?M?255:ln(a.z):t.zb,R=!!(o.light&&o.light.unlit),U=R&&a.shade?a.shade:null,L=0,$=0,H=0;if(U){let _=U.light??nm,v=Math.hypot(_[0],_[1])||1;L=_[0]/v,$=_[1]/v,H=U.steps??1}Ga.mat=o.light??0,Ga.ao=0,t.brush(Ga),t.occ=(o.occ??0)&255,a.ztest!==void 0&&(t.ztest=a.ztest);let W=ku,C=e.w,V=e.m,et=t.rejected,K=a.origin?Math.round(a.origin[0]):0,nt=a.origin?Math.round(a.origin[1]):0;sa.x=K,sa.y=nt;let X=0;for(let _=0;_<e.h;_++){let v=e.y+_;if(!(v<0||v>=t.h))for(let A=0;A<C;A++){let I=V[_*C+A];if(!I||u&&I!==u)continue;let Q=e.x+A;if(Q<0||Q>=t.w||f&&!bu(f,Q,v)||!n.at(Q,v,W))continue;W.x=Q-K,W.y=v-nt,lr.dz=0,lr.nx=0,lr.ny=0,lr.emis=-1;let D=i+(l?l(W,o):0);d&&(D+=_u(W,o));let P=W.nx,Z=W.ny;if(lr.nx!==0||lr.ny!==0){P+=lr.nx*W.ux+lr.ny*W.vx,Z+=lr.nx*W.uy+lr.ny*W.vy;let O=Math.hypot(P,Z);O>1&&(P/=O,Z/=O)}U&&(D+=Math.round((P*L+Z*$)*H*1.4));let k=W.dz+lr.dz;k=k<-ms?-ms:k>ms?ms:k;let z=M?255:y+k;t.zb=z<1?1:z>254&&!M?254:z,t.emis=(lr.emis>=0?lr.emis:c)&255,t.nx=Math.round(P*127+128),t.ny=Math.round(Z*127+128),t.put(Q,v,Dr(s,D)),X++}}return sa.x=0,sa.y=0,X-=t.rejected-et,Ga.mat=p,Ga.ao=h,t.brush(Ga),Ga.mat=0,t.zb=m,t.occ=x,t.emis=F,t.nx=b,t.ny=w,t.ztest=E,X}var nm=Object.freeze([-.5,-1]);var W0=6,$r=16,$M=new Int32Array($r).fill(2147483647),WM=new Int32Array($r),HM=new Int32Array($r),YM=new Float32Array($r),VM=new Uint8Array($r),KM=new Float32Array($r),ZM=new Int8Array($r),QM=new Float32Array($r*W0),JM=new Float32Array($r*W0),tw=new Float32Array($r*W0);var ew=new Float32Array(0),nw=new Float32Array(0),rw=new Int16Array(0),aw=new Int16Array(0),ow=Object.freeze([[.02,3.5],[.065,1.2]]);var iw=Object.freeze([.4,.75]),sw=Object.freeze([.35,.75]);var lw=Object.freeze([Object.freeze([.75,.15,-.55]),Object.freeze([.8,.4,-.1,-.6]),Object.freeze([.8,.5,.2,-.25,-.65]),Object.freeze([.82,.58,.32,.08,-.3,-.68])]),cw=Object.freeze([Object.freeze([.3,.72]),Object.freeze([.2,.47,.76]),Object.freeze([.14,.34,.57,.8]),Object.freeze([.11,.27,.45,.64,.83])]);var fw=Object.freeze([-.5,-1]);var ku={u:0,v:0,du:1,dv:1,nx:0,ny:0,dz:0,k:1,ux:1,uy:0,vx:0,vy:1,x:0,y:0},sa={x:0,y:0},Tw=Math.PI/180;var Sw=Object.freeze([-.5,-1]);function am(t){t.ux=1,t.uy=0,t.vx=0,t.vy=1,t.k=1,t.dz=0}function Wr(t={}){let e=t.origin?t.origin[0]:0,n=t.origin?t.origin[1]:0,r=!t.origin;return{kind:"flat",free:r,at(a,o,s){return s.u=a-e,s.v=o-n,r&&(s.u-=sa.x,s.v-=sa.y),s.du=1,s.dv=1,s.nx=0,s.ny=0,am(s),!0},to(a,o,s){return s[0]=e+a+(r?sa.x:0),s[1]=n+o+(r?sa.y:0),s[2]=1,!0}}}var Ew=Object.freeze([.3,.72]),zw=Object.freeze([.2,.47,.76]),Fw=Object.freeze([.14,.34,.57,.8]),Lw=Object.freeze([.11,.27,.45,.64,.83]);var Rw=Object.freeze([.4,.75]);var Iw=Object.freeze([-.55,-.6,0,-.8,.55,-.6,-.8,-.15,.8,-.15,0,0,-.45,-.2,.2,.4]);var qw=Object.freeze([17,28]),Gw=Object.freeze({});var $w=Object.freeze([-.55,-.6,0,-.8,.55,-.6,-.8,-.15,.8,-.15,0,0,-.45,-.2,.2,.4]);ee();var Zw=Bl();var Qw=Object.freeze([4,10,19]);var Jw=Object.freeze({});ee();var og=new Float32Array(3);ee();var cg=new Float64Array(256);var fg=new Uint16Array(0),ug=new Uint16Array(0),hg=new Int32Array(0),dg=new Float32Array(0);ee();var sm=Object.freeze([0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5]),vg=(()=>{let t=[0,2,3,1],e=new Float32Array(64);for(let n=0;n<8;n++)for(let r=0;r<8;r++)e[n*8+r]=(4*sm[(n&3)*4+(r&3)]+t[(n>>2)*2+(r>>2)]+.5)/64;return e})();Ir();an();ee();Ir();var Dg=Object.freeze({wide:[.84,1.2],tall:[.84,1.2],lean:[-1,1],sag:[0,1],wear:[0,1],tone:[-1,1,"int"]});var Pg=Object.freeze({wide:1,tall:1,lean:0,sag:0,wear:.5,tone:0});ee();Ir();var tb=Object.freeze([.5,1]),eb=Object.freeze([.6,-.3]);ee();Hn();ee();ee();ee();Jr();var Lb=Uint8Array.of(0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5);ee();var jb=Object.freeze([0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5]);ee();var Wb=Object.freeze({unlit:!0});ee();var i_=Object.freeze([.45,.8]);var f_=Object.freeze({NONE:0,BACK:1,FLOOR:2,CEIL:3,LEFT:4,RIGHT:5});ee();var A_=Object.freeze([0,0]),k_=Object.freeze([.35,.75]),T_=Object.freeze([.06,.11]),S_=Object.freeze([Object.freeze([.75,.1,-.6]),Object.freeze([.8,.4,-.1,-.6]),Object.freeze([.8,.5,.15,-.4,-.7]),Object.freeze([.82,.58,.3,.05,-.4,-.7])]);ee();var Y_=Object.freeze([.4,.75]),V_=Object.freeze([.35,.75]);var K_=Object.freeze([Object.freeze([.75,.25,-.55]),Object.freeze([.78,.42,.14,-.55]),Object.freeze([.8,.52,.26,-.22,-.62]),Object.freeze([.82,.58,.34,.12,-.28,-.66])]);var Z_=Object.freeze([Object.freeze([.75,0,-.6]),Object.freeze([.8,.4,0,-.62]),Object.freeze([.8,.46,0,-.44,-.72]),Object.freeze([.82,.56,.28,0,-.44,-.72])]);ee();var e5=Object.freeze({unlit:!0});ee();var o5=Int8Array.of(1,-1,0,0,1,1,-1,-1),i5=Int8Array.of(0,0,1,-1,1,-1,1,-1);var{EMPTY:X5,SOLID:q5,ONEWAY:G5,LADDER:$5,SLOPE_R:W5,SLOPE_L:H5,HAZARD:Y5,WATER:V5,WATER_SURFACE:K5,CRUMBLE:Z5,BREAKABLE:Q5}=Ne;ee();var pm=Object.freeze({BODY_W:8,BODY_H:16,END_MARGIN:4,RUN_MAX:120,RUN_ACCEL:1200,RUN_DECEL:1400,RUN_TURN:1800,RUN_REDUCE:400,AIR_MULT:.65,GRAVITY:900,HALF_GRAV_THRESHOLD:40,MAX_FALL:300,FAST_FALL_MAX:400,JUMP_SPEED:285,JUMP_CUT_MULT:.45,COYOTE_TIME:.1,INPUT_BUFFER:.1,CORNER_CORRECTION:4,LEDGE_POP:4,ONEWAY_DROP_TIME:.15,LADDER_UP:60,LADDER_DOWN:90,LADDER_SNAP:120,HARD_LANDING_PX:48,STEP_UP:1,SLIDE_ANGLE:0,SLIDE_ACCEL:700,SLIDE_MAX:240,WALL_SLIDE_MAX:0,WALL_JUMP_X:0,WALL_JUMP_Y:270,WALL_JUMP_LOCK:.14,WALL_REACH:2,WALL_COYOTE:.08,SWIM:0,SWIM_DEPTH:8,SWIM_FLOAT:.75,SWIM_RUN_MAX:60,SWIM_DRAG:.5,SWIM_ACCEL:500,SWIM_RISE:50,SWIM_SINK:70,SWIM_STROKE:120,SWIM_JUMP:240}),fv=Object.freeze(["BODY_W","BODY_H","END_MARGIN","RUN_MAX","RUN_ACCEL","RUN_DECEL","RUN_TURN","RUN_REDUCE","GRAVITY","HALF_GRAV_THRESHOLD","MAX_FALL","FAST_FALL_MAX","JUMP_SPEED","CORNER_CORRECTION","LEDGE_POP","LADDER_UP","LADDER_DOWN","LADDER_SNAP","HARD_LANDING_PX","SLIDE_ACCEL","SLIDE_MAX","WALL_SLIDE_MAX","WALL_JUMP_X","WALL_JUMP_Y","WALL_REACH","SWIM_DEPTH","SWIM_RUN_MAX","SWIM_ACCEL","SWIM_RISE","SWIM_SINK","SWIM_STROKE","SWIM_JUMP"]);ee();ee();var Lv=Math.PI/180,Rv=Object.freeze({}),K0=6,xm=256,Iv=new Float32Array(xm*K0);var Ov=new Float32Array(1);ee();an();Hn();ee();var Bv=Math.PI*2;var jv=new Float32Array(2),Xv=Object.freeze(["wind","wave","ripple","noise","pulse","disturb"]);var Qv=Math.PI*2,Jv=new Float32Array(2);var t3=jn({});ee();var h3=Object.freeze({blend:"alpha",lit:!1,gain:1,z:0,air:!1,on:null,absorb:1});ee();Hn();an();ee();var b3=Math.PI*2;Hn();an();ee();ee();co();var v3=Math.PI*2,A3=Object.freeze({squash:Object.freeze({f:7,z:.35}),lean:Object.freeze({f:5,z:.9}),look:Object.freeze({f:4,z:.8}),tip:Object.freeze({f:3,z:.3}),cloth:Object.freeze({f:4.5,z:.45}),pose:Object.freeze({f:6,z:1}),snap:Object.freeze({f:14,z:1}),whip:Object.freeze({f:11,z:.55}),drift:Object.freeze({f:1.2,z:1}),aim:Object.freeze({f:6,z:.5}),heavy:Object.freeze({f:2.5,z:.7})}),k3=new Float64Array(2);Hn();an();var $3=Object.freeze({steady:{base:1,breath:.006,breathS:5.2,share:0,wave:"none",hz:0,amp:0,reach:1,duty:1},flame:{base:1,breath:.006,breathS:5.2,share:.3,wave:"step",hz:6,amp:.1,reach:.45,duty:1},gutter:{base:.4,breath:0,breathS:5.2,share:.6,wave:"drop",hz:5,amp:.5,reach:.7,duty:.6},pulse:{base:.4,breath:0,breathS:5.2,share:.6,wave:"sine",hz:1/2.4,amp:0,reach:1,duty:1},neon:{base:.65,breath:0,breathS:5.2,share:.35,wave:"drop",hz:12,amp:.25,reach:1,duty:.94},strobe:{base:0,breath:0,breathS:5.2,share:1,wave:"square",hz:2,amp:0,reach:1,duty:.5}});var W3=Object.freeze({intensity:.4,radius:.6,spill:.5,spillGain:.45,gi:.5,glass:.65,warm:.5,cap:.3}),H3=Object.freeze({bracket:{w:5,h:7,arm:5,post:0},post:{w:5,h:7,arm:0,post:22},lantern:{w:6,h:8,arm:0,post:0}});var Y3=Math.PI*2;var lA=Math.PI*2;Hn();an();ee();var pA=Math.PI*2,zn=t=>new Int8Array(t),J0=[-2,-1,4,0,-2,0,4,0,2,-1,1,0,3,-1,1,2,-3,0,1,0],tl=[-1,-1,2,0,-1,0,2,0],ui=[-1,-1,3,0,-2,0,5,0,-1,1,3,0,1,-1,1,2],xA={birds:{rest:zn([1,-6,2,0,1,-5,2,0,3,-5,1,2,0,-4,3,0,-1,-3,4,0,-1,-3,2,1,-2,-2,3,0,0,-1,1,1]),alt:zn([-1,-4,3,0,-2,-3,5,0,-1,-2,2,0,2,-2,1,0,3,-1,1,2,0,-1,1,1]),fly:[zn([...J0,-1,-3,2,1,-1,-2,2,1]),zn([...J0,-3,-1,5,1]),zn([...J0,-1,1,2,1,-1,2,2,1])]},bats:{rest:zn([0,0,1,1,-1,1,3,1,-1,2,3,0,-1,3,3,0,0,4,1,0,-1,5,1,0,1,5,1,0]),alt:zn([0,0,1,1,-2,1,5,1,-1,2,3,0,-1,3,3,0,0,4,1,0,-1,5,1,0,1,5,1,0]),fly:[zn([...tl,-3,-2,2,1,1,-2,2,1,-4,-3,2,1,2,-3,2,1]),zn([...tl,-5,-1,4,1,1,-1,4,1]),zn([...tl,-3,1,2,1,1,1,2,1,-4,2,2,1,2,2,2,1])]},fish:{rest:zn([...ui,-4,-1,1,1,-3,0,1,1,-4,1,1,1]),alt:zn([...ui,-3,0,2,1]),fly:[zn([...ui,-4,-1,1,1,-3,0,1,1]),zn([...ui,-4,0,2,1]),zn([...ui,-3,0,1,1,-4,1,1,1])]},insects:{rest:zn([0,0,1,0]),alt:zn([0,0,1,0,-1,-1,1,1,1,-1,1,1]),fly:[zn([0,0,1,0,-1,-1,1,1,1,-1,1,1]),zn([0,0,1,0,-1,0,1,1,1,0,1,1]),zn([0,0,1,0,0,-1,1,1])]}};ee();var _A=Math.PI*2;var vA=Object.freeze({blend:"add",lit:!1,gain:1,z:0,air:!0,on:null,absorb:1}),AA=Object.freeze({blend:"alpha",lit:!1,gain:1,z:0,air:!1,on:null,absorb:1});Hn();an();ee();Ir();an();ee();var FA=Math.PI*2;var LA=Math.PI/180,RA=new Float32Array(2),IA={n:0,m:new Uint8Array(0),d:new Uint8Array(0),use:new Uint8Array(0),on:0,src:new Int32Array(0),u:new Float32Array(0),v:new Float32Array(0),om:new Uint8Array(0),od:new Uint8Array(0)};var XA=Math.PI*2;var qA=new Float64Array(8);ee();Hn();an();ee();ee();Hn();an();var el=[16777215,14211288,10132122],Pu=[11579568,7368816],go=[15263976,12632256],tk=Math.PI*2,ek=Math.PI/180,Cu=Object.freeze({smoke:{rate:10,angle:-90,spread:25,speed:[14,30],life:[.8,1.6],gravity:-12,drag:.8,wind:2.5,size:[2,5],colors:[9211020,6974058],alpha:[0,.45,.25,0]},steam:{rate:8,angle:-90,spread:30,speed:[10,24],life:[.6,1.2],gravity:-18,drag:1.2,wind:2,size:[2,4],colors:go,alpha:[0,.35,.15,0]},fire:{rate:26,angle:-90,spread:30,speed:[16,40],life:[.25,.55],gravity:-40,drag:1.5,wind:.8,size:[2.4,1],colors:el,alpha:[1,.9,0],emissive:[1,.5],blend:"add",area:[4,2]},embers:{rate:5,angle:-90,spread:50,speed:[10,34],life:[1,2.2],gravity:-14,drag:.6,wind:1.6,wander:26,size:[1.4,1],colors:el,alpha:[1,.9,0],emissive:[1,.3],blend:"add",dieInWater:!0},sparks:{burst:6,angle:-90,spread:120,speed:[60,160],life:[.25,.6],gravity:420,drag:1,size:[1.4,1],colors:el,alpha:[1,.9,.2],emissive:[1,.4],blend:"add",collide:"bounce",bounce:.45,friction:.3,dieInWater:!0,report:!0},rain:{rate:120,angle:98,spread:3,speed:[280,330],life:[1.2,1.5],size:[1,1],colors:[13158600],alpha:[.5,.5],collide:"die",dieInWater:!0,report:!0,area:[700,8]},snow:{rate:14,angle:90,spread:30,speed:[18,34],life:[9,13],wind:1.2,wander:18,size:[2,2],colors:go,alpha:[0,.9,.9,.9],collide:"die",dieInWater:!0,report:!0,area:[700,8]},leaves:{rate:2,angle:100,spread:50,speed:[14,30],life:[6,10],gravity:10,drag:.6,wind:2.2,wander:44,size:[2,2],colors:Pu,alpha:[1,1,1,0],collide:"stick",blend:"solid",area:[700,8]},petals:{rate:3,angle:100,spread:60,speed:[8,20],life:[7,11],gravity:6,drag:.8,wind:2.6,wander:36,size:[2,2],colors:go,alpha:[1,1,1,0],collide:"stick",blend:"solid",area:[700,8]},dust:{burst:8,angle:-90,spread:170,speed:[20,60],life:[.25,.5],gravity:80,drag:5,wind:1,size:[2.4,1],colors:Pu,alpha:[.85,0]},motes:{rate:6,spread:360,speed:[1,6],life:[3,7],wander:14,wind:.8,size:[1,1],colors:[14737632],alpha:[0,.8,.8,0],emissive:[.6,.6],blend:"add",area:[64,64]},spores:{rate:3,angle:-90,spread:80,speed:[3,10],life:[4,8],gravity:-3,wander:22,wind:1.2,size:[2,2],colors:go,alpha:[0,.7,.7,0],emissive:[.4,.4],blend:"add",area:[48,8]},drip:{rate:.7,angle:90,spread:0,speed:[4,10],life:[1.5,2.5],gravity:520,size:[2,2],colors:[13684944],alpha:[.9,.9],collide:"die",dieInWater:!0,report:!0},splash:{burst:3,angle:-90,spread:110,speed:[24,70],life:[.18,.4],gravity:380,drag:1,size:[1.6,1],colors:go,alpha:[.8,.6,0]},spray:{rate:30,burst:4,angle:-90,spread:70,speed:[30,90],life:[.3,.7],gravity:260,drag:1.2,wind:1,size:[2,1],colors:go,alpha:[.7,.4,0]},bubbles:{rate:4,angle:-90,spread:20,speed:[10,22],life:[1,2.4],gravity:-20,drag:1.5,wander:30,size:[1.6,2.6],colors:[15263976],alpha:[0,.6,.6,0]},ash:{rate:8,angle:95,spread:40,speed:[8,20],life:[5,9],gravity:4,drag:.5,wind:2,wander:20,size:[2,2],colors:[10132122,6974058],alpha:[0,.7,.7,0],collide:"die",area:[700,8]}});for(let t of Object.keys(Cu))Object.freeze(Cu[t]);var nk=Object.freeze(["speed","gravity","wander","area"]);var _m=128,rk=new Float32Array(_m*K0),ak=Object.freeze({blend:"alpha",lit:!1,gain:1,z:0,air:!1,on:null,absorb:1});var vm={smoke:{life:3.2,len:54,sizes:[2,3,5,6],lean:22,wob:3,grow:.62,colors:[11579568,9211020,6974058]},steam:{life:1.6,len:34,sizes:[2,3,4],lean:14,wob:2,grow:.5,colors:[16777215,15263976,12632256]}},ok=Object.freeze(Object.keys(vm));var mk=Math.PI*2;ee();ee();Hn();var Rk=Object.freeze({crest:{len:[3,12],drift:.25,period:[2.4,5]},tuft:{len:[2,7],drift:.12,period:[3,6]},streak:{len:[5,34],drift:.5,period:[0,0]}}),Ik=new Float32Array(2);var Ok=Math.PI*2;an();ee();var Am=Object.freeze({EMPTY:0,SOLID:1,SAND:2,WATER:3,SMOKE:4,FIRE:5});var{EMPTY:nl,SOLID:jk,SAND:Xk,WATER:km,SMOKE:Uu,FIRE:qk}=Am;var Gk=1<<nl|1<<km|1<<Uu,$k=1<<nl|1<<Uu,Wk=1<<nl;ee();var Kk=new Float32Array(2);ee();var rl=Object.freeze({biped:Object.freeze([0,.5]),hop:Object.freeze([0,0]),walk:Object.freeze([0,.5,.75,.25]),trot:Object.freeze([0,.5,.5,0]),gallop:Object.freeze([0,.1,.6,.5]),bound:Object.freeze([0,0,.5,.5]),tripod:Object.freeze([0,.5,.5,0,0,.5]),ripple:Object.freeze([0,.5,1/3,5/6,2/3,1/6]),tetrapod:Object.freeze([0,.5,.5,0,0,.5,.5,0])});function hi(){return{x:0,y:0,planted:!0,swing:0,stanceT:0}}ee();var n4=Math.PI*2;var al=48,r4=new Float64Array(al+1),a4=new Float64Array(al+1),o4=new Float64Array(al+1);ee();var b4=Math.PI*2;var _4=hi();ee();var A4=Math.PI*2;var Sm=()=>({x:0,y:0,tx:1,ty:0,curv:0});var T4=Sm();var E4=new Float64Array(3);ee();var R4=Object.freeze({front:Math.PI/2,threeQuarter:Math.PI/4,side:0,threeQuarterBack:-Math.PI/4,back:-Math.PI/2,sideLeft:Math.PI,threeQuarterLeft:3*Math.PI/4,threeQuarterBackLeft:-3*Math.PI/4}),I4={1:[["side",0]],2:[["front",Math.PI/2],["side",0]],3:[["front",Math.PI/2],["side",0],["back",-Math.PI/2]],4:[["front",Math.PI/2],["3/4",Math.PI/4],["side",0],["back",-Math.PI/2]],5:[["front",Math.PI/2],["3/4",Math.PI/4],["side",0],["3/4 back",-Math.PI/4],["back",-Math.PI/2]],8:[["front",Math.PI/2],["3/4",Math.PI/4],["side",0],["3/4 back",-Math.PI/4],["back",-Math.PI/2],["3/4 back L",-3*Math.PI/4],["side L",Math.PI],["3/4 L",3*Math.PI/4]]};var di=[];function Bu(t,e,n,r,a,o=0){let s=null;for(let i=0;i<di.length;i++)if(di[i].name===t){s=di[i];break}return s||(s={name:t,x:0,y:0,w:0,h:0,t:0},di.push(s)),s.x=e,s.y=n,s.w=r,s.h=a,s.t=o,s}var O4=new Float64Array(4),Em=new Map,zm=new Map;var mi=t=>Em.get(t),ju=t=>zm.get(t),pi=()=>di;ee();ee();var Xu=Object.freeze({hero:24,actor:14,subject:40,crowd:10,tiny:6,closeup:80}),$u=24,Fm=Object.freeze(["face","snout","muzzle","beak","bill","nose","mouth","jaw","eye","eyes","brow"]),Lm=-.2,Rm=40;function il(t,e){let n=(t>>16&255)-(e>>16&255),r=(t>>8&255)-(e>>8&255),a=(t&255)-(e&255);return Math.sqrt(.3*n*n+.59*r*r+.11*a*a)/255}function Im(t,e={}){let n=t.G,r=n.w,a=n.bb,o=t.rig,s=t.info,i=[],l=[];if(a[2]<a[0])return{problems:i,notes:l};let c=Object.keys(t.part),f=a[3]-a[1]+1,u=new Uint32Array(33);for(let y=a[1];y<=a[3];y++)for(let R=a[0];R<=a[2];R++)u[n.part[y*r+R]]++;for(let y of c)t.squeezed[t.part[y]]&&u[t.part[y]]&&l.push(`part '${y}' is placed with fig.z() and drawn without fig.solid(k): in this view it is 0\u20131 px wide (wrap its shapes in fig.solid(k), k = its width across / its depth along u)`);for(let[y,R]of e.pairs??(o?o.pairs:[])){let U=t.part[y],L=t.part[R];if(U===void 0||L===void 0||!u[U]||!u[L])continue;let $=s.steps[U],H=s.base[U]-s.dim[U],W=s.base[L]-s.dim[L],C=$===s.steps[L];for(let V=0;C&&V<$;V++)C=t.colors[s.key0[U]+V]===t.colors[s.key0[L]+V];if(C){let V=Math.abs(H-W);V<2?i.push(`limb-split: '${y}' and its far twin '${R}' are ${V} ramp step${V===1?"":"s"} apart (far: { dim: 2 } or far: { ramp })`):H>W&&H<=0&&i.push(`limb-split: '${y}' has its mid tone on the ramp's darkest step, so its far twin '${R}' cannot go under it (base: 1 or more on the near limb, or far: { ramp })`)}else{let V=(K,nt)=>t.colors[s.key0[K]+Math.max(0,Math.min(s.steps[K]-1,nt))],et=il(V(U,H),V(L,W));et<.12&&i.push(`limb-split: '${y}' and its far twin '${R}' are ${et.toFixed(2)} apart in colour, 0.12 needed (a darker or another-hued far ramp)`)}}if(!o)return{problems:i,notes:l};o.v[1]>.05&&f<Xu.closeup&&i.push(`whole-px: the body sits ${o.v[1].toFixed(2)} px off the px grid, smooth on a ${f} px figure (leave smooth off under ${Xu.closeup} px)`);let d=t.front,m=d>=.85?"front":d<=-.85?"back":"";if(!m||f<Rm)return{problems:i,notes:l};let x=y=>y.map(R=>t.part[R]).filter(R=>R!==void 0),F=x(o.head),b=x(o.face),w=(y,R,U)=>{if(y<1||R<1||y>=r-1||R>=n.h-1)return!1;let L=R*r+y;return U.includes(n.part[L])&&n.part[L-1]!==0&&n.part[L+1]!==0&&n.part[L-r]!==0&&n.part[L+r]!==0},E=o.eyes;if(E&&E.want>0){let y=E.on[0]+E.on[1];if(m==="back")y&&i.push(`view-drawn: back view shows ${y===1?"an eye":"eyes"}`);else if(y<E.want)i.push(`view-drawn: front view shows ${y} of ${E.want} eye${E.want===1?"":"s"} (eyes.spread: about half the head's half width)`);else{let R=0;for(let U=0;U<2;U++)if(E.on[U]){let L=!0,$=0;for(let H=0;H<E.h;H++)for(let W=0;W<E.w;W++){let C=E.x[U]+W+n.ox,V=E.y[U]+H+n.oy;w(C,V,F)?b.includes(n.part[V*r+C])&&$++:L=!1}(!L||$*2>E.w*E.h)&&R++}R&&i.push(`view-drawn: front view: ${R===1?"an eye is":"both eyes are"} off the head, on its outline or on the snout (spread + w / 2 inside the head's half width \u2212 1, clear of the snout)`)}}if(m==="back"){let y=c.filter(U=>o.face.includes(U)||U.replace(/([a-z0-9])([A-Z])/g,"$1 $2").toLowerCase().split(/[^a-z]+/).some(L=>Fm.includes(L))),R=x(y);for(let U of y){let L=t.part[U];if(L===void 0||!u[L])continue;let $=0;for(let H=a[1];H<=a[3];H++){let W=-1,C=-1;for(let V=a[0];V<=a[2];V++)F.includes(n.part[H*r+V])&&!R.includes(n.part[H*r+V])&&(W<0&&(W=V),C=V);for(let V=W+1;V<C;V++)n.part[H*r+V]===L&&$++}$>=4&&i.push(`view-drawn: back view shows '${U}' on the back of the head, ${$} px (draw a face part before the head while fig.front < -0.2)`)}}let p=new Int8Array(33).fill(-1);o.legs.forEach((y,R)=>{let U=t.part[y];U!==void 0&&(p[U]=R)}),o.feet.forEach((y,R)=>{let U=t.part[y];U!==void 0&&p[U]<0&&(p[U]=R)});let h=1e9,M=-1;for(let y=a[1];y<=a[3];y++)for(let R=a[0];R<=a[2];R++)p[n.part[y*r+R]]>=0&&(y<h&&(h=y),y>M&&(M=y));if(o.v[0]>=2&&M>=h){let y=M-h+1,R=Math.max(3,Math.round(y*.2)),U=0,L=0,$=1e9,H=1e9,W=-1;for(let C=a[0];C<=a[2];C++)p[n.part[M*r+C]]>=0&&(C<H&&(H=C),W=C);for(let C=h;C<=a[3];C++){let V=0,et=0,K=-1,nt=0,X=0,_=!1,v=0;for(let A=a[0];A<=a[2]+1;A++){let I=A<=a[2]?n.part[C*r+A]:0,Q=I?p[I]:-1;Q!==K&&(K>=0&&(V++,et>nt&&(nt=et)),et=0,K=Q),et++,I?(X++,(Q>=0||C>M&&A>=H&&A<=W)&&(_=!0)):(_&&X>v&&(v=X),X=0,_=!1)}if(C>M){v>L&&(L=v);continue}C>=h+(y>>1)&&V>U&&(U=V),C>M-R?v>L&&(L=v):C>M-2*R&&nt>0&&nt<$&&($=nt)}U<2?i.push(`view-drawn: ${m} view shows one leg (set the pair's roots apart across the body: the z of \`at\`)`):o.v[2]&&$<1e9&&L<=$&&i.push(`view-drawn: ${m} view: the feet are no wider than the legs, ${L} px on ${$} px (a plan limb's foot: [len, r, across])`)}return{problems:i,notes:l}}function ps(t,e){let n=t.G,r=n.bb,a=n.w;if(r[2]<r[0])return{w:0,h:0,bits:new Uint8Array(0)};let o=r[2]-r[0]+1,s=r[3]-r[1]+1,i=new Uint8Array(o*s),l=e?e.map(c=>t.part[c]).filter(c=>c!==void 0):null;for(let c=0;c<s;c++)for(let f=0;f<o;f++){let u=(c+r[1])*a+f+r[0],d=n.part[u];i[c*o+f]=d?l?l.includes(d)&&n.tone[u]!==1?1:0:1:0}return{w:o,h:s,bits:i}}var ca=(t,e)=>(.2126*t.data[e]+.7152*t.data[e+1]+.0722*t.data[e+2])/255,Vn=(t,e)=>{if(!t.length)return NaN;let n=t.slice().sort((r,a)=>r-a);return n[Math.min(n.length-1,Math.max(0,Math.round(e*(n.length-1))))]};function qu(t,e,n={}){let r=t.width,a=t.height,o=Me([r,a]),s=n.ring??o.px(4,3),i=Math.round(e.x),l=Math.round(e.y),c=Math.round(e.w),f=Math.round(e.h),u=(z,O)=>z>=0&&O>=0&&z<r&&O<a,d=[],m=[];for(let z=l-s;z<l+f+s;z++)for(let O=i-s;O<i+c+s;O++){if(O>=i&&O<i+c&&z>=l&&z<l+f||!u(O,z))continue;let B=(z*r+O)*4;d.push(ca(t,B)),m.push(t.data[B]<<16|t.data[B+1]<<8|t.data[B+2])}let x=new Uint8Array(Math.max(0,c*f)),F=n.mask,b=[...new Set(m)],w=(z,O)=>{let B=((l+O)*r+i+z)*4,at=t.data[B],xt=t.data[B+1],At=t.data[B+2],Ft=1e9;for(let Rt of b){let bt=at-(Rt>>16),it=xt-(Rt>>8&255),St=At-(Rt&255),rt=bt*bt+it*it+St*St;if(rt<Ft&&(Ft=rt),Ft<400)break}return Ft>=400},E=NaN;if(F&&F.w===c&&F.h===f){x.set(F.bits);let z=0,O=0;for(let B=0;B<f;B++)for(let at=0;at<c;at++)x[B*c+at]&&u(i+at,l+B)&&(z++,w(at,B)&&O++);E=z?O/z:0}else for(let z=0;z<f;z++)for(let O=0;O<c;O++)u(i+O,l+z)&&(x[z*c+O]=w(O,z)?1:0);let p=[],h=0,M=0,y=[-1,1,0,0],R=[0,0,-1,1];for(let z=0;z<f;z++)for(let O=0;O<c;O++){if(!x[z*c+O]||!u(i+O,l+z))continue;let B=ca(t,((l+z)*r+i+O)*4);p.push(B);let at=!1,xt=0;for(let At=0;At<4;At++){let Ft=O+y[At],Rt=z+R[At];if(Ft>=0&&Rt>=0&&Ft<c&&Rt<f&&x[Rt*c+Ft]||!u(i+Ft,l+Rt))continue;at=!0;let it=Math.abs(B-ca(t,((l+Rt)*r+i+Ft)*4));it>xt&&(xt=it)}at&&(h++,xt>=.08&&M++)}let U=Vn(p,.5),L=Vn(d,.5),$=Math.abs(U-L),H=Vn(p,.9)-Vn(p,.1),W=h?M/h:0,C=NaN,V=NaN,et=NaN,K=NaN,nt=NaN,X=NaN,_=n.face;if(_&&_.w===c&&_.h===f){let z=[],O=[],B=[],at=1e9,xt=1e9,At=-1,Ft=-1;for(let Rt=0;Rt<f;Rt++)for(let bt=0;bt<c;bt++)if(_.bits[Rt*c+bt]&&u(i+bt,l+Rt)){let it=ca(t,((l+Rt)*r+i+bt)*4);z.push(it),_.bits[Rt*c+bt]===1&&O.push(it),bt<at&&(at=bt),bt>At&&(At=bt),Rt<xt&&(xt=Rt),Rt>Ft&&(Ft=Rt)}if(z.length>=6){let Rt=Vn(O.length>=6?O:z,.5);nt=Vn(z,.5),et=Rt,C=0,X=O.length>=Dm?Rt:nt;let bt=nt,it=[0,0,0,0,0,0,0,0];for(let _t=xt;_t<=Ft;_t++)for(let Mt=at;Mt<=At;Mt++){if(!_.bits[_t*c+Mt]||!u(i+Mt,l+_t))continue;let Nt=0;for(let q=-1;q<=1;q++)for(let ut=-1;ut<=1;ut++){let Et=Mt+ut,pt=_t+q;(ut||q)&&(Et<0||pt<0||Et>=c||pt>=f||!_.bits[pt*c+Et]||!u(i+Et,l+pt)||(it[Nt++]=ca(t,((l+pt)*r+i+Et)*4)))}if(Nt<5)continue;let jt=it.slice(0,Nt).sort((q,ut)=>q-ut),oe=jt[Nt>>1]-ca(t,((l+_t)*r+i+Mt)*4);oe>C&&(C=oe,bt=jt[Nt>>1])}K=0;for(let _t=0;_t<z.length;_t++)Math.abs(z[_t]-bt)<=.12&&K++;let St=n.over&&n.over.w===c&&n.over.h===f?n.over:null,rt=!!St;if(St){for(let _t=0;_t<St.bits.length;_t++)if(St.bits[_t]){rt=!1;break}}let Tt=[];if(!rt)for(let _t=xt-3;_t<=Ft+3;_t++)for(let Mt=at-3;Mt<=At+3;Mt++){if(Mt<0||_t<0||Mt>=c||_t>=f||_.bits[_t*c+Mt]||!x[_t*c+Mt]||!u(i+Mt,l+_t))continue;let Nt=Math.abs(ca(t,((l+_t)*r+i+Mt)*4)-Rt);Mt>0&&_t>0&&Mt<c-1&&_t<f-1&&x[_t*c+Mt-1]&&x[_t*c+Mt+1]&&x[(_t-1)*c+Mt]&&x[(_t+1)*c+Mt]?B.push(Nt):Tt.push(Nt)}if(B.length<4)for(let _t=0;_t<Tt.length;_t++)B.push(Tt[_t]);B.length>=4&&(V=Vn(B,.5))}}let v=0,A=0,I=NaN,Q=0;{let z=f,O=-1;for(let it=0;it<f;it++)for(let St=0;St<c;St++)x[it*c+St]&&(it<z&&(z=it),it>O&&(O=it));Q=O>=z?O-z+1:0;let B=z+Math.ceil(Q*(n.headShare??.34)),at=[],xt=(it,St)=>ca(t,((l+St)*r+i+it)*4),At=(it,St)=>it>0&&St>0&&it<c-1&&St<f-1&&u(i+it,l+St)&&x[St*c+it]&&x[St*c+it-1]&&x[St*c+it+1]&&x[(St-1)*c+it]&&x[(St+1)*c+it];for(let it=z;it<B&&it<f;it++)for(let St=0;St<c;St++)At(St,it)&&at.push(xt(St,it));let Ft=at.length>=4?(Vn(at,.1)+Vn(at,.9))/2:0,Rt=NaN,bt=[0,0,0,0,0,0,0,0];for(let it=z;it<B&&it<f;it++)for(let St=0;St<c;St++){if(!At(St,it))continue;let rt=xt(St,it);if(rt>Ft)continue;let Tt=0,_t=0;for(let oe=-1;oe<=1;oe++)for(let q=-1;q<=1;q++){if(!(q||oe))continue;let ut=St+q,Et=it+oe;if(ut<0||Et<0||ut>=c||Et>=f||!x[Et*c+ut]||!u(i+ut,l+Et))continue;let pt=xt(ut,Et);bt[Tt++]=pt,pt>Ft&&_t++}if(Tt<7||_t<5)continue;let Mt=bt.slice(0,Tt).sort((oe,q)=>oe-q),Nt=Mt[Tt>>1],jt=Nt-rt;jt>v&&(v=jt,Rt=Nt)}if(at.length>=4&&(I=Vn(at,.9)-Vn(at,.1)),Rt===Rt)for(let it=0;it<at.length;it++)Math.abs(at[it]-Rt)<=.08&&A++}let D={},P=n.minPart??.12,Z=n.partRing??o.px(3,2);if(n.parts)for(let z of Object.keys(n.parts)){let O=n.parts[z];if(!O||O.w!==c||O.h!==f){D[z]={px:0,contrast:NaN,ok:!0,range:NaN};continue}let B=[],at=c+2*Z,xt=new Uint8Array(at*(f+2*Z)),At=[[],[],[]],Ft=[[],[],[]];for(let it=0;it<f;it++)for(let St=0;St<c;St++){if(!O.bits[it*c+St]||!u(i+St,l+it))continue;let rt=((l+it)*r+i+St)*4;At[0].push(t.data[rt]),At[1].push(t.data[rt+1]),At[2].push(t.data[rt+2]),B.push(ca(t,rt));for(let Tt=-Z;Tt<=Z;Tt++)for(let _t=-Z;_t<=Z;_t++){let Mt=St+_t,Nt=it+Tt,jt=(Nt+Z)*at+Mt+Z;if(xt[jt]||!u(i+Mt,l+Nt)||(xt[jt]=1,Mt>=0&&Nt>=0&&Mt<c&&Nt<f&&x[Nt*c+Mt]))continue;let oe=((l+Nt)*r+i+Mt)*4;Ft[0].push(t.data[oe]),Ft[1].push(t.data[oe+1]),Ft[2].push(t.data[oe+2])}}let Rt=it=>Math.round(Vn(it[0],.5))<<16|Math.round(Vn(it[1],.5))<<8|Math.round(Vn(it[2],.5)),bt=At[0].length>=2&&Ft[0].length>=4?il(Rt(At),Rt(Ft)):NaN;D[z]={px:At[0].length,contrast:bt,ok:!(bt<P),range:B.length?Vn(B,.9)-Vn(B,.1):NaN}}let k=[];if(p.length<8)k.push(`only ${p.length} figure px found in the box: pass o.mask (figureMask) or check the box`);else{(n.features??n.role==="hero")&&Q>=$u&&(v<(n.minMark??.25)?k.push(`face: no eye with skin round it in the head (the top ${Math.round((n.headShare??.34)*100)} % of the figure; strongest dark mark ${v.toFixed(2)} < ${n.minMark??.25}): it reads as a blob (an eye in the outline colour on a lighter face patch: createBiped face: true, head share \u2265 0.3)`):A<8&&k.push(`face: the tone round the eye covers only ${A} px: the face is too small to read (head share \u2265 0.3, a shorter hair cap, createBiped face: true)`),I===I&&I<.15&&k.push(`head: its inside spans only ${I.toFixed(2)} in luma: hair, skin and eye are one value under this light (hair 2+ steps off the skin, a lighter face patch)`));for(let z of Object.keys(D)){let O=D[z];O.ok||k.push(`part '${z}': only ${O.contrast.toFixed(2)} (colour distance) from what is behind it: it vanishes (contrastRamp(color, against), or a hue the background does not have)`)}W<.55&&k.push(`silhouette: only ${Math.round(W*100)} % of its edge stands \u2265 0.08 off what is beside it: it melts into the surroundings (darken the outline side away from the key, add a rim on the lit side, or move it off a same-value area)`),$<.05&&W<.75&&k.push(`value: the figure (${U.toFixed(2)}) sits on the same value as its surroundings (${L.toFixed(2)}): step its ramps apart or put it on a lighter / darker area`),H<.1&&k.push(`form: the inside spans only ${H.toFixed(2)} in luma under this light: the key flattens it (a ramp with more value range, a lit edge, less ambient on it)`),C===C&&C<Math.max(.15,.5*X)&&k.push(`face: the darkest marks sit only ${C.toFixed(2)} under the skin (${X.toFixed(2)}): the eye and brow do not read (an eye in the outline colour, a brow mark, form tones turned to the light, characters.md \xA70.6)`),V===V&&V<.1&&k.push(`face: the skin (\xB1${V.toFixed(2)}) is the same value as the hair and top round it under this light: the head reads as one blob (hair 2+ steps darker, a top off the key's hue, characters.md \xA70.6)`)}return{ok:k.length===0,problems:k,px:p.length,edge:W,figLuma:U,bgLuma:L,sep:$,range:H,faceLuma:et,faceMark:C,faceSep:V,faceSkin:K,visible:E,headMark:v,skinPx:A,headRange:I,parts:D}}var Gu=Object.freeze({head:Object.freeze(["head","face","hair","hat","hood","ear","ears","beak","snout","jaw","horn","horns","brow","eye","eyes"]),legs:Object.freeze(["leg","legs","shoe","shoes","foot","feet","boot","boots","thigh","shin","knee","paw","paws","hoof","hooves"])});function Om(t){let e={},n=t.rig;for(let r of Object.keys(t.part)){let a=r.replace(/([a-z0-9])([A-Z])/g,"$1 $2").toLowerCase().split(/[^a-z]+/),o=n&&(n.head.includes(r)||n.face.includes(r))?"head":n&&(n.legs.includes(r)||n.feet.includes(r))?"legs":a.some(s=>Gu.head.includes(s))?"head":a.some(s=>Gu.legs.includes(s))?"legs":"body";(e[o]||(e[o]=[])).push(r)}return e}var Wu=Object.freeze(["head","face"]),Nm=Object.freeze(["hair","hat","hood","cap","helm","helmet"]),Dm=12,Pm=new Uint8Array(0);function Cm(t){let e=t.rig,n=Object.keys(t.part),r=e&&Array.isArray(e.head)?n.filter(a=>e.head.includes(a)&&!Wu.includes(a)):n.filter(a=>a.replace(/([a-z0-9])([A-Z])/g,"$1 $2").toLowerCase().split(/[^a-z]+/).some(o=>Nm.includes(o)));return r.length?ps(t,r):null}function Um(t,e=Wu){let n=e.filter(l=>t.part[l]!==void 0);if(!n.length)return null;let r=ps(t,n),a=t.G,o=a.bb,s=a.w,i=t.info;for(let l=0;l<r.h;l++)for(let c=0;c<r.w;c++){if(!r.bits[l*r.w+c])continue;let f=(l+o[1])*s+c+o[0],u=a.part[f];!i.flat[u]&&i.base[u]>i.dim[u]&&a.tone[f]===i.key0[u]&&(r.bits[l*r.w+c]=2)}return r}function Hu(t,e={}){let n=[],r=Math.floor(e.camX??0),a=Math.floor(e.camY??0);for(let o of pi()){if(e.names&&!e.names.includes(o.name))continue;let s=mi(o.name)?ju(o.name):void 0,i={x:o.x-r,y:o.y-a,w:o.w,h:o.h},l={};if(e.roles&&e.roles[o.name]&&(l.role=e.roles[o.name]),s){l.mask=ps(s);let u=s.front<=Lm,d=u?null:Um(s);d&&(l.face=d,l.over=Cm(s)??{w:l.mask.w,h:l.mask.h,bits:Pm}),u&&(l.features=!1)}let c=qu(t,i,l),f=[];if(s){let u=Im(s);f=u.notes;for(let d of u.problems)c.problems.push(d);u.problems.length&&(c.ok=!1)}if(s&&e.parts!==!1){let u=e.parts||Om(s),d={};for(let m of Object.keys(u)){let x=u[m].filter(F=>s.part[F]!==void 0);x.length&&(d[m]=ps(s,x))}Object.keys(d).length&&(c.parts=qu(t,i,{mask:l.mask,parts:d}).parts)}n.push({name:o.name,...c,notes:f})}return n}Hn();an();var V4=Math.PI*2;Hn();an();ee();var aT=Math.PI*2;var iT=new Float64Array(2);var lT=Math.PI*2,cT=Object.freeze({});var uT=Object.freeze({});ee();Hn();an();var LT=Math.PI*2,RT=Object.freeze(["idle","run","anticipate","rise","apex","fall","land","climb"]);var IT=new Uint8Array([0,1,2,3,3,3,4,5]);var OT=Object.freeze(["idle","travel","air","land","slide","wall","climb","sit","swim"]),qm=Object.freeze({PHASE:0,CLIMB:1,AIRK:2,LANDK:3,SPEEDK:4,TIME:5,SWIM:9,K:10,STRIDE:11,TURN:12});ee();var BT=Math.PI*2,Gm=8,$m=9,Wm=10,Hm=11,Ym=12,Vm=13,Km=14,jT=Object.freeze({FEET:0,PITCH:Gm,LIFT:$m,SY:Wm,TAIL:Hm,HEAD:Ym,EAR:Vm,SIZE:Km});var HT=Math.PI*2,YT=Object.freeze(["sine","linear","hold","bounce","in","out"]);var Zm=Object.freeze({left:"\u25C0",right:"\u25B6",up:"\u25B2",down:"\u25BC",arrowL:"\u2190",arrowR:"\u2192",arrowU:"\u2191",arrowD:"\u2193",heart:"\u2665",bolt:"\u26A1",diamond:"\u25C6",dot:"\u2022",ellipsis:"\u2026",times:"\xD7",check:"\u2713",cursor:"\uE002"});var Qm={A:".###./#...#/#...#/#####/#...#/#...#/#...#",B:"####./#...#/#...#/####./#...#/#...#/####.",C:".####/#..../#..../#..../#..../#..../.####",D:"####./#...#/#...#/#...#/#...#/#...#/####.",E:"#####/#..../#..../####./#..../#..../#####",F:"#####/#..../#..../####./#..../#..../#....",G:".####/#..../#..../#.###/#...#/#...#/.####",H:"#...#/#...#/#...#/#####/#...#/#...#/#...#",I:"###/.#./.#./.#./.#./.#./###",J:"..###/...#./...#./...#./...#./#..#./.##..",K:"#...#/#..#./#.#../##.../#.#../#..#./#...#",L:"#..../#..../#..../#..../#..../#..../#####",M:"#...#/##.##/#.#.#/#.#.#/#...#/#...#/#...#",N:"#...#/##..#/##..#/#.#.#/#..##/#..##/#...#",O:".###./#...#/#...#/#...#/#...#/#...#/.###.",P:"####./#...#/#...#/####./#..../#..../#....",Q:".###./#...#/#...#/#...#/#.#.#/#..#./.##.#",R:"####./#...#/#...#/####./#.#../#..#./#...#",S:".####/#..../#..../.###./....#/....#/####.",T:"#####/..#../..#../..#../..#../..#../..#..",U:"#...#/#...#/#...#/#...#/#...#/#...#/.###.",V:"#...#/#...#/#...#/#...#/.#.#./.#.#./..#..",W:"#...#/#...#/#...#/#.#.#/#.#.#/#.#.#/.#.#.",X:"#...#/#...#/.#.#./..#../.#.#./#...#/#...#",Y:"#...#/#...#/.#.#./..#../..#../..#../..#..",Z:"#####/....#/...#./..#../.#.../#..../#####",0:".###./#...#/#..##/#.#.#/##..#/#...#/.###.",1:".#./##./.#./.#./.#./.#./###",2:".###./#...#/....#/...#./..#../.#.../#####",3:"####./....#/....#/.###./....#/....#/####.",4:"...#./..##./.#.#./#..#./#####/...#./...#.",5:"#####/#..../####./....#/....#/#...#/.###.",6:".###./#..../#..../####./#...#/#...#/.###.",7:"#####/....#/...#./...#./..#../..#../..#..",8:".###./#...#/#...#/.###./#...#/#...#/.###.",9:".###./#...#/#...#/.####/....#/....#/.###.",".":"./././././#/#",",":"./././././#/#/#",":":"./#/#/././#/#",";":"./#/#/././#/#/#","!":"#/#/#/#/#/./#","?":".###./#...#/....#/..##./..#../...../..#..","'":"#/#",'"':"#.#/#.#","-":"..../..../..../####","+":"...../..#../..#../#####/..#../..#..","/":"....#/....#/...#./..#../.#.../#..../#....","\\":"#..../#..../.#.../..#../...#./....#/....#","(":".#/#./#./#./#./#./.#",")":"#./.#/.#/.#/.#/.#/#.","[":"##/#./#./#./#./#./##","]":"##/.#/.#/.#/.#/.#/##","%":"##..#/##.#./...#./..#../.#.../.#.##/#..##","#":".#.#./.#.#./#####/.#.#./#####/.#.#./.#.#.","*":"...../#.#.#/.###./#####/.###./#.#.#","=":"..../..../####/..../####","<":"...#/..#./.#../#.../.#../..#./...#",">":"#.../.#../..#./...#/..#./.#../#...",_:"...../...../...../...../...../...../#####","`":"#./.#","{":".##/.#./.#./#../.#./.#./.##","}":"##./.#./.#./..#/.#./.#./##.","&":".##../#..#./#..#./.##../#.#.#/#..#./.##.#","@":".###./#...#/#.###/#.#.#/#.###/#..../.####",$:"..#../.####/#.#../.###./..#.#/####./..#..","~":"...../...../.#..#/#.##.","^":".#./#.#","|":"#/#/#/#/#/#/#","\u25C0":"...#/..##/.###/####/.###/..##/...#","\u25B6":"#.../##../###./####/###./##../#...","\u25B2":"......./...#.../..###../.#####./#######","\u25BC":"......./......./#######/.#####./..###../...#...","\u2190":"...../..#../.#.../#####/.#.../..#..","\u2192":"...../..#../...#./#####/...#./..#..","\u2191":"..#../.###./#.#.#/..#../..#../..#../..#..","\u2193":"..#../..#../..#../..#../#.#.#/.###./..#..","\u2665":"......./.##.##./#######/#######/.#####./..###../...#...","\u26A1":"...##/..##./.##../#####/..##./.##../##...","\uE002":"#..../##.../###../####./###../##.../#....","\u25C6":"...../..#../.###./#####/.###./..#..","\u2022":".../.../.#./###/.#.","\u2026":"...../...../...../...../...../...../#.#.#","\xD7":".../.../#.#/.#./#.#","\u2713":"...../....#/...#./#.#../.#...","\u2013":"...../...../...../#####","\u2014":"......./......./......./#######","\u2018":".#/##","\u2019":"##/#.","\u201C":".#.#/####","\u201D":"####/#.#.","\xB0":".#./#.#/.#.","\xB7":"./././#","\u2212":"..../..../..../####","\xF7":"...../..#../...../#####/...../..#..","\xB1":"...../..#../..#../#####/..#../..#../#####"},Jm={a:".##./#..#/####/#..#/#..#",b:"###./#..#/###./#..#/###.",c:".###/#.../#.../#.../.###",d:"###./#..#/#..#/#..#/###.",e:"####/#.../###./#.../####",f:"####/#.../###./#.../#...",g:".###/#.../#.##/#..#/.###",h:"#..#/#..#/####/#..#/#..#",i:"#/#/#/#/#",j:"..#/..#/..#/#.#/.#.",k:"#..#/#.#./##../#.#./#..#",l:"#../#../#../#../###",m:"#...#/##.##/#.#.#/#...#/#...#",n:"#..#/##.#/#.##/#..#/#..#",o:".##./#..#/#..#/#..#/.##.",p:"###./#..#/###./#.../#...",q:".##./#..#/#..#/#.#./.#.#",r:"###./#..#/###./#.#./#..#",s:".###/#.../.##./...#/###.",t:"###/.#./.#./.#./.#.",u:"#..#/#..#/#..#/#..#/.##.",v:"#...#/#...#/.#.#./.#.#./..#..",w:"#...#/#...#/#.#.#/#.#.#/.#.#.",x:"#..#/#..#/.##./#..#/#..#",y:"#.#/#.#/.#./.#./.#.",z:"####/...#/.##./#.../####"},tp={M:"##...##/###.###/#######/##.#.##/##...##/##...##/##...##",N:"##..##/###.##/###.##/######/##.###/##.###/##..##",W:"##...##/##...##/##...##/##.#.##/##.#.##/#######/.##.##.",X:"##..##/##..##/.####./..##../.####./##..##/##..##",K:"##..##/##.##./####../###.../####../##.##./##..##",V:"##..##/##..##/##..##/##..##/.####./.####./..##..",Y:"##..##/##..##/.####./..##../..##../..##../..##..",Z:"######/...###/...##./..##../.##.../###.../######",0:".####./##..##/##.###/######/###.##/##..##/.####.",2:".####./##..##/....##/...##./..##../.##.../######",4:"...##./..###./.####./##.##./######/...##./...##.",7:"######/....##/...##./...##./..##../..##../..##..","%":"##..##/##.##./...##./..##../.##.../.##.##/##..##","#":".##.##./.##.##./#######/.##.##./#######/.##.##./.##.##.","*":"....../#.##.#/.####./######/.####./#.##.#","/":"....##/....##/...##./..##../.##.../##..../##....","?":".####./##..##/....##/...##./..##../....../..##..","&":".###../##.##./##.##./.###../##.###/##.##./.###.#","@":".####./##..##/##.###/##.#.#/##.###/##..../.#####","\u2665":"......./.##.##./#######/#######/.#####./..###../...#...","\u26A1":"...###/..###./.###../######/..###./.###../###...","\u25C0":"...#/..##/.###/####/.###/..##/...#","\u25B6":"#.../##../###./####/###./##../#...","\u25B2":"......./...#.../..###../.#####./#######","\u25BC":"......./......./#######/.#####./..###../...#...","\uE002":"#..../##.../###../####./###../##.../#....","\u25C6":"...../..#../.###./#####/.###./..#..","\u2713":"....../....##/...##./##.##./.###../..#...","\u2026":"......../......../......../......../......../##.##.##/##.##.##","\xB0":".##./#..#/#..#/.##."},ep={A:".#./#.#/###/#.#/#.#",B:"##./#.#/##./#.#/##.",C:".##/#../#../#../.##",D:"##./#.#/#.#/#.#/##.",E:"###/#../##./#../###",F:"###/#../##./#../#..",G:".##/#../#.#/#.#/.##",H:"#.#/#.#/###/#.#/#.#",I:"#/#/#/#/#",J:"..#/..#/..#/#.#/.#.",K:"#.#/#.#/##./#.#/#.#",L:"#../#../#../#../###",M:"#...#/##.##/#.#.#/#...#/#...#",N:"#..#/##.#/#.##/#..#/#..#",O:".#./#.#/#.#/#.#/.#.",P:"##./#.#/##./#../#..",Q:".#./#.#/#.#/#.#/.##",R:"##./#.#/##./#.#/#.#",S:".##/#../.#./..#/##.",T:"###/.#./.#./.#./.#.",U:"#.#/#.#/#.#/#.#/###",V:"#.#/#.#/#.#/#.#/.#.",W:"#...#/#...#/#.#.#/#.#.#/.#.#.",X:"#.#/#.#/.#./#.#/#.#",Y:"#.#/#.#/.#./.#./.#.",Z:"###/..#/.#./#../###",0:"###/#.#/#.#/#.#/###",1:".#/##/.#/.#/.#",2:"##./..#/.#./#../###",3:"##./..#/.#./..#/##.",4:"#.#/#.#/###/..#/..#",5:"###/#../##./..#/##.",6:".##/#../###/#.#/###",7:"###/..#/.#./.#./.#.",8:"###/#.#/###/#.#/###",9:"###/#.#/###/..#/##.",".":"./././#",",":"./././#/#",":":"./#/./#","!":"#/#/#/./#","?":"##./..#/.#./.../.#.","-":".../.../###","+":".../.#./###/.#.","/":"..#/..#/.#./#../#..","(":".#/#./#./#./.#",")":"#./.#/.#/.#/#.","'":"#/#","%":"#.#/..#/.#./#../#.#","=":".../###/.../###","<":"..#/.#./#../.#./..#",">":"#../.#./..#/.#./#..","[":"##/#./#./#./##","]":"##/.#/.#/.#/##",_:".../.../.../.../###","*":".../#.#/.#./#.#","\u25C0":"..#/.##/###/.##/..#","\u25B6":"#../##./###/##./#..","\u25B2":"...../..#../.###./#####","\u25BC":"...../#####/.###./..#..","\u2665":"#.#/###/###/.#.","\u26A1":"..#/.#./###/.#./#..","\u25C6":".../.#./###/.#.","\u2022":".../.../#","\xD7":".../#.#/.#./#.#","\u2713":".../..#/#.#/.#.","\uE002":"#../##./###/##./#..",'"':"#.#/#.#","#":"#.#/###/#.#/###/#.#",$:".##/##./.#./.##/##.","&":".#./#.#/.#./#.#/.##",";":"./#/./#/#","@":".##./#..#/#.##/#.../.###","\\":"#../#../.#./..#/..#","^":".#./#.#","`":"#./.#","{":".#/.#/#./.#/.#","|":"#/#/#/#/#","}":"#./#./.#/#./#.","~":"..../..../.#.#/#.#.","\u2190":"..#../.#.../#####/.#.../..#..","\u2192":"..#../...#./#####/...#./..#..","\u2191":"..#../.###./#.#.#/..#../..#..","\u2193":"..#../..#../#.#.#/.###./..#..","\u2026":"...../...../...../...../#.#.#","\u2013":"..../..../####","\u2014":"....../....../######","\u2018":".#/##","\u2019":"##/#.","\u201C":".#.#/####","\u201D":"####/#.#.","\xB0":".#./#.#/.#.","\xB7":"././#","\u2212":".../.../###","\xF7":".#./.../###/.../.#.","\xB1":".#./###/.#./.../###"},np={"\u201A":",","\u201E":'"',"\u2032":"'","\u2033":'"',"\u2010":"-","\u2011":"-","\u2012":"-","\u2015":"\u2014","\u2039":"<","\u203A":">","\xAB":"<","\xBB":">","\u2715":"\xD7","\u2716":"\xD7","\u2219":"\xB7","\xB4":"'",\u02BC:"\u2019"};function ll(t,e){t.set(160,{bits:null,w:0,h:0,adv:e,yo:0});for(let[n,r]of Object.entries(np)){let a=t.get(r.charCodeAt(0));a&&!t.has(n.charCodeAt(0))&&t.set(n.charCodeAt(0),a)}}function Wa(t,e=0){let n=t.split("/"),r=0;for(let i of n)i.length>r&&(r=i.length);let a=0;for(;a<n.length-1&&!n[a].includes("#");)a++;let o=n.length-a,s=new Uint8Array(r*o);for(let i=0;i<o;i++){let l=n[a+i];for(let c=0;c<l.length;c++)l.charCodeAt(c)===35&&(s[i*r+c]=1)}return{bits:s,w:r,h:o,adv:r+1,yo:e+a}}function rp(t){let e=t.w+1,n=t.h,r=t.bits,a=new Uint8Array(e*n);for(let o=0;o<n;o++)for(let s=0;s<t.w;s++)r[o*t.w+s]&&(a[o*e+s]=1,a[o*e+s+1]=1);return{bits:a,w:e,h:n,adv:e+1,yo:t.yo}}function Ha(t,e,n){for(let r of t.split(" "))r.length===2&&n.set(r.charCodeAt(0)<<16|r.charCodeAt(1),e)}var sl="LT LV LY TA AT AV VA AY YA TJ FA PA FJ PJ VJ YJ WA AW T. T, Y. Y, V. V, P. P, F. F, W. W, 7. 7, L' A' 'A /A A\\ T- -T Y- -Y",ap="lt lv ly ta at av va ay ya tj fa pa fj pj Ta Tc Td Te Tg To Tq Ts Va Ya Fa Pa Ty Tu Tr Tm Tn t. t, y. y, v. v, p. p, f. f, r. r,";function op(){let t=new Map;for(let[n,r]of Object.entries(Qm))t.set(n.charCodeAt(0),Wa(r));for(let[n,r]of Object.entries(Jm))t.set(n.charCodeAt(0),Wa(r,2));let e=new Map;return Ha(sl,-1,e),Ha(ap,-1,e),Ha("L'",-2,e),ll(t,4),{name:"ui",height:7,lineHeight:10,space:4,glyphs:t,kern:e,missing:Wa("####/#..#/#..#/#..#/#..#/#..#/####"),scale:1}}function ip(t){let e=new Map;for(let[r,a]of t.glyphs)r>=97&&r<=122||e.set(r,rp(a));for(let[r,a]of Object.entries(tp))e.set(r.charCodeAt(0),Wa(a));for(let r=97;r<=122;r++)e.set(r,e.get(r-32));let n=new Map;return Ha(sl,-1,n),Ha(sl.toLowerCase(),-1,n),ll(e,5),{name:"bold",height:7,lineHeight:11,space:5,glyphs:e,kern:n,missing:Wa("#####/#...#/#...#/#...#/#...#/#...#/#####"),scale:1}}function sp(){let t=new Map;for(let[n,r]of Object.entries(ep))t.set(n.charCodeAt(0),Wa(r));for(let n=97;n<=122;n++)t.set(n,t.get(n-32));let e=new Map;return Ha("LT LY LV TA AT TJ",-1,e),Ha("lt ly lv ta at tj",-1,e),ll(t,3),{name:"tiny",height:5,lineHeight:7,space:3,glyphs:t,kern:e,missing:Wa("###/#.#/#.#/#.#/###"),scale:1}}var cl=op(),Yu=ip(cl),Vu=sp();ee();function fl(t){return Math.max(1,Math.round(Me(t).k))}var Ku=new WeakMap;function Zu(t,e=fl(t)){let n=Math.max(1,Math.round(e));if(n===1)return t;let r=Ku.get(t);r||Ku.set(t,r=new Map);let a=r.get(n);return a||(a={unit:n,base:t,get width(){return Math.floor((t.width??Ln().w)/n)},get height(){return Math.floor((t.height??Ln().h)/n)},rect:(o,s,i,l,c,f)=>t.rect(o*n,s*n,i*n,l*n,c,f),px:(o,s,i,l)=>t.rect(Math.round(o)*n,Math.round(s)*n,n,n,i,l),bitmap:(o,s,i,l,c,f,u,d=1)=>t.bitmap(o,s,i,Math.round(l)*n,Math.round(c)*n,f,u,d*n),clip:(o,s,i,l)=>t.clip(o*n,s*n,i*n,l*n),unclip:()=>t.unclip()},r.set(n,a)),a}var Qu=Object.freeze({ink:789518,fill:1842208,fillAlpha:.94,cell:2500139,frame:9211028,frameLo:5921378,inner:1118484,text:14606050,textHi:16777215,textDim:10132130,textOff:6052964,accent:13684952,barFrom:6974066,barTo:11842748,ghost:15790320,keyCap:12895436,keyLip:8026754,keyLegend:1842208});function fp(t={}){let e={...Qu,...t},n={window:{fill:e.fill,fillAlpha:e.fillAlpha,frame:e.frame,frameLo:e.frameLo,inner:e.inner,cut:1,ornament:!0,accent:e.accent},tag:{fill:e.fill,fillAlpha:e.fillAlpha,frame:e.frame,frameLo:e.frameLo,inner:null,cut:1},cell:{fill:e.cell,frame:e.frameLo,inner:null,cut:1},strip:{fill:e.fill,fillAlpha:Math.min(e.fillAlpha,.86),frame:e.frame,frameLo:e.frame,inner:null,cut:0},...t.panels??{}};return{...e,font:t.font??cl,fontBold:t.fontBold??Yu,fontTiny:t.fontTiny??Vu,shadow:t.shadow===void 0?e.ink:t.shadow,panels:n,keyLabels:{left:"\u2190",right:"\u2192",up:"\u2191",down:"\u2193",confirm:"Z",cancel:"X",pause:"ESC",...t.keyLabels??{}},actions:{up:"up",down:"down",left:"left",right:"right",confirm:"confirm",cancel:"cancel",...t.actions??{}},cursor:t.cursor??"\uE002"}}var TS=fp();function xi(t,e={}){let n=t.split("/"),r=n.length,a=0;for(let i of n)i.length>a&&(a=i.length);let o=new Map;for(let i=0;i<r;i++){let l=n[i];for(let c=0;c<l.length;c++){let f=l[c];if(f==="."||f===" ")continue;let u=o.get(f);u||(u=new Uint8Array(a*r),o.set(f,u)),u[i*a+c]=1}}let s=[];for(let[i,l]of o){let c=e[i]!==void 0?e[i]:e["#"]!==void 0?e["#"]:Qu.text;s.push({bits:l,color:c})}return{w:a,h:r,layers:s}}var SS=Object.freeze({heart:xi(".##.##./#######/#######/.#####./..###../...#..."),diamond:xi("..#../.###./#####/.###./..#.."),more:xi("#####/.###./..#.."),cursor:xi("#.../##../###./####/###./##../#..."),marker:xi(".###./#####/##.##/#####/.###.")});ee();var ul=new WeakMap;function Ju(t){return!!t&&typeof t.startRendering=="function"}function le(t,e){let n=e.context;if(!Ju(n)){t.connect(e);return}let r=ul.get(e);if(!r){ul.set(e,e),t.connect(e);return}let a=n.createGain();a.connect(r),t.connect(a),ul.set(e,a)}var th=new WeakMap;function nh(t){let e=th.get(t);if(e)return e;let n=Math.floor(t.sampleRate);e=t.createBuffer(1,n,t.sampleRate);let r=e.getChannelData(0),a=_r(24301);for(let o=0;o<n;o++)r[o]=a()*2-1;return th.set(t,e),e}function tn(t,e,n,r,a,o,s,i,l=.004){let c=t.createOscillator(),f=t.createGain();return c.type=n,c.frequency.setValueAtTime(Math.max(1,a),r),o!==a&&c.frequency.exponentialRampToValueAtTime(Math.max(1,o),r+s),f.gain.setValueAtTime(0,r),f.gain.linearRampToValueAtTime(i,r+l),f.gain.exponentialRampToValueAtTime(8e-4,r+s),le(c,f),le(f,e),c.start(r),c.stop(r+s+.02),c}function Nn(t,e,n,r,a,o,s,i,l,c=.003,f=0){let u=t.createBufferSource(),d=t.createBiquadFilter(),m=t.createGain();u.buffer=nh(t),u.loop=!0,d.type=n,d.Q.value=s,d.frequency.setValueAtTime(Math.max(10,a),r),o!==a&&d.frequency.exponentialRampToValueAtTime(Math.max(10,o),r+i),m.gain.setValueAtTime(0,r),m.gain.linearRampToValueAtTime(l,r+c),m.gain.exponentialRampToValueAtTime(8e-4,r+i),le(u,d),le(d,m),le(m,e),u.start(r,f%.9),u.stop(r+i+.02)}var ml={jump(t,e,n,r,a){return tn(t,e,"square",n,250*r,540*r,.1,.1*a),tn(t,e,"triangle",n,500*r,1080*r,.08,.1*a),.12},land(t,e,n,r,a){return tn(t,e,"sine",n,130*r,48*r,.14,.5*a,.002),Nn(t,e,"lowpass",n,900,220,.7,.07,.22*a),.16},land_hard(t,e,n,r,a){return tn(t,e,"sine",n,110*r,36*r,.24,.7*a,.002),Nn(t,e,"lowpass",n,1600,180,.7,.16,.4*a),.26},whoosh(t,e,n,r,a){return Nn(t,e,"bandpass",n,700*r,3200*r,1.4,.17,.5*a,.03,.31),.19},hit(t,e,n,r,a){return Nn(t,e,"highpass",n,900,2400,.7,.07,.42*a,.001,.12),tn(t,e,"square",n,210*r,80*r,.09,.22*a,.001),tn(t,e,"sine",n,95*r,50*r,.12,.4*a,.001),.13},hurt(t,e,n,r,a){let o=tn(t,e,"sawtooth",n,330*r,110*r,.28,.2*a,.004),s=t.createOscillator(),i=t.createGain();return s.frequency.value=28,i.gain.value=26,le(s,i),i.connect(o.frequency),s.start(n),s.stop(n+.3),Nn(t,e,"bandpass",n,1200,400,1,.16,.22*a,.002,.5),.3},pickup(t,e,n,r,a){return tn(t,e,"sine",n,1175*r,1175*r,.22,.2*a,.002),tn(t,e,"sine",n+.06,1760*r,1760*r,.32,.2*a,.002),tn(t,e,"triangle",n+.06,3520*r,3520*r,.14,.05*a,.002),.4},ignite(t,e,n,r,a){return Nn(t,e,"bandpass",n,240,2600,.9,.55,.45*a,.12,.2),tn(t,e,"sine",n,196*r,392*r,.7,.22*a,.15),tn(t,e,"sine",n+.22,784*r,784*r,.5,.12*a,.01),tn(t,e,"sine",n+.3,1175*r,1175*r,.5,.1*a,.01),.85},ui_move(t,e,n,r,a){return tn(t,e,"triangle",n,700*r,700*r,.045,.22*a,.002),.06},ui_select(t,e,n,r,a){return tn(t,e,"triangle",n,660*r,660*r,.06,.22*a,.002),tn(t,e,"triangle",n+.055,990*r,990*r,.12,.22*a,.002),.19},ui_back(t,e,n,r,a){return tn(t,e,"triangle",n,560*r,560*r,.06,.2*a,.002),tn(t,e,"triangle",n+.055,392*r,392*r,.12,.2*a,.002),.19},dash(t,e,n,r,a){return Nn(t,e,"bandpass",n,500,2600,.8,.2,.5*a,.012,.66),tn(t,e,"sawtooth",n,420*r,140*r,.16,.08*a,.004),.22},step(t,e,n,r,a){return Nn(t,e,"lowpass",n,1400*r,500*r,.8,.045,.22*a,.001,.4),.05},blip(t,e,n,r,a){return tn(t,e,"square",n,440*r,420*r,.04,.09*a,.002),.05},error(t,e,n,r,a){return tn(t,e,"square",n,150*r,140*r,.07,.14*a,.002),tn(t,e,"square",n+.1,120*r,110*r,.1,.14*a,.002),.22},death(t,e,n,r,a){return tn(t,e,"sawtooth",n,420*r,55*r,.9,.2*a,.006),tn(t,e,"sine",n,210*r,40*r,.9,.3*a,.006),Nn(t,e,"lowpass",n,3e3,200,.7,.7,.25*a,.01,.05),.95},splash(t,e,n,r,a){return Nn(t,e,"lowpass",n,3800*r,500*r,.6,.36,.45*a,.006,.77),tn(t,e,"sine",n,300*r,90*r,.12,.2*a,.002),.4},growl(t,e,n,r,a){let o=tn(t,e,"sawtooth",n,90*r,60*r,.6,.3*a,.05),s=t.createOscillator(),i=t.createGain();return s.frequency.value=17,i.gain.value=14,le(s,i),i.connect(o.frequency),s.start(n),s.stop(n+.62),Nn(t,e,"lowpass",n,500,260,1,.5,.2*a,.05,.6),.62},explosion(t,e,n,r,a){return Nn(t,e,"lowpass",n,2400*r,120*r,.8,.9,.7*a,.004,.1),tn(t,e,"sine",n,90*r,30*r,.7,.8*a,.003),Nn(t,e,"highpass",n,2500,1200,.7,.08,.3*a,.001,.45),.95},generic(t,e,n,r,a){return tn(t,e,"sine",n,520*r,480*r,.08,.2*a,.003),.1}},OS=Object.freeze(Object.keys(ml)),eh={land_soft:["land",1],land_heavy:["land_hard",1],double_jump:["jump",1.5],wall_jump:["jump",1.18],swing:["whoosh",1],swish:["whoosh",1.2],throw:["whoosh",1.3],flap:["whoosh",.6],gust:["whoosh",.4],footstep:["step",1],footstep_stone:["step",1.2],footstep_metal:["step",1.6],footstep_wood:["step",1],footstep_soft:["step",.8],footstep_water:["splash",2.2],ladder_step:["step",1.4],break:["hit",.8],smash:["hit",.7],crumble:["hit",.6],coin:["pickup",1.2],save:["pickup",.75],power_on:["ignite",1],power_up:["ignite",1.3],ui_pause:["ui_select",.75],ui_open:["ui_select",1.25],ui_close:["ui_back",1],splash_in:["splash",1],splash_out:["splash",1.3],drip:["pickup",2.2],thunder:["explosion",.5],boom:["explosion",1],roar:["growl",.8],creak:["growl",1.8]};var up=[[/step|foot/,"step",1],[/jump|bounce|boing|hop/,"jump",1],[/land|thud|drop/,"land",1],[/explo|boom|blast|thunder/,"explosion",1],[/swing|whip|swish|whoosh|throw|gust|flap|puff|vent|slash|swipe/,"whoosh",1],[/hit|smash|break|clank|fire|impact|punch|slam|knock/,"hit",1],[/hurt|pain|damage/,"hurt",1],[/pickup|chime|coin|gem|collect|get|recover|read/,"pickup",1],[/ignite|light|power|burn|activate/,"ignite",1],[/select|confirm|open/,"ui_select",1],[/back|cancel|close/,"ui_back",1],[/^ui|move|tick|hover/,"ui_move",1],[/dash|charge|rush/,"dash",1],[/die|death/,"death",1],[/splash|water|drip|swim/,"splash",1],[/blip|talk|voice/,"blip",1],[/fail|error|deny/,"error",1],[/roar|growl|rumble|creak/,"growl",1]],hl=new Map;function rh(t){let e=hl.get(t);if(e)return e;let n=t.replace(/-/g,"_");if(n!==t)return e=rh(n),hl.set(t,e),e;if(ml[t])e=[t,1];else if(eh[t])e=eh[t];else{for(let[r,a,o]of up)if(r.test(t)){e=[a,o];break}if(!e){let r=0;for(let a=0;a<t.length;a++)r=r*31+t.charCodeAt(a)>>>0;e=["generic",.7+r%13/12]}}return hl.set(t,e),e}function xs(t,e,n,r){let[a,o]=rh(n),s=r&&r.gain!==void 0?r.gain:1;if(s<=0)return 0;let i=o*(r&&r.pitch!==void 0?r.pitch:1),l=Math.max(t.currentTime,r&&r.when!==void 0?r.when:0)+.001;return ml[a](t,e,l,i,s)}var yi={hum:["lowpass",260,1.2,.14,55,0,0],machine:["lowpass",320,1.5,.18,48,3.3,80],rain:["highpass",2400,.5,.12,0,0,0],wind:["bandpass",520,.8,.16,0,.13,320],water:["lowpass",900,.7,.12,0,.4,260],fire:["bandpass",1300,.6,.1,0,7,500],default:["lowpass",800,.6,.1,0,0,0]},hp=Object.freeze(Object.keys(yi).filter(t=>t!=="default"));function dp(t){if(yi[t])return yi[t];let e=t.replace(/-/g,"_");for(let n of hp)if(e.includes(n))return yi[n];return yi.default}function ah(t,e,n,r){let[a,o,s,i,l,c,f]=dp(n),u=(r&&r.gain!==void 0?r.gain:1)*i,d=t.currentTime+.001,m=t.createBufferSource(),x=t.createBiquadFilter(),F=t.createGain();m.buffer=nh(t),m.loop=!0,x.type=a,x.frequency.value=o,x.Q.value=s,F.gain.setValueAtTime(0,d),F.gain.linearRampToValueAtTime(u,d+.08),le(m,x),le(x,F),le(F,e),m.start(d);let b=null;if(l>0){b=t.createOscillator();let p=t.createGain();b.type="triangle",b.frequency.value=l,p.gain.value=.5,le(b,p),le(p,F),b.start(d)}let w=null;if(c>0){w=t.createOscillator();let p=t.createGain();w.frequency.value=c,p.gain.value=f,le(w,p),p.connect(x.frequency),w.start(d)}let E=!1;return{stop(p=.1){if(E)return;E=!0;let h=t.currentTime;F.gain.cancelScheduledValues(h),F.gain.setTargetAtTime(0,h,Math.max(.005,p/4)),m.stop(h+p+.05),b&&b.stop(h+p+.05),w&&w.stop(h+p+.05)}}}var mp={c:0,d:2,e:4,f:5,g:7,a:9,b:11};function oh(t){if(typeof t=="number")return t;let e=/^([A-Ga-g])([#b]?)(-?\d)$/.exec(String(t).trim());if(!e)throw new Error(`note "${t}" is not a note (C4, F#3, Bb2 or a MIDI number)`);let n=mp[e[1].toLowerCase()]+(e[2]==="#"?1:e[2]==="b"?-1:0);return(Number(e[3])+1)*12+n}var ih=t=>440*Math.pow(2,(oh(t)-69)/12);function Ea(t,e,n,r,a,o){let s=t.createGain();return s.gain.setValueAtTime(0,e),s.gain.linearRampToValueAtTime(r,e+n),a>n&&s.gain.setValueAtTime(r,e+a),s.gain.setTargetAtTime(0,Math.max(e+n,e+a),o/4),s}function cr(t,e,n,r,a,o,s=0){let i=t.createOscillator();return i.type=n,i.frequency.setValueAtTime(Math.max(1,r),a),s&&i.detune.setValueAtTime(s,a),le(i,e),i.start(a),i.stop(o),i}var dl={pluck:{len:.3,play(t,e,n,r,a,o){let i=n+a+.18,l=t.createBiquadFilter();l.type="lowpass",l.Q.value=2,l.frequency.setValueAtTime(Math.min(16e3,r*8),n),l.frequency.exponentialRampToValueAtTime(Math.max(80,r*1.5),n+a+.18);let c=Ea(t,n,.004,.16*o,.02,a+.18);return le(l,c),le(c,e),cr(t,l,"sawtooth",r,n,i+.05),cr(t,l,"triangle",r*2,n,i+.05),a+.18}},bass:{len:.28,play(t,e,n,r,a,o){let i=n+a+.08,l=t.createBiquadFilter();l.type="lowpass",l.Q.value=4,l.frequency.setValueAtTime(Math.min(4e3,r*6),n),l.frequency.exponentialRampToValueAtTime(Math.max(60,r*2),n+Math.min(.2,a));let c=Ea(t,n,.006,.22*o,a,.08);return le(l,c),le(c,e),cr(t,l,"sawtooth",r,n,i+.05),cr(t,c,"sine",r/2,n,i+.05),a+.08}},lead:{len:.25,play(t,e,n,r,a,o){let i=n+a+.06,l=Ea(t,n,.01,.09*o,a,.06);le(l,e);let c=cr(t,l,"square",r,n,i+.05),f=t.createOscillator(),u=t.createGain();return f.frequency.value=5.5,u.gain.setValueAtTime(0,n),u.gain.linearRampToValueAtTime(r*.012,n+Math.min(.3,a)),le(f,u),u.connect(c.frequency),f.start(n),f.stop(i+.05),a+.06}},pad:{len:1.2,play(t,e,n,r,a,o){let i=n+a+.6,l=t.createBiquadFilter();l.type="lowpass",l.Q.value=.7,l.frequency.value=Math.min(6e3,r*3);let c=Ea(t,n,Math.min(.35,a*.4),.07*o,a,.6);return le(l,c),le(c,e),cr(t,l,"sawtooth",r,n,i+.05,-7),cr(t,l,"sawtooth",r,n,i+.05,7),a+.6}},bell:{len:.1,play(t,e,n,r,a,o){let s=1.4+a,i=n+s,l=Ea(t,n,.002,.14*o,.002,s);le(l,e);let c=Ea(t,n,.002,.06*o,.002,s*.4);return le(c,e),cr(t,l,"sine",r,n,i+.05),cr(t,c,"sine",r*2.76,n,i+.05),s}},organ:{len:.4,play(t,e,n,r,a,o){let i=n+a+.05,l=Ea(t,n,.01,.08*o,a,.05);return le(l,e),cr(t,l,"sine",r,n,i+.05),cr(t,l,"sine",r*2,n,i+.05),cr(t,l,"triangle",r/2,n,i+.05),a+.05}},bowed:{len:.6,play(t,e,n,r,a,o){let i=n+a+.16,l=t.createBiquadFilter();l.type="lowpass",l.Q.value=1.2,l.frequency.value=Math.min(9e3,r*5);let c=t.createBiquadFilter();c.type="peaking",c.frequency.value=900,c.Q.value=1.4,c.gain.value=5;let f=Ea(t,n,Math.min(.09,a*.3),.1*o,a,.16);le(l,c),le(c,f),le(f,e);let u=cr(t,l,"sawtooth",r,n,i+.05),d=cr(t,l,"sawtooth",r,n,i+.05,4),m=t.createOscillator(),x=t.createGain();return m.frequency.value=5.2,x.gain.setValueAtTime(0,n),x.gain.setValueAtTime(0,n+Math.min(.15,a*.5)),x.gain.linearRampToValueAtTime(r*.009,n+Math.min(.4,a)),le(m,x),x.connect(u.frequency),x.connect(d.frequency),m.start(n),m.stop(i+.05),Nn(t,f,"bandpass",n,r*3,r*3,1.5,a+.16*.5,.05,Math.min(.08,a*.3)),a+.16}},kick:{len:.25,play(t,e,n,r,a,o){let s=r>0?r:140;return tn(t,e,"sine",n,s,s*.32,a,.75*o,.002),Nn(t,e,"lowpass",n,2400,300,.7,.03,.2*o,.001),a}},snare:{len:.16,play(t,e,n,r,a,o){return Nn(t,e,"bandpass",n,2600,1400,.8,a,.45*o,.001,.4),tn(t,e,"triangle",n,r>0?r:200,(r>0?r:200)*.7,a*.6,.25*o,.001),a}},clap:{len:.14,play(t,e,n,r,a,o){let s=r>0?r:1500;for(let i=0;i<3;i++)Nn(t,e,"bandpass",n+i*.011,s,s,1.1,.02,.38*o,.001,.13*i);return Nn(t,e,"bandpass",n+.03,s,s*.7,.9,a,.2*o,.002,.5),a+.03}},hat:{len:.05,play(t,e,n,r,a,o){return Nn(t,e,"highpass",n,r>0?r:7e3,r>0?r:7e3,.9,a,.22*o,.001,.7),a}}},pp=Object.freeze(Object.keys(dl));function sh(t,e,n,r,a={}){let o=dl[n]??dl.pluck,s=Math.max(t.currentTime,a.when??t.currentTime);return o.play(t,e,s,r,Math.max(.01,a.len??o.len),a.gain??1)}var ys=Math.PI/2,xp=1.5;function bo(t,e,n,r,a){if(t.setValueAtTime(r,e),n<=0){t.setValueAtTime(a,e);return}let o=a>r;for(let s=1;s<=8;s++){let i=s/8,l=o?Math.sin(i*ys):1-Math.cos(i*ys);t.linearRampToValueAtTime(r+(a-r)*l,e+n*i)}}function pl(t,e){let n=e,r=e,a=0,o=0;t.value=e;let s={valueAt(i){if(o<=0||i>=a+o)return r;if(i<=a)return n;let l=(i-a)/o,c=r>n?Math.sin(l*ys):1-Math.cos(l*ys);return n+(r-n)*c},fade(i,l,c){let f=s.valueAt(l);t.cancelScheduledValues(l),bo(t,l,c,f,i),n=f,r=i,a=l,o=c},get target(){return r}};return s}function xl(t,e,n){let r=e&&n.loopEnd&&n.loopEnd>.1&&n.loopEnd<t?n.loopEnd:t,a=e&&n.loopStart&&n.loopStart>0&&n.loopStart<r-.2?n.loopStart:0,o=e?Math.max(0,Math.min(n.xfade||0,(r-a)/3)):0;return{S:a,E:r,X:o}}function Ms(t,e,n,r){let a=t.createGain();le(a,n);let o=pl(a.gain,0),s=r.rate&&r.rate>0?r.rate:1,i=!!r.loop,l=e.duration,c=r.duration&&r.duration>.05&&r.duration<l?r.duration:l,{S:f,E:u,X:d}=xl(c,i,r),m=(u-d)/s,x=(u-d-f)/s,F=d/s,b=[],w=0,E=!1,p=!1,h=0;function M(R,U,L,$){let H=t.createBufferSource(),W=t.createGain();H.buffer=e,H.playbackRate.value=s,le(H,W),le(W,a);let C=1/0;i&&d>0?(U?bo(W.gain,R,F,0,1):W.gain.setValueAtTime(1,R),bo(W.gain,R+$,F,1,0),C=R+$+F+.03,H.start(R,L),H.stop(C)):i?(H.loop=!0,H.loopStart=f,H.loopEnd=u,H.start(R,0)):(H.start(R,0),C=R+l/s+.03),b.push({src:H,g:W,end:C})}return{out:a,fader:o,loop:i,period:x,xfade:F,length:c,stream:!1,get stopped(){return p},done(R){return p?b.length===0||R>b[b.length-1].end:!i&&E&&R>b[0].end},start(R,U,L){E||(E=!0,h=R,o.fade(U,R,L),M(R,!1,0,m),w=R+m)},tick(R){if(!(!E||p)){if(i&&d>0)for(w<R&&(w=R+.02);w-R<xp;)M(w,!0,f,x),w+=x;for(;b.length>1&&b[0].end<R;)b.shift().g.disconnect()}},stop(R,U){if(p)return;p=!0,o.fade(0,R,U);let L=R+U+.05;for(let $ of b){try{$.src.stop(L)}catch{}$.end=Math.min($.end,L)}},dispose(){for(let R of b)R.g.disconnect();b.length=0,a.disconnect()},position(R){if(!E)return 0;let U=R-h;return U<m||x<=0?U*s:f+(U-m)%x*s},pause(){},resume(){}}}var ws=new WeakMap,yl=new WeakMap;function yp(t){let e=ws.get(t),n=e&&e.pop();if(!n){let r=new Audio;r.preload="auto";let a=t.createMediaElementSource(r),o=t.createGain();le(a,o),n={el:r,src:a,g:o,until:0,resume:!1},yl.set(t,(yl.get(t)||0)+1)}return n.until=0,n.resume=!1,n.g.gain.cancelScheduledValues(t.currentTime),n.g.gain.value=0,n}function Mp(t,e){e.el.pause(),e.el.removeAttribute("src");try{e.el.load()}catch{}e.g.disconnect();let n=ws.get(t);n||(n=[],ws.set(t,n)),n.push(e)}function lh(t){let e=ws.get(t);return{made:yl.get(t)||0,idle:e?e.length:0}}function Ml(t,e,n,r){let a=t.createGain();le(a,n);let o=pl(a.gain,0),s=!!r.loop,i=[],l=0,c=!1,f=!1,u=1/0,d=!1,m=!1,x=!1,F=!1,b=!1,w=null;function E(){let W=yp(t);return W.el.src=e,le(W.g,a),i.push(W),W}function p(W,C){try{Math.abs(W.el.currentTime-C)>.01&&(W.el.currentTime=C)}catch{}let V=W.el.play();V&&typeof V.catch=="function"&&V.catch(et=>{et&&et.name==="NotAllowedError"&&!x&&!b&&(b=!0,r.onBlocked&&r.onBlocked())})}let h=E(),M=()=>{},y=new Promise(W=>{let C=!1,V=X=>{C||(C=!0,clearTimeout(nt),h.el.removeEventListener("canplay",et),h.el.removeEventListener("error",K),F=!X,W(X))};M=V;let et=()=>V(!0),K=()=>V(!1);h.el.addEventListener("canplay",et),h.el.addEventListener("error",K);let nt=setTimeout(()=>V(!h.el.error),r.timeout||6e3);h.el.readyState>=3&&V(!0)}),R=()=>r.duration&&r.duration>.05?r.duration:Number.isFinite(h.el.duration)?h.el.duration:0,U=null,L=()=>{if(U)return U;let W=R(),C=xl(W,s,r);return s&&C.X<.05&&(C.X=Math.min(.05,C.E/3)),W>0&&(U=C),C};function $(W){if(m=!1,f||d||x)return;let{S:C,X:V}=L(),et=i[l],K=i[1-l]||E();K.until=0,p(K,C),K.g.gain.cancelScheduledValues(W),et.g.gain.cancelScheduledValues(W),bo(K.g.gain,W,V,0,1),bo(et.g.gain,W,V,1,0),et.until=W+V+.15,l=i.indexOf(K),H.loops++}let H={out:a,fader:o,loop:s,stream:!0,ready:y,get failed(){return F},loops:0,get stopped(){return f},get elements(){return i.length},done(W){return f?W>u:!s&&c&&h.el.ended},start(W,C,V){if(!(c||x)&&(c=!0,o.fade(C,W,V),h.g.gain.setValueAtTime(1,t.currentTime),p(h,0),s)){let et=E(),{S:K}=L();if(K>0)try{et.el.currentTime=K}catch{}}},tick(W){if(!c||f||d||x)return;let C=L();for(let K=0;K<i.length;K++){let nt=i[K];if(nt.until&&W>nt.until){nt.until=0,nt.el.pause();try{nt.el.currentTime=C.S}catch{}}}if(!s||m||C.E<=0)return;let V=i[l],et=C.E-C.X-V.el.currentTime;V.el.ended||et<=.02?$(W):et<.3&&(m=!0,w=setTimeout(()=>{w=null,$(t.currentTime)},et*1e3))},stop(W,C){f||(f=!0,w&&(clearTimeout(w),w=null),o.fade(0,W,C),u=W+C+.1)},dispose(){if(!x){x=!0,f=!0,w&&(clearTimeout(w),w=null),M(!1);for(let W of i)Mp(t,W);i.length=0,a.disconnect()}},position(){return c&&i[l]?i[l].el.currentTime:0},pause(){if(!(d||x)){d=!0,w&&(clearTimeout(w),w=null,m=!1);for(let W of i)W.resume=!W.el.paused,W.resume&&W.el.pause()}},resume(){if(!(!d||x)){d=!1;for(let W of i){if(!W.resume)continue;W.resume=!1;let C=W.el.play();C&&typeof C.catch=="function"&&C.catch(()=>{})}}}};return H}var wp=new Set(["play","stinger","duck","stopv","note"]);async function gs(t,e){let n=globalThis.OfflineAudioContext;if(typeof n!="function")throw new Error("renderAudioTrace: no OfflineAudioContext (browser only)");let r=e.sampleRate??44100,a=e.from??0,o=Math.max(.05,e.seconds),s=Math.ceil(o*r),i=new n(e.channels??2,s,r),l=vs({context:i,manifest:e.manifestUrl?void 0:e.manifest??{},manifestUrl:e.manifestUrl||void 0,storageKey:null,seed:e.seed,pauseWhenHidden:!1});if(e.volumes)for(let[p,h]of Object.entries(e.volumes))l.setVolume(p,h);await l.unlock(),await l.preloadAsync();let c=128/r,f=new Map;for(let p of t){let h=p.t-a;if(h<0){if(wp.has(p.op)&&h<-.25)continue;h=0}if(h>=o)continue;let M=Math.floor(h/c+1e-6),y=f.get(M);y||(y=[],f.set(M,y)),y.push(p)}let u=Math.max(c,e.tickEvery??.1);for(let p=u;p<o;p+=u){let h=Math.floor(p/c+1e-6);f.has(h)||f.set(h,[])}let d=new Map,m=new Map,x=p=>{let h=p.id;switch(p.op){case"play":{let M=l.play(h,p.o);M&&p.h!==void 0&&m.set(p.h,M);break}case"stopv":l.stop(m.get(p.h)??0,p.a);break;case"loop":d.set(p.h,l.loop(h,p.o));break;case"hstop":d.get(p.h)?.stop(p.a);break;case"hgain":d.get(p.h)?.setGain(p.a,p.b);break;case"hpos":d.get(p.h)?.setPosition(p.a,p.b);break;case"music":h===null?l.stopMusic(p.a):l.playMusic(h,{fade:p.a});break;case"amb":l.playAmbience(h,{fade:p.a});break;case"scene":l.setScene(h,{fade:p.a});break;case"stinger":l.stinger(h,p.o);break;case"note":l.note(h,p.a,p.o);break;case"duck":l.duck(p.a,p.b,p.c,p.d);break;case"lowpass":l.setLowpass(p.a,p.b);break;case"volume":l.setVolume(h,p.a);break;case"muted":l.setMuted(p.a);break;case"listener":l.setListener(p.a,p.b);break;default:break}},F=async()=>{for(let p=0;p<200&&l.stats().queued>0;p++)await new Promise(h=>setTimeout(h,10))},b=[...f.keys()].sort((p,h)=>p-h),w=f.get(0);if(w){for(let p of w)x(p);l.update(),await F()}for(let p of b){if(p===0)continue;let h=f.get(p);i.suspend(p*c).then(async()=>{for(let M of h)x(M);l.update(),await F(),i.resume()})}let E=await i.startRendering();return l.dispose(),E}async function wl(t,e){let n=e.sampleRate??44100,r=e.from??0,a=Math.max(.05,e.seconds),o=Math.max(0,e.pre??2),s=t.loop>0?a/t.loop:0,i=s>0&&Math.abs(s-Math.round(s))<1e-6,l=i?Math.min(e.xfade??.5,a/4):0,c=r-o,f=r+a+l,u=t.events(c,f,c),d=await gs(u,{from:0,seconds:f-c,sampleRate:n,manifest:e.manifest,manifestUrl:e.manifestUrl,volumes:e.volumes,seed:e.seed}),m=Math.round(o*n),x=Math.round(a*n),F=Math.round(l*n),b=[];for(let E=0;E<d.numberOfChannels;E++){let p=d.getChannelData(E),h=new Float32Array(x);h.set(p.subarray(m,m+x));for(let M=0;M<F;M++){let y=M/F;h[M]=p[m+M]*y+p[m+x+M]*(1-y)}b.push(h)}return{buffer:{sampleRate:n,numberOfChannels:b.length,length:x,getChannelData:E=>b[E]},seamless:i,xfade:l,events:u.length}}function bs(t){let e=t.numberOfChannels,n=t.length,r=t.sampleRate,a=44+n*e*2,o=new Uint8Array(a),s=new DataView(o.buffer),i=(f,u)=>{for(let d=0;d<u.length;d++)o[f+d]=u.charCodeAt(d)};i(0,"RIFF"),s.setUint32(4,a-8,!0),i(8,"WAVE"),i(12,"fmt "),s.setUint32(16,16,!0),s.setUint16(20,1,!0),s.setUint16(22,e,!0),s.setUint32(24,r,!0),s.setUint32(28,r*e*2,!0),s.setUint16(32,e*2,!0),s.setUint16(34,16,!0),i(36,"data"),s.setUint32(40,n*e*2,!0);let l=[];for(let f=0;f<e;f++)l.push(t.getChannelData(f));let c=44;for(let f=0;f<n;f++)for(let u=0;u<e;u++){let d=Math.max(-1,Math.min(1,l[u][f]));s.setInt16(c,d<0?Math.round(d*32768):Math.round(d*32767),!0),c+=2}return o}function _s(t){let e=0,n=0,r=0;for(let a=0;a<t.numberOfChannels;a++){let o=t.getChannelData(a);for(let s=0;s<o.length;s++){let i=Math.abs(o[s]);i>e&&(e=i),n+=i*i,r++}}return{peakDb:e>0?20*Math.log10(e):-1/0,rmsDb:n>0?10*Math.log10(n/r):-1/0}}var $S=1/60;var gl=Object.freeze(["master","music","ambience","sfx","ui"]),gp=Object.freeze({master:1,music:.8,ambience:.8,sfx:1,ui:.9}),As=24,bp=6,ks=8,_p=12,vp=.5,Ap=340,bl=150,ch=780,Mi=Object.freeze({off:2e4,pause:900,underwater:520}),kp=Object.freeze({music:2,ambience:2}),Tp=16,fh=.15,Sp=8,uh=2,Ep=Object.freeze(["jump","land","land_*","step*","hit","hit_*","hurt","pickup","ui_*"]),zp=()=>({music:{},ambience:{},sfx:{},scenes:{}}),hh=Object.freeze({id:"",playing:!1,pending:!1,stop(){},setPosition(){},setGain(){}}),dh=32,Fp=Object.freeze(["x","y","gain","pitch","pan","delay","bus","fadeIn","fade","duck","len"]);function vs(t={}){let e=typeof window<"u"?window:null,n=!!t.context,r=e?e.AudioContext||e.webkitAudioContext:void 0,a=e&&e.location?e.location.search:"",o=!n&&/[?&]mute=1(&|$)/.test(a)||t.muted===!0,s=(n||!!r)&&!o,i=s&&!n&&t.stream!==!1&&!/[?&]audiostream=0(&|$)/.test(a)&&!!e&&typeof e.Audio=="function"&&!!r&&typeof r.prototype.createMediaElementSource=="function",l=t.storageKey===void 0?"pixelcore.audio":t.storageKey,c=new Map,f=new Int16Array(ks+1);for(let[g,T]of Object.entries(t.voiceBudgets??{})){if(c.size>=ks)break;c.set(g,c.size+1),f[c.size]=Math.max(1,T|0)}let u=new Int16Array(ks+1),d=new Array(ks+1).fill(null),m=_r(t.seed===void 0?658704:t.seed),x=(t.sfxCapMB===void 0?Tp:t.sfxCapMB)*1048576,F=Object.assign({},gp),b=!1;try{if(l&&e&&e.localStorage){let g=JSON.parse(e.localStorage.getItem(l)||"null");if(g&&typeof g=="object"){for(let T of gl)typeof g[T]=="number"&&(F[T]=Math.min(1,Math.max(0,g[T])));b=!!g.muted}}}catch{}let w=t.manifest?ph(t.manifest).manifest:zp(),E="",p=!!t.manifest,h=null,M,y={},R=null,U=null,L=1,$=null,H=!1,W=null,C=0,V=0,et=0,K=t.trace===!0||/[?&]audiotrace=1(&|$)/.test(a),nt=0,X=0,_=[],v=()=>h?h.currentTime:0;function A(g,T,J,lt,ct,mt,$t,Yt){let Qt={t:v(),op:g,id:T};if(J){let Ke={};for(let nn of Fp)J[nn]!==void 0&&(Ke[nn]=J[nn]);Qt.o=Ke}lt!==void 0&&(Qt.h=lt),ct!==void 0&&(Qt.a=ct),mt!==void 0&&(Qt.b=mt),$t!==void 0&&(Qt.c=$t),Yt!==void 0&&(Qt.d=Yt),_.push(Qt)}function I(g,T){return{id:T,playing:!1,pending:!1,stop(J=.12){K&&!nt&&A("hstop",null,null,g,J)},setPosition(J,lt){K&&!nt&&A("hpos",null,null,g,J,lt)},setGain(J,lt=.05){K&&!nt&&A("hgain",null,null,g,J,lt)}}}let Q=new Map,D=[],P=0,Z=0,k=0,z=1,O=5,B=null,at=0,xt=0,At=0,Ft=0,Rt=[],bt=[],it=[];function St(g){return/^([a-z]+:)?\/\//i.test(g)||g.startsWith("/")||g.startsWith("data:")||g.startsWith("mem:")?g:E+g}function rt(g,T){let J=Q.get(g);return J||(J={url:g,kind:T,data:null,buffer:null,fetching:null,decoding:null,failed:!1,used:0,pins:0,bytes:0,core:!1,set:0,hz:0},Q.set(g,J)),J}function Tt(g){if(g.data)return Promise.resolve(g.data);if(g.failed||typeof fetch!="function")return Promise.resolve(null);if(!g.fetching){let T=typeof performance<"u"?performance.now():0;g.fetching=fetch(g.url).then(J=>J.ok?J.arrayBuffer():null).then(J=>(g.fetching=null,!J||J.byteLength===0?(g.failed=!0,null):(T&&(O+=(performance.now()-T-O)*.25),g.data=J,J)),()=>(g.fetching=null,g.failed=!0,null))}return g.fetching}function _t(g=0){if(n)return h;if(M===void 0){M=null;try{let T=e?e.OfflineAudioContext||e.webkitOfflineAudioContext:void 0;T&&s&&(M=new T(1,1,44100))}catch{M=null}}if(g>0&&g!==44100&&M){let T=Mt.get(g);if(T===void 0){T=null;try{T=new M.constructor(1,1,g)}catch{T=null}Mt.set(g,T)}if(T)return T}return M||h}let Mt=new Map;function Nt(g){if(g.used=++et,g.buffer)return Promise.resolve(g.buffer);let T=_t(g.hz);return g.failed||!T?Promise.resolve(null):(g.decoding||(g.decoding=Tt(g).then(J=>J?T.decodeAudioData(J.slice(0)).then(lt=>lt,()=>(g.failed=!0,null)):null).then(J=>(g.decoding=null,J&&(g.buffer=J,g.kind==="sfx"?(g.bytes=J.length*J.numberOfChannels*4,Z+=g.bytes,oe(g)):jt(g.kind)),J))),g.decoding)}function jt(g){if(g==="sfx")return;let T=kp[g];for(;;){let J=0,lt=null;for(let ct of Q.values())ct.kind!==g||!ct.buffer||(J++,ct.pins===0&&(!lt||ct.used<lt.used)&&(lt=ct));if(J<=T||!lt)return;lt.buffer=null}}function oe(g){for(;Z>x;){let T=null,J=!0;for(let lt of Q.values()){if(lt.kind!=="sfx"||!lt.buffer||lt.bytes===0||lt.pins>0||lt.core||lt===g)continue;let ct=lt.set===z;(!T||J&&!ct||ct===J&&lt.used<T.used)&&(T=lt,J=ct)}if(!T)return;T.buffer=null,Z-=T.bytes,T.bytes=0,k++}}function q(){for(;P<3&&D.length;){let g=D.shift(),T=Q.get(g.url);if(!T||T.buffer||T.failed)continue;P++,(g.decode&&T.kind==="sfx"&&_t()?Nt(T):Tt(T)).then(()=>{P--,q()})}}function ut(g,T,J=!0){let lt=rt(g,T);if(lt.buffer||lt.failed||lt.data&&(T!=="sfx"||!J))return;let ct=D.find(mt=>mt.url===g);ct?ct.decode=ct.decode||J:D.push({url:g,decode:J}),q()}let Et=[],pt=[],ft=new Map,wt=0,gt=new Float64Array(dh),Ot=0,Dt=0;function Y(g,T,J,lt){for(let ct=0;ct<J;ct++){let mt=g.createGain(),$t=typeof g.createStereoPanner=="function"?g.createStereoPanner():null;$t?(le(mt,$t),le($t,T)):le(mt,T),lt.push({gain:mt,pan:$t,src:null,id:"",start:0,end:0,gen:0,wait:-1,cat:0})}}function Lt(){let g=h,T=g.createDynamicsCompressor();T.threshold.value=-6,T.knee.value=6,T.ratio.value=12,T.attack.value=.003,T.release.value=.15,le(T,g.destination);for(let J of gl)y[J]=g.createGain();le(y.master,T),$=g.createBiquadFilter(),$.type="lowpass",$.frequency.value=Mi.off,$.Q.value=.7,le($,y.master),le(y.music,$),le(y.ambience,$),le(y.sfx,y.master),le(y.ui,y.master),R=g.createGain(),le(R,y.music),U=g.createGain(),le(U,y.ambience),Y(g,y.sfx,As,Et),Y(g,y.ui,bp,pt),ot(0)}function ot(g){if(!h)return;let T=h.currentTime;for(let J of gl){let lt=J==="master"&&b?0:F[J];g<=0?y[J].gain.value=lt:y[J].gain.setTargetAtTime(lt,T,g)}}function G(){try{l&&e&&e.localStorage&&e.localStorage.setItem(l,JSON.stringify(Object.assign({muted:b},F)))}catch{}}function Vt(){return h||!s||(h=t.context||new r({latencyHint:"interactive"}),Lt()),h}let Jt=()=>!!h&&(n||h.state==="running");function Zt(g){let T=null,J=[],lt=null,ct=null,mt=1.5,$t=0,Yt=null,Qt=Ut=>w[g][Ut],Ke=()=>g==="music"?R:U,nn=Ut=>({loop:Ut.loop!==!1,xfade:Ut.loopXfade||0,duration:Ut.duration,loopStart:Ut.loopStart,loopEnd:Ut.loopEnd,onBlocked:dn});function dn(){i=!1,lt&&(lt.looper.dispose(),lt=null),T&&T.looper.stream&&(T.looper.dispose(),T=null),Yt=null,Ue()}let ha=(Ut,Se)=>{let qe=Q.get(St(Se.file));return i&&!!h&&!(qe&&qe.buffer)&&Ut!==""};function Ue(){if(!Jt()||!p)return;let Ut=h;if(T&&T.id===ct)return;if(!ct){nr(Ut.currentTime,mt);return}let Se=ct,qe=Qt(Se);if(!qe){nr(Ut.currentTime,mt);return}if(Yt===Se)return;Yt=Se;let vr=++$t,Qn=qe.gain===void 0?1:qe.gain;if(ha(Se,qe)){let Be;lt&&lt.id===Se?(Be=lt.looper,lt=null):Be=Ml(Ut,St(qe.file),Ke(),nn(qe)),Be.ready.then(bn=>{if(Yt===Se&&(Yt=null),vr!==$t||ct!==Se||!h){Be.dispose();return}let Gn=h.currentTime,wr=!!T;if(nr(Gn,mt),!bn){Be.dispose();return}Be.start(Gn+.02,Qn,wr?mt:Math.min(mt,.8)),T={id:Se,looper:Be,entry:null}});return}let sn=rt(St(qe.file),g);sn.pins++,Nt(sn).then(Be=>{if(sn.pins--,Yt===Se&&(Yt=null),vr!==$t||ct!==Se||!h)return;let bn=h.currentTime,Gn=!!T;if(nr(bn,mt),!Be)return;let wr=Ms(h,Be,Ke(),nn(qe));sn.pins++,wr.start(bn+.02,Qn,Gn?mt:Math.min(mt,.8)),T={id:Se,looper:wr,entry:sn}})}function nr(Ut,Se){T&&(T.looper.stop(Ut,Se),J.push(T),T=null)}return{get id(){return T?T.id:null},get want(){return ct},get streamed(){return!!T&&T.looper.stream},get elements(){let Ut=lt?lt.looper.elements:0;T&&T.looper.stream&&(Ut+=T.looper.elements);for(let Se of J)Se.looper.stream&&(Ut+=Se.looper.elements);return Ut},get loops(){return T&&T.looper.stream?T.looper.loops:0},set(Ut,Se){ct=Ut,mt=Se,Ue()},apply:Ue,warm(Ut){if(!Ut||!Jt()||T&&T.id===Ut||Yt===Ut||lt&&lt.id===Ut)return;let Se=Qt(Ut);!Se||!ha(Ut,Se)||(lt&&lt.looper.dispose(),lt={id:Ut,looper:Ml(h,St(Se.file),Ke(),nn(Se))})},tick(Ut){T&&T.looper.tick(Ut);for(let Se=J.length-1;Se>=0;Se--){let qe=J[Se];qe.looper.done(Ut)&&(qe.looper.dispose(),qe.entry&&qe.entry.pins--,J.splice(Se,1),jt(g))}},position(Ut){return T?T.looper.position(Ut):0},hold(Ut){T&&(Ut?T.looper.pause():T.looper.resume());for(let Se of J)Ut?Se.looper.pause():Se.looper.resume()},dispose(){T&&T.looper.dispose();for(let Ut of J)Ut.looper.dispose();lt&&lt.looper.dispose(),T=null,lt=null,J.length=0}}}let Kt=Zt("music"),Wt=Zt("ambience"),ae=null,ce=2;function ie(g){let T=ft.get(g);return T||(T={last:-1,variant:-1,urls:null,tokens:1e3,tAt:0,loud:0,loudAt:-1,calls:0,starts:0,limited:0},ft.set(g,T)),T}function _e(g){let T=ie(g);if(T.urls)return T.urls;let J=w.sfx[g];if(!J||!J.files||!J.files.length)return null;if(T.urls=J.files.map(St),J.hz)for(let lt of T.urls)rt(lt,"sfx").hz=J.hz;return T.urls}function me(g){if(w.sfx[g]||!w.aliases)return g;let T=w.aliases[g];return T===void 0?g:T}let We=null;function be(g){if(!We){We=new Map;let J=w.sets;if(J)for(let lt of Object.keys(J)){if(lt==="core"||lt==="common")continue;let ct=ue(J[lt]);for(let mt of ct)We.has(mt)||We.set(mt,ct)}}let T=We.get(g);if(!(!T||t.preloadSfx===!1))for(let J=0;J<T.length;J++)re(T[J],!0,!0)}function ue(g){let T=[];if(!g)return T;let J=Object.keys(w.sfx);for(let lt of g)if(lt.startsWith("set:")){let ct=w.sets&&w.sets[lt.slice(4)];if(ct&&lt!=="set:core"&&lt!=="set:common")for(let mt of ue(ct.filter($t=>!$t.startsWith("set:"))))T.includes(mt)||T.push(mt)}else if(lt.startsWith("category:")){let ct=lt.slice(9);for(let mt of J)w.sfx[mt].category===ct&&!T.includes(mt)&&T.push(mt)}else if(lt.endsWith("*")){let ct=lt.slice(0,-1);for(let mt of J)mt.startsWith(ct)&&!T.includes(mt)&&T.push(mt)}else w.sfx[lt]&&!T.includes(lt)&&T.push(lt);return T}function Xe(){if(!(!s||t.preloadSfx===!1||!p))for(let g of ue(w.sets&&w.sets.core||Ep)){let T=_e(g);if(T)for(let J of T)rt(J,"sfx").core=!0,ut(J,"sfx")}}function wn(g,T){let J=M?44100:h?h.sampleRate:44100,lt=0;for(let ct of Q.values())(ct.core||ct.pins>0)&&(lt+=ct.bytes);for(let ct of g){let mt=_e(ct),$t=w.sfx[ct];if(mt){if(yt($t)){T&&re(ct,!0,!1);continue}for(let Yt=0;Yt<mt.length;Yt++){let Qt=rt(mt[Yt],"sfx");T&&(Qt.set=z),!Qt.core&&(lt+=Qt.bytes||($t.durations&&$t.durations[Yt]?$t.durations[Yt]:1)*($t.hz||J)*4,ut(mt[Yt],"sfx",T&&lt<=x))}}}}function He(g){let T=w.scenes[g];return ue(w.sets&&w.sets.common).concat(ue(T&&T.sfx)).filter((J,lt,ct)=>ct.indexOf(J)===lt)}function kn(g){if(!s||t.preloadSfx===!1||!p)return;z++,wn(He(g),!0);let T=w.sets;if(T)for(let J of Object.keys(T))J!=="core"&&J!=="common"&&wn(ue(T[J]),!1);oe(null)}function Kn(g,T){let J=g-C,lt=T-V;De=J/Ap,De<-1?De=-1:De>1&&(De=1);let ct=Math.sqrt(J*J+lt*lt);if(ct<=bl)Pe=1;else if(ct>=ch)Pe=0;else{let mt=1-(ct-bl)/(ch-bl);Pe=mt*mt}}let De=0,Pe=1;function xn(g,T,J,lt,ct){let mt=null,$t=null,Yt=null,Qt=null,Ke=0;u.fill(0),d.fill(null);for(let nn=0;nn<g.length;nn++){let dn=g[nn];if(dn.end<=lt){mt||(mt=dn);continue}(!Yt||dn.start<Yt.start)&&(Yt=dn),dn.id===T&&(Ke++,(!$t||dn.start<$t.start)&&($t=dn)),dn.cat>0&&dn.id!==""&&(u[dn.cat]++,(!d[dn.cat]||dn.start<d[dn.cat].start)&&(d[dn.cat]=dn),(!Qt||dn.start<Qt.start)&&(Qt=dn))}if(Ke>=J&&$t&&($t.cat>0&&(u[$t.cat]--,d[$t.cat]===$t&&(d[$t.cat]=null)),$t===Qt&&(Qt=null),Fe($t,lt)),ct>0&&u[ct]>=f[ct]&&d[ct]){let nn=d[ct];nn===Qt&&(Qt=null),Fe(nn,lt)}if(!mt&&Yt){let nn=Qt||Yt;if(Fe(nn,lt),nn.src)try{nn.src.stop(lt)}catch{}mt=nn}return mt}function Fe(g,T){if(g.gain.gain.cancelScheduledValues(T),g.gain.gain.setTargetAtTime(0,T,.006),g.src)try{g.src.stop(T+.04)}catch{}g.end=T+.04,g.wait=-1,g.id=""}function Pt(g,T,J,lt){let mt=h.createBufferSource();mt.buffer=T,mt.playbackRate.value=lt,le(mt,g.gain),mt.start(J),g.src=mt,g.end=J+T.duration/lt+.02}let Ae=(g,T)=>{g.length<40&&!g.includes(T)&&g.push(T)},j=new Map,yt=g=>!!g&&g.stream===!0&&i&&!!h;function It(g,T){let J=j.get(g);if(!J){let lt=h,ct=new Audio;ct.preload="auto",ct.preservesPitch=!1,ct.src=St(T.files[0]);let mt=lt.createMediaElementSource(ct),$t=lt.createGain(),Yt=typeof lt.createStereoPanner=="function"?lt.createStereoPanner():null;le(mt,$t),Yt?(le($t,Yt),le(Yt,y.sfx)):le($t,y.sfx),J={el:ct,src:mt,g:$t,pan:Yt},j.set(g,J)}return J}function Bt(g,T,J,lt,ct,mt){let $t=It(g,T);$t.g.gain.cancelScheduledValues(mt),$t.g.gain.setValueAtTime(J,mt),$t.pan&&$t.pan.pan.setValueAtTime(lt,mt);try{$t.el.currentTime=0}catch{}$t.el.playbackRate=ct;let Yt=$t.el.play();Yt&&typeof Yt.catch=="function"&&Yt.catch(Qt=>{if(!Qt||Qt.name==="AbortError")return;T.stream=!1,Xt++;let Ke=ft.get(g);Ke&&(Ke.last=-1,Ke.tokens+=1),Ts.gain=J/(T.gain!==void 0?T.gain:1),Ts.pan=lt,Ts.pitch=ct,ne(g,Ts)})}let Xt=0;function re(g,T,J){let lt=w.sfx[g];if(yt(lt)){T&&Jt()&&It(g,lt);return}let ct=_e(g);if(ct)for(let mt=0;mt<ct.length;mt++)J&&(rt(ct[mt],"sfx").set=z),ut(ct[mt],"sfx",T)}function ne(g,T){let J=++X;K&&!nt&&A("play",g,T,J);let lt=Ct(g,T);return lt&&K&&fe.set(lt,J),lt}let fe=new Map;function Ct(g,T){if(!Jt())return 0;let J=h,lt=J.currentTime;w.sfx[g]===void 0&&(g=me(g));let ct=w.sfx[g],mt=ie(g);mt.calls++;let $t=ct&&ct.cooldown!==void 0?ct.cooldown:.02;if(lt-mt.last<$t)return mt.limited++,wt++,0;let Yt=T&&T.pan!==void 0?T.pan:0,Qt=1;if(T&&T.x!==void 0&&T.y!==void 0&&(Kn(T.x,T.y),Yt=De,Qt=Pe,Qt<=.002))return 0;let Ke=ct&&ct.rate!==void 0?ct.rate:_p;if(Ke>0){let sn=ct&&ct.burst!==void 0?ct.burst:Ke<6?2:3,Be=mt.tokens+(lt-mt.tAt)*Ke;Be>sn&&(Be=sn);let bn=(T&&T.gain!==void 0?T.gain:1)*Qt;if(lt-mt.loudAt>.6&&(mt.loud=0),mt.tokens=Be,mt.tAt=lt,Be<1||Be<2&&bn<mt.loud*vp)return mt.limited++,wt++,0;mt.tokens=Be-1,bn>=mt.loud&&(mt.loud=bn,mt.loudAt=lt)}if(yt(ct)){mt.last=lt,mt.starts++;let sn=(ct.gain!==void 0?ct.gain:1)*(T&&T.gain!==void 0?T.gain:1)*Qt,Be=T&&T.pitch!==void 0?T.pitch:1;return ct.pitchVar&&(Be*=1+(m()*2-1)*ct.pitchVar),sn*=1+(m()*2-1)*(ct.gainVar!==void 0?ct.gainVar:.05),Bt(g,ct,sn,Yt,Be,lt),0}let dn=T&&T.bus==="ui"||ct&&ct.bus==="ui"||(!T||!T.bus)&&g.startsWith("ui_")?pt:Et,ha=ct&&ct.category?c.get(ct.category)??0:0,Ue=xn(dn,g,ct&&ct.max!==void 0?ct.max:3,lt,ha);if(!Ue)return 0;mt.last=lt,mt.starts++;let nr=lt+(T&&T.delay?T.delay:0),Ut=(ct&&ct.gain!==void 0?ct.gain:1)*(T&&T.gain!==void 0?T.gain:1)*Qt,Se=T&&T.pitch!==void 0?T.pitch:1;ct&&ct.pitchVar&&(Se*=1+(m()*2-1)*ct.pitchVar),Ut*=1+(m()*2-1)*(ct&&ct.gainVar!==void 0?ct.gainVar:.05);let qe=null,vr=null,Qn=_e(g);if(Qn){let sn=Qn.length===1?0:Math.floor(m()*Qn.length);Qn.length>1&&sn===mt.variant&&(sn=(sn+1)%Qn.length);let Be=rt(Qn[sn],"sfx");if(Be.buffer)qe=Be.buffer,Be.used=++et;else if(!Be.failed){for(let Gn=0;Gn<Qn.length&&!qe;Gn++){let wr=Q.get(Qn[Gn]);wr&&wr.buffer&&(qe=wr.buffer,wr.used=++et,sn=Gn)}be(g);let bn=Nt(Be);!qe&&!n&&(Be.data||O<60)&&(vr=bn)}mt.variant=sn,ct.gains&&ct.gains[sn]!==void 0&&(Ut*=ct.gains[sn])}else ct||Ae(Rt,g);if(Ue.gen++,Ue.id=g,Ue.start=lt,Ue.wait=-1,Ue.cat=ha,Ue.gain.gain.cancelScheduledValues(lt),Ue.gain.gain.setValueAtTime(Ut,lt),Ue.pan&&Ue.pan.pan.setValueAtTime(Yt,lt),qe)Pt(Ue,qe,nr,Se);else if(vr){let sn=Ue.gen;Ue.src=null,Ue.wait=sn,Ue.end=nr+fh+.05,at++,Ae(bt,g),vr.then(Be=>{if(!h||Ue.wait!==sn||Ue.gen!==sn)return;Ue.wait=-1;let bn=h.currentTime,Gn=bn-lt;Be&&Gn<=fh?(Pt(Ue,Be,Math.max(nr,bn),Se),Gn*1e3>xt&&(xt=Gn*1e3)):Be?(Ft++,Ue.end=bn):(At++,Ae(it,g),Ue.end=bn+xs(h,Ue.gain,g,{pitch:Se,when:Math.max(nr,bn)})+.03)})}else Ue.src=null,At++,Ae(it,g),Ue.end=nr+xs(J,Ue.gain,g,{pitch:Se,when:nr})+.03;return((dn===pt?As:0)+dn.indexOf(Ue)+1)*65536+(Ue.gen&65535)}function Ce(g,T=.03){if(K&&!nt&&g&&A("stopv",null,null,fe.get(g)??0,T),!h||!g)return;let J=Math.floor(g/65536)-1,lt=g&65535,ct=J<As?Et[J]:pt[J-As];if(!ct||(ct.gen&65535)!==lt)return;let mt=h.currentTime;if(!(ct.end<=mt)){if(ct.wait=-1,ct.gain.gain.cancelScheduledValues(mt),ct.gain.gain.setTargetAtTime(0,mt,Math.max(.004,T/4)),ct.src)try{ct.src.stop(mt+T+.02)}catch{}ct.end=mt+T+.02}}let te=[];function cn(g){let T=0;for(let J=0;J<te.length;J++)te[J].id===g&&te[J].playing&&T++;return T>uh?Math.sqrt(uh/T):1}function Le(g,T){if(!g._node||!h)return;let J=0,lt=1;g._pos&&(Kn(g._x,g._y),J=De,lt=Pe);let ct=h.currentTime;g._node.gain.setTargetAtTime(g._base*g._gain*lt*cn(g.id),ct,T),g._pan&&g._pan.pan.setTargetAtTime(J,ct,T)}function Ht(g){for(let T=0;T<te.length;T++)te[T].id===g&&te[T].playing&&Le(te[T],.05)}function kt(g,T){let J=++X;if(K&&!nt&&A("loop",g,T,J),!s)return K?I(J,g):hh;p&&w.sfx[g]===void 0&&(g=me(g));let lt=w.sfx[g],ct=0;for(let $t=0;$t<te.length;$t++)te[$t].id===g&&te[$t].playing&&ct++;if(ct>=(lt&&lt.maxLoops!==void 0?lt.maxLoops:Sp))return K?I(J,g):hh;let mt={id:g,playing:!0,pending:!0,_x:T&&T.x!==void 0?T.x:0,_y:T&&T.y!==void 0?T.y:0,_pos:!!(T&&T.x!==void 0&&T.y!==void 0),_gain:T&&T.gain!==void 0?T.gain:1,_base:1,_pitch:T&&T.pitch!==void 0?T.pitch:1,_fadeIn:T&&T.fadeIn!==void 0?T.fadeIn:.08,_node:null,_pan:null,_looper:null,_synth:null,_stopAt:1/0,_serial:J,stop($t=.12){if(K&&!nt&&A("hstop",null,null,J,$t),!mt.playing)return;if(mt.playing=!1,!h||!mt._node){mt._stopAt=-1;return}let Yt=h.currentTime;mt._looper&&mt._looper.stop(Yt,$t),mt._synth&&mt._synth.stop($t),mt._stopAt=Yt+$t+.1,Ht(mt.id)},setPosition($t,Yt){K&&!nt&&A("hpos",null,null,J,$t,Yt),mt._x=$t,mt._y=Yt,mt._pos=!0,Le(mt,.03)},setGain($t,Yt=.05){K&&!nt&&A("hgain",null,null,J,$t,Yt),mt._gain=$t,Le(mt,Math.max(.005,Yt/3))}};return te.push(mt),Jt()&&xe(mt),mt}function xe(g){let T=h;w.sfx[g.id]===void 0&&(g.id=me(g.id));let J=g.id,lt=w.sfx[J];g.pending=!1,g._base=lt&&lt.gain!==void 0?lt.gain:1;let ct=T.createGain(),mt=typeof T.createStereoPanner=="function"?T.createStereoPanner():null;mt?(le(ct,mt),le(mt,y.sfx)):le(ct,y.sfx),g._node=ct,g._pan=mt,ct.gain.value=0,Le(g,.005),cn(J)<1&&Ht(J);let $t=_e(J),Yt=Qt=>{if(!(!g.playing||!h||!g._node))if(Qt){let Ke=lt&&lt.loopXfade!==void 0?lt.loopXfade:0;g._looper=Ms(h,Qt,g._node,{loop:!0,xfade:Ke,rate:g._pitch}),g._looper.start(h.currentTime+.01,1,g._fadeIn)}else lt||Ae(Rt,J),At++,Ae(it,J),g._synth=ah(h,g._node,J,{gain:1})};if($t){let Qt=rt($t[0],"sfx");Qt.buffer?(Qt.used=++et,Yt(Qt.buffer)):(be(J),Nt(Qt).then(Yt))}else Yt(null)}let Gt=new Map,en=new Map;function gn(g,T){let J=en.get(g);if(!J){let lt=h,ct=new Audio;ct.preload="auto",ct.src=St(T.file);let mt=lt.createMediaElementSource(ct),$t=lt.createGain();le(mt,$t),le($t,y.music),J={el:ct,src:mt,g:$t},en.set(g,J)}return J}function Dn(){if(!(!i||!Jt()||!p))for(let g of Object.keys(w.music)){let T=w.music[g];T.loop===!1&&gn(g,T)}}function Xn(){if(!h)return;let g=h.currentTime;Kt.tick(g),Wt.tick(g);let T=Kt.want,J=T?w.music[T]:void 0,lt=J&&J.duckAmbience!==void 0?J.duckAmbience:1;lt!==L&&U&&(U.gain.cancelScheduledValues(g),U.gain.setTargetAtTime(lt,g,lt<L?.2:.5),L=lt);for(let ct=te.length-1;ct>=0;ct--){let mt=te[ct];mt._looper&&mt._looper.tick(g),g>mt._stopAt&&(mt._looper&&mt._looper.dispose(),mt._node&&mt._node.disconnect(),mt._pan&&mt._pan.disconnect(),mt._node=null,mt._pan=null,mt._looper=null,mt._synth=null,te.splice(ct,1))}for(let ct=hn.length-1;ct>=0;ct--)hn[ct].done(g)&&(hn[ct].dispose(),hn.splice(ct,1))}let hn=[];function yn(){if(!H){H=!0,ve.unlocked=!0,qn(),!n&&!W&&(W=setInterval(Xn,120)),on(),Xe();for(let g=0;g<te.length;g++)te[g].pending&&te[g].playing&&xe(te[g])}}function on(){if(p){if(ae!==null){let g=w.scenes[ae];g&&(Kt.set(g.music||null,ce),Wt.set(g.ambience||null,ce)),ae=null,Dn()}Kt.apply(),Wt.apply()}}function Zn(){let g=Vt();if(!g)return Promise.resolve(!1);if(n)return yn(),Promise.resolve(!0);let T=g;return T.state==="running"?(yn(),Promise.resolve(!0)):T.resume().then(()=>(T.state==="running"&&yn(),T.state==="running"),()=>!1)}let Pn=["pointerdown","keydown","touchend"],La=()=>{Zn()},ua=!1;function Va(){if(!(!e||!s||n||ua)){ua=!0;for(let g of Pn)e.addEventListener(g,La,{capture:!0,passive:!0})}}function qn(){if(!(!e||!ua)){ua=!1;for(let g of Pn)e.removeEventListener(g,La,{capture:!0})}}Va();let er=!1;e&&s&&!n&&t.pauseWhenHidden!==!1&&e.document&&e.document.addEventListener("visibilitychange",()=>{let g=h;!g||!H||(e.document.hidden?g.state==="running"&&(er=!0,Kt.hold(!0),Wt.hold(!0),g.suspend()):er&&(er=!1,g.resume(),Kt.hold(!1),Wt.hold(!1)))});function Ie(){p=!0,ft.clear(),We=null,Xe(),B!==null&&kn(B),H&&on()}let ye;if(t.manifest)E=t.manifestUrl?t.manifestUrl.replace(/[^/]*$/,""):"",ye=Promise.resolve();else if(!s||typeof fetch!="function"||!t.manifestUrl)p=!0,ye=Promise.resolve();else{let g=t.manifestUrl;E=g.replace(/[^/]*$/,""),ye=fetch(g).then(T=>T.ok?T.json():null).then(T=>{T&&typeof T=="object"&&(w=ph(T).manifest,ve.manifest=w)},()=>{}).then(Ie)}let ve={enabled:s,unlocked:!1,ready:ye,manifest:w,manifestUrl:t.manifestUrl??"",seed:t.seed===void 0?658704:t.seed,get context(){return h},unlock:Zn,trace(g=!0){K=!!g,g&&(_=[])},get tracing(){return K},traceEvents(){return _},setClock(g){v=g},async preloadAsync(g){if(!s)return;await ye;let T=g?ue(g):Object.keys(w.sfx),J=[];for(let lt of T){let ct=_e(lt);if(ct)for(let mt of ct)J.push(Nt(rt(mt,"sfx")))}await Promise.all(J)},update:Xn,setVolume(g,T){K&&!nt&&A("volume",g,null,void 0,T),g in F&&(F[g]=Math.min(1,Math.max(0,T)),ot(.02),G())},getVolume(g){return F[g]===void 0?0:F[g]},setMuted(g){K&&!nt&&A("muted",null,null,void 0,!!g),b=!!g,ot(.02),G()},get muted(){return b||!s},setListener(g,T){if(!(g===C&&T===V)){K&&!nt&&A("listener",null,null,void 0,g,T),C=g,V=T;for(let J=0;J<te.length;J++)te[J]._pos&&te[J].playing&&Le(te[J],.04)}},play:ne,stop:Ce,loop:kt,sfxLoop(g){if(!g||typeof g.id!="string")return null;let T=g.key===void 0?g.id:String(g.key),J=Gt.get(T);if(g.on===!1)return J&&(J.stop(g.fade===void 0?.15:g.fade),Gt.delete(T)),null;if(J&&J.playing&&(J.id===g.id||J.id===me(g.id)))return g.x!==void 0&&g.y!==void 0&&J.setPosition(g.x,g.y),g.gain!==void 0&&J.setGain(g.gain),J;J&&(J.stop(.1),Gt.delete(T));let lt=kt(g.id,g);return lt.playing&&Gt.set(T,lt),lt},sfxLoopOn(g){let T=Gt.get(String(g));return!!T&&T.playing},stopLoops(g=.1){for(let T of Gt.values())T.stop(g);Gt.clear()},ui(g,T=1){return mh.gain=T,ne(g,mh)},playMusic(g,T){let J=T&&T.fade!==void 0?T.fade:1.5;K&&!nt&&A("music",g,null,void 0,J),Kt.set(g,J)},stopMusic(g=1.5){K&&!nt&&A("music",null,null,void 0,g),Kt.set(null,g)},playAmbience(g,T){let J=T&&T.fade!==void 0?T.fade:2;K&&!nt&&A("amb",g,null,void 0,J),Wt.set(g,J)},setScene(g,T){ce=T&&T.fade!==void 0?T.fade:2,K&&!nt&&A("scene",g,null,void 0,ce),ae=g,B!==g&&(B=g,kn(g)),ve.preloadScene(g),Jt()&&on()},preloadScene(g){if(!s||!p)return;let T=w.scenes[g];T&&(i?(Kt.warm(T.music),Wt.warm(T.ambience)):(T.music&&w.music[T.music]&&ut(St(w.music[T.music].file),"music"),T.ambience&&w.ambience[T.ambience]&&ut(St(w.ambience[T.ambience].file),"ambience")),g!==B&&t.preloadSfx!==!1&&wn(He(g),!1))},preload(g){if(!(!s||!p))for(let T of ue(g))re(T,!0,!0)},stinger(g,T){if(K&&!nt&&A("stinger",g,T),!!Jt()){nt++;try{ve._stinger(g,T)}finally{nt--}}},_stinger(g,T){let J=h;!w.music[g]&&w.aliases&&w.aliases[g]&&(g=w.aliases[g]);let lt=w.music[g],ct=T&&T.duck!==void 0?T.duck:.3,mt=(T&&T.gain!==void 0?T.gain:1)*(lt&&lt.gain!==void 0?lt.gain:1);if(!lt){ve.duck(ct,.8),ne(g,Lp);return}let $t=()=>{let Qt=rt(St(lt.file),"sfx");Nt(Qt).then(Ke=>{if(!h)return;if(!Ke){ve.duck(ct,.8),xs(J,y.music,"pickup",{gain:mt});return}let nn=Ms(h,Ke,y.music,{loop:!1});nn.start(h.currentTime+.01,mt,0),hn.push(nn),ve.duck(ct,Math.max(.3,Ke.duration-.6))})},Yt=Q.get(St(lt.file));if(i&&!(Yt&&Yt.buffer)){let Qt=gn(g,lt);Qt.g.gain.cancelScheduledValues(J.currentTime),Qt.g.gain.setValueAtTime(mt,J.currentTime);try{Qt.el.currentTime=0}catch{}let Ke=Qt.el.play();Ke&&typeof Ke.catch=="function"&&Ke.catch(nn=>{!nn||nn.name==="AbortError"||(nn.name==="NotAllowedError"&&(i=!1),$t())}),ve.duck(ct,Math.max(.3,(lt.duration||3)-.6));return}$t()},duck(g=.35,T=1,J=.08,lt=.9){if(K&&!nt&&A("duck",null,null,void 0,g,T,J,lt),!h||!R)return;let ct=h.currentTime,mt=R.gain;mt.cancelScheduledValues(ct),mt.setTargetAtTime(g,ct,J/3),mt.setTargetAtTime(1,ct+J+T,lt/3)},setLowpass(g,T=.25){if(K&&!nt&&A("lowpass",null,null,void 0,g,T),!h||!$)return;let J=typeof g=="number"?g:g===!0?Mi.pause:g===!1?Mi.off:Mi[g]||Mi.off,lt=h.currentTime;$.frequency.cancelScheduledValues(lt),$.frequency.setTargetAtTime(J,lt,Math.max(.005,T/3)),$.Q.setTargetAtTime(g==="underwater"?1.6:.7,lt,.05)},registerBuffer(g,T,J="sfx"){let lt=rt(St(g),J);lt.buffer=T,lt.failed=!1,lt.pins++},stats(){let g=0,T=0,J=0,lt=0,ct=0;for(let Qt of Q.values())Qt.buffer&&(g++,J+=Qt.buffer.length*Qt.buffer.numberOfChannels*4,Qt.core&&(lt+=Qt.bytes)),Qt.data&&(ct+=Qt.data.byteLength),Qt.failed&&T++;let mt=h?h.currentTime:0,$t=0;for(let Qt of Et)Qt.end>mt&&$t++;for(let Qt of pt)Qt.end>mt&&$t++;let Yt=Qt=>Math.round(Qt/1048576*10)/10;return{enabled:s,unlocked:H,state:h?h.state:"none",time:mt,music:Kt.id,musicWanted:Kt.want,ambience:Wt.id,ambienceWanted:Wt.want,musicPos:Kt.position(mt),voices:$t,loops:te.length,files:Q.size,decoded:g,failed:T,queued:D.length+P,decodedMB:Yt(J),sfxIds:Object.keys(w.sfx).length,musicIds:Object.keys(w.music).length,sfxMB:Yt(Z),capMB:Yt(x),coreMB:Yt(lt),compressedMB:Yt(ct),evictions:k,streaming:i,musicStreamed:Kt.streamed,ambienceStreamed:Wt.streamed,streams:Kt.elements+Wt.elements+en.size+j.size,musicLoops:Kt.loops,sfxStreams:j.size,streamFallbacks:Xt,decks:h?lh(h).made:0,scene:B,ambienceDuck:L,deferred:at,lateMaxMs:Math.round(xt*10)/10,lateIds:bt.slice(),dropped:Ft,fallbacks:At,fallbackIds:it.slice(),missing:Rt.slice(),limited:wt,notesPlayed:Ot,notesDropped:Dt}},note(g,T,J){if(K&&!nt&&A("note",g,J,void 0,T),!Jt())return 0;let lt=h,ct=lt.currentTime+(J&&J.delay?Math.max(0,J.delay):0),mt=-1;for(let Yt=0;Yt<dh;Yt++)if(gt[Yt]<=ct){mt=Yt;break}if(mt<0)return Dt++,0;let $t=sh(lt,R??y.music,g,T===0?0:ih(T),{len:J&&J.len,gain:J&&J.gain!==void 0?J.gain:1,when:ct});return gt[mt]=ct+$t,Ot++,$t},idStats(g){let T=ft.get(g);return T?{calls:T.calls,starts:T.starts,limited:T.limited}:{calls:0,starts:0,limited:0}},dispose(){W&&(clearInterval(W),W=null),qn(),Kt.dispose(),Wt.dispose();for(let g of en.values()){g.el.pause(),g.el.removeAttribute("src");try{g.el.load()}catch{}g.src.disconnect(),g.g.disconnect()}for(let g of j.values()){g.el.pause(),g.el.removeAttribute("src");try{g.el.load()}catch{}g.src.disconnect(),g.g.disconnect(),g.pan&&g.pan.disconnect()}if(en.clear(),j.clear(),Gt.clear(),h&&!n){let g=h;g.state!=="closed"&&g.close()}h=null}};return t.manifest&&Xe(),ve}var mh={bus:"ui",gain:1},Lp={gain:1},Ts={gain:1,pan:0,pitch:1};function ph(t){let e=[],n=[],r={music:{},ambience:{},sfx:{},scenes:{}};if(!t||typeof t!="object")return e.push("manifest is not an object"),{manifest:r,errors:e,warnings:n};let a=i=>typeof i=="number"&&Number.isFinite(i);for(let i of["music","ambience"]){let l=t[i]||{};for(let c of Object.keys(l)){let f=l[c];if(!f||typeof f.file!="string"||!f.file){e.push(`${i}.${c}: needs a "file"`);continue}for(let u of["duration","loopXfade","loopStart","loopEnd","gain","duckAmbience"])f[u]!==void 0&&!a(f[u])&&e.push(`${i}.${c}.${u}: not a number`);a(f.loopStart)&&a(f.loopEnd)&&f.loopEnd<=f.loopStart&&e.push(`${i}.${c}: loopEnd <= loopStart`),r[i][c]={...f}}}let o=t.sfx||{};for(let i of Object.keys(o)){let l=o[i];if(!l||!Array.isArray(l.files)||!l.files.length||!l.files.every(c=>typeof c=="string"&&c)){e.push(`sfx.${i}: needs "files": [non-empty strings]`);continue}for(let c of["gain","pitchVar","gainVar","max","cooldown","rate","burst","maxLoops","loopXfade","hz"])l[c]!==void 0&&!a(l[c])&&e.push(`sfx.${i}.${c}: not a number`);l.gains!==void 0&&(!Array.isArray(l.gains)||l.gains.length!==l.files.length)&&n.push(`sfx.${i}.gains: length differs from files`),r.sfx[i]={...l}}if(t.sets&&typeof t.sets=="object"){let i={};for(let l of Object.keys(t.sets)){let c=t.sets[l];if(!Array.isArray(c)){e.push(`sets.${l}: not a list`);continue}i[l]=c.filter(f=>typeof f=="string");for(let f of i[l])xh(r,f,t.sets)||n.push(`sets.${l}: "${f}" matches no sfx`)}r.sets=i}let s=t.scenes||{};for(let i of Object.keys(s)){let l=s[i]||{};l.music&&!r.music[l.music]&&n.push(`scenes.${i}.music: no music "${l.music}"`),l.ambience&&!r.ambience[l.ambience]&&n.push(`scenes.${i}.ambience: no ambience "${l.ambience}"`);let c=Array.isArray(l.sfx)?l.sfx.filter(f=>typeof f=="string"):[];for(let f of c)xh(r,f,t.sets)||n.push(`scenes.${i}.sfx: "${f}" matches no sfx`);r.scenes[i]={music:l.music,ambience:l.ambience,sfx:c}}if(t.aliases&&typeof t.aliases=="object"){let i={};for(let l of Object.keys(t.aliases)){let c=t.aliases[l];if(typeof c!="string"||!r.sfx[c]){n.push(`aliases.${l}: no sfx "${c}"`);continue}i[l]=c}r.aliases=i}return t.meta&&typeof t.meta=="object"&&(r.meta={...t.meta}),{manifest:r,errors:e,warnings:n}}function xh(t,e,n){let r=Object.keys(t.sfx);if(e.startsWith("set:"))return!!(n&&n[e.slice(4)]);if(e.startsWith("category:")){let a=e.slice(9);return r.some(o=>t.sfx[o].category===a)}if(e.endsWith("*")){let a=e.slice(0,-1);return r.some(o=>o.startsWith(a))}return!!t.sfx[e]}ee();var Ss=1<<20,za=t=>Math.round(t*10)/10;function wi(t,e=0,n=new Set){if(t===null||typeof t!="object")return typeof t=="function"?void 0:typeof t=="number"&&!Number.isFinite(t)?String(t):t;if(n.has(t)||e>6)return"[\u2026]";if(n.add(t),ArrayBuffer.isView(t))return Array.from(t).slice(0,256);if(Array.isArray(t))return t.slice(0,256).map(a=>wi(a,e+1,n));let r={};for(let a of Object.keys(t)){let o=wi(t[a],e+1,n);o!==void 0&&(r[a]=o)}return r}function yh(t,e={}){let n=e.target??globalThis,r=e.name??"__px",a=null,o=()=>{let l=t.stack||[];for(let c=l.length-1;c>=0;c--)if(l[c].scene&&l[c].scene.score)return l[c].scene.score;return null},s=()=>({frame:t.loop.frame,tick:t.tick,sceneTick:t.sceneTick,scene:t.sceneName,fps:Math.round(t.fps*10)/10,paused:t.loop.paused}),i={get ready(){return!!t.ready},set ready(l){t.ready=l},stats(){return{...t.renderer&&t.renderer.stats?t.renderer.stats:{},...s(),enterMs:za(t.enterMs||0),bake:t.bake?{totalMs:za(t.bake.totalMs),msPerScreen:za(t.bake.msPerScreen)}:null}},state(){let l=t.scene,c=t.camera,f={...s(),time:t.renderer&&Number.isFinite(t.renderer.time)?t.renderer.time:t.tick/60,cam:c?{x:c.x,y:c.y}:null};return l&&typeof l.inspect=="function"&&Object.assign(f,wi(l.inspect(t))),f},boxes(){let l=t.scene,c=t.camera||{x:0,y:0};return!l||typeof l.boxes!="function"?[]:(l.boxes(t)||[]).map(f=>({name:String(f.name),x:+f.x,y:+f.y,w:+f.w,h:+f.h,vx:Math.round(+f.x-Math.floor(c.x)),vy:Math.round(+f.y-Math.floor(c.y)),...f.role?{role:String(f.role)}:null,...f.state?{state:String(f.state)}:null}))},figures(){let l=t.renderer;if(!l||typeof l.capture!="function")return null;let c=-1/0,f=[];for(let x of pi())mi(x.name)&&x.t>c&&(c=x.t);for(let x of pi())mi(x.name)&&x.t===c&&f.push(x.name);if(!f.length)return null;t.loop.step(0);let u=t.camera||{x:0,y:0},d=t.scene,m={};if(d&&typeof d.boxes=="function")for(let x of d.boxes(t)||[])x&&x.role&&(m[String(x.name)]=String(x.role));return wi(Hu(l.capture("final"),{camX:u.x,camY:u.y,names:f,roles:m}))},bake(){return t.bake?{...t.bake,totalMs:za(t.bake.totalMs),msPerScreen:za(t.bake.msPerScreen),enterMs:za(t.enterMs||0),stages:t.bake.stages.map(l=>({name:l.name,ms:za(l.ms)}))}:t.enterMs?{scene:t.sceneName,enterMs:za(t.enterMs),stages:[],totalMs:0,msPerScreen:0,warnings:[]}:null},step(l=1){return t.loop.pause(!0),typeof t.releaseTime=="function"?t.releaseTime():t.timeOverride=null,t.loop.step(Math.max(0,l|0)),s()},pause(l=!0){return!l&&typeof t.releaseTime=="function"&&t.releaseTime(),t.loop.pause(!!l),t.loop.paused},async time(l){return await t.seek(Number(l)||0),s()},set(l){let c={};for(let u of Object.keys(l||{})){let d=l[u];u==="cam"?typeof t.setCam=="function"?t.setCam(d):t.camOverride=d&&Number.isFinite(d.x)&&Number.isFinite(d.y)?{x:+d.x,y:+d.y}:null:u==="hud"?t.hud=!!d:u==="view"&&t.renderer?t.renderer.debugView=String(d):u==="env"&&t.renderer&&t.renderer.patchEnvironment?t.renderer.patchEnvironment(d):c[u]=d}if(Object.keys(c).length){Object.assign(t.extras,c);let u=t.scene;u&&typeof u.set=="function"&&u.set(c,t)}t.loop.paused&&t.loop.step(0);let f=t.camOverride?{x:t.camOverride.x,y:t.camOverride.y}:t.camName&&t.camera?{x:t.camera.x,y:t.camera.y}:null;return t.camName?{...s(),cam:f,camName:t.camName}:{...s(),cam:f}},capture(l="final",c=1){let f=t.renderer;return!f||typeof f.captureDataURL!="function"?null:(t.loop.step(0),f.captureDataURL(l,c))},layers(){return t.layers.map(l=>({name:l.name,z:l.z,parallax:l.parallax}))},lights(){let l=t.renderer,c=l&&typeof l.frameLights=="function"?l.frameLights():null;return Array.isArray(c)?c:[]},env(){let l=t.renderer?t.renderer.environment:null;return!l||typeof l!="object"?null:wi({palette:typeof l.palette=="string"?l.palette:null,litClamp:l.litClamp,emissiveGain:l.emissiveGain,lights:l.lights,bloom:l.bloom,grade:l.grade})},get input(){return t.input.script},audio:{events(){let l=t.audio;return l&&typeof l.traceEvents=="function"?l.traceEvents().slice():[]},score(){let l=o();return l?{loop:l.loop,beds:(l.beds||[]).map(c=>c.id),hits:l.hits??0}:null},async render(l){let c=t.audio;if(!c||typeof c.traceEvents!="function")return null;let f={};for(let m of["master","music","ambience","sfx","ui"])f[m]=c.getVolume(m);if(l.score){let m=o();if(!m)return{error:"the scene has no score (give it score: createScore({ \u2026 }), sound.md \xA79)"};let x=await wl(m,{from:l.from??0,seconds:l.seconds,manifest:c.manifest,manifestUrl:c.manifestUrl,volumes:f,seed:c.seed});return a=bs(x.buffer),{bytes:a.length,chunks:Math.ceil(a.length/Ss),sampleRate:x.buffer.sampleRate,channels:x.buffer.numberOfChannels,events:x.events,seamless:x.seamless,xfade:x.xfade,loop:m.loop,..._s(x.buffer)}}let u=c.traceEvents(),d=await gs(u,{from:l.from??0,seconds:l.seconds,manifest:c.manifest,manifestUrl:c.manifestUrl,volumes:f,seed:c.seed});return a=bs(d),{bytes:a.length,chunks:Math.ceil(a.length/Ss),sampleRate:d.sampleRate,channels:d.numberOfChannels,events:u.length,..._s(d)}},chunk(l){if(!a)return"";let c=a.subarray(l*Ss,Math.min(a.length,(l+1)*Ss)),f="";for(let u=0;u<c.length;u+=32768)f+=String.fromCharCode.apply(null,c.subarray(u,u+32768));return btoa(f)}},get renderer(){return t.renderer},get app(){return t}};try{n[r]=i}catch{}return i}var l6=new Float32Array(2);ee();function Rp(){let t,e=function(){};return t=new Proxy(e,{get(n,r){if(r===Symbol.toPrimitive)return a=>a==="string"?"":0;if(r!=="then")return r==="length"?0:t},apply(){return t},set(){return!0}}),t}function Mh(t=Ln().w,e=Ln().h){let n=Rp(),r=[],a={headless:!0,width:t,height:e,time:0,camera:{x:0,y:0},stats:{drawCalls:0,lights:0},lightPending:!1,skyPending:!1,layersPending:!1,contextLost:!1,debugView:"final",layers:[],env:null,batch:n,fx:n,ui:n,begin(o,s){a.camera.x=o?o.x:0,a.camera.y=o?o.y:0,s!==void 0&&(a.time=s),r.length=0},end(){},setLayers(o){a.layers=o},setEnvironment(o){a.env=o},get environment(){return a.env},preloadPalette(){},addLight(o){o&&r.length<64&&r.push(o)},frameLights(){return r.map(o=>({name:typeof o.name=="string"?o.name:"",x:o.x,y:o.y,radius:o.radius,kind:typeof o.kind=="string"?o.kind:"pool",intensity:o.intensity??1,color:o.color?[o.color[0],o.color[1],o.color[2]]:[1,1,1]}))},finishLight(){},finishSky(){},settle(){},capture(){return null},captureDataURL(){return null},setScreenShake(){},clientToView(o,s){return{x:o,y:s}},dispose(){}};return new Proxy(a,{get(o,s){return s in o?o[s]:n}})}function _l(t=""){let e={},n=t.startsWith("?")?t.slice(1):t;for(let s of n.split("&")){if(!s)continue;let i=s.indexOf("="),l=decodeURIComponent(i<0?s:s.slice(0,i));e[l]=i<0?"1":decodeURIComponent(s.slice(i+1).replace(/\+/g," "))}let r={raw:e},a=s=>{let i=Number(e[s]);return e[s]!==void 0&&Number.isFinite(i)?i:void 0},o=s=>e[s]!==void 0&&e[s]!=="0"&&e[s]!=="false";if(a("seed")!==void 0&&(r.seed=a("seed")>>>0),e.paused!==void 0&&(r.paused=o("paused")),a("t")!==void 0&&(r.t=a("t")),e.cam){let[s,i]=e.cam.split(",").map(Number);e.cam.includes(",")&&Number.isFinite(s)&&Number.isFinite(i)?r.cam={x:s,y:i}:r.camName=e.cam}if(e.view&&(r.view=e.view),e.nohud!==void 0&&(r.nohud=o("nohud")),(e.q==="high"||e.q==="med"||e.q==="low"||e.q==="auto")&&(r.q=e.q),e.nopasses&&(r.nopasses=e.nopasses),(o("nofx")||e.nopasses!==void 0&&e.nopasses.split(",").map(s=>s.trim()).includes("fx"))&&(r.nofx=!0),o("noair")&&(r.noair=!0),o("baketime")&&(r.baketime=!0),e.mute!==void 0&&(r.mute=o("mute")),a("scale")!==void 0&&(r.scale=a("scale")),e.env)try{let s=JSON.parse(e.env);s&&typeof s=="object"&&!Array.isArray(s)?r.env=s:r.envError="not a JSON object"}catch(s){r.envError=String(s.message||s)}return r}function Ip(t,e,n){let a=(typeof t=="string"?_l(t).raw:t&&typeof t.raw=="object"&&t.raw!==null?t.raw:t||{})[e];if(a===void 0)return n;if(typeof n=="number"){let o=Number(a);return a.trim()!==""&&Number.isFinite(o)?o:n}return typeof n=="boolean"?!(a==="0"||a==="false"||a==="off"||a==="no"):a}function wh(t,e){let n=e??(typeof location<"u"?location.search:""),r=_l(n);return r.env?gi(t,r.env):t}function gi(t,e){if(!e)return t;let n={...t};for(let r of Object.keys(e)){let a=e[r],o=n[r];n[r]=a&&typeof a=="object"&&!Array.isArray(a)&&o&&typeof o=="object"&&!Array.isArray(o)?gi(o,a):a}return n}async function gh(t){let e=globalThis,n=typeof t.params=="object"?t.params:_l(t.params??(e.location?String(e.location.search):"")),r=Ul(),a=t.renderer&&typeof t.renderer=="object"&&t.renderer.width>0&&t.renderer.height>0?t.renderer:null,o=t.width??(a?a.width:r.w),s=t.height??(a?a.height:r.h);Ii(o,s,t.unit??(r.w===o&&r.h===s?r.k:void 0));let i=null;if(t.renderer&&typeof t.renderer=="object")i=t.renderer;else if(e.__PX_NODE_RUN__)i=Mh(o,s);else if(t.canvas||typeof t.renderer=="function"){let d={width:o,height:s,...t.rendererOptions??{}};n.q&&n.q!=="auto"&&(d.quality=n.q),n.nopasses&&(d.nopasses=n.nopasses),n.scale&&(d.scale=n.scale),i=(typeof t.renderer=="function"?t.renderer:(await Promise.resolve().then(()=>(X0(),nu))).createRenderer)(t.canvas,d),n.q==="auto"&&typeof i.setAutoQuality=="function"&&i.setAutoQuality(!0)}i&&n.view&&(i.debugView=n.view),i&&n.noair&&i.fx&&(i.fx.skipAir=!0);let l={base:null,patch:n.env??null};if(n.envError&&e.console&&e.console.error(`pixelcore: env= URL parameter ignored (${n.envError})`),i&&typeof i.setEnvironment=="function"){let d=i.setEnvironment.bind(i);i.setEnvironment=(m,...x)=>(l.base=m,d(gi(m,l.patch),...x)),i.patchEnvironment=m=>(l.patch=m?gi(l.patch??{},m):null,l.base&&d(gi(l.base,l.patch)),l.patch)}let c=t.input&&typeof t.input.update=="function"?t.input:Wl(t.input??{}),f=null;t.audio&&typeof t.audio.play=="function"?f=t.audio:t.audio&&(f=vs({...t.audio,muted:n.mute===!0||t.audio.muted===!0}));let u=Op(t,n,i,c,f,o,s);return t.canvas&&i&&typeof i.clientToView=="function"&&c.pointer&&t.pointer!==!1&&c.pointer.attach(t.canvas,(d,m)=>i.clientToView(d,m)),f&&typeof f.setClock=="function"&&f.setClock(()=>u.tick*jr),t.pageContract!==!1&&(typeof e.window<"u"||t.pageContract===!0)&&yh(u),await u.enterInitial(),u}function Op(t,e,n,r,a,o,s){let i=globalThis,l=()=>typeof performance<"u"?performance.now():Date.now(),c=(e.seed??t.seed??1)>>>0,f=Gl(),u=[],d={x:0,y:0},m={x:0,y:0};function x(v){for(let A=u.length-1;A>=0;A--){let I=u[A].scene.cameras,Q=I?I[v]:void 0;if(Q!==void 0)return typeof Q=="function"&&(Q=Q(_)),Q?(Array.isArray(Q)?(m.x=+Q[0],m.y=+Q[1]):Number.isFinite(Q.cx)&&Number.isFinite(Q.cy)?(m.x=Q.cx-o/2,m.y=Q.cy-s/2):(m.x=+Q.x,m.y=+Q.y),Number.isFinite(m.x)&&Number.isFinite(m.y)?m:null):null}return null}let F=0,b=0,w=0,E=0,p=null,h=0,M=0;function y(v,A){let I=t.scenes[v];if(!I)throw new Error(`app: no scene "${v}" (have: ${Object.keys(t.scenes).join(", ")})`);let Q=typeof I=="function"?I(_,A):I;return Q.name||(Q.name=v),Q}function R(){for(let v of r.actions)r.consume(v)}function U(v,A){let I=y(v,A);if(u.push({name:v,scene:I,data:A}),_.sceneTick=0,_.sceneRng=_.rng.fork(Ja(v)),!I.enter)return;let Q=l(),D=I.enter(_,A);return D&&typeof D.then=="function"?D.then(()=>{_.enterMs=l()-Q,L(v)}):(_.enterMs=l()-Q,L(v),D)}function L(v){if(!e.baketime||!i.console)return;let A=_.bake&&_.bake.scene===v?_.bake:null,I=`[bake] scene "${v}": enter ${_.enterMs.toFixed(1)} ms`;if(!A){i.console.info(`${I} (per-stage times: pass the whole bakeScene result to app.setLayers(baked))`);return}let Q=A.stages.map(D=>`  ${D.name.padEnd(18)} ${D.ms.toFixed(1).padStart(8)} ms`).join(`
`);i.console.info(`${I}, bake ${A.totalMs.toFixed(1)} ms (${A.msPerScreen.toFixed(1)} ms per screen)
${Q}${A.warnings.length?`
  warnings: ${A.warnings.join(" | ")}`:""}`)}function $(v){v.exit&&v.exit(_),v.score&&typeof v.score.stop=="function"&&v.score.stop()}function H(){for(;u.length;)$(u.pop().scene)}function W(){let v=u.length-1;for(;v>0&&u[v].scene.modal===!1;)v--;return v<0?0:v}function C(){let v=u.length-1;for(;v>0&&u[v].scene.transparent;)v--;return v<0?0:v}function V(v){if(_.tick++,r.update(),p&&K(),!p||p.phase==="in"){let A=u.slice(W());for(let Q=A.length-1;Q>=0;Q--){let D=A[Q];u.includes(D)&&D.scene.update&&D.scene.update(v,_)}_.sceneTick++;let I=u[u.length-1];I&&I.scene.score&&a&&_.timeOverride===null&&I.scene.score.update(_.loop.frame*jr+_.timeOffset,a)}_.feel&&typeof _.feel.tick=="function"&&_.feel.tick(v),t.onTick&&t.onTick(_)}function et(v){_.tick++,r.update();let A=u[u.length-1];A&&A.scene.frozenUpdate&&A.scene.frozenUpdate(v,_),_.feel&&typeof _.feel.tick=="function"&&_.feel.tick(v),t.onTick&&t.onTick(_)}function K(){if(!p)return;let v=p.o;if(p.t++,p.phase==="out"){if(h=v.out>0?Math.min(1,p.t/v.out):1,p.t>=v.out){p.phase="enter",p.t=0,h=1,H(),R();let A=U(p.name,p.data);if(A&&typeof A.then=="function"){let I=p;p.pending=A.then(()=>{I.done=!0},Q=>{I.done=!0,_.error=Q,console.error(Q)})}else p.done=!0}}else if(p.phase==="enter")h=1,p.done&&(p.phase="hold",p.t=0,_.loop.resetAccumulator());else if(p.phase==="hold"){h=1;let A=n&&n.lightPending&&p.t<90;p.t>=v.hold&&!A&&(p.phase="in",p.t=0)}else if(h=v.in>0?Math.max(0,1-p.t/v.in):0,p.t>=v.in){h=0;let A=p.resolve;p=null,A()}}function nt(v){let A=typeof performance<"u"?performance.now():Date.now();if(E&&(F+=A-E,b++,F>=500&&(w=b*1e3/F,F=0,b=0)),E=A,_.frames++,!n){p||(_.ready=!0);return}let I=C(),Q=null;for(let Z=u.length-1;Z>=I;Z--)if(u[Z].scene.camera){Q=u[Z].scene.camera;break}let D=_.camName&&!_.camOverride?x(_.camName):null;if(_.camOverride?(d.x=_.camOverride.x,d.y=_.camOverride.y):D?(d.x=D.x,d.y=D.y):Q&&typeof Q.interp=="function"?Q.interp(v,d):Q?(d.x=Q.x,d.y=Q.y):(d.x=0,d.y=0),typeof n.setScreenShake=="function"){let Z=Q&&!_.camOverride&&!D&&!p;n.setScreenShake(Z&&Q.shakeX||0,Z&&Q.shakeY||0)}let P=_.timeOverride!==null?_.timeOverride:(_.loop.frame+v)*jr+_.timeOffset;n.begin(d,P);for(let Z=I;Z<u.length;Z++){let k=u[Z].scene;k.render&&k.render(n,v,_)}if(!_.fx&&n.fx&&typeof n.fx.clear=="function"&&n.fx.clear(),_.hud&&n.ui){let Z=_.uiUnit>1?Zu(n.ui,_.uiUnit):n.ui;for(let k=I;k<u.length;k++){let z=u[k].scene;z.drawUi&&z.drawUi(Z,_)}}h>0&&n.ui&&n.ui.rect(0,0,o,s,M,h),n.end(),a&&typeof a.setListener=="function"&&(a.setListener(d.x+o/2,d.y+s/2),a.update()),_.firstFrame?!_.ready&&!n.lightPending&&!p&&(_.ready=!0):(_.firstFrame=!0,n.lightPending||(_.ready=!0))}let X=Cl({update:V,frozenUpdate:et,render:nt,now:t.clock?.now,raf:t.clock?.raf,caf:t.clock?.caf}),_={opts:t,params:e,width:o,height:s,frame:Ln(),seed:c,renderer:n,input:r,audio:a,events:f,loop:X,rng:_r(c),sceneRng:_r(c),feel:null,tick:0,sceneTick:0,frames:0,hud:e.nohud!==!0,uiUnit:t.uiUnit==="frame"?fl(Ln()):Math.max(1,Math.round(t.uiUnit||1)),fx:e.nofx!==!0,camOverride:e.cam??null,camName:e.camName??"",setCam(v){if(_.camOverride=null,_.camName="",v==null||v==="")return null;if(typeof v=="string"){let D=v.split(",").map(Number);if(v.includes(",")&&Number.isFinite(D[0])&&Number.isFinite(D[1]))return _.camOverride={x:D[0],y:D[1]},_.camOverride;_.camName=v;let P=x(v);return P?{x:P.x,y:P.y}:v}let A=v,I=Array.isArray(A)||ArrayBuffer.isView(A)?+A[0]:+A.x,Q=Array.isArray(A)||ArrayBuffer.isView(A)?+A[1]:+A.y;return Number.isFinite(I)&&Number.isFinite(Q)&&(_.camOverride={x:I,y:Q}),_.camOverride},timeOverride:null,timeOffset:0,ready:!1,firstFrame:!1,error:null,layers:[],extras:{},stack:u,get scene(){return u.length?u[u.length-1].scene:null},get sceneName(){return u.length?u[u.length-1].name:""},get transitioning(){return p!==null},get fade(){return h},get fps(){return w},get camera(){return d},enterMs:0,bake:null,param(v,A){return Ip(e,v,A)},start(){X.start()},releaseTime(){_.timeOverride!==null&&(_.timeOffset=_.timeOverride-_.loop.frame*jr,_.timeOverride=null)},stop(){X.stop()},setLayers(v,A){if(!Array.isArray(v)){let I=v&&v.stats;if(I&&I.ms){let Q=Object.keys(I.ms).filter(D=>D!=="total").map(D=>({name:D,ms:+I.ms[D]||0}));_.bake={scene:_.sceneName,stages:Q,totalMs:+I.ms.total||Q.reduce((D,P)=>D+P.ms,0),msPerScreen:+I.msPerScreen||0,warnings:(I.warnings||[]).map(String)}}v=v.layers}if(!Array.isArray(v))throw new Error("app.setLayers: expected the layers array or a bakeScene result ({ layers, stats })");_.layers=v.map(I=>({name:I.name,z:I.z,parallax:I.parallax})),n&&typeof n.setLayers=="function"&&n.setLayers(v,A)},switchTo(v,A,I={}){let Q=()=>{},D=new Promise(Z=>{Q=Z}),P={out:I.out??11,hold:I.hold??2,in:I.in??14,color:I.color??0};return M=P.color,p={phase:"out",t:0,o:P,name:v,data:A,pending:null,done:!1,resolve:Q},D},replace(v,A){return H(),R(),U(v,A)},push(v,A){return R(),U(v,A)},pop(){let v=u.pop();return v&&$(v.scene),R(),v?v.scene:null},async seek(v){X.pause(!0);let A=u[u.length-1];if(!A)return;if(A.scene.score&&A.scene.score.seek(v),A.scene.time){_.timeOverride=v,A.scene.time(v,_),X.step(0);return}_.timeOverride=null;let I=Math.max(0,Math.round(v/jr));if(I<_.sceneTick){let{name:D,data:P}=A;u.pop(),$(A.scene),r.reset();let Z=U(D,P);Z&&typeof Z.then=="function"&&await Z}let Q=I-_.sceneTick;X.step(Q>0?Q:0)},async enterInitial(){let v=U(t.initial,t.initialData);v&&typeof v.then=="function"&&await v,e.t!==void 0?await _.seek(e.t):X.step(0),n&&!_.ready&&typeof n.finishLight=="function"&&!p&&(n.finishLight(),X.step(0)),e.paused&&X.pause(!0)}};return _}an();var Np=En([9063708,12876340,15179602,16171130,16507056],5),Dp=En([12614712,14522960,15776890],3),Pp=En([10127990,14207150,16248024,16775920],4),Cp=En([5530222,9150638,12899291,15660278],3),Up=En([4007954,7228962,11045210,14272158],3),Bp=En([10376544,14256786,16040644],3),_h=[Np,Pp,Cp,Up,Bp,Dp],bh="0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz!#$%&()*+,-.:;<=>?@[]^_{|}~",vl=[9417928,5913890,15239830,7027998,16183521,16051419,16116439,15788504,16114378,15524045,15324863,15452064,14731435,15121285,14727825,14272948,14270370,13746607,13416868,15184758,14922355,14857080,14725754,14790255,14855785,14789225,14528376,14461297,14394728,14459745,13938313,14066804,12823962,14262123,14261596,13868396,14128733,13800796,13669726,13667923,13408362,13406299,13339476,12686706,12815454,11639691,11505273,13272398,12944205,12682322,12549193,12026458,12024141,11238491,10255724,11760714,11365956,10841929,9924696,10446146,9396806,8803383],fa={side:{w:58,h:48,rows:["r!060W0I0!","p!080A17050F","o!0D0V0C190F0I","4!0u2!1hd!0t1d0B0W0U0!","3!0B0n0x0!0W0U020rb!081B0g0f0U1!","3!040i0u0x0w0E0U0h0ia!0E1A0B0p2!","3!040r1x0q1U0k0n0eZ!0v0Z0B0C0B2!","3!0V0u0g0c0M1U0p0n0x0VY!0x0o0g0e3!","2!0E0c1T0P0L0E0U0h0f1x0XX!0u0m0l0n3!","1!081V0N1P0O0K0E0h0o2uX!0p0N0K0i3!","1!0G0R0D0Q0K0P1O1N0b0o0l0m0tW!0t0Y0M0U3!","1!0F0E0w0s0Q0K0N0T0Y1O0T0d0b0tW!1o0c0h3!","1!090A0s000h0i0m0Y0a2Y0a0S0g0pU!0R0c0l0m0h3!","0!09070U0s0W0R0S0T0o0g0b0f0Y1T0a0xU!0q1N0V0s3!","0A190A0E0Z0d0N1D0Z0n0m0T0S0Y0T0o0vS!0q0o0b0M0U0h3!","0h0U150A0Z0Y0b0n0S0Z0g0S0D0S0O0Y0d0u0x0v0D2!0Z0q4u2q1n9!0p2m0R0k4!","0!0F070907090C0E0M0b0m0Y0M0E1T0Y0d0o0m0l0u0x1u0m0d0m0o0d0b0g0l0Y0T0g0m1o0t0D4!0q0o0a0P0b0i0h4!","0!0C0I1F0A04090E1Q0D0C0V0N0Y0T0d0b0d0T0o0u0g0o0l0Y0a0o0d0a0d1o0d0Y0m1d1m0q0t0u0x0q0g0l0d0N0e0r5!","1!080H1F0A1F190A0G0L1N0a0T0b0d0P0d0t1l0o1Y1l1Y1m1Y0m0Y0T0b1d0m1u0m0Y0P0Y0e0s6!","5!0k1W1F0A080E0D0S0P0N0l0T1P0m0l0Y0o0b0K0S0l0T0P0l0m0Y0P0b2Y0b0a0l1o0m0b0X0h0r7!","6!0j0W1F07090A0R0T0N1Y0O0P0T1d0Y0g0f1K0l0T0O0T0m0Y0d0P0S0P0b0O0T0d0l0o0u0q0r0h8!","6!0j0H0F0A150B0a0T0Y0a1O0T1Y0P0S0b0d0K0N0l0P0d0P0a0P0g0d0P0O0d0O0P0l0d0o0t0z0h9!","6!0B0F0A07050A0V0T0L0P0O0T0N0b1T0K0O0P0a0O0P0Y0O0d0P0O0T0b0m0T0P0d0O0T0d0Y0b0o0x049!","6!0B0A15080X0Y0E0K1O0d0P0T0S1K0Y0N0P0O0b1O0d0b0O0g0d0o0Y0O0P0O0T1N0Y0l0x0B9!","6!08250G0M0B0L0O0J0T0b0O0P0Y0T0K0Y0K0N0T0l0O0P0l0d0N0d0l0o0Y0T0O0Y0S0N0d1T0t0g9!","6!0835080D1O0N0a0N0T0O0d0b0K0S0Y0O0Y0l0P0N1d0N0b0m0o0T0a0O0d0P0O0Y0d0m0o0a9!","6!040915070B1N0P0Y0P0S0d0O1l0P0N0d0P0S0l0P0N0d1Y0d0m0a1S0P0a0O0T0O0Y0g0t0a9!","7!0j0706080L0O0N0K0N0T0g0T0P0l0o0Y0O0b0N0K0g1N0T0Y0d0l0o0P0b2N0S0m0Y0T0d0t0D9!","7!080H2A0N0S0b0S0Y0T0P0b0m0q0Y0O0Y0N0K0a0N0K0N0T0d0o0d0T0b0K1N0d0l0d1o0uA!","8!0W0F0A0F0V0l0S0K0P0S0d0l0m0q0d0T0S1N2S0N0b0g0m1Y0N0a0S0b0a0K0N0Y0o0xA!","9!0W0H0F0U0N0K1N0O0P0T0g0q0Z0c0a0S0b0N0S1Y2b0P0N1d0N0T0K0N0T0g0o0pA!","A!0s1I0V0T0l0a0T0Y0O0Y0r0G0V0Z0c0d0b0a0b0Z0V0U0V0B0T0l0P0O0P0d0l1m0t0BA!","A!0v0w0j0k0g0l0o0m0T0d0Y0p0I0H0G0U0e0U0Z0U1G0C0k0A0S0P0N0b0m0l0P0N0b0t08A!","A!0D0q0x0y0f0O0P1O0N0Y0q0j0W3I0G2H0F0H0I0D0N0d0m0d0O0P0Y0o0u08A!","B!0v0t0x0q0O0S2d0m0w3k3j0I0H1W0k0G0b0l0T0O0a0l0a0g0u08A!","B!0z0u0t0x1N0P0b0d0t0W7!0k1w0y0x0w0M0P0Y1m0T0K0a0m0qA!","B!0p0v0x0y0n0g0S0K0Y0v9!0r3v0w0U0g0f0S0K0P0b0l0vA!","B!0f0n0q0y0R1N0S0g0pA!0t0q1v0x0y0h0B0Z0d0l0T0b0o0p9!","B!0A0p0q0x0R0P1d0nC!0r0p0q0v0u0x0s0V0Q0O1T0d0v9!","C!0p0i0x0Z0P1K0rC!080r0i0p0q0x1!0U0B0D0S0X0v9!","C!0i0e0v0Z0d0T0f0rC!060r1i0p0r2!0k0D0Q0R0V9!","C!0i0e0v0X0Y0X0Z0VC!0A0r0h0i0r3!0k0E0A0E0D9!","C!0i0e0v0Q0J0D0hD!0W1I0h0i3!0j140GA!","B!0G0h0e0r0M1D0iC!0j0W1I0j4!0W0!040WA!","A!0F0W0I0j0k0C0E0C0kB!1W1I0W4!0C0I0!040WA!","9!080W0H0W0H2509C!1k1j083!16070!040CA!","A!0k0I0s0F070A050WL!0j090H040IB!","D!1k0s0jN!080G08C!"]},front:{w:44,h:67,rows:["G!0p0v0VF!0H0k1v3!","F!0X0e0h0i0hE!0s0e0h0U0i2!","F!0X0Z0U0V1iC!0e0i0h1U0p2!","F!0X0h0U0C0U0n0rA!1i0h0G0E0U0p2!","F!0P0h0U1G0h1i8!0r0e0V1G1U0p2!","F!0P0h020U1G0h0i0r0v0n2q0n0r0v0c0h1G1U0V0p2!","F!0a0h020U1C0h0e0Z0T2g0o0g0b0S0N0h1C0G0U0V0p2!","F!0B0p0U2G1Q0K0Y0l0g0d0o0g0d0K0L0Q0E1G0U0h0E2!","F!080r1U0E0M0N0K0D0b0g0N0g0Y0b0m1D0N0M0E1U0r082!","F!080r1U0M1N0L0D0c0f0X0g0X1g0D1L0N0M1U0r082!","F!080w0V0M0L0N0T0L0D0c0Q0c0f0c1Z0Q0D0Y1N0M0Z0w082!","F!080w0c0K1N0T0R0D0f0D0e0B0Z0D0R1Q0b0P0N0P0c0z042!","F!0E0i0R0N0K0L0D1E0Q0L0G040C0D0M0B0E1D0L0N0S0g0D2!","F!0R0e0L0P0L0r2z0U0D0804080M0E0w0y0z0r0D0N0O0S0i2!","F!0h1c0q0i0y0s0j010y0B0704070B0s0j0H000s0i0o0g0a0p2!","F!0r0c0o0a0D0s3z0B0605070C0w200k0D0a0q0g0p2!","F!0v0o0c0X0S0E0r1y0x0G070A090G0y0s1j0E0R0f0c0u0t2!","F!0x0c0D0Q0b0f0V0E0B0V0A05170C0e0B0E0U0f0c1D0f0x2!","F!0p0e0B0E0D0c0f0Q0A060916090A080C0V0b0c0M0B0D0Z0r2!","G!0v0V1f0c0R0A140A1G0U0G07060A0V0Z0i0n0c0p0A2!","G!0h1V0E0G0C050705070j020k090709070A0G0E0U1h3!","G!0k0t0e0E0G0F051704070k090519070A1E0V0v0k3!","G!0W0s0G0I0G0F0A0907090H0s0H0907090A0F1G0C0k0j3!","G!0k0v0h0H0F0H0F0H0I1j0F1j0W0I0H0F0A0F0U0w0k3!","G!0w0U0G0H1F1I0H0F0704090A0I0W0I1F0H0G0U0y3!","G!0h1U1F0H1I0W0j2W0j0W2I0F0H0U0Z0r3!","G!0e0Q0G091A0F1I0W2j1W0I0H1F0A0G0Z0p3!","F!0r0f0E0A09050A1F0I3W1I1F0A091A0E0i0p2!","F!0q0f0E0914060A2F2H3F27090E0n0t2!","0!080W04B!0r0c0V0A040506090F0A6F0A0906050A0V0l0w2!","040A05060CA!0z0X0f0M0635290F0A090A050415070E0m0b0z2!","0s09170IA!0z0f0T0b0B06450409650C0Z0d0f0z2!","0s0A170I9!0i0z0g0K0S0Y0A5504550A0V0c0S0f0y0e1!","0s0I190U0B8!1x0l0T0L0S0Q08050425043507080M0S0D0S0g1y1!","0s0I0E0M0S0h8!0p0z0g0T0P0K0E0B091465080E0D1K0Y0f0z0y080!","0E0h0c0T0P0r8!0g0z0f0K0a0S0B09080965090A080D0K0Y0N0a0z0v0s0!","0!0t0g0Q0B0C0i6!0V0o0z0d1J0K0D08140507350715080D0P0J0L0c0z0x0s0!","0!0r0h0E0C0E0i0E5!0r0g0x0g0S0D1L0D0A06050A061719080C0M2L0S0g0z0q0w0!","0!0U0h0U0E0e0l0f0i4!0v0b0x1f0c1L1D0G09070917190G0E1L0K0X0f0g0y0q0v0B","1!0r1i0m0f1R0q0x0f0V0w0n0d0x0n0K1S0X0Z0D1C190709071C0E1Z0X0S0K0n0z1q0p","2!0x0o0m0Z0R0Y0o0t0l0o0z0Y0d0q0o0S0L0R1S0X0E0H1A07190F0G0X0T1S0L0X0t0v0q0m0y","3!0y0u0m0d0l0t0o0g0t0z0Y0a0q0t0X0J2K0O0Q0C0H0A07091F0E1N2K0X0v0u0m0g0y","4!1x2t1o0t0z1Y0n0q0X0f0b2N0R0G0H0F070A0F0G0M2N0Y0d0T0x0q0i0f0y","5!0E0z0v3t0z0g0b0n0x0c0Y0o0g0d0b0P0E0F0H0A1H0G0N0Y0f0d0m0Y0X0z0q1n0y","8!0i2x0z2m0z0c0O0T0l1o0f0Q0I3H0U0c1o0d0T0O0S0z1q0p0y","B!040z0u1o0z0Y0P1N0T0g0t0V0I2H0I0U1n0Y1N0P0X0z2q0x","C!080z0o0q0z0t0o0T2K0g0i0j0I0H0I0j0h0n0R0K0N0P0m0t0z1t0x0B","D!0z2u0z0l0b0N1J0R0q0k0j0W0j0k0r0X0L0K0N0b0m0z2u0y0!","D!0h0x1u0z1b3S0c0w2j0w0n0Y2S0T0c0y1u0x0r0!","E!0z1u0z0p0a3m0g0y2j0z1n2m0c0e0y1u0y1!","E!0i0x0u0x0v0L0b1g0o0u0z2j0z0x0q2g0L0p0x0t0v0r1!","F!0y0v0u0z0D2L0f0u0z0w0z0w0z0x0m0N2J0x0q0t0y2!","G!0y0v0z0f0c0K0L0K0n0z0k0!0E030t0P0K0N0f0i0x0t0y3!","G!0B1z0n0R0K0J0K0R0y2!0z0X1K0N0S0q1z0U3!","G!080x0y0r1K0T0P0K0y2!0y0Q0N0Y1N0i0z0y0G3!","G!080x0t0z0g0l0d0O0N0y2!0y0M0K0b1m0z0v0y0G3!","G!080y0q0z0q0d0P0S0K0y2!0y0M0Q0P0b0q030q0y0G3!","G!080w0h0y0p0T0b0S0K0y2!0y0M0N0b0Y0e0z0k0w0G3!","G!0B0j0W0k0t0c0R0L0K0w2!0y0M0L0K0Y0p0w0W0k0j3!","G!0s1W0k0v0K2L0w2!0w3L0p0s1W0w3!","F!0k0W1I0W0v0N1L0R0e2!0p0S1M0L0p0k1H0W0j2!","F!1I0F0W0I0r0M1D0R0h0U1!0p0R2D0p0W0I0F0H0W0E1!","F!0I0j0H0j0k0j1C0B0V0h0U1!0p0Q0E1C0W0s0j0H0W0j0U1!","F!0s0w0s0z0j09360W0U1!0k061705040H0y1s0w2!","I!0s0W09360I2!0j040F050F050F0w5!","J!0s0A160F0H0k2!0k0H0W090I090j0s5!","K!0j1s0w0s4!0W0s0j0s0k0s0j5!"]}},qE={source:"reference-sheet",side:[fa.side.w,fa.side.h],front:[fa.front.w,fa.front.h],palette:vl.length},jp=Math.PI*2;function vh(t){let e={mode:"stand",stride:0,halfStride:t*.13,breath:0,ear:0,tail:0,head:0,headTilt:0,look:0,blink:0,turn:1,dx:0,sy:1,yaw:NaN,feet:new Float64Array(8),pitch:0,lift:0,air:0},n={L:t,bodyU:0,bodyV:t*.45,headU:t*.42,headV:t*.72,headR:t*.2,tailU:-t*.45,tailV:t*.55,backV:t*.8},r=Da({z:_n.ACTOR,occ:0,emis:0,shade:"flat"}),a=Da({z:_n.ACTOR,occ:0,emis:0,shade:"flat"}),o=fa.side.w,s=fa.side.h;function i(){}function l(u,d,m,x,F){let b=e.mode==="sit"||e.mode==="lie"||e.mode==="curl",w=b?fa.front:fa.side,E=!b&&e.turn>0,p=Math.max(.7,Math.min(1.3,e.sy||1)),h=Math.max(.8,Math.min(1.25,2-p)),M=w.w*h,y=w.h*p;o=M,s=y;let R=0,U=0;if(e.mode==="walk"){let V=jp*(e.stride||0);R=-Math.abs(Math.sin(V))*2,U=Math.sin(V)*.035}else b?(R=Math.round((e.breath||0)*.5),U=(e.headTilt||0)*.12):R=Math.round((e.breath||0)*.5);let L=e.mode==="free"&&e.pitch||0,$=U-L*(e.turn<0?-1:1),H=Math.round(d),W=Math.round(m-(e.lift||0)*.5),C=x===void 0?_n.ACTOR:x;if(u.batch){a.z=C+.004,u.batch.style(a),u.batch.ellipse(H,W+1,M*.34,3,0,1314846),r.z=C,u.batch.style(r);let V=Math.cos($),et=Math.sin($),K=H,nt=W-y*.45;for(let X=0;X<w.h;X++){let _=w.rows[X],v=0;for(let A=0;A<_.length;A+=2){let I=bh.indexOf(_[A])+1,Q=bh.indexOf(_[A+1]);if(Q<vl.length){let D=E?w.w-v-I:v,P=H+(D+I/2-w.w/2)*h,Z=W-y+(X+.5)*p+R;if($!==0){let k=P-K,z=Z-nt;P=K+k*V-z*et,Z=nt+k*et+z*V}u.batch.rect(P-I*h/2,Z-p/2,I*h,p,vl[Q],$)}v+=I}}}F&&Bu(F,H-M/2,W-y+R,M,y,u.time??0)}return{pose:e,J:n,L:t,build:i,draw:l,at:(u,d,m)=>(m[0]=u,m[1]=-d,m),bounds:(u,d)=>[u-o/2,d-s,o,s],H:fa.front.h}}var[Ur,vo]=Ks.size;Ii(Ur,vo);var Hr=wu(Ks,{view:[Ur,vo],figures:!1}),Ah=En([5909520,11031576,14711327,16162876,16763274],6),kh=En([9075304,13351328,15984336,16775142],5),Xp=En([10336472,14412542,16317180],3),bi={goldfish:En([8006672,12735518,15759916,16753980],5),carp:En([2898506,4876922,8038580,11851996],5),golden:En([9067008,14196748,16765500,16774056],5)},Rh=pa(16753980).map(t=>t*2.2);dc("plan",Mc({colors:Hr.colors,ramps:[..._h,Ah,kh,Xp,En([10370396,15170203,16761553],3),...Object.values(bi),...wc([Ah.slice(1,5),kh.slice(1,4)],[Rh],{steps:5,from:0,to:1,fill:[.06,.05,.09],litClamp:.8})]}));var qp=wh(Hr.stack.apply({...Hr.env,palette:"plan",areas:[],bloom:{halo:.12},lights:{dither:.02},sky:{top:[.1,.09,.28],bottom:[.98,.62,.42]},litClamp:.8}));function Ih(t){let e=t>>>0;return()=>(e=e*1664525+1013904223>>>0)/4294967296}var Th=En([9079490,14211314],3),Gp=En([1841722,3288670],3),Sh=En([1851432,3041852,5084245],4),Eh=En([3810325,6964262],3),$p={name:"detail",paint(t){let e=Ih(20261219),n=t.layers.sky,r=t.layers.surface,a=t.layers.fore,o=t.layers.mid,s=t.layers.far;for(let i=0;i<46;i++){let l=Math.floor(e()*Ur),c=Math.floor(e()*92);e()<.75&&yr(n,qa(l,c,2,2),Wr(),{ramp:Th,body:1,emis:26,occ:0},{z:.95,ztest:!1})}for(let[i,l,c]of[[52,58,7],[78,44,5],[196,38,6],[222,54,4]]){let f=Mo(i-c,l-3,c*2,7,(u,d)=>Math.abs(d-(l-Math.abs(u-i)*.45))<1.1?1:0);yr(n,f,Wr(),{ramp:Gp,body:0,occ:0},{z:.94,ztest:!1})}for(let i=0;i<26;i++){let l=Math.floor(e()*Ur),c=196+Math.floor(e()*18),f=7+Math.floor(e()*9),u=Mo(l-f,c-f,f*2,f*2,(d,m)=>(d-l)**2+(m-c)**2<f*f?1:0);yr(o,u,Wr(),{ramp:Sh,body:1+i%2,occ:0},{z:.66,ztest:!1})}for(let i=0;i<40;i++){let l=Math.floor(e()*Ur),c=132+Math.floor(e()*60);yr(s,qa(l,c,5,2),Wr(),{ramp:Th,body:0,occ:0},{z:.9,ztest:!1})}for(let[i,l,c]of[[168,402,13],[226,438,16],[138,452,11],[248,356,9]]){let f=Mo(i-c,l-4,c*2,9,(u,d)=>((u-i)/c)**2+((d-l)/4)**2<1&&!(u>i&&Math.abs(d-l)<1.4)?1:0);yr(r,f,Wr(),{ramp:Sh,body:1,occ:0},{z:.42,ztest:!1})}for(let i=0;i<9;i++){let l=4+Math.floor(e()*18),c=356+Math.floor(e()*60);yr(a,qa(l,c,3,12),Wr(),{ramp:Eh,body:1,occ:0},{z:.2,ztest:!1})}for(let i=0;i<7;i++){let l=248+Math.floor(e()*18),c=340+Math.floor(e()*70);yr(a,qa(l,c,3,12),Wr(),{ramp:Eh,body:1,occ:0},{z:.2,ztest:!1})}}},_o=vh(58),zh=66,Fh=310,Es={goldfish:{name:"\u91D1\u9B5A",points:10},carp:{name:"\u9BC9\u9B5A",points:30},golden:{name:"\u91D1\u8272\u5927\u9B5A",points:100}},Al=90,Wp=.5,Oh=1.5,An=t=>document.getElementById(t),Fa=null;function Ya(t,e=.09,n="triangle",r=.14){try{Fa=Fa||new(window.AudioContext||window.webkitAudioContext);let a=Fa.createOscillator(),o=Fa.createGain();a.type=n,a.frequency.value=t,o.gain.setValueAtTime(r,Fa.currentTime),o.gain.exponentialRampToValueAtTime(.001,Fa.currentTime+e),a.connect(o).connect(Fa.destination),a.start(),a.stop(Fa.currentTime+e)}catch{}}var kl=()=>{Ya(300,.12,"sine",.1),setTimeout(()=>Ya(210,.15,"sine",.09),90)},Hp=()=>[660,880,1320].forEach((t,e)=>setTimeout(()=>Ya(t,.14,"triangle",.16),e*90)),Yp=()=>Ya(170,.28,"sawtooth",.07);function Vp(t){let e=Ih((t.seed^20907)>>>0),r={cam:lu({viewW:Ur,viewH:vo,seed:t.seed}),state:"menu",sub:"idle",t:0,timeLeft:Al,score:0,combo:0,maxCombo:0,caught:0,bites:0,goldenBiteAt:0,goldenDone:!1,goldenMissed:!1,curFish:null,fails:{early:0,late:0,idle:0},bob:{x:196,y:322},ripples:[],fly:null,splash:[],shadows:[{x:40,y:368,v:13,s:1},{x:230,y:416,v:-10,s:1.3},{x:120,y:448,v:8,s:.8}],happyT:0,toastT:0,lastWin:!1,toast(a,o){let s=An("toast");s&&(s.textContent=a,s.classList.add("show")),r.toastT=o?2.4:1.5},prompt(a,o){let s=An("prompt");s&&(s.textContent=a,s.classList.toggle("hot",!!o));let i=An("reel-btn");i&&(i.classList.toggle("ready",!!o),i.classList.toggle("toy",!!o),o?i.dataset.target="1":delete i.dataset.target)},hud(){if(!An("score"))return;let a=[r.score,Math.ceil(r.timeLeft),r.combo,r.caught,r.state].join("|");if(r._hudKey===a)return;r._hudKey=a,An("score").textContent=r.score+" \u5206",An("time").textContent=Math.ceil(r.timeLeft)+" \u79D2",An("combo").textContent="\u9023\u64CA "+r.combo,An("caught").textContent=r.caught+" \u689D";let o=An("timeFill");o&&(o.style.width=r.timeLeft/Al*100+"%"),An("time")?.classList.toggle("danger",r.state==="play"&&r.timeLeft<=10)},placeBobber(){r.bob.x=Math.round(152+e()*96),r.bob.y=Math.round(268+e()*118)},ripple(a,o,s){r.ripples.push({x:a,y:o,t:0,big:!!s})},pickFish(){return r.bites++,r.bites===r.goldenBiteAt&&!r.goldenDone?(r.goldenDone=!0,"golden"):e()<.6?"goldfish":"carp"},schedule(a){r.sub="idle",r.t=a?1.5+e():2+e()*2.5,r.prompt("\u7B49\u9B5A\u4E0A\u9264\u2026\u770B\u6D6E\u6A19")},start(){r.state="play",r.timeLeft=Al,r.score=0,r.combo=0,r.maxCombo=0,r.caught=0,r.bites=0,r.goldenDone=!1,r.goldenMissed=!1,r.goldenBiteAt=3+Math.floor(e()*5),r.fails={early:0,late:0,idle:0},r.fly=null,r.ripples=[],r.placeBobber(),r.schedule(!0),An("start-screen")?.classList.add("hidden"),An("end-screen")?.classList.add("hidden"),Ya(523,.08),setTimeout(()=>Ya(784,.09),90),r.hud()},end(){r.state="end",r.lastWin=r.score>=200,r.prompt("",!1);let a=0;try{a=parseInt(localStorage.getItem("jumi-fishing-best")||"0",10)||0}catch{}if(r.score>a){a=r.score;try{localStorage.setItem("jumi-fishing-best",String(a))}catch{}}let o=r.fails,s=o.late>=o.early&&o.late>0?`\u6700\u5927\u6F0F\u5206\uFF1A<b>\u592A\u665A\u62C9 ${o.late} \u6B21</b>\u2014\u2014\u6D6E\u6A19\u6C89\u4E0B\u53EA\u6709 1.5 \u79D2\uFF0C\u770B\u5230\u6C89\u5C31\u6309\uFF0C\u5225\u7B49\u3002`:o.early>0?`\u6700\u5927\u6F0F\u5206\uFF1A<b>\u592A\u65E9\u62C9 ${o.early} \u6B21</b>\u2014\u2014\u6D6E\u6A19\u6643\u53EA\u662F\u9B5A\u5728\u8A66\u63A2\uFF0C\u8981\u7B49\u5B83<b>\u6C89\u4E0B\u53BB</b>\u518D\u62C9\u3002`:o.idle>0?`\u4F60\u6709 ${o.idle} \u6B21\u6C92\u9B5A\u5C31\u4E82\u62C9\u2014\u2014\u5148\u770B\u6D6E\u6A19\u6C89\u4E86\u6C92\u3002`:"\u7BC0\u594F\u6293\u5F97\u5F88\u597D\uFF0C\u6C92\u4E82\u62C9\u4E5F\u6C92\u9072\u5230\u3002";An("endText")&&(An("endTitle").textContent=r.score>=300?"\u6293\u9B5A\u9AD8\u624B\uFF01":r.score>=150?"\u6C34\u6876\u6EFF\u6EFF\uFF01":"\u6642\u9593\u5230\uFF01",An("endText").innerHTML=`<b id="final-score">${r.score}</b> \u5206 \xB7 \u91E3\u5230 ${r.caught} \u689D \xB7 \u6700\u9AD8\u9023\u64CA ${r.maxCombo}<br>`+(r.goldenMissed?"<b>\u91D1\u8272\u5927\u9B5A\u4F86\u904E\uFF0C\u4F46\u8DD1\u6389\u4E86</b>\uFF08\u4E00\u5C40\u53EA\u4F86\u4E00\u6B21\uFF0C100 \u5206\u98DB\u4E86\uFF09\u3002<br>":"")+s+`<br>\u6700\u9AD8\u5206 ${a} \u5206\u3002`+(r.score>=300?"<br>\u7117\u7C73\u4ECA\u665A\u5403\u5230\u6490\u3002":r.score>=150?"<br>\u7117\u7C73\u6279\u51C6\uFF0C\u518D\u4F86\u4E00\u5C40\uFF1F":"<br>\u7117\u7C73\u9084\u9913\u8457\uFF0C\u518D\u8A66\u4E00\u6B21\u3002"),An("end-screen").classList.remove("hidden"));try{window.JumiPlay?.complete()}catch{}r.hud()},reel(){if(r.state==="play"){if(r.sub==="bite"){let a=Es[r.curFish];r.combo++,r.maxCombo=Math.max(r.maxCombo,r.combo);let o=r.combo>=3?10:0,s=a.points+o;r.score+=s,r.caught++,r.happyT=.9,r.fly={kind:r.curFish,x0:r.bob.x,y0:r.bob.y,t:0},r.ripple(r.bob.x,r.bob.y,!0),Hp(),r.toast(r.curFish==="golden"?`\u91D1\u8272\u5927\u9B5A\uFF01+${s} \u5206`:`\u91E3\u5230${a.name}\uFF01+${s} \u5206${o?"\uFF08\u9023\u64CA +10\uFF09":""}`,r.curFish==="golden"),r.prompt("\u91E3\u5230\u4E86\uFF01"),r.placeBobber(),r.schedule(!1)}else r.sub==="wobble"?(r.fails.early++,kl(),r.toast("\u592A\u65E9\u4E86\uFF01\u6D6E\u6A19\u6643\u662F\u9B5A\u5728\u8A66\u63A2\uFF0C\u7B49\u5B83\u6C89\u4E0B\u53BB\u518D\u62C9"),r.prompt("\u7B49\u5B83\u6C89\u2026")):(r.fails.idle++,kl(),r.toast("\u9084\u6C92\u9B5A\u4E0A\u9264\u2014\u2014\u6D6E\u6A19\u6C89\u4E0B\u53BB\u624D\u62C9"));r.hud()}},step(a){for(let o of r.shadows)o.x+=o.v*a,o.x>Ur+30&&(o.x=-30),o.x<-30&&(o.x=Ur+30);if(r.ripples=r.ripples.filter(o=>(o.t+=a)<1.1),r.splash=r.splash.filter(o=>(o.t+=a)<.55),r.fly&&(r.fly.t+=a)>.85&&(r.fly=null),r.happyT>0&&(r.happyT-=a),r.toastT>0&&(r.toastT-=a)<=0&&An("toast")?.classList.remove("show"),r.state==="play"){if(r.timeLeft-=a,r.timeLeft<=0){r.timeLeft=0,r.end();return}if(r.t-=a,r.t>0){r.hud();return}if(r.sub==="idle")r.curFish=r.pickFish(),r.sub="wobble",r.t=Wp,r.prompt("\u6D6E\u6A19\u5728\u6643\u2026\u5225\u6025"),Ya(520,.08,"triangle",.1),r.ripple(r.bob.x,r.bob.y);else if(r.sub==="wobble"){r.sub="bite",r.t=Oh,r.prompt("\u6C89\u4E0B\u53BB\u4E86\uFF01\u5FEB\u62C9\u7AFF\uFF01",!0),kl(),r.ripple(r.bob.x,r.bob.y,!0);for(let o=0;o<10;o++)r.splash.push({x:r.bob.x+(e()-.5)*16,y:r.bob.y,vx:(e()-.5)*36,vy:-34-e()*30,t:0})}else if(r.sub==="bite"){let o=Es[r.curFish];r.fails.late++,r.combo=0,r.curFish==="golden"&&(r.goldenMissed=!0),Yp(),r.ripple(r.bob.x,r.bob.y,!0),r.toast(`${o.name}\u8DD1\u6389\u4E86\u2014\u2014\u6C89\u4E0B\u8D85\u904E 1.5 \u79D2\u6C92\u62C9\uFF0C\u9023\u64CA\u6B78\u96F6`,!0),r.placeBobber(),r.schedule(!1)}r.hud()}}};return t.param("auto",!1)&&r.start(),r.hud(),r}var $e=null;function Kp(t){let e=iu({layers:Hr.stack.layers,stages:[...Hr.stages,$p],view:[Ur,vo],size:Hr.size,seed:Hr.seed}),n=Vp(t);$e=n;let r=jn({z:.38,emis:8,emisGI:0}),a=jn({z:.38,emis:85,emisGI:0}),o=jn({z:.4,emis:22,emisGI:0}),s=(i,l,c,f,u,d)=>{let m=d?-1:1;i.batch.ellipse(l,c,11*f,5*f,0,u[2]),i.batch.tri(l-m*9*f,c,l-m*17*f,c-6*f,l-m*17*f,c+6*f,u[1]),i.batch.ellipse(l+m*6*f,c-1,2,2,0,u[3]),i.batch.rect(l-2,c-5*f,5*f,2,u[1])};return{camera:n.cam,enter(){t.renderer.setEnvironment(qp),t.renderer.preloadPalette("plan"),t.setLayers(e),t.renderer.setAutoQuality?.(!0)},update(i){},time(i){n.start();for(let l=0,c=Math.round(i/jr);l<c;l++)n.step(jr)},render(i){let l=i.time;i.addLight({x:204,y:205,radius:190,color:Rh,kind:"point",intensity:1.25});let c=.86+.14*Math.sin(l*11)*Math.sin(l*5.3+1);i.addLight({x:112,y:234,radius:78,color:pa(16757611).map(w=>w*1.6*c),kind:"point",intensity:1}),i.batch.style(jn({z:.44,emis:0,emisGI:0}));for(let w of n.shadows)s(i,Math.round(w.x),Math.round(w.y+Math.sin(l*2+w.y)*2),w.s,bi.carp,w.v<0);(n.sub==="wobble"||n.sub==="bite")&&s(i,Math.round(n.bob.x-14+Math.sin(l*6)*3),Math.round(n.bob.y+14),1,bi[n.curFish]||bi.carp,!1),i.batch.style(jn({z:.43,emis:30,emisGI:0}));for(let w of n.ripples){let E=w.t/1.1,p=(w.big?30:18)*E+4,h=p*.3;for(let M=0;M<22;M++){let y=M/22*Math.PI*2;i.batch.rect(Math.round(w.x+Math.cos(y)*p),Math.round(w.y+Math.sin(y)*h),2,1,14217976)}}let f=n.sub==="bite"?7:n.sub==="wobble"?Math.sin(l*30)*2:Math.sin(l*1.6)*1.5,u=168,d=238+f,m=98,x=288,F=n.bob.y+(n.sub==="bite"?6:Math.round(Math.sin(l*2.4)*2)),b=n.bob.x+(n.sub==="wobble"?Math.round(Math.sin(l*26)*3):0);i.batch.style(jn({z:.36,emis:0,emisGI:0})),i.batch.line(m,x,u,d,3,5913120),i.batch.line(u,d,b,F-8,1,15919832),i.batch.style(o),n.sub==="bite"?i.batch.capsule(b,F-2,b,F+4,3,2,16729943):(i.batch.capsule(b,F-11,b,F-3,4,4,16729943),i.batch.rect(b-4,F-3,8,4,16775142),i.batch.capsule(b,F+1,b,F+7,3,1,16729943)),i.batch.style(jn({z:.35,emis:40,emisGI:0}));for(let w of n.splash)i.batch.rect(Math.round(w.x+w.vx*w.t),Math.round(w.y+w.vy*w.t+130*w.t*w.t),2,2,15398911);if(n.fly){let w=n.fly.t/.85,E=n.fly.x0+(100-n.fly.x0)*w,p=n.fly.y0+(292-n.fly.y0)*w-Math.sin(w*Math.PI)*84;i.batch.style(n.fly.kind==="golden"?a:r),s(i,Math.round(E),Math.round(p),n.fly.kind==="golden"?1.5:1.15,bi[n.fly.kind],!0)}_o.pose.mode="sit",_o.pose.turn=1,_o.pose.tail=Math.sin(l*(n.happyT>0?14:3))*.7,_o.pose.headTilt=n.sub==="bite"?.35:.18+Math.sin(l*1.3)*.06,_o.build(),_o.draw(i,zh,Fh-(n.happyT>0?Math.round(Math.abs(Math.sin(n.happyT*12))*5):0),_n.ACTOR,"jumi")},inspect(){return{state:n.state,sub:n.sub,score:n.score,combo:n.combo,caught:n.caught,timeLeft:Math.ceil(n.timeLeft),fails:{...n.fails},warnings:Hr.warnings}},boxes(){return[{name:"jumi",role:"hero",x:zh-30,y:Fh-62,w:62,h:64},{name:"bobber",x:n.bob.x-8,y:n.bob.y-14,w:16,h:24}]}}}var zs=document.getElementById("view");function Nh(){let t=zs.getBoundingClientRect();return Math.max(.1,Math.min(t.width/Ur,t.height/vo))}function Zp(){try{let t=document.createElement("canvas").getContext("webgl2");if(!t)return!0;let e=t.getExtension("WEBGL_debug_renderer_info"),n=e?String(t.getParameter(e.UNMASKED_RENDERER_WEBGL)||""):"";return t.getExtension("WEBGL_lose_context")?.loseContext(),/swiftshader|llvmpipe|softpipe|software|basic render/i.test(n)}catch{return!1}}var Dh=Zp(),_i=await gh({canvas:zs,width:Ur,height:vo,seed:Hr.seed,scenes:{level:Kp},initial:"level",input:{preset:"platformer"},rendererOptions:{depth:Hr.stack.depth,quality:"low",letterbox:[.1,.09,.28],scale:Nh(),...Dh?{nopasses:!0}:{}}});_i.start();zs.focus();var Lh=performance.now();setInterval(()=>{let t=performance.now(),e=Math.min(250,Math.max(0,t-Lh))/1e3;for(Lh=t;e>0;){let n=Math.min(.016666666666666666,e);$e.step(n),e-=n}},50);var Fs=()=>_i.renderer.setScale(Nh());addEventListener("resize",Fs);addEventListener("orientationchange",()=>setTimeout(Fs,60));window.visualViewport?.addEventListener("resize",Fs);Fs();An("start-btn")?.addEventListener("click",()=>$e.start());An("restart-btn")?.addEventListener("click",()=>$e.start());An("reel-btn")?.addEventListener("click",()=>$e.reel());zs.addEventListener("pointerdown",()=>$e.reel());addEventListener("keydown",t=>{t.code==="Space"&&(t.preventDefault(),$e.reel())});An("share-btn")?.addEventListener("click",async()=>{let t=`\u7117\u7C73\u6293\u9B5A\u9AD8\u624B\uFF1A\u6211 90 \u79D2\u91E3\u4E86 ${$e.caught} \u689D\u3001${$e.score} \u5206\uFF0C\u6700\u9AD8\u9023\u64CA ${$e.maxCombo}${$e.goldenMissed?"\uFF0C\u91D1\u8272\u5927\u9B5A\u9084\u88AB\u6211\u653E\u8DD1\u4E86":""}\u3002\u6D6E\u6A19\u6C89\u4E0B 1.5 \u79D2\uFF0C\u4F60\u62C9\u5F97\u53CA\u55CE\uFF1F`;try{if(window.JumiShare){let e=await JumiShare.share({text:t,medium:"endcard",campaign:"fishing"});$e.toast(e==="cancelled"?"\u6C92\u5206\u4EAB\u4E5F\u6C92\u95DC\u4FC2":"\u6230\u5831\u9001\u51FA\u53BB\u4E86")}else await navigator.clipboard.writeText(t+" https://jumi-games.pages.dev/games/fishing/?utm_source=share&utm_medium=endcard&utm_campaign=fishing"),$e.toast("\u6230\u5831\u8907\u88FD\u597D\u4E86")}catch{$e.toast("\u5206\u4EAB\u5931\u6557\uFF0C\u518D\u8A66\u4E00\u6B21")}});window.__fishing={start:()=>$e.start(),reel:()=>$e.reel(),state:()=>$e&&{state:$e.state,sub:$e.sub,score:$e.score,combo:$e.combo,caught:$e.caught,timeLeft:Math.ceil($e.timeLeft),fish:$e.curFish,fails:{...$e.fails},softwareGL:Dh,viewFill:_i.renderer.layout.canvasW?+(_i.renderer.layout.w/_i.renderer.layout.canvasW).toFixed(3):0,endText:document.getElementById("endText")?.textContent||""},forceFish(t){Es[t]&&($e.curFish=t)},forceBite(t){$e.state!=="play"&&$e.start(),Es[t]&&($e.curFish=t),$e.sub="bite",$e.t=Oh,$e.prompt("\u6C89\u4E0B\u53BB\u4E86\uFF01\u5FEB\u62C9\u7AFF\uFF01",!0)},forceEnd(){$e.timeLeft=.01}};
