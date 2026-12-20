var ud=Object.defineProperty;var Qe=(t,e,n)=>()=>{if(n)throw n[0];try{return t&&(e=t(t=0)),e}catch(r){throw n=[r],r}};var hd=(t,e)=>{for(var n in e)ud(t,n,{get:e[n],enumerable:!0})};function Bi(t,e,n){t=Math.max(1,Math.round(+t||0)),e=Math.max(1,Math.round(+e||0));let r=n!==void 0&&n>0?+n:Math.min(t,e)/360,a=`${t}x${e}@${r}`,s=Ui.get(a);if(s)return s;let o=t*e/230400;return s=Object.freeze({w:t,h:e,k:r,area:o,px:(i,l=1)=>i===0?0:Math.sign(i)*Math.max(l,Math.round(Math.abs(i)*r)),len:i=>i*r,count:(i,l=1)=>Math.max(l,Math.round(i*o)),fx:i=>Math.round(i*t),fy:i=>Math.round(i*e)}),Ui.size>64&&Ui.clear(),Ui.set(a,s),s}function ji(t,e,n){let r=Bi(t,e,n);if(!ar[1]&&ar[0]>0&&r.k!==1&&!ar[2]){ar[2]=1;let a=`setFrame(${r.w}, ${r.h}): the frame was asked ${ar[0]} time(s) before it was set, and answered 640 \xD7 360 (unit 1): whatever was built then (kits, figures, feel tables at a module's top level) took its size DEFAULTS at that size and keeps them; this frame's unit is ${Math.round(r.k*1e3)/1e3}. Call setFrame(w, h) FIRST in the module (createApp calls it too, but only when it runs)`;pd.push(a),typeof console<"u"&&console.warn(`[pixelcore] ${a}`)}return ar[1]=1,Bn=r,Bn}function Ln(){return ar[1]||ar[0]++,Bn}function tc(){return Bn}function Te(t){if(t==null)return ar[1]||ar[0]++,Bn;if(typeof t=="number")return t>0?Bi(Bn.w,Bn.h,t):Bn;if(Array.isArray(t)||ArrayBuffer.isView(t)){let e=t;return e.length>=2&&e[0]>0&&e[1]>0?sl(e[0],e[1]):Bn}if(typeof t!="object"&&typeof t!="function")return Bn;if(typeof t.px=="function"&&typeof t.k=="number")return t;if(t.unit!==void 0&&t.unit!==null&&t.unit!==t&&typeof t.unit!="function"){let e=t.unit;if(typeof e!="number"||e>0)return Te(e)}return t.view&&t.view!==t&&typeof t.view=="object"&&t.view.length>=2?Te(t.view):t.viewW>0&&t.viewH>0?sl(t.viewW,t.viewH):typeof t.width=="number"&&typeof t.height=="number"&&t.width>0&&t.height>0&&t.albedo===void 0?sl(t.width,t.height):(ar[1]||ar[0]++,Bn)}function Je(t,e){return!(t>0)||!(e>0)?(ar[1]||ar[0]++,Bn.k):t===Bn.w&&e===Bn.h?Bn.k:Math.min(t,e)/360}function Jr(t,e,n,r){let a=Te(n),s=a.k,o={...t};if(s===1)return o;for(let i of e){let l=o[i];typeof l=="number"?o[i]=l*s:Array.isArray(l)&&(o[i]=l.map(c=>typeof c=="number"?c*s:c))}if(r)for(let i of r){let l=o[i];typeof l=="number"?o[i]=a.px(l):Array.isArray(l)&&(o[i]=l.map(c=>typeof c=="number"?a.px(c):c))}return o}var Ui,Bn,ar,pd,sl,fe=Qe(()=>{Ui=new Map;Bn=Bi(640,360),ar=new Int32Array(3),pd=[];sl=(t,e)=>Math.round(t)===Bn.w&&Math.round(e)===Bn.h?Bn:Bi(t,e)});function cc(t){let e=t.getContext("webgl2",{alpha:!1,antialias:!1,depth:!1,stencil:!1,premultipliedAlpha:!1,preserveDrawingBuffer:!1,powerPreference:"high-performance",desynchronized:!0});if(!e)throw new Error("WebGL2 is required but not available");let n=e.getExtension("EXT_color_buffer_float"),r=e.getExtension("EXT_color_buffer_half_float"),a=e.getExtension("OES_texture_float_linear"),s=e.getExtension("WEBGL_debug_renderer_info"),o={floatTargets:!!(n||r),floatLinear:!!a,maxTextureSize:e.getParameter(e.MAX_TEXTURE_SIZE),maxDrawBuffers:e.getParameter(e.MAX_DRAW_BUFFERS),renderer:String(s?e.getParameter(s.UNMASKED_RENDERER_WEBGL):e.getParameter(e.RENDERER)),software:!1,timerExt:e.getExtension("EXT_disjoint_timer_query_webgl2")};return o.software=/swiftshader|llvmpipe|softpipe|software|basic render/i.test(o.renderer),e.pixelStorei(e.UNPACK_ALIGNMENT,1),e.pixelStorei(e.PACK_ALIGNMENT,1),fc(e),{gl:e,caps:o}}function fc(t){let e=Gi.get(t);if(e)return e.bytes=0,e.sizes=new WeakMap,e.kinds.clear(),e;let n=e={bytes:0,sizes:new WeakMap,kinds:new Map};Gi.set(t,n);let r=a=>{let s=t[a].bind(t);try{t[a]=o=>{if(o){let i=n.sizes.get(o);if(i){n.bytes-=i.b,n.sizes.delete(o);let l=n.kinds.get(i.k);l&&(l.n--,l.bytes-=i.b,l.n<=0&&n.kinds.delete(i.k))}}s(o)}}catch{}};return r("deleteTexture"),r("deleteRenderbuffer"),n}function Md(t,e){switch(e){case t.RGBA16F:case t.RGBA16UI:case t.RGBA16I:return 8;case t.RGBA32F:return 16;case t.R8:return 1;case t.RG8:case t.R16F:return 2;case t.RGB8:return 3;default:return 4}}function uc(t,e,n,r){let a=Gi.get(t)||fc(t);a.sizes.set(e,{b:n,k:r}),a.bytes+=n;let s=a.kinds.get(r);s?(s.n++,s.bytes+=n):a.kinds.set(r,{n:1,bytes:n})}function wd(t,e){switch(e){case t.RGBA8:return"RGBA8";case t.RGBA16F:return"RGBA16F";case t.RGBA16UI:return"RGBA16UI";case t.RG8:return"RG8";case t.R8:return"R8";case t.RG16F:return"RG16F";case t.R16F:return"R16F";case t.RGBA32F:return"RGBA32F";case t.R11F_G11F_B10F:return"R11F_G11F_B10F";case t.RGB8:return"RGB8";default:return"0x"+e.toString(16)}}function hc(t){let e=Gi.get(t);return e?e.bytes:0}function De(t,e,n,r="program"){let a=lc(t,t.VERTEX_SHADER,e,r+".vs"),s=lc(t,t.FRAGMENT_SHADER,n,r+".fs"),o=t.createProgram();if(t.attachShader(o,a),t.attachShader(o,s),t.linkProgram(o),!t.getProgramParameter(o,t.LINK_STATUS)){let d=t.getProgramInfoLog(o);throw t.deleteProgram(o),new Error(`[gl] link failed for ${r}: ${d}`)}t.deleteShader(a),t.deleteShader(s);let i={},l={},c=t.getProgramParameter(o,t.ACTIVE_UNIFORMS);for(let d=0;d<c;d++){let m=t.getActiveUniform(o,d);if(!m)continue;let x=m.name.replace(/\[0\]$/,""),E=t.getUniformLocation(o,m.name);i[x]=E,l[x]=gd(t,m.type,m.size,E)}let f={},u=t.getProgramParameter(o,t.ACTIVE_ATTRIBUTES);for(let d=0;d<u;d++){let m=t.getActiveAttrib(o,d);m&&(f[m.name]=t.getAttribLocation(o,m.name))}return{program:o,loc:i,attr:f,use(){t.useProgram(o)},set(d){for(let m in d){let x=l[m];x&&x(d[m])}}}}function mc(t,e){dc.set(t,e||"")}function lc(t,e,n,r){let a=t.createShader(e),s=dc.get(t);if(s){let o=/^\s*#version[^\n]*\n/.exec(n);o&&(n=o[0]+s+(s.endsWith(`
`)?"":`
`)+n.slice(o[0].length))}if(t.shaderSource(a,n),t.compileShader(a),!t.getShaderParameter(a,t.COMPILE_STATUS)){let o=t.getShaderInfoLog(a)||"",i=n.split(`
`).map((l,c)=>String(c+1).padStart(4)+": "+l).join(`
`);throw t.deleteShader(a),new Error(`[gl] compile failed for ${r}:
${o}
${i}`)}return a}function gd(t,e,n,r){let a=n>1;switch(e){case t.FLOAT:return a?s=>t.uniform1fv(r,s):s=>t.uniform1f(r,s);case t.FLOAT_VEC2:return s=>t.uniform2fv(r,s);case t.FLOAT_VEC3:return s=>t.uniform3fv(r,s);case t.FLOAT_VEC4:return s=>t.uniform4fv(r,s);case t.INT:case t.BOOL:return a?s=>t.uniform1iv(r,s):s=>t.uniform1i(r,s);case t.INT_VEC2:case t.BOOL_VEC2:return s=>t.uniform2iv(r,s);case t.INT_VEC3:case t.BOOL_VEC3:return s=>t.uniform3iv(r,s);case t.INT_VEC4:case t.BOOL_VEC4:return s=>t.uniform4iv(r,s);case t.FLOAT_MAT2:return s=>t.uniformMatrix2fv(r,!1,s);case t.FLOAT_MAT3:return s=>t.uniformMatrix3fv(r,!1,s);case t.FLOAT_MAT4:return s=>t.uniformMatrix4fv(r,!1,s);case t.SAMPLER_2D:case t.SAMPLER_3D:case t.SAMPLER_2D_ARRAY:case t.INT_SAMPLER_2D:case t.UNSIGNED_INT_SAMPLER_2D:{let s=e===t.SAMPLER_3D?t.TEXTURE_3D:e===t.SAMPLER_2D_ARRAY?t.TEXTURE_2D_ARRAY:t.TEXTURE_2D;return o=>{if(typeof o=="number"){t.uniform1i(r,o);return}t.activeTexture(t.TEXTURE0+o.unit),t.bindTexture(o.target||s,o.tex),t.uniform1i(r,o.unit)}}default:return()=>{throw new Error("[gl] unsupported uniform type 0x"+e.toString(16))}}}function nn(t,e){let n=t.createTexture(),r=e.depth?t.TEXTURE_3D:t.TEXTURE_2D,a=e.internalFormat??t.RGBA8,s=e.format??t.RGBA,o=e.type??t.UNSIGNED_BYTE,i=e.filter??t.NEAREST,l=e.wrap??t.CLAMP_TO_EDGE;return t.bindTexture(r,n),e.depth?(t.texImage3D(r,0,a,e.width,e.height,e.depth,0,s,o,e.data??null),t.texParameteri(r,t.TEXTURE_WRAP_R,l)):t.texImage2D(r,0,a,e.width,e.height,0,s,o,e.data??null),t.texParameteri(r,t.TEXTURE_MIN_FILTER,i),t.texParameteri(r,t.TEXTURE_MAG_FILTER,i),t.texParameteri(r,t.TEXTURE_WRAP_S,l),t.texParameteri(r,t.TEXTURE_WRAP_T,l),uc(t,n,e.width*e.height*(e.depth||1)*Md(t,a),`${e.width}x${e.height}${e.depth?"x"+e.depth:""} ${wd(t,a)}`),n}function _e(t,e){let n=e.attachments??[{}],r=t.createFramebuffer();t.bindFramebuffer(t.FRAMEBUFFER,r);let a=n.map((l,c)=>{let f=nn(t,{width:e.width,height:e.height,...l});return t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+c,t.TEXTURE_2D,f,0),f}),s=null;e.depth&&(s=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,s),t.renderbufferStorage(t.RENDERBUFFER,t.DEPTH_COMPONENT24,e.width,e.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.RENDERBUFFER,s),s&&uc(t,s,e.width*e.height*4,`${e.width}x${e.height} depth`));let o=t.checkFramebufferStatus(t.FRAMEBUFFER);if(o!==t.FRAMEBUFFER_COMPLETE)throw new Error("[gl] framebuffer incomplete: 0x"+o.toString(16));t.bindFramebuffer(t.FRAMEBUFFER,null);let i=a.map((l,c)=>t.COLOR_ATTACHMENT0+c);return{fbo:r,tex:a,depth:s,width:e.width,height:e.height,bind(){t.bindFramebuffer(t.FRAMEBUFFER,r),t.viewport(0,0,e.width,e.height),t.drawBuffers(i)},dispose(){t.deleteFramebuffer(r),a.forEach(l=>t.deleteTexture(l)),s&&t.deleteRenderbuffer(s)}}}function Be(t){t.bindVertexArray(null),t.drawArrays(t.TRIANGLES,0,3)}function Er(t,e){return e.floatTargets?{internalFormat:t.RGBA16F,format:t.RGBA,type:t.HALF_FLOAT}:{internalFormat:t.RGBA8,format:t.RGBA,type:t.UNSIGNED_BYTE}}function pc(t,e){let r=e.timerExt,a={},s=[],o=[],i=[],l=null;return{results:a,get pendingCount(){return o.length},get poolSize(){return s.length},begin(c){if(!r||l||o.length>=64)return;let f=s.length?s.pop():t.createQuery();if(!f)return;t.beginQuery(r.TIME_ELAPSED_EXT,f),l=f;let u=i.length?i.pop():{name:"",q:null};u.name=c,u.q=f,o.push(u)},end(){!r||!l||(t.endQuery(r.TIME_ELAPSED_EXT),l=null)},poll(){if(!r||o.length===0)return a;let c=t.getParameter(r.GPU_DISJOINT_EXT),f=0;for(let u=0;u<o.length;u++){let d=o[u],m=d.q;m!==l&&t.getQueryParameter(m,t.QUERY_RESULT_AVAILABLE)?(c||(a[d.name]=t.getQueryParameter(m,t.QUERY_RESULT)/1e6),s.push(m),d.q=null,i.push(d)):o[f++]=d}return o.length=f,a},dispose(){l&&(t.endQuery(r.TIME_ELAPSED_EXT),l=null);for(let c of o)c.q&&t.deleteQuery(c.q);for(let c of s)t.deleteQuery(c);o.length=0,s.length=0,i.length=0}}}var Gi,Ve,dc,Wn=Qe(()=>{Gi=new WeakMap;Ve=`#version 300 es
precision highp float;
out vec2 v_uv;
void main() {
  vec2 p = vec2(float((gl_VertexID << 1) & 2), float(gl_VertexID & 2));
  v_uv = p;
  gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0);
}`;dc=new WeakMap});function Pa(t){if(typeof t=="number"){if(!(t>=0&&t<32))throw new RangeError(`materialId: id ${t} is outside 0..31`);return t|0}if(!t)return 0;let e=Hi(t.receive,1,2),n=Hi(t.gloss,0,1),r=Hi(t.transl,0,1),a=Hi(t.reflect,0,1),s=e+n*64+r*64*32+a*64*32*32+(t.unlit?2048*32*32:0),o=xc.get(s);if(o!==void 0)return o;if(Po>=32)throw new RangeError("materialId: more than 32 distinct materials (light props are held in 1/16 steps: merge the ones that differ by less)");let i=Po++,l=i*8;return ta[l]=e/Da,ta[l+1]=n/Da,ta[l+2]=r/Da,ta[l+3]=a/Da,ta[l+4]=t.unlit?1:0,xc.set(s,i),Mc++,i}function wc(){for(let t=1;t<Po;t++)if(ta[t*8+4]>.5)return!0;return!1}function ml(t=new Uint8Array(256)){for(let e=0;e<32;e++){let n=e*8,r=ta,a=e<Po;t[e*4]=Math.round((a?r[n]:1)*112),t[e*4+1]=Math.round(r[n+1]*255),t[e*4+2]=Math.round(r[n+2]*255),t[e*4+3]=Math.round(r[n+3]*255);let s=(32+e)*4;t[s]=r[n+4]>.5?255:0,t[s+1]=0,t[s+2]=0,t[s+3]=0}return t}var yc,ta,Da,xc,Po,Mc,Hi,Wi,dl,ea=Qe(()=>{yc=2.2767857142857144,ta=new Float32Array(256);ta[0]=1;Da=16,xc=new Map([[Da,0]]),Po=1,Mc=1,Hi=(t,e,n)=>{let r=t==null?e:+t;return Math.max(0,Math.min(n*Da,Math.round((r===r?r:e)*Da)))};Wi=()=>Po,dl=()=>Mc});function Uo(t=Co,e={}){let n=[];for(let M of Object.keys(t)){let y=t[M];if(!y||typeof y.z!="number"||!(y.z>0&&y.z<=1))throw new Error(`depth band ${M}: z must be in (0, 1]`);n.push({name:M,z:y.z,parallax:typeof y.parallax=="number"?y.parallax:1})}for(let M of bd)if(!n.some(y=>y.name===M))throw new Error(`depth model needs a ${M} band`);n.sort((M,y)=>M.z-y.z);let r={},a={};for(let M of n)r[M.name]=M.z,a[M.name]=M.parallax;let s=r.WALL,o=r.FRONT,i=n.filter(M=>M.z>s&&M.parallax!==1&&M.z<.97),l=n.filter(M=>M.z>=.97),c=i.length?i[i.length-1].z:s,f=(M,y)=>(M+y)/2,u=e.bgStart??(i.length?f(s,i[0].z):f(s,1)),d=i.length>1?f(i[0].z,i[1].z):2,m=i.length>2?f(i[1].z,i[2].z):2,x=[];for(let M=0;M<n.length;M++){let y=n[M],S=n[M+1];if(!S){x.push([1/0,y.parallax]);break}S.parallax!==y.parallax&&x.push([f(y.z,S.z),y.parallax])}let E=M=>{for(let[y,S]of x)if(M<y)return S;return x[x.length-1][1]},_=Sn(x[x.length-1][1]);for(let M=x.length-2;M>=0;M--)_=`(z) < ${Sn(x[M][0])} ? ${Sn(x[M][1])} : ${_}`;let w={playMin:e.playMin??o-.05,playMax:e.playMax??s,behind:e.behind??s+.02,frameZ:e.frameZ??.18,fullFg:e.fullFg??o-.02,skyZ:e.skyZ??.97,airZ:e.airZ??.5,tol:e.tol??.045},z=Math.round(r.HERO*255),p=Math.round(r.ACTOR*255),h=[`#define Z_FRONT ${Sn(o)}`,`#define Z_WALL ${Sn(s)}`,`#define Z_FAR ${Sn(c)}`,`#define Z_SURFACE ${Sn(r.SURFACE)}`,`#define PLAY_Z_MIN ${Sn(w.playMin)}`,`#define PLAY_Z_MAX ${Sn(w.playMax)}`,`#define Z_BEHIND ${Sn(w.behind)}`,`#define Z_FRAME ${Sn(w.frameZ)}`,`#define Z_FULL_FG ${Sn(w.fullFg)}`,`#define Z_BG_START ${Sn(u)}`,`#define Z_BG_SPLIT1 ${Sn(d)}`,`#define Z_BG_SPLIT2 ${Sn(m)}`,`#define Z_AIR ${Sn(w.airZ)}`,`#define CLS_TOL ${Sn(w.tol)}`,`#define ZB_ACTOR_MIN ${Sn(z-1)}`,`#define ZB_ACTOR_MAX ${Sn(p+1)}`,`#define ZB_HERO_MAX ${Sn(z+1.5)}`,`#define PARALLAX_OF(z) (${_})`].join(`
`)+`
`;return Object.freeze({Z:Object.freeze(r),PARALLAX:Object.freeze(a),bands:Object.freeze(n),...w,bgStart:u,bgSplit1:d,bgSplit2:m,far:c,zToByte:hn,byteToZ:_d,parallaxOf:E,glsl:h,parallaxGlsl:_})}var Co,bd,Sn,na,hn,_d,pn,jn,T2,S2,E2,cn=Qe(()=>{Co=Object.freeze({NEAR:{z:.06,parallax:1.25},FORE:{z:.14,parallax:1.1},FRONT:{z:.3},HERO:{z:.36},ACTOR:{z:.38},SURFACE:{z:.42},PROP:{z:.46},WALL:{z:.56},BG1:{z:.68,parallax:.75},BG2:{z:.8,parallax:.5},BG3:{z:.92,parallax:.25},SKY:{z:1,parallax:.05}}),bd=["FRONT","HERO","ACTOR","SURFACE","WALL"],Sn=t=>Number.isInteger(t)?t.toFixed(1):String(t),na=.97,hn=t=>Math.max(1,Math.min(255,Math.round(t*255))),_d=t=>t/255;pn=Uo(),jn=pn.Z,T2=pn.PARALLAX,S2=pn.playMin,E2=pn.playMax});var Rn,Vi,zr,ya,Yi,Ki,ra,Zi,Fr=Qe(()=>{Rn=`#version 300 es
precision highp float;
precision highp int;
precision highp sampler2D;
precision mediump sampler3D;
`,Vi=`
// depth defines: see depth.js (Z_FRONT, Z_WALL, PLAY_Z_MIN, PLAY_Z_MAX, \u2026)
`,zr=`
vec3 srgbToLinear(vec3 c) {
  return mix(c / 12.92, pow((c + 0.055) / 1.055, vec3(2.4)), step(vec3(0.04045), c));
}
vec3 linearToSrgb(vec3 c) {
  c = max(c, vec3(0.0));
  return mix(c * 12.92, 1.055 * pow(c, vec3(1.0 / 2.4)) - 0.055, step(vec3(0.0031308), c));
}
float luma(vec3 c) { return dot(c, vec3(0.2126, 0.7152, 0.0722)); }
`,ya=`
const int BAYER4[16] = int[16](0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5);
float bayer4(ivec2 p) { return (float(BAYER4[(p.y & 3) * 4 + (p.x & 3)]) + 0.5) / 16.0; }
`,Yi=`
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
`,Ki=`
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
`,ra=`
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
`,Zi=`
vec2 homeView(vec2 lp, vec2 par, vec2 range, out vec2 homeCam) {
  homeCam = clamp((lp - VIEW_HALF) / max(par, vec2(1.0e-3)), vec2(0.0), range);
  return lp - homeCam * par;
}
`});var pl,gc,Qi,Ji,ts,bc,xl,yl,_c,vc,kc,Ac=Qe(()=>{Fr();pl=0,gc=1,Qi=2,Ji=3,ts=4,bc=5,xl=6,yl=7,_c=`
#define T_RECT 0
#define T_RECT_ROT 1
#define T_LINE 2
#define T_CAPSULE 3
#define T_CIRCLE 4
#define T_ELLIPSE 5
#define T_QUAD 6
#define T_TRI 7
`,vc=`#version 300 es
precision highp float;
precision highp int;
${_c}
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
`,kc=`${Rn}
${_c}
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
${Ki}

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
`});function Xn(t){let e={...t},n=0;t.z!==void 0&&(n|=io,e._zb=hn(t.z)),t.occ!==void 0&&(n|=$o,e._occ=lo(t.occ)),t.emis!==void 0&&(n|=Go,e._emis=lo(t.emis)),t.shade!==void 0&&(n|=Ho,e._shade=t.shade==="round"?1:t.shade==="bevel"?2:0),t.outline!==void 0&&(n|=Wo,e._outline=t.outline===null||t.outline===!1||t.outline<0?-1:t.outline|0);let r=Ed(t);return r!==-2&&(n|=Vo,e._egi=r),t.mat!==void 0&&(n|=Yo,e._mat=Pa(t.mat)),e._m=n,Object.freeze(e)}var vd,rs,Bo,ro,jo,kd,Ml,Ma,so,or,lo,Ad,Td,ao,Xo,pr,qo,es,aa,xr,oa,ns,ia,oo,wa,Tc,Sd,Ed,io,$o,Go,Ho,Wo,Vo,Yo,wl,co,as,Vn=Qe(()=>{ea();Wn();cn();Ac();vd=hn(jn.ACTOR),rs=12,Bo=rs*4,ro=64<<16,jo=8388608,kd=16<<24,Ml=32<<24,Ma=.75,so=6,or=(t,e)=>t>>16&255|t&65280|(t&255)<<16|e<<24,lo=t=>t===!0?255:t<0?0:t>255?255:t|0,Ad=t=>{let e=t.z;return e!==void 0?hn(e):-1},Td=t=>{let e=t.emis;return e!==void 0?lo(e):-1},ao=new Float64Array(2),Xo=0,pr=1,qo=2,es=3,aa=4,xr=5,oa=6,ns=7,ia=8,oo=9,wa=10,Tc=14,Sd=t=>1+Math.round((t<0?0:t>255?255:t)*Tc/255),Ed=t=>t.emisGI!==void 0?t.emisGI===null||t.emisGI===!1||t.emisGI<0?-1:t.emisGI>255?255:t.emisGI|0:t.noGI!==void 0?t.noGI?0:-1:-2,io=1,$o=2,Go=4,Ho=8,Wo=16,Vo=32,Yo=64;wl=class{constructor(e){this._m=0,this._zb=0,this._occ=0,this._emis=0,this._shade=0,this._outline=-1,this._egi=-1,this._mat=0,this._v=new Float64Array(3),this._sh="flat",this._ol=null,this._eg=null,e&&(e.z!==void 0&&(this.z=e.z),e.occ!==void 0&&(this.occ=e.occ),e.emis!==void 0&&(this.emis=e.emis),e.shade!==void 0&&(this.shade=e.shade),e.outline!==void 0&&(this.outline=e.outline),e.mat!==void 0&&(this.mat=e.mat),e.emisGI!==void 0?this.emisGI=e.emisGI:e.noGI!==void 0&&(this.noGI=e.noGI))}get z(){return this._m&io?this._v[0]:void 0}set z(e){if(e===void 0){this._m&=~io;return}this._m|=io,this._v[0]=e,this._zb=hn(e)}get zb(){return this._zb}set zb(e){this._m|=io,this._zb=e|0,this._v[0]=(e|0)/255}get mat(){return this._m&Yo?this._mat:void 0}set mat(e){if(e===void 0){this._m&=~Yo;return}this._m|=Yo,this._mat=Pa(e)}get occ(){return this._m&$o?this._v[1]:void 0}set occ(e){if(e===void 0){this._m&=~$o;return}this._m|=$o,this._v[1]=e===!0?255:+e,this._occ=lo(e)}get emis(){return this._m&Go?this._v[2]:void 0}set emis(e){if(e===void 0){this._m&=~Go;return}this._m|=Go,this._v[2]=e===!0?255:+e,this._emis=lo(e)}get shade(){return this._m&Ho?this._sh:void 0}set shade(e){if(e===void 0){this._m&=~Ho;return}this._m|=Ho,this._sh=e,this._shade=e==="round"?1:e==="bevel"?2:0}get outline(){return this._m&Wo?this._ol:void 0}set outline(e){if(e===void 0){this._m&=~Wo;return}this._m|=Wo,this._ol=e,this._outline=e===null||e===!1||e<0?-1:e|0}get emisGI(){return this._m&Vo?this._eg:void 0}set emisGI(e){if(e===void 0){this._m&=~Vo;return}this._m|=Vo,this._eg=e,this._egi=e===null||e===!1||e<0?-1:e>255?255:e|0}get noGI(){}set noGI(e){e!==void 0&&(this.emisGI=e?0:null)}},co=t=>new wl(t),as=class{constructor(e=4096){this._cap=e,this._defZB=vd,this._buf=new ArrayBuffer(e*Bo),this._f=new Float32Array(this._buf),this._u=new Uint32Array(this._buf),this.count=0,this.lastCount=0,this._scratch=new Float32Array(256),this._sx=new Float32Array(128),this._sy=new Float32Array(128),this._sw=new Float64Array(128),this._lb=new Float64Array(so*64),this.hasEmissive=!1,this._uploaded=0,this._s=new Int32Array(12),this._s[aa]=-1,this._s[ia]=-1,this.resetStyle(),this._gl=null,this._prog=null,this._vao=null,this._vbo=null}get defaultZ(){return this._defZB/255}set defaultZ(e){this._defZB=hn(e)}resetStyle(){return this._s[Xo]=this._defZB,this._s[ns]=0,this._s[qo]=0,this._s[es]=0,this._s[aa]=-1,this._s[ia]=-1,this._s[oo]=0,this._restyle(),this}style(e){let n=e._m;if(n!==void 0){let f=e;return n&io&&(this._s[Xo]=f._zb),n&$o&&(this._s[ns]=f._occ),n&Go&&(this._s[qo]=f._emis),n&Ho&&(this._s[es]=f._shade),n&Wo&&(this._s[aa]=f._outline),n&Vo&&(this._s[ia]=f._egi),n&Yo&&(this._s[oo]=f._mat),this._restyle(),this}let r=e,a=this._s,s=r.occ,o=r.shade,i=r.outline,l=r.emisGI;if("z"in r){let f=Ad(r);f>=0&&(a[Xo]=f)}if(s!==void 0&&(a[ns]=lo(s)),"emis"in r){let f=Td(r);f>=0&&(a[qo]=f)}if(o!==void 0&&(a[es]=o==="round"?1:o==="bevel"?2:0),i!==void 0&&(a[aa]=i===null||i===!1||i<0?-1:i),l!==void 0)a[ia]=l===null||l===!1||l<0?-1:l>255?255:l|0;else{let f=r.noGI;f!==void 0&&(a[ia]=f?0:-1)}let c=r.mat;return c!==void 0&&(a[oo]=Pa(c)),this._restyle(),this}styleZ(e,n){return this.style(e),this._s[Xo]=n|0,this._restyle(),this}_restyle(){this._s[pr]=this._s[ia]>=0?Sd(this._s[ia]):this._s[ns],this._s[xr]=(this._s[Xo]|this._s[qo]<<8|this._s[es]<<20|(this._s[aa]>=0?ro:0))>>>0,this._s[wa]=this._s[oo]<<24,this._s[oa]=this._s[aa]>=0?or(this._s[aa],this._s[oo]>0?this._s[oo]:255):this._s[wa]}_next(){return this.count===this._cap&&this._grow(),(this._s[ia]<0?this._s[qo]!==0:this._s[ia]>0)&&(this.hasEmissive=!0),this.count++*rs}_grow(){let e=this._cap*2,n=new ArrayBuffer(e*Bo);new Uint32Array(n).set(this._u),this._buf=n,this._f=new Float32Array(n),this._u=new Uint32Array(n),this._cap=e}hash(){let e=this._u,n=this.count*rs,r=2166136261^this.count,a=0;for(let s=0;s<n;s++){let o=e[s];r=Math.imul(r^o,16777619),a=a+Math.imul(o^s,2654435761)|0}return(r^a>>>7^Math.imul(a,2246822507))&1073741823}clear(){return this.count=0,this.hasEmissive=!1,this}rect(e,n,r,a,s,o=0){if(r<0&&(e+=r,r=-r),a<0&&(n+=a,a=-a),r===0||a===0)return this;let i=this._next(),l=this._f,c=this._u;return o===0?(l[i]=e,l[i+1]=n,l[i+2]=e+r,l[i+3]=n+a,l[i+4]=0,l[i+5]=0,l[i+6]=0,l[i+7]=0,c[i+9]=(this._s[xr]|pl<<16)>>>0):(l[i]=e+r*.5,l[i+1]=n+a*.5,l[i+2]=r*.5,l[i+3]=a*.5,l[i+4]=Math.cos(o),l[i+5]=Math.sin(o),l[i+6]=0,l[i+7]=0,c[i+9]=(this._s[xr]|gc<<16)>>>0),c[i+8]=or(s,this._s[pr]),c[i+10]=this._s[oa],l[i+11]=(r<a?r:a)*.5,this}pixel(e,n,r){let a=this._next(),s=this._f,o=this._u;return e=Math.floor(e),n=Math.floor(n),s[a]=e,s[a+1]=n,s[a+2]=e+1,s[a+3]=n+1,s[a+4]=0,s[a+5]=0,s[a+6]=0,s[a+7]=0,o[a+8]=or(r,this._s[pr]),o[a+9]=(this._s[xr]&~ro|pl<<16)>>>0,o[a+10]=this._s[wa],s[a+11]=.5,this}line(e,n,r,a,s,o){if(!(s>=0&&s<=4096))throw new RangeError(`r.batch.line(x0, y0, x1, y1, width, color): width ${s} is not a px width (PixelBuf.line takes color, width; r.batch.line takes width, color)`);return s>=1.5?this.capsule(e,n,r,a,s*.5,s*.5,o):(this._thin(e,n,r,a,or(o,this._s[pr]),this._s[xr]),this)}_thin(e,n,r,a,s,o){let i=r-e,l=a-n,c=0;if(Math.abs(i)>=Math.abs(l)?i<0:l<0){let m=e;e=r,r=m,m=n,n=a,a=m,c=Ml}let f=this._next(),u=this._f,d=this._u;u[f]=e,u[f+1]=n,u[f+2]=r,u[f+3]=a,u[f+4]=0,u[f+5]=0,u[f+6]=0,u[f+7]=0,d[f+8]=s,d[f+9]=(o&~(ro|jo)|Qi<<16|c)>>>0,d[f+10]=this._s[wa],u[f+11]=.5}capsule(e,n,r,a,s,o,i){return this._capsule(e,n,r,a,s,o,or(i,this._s[pr]),this._s[xr],this._s[oa],0,!0),this}_capsule(e,n,r,a,s,o,i,l,c,f,u){s<0&&(s=0),o<0&&(o=0);let d=s>o?s:o;if(d<Ma){u&&this._thin(e,n,r,a,i,(l|f)>>>0);return}let m=r-e,x=a-n,E=s-o;if(m*m+x*x<=E*E+1e-6){s>=o?this._circle(e,n,s,i,l,c):this._circle(r,a,o,i,l,c);return}let _=this._next(),w=this._f,z=this._u;w[_]=e,w[_+1]=n,w[_+2]=r,w[_+3]=a,w[_+4]=s,w[_+5]=o,w[_+6]=0,w[_+7]=0,z[_+8]=i,z[_+9]=(l|Ji<<16|f|(u&&(s<Ma||o<Ma)?jo:0))>>>0,z[_+10]=c,w[_+11]=d}circle(e,n,r,a){return r<Ma?this.pixel(e,n,a):(this._circle(e,n,r,or(a,this._s[pr]),this._s[xr],this._s[oa]),this)}_circle(e,n,r,a,s,o){let i=this._next(),l=this._f,c=this._u;l[i]=e,l[i+1]=n,l[i+2]=r,l[i+3]=0,l[i+4]=0,l[i+5]=0,l[i+6]=0,l[i+7]=0,c[i+8]=a,c[i+9]=(s|ts<<16)>>>0,c[i+10]=o,l[i+11]=r}ellipse(e,n,r,a,s,o){r<.5&&(r=.5),a<.5&&(a=.5);let i=this._next(),l=this._f,c=this._u;return l[i]=e,l[i+1]=n,l[i+2]=r,l[i+3]=a,l[i+4]=s?Math.cos(s):1,l[i+5]=s?Math.sin(s):0,l[i+6]=0,l[i+7]=0,c[i+8]=or(o,this._s[pr]),c[i+9]=(this._s[xr]|bc<<16)>>>0,c[i+10]=this._s[oa],l[i+11]=r<a?r:a,this}tri(e,n,r,a,s,o,i){let l=(r-e)*(o-n)-(s-e)*(a-n);if(l===0)return this;let c=r-e,f=a-n,u=s-r,d=o-a,m=e-s,x=n-o,E=Math.sqrt(c*c+f*f)+Math.sqrt(u*u+d*d)+Math.sqrt(m*m+x*x),_=or(i,this._s[pr]);return ao[1]=Math.abs(l)/E,l>0?this._poly3(e,n,r,a,s,o,_,7):this._poly3(e,n,s,o,r,a,_,7),this}quad(e,n,r,a,s,o,i,l,c){let f=e*a-r*n+(r*o-s*a)+(s*l-i*o)+(i*n-e*l);if(f===0)return this;let u=r-e,d=a-n,m=s-r,x=o-a,E=i-s,_=l-o,w=e-i,z=n-l,p=Math.sqrt(u*u+d*d)+Math.sqrt(m*m+x*x)+Math.sqrt(E*E+_*_)+Math.sqrt(w*w+z*z),h=or(c,this._s[pr]);return ao[1]=Math.abs(f)/p,f>0?this._poly4(e,n,r,a,s,o,i,l,h,15):this._poly4(e,n,i,l,s,o,r,a,h,15),this}_poly3(e,n,r,a,s,o,i,l){let c=this._next(),f=this._f,u=this._u;f[c]=e,f[c+1]=n,f[c+2]=r,f[c+3]=a,f[c+4]=s,f[c+5]=o,f[c+6]=s,f[c+7]=o,u[c+8]=i,u[c+9]=(this._s[xr]|yl<<16|l<<24)>>>0,u[c+10]=this._s[oa],f[c+11]=ao[1]}_poly4(e,n,r,a,s,o,i,l,c,f){let u=this._next(),d=this._f,m=this._u;d[u]=e,d[u+1]=n,d[u+2]=r,d[u+3]=a,d[u+4]=s,d[u+5]=o,d[u+6]=i,d[u+7]=l,m[u+8]=c,m[u+9]=(this._s[xr]|xl<<16|f<<24)>>>0,m[u+10]=this._s[oa],d[u+11]=ao[1]}_load(e){let n=e.length;if(n===0)return 0;if(ArrayBuffer.isView(e))return this._scratch.length<n&&(this._scratch=new Float32Array(n*2)),this._scratch.set(e),n>>1;let r=e[0];if(typeof r=="number")return this._scratch.length<n&&(this._scratch=new Float32Array(n*2)),this._scratch.set(e),n>>1;let a=n;this._scratch.length<a*2&&(this._scratch=new Float32Array(a*4));let s=this._scratch;if(r.length!==void 0)for(let o=0;o<a;o++){let i=e[o];s[o*2]=i[0],s[o*2+1]=i[1]}else for(let o=0;o<a;o++){let i=e[o];s[o*2]=i.x,s[o*2+1]=i.y}return a}poly(e,n){let r=this._load(e);if(r<3)return this;let a=this._scratch,s=0,o=0;for(let d=0,m=r-1;d<r;m=d++){s+=a[m*2]*a[d*2+1]-a[d*2]*a[m*2+1];let x=a[d*2]-a[m*2],E=a[d*2+1]-a[m*2+1];o+=Math.sqrt(x*x+E*E)}if(s===0)return this;let i=or(n,this._s[pr]),l=Math.abs(s)/o;if(s<0)for(let d=0,m=r-1;d<m;d++,m--){let x=a[d*2];a[d*2]=a[m*2],a[m*2]=x,x=a[d*2+1],a[d*2+1]=a[m*2+1],a[m*2+1]=x}let c=this._s[xr],f=this._s[oa],u=1;for(;u+2<r;){let d=6|(u===1?1:0)|(u+2===r-1?8:0),m=u*2,x=this._next(),E=this._f,_=this._u;E[x]=a[0],E[x+1]=a[1],E[x+2]=a[m],E[x+3]=a[m+1],E[x+4]=a[m+2],E[x+5]=a[m+3],E[x+6]=a[m+4],E[x+7]=a[m+5],_[x+8]=i,_[x+9]=(c|xl<<16|d<<24)>>>0,_[x+10]=f,E[x+11]=l,u+=2}if(u+1<r){let d=u*2,m=this._next(),x=this._f,E=this._u;x[m]=a[0],x[m+1]=a[1],x[m+2]=a[d],x[m+3]=a[d+1],x[m+4]=a[d+2],x[m+5]=a[d+3],x[m+6]=a[d+2],x[m+7]=a[d+3],E[m+8]=i,E[m+9]=(c|yl<<16|(6|(u===1?1:0))<<24)>>>0,E[m+10]=f,x[m+11]=l}return this}strip(e,n,r){let a=this._load(e);if(a<2)return this;this._sx.length<a&&(this._sx=new Float32Array(a*2),this._sy=new Float32Array(a*2));let s=this._scratch,o=this._sx,i=this._sy;for(let f=0;f<a;f++)o[f]=s[f*2],i[f]=s[f*2+1];if(typeof n=="number")return this.polyline(o,i,a,n,r);let l=typeof n=="function"?a:n.length;this._sw.length<(l>a?l:a)&&(this._sw=new Float64Array((l>a?l:a)*2));let c=this._sw;if(typeof n=="function"){let f=1/(a-1);c[0]=n(0);for(let u=1;u<a;u++)c[u]=n(u*f)}else c.set(n);return this.polyline(o,i,a,c,r)}polyline(e,n,r,a,s,o=0){if(r<2)return this;if(!ArrayBuffer.isView(e)||!ArrayBuffer.isView(n)){let u=e.length>n.length?e.length:n.length;this._sx.length<u&&(this._sx=new Float32Array(u*2),this._sy=new Float32Array(u*2)),this._sx.set(e),this._sy.set(n),e=this._sx,n=this._sy}if(typeof a!="number"&&!ArrayBuffer.isView(a)){let u=a.length;this._sw.length<u&&(this._sw=new Float64Array(u*2)),this._sw.set(a),a=this._sw}let i=or(s,this._s[pr]),l=(this._s[xr]&~ro)>>>0,c=r>2?kd:0,f=typeof a=="number"?null:a;return ao[0]=typeof a=="number"?a:0,this._s[aa]>=0?(this._chainXY(e,n,r,o,f,or(this._s[aa],this._s[pr]),(l&-65281)>>>0,c,0,!0),this._chainXY(e,n,r,o,f,i,l,c,1,!1)):this._chainXY(e,n,r,o,f,i,l,c,0,!0),this}_chainXY(e,n,r,a,s,o,i,l,c,f){let u=((i|l)&~(ro|jo))>>>0,d=ao[0]*.5-c,m=Math.max(0,s!==null?s[a]*.5-c:d);for(let x=0;x+1<r;x++){let E=a+x,_=Math.max(0,s!==null?s[E+1]*.5-c:d),w=e[E],z=n[E],p=e[E+1],h=n[E+1],M=m>_?m:_,y=p-w,S=h-z,P=m-_;if(M<Ma){if(f){let b=0;if(Math.abs(y)>=Math.abs(S)?y<0:S<0){let G=w;w=p,p=G,G=z,z=h,h=G,b=Ml}let q=this._next(),D=this._f,U=this._u;D[q]=w,D[q+1]=z,D[q+2]=p,D[q+3]=h,D[q+4]=0,D[q+5]=0,D[q+6]=0,D[q+7]=0,U[q+8]=o,U[q+9]=(u|Qi<<16|b)>>>0,U[q+10]=this._s[wa],D[q+11]=.5}}else if(y*y+S*S<=P*P+1e-6){let b=this._next(),q=this._f,D=this._u;q[b]=m>=_?w:p,q[b+1]=m>=_?z:h,q[b+2]=M,q[b+3]=0,q[b+4]=0,q[b+5]=0,q[b+6]=0,q[b+7]=0,D[b+8]=o,D[b+9]=(i|ts<<16)>>>0,D[b+10]=this._s[wa],q[b+11]=M}else{let b=this._next(),q=this._f,D=this._u;q[b]=w,q[b+1]=z,q[b+2]=p,q[b+3]=h,q[b+4]=m,q[b+5]=_,q[b+6]=0,q[b+7]=0,D[b+8]=o,D[b+9]=(i|Ji<<16|l|(f&&(m<Ma||_<Ma)?jo:0))>>>0,D[b+10]=this._s[wa],q[b+11]=M}m=_}}lines(e,n,r=-1,a=0){if(!ArrayBuffer.isView(e)){let u=e.length;this._lb.length<u&&(this._lb=new Float64Array(u*2)),this._lb.set(e),e=this._lb}let s=this._s[pr],o=this._s[xr],i=this._s[oa],l=(o&~(ro|jo))>>>0,c=r>=0,f=c?or(r|0,s):0;for(let u=0;u<n;u++){let d=(a+u)*so,m=e[d],x=e[d+1],E=e[d+2],_=e[d+3],w=e[d+4]*.5,z=c?f:or(e[d+5]|0,s),p=E-m,h=_-x;if(w<Ma){let M=0;if(Math.abs(p)>=Math.abs(h)?p<0:h<0){let b=m;m=E,E=b,b=x,x=_,_=b,M=Ml}let y=this._next(),S=this._f,P=this._u;S[y]=m,S[y+1]=x,S[y+2]=E,S[y+3]=_,S[y+4]=0,S[y+5]=0,S[y+6]=0,S[y+7]=0,P[y+8]=z,P[y+9]=(l|Qi<<16|M)>>>0,P[y+10]=this._s[wa],S[y+11]=.5}else if(p*p+h*h<=1e-6){let M=this._next(),y=this._f,S=this._u;y[M]=m,y[M+1]=x,y[M+2]=w,y[M+3]=0,y[M+4]=0,y[M+5]=0,y[M+6]=0,y[M+7]=0,S[M+8]=z,S[M+9]=(o|ts<<16)>>>0,S[M+10]=i,y[M+11]=w}else{let M=this._next(),y=this._f,S=this._u;y[M]=m,y[M+1]=x,y[M+2]=E,y[M+3]=_,y[M+4]=w,y[M+5]=w,y[M+6]=0,y[M+7]=0,S[M+8]=z,S[M+9]=(o|Ji<<16)>>>0,S[M+10]=i,y[M+11]=w}}return this}init(e){this._gl=e,this._prog=De(e,vc,kc,"batch"),this._vao=e.createVertexArray(),this._vbo=e.createBuffer(),e.bindVertexArray(this._vao),e.bindBuffer(e.ARRAY_BUFFER,this._vbo);let n=(r,a,s,o,i,l=!1)=>{e.enableVertexAttribArray(r),l?e.vertexAttribIPointer(r,a,s,Bo,i):e.vertexAttribPointer(r,a,s,o,Bo,i),e.vertexAttribDivisor(r,1)};n(0,4,e.FLOAT,!1,0),n(1,4,e.FLOAT,!1,16),n(2,4,e.UNSIGNED_BYTE,!0,32),n(3,4,e.UNSIGNED_BYTE,!1,36,!0),n(4,4,e.UNSIGNED_BYTE,!0,40),n(5,1,e.FLOAT,!1,44),e.bindVertexArray(null),e.bindBuffer(e.ARRAY_BUFFER,null)}flush(e,n,r,a){let s=this._gl,o=this.count;return this.lastCount=o,!s||!this._prog||o===0?0:(s.bindVertexArray(this._vao),s.bindBuffer(s.ARRAY_BUFFER,this._vbo),s.bufferData(s.ARRAY_BUFFER,this._cap*Bo,s.STREAM_DRAW),s.bufferSubData(s.ARRAY_BUFFER,0,this._u,0,o*rs),s.useProgram(this._prog.program),s.uniform2f(this._prog.loc.u_origin,e,n),s.uniform2f(this._prog.loc.u_bufSize,r,a),s.drawArraysInstanced(s.TRIANGLE_STRIP,0,4,o),s.bindVertexArray(null),this._uploaded=o,o)}redraw(e,n,r,a){let s=this._gl,o=this._uploaded<this.count?this._uploaded:this.count;return!s||!this._prog||o===0?0:(s.bindVertexArray(this._vao),s.useProgram(this._prog.program),s.uniform2f(this._prog.loc.u_origin,e,n),s.uniform2f(this._prog.loc.u_bufSize,r,a),s.drawArraysInstanced(s.TRIANGLE_STRIP,0,4,o),s.bindVertexArray(null),o)}dispose(){let e=this._gl;e&&(this._prog&&e.deleteProgram(this._prog.program),this._vao&&e.deleteVertexArray(this._vao),this._vbo&&e.deleteBuffer(this._vbo),this._prog=null,this._vao=null,this._vbo=null,this._gl=null)}}});function Ec(t,e){gl.set(t,e),Ko.delete(t),fo.delete(t)}function zd(t){return[sa(t>>16&255),sa(t>>8&255),sa(t&255)]}function zc(t,e,n){let r=Math.cbrt(.4122214708*t+.5363325363*e+.0514459929*n),a=Math.cbrt(.2119034982*t+.6806995451*e+.1073969566*n),s=Math.cbrt(.0883024619*t+.2817188376*e+.6299787005*n);la[0]=.2104542553*r+.793617785*a-.0040720468*s,la[1]=1.9779984951*r-2.428592205*a+.4505937099*s,la[2]=.0259040371*r+.7827717662*a-.808675766*s}function Fc(t,e={}){let n=typeof performance<"u"?()=>performance.now():()=>0,r=e.size??64,a=e.maxDitherDist??.25,s=e.deadZone??.08,o=e.chromaWeight??4,i=Math.min(256,t.length);if(i<1)throw new Error("[palette] empty palette");let l=n(),c=new Uint8Array(256*4),f=new Float64Array(i*3);for(let G=0;G<i;G++){let Z=t[G],Q=Z>>16&255,K=Z>>8&255,B=Z&255;c[G*4]=Q,c[G*4+1]=K,c[G*4+2]=B,c[G*4+3]=255,zc(sa(Q),sa(K),sa(B)),f[G*3]=la[0],f[G*3+1]=la[1],f[G*3+2]=la[2]}let u=Array.from({length:i},(G,Z)=>Z).sort((G,Z)=>f[G*3]-f[Z*3]),d=new Float64Array(i),m=new Float64Array(i),x=new Float64Array(i),E=new Int32Array(i);for(let G=0;G<i;G++){let Z=u[G];d[G]=f[Z*3],m[G]=f[Z*3+1],x[G]=f[Z*3+2],E[G]=Z}let _=new Int32Array(i+1),w=[],z=[];for(let G=0;G<i;G++){_[G]=w.length;for(let Z=0;Z<i;Z++){if(Z===G)continue;let Q=f[G*3]-f[Z*3],K=(f[G*3+1]-f[Z*3+1])*o,B=(f[G*3+2]-f[Z*3+2])*o,j=Q*Q+K*K+B*B;if(j>1e-10&&j<=a*a){let g=f[Z*3]-f[G*3],v=f[Z*3+1]-f[G*3+1],A=f[Z*3+2]-f[G*3+2];w.push(Z),z.push(g,v,A,g*g+v*v+A*A)}}}_[i]=w.length;let p=Int32Array.from(w),h=Float64Array.from(z),M=new Float64Array(r);for(let G=0;G<r;G++){let Z=(G+.5)/r;M[G]=Z<=.04045?Z/12.92:Math.pow((Z+.055)/1.055,2.4)}let y=new Uint8Array(r*r*r*4),S={size:r,data:y,palette:c,count:i,buildMs:0},P=0,b=!1,q=n()-l;function D(G){let Z=G*r*r*4,Q=M[G];for(let K=0;K<r;K++){let B=M[K],j=-1;for(let g=0;g<r;g++,Z+=4){let v=M[g],A=Math.cbrt(.4122214708*v+.5363325363*B+.0514459929*Q),N=Math.cbrt(.2119034982*v+.6806995451*B+.1073969566*Q),$=Math.cbrt(.0883024619*v+.2817188376*B+.6299787005*Q),H=.2104542553*A+.793617785*N-.0040720468*$,X=1.9779984951*A-2.428592205*N+.4505937099*$,nt=.0259040371*A+.7827717662*N-.808675766*$,T=0,F=i;for(;T<F;){let vt=T+F>>1;d[vt]<H?T=vt+1:F=vt}let C=T,V=T-1,st=0,At=1/0;if(j>=0){let vt=f[j*3]-H,Gt=X-f[j*3+1],wt=nt-f[j*3+2];At=(vt*vt+Gt*Gt+wt*wt)*(1+1e-12)+1e-300}for(;;){let vt=!1;if(C<i){let Gt=d[C]-H;if(Gt*Gt<At){let wt=X-m[C],Ht=nt-x[C],Y=Gt*Gt+wt*wt+Ht*Ht;Y<At&&(At=Y,st=E[C]),C++,vt=!0}else C=i}if(V>=0){let Gt=d[V]-H;if(Gt*Gt<At){let wt=X-m[V],Ht=nt-x[V],Y=Gt*Gt+wt*wt+Ht*Ht;Y<At&&(At=Y,st=E[V]),V--,vt=!0}else V=-1}if(!vt)break}j=st;let Rt=st,Bt=0,Dt=At,Et=f[st*3],et=f[st*3+1],Ot=f[st*3+2],rt=H-Et,Lt=X-et,zt=nt-Ot;for(let vt=_[st],Gt=_[st+1];vt<Gt;vt++){let wt=vt*4,Ht=h[wt],Y=h[wt+1],ct=h[wt+2],ht=rt*Ht+Lt*Y+zt*ct;if(ht<=0)continue;let lt=ht/h[wt+3];lt>.5&&(lt=.5);let at=Et+Ht*lt-H,ut=et+Y*lt-X,pt=Ot+ct*lt-nt,gt=at*at+ut*ut+pt*pt;gt<Dt-1e-9&&(Dt=gt,Rt=p[vt],Bt=lt)}Bt<s&&(Bt=0),y[Z]=st,y[Z+1]=Rt,y[Z+2]=Math.round(Bt*510),y[Z+3]=255}}}function U(){let G=Z=>Math.min(r-1,Z*r/255|0);for(let Z=0;Z<i;Z++){let Q=G(c[Z*4]),K=G(c[Z*4+1]),B=G(c[Z*4+2]);for(let g=-1;g<=1;g++)for(let v=-1;v<=1;v++)for(let A=-1;A<=1;A++){let N=Q+A,$=K+v,H=B+g;if(N<0||$<0||H<0||N>=r||$>=r||H>=r)continue;let X=(N+r*($+r*H))*4;y[X]===Z&&(y[X+2]=0)}let j=(Q+r*(K+r*B))*4;y[j]=Z,y[j+1]=Z,y[j+2]=0}}return{lut:S,get done(){return b},get progress(){return b?1:P/(r+1)},step(G=1/0){if(b)return!0;let Z=n();do D(P++);while(P<r&&n()-Z<G);return P>=r&&(U(),b=!0),q+=n()-Z,S.buildMs=q,b}}}function Sc(t,e={}){let n=Fc(t,e);return n.step(1/0),n.lut}function Lc(t,e={}){let n=typeof t=="string"?Ko.get(t):os.get(t);if(n)return Promise.resolve(n);let r=fo.get(t);if(r)return r.promise;let a=typeof t=="string"?gl.get(t):t;if(!a)return Promise.resolve(null);let s=Fc(a),o=e.sliceMs??4,i=(async()=>{for(;!s.done;){if(await Fd(),fo.get(t)!==l)return typeof t=="string"?bl(t):s.lut;s.step(o)}return Rc(t,s.lut),s.lut})(),l={builder:s,promise:i};return fo.set(t,l),i}function Rc(t,e){fo.delete(t),typeof t=="string"?Ko.set(t,e):os.set(t,e)}function bl(t){let e=fo.get(t);if(e)return e.builder.step(1/0),Rc(t,e.builder.lut),e.builder.lut;if(typeof t=="string"){let r=Ko.get(t);if(!r){let a=gl.get(t);if(!a)return null;r=Sc(a),Ko.set(t,r)}return r}let n=os.get(t);return n||(n=Sc(t),os.set(t,n)),n}function Zo(t){return zc(sa(t>>16&255),sa(t>>8&255),sa(t&255)),[la[0],la[1],la[2]]}function is(t,e,n){let r=(t+.3963377774*e+.2158037573*n)**3,a=(t-.1055613458*e-.0638541728*n)**3,s=(t-.0894841775*e-1.291485548*n)**3,o=i=>{let l=i<=.0031308?i*12.92:1.055*Math.pow(Math.max(0,i),.4166666666666667)-.055;return Math.max(0,Math.min(255,Math.round(l*255)))};return o(4.0767416621*r-3.3077115913*a+.2309699292*s)<<16|o(-1.2684380046*r+2.6097574011*a-.3413193965*s)<<8|o(-.0041960863*r-.7034186147*a+1.707614701*s)}function En(t,e,n={}){if(!t||!t.length)throw new Error("rampFrom: at least one anchor");let r=Math.max(1,e|0),a=t.map(Zo);if(a.length===1){let[i,l,c]=a[0],f=n.spread??.3,u=Math.max(.04,i-f),d=Math.min(.98,i+f),m=[];for(let x=0;x<r;x++){let E=r===1?.5:x/(r-1),_=u+(d-u)*E,w=1-Math.min(1,Math.abs(_-i)/Math.max(.001,f))*.6;m.push(is(_,l*w,c*w))}return m}let s=[],o=a.length-1;for(let i=0;i<r;i++){let l=r===1?0:i/(r-1)*o,c=Math.min(o-1,Math.floor(l)),f=l-c,u=a[c],d=a[c+1];s.push(is(u[0]+(d[0]-u[0])*f,u[1]+(d[1]-u[1])*f,u[2]+(d[2]-u[2])*f))}return s}function Ld(t=16,e=.15,n=.96){let r=[];for(let a=0;a<t;a++)r.push(is(e+(n-e)*(t===1?0:a/(t-1)),0,0));return r}function Ic(t){let e=Rd(t);if(e.count>256)throw new Error(e.message);return e.colors}function Rd(t,e={}){let n=[],r=new Set,a=[],s=_=>(_=_&16777215,r.has(_)?0:(r.add(_),n.push(_),1)),o=t&&t.names||[];(t&&t.ramps||[]).forEach((_,w)=>{let z=Array.isArray(_)?_:En(_.anchors,_.steps,{spread:_.spread}),p=0;for(let h of z)p+=s(h);a.push({name:o[w]??`ramp ${w}`,size:z.length,adds:p})});let i=0;for(let _ of t&&t.colors||[])i+=s(_);if(i&&a.push({name:"colors",size:(t&&t.colors||[]).length,adds:i}),t&&t.grey){i=0;for(let _ of Ld(t.grey))i+=s(_);a.push({name:"grey",size:t.grey,adds:i})}let l=e.twin??.012,c=n.map(Zo),f=0;for(let _=0;_<c.length;_++)for(let w=0;w<_;w++)if(Math.hypot(c[_][0]-c[w][0],c[_][1]-c[w][1],c[_][2]-c[w][2])<l){f++;break}let u=n.length,d=e.near??224,m=u<=256,x=[...a].sort((_,w)=>w.adds-_.adds).slice(0,5).map(_=>`${_.name} +${_.adds}`).join(", "),E=`palette: ${u} colours of 256 (${256-u} left)`;return u>d&&(E=(m?`palette: ${u} colours (near the cap: at most 256, ${256-u} left).`:`buildPalette: ${u} colours (at most 256: ${u-256} over).`)+` Biggest additions: ${x}. ${f} colours are near-twins of another (Oklab < ${l}). What to cut: fewer steps in mix / lit ramps (4\u20135 instead of 6\u20139); slice each ramp to the steps a plane really paints (body \xB1 2) before mixRamps / litRamp; mix ramps only for materials a light covers in BIG areas (props snap fine to their own ramps); one ramp per far plane, not per object; drop \`grey\` when the materials already hold neutrals.`),{count:u,left:256-u,colors:n,ramps:a,twins:f,ok:m,message:E}}function _l(t,e={}){let n=e.exposure??1,r=e.tint??[1,1,1],a=e.shoulder??.6,s=e.contrast??1,o=e.saturation??1,i=[0,0,0];for(let f=0;f<3;f++){let u=Math.max(0,t[f]*n*r[f]);a<.999&&u>a&&(u=a+(1-a)*(1-Math.exp(-(u-a)/(1-a)))),u=Math.min(1,u),i[f]=u<=.0031308?u*12.92:1.055*Math.pow(u,1/2.4)-.055,i[f]=(i[f]-.5)*s+.5}let l=.2126*i[0]+.7152*i[1]+.0722*i[2],c=0;for(let f=0;f<3;f++)c=c<<8|Math.max(0,Math.min(255,Math.round((l+(i[f]-l)*o)*255)));return c}function Id(t,e,n={}){let r=n.fill??[.1,.1,.1],a=Math.max(2,n.steps??6),s=Math.max(2,n.levels??12),o=n.litClamp??.7,i=t.length,l=Math.round((n.from??.15)*(i-1)),c=Math.round((n.to??.85)*(i-1)),f=[];for(let x=Math.min(l,c);x<=Math.max(l,c);x++){let E=zd(t[x]);for(let _=0;_<s;_++){let w=_/(s-1),z=[0,0,0];for(let M=0;M<3;M++)z[M]=E[M]*(r[M]+e[M]*w);let p=Math.max(z[0],z[1],z[2]);if(p>o)for(let M=0;M<3;M++)z[M]*=o/p;if(n.fog&&n.fogAmount)for(let M=0;M<3;M++)z[M]+=(n.fog[M]-z[M])*n.fogAmount;let h=_l(z,n.grade);f.push([Zo(h)[0],h])}}f.sort((x,E)=>x[0]-E[0]);let u=f[0][0],d=f[f.length-1][0],m=[];for(let x=0;x<a;x++){let E=u+(d-u)*x/a,_=u+(d-u)*(x+1)/a,w=0,z=0,p=0,h=0;for(let[M,y]of f){if(M<E||(x<a-1?M>=_:M>d))continue;let S=Zo(y);w+=S[0],z+=S[1],p+=S[2],h++}if(h){let M=is(w/h,z/h,p/h);m[m.length-1]!==M&&m.push(M)}}return m}function Oc(t,e,n={}){let r=[];for(let a of t)for(let s of e)r.push(Id(a,s,n));return r}var sa,gl,Ko,os,la,fo,Fd,uo=Qe(()=>{sa=t=>{let e=t/255;return e<=.04045?e/12.92:Math.pow((e+.055)/1.055,2.4)},gl=new Map,Ko=new Map,os=new WeakMap;la=new Float64Array(3);fo=new Map,Fd=()=>new Promise(t=>{if(typeof MessageChannel<"u"){let e=new MessageChannel;e.port1.onmessage=()=>{e.port1.close(),t(void 0)},e.port2.postMessage(0)}else setTimeout(t,0)})});function Nc(t){let e={on:!1,floor:0,ceil:2,win:120,downWins:2,n:0,slow:0,fast:0,slowWins:0,backoff:1,hold:0,probing:!1,skip:!0,verify:!1,changes:0,last:"",from:0,everFast:!1},n=new Float64Array(12),r=0,a=1,s=2,o=3,i=4,l=5,c=6,f=7,u=8,d=9,m=10,x=11;n[s]=1/0,n[l]=18.5,n[o]=18.5,n[c]=2e4,n[u]=2e3;function E(){e.n=0,e.slow=0,e.fast=0,n[a]=0,n[f]=0}function _(h,M){h>e.hold&&(e.hold=h);let y=M+750*h/45;y>n[d]&&(n[d]=y)}function w(h,M,y){t.apply(Lr[h],M),e.hold=0,n[d]=0,_(45,y),E(),e.slowWins=0,e.everFast=!1,e.changes++,e.last=M}function z(h,M,y=!1){let S=Lr.indexOf(t.tier());S<=e.floor||(e.probing&&(e.probing=!1,e.backoff=Math.min(16,e.backoff*2)),w(y?e.floor:S-1,"slow",h),e.verify=!0,e.from=S,n[x]=M)}function p(h,M){if(!e.verify||(e.verify=!1,M<=.85*n[x]))return!0;let y=Lr.indexOf(t.tier());return M>250&&(M=250),M<n[s]&&(n[s]=M),n[o]=Math.max(n[l],n[s]*1.3),y<e.ceil&&w(Math.min(e.ceil,Math.max(y+1,e.from)),"same",h),!1}return{get on(){return e.on},set(h,M=0){if(!h){e.on=!1,e.probing=!1;return}let y=typeof h=="object"?h:{},S=Lr.indexOf(y.floor??"low"),P=Lr.indexOf(y.ceil??"high");e.floor=S<0?0:S,e.ceil=Math.max(e.floor,P<0?2:P),n[l]=typeof y.slowMs=="number"&&y.slowMs>0?y.slowMs:18.5,n[c]=typeof y.upAfterMs=="number"&&y.upAfterMs>=0?y.upAfterMs:2e4,n[u]=typeof y.windowMs=="number"&&y.windowMs>0?y.windowMs:2e3,e.win=Math.max(3,(typeof y.windowFrames=="number"?y.windowFrames:120)|0),e.downWins=Math.max(1,(typeof y.downWindows=="number"?y.downWindows:2)|0),e.on||(E(),e.slowWins=0,e.backoff=1,e.probing=!1,e.skip=!0,e.verify=!1,e.everFast=!1,n[i]=0,n[s]=1/0,n[o]=n[l],n[m]=0,e.hold=0,n[d]=0,_(30,M)),e.on=!0},get floorIndex(){return e.floor},get ceilIndex(){return e.ceil},frame(h){if(!e.on)return;let M=h-n[r];if(n[r]=h,e.skip){e.skip=!1;return}if(!(M>0)||M>2e4)return;if(e.hold>0){if(h<n[d]){e.hold--;return}e.hold=0}if(e.n++,n[f]+=M,n[a]+=M>250?250:M,M>n[o]&&e.slow++,M<(n[s]<1/0?Math.max(66,n[s]*1.3):66)&&(e.fast++,e.everFast=!0),e.fast===0&&(e.n>=3&&n[f]>=1e3||e.n>=2&&n[f]>=3e3||!e.everFast&&M>=2e3)){let q=n[f]/e.n;n[m]=q,n[i]=0,E(),e.slowWins=0,p(h,q)&&z(h,q,!0);return}if(e.n<3||e.n<e.win&&n[f]<n[u])return;let y=n[a]/e.n,S=e.slow>e.n*.1,P=n[f],b=P/e.n;if(n[m]=b,Lr.indexOf(t.tier())<=e.floor&&y<n[s]&&(n[s]=y),n[o]=n[s]<1/0?Math.max(n[l],n[s]*1.3):n[l],E(),!!p(h,b)){if(!S){e.slowWins=0,n[i]+=P,e.probing&&n[i]>8e3&&(e.probing=!1,e.backoff=1);return}n[i]=0,!(++e.slowWins<e.downWins)&&(e.slowWins=0,z(h,b))}},newScene(h){if(E(),e.slowWins=0,e.verify=!1,e.hold=0,n[d]=0,_(45,h),!e.on)return;let M=Lr.indexOf(t.tier());M<e.ceil&&n[i]>=n[c]*e.backoff&&(n[i]=0,e.probing=!0,w(M+1,"probe",h))},hold(h,M){e.on&&_(h,M)},hidden(){e.skip=!0},info(h){return{tier:h,floor:Lr[e.floor],ceil:Lr[e.ceil],slowWindows:e.slowWins,probing:e.probing,changes:e.changes,last:e.last,thresholdMs:n[o],goodMs:n[i],avgMs:n[m],windowFrames:e.n,held:e.hold}}}}var Lr,vl=Qe(()=>{Lr=["low","med","high"]});var Dc,Pc,Cc,Uc=Qe(()=>{Fr();Dc=`${Rn}
${zr}
uniform vec2 u_view;        // view size (px)
uniform vec3 u_top;
uniform vec3 u_bottom;
uniform vec3 u_glowColor;
uniform vec3 u_glow;        // centre x, y (home view px; x = far-layer px with u_glowFar), radius (px)
uniform ivec2 u_scroll;     // layer px = buffer px + u_scroll (the sky's scroll class)
uniform vec2 u_par;         // parallax of that class
uniform vec2 u_camRange;    // camera travel of the scene
uniform vec2 u_glowPar;     // parallax the glow centre scrolls with per axis (env.well; 0 = fixed in the view)
${Zi}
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
`,Pc=`#version 300 es
precision highp float;
uniform vec4 u_rect;        // x0, y0, x1, y1 in buffer px
uniform vec2 u_bufSize;
void main() {
  vec2 c = vec2(float(gl_VertexID & 1), float((gl_VertexID >> 1) & 1));
  vec2 pos = mix(u_rect.xy, u_rect.zw, c);
  gl_Position = vec4(pos / u_bufSize * 2.0 - 1.0, 0.0, 1.0);
}
`,Cc=`${Rn}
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
`});function $c(t,e,n){let r=n.width,a=n.height,s=n.depth||pn,o=s.bgStart,i=Math.round(s.playMin*255),l={internalFormat:t.RG8,format:t.RG,type:t.UNSIGNED_BYTE},c=_e(t,{width:r,height:a,depth:!0,attachments:[{},{},l]}),f=nn(t,{width:1,height:1,...l,data:new Uint8Array(2)}),u=De(t,Ve,Dc,"sky"),d=De(t,Pc,Cc,"layer");t.useProgram(d.program),t.uniform1i(d.loc.u_albedo,0),t.uniform1i(d.loc.u_aux,1),t.uniform1i(d.loc.u_mat,2),t.uniform1i(d.loc.u_hasMat,0),t.uniform2f(d.loc.u_bufSize,r,a);let m=[],x=null,E=null,_=0,w=!1,z=new Set,p={count:1,world:0,sky:-1,far:-1,farPar:new Float32Array(2),camRange:new Float32Array(2),scroll:new Int32Array(Xe*2),par:new Float32Array(Xe*2),z:new Float32Array(Xe).fill(-10),frac:new Float64Array(Xe*2),anchor:new Int32Array(Xe*2),kind:new Uint8Array(Xe),px:new Float64Array(Xe),py:new Float64Array(Xe),lx:new Float64Array(Xe),ly:new Float64Array(Xe)},h=!1,M=new Float32Array(3),y=new Float32Array(6),S={layers:0,chunks:0,bytes:0,fullBytes:0,reused:0,created:0,uploads:0,rectUploads:0};function P(){for(let H of m)for(let X of H.chunks)X.tex&&t.deleteTexture(X.tex),X.aux&&t.deleteTexture(X.aux),X.mat&&t.deleteTexture(X.mat);m=[]}function b(H){let X=[{kind:0,z:s.Z.SURFACE,px:1,py:1,lx:0,ly:0}],nt=!1,T=null;for(let F of H){let C=F.parallax?F.parallax[0]:1,V=F.parallax?F.parallax[1]:1;C===1&&V===1||(F.z>=s.skyZ&&(nt=!0),F.z>o&&(!T||F.z>T.z)&&(T=F),X.push({kind:1,z:F.z,px:C,py:V,lx:F.x||0,ly:F.y||0}))}if(!nt&&!T&&X.push({kind:2,z:1,px:0,py:0,lx:0,ly:0}),X.sort((F,C)=>F.z-C.z),X.length>Xe)for(h||(h=!0,console.warn(`[gbuffer] more than ${Xe-2} parallax layers: the farthest share the world scroll class`));X.length>Xe;){let F=X.length-1;for(;F>=0&&X[F].kind!==1;)F--;X.splice(F,1)}p.count=X.length,p.sky=-1,p.far=-1,p.z.fill(-10);for(let F=0;F<X.length;F++){let C=X[F];p.kind[F]=C.kind,p.px[F]=C.px,p.py[F]=C.py,p.lx[F]=C.lx,p.ly[F]=C.ly,p.par[F*2]=C.px,p.par[F*2+1]=C.py,C.kind===0?p.world=F:C.kind===2&&(p.sky=F),C.kind===1&&(p.z[F]=C.z,T&&C.z===T.z&&(p.far=F))}p.far>=0&&!nt&&(p.sky=p.far),p.farPar[0]=p.far>=0?p.px[p.far]:1,p.farPar[1]=p.far>=0?p.py[p.far]:1,p.camRange[0]=T&&p.farPar[0]>0?Math.max(0,Math.round((T.width-(r-2*In))/p.farPar[0])):0,p.camRange[1]=T&&p.farPar[1]>0?Math.max(0,Math.round((T.height-(a-2*In))/p.farPar[1])):0}function q(H,X,nt,T,F,C){for(let V=T;V<C;V++){let st=V*X;for(let At=nt;At<F;At++)if((H[st+At]&255)!==0)return 1}return 0}function D(H,X,nt,T,F,C){for(let V=T;V<C;V++){let st=V*X;for(let At=nt;At<F;At++){let Rt=H[st+At];if((Rt&65280)!==0){let Bt=Rt&255;if(Bt>=i&&Bt<=Dd)return!0}}}return!1}function U(H,X){return(H.byteOffset&3)===0?new Uint32Array(H.buffer,H.byteOffset,X):null}function G(H,X,nt,T){let F=[],C=new Map;for(let V=0;V<nt;V++){let st=new Map,At=0;for(;At<X;){if(!(H[V*X+At]&1)){At++;continue}let Rt=At;for(;Rt<X&&H[V*X+Rt]&1&&Rt-At<T;)Rt++;let Bt=At*4096+Rt,Dt=C.get(Bt);if(Dt&&Dt[3]<T)Dt[3]++,st.set(Bt,Dt);else{let Et=[At,V,Rt-At,1];F.push(Et),st.set(Bt,Et)}At=Rt}C=st}return F}function Z(H,X,nt){let T=H.src;if(!T)return;t.pixelStorei(t.UNPACK_ROW_LENGTH,H.w),t.pixelStorei(t.UNPACK_SKIP_PIXELS,X.cx),t.pixelStorei(t.UNPACK_SKIP_ROWS,X.cy);let F=nt?nt.get(X.cw*8192+X.ch):null;if(F&&F.length){let V=F.pop();X.tex=V[0],X.aux=V[1],t.bindTexture(t.TEXTURE_2D,X.tex),t.texSubImage2D(t.TEXTURE_2D,0,0,0,X.cw,X.ch,t.RGBA,t.UNSIGNED_BYTE,T.albedo),t.bindTexture(t.TEXTURE_2D,X.aux),t.texSubImage2D(t.TEXTURE_2D,0,0,0,X.cw,X.ch,t.RGBA,t.UNSIGNED_BYTE,T.aux),S.reused++}else X.tex=nn(t,{width:X.cw,height:X.ch,data:T.albedo}),X.aux=nn(t,{width:X.cw,height:X.ch,data:T.aux}),S.created++;let C=T.mat;C&&C.length>=H.w*H.h*2&&(t.pixelStorei(t.UNPACK_ALIGNMENT,1),X.mat?(t.bindTexture(t.TEXTURE_2D,X.mat),t.texSubImage2D(t.TEXTURE_2D,0,0,0,X.cw,X.ch,t.RG,t.UNSIGNED_BYTE,C)):X.mat=nn(t,{width:X.cw,height:X.ch,...l,data:C}),t.pixelStorei(t.UNPACK_ALIGNMENT,4),w=!0),t.pixelStorei(t.UNPACK_ROW_LENGTH,0),t.pixelStorei(t.UNPACK_SKIP_PIXELS,0),t.pixelStorei(t.UNPACK_SKIP_ROWS,0),S.uploads++}function Q(H){if(!(!x||x.has(H.name)||!H.src)){for(let X of H.chunks)if(!X.tex)return;H.src=null}}function K(H,X){let nt=new Map;for(let C of m)for(let V of C.chunks){if(V.mat&&(t.deleteTexture(V.mat),V.mat=null),!V.tex||!V.aux)continue;let st=V.cw*8192+V.ch,At=nt.get(st);At||nt.set(st,At=[]),At.push([V.tex,V.aux])}m=[],w=!1,x=X&&X.keep?new Set(X.keep):null;let T=Math.min(e.maxTextureSize,4096),F=Math.max(1,Math.floor(T/tn));S.reused=0,S.created=0,S.uploads=0,S.bytes=0,S.fullBytes=0,S.chunks=0;for(let C of H||[]){let V=C&&C.width|0,st=C&&C.height|0;if(!(V>0&&st>0)||!C.albedo||!C.aux||C.albedo.length<V*st*4||C.aux.length<V*st*4){X&&X.restore&&C&&C.albedo==null&&C.aux==null||console.warn(`[gbuffer] skipping malformed layer "${C&&C.name}"`);continue}let At=Math.ceil(V/tn),Rt=Math.ceil(st/tn),Bt=new Uint8Array(At*Rt),Dt=U(C.aux,V*st),Et=0;for(let rt=0;rt<Rt;rt++)for(let Lt=0;Lt<At;Lt++){let zt=Dt?q(Dt,V,Lt*tn,rt*tn,Math.min(V,Lt*tn+tn),Math.min(st,rt*tn+tn)):1;Bt[rt*At+Lt]=zt,zt&1&&Et++}let et=[];if(Et>=Nd*At*Rt){for(let rt=0;rt<st;rt+=T)for(let Lt=0;Lt<V;Lt+=T)et.push({tex:null,aux:null,cx:Lt,cy:rt,cw:Math.min(T,V-Lt),ch:Math.min(T,st-rt)});for(let rt=0;rt<Bt.length;rt++)Bt[rt]|=4}else for(let[rt,Lt,zt,vt]of G(Bt,At,Rt,F)){let Gt=rt*tn,wt=Lt*tn;et.push({tex:null,aux:null,cx:Gt,cy:wt,cw:Math.min(V,Gt+zt*tn)-Gt,ch:Math.min(st,wt+vt*tn)-wt});for(let Ht=Lt;Ht<Lt+vt;Ht++)for(let Y=rt;Y<rt+zt;Y++)Bt[Ht*At+Y]|=4}let Ot={name:C.name,z:C.z,px:C.parallax?C.parallax[0]:1,py:C.parallax?C.parallax[1]:1,x:C.x||0,y:C.y||0,w:V,h:st,chunks:et,src:C,cols:At,rows:Rt,cells:Bt};for(let rt of et)S.bytes+=rt.cw*rt.ch*8,Z(Ot,rt,nt);S.fullBytes+=V*st*8,S.chunks+=et.length,m.push(Ot)}for(let C of nt.values())for(let V of C)t.deleteTexture(V[0]),t.deleteTexture(V[1]);for(let C of m)Q(C);S.layers=m.length,m.sort((C,V)=>V.z-C.z),b(H||[]),t.bindTexture(t.TEXTURE_2D,null)}function B(H,X,nt,T,F){let C=null;for(let Et=0;Et<m.length;Et++)if(m[Et].name===H){C=m[Et];break}if(!C)return!1;let V=C.src;if(!V)return z.has(H)||(z.add(H),console.warn(`[gbuffer] updateLayerRect("${H}"): the layer's CPU arrays were released (setLayers keep list)`)),!1;let st=Math.max(0,Math.floor(X)),At=Math.max(0,Math.floor(nt)),Rt=Math.min(C.w,Math.ceil(X+T)),Bt=Math.min(C.h,Math.ceil(nt+F));if(Rt<=st||Bt<=At)return!0;let Dt=U(V.aux,C.w*C.h);for(let Et=Math.floor(At/tn);Et<=Math.floor((Bt-1)/tn);Et++)for(let et=Math.floor(st/tn);et<=Math.floor((Rt-1)/tn);et++){let Ot=Et*C.cols+et,rt=C.cells[Ot]&4,Lt=et*tn,zt=Et*tn,vt=Math.min(C.w,Lt+tn)-Lt,Gt=Math.min(C.h,zt+tn)-zt,wt=Dt?q(Dt,C.w,Lt,zt,Lt+vt,zt+Gt):1;if(C.cells[Ot]=wt|rt,!rt&&wt&1){let Ht={tex:null,aux:null,cx:Lt,cy:zt,cw:vt,ch:Gt};Z(C,Ht,null),C.chunks.push(Ht),C.cells[Ot]|=4,S.chunks++,S.bytes+=vt*Gt*8}}t.pixelStorei(t.UNPACK_ROW_LENGTH,C.w);for(let Et=0;Et<C.chunks.length;Et++){let et=C.chunks[Et];if(!et.tex||!et.aux)continue;let Ot=Math.max(st,et.cx),rt=Math.max(At,et.cy),Lt=Math.min(Rt,et.cx+et.cw),zt=Math.min(Bt,et.cy+et.ch);if(Lt<=Ot||zt<=rt)continue;t.pixelStorei(t.UNPACK_SKIP_PIXELS,Ot),t.pixelStorei(t.UNPACK_SKIP_ROWS,rt),t.bindTexture(t.TEXTURE_2D,et.tex),t.texSubImage2D(t.TEXTURE_2D,0,Ot-et.cx,rt-et.cy,Lt-Ot,zt-rt,t.RGBA,t.UNSIGNED_BYTE,V.albedo),t.bindTexture(t.TEXTURE_2D,et.aux),t.texSubImage2D(t.TEXTURE_2D,0,Ot-et.cx,rt-et.cy,Lt-Ot,zt-rt,t.RGBA,t.UNSIGNED_BYTE,V.aux);let vt=V.mat;vt&&vt.length>=C.w*C.h*2&&(t.pixelStorei(t.UNPACK_ALIGNMENT,1),et.mat?(t.bindTexture(t.TEXTURE_2D,et.mat),t.texSubImage2D(t.TEXTURE_2D,0,Ot-et.cx,rt-et.cy,Lt-Ot,zt-rt,t.RG,t.UNSIGNED_BYTE,vt)):(t.pixelStorei(t.UNPACK_SKIP_PIXELS,et.cx),t.pixelStorei(t.UNPACK_SKIP_ROWS,et.cy),et.mat=nn(t,{width:et.cw,height:et.ch,...l,data:vt}),w=!0),t.pixelStorei(t.UNPACK_ALIGNMENT,4))}return t.pixelStorei(t.UNPACK_ROW_LENGTH,0),t.pixelStorei(t.UNPACK_SKIP_PIXELS,0),t.pixelStorei(t.UNPACK_SKIP_ROWS,0),t.bindTexture(t.TEXTURE_2D,null),S.rectUploads++,!0}function j(H,X=0){for(let nt=0;nt<m.length;nt++){let T=m[nt],F=T.x-Math.floor(H[0]*T.px)+In,C=T.y-Math.floor(H[1]*T.py)+In,V=Math.max(0,Math.floor((-X-F)/tn)),st=Math.min(T.cols-1,Math.floor((r+X-1-F)/tn)),At=Math.max(0,Math.floor((-X-C)/tn)),Rt=Math.min(T.rows-1,Math.floor((a+X-1-C)/tn));for(let Bt=At;Bt<=Rt;Bt++)for(let Dt=V;Dt<=st;Dt++){let Et=Bt*T.cols+Dt,et=T.cells[Et];if(et&1){if(!(et&8)){let Ot=T.src,rt=Ot?U(Ot.aux,T.w*T.h):null,Lt=rt?D(rt,T.w,Dt*tn,Bt*tn,Math.min(T.w,Dt*tn+tn),Math.min(T.h,Bt*tn+tn)):!0;et=T.cells[Et]=et|8|(Lt?2:0)}if(et&2)return!0}}}return!1}function g(H){let X=2166136261;for(let nt=0;nt<m.length;nt++){let T=m[nt];X=Math.imul(X^Math.floor(H[0]*T.px),16777619),X=Math.imul(X^Math.floor(H[1]*T.py),16777619)}return X&1073741823}function v(H){let X=H[0],nt=H[1];for(let T=0;T<p.count;T++){if(p.kind[T]===2){p.frac[T*2]=0,p.frac[T*2+1]=0,p.anchor[T*2]=0,p.anchor[T*2+1]=0,p.scroll[T*2]=-In,p.scroll[T*2+1]=-In;continue}let C=X*p.px[T],V=nt*p.py[T],st=Math.floor(C),At=Math.floor(V);p.frac[T*2]=Math.round((C-st)*4096)/4096,p.frac[T*2+1]=Math.round((V-At)*4096)/4096,p.scroll[T*2]=st-p.lx[T]-In,p.scroll[T*2+1]=At-p.ly[T]-In,p.anchor[T*2]=qc(p.scroll[T*2]),p.anchor[T*2+1]=qc(p.scroll[T*2+1])}}function A(H,X,nt,T,F){if(!m.length)return 0;let C=0;t.useProgram(d.program),t.uniform2f(d.loc.u_bufSize,nt,T);for(let V=0;V<m.length;V++){let st=m[V],At=st.x-Math.floor(H*st.px)+In+F,Rt=st.y-Math.floor(X*st.py)+In+F;for(let Bt=0;Bt<st.chunks.length;Bt++){let Dt=st.chunks[Bt];if(!Dt.tex)continue;let Et=At+Dt.cx,et=Rt+Dt.cy;Et>=nt||et>=T||Et+Dt.cw<=0||et+Dt.ch<=0||(t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,Dt.tex),t.activeTexture(t.TEXTURE1),t.bindTexture(t.TEXTURE_2D,Dt.aux),t.activeTexture(t.TEXTURE2),t.bindTexture(t.TEXTURE_2D,Dt.mat||f),t.uniform1i(d.loc.u_hasMat,Dt.mat?1:0),t.uniform4f(d.loc.u_rect,Et,et,Et+Dt.cw,et+Dt.ch),t.uniform2i(d.loc.u_off,Et,et),t.drawArrays(t.TRIANGLE_STRIP,0,4),C++)}}return C}function N(H,X){let nt=H.camF[0],T=H.camF[1],F=0;v(H.camF),c.bind(),t.disable(t.BLEND),t.enable(t.DEPTH_TEST),t.depthFunc(t.LEQUAL),t.depthMask(!0),t.clearBufferfv(t.COLOR,0,Bc),t.clearBufferfv(t.COLOR,1,jc),t.clearBufferfv(t.COLOR,2,Od),t.clearBufferfv(t.DEPTH,0,Xc),t.useProgram(u.program),t.uniform2f(u.loc.u_view,r-2*In,a-2*In),t.uniform3fv(u.loc.u_top,H.skyTop),t.uniform3fv(u.loc.u_bottom,H.skyBottom),t.uniform3fv(u.loc.u_glowColor,H.skyGlowColor),M[0]=H.skyGlow[0]*(r-2*In),M[1]=H.skyGlow[1]*(a-2*In),M[2]=H.skyGlow[2]*(a-2*In),t.uniform3fv(u.loc.u_glow,M);let C=p.sky>=0?p.sky:p.world;t.uniform2i(u.loc.u_scroll,p.scroll[C*2],p.scroll[C*2+1]);let V=p.kind[C]===2;return y[0]=V?1:p.px[C],y[1]=V?1:p.py[C],y[2]=V?0:p.camRange[0],y[3]=V?0:p.camRange[1],y[4]=H.skyGlowPar||0,y[5]=H.skyGlowParY||0,t.uniform2fv(u.loc.u_par,y,0,2),t.uniform2fv(u.loc.u_camRange,y,2,2),t.uniform2fv(u.loc.u_glowPar,y,4,2),t.bindVertexArray(null),t.drawArrays(t.TRIANGLES,0,3),F++,F+=A(nt,T,r,a,0),X&&X.flush(Math.floor(nt)-In,Math.floor(T)-In,r,a)>0&&F++,t.disable(t.DEPTH_TEST),t.depthMask(!1),F}function $(H,X,nt){(!E||_!==nt)&&(E&&E.dispose(),E=_e(t,{width:r+2*nt,height:a+2*nt,depth:!0,attachments:[{},{}]}),_=nt);let T=H.camF[0],F=H.camF[1],C=r+2*nt,V=a+2*nt;E.bind(),t.disable(t.BLEND),t.enable(t.DEPTH_TEST),t.depthFunc(t.LEQUAL),t.depthMask(!0),t.clearBufferfv(t.COLOR,0,Bc),t.clearBufferfv(t.COLOR,1,jc),t.clearBufferfv(t.DEPTH,0,Xc),t.bindVertexArray(null);let st=A(T,F,C,V,nt);return X&&X.redraw(Math.floor(T)-In-nt,Math.floor(F)-In-nt,C,V)>0&&st++,t.disable(t.DEPTH_TEST),t.depthMask(!1),st}return{target:c,get albedo(){return c.tex[0]},get aux(){return c.tex[1]},get mat(){return c.tex[2]},get hasMat(){return w},get wideTarget(){return E},classes:p,setLayers:K,get pending(){return 0},updateLayerRect:B,emissiveInView:j,scrollHash:g,render:N,renderWide:$,freeWide(){E&&(E.dispose(),E=null,_=0)},stats:S,layerNames:()=>m.map(H=>H.name),scrollClasses(){let H=[];for(let X of m){let nt=X.px===1&&X.py===1,T=p.world;if(!nt){for(let F=0;F<p.count;F++)if(p.kind[F]===1&&p.z[F]===X.z&&p.px[F]===X.px&&p.py[F]===X.py){T=F;break}}H.push({name:X.name,z:X.z,px:X.px,py:X.py,x:X.x,y:X.y,w:X.w,h:X.h,cls:T,kind:nt?"world":"layer"})}return p.sky>=0&&H.push({name:"sky",z:1,px:p.kind[p.sky]===2?0:p.px[p.sky],py:p.kind[p.sky]===2?0:p.py[p.sky],x:0,y:0,w:0,h:0,cls:p.sky,kind:"sky"}),H},describe:()=>m.map(H=>({name:H.name,w:H.w,h:H.h,kept:!!H.src,chunks:H.chunks.map(X=>[X.cx,X.cy,X.cw,X.ch,X.tex?1:0])})),dispose(){P(),E&&E.dispose(),c.dispose(),t.deleteTexture(f),t.deleteProgram(u.program),t.deleteProgram(d.program)}}}var Xe,tn,In,Bc,jc,Xc,Od,qc,Nd,Dd,Ca=Qe(()=>{Wn();Uc();cn();Xe=8,tn=128,In=1,Bc=new Float32Array([0,0,0,0]),jc=new Float32Array([0,0,128/255,128/255]),Xc=new Float32Array([1]),Od=new Float32Array([0,0,0,0]),qc=t=>(t%4+4)%4,Nd=.8,Dd=254});var Gc,Hc,Wc,Vc=Qe(()=>{Fr();Gc=`${Rn}
${zr}
${Vi}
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
`,Hc=`#version 300 es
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
`,Wc=`${Rn}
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
`});function ls(t,e,n){let r=n.width,a=n.height,s=_e(t,{width:r,height:a,attachments:[{...Er(t,e),filter:t.NEAREST}]}),o=De(t,Ve,Gc,"extract");t.useProgram(o.program),t.uniform1i(o.loc.u_albedo,0),t.uniform1i(o.loc.u_aux,1);let i=De(t,Hc,Wc,"extract.light");t.useProgram(i.program),t.uniform2f(i.loc.u_bufSize,r,a);let l=new Float32Array(ss*Qo),c=[t.COLOR_ATTACHMENT0],f=0,u=t.createVertexArray(),d=t.createBuffer();return t.bindVertexArray(u),t.bindBuffer(t.ARRAY_BUFFER,d),t.bufferData(t.ARRAY_BUFFER,l.byteLength,t.STREAM_DRAW),t.enableVertexAttribArray(0),t.vertexAttribPointer(0,4,t.FLOAT,!1,Qo*4,0),t.vertexAttribDivisor(0,1),t.enableVertexAttribArray(1),t.vertexAttribPointer(1,3,t.FLOAT,!1,Qo*4,16),t.vertexAttribDivisor(1,1),t.bindVertexArray(null),t.bindBuffer(t.ARRAY_BUFFER,null),{target:s,get texture(){return s.tex[0]},render(m,x,E,_,w,z=0){if(f=0,s.bind(),t.disable(t.BLEND),t.useProgram(o.program),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,m),t.activeTexture(t.TEXTURE1),t.bindTexture(t.TEXTURE_2D,x),t.uniform2fv(o.loc.u_gain,E.gain),t.bindVertexArray(null),t.drawArrays(t.TRIANGLES,0,3),w<=0)return 1;let p=0;for(let h=0;h<w&&p<ss;h++){let M=_[h];if(!(M.intensity>0)||!(M.radius>0))continue;let y=M.gi;if(y!==void 0&&!(y>0))continue;let S=!!M.soft,P=S?Math.min(32,Math.max(4,M.radius*.3)):Math.min(4,Math.max(1.5,M.radius*.04)),b=M.x+z,q=M.y+z,D=M.intensity*E.lightGain*M.radius/P*(y===void 0?1:y),U=Math.min(r-1-P,Math.max(P+1,b)),G=Math.min(a-1-P,Math.max(P+1,q));if(U!==b||G!==q){let Q=1-Math.sqrt((U-b)*(U-b)+(G-q)*(G-q))/M.radius;if(Q<=0)continue;D*=Q*Q,b=U,q=G}let Z=p*Qo;l[Z]=b,l[Z+1]=q,l[Z+2]=P,l[Z+3]=S?1:0,l[Z+4]=M.color[0]*D,l[Z+5]=M.color[1]*D,l[Z+6]=M.color[2]*D,p++}return f=p,p===0?1:(t.enable(t.BLEND),t.blendFunc(t.ONE,t.ONE),t.colorMask(!0,!0,!0,!1),t.useProgram(i.program),t.bindVertexArray(u),t.bindBuffer(t.ARRAY_BUFFER,d),t.bufferSubData(t.ARRAY_BUFFER,0,l,0,p*Qo),t.drawArraysInstanced(t.TRIANGLE_STRIP,0,4,p),t.bindVertexArray(null),t.colorMask(!0,!0,!0,!0),t.disable(t.BLEND),2)},get lightsDrawn(){return f},copyFrom(m,x){t.bindFramebuffer(t.READ_FRAMEBUFFER,m.fbo),t.readBuffer(t.COLOR_ATTACHMENT0),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,s.fbo),t.drawBuffers(c),t.blitFramebuffer(x,x,x+r,x+a,0,0,r,a,t.COLOR_BUFFER_BIT,t.NEAREST),t.bindFramebuffer(t.READ_FRAMEBUFFER,null),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null)},dispose(){s.dispose(),t.deleteProgram(o.program),t.deleteProgram(i.program),t.deleteVertexArray(u),t.deleteBuffer(d)}}}var ss,Qo,Yc=Qe(()=>{Wn();Vc();ss=256,Qo=7});var yr,ga,Kc,kl=Qe(()=>{Fr();ea();yr=16,ga=8,Kc=`${Rn}
#define MAX_POINTS ${yr}
#define MAX_AREAS ${ga}
#define PT_TAPS 72
${zr}
${Vi}
${ya}
${Yi}
float parallaxOf(float z) { return PARALLAX_OF(z); }
${ra}
${Zi}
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
      mrow.x *= ${yc.toFixed(7)};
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
`});function Qc(t,e,n){let r=n.width,a=n.height,s={...Er(t,e),filter:t.NEAREST},o=_e(t,{width:r,height:a,attachments:[s]}),i=_e(t,{width:r,height:a,attachments:[s]}),l=De(t,Ve,Kc,"composite"),c=l.loc;t.useProgram(l.program),t.uniform1i(c.u_albedo,0),t.uniform1i(c.u_aux,1),t.uniform1i(c.u_sunTex,2),t.uniform1i(c.u_giTex,3),t.uniform1i(c.u_shaftsTex,4),t.uniform1i(c.u_giDir,5),t.uniform1i(c.u_scene,6),t.uniform1i(c.u_darkMap,7),t.uniform1i(c.u_mat,8),t.uniform1i(c.u_matTab,9);let f=new Uint8Array(256),u=new Float32Array(4),d=new Float32Array(4),m=nn(t,{width:32,height:2,data:ml(f)}),x=dl(),E=()=>{let R=dl();R!==x&&(x=R,t.bindTexture(t.TEXTURE_2D,m),t.texSubImage2D(t.TEXTURE_2D,0,0,0,32,2,t.RGBA,t.UNSIGNED_BYTE,ml(f)))};t.uniform2f(c.u_invBuf,1/r,1/a);let _=new Float32Array(4),w=new Float32Array(4),z=new Float32Array(4),p=new Float32Array(yr*4),h=new Float32Array(yr*4),M=new Float32Array(yr*4),y=new Float32Array(yr),S=new Float32Array(Rr),P=new Float32Array(Rr),b=new Float32Array(Rr*4),q=new Float32Array(Rr*4),D=new Float32Array(Rr*4),U=new Float32Array(Jo),G=new Float32Array(Jo),Z=new Float32Array(Jo),Q=new Int32Array(Jo).fill(-1e9),K=0,B=NaN,j=null,g=!0;function v(R,O,ft,It){let _t=-1,Mt=0,Tt=-1,St=576;for(let Xt=0;Xt<Jo;Xt++){if(K-Q[Xt]>30){_t<0&&(_t=Xt);continue}let Qt=U[Xt]-R,te=G[Xt]-O,se=Qt*Qt+te*te;if(se<4)return Q[Xt]!==K&&(Z[Xt]=Math.min(1,Z[Xt]+ft),Q[Xt]=K,U[Xt]=R,G[Xt]=O),Z[Xt];Q[Xt]!==K&&se<St&&(St=se,Tt=Xt),Q[Xt]<Q[Mt]&&(Mt=Xt)}if(It)return-1;if(Tt>=0)return Z[Tt]=Math.min(1,Z[Tt]+ft),Q[Tt]=K,U[Tt]=R,G[Tt]=O,Z[Tt];if(_t<0&&Q[Mt]===K)return 1;let Ut=_t>=0?_t:Mt;return U[Ut]=R,G[Ut]=O,Z[Ut]=g||ft>=1?1:Math.min(1,ft),Q[Ut]=K,Z[Ut]}let A={candidates:0,used:0,budget:Tl,slots:yr,dropped:0,droppedIdx:new Int16Array(Rr),overCap:0},N=new Int16Array(Rr),$=new Float32Array(Rr),H=new Set,X=new Float32Array(Rr),nt=0,T=R=>R.name||`${qd[R.kind]||"plain"} at view ${Math.round(R.x-1)},${Math.round(R.y-1)}`;function F(R,O,ft,It){if(H.size>96)return;let _t=[],Mt=0;for(let Tt=0;Tt<2;Tt++)for(let St=0;St<O;St++){let Ut=R[A.droppedIdx[St]];if(!Ut.name!=(Tt===1))continue;let Xt=T(Ut);H.has(Xt)||(H.add(Xt),Mt++,_t.length<4&&_t.push(`"${Xt}" ${Math.round(X[St]*100)} %`))}Mt!==0&&console.warn(`[renderer] light budget: ${ft} analytic lights reach the view and ${It} are shown in full (env.lights.budget; important lights first, then nearest the view centre). Faded out: ${_t.join(", ")}${Mt>_t.length?`, +${Mt-_t.length} more`:""}. Mark the light that must stay { important: true }, merge small lights (a string of lamps = a few lights), drop fills, or raise env.lights.budget (max ${yr}). stats.lightBudget lists them.`)}let C=new Float32Array(3),V=new Float32Array(4),st=new Int32Array(Xe*2),At=new Float32Array(Xe).fill(-10),Rt=new Float32Array(Xe*2).fill(1),Bt=new Float32Array(2),Dt=new Float32Array([1,1]),Et={internalFormat:t.R8,format:t.RED,type:t.UNSIGNED_BYTE,filter:t.LINEAR},et=nn(t,{width:1,height:1,data:new Uint8Array([255]),...Et}),Ot=null,rt=0,Lt=0,zt=-1,vt=new Float32Array(4),Gt=new Float32Array(4),wt={tex:et,u:vt,rect:Gt};function Ht(R){let O=R.darkMap;return!O||!O.on||!O.data||!(O.cols>0&&O.rows>0)||O.data.length<O.cols*O.rows?!1:(O.version===zt&&Ot||(t.activeTexture(t.TEXTURE7),t.pixelStorei(t.UNPACK_ALIGNMENT,1),!Ot||O.cols!==rt||O.rows!==Lt?(Ot&&t.deleteTexture(Ot),Ot=nn(t,{width:O.cols,height:O.rows,data:O.data,...Et}),rt=O.cols,Lt=O.rows):(t.bindTexture(t.TEXTURE_2D,Ot),t.texSubImage2D(t.TEXTURE_2D,0,0,0,rt,Lt,t.RED,t.UNSIGNED_BYTE,O.data)),t.pixelStorei(t.UNPACK_ALIGNMENT,4),zt=O.version),!0)}let Y=new Float32Array(4),ct=new Float32Array(4),ht=new Float32Array(4),lt=new Float32Array(4),at=new Float32Array(4),ut=new Float32Array(12),pt=ut,gt=ut.subarray(0,4),qt=ut.subarray(4,8),tt=ut.subarray(8,12);function Nt(R){let O=R.ctx,ft=O&&O.lights,It=R.pt;if(!ft||!O.scene||It[0]<=0)return 0;let _t=It[1],Mt=It[2],Tt=R.ptBreath[0],St=R.ptBreath[1],Ut=R.camI[0],Xt=R.camI[1],Qt=R.pool,te=R.ptTint,se=It[3]>=1?Math.min(yr,It[3]):Tl,ne=R.time[0],Vt=ne>B?(ne-B)*60:ne===B?0:1e6,ye=R.ptArrive>=0?R.ptArrive:Ud,we=ye>0?Vt/ye:1;O.env!==j&&(j=O.env,g=!0,Q.fill(-1e9)),K++,B=ne;for(let Le=0;Le<ft.length;Le++){let Wt=ft[Le];Wt.kind===1&&Wt.intensity>0&&Wt.radius>0&&v(Wt.x+Ut,Wt.y+Xt,we,!0)}O.pointRampFrame=O.frame;let be=0,Se=0;for(let Le=0;Le<ft.length;Le++){let Wt=ft[Le];if(!(Wt.intensity>0)||!(Wt.radius>0)||Wt.kind!==1&&Wt.kind!==2&&Wt.kind!==3&&!(Qt[0]>0&&Wt.intensity>=Qt[2]&&Wt.radius>=24))continue;let Fe=Wt.intensity,J=Wt.radius,Ft=1;if(Wt.kind===1){let ce=v(Wt.x+Ut,Wt.y+Xt,we,!1),dn=ce*ce*(3-2*ce);Wt.ramp=dn,Fe*=dn,Tt>0&&(Fe*=1+Tt*Math.sin(St+(Wt.x+Ut)*.731+(Wt.y+Xt)*.377))}if(Wt.kind===2){let ce=R.spark;if(Fe=ce[0]*Math.min(1.6,Math.max(Wt.intensity,ce[2]*Math.min(1,Wt.intensity*10))),!(Fe>.004))continue;J=Wt.radius*ce[1],Ft=-1}else if(Wt.kind===3){if(Fe=Wt.intensity*R.glowL[0],J=Wt.radius*R.glowL[1],Ft=.001,!(Fe>.004))continue}else if(Wt.kind!==1&&(Fe=Qt[0]*Math.min(1.5,Wt.intensity),J=Wt.radius*Qt[1],Ft=0,!(Fe>.004)))continue;let $t=J*Mt;if(Wt.x<-$t||Wt.y<-$t||Wt.x>r+$t||Wt.y>a+$t)continue;if(be>=Rr){Se++;continue}let Zt=Wt.x-r*.5,Jt=Wt.y-a*.5;S[be]=Math.sqrt(Zt*Zt+Jt*Jt)-J+(Wt.kind===2?-4096:Wt.kind===1?0:Wt.kind===3?2048:4096)+(Wt.important?$d:0),N[be]=Le;let he=Math.min(Wt.x+$t,r+$t-Wt.x),ue=Math.min(Wt.y+$t,a+$t-Wt.y);$[be]=Math.min(1,Math.min(he,ue)/Math.max(Cd,$t*.5)),P[be]=$[be]*(Wt.kind===1?Math.min(1,Wt.intensity*2):1);let xe=be*4,Yt=R.ptColor[3]>.5&&(Wt.kind===1||Wt.kind===2||Wt.kind!==3&&!(Qt[3]>.5))?R.ptColor:Wt.color;b[xe]=Wt.x,b[xe+1]=Wt.y,b[xe+2]=Math.max(1,J*_t),b[xe+3]=$t;let Ge=Wt.aspect;D[xe]=Ge>0?Ge:1,D[xe+1]=Wt.soft?1:0,D[xe+2]=0,D[xe+3]=0,q[xe]=Yt[0]*Fe*te[0],q[xe+1]=Yt[1]*Fe*te[1],q[xe+2]=Yt[2]*Fe*te[2],q[xe+3]=Ft,be++}let $e=be>se,ve=0,de=0;for(let Le=0;Le<be;Le++){let Wt=1,Fe=S[Le];if($e){let Zt=0;for(let Jt=0;Jt<be;Jt++){if(Jt===Le)continue;let he=(Fe-S[Jt])*(1/Pd)+.5;he>0&&(Zt+=P[Jt]*(he<1?he:1))}if(Wt=se-Zt,Wt<Zc&&$[Le]>=1&&(X[de]=Math.max(0,Wt),A.droppedIdx[de++]=N[Le]),!(Wt>.004))continue;Wt>1&&(Wt=1)}let J=ve<yr?ve:yr-1;if(ve>=yr&&Fe>=y[J]){$e&&Wt<Zc||(X[de]=0,A.droppedIdx[de++]=N[Le]);continue}for(;J>0&&y[J-1]>Fe;){y[J]=y[J-1];for(let Zt=0;Zt<4;Zt++)p[J*4+Zt]=p[(J-1)*4+Zt],h[J*4+Zt]=h[(J-1)*4+Zt],M[J*4+Zt]=M[(J-1)*4+Zt];J--}y[J]=Fe;let Ft=J*4,$t=Le*4;p[Ft]=b[$t],p[Ft+1]=b[$t+1],p[Ft+2]=b[$t+2],p[Ft+3]=b[$t+3],h[Ft]=q[$t]*Wt,h[Ft+1]=q[$t+1]*Wt,h[Ft+2]=q[$t+2]*Wt,h[Ft+3]=q[$t+3],M[Ft]=D[$t],M[Ft+1]=D[$t+1],M[Ft+2]=D[$t+2],M[Ft+3]=D[$t+3],ve<yr&&ve++}g=!1,A.candidates=be,A.used=ve,A.dropped=de,A.overCap=Se;let Ce=0;for(let Le=0;Le<de;Le++){let Wt=ft[A.droppedIdx[Le]];Ce=Math.imul(Ce^A.droppedIdx[Le]+1,16777619),Ce=Math.imul(Ce^Math.round(Wt.x),16777619),Ce=Math.imul(Ce^Math.round(Wt.y),16777619)}return de>0&&Ce!==nt&&F(ft,de,be,se),nt=Ce,Se>0&&!H.has("#over")&&(H.add("#over"),console.warn(`[renderer] light budget: more than ${Rr} analytic lights reach the view; ${Se} were ignored this frame. Merge small lights (a string of lamps = a few lights, not one each).`)),ve}return{target:o,scratch:i,pointStats:A,get texture(){return o.tex[0]},get dark(){return wt.tex=vt[3]>.5&&Ot?Ot:et,wt},get materials(){return t.activeTexture(t.TEXTURE9),E(),t.activeTexture(t.TEXTURE0),m},render(R,O,ft=0,It=o){It.bind(),t.disable(t.BLEND),t.useProgram(l.program);let _t=Nt(O);t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,R.gAlbedo),t.activeTexture(t.TEXTURE1),t.bindTexture(t.TEXTURE_2D,R.gAux),t.activeTexture(t.TEXTURE2),t.bindTexture(t.TEXTURE_2D,R.sun),t.activeTexture(t.TEXTURE3),t.bindTexture(t.TEXTURE_2D,R.gi),t.activeTexture(t.TEXTURE4),t.bindTexture(t.TEXTURE_2D,R.shafts),t.activeTexture(t.TEXTURE5),t.bindTexture(t.TEXTURE_2D,R.giDir||R.gi),t.activeTexture(t.TEXTURE6),t.bindTexture(t.TEXTURE_2D,_t>0?O.ctx.scene:R.gAlbedo);let Mt=O.darkU[3]>.5&&Ht(O);t.activeTexture(t.TEXTURE7),t.bindTexture(t.TEXTURE_2D,Mt&&Ot?Ot:et);let Tt=R.gMat;t.activeTexture(t.TEXTURE8),t.bindTexture(t.TEXTURE_2D,Tt||et),t.activeTexture(t.TEXTURE9),E(),t.bindTexture(t.TEXTURE_2D,m);let St=O.matK;u[0]=Tt&&R.matOn?1:0,u[1]=St?St[1]:.6,u[2]=St?St[2]:.3,u[3]=St?St[3]:0,t.uniform4fv(c.u_matK,u);{let Vt=O.grade,ye=O.tint,we=Math.max(.001,Vt[0]);d[0]=1/Math.max(.001,Vt[1]),d[1]=1/(we*Math.max(.001,ye[0])),d[2]=1/(we*Math.max(.001,ye[1])),d[3]=1/(we*Math.max(.001,ye[2])),t.uniform4fv(c.u_unlit,d)}if(Mt){let Vt=O.darkMap,ye=Vt.tile>0?Vt.tile:8;vt[0]=O.darkU[0],vt[1]=O.darkU[1],vt[2]=O.darkU[2],vt[3]=1,Gt[0]=Vt.x,Gt[1]=Vt.y,Gt[2]=1/(Vt.cols*ye),Gt[3]=1/(Vt.rows*ye),t.uniform4fv(c.u_darkRect,Gt),t.uniform3fv(c.u_giSky,O.giSkyL)}else vt[0]=0,vt[1]=0,vt[2]=1,vt[3]=0;t.uniform4fv(c.u_dark,vt),t.uniform4fv(c.u_ptDith,O.ptDith),t.uniform4fv(c.u_ptW,O.ptW),t.uniform4fv(c.u_poolQ,O.poolQ),t.uniform4fv(c.u_toe2,O.toe2),t.uniform4fv(c.u_ambL,O.ambL),t.uniform4fv(c.u_warm,O.warm);let Ut=O.skyLv;if(Ut[0]>.5){let Vt=r-2,ye=a-2,we=(Ut[2]>0?Ut[2]:O.skyGlow[2])*ye;Y[0]=O.skyTop[0],Y[1]=O.skyTop[1],Y[2]=O.skyTop[2],Y[3]=Ut[0],ct[0]=O.skyBottom[0],ct[1]=O.skyBottom[1],ct[2]=O.skyBottom[2],ct[3]=Ut[1],ht[0]=O.skyGlowColor[0],ht[1]=O.skyGlowColor[1],ht[2]=O.skyGlowColor[2],ht[3]=Ut[3],lt[0]=O.skyGlow[0]*Vt,lt[1]=O.skyGlow[1]*ye,lt[2]=1/Math.max(1,O.skyGlow[2]*ye),lt[3]=1/Math.max(1,we),at[0]=O.skyGlowPar||0,at[1]=O.skyGlowParY||0,at[2]=ye,at[3]=0,t.uniform4fv(c.u_skyB,ct),t.uniform4fv(c.u_skyG,ht),t.uniform4fv(c.u_skyP,lt),t.uniform4fv(c.u_skyQ,at),Ut[3]>.5&&t.uniform3fv(c.u_skyRamp,O.skyRamp)}else Y[3]=0;t.uniform4fv(c.u_skyA,Y),t.uniform2f(c.u_camera,O.camI[0],O.camI[1]);let Xt=O.cls;Xt?(t.uniform1fv(c.u_clsZ,Xt.z),t.uniform1i(c.u_clsWorld,Xt.world),t.uniform1i(c.u_clsSky,Xt.sky),t.uniform1i(c.u_clsCount,Xt.count),t.uniform2iv(c.u_clsScroll,Xt.scroll),t.uniform2fv(c.u_clsPar,Xt.par),t.uniform2fv(c.u_camRange,Xt.camRange),t.uniform2fv(c.u_farPar,Xt.farPar)):(t.uniform1fv(c.u_clsZ,At),t.uniform1i(c.u_clsWorld,0),t.uniform1i(c.u_clsSky,-1),t.uniform1i(c.u_clsCount,1),st[0]=O.camI[0]-1,st[1]=O.camI[1]-1,t.uniform2iv(c.u_clsScroll,st),t.uniform2fv(c.u_clsPar,Rt),t.uniform2fv(c.u_camRange,Bt),t.uniform2fv(c.u_farPar,Dt));let Qt=!!R.frozen&&!!Xt&&O.frz[2]>.5;V[0]=Qt?O.frz[0]:0,V[1]=Qt?O.frz[1]:0,V[2]=Qt?1:0,V[3]=0,t.uniform4fv(c.u_frz,V),Qt&&t.uniform4fv(c.u_frzBand,O.frzBand),t.uniform1i(c.u_frzCls,Qt&&O.frzOverlay&&Xt.far>=0?Xt.far:-1),t.uniform4fv(c.u_giFar,O.giFar),t.uniform3fv(c.u_ambNear,Mt?O.ambNear0:O.ambNear),t.uniform3fv(c.u_ambFar,Mt?O.ambFar0:O.ambFar),t.uniform3fv(c.u_sunColor,Mt?O.sunColor0:O.sunColor),t.uniform3fv(c.u_ambNearF,O.farAmbNear),t.uniform3fv(c.u_ambFarF,O.farAmbFar),t.uniform3fv(c.u_sunColorF,O.farSun),t.uniform4fv(c.u_sun,O.sun),_[0]=O.gi[0],_[1]=O.gi[1],_[2]=O.gi[2],_[3]=R.giDir?O.gi[3]:0,t.uniform4fv(c.u_gi,_),t.uniform4fv(c.u_light,O.light),t.uniform3fv(c.u_fogNear,O.fogNear),t.uniform3fv(c.u_fogFar,O.fogFar),t.uniform4fv(c.u_fog,O.fog),w[0]=O.fog2[0]===O.fog2[0]?O.fog2[0]:O.camI[1]+(a-2),w[1]=O.fog2[1],w[2]=O.fog2[2],w[3]=O.fog2[3],t.uniform4fv(c.u_fog2,w),t.uniform3fv(c.u_shaft,O.shaft),t.uniform4fv(c.u_shaftCol,O.shaftCol),t.uniform4fv(c.u_shaftQ,O.shaftQ),t.uniform4fv(c.u_far,O.far),t.uniform4fv(c.u_far2,O.far2),t.uniform4fv(c.u_misc,O.misc);let te=Qt?O.frzBeam:O.ctx&&O.ctx.shaftBeam;te&&te[0]>.5?(pt[0]=te[1],pt[1]=te[2],pt[2]=te[3],pt[3]=te[4],pt[4]=te[5],pt[5]=te[6],pt[6]=te[7],pt[7]=te[8],pt[8]=te[9],pt[9]=te[10],pt[10]=te[11],pt[11]=te[12]):pt[0]=0,t.uniform4fv(c.u_beamA,gt),t.uniform4fv(c.u_beamB,qt),t.uniform4fv(c.u_beamC,tt);let se=O.frame;if(se[3]>0){let Vt=O.grade,ye=O.tint,we=Math.max(.001,Vt[1]),be=Math.max(.001,Vt[0]);for(let Se=0;Se<3;Se++){let $e=(jd(se[Se])-.5)/we+.5;z[Se]=Bd(Math.min(1,Math.max(0,$e)))/(be*Math.max(.001,ye[Se]))}z[3]=se[3]}else z[3]=0;t.uniform4fv(c.u_frame,z),t.uniform1i(c.u_ptCount,_t),t.uniform4fv(c.u_actor,O.actor),t.uniform4fv(c.u_toe,O.toe);let ne=Math.min(ga,O.areaCount|0);if(t.uniform1i(c.u_areaCount,ne),ne>0&&(t.uniform4fv(c.u_area,O.area),t.uniform4fv(c.u_areaCol,O.areaCol),t.uniform4fv(c.u_areaK,O.areaK),t.uniform3fv(c.u_areaLv,O.areaLv)),t.uniform4fv(c.u_rimCol,O.rimCol),O.rimCol[3]>.5){t.uniform4fv(c.u_rim,O.rim),t.uniform4fv(c.u_rimK,O.rimK),t.uniform4fv(c.u_rimP,O.rimP);let Vt=O.playExt;t.uniform4i(c.u_rimExt,Vt[0]-O.camI[0]+1,Vt[1]-O.camI[1]+1,Vt[2]-O.camI[0]+1,Vt[3]-O.camI[1]+1)}if(t.uniform4fv(c.u_fogL,O.fogL),t.uniform4fv(c.u_fogLK,O.fogLK),_t>0){t.uniform4fv(c.u_ptPos,p),t.uniform4fv(c.u_ptCol,h),t.uniform4fv(c.u_ptExt,M),t.uniform3fv(c.u_ptT,O.ptT);let Vt=O.ptV,ye=O.pt[0];C[0]=Vt[0]*ye,C[1]=Vt[1]*ye,C[2]=Vt[2]*ye,t.uniform3fv(c.u_ptV,C),t.uniform4fv(c.u_ptOpt,O.ptOpt),t.uniform4fv(c.u_ptQ,O.ptQ),t.uniform3fv(c.u_ptNear,O.ptNear),t.uniform2fv(c.u_ptN,O.ptN)}return t.uniform1f(c.u_giRange,R.giRange|0),t.uniform1i(c.u_mode,ft),t.bindVertexArray(null),t.drawArrays(t.TRIANGLES,0,3),t.activeTexture(t.TEXTURE8),t.bindTexture(t.TEXTURE_2D,null),t.activeTexture(t.TEXTURE7),t.bindTexture(t.TEXTURE_2D,null),t.activeTexture(t.TEXTURE6),t.bindTexture(t.TEXTURE_2D,null),t.activeTexture(t.TEXTURE0),It.tex[0]},dispose(){o.dispose(),i.dispose(),Ot&&t.deleteTexture(Ot),t.deleteTexture(et),t.deleteTexture(m),t.deleteProgram(l.program)}}}var ti,Tl,Pd,Cd,Rr,Ud,Jo,Bd,jd,Xd,qd,Zc,$d,Sl=Qe(()=>{Wn();kl();Ca();ea();ti=Object.freeze({normal:0,fog:1,light:2,haze:3}),Tl=12,Pd=96,Cd=48,Rr=64,Ud=9,Jo=48,Bd=t=>t<=.04045?t/12.92:Math.pow((t+.055)/1.055,2.4),jd=t=>t<=0?0:t<=.0031308?t*12.92:1.055*Math.pow(t,1/2.4)-.055,Xd=Object.freeze({plain:0,point:1,spark:2,glow:3}),qd=["plain","point","spark","glow"],Zc=.25,$d=-8192});var Jc,cs,El,zl,ei,tf,ef,nf,Fl,rf,af,of,sf,lf,cf,ff=Qe(()=>{Fr();Jc=0,cs=1,El=2,zl=3,ei=4,tf=5,ef=6,nf=7,Fl=9,rf=8,af=10,of=11,sf=12,lf=`#version 300 es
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
`,cf=`${Rn}
${zr}
${Ki}
${ya}
${Yi}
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
`});var hf,ni,Ir,uf,ri,Ll=Qe(()=>{Wn();cn();ff();hf=6,ni=26,Ir=ni*4,uf=(t,e)=>{let n=e<=0?0:e>=1?255:e*255+.5|0;return(t>>16&255|t&65280|(t&255)<<16|n<<24)>>>0},ri=class{constructor(e=2048){this._cap=e,this._buf=new ArrayBuffer(e*Ir),this._f=new Float32Array(this._buf),this._u=new Uint32Array(this._buf),this.count=0,this.lastCount=0,this._gain=1,this._flags=0,this._air=!1,this._on=0,this._clear=0,this.skipAir=!1,this._vs=new Float32Array(13),this._ss=new Float32Array(5),this._hs=new Float32Array(5),this._cs=new Float32Array(10),this._ms=new Float32Array(12),this._readsScene=!1,this._sceneCopy=null,this._dummy=null,this._resetVeil(),this._gl=null,this._prog=null,this._vao=null,this._vbo=null,this._bufW=0,this._bufH=0}resetStyle(){return this._gain=1,this._flags=0,this._air=!1,this._on=0,this._clear=0,this._resetVeil(),this}_resetVeil(){let e=this._vs;e[0]=24,e[1]=24,e[2]=3,e[3]=.6,e[4]=.5,e[5]=1,e[6]=0,e[7]=.25,e[8]=Math.atan2(-1,-1),e[9]=0,e[10]=0,e[11]=0,e[12]=0;let n=this._ss;n[0]=.6,n[1]=1,n[2]=.6,n[3]=1,n[4]=0;let r=this._hs;r[0]=1,r[1]=32,r[2]=.3,r[3]=1,r[4]=0;let a=this._cs;a[0]=22,a[1]=22,a[2]=1,a[3]=.3,a[4]=.25,a[5]=1,a[6]=1,a[7]=1,a[8]=0,a[9]=0;let s=this._ms;s[0]=1,s[1]=1,s[2]=.35,s[3]=1,s[4]=0,s[5]=0,s[6]=0,s[7]=0,s[8]=0,s[9]=0,s[10]=0,s[11]=0}mirrorStyle(e){let n=this._ms;if(e.row!==void 0&&(n[0]=Math.max(1,Math.round(e.row))),e.jitter!==void 0&&(n[1]=Math.max(0,e.jitter)),e.gap!==void 0&&(n[2]=Math.max(0,Math.min(1,e.gap))),e.stretch!==void 0&&(n[3]=Math.max(.05,e.stretch)),e.src!==void 0){let r=e.src;r&&r.length>=2?(n[4]=Math.max(1,hn(Math.min(r[0],r[1]))),n[5]=Math.max(1,hn(Math.max(r[0],r[1])))):(n[4]=0,n[5]=0)}return e.seed!==void 0&&(n[6]=e.seed|0),e.axis!==void 0&&(n[7]=e.axis==="x"?1:0),e.dx!==void 0&&(n[8]=Math.round(e.dx)),e.fade!==void 0&&(n[9]=Math.max(0,Math.min(1,e.fade))),e.smear!==void 0&&(n[10]=Math.max(0,Math.round(e.smear))),e.depth!==void 0&&(n[11]=Math.max(0,e.depth)),this}mirror(e,n,r,a,s,o=16777215,i=1,l=0){if(!(r>0)||!(a>0)||!(i>0))return this;let c=this._ms,f=this._put(sf,e,n,e+r,n+a,s,o,i,Math.floor(l),c[6]);if(f<0)return this;let u=this._f;return u[f+10]=c[0],u[f+11]=c[1],u[f+12]=c[2],u[f+13]=c[3],u[f+14]=c[4],u[f+15]=c[5],u[f+16]=c[7],u[f+17]=c[8],u[f+18]=c[9],u[f+19]=c[10],u[f+20]=c[11],this._readsScene=!0,this}shimmerStyle(e){let n=this._hs;return e.row!==void 0&&(n[0]=Math.max(1,Math.round(e.row))),e.cell!==void 0&&(n[1]=Math.max(0,e.cell)),e.edge!==void 0&&(n[2]=Math.max(0,e.edge)),e.parallax!==void 0&&(n[3]=e.parallax),e.seed!==void 0&&(n[4]=e.seed|0),this}causticStyle(e){let n=this._cs;return e.cell!==void 0&&(typeof e.cell=="number"?(n[0]=e.cell,n[1]=e.cell):(n[0]=e.cell[0],n[1]=e.cell[1])),e.width!==void 0&&(n[2]=Math.max(.5,e.width)),e.grain!==void 0&&(n[3]=e.grain),e.edge!==void 0&&(n[4]=e.edge),e.fade!==void 0&&(n[5]=e.fade[0],n[6]=e.fade[1]),e.parallax!==void 0&&(n[7]=e.parallax),e.seed!==void 0&&(n[8]=e.seed|0),this}shimmer(e,n,r,a,s=1,o=0){if(!(r>0)||!(a>0)||!(s>=.5)||this.skipAir)return this;let i=this._put(af,e,n,e+r,n+a,s,0,1,o,this._hs[4]);if(i<0)return this;let l=this._f,c=this._hs;return l[i+10]=c[0],l[i+11]=c[1],l[i+12]=c[2],l[i+13]=c[3],this._readsScene=!0,this}caustic(e,n,r,a,s,o=1,i=0){if(!(r>0)||!(a>0)||!(o>0))return this;let l=this._cs,c=this._put(of,e,n,e+r,n+a,l[2],s,o,i,l[8]);if(c<0)return this;let f=this._f;return f[c+10]=l[0],f[c+11]=l[1],f[c+12]=l[3],f[c+13]=l[4],f[c+14]=l[5],f[c+15]=l[6],f[c+16]=l[7],this}veilStyle(e){let n=this._vs;return e.cell!==void 0&&(typeof e.cell=="number"?(n[0]=e.cell,n[1]=e.cell):(n[0]=e.cell[0],n[1]=e.cell[1])),e.levels!==void 0&&(n[2]=Math.max(1,Math.min(15,Math.round(e.levels)))),e.grain!==void 0&&(n[3]=e.grain),e.edge!==void 0&&(n[4]=e.edge),e.parallax!==void 0&&(n[5]=e.parallax),e.shade!==void 0&&(n[6]=e.shade),e.dither!==void 0&&(n[7]=e.dither),e.light!==void 0&&(n[8]=Math.atan2(e.light[1],e.light[0])),e.wrap!==void 0&&(n[9]=Math.max(0,Math.round(e.wrap))),e.seed!==void 0&&(n[10]=e.seed|0),e.core!==void 0&&(n[11]=Math.max(0,Math.min(1,e.core))),e.turn!==void 0&&(n[12]=e.turn==="axis"?NaN:+e.turn||0),this}streakStyle(e){let n=this._ss;return e.gap!==void 0&&(n[0]=e.gap),e.jitter!==void 0&&(n[1]=e.jitter),e.taper!==void 0&&(n[2]=e.taper),e.row!==void 0&&(n[3]=Math.max(1,Math.round(e.row))),e.dir!==void 0&&(n[4]=e.dir==="right"?1:e.dir==="up"?2:e.dir==="left"?3:0),this}style(e){if(e.air!==void 0&&(this._air=!!e.air),e.on!==void 0){let r=e.on;this._on=r&&r.length>=2?Math.max(1,hn(Math.min(r[0],r[1])))*256+Math.max(1,hn(Math.max(r[0],r[1]))):0}e.absorb!==void 0&&(this._clear=1-Math.max(0,Math.min(1,e.absorb)));let n=this._flags;return e.blend!==void 0&&(n=n&-65281|(e.blend==="add"?256:e.blend==="mix"?512:0)),e.lit!==void 0&&(n=n&-65537|(e.lit?65536:0)),e.onMat!==void 0&&(n=n&-131073|(e.onMat?131072:0)),e.z!==void 0&&(n=n&16777215|(e.z>0?hn(e.z):0)<<24),e.gain!==void 0&&(this._gain=e.gain),this._flags=n>>>0,this}clear(){return this.count=0,this._readsScene=!1,this}_next(){if(this.count===this._cap){let e=this._cap*2,n=new ArrayBuffer(e*Ir);new Uint32Array(n).set(this._u),this._buf=n,this._f=new Float32Array(n),this._u=new Uint32Array(n),this._cap=e}return this.count++*ni}_put(e,n,r,a,s,o,i,l,c=0,f=0){if(this._air&&this.skipAir)return-1;let u=this._next(),d=this._f,m=this._u;d[u]=n,d[u+1]=r,d[u+2]=a,d[u+3]=s,d[u+4]=o,d[u+5]=this._gain,d[u+6]=c,d[u+7]=f,m[u+8]=uf(i,l),m[u+9]=(this._flags|e)>>>0;for(let x=10;x<ni;x++)d[u+x]=0;return d[u+22]=this._on,d[u+24]=this._clear,(this._flags&65280)===512&&(this._readsScene=!0),u}veil(e,n,r,a,s,o=1,i=0,l=0){return this._veil(ef,e,n,r,a,s,o,i,l)}veilRect(e,n,r,a,s,o=1,i=0,l=0){return this._veil(nf,e+r/2,n+a/2,r/2,a/2,s,o,i,l)}plume(e,n,r,a,s,o,i,l=1,c=0,f=0,u=0,d=0){if(!(l>0)||!(s>0||o>0))return this;let m=this._veilRec(Fl,e,n,r,a,i,l,u,d);if(m>=0){let x=this._f;x[m+18]=s,x[m+19]=o,x[m+20]=c,x[m+21]=f,x[m+25]!==x[m+25]&&(x[m+25]=Math.atan2(r-e,a-n))}return this}_veilRec(e,n,r,a,s,o,i,l,c){let f=this._vs,u=this._put(e,n,r,a,s,f[8],o,i,l,c+f[10]*997);if(u<0)return u;let d=this._f;return d[u+10]=f[0],d[u+11]=f[1],d[u+12]=f[2]+16*f[9],d[u+13]=f[3],d[u+14]=f[4],d[u+15]=f[5],d[u+16]=f[6],d[u+17]=f[7],d[u+23]=f[11],d[u+25]=f[12]!==f[12]&&e!==Fl?0:f[12],u}_veil(e,n,r,a,s,o,i,l,c){return!(i>0)||!(a>0)||!(s>0)?this:(this._veilRec(e,n,r,a,s,o,i,l,c),this)}streak(e,n,r,a,s,o=1,i=0,l=0){if(!(o>0)||!(r>0)||!(a>0))return this;let c=this._put(rf,e,n,r,a,this._ss[4],s,o,i|0,Math.floor(l));if(c<0)return this;let f=this._f,u=this._ss;return f[c+10]=u[0],f[c+11]=u[1],f[c+12]=u[2],f[c+13]=u[3],this}tri(e,n,r,a,s,o,i,l=1){return l>0&&this._put(ei,e,n,r,a,0,i,l,s,o),this}quad(e,n,r,a,s,o,i,l,c,f=1){return f<=0?this:(this._put(ei,e,n,r,a,0,c,f,s,o),this._put(ei,e,n,s,o,0,c,f,i,l),this)}poly(e,n,r=1,a=e.length>>1){if(r<=0||a<3)return this;let s=e[0],o=e[1];for(let i=1;i+1<a;i++)this._put(ei,s,o,e[i*2],e[i*2+1],0,n,r,e[i*2+2],e[i*2+3]);return this}band(e,n,r,a,s,o,i,l=1){let c=r-e,f=a-n,u=Math.sqrt(c*c+f*f);if(l<=0||u<1e-6)return this;let d=-f/u,m=c/u,x=s*.5,E=o*.5;return this.quad(e+d*x,n+m*x,r+d*E,a+m*E,r-d*E,a-m*E,e-d*x,n-m*x,i,l)}ring(e,n,r,a,s,o=1,i=1){return o>0&&r>0&&a>0&&this._put(tf,e,n,r,a,0,s,o,i>0?i:1,0),this}star(e,n,r,a,s=1,o=1){if(!(s>0))return this;let i=Math.floor(e),l=Math.floor(n),c=o>=2?2:1,f=Math.max(0,Math.round(r));if(this.rect(i,l,c,c,a,s),f<1)return this;let u=Math.ceil(f/2),d=f-u;if(this.rect(i-u,l,u,c,a,s).rect(i+c,l,u,c,a,s),this.rect(i,l-u,c,u,a,s).rect(i,l+c,c,u,a,s),d>0){let m=s*.5;this.rect(i-f,l,d,c,a,m).rect(i+c+u,l,d,c,a,m),this.rect(i,l-f,c,d,a,m).rect(i,l+c+u,c,d,a,m)}return this}ellipse(e,n,r,a,s,o=1){return r>0&&a>0?this.ring(e,n,r,r,s,o,a/r):this}glow(e,n,r,a,s=1,o=2){return r>0&&s>0&&this._put(Jc,e,n,r,o,0,a,s),this}rect(e,n,r,a,s,o=1){return r<0&&(e+=r,r=-r),a<0&&(n+=a,a=-a),r>0&&a>0&&o>0&&this._put(cs,e,n,e+r,n+a,0,s,o),this}line(e,n,r,a,s,o,i=1){if(i<=0)return this;if(s<1.5){let l=r-e,c=a-n;if(Math.abs(l)>=Math.abs(c)?l<0:c<0){let f=e;e=r,r=f,f=n,n=a,a=f}this._put(El,e,n,r,a,0,o,i)}else this._put(El,e,n,r,a,s*.5,o,i);return this}circle(e,n,r,a,s=1){return s<=0?this:r<.75?this.point(e,n,1,a,s):(this._put(zl,e,n,r,0,0,a,s),this)}point(e,n,r,a,s=1){if(s<=0)return this;let o=r<1?1:Math.round(r),i=Math.floor(e-(o-1)*.5),l=Math.floor(n-(o-1)*.5);return this._put(cs,i,l,i+o,l+o,0,a,s),this}pixel(e,n,r,a=1){return this.point(e,n,1,r,a)}points(e,n){if(this._air&&this.skipAir)return this;let r=this._flags,a=this._gain;for(let s=0,o=0;s<n;s++,o+=hf){let i=e[o+4];if(!(i>0))continue;let l=this._next(),c=this._f,f=this._u,u=e[o+2],d=cs;if(e[o+5]>=.5&&u*.5>=.75)d=zl,c[l]=e[o],c[l+1]=e[o+1],c[l+2]=u*.5,c[l+3]=0;else{let m=e[o+5]>=.5||u<1?1:Math.round(u),x=(m-1)*.5,E=Math.floor(e[o]-x),_=Math.floor(e[o+1]-x);c[l]=E,c[l+1]=_,c[l+2]=E+m,c[l+3]=_+m}c[l+4]=0,c[l+5]=a,c[l+6]=0,c[l+7]=0,f[l+8]=uf(e[o+3]|0,i),f[l+9]=(r|d)>>>0;for(let m=10;m<ni;m++)c[l+m]=0;c[l+22]=this._on,c[l+24]=this._clear,(r&65280)===512&&(this._readsScene=!0)}return this}init(e,n){this._gl=e,this._bufW=n.width,this._bufH=n.height;let r=this._prog=De(e,lf,cf,"fx");e.useProgram(r.program),e.uniform1i(r.loc.u_aux,0),e.uniform1i(r.loc.u_sun,1),e.uniform1i(r.loc.u_giTex,2),e.uniform1i(r.loc.u_darkMap,3),e.uniform1i(r.loc.u_scene,4),e.uniform1i(r.loc.u_mat,5),e.uniform1i(r.loc.u_matTab,6),this._dummy=nn(e,{width:1,height:1,data:new Uint8Array(4)}),e.uniform2f(r.loc.u_bufSize,n.width,n.height),e.uniform2f(r.loc.u_invBuf,1/n.width,1/n.height),this._vao=e.createVertexArray(),this._vbo=e.createBuffer(),e.bindVertexArray(this._vao),e.bindBuffer(e.ARRAY_BUFFER,this._vbo),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,4,e.FLOAT,!1,Ir,0),e.vertexAttribDivisor(0,1),e.enableVertexAttribArray(1),e.vertexAttribPointer(1,4,e.FLOAT,!1,Ir,16),e.vertexAttribDivisor(1,1),e.enableVertexAttribArray(2),e.vertexAttribPointer(2,4,e.UNSIGNED_BYTE,!0,Ir,32),e.vertexAttribDivisor(2,1),e.enableVertexAttribArray(3),e.vertexAttribIPointer(3,4,e.UNSIGNED_BYTE,Ir,36),e.vertexAttribDivisor(3,1),e.enableVertexAttribArray(4),e.vertexAttribPointer(4,4,e.FLOAT,!1,Ir,40),e.vertexAttribDivisor(4,1),e.enableVertexAttribArray(5),e.vertexAttribPointer(5,4,e.FLOAT,!1,Ir,56),e.vertexAttribDivisor(5,1),e.enableVertexAttribArray(6),e.vertexAttribPointer(6,4,e.FLOAT,!1,Ir,72),e.vertexAttribDivisor(6,1),e.enableVertexAttribArray(7),e.vertexAttribPointer(7,4,e.FLOAT,!1,Ir,88),e.vertexAttribDivisor(7,1),e.bindVertexArray(null),e.bindBuffer(e.ARRAY_BUFFER,null)}flush(e,n,r){let a=this._gl,s=this.count,o=this._prog;if(this.lastCount=s,!a||!o||s===0)return 0;let i=this._readsScene?this._copyScene(a,e):null;e.bind(),a.enable(a.BLEND),a.blendFunc(a.ONE,a.ONE_MINUS_SRC_ALPHA),a.colorMask(!0,!0,!0,!1),a.useProgram(o.program),a.activeTexture(a.TEXTURE0),a.bindTexture(a.TEXTURE_2D,n.gAux),a.activeTexture(a.TEXTURE1),a.bindTexture(a.TEXTURE_2D,n.sun),a.activeTexture(a.TEXTURE2),a.bindTexture(a.TEXTURE_2D,n.gi),a.uniform2f(o.loc.u_origin,r.camI[0]-1,r.camI[1]-1),a.uniform2f(o.loc.u_camF,r.camF[0],r.camF[1]),a.uniform3fv(o.loc.u_ambient,r.ambNear),a.uniform3fv(o.loc.u_sunColor,r.sunColor),a.uniform4fv(o.loc.u_gi,r.gi),a.uniform1f(o.loc.u_giRange,n.giRange|0);let l=n.dark;return l&&l.tex?(a.activeTexture(a.TEXTURE3),a.bindTexture(a.TEXTURE_2D,l.tex),a.uniform4fv(o.loc.u_dark,l.u),a.uniform4fv(o.loc.u_darkRect,l.rect)):a.uniform4f(o.loc.u_dark,0,0,1,0),a.activeTexture(a.TEXTURE4),a.bindTexture(a.TEXTURE_2D,i||this._dummy),a.activeTexture(a.TEXTURE5),a.bindTexture(a.TEXTURE_2D,n.gMat||this._dummy),a.activeTexture(a.TEXTURE6),a.bindTexture(a.TEXTURE_2D,n.matTab||this._dummy),a.activeTexture(a.TEXTURE0),a.bindVertexArray(this._vao),a.bindBuffer(a.ARRAY_BUFFER,this._vbo),a.bufferData(a.ARRAY_BUFFER,this._cap*Ir,a.STREAM_DRAW),a.bufferSubData(a.ARRAY_BUFFER,0,this._u,0,s*ni),a.drawArraysInstanced(a.TRIANGLE_STRIP,0,4,s),a.bindVertexArray(null),a.colorMask(!0,!0,!0,!0),a.disable(a.BLEND),s}_copyScene(e,n){let r=this._sceneCopy;if(!r||r.width!==n.width||r.height!==n.height){r&&r.dispose(),e.bindFramebuffer(e.FRAMEBUFFER,n.fbo);let a=e.getFramebufferAttachmentParameter(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.FRAMEBUFFER_ATTACHMENT_COMPONENT_TYPE),s=e.getFramebufferAttachmentParameter(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.FRAMEBUFFER_ATTACHMENT_RED_SIZE),o=a===e.FLOAT?s>16?{internalFormat:e.RGBA32F,format:e.RGBA,type:e.FLOAT}:{internalFormat:e.RGBA16F,format:e.RGBA,type:e.HALF_FLOAT}:{internalFormat:e.RGBA8,format:e.RGBA,type:e.UNSIGNED_BYTE};r=this._sceneCopy=_e(e,{width:n.width,height:n.height,attachments:[o]})}return e.bindFramebuffer(e.READ_FRAMEBUFFER,n.fbo),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,r.fbo),e.blitFramebuffer(0,0,n.width,n.height,0,0,n.width,n.height,e.COLOR_BUFFER_BIT,e.NEAREST),e.bindFramebuffer(e.FRAMEBUFFER,null),r.tex[0]}dispose(){let e=this._gl;e&&(this._sceneCopy&&(this._sceneCopy.dispose(),this._sceneCopy=null),this._dummy&&(e.deleteTexture(this._dummy),this._dummy=null),this._prog&&e.deleteProgram(this._prog.program),this._vao&&e.deleteVertexArray(this._vao),this._vbo&&e.deleteBuffer(this._vbo),this._prog=null,this._vao=null,this._vbo=null,this._gl=null)}}});var df,Rl,mf,pf,xf,yf=Qe(()=>{Fr();df=`${Rn}
${zr}
${ya}
${ra}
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
`,Rl=Object.freeze({albedo:1,depth:2,normal:3,emissive:4,occluder:5,scene:6,sun:7,gi:8,shafts:9,linear:10,lightHatch:11,lightStops:12,shadow:13,material:14,occlusion:15}),mf=9,pf=3,xf=`${Rn}
${zr}
${ra}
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
`});function Mf(t,e,n){let r=n.width,a=n.height,s=_e(t,{width:r,height:a,attachments:[{filter:t.LINEAR}]}),o=_e(t,{width:r,height:a,attachments:[{filter:t.LINEAR}]}),i=De(t,Ve,df,"grade"),l=i.loc;t.useProgram(i.program),t.uniform1i(l.u_hdr,0),t.uniform1i(l.u_bloom,1),t.uniform1i(l.u_aux,2),t.uniform1i(l.u_palA,3),t.uniform1i(l.u_palB,4),t.uniform1i(l.u_lutA,5),t.uniform1i(l.u_lutB,6),t.uniform1i(l.u_albedo,7),t.uniform2f(l.u_invBuf,1/r,1/a);let c=De(t,Ve,xf,"debugview"),f=c.loc;t.useProgram(c.program),t.uniform1i(f.u_albedo,0),t.uniform1i(f.u_aux,1),t.uniform1i(f.u_tex,2),t.uniform2f(f.u_invBuf,1/r,1/a);let u=nn(t,{width:1,height:1,depth:1,data:new Uint8Array([0,0,0,255])}),d=nn(t,{width:1,height:1,data:new Uint8Array([0,0,0,255])}),m=new Float32Array(4),x=new Float32Array(1),E=new Float32Array(4),_=new Float32Array(4),w=new Float32Array(4),z=new Map,p=new Set;function h(y){if(y==null)return null;let S=z.get(y);if(S!==void 0)return S;let P=bl(y);if(!P)return p.has(y)||(p.add(y),console.warn(`[lut] palette "${String(y)}" is not registered \u2014 passing colours through`)),null;let b=P.size,q={lut:nn(t,{width:b,height:b,depth:b,data:P.data}),pal:nn(t,{width:256,height:1,data:P.palette}),size:b,buildMs:P.buildMs};return z.set(y,q),t.bindTexture(t.TEXTURE_3D,null),t.bindTexture(t.TEXTURE_2D,null),q}function M(y,S){t.uniform1fv(y.u_clsZ,S.z),t.uniform1i(y.u_clsWorld,S.world),t.uniform1i(y.u_clsSky,S.sky),t.uniform1i(y.u_clsCount,S.count)}return{target:s,scratch:o,get texture(){return s.tex[0]},resolve:h,render(y,S,P,b,q,D,U=s,G=null){let Z=D?h(b.palette):null,Q=Z&&b.opts[1]>0?h(b.paletteB):null;U.bind(),t.disable(t.BLEND),t.useProgram(i.program),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,y),t.activeTexture(t.TEXTURE1),t.bindTexture(t.TEXTURE_2D,S),t.activeTexture(t.TEXTURE2),t.bindTexture(t.TEXTURE_2D,P),t.activeTexture(t.TEXTURE3),t.bindTexture(t.TEXTURE_2D,Z?Z.pal:d),t.activeTexture(t.TEXTURE4),t.bindTexture(t.TEXTURE_2D,Q?Q.pal:d),t.activeTexture(t.TEXTURE5),t.bindTexture(t.TEXTURE_3D,Z?Z.lut:u),t.activeTexture(t.TEXTURE6),t.bindTexture(t.TEXTURE_3D,Q?Q.lut:u),t.activeTexture(t.TEXTURE7),t.bindTexture(t.TEXTURE_2D,G||d),_[0]=G&&b.land?b.land[0]:0,_[1]=b.land?b.land[1]:0,_[2]=b.land?b.land[2]:0,t.uniform4fv(l.u_land,_),t.uniform4fv(l.u_grade,b.grade),t.uniform3fv(l.u_tint,b.tint),m[0]=b.opts[0],m[1]=b.opts[1],m[2]=Z?Q?2:1:0,m[3]=b.opts[3],t.uniform4fv(l.u_opts,m);let K=b.post;return E[0]=K?K[0]:0,E[1]=K?K[1]:b.grade[3],E[2]=b.frame?b.frame[3]:0,b.ctx&&b.ctx.bloomQuantized&&(E[0]=0),E[3]=b.ptQ?1:0,t.uniform4fv(l.u_post,E),t.uniform2iv(l.u_clsAnchor,q.anchor),M(l,q),t.bindVertexArray(null),t.drawArrays(t.TRIANGLES,0,3),t.activeTexture(t.TEXTURE5),t.bindTexture(t.TEXTURE_3D,null),t.activeTexture(t.TEXTURE6),t.bindTexture(t.TEXTURE_3D,null),U.tex[0]},renderDebug(y,S,P,b,q,D=1,U=s){return U.bind(),t.disable(t.BLEND),t.useProgram(c.program),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,S),t.activeTexture(t.TEXTURE1),t.bindTexture(t.TEXTURE_2D,P),t.activeTexture(t.TEXTURE2),t.bindTexture(t.TEXTURE_2D,b),t.uniform1i(f.u_view,Rl[y]||Rl.linear),x[0]=D,t.uniform1fv(f.u_gain,x),w[0]=1,w[1]=mf,w[2]=pf,t.uniform4fv(f.u_lview,w),M(f,q),t.bindVertexArray(null),t.drawArrays(t.TRIANGLES,0,3),U.tex[0]},dispose(){s.dispose(),o.dispose(),t.deleteProgram(i.program),t.deleteProgram(c.program),t.deleteTexture(u),t.deleteTexture(d);for(let y of z.values())y&&(t.deleteTexture(y.lut),t.deleteTexture(y.pal));z.clear()}}}var wf=Qe(()=>{Wn();yf();uo()});function ho(t,e){let n=t&&t.loop>0?+t.loop:0;return n>0&&e>0?n/Math.max(1,Math.round(n/e)):e}function Il(t={}){let e=Math.PI/180,n=Te(t.unit),r=(t.azimuth??110)*e,a=Math.min(90,Math.max(0,t.elevation??45)),s=a*e,o=!!t.behind,i=Math.sin(s),l=Math.cos(s),c=p=>Math.round(p*1e6)/1e6+0,f=[c(-Math.cos(r)),c(Math.sin(r))],u=t.color?[t.color[0],t.color[1],t.color[2]]:null,d=t.intensity??1,m=i>.001?Math.min(3,l/i):3,x=t.face!==void 0?Math.min(1,Math.max(0,t.face)):bf(a,o),E=o?.9:.6+.35*l,_=t.length??n.len(90)*m*(o?1.5:1),w=t.caster??Math.min(n.len(48),t.length!==void 0?t.length*48/90:n.len(48)*Math.max(.25,m)),z={sun:{enabled:!0,dir:f,face:c(x),wrap:c(E),shadowLength:c(_),cast:{dist:c(Math.min(2*n.len(160),(t.length??n.len(160))*Math.max(.25,m))),casterDist:c(Math.max(0,w)),casterThrow:c(Math.max(0,t.throw??Math.max(.25,m))),actorDist:c(t.actor??n.len(24)*Math.min(1,Math.max(.75,m)))}}};return u&&(z.sun.color=u),t.intensity!==void 0&&(z.sun.intensity=d),o&&(z.rim={plane:!0,dir:f,gain:c(1.2*d),width:2},u&&(z.rim.color=u)),z}function bf(t=45,e=!1){let n=Math.sin(Math.min(90,Math.max(0,t))*(Math.PI/180));return e?.3+.15*n:.35+.65*n}function Ol(t){if(!t||!t.palette)return"";let e=t.lights?+t.lights.dither:NaN,n=t.grade?+t.grade.dither:NaN,r=[];return e>Gr.lights&&r.push(`lights.dither ${e} is over ${Gr.lights}`),n>Gr.grade&&r.push(`grade.dither ${n} is over ${Gr.grade}`),r.length?`dither: ${r.join(" and ")} with a palette set: the seam between two palette entries becomes a stipple of single px across every lit surface. Keep lights.dither \u2264 ${Gr.lights} and grade.dither \u2264 ${Gr.grade}; steps round a lamp are cured by ramps that hold the lamp-lit tones and by lights.wobble 0.1\u20130.4, not by a wider dither.`:""}var gf,Hr,Gr,ba=Qe(()=>{fe();gf=Object.freeze([["palette","null","registered palette name or a STABLE colour array; null = no snap","24\u201396 colours as hue ramps"],["paletteB / paletteMix","null / 0","second palette and cross-fade 0..1",""],["grade.exposure","1","multiplies the lit image before the shoulder","0.8\u20131.2"],["grade.contrast","1","contrast about 0.5 (sRGB)","0.9\u20131.1"],["grade.saturation","1","0 = grey","0.75\u20131.1"],["grade.tint","[1,1,1]","multiplies the image (keep ~neutral: tint shifts every material)",""],["grade.shoulder","0.6","identity below, soft roll-off to 1 above","0.5\u20130.8"],["grade.dither","0.03","width of the dithered seam between two palette entries (0 hard, 1 full ordered gradient); wide dither reads as a checker at 1\xD7. Past 0.06 with a palette set the renderer says so once (ditherNotice)","0\u20130.06"],["grade.ditherFar","0","the same behind the play plane [bg]","0"],["grade.bands","0","> 0: light quantised to that many perceptual bands before shading","0"],["sky.top / sky.bottom","[.03,.03,.03] / [.05,.05,.05]","sky gradient (unlit; \xD7 sky.gain) [bg]",""],["sky.gain","1","sky brightness [bg]","0.5\u20131.5"],["sky.glow {x,y,radius,color}",".5, .1, .6, black","glow blob (x, y view fractions; radius of the view height) [bg]","radius 0.45\u20130.6"],["sky.glow {levels,dither,radiusY,ramp}","3 when sky.glow is given, else 0; 0.2, = radius, \u2013","the glow as 1\u20134 FLAT levels, layer-anchored dither, ellipse, colour per level [bg]. levels > 0 REBUILDS the gradient px the sky pass wrote (z 1.0) from these numbers; a px whose albedo is not that gradient (a painted sky layer, a kit drawn on the sky plane) keeps it, so a sky you painted whole needs no sky.glow block (or levels 0)","levels 3, dither 0.2"],["well {x, y?, parallax}","\u2013, \u2013, 0.25","anchor the glow / shaft source in FAR-LAYER px (y for scenes that scroll vertically) [bg]",""],["ambient.near / ambient.far","[.3,.3,.3] / [.4,.4,.4]","fill at z = FRONT \u2192 at the last background band","near 0.05\u20130.3, far 0.1\u20130.45"],["ambient.bg1 / bg2 / bg3","\u2013","a background band's own constant ambient [bg]",""],["ambient.ceiling","\u2013 (silent)","true, or the share of the key the fill must stay under (0.5): ONE console line per scene when ambient.near is past it \u2014 the key = the sun + the strongest light of the frame; past half of it lit and shaded sides sit under a stop apart (flat light). stats.ambientCeiling holds fill / key for every env, asked or not","true while lighting a scene"],["ambient.form","0","the fill comes from the sky: a facet facing up gets (1 + form) of it, one facing down (1 \u2212 form). The form a mass keeps where no key reaches (in shade, and behind the play plane where the GI is one constant) [rigid]","0.4\u20130.7 with relief normals"],["fgLight","0.1","share of key / GI the framing foreground (z < frameZ) gets","0\u20130.2"],["sun.enabled","true","key light on",""],["sun.dir","[0.35, 0.94]","direction the light TRAVELS (x right, y down)","mostly down"],["sun.color / sun.intensity","white / 1 (0.6 without a sun block)","key light","intensity 0\u20131.6"],["sun.wrap","0.6","normal wrap of the key (face + wrap\xB7N\xB7L)","0.3\u20130.9; relief 0.9\u20131"],["sun.face","1","share of the key a CAMERA-FACING px gets (flat normal); a facet tilted away gets face \xD7 nz. < 1 = tops, ledges and lit flanks carry the key, faces sit in half light (high suns). FIGURES TAKE IT TOO: a flat-drawn mover is all camera-facing px, so every px of it gets exactly face \xD7 the key (one tone per colour, never a split) and it sits in the same half light as the walls round it. A figure whose ramp was picked for the full key reads a step dark under face < 1: lift it with env.actorLight, or pass keyLight({ face: 1 })","noon 0.35\u20130.5; 1 elsewhere"],["sun.shadowLength / softness / bias / slack / maxDist","90 / .5 / .012 / .75 / 48","depth-offset shadows (shadowLength and maxDist are px that scale with the frame)",""],["sun.casterMin / casterClamp / farFade / shadowStrength",".24 / Z.HERO / [WALL+.015, bgStart] / 1","who casts; receivers fade before the background",""],["sun.cast {dist, floor, floorFar, near, spread, soak, topDist}","160, .2, .55, [40,88], .06, [2.5,6], = dist","play-plane cast shadow (umbra floor, steps by distance; spread = the half-tone band at a shadow's edge, 2 \xD7 spread \xD7 distance px wide and drawn from where that is a whole px: within 0.5 / spread px of its caster a shadow is crisp, so a short one is all umbra; spread 0 = crisp at any distance)","floor 0.18\u20130.25, floorFar ~0.55"],["sun.cookie {scale, contrast, speed, coverage, softness, wind, fps, far}","140, 0 (off), 0, .55, .5, [1,.25], 12, 0","dappled light patches (contrast > 0 turns them on; speed > 0 makes the scene boil)","contrast \u2264 0.3, speed 0"],["sun.cookie {kind, aspect, farAspect}","'dapple', 1.5, 3","kind 'cloud' = CLOUD SHADOW, the key that is SEEN to move: a few large masses (scale px wide, scale / aspect tall) in two flat levels (umbra + a half-tone band `softness` wide) that TRANSLATE by whole px (wind \xD7 speed), so a shadow slides and nothing boils. Evaluated at the px's own layer position: with `far` > 0 the planes behind show it too (each at its own scale and speed \xD7 its parallax, squashed by farAspect: shadows lying on a sea, a plain), moving in time only, never with the camera [bg, rigid]. The dapple (default) is leaf light: it morphs, and at contrast < 0.3 its drift changes a few px in a hundred. stats.key.cloud says which","contrast 0.3\u20130.45, scale 200\u2013300, speed 4\u201310, far 0.5\u20130.8"],["sun.cast {casterDist, self}","48, true","FORM CASTERS: a play-plane solid painted with occ OCC_CAST (176; gfx/pixelbuf.js) keeps its own light \u2014 the key never shades it with its own body \u2014 and throws its shadow at most casterDist px: nothing more than casterDist px from a form caster is shaded by it, on the ground or on another form caster. casterDist is ONE length for every form caster of the frame, the CAP: under it each caster throws as far as its own body runs along the light (the casterThrow row), so a low prop's shadow is as long as the prop is tall and only a mass taller than the cap reaches it. keyLight() writes the cap from the elevation (48 up to 45\xB0, 28 at 60\xB0, 13 at 75\xB0, never under 12; its `caster` option sets it outright). A thing whose shadow must be longer than the cap, or lie apart from its body, leaves the per-frame cast: a thin thing held off the ground (a rail, a bar on posts) is painted occ 0 with contact shade (paint/rimbake.js bakeOcclusion), a standing mass gets its own baked cast (bakeCast with its `length` and `perByte`). For a mass with its own normals over what it shades (a hull, an envelope, a tank, a boulder); ground and ledges stay occ 255. self false = every solid is a form caster. A low sun with occ 255 masses otherwise puts each mass and everything `dist` px behind it in umbra","casterDist 12\u201364"],["sun.cast.casterThrow","1 (0 with a casterDist of your own)","px of shadow a FORM CASTER throws per px of its OWN BODY along the light, up to casterDist. The cast reads a silhouette, so the body behind the face that looks at a receiver stands for the caster's height: a bar 2 px thick throws 2 px \xD7 casterThrow, a prop 9 px tall 9 px \xD7 casterThrow, a tall mass the whole casterDist, and a rounded body a rounded shadow. An upright throws from its FOOT by the body straight above it: a pole 2 px thick under a side key throws a line as long as it is tall \xD7 casterThrow from its foot (beside its length only its thickness \xD7 casterThrow). keyLight() writes cot(elevation), 0.25 \u2026 3 (1.28 at 38\xB0, 1 at 45\xB0, 0.58 at 60\xB0; its `throw` option sets it outright). A COVER is exempt: an awning, a porch roof, a roof over an open side painted occ OCC_COVER (192; gfx/pixelbuf.js) shades everything within casterDist px down-light of it however thin it is. 0 = no such limit for any form caster, and that is what an env gets that sets casterDist itself and no casterThrow (the length it names is thrown by every form caster). Not applied with self false","0.25\u20133; 0 for the plain sweep"],["sun.cast.actorDist","\u2013 (no cap of its own)","px a MOVER throws its shadow: every px the frame drew that is not the play layer's own (a figure, a carried prop, a Batch platform). Caps the depth-offset shadow (a figure onto the wall behind it) and the cast march (a Batch solid) alike; the scene's own relief keeps shadowLength / maxDist / cast.dist. keyLight() sets it (24 px \xD7 the frame unit, less under a high key), so a low key that runs the scene's shadows long leaves a figure a short one. Needs the play layer's caster map (the renderer builds it for every scene)","12\u201332 \xD7 the frame unit"],["sun.farShadowAir","1","share of the shafts and area pools (env.areas) that still lands on a background px in FULL baked key shade (needs sun.farShadow). They are added after the key, so at 1 they lift a baked shade back to the plane's mid value [bg, rigid]","0.2\u20130.5"],["fog.keepShade","0","share of the haze taken off a background px in FULL baked key shade (needs sun.farShadow; mark door voids, deep undersides, the lee of a mass with paintKeyShade / castKeyShade): the darks of a far plane survive a daylight haze [bg, rigid]","0.4\u20130.7"],["rim {plane, minThick}","false, 10","the rim as a LIT PLANE (plane: true \u2014 ask for this one): an edge that faces the light along x is round(width \xD7 |dir.x|) px wide, one that faces it along y round(width \xD7 |dir.y|) (width default 2 here: 2 px where the edge faces the key squarely, 1 where it grazes it), and only a mass at least minThick px thick, into the mass and along the edge, takes it: posts, poles, crate lips, ropes, nets and grass keep their own colour. The foreground takes none unless fg is given (true / 'all'). solid defaults to 0.3; undithered and under the bloom threshold like the line. stats.key.rim = 3","width 2, minThick 8\u201314, gain 1\u20132.5"],["sun.farWell / farWellRange","0 / [.05,.35]","farWell > 0 WITH env.shafts: background layers get the key only where the frozen shaft haze amount passes farWellRange (the well). 0 = the key reaches every far layer. Without a shafts block the gate is off (a warning says so); a well with no visible haze = shafts.intensity 0 [bg]","0; 1 with a well"],["sun.farShadow","\u2013 (off)","key share left in a baked KEY SHADE behind the play plane: on background layers the occ byte becomes how deep a px sits in the key's shadow (paint/surface.js castKeyShade, paintKeyShade). The px keeps its relief and the fill, so the shaded part stays a form [bg, rigid]","0.1\u20130.25"],["litClamp","0.7","the brightest channel a non-emissive px reaches (the colour is scaled down whole, hue kept): keeps lit surfaces under the hot palette entries. White under a warm SUN needs 1\u20131.1, or it stops at a light grey and snaps to whatever pale entry is nearest; white under a warm LAMP is the lamp case (at 1\u20131.1 its pool sits near white and takes the ramp's own top steps)","0.42\u20130.7 lamps (on white 0.6\u20130.8); 1\u20131.1 sunlit white"],["warmCap {clamp, knee, ratio}","off (clamp .45, knee .6, ratio [1.15,1.6])","light whose r/g is in ratio stops at clamp through a shoulder",""],["emissiveGain","0.5","self-brightness of emissive pixels (albedo \xD7 emis \xD7 4 \xD7 gain)","0.25\u20131"],["gi.intensity","1","scale of the bounce / emitter light","0.6\u20131.4"],["gi.emissiveGain","1","how strongly emissive pixels light the scene","1\u20133 (small emitters need more)"],["gi.bgGain","0.3","emitters on background layers, relative",""],["gi.lightGain","0.35","addLight() disc gain",""],["gi.sky / gi.skyBelow","[0,0,0] / 1","skylight radiance and its share from below (world-space sky map)","outdoors 0.1\u20130.25; closed 0"],["gi.far","0.55","constant GI behind the play plane = sky \xD7 far [bg]",""],["gi.depthFalloff / normal / dirSign","2 / .7 / 1","GI behind the wall, normal response, direction sign",""],["gi.absorption / bounce / solidDepth / emitMin / opaqueAt / emitterOpacity / bgOpacity",".008 / 1 / 4 / .02 / .5 / .1 / 0","transport details (passes/gi.js)","solidDepth 6\u201312 in caves"],["gi.cadence / cadenceFrom / lowPool / edgeFade","2 / 0 / 1 / 0","perf knobs",""],["fog {near, far, density, start}","[.21]\xD73, [.52]\xD73, .825 (0 without a block), .46","depth fog behind the play plane only; the defaults give 24 / 48 / 70 % at z .68 / .80 / .92 [bg]","bg1 ~20\u201325 %, bg2 ~45 %, bg3 ~75 %"],["fog.hue","0","share of the material's own hue the fog colour takes on (its luma unchanged): a warm far mass in bright daylight stays warm and lighter instead of going to the fog's grey-blue [bg, rigid]","0.4\u20130.6 high-key daylight"],["fog.form","0","share of the key's MODELLING (lit facets brighter, shaded facets darker than a flat face) kept through the depth fog: the fog veils the body, the form stays [bg, rigid]","0.4\u20130.7 with relief normals behind"],["fog {heightFalloff, baseY, heightRange, mist, mistScale, mistSpeed, mistFps, emissiveCut}","0, view bottom, view height, 0, 90, 6, 10, 0","height fog, quantised mist (no drift when rigid), far emitters cut through [bg]","mist \u2264 0.05"],["shafts.enabled / mode / dir / origin","true when env.shafts is given, else off / auto / sun.dir / \u2013","god rays (parallel or radial); FROZEN per scene in scrolling scenes [bg]","parallel"],["shafts.color / intensity / gain","[1,1,1] / .75 / 1","haze colour and strength [bg]","intensity 0.3\u20131"],["shafts.sky","1","share of the haze added over SKY px (z 255). Over a painted sky the haze draws its own discs and arcs round the source: 0\u20130.2 keeps it on the far layers only [bg]","0\u20130.2 over a painted sky"],["shafts.decay / density / zNear / zFar / zFrame",".985 / 1.5 / .5 / .95 / .2","march reach and the volume's depth range [bg]","decay 0.96\u20130.99"],["shafts.occlusion / midOcclusion / softness / sourceDepth / farGain / glowWeight / skyLum",".4 / .15 / .4 / 20 / .9 / 1 / 0","volume definition [bg]",""],["shafts.source {x, y, radius, radiusY, power} / sources[\u22642]","sky.glow","bright source region; radiusY \u226B radius + power 2 = flat-topped column [bg]",""],["shafts.streak {scale|count, contrast, speed, parallax, sway, breathe}","{36, .26, 0, .1, 0, 0}","beam structure (frozen at t = 0 when rigid) [bg]","contrast \u2264 0.3"],["shafts.levels / levelTop","3 / .9","haze resolved to flat levels with binary beam edges at full res [bg]","levels 3"],["shafts.peak / peakNear / peakRange","1 / 1 / [.45,.95]","frozen-light resolve: mean vs brightest moment per layer pixel [bg]",""],["shafts.noise / motes / fps / anchor / overlay","0 / 0 / 12 / world / \u2013","dust variation along the beams, mote sparkle, beam animation steps per second (0 = continuous), what the half-res grid is locked to ('world' | 'screen'). overlay: 'far' breaks the rigid rule on purpose: only for seeing a rigid check fail [bg]",""],["bloom.enabled / threshold / knee / intensity","true / .95 / .5 / 1.6","glow source and strength","threshold 0.9\u20131.2, intensity 1\u20133"],["bloom.radius / halo / tight / emissive / sky / max / gain","10 / .1 / 1.4 / .8 / .1 / 6 / 1",'shape of the glow (a wide halo on small emitters draws a flat "soap bubble")',"radius 10, halo 0.1"],["bloom.quant / hyst / half / dither / ditherFar",".05 / .2 / 0 / 0 / 0","glow as flat levels with hysteresis (no flicker between palette steps)","quant 0.05"],["bloom.land / landGain / landMax",".85 / 4 / 1.5","share of the glow that lands on a surface as light on its material (\xD7 albedo \xD7 landGain, \u2264 landMax \xD7 the plain add): bricks round a lamp brighten in their own hue, joints stay dark. Sky, emitters: plain add. 0 = a flat veil (grey / violet discs over dark walls)","land .85; 0 only for a lens-glare look"],["bloom.glow {gain, radius, window, threshold, knee, points, step, stepDither}","{1.8, 8, 10, .02, .04, true, 0, 0}","a light's presence in the air: wide smooth halo round 'point' lights' emitters","gain \u2264 2, radius 6\u201310"],["lights.enabled / k","true / 3","analytic surface term of addLight kinds point / spark / glow / pools","k 2\u20134"],["lights.falloff / cutoff / steps",".55 / 2 / [[.635,1.1],[.32,.42],[.15,.15]]","u = e^(\u2212d / (falloff\xB7radius)) \u2192 value through steps; cut at cutoff\xB7radius",""],["lights.levels / fade","0 / .4","flat levels of the falloff (0 smooth, \u22121 three hard steps); fade end. Flat levels on a standing light = hard concentric discs","levels 0"],["lights.color / tint / tintNear","own / [1,1,1] / [1,1,1]","one colour for every point / spark light; multiplier; extra tint near the light",""],["lights.soak / shadow / free / normal / stride","28 / 6 / 3 / .3 / 2","occlusion march: soak = px a light fades over INSIDE the solid it touches; shadow = px over which it fades through OTHER solids (bigger = lighter shadows); free = px passed for free; normal = how much a surface facing the light gains (bumps, bevels, tilted blocks)","speckle: shadow 2, soak 40; figures by a lamp: shadow 12\u201316"],["lights.penumbra","0","soft occluder shadows: two more rays to the light's edges (\xB1 penumbra \xD7 distance) \u2014 the shadow of an occ 255 solid gets a half-tone band that widens away from it instead of a stepped hard wedge (3\xD7 the march cost of point / glow lights)","0.15\u20130.25 by shelves, beams, props"],["lights.shadowMin","0","least share of a point light that gets through other solids: the floor of every occluder shadow (an occ 255 figure by a lamp throws a readable shadow, not a black cone)","0.25\u20130.45"],["lights.dither / wobble / wobbleScale",".02 / .4 / 9","world-anchored dither seam and noise that bends the falloff contours (0 / 0 = the palette draws contour RINGS round every light). A dither past 0.02 stipples every lamp pool with single px: with a palette set the renderer says so once (ditherNotice); break rings with wobble and with ramps that hold the lamp-lit tones instead","dither \u2264 0.02, wobble 0.1\u20130.4"],["lights.breath / breathPeriod / arrive / budget",".02 / 4.2 / 9 / 12","slow swell of point lights; ticks to come on; lights shown in full (past it the furthest from the view centre fade: addLight({ important: true }) keeps one, the renderer names the faded ones once)","breath \u2264 0.03"],["loop","0 (off)","seamless-loop length in seconds: every time-driven period (lights.breathPeriod, shafts.streak.swayPeriod / breathePeriod) snaps to a divisor of it and every drift (fog.mistSpeed, sun.cookie.speed, shafts.streak.speed, shaft noise) stops. Time-driven fields otherwise: breath 4.2 s, sway 24 s, breathe 6.5 s","the clip length (films / GIF loops)"],["lights.spark {k, reach, lit, self, levels, dither, wobble}","{.5, 1.5, .12, .2, 3, .1, .35}","small carried light; weak on the HERO band (its carrier)","levels 3"],["lights.glow {k, reach}","{1, .6}","kind 'glow': own colour, lit scenes too",""],["lights.pool {enabled, k, reach, min, own, normal, levels, dither, wobble}","{true, 2.2, 1.8, .2, true, .55, 0, 0, = lights.wobble}","'plain' lights as pools of light in a dark scene","k 2\u20132.5"],["dark / darkGain","0 / 1","darkness of the play plane + foreground (\xD7 setDarkMap map)","0\u20130.95"],["darkAmbient","0.6","share of the fill that dims with darkness (rest = floor that keeps form)","0.6\u20130.85"],["darkFar / darkFarGain / darkFarRate","= dark / 1 / 3.5","constant darkness behind the play plane, eased per second [bg]",""],["toe","\u2013","[r,g,b] darkest lit tone (soft max) or [r,g,b,K] fading lift","K 5"],["toeAlbedo","\u2013","[gain, refLuma, low]: toe follows albedo (dark keeps form)","[0.3, 0.014, 0]"],["actorLight","\u2013","least light an actor-band pixel (HERO \u2026 ACTOR) receives","open-shade level"],["frame","\u2013","[r,g,b] or {color, z}: EVERY px nearer than z (default .18: NEAR and FORE) outputs this one flat colour \u2014 no light, bloom, dither or detail. A near layer that must show lit detail goes past z (or set z lower)","the palette's darkest ink; z .1\u2013.18"],["areas / areaGlow {color, gain, levels, spread, height}","\u2013 / {[.2,.2,.2], 1, [1,.55,.25], 1, 110}","columns of glow rising from world points, in each layer's own px [bg]",""],["areas[] {x, y, w, h, color, gain, shape, falloff, onMaterial, level}","\u2264 8; color / gain = areaGlow's, column, 1, 0, 1","one SPILL of light onto everything behind the play plane, placed in each layer's own px at the point's home camera (rigid: keep x, y fixed, e.g. a lamp's pivot, never its swinging bob). shape 'column' rises from (x, y); 'pool' is an ellipse w \xD7 h round it. gain multiplies areaGlow.gain; falloff = share kept per background band further back (wall 1, bg1 f, bg2 f\xB2, bg3 f\xB3, sky f\u2074); onMaterial = share that lands \xD7 the layer's albedo (sky px: plain); level 0..1 is held to 8 steps (a lamp that kindles) [bg]","pool w 80\u2013160; falloff 0.6\u20130.8; onMaterial 0.5\u20131"],["areaGlow.wobble","0.25","how far a layer-anchored noise bends the edge of a 'pool' spill (0 = clean ellipses) [bg, rigid]","0.15\u20130.3"],["rim {dir, width, color, gain, emissive, glow, fg}","\u2013 (off); sun.dir, 1, sun.color, 1, 0, 0, true","light from BEHIND on silhouette edges: a play-plane or foreground px whose neighbour toward the light (dir = the way the light TRAVELS, snapped to 8 ways; 1\u20134 px) is a background layer or the sky adds albedo \xD7 color \xD7 gain. emissive / glow: + that share of the neighbour's own emissive light / of the area glow there (light bleeding through). fg false = play plane only. With env.frame the flat band takes the rim too. Receivers are never behind the play plane","gain 0.4\u20131.5, width 1; glow \u2264 1"],["rim {line, solid, bloom}","false, 0.5, false","the rim as ONE UNBROKEN LINE (line: true; also on when solid or bloom is given; off by default: an env with only rim {width, color, gain} gets the plain albedo \xD7 color \xD7 gain rim): the share `solid` of it is the light's own colour whatever the albedo under it (an ink outline or a flat black frame px takes it too; albedo alone leaves a dotted edge), a rim px is never dithered by the grade, and it stops just under bloom.threshold, so gain is free of the bloom (bloom true = let it glow; a blooming rim slides its halo over the planes behind). Without line = albedo \xD7 color \xD7 gain only, dithered: a dotted edge wherever the edge px is dark. fg 'all' = a foreground px takes the rim against the play plane too (rope coils, caps of a fore frame in front of a lit deck), not only against the background. A rim for the planes BEHIND the play plane is baked: paint/rimbake.js bakeRim","solid 0.4\u20130.8; gain 1\u20133"],["fog.layers {bg1, bg2, bg3: {density, amount, color}}","\u2013 (the one fog curve)","a background band's own fog: density = fog.density for that band, or amount = its fog share 0..1 outright; color = one flat fog colour for it (else fog.near \u2192 fog.far). One haze step per plane [bg, rigid]","amount .2 / .45 / .7"],["occlusion {fill, key}","0.6, 0.3","how far a px's baked ao byte (paint/rimbake.js bakeOcclusion: contact and crevice darkening from the forms, on any plane) dims the fill and the key (and lamps). 0, 0 = the ao byte is ignored [rigid: a constant of the layer's own px]","fill 0.4\u20130.8, key 0.2\u20130.4"],["dof {focus, range, strength}","\u2013 (off); the middle of the play band, its half depth + .02, 0.6","depth of field on the play band and foreground ONLY: a px mixes toward the mean of its 3 \xD7 3 neighbours of the same scroll layer by strength \xD7 how far its z lies outside focus \xB1 range (full at 2 \xD7 range). Only out-of-focus px of the same layer are tapped: silhouettes stay crisp; background softness is baked into the layers, never blurred here","strength 0.4\u20130.8"]]);Hr=(t,e)=>t&&t.loop>0?0:e;Gr=Object.freeze({lights:.02,grade:.06})});var _f,vf,kf=Qe(()=>{Fr();_f=`#version 300 es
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
`,vf=`${Rn}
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
`});var Nl,Ua,_a,ai,Dl=Qe(()=>{Wn();kf();Nl=13,Ua=Nl*4,_a=1024,ai=class{constructor(e,n,r=1024){this.width=e,this.height=n,this._cap=r,this._buf=new ArrayBuffer(r*Ua),this._f=new Float32Array(this._buf),this._u=new Uint32Array(this._buf),this.count=0,this.lastCount=0,this._cx0=0,this._cy0=0,this._cx1=e,this._cy1=n,this._atlasH=256,this._atlas=new Uint8Array(_a*this._atlasH),this._entries=new WeakMap,this._shelfX=0,this._shelfY=0,this._shelfH=0,this._dirty=!0,this._warnedFull=!1,this._gl=null,this._prog=null,this._vao=null,this._vbo=null,this._tex=null,this._texH=0,this.target=null}clear(){return this.count=0,this.unclip(),this}_next(){if(this.count===this._cap){let e=this._cap*2,n=new ArrayBuffer(e*Ua);new Uint32Array(n).set(this._u),this._buf=n,this._f=new Float32Array(n),this._u=new Uint32Array(n),this._cap=e}return this.count++*Nl}_put(e,n,r,a,s,o,i,l,c){let f=this._next(),u=this._f;u[f]=e,u[f+1]=n,u[f+2]=r,u[f+3]=a,u[f+4]=s,u[f+5]=o,u[f+6]=i,u[f+7]=0,u[f+8]=this._cx0,u[f+9]=this._cy0,u[f+10]=this._cx1,u[f+11]=this._cy1;let d=c<=0?0:c>=1?255:c*255+.5|0;this._u[f+12]=(l>>16&255|l&65280|(l&255)<<16|d<<24)>>>0}rect(e,n,r,a,s,o=1){r<0&&(e+=r,r=-r),a<0&&(n+=a,a=-a);let i=Math.round(e),l=Math.round(n),c=Math.round(e+r),f=Math.round(n+a);return c>i&&f>l&&o>0&&this._put(i,l,c-i,f-l,0,0,0,s,o),this}px(e,n,r,a=1){return a>0&&this._put(Math.round(e),Math.round(n),1,1,0,0,0,r,a),this}bitmap(e,n,r,a,s,o,i=1,l=1){if(!e||i<=0||n<=0||r<=0)return this;let c=this._entries.get(e);if((!c||c.w!==n||c.h!==r)&&(c=this._add(e,n,r),!c))return this;let f=l<1?1:Math.round(l);return this._put(Math.round(a),Math.round(s),n*f,r*f,c.x,c.y,f,o,i),this}clip(e,n,r,a){return this._cx0=Math.round(e),this._cy0=Math.round(n),this._cx1=Math.round(e+r),this._cy1=Math.round(n+a),this}unclip(){return this._cx0=0,this._cy0=0,this._cx1=this.width,this._cy1=this.height,this}invalidate(e){let n=this._entries.get(e);return n&&this._copy(e,n),this}_add(e,n,r){if(n>_a||e.length<n*r)return console.warn("[ui] bitmap too large or shorter than w*h \u2014 skipped"),null;for(this._shelfX+n>_a&&(this._shelfY+=this._shelfH,this._shelfX=0,this._shelfH=0);this._shelfY+r>this._atlasH;){if(this._atlasH>=4096)return this._warnedFull||(this._warnedFull=!0,console.warn("[ui] bitmap atlas is full")),null;let s=new Uint8Array(_a*this._atlasH*2);s.set(this._atlas),this._atlas=s,this._atlasH*=2,this._dirty=!0}let a={x:this._shelfX,y:this._shelfY,w:n,h:r};return this._shelfX+=n,r>this._shelfH&&(this._shelfH=r),this._entries.set(e,a),this._copy(e,a),a}_copy(e,n){let r=this._atlas;for(let s=0;s<n.h;s++){let o=(n.y+s)*_a+n.x;for(let i=0;i<n.w;i++)r[o+i]=e[s*n.w+i]?255:0}let a=this._gl;a&&this._tex&&!this._dirty&&(a.bindTexture(a.TEXTURE_2D,this._tex),a.pixelStorei(a.UNPACK_ROW_LENGTH,_a),a.pixelStorei(a.UNPACK_SKIP_PIXELS,n.x),a.pixelStorei(a.UNPACK_SKIP_ROWS,n.y),a.texSubImage2D(a.TEXTURE_2D,0,n.x,n.y,n.w,n.h,a.RED,a.UNSIGNED_BYTE,r),a.pixelStorei(a.UNPACK_ROW_LENGTH,0),a.pixelStorei(a.UNPACK_SKIP_PIXELS,0),a.pixelStorei(a.UNPACK_SKIP_ROWS,0),a.bindTexture(a.TEXTURE_2D,null))}init(e){this._gl=e,this.target=_e(e,{width:this.width,height:this.height,attachments:[{filter:e.LINEAR}]});let n=this._prog=De(e,_f,vf,"ui");e.useProgram(n.program),e.uniform1i(n.loc.u_atlas,0),e.uniform2f(n.loc.u_viewSize,this.width,this.height),this._vao=e.createVertexArray(),this._vbo=e.createBuffer(),e.bindVertexArray(this._vao),e.bindBuffer(e.ARRAY_BUFFER,this._vbo),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,4,e.FLOAT,!1,Ua,0),e.vertexAttribDivisor(0,1),e.enableVertexAttribArray(1),e.vertexAttribPointer(1,4,e.FLOAT,!1,Ua,16),e.vertexAttribDivisor(1,1),e.enableVertexAttribArray(2),e.vertexAttribPointer(2,4,e.FLOAT,!1,Ua,32),e.vertexAttribDivisor(2,1),e.enableVertexAttribArray(3),e.vertexAttribPointer(3,4,e.UNSIGNED_BYTE,!0,Ua,48),e.vertexAttribDivisor(3,1),e.bindVertexArray(null),e.bindBuffer(e.ARRAY_BUFFER,null),this._tex=null,this._texH=0,this._dirty=!0}_uploadAtlas(){let e=this._gl;this._tex&&this._texH!==this._atlasH&&(e.deleteTexture(this._tex),this._tex=null),this._tex?(e.bindTexture(e.TEXTURE_2D,this._tex),e.texSubImage2D(e.TEXTURE_2D,0,0,0,_a,this._atlasH,e.RED,e.UNSIGNED_BYTE,this._atlas)):(this._tex=nn(e,{width:_a,height:this._atlasH,internalFormat:e.R8,format:e.RED,data:this._atlas}),this._texH=this._atlasH),this._dirty=!1}flush(){let e=this._gl,n=this._prog,r=this.target,a=this.count;return this.lastCount=a,!e||!n||!r||(r.bind(),e.disable(e.BLEND),e.clearColor(0,0,0,0),e.clear(e.COLOR_BUFFER_BIT),a===0)?0:(this._dirty&&this._uploadAtlas(),e.enable(e.BLEND),e.blendFunc(e.ONE,e.ONE_MINUS_SRC_ALPHA),e.useProgram(n.program),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,this._tex),e.bindVertexArray(this._vao),e.bindBuffer(e.ARRAY_BUFFER,this._vbo),e.bufferData(e.ARRAY_BUFFER,this._cap*Ua,e.STREAM_DRAW),e.bufferSubData(e.ARRAY_BUFFER,0,this._u,0,a*Nl),e.drawArraysInstanced(e.TRIANGLE_STRIP,0,4,a),e.bindVertexArray(null),e.disable(e.BLEND),a)}dispose(){let e=this._gl;e&&(this.target&&this.target.dispose(),this._prog&&e.deleteProgram(this._prog.program),this._vao&&e.deleteVertexArray(this._vao),this._vbo&&e.deleteBuffer(this._vbo),this._tex&&e.deleteTexture(this._tex),this.target=null,this._prog=null,this._vao=null,this._vbo=null,this._tex=null,this._gl=null)}}});function Af(t,e,n){let r=De(t,Ve,Gd,"present"),a=r.loc;t.useProgram(r.program),t.uniform1i(a.u_final,0),t.uniform1i(a.u_ui,1),t.uniform2f(a.u_bufSize,n.width,n.height),t.uniform2f(a.u_viewSize,e.width,e.height);let s=nn(t,{width:1,height:1,data:new Uint8Array([0,0,0,0])}),o=new Float32Array(Xe*2),i=new Float32Array(Xe*2),l=new Float32Array(4),c=new Float32Array(2),f=new Float32Array([0,0,1]),u={scale:1,x:0,y:0,w:e.width,h:e.height,canvasW:0,canvasH:0,integer:!0};function d(m,x,E,_,w,z,p,h,M,y){t.disable(t.BLEND),t.useProgram(r.program),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,m),t.activeTexture(t.TEXTURE1),t.bindTexture(t.TEXTURE_2D,x||s),l[0]=w,l[1]=z,l[2]=p,l[3]=h,t.uniform4fv(a.u_view,l),t.uniform2fv(a.u_frac,_),c[0]=M,c[1]=y,t.uniform2fv(a.u_shake,c),t.uniform3fv(a.u_zoom,f),t.uniform1i(a.u_clsCount,E.count),t.uniform1i(a.u_clsWorld,E.world),t.bindVertexArray(null),t.drawArrays(t.TRIANGLES,0,3)}return{layout:u,zoom:f,setZoom(m,x=e.width/2,E=e.height/2){let _=Math.min(8,Math.max(1,Math.round(+m||1))),w=e.width/_,z=e.height/_;f[2]=_,f[0]=_>1?Math.min(Math.floor(e.width-w),Math.max(0,Math.round(x-w/2))):0,f[1]=_>1?Math.min(Math.floor(e.height-z),Math.max(0,Math.round(E-z/2))):0},render(m,x,E,_,w,z,p,h,M){let y=z>0?z:Math.floor(Math.min(_/e.width,w/e.height));y<1&&(y=Math.min(_/e.width,w/e.height));let S=Number.isInteger(y),P=Math.round(e.width*y),b=Math.round(e.height*y),q=Math.floor((_-P)/2),D=Math.floor((w-b)/2);u.scale=y,u.x=q,u.y=D,u.w=P,u.h=b,u.canvasW=_,u.canvasH=w,u.integer=S;let U=y*f[2];for(let Q=0;Q<E.count*2;Q++){let K=h?E.frac[Q]:0;o[Q]=S?Math.round(K*U)/U:K}t.bindFramebuffer(t.FRAMEBUFFER,null),t.viewport(0,0,_,w),t.disable(t.SCISSOR_TEST),t.clearBufferfv(t.COLOR,0,p),t.enable(t.SCISSOR_TEST),t.scissor(Math.max(0,q),Math.max(0,w-D-b),P,b);let G=M?M[0]:0,Z=M?M[1]:0;S&&(G=Math.round(G*y)/y,Z=Math.round(Z*y)/y),d(m,x,E,o,q,D,y,w,G,Z),t.disable(t.SCISSOR_TEST)},compose(m,x,E,_){_.bind(),d(m,x,E,i,0,0,1,0,0,0)},dispose(){t.deleteProgram(r.program),t.deleteTexture(s)}}}var Gd,Tf=Qe(()=>{Wn();Fr();Ca();Gd=`${Rn}
#define MAX_CLS ${Xe}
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
`});var Or,Pl,va,Nr=Qe(()=>{cn();ea();ea();Or=176,Pl=192,va=class{constructor(e,n){this.w=e|0,this.h=n|0,this.albedo=new Uint8Array(this.w*this.h*4),this.aux=new Uint8Array(this.w*this.h*4),this.zb=hn(jn.SURFACE),this.occ=0,this.emis=0,this.nx=128,this.ny=128,this.ztest=!0,this.mat=null,this.matId=0,this.ao=0,this.rejected=0,this.view=null}brush(e){return e.z!==void 0&&(this.zb=e.z>=na?255:hn(e.z)),e.occ!==void 0&&(this.occ=e.occ&255),e.emis!==void 0&&(this.emis=e.emis&255),e.nx!==void 0&&(this.nx=Math.round(e.nx*127+128)),e.ny!==void 0&&(this.ny=Math.round(e.ny*127+128)),e.ztest!==void 0&&(this.ztest=e.ztest),e.mat!==void 0&&(this.matId=Pa(e.mat)),e.ao!==void 0&&(this.ao=e.ao<0?0:e.ao>255?255:e.ao|0),(this.matId!==0||this.ao!==0)&&!this.mat&&(this.mat=new Uint8Array(this.w*this.h*2)),this}needMat(){return this.mat||(this.mat=new Uint8Array(this.w*this.h*2))}inside(e,n){return e>=0&&n>=0&&e<this.w&&n<this.h}has(e,n){return e>=0&&n>=0&&e<this.w&&n<this.h&&this.aux[(n*this.w+e)*4]!==0}zAt(e,n){return e>=0&&n>=0&&e<this.w&&n<this.h?this.aux[(n*this.w+e)*4]:0}colorAt(e,n){if(!this.inside(e,n))return 0;let r=(n*this.w+e)*4;return this.albedo[r]<<16|this.albedo[r+1]<<8|this.albedo[r+2]}isEdge(e,n,r,a){return this.has(e,n)&&!this.has(e+r,n+a)}matAt(e,n){return this.mat&&e>=0&&n>=0&&e<this.w&&n<this.h?this.mat[(n*this.w+e)*2]:0}aoAt(e,n){return this.mat&&e>=0&&n>=0&&e<this.w&&n<this.h?this.mat[(n*this.w+e)*2+1]:0}clearAbove(e,n,r=8){let a=0;for(;a<r&&!this.has(e,n-1-a);)a++;return a}put(e,n,r){if(e|=0,n|=0,e<0||n<0||e>=this.w||n>=this.h)return;let a=(n*this.w+e)*4,s=this.aux[a];if(this.ztest&&s!==0&&s<this.zb){this.rejected++;return}let o=this.albedo,i=this.aux;o[a]=r>>16&255,o[a+1]=r>>8&255,o[a+2]=r&255,o[a+3]=this.occ,i[a]=this.zb,i[a+1]=this.emis,i[a+2]=this.nx,i[a+3]=this.ny;let l=this.mat;l!==null&&(l[a>>1]=this.matId,l[(a>>1)+1]=this.ao)}tint(e,n,r){if(!this.has(e,n))return;let a=(n*this.w+e)*4;this.albedo[a]=r>>16&255,this.albedo[a+1]=r>>8&255,this.albedo[a+2]=r&255}setEmis(e,n,r){this.has(e,n)&&(this.aux[(n*this.w+e)*4+1]=r&255)}setNormal(e,n,r,a){if(!this.has(e,n))return;let s=(n*this.w+e)*4;this.aux[s+2]=Math.round(r*127+128),this.aux[s+3]=Math.round(a*127+128)}setMat(e,n,r){if(!this.has(e,n))return;let a=Pa(r);a===0&&!this.mat||(this.needMat()[(n*this.w+e)*2]=a)}setAo(e,n,r,a=!1){if(!this.has(e,n))return;let s=r<0?0:r>255?255:r|0;if(s===0&&!this.mat)return;let o=this.needMat(),i=(n*this.w+e)*2+1;o[i]=a&&o[i]>s?o[i]:s}erase(e,n){if(!this.inside(e,n))return;let r=(n*this.w+e)*4;this.albedo[r]=this.albedo[r+1]=this.albedo[r+2]=this.albedo[r+3]=0,this.aux[r]=this.aux[r+1]=0,this.aux[r+2]=this.aux[r+3]=128,this.mat&&(this.mat[r>>1]=0,this.mat[(r>>1)+1]=0)}clear(){return this.albedo.fill(0),this.aux.fill(0),this.mat&&this.mat.fill(0),this}rect(e,n,r,a,s){e|=0,n|=0,r|=0,a|=0;let o=Math.max(0,e),i=Math.max(0,n),l=Math.min(this.w,e+r),c=Math.min(this.h,n+a);for(let f=i;f<c;f++)for(let u=o;u<l;u++)this.put(u,f,s);return this}hline(e,n,r,a){if(n<e){let s=e;e=n,n=s}for(let s=e|0;s<=(n|0);s++)this.put(s,r,a);return this}vline(e,n,r,a){if(r<n){let s=n;n=r,r=s}for(let s=n|0;s<=(r|0);s++)this.put(e,s,a);return this}line(e,n,r,a,s,o=1){if(!(o>=0&&o<=1024))throw new RangeError(`PixelBuf.line(x0, y0, x1, y1, color, width): width ${o} is not a px width (r.batch.line takes width, color; PixelBuf.line takes color, width)`);if(!Number.isFinite(e+n+r+a))throw new RangeError(`PixelBuf.line: endpoint not a finite number (${e}, ${n}) \u2192 (${r}, ${a})`);if(o>1.5)return this.capsule(e,n,r,a,o/2,o/2,s);e=Math.round(e),n=Math.round(n),r=Math.round(r),a=Math.round(a);let i=Math.abs(r-e),l=-Math.abs(a-n),c=e<r?1:-1,f=n<a?1:-1,u=i+l;for(;this.put(e,n,s),!(e===r&&n===a);){let d=2*u;d>=l&&(u+=l,e+=c),d<=i&&(u+=i,n+=f)}return this}disc(e,n,r,a){return this.ellipse(e,n,r,r,a)}ellipse(e,n,r,a,s){if(r<=0||a<=0)return this;if(!(r<=4096&&a<=4096))throw new RangeError(`PixelBuf.ellipse: radius ${Math.max(r,a)} (a colour passed as a size?)`);let o=Math.max(0,Math.floor(e-r)),i=Math.min(this.w-1,Math.ceil(e+r)),l=Math.max(0,Math.floor(n-a)),c=Math.min(this.h-1,Math.ceil(n+a));for(let f=l;f<=c;f++)for(let u=o;u<=i;u++){let d=(u+.5-e)/r,m=(f+.5-n)/a;d*d+m*m<=1&&this.put(u,f,s)}return this}ellipseRot(e,n,r,a,s,o){if(r<=0||a<=0)return this;let i=Math.cos(s),l=Math.sin(s);if(!(r<=4096&&a<=4096))throw new RangeError(`PixelBuf.ellipseRot: radius ${Math.max(r,a)} (a colour passed as a size?)`);let c=Math.sqrt(r*r*i*i+a*a*l*l),f=Math.sqrt(r*r*l*l+a*a*i*i),u=Math.max(0,Math.floor(n-f)),d=Math.min(this.h-1,Math.ceil(n+f)),m=Math.max(0,Math.floor(e-c)),x=Math.min(this.w-1,Math.ceil(e+c));for(let E=u;E<=d;E++)for(let _=m;_<=x;_++){let w=_+.5-e,z=E+.5-n,p=(w*i+z*l)/r,h=(-w*l+z*i)/a;p*p+h*h<=1&&this.put(_,E,o)}return this}paintRotated(e,n,r,a,s,o){let i=Math.cos(r),l=Math.sin(r),c=Math.abs(a*i)+Math.abs(s*l),f=Math.abs(a*l)+Math.abs(s*i),u=Math.max(0,Math.floor(e-c)),d=Math.min(this.w-1,Math.ceil(e+c)),m=Math.max(0,Math.floor(n-f)),x=Math.min(this.h-1,Math.ceil(n+f));for(let E=m;E<=x;E++)for(let _=u;_<=d;_++){let w=_+.5-e,z=E+.5-n,p=w*i+z*l,h=-w*l+z*i;if(p<-a||p>a||h<-s||h>s)continue;let M=o(p,h,_,E);M>=0&&this.put(_,E,M)}return this}capsule(e,n,r,a,s,o,i){let l=Math.max(s,o);if(!(l<=4096))throw new RangeError(`PixelBuf.capsule: radius ${l} (a colour passed as a size?)`);let c=Math.max(0,Math.floor(Math.min(e,r)-l)),f=Math.min(this.w-1,Math.ceil(Math.max(e,r)+l)),u=Math.max(0,Math.floor(Math.min(n,a)-l)),d=Math.min(this.h-1,Math.ceil(Math.max(n,a)+l)),m=r-e,x=a-n,E=m*m+x*x||1e-6;for(let _=u;_<=d;_++)for(let w=c;w<=f;w++){let z=w+.5-e,p=_+.5-n,h=(z*m+p*x)/E;h=h<0?0:h>1?1:h;let M=z-m*h,y=p-x*h,S=s+(o-s)*h;M*M+y*y<=S*S&&this.put(w,_,i)}return this}poly(e,n){let r=e.length;if(r<3)return this;let a=1/0,s=-1/0;for(let c of e)c[1]<a&&(a=c[1]),c[1]>s&&(s=c[1]);let o=Math.max(0,Math.floor(a)),i=Math.min(this.h-1,Math.ceil(s)),l=[];for(let c=o;c<=i;c++){let f=c+.5;l.length=0;for(let u=0,d=r-1;u<r;d=u++){let m=e[u][1],x=e[d][1];(m<=f&&x>f||x<=f&&m>f)&&l.push(e[u][0]+(f-m)/(x-m)*(e[d][0]-e[u][0]))}l.sort((u,d)=>u-d);for(let u=0;u+1<l.length;u+=2){let d=Math.ceil(l[u]-.5),m=Math.floor(l[u+1]-.5);for(let x=d;x<=m;x++)this.put(x,c,n)}}return this}tri(e,n,r,a,s,o,i){return this.poly([[e,n],[r,a],[s,o]],i)}strip(e,n,r){let a=e.length;for(let s=0;s+1<a;s++){let o=s/(a-1),i=(s+1)/(a-1),l=typeof n=="function"?n(o):n,c=typeof n=="function"?n(i):n,f=typeof r=="function"?r(o,e[s][0],e[s][1]):r;l<=1.5&&c<=1.5?this.line(e[s][0],e[s][1],e[s+1][0],e[s+1][1],f,1):this.capsule(e[s][0],e[s][1],e[s+1][0],e[s+1][1],l/2,c/2,f)}return this}paintRect(e,n,r,a,s){let o=Math.max(0,e|0),i=Math.max(0,n|0),l=Math.min(this.w,e+r|0),c=Math.min(this.h,n+a|0);for(let f=i;f<c;f++)for(let u=o;u<l;u++){let d=s(u,f);d>=0&&this.put(u,f,d)}return this}recolorRect(e,n,r,a,s){let o=Math.max(0,e|0),i=Math.max(0,n|0),l=Math.min(this.w,e+r|0),c=Math.min(this.h,n+a|0),f=this.albedo,u=this.aux,d=this.w;for(let m=i;m<c;m++)for(let x=o;x<l;x++){let E=(m*d+x)*4;if(u[E]===0)continue;let _=s(x,m,f[E]<<16|f[E+1]<<8|f[E+2]);_>=0&&(f[E]=_>>16&255,f[E+1]=_>>8&255,f[E+2]=_&255)}return this}computeNormals(e,n,r,a,s=2,o=10){let i=Math.max(0,e|0),l=Math.max(0,n|0),c=Math.min(this.w,e+r|0),f=Math.min(this.h,n+a|0),u=this.aux,d=this.w,m=this.h;for(let x=l;x<f;x++)for(let E=i;E<c;E++){let _=(x*d+E)*4,w=u[_];if(w===0)continue;let z=0,p=0;for(let M=-s;M<=s;M++)for(let y=-s;y<=s;y++){if(y===0&&M===0)continue;let S=E+y,P=x+M,b=!0;if(S>=0&&P>=0&&S<d&&P<m){let q=u[(P*d+S)*4];b=q===0||q>w+o}if(b){let q=1/Math.hypot(y,M);z+=y*q*q,p+=M*q*q}}let h=Math.hypot(z,p);if(h>1e-4){let M=Math.min(1,h/s)/h;u[_+2]=Math.round(z*M*127+128),u[_+3]=Math.round(p*M*127+128)}}return this}blit(e,n,r,a={}){let s=!!a.flipX,o=a.zShift|0,i=e.mat,l=i?this.needMat():this.mat;for(let c=0;c<e.h;c++){let f=c+r;if(!(f<0||f>=this.h))for(let u=0;u<e.w;u++){let d=(s?e.w-1-u:u)+n;if(d<0||d>=this.w)continue;let m=(c*e.w+u)*4,x=e.aux[m];if(x===0)continue;let E=Math.max(1,Math.min(255,x+o)),_=(f*this.w+d)*4,w=this.aux[_];w!==0&&w<E||(this.albedo[_]=e.albedo[m],this.albedo[_+1]=e.albedo[m+1],this.albedo[_+2]=e.albedo[m+2],this.albedo[_+3]=e.albedo[m+3],this.aux[_]=E,this.aux[_+1]=e.aux[m+1],this.aux[_+2]=s?256-e.aux[m+2]:e.aux[m+2],this.aux[_+3]=e.aux[m+3],l&&(l[_>>1]=i?i[m>>1]:0,l[(_>>1)+1]=i?i[(m>>1)+1]:0))}}return this}toLayer(e,n,r=[1,1],a=0,s=0){let o={name:e,z:n,parallax:r,x:a,y:s,width:this.w,height:this.h,albedo:this.albedo,aux:this.aux};return this.mat&&(o.mat=this.mat),o}}});function zf(t,e,n,r,a,s,o,i,l,c){if(r=Math.max(0,r|0),a=Math.max(0,a|0),s=Math.min(e,s|0),o=Math.min(n,o|0),s<=r||o<=a)return 0;let f=Or-24,u=Or+24,d=0;for(let m=a;m<o;m++)for(let x=r,E=(m*e+r)*2+1;x<s;x++,E+=2)t[E]<128&&(t[E]=0);for(let m=0;m<2;m++){let x=m===0,E=x?a:r,_=x?o:s,w=Math.max(0,(x?r:a)-i-1),z=Math.min(x?e:n,(x?s:o)+i+1),p=x?r:a,h=x?s:o,M=x?2:2*e;for(let y=E;y<_;y++){let S=-1,P=0;for(let b=w,q=x?(y*e+w)*2:(w*e+y)*2;b<z;b++,q+=M){let D=t[q+1];if(D<128)continue;let U=t[q],G=D>=f&&D<=u&&U>=l&&U<=c;if(G&&S>=0&&b-S>1&&b-S-1<=i)for(let Z=Math.max(S+1,p),Q=q-(b-Z)*M;Z<b&&Z<h;Z++,Q+=M){let K=t[Q];t[Q+1]!==ii&&Math.abs(K-U)<=Ef&&Math.abs(K-P)<=Ef&&(t[Q+1]=ii,d++)}G?(S=b,P=U):S=-1}}}return d}function Rf(t){let e=Math.min(1,Math.max(0,t))*10,n=Math.min(9,Math.floor(e));return Ul[n]+(Ul[n+1]-Ul[n])*(e-n)}function Xl(t,e,n){let r=Je(n.viewWidth||n.width-2,n.viewHeight||n.height-2),a=n.depth||pn,s=Zd(a),o=fs(a),i=Ff(r),l=Vd(r),c=Math.ceil((a.playMin-.004)*255),f=Math.floor((a.playMax+.02)*255),u=a.bgStart-.02,d=a.bgStart+.01,m=[a.Z.WALL+.015,a.bgStart],x=_e(t,{width:n.width,height:n.height,attachments:[{filter:t.NEAREST}]}),E=_e(t,{width:n.width,height:n.height,attachments:[{internalFormat:t.RG8,format:t.RG,type:t.UNSIGNED_BYTE,filter:t.NEAREST}]}),_=De(t,Ve,Jd(s,i),"sun.dilate"),w=De(t,Ve,Qd(s,i),"sun.mapDilate"),z={},p="high",h={internalFormat:t.RG8,format:t.RG,type:t.UNSIGNED_BYTE,filter:t.NEAREST},M=Math.min(e&&e.maxTextureSize||4096,8192),y=null,S=null,P=0,b=0,q=0,D=0,U=!1,G=NaN,Z=NaN,Q=16,K=new Int32Array(Q*4),B=0,j=new Int32Array([0,0,-1,-1]),g=nn(t,{width:1,height:1,data:new Uint8Array([0,0]),...h}),v={u_gAlbedo:{tex:null,unit:0},u_gAux:{tex:null,unit:1},u_mapOcc:{tex:g,unit:2},u_mapRect:j,u_toLight:new Float32Array(2)},A={u_map:{tex:null,unit:0},u_toLight:v.u_toLight},N={u_gAux:{tex:null,unit:0},u_occ:{tex:E.tex[0],unit:1},u_map:{tex:g,unit:2},u_mapOcc:{tex:g,unit:3},u_mapRect:j,u_camera:new Float32Array(2),u_toLight:v.u_toLight,u_shadow:new Float32Array(4),u_range:new Float32Array(4),u_strength:1,u_clampZ:a.Z.HERO,u_cookie:new Float32Array(4),u_drift:new Float32Array(4),u_cast:new Float32Array(4),u_soak:new Float32Array(2),u_castFar:new Float32Array(3),u_castTop:192,u_form:new Float32Array(2),u_formRun:Sf,u_actor:1e4,u_cloud:new Float32Array(4),u_clsScroll:new Int32Array(Xe*2),u_clsPar:new Float32Array(Xe*2).fill(1),u_clsZ:new Float32Array(Xe).fill(-10),u_clsWorld:0,u_clsSky:-1,u_clsCount:1},$=new Float32Array(Xe).fill(-10),H=new Float32Array(Xe*2).fill(1),X=new Int32Array(Xe*2),nt=T=>{let F=T in Cl?T:"high";return z[F]||(z[F]=De(t,Ve,t1(Cl[F],F==="low"?1:2,a,i),"sun."+F))};return nt(p),{render(T){let F=T.env||{},C=F.sun||{},V=C.cookie||{},st=C.cast||e1;if(t.disable(t.BLEND),t.disable(t.DEPTH_TEST),t.disable(t.SCISSOR_TEST),t.disable(t.CULL_FACE),t.disable(t.STENCIL_TEST),t.colorMask(!0,!0,!0,!0),C.enabled===!1||!T.gAux)return x.bind(),t.clearColor(1,1,1,1),t.clear(t.COLOR_BUFFER_BIT),t.bindFramebuffer(t.FRAMEBUFFER,null),x.tex[0];let At=C.dir||a1,Rt=+At[0]||0,Bt=+At[1]||0,Dt=Math.hypot(Rt,Bt);Dt<1e-6?(Rt=0,Bt=1):(Rt/=Dt,Bt/=Dt),N.u_toLight[0]=-Rt,N.u_toLight[1]=-Bt;let Et=T.camera;N.u_camera[0]=Et?Math.floor(Et.x):0,N.u_camera[1]=Et?Math.floor(Et.y):0;let et=Ke(C.shadowLength,90*r),Ot=C.farFade||m;N.u_shadow[0]=et,N.u_shadow[1]=Ke(C.bias,.012),N.u_shadow[2]=Ke(C.slack,.75),N.u_shadow[3]=Math.max(0,Ke(C.softness,.5)),N.u_range[0]=Ke(C.maxDist,48*r),N.u_range[1]=Ke(C.casterMin,.24),N.u_range[2]=Math.min(Ke(Ot[0],m[0]),u),N.u_range[3]=Math.min(Math.max(Ke(Ot[1],m[1]),N.u_range[2]+.001),d),N.u_clampZ=Ke(C.casterClamp,a.Z.HERO),N.u_strength=et>0?Math.min(1,Math.max(0,Ke(C.shadowStrength,1))):0;let rt=st.enabled!==!1&&!!T.gAlbedo,Lt=st.soak||n1;N.u_cast[0]=rt?Math.min(Lf*i,Math.max(0,Ke(st.dist,160*r))):0,N.u_cast[1]=Math.min(1,Math.max(0,Ke(st.floor,.2))),N.u_cast[2]=Math.max(0,Ke(st.spread,.06)),N.u_cast[3]=Math.min(1,Math.max(0,Ke(V.far,0))),N.u_soak[0]=Math.max(0,Ke(Lt[0],2.5)),N.u_soak[1]=Math.max(N.u_soak[0],Ke(Lt[1],6));let zt=st.near||r1;N.u_castFar[0]=Math.min(1,Math.max(N.u_cast[1],Ke(st.floorFar,.55))),N.u_castFar[1]=Math.max(0,Ke(zt[0],40*r)),N.u_castFar[2]=Math.max(N.u_castFar[1],Ke(zt[1],88*r)),N.u_castTop=Math.max(0,Math.min(N.u_cast[0],Ke(st.topDist,N.u_cast[0]))),N.u_form[0]=Math.max(0,Math.min(N.u_cast[0],Ke(st.casterDist,48*r))),N.u_form[1]=st.self===!1?1:0,N.u_formRun=Math.max(0,Ke(st.casterThrow,typeof st.casterDist=="number"?0:Sf)),N.u_actor=Math.max(0,Ke(st.actorDist,1e4));let vt=Math.max(4,Ke(V.scale,140*r)),Gt=Math.min(.98,Math.max(.02,Ke(V.coverage,.55))),wt=Ke(V.fps,12),Ht=+T.time||0,Y=wt>0?Math.floor(Ht*wt)/wt:Ht,ct=V.wind||o1,ht=Math.hypot(ct[0],ct[1])||1,lt=Hr(F,Ke(V.speed,0))*Y/vt;N.u_cookie[0]=1/vt,N.u_cookie[1]=Math.min(1,Math.max(0,Ke(V.contrast,0))),N.u_cookie[2]=.5+(.5-Gt)*.55,N.u_cookie[3]=.004+.03*Math.max(0,Ke(V.softness,.5)),N.u_drift[0]=-(ct[0]/ht)*lt,N.u_drift[1]=-(ct[1]/ht)*lt,N.u_drift[2]=ct[1]/ht*lt*.6+11.3,N.u_drift[3]=-(ct[0]/ht)*lt*.45+4.7;let at=V.kind==="cloud";if(N.u_cloud[0]=at?1:0,at){let qt=Hr(F,Ke(V.speed,0))*Ht;N.u_cookie[2]=Rf(Gt),N.u_cloud[1]=Math.min(8,Math.max(.25,Ke(V.aspect,1.5))),N.u_cloud[2]=Math.min(8,Math.max(.25,Ke(V.farAspect,3))),N.u_cloud[3]=.03*Math.max(0,Ke(V.softness,.5)),N.u_drift[0]=ct[0]/ht*qt,N.u_drift[1]=ct[1]/ht*qt;let tt=T.cls;tt?(N.u_clsScroll=tt.scroll,N.u_clsPar=tt.par,N.u_clsZ=tt.z,N.u_clsWorld=tt.world,N.u_clsSky=tt.sky,N.u_clsCount=tt.count):(X[0]=N.u_camera[0]-1,X[1]=N.u_camera[1]-1,N.u_clsScroll=X,N.u_clsPar=H,N.u_clsZ=$,N.u_clsWorld=0,N.u_clsSky=-1,N.u_clsCount=1)}let ut=!!y&&!!S;if(ut&&S&&(U||G!==N.u_toLight[0]||Z!==N.u_toLight[1]))U=!1,B=0,G=N.u_toLight[0],Z=N.u_toLight[1],A.u_map.tex=y,S.bind(),w.use(),w.set(A),Be(t);else if(ut&&S&&B>0){A.u_map.tex=y,S.bind(),w.use(),w.set(A),t.enable(t.SCISSOR_TEST);for(let qt=0;qt<B;qt++){let tt=Math.max(0,K[qt*4]-i),Nt=Math.max(0,K[qt*4+1]-i),R=Math.min(P,K[qt*4]+K[qt*4+2]+i),O=Math.min(b,K[qt*4+1]+K[qt*4+3]+i);R<=tt||O<=Nt||(t.scissor(tt,Nt,R-tt,O-Nt),Be(t))}t.disable(t.SCISSOR_TEST),B=0}j[0]=N.u_camera[0]-1-q,j[1]=N.u_camera[1]-1-D,j[2]=ut?P-1:-1,j[3]=ut?b-1:-1;let pt=ut&&S?S.tex[0]:g;N.u_cast[0]>.5&&(v.u_gAlbedo.tex=T.gAlbedo,v.u_gAux.tex=T.gAux,v.u_mapOcc.tex=pt,E.bind(),_.use(),_.set(v),Be(t)),N.u_gAux.tex=T.gAux,N.u_map.tex=ut?y:g,N.u_mapOcc.tex=pt,x.bind();let gt=nt(T.quality||p);return gt.use(),gt.set(N),Be(t),t.activeTexture(t.TEXTURE3),t.bindTexture(t.TEXTURE_2D,null),t.activeTexture(t.TEXTURE2),t.bindTexture(t.TEXTURE_2D,null),t.activeTexture(t.TEXTURE1),t.bindTexture(t.TEXTURE_2D,null),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,null),t.bindFramebuffer(t.FRAMEBUFFER,null),x.tex[0]},setCasterMap(T,F=0,C=0,V=0,st=0){return!T||!(F>0&&C>0)||F>M||C>M||T.length<F*C*2?(y&&t.deleteTexture(y),S&&S.dispose(),y=null,S=null,P=b=0,!1):(zf(T,F,C,0,0,F,C,l,c,f),t.pixelStorei(t.UNPACK_ALIGNMENT,1),!y||!S||F!==P||C!==b?(y&&t.deleteTexture(y),S&&S.dispose(),y=nn(t,{width:F,height:C,data:T,...h}),S=_e(t,{width:F,height:C,attachments:[h]}),P=F,b=C):(t.bindTexture(t.TEXTURE_2D,y),t.texSubImage2D(t.TEXTURE_2D,0,0,0,F,C,t.RG,t.UNSIGNED_BYTE,T)),t.pixelStorei(t.UNPACK_ALIGNMENT,4),t.bindTexture(t.TEXTURE_2D,null),t.bindFramebuffer(t.FRAMEBUFFER,null),q=V|0,D=st|0,U=!0,!0)},updateCasterMap(T,F,C,V,st,At){if(!y||!S||F!==P||!T||T.length<P*b*2)return!1;if(Math.min(P,(C|0)+(st|0))<=Math.max(0,C|0)||Math.min(b,(V|0)+(At|0))<=Math.max(0,V|0))return!0;let Rt=Math.max(0,(C|0)-l),Bt=Math.max(0,(V|0)-l),Dt=Math.min(P,(C|0)+(st|0)+l),Et=Math.min(b,(V|0)+(At|0)+l);return zf(T,P,b,Rt,Bt,Dt,Et,l,c,f),t.bindTexture(t.TEXTURE_2D,y),t.pixelStorei(t.UNPACK_ALIGNMENT,1),t.pixelStorei(t.UNPACK_ROW_LENGTH,P),t.pixelStorei(t.UNPACK_SKIP_PIXELS,Rt),t.pixelStorei(t.UNPACK_SKIP_ROWS,Bt),t.texSubImage2D(t.TEXTURE_2D,0,Rt,Bt,Dt-Rt,Et-Bt,t.RG,t.UNSIGNED_BYTE,T),t.pixelStorei(t.UNPACK_ROW_LENGTH,0),t.pixelStorei(t.UNPACK_SKIP_PIXELS,0),t.pixelStorei(t.UNPACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_ALIGNMENT,4),t.bindTexture(t.TEXTURE_2D,null),B>=Q?U=!0:(K[B*4]=Rt,K[B*4+1]=Bt,K[B*4+2]=Dt-Rt,K[B*4+3]=Et-Bt,B++),!0},objZByte:o,get hasCasterMap(){return!!y},setQuality(T){p=T in Cl?T:"high",nt(p)},get occluderTexture(){return E.tex[0]},dispose(){x.dispose(),E.dispose(),y&&t.deleteTexture(y),S&&S.dispose(),t.deleteTexture(g),t.deleteProgram(_.program),t.deleteProgram(w.program);for(let T in z)t.deleteProgram(z[T].program)}}}var Cl,Ff,Lf,oi,Sf,fs,Hd,ir,Wd,jl,ii,Ef,Vd,Yd,Ul,Bl,Kd,Zd,Qd,Jd,t1,e1,n1,r1,a1,o1,Ke,ql=Qe(()=>{Wn();cn();ba();fe();Nr();Fr();Ca();Cl={high:16,med:12,low:8},Ff=t=>Math.min(16,Math.max(4,Math.round(8*t))),Lf=24,oi=16,Sf=1,fs=t=>Math.round(t.Z.SURFACE*255)+1,Hd=fs(pn),ir=t=>Number.isInteger(t)?t.toFixed(1):String(t),Wd=(Or-24)/255,jl=(Or+24)/255,ii=64,Ef=8,Vd=t=>Math.min(48,Math.max(6,Math.round(24*t)));Yd=(Or+Pl)/2/255,Ul=[.95,.688,.627,.579,.537,.497,.458,.416,.369,.308,.06];Bl=t=>`(${t} > ${ir((ii-24)/255)} && ${t} < ${ir((ii+24)/255)})`,Kd=`
float parallaxOf(float z) { return PARALLAX_OF(z); }`,Zd=t=>`z >= ${ir(t.playMin-.004)} && z <= ${ir(t.playMax+.02)}`,Qd=(t,e)=>`#version 300 es
precision highp float; precision highp int; precision highp sampler2D;
uniform sampler2D u_map;     // world px: r = z byte, g = occluder opacity (${ii} / 255: a slot)
uniform vec2 u_toLight;
out vec4 o_color;
// x = what casts at q (a solid's opacity; a slot as a form caster), y = what is there (a solid's opacity, the slot mark, 0)
vec2 castAt(ivec2 q) {
  vec2 t = texelFetch(u_map, q, 0).rg;
  float z = t.r;
  if (t.g >= 0.5) { float a = (${t}) ? t.g : 0.0; return vec2(a, a); }
  return ${Bl("t.g")} ? vec2(${ir(Or/255)}, t.g) : vec2(0.0);
}
void main() {
  ivec2 ip = ivec2(gl_FragCoord.xy), hi = textureSize(u_map, 0) - 1;
  vec2 own = castAt(ip);
  float m = own.x;
  for (int j = 1; j < ${e}; j++) {
    if (m > ${ir(jl)}) break;
    m = max(m, castAt(clamp(ip + ivec2(floor(u_toLight * float(j) + 0.5)), ivec2(0), hi)).x);
  }
  o_color = vec4(m, own.y, 0.0, 1.0);
}`,Jd=(t,e)=>`#version 300 es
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
    if (m > ${ir(jl)}) break;
    m = max(m, solidAt(ip + ivec2(floor(u_toLight * float(j) + 0.5)), hi));
  }
  o_color = vec4(m, own, 0.0, 1.0);
}`,t1=(t,e,n,r)=>`#version 300 es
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

${Kd}
${ra}
uniform ivec2 u_clsScroll[MAX_CLS];   // per scroll class: layer px = buffer px + scroll
uniform vec2  u_clsPar[MAX_CLS];      // per scroll class: parallax
// a solid of the masks that keeps its own light (the OCC_CAST band of occluder opacity, or every solid)
bool isForm(float v) { return v > 0.5 && (u_form.y > 0.5 || (v > ${ir(Wd)} && v < ${ir(jl)})); }
// the BODY of a form caster: its solid px, and the marks painted on it (the mask's slots: no solids, yet part of it)
bool isBody(float v) { return isForm(v) || ${Bl("v")}; }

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
  for (int j = 0; j < ${r}; j++) { float v = occAt(q + ivec2(floor(u_toLight * float(j) + 0.5)), hi).y; if (v > 0.5 || ${Bl("v")}) return float(j); }
  return float(${r-1});
}

// Does the FORM CASTER a march sample saw at q (dilated: its face is aheadTo px on) shade a receiver t px from q?
// Only within u_form.x px of its face, and (unless it is a cover) only as far as its own body runs along the light \xD7
// u_formRun: the body must go on for (distance / u_formRun) px behind that face, or, where the face is the body's
// foot, straight above it. Looked at px by px up to ${oi} px, in ${oi} even
// steps past that (a slot narrower than a step does not end a long body).
bool formHit(ivec2 q, ivec2 hi, float t) {
  float a = aheadTo(q, hi), d = t + a;
  if (d > u_form.x) return false;
  if (u_formRun <= 0.0 || u_form.y > 0.5) return true;
  if (occAt(q + ivec2(floor(u_toLight * a + 0.5)), hi).y > ${ir(Yd)}) return true;   // a cover: the plain sweep
  float need = d / u_formRun;
  if (need <= 1.0) return true;
  float st = max(1.0, ceil(need / ${ir(oi)}));
  bool along = true;
  for (int j = 1; j <= ${oi}; j++) {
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
  for (int j = 1; j <= ${oi}; j++) {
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
  for (int i = 0; i < ${Lf}; i++) {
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
  bool castOn = u_cast.x > 0.5 && z >= u_range.y && z <= ${ir(n.Z.WALL+.04)};      // wall relief included
  // a slab's own face: a solid the frame drew, or the scene's solid when this pixel IS the scene's pixel (an actor
  // standing in front of a solid is a free receiver)
  bool solid = castOn && texelFetch(u_occ, ip, 0).g > 0.5;
  if (castOn && !solid && u_mapRect.z >= 0) {
    ivec2 rq = clamp(ip + u_mapRect.xy, ivec2(0), u_mapRect.zw);
    float rz = texelFetch(u_map, rq, 0).r;
    // (an object-owned solid is stamped with its own z byte: whatever the frame drew there is that object's face)
    solid = texelFetch(u_mapOcc, rq, 0).g > 0.5 && (abs(rz - z) < 0.003 || abs(rz * 255.0 - ${ir(fs(n))}) < 0.5);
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
      vec2 cp = lp + u_toLight * (z - ${ir(n.Z.SURFACE)}) * u_shadow.x;
      ck = mix(1.0, cookie(cp), ckAmt);
    }
  }
  o_color = vec4(lit * ck, lit, ck, 1.0);
}`;e1=Object.freeze({}),n1=[2.5,6],r1=[40,88],a1=[.35,.94],o1=[1,.25],Ke=(t,e)=>typeof t=="number"&&Number.isFinite(t)?t:e});function If(t){return`#version 300 es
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
`}var Of,Nf,Df,Pf,Cf,Uf,Bf,jf,Xf,qf,$l,$f,Gf,Hf,mo,Wf,Vf,Yf=Qe(()=>{Of=`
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
`,Nf=`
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
`,Df=`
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
`,Pf=`
uniform sampler2D u_surf;
uniform sampler2D u_vol;
out uvec4 o_seed;
void main() {
  ivec2 p = ivec2(gl_FragCoord.xy);
  bool solid = texelFetch(u_surf, p, 0).a >= 0.5;
  bool emit = abs(texelFetch(u_vol, p, 0).a) > ALPHA_MIN;
  o_seed = uvec4(solid ? 0x80u : 0u, 0u, emit ? 64u : 0u, 64u);
}
`,Cf=`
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
`,Uf=`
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
`,Bf=`
uniform sampler2D u_c0;       // half-res fluence, LINEAR
#ifdef DIR
uniform sampler2D u_c0dir;    // half-res direction, LINEAR
layout(location = 1) out vec4 o_dir;
#endif
uniform vec2 u_par;
uniform vec2 u_c0Inv;         // 1 / half-res size
${Of}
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
`,jf=`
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
`,Xf=`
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
`,qf=`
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
`,$l=`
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
`,$f=`
${$l}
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
`,Gf=`
${$l}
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
`,Hf=`
${$l}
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
${Of}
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
`,mo=32,Wf=`
uniform sampler2D u_fieldL;   // half-res field (g = distance to solid in cells / DMAX)
uniform vec2 u_par;
uniform vec2 u_invLow;
uniform int u_n;
uniform vec4 u_lpos[${mo}];     // x, y (buffer px), radius, intensity \xB7 lightGain
uniform vec3 u_lcol[${mo}];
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
`,Vf=`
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
`});function hs(t,e,n,r={}){let a=Math.max(16,n.width|0),s=Math.max(16,n.height|0),o=!!e.floatTargets,i={...Er(t,e),filter:t.LINEAR},l={internalFormat:t.RGBA8UI,format:t.RGBA_INTEGER,type:t.UNSIGNED_BYTE},c=If(o),f=o?`#define DIR
`:"",u=r.cellPx===2?2:1,d=u===2?`#define COV
`:"",m=0,x=a,E=s,_=1,w={};function z(J,Ft,$t="",Zt="scene"){let Jt=w[J];if(Jt)return Jt;Jt=De(t,Ve,c+$t+Ft,"gi."+J),Jt.use();for(let he in rn)Jt.loc[he]!=null&&t.uniform1i(Jt.loc[he],rn[he]);return Jt.sizeInt=/uniform ivec2 u_size/.test(Ft),Jt.space=Zt,Jt.sizeEpoch=0,w[J]=Jt,Jt}function p(J){if(J.use(),J.sizeEpoch===_)return;J.sizeEpoch=_;let Ft=J.space==="buf"?a:x,$t=J.space==="buf"?s:E;J.loc.u_size!=null&&(J.sizeInt?t.uniform2i(J.loc.u_size,Ft,$t):t.uniform2f(J.loc.u_size,Ft,$t)),J.loc.u_invSize!=null&&t.uniform2f(J.loc.u_invSize,1/Ft,1/$t)}function h(J,Ft){t.activeTexture(t.TEXTURE0+J),t.bindTexture(t.TEXTURE_2D,Ft)}let M={internalFormat:t.RG16F,format:t.RG,type:t.HALF_FLOAT,filter:t.LINEAR},y=_e(t,{width:a,height:s,attachments:o?[i,M]:[i]}),S=nn(t,{width:1,height:1,data:new Uint8Array([128,128,128,255])}),P=Math.ceil(a/2)+1,b=Math.ceil(s/2)+1,q=null,D=null,U=null,G=z("prep",Nf,d),Z=z("seed",Pf),Q=z("jfa",Xf),K=z("dist",qf);function B(){return q||(q={prep:_e(t,{width:x,height:E,attachments:[i,i]}),vol2:null,jfa:[_e(t,{width:x,height:E,attachments:[l]}),_e(t,{width:x,height:E,attachments:[l]})],field:_e(t,{width:x,height:E,attachments:[{filter:t.LINEAR}]})},tt++,pt="",ne.live.includes("shared")||ne.live.push("shared"),q)}function j(){q&&(q.prep.dispose(),q.vol2&&q.vol2.dispose(),q.jfa[0].dispose(),q.jfa[1].dispose(),q.field.dispose(),q=null,pt="")}let g={},v={},A={};function N(J){return A[J]||(A[J]=v[J]||{...Gl[J],...r.tiers&&r.tiers[J]})}function $(J){return g[J]||H(J)}function H(J){let Ft=N(J),$t=oe=>Ft.sp&&Ft.sp[oe]>0?Ft.sp[oe]|0:Ft.s0*(1<<oe),Zt=Ft.altFrom!=null?Math.max(1,Ft.altFrom|0):99,Jt=String(Ft.fix),he=Jt==="bilinear"?0:/^bilinear:\d+$/.test(Jt)?+Jt.slice(9):99,ue=/^bilinear<\d+$/.test(Jt)?+Jt.slice(9):0,xe=oe=>oe>=he||oe<ue,Yt=oe=>Ft.L0*(Math.pow(4,oe+1)-1)/3,Ge=oe=>Ft.overlap*$t(oe+1),ce=[];for(let oe=0;oe<Ft.n;oe++){let Ct=$t(oe),ke=1<<oe,re=oe===Ft.n-1,on=Ct===1?a:Math.ceil(a/Ct)+1,_n=Ct===1?s:Math.ceil(s/Ct)+1,Dn=oe<=1&&o,qn=oe===0&&o&&Ft.n>1,xn=xe(oe)&&!re,gn=oe>0&&xe(oe-1),fn="casc"+(re?"T":"")+(Dn?"D":"")+(qn?"U":"")+(xn?"B":"");ce.push({c:oe,s:Ct,T:ke,nx:on,ny:_n,top:re,tw:on*ke,th:_n*ke,shift:Ct===1?0:-.5,maxReloc:Ct===1?0:.75*Ct,t0:oe===0?0:Yt(oe-1),tB:Yt(oe),t1:re?1e9:Yt(oe)+Ge(oe),bfix:xn,winA:oe===0||gn?[-1e6,1]:[Yt(oe-1),1/Ge(oe-1)],winB:re||xn?[1e9,1]:[Yt(oe),1/Ge(oe)],angStep:Math.PI*2/Math.pow(4,oe+1),rays:Math.pow(4,oe+1),minStep:Ft.minStep[Math.min(oe,Ft.minStep.length-1)],maxSteps:Ft.maxSteps[Math.min(oe,Ft.maxSteps.length-1)],prog:z(fn+(oe===0?"0":""),Gf,(re?`#define TOP
`:"")+(oe===0?`#define C0
`:"")+(Dn?`#define DIR
`:"")+(qn?`#define UDIR
`:"")+(xn?`#define BFIX
`:"")),pad:oe===0?er/Ct:0,target:_e(t,{width:on*ke+(oe===0?er/Ct:0),height:_n*ke+(oe===0?er/Ct:0),attachments:Dn?[i,oe===0?i:M]:[i]}),link:re?null:_e(t,{width:on,height:_n,attachments:[{}]}),lx:0,ly:0,valid:!1,linkEpoch:0,per:Math.max(1,(Ft.per&&Ft.per[oe])|0||(oe>=Zt?2:1)),ph:Ft.ph&&Ft.ph[oe]!=null?Ft.ph[oe]|0:oe&1,perM:Ft.perMove?Math.max(1,Ft.perMove[oe]|0):0,phM:Ft.phMove&&Ft.phMove[oe]!=null?Ft.phMove[oe]|0:oe&1,U:null})}for(let oe=0;oe<Ft.n;oe++){let Ct=ce[oe],ke=oe+1<Ft.n?ce[oe+1]:null;Ct.U=new Float32Array([Ct.t0,Ct.t1,Ct.winA[0],Ct.winA[1],Ct.winB[0],Ct.winB[1],Ct.angStep,Ct.minStep,.5+.25*Ct.minStep,Ct.tB,ke?1/ke.tw:0,ke?1/ke.th:0,Ct.maxReloc,Ct.s])}for(let oe of ce[0].target.tex)t.bindTexture(t.TEXTURE_2D,oe),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR_MIPMAP_LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAX_LEVEL,Math.round(Math.log2(er/ce[0].s))),t.generateMipmap(t.TEXTURE_2D);let dn=ce[0].s!==1,Ue={name:J,def:Ft,casc:ce,altFrom:Zt,moveAt:Ft.perMove?Math.max(0,+Ft.moveAt||0):0,jfa:Ft.reach===31?c1:Kf,reach:Ft.reach===31?31.75:63.75,visTest:Ft.visTest!=null?!!Ft.visTest:!0,pLink:z("link",$f),pWide:Ft.wide?z("volwide",Df):null,pFinal:z("final"+(dn?"H":""),Hf,f+(dn?`#define HALF
`:"")),lastUsed:ht};return g[J]=Ue,ne.live.includes(J)||ne.live.push(J),Ue}function X(J){let Ft=g[J];if(Ft){for(let $t of Ft.casc)$t.target.dispose(),$t.link&&$t.link.dispose();delete g[J],pt===J&&(pt="")}}let nt=null,T=0;function F(){if(nt)return nt;let J=_e(t,{width:P,height:b,attachments:[{...Er(t,e),filter:t.NEAREST},{}]}),Ft=hs(t,e,{width:P,height:b},{cellPx:2,quality:"high",tiers:{high:N("med").sub||{}}});return z("halfDown",Uf,"","buf"),z("halfUp",Bf,f,"buf"),nt={down:J,pass:Ft,ctx:{gl:t,caps:e,scene:null,gAlbedo:null,env:null,time:0,camera:{x:0,y:0},quality:"high",timer:null,lights:null,fieldStatic:!1,sceneStatic:!1,sceneEmpty:!1,giFull:!1,skyScale:1,guard:0,sceneWide:null,gAlbedoWide:null}},ne.live.includes("half")||ne.live.push("half"),nt}function C(){nt&&(nt.down.dispose(),nt.pass.dispose(),nt=null)}let V=J=>J==="med"&&N("med").half===!0;function st(J,Ft,$t,Zt,Jt,he){let ue=F();T=ht;let xe=sr(Zt,2),Yt=sr(Jt,2),Ge=w.halfDown;ue.down.bind(),p(Ge),h(rn.u_scene,Ft),h(rn.u_albedo,J.gAlbedo||S),t.uniform2i(Ge.loc.u_par,xe,Yt),t.uniform1f(Ge.loc.u_sceneScale,$t.sceneScale!=null?+$t.sceneScale:1),t.uniform1f(Ge.loc.u_emitMin,$t.emitMin!=null?+$t.emitMin:.02),t.uniform1f(Ge.loc.u_opq,1/Math.max(.001,$t.opaqueAt!=null?+$t.opaqueAt:.5)),Be(t);let ce=ue.ctx;ce.scene=ue.down.tex[0],ce.gAlbedo=ue.down.tex[1],ce.env=J.env,ce.time=J.time,ce.camera.x=Math.floor(Zt/2)+1,ce.camera.y=Math.floor(Jt/2)+1,ce.fieldStatic=J.fieldStatic===!0,ce.sceneStatic=J.sceneStatic===!0,ce.giFull=J.giFull===!0,ce.skyScale=typeof J.skyScale=="number"?J.skyScale:1;let dn=!he&&At(J);ce.skyOff=!!dn;let Ue,oe;if(he){let re=ue.pass.bakeSky(ce);Ue=re?re.tex:null,oe=re?re.dir:null}else Ue=ue.pass.render(ce),oe=ue.pass.directionTex;let Ct=w.halfUp;if(t.disable(t.BLEND),(he?U:y).bind(),p(Ct),h(rn.u_c0,Ue),o&&h(rn.u_c0dir,oe),t.uniform2f(Ct.loc.u_par,xe,Yt),t.uniform2f(Ct.loc.u_c0Inv,1/P,1/b),Bt(Ct,dn,J,$t,Zt,Jt),Be(t),he)return;let ke=ue.pass.debug.stats;ne.traced=ke.traced,ne.fieldSkipped=ke.fieldSkipped,ne.jumped=ke.jumped,pt=""}function At(J){let Ft=J.skyMap;return o&&Ft&&Ft.tex&&Ft.w>0&&Ft.h>0?Ft:null}let Rt=new Float32Array(4);function Bt(J,Ft,$t,Zt,Jt,he){if(J.loc.u_skyCol==null)return;let ue=Zt.sky,xe=typeof $t.skyScale=="number"?$t.skyScale:1;Rt[0]=Ft&&ue?(+ue[0]||0)*xe:0,Rt[1]=Ft&&ue?(+ue[1]||0)*xe:0,Rt[2]=Ft&&ue?(+ue[2]||0)*xe:0,Rt[3]=Ft?1:0,t.uniform4fv(J.loc.u_skyCol,Rt),h(rn.u_skyMap,Ft?Ft.tex:S),t.uniform2i(J.loc.u_skyOff,Ft?Jt-(Ft.x|0):0,Ft?he-(Ft.y|0):0)}function Dt(){if(D)return D;D={jfa:[_e(t,{width:P,height:b,attachments:[l]}),_e(t,{width:P,height:b,attachments:[l]})],field:_e(t,{width:P,height:b,attachments:[{filter:t.LINEAR}]}),light:_e(t,{width:P+er/2,height:b+er/2,attachments:o?[i,i]:[i]}),emit:_e(t,{width:P+er/2,height:b+er/2,attachments:[i]})};for(let J of[...D.light.tex,D.emit.tex[0]])t.bindTexture(t.TEXTURE_2D,J),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR_MIPMAP_LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAX_LEVEL,Math.round(Math.log2(er/2))),t.generateMipmap(t.TEXTURE_2D);return z("lowSeed",Cf,"","buf"),z("lowEmit",jf,"","buf"),z("lowLight",Wf,f,"buf"),z("lowFinal",Vf,f,"buf"),ne.live.includes("low")||ne.live.push("low"),D}function Et(){D&&(D.jfa[0].dispose(),D.jfa[1].dispose(),D.field.dispose(),D.light.dispose(),D.emit.dispose(),D=null)}let et=r.quality==="med"||r.quality==="low"?r.quality:"high",Ot=0,rt=0,Lt=0,zt=!1,vt=new Float64Array(3),Gt=0,wt=1,Ht=2;vt[Gt]=NaN,vt[wt]=NaN;let Y=0,ct=!1,ht=0,lt=!1,at=0,ut=0,pt="",gt=0,qt=0,tt=0,Nt=0,R="",O=0,ft=0,It=!1,_t=new Float32Array(2),Mt=new Float32Array(4),Tt=new Float32Array(8),St=12,Ut=13,Xt=new Float32Array(mo*4),Qt=new Float32Array(mo*3),te=new Float32Array(3),se=new Uint8Array(16),ne={fieldSkipped:!1,lights:0,jumped:!1,skipped:"none",traced:0,live:[],moving:!1,skyMap:!1},Vt={prep:!1,field:!1,link:!1,casc:!1,final:!1,mask:0};function ye(J){let Ft=J.sky;vt[Ht]=(J.bounce!=null?+J.bounce:1)*1.37+(J.sceneScale!=null?+J.sceneScale:1)*2.11+(J.emitMin!=null?+J.emitMin:.02)*31.7+(J.opaqueAt!=null?+J.opaqueAt:.5)*5.3+(J.skyBelow!=null?+J.skyBelow:1)*7.9+(J.absorption!=null?+J.absorption:.008)*113.1+(J.solidDepth!=null?+J.solidDepth:4)*.61+(J.emitterOpacity!=null?+J.emitterOpacity:.1)*17.3+(J.bgOpacity!=null?+J.bgOpacity:0)*23.9+(J.lightGain!=null?+J.lightGain:.35)*3.3+(J.edgeFade!=null?+J.edgeFade*.0731:0)+(J.lowPool!=null?+J.lowPool*.0519:0)+(J.lowShadows===!1?.77:0)+(J.cadence!=null?+J.cadence:2)*.013+(J.cadenceFrom!=null?+J.cadenceFrom:0)*.0171+(Ft?(+Ft[0]||0)*41.3+(+Ft[1]||0)*57.1+(+Ft[2]||0)*71.9:0)}function we(){ne.live.length=0;for(let J in g)ne.live.push(J);nt&&ne.live.push("half"),D&&ne.live.push("low"),q&&ne.live.push("shared")}function be(){for(let J in g)(J!==et||V(et))&&ht-g[J].lastUsed>us&&X(J);D&&et!=="low"&&ht-O>us&&Et(),nt&&!V(et)&&ht-T>us&&C(),q&&(et==="low"||V(et))&&ht-ft>us&&j(),we()}function Se(J){J!==m&&(m=J,x=a+2*J,E=s+2*J,_++,j(),$e())}function $e(){lt=!1,Nt=0,vt[wt]=NaN,pt="",rt=0,Lt=0,vt[Gt]=NaN,Y=0;for(let J in g)for(let Ft of g[J].casc)Ft.valid=!1;nt&&nt.pass.resetHistory()}function ve(J,Ft,$t,Zt){Q.use(),t.uniform2i(Q.loc.u_fsize,Ft,$t);let Jt=0;for(let he=0;he<Zt.length;he++)J[1-Jt].bind(),h(rn.u_seeds,J[Jt].tex[0]),t.uniform1i(Q.loc.u_step,Zt[he]),Be(t),Jt=1-Jt;return J[Jt].tex[0]}function de(J,Ft,$t,Zt){t.uniform2i(J.loc.u_N,Ft.nx,Ft.ny),t.uniform1fv(J.loc.u_s,Ft.U,Ut,1),_t[0]=Ft.shift-sr($t,Ft.s)+m,_t[1]=Ft.shift-sr(Zt,Ft.s)+m,t.uniform2fv(J.loc.u_poff,_t),t.uniform1fv(J.loc.u_maxReloc,Ft.U,St,1)}function Ce(J,Ft,$t,Zt){t.uniform1fv(J.loc.u_sU,Ft.U,Ut,1),_t[0]=Ft.shift-sr($t,Ft.s)+m,_t[1]=Ft.shift-sr(Zt,Ft.s)+m,t.uniform2fv(J.loc.u_poffU,_t),t.uniform1fv(J.loc.u_maxRelocU,Ft.U,St,1)}function Le(J,Ft,$t,Zt,Jt,he,ue,xe,Yt,Ge){let ce=Zt.casc,dn=ce.length,Ue=B();Zt.pWide&&!Ue.vol2&&(Ue.vol2=_e(t,{width:x,height:E,attachments:[i]}));let oe=lt&&!Ge?Math.max(0,$t.bounce!=null?+$t.bounce:1):0,Ct=Ge?null:At(J),ke=!Ge&&(!!Ct||J.skyOff===!0);if(ne.skyMap=!!Ct,Zt.lastUsed=ht,ft=ht,Jt&&Jt.begin("gi.prep"),!Vt.prep){Ue.prep.bind(),p(G),h(rn.u_scene,Ft);let je=m>0&&J.gAlbedoWide?J.gAlbedoWide:null;h(rn.u_albedo,je||J.gAlbedo||S),h(rn.u_prev,y.tex[0]),t.uniform2i(G.loc.u_prevShift,he-at-m,ue-ut-m),t.uniform2i(G.loc.u_prevSize,a,s),t.uniform2i(G.loc.u_albOff,je?0:-m,je?0:-m);let Ae=Zt.def.legacy?0:Math.min(m,$t.edgeFade!=null?Math.max(0,+$t.edgeFade):m1);Tt[0]=oe,Tt[1]=$t.sceneScale!=null?+$t.sceneScale:1,Tt[2]=$t.emitMin!=null?+$t.emitMin:.02,Tt[3]=1/Math.max(.001,$t.opaqueAt!=null?+$t.opaqueAt:.5),Tt[4]=Ae>0?1/Ae:0,t.uniform1fv(G.loc.u_bounce,Tt,0,1),t.uniform1fv(G.loc.u_sceneScale,Tt,1,1),t.uniform1fv(G.loc.u_emitMin,Tt,2,1),t.uniform1fv(G.loc.u_opq,Tt,3,1),t.uniform1fv(G.loc.u_edgeFade,Tt,4,1),Be(t)}let re=Ue.prep.tex[1];h(rn.u_surf,Ue.prep.tex[0]),h(rn.u_vol,re),Zt.pWide&&(Vt.prep||(Ue.vol2.bind(),p(Zt.pWide),Be(t)),re=Ue.vol2.tex[0],h(rn.u_vol,re)),Jt&&Jt.end();let on=!Ge&&(Yt||J.fieldStatic===!0)&&pt===Zt.name&&gt===he&&qt===ue;if(ne.fieldSkipped=on,!on&&!Vt.field){Jt&&Jt.begin("gi.field"),Ue.jfa[0].bind(),Z.use(),Be(t);let je=ve(Ue.jfa,x,E,Zt.jfa);Ue.field.bind(),K.use(),h(rn.u_seeds,je),Tt[5]=Zt.reach,t.uniform1fv(K.loc.u_reach,Tt,5,1),Be(t),Jt&&Jt.end(),pt=Zt.name,gt=he,qt=ue,tt++}h(rn.u_field,Ue.field.tex[0]);let _n=$t.cadence!=null?$t.cadence|0:2,Dn=$t.cadenceFrom!=null?Math.max(1,$t.cadenceFrom|0):-1,qn=Zt.def.legacy?Ot:rt+Lt,xn=!Ge&&(ct||Y>0)&&Zt.moveAt>0;ne.moving=xn;let gn=0;for(let je=0;je<dn;je++){let Ae=ce[je],Re=Dn>=0?je>=Dn?2:1:xn&&Ae.perM>0?Ae.perM:Ae.per,k=xn&&Ae.perM>0?Ae.phM:Ae.ph;se[je]=Ge||xe||_n<2||!Ae.valid||Re<2||(qn+k)%Re===0?1:0,se[je]&&!(Vt.casc||Vt.mask&1<<je)&&(gn|=1<<je)}if(Ge||(ne.traced=gn),!Vt.link){Jt&&Jt.begin("gi.link");let je=Zt.pLink,Ae=!1;for(let Re=0;Re<dn-1;Re++){let k=ce[Re],L=ce[Re+1];!se[Re]||k.linkEpoch===tt||(Ae||(p(je),Ae=!0),k.link.bind(),t.uniform1f(je.loc.u_visTest,Zt.visTest||!k.bfix?1:0),de(je,k,he,ue),t.uniform2i(je.loc.u_NUi,L.nx,L.ny),Ce(je,L,he,ue),Be(t),k.linkEpoch=tt)}Jt&&Jt.end()}Jt&&Jt.begin("gi.casc");let fn=$t.sky,Qn=typeof J.skyScale=="number"?J.skyScale:1;te[0]=fn?(+fn[0]||0)*Qn:0,te[1]=fn?(+fn[1]||0)*Qn:0,te[2]=fn?(+fn[2]||0)*Qn:0,Ge?(te[0]=1,te[1]=1,te[2]=1):ke&&(te[0]=0,te[1]=0,te[2]=0);let Pn=$t.skyBelow!=null?+$t.skyBelow:1,Ia=($t.absorption!=null?Math.max(0,+$t.absorption||0):.008)*u,ha=$t.emitterOpacity!=null?Math.min(1,Math.max(0,+$t.emitterOpacity||0)):.1,Ka=$t.bgOpacity!=null?Math.min(1,Math.max(0,+$t.bgOpacity||0)):0;Mt[0]=Pn,Mt[1]=Ia,Mt[2]=ha,Mt[3]=Ka;for(let je=dn-1;je>=0;je--){if(!(gn&1<<je))continue;let Ae=ce[je],Re=Ae.prog;if(Ae.target.bind(),p(Re),de(Re,Ae,he,ue),je===0){let k=sr(Math.floor(he/Ae.s),Ae.pad),L=sr(Math.floor(ue/Ae.s),Ae.pad);t.clearBufferfv(t.COLOR,0,Ba),o&&t.clearBufferfv(t.COLOR,1,Ba),t.viewport(k,L,Ae.nx,Ae.ny),t.uniform2i(Re.loc.u_fcOff,k,L)}else t.uniform2i(Re.loc.u_fcOff,0,0);if(t.uniform1i(Re.loc.u_T,Ae.T),t.uniform1fv(Re.loc.u_t0,Ae.U,0,1),t.uniform1fv(Re.loc.u_t1,Ae.U,1,1),t.uniform2fv(Re.loc.u_winA,Ae.U,2,2),t.uniform2fv(Re.loc.u_winB,Ae.U,4,2),t.uniform1fv(Re.loc.u_angStep,Ae.U,6,1),t.uniform1fv(Re.loc.u_minStep,Ae.U,7,1),t.uniform1fv(Re.loc.u_hit,Ae.U,8,1),t.uniform1i(Re.loc.u_maxSteps,Ae.maxSteps),t.uniform3fv(Re.loc.u_sky,te),t.uniform1fv(Re.loc.u_skyBelow,Mt,0,1),t.uniform1fv(Re.loc.u_sigma,Mt,1,1),t.uniform2fv(Re.loc.u_absorb,Mt,2,2),!Ae.top){let k=ce[je+1];h(rn.u_upper,k.target.tex[0]),je===0&&o&&h(rn.u_upperDir,k.target.tex[1]),h(rn.u_link,Ae.link.tex[0]),t.uniform2f(Re.loc.u_NU,k.nx,k.ny),t.uniform1i(Re.loc.u_TU,k.T),t.uniform2fv(Re.loc.u_invTexU,Ae.U,10,2),Ce(Re,k,he,ue),t.uniform1fv(Re.loc.u_tB,Ae.U,9,1),t.uniform2f(Re.loc.u_upShift,k.valid?Math.floor(he/k.s)-k.lx:0,k.valid?Math.floor(ue/k.s)-k.ly:0)}Be(t),Ae.lx=Math.floor(he/Ae.s),Ae.ly=Math.floor(ue/Ae.s),Ae.valid=!0}Jt&&Jt.end(),Jt&&Jt.begin("gi.final");let $n=ce[0],nr=Zt.pFinal;if((Ge?U:y).bind(),p(nr),h(rn.u_c0,$n.target.tex[0]),Vt.final||t.generateMipmap(t.TEXTURE_2D),o&&(h(rn.u_c0dir,$n.target.tex[1]),Vt.final||t.generateMipmap(t.TEXTURE_2D)),de(nr,$n,he,ue),t.uniform2i(nr.loc.u_c0Off,sr(Math.floor(he/$n.s),$n.pad),sr(Math.floor(ue/$n.s),$n.pad)),_t[0]=1/($n.nx+$n.pad),_t[1]=1/($n.ny+$n.pad),t.uniform2fv(nr.loc.u_c0Inv,_t),t.uniform2f(nr.loc.u_guard,m,m),Tt[6]=Math.max(.05,($t.solidDepth!=null?+$t.solidDepth:4)/u),t.uniform1fv(nr.loc.u_solidDepth,Tt,6,1),Bt(nr,Ct,J,$t,he,ue),Vt.final||Be(t),Jt&&Jt.end(),Ge){for(let je=0;je<dn;je++)ce[je].valid=!1;pt=""}}function Wt(J,Ft,$t,Zt,Jt,he){let ue=Dt();O=ht;let xe=sr(Jt,2),Yt=sr(he,2);Zt&&Zt.begin("gi.field");let Ge=w.lowSeed;ue.jfa[0].bind(),p(Ge),h(rn.u_scene,Ft),t.uniform2i(Ge.loc.u_par,xe,Yt),t.uniform2i(Ge.loc.u_guard,m,m),Be(t);let ce=ve(ue.jfa,P,b,f1);ue.field.bind(),K.use(),h(rn.u_seeds,ce),t.uniform1f(K.loc.u_reach,15),Be(t),Zt&&Zt.end(),Zt&&Zt.begin("gi.final");let dn=J.lights,Ue=dn?Math.min(typeof J.lightCount=="number"?J.lightCount:dn.length,dn.length):0,oe=$t.lightGain!=null?+$t.lightGain:.35,Ct=0;for(let gn=0;gn<Ue&&Ct<mo;gn++){let fn=dn[gn];if(!fn||!(fn.intensity>0)||!(fn.radius>0))continue;let Qn=fn.gi??1;if(!(Qn>0))continue;let Pn=fn.color;Xt[Ct*4]=fn.x,Xt[Ct*4+1]=fn.y,Xt[Ct*4+2]=fn.radius,Xt[Ct*4+3]=fn.intensity*oe*Qn,Qt[Ct*3]=Pn?Pn[0]:1,Qt[Ct*3+1]=Pn?Pn[1]:1,Qt[Ct*3+2]=Pn?Pn[2]:1,Ct++}ne.lights=Ct;let ke=w.lowLight,re=sr(Math.floor(Jt/2),er/2),on=sr(Math.floor(he/2),er/2),_n=$t.lowPool!=null?Math.max(0,+$t.lowPool||0):Zf;if(_n>0){let gn=w.lowEmit;ue.emit.bind(),t.clearBufferfv(t.COLOR,0,Ba),t.viewport(re,on,P,b),p(gn),h(rn.u_scene,Ft),t.uniform2i(gn.loc.u_par,xe,Yt),t.uniform2i(gn.loc.u_guard,m,m),t.uniform2f(gn.loc.u_fcOff,re,on),t.uniform1f(gn.loc.u_sceneScale,$t.sceneScale!=null?+$t.sceneScale:1),t.uniform1f(gn.loc.u_emitMin,$t.emitMin!=null?+$t.emitMin:.02),Be(t),h(rn.u_emit,ue.emit.tex[0]),t.generateMipmap(t.TEXTURE_2D)}else h(rn.u_emit,ue.emit.tex[0]);ue.light.bind(),t.clearBufferfv(t.COLOR,0,Ba),o&&t.clearBufferfv(t.COLOR,1,Ba),t.viewport(re,on,P,b),p(ke),t.uniform2f(ke.loc.u_fcOff,re,on),h(rn.u_fieldL,ue.field.tex[0]),t.uniform2f(ke.loc.u_par,xe,Yt),t.uniform2f(ke.loc.u_invLow,1/P,1/b),t.uniform1i(ke.loc.u_n,Ct),t.uniform4fv(ke.loc.u_lpos,Xt),t.uniform3fv(ke.loc.u_lcol,Qt);let Dn=$t.sky,qn=typeof J.skyScale=="number"?J.skyScale:1;te[0]=Dn?(+Dn[0]||0)*qn:0,te[1]=Dn?(+Dn[1]||0)*qn:0,te[2]=Dn?(+Dn[2]||0)*qn:0,t.uniform3fv(ke.loc.u_sky,te),t.uniform1f(ke.loc.u_sigma,$t.absorption!=null?Math.max(0,+$t.absorption||0):.008),t.uniform1f(ke.loc.u_shadows,$t.lowShadows===!1?0:1),t.uniform2f(ke.loc.u_emitInv,1/(P+er/2),1/(b+er/2)),t.uniform1f(ke.loc.u_pool,_n),Be(t);let xn=w.lowFinal;y.bind(),p(xn),h(rn.u_scene,Ft),h(rn.u_c0,ue.light.tex[0]),t.generateMipmap(t.TEXTURE_2D),o&&(h(rn.u_c0dir,ue.light.tex[1]),t.generateMipmap(t.TEXTURE_2D)),t.uniform2f(xn.loc.u_par,xe,Yt),t.uniform2f(xn.loc.u_c0Off,re,on),t.uniform2f(xn.loc.u_c0Inv,1/(P+er/2),1/(b+er/2)),t.uniform2i(xn.loc.u_guard,m,m),t.uniform1f(xn.loc.u_solidDepth,Math.max(.05,$t.solidDepth!=null?+$t.solidDepth:4)),Be(t),Zt&&Zt.end(),pt="",ne.traced=0,ne.fieldSkipped=!1}let Fe={directionTex:o?y.tex[1]:null,encoding:o?{type:"linear",range:1}:{type:"sqrt",range:16},profile:!1,render(J){if(!J||!J.scene)return y.tex[0];let Ft=J.quality;Ft!==et&&(Ft==="high"||Ft==="med"||Ft==="low")&&(et=Ft);let $t=J.env&&J.env.gi||Qf,Zt=J.camera,Jt=(Zt?Math.floor(+Zt.x||0):0)-1,he=(Zt?Math.floor(+Zt.y||0):0)-1,ue=Fe.profile&&J.timer?J.timer:null,xe=J.sceneWide&&J.guard>0&&Fe.wantsGuard(et)?J.guard|0:0;xe!==m&&Se(xe),ht++,et==="low"?O=ht:V(et)?T=ht:(ft=ht,g[et]&&(g[et].lastUsed=ht)),(ht&63)===0&&be();let Yt=xe>0?J.sceneWide:J.scene,Ge=typeof J.skyScale=="number"?J.skyScale:1,ce=et==="low"?null:At(J);ye($t);let dn=vt[Ht]+Ge*.917+(ce?.0613+(ce.rev|0)%4096*37e-5:0)+(J.skyOff===!0?.0291:0),Ue=$t.sky;if(J.sceneEmpty===!0&&!(Ge>0&&Ue&&(Ue[0]>0||Ue[1]>0||Ue[2]>0))){It||(y.bind(),t.colorMask(!0,!0,!0,!0),t.clearBufferfv(t.COLOR,0,Ba),o&&t.clearBufferfv(t.COLOR,1,Ba),It=!0);for(let on in g)for(let _n of g[on].casc)_n.valid=!1;return lt=!0,at=Jt,ut=he,Nt=0,pt="",ne.skipped="empty",ne.traced=0,ne.fieldSkipped=!0,y.tex[0]}It=!1;let oe=typeof J.time=="number"?J.time:NaN,Ct=oe-vt[Gt];if(zt=lt&&(Ct<0||Ct>h1),vt[Gt]=oe,zt){lt=!1,rt=0,Lt=0;for(let on in g)for(let _n of g[on].casc)_n.valid=!1}let ke=J.sceneStatic===!0&&lt&&Jt===at&&he===ut&&dn===vt[wt]&&et===R;if(ke&&J.giFull!==!0){if(Nt>=u1)return ne.skipped="static",y.tex[0];Nt++}else Nt=0;vt[wt]=dn,R=et,ne.skipped="none",zt||(Ct===0?Lt++:(rt++,Lt=0));let re=et==="low"||V(et)?0:$(et).moveAt;if(re>0&&lt&&!zt&&Math.max(Math.abs(Jt-at),Math.abs(he-ut))>=re?Y=p1:Y>0&&Y--,t.disable(t.BLEND),t.disable(t.DEPTH_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SCISSOR_TEST),t.disable(t.CULL_FACE),t.disable(t.DITHER),t.colorMask(!0,!0,!0,!0),Ot++,et==="low")Wt(J,Yt,$t,ue,Jt,he);else if(V(et))st(J,Yt,$t,Jt,he,!1);else{let on=$(et);if(Le(J,Yt,$t,on,ue,Jt,he,ke||J.giFull===!0||zt,!1,!1),zt&&!on.def.legacy)for(let _n=1;_n<d1;_n++)lt=!0,at=Jt,ut=he,Le(J,Yt,$t,on,ue,Jt,he,!0,!0,!1)}return ne.jumped=zt,lt=!0,at=Jt,ut=he,t.activeTexture(t.TEXTURE0),y.tex[0]},bakeSky(J){if(!J)return U&&(U.dispose(),U=null),nt&&nt.pass.bakeSky(null),null;let Ft=J.quality==="med"||J.quality==="low"||J.quality==="high"?J.quality:et;if(!o||!J.scene||Ft==="low")return null;let $t=J.env&&J.env.gi||Qf,Zt=J.camera,Jt=(Zt?Math.floor(+Zt.x||0):0)-1,he=(Zt?Math.floor(+Zt.y||0):0)-1,ue=J.sceneWide&&J.guard>0&&Fe.wantsGuard(Ft)?J.guard|0:0;return ue!==m&&Se(ue),U||(U=_e(t,{width:a,height:s,attachments:[i,M]})),t.disable(t.BLEND),t.disable(t.DEPTH_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SCISSOR_TEST),t.disable(t.CULL_FACE),t.disable(t.DITHER),t.colorMask(!0,!0,!0,!0),V(Ft)?st(J,ue>0?J.sceneWide:J.scene,$t,Jt,he,!0):Le(J,ue>0?J.sceneWide:J.scene,$t,$(Ft),null,Jt,he,!0,!1,!0),t.activeTexture(t.TEXTURE0),{tex:U.tex[0],dir:U.tex[1]}},lowPool(){return Zf>0},wantsGuard(J){return(J==="high"||J==="med")&&N(J).guard!==!1},setQuality(J){J!=="high"&&J!=="med"&&J!=="low"||(et=J,J==="low"?(Dt(),O=ht):V(J)?(F(),T=ht):($(J).lastUsed=ht,B(),ft=ht),we())},resetHistory:$e,dispose(){for(let J in w)t.deleteProgram(w[J].program);for(let J in g)X(J);Et(),C(),j(),y.dispose(),U&&(U.dispose(),U=null),t.deleteTexture(S)},debug:{width:a,height:s,isFloat:o,stats:ne,skip:Vt,get quality(){return et},get guard(){return m},get frame(){return Ot},get tier(){return et==="low"?null:V(et)?F().pass.debug.tier:$(et)},get half(){return nt?nt.pass:null},get low(){return D},out:y,get targets(){let J=B();return{prep:J.prep,vol2:J.vol2,jfa:J.jfa,field:J.field,out:y}},freeIdle:be,expire(){for(let J in g)g[J].lastUsed=-1e9;O=-1e9,ft=-1e9,T=-1e9,be()},jfaSteps:Kf,useLegacy(J){ct!==!!J&&(ct=!!J,$e())},get legacy(){return ct},get moveHold(){return Y},defineTier(J,Ft){Ft?v[J]={...Gl[J],...Ft}:delete v[J],delete A[J],X(J),J==="med"&&C(),$e()},taps(){if(V(et))return nt?nt.pass.debug.taps():[];let J=et==="low"?null:g[et];if(!J||!o)return[];let Ft=t.createFramebuffer(),$t=[];t.bindFramebuffer(t.FRAMEBUFFER,Ft);for(let Zt of J.casc){let Jt=Zt.target.width,he=Zt.target.height,ue=new Float32Array(Jt*he*4);t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,Zt.target.tex[Zt.c===0?1:0],0),t.readBuffer(t.COLOR_ATTACHMENT0),t.readPixels(0,0,Jt,he,t.RGBA,t.FLOAT,ue);let xe=0;for(let Yt=Zt.c===0?2:3;Yt<ue.length;Yt+=4)xe+=ue[Yt];$t.push(Math.round(xe))}return t.bindFramebuffer(t.FRAMEBUFFER,null),t.deleteFramebuffer(Ft),$t}}};return Fe}var rn,Gl,er,Kf,c1,f1,u1,h1,d1,Zf,m1,p1,us,Qf,Ba,sr,Hl=Qe(()=>{Wn();Yf();rn={u_scene:0,u_albedo:1,u_prev:2,u_surf:3,u_vol:4,u_seeds:5,u_field:6,u_upper:7,u_link:8,u_c0:9,u_c0dir:10,u_fieldL:11,u_upperDir:12,u_emit:13,u_skyMap:14},Gl={high:{s0:1,L0:1,n:5,wide:!1,fix:"bilinear",overlap:1.5,per:[1,1,2,4,4],ph:[0,0,1,0,2],perMove:[1,1,1,2,2],phMove:[0,0,0,0,1],moveAt:3,maxSteps:[5,10,16,20,28],minStep:[1,1,1.25,1.5,1.75]},med:{half:!0,guard:!1,sub:{s0:1,L0:1,n:5,wide:!1,fix:"bilinear",overlap:1.5,per:[1,1,2,4,4],ph:[0,0,1,0,2],perMove:[1,1,1,2,2],phMove:[0,0,0,0,1],moveAt:2,maxSteps:[5,10,16,20,28],minStep:[1,1,1.25,1.5,1.75]}}},er=32,Kf=[1,32,16,8,4,2,1],c1=[1,16,8,4,2,1],f1=[1,8,4,2,1],u1=12,h1=.25,d1=3,Zf=1,m1=0,p1=6,us=300,Qf=Object.freeze({}),Ba=new Float32Array(4),sr=(t,e)=>(t%e+e)%e});function tu(t,e,n,r={}){let a=r.pad??1,s=n.width-2*a,o=n.height-2*a,i=!!e.floatTargets,l=Math.min(e.maxTextureSize,8192),c=null,f=null,u=null,d=null,m=new Int32Array(4),x=new Float32Array(2),E=new Float32Array(4),_={tex:null,x:0,y:0,w:0,h:0,rev:0},w=!1;function z(){c||(c=De(t,Ve,x1,"sky.add"),c.use(),t.uniform1i(c.loc.u_tex,0),t.uniform1i(c.loc.u_dir,1),f=De(t,Ve,y1,"sky.resolve"),f.use(),t.uniform1i(f.loc.u_acc,0))}return{ok:i,get map(){return _.tex?_:null},get building(){return w},get bytes(){return(u?u.width*u.height*4:0)+(d?d.width*d.height*8:0)},begin(p,h,M,y,S,P){if(!i||!(M>0&&y>0)||M>l||y>l)return!1;z();let b=!!u&&u.width===M&&u.height===y&&_.x===p&&_.y===h;if(!(!!S&&b&&!!_.tex))u&&(u.width!==M||u.height!==y)&&(u.dispose(),u=null),u||(u=_e(t,{width:M,height:y,attachments:[{}]})),P&&b||(_.tex=null),_.x=p,_.y=h,_.w=M,_.h=y,m[0]=0,m[1]=0,m[2]=M,m[3]=y;else{let D=S,U=Math.max(0,Math.floor(D[0])),G=Math.max(0,Math.floor(D[1]));m[0]=U,m[1]=G,m[2]=Math.max(0,Math.min(M,Math.ceil(D[0]+D[2]))-U),m[3]=Math.max(0,Math.min(y,Math.ceil(D[1]+D[3]))-G)}return d&&(d.width!==M||d.height!==y)&&(d.dispose(),d=null),d||(d=_e(t,{width:M,height:y,attachments:[{internalFormat:t.RGBA16F,format:t.RGBA,type:t.HALF_FLOAT}]})),d.bind(),t.disable(t.BLEND),t.enable(t.SCISSOR_TEST),t.scissor(m[0],m[1],m[2],m[3]),t.clearBufferfv(t.COLOR,0,E),t.disable(t.SCISSOR_TEST),w=!0,!0},add(p,h,M,y,S,P){if(!w||!d||!c)return;let b=M-_.x,q=y-_.y,D=Math.max(m[0],b),U=Math.max(m[1],q),G=Math.min(m[0]+m[2],b+s),Z=Math.min(m[1]+m[3],q+o);G<=D||Z<=U||(d.bind(),t.enable(t.SCISSOR_TEST),t.scissor(D,U,G-D,Z-U),t.enable(t.BLEND),t.blendFunc(t.ONE,t.ONE),c.use(),t.activeTexture(t.TEXTURE1),t.bindTexture(t.TEXTURE_2D,h),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,p),t.uniform2i(c.loc.u_org,b,q),x[0]=s,x[1]=o,t.uniform2fv(c.loc.u_view,x),x[0]=1/Math.max(1,S),x[1]=1/Math.max(1,P),t.uniform2fv(c.loc.u_ramp,x),t.uniform1i(c.loc.u_pad,a),Be(t),t.disable(t.BLEND),t.disable(t.SCISSOR_TEST))},finish(){if(!w||!d||!u||!f){w=!1;return}u.bind(),t.disable(t.BLEND),t.enable(t.SCISSOR_TEST),t.scissor(m[0],m[1],m[2],m[3]),f.use(),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,d.tex[0]),Be(t),t.disable(t.SCISSOR_TEST),d.dispose(),d=null,w=!1,_.tex=u.tex[0],_.rev=_.rev+1|0},cancel(){d&&(d.dispose(),d=null),w=!1},release(){d&&(d.dispose(),d=null),u&&(u.dispose(),u=null),_.tex=null,_.w=0,_.h=0,w=!1},dispose(){d&&d.dispose(),u&&u.dispose(),d=null,u=null,_.tex=null,w=!1,c&&t.deleteProgram(c.program),f&&t.deleteProgram(f.program),c=null,f=null}}}var Jf,x1,y1,eu=Qe(()=>{Wn();Jf=`#version 300 es
precision highp float;
precision highp int;
precision highp sampler2D;
`,x1=`${Jf}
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
`,y1=`${Jf}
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
`});function Wl(t,e,n){let r=n.width,a=n.height,s=Je(n.viewWidth||n.width-2,n.viewHeight||n.height-2),o=Math.ceil(r/2),i=Math.ceil(a/2),l=o+1,c=i+1,f=Er(t,e),u={filter:t.LINEAR},d=_e(t,{width:l,height:c,attachments:[u]}),m=_e(t,{width:l,height:c,attachments:[{...f,...u}]}),x=_e(t,{width:l,height:c,attachments:[{...f,...u}]});for(let Q of[m,x])t.bindTexture(t.TEXTURE_2D,Q.tex[0]),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR_MIPMAP_LINEAR),t.generateMipmap(t.TEXTURE_2D);t.bindTexture(t.TEXTURE_2D,null);let E=_e(t,{width:o,height:i,attachments:[{...f,...u}]}),_=De(t,Ve,g1,"shafts.mask"),w={},z=Q=>w[Q]||(w[Q]=[0,1,2].map(K=>De(t,Ve,b1(Q,K),`shafts.march${K}.${Q}`))),p="high",h=Q=>Math.max(3,Math.min(12,Math.round(Math.cbrt(Q))));z(h(po.high));let M={u_gAux:{tex:null,unit:0},u_gAlbedo:{tex:null,unit:1},u_anchor:new Int32Array(2),u_z:new Float32Array(4),u_glow:new Float32Array(4),u_k:new Float32Array(4),u_midOcc:.15,u_glowB:new Float32Array(4),u_glowC:new Float32Array(2),u_glowD:new Float32Array(4),u_glowE:new Float32Array(2),u_glowPow:1},y={u_src:{tex:null,unit:0},u_srcTexel:new Float32Array([1/l,1/c]),u_anchor:new Float32Array(2),u_fragOff:new Float32Array(2),u_light:new Float32Array(3),u_march:new Float32Array(4),u_soft:0,u_color:new Float32Array(3),u_streak:new Float32Array(4),u_phase:new Float32Array(4),u_ref:new Float32Array(4),u_camera:new Float32Array(2),u_breathe:new Float32Array(2)},S=new Float32Array(13),P=null,b=null,q=null,D=null,U=null,G=null,Z=[];return{render(Q){let K=Q.env||{},B=K.shafts||{},j=B.streak||{};t.disable(t.BLEND),t.disable(t.DEPTH_TEST),t.disable(t.SCISSOR_TEST),t.disable(t.CULL_FACE),t.disable(t.STENCIL_TEST),t.colorMask(!0,!0,!0,!0);let g=ze(B.intensity,.75);if(B.enabled===!1||B.enabled===void 0&&!K.shafts||g<=0||!Q.gAux)return S[0]=0,Q.shaftBeam=S,E.bind(),t.clearColor(0,0,0,0),t.clear(t.COLOR_BUFFER_BIT),t.bindFramebuffer(t.FRAMEBUFFER,null),E.tex[0];let v=Q.camera,A=v?Math.floor(v.x):0,N=v?Math.floor(v.y):0,$=B.anchor==="screen",H=$?0:A+1&1,X=$?0:N+1&1,nt=+Q.time||0,T=ze(B.fps,12),F=T>0?Math.floor(nt*T)/T:nt,C=ze(B.zNear,.5),V=Math.max(ze(B.zFar,.95),C+.01),st=Math.min(1,Math.max(0,ze(B.occlusion,.4))),At=st*st*ds,Rt=Math.min(ds,1/Math.max(1,ze(B.sourceDepth,20*s))),Bt=B.source||K.sky&&K.sky.glow||null,Dt=K.well&&typeof K.well.x=="number"?K.well:null,Et=Dt?ze(Dt.parallax,.25):0,et=Q.cameraF?+Q.cameraF.x||0:A,Ot=Dt?Math.floor(et*Et):0,rt=Q.cameraF?+Q.cameraF.y||0:N,Lt=Dt&&typeof Dt.y=="number"?Dt.y-Math.floor(rt*Et)+1:0;M.u_gAux.tex=Q.gAux,M.u_gAlbedo.tex=Q.gAlbedo||Q.gAux,M.u_anchor[0]=H,M.u_anchor[1]=X,M.u_z[0]=C,M.u_z[1]=V,M.u_z[2]=ze(B.zFrame,.2),M.u_z[3]=Math.max(0,ze(B.farGain,.9));let zt=Bt?ze(Bt.radius,.6):.6;M.u_glow[0]=Dt?Dt.x-Ot+1:(Bt?ze(Bt.x,.5):.5)*r,M.u_glow[1]=Lt+(Bt?ze(Bt.y,0):0)*a,M.u_glow[2]=1/Math.max(1,zt*a),M.u_glow[3]=Bt||Dt?Math.min(1,Math.max(0,ze(B.glowWeight,1))):0,M.u_glowB[0]=1/Math.max(1,(Bt?ze(Bt.radiusY,zt):zt)*a),M.u_glowPow=Math.min(4,Math.max(.5,Bt?ze(Bt.power,1):1));let vt=B.sources&&B.sources.length?B.sources[0]:null;if(vt&&M.u_glow[3]>0){let R=ze(vt.radius,.3);M.u_glowB[1]=Math.max(0,ze(vt.weight,.5)),M.u_glowB[2]=typeof vt.worldX=="number"?vt.worldX-Math.floor(et*(Et||.25))+1:ze(vt.x,.5)*r,M.u_glowB[3]=typeof vt.worldY=="number"?vt.worldY-Math.floor(rt*(Et||.25))+1:ze(vt.y,0)*a,M.u_glowC[0]=1/Math.max(1,R*a),M.u_glowC[1]=1/Math.max(1,ze(vt.radiusY,R)*a)}else M.u_glowB[1]=0;let Gt=B.sources&&B.sources.length>1?B.sources[1]:null;if(Gt&&M.u_glow[3]>0){let R=ze(Gt.radius,.3);M.u_glowD[0]=Math.max(0,ze(Gt.weight,.5)),M.u_glowD[1]=typeof Gt.worldX=="number"?Gt.worldX-Math.floor(et*(Et||.25))+1:ze(Gt.x,.5)*r,M.u_glowD[2]=typeof Gt.worldY=="number"?Gt.worldY-Math.floor(rt*(Et||.25))+1:ze(Gt.y,0)*a,M.u_glowE[0]=1/Math.max(1,R*a),M.u_glowE[1]=1/Math.max(1,ze(Gt.radiusY,R)*a)}else M.u_glowD[0]=0;M.u_k[0]=At,M.u_k[1]=Rt,M.u_k[2]=Q.gAlbedo?Math.max(0,ze(B.skyLum,0)):0,M.u_k[3]=1/ds,M.u_midOcc=Math.max(0,ze(B.midOcclusion,.15)),d.bind(),_.use(),_.set(M),Be(t);let wt=h(ze(B.samples,po[Q.quality]||po[p]||po.high)),Ht=z(wt),ct=Math.max(8,ze(B.density,1.5)*a)/(wt*wt*wt),ht=Math.log(Math.min(1,Math.max(.5,ze(B.decay,.985))))*32/a,lt=B.mode?B.mode==="radial":!!B.origin;if(lt){let R=B.origin||T1;y.u_light[0]=ze(R[0],.5)*r,y.u_light[1]=ze(R[1],-.35)*a,y.u_light[2]=1}else{let R=B.dir||K.sun&&K.sun.dir||S1,O=+R[0]||0,ft=+R[1]||0,It=Math.hypot(O,ft);It<1e-6?(O=0,ft=1):(O/=It,ft/=It),y.u_light[0]=-O,y.u_light[1]=-ft,y.u_light[2]=0}y.u_anchor[0]=H,y.u_anchor[1]=X;let at=B.color||E1,ut=g*M1;y.u_color[0]=ze(at[0],1)*ut,y.u_color[1]=ze(at[1],1)*ut,y.u_color[2]=ze(at[2],1)*ut;let pt=Math.max(3,j.count>0?r/j.count:ze(j.scale,36*s));y.u_streak[0]=1/pt,y.u_streak[1]=Math.min(1,Math.max(0,ze(j.contrast,.26))),y.u_streak[2]=Math.max(0,ze(B.noise,0)),y.u_streak[3]=Math.max(0,ze(B.motes,0));let gt=Hr(K,ze(j.speed,0))*F/pt+(Dt?0:A*ze(j.parallax,.1)/pt),qt=ze(j.sway,0)>0?ze(j.sway,0)*Math.sin(6.2831853*nt/Math.max(1,ho(K,ze(j.swayPeriod,24))))/pt:0;y.u_phase[0]=gt+qt+3.7,y.u_phase[1]=-gt*1.7+qt*2.37+31.7,y.u_phase[2]=gt*.45+qt*.41+7.3,y.u_phase[3]=Hr(K,F*.06),y.u_ref[0]=lt?Math.max(60,Math.hypot(y.u_light[0]-r/2,y.u_light[1]-a/2)):1,y.u_ref[1]=Dt?M.u_glow[0]:r/2,y.u_ref[2]=a/2,y.u_ref[3]=nt,y.u_breathe[0]=Math.max(0,ze(j.breathe,0)),y.u_breathe[1]=6.2831853*nt/Math.max(.5,ho(K,ze(j.breathePeriod,6.5))),S[0]=1,S[1]=y.u_streak[0],S[2]=y.u_phase[0],S[3]=y.u_phase[1],S[4]=y.u_phase[2],S[5]=y.u_light[0],S[6]=y.u_light[1],S[7]=y.u_ref[1],S[8]=y.u_ref[2],S[9]=y.u_light[2],S[10]=y.u_ref[0],S[11]=y.u_breathe[0],S[12]=y.u_breathe[1],Q.shaftBeam=S,y.u_camera[0]=A,y.u_camera[1]=N;let tt=Math.max(0,ze(B.softness,.4));y.u_soft=tt;let Nt=ct;for(let R=0;R<3;R++){let O=R===0?m:R===1?x:E;y.u_src.tex=R===0?d.tex[0]:R===1?m.tex[0]:x.tex[0],y.u_fragOff[0]=R===2?0:-H,y.u_fragOff[1]=R===2?0:-X,y.u_march[0]=Nt,y.u_march[1]=Math.exp(ht*Nt),y.u_march[2]=1-Math.exp(-Rt*ct),y.u_march[3]=ds,O.bind(),Ht[R].use(),Ht[R].set(y),Be(t),R<2&&tt>0&&(t.bindTexture(t.TEXTURE_2D,O.tex[0]),t.generateMipmap(t.TEXTURE_2D)),Nt*=wt}return t.activeTexture(t.TEXTURE1),t.bindTexture(t.TEXTURE_2D,null),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,null),t.bindFramebuffer(t.FRAMEBUFFER,null),E.tex[0]},outWidth:o,outHeight:i,canFreeze:!!e.floatTargets,freezeBegin(Q){let K=1,B=0,j=[];for(let g of Q)j.push(B),K=Math.max(K,g.w),B+=g.h+A1;return B=Math.max(1,B),(!P||P.width!==K||P.height!==B)&&(P&&P.dispose(),P=_e(t,{width:K,height:B,attachments:[{...f,...u}]})),(!b||b.width!==K||b.height!==B)&&(b&&b.dispose(),b=_e(t,{width:K,height:B,attachments:[{...f},{...f}]})),(!q||q.width!==K||q.height!==B)&&(q&&q.dispose(),q=_e(t,{width:K,height:B,attachments:[{...f}]})),U||(U=De(t,Ve,_1,"shafts.freezeAdd"),D=De(t,Ve,v1,"shafts.freezeMax"),G=De(t,Ve,k1,"shafts.freezeEnd")),Z=Q.map((g,v)=>({y:j[v],w:g.w,h:g.h})),t.disable(t.SCISSOR_TEST),t.disable(t.BLEND),t.clearColor(0,0,0,0),b.bind(),t.clear(t.COLOR_BUFFER_BIT),q.bind(),t.clear(t.COLOR_BUFFER_BIT),t.bindFramebuffer(t.FRAMEBUFFER,null),j},freezeAdd(Q,K,B){let j=Z[Q];!b||!U||!j||(b.bind(),t.enable(t.SCISSOR_TEST),t.scissor(0,j.y,j.w,j.h),t.enable(t.BLEND),t.blendFunc(t.ONE,t.ONE),t.useProgram(U.program),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,E.tex[0]),t.uniform1i(U.loc.u_src,0),t.uniform2i(U.loc.u_off,K,j.y+B),Be(t),q&&D&&(q.bind(),t.scissor(0,j.y,j.w,j.h),t.blendEquation(t.MAX),t.useProgram(D.program),t.uniform1i(D.loc.u_src,0),t.uniform2i(D.loc.u_off,K,j.y+B),Be(t),t.blendEquation(t.FUNC_ADD)),t.disable(t.BLEND),t.disable(t.SCISSOR_TEST),t.bindTexture(t.TEXTURE_2D,null),t.bindFramebuffer(t.FRAMEBUFFER,null))},freezeEnd(Q,K=.15,B=.6){if(!(!b||!P||!G||!q)){P.bind(),t.disable(t.BLEND),t.disable(t.SCISSOR_TEST),t.clearColor(0,0,0,0),t.clear(t.COLOR_BUFFER_BIT),t.useProgram(G.program),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,b.tex[0]),t.activeTexture(t.TEXTURE1),t.bindTexture(t.TEXTURE_2D,b.tex[1]),t.activeTexture(t.TEXTURE2),t.bindTexture(t.TEXTURE_2D,q.tex[0]),t.uniform1i(G.loc.u_sum,0),t.uniform1i(G.loc.u_cnt,1),t.uniform1i(G.loc.u_max,2),t.uniform2f(G.loc.u_range,K,Math.max(B,K+.001)),t.enable(t.SCISSOR_TEST);for(let j=0;j<Z.length;j++){let g=Z[j];t.scissor(0,g.y,g.w,g.h),t.uniform1f(G.loc.u_peak,Q?Math.min(1,Math.max(0,+Q[j]||0)):0),Be(t)}t.disable(t.SCISSOR_TEST),t.activeTexture(t.TEXTURE2),t.bindTexture(t.TEXTURE_2D,null),t.activeTexture(t.TEXTURE1),t.bindTexture(t.TEXTURE_2D,null),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,null),t.bindFramebuffer(t.FRAMEBUFFER,null)}},freezeRelease(){b&&(b.dispose(),b=null),q&&(q.dispose(),q=null),Z=[]},get frozenTexture(){return P?P.tex[0]:null},get frozenWidth(){return P?P.width:0},get frozenHeight(){return P?P.height:0},setQuality(Q){p=Q in po?Q:"high",z(h(po[p]))},get maskTexture(){return d.tex[0]},dispose(){d.dispose(),m.dispose(),x.dispose(),E.dispose(),P&&(P.dispose(),P=null),b&&(b.dispose(),b=null),q&&(q.dispose(),q=null),D&&t.deleteProgram(D.program),U&&t.deleteProgram(U.program),G&&t.deleteProgram(G.program),t.deleteProgram(_.program);for(let Q in w)for(let K of w[Q])t.deleteProgram(K.program)}}}var po,ds,M1,w1,g1,b1,_1,v1,k1,A1,T1,S1,E1,ze,Vl=Qe(()=>{Wn();ba();fe();po={high:512,med:216,low:125},ds=1,M1=.4,w1=`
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
}`,g1=`#version 300 es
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
}`,b1=(t,e)=>`#version 300 es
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
${w1}`:""}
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
}`;_1=`#version 300 es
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
}`,v1=`#version 300 es
precision highp float; precision highp int; precision highp sampler2D;
uniform sampler2D u_src;
uniform ivec2 u_off;
out vec4 o_color;
void main() {
  ivec2 t = ivec2(gl_FragCoord.xy) - u_off;
  ivec2 size = textureSize(u_src, 0);
  if (t.x < 0 || t.y < 0 || t.x >= size.x || t.y >= size.y) discard;
  o_color = texelFetch(u_src, t, 0);
}`,k1=`#version 300 es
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
}`,A1=2,T1=[.5,-.35],S1=[.35,.94],E1=[1,1,1],ze=(t,e)=>typeof t=="number"&&Number.isFinite(t)?t:e});function Kl(t,e,n){let r=n.depth||pn,a=n.width,s=n.height,o=Je(n.viewWidth||n.width-2,n.viewHeight||n.height-2),i=Math.min(1,o),l=Math.ceil((a+8)/8)*8,c=Math.ceil((s+8)/8)*8,f=[{...Er(t,e),filter:t.LINEAR}];if(e.floatTargets)try{let T=[{internalFormat:t.R11F_G11F_B10F,format:t.RGB,type:t.UNSIGNED_INT_10F_11F_11F_REV,filter:t.LINEAR}];_e(t,{width:4,height:4,attachments:T}).dispose(),f=T}catch{}let u=(T,F)=>_e(t,{width:T,height:F,attachments:f}),d=u(l/2,c/2),m=u(l/4,c/4),x=u(l/8,c/8),E=u(l/2,c/2),_=u(a,s),w=u(l/4,c/4),z=new Float32Array([2/l,2/c]),p=new Float32Array([4/l,4/c]),h=new Float32Array([8/l,8/c]),M=De(t,Ve,z1,"bloom.extract"),y=De(t,Ve,F1,"bloom.down"),S=De(t,Ve,L1,"bloom.downblur"),P=De(t,Ve,R1,"bloom.combine"),b=De(t,Ve,O1,"bloom.resolve"),q=De(t,Ve,I1,"bloom.glow"),D=new Float32Array([1/l,1/c,0,0]),U=new Float32Array(2),G={u_src:{tex:null,unit:0},u_srcTexel:null,u_spread:1,u_thr:new Float32Array(2),u_vsize:new Float32Array([l,c,0,0]),u_winN:0,u_win:new Float32Array(Yl*4)},Z=De(t,Ve,N1,"bloom.quant"),Q={internalFormat:t.R8,format:t.RED,type:t.UNSIGNED_BYTE,filter:t.NEAREST},K=null;try{K=[_e(t,{width:a,height:s,attachments:[f[0],Q]}),_e(t,{width:a,height:s,attachments:[f[0],Q]})]}catch{K=null}let B=0,j=NaN,g=NaN,v={u_src:{tex:_.tex[0],unit:0},u_prev:{tex:null,unit:1},u_shift:new Int32Array(2),u_q:new Float32Array(3),u_glow:{tex:w.tex[0],unit:2},u_glowP:D,u_glowAnchor:U,u_gAux:{tex:null,unit:3},u_dw:new Float32Array(4),u_gsd:0,u_clsAnchor:new Int32Array(Xe*2),u_clsZ:new Float32Array(Xe).fill(-10),u_clsWorld:0,u_clsSky:-1,u_clsCount:1},A=Math.round(r.behind*255)+.5,N={u_hdr:{tex:null,unit:0},u_gAux:{tex:null,unit:1},u_anchor:new Int32Array(2),u_p:new Float32Array(4),u_max:6},$={u_src:{tex:null,unit:0},u_srcTexel:z,u_spread:1,u_anchor:new Float32Array(2)},H={u_src:$.u_src,u_srcTexel:z,u_anchor:$.u_anchor,u_addGlow:0,u_glow:{tex:w.tex[0],unit:2},u_glowP:D,u_glowAnchor:U},X={u_l1:{tex:d.tex[0],unit:0},u_l2:{tex:m.tex[0],unit:1},u_l3:{tex:x.tex[0],unit:2},u_t1:z,u_t2:p,u_t3:h,u_w:new Float32Array(3)},nt=()=>(_.bind(),t.clearColor(0,0,0,0),t.clear(t.COLOR_BUFFER_BIT),t.bindFramebuffer(t.FRAMEBUFFER,null),_.tex[0]);return{render(T,F){let C=T.env||{},V=C.bloom||{};t.disable(t.BLEND),t.disable(t.DEPTH_TEST),t.disable(t.SCISSOR_TEST),t.disable(t.CULL_FACE),t.disable(t.STENCIL_TEST),t.colorMask(!0,!0,!0,!0);let st=kn(V.intensity,1.6);if(V.enabled===!1||st<=0||!F||!T.gAux)return nt();let At=T.camera,Rt=At?Math.floor(At.x):0,Bt=At?Math.floor(At.y):0,Dt=((Rt-1)%8+8)%8,Et=((Bt-1)%8+8)%8;N.u_hdr.tex=F,N.u_gAux.tex=T.gAux,N.u_anchor[0]=Dt,N.u_anchor[1]=Et,N.u_p[0]=kn(V.threshold,.95),N.u_p[1]=1/Math.max(.001,kn(V.knee,.5)),N.u_p[2]=Math.max(0,kn(V.emissive,.8)),N.u_p[3]=Math.max(0,kn(V.sky,.1)),N.u_max=Math.max(.1,kn(V.max,6)),d.bind(),M.use(),M.set(N),Be(t),t.activeTexture(t.TEXTURE1),t.bindTexture(t.TEXTURE_2D,null);let et=Math.max(0,kn(V.halo,.1));$.u_src.tex=d.tex[0],$.u_srcTexel=z,m.bind(),y.use(),y.set($),Be(t),$.u_src.tex=m.tex[0],$.u_srcTexel=p,$.u_spread=Math.min(40,Math.max(8*i,kn(V.radius,10*o)))/22,x.bind(),S.use(),S.set($),Be(t);let Ot=V.glow||P1,rt=Math.max(0,kn(Ot.gain,1.8))*st;if(D[2]=rt,U[0]=Dt,U[1]=Et,rt>0){G.u_src.tex=m.tex[0],G.u_srcTexel=p,G.u_spread=Math.min(40,Math.max(6*i,kn(Ot.radius,8*o)))/11.2,G.u_thr[0]=Math.max(0,kn(Ot.threshold,.02)),G.u_thr[1]=1/Math.max(.001,kn(Ot.knee,.04)),G.u_vsize[2]=Dt,G.u_vsize[3]=Et;let vt=0,Gt=Ot.points===!1?null:T.lights,wt=Math.max(4,kn(Ot.window,10*o)),Ht=T.pointRampFrame===T.frame;if(Gt)for(let Y=0;Y<Gt.length&&vt<Yl;Y++){let ct=Gt[Y];if(ct.kind!==1||ct.soft||!(ct.intensity>0)||ct.x<-48||ct.y<-48||ct.x>a+48||ct.y>s+48)continue;let ht=vt*4,lt=Math.min(2.5,Math.max(.5,ct.radius/96));G.u_win[ht]=ct.x,G.u_win[ht+1]=ct.y,G.u_win[ht+2]=wt*lt,G.u_win[ht+3]=Math.min(1,ct.intensity)*(Ht&&typeof ct.ramp=="number"?ct.ramp:1),vt++}G.u_winN=vt,Gt&&vt===0?D[2]=0:(w.bind(),q.use(),q.set(G),Be(t))}let Lt=Math.max(0,kn(V.tight,1.4));X.u_w[0]=st*Lt*.6,X.u_w[1]=st*Lt*.9,X.u_w[2]=st*et*D1,E.bind(),P.use(),P.set(X),Be(t),t.activeTexture(t.TEXTURE2),t.bindTexture(t.TEXTURE_2D,null),t.activeTexture(t.TEXTURE1),t.bindTexture(t.TEXTURE_2D,null);let zt=Math.max(0,kn(V.quant,.05));if($.u_src.tex=E.tex[0],$.u_srcTexel=z,$.u_anchor[0]=Dt,$.u_anchor[1]=Et,H.u_addGlow=zt>0&&K?0:1,_.bind(),b.use(),b.set(H),Be(t),t.activeTexture(t.TEXTURE2),t.bindTexture(t.TEXTURE_2D,null),T.bloomQuantized=!1,zt>0&&K){let vt=K[B],Gt=K[1-B],wt=Rt-j,Ht=Bt-g,Y=!(Math.abs(wt)<=64&&Math.abs(Ht)<=64);v.u_prev.tex=Gt.tex[1],v.u_shift[0]=Y?1e4:wt,v.u_shift[1]=Y?0:Ht,v.u_q[0]=zt,v.u_q[1]=Math.min(.45,Math.max(0,kn(V.hyst,.2))),v.u_q[2]=kn(V.half,0)>0?1:0;let ct=T.cls;return v.u_gAux.tex=T.gAux,v.u_dw[0]=ct?Math.min(1,Math.max(0,kn(V.ditherFar,0))):0,v.u_dw[1]=ct?Math.min(1,Math.max(0,kn(V.dither,0))):0,v.u_dw[2]=ct&&D[2]>0?Math.max(0,kn(Ot.step,0)):0,v.u_dw[3]=A,v.u_gsd=Math.min(1,Math.max(0,kn(Ot.stepDither,0))),ct&&(v.u_clsAnchor=ct.anchor,v.u_clsZ=ct.z,v.u_clsWorld=ct.world,v.u_clsSky=ct.sky,v.u_clsCount=ct.count),vt.bind(),Z.use(),Z.set(v),Be(t),j=Rt,g=Bt,B=1-B,T.bloomQuantized=!0,t.activeTexture(t.TEXTURE3),t.bindTexture(t.TEXTURE_2D,null),t.activeTexture(t.TEXTURE2),t.bindTexture(t.TEXTURE_2D,null),t.activeTexture(t.TEXTURE1),t.bindTexture(t.TEXTURE_2D,null),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,null),t.bindFramebuffer(t.FRAMEBUFFER,null),vt.tex[0]}return t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,null),t.bindFramebuffer(t.FRAMEBUFFER,null),_.tex[0]},resetHistory(){j=NaN,g=NaN},dispose(){for(let T of[d,m,x,w,E,_])T.dispose();if(K)for(let T of K)T.dispose();for(let T of[M,y,S,P,b,Z,q])t.deleteProgram(T.program)}}}var ja,z1,F1,L1,R1,Yl,I1,nu,O1,N1,D1,P1,kn,Zl=Qe(()=>{Wn();Fr();Ca();cn();fe();ja=`#version 300 es
precision highp float; precision highp int; precision highp sampler2D;
`,z1=ja+`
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
}`,F1=ja+`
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
}`,L1=ja+`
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
}`,R1=ja+`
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
}`,Yl=6,I1=ja+`#define GLOW_LIGHTS ${Yl}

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
}`,nu=`
uniform sampler2D u_glow;    // wide glow, quarter res (world-anchored like the pyramid)
uniform vec4 u_glowP;        // xy = 1 / virtual full-res size, z = gain (0 = off)
uniform vec2 u_glowAnchor;
vec3 glowAt() {
  if (u_glowP.z <= 0.0) return vec3(0.0);
  vec2 uv = (gl_FragCoord.xy + u_glowAnchor) * u_glowP.xy, h = u_glowP.xy * 2.0;
  return 0.25 * u_glowP.z * (textureLod(u_glow, uv + vec2(-h.x, -h.y), 0.0).rgb + textureLod(u_glow, uv + vec2(h.x, -h.y), 0.0).rgb
                           + textureLod(u_glow, uv + vec2(-h.x, h.y), 0.0).rgb + textureLod(u_glow, uv + vec2(h.x, h.y), 0.0).rgb);
}`,O1=ja+`
uniform sampler2D u_src;
uniform vec2 u_srcTexel;
uniform vec2 u_anchor;
uniform float u_addGlow;     // 1: no quantise pass follows \u2014 the smooth glow is added here
${nu}
out vec4 o_color;
void main() {
  vec3 c = textureLod(u_src, (gl_FragCoord.xy + u_anchor) * 0.5 * u_srcTexel, 0.0).rgb;
  if (u_addGlow > 0.5) c += glowAt();
  o_color = vec4(c, 1.0);
}`,N1=ja+`
${ya}
${ra}
uniform sampler2D u_src;     // smooth glow, BUF size
uniform sampler2D u_prev;    // r = level chosen last frame (0, 1, 2 \u2192 0, 85, 170 / 255)
uniform sampler2D u_gAux;    // r = z byte: which layer the pixel belongs to
uniform ivec2 u_clsAnchor[MAX_CLS];   // per scroll class: dither anchor (the grade pass's)
uniform ivec2 u_shift;       // previous buffer px = this px + shift (camera travel); x > 9000: no history
uniform vec3 u_q;            // x quantum (linear), y hysteresis (share of a level), z = 1: a half level below the first
uniform vec4 u_dw;           // dither width of a level edge (share of a level): x behind the play plane, y on it;
                             // z = step of the smooth glow behind the play plane (linear; 0 = smooth); w = z byte above which a pixel is behind
uniform float u_gsd;         // dither between two steps of the point lights' glow (0 = flat steps, 1 = a full ordered gradient)
${nu}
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
}`,D1=3.5;P1=Object.freeze({}),kn=(t,e)=>typeof t=="number"&&Number.isFinite(t)?t:e});var yu={};hd(yu,{AMBIENT_CEILING:()=>uu,BLOOM_LAND:()=>mu,BLOOM_LAND_GAIN:()=>pu,DEBUG_VIEW_NAMES:()=>cu,DEFAULT_HEIGHT:()=>su,DEFAULT_WIDTH:()=>iu,GI_GUARD_DEFAULT:()=>lu,LIGHT_ENV_FIELDS:()=>gf,LIGHT_PASS_SLOTS:()=>fu,PAD:()=>ka,RIM_PLANE:()=>ms,RIM_SOLID:()=>hu,captureToDataURL:()=>xu,createRenderer:()=>$1,createResolvedEnv:()=>du,getLightPass:()=>B1,registerLightPass:()=>U1,resolveEnv:()=>ps});function U1(t,e){if(!(t in xs))throw new Error(`registerLightPass: unknown slot "${t}" (${fu.join(", ")})`);xs[t]=e}function du(){let t=e=>new Float32Array(e);return{camF:new Float64Array(2),camI:new Int32Array(2),time:t(1),skyTop:t(3),skyBottom:t(3),skyGlowColor:t(3),skyGlow:t(3),ambNear:t(3),ambFar:t(3),sunColor:t(3),sun:t(4),gi:t(4),light:t(4),fogNear:t(3),fogFar:t(3),fog:t(4),fog2:t(4),shaft:t(3),gain:t(2),lightGain:.35,grade:t(8),tint:t(3),opts:t(4),palette:null,paletteB:null,dark:0,darkFar:0,darkNow:0,darkT:0,darkEnv:null,farAmbNear:t(3),farAmbFar:t(3),farSun:t(3),frame:t(4),shaftCol:t(4),shaftQ:t(4),far:t(4),far2:t(4),misc:t(4),matK:t(4),warm:t(4),pt:t(4),ptT:t(3),ptV:t(3),ptOpt:t(4),ptN:t(2),ptTint:t(3),ptColor:t(4),ptNear:t(3),ptQ:t(4),spark:t(4),pool:t(4),ptDith:t(4),ptBreath:t(2),glowL:t(2),ptW:t(4),poolQ:t(4),ptArrive:-1,actor:t(4),toe:t(4),area:t(4*ga),areaCount:0,areaCol:t(4*ga),areaK:t(4*ga),areaLv:t(3),rim:t(4),rimCol:t(4),rimK:t(4),rimP:t(4),playExt:Int32Array.of(-Aa,-Aa,Aa,Aa),fogL:t(12),fogLK:t(12),post:t(4),land:t(4),cls:null,skyGlowPar:0,skyGlowParY:0,giFar:t(4),frz:t(4),frzBand:t(4*Xe),frzOverlay:!1,frzBeam:t(13),frzTex:null,ctx:null,darkMap:{on:!1,cols:0,rows:0,data:null,x:0,y:0,tile:8,mean:1,version:0},darkU:t(4),giSkyL:t(3),ambNear0:t(3),ambFar0:t(3),sunColor0:t(3),skyLv:t(4),skyRamp:t(12),toe2:t(4),ambL:t(12)}}function ps(t,e,n,r,a){let s=Je(r,a),o=t.sky||Ee,i=o.glow||Ee;On(e.skyTop,o.top,.03,.03,.03),On(e.skyBottom,o.bottom,.05,.05,.05),On(e.skyGlowColor,i.color,0,0,0),e.skyGlow[0]=dt(i.x,.5),e.skyGlow[1]=dt(i.y,.1),e.skyGlow[2]=dt(i.radius,.6);let l=t.ambient||Ee;On(e.ambNear,l.near,.3,.3,.3),On(e.ambFar,l.far,.4,.4,.4);let c=t.sun||Ee,f=c.enabled===!1?0:dt(c.intensity,t.sun?1:.6);On(e.sunColor,c.color,1,1,1),e.sunColor[0]*=f,e.sunColor[1]*=f,e.sunColor[2]*=f;let u=.35,d=.94;c.dir&&c.dir.length>=2&&(u=+c.dir[0]||0,d=+c.dir[1]||0);let m=Math.sqrt(u*u+d*d);m<1e-6?(u=0,d=1):(u/=m,d/=m),e.sun[0]=-u,e.sun[1]=-d,e.sun[2]=dt(c.wrap,.6),e.sun[3]=Math.min(1,Math.max(0,dt(c.face,1)));let x=t.gi||Ee;e.gi[0]=dt(x.intensity,1),e.gi[1]=dt(x.depthFalloff,2),e.gi[2]=dt(x.normal,.7),e.gi[3]=dt(x.dirSign,1),e.gain[0]=dt(x.emissiveGain,1),e.gain[1]=dt(x.bgGain,.3)*e.gain[0],e.lightGain=dt(x.lightGain,.35);let E=t.grade||Ee;e.light[0]=dt(t.fgLight,.1),e.light[1]=dt(t.emissiveGain,.5),e.light[2]=dt(E.bands,0),e.light[3]=dt(o.gain,1);let _=t.fog||Ee;On(e.fogNear,_.near,.21,.21,.21),On(e.fogFar,_.far,.52,.52,.52),e.fog[0]=t.fog?dt(_.density,.825):0,e.fog[1]=dt(_.start,.46),e.fog[2]=dt(_.heightFalloff,0),e.fog[3]=dt(_.mist,0),e.fog2[0]=dt(_.baseY,NaN),e.fog2[1]=1/Math.max(1,dt(_.heightRange,a)),e.fog2[2]=1/Math.max(4,dt(_.mistScale,90*s)),e.fog2[3]=Hr(t,dt(_.mistSpeed,6*s));let w=t.shafts||Ee;e.shaft[0]=dt(w.zNear,.5),e.shaft[1]=Math.max(dt(w.zFar,.95),e.shaft[0]+.01),e.shaft[2]=w.enabled===!1||w.enabled===void 0&&!t.shafts?0:dt(w.gain,1),e.frzOverlay=w.overlay==="far";let z=t.bloom||Ee;e.grade[0]=dt(E.exposure,1),e.grade[1]=dt(E.contrast,1),e.grade[2]=dt(E.saturation,1),e.grade[3]=Math.min(1,Math.max(0,dt(E.dither,.03)));let p=t.dof;if(p&&typeof p=="object"&&p.enabled!==!1){let rt=Math.max(.005,dt(p.range,(pn.playMax-pn.playMin)*.5+.02));e.grade[4]=dt(p.focus,(pn.playMin+pn.playMax)*.5),e.grade[5]=rt,e.grade[6]=Math.min(1,Math.max(0,dt(p.strength,.6))),e.grade[7]=1/rt}else e.grade[4]=0,e.grade[5]=0,e.grade[6]=0,e.grade[7]=0;On(e.tint,E.tint,1,1,1),e.palette=t.palette??null,e.paletteB=t.paletteB??null,e.opts[0]=Math.min(1,Math.max(0,dt(E.shoulder,.6))),e.opts[1]=e.paletteB!==null?Math.min(1,Math.max(0,dt(t.paletteMix,0))):0,e.opts[2]=0,e.opts[3]=z.enabled===!1?0:dt(z.gain,1),n&&(e.ctx=n,n.cls=e.cls);let h=t.well;if(e.skyGlowPar=0,e.skyGlowParY=0,h&&typeof h.x=="number"){let rt=dt(h.parallax,.25);e.cls&&e.cls.far>=0?(e.skyGlow[0]=h.x/r,e.skyGlowPar=rt,typeof h.y=="number"&&(e.skyGlow[1]+=h.y/a,e.skyGlowParY=rt)):(e.skyGlow[0]=(h.x-Math.floor(e.camF[0]*rt))/r,typeof h.y=="number"&&(e.skyGlow[1]=(h.y-Math.floor(e.camF[1]*rt))/a))}let M=e.darkMap,y=!!(M&&M.on&&M.data),S=Math.min(1,Math.max(0,dt(t.dark,0)*Math.max(0,dt(t.darkGain,1)))),P=y?S*M.mean:S,b=1-P;e.dark=S;let q=S;if(typeof t.darkFar=="number"){let rt=Math.min(1,Math.max(0,t.darkFar*Math.max(0,dt(t.darkFarGain,1)))),Lt=e.time[0],zt=Lt-e.darkT;e.darkEnv!==t||!(zt>=0)||zt>1?e.darkNow=rt:zt>0&&(e.darkNow+=(rt-e.darkNow)*(1-Math.exp(-zt*Math.max(0,dt(t.darkFarRate,3.5)))),Math.abs(rt-e.darkNow)<.002&&(e.darkNow=rt)),e.darkT=Lt,e.darkEnv=t,q=Math.round(e.darkNow*500)/500}e.darkFar=q;let D=1-q,U=Math.min(1,Math.max(0,dt(t.darkAmbient,.6))),G=1-U*P;n&&(n.skyScale=b),e.darkU[0]=S,e.darkU[1]=U,e.darkU[2]=b,e.darkU[3]=y?1:0,On(e.giSkyL,x.sky,0,0,0),e.giSkyL[0]*=b,e.giSkyL[1]*=b,e.giSkyL[2]*=b;for(let rt=0;rt<3;rt++)e.ambNear0[rt]=e.ambNear[rt],e.ambFar0[rt]=e.ambFar[rt],e.sunColor0[rt]=e.sunColor[rt],e.farAmbNear[rt]=e.ambNear[rt]*D,e.farAmbFar[rt]=e.ambFar[rt]*D,e.farSun[rt]=e.sunColor[rt]*D,e.ambNear[rt]*=G,e.ambFar[rt]*=G,e.sunColor[rt]*=b,e.fogNear[rt]*=D,e.fogFar[rt]*=D;e.shaft[2]*=D,e.light[3]*=D;let Z=Math.max(0,dt(x.far,q1))*D*e.gi[0];On(e.giFar,x.sky,0,0,0),e.giFar[0]*=Z,e.giFar[1]*=Z,e.giFar[2]*=Z,e.giFar[3]=e.cls&&e.cls.far>=0?1:0;let Q=t.frame&&(t.frame.length>=3?t.frame:t.frame.color);Q&&Q.length>=3?(On(e.frame,Q,0,0,0),e.frame[3]=Math.min(.5,Math.max(.01,dt(t.frame.length>=3?void 0:t.frame.z,e.frameZ0??pn.frameZ)))):e.frame[3]=0;let K=w.streak||Ee,B=dt(w.intensity,.75)*.4;On(e.shaftCol,w.color,1,1,1),e.shaftCol[0]*=B,e.shaftCol[1]*=B,e.shaftCol[2]*=B,e.shaftCol[3]=Math.min(1,Math.max(0,dt(K.contrast,.26)));let j=c.farWellRange||Ee;e.shaftQ[0]=Math.max(0,Math.round(dt(w.levels,3))),e.shaftQ[1]=Math.max(.001,dt(w.levelTop,.9)),e.shaftQ[2]=dt(j[0],.05),e.shaftQ[3]=Math.max(dt(j[1],.35),e.shaftQ[2]+.001);let g=!!(t.shafts&&typeof t.shafts=="object"&&t.shafts.enabled!==!1);e.far[0]=g?Math.min(1,Math.max(0,dt(c.farWell,0))):0,!g&&dt(c.farWell,0)>0&&!ru&&(ru=!0,console.warn("[renderer] env.sun.farWell needs env.shafts (the well is the shaft haze): ignored, the far layers take the key everywhere. Light far planes without visible haze: shafts.intensity 0; shade part of a band: sun.farShadow + castKeyShade / paintKeyShade.")),e.far[1]=Math.max(.05,dt(t.litClamp,.7)),e.far[2]=Math.max(0,dt(_.mistFps,10)),e.far[3]=Math.min(1,Math.max(0,dt(_.form,0)));let v=c.farShadow;e.far2[0]=v==null||v===!1?0:1,e.far2[1]=Math.min(1,Math.max(0,typeof v=="number"?v:.15)),e.far2[2]=Math.min(1,Math.max(0,dt((t.ambient||Ee).form,0))),e.far2[3]=Math.min(1,Math.max(0,dt(_.hue,0))),e.misc[0]=Math.max(0,dt(w.sky,1)),e.misc[1]=Math.min(.5,Math.max(0,dt((t.lights||Ee).penumbra,0))),e.misc[2]=Math.min(1,Math.max(0,dt(c.farShadowAir,1))),e.misc[3]=Math.min(1,Math.max(0,dt(_.keepShade,0)));let A=t.occlusion||Ee,N=t.bloom||Ee;e.matK[1]=Math.min(1,Math.max(0,dt(A.fill,.6))),e.matK[2]=Math.min(1,Math.max(0,dt(A.key,.3))),e.matK[3]=N.enabled!==!1?Math.max(.05,dt(N.threshold,.95))*.98:0;let $=t.warmCap;if($&&typeof $=="object"){let rt=$.ratio||Ee;e.warm[0]=Math.max(.05,dt($.clamp,.45)),e.warm[1]=Math.min(1,Math.max(.1,dt($.knee,.6))),e.warm[2]=dt(rt[0],1.15),e.warm[3]=dt(rt[1],1.6)}else e.warm[0]=1,e.warm[1]=1,e.warm[2]=0,e.warm[3]=0;let H=t.lights||Ee,X=H.steps||Ee;e.pt[0]=H.enabled===!1?0:Math.max(0,dt(H.k,3)),e.pt[1]=Math.max(.01,dt(H.falloff,.55)),e.pt[2]=Math.max(.1,dt(H.cutoff,2)),e.pt[3]=Math.min(16,Math.max(0,Math.round(dt(H.budget,0))));for(let rt=0;rt<3;rt++){let Lt=X[rt];e.ptT[rt]=Lt?dt(Lt[0],au[rt]):au[rt],e.ptV[rt]=Lt?dt(Lt[1],ou[rt]):ou[rt]}e.ptOpt[0]=Math.min(1,Math.max(0,dt(H.shadowMin,0))),e.ptOpt[1]=Math.max(.5,dt(H.soak,28*s)),e.ptOpt[2]=Math.max(.25,dt(H.shadow,6*s)),e.ptOpt[3]=Math.max(0,dt(H.free,3*s)),e.ptN[0]=dt(H.normal,.3),e.ptN[1]=Math.max(1,dt(H.stride,2)),On(e.ptTint,H.tint,1,1,1),H.color&&H.color.length>=3?(On(e.ptColor,H.color,1,1,1),e.ptColor[3]=1):e.ptColor[3]=0,On(e.ptNear,H.tintNear,1,1,1);let nt=H.spark||Ee;if(e.ptQ[0]=Math.round(dt(H.levels,0)),e.ptQ[1]=Math.min(.95,Math.max(.05,dt(H.fade,.4))),e.ptQ[2]=Math.min(1,Math.max(0,dt(nt.self,.2))),e.ptQ[3]=0,e.spark[0]=e.pt[0]>0&&nt.enabled!==!1?Math.max(0,dt(nt.k,.5)):0,e.spark[1]=Math.max(.2,dt(nt.reach,1.5)),e.spark[2]=Math.min(1,Math.max(0,dt(nt.lit,.12))),e.spark[3]=0,t.actorLight&&t.actorLight.length>=3?(On(e.actor,t.actorLight,0,0,0),e.actor[3]=1):e.actor[3]=0,t.toe&&t.toe.length>=3){let rt=dt(t.toe[3],0);On(e.toe,t.toe,0,0,0),e.toe[3]=rt>0?1+Math.max(1.5,rt):1}else e.toe[3]=0;let T=H.pool||Ee,F=Math.min(1,Math.max(0,(S-.05)/.25));e.pool[0]=e.pt[0]>0&&T.enabled!==!1?Math.max(0,dt(T.k,2.2))*(y?F>0?1:0:F*F*(3-2*F)):0,e.pool[1]=Math.max(.2,dt(T.reach,1.8)),e.pool[2]=Math.max(0,dt(T.min,.2)),e.pool[3]=T.own===!1?0:1,e.ptDith[0]=Math.min(1,Math.max(0,dt(H.dither,.02))),e.ptDith[1]=Math.max(0,Math.round(dt(nt.levels,3))),e.ptDith[2]=Math.min(1,Math.max(0,dt(nt.dither,.1))),e.ptDith[3]=0;let C=H.glow||Ee;e.glowL[0]=e.pt[0]>0?Math.max(0,dt(C.k,1)):0,e.glowL[1]=Math.max(.1,dt(C.reach,.6)),e.ptW[0]=Math.min(1,Math.max(0,dt(H.wobble,.4))),e.ptW[1]=Math.min(1,Math.max(0,dt(nt.wobble,.35))),e.ptW[2]=Math.min(2,dt(T.normal,.55)),e.ptW[3]=1/Math.max(2,dt(H.wobbleScale,9*s)),e.poolQ[0]=Math.max(0,Math.round(dt(T.levels,0))),e.poolQ[1]=Math.min(1,Math.max(0,dt(T.dither,0))),e.poolQ[2]=Math.min(1,Math.max(0,dt(T.wobble,e.ptW[0]))),e.poolQ[3]=0,e.ptArrive=dt(H.arrive,-1),e.ptBreath[0]=Math.min(.1,Math.max(0,dt(H.breath,.02))),e.ptBreath[1]=e.ptBreath[0]>0?6.2831853*Math.floor(e.time[0]*10)/(10*Math.max(.5,ho(t,dt(H.breathPeriod,4.2)))):0;let V=i.ramp;if(e.skyLv[0]=e.cls&&e.cls.far>=0?Math.min(4,Math.max(0,Math.round(dt(i.levels,o.glow?3:0)))):0,e.skyLv[1]=Math.min(1,Math.max(0,dt(i.dither,.2))),e.skyLv[2]=Math.max(0,dt(i.radiusY,0)),e.skyLv[3]=V&&V.length>=e.skyLv[0]&&e.skyLv[0]>0?1:0,e.skyLv[3]>0)for(let rt=0;rt<4&&rt<V.length;rt++){let Lt=V[rt]||Ee;e.skyRamp[rt*3]=dt(Lt[0],0),e.skyRamp[rt*3+1]=dt(Lt[1],0),e.skyRamp[rt*3+2]=dt(Lt[2],0)}let st=t.toeAlbedo;e.toe2[0]=st&&st.length>=2?Math.min(.9,Math.max(0,dt(st[0],0))):0,e.toe2[1]=st&&st.length>=2?1/Math.max(1e-4,dt(st[1],.05)):0,e.toe2[2]=Math.max(0,dt(_.emissiveCut,0)),e.toe2[3]=st?Math.min(0,Math.max(-1,dt(st[2],-1))):-1;for(let rt=0;rt<3;rt++){let Lt=rt===0?l.bg1:rt===1?l.bg2:l.bg3,zt=rt*4;Lt&&Lt.length>=3?(e.ambL[zt]=dt(Lt[0],0)*D,e.ambL[zt+1]=dt(Lt[1],0)*D,e.ambL[zt+2]=dt(Lt[2],0)*D,e.ambL[zt+3]=1):e.ambL[zt+3]=0}let At=t.areaGlow||Ee,Rt=At.enabled===!1?null:t.areas,Bt=Math.max(0,dt(At.gain,1)),Dt=0;if(Rt&&Rt.length&&Bt>0){let rt=At.color&&At.color.length>=3?At.color:j1,Lt=dt(At.spread,1),zt=Math.min(1,Math.max(0,dt(At.wobble,.25)));for(let Gt=0;Gt<Rt.length&&Dt<ga;Gt++){let wt=Rt[Gt];if(!wt||typeof wt.x!="number"||typeof wt.y!="number")continue;let Ht=typeof wt.level=="number"?Math.round(Math.min(1,Math.max(0,wt.level))*8)/8:1;if(!(Ht>0))continue;let Y=Dt*4,ct=(wt.shape??At.shape)==="pool";e.area[Y]=wt.x,e.area[Y+1]=wt.y,ct?(e.area[Y+2]=Math.max(4,dt(wt.w,80*s)*.5*Lt),e.area[Y+3]=Math.max(4,dt(wt.h,dt(wt.w,80*s))*.5)):(e.area[Y+2]=Math.max(4,dt(wt.w,40*s)*.5*Lt),e.area[Y+3]=Math.max(8,dt(wt.h,dt(At.height,110*s))));let ht=wt.color&&wt.color.length>=3?wt.color:rt,lt=Bt*D*Math.max(0,dt(wt.gain,1))*Ht;e.areaCol[Y]=ht[0],e.areaCol[Y+1]=ht[1],e.areaCol[Y+2]=ht[2],e.areaCol[Y]*=lt,e.areaCol[Y+1]*=lt,e.areaCol[Y+2]*=lt,e.areaCol[Y+3]=Math.min(1,Math.max(0,dt(wt.onMaterial,dt(At.onMaterial,0)))),e.areaK[Y]=ct?1:0,e.areaK[Y+1]=Math.min(1,Math.max(0,dt(wt.falloff,dt(At.falloff,1)))),e.areaK[Y+2]=ct?zt:0,e.areaK[Y+3]=s===1?0:1/(9*s),Dt++}let vt=At.levels||Ee;e.areaLv[0]=dt(vt[0],1),e.areaLv[1]=dt(vt[1],.55),e.areaLv[2]=dt(vt[2],.25)}e.areaCount=Dt;let Et=t.rim,et=Et&&typeof Et=="object"&&Et.enabled!==!1?Math.max(0,dt(Et.gain,1)):0;if(et>0||Et&&(dt(Et.emissive,0)>0||dt(Et.glow,0)>0)&&Et.enabled!==!1){let rt=u,Lt=d;Et.dir&&Et.dir.length>=2&&(+Et.dir[0]||+Et.dir[1])&&(rt=+Et.dir[0]||0,Lt=+Et.dir[1]||0);let zt=Math.max(Math.abs(rt),Math.abs(Lt),1e-6);e.rim[0]=0-Math.round(rt/zt),e.rim[1]=0-Math.round(Lt/zt),e.rim[2]=Math.min(4,Math.max(1,Math.round(dt(Et.width,1)))),e.rim[3]=Et.fg===!1?0:Et.fg==="all"?2:1;let vt=Et.plane===!0;if(vt){let Ht=Math.hypot(rt,Lt)||1,Y=Math.min(4,Math.max(1,dt(Et.width,ms.width))),ct=Math.round(Y*Math.abs(rt)/Ht),ht=Math.round(Y*Math.abs(Lt)/Ht);e.rimP[0]=rt>0?0-ct:ct,e.rimP[1]=Lt>0?0-ht:ht,e.rimP[2]=Math.min(24,Math.max(1,Math.round(dt(Et.minThick,ms.minThick*s)))),e.rimP[3]=0,e.rim[3]=Et.fg===!0?1:Et.fg==="all"?2:0}else e.rimP[0]=0,e.rimP[1]=0,e.rimP[2]=0,e.rimP[3]=0;let Gt=Et.color&&Et.color.length>=3?Et.color:c.color&&c.color.length>=3?c.color:X1;e.rimCol[0]=Gt[0]*et*D,e.rimCol[1]=Gt[1]*et*D,e.rimCol[2]=Gt[2]*et*D,e.rimCol[3]=1,e.rimK[0]=Math.max(0,dt(Et.emissive,0)),e.rimK[1]=Math.max(0,dt(Et.glow,0));let wt=vt||Et.line===!0||Et.line!==!1&&(Et.solid!==void 0||Et.bloom!==void 0);e.rimK[2]=wt?1+Math.min(1,Math.max(0,dt(Et.solid,vt?ms.solid:hu))):0,e.rimK[3]=wt&&Et.bloom!==!0&&z.enabled!==!1?Math.max(.05,dt(z.threshold,.95))*.98:0}else e.rimCol[0]=0,e.rimCol[1]=0,e.rimCol[2]=0,e.rimCol[3]=0,e.rimK[0]=0,e.rimK[1]=0,e.rimK[2]=0,e.rimK[3]=0,e.rimP[2]=0;let Ot=_.layers||Ee;for(let rt=0;rt<3;rt++){let Lt=rt===0?Ot.bg1:rt===1?Ot.bg2:Ot.bg3,zt=rt*4,vt=Lt&&Lt.color;vt&&vt.length>=3?(e.fogL[zt]=dt(vt[0],0)*D,e.fogL[zt+1]=dt(vt[1],0)*D,e.fogL[zt+2]=dt(vt[2],0)*D,e.fogL[zt+3]=1):e.fogL[zt+3]=0,Lt&&typeof Lt.amount=="number"?(e.fogLK[zt]=2,e.fogLK[zt+1]=Math.min(1,Math.max(0,Lt.amount))):Lt&&typeof Lt.density=="number"?(e.fogLK[zt]=1,e.fogLK[zt+1]=Math.max(0,Lt.density)):(e.fogLK[zt]=0,e.fogLK[zt+1]=0)}e.post[0]=Math.max(0,dt(z.quant,.05)),e.post[1]=Math.min(1,Math.max(0,dt(E.ditherFar,0))),e.land[0]=Math.min(1,Math.max(0,dt(z.land,mu))),e.land[1]=Math.max(0,dt(z.landGain,pu)),e.land[2]=Math.max(0,dt(z.landMax,1.5))}function $1(t,e={}){let n=Math.max(16,Math.round(e.width??iu)),r=Math.max(16,Math.round(e.height??su)),a=n+2*ka,s=r+2*ka,o=e.depth,i=o?typeof o.glsl=="string"&&o.Z?o:Uo(o):pn,l=Object.freeze({width:a,height:s,depth:i,viewWidth:n,viewHeight:r,pad:ka}),c=I=>Number.isInteger(I)?I.toFixed(1):String(I),f=`${i.glsl}#define VIEW_W ${c(n)}
#define VIEW_H ${c(r)}
#define VIEW_HALF vec2(${c(n/2)}, ${c(r/2)})
`,u=e.letterbox??[.027,.031,.039],d=new Float32Array([u[0],u[1],u[2],1]),m=e.autoResize!==!1,x=e.subpixel!==!1,E=!!e.debugGL,_=e.nopasses,w=_===!0||_==="1"||_==="true"||_==="all",z=new Set(Array.isArray(_)?_.map(String):typeof _=="string"&&!w?_.split(",").map(I=>I.trim()):[]),p=I=>!(w||z.has(I)),h,M,y=new as;y.defaultZ=i.Z.ACTOR;let S=new ri,P=new ai(n,r),b,q,D,U,G,Z,Q,K,B=null,j=e.passes||{},g=I=>({name:I,factory:j[I]===!1||j[I]===null?null:j[I]||xs[I],pass:null,failed:!1,white:C1[I]}),v={sun:g("sun"),gi:g("gi"),shafts:g("shafts"),bloom:g("bloom")},A=du();A.frameZ0=i.frameZ;let N=Ee,$=[],H=e.quality??"high",X=new Float64Array(4),nt=0,T=1,F=2,C=3,V=!1,st=!1,At=!1,Rt=e.profile!==!1,Bt=performance.now(),Dt=e.scale??0,Et=0,et=0,Ot=new Float32Array(2),rt=Math.max(0,Math.min(128,(e.guard??lu)|0)),Lt=null,zt=new Set,vt,Gt=[],wt=[],Ht=Math.round((i.playMax+.02)*255),Y=new Set,ct={layer:null,zb:0};function ht(I,W){let it=256,yt=-1;for(let Pt=0;Pt<wt.length;Pt++){let jt=wt[Pt],me=Math.floor(I-jt.x),ee=Math.floor(W-jt.y);if(me<0||ee<0||me>=jt.width||ee>=jt.height)continue;let bt=(ee*jt.width+me)*4,ge=jt.aux[bt];ge===0||ge>Ht||ge>=it||(it=ge,yt=jt.albedo[bt+3],ct.layer=jt,ct.zb=ge)}return yt}let lt=0;function at(){let I=0,W=0,it=-1;if(wt.length===0){re.lightsInSolid=0;return}for(let yt=0;yt<xe;yt++){let Pt=Jt[yt];!(Pt.intensity>0)||!(Pt.radius>0)||ht(Pt.x,Pt.y)<128||(I++,it<0&&(it=yt),W=Math.imul(W^yt+1,16777619),W=Math.imul(W^Math.round(Pt.x),16777619),W=Math.imul(W^Math.round(Pt.y),16777619))}re.lightsInSolid=I,I>0&&W!==lt&&Y.size<64&&ut(it),lt=W}function ut(I){let W=[],it=0;for(let yt=I;yt<xe;yt++){let Pt=Jt[yt];if(!(Pt.intensity>0)||!(Pt.radius>0))continue;let jt=ht(Pt.x,Pt.y);if(jt<128)continue;let me=Pt.name||`${Pt.kind}@${Math.round(Pt.x)},${Math.round(Pt.y)}`;Y.has(me)||(Y.add(me),it++,W.length<4&&W.push(`${Pt.name?`"${Pt.name}"`:`#${yt}`} (${["plain","point","spark","glow"][Pt.kind]||"plain"} at ${Math.round(Pt.x)},${Math.round(Pt.y)}: layer "${ct.layer.name}", occ ${jt}, z ${(ct.zb/255).toFixed(2)})`))}it!==0&&console.warn(`[renderer] ${it} light(s) sit INSIDE a play-plane occluder: ${W.join(", ")}${it>W.length?`, +${it-W.length} more`:""}. Blocked in every direction, such a light shows a hard star-shaped core and leaves the wall round it dark. Back walls, panels and fixtures behind the actors take occ 0 \u2014 brush({ z: Z.WALL, occ: 0 }) before painting them (a parallax-1 layer starts at occ 255) \u2014 or move the light out of the solid (stats.lightsInSolid counts them).`)}let pt=!1;function gt(){if(pt||!N.palette)return;let I=N.lights,W=N.grade;if(!(I&&I.dither>Gr.lights||W&&W.dither>Gr.grade))return;pt=!0;let it=Ol(N);it&&console.warn(`[renderer] ${it}`)}let qt=!1;function tt(){let I=N.ambient?N.ambient.ceiling:void 0,W=typeof I=="number"&&I>0?I:uu,it=0;for(let jt=0;jt<xe;jt++){let me=Jt[jt];if(!(me.intensity>0)||!(me.radius>0))continue;let ee=si(me.color)*me.intensity;ee>it&&(it=ee)}let yt=si(A.ambNear),Pt=si(A.sunColor)+it;if(!(Pt>1e-4)||!(yt>W*Pt*1.02)){re.ambientCeiling=0;return}re.ambientCeiling=Math.round(yt/Pt*100)/100,!(qt||!I)&&(qt=!0,console.warn(`[renderer] ambient ceiling: env.ambient.near (luma ${yt.toFixed(3)}) is ${Math.round(100*yt/Pt)} % of the key (sun + the strongest light, luma ${Pt.toFixed(3)}); past ${Math.round(W*100)} % the lit and the shaded side sit under one stop apart and the scene reads flat. Lower ambient.near (0.05\u20130.3 of the key) or raise the key; shade keeps its form through ambient.form and the toe, not through more fill (stats.ambientCeiling).`))}let Nt=1,R=1,O=new Float64Array(4),ft=new Uint32Array(O.buffer),It=-1,_t=-1,Mt=!1,Tt=!1,St=new Uint8Array(4),Ut=e.shaftMarch===!0,Xt=!0,Qt=null,te=-1,se=!1,ne=8,Vt=!1,ye=null,we=e.skyMap!==!1,be=-1,Se="",$e=NaN,ve=0,de=0,Ce=!1,Le=!1,Wt=new Int32Array(10),Fe=new Int32Array(5),J=0,Ft=new Int32Array(4),$t=Lr,Zt=Nc({tier:()=>H,apply:(I,W)=>Ia(I,W)}),Jt=[],he=[],ue=[],xe=0,Yt={gAlbedo:null,gAux:null,gMat:null,matOn:!1,matTab:null,sun:null,gi:null,giDir:null,shafts:null,giRange:0},Ge=null,ce=-1;function dn(I){if(Ge===I&&ce===Wi()||(Ge=I,ce=Wi(),!wc()))return;let W=I&&I.grade||Ee,it=[];dt(W.saturation,1)!==1&&it.push(`grade.saturation ${W.saturation} shifts it (set 1, or paint the tone you want after the desaturation)`),dt(W.shoulder,.6)<.999&&dt(W.exposure,1)>1.5&&it.push(`grade.exposure ${W.exposure} pushes it into the shoulder`),M.floatTargets||it.push("no float render targets: bloom may still land on it"),I&&I.palette&&dt(W.dither,.03)>.2&&it.push("a wide grade.dither does not touch it, but a tone that is not a palette entry snaps to the nearest one"),it.length&&console.warn(`[renderer] an unlit material's fixed tone is not exact under this env: ${it.join("; ")}.`)}let Ue,oe,Ct={gl:null,caps:null,width:a,height:s,viewWidth:n,viewHeight:r,pad:ka,gAlbedo:null,gAux:null,scene:null,env:Ee,time:0,dt:0,frame:0,camera:{x:0,y:0},cameraF:{x:0,y:0},quality:H,timer:null,lights:ue,sunTex:null,giTex:null,shaftsTex:null,fieldStatic:!1,sceneStatic:!1,sceneEmpty:!1,giFull:!1,guard:0,sceneWide:null,gAlbedoWide:null,skyMap:null},ke={gbuffer:0,extract:0,sun:0,gi:0,shafts:0,composite:0,fx:0,bloom:0,lut:0,ui:0,present:0,total:0},re={frame:0,drawCalls:0,instances:0,batchInstances:0,fxInstances:0,uiInstances:0,lights:0,submitMs:ke,passMs:ke,gpuMs:null,giSkipped:"none",calibration:null,glErrors:0,contextLost:!1,scale:1,lutBuildMs:0,lightFreezes:0,lightFreezeCams:0,lightFreezeMs:0,restoreMs:[0,0],skyMap:{bakes:0,partial:0,views:0,done:0,ready:!1,tier:"",bytes:0},autoTier:"",gpuBytes:0,passesOff:[],points:0,pointCandidates:0,lightBudget:null,lightsInSolid:0,ambientCeiling:0,key:{sun:0,shadows:0,cast:0,cookie:0,drift:0,shafts:0,rim:0,farShadow:0,cloud:0,cookieFar:0}};function on(){let I=re.key,W=N.sun||Ee,it=W.cookie||Ee,yt=W.cast||Ee,Pt=N.shafts,jt=W.enabled!==!1&&si(A.sunColor)>1e-4;I.sun=jt?Math.round(si(A.sunColor)*1e3)/1e3:0,I.shadows=jt&&dt(W.shadowLength,90)>0?Math.min(1,Math.max(0,dt(W.shadowStrength,1))):0,I.cast=jt&&yt.enabled!==!1&&dt(yt.dist,160)>0?1:0,I.cookie=jt?Math.min(1,Math.max(0,dt(it.contrast,0))):0,I.drift=I.cookie>0?Math.abs(Hr(N,dt(it.speed,0))):0,I.cloud=I.cookie>0&&it.kind==="cloud"?1:0,I.cookieFar=I.cookie>0?Math.min(1,Math.max(0,dt(it.far,0))):0,I.shafts=Pt&&typeof Pt=="object"&&Pt.enabled!==!1?Math.max(0,dt(Pt.intensity,.75)):0,I.rim=A.rimCol[3]>.5?A.rimP[2]>.5?3:A.rimK[2]>.5?2:1:0,I.farShadow=A.far2[0]}let _n=new Set,Dn=new Set;function qn(I,W=!1){if(I.pass=null,I.failed=!1,!(!W&&!p(I.name)||!I.factory)){try{if(I.pass=I.factory(h,M,l),!I.pass||typeof I.pass.render!="function")throw new Error("factory did not return a pass");typeof I.pass.setQuality=="function"&&I.pass.setQuality(H)}catch(it){I.pass=null,I.failed=!0,console.warn(`[renderer] ${I.name} pass could not be created \u2014 using a neutral texture.`,it)}ie()}}function xn(){re.passesOff.length=0;for(let I of["sun","gi","shafts","bloom"])(!v[I].pass||v[I].failed||zt.has(I))&&re.passesOff.push(I)}function gn(){let I=v.gi.pass;I&&!v.gi.failed&&typeof I.resetHistory=="function"&&I.resetHistory();let W=v.bloom.pass;W&&!v.bloom.failed&&typeof W.resetHistory=="function"&&W.resetHistory(),It=-1,_t=-1}function fn(){h.bindFramebuffer(h.FRAMEBUFFER,null),h.readPixels(0,0,1,1,h.RGBA,h.UNSIGNED_BYTE,St)}function Qn(I){Mn._frame(),Mn._frame(),fn();let W=performance.now();for(let yt=0;yt<I;yt++)Mn._frame();fn();let it=performance.now();return fn(),(it-W-(performance.now()-it))/I}function Pn(I){H=I,Ct.quality=I;for(let yt of["sun","gi","shafts","bloom"]){let Pt=v[yt];if(Pt.pass&&!Pt.failed&&typeof Pt.pass.setQuality=="function")try{Pt.pass.setQuality(I)}catch(jt){console.warn(`[renderer] ${yt}.setQuality failed`,jt)}}let W=v.gi.pass;!(I!=="low"&&W&&!v.gi.failed&&(typeof W.wantsGuard!="function"||W.wantsGuard(I)))&&!st&&b&&(b.freeWide(),Lt&&(Lt.dispose(),Lt=null)),It=-1,_t=-1,Vt=!1}function Ia(I,W){if(Pn(I),re.autoTier=I,typeof Mn.onAutoQuality=="function")try{Mn.onAutoQuality(I,W)}catch(it){console.warn("[renderer] onAutoQuality threw",it)}}function ha(){!Zt.on||Mt||Zt.frame(performance.now())}function Ka(I){Zt.on&&Zt.hold(I,performance.now())}function $n(){Zt.on&&Zt.newScene(performance.now())}function nr(){if(se)return!0;if(le!==-1&&N===Qt&&R===te&&(re.frame&15)!==0)return!1;Qt=N,te=R;let I=Ne();return I===le?!1:(le=I,!0)}function je(){let I=Rt?performance.now():0,W=od(ne)===!0;if(se=W,!W){let it=v.shafts.pass;if(it&&!v.shafts.failed&&typeof it.freezeRelease=="function")try{it.freezeRelease()}catch{}}Rt&&(re.lightFreezeMs=performance.now()-I),Ka(8),Vt=!1}let Ae=96,Re=1,k=24,L=96;function ot(){let I=null;for(let W=0;W<$.length;W++){let it=$[W],yt=it&&it.parallax;it&&(!yt||yt[0]===1&&yt[1]===1)&&(!I||it.name==="play")&&(I=it)}return I&&(I.width|0)>0&&(I.height|0)>0?I:null}function mt(){let I=N.gi||Ee;return Math.round((dt(I.skyBelow,1)*7.9+dt(I.solidDepth,4)*.61+dt(I.sceneScale,1)*2.11+rt*.0131)*1e3)|0}function xt(I,W,it,yt){let Pt=Wt[2],jt=Wt[3],me=0,ee=0,bt=Pt,ge=jt;it>0&&yt>0&&(me=Math.max(0,Math.floor(I)),ee=Math.max(0,Math.floor(W)),bt=Math.min(Pt,Math.ceil(I+it)),ge=Math.min(jt,Math.ceil(W+yt))),Fe[4]&&(me=Math.min(me,Fe[0]),ee=Math.min(ee,Fe[1]),bt=Math.max(bt,Fe[2]),ge=Math.max(ge,Fe[3])),Fe[0]=me,Fe[1]=ee,Fe[2]=bt,Fe[3]=ge,Fe[4]=1,J=re.frame}function kt(I,W=!1){let it=v.gi.pass,yt=ye,Pt=we&&!!yt&&yt.ok&&!!it&&!v.gi.failed&&!zt.has("gi")&&typeof it.bakeSky=="function";if(!Pt||H==="low"||b.pending>0){if(!Pt&&yt&&(yt.map||yt.building))yt.cancel(),yt.release(),be=-1,de=0,ve=0,Ce=!1;else if(yt&&yt.building&&H==="low"&&(yt.cancel(),be=-1,ve=de,Ce=!1,Le=!1,it&&typeof it.bakeSky=="function"))try{it.bakeSky(null)}catch{}Ct.skyMap=null,re.skyMap.ready=!1;return}let jt=yt,me=(N.gi||Ee).sky;if(!jt.building&&!(me&&(me[0]>0||me[1]>0||me[2]>0))){Ct.skyMap=null,re.skyMap.ready=!1;return}if(be!==R||de>0&&ve>=de&&($e!==mt()||$t.indexOf(H)>$t.indexOf(Se))){let ee=be!==R;be=R,Fe[4]=0;let bt=ot();if(jt.cancel(),de=0,ve=0,Ce=!1,Le=!1,!bt||!jt.begin(bt.x|0,bt.y|0,bt.width|0,bt.height|0,null,!ee))jt.release();else{let ge=bt.width|0,Pe=bt.height|0,wn=Math.max(0,ge-n),Ie=Math.max(0,Pe-r),bn=wn>0?Math.ceil(wn/(n-Ae))+1:1,Me=Ie>0?Math.ceil(Ie/(r-Ae))+1:1;Wt[0]=bt.x|0,Wt[1]=bt.y|0,Wt[2]=ge,Wt[3]=Pe,Wt[4]=bn,Wt[5]=Me,Wt[6]=bn>1?Math.max(1,Math.round(n-wn/(bn-1))):1,Wt[7]=Me>1?Math.max(1,Math.round(r-Ie/(Me-1))):1,de=bn*Me,Ce=ee,Se=H,$e=mt(),re.skyMap.bakes++,re.skyMap.views=de,re.skyMap.tier=H}}else Fe[4]&&de>0&&ve>=de&&(I||re.frame-J>=k)&&(Fe[4]=0,jt.begin(Wt[0],Wt[1],Wt[2],Wt[3],null,!0)&&(ve=0,Le=!1,Se=H,re.skyMap.partial++));if(ve<de&&jt.building&&(I||!W)){let ee=Wt[4],bt=Wt[5],ge=Math.max(0,Wt[2]-n),Pe=Math.max(0,Wt[3]-r),wn=typeof it.wantsGuard!="function"||it.wantsGuard(H)?rt:0,Ie=A.camF[0],bn=A.camF[1],Me=A.camI[0],Cn=A.camI[1],mn=A.gain[0],ln=A.gain[1];A.gain[0]=0,A.gain[1]=0;let Fn=I?de:Re,ur=!0;try{for(;ve<de&&Fn>0;){let Ro=ve%ee,ol=ve/ee|0,hr=Wt[0]+(ee>1?Math.round(Ro*ge/(ee-1)):0),Kr=Wt[1]+(bt>1?Math.round(ol*Pe/(bt-1)):0);if(ve++,Le){let dr=hr-Wt[0],mr=Kr-Wt[1];if(dr>=Ft[0]+Ft[2]||dr+n<=Ft[0]||mr>=Ft[1]+Ft[3]||mr+r<=Ft[1])continue}if(Fn--,A.camF[0]=hr,A.camF[1]=Kr,A.camI[0]=hr,A.camI[1]=Kr,b.render(A,null),wn>0){b.renderWide(A,null,wn);let dr=b.wideTarget;(!Lt||Lt.target.width!==a+2*wn)&&(Lt&&Lt.dispose(),Lt=ls(h,M,{width:a+2*wn,height:s+2*wn})),Lt.render(dr.tex[0],dr.tex[1],A,he,0,wn),q.copyFrom(Lt.target,wn),Ct.sceneWide=Lt.texture,Ct.gAlbedoWide=dr.tex[0],Ct.guard=wn}else q.render(b.albedo,b.aux,A,he,0),Ct.sceneWide=null,Ct.gAlbedoWide=null,Ct.guard=0;Ct.gAlbedo=b.albedo,Ct.gAux=b.aux,Ct.scene=q.texture,Ct.env=N,Ct.camera.x=hr,Ct.camera.y=Kr,Ct.cameraF.x=hr,Ct.cameraF.y=Kr,Ct.quality=H;let Hn=it.bakeSky(Ct);if(!Hn){ur=!1;break}jt.add(Hn.tex,Hn.dir,hr,Kr,Wt[6],Wt[7]),re.skyMap.done=ve}}catch(Ro){ur=!1,console.warn("[renderer] sky map bake failed \u2014 the GI pass traces the sky per frame.",Ro)}if(A.gain[0]=mn,A.gain[1]=ln,A.camF[0]=Ie,A.camF[1]=bn,A.camI[0]=Me,A.camI[1]=Cn,Ct.camera.x=Me,Ct.camera.y=Cn,Ct.cameraF.x=Ie,Ct.cameraF.y=bn,ie(),!ur)jt.cancel(),Ce&&jt.release(),ve=de,Ce=!1,Le=!1,we=!1;else if(ve>=de){jt.finish(),Ce=!1,Le=!1;try{it.bakeSky(null)}catch{}}It=-1,_t=-1,Ka(4),Vt=!1}Ct.skyMap=jt.map,re.skyMap.ready=!!Ct.skyMap,re.skyMap.bytes=jt.bytes}function ae(){let I=cc(t);h=I.gl,M=I.caps,Ct.gl=h,Ct.caps=M,mc(h,f),Q=nn(h,{width:1,height:1,data:new Uint8Array([255,255,255,255])}),K=nn(h,{width:1,height:1,data:new Uint8Array([0,0,0,255])}),b=$c(h,M,l),q=ls(h,M,l),Lt=null,ye=null;try{ye=tu(h,M,l,{pad:ka})}catch(it){console.warn("[renderer] sky map unavailable \u2014 the GI pass traces the sky per frame.",it)}be=-1,de=0,ve=0,Ce=!1,Le=!1,Fe[4]=0,Ct.skyMap=null,D=Qc(h,M,l),U=Mf(h,M,l),G=Af(h,{width:n,height:r},l),Z=null,y.init(h),S.init(h,l),P.init(h),qn(v.sun),qn(v.gi),qn(v.shafts),qn(v.bloom),xn(),B=e.gpuTiming&&M.timerExt?pc(h,M):null,re.gpuMs=B?B.results:null;let W=typeof Mn.onContextRestored=="function";b.setLayers($,W?{...vt||Ee,restore:!0}:vt),A.cls=b.classes,le=-1,R++,A.frz[2]=0,A.frzTex=null,Nt++,It=-1,_t=-1,Yt.gAlbedo=b.albedo,Yt.gAux=b.aux,Yt.gMat=b.mat,Yt.sun=Q,Yt.gi=K,Yt.giDir=null,Yt.shafts=K,Ue=K,oe=D.texture,At=!1,ie()}function ie(){h.disable(h.BLEND),h.disable(h.DEPTH_TEST),h.disable(h.SCISSOR_TEST),h.disable(h.CULL_FACE),h.disable(h.STENCIL_TEST),h.depthMask(!1),h.colorMask(!0,!0,!0,!0),h.bindVertexArray(null),h.activeTexture(h.TEXTURE0)}let le=-1,en=96,sn=1,yn=1,da=[.45,.95],He=new Float64Array(1),rr=new Uint32Array(He.buffer),Kt=(I,W)=>(He[0]=typeof W=="number"?W:W===!1?-1:W==null?-2:1,Math.imul(Math.imul(I^rr[0],16777619)^rr[1],16777619));function Ne(){let I=N.shafts||Ee,W=I.source||N.sky&&N.sky.glow||Ee,it=I.streak||Ee,yt=N.well||Ee,Pt=I.sources&&I.sources[0]||Ee,jt=I.dir||N.sun&&N.sun.dir||Ee,me=I.origin||Ee,ee=I.color||Ee,bt=2166136261^R;bt=Kt(bt,I.enabled),bt=Kt(bt,I.intensity),bt=Kt(bt,I.decay),bt=Kt(bt,I.density),bt=Kt(bt,I.zNear),bt=Kt(bt,I.zFar),bt=Kt(bt,I.zFrame),bt=Kt(bt,I.occlusion),bt=Kt(bt,I.midOcclusion),bt=Kt(bt,I.softness),bt=Kt(bt,I.sourceDepth),bt=Kt(bt,I.farGain),bt=Kt(bt,I.glowWeight),bt=Kt(bt,I.skyLum),bt=Kt(bt,I.noise),bt=Kt(bt,I.mode==="radial"?1:0),bt=Kt(bt,W.x),bt=Kt(bt,W.y),bt=Kt(bt,W.radius),bt=Kt(bt,W.radiusY),bt=Kt(bt,W.power),bt=Kt(bt,Pt.worldX),bt=Kt(bt,Pt.x),bt=Kt(bt,Pt.y),bt=Kt(bt,Pt.radius),bt=Kt(bt,Pt.radiusY),bt=Kt(bt,Pt.weight),bt=Kt(bt,yt.x),bt=Kt(bt,yt.y),bt=Kt(bt,yt.parallax),bt=Kt(bt,Pt.worldY),bt=Kt(bt,jt[0]),bt=Kt(bt,jt[1]),bt=Kt(bt,me[0]),bt=Kt(bt,me[1]),bt=Kt(bt,ee[0]),bt=Kt(bt,ee[1]),bt=Kt(bt,ee[2]),bt=Kt(bt,it.scale),bt=Kt(bt,it.count),bt=Kt(bt,it.contrast),bt=Kt(bt,I.peak),bt=Kt(bt,I.peakNear),bt=Kt(bt,(I.peakRange||Ee)[0]),bt=Kt(bt,(I.peakRange||Ee)[1]);let ge=I.sources&&I.sources[1]||Ee;return bt=Kt(bt,ge.worldX),bt=Kt(bt,ge.worldY),bt=Kt(bt,ge.x),bt=Kt(bt,ge.y),bt=Kt(bt,ge.radius),bt=Kt(bt,ge.radiusY),bt=Kt(bt,ge.weight),bt>>>0}let Ye=null,Ar=!1,Jn=-1,un=-1,We=-1,vn=0,Gn=-1,br=(I,W)=>{let it=[];for(let yt=0;yt<I;yt+=W)it.push(yt);return it.push(I),it},Za=(I,W)=>Math.round(I*W)>>1;function od(I){let W=b.classes,it=v.shafts,yt=it.pass,Pt=vn>0&&Gn===R;if(vn>0&&vn--,Ar||(We=R),Ye&&(Ye.epoch!==R||Ye.pass!==yt)&&(Ye=null,le=Ne(),Qt=N,te=R),!yt||it.failed||zt.has("shafts")||W.far<0||!yt.canFreeze||!(W.farPar[0]>0)||!(W.farPar[1]>0)){Ye=null,Jn=R,A.frz[2]=0,A.frzTex=null,A.frzBand.fill(0);return}let jt=Ye;if(!jt){let Hn=W.farPar[0],dr=W.farPar[1],mr=yt.outWidth,Un=yt.outHeight,Zr=Math.max(1,Math.round(2/Hn)),Qr=Math.max(1,Math.round(2/dr)),Pi=Math.floor(W.camRange[0]/Zr),Ci=Math.floor(W.camRange[1]/Qr),Z0=Pi>0&&Ci>0,cd=Math.max(1,Math.ceil((Pi+1)/(Z0?16:en))),fd=Math.max(1,Math.ceil((Ci+1)/(Z0?10:en))),Q0=[];for(let Ja=0;Ja<W.count;Ja++)(Ja===W.world||W.kind[Ja]===1&&W.z[Ja]>i.bgStart-.02)&&Q0.push(Ja);jt={epoch:R,pass:yt,ow:mr,oh:Un,bx:Zr,by:Qr,lx:br(Pi,cd),ly:br(Ci,fd),ids:Q0,camX1:Pi*Zr,camY1:Ci*Qr,ys:[],at:0,slices:0,tier:H},un!==R&&(A.frz[2]=0,A.frzTex=null,A.frzBand.fill(0))}let{ow:me,oh:ee,bx:bt,by:ge,lx:Pe,ly:wn,ids:Ie,camX1:bn,camY1:Me}=jt,Cn=Pe.length*wn.length,ln=!(I>0)||Ar||Tt||Mt||!Pt?Cn:Math.min(Cn,jt.at+(I|0)),Fn=A.camF[0],ur=A.camF[1],Ro=A.camI[0],ol=A.camI[1],hr=!0,Kr=!1;try{for(Ye||(jt.ys=yt.freezeBegin(Ie.map(Hn=>({w:me+Za(bn,W.px[Hn]),h:ee+Za(Me,W.py[Hn])}))),Ye=jt);jt.at<ln&&hr;jt.at++){let Hn=jt.at%Pe.length,dr=jt.at/Pe.length|0,mr=Pe[Hn]*bt,Un=wn[dr]*ge;if(A.camF[0]=mr,A.camF[1]=Un,A.camI[0]=mr,A.camI[1]=Un,b.render(A,null),Ct.gAlbedo=b.albedo,Ct.gAux=b.aux,Ct.env=N,Ct.time=0,Ct.dt=0,Ct.camera.x=mr,Ct.camera.y=Un,Ct.cameraF.x=mr,Ct.cameraF.y=Un,Ct.quality=jt.tier,!(yt.render(Ct)instanceof WebGLTexture)){hr=!1;break}for(let Qr=0;Qr<Ie.length;Qr++)yt.freezeAdd(Qr,Za(mr,W.px[Ie[Qr]]),Za(Un,W.py[Ie[Qr]]));jt.at===0&&Ct.shaftBeam&&A.frzBeam.set(Ct.shaftBeam)}if(jt.slices++,hr&&jt.at>=Cn){let Hn=N.shafts||Ee,dr=[];for(let Un=0;Un<Ie.length;Un++)dr.push(Ie[Un]===W.far?dt(Hn.peak,sn):dt(Hn.peakNear,yn));let mr=Hn.peakRange||Ee;yt.freezeEnd(dr,dt(mr[0],da[0]),dt(mr[1],da[1])),A.frzBand.fill(0);for(let Un=0;Un<Ie.length;Un++){let Zr=Ie[Un]*4;A.frzBand[Zr]=jt.ys[Un],A.frzBand[Zr+1]=me+Za(bn,W.px[Ie[Un]]),A.frzBand[Zr+2]=ee+Za(Me,W.py[Ie[Un]]),A.frzBand[Zr+3]=1}Kr=!0}}catch(Hn){hr=!1,console.warn("[renderer] light freeze failed \u2014 the shafts pass runs per frame.",Hn)}if(A.camF[0]=Fn,A.camF[1]=ur,A.camI[0]=Ro,A.camI[1]=ol,Ct.quality=H,ie(),hr&&!Kr)return!0;if(Ye=null,Jn=R,!hr||!yt.frozenTexture){A.frz[2]=0,A.frzTex=null,A.frzBand.fill(0);return}A.frzTex=yt.frozenTexture,A.frz[0]=1/yt.frozenWidth,A.frz[1]=1/yt.frozenHeight,A.frz[2]=1,un=R,re.lightFreezes++,re.lightFreezeCams=Cn}let js=-1,ma=null,Li=null,Oa=0,Ri=0,Ii=0,Oi=0,j0=-1,Xs=0,Ni=!1,qs="",X0=12,So=64,_r=new Int32Array(X0*4),Xr=0,tr=new Int32Array(So*4),Qa=new Int32Array(So*4),Eo=new Int32Array(So*4),pa=new Float32Array(So*4),$s=0;function q0(){zo=$s;for(let I=0;I<zo;I++){let W=I*4,it=Math.floor(pa[W]-Ii),yt=Math.floor(pa[W+1]-Oi);tr[W]=it,tr[W+1]=yt,tr[W+2]=Math.ceil(pa[W]+pa[W+2]-Ii)-it,tr[W+3]=Math.ceil(pa[W+1]+pa[W+3]-Oi)-yt}}let zo=0,Gs=0;function id(I,W,it,yt,Pt){if(Xs++,I!==qs||Xr<0)return;if(Xr>=X0){Xr=-1;return}let jt=Xr*4;_r[jt]=W|0,_r[jt+1]=it|0,_r[jt+2]=yt|0,_r[jt+3]=Pt|0,Xr++}function $0(I,W,it,yt,Pt){let jt=ma,me=I.albedo,ee=I.aux,bt=Math.max(0,W),ge=Math.max(0,it),Pe=Math.min(Oa,W+yt),wn=Math.min(Ri,it+Pt);for(let Ie=ge;Ie<wn;Ie++)for(let bn=bt,Me=(Ie*Oa+bt)*4,Cn=(Ie*Oa+bt)*2;bn<Pe;bn++,Me+=4,Cn+=2)jt[Cn]=ee[Me],jt[Cn+1]=me[Me+3]}function G0(I){let W=ma;for(let it=0;it<zo;it++){let yt=it*4,Pt=Math.max(0,tr[yt]),jt=Math.max(0,tr[yt+1]),me=Math.min(Oa,tr[yt]+tr[yt+2]),ee=Math.min(Ri,tr[yt+1]+tr[yt+3]);for(let bt=jt;bt<ee;bt++)for(let ge=Pt,Pe=(bt*Oa+Pt)*2;ge<me;ge++,Pe+=2)W[Pe]=I,W[Pe+1]=255}Qa.set(tr),Gs=zo}function sd(){let I=v.sun,W=I.pass;if(!W||I.failed||typeof W.setCasterMap!="function")return;let it=ot(),yt=it&&it.albedo&&it.aux?it:null,Pt=yt?yt.width|0:0,jt=yt?yt.height|0:0,me=Nt-j0,ee=Xs,bt=Ni;if(j0=Nt,Xs=0,Ni=!1,!yt||!(Pt>0&&jt>0)||yt.albedo.length<Pt*jt*4||yt.aux.length<Pt*jt*4){W.setCasterMap(null),Li=null,Xr=0,qs="",Gs=0;return}let ge=Pt*jt,Pe=typeof W.objZByte=="number"?W.objZByte:108,wn=Li===yt.albedo&&Oa===Pt&&Ri===jt&&!!ma&&Xr>=0&&me===ee&&typeof W.updateCasterMap=="function"&&W.hasCasterMap;try{if(wn){let Ie=ma;for(let Me=0;Me<Xr;Me++)$0(yt,_r[Me*4],_r[Me*4+1],_r[Me*4+2],_r[Me*4+3]);let bn=bt?Gs:0;for(let Me=0;Me<bn;Me++)$0(yt,Qa[Me*4],Qa[Me*4+1],Qa[Me*4+2],Qa[Me*4+3]);Eo.set(Qa),bt&&q0(),G0(Pe);for(let Me=0;Me<Xr;Me++)W.updateCasterMap(Ie,Pt,_r[Me*4],_r[Me*4+1],_r[Me*4+2],_r[Me*4+3]);for(let Me=0;Me<bn;Me++)W.updateCasterMap(Ie,Pt,Eo[Me*4],Eo[Me*4+1],Eo[Me*4+2],Eo[Me*4+3]);if(bt)for(let Me=0;Me<zo;Me++)W.updateCasterMap(Ie,Pt,tr[Me*4],tr[Me*4+1],tr[Me*4+2],tr[Me*4+3])}else{(!ma||ma.length<ge*2)&&(ma=new Uint8Array(ge*2)),Oa=Pt,Ri=jt,Ii=yt.x||0,Oi=yt.y||0,Li=yt.albedo,qs=yt.name||"";let Ie=yt.albedo,bn=yt.aux,Me=ma;for(let Cn=0,mn=0,ln=0;Cn<ge;Cn++,mn+=4,ln+=2)Me[ln]=bn[mn],Me[ln+1]=Ie[mn+3];q0(),G0(Pe),W.setCasterMap(Me,Pt,jt,Ii,Oi)}}catch(Ie){console.warn("[renderer] world-space shadow mask failed \u2014 the sun pass marches the screen.",Ie);try{W.setCasterMap(null)}catch{}Li=null}Xr=0,ie()}let Hs=["gbuffer","extract","sun","gi","shafts","composite","fx","bloom","lut","ui","present"],Ws=0,Vs=1,Ys=2,Ks=3,Zs=4,Qs=5,Js=6,tl=7,el=8,nl=9,rl=10,vr=new Float64Array(Hs.length),Fo=!1,al=16;function Tr(I){B&&B.begin(Hs[I]),Fo&&(X[F]=performance.now())}function Sr(I){if(Fo&&(vr[I]=performance.now()-X[F]),B&&B.end(),E){let W=h.getError();W!==h.NO_ERROR&&W!==h.CONTEXT_LOST_WEBGL&&(re.glErrors++,_n.has(I)||(_n.add(I),console.error(`[renderer] GL error 0x${W.toString(16)} after pass "${Hs[I]}"`)))}}function Di(I,W){let it=I.white?Q:K;if(!I.pass||I.failed||zt.has(I.name))return it;let yt=it;try{let Pt=W?I.pass.render(Ct,W):I.pass.render(Ct);if(!(Pt instanceof WebGLTexture))throw new Error("render() did not return a WebGLTexture");yt=Pt}catch(Pt){I.failed=!0,xn(),console.warn(`[renderer] ${I.name} pass failed \u2014 disabled, using a neutral texture.`,Pt)}return ie(),yt}let Lo=null;if(m&&typeof ResizeObserver<"u"){Lo=new ResizeObserver(I=>{let W=I[I.length-1],it=W.devicePixelContentBoxSize;if(it&&it[0])Et=it[0].inlineSize,et=it[0].blockSize;else{let yt=window.devicePixelRatio||1,Pt=W.contentBoxSize&&W.contentBoxSize[0];Et=Math.round((Pt?Pt.inlineSize:W.contentRect.width)*yt),et=Math.round((Pt?Pt.blockSize:W.contentRect.height)*yt)}});try{Lo.observe(t,{box:"device-pixel-content-box"})}catch{Lo.observe(t)}}function ld(){if(!m)return;let I=Et,W=et;if(!(I>0&&W>0)){let it=typeof window<"u"&&window.devicePixelRatio||1;I=Math.round((t.clientWidth||0)*it),W=Math.round((t.clientHeight||0)*it)}I>0&&W>0&&(t.width!==I||t.height!==W)&&(t.width=I,t.height=W)}let H0=I=>{I.preventDefault(),st=!0,re.contextLost=!0,V=!1},W0=()=>{try{let I=performance.now();ae(),st=!1,re.contextLost=!1;let W=performance.now();typeof Mn.onContextRestored=="function"&&Mn.onContextRestored(),re.restoreMs[0]=W-I,re.restoreMs[1]=performance.now()-W}catch(I){console.error("[renderer] could not rebuild GL resources after context restore",I)}};t.addEventListener("webglcontextlost",H0),t.addEventListener("webglcontextrestored",W0);function V0(I,W){let it=b.classes;switch(I){case"final":return U.render(oe,Ue,Yt.gAux,A,it,!0,W,Yt.gAlbedo);case"prelut":return U.render(oe,Ue,Yt.gAux,A,it,!1,W,Yt.gAlbedo);case"albedo":case"depth":case"normal":case"emissive":case"occluder":return U.renderDebug(I,Yt.gAlbedo,Yt.gAux,Yt.gAlbedo,it,1,W);case"scene":return U.renderDebug("scene",Yt.gAlbedo,Yt.gAux,q.texture,it,1,W);case"sun":return U.renderDebug("sun",Yt.gAlbedo,Yt.gAux,Yt.sun,it,1,W);case"shadow":return U.renderDebug("shadow",Yt.gAlbedo,Yt.gAux,Yt.sun,it,1,W);case"material":case"occlusion":return U.renderDebug(I,Yt.gAlbedo,Yt.gAux,Yt.gMat,it,1,W);case"gi":return U.renderDebug("gi",Yt.gAlbedo,Yt.gAux,Yt.gi,it,2,W);case"shafts":return U.renderDebug("shafts",Yt.gAlbedo,Yt.gAux,Yt.shafts,it,2,W);case"bloom":return U.renderDebug("linear",Yt.gAlbedo,Yt.gAux,Ue,it,1,W);case"hdr":return U.renderDebug("linear",Yt.gAlbedo,Yt.gAux,oe,it,1,W);case"fog":case"light":case"lightstops":case"haze":{let yt=D.render(Yt,A,I==="fog"?ti.fog:I==="haze"?ti.haze:ti.light,D.scratch);return I==="light"?U.renderDebug("lightHatch",Yt.gAlbedo,Yt.gAux,yt,it,.5,W):I==="lightstops"?U.renderDebug("lightStops",Yt.gAlbedo,Yt.gAux,yt,it,1,W):U.renderDebug("linear",Yt.gAlbedo,Yt.gAux,yt,it,I==="haze"?2:1,W)}default:return Dn.has(I)||(Dn.add(I),console.warn(`[renderer] unknown debugView "${I}" \u2014 showing final`)),U.render(oe,Ue,Yt.gAux,A,it,!0,W,Yt.gAlbedo)}}let Y0=I=>I==="final"||I==="prelut"||!cu.includes(I),K0=null,Mn={canvas:t,get gl(){return h},get caps(){return M},width:n,height:r,bufWidth:a,bufHeight:s,depth:i,batch:y,fx:S,ui:P,debugView:"final",stats:re,ctx:Ct,camera:{x:0,y:0},time:0,get quality(){return H},get layout(){return G.layout},setEnvironment(I){N=I||Ee},get environment(){return N},frameLights(){let I=["pool","point","spark","glow"],W=[];for(let it=0;it<xe;it++){let yt=Jt[it];W.push({name:yt.name,x:yt.x,y:yt.y,radius:yt.radius,kind:I[yt.kind]||"pool",intensity:yt.intensity,color:[yt.color[0],yt.color[1],yt.color[2]]})}return W},setLayers(I,W){$=I||[],vt=W,wt.length=0,Y.clear(),lt=0,qt=!1;let it=A.playExt;it[0]=it[1]=Aa,it[2]=it[3]=-Aa;for(let jt of $){let me=jt&&jt.parallax,ee=jt?jt.width|0:0,bt=jt?jt.height|0:0;if(!jt||me&&(me[0]!==1||me[1]!==1)||ee<=0||bt<=0)continue;let ge=jt.x|0,Pe=jt.y|0;ge<it[0]&&(it[0]=ge),Pe<it[1]&&(it[1]=Pe),ge+ee-1>it[2]&&(it[2]=ge+ee-1),Pe+bt-1>it[3]&&(it[3]=Pe+bt-1)}it[2]<it[0]&&(it[0]=it[1]=-Aa,it[2]=it[3]=Aa);for(let jt of $)!jt||!jt.aux||!jt.albedo||!jt.parallax||jt.parallax[0]!==1||jt.parallax[1]!==1||W&&W.keep&&W.keep.indexOf(jt.name)<0||wt.push(jt);let yt=W&&W.keep?W.keep:null,Pt=$.length!==Gt.length;for(let jt=0;jt<$.length&&!Pt;jt++){let me=$[jt],ee=Gt[jt];(!me||me!==ee&&me.albedo!==ee)&&(Pt=!0)}Gt.length=0;for(let jt=0;jt<$.length;jt++){let me=$[jt];Gt.push(me?!yt||yt.indexOf(me.name)>=0?me.albedo:me:null)}st||b.setLayers($,W),Nt++,Pt&&(R++,A.darkEnv=null),Pt?(gn(),$n()):xt(0,0,0,0),Vt=!1},get layersPending(){return st?0:b.pending},get layerStats(){return b.stats},updateLayerRect(I,W,it,yt,Pt){if(st)return!1;id(I,W,it,yt,Pt);let jt=ot();return jt&&jt.name===I&&xt(W,it,yt,Pt),Nt++,b.updateLayerRect(I,W,it,yt,Pt)},setScreenShake(I,W){Ot[0]=+I||0,Ot[1]=+W||0},setZoom(I,W,it){G.setZoom(I,W,it)},get zoom(){return G.zoom},setDarkMap(I,W,it,yt){let Pt=A.darkMap;if(I|=0,W|=0,!it||!(I>0&&W>0)||it.length<I*W)return Mn.clearDarkMap(),!1;let jt=I*W,me=0;for(let ee=0;ee<jt;ee++)me+=it[ee];return Pt.cols=I,Pt.rows=W,Pt.data=it,Pt.x=yt?dt(yt.x,0):0,Pt.y=yt?dt(yt.y,0):0,Pt.tile=yt?Math.max(1,dt(yt.tile,8)):8,Pt.mean=me/(255*jt),Pt.on=!0,Pt.version++,Vt=!1,!0},clearDarkMap(){let I=A.darkMap;!I.on&&!I.data||(I.on=!1,I.data=null,I.mean=1,I.version++,Vt=!1)},get darkMap(){return A.darkMap.on?A.darkMap:null},setCasterRects(I,W){let it=I?Math.max(0,Math.min(So,Math.min(W===void 0?1/0:W|0,I.length/4|0))):0,yt=it===$s;for(let Pt=0;Pt<it*4&&yt;Pt++)pa[Pt]!==Math.fround(+I[Pt])&&(yt=!1);if(yt)return it;for(let Pt=0;Pt<it*4;Pt++)pa[Pt]=+I[Pt];return $s=it,Ni=!0,Vt=!1,it},onContextRestored:null,begin(I,W){A.camF[0]=+I.x||0,A.camF[1]=+I.y||0,A.camI[0]=Math.floor(A.camF[0]),A.camI[1]=Math.floor(A.camF[1]),X[T]=X[nt],X[nt]=W!==void 0?W:(performance.now()-Bt)/1e3,A.time[0]=X[nt],Mn.camera.x=A.camF[0],Mn.camera.y=A.camF[1],Mn.time=X[nt],Ct.camera.x=A.camI[0],Ct.camera.y=A.camI[1],Ct.cameraF.x=A.camF[0],Ct.cameraF.y=A.camF[1],Ct.time=X[nt],Ct.dt=X[nt]-X[T],y.clear().resetStyle(),S.clear().resetStyle(),P.clear(),xe=0,V=!0},addLight(I){if(xe>=ss)return;let W=Jt[xe];W||(W=Jt[xe]={x:0,y:0,color:new Float32Array(3),intensity:1,radius:64,kind:0,soft:!1,aspect:1,gi:1,important:!1,name:""},he[xe]={x:0,y:0,color:W.color,intensity:1,radius:64,kind:0,soft:!1,aspect:1,gi:1,important:!1,name:""}),W.important=!!I.important,W.name=typeof I.name=="string"?I.name:"",W.x=I.x,W.y=I.y,W.intensity=dt(I.intensity,1),W.radius=dt(I.radius,64*Je(n,r)),W.soft=!!I.soft,W.aspect=Math.min(8,Math.max(.125,dt(I.aspect,1))),W.gi=Math.min(4,Math.max(0,dt(I.gi,1)));let it=I.kind;W.kind=it==="point"||it===1?1:it==="spark"||it===2?2:it==="glow"||it===3?3:0,On(W.color,I.color,1,1,1),xe++},end(){if(!V||st||h.isContextLost()){V=!1;return}V=!1,Vt=!1,Mn._frame(),ha()},_frame(){Fo=Rt&&(al<=1||re.frame%al===0),Fo&&(X[C]=performance.now());let I=A.camI[0],W=A.camI[1];ld(),ps(N,A,Ct,n,r),ie();let it=0,yt=!1;b.pending===0?(nr()&&(je(),yt=!0),js!==Nt&&(yt=!0),(js!==Nt||Ni)&&(js=Nt,sd())):(A.frz[2]=0,le=-1),kt(Tt||Mt,yt),Tr(Ws),it+=b.render(A,y),Sr(Ws);for(let mn=0;mn<xe;mn++){let ln=Jt[mn],Fn=he[mn];Fn.x=ln.x-I+ka,Fn.y=ln.y-W+ka,Fn.intensity=ln.intensity,Fn.radius=ln.radius,Fn.kind=ln.kind,Fn.soft=ln.soft,Fn.aspect=ln.aspect,Fn.gi=ln.gi,Fn.important=ln.important,Fn.name=ln.name}for(at(),tt(),gt(),on(),ue.length>xe&&(ue.length=xe);ue.length<xe;)ue.push(he[ue.length]);Tr(Vs);let Pt=!!v.gi.pass&&!v.gi.failed&&!zt.has("gi"),jt=Pt&&H!=="low"&&(typeof v.gi.pass.wantsGuard!="function"||v.gi.pass.wantsGuard(H))?rt:0,me=0;if(jt>0){it+=b.renderWide(A,y,jt);let mn=b.wideTarget;(!Lt||Lt.target.width!==a+2*jt)&&(Lt&&Lt.dispose(),Lt=ls(h,M,{width:a+2*jt,height:s+2*jt})),it+=Lt.render(mn.tex[0],mn.tex[1],A,he,xe,jt),q.copyFrom(Lt.target,jt),me=Lt.lightsDrawn,Ct.sceneWide=Lt.texture,Ct.gAlbedoWide=mn.tex[0],Ct.guard=jt}else{let mn=H==="low"&&Pt&&typeof v.gi.pass.lowPool=="function"&&v.gi.pass.lowPool();it+=q.render(Yt.gAlbedo,Yt.gAux,A,he,mn?0:xe),me=mn?xe:q.lightsDrawn,Ct.sceneWide=null,Ct.gAlbedoWide=null,Ct.guard=0}Sr(Vs);let ee=2166136261,bt=2166136261;ee=Math.imul(ee^I,16777619),ee=Math.imul(ee^W,16777619),ee=Math.imul(ee^Nt,16777619),ee=Math.imul(ee^jt,16777619),ee=Math.imul(ee^b.scrollHash(A.camF),16777619),ee=Math.imul(ee^y.hash(),16777619),O[0]=A.gain[0],O[1]=A.gain[1],O[2]=A.lightGain,O[3]=xe;for(let mn=0;mn<8;mn++)ee=Math.imul(ee^ft[mn],16777619);for(let mn=0;mn<xe;mn++){let ln=he[mn];O[0]=ln.x,O[1]=ln.y,O[2]=ln.radius,O[3]=ln.intensity>0?1:0;for(let ur=0;ur<8;ur++)ee=Math.imul(ee^ft[ur],16777619);let Fn=ln.intensity*(ln.gi??1)*(ln.soft?-1:1);O[0]=ln.color[0]*Fn,O[1]=ln.color[1]*Fn,O[2]=ln.color[2]*Fn;for(let ur=0;ur<6;ur++)bt=Math.imul(bt^ft[ur],16777619)}ee&=1073741823,bt&=1073741823,Ct.fieldStatic=!Mt&&ee===It,Ct.sceneStatic=Ct.fieldStatic&&bt===_t,It=ee,_t=bt,Ct.sceneEmpty=!Mt&&me===0&&!y.hasEmissive&&!b.emissiveInView(A.camF,jt),Ct.giFull=Tt,Ct.gAlbedo=Yt.gAlbedo,Ct.gAux=Yt.gAux,Ct.scene=q.texture,Ct.env=N,Ct.time=X[nt],Ct.dt=X[nt]-X[T],Ct.frame=re.frame,Ct.camera.x=I,Ct.camera.y=W,Ct.cameraF.x=A.camF[0],Ct.cameraF.y=A.camF[1],Ct.quality=H,Tr(Ys),Yt.sun=Di(v.sun),Sr(Ys),Ct.sunTex=Yt.sun,Tr(Ks),Yt.gi=Di(v.gi),Sr(Ks),Ct.giTex=Yt.gi;let ge=v.gi.pass&&!v.gi.failed?v.gi.pass.directionTex:null;Yt.giDir=ge instanceof WebGLTexture?ge:null;let Pe=v.gi.pass&&!v.gi.failed&&Yt.gi!==K?v.gi.pass.encoding:null;Yt.giRange=Pe&&Pe.type==="sqrt"?Pe.range|0:0,Tr(Zs);let wn=A.frz[2]>.5&&!!A.frzTex&&!zt.has("shafts"),Ie=v.shafts.pass,bn=Ut||b.classes.far<0||!Ie||!Ie.canFreeze;Yt.shafts=wn?A.frzTex:bn?Di(v.shafts):K,Yt.frozen=wn,Sr(Zs),Ct.shaftsTex=Yt.shafts,Tr(Qs),Yt.matOn=b.hasMat||Wi()>1,Yt.matOn&&dn(N),oe=D.render(Yt,A),it++,Sr(Qs),Tr(Js),Yt.dark=D.dark,Yt.matTab=Yt.matOn?D.materials:null,S.flush(D.target,Yt,A)>0&&it++,Sr(Js),Tr(tl),Ue=H==="low"&&!Xt?K:Di(v.bloom,oe),Sr(tl),Tr(el);let Me=V0(Mn.debugView,U.target);it++,Sr(el),Tr(nl),P.flush()>0&&it++,Sr(nl),Tr(rl),G.render(Me,Y0(Mn.debugView)?P.target.tex[0]:null,b.classes,h.drawingBufferWidth,h.drawingBufferHeight,Dt,d,x,Ot),it++,Sr(rl);let Cn=v.gi.pass;re.giSkipped=Cn&&!v.gi.failed&&!zt.has("gi")&&Cn.debug?Cn.debug.stats.skipped:"none",B&&B.poll(),At=!0,re.frame++,re.drawCalls=it,re.batchInstances=y.lastCount,re.fxInstances=S.lastCount,re.uiInstances=P.lastCount,re.instances=y.lastCount+S.lastCount+P.lastCount,re.lights=xe,re.points=D.pointStats.used,re.pointCandidates=D.pointStats.candidates,re.lightBudget=D.pointStats,re.gpuBytes=hc(h),re.scale=G.layout.scale,Fo&&(ke.gbuffer=vr[Ws],ke.extract=vr[Vs],ke.sun=vr[Ys],ke.gi=vr[Ks],ke.shafts=vr[Zs],ke.composite=vr[Qs],ke.fx=vr[Js],ke.bloom=vr[tl],ke.lut=vr[el],ke.ui=vr[nl],ke.present=vr[rl],ke.total=performance.now()-X[C])},capture(I){let W=new Uint8Array(n*r*4);if(st||!At)return{width:n,height:r,data:W};let it=I??Mn.debugView;ie();let yt=it===Mn.debugView?U.texture:V0(it,U.scratch);return Z||(Z=_e(h,{width:n,height:r,attachments:[{}]})),G.compose(yt,Y0(it)?P.target.tex[0]:null,b.classes,Z),h.readPixels(0,0,n,r,h.RGBA,h.UNSIGNED_BYTE,W),h.bindFramebuffer(h.FRAMEBUFFER,null),{width:n,height:r,data:W}},captureDataURL(I,W=1){return Mn.captureSettle&&!Vt&&!st&&At&&!h.isContextLost()&&Mn.settle(),xu(Mn.capture(I),W,K0||(K0=document.createElement("canvas")))},setQuality(I){Zt.set(!1),Pn(I)},setAutoQuality(I){if(!I){Zt.set(!1);return}Zt.set(I,performance.now());let W=$t.indexOf(H);M&&M.software&&W>Zt.floorIndex?Ia($t[Zt.floorIndex],"software"):W<Zt.floorIndex?Pn($t[Zt.floorIndex]):W>Zt.ceilIndex&&Pn($t[Zt.ceilIndex]),re.autoTier=H},get autoQuality(){return Zt.on?Zt.info(H):null},noteHidden(){Zt.hidden()},onAutoQuality:null,captureSettle:!0,get shaftMarch(){return Ut},set shaftMarch(I){Ut=!!I,le=-1},get lowBloom(){return Xt},set lowBloom(I){Xt=!!I},get skyPending(){return Ce&&ve<de},finishSky(){return st||!b||h.isContextLost()||b.pending>0?!1:(ps(N,A,Ct,n,r),kt(!0),!!Ct.skyMap)},get skyMapEnabled(){return we},set skyMapEnabled(I){we=!!I,be=-1,It=-1,_t=-1,Vt=!1},get scrollClasses(){return st||!b?[]:b.scrollClasses()},get lightPending(){return vn=3,Gn=R,se||!st&&!!b&&(b.pending>0||Jn!==R)},finishLight(){if(st||!b||h.isContextLost()||b.pending>0||We!==R)return!1;if(ps(N,A,Ct,n,r),ie(),se||nr()){Ar=!0;try{je()}finally{Ar=!1}ie()}return!se},get freezeQuality(){return H},setPassEnabled(I,W){let it=v[I];if(!it)return!1;let yt=!!it.pass&&!it.failed&&!zt.has(I);return W?(zt.delete(I),!it.pass&&!it.failed&&!st&&qn(it,!0)):zt.add(I),(!!it.pass&&!it.failed&&!zt.has(I))===yt||(It=-1,_t=-1,Vt=!1,I==="shafts"&&(le=-1,A.frz[2]=0),I==="gi"&&(be=-1),xn()),!0},passEnabled(I){let W=v[I];return!!W&&!!W.pass&&!W.failed&&!zt.has(I)},passObject(I){let W=v[I];return W&&W.pass&&!W.failed?W.pass:null},bench(I){let W=Math.max(2,(I&&I.frames||40)&-2),it=Math.max(1,I&&I.rounds||3),yt=["gi","sun","shafts","bloom"],Pt={frames:W,rounds:it,quality:H,guard:rt,total:0,base:0,gi:0,sun:0,shafts:0,bloom:0};if(st||h.isContextLost())return Pt;let jt=yt.map(ge=>zt.has(ge)),me=()=>{yt.forEach((ge,Pe)=>{jt[Pe]?zt.add(ge):zt.delete(ge)})},ee=new Float64Array(yt.length+2).fill(1/0);Mt=!0;try{for(let ge=0;ge<it;ge++){me(),ee[0]=Math.min(ee[0],Qn(W));for(let Pe=0;Pe<yt.length;Pe++)me(),zt.add(yt[Pe]),ee[1+Pe]=Math.min(ee[1+Pe],Qn(W));for(let Pe of yt)zt.add(Pe);ee[yt.length+1]=Math.min(ee[yt.length+1],Qn(W))}}finally{me(),Mt=!1,It=-1,_t=-1}let bt=ge=>Math.round(ge*1e3)/1e3;return Pt.total=bt(ee[0]),Pt.base=bt(ee[yt.length+1]),Pt.gi=bt(ee[0]-ee[1]),Pt.sun=bt(ee[0]-ee[2]),Pt.shafts=bt(ee[0]-ee[3]),Pt.bloom=bt(ee[0]-ee[4]),Pt},async calibrate(I){let W=I&&I.budgetMs||8,it=Math.max(2,(I&&I.frames||24)&-2),yt=I&&I.gapMs!=null?Math.max(0,+I.gapMs||0):60,Pt=I&&I.tiers||["high","med","low"],jt=H,me={budgetMs:W,pick:jt};if(st||h.isContextLost()||!Pt.length)return jt;let ee=Pt[Pt.length-1],bt=!!(M&&M.software)&&!(I&&I.measure===!0);bt&&(me.software=!0),Mt=!0;try{for(let Pe of bt?[]:Pt){Pn(Pe),Mn._frame(),fn();let wn=performance.now();Mn._frame(),fn();let Ie=performance.now()-wn;if(Ie<W*6&&(Ie=Qn(4)),Ie<W*4){Ie=1/0;for(let bn=0;bn<3&&(Ie=Math.min(Ie,Qn(it)),!(Ie<W*.6||st||h.isContextLost()));bn++)Mt=!1,await new Promise(Me=>setTimeout(Me,yt)),Mt=!0}if(me[Pe]=Math.round(Ie*100)/100,Ie<W){ee=Pe;break}if(st||h.isContextLost())break}}finally{Mt=!1,It=-1,_t=-1}me.pick=ee,re.calibration=me;let ge=!(I&&I.apply===!1);return Pn(ge?ee:jt),ge&&I&&I.auto?Mn.setAutoQuality({floor:Pt[Pt.length-1],ceil:Pt[0]}):ge&&Zt.set(!1),ee},settle(I=8,W=!0){if(st||h.isContextLost())return 0;W&&gn(),Tt=!0;try{for(let it=0;it<I;it++)Mn._frame()}finally{Tt=!1}return Vt=I>=8&&W,I},setGuardBand(I){rt=Math.max(0,Math.min(128,I|0)),rt===0&&!st&&(b.freeWide(),Lt&&(Lt.dispose(),Lt=null)),It=-1,_t=-1},get guardBand(){return rt},setProfile(I,W){Rt=!!I,W!==void 0&&(al=Math.max(1,W|0))},setScale(I){Dt=I>0?I:0},preloadPalette(I,W){let it=()=>{if(st)return;let yt=U.resolve(I);yt&&(re.lutBuildMs=yt.buildMs)};if(W&&W.async)return Lc(I,W).then(it);it()},clientToView(I,W){let it=t.getBoundingClientRect(),yt=G.layout,Pt=it.width>0?t.width/it.width:1,jt=it.height>0?t.height/it.height:1;return{x:((I-it.left)*Pt-yt.x)/yt.scale,y:((W-it.top)*jt-yt.y)/yt.scale}},get contextLost(){return st},dispose(){if(t.removeEventListener("webglcontextlost",H0),t.removeEventListener("webglcontextrestored",W0),Lo&&Lo.disconnect(),!st){for(let I of["sun","gi","shafts","bloom"]){let W=v[I];if(W.pass&&typeof W.pass.dispose=="function")try{W.pass.dispose()}catch{}}y.dispose(),S.dispose(),P.dispose(),b.dispose(),q.dispose(),D.dispose(),U.dispose(),G.dispose(),Lt&&Lt.dispose(),ye&&(ye.dispose(),ye=null),B&&typeof B.dispose=="function"&&B.dispose(),Z&&Z.dispose(),h.deleteTexture(Q),h.deleteTexture(K)}}};return ae(),Mn}function xu(t,e=1,n){let r=n||document.createElement("canvas"),a=Math.max(1,Math.round(e));if(r.width=t.width,r.height=t.height,r.getContext("2d").putImageData(new ImageData(new Uint8ClampedArray(t.data.buffer,t.data.byteOffset,t.data.length),t.width,t.height),0,0),a===1)return r.toDataURL("image/png");let o=document.createElement("canvas");o.width=t.width*a,o.height=t.height*a;let i=o.getContext("2d");return i.imageSmoothingEnabled=!1,i.drawImage(r,0,0,o.width,o.height),o.toDataURL("image/png")}var ka,Aa,iu,su,lu,cu,fu,xs,C1,B1,dt,On,Ee,uu,j1,X1,hu,ms,si,ru,au,ou,q1,mu,pu,Ql=Qe(()=>{Wn();Vn();uo();vl();cn();Ca();ea();Yc();Sl();kl();Ll();wf();ba();fe();Dl();Tf();ql();Hl();eu();Vl();Zl();ba();ka=1,Aa=1<<29,iu=640,su=360,lu=48,cu=Object.freeze(["final","prelut","albedo","depth","normal","emissive","occluder","scene","sun","gi","shafts","fog","light","lightstops","hdr","bloom","haze","material","occlusion","shadow"]),fu=Object.freeze(["sun","gi","shafts","bloom"]),xs={sun:Xl,gi:hs,shafts:Wl,bloom:Kl},C1={sun:!0,gi:!1,shafts:!1,bloom:!1};B1=t=>xs[t]??null,dt=(t,e)=>typeof t=="number"&&t===t?t:e,On=(t,e,n,r,a)=>{e&&e.length>=3?(t[0]=e[0],t[1]=e[1],t[2]=e[2]):(t[0]=n,t[1]=r,t[2]=a)},Ee=Object.freeze({}),uu=.5,j1=Object.freeze([.2,.2,.2]),X1=Object.freeze([1,1,1]),hu=.5,ms=Object.freeze({width:2,minThick:10,solid:.3}),si=t=>.2126*t[0]+.7152*t[1]+.0722*t[2],ru=!1;au=[.635,.32,.15],ou=[1.1,.42,.15],q1=.55,mu=.85,pu=4});var il={version:1,size:[270,480],scene:[270,480],start:[.18,.66],seed:7,tones:"local",source:{kind:"brief"},palette:{colors:[2828894,5917322,11037338,15239802,16763274,11752478,14711327,16753980,16767370,16774089,3025493,4537717,6247572,8220590,10128066,2373706,3496042,4881018,6527626,8830110,1720422,2581130,3705006,5615314,9427178,3810325,5913120,8213552,11041352,13213802,2375722,3498042,5079624,6989918,9751678,1980454,3036726,4421706,6199902,8830074,7223824,11754516,15239711,16763230,16771496,5909520,11031576,16162876,2896956,4872294,7372944,11058376,14478578,4867192,8022686,11045556,14198964,15912372],ramps:{r1:[2828894,5917322,11037338,15239802,16763274],r2:[11752478,14711327,16753980,16767370,16774089],r3:[3025493,4537717,6247572,8220590,10128066],r4:[2373706,3496042,4881018,6527626,8830110],r5:[1720422,2581130,3705006,5615314,9427178],r6:[3810325,5913120,8213552,11041352,13213802],r7:[2375722,3498042,5079624,6989918,9751678],r8:[1980454,3036726,4421706,6199902,8830074],r9:[7223824,11754516,15239711,16763230,16771496],r10:[5909520,11031576,14711327,16162876,16763274],r11:[2896956,4872294,7372944,11058376,14478578],r12:[4867192,8022686,11045556,14198964,15912372]}},planes:[{name:"fore",depth:-1,value:[12,40]},{name:"play",depth:0,value:[15,85]},{name:"mid",depth:.5,value:[25,75]},{name:"far",depth:1,value:[30,65]},{name:"sky",depth:1,value:[20,95]}],shapes:[{id:"cloud-a",plane:"sky",role:"mass",shape:{box:[.04,.07,.36,.05],kind:"ellipse"},form:{kind:"flat"},material:{ramp:"r12",body:2,cast:"none"},tone:11045556},{id:"cloud-b",plane:"sky",role:"mass",shape:{box:[.5,.13,.44,.045],kind:"ellipse"},form:{kind:"flat"},material:{ramp:"r12",body:3,cast:"none"},tone:14198964},{id:"cloud-c",plane:"sky",role:"mass",shape:{box:[.1,.2,.28,.04],kind:"ellipse"},form:{kind:"flat"},material:{ramp:"r12",body:1,cast:"none"},tone:8022686},{id:"sun",plane:"sky",role:"accent",shape:{box:[.66,.19,.19,.105],kind:"ellipse"},form:{kind:"flat"},material:{ramp:"r2",body:3,emis:120,cast:"none"},tone:16767370},{id:"far-mountains",plane:"far",role:"mass",shape:{box:[0,.26,1,.21],edge:{kind:"step",amp:.28,cell:.11}},form:{kind:"relief"},material:{ramp:"r3",body:2,cast:"none"},tone:6247572},{id:"far-ridge",plane:"far",role:"mass",shape:{box:[0,.38,1,.09],edge:{kind:"step",amp:.3,cell:.07}},form:{kind:"relief"},material:{ramp:"r3",body:1,cast:"none"},tone:4537717},{id:"mid-bank",plane:"mid",role:"mass",shape:{box:[0,.425,1,.05]},form:{kind:"relief"},material:{ramp:"r4",body:2,pattern:{kind:"clumps",cell:.04},cast:"none"},tone:4881018},{id:"mid-trees-l",plane:"mid",role:"mass",shape:{box:[0,.33,.32,.115],edge:{kind:"scallop",amp:.3,cell:.06}},form:{kind:"relief"},material:{ramp:"r4",body:2,pattern:{kind:"clumps",cell:.035},cast:"none"},tone:4881018},{id:"mid-trees-r",plane:"mid",role:"mass",shape:{box:[.76,.34,.24,.105],edge:{kind:"scallop",amp:.3,cell:.07}},form:{kind:"relief"},material:{ramp:"r4",body:2,pattern:{kind:"clumps",cell:.035},cast:"none"},tone:4881018},{id:"water",plane:"play",role:"mass",shape:{box:[0,.46,1,.54]},form:{kind:"plane",pitch:64,horizon:.44},material:{ramp:"r5",body:3,pattern:{kind:"streaks",cell:.045},light:{reflect:.9,gloss:.95,receive:.55},cast:"form"},tone:5615314},{id:"dock",plane:"play",role:"mass",shape:{box:[0,.645,.46,.045]},form:{kind:"plane",pitch:52,horizon:.6},material:{ramp:"r6",body:2,pattern:{kind:"boards",cell:.05},cast:"form"},tone:8213552},{id:"dock-post-a",plane:"play",role:"mass",shape:{box:[.05,.68,.035,.14]},form:{kind:"round",of:"cylinder"},material:{ramp:"r6",body:1,cast:"form"},tone:5913120},{id:"dock-post-b",plane:"play",role:"mass",shape:{box:[.38,.68,.035,.17]},form:{kind:"round",of:"cylinder"},material:{ramp:"r6",body:1,cast:"form"},tone:5913120},{id:"lantern-post",plane:"play",role:"mass",shape:{box:[.405,.5,.022,.15]},form:{kind:"round",of:"cylinder"},material:{ramp:"r6",body:0,cast:"none"},tone:3810325},{id:"lantern",plane:"play",role:"accent",shape:{box:[.385,.465,.062,.045]},form:{kind:"relief"},material:{ramp:"r9",body:3,emis:110,cast:"none"},tone:16763230},{id:"bucket",plane:"play",role:"mass",shape:{box:[.265,.585,.085,.062]},form:{kind:"round",of:"cylinder"},material:{ramp:"r11",body:2,cast:"form"},tone:7372944},{id:"hero",plane:"play",role:"mass",shape:{box:[.13,.545,.17,.105]},form:{kind:"flat"},material:{ramp:"r10",body:2,cast:"none"},tone:14711327,figure:!0},{id:"fore-grass-l",plane:"fore",role:"mass",shape:{box:[0,.9,.42,.1],edge:{kind:"scallop",amp:.3,cell:.05}},form:{kind:"relief"},material:{ramp:"r7",body:3,pattern:{kind:"clumps",cell:.04},cast:"form"},tone:6989918},{id:"fore-grass-r",plane:"fore",role:"mass",shape:{box:[.66,.925,.34,.075],edge:{kind:"scallop",amp:.3,cell:.06}},form:{kind:"relief"},material:{ramp:"r7",body:2,pattern:{kind:"clumps",cell:.04},cast:"form"},tone:5079624},{id:"fore-reeds-l",plane:"fore",role:"mass",shape:{box:[0,.74,.055,.26],edge:{kind:"scallop",amp:.18,cell:.045}},form:{kind:"relief"},material:{ramp:"r8",body:2,pattern:{kind:"streaks",cell:.03},cast:"none"},tone:4421706},{id:"fore-reeds-r",plane:"fore",role:"mass",shape:{box:[.945,.7,.055,.3],edge:{kind:"scallop",amp:.18,cell:.05}},form:{kind:"relief"},material:{ramp:"r8",body:2,pattern:{kind:"streaks",cell:.03},cast:"none"},tone:4421706}],light:{key:{azimuth:65,elevation:16,behind:!1,color:16757611,intensity:.85},fill:{near:.38,far:.52},haze:{color:9071262,from:.12,to:.62},lamps:[{plane:"play",color:16753980,radius:.85,x:.74,y:.4},{plane:"play",color:16757611,radius:.34,x:.416,y:.487}],mirrors:[{axis:"y",line:.46,plane:"play"}]},motion:[{shape:"fore-reeds-l",op:"warp",field:"wind"},{shape:"fore-reeds-r",op:"warp",field:"wind"},{shape:"lantern",op:"flicker"},{shape:"water",op:"flow",field:"wind"}],regions:[{name:"sun-gloss",box:[.55,.46,.4,.3],shape:"water"},{name:"far-haze",box:[0,.28,.45,.18],shape:"far-mountains"},{name:"dock-cat",box:[.02,.5,.44,.2],shape:"dock"}]};var qr=.016666666666666666,md=5;function J0(t){let e=t.step??qr,n=e*1e3,r=t.maxSteps??md,a=t.update,s=t.render??(()=>{}),o=t.frozenUpdate??null,i=t.now??(()=>globalThis.performance.now()),l=globalThis,c=t.raf??(typeof l.requestAnimationFrame=="function"?p=>l.requestAnimationFrame(p):p=>setTimeout(()=>p(i()),16)),f=t.caf??(typeof l.cancelAnimationFrame=="function"?p=>l.cancelAnimationFrame(p):p=>clearTimeout(p)),u=0,d=0,m=!1,x=-1,E=null;function _(){if(z.tick++,z.hitstopLeft>0){z.hitstopLeft--,o&&o(e);return}a(e),z.frame++,z.time=z.frame*e,d>0&&--d===0&&(z.timeScale=1)}function w(p){if(!z.running)return;E=c(w);let h=x<0?n:p-x;x=p,z.advance(h)}let z={running:!1,paused:!1,frame:0,tick:0,time:0,alpha:0,timeScale:1,hitstopLeft:0,stats:{stepsLastFrame:0,droppedMs:0,frames:0},start(){z.running||(z.running=!0,x=-1,E=c(w))},stop(){z.running=!1,E!==null&&f(E),E=null},pause(p=!0){z.paused=p,p||(u=0)},resume(){z.pause(!1)},step(p=1){for(let h=0;h<p;h++)_();u=0,z.alpha=0,s(0)},hitstop(p){p>z.hitstopLeft&&(z.hitstopLeft=p|0)},slowMo(p,h){z.timeScale=p>0?p:1,d=Math.max(0,h|0),d===0&&(z.timeScale=1)},resetAccumulator(){u=0,x=-1,m=!0},advance(p){let h=0;if(!z.paused){let M=p<0?0:p>250?250:p;for(Math.abs(M-n)<1.5?M=n:Math.abs(M-n*.5)<1?M=n*.5:Math.abs(M-n*2)<2&&(M=n*2),u+=M*z.timeScale,m=!1;u>=n-1e-6&&h<r;){if(_(),h++,m){u=0;break}u-=n}m=!1,u<0&&(u=0),u>=n&&(z.stats.droppedMs+=u-u%n,u%=n),z.alpha=u/n}return z.stats.stepsLastFrame=h,z.stats.frames++,s(z.paused?0:z.alpha),h}};return z}fe();function kr(t){let e=t>>>0,n=()=>{e=e+1831565813>>>0;let r=e;return r=Math.imul(r^r>>>15,r|1),r^=r+Math.imul(r^r>>>7,r|61),((r^r>>>14)>>>0)/4294967296};return Object.assign(n,{range:(r,a)=>r+(a-r)*n(),int:(r,a)=>r+Math.floor(n()*(a-r+1)),chance:r=>n()<r,pick:r=>r[Math.floor(n()*r.length)],signed:()=>n()*2-1,fork:(r=0)=>kr(Math.imul(e^2654435769,2246822507)+r*3266489909>>>0)})}function Oe(t,e,n=0){let r=(Math.imul(t|0,668265261)^Math.imul(e|0,374761393)^Math.imul(n|0,2654435761))>>>0;return r=Math.imul(r^r>>>15,739982445)>>>0,r=Math.imul(r^r>>>12,695872825)>>>0,((r^r>>>15)>>>0)/4294967296}var Xi=(t,e=0)=>Oe(t,20973,e);function to(t){let e=2166136261;for(let n=0;n<t.length;n++)e^=t.charCodeAt(n),e=Math.imul(e,16777619);return e>>>0}function Tn(t,e,n=0){let r=Math.floor(t),a=Math.floor(e),s=t-r,o=e-a;s=s*s*(3-2*s),o=o*o*(3-2*o);let i=Math.imul(n|0,2654435761),l=Math.imul(r|0,668265261),c=Math.imul(r+1|0,668265261),f=Math.imul(a|0,374761393),u=Math.imul(a+1|0,374761393),d=(l^f^i)>>>0;d=Math.imul(d^d>>>15,739982445)>>>0,d=Math.imul(d^d>>>12,695872825)>>>0;let m=((d^d>>>15)>>>0)/4294967296;d=(c^f^i)>>>0,d=Math.imul(d^d>>>15,739982445)>>>0,d=Math.imul(d^d>>>12,695872825)>>>0;let x=((d^d>>>15)>>>0)/4294967296;d=(l^u^i)>>>0,d=Math.imul(d^d>>>15,739982445)>>>0,d=Math.imul(d^d>>>12,695872825)>>>0;let E=((d^d>>>15)>>>0)/4294967296;d=(c^u^i)>>>0,d=Math.imul(d^d>>>15,739982445)>>>0,d=Math.imul(d^d>>>12,695872825)>>>0;let _=((d^d>>>15)>>>0)/4294967296;return m+(x-m)*s+(E-m)*o+(m-x-E+_)*s*o}var ec=()=>({f1:9,f2:9,id:0,dx:0,dy:0});var p2=Math.PI*2;var y2=Math.PI*2,Io=(t,e,n)=>t<e?e:t>n?n:t,nc=t=>t<0?0:t>1?1:t,Oo=(t,e,n)=>t+(e-t)*n;var Na=(t,e,n)=>t<e?Math.min(t+n,e):Math.max(t-n,e);var No=(t,e)=>1-Math.exp(-t*e);var ll=(t,e,n)=>(t&255)<<16|(e&255)<<8|n&255;var eo=t=>{let e=t/255;return e<=.04045?e/12.92:Math.pow((e+.055)/1.055,2.4)},no=t=>{let e=t<=.0031308?t*12.92:1.055*Math.pow(t,.4166666666666667)-.055;return Math.round(nc(e)*255)};function rc(t,e,n){let r=eo(t),a=eo(e),s=eo(n),o=Math.cbrt(.4122214708*r+.5363325363*a+.0514459929*s),i=Math.cbrt(.2119034982*r+.6806995451*a+.1073969566*s),l=Math.cbrt(.0883024619*r+.2817188376*a+.6299787005*s);return[.2104542553*o+.793617785*i-.0040720468*l,1.9779984951*o-2.428592205*i+.4505937099*l,.0259040371*o+.7827717662*i-.808675766*l]}function ac(t,e,n){let r=Math.pow(t+.3963377774*e+.2158037573*n,3),a=Math.pow(t-.1055613458*e-.0638541728*n,3),s=Math.pow(t-.0894841775*e-1.291485548*n,3);return[no(4.0767416621*r-3.3077115913*a+.2309699292*s),no(-1.2684380046*r+2.6097574011*a-.3413193965*s),no(-.0041960863*r-.7034186147*a+1.707614701*s)]}var $r=t=>rc(t>>16&255,t>>8&255,t&255);function Do(t,e,n){let r=ac(t,e,n);return ll(r[0],r[1],r[2])}var xa=(t,e=1)=>[eo(t>>16&255)*e,eo(t>>8&255)*e,eo(t&255)*e],cl=t=>ll(no(t[0]),no(t[1]),no(t[2]));function oc(){let t=new Map,e=[],n=new Map,r=0,a=0,s={history:[],on(o,i){let l=t.get(o);return t.set(o,l?[...l,i]:[i]),()=>s.off(o,i)},once(o,i){let l=(c,f)=>{s.off(o,l),i(c,f)};return s.on(o,l)},off(o,i){let l=t.get(o);if(!l)return;let c=l.indexOf(i);c<0||(l.length===1?t.delete(o):t.set(o,l.filter((f,u)=>u!==c)))},onAny(o){return e=[...e,o],()=>{e=e.filter(i=>i!==o)}},emit(o,i){a++,n.set(o,(n.get(o)||0)+1),r>0&&(s.history.push({type:o,payload:i,seq:a}),s.history.length>r&&s.history.splice(0,s.history.length-r));let l=t.get(o);if(l)for(let f=0;f<l.length;f++)l[f](i,o);let c=e;for(let f=0;f<c.length;f++)c[f](i,o)},record(o=256){r=o,o===0&&(s.history.length=0)},count(o){return n.get(o)||0},clear(){t.clear(),e=[],n.clear(),s.history.length=0}};return s}var fl=Object.freeze(["left","right","up","down","confirm","cancel","pause"]),ul={ArrowLeft:["left"],KeyA:["left"],ArrowRight:["right"],KeyD:["right"],ArrowUp:["up"],KeyW:["up"],ArrowDown:["down"],KeyS:["down"]},hl={12:["up"],13:["down"],14:["left"],15:["right"]},$i=Object.freeze({platformer:Object.freeze({actions:Object.freeze([...fl,"jump","attack","dash","interact"]),keys:Object.freeze({...ul,KeyZ:["jump","confirm"],Space:["jump","confirm"],KeyK:["jump","confirm"],KeyX:["attack","cancel"],KeyJ:["attack"],KeyC:["dash"],ShiftLeft:["dash"],KeyL:["dash"],KeyE:["interact"],Enter:["confirm","interact"],NumpadEnter:["confirm","interact"],Escape:["pause","cancel"],Backspace:["cancel"],KeyP:["pause"]}),padButtons:Object.freeze({...hl,0:["jump","confirm"],1:["dash","cancel"],2:["attack"],3:["interact"],5:["dash"],9:["pause"]})}),menu:Object.freeze({actions:fl,keys:Object.freeze({...ul,Enter:["confirm"],NumpadEnter:["confirm"],Space:["confirm"],KeyZ:["confirm"],Escape:["cancel","pause"],Backspace:["cancel"],KeyX:["cancel"]}),padButtons:Object.freeze({...hl,0:["confirm"],1:["cancel"],9:["pause"]})}),topdown:Object.freeze({actions:Object.freeze([...fl,"primary","secondary","interact"]),keys:Object.freeze({...ul,Space:["primary","confirm"],KeyZ:["primary","confirm"],KeyJ:["primary"],KeyX:["secondary","cancel"],KeyK:["secondary"],ShiftLeft:["secondary"],KeyE:["interact"],Enter:["confirm","interact"],NumpadEnter:["confirm","interact"],Escape:["pause","cancel"],Backspace:["cancel"]}),padButtons:Object.freeze({...hl,0:["primary","confirm"],1:["cancel"],2:["secondary"],3:["interact"],9:["pause"]})})}),g2=$i.platformer.actions,b2=$i.platformer.keys,_2=$i.platformer.padButtons,xd=.35,yd=.55,ic=60,qi=1e9;function sc(t={}){let e=typeof t.preset=="object"?t.preset:$i[t.preset??"platformer"];if(!e)throw new Error(`createInput: unknown preset ${String(t.preset)}`);let n=t.actions??e.actions,r=t.extraActions?[...n,...t.extraActions.filter(tt=>!n.includes(tt))]:n,a=r.length;if(a>31)throw new Error("createInput: at most 31 actions (they are bits of an int mask)");let s=t.deadzoneX??xd,o=t.deadzoneY??yd,i=Object.create(null);for(let tt=0;tt<a;tt++)i[r[tt]]=tt;let l=tt=>{let Nt=0;for(let R of tt)i[R]!==void 0&&(Nt|=1<<i[R]);return Nt},c=new Map;for(let[tt,Nt]of Object.entries({...t.keys??e.keys,...t.extraKeys??{}}))c.set(tt,l(Nt));let f=[];for(let[tt,Nt]of Object.entries(t.padButtons??e.padButtons))f.push([Number(tt),l(Nt)]);let u=tt=>i[tt]===void 0?0:1<<i[tt],d=u("left"),m=u("right"),x=u("up"),E=u("down"),_=globalThis,w=t.getGamepads??(_.navigator&&typeof _.navigator.getGamepads=="function"?()=>_.navigator.getGamepads():null),z=new Set,p=new Int16Array(a),h=0,M=0,y=new Int32Array(a),S=0,P=0,b=new Float64Array(a).fill(qi),q=null,D=0,U=!1,G=!1,Z=null,Q=-1,K=-1,B=0,j=!1,g=0,v=!1,A="mouse",N=!1,$=0,H=0,X=!1,nt=0,T=!1,F=null,C=null,V=!1,st=0,At=0,Rt=[],Bt=0,Dt=0,Et=tt=>{if(!C)return;let Nt=C(tt.clientX,tt.clientY);Q=Nt.x,K=Nt.y,v=!0,tt.pointerType==="pen"||tt.pointerType==="touch"?A=tt.pointerType:A="mouse"},vt=[["pointermove",Et],["pointerdown",tt=>{if(Et(tt),(tt.button===0||tt.button===void 0)&&(B|=1,j=!0),tt.target&&typeof tt.target.setPointerCapture=="function"&&tt.pointerId!==void 0)try{tt.target.setPointerCapture(tt.pointerId)}catch{}}],["pointerup",tt=>{Et(tt),(tt.button===0||tt.button===void 0)&&(B&=-2)}],["pointerleave",()=>{B&1||(v=!1)}],["pointercancel",()=>{B=0,v=!1}],["wheel",tt=>{g+=Number(tt.deltaY)||0}]];function Gt(){let tt=gt.pointer,Nt,R,O;N?(Nt=$,R=H,nt>0?(O=!0,nt--):O=X,tt.inside=!0,tt.type="script",tt.wheel=0):(Nt=Q,R=K,O=!gt.suspended&&((B&1)!==0||j),tt.inside=v,tt.type=A,tt.wheel=g),j=!1,g=0,tt.moved=Nt!==tt.x||R!==tt.y,tt.x=Nt,tt.y=R,tt.pressed=O&&!T,tt.released=!O&&T,tt.down=O,T=O}let wt=(tt,Nt)=>{if(tt!==void 0)if(typeof tt=="string")Nt(tt);else for(let R=0;R<tt.length;R++)Nt(tt[R])},Ht=tt=>tt.at!==void 0?Math.max(0,Math.round(tt.at)):Math.max(0,Math.round((tt.t??0)*ic));function Y(tt){wt(tt.release,Nt=>gt.script.release(Nt)),wt(tt.hold,Nt=>gt.script.hold(Nt)),wt(tt.tap,Nt=>gt.script.tap(Nt,tt.ticks??1)),tt.pointer===null?N=!1:tt.pointer&&gt.script.pointerTo(tt.pointer[0],tt.pointer[1]),tt.down!==void 0&&gt.script.pointerButton(!!tt.down),tt.click&&gt.script.click(tt.click[0],tt.click[1],tt.ticks??2),tt.stick===null?gt.script.stick(null):tt.stick&&gt.script.stick(tt.stick[0],tt.stick[1])}function ct(){if(Bt>=Rt.length)return;let tt=gt.frame-Dt;for(;Bt<Rt.length&&Ht(Rt[Bt])<=tt;)Y(Rt[Bt++]);gt.script.timelineDone=Bt>=Rt.length}let ht=tt=>{tt.ctrlKey||tt.metaKey||tt.altKey||gt.handleKey(tt.code,!0)&&tt.preventDefault&&tt.preventDefault()},lt=tt=>{gt.handleKey(tt.code,!1)},at=()=>{z.clear(),p.fill(0),h=0};function ut(){if(!w)return 0;let tt=0,Nt=0,R=0,O=w();if(!O)return 0;for(let ft=0;ft<O.length;ft++){let It=O[ft];if(!It||It.connected===!1)continue;let _t=It.buttons;for(let St=0;St<f.length;St++){let Ut=_t[f[St][0]];Ut&&(Ut.pressed||Ut.value>.5)&&(tt|=f[St][1])}let Mt=It.axes[0]||0,Tt=It.axes[1]||0;Math.abs(Mt)>Math.abs(Nt)&&(Nt=Mt),Math.abs(Tt)>Math.abs(R)&&(R=Tt)}return gt.stickX=Math.abs(Nt)<s?0:Math.sign(Nt)*(Math.abs(Nt)-s)/(1-s),gt.stickY=Math.abs(R)<o?0:Math.sign(R)*(Math.abs(R)-o)/(1-o),Nt<=-s&&(tt|=d),Nt>=s&&(tt|=m),R<=-o&&(tt|=x),R>=o&&(tt|=E),tt}let pt=tt=>{let Nt=i[tt];return Nt===void 0?0:1<<Nt},gt={actions:r,stickX:0,stickY:0,mask:0,frame:0,lastDevice:"keyboard",suspended:!1,update(){ct(),P=S;let tt=0;if(q)tt=q[D++]|0,D>=q.length&&(U?D=0:(q=null,gt.script.playing=!1));else{let R=0;if(!gt.suspended){let ft=h;for(let _t=0;_t<a;_t++)p[_t]>0&&(ft|=1<<_t);let It=ut();V&&(It&=~(d|m|x|E)),It&~P?gt.lastDevice="gamepad":ft&~P&&(gt.lastDevice="keyboard"),R=ft|It}let O=M;for(let ft=0;ft<a;ft++)y[ft]>0&&(O|=1<<ft,y[ft]--);V&&(gt.stickX=st,gt.stickY=At,st<=-s&&(O|=d),st>=s&&(O|=m),At<=-o&&(O|=x),At>=o&&(O|=E)),O&~P&&(gt.lastDevice="script"),tt=R|O}h=0,S=tt,gt.mask=S;let Nt=S&~P;for(let R=0;R<a;R++)Nt&1<<R?b[R]=0:b[R]<qi&&b[R]++;G&&gt.script.recording.push(S),Gt(),gt.frame++},down(tt){return(S&pt(tt))!==0},pressed(tt){return(S&~P&pt(tt))!==0},released(tt){return(~S&P&pt(tt))!==0},buffered(tt,Nt){let R=i[tt];return R===void 0?!1:b[R]<Nt*ic-1e-6},consume(tt){let Nt=i[tt];Nt!==void 0&&(b[Nt]=qi)},has(tt){return i[tt]!==void 0},axisX(){return(S&m?1:0)-(S&d?1:0)},axisY(){return(S&E?1:0)-(S&x?1:0)},any(){return(S&~P)!==0},script:{recording:[],playing:!1,hold(tt){M|=pt(tt)},release(tt){M&=~pt(tt);let Nt=i[tt];Nt!==void 0&&(y[Nt]=0)},tap(tt,Nt=1){let R=i[tt];R!==void 0&&(y[R]=Math.max(1,Nt|0))},releaseAll(){M=0,y.fill(0),X=!1,nt=0},record(tt=!0){G=tt,tt&&(gt.script.recording=[])},play(tt,Nt=!1){q=tt.length?tt:null,D=0,U=Nt,gt.script.playing=!!q},timelineDone:!0,timeline(tt){let Nt=Array.from(tt||[]);for(let R of Nt)for(let O of["hold","release","tap"])wt(R[O],ft=>{if(i[ft]===void 0)throw new Error(`input timeline: unknown action "${ft}" (have: ${r.join(" ")})`)});Rt=Nt.map((R,O)=>({s:R,i:O,k:Ht(R)})).sort((R,O)=>R.k-O.k||R.i-O.i).map(R=>R.s),Bt=0,Dt=gt.frame,gt.script.timelineDone=Rt.length===0},pointerTo(tt,Nt){N=!0,$=+tt,H=+Nt},pointerButton(tt){N=!0,X=!!tt,tt||(nt=0)},click(tt,Nt,R=2){N=!0,$=+tt,H=+Nt,X=!1,nt=Math.max(1,R|0)},stick(tt,Nt=0){if(tt===null){V=!1,gt.stickX=0,gt.stickY=0;return}V=!0,st=Math.max(-1,Math.min(1,+tt||0)),At=Math.max(-1,Math.min(1,+Nt||0))},pointerOff(){N=!1,X=!1,nt=0}},pointer:{x:-1,y:-1,down:!1,pressed:!1,released:!1,moved:!1,inside:!1,wheel:0,type:"mouse",attach(tt,Nt){gt.pointer.detach(),F=tt,C=Nt;for(let[R,O]of vt)tt.addEventListener(R,O,R==="wheel"?{passive:!0}:void 0)},detach(){if(F){for(let[tt,Nt]of vt)F.removeEventListener(tt,Nt);F=null,C=null}},feed(tt,Nt,R){R&1&&!(B&1)&&(j=!0),Q=tt,K=Nt,B=R|0,v=!0}},attach(tt){gt.detach(),Z=tt,tt.addEventListener("keydown",ht),tt.addEventListener("keyup",lt),tt.addEventListener("blur",at)},detach(){Z&&(Z.removeEventListener("keydown",ht),Z.removeEventListener("keyup",lt),Z.removeEventListener("blur",at),Z=null)},handleKey(tt,Nt){let R=c.get(tt);if(R===void 0)return!1;if(Nt){if(!z.has(tt)){z.add(tt);for(let O=0;O<a;O++)R&1<<O&&p[O]++;h|=R}}else if(z.delete(tt))for(let O=0;O<a;O++)R&1<<O&&p[O]>0&&p[O]--;return!0},reset(){at(),M=0,y.fill(0),Rt=[],Bt=0,gt.script.timelineDone=!0,N=!1,X=!1,nt=0,V=!1,B=0,j=!1,g=0,T=!1,gt.pointer.down=gt.pointer.pressed=gt.pointer.released=!1,S=P=0,gt.mask=0,b.fill(qi),q=null,gt.script.playing=!1}},qt=t.source!==void 0?t.source:typeof _.window<"u"?_.window:null;return qt&&gt.attach(qt),gt}Ql();cn();uo();Nr();Vn();vl();Wn();fe();ba();cn();ea();fe();var G1=new Float32Array(256);for(let t=0;t<256;t++){let e=t/255;G1[t]=e<=.04045?e/12.92:Math.pow((e+.055)/1.055,2.4)}var zy=Math.PI*2;var Ly=new Float32Array(128);ba();Sl();Ll();Dl();ql();Hl();Vl();Zl();var qe=Object.freeze({EMPTY:0,SOLID:1,ONEWAY:2,LADDER:3,SLOPE_R:4,SLOPE_L:5,HAZARD:6,WATER:7,WATER_SURFACE:8,CRUMBLE:9,BREAKABLE:10}),Ny=Object.freeze({".":[qe.EMPTY,0]," ":[qe.EMPTY,0],"#":[qe.SOLID,1],"-":[qe.ONEWAY,1],H:[qe.LADDER,0]});var Dr=t=>t===qe.SOLID||t===qe.CRUMBLE||t===qe.BREAKABLE;Nr();fe();cn();var W1=t=>t>=na?255:hn(t),V1=pn.behind,Pr=()=>typeof performance<"u"?performance.now():Date.now();function Y1(t,e,n,r,a,s){return[Math.ceil(Math.max(0,t-a)*n)+a,Math.ceil(Math.max(0,e-s)*r)+s]}var Mu=(t,e,n)=>e*t+n/2*(1-t);function*K1(t){let e=Pr(),n=Ln(),r=t.view??[n.w,n.h],a=t.grid??null,s=a?a.pxW:(t.size??r)[0],o=a?a.pxH:(t.size??r)[1],i=(t.seed??(a?a.seed:1))>>>0,l=kr(i),c=t.budgetMs??0,f=Pr(),u=[],d=[],m=[],x=new Uint8Array(s*o),E={},_={};for(let j of t.layers){if(E[j.name])throw new Error(`bakeScene: duplicate layer "${j.name}"`);let g=Array.isArray(j.parallax)?j.parallax[0]:j.parallax,v=Array.isArray(j.parallax)?j.parallax[1]:j.parallax,[A,N]=j.size??(g===1&&v===1?[s,o]:Y1(s,o,g,v,r[0],r[1])),$=new va(A,N);$.view=r;let H=j.brush??{};$.brush({z:H.z??j.z,occ:H.occ??(g===1&&j.z<=V1?255:0),emis:H.emis??0,nx:H.nx??0,ny:H.ny??0}),E[j.name]=$,_[j.name]={...j,px:g,py:v,zb:W1(j.z)},j.z>=na&&j.z<1&&u.push(`layer "${j.name}" at z ${j.z} is SKY (z \u2265 ${na} \u2192 byte 255: unlit, unfogged); a lit, fogged far layer needs z < ${na}`)}for(let j=1;j<t.layers.length;j++)for(let g=0;g<j;g++)Math.abs(t.layers[j].z-t.layers[g].z)<.045&&u.push(`layers "${t.layers[g].name}" and "${t.layers[j].name}" have z closer than 0.045: the renderer may merge their scroll classes`);let w=j=>{let g=_[j];if(!g)throw new Error(`bakeScene: no layer "${j}"`);return g},z=new Set,p={seed:i,stage:"",rng:l,fork:j=>l.fork(typeof j=="string"?to(j):j),view:r,width:s,height:o,grid:a,surface:null,layers:E,defs:_,toLayerX:(j,g)=>Mu(w(j).px,g,r[0]),toLayerY:(j,g)=>Mu(w(j).py,g,r[1]),toLayer:(j,g,v)=>[p.toLayerX(j,g),p.toLayerY(j,v)],fromLayer:(j,g,v)=>{let A=w(j);return[(g-r[0]/2*(1-A.px))/A.px,(v-r[1]/2*(1-A.py))/A.py]},keep:(j,g)=>{j|=0,g|=0,j>=0&&g>=0&&j<s&&g<o&&(x[g*s+j]=1)},addLight:j=>{d.push(j)},addDynamic:j=>{m.push(j)},due:()=>c>0&&Pr()-f>=c,warn:j=>{z.has(j)||(z.add(j),u.push(j))},data:t.data??{}},h={};function*M(j,g){let v=Pr(),A=0,N=g();if(N&&typeof N.next=="function")for(;;){let $=N.next();if($.done){N=$.value;break}A+=Pr()-v,(yield)!==!1&&(f=Pr()),v=Pr()}return A+=Pr()-v,h[j]=(h[j]??0)+A,N}a&&(p.surface=yield*M("surface",()=>em(a,p.due)));let y={},S=()=>{let j=0;for(let g in E)j+=E[g].rejected;return j};for(let j of t.stages){p.stage=j.name,p.rng=l.fork(to(j.name));let g=p.rng;p.fork=N=>g.fork(typeof N=="string"?to(N):N);let v=S();yield*M(j.name,()=>j.paint(p));let A=S()-v;A>0&&(y[j.name]=(y[j.name]??0)+A),yield j.name}p.stage="finish";let P=0,b=0,q=0,D=0,U=Pr();for(let j of t.layers){if(!j.finish)continue;let g=j.finish===!0?{}:j.finish,v=E[j.name],A=v.w===s&&v.h===o,N=A?x:null;if(g.join!==!1&&(P+=wu(v,N),P+=wu(v,N)),g.despeckle&&a&&p.surface&&A){let $=typeof g.despeckle=="object"?g.despeckle:{};D+=nm(v,p.surface.solid,N,$.zMin??1,$.zMax??255).orphans}g.normals!==!1&&(b+=rm(v,g.bevelRadius??2,g.bevelDepthGap??10,0,v.h,g.thinFlat!==!1)),g.normals!==!1&&g.joinNormals!==!1&&(q+=am(v)),p.due()&&(yield,f=Pr())}h.finish=Pr()-U;let G=[],Z={};for(let j of t.layers){let g=E[j.name],v=om(g);if(Z[j.name]={w:g.w,h:g.h,filled:v},v===0&&!t.keepEmpty)continue;let A=_[j.name];G.push(g.toLayer(j.name,j.z,[A.px,A.py]))}let Q={};for(let j of t.layers){let g=_[j.name];if(g.px!==1||g.py!==1)continue;let v=Q1(E[j.name]);if(v>0&&(Q[j.name]=v),v>=Z1){let A=`layer "${j.name}": ${Math.round(v*100)} % of its px are back-wall depth (z \u2265 ${gu.toFixed(2)}) with occ 255 \u2014 an occluder the size of a wall. Lights in front of it show hard star-shaped cores and the wall stays dark. Back walls, panels and fixtures behind the actors take occ 0: brush({ z: Z.WALL, occ: 0 }) (a parallax-1 layer starts at occ 255).`;u.push(A),typeof console<"u"&&console.warn(`[bake] ${A}`)}}let K=0;for(let j in h)K+=h[j];h.total=K;let B=s*o/(r[0]*r[1]);return{layers:G,buffers:E,surface:p.surface,lights:d,dynamic:m,ctx:p,stats:{ms:h,screens:B,msPerScreen:K/Math.max(1e-6,B),joined:P,bevelPx:b,normalsJoined:q,orphans:D,layers:Z,warnings:u,hidden:y,wallOcc:Q}}}var gu=pn.Z.WALL-.04,Z1=.08;function Q1(t){let e=hn(gu),n=hn(pn.playMax+.02),r=t.albedo,a=t.aux,s=t.w*t.h,o=0;for(let i=0;i<s;i++){let l=a[i*4];l>=e&&l<=n&&r[i*4+3]>=128&&o++}return s>0?o/s:0}function bu(t){let e=K1({...t,budgetMs:0});for(;;){let n=e.next();if(n.done)return n.value}}function _u(t,e,n={}){let r=n.play??"SURFACE",a=e??t.bands.filter(o=>o.parallax!==1&&o.z<.97||o.name===r).map(o=>o.name),s=[];for(let o of a){let i=t.bands.find(l=>l.name===o);if(!i)throw new Error(`layersFromDepth: no band ${o}`);s.push({name:o.toLowerCase(),z:i.z,parallax:i.parallax,finish:o===r})}return s.sort((o,i)=>i.z-o.z)}var J1=Object.freeze({top:!0,bottom:!0,left:!0,right:!0});function*tm(t,e,n,r,a){let s=e*n,o=new Uint8Array(s),i=new Uint8Array(s);r()&&(yield);let l=new Uint8Array(s),c=new Uint8Array(s);r()&&(yield);let f=n>512?31:63;for(let w=0;w<e;w++){let z=a.top?200:0;for(let p=0,h=w;p<n;p++,h+=e)z=t[h]?z<255?z+1:255:0,o[h]=z;z=a.bottom?200:0;for(let p=n-1,h=(n-1)*e+w;p>=0;p--,h-=e)z=t[h]?z<255?z+1:255:0,i[h]=z;(w&f)===f&&r()&&(yield)}for(let w=0;w<n;w++){let z=a.left?200:0;for(let p=0,h=w*e;p<e;p++,h++)z=t[h]?z<255?z+1:255:0,l[h]=z;z=a.right?200:0;for(let p=e-1,h=w*e+e-1;p>=0;p--,h--)z=t[h]?z<255?z+1:255:0,c[h]=z;(w&31)===31&&r()&&(yield)}r()&&(yield);let u=e+2,d=n+2,m=new Uint16Array(u*d),x=function*(){for(let w=1;w<=n;w++){(w&31)===0&&r()&&(yield);for(let z=1,p=w*u+1;z<=e;z++,p++){let h=m[p];if(h===0)continue;let M=m[p-1]+3;M<h&&(h=M),M=m[p-u]+3,M<h&&(h=M),M=m[p-u-1]+4,M<h&&(h=M),M=m[p-u+1]+4,M<h&&(h=M),m[p]=h}}for(let w=n;w>=1;w--){(w&31)===0&&r()&&(yield);for(let z=e,p=w*u+e;z>=1;z--,p--){let h=m[p];if(h===0)continue;let M=m[p+1]+3;M<h&&(h=M),M=m[p+u]+3,M<h&&(h=M),M=m[p+u+1]+4,M<h&&(h=M),M=m[p+u-1]+4,M<h&&(h=M),m[p]=h}}},E=new Uint8Array(s),_=new Uint8Array(s);r()&&(yield),m.fill(6e4),a.top||m.fill(0,0,u),a.bottom||m.fill(0,(d-1)*u,d*u);for(let w=0;w<d;w++)a.left||(m[w*u]=0),a.right||(m[w*u+u-1]=0);for(let w=0;w<n;w++){for(let z=0,p=w*e,h=(w+1)*u+1;z<e;z++,p++,h++)m[h]=t[p]?6e4:0;(w&127)===127&&r()&&(yield)}r()&&(yield),yield*x(),r()&&(yield);for(let w=0;w<n;w++){for(let z=0,p=w*e,h=(w+1)*u+1;z<e;z++,p++,h++){let M=(m[h]+1)/3|0;E[p]=M>255?255:M}(w&127)===127&&r()&&(yield)}r()&&(yield),m.fill(6e4);for(let w=0;w<n;w++){for(let z=0,p=w*e,h=(w+1)*u+1;z<e;z++,p++,h++)m[h]=t[p]?0:6e4;(w&127)===127&&r()&&(yield)}r()&&(yield),yield*x(),r()&&(yield);for(let w=0;w<n;w++){for(let z=0,p=w*e,h=(w+1)*u+1;z<e;z++,p++,h++){let M=(m[h]+1)/3|0;_[p]=M>255?255:M}(w&127)===127&&r()&&(yield)}return r()&&(yield),{up:o,dn:i,lf:l,rt:c,dist:E,distOut:_}}function*em(t,e){let n=8,r=t.w,a=t.h,s=t.pxW,o=t.pxH,i=s*o,l=t.kinds,c=t.mats,f=new Uint8Array(i),u=new Uint8Array(i),d=new Uint8Array(r*a);for(let g=0;g<r*a;g++)l[g]===qe.EMPTY&&c[g]&&(d[g]=c[g]);let m=g=>g===qe.BREAKABLE||g===qe.CRUMBLE,x=g=>g===qe.ONEWAY||g===qe.LADDER||g===qe.HAZARD||m(g);for(let g=0;g<a;g++)for(let v=0;v<r;v++){if(!x(l[g*r+v]))continue;let A=v-1,N=v+1;for(;A>=0&&x(l[g*r+A]);)A--;for(;N<r&&x(l[g*r+N]);)N++;let $=A>=0&&l[g*r+A]===qe.EMPTY?c[g*r+A]:0,H=N<r&&l[g*r+N]===qe.EMPTY?c[g*r+N]:0;if($&&$===H){d[g*r+v]=$;continue}for(A=g-1,N=g+1;A>=0&&x(l[A*r+v]);)A--;for(;N<a&&x(l[N*r+v]);)N++;let X=A>=0&&l[A*r+v]===qe.EMPTY?c[A*r+v]:0,nt=N<a&&l[N*r+v]===qe.EMPTY?c[N*r+v]:0;X&&X===nt?d[g*r+v]=X:$&&X&&$===X||$&&nt&&$===nt?d[g*r+v]=$:H&&X&&H===X||H&&nt&&H===nt?d[g*r+v]=H:l[g*r+v]===qe.BREAKABLE&&(d[g*r+v]=$||H||X||nt)}e()&&(yield);for(let g=0;g<a;g++){(g&7)===7&&e()&&(yield);for(let v=0;v<r;v++){let A=l[g*r+v],N=c[g*r+v],$=d[g*r+v];if($)for(let X=0;X<n;X++)u.fill($,(g*n+X)*s+v*n,(g*n+X)*s+v*n+n);if(A===qe.EMPTY)continue;let H=N||1;if(Dr(A))for(let X=0;X<n;X++)f.fill(H,(g*n+X)*s+v*n,(g*n+X)*s+v*n+n);else if(A===qe.SLOPE_R||A===qe.SLOPE_L)for(let X=0;X<n;X++)for(let nt=0;nt<n;nt++){let T=A===qe.SLOPE_R?nt:n-1-nt;X>=n-1-T&&(f[(g*n+X)*s+v*n+nt]=H)}}}e()&&(yield);let{up:E,dn:_,lf:w,rt:z,dist:p,distOut:h}=yield*tm(f,s,o,e,J1),M=(g,v)=>g<0||v<0||g>=r||v>=a?qe.SOLID:l[v*r+g],y=(g,v)=>g<0||v<0||g>=r||v>=a?0:c[v*r+g]||1,S=(g,v)=>Dr(M(g,v)),P=g=>g===qe.SLOPE_R||g===qe.SLOPE_L,b=new Float32Array(r*a),q=new Uint8Array(r*a),D=18;for(let g=0;g<a;g++){for(let v=0;v<r;v++){let A=0,N=0;for(let $=-1;$<=1;$++){let H=1;for(let X=1;;X++){let nt=g-X;if(nt<0)break;let T=v+Math.round($*X*.5);if(T<0||T>=r){N++,X<=D&&(H=(X-1)/D);break}let F=l[nt*r+T];if(Dr(F)||P(F)){N++,X<=D&&(H=(X-1)/D);break}}A+=H}b[g*r+v]=A/3,q[g*r+v]=N}(g&7)===7&&e()&&(yield)}let U=(g,v)=>{for(g=g<0?0:g>=r?r-1:g,v=v<0?0:v>=a?a-1:v;v>0&&(Dr(l[v*r+g])||P(l[v*r+g]));)v--;return b[v*r+g]};e()&&(yield);let G=[],Z=[],Q=[],K=[],B=[];for(let g=0;g<a;g++){let v=null,A=null;for(let N=0;N<=r;N++){let $=N<r?l[g*r+N]:-1,H=N<r?y(N,g):-1,X=M(N,g-1),nt=N<r&&(Dr($)||$===qe.ONEWAY)&&!Dr(X)&&!P(X);v&&(!nt||v.mat!==H||v.kind!==$)&&(v.sky/=v.len/n,G.push(v),v=null),nt&&(v||(v={tx:N,ty:g,x:N*n,y:g*n,len:0,mat:H,kind:$,sky:0}),v.len+=n,v.sky+=U(N,g-1));let T=N<r&&(Dr($)||P($))&&!S(N,g+1);A&&(!T||A.mat!==H)&&(Z.push(A),A=null),T&&(A||(A={tx:N,ty:g,x:N*n,y:(g+1)*n,len:0,mat:H,kind:$}),A.len+=n)}(g&31)===31&&e()&&(yield)}e()&&(yield);for(let g=0;g<r;g++){(g&31)===31&&e()&&(yield);for(let A of[-1,1]){let N=null;for(let $=0;$<=a;$++){let H=$<a?l[$*r+g]:-1,X=$<a?y(g,$):-1,nt=M(g+A,$),T=Dr(nt)||(A<0?nt===qe.SLOPE_R:nt===qe.SLOPE_L),F=$<a&&Dr(H)&&!T;N&&(!F||N.mat!==X)&&(Q.push(N),N=null),F&&(N||(N={tx:g,ty:$,x:A<0?g*n:(g+1)*n,y:$*n,len:0,mat:X,kind:H,side:A}),N.len+=n)}}let v=null;for(let A=0;A<=a;A++){let N=A<a&&l[A*r+g]===qe.LADDER;v&&!N&&(B.push(v),v=null),N&&(v||(v={tx:g,ty:A,x:g*n,y:A*n,len:0,mat:c[A*r+g],kind:qe.LADDER}),v.len+=n)}}e()&&(yield);for(let g=0;g<a;g++)for(let v=0;v<r;v++){let A=l[g*r+v];if(!P(A))continue;let N=A===qe.SLOPE_R?1:-1,$=y(v,g),H=v-N,X=g+1;if(H>=0&&H<r&&X<a&&l[X*r+H]===A&&y(H,X)===$)continue;let nt=0,T=0;for(;;){let F=v+N*nt,C=g-nt;if(F<0||F>=r||C<0||l[C*r+F]!==A||y(F,C)!==$)break;T+=U(F,C-1),nt++}K.push({tx:v,ty:g,x:N>0?v*n:(v+1)*n,y:(g+1)*n,len:nt*n,mat:$,kind:A,dir:N,sky:T/nt})}let j=[];e()&&(yield);for(let g=1;g<a;g++)for(let v=1;v<r;v++){let A=S(v-1,g-1),N=S(v,g-1),$=S(v-1,g),H=S(v,g),X=(A?1:0)+(N?1:0)+($?1:0)+(H?1:0);if(X!==1&&X!==3)continue;let nt=X===1,T=(nt?A||$:!A||!$)?-1:1,F=(nt?A||N:!A||!N)?-1:1,C=nt?-T:T,V=nt?-F:F,st=nt?v+(T<0?-1:0):v+(T<0?0:-1),At=nt?g+(F<0?-1:0):g+(F<0?0:-1);j.push({x:v*n,y:g*n,convex:nt,sx:C,sy:V,mat:y(st,At)})}return{w:s,h:o,tw:r,th:a,solid:f,back:u,backTile:d,dist:p,distOut:h,up:E,dn:_,lf:w,rt:z,skyTile:b,roofTile:q,roofed:(g,v)=>{let A=g>>3,N=v>>3;return A<0||N<0||A>=r||N>=a?0:q[N*r+A]/3},tops:G,undersides:Z,walls:Q,slopes:K,ladders:B,corners:j,sky:(g,v)=>U(g>>3,v>>3),solidAt:(g,v)=>g<0||v<0||g>=s||v>=o?255:f[v*s+g],distAt:(g,v)=>g<0||v<0||g>=s||v>=o?255:p[v*s+g]}}function nm(t,e,n,r=1,a=255,s=1,o=t.h-1){let i=t.w,l=t.h,c=t.albedo,f=t.aux,u=i*4,d=0,m=0;s<1&&(s=1),o>l-1&&(o=l-1);for(let x=s;x<o;x++)for(let E=1,_=x*i+1;E<i-1;E++,_++){if(e&&!e[_]||n&&n[_])continue;let w=_*4,z=f[w];if(z===0||z<r||z>a||f[w+1]!==0)continue;let p=w-4,h=w+4,M=w-u,y=w+u;if(f[p]===0||f[h]===0||f[M]===0||f[y]===0||(f[p]===z?1:0)+(f[h]===z?1:0)+(f[M]===z?1:0)+(f[y]===z?1:0)<3)continue;m++;let S=c[w]<<16|c[w+1]<<8|c[w+2],P=c[p]<<16|c[p+1]<<8|c[p+2];if(P===S)continue;let b=c[h]<<16|c[h+1]<<8|c[h+2];if(b===S)continue;let q=c[M]<<16|c[M+1]<<8|c[M+2];if(q===S)continue;let D=c[y]<<16|c[y+1]<<8|c[y+2];if(D===S)continue;let U=M-4,G=M+4,Z=y-4,Q=y+4;if((c[U]<<16|c[U+1]<<8|c[U+2])===S&&(c[Q]<<16|c[Q+1]<<8|c[Q+2])===S||(c[G]<<16|c[G+1]<<8|c[G+2])===S&&(c[Z]<<16|c[Z+1]<<8|c[Z+2])===S)continue;d++;let K=P;P===b||P===q||P===D?K=P:b===q||b===D?K=b:q===D&&(K=q),c[w]=K>>16&255,c[w+1]=K>>8&255,c[w+2]=K&255}return{orphans:d,tested:m}}var Jl=4,Ta=12;function wu(t,e,n=1,r=t.h-1){let a=t.w,s=t.h,o=t.albedo,i=t.aux,l=a*4,c=0;n<1&&(n=1),r>s-1&&(r=s-1);for(let f=n;f<r;f++)for(let u=1,d=f*a+1;u<a-1;u++,d++){let m=d*4,x=i[m];if(x===0||i[m+1]!==0||e&&e[d])continue;let E=o[m],_=o[m+1],w=o[m+2],z=m-4,p=m+4,h=m-l,M=m+l;if(i[z]!==0&&o[z]===E&&o[z+1]===_&&o[z+2]===w||i[p]!==0&&o[p]===E&&o[p+1]===_&&o[p+2]===w)continue;let y=i[h]!==0&&o[h]===E&&o[h+1]===_&&o[h+2]===w,S=i[M]!==0&&o[M]===E&&o[M+1]===_&&o[M+2]===w;if(y||S){let B=1;if(y)for(let j=h,g=f-1;B<Jl&&g>=0&&i[j]!==0&&o[j]===E&&o[j+1]===_&&o[j+2]===w;j-=l,g--)B++;if(S)for(let j=M,g=f+1;B<Jl&&g<s&&i[j]!==0&&o[j]===E&&o[j+1]===_&&o[j+2]===w;j+=l,g++)B++;if(B>=Jl)continue}else{let B=h-4,j=h+4,g=M-4,v=M+4;if(i[B]!==0&&i[v]!==0&&o[B]===E&&o[B+1]===_&&o[B+2]===w&&o[v]===E&&o[v+1]===_&&o[v+2]===w||i[j]!==0&&i[g]!==0&&o[j]===E&&o[j+1]===_&&o[j+2]===w&&o[g]===E&&o[g+1]===_&&o[g+2]===w)continue}let P=i[z]!==0&&i[z+1]===0&&(i[z]>x?i[z]-x:x-i[z])<=Ta,b=i[p]!==0&&i[p+1]===0&&(i[p]>x?i[p]-x:x-i[p])<=Ta,q=!y&&i[h]!==0&&i[h+1]===0&&(i[h]>x?i[h]-x:x-i[h])<=Ta,D=!S&&i[M]!==0&&i[M+1]===0&&(i[M]>x?i[M]-x:x-i[M])<=Ta,U=P?o[z]<<16|o[z+1]<<8|o[z+2]:-1,G=b?o[p]<<16|o[p+1]<<8|o[p+2]:-2,Z=q?o[h]<<16|o[h+1]<<8|o[h+2]:-3,Q=D?o[M]<<16|o[M+1]<<8|o[M+2]:-4,K=-1;P&&(U===G||U===Z||U===Q)?K=z:b&&(G===Z||G===Q)?K=p:q&&Z===Q?K=h:P&&b?K=(u^f)&1?z:p:K=P?z:b?p:q?h:D?M:-1,!(K<0)&&(o[m]=o[K],o[m+1]=o[K+1],o[m+2]=o[K+2],i[m]=i[K],i[m+2]=i[K+2],i[m+3]=i[K+3],c++)}return c}function rm(t,e=2,n=10,r=0,a=t.h,s=!0){let o=t.w,i=t.h,l=t.aux,c=o*4,f=0;r<0&&(r=0),a>i&&(a=i);for(let u=r;u<a;u++){let d=u>=e&&u<i-e;for(let m=0,x=u*c;m<o;m++,x+=4){let E=l[x];if(E===0)continue;let _=E+n;if(d&&m>=e&&m<o-e){let h=l[x-4];if(h!==0&&h<=_&&(h=l[x+4],h!==0&&h<=_&&(h=l[x-c],h!==0&&h<=_&&(h=l[x+c],h!==0&&h<=_&&(h=l[x-e*4],h!==0&&h<=_&&(h=l[x+e*4],h!==0&&h<=_&&(h=l[x-e*c],h!==0&&h<=_&&(h=l[x+e*c],h!==0&&h<=_&&(h=l[x-c-4],h!==0&&h<=_&&(h=l[x-c+4],h!==0&&h<=_&&(h=l[x+c-4],h!==0&&h<=_&&(h=l[x+c+4],h!==0&&h<=_))))))))))))continue}if(s&&d&&m>=e&&m<o-e){let h=l[x-4],M=1;if(h!==0&&h<=_&&(M++,h=l[x-8],h!==0&&h<=_&&M++),h=l[x+4],h!==0&&h<=_&&(M++,h=l[x+8],h!==0&&h<=_&&M++),M<=2||(h=l[x-c],M=1,h!==0&&h<=_&&(M++,h=l[x-2*c],h!==0&&h<=_&&M++),h=l[x+c],h!==0&&h<=_&&(M++,h=l[x+2*c],h!==0&&h<=_&&M++),M<=2))continue}let w=0,z=0;for(let h=-e;h<=e;h++){let M=u+h;if(!(M<0||M>=i))for(let y=-e;y<=e;y++){if(y===0&&h===0)continue;let S=m+y;if(S<0||S>=o)continue;let P=l[(M*o+S)*4];if(P===0||P>_){let b=1/(y*y+h*h);w+=y*b,z+=h*b}}}let p=Math.sqrt(w*w+z*z);if(p>1e-4){let h=Math.min(1,p/e)/p;l[x+2]=Math.round(w*h*127+128),l[x+3]=Math.round(z*h*127+128),f++}}}return f}function am(t,e=1,n=t.h-1){let r=t.w,a=t.h,s=t.albedo,o=t.aux,i=r*4,l=0;e<1&&(e=1),n>a-1&&(n=a-1);for(let c=e;c<n;c++)for(let f=1,u=(c*r+1)*4;f<r-1;f++,u+=4){let d=o[u];if(d===0)continue;let m=s[u],x=s[u+1],E=s[u+2],_=o[u+2],w=o[u+3],z=u-4,p=u+4,h=u-i,M=u+i,y=o[z],S=y!==0&&s[z]===m&&s[z+1]===x&&s[z+2]===E&&(y>d?y-d:d-y)<=Ta;if(S&&o[z+2]===_&&o[z+3]===w)continue;y=o[p];let P=y!==0&&s[p]===m&&s[p+1]===x&&s[p+2]===E&&(y>d?y-d:d-y)<=Ta;if(P&&o[p+2]===_&&o[p+3]===w)continue;y=o[h];let b=y!==0&&s[h]===m&&s[h+1]===x&&s[h+2]===E&&(y>d?y-d:d-y)<=Ta;if(b&&o[h+2]===_&&o[h+3]===w)continue;y=o[M];let q=y!==0&&s[M]===m&&s[M+1]===x&&s[M+2]===E&&(y>d?y-d:d-y)<=Ta;if(q&&o[M+2]===_&&o[M+3]===w||!S&&!P&&!b&&!q)continue;let D=S?o[z+2]<<8|o[z+3]:-1,U=P?o[p+2]<<8|o[p+3]:-2,G=b?o[h+2]<<8|o[h+3]:-3,Z=q?o[M+2]<<8|o[M+3]:-4,Q;S&&(D===U||D===G||D===Z)?Q=z:P&&(U===G||U===Z)?Q=p:b&&G===Z?Q=h:S&&P?Q=(f^c)&1?z:p:Q=S?z:P?p:b?h:M,o[u+2]=o[Q+2],o[u+3]=o[Q+3],l++}return l}function om(t){let e=t.aux,n=0;for(let r=0;r<e.length;r+=4)e[r]!==0&&n++;return n}fe();var ys=.001,im={FOCUS_OFFSET_Y:-18,LOOKAHEAD_X:40,LOOKAHEAD_SPEED:110,LOOKAHEAD_EASE_PX:10,LOOKAHEAD_FLIP_TIME:.3,DEADZONE_X:24,AIR_BAND_Y:56,FALL_TRACK_SPEED:220,FALL_LOOK_Y:32,K_X:24,K_Y:5,K_FALL:10,LOOK_HOLD_TIME:.6,LOOK_PAN_Y:64,LOOK_PAN_SPEED:160,ZONE_BLEND_TIME:.4,FRAME_BOTTOM:30,FRAME_TOP:28,FRAME_SIDE:28,ARRIVE_LOOK_Y:0,ARRIVE_HOLD:.5,ARRIVE_EASE:40,LOCK_BLEND_TIME:.6,LOCK_PAN_SPEED:200,SHAKE_MAX_X:6,SHAKE_MAX_Y:4,SHAKE_SPEED:25,SHAKE_RESTART:.1,TRAUMA_DECAY:2,KICK_DECAY:14},sm=Object.freeze(["FOCUS_OFFSET_Y","LOOKAHEAD_X","LOOKAHEAD_SPEED","LOOKAHEAD_EASE_PX","DEADZONE_X","AIR_BAND_Y","FALL_TRACK_SPEED","FALL_LOOK_Y","LOOK_PAN_Y","LOOK_PAN_SPEED","FRAME_BOTTOM","FRAME_TOP","FRAME_SIDE","ARRIVE_LOOK_Y","ARRIVE_EASE","LOCK_PAN_SPEED","SHAKE_MAX_X","SHAKE_MAX_Y"]);function vu(t={}){let e=Ln(),n=t.viewW??e.w,r=t.viewH??e.h,a={...Jr(im,sm,t.unit??[n,r]),...t.tuning||{}},s=t.seed??11,o=0,i=0,l=0,c=0,f=0,u=0,d=0,m=NaN,x=0,E=0,_=0,w=0,z=0,p=0,h=0,M=0,y=0,S=0,P=0,b=!1,q=0,D=0,U=n,G=r,Z=[],Q=null,K=1,B=a.ZONE_BLEND_TIME,j=0,g=0,v=!1,A=0,N=0,$=0,H=0,X=0,nt=0,T=!1,F=0,C=a.LOCK_BLEND_TIME,V=0,st=0,At=0,Rt=0,Bt=!1,Dt=!1,Et=0,et=0,Ot=0,rt=0,Lt=at=>{let ut=$+a.FRAME_SIDE-n,pt=A-a.FRAME_SIDE;return ut>pt?(ut+pt)/2:at<ut?ut:at>pt?pt:at},zt=at=>{let ut=H+a.FRAME_BOTTOM-r,pt=N-a.FRAME_TOP;return ut>pt?(ut+pt)/2:at<ut?ut:at>pt?pt:at},vt=(at,ut,pt)=>pt<=n?ut+(pt-n)/2:Io(at,ut,ut+pt-n),Gt=(at,ut,pt)=>pt<=r?ut+(pt-r)/2:Io(at,ut,ut+pt-r);function wt(at,ut){for(let pt=0;pt<Z.length;pt++){let gt=Z[pt].rect;if(at>=gt[0]&&at<gt[0]+gt[2]&&ut>=gt[1]&&ut<gt[1]+gt[3])return Z[pt]}return null}function Ht(at,ut){let pt=Math.floor(at),gt=at-pt;gt=gt*gt*(3-2*gt);let qt=(pt&1?-1:1)*(pt===0?1:.6+.4*Xi(pt,ut)),tt=(pt&1?1:-1)*(pt===-1?1:.6+.4*Xi(pt+1,ut));return qt+(tt-qt)*gt}let Y=0,ct=0;function ht(){let at=o+l,ut=i+E+_+X;if(Q){if(Q.type==="camera-offset"&&Q.offset)at+=Q.offset[0],ut+=Q.offset[1];else if(Q.type==="camera-vista"){let qt=Q.rect;at=Q.target?Q.target[0]:qt[0]+qt[2]/2,ut=Q.target?Q.target[1]:qt[1]+qt[3]/2}}let pt=Lt(at-n/2),gt=zt(ut-r/2);if(Q&&Q.type==="camera-lock"){let qt=Q.bounds||Q.rect;Q.lockX!==!1&&(pt=vt(pt,qt[0],qt[2])),Q.lockY!==!1&&(gt=Gt(gt,qt[1],qt[3]))}if(Et=pt,et=gt,F>0){let qt=F*F*(3-2*F),tt=vt(pt,V,st-V);if(pt=T?Ot+(tt-Ot)*qt:pt+(tt-pt)*qt,Bt){let Nt=Gt(gt,At,Rt-At);gt=T?rt+(Nt-rt)*qt:gt+(Nt-gt)*qt}}Y=vt(pt,q,U),ct=Gt(gt,D,G)}let lt={x:0,y:0,prevX:0,prevY:0,shakeX:0,shakeY:0,viewW:n,viewH:r,trauma:0,shakeEnabled:!0,tuning:a,get cx(){return lt.x+n/2},get cy(){return lt.y+r/2},get baseX(){return p},get baseY(){return h},get lookX(){return l},get lookSide(){return c},get zone(){return Q},get locked(){return T},get lockWeight(){return F},get arriveLook(){return X},get window(){return[o-a.DEADZONE_X/2,i-a.AIR_BAND_Y,a.DEADZONE_X,a.AIR_BAND_Y*2]},setBounds(at,ut,pt,gt){q=at,D=ut,U=pt,G=gt},setZones(at){Z=(at||[]).filter(ut=>ut&&typeof ut.type=="string"&&ut.type.startsWith("camera-")&&ut.rect),Q=null},setScene(at){lt.setBounds(0,0,at.pxW,at.pxH),lt.setZones(at.zones??(at.def&&at.def.zones)??null),T=!1,F=0,Dt=!1,X=0,nt=0},setRoom(at){lt.setScene(at)},setLock(at,ut,pt){let gt=Math.min(at,ut),qt=Math.max(at,ut),tt=!!pt&&typeof pt.y0=="number"&&typeof pt.y1=="number",Nt=tt&&pt?Math.min(pt.y0,pt.y1):0,R=tt&&pt?Math.max(pt.y0,pt.y1):0;T&&gt===V&&qt===st&&tt===Bt&&(!tt||Nt===At&&R===Rt)||(V=gt,st=qt,Bt=tt,At=Nt,Rt=R,C=pt&&typeof pt.blend=="number"?Math.max(0,pt.blend):a.LOCK_BLEND_TIME,Dt=!(pt&&typeof pt.blend=="number"),Ot=p,rt=h,F=0,T=!0,(!v||C<=0)&&(F=1))},clearLock(at){at&&typeof at.blend=="number"?(C=Math.max(0,at.blend),Dt=!1):T&&(C=a.LOCK_BLEND_TIME,Dt=!0),T=!1,(!v||C<=0)&&(F=0)},addTrauma(at){at>0&&((lt.trauma<=0||at>=a.SHAKE_RESTART)&&(M=0,y++),lt.trauma=Io(lt.trauma+at,0,1))},kick(at,ut){S+=at,P+=ut},snap(at,ut){o=at.x+at.w/2,i=at.y+at.h/2+a.FOCUS_OFFSET_Y,A=at.x,N=at.y,$=at.x+at.w,H=at.y+at.h,l=0,E=0,_=0,w=0,z=0,c=0,f=0,u=0,d=0,m=o,x=0,X=0,nt=0;let pt=ut||at.camArrive;pt&&((pt.dirX>0||pt.dirX<0)&&(c=pt.dirX>0?1:-1,l=c*(a.LOOKAHEAD_X+a.DEADZONE_X/2)),(pt.dirY>0||pt.dirY<0)&&(X=(pt.dirY>0?1:-1)*a.ARRIVE_LOOK_Y,nt=a.ARRIVE_HOLD),at.camArrive===pt&&(at.camArrive=null)),T&&(F=1),Q=wt(o,i),K=1,ht(),p=j=Y,h=g=ct,S=P=0,lt.x=lt.prevX=p,lt.y=lt.prevY=h,lt.shakeX=lt.shakeY=0,v=!0},place(at,ut){return o=at+n/2,i=ut+r/2,l=0,E=0,_=0,w=0,z=0,c=0,f=0,u=0,d=0,m=o,x=0,X=0,nt=0,Q=null,K=1,p=j=Y=vt(at,q,U),h=g=ct=Gt(ut,D,G),S=P=0,lt.x=lt.prevX=p,lt.y=lt.prevY=h,lt.shakeX=lt.shakeY=0,v=!0,lt},placeCentre(at,ut){return lt.place(at-n/2,ut-r/2)},update(at,ut){v||lt.snap(ut),lt.prevX=lt.x,lt.prevY=lt.y;let pt=ut.vx||0,gt=ut.vy||0,qt=ut.x+ut.w/2,tt=ut.y+ut.h/2+a.FOCUS_OFFSET_Y;A=ut.x,N=ut.y,$=ut.x+ut.w,H=ut.y+ut.h;let Nt=a.DEADZONE_X/2;qt>o+Nt?o=qt-Nt:qt<o-Nt&&(o=qt+Nt);let R=qt-m;m=qt,(R!==R||Math.abs(R)>32||ut.camHoldLook)&&(R=0);let O=R>0?1:R<0?-1:0;if(O!==0&&(O!==f&&(f=O,u=0,d=0),u+=R*O,d+=at,f!==c&&(u>=a.DEADZONE_X||d>=a.LOOKAHEAD_FLIP_TIME-1e-6)&&(c=f,x=0),O===c)){let Ut=No(a.K_X,at);x=Math.max(x,Math.min(Math.abs(pt),200));let Xt=x*at*(1-Ut)/Ut,Qt=c*(a.LOOKAHEAD_X+Nt+Xt),te=Math.abs(Qt-l),se=a.LOOKAHEAD_SPEED*at,ne=te>=a.LOOKAHEAD_EASE_PX?se:Math.max(se*.12,se*te/a.LOOKAHEAD_EASE_PX);l=Na(l,Qt,ne)}let ft=ut.camAnchored!==void 0?ut.camAnchored:!!ut.onGround;if(b=!ft&&gt>a.FALL_TRACK_SPEED&&tt>i,ft||b?i=tt:tt<i-a.AIR_BAND_Y?i=tt+a.AIR_BAND_Y:tt>i+a.AIR_BAND_Y&&(i=tt-a.AIR_BAND_Y),E=Na(E,b?a.FALL_LOOK_Y:0,120*at),X!==0&&(ft&&nt>0&&(nt-=at),nt<=0&&(X=Na(X,0,a.ARRIVE_EASE*at))),Dt){Dt=!1,ht();let Ut=T?Ot:Et,Xt=T?rt:et,Qt=Math.abs(vt(Et,V,st-V)-Ut);Bt&&(Qt=Math.max(Qt,Math.abs(Gt(et,At,Rt-At)-Xt))),a.LOCK_PAN_SPEED>0&&Qt/a.LOCK_PAN_SPEED>C&&(C=Qt/a.LOCK_PAN_SPEED)}(T?F<1:F>0)&&(F=C>0?Na(F,T?1:0,at/C):T?1:0);let It=ut.camLook||0;It!==0&&It===z?w+=at:(w=0,z=It),_=Na(_,w>=a.LOOK_HOLD_TIME?It*a.LOOK_PAN_Y:0,a.LOOK_PAN_SPEED*at);let _t=wt(qt,tt);if(_t!==Q){ht();let Ut=K*K*(3-2*K);j+=(Y-j)*Ut,g+=(ct-g)*Ut,B=_t&&_t.blend!==void 0?_t.blend:Q&&Q.blend!==void 0?Q.blend:a.ZONE_BLEND_TIME,Q=_t,K=B>0?0:1}K<1&&(K=Math.min(1,K+at/B)),ht();let Mt=K*K*(3-2*K),Tt=j+(Y-j)*Mt,St=g+(ct-g)*Mt;K<1&&F<=0&&!(Q&&Q.type==="camera-lock")&&(Tt=vt(Lt(Tt),q,U),St=Gt(zt(St),D,G)),p+=(Tt-p)*No(a.K_X,at),h+=(St-h)*No(b?a.K_FALL:a.K_Y,at),Tt-p<ys&&p-Tt<ys&&(p=Tt),St-h<ys&&h-St<ys&&(h=St),p=vt(p,q,U),h=Gt(h,D,G),lt.shake(at)},shake(at){let ut=0,pt=0;if(lt.trauma>0){let qt=M*a.SHAKE_SPEED,tt=y&1?-1:1;ut=a.SHAKE_MAX_X*lt.trauma*tt*Ht(qt,s+y*7),pt=a.SHAKE_MAX_Y*lt.trauma*Ht(qt-.5,s+57+y*13),lt.trauma=Math.max(0,lt.trauma-a.TRAUMA_DECAY*at)}M+=at;let gt=No(a.KICK_DECAY,at);S-=S*gt,P-=P*gt,Math.abs(S)<.05&&(S=0),Math.abs(P)<.05&&(P=0),lt.shakeEnabled?(ut+=S,pt+=P):ut=pt=0,lt.x=p,lt.y=h,lt.shakeX=ut,lt.shakeY=pt},interp(at,ut){return ut.x=lt.prevX+(lt.x-lt.prevX)*at,ut.y=lt.prevY+(lt.y-lt.prevY)*at,ut},sees(at,ut,pt,gt,qt=16){return at+pt>lt.x-qt&&at<lt.x+n+qt&&ut+gt>lt.y-qt&&ut<lt.y+r+qt}};return lt}function lm(t){let e=new Map;return{name:t,register(n,r){e.set(n,r)},get(n){return e.get(n)},has(n){return e.has(n)},types(){return[...e.keys()]},unregister(n){return e.delete(n)},clear(){e.clear()},create(n,...r){let a=e.get(n);if(a===void 0)throw new Error(`${t} registry: unknown type "${n}" (registered: ${[...e.keys()].join(", ")||"none"})`);if(typeof a=="function")return a(...r);if(a&&typeof a.create=="function")return a.create(...r);throw new Error(`${t} registry: "${n}" has no factory`)}}}var Vy=lm("entity");cn();Ca();var Cr=(t,e)=>t[e<=0?0:e>=t.length-1?t.length-1:e|0];function e0(t,e,n){if(n<=0)return t;if(n>=1)return e;let r=t*4096+Math.round(n*4095),a=e,s=ku.get(a);s||(s=new Map,ku.set(a,s));let o=s.get(r);if(o===void 0){let i=$r(t),l=$r(e);o=Do(Oo(i[0],l[0],n),Oo(i[1],l[1],n),Oo(i[2],l[2],n)),s.set(r,o)}return o}var ku=new Map;var li=.05,gs=7,ci=.64,Ms=.94,Au=.03,fi=1e-9,ws=["FRONT","HERO","ACTOR","SURFACE","PROP","WALL"],cm=[{name:"fore",z:.14,parallax:1.1},{name:"near",z:.06,parallax:1.25}],Yn=t=>Math.round(t*1e4)/1e4,ui=t=>typeof t=="number"?xa(t).map(Yn):[Yn(t[0]),Yn(t[1]),Yn(t[2])],Xa=(t,e,n)=>[Yn(t[0]+(e[0]-t[0])*n),Yn(t[1]+(e[1]-t[1])*n),Yn(t[2]+(e[2]-t[2])*n)],qa=t=>.2126*t[0]+.7152*t[1]+.0722*t[2],fm=t=>t<=.04045?t/12.92:Math.pow((t+.055)/1.055,2.4),um=t=>t<=.0031308?t*12.92:1.055*Math.pow(t,1/2.4)-.055,xo=Object.freeze({floor:Object.freeze({near:.1,far:.42}),hue:.5,form:.5,keepShade:.5}),Tu=Object.freeze({near:.14,far:.5}),hm=.18,hi=Object.freeze({sun:Object.freeze({shadowStrength:1,shadowLength:120,farShadowAir:.35,cast:Object.freeze({enabled:!0,dist:160}),cookie:Object.freeze({kind:"cloud",contrast:.34,scale:240,coverage:.6,softness:.5,speed:6,wind:Object.freeze([1,.2]),fps:6,far:0,aspect:1.5,farAspect:3})}),shafts:Object.freeze({enabled:!0,intensity:.6,levels:3,sky:.15,streak:Object.freeze({contrast:.3})})});function Su(t={}){let e=typeof t.planes=="number"||t.planes==null?Array.from({length:t.planes??3},()=>({})):t.planes,n=e.length;if(n<1||n>gs)throw new Error(`layerStack: 1 to ${gs} background planes (got ${n})`);let r=n<=5?.68:n===6?.66:ci,a=n<=6?.92:Ms,s=[],o=new Map,i=e.map((T,F)=>{let C=Yn(typeof T.z=="number"?T.z:typeof T.depth=="number"?ci+(Ms-ci)*T.depth:n===1?.8:r+(a-r)*F/(n-1)),V=String(T.name??`bg${F+1}`);if(!(C>=ci-fi&&C<=Ms+fi))throw new Error(`layerStack: plane "${V}" z ${C} is outside ${ci} \u2026 ${Ms}`);let st={name:V.toLowerCase(),band:V.toUpperCase(),z:C,parallax:T.parallax??NaN,haze:T.haze??NaN,color:T.color!=null?ui(T.color):[],hex:0,slot:"bg1",detail:T.detail??NaN,floor:0};return typeof T.floor=="number"&&o.set(st,T.floor),st}).sort((T,F)=>T.z-F.z);for(let T=0;T<n;T++){let F=i[T],C=i[T-1];if(C&&F.z-C.z<li-fi)throw new Error(`layerStack: planes "${C.name}" (z ${C.z}) and "${F.name}" (z ${F.z}) are closer than ${li}`);if(Number.isNaN(F.parallax)&&(F.parallax=Math.min(15,Math.max(1,Math.round((.75-(F.z-.68)*(.5/.24))*16)))/16,C&&F.parallax>=C.parallax&&(F.parallax=Math.max(1/32,C.parallax-1/16))),!(F.parallax>0&&F.parallax<1))throw new Error(`layerStack: plane "${F.name}" parallax must be in (0, 1)`);F.slot=T===0?"bg1":T===1?"bg2":"bg3",Number.isNaN(F.detail)&&(F.detail=Yn(1-.6*(n>1?T/(n-1):.5)))}let l=typeof t.near=="number"||t.near==null?cm.slice(0,Math.max(0,Math.min(2,t.near??1))):t.near,c=String(t.play??"SURFACE").toUpperCase();if(!ws.includes(c))throw new Error(`layerStack: play must be one of ${ws.join(", ")}`);let f={};for(let T of ws)f[T]=Co[T];let u=(T,F,C)=>{let V=T.toUpperCase();if(V in f||V==="SKY")throw new Error(`layerStack: layer name "${T}" is taken`);return f[V]={z:F,parallax:C},V},d=[];for(let T of l){if(!(T.z>0&&T.z<Co.FRONT.z-li+fi&&T.parallax>1))throw new Error(`layerStack: near plane "${T.name}" needs z < 0.25 and parallax > 1`);d.push(u(T.name,T.z,T.parallax))}for(let T of i)d.push(u(T.name,T.z,T.parallax));d.push(c),f.SKY={z:1,parallax:typeof t.sky=="object"&&t.sky.parallax||Co.SKY.parallax},t.sky&&d.push("SKY");let m=Uo(f),x=_u(m,d,{play:c});for(let T=1;T<x.length;T++)if(x[T-1].z-x[T].z<li-fi)throw new Error(`layerStack: layers "${x[T-1].name}" and "${x[T].name}" are closer than ${li} in z`);let E=x.length-1;1+E>Xe&&s.push(`layerStack: ${E} parallax layers, the renderer scrolls ${Xe-1} on their own (MAX_CLS ${Xe}): the farthest will move with the play plane`);let _=typeof t.haze=="string"?{preset:t.haze}:t.haze||{};if(_.preset!=null&&_.preset!=="day")throw new Error(`layerStack: haze preset "${_.preset}" (known: 'day')`);let w=_.preset==="day";for(let T of["color","near"]){let F=_[T];typeof F=="number"&&!Number.isInteger(F)&&s.push(`layerStack: haze.${T} is a COLOUR (0xRRGGBB or linear [r, g, b]); ${F} reads as black. Shares are haze.from / haze.to`)}let z=ui(_.color??[.52,.52,.52]),p=_.near!=null?ui(_.near):Xa([0,0,0],z,.4),h=i[0].z,M=i[n-1].z,y=(T,F)=>{let C=.46;if(n>1&&T<F){let V=Math.sqrt(Math.log(1-T)/Math.log(1-F));C=Math.min(h-.02,Math.max(0,(h-V*M)/(1-V)))}return Yn(C)},S=(T,F)=>Math.min(1,Math.max(0,(T-F)/(1-F))),P=(T,F)=>Math.min(.97,Math.max(.005,fm(Math.min(1,Math.max(0,T)))/Math.max(F,1e-4))),b=_.floor??(w?xo.floor:null),q=b==null?null:typeof b=="number"?{near:b,far:b}:{near:b.near??xo.floor.near,far:b.far??xo.floor.far},D=Math.min(.97,Math.max(.01,_.to??.7)),U=Math.min(D,Math.max(.005,_.from??D*.34));if(q){let T=qa(z),F=T;for(let C=0;C<4;C++){_.to==null&&(D=Math.max(.01,P(q.far,F))),_.from==null&&(U=Math.min(D,P(n>1?q.near:q.far,T)));let V=y(U,D);T=qa(Xa(p,z,S(h,V))),F=qa(Xa(p,z,S(M,V)))}}let G=y(U,D),Z=T=>S(T,G),Q=Yn(-Math.log(1-D)/(2*Z(M)*Z(M))),K=(T,F)=>Yn(-Math.log(1-T)/(2*Z(F)*Z(F))),B={};for(let T=0;T<n;T++){let F=i[T],C=Z(F.z),V=T<2||n===3,st=o.get(F)??NaN;(!Number.isNaN(F.haze)||F.color.length>0||!Number.isNaN(st))&&!V&&(s.push(`layerStack: plane "${F.name}" shares the bg3 haze slot with the planes behind bg2: its own haze / color is ignored`),F.haze=NaN,F.color=[],st=NaN),F.color.length||(F.color=Xa(p,z,C)),F.haze=Yn(Number.isNaN(F.haze)?Number.isNaN(st)?1-Math.exp(-2*Q*C*C):P(st,qa(F.color)):Math.min(.97,Math.max(0,F.haze))),F.hex=cl(F.color),F.floor=Yn(um(F.haze*qa(F.color))),V&&(B[F.slot]={density:K(F.haze,F.z),color:F.color})}let j={},g=typeof _.keepShade=="number"?Math.min(1,Math.max(0,_.keepShade)):w?xo.keepShade:null;if(t.fog!==!1&&(j.fog={...w?{hue:xo.hue,form:xo.form}:{},...g!=null?{keepShade:g}:{},...t.fog||{},density:Q,start:G,near:p,far:z,layers:B}),t.ambient){let T=ui(t.ambient.from),F=ui(t.ambient.to),C=V=>n>1?V/(n-1):1;j.ambient={bg1:Xa(T,F,C(0))},n>1&&(j.ambient.bg2=Xa(T,F,C(1))),n>2&&(j.ambient.bg3=Xa(T,F,(C(2)+1)/2))}let v=T=>{let F=String(T).toUpperCase(),C=m.Z[F];if(typeof C!="number")throw new Error(`layerStack: no layer "${T}"`);return ws.includes(F)?[m.playMin,m.behind]:[C-Au,Math.min(1,C+Au)]},A=(T,F)=>{let C=v(T),V=v(F),st=C[1]<=V[1]?C:V,At=st===C?V:C,Rt=(st[1]+At[0])/2,Bt=At[0]-st[1]>=.01;return{zNear:Yn(Bt?st[1]:Rt-.005),zFar:Yn(Bt?At[0]:Rt+.005)}},N=t.light??(w?"day":!1);if(typeof N=="string"&&N!=="day")throw new Error(`layerStack: light preset "${N}" (known: 'day')`);if(N){let T=typeof N=="object"?N:{},F={};if(T.shadows!==!1){let C={...hi.sun,...T.shadows||{}};for(let V in C)V!=="cookie"&&V!=="cast"&&(F[V]=C[V]);F.cast={...hi.sun.cast,...T.shadows&&T.shadows.cast||{}}}if(T.cookie!==!1&&(F.cookie={...hi.sun.cookie,...T.cookie||{}},F.cookie.wind=[F.cookie.wind[0],F.cookie.wind[1]],F.cookie.far>0&&F.cookie.kind!=="cloud"&&(s.push(`layerStack: light.cookie.far ${F.cookie.far} with a dapple cookie would boil over the planes behind the play plane (not rigid): held at 0. kind: 'cloud' lies in each plane's own px and may`),F.cookie.far=0)),Object.keys(F).length&&(j.sun=F),T.shafts!==!1){let C={...hi.shafts,...T.shafts||{}};C.streak={...hi.shafts.streak,...T.shafts&&T.shafts.streak||{}};let V=n>1?A(i[0].name,i[Math.min(2,n-1)].name):A(c,i[0].name);C.zNear==null&&(C.zNear=V.zNear),C.zFar==null&&(C.zFar=V.zFar),j.shafts=C}}let $=_.limit,H=$===!1?null:typeof $=="number"?{near:$,far:$}:{near:($&&$.near)??Tu.near,far:($&&$.far)??Tu.far},X=!1,nt=T=>{if(X||!H||t.fog===!1)return"";X=!0;let F=[];for(let V=0;V<n;V++){let st=i[V],At=n>1?H.near+(H.far-H.near)*V/(n-1):H.far;st.floor>At+.005&&F.push(`${st.name} ${st.floor.toFixed(2)} (limit ${At.toFixed(2)}, haze ${Math.round(st.haze*100)} %)`)}if(!F.length)return"";let C=`layerStack: ${T}: the haze lifts black to ${F.join(", ")} (sRGB 0..1). Nothing on those planes shows darker, so the picture loses its dark end and reads washed out. Fit the shares to a floor (haze: { preset: 'day', color } or haze.floor: { near, far }), lower haze.from / haze.to, give a plane its own floor, or darken haze.near; haze.limit / haze.daylight: false silence this`;return s.push(C),C};if((_.daylight===!0||w&&_.daylight!==!1)&&nt("daylight haze"),!t.quiet)for(let T of s)console.warn(T);return{layers:x,depth:m,env:j,planes:i,warnings:s,tone(T,F,C=.5){let V=i.find(st=>st.name===String(T).toLowerCase());return V?e0(F,V.hex,Math.min(1,V.haze*C)):(v(T),F)},between:A,apply(T){let F=T;j.fog&&(F.fog={...F.fog||{},...j.fog}),j.ambient&&(F.ambient={...F.ambient||{},...j.ambient});let C=[],V=Rt=>typeof Rt=="object"&&Rt!==null?JSON.stringify(Rt):String(Rt),st=(Rt,Bt,Dt,Et=[])=>{let et=Bt&&typeof Bt=="object"?Bt:{},Ot={...Rt,...et};for(let rt in Rt){if(Et.includes(rt)){Ot[rt]=Rt[rt]&&typeof Rt[rt]=="object"?st(Rt[rt],et[rt],`${Dt}.${rt}`):et[rt]??Rt[rt];continue}et[rt]!==void 0&&V(et[rt])!==V(Rt[rt])&&C.push(`${Dt}.${rt} ${V(et[rt])} (stack: ${V(Rt[rt])})`)}return Ot};if(j.sun&&(F.sun=st(j.sun,F.sun,"sun",["cookie","cast"])),j.shafts&&(F.shafts=st(j.shafts,F.shafts,"shafts",["streak"])),C.length){let Rt=`layerStack.apply: the env's own values are kept where it sets them: ${C.join(", ")}. The stack's light preset does not replace an explicit field; drop it from the env to take the stack's, or pass it to layerStack({ light }) to say it once`;s.includes(Rt)||(s.push(Rt),t.quiet||console.warn(Rt))}let At=F.sky;if(_.daylight!==!1&&At&&At.top&&At.bottom&&At.top.length>=3&&At.bottom.length>=3){let Rt=.5*(qa(At.top)+qa(At.bottom))*(typeof At.gain=="number"?At.gain:1);if(Rt>=hm){let Bt=nt(`a daylight env (sky luma ${Rt.toFixed(2)})`);Bt&&!t.quiet&&console.warn(Bt)}}return T}}}cn();var cM=Object.freeze([1,.75,.5]);var fM=new Float32Array(2);fe();ba();uo();Nr();var dm=256,wM=Object.freeze(["flat","plane","round","relief"]),gM=Object.freeze(["sphere","dome","cylinder","cylinderX","cone"]),bM=Object.freeze(["courses","boards","panels","tiles","scales","weave","clumps","streaks","cells","grain","marks","none"]),_M=Object.freeze(["move","turn","warp","flow","cycle","flicker"]),vM=Object.freeze(["wind","wave","ripple","noise","pulse","disturb"]),kM=Object.freeze(["mass","opening","accent","light"]),AM=Object.freeze(["wobble","chip","scallop","step"]),Eu=7,mm=1.5,zu=.025,Fu=.04,Lu=12,Ru=.7;var lr=t=>typeof t=="number"&&Number.isFinite(t),di=t=>Array.isArray(t)&&t.length===2&&lr(t[0])&&lr(t[1]),Sa=t=>Number.isInteger(t)&&t>=0&&t<=16777215,wo=t=>lr(t)&&t>=0&&t<=1;function Ur(t){if(!t||typeof t!="object")return null;if(Array.isArray(t.box)&&t.box.length===4&&t.box.every(lr))return t.box.slice();if(Array.isArray(t.outline)&&t.outline.length>=3&&t.outline.every(di)){let e=1/0,n=1/0,r=-1/0,a=-1/0;for(let s of t.outline)s[0]<e&&(e=s[0]),s[1]<n&&(n=s[1]),s[0]>r&&(r=s[0]),s[1]>a&&(a=s[1]);return[e,n,r-e,a-n]}return null}function Iu(t){let e=(t.planes||[]).filter(i=>i&&typeof i.name=="string"&&lr(i.depth)),n=e.find(i=>i.name==="sky")||null,r=e.filter(i=>i!==n),a=r.find(i=>i.depth===0)||null,s=r.filter(i=>i.depth>0).sort((i,l)=>i.depth-l.depth).slice(0,gs),o=r.filter(i=>i.depth<0).sort((i,l)=>l.depth-i.depth).slice(0,2);return{sky:n,play:a,back:s,front:o}}function pm(t){let{sky:e,back:n,front:r}=Iu(t),a=n.length?n:[{name:"bg1",depth:.5}],s=a.length,o=a.map((f,u)=>{let d={name:f.name,depth:s===1?.55:.12+.88*u/(s-1)};return lr(f.parallax)&&f.parallax>0&&f.parallax<1&&(d.parallax=f.parallax),d}),i=r.map((f,u)=>({name:f.name,z:u===0?.14:.06,parallax:lr(f.parallax)&&f.parallax>1?f.parallax:u===0?1.1:1.25})),l=t.light&&t.light.haze||{},c={};return Sa(l.color)&&(c.color=l.color),wo(l.to)&&(c.to=Math.min(.97,Math.max(.01,l.to))),wo(l.from)&&(c.from=Math.min(c.to??.7,Math.max(.005,l.from))),{planes:o,near:i,sky:!!e,haze:c,quiet:!0,...t.tones==="seen"?{fog:!1}:{}}}var bs=t=>{let e=t/255;return e<=.04045?e/12.92:Math.pow((e+.055)/1.055,2.4)},yo=t=>[bs(t>>16&255),bs(t>>8&255),bs(t&255)];function Mo(t,e){let n=t.material||{},r=Array.isArray(n.ramp)?n.ramp:e[n.ramp];return r&&r.length?r[Math.max(0,Math.min(r.length-1,Number.isInteger(n.body)?n.body:r.length>>1))]:Sa(t.tone)?t.tone:8421504}function xm(t,e,n,r){if(r[0]=0,r[1]=0,!!t){if(t.kind==="plane")r[1]=-Math.sin((t.pitch||0)*Math.PI/180)*.9,r[0]=-Math.sin((t.yaw||0)*Math.PI/180)*.9;else if(t.kind==="round"){let a=t.of||"sphere",s=t.bands>1?t.bands:5,o=i=>(Math.min(s-1,Math.floor(i*s))+.5)/s*2-1;a!=="cylinderX"&&(r[0]=o(e)*.9),a==="sphere"||a==="cylinderX"?r[1]=o(n)*.9:a==="dome"&&(r[1]=-(1-Math.min(1,Math.floor(n*s)/s))*.9)}}}function Ou(t,e={}){if(!t||!di(t.size))throw new Error("blockoutScene: the plan has no size (run validatePlan)");let n=e.view??[t.size[0],t.size[1]],r=Te(n),a=di(t.scene)?t.scene:t.size,s=Math.max(n[0],Math.round(a[0]/t.size[0]*n[0])),o=Math.max(n[1],Math.round(a[1]/t.size[1]*n[1])),i=Math.min(n[0],n[1]),l=e.seed??t.seed??1,{sky:c,play:f,back:u,front:d}=Iu(t);if(!f)throw new Error("blockoutScene: the plan has no play plane (a plane with depth 0)");let m=Su(pm(t)),x={[f.name]:m.layers.find(Y=>Y.finish)?.name??"surface"};for(let Y of u)x[Y.name]=Y.name.toLowerCase();u.length||(x.bg1="bg1");for(let Y of d)x[Y.name]=Y.name.toLowerCase();c&&(x.sky="sky");let E=t.palette&&t.palette.ramps||{},_=[...m.warnings],w=(t.shapes||[]).filter(Y=>Y&&x[Y.plane]&&Y.shape),z=e.figures===!1?w.filter(Y=>Y.figure!==!0):w,p=new Map;if(c&&t.tones!=="seen")for(let Y of z)Mm(Y)&&p.set(Y.id,wm(Y,E));let h=t.light&&t.light.key&&lr(t.light.key.azimuth)?t.light.key.azimuth*Math.PI/180:null,M=h===null?void 0:[Math.cos(h),-Math.sin(h)],y=[0,0],S={};for(let Y of u)S[Y.name]=m.planes.find(ct=>ct.name===Y.name.toLowerCase())?.detail??1;let P=(Y,ct,ht,lt)=>{let at=lt.shape,ut=Ur(at);if(!ut)return;let pt=Ut=>Ut*ct.w,gt=Ut=>Ut*ct.h,qt=Math.round(pt(ut[0])),tt=Math.round(gt(ut[1])),Nt=Math.round(pt(ut[0]+ut[2])),R=Math.round(gt(ut[1]+ut[3])),O=Mo(lt,E),ft=lt.material||{},It=lt.form||null,_t=Math.max(1,Nt-qt),Mt=Math.max(1,R-tt);ct.brush({emis:ft.emis?Math.round(ft.emis):0,nx:0,ny:0,mat:ft.light||0});let St=It&&(It.kind==="plane"||It.kind==="round")?bm(ct,qt,tt,_t,Mt):null;if(Array.isArray(at.outline)?ct.poly(at.outline.map(Ut=>[pt(Ut[0]),gt(Ut[1])]),O):at.kind==="ellipse"?ct.ellipse((qt+Nt)/2,(tt+R)/2,_t/2,Mt/2,O):ct.rect(qt,tt,_t,Mt,O),St)for(let Ut=Math.max(0,tt);Ut<Math.min(ct.h,R);Ut++)for(let Xt=Math.max(0,qt);Xt<Math.min(ct.w,Nt);Xt++){let Qt=(Ut*ct.w+Xt)*4,te=((Ut-tt)*_t+(Xt-qt))*4;ct.aux[Qt]===0||(ct.albedo[Qt]<<16|ct.albedo[Qt+1]<<8|ct.albedo[Qt+2])!==O||St[te+3]!==0&&(St[te]<<16|St[te+1]<<8|St[te+2])===O||(xm(It,(Xt-qt+.5)/_t,(Ut-tt+.5)/Mt,y),ct.setNormal(Xt,Ut,y[0],y[1]))}},b=[],q=[...c?[c]:[],...u.slice().reverse(),f,...d];for(let Y of q){let ct=x[Y.name],ht=z.filter(lt=>lt.plane===Y.name);ht.length&&(ht.sort((lt,at)=>{let ut=Ur(lt.shape),pt=Ur(at.shape);return(pt?pt[2]*pt[3]:0)-(ut?ut[2]*ut[3]:0)}),b.push({name:`plan:${Y.name}`,paint:lt=>{let at=lt.layers[ct];if(!at){lt.warn(`blockout: no layer "${ct}" for plane "${Y.name}"`);return}let ut=lt.defs[ct],pt=Y===f||d.includes(Y),gt=[0,0,at.w,at.h];for(let qt of ht){let tt=qt.material||{},R=(qt.role==="light"||qt.role==="opening"||tt.emis>0||qt.figure===!0)&&tt.cast!=="none"?{...tt,cast:"none"}:tt;at.brush({z:ut.z,occ:pt?R.cast==="slab"?255:R.cast==="form"?Or:0:0,emis:0,nx:0,ny:0});let O=p.get(qt.id);if(O){gm(at,Ur(qt.shape),O,i,l);continue}if(e.paint)try{let ft=e.paint,It={short:i,seed:l+b.length*131+ht.indexOf(qt)},_t=ft.shapeOf(qt.shape,gt,It),Mt=ft.formOf(qt.form||{kind:"flat"},gt,{...It,shape:_t,light:M}),Tt=ft.materialOf(R.ramp!=null?R:{...R,ramp:[Mo(qt,E)]},E,{...It,detail:S[Y.name]});ft.paintSurface(at,_t,Mt,Tt,{z:ut.z,ztest:!1});continue}catch(ft){lt.warn(`blockout: shape "${qt.id}" fell back to a flat fill (${ft.message})`)}P(lt,at,ct,qt)}at.brush({z:ut.z,occ:0,emis:0,nx:0,ny:0,mat:0})}}))}let D=t.light||{},U=D.key||null,G={};if(U&&lr(U.azimuth)){let Y=ht=>Math.round(ht*1e4)/1e4,ct=Il({azimuth:U.azimuth,elevation:lr(U.elevation)?U.elevation:45,behind:!!U.behind,color:yo(Sa(U.color)?U.color:16777215).map(Y),intensity:lr(U.intensity)?U.intensity:1,unit:r});G.sun=ct.sun,ct.rim&&(G.rim=ct.rim)}if(D.fill&&wo(D.fill.near)&&wo(D.fill.far)){let Y=Sa(D.haze&&D.haze.color)?yo(D.haze.color):[1,1,1],ct=Math.max(Y[0],Y[1],Y[2],.001),ht=lt=>Y.map(at=>Math.round(bs(lt*255)*(.5+.5*(at/ct))*1e4)/1e4);G.ambient={near:ht(D.fill.near),far:ht(D.fill.far)}}let Z=c?z.filter(Y=>Y.plane==="sky"):[];if(Z.length){let Y=Z.slice().sort((lt,at)=>(Ur(lt.shape)||[0,0])[1]-(Ur(at.shape)||[0,0])[1]),ct=p.get(Y[0].id),ht=p.get(Y[Y.length-1].id);G.sky={top:yo(ct?ct[0]:Mo(Y[0],E)),bottom:yo(ht?ht[ht.length-1]:Mo(Y[Y.length-1],E))}}let Q={};for(let Y of m.layers){let ct=Array.isArray(Y.parallax)?Y.parallax:[Y.parallax,Y.parallax];Q[Y.name]=[Math.round(n[0]+(s-n[0])*ct[0]),Math.round(n[1]+(o-n[1])*ct[1])]}let K=Y=>(Q[Y]||[s,o])[0],B=Y=>(Q[Y]||[s,o])[1],j=(Y,ct,ht,lt)=>{let at=0,ut=1/0,pt=K(x[Y.plane]),gt=B(x[Y.plane]);for(let qt of z){let tt=qt.material&&qt.material.emis,Nt=qt.plane===Y.plane&&tt>0?Ur(qt.shape):null;if(!Nt)continue;let R=Math.max(Nt[0]*pt-ct,0,ct-(Nt[0]+Nt[2])*pt),O=Math.max(Nt[1]*gt-ht,0,ht-(Nt[1]+Nt[3])*gt),ft=Math.hypot(R,O);ft<=lt&&ft<ut&&(ut=ft,at=Math.round(tt))}return at},g=(D.lamps||[]).filter(Y=>x[Y.plane]&&lr(Y.x)&&lr(Y.y)).map(Y=>{let ct=Math.round(Y.x*K(x[Y.plane])),ht=Math.round(Y.y*B(x[Y.plane])),lt=Math.max(2,Math.round((Y.radius||.15)*i)),at=j(Y,ct,ht,lt);return{x:ct,y:ht,layer:x[Y.plane],color:Sa(Y.color)?Y.color:16777215,radius:lt,...at?{emis:at}:{}}}),v=(D.mirrors||[]).filter(Y=>x[Y.plane]&&lr(Y.line)).map(Y=>({axis:Y.axis==="x"?"x":"y",line:Math.round(Y.line*(Y.axis==="x"?K(x[Y.plane]):B(x[Y.plane]))),layer:x[Y.plane]})),A=(Y,ct="")=>{let ht=ct?K(ct):s,lt=ct?B(ct):o;return[Math.round(Y[0]*ht),Math.round(Y[1]*lt),Math.max(1,Math.round(Y[2]*ht)),Math.max(1,Math.round(Y[3]*lt))]},N=new Map(z.map(Y=>[Y.id,Y])),$=(t.motion||[]).filter(Y=>N.has(Y.shape)).map(Y=>{let ct=N.get(Y.shape);return{shape:Y.shape,layer:x[ct.plane],op:Y.op,field:Y.field??null,amp:Math.max(1,Math.round((Y.amp??.006)*i)),period:Y.period??null,box:A(Ur(ct.shape)||[0,0,1,1],x[ct.plane])}}),H=(t.regions||[]).filter(Y=>Y&&Array.isArray(Y.box)).map(Y=>({name:Y.name,shape:Y.shape??null,box:A(Y.box)})),X=w.filter(Y=>Y.figure===!0&&Ur(Y.shape)).map(Y=>({id:Y.id,layer:x[Y.plane],box:A(Ur(Y.shape),x[Y.plane])})),nt=new Set;for(let Y of t.palette&&t.palette.colors||[])Sa(Y)&&nt.add(Y);for(let Y of Object.values(E))if(Array.isArray(Y))for(let ct of Y)Sa(ct)&&nt.add(ct);for(let Y of p.values())for(let ct of Y)nt.add(ct);let T=dm-Math.max(0,e.spare??40),F=G.ambient||{near:[.1,.1,.1],far:[.1,.1,.1]},C=G.sun?G.sun.color.map(Y=>Y*(G.sun.intensity??1)*1.75):null,V=new Map(m.planes.map(Y=>[Y.name,Y])),st=new Map,At=[],Rt=[],Bt=[],Dt=new Set,Et=[0,0,0],et=(Y,ct,ht,lt,at,ut)=>{let pt=`${ct}|${ht}|${lt}|${at?at.haze:0}|${ut}`;if(Dt.has(pt))return;Dt.add(pt);let gt=C?Lu:1,qt=lt?Lu:1;for(let tt of ct){let Nt=yo(tt);for(let R=0;R<gt;R++)for(let O=0;O<qt;O++){let ft=gt>1?(R/(gt-1))**3:0,It=qt>1?(O/(qt-1))**3:0,_t=0;for(let St=0;St<3;St++)Et[St]=Nt[St]*(ht[St]+(C?C[St]*ft:0)+(lt?lt[St]*It:0)),Et[St]>_t&&(_t=Et[St]);if(_t>Ru)for(let St=0;St<3;St++)Et[St]*=Ru/_t;if(at)for(let St=0;St<3;St++)Et[St]+=(at.color[St]-Et[St])*at.haze;let Mt=_l(Et),Tt=st.get(Mt);Tt===void 0?(st.set(Mt,At.length),At.push(Mt),Rt.push(ut),Bt.push(Y)):Rt[Tt]<ut&&(Rt[Tt]=ut,Bt[Tt]=Y)}}};for(let Y of z){let ct=Y.material||{},ht=Y.plane,lt=x[ht],at=Ur(Y.shape);if(ht==="sky"||!at||ct.light&&ct.light.unlit||ct.emis>0||d.some(Tt=>Tt.name===ht))continue;let ut=Array.isArray(ct.ramp)?ct.ramp:E[ct.ramp],pt=ut?Math.max(0,Math.min(ut.length-1,Number.isInteger(ct.body)?ct.body:ut.length>>1)):0,gt=ut&&ut.length?ut.slice(Math.max(0,pt-2),pt+3).filter(Sa):[Mo(Y,E)];if(!gt.length)continue;let qt=ht===f.name?null:V.get(lt),tt=qt&&t.tones!=="seen"&&qt.haze>0?qt:null,Nt=(ht===f.name?1:.7)*(at[2]*at[3]<.01?.8:1),R=ht===f.name?F.near:F.far,[O,ft,It,_t]=A(at,lt),Mt=!1;for(let Tt of g){if(Tt.layer!==lt)continue;let St=Math.max(O-Tt.x,0,Tt.x-(O+It)),Ut=Math.max(ft-Tt.y,0,Tt.y-(ft+_t));St*St+Ut*Ut>=Tt.radius*Tt.radius||(Mt=!0,et(Y.id,gt,R,yo(Tt.color).map(Xt=>Xt*mm),tt,Nt))}Mt||et(Y.id,gt,R,null,tt,Nt)}let Ot=At.length,rt=new Float64Array(Ot),Lt=new Float64Array(Ot),zt=new Float64Array(Ot),vt=new Float64Array(Ot).fill(1/0);for(let Y=0;Y<Ot;Y++){let ct=$r(At[Y]);rt[Y]=ct[0],Lt[Y]=ct[1],zt[Y]=ct[2]}let Gt=Y=>{let ct=$r(Y);for(let ht=0;ht<Ot;ht++){let lt=(rt[ht]-ct[0])**2+(Lt[ht]-ct[1])**2+(zt[ht]-ct[2])**2;lt<vt[ht]&&(vt[ht]=lt)}};for(let Y of nt)Gt(Y);for(;;){let Y=-1,ct=zu*zu;for(let ht=0;ht<Ot;ht++){let lt=vt[ht]*Rt[ht]*Rt[ht];lt>ct&&(ct=lt,Y=ht)}if(Y<0)break;if(nt.size>=T){let ht=0,lt=-1;for(let at=0;at<Ot;at++)vt[at]>ht&&(ht=vt[at],lt=at);Math.sqrt(ht)>Fu&&_.push(`blockout: the palette is full (${nt.size} of ${T} colours): a lit tone of shape "${Bt[lt]}" is left ${Math.sqrt(ht).toFixed(3)} (Oklab) from its nearest entry, far enough to snap to another hue (${Fu} at most); merge ramps in the plan or lower \`spare\``);break}nt.add(At[Y]),Gt(At[Y])}let{start:wt,first:Ht}=ym(t,n);return{stack:m,stages:b,size:[s,o],view:n,seed:l,env:G,key:U,layerOf:x,layerBox:Q,lamps:g,mirrors:v,motion:$,regions:H,figures:X,colors:[...nt],start:wt,first:Ht,warnings:_}}function ym(t,e){let n=e??t.size,r=di(t.scene)?t.scene:t.size,a=Math.max(n[0],Math.round(r[0]/t.size[0]*n[0])),s=Math.max(n[1],Math.round(r[1]/t.size[1]*n[1])),o=di(t.start)&&wo(t.start[0])&&wo(t.start[1]),i=o?t.start:[0,1],l=Math.max(0,Math.min(a-n[0],Math.round(i[0]*a-n[0]/2))),c=Math.max(0,Math.min(s-n[1],Math.round(i[1]*s-n[1]/2)));return{size:[a,s],start:o?[Math.round(i[0]*a),Math.round(i[1]*s)]:[l+(n[0]>>1),c+(n[1]>>1)],first:[l,c,n[0],n[1]]}}function Mm(t){let e=t.shape,n=t.material||{};return t.plane==="sky"&&e&&Array.isArray(e.box)&&e.kind!=="ellipse"&&!e.edge&&!(n.emis>0)&&(!t.form||t.form.kind==="flat")&&(!n.pattern||n.pattern.kind==="none")}function wm(t,e){let n=t.material||{},r=Array.isArray(n.ramp)?n.ramp:e[n.ramp],a=Mo(t,e);if(!r||r.length<2)return[a];let s=r.length,o=Math.max(0,Math.min(s-1,Number.isInteger(n.body)?n.body:s>>1)),i=$r(a),l=$r(r[Math.max(0,o-1)]),c=$r(r[Math.min(s-1,o+1)]),f=[];for(let u=0;u<Eu;u++){let d=u/(Eu-1)*2-1,m=d<0?l:c,x=Math.abs(d)*.6,E=Do(i[0]+(m[0]-i[0])*x,i[1]+(m[1]-i[1])*x,i[2]+(m[2]-i[2])*x);f[f.length-1]!==E&&f.push(E)}return f}function gm(t,e,n,r,a){let s=Math.max(0,Math.round(e[0]*t.w)),o=Math.min(t.w,Math.round((e[0]+e[2])*t.w)),i=Math.max(0,Math.round(e[1]*t.h)),l=Math.min(t.h,Math.round((e[1]+e[3])*t.h)),c=n.length;if(c<2||l-i<c*3){t.rect(s,i,o-s,l-i,n[c>>1]);return}let f=(l-i)/c,u=Math.min(f*.3,r*.02),d=2*Math.PI/(r*1.3),m=a%97*.37;for(let x=s;x<o;x++){let E=i;for(let _=0;_<c;_++){let w=Math.sin(x*d+_*1.7+m)+.5*Math.sin(x*d*2.3+_*2.9+m),z=_===c-1?l:Math.max(E,Math.min(l,Math.round(i+f*(_+1)+u*w)+(x+_&1)));z>E&&t.rect(x,E,1,z-E,n[_]),E=z}}}function bm(t,e,n,r,a){let s=new Uint8Array(r*a*4);for(let o=0;o<a;o++)for(let i=0;i<r;i++){let l=e+i,c=n+o;if(l<0||c<0||l>=t.w||c>=t.h)continue;let f=(c*t.w+l)*4,u=(o*r+i)*4;s[u]=t.albedo[f],s[u+1]=t.albedo[f+1],s[u+2]=t.albedo[f+2],s[u+3]=t.aux[f]}return s}fe();fe();function Nu(t,e,n,r){return n=Math.max(0,Math.round(n)),r=Math.max(0,Math.round(r)),{x:Math.round(t),y:Math.round(e),w:n,h:r,m:new Uint8Array(n*r),f:null}}function $a(t,e,n,r){let a=Nu(t,e,n,r);return a.m.fill(1),a}function go(t,e,n,r,a){let s=Nu(t,e,n,r);for(let o=0;o<s.h;o++)for(let i=0;i<s.w;i++){let l=a(s.x+i,s.y+o);s.m[o*s.w+i]=l>0?l>=255?255:l<1?1:l|0:0}return s}function Du(t,e,n){let r=e-t.x,a=n-t.y;return r>=0&&a>=0&&r<t.w&&a<t.h?t.m[a*t.w+r]:0}fe();Nr();fe();fe();Nr();fe();var cr={dz:0,nx:0,ny:0,emis:-1};var qM=Object.freeze({courses:Object.freeze([18,8]),boards:Object.freeze([34,5]),panels:Object.freeze([24,16]),tiles:Object.freeze([12,12]),scales:Object.freeze([10,8]),weave:Object.freeze([6,6]),clumps:Object.freeze([11,8]),streaks:Object.freeze([70,5]),cells:Object.freeze([17,28]),grain:Object.freeze([38,10])});function Pu(t,e){let n=e.wear;if(!n)return 0;let r=Te(e.unit),a=typeof n=="number"?_m:n,s=typeof n=="number"?n:n.amount??.5;if(s<=0||(e.detail??1)<.67)return 0;let o=Math.max(3,a.run??r.px(5,3)),i=Math.max(o*2,a.cluster??r.px(26)),l=(e.seed??0)+587;if(i/Math.max(t.du,t.dv)<o)return 0;let c=Tn(t.u/i,t.v/i,l);if(c<.56)return 0;let f=t.x,u=t.y;t.uy!==0&&(f=Math.floor(t.x*t.ux+t.y*t.uy),u=Math.floor(t.y*t.ux-t.x*t.uy));let d=u>>1,m=Oe(d>>1,3,l+1)*o,x=Math.floor(f+m),E=Math.floor(x/o),_=x-E*o;if(((d^E)&1)!==(Oe(E,d>>1,l+6)<.5?0:1)||Oe(E,d,l+2)>=s*Math.min(1,(c-.56)*5)*Math.min(1,t.k))return 0;let w=2+Math.floor(Oe(E,u,l+3)*(o-2)),z=Math.floor(Oe(E,u,l+4)*(o-w));return _<z||_>=z+w||(u&1)===1&&Oe(E,d,l+5)<.45?0:a.step??-1}var _m=Object.freeze({});cn();var _s=6,Ga={mat:0,ao:0};function Mr(t,e,n,r,a={}){let s=r,o=s.ramp,i=s.body??o.length>>1,l=s.pattern??null,c=s.emis??0,f=a.clip??null,u=a.part??0,d=!!s.wear,m=t.zb,x=t.occ,E=t.emis,_=t.nx,w=t.ny,z=t.ztest,p=t.matId,h=t.ao,M=a.z!==void 0&&a.z>=na,y=a.z!==void 0?M?255:hn(a.z):t.zb,S=!!(s.light&&s.light.unlit),P=S&&a.shade?a.shade:null,b=0,q=0,D=0;if(P){let g=P.light??km,v=Math.hypot(g[0],g[1])||1;b=g[0]/v,q=g[1]/v,D=P.steps??1}Ga.mat=s.light??0,Ga.ao=0,t.brush(Ga),t.occ=(s.occ??0)&255,a.ztest!==void 0&&(t.ztest=a.ztest);let U=Bu,G=e.w,Z=e.m,Q=t.rejected,K=a.origin?Math.round(a.origin[0]):0,B=a.origin?Math.round(a.origin[1]):0;ca.x=K,ca.y=B;let j=0;for(let g=0;g<e.h;g++){let v=e.y+g;if(!(v<0||v>=t.h))for(let A=0;A<G;A++){let N=Z[g*G+A];if(!N||u&&N!==u)continue;let $=e.x+A;if($<0||$>=t.w||f&&!Du(f,$,v)||!n.at($,v,U))continue;U.x=$-K,U.y=v-B,cr.dz=0,cr.nx=0,cr.ny=0,cr.emis=-1;let H=i+(l?l(U,s):0);d&&(H+=Pu(U,s));let X=U.nx,nt=U.ny;if(cr.nx!==0||cr.ny!==0){X+=cr.nx*U.ux+cr.ny*U.vx,nt+=cr.nx*U.uy+cr.ny*U.vy;let C=Math.hypot(X,nt);C>1&&(X/=C,nt/=C)}P&&(H+=Math.round((X*b+nt*q)*D*1.4));let T=U.dz+cr.dz;T=T<-_s?-_s:T>_s?_s:T;let F=M?255:y+T;t.zb=F<1?1:F>254&&!M?254:F,t.emis=(cr.emis>=0?cr.emis:c)&255,t.nx=Math.round(X*127+128),t.ny=Math.round(nt*127+128),t.put($,v,Cr(o,H)),j++}}return ca.x=0,ca.y=0,j-=t.rejected-Q,Ga.mat=p,Ga.ao=h,t.brush(Ga),Ga.mat=0,t.zb=m,t.occ=x,t.emis=E,t.nx=_,t.ny=w,t.ztest=z,j}var km=Object.freeze([-.5,-1]);var n0=6,Wr=16,nw=new Int32Array(Wr).fill(2147483647),rw=new Int32Array(Wr),aw=new Int32Array(Wr),ow=new Float32Array(Wr),iw=new Uint8Array(Wr),sw=new Float32Array(Wr),lw=new Int8Array(Wr),cw=new Float32Array(Wr*n0),fw=new Float32Array(Wr*n0),uw=new Float32Array(Wr*n0);var hw=new Float32Array(0),dw=new Float32Array(0),mw=new Int16Array(0),pw=new Int16Array(0),xw=Object.freeze([[.02,3.5],[.065,1.2]]);var yw=Object.freeze([.4,.75]),Mw=Object.freeze([.35,.75]);var ww=Object.freeze([Object.freeze([.75,.15,-.55]),Object.freeze([.8,.4,-.1,-.6]),Object.freeze([.8,.5,.2,-.25,-.65]),Object.freeze([.82,.58,.32,.08,-.3,-.68])]),gw=Object.freeze([Object.freeze([.3,.72]),Object.freeze([.2,.47,.76]),Object.freeze([.14,.34,.57,.8]),Object.freeze([.11,.27,.45,.64,.83])]);var bw=Object.freeze([-.5,-1]);var Bu={u:0,v:0,du:1,dv:1,nx:0,ny:0,dz:0,k:1,ux:1,uy:0,vx:0,vy:1,x:0,y:0},ca={x:0,y:0},Pw=Math.PI/180;var Cw=Object.freeze([-.5,-1]);function Tm(t){t.ux=1,t.uy=0,t.vx=0,t.vy=1,t.k=1,t.dz=0}function Vr(t={}){let e=t.origin?t.origin[0]:0,n=t.origin?t.origin[1]:0,r=!t.origin;return{kind:"flat",free:r,at(a,s,o){return o.u=a-e,o.v=s-n,r&&(o.u-=ca.x,o.v-=ca.y),o.du=1,o.dv=1,o.nx=0,o.ny=0,Tm(o),!0},to(a,s,o){return o[0]=e+a+(r?ca.x:0),o[1]=n+s+(r?ca.y:0),o[2]=1,!0}}}var Uw=Object.freeze([.3,.72]),Bw=Object.freeze([.2,.47,.76]),jw=Object.freeze([.14,.34,.57,.8]),Xw=Object.freeze([.11,.27,.45,.64,.83]);var qw=Object.freeze([.4,.75]);var $w=Object.freeze([-.55,-.6,0,-.8,.55,-.6,-.8,-.15,.8,-.15,0,0,-.45,-.2,.2,.4]);var tg=Object.freeze([17,28]),eg=Object.freeze({});var ng=Object.freeze([-.55,-.6,0,-.8,.55,-.6,-.8,-.15,.8,-.15,0,0,-.45,-.2,.2,.4]);fe();var lg=ec();var cg=Object.freeze([4,10,19]);var fg=Object.freeze({});fe();var xg=new Float32Array(3);fe();var gg=new Float64Array(256);var bg=new Uint16Array(0),_g=new Uint16Array(0),vg=new Int32Array(0),kg=new Float32Array(0);fe();var zm=Object.freeze([0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5]),Og=(()=>{let t=[0,2,3,1],e=new Float32Array(64);for(let n=0;n<8;n++)for(let r=0;r<8;r++)e[n*8+r]=(4*zm[(n&3)*4+(r&3)]+t[(n>>2)*2+(r>>2)]+.5)/64;return e})();Nr();cn();fe();Nr();var Wg=Object.freeze({wide:[.84,1.2],tall:[.84,1.2],lean:[-1,1],sag:[0,1],wear:[0,1],tone:[-1,1,"int"]});var Vg=Object.freeze({wide:1,tall:1,lean:0,sag:0,wear:.5,tone:0});fe();Nr();var ub=Object.freeze([.5,1]),hb=Object.freeze([.6,-.3]);fe();Vn();fe();fe();fe();ea();var Xb=Uint8Array.of(0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5);fe();var Qb=Object.freeze([0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5]);fe();var r_=Object.freeze({unlit:!0});fe();var y_=Object.freeze([.45,.8]);var b_=Object.freeze({NONE:0,BACK:1,FLOOR:2,CEIL:3,LEFT:4,RIGHT:5});fe();var N_=Object.freeze([0,0]),D_=Object.freeze([.35,.75]),P_=Object.freeze([.06,.11]),C_=Object.freeze([Object.freeze([.75,.1,-.6]),Object.freeze([.8,.4,-.1,-.6]),Object.freeze([.8,.5,.15,-.4,-.7]),Object.freeze([.82,.58,.3,.05,-.4,-.7])]);fe();var o5=Object.freeze([.4,.75]),i5=Object.freeze([.35,.75]);var s5=Object.freeze([Object.freeze([.75,.25,-.55]),Object.freeze([.78,.42,.14,-.55]),Object.freeze([.8,.52,.26,-.22,-.62]),Object.freeze([.82,.58,.34,.12,-.28,-.66])]);var l5=Object.freeze([Object.freeze([.75,0,-.6]),Object.freeze([.8,.4,0,-.62]),Object.freeze([.8,.46,0,-.44,-.72]),Object.freeze([.82,.56,.28,0,-.44,-.72])]);fe();var h5=Object.freeze({unlit:!0});fe();var x5=Int8Array.of(1,-1,0,0,1,1,-1,-1),y5=Int8Array.of(0,0,1,-1,1,-1,1,-1);var{EMPTY:J5,SOLID:tv,ONEWAY:ev,LADDER:nv,SLOPE_R:rv,SLOPE_L:av,HAZARD:ov,WATER:iv,WATER_SURFACE:sv,CRUMBLE:lv,BREAKABLE:cv}=qe;fe();var Pm=Object.freeze({BODY_W:8,BODY_H:16,END_MARGIN:4,RUN_MAX:120,RUN_ACCEL:1200,RUN_DECEL:1400,RUN_TURN:1800,RUN_REDUCE:400,AIR_MULT:.65,GRAVITY:900,HALF_GRAV_THRESHOLD:40,MAX_FALL:300,FAST_FALL_MAX:400,JUMP_SPEED:285,JUMP_CUT_MULT:.45,COYOTE_TIME:.1,INPUT_BUFFER:.1,CORNER_CORRECTION:4,LEDGE_POP:4,ONEWAY_DROP_TIME:.15,LADDER_UP:60,LADDER_DOWN:90,LADDER_SNAP:120,HARD_LANDING_PX:48,STEP_UP:1,SLIDE_ANGLE:0,SLIDE_ACCEL:700,SLIDE_MAX:240,WALL_SLIDE_MAX:0,WALL_JUMP_X:0,WALL_JUMP_Y:270,WALL_JUMP_LOCK:.14,WALL_REACH:2,WALL_COYOTE:.08,SWIM:0,SWIM_DEPTH:8,SWIM_FLOAT:.75,SWIM_RUN_MAX:60,SWIM_DRAG:.5,SWIM_ACCEL:500,SWIM_RISE:50,SWIM_SINK:70,SWIM_STROKE:120,SWIM_JUMP:240}),bv=Object.freeze(["BODY_W","BODY_H","END_MARGIN","RUN_MAX","RUN_ACCEL","RUN_DECEL","RUN_TURN","RUN_REDUCE","GRAVITY","HALF_GRAV_THRESHOLD","MAX_FALL","FAST_FALL_MAX","JUMP_SPEED","CORNER_CORRECTION","LEDGE_POP","LADDER_UP","LADDER_DOWN","LADDER_SNAP","HARD_LANDING_PX","SLIDE_ACCEL","SLIDE_MAX","WALL_SLIDE_MAX","WALL_JUMP_X","WALL_JUMP_Y","WALL_REACH","SWIM_DEPTH","SWIM_RUN_MAX","SWIM_ACCEL","SWIM_RISE","SWIM_SINK","SWIM_STROKE","SWIM_JUMP"]);fe();fe();var Xv=Math.PI/180,qv=Object.freeze({}),i0=6,Cm=256,$v=new Float32Array(Cm*i0);var Gv=new Float32Array(1);fe();cn();Vn();fe();var Zv=Math.PI*2;var Qv=new Float32Array(2),Jv=Object.freeze(["wind","wave","ripple","noise","pulse","disturb"]);var c3=Math.PI*2,f3=new Float32Array(2);var u3=Xn({});fe();var v3=Object.freeze({blend:"alpha",lit:!1,gain:1,z:0,air:!1,on:null,absorb:1});fe();Vn();cn();fe();var R3=Math.PI*2;Vn();cn();fe();fe();uo();var O3=Math.PI*2,N3=Object.freeze({squash:Object.freeze({f:7,z:.35}),lean:Object.freeze({f:5,z:.9}),look:Object.freeze({f:4,z:.8}),tip:Object.freeze({f:3,z:.3}),cloth:Object.freeze({f:4.5,z:.45}),pose:Object.freeze({f:6,z:1}),snap:Object.freeze({f:14,z:1}),whip:Object.freeze({f:11,z:.55}),drift:Object.freeze({f:1.2,z:1}),aim:Object.freeze({f:6,z:.5}),heavy:Object.freeze({f:2.5,z:.7})}),D3=new Float64Array(2);var mi=()=>new Float64Array([1,0,0,0,-1,0]);function vs(t,e){let n=(e.sx??1)*(e.turn??1),r=e.sy??1,a=e.shear??0,s=e.rot??0,o=Math.cos(s),i=Math.sin(s),l=n,c=n*a,f=0,u=-r;return t[0]=o*l-i*f,t[1]=o*c-i*u,t[2]=e.px,t[3]=i*l+o*f,t[4]=i*c+o*u,t[5]=e.py,t}function gr(t,e,n,r){return r[0]=t[0]*e+t[1]*n+t[2],r[1]=t[3]*e+t[4]*n+t[5],r}function ks(t,e){let n=t[0]*t[4]-t[1]*t[3];if(Math.abs(n)<1e-9)return!1;let r=1/n;return e[0]=t[4]*r,e[1]=-t[1]*r,e[3]=-t[3]*r,e[4]=t[0]*r,e[2]=-(e[0]*t[2]+e[1]*t[5]),e[5]=-(e[3]*t[2]+e[4]*t[5]),!0}function Zu(t,e,n={}){let r=t*e,a=n.maxRects??256,s=new Uint8Array(r),o=new Uint8Array(r),i=new Int32Array([t,e,-1,-1]),l=new Float64Array(32),c={rx:new Int16Array(a),ry:new Int16Array(a),rw:new Int16Array(a),rh:new Int16Array(a),key:new Uint8Array(a),n:0,nSil:0,dropped:0},f=64,u=new Int16Array(f),d=new Int16Array(f),m=new Int16Array(f),x=new Int16Array(f),E=new Int16Array(f),_=new Uint8Array(f),w=n.ox??t>>1,z=n.oy??e-2;function p(S,P,b){S<1||P<1||S>=t-1||P>=e-1||(s[P*t+S]=b,S<i[0]&&(i[0]=S),S>i[2]&&(i[2]=S),P<i[1]&&(i[1]=P),P>i[3]&&(i[3]=P))}function h(S,P,b,q,D){let U=c.n;if(U>=a){c.dropped++;return}c.rx[U]=S-w,c.ry[U]=P-z,c.rw[U]=b,c.rh[U]=q,c.key[U]=D,c.n=U+1}function M(S,P,b,q){let D=0,U=i[0],G=i[2];for(let Z=i[1];Z<=i[3]+1;Z++){let Q=0;if(Z<=i[3]){let B=Z*t,j=U;for(;j<=G;){let g=S[B+j];if(g<P||g>b){j++;continue}let v=j;for(j++;j<=G;){let A=S[B+j];if(A<P||A>b)break;j++}Q<f&&(x[Q]=v,E[Q]=j,_[Q]=0,Q++)}}let K=0;for(let B=0;B<D;B++){let j=!1;for(let g=0;g<Q;g++)if(!_[g]&&x[g]===u[B]&&E[g]===d[B]){_[g]=1,j=!0;break}j?(u[K]=u[B],d[K]=d[B],m[K]=m[B],K++):h(u[B],m[B],d[B]-u[B],Z-m[B],q)}D=K;for(let B=0;B<Q;B++)!_[B]&&D<f&&(u[D]=x[B],d[D]=E[B],m[D]=Z,D++)}}let y={w:t,h:e,ox:w,oy:z,part:s,tone:o,bb:i,list:c,reduced:!1,clear(){if(i[2]>=i[0])for(let S=i[1];S<=i[3];S++){let P=S*t;s.fill(0,P+i[0],P+i[2]+1),o.fill(0,P+i[0],P+i[2]+1)}i[0]=t,i[1]=e,i[2]=-1,i[3]=-1,c.n=0,c.nSil=0,c.dropped=0},put:p,capsule(S,P,b,q,D,U,G){let Z=D>U?D:U,Q=Math.floor((S<b?S:b)-Z),K=Math.ceil((S>b?S:b)+Z),B=Math.floor((P<q?P:q)-Z),j=Math.ceil((P>q?P:q)+Z),g=b-S,v=q-P,A=g*g+v*v;for(let N=B;N<=j;N++)for(let $=Q;$<=K;$++){let H=$+.5-S,X=N+.5-P,nt=A>1e-6?(H*g+X*v)/A:0;nt=nt<0?0:nt>1?1:nt;let T=H-g*nt,F=X-v*nt,C=D+(U-D)*nt;T*T+F*F<=C*C&&p($,N,G)}},polyFill(S,P,b,q){let D=1/0,U=-1/0;for(let Q=0;Q<b;Q++)P[Q]<D&&(D=P[Q]),P[Q]>U&&(U=P[Q]);let G=Math.ceil(D-.5),Z=Math.ceil(U-.5)-1;G<1&&(G=1),Z>e-2&&(Z=e-2);for(let Q=G;Q<=Z;Q++){let K=Q+.5,B=0;for(let j=0,g=b-1;j<b;g=j++){let v=P[g],A=P[j];v<=K!=A<=K&&B<32&&(l[B++]=S[g]+(K-v)*(S[j]-S[g])/(A-v))}for(let j=1;j<B;j++){let g=l[j],v=j-1;for(;v>=0&&l[v]>g;)l[v+1]=l[v],v--;l[v+1]=g}for(let j=0;j+1<B;j+=2){let g=Math.ceil(l[j]-.5),v=Math.ceil(l[j+1]-.5)-1;for(let A=g;A<=v;A++)p(A,Q,q)}}},line(S,P,b,q,D,U=!0){let G=Math.floor(S),Z=Math.floor(P),Q=Math.floor(b),K=Math.floor(q),B=Math.abs(Q-G),j=-Math.abs(K-Z),g=G<Q?1:-1,v=Z<K?1:-1,A=B+j;for(let N=0;N<t+e&&((!U||G>0&&Z>0&&G<t-1&&Z<e-1&&s[Z*t+G]===0)&&p(G,Z,D),!(G===Q&&Z===K));N++){let $=2*A;$>=j&&(A+=j,G+=g),$<=B&&(A+=B,Z+=v)}},classify(S){if(i[2]<i[0])return;let P=S.limbMax??0,b=S.outline,q=S.mid,D=S.rim??-1;for(let U=i[1];U<=i[3];U++){let G=U*t;for(let Z=i[0];Z<=i[2];Z++){let Q=G+Z,K=s[Q];if(K===0)continue;if(K<=P){o[Q]=S.limbTone?S.limbTone(K):b;continue}if(s[Q-1]<=P||s[Q+1]<=P||s[Q-t]<=P||s[Q+t]<=P){o[Q]=b;continue}let B=D>=0&&Q-2*t>=0&&s[Q-2*t]<=P,j=S.tone?S.tone(Z,U,K,B):-1;j<0&&(j=B?D:q),o[Q]=j}}},emit(S,P){c.n=0,c.dropped=0,M(o,1,255,S),c.nSil=c.n;for(let b=0;b<P.length;b++)P[b]!==S&&M(o,P[b],P[b],P[b]);return c.n},emitBudget(S,P,b,q,D=8){if(y.reduced){let U=y.emit(S,P);if(U<=q-D)return y.reduced=!1,U}else{let U=y.emit(S,P);if(U<=q)return U;y.reduced=!0}return y.emit(S,b)}};return y}function Qu(t,e,n,r,a,s=0,o=e.n){for(let i=s;i<o;i++)t.rect(n+e.rx[i],r+e.ry[i],e.rw[i],e.rh[i],a[e.key[i]])}Vn();cn();var nk=Object.freeze({steady:{base:1,breath:.006,breathS:5.2,share:0,wave:"none",hz:0,amp:0,reach:1,duty:1},flame:{base:1,breath:.006,breathS:5.2,share:.3,wave:"step",hz:6,amp:.1,reach:.45,duty:1},gutter:{base:.4,breath:0,breathS:5.2,share:.6,wave:"drop",hz:5,amp:.5,reach:.7,duty:.6},pulse:{base:.4,breath:0,breathS:5.2,share:.6,wave:"sine",hz:1/2.4,amp:0,reach:1,duty:1},neon:{base:.65,breath:0,breathS:5.2,share:.35,wave:"drop",hz:12,amp:.25,reach:1,duty:.94},strobe:{base:0,breath:0,breathS:5.2,share:1,wave:"square",hz:2,amp:0,reach:1,duty:.5}});var rk=Object.freeze({intensity:.4,radius:.6,spill:.5,spillGain:.45,gi:.5,glass:.65,warm:.5,cap:.3}),ak=Object.freeze({bracket:{w:5,h:7,arm:5,post:0},post:{w:5,h:7,arm:0,post:22},lantern:{w:6,h:8,arm:0,post:0}});var ok=Math.PI*2;var wk=Math.PI*2;Vn();cn();fe();var Tk=Math.PI*2,zn=t=>new Int8Array(t),c0=[-2,-1,4,0,-2,0,4,0,2,-1,1,0,3,-1,1,2,-3,0,1,0],f0=[-1,-1,2,0,-1,0,2,0],pi=[-1,-1,3,0,-2,0,5,0,-1,1,3,0,1,-1,1,2],Sk={birds:{rest:zn([1,-6,2,0,1,-5,2,0,3,-5,1,2,0,-4,3,0,-1,-3,4,0,-1,-3,2,1,-2,-2,3,0,0,-1,1,1]),alt:zn([-1,-4,3,0,-2,-3,5,0,-1,-2,2,0,2,-2,1,0,3,-1,1,2,0,-1,1,1]),fly:[zn([...c0,-1,-3,2,1,-1,-2,2,1]),zn([...c0,-3,-1,5,1]),zn([...c0,-1,1,2,1,-1,2,2,1])]},bats:{rest:zn([0,0,1,1,-1,1,3,1,-1,2,3,0,-1,3,3,0,0,4,1,0,-1,5,1,0,1,5,1,0]),alt:zn([0,0,1,1,-2,1,5,1,-1,2,3,0,-1,3,3,0,0,4,1,0,-1,5,1,0,1,5,1,0]),fly:[zn([...f0,-3,-2,2,1,1,-2,2,1,-4,-3,2,1,2,-3,2,1]),zn([...f0,-5,-1,4,1,1,-1,4,1]),zn([...f0,-3,1,2,1,1,1,2,1,-4,2,2,1,2,2,2,1])]},fish:{rest:zn([...pi,-4,-1,1,1,-3,0,1,1,-4,1,1,1]),alt:zn([...pi,-3,0,2,1]),fly:[zn([...pi,-4,-1,1,1,-3,0,1,1]),zn([...pi,-4,0,2,1]),zn([...pi,-3,0,1,1,-4,1,1,1])]},insects:{rest:zn([0,0,1,0]),alt:zn([0,0,1,0,-1,-1,1,1,1,-1,1,1]),fly:[zn([0,0,1,0,-1,-1,1,1,1,-1,1,1]),zn([0,0,1,0,-1,0,1,1,1,0,1,1]),zn([0,0,1,0,0,-1,1,1])]}};fe();var Ik=Math.PI*2;var Ok=Object.freeze({blend:"add",lit:!1,gain:1,z:0,air:!0,on:null,absorb:1}),Nk=Object.freeze({blend:"alpha",lit:!1,gain:1,z:0,air:!1,on:null,absorb:1});Vn();cn();fe();Nr();cn();fe();var jk=Math.PI*2;var Xk=Math.PI/180,qk=new Float32Array(2),$k={n:0,m:new Uint8Array(0),d:new Uint8Array(0),use:new Uint8Array(0),on:0,src:new Int32Array(0),u:new Float32Array(0),v:new Float32Array(0),om:new Uint8Array(0),od:new Uint8Array(0)};var Jk=Math.PI*2;var tA=new Float64Array(8);fe();Vn();cn();fe();fe();Vn();cn();var u0=[16777215,14211288,10132122],th=[11579568,7368816],_o=[15263976,12632256],uA=Math.PI*2,hA=Math.PI/180,eh=Object.freeze({smoke:{rate:10,angle:-90,spread:25,speed:[14,30],life:[.8,1.6],gravity:-12,drag:.8,wind:2.5,size:[2,5],colors:[9211020,6974058],alpha:[0,.45,.25,0]},steam:{rate:8,angle:-90,spread:30,speed:[10,24],life:[.6,1.2],gravity:-18,drag:1.2,wind:2,size:[2,4],colors:_o,alpha:[0,.35,.15,0]},fire:{rate:26,angle:-90,spread:30,speed:[16,40],life:[.25,.55],gravity:-40,drag:1.5,wind:.8,size:[2.4,1],colors:u0,alpha:[1,.9,0],emissive:[1,.5],blend:"add",area:[4,2]},embers:{rate:5,angle:-90,spread:50,speed:[10,34],life:[1,2.2],gravity:-14,drag:.6,wind:1.6,wander:26,size:[1.4,1],colors:u0,alpha:[1,.9,0],emissive:[1,.3],blend:"add",dieInWater:!0},sparks:{burst:6,angle:-90,spread:120,speed:[60,160],life:[.25,.6],gravity:420,drag:1,size:[1.4,1],colors:u0,alpha:[1,.9,.2],emissive:[1,.4],blend:"add",collide:"bounce",bounce:.45,friction:.3,dieInWater:!0,report:!0},rain:{rate:120,angle:98,spread:3,speed:[280,330],life:[1.2,1.5],size:[1,1],colors:[13158600],alpha:[.5,.5],collide:"die",dieInWater:!0,report:!0,area:[700,8]},snow:{rate:14,angle:90,spread:30,speed:[18,34],life:[9,13],wind:1.2,wander:18,size:[2,2],colors:_o,alpha:[0,.9,.9,.9],collide:"die",dieInWater:!0,report:!0,area:[700,8]},leaves:{rate:2,angle:100,spread:50,speed:[14,30],life:[6,10],gravity:10,drag:.6,wind:2.2,wander:44,size:[2,2],colors:th,alpha:[1,1,1,0],collide:"stick",blend:"solid",area:[700,8]},petals:{rate:3,angle:100,spread:60,speed:[8,20],life:[7,11],gravity:6,drag:.8,wind:2.6,wander:36,size:[2,2],colors:_o,alpha:[1,1,1,0],collide:"stick",blend:"solid",area:[700,8]},dust:{burst:8,angle:-90,spread:170,speed:[20,60],life:[.25,.5],gravity:80,drag:5,wind:1,size:[2.4,1],colors:th,alpha:[.85,0]},motes:{rate:6,spread:360,speed:[1,6],life:[3,7],wander:14,wind:.8,size:[1,1],colors:[14737632],alpha:[0,.8,.8,0],emissive:[.6,.6],blend:"add",area:[64,64]},spores:{rate:3,angle:-90,spread:80,speed:[3,10],life:[4,8],gravity:-3,wander:22,wind:1.2,size:[2,2],colors:_o,alpha:[0,.7,.7,0],emissive:[.4,.4],blend:"add",area:[48,8]},drip:{rate:.7,angle:90,spread:0,speed:[4,10],life:[1.5,2.5],gravity:520,size:[2,2],colors:[13684944],alpha:[.9,.9],collide:"die",dieInWater:!0,report:!0},splash:{burst:3,angle:-90,spread:110,speed:[24,70],life:[.18,.4],gravity:380,drag:1,size:[1.6,1],colors:_o,alpha:[.8,.6,0]},spray:{rate:30,burst:4,angle:-90,spread:70,speed:[30,90],life:[.3,.7],gravity:260,drag:1.2,wind:1,size:[2,1],colors:_o,alpha:[.7,.4,0]},bubbles:{rate:4,angle:-90,spread:20,speed:[10,22],life:[1,2.4],gravity:-20,drag:1.5,wander:30,size:[1.6,2.6],colors:[15263976],alpha:[0,.6,.6,0]},ash:{rate:8,angle:95,spread:40,speed:[8,20],life:[5,9],gravity:4,drag:.5,wind:2,wander:20,size:[2,2],colors:[10132122,6974058],alpha:[0,.7,.7,0],collide:"die",area:[700,8]}});for(let t of Object.keys(eh))Object.freeze(eh[t]);var dA=Object.freeze(["speed","gravity","wander","area"]);var $m=128,mA=new Float32Array($m*i0),pA=Object.freeze({blend:"alpha",lit:!1,gain:1,z:0,air:!1,on:null,absorb:1});var Gm={smoke:{life:3.2,len:54,sizes:[2,3,5,6],lean:22,wob:3,grow:.62,colors:[11579568,9211020,6974058]},steam:{life:1.6,len:34,sizes:[2,3,4],lean:14,wob:2,grow:.5,colors:[16777215,15263976,12632256]}},xA=Object.freeze(Object.keys(Gm));var AA=Math.PI*2;fe();fe();Vn();var qA=Object.freeze({crest:{len:[3,12],drift:.25,period:[2.4,5]},tuft:{len:[2,7],drift:.12,period:[3,6]},streak:{len:[5,34],drift:.5,period:[0,0]}}),$A=new Float32Array(2);var GA=Math.PI*2;cn();fe();var Hm=Object.freeze({EMPTY:0,SOLID:1,SAND:2,WATER:3,SMOKE:4,FIRE:5});var{EMPTY:h0,SOLID:QA,SAND:JA,WATER:Wm,SMOKE:nh,FIRE:t4}=Hm;var e4=1<<h0|1<<Wm|1<<nh,n4=1<<h0|1<<nh,r4=1<<h0;function rh(){return{jx:0,jy:0,ex:0,ey:0,a0:0,a1:0,stretch:0}}function d0(t,e,n,r,a,s,o,i=1,l=.999){let c=r-e,f=a-n,u=Math.sqrt(c*c+f*f),d=s+o;t.stretch=d>0?u/d:0,u<1e-6&&(c=0,f=1,u=1e-6);let m=Math.abs(s-o)+1e-4,x=d*l,E=u<m?m:u>x?x:u,_=c/u,w=f/u,z=(s*s-o*o+E*E)/(2*E),p=s*s-z*z,h=p>0?Math.sqrt(p):0,M=i>=0?1:-1;return t.jx=e+_*z+w*h*M,t.jy=n+w*z-_*h*M,t.ex=e+_*E,t.ey=n+w*E,t.a0=Math.atan2(t.jy-n,t.jx-e),t.a1=Math.atan2(t.ey-t.jy,t.ex-t.jx),t}fe();var s4=new Float32Array(2);fe();var vo=Object.freeze({biped:Object.freeze([0,.5]),hop:Object.freeze([0,0]),walk:Object.freeze([0,.5,.75,.25]),trot:Object.freeze([0,.5,.5,0]),gallop:Object.freeze([0,.1,.6,.5]),bound:Object.freeze([0,0,.5,.5]),tripod:Object.freeze([0,.5,.5,0,0,.5]),ripple:Object.freeze([0,.5,1/3,5/6,2/3,1/6]),tetrapod:Object.freeze([0,.5,.5,0,0,.5,.5,0])});function xi(){return{x:0,y:0,planted:!0,swing:0,stanceT:0}}function m0(t,e,n){let r=t+e[n%e.length];return r-Math.floor(r)}function yi(t,e,n,r,a,s=0){if(e-=Math.floor(e),e<n){let o=e/n;t.x=r*(1-2*o),t.y=0,t.planted=!0,t.swing=0,t.stanceT=o}else{let o=(e-n)/(1-n),i=o*o*(3-2*o);t.x=r*(2*i-1),t.y=-a*(Math.sin(Math.PI*o)+s*Math.sin(Math.PI*Math.min(1,o*1.6))*(1-o)),t.planted=!1,t.swing=o,t.stanceT=0}return t}function ah(t,e,n=.08){return e*Math.cos(4*Math.PI*(t-n))}fe();var d4=Math.PI*2;var p0=48,m4=new Float64Array(p0+1),p4=new Float64Array(p0+1),x4=new Float64Array(p0+1);var Kn=32;function x0(t){let[e,n]=t.size,r=Object.keys(t.parts);if(r.length<1||r.length>Kn-1)throw new Error(`createFigure: 1\u2013${Kn-1} parts`);let a=t.root?t.root[0]:e>>1,s=t.root?t.root[1]:n-4,o=Zu(e,n,{ox:a,oy:s,maxRects:t.maxRects??Math.max(512,e*n>>3)}),i=mi(),l=mi(),c=mi(),f=mi(),u=t.light?t.light[0]:-.6,d=t.light?t.light[1]:-.8;{let R=Math.hypot(u,d)||1;u/=R,d/=R}let m=!1,x=t.march??24,E=[0,t.outline],_=new Uint8Array(Kn),w=new Uint8Array(Kn),z=new Uint8Array(Kn),p=new Uint8Array(Kn),h=new Uint8Array(Kn),M=new Uint8Array(Kn),y=new Uint8Array(Kn),S=new Uint8Array(Kn),P=new Array(Kn).fill(null),b=Object.create(null);if(r.forEach((R,O)=>{let ft=O+1,It=t.parts[R],_t=It.ramp.length;if(_t<1||_t>12)throw new Error(`createFigure: part ${R} needs 1\u201312 ramp colours`);if(b[R]=ft,_[ft]=E.length,w[ft]=_t,z[ft]=Math.min(_t-1,It.base??(_t<=4?1:2)),p[ft]=It.dim??0,h[ft]=It.flat?1:0,M[ft]=It.seam===!1?0:1,S[ft]=It.finish==="metal"?1:It.finish==="gloss"?2:0,P[ft]=It.pattern??null,y[ft]=ft,It.join!==void 0){let Mt=b[It.join];if(Mt===void 0)throw new Error(`createFigure: part ${R} joins '${It.join}', which is not declared before it`);y[ft]=y[Mt]}for(let Mt=0;Mt<_t;Mt++)E.push(It.ramp[Mt])}),E.length>255)throw new Error("createFigure: more than 254 colours");let q=new Uint8Array(E.length-1);for(let R=1;R<E.length;R++)q[R-1]=R;let D=new Float64Array(2),U=new Float64Array(2),G=new Float64Array(Kn),Z=new Float64Array(Kn),Q=rh(),K={ju:0,jv:0,eu:0,ev:0},B={px:a,py:s,sx:1,sy:1,shear:0,rot:0,turn:1},j=[-1,0,1,-1,1,-1,0,1],g=[-1,-1,-1,0,0,1,1,1],v=new Int8Array(x+1),A=new Int8Array(x+1),N=()=>{for(let R=0;R<=x;R++)v[R]=Math.round(u*R),A[R]=Math.round(d*R)};N();let $=new Float64Array(5),H=new Uint8Array(Kn),X=new Uint8Array(e*n),nt=new Uint8Array(e*n),T=(R,O)=>{if($[V]>0||$[F]===0||O<4)return;(B.turn<0?-B.turn:B.turn)<.34&&(H[R]=1)},F=0,C=1,V=2,st=3,At=4,Rt=255,Bt=64,Dt=20,Et=new Uint8Array(e*n),et=new Float64Array(Bt*Dt),Ot=new Uint8Array(Bt),rt=new Float64Array(3),Lt=new Float64Array(6),zt=new Float64Array(6),vt=0;function Gt(R){let O=rt[0];if(O===0)return 0;let ft=B.turn,It=ft<0?-ft:ft,_t=B.px;B.px=$[C]+O*$[At],It<Ht&&(B.turn=ft<0?-Ht:Ht),vs(Lt,B),ks(Lt,zt),B.turn=ft,B.px=_t;let Mt=0;for(let St=vt;St>=1&&Mt===0;St--){let Ut=St*Dt;Ot[St]===R&&et[Ut]===zt[0]&&et[Ut+1]===zt[1]&&et[Ut+2]===zt[2]&&et[Ut+3]===zt[3]&&et[Ut+4]===zt[4]&&et[Ut+5]===zt[5]&&(Mt=St)}if(Mt===0){if(vt>=Bt-1)return 0;Mt=++vt,Ot[Mt]=R;let St=Mt*Dt;for(let Xt=0;Xt<6;Xt++)et[St+Xt]=zt[Xt];et[St+8]=rt[1],et[St+9]=rt[2],et[St+10]=It,et[St+11]=$[st],et[St+12]=$[V],et[St+13]=O;let Ut=It<Ht?It/Ht:1;return et[St+14]=Lt[2],et[St+15]=Lt[5],et[St+16]=Lt[0]*Ut,et[St+17]=Lt[3]*Ut,Mt}let Tt=Mt*Dt;return rt[1]<et[Tt+8]&&(et[Tt+8]=rt[1]),rt[2]>et[Tt+9]&&(et[Tt+9]=rt[2]),$[V]>et[Tt+12]&&(et[Tt+12]=$[V]),Mt}function wt(R,O,ft,It,_t,Mt){let Tt=R<1?1:R,St=ft>e-2?e-2:ft,Ut=O<1?1:O,Xt=It>n-2?n-2:It,Qt=o.part;for(let te=Ut;te<=Xt;te++){let se=te*e;for(let ne=Tt;ne<=St;ne++)Qt[se+ne]===Rt&&(Qt[se+ne]=_t,Et[se+ne]=Mt)}}$[C]=a+.5;let Ht=.02,Y=()=>{if($[V]<=0)return 1;let R=B.turn<0?-B.turn:B.turn,O=R>Ht?R:Ht;return Math.sqrt(R*R+$[V]*$[V]*$[st]*$[st])/O};function ct(){let R=B.turn,O=R<0?-R:R;$[At]=-(R<0?-1:1)*$[st],B.px=$[C]+$[F]*$[At],O<Ht&&(B.turn=R<0?-Ht:Ht),vs(i,B),ks(i,l),B.turn=R}let ht={part:Object.freeze(b),colors:E,G:o,M:i,Mi:l,facing:1,turn:1,rot:0,front:0,joint:K,info:{key0:_,steps:w,flat:h,dim:p,base:z},squeezed:H,rig:null,begin(R){B.sx=R?.sx??1,B.sy=R?.sy??1,B.shear=R?.shear??0,B.rot=R?.rot??0;let O=R?.yaw;if(O!==void 0&&O===O){let ft=Math.cos(O),It=Math.sin(O);B.turn=Math.abs(ft)<1e-9?0:ft,$[st]=Math.abs(It)<1e-9?0:It}else{B.turn=R?.turn??1;let ft=B.turn<0?-B.turn:B.turn;$[st]=ft<1?Math.sqrt(1-ft*ft):0}ht.facing=B.turn<0?-1:1,ht.turn=B.turn,ht.rot=B.rot,ht.front=$[st],B.px=a+.5+(R?.dx??0),B.py=s+1+(R?.dy??0),$[F]=0,$[C]=B.px,$[V]=0,ct(),o.clear(),H.fill(0),vt&&(Et.fill(0),vt=0)},reframe(R){if(R.sx!==void 0&&(B.sx=R.sx),R.sy!==void 0&&(B.sy=R.sy),R.shear!==void 0&&(B.shear=R.shear),R.rot!==void 0&&(B.rot=R.rot),R.yaw!==void 0&&R.yaw===R.yaw){let O=Math.cos(R.yaw),ft=Math.sin(R.yaw);B.turn=Math.abs(O)<1e-9?0:O,$[st]=Math.abs(ft)<1e-9?0:ft}else if(R.turn!==void 0){B.turn=R.turn;let O=B.turn<0?-B.turn:B.turn,ft=O<1?Math.sqrt(1-O*O):0;$[st]=$[st]<0?-ft:ft}ht.turn=B.turn,ht.rot=B.rot,ht.front=$[st],ct()},z(R){$[F]=R,ct()},solid(R){$[V]=R<0?0:R>4?4:R},light(R,O){let ft=Math.sqrt(R*R+O*O);if(!(ft>1e-6))return;let It=R/ft,_t=O/ft;It===u&&_t===d||(u=It,d=_t,N())},depth(R,O){let ft=B.turn<0?-B.turn:B.turn;return R*$[st]+O*ft},bounds(R,O,ft){return gt[2]<gt[0]?(ft[0]=R,ft[1]=O,ft[2]=0,ft[3]=0,ft):(ft[0]=R+gt[0]-a,ft[1]=O+gt[1]-s,ft[2]=gt[2]-gt[0]+1,ft[3]=gt[3]-gt[1]+1,ft)},capsule(R,O,ft,It,_t,Mt,Tt){if(gr(i,R,O,D),gr(i,ft,It,U),P[Tt]===null||$[F]===0&&vt===0){o.capsule(D[0],D[1],U[0],U[1],_t,Mt,Tt);return}let St=_t>Mt?_t:Mt;rt[0]=$[F],rt[1]=(R<ft?R:ft)-St,rt[2]=(R>ft?R:ft)+St;let Ut=Gt(Tt);o.capsule(D[0],D[1],U[0],U[1],_t,Mt,Rt),wt(Math.floor((D[0]<U[0]?D[0]:U[0])-St),Math.floor((D[1]<U[1]?D[1]:U[1])-St),Math.ceil((D[0]>U[0]?D[0]:U[0])+St),Math.ceil((D[1]>U[1]?D[1]:U[1])+St),Tt,Ut)},ellipse(R,O,ft,It,_t,Mt=0){let Tt=Y(),St=1/Tt;T(_t,2*ft);let Ut=-1;P[_t]!==null&&($[F]!==0||vt>0)&&(rt[0]=$[F],rt[1]=R-ft,rt[2]=R+ft,Ut=Gt(_t));let Xt=Math.cos(Mt),Qt=Math.sin(Mt),te=1/0,se=1/0,ne=-1/0,Vt=-1/0;for(let de=0;de<4;de++){let Ce=de<2?de?-ft:ft:0,Le=de<2?0:de===2?It:-It;gr(i,R+(Ce*Xt-Le*Qt)*Tt,O+Ce*Qt+Le*Xt,D);let Wt=Math.max(ft,It);D[0]-Wt<te&&(te=D[0]-Wt),D[0]+Wt>ne&&(ne=D[0]+Wt),D[1]-Wt<se&&(se=D[1]-Wt),D[1]+Wt>Vt&&(Vt=D[1]+Wt)}let ye=Math.max(1,Math.floor(te)),we=Math.min(e-2,Math.ceil(ne)),be=Math.max(1,Math.floor(se)),Se=Math.min(n-2,Math.ceil(Vt)),$e=1/Math.max(.25,ft),ve=1/Math.max(.25,It);for(let de=be;de<=Se;de++)for(let Ce=ye;Ce<=we;Ce++){gr(l,Ce+.5,de+.5,D);let Le=(D[0]-R)*St,Wt=D[1]-O,Fe=(Le*Xt+Wt*Qt)*$e,J=(-Le*Qt+Wt*Xt)*ve;Fe*Fe+J*J<=1&&(o.put(Ce,de,_t),Ut>=0&&(Et[de*e+Ce]=Ut))}},poly(R,O,ft,It){let _t=ft<Kn?ft:Kn,Mt=Y(),Tt=0;if(Mt!==1){for(let Vt=0;Vt<_t;Vt++)Tt+=R[Vt];Tt/=_t}else if($[F]!==0&&$[V]<=0){let Vt=1/0,ye=-1/0;for(let we=0;we<_t;we++)R[we]<Vt&&(Vt=R[we]),R[we]>ye&&(ye=R[we]);T(It,ye-Vt)}for(let Vt=0;Vt<_t;Vt++)gr(i,Tt+(R[Vt]-Tt)*Mt,O[Vt],D),G[Vt]=D[0],Z[Vt]=D[1];if(P[It]===null||$[F]===0&&vt===0){o.polyFill(G,Z,_t,It);return}let St=1/0,Ut=-1/0,Xt=1/0,Qt=-1/0,te=1/0,se=-1/0;for(let Vt=0;Vt<_t;Vt++)R[Vt]<St&&(St=R[Vt]),R[Vt]>Ut&&(Ut=R[Vt]),G[Vt]<Xt&&(Xt=G[Vt]),G[Vt]>Qt&&(Qt=G[Vt]),Z[Vt]<te&&(te=Z[Vt]),Z[Vt]>se&&(se=Z[Vt]);rt[0]=$[F],rt[1]=St,rt[2]=Ut;let ne=Gt(It);o.polyFill(G,Z,_t,Rt),wt(Math.floor(Xt)-1,Math.floor(te)-1,Math.ceil(Qt)+1,Math.ceil(se)+1,It,ne)},line(R,O,ft,It,_t,Mt=!1){if(gr(i,R,O,D),gr(i,ft,It,U),P[_t]===null||$[F]===0&&vt===0){o.line(D[0],D[1],U[0],U[1],_t,Mt);return}rt[0]=$[F],rt[1]=R<ft?R:ft,rt[2]=R>ft?R:ft;let Tt=Gt(_t);o.line(D[0],D[1],U[0],U[1],Rt,Mt),wt(Math.floor(D[0]<U[0]?D[0]:U[0]),Math.floor(D[1]<U[1]?D[1]:U[1]),Math.floor(D[0]>U[0]?D[0]:U[0]),Math.floor(D[1]>U[1]?D[1]:U[1]),_t,Tt)},limb(R,O,ft,It,_t,Mt,Tt,St,Ut,Xt,Qt){d0(Q,R,-O,ft,-It,_t,Mt,Tt),K.ju=Q.jx,K.jv=-Q.jy,K.eu=Q.ex,K.ev=-Q.ey,ht.capsule(R,O,K.ju,K.jv,St,Ut,Qt),ht.capsule(K.ju,K.jv,K.eu,K.ev,Ut,Xt,Qt)},capsuleZ(R,O,ft,It,_t,Mt,Tt,St,Ut){gr(i,R,O,D),gr(i,It,_t,U);let Xt=D[0]+(ft-$[F])*$[At],Qt=U[0]+(Mt-$[F])*$[At],te=(ft+Mt)*.5;if(P[Ut]===null||te===0&&vt===0){o.capsule(Xt,D[1],Qt,U[1],Tt,St,Ut);return}let se=Tt>St?Tt:St;rt[0]=te,rt[1]=(R<It?R:It)-se,rt[2]=(R>It?R:It)+se;let ne=Gt(Ut);o.capsule(Xt,D[1],Qt,U[1],Tt,St,Rt),wt(Math.floor((Xt<Qt?Xt:Qt)-se),Math.floor((D[1]<U[1]?D[1]:U[1])-se),Math.ceil((Xt>Qt?Xt:Qt)+se),Math.ceil((D[1]>U[1]?D[1]:U[1])+se),Ut,ne)},limbZ(R,O,ft,It,_t,Mt,Tt,St,Ut,Xt,Qt,te,se){let ne=Mt-ft,Vt=Tt+St,ye=Math.sqrt(Math.max(.09,1-ne*ne/(Vt*Vt)));d0(Q,R,-O,It,-_t,Tt*ye,St*ye,Ut),K.ju=Q.jx,K.jv=-Q.jy,K.eu=Q.ex,K.ev=-Q.ey;let we=ft+ne*.6;ht.capsuleZ(R,O,ft,K.ju,K.jv,we,Xt,Qt,se),ht.capsuleZ(K.ju,K.jv,we,K.eu,K.ev,Mt,Qt,te,se)},toRest(R,O,ft){return gr(l,R+a,O+s,ft)},at(R,O,ft){return gr(i,R,O,ft),ft[0]-=a,ft[1]-=s,ft},finish(){m=t.selout??(gt[2]>=gt[0]&&gt[3]-gt[1]+1>=32);let R=B.turn,O=R<0?-R:R,ft=B.px;B.turn=(R<0?-1:1)*(O>.7?O:.7),B.px=$[C],vs(f,B),ks(f,c),B.turn=R,B.px=ft;for(let It=1;It<=vt;It++){let _t=It*Dt,Mt=et[_t+10],Tt=et[_t+11],St=et[_t+12],Ut=St>0?Math.sqrt(Mt*Mt+St*St*Tt*Tt):Mt,Xt=Ut>.7?Ut:.7,Qt=et[_t+13]<0&&Mt<.7?2*Mt/.7-1:1,te=(et[_t+8]+et[_t+9])*.5;et[_t+6]=te,et[_t+7]=(Mt>Ht?Mt:Ht)/Xt*Qt,et[_t+18]=et[_t+14]+et[_t+16]*te,et[_t+19]=et[_t+15]+et[_t+17]*te}return Nt(),o.emit(1,q)},draw(R,O,ft){Qu(R,o.list,O,ft,E)},stats(R){let O=R??{w:0,h:0,colors:0,tones:0,rects:0,dropped:0};if(lt.fill(0),gt[2]>=gt[0])for(let Mt=gt[1];Mt<=gt[3];Mt++)for(let Tt=gt[0];Tt<=gt[2];Tt++)lt[o.tone[Mt*e+Tt]]=1;let ft=0,It=0;for(let Mt=1;Mt<E.length;Mt++)lt[Mt]&&(at[ft++]=E[Mt]);at.subarray(0,ft).sort();let _t=ft?1:0;for(let Mt=1;Mt<ft;Mt++)at[Mt]!==at[Mt-1]&&_t++;ft=_t;for(let Mt=1;Mt<=r.length;Mt++){let Tt=0;for(let St=_[Mt];St<_[Mt]+w[Mt];St++)Tt+=lt[St];Tt>It&&(It=Tt)}return O.w=gt[2]<gt[0]?0:gt[2]-gt[0]+1,O.h=gt[2]<gt[0]?0:gt[3]-gt[1]+1,O.colors=ft,O.tones=It,O.rects=o.list.n,O.dropped=o.list.dropped,O}},lt=new Uint8Array(256),at=new Int32Array(256),ut=o.part,pt=o.tone,gt=o.bb,qt=new Int32Array([-1,1,-e,e]);function tt(R,O,ft,It){let _t=vt?Et[O]:0;if(_t===0)return gr(c,ft+.5,It+.5,D),R(D[0],D[1]);let Mt=_t*Dt,Tt=ft+.5-et[Mt+18],St=It+.5-et[Mt+19];return R(et[Mt+6]+(et[Mt]*Tt+et[Mt+1]*St)*et[Mt+7],et[Mt+3]*Tt+et[Mt+4]*St)}function Nt(){if(gt[2]<gt[0])return;let R=gt[0],O=gt[2],ft=gt[1],It=gt[3];for(let _t=ft;_t<=It;_t++){let Mt=_t*e;for(let Tt=R;Tt<=O;Tt++){let St=Mt+Tt,Ut=ut[St];if(Ut===0)continue;if(nt[St]=0,ut[St-1]===0||ut[St+1]===0||ut[St-e]===0||ut[St+e]===0){let se=1;if(m){let ne=0,Vt=0;for(let we=0;we<8;we++)ut[St+g[we]*e+j[we]]===0&&(ne+=j[we],Vt+=g[we]);let ye=Math.hypot(ne,Vt);ye>0&&(ne*u+Vt*d)/ye>.45&&(se=_[Ut])}pt[St]=se;continue}let Xt=w[Ut],Qt=y[Ut],te=z[Ut]-p[Ut];if(h[Ut]){let se=P[Ut];se&&(te+=tt(se,St,Tt,_t))}else{let se=!1;if(M[Ut]){let ne=ut[St-1],Vt=ut[St+1],ye=ut[St-e],we=ut[St+e];se=ne>Ut&&y[ne]!==Qt||Vt>Ut&&y[Vt]!==Qt||ye>Ut&&y[ye]!==Qt||we>Ut&&y[we]!==Qt}if(se)te=0;else{let ne=x,Vt=x,ye=0;for(let $e=1;$e<=x;$e++){let ve=Tt+v[$e],de=_t+A[$e],Ce=ve<0||de<0||ve>=e||de>=n?0:ut[de*e+ve];if(Ce===0||y[Ce]!==Qt){ne=$e,ye=Ce;break}}for(let $e=1;$e<=x;$e++){let ve=Tt-v[$e],de=_t-A[$e],Ce=ve<0||de<0||ve>=e||de>=n?0:ut[de*e+ve];if(Ce===0||y[Ce]!==Qt){Vt=$e;break}}let we=ne+Vt-1,be=(ne-.5)/we,Se=0;S[Ut]===1?(we<=2?Se=be<.5?2:-1:Se=be<.14?2:be<.3?1:be<.46?-2:be<.7?0:be<.88?-1:1,ne===2&&ye===0&&(Se=2)):we<=2?Se=be<.5?1:0:we>=10?(Se=be<.1?2:be<.3?1:be>.86?-2:be>.64?-1:0,ne===2&&ye===0&&(Se=2)):(be<.26?Se=1:be>.7&&(Se=-1),we>=7&&be>.88&&(Se=-2),ne===2&&ye===0&&we>=4&&(Se=2)),S[Ut]===2&&we>=4&&be<.12&&(Se=2),ye>Ut&&ne<=2&&(Se=Se>0?0:Se-1),te+=Se}if(!se){let ne=P[Ut];if(ne){let Vt=tt(ne,St,Tt,_t);Vt!==0&&(te+=Vt,nt[St]=1)}}}pt[St]=_[Ut]+(te<0?0:te>Xt-1?Xt-1:te)}}for(let _t=0;_t<2;_t++){let Mt=0;for(let Tt=ft;Tt<=It;Tt++){let St=Tt*e;for(let Ut=R;Ut<=O;Ut++){let Xt=St+Ut,Qt=ut[Xt];if(X[Xt]=0,Qt===0||h[Qt]||ut[Xt-1]===0||ut[Xt+1]===0||ut[Xt-e]===0||ut[Xt+e]===0)continue;let te=E[pt[Xt]],se=!1;for(let Se=0;Se<8;Se++)if(E[pt[Xt+g[Se]*e+j[Se]]]===te){se=!0;break}if(se)continue;let ne=_[Qt],Vt=ne+w[Qt],ye=nt[Xt],we=0,be=0;for(let Se=0;Se<4;Se++){let $e=pt[Xt+qt[Se]];if(ut[Xt+qt[Se]]!==Qt||$e<ne||$e>=Vt||nt[Xt+qt[Se]]!==ye)continue;let ve=0;for(let de=0;de<4;de++)ut[Xt+qt[de]]===Qt&&pt[Xt+qt[de]]===$e&&nt[Xt+qt[de]]===ye&&ve++;(ve>be||ve===be&&$e<we)&&(be=ve,we=$e)}be>0&&(X[Xt]=we,Mt++)}}if(!Mt)break;for(let Tt=ft;Tt<=It;Tt++){let St=Tt*e;for(let Ut=R;Ut<=O;Ut++){let Xt=St+Ut,Qt=X[Xt];if(!(Qt===0||Qt<pt[Xt]))for(let te=0;te<4;te++){let se=Xt+qt[te];if(X[se]!==0&&pt[se]===Qt&&ut[se]===ut[Xt]&&nt[se]===nt[Xt]){X[Xt]=0;break}}}}for(let Tt=ft;Tt<=It;Tt++){let St=Tt*e;for(let Ut=R;Ut<=O;Ut++)X[St+Ut]&&(pt[St+Ut]=X[St+Ut])}}}return ht}fe();var v4=Math.PI*2;function oh(t={}){let e=t.legs??2,n=t.table??(e===2?vo.biped:e===4?vo.walk:vo.tripod),r=t.unit??Je(),a=t.halfStride??3*r,s=t.stance??.6;return{legs:e,table:n,halfStride:a,stance:s,lift:t.lift??Math.max(1,2*r),bob:t.bob??Math.max(1,r),kick:t.kick??0,u:new Float64Array(e),v:new Float64Array(e),planted:new Uint8Array(e),swing:new Float64Array(e),body:0,cycleLen:2*a/s}}var Mi=xi();function ih(t,e){for(let n=0;n<t.legs;n++)yi(Mi,m0(e,t.table,n),t.stance,t.halfStride,t.lift,t.kick),t.u[n]=Mi.x,t.v[n]=-Mi.y,t.planted[n]=Mi.planted?1:0,t.swing[n]=Mi.swing;return t.body=-ah(e,t.bob*.5)-t.bob*.5,t}fe();var A4=Math.PI*2;var Vm=()=>({x:0,y:0,tx:1,ty:0,curv:0});var S4=Vm();var z4=new Float64Array(3);fe();var sh={blend:"alpha",lit:!1,gain:1,z:0};function y0(t,e,n,r,a,s=0,o=.5,i=3,l=0,c=!1){let f=Math.max(0,1-s/Math.max(8,r*1.5));if(f<=.02||r<1)return 0;sh.z=a,t.style(sh);let u=r*.5*(.6+.4*f),d=Math.max(1,u*.22),m=Math.floor(n)+.5,x=Math.max(1,i|0),E=o*f/x,_=Math.floor(e),w=Math.floor(n);for(let z=0;z<x;z++){let p=1-.75*z/x,h=Math.max(.6,u*p),M=Math.max(.6,d*(1-.5*z/x));if(c||!t.rect){t.ellipse(_+.5,m,h,M,l,E);continue}for(let y=0;y<M;y++){let S=(y+.5)/M;if(S>=1)break;let P=Math.floor(h*Math.sqrt(1-S*S));t.rect(_-P,w+y,2*P+1,1,l,E)}}return x}var I4=Object.freeze({front:Math.PI/2,threeQuarter:Math.PI/4,side:0,threeQuarterBack:-Math.PI/4,back:-Math.PI/2,sideLeft:Math.PI,threeQuarterLeft:3*Math.PI/4,threeQuarterBackLeft:-3*Math.PI/4}),O4={1:[["side",0]],2:[["front",Math.PI/2],["side",0]],3:[["front",Math.PI/2],["side",0],["back",-Math.PI/2]],4:[["front",Math.PI/2],["3/4",Math.PI/4],["side",0],["back",-Math.PI/2]],5:[["front",Math.PI/2],["3/4",Math.PI/4],["side",0],["3/4 back",-Math.PI/4],["back",-Math.PI/2]],8:[["front",Math.PI/2],["3/4",Math.PI/4],["side",0],["3/4 back",-Math.PI/4],["back",-Math.PI/2],["3/4 back L",-3*Math.PI/4],["side L",Math.PI],["3/4 L",3*Math.PI/4]]};var gi=[];function Ym(t,e,n,r,a,s=0){let o=null;for(let i=0;i<gi.length;i++)if(gi[i].name===t){o=gi[i];break}return o||(o={name:t,x:0,y:0,w:0,h:0,t:0},gi.push(o)),o.x=e,o.y=n,o.w=r,o.h=a,o.t=s,o}var wi=new Float64Array(4),M0=new Map,w0=new Map;function Km(t,e){let n=e.G,r=n.w*n.h;(!t||t.fig!==e||t.G.part.length!==r)&&(t={fig:e,part:e.part,colors:e.colors,info:e.info,front:0,turn:1,squeezed:new Uint8Array(e.squeezed.length),rig:null,G:{w:n.w,h:n.h,ox:n.ox,oy:n.oy,bb:new Int32Array(4),part:new Uint8Array(r),tone:new Uint8Array(r)}}),t.G.part.set(n.part),t.G.tone.set(n.tone),t.G.bb.set(n.bb),t.front=e.front,t.turn=e.turn,t.squeezed.set(e.squeezed);let a=e.rig;if(!a)t.rig=null;else{let s=t.rig;(!s||s.legs!==a.legs)&&(s=t.rig={legs:a.legs,feet:a.feet,head:a.head,face:a.face,pairs:a.pairs,v:new Float64Array(a.v.length),eyes:a.eyes?{want:a.eyes.want,on:new Uint8Array(2),x:new Int32Array(2),y:new Int32Array(2),w:a.eyes.w,h:a.eyes.h}:null}),s.v.set(a.v),s.eyes&&a.eyes&&(s.eyes.on.set(a.eyes.on),s.eyes.x.set(a.eyes.x),s.eyes.y.set(a.eyes.y),s.eyes.want=a.eyes.want,s.eyes.w=a.eyes.w,s.eyes.h=a.eyes.h)}return t}function g0(t,e,n,r,a=0){e.bounds(n,r,wi),M0.get(t)!==e&&M0.set(t,e);let s=w0.get(t),o=Km(s,e);return o!==s&&w0.set(t,o),Ym(t,wi[0],wi[1],wi[2],wi[3],a)}var bi=t=>M0.get(t),lh=t=>w0.get(t),_i=()=>gi;fe();fe();var ch=Object.freeze({hero:24,actor:14,subject:40,crowd:10,tiny:6,closeup:80}),hh=24,Zm=Object.freeze(["face","snout","muzzle","beak","bill","nose","mouth","jaw","eye","eyes","brow"]),Qm=-.2,Jm=40;function b0(t,e){let n=(t>>16&255)-(e>>16&255),r=(t>>8&255)-(e>>8&255),a=(t&255)-(e&255);return Math.sqrt(.3*n*n+.59*r*r+.11*a*a)/255}function tp(t,e={}){let n=t.G,r=n.w,a=n.bb,s=t.rig,o=t.info,i=[],l=[];if(a[2]<a[0])return{problems:i,notes:l};let c=Object.keys(t.part),f=a[3]-a[1]+1,u=new Uint32Array(33);for(let y=a[1];y<=a[3];y++)for(let S=a[0];S<=a[2];S++)u[n.part[y*r+S]]++;for(let y of c)t.squeezed[t.part[y]]&&u[t.part[y]]&&l.push(`part '${y}' is placed with fig.z() and drawn without fig.solid(k): in this view it is 0\u20131 px wide (wrap its shapes in fig.solid(k), k = its width across / its depth along u)`);for(let[y,S]of e.pairs??(s?s.pairs:[])){let P=t.part[y],b=t.part[S];if(P===void 0||b===void 0||!u[P]||!u[b])continue;let q=o.steps[P],D=o.base[P]-o.dim[P],U=o.base[b]-o.dim[b],G=q===o.steps[b];for(let Z=0;G&&Z<q;Z++)G=t.colors[o.key0[P]+Z]===t.colors[o.key0[b]+Z];if(G){let Z=Math.abs(D-U);Z<2?i.push(`limb-split: '${y}' and its far twin '${S}' are ${Z} ramp step${Z===1?"":"s"} apart (far: { dim: 2 } or far: { ramp })`):D>U&&D<=0&&i.push(`limb-split: '${y}' has its mid tone on the ramp's darkest step, so its far twin '${S}' cannot go under it (base: 1 or more on the near limb, or far: { ramp })`)}else{let Z=(K,B)=>t.colors[o.key0[K]+Math.max(0,Math.min(o.steps[K]-1,B))],Q=b0(Z(P,D),Z(b,U));Q<.12&&i.push(`limb-split: '${y}' and its far twin '${S}' are ${Q.toFixed(2)} apart in colour, 0.12 needed (a darker or another-hued far ramp)`)}}if(!s)return{problems:i,notes:l};s.v[1]>.05&&f<ch.closeup&&i.push(`whole-px: the body sits ${s.v[1].toFixed(2)} px off the px grid, smooth on a ${f} px figure (leave smooth off under ${ch.closeup} px)`);let d=t.front,m=d>=.85?"front":d<=-.85?"back":"";if(!m||f<Jm)return{problems:i,notes:l};let x=y=>y.map(S=>t.part[S]).filter(S=>S!==void 0),E=x(s.head),_=x(s.face),w=(y,S,P)=>{if(y<1||S<1||y>=r-1||S>=n.h-1)return!1;let b=S*r+y;return P.includes(n.part[b])&&n.part[b-1]!==0&&n.part[b+1]!==0&&n.part[b-r]!==0&&n.part[b+r]!==0},z=s.eyes;if(z&&z.want>0){let y=z.on[0]+z.on[1];if(m==="back")y&&i.push(`view-drawn: back view shows ${y===1?"an eye":"eyes"}`);else if(y<z.want)i.push(`view-drawn: front view shows ${y} of ${z.want} eye${z.want===1?"":"s"} (eyes.spread: about half the head's half width)`);else{let S=0;for(let P=0;P<2;P++)if(z.on[P]){let b=!0,q=0;for(let D=0;D<z.h;D++)for(let U=0;U<z.w;U++){let G=z.x[P]+U+n.ox,Z=z.y[P]+D+n.oy;w(G,Z,E)?_.includes(n.part[Z*r+G])&&q++:b=!1}(!b||q*2>z.w*z.h)&&S++}S&&i.push(`view-drawn: front view: ${S===1?"an eye is":"both eyes are"} off the head, on its outline or on the snout (spread + w / 2 inside the head's half width \u2212 1, clear of the snout)`)}}if(m==="back"){let y=c.filter(P=>s.face.includes(P)||P.replace(/([a-z0-9])([A-Z])/g,"$1 $2").toLowerCase().split(/[^a-z]+/).some(b=>Zm.includes(b))),S=x(y);for(let P of y){let b=t.part[P];if(b===void 0||!u[b])continue;let q=0;for(let D=a[1];D<=a[3];D++){let U=-1,G=-1;for(let Z=a[0];Z<=a[2];Z++)E.includes(n.part[D*r+Z])&&!S.includes(n.part[D*r+Z])&&(U<0&&(U=Z),G=Z);for(let Z=U+1;Z<G;Z++)n.part[D*r+Z]===b&&q++}q>=4&&i.push(`view-drawn: back view shows '${P}' on the back of the head, ${q} px (draw a face part before the head while fig.front < -0.2)`)}}let p=new Int8Array(33).fill(-1);s.legs.forEach((y,S)=>{let P=t.part[y];P!==void 0&&(p[P]=S)}),s.feet.forEach((y,S)=>{let P=t.part[y];P!==void 0&&p[P]<0&&(p[P]=S)});let h=1e9,M=-1;for(let y=a[1];y<=a[3];y++)for(let S=a[0];S<=a[2];S++)p[n.part[y*r+S]]>=0&&(y<h&&(h=y),y>M&&(M=y));if(s.v[0]>=2&&M>=h){let y=M-h+1,S=Math.max(3,Math.round(y*.2)),P=0,b=0,q=1e9,D=1e9,U=-1;for(let G=a[0];G<=a[2];G++)p[n.part[M*r+G]]>=0&&(G<D&&(D=G),U=G);for(let G=h;G<=a[3];G++){let Z=0,Q=0,K=-1,B=0,j=0,g=!1,v=0;for(let A=a[0];A<=a[2]+1;A++){let N=A<=a[2]?n.part[G*r+A]:0,$=N?p[N]:-1;$!==K&&(K>=0&&(Z++,Q>B&&(B=Q)),Q=0,K=$),Q++,N?(j++,($>=0||G>M&&A>=D&&A<=U)&&(g=!0)):(g&&j>v&&(v=j),j=0,g=!1)}if(G>M){v>b&&(b=v);continue}G>=h+(y>>1)&&Z>P&&(P=Z),G>M-S?v>b&&(b=v):G>M-2*S&&B>0&&B<q&&(q=B)}P<2?i.push(`view-drawn: ${m} view shows one leg (set the pair's roots apart across the body: the z of \`at\`)`):s.v[2]&&q<1e9&&b<=q&&i.push(`view-drawn: ${m} view: the feet are no wider than the legs, ${b} px on ${q} px (a plan limb's foot: [len, r, across])`)}return{problems:i,notes:l}}function As(t,e){let n=t.G,r=n.bb,a=n.w;if(r[2]<r[0])return{w:0,h:0,bits:new Uint8Array(0)};let s=r[2]-r[0]+1,o=r[3]-r[1]+1,i=new Uint8Array(s*o),l=e?e.map(c=>t.part[c]).filter(c=>c!==void 0):null;for(let c=0;c<o;c++)for(let f=0;f<s;f++){let u=(c+r[1])*a+f+r[0],d=n.part[u];i[c*s+f]=d?l?l.includes(d)&&n.tone[u]!==1?1:0:1:0}return{w:s,h:o,bits:i}}var ua=(t,e)=>(.2126*t.data[e]+.7152*t.data[e+1]+.0722*t.data[e+2])/255,Zn=(t,e)=>{if(!t.length)return NaN;let n=t.slice().sort((r,a)=>r-a);return n[Math.min(n.length-1,Math.max(0,Math.round(e*(n.length-1))))]};function fh(t,e,n={}){let r=t.width,a=t.height,s=Te([r,a]),o=n.ring??s.px(4,3),i=Math.round(e.x),l=Math.round(e.y),c=Math.round(e.w),f=Math.round(e.h),u=(F,C)=>F>=0&&C>=0&&F<r&&C<a,d=[],m=[];for(let F=l-o;F<l+f+o;F++)for(let C=i-o;C<i+c+o;C++){if(C>=i&&C<i+c&&F>=l&&F<l+f||!u(C,F))continue;let V=(F*r+C)*4;d.push(ua(t,V)),m.push(t.data[V]<<16|t.data[V+1]<<8|t.data[V+2])}let x=new Uint8Array(Math.max(0,c*f)),E=n.mask,_=[...new Set(m)],w=(F,C)=>{let V=((l+C)*r+i+F)*4,st=t.data[V],At=t.data[V+1],Rt=t.data[V+2],Bt=1e9;for(let Dt of _){let Et=st-(Dt>>16),et=At-(Dt>>8&255),Ot=Rt-(Dt&255),rt=Et*Et+et*et+Ot*Ot;if(rt<Bt&&(Bt=rt),Bt<400)break}return Bt>=400},z=NaN;if(E&&E.w===c&&E.h===f){x.set(E.bits);let F=0,C=0;for(let V=0;V<f;V++)for(let st=0;st<c;st++)x[V*c+st]&&u(i+st,l+V)&&(F++,w(st,V)&&C++);z=F?C/F:0}else for(let F=0;F<f;F++)for(let C=0;C<c;C++)u(i+C,l+F)&&(x[F*c+C]=w(C,F)?1:0);let p=[],h=0,M=0,y=[-1,1,0,0],S=[0,0,-1,1];for(let F=0;F<f;F++)for(let C=0;C<c;C++){if(!x[F*c+C]||!u(i+C,l+F))continue;let V=ua(t,((l+F)*r+i+C)*4);p.push(V);let st=!1,At=0;for(let Rt=0;Rt<4;Rt++){let Bt=C+y[Rt],Dt=F+S[Rt];if(Bt>=0&&Dt>=0&&Bt<c&&Dt<f&&x[Dt*c+Bt]||!u(i+Bt,l+Dt))continue;st=!0;let et=Math.abs(V-ua(t,((l+Dt)*r+i+Bt)*4));et>At&&(At=et)}st&&(h++,At>=.08&&M++)}let P=Zn(p,.5),b=Zn(d,.5),q=Math.abs(P-b),D=Zn(p,.9)-Zn(p,.1),U=h?M/h:0,G=NaN,Z=NaN,Q=NaN,K=NaN,B=NaN,j=NaN,g=n.face;if(g&&g.w===c&&g.h===f){let F=[],C=[],V=[],st=1e9,At=1e9,Rt=-1,Bt=-1;for(let Dt=0;Dt<f;Dt++)for(let Et=0;Et<c;Et++)if(g.bits[Dt*c+Et]&&u(i+Et,l+Dt)){let et=ua(t,((l+Dt)*r+i+Et)*4);F.push(et),g.bits[Dt*c+Et]===1&&C.push(et),Et<st&&(st=Et),Et>Rt&&(Rt=Et),Dt<At&&(At=Dt),Dt>Bt&&(Bt=Dt)}if(F.length>=6){let Dt=Zn(C.length>=6?C:F,.5);B=Zn(F,.5),Q=Dt,G=0,j=C.length>=rp?Dt:B;let Et=B,et=[0,0,0,0,0,0,0,0];for(let zt=At;zt<=Bt;zt++)for(let vt=st;vt<=Rt;vt++){if(!g.bits[zt*c+vt]||!u(i+vt,l+zt))continue;let Gt=0;for(let Y=-1;Y<=1;Y++)for(let ct=-1;ct<=1;ct++){let ht=vt+ct,lt=zt+Y;(ct||Y)&&(ht<0||lt<0||ht>=c||lt>=f||!g.bits[lt*c+ht]||!u(i+ht,l+lt)||(et[Gt++]=ua(t,((l+lt)*r+i+ht)*4)))}if(Gt<5)continue;let wt=et.slice(0,Gt).sort((Y,ct)=>Y-ct),Ht=wt[Gt>>1]-ua(t,((l+zt)*r+i+vt)*4);Ht>G&&(G=Ht,Et=wt[Gt>>1])}K=0;for(let zt=0;zt<F.length;zt++)Math.abs(F[zt]-Et)<=.12&&K++;let Ot=n.over&&n.over.w===c&&n.over.h===f?n.over:null,rt=!!Ot;if(Ot){for(let zt=0;zt<Ot.bits.length;zt++)if(Ot.bits[zt]){rt=!1;break}}let Lt=[];if(!rt)for(let zt=At-3;zt<=Bt+3;zt++)for(let vt=st-3;vt<=Rt+3;vt++){if(vt<0||zt<0||vt>=c||zt>=f||g.bits[zt*c+vt]||!x[zt*c+vt]||!u(i+vt,l+zt))continue;let Gt=Math.abs(ua(t,((l+zt)*r+i+vt)*4)-Dt);vt>0&&zt>0&&vt<c-1&&zt<f-1&&x[zt*c+vt-1]&&x[zt*c+vt+1]&&x[(zt-1)*c+vt]&&x[(zt+1)*c+vt]?V.push(Gt):Lt.push(Gt)}if(V.length<4)for(let zt=0;zt<Lt.length;zt++)V.push(Lt[zt]);V.length>=4&&(Z=Zn(V,.5))}}let v=0,A=0,N=NaN,$=0;{let F=f,C=-1;for(let et=0;et<f;et++)for(let Ot=0;Ot<c;Ot++)x[et*c+Ot]&&(et<F&&(F=et),et>C&&(C=et));$=C>=F?C-F+1:0;let V=F+Math.ceil($*(n.headShare??.34)),st=[],At=(et,Ot)=>ua(t,((l+Ot)*r+i+et)*4),Rt=(et,Ot)=>et>0&&Ot>0&&et<c-1&&Ot<f-1&&u(i+et,l+Ot)&&x[Ot*c+et]&&x[Ot*c+et-1]&&x[Ot*c+et+1]&&x[(Ot-1)*c+et]&&x[(Ot+1)*c+et];for(let et=F;et<V&&et<f;et++)for(let Ot=0;Ot<c;Ot++)Rt(Ot,et)&&st.push(At(Ot,et));let Bt=st.length>=4?(Zn(st,.1)+Zn(st,.9))/2:0,Dt=NaN,Et=[0,0,0,0,0,0,0,0];for(let et=F;et<V&&et<f;et++)for(let Ot=0;Ot<c;Ot++){if(!Rt(Ot,et))continue;let rt=At(Ot,et);if(rt>Bt)continue;let Lt=0,zt=0;for(let Ht=-1;Ht<=1;Ht++)for(let Y=-1;Y<=1;Y++){if(!(Y||Ht))continue;let ct=Ot+Y,ht=et+Ht;if(ct<0||ht<0||ct>=c||ht>=f||!x[ht*c+ct]||!u(i+ct,l+ht))continue;let lt=At(ct,ht);Et[Lt++]=lt,lt>Bt&&zt++}if(Lt<7||zt<5)continue;let vt=Et.slice(0,Lt).sort((Ht,Y)=>Ht-Y),Gt=vt[Lt>>1],wt=Gt-rt;wt>v&&(v=wt,Dt=Gt)}if(st.length>=4&&(N=Zn(st,.9)-Zn(st,.1)),Dt===Dt)for(let et=0;et<st.length;et++)Math.abs(st[et]-Dt)<=.08&&A++}let H={},X=n.minPart??.12,nt=n.partRing??s.px(3,2);if(n.parts)for(let F of Object.keys(n.parts)){let C=n.parts[F];if(!C||C.w!==c||C.h!==f){H[F]={px:0,contrast:NaN,ok:!0,range:NaN};continue}let V=[],st=c+2*nt,At=new Uint8Array(st*(f+2*nt)),Rt=[[],[],[]],Bt=[[],[],[]];for(let et=0;et<f;et++)for(let Ot=0;Ot<c;Ot++){if(!C.bits[et*c+Ot]||!u(i+Ot,l+et))continue;let rt=((l+et)*r+i+Ot)*4;Rt[0].push(t.data[rt]),Rt[1].push(t.data[rt+1]),Rt[2].push(t.data[rt+2]),V.push(ua(t,rt));for(let Lt=-nt;Lt<=nt;Lt++)for(let zt=-nt;zt<=nt;zt++){let vt=Ot+zt,Gt=et+Lt,wt=(Gt+nt)*st+vt+nt;if(At[wt]||!u(i+vt,l+Gt)||(At[wt]=1,vt>=0&&Gt>=0&&vt<c&&Gt<f&&x[Gt*c+vt]))continue;let Ht=((l+Gt)*r+i+vt)*4;Bt[0].push(t.data[Ht]),Bt[1].push(t.data[Ht+1]),Bt[2].push(t.data[Ht+2])}}let Dt=et=>Math.round(Zn(et[0],.5))<<16|Math.round(Zn(et[1],.5))<<8|Math.round(Zn(et[2],.5)),Et=Rt[0].length>=2&&Bt[0].length>=4?b0(Dt(Rt),Dt(Bt)):NaN;H[F]={px:Rt[0].length,contrast:Et,ok:!(Et<X),range:V.length?Zn(V,.9)-Zn(V,.1):NaN}}let T=[];if(p.length<8)T.push(`only ${p.length} figure px found in the box: pass o.mask (figureMask) or check the box`);else{(n.features??n.role==="hero")&&$>=hh&&(v<(n.minMark??.25)?T.push(`face: no eye with skin round it in the head (the top ${Math.round((n.headShare??.34)*100)} % of the figure; strongest dark mark ${v.toFixed(2)} < ${n.minMark??.25}): it reads as a blob (an eye in the outline colour on a lighter face patch: createBiped face: true, head share \u2265 0.3)`):A<8&&T.push(`face: the tone round the eye covers only ${A} px: the face is too small to read (head share \u2265 0.3, a shorter hair cap, createBiped face: true)`),N===N&&N<.15&&T.push(`head: its inside spans only ${N.toFixed(2)} in luma: hair, skin and eye are one value under this light (hair 2+ steps off the skin, a lighter face patch)`));for(let F of Object.keys(H)){let C=H[F];C.ok||T.push(`part '${F}': only ${C.contrast.toFixed(2)} (colour distance) from what is behind it: it vanishes (contrastRamp(color, against), or a hue the background does not have)`)}U<.55&&T.push(`silhouette: only ${Math.round(U*100)} % of its edge stands \u2265 0.08 off what is beside it: it melts into the surroundings (darken the outline side away from the key, add a rim on the lit side, or move it off a same-value area)`),q<.05&&U<.75&&T.push(`value: the figure (${P.toFixed(2)}) sits on the same value as its surroundings (${b.toFixed(2)}): step its ramps apart or put it on a lighter / darker area`),D<.1&&T.push(`form: the inside spans only ${D.toFixed(2)} in luma under this light: the key flattens it (a ramp with more value range, a lit edge, less ambient on it)`),G===G&&G<Math.max(.15,.5*j)&&T.push(`face: the darkest marks sit only ${G.toFixed(2)} under the skin (${j.toFixed(2)}): the eye and brow do not read (an eye in the outline colour, a brow mark, form tones turned to the light, characters.md \xA70.6)`),Z===Z&&Z<.1&&T.push(`face: the skin (\xB1${Z.toFixed(2)}) is the same value as the hair and top round it under this light: the head reads as one blob (hair 2+ steps darker, a top off the key's hue, characters.md \xA70.6)`)}return{ok:T.length===0,problems:T,px:p.length,edge:U,figLuma:P,bgLuma:b,sep:q,range:D,faceLuma:Q,faceMark:G,faceSep:Z,faceSkin:K,visible:z,headMark:v,skinPx:A,headRange:N,parts:H}}var uh=Object.freeze({head:Object.freeze(["head","face","hair","hat","hood","ear","ears","beak","snout","jaw","horn","horns","brow","eye","eyes"]),legs:Object.freeze(["leg","legs","shoe","shoes","foot","feet","boot","boots","thigh","shin","knee","paw","paws","hoof","hooves"])});function ep(t){let e={},n=t.rig;for(let r of Object.keys(t.part)){let a=r.replace(/([a-z0-9])([A-Z])/g,"$1 $2").toLowerCase().split(/[^a-z]+/),s=n&&(n.head.includes(r)||n.face.includes(r))?"head":n&&(n.legs.includes(r)||n.feet.includes(r))?"legs":a.some(o=>uh.head.includes(o))?"head":a.some(o=>uh.legs.includes(o))?"legs":"body";(e[s]||(e[s]=[])).push(r)}return e}var dh=Object.freeze(["head","face"]),np=Object.freeze(["hair","hat","hood","cap","helm","helmet"]),rp=12,ap=new Uint8Array(0);function op(t){let e=t.rig,n=Object.keys(t.part),r=e&&Array.isArray(e.head)?n.filter(a=>e.head.includes(a)&&!dh.includes(a)):n.filter(a=>a.replace(/([a-z0-9])([A-Z])/g,"$1 $2").toLowerCase().split(/[^a-z]+/).some(s=>np.includes(s)));return r.length?As(t,r):null}function ip(t,e=dh){let n=e.filter(l=>t.part[l]!==void 0);if(!n.length)return null;let r=As(t,n),a=t.G,s=a.bb,o=a.w,i=t.info;for(let l=0;l<r.h;l++)for(let c=0;c<r.w;c++){if(!r.bits[l*r.w+c])continue;let f=(l+s[1])*o+c+s[0],u=a.part[f];!i.flat[u]&&i.base[u]>i.dim[u]&&a.tone[f]===i.key0[u]&&(r.bits[l*r.w+c]=2)}return r}function mh(t,e={}){let n=[],r=Math.floor(e.camX??0),a=Math.floor(e.camY??0);for(let s of _i()){if(e.names&&!e.names.includes(s.name))continue;let o=bi(s.name)?lh(s.name):void 0,i={x:s.x-r,y:s.y-a,w:s.w,h:s.h},l={};if(e.roles&&e.roles[s.name]&&(l.role=e.roles[s.name]),o){l.mask=As(o);let u=o.front<=Qm,d=u?null:ip(o);d&&(l.face=d,l.over=op(o)??{w:l.mask.w,h:l.mask.h,bits:ap}),u&&(l.features=!1)}let c=fh(t,i,l),f=[];if(o){let u=tp(o);f=u.notes;for(let d of u.problems)c.problems.push(d);u.problems.length&&(c.ok=!1)}if(o&&e.parts!==!1){let u=e.parts||ep(o),d={};for(let m of Object.keys(u)){let x=u[m].filter(E=>o.part[E]!==void 0);x.length&&(d[m]=As(o,x))}Object.keys(d).length&&(c.parts=fh(t,i,{mask:l.mask,parts:d}).parts)}n.push({name:s.name,...c,notes:f})}return n}Vn();cn();var W4=Math.PI*2;function ph(t){let e=t.L??24,n=t.coat,r=t.belly??n,a=t.dark??n,s=(t.legs??.42)*e,o=(t.girth??.42)*e,i=(t.headSize??.17)*e,l=(t.neck??.18)*e,c=t.snout??.9,f=(t.earLen??.9)*i,u=t.ears??"up",d=(t.tailLen??.45)*e,m=Math.max(.8,(t.tailW??.05)*e),x=o/2,E=s+x*.75,_=Math.max(1,.055*e),w=Math.max(.9,.045*e),z=_*.8<3,p=z?2:1,h={},M=t.parts??{},y=wt=>{for(let Ht in M)(M[Ht].layer??"front")===wt&&(h[Ht]=M[Ht])};y("back"),h.earFar={ramp:n,dim:1},h.tail={ramp:n},h.legsFar={ramp:n,dim:p},h.pawsFar={ramp:a,dim:t.dark?p:p+1},z&&(h.legsMid={ramp:n,dim:1},h.pawsMid={ramp:a,dim:t.dark?1:2}),h.body={ramp:n},h.under={ramp:r,join:"body"},h.legsNear={ramp:n},h.pawsNear={ramp:a,dim:t.dark?0:2},y("body"),h.head={ramp:n},h.muzzle={ramp:r,join:"head"},h.earNear={ramp:n},y("head"),y("front");let S=Math.ceil(e*2.2)+14,P=Math.ceil(s+o+i*2+l+f)+14,b=x0({size:[S,P],outline:t.outline,light:t.light??[-.6,-.8],parts:h,root:[S>>1,P-4]}),q=b.part,D=oh({legs:4,stance:.68,halfStride:e*.13,lift:Math.max(1,e*.07),bob:1}),U=t.z??jn.ACTOR,G=co({z:U,occ:0,emis:0,emisGI:null,outline:null,shade:"flat"}),Z=co({z:U-.004,occ:0,emis:0,emisGI:null,outline:null,shade:"flat"}),Q=new Float64Array([U]),K=x*.6,B=i*.5,j={mode:"stand",stride:0,halfStride:e*.13,breath:0,ear:0,tail:0,head:0,look:0,blink:0,turn:1,dx:0,sy:1,yaw:NaN,feet:new Float64Array(8),pitch:0,lift:0},g={L:e,bodyU:0,bodyV:0,headU:0,headV:0,headR:i,tailU:0,tailV:0,backV:0},v={turn:1,dx:0,sy:1,yaw:NaN},A=new Float64Array(2),N=new Float64Array(4),$={x:0,y:0,h:1,on:!0},H={x:0,y:0,h:1,on:!1},X=new Float64Array(7),nt=Math.max(1,(E-x*.3-w-.2)*.54),T="stand",F=t.smooth===!0,C=Math.max(2*w,Math.min(2*w+3,2*K-1)),V={want:2,on:new Uint8Array(2),x:new Int32Array(2),y:new Int32Array(2),w:1,h:1},st=new Float64Array([4,0,1]);b.rig={legs:z?["legsNear","legsFar","legsMid"]:["legsNear","legsFar"],feet:z?["pawsNear","pawsFar","pawsMid"]:["pawsNear","pawsFar"],face:["muzzle"],pairs:z?[["legsNear","legsFar"]]:[],eyes:V,v:st,head:Object.keys(h).filter(wt=>wt==="head"||wt==="muzzle"||wt==="earNear"||wt==="earFar"||M[wt]&&M[wt].layer==="head")};let At=z?q.legsMid:q.legsFar,Rt=z?q.pawsMid:q.pawsFar;function Bt(){let wt=j;T=wt.mode,v.turn=wt.turn,v.dx=wt.dx,v.sy=wt.sy,v.yaw=wt.yaw,b.begin(v);let Ht=b.front<-.15;t.add&&t.add(b,g,"back");let Y=F?0:Math.round(wt.breath*Math.max(1,o*.04)),ct=F?wt.breath*Math.max(.5,o*.04):Y*.5,ht=0,lt=E,at=0,ut=0,pt=0,gt=0;T==="walk"?(D.halfStride=wt.halfStride,ih(D,wt.stride),gt=D.body):T==="sit"?(ht=-.12*e,lt=s*.55+x,at=.55):T==="lie"?lt=x*.95:T==="curl"?lt=x*1.05:T==="free"&&(gt=wt.lift,at=wt.pitch);let qt=Math.round(gt);st[0]=T==="stand"||T==="walk"||T==="free"?4:0,st[1]=F?Math.abs(gt-qt):0,lt+=F?gt:qt;let tt=T==="curl"?e*.4:e*.5,Nt=(T==="curl"?x*1.15:x)+ct,R=lt+Y*.5;g.bodyU=ht,g.bodyV=lt,g.backV=R+Nt;let O=F?wt.head*.22*e:Math.round(wt.head*.22*e);if(T==="curl")ut=ht+tt*.72,pt=i*.95;else if(T==="lie")ut=ht+e*.5,pt=lt+x*.6+l*.7+O*.5;else if(T==="sit")ut=ht+e*.42,pt=lt+x*1.6+l+O;else if(T==="free"){let _t=e*.55+l*.35;ut=ht+_t*Math.cos(at),pt=lt+x*.55+l+O+_t*Math.sin(at)}else ut=ht+e*.55+l*.35,pt=lt+x*.55+l+O;if(ut+=F?wt.look*.5:Math.round(wt.look*.5),g.headU=ut,g.headV=pt,b.z(-i*.6),X[0]=ht,X[1]=lt,X[2]=tt,X[3]=ut,X[4]=pt,X[5]=wt.ear,X[6]=at,et(-1,q.earFar),b.z(0),d>0){let _t=ht-tt*.92*Math.cos(at),Mt=lt+x*.25-tt*.92*Math.sin(at)*.6;if(g.tailU=_t,g.tailV=Mt,T==="curl")b.capsule(_t,x*.4,ht+tt*.1,m*.9,m,m*.9,q.tail),b.capsule(ht+tt*.1,m*.9,ht+tt*.55+wt.tail*.6,m*.9,m*.9,m*.7,q.tail);else{let Tt=(T==="sit"||T==="lie"?-.15:.55)+wt.tail*.35,St=Tt+.35+wt.tail*.3,Ut=_t-Math.cos(Tt)*d*.5,Xt=Mt+Math.sin(Tt)*d*.5;T==="sit"||T==="lie"?b.capsule(_t,Mt,_t-d*.45,m+.3,m,m*.8,q.tail):(b.capsule(_t,Mt,Ut,Xt,m,m*.9,q.tail),b.capsule(Ut,Xt,Ut-Math.cos(St)*d*.5,Xt+Math.sin(St)*d*.5,m*.9,m*.6,q.tail))}}(b.turn<0?-b.turn:b.turn)>.34?Ot(1,q.legsFar,q.pawsFar):Ot(1,At,Rt),Ht&&Et(T),b.z(0),b.solid(.95*x/tt),b.ellipse(ht,R,tt,Nt,q.body,at),T!=="curl"&&b.ellipse(ht+tt*.15,lt-Nt*.55,tt*.6,Nt*.4,q.under,at),(T==="sit"||T==="lie")&&b.ellipse(ht-tt*.6,Math.max(x*.8,lt-x*.4),x*.9,x*.85,q.body),b.solid(0),Ot(0,q.legsNear,q.pawsNear),t.add&&t.add(b,g,"body"),Ht||Et(T),t.add&&t.add(b,g,"head"),t.add&&t.add(b,g,"front"),b.finish();let ft=e>=28?2:1;b.z(B),b.at(ut+i*.45,pt+i*.12,A),$.x=Math.floor(A[0]),$.y=Math.floor(A[1]),$.h=ft,$.on=!Ht&&b.depth(i*.7,B)>.05*i,b.z(-B),b.at(ut+i*.45,pt+i*.12,A),H.x=Math.floor(A[0]),H.y=Math.floor(A[1]),H.h=ft,H.on=!Ht&&b.front>.2&&b.depth(i*.7,-B)>.05*i&&H.x!==$.x,V.on[0]=$.on?1:0,V.on[1]=H.on?1:0,V.x[0]=$.x,V.y[0]=$.y,V.x[1]=H.x,V.y[1]=H.y,V.h=ft,b.z(0);let It=i*c;b.at(ut+i*.4+It+i*.25,pt-i*.35,A),Dt.x=Math.floor(A[0]),Dt.y=Math.floor(A[1]),Dt.on=!Ht}let Dt={x:0,y:0,on:!0};function Et(wt){let Ht=X[0],Y=X[1],ct=X[2],ht=X[3],lt=X[4];b.z(0),wt!=="curl"&&b.capsule(Ht+ct*.7*(wt==="free"?Math.cos(X[6]):1),Y+x*.25+(wt==="free"?Math.sin(X[6])*ct*.7:0),ht-i*.2,lt-i*.2,x*.62,i*.7,q.body);let at=i*c,ut=b.front<-.2;at>.3&&ut&&b.capsule(ht+i*.4,lt-i*.3,ht+i*.4+at,lt-i*.45,i*.55,i*.42,q.muzzle),b.solid(.95),b.ellipse(ht,lt,i*1.05,i*(wt==="curl"?.85:1),q.head),b.solid(0),at>.3&&!ut&&b.capsule(ht+i*.4,lt-i*.3,ht+i*.4+at,lt-i*.45,i*.55,i*.42,q.muzzle),b.z(i*.6),et(1,q.earNear),b.z(0)}function et(wt,Ht){if(u==="none")return;let Y=X[3],ct=X[4],ht=X[5],lt=Y-i*(wt>0?.1:.35),at=ct+i*.7,ut=ht*.6;u==="up"?b.capsule(lt,at,lt-i*.25-ut*i*.4,at+f,i*.32,i*.12,Ht):u==="round"?b.ellipse(lt-i*.1,at+i*.25,i*.42,i*.38,Ht):b.capsule(lt,at,lt-i*.35,at-f*(.8-ut*.4),i*.32,i*.26,Ht)}function Ot(wt,Ht,Y){let ct=T,ht=X[0],lt=X[1],at=X[2],ut=b.front<0?-b.front:b.front;if(ct==="curl"){b.z(wt?-K:K),b.capsule(ht+at*.45,w+.2,ht+at*.75,w+.2,w*1.1,w,Y);return}for(let pt=0;pt<2;pt++){let gt=pt*2+wt,qt=pt===0,tt=(wt?-K:K)+(qt?.5:-.5);b.z(tt);let Nt=qt?ht+at*.55:ht-at*.55,R=lt-x*.3,O=Nt,ft=w+.2;if(ct==="free"){let _t=j.feet,Mt=Math.cos(X[6]),Tt=Math.sin(X[6]),St=(qt?1:-1)*at*.55;O+=_t[gt*2]+(wt?-.5:.5),ft+=_t[gt*2+1],Nt=ht+St*Mt,R=lt-x*.3+St*Tt,b.limb(Nt,R,O,ft,nt,nt,qt?1:-1,_*(qt?1:1.25),_*.8,_*.7,Ht),rt(b.joint.eu,b.joint.ev,Y,ut);continue}if(ct==="walk"?(O+=D.u[gt]+(wt?-.5:.5),ft+=D.v[gt]):ct==="stand"&&(O+=(wt?-.04:.04)*e*(qt?1:-1)),ct==="sit")if(qt)Nt=ht+at*.35,R=lt,O=Nt+e*.06;else{b.capsule(ht-at*.35,w+.2,ht-at*.05,w+.2,w*1.1,w,Y);continue}else if(ct==="lie"){qt&&(b.capsule(ht+at*.5,_,ht+at*1.05+(wt?-1:0),w,_,w,Ht),b.capsule(ht+at*1+(wt?-1:0),w,ht+at*1.15+(wt?-1:0),w,w,w,Y));continue}let It=Math.max(1,(R-ft)*.54);b.limb(Nt,R,O,ft,It,It,qt?1:-1,_*(qt?1:1.25),_*.8,_*.7,Ht),rt(b.joint.eu,b.joint.ev,Y,ut)}}function rt(wt,Ht,Y,ct){b.capsule(wt,Ht,wt+w*.8,Ht-.2,w,w,Y),ct>.75&&(b.solid(C/(2.8*w)),b.ellipse(wt+w*.4,Ht-.1,w*1.4,w,Y),b.solid(0))}function Lt(wt,Ht,Y,ct){!j.blink&&T!=="curl"?wt.rect(Ht+ct.x,Y+ct.y,1,ct.h,t.outline):wt.rect(Ht+ct.x-1,Y+ct.y+ct.h-1,2,1,t.outline)}function zt(wt,Ht,Y,ct,ht){let lt=Math.round(Ht),at=Math.round(Y),ut=wt.batch,pt=ct===void 0?U:ct;pt!==Q[0]&&(Q[0]=pt,G.z=pt,Z.z=pt-.004),ut.style(G),b.draw(ut,lt,at),ut.style(Z),$.on&&Lt(ut,lt,at,$),H.on&&Lt(ut,lt,at,H),c*i>.3&&Dt.on&&ut.rect(lt+Dt.x,at+Dt.y,1,1,t.outline),t.shadow!==!1&&wt.fx&&y0(wt.fx,lt,at,e*1.05,pt+.004,0,.5,3,0,t.shadow==="full");let gt=ht??t.name;gt&&g0(gt,b,lt,at,wt.time??0)}return{pose:j,J:g,fig:b,part:q,build:Bt,draw:zt,at:(wt,Ht,Y)=>b.at(wt,Ht,Y),bounds:(wt,Ht)=>b.bounds(Math.round(wt),Math.round(Ht),N),eye:$,eyeFar:H,L:e,styles:{fig:G,eye:Z}}}Vn();cn();fe();var nT=Math.PI*2;var aT=new Float64Array(2);var iT=Math.PI*2,sT=Object.freeze({});var cT=Object.freeze({});fe();Vn();cn();var zT=Math.PI*2,FT=Object.freeze(["idle","run","anticipate","rise","apex","fall","land","climb"]);var LT=new Uint8Array([0,1,2,3,3,3,4,5]);var RT=Object.freeze(["idle","travel","air","land","slide","wall","climb","sit","swim"]),sp=Object.freeze({PHASE:0,CLIMB:1,AIRK:2,LANDK:3,SPEEDK:4,TIME:5,SWIM:9,K:10,STRIDE:11,TURN:12});fe();var CT=Math.PI*2,lp=8,cp=9,fp=10,up=11,hp=12,dp=13,mp=14,UT=Object.freeze({FEET:0,PITCH:lp,LIFT:cp,SY:fp,TAIL:up,HEAD:hp,EAR:dp,SIZE:mp});var GT=Math.PI*2,HT=Object.freeze(["sine","linear","hold","bounce","in","out"]);var pp=Object.freeze({left:"\u25C0",right:"\u25B6",up:"\u25B2",down:"\u25BC",arrowL:"\u2190",arrowR:"\u2192",arrowU:"\u2191",arrowD:"\u2193",heart:"\u2665",bolt:"\u26A1",diamond:"\u25C6",dot:"\u2022",ellipsis:"\u2026",times:"\xD7",check:"\u2713",cursor:"\uE002"});var xp={A:".###./#...#/#...#/#####/#...#/#...#/#...#",B:"####./#...#/#...#/####./#...#/#...#/####.",C:".####/#..../#..../#..../#..../#..../.####",D:"####./#...#/#...#/#...#/#...#/#...#/####.",E:"#####/#..../#..../####./#..../#..../#####",F:"#####/#..../#..../####./#..../#..../#....",G:".####/#..../#..../#.###/#...#/#...#/.####",H:"#...#/#...#/#...#/#####/#...#/#...#/#...#",I:"###/.#./.#./.#./.#./.#./###",J:"..###/...#./...#./...#./...#./#..#./.##..",K:"#...#/#..#./#.#../##.../#.#../#..#./#...#",L:"#..../#..../#..../#..../#..../#..../#####",M:"#...#/##.##/#.#.#/#.#.#/#...#/#...#/#...#",N:"#...#/##..#/##..#/#.#.#/#..##/#..##/#...#",O:".###./#...#/#...#/#...#/#...#/#...#/.###.",P:"####./#...#/#...#/####./#..../#..../#....",Q:".###./#...#/#...#/#...#/#.#.#/#..#./.##.#",R:"####./#...#/#...#/####./#.#../#..#./#...#",S:".####/#..../#..../.###./....#/....#/####.",T:"#####/..#../..#../..#../..#../..#../..#..",U:"#...#/#...#/#...#/#...#/#...#/#...#/.###.",V:"#...#/#...#/#...#/#...#/.#.#./.#.#./..#..",W:"#...#/#...#/#...#/#.#.#/#.#.#/#.#.#/.#.#.",X:"#...#/#...#/.#.#./..#../.#.#./#...#/#...#",Y:"#...#/#...#/.#.#./..#../..#../..#../..#..",Z:"#####/....#/...#./..#../.#.../#..../#####",0:".###./#...#/#..##/#.#.#/##..#/#...#/.###.",1:".#./##./.#./.#./.#./.#./###",2:".###./#...#/....#/...#./..#../.#.../#####",3:"####./....#/....#/.###./....#/....#/####.",4:"...#./..##./.#.#./#..#./#####/...#./...#.",5:"#####/#..../####./....#/....#/#...#/.###.",6:".###./#..../#..../####./#...#/#...#/.###.",7:"#####/....#/...#./...#./..#../..#../..#..",8:".###./#...#/#...#/.###./#...#/#...#/.###.",9:".###./#...#/#...#/.####/....#/....#/.###.",".":"./././././#/#",",":"./././././#/#/#",":":"./#/#/././#/#",";":"./#/#/././#/#/#","!":"#/#/#/#/#/./#","?":".###./#...#/....#/..##./..#../...../..#..","'":"#/#",'"':"#.#/#.#","-":"..../..../..../####","+":"...../..#../..#../#####/..#../..#..","/":"....#/....#/...#./..#../.#.../#..../#....","\\":"#..../#..../.#.../..#../...#./....#/....#","(":".#/#./#./#./#./#./.#",")":"#./.#/.#/.#/.#/.#/#.","[":"##/#./#./#./#./#./##","]":"##/.#/.#/.#/.#/.#/##","%":"##..#/##.#./...#./..#../.#.../.#.##/#..##","#":".#.#./.#.#./#####/.#.#./#####/.#.#./.#.#.","*":"...../#.#.#/.###./#####/.###./#.#.#","=":"..../..../####/..../####","<":"...#/..#./.#../#.../.#../..#./...#",">":"#.../.#../..#./...#/..#./.#../#...",_:"...../...../...../...../...../...../#####","`":"#./.#","{":".##/.#./.#./#../.#./.#./.##","}":"##./.#./.#./..#/.#./.#./##.","&":".##../#..#./#..#./.##../#.#.#/#..#./.##.#","@":".###./#...#/#.###/#.#.#/#.###/#..../.####",$:"..#../.####/#.#../.###./..#.#/####./..#..","~":"...../...../.#..#/#.##.","^":".#./#.#","|":"#/#/#/#/#/#/#","\u25C0":"...#/..##/.###/####/.###/..##/...#","\u25B6":"#.../##../###./####/###./##../#...","\u25B2":"......./...#.../..###../.#####./#######","\u25BC":"......./......./#######/.#####./..###../...#...","\u2190":"...../..#../.#.../#####/.#.../..#..","\u2192":"...../..#../...#./#####/...#./..#..","\u2191":"..#../.###./#.#.#/..#../..#../..#../..#..","\u2193":"..#../..#../..#../..#../#.#.#/.###./..#..","\u2665":"......./.##.##./#######/#######/.#####./..###../...#...","\u26A1":"...##/..##./.##../#####/..##./.##../##...","\uE002":"#..../##.../###../####./###../##.../#....","\u25C6":"...../..#../.###./#####/.###./..#..","\u2022":".../.../.#./###/.#.","\u2026":"...../...../...../...../...../...../#.#.#","\xD7":".../.../#.#/.#./#.#","\u2713":"...../....#/...#./#.#../.#...","\u2013":"...../...../...../#####","\u2014":"......./......./......./#######","\u2018":".#/##","\u2019":"##/#.","\u201C":".#.#/####","\u201D":"####/#.#.","\xB0":".#./#.#/.#.","\xB7":"./././#","\u2212":"..../..../..../####","\xF7":"...../..#../...../#####/...../..#..","\xB1":"...../..#../..#../#####/..#../..#../#####"},yp={a:".##./#..#/####/#..#/#..#",b:"###./#..#/###./#..#/###.",c:".###/#.../#.../#.../.###",d:"###./#..#/#..#/#..#/###.",e:"####/#.../###./#.../####",f:"####/#.../###./#.../#...",g:".###/#.../#.##/#..#/.###",h:"#..#/#..#/####/#..#/#..#",i:"#/#/#/#/#",j:"..#/..#/..#/#.#/.#.",k:"#..#/#.#./##../#.#./#..#",l:"#../#../#../#../###",m:"#...#/##.##/#.#.#/#...#/#...#",n:"#..#/##.#/#.##/#..#/#..#",o:".##./#..#/#..#/#..#/.##.",p:"###./#..#/###./#.../#...",q:".##./#..#/#..#/#.#./.#.#",r:"###./#..#/###./#.#./#..#",s:".###/#.../.##./...#/###.",t:"###/.#./.#./.#./.#.",u:"#..#/#..#/#..#/#..#/.##.",v:"#...#/#...#/.#.#./.#.#./..#..",w:"#...#/#...#/#.#.#/#.#.#/.#.#.",x:"#..#/#..#/.##./#..#/#..#",y:"#.#/#.#/.#./.#./.#.",z:"####/...#/.##./#.../####"},Mp={M:"##...##/###.###/#######/##.#.##/##...##/##...##/##...##",N:"##..##/###.##/###.##/######/##.###/##.###/##..##",W:"##...##/##...##/##...##/##.#.##/##.#.##/#######/.##.##.",X:"##..##/##..##/.####./..##../.####./##..##/##..##",K:"##..##/##.##./####../###.../####../##.##./##..##",V:"##..##/##..##/##..##/##..##/.####./.####./..##..",Y:"##..##/##..##/.####./..##../..##../..##../..##..",Z:"######/...###/...##./..##../.##.../###.../######",0:".####./##..##/##.###/######/###.##/##..##/.####.",2:".####./##..##/....##/...##./..##../.##.../######",4:"...##./..###./.####./##.##./######/...##./...##.",7:"######/....##/...##./...##./..##../..##../..##..","%":"##..##/##.##./...##./..##../.##.../.##.##/##..##","#":".##.##./.##.##./#######/.##.##./#######/.##.##./.##.##.","*":"....../#.##.#/.####./######/.####./#.##.#","/":"....##/....##/...##./..##../.##.../##..../##....","?":".####./##..##/....##/...##./..##../....../..##..","&":".###../##.##./##.##./.###../##.###/##.##./.###.#","@":".####./##..##/##.###/##.#.#/##.###/##..../.#####","\u2665":"......./.##.##./#######/#######/.#####./..###../...#...","\u26A1":"...###/..###./.###../######/..###./.###../###...","\u25C0":"...#/..##/.###/####/.###/..##/...#","\u25B6":"#.../##../###./####/###./##../#...","\u25B2":"......./...#.../..###../.#####./#######","\u25BC":"......./......./#######/.#####./..###../...#...","\uE002":"#..../##.../###../####./###../##.../#....","\u25C6":"...../..#../.###./#####/.###./..#..","\u2713":"....../....##/...##./##.##./.###../..#...","\u2026":"......../......../......../......../......../##.##.##/##.##.##","\xB0":".##./#..#/#..#/.##."},wp={A:".#./#.#/###/#.#/#.#",B:"##./#.#/##./#.#/##.",C:".##/#../#../#../.##",D:"##./#.#/#.#/#.#/##.",E:"###/#../##./#../###",F:"###/#../##./#../#..",G:".##/#../#.#/#.#/.##",H:"#.#/#.#/###/#.#/#.#",I:"#/#/#/#/#",J:"..#/..#/..#/#.#/.#.",K:"#.#/#.#/##./#.#/#.#",L:"#../#../#../#../###",M:"#...#/##.##/#.#.#/#...#/#...#",N:"#..#/##.#/#.##/#..#/#..#",O:".#./#.#/#.#/#.#/.#.",P:"##./#.#/##./#../#..",Q:".#./#.#/#.#/#.#/.##",R:"##./#.#/##./#.#/#.#",S:".##/#../.#./..#/##.",T:"###/.#./.#./.#./.#.",U:"#.#/#.#/#.#/#.#/###",V:"#.#/#.#/#.#/#.#/.#.",W:"#...#/#...#/#.#.#/#.#.#/.#.#.",X:"#.#/#.#/.#./#.#/#.#",Y:"#.#/#.#/.#./.#./.#.",Z:"###/..#/.#./#../###",0:"###/#.#/#.#/#.#/###",1:".#/##/.#/.#/.#",2:"##./..#/.#./#../###",3:"##./..#/.#./..#/##.",4:"#.#/#.#/###/..#/..#",5:"###/#../##./..#/##.",6:".##/#../###/#.#/###",7:"###/..#/.#./.#./.#.",8:"###/#.#/###/#.#/###",9:"###/#.#/###/..#/##.",".":"./././#",",":"./././#/#",":":"./#/./#","!":"#/#/#/./#","?":"##./..#/.#./.../.#.","-":".../.../###","+":".../.#./###/.#.","/":"..#/..#/.#./#../#..","(":".#/#./#./#./.#",")":"#./.#/.#/.#/#.","'":"#/#","%":"#.#/..#/.#./#../#.#","=":".../###/.../###","<":"..#/.#./#../.#./..#",">":"#../.#./..#/.#./#..","[":"##/#./#./#./##","]":"##/.#/.#/.#/##",_:".../.../.../.../###","*":".../#.#/.#./#.#","\u25C0":"..#/.##/###/.##/..#","\u25B6":"#../##./###/##./#..","\u25B2":"...../..#../.###./#####","\u25BC":"...../#####/.###./..#..","\u2665":"#.#/###/###/.#.","\u26A1":"..#/.#./###/.#./#..","\u25C6":".../.#./###/.#.","\u2022":".../.../#","\xD7":".../#.#/.#./#.#","\u2713":".../..#/#.#/.#.","\uE002":"#../##./###/##./#..",'"':"#.#/#.#","#":"#.#/###/#.#/###/#.#",$:".##/##./.#./.##/##.","&":".#./#.#/.#./#.#/.##",";":"./#/./#/#","@":".##./#..#/#.##/#.../.###","\\":"#../#../.#./..#/..#","^":".#./#.#","`":"#./.#","{":".#/.#/#./.#/.#","|":"#/#/#/#/#","}":"#./#./.#/#./#.","~":"..../..../.#.#/#.#.","\u2190":"..#../.#.../#####/.#.../..#..","\u2192":"..#../...#./#####/...#./..#..","\u2191":"..#../.###./#.#.#/..#../..#..","\u2193":"..#../..#../#.#.#/.###./..#..","\u2026":"...../...../...../...../#.#.#","\u2013":"..../..../####","\u2014":"....../....../######","\u2018":".#/##","\u2019":"##/#.","\u201C":".#.#/####","\u201D":"####/#.#.","\xB0":".#./#.#/.#.","\xB7":"././#","\u2212":".../.../###","\xF7":".#./.../###/.../.#.","\xB1":".#./###/.#./.../###"},gp={"\u201A":",","\u201E":'"',"\u2032":"'","\u2033":'"',"\u2010":"-","\u2011":"-","\u2012":"-","\u2015":"\u2014","\u2039":"<","\u203A":">","\xAB":"<","\xBB":">","\u2715":"\xD7","\u2716":"\xD7","\u2219":"\xB7","\xB4":"'",\u02BC:"\u2019"};function v0(t,e){t.set(160,{bits:null,w:0,h:0,adv:e,yo:0});for(let[n,r]of Object.entries(gp)){let a=t.get(r.charCodeAt(0));a&&!t.has(n.charCodeAt(0))&&t.set(n.charCodeAt(0),a)}}function Wa(t,e=0){let n=t.split("/"),r=0;for(let i of n)i.length>r&&(r=i.length);let a=0;for(;a<n.length-1&&!n[a].includes("#");)a++;let s=n.length-a,o=new Uint8Array(r*s);for(let i=0;i<s;i++){let l=n[a+i];for(let c=0;c<l.length;c++)l.charCodeAt(c)===35&&(o[i*r+c]=1)}return{bits:o,w:r,h:s,adv:r+1,yo:e+a}}function bp(t){let e=t.w+1,n=t.h,r=t.bits,a=new Uint8Array(e*n);for(let s=0;s<n;s++)for(let o=0;o<t.w;o++)r[s*t.w+o]&&(a[s*e+o]=1,a[s*e+o+1]=1);return{bits:a,w:e,h:n,adv:e+1,yo:t.yo}}function Va(t,e,n){for(let r of t.split(" "))r.length===2&&n.set(r.charCodeAt(0)<<16|r.charCodeAt(1),e)}var _0="LT LV LY TA AT AV VA AY YA TJ FA PA FJ PJ VJ YJ WA AW T. T, Y. Y, V. V, P. P, F. F, W. W, 7. 7, L' A' 'A /A A\\ T- -T Y- -Y",_p="lt lv ly ta at av va ay ya tj fa pa fj pj Ta Tc Td Te Tg To Tq Ts Va Ya Fa Pa Ty Tu Tr Tm Tn t. t, y. y, v. v, p. p, f. f, r. r,";function vp(){let t=new Map;for(let[n,r]of Object.entries(xp))t.set(n.charCodeAt(0),Wa(r));for(let[n,r]of Object.entries(yp))t.set(n.charCodeAt(0),Wa(r,2));let e=new Map;return Va(_0,-1,e),Va(_p,-1,e),Va("L'",-2,e),v0(t,4),{name:"ui",height:7,lineHeight:10,space:4,glyphs:t,kern:e,missing:Wa("####/#..#/#..#/#..#/#..#/#..#/####"),scale:1}}function kp(t){let e=new Map;for(let[r,a]of t.glyphs)r>=97&&r<=122||e.set(r,bp(a));for(let[r,a]of Object.entries(Mp))e.set(r.charCodeAt(0),Wa(a));for(let r=97;r<=122;r++)e.set(r,e.get(r-32));let n=new Map;return Va(_0,-1,n),Va(_0.toLowerCase(),-1,n),v0(e,5),{name:"bold",height:7,lineHeight:11,space:5,glyphs:e,kern:n,missing:Wa("#####/#...#/#...#/#...#/#...#/#...#/#####"),scale:1}}function Ap(){let t=new Map;for(let[n,r]of Object.entries(wp))t.set(n.charCodeAt(0),Wa(r));for(let n=97;n<=122;n++)t.set(n,t.get(n-32));let e=new Map;return Va("LT LY LV TA AT TJ",-1,e),Va("lt ly lv ta at tj",-1,e),v0(t,3),{name:"tiny",height:5,lineHeight:7,space:3,glyphs:t,kern:e,missing:Wa("###/#.#/#.#/#.#/###"),scale:1}}var k0=vp(),xh=kp(k0),yh=Ap();fe();function A0(t){return Math.max(1,Math.round(Te(t).k))}var Mh=new WeakMap;function wh(t,e=A0(t)){let n=Math.max(1,Math.round(e));if(n===1)return t;let r=Mh.get(t);r||Mh.set(t,r=new Map);let a=r.get(n);return a||(a={unit:n,base:t,get width(){return Math.floor((t.width??Ln().w)/n)},get height(){return Math.floor((t.height??Ln().h)/n)},rect:(s,o,i,l,c,f)=>t.rect(s*n,o*n,i*n,l*n,c,f),px:(s,o,i,l)=>t.rect(Math.round(s)*n,Math.round(o)*n,n,n,i,l),bitmap:(s,o,i,l,c,f,u,d=1)=>t.bitmap(s,o,i,Math.round(l)*n,Math.round(c)*n,f,u,d*n),clip:(s,o,i,l)=>t.clip(s*n,o*n,i*n,l*n),unclip:()=>t.unclip()},r.set(n,a)),a}var gh=Object.freeze({ink:789518,fill:1842208,fillAlpha:.94,cell:2500139,frame:9211028,frameLo:5921378,inner:1118484,text:14606050,textHi:16777215,textDim:10132130,textOff:6052964,accent:13684952,barFrom:6974066,barTo:11842748,ghost:15790320,keyCap:12895436,keyLip:8026754,keyLegend:1842208});function Ep(t={}){let e={...gh,...t},n={window:{fill:e.fill,fillAlpha:e.fillAlpha,frame:e.frame,frameLo:e.frameLo,inner:e.inner,cut:1,ornament:!0,accent:e.accent},tag:{fill:e.fill,fillAlpha:e.fillAlpha,frame:e.frame,frameLo:e.frameLo,inner:null,cut:1},cell:{fill:e.cell,frame:e.frameLo,inner:null,cut:1},strip:{fill:e.fill,fillAlpha:Math.min(e.fillAlpha,.86),frame:e.frame,frameLo:e.frame,inner:null,cut:0},...t.panels??{}};return{...e,font:t.font??k0,fontBold:t.fontBold??xh,fontTiny:t.fontTiny??yh,shadow:t.shadow===void 0?e.ink:t.shadow,panels:n,keyLabels:{left:"\u2190",right:"\u2192",up:"\u2191",down:"\u2193",confirm:"Z",cancel:"X",pause:"ESC",...t.keyLabels??{}},actions:{up:"up",down:"down",left:"left",right:"right",confirm:"confirm",cancel:"cancel",...t.actions??{}},cursor:t.cursor??"\uE002"}}var k6=Ep();function vi(t,e={}){let n=t.split("/"),r=n.length,a=0;for(let i of n)i.length>a&&(a=i.length);let s=new Map;for(let i=0;i<r;i++){let l=n[i];for(let c=0;c<l.length;c++){let f=l[c];if(f==="."||f===" ")continue;let u=s.get(f);u||(u=new Uint8Array(a*r),s.set(f,u)),u[i*a+c]=1}}let o=[];for(let[i,l]of s){let c=e[i]!==void 0?e[i]:e["#"]!==void 0?e["#"]:gh.text;o.push({bits:l,color:c})}return{w:a,h:r,layers:o}}var A6=Object.freeze({heart:vi(".##.##./#######/#######/.#####./..###../...#..."),diamond:vi("..#../.###./#####/.###./..#.."),more:vi("#####/.###./..#.."),cursor:vi("#.../##../###./####/###./##../#..."),marker:vi(".###./#####/##.##/#####/.###.")});fe();var T0=new WeakMap;function bh(t){return!!t&&typeof t.startRendering=="function"}function pe(t,e){let n=e.context;if(!bh(n)){t.connect(e);return}let r=T0.get(e);if(!r){T0.set(e,e),t.connect(e);return}let a=n.createGain();a.connect(r),t.connect(a),T0.set(e,a)}var _h=new WeakMap;function kh(t){let e=_h.get(t);if(e)return e;let n=Math.floor(t.sampleRate);e=t.createBuffer(1,n,t.sampleRate);let r=e.getChannelData(0),a=kr(24301);for(let s=0;s<n;s++)r[s]=a()*2-1;return _h.set(t,e),e}function an(t,e,n,r,a,s,o,i,l=.004){let c=t.createOscillator(),f=t.createGain();return c.type=n,c.frequency.setValueAtTime(Math.max(1,a),r),s!==a&&c.frequency.exponentialRampToValueAtTime(Math.max(1,s),r+o),f.gain.setValueAtTime(0,r),f.gain.linearRampToValueAtTime(i,r+l),f.gain.exponentialRampToValueAtTime(8e-4,r+o),pe(c,f),pe(f,e),c.start(r),c.stop(r+o+.02),c}function Nn(t,e,n,r,a,s,o,i,l,c=.003,f=0){let u=t.createBufferSource(),d=t.createBiquadFilter(),m=t.createGain();u.buffer=kh(t),u.loop=!0,d.type=n,d.Q.value=o,d.frequency.setValueAtTime(Math.max(10,a),r),s!==a&&d.frequency.exponentialRampToValueAtTime(Math.max(10,s),r+i),m.gain.setValueAtTime(0,r),m.gain.linearRampToValueAtTime(l,r+c),m.gain.exponentialRampToValueAtTime(8e-4,r+i),pe(u,d),pe(d,m),pe(m,e),u.start(r,f%.9),u.stop(r+i+.02)}var z0={jump(t,e,n,r,a){return an(t,e,"square",n,250*r,540*r,.1,.1*a),an(t,e,"triangle",n,500*r,1080*r,.08,.1*a),.12},land(t,e,n,r,a){return an(t,e,"sine",n,130*r,48*r,.14,.5*a,.002),Nn(t,e,"lowpass",n,900,220,.7,.07,.22*a),.16},land_hard(t,e,n,r,a){return an(t,e,"sine",n,110*r,36*r,.24,.7*a,.002),Nn(t,e,"lowpass",n,1600,180,.7,.16,.4*a),.26},whoosh(t,e,n,r,a){return Nn(t,e,"bandpass",n,700*r,3200*r,1.4,.17,.5*a,.03,.31),.19},hit(t,e,n,r,a){return Nn(t,e,"highpass",n,900,2400,.7,.07,.42*a,.001,.12),an(t,e,"square",n,210*r,80*r,.09,.22*a,.001),an(t,e,"sine",n,95*r,50*r,.12,.4*a,.001),.13},hurt(t,e,n,r,a){let s=an(t,e,"sawtooth",n,330*r,110*r,.28,.2*a,.004),o=t.createOscillator(),i=t.createGain();return o.frequency.value=28,i.gain.value=26,pe(o,i),i.connect(s.frequency),o.start(n),o.stop(n+.3),Nn(t,e,"bandpass",n,1200,400,1,.16,.22*a,.002,.5),.3},pickup(t,e,n,r,a){return an(t,e,"sine",n,1175*r,1175*r,.22,.2*a,.002),an(t,e,"sine",n+.06,1760*r,1760*r,.32,.2*a,.002),an(t,e,"triangle",n+.06,3520*r,3520*r,.14,.05*a,.002),.4},ignite(t,e,n,r,a){return Nn(t,e,"bandpass",n,240,2600,.9,.55,.45*a,.12,.2),an(t,e,"sine",n,196*r,392*r,.7,.22*a,.15),an(t,e,"sine",n+.22,784*r,784*r,.5,.12*a,.01),an(t,e,"sine",n+.3,1175*r,1175*r,.5,.1*a,.01),.85},ui_move(t,e,n,r,a){return an(t,e,"triangle",n,700*r,700*r,.045,.22*a,.002),.06},ui_select(t,e,n,r,a){return an(t,e,"triangle",n,660*r,660*r,.06,.22*a,.002),an(t,e,"triangle",n+.055,990*r,990*r,.12,.22*a,.002),.19},ui_back(t,e,n,r,a){return an(t,e,"triangle",n,560*r,560*r,.06,.2*a,.002),an(t,e,"triangle",n+.055,392*r,392*r,.12,.2*a,.002),.19},dash(t,e,n,r,a){return Nn(t,e,"bandpass",n,500,2600,.8,.2,.5*a,.012,.66),an(t,e,"sawtooth",n,420*r,140*r,.16,.08*a,.004),.22},step(t,e,n,r,a){return Nn(t,e,"lowpass",n,1400*r,500*r,.8,.045,.22*a,.001,.4),.05},blip(t,e,n,r,a){return an(t,e,"square",n,440*r,420*r,.04,.09*a,.002),.05},error(t,e,n,r,a){return an(t,e,"square",n,150*r,140*r,.07,.14*a,.002),an(t,e,"square",n+.1,120*r,110*r,.1,.14*a,.002),.22},death(t,e,n,r,a){return an(t,e,"sawtooth",n,420*r,55*r,.9,.2*a,.006),an(t,e,"sine",n,210*r,40*r,.9,.3*a,.006),Nn(t,e,"lowpass",n,3e3,200,.7,.7,.25*a,.01,.05),.95},splash(t,e,n,r,a){return Nn(t,e,"lowpass",n,3800*r,500*r,.6,.36,.45*a,.006,.77),an(t,e,"sine",n,300*r,90*r,.12,.2*a,.002),.4},growl(t,e,n,r,a){let s=an(t,e,"sawtooth",n,90*r,60*r,.6,.3*a,.05),o=t.createOscillator(),i=t.createGain();return o.frequency.value=17,i.gain.value=14,pe(o,i),i.connect(s.frequency),o.start(n),o.stop(n+.62),Nn(t,e,"lowpass",n,500,260,1,.5,.2*a,.05,.6),.62},explosion(t,e,n,r,a){return Nn(t,e,"lowpass",n,2400*r,120*r,.8,.9,.7*a,.004,.1),an(t,e,"sine",n,90*r,30*r,.7,.8*a,.003),Nn(t,e,"highpass",n,2500,1200,.7,.08,.3*a,.001,.45),.95},generic(t,e,n,r,a){return an(t,e,"sine",n,520*r,480*r,.08,.2*a,.003),.1}},R6=Object.freeze(Object.keys(z0)),vh={land_soft:["land",1],land_heavy:["land_hard",1],double_jump:["jump",1.5],wall_jump:["jump",1.18],swing:["whoosh",1],swish:["whoosh",1.2],throw:["whoosh",1.3],flap:["whoosh",.6],gust:["whoosh",.4],footstep:["step",1],footstep_stone:["step",1.2],footstep_metal:["step",1.6],footstep_wood:["step",1],footstep_soft:["step",.8],footstep_water:["splash",2.2],ladder_step:["step",1.4],break:["hit",.8],smash:["hit",.7],crumble:["hit",.6],coin:["pickup",1.2],save:["pickup",.75],power_on:["ignite",1],power_up:["ignite",1.3],ui_pause:["ui_select",.75],ui_open:["ui_select",1.25],ui_close:["ui_back",1],splash_in:["splash",1],splash_out:["splash",1.3],drip:["pickup",2.2],thunder:["explosion",.5],boom:["explosion",1],roar:["growl",.8],creak:["growl",1.8]};var zp=[[/step|foot/,"step",1],[/jump|bounce|boing|hop/,"jump",1],[/land|thud|drop/,"land",1],[/explo|boom|blast|thunder/,"explosion",1],[/swing|whip|swish|whoosh|throw|gust|flap|puff|vent|slash|swipe/,"whoosh",1],[/hit|smash|break|clank|fire|impact|punch|slam|knock/,"hit",1],[/hurt|pain|damage/,"hurt",1],[/pickup|chime|coin|gem|collect|get|recover|read/,"pickup",1],[/ignite|light|power|burn|activate/,"ignite",1],[/select|confirm|open/,"ui_select",1],[/back|cancel|close/,"ui_back",1],[/^ui|move|tick|hover/,"ui_move",1],[/dash|charge|rush/,"dash",1],[/die|death/,"death",1],[/splash|water|drip|swim/,"splash",1],[/blip|talk|voice/,"blip",1],[/fail|error|deny/,"error",1],[/roar|growl|rumble|creak/,"growl",1]],S0=new Map;function Ah(t){let e=S0.get(t);if(e)return e;let n=t.replace(/-/g,"_");if(n!==t)return e=Ah(n),S0.set(t,e),e;if(z0[t])e=[t,1];else if(vh[t])e=vh[t];else{for(let[r,a,s]of zp)if(r.test(t)){e=[a,s];break}if(!e){let r=0;for(let a=0;a<t.length;a++)r=r*31+t.charCodeAt(a)>>>0;e=["generic",.7+r%13/12]}}return S0.set(t,e),e}function Ts(t,e,n,r){let[a,s]=Ah(n),o=r&&r.gain!==void 0?r.gain:1;if(o<=0)return 0;let i=s*(r&&r.pitch!==void 0?r.pitch:1),l=Math.max(t.currentTime,r&&r.when!==void 0?r.when:0)+.001;return z0[a](t,e,l,i,o)}var ki={hum:["lowpass",260,1.2,.14,55,0,0],machine:["lowpass",320,1.5,.18,48,3.3,80],rain:["highpass",2400,.5,.12,0,0,0],wind:["bandpass",520,.8,.16,0,.13,320],water:["lowpass",900,.7,.12,0,.4,260],fire:["bandpass",1300,.6,.1,0,7,500],default:["lowpass",800,.6,.1,0,0,0]},Fp=Object.freeze(Object.keys(ki).filter(t=>t!=="default"));function Lp(t){if(ki[t])return ki[t];let e=t.replace(/-/g,"_");for(let n of Fp)if(e.includes(n))return ki[n];return ki.default}function Th(t,e,n,r){let[a,s,o,i,l,c,f]=Lp(n),u=(r&&r.gain!==void 0?r.gain:1)*i,d=t.currentTime+.001,m=t.createBufferSource(),x=t.createBiquadFilter(),E=t.createGain();m.buffer=kh(t),m.loop=!0,x.type=a,x.frequency.value=s,x.Q.value=o,E.gain.setValueAtTime(0,d),E.gain.linearRampToValueAtTime(u,d+.08),pe(m,x),pe(x,E),pe(E,e),m.start(d);let _=null;if(l>0){_=t.createOscillator();let p=t.createGain();_.type="triangle",_.frequency.value=l,p.gain.value=.5,pe(_,p),pe(p,E),_.start(d)}let w=null;if(c>0){w=t.createOscillator();let p=t.createGain();w.frequency.value=c,p.gain.value=f,pe(w,p),p.connect(x.frequency),w.start(d)}let z=!1;return{stop(p=.1){if(z)return;z=!0;let h=t.currentTime;E.gain.cancelScheduledValues(h),E.gain.setTargetAtTime(0,h,Math.max(.005,p/4)),m.stop(h+p+.05),_&&_.stop(h+p+.05),w&&w.stop(h+p+.05)}}}var Rp={c:0,d:2,e:4,f:5,g:7,a:9,b:11};function Sh(t){if(typeof t=="number")return t;let e=/^([A-Ga-g])([#b]?)(-?\d)$/.exec(String(t).trim());if(!e)throw new Error(`note "${t}" is not a note (C4, F#3, Bb2 or a MIDI number)`);let n=Rp[e[1].toLowerCase()]+(e[2]==="#"?1:e[2]==="b"?-1:0);return(Number(e[3])+1)*12+n}var Eh=t=>440*Math.pow(2,(Sh(t)-69)/12);function za(t,e,n,r,a,s){let o=t.createGain();return o.gain.setValueAtTime(0,e),o.gain.linearRampToValueAtTime(r,e+n),a>n&&o.gain.setValueAtTime(r,e+a),o.gain.setTargetAtTime(0,Math.max(e+n,e+a),s/4),o}function fr(t,e,n,r,a,s,o=0){let i=t.createOscillator();return i.type=n,i.frequency.setValueAtTime(Math.max(1,r),a),o&&i.detune.setValueAtTime(o,a),pe(i,e),i.start(a),i.stop(s),i}var E0={pluck:{len:.3,play(t,e,n,r,a,s){let i=n+a+.18,l=t.createBiquadFilter();l.type="lowpass",l.Q.value=2,l.frequency.setValueAtTime(Math.min(16e3,r*8),n),l.frequency.exponentialRampToValueAtTime(Math.max(80,r*1.5),n+a+.18);let c=za(t,n,.004,.16*s,.02,a+.18);return pe(l,c),pe(c,e),fr(t,l,"sawtooth",r,n,i+.05),fr(t,l,"triangle",r*2,n,i+.05),a+.18}},bass:{len:.28,play(t,e,n,r,a,s){let i=n+a+.08,l=t.createBiquadFilter();l.type="lowpass",l.Q.value=4,l.frequency.setValueAtTime(Math.min(4e3,r*6),n),l.frequency.exponentialRampToValueAtTime(Math.max(60,r*2),n+Math.min(.2,a));let c=za(t,n,.006,.22*s,a,.08);return pe(l,c),pe(c,e),fr(t,l,"sawtooth",r,n,i+.05),fr(t,c,"sine",r/2,n,i+.05),a+.08}},lead:{len:.25,play(t,e,n,r,a,s){let i=n+a+.06,l=za(t,n,.01,.09*s,a,.06);pe(l,e);let c=fr(t,l,"square",r,n,i+.05),f=t.createOscillator(),u=t.createGain();return f.frequency.value=5.5,u.gain.setValueAtTime(0,n),u.gain.linearRampToValueAtTime(r*.012,n+Math.min(.3,a)),pe(f,u),u.connect(c.frequency),f.start(n),f.stop(i+.05),a+.06}},pad:{len:1.2,play(t,e,n,r,a,s){let i=n+a+.6,l=t.createBiquadFilter();l.type="lowpass",l.Q.value=.7,l.frequency.value=Math.min(6e3,r*3);let c=za(t,n,Math.min(.35,a*.4),.07*s,a,.6);return pe(l,c),pe(c,e),fr(t,l,"sawtooth",r,n,i+.05,-7),fr(t,l,"sawtooth",r,n,i+.05,7),a+.6}},bell:{len:.1,play(t,e,n,r,a,s){let o=1.4+a,i=n+o,l=za(t,n,.002,.14*s,.002,o);pe(l,e);let c=za(t,n,.002,.06*s,.002,o*.4);return pe(c,e),fr(t,l,"sine",r,n,i+.05),fr(t,c,"sine",r*2.76,n,i+.05),o}},organ:{len:.4,play(t,e,n,r,a,s){let i=n+a+.05,l=za(t,n,.01,.08*s,a,.05);return pe(l,e),fr(t,l,"sine",r,n,i+.05),fr(t,l,"sine",r*2,n,i+.05),fr(t,l,"triangle",r/2,n,i+.05),a+.05}},bowed:{len:.6,play(t,e,n,r,a,s){let i=n+a+.16,l=t.createBiquadFilter();l.type="lowpass",l.Q.value=1.2,l.frequency.value=Math.min(9e3,r*5);let c=t.createBiquadFilter();c.type="peaking",c.frequency.value=900,c.Q.value=1.4,c.gain.value=5;let f=za(t,n,Math.min(.09,a*.3),.1*s,a,.16);pe(l,c),pe(c,f),pe(f,e);let u=fr(t,l,"sawtooth",r,n,i+.05),d=fr(t,l,"sawtooth",r,n,i+.05,4),m=t.createOscillator(),x=t.createGain();return m.frequency.value=5.2,x.gain.setValueAtTime(0,n),x.gain.setValueAtTime(0,n+Math.min(.15,a*.5)),x.gain.linearRampToValueAtTime(r*.009,n+Math.min(.4,a)),pe(m,x),x.connect(u.frequency),x.connect(d.frequency),m.start(n),m.stop(i+.05),Nn(t,f,"bandpass",n,r*3,r*3,1.5,a+.16*.5,.05,Math.min(.08,a*.3)),a+.16}},kick:{len:.25,play(t,e,n,r,a,s){let o=r>0?r:140;return an(t,e,"sine",n,o,o*.32,a,.75*s,.002),Nn(t,e,"lowpass",n,2400,300,.7,.03,.2*s,.001),a}},snare:{len:.16,play(t,e,n,r,a,s){return Nn(t,e,"bandpass",n,2600,1400,.8,a,.45*s,.001,.4),an(t,e,"triangle",n,r>0?r:200,(r>0?r:200)*.7,a*.6,.25*s,.001),a}},clap:{len:.14,play(t,e,n,r,a,s){let o=r>0?r:1500;for(let i=0;i<3;i++)Nn(t,e,"bandpass",n+i*.011,o,o,1.1,.02,.38*s,.001,.13*i);return Nn(t,e,"bandpass",n+.03,o,o*.7,.9,a,.2*s,.002,.5),a+.03}},hat:{len:.05,play(t,e,n,r,a,s){return Nn(t,e,"highpass",n,r>0?r:7e3,r>0?r:7e3,.9,a,.22*s,.001,.7),a}}},Ip=Object.freeze(Object.keys(E0));function zh(t,e,n,r,a={}){let s=E0[n]??E0.pluck,o=Math.max(t.currentTime,a.when??t.currentTime);return s.play(t,e,o,r,Math.max(.01,a.len??s.len),a.gain??1)}var Ss=Math.PI/2,Op=1.5;function ko(t,e,n,r,a){if(t.setValueAtTime(r,e),n<=0){t.setValueAtTime(a,e);return}let s=a>r;for(let o=1;o<=8;o++){let i=o/8,l=s?Math.sin(i*Ss):1-Math.cos(i*Ss);t.linearRampToValueAtTime(r+(a-r)*l,e+n*i)}}function F0(t,e){let n=e,r=e,a=0,s=0;t.value=e;let o={valueAt(i){if(s<=0||i>=a+s)return r;if(i<=a)return n;let l=(i-a)/s,c=r>n?Math.sin(l*Ss):1-Math.cos(l*Ss);return n+(r-n)*c},fade(i,l,c){let f=o.valueAt(l);t.cancelScheduledValues(l),ko(t,l,c,f,i),n=f,r=i,a=l,s=c},get target(){return r}};return o}function L0(t,e,n){let r=e&&n.loopEnd&&n.loopEnd>.1&&n.loopEnd<t?n.loopEnd:t,a=e&&n.loopStart&&n.loopStart>0&&n.loopStart<r-.2?n.loopStart:0,s=e?Math.max(0,Math.min(n.xfade||0,(r-a)/3)):0;return{S:a,E:r,X:s}}function Es(t,e,n,r){let a=t.createGain();pe(a,n);let s=F0(a.gain,0),o=r.rate&&r.rate>0?r.rate:1,i=!!r.loop,l=e.duration,c=r.duration&&r.duration>.05&&r.duration<l?r.duration:l,{S:f,E:u,X:d}=L0(c,i,r),m=(u-d)/o,x=(u-d-f)/o,E=d/o,_=[],w=0,z=!1,p=!1,h=0;function M(S,P,b,q){let D=t.createBufferSource(),U=t.createGain();D.buffer=e,D.playbackRate.value=o,pe(D,U),pe(U,a);let G=1/0;i&&d>0?(P?ko(U.gain,S,E,0,1):U.gain.setValueAtTime(1,S),ko(U.gain,S+q,E,1,0),G=S+q+E+.03,D.start(S,b),D.stop(G)):i?(D.loop=!0,D.loopStart=f,D.loopEnd=u,D.start(S,0)):(D.start(S,0),G=S+l/o+.03),_.push({src:D,g:U,end:G})}return{out:a,fader:s,loop:i,period:x,xfade:E,length:c,stream:!1,get stopped(){return p},done(S){return p?_.length===0||S>_[_.length-1].end:!i&&z&&S>_[0].end},start(S,P,b){z||(z=!0,h=S,s.fade(P,S,b),M(S,!1,0,m),w=S+m)},tick(S){if(!(!z||p)){if(i&&d>0)for(w<S&&(w=S+.02);w-S<Op;)M(w,!0,f,x),w+=x;for(;_.length>1&&_[0].end<S;)_.shift().g.disconnect()}},stop(S,P){if(p)return;p=!0,s.fade(0,S,P);let b=S+P+.05;for(let q of _){try{q.src.stop(b)}catch{}q.end=Math.min(q.end,b)}},dispose(){for(let S of _)S.g.disconnect();_.length=0,a.disconnect()},position(S){if(!z)return 0;let P=S-h;return P<m||x<=0?P*o:f+(P-m)%x*o},pause(){},resume(){}}}var zs=new WeakMap,R0=new WeakMap;function Np(t){let e=zs.get(t),n=e&&e.pop();if(!n){let r=new Audio;r.preload="auto";let a=t.createMediaElementSource(r),s=t.createGain();pe(a,s),n={el:r,src:a,g:s,until:0,resume:!1},R0.set(t,(R0.get(t)||0)+1)}return n.until=0,n.resume=!1,n.g.gain.cancelScheduledValues(t.currentTime),n.g.gain.value=0,n}function Dp(t,e){e.el.pause(),e.el.removeAttribute("src");try{e.el.load()}catch{}e.g.disconnect();let n=zs.get(t);n||(n=[],zs.set(t,n)),n.push(e)}function Fh(t){let e=zs.get(t);return{made:R0.get(t)||0,idle:e?e.length:0}}function I0(t,e,n,r){let a=t.createGain();pe(a,n);let s=F0(a.gain,0),o=!!r.loop,i=[],l=0,c=!1,f=!1,u=1/0,d=!1,m=!1,x=!1,E=!1,_=!1,w=null;function z(){let U=Np(t);return U.el.src=e,pe(U.g,a),i.push(U),U}function p(U,G){try{Math.abs(U.el.currentTime-G)>.01&&(U.el.currentTime=G)}catch{}let Z=U.el.play();Z&&typeof Z.catch=="function"&&Z.catch(Q=>{Q&&Q.name==="NotAllowedError"&&!x&&!_&&(_=!0,r.onBlocked&&r.onBlocked())})}let h=z(),M=()=>{},y=new Promise(U=>{let G=!1,Z=j=>{G||(G=!0,clearTimeout(B),h.el.removeEventListener("canplay",Q),h.el.removeEventListener("error",K),E=!j,U(j))};M=Z;let Q=()=>Z(!0),K=()=>Z(!1);h.el.addEventListener("canplay",Q),h.el.addEventListener("error",K);let B=setTimeout(()=>Z(!h.el.error),r.timeout||6e3);h.el.readyState>=3&&Z(!0)}),S=()=>r.duration&&r.duration>.05?r.duration:Number.isFinite(h.el.duration)?h.el.duration:0,P=null,b=()=>{if(P)return P;let U=S(),G=L0(U,o,r);return o&&G.X<.05&&(G.X=Math.min(.05,G.E/3)),U>0&&(P=G),G};function q(U){if(m=!1,f||d||x)return;let{S:G,X:Z}=b(),Q=i[l],K=i[1-l]||z();K.until=0,p(K,G),K.g.gain.cancelScheduledValues(U),Q.g.gain.cancelScheduledValues(U),ko(K.g.gain,U,Z,0,1),ko(Q.g.gain,U,Z,1,0),Q.until=U+Z+.15,l=i.indexOf(K),D.loops++}let D={out:a,fader:s,loop:o,stream:!0,ready:y,get failed(){return E},loops:0,get stopped(){return f},get elements(){return i.length},done(U){return f?U>u:!o&&c&&h.el.ended},start(U,G,Z){if(!(c||x)&&(c=!0,s.fade(G,U,Z),h.g.gain.setValueAtTime(1,t.currentTime),p(h,0),o)){let Q=z(),{S:K}=b();if(K>0)try{Q.el.currentTime=K}catch{}}},tick(U){if(!c||f||d||x)return;let G=b();for(let K=0;K<i.length;K++){let B=i[K];if(B.until&&U>B.until){B.until=0,B.el.pause();try{B.el.currentTime=G.S}catch{}}}if(!o||m||G.E<=0)return;let Z=i[l],Q=G.E-G.X-Z.el.currentTime;Z.el.ended||Q<=.02?q(U):Q<.3&&(m=!0,w=setTimeout(()=>{w=null,q(t.currentTime)},Q*1e3))},stop(U,G){f||(f=!0,w&&(clearTimeout(w),w=null),s.fade(0,U,G),u=U+G+.1)},dispose(){if(!x){x=!0,f=!0,w&&(clearTimeout(w),w=null),M(!1);for(let U of i)Dp(t,U);i.length=0,a.disconnect()}},position(){return c&&i[l]?i[l].el.currentTime:0},pause(){if(!(d||x)){d=!0,w&&(clearTimeout(w),w=null,m=!1);for(let U of i)U.resume=!U.el.paused,U.resume&&U.el.pause()}},resume(){if(!(!d||x)){d=!1;for(let U of i){if(!U.resume)continue;U.resume=!1;let G=U.el.play();G&&typeof G.catch=="function"&&G.catch(()=>{})}}}};return D}var Pp=new Set(["play","stinger","duck","stopv","note"]);async function Fs(t,e){let n=globalThis.OfflineAudioContext;if(typeof n!="function")throw new Error("renderAudioTrace: no OfflineAudioContext (browser only)");let r=e.sampleRate??44100,a=e.from??0,s=Math.max(.05,e.seconds),o=Math.ceil(s*r),i=new n(e.channels??2,o,r),l=Is({context:i,manifest:e.manifestUrl?void 0:e.manifest??{},manifestUrl:e.manifestUrl||void 0,storageKey:null,seed:e.seed,pauseWhenHidden:!1});if(e.volumes)for(let[p,h]of Object.entries(e.volumes))l.setVolume(p,h);await l.unlock(),await l.preloadAsync();let c=128/r,f=new Map;for(let p of t){let h=p.t-a;if(h<0){if(Pp.has(p.op)&&h<-.25)continue;h=0}if(h>=s)continue;let M=Math.floor(h/c+1e-6),y=f.get(M);y||(y=[],f.set(M,y)),y.push(p)}let u=Math.max(c,e.tickEvery??.1);for(let p=u;p<s;p+=u){let h=Math.floor(p/c+1e-6);f.has(h)||f.set(h,[])}let d=new Map,m=new Map,x=p=>{let h=p.id;switch(p.op){case"play":{let M=l.play(h,p.o);M&&p.h!==void 0&&m.set(p.h,M);break}case"stopv":l.stop(m.get(p.h)??0,p.a);break;case"loop":d.set(p.h,l.loop(h,p.o));break;case"hstop":d.get(p.h)?.stop(p.a);break;case"hgain":d.get(p.h)?.setGain(p.a,p.b);break;case"hpos":d.get(p.h)?.setPosition(p.a,p.b);break;case"music":h===null?l.stopMusic(p.a):l.playMusic(h,{fade:p.a});break;case"amb":l.playAmbience(h,{fade:p.a});break;case"scene":l.setScene(h,{fade:p.a});break;case"stinger":l.stinger(h,p.o);break;case"note":l.note(h,p.a,p.o);break;case"duck":l.duck(p.a,p.b,p.c,p.d);break;case"lowpass":l.setLowpass(p.a,p.b);break;case"volume":l.setVolume(h,p.a);break;case"muted":l.setMuted(p.a);break;case"listener":l.setListener(p.a,p.b);break;default:break}},E=async()=>{for(let p=0;p<200&&l.stats().queued>0;p++)await new Promise(h=>setTimeout(h,10))},_=[...f.keys()].sort((p,h)=>p-h),w=f.get(0);if(w){for(let p of w)x(p);l.update(),await E()}for(let p of _){if(p===0)continue;let h=f.get(p);i.suspend(p*c).then(async()=>{for(let M of h)x(M);l.update(),await E(),i.resume()})}let z=await i.startRendering();return l.dispose(),z}async function O0(t,e){let n=e.sampleRate??44100,r=e.from??0,a=Math.max(.05,e.seconds),s=Math.max(0,e.pre??2),o=t.loop>0?a/t.loop:0,i=o>0&&Math.abs(o-Math.round(o))<1e-6,l=i?Math.min(e.xfade??.5,a/4):0,c=r-s,f=r+a+l,u=t.events(c,f,c),d=await Fs(u,{from:0,seconds:f-c,sampleRate:n,manifest:e.manifest,manifestUrl:e.manifestUrl,volumes:e.volumes,seed:e.seed}),m=Math.round(s*n),x=Math.round(a*n),E=Math.round(l*n),_=[];for(let z=0;z<d.numberOfChannels;z++){let p=d.getChannelData(z),h=new Float32Array(x);h.set(p.subarray(m,m+x));for(let M=0;M<E;M++){let y=M/E;h[M]=p[m+M]*y+p[m+x+M]*(1-y)}_.push(h)}return{buffer:{sampleRate:n,numberOfChannels:_.length,length:x,getChannelData:z=>_[z]},seamless:i,xfade:l,events:u.length}}function Ls(t){let e=t.numberOfChannels,n=t.length,r=t.sampleRate,a=44+n*e*2,s=new Uint8Array(a),o=new DataView(s.buffer),i=(f,u)=>{for(let d=0;d<u.length;d++)s[f+d]=u.charCodeAt(d)};i(0,"RIFF"),o.setUint32(4,a-8,!0),i(8,"WAVE"),i(12,"fmt "),o.setUint32(16,16,!0),o.setUint16(20,1,!0),o.setUint16(22,e,!0),o.setUint32(24,r,!0),o.setUint32(28,r*e*2,!0),o.setUint16(32,e*2,!0),o.setUint16(34,16,!0),i(36,"data"),o.setUint32(40,n*e*2,!0);let l=[];for(let f=0;f<e;f++)l.push(t.getChannelData(f));let c=44;for(let f=0;f<n;f++)for(let u=0;u<e;u++){let d=Math.max(-1,Math.min(1,l[u][f]));o.setInt16(c,d<0?Math.round(d*32768):Math.round(d*32767),!0),c+=2}return s}function Rs(t){let e=0,n=0,r=0;for(let a=0;a<t.numberOfChannels;a++){let s=t.getChannelData(a);for(let o=0;o<s.length;o++){let i=Math.abs(s[o]);i>e&&(e=i),n+=i*i,r++}}return{peakDb:e>0?20*Math.log10(e):-1/0,rmsDb:n>0?10*Math.log10(n/r):-1/0}}var q6=1/60;var N0=Object.freeze(["master","music","ambience","sfx","ui"]),Cp=Object.freeze({master:1,music:.8,ambience:.8,sfx:1,ui:.9}),Os=24,Up=6,Ns=8,Bp=12,jp=.5,Xp=340,D0=150,Lh=780,Ai=Object.freeze({off:2e4,pause:900,underwater:520}),qp=Object.freeze({music:2,ambience:2}),$p=16,Rh=.15,Gp=8,Ih=2,Hp=Object.freeze(["jump","land","land_*","step*","hit","hit_*","hurt","pickup","ui_*"]),Wp=()=>({music:{},ambience:{},sfx:{},scenes:{}}),Oh=Object.freeze({id:"",playing:!1,pending:!1,stop(){},setPosition(){},setGain(){}}),Nh=32,Vp=Object.freeze(["x","y","gain","pitch","pan","delay","bus","fadeIn","fade","duck","len"]);function Is(t={}){let e=typeof window<"u"?window:null,n=!!t.context,r=e?e.AudioContext||e.webkitAudioContext:void 0,a=e&&e.location?e.location.search:"",s=!n&&/[?&]mute=1(&|$)/.test(a)||t.muted===!0,o=(n||!!r)&&!s,i=o&&!n&&t.stream!==!1&&!/[?&]audiostream=0(&|$)/.test(a)&&!!e&&typeof e.Audio=="function"&&!!r&&typeof r.prototype.createMediaElementSource=="function",l=t.storageKey===void 0?"pixelcore.audio":t.storageKey,c=new Map,f=new Int16Array(Ns+1);for(let[k,L]of Object.entries(t.voiceBudgets??{})){if(c.size>=Ns)break;c.set(k,c.size+1),f[c.size]=Math.max(1,L|0)}let u=new Int16Array(Ns+1),d=new Array(Ns+1).fill(null),m=kr(t.seed===void 0?658704:t.seed),x=(t.sfxCapMB===void 0?$p:t.sfxCapMB)*1048576,E=Object.assign({},Cp),_=!1;try{if(l&&e&&e.localStorage){let k=JSON.parse(e.localStorage.getItem(l)||"null");if(k&&typeof k=="object"){for(let L of N0)typeof k[L]=="number"&&(E[L]=Math.min(1,Math.max(0,k[L])));_=!!k.muted}}}catch{}let w=t.manifest?Ph(t.manifest).manifest:Wp(),z="",p=!!t.manifest,h=null,M,y={},S=null,P=null,b=1,q=null,D=!1,U=null,G=0,Z=0,Q=0,K=t.trace===!0||/[?&]audiotrace=1(&|$)/.test(a),B=0,j=0,g=[],v=()=>h?h.currentTime:0;function A(k,L,ot,mt,xt,kt,ae,ie){let le={t:v(),op:k,id:L};if(ot){let en={};for(let sn of Vp)ot[sn]!==void 0&&(en[sn]=ot[sn]);le.o=en}mt!==void 0&&(le.h=mt),xt!==void 0&&(le.a=xt),kt!==void 0&&(le.b=kt),ae!==void 0&&(le.c=ae),ie!==void 0&&(le.d=ie),g.push(le)}function N(k,L){return{id:L,playing:!1,pending:!1,stop(ot=.12){K&&!B&&A("hstop",null,null,k,ot)},setPosition(ot,mt){K&&!B&&A("hpos",null,null,k,ot,mt)},setGain(ot,mt=.05){K&&!B&&A("hgain",null,null,k,ot,mt)}}}let $=new Map,H=[],X=0,nt=0,T=0,F=1,C=5,V=null,st=0,At=0,Rt=0,Bt=0,Dt=[],Et=[],et=[];function Ot(k){return/^([a-z]+:)?\/\//i.test(k)||k.startsWith("/")||k.startsWith("data:")||k.startsWith("mem:")?k:z+k}function rt(k,L){let ot=$.get(k);return ot||(ot={url:k,kind:L,data:null,buffer:null,fetching:null,decoding:null,failed:!1,used:0,pins:0,bytes:0,core:!1,set:0,hz:0},$.set(k,ot)),ot}function Lt(k){if(k.data)return Promise.resolve(k.data);if(k.failed||typeof fetch!="function")return Promise.resolve(null);if(!k.fetching){let L=typeof performance<"u"?performance.now():0;k.fetching=fetch(k.url).then(ot=>ot.ok?ot.arrayBuffer():null).then(ot=>(k.fetching=null,!ot||ot.byteLength===0?(k.failed=!0,null):(L&&(C+=(performance.now()-L-C)*.25),k.data=ot,ot)),()=>(k.fetching=null,k.failed=!0,null))}return k.fetching}function zt(k=0){if(n)return h;if(M===void 0){M=null;try{let L=e?e.OfflineAudioContext||e.webkitOfflineAudioContext:void 0;L&&o&&(M=new L(1,1,44100))}catch{M=null}}if(k>0&&k!==44100&&M){let L=vt.get(k);if(L===void 0){L=null;try{L=new M.constructor(1,1,k)}catch{L=null}vt.set(k,L)}if(L)return L}return M||h}let vt=new Map;function Gt(k){if(k.used=++Q,k.buffer)return Promise.resolve(k.buffer);let L=zt(k.hz);return k.failed||!L?Promise.resolve(null):(k.decoding||(k.decoding=Lt(k).then(ot=>ot?L.decodeAudioData(ot.slice(0)).then(mt=>mt,()=>(k.failed=!0,null)):null).then(ot=>(k.decoding=null,ot&&(k.buffer=ot,k.kind==="sfx"?(k.bytes=ot.length*ot.numberOfChannels*4,nt+=k.bytes,Ht(k)):wt(k.kind)),ot))),k.decoding)}function wt(k){if(k==="sfx")return;let L=qp[k];for(;;){let ot=0,mt=null;for(let xt of $.values())xt.kind!==k||!xt.buffer||(ot++,xt.pins===0&&(!mt||xt.used<mt.used)&&(mt=xt));if(ot<=L||!mt)return;mt.buffer=null}}function Ht(k){for(;nt>x;){let L=null,ot=!0;for(let mt of $.values()){if(mt.kind!=="sfx"||!mt.buffer||mt.bytes===0||mt.pins>0||mt.core||mt===k)continue;let xt=mt.set===F;(!L||ot&&!xt||xt===ot&&mt.used<L.used)&&(L=mt,ot=xt)}if(!L)return;L.buffer=null,nt-=L.bytes,L.bytes=0,T++}}function Y(){for(;X<3&&H.length;){let k=H.shift(),L=$.get(k.url);if(!L||L.buffer||L.failed)continue;X++,(k.decode&&L.kind==="sfx"&&zt()?Gt(L):Lt(L)).then(()=>{X--,Y()})}}function ct(k,L,ot=!0){let mt=rt(k,L);if(mt.buffer||mt.failed||mt.data&&(L!=="sfx"||!ot))return;let xt=H.find(kt=>kt.url===k);xt?xt.decode=xt.decode||ot:H.push({url:k,decode:ot}),Y()}let ht=[],lt=[],at=new Map,ut=0,pt=new Float64Array(Nh),gt=0,qt=0;function tt(k,L,ot,mt){for(let xt=0;xt<ot;xt++){let kt=k.createGain(),ae=typeof k.createStereoPanner=="function"?k.createStereoPanner():null;ae?(pe(kt,ae),pe(ae,L)):pe(kt,L),mt.push({gain:kt,pan:ae,src:null,id:"",start:0,end:0,gen:0,wait:-1,cat:0})}}function Nt(){let k=h,L=k.createDynamicsCompressor();L.threshold.value=-6,L.knee.value=6,L.ratio.value=12,L.attack.value=.003,L.release.value=.15,pe(L,k.destination);for(let ot of N0)y[ot]=k.createGain();pe(y.master,L),q=k.createBiquadFilter(),q.type="lowpass",q.frequency.value=Ai.off,q.Q.value=.7,pe(q,y.master),pe(y.music,q),pe(y.ambience,q),pe(y.sfx,y.master),pe(y.ui,y.master),S=k.createGain(),pe(S,y.music),P=k.createGain(),pe(P,y.ambience),tt(k,y.sfx,Os,ht),tt(k,y.ui,Up,lt),R(0)}function R(k){if(!h)return;let L=h.currentTime;for(let ot of N0){let mt=ot==="master"&&_?0:E[ot];k<=0?y[ot].gain.value=mt:y[ot].gain.setTargetAtTime(mt,L,k)}}function O(){try{l&&e&&e.localStorage&&e.localStorage.setItem(l,JSON.stringify(Object.assign({muted:_},E)))}catch{}}function ft(){return h||!o||(h=t.context||new r({latencyHint:"interactive"}),Nt()),h}let It=()=>!!h&&(n||h.state==="running");function _t(k){let L=null,ot=[],mt=null,xt=null,kt=1.5,ae=0,ie=null,le=Kt=>w[k][Kt],en=()=>k==="music"?S:P,sn=Kt=>({loop:Kt.loop!==!1,xfade:Kt.loopXfade||0,duration:Kt.duration,loopStart:Kt.loopStart,loopEnd:Kt.loopEnd,onBlocked:yn});function yn(){i=!1,mt&&(mt.looper.dispose(),mt=null),L&&L.looper.stream&&(L.looper.dispose(),L=null),ie=null,He()}let da=(Kt,Ne)=>{let Ye=$.get(Ot(Ne.file));return i&&!!h&&!(Ye&&Ye.buffer)&&Kt!==""};function He(){if(!It()||!p)return;let Kt=h;if(L&&L.id===xt)return;if(!xt){rr(Kt.currentTime,kt);return}let Ne=xt,Ye=le(Ne);if(!Ye){rr(Kt.currentTime,kt);return}if(ie===Ne)return;ie=Ne;let Ar=++ae,Jn=Ye.gain===void 0?1:Ye.gain;if(da(Ne,Ye)){let We;mt&&mt.id===Ne?(We=mt.looper,mt=null):We=I0(Kt,Ot(Ye.file),en(),sn(Ye)),We.ready.then(vn=>{if(ie===Ne&&(ie=null),Ar!==ae||xt!==Ne||!h){We.dispose();return}let Gn=h.currentTime,br=!!L;if(rr(Gn,kt),!vn){We.dispose();return}We.start(Gn+.02,Jn,br?kt:Math.min(kt,.8)),L={id:Ne,looper:We,entry:null}});return}let un=rt(Ot(Ye.file),k);un.pins++,Gt(un).then(We=>{if(un.pins--,ie===Ne&&(ie=null),Ar!==ae||xt!==Ne||!h)return;let vn=h.currentTime,Gn=!!L;if(rr(vn,kt),!We)return;let br=Es(h,We,en(),sn(Ye));un.pins++,br.start(vn+.02,Jn,Gn?kt:Math.min(kt,.8)),L={id:Ne,looper:br,entry:un}})}function rr(Kt,Ne){L&&(L.looper.stop(Kt,Ne),ot.push(L),L=null)}return{get id(){return L?L.id:null},get want(){return xt},get streamed(){return!!L&&L.looper.stream},get elements(){let Kt=mt?mt.looper.elements:0;L&&L.looper.stream&&(Kt+=L.looper.elements);for(let Ne of ot)Ne.looper.stream&&(Kt+=Ne.looper.elements);return Kt},get loops(){return L&&L.looper.stream?L.looper.loops:0},set(Kt,Ne){xt=Kt,kt=Ne,He()},apply:He,warm(Kt){if(!Kt||!It()||L&&L.id===Kt||ie===Kt||mt&&mt.id===Kt)return;let Ne=le(Kt);!Ne||!da(Kt,Ne)||(mt&&mt.looper.dispose(),mt={id:Kt,looper:I0(h,Ot(Ne.file),en(),sn(Ne))})},tick(Kt){L&&L.looper.tick(Kt);for(let Ne=ot.length-1;Ne>=0;Ne--){let Ye=ot[Ne];Ye.looper.done(Kt)&&(Ye.looper.dispose(),Ye.entry&&Ye.entry.pins--,ot.splice(Ne,1),wt(k))}},position(Kt){return L?L.looper.position(Kt):0},hold(Kt){L&&(Kt?L.looper.pause():L.looper.resume());for(let Ne of ot)Kt?Ne.looper.pause():Ne.looper.resume()},dispose(){L&&L.looper.dispose();for(let Kt of ot)Kt.looper.dispose();mt&&mt.looper.dispose(),L=null,mt=null,ot.length=0}}}let Mt=_t("music"),Tt=_t("ambience"),St=null,Ut=2;function Xt(k){let L=at.get(k);return L||(L={last:-1,variant:-1,urls:null,tokens:1e3,tAt:0,loud:0,loudAt:-1,calls:0,starts:0,limited:0},at.set(k,L)),L}function Qt(k){let L=Xt(k);if(L.urls)return L.urls;let ot=w.sfx[k];if(!ot||!ot.files||!ot.files.length)return null;if(L.urls=ot.files.map(Ot),ot.hz)for(let mt of L.urls)rt(mt,"sfx").hz=ot.hz;return L.urls}function te(k){if(w.sfx[k]||!w.aliases)return k;let L=w.aliases[k];return L===void 0?k:L}let se=null;function ne(k){if(!se){se=new Map;let ot=w.sets;if(ot)for(let mt of Object.keys(ot)){if(mt==="core"||mt==="common")continue;let xt=Vt(ot[mt]);for(let kt of xt)se.has(kt)||se.set(kt,xt)}}let L=se.get(k);if(!(!L||t.preloadSfx===!1))for(let ot=0;ot<L.length;ot++)he(L[ot],!0,!0)}function Vt(k){let L=[];if(!k)return L;let ot=Object.keys(w.sfx);for(let mt of k)if(mt.startsWith("set:")){let xt=w.sets&&w.sets[mt.slice(4)];if(xt&&mt!=="set:core"&&mt!=="set:common")for(let kt of Vt(xt.filter(ae=>!ae.startsWith("set:"))))L.includes(kt)||L.push(kt)}else if(mt.startsWith("category:")){let xt=mt.slice(9);for(let kt of ot)w.sfx[kt].category===xt&&!L.includes(kt)&&L.push(kt)}else if(mt.endsWith("*")){let xt=mt.slice(0,-1);for(let kt of ot)kt.startsWith(xt)&&!L.includes(kt)&&L.push(kt)}else w.sfx[mt]&&!L.includes(mt)&&L.push(mt);return L}function ye(){if(!(!o||t.preloadSfx===!1||!p))for(let k of Vt(w.sets&&w.sets.core||Hp)){let L=Qt(k);if(L)for(let ot of L)rt(ot,"sfx").core=!0,ct(ot,"sfx")}}function we(k,L){let ot=M?44100:h?h.sampleRate:44100,mt=0;for(let xt of $.values())(xt.core||xt.pins>0)&&(mt+=xt.bytes);for(let xt of k){let kt=Qt(xt),ae=w.sfx[xt];if(kt){if(Ft(ae)){L&&he(xt,!0,!1);continue}for(let ie=0;ie<kt.length;ie++){let le=rt(kt[ie],"sfx");L&&(le.set=F),!le.core&&(mt+=le.bytes||(ae.durations&&ae.durations[ie]?ae.durations[ie]:1)*(ae.hz||ot)*4,ct(kt[ie],"sfx",L&&mt<=x))}}}}function be(k){let L=w.scenes[k];return Vt(w.sets&&w.sets.common).concat(Vt(L&&L.sfx)).filter((ot,mt,xt)=>xt.indexOf(ot)===mt)}function Se(k){if(!o||t.preloadSfx===!1||!p)return;F++,we(be(k),!0);let L=w.sets;if(L)for(let ot of Object.keys(L))ot!=="core"&&ot!=="common"&&we(Vt(L[ot]),!1);Ht(null)}function $e(k,L){let ot=k-G,mt=L-Z;ve=ot/Xp,ve<-1?ve=-1:ve>1&&(ve=1);let xt=Math.sqrt(ot*ot+mt*mt);if(xt<=D0)de=1;else if(xt>=Lh)de=0;else{let kt=1-(xt-D0)/(Lh-D0);de=kt*kt}}let ve=0,de=1;function Ce(k,L,ot,mt,xt){let kt=null,ae=null,ie=null,le=null,en=0;u.fill(0),d.fill(null);for(let sn=0;sn<k.length;sn++){let yn=k[sn];if(yn.end<=mt){kt||(kt=yn);continue}(!ie||yn.start<ie.start)&&(ie=yn),yn.id===L&&(en++,(!ae||yn.start<ae.start)&&(ae=yn)),yn.cat>0&&yn.id!==""&&(u[yn.cat]++,(!d[yn.cat]||yn.start<d[yn.cat].start)&&(d[yn.cat]=yn),(!le||yn.start<le.start)&&(le=yn))}if(en>=ot&&ae&&(ae.cat>0&&(u[ae.cat]--,d[ae.cat]===ae&&(d[ae.cat]=null)),ae===le&&(le=null),Le(ae,mt)),xt>0&&u[xt]>=f[xt]&&d[xt]){let sn=d[xt];sn===le&&(le=null),Le(sn,mt)}if(!kt&&ie){let sn=le||ie;if(Le(sn,mt),sn.src)try{sn.src.stop(mt)}catch{}kt=sn}return kt}function Le(k,L){if(k.gain.gain.cancelScheduledValues(L),k.gain.gain.setTargetAtTime(0,L,.006),k.src)try{k.src.stop(L+.04)}catch{}k.end=L+.04,k.wait=-1,k.id=""}function Wt(k,L,ot,mt){let kt=h.createBufferSource();kt.buffer=L,kt.playbackRate.value=mt,pe(kt,k.gain),kt.start(ot),k.src=kt,k.end=ot+L.duration/mt+.02}let Fe=(k,L)=>{k.length<40&&!k.includes(L)&&k.push(L)},J=new Map,Ft=k=>!!k&&k.stream===!0&&i&&!!h;function $t(k,L){let ot=J.get(k);if(!ot){let mt=h,xt=new Audio;xt.preload="auto",xt.preservesPitch=!1,xt.src=Ot(L.files[0]);let kt=mt.createMediaElementSource(xt),ae=mt.createGain(),ie=typeof mt.createStereoPanner=="function"?mt.createStereoPanner():null;pe(kt,ae),ie?(pe(ae,ie),pe(ie,y.sfx)):pe(ae,y.sfx),ot={el:xt,src:kt,g:ae,pan:ie},J.set(k,ot)}return ot}function Zt(k,L,ot,mt,xt,kt){let ae=$t(k,L);ae.g.gain.cancelScheduledValues(kt),ae.g.gain.setValueAtTime(ot,kt),ae.pan&&ae.pan.pan.setValueAtTime(mt,kt);try{ae.el.currentTime=0}catch{}ae.el.playbackRate=xt;let ie=ae.el.play();ie&&typeof ie.catch=="function"&&ie.catch(le=>{if(!le||le.name==="AbortError")return;L.stream=!1,Jt++;let en=at.get(k);en&&(en.last=-1,en.tokens+=1),Ds.gain=ot/(L.gain!==void 0?L.gain:1),Ds.pan=mt,Ds.pitch=xt,ue(k,Ds)})}let Jt=0;function he(k,L,ot){let mt=w.sfx[k];if(Ft(mt)){L&&It()&&$t(k,mt);return}let xt=Qt(k);if(xt)for(let kt=0;kt<xt.length;kt++)ot&&(rt(xt[kt],"sfx").set=F),ct(xt[kt],"sfx",L)}function ue(k,L){let ot=++j;K&&!B&&A("play",k,L,ot);let mt=Yt(k,L);return mt&&K&&xe.set(mt,ot),mt}let xe=new Map;function Yt(k,L){if(!It())return 0;let ot=h,mt=ot.currentTime;w.sfx[k]===void 0&&(k=te(k));let xt=w.sfx[k],kt=Xt(k);kt.calls++;let ae=xt&&xt.cooldown!==void 0?xt.cooldown:.02;if(mt-kt.last<ae)return kt.limited++,ut++,0;let ie=L&&L.pan!==void 0?L.pan:0,le=1;if(L&&L.x!==void 0&&L.y!==void 0&&($e(L.x,L.y),ie=ve,le=de,le<=.002))return 0;let en=xt&&xt.rate!==void 0?xt.rate:Bp;if(en>0){let un=xt&&xt.burst!==void 0?xt.burst:en<6?2:3,We=kt.tokens+(mt-kt.tAt)*en;We>un&&(We=un);let vn=(L&&L.gain!==void 0?L.gain:1)*le;if(mt-kt.loudAt>.6&&(kt.loud=0),kt.tokens=We,kt.tAt=mt,We<1||We<2&&vn<kt.loud*jp)return kt.limited++,ut++,0;kt.tokens=We-1,vn>=kt.loud&&(kt.loud=vn,kt.loudAt=mt)}if(Ft(xt)){kt.last=mt,kt.starts++;let un=(xt.gain!==void 0?xt.gain:1)*(L&&L.gain!==void 0?L.gain:1)*le,We=L&&L.pitch!==void 0?L.pitch:1;return xt.pitchVar&&(We*=1+(m()*2-1)*xt.pitchVar),un*=1+(m()*2-1)*(xt.gainVar!==void 0?xt.gainVar:.05),Zt(k,xt,un,ie,We,mt),0}let yn=L&&L.bus==="ui"||xt&&xt.bus==="ui"||(!L||!L.bus)&&k.startsWith("ui_")?lt:ht,da=xt&&xt.category?c.get(xt.category)??0:0,He=Ce(yn,k,xt&&xt.max!==void 0?xt.max:3,mt,da);if(!He)return 0;kt.last=mt,kt.starts++;let rr=mt+(L&&L.delay?L.delay:0),Kt=(xt&&xt.gain!==void 0?xt.gain:1)*(L&&L.gain!==void 0?L.gain:1)*le,Ne=L&&L.pitch!==void 0?L.pitch:1;xt&&xt.pitchVar&&(Ne*=1+(m()*2-1)*xt.pitchVar),Kt*=1+(m()*2-1)*(xt&&xt.gainVar!==void 0?xt.gainVar:.05);let Ye=null,Ar=null,Jn=Qt(k);if(Jn){let un=Jn.length===1?0:Math.floor(m()*Jn.length);Jn.length>1&&un===kt.variant&&(un=(un+1)%Jn.length);let We=rt(Jn[un],"sfx");if(We.buffer)Ye=We.buffer,We.used=++Q;else if(!We.failed){for(let Gn=0;Gn<Jn.length&&!Ye;Gn++){let br=$.get(Jn[Gn]);br&&br.buffer&&(Ye=br.buffer,br.used=++Q,un=Gn)}ne(k);let vn=Gt(We);!Ye&&!n&&(We.data||C<60)&&(Ar=vn)}kt.variant=un,xt.gains&&xt.gains[un]!==void 0&&(Kt*=xt.gains[un])}else xt||Fe(Dt,k);if(He.gen++,He.id=k,He.start=mt,He.wait=-1,He.cat=da,He.gain.gain.cancelScheduledValues(mt),He.gain.gain.setValueAtTime(Kt,mt),He.pan&&He.pan.pan.setValueAtTime(ie,mt),Ye)Wt(He,Ye,rr,Ne);else if(Ar){let un=He.gen;He.src=null,He.wait=un,He.end=rr+Rh+.05,st++,Fe(Et,k),Ar.then(We=>{if(!h||He.wait!==un||He.gen!==un)return;He.wait=-1;let vn=h.currentTime,Gn=vn-mt;We&&Gn<=Rh?(Wt(He,We,Math.max(rr,vn),Ne),Gn*1e3>At&&(At=Gn*1e3)):We?(Bt++,He.end=vn):(Rt++,Fe(et,k),He.end=vn+Ts(h,He.gain,k,{pitch:Ne,when:Math.max(rr,vn)})+.03)})}else He.src=null,Rt++,Fe(et,k),He.end=rr+Ts(ot,He.gain,k,{pitch:Ne,when:rr})+.03;return((yn===lt?Os:0)+yn.indexOf(He)+1)*65536+(He.gen&65535)}function Ge(k,L=.03){if(K&&!B&&k&&A("stopv",null,null,xe.get(k)??0,L),!h||!k)return;let ot=Math.floor(k/65536)-1,mt=k&65535,xt=ot<Os?ht[ot]:lt[ot-Os];if(!xt||(xt.gen&65535)!==mt)return;let kt=h.currentTime;if(!(xt.end<=kt)){if(xt.wait=-1,xt.gain.gain.cancelScheduledValues(kt),xt.gain.gain.setTargetAtTime(0,kt,Math.max(.004,L/4)),xt.src)try{xt.src.stop(kt+L+.02)}catch{}xt.end=kt+L+.02}}let ce=[];function dn(k){let L=0;for(let ot=0;ot<ce.length;ot++)ce[ot].id===k&&ce[ot].playing&&L++;return L>Ih?Math.sqrt(Ih/L):1}function Ue(k,L){if(!k._node||!h)return;let ot=0,mt=1;k._pos&&($e(k._x,k._y),ot=ve,mt=de);let xt=h.currentTime;k._node.gain.setTargetAtTime(k._base*k._gain*mt*dn(k.id),xt,L),k._pan&&k._pan.pan.setTargetAtTime(ot,xt,L)}function oe(k){for(let L=0;L<ce.length;L++)ce[L].id===k&&ce[L].playing&&Ue(ce[L],.05)}function Ct(k,L){let ot=++j;if(K&&!B&&A("loop",k,L,ot),!o)return K?N(ot,k):Oh;p&&w.sfx[k]===void 0&&(k=te(k));let mt=w.sfx[k],xt=0;for(let ae=0;ae<ce.length;ae++)ce[ae].id===k&&ce[ae].playing&&xt++;if(xt>=(mt&&mt.maxLoops!==void 0?mt.maxLoops:Gp))return K?N(ot,k):Oh;let kt={id:k,playing:!0,pending:!0,_x:L&&L.x!==void 0?L.x:0,_y:L&&L.y!==void 0?L.y:0,_pos:!!(L&&L.x!==void 0&&L.y!==void 0),_gain:L&&L.gain!==void 0?L.gain:1,_base:1,_pitch:L&&L.pitch!==void 0?L.pitch:1,_fadeIn:L&&L.fadeIn!==void 0?L.fadeIn:.08,_node:null,_pan:null,_looper:null,_synth:null,_stopAt:1/0,_serial:ot,stop(ae=.12){if(K&&!B&&A("hstop",null,null,ot,ae),!kt.playing)return;if(kt.playing=!1,!h||!kt._node){kt._stopAt=-1;return}let ie=h.currentTime;kt._looper&&kt._looper.stop(ie,ae),kt._synth&&kt._synth.stop(ae),kt._stopAt=ie+ae+.1,oe(kt.id)},setPosition(ae,ie){K&&!B&&A("hpos",null,null,ot,ae,ie),kt._x=ae,kt._y=ie,kt._pos=!0,Ue(kt,.03)},setGain(ae,ie=.05){K&&!B&&A("hgain",null,null,ot,ae,ie),kt._gain=ae,Ue(kt,Math.max(.005,ie/3))}};return ce.push(kt),It()&&ke(kt),kt}function ke(k){let L=h;w.sfx[k.id]===void 0&&(k.id=te(k.id));let ot=k.id,mt=w.sfx[ot];k.pending=!1,k._base=mt&&mt.gain!==void 0?mt.gain:1;let xt=L.createGain(),kt=typeof L.createStereoPanner=="function"?L.createStereoPanner():null;kt?(pe(xt,kt),pe(kt,y.sfx)):pe(xt,y.sfx),k._node=xt,k._pan=kt,xt.gain.value=0,Ue(k,.005),dn(ot)<1&&oe(ot);let ae=Qt(ot),ie=le=>{if(!(!k.playing||!h||!k._node))if(le){let en=mt&&mt.loopXfade!==void 0?mt.loopXfade:0;k._looper=Es(h,le,k._node,{loop:!0,xfade:en,rate:k._pitch}),k._looper.start(h.currentTime+.01,1,k._fadeIn)}else mt||Fe(Dt,ot),Rt++,Fe(et,ot),k._synth=Th(h,k._node,ot,{gain:1})};if(ae){let le=rt(ae[0],"sfx");le.buffer?(le.used=++Q,ie(le.buffer)):(ne(ot),Gt(le).then(ie))}else ie(null)}let re=new Map,on=new Map;function _n(k,L){let ot=on.get(k);if(!ot){let mt=h,xt=new Audio;xt.preload="auto",xt.src=Ot(L.file);let kt=mt.createMediaElementSource(xt),ae=mt.createGain();pe(kt,ae),pe(ae,y.music),ot={el:xt,src:kt,g:ae},on.set(k,ot)}return ot}function Dn(){if(!(!i||!It()||!p))for(let k of Object.keys(w.music)){let L=w.music[k];L.loop===!1&&_n(k,L)}}function qn(){if(!h)return;let k=h.currentTime;Mt.tick(k),Tt.tick(k);let L=Mt.want,ot=L?w.music[L]:void 0,mt=ot&&ot.duckAmbience!==void 0?ot.duckAmbience:1;mt!==b&&P&&(P.gain.cancelScheduledValues(k),P.gain.setTargetAtTime(mt,k,mt<b?.2:.5),b=mt);for(let xt=ce.length-1;xt>=0;xt--){let kt=ce[xt];kt._looper&&kt._looper.tick(k),k>kt._stopAt&&(kt._looper&&kt._looper.dispose(),kt._node&&kt._node.disconnect(),kt._pan&&kt._pan.disconnect(),kt._node=null,kt._pan=null,kt._looper=null,kt._synth=null,ce.splice(xt,1))}for(let xt=xn.length-1;xt>=0;xt--)xn[xt].done(k)&&(xn[xt].dispose(),xn.splice(xt,1))}let xn=[];function gn(){if(!D){D=!0,Re.unlocked=!0,$n(),!n&&!U&&(U=setInterval(qn,120)),fn(),ye();for(let k=0;k<ce.length;k++)ce[k].pending&&ce[k].playing&&ke(ce[k])}}function fn(){if(p){if(St!==null){let k=w.scenes[St];k&&(Mt.set(k.music||null,Ut),Tt.set(k.ambience||null,Ut)),St=null,Dn()}Mt.apply(),Tt.apply()}}function Qn(){let k=ft();if(!k)return Promise.resolve(!1);if(n)return gn(),Promise.resolve(!0);let L=k;return L.state==="running"?(gn(),Promise.resolve(!0)):L.resume().then(()=>(L.state==="running"&&gn(),L.state==="running"),()=>!1)}let Pn=["pointerdown","keydown","touchend"],Ia=()=>{Qn()},ha=!1;function Ka(){if(!(!e||!o||n||ha)){ha=!0;for(let k of Pn)e.addEventListener(k,Ia,{capture:!0,passive:!0})}}function $n(){if(!(!e||!ha)){ha=!1;for(let k of Pn)e.removeEventListener(k,Ia,{capture:!0})}}Ka();let nr=!1;e&&o&&!n&&t.pauseWhenHidden!==!1&&e.document&&e.document.addEventListener("visibilitychange",()=>{let k=h;!k||!D||(e.document.hidden?k.state==="running"&&(nr=!0,Mt.hold(!0),Tt.hold(!0),k.suspend()):nr&&(nr=!1,k.resume(),Mt.hold(!1),Tt.hold(!1)))});function je(){p=!0,at.clear(),se=null,ye(),V!==null&&Se(V),D&&fn()}let Ae;if(t.manifest)z=t.manifestUrl?t.manifestUrl.replace(/[^/]*$/,""):"",Ae=Promise.resolve();else if(!o||typeof fetch!="function"||!t.manifestUrl)p=!0,Ae=Promise.resolve();else{let k=t.manifestUrl;z=k.replace(/[^/]*$/,""),Ae=fetch(k).then(L=>L.ok?L.json():null).then(L=>{L&&typeof L=="object"&&(w=Ph(L).manifest,Re.manifest=w)},()=>{}).then(je)}let Re={enabled:o,unlocked:!1,ready:Ae,manifest:w,manifestUrl:t.manifestUrl??"",seed:t.seed===void 0?658704:t.seed,get context(){return h},unlock:Qn,trace(k=!0){K=!!k,k&&(g=[])},get tracing(){return K},traceEvents(){return g},setClock(k){v=k},async preloadAsync(k){if(!o)return;await Ae;let L=k?Vt(k):Object.keys(w.sfx),ot=[];for(let mt of L){let xt=Qt(mt);if(xt)for(let kt of xt)ot.push(Gt(rt(kt,"sfx")))}await Promise.all(ot)},update:qn,setVolume(k,L){K&&!B&&A("volume",k,null,void 0,L),k in E&&(E[k]=Math.min(1,Math.max(0,L)),R(.02),O())},getVolume(k){return E[k]===void 0?0:E[k]},setMuted(k){K&&!B&&A("muted",null,null,void 0,!!k),_=!!k,R(.02),O()},get muted(){return _||!o},setListener(k,L){if(!(k===G&&L===Z)){K&&!B&&A("listener",null,null,void 0,k,L),G=k,Z=L;for(let ot=0;ot<ce.length;ot++)ce[ot]._pos&&ce[ot].playing&&Ue(ce[ot],.04)}},play:ue,stop:Ge,loop:Ct,sfxLoop(k){if(!k||typeof k.id!="string")return null;let L=k.key===void 0?k.id:String(k.key),ot=re.get(L);if(k.on===!1)return ot&&(ot.stop(k.fade===void 0?.15:k.fade),re.delete(L)),null;if(ot&&ot.playing&&(ot.id===k.id||ot.id===te(k.id)))return k.x!==void 0&&k.y!==void 0&&ot.setPosition(k.x,k.y),k.gain!==void 0&&ot.setGain(k.gain),ot;ot&&(ot.stop(.1),re.delete(L));let mt=Ct(k.id,k);return mt.playing&&re.set(L,mt),mt},sfxLoopOn(k){let L=re.get(String(k));return!!L&&L.playing},stopLoops(k=.1){for(let L of re.values())L.stop(k);re.clear()},ui(k,L=1){return Dh.gain=L,ue(k,Dh)},playMusic(k,L){let ot=L&&L.fade!==void 0?L.fade:1.5;K&&!B&&A("music",k,null,void 0,ot),Mt.set(k,ot)},stopMusic(k=1.5){K&&!B&&A("music",null,null,void 0,k),Mt.set(null,k)},playAmbience(k,L){let ot=L&&L.fade!==void 0?L.fade:2;K&&!B&&A("amb",k,null,void 0,ot),Tt.set(k,ot)},setScene(k,L){Ut=L&&L.fade!==void 0?L.fade:2,K&&!B&&A("scene",k,null,void 0,Ut),St=k,V!==k&&(V=k,Se(k)),Re.preloadScene(k),It()&&fn()},preloadScene(k){if(!o||!p)return;let L=w.scenes[k];L&&(i?(Mt.warm(L.music),Tt.warm(L.ambience)):(L.music&&w.music[L.music]&&ct(Ot(w.music[L.music].file),"music"),L.ambience&&w.ambience[L.ambience]&&ct(Ot(w.ambience[L.ambience].file),"ambience")),k!==V&&t.preloadSfx!==!1&&we(be(k),!1))},preload(k){if(!(!o||!p))for(let L of Vt(k))he(L,!0,!0)},stinger(k,L){if(K&&!B&&A("stinger",k,L),!!It()){B++;try{Re._stinger(k,L)}finally{B--}}},_stinger(k,L){let ot=h;!w.music[k]&&w.aliases&&w.aliases[k]&&(k=w.aliases[k]);let mt=w.music[k],xt=L&&L.duck!==void 0?L.duck:.3,kt=(L&&L.gain!==void 0?L.gain:1)*(mt&&mt.gain!==void 0?mt.gain:1);if(!mt){Re.duck(xt,.8),ue(k,Yp);return}let ae=()=>{let le=rt(Ot(mt.file),"sfx");Gt(le).then(en=>{if(!h)return;if(!en){Re.duck(xt,.8),Ts(ot,y.music,"pickup",{gain:kt});return}let sn=Es(h,en,y.music,{loop:!1});sn.start(h.currentTime+.01,kt,0),xn.push(sn),Re.duck(xt,Math.max(.3,en.duration-.6))})},ie=$.get(Ot(mt.file));if(i&&!(ie&&ie.buffer)){let le=_n(k,mt);le.g.gain.cancelScheduledValues(ot.currentTime),le.g.gain.setValueAtTime(kt,ot.currentTime);try{le.el.currentTime=0}catch{}let en=le.el.play();en&&typeof en.catch=="function"&&en.catch(sn=>{!sn||sn.name==="AbortError"||(sn.name==="NotAllowedError"&&(i=!1),ae())}),Re.duck(xt,Math.max(.3,(mt.duration||3)-.6));return}ae()},duck(k=.35,L=1,ot=.08,mt=.9){if(K&&!B&&A("duck",null,null,void 0,k,L,ot,mt),!h||!S)return;let xt=h.currentTime,kt=S.gain;kt.cancelScheduledValues(xt),kt.setTargetAtTime(k,xt,ot/3),kt.setTargetAtTime(1,xt+ot+L,mt/3)},setLowpass(k,L=.25){if(K&&!B&&A("lowpass",null,null,void 0,k,L),!h||!q)return;let ot=typeof k=="number"?k:k===!0?Ai.pause:k===!1?Ai.off:Ai[k]||Ai.off,mt=h.currentTime;q.frequency.cancelScheduledValues(mt),q.frequency.setTargetAtTime(ot,mt,Math.max(.005,L/3)),q.Q.setTargetAtTime(k==="underwater"?1.6:.7,mt,.05)},registerBuffer(k,L,ot="sfx"){let mt=rt(Ot(k),ot);mt.buffer=L,mt.failed=!1,mt.pins++},stats(){let k=0,L=0,ot=0,mt=0,xt=0;for(let le of $.values())le.buffer&&(k++,ot+=le.buffer.length*le.buffer.numberOfChannels*4,le.core&&(mt+=le.bytes)),le.data&&(xt+=le.data.byteLength),le.failed&&L++;let kt=h?h.currentTime:0,ae=0;for(let le of ht)le.end>kt&&ae++;for(let le of lt)le.end>kt&&ae++;let ie=le=>Math.round(le/1048576*10)/10;return{enabled:o,unlocked:D,state:h?h.state:"none",time:kt,music:Mt.id,musicWanted:Mt.want,ambience:Tt.id,ambienceWanted:Tt.want,musicPos:Mt.position(kt),voices:ae,loops:ce.length,files:$.size,decoded:k,failed:L,queued:H.length+X,decodedMB:ie(ot),sfxIds:Object.keys(w.sfx).length,musicIds:Object.keys(w.music).length,sfxMB:ie(nt),capMB:ie(x),coreMB:ie(mt),compressedMB:ie(xt),evictions:T,streaming:i,musicStreamed:Mt.streamed,ambienceStreamed:Tt.streamed,streams:Mt.elements+Tt.elements+on.size+J.size,musicLoops:Mt.loops,sfxStreams:J.size,streamFallbacks:Jt,decks:h?Fh(h).made:0,scene:V,ambienceDuck:b,deferred:st,lateMaxMs:Math.round(At*10)/10,lateIds:Et.slice(),dropped:Bt,fallbacks:Rt,fallbackIds:et.slice(),missing:Dt.slice(),limited:ut,notesPlayed:gt,notesDropped:qt}},note(k,L,ot){if(K&&!B&&A("note",k,ot,void 0,L),!It())return 0;let mt=h,xt=mt.currentTime+(ot&&ot.delay?Math.max(0,ot.delay):0),kt=-1;for(let ie=0;ie<Nh;ie++)if(pt[ie]<=xt){kt=ie;break}if(kt<0)return qt++,0;let ae=zh(mt,S??y.music,k,L===0?0:Eh(L),{len:ot&&ot.len,gain:ot&&ot.gain!==void 0?ot.gain:1,when:xt});return pt[kt]=xt+ae,gt++,ae},idStats(k){let L=at.get(k);return L?{calls:L.calls,starts:L.starts,limited:L.limited}:{calls:0,starts:0,limited:0}},dispose(){U&&(clearInterval(U),U=null),$n(),Mt.dispose(),Tt.dispose();for(let k of on.values()){k.el.pause(),k.el.removeAttribute("src");try{k.el.load()}catch{}k.src.disconnect(),k.g.disconnect()}for(let k of J.values()){k.el.pause(),k.el.removeAttribute("src");try{k.el.load()}catch{}k.src.disconnect(),k.g.disconnect(),k.pan&&k.pan.disconnect()}if(on.clear(),J.clear(),re.clear(),h&&!n){let k=h;k.state!=="closed"&&k.close()}h=null}};return t.manifest&&ye(),Re}var Dh={bus:"ui",gain:1},Yp={gain:1},Ds={gain:1,pan:0,pitch:1};function Ph(t){let e=[],n=[],r={music:{},ambience:{},sfx:{},scenes:{}};if(!t||typeof t!="object")return e.push("manifest is not an object"),{manifest:r,errors:e,warnings:n};let a=i=>typeof i=="number"&&Number.isFinite(i);for(let i of["music","ambience"]){let l=t[i]||{};for(let c of Object.keys(l)){let f=l[c];if(!f||typeof f.file!="string"||!f.file){e.push(`${i}.${c}: needs a "file"`);continue}for(let u of["duration","loopXfade","loopStart","loopEnd","gain","duckAmbience"])f[u]!==void 0&&!a(f[u])&&e.push(`${i}.${c}.${u}: not a number`);a(f.loopStart)&&a(f.loopEnd)&&f.loopEnd<=f.loopStart&&e.push(`${i}.${c}: loopEnd <= loopStart`),r[i][c]={...f}}}let s=t.sfx||{};for(let i of Object.keys(s)){let l=s[i];if(!l||!Array.isArray(l.files)||!l.files.length||!l.files.every(c=>typeof c=="string"&&c)){e.push(`sfx.${i}: needs "files": [non-empty strings]`);continue}for(let c of["gain","pitchVar","gainVar","max","cooldown","rate","burst","maxLoops","loopXfade","hz"])l[c]!==void 0&&!a(l[c])&&e.push(`sfx.${i}.${c}: not a number`);l.gains!==void 0&&(!Array.isArray(l.gains)||l.gains.length!==l.files.length)&&n.push(`sfx.${i}.gains: length differs from files`),r.sfx[i]={...l}}if(t.sets&&typeof t.sets=="object"){let i={};for(let l of Object.keys(t.sets)){let c=t.sets[l];if(!Array.isArray(c)){e.push(`sets.${l}: not a list`);continue}i[l]=c.filter(f=>typeof f=="string");for(let f of i[l])Ch(r,f,t.sets)||n.push(`sets.${l}: "${f}" matches no sfx`)}r.sets=i}let o=t.scenes||{};for(let i of Object.keys(o)){let l=o[i]||{};l.music&&!r.music[l.music]&&n.push(`scenes.${i}.music: no music "${l.music}"`),l.ambience&&!r.ambience[l.ambience]&&n.push(`scenes.${i}.ambience: no ambience "${l.ambience}"`);let c=Array.isArray(l.sfx)?l.sfx.filter(f=>typeof f=="string"):[];for(let f of c)Ch(r,f,t.sets)||n.push(`scenes.${i}.sfx: "${f}" matches no sfx`);r.scenes[i]={music:l.music,ambience:l.ambience,sfx:c}}if(t.aliases&&typeof t.aliases=="object"){let i={};for(let l of Object.keys(t.aliases)){let c=t.aliases[l];if(typeof c!="string"||!r.sfx[c]){n.push(`aliases.${l}: no sfx "${c}"`);continue}i[l]=c}r.aliases=i}return t.meta&&typeof t.meta=="object"&&(r.meta={...t.meta}),{manifest:r,errors:e,warnings:n}}function Ch(t,e,n){let r=Object.keys(t.sfx);if(e.startsWith("set:"))return!!(n&&n[e.slice(4)]);if(e.startsWith("category:")){let a=e.slice(9);return r.some(s=>t.sfx[s].category===a)}if(e.endsWith("*")){let a=e.slice(0,-1);return r.some(s=>s.startsWith(a))}return!!t.sfx[e]}fe();var Ps=1<<20,Fa=t=>Math.round(t*10)/10;function Ti(t,e=0,n=new Set){if(t===null||typeof t!="object")return typeof t=="function"?void 0:typeof t=="number"&&!Number.isFinite(t)?String(t):t;if(n.has(t)||e>6)return"[\u2026]";if(n.add(t),ArrayBuffer.isView(t))return Array.from(t).slice(0,256);if(Array.isArray(t))return t.slice(0,256).map(a=>Ti(a,e+1,n));let r={};for(let a of Object.keys(t)){let s=Ti(t[a],e+1,n);s!==void 0&&(r[a]=s)}return r}function Uh(t,e={}){let n=e.target??globalThis,r=e.name??"__px",a=null,s=()=>{let l=t.stack||[];for(let c=l.length-1;c>=0;c--)if(l[c].scene&&l[c].scene.score)return l[c].scene.score;return null},o=()=>({frame:t.loop.frame,tick:t.tick,sceneTick:t.sceneTick,scene:t.sceneName,fps:Math.round(t.fps*10)/10,paused:t.loop.paused}),i={get ready(){return!!t.ready},set ready(l){t.ready=l},stats(){return{...t.renderer&&t.renderer.stats?t.renderer.stats:{},...o(),enterMs:Fa(t.enterMs||0),bake:t.bake?{totalMs:Fa(t.bake.totalMs),msPerScreen:Fa(t.bake.msPerScreen)}:null}},state(){let l=t.scene,c=t.camera,f={...o(),time:t.renderer&&Number.isFinite(t.renderer.time)?t.renderer.time:t.tick/60,cam:c?{x:c.x,y:c.y}:null};return l&&typeof l.inspect=="function"&&Object.assign(f,Ti(l.inspect(t))),f},boxes(){let l=t.scene,c=t.camera||{x:0,y:0};return!l||typeof l.boxes!="function"?[]:(l.boxes(t)||[]).map(f=>({name:String(f.name),x:+f.x,y:+f.y,w:+f.w,h:+f.h,vx:Math.round(+f.x-Math.floor(c.x)),vy:Math.round(+f.y-Math.floor(c.y)),...f.role?{role:String(f.role)}:null,...f.state?{state:String(f.state)}:null}))},figures(){let l=t.renderer;if(!l||typeof l.capture!="function")return null;let c=-1/0,f=[];for(let x of _i())bi(x.name)&&x.t>c&&(c=x.t);for(let x of _i())bi(x.name)&&x.t===c&&f.push(x.name);if(!f.length)return null;t.loop.step(0);let u=t.camera||{x:0,y:0},d=t.scene,m={};if(d&&typeof d.boxes=="function")for(let x of d.boxes(t)||[])x&&x.role&&(m[String(x.name)]=String(x.role));return Ti(mh(l.capture("final"),{camX:u.x,camY:u.y,names:f,roles:m}))},bake(){return t.bake?{...t.bake,totalMs:Fa(t.bake.totalMs),msPerScreen:Fa(t.bake.msPerScreen),enterMs:Fa(t.enterMs||0),stages:t.bake.stages.map(l=>({name:l.name,ms:Fa(l.ms)}))}:t.enterMs?{scene:t.sceneName,enterMs:Fa(t.enterMs),stages:[],totalMs:0,msPerScreen:0,warnings:[]}:null},step(l=1){return t.loop.pause(!0),typeof t.releaseTime=="function"?t.releaseTime():t.timeOverride=null,t.loop.step(Math.max(0,l|0)),o()},pause(l=!0){return!l&&typeof t.releaseTime=="function"&&t.releaseTime(),t.loop.pause(!!l),t.loop.paused},async time(l){return await t.seek(Number(l)||0),o()},set(l){let c={};for(let u of Object.keys(l||{})){let d=l[u];u==="cam"?typeof t.setCam=="function"?t.setCam(d):t.camOverride=d&&Number.isFinite(d.x)&&Number.isFinite(d.y)?{x:+d.x,y:+d.y}:null:u==="hud"?t.hud=!!d:u==="view"&&t.renderer?t.renderer.debugView=String(d):u==="env"&&t.renderer&&t.renderer.patchEnvironment?t.renderer.patchEnvironment(d):c[u]=d}if(Object.keys(c).length){Object.assign(t.extras,c);let u=t.scene;u&&typeof u.set=="function"&&u.set(c,t)}t.loop.paused&&t.loop.step(0);let f=t.camOverride?{x:t.camOverride.x,y:t.camOverride.y}:t.camName&&t.camera?{x:t.camera.x,y:t.camera.y}:null;return t.camName?{...o(),cam:f,camName:t.camName}:{...o(),cam:f}},capture(l="final",c=1){let f=t.renderer;return!f||typeof f.captureDataURL!="function"?null:(t.loop.step(0),f.captureDataURL(l,c))},layers(){return t.layers.map(l=>({name:l.name,z:l.z,parallax:l.parallax}))},lights(){let l=t.renderer,c=l&&typeof l.frameLights=="function"?l.frameLights():null;return Array.isArray(c)?c:[]},env(){let l=t.renderer?t.renderer.environment:null;return!l||typeof l!="object"?null:Ti({palette:typeof l.palette=="string"?l.palette:null,litClamp:l.litClamp,emissiveGain:l.emissiveGain,lights:l.lights,bloom:l.bloom,grade:l.grade})},get input(){return t.input.script},audio:{events(){let l=t.audio;return l&&typeof l.traceEvents=="function"?l.traceEvents().slice():[]},score(){let l=s();return l?{loop:l.loop,beds:(l.beds||[]).map(c=>c.id),hits:l.hits??0}:null},async render(l){let c=t.audio;if(!c||typeof c.traceEvents!="function")return null;let f={};for(let m of["master","music","ambience","sfx","ui"])f[m]=c.getVolume(m);if(l.score){let m=s();if(!m)return{error:"the scene has no score (give it score: createScore({ \u2026 }), sound.md \xA79)"};let x=await O0(m,{from:l.from??0,seconds:l.seconds,manifest:c.manifest,manifestUrl:c.manifestUrl,volumes:f,seed:c.seed});return a=Ls(x.buffer),{bytes:a.length,chunks:Math.ceil(a.length/Ps),sampleRate:x.buffer.sampleRate,channels:x.buffer.numberOfChannels,events:x.events,seamless:x.seamless,xfade:x.xfade,loop:m.loop,...Rs(x.buffer)}}let u=c.traceEvents(),d=await Fs(u,{from:l.from??0,seconds:l.seconds,manifest:c.manifest,manifestUrl:c.manifestUrl,volumes:f,seed:c.seed});return a=Ls(d),{bytes:a.length,chunks:Math.ceil(a.length/Ps),sampleRate:d.sampleRate,channels:d.numberOfChannels,events:u.length,...Rs(d)}},chunk(l){if(!a)return"";let c=a.subarray(l*Ps,Math.min(a.length,(l+1)*Ps)),f="";for(let u=0;u<c.length;u+=32768)f+=String.fromCharCode.apply(null,c.subarray(u,u+32768));return btoa(f)}},get renderer(){return t.renderer},get app(){return t}};try{n[r]=i}catch{}return i}var iS=new Float32Array(2);fe();function Kp(){let t,e=function(){};return t=new Proxy(e,{get(n,r){if(r===Symbol.toPrimitive)return a=>a==="string"?"":0;if(r!=="then")return r==="length"?0:t},apply(){return t},set(){return!0}}),t}function Bh(t=Ln().w,e=Ln().h){let n=Kp(),r=[],a={headless:!0,width:t,height:e,time:0,camera:{x:0,y:0},stats:{drawCalls:0,lights:0},lightPending:!1,skyPending:!1,layersPending:!1,contextLost:!1,debugView:"final",layers:[],env:null,batch:n,fx:n,ui:n,begin(s,o){a.camera.x=s?s.x:0,a.camera.y=s?s.y:0,o!==void 0&&(a.time=o),r.length=0},end(){},setLayers(s){a.layers=s},setEnvironment(s){a.env=s},get environment(){return a.env},preloadPalette(){},addLight(s){s&&r.length<64&&r.push(s)},frameLights(){return r.map(s=>({name:typeof s.name=="string"?s.name:"",x:s.x,y:s.y,radius:s.radius,kind:typeof s.kind=="string"?s.kind:"pool",intensity:s.intensity??1,color:s.color?[s.color[0],s.color[1],s.color[2]]:[1,1,1]}))},finishLight(){},finishSky(){},settle(){},capture(){return null},captureDataURL(){return null},setScreenShake(){},clientToView(s,o){return{x:s,y:o}},dispose(){}};return new Proxy(a,{get(s,o){return o in s?s[o]:n}})}function P0(t=""){let e={},n=t.startsWith("?")?t.slice(1):t;for(let o of n.split("&")){if(!o)continue;let i=o.indexOf("="),l=decodeURIComponent(i<0?o:o.slice(0,i));e[l]=i<0?"1":decodeURIComponent(o.slice(i+1).replace(/\+/g," "))}let r={raw:e},a=o=>{let i=Number(e[o]);return e[o]!==void 0&&Number.isFinite(i)?i:void 0},s=o=>e[o]!==void 0&&e[o]!=="0"&&e[o]!=="false";if(a("seed")!==void 0&&(r.seed=a("seed")>>>0),e.paused!==void 0&&(r.paused=s("paused")),a("t")!==void 0&&(r.t=a("t")),e.cam){let[o,i]=e.cam.split(",").map(Number);e.cam.includes(",")&&Number.isFinite(o)&&Number.isFinite(i)?r.cam={x:o,y:i}:r.camName=e.cam}if(e.view&&(r.view=e.view),e.nohud!==void 0&&(r.nohud=s("nohud")),(e.q==="high"||e.q==="med"||e.q==="low"||e.q==="auto")&&(r.q=e.q),e.nopasses&&(r.nopasses=e.nopasses),(s("nofx")||e.nopasses!==void 0&&e.nopasses.split(",").map(o=>o.trim()).includes("fx"))&&(r.nofx=!0),s("noair")&&(r.noair=!0),s("baketime")&&(r.baketime=!0),e.mute!==void 0&&(r.mute=s("mute")),a("scale")!==void 0&&(r.scale=a("scale")),e.env)try{let o=JSON.parse(e.env);o&&typeof o=="object"&&!Array.isArray(o)?r.env=o:r.envError="not a JSON object"}catch(o){r.envError=String(o.message||o)}return r}function Zp(t,e,n){let a=(typeof t=="string"?P0(t).raw:t&&typeof t.raw=="object"&&t.raw!==null?t.raw:t||{})[e];if(a===void 0)return n;if(typeof n=="number"){let s=Number(a);return a.trim()!==""&&Number.isFinite(s)?s:n}return typeof n=="boolean"?!(a==="0"||a==="false"||a==="off"||a==="no"):a}function jh(t,e){let n=e??(typeof location<"u"?location.search:""),r=P0(n);return r.env?Si(t,r.env):t}function Si(t,e){if(!e)return t;let n={...t};for(let r of Object.keys(e)){let a=e[r],s=n[r];n[r]=a&&typeof a=="object"&&!Array.isArray(a)&&s&&typeof s=="object"&&!Array.isArray(s)?Si(s,a):a}return n}async function Xh(t){let e=globalThis,n=typeof t.params=="object"?t.params:P0(t.params??(e.location?String(e.location.search):"")),r=tc(),a=t.renderer&&typeof t.renderer=="object"&&t.renderer.width>0&&t.renderer.height>0?t.renderer:null,s=t.width??(a?a.width:r.w),o=t.height??(a?a.height:r.h);ji(s,o,t.unit??(r.w===s&&r.h===o?r.k:void 0));let i=null;if(t.renderer&&typeof t.renderer=="object")i=t.renderer;else if(e.__PX_NODE_RUN__)i=Bh(s,o);else if(t.canvas||typeof t.renderer=="function"){let d={width:s,height:o,...t.rendererOptions??{}};n.q&&n.q!=="auto"&&(d.quality=n.q),n.nopasses&&(d.nopasses=n.nopasses),n.scale&&(d.scale=n.scale),i=(typeof t.renderer=="function"?t.renderer:(await Promise.resolve().then(()=>(Ql(),yu))).createRenderer)(t.canvas,d),n.q==="auto"&&typeof i.setAutoQuality=="function"&&i.setAutoQuality(!0)}i&&n.view&&(i.debugView=n.view),i&&n.noair&&i.fx&&(i.fx.skipAir=!0);let l={base:null,patch:n.env??null};if(n.envError&&e.console&&e.console.error(`pixelcore: env= URL parameter ignored (${n.envError})`),i&&typeof i.setEnvironment=="function"){let d=i.setEnvironment.bind(i);i.setEnvironment=(m,...x)=>(l.base=m,d(Si(m,l.patch),...x)),i.patchEnvironment=m=>(l.patch=m?Si(l.patch??{},m):null,l.base&&d(Si(l.base,l.patch)),l.patch)}let c=t.input&&typeof t.input.update=="function"?t.input:sc(t.input??{}),f=null;t.audio&&typeof t.audio.play=="function"?f=t.audio:t.audio&&(f=Is({...t.audio,muted:n.mute===!0||t.audio.muted===!0}));let u=Qp(t,n,i,c,f,s,o);return t.canvas&&i&&typeof i.clientToView=="function"&&c.pointer&&t.pointer!==!1&&c.pointer.attach(t.canvas,(d,m)=>i.clientToView(d,m)),f&&typeof f.setClock=="function"&&f.setClock(()=>u.tick*qr),t.pageContract!==!1&&(typeof e.window<"u"||t.pageContract===!0)&&Uh(u),await u.enterInitial(),u}function Qp(t,e,n,r,a,s,o){let i=globalThis,l=()=>typeof performance<"u"?performance.now():Date.now(),c=(e.seed??t.seed??1)>>>0,f=oc(),u=[],d={x:0,y:0},m={x:0,y:0};function x(v){for(let A=u.length-1;A>=0;A--){let N=u[A].scene.cameras,$=N?N[v]:void 0;if($!==void 0)return typeof $=="function"&&($=$(g)),$?(Array.isArray($)?(m.x=+$[0],m.y=+$[1]):Number.isFinite($.cx)&&Number.isFinite($.cy)?(m.x=$.cx-s/2,m.y=$.cy-o/2):(m.x=+$.x,m.y=+$.y),Number.isFinite(m.x)&&Number.isFinite(m.y)?m:null):null}return null}let E=0,_=0,w=0,z=0,p=null,h=0,M=0;function y(v,A){let N=t.scenes[v];if(!N)throw new Error(`app: no scene "${v}" (have: ${Object.keys(t.scenes).join(", ")})`);let $=typeof N=="function"?N(g,A):N;return $.name||($.name=v),$}function S(){for(let v of r.actions)r.consume(v)}function P(v,A){let N=y(v,A);if(u.push({name:v,scene:N,data:A}),g.sceneTick=0,g.sceneRng=g.rng.fork(to(v)),!N.enter)return;let $=l(),H=N.enter(g,A);return H&&typeof H.then=="function"?H.then(()=>{g.enterMs=l()-$,b(v)}):(g.enterMs=l()-$,b(v),H)}function b(v){if(!e.baketime||!i.console)return;let A=g.bake&&g.bake.scene===v?g.bake:null,N=`[bake] scene "${v}": enter ${g.enterMs.toFixed(1)} ms`;if(!A){i.console.info(`${N} (per-stage times: pass the whole bakeScene result to app.setLayers(baked))`);return}let $=A.stages.map(H=>`  ${H.name.padEnd(18)} ${H.ms.toFixed(1).padStart(8)} ms`).join(`
`);i.console.info(`${N}, bake ${A.totalMs.toFixed(1)} ms (${A.msPerScreen.toFixed(1)} ms per screen)
${$}${A.warnings.length?`
  warnings: ${A.warnings.join(" | ")}`:""}`)}function q(v){v.exit&&v.exit(g),v.score&&typeof v.score.stop=="function"&&v.score.stop()}function D(){for(;u.length;)q(u.pop().scene)}function U(){let v=u.length-1;for(;v>0&&u[v].scene.modal===!1;)v--;return v<0?0:v}function G(){let v=u.length-1;for(;v>0&&u[v].scene.transparent;)v--;return v<0?0:v}function Z(v){if(g.tick++,r.update(),p&&K(),!p||p.phase==="in"){let A=u.slice(U());for(let $=A.length-1;$>=0;$--){let H=A[$];u.includes(H)&&H.scene.update&&H.scene.update(v,g)}g.sceneTick++;let N=u[u.length-1];N&&N.scene.score&&a&&g.timeOverride===null&&N.scene.score.update(g.loop.frame*qr+g.timeOffset,a)}g.feel&&typeof g.feel.tick=="function"&&g.feel.tick(v),t.onTick&&t.onTick(g)}function Q(v){g.tick++,r.update();let A=u[u.length-1];A&&A.scene.frozenUpdate&&A.scene.frozenUpdate(v,g),g.feel&&typeof g.feel.tick=="function"&&g.feel.tick(v),t.onTick&&t.onTick(g)}function K(){if(!p)return;let v=p.o;if(p.t++,p.phase==="out"){if(h=v.out>0?Math.min(1,p.t/v.out):1,p.t>=v.out){p.phase="enter",p.t=0,h=1,D(),S();let A=P(p.name,p.data);if(A&&typeof A.then=="function"){let N=p;p.pending=A.then(()=>{N.done=!0},$=>{N.done=!0,g.error=$,console.error($)})}else p.done=!0}}else if(p.phase==="enter")h=1,p.done&&(p.phase="hold",p.t=0,g.loop.resetAccumulator());else if(p.phase==="hold"){h=1;let A=n&&n.lightPending&&p.t<90;p.t>=v.hold&&!A&&(p.phase="in",p.t=0)}else if(h=v.in>0?Math.max(0,1-p.t/v.in):0,p.t>=v.in){h=0;let A=p.resolve;p=null,A()}}function B(v){let A=typeof performance<"u"?performance.now():Date.now();if(z&&(E+=A-z,_++,E>=500&&(w=_*1e3/E,E=0,_=0)),z=A,g.frames++,!n){p||(g.ready=!0);return}let N=G(),$=null;for(let nt=u.length-1;nt>=N;nt--)if(u[nt].scene.camera){$=u[nt].scene.camera;break}let H=g.camName&&!g.camOverride?x(g.camName):null;if(g.camOverride?(d.x=g.camOverride.x,d.y=g.camOverride.y):H?(d.x=H.x,d.y=H.y):$&&typeof $.interp=="function"?$.interp(v,d):$?(d.x=$.x,d.y=$.y):(d.x=0,d.y=0),typeof n.setScreenShake=="function"){let nt=$&&!g.camOverride&&!H&&!p;n.setScreenShake(nt&&$.shakeX||0,nt&&$.shakeY||0)}let X=g.timeOverride!==null?g.timeOverride:(g.loop.frame+v)*qr+g.timeOffset;n.begin(d,X);for(let nt=N;nt<u.length;nt++){let T=u[nt].scene;T.render&&T.render(n,v,g)}if(!g.fx&&n.fx&&typeof n.fx.clear=="function"&&n.fx.clear(),g.hud&&n.ui){let nt=g.uiUnit>1?wh(n.ui,g.uiUnit):n.ui;for(let T=N;T<u.length;T++){let F=u[T].scene;F.drawUi&&F.drawUi(nt,g)}}h>0&&n.ui&&n.ui.rect(0,0,s,o,M,h),n.end(),a&&typeof a.setListener=="function"&&(a.setListener(d.x+s/2,d.y+o/2),a.update()),g.firstFrame?!g.ready&&!n.lightPending&&!p&&(g.ready=!0):(g.firstFrame=!0,n.lightPending||(g.ready=!0))}let j=J0({update:Z,frozenUpdate:Q,render:B,now:t.clock?.now,raf:t.clock?.raf,caf:t.clock?.caf}),g={opts:t,params:e,width:s,height:o,frame:Ln(),seed:c,renderer:n,input:r,audio:a,events:f,loop:j,rng:kr(c),sceneRng:kr(c),feel:null,tick:0,sceneTick:0,frames:0,hud:e.nohud!==!0,uiUnit:t.uiUnit==="frame"?A0(Ln()):Math.max(1,Math.round(t.uiUnit||1)),fx:e.nofx!==!0,camOverride:e.cam??null,camName:e.camName??"",setCam(v){if(g.camOverride=null,g.camName="",v==null||v==="")return null;if(typeof v=="string"){let H=v.split(",").map(Number);if(v.includes(",")&&Number.isFinite(H[0])&&Number.isFinite(H[1]))return g.camOverride={x:H[0],y:H[1]},g.camOverride;g.camName=v;let X=x(v);return X?{x:X.x,y:X.y}:v}let A=v,N=Array.isArray(A)||ArrayBuffer.isView(A)?+A[0]:+A.x,$=Array.isArray(A)||ArrayBuffer.isView(A)?+A[1]:+A.y;return Number.isFinite(N)&&Number.isFinite($)&&(g.camOverride={x:N,y:$}),g.camOverride},timeOverride:null,timeOffset:0,ready:!1,firstFrame:!1,error:null,layers:[],extras:{},stack:u,get scene(){return u.length?u[u.length-1].scene:null},get sceneName(){return u.length?u[u.length-1].name:""},get transitioning(){return p!==null},get fade(){return h},get fps(){return w},get camera(){return d},enterMs:0,bake:null,param(v,A){return Zp(e,v,A)},start(){j.start()},releaseTime(){g.timeOverride!==null&&(g.timeOffset=g.timeOverride-g.loop.frame*qr,g.timeOverride=null)},stop(){j.stop()},setLayers(v,A){if(!Array.isArray(v)){let N=v&&v.stats;if(N&&N.ms){let $=Object.keys(N.ms).filter(H=>H!=="total").map(H=>({name:H,ms:+N.ms[H]||0}));g.bake={scene:g.sceneName,stages:$,totalMs:+N.ms.total||$.reduce((H,X)=>H+X.ms,0),msPerScreen:+N.msPerScreen||0,warnings:(N.warnings||[]).map(String)}}v=v.layers}if(!Array.isArray(v))throw new Error("app.setLayers: expected the layers array or a bakeScene result ({ layers, stats })");g.layers=v.map(N=>({name:N.name,z:N.z,parallax:N.parallax})),n&&typeof n.setLayers=="function"&&n.setLayers(v,A)},switchTo(v,A,N={}){let $=()=>{},H=new Promise(nt=>{$=nt}),X={out:N.out??11,hold:N.hold??2,in:N.in??14,color:N.color??0};return M=X.color,p={phase:"out",t:0,o:X,name:v,data:A,pending:null,done:!1,resolve:$},H},replace(v,A){return D(),S(),P(v,A)},push(v,A){return S(),P(v,A)},pop(){let v=u.pop();return v&&q(v.scene),S(),v?v.scene:null},async seek(v){j.pause(!0);let A=u[u.length-1];if(!A)return;if(A.scene.score&&A.scene.score.seek(v),A.scene.time){g.timeOverride=v,A.scene.time(v,g),j.step(0);return}g.timeOverride=null;let N=Math.max(0,Math.round(v/qr));if(N<g.sceneTick){let{name:H,data:X}=A;u.pop(),q(A.scene),r.reset();let nt=P(H,X);nt&&typeof nt.then=="function"&&await nt}let $=N-g.sceneTick;j.step($>0?$:0)},async enterInitial(){let v=P(t.initial,t.initialData);v&&typeof v.then=="function"&&await v,e.t!==void 0?await g.seek(e.t):j.step(0),n&&!g.ready&&typeof n.finishLight=="function"&&!p&&(n.finishLight(),j.step(0)),e.paused&&j.pause(!0)}};return g}cn();var La=En([8011542,12151336,14715710,15772256,16237705],5),C0=En([11035692,13732418,15575396],3),Ei=En([10127990,14207150,16248024,16775920],4),qh=En([5530222,9150638,12899291,15660278],3),$h=En([4007954,7228962,11045210,14272158],3),Gh=En([10376544,14256786,16040644],3),Hh=[La,Ei,qh,$h,Gh,C0],Jp={parts:{fogNear:{ramp:qh,layer:"head",flat:!0},fogFar:{ramp:$h,layer:"head",flat:!0},coatBody:{ramp:La,layer:"body",flat:!0,seam:!1},white:{ramp:Ei,layer:"body",flat:!0,seam:!1},stripe:{ramp:C0,layer:"body",flat:!0,seam:!1},ear:{ramp:La,layer:"head",flat:!0,seam:!1},earFar:{ramp:La,dim:1,layer:"head",flat:!0},headCoat:{ramp:La,layer:"head",flat:!0,seam:!1},headStripe:{ramp:C0,layer:"head",flat:!0,seam:!1},lid:{ramp:La,dim:2,layer:"head",flat:!0},faceWhite:{ramp:Ei,layer:"head",flat:!0},pink:{ramp:Gh,layer:"head",flat:!0},whiteFront:{ramp:Ei,layer:"front",flat:!0,seam:!1}},add(t,e,n){let r=e.L;if(n==="front"){if(t.front<=.55)return;t.z(0),t.solid(.65),t.ellipse(e.bodyU+r*.2,e.bodyV+r*.18,r*.16,r*.12,t.part.whiteFront),t.solid(.45),t.ellipse(e.bodyU+r*.2,e.bodyV-r*.02,r*.12,r*.18,t.part.whiteFront),t.solid(0),t.z(0);return}if(n==="body"){if(t.front>.55){for(let f of[-1,1])t.z(f*r*.13),t.solid(.6),t.ellipse(e.bodyU-r*.05,e.bodyV-r*.12,r*.16,r*.24,t.part.coatBody);t.solid(0),t.z(0);return}if(t.front<-.55)return;t.ellipse(e.bodyU+r*.47,e.bodyV-r*.02,r*(.015+.04*Math.max(0,1-Math.abs(t.front))),r*.19,t.part.white,-.15),t.ellipse(e.bodyU+r*.08,e.bodyV-r*.245,r*.24,r*.045,t.part.white);for(let[f,u]of[[-.36,.16],[-.22,.2],[-.08,.17],[.06,.19],[.2,.15],[.33,.12]])t.capsule(e.bodyU+r*f,e.bodyV+r*.22,e.bodyU+r*(f+.03),e.bodyV+r*(.22-u),Math.max(.8,r*.014),Math.max(.8,r*.014),t.part.stripe);return}if(n!=="head")return;let a=e.headU,s=e.headV,o=e.headR,i=t.front,l=a,c=s;if(i>.55){let f=(m,x)=>{t.z(m*o*.58),t.capsule(l,c+o*.5,l,c+o*1.28,o*.38,o*.08,x),t.z(0)};f(-1,t.part.earFar),f(1,t.part.ear),t.solid(1),t.ellipse(l,c+o*.08,o*.94,o*.86,t.part.headCoat),t.ellipse(l,c-o*.38,o*.86,o*.58,t.part.headCoat),t.solid(0);let u=m=>{t.z(m*o*.58),t.capsule(l,c+o*.78,l,c+o*1.12,o*.15,o*.04,t.part.pink),t.z(0)};u(-1),u(1);for(let m of[-.34,-.12,.12,.34])t.z(m*o),t.line(l,c+o*.9,l,c+o*.64,t.part.headStripe),t.z(0);t.solid(.5),t.ellipse(l,c+o*.02,o*.2,o*.62,t.part.faceWhite),t.solid(0),t.solid(.75),t.ellipse(l,c-o*.5,o*.44,o*.3,t.part.faceWhite),t.solid(0);let d=(m,x,E)=>{t.z(m*o*.44),t.solid(1),t.ellipse(l,c+o*.14,o*E,o*.27,t.part.lid),t.ellipse(l,c+o*.13,o*(E-.045),o*.23,x),t.solid(0),t.z(0)};d(-1,t.part.fogNear,.24),d(1,t.part.fogFar,.21),t.solid(1),t.ellipse(l,c-o*.42,o*.14,o*.09,t.part.pink),t.solid(0),t.line(l,c-o*.52,l,c-o*.64,t.part.lid);return}t.poly([l-o*.78,l-o*.16,l-o*.66],[c+o*.42,c+o*.68,c+o*1.45],3,t.part.earFar),t.poly([l-o*.5,l+o*.42,l-o*.06],[c+o*.6,c+o*.72,c+o*1.65],3,t.part.ear),t.ellipse(l-o*.08,c+o*.1,o*.88,o*.82,t.part.headCoat,-.06),t.ellipse(l-o*.2,c-o*.36,o*.72,o*.56,t.part.headCoat),t.poly([l+o*.12,l+o*.72,l+o*.86,l+o*.56,l+o*.02],[c+o*.64,c+o*.34,c-o*.24,c-o*.7,c-o*.52],5,t.part.headCoat),t.poly([l-o*.18,l+o*.16,l-o*.02],[c+o*.82,c+o*.88,c+o*1.42],3,t.part.pink);for(let f of[-.32,-.08,.16])t.line(l+o*f,c+o*.88,l+o*(f+.03),c+o*.62,t.part.headStripe);i<-.2||(t.poly([l+o*.44,l+o*.82,l+o*.58],[c+o*.52,c-o*.18,c-o*.4],3,t.part.faceWhite),t.ellipse(l+o*.6,c-o*.46,o*.26,o*.22,t.part.faceWhite),t.ellipse(l+o*.4,c-o*.74,o*.36,o*.18,t.part.faceWhite),t.ellipse(l+o*.22,c+o*.14,o*.23,o*.25,t.part.lid),t.ellipse(l+o*.22,c+o*.13,o*.19,o*.21,t.part.fogNear),t.ellipse(l+o*.3,c+o*.24,o*.06,o*.06,t.part.faceWhite),i>.25&&(t.ellipse(l+o*.56,c+o*.12,o*.13,o*.21,t.part.lid),t.ellipse(l+o*.56,c+o*.11,o*.09,o*.17,t.part.fogFar),t.ellipse(l+o*.59,c+o*.18,o*.05,o*.09,t.part.fogNear)),t.ellipse(l+o*.84,c-o*.28,o*.13,o*.09,t.part.pink),t.line(l+o*.76,c-o*.46,l+o*.62,c-o*.58,t.part.lid),t.line(l+o*.6,c-o*.4,l+o*1.28,c-o*.26,t.part.faceWhite),t.line(l+o*.6,c-o*.54,l+o*1.22,c-o*.7,t.part.faceWhite))}};function Wh(t=54,e={}){return ph({L:t,girth:.58,coat:La,belly:La,dark:Ei,outline:3809552,legs:.44,neck:.1,snout:.22,headSize:.2,tailW:.04,tailLen:.9,ears:"none",name:"jumi",...Jp,...e})}var[jr,To]=il.size;ji(jr,To);var Yr=Ou(il,{view:[jr,To],figures:!1}),Vh=En([5909520,11031576,14711327,16162876,16763274],6),Yh=En([9075304,13351328,15984336,16775142],5),t2=En([10336472,14412542,16317180],3),zi={goldfish:En([8006672,12735518,15759916,16753980],5),carp:En([2898506,4876922,8038580,11851996],5),golden:En([9067008,14196748,16765500,16774056],5)},ed=xa(16753980).map(t=>t*2.2);Ec("plan",Ic({colors:Yr.colors,ramps:[...Hh,Vh,Yh,t2,En([10370396,15170203,16761553],3),...Object.values(zi),...Oc([Vh.slice(1,5),Yh.slice(1,4)],[ed],{steps:5,from:0,to:1,fill:[.06,.05,.09],litClamp:.8})]}));var e2=jh(Yr.stack.apply({...Yr.env,palette:"plan",areas:[],bloom:{halo:.12},lights:{dither:.02},sky:{top:[.1,.09,.28],bottom:[.98,.62,.42]},litClamp:.8}));function nd(t){let e=t>>>0;return()=>(e=e*1664525+1013904223>>>0)/4294967296}var Kh=En([9079490,14211314],3),n2=En([1841722,3288670],3),Zh=En([1851432,3041852,5084245],4),Qh=En([3810325,6964262],3),r2={name:"detail",paint(t){let e=nd(20261219),n=t.layers.sky,r=t.layers.surface,a=t.layers.fore,s=t.layers.mid,o=t.layers.far;for(let i=0;i<46;i++){let l=Math.floor(e()*jr),c=Math.floor(e()*92);e()<.75&&Mr(n,$a(l,c,2,2),Vr(),{ramp:Kh,body:1,emis:26,occ:0},{z:.95,ztest:!1})}for(let[i,l,c]of[[52,58,7],[78,44,5],[196,38,6],[222,54,4]]){let f=go(i-c,l-3,c*2,7,(u,d)=>Math.abs(d-(l-Math.abs(u-i)*.45))<1.1?1:0);Mr(n,f,Vr(),{ramp:n2,body:0,occ:0},{z:.94,ztest:!1})}for(let i=0;i<26;i++){let l=Math.floor(e()*jr),c=196+Math.floor(e()*18),f=7+Math.floor(e()*9),u=go(l-f,c-f,f*2,f*2,(d,m)=>(d-l)**2+(m-c)**2<f*f?1:0);Mr(s,u,Vr(),{ramp:Zh,body:1+i%2,occ:0},{z:.66,ztest:!1})}for(let i=0;i<40;i++){let l=Math.floor(e()*jr),c=132+Math.floor(e()*60);Mr(o,$a(l,c,5,2),Vr(),{ramp:Kh,body:0,occ:0},{z:.9,ztest:!1})}for(let[i,l,c]of[[168,402,13],[226,438,16],[138,452,11],[248,356,9]]){let f=go(i-c,l-4,c*2,9,(u,d)=>((u-i)/c)**2+((d-l)/4)**2<1&&!(u>i&&Math.abs(d-l)<1.4)?1:0);Mr(r,f,Vr(),{ramp:Zh,body:1,occ:0},{z:.42,ztest:!1})}for(let i=0;i<9;i++){let l=4+Math.floor(e()*18),c=356+Math.floor(e()*60);Mr(a,$a(l,c,3,12),Vr(),{ramp:Qh,body:1,occ:0},{z:.2,ztest:!1})}for(let i=0;i<7;i++){let l=248+Math.floor(e()*18),c=340+Math.floor(e()*70);Mr(a,$a(l,c,3,12),Vr(),{ramp:Qh,body:1,occ:0},{z:.2,ztest:!1})}}},Ao=Wh(58),Jh=66,td=310,Cs={goldfish:{name:"\u91D1\u9B5A",points:10},carp:{name:"\u9BC9\u9B5A",points:30},golden:{name:"\u91D1\u8272\u5927\u9B5A",points:100}},U0=90,a2=.5,rd=1.5,An=t=>document.getElementById(t),Ra=null;function Ya(t,e=.09,n="triangle",r=.14){try{Ra=Ra||new(window.AudioContext||window.webkitAudioContext);let a=Ra.createOscillator(),s=Ra.createGain();a.type=n,a.frequency.value=t,s.gain.setValueAtTime(r,Ra.currentTime),s.gain.exponentialRampToValueAtTime(.001,Ra.currentTime+e),a.connect(s).connect(Ra.destination),a.start(),a.stop(Ra.currentTime+e)}catch{}}var B0=()=>{Ya(300,.12,"sine",.1),setTimeout(()=>Ya(210,.15,"sine",.09),90)},o2=()=>[660,880,1320].forEach((t,e)=>setTimeout(()=>Ya(t,.14,"triangle",.16),e*90)),i2=()=>Ya(170,.28,"sawtooth",.07);function s2(t){let e=nd((t.seed^20907)>>>0),r={cam:vu({viewW:jr,viewH:To,seed:t.seed}),state:"menu",sub:"idle",t:0,timeLeft:U0,score:0,combo:0,maxCombo:0,caught:0,bites:0,goldenBiteAt:0,goldenDone:!1,goldenMissed:!1,curFish:null,fails:{early:0,late:0,idle:0},bob:{x:196,y:322},ripples:[],fly:null,splash:[],shadows:[{x:40,y:368,v:13,s:1},{x:230,y:416,v:-10,s:1.3},{x:120,y:448,v:8,s:.8}],happyT:0,toastT:0,lastWin:!1,toast(a,s){let o=An("toast");o&&(o.textContent=a,o.classList.add("show")),r.toastT=s?2.4:1.5},prompt(a,s){let o=An("prompt");o&&(o.textContent=a,o.classList.toggle("hot",!!s)),An("reelBtn")?.classList.toggle("ready",!!s)},hud(){if(!An("score"))return;An("score").textContent=r.score+" \u5206",An("timer").textContent=Math.ceil(r.timeLeft)+" \u79D2",An("combo").textContent="\u9023\u64CA "+r.combo,An("caught").textContent=r.caught+" \u689D";let a=An("timeFill");a&&(a.style.width=r.timeLeft/U0*100+"%"),An("timer")?.classList.toggle("danger",r.state==="play"&&r.timeLeft<=10)},placeBobber(){r.bob.x=Math.round(152+e()*96),r.bob.y=Math.round(268+e()*118)},ripple(a,s,o){r.ripples.push({x:a,y:s,t:0,big:!!o})},pickFish(){return r.bites++,r.bites===r.goldenBiteAt&&!r.goldenDone?(r.goldenDone=!0,"golden"):e()<.6?"goldfish":"carp"},schedule(a){r.sub="idle",r.t=a?1.5+e():2+e()*2.5,r.prompt("\u7B49\u9B5A\u4E0A\u9264\u2026\u770B\u6D6E\u6A19")},start(){r.state="play",r.timeLeft=U0,r.score=0,r.combo=0,r.maxCombo=0,r.caught=0,r.bites=0,r.goldenDone=!1,r.goldenMissed=!1,r.goldenBiteAt=3+Math.floor(e()*5),r.fails={early:0,late:0,idle:0},r.fly=null,r.ripples=[],r.placeBobber(),r.schedule(!0),An("startOv")?.classList.add("hidden"),An("endOv")?.classList.add("hidden"),Ya(523,.08),setTimeout(()=>Ya(784,.09),90),r.hud()},end(){r.state="end",r.lastWin=r.score>=200,r.prompt("",!1);let a=0;try{a=parseInt(localStorage.getItem("jumi-fishing-best")||"0",10)||0}catch{}if(r.score>a){a=r.score;try{localStorage.setItem("jumi-fishing-best",String(a))}catch{}}let s=r.fails,o=s.late>=s.early&&s.late>0?`\u6700\u5927\u6F0F\u5206\uFF1A<b>\u592A\u665A\u62C9 ${s.late} \u6B21</b>\u2014\u2014\u6D6E\u6A19\u6C89\u4E0B\u53EA\u6709 1.5 \u79D2\uFF0C\u770B\u5230\u6C89\u5C31\u6309\uFF0C\u5225\u7B49\u3002`:s.early>0?`\u6700\u5927\u6F0F\u5206\uFF1A<b>\u592A\u65E9\u62C9 ${s.early} \u6B21</b>\u2014\u2014\u6D6E\u6A19\u6643\u53EA\u662F\u9B5A\u5728\u8A66\u63A2\uFF0C\u8981\u7B49\u5B83<b>\u6C89\u4E0B\u53BB</b>\u518D\u62C9\u3002`:s.idle>0?`\u4F60\u6709 ${s.idle} \u6B21\u6C92\u9B5A\u5C31\u4E82\u62C9\u2014\u2014\u5148\u770B\u6D6E\u6A19\u6C89\u4E86\u6C92\u3002`:"\u7BC0\u594F\u6293\u5F97\u5F88\u597D\uFF0C\u6C92\u4E82\u62C9\u4E5F\u6C92\u9072\u5230\u3002";An("endText")&&(An("endTitle").textContent=r.score>=300?"\u6293\u9B5A\u9AD8\u624B\uFF01":r.score>=150?"\u6C34\u6876\u6EFF\u6EFF\uFF01":"\u6642\u9593\u5230\uFF01",An("endText").innerHTML=`<b id="final-score">${r.score}</b> \u5206 \xB7 \u91E3\u5230 ${r.caught} \u689D \xB7 \u6700\u9AD8\u9023\u64CA ${r.maxCombo}<br>`+(r.goldenMissed?"<b>\u91D1\u8272\u5927\u9B5A\u4F86\u904E\uFF0C\u4F46\u8DD1\u6389\u4E86</b>\uFF08\u4E00\u5C40\u53EA\u4F86\u4E00\u6B21\uFF0C100 \u5206\u98DB\u4E86\uFF09\u3002<br>":"")+o+`<br>\u6700\u9AD8\u5206 ${a} \u5206\u3002`+(r.score>=300?"<br>\u7117\u7C73\u4ECA\u665A\u5403\u5230\u6490\u3002":r.score>=150?"<br>\u7117\u7C73\u6279\u51C6\uFF0C\u518D\u4F86\u4E00\u5C40\uFF1F":"<br>\u7117\u7C73\u9084\u9913\u8457\uFF0C\u518D\u8A66\u4E00\u6B21\u3002"),An("endOv").classList.remove("hidden"));try{window.JumiPlay?.complete()}catch{}r.hud()},reel(){if(r.state==="play"){if(r.sub==="bite"){let a=Cs[r.curFish];r.combo++,r.maxCombo=Math.max(r.maxCombo,r.combo);let s=r.combo>=3?10:0,o=a.points+s;r.score+=o,r.caught++,r.happyT=.9,r.fly={kind:r.curFish,x0:r.bob.x,y0:r.bob.y,t:0},r.ripple(r.bob.x,r.bob.y,!0),o2(),r.toast(r.curFish==="golden"?`\u91D1\u8272\u5927\u9B5A\uFF01+${o} \u5206`:`\u91E3\u5230${a.name}\uFF01+${o} \u5206${s?"\uFF08\u9023\u64CA +10\uFF09":""}`,r.curFish==="golden"),r.prompt("\u91E3\u5230\u4E86\uFF01"),r.placeBobber(),r.schedule(!1)}else r.sub==="wobble"?(r.fails.early++,B0(),r.toast("\u592A\u65E9\u4E86\uFF01\u6D6E\u6A19\u6643\u662F\u9B5A\u5728\u8A66\u63A2\uFF0C\u7B49\u5B83\u6C89\u4E0B\u53BB\u518D\u62C9"),r.prompt("\u7B49\u5B83\u6C89\u2026")):(r.fails.idle++,B0(),r.toast("\u9084\u6C92\u9B5A\u4E0A\u9264\u2014\u2014\u6D6E\u6A19\u6C89\u4E0B\u53BB\u624D\u62C9"));r.hud()}},step(a){for(let s of r.shadows)s.x+=s.v*a,s.x>jr+30&&(s.x=-30),s.x<-30&&(s.x=jr+30);if(r.ripples=r.ripples.filter(s=>(s.t+=a)<1.1),r.splash=r.splash.filter(s=>(s.t+=a)<.55),r.fly&&(r.fly.t+=a)>.85&&(r.fly=null),r.happyT>0&&(r.happyT-=a),r.toastT>0&&(r.toastT-=a)<=0&&An("toast")?.classList.remove("show"),r.state==="play"){if(r.timeLeft-=a,r.timeLeft<=0){r.timeLeft=0,r.end();return}if(r.t-=a,r.t>0){r.hud();return}if(r.sub==="idle")r.curFish=r.pickFish(),r.sub="wobble",r.t=a2,r.prompt("\u6D6E\u6A19\u5728\u6643\u2026\u5225\u6025"),Ya(520,.08,"triangle",.1),r.ripple(r.bob.x,r.bob.y);else if(r.sub==="wobble"){r.sub="bite",r.t=rd,r.prompt("\u6C89\u4E0B\u53BB\u4E86\uFF01\u5FEB\u62C9\u7AFF\uFF01",!0),B0(),r.ripple(r.bob.x,r.bob.y,!0);for(let s=0;s<10;s++)r.splash.push({x:r.bob.x+(e()-.5)*16,y:r.bob.y,vx:(e()-.5)*36,vy:-34-e()*30,t:0})}else if(r.sub==="bite"){let s=Cs[r.curFish];r.fails.late++,r.combo=0,r.curFish==="golden"&&(r.goldenMissed=!0),i2(),r.ripple(r.bob.x,r.bob.y,!0),r.toast(`${s.name}\u8DD1\u6389\u4E86\u2014\u2014\u6C89\u4E0B\u8D85\u904E 1.5 \u79D2\u6C92\u62C9\uFF0C\u9023\u64CA\u6B78\u96F6`,!0),r.placeBobber(),r.schedule(!1)}r.hud()}}};return t.param("auto",!1)&&r.start(),r.hud(),r}var Ze=null;function l2(t){let e=bu({layers:Yr.stack.layers,stages:[...Yr.stages,r2],view:[jr,To],size:Yr.size,seed:Yr.seed}),n=s2(t);Ze=n;let r=Xn({z:.38,emis:8,emisGI:0}),a=Xn({z:.38,emis:85,emisGI:0}),s=Xn({z:.4,emis:22,emisGI:0}),o=(i,l,c,f,u,d)=>{let m=d?-1:1;i.batch.ellipse(l,c,11*f,5*f,0,u[2]),i.batch.tri(l-m*9*f,c,l-m*17*f,c-6*f,l-m*17*f,c+6*f,u[1]),i.batch.ellipse(l+m*6*f,c-1,2,2,0,u[3]),i.batch.rect(l-2,c-5*f,5*f,2,u[1])};return{camera:n.cam,enter(){t.renderer.setEnvironment(e2),t.renderer.preloadPalette("plan"),t.setLayers(e),t.renderer.setAutoQuality?.(!0)},update(i){n.step(i)},time(i){n.start();for(let l=0,c=Math.round(i/qr);l<c;l++)n.step(qr)},render(i){let l=i.time;i.addLight({x:204,y:205,radius:190,color:ed,kind:"point",intensity:1.25});let c=.86+.14*Math.sin(l*11)*Math.sin(l*5.3+1);i.addLight({x:112,y:234,radius:78,color:xa(16757611).map(w=>w*1.6*c),kind:"point",intensity:1}),i.batch.style(Xn({z:.44,emis:0,emisGI:0}));for(let w of n.shadows)o(i,Math.round(w.x),Math.round(w.y+Math.sin(l*2+w.y)*2),w.s,zi.carp,w.v<0);(n.sub==="wobble"||n.sub==="bite")&&o(i,Math.round(n.bob.x-14+Math.sin(l*6)*3),Math.round(n.bob.y+14),1,zi[n.curFish]||zi.carp,!1),i.batch.style(Xn({z:.43,emis:30,emisGI:0}));for(let w of n.ripples){let z=w.t/1.1,p=(w.big?30:18)*z+4,h=p*.3;for(let M=0;M<22;M++){let y=M/22*Math.PI*2;i.batch.rect(Math.round(w.x+Math.cos(y)*p),Math.round(w.y+Math.sin(y)*h),2,1,14217976)}}let f=n.sub==="bite"?7:n.sub==="wobble"?Math.sin(l*30)*2:Math.sin(l*1.6)*1.5,u=168,d=238+f,m=98,x=288,E=n.bob.y+(n.sub==="bite"?6:Math.round(Math.sin(l*2.4)*2)),_=n.bob.x+(n.sub==="wobble"?Math.round(Math.sin(l*26)*3):0);i.batch.style(Xn({z:.36,emis:0,emisGI:0})),i.batch.line(m,x,u,d,3,5913120),i.batch.line(u,d,_,E-8,1,15919832),i.batch.style(s),n.sub==="bite"?i.batch.capsule(_,E-2,_,E+4,3,2,16729943):(i.batch.capsule(_,E-11,_,E-3,4,4,16729943),i.batch.rect(_-4,E-3,8,4,16775142),i.batch.capsule(_,E+1,_,E+7,3,1,16729943)),i.batch.style(Xn({z:.35,emis:40,emisGI:0}));for(let w of n.splash)i.batch.rect(Math.round(w.x+w.vx*w.t),Math.round(w.y+w.vy*w.t+130*w.t*w.t),2,2,15398911);if(n.fly){let w=n.fly.t/.85,z=n.fly.x0+(100-n.fly.x0)*w,p=n.fly.y0+(292-n.fly.y0)*w-Math.sin(w*Math.PI)*84;i.batch.style(n.fly.kind==="golden"?a:r),o(i,Math.round(z),Math.round(p),n.fly.kind==="golden"?1.5:1.15,zi[n.fly.kind],!0)}Ao.pose.mode="sit",Ao.pose.turn=1,Ao.pose.tail=Math.sin(l*(n.happyT>0?14:3))*.7,Ao.pose.headTilt=n.sub==="bite"?.35:.18+Math.sin(l*1.3)*.06,Ao.build(),Ao.draw(i,Jh,td-(n.happyT>0?Math.round(Math.abs(Math.sin(n.happyT*12))*5):0),jn.ACTOR,"jumi")},inspect(){return{state:n.state,sub:n.sub,score:n.score,combo:n.combo,caught:n.caught,timeLeft:Math.ceil(n.timeLeft),fails:{...n.fails},warnings:Yr.warnings}},boxes(){return[{name:"jumi",role:"hero",x:Jh-30,y:td-62,w:62,h:64},{name:"bobber",x:n.bob.x-8,y:n.bob.y-14,w:16,h:24}]}}}var Us=document.getElementById("view");function ad(){let t=Us.getBoundingClientRect();return Math.max(.1,Math.min(t.width/jr,t.height/To))}var Fi=await Xh({canvas:Us,width:jr,height:To,seed:Yr.seed,scenes:{level:l2},initial:"level",input:{preset:"platformer"},rendererOptions:{depth:Yr.stack.depth,quality:"low",letterbox:[.1,.09,.28],scale:ad()}});Fi.start();Us.focus();var Bs=()=>Fi.renderer.setScale(ad());addEventListener("resize",Bs);addEventListener("orientationchange",()=>setTimeout(Bs,60));window.visualViewport?.addEventListener("resize",Bs);Bs();An("startBtn")?.addEventListener("click",()=>Ze.start());An("againBtn")?.addEventListener("click",()=>Ze.start());An("reelBtn")?.addEventListener("click",()=>Ze.reel());Us.addEventListener("pointerdown",()=>Ze.reel());addEventListener("keydown",t=>{t.code==="Space"&&(t.preventDefault(),Ze.reel())});An("shareBtn")?.addEventListener("click",async()=>{let t=`\u7117\u7C73\u6293\u9B5A\u9AD8\u624B\uFF1A\u6211 90 \u79D2\u91E3\u4E86 ${Ze.caught} \u689D\u3001${Ze.score} \u5206\uFF0C\u6700\u9AD8\u9023\u64CA ${Ze.maxCombo}${Ze.goldenMissed?"\uFF0C\u91D1\u8272\u5927\u9B5A\u9084\u88AB\u6211\u653E\u8DD1\u4E86":""}\u3002\u6D6E\u6A19\u6C89\u4E0B 1.5 \u79D2\uFF0C\u4F60\u62C9\u5F97\u53CA\u55CE\uFF1F`;try{if(window.JumiShare){let e=await JumiShare.share({text:t,medium:"endcard",campaign:"fishing"});Ze.toast(e==="cancelled"?"\u6C92\u5206\u4EAB\u4E5F\u6C92\u95DC\u4FC2":"\u6230\u5831\u9001\u51FA\u53BB\u4E86")}else await navigator.clipboard.writeText(t+" https://jumi-games.pages.dev/games/fishing/?utm_source=share&utm_medium=endcard&utm_campaign=fishing"),Ze.toast("\u6230\u5831\u8907\u88FD\u597D\u4E86")}catch{Ze.toast("\u5206\u4EAB\u5931\u6557\uFF0C\u518D\u8A66\u4E00\u6B21")}});window.__fishing={start:()=>Ze.start(),reel:()=>Ze.reel(),state:()=>Ze&&{state:Ze.state,sub:Ze.sub,score:Ze.score,combo:Ze.combo,caught:Ze.caught,timeLeft:Math.ceil(Ze.timeLeft),fish:Ze.curFish,fails:{...Ze.fails},viewFill:Fi.renderer.layout.canvasW?+(Fi.renderer.layout.w/Fi.renderer.layout.canvasW).toFixed(3):0,endText:document.getElementById("endText")?.textContent||""},forceFish(t){Cs[t]&&(Ze.curFish=t)},forceBite(t){Ze.state!=="play"&&Ze.start(),Cs[t]&&(Ze.curFish=t),Ze.sub="bite",Ze.t=rd,Ze.prompt("\u6C89\u4E0B\u53BB\u4E86\uFF01\u5FEB\u62C9\u7AFF\uFF01",!0)},forceEnd(){Ze.timeLeft=.01}};
