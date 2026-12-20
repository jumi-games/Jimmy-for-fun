var hd=Object.defineProperty;var Qe=(t,e,n)=>()=>{if(n)throw n[0];try{return t&&(e=t(t=0)),e}catch(a){throw n=[a],a}};var dd=(t,e)=>{for(var n in e)hd(t,n,{get:e[n],enumerable:!0})};function Bi(t,e,n){t=Math.max(1,Math.round(+t||0)),e=Math.max(1,Math.round(+e||0));let a=n!==void 0&&n>0?+n:Math.min(t,e)/360,r=`${t}x${e}@${a}`,o=Ui.get(r);if(o)return o;let s=t*e/230400;return o=Object.freeze({w:t,h:e,k:a,area:s,px:(i,l=1)=>i===0?0:Math.sign(i)*Math.max(l,Math.round(Math.abs(i)*a)),len:i=>i*a,count:(i,l=1)=>Math.max(l,Math.round(i*s)),fx:i=>Math.round(i*t),fy:i=>Math.round(i*e)}),Ui.size>64&&Ui.clear(),Ui.set(r,o),o}function ji(t,e,n){let a=Bi(t,e,n);if(!ar[1]&&ar[0]>0&&a.k!==1&&!ar[2]){ar[2]=1;let r=`setFrame(${a.w}, ${a.h}): the frame was asked ${ar[0]} time(s) before it was set, and answered 640 \xD7 360 (unit 1): whatever was built then (kits, figures, feel tables at a module's top level) took its size DEFAULTS at that size and keeps them; this frame's unit is ${Math.round(a.k*1e3)/1e3}. Call setFrame(w, h) FIRST in the module (createApp calls it too, but only when it runs)`;xd.push(r),typeof console<"u"&&console.warn(`[pixelcore] ${r}`)}return ar[1]=1,Bn=a,Bn}function Ln(){return ar[1]||ar[0]++,Bn}function tc(){return Bn}function Te(t){if(t==null)return ar[1]||ar[0]++,Bn;if(typeof t=="number")return t>0?Bi(Bn.w,Bn.h,t):Bn;if(Array.isArray(t)||ArrayBuffer.isView(t)){let e=t;return e.length>=2&&e[0]>0&&e[1]>0?sl(e[0],e[1]):Bn}if(typeof t!="object"&&typeof t!="function")return Bn;if(typeof t.px=="function"&&typeof t.k=="number")return t;if(t.unit!==void 0&&t.unit!==null&&t.unit!==t&&typeof t.unit!="function"){let e=t.unit;if(typeof e!="number"||e>0)return Te(e)}return t.view&&t.view!==t&&typeof t.view=="object"&&t.view.length>=2?Te(t.view):t.viewW>0&&t.viewH>0?sl(t.viewW,t.viewH):typeof t.width=="number"&&typeof t.height=="number"&&t.width>0&&t.height>0&&t.albedo===void 0?sl(t.width,t.height):(ar[1]||ar[0]++,Bn)}function Je(t,e){return!(t>0)||!(e>0)?(ar[1]||ar[0]++,Bn.k):t===Bn.w&&e===Bn.h?Bn.k:Math.min(t,e)/360}function Jr(t,e,n,a){let r=Te(n),o=r.k,s={...t};if(o===1)return s;for(let i of e){let l=s[i];typeof l=="number"?s[i]=l*o:Array.isArray(l)&&(s[i]=l.map(c=>typeof c=="number"?c*o:c))}if(a)for(let i of a){let l=s[i];typeof l=="number"?s[i]=r.px(l):Array.isArray(l)&&(s[i]=l.map(c=>typeof c=="number"?r.px(c):c))}return s}var Ui,Bn,ar,xd,sl,fe=Qe(()=>{Ui=new Map;Bn=Bi(640,360),ar=new Int32Array(3),xd=[];sl=(t,e)=>Math.round(t)===Bn.w&&Math.round(e)===Bn.h?Bn:Bi(t,e)});function cc(t){let e=t.getContext("webgl2",{alpha:!1,antialias:!1,depth:!1,stencil:!1,premultipliedAlpha:!1,preserveDrawingBuffer:!1,powerPreference:"high-performance",desynchronized:!0});if(!e)throw new Error("WebGL2 is required but not available");let n=e.getExtension("EXT_color_buffer_float"),a=e.getExtension("EXT_color_buffer_half_float"),r=e.getExtension("OES_texture_float_linear"),o=e.getExtension("WEBGL_debug_renderer_info"),s={floatTargets:!!(n||a),floatLinear:!!r,maxTextureSize:e.getParameter(e.MAX_TEXTURE_SIZE),maxDrawBuffers:e.getParameter(e.MAX_DRAW_BUFFERS),renderer:String(o?e.getParameter(o.UNMASKED_RENDERER_WEBGL):e.getParameter(e.RENDERER)),software:!1,timerExt:e.getExtension("EXT_disjoint_timer_query_webgl2")};return s.software=/swiftshader|llvmpipe|softpipe|software|basic render/i.test(s.renderer),e.pixelStorei(e.UNPACK_ALIGNMENT,1),e.pixelStorei(e.PACK_ALIGNMENT,1),fc(e),{gl:e,caps:s}}function fc(t){let e=Gi.get(t);if(e)return e.bytes=0,e.sizes=new WeakMap,e.kinds.clear(),e;let n=e={bytes:0,sizes:new WeakMap,kinds:new Map};Gi.set(t,n);let a=r=>{let o=t[r].bind(t);try{t[r]=s=>{if(s){let i=n.sizes.get(s);if(i){n.bytes-=i.b,n.sizes.delete(s);let l=n.kinds.get(i.k);l&&(l.n--,l.bytes-=i.b,l.n<=0&&n.kinds.delete(i.k))}}o(s)}}catch{}};return a("deleteTexture"),a("deleteRenderbuffer"),n}function wd(t,e){switch(e){case t.RGBA16F:case t.RGBA16UI:case t.RGBA16I:return 8;case t.RGBA32F:return 16;case t.R8:return 1;case t.RG8:case t.R16F:return 2;case t.RGB8:return 3;default:return 4}}function uc(t,e,n,a){let r=Gi.get(t)||fc(t);r.sizes.set(e,{b:n,k:a}),r.bytes+=n;let o=r.kinds.get(a);o?(o.n++,o.bytes+=n):r.kinds.set(a,{n:1,bytes:n})}function gd(t,e){switch(e){case t.RGBA8:return"RGBA8";case t.RGBA16F:return"RGBA16F";case t.RGBA16UI:return"RGBA16UI";case t.RG8:return"RG8";case t.R8:return"R8";case t.RG16F:return"RG16F";case t.R16F:return"R16F";case t.RGBA32F:return"RGBA32F";case t.R11F_G11F_B10F:return"R11F_G11F_B10F";case t.RGB8:return"RGB8";default:return"0x"+e.toString(16)}}function hc(t){let e=Gi.get(t);return e?e.bytes:0}function De(t,e,n,a="program"){let r=lc(t,t.VERTEX_SHADER,e,a+".vs"),o=lc(t,t.FRAGMENT_SHADER,n,a+".fs"),s=t.createProgram();if(t.attachShader(s,r),t.attachShader(s,o),t.linkProgram(s),!t.getProgramParameter(s,t.LINK_STATUS)){let d=t.getProgramInfoLog(s);throw t.deleteProgram(s),new Error(`[gl] link failed for ${a}: ${d}`)}t.deleteShader(r),t.deleteShader(o);let i={},l={},c=t.getProgramParameter(s,t.ACTIVE_UNIFORMS);for(let d=0;d<c;d++){let p=t.getActiveUniform(s,d);if(!p)continue;let x=p.name.replace(/\[0\]$/,""),F=t.getUniformLocation(s,p.name);i[x]=F,l[x]=bd(t,p.type,p.size,F)}let f={},u=t.getProgramParameter(s,t.ACTIVE_ATTRIBUTES);for(let d=0;d<u;d++){let p=t.getActiveAttrib(s,d);p&&(f[p.name]=t.getAttribLocation(s,p.name))}return{program:s,loc:i,attr:f,use(){t.useProgram(s)},set(d){for(let p in d){let x=l[p];x&&x(d[p])}}}}function mc(t,e){dc.set(t,e||"")}function lc(t,e,n,a){let r=t.createShader(e),o=dc.get(t);if(o){let s=/^\s*#version[^\n]*\n/.exec(n);s&&(n=s[0]+o+(o.endsWith(`
`)?"":`
`)+n.slice(s[0].length))}if(t.shaderSource(r,n),t.compileShader(r),!t.getShaderParameter(r,t.COMPILE_STATUS)){let s=t.getShaderInfoLog(r)||"",i=n.split(`
`).map((l,c)=>String(c+1).padStart(4)+": "+l).join(`
`);throw t.deleteShader(r),new Error(`[gl] compile failed for ${a}:
${s}
${i}`)}return r}function bd(t,e,n,a){let r=n>1;switch(e){case t.FLOAT:return r?o=>t.uniform1fv(a,o):o=>t.uniform1f(a,o);case t.FLOAT_VEC2:return o=>t.uniform2fv(a,o);case t.FLOAT_VEC3:return o=>t.uniform3fv(a,o);case t.FLOAT_VEC4:return o=>t.uniform4fv(a,o);case t.INT:case t.BOOL:return r?o=>t.uniform1iv(a,o):o=>t.uniform1i(a,o);case t.INT_VEC2:case t.BOOL_VEC2:return o=>t.uniform2iv(a,o);case t.INT_VEC3:case t.BOOL_VEC3:return o=>t.uniform3iv(a,o);case t.INT_VEC4:case t.BOOL_VEC4:return o=>t.uniform4iv(a,o);case t.FLOAT_MAT2:return o=>t.uniformMatrix2fv(a,!1,o);case t.FLOAT_MAT3:return o=>t.uniformMatrix3fv(a,!1,o);case t.FLOAT_MAT4:return o=>t.uniformMatrix4fv(a,!1,o);case t.SAMPLER_2D:case t.SAMPLER_3D:case t.SAMPLER_2D_ARRAY:case t.INT_SAMPLER_2D:case t.UNSIGNED_INT_SAMPLER_2D:{let o=e===t.SAMPLER_3D?t.TEXTURE_3D:e===t.SAMPLER_2D_ARRAY?t.TEXTURE_2D_ARRAY:t.TEXTURE_2D;return s=>{if(typeof s=="number"){t.uniform1i(a,s);return}t.activeTexture(t.TEXTURE0+s.unit),t.bindTexture(s.target||o,s.tex),t.uniform1i(a,s.unit)}}default:return()=>{throw new Error("[gl] unsupported uniform type 0x"+e.toString(16))}}}function nn(t,e){let n=t.createTexture(),a=e.depth?t.TEXTURE_3D:t.TEXTURE_2D,r=e.internalFormat??t.RGBA8,o=e.format??t.RGBA,s=e.type??t.UNSIGNED_BYTE,i=e.filter??t.NEAREST,l=e.wrap??t.CLAMP_TO_EDGE;return t.bindTexture(a,n),e.depth?(t.texImage3D(a,0,r,e.width,e.height,e.depth,0,o,s,e.data??null),t.texParameteri(a,t.TEXTURE_WRAP_R,l)):t.texImage2D(a,0,r,e.width,e.height,0,o,s,e.data??null),t.texParameteri(a,t.TEXTURE_MIN_FILTER,i),t.texParameteri(a,t.TEXTURE_MAG_FILTER,i),t.texParameteri(a,t.TEXTURE_WRAP_S,l),t.texParameteri(a,t.TEXTURE_WRAP_T,l),uc(t,n,e.width*e.height*(e.depth||1)*wd(t,r),`${e.width}x${e.height}${e.depth?"x"+e.depth:""} ${gd(t,r)}`),n}function _e(t,e){let n=e.attachments??[{}],a=t.createFramebuffer();t.bindFramebuffer(t.FRAMEBUFFER,a);let r=n.map((l,c)=>{let f=nn(t,{width:e.width,height:e.height,...l});return t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+c,t.TEXTURE_2D,f,0),f}),o=null;e.depth&&(o=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,o),t.renderbufferStorage(t.RENDERBUFFER,t.DEPTH_COMPONENT24,e.width,e.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.RENDERBUFFER,o),o&&uc(t,o,e.width*e.height*4,`${e.width}x${e.height} depth`));let s=t.checkFramebufferStatus(t.FRAMEBUFFER);if(s!==t.FRAMEBUFFER_COMPLETE)throw new Error("[gl] framebuffer incomplete: 0x"+s.toString(16));t.bindFramebuffer(t.FRAMEBUFFER,null);let i=r.map((l,c)=>t.COLOR_ATTACHMENT0+c);return{fbo:a,tex:r,depth:o,width:e.width,height:e.height,bind(){t.bindFramebuffer(t.FRAMEBUFFER,a),t.viewport(0,0,e.width,e.height),t.drawBuffers(i)},dispose(){t.deleteFramebuffer(a),r.forEach(l=>t.deleteTexture(l)),o&&t.deleteRenderbuffer(o)}}}function Be(t){t.bindVertexArray(null),t.drawArrays(t.TRIANGLES,0,3)}function Er(t,e){return e.floatTargets?{internalFormat:t.RGBA16F,format:t.RGBA,type:t.HALF_FLOAT}:{internalFormat:t.RGBA8,format:t.RGBA,type:t.UNSIGNED_BYTE}}function pc(t,e){let a=e.timerExt,r={},o=[],s=[],i=[],l=null;return{results:r,get pendingCount(){return s.length},get poolSize(){return o.length},begin(c){if(!a||l||s.length>=64)return;let f=o.length?o.pop():t.createQuery();if(!f)return;t.beginQuery(a.TIME_ELAPSED_EXT,f),l=f;let u=i.length?i.pop():{name:"",q:null};u.name=c,u.q=f,s.push(u)},end(){!a||!l||(t.endQuery(a.TIME_ELAPSED_EXT),l=null)},poll(){if(!a||s.length===0)return r;let c=t.getParameter(a.GPU_DISJOINT_EXT),f=0;for(let u=0;u<s.length;u++){let d=s[u],p=d.q;p!==l&&t.getQueryParameter(p,t.QUERY_RESULT_AVAILABLE)?(c||(r[d.name]=t.getQueryParameter(p,t.QUERY_RESULT)/1e6),o.push(p),d.q=null,i.push(d)):s[f++]=d}return s.length=f,r},dispose(){l&&(t.endQuery(a.TIME_ELAPSED_EXT),l=null);for(let c of s)c.q&&t.deleteQuery(c.q);for(let c of o)t.deleteQuery(c);s.length=0,o.length=0,i.length=0}}}var Gi,Ve,dc,Hn=Qe(()=>{Gi=new WeakMap;Ve=`#version 300 es
precision highp float;
out vec2 v_uv;
void main() {
  vec2 p = vec2(float((gl_VertexID << 1) & 2), float(gl_VertexID & 2));
  v_uv = p;
  gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0);
}`;dc=new WeakMap});function Ca(t){if(typeof t=="number"){if(!(t>=0&&t<32))throw new RangeError(`materialId: id ${t} is outside 0..31`);return t|0}if(!t)return 0;let e=Wi(t.receive,1,2),n=Wi(t.gloss,0,1),a=Wi(t.transl,0,1),r=Wi(t.reflect,0,1),o=e+n*64+a*64*32+r*64*32*32+(t.unlit?2048*32*32:0),s=xc.get(o);if(s!==void 0)return s;if(Co>=32)throw new RangeError("materialId: more than 32 distinct materials (light props are held in 1/16 steps: merge the ones that differ by less)");let i=Co++,l=i*8;return ta[l]=e/Da,ta[l+1]=n/Da,ta[l+2]=a/Da,ta[l+3]=r/Da,ta[l+4]=t.unlit?1:0,xc.set(o,i),Mc++,i}function wc(){for(let t=1;t<Co;t++)if(ta[t*8+4]>.5)return!0;return!1}function ml(t=new Uint8Array(256)){for(let e=0;e<32;e++){let n=e*8,a=ta,r=e<Co;t[e*4]=Math.round((r?a[n]:1)*112),t[e*4+1]=Math.round(a[n+1]*255),t[e*4+2]=Math.round(a[n+2]*255),t[e*4+3]=Math.round(a[n+3]*255);let o=(32+e)*4;t[o]=a[n+4]>.5?255:0,t[o+1]=0,t[o+2]=0,t[o+3]=0}return t}var yc,ta,Da,xc,Co,Mc,Wi,Hi,dl,ea=Qe(()=>{yc=2.2767857142857144,ta=new Float32Array(256);ta[0]=1;Da=16,xc=new Map([[Da,0]]),Co=1,Mc=1,Wi=(t,e,n)=>{let a=t==null?e:+t;return Math.max(0,Math.min(n*Da,Math.round((a===a?a:e)*Da)))};Hi=()=>Co,dl=()=>Mc});function Uo(t=Po,e={}){let n=[];for(let M of Object.keys(t)){let y=t[M];if(!y||typeof y.z!="number"||!(y.z>0&&y.z<=1))throw new Error(`depth band ${M}: z must be in (0, 1]`);n.push({name:M,z:y.z,parallax:typeof y.parallax=="number"?y.parallax:1})}for(let M of _d)if(!n.some(y=>y.name===M))throw new Error(`depth model needs a ${M} band`);n.sort((M,y)=>M.z-y.z);let a={},r={};for(let M of n)a[M.name]=M.z,r[M.name]=M.parallax;let o=a.WALL,s=a.FRONT,i=n.filter(M=>M.z>o&&M.parallax!==1&&M.z<.97),l=n.filter(M=>M.z>=.97),c=i.length?i[i.length-1].z:o,f=(M,y)=>(M+y)/2,u=e.bgStart??(i.length?f(o,i[0].z):f(o,1)),d=i.length>1?f(i[0].z,i[1].z):2,p=i.length>2?f(i[1].z,i[2].z):2,x=[];for(let M=0;M<n.length;M++){let y=n[M],E=n[M+1];if(!E){x.push([1/0,y.parallax]);break}E.parallax!==y.parallax&&x.push([f(y.z,E.z),y.parallax])}let F=M=>{for(let[y,E]of x)if(M<y)return E;return x[x.length-1][1]},_=Sn(x[x.length-1][1]);for(let M=x.length-2;M>=0;M--)_=`(z) < ${Sn(x[M][0])} ? ${Sn(x[M][1])} : ${_}`;let g={playMin:e.playMin??s-.05,playMax:e.playMax??o,behind:e.behind??o+.02,frameZ:e.frameZ??.18,fullFg:e.fullFg??s-.02,skyZ:e.skyZ??.97,airZ:e.airZ??.5,tol:e.tol??.045},S=Math.round(a.HERO*255),m=Math.round(a.ACTOR*255),h=[`#define Z_FRONT ${Sn(s)}`,`#define Z_WALL ${Sn(o)}`,`#define Z_FAR ${Sn(c)}`,`#define Z_SURFACE ${Sn(a.SURFACE)}`,`#define PLAY_Z_MIN ${Sn(g.playMin)}`,`#define PLAY_Z_MAX ${Sn(g.playMax)}`,`#define Z_BEHIND ${Sn(g.behind)}`,`#define Z_FRAME ${Sn(g.frameZ)}`,`#define Z_FULL_FG ${Sn(g.fullFg)}`,`#define Z_BG_START ${Sn(u)}`,`#define Z_BG_SPLIT1 ${Sn(d)}`,`#define Z_BG_SPLIT2 ${Sn(p)}`,`#define Z_AIR ${Sn(g.airZ)}`,`#define CLS_TOL ${Sn(g.tol)}`,`#define ZB_ACTOR_MIN ${Sn(S-1)}`,`#define ZB_ACTOR_MAX ${Sn(m+1)}`,`#define ZB_HERO_MAX ${Sn(S+1.5)}`,`#define PARALLAX_OF(z) (${_})`].join(`
`)+`
`;return Object.freeze({Z:Object.freeze(a),PARALLAX:Object.freeze(r),bands:Object.freeze(n),...g,bgStart:u,bgSplit1:d,bgSplit2:p,far:c,zToByte:hn,byteToZ:vd,parallaxOf:F,glsl:h,parallaxGlsl:_})}var Po,_d,Sn,na,hn,vd,pn,jn,I2,O2,N2,cn=Qe(()=>{Po=Object.freeze({NEAR:{z:.06,parallax:1.25},FORE:{z:.14,parallax:1.1},FRONT:{z:.3},HERO:{z:.36},ACTOR:{z:.38},SURFACE:{z:.42},PROP:{z:.46},WALL:{z:.56},BG1:{z:.68,parallax:.75},BG2:{z:.8,parallax:.5},BG3:{z:.92,parallax:.25},SKY:{z:1,parallax:.05}}),_d=["FRONT","HERO","ACTOR","SURFACE","WALL"],Sn=t=>Number.isInteger(t)?t.toFixed(1):String(t),na=.97,hn=t=>Math.max(1,Math.min(255,Math.round(t*255))),vd=t=>t/255;pn=Uo(),jn=pn.Z,I2=pn.PARALLAX,O2=pn.playMin,N2=pn.playMax});var Rn,Vi,zr,Ma,Yi,Ki,ra,Zi,Fr=Qe(()=>{Rn=`#version 300 es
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
`,Ma=`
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
`});function Xn(t){let e={...t},n=0;t.z!==void 0&&(n|=io,e._zb=hn(t.z)),t.occ!==void 0&&(n|=$o,e._occ=lo(t.occ)),t.emis!==void 0&&(n|=Go,e._emis=lo(t.emis)),t.shade!==void 0&&(n|=Wo,e._shade=t.shade==="round"?1:t.shade==="bevel"?2:0),t.outline!==void 0&&(n|=Ho,e._outline=t.outline===null||t.outline===!1||t.outline<0?-1:t.outline|0);let a=zd(t);return a!==-2&&(n|=Vo,e._egi=a),t.mat!==void 0&&(n|=Yo,e._mat=Ca(t.mat)),e._m=n,Object.freeze(e)}var kd,rs,Bo,ro,jo,Ad,Ml,wa,so,or,lo,Td,Sd,ao,Xo,pr,qo,es,aa,xr,oa,ns,ia,oo,ga,Tc,Ed,zd,io,$o,Go,Wo,Ho,Vo,Yo,wl,co,as,Vn=Qe(()=>{ea();Hn();cn();Ac();kd=hn(jn.ACTOR),rs=12,Bo=rs*4,ro=64<<16,jo=8388608,Ad=16<<24,Ml=32<<24,wa=.75,so=6,or=(t,e)=>t>>16&255|t&65280|(t&255)<<16|e<<24,lo=t=>t===!0?255:t<0?0:t>255?255:t|0,Td=t=>{let e=t.z;return e!==void 0?hn(e):-1},Sd=t=>{let e=t.emis;return e!==void 0?lo(e):-1},ao=new Float64Array(2),Xo=0,pr=1,qo=2,es=3,aa=4,xr=5,oa=6,ns=7,ia=8,oo=9,ga=10,Tc=14,Ed=t=>1+Math.round((t<0?0:t>255?255:t)*Tc/255),zd=t=>t.emisGI!==void 0?t.emisGI===null||t.emisGI===!1||t.emisGI<0?-1:t.emisGI>255?255:t.emisGI|0:t.noGI!==void 0?t.noGI?0:-1:-2,io=1,$o=2,Go=4,Wo=8,Ho=16,Vo=32,Yo=64;wl=class{constructor(e){this._m=0,this._zb=0,this._occ=0,this._emis=0,this._shade=0,this._outline=-1,this._egi=-1,this._mat=0,this._v=new Float64Array(3),this._sh="flat",this._ol=null,this._eg=null,e&&(e.z!==void 0&&(this.z=e.z),e.occ!==void 0&&(this.occ=e.occ),e.emis!==void 0&&(this.emis=e.emis),e.shade!==void 0&&(this.shade=e.shade),e.outline!==void 0&&(this.outline=e.outline),e.mat!==void 0&&(this.mat=e.mat),e.emisGI!==void 0?this.emisGI=e.emisGI:e.noGI!==void 0&&(this.noGI=e.noGI))}get z(){return this._m&io?this._v[0]:void 0}set z(e){if(e===void 0){this._m&=~io;return}this._m|=io,this._v[0]=e,this._zb=hn(e)}get zb(){return this._zb}set zb(e){this._m|=io,this._zb=e|0,this._v[0]=(e|0)/255}get mat(){return this._m&Yo?this._mat:void 0}set mat(e){if(e===void 0){this._m&=~Yo;return}this._m|=Yo,this._mat=Ca(e)}get occ(){return this._m&$o?this._v[1]:void 0}set occ(e){if(e===void 0){this._m&=~$o;return}this._m|=$o,this._v[1]=e===!0?255:+e,this._occ=lo(e)}get emis(){return this._m&Go?this._v[2]:void 0}set emis(e){if(e===void 0){this._m&=~Go;return}this._m|=Go,this._v[2]=e===!0?255:+e,this._emis=lo(e)}get shade(){return this._m&Wo?this._sh:void 0}set shade(e){if(e===void 0){this._m&=~Wo;return}this._m|=Wo,this._sh=e,this._shade=e==="round"?1:e==="bevel"?2:0}get outline(){return this._m&Ho?this._ol:void 0}set outline(e){if(e===void 0){this._m&=~Ho;return}this._m|=Ho,this._ol=e,this._outline=e===null||e===!1||e<0?-1:e|0}get emisGI(){return this._m&Vo?this._eg:void 0}set emisGI(e){if(e===void 0){this._m&=~Vo;return}this._m|=Vo,this._eg=e,this._egi=e===null||e===!1||e<0?-1:e>255?255:e|0}get noGI(){}set noGI(e){e!==void 0&&(this.emisGI=e?0:null)}},co=t=>new wl(t),as=class{constructor(e=4096){this._cap=e,this._defZB=kd,this._buf=new ArrayBuffer(e*Bo),this._f=new Float32Array(this._buf),this._u=new Uint32Array(this._buf),this.count=0,this.lastCount=0,this._scratch=new Float32Array(256),this._sx=new Float32Array(128),this._sy=new Float32Array(128),this._sw=new Float64Array(128),this._lb=new Float64Array(so*64),this.hasEmissive=!1,this._uploaded=0,this._s=new Int32Array(12),this._s[aa]=-1,this._s[ia]=-1,this.resetStyle(),this._gl=null,this._prog=null,this._vao=null,this._vbo=null}get defaultZ(){return this._defZB/255}set defaultZ(e){this._defZB=hn(e)}resetStyle(){return this._s[Xo]=this._defZB,this._s[ns]=0,this._s[qo]=0,this._s[es]=0,this._s[aa]=-1,this._s[ia]=-1,this._s[oo]=0,this._restyle(),this}style(e){let n=e._m;if(n!==void 0){let f=e;return n&io&&(this._s[Xo]=f._zb),n&$o&&(this._s[ns]=f._occ),n&Go&&(this._s[qo]=f._emis),n&Wo&&(this._s[es]=f._shade),n&Ho&&(this._s[aa]=f._outline),n&Vo&&(this._s[ia]=f._egi),n&Yo&&(this._s[oo]=f._mat),this._restyle(),this}let a=e,r=this._s,o=a.occ,s=a.shade,i=a.outline,l=a.emisGI;if("z"in a){let f=Td(a);f>=0&&(r[Xo]=f)}if(o!==void 0&&(r[ns]=lo(o)),"emis"in a){let f=Sd(a);f>=0&&(r[qo]=f)}if(s!==void 0&&(r[es]=s==="round"?1:s==="bevel"?2:0),i!==void 0&&(r[aa]=i===null||i===!1||i<0?-1:i),l!==void 0)r[ia]=l===null||l===!1||l<0?-1:l>255?255:l|0;else{let f=a.noGI;f!==void 0&&(r[ia]=f?0:-1)}let c=a.mat;return c!==void 0&&(r[oo]=Ca(c)),this._restyle(),this}styleZ(e,n){return this.style(e),this._s[Xo]=n|0,this._restyle(),this}_restyle(){this._s[pr]=this._s[ia]>=0?Ed(this._s[ia]):this._s[ns],this._s[xr]=(this._s[Xo]|this._s[qo]<<8|this._s[es]<<20|(this._s[aa]>=0?ro:0))>>>0,this._s[ga]=this._s[oo]<<24,this._s[oa]=this._s[aa]>=0?or(this._s[aa],this._s[oo]>0?this._s[oo]:255):this._s[ga]}_next(){return this.count===this._cap&&this._grow(),(this._s[ia]<0?this._s[qo]!==0:this._s[ia]>0)&&(this.hasEmissive=!0),this.count++*rs}_grow(){let e=this._cap*2,n=new ArrayBuffer(e*Bo);new Uint32Array(n).set(this._u),this._buf=n,this._f=new Float32Array(n),this._u=new Uint32Array(n),this._cap=e}hash(){let e=this._u,n=this.count*rs,a=2166136261^this.count,r=0;for(let o=0;o<n;o++){let s=e[o];a=Math.imul(a^s,16777619),r=r+Math.imul(s^o,2654435761)|0}return(a^r>>>7^Math.imul(r,2246822507))&1073741823}clear(){return this.count=0,this.hasEmissive=!1,this}rect(e,n,a,r,o,s=0){if(a<0&&(e+=a,a=-a),r<0&&(n+=r,r=-r),a===0||r===0)return this;let i=this._next(),l=this._f,c=this._u;return s===0?(l[i]=e,l[i+1]=n,l[i+2]=e+a,l[i+3]=n+r,l[i+4]=0,l[i+5]=0,l[i+6]=0,l[i+7]=0,c[i+9]=(this._s[xr]|pl<<16)>>>0):(l[i]=e+a*.5,l[i+1]=n+r*.5,l[i+2]=a*.5,l[i+3]=r*.5,l[i+4]=Math.cos(s),l[i+5]=Math.sin(s),l[i+6]=0,l[i+7]=0,c[i+9]=(this._s[xr]|gc<<16)>>>0),c[i+8]=or(o,this._s[pr]),c[i+10]=this._s[oa],l[i+11]=(a<r?a:r)*.5,this}pixel(e,n,a){let r=this._next(),o=this._f,s=this._u;return e=Math.floor(e),n=Math.floor(n),o[r]=e,o[r+1]=n,o[r+2]=e+1,o[r+3]=n+1,o[r+4]=0,o[r+5]=0,o[r+6]=0,o[r+7]=0,s[r+8]=or(a,this._s[pr]),s[r+9]=(this._s[xr]&~ro|pl<<16)>>>0,s[r+10]=this._s[ga],o[r+11]=.5,this}line(e,n,a,r,o,s){if(!(o>=0&&o<=4096))throw new RangeError(`r.batch.line(x0, y0, x1, y1, width, color): width ${o} is not a px width (PixelBuf.line takes color, width; r.batch.line takes width, color)`);return o>=1.5?this.capsule(e,n,a,r,o*.5,o*.5,s):(this._thin(e,n,a,r,or(s,this._s[pr]),this._s[xr]),this)}_thin(e,n,a,r,o,s){let i=a-e,l=r-n,c=0;if(Math.abs(i)>=Math.abs(l)?i<0:l<0){let p=e;e=a,a=p,p=n,n=r,r=p,c=Ml}let f=this._next(),u=this._f,d=this._u;u[f]=e,u[f+1]=n,u[f+2]=a,u[f+3]=r,u[f+4]=0,u[f+5]=0,u[f+6]=0,u[f+7]=0,d[f+8]=o,d[f+9]=(s&~(ro|jo)|Qi<<16|c)>>>0,d[f+10]=this._s[ga],u[f+11]=.5}capsule(e,n,a,r,o,s,i){return this._capsule(e,n,a,r,o,s,or(i,this._s[pr]),this._s[xr],this._s[oa],0,!0),this}_capsule(e,n,a,r,o,s,i,l,c,f,u){o<0&&(o=0),s<0&&(s=0);let d=o>s?o:s;if(d<wa){u&&this._thin(e,n,a,r,i,(l|f)>>>0);return}let p=a-e,x=r-n,F=o-s;if(p*p+x*x<=F*F+1e-6){o>=s?this._circle(e,n,o,i,l,c):this._circle(a,r,s,i,l,c);return}let _=this._next(),g=this._f,S=this._u;g[_]=e,g[_+1]=n,g[_+2]=a,g[_+3]=r,g[_+4]=o,g[_+5]=s,g[_+6]=0,g[_+7]=0,S[_+8]=i,S[_+9]=(l|Ji<<16|f|(u&&(o<wa||s<wa)?jo:0))>>>0,S[_+10]=c,g[_+11]=d}circle(e,n,a,r){return a<wa?this.pixel(e,n,r):(this._circle(e,n,a,or(r,this._s[pr]),this._s[xr],this._s[oa]),this)}_circle(e,n,a,r,o,s){let i=this._next(),l=this._f,c=this._u;l[i]=e,l[i+1]=n,l[i+2]=a,l[i+3]=0,l[i+4]=0,l[i+5]=0,l[i+6]=0,l[i+7]=0,c[i+8]=r,c[i+9]=(o|ts<<16)>>>0,c[i+10]=s,l[i+11]=a}ellipse(e,n,a,r,o,s){a<.5&&(a=.5),r<.5&&(r=.5);let i=this._next(),l=this._f,c=this._u;return l[i]=e,l[i+1]=n,l[i+2]=a,l[i+3]=r,l[i+4]=o?Math.cos(o):1,l[i+5]=o?Math.sin(o):0,l[i+6]=0,l[i+7]=0,c[i+8]=or(s,this._s[pr]),c[i+9]=(this._s[xr]|bc<<16)>>>0,c[i+10]=this._s[oa],l[i+11]=a<r?a:r,this}tri(e,n,a,r,o,s,i){let l=(a-e)*(s-n)-(o-e)*(r-n);if(l===0)return this;let c=a-e,f=r-n,u=o-a,d=s-r,p=e-o,x=n-s,F=Math.sqrt(c*c+f*f)+Math.sqrt(u*u+d*d)+Math.sqrt(p*p+x*x),_=or(i,this._s[pr]);return ao[1]=Math.abs(l)/F,l>0?this._poly3(e,n,a,r,o,s,_,7):this._poly3(e,n,o,s,a,r,_,7),this}quad(e,n,a,r,o,s,i,l,c){let f=e*r-a*n+(a*s-o*r)+(o*l-i*s)+(i*n-e*l);if(f===0)return this;let u=a-e,d=r-n,p=o-a,x=s-r,F=i-o,_=l-s,g=e-i,S=n-l,m=Math.sqrt(u*u+d*d)+Math.sqrt(p*p+x*x)+Math.sqrt(F*F+_*_)+Math.sqrt(g*g+S*S),h=or(c,this._s[pr]);return ao[1]=Math.abs(f)/m,f>0?this._poly4(e,n,a,r,o,s,i,l,h,15):this._poly4(e,n,i,l,o,s,a,r,h,15),this}_poly3(e,n,a,r,o,s,i,l){let c=this._next(),f=this._f,u=this._u;f[c]=e,f[c+1]=n,f[c+2]=a,f[c+3]=r,f[c+4]=o,f[c+5]=s,f[c+6]=o,f[c+7]=s,u[c+8]=i,u[c+9]=(this._s[xr]|yl<<16|l<<24)>>>0,u[c+10]=this._s[oa],f[c+11]=ao[1]}_poly4(e,n,a,r,o,s,i,l,c,f){let u=this._next(),d=this._f,p=this._u;d[u]=e,d[u+1]=n,d[u+2]=a,d[u+3]=r,d[u+4]=o,d[u+5]=s,d[u+6]=i,d[u+7]=l,p[u+8]=c,p[u+9]=(this._s[xr]|xl<<16|f<<24)>>>0,p[u+10]=this._s[oa],d[u+11]=ao[1]}_load(e){let n=e.length;if(n===0)return 0;if(ArrayBuffer.isView(e))return this._scratch.length<n&&(this._scratch=new Float32Array(n*2)),this._scratch.set(e),n>>1;let a=e[0];if(typeof a=="number")return this._scratch.length<n&&(this._scratch=new Float32Array(n*2)),this._scratch.set(e),n>>1;let r=n;this._scratch.length<r*2&&(this._scratch=new Float32Array(r*4));let o=this._scratch;if(a.length!==void 0)for(let s=0;s<r;s++){let i=e[s];o[s*2]=i[0],o[s*2+1]=i[1]}else for(let s=0;s<r;s++){let i=e[s];o[s*2]=i.x,o[s*2+1]=i.y}return r}poly(e,n){let a=this._load(e);if(a<3)return this;let r=this._scratch,o=0,s=0;for(let d=0,p=a-1;d<a;p=d++){o+=r[p*2]*r[d*2+1]-r[d*2]*r[p*2+1];let x=r[d*2]-r[p*2],F=r[d*2+1]-r[p*2+1];s+=Math.sqrt(x*x+F*F)}if(o===0)return this;let i=or(n,this._s[pr]),l=Math.abs(o)/s;if(o<0)for(let d=0,p=a-1;d<p;d++,p--){let x=r[d*2];r[d*2]=r[p*2],r[p*2]=x,x=r[d*2+1],r[d*2+1]=r[p*2+1],r[p*2+1]=x}let c=this._s[xr],f=this._s[oa],u=1;for(;u+2<a;){let d=6|(u===1?1:0)|(u+2===a-1?8:0),p=u*2,x=this._next(),F=this._f,_=this._u;F[x]=r[0],F[x+1]=r[1],F[x+2]=r[p],F[x+3]=r[p+1],F[x+4]=r[p+2],F[x+5]=r[p+3],F[x+6]=r[p+4],F[x+7]=r[p+5],_[x+8]=i,_[x+9]=(c|xl<<16|d<<24)>>>0,_[x+10]=f,F[x+11]=l,u+=2}if(u+1<a){let d=u*2,p=this._next(),x=this._f,F=this._u;x[p]=r[0],x[p+1]=r[1],x[p+2]=r[d],x[p+3]=r[d+1],x[p+4]=r[d+2],x[p+5]=r[d+3],x[p+6]=r[d+2],x[p+7]=r[d+3],F[p+8]=i,F[p+9]=(c|yl<<16|(6|(u===1?1:0))<<24)>>>0,F[p+10]=f,x[p+11]=l}return this}strip(e,n,a){let r=this._load(e);if(r<2)return this;this._sx.length<r&&(this._sx=new Float32Array(r*2),this._sy=new Float32Array(r*2));let o=this._scratch,s=this._sx,i=this._sy;for(let f=0;f<r;f++)s[f]=o[f*2],i[f]=o[f*2+1];if(typeof n=="number")return this.polyline(s,i,r,n,a);let l=typeof n=="function"?r:n.length;this._sw.length<(l>r?l:r)&&(this._sw=new Float64Array((l>r?l:r)*2));let c=this._sw;if(typeof n=="function"){let f=1/(r-1);c[0]=n(0);for(let u=1;u<r;u++)c[u]=n(u*f)}else c.set(n);return this.polyline(s,i,r,c,a)}polyline(e,n,a,r,o,s=0){if(a<2)return this;if(!ArrayBuffer.isView(e)||!ArrayBuffer.isView(n)){let u=e.length>n.length?e.length:n.length;this._sx.length<u&&(this._sx=new Float32Array(u*2),this._sy=new Float32Array(u*2)),this._sx.set(e),this._sy.set(n),e=this._sx,n=this._sy}if(typeof r!="number"&&!ArrayBuffer.isView(r)){let u=r.length;this._sw.length<u&&(this._sw=new Float64Array(u*2)),this._sw.set(r),r=this._sw}let i=or(o,this._s[pr]),l=(this._s[xr]&~ro)>>>0,c=a>2?Ad:0,f=typeof r=="number"?null:r;return ao[0]=typeof r=="number"?r:0,this._s[aa]>=0?(this._chainXY(e,n,a,s,f,or(this._s[aa],this._s[pr]),(l&-65281)>>>0,c,0,!0),this._chainXY(e,n,a,s,f,i,l,c,1,!1)):this._chainXY(e,n,a,s,f,i,l,c,0,!0),this}_chainXY(e,n,a,r,o,s,i,l,c,f){let u=((i|l)&~(ro|jo))>>>0,d=ao[0]*.5-c,p=Math.max(0,o!==null?o[r]*.5-c:d);for(let x=0;x+1<a;x++){let F=r+x,_=Math.max(0,o!==null?o[F+1]*.5-c:d),g=e[F],S=n[F],m=e[F+1],h=n[F+1],M=p>_?p:_,y=m-g,E=h-S,B=p-_;if(M<wa){if(f){let b=0;if(Math.abs(y)>=Math.abs(E)?y<0:E<0){let P=g;g=m,m=P,P=S,S=h,h=P,b=Ml}let V=this._next(),j=this._f,I=this._u;j[V]=g,j[V+1]=S,j[V+2]=m,j[V+3]=h,j[V+4]=0,j[V+5]=0,j[V+6]=0,j[V+7]=0,I[V+8]=s,I[V+9]=(u|Qi<<16|b)>>>0,I[V+10]=this._s[ga],j[V+11]=.5}}else if(y*y+E*E<=B*B+1e-6){let b=this._next(),V=this._f,j=this._u;V[b]=p>=_?g:m,V[b+1]=p>=_?S:h,V[b+2]=M,V[b+3]=0,V[b+4]=0,V[b+5]=0,V[b+6]=0,V[b+7]=0,j[b+8]=s,j[b+9]=(i|ts<<16)>>>0,j[b+10]=this._s[ga],V[b+11]=M}else{let b=this._next(),V=this._f,j=this._u;V[b]=g,V[b+1]=S,V[b+2]=m,V[b+3]=h,V[b+4]=p,V[b+5]=_,V[b+6]=0,V[b+7]=0,j[b+8]=s,j[b+9]=(i|Ji<<16|l|(f&&(p<wa||_<wa)?jo:0))>>>0,j[b+10]=this._s[ga],V[b+11]=M}p=_}}lines(e,n,a=-1,r=0){if(!ArrayBuffer.isView(e)){let u=e.length;this._lb.length<u&&(this._lb=new Float64Array(u*2)),this._lb.set(e),e=this._lb}let o=this._s[pr],s=this._s[xr],i=this._s[oa],l=(s&~(ro|jo))>>>0,c=a>=0,f=c?or(a|0,o):0;for(let u=0;u<n;u++){let d=(r+u)*so,p=e[d],x=e[d+1],F=e[d+2],_=e[d+3],g=e[d+4]*.5,S=c?f:or(e[d+5]|0,o),m=F-p,h=_-x;if(g<wa){let M=0;if(Math.abs(m)>=Math.abs(h)?m<0:h<0){let b=p;p=F,F=b,b=x,x=_,_=b,M=Ml}let y=this._next(),E=this._f,B=this._u;E[y]=p,E[y+1]=x,E[y+2]=F,E[y+3]=_,E[y+4]=0,E[y+5]=0,E[y+6]=0,E[y+7]=0,B[y+8]=S,B[y+9]=(l|Qi<<16|M)>>>0,B[y+10]=this._s[ga],E[y+11]=.5}else if(m*m+h*h<=1e-6){let M=this._next(),y=this._f,E=this._u;y[M]=p,y[M+1]=x,y[M+2]=g,y[M+3]=0,y[M+4]=0,y[M+5]=0,y[M+6]=0,y[M+7]=0,E[M+8]=S,E[M+9]=(s|ts<<16)>>>0,E[M+10]=i,y[M+11]=g}else{let M=this._next(),y=this._f,E=this._u;y[M]=p,y[M+1]=x,y[M+2]=F,y[M+3]=_,y[M+4]=g,y[M+5]=g,y[M+6]=0,y[M+7]=0,E[M+8]=S,E[M+9]=(s|Ji<<16)>>>0,E[M+10]=i,y[M+11]=g}}return this}init(e){this._gl=e,this._prog=De(e,vc,kc,"batch"),this._vao=e.createVertexArray(),this._vbo=e.createBuffer(),e.bindVertexArray(this._vao),e.bindBuffer(e.ARRAY_BUFFER,this._vbo);let n=(a,r,o,s,i,l=!1)=>{e.enableVertexAttribArray(a),l?e.vertexAttribIPointer(a,r,o,Bo,i):e.vertexAttribPointer(a,r,o,s,Bo,i),e.vertexAttribDivisor(a,1)};n(0,4,e.FLOAT,!1,0),n(1,4,e.FLOAT,!1,16),n(2,4,e.UNSIGNED_BYTE,!0,32),n(3,4,e.UNSIGNED_BYTE,!1,36,!0),n(4,4,e.UNSIGNED_BYTE,!0,40),n(5,1,e.FLOAT,!1,44),e.bindVertexArray(null),e.bindBuffer(e.ARRAY_BUFFER,null)}flush(e,n,a,r){let o=this._gl,s=this.count;return this.lastCount=s,!o||!this._prog||s===0?0:(o.bindVertexArray(this._vao),o.bindBuffer(o.ARRAY_BUFFER,this._vbo),o.bufferData(o.ARRAY_BUFFER,this._cap*Bo,o.STREAM_DRAW),o.bufferSubData(o.ARRAY_BUFFER,0,this._u,0,s*rs),o.useProgram(this._prog.program),o.uniform2f(this._prog.loc.u_origin,e,n),o.uniform2f(this._prog.loc.u_bufSize,a,r),o.drawArraysInstanced(o.TRIANGLE_STRIP,0,4,s),o.bindVertexArray(null),this._uploaded=s,s)}redraw(e,n,a,r){let o=this._gl,s=this._uploaded<this.count?this._uploaded:this.count;return!o||!this._prog||s===0?0:(o.bindVertexArray(this._vao),o.useProgram(this._prog.program),o.uniform2f(this._prog.loc.u_origin,e,n),o.uniform2f(this._prog.loc.u_bufSize,a,r),o.drawArraysInstanced(o.TRIANGLE_STRIP,0,4,s),o.bindVertexArray(null),s)}dispose(){let e=this._gl;e&&(this._prog&&e.deleteProgram(this._prog.program),this._vao&&e.deleteVertexArray(this._vao),this._vbo&&e.deleteBuffer(this._vbo),this._prog=null,this._vao=null,this._vbo=null,this._gl=null)}}});function Ec(t,e){gl.set(t,e),Ko.delete(t),fo.delete(t)}function Fd(t){return[sa(t>>16&255),sa(t>>8&255),sa(t&255)]}function zc(t,e,n){let a=Math.cbrt(.4122214708*t+.5363325363*e+.0514459929*n),r=Math.cbrt(.2119034982*t+.6806995451*e+.1073969566*n),o=Math.cbrt(.0883024619*t+.2817188376*e+.6299787005*n);la[0]=.2104542553*a+.793617785*r-.0040720468*o,la[1]=1.9779984951*a-2.428592205*r+.4505937099*o,la[2]=.0259040371*a+.7827717662*r-.808675766*o}function Fc(t,e={}){let n=typeof performance<"u"?()=>performance.now():()=>0,a=e.size??64,r=e.maxDitherDist??.25,o=e.deadZone??.08,s=e.chromaWeight??4,i=Math.min(256,t.length);if(i<1)throw new Error("[palette] empty palette");let l=n(),c=new Uint8Array(256*4),f=new Float64Array(i*3);for(let P=0;P<i;P++){let z=t[P],G=z>>16&255,$=z>>8&255,U=z&255;c[P*4]=G,c[P*4+1]=$,c[P*4+2]=U,c[P*4+3]=255,zc(sa(G),sa($),sa(U)),f[P*3]=la[0],f[P*3+1]=la[1],f[P*3+2]=la[2]}let u=Array.from({length:i},(P,z)=>z).sort((P,z)=>f[P*3]-f[z*3]),d=new Float64Array(i),p=new Float64Array(i),x=new Float64Array(i),F=new Int32Array(i);for(let P=0;P<i;P++){let z=u[P];d[P]=f[z*3],p[P]=f[z*3+1],x[P]=f[z*3+2],F[P]=z}let _=new Int32Array(i+1),g=[],S=[];for(let P=0;P<i;P++){_[P]=g.length;for(let z=0;z<i;z++){if(z===P)continue;let G=f[P*3]-f[z*3],$=(f[P*3+1]-f[z*3+1])*s,U=(f[P*3+2]-f[z*3+2])*s,q=G*G+$*$+U*U;if(q>1e-10&&q<=r*r){let w=f[z*3]-f[P*3],v=f[z*3+1]-f[P*3+1],A=f[z*3+2]-f[P*3+2];g.push(z),S.push(w,v,A,w*w+v*v+A*A)}}}_[i]=g.length;let m=Int32Array.from(g),h=Float64Array.from(S),M=new Float64Array(a);for(let P=0;P<a;P++){let z=(P+.5)/a;M[P]=z<=.04045?z/12.92:Math.pow((z+.055)/1.055,2.4)}let y=new Uint8Array(a*a*a*4),E={size:a,data:y,palette:c,count:i,buildMs:0},B=0,b=!1,V=n()-l;function j(P){let z=P*a*a*4,G=M[P];for(let $=0;$<a;$++){let U=M[$],q=-1;for(let w=0;w<a;w++,z+=4){let v=M[w],A=Math.cbrt(.4122214708*v+.5363325363*U+.0514459929*G),C=Math.cbrt(.2119034982*v+.6806995451*U+.1073969566*G),W=Math.cbrt(.0883024619*v+.2817188376*U+.6299787005*G),Y=.2104542553*A+.793617785*C-.0040720468*W,H=1.9779984951*A-2.428592205*C+.4505937099*W,nt=.0259040371*A+.7827717662*C-.808675766*W,T=0,L=i;for(;T<L;){let vt=T+L>>1;d[vt]<Y?T=vt+1:L=vt}let X=T,Z=T-1,st=0,At=1/0;if(q>=0){let vt=f[q*3]-Y,Gt=H-f[q*3+1],wt=nt-f[q*3+2];At=(vt*vt+Gt*Gt+wt*wt)*(1+1e-12)+1e-300}for(;;){let vt=!1;if(X<i){let Gt=d[X]-Y;if(Gt*Gt<At){let wt=H-p[X],Wt=nt-x[X],Q=Gt*Gt+wt*wt+Wt*Wt;Q<At&&(At=Q,st=F[X]),X++,vt=!0}else X=i}if(Z>=0){let Gt=d[Z]-Y;if(Gt*Gt<At){let wt=H-p[Z],Wt=nt-x[Z],Q=Gt*Gt+wt*wt+Wt*Wt;Q<At&&(At=Q,st=F[Z]),Z--,vt=!0}else Z=-1}if(!vt)break}q=st;let Rt=st,Bt=0,Dt=At,Et=f[st*3],et=f[st*3+1],Ot=f[st*3+2],rt=Y-Et,Lt=H-et,zt=nt-Ot;for(let vt=_[st],Gt=_[st+1];vt<Gt;vt++){let wt=vt*4,Wt=h[wt],Q=h[wt+1],ct=h[wt+2],ht=rt*Wt+Lt*Q+zt*ct;if(ht<=0)continue;let lt=ht/h[wt+3];lt>.5&&(lt=.5);let at=Et+Wt*lt-Y,ut=et+Q*lt-H,pt=Ot+ct*lt-nt,gt=at*at+ut*ut+pt*pt;gt<Dt-1e-9&&(Dt=gt,Rt=m[vt],Bt=lt)}Bt<o&&(Bt=0),y[z]=st,y[z+1]=Rt,y[z+2]=Math.round(Bt*510),y[z+3]=255}}}function I(){let P=z=>Math.min(a-1,z*a/255|0);for(let z=0;z<i;z++){let G=P(c[z*4]),$=P(c[z*4+1]),U=P(c[z*4+2]);for(let w=-1;w<=1;w++)for(let v=-1;v<=1;v++)for(let A=-1;A<=1;A++){let C=G+A,W=$+v,Y=U+w;if(C<0||W<0||Y<0||C>=a||W>=a||Y>=a)continue;let H=(C+a*(W+a*Y))*4;y[H]===z&&(y[H+2]=0)}let q=(G+a*($+a*U))*4;y[q]=z,y[q+1]=z,y[q+2]=0}}return{lut:E,get done(){return b},get progress(){return b?1:B/(a+1)},step(P=1/0){if(b)return!0;let z=n();do j(B++);while(B<a&&n()-z<P);return B>=a&&(I(),b=!0),V+=n()-z,E.buildMs=V,b}}}function Sc(t,e={}){let n=Fc(t,e);return n.step(1/0),n.lut}function Lc(t,e={}){let n=typeof t=="string"?Ko.get(t):os.get(t);if(n)return Promise.resolve(n);let a=fo.get(t);if(a)return a.promise;let r=typeof t=="string"?gl.get(t):t;if(!r)return Promise.resolve(null);let o=Fc(r),s=e.sliceMs??4,i=(async()=>{for(;!o.done;){if(await Ld(),fo.get(t)!==l)return typeof t=="string"?bl(t):o.lut;o.step(s)}return Rc(t,o.lut),o.lut})(),l={builder:o,promise:i};return fo.set(t,l),i}function Rc(t,e){fo.delete(t),typeof t=="string"?Ko.set(t,e):os.set(t,e)}function bl(t){let e=fo.get(t);if(e)return e.builder.step(1/0),Rc(t,e.builder.lut),e.builder.lut;if(typeof t=="string"){let a=Ko.get(t);if(!a){let r=gl.get(t);if(!r)return null;a=Sc(r),Ko.set(t,a)}return a}let n=os.get(t);return n||(n=Sc(t),os.set(t,n)),n}function Zo(t){return zc(sa(t>>16&255),sa(t>>8&255),sa(t&255)),[la[0],la[1],la[2]]}function is(t,e,n){let a=(t+.3963377774*e+.2158037573*n)**3,r=(t-.1055613458*e-.0638541728*n)**3,o=(t-.0894841775*e-1.291485548*n)**3,s=i=>{let l=i<=.0031308?i*12.92:1.055*Math.pow(Math.max(0,i),.4166666666666667)-.055;return Math.max(0,Math.min(255,Math.round(l*255)))};return s(4.0767416621*a-3.3077115913*r+.2309699292*o)<<16|s(-1.2684380046*a+2.6097574011*r-.3413193965*o)<<8|s(-.0041960863*a-.7034186147*r+1.707614701*o)}function En(t,e,n={}){if(!t||!t.length)throw new Error("rampFrom: at least one anchor");let a=Math.max(1,e|0),r=t.map(Zo);if(r.length===1){let[i,l,c]=r[0],f=n.spread??.3,u=Math.max(.04,i-f),d=Math.min(.98,i+f),p=[];for(let x=0;x<a;x++){let F=a===1?.5:x/(a-1),_=u+(d-u)*F,g=1-Math.min(1,Math.abs(_-i)/Math.max(.001,f))*.6;p.push(is(_,l*g,c*g))}return p}let o=[],s=r.length-1;for(let i=0;i<a;i++){let l=a===1?0:i/(a-1)*s,c=Math.min(s-1,Math.floor(l)),f=l-c,u=r[c],d=r[c+1];o.push(is(u[0]+(d[0]-u[0])*f,u[1]+(d[1]-u[1])*f,u[2]+(d[2]-u[2])*f))}return o}function Rd(t=16,e=.15,n=.96){let a=[];for(let r=0;r<t;r++)a.push(is(e+(n-e)*(t===1?0:r/(t-1)),0,0));return a}function Ic(t){let e=Id(t);if(e.count>256)throw new Error(e.message);return e.colors}function Id(t,e={}){let n=[],a=new Set,r=[],o=_=>(_=_&16777215,a.has(_)?0:(a.add(_),n.push(_),1)),s=t&&t.names||[];(t&&t.ramps||[]).forEach((_,g)=>{let S=Array.isArray(_)?_:En(_.anchors,_.steps,{spread:_.spread}),m=0;for(let h of S)m+=o(h);r.push({name:s[g]??`ramp ${g}`,size:S.length,adds:m})});let i=0;for(let _ of t&&t.colors||[])i+=o(_);if(i&&r.push({name:"colors",size:(t&&t.colors||[]).length,adds:i}),t&&t.grey){i=0;for(let _ of Rd(t.grey))i+=o(_);r.push({name:"grey",size:t.grey,adds:i})}let l=e.twin??.012,c=n.map(Zo),f=0;for(let _=0;_<c.length;_++)for(let g=0;g<_;g++)if(Math.hypot(c[_][0]-c[g][0],c[_][1]-c[g][1],c[_][2]-c[g][2])<l){f++;break}let u=n.length,d=e.near??224,p=u<=256,x=[...r].sort((_,g)=>g.adds-_.adds).slice(0,5).map(_=>`${_.name} +${_.adds}`).join(", "),F=`palette: ${u} colours of 256 (${256-u} left)`;return u>d&&(F=(p?`palette: ${u} colours (near the cap: at most 256, ${256-u} left).`:`buildPalette: ${u} colours (at most 256: ${u-256} over).`)+` Biggest additions: ${x}. ${f} colours are near-twins of another (Oklab < ${l}). What to cut: fewer steps in mix / lit ramps (4\u20135 instead of 6\u20139); slice each ramp to the steps a plane really paints (body \xB1 2) before mixRamps / litRamp; mix ramps only for materials a light covers in BIG areas (props snap fine to their own ramps); one ramp per far plane, not per object; drop \`grey\` when the materials already hold neutrals.`),{count:u,left:256-u,colors:n,ramps:r,twins:f,ok:p,message:F}}function _l(t,e={}){let n=e.exposure??1,a=e.tint??[1,1,1],r=e.shoulder??.6,o=e.contrast??1,s=e.saturation??1,i=[0,0,0];for(let f=0;f<3;f++){let u=Math.max(0,t[f]*n*a[f]);r<.999&&u>r&&(u=r+(1-r)*(1-Math.exp(-(u-r)/(1-r)))),u=Math.min(1,u),i[f]=u<=.0031308?u*12.92:1.055*Math.pow(u,1/2.4)-.055,i[f]=(i[f]-.5)*o+.5}let l=.2126*i[0]+.7152*i[1]+.0722*i[2],c=0;for(let f=0;f<3;f++)c=c<<8|Math.max(0,Math.min(255,Math.round((l+(i[f]-l)*s)*255)));return c}function Od(t,e,n={}){let a=n.fill??[.1,.1,.1],r=Math.max(2,n.steps??6),o=Math.max(2,n.levels??12),s=n.litClamp??.7,i=t.length,l=Math.round((n.from??.15)*(i-1)),c=Math.round((n.to??.85)*(i-1)),f=[];for(let x=Math.min(l,c);x<=Math.max(l,c);x++){let F=Fd(t[x]);for(let _=0;_<o;_++){let g=_/(o-1),S=[0,0,0];for(let M=0;M<3;M++)S[M]=F[M]*(a[M]+e[M]*g);let m=Math.max(S[0],S[1],S[2]);if(m>s)for(let M=0;M<3;M++)S[M]*=s/m;if(n.fog&&n.fogAmount)for(let M=0;M<3;M++)S[M]+=(n.fog[M]-S[M])*n.fogAmount;let h=_l(S,n.grade);f.push([Zo(h)[0],h])}}f.sort((x,F)=>x[0]-F[0]);let u=f[0][0],d=f[f.length-1][0],p=[];for(let x=0;x<r;x++){let F=u+(d-u)*x/r,_=u+(d-u)*(x+1)/r,g=0,S=0,m=0,h=0;for(let[M,y]of f){if(M<F||(x<r-1?M>=_:M>d))continue;let E=Zo(y);g+=E[0],S+=E[1],m+=E[2],h++}if(h){let M=is(g/h,S/h,m/h);p[p.length-1]!==M&&p.push(M)}}return p}function Oc(t,e,n={}){let a=[];for(let r of t)for(let o of e)a.push(Od(r,o,n));return a}var sa,gl,Ko,os,la,fo,Ld,uo=Qe(()=>{sa=t=>{let e=t/255;return e<=.04045?e/12.92:Math.pow((e+.055)/1.055,2.4)},gl=new Map,Ko=new Map,os=new WeakMap;la=new Float64Array(3);fo=new Map,Ld=()=>new Promise(t=>{if(typeof MessageChannel<"u"){let e=new MessageChannel;e.port1.onmessage=()=>{e.port1.close(),t(void 0)},e.port2.postMessage(0)}else setTimeout(t,0)})});function Nc(t){let e={on:!1,floor:0,ceil:2,win:120,downWins:2,n:0,slow:0,fast:0,slowWins:0,backoff:1,hold:0,probing:!1,skip:!0,verify:!1,changes:0,last:"",from:0,everFast:!1},n=new Float64Array(12),a=0,r=1,o=2,s=3,i=4,l=5,c=6,f=7,u=8,d=9,p=10,x=11;n[o]=1/0,n[l]=18.5,n[s]=18.5,n[c]=2e4,n[u]=2e3;function F(){e.n=0,e.slow=0,e.fast=0,n[r]=0,n[f]=0}function _(h,M){h>e.hold&&(e.hold=h);let y=M+750*h/45;y>n[d]&&(n[d]=y)}function g(h,M,y){t.apply(Lr[h],M),e.hold=0,n[d]=0,_(45,y),F(),e.slowWins=0,e.everFast=!1,e.changes++,e.last=M}function S(h,M,y=!1){let E=Lr.indexOf(t.tier());E<=e.floor||(e.probing&&(e.probing=!1,e.backoff=Math.min(16,e.backoff*2)),g(y?e.floor:E-1,"slow",h),e.verify=!0,e.from=E,n[x]=M)}function m(h,M){if(!e.verify||(e.verify=!1,M<=.85*n[x]))return!0;let y=Lr.indexOf(t.tier());return M>250&&(M=250),M<n[o]&&(n[o]=M),n[s]=Math.max(n[l],n[o]*1.3),y<e.ceil&&g(Math.min(e.ceil,Math.max(y+1,e.from)),"same",h),!1}return{get on(){return e.on},set(h,M=0){if(!h){e.on=!1,e.probing=!1;return}let y=typeof h=="object"?h:{},E=Lr.indexOf(y.floor??"low"),B=Lr.indexOf(y.ceil??"high");e.floor=E<0?0:E,e.ceil=Math.max(e.floor,B<0?2:B),n[l]=typeof y.slowMs=="number"&&y.slowMs>0?y.slowMs:18.5,n[c]=typeof y.upAfterMs=="number"&&y.upAfterMs>=0?y.upAfterMs:2e4,n[u]=typeof y.windowMs=="number"&&y.windowMs>0?y.windowMs:2e3,e.win=Math.max(3,(typeof y.windowFrames=="number"?y.windowFrames:120)|0),e.downWins=Math.max(1,(typeof y.downWindows=="number"?y.downWindows:2)|0),e.on||(F(),e.slowWins=0,e.backoff=1,e.probing=!1,e.skip=!0,e.verify=!1,e.everFast=!1,n[i]=0,n[o]=1/0,n[s]=n[l],n[p]=0,e.hold=0,n[d]=0,_(30,M)),e.on=!0},get floorIndex(){return e.floor},get ceilIndex(){return e.ceil},frame(h){if(!e.on)return;let M=h-n[a];if(n[a]=h,e.skip){e.skip=!1;return}if(!(M>0)||M>2e4)return;if(e.hold>0){if(h<n[d]){e.hold--;return}e.hold=0}if(e.n++,n[f]+=M,n[r]+=M>250?250:M,M>n[s]&&e.slow++,M<(n[o]<1/0?Math.max(66,n[o]*1.3):66)&&(e.fast++,e.everFast=!0),e.fast===0&&(e.n>=3&&n[f]>=1e3||e.n>=2&&n[f]>=3e3||!e.everFast&&M>=2e3)){let V=n[f]/e.n;n[p]=V,n[i]=0,F(),e.slowWins=0,m(h,V)&&S(h,V,!0);return}if(e.n<3||e.n<e.win&&n[f]<n[u])return;let y=n[r]/e.n,E=e.slow>e.n*.1,B=n[f],b=B/e.n;if(n[p]=b,Lr.indexOf(t.tier())<=e.floor&&y<n[o]&&(n[o]=y),n[s]=n[o]<1/0?Math.max(n[l],n[o]*1.3):n[l],F(),!!m(h,b)){if(!E){e.slowWins=0,n[i]+=B,e.probing&&n[i]>8e3&&(e.probing=!1,e.backoff=1);return}n[i]=0,!(++e.slowWins<e.downWins)&&(e.slowWins=0,S(h,b))}},newScene(h){if(F(),e.slowWins=0,e.verify=!1,e.hold=0,n[d]=0,_(45,h),!e.on)return;let M=Lr.indexOf(t.tier());M<e.ceil&&n[i]>=n[c]*e.backoff&&(n[i]=0,e.probing=!0,g(M+1,"probe",h))},hold(h,M){e.on&&_(h,M)},hidden(){e.skip=!0},info(h){return{tier:h,floor:Lr[e.floor],ceil:Lr[e.ceil],slowWindows:e.slowWins,probing:e.probing,changes:e.changes,last:e.last,thresholdMs:n[s],goodMs:n[i],avgMs:n[p],windowFrames:e.n,held:e.hold}}}}var Lr,vl=Qe(()=>{Lr=["low","med","high"]});var Dc,Cc,Pc,Uc=Qe(()=>{Fr();Dc=`${Rn}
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
`,Cc=`#version 300 es
precision highp float;
uniform vec4 u_rect;        // x0, y0, x1, y1 in buffer px
uniform vec2 u_bufSize;
void main() {
  vec2 c = vec2(float(gl_VertexID & 1), float((gl_VertexID >> 1) & 1));
  vec2 pos = mix(u_rect.xy, u_rect.zw, c);
  gl_Position = vec4(pos / u_bufSize * 2.0 - 1.0, 0.0, 1.0);
}
`,Pc=`${Rn}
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
`});function $c(t,e,n){let a=n.width,r=n.height,o=n.depth||pn,s=o.bgStart,i=Math.round(o.playMin*255),l={internalFormat:t.RG8,format:t.RG,type:t.UNSIGNED_BYTE},c=_e(t,{width:a,height:r,depth:!0,attachments:[{},{},l]}),f=nn(t,{width:1,height:1,...l,data:new Uint8Array(2)}),u=De(t,Ve,Dc,"sky"),d=De(t,Cc,Pc,"layer");t.useProgram(d.program),t.uniform1i(d.loc.u_albedo,0),t.uniform1i(d.loc.u_aux,1),t.uniform1i(d.loc.u_mat,2),t.uniform1i(d.loc.u_hasMat,0),t.uniform2f(d.loc.u_bufSize,a,r);let p=[],x=null,F=null,_=0,g=!1,S=new Set,m={count:1,world:0,sky:-1,far:-1,farPar:new Float32Array(2),camRange:new Float32Array(2),scroll:new Int32Array(Xe*2),par:new Float32Array(Xe*2),z:new Float32Array(Xe).fill(-10),frac:new Float64Array(Xe*2),anchor:new Int32Array(Xe*2),kind:new Uint8Array(Xe),px:new Float64Array(Xe),py:new Float64Array(Xe),lx:new Float64Array(Xe),ly:new Float64Array(Xe)},h=!1,M=new Float32Array(3),y=new Float32Array(6),E={layers:0,chunks:0,bytes:0,fullBytes:0,reused:0,created:0,uploads:0,rectUploads:0};function B(){for(let Y of p)for(let H of Y.chunks)H.tex&&t.deleteTexture(H.tex),H.aux&&t.deleteTexture(H.aux),H.mat&&t.deleteTexture(H.mat);p=[]}function b(Y){let H=[{kind:0,z:o.Z.SURFACE,px:1,py:1,lx:0,ly:0}],nt=!1,T=null;for(let L of Y){let X=L.parallax?L.parallax[0]:1,Z=L.parallax?L.parallax[1]:1;X===1&&Z===1||(L.z>=o.skyZ&&(nt=!0),L.z>s&&(!T||L.z>T.z)&&(T=L),H.push({kind:1,z:L.z,px:X,py:Z,lx:L.x||0,ly:L.y||0}))}if(!nt&&!T&&H.push({kind:2,z:1,px:0,py:0,lx:0,ly:0}),H.sort((L,X)=>L.z-X.z),H.length>Xe)for(h||(h=!0,console.warn(`[gbuffer] more than ${Xe-2} parallax layers: the farthest share the world scroll class`));H.length>Xe;){let L=H.length-1;for(;L>=0&&H[L].kind!==1;)L--;H.splice(L,1)}m.count=H.length,m.sky=-1,m.far=-1,m.z.fill(-10);for(let L=0;L<H.length;L++){let X=H[L];m.kind[L]=X.kind,m.px[L]=X.px,m.py[L]=X.py,m.lx[L]=X.lx,m.ly[L]=X.ly,m.par[L*2]=X.px,m.par[L*2+1]=X.py,X.kind===0?m.world=L:X.kind===2&&(m.sky=L),X.kind===1&&(m.z[L]=X.z,T&&X.z===T.z&&(m.far=L))}m.far>=0&&!nt&&(m.sky=m.far),m.farPar[0]=m.far>=0?m.px[m.far]:1,m.farPar[1]=m.far>=0?m.py[m.far]:1,m.camRange[0]=T&&m.farPar[0]>0?Math.max(0,Math.round((T.width-(a-2*In))/m.farPar[0])):0,m.camRange[1]=T&&m.farPar[1]>0?Math.max(0,Math.round((T.height-(r-2*In))/m.farPar[1])):0}function V(Y,H,nt,T,L,X){for(let Z=T;Z<X;Z++){let st=Z*H;for(let At=nt;At<L;At++)if((Y[st+At]&255)!==0)return 1}return 0}function j(Y,H,nt,T,L,X){for(let Z=T;Z<X;Z++){let st=Z*H;for(let At=nt;At<L;At++){let Rt=Y[st+At];if((Rt&65280)!==0){let Bt=Rt&255;if(Bt>=i&&Bt<=Cd)return!0}}}return!1}function I(Y,H){return(Y.byteOffset&3)===0?new Uint32Array(Y.buffer,Y.byteOffset,H):null}function P(Y,H,nt,T){let L=[],X=new Map;for(let Z=0;Z<nt;Z++){let st=new Map,At=0;for(;At<H;){if(!(Y[Z*H+At]&1)){At++;continue}let Rt=At;for(;Rt<H&&Y[Z*H+Rt]&1&&Rt-At<T;)Rt++;let Bt=At*4096+Rt,Dt=X.get(Bt);if(Dt&&Dt[3]<T)Dt[3]++,st.set(Bt,Dt);else{let Et=[At,Z,Rt-At,1];L.push(Et),st.set(Bt,Et)}At=Rt}X=st}return L}function z(Y,H,nt){let T=Y.src;if(!T)return;t.pixelStorei(t.UNPACK_ROW_LENGTH,Y.w),t.pixelStorei(t.UNPACK_SKIP_PIXELS,H.cx),t.pixelStorei(t.UNPACK_SKIP_ROWS,H.cy);let L=nt?nt.get(H.cw*8192+H.ch):null;if(L&&L.length){let Z=L.pop();H.tex=Z[0],H.aux=Z[1],t.bindTexture(t.TEXTURE_2D,H.tex),t.texSubImage2D(t.TEXTURE_2D,0,0,0,H.cw,H.ch,t.RGBA,t.UNSIGNED_BYTE,T.albedo),t.bindTexture(t.TEXTURE_2D,H.aux),t.texSubImage2D(t.TEXTURE_2D,0,0,0,H.cw,H.ch,t.RGBA,t.UNSIGNED_BYTE,T.aux),E.reused++}else H.tex=nn(t,{width:H.cw,height:H.ch,data:T.albedo}),H.aux=nn(t,{width:H.cw,height:H.ch,data:T.aux}),E.created++;let X=T.mat;X&&X.length>=Y.w*Y.h*2&&(t.pixelStorei(t.UNPACK_ALIGNMENT,1),H.mat?(t.bindTexture(t.TEXTURE_2D,H.mat),t.texSubImage2D(t.TEXTURE_2D,0,0,0,H.cw,H.ch,t.RG,t.UNSIGNED_BYTE,X)):H.mat=nn(t,{width:H.cw,height:H.ch,...l,data:X}),t.pixelStorei(t.UNPACK_ALIGNMENT,4),g=!0),t.pixelStorei(t.UNPACK_ROW_LENGTH,0),t.pixelStorei(t.UNPACK_SKIP_PIXELS,0),t.pixelStorei(t.UNPACK_SKIP_ROWS,0),E.uploads++}function G(Y){if(!(!x||x.has(Y.name)||!Y.src)){for(let H of Y.chunks)if(!H.tex)return;Y.src=null}}function $(Y,H){let nt=new Map;for(let X of p)for(let Z of X.chunks){if(Z.mat&&(t.deleteTexture(Z.mat),Z.mat=null),!Z.tex||!Z.aux)continue;let st=Z.cw*8192+Z.ch,At=nt.get(st);At||nt.set(st,At=[]),At.push([Z.tex,Z.aux])}p=[],g=!1,x=H&&H.keep?new Set(H.keep):null;let T=Math.min(e.maxTextureSize,4096),L=Math.max(1,Math.floor(T/tn));E.reused=0,E.created=0,E.uploads=0,E.bytes=0,E.fullBytes=0,E.chunks=0;for(let X of Y||[]){let Z=X&&X.width|0,st=X&&X.height|0;if(!(Z>0&&st>0)||!X.albedo||!X.aux||X.albedo.length<Z*st*4||X.aux.length<Z*st*4){H&&H.restore&&X&&X.albedo==null&&X.aux==null||console.warn(`[gbuffer] skipping malformed layer "${X&&X.name}"`);continue}let At=Math.ceil(Z/tn),Rt=Math.ceil(st/tn),Bt=new Uint8Array(At*Rt),Dt=I(X.aux,Z*st),Et=0;for(let rt=0;rt<Rt;rt++)for(let Lt=0;Lt<At;Lt++){let zt=Dt?V(Dt,Z,Lt*tn,rt*tn,Math.min(Z,Lt*tn+tn),Math.min(st,rt*tn+tn)):1;Bt[rt*At+Lt]=zt,zt&1&&Et++}let et=[];if(Et>=Dd*At*Rt){for(let rt=0;rt<st;rt+=T)for(let Lt=0;Lt<Z;Lt+=T)et.push({tex:null,aux:null,cx:Lt,cy:rt,cw:Math.min(T,Z-Lt),ch:Math.min(T,st-rt)});for(let rt=0;rt<Bt.length;rt++)Bt[rt]|=4}else for(let[rt,Lt,zt,vt]of P(Bt,At,Rt,L)){let Gt=rt*tn,wt=Lt*tn;et.push({tex:null,aux:null,cx:Gt,cy:wt,cw:Math.min(Z,Gt+zt*tn)-Gt,ch:Math.min(st,wt+vt*tn)-wt});for(let Wt=Lt;Wt<Lt+vt;Wt++)for(let Q=rt;Q<rt+zt;Q++)Bt[Wt*At+Q]|=4}let Ot={name:X.name,z:X.z,px:X.parallax?X.parallax[0]:1,py:X.parallax?X.parallax[1]:1,x:X.x||0,y:X.y||0,w:Z,h:st,chunks:et,src:X,cols:At,rows:Rt,cells:Bt};for(let rt of et)E.bytes+=rt.cw*rt.ch*8,z(Ot,rt,nt);E.fullBytes+=Z*st*8,E.chunks+=et.length,p.push(Ot)}for(let X of nt.values())for(let Z of X)t.deleteTexture(Z[0]),t.deleteTexture(Z[1]);for(let X of p)G(X);E.layers=p.length,p.sort((X,Z)=>Z.z-X.z),b(Y||[]),t.bindTexture(t.TEXTURE_2D,null)}function U(Y,H,nt,T,L){let X=null;for(let Et=0;Et<p.length;Et++)if(p[Et].name===Y){X=p[Et];break}if(!X)return!1;let Z=X.src;if(!Z)return S.has(Y)||(S.add(Y),console.warn(`[gbuffer] updateLayerRect("${Y}"): the layer's CPU arrays were released (setLayers keep list)`)),!1;let st=Math.max(0,Math.floor(H)),At=Math.max(0,Math.floor(nt)),Rt=Math.min(X.w,Math.ceil(H+T)),Bt=Math.min(X.h,Math.ceil(nt+L));if(Rt<=st||Bt<=At)return!0;let Dt=I(Z.aux,X.w*X.h);for(let Et=Math.floor(At/tn);Et<=Math.floor((Bt-1)/tn);Et++)for(let et=Math.floor(st/tn);et<=Math.floor((Rt-1)/tn);et++){let Ot=Et*X.cols+et,rt=X.cells[Ot]&4,Lt=et*tn,zt=Et*tn,vt=Math.min(X.w,Lt+tn)-Lt,Gt=Math.min(X.h,zt+tn)-zt,wt=Dt?V(Dt,X.w,Lt,zt,Lt+vt,zt+Gt):1;if(X.cells[Ot]=wt|rt,!rt&&wt&1){let Wt={tex:null,aux:null,cx:Lt,cy:zt,cw:vt,ch:Gt};z(X,Wt,null),X.chunks.push(Wt),X.cells[Ot]|=4,E.chunks++,E.bytes+=vt*Gt*8}}t.pixelStorei(t.UNPACK_ROW_LENGTH,X.w);for(let Et=0;Et<X.chunks.length;Et++){let et=X.chunks[Et];if(!et.tex||!et.aux)continue;let Ot=Math.max(st,et.cx),rt=Math.max(At,et.cy),Lt=Math.min(Rt,et.cx+et.cw),zt=Math.min(Bt,et.cy+et.ch);if(Lt<=Ot||zt<=rt)continue;t.pixelStorei(t.UNPACK_SKIP_PIXELS,Ot),t.pixelStorei(t.UNPACK_SKIP_ROWS,rt),t.bindTexture(t.TEXTURE_2D,et.tex),t.texSubImage2D(t.TEXTURE_2D,0,Ot-et.cx,rt-et.cy,Lt-Ot,zt-rt,t.RGBA,t.UNSIGNED_BYTE,Z.albedo),t.bindTexture(t.TEXTURE_2D,et.aux),t.texSubImage2D(t.TEXTURE_2D,0,Ot-et.cx,rt-et.cy,Lt-Ot,zt-rt,t.RGBA,t.UNSIGNED_BYTE,Z.aux);let vt=Z.mat;vt&&vt.length>=X.w*X.h*2&&(t.pixelStorei(t.UNPACK_ALIGNMENT,1),et.mat?(t.bindTexture(t.TEXTURE_2D,et.mat),t.texSubImage2D(t.TEXTURE_2D,0,Ot-et.cx,rt-et.cy,Lt-Ot,zt-rt,t.RG,t.UNSIGNED_BYTE,vt)):(t.pixelStorei(t.UNPACK_SKIP_PIXELS,et.cx),t.pixelStorei(t.UNPACK_SKIP_ROWS,et.cy),et.mat=nn(t,{width:et.cw,height:et.ch,...l,data:vt}),g=!0),t.pixelStorei(t.UNPACK_ALIGNMENT,4))}return t.pixelStorei(t.UNPACK_ROW_LENGTH,0),t.pixelStorei(t.UNPACK_SKIP_PIXELS,0),t.pixelStorei(t.UNPACK_SKIP_ROWS,0),t.bindTexture(t.TEXTURE_2D,null),E.rectUploads++,!0}function q(Y,H=0){for(let nt=0;nt<p.length;nt++){let T=p[nt],L=T.x-Math.floor(Y[0]*T.px)+In,X=T.y-Math.floor(Y[1]*T.py)+In,Z=Math.max(0,Math.floor((-H-L)/tn)),st=Math.min(T.cols-1,Math.floor((a+H-1-L)/tn)),At=Math.max(0,Math.floor((-H-X)/tn)),Rt=Math.min(T.rows-1,Math.floor((r+H-1-X)/tn));for(let Bt=At;Bt<=Rt;Bt++)for(let Dt=Z;Dt<=st;Dt++){let Et=Bt*T.cols+Dt,et=T.cells[Et];if(et&1){if(!(et&8)){let Ot=T.src,rt=Ot?I(Ot.aux,T.w*T.h):null,Lt=rt?j(rt,T.w,Dt*tn,Bt*tn,Math.min(T.w,Dt*tn+tn),Math.min(T.h,Bt*tn+tn)):!0;et=T.cells[Et]=et|8|(Lt?2:0)}if(et&2)return!0}}}return!1}function w(Y){let H=2166136261;for(let nt=0;nt<p.length;nt++){let T=p[nt];H=Math.imul(H^Math.floor(Y[0]*T.px),16777619),H=Math.imul(H^Math.floor(Y[1]*T.py),16777619)}return H&1073741823}function v(Y){let H=Y[0],nt=Y[1];for(let T=0;T<m.count;T++){if(m.kind[T]===2){m.frac[T*2]=0,m.frac[T*2+1]=0,m.anchor[T*2]=0,m.anchor[T*2+1]=0,m.scroll[T*2]=-In,m.scroll[T*2+1]=-In;continue}let X=H*m.px[T],Z=nt*m.py[T],st=Math.floor(X),At=Math.floor(Z);m.frac[T*2]=Math.round((X-st)*4096)/4096,m.frac[T*2+1]=Math.round((Z-At)*4096)/4096,m.scroll[T*2]=st-m.lx[T]-In,m.scroll[T*2+1]=At-m.ly[T]-In,m.anchor[T*2]=qc(m.scroll[T*2]),m.anchor[T*2+1]=qc(m.scroll[T*2+1])}}function A(Y,H,nt,T,L){if(!p.length)return 0;let X=0;t.useProgram(d.program),t.uniform2f(d.loc.u_bufSize,nt,T);for(let Z=0;Z<p.length;Z++){let st=p[Z],At=st.x-Math.floor(Y*st.px)+In+L,Rt=st.y-Math.floor(H*st.py)+In+L;for(let Bt=0;Bt<st.chunks.length;Bt++){let Dt=st.chunks[Bt];if(!Dt.tex)continue;let Et=At+Dt.cx,et=Rt+Dt.cy;Et>=nt||et>=T||Et+Dt.cw<=0||et+Dt.ch<=0||(t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,Dt.tex),t.activeTexture(t.TEXTURE1),t.bindTexture(t.TEXTURE_2D,Dt.aux),t.activeTexture(t.TEXTURE2),t.bindTexture(t.TEXTURE_2D,Dt.mat||f),t.uniform1i(d.loc.u_hasMat,Dt.mat?1:0),t.uniform4f(d.loc.u_rect,Et,et,Et+Dt.cw,et+Dt.ch),t.uniform2i(d.loc.u_off,Et,et),t.drawArrays(t.TRIANGLE_STRIP,0,4),X++)}}return X}function C(Y,H){let nt=Y.camF[0],T=Y.camF[1],L=0;v(Y.camF),c.bind(),t.disable(t.BLEND),t.enable(t.DEPTH_TEST),t.depthFunc(t.LEQUAL),t.depthMask(!0),t.clearBufferfv(t.COLOR,0,Bc),t.clearBufferfv(t.COLOR,1,jc),t.clearBufferfv(t.COLOR,2,Nd),t.clearBufferfv(t.DEPTH,0,Xc),t.useProgram(u.program),t.uniform2f(u.loc.u_view,a-2*In,r-2*In),t.uniform3fv(u.loc.u_top,Y.skyTop),t.uniform3fv(u.loc.u_bottom,Y.skyBottom),t.uniform3fv(u.loc.u_glowColor,Y.skyGlowColor),M[0]=Y.skyGlow[0]*(a-2*In),M[1]=Y.skyGlow[1]*(r-2*In),M[2]=Y.skyGlow[2]*(r-2*In),t.uniform3fv(u.loc.u_glow,M);let X=m.sky>=0?m.sky:m.world;t.uniform2i(u.loc.u_scroll,m.scroll[X*2],m.scroll[X*2+1]);let Z=m.kind[X]===2;return y[0]=Z?1:m.px[X],y[1]=Z?1:m.py[X],y[2]=Z?0:m.camRange[0],y[3]=Z?0:m.camRange[1],y[4]=Y.skyGlowPar||0,y[5]=Y.skyGlowParY||0,t.uniform2fv(u.loc.u_par,y,0,2),t.uniform2fv(u.loc.u_camRange,y,2,2),t.uniform2fv(u.loc.u_glowPar,y,4,2),t.bindVertexArray(null),t.drawArrays(t.TRIANGLES,0,3),L++,L+=A(nt,T,a,r,0),H&&H.flush(Math.floor(nt)-In,Math.floor(T)-In,a,r)>0&&L++,t.disable(t.DEPTH_TEST),t.depthMask(!1),L}function W(Y,H,nt){(!F||_!==nt)&&(F&&F.dispose(),F=_e(t,{width:a+2*nt,height:r+2*nt,depth:!0,attachments:[{},{}]}),_=nt);let T=Y.camF[0],L=Y.camF[1],X=a+2*nt,Z=r+2*nt;F.bind(),t.disable(t.BLEND),t.enable(t.DEPTH_TEST),t.depthFunc(t.LEQUAL),t.depthMask(!0),t.clearBufferfv(t.COLOR,0,Bc),t.clearBufferfv(t.COLOR,1,jc),t.clearBufferfv(t.DEPTH,0,Xc),t.bindVertexArray(null);let st=A(T,L,X,Z,nt);return H&&H.redraw(Math.floor(T)-In-nt,Math.floor(L)-In-nt,X,Z)>0&&st++,t.disable(t.DEPTH_TEST),t.depthMask(!1),st}return{target:c,get albedo(){return c.tex[0]},get aux(){return c.tex[1]},get mat(){return c.tex[2]},get hasMat(){return g},get wideTarget(){return F},classes:m,setLayers:$,get pending(){return 0},updateLayerRect:U,emissiveInView:q,scrollHash:w,render:C,renderWide:W,freeWide(){F&&(F.dispose(),F=null,_=0)},stats:E,layerNames:()=>p.map(Y=>Y.name),scrollClasses(){let Y=[];for(let H of p){let nt=H.px===1&&H.py===1,T=m.world;if(!nt){for(let L=0;L<m.count;L++)if(m.kind[L]===1&&m.z[L]===H.z&&m.px[L]===H.px&&m.py[L]===H.py){T=L;break}}Y.push({name:H.name,z:H.z,px:H.px,py:H.py,x:H.x,y:H.y,w:H.w,h:H.h,cls:T,kind:nt?"world":"layer"})}return m.sky>=0&&Y.push({name:"sky",z:1,px:m.kind[m.sky]===2?0:m.px[m.sky],py:m.kind[m.sky]===2?0:m.py[m.sky],x:0,y:0,w:0,h:0,cls:m.sky,kind:"sky"}),Y},describe:()=>p.map(Y=>({name:Y.name,w:Y.w,h:Y.h,kept:!!Y.src,chunks:Y.chunks.map(H=>[H.cx,H.cy,H.cw,H.ch,H.tex?1:0])})),dispose(){B(),F&&F.dispose(),c.dispose(),t.deleteTexture(f),t.deleteProgram(u.program),t.deleteProgram(d.program)}}}var Xe,tn,In,Bc,jc,Xc,Nd,qc,Dd,Cd,Pa=Qe(()=>{Hn();Uc();cn();Xe=8,tn=128,In=1,Bc=new Float32Array([0,0,0,0]),jc=new Float32Array([0,0,128/255,128/255]),Xc=new Float32Array([1]),Nd=new Float32Array([0,0,0,0]),qc=t=>(t%4+4)%4,Dd=.8,Cd=254});var Gc,Wc,Hc,Vc=Qe(()=>{Fr();Gc=`${Rn}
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
`,Wc=`#version 300 es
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
`,Hc=`${Rn}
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
`});function ls(t,e,n){let a=n.width,r=n.height,o=_e(t,{width:a,height:r,attachments:[{...Er(t,e),filter:t.NEAREST}]}),s=De(t,Ve,Gc,"extract");t.useProgram(s.program),t.uniform1i(s.loc.u_albedo,0),t.uniform1i(s.loc.u_aux,1);let i=De(t,Wc,Hc,"extract.light");t.useProgram(i.program),t.uniform2f(i.loc.u_bufSize,a,r);let l=new Float32Array(ss*Qo),c=[t.COLOR_ATTACHMENT0],f=0,u=t.createVertexArray(),d=t.createBuffer();return t.bindVertexArray(u),t.bindBuffer(t.ARRAY_BUFFER,d),t.bufferData(t.ARRAY_BUFFER,l.byteLength,t.STREAM_DRAW),t.enableVertexAttribArray(0),t.vertexAttribPointer(0,4,t.FLOAT,!1,Qo*4,0),t.vertexAttribDivisor(0,1),t.enableVertexAttribArray(1),t.vertexAttribPointer(1,3,t.FLOAT,!1,Qo*4,16),t.vertexAttribDivisor(1,1),t.bindVertexArray(null),t.bindBuffer(t.ARRAY_BUFFER,null),{target:o,get texture(){return o.tex[0]},render(p,x,F,_,g,S=0){if(f=0,o.bind(),t.disable(t.BLEND),t.useProgram(s.program),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,p),t.activeTexture(t.TEXTURE1),t.bindTexture(t.TEXTURE_2D,x),t.uniform2fv(s.loc.u_gain,F.gain),t.bindVertexArray(null),t.drawArrays(t.TRIANGLES,0,3),g<=0)return 1;let m=0;for(let h=0;h<g&&m<ss;h++){let M=_[h];if(!(M.intensity>0)||!(M.radius>0))continue;let y=M.gi;if(y!==void 0&&!(y>0))continue;let E=!!M.soft,B=E?Math.min(32,Math.max(4,M.radius*.3)):Math.min(4,Math.max(1.5,M.radius*.04)),b=M.x+S,V=M.y+S,j=M.intensity*F.lightGain*M.radius/B*(y===void 0?1:y),I=Math.min(a-1-B,Math.max(B+1,b)),P=Math.min(r-1-B,Math.max(B+1,V));if(I!==b||P!==V){let G=1-Math.sqrt((I-b)*(I-b)+(P-V)*(P-V))/M.radius;if(G<=0)continue;j*=G*G,b=I,V=P}let z=m*Qo;l[z]=b,l[z+1]=V,l[z+2]=B,l[z+3]=E?1:0,l[z+4]=M.color[0]*j,l[z+5]=M.color[1]*j,l[z+6]=M.color[2]*j,m++}return f=m,m===0?1:(t.enable(t.BLEND),t.blendFunc(t.ONE,t.ONE),t.colorMask(!0,!0,!0,!1),t.useProgram(i.program),t.bindVertexArray(u),t.bindBuffer(t.ARRAY_BUFFER,d),t.bufferSubData(t.ARRAY_BUFFER,0,l,0,m*Qo),t.drawArraysInstanced(t.TRIANGLE_STRIP,0,4,m),t.bindVertexArray(null),t.colorMask(!0,!0,!0,!0),t.disable(t.BLEND),2)},get lightsDrawn(){return f},copyFrom(p,x){t.bindFramebuffer(t.READ_FRAMEBUFFER,p.fbo),t.readBuffer(t.COLOR_ATTACHMENT0),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,o.fbo),t.drawBuffers(c),t.blitFramebuffer(x,x,x+a,x+r,0,0,a,r,t.COLOR_BUFFER_BIT,t.NEAREST),t.bindFramebuffer(t.READ_FRAMEBUFFER,null),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null)},dispose(){o.dispose(),t.deleteProgram(s.program),t.deleteProgram(i.program),t.deleteVertexArray(u),t.deleteBuffer(d)}}}var ss,Qo,Yc=Qe(()=>{Hn();Vc();ss=256,Qo=7});var yr,ba,Kc,kl=Qe(()=>{Fr();ea();yr=16,ba=8,Kc=`${Rn}
#define MAX_POINTS ${yr}
#define MAX_AREAS ${ba}
#define PT_TAPS 72
${zr}
${Vi}
${Ma}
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
`});function Qc(t,e,n){let a=n.width,r=n.height,o={...Er(t,e),filter:t.NEAREST},s=_e(t,{width:a,height:r,attachments:[o]}),i=_e(t,{width:a,height:r,attachments:[o]}),l=De(t,Ve,Kc,"composite"),c=l.loc;t.useProgram(l.program),t.uniform1i(c.u_albedo,0),t.uniform1i(c.u_aux,1),t.uniform1i(c.u_sunTex,2),t.uniform1i(c.u_giTex,3),t.uniform1i(c.u_shaftsTex,4),t.uniform1i(c.u_giDir,5),t.uniform1i(c.u_scene,6),t.uniform1i(c.u_darkMap,7),t.uniform1i(c.u_mat,8),t.uniform1i(c.u_matTab,9);let f=new Uint8Array(256),u=new Float32Array(4),d=new Float32Array(4),p=nn(t,{width:32,height:2,data:ml(f)}),x=dl(),F=()=>{let O=dl();O!==x&&(x=O,t.bindTexture(t.TEXTURE_2D,p),t.texSubImage2D(t.TEXTURE_2D,0,0,0,32,2,t.RGBA,t.UNSIGNED_BYTE,ml(f)))};t.uniform2f(c.u_invBuf,1/a,1/r);let _=new Float32Array(4),g=new Float32Array(4),S=new Float32Array(4),m=new Float32Array(yr*4),h=new Float32Array(yr*4),M=new Float32Array(yr*4),y=new Float32Array(yr),E=new Float32Array(Rr),B=new Float32Array(Rr),b=new Float32Array(Rr*4),V=new Float32Array(Rr*4),j=new Float32Array(Rr*4),I=new Float32Array(Jo),P=new Float32Array(Jo),z=new Float32Array(Jo),G=new Int32Array(Jo).fill(-1e9),$=0,U=NaN,q=null,w=!0;function v(O,D,ft,It){let _t=-1,Mt=0,Tt=-1,St=576;for(let Xt=0;Xt<Jo;Xt++){if($-G[Xt]>30){_t<0&&(_t=Xt);continue}let Qt=I[Xt]-O,te=P[Xt]-D,se=Qt*Qt+te*te;if(se<4)return G[Xt]!==$&&(z[Xt]=Math.min(1,z[Xt]+ft),G[Xt]=$,I[Xt]=O,P[Xt]=D),z[Xt];G[Xt]!==$&&se<St&&(St=se,Tt=Xt),G[Xt]<G[Mt]&&(Mt=Xt)}if(It)return-1;if(Tt>=0)return z[Tt]=Math.min(1,z[Tt]+ft),G[Tt]=$,I[Tt]=O,P[Tt]=D,z[Tt];if(_t<0&&G[Mt]===$)return 1;let Ut=_t>=0?_t:Mt;return I[Ut]=O,P[Ut]=D,z[Ut]=w||ft>=1?1:Math.min(1,ft),G[Ut]=$,z[Ut]}let A={candidates:0,used:0,budget:Tl,slots:yr,dropped:0,droppedIdx:new Int16Array(Rr),overCap:0},C=new Int16Array(Rr),W=new Float32Array(Rr),Y=new Set,H=new Float32Array(Rr),nt=0,T=O=>O.name||`${$d[O.kind]||"plain"} at view ${Math.round(O.x-1)},${Math.round(O.y-1)}`;function L(O,D,ft,It){if(Y.size>96)return;let _t=[],Mt=0;for(let Tt=0;Tt<2;Tt++)for(let St=0;St<D;St++){let Ut=O[A.droppedIdx[St]];if(!Ut.name!=(Tt===1))continue;let Xt=T(Ut);Y.has(Xt)||(Y.add(Xt),Mt++,_t.length<4&&_t.push(`"${Xt}" ${Math.round(H[St]*100)} %`))}Mt!==0&&console.warn(`[renderer] light budget: ${ft} analytic lights reach the view and ${It} are shown in full (env.lights.budget; important lights first, then nearest the view centre). Faded out: ${_t.join(", ")}${Mt>_t.length?`, +${Mt-_t.length} more`:""}. Mark the light that must stay { important: true }, merge small lights (a string of lamps = a few lights), drop fills, or raise env.lights.budget (max ${yr}). stats.lightBudget lists them.`)}let X=new Float32Array(3),Z=new Float32Array(4),st=new Int32Array(Xe*2),At=new Float32Array(Xe).fill(-10),Rt=new Float32Array(Xe*2).fill(1),Bt=new Float32Array(2),Dt=new Float32Array([1,1]),Et={internalFormat:t.R8,format:t.RED,type:t.UNSIGNED_BYTE,filter:t.LINEAR},et=nn(t,{width:1,height:1,data:new Uint8Array([255]),...Et}),Ot=null,rt=0,Lt=0,zt=-1,vt=new Float32Array(4),Gt=new Float32Array(4),wt={tex:et,u:vt,rect:Gt};function Wt(O){let D=O.darkMap;return!D||!D.on||!D.data||!(D.cols>0&&D.rows>0)||D.data.length<D.cols*D.rows?!1:(D.version===zt&&Ot||(t.activeTexture(t.TEXTURE7),t.pixelStorei(t.UNPACK_ALIGNMENT,1),!Ot||D.cols!==rt||D.rows!==Lt?(Ot&&t.deleteTexture(Ot),Ot=nn(t,{width:D.cols,height:D.rows,data:D.data,...Et}),rt=D.cols,Lt=D.rows):(t.bindTexture(t.TEXTURE_2D,Ot),t.texSubImage2D(t.TEXTURE_2D,0,0,0,rt,Lt,t.RED,t.UNSIGNED_BYTE,D.data)),t.pixelStorei(t.UNPACK_ALIGNMENT,4),zt=D.version),!0)}let Q=new Float32Array(4),ct=new Float32Array(4),ht=new Float32Array(4),lt=new Float32Array(4),at=new Float32Array(4),ut=new Float32Array(12),pt=ut,gt=ut.subarray(0,4),qt=ut.subarray(4,8),tt=ut.subarray(8,12);function Nt(O){let D=O.ctx,ft=D&&D.lights,It=O.pt;if(!ft||!D.scene||It[0]<=0)return 0;let _t=It[1],Mt=It[2],Tt=O.ptBreath[0],St=O.ptBreath[1],Ut=O.camI[0],Xt=O.camI[1],Qt=O.pool,te=O.ptTint,se=It[3]>=1?Math.min(yr,It[3]):Tl,ne=O.time[0],Vt=ne>U?(ne-U)*60:ne===U?0:1e6,ye=O.ptArrive>=0?O.ptArrive:Bd,we=ye>0?Vt/ye:1;D.env!==q&&(q=D.env,w=!0,G.fill(-1e9)),$++,U=ne;for(let Le=0;Le<ft.length;Le++){let Ht=ft[Le];Ht.kind===1&&Ht.intensity>0&&Ht.radius>0&&v(Ht.x+Ut,Ht.y+Xt,we,!0)}D.pointRampFrame=D.frame;let be=0,Se=0;for(let Le=0;Le<ft.length;Le++){let Ht=ft[Le];if(!(Ht.intensity>0)||!(Ht.radius>0)||Ht.kind!==1&&Ht.kind!==2&&Ht.kind!==3&&!(Qt[0]>0&&Ht.intensity>=Qt[2]&&Ht.radius>=24))continue;let Fe=Ht.intensity,J=Ht.radius,Ft=1;if(Ht.kind===1){let ce=v(Ht.x+Ut,Ht.y+Xt,we,!1),dn=ce*ce*(3-2*ce);Ht.ramp=dn,Fe*=dn,Tt>0&&(Fe*=1+Tt*Math.sin(St+(Ht.x+Ut)*.731+(Ht.y+Xt)*.377))}if(Ht.kind===2){let ce=O.spark;if(Fe=ce[0]*Math.min(1.6,Math.max(Ht.intensity,ce[2]*Math.min(1,Ht.intensity*10))),!(Fe>.004))continue;J=Ht.radius*ce[1],Ft=-1}else if(Ht.kind===3){if(Fe=Ht.intensity*O.glowL[0],J=Ht.radius*O.glowL[1],Ft=.001,!(Fe>.004))continue}else if(Ht.kind!==1&&(Fe=Qt[0]*Math.min(1.5,Ht.intensity),J=Ht.radius*Qt[1],Ft=0,!(Fe>.004)))continue;let $t=J*Mt;if(Ht.x<-$t||Ht.y<-$t||Ht.x>a+$t||Ht.y>r+$t)continue;if(be>=Rr){Se++;continue}let Zt=Ht.x-a*.5,Jt=Ht.y-r*.5;E[be]=Math.sqrt(Zt*Zt+Jt*Jt)-J+(Ht.kind===2?-4096:Ht.kind===1?0:Ht.kind===3?2048:4096)+(Ht.important?Gd:0),C[be]=Le;let he=Math.min(Ht.x+$t,a+$t-Ht.x),ue=Math.min(Ht.y+$t,r+$t-Ht.y);W[be]=Math.min(1,Math.min(he,ue)/Math.max(Ud,$t*.5)),B[be]=W[be]*(Ht.kind===1?Math.min(1,Ht.intensity*2):1);let xe=be*4,Yt=O.ptColor[3]>.5&&(Ht.kind===1||Ht.kind===2||Ht.kind!==3&&!(Qt[3]>.5))?O.ptColor:Ht.color;b[xe]=Ht.x,b[xe+1]=Ht.y,b[xe+2]=Math.max(1,J*_t),b[xe+3]=$t;let Ge=Ht.aspect;j[xe]=Ge>0?Ge:1,j[xe+1]=Ht.soft?1:0,j[xe+2]=0,j[xe+3]=0,V[xe]=Yt[0]*Fe*te[0],V[xe+1]=Yt[1]*Fe*te[1],V[xe+2]=Yt[2]*Fe*te[2],V[xe+3]=Ft,be++}let $e=be>se,ve=0,de=0;for(let Le=0;Le<be;Le++){let Ht=1,Fe=E[Le];if($e){let Zt=0;for(let Jt=0;Jt<be;Jt++){if(Jt===Le)continue;let he=(Fe-E[Jt])*(1/Pd)+.5;he>0&&(Zt+=B[Jt]*(he<1?he:1))}if(Ht=se-Zt,Ht<Zc&&W[Le]>=1&&(H[de]=Math.max(0,Ht),A.droppedIdx[de++]=C[Le]),!(Ht>.004))continue;Ht>1&&(Ht=1)}let J=ve<yr?ve:yr-1;if(ve>=yr&&Fe>=y[J]){$e&&Ht<Zc||(H[de]=0,A.droppedIdx[de++]=C[Le]);continue}for(;J>0&&y[J-1]>Fe;){y[J]=y[J-1];for(let Zt=0;Zt<4;Zt++)m[J*4+Zt]=m[(J-1)*4+Zt],h[J*4+Zt]=h[(J-1)*4+Zt],M[J*4+Zt]=M[(J-1)*4+Zt];J--}y[J]=Fe;let Ft=J*4,$t=Le*4;m[Ft]=b[$t],m[Ft+1]=b[$t+1],m[Ft+2]=b[$t+2],m[Ft+3]=b[$t+3],h[Ft]=V[$t]*Ht,h[Ft+1]=V[$t+1]*Ht,h[Ft+2]=V[$t+2]*Ht,h[Ft+3]=V[$t+3],M[Ft]=j[$t],M[Ft+1]=j[$t+1],M[Ft+2]=j[$t+2],M[Ft+3]=j[$t+3],ve<yr&&ve++}w=!1,A.candidates=be,A.used=ve,A.dropped=de,A.overCap=Se;let Pe=0;for(let Le=0;Le<de;Le++){let Ht=ft[A.droppedIdx[Le]];Pe=Math.imul(Pe^A.droppedIdx[Le]+1,16777619),Pe=Math.imul(Pe^Math.round(Ht.x),16777619),Pe=Math.imul(Pe^Math.round(Ht.y),16777619)}return de>0&&Pe!==nt&&L(ft,de,be,se),nt=Pe,Se>0&&!Y.has("#over")&&(Y.add("#over"),console.warn(`[renderer] light budget: more than ${Rr} analytic lights reach the view; ${Se} were ignored this frame. Merge small lights (a string of lamps = a few lights, not one each).`)),ve}return{target:s,scratch:i,pointStats:A,get texture(){return s.tex[0]},get dark(){return wt.tex=vt[3]>.5&&Ot?Ot:et,wt},get materials(){return t.activeTexture(t.TEXTURE9),F(),t.activeTexture(t.TEXTURE0),p},render(O,D,ft=0,It=s){It.bind(),t.disable(t.BLEND),t.useProgram(l.program);let _t=Nt(D);t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,O.gAlbedo),t.activeTexture(t.TEXTURE1),t.bindTexture(t.TEXTURE_2D,O.gAux),t.activeTexture(t.TEXTURE2),t.bindTexture(t.TEXTURE_2D,O.sun),t.activeTexture(t.TEXTURE3),t.bindTexture(t.TEXTURE_2D,O.gi),t.activeTexture(t.TEXTURE4),t.bindTexture(t.TEXTURE_2D,O.shafts),t.activeTexture(t.TEXTURE5),t.bindTexture(t.TEXTURE_2D,O.giDir||O.gi),t.activeTexture(t.TEXTURE6),t.bindTexture(t.TEXTURE_2D,_t>0?D.ctx.scene:O.gAlbedo);let Mt=D.darkU[3]>.5&&Wt(D);t.activeTexture(t.TEXTURE7),t.bindTexture(t.TEXTURE_2D,Mt&&Ot?Ot:et);let Tt=O.gMat;t.activeTexture(t.TEXTURE8),t.bindTexture(t.TEXTURE_2D,Tt||et),t.activeTexture(t.TEXTURE9),F(),t.bindTexture(t.TEXTURE_2D,p);let St=D.matK;u[0]=Tt&&O.matOn?1:0,u[1]=St?St[1]:.6,u[2]=St?St[2]:.3,u[3]=St?St[3]:0,t.uniform4fv(c.u_matK,u);{let Vt=D.grade,ye=D.tint,we=Math.max(.001,Vt[0]);d[0]=1/Math.max(.001,Vt[1]),d[1]=1/(we*Math.max(.001,ye[0])),d[2]=1/(we*Math.max(.001,ye[1])),d[3]=1/(we*Math.max(.001,ye[2])),t.uniform4fv(c.u_unlit,d)}if(Mt){let Vt=D.darkMap,ye=Vt.tile>0?Vt.tile:8;vt[0]=D.darkU[0],vt[1]=D.darkU[1],vt[2]=D.darkU[2],vt[3]=1,Gt[0]=Vt.x,Gt[1]=Vt.y,Gt[2]=1/(Vt.cols*ye),Gt[3]=1/(Vt.rows*ye),t.uniform4fv(c.u_darkRect,Gt),t.uniform3fv(c.u_giSky,D.giSkyL)}else vt[0]=0,vt[1]=0,vt[2]=1,vt[3]=0;t.uniform4fv(c.u_dark,vt),t.uniform4fv(c.u_ptDith,D.ptDith),t.uniform4fv(c.u_ptW,D.ptW),t.uniform4fv(c.u_poolQ,D.poolQ),t.uniform4fv(c.u_toe2,D.toe2),t.uniform4fv(c.u_ambL,D.ambL),t.uniform4fv(c.u_warm,D.warm);let Ut=D.skyLv;if(Ut[0]>.5){let Vt=a-2,ye=r-2,we=(Ut[2]>0?Ut[2]:D.skyGlow[2])*ye;Q[0]=D.skyTop[0],Q[1]=D.skyTop[1],Q[2]=D.skyTop[2],Q[3]=Ut[0],ct[0]=D.skyBottom[0],ct[1]=D.skyBottom[1],ct[2]=D.skyBottom[2],ct[3]=Ut[1],ht[0]=D.skyGlowColor[0],ht[1]=D.skyGlowColor[1],ht[2]=D.skyGlowColor[2],ht[3]=Ut[3],lt[0]=D.skyGlow[0]*Vt,lt[1]=D.skyGlow[1]*ye,lt[2]=1/Math.max(1,D.skyGlow[2]*ye),lt[3]=1/Math.max(1,we),at[0]=D.skyGlowPar||0,at[1]=D.skyGlowParY||0,at[2]=ye,at[3]=0,t.uniform4fv(c.u_skyB,ct),t.uniform4fv(c.u_skyG,ht),t.uniform4fv(c.u_skyP,lt),t.uniform4fv(c.u_skyQ,at),Ut[3]>.5&&t.uniform3fv(c.u_skyRamp,D.skyRamp)}else Q[3]=0;t.uniform4fv(c.u_skyA,Q),t.uniform2f(c.u_camera,D.camI[0],D.camI[1]);let Xt=D.cls;Xt?(t.uniform1fv(c.u_clsZ,Xt.z),t.uniform1i(c.u_clsWorld,Xt.world),t.uniform1i(c.u_clsSky,Xt.sky),t.uniform1i(c.u_clsCount,Xt.count),t.uniform2iv(c.u_clsScroll,Xt.scroll),t.uniform2fv(c.u_clsPar,Xt.par),t.uniform2fv(c.u_camRange,Xt.camRange),t.uniform2fv(c.u_farPar,Xt.farPar)):(t.uniform1fv(c.u_clsZ,At),t.uniform1i(c.u_clsWorld,0),t.uniform1i(c.u_clsSky,-1),t.uniform1i(c.u_clsCount,1),st[0]=D.camI[0]-1,st[1]=D.camI[1]-1,t.uniform2iv(c.u_clsScroll,st),t.uniform2fv(c.u_clsPar,Rt),t.uniform2fv(c.u_camRange,Bt),t.uniform2fv(c.u_farPar,Dt));let Qt=!!O.frozen&&!!Xt&&D.frz[2]>.5;Z[0]=Qt?D.frz[0]:0,Z[1]=Qt?D.frz[1]:0,Z[2]=Qt?1:0,Z[3]=0,t.uniform4fv(c.u_frz,Z),Qt&&t.uniform4fv(c.u_frzBand,D.frzBand),t.uniform1i(c.u_frzCls,Qt&&D.frzOverlay&&Xt.far>=0?Xt.far:-1),t.uniform4fv(c.u_giFar,D.giFar),t.uniform3fv(c.u_ambNear,Mt?D.ambNear0:D.ambNear),t.uniform3fv(c.u_ambFar,Mt?D.ambFar0:D.ambFar),t.uniform3fv(c.u_sunColor,Mt?D.sunColor0:D.sunColor),t.uniform3fv(c.u_ambNearF,D.farAmbNear),t.uniform3fv(c.u_ambFarF,D.farAmbFar),t.uniform3fv(c.u_sunColorF,D.farSun),t.uniform4fv(c.u_sun,D.sun),_[0]=D.gi[0],_[1]=D.gi[1],_[2]=D.gi[2],_[3]=O.giDir?D.gi[3]:0,t.uniform4fv(c.u_gi,_),t.uniform4fv(c.u_light,D.light),t.uniform3fv(c.u_fogNear,D.fogNear),t.uniform3fv(c.u_fogFar,D.fogFar),t.uniform4fv(c.u_fog,D.fog),g[0]=D.fog2[0]===D.fog2[0]?D.fog2[0]:D.camI[1]+(r-2),g[1]=D.fog2[1],g[2]=D.fog2[2],g[3]=D.fog2[3],t.uniform4fv(c.u_fog2,g),t.uniform3fv(c.u_shaft,D.shaft),t.uniform4fv(c.u_shaftCol,D.shaftCol),t.uniform4fv(c.u_shaftQ,D.shaftQ),t.uniform4fv(c.u_far,D.far),t.uniform4fv(c.u_far2,D.far2),t.uniform4fv(c.u_misc,D.misc);let te=Qt?D.frzBeam:D.ctx&&D.ctx.shaftBeam;te&&te[0]>.5?(pt[0]=te[1],pt[1]=te[2],pt[2]=te[3],pt[3]=te[4],pt[4]=te[5],pt[5]=te[6],pt[6]=te[7],pt[7]=te[8],pt[8]=te[9],pt[9]=te[10],pt[10]=te[11],pt[11]=te[12]):pt[0]=0,t.uniform4fv(c.u_beamA,gt),t.uniform4fv(c.u_beamB,qt),t.uniform4fv(c.u_beamC,tt);let se=D.frame;if(se[3]>0){let Vt=D.grade,ye=D.tint,we=Math.max(.001,Vt[1]),be=Math.max(.001,Vt[0]);for(let Se=0;Se<3;Se++){let $e=(Xd(se[Se])-.5)/we+.5;S[Se]=jd(Math.min(1,Math.max(0,$e)))/(be*Math.max(.001,ye[Se]))}S[3]=se[3]}else S[3]=0;t.uniform4fv(c.u_frame,S),t.uniform1i(c.u_ptCount,_t),t.uniform4fv(c.u_actor,D.actor),t.uniform4fv(c.u_toe,D.toe);let ne=Math.min(ba,D.areaCount|0);if(t.uniform1i(c.u_areaCount,ne),ne>0&&(t.uniform4fv(c.u_area,D.area),t.uniform4fv(c.u_areaCol,D.areaCol),t.uniform4fv(c.u_areaK,D.areaK),t.uniform3fv(c.u_areaLv,D.areaLv)),t.uniform4fv(c.u_rimCol,D.rimCol),D.rimCol[3]>.5){t.uniform4fv(c.u_rim,D.rim),t.uniform4fv(c.u_rimK,D.rimK),t.uniform4fv(c.u_rimP,D.rimP);let Vt=D.playExt;t.uniform4i(c.u_rimExt,Vt[0]-D.camI[0]+1,Vt[1]-D.camI[1]+1,Vt[2]-D.camI[0]+1,Vt[3]-D.camI[1]+1)}if(t.uniform4fv(c.u_fogL,D.fogL),t.uniform4fv(c.u_fogLK,D.fogLK),_t>0){t.uniform4fv(c.u_ptPos,m),t.uniform4fv(c.u_ptCol,h),t.uniform4fv(c.u_ptExt,M),t.uniform3fv(c.u_ptT,D.ptT);let Vt=D.ptV,ye=D.pt[0];X[0]=Vt[0]*ye,X[1]=Vt[1]*ye,X[2]=Vt[2]*ye,t.uniform3fv(c.u_ptV,X),t.uniform4fv(c.u_ptOpt,D.ptOpt),t.uniform4fv(c.u_ptQ,D.ptQ),t.uniform3fv(c.u_ptNear,D.ptNear),t.uniform2fv(c.u_ptN,D.ptN)}return t.uniform1f(c.u_giRange,O.giRange|0),t.uniform1i(c.u_mode,ft),t.bindVertexArray(null),t.drawArrays(t.TRIANGLES,0,3),t.activeTexture(t.TEXTURE8),t.bindTexture(t.TEXTURE_2D,null),t.activeTexture(t.TEXTURE7),t.bindTexture(t.TEXTURE_2D,null),t.activeTexture(t.TEXTURE6),t.bindTexture(t.TEXTURE_2D,null),t.activeTexture(t.TEXTURE0),It.tex[0]},dispose(){s.dispose(),i.dispose(),Ot&&t.deleteTexture(Ot),t.deleteTexture(et),t.deleteTexture(p),t.deleteProgram(l.program)}}}var ti,Tl,Pd,Ud,Rr,Bd,Jo,jd,Xd,qd,$d,Zc,Gd,Sl=Qe(()=>{Hn();kl();Pa();ea();ti=Object.freeze({normal:0,fog:1,light:2,haze:3}),Tl=12,Pd=96,Ud=48,Rr=64,Bd=9,Jo=48,jd=t=>t<=.04045?t/12.92:Math.pow((t+.055)/1.055,2.4),Xd=t=>t<=0?0:t<=.0031308?t*12.92:1.055*Math.pow(t,1/2.4)-.055,qd=Object.freeze({plain:0,point:1,spark:2,glow:3}),$d=["plain","point","spark","glow"],Zc=.25,Gd=-8192});var Jc,cs,El,zl,ei,tf,ef,nf,Fl,rf,af,of,sf,lf,cf,ff=Qe(()=>{Fr();Jc=0,cs=1,El=2,zl=3,ei=4,tf=5,ef=6,nf=7,Fl=9,rf=8,af=10,of=11,sf=12,lf=`#version 300 es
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
${Ma}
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
`});var hf,ni,Ir,uf,ri,Ll=Qe(()=>{Hn();cn();ff();hf=6,ni=26,Ir=ni*4,uf=(t,e)=>{let n=e<=0?0:e>=1?255:e*255+.5|0;return(t>>16&255|t&65280|(t&255)<<16|n<<24)>>>0},ri=class{constructor(e=2048){this._cap=e,this._buf=new ArrayBuffer(e*Ir),this._f=new Float32Array(this._buf),this._u=new Uint32Array(this._buf),this.count=0,this.lastCount=0,this._gain=1,this._flags=0,this._air=!1,this._on=0,this._clear=0,this.skipAir=!1,this._vs=new Float32Array(13),this._ss=new Float32Array(5),this._hs=new Float32Array(5),this._cs=new Float32Array(10),this._ms=new Float32Array(12),this._readsScene=!1,this._sceneCopy=null,this._dummy=null,this._resetVeil(),this._gl=null,this._prog=null,this._vao=null,this._vbo=null,this._bufW=0,this._bufH=0}resetStyle(){return this._gain=1,this._flags=0,this._air=!1,this._on=0,this._clear=0,this._resetVeil(),this}_resetVeil(){let e=this._vs;e[0]=24,e[1]=24,e[2]=3,e[3]=.6,e[4]=.5,e[5]=1,e[6]=0,e[7]=.25,e[8]=Math.atan2(-1,-1),e[9]=0,e[10]=0,e[11]=0,e[12]=0;let n=this._ss;n[0]=.6,n[1]=1,n[2]=.6,n[3]=1,n[4]=0;let a=this._hs;a[0]=1,a[1]=32,a[2]=.3,a[3]=1,a[4]=0;let r=this._cs;r[0]=22,r[1]=22,r[2]=1,r[3]=.3,r[4]=.25,r[5]=1,r[6]=1,r[7]=1,r[8]=0,r[9]=0;let o=this._ms;o[0]=1,o[1]=1,o[2]=.35,o[3]=1,o[4]=0,o[5]=0,o[6]=0,o[7]=0,o[8]=0,o[9]=0,o[10]=0,o[11]=0}mirrorStyle(e){let n=this._ms;if(e.row!==void 0&&(n[0]=Math.max(1,Math.round(e.row))),e.jitter!==void 0&&(n[1]=Math.max(0,e.jitter)),e.gap!==void 0&&(n[2]=Math.max(0,Math.min(1,e.gap))),e.stretch!==void 0&&(n[3]=Math.max(.05,e.stretch)),e.src!==void 0){let a=e.src;a&&a.length>=2?(n[4]=Math.max(1,hn(Math.min(a[0],a[1]))),n[5]=Math.max(1,hn(Math.max(a[0],a[1])))):(n[4]=0,n[5]=0)}return e.seed!==void 0&&(n[6]=e.seed|0),e.axis!==void 0&&(n[7]=e.axis==="x"?1:0),e.dx!==void 0&&(n[8]=Math.round(e.dx)),e.fade!==void 0&&(n[9]=Math.max(0,Math.min(1,e.fade))),e.smear!==void 0&&(n[10]=Math.max(0,Math.round(e.smear))),e.depth!==void 0&&(n[11]=Math.max(0,e.depth)),this}mirror(e,n,a,r,o,s=16777215,i=1,l=0){if(!(a>0)||!(r>0)||!(i>0))return this;let c=this._ms,f=this._put(sf,e,n,e+a,n+r,o,s,i,Math.floor(l),c[6]);if(f<0)return this;let u=this._f;return u[f+10]=c[0],u[f+11]=c[1],u[f+12]=c[2],u[f+13]=c[3],u[f+14]=c[4],u[f+15]=c[5],u[f+16]=c[7],u[f+17]=c[8],u[f+18]=c[9],u[f+19]=c[10],u[f+20]=c[11],this._readsScene=!0,this}shimmerStyle(e){let n=this._hs;return e.row!==void 0&&(n[0]=Math.max(1,Math.round(e.row))),e.cell!==void 0&&(n[1]=Math.max(0,e.cell)),e.edge!==void 0&&(n[2]=Math.max(0,e.edge)),e.parallax!==void 0&&(n[3]=e.parallax),e.seed!==void 0&&(n[4]=e.seed|0),this}causticStyle(e){let n=this._cs;return e.cell!==void 0&&(typeof e.cell=="number"?(n[0]=e.cell,n[1]=e.cell):(n[0]=e.cell[0],n[1]=e.cell[1])),e.width!==void 0&&(n[2]=Math.max(.5,e.width)),e.grain!==void 0&&(n[3]=e.grain),e.edge!==void 0&&(n[4]=e.edge),e.fade!==void 0&&(n[5]=e.fade[0],n[6]=e.fade[1]),e.parallax!==void 0&&(n[7]=e.parallax),e.seed!==void 0&&(n[8]=e.seed|0),this}shimmer(e,n,a,r,o=1,s=0){if(!(a>0)||!(r>0)||!(o>=.5)||this.skipAir)return this;let i=this._put(af,e,n,e+a,n+r,o,0,1,s,this._hs[4]);if(i<0)return this;let l=this._f,c=this._hs;return l[i+10]=c[0],l[i+11]=c[1],l[i+12]=c[2],l[i+13]=c[3],this._readsScene=!0,this}caustic(e,n,a,r,o,s=1,i=0){if(!(a>0)||!(r>0)||!(s>0))return this;let l=this._cs,c=this._put(of,e,n,e+a,n+r,l[2],o,s,i,l[8]);if(c<0)return this;let f=this._f;return f[c+10]=l[0],f[c+11]=l[1],f[c+12]=l[3],f[c+13]=l[4],f[c+14]=l[5],f[c+15]=l[6],f[c+16]=l[7],this}veilStyle(e){let n=this._vs;return e.cell!==void 0&&(typeof e.cell=="number"?(n[0]=e.cell,n[1]=e.cell):(n[0]=e.cell[0],n[1]=e.cell[1])),e.levels!==void 0&&(n[2]=Math.max(1,Math.min(15,Math.round(e.levels)))),e.grain!==void 0&&(n[3]=e.grain),e.edge!==void 0&&(n[4]=e.edge),e.parallax!==void 0&&(n[5]=e.parallax),e.shade!==void 0&&(n[6]=e.shade),e.dither!==void 0&&(n[7]=e.dither),e.light!==void 0&&(n[8]=Math.atan2(e.light[1],e.light[0])),e.wrap!==void 0&&(n[9]=Math.max(0,Math.round(e.wrap))),e.seed!==void 0&&(n[10]=e.seed|0),e.core!==void 0&&(n[11]=Math.max(0,Math.min(1,e.core))),e.turn!==void 0&&(n[12]=e.turn==="axis"?NaN:+e.turn||0),this}streakStyle(e){let n=this._ss;return e.gap!==void 0&&(n[0]=e.gap),e.jitter!==void 0&&(n[1]=e.jitter),e.taper!==void 0&&(n[2]=e.taper),e.row!==void 0&&(n[3]=Math.max(1,Math.round(e.row))),e.dir!==void 0&&(n[4]=e.dir==="right"?1:e.dir==="up"?2:e.dir==="left"?3:0),this}style(e){if(e.air!==void 0&&(this._air=!!e.air),e.on!==void 0){let a=e.on;this._on=a&&a.length>=2?Math.max(1,hn(Math.min(a[0],a[1])))*256+Math.max(1,hn(Math.max(a[0],a[1]))):0}e.absorb!==void 0&&(this._clear=1-Math.max(0,Math.min(1,e.absorb)));let n=this._flags;return e.blend!==void 0&&(n=n&-65281|(e.blend==="add"?256:e.blend==="mix"?512:0)),e.lit!==void 0&&(n=n&-65537|(e.lit?65536:0)),e.onMat!==void 0&&(n=n&-131073|(e.onMat?131072:0)),e.z!==void 0&&(n=n&16777215|(e.z>0?hn(e.z):0)<<24),e.gain!==void 0&&(this._gain=e.gain),this._flags=n>>>0,this}clear(){return this.count=0,this._readsScene=!1,this}_next(){if(this.count===this._cap){let e=this._cap*2,n=new ArrayBuffer(e*Ir);new Uint32Array(n).set(this._u),this._buf=n,this._f=new Float32Array(n),this._u=new Uint32Array(n),this._cap=e}return this.count++*ni}_put(e,n,a,r,o,s,i,l,c=0,f=0){if(this._air&&this.skipAir)return-1;let u=this._next(),d=this._f,p=this._u;d[u]=n,d[u+1]=a,d[u+2]=r,d[u+3]=o,d[u+4]=s,d[u+5]=this._gain,d[u+6]=c,d[u+7]=f,p[u+8]=uf(i,l),p[u+9]=(this._flags|e)>>>0;for(let x=10;x<ni;x++)d[u+x]=0;return d[u+22]=this._on,d[u+24]=this._clear,(this._flags&65280)===512&&(this._readsScene=!0),u}veil(e,n,a,r,o,s=1,i=0,l=0){return this._veil(ef,e,n,a,r,o,s,i,l)}veilRect(e,n,a,r,o,s=1,i=0,l=0){return this._veil(nf,e+a/2,n+r/2,a/2,r/2,o,s,i,l)}plume(e,n,a,r,o,s,i,l=1,c=0,f=0,u=0,d=0){if(!(l>0)||!(o>0||s>0))return this;let p=this._veilRec(Fl,e,n,a,r,i,l,u,d);if(p>=0){let x=this._f;x[p+18]=o,x[p+19]=s,x[p+20]=c,x[p+21]=f,x[p+25]!==x[p+25]&&(x[p+25]=Math.atan2(a-e,r-n))}return this}_veilRec(e,n,a,r,o,s,i,l,c){let f=this._vs,u=this._put(e,n,a,r,o,f[8],s,i,l,c+f[10]*997);if(u<0)return u;let d=this._f;return d[u+10]=f[0],d[u+11]=f[1],d[u+12]=f[2]+16*f[9],d[u+13]=f[3],d[u+14]=f[4],d[u+15]=f[5],d[u+16]=f[6],d[u+17]=f[7],d[u+23]=f[11],d[u+25]=f[12]!==f[12]&&e!==Fl?0:f[12],u}_veil(e,n,a,r,o,s,i,l,c){return!(i>0)||!(r>0)||!(o>0)?this:(this._veilRec(e,n,a,r,o,s,i,l,c),this)}streak(e,n,a,r,o,s=1,i=0,l=0){if(!(s>0)||!(a>0)||!(r>0))return this;let c=this._put(rf,e,n,a,r,this._ss[4],o,s,i|0,Math.floor(l));if(c<0)return this;let f=this._f,u=this._ss;return f[c+10]=u[0],f[c+11]=u[1],f[c+12]=u[2],f[c+13]=u[3],this}tri(e,n,a,r,o,s,i,l=1){return l>0&&this._put(ei,e,n,a,r,0,i,l,o,s),this}quad(e,n,a,r,o,s,i,l,c,f=1){return f<=0?this:(this._put(ei,e,n,a,r,0,c,f,o,s),this._put(ei,e,n,o,s,0,c,f,i,l),this)}poly(e,n,a=1,r=e.length>>1){if(a<=0||r<3)return this;let o=e[0],s=e[1];for(let i=1;i+1<r;i++)this._put(ei,o,s,e[i*2],e[i*2+1],0,n,a,e[i*2+2],e[i*2+3]);return this}band(e,n,a,r,o,s,i,l=1){let c=a-e,f=r-n,u=Math.sqrt(c*c+f*f);if(l<=0||u<1e-6)return this;let d=-f/u,p=c/u,x=o*.5,F=s*.5;return this.quad(e+d*x,n+p*x,a+d*F,r+p*F,a-d*F,r-p*F,e-d*x,n-p*x,i,l)}ring(e,n,a,r,o,s=1,i=1){return s>0&&a>0&&r>0&&this._put(tf,e,n,a,r,0,o,s,i>0?i:1,0),this}star(e,n,a,r,o=1,s=1){if(!(o>0))return this;let i=Math.floor(e),l=Math.floor(n),c=s>=2?2:1,f=Math.max(0,Math.round(a));if(this.rect(i,l,c,c,r,o),f<1)return this;let u=Math.ceil(f/2),d=f-u;if(this.rect(i-u,l,u,c,r,o).rect(i+c,l,u,c,r,o),this.rect(i,l-u,c,u,r,o).rect(i,l+c,c,u,r,o),d>0){let p=o*.5;this.rect(i-f,l,d,c,r,p).rect(i+c+u,l,d,c,r,p),this.rect(i,l-f,c,d,r,p).rect(i,l+c+u,c,d,r,p)}return this}ellipse(e,n,a,r,o,s=1){return a>0&&r>0?this.ring(e,n,a,a,o,s,r/a):this}glow(e,n,a,r,o=1,s=2){return a>0&&o>0&&this._put(Jc,e,n,a,s,0,r,o),this}rect(e,n,a,r,o,s=1){return a<0&&(e+=a,a=-a),r<0&&(n+=r,r=-r),a>0&&r>0&&s>0&&this._put(cs,e,n,e+a,n+r,0,o,s),this}line(e,n,a,r,o,s,i=1){if(i<=0)return this;if(o<1.5){let l=a-e,c=r-n;if(Math.abs(l)>=Math.abs(c)?l<0:c<0){let f=e;e=a,a=f,f=n,n=r,r=f}this._put(El,e,n,a,r,0,s,i)}else this._put(El,e,n,a,r,o*.5,s,i);return this}circle(e,n,a,r,o=1){return o<=0?this:a<.75?this.point(e,n,1,r,o):(this._put(zl,e,n,a,0,0,r,o),this)}point(e,n,a,r,o=1){if(o<=0)return this;let s=a<1?1:Math.round(a),i=Math.floor(e-(s-1)*.5),l=Math.floor(n-(s-1)*.5);return this._put(cs,i,l,i+s,l+s,0,r,o),this}pixel(e,n,a,r=1){return this.point(e,n,1,a,r)}points(e,n){if(this._air&&this.skipAir)return this;let a=this._flags,r=this._gain;for(let o=0,s=0;o<n;o++,s+=hf){let i=e[s+4];if(!(i>0))continue;let l=this._next(),c=this._f,f=this._u,u=e[s+2],d=cs;if(e[s+5]>=.5&&u*.5>=.75)d=zl,c[l]=e[s],c[l+1]=e[s+1],c[l+2]=u*.5,c[l+3]=0;else{let p=e[s+5]>=.5||u<1?1:Math.round(u),x=(p-1)*.5,F=Math.floor(e[s]-x),_=Math.floor(e[s+1]-x);c[l]=F,c[l+1]=_,c[l+2]=F+p,c[l+3]=_+p}c[l+4]=0,c[l+5]=r,c[l+6]=0,c[l+7]=0,f[l+8]=uf(e[s+3]|0,i),f[l+9]=(a|d)>>>0;for(let p=10;p<ni;p++)c[l+p]=0;c[l+22]=this._on,c[l+24]=this._clear,(a&65280)===512&&(this._readsScene=!0)}return this}init(e,n){this._gl=e,this._bufW=n.width,this._bufH=n.height;let a=this._prog=De(e,lf,cf,"fx");e.useProgram(a.program),e.uniform1i(a.loc.u_aux,0),e.uniform1i(a.loc.u_sun,1),e.uniform1i(a.loc.u_giTex,2),e.uniform1i(a.loc.u_darkMap,3),e.uniform1i(a.loc.u_scene,4),e.uniform1i(a.loc.u_mat,5),e.uniform1i(a.loc.u_matTab,6),this._dummy=nn(e,{width:1,height:1,data:new Uint8Array(4)}),e.uniform2f(a.loc.u_bufSize,n.width,n.height),e.uniform2f(a.loc.u_invBuf,1/n.width,1/n.height),this._vao=e.createVertexArray(),this._vbo=e.createBuffer(),e.bindVertexArray(this._vao),e.bindBuffer(e.ARRAY_BUFFER,this._vbo),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,4,e.FLOAT,!1,Ir,0),e.vertexAttribDivisor(0,1),e.enableVertexAttribArray(1),e.vertexAttribPointer(1,4,e.FLOAT,!1,Ir,16),e.vertexAttribDivisor(1,1),e.enableVertexAttribArray(2),e.vertexAttribPointer(2,4,e.UNSIGNED_BYTE,!0,Ir,32),e.vertexAttribDivisor(2,1),e.enableVertexAttribArray(3),e.vertexAttribIPointer(3,4,e.UNSIGNED_BYTE,Ir,36),e.vertexAttribDivisor(3,1),e.enableVertexAttribArray(4),e.vertexAttribPointer(4,4,e.FLOAT,!1,Ir,40),e.vertexAttribDivisor(4,1),e.enableVertexAttribArray(5),e.vertexAttribPointer(5,4,e.FLOAT,!1,Ir,56),e.vertexAttribDivisor(5,1),e.enableVertexAttribArray(6),e.vertexAttribPointer(6,4,e.FLOAT,!1,Ir,72),e.vertexAttribDivisor(6,1),e.enableVertexAttribArray(7),e.vertexAttribPointer(7,4,e.FLOAT,!1,Ir,88),e.vertexAttribDivisor(7,1),e.bindVertexArray(null),e.bindBuffer(e.ARRAY_BUFFER,null)}flush(e,n,a){let r=this._gl,o=this.count,s=this._prog;if(this.lastCount=o,!r||!s||o===0)return 0;let i=this._readsScene?this._copyScene(r,e):null;e.bind(),r.enable(r.BLEND),r.blendFunc(r.ONE,r.ONE_MINUS_SRC_ALPHA),r.colorMask(!0,!0,!0,!1),r.useProgram(s.program),r.activeTexture(r.TEXTURE0),r.bindTexture(r.TEXTURE_2D,n.gAux),r.activeTexture(r.TEXTURE1),r.bindTexture(r.TEXTURE_2D,n.sun),r.activeTexture(r.TEXTURE2),r.bindTexture(r.TEXTURE_2D,n.gi),r.uniform2f(s.loc.u_origin,a.camI[0]-1,a.camI[1]-1),r.uniform2f(s.loc.u_camF,a.camF[0],a.camF[1]),r.uniform3fv(s.loc.u_ambient,a.ambNear),r.uniform3fv(s.loc.u_sunColor,a.sunColor),r.uniform4fv(s.loc.u_gi,a.gi),r.uniform1f(s.loc.u_giRange,n.giRange|0);let l=n.dark;return l&&l.tex?(r.activeTexture(r.TEXTURE3),r.bindTexture(r.TEXTURE_2D,l.tex),r.uniform4fv(s.loc.u_dark,l.u),r.uniform4fv(s.loc.u_darkRect,l.rect)):r.uniform4f(s.loc.u_dark,0,0,1,0),r.activeTexture(r.TEXTURE4),r.bindTexture(r.TEXTURE_2D,i||this._dummy),r.activeTexture(r.TEXTURE5),r.bindTexture(r.TEXTURE_2D,n.gMat||this._dummy),r.activeTexture(r.TEXTURE6),r.bindTexture(r.TEXTURE_2D,n.matTab||this._dummy),r.activeTexture(r.TEXTURE0),r.bindVertexArray(this._vao),r.bindBuffer(r.ARRAY_BUFFER,this._vbo),r.bufferData(r.ARRAY_BUFFER,this._cap*Ir,r.STREAM_DRAW),r.bufferSubData(r.ARRAY_BUFFER,0,this._u,0,o*ni),r.drawArraysInstanced(r.TRIANGLE_STRIP,0,4,o),r.bindVertexArray(null),r.colorMask(!0,!0,!0,!0),r.disable(r.BLEND),o}_copyScene(e,n){let a=this._sceneCopy;if(!a||a.width!==n.width||a.height!==n.height){a&&a.dispose(),e.bindFramebuffer(e.FRAMEBUFFER,n.fbo);let r=e.getFramebufferAttachmentParameter(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.FRAMEBUFFER_ATTACHMENT_COMPONENT_TYPE),o=e.getFramebufferAttachmentParameter(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.FRAMEBUFFER_ATTACHMENT_RED_SIZE),s=r===e.FLOAT?o>16?{internalFormat:e.RGBA32F,format:e.RGBA,type:e.FLOAT}:{internalFormat:e.RGBA16F,format:e.RGBA,type:e.HALF_FLOAT}:{internalFormat:e.RGBA8,format:e.RGBA,type:e.UNSIGNED_BYTE};a=this._sceneCopy=_e(e,{width:n.width,height:n.height,attachments:[s]})}return e.bindFramebuffer(e.READ_FRAMEBUFFER,n.fbo),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,a.fbo),e.blitFramebuffer(0,0,n.width,n.height,0,0,n.width,n.height,e.COLOR_BUFFER_BIT,e.NEAREST),e.bindFramebuffer(e.FRAMEBUFFER,null),a.tex[0]}dispose(){let e=this._gl;e&&(this._sceneCopy&&(this._sceneCopy.dispose(),this._sceneCopy=null),this._dummy&&(e.deleteTexture(this._dummy),this._dummy=null),this._prog&&e.deleteProgram(this._prog.program),this._vao&&e.deleteVertexArray(this._vao),this._vbo&&e.deleteBuffer(this._vbo),this._prog=null,this._vao=null,this._vbo=null,this._gl=null)}}});var df,Rl,mf,pf,xf,yf=Qe(()=>{Fr();df=`${Rn}
${zr}
${Ma}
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
`});function Mf(t,e,n){let a=n.width,r=n.height,o=_e(t,{width:a,height:r,attachments:[{filter:t.LINEAR}]}),s=_e(t,{width:a,height:r,attachments:[{filter:t.LINEAR}]}),i=De(t,Ve,df,"grade"),l=i.loc;t.useProgram(i.program),t.uniform1i(l.u_hdr,0),t.uniform1i(l.u_bloom,1),t.uniform1i(l.u_aux,2),t.uniform1i(l.u_palA,3),t.uniform1i(l.u_palB,4),t.uniform1i(l.u_lutA,5),t.uniform1i(l.u_lutB,6),t.uniform1i(l.u_albedo,7),t.uniform2f(l.u_invBuf,1/a,1/r);let c=De(t,Ve,xf,"debugview"),f=c.loc;t.useProgram(c.program),t.uniform1i(f.u_albedo,0),t.uniform1i(f.u_aux,1),t.uniform1i(f.u_tex,2),t.uniform2f(f.u_invBuf,1/a,1/r);let u=nn(t,{width:1,height:1,depth:1,data:new Uint8Array([0,0,0,255])}),d=nn(t,{width:1,height:1,data:new Uint8Array([0,0,0,255])}),p=new Float32Array(4),x=new Float32Array(1),F=new Float32Array(4),_=new Float32Array(4),g=new Float32Array(4),S=new Map,m=new Set;function h(y){if(y==null)return null;let E=S.get(y);if(E!==void 0)return E;let B=bl(y);if(!B)return m.has(y)||(m.add(y),console.warn(`[lut] palette "${String(y)}" is not registered \u2014 passing colours through`)),null;let b=B.size,V={lut:nn(t,{width:b,height:b,depth:b,data:B.data}),pal:nn(t,{width:256,height:1,data:B.palette}),size:b,buildMs:B.buildMs};return S.set(y,V),t.bindTexture(t.TEXTURE_3D,null),t.bindTexture(t.TEXTURE_2D,null),V}function M(y,E){t.uniform1fv(y.u_clsZ,E.z),t.uniform1i(y.u_clsWorld,E.world),t.uniform1i(y.u_clsSky,E.sky),t.uniform1i(y.u_clsCount,E.count)}return{target:o,scratch:s,get texture(){return o.tex[0]},resolve:h,render(y,E,B,b,V,j,I=o,P=null){let z=j?h(b.palette):null,G=z&&b.opts[1]>0?h(b.paletteB):null;I.bind(),t.disable(t.BLEND),t.useProgram(i.program),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,y),t.activeTexture(t.TEXTURE1),t.bindTexture(t.TEXTURE_2D,E),t.activeTexture(t.TEXTURE2),t.bindTexture(t.TEXTURE_2D,B),t.activeTexture(t.TEXTURE3),t.bindTexture(t.TEXTURE_2D,z?z.pal:d),t.activeTexture(t.TEXTURE4),t.bindTexture(t.TEXTURE_2D,G?G.pal:d),t.activeTexture(t.TEXTURE5),t.bindTexture(t.TEXTURE_3D,z?z.lut:u),t.activeTexture(t.TEXTURE6),t.bindTexture(t.TEXTURE_3D,G?G.lut:u),t.activeTexture(t.TEXTURE7),t.bindTexture(t.TEXTURE_2D,P||d),_[0]=P&&b.land?b.land[0]:0,_[1]=b.land?b.land[1]:0,_[2]=b.land?b.land[2]:0,t.uniform4fv(l.u_land,_),t.uniform4fv(l.u_grade,b.grade),t.uniform3fv(l.u_tint,b.tint),p[0]=b.opts[0],p[1]=b.opts[1],p[2]=z?G?2:1:0,p[3]=b.opts[3],t.uniform4fv(l.u_opts,p);let $=b.post;return F[0]=$?$[0]:0,F[1]=$?$[1]:b.grade[3],F[2]=b.frame?b.frame[3]:0,b.ctx&&b.ctx.bloomQuantized&&(F[0]=0),F[3]=b.ptQ?1:0,t.uniform4fv(l.u_post,F),t.uniform2iv(l.u_clsAnchor,V.anchor),M(l,V),t.bindVertexArray(null),t.drawArrays(t.TRIANGLES,0,3),t.activeTexture(t.TEXTURE5),t.bindTexture(t.TEXTURE_3D,null),t.activeTexture(t.TEXTURE6),t.bindTexture(t.TEXTURE_3D,null),I.tex[0]},renderDebug(y,E,B,b,V,j=1,I=o){return I.bind(),t.disable(t.BLEND),t.useProgram(c.program),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,E),t.activeTexture(t.TEXTURE1),t.bindTexture(t.TEXTURE_2D,B),t.activeTexture(t.TEXTURE2),t.bindTexture(t.TEXTURE_2D,b),t.uniform1i(f.u_view,Rl[y]||Rl.linear),x[0]=j,t.uniform1fv(f.u_gain,x),g[0]=1,g[1]=mf,g[2]=pf,t.uniform4fv(f.u_lview,g),M(f,V),t.bindVertexArray(null),t.drawArrays(t.TRIANGLES,0,3),I.tex[0]},dispose(){o.dispose(),s.dispose(),t.deleteProgram(i.program),t.deleteProgram(c.program),t.deleteTexture(u),t.deleteTexture(d);for(let y of S.values())y&&(t.deleteTexture(y.lut),t.deleteTexture(y.pal));S.clear()}}}var wf=Qe(()=>{Hn();yf();uo()});function ho(t,e){let n=t&&t.loop>0?+t.loop:0;return n>0&&e>0?n/Math.max(1,Math.round(n/e)):e}function Il(t={}){let e=Math.PI/180,n=Te(t.unit),a=(t.azimuth??110)*e,r=Math.min(90,Math.max(0,t.elevation??45)),o=r*e,s=!!t.behind,i=Math.sin(o),l=Math.cos(o),c=m=>Math.round(m*1e6)/1e6+0,f=[c(-Math.cos(a)),c(Math.sin(a))],u=t.color?[t.color[0],t.color[1],t.color[2]]:null,d=t.intensity??1,p=i>.001?Math.min(3,l/i):3,x=t.face!==void 0?Math.min(1,Math.max(0,t.face)):bf(r,s),F=s?.9:.6+.35*l,_=t.length??n.len(90)*p*(s?1.5:1),g=t.caster??Math.min(n.len(48),t.length!==void 0?t.length*48/90:n.len(48)*Math.max(.25,p)),S={sun:{enabled:!0,dir:f,face:c(x),wrap:c(F),shadowLength:c(_),cast:{dist:c(Math.min(2*n.len(160),(t.length??n.len(160))*Math.max(.25,p))),casterDist:c(Math.max(0,g)),casterThrow:c(Math.max(0,t.throw??Math.max(.25,p))),actorDist:c(t.actor??n.len(24)*Math.min(1,Math.max(.75,p)))}}};return u&&(S.sun.color=u),t.intensity!==void 0&&(S.sun.intensity=d),s&&(S.rim={plane:!0,dir:f,gain:c(1.2*d),width:2},u&&(S.rim.color=u)),S}function bf(t=45,e=!1){let n=Math.sin(Math.min(90,Math.max(0,t))*(Math.PI/180));return e?.3+.15*n:.35+.65*n}function Ol(t){if(!t||!t.palette)return"";let e=t.lights?+t.lights.dither:NaN,n=t.grade?+t.grade.dither:NaN,a=[];return e>Gr.lights&&a.push(`lights.dither ${e} is over ${Gr.lights}`),n>Gr.grade&&a.push(`grade.dither ${n} is over ${Gr.grade}`),a.length?`dither: ${a.join(" and ")} with a palette set: the seam between two palette entries becomes a stipple of single px across every lit surface. Keep lights.dither \u2264 ${Gr.lights} and grade.dither \u2264 ${Gr.grade}; steps round a lamp are cured by ramps that hold the lamp-lit tones and by lights.wobble 0.1\u20130.4, not by a wider dither.`:""}var gf,Wr,Gr,_a=Qe(()=>{fe();gf=Object.freeze([["palette","null","registered palette name or a STABLE colour array; null = no snap","24\u201396 colours as hue ramps"],["paletteB / paletteMix","null / 0","second palette and cross-fade 0..1",""],["grade.exposure","1","multiplies the lit image before the shoulder","0.8\u20131.2"],["grade.contrast","1","contrast about 0.5 (sRGB)","0.9\u20131.1"],["grade.saturation","1","0 = grey","0.75\u20131.1"],["grade.tint","[1,1,1]","multiplies the image (keep ~neutral: tint shifts every material)",""],["grade.shoulder","0.6","identity below, soft roll-off to 1 above","0.5\u20130.8"],["grade.dither","0.03","width of the dithered seam between two palette entries (0 hard, 1 full ordered gradient); wide dither reads as a checker at 1\xD7. Past 0.06 with a palette set the renderer says so once (ditherNotice)","0\u20130.06"],["grade.ditherFar","0","the same behind the play plane [bg]","0"],["grade.bands","0","> 0: light quantised to that many perceptual bands before shading","0"],["sky.top / sky.bottom","[.03,.03,.03] / [.05,.05,.05]","sky gradient (unlit; \xD7 sky.gain) [bg]",""],["sky.gain","1","sky brightness [bg]","0.5\u20131.5"],["sky.glow {x,y,radius,color}",".5, .1, .6, black","glow blob (x, y view fractions; radius of the view height) [bg]","radius 0.45\u20130.6"],["sky.glow {levels,dither,radiusY,ramp}","3 when sky.glow is given, else 0; 0.2, = radius, \u2013","the glow as 1\u20134 FLAT levels, layer-anchored dither, ellipse, colour per level [bg]. levels > 0 REBUILDS the gradient px the sky pass wrote (z 1.0) from these numbers; a px whose albedo is not that gradient (a painted sky layer, a kit drawn on the sky plane) keeps it, so a sky you painted whole needs no sky.glow block (or levels 0)","levels 3, dither 0.2"],["well {x, y?, parallax}","\u2013, \u2013, 0.25","anchor the glow / shaft source in FAR-LAYER px (y for scenes that scroll vertically) [bg]",""],["ambient.near / ambient.far","[.3,.3,.3] / [.4,.4,.4]","fill at z = FRONT \u2192 at the last background band","near 0.05\u20130.3, far 0.1\u20130.45"],["ambient.bg1 / bg2 / bg3","\u2013","a background band's own constant ambient [bg]",""],["ambient.ceiling","\u2013 (silent)","true, or the share of the key the fill must stay under (0.5): ONE console line per scene when ambient.near is past it \u2014 the key = the sun + the strongest light of the frame; past half of it lit and shaded sides sit under a stop apart (flat light). stats.ambientCeiling holds fill / key for every env, asked or not","true while lighting a scene"],["ambient.form","0","the fill comes from the sky: a facet facing up gets (1 + form) of it, one facing down (1 \u2212 form). The form a mass keeps where no key reaches (in shade, and behind the play plane where the GI is one constant) [rigid]","0.4\u20130.7 with relief normals"],["fgLight","0.1","share of key / GI the framing foreground (z < frameZ) gets","0\u20130.2"],["sun.enabled","true","key light on",""],["sun.dir","[0.35, 0.94]","direction the light TRAVELS (x right, y down)","mostly down"],["sun.color / sun.intensity","white / 1 (0.6 without a sun block)","key light","intensity 0\u20131.6"],["sun.wrap","0.6","normal wrap of the key (face + wrap\xB7N\xB7L)","0.3\u20130.9; relief 0.9\u20131"],["sun.face","1","share of the key a CAMERA-FACING px gets (flat normal); a facet tilted away gets face \xD7 nz. < 1 = tops, ledges and lit flanks carry the key, faces sit in half light (high suns). FIGURES TAKE IT TOO: a flat-drawn mover is all camera-facing px, so every px of it gets exactly face \xD7 the key (one tone per colour, never a split) and it sits in the same half light as the walls round it. A figure whose ramp was picked for the full key reads a step dark under face < 1: lift it with env.actorLight, or pass keyLight({ face: 1 })","noon 0.35\u20130.5; 1 elsewhere"],["sun.shadowLength / softness / bias / slack / maxDist","90 / .5 / .012 / .75 / 48","depth-offset shadows (shadowLength and maxDist are px that scale with the frame)",""],["sun.casterMin / casterClamp / farFade / shadowStrength",".24 / Z.HERO / [WALL+.015, bgStart] / 1","who casts; receivers fade before the background",""],["sun.cast {dist, floor, floorFar, near, spread, soak, topDist}","160, .2, .55, [40,88], .06, [2.5,6], = dist","play-plane cast shadow (umbra floor, steps by distance; spread = the half-tone band at a shadow's edge, 2 \xD7 spread \xD7 distance px wide and drawn from where that is a whole px: within 0.5 / spread px of its caster a shadow is crisp, so a short one is all umbra; spread 0 = crisp at any distance)","floor 0.18\u20130.25, floorFar ~0.55"],["sun.cookie {scale, contrast, speed, coverage, softness, wind, fps, far}","140, 0 (off), 0, .55, .5, [1,.25], 12, 0","dappled light patches (contrast > 0 turns them on; speed > 0 makes the scene boil)","contrast \u2264 0.3, speed 0"],["sun.cookie {kind, aspect, farAspect}","'dapple', 1.5, 3","kind 'cloud' = CLOUD SHADOW, the key that is SEEN to move: a few large masses (scale px wide, scale / aspect tall) in two flat levels (umbra + a half-tone band `softness` wide) that TRANSLATE by whole px (wind \xD7 speed), so a shadow slides and nothing boils. Evaluated at the px's own layer position: with `far` > 0 the planes behind show it too (each at its own scale and speed \xD7 its parallax, squashed by farAspect: shadows lying on a sea, a plain), moving in time only, never with the camera [bg, rigid]. The dapple (default) is leaf light: it morphs, and at contrast < 0.3 its drift changes a few px in a hundred. stats.key.cloud says which","contrast 0.3\u20130.45, scale 200\u2013300, speed 4\u201310, far 0.5\u20130.8"],["sun.cast {casterDist, self}","48, true","FORM CASTERS: a play-plane solid painted with occ OCC_CAST (176; gfx/pixelbuf.js) keeps its own light \u2014 the key never shades it with its own body \u2014 and throws its shadow at most casterDist px: nothing more than casterDist px from a form caster is shaded by it, on the ground or on another form caster. casterDist is ONE length for every form caster of the frame, the CAP: under it each caster throws as far as its own body runs along the light (the casterThrow row), so a low prop's shadow is as long as the prop is tall and only a mass taller than the cap reaches it. keyLight() writes the cap from the elevation (48 up to 45\xB0, 28 at 60\xB0, 13 at 75\xB0, never under 12; its `caster` option sets it outright). A thing whose shadow must be longer than the cap, or lie apart from its body, leaves the per-frame cast: a thin thing held off the ground (a rail, a bar on posts) is painted occ 0 with contact shade (paint/rimbake.js bakeOcclusion), a standing mass gets its own baked cast (bakeCast with its `length` and `perByte`). For a mass with its own normals over what it shades (a hull, an envelope, a tank, a boulder); ground and ledges stay occ 255. self false = every solid is a form caster. A low sun with occ 255 masses otherwise puts each mass and everything `dist` px behind it in umbra","casterDist 12\u201364"],["sun.cast.casterThrow","1 (0 with a casterDist of your own)","px of shadow a FORM CASTER throws per px of its OWN BODY along the light, up to casterDist. The cast reads a silhouette, so the body behind the face that looks at a receiver stands for the caster's height: a bar 2 px thick throws 2 px \xD7 casterThrow, a prop 9 px tall 9 px \xD7 casterThrow, a tall mass the whole casterDist, and a rounded body a rounded shadow. An upright throws from its FOOT by the body straight above it: a pole 2 px thick under a side key throws a line as long as it is tall \xD7 casterThrow from its foot (beside its length only its thickness \xD7 casterThrow). keyLight() writes cot(elevation), 0.25 \u2026 3 (1.28 at 38\xB0, 1 at 45\xB0, 0.58 at 60\xB0; its `throw` option sets it outright). A COVER is exempt: an awning, a porch roof, a roof over an open side painted occ OCC_COVER (192; gfx/pixelbuf.js) shades everything within casterDist px down-light of it however thin it is. 0 = no such limit for any form caster, and that is what an env gets that sets casterDist itself and no casterThrow (the length it names is thrown by every form caster). Not applied with self false","0.25\u20133; 0 for the plain sweep"],["sun.cast.actorDist","\u2013 (no cap of its own)","px a MOVER throws its shadow: every px the frame drew that is not the play layer's own (a figure, a carried prop, a Batch platform). Caps the depth-offset shadow (a figure onto the wall behind it) and the cast march (a Batch solid) alike; the scene's own relief keeps shadowLength / maxDist / cast.dist. keyLight() sets it (24 px \xD7 the frame unit, less under a high key), so a low key that runs the scene's shadows long leaves a figure a short one. Needs the play layer's caster map (the renderer builds it for every scene)","12\u201332 \xD7 the frame unit"],["sun.farShadowAir","1","share of the shafts and area pools (env.areas) that still lands on a background px in FULL baked key shade (needs sun.farShadow). They are added after the key, so at 1 they lift a baked shade back to the plane's mid value [bg, rigid]","0.2\u20130.5"],["fog.keepShade","0","share of the haze taken off a background px in FULL baked key shade (needs sun.farShadow; mark door voids, deep undersides, the lee of a mass with paintKeyShade / castKeyShade): the darks of a far plane survive a daylight haze [bg, rigid]","0.4\u20130.7"],["rim {plane, minThick}","false, 10","the rim as a LIT PLANE (plane: true \u2014 ask for this one): an edge that faces the light along x is round(width \xD7 |dir.x|) px wide, one that faces it along y round(width \xD7 |dir.y|) (width default 2 here: 2 px where the edge faces the key squarely, 1 where it grazes it), and only a mass at least minThick px thick, into the mass and along the edge, takes it: posts, poles, crate lips, ropes, nets and grass keep their own colour. The foreground takes none unless fg is given (true / 'all'). solid defaults to 0.3; undithered and under the bloom threshold like the line. stats.key.rim = 3","width 2, minThick 8\u201314, gain 1\u20132.5"],["sun.farWell / farWellRange","0 / [.05,.35]","farWell > 0 WITH env.shafts: background layers get the key only where the frozen shaft haze amount passes farWellRange (the well). 0 = the key reaches every far layer. Without a shafts block the gate is off (a warning says so); a well with no visible haze = shafts.intensity 0 [bg]","0; 1 with a well"],["sun.farShadow","\u2013 (off)","key share left in a baked KEY SHADE behind the play plane: on background layers the occ byte becomes how deep a px sits in the key's shadow (paint/surface.js castKeyShade, paintKeyShade). The px keeps its relief and the fill, so the shaded part stays a form [bg, rigid]","0.1\u20130.25"],["litClamp","0.7","the brightest channel a non-emissive px reaches (the colour is scaled down whole, hue kept): keeps lit surfaces under the hot palette entries. White under a warm SUN needs 1\u20131.1, or it stops at a light grey and snaps to whatever pale entry is nearest; white under a warm LAMP is the lamp case (at 1\u20131.1 its pool sits near white and takes the ramp's own top steps)","0.42\u20130.7 lamps (on white 0.6\u20130.8); 1\u20131.1 sunlit white"],["warmCap {clamp, knee, ratio}","off (clamp .45, knee .6, ratio [1.15,1.6])","light whose r/g is in ratio stops at clamp through a shoulder",""],["emissiveGain","0.5","self-brightness of emissive pixels (albedo \xD7 emis \xD7 4 \xD7 gain)","0.25\u20131"],["gi.intensity","1","scale of the bounce / emitter light","0.6\u20131.4"],["gi.emissiveGain","1","how strongly emissive pixels light the scene","1\u20133 (small emitters need more)"],["gi.bgGain","0.3","emitters on background layers, relative",""],["gi.lightGain","0.35","addLight() disc gain",""],["gi.sky / gi.skyBelow","[0,0,0] / 1","skylight radiance and its share from below (world-space sky map)","outdoors 0.1\u20130.25; closed 0"],["gi.far","0.55","constant GI behind the play plane = sky \xD7 far [bg]",""],["gi.depthFalloff / normal / dirSign","2 / .7 / 1","GI behind the wall, normal response, direction sign",""],["gi.absorption / bounce / solidDepth / emitMin / opaqueAt / emitterOpacity / bgOpacity",".008 / 1 / 4 / .02 / .5 / .1 / 0","transport details (passes/gi.js)","solidDepth 6\u201312 in caves"],["gi.cadence / cadenceFrom / lowPool / edgeFade","2 / 0 / 1 / 0","perf knobs",""],["fog {near, far, density, start}","[.21]\xD73, [.52]\xD73, .825 (0 without a block), .46","depth fog behind the play plane only; the defaults give 24 / 48 / 70 % at z .68 / .80 / .92 [bg]","bg1 ~20\u201325 %, bg2 ~45 %, bg3 ~75 %"],["fog.hue","0","share of the material's own hue the fog colour takes on (its luma unchanged): a warm far mass in bright daylight stays warm and lighter instead of going to the fog's grey-blue [bg, rigid]","0.4\u20130.6 high-key daylight"],["fog.form","0","share of the key's MODELLING (lit facets brighter, shaded facets darker than a flat face) kept through the depth fog: the fog veils the body, the form stays [bg, rigid]","0.4\u20130.7 with relief normals behind"],["fog {heightFalloff, baseY, heightRange, mist, mistScale, mistSpeed, mistFps, emissiveCut}","0, view bottom, view height, 0, 90, 6, 10, 0","height fog, quantised mist (no drift when rigid), far emitters cut through [bg]","mist \u2264 0.05"],["shafts.enabled / mode / dir / origin","true when env.shafts is given, else off / auto / sun.dir / \u2013","god rays (parallel or radial); FROZEN per scene in scrolling scenes [bg]","parallel"],["shafts.color / intensity / gain","[1,1,1] / .75 / 1","haze colour and strength [bg]","intensity 0.3\u20131"],["shafts.sky","1","share of the haze added over SKY px (z 255). Over a painted sky the haze draws its own discs and arcs round the source: 0\u20130.2 keeps it on the far layers only [bg]","0\u20130.2 over a painted sky"],["shafts.decay / density / zNear / zFar / zFrame",".985 / 1.5 / .5 / .95 / .2","march reach and the volume's depth range [bg]","decay 0.96\u20130.99"],["shafts.occlusion / midOcclusion / softness / sourceDepth / farGain / glowWeight / skyLum",".4 / .15 / .4 / 20 / .9 / 1 / 0","volume definition [bg]",""],["shafts.source {x, y, radius, radiusY, power} / sources[\u22642]","sky.glow","bright source region; radiusY \u226B radius + power 2 = flat-topped column [bg]",""],["shafts.streak {scale|count, contrast, speed, parallax, sway, breathe}","{36, .26, 0, .1, 0, 0}","beam structure (frozen at t = 0 when rigid) [bg]","contrast \u2264 0.3"],["shafts.levels / levelTop","3 / .9","haze resolved to flat levels with binary beam edges at full res [bg]","levels 3"],["shafts.peak / peakNear / peakRange","1 / 1 / [.45,.95]","frozen-light resolve: mean vs brightest moment per layer pixel [bg]",""],["shafts.noise / motes / fps / anchor / overlay","0 / 0 / 12 / world / \u2013","dust variation along the beams, mote sparkle, beam animation steps per second (0 = continuous), what the half-res grid is locked to ('world' | 'screen'). overlay: 'far' breaks the rigid rule on purpose: only for seeing a rigid check fail [bg]",""],["bloom.enabled / threshold / knee / intensity","true / .95 / .5 / 1.6","glow source and strength","threshold 0.9\u20131.2, intensity 1\u20133"],["bloom.radius / halo / tight / emissive / sky / max / gain","10 / .1 / 1.4 / .8 / .1 / 6 / 1",'shape of the glow (a wide halo on small emitters draws a flat "soap bubble")',"radius 10, halo 0.1"],["bloom.quant / hyst / half / dither / ditherFar",".05 / .2 / 0 / 0 / 0","glow as flat levels with hysteresis (no flicker between palette steps)","quant 0.05"],["bloom.land / landGain / landMax",".85 / 4 / 1.5","share of the glow that lands on a surface as light on its material (\xD7 albedo \xD7 landGain, \u2264 landMax \xD7 the plain add): bricks round a lamp brighten in their own hue, joints stay dark. Sky, emitters: plain add. 0 = a flat veil (grey / violet discs over dark walls)","land .85; 0 only for a lens-glare look"],["bloom.glow {gain, radius, window, threshold, knee, points, step, stepDither}","{1.8, 8, 10, .02, .04, true, 0, 0}","a light's presence in the air: wide smooth halo round 'point' lights' emitters","gain \u2264 2, radius 6\u201310"],["lights.enabled / k","true / 3","analytic surface term of addLight kinds point / spark / glow / pools","k 2\u20134"],["lights.falloff / cutoff / steps",".55 / 2 / [[.635,1.1],[.32,.42],[.15,.15]]","u = e^(\u2212d / (falloff\xB7radius)) \u2192 value through steps; cut at cutoff\xB7radius",""],["lights.levels / fade","0 / .4","flat levels of the falloff (0 smooth, \u22121 three hard steps); fade end. Flat levels on a standing light = hard concentric discs","levels 0"],["lights.color / tint / tintNear","own / [1,1,1] / [1,1,1]","one colour for every point / spark light; multiplier; extra tint near the light",""],["lights.soak / shadow / free / normal / stride","28 / 6 / 3 / .3 / 2","occlusion march: soak = px a light fades over INSIDE the solid it touches; shadow = px over which it fades through OTHER solids (bigger = lighter shadows); free = px passed for free; normal = how much a surface facing the light gains (bumps, bevels, tilted blocks)","speckle: shadow 2, soak 40; figures by a lamp: shadow 12\u201316"],["lights.penumbra","0","soft occluder shadows: two more rays to the light's edges (\xB1 penumbra \xD7 distance) \u2014 the shadow of an occ 255 solid gets a half-tone band that widens away from it instead of a stepped hard wedge (3\xD7 the march cost of point / glow lights)","0.15\u20130.25 by shelves, beams, props"],["lights.shadowMin","0","least share of a point light that gets through other solids: the floor of every occluder shadow (an occ 255 figure by a lamp throws a readable shadow, not a black cone)","0.25\u20130.45"],["lights.dither / wobble / wobbleScale",".02 / .4 / 9","world-anchored dither seam and noise that bends the falloff contours (0 / 0 = the palette draws contour RINGS round every light). A dither past 0.02 stipples every lamp pool with single px: with a palette set the renderer says so once (ditherNotice); break rings with wobble and with ramps that hold the lamp-lit tones instead","dither \u2264 0.02, wobble 0.1\u20130.4"],["lights.breath / breathPeriod / arrive / budget",".02 / 4.2 / 9 / 12","slow swell of point lights; ticks to come on; lights shown in full (past it the furthest from the view centre fade: addLight({ important: true }) keeps one, the renderer names the faded ones once)","breath \u2264 0.03"],["loop","0 (off)","seamless-loop length in seconds: every time-driven period (lights.breathPeriod, shafts.streak.swayPeriod / breathePeriod) snaps to a divisor of it and every drift (fog.mistSpeed, sun.cookie.speed, shafts.streak.speed, shaft noise) stops. Time-driven fields otherwise: breath 4.2 s, sway 24 s, breathe 6.5 s","the clip length (films / GIF loops)"],["lights.spark {k, reach, lit, self, levels, dither, wobble}","{.5, 1.5, .12, .2, 3, .1, .35}","small carried light; weak on the HERO band (its carrier)","levels 3"],["lights.glow {k, reach}","{1, .6}","kind 'glow': own colour, lit scenes too",""],["lights.pool {enabled, k, reach, min, own, normal, levels, dither, wobble}","{true, 2.2, 1.8, .2, true, .55, 0, 0, = lights.wobble}","'plain' lights as pools of light in a dark scene","k 2\u20132.5"],["dark / darkGain","0 / 1","darkness of the play plane + foreground (\xD7 setDarkMap map)","0\u20130.95"],["darkAmbient","0.6","share of the fill that dims with darkness (rest = floor that keeps form)","0.6\u20130.85"],["darkFar / darkFarGain / darkFarRate","= dark / 1 / 3.5","constant darkness behind the play plane, eased per second [bg]",""],["toe","\u2013","[r,g,b] darkest lit tone (soft max) or [r,g,b,K] fading lift","K 5"],["toeAlbedo","\u2013","[gain, refLuma, low]: toe follows albedo (dark keeps form)","[0.3, 0.014, 0]"],["actorLight","\u2013","least light an actor-band pixel (HERO \u2026 ACTOR) receives","open-shade level"],["frame","\u2013","[r,g,b] or {color, z}: EVERY px nearer than z (default .18: NEAR and FORE) outputs this one flat colour \u2014 no light, bloom, dither or detail. A near layer that must show lit detail goes past z (or set z lower)","the palette's darkest ink; z .1\u2013.18"],["areas / areaGlow {color, gain, levels, spread, height}","\u2013 / {[.2,.2,.2], 1, [1,.55,.25], 1, 110}","columns of glow rising from world points, in each layer's own px [bg]",""],["areas[] {x, y, w, h, color, gain, shape, falloff, onMaterial, level}","\u2264 8; color / gain = areaGlow's, column, 1, 0, 1","one SPILL of light onto everything behind the play plane, placed in each layer's own px at the point's home camera (rigid: keep x, y fixed, e.g. a lamp's pivot, never its swinging bob). shape 'column' rises from (x, y); 'pool' is an ellipse w \xD7 h round it. gain multiplies areaGlow.gain; falloff = share kept per background band further back (wall 1, bg1 f, bg2 f\xB2, bg3 f\xB3, sky f\u2074); onMaterial = share that lands \xD7 the layer's albedo (sky px: plain); level 0..1 is held to 8 steps (a lamp that kindles) [bg]","pool w 80\u2013160; falloff 0.6\u20130.8; onMaterial 0.5\u20131"],["areaGlow.wobble","0.25","how far a layer-anchored noise bends the edge of a 'pool' spill (0 = clean ellipses) [bg, rigid]","0.15\u20130.3"],["rim {dir, width, color, gain, emissive, glow, fg}","\u2013 (off); sun.dir, 1, sun.color, 1, 0, 0, true","light from BEHIND on silhouette edges: a play-plane or foreground px whose neighbour toward the light (dir = the way the light TRAVELS, snapped to 8 ways; 1\u20134 px) is a background layer or the sky adds albedo \xD7 color \xD7 gain. emissive / glow: + that share of the neighbour's own emissive light / of the area glow there (light bleeding through). fg false = play plane only. With env.frame the flat band takes the rim too. Receivers are never behind the play plane","gain 0.4\u20131.5, width 1; glow \u2264 1"],["rim {line, solid, bloom}","false, 0.5, false","the rim as ONE UNBROKEN LINE (line: true; also on when solid or bloom is given; off by default: an env with only rim {width, color, gain} gets the plain albedo \xD7 color \xD7 gain rim): the share `solid` of it is the light's own colour whatever the albedo under it (an ink outline or a flat black frame px takes it too; albedo alone leaves a dotted edge), a rim px is never dithered by the grade, and it stops just under bloom.threshold, so gain is free of the bloom (bloom true = let it glow; a blooming rim slides its halo over the planes behind). Without line = albedo \xD7 color \xD7 gain only, dithered: a dotted edge wherever the edge px is dark. fg 'all' = a foreground px takes the rim against the play plane too (rope coils, caps of a fore frame in front of a lit deck), not only against the background. A rim for the planes BEHIND the play plane is baked: paint/rimbake.js bakeRim","solid 0.4\u20130.8; gain 1\u20133"],["fog.layers {bg1, bg2, bg3: {density, amount, color}}","\u2013 (the one fog curve)","a background band's own fog: density = fog.density for that band, or amount = its fog share 0..1 outright; color = one flat fog colour for it (else fog.near \u2192 fog.far). One haze step per plane [bg, rigid]","amount .2 / .45 / .7"],["occlusion {fill, key}","0.6, 0.3","how far a px's baked ao byte (paint/rimbake.js bakeOcclusion: contact and crevice darkening from the forms, on any plane) dims the fill and the key (and lamps). 0, 0 = the ao byte is ignored [rigid: a constant of the layer's own px]","fill 0.4\u20130.8, key 0.2\u20130.4"],["dof {focus, range, strength}","\u2013 (off); the middle of the play band, its half depth + .02, 0.6","depth of field on the play band and foreground ONLY: a px mixes toward the mean of its 3 \xD7 3 neighbours of the same scroll layer by strength \xD7 how far its z lies outside focus \xB1 range (full at 2 \xD7 range). Only out-of-focus px of the same layer are tapped: silhouettes stay crisp; background softness is baked into the layers, never blurred here","strength 0.4\u20130.8"]]);Wr=(t,e)=>t&&t.loop>0?0:e;Gr=Object.freeze({lights:.02,grade:.06})});var _f,vf,kf=Qe(()=>{Fr();_f=`#version 300 es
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
`});var Nl,Ua,va,ai,Dl=Qe(()=>{Hn();kf();Nl=13,Ua=Nl*4,va=1024,ai=class{constructor(e,n,a=1024){this.width=e,this.height=n,this._cap=a,this._buf=new ArrayBuffer(a*Ua),this._f=new Float32Array(this._buf),this._u=new Uint32Array(this._buf),this.count=0,this.lastCount=0,this._cx0=0,this._cy0=0,this._cx1=e,this._cy1=n,this._atlasH=256,this._atlas=new Uint8Array(va*this._atlasH),this._entries=new WeakMap,this._shelfX=0,this._shelfY=0,this._shelfH=0,this._dirty=!0,this._warnedFull=!1,this._gl=null,this._prog=null,this._vao=null,this._vbo=null,this._tex=null,this._texH=0,this.target=null}clear(){return this.count=0,this.unclip(),this}_next(){if(this.count===this._cap){let e=this._cap*2,n=new ArrayBuffer(e*Ua);new Uint32Array(n).set(this._u),this._buf=n,this._f=new Float32Array(n),this._u=new Uint32Array(n),this._cap=e}return this.count++*Nl}_put(e,n,a,r,o,s,i,l,c){let f=this._next(),u=this._f;u[f]=e,u[f+1]=n,u[f+2]=a,u[f+3]=r,u[f+4]=o,u[f+5]=s,u[f+6]=i,u[f+7]=0,u[f+8]=this._cx0,u[f+9]=this._cy0,u[f+10]=this._cx1,u[f+11]=this._cy1;let d=c<=0?0:c>=1?255:c*255+.5|0;this._u[f+12]=(l>>16&255|l&65280|(l&255)<<16|d<<24)>>>0}rect(e,n,a,r,o,s=1){a<0&&(e+=a,a=-a),r<0&&(n+=r,r=-r);let i=Math.round(e),l=Math.round(n),c=Math.round(e+a),f=Math.round(n+r);return c>i&&f>l&&s>0&&this._put(i,l,c-i,f-l,0,0,0,o,s),this}px(e,n,a,r=1){return r>0&&this._put(Math.round(e),Math.round(n),1,1,0,0,0,a,r),this}bitmap(e,n,a,r,o,s,i=1,l=1){if(!e||i<=0||n<=0||a<=0)return this;let c=this._entries.get(e);if((!c||c.w!==n||c.h!==a)&&(c=this._add(e,n,a),!c))return this;let f=l<1?1:Math.round(l);return this._put(Math.round(r),Math.round(o),n*f,a*f,c.x,c.y,f,s,i),this}clip(e,n,a,r){return this._cx0=Math.round(e),this._cy0=Math.round(n),this._cx1=Math.round(e+a),this._cy1=Math.round(n+r),this}unclip(){return this._cx0=0,this._cy0=0,this._cx1=this.width,this._cy1=this.height,this}invalidate(e){let n=this._entries.get(e);return n&&this._copy(e,n),this}_add(e,n,a){if(n>va||e.length<n*a)return console.warn("[ui] bitmap too large or shorter than w*h \u2014 skipped"),null;for(this._shelfX+n>va&&(this._shelfY+=this._shelfH,this._shelfX=0,this._shelfH=0);this._shelfY+a>this._atlasH;){if(this._atlasH>=4096)return this._warnedFull||(this._warnedFull=!0,console.warn("[ui] bitmap atlas is full")),null;let o=new Uint8Array(va*this._atlasH*2);o.set(this._atlas),this._atlas=o,this._atlasH*=2,this._dirty=!0}let r={x:this._shelfX,y:this._shelfY,w:n,h:a};return this._shelfX+=n,a>this._shelfH&&(this._shelfH=a),this._entries.set(e,r),this._copy(e,r),r}_copy(e,n){let a=this._atlas;for(let o=0;o<n.h;o++){let s=(n.y+o)*va+n.x;for(let i=0;i<n.w;i++)a[s+i]=e[o*n.w+i]?255:0}let r=this._gl;r&&this._tex&&!this._dirty&&(r.bindTexture(r.TEXTURE_2D,this._tex),r.pixelStorei(r.UNPACK_ROW_LENGTH,va),r.pixelStorei(r.UNPACK_SKIP_PIXELS,n.x),r.pixelStorei(r.UNPACK_SKIP_ROWS,n.y),r.texSubImage2D(r.TEXTURE_2D,0,n.x,n.y,n.w,n.h,r.RED,r.UNSIGNED_BYTE,a),r.pixelStorei(r.UNPACK_ROW_LENGTH,0),r.pixelStorei(r.UNPACK_SKIP_PIXELS,0),r.pixelStorei(r.UNPACK_SKIP_ROWS,0),r.bindTexture(r.TEXTURE_2D,null))}init(e){this._gl=e,this.target=_e(e,{width:this.width,height:this.height,attachments:[{filter:e.LINEAR}]});let n=this._prog=De(e,_f,vf,"ui");e.useProgram(n.program),e.uniform1i(n.loc.u_atlas,0),e.uniform2f(n.loc.u_viewSize,this.width,this.height),this._vao=e.createVertexArray(),this._vbo=e.createBuffer(),e.bindVertexArray(this._vao),e.bindBuffer(e.ARRAY_BUFFER,this._vbo),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,4,e.FLOAT,!1,Ua,0),e.vertexAttribDivisor(0,1),e.enableVertexAttribArray(1),e.vertexAttribPointer(1,4,e.FLOAT,!1,Ua,16),e.vertexAttribDivisor(1,1),e.enableVertexAttribArray(2),e.vertexAttribPointer(2,4,e.FLOAT,!1,Ua,32),e.vertexAttribDivisor(2,1),e.enableVertexAttribArray(3),e.vertexAttribPointer(3,4,e.UNSIGNED_BYTE,!0,Ua,48),e.vertexAttribDivisor(3,1),e.bindVertexArray(null),e.bindBuffer(e.ARRAY_BUFFER,null),this._tex=null,this._texH=0,this._dirty=!0}_uploadAtlas(){let e=this._gl;this._tex&&this._texH!==this._atlasH&&(e.deleteTexture(this._tex),this._tex=null),this._tex?(e.bindTexture(e.TEXTURE_2D,this._tex),e.texSubImage2D(e.TEXTURE_2D,0,0,0,va,this._atlasH,e.RED,e.UNSIGNED_BYTE,this._atlas)):(this._tex=nn(e,{width:va,height:this._atlasH,internalFormat:e.R8,format:e.RED,data:this._atlas}),this._texH=this._atlasH),this._dirty=!1}flush(){let e=this._gl,n=this._prog,a=this.target,r=this.count;return this.lastCount=r,!e||!n||!a||(a.bind(),e.disable(e.BLEND),e.clearColor(0,0,0,0),e.clear(e.COLOR_BUFFER_BIT),r===0)?0:(this._dirty&&this._uploadAtlas(),e.enable(e.BLEND),e.blendFunc(e.ONE,e.ONE_MINUS_SRC_ALPHA),e.useProgram(n.program),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,this._tex),e.bindVertexArray(this._vao),e.bindBuffer(e.ARRAY_BUFFER,this._vbo),e.bufferData(e.ARRAY_BUFFER,this._cap*Ua,e.STREAM_DRAW),e.bufferSubData(e.ARRAY_BUFFER,0,this._u,0,r*Nl),e.drawArraysInstanced(e.TRIANGLE_STRIP,0,4,r),e.bindVertexArray(null),e.disable(e.BLEND),r)}dispose(){let e=this._gl;e&&(this.target&&this.target.dispose(),this._prog&&e.deleteProgram(this._prog.program),this._vao&&e.deleteVertexArray(this._vao),this._vbo&&e.deleteBuffer(this._vbo),this._tex&&e.deleteTexture(this._tex),this.target=null,this._prog=null,this._vao=null,this._vbo=null,this._tex=null,this._gl=null)}}});function Af(t,e,n){let a=De(t,Ve,Wd,"present"),r=a.loc;t.useProgram(a.program),t.uniform1i(r.u_final,0),t.uniform1i(r.u_ui,1),t.uniform2f(r.u_bufSize,n.width,n.height),t.uniform2f(r.u_viewSize,e.width,e.height);let o=nn(t,{width:1,height:1,data:new Uint8Array([0,0,0,0])}),s=new Float32Array(Xe*2),i=new Float32Array(Xe*2),l=new Float32Array(4),c=new Float32Array(2),f=new Float32Array([0,0,1]),u={scale:1,x:0,y:0,w:e.width,h:e.height,canvasW:0,canvasH:0,integer:!0};function d(p,x,F,_,g,S,m,h,M,y){t.disable(t.BLEND),t.useProgram(a.program),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,p),t.activeTexture(t.TEXTURE1),t.bindTexture(t.TEXTURE_2D,x||o),l[0]=g,l[1]=S,l[2]=m,l[3]=h,t.uniform4fv(r.u_view,l),t.uniform2fv(r.u_frac,_),c[0]=M,c[1]=y,t.uniform2fv(r.u_shake,c),t.uniform3fv(r.u_zoom,f),t.uniform1i(r.u_clsCount,F.count),t.uniform1i(r.u_clsWorld,F.world),t.bindVertexArray(null),t.drawArrays(t.TRIANGLES,0,3)}return{layout:u,zoom:f,setZoom(p,x=e.width/2,F=e.height/2){let _=Math.min(8,Math.max(1,Math.round(+p||1))),g=e.width/_,S=e.height/_;f[2]=_,f[0]=_>1?Math.min(Math.floor(e.width-g),Math.max(0,Math.round(x-g/2))):0,f[1]=_>1?Math.min(Math.floor(e.height-S),Math.max(0,Math.round(F-S/2))):0},render(p,x,F,_,g,S,m,h,M){let y=S>0?S:Math.floor(Math.min(_/e.width,g/e.height));y<1&&(y=Math.min(_/e.width,g/e.height));let E=Number.isInteger(y),B=Math.round(e.width*y),b=Math.round(e.height*y),V=Math.floor((_-B)/2),j=Math.floor((g-b)/2);u.scale=y,u.x=V,u.y=j,u.w=B,u.h=b,u.canvasW=_,u.canvasH=g,u.integer=E;let I=y*f[2];for(let G=0;G<F.count*2;G++){let $=h?F.frac[G]:0;s[G]=E?Math.round($*I)/I:$}t.bindFramebuffer(t.FRAMEBUFFER,null),t.viewport(0,0,_,g),t.disable(t.SCISSOR_TEST),t.clearBufferfv(t.COLOR,0,m),t.enable(t.SCISSOR_TEST),t.scissor(Math.max(0,V),Math.max(0,g-j-b),B,b);let P=M?M[0]:0,z=M?M[1]:0;E&&(P=Math.round(P*y)/y,z=Math.round(z*y)/y),d(p,x,F,s,V,j,y,g,P,z),t.disable(t.SCISSOR_TEST)},compose(p,x,F,_){_.bind(),d(p,x,F,i,0,0,1,0,0,0)},dispose(){t.deleteProgram(a.program),t.deleteTexture(o)}}}var Wd,Tf=Qe(()=>{Hn();Fr();Pa();Wd=`${Rn}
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
`});var Or,Cl,ka,Nr=Qe(()=>{cn();ea();ea();Or=176,Cl=192,ka=class{constructor(e,n){this.w=e|0,this.h=n|0,this.albedo=new Uint8Array(this.w*this.h*4),this.aux=new Uint8Array(this.w*this.h*4),this.zb=hn(jn.SURFACE),this.occ=0,this.emis=0,this.nx=128,this.ny=128,this.ztest=!0,this.mat=null,this.matId=0,this.ao=0,this.rejected=0,this.view=null}brush(e){return e.z!==void 0&&(this.zb=e.z>=na?255:hn(e.z)),e.occ!==void 0&&(this.occ=e.occ&255),e.emis!==void 0&&(this.emis=e.emis&255),e.nx!==void 0&&(this.nx=Math.round(e.nx*127+128)),e.ny!==void 0&&(this.ny=Math.round(e.ny*127+128)),e.ztest!==void 0&&(this.ztest=e.ztest),e.mat!==void 0&&(this.matId=Ca(e.mat)),e.ao!==void 0&&(this.ao=e.ao<0?0:e.ao>255?255:e.ao|0),(this.matId!==0||this.ao!==0)&&!this.mat&&(this.mat=new Uint8Array(this.w*this.h*2)),this}needMat(){return this.mat||(this.mat=new Uint8Array(this.w*this.h*2))}inside(e,n){return e>=0&&n>=0&&e<this.w&&n<this.h}has(e,n){return e>=0&&n>=0&&e<this.w&&n<this.h&&this.aux[(n*this.w+e)*4]!==0}zAt(e,n){return e>=0&&n>=0&&e<this.w&&n<this.h?this.aux[(n*this.w+e)*4]:0}colorAt(e,n){if(!this.inside(e,n))return 0;let a=(n*this.w+e)*4;return this.albedo[a]<<16|this.albedo[a+1]<<8|this.albedo[a+2]}isEdge(e,n,a,r){return this.has(e,n)&&!this.has(e+a,n+r)}matAt(e,n){return this.mat&&e>=0&&n>=0&&e<this.w&&n<this.h?this.mat[(n*this.w+e)*2]:0}aoAt(e,n){return this.mat&&e>=0&&n>=0&&e<this.w&&n<this.h?this.mat[(n*this.w+e)*2+1]:0}clearAbove(e,n,a=8){let r=0;for(;r<a&&!this.has(e,n-1-r);)r++;return r}put(e,n,a){if(e|=0,n|=0,e<0||n<0||e>=this.w||n>=this.h)return;let r=(n*this.w+e)*4,o=this.aux[r];if(this.ztest&&o!==0&&o<this.zb){this.rejected++;return}let s=this.albedo,i=this.aux;s[r]=a>>16&255,s[r+1]=a>>8&255,s[r+2]=a&255,s[r+3]=this.occ,i[r]=this.zb,i[r+1]=this.emis,i[r+2]=this.nx,i[r+3]=this.ny;let l=this.mat;l!==null&&(l[r>>1]=this.matId,l[(r>>1)+1]=this.ao)}tint(e,n,a){if(!this.has(e,n))return;let r=(n*this.w+e)*4;this.albedo[r]=a>>16&255,this.albedo[r+1]=a>>8&255,this.albedo[r+2]=a&255}setEmis(e,n,a){this.has(e,n)&&(this.aux[(n*this.w+e)*4+1]=a&255)}setNormal(e,n,a,r){if(!this.has(e,n))return;let o=(n*this.w+e)*4;this.aux[o+2]=Math.round(a*127+128),this.aux[o+3]=Math.round(r*127+128)}setMat(e,n,a){if(!this.has(e,n))return;let r=Ca(a);r===0&&!this.mat||(this.needMat()[(n*this.w+e)*2]=r)}setAo(e,n,a,r=!1){if(!this.has(e,n))return;let o=a<0?0:a>255?255:a|0;if(o===0&&!this.mat)return;let s=this.needMat(),i=(n*this.w+e)*2+1;s[i]=r&&s[i]>o?s[i]:o}erase(e,n){if(!this.inside(e,n))return;let a=(n*this.w+e)*4;this.albedo[a]=this.albedo[a+1]=this.albedo[a+2]=this.albedo[a+3]=0,this.aux[a]=this.aux[a+1]=0,this.aux[a+2]=this.aux[a+3]=128,this.mat&&(this.mat[a>>1]=0,this.mat[(a>>1)+1]=0)}clear(){return this.albedo.fill(0),this.aux.fill(0),this.mat&&this.mat.fill(0),this}rect(e,n,a,r,o){e|=0,n|=0,a|=0,r|=0;let s=Math.max(0,e),i=Math.max(0,n),l=Math.min(this.w,e+a),c=Math.min(this.h,n+r);for(let f=i;f<c;f++)for(let u=s;u<l;u++)this.put(u,f,o);return this}hline(e,n,a,r){if(n<e){let o=e;e=n,n=o}for(let o=e|0;o<=(n|0);o++)this.put(o,a,r);return this}vline(e,n,a,r){if(a<n){let o=n;n=a,a=o}for(let o=n|0;o<=(a|0);o++)this.put(e,o,r);return this}line(e,n,a,r,o,s=1){if(!(s>=0&&s<=1024))throw new RangeError(`PixelBuf.line(x0, y0, x1, y1, color, width): width ${s} is not a px width (r.batch.line takes width, color; PixelBuf.line takes color, width)`);if(!Number.isFinite(e+n+a+r))throw new RangeError(`PixelBuf.line: endpoint not a finite number (${e}, ${n}) \u2192 (${a}, ${r})`);if(s>1.5)return this.capsule(e,n,a,r,s/2,s/2,o);e=Math.round(e),n=Math.round(n),a=Math.round(a),r=Math.round(r);let i=Math.abs(a-e),l=-Math.abs(r-n),c=e<a?1:-1,f=n<r?1:-1,u=i+l;for(;this.put(e,n,o),!(e===a&&n===r);){let d=2*u;d>=l&&(u+=l,e+=c),d<=i&&(u+=i,n+=f)}return this}disc(e,n,a,r){return this.ellipse(e,n,a,a,r)}ellipse(e,n,a,r,o){if(a<=0||r<=0)return this;if(!(a<=4096&&r<=4096))throw new RangeError(`PixelBuf.ellipse: radius ${Math.max(a,r)} (a colour passed as a size?)`);let s=Math.max(0,Math.floor(e-a)),i=Math.min(this.w-1,Math.ceil(e+a)),l=Math.max(0,Math.floor(n-r)),c=Math.min(this.h-1,Math.ceil(n+r));for(let f=l;f<=c;f++)for(let u=s;u<=i;u++){let d=(u+.5-e)/a,p=(f+.5-n)/r;d*d+p*p<=1&&this.put(u,f,o)}return this}ellipseRot(e,n,a,r,o,s){if(a<=0||r<=0)return this;let i=Math.cos(o),l=Math.sin(o);if(!(a<=4096&&r<=4096))throw new RangeError(`PixelBuf.ellipseRot: radius ${Math.max(a,r)} (a colour passed as a size?)`);let c=Math.sqrt(a*a*i*i+r*r*l*l),f=Math.sqrt(a*a*l*l+r*r*i*i),u=Math.max(0,Math.floor(n-f)),d=Math.min(this.h-1,Math.ceil(n+f)),p=Math.max(0,Math.floor(e-c)),x=Math.min(this.w-1,Math.ceil(e+c));for(let F=u;F<=d;F++)for(let _=p;_<=x;_++){let g=_+.5-e,S=F+.5-n,m=(g*i+S*l)/a,h=(-g*l+S*i)/r;m*m+h*h<=1&&this.put(_,F,s)}return this}paintRotated(e,n,a,r,o,s){let i=Math.cos(a),l=Math.sin(a),c=Math.abs(r*i)+Math.abs(o*l),f=Math.abs(r*l)+Math.abs(o*i),u=Math.max(0,Math.floor(e-c)),d=Math.min(this.w-1,Math.ceil(e+c)),p=Math.max(0,Math.floor(n-f)),x=Math.min(this.h-1,Math.ceil(n+f));for(let F=p;F<=x;F++)for(let _=u;_<=d;_++){let g=_+.5-e,S=F+.5-n,m=g*i+S*l,h=-g*l+S*i;if(m<-r||m>r||h<-o||h>o)continue;let M=s(m,h,_,F);M>=0&&this.put(_,F,M)}return this}capsule(e,n,a,r,o,s,i){let l=Math.max(o,s);if(!(l<=4096))throw new RangeError(`PixelBuf.capsule: radius ${l} (a colour passed as a size?)`);let c=Math.max(0,Math.floor(Math.min(e,a)-l)),f=Math.min(this.w-1,Math.ceil(Math.max(e,a)+l)),u=Math.max(0,Math.floor(Math.min(n,r)-l)),d=Math.min(this.h-1,Math.ceil(Math.max(n,r)+l)),p=a-e,x=r-n,F=p*p+x*x||1e-6;for(let _=u;_<=d;_++)for(let g=c;g<=f;g++){let S=g+.5-e,m=_+.5-n,h=(S*p+m*x)/F;h=h<0?0:h>1?1:h;let M=S-p*h,y=m-x*h,E=o+(s-o)*h;M*M+y*y<=E*E&&this.put(g,_,i)}return this}poly(e,n){let a=e.length;if(a<3)return this;let r=1/0,o=-1/0;for(let c of e)c[1]<r&&(r=c[1]),c[1]>o&&(o=c[1]);let s=Math.max(0,Math.floor(r)),i=Math.min(this.h-1,Math.ceil(o)),l=[];for(let c=s;c<=i;c++){let f=c+.5;l.length=0;for(let u=0,d=a-1;u<a;d=u++){let p=e[u][1],x=e[d][1];(p<=f&&x>f||x<=f&&p>f)&&l.push(e[u][0]+(f-p)/(x-p)*(e[d][0]-e[u][0]))}l.sort((u,d)=>u-d);for(let u=0;u+1<l.length;u+=2){let d=Math.ceil(l[u]-.5),p=Math.floor(l[u+1]-.5);for(let x=d;x<=p;x++)this.put(x,c,n)}}return this}tri(e,n,a,r,o,s,i){return this.poly([[e,n],[a,r],[o,s]],i)}strip(e,n,a){let r=e.length;for(let o=0;o+1<r;o++){let s=o/(r-1),i=(o+1)/(r-1),l=typeof n=="function"?n(s):n,c=typeof n=="function"?n(i):n,f=typeof a=="function"?a(s,e[o][0],e[o][1]):a;l<=1.5&&c<=1.5?this.line(e[o][0],e[o][1],e[o+1][0],e[o+1][1],f,1):this.capsule(e[o][0],e[o][1],e[o+1][0],e[o+1][1],l/2,c/2,f)}return this}paintRect(e,n,a,r,o){let s=Math.max(0,e|0),i=Math.max(0,n|0),l=Math.min(this.w,e+a|0),c=Math.min(this.h,n+r|0);for(let f=i;f<c;f++)for(let u=s;u<l;u++){let d=o(u,f);d>=0&&this.put(u,f,d)}return this}recolorRect(e,n,a,r,o){let s=Math.max(0,e|0),i=Math.max(0,n|0),l=Math.min(this.w,e+a|0),c=Math.min(this.h,n+r|0),f=this.albedo,u=this.aux,d=this.w;for(let p=i;p<c;p++)for(let x=s;x<l;x++){let F=(p*d+x)*4;if(u[F]===0)continue;let _=o(x,p,f[F]<<16|f[F+1]<<8|f[F+2]);_>=0&&(f[F]=_>>16&255,f[F+1]=_>>8&255,f[F+2]=_&255)}return this}computeNormals(e,n,a,r,o=2,s=10){let i=Math.max(0,e|0),l=Math.max(0,n|0),c=Math.min(this.w,e+a|0),f=Math.min(this.h,n+r|0),u=this.aux,d=this.w,p=this.h;for(let x=l;x<f;x++)for(let F=i;F<c;F++){let _=(x*d+F)*4,g=u[_];if(g===0)continue;let S=0,m=0;for(let M=-o;M<=o;M++)for(let y=-o;y<=o;y++){if(y===0&&M===0)continue;let E=F+y,B=x+M,b=!0;if(E>=0&&B>=0&&E<d&&B<p){let V=u[(B*d+E)*4];b=V===0||V>g+s}if(b){let V=1/Math.hypot(y,M);S+=y*V*V,m+=M*V*V}}let h=Math.hypot(S,m);if(h>1e-4){let M=Math.min(1,h/o)/h;u[_+2]=Math.round(S*M*127+128),u[_+3]=Math.round(m*M*127+128)}}return this}blit(e,n,a,r={}){let o=!!r.flipX,s=r.zShift|0,i=e.mat,l=i?this.needMat():this.mat;for(let c=0;c<e.h;c++){let f=c+a;if(!(f<0||f>=this.h))for(let u=0;u<e.w;u++){let d=(o?e.w-1-u:u)+n;if(d<0||d>=this.w)continue;let p=(c*e.w+u)*4,x=e.aux[p];if(x===0)continue;let F=Math.max(1,Math.min(255,x+s)),_=(f*this.w+d)*4,g=this.aux[_];g!==0&&g<F||(this.albedo[_]=e.albedo[p],this.albedo[_+1]=e.albedo[p+1],this.albedo[_+2]=e.albedo[p+2],this.albedo[_+3]=e.albedo[p+3],this.aux[_]=F,this.aux[_+1]=e.aux[p+1],this.aux[_+2]=o?256-e.aux[p+2]:e.aux[p+2],this.aux[_+3]=e.aux[p+3],l&&(l[_>>1]=i?i[p>>1]:0,l[(_>>1)+1]=i?i[(p>>1)+1]:0))}}return this}toLayer(e,n,a=[1,1],r=0,o=0){let s={name:e,z:n,parallax:a,x:r,y:o,width:this.w,height:this.h,albedo:this.albedo,aux:this.aux};return this.mat&&(s.mat=this.mat),s}}});function zf(t,e,n,a,r,o,s,i,l,c){if(a=Math.max(0,a|0),r=Math.max(0,r|0),o=Math.min(e,o|0),s=Math.min(n,s|0),o<=a||s<=r)return 0;let f=Or-24,u=Or+24,d=0;for(let p=r;p<s;p++)for(let x=a,F=(p*e+a)*2+1;x<o;x++,F+=2)t[F]<128&&(t[F]=0);for(let p=0;p<2;p++){let x=p===0,F=x?r:a,_=x?s:o,g=Math.max(0,(x?a:r)-i-1),S=Math.min(x?e:n,(x?o:s)+i+1),m=x?a:r,h=x?o:s,M=x?2:2*e;for(let y=F;y<_;y++){let E=-1,B=0;for(let b=g,V=x?(y*e+g)*2:(g*e+y)*2;b<S;b++,V+=M){let j=t[V+1];if(j<128)continue;let I=t[V],P=j>=f&&j<=u&&I>=l&&I<=c;if(P&&E>=0&&b-E>1&&b-E-1<=i)for(let z=Math.max(E+1,m),G=V-(b-z)*M;z<b&&z<h;z++,G+=M){let $=t[G];t[G+1]!==ii&&Math.abs($-I)<=Ef&&Math.abs($-B)<=Ef&&(t[G+1]=ii,d++)}P?(E=b,B=I):E=-1}}}return d}function Rf(t){let e=Math.min(1,Math.max(0,t))*10,n=Math.min(9,Math.floor(e));return Ul[n]+(Ul[n+1]-Ul[n])*(e-n)}function Xl(t,e,n){let a=Je(n.viewWidth||n.width-2,n.viewHeight||n.height-2),r=n.depth||pn,o=Qd(r),s=fs(r),i=Ff(a),l=Yd(a),c=Math.ceil((r.playMin-.004)*255),f=Math.floor((r.playMax+.02)*255),u=r.bgStart-.02,d=r.bgStart+.01,p=[r.Z.WALL+.015,r.bgStart],x=_e(t,{width:n.width,height:n.height,attachments:[{filter:t.NEAREST}]}),F=_e(t,{width:n.width,height:n.height,attachments:[{internalFormat:t.RG8,format:t.RG,type:t.UNSIGNED_BYTE,filter:t.NEAREST}]}),_=De(t,Ve,t1(o,i),"sun.dilate"),g=De(t,Ve,Jd(o,i),"sun.mapDilate"),S={},m="high",h={internalFormat:t.RG8,format:t.RG,type:t.UNSIGNED_BYTE,filter:t.NEAREST},M=Math.min(e&&e.maxTextureSize||4096,8192),y=null,E=null,B=0,b=0,V=0,j=0,I=!1,P=NaN,z=NaN,G=16,$=new Int32Array(G*4),U=0,q=new Int32Array([0,0,-1,-1]),w=nn(t,{width:1,height:1,data:new Uint8Array([0,0]),...h}),v={u_gAlbedo:{tex:null,unit:0},u_gAux:{tex:null,unit:1},u_mapOcc:{tex:w,unit:2},u_mapRect:q,u_toLight:new Float32Array(2)},A={u_map:{tex:null,unit:0},u_toLight:v.u_toLight},C={u_gAux:{tex:null,unit:0},u_occ:{tex:F.tex[0],unit:1},u_map:{tex:w,unit:2},u_mapOcc:{tex:w,unit:3},u_mapRect:q,u_camera:new Float32Array(2),u_toLight:v.u_toLight,u_shadow:new Float32Array(4),u_range:new Float32Array(4),u_strength:1,u_clampZ:r.Z.HERO,u_cookie:new Float32Array(4),u_drift:new Float32Array(4),u_cast:new Float32Array(4),u_soak:new Float32Array(2),u_castFar:new Float32Array(3),u_castTop:192,u_form:new Float32Array(2),u_formRun:Sf,u_actor:1e4,u_cloud:new Float32Array(4),u_clsScroll:new Int32Array(Xe*2),u_clsPar:new Float32Array(Xe*2).fill(1),u_clsZ:new Float32Array(Xe).fill(-10),u_clsWorld:0,u_clsSky:-1,u_clsCount:1},W=new Float32Array(Xe).fill(-10),Y=new Float32Array(Xe*2).fill(1),H=new Int32Array(Xe*2),nt=T=>{let L=T in Pl?T:"high";return S[L]||(S[L]=De(t,Ve,e1(Pl[L],L==="low"?1:2,r,i),"sun."+L))};return nt(m),{render(T){let L=T.env||{},X=L.sun||{},Z=X.cookie||{},st=X.cast||n1;if(t.disable(t.BLEND),t.disable(t.DEPTH_TEST),t.disable(t.SCISSOR_TEST),t.disable(t.CULL_FACE),t.disable(t.STENCIL_TEST),t.colorMask(!0,!0,!0,!0),X.enabled===!1||!T.gAux)return x.bind(),t.clearColor(1,1,1,1),t.clear(t.COLOR_BUFFER_BIT),t.bindFramebuffer(t.FRAMEBUFFER,null),x.tex[0];let At=X.dir||o1,Rt=+At[0]||0,Bt=+At[1]||0,Dt=Math.hypot(Rt,Bt);Dt<1e-6?(Rt=0,Bt=1):(Rt/=Dt,Bt/=Dt),C.u_toLight[0]=-Rt,C.u_toLight[1]=-Bt;let Et=T.camera;C.u_camera[0]=Et?Math.floor(Et.x):0,C.u_camera[1]=Et?Math.floor(Et.y):0;let et=Ke(X.shadowLength,90*a),Ot=X.farFade||p;C.u_shadow[0]=et,C.u_shadow[1]=Ke(X.bias,.012),C.u_shadow[2]=Ke(X.slack,.75),C.u_shadow[3]=Math.max(0,Ke(X.softness,.5)),C.u_range[0]=Ke(X.maxDist,48*a),C.u_range[1]=Ke(X.casterMin,.24),C.u_range[2]=Math.min(Ke(Ot[0],p[0]),u),C.u_range[3]=Math.min(Math.max(Ke(Ot[1],p[1]),C.u_range[2]+.001),d),C.u_clampZ=Ke(X.casterClamp,r.Z.HERO),C.u_strength=et>0?Math.min(1,Math.max(0,Ke(X.shadowStrength,1))):0;let rt=st.enabled!==!1&&!!T.gAlbedo,Lt=st.soak||r1;C.u_cast[0]=rt?Math.min(Lf*i,Math.max(0,Ke(st.dist,160*a))):0,C.u_cast[1]=Math.min(1,Math.max(0,Ke(st.floor,.2))),C.u_cast[2]=Math.max(0,Ke(st.spread,.06)),C.u_cast[3]=Math.min(1,Math.max(0,Ke(Z.far,0))),C.u_soak[0]=Math.max(0,Ke(Lt[0],2.5)),C.u_soak[1]=Math.max(C.u_soak[0],Ke(Lt[1],6));let zt=st.near||a1;C.u_castFar[0]=Math.min(1,Math.max(C.u_cast[1],Ke(st.floorFar,.55))),C.u_castFar[1]=Math.max(0,Ke(zt[0],40*a)),C.u_castFar[2]=Math.max(C.u_castFar[1],Ke(zt[1],88*a)),C.u_castTop=Math.max(0,Math.min(C.u_cast[0],Ke(st.topDist,C.u_cast[0]))),C.u_form[0]=Math.max(0,Math.min(C.u_cast[0],Ke(st.casterDist,48*a))),C.u_form[1]=st.self===!1?1:0,C.u_formRun=Math.max(0,Ke(st.casterThrow,typeof st.casterDist=="number"?0:Sf)),C.u_actor=Math.max(0,Ke(st.actorDist,1e4));let vt=Math.max(4,Ke(Z.scale,140*a)),Gt=Math.min(.98,Math.max(.02,Ke(Z.coverage,.55))),wt=Ke(Z.fps,12),Wt=+T.time||0,Q=wt>0?Math.floor(Wt*wt)/wt:Wt,ct=Z.wind||i1,ht=Math.hypot(ct[0],ct[1])||1,lt=Wr(L,Ke(Z.speed,0))*Q/vt;C.u_cookie[0]=1/vt,C.u_cookie[1]=Math.min(1,Math.max(0,Ke(Z.contrast,0))),C.u_cookie[2]=.5+(.5-Gt)*.55,C.u_cookie[3]=.004+.03*Math.max(0,Ke(Z.softness,.5)),C.u_drift[0]=-(ct[0]/ht)*lt,C.u_drift[1]=-(ct[1]/ht)*lt,C.u_drift[2]=ct[1]/ht*lt*.6+11.3,C.u_drift[3]=-(ct[0]/ht)*lt*.45+4.7;let at=Z.kind==="cloud";if(C.u_cloud[0]=at?1:0,at){let qt=Wr(L,Ke(Z.speed,0))*Wt;C.u_cookie[2]=Rf(Gt),C.u_cloud[1]=Math.min(8,Math.max(.25,Ke(Z.aspect,1.5))),C.u_cloud[2]=Math.min(8,Math.max(.25,Ke(Z.farAspect,3))),C.u_cloud[3]=.03*Math.max(0,Ke(Z.softness,.5)),C.u_drift[0]=ct[0]/ht*qt,C.u_drift[1]=ct[1]/ht*qt;let tt=T.cls;tt?(C.u_clsScroll=tt.scroll,C.u_clsPar=tt.par,C.u_clsZ=tt.z,C.u_clsWorld=tt.world,C.u_clsSky=tt.sky,C.u_clsCount=tt.count):(H[0]=C.u_camera[0]-1,H[1]=C.u_camera[1]-1,C.u_clsScroll=H,C.u_clsPar=Y,C.u_clsZ=W,C.u_clsWorld=0,C.u_clsSky=-1,C.u_clsCount=1)}let ut=!!y&&!!E;if(ut&&E&&(I||P!==C.u_toLight[0]||z!==C.u_toLight[1]))I=!1,U=0,P=C.u_toLight[0],z=C.u_toLight[1],A.u_map.tex=y,E.bind(),g.use(),g.set(A),Be(t);else if(ut&&E&&U>0){A.u_map.tex=y,E.bind(),g.use(),g.set(A),t.enable(t.SCISSOR_TEST);for(let qt=0;qt<U;qt++){let tt=Math.max(0,$[qt*4]-i),Nt=Math.max(0,$[qt*4+1]-i),O=Math.min(B,$[qt*4]+$[qt*4+2]+i),D=Math.min(b,$[qt*4+1]+$[qt*4+3]+i);O<=tt||D<=Nt||(t.scissor(tt,Nt,O-tt,D-Nt),Be(t))}t.disable(t.SCISSOR_TEST),U=0}q[0]=C.u_camera[0]-1-V,q[1]=C.u_camera[1]-1-j,q[2]=ut?B-1:-1,q[3]=ut?b-1:-1;let pt=ut&&E?E.tex[0]:w;C.u_cast[0]>.5&&(v.u_gAlbedo.tex=T.gAlbedo,v.u_gAux.tex=T.gAux,v.u_mapOcc.tex=pt,F.bind(),_.use(),_.set(v),Be(t)),C.u_gAux.tex=T.gAux,C.u_map.tex=ut?y:w,C.u_mapOcc.tex=pt,x.bind();let gt=nt(T.quality||m);return gt.use(),gt.set(C),Be(t),t.activeTexture(t.TEXTURE3),t.bindTexture(t.TEXTURE_2D,null),t.activeTexture(t.TEXTURE2),t.bindTexture(t.TEXTURE_2D,null),t.activeTexture(t.TEXTURE1),t.bindTexture(t.TEXTURE_2D,null),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,null),t.bindFramebuffer(t.FRAMEBUFFER,null),x.tex[0]},setCasterMap(T,L=0,X=0,Z=0,st=0){return!T||!(L>0&&X>0)||L>M||X>M||T.length<L*X*2?(y&&t.deleteTexture(y),E&&E.dispose(),y=null,E=null,B=b=0,!1):(zf(T,L,X,0,0,L,X,l,c,f),t.pixelStorei(t.UNPACK_ALIGNMENT,1),!y||!E||L!==B||X!==b?(y&&t.deleteTexture(y),E&&E.dispose(),y=nn(t,{width:L,height:X,data:T,...h}),E=_e(t,{width:L,height:X,attachments:[h]}),B=L,b=X):(t.bindTexture(t.TEXTURE_2D,y),t.texSubImage2D(t.TEXTURE_2D,0,0,0,L,X,t.RG,t.UNSIGNED_BYTE,T)),t.pixelStorei(t.UNPACK_ALIGNMENT,4),t.bindTexture(t.TEXTURE_2D,null),t.bindFramebuffer(t.FRAMEBUFFER,null),V=Z|0,j=st|0,I=!0,!0)},updateCasterMap(T,L,X,Z,st,At){if(!y||!E||L!==B||!T||T.length<B*b*2)return!1;if(Math.min(B,(X|0)+(st|0))<=Math.max(0,X|0)||Math.min(b,(Z|0)+(At|0))<=Math.max(0,Z|0))return!0;let Rt=Math.max(0,(X|0)-l),Bt=Math.max(0,(Z|0)-l),Dt=Math.min(B,(X|0)+(st|0)+l),Et=Math.min(b,(Z|0)+(At|0)+l);return zf(T,B,b,Rt,Bt,Dt,Et,l,c,f),t.bindTexture(t.TEXTURE_2D,y),t.pixelStorei(t.UNPACK_ALIGNMENT,1),t.pixelStorei(t.UNPACK_ROW_LENGTH,B),t.pixelStorei(t.UNPACK_SKIP_PIXELS,Rt),t.pixelStorei(t.UNPACK_SKIP_ROWS,Bt),t.texSubImage2D(t.TEXTURE_2D,0,Rt,Bt,Dt-Rt,Et-Bt,t.RG,t.UNSIGNED_BYTE,T),t.pixelStorei(t.UNPACK_ROW_LENGTH,0),t.pixelStorei(t.UNPACK_SKIP_PIXELS,0),t.pixelStorei(t.UNPACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_ALIGNMENT,4),t.bindTexture(t.TEXTURE_2D,null),U>=G?I=!0:($[U*4]=Rt,$[U*4+1]=Bt,$[U*4+2]=Dt-Rt,$[U*4+3]=Et-Bt,U++),!0},objZByte:s,get hasCasterMap(){return!!y},setQuality(T){m=T in Pl?T:"high",nt(m)},get occluderTexture(){return F.tex[0]},dispose(){x.dispose(),F.dispose(),y&&t.deleteTexture(y),E&&E.dispose(),t.deleteTexture(w),t.deleteProgram(_.program),t.deleteProgram(g.program);for(let T in S)t.deleteProgram(S[T].program)}}}var Pl,Ff,Lf,oi,Sf,fs,Hd,ir,Vd,jl,ii,Ef,Yd,Kd,Ul,Bl,Zd,Qd,Jd,t1,e1,n1,r1,a1,o1,i1,Ke,ql=Qe(()=>{Hn();cn();_a();fe();Nr();Fr();Pa();Pl={high:16,med:12,low:8},Ff=t=>Math.min(16,Math.max(4,Math.round(8*t))),Lf=24,oi=16,Sf=1,fs=t=>Math.round(t.Z.SURFACE*255)+1,Hd=fs(pn),ir=t=>Number.isInteger(t)?t.toFixed(1):String(t),Vd=(Or-24)/255,jl=(Or+24)/255,ii=64,Ef=8,Yd=t=>Math.min(48,Math.max(6,Math.round(24*t)));Kd=(Or+Cl)/2/255,Ul=[.95,.688,.627,.579,.537,.497,.458,.416,.369,.308,.06];Bl=t=>`(${t} > ${ir((ii-24)/255)} && ${t} < ${ir((ii+24)/255)})`,Zd=`
float parallaxOf(float z) { return PARALLAX_OF(z); }`,Qd=t=>`z >= ${ir(t.playMin-.004)} && z <= ${ir(t.playMax+.02)}`,Jd=(t,e)=>`#version 300 es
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
}`,t1=(t,e)=>`#version 300 es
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
}`,e1=(t,e,n,a)=>`#version 300 es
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

${Zd}
${ra}
uniform ivec2 u_clsScroll[MAX_CLS];   // per scroll class: layer px = buffer px + scroll
uniform vec2  u_clsPar[MAX_CLS];      // per scroll class: parallax
// a solid of the masks that keeps its own light (the OCC_CAST band of occluder opacity, or every solid)
bool isForm(float v) { return v > 0.5 && (u_form.y > 0.5 || (v > ${ir(Vd)} && v < ${ir(jl)})); }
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
  for (int j = 0; j < ${a}; j++) { float v = occAt(q + ivec2(floor(u_toLight * float(j) + 0.5)), hi).y; if (v > 0.5 || ${Bl("v")}) return float(j); }
  return float(${a-1});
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
  if (occAt(q + ivec2(floor(u_toLight * a + 0.5)), hi).y > ${ir(Kd)}) return true;   // a cover: the plain sweep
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
  for (int i = 0; i < ${Lf}; i++) {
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
}`;n1=Object.freeze({}),r1=[2.5,6],a1=[40,88],o1=[.35,.94],i1=[1,.25],Ke=(t,e)=>typeof t=="number"&&Number.isFinite(t)?t:e});function If(t){return`#version 300 es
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
`}var Of,Nf,Df,Cf,Pf,Uf,Bf,jf,Xf,qf,$l,$f,Gf,Wf,mo,Hf,Vf,Yf=Qe(()=>{Of=`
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
`,Cf=`
uniform sampler2D u_surf;
uniform sampler2D u_vol;
out uvec4 o_seed;
void main() {
  ivec2 p = ivec2(gl_FragCoord.xy);
  bool solid = texelFetch(u_surf, p, 0).a >= 0.5;
  bool emit = abs(texelFetch(u_vol, p, 0).a) > ALPHA_MIN;
  o_seed = uvec4(solid ? 0x80u : 0u, 0u, emit ? 64u : 0u, 64u);
}
`,Pf=`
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
`,Wf=`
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
`,mo=32,Hf=`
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
`});function hs(t,e,n,a={}){let r=Math.max(16,n.width|0),o=Math.max(16,n.height|0),s=!!e.floatTargets,i={...Er(t,e),filter:t.LINEAR},l={internalFormat:t.RGBA8UI,format:t.RGBA_INTEGER,type:t.UNSIGNED_BYTE},c=If(s),f=s?`#define DIR
`:"",u=a.cellPx===2?2:1,d=u===2?`#define COV
`:"",p=0,x=r,F=o,_=1,g={};function S(J,Ft,$t="",Zt="scene"){let Jt=g[J];if(Jt)return Jt;Jt=De(t,Ve,c+$t+Ft,"gi."+J),Jt.use();for(let he in rn)Jt.loc[he]!=null&&t.uniform1i(Jt.loc[he],rn[he]);return Jt.sizeInt=/uniform ivec2 u_size/.test(Ft),Jt.space=Zt,Jt.sizeEpoch=0,g[J]=Jt,Jt}function m(J){if(J.use(),J.sizeEpoch===_)return;J.sizeEpoch=_;let Ft=J.space==="buf"?r:x,$t=J.space==="buf"?o:F;J.loc.u_size!=null&&(J.sizeInt?t.uniform2i(J.loc.u_size,Ft,$t):t.uniform2f(J.loc.u_size,Ft,$t)),J.loc.u_invSize!=null&&t.uniform2f(J.loc.u_invSize,1/Ft,1/$t)}function h(J,Ft){t.activeTexture(t.TEXTURE0+J),t.bindTexture(t.TEXTURE_2D,Ft)}let M={internalFormat:t.RG16F,format:t.RG,type:t.HALF_FLOAT,filter:t.LINEAR},y=_e(t,{width:r,height:o,attachments:s?[i,M]:[i]}),E=nn(t,{width:1,height:1,data:new Uint8Array([128,128,128,255])}),B=Math.ceil(r/2)+1,b=Math.ceil(o/2)+1,V=null,j=null,I=null,P=S("prep",Nf,d),z=S("seed",Cf),G=S("jfa",Xf),$=S("dist",qf);function U(){return V||(V={prep:_e(t,{width:x,height:F,attachments:[i,i]}),vol2:null,jfa:[_e(t,{width:x,height:F,attachments:[l]}),_e(t,{width:x,height:F,attachments:[l]})],field:_e(t,{width:x,height:F,attachments:[{filter:t.LINEAR}]})},tt++,pt="",ne.live.includes("shared")||ne.live.push("shared"),V)}function q(){V&&(V.prep.dispose(),V.vol2&&V.vol2.dispose(),V.jfa[0].dispose(),V.jfa[1].dispose(),V.field.dispose(),V=null,pt="")}let w={},v={},A={};function C(J){return A[J]||(A[J]=v[J]||{...Gl[J],...a.tiers&&a.tiers[J]})}function W(J){return w[J]||Y(J)}function Y(J){let Ft=C(J),$t=oe=>Ft.sp&&Ft.sp[oe]>0?Ft.sp[oe]|0:Ft.s0*(1<<oe),Zt=Ft.altFrom!=null?Math.max(1,Ft.altFrom|0):99,Jt=String(Ft.fix),he=Jt==="bilinear"?0:/^bilinear:\d+$/.test(Jt)?+Jt.slice(9):99,ue=/^bilinear<\d+$/.test(Jt)?+Jt.slice(9):0,xe=oe=>oe>=he||oe<ue,Yt=oe=>Ft.L0*(Math.pow(4,oe+1)-1)/3,Ge=oe=>Ft.overlap*$t(oe+1),ce=[];for(let oe=0;oe<Ft.n;oe++){let Pt=$t(oe),ke=1<<oe,re=oe===Ft.n-1,on=Pt===1?r:Math.ceil(r/Pt)+1,_n=Pt===1?o:Math.ceil(o/Pt)+1,Dn=oe<=1&&s,qn=oe===0&&s&&Ft.n>1,xn=xe(oe)&&!re,gn=oe>0&&xe(oe-1),fn="casc"+(re?"T":"")+(Dn?"D":"")+(qn?"U":"")+(xn?"B":"");ce.push({c:oe,s:Pt,T:ke,nx:on,ny:_n,top:re,tw:on*ke,th:_n*ke,shift:Pt===1?0:-.5,maxReloc:Pt===1?0:.75*Pt,t0:oe===0?0:Yt(oe-1),tB:Yt(oe),t1:re?1e9:Yt(oe)+Ge(oe),bfix:xn,winA:oe===0||gn?[-1e6,1]:[Yt(oe-1),1/Ge(oe-1)],winB:re||xn?[1e9,1]:[Yt(oe),1/Ge(oe)],angStep:Math.PI*2/Math.pow(4,oe+1),rays:Math.pow(4,oe+1),minStep:Ft.minStep[Math.min(oe,Ft.minStep.length-1)],maxSteps:Ft.maxSteps[Math.min(oe,Ft.maxSteps.length-1)],prog:S(fn+(oe===0?"0":""),Gf,(re?`#define TOP
`:"")+(oe===0?`#define C0
`:"")+(Dn?`#define DIR
`:"")+(qn?`#define UDIR
`:"")+(xn?`#define BFIX
`:"")),pad:oe===0?er/Pt:0,target:_e(t,{width:on*ke+(oe===0?er/Pt:0),height:_n*ke+(oe===0?er/Pt:0),attachments:Dn?[i,oe===0?i:M]:[i]}),link:re?null:_e(t,{width:on,height:_n,attachments:[{}]}),lx:0,ly:0,valid:!1,linkEpoch:0,per:Math.max(1,(Ft.per&&Ft.per[oe])|0||(oe>=Zt?2:1)),ph:Ft.ph&&Ft.ph[oe]!=null?Ft.ph[oe]|0:oe&1,perM:Ft.perMove?Math.max(1,Ft.perMove[oe]|0):0,phM:Ft.phMove&&Ft.phMove[oe]!=null?Ft.phMove[oe]|0:oe&1,U:null})}for(let oe=0;oe<Ft.n;oe++){let Pt=ce[oe],ke=oe+1<Ft.n?ce[oe+1]:null;Pt.U=new Float32Array([Pt.t0,Pt.t1,Pt.winA[0],Pt.winA[1],Pt.winB[0],Pt.winB[1],Pt.angStep,Pt.minStep,.5+.25*Pt.minStep,Pt.tB,ke?1/ke.tw:0,ke?1/ke.th:0,Pt.maxReloc,Pt.s])}for(let oe of ce[0].target.tex)t.bindTexture(t.TEXTURE_2D,oe),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR_MIPMAP_LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAX_LEVEL,Math.round(Math.log2(er/ce[0].s))),t.generateMipmap(t.TEXTURE_2D);let dn=ce[0].s!==1,Ue={name:J,def:Ft,casc:ce,altFrom:Zt,moveAt:Ft.perMove?Math.max(0,+Ft.moveAt||0):0,jfa:Ft.reach===31?f1:Kf,reach:Ft.reach===31?31.75:63.75,visTest:Ft.visTest!=null?!!Ft.visTest:!0,pLink:S("link",$f),pWide:Ft.wide?S("volwide",Df):null,pFinal:S("final"+(dn?"H":""),Wf,f+(dn?`#define HALF
`:"")),lastUsed:ht};return w[J]=Ue,ne.live.includes(J)||ne.live.push(J),Ue}function H(J){let Ft=w[J];if(Ft){for(let $t of Ft.casc)$t.target.dispose(),$t.link&&$t.link.dispose();delete w[J],pt===J&&(pt="")}}let nt=null,T=0;function L(){if(nt)return nt;let J=_e(t,{width:B,height:b,attachments:[{...Er(t,e),filter:t.NEAREST},{}]}),Ft=hs(t,e,{width:B,height:b},{cellPx:2,quality:"high",tiers:{high:C("med").sub||{}}});return S("halfDown",Uf,"","buf"),S("halfUp",Bf,f,"buf"),nt={down:J,pass:Ft,ctx:{gl:t,caps:e,scene:null,gAlbedo:null,env:null,time:0,camera:{x:0,y:0},quality:"high",timer:null,lights:null,fieldStatic:!1,sceneStatic:!1,sceneEmpty:!1,giFull:!1,skyScale:1,guard:0,sceneWide:null,gAlbedoWide:null}},ne.live.includes("half")||ne.live.push("half"),nt}function X(){nt&&(nt.down.dispose(),nt.pass.dispose(),nt=null)}let Z=J=>J==="med"&&C("med").half===!0;function st(J,Ft,$t,Zt,Jt,he){let ue=L();T=ht;let xe=sr(Zt,2),Yt=sr(Jt,2),Ge=g.halfDown;ue.down.bind(),m(Ge),h(rn.u_scene,Ft),h(rn.u_albedo,J.gAlbedo||E),t.uniform2i(Ge.loc.u_par,xe,Yt),t.uniform1f(Ge.loc.u_sceneScale,$t.sceneScale!=null?+$t.sceneScale:1),t.uniform1f(Ge.loc.u_emitMin,$t.emitMin!=null?+$t.emitMin:.02),t.uniform1f(Ge.loc.u_opq,1/Math.max(.001,$t.opaqueAt!=null?+$t.opaqueAt:.5)),Be(t);let ce=ue.ctx;ce.scene=ue.down.tex[0],ce.gAlbedo=ue.down.tex[1],ce.env=J.env,ce.time=J.time,ce.camera.x=Math.floor(Zt/2)+1,ce.camera.y=Math.floor(Jt/2)+1,ce.fieldStatic=J.fieldStatic===!0,ce.sceneStatic=J.sceneStatic===!0,ce.giFull=J.giFull===!0,ce.skyScale=typeof J.skyScale=="number"?J.skyScale:1;let dn=!he&&At(J);ce.skyOff=!!dn;let Ue,oe;if(he){let re=ue.pass.bakeSky(ce);Ue=re?re.tex:null,oe=re?re.dir:null}else Ue=ue.pass.render(ce),oe=ue.pass.directionTex;let Pt=g.halfUp;if(t.disable(t.BLEND),(he?I:y).bind(),m(Pt),h(rn.u_c0,Ue),s&&h(rn.u_c0dir,oe),t.uniform2f(Pt.loc.u_par,xe,Yt),t.uniform2f(Pt.loc.u_c0Inv,1/B,1/b),Bt(Pt,dn,J,$t,Zt,Jt),Be(t),he)return;let ke=ue.pass.debug.stats;ne.traced=ke.traced,ne.fieldSkipped=ke.fieldSkipped,ne.jumped=ke.jumped,pt=""}function At(J){let Ft=J.skyMap;return s&&Ft&&Ft.tex&&Ft.w>0&&Ft.h>0?Ft:null}let Rt=new Float32Array(4);function Bt(J,Ft,$t,Zt,Jt,he){if(J.loc.u_skyCol==null)return;let ue=Zt.sky,xe=typeof $t.skyScale=="number"?$t.skyScale:1;Rt[0]=Ft&&ue?(+ue[0]||0)*xe:0,Rt[1]=Ft&&ue?(+ue[1]||0)*xe:0,Rt[2]=Ft&&ue?(+ue[2]||0)*xe:0,Rt[3]=Ft?1:0,t.uniform4fv(J.loc.u_skyCol,Rt),h(rn.u_skyMap,Ft?Ft.tex:E),t.uniform2i(J.loc.u_skyOff,Ft?Jt-(Ft.x|0):0,Ft?he-(Ft.y|0):0)}function Dt(){if(j)return j;j={jfa:[_e(t,{width:B,height:b,attachments:[l]}),_e(t,{width:B,height:b,attachments:[l]})],field:_e(t,{width:B,height:b,attachments:[{filter:t.LINEAR}]}),light:_e(t,{width:B+er/2,height:b+er/2,attachments:s?[i,i]:[i]}),emit:_e(t,{width:B+er/2,height:b+er/2,attachments:[i]})};for(let J of[...j.light.tex,j.emit.tex[0]])t.bindTexture(t.TEXTURE_2D,J),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR_MIPMAP_LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAX_LEVEL,Math.round(Math.log2(er/2))),t.generateMipmap(t.TEXTURE_2D);return S("lowSeed",Pf,"","buf"),S("lowEmit",jf,"","buf"),S("lowLight",Hf,f,"buf"),S("lowFinal",Vf,f,"buf"),ne.live.includes("low")||ne.live.push("low"),j}function Et(){j&&(j.jfa[0].dispose(),j.jfa[1].dispose(),j.field.dispose(),j.light.dispose(),j.emit.dispose(),j=null)}let et=a.quality==="med"||a.quality==="low"?a.quality:"high",Ot=0,rt=0,Lt=0,zt=!1,vt=new Float64Array(3),Gt=0,wt=1,Wt=2;vt[Gt]=NaN,vt[wt]=NaN;let Q=0,ct=!1,ht=0,lt=!1,at=0,ut=0,pt="",gt=0,qt=0,tt=0,Nt=0,O="",D=0,ft=0,It=!1,_t=new Float32Array(2),Mt=new Float32Array(4),Tt=new Float32Array(8),St=12,Ut=13,Xt=new Float32Array(mo*4),Qt=new Float32Array(mo*3),te=new Float32Array(3),se=new Uint8Array(16),ne={fieldSkipped:!1,lights:0,jumped:!1,skipped:"none",traced:0,live:[],moving:!1,skyMap:!1},Vt={prep:!1,field:!1,link:!1,casc:!1,final:!1,mask:0};function ye(J){let Ft=J.sky;vt[Wt]=(J.bounce!=null?+J.bounce:1)*1.37+(J.sceneScale!=null?+J.sceneScale:1)*2.11+(J.emitMin!=null?+J.emitMin:.02)*31.7+(J.opaqueAt!=null?+J.opaqueAt:.5)*5.3+(J.skyBelow!=null?+J.skyBelow:1)*7.9+(J.absorption!=null?+J.absorption:.008)*113.1+(J.solidDepth!=null?+J.solidDepth:4)*.61+(J.emitterOpacity!=null?+J.emitterOpacity:.1)*17.3+(J.bgOpacity!=null?+J.bgOpacity:0)*23.9+(J.lightGain!=null?+J.lightGain:.35)*3.3+(J.edgeFade!=null?+J.edgeFade*.0731:0)+(J.lowPool!=null?+J.lowPool*.0519:0)+(J.lowShadows===!1?.77:0)+(J.cadence!=null?+J.cadence:2)*.013+(J.cadenceFrom!=null?+J.cadenceFrom:0)*.0171+(Ft?(+Ft[0]||0)*41.3+(+Ft[1]||0)*57.1+(+Ft[2]||0)*71.9:0)}function we(){ne.live.length=0;for(let J in w)ne.live.push(J);nt&&ne.live.push("half"),j&&ne.live.push("low"),V&&ne.live.push("shared")}function be(){for(let J in w)(J!==et||Z(et))&&ht-w[J].lastUsed>us&&H(J);j&&et!=="low"&&ht-D>us&&Et(),nt&&!Z(et)&&ht-T>us&&X(),V&&(et==="low"||Z(et))&&ht-ft>us&&q(),we()}function Se(J){J!==p&&(p=J,x=r+2*J,F=o+2*J,_++,q(),$e())}function $e(){lt=!1,Nt=0,vt[wt]=NaN,pt="",rt=0,Lt=0,vt[Gt]=NaN,Q=0;for(let J in w)for(let Ft of w[J].casc)Ft.valid=!1;nt&&nt.pass.resetHistory()}function ve(J,Ft,$t,Zt){G.use(),t.uniform2i(G.loc.u_fsize,Ft,$t);let Jt=0;for(let he=0;he<Zt.length;he++)J[1-Jt].bind(),h(rn.u_seeds,J[Jt].tex[0]),t.uniform1i(G.loc.u_step,Zt[he]),Be(t),Jt=1-Jt;return J[Jt].tex[0]}function de(J,Ft,$t,Zt){t.uniform2i(J.loc.u_N,Ft.nx,Ft.ny),t.uniform1fv(J.loc.u_s,Ft.U,Ut,1),_t[0]=Ft.shift-sr($t,Ft.s)+p,_t[1]=Ft.shift-sr(Zt,Ft.s)+p,t.uniform2fv(J.loc.u_poff,_t),t.uniform1fv(J.loc.u_maxReloc,Ft.U,St,1)}function Pe(J,Ft,$t,Zt){t.uniform1fv(J.loc.u_sU,Ft.U,Ut,1),_t[0]=Ft.shift-sr($t,Ft.s)+p,_t[1]=Ft.shift-sr(Zt,Ft.s)+p,t.uniform2fv(J.loc.u_poffU,_t),t.uniform1fv(J.loc.u_maxRelocU,Ft.U,St,1)}function Le(J,Ft,$t,Zt,Jt,he,ue,xe,Yt,Ge){let ce=Zt.casc,dn=ce.length,Ue=U();Zt.pWide&&!Ue.vol2&&(Ue.vol2=_e(t,{width:x,height:F,attachments:[i]}));let oe=lt&&!Ge?Math.max(0,$t.bounce!=null?+$t.bounce:1):0,Pt=Ge?null:At(J),ke=!Ge&&(!!Pt||J.skyOff===!0);if(ne.skyMap=!!Pt,Zt.lastUsed=ht,ft=ht,Jt&&Jt.begin("gi.prep"),!Vt.prep){Ue.prep.bind(),m(P),h(rn.u_scene,Ft);let je=p>0&&J.gAlbedoWide?J.gAlbedoWide:null;h(rn.u_albedo,je||J.gAlbedo||E),h(rn.u_prev,y.tex[0]),t.uniform2i(P.loc.u_prevShift,he-at-p,ue-ut-p),t.uniform2i(P.loc.u_prevSize,r,o),t.uniform2i(P.loc.u_albOff,je?0:-p,je?0:-p);let Ae=Zt.def.legacy?0:Math.min(p,$t.edgeFade!=null?Math.max(0,+$t.edgeFade):p1);Tt[0]=oe,Tt[1]=$t.sceneScale!=null?+$t.sceneScale:1,Tt[2]=$t.emitMin!=null?+$t.emitMin:.02,Tt[3]=1/Math.max(.001,$t.opaqueAt!=null?+$t.opaqueAt:.5),Tt[4]=Ae>0?1/Ae:0,t.uniform1fv(P.loc.u_bounce,Tt,0,1),t.uniform1fv(P.loc.u_sceneScale,Tt,1,1),t.uniform1fv(P.loc.u_emitMin,Tt,2,1),t.uniform1fv(P.loc.u_opq,Tt,3,1),t.uniform1fv(P.loc.u_edgeFade,Tt,4,1),Be(t)}let re=Ue.prep.tex[1];h(rn.u_surf,Ue.prep.tex[0]),h(rn.u_vol,re),Zt.pWide&&(Vt.prep||(Ue.vol2.bind(),m(Zt.pWide),Be(t)),re=Ue.vol2.tex[0],h(rn.u_vol,re)),Jt&&Jt.end();let on=!Ge&&(Yt||J.fieldStatic===!0)&&pt===Zt.name&&gt===he&&qt===ue;if(ne.fieldSkipped=on,!on&&!Vt.field){Jt&&Jt.begin("gi.field"),Ue.jfa[0].bind(),z.use(),Be(t);let je=ve(Ue.jfa,x,F,Zt.jfa);Ue.field.bind(),$.use(),h(rn.u_seeds,je),Tt[5]=Zt.reach,t.uniform1fv($.loc.u_reach,Tt,5,1),Be(t),Jt&&Jt.end(),pt=Zt.name,gt=he,qt=ue,tt++}h(rn.u_field,Ue.field.tex[0]);let _n=$t.cadence!=null?$t.cadence|0:2,Dn=$t.cadenceFrom!=null?Math.max(1,$t.cadenceFrom|0):-1,qn=Zt.def.legacy?Ot:rt+Lt,xn=!Ge&&(ct||Q>0)&&Zt.moveAt>0;ne.moving=xn;let gn=0;for(let je=0;je<dn;je++){let Ae=ce[je],Re=Dn>=0?je>=Dn?2:1:xn&&Ae.perM>0?Ae.perM:Ae.per,k=xn&&Ae.perM>0?Ae.phM:Ae.ph;se[je]=Ge||xe||_n<2||!Ae.valid||Re<2||(qn+k)%Re===0?1:0,se[je]&&!(Vt.casc||Vt.mask&1<<je)&&(gn|=1<<je)}if(Ge||(ne.traced=gn),!Vt.link){Jt&&Jt.begin("gi.link");let je=Zt.pLink,Ae=!1;for(let Re=0;Re<dn-1;Re++){let k=ce[Re],R=ce[Re+1];!se[Re]||k.linkEpoch===tt||(Ae||(m(je),Ae=!0),k.link.bind(),t.uniform1f(je.loc.u_visTest,Zt.visTest||!k.bfix?1:0),de(je,k,he,ue),t.uniform2i(je.loc.u_NUi,R.nx,R.ny),Pe(je,R,he,ue),Be(t),k.linkEpoch=tt)}Jt&&Jt.end()}Jt&&Jt.begin("gi.casc");let fn=$t.sky,Qn=typeof J.skyScale=="number"?J.skyScale:1;te[0]=fn?(+fn[0]||0)*Qn:0,te[1]=fn?(+fn[1]||0)*Qn:0,te[2]=fn?(+fn[2]||0)*Qn:0,Ge?(te[0]=1,te[1]=1,te[2]=1):ke&&(te[0]=0,te[1]=0,te[2]=0);let Cn=$t.skyBelow!=null?+$t.skyBelow:1,Ia=($t.absorption!=null?Math.max(0,+$t.absorption||0):.008)*u,da=$t.emitterOpacity!=null?Math.min(1,Math.max(0,+$t.emitterOpacity||0)):.1,Ka=$t.bgOpacity!=null?Math.min(1,Math.max(0,+$t.bgOpacity||0)):0;Mt[0]=Cn,Mt[1]=Ia,Mt[2]=da,Mt[3]=Ka;for(let je=dn-1;je>=0;je--){if(!(gn&1<<je))continue;let Ae=ce[je],Re=Ae.prog;if(Ae.target.bind(),m(Re),de(Re,Ae,he,ue),je===0){let k=sr(Math.floor(he/Ae.s),Ae.pad),R=sr(Math.floor(ue/Ae.s),Ae.pad);t.clearBufferfv(t.COLOR,0,Ba),s&&t.clearBufferfv(t.COLOR,1,Ba),t.viewport(k,R,Ae.nx,Ae.ny),t.uniform2i(Re.loc.u_fcOff,k,R)}else t.uniform2i(Re.loc.u_fcOff,0,0);if(t.uniform1i(Re.loc.u_T,Ae.T),t.uniform1fv(Re.loc.u_t0,Ae.U,0,1),t.uniform1fv(Re.loc.u_t1,Ae.U,1,1),t.uniform2fv(Re.loc.u_winA,Ae.U,2,2),t.uniform2fv(Re.loc.u_winB,Ae.U,4,2),t.uniform1fv(Re.loc.u_angStep,Ae.U,6,1),t.uniform1fv(Re.loc.u_minStep,Ae.U,7,1),t.uniform1fv(Re.loc.u_hit,Ae.U,8,1),t.uniform1i(Re.loc.u_maxSteps,Ae.maxSteps),t.uniform3fv(Re.loc.u_sky,te),t.uniform1fv(Re.loc.u_skyBelow,Mt,0,1),t.uniform1fv(Re.loc.u_sigma,Mt,1,1),t.uniform2fv(Re.loc.u_absorb,Mt,2,2),!Ae.top){let k=ce[je+1];h(rn.u_upper,k.target.tex[0]),je===0&&s&&h(rn.u_upperDir,k.target.tex[1]),h(rn.u_link,Ae.link.tex[0]),t.uniform2f(Re.loc.u_NU,k.nx,k.ny),t.uniform1i(Re.loc.u_TU,k.T),t.uniform2fv(Re.loc.u_invTexU,Ae.U,10,2),Pe(Re,k,he,ue),t.uniform1fv(Re.loc.u_tB,Ae.U,9,1),t.uniform2f(Re.loc.u_upShift,k.valid?Math.floor(he/k.s)-k.lx:0,k.valid?Math.floor(ue/k.s)-k.ly:0)}Be(t),Ae.lx=Math.floor(he/Ae.s),Ae.ly=Math.floor(ue/Ae.s),Ae.valid=!0}Jt&&Jt.end(),Jt&&Jt.begin("gi.final");let $n=ce[0],nr=Zt.pFinal;if((Ge?I:y).bind(),m(nr),h(rn.u_c0,$n.target.tex[0]),Vt.final||t.generateMipmap(t.TEXTURE_2D),s&&(h(rn.u_c0dir,$n.target.tex[1]),Vt.final||t.generateMipmap(t.TEXTURE_2D)),de(nr,$n,he,ue),t.uniform2i(nr.loc.u_c0Off,sr(Math.floor(he/$n.s),$n.pad),sr(Math.floor(ue/$n.s),$n.pad)),_t[0]=1/($n.nx+$n.pad),_t[1]=1/($n.ny+$n.pad),t.uniform2fv(nr.loc.u_c0Inv,_t),t.uniform2f(nr.loc.u_guard,p,p),Tt[6]=Math.max(.05,($t.solidDepth!=null?+$t.solidDepth:4)/u),t.uniform1fv(nr.loc.u_solidDepth,Tt,6,1),Bt(nr,Pt,J,$t,he,ue),Vt.final||Be(t),Jt&&Jt.end(),Ge){for(let je=0;je<dn;je++)ce[je].valid=!1;pt=""}}function Ht(J,Ft,$t,Zt,Jt,he){let ue=Dt();D=ht;let xe=sr(Jt,2),Yt=sr(he,2);Zt&&Zt.begin("gi.field");let Ge=g.lowSeed;ue.jfa[0].bind(),m(Ge),h(rn.u_scene,Ft),t.uniform2i(Ge.loc.u_par,xe,Yt),t.uniform2i(Ge.loc.u_guard,p,p),Be(t);let ce=ve(ue.jfa,B,b,u1);ue.field.bind(),$.use(),h(rn.u_seeds,ce),t.uniform1f($.loc.u_reach,15),Be(t),Zt&&Zt.end(),Zt&&Zt.begin("gi.final");let dn=J.lights,Ue=dn?Math.min(typeof J.lightCount=="number"?J.lightCount:dn.length,dn.length):0,oe=$t.lightGain!=null?+$t.lightGain:.35,Pt=0;for(let gn=0;gn<Ue&&Pt<mo;gn++){let fn=dn[gn];if(!fn||!(fn.intensity>0)||!(fn.radius>0))continue;let Qn=fn.gi??1;if(!(Qn>0))continue;let Cn=fn.color;Xt[Pt*4]=fn.x,Xt[Pt*4+1]=fn.y,Xt[Pt*4+2]=fn.radius,Xt[Pt*4+3]=fn.intensity*oe*Qn,Qt[Pt*3]=Cn?Cn[0]:1,Qt[Pt*3+1]=Cn?Cn[1]:1,Qt[Pt*3+2]=Cn?Cn[2]:1,Pt++}ne.lights=Pt;let ke=g.lowLight,re=sr(Math.floor(Jt/2),er/2),on=sr(Math.floor(he/2),er/2),_n=$t.lowPool!=null?Math.max(0,+$t.lowPool||0):Zf;if(_n>0){let gn=g.lowEmit;ue.emit.bind(),t.clearBufferfv(t.COLOR,0,Ba),t.viewport(re,on,B,b),m(gn),h(rn.u_scene,Ft),t.uniform2i(gn.loc.u_par,xe,Yt),t.uniform2i(gn.loc.u_guard,p,p),t.uniform2f(gn.loc.u_fcOff,re,on),t.uniform1f(gn.loc.u_sceneScale,$t.sceneScale!=null?+$t.sceneScale:1),t.uniform1f(gn.loc.u_emitMin,$t.emitMin!=null?+$t.emitMin:.02),Be(t),h(rn.u_emit,ue.emit.tex[0]),t.generateMipmap(t.TEXTURE_2D)}else h(rn.u_emit,ue.emit.tex[0]);ue.light.bind(),t.clearBufferfv(t.COLOR,0,Ba),s&&t.clearBufferfv(t.COLOR,1,Ba),t.viewport(re,on,B,b),m(ke),t.uniform2f(ke.loc.u_fcOff,re,on),h(rn.u_fieldL,ue.field.tex[0]),t.uniform2f(ke.loc.u_par,xe,Yt),t.uniform2f(ke.loc.u_invLow,1/B,1/b),t.uniform1i(ke.loc.u_n,Pt),t.uniform4fv(ke.loc.u_lpos,Xt),t.uniform3fv(ke.loc.u_lcol,Qt);let Dn=$t.sky,qn=typeof J.skyScale=="number"?J.skyScale:1;te[0]=Dn?(+Dn[0]||0)*qn:0,te[1]=Dn?(+Dn[1]||0)*qn:0,te[2]=Dn?(+Dn[2]||0)*qn:0,t.uniform3fv(ke.loc.u_sky,te),t.uniform1f(ke.loc.u_sigma,$t.absorption!=null?Math.max(0,+$t.absorption||0):.008),t.uniform1f(ke.loc.u_shadows,$t.lowShadows===!1?0:1),t.uniform2f(ke.loc.u_emitInv,1/(B+er/2),1/(b+er/2)),t.uniform1f(ke.loc.u_pool,_n),Be(t);let xn=g.lowFinal;y.bind(),m(xn),h(rn.u_scene,Ft),h(rn.u_c0,ue.light.tex[0]),t.generateMipmap(t.TEXTURE_2D),s&&(h(rn.u_c0dir,ue.light.tex[1]),t.generateMipmap(t.TEXTURE_2D)),t.uniform2f(xn.loc.u_par,xe,Yt),t.uniform2f(xn.loc.u_c0Off,re,on),t.uniform2f(xn.loc.u_c0Inv,1/(B+er/2),1/(b+er/2)),t.uniform2i(xn.loc.u_guard,p,p),t.uniform1f(xn.loc.u_solidDepth,Math.max(.05,$t.solidDepth!=null?+$t.solidDepth:4)),Be(t),Zt&&Zt.end(),pt="",ne.traced=0,ne.fieldSkipped=!1}let Fe={directionTex:s?y.tex[1]:null,encoding:s?{type:"linear",range:1}:{type:"sqrt",range:16},profile:!1,render(J){if(!J||!J.scene)return y.tex[0];let Ft=J.quality;Ft!==et&&(Ft==="high"||Ft==="med"||Ft==="low")&&(et=Ft);let $t=J.env&&J.env.gi||Qf,Zt=J.camera,Jt=(Zt?Math.floor(+Zt.x||0):0)-1,he=(Zt?Math.floor(+Zt.y||0):0)-1,ue=Fe.profile&&J.timer?J.timer:null,xe=J.sceneWide&&J.guard>0&&Fe.wantsGuard(et)?J.guard|0:0;xe!==p&&Se(xe),ht++,et==="low"?D=ht:Z(et)?T=ht:(ft=ht,w[et]&&(w[et].lastUsed=ht)),(ht&63)===0&&be();let Yt=xe>0?J.sceneWide:J.scene,Ge=typeof J.skyScale=="number"?J.skyScale:1,ce=et==="low"?null:At(J);ye($t);let dn=vt[Wt]+Ge*.917+(ce?.0613+(ce.rev|0)%4096*37e-5:0)+(J.skyOff===!0?.0291:0),Ue=$t.sky;if(J.sceneEmpty===!0&&!(Ge>0&&Ue&&(Ue[0]>0||Ue[1]>0||Ue[2]>0))){It||(y.bind(),t.colorMask(!0,!0,!0,!0),t.clearBufferfv(t.COLOR,0,Ba),s&&t.clearBufferfv(t.COLOR,1,Ba),It=!0);for(let on in w)for(let _n of w[on].casc)_n.valid=!1;return lt=!0,at=Jt,ut=he,Nt=0,pt="",ne.skipped="empty",ne.traced=0,ne.fieldSkipped=!0,y.tex[0]}It=!1;let oe=typeof J.time=="number"?J.time:NaN,Pt=oe-vt[Gt];if(zt=lt&&(Pt<0||Pt>d1),vt[Gt]=oe,zt){lt=!1,rt=0,Lt=0;for(let on in w)for(let _n of w[on].casc)_n.valid=!1}let ke=J.sceneStatic===!0&&lt&&Jt===at&&he===ut&&dn===vt[wt]&&et===O;if(ke&&J.giFull!==!0){if(Nt>=h1)return ne.skipped="static",y.tex[0];Nt++}else Nt=0;vt[wt]=dn,O=et,ne.skipped="none",zt||(Pt===0?Lt++:(rt++,Lt=0));let re=et==="low"||Z(et)?0:W(et).moveAt;if(re>0&&lt&&!zt&&Math.max(Math.abs(Jt-at),Math.abs(he-ut))>=re?Q=x1:Q>0&&Q--,t.disable(t.BLEND),t.disable(t.DEPTH_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SCISSOR_TEST),t.disable(t.CULL_FACE),t.disable(t.DITHER),t.colorMask(!0,!0,!0,!0),Ot++,et==="low")Ht(J,Yt,$t,ue,Jt,he);else if(Z(et))st(J,Yt,$t,Jt,he,!1);else{let on=W(et);if(Le(J,Yt,$t,on,ue,Jt,he,ke||J.giFull===!0||zt,!1,!1),zt&&!on.def.legacy)for(let _n=1;_n<m1;_n++)lt=!0,at=Jt,ut=he,Le(J,Yt,$t,on,ue,Jt,he,!0,!0,!1)}return ne.jumped=zt,lt=!0,at=Jt,ut=he,t.activeTexture(t.TEXTURE0),y.tex[0]},bakeSky(J){if(!J)return I&&(I.dispose(),I=null),nt&&nt.pass.bakeSky(null),null;let Ft=J.quality==="med"||J.quality==="low"||J.quality==="high"?J.quality:et;if(!s||!J.scene||Ft==="low")return null;let $t=J.env&&J.env.gi||Qf,Zt=J.camera,Jt=(Zt?Math.floor(+Zt.x||0):0)-1,he=(Zt?Math.floor(+Zt.y||0):0)-1,ue=J.sceneWide&&J.guard>0&&Fe.wantsGuard(Ft)?J.guard|0:0;return ue!==p&&Se(ue),I||(I=_e(t,{width:r,height:o,attachments:[i,M]})),t.disable(t.BLEND),t.disable(t.DEPTH_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SCISSOR_TEST),t.disable(t.CULL_FACE),t.disable(t.DITHER),t.colorMask(!0,!0,!0,!0),Z(Ft)?st(J,ue>0?J.sceneWide:J.scene,$t,Jt,he,!0):Le(J,ue>0?J.sceneWide:J.scene,$t,W(Ft),null,Jt,he,!0,!1,!0),t.activeTexture(t.TEXTURE0),{tex:I.tex[0],dir:I.tex[1]}},lowPool(){return Zf>0},wantsGuard(J){return(J==="high"||J==="med")&&C(J).guard!==!1},setQuality(J){J!=="high"&&J!=="med"&&J!=="low"||(et=J,J==="low"?(Dt(),D=ht):Z(J)?(L(),T=ht):(W(J).lastUsed=ht,U(),ft=ht),we())},resetHistory:$e,dispose(){for(let J in g)t.deleteProgram(g[J].program);for(let J in w)H(J);Et(),X(),q(),y.dispose(),I&&(I.dispose(),I=null),t.deleteTexture(E)},debug:{width:r,height:o,isFloat:s,stats:ne,skip:Vt,get quality(){return et},get guard(){return p},get frame(){return Ot},get tier(){return et==="low"?null:Z(et)?L().pass.debug.tier:W(et)},get half(){return nt?nt.pass:null},get low(){return j},out:y,get targets(){let J=U();return{prep:J.prep,vol2:J.vol2,jfa:J.jfa,field:J.field,out:y}},freeIdle:be,expire(){for(let J in w)w[J].lastUsed=-1e9;D=-1e9,ft=-1e9,T=-1e9,be()},jfaSteps:Kf,useLegacy(J){ct!==!!J&&(ct=!!J,$e())},get legacy(){return ct},get moveHold(){return Q},defineTier(J,Ft){Ft?v[J]={...Gl[J],...Ft}:delete v[J],delete A[J],H(J),J==="med"&&X(),$e()},taps(){if(Z(et))return nt?nt.pass.debug.taps():[];let J=et==="low"?null:w[et];if(!J||!s)return[];let Ft=t.createFramebuffer(),$t=[];t.bindFramebuffer(t.FRAMEBUFFER,Ft);for(let Zt of J.casc){let Jt=Zt.target.width,he=Zt.target.height,ue=new Float32Array(Jt*he*4);t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,Zt.target.tex[Zt.c===0?1:0],0),t.readBuffer(t.COLOR_ATTACHMENT0),t.readPixels(0,0,Jt,he,t.RGBA,t.FLOAT,ue);let xe=0;for(let Yt=Zt.c===0?2:3;Yt<ue.length;Yt+=4)xe+=ue[Yt];$t.push(Math.round(xe))}return t.bindFramebuffer(t.FRAMEBUFFER,null),t.deleteFramebuffer(Ft),$t}}};return Fe}var rn,Gl,er,Kf,f1,u1,h1,d1,m1,Zf,p1,x1,us,Qf,Ba,sr,Wl=Qe(()=>{Hn();Yf();rn={u_scene:0,u_albedo:1,u_prev:2,u_surf:3,u_vol:4,u_seeds:5,u_field:6,u_upper:7,u_link:8,u_c0:9,u_c0dir:10,u_fieldL:11,u_upperDir:12,u_emit:13,u_skyMap:14},Gl={high:{s0:1,L0:1,n:5,wide:!1,fix:"bilinear",overlap:1.5,per:[1,1,2,4,4],ph:[0,0,1,0,2],perMove:[1,1,1,2,2],phMove:[0,0,0,0,1],moveAt:3,maxSteps:[5,10,16,20,28],minStep:[1,1,1.25,1.5,1.75]},med:{half:!0,guard:!1,sub:{s0:1,L0:1,n:5,wide:!1,fix:"bilinear",overlap:1.5,per:[1,1,2,4,4],ph:[0,0,1,0,2],perMove:[1,1,1,2,2],phMove:[0,0,0,0,1],moveAt:2,maxSteps:[5,10,16,20,28],minStep:[1,1,1.25,1.5,1.75]}}},er=32,Kf=[1,32,16,8,4,2,1],f1=[1,16,8,4,2,1],u1=[1,8,4,2,1],h1=12,d1=.25,m1=3,Zf=1,p1=0,x1=6,us=300,Qf=Object.freeze({}),Ba=new Float32Array(4),sr=(t,e)=>(t%e+e)%e});function tu(t,e,n,a={}){let r=a.pad??1,o=n.width-2*r,s=n.height-2*r,i=!!e.floatTargets,l=Math.min(e.maxTextureSize,8192),c=null,f=null,u=null,d=null,p=new Int32Array(4),x=new Float32Array(2),F=new Float32Array(4),_={tex:null,x:0,y:0,w:0,h:0,rev:0},g=!1;function S(){c||(c=De(t,Ve,y1,"sky.add"),c.use(),t.uniform1i(c.loc.u_tex,0),t.uniform1i(c.loc.u_dir,1),f=De(t,Ve,M1,"sky.resolve"),f.use(),t.uniform1i(f.loc.u_acc,0))}return{ok:i,get map(){return _.tex?_:null},get building(){return g},get bytes(){return(u?u.width*u.height*4:0)+(d?d.width*d.height*8:0)},begin(m,h,M,y,E,B){if(!i||!(M>0&&y>0)||M>l||y>l)return!1;S();let b=!!u&&u.width===M&&u.height===y&&_.x===m&&_.y===h;if(!(!!E&&b&&!!_.tex))u&&(u.width!==M||u.height!==y)&&(u.dispose(),u=null),u||(u=_e(t,{width:M,height:y,attachments:[{}]})),B&&b||(_.tex=null),_.x=m,_.y=h,_.w=M,_.h=y,p[0]=0,p[1]=0,p[2]=M,p[3]=y;else{let j=E,I=Math.max(0,Math.floor(j[0])),P=Math.max(0,Math.floor(j[1]));p[0]=I,p[1]=P,p[2]=Math.max(0,Math.min(M,Math.ceil(j[0]+j[2]))-I),p[3]=Math.max(0,Math.min(y,Math.ceil(j[1]+j[3]))-P)}return d&&(d.width!==M||d.height!==y)&&(d.dispose(),d=null),d||(d=_e(t,{width:M,height:y,attachments:[{internalFormat:t.RGBA16F,format:t.RGBA,type:t.HALF_FLOAT}]})),d.bind(),t.disable(t.BLEND),t.enable(t.SCISSOR_TEST),t.scissor(p[0],p[1],p[2],p[3]),t.clearBufferfv(t.COLOR,0,F),t.disable(t.SCISSOR_TEST),g=!0,!0},add(m,h,M,y,E,B){if(!g||!d||!c)return;let b=M-_.x,V=y-_.y,j=Math.max(p[0],b),I=Math.max(p[1],V),P=Math.min(p[0]+p[2],b+o),z=Math.min(p[1]+p[3],V+s);P<=j||z<=I||(d.bind(),t.enable(t.SCISSOR_TEST),t.scissor(j,I,P-j,z-I),t.enable(t.BLEND),t.blendFunc(t.ONE,t.ONE),c.use(),t.activeTexture(t.TEXTURE1),t.bindTexture(t.TEXTURE_2D,h),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,m),t.uniform2i(c.loc.u_org,b,V),x[0]=o,x[1]=s,t.uniform2fv(c.loc.u_view,x),x[0]=1/Math.max(1,E),x[1]=1/Math.max(1,B),t.uniform2fv(c.loc.u_ramp,x),t.uniform1i(c.loc.u_pad,r),Be(t),t.disable(t.BLEND),t.disable(t.SCISSOR_TEST))},finish(){if(!g||!d||!u||!f){g=!1;return}u.bind(),t.disable(t.BLEND),t.enable(t.SCISSOR_TEST),t.scissor(p[0],p[1],p[2],p[3]),f.use(),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,d.tex[0]),Be(t),t.disable(t.SCISSOR_TEST),d.dispose(),d=null,g=!1,_.tex=u.tex[0],_.rev=_.rev+1|0},cancel(){d&&(d.dispose(),d=null),g=!1},release(){d&&(d.dispose(),d=null),u&&(u.dispose(),u=null),_.tex=null,_.w=0,_.h=0,g=!1},dispose(){d&&d.dispose(),u&&u.dispose(),d=null,u=null,_.tex=null,g=!1,c&&t.deleteProgram(c.program),f&&t.deleteProgram(f.program),c=null,f=null}}}var Jf,y1,M1,eu=Qe(()=>{Hn();Jf=`#version 300 es
precision highp float;
precision highp int;
precision highp sampler2D;
`,y1=`${Jf}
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
`,M1=`${Jf}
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
`});function Hl(t,e,n){let a=n.width,r=n.height,o=Je(n.viewWidth||n.width-2,n.viewHeight||n.height-2),s=Math.ceil(a/2),i=Math.ceil(r/2),l=s+1,c=i+1,f=Er(t,e),u={filter:t.LINEAR},d=_e(t,{width:l,height:c,attachments:[u]}),p=_e(t,{width:l,height:c,attachments:[{...f,...u}]}),x=_e(t,{width:l,height:c,attachments:[{...f,...u}]});for(let G of[p,x])t.bindTexture(t.TEXTURE_2D,G.tex[0]),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR_MIPMAP_LINEAR),t.generateMipmap(t.TEXTURE_2D);t.bindTexture(t.TEXTURE_2D,null);let F=_e(t,{width:s,height:i,attachments:[{...f,...u}]}),_=De(t,Ve,b1,"shafts.mask"),g={},S=G=>g[G]||(g[G]=[0,1,2].map($=>De(t,Ve,_1(G,$),`shafts.march${$}.${G}`))),m="high",h=G=>Math.max(3,Math.min(12,Math.round(Math.cbrt(G))));S(h(po.high));let M={u_gAux:{tex:null,unit:0},u_gAlbedo:{tex:null,unit:1},u_anchor:new Int32Array(2),u_z:new Float32Array(4),u_glow:new Float32Array(4),u_k:new Float32Array(4),u_midOcc:.15,u_glowB:new Float32Array(4),u_glowC:new Float32Array(2),u_glowD:new Float32Array(4),u_glowE:new Float32Array(2),u_glowPow:1},y={u_src:{tex:null,unit:0},u_srcTexel:new Float32Array([1/l,1/c]),u_anchor:new Float32Array(2),u_fragOff:new Float32Array(2),u_light:new Float32Array(3),u_march:new Float32Array(4),u_soft:0,u_color:new Float32Array(3),u_streak:new Float32Array(4),u_phase:new Float32Array(4),u_ref:new Float32Array(4),u_camera:new Float32Array(2),u_breathe:new Float32Array(2)},E=new Float32Array(13),B=null,b=null,V=null,j=null,I=null,P=null,z=[];return{render(G){let $=G.env||{},U=$.shafts||{},q=U.streak||{};t.disable(t.BLEND),t.disable(t.DEPTH_TEST),t.disable(t.SCISSOR_TEST),t.disable(t.CULL_FACE),t.disable(t.STENCIL_TEST),t.colorMask(!0,!0,!0,!0);let w=ze(U.intensity,.75);if(U.enabled===!1||U.enabled===void 0&&!$.shafts||w<=0||!G.gAux)return E[0]=0,G.shaftBeam=E,F.bind(),t.clearColor(0,0,0,0),t.clear(t.COLOR_BUFFER_BIT),t.bindFramebuffer(t.FRAMEBUFFER,null),F.tex[0];let v=G.camera,A=v?Math.floor(v.x):0,C=v?Math.floor(v.y):0,W=U.anchor==="screen",Y=W?0:A+1&1,H=W?0:C+1&1,nt=+G.time||0,T=ze(U.fps,12),L=T>0?Math.floor(nt*T)/T:nt,X=ze(U.zNear,.5),Z=Math.max(ze(U.zFar,.95),X+.01),st=Math.min(1,Math.max(0,ze(U.occlusion,.4))),At=st*st*ds,Rt=Math.min(ds,1/Math.max(1,ze(U.sourceDepth,20*o))),Bt=U.source||$.sky&&$.sky.glow||null,Dt=$.well&&typeof $.well.x=="number"?$.well:null,Et=Dt?ze(Dt.parallax,.25):0,et=G.cameraF?+G.cameraF.x||0:A,Ot=Dt?Math.floor(et*Et):0,rt=G.cameraF?+G.cameraF.y||0:C,Lt=Dt&&typeof Dt.y=="number"?Dt.y-Math.floor(rt*Et)+1:0;M.u_gAux.tex=G.gAux,M.u_gAlbedo.tex=G.gAlbedo||G.gAux,M.u_anchor[0]=Y,M.u_anchor[1]=H,M.u_z[0]=X,M.u_z[1]=Z,M.u_z[2]=ze(U.zFrame,.2),M.u_z[3]=Math.max(0,ze(U.farGain,.9));let zt=Bt?ze(Bt.radius,.6):.6;M.u_glow[0]=Dt?Dt.x-Ot+1:(Bt?ze(Bt.x,.5):.5)*a,M.u_glow[1]=Lt+(Bt?ze(Bt.y,0):0)*r,M.u_glow[2]=1/Math.max(1,zt*r),M.u_glow[3]=Bt||Dt?Math.min(1,Math.max(0,ze(U.glowWeight,1))):0,M.u_glowB[0]=1/Math.max(1,(Bt?ze(Bt.radiusY,zt):zt)*r),M.u_glowPow=Math.min(4,Math.max(.5,Bt?ze(Bt.power,1):1));let vt=U.sources&&U.sources.length?U.sources[0]:null;if(vt&&M.u_glow[3]>0){let O=ze(vt.radius,.3);M.u_glowB[1]=Math.max(0,ze(vt.weight,.5)),M.u_glowB[2]=typeof vt.worldX=="number"?vt.worldX-Math.floor(et*(Et||.25))+1:ze(vt.x,.5)*a,M.u_glowB[3]=typeof vt.worldY=="number"?vt.worldY-Math.floor(rt*(Et||.25))+1:ze(vt.y,0)*r,M.u_glowC[0]=1/Math.max(1,O*r),M.u_glowC[1]=1/Math.max(1,ze(vt.radiusY,O)*r)}else M.u_glowB[1]=0;let Gt=U.sources&&U.sources.length>1?U.sources[1]:null;if(Gt&&M.u_glow[3]>0){let O=ze(Gt.radius,.3);M.u_glowD[0]=Math.max(0,ze(Gt.weight,.5)),M.u_glowD[1]=typeof Gt.worldX=="number"?Gt.worldX-Math.floor(et*(Et||.25))+1:ze(Gt.x,.5)*a,M.u_glowD[2]=typeof Gt.worldY=="number"?Gt.worldY-Math.floor(rt*(Et||.25))+1:ze(Gt.y,0)*r,M.u_glowE[0]=1/Math.max(1,O*r),M.u_glowE[1]=1/Math.max(1,ze(Gt.radiusY,O)*r)}else M.u_glowD[0]=0;M.u_k[0]=At,M.u_k[1]=Rt,M.u_k[2]=G.gAlbedo?Math.max(0,ze(U.skyLum,0)):0,M.u_k[3]=1/ds,M.u_midOcc=Math.max(0,ze(U.midOcclusion,.15)),d.bind(),_.use(),_.set(M),Be(t);let wt=h(ze(U.samples,po[G.quality]||po[m]||po.high)),Wt=S(wt),ct=Math.max(8,ze(U.density,1.5)*r)/(wt*wt*wt),ht=Math.log(Math.min(1,Math.max(.5,ze(U.decay,.985))))*32/r,lt=U.mode?U.mode==="radial":!!U.origin;if(lt){let O=U.origin||S1;y.u_light[0]=ze(O[0],.5)*a,y.u_light[1]=ze(O[1],-.35)*r,y.u_light[2]=1}else{let O=U.dir||$.sun&&$.sun.dir||E1,D=+O[0]||0,ft=+O[1]||0,It=Math.hypot(D,ft);It<1e-6?(D=0,ft=1):(D/=It,ft/=It),y.u_light[0]=-D,y.u_light[1]=-ft,y.u_light[2]=0}y.u_anchor[0]=Y,y.u_anchor[1]=H;let at=U.color||z1,ut=w*w1;y.u_color[0]=ze(at[0],1)*ut,y.u_color[1]=ze(at[1],1)*ut,y.u_color[2]=ze(at[2],1)*ut;let pt=Math.max(3,q.count>0?a/q.count:ze(q.scale,36*o));y.u_streak[0]=1/pt,y.u_streak[1]=Math.min(1,Math.max(0,ze(q.contrast,.26))),y.u_streak[2]=Math.max(0,ze(U.noise,0)),y.u_streak[3]=Math.max(0,ze(U.motes,0));let gt=Wr($,ze(q.speed,0))*L/pt+(Dt?0:A*ze(q.parallax,.1)/pt),qt=ze(q.sway,0)>0?ze(q.sway,0)*Math.sin(6.2831853*nt/Math.max(1,ho($,ze(q.swayPeriod,24))))/pt:0;y.u_phase[0]=gt+qt+3.7,y.u_phase[1]=-gt*1.7+qt*2.37+31.7,y.u_phase[2]=gt*.45+qt*.41+7.3,y.u_phase[3]=Wr($,L*.06),y.u_ref[0]=lt?Math.max(60,Math.hypot(y.u_light[0]-a/2,y.u_light[1]-r/2)):1,y.u_ref[1]=Dt?M.u_glow[0]:a/2,y.u_ref[2]=r/2,y.u_ref[3]=nt,y.u_breathe[0]=Math.max(0,ze(q.breathe,0)),y.u_breathe[1]=6.2831853*nt/Math.max(.5,ho($,ze(q.breathePeriod,6.5))),E[0]=1,E[1]=y.u_streak[0],E[2]=y.u_phase[0],E[3]=y.u_phase[1],E[4]=y.u_phase[2],E[5]=y.u_light[0],E[6]=y.u_light[1],E[7]=y.u_ref[1],E[8]=y.u_ref[2],E[9]=y.u_light[2],E[10]=y.u_ref[0],E[11]=y.u_breathe[0],E[12]=y.u_breathe[1],G.shaftBeam=E,y.u_camera[0]=A,y.u_camera[1]=C;let tt=Math.max(0,ze(U.softness,.4));y.u_soft=tt;let Nt=ct;for(let O=0;O<3;O++){let D=O===0?p:O===1?x:F;y.u_src.tex=O===0?d.tex[0]:O===1?p.tex[0]:x.tex[0],y.u_fragOff[0]=O===2?0:-Y,y.u_fragOff[1]=O===2?0:-H,y.u_march[0]=Nt,y.u_march[1]=Math.exp(ht*Nt),y.u_march[2]=1-Math.exp(-Rt*ct),y.u_march[3]=ds,D.bind(),Wt[O].use(),Wt[O].set(y),Be(t),O<2&&tt>0&&(t.bindTexture(t.TEXTURE_2D,D.tex[0]),t.generateMipmap(t.TEXTURE_2D)),Nt*=wt}return t.activeTexture(t.TEXTURE1),t.bindTexture(t.TEXTURE_2D,null),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,null),t.bindFramebuffer(t.FRAMEBUFFER,null),F.tex[0]},outWidth:s,outHeight:i,canFreeze:!!e.floatTargets,freezeBegin(G){let $=1,U=0,q=[];for(let w of G)q.push(U),$=Math.max($,w.w),U+=w.h+T1;return U=Math.max(1,U),(!B||B.width!==$||B.height!==U)&&(B&&B.dispose(),B=_e(t,{width:$,height:U,attachments:[{...f,...u}]})),(!b||b.width!==$||b.height!==U)&&(b&&b.dispose(),b=_e(t,{width:$,height:U,attachments:[{...f},{...f}]})),(!V||V.width!==$||V.height!==U)&&(V&&V.dispose(),V=_e(t,{width:$,height:U,attachments:[{...f}]})),I||(I=De(t,Ve,v1,"shafts.freezeAdd"),j=De(t,Ve,k1,"shafts.freezeMax"),P=De(t,Ve,A1,"shafts.freezeEnd")),z=G.map((w,v)=>({y:q[v],w:w.w,h:w.h})),t.disable(t.SCISSOR_TEST),t.disable(t.BLEND),t.clearColor(0,0,0,0),b.bind(),t.clear(t.COLOR_BUFFER_BIT),V.bind(),t.clear(t.COLOR_BUFFER_BIT),t.bindFramebuffer(t.FRAMEBUFFER,null),q},freezeAdd(G,$,U){let q=z[G];!b||!I||!q||(b.bind(),t.enable(t.SCISSOR_TEST),t.scissor(0,q.y,q.w,q.h),t.enable(t.BLEND),t.blendFunc(t.ONE,t.ONE),t.useProgram(I.program),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,F.tex[0]),t.uniform1i(I.loc.u_src,0),t.uniform2i(I.loc.u_off,$,q.y+U),Be(t),V&&j&&(V.bind(),t.scissor(0,q.y,q.w,q.h),t.blendEquation(t.MAX),t.useProgram(j.program),t.uniform1i(j.loc.u_src,0),t.uniform2i(j.loc.u_off,$,q.y+U),Be(t),t.blendEquation(t.FUNC_ADD)),t.disable(t.BLEND),t.disable(t.SCISSOR_TEST),t.bindTexture(t.TEXTURE_2D,null),t.bindFramebuffer(t.FRAMEBUFFER,null))},freezeEnd(G,$=.15,U=.6){if(!(!b||!B||!P||!V)){B.bind(),t.disable(t.BLEND),t.disable(t.SCISSOR_TEST),t.clearColor(0,0,0,0),t.clear(t.COLOR_BUFFER_BIT),t.useProgram(P.program),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,b.tex[0]),t.activeTexture(t.TEXTURE1),t.bindTexture(t.TEXTURE_2D,b.tex[1]),t.activeTexture(t.TEXTURE2),t.bindTexture(t.TEXTURE_2D,V.tex[0]),t.uniform1i(P.loc.u_sum,0),t.uniform1i(P.loc.u_cnt,1),t.uniform1i(P.loc.u_max,2),t.uniform2f(P.loc.u_range,$,Math.max(U,$+.001)),t.enable(t.SCISSOR_TEST);for(let q=0;q<z.length;q++){let w=z[q];t.scissor(0,w.y,w.w,w.h),t.uniform1f(P.loc.u_peak,G?Math.min(1,Math.max(0,+G[q]||0)):0),Be(t)}t.disable(t.SCISSOR_TEST),t.activeTexture(t.TEXTURE2),t.bindTexture(t.TEXTURE_2D,null),t.activeTexture(t.TEXTURE1),t.bindTexture(t.TEXTURE_2D,null),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,null),t.bindFramebuffer(t.FRAMEBUFFER,null)}},freezeRelease(){b&&(b.dispose(),b=null),V&&(V.dispose(),V=null),z=[]},get frozenTexture(){return B?B.tex[0]:null},get frozenWidth(){return B?B.width:0},get frozenHeight(){return B?B.height:0},setQuality(G){m=G in po?G:"high",S(h(po[m]))},get maskTexture(){return d.tex[0]},dispose(){d.dispose(),p.dispose(),x.dispose(),F.dispose(),B&&(B.dispose(),B=null),b&&(b.dispose(),b=null),V&&(V.dispose(),V=null),j&&t.deleteProgram(j.program),I&&t.deleteProgram(I.program),P&&t.deleteProgram(P.program),t.deleteProgram(_.program);for(let G in g)for(let $ of g[G])t.deleteProgram($.program)}}}var po,ds,w1,g1,b1,_1,v1,k1,A1,T1,S1,E1,z1,ze,Vl=Qe(()=>{Hn();_a();fe();po={high:512,med:216,low:125},ds=1,w1=.4,g1=`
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
}`,b1=`#version 300 es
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
}`,_1=(t,e)=>`#version 300 es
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
${g1}`:""}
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
}`;v1=`#version 300 es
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
}`,k1=`#version 300 es
precision highp float; precision highp int; precision highp sampler2D;
uniform sampler2D u_src;
uniform ivec2 u_off;
out vec4 o_color;
void main() {
  ivec2 t = ivec2(gl_FragCoord.xy) - u_off;
  ivec2 size = textureSize(u_src, 0);
  if (t.x < 0 || t.y < 0 || t.x >= size.x || t.y >= size.y) discard;
  o_color = texelFetch(u_src, t, 0);
}`,A1=`#version 300 es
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
}`,T1=2,S1=[.5,-.35],E1=[.35,.94],z1=[1,1,1],ze=(t,e)=>typeof t=="number"&&Number.isFinite(t)?t:e});function Kl(t,e,n){let a=n.depth||pn,r=n.width,o=n.height,s=Je(n.viewWidth||n.width-2,n.viewHeight||n.height-2),i=Math.min(1,s),l=Math.ceil((r+8)/8)*8,c=Math.ceil((o+8)/8)*8,f=[{...Er(t,e),filter:t.LINEAR}];if(e.floatTargets)try{let T=[{internalFormat:t.R11F_G11F_B10F,format:t.RGB,type:t.UNSIGNED_INT_10F_11F_11F_REV,filter:t.LINEAR}];_e(t,{width:4,height:4,attachments:T}).dispose(),f=T}catch{}let u=(T,L)=>_e(t,{width:T,height:L,attachments:f}),d=u(l/2,c/2),p=u(l/4,c/4),x=u(l/8,c/8),F=u(l/2,c/2),_=u(r,o),g=u(l/4,c/4),S=new Float32Array([2/l,2/c]),m=new Float32Array([4/l,4/c]),h=new Float32Array([8/l,8/c]),M=De(t,Ve,F1,"bloom.extract"),y=De(t,Ve,L1,"bloom.down"),E=De(t,Ve,R1,"bloom.downblur"),B=De(t,Ve,I1,"bloom.combine"),b=De(t,Ve,N1,"bloom.resolve"),V=De(t,Ve,O1,"bloom.glow"),j=new Float32Array([1/l,1/c,0,0]),I=new Float32Array(2),P={u_src:{tex:null,unit:0},u_srcTexel:null,u_spread:1,u_thr:new Float32Array(2),u_vsize:new Float32Array([l,c,0,0]),u_winN:0,u_win:new Float32Array(Yl*4)},z=De(t,Ve,D1,"bloom.quant"),G={internalFormat:t.R8,format:t.RED,type:t.UNSIGNED_BYTE,filter:t.NEAREST},$=null;try{$=[_e(t,{width:r,height:o,attachments:[f[0],G]}),_e(t,{width:r,height:o,attachments:[f[0],G]})]}catch{$=null}let U=0,q=NaN,w=NaN,v={u_src:{tex:_.tex[0],unit:0},u_prev:{tex:null,unit:1},u_shift:new Int32Array(2),u_q:new Float32Array(3),u_glow:{tex:g.tex[0],unit:2},u_glowP:j,u_glowAnchor:I,u_gAux:{tex:null,unit:3},u_dw:new Float32Array(4),u_gsd:0,u_clsAnchor:new Int32Array(Xe*2),u_clsZ:new Float32Array(Xe).fill(-10),u_clsWorld:0,u_clsSky:-1,u_clsCount:1},A=Math.round(a.behind*255)+.5,C={u_hdr:{tex:null,unit:0},u_gAux:{tex:null,unit:1},u_anchor:new Int32Array(2),u_p:new Float32Array(4),u_max:6},W={u_src:{tex:null,unit:0},u_srcTexel:S,u_spread:1,u_anchor:new Float32Array(2)},Y={u_src:W.u_src,u_srcTexel:S,u_anchor:W.u_anchor,u_addGlow:0,u_glow:{tex:g.tex[0],unit:2},u_glowP:j,u_glowAnchor:I},H={u_l1:{tex:d.tex[0],unit:0},u_l2:{tex:p.tex[0],unit:1},u_l3:{tex:x.tex[0],unit:2},u_t1:S,u_t2:m,u_t3:h,u_w:new Float32Array(3)},nt=()=>(_.bind(),t.clearColor(0,0,0,0),t.clear(t.COLOR_BUFFER_BIT),t.bindFramebuffer(t.FRAMEBUFFER,null),_.tex[0]);return{render(T,L){let X=T.env||{},Z=X.bloom||{};t.disable(t.BLEND),t.disable(t.DEPTH_TEST),t.disable(t.SCISSOR_TEST),t.disable(t.CULL_FACE),t.disable(t.STENCIL_TEST),t.colorMask(!0,!0,!0,!0);let st=kn(Z.intensity,1.6);if(Z.enabled===!1||st<=0||!L||!T.gAux)return nt();let At=T.camera,Rt=At?Math.floor(At.x):0,Bt=At?Math.floor(At.y):0,Dt=((Rt-1)%8+8)%8,Et=((Bt-1)%8+8)%8;C.u_hdr.tex=L,C.u_gAux.tex=T.gAux,C.u_anchor[0]=Dt,C.u_anchor[1]=Et,C.u_p[0]=kn(Z.threshold,.95),C.u_p[1]=1/Math.max(.001,kn(Z.knee,.5)),C.u_p[2]=Math.max(0,kn(Z.emissive,.8)),C.u_p[3]=Math.max(0,kn(Z.sky,.1)),C.u_max=Math.max(.1,kn(Z.max,6)),d.bind(),M.use(),M.set(C),Be(t),t.activeTexture(t.TEXTURE1),t.bindTexture(t.TEXTURE_2D,null);let et=Math.max(0,kn(Z.halo,.1));W.u_src.tex=d.tex[0],W.u_srcTexel=S,p.bind(),y.use(),y.set(W),Be(t),W.u_src.tex=p.tex[0],W.u_srcTexel=m,W.u_spread=Math.min(40,Math.max(8*i,kn(Z.radius,10*s)))/22,x.bind(),E.use(),E.set(W),Be(t);let Ot=Z.glow||P1,rt=Math.max(0,kn(Ot.gain,1.8))*st;if(j[2]=rt,I[0]=Dt,I[1]=Et,rt>0){P.u_src.tex=p.tex[0],P.u_srcTexel=m,P.u_spread=Math.min(40,Math.max(6*i,kn(Ot.radius,8*s)))/11.2,P.u_thr[0]=Math.max(0,kn(Ot.threshold,.02)),P.u_thr[1]=1/Math.max(.001,kn(Ot.knee,.04)),P.u_vsize[2]=Dt,P.u_vsize[3]=Et;let vt=0,Gt=Ot.points===!1?null:T.lights,wt=Math.max(4,kn(Ot.window,10*s)),Wt=T.pointRampFrame===T.frame;if(Gt)for(let Q=0;Q<Gt.length&&vt<Yl;Q++){let ct=Gt[Q];if(ct.kind!==1||ct.soft||!(ct.intensity>0)||ct.x<-48||ct.y<-48||ct.x>r+48||ct.y>o+48)continue;let ht=vt*4,lt=Math.min(2.5,Math.max(.5,ct.radius/96));P.u_win[ht]=ct.x,P.u_win[ht+1]=ct.y,P.u_win[ht+2]=wt*lt,P.u_win[ht+3]=Math.min(1,ct.intensity)*(Wt&&typeof ct.ramp=="number"?ct.ramp:1),vt++}P.u_winN=vt,Gt&&vt===0?j[2]=0:(g.bind(),V.use(),V.set(P),Be(t))}let Lt=Math.max(0,kn(Z.tight,1.4));H.u_w[0]=st*Lt*.6,H.u_w[1]=st*Lt*.9,H.u_w[2]=st*et*C1,F.bind(),B.use(),B.set(H),Be(t),t.activeTexture(t.TEXTURE2),t.bindTexture(t.TEXTURE_2D,null),t.activeTexture(t.TEXTURE1),t.bindTexture(t.TEXTURE_2D,null);let zt=Math.max(0,kn(Z.quant,.05));if(W.u_src.tex=F.tex[0],W.u_srcTexel=S,W.u_anchor[0]=Dt,W.u_anchor[1]=Et,Y.u_addGlow=zt>0&&$?0:1,_.bind(),b.use(),b.set(Y),Be(t),t.activeTexture(t.TEXTURE2),t.bindTexture(t.TEXTURE_2D,null),T.bloomQuantized=!1,zt>0&&$){let vt=$[U],Gt=$[1-U],wt=Rt-q,Wt=Bt-w,Q=!(Math.abs(wt)<=64&&Math.abs(Wt)<=64);v.u_prev.tex=Gt.tex[1],v.u_shift[0]=Q?1e4:wt,v.u_shift[1]=Q?0:Wt,v.u_q[0]=zt,v.u_q[1]=Math.min(.45,Math.max(0,kn(Z.hyst,.2))),v.u_q[2]=kn(Z.half,0)>0?1:0;let ct=T.cls;return v.u_gAux.tex=T.gAux,v.u_dw[0]=ct?Math.min(1,Math.max(0,kn(Z.ditherFar,0))):0,v.u_dw[1]=ct?Math.min(1,Math.max(0,kn(Z.dither,0))):0,v.u_dw[2]=ct&&j[2]>0?Math.max(0,kn(Ot.step,0)):0,v.u_dw[3]=A,v.u_gsd=Math.min(1,Math.max(0,kn(Ot.stepDither,0))),ct&&(v.u_clsAnchor=ct.anchor,v.u_clsZ=ct.z,v.u_clsWorld=ct.world,v.u_clsSky=ct.sky,v.u_clsCount=ct.count),vt.bind(),z.use(),z.set(v),Be(t),q=Rt,w=Bt,U=1-U,T.bloomQuantized=!0,t.activeTexture(t.TEXTURE3),t.bindTexture(t.TEXTURE_2D,null),t.activeTexture(t.TEXTURE2),t.bindTexture(t.TEXTURE_2D,null),t.activeTexture(t.TEXTURE1),t.bindTexture(t.TEXTURE_2D,null),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,null),t.bindFramebuffer(t.FRAMEBUFFER,null),vt.tex[0]}return t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,null),t.bindFramebuffer(t.FRAMEBUFFER,null),_.tex[0]},resetHistory(){q=NaN,w=NaN},dispose(){for(let T of[d,p,x,g,F,_])T.dispose();if($)for(let T of $)T.dispose();for(let T of[M,y,E,B,b,z,V])t.deleteProgram(T.program)}}}var ja,F1,L1,R1,I1,Yl,O1,nu,N1,D1,C1,P1,kn,Zl=Qe(()=>{Hn();Fr();Pa();cn();fe();ja=`#version 300 es
precision highp float; precision highp int; precision highp sampler2D;
`,F1=ja+`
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
}`,L1=ja+`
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
}`,R1=ja+`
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
}`,I1=ja+`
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
}`,Yl=6,O1=ja+`#define GLOW_LIGHTS ${Yl}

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
}`,N1=ja+`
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
}`,D1=ja+`
${Ma}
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
}`,C1=3.5;P1=Object.freeze({}),kn=(t,e)=>typeof t=="number"&&Number.isFinite(t)?t:e});var yu={};dd(yu,{AMBIENT_CEILING:()=>uu,BLOOM_LAND:()=>mu,BLOOM_LAND_GAIN:()=>pu,DEBUG_VIEW_NAMES:()=>cu,DEFAULT_HEIGHT:()=>su,DEFAULT_WIDTH:()=>iu,GI_GUARD_DEFAULT:()=>lu,LIGHT_ENV_FIELDS:()=>gf,LIGHT_PASS_SLOTS:()=>fu,PAD:()=>Aa,RIM_PLANE:()=>ms,RIM_SOLID:()=>hu,captureToDataURL:()=>xu,createRenderer:()=>G1,createResolvedEnv:()=>du,getLightPass:()=>j1,registerLightPass:()=>B1,resolveEnv:()=>ps});function B1(t,e){if(!(t in xs))throw new Error(`registerLightPass: unknown slot "${t}" (${fu.join(", ")})`);xs[t]=e}function du(){let t=e=>new Float32Array(e);return{camF:new Float64Array(2),camI:new Int32Array(2),time:t(1),skyTop:t(3),skyBottom:t(3),skyGlowColor:t(3),skyGlow:t(3),ambNear:t(3),ambFar:t(3),sunColor:t(3),sun:t(4),gi:t(4),light:t(4),fogNear:t(3),fogFar:t(3),fog:t(4),fog2:t(4),shaft:t(3),gain:t(2),lightGain:.35,grade:t(8),tint:t(3),opts:t(4),palette:null,paletteB:null,dark:0,darkFar:0,darkNow:0,darkT:0,darkEnv:null,farAmbNear:t(3),farAmbFar:t(3),farSun:t(3),frame:t(4),shaftCol:t(4),shaftQ:t(4),far:t(4),far2:t(4),misc:t(4),matK:t(4),warm:t(4),pt:t(4),ptT:t(3),ptV:t(3),ptOpt:t(4),ptN:t(2),ptTint:t(3),ptColor:t(4),ptNear:t(3),ptQ:t(4),spark:t(4),pool:t(4),ptDith:t(4),ptBreath:t(2),glowL:t(2),ptW:t(4),poolQ:t(4),ptArrive:-1,actor:t(4),toe:t(4),area:t(4*ba),areaCount:0,areaCol:t(4*ba),areaK:t(4*ba),areaLv:t(3),rim:t(4),rimCol:t(4),rimK:t(4),rimP:t(4),playExt:Int32Array.of(-Ta,-Ta,Ta,Ta),fogL:t(12),fogLK:t(12),post:t(4),land:t(4),cls:null,skyGlowPar:0,skyGlowParY:0,giFar:t(4),frz:t(4),frzBand:t(4*Xe),frzOverlay:!1,frzBeam:t(13),frzTex:null,ctx:null,darkMap:{on:!1,cols:0,rows:0,data:null,x:0,y:0,tile:8,mean:1,version:0},darkU:t(4),giSkyL:t(3),ambNear0:t(3),ambFar0:t(3),sunColor0:t(3),skyLv:t(4),skyRamp:t(12),toe2:t(4),ambL:t(12)}}function ps(t,e,n,a,r){let o=Je(a,r),s=t.sky||Ee,i=s.glow||Ee;On(e.skyTop,s.top,.03,.03,.03),On(e.skyBottom,s.bottom,.05,.05,.05),On(e.skyGlowColor,i.color,0,0,0),e.skyGlow[0]=dt(i.x,.5),e.skyGlow[1]=dt(i.y,.1),e.skyGlow[2]=dt(i.radius,.6);let l=t.ambient||Ee;On(e.ambNear,l.near,.3,.3,.3),On(e.ambFar,l.far,.4,.4,.4);let c=t.sun||Ee,f=c.enabled===!1?0:dt(c.intensity,t.sun?1:.6);On(e.sunColor,c.color,1,1,1),e.sunColor[0]*=f,e.sunColor[1]*=f,e.sunColor[2]*=f;let u=.35,d=.94;c.dir&&c.dir.length>=2&&(u=+c.dir[0]||0,d=+c.dir[1]||0);let p=Math.sqrt(u*u+d*d);p<1e-6?(u=0,d=1):(u/=p,d/=p),e.sun[0]=-u,e.sun[1]=-d,e.sun[2]=dt(c.wrap,.6),e.sun[3]=Math.min(1,Math.max(0,dt(c.face,1)));let x=t.gi||Ee;e.gi[0]=dt(x.intensity,1),e.gi[1]=dt(x.depthFalloff,2),e.gi[2]=dt(x.normal,.7),e.gi[3]=dt(x.dirSign,1),e.gain[0]=dt(x.emissiveGain,1),e.gain[1]=dt(x.bgGain,.3)*e.gain[0],e.lightGain=dt(x.lightGain,.35);let F=t.grade||Ee;e.light[0]=dt(t.fgLight,.1),e.light[1]=dt(t.emissiveGain,.5),e.light[2]=dt(F.bands,0),e.light[3]=dt(s.gain,1);let _=t.fog||Ee;On(e.fogNear,_.near,.21,.21,.21),On(e.fogFar,_.far,.52,.52,.52),e.fog[0]=t.fog?dt(_.density,.825):0,e.fog[1]=dt(_.start,.46),e.fog[2]=dt(_.heightFalloff,0),e.fog[3]=dt(_.mist,0),e.fog2[0]=dt(_.baseY,NaN),e.fog2[1]=1/Math.max(1,dt(_.heightRange,r)),e.fog2[2]=1/Math.max(4,dt(_.mistScale,90*o)),e.fog2[3]=Wr(t,dt(_.mistSpeed,6*o));let g=t.shafts||Ee;e.shaft[0]=dt(g.zNear,.5),e.shaft[1]=Math.max(dt(g.zFar,.95),e.shaft[0]+.01),e.shaft[2]=g.enabled===!1||g.enabled===void 0&&!t.shafts?0:dt(g.gain,1),e.frzOverlay=g.overlay==="far";let S=t.bloom||Ee;e.grade[0]=dt(F.exposure,1),e.grade[1]=dt(F.contrast,1),e.grade[2]=dt(F.saturation,1),e.grade[3]=Math.min(1,Math.max(0,dt(F.dither,.03)));let m=t.dof;if(m&&typeof m=="object"&&m.enabled!==!1){let rt=Math.max(.005,dt(m.range,(pn.playMax-pn.playMin)*.5+.02));e.grade[4]=dt(m.focus,(pn.playMin+pn.playMax)*.5),e.grade[5]=rt,e.grade[6]=Math.min(1,Math.max(0,dt(m.strength,.6))),e.grade[7]=1/rt}else e.grade[4]=0,e.grade[5]=0,e.grade[6]=0,e.grade[7]=0;On(e.tint,F.tint,1,1,1),e.palette=t.palette??null,e.paletteB=t.paletteB??null,e.opts[0]=Math.min(1,Math.max(0,dt(F.shoulder,.6))),e.opts[1]=e.paletteB!==null?Math.min(1,Math.max(0,dt(t.paletteMix,0))):0,e.opts[2]=0,e.opts[3]=S.enabled===!1?0:dt(S.gain,1),n&&(e.ctx=n,n.cls=e.cls);let h=t.well;if(e.skyGlowPar=0,e.skyGlowParY=0,h&&typeof h.x=="number"){let rt=dt(h.parallax,.25);e.cls&&e.cls.far>=0?(e.skyGlow[0]=h.x/a,e.skyGlowPar=rt,typeof h.y=="number"&&(e.skyGlow[1]+=h.y/r,e.skyGlowParY=rt)):(e.skyGlow[0]=(h.x-Math.floor(e.camF[0]*rt))/a,typeof h.y=="number"&&(e.skyGlow[1]=(h.y-Math.floor(e.camF[1]*rt))/r))}let M=e.darkMap,y=!!(M&&M.on&&M.data),E=Math.min(1,Math.max(0,dt(t.dark,0)*Math.max(0,dt(t.darkGain,1)))),B=y?E*M.mean:E,b=1-B;e.dark=E;let V=E;if(typeof t.darkFar=="number"){let rt=Math.min(1,Math.max(0,t.darkFar*Math.max(0,dt(t.darkFarGain,1)))),Lt=e.time[0],zt=Lt-e.darkT;e.darkEnv!==t||!(zt>=0)||zt>1?e.darkNow=rt:zt>0&&(e.darkNow+=(rt-e.darkNow)*(1-Math.exp(-zt*Math.max(0,dt(t.darkFarRate,3.5)))),Math.abs(rt-e.darkNow)<.002&&(e.darkNow=rt)),e.darkT=Lt,e.darkEnv=t,V=Math.round(e.darkNow*500)/500}e.darkFar=V;let j=1-V,I=Math.min(1,Math.max(0,dt(t.darkAmbient,.6))),P=1-I*B;n&&(n.skyScale=b),e.darkU[0]=E,e.darkU[1]=I,e.darkU[2]=b,e.darkU[3]=y?1:0,On(e.giSkyL,x.sky,0,0,0),e.giSkyL[0]*=b,e.giSkyL[1]*=b,e.giSkyL[2]*=b;for(let rt=0;rt<3;rt++)e.ambNear0[rt]=e.ambNear[rt],e.ambFar0[rt]=e.ambFar[rt],e.sunColor0[rt]=e.sunColor[rt],e.farAmbNear[rt]=e.ambNear[rt]*j,e.farAmbFar[rt]=e.ambFar[rt]*j,e.farSun[rt]=e.sunColor[rt]*j,e.ambNear[rt]*=P,e.ambFar[rt]*=P,e.sunColor[rt]*=b,e.fogNear[rt]*=j,e.fogFar[rt]*=j;e.shaft[2]*=j,e.light[3]*=j;let z=Math.max(0,dt(x.far,$1))*j*e.gi[0];On(e.giFar,x.sky,0,0,0),e.giFar[0]*=z,e.giFar[1]*=z,e.giFar[2]*=z,e.giFar[3]=e.cls&&e.cls.far>=0?1:0;let G=t.frame&&(t.frame.length>=3?t.frame:t.frame.color);G&&G.length>=3?(On(e.frame,G,0,0,0),e.frame[3]=Math.min(.5,Math.max(.01,dt(t.frame.length>=3?void 0:t.frame.z,e.frameZ0??pn.frameZ)))):e.frame[3]=0;let $=g.streak||Ee,U=dt(g.intensity,.75)*.4;On(e.shaftCol,g.color,1,1,1),e.shaftCol[0]*=U,e.shaftCol[1]*=U,e.shaftCol[2]*=U,e.shaftCol[3]=Math.min(1,Math.max(0,dt($.contrast,.26)));let q=c.farWellRange||Ee;e.shaftQ[0]=Math.max(0,Math.round(dt(g.levels,3))),e.shaftQ[1]=Math.max(.001,dt(g.levelTop,.9)),e.shaftQ[2]=dt(q[0],.05),e.shaftQ[3]=Math.max(dt(q[1],.35),e.shaftQ[2]+.001);let w=!!(t.shafts&&typeof t.shafts=="object"&&t.shafts.enabled!==!1);e.far[0]=w?Math.min(1,Math.max(0,dt(c.farWell,0))):0,!w&&dt(c.farWell,0)>0&&!ru&&(ru=!0,console.warn("[renderer] env.sun.farWell needs env.shafts (the well is the shaft haze): ignored, the far layers take the key everywhere. Light far planes without visible haze: shafts.intensity 0; shade part of a band: sun.farShadow + castKeyShade / paintKeyShade.")),e.far[1]=Math.max(.05,dt(t.litClamp,.7)),e.far[2]=Math.max(0,dt(_.mistFps,10)),e.far[3]=Math.min(1,Math.max(0,dt(_.form,0)));let v=c.farShadow;e.far2[0]=v==null||v===!1?0:1,e.far2[1]=Math.min(1,Math.max(0,typeof v=="number"?v:.15)),e.far2[2]=Math.min(1,Math.max(0,dt((t.ambient||Ee).form,0))),e.far2[3]=Math.min(1,Math.max(0,dt(_.hue,0))),e.misc[0]=Math.max(0,dt(g.sky,1)),e.misc[1]=Math.min(.5,Math.max(0,dt((t.lights||Ee).penumbra,0))),e.misc[2]=Math.min(1,Math.max(0,dt(c.farShadowAir,1))),e.misc[3]=Math.min(1,Math.max(0,dt(_.keepShade,0)));let A=t.occlusion||Ee,C=t.bloom||Ee;e.matK[1]=Math.min(1,Math.max(0,dt(A.fill,.6))),e.matK[2]=Math.min(1,Math.max(0,dt(A.key,.3))),e.matK[3]=C.enabled!==!1?Math.max(.05,dt(C.threshold,.95))*.98:0;let W=t.warmCap;if(W&&typeof W=="object"){let rt=W.ratio||Ee;e.warm[0]=Math.max(.05,dt(W.clamp,.45)),e.warm[1]=Math.min(1,Math.max(.1,dt(W.knee,.6))),e.warm[2]=dt(rt[0],1.15),e.warm[3]=dt(rt[1],1.6)}else e.warm[0]=1,e.warm[1]=1,e.warm[2]=0,e.warm[3]=0;let Y=t.lights||Ee,H=Y.steps||Ee;e.pt[0]=Y.enabled===!1?0:Math.max(0,dt(Y.k,3)),e.pt[1]=Math.max(.01,dt(Y.falloff,.55)),e.pt[2]=Math.max(.1,dt(Y.cutoff,2)),e.pt[3]=Math.min(16,Math.max(0,Math.round(dt(Y.budget,0))));for(let rt=0;rt<3;rt++){let Lt=H[rt];e.ptT[rt]=Lt?dt(Lt[0],au[rt]):au[rt],e.ptV[rt]=Lt?dt(Lt[1],ou[rt]):ou[rt]}e.ptOpt[0]=Math.min(1,Math.max(0,dt(Y.shadowMin,0))),e.ptOpt[1]=Math.max(.5,dt(Y.soak,28*o)),e.ptOpt[2]=Math.max(.25,dt(Y.shadow,6*o)),e.ptOpt[3]=Math.max(0,dt(Y.free,3*o)),e.ptN[0]=dt(Y.normal,.3),e.ptN[1]=Math.max(1,dt(Y.stride,2)),On(e.ptTint,Y.tint,1,1,1),Y.color&&Y.color.length>=3?(On(e.ptColor,Y.color,1,1,1),e.ptColor[3]=1):e.ptColor[3]=0,On(e.ptNear,Y.tintNear,1,1,1);let nt=Y.spark||Ee;if(e.ptQ[0]=Math.round(dt(Y.levels,0)),e.ptQ[1]=Math.min(.95,Math.max(.05,dt(Y.fade,.4))),e.ptQ[2]=Math.min(1,Math.max(0,dt(nt.self,.2))),e.ptQ[3]=0,e.spark[0]=e.pt[0]>0&&nt.enabled!==!1?Math.max(0,dt(nt.k,.5)):0,e.spark[1]=Math.max(.2,dt(nt.reach,1.5)),e.spark[2]=Math.min(1,Math.max(0,dt(nt.lit,.12))),e.spark[3]=0,t.actorLight&&t.actorLight.length>=3?(On(e.actor,t.actorLight,0,0,0),e.actor[3]=1):e.actor[3]=0,t.toe&&t.toe.length>=3){let rt=dt(t.toe[3],0);On(e.toe,t.toe,0,0,0),e.toe[3]=rt>0?1+Math.max(1.5,rt):1}else e.toe[3]=0;let T=Y.pool||Ee,L=Math.min(1,Math.max(0,(E-.05)/.25));e.pool[0]=e.pt[0]>0&&T.enabled!==!1?Math.max(0,dt(T.k,2.2))*(y?L>0?1:0:L*L*(3-2*L)):0,e.pool[1]=Math.max(.2,dt(T.reach,1.8)),e.pool[2]=Math.max(0,dt(T.min,.2)),e.pool[3]=T.own===!1?0:1,e.ptDith[0]=Math.min(1,Math.max(0,dt(Y.dither,.02))),e.ptDith[1]=Math.max(0,Math.round(dt(nt.levels,3))),e.ptDith[2]=Math.min(1,Math.max(0,dt(nt.dither,.1))),e.ptDith[3]=0;let X=Y.glow||Ee;e.glowL[0]=e.pt[0]>0?Math.max(0,dt(X.k,1)):0,e.glowL[1]=Math.max(.1,dt(X.reach,.6)),e.ptW[0]=Math.min(1,Math.max(0,dt(Y.wobble,.4))),e.ptW[1]=Math.min(1,Math.max(0,dt(nt.wobble,.35))),e.ptW[2]=Math.min(2,dt(T.normal,.55)),e.ptW[3]=1/Math.max(2,dt(Y.wobbleScale,9*o)),e.poolQ[0]=Math.max(0,Math.round(dt(T.levels,0))),e.poolQ[1]=Math.min(1,Math.max(0,dt(T.dither,0))),e.poolQ[2]=Math.min(1,Math.max(0,dt(T.wobble,e.ptW[0]))),e.poolQ[3]=0,e.ptArrive=dt(Y.arrive,-1),e.ptBreath[0]=Math.min(.1,Math.max(0,dt(Y.breath,.02))),e.ptBreath[1]=e.ptBreath[0]>0?6.2831853*Math.floor(e.time[0]*10)/(10*Math.max(.5,ho(t,dt(Y.breathPeriod,4.2)))):0;let Z=i.ramp;if(e.skyLv[0]=e.cls&&e.cls.far>=0?Math.min(4,Math.max(0,Math.round(dt(i.levels,s.glow?3:0)))):0,e.skyLv[1]=Math.min(1,Math.max(0,dt(i.dither,.2))),e.skyLv[2]=Math.max(0,dt(i.radiusY,0)),e.skyLv[3]=Z&&Z.length>=e.skyLv[0]&&e.skyLv[0]>0?1:0,e.skyLv[3]>0)for(let rt=0;rt<4&&rt<Z.length;rt++){let Lt=Z[rt]||Ee;e.skyRamp[rt*3]=dt(Lt[0],0),e.skyRamp[rt*3+1]=dt(Lt[1],0),e.skyRamp[rt*3+2]=dt(Lt[2],0)}let st=t.toeAlbedo;e.toe2[0]=st&&st.length>=2?Math.min(.9,Math.max(0,dt(st[0],0))):0,e.toe2[1]=st&&st.length>=2?1/Math.max(1e-4,dt(st[1],.05)):0,e.toe2[2]=Math.max(0,dt(_.emissiveCut,0)),e.toe2[3]=st?Math.min(0,Math.max(-1,dt(st[2],-1))):-1;for(let rt=0;rt<3;rt++){let Lt=rt===0?l.bg1:rt===1?l.bg2:l.bg3,zt=rt*4;Lt&&Lt.length>=3?(e.ambL[zt]=dt(Lt[0],0)*j,e.ambL[zt+1]=dt(Lt[1],0)*j,e.ambL[zt+2]=dt(Lt[2],0)*j,e.ambL[zt+3]=1):e.ambL[zt+3]=0}let At=t.areaGlow||Ee,Rt=At.enabled===!1?null:t.areas,Bt=Math.max(0,dt(At.gain,1)),Dt=0;if(Rt&&Rt.length&&Bt>0){let rt=At.color&&At.color.length>=3?At.color:X1,Lt=dt(At.spread,1),zt=Math.min(1,Math.max(0,dt(At.wobble,.25)));for(let Gt=0;Gt<Rt.length&&Dt<ba;Gt++){let wt=Rt[Gt];if(!wt||typeof wt.x!="number"||typeof wt.y!="number")continue;let Wt=typeof wt.level=="number"?Math.round(Math.min(1,Math.max(0,wt.level))*8)/8:1;if(!(Wt>0))continue;let Q=Dt*4,ct=(wt.shape??At.shape)==="pool";e.area[Q]=wt.x,e.area[Q+1]=wt.y,ct?(e.area[Q+2]=Math.max(4,dt(wt.w,80*o)*.5*Lt),e.area[Q+3]=Math.max(4,dt(wt.h,dt(wt.w,80*o))*.5)):(e.area[Q+2]=Math.max(4,dt(wt.w,40*o)*.5*Lt),e.area[Q+3]=Math.max(8,dt(wt.h,dt(At.height,110*o))));let ht=wt.color&&wt.color.length>=3?wt.color:rt,lt=Bt*j*Math.max(0,dt(wt.gain,1))*Wt;e.areaCol[Q]=ht[0],e.areaCol[Q+1]=ht[1],e.areaCol[Q+2]=ht[2],e.areaCol[Q]*=lt,e.areaCol[Q+1]*=lt,e.areaCol[Q+2]*=lt,e.areaCol[Q+3]=Math.min(1,Math.max(0,dt(wt.onMaterial,dt(At.onMaterial,0)))),e.areaK[Q]=ct?1:0,e.areaK[Q+1]=Math.min(1,Math.max(0,dt(wt.falloff,dt(At.falloff,1)))),e.areaK[Q+2]=ct?zt:0,e.areaK[Q+3]=o===1?0:1/(9*o),Dt++}let vt=At.levels||Ee;e.areaLv[0]=dt(vt[0],1),e.areaLv[1]=dt(vt[1],.55),e.areaLv[2]=dt(vt[2],.25)}e.areaCount=Dt;let Et=t.rim,et=Et&&typeof Et=="object"&&Et.enabled!==!1?Math.max(0,dt(Et.gain,1)):0;if(et>0||Et&&(dt(Et.emissive,0)>0||dt(Et.glow,0)>0)&&Et.enabled!==!1){let rt=u,Lt=d;Et.dir&&Et.dir.length>=2&&(+Et.dir[0]||+Et.dir[1])&&(rt=+Et.dir[0]||0,Lt=+Et.dir[1]||0);let zt=Math.max(Math.abs(rt),Math.abs(Lt),1e-6);e.rim[0]=0-Math.round(rt/zt),e.rim[1]=0-Math.round(Lt/zt),e.rim[2]=Math.min(4,Math.max(1,Math.round(dt(Et.width,1)))),e.rim[3]=Et.fg===!1?0:Et.fg==="all"?2:1;let vt=Et.plane===!0;if(vt){let Wt=Math.hypot(rt,Lt)||1,Q=Math.min(4,Math.max(1,dt(Et.width,ms.width))),ct=Math.round(Q*Math.abs(rt)/Wt),ht=Math.round(Q*Math.abs(Lt)/Wt);e.rimP[0]=rt>0?0-ct:ct,e.rimP[1]=Lt>0?0-ht:ht,e.rimP[2]=Math.min(24,Math.max(1,Math.round(dt(Et.minThick,ms.minThick*o)))),e.rimP[3]=0,e.rim[3]=Et.fg===!0?1:Et.fg==="all"?2:0}else e.rimP[0]=0,e.rimP[1]=0,e.rimP[2]=0,e.rimP[3]=0;let Gt=Et.color&&Et.color.length>=3?Et.color:c.color&&c.color.length>=3?c.color:q1;e.rimCol[0]=Gt[0]*et*j,e.rimCol[1]=Gt[1]*et*j,e.rimCol[2]=Gt[2]*et*j,e.rimCol[3]=1,e.rimK[0]=Math.max(0,dt(Et.emissive,0)),e.rimK[1]=Math.max(0,dt(Et.glow,0));let wt=vt||Et.line===!0||Et.line!==!1&&(Et.solid!==void 0||Et.bloom!==void 0);e.rimK[2]=wt?1+Math.min(1,Math.max(0,dt(Et.solid,vt?ms.solid:hu))):0,e.rimK[3]=wt&&Et.bloom!==!0&&S.enabled!==!1?Math.max(.05,dt(S.threshold,.95))*.98:0}else e.rimCol[0]=0,e.rimCol[1]=0,e.rimCol[2]=0,e.rimCol[3]=0,e.rimK[0]=0,e.rimK[1]=0,e.rimK[2]=0,e.rimK[3]=0,e.rimP[2]=0;let Ot=_.layers||Ee;for(let rt=0;rt<3;rt++){let Lt=rt===0?Ot.bg1:rt===1?Ot.bg2:Ot.bg3,zt=rt*4,vt=Lt&&Lt.color;vt&&vt.length>=3?(e.fogL[zt]=dt(vt[0],0)*j,e.fogL[zt+1]=dt(vt[1],0)*j,e.fogL[zt+2]=dt(vt[2],0)*j,e.fogL[zt+3]=1):e.fogL[zt+3]=0,Lt&&typeof Lt.amount=="number"?(e.fogLK[zt]=2,e.fogLK[zt+1]=Math.min(1,Math.max(0,Lt.amount))):Lt&&typeof Lt.density=="number"?(e.fogLK[zt]=1,e.fogLK[zt+1]=Math.max(0,Lt.density)):(e.fogLK[zt]=0,e.fogLK[zt+1]=0)}e.post[0]=Math.max(0,dt(S.quant,.05)),e.post[1]=Math.min(1,Math.max(0,dt(F.ditherFar,0))),e.land[0]=Math.min(1,Math.max(0,dt(S.land,mu))),e.land[1]=Math.max(0,dt(S.landGain,pu)),e.land[2]=Math.max(0,dt(S.landMax,1.5))}function G1(t,e={}){let n=Math.max(16,Math.round(e.width??iu)),a=Math.max(16,Math.round(e.height??su)),r=n+2*Aa,o=a+2*Aa,s=e.depth,i=s?typeof s.glsl=="string"&&s.Z?s:Uo(s):pn,l=Object.freeze({width:r,height:o,depth:i,viewWidth:n,viewHeight:a,pad:Aa}),c=N=>Number.isInteger(N)?N.toFixed(1):String(N),f=`${i.glsl}#define VIEW_W ${c(n)}
#define VIEW_H ${c(a)}
#define VIEW_HALF vec2(${c(n/2)}, ${c(a/2)})
`,u=e.letterbox??[.027,.031,.039],d=new Float32Array([u[0],u[1],u[2],1]),p=e.autoResize!==!1,x=e.subpixel!==!1,F=!!e.debugGL,_=e.nopasses,g=_===!0||_==="1"||_==="true"||_==="all",S=new Set(Array.isArray(_)?_.map(String):typeof _=="string"&&!g?_.split(",").map(N=>N.trim()):[]),m=N=>!(g||S.has(N)),h,M,y=new as;y.defaultZ=i.Z.ACTOR;let E=new ri,B=new ai(n,a),b,V,j,I,P,z,G,$,U=null,q=e.passes||{},w=N=>({name:N,factory:q[N]===!1||q[N]===null?null:q[N]||xs[N],pass:null,failed:!1,white:U1[N]}),v={sun:w("sun"),gi:w("gi"),shafts:w("shafts"),bloom:w("bloom")},A=du();A.frameZ0=i.frameZ;let C=Ee,W=[],Y=e.quality??"high",H=new Float64Array(4),nt=0,T=1,L=2,X=3,Z=!1,st=!1,At=!1,Rt=e.profile!==!1,Bt=performance.now(),Dt=e.scale??0,Et=0,et=0,Ot=new Float32Array(2),rt=Math.max(0,Math.min(128,(e.guard??lu)|0)),Lt=null,zt=new Set,vt,Gt=[],wt=[],Wt=Math.round((i.playMax+.02)*255),Q=new Set,ct={layer:null,zb:0};function ht(N,K){let it=256,yt=-1;for(let Ct=0;Ct<wt.length;Ct++){let jt=wt[Ct],me=Math.floor(N-jt.x),ee=Math.floor(K-jt.y);if(me<0||ee<0||me>=jt.width||ee>=jt.height)continue;let bt=(ee*jt.width+me)*4,ge=jt.aux[bt];ge===0||ge>Wt||ge>=it||(it=ge,yt=jt.albedo[bt+3],ct.layer=jt,ct.zb=ge)}return yt}let lt=0;function at(){let N=0,K=0,it=-1;if(wt.length===0){re.lightsInSolid=0;return}for(let yt=0;yt<xe;yt++){let Ct=Jt[yt];!(Ct.intensity>0)||!(Ct.radius>0)||ht(Ct.x,Ct.y)<128||(N++,it<0&&(it=yt),K=Math.imul(K^yt+1,16777619),K=Math.imul(K^Math.round(Ct.x),16777619),K=Math.imul(K^Math.round(Ct.y),16777619))}re.lightsInSolid=N,N>0&&K!==lt&&Q.size<64&&ut(it),lt=K}function ut(N){let K=[],it=0;for(let yt=N;yt<xe;yt++){let Ct=Jt[yt];if(!(Ct.intensity>0)||!(Ct.radius>0))continue;let jt=ht(Ct.x,Ct.y);if(jt<128)continue;let me=Ct.name||`${Ct.kind}@${Math.round(Ct.x)},${Math.round(Ct.y)}`;Q.has(me)||(Q.add(me),it++,K.length<4&&K.push(`${Ct.name?`"${Ct.name}"`:`#${yt}`} (${["plain","point","spark","glow"][Ct.kind]||"plain"} at ${Math.round(Ct.x)},${Math.round(Ct.y)}: layer "${ct.layer.name}", occ ${jt}, z ${(ct.zb/255).toFixed(2)})`))}it!==0&&console.warn(`[renderer] ${it} light(s) sit INSIDE a play-plane occluder: ${K.join(", ")}${it>K.length?`, +${it-K.length} more`:""}. Blocked in every direction, such a light shows a hard star-shaped core and leaves the wall round it dark. Back walls, panels and fixtures behind the actors take occ 0 \u2014 brush({ z: Z.WALL, occ: 0 }) before painting them (a parallax-1 layer starts at occ 255) \u2014 or move the light out of the solid (stats.lightsInSolid counts them).`)}let pt=!1;function gt(){if(pt||!C.palette)return;let N=C.lights,K=C.grade;if(!(N&&N.dither>Gr.lights||K&&K.dither>Gr.grade))return;pt=!0;let it=Ol(C);it&&console.warn(`[renderer] ${it}`)}let qt=!1;function tt(){let N=C.ambient?C.ambient.ceiling:void 0,K=typeof N=="number"&&N>0?N:uu,it=0;for(let jt=0;jt<xe;jt++){let me=Jt[jt];if(!(me.intensity>0)||!(me.radius>0))continue;let ee=si(me.color)*me.intensity;ee>it&&(it=ee)}let yt=si(A.ambNear),Ct=si(A.sunColor)+it;if(!(Ct>1e-4)||!(yt>K*Ct*1.02)){re.ambientCeiling=0;return}re.ambientCeiling=Math.round(yt/Ct*100)/100,!(qt||!N)&&(qt=!0,console.warn(`[renderer] ambient ceiling: env.ambient.near (luma ${yt.toFixed(3)}) is ${Math.round(100*yt/Ct)} % of the key (sun + the strongest light, luma ${Ct.toFixed(3)}); past ${Math.round(K*100)} % the lit and the shaded side sit under one stop apart and the scene reads flat. Lower ambient.near (0.05\u20130.3 of the key) or raise the key; shade keeps its form through ambient.form and the toe, not through more fill (stats.ambientCeiling).`))}let Nt=1,O=1,D=new Float64Array(4),ft=new Uint32Array(D.buffer),It=-1,_t=-1,Mt=!1,Tt=!1,St=new Uint8Array(4),Ut=e.shaftMarch===!0,Xt=!0,Qt=null,te=-1,se=!1,ne=8,Vt=!1,ye=null,we=e.skyMap!==!1,be=-1,Se="",$e=NaN,ve=0,de=0,Pe=!1,Le=!1,Ht=new Int32Array(10),Fe=new Int32Array(5),J=0,Ft=new Int32Array(4),$t=Lr,Zt=Nc({tier:()=>Y,apply:(N,K)=>Ia(N,K)}),Jt=[],he=[],ue=[],xe=0,Yt={gAlbedo:null,gAux:null,gMat:null,matOn:!1,matTab:null,sun:null,gi:null,giDir:null,shafts:null,giRange:0},Ge=null,ce=-1;function dn(N){if(Ge===N&&ce===Hi()||(Ge=N,ce=Hi(),!wc()))return;let K=N&&N.grade||Ee,it=[];dt(K.saturation,1)!==1&&it.push(`grade.saturation ${K.saturation} shifts it (set 1, or paint the tone you want after the desaturation)`),dt(K.shoulder,.6)<.999&&dt(K.exposure,1)>1.5&&it.push(`grade.exposure ${K.exposure} pushes it into the shoulder`),M.floatTargets||it.push("no float render targets: bloom may still land on it"),N&&N.palette&&dt(K.dither,.03)>.2&&it.push("a wide grade.dither does not touch it, but a tone that is not a palette entry snaps to the nearest one"),it.length&&console.warn(`[renderer] an unlit material's fixed tone is not exact under this env: ${it.join("; ")}.`)}let Ue,oe,Pt={gl:null,caps:null,width:r,height:o,viewWidth:n,viewHeight:a,pad:Aa,gAlbedo:null,gAux:null,scene:null,env:Ee,time:0,dt:0,frame:0,camera:{x:0,y:0},cameraF:{x:0,y:0},quality:Y,timer:null,lights:ue,sunTex:null,giTex:null,shaftsTex:null,fieldStatic:!1,sceneStatic:!1,sceneEmpty:!1,giFull:!1,guard:0,sceneWide:null,gAlbedoWide:null,skyMap:null},ke={gbuffer:0,extract:0,sun:0,gi:0,shafts:0,composite:0,fx:0,bloom:0,lut:0,ui:0,present:0,total:0},re={frame:0,drawCalls:0,instances:0,batchInstances:0,fxInstances:0,uiInstances:0,lights:0,submitMs:ke,passMs:ke,gpuMs:null,giSkipped:"none",calibration:null,glErrors:0,contextLost:!1,scale:1,lutBuildMs:0,lightFreezes:0,lightFreezeCams:0,lightFreezeMs:0,restoreMs:[0,0],skyMap:{bakes:0,partial:0,views:0,done:0,ready:!1,tier:"",bytes:0},autoTier:"",gpuBytes:0,passesOff:[],points:0,pointCandidates:0,lightBudget:null,lightsInSolid:0,ambientCeiling:0,key:{sun:0,shadows:0,cast:0,cookie:0,drift:0,shafts:0,rim:0,farShadow:0,cloud:0,cookieFar:0}};function on(){let N=re.key,K=C.sun||Ee,it=K.cookie||Ee,yt=K.cast||Ee,Ct=C.shafts,jt=K.enabled!==!1&&si(A.sunColor)>1e-4;N.sun=jt?Math.round(si(A.sunColor)*1e3)/1e3:0,N.shadows=jt&&dt(K.shadowLength,90)>0?Math.min(1,Math.max(0,dt(K.shadowStrength,1))):0,N.cast=jt&&yt.enabled!==!1&&dt(yt.dist,160)>0?1:0,N.cookie=jt?Math.min(1,Math.max(0,dt(it.contrast,0))):0,N.drift=N.cookie>0?Math.abs(Wr(C,dt(it.speed,0))):0,N.cloud=N.cookie>0&&it.kind==="cloud"?1:0,N.cookieFar=N.cookie>0?Math.min(1,Math.max(0,dt(it.far,0))):0,N.shafts=Ct&&typeof Ct=="object"&&Ct.enabled!==!1?Math.max(0,dt(Ct.intensity,.75)):0,N.rim=A.rimCol[3]>.5?A.rimP[2]>.5?3:A.rimK[2]>.5?2:1:0,N.farShadow=A.far2[0]}let _n=new Set,Dn=new Set;function qn(N,K=!1){if(N.pass=null,N.failed=!1,!(!K&&!m(N.name)||!N.factory)){try{if(N.pass=N.factory(h,M,l),!N.pass||typeof N.pass.render!="function")throw new Error("factory did not return a pass");typeof N.pass.setQuality=="function"&&N.pass.setQuality(Y)}catch(it){N.pass=null,N.failed=!0,console.warn(`[renderer] ${N.name} pass could not be created \u2014 using a neutral texture.`,it)}ie()}}function xn(){re.passesOff.length=0;for(let N of["sun","gi","shafts","bloom"])(!v[N].pass||v[N].failed||zt.has(N))&&re.passesOff.push(N)}function gn(){let N=v.gi.pass;N&&!v.gi.failed&&typeof N.resetHistory=="function"&&N.resetHistory();let K=v.bloom.pass;K&&!v.bloom.failed&&typeof K.resetHistory=="function"&&K.resetHistory(),It=-1,_t=-1}function fn(){h.bindFramebuffer(h.FRAMEBUFFER,null),h.readPixels(0,0,1,1,h.RGBA,h.UNSIGNED_BYTE,St)}function Qn(N){Mn._frame(),Mn._frame(),fn();let K=performance.now();for(let yt=0;yt<N;yt++)Mn._frame();fn();let it=performance.now();return fn(),(it-K-(performance.now()-it))/N}function Cn(N){Y=N,Pt.quality=N;for(let yt of["sun","gi","shafts","bloom"]){let Ct=v[yt];if(Ct.pass&&!Ct.failed&&typeof Ct.pass.setQuality=="function")try{Ct.pass.setQuality(N)}catch(jt){console.warn(`[renderer] ${yt}.setQuality failed`,jt)}}let K=v.gi.pass;!(N!=="low"&&K&&!v.gi.failed&&(typeof K.wantsGuard!="function"||K.wantsGuard(N)))&&!st&&b&&(b.freeWide(),Lt&&(Lt.dispose(),Lt=null)),It=-1,_t=-1,Vt=!1}function Ia(N,K){if(Cn(N),re.autoTier=N,typeof Mn.onAutoQuality=="function")try{Mn.onAutoQuality(N,K)}catch(it){console.warn("[renderer] onAutoQuality threw",it)}}function da(){!Zt.on||Mt||Zt.frame(performance.now())}function Ka(N){Zt.on&&Zt.hold(N,performance.now())}function $n(){Zt.on&&Zt.newScene(performance.now())}function nr(){if(se)return!0;if(le!==-1&&C===Qt&&O===te&&(re.frame&15)!==0)return!1;Qt=C,te=O;let N=Ne();return N===le?!1:(le=N,!0)}function je(){let N=Rt?performance.now():0,K=id(ne)===!0;if(se=K,!K){let it=v.shafts.pass;if(it&&!v.shafts.failed&&typeof it.freezeRelease=="function")try{it.freezeRelease()}catch{}}Rt&&(re.lightFreezeMs=performance.now()-N),Ka(8),Vt=!1}let Ae=96,Re=1,k=24,R=96;function ot(){let N=null;for(let K=0;K<W.length;K++){let it=W[K],yt=it&&it.parallax;it&&(!yt||yt[0]===1&&yt[1]===1)&&(!N||it.name==="play")&&(N=it)}return N&&(N.width|0)>0&&(N.height|0)>0?N:null}function mt(){let N=C.gi||Ee;return Math.round((dt(N.skyBelow,1)*7.9+dt(N.solidDepth,4)*.61+dt(N.sceneScale,1)*2.11+rt*.0131)*1e3)|0}function xt(N,K,it,yt){let Ct=Ht[2],jt=Ht[3],me=0,ee=0,bt=Ct,ge=jt;it>0&&yt>0&&(me=Math.max(0,Math.floor(N)),ee=Math.max(0,Math.floor(K)),bt=Math.min(Ct,Math.ceil(N+it)),ge=Math.min(jt,Math.ceil(K+yt))),Fe[4]&&(me=Math.min(me,Fe[0]),ee=Math.min(ee,Fe[1]),bt=Math.max(bt,Fe[2]),ge=Math.max(ge,Fe[3])),Fe[0]=me,Fe[1]=ee,Fe[2]=bt,Fe[3]=ge,Fe[4]=1,J=re.frame}function kt(N,K=!1){let it=v.gi.pass,yt=ye,Ct=we&&!!yt&&yt.ok&&!!it&&!v.gi.failed&&!zt.has("gi")&&typeof it.bakeSky=="function";if(!Ct||Y==="low"||b.pending>0){if(!Ct&&yt&&(yt.map||yt.building))yt.cancel(),yt.release(),be=-1,de=0,ve=0,Pe=!1;else if(yt&&yt.building&&Y==="low"&&(yt.cancel(),be=-1,ve=de,Pe=!1,Le=!1,it&&typeof it.bakeSky=="function"))try{it.bakeSky(null)}catch{}Pt.skyMap=null,re.skyMap.ready=!1;return}let jt=yt,me=(C.gi||Ee).sky;if(!jt.building&&!(me&&(me[0]>0||me[1]>0||me[2]>0))){Pt.skyMap=null,re.skyMap.ready=!1;return}if(be!==O||de>0&&ve>=de&&($e!==mt()||$t.indexOf(Y)>$t.indexOf(Se))){let ee=be!==O;be=O,Fe[4]=0;let bt=ot();if(jt.cancel(),de=0,ve=0,Pe=!1,Le=!1,!bt||!jt.begin(bt.x|0,bt.y|0,bt.width|0,bt.height|0,null,!ee))jt.release();else{let ge=bt.width|0,Ce=bt.height|0,wn=Math.max(0,ge-n),Ie=Math.max(0,Ce-a),bn=wn>0?Math.ceil(wn/(n-Ae))+1:1,Me=Ie>0?Math.ceil(Ie/(a-Ae))+1:1;Ht[0]=bt.x|0,Ht[1]=bt.y|0,Ht[2]=ge,Ht[3]=Ce,Ht[4]=bn,Ht[5]=Me,Ht[6]=bn>1?Math.max(1,Math.round(n-wn/(bn-1))):1,Ht[7]=Me>1?Math.max(1,Math.round(a-Ie/(Me-1))):1,de=bn*Me,Pe=ee,Se=Y,$e=mt(),re.skyMap.bakes++,re.skyMap.views=de,re.skyMap.tier=Y}}else Fe[4]&&de>0&&ve>=de&&(N||re.frame-J>=k)&&(Fe[4]=0,jt.begin(Ht[0],Ht[1],Ht[2],Ht[3],null,!0)&&(ve=0,Le=!1,Se=Y,re.skyMap.partial++));if(ve<de&&jt.building&&(N||!K)){let ee=Ht[4],bt=Ht[5],ge=Math.max(0,Ht[2]-n),Ce=Math.max(0,Ht[3]-a),wn=typeof it.wantsGuard!="function"||it.wantsGuard(Y)?rt:0,Ie=A.camF[0],bn=A.camF[1],Me=A.camI[0],Pn=A.camI[1],mn=A.gain[0],ln=A.gain[1];A.gain[0]=0,A.gain[1]=0;let Fn=N?de:Re,ur=!0;try{for(;ve<de&&Fn>0;){let Ro=ve%ee,ol=ve/ee|0,hr=Ht[0]+(ee>1?Math.round(Ro*ge/(ee-1)):0),Kr=Ht[1]+(bt>1?Math.round(ol*Ce/(bt-1)):0);if(ve++,Le){let dr=hr-Ht[0],mr=Kr-Ht[1];if(dr>=Ft[0]+Ft[2]||dr+n<=Ft[0]||mr>=Ft[1]+Ft[3]||mr+a<=Ft[1])continue}if(Fn--,A.camF[0]=hr,A.camF[1]=Kr,A.camI[0]=hr,A.camI[1]=Kr,b.render(A,null),wn>0){b.renderWide(A,null,wn);let dr=b.wideTarget;(!Lt||Lt.target.width!==r+2*wn)&&(Lt&&Lt.dispose(),Lt=ls(h,M,{width:r+2*wn,height:o+2*wn})),Lt.render(dr.tex[0],dr.tex[1],A,he,0,wn),V.copyFrom(Lt.target,wn),Pt.sceneWide=Lt.texture,Pt.gAlbedoWide=dr.tex[0],Pt.guard=wn}else V.render(b.albedo,b.aux,A,he,0),Pt.sceneWide=null,Pt.gAlbedoWide=null,Pt.guard=0;Pt.gAlbedo=b.albedo,Pt.gAux=b.aux,Pt.scene=V.texture,Pt.env=C,Pt.camera.x=hr,Pt.camera.y=Kr,Pt.cameraF.x=hr,Pt.cameraF.y=Kr,Pt.quality=Y;let Wn=it.bakeSky(Pt);if(!Wn){ur=!1;break}jt.add(Wn.tex,Wn.dir,hr,Kr,Ht[6],Ht[7]),re.skyMap.done=ve}}catch(Ro){ur=!1,console.warn("[renderer] sky map bake failed \u2014 the GI pass traces the sky per frame.",Ro)}if(A.gain[0]=mn,A.gain[1]=ln,A.camF[0]=Ie,A.camF[1]=bn,A.camI[0]=Me,A.camI[1]=Pn,Pt.camera.x=Me,Pt.camera.y=Pn,Pt.cameraF.x=Ie,Pt.cameraF.y=bn,ie(),!ur)jt.cancel(),Pe&&jt.release(),ve=de,Pe=!1,Le=!1,we=!1;else if(ve>=de){jt.finish(),Pe=!1,Le=!1;try{it.bakeSky(null)}catch{}}It=-1,_t=-1,Ka(4),Vt=!1}Pt.skyMap=jt.map,re.skyMap.ready=!!Pt.skyMap,re.skyMap.bytes=jt.bytes}function ae(){let N=cc(t);h=N.gl,M=N.caps,Pt.gl=h,Pt.caps=M,mc(h,f),G=nn(h,{width:1,height:1,data:new Uint8Array([255,255,255,255])}),$=nn(h,{width:1,height:1,data:new Uint8Array([0,0,0,255])}),b=$c(h,M,l),V=ls(h,M,l),Lt=null,ye=null;try{ye=tu(h,M,l,{pad:Aa})}catch(it){console.warn("[renderer] sky map unavailable \u2014 the GI pass traces the sky per frame.",it)}be=-1,de=0,ve=0,Pe=!1,Le=!1,Fe[4]=0,Pt.skyMap=null,j=Qc(h,M,l),I=Mf(h,M,l),P=Af(h,{width:n,height:a},l),z=null,y.init(h),E.init(h,l),B.init(h),qn(v.sun),qn(v.gi),qn(v.shafts),qn(v.bloom),xn(),U=e.gpuTiming&&M.timerExt?pc(h,M):null,re.gpuMs=U?U.results:null;let K=typeof Mn.onContextRestored=="function";b.setLayers(W,K?{...vt||Ee,restore:!0}:vt),A.cls=b.classes,le=-1,O++,A.frz[2]=0,A.frzTex=null,Nt++,It=-1,_t=-1,Yt.gAlbedo=b.albedo,Yt.gAux=b.aux,Yt.gMat=b.mat,Yt.sun=G,Yt.gi=$,Yt.giDir=null,Yt.shafts=$,Ue=$,oe=j.texture,At=!1,ie()}function ie(){h.disable(h.BLEND),h.disable(h.DEPTH_TEST),h.disable(h.SCISSOR_TEST),h.disable(h.CULL_FACE),h.disable(h.STENCIL_TEST),h.depthMask(!1),h.colorMask(!0,!0,!0,!0),h.bindVertexArray(null),h.activeTexture(h.TEXTURE0)}let le=-1,en=96,sn=1,yn=1,ma=[.45,.95],We=new Float64Array(1),rr=new Uint32Array(We.buffer),Kt=(N,K)=>(We[0]=typeof K=="number"?K:K===!1?-1:K==null?-2:1,Math.imul(Math.imul(N^rr[0],16777619)^rr[1],16777619));function Ne(){let N=C.shafts||Ee,K=N.source||C.sky&&C.sky.glow||Ee,it=N.streak||Ee,yt=C.well||Ee,Ct=N.sources&&N.sources[0]||Ee,jt=N.dir||C.sun&&C.sun.dir||Ee,me=N.origin||Ee,ee=N.color||Ee,bt=2166136261^O;bt=Kt(bt,N.enabled),bt=Kt(bt,N.intensity),bt=Kt(bt,N.decay),bt=Kt(bt,N.density),bt=Kt(bt,N.zNear),bt=Kt(bt,N.zFar),bt=Kt(bt,N.zFrame),bt=Kt(bt,N.occlusion),bt=Kt(bt,N.midOcclusion),bt=Kt(bt,N.softness),bt=Kt(bt,N.sourceDepth),bt=Kt(bt,N.farGain),bt=Kt(bt,N.glowWeight),bt=Kt(bt,N.skyLum),bt=Kt(bt,N.noise),bt=Kt(bt,N.mode==="radial"?1:0),bt=Kt(bt,K.x),bt=Kt(bt,K.y),bt=Kt(bt,K.radius),bt=Kt(bt,K.radiusY),bt=Kt(bt,K.power),bt=Kt(bt,Ct.worldX),bt=Kt(bt,Ct.x),bt=Kt(bt,Ct.y),bt=Kt(bt,Ct.radius),bt=Kt(bt,Ct.radiusY),bt=Kt(bt,Ct.weight),bt=Kt(bt,yt.x),bt=Kt(bt,yt.y),bt=Kt(bt,yt.parallax),bt=Kt(bt,Ct.worldY),bt=Kt(bt,jt[0]),bt=Kt(bt,jt[1]),bt=Kt(bt,me[0]),bt=Kt(bt,me[1]),bt=Kt(bt,ee[0]),bt=Kt(bt,ee[1]),bt=Kt(bt,ee[2]),bt=Kt(bt,it.scale),bt=Kt(bt,it.count),bt=Kt(bt,it.contrast),bt=Kt(bt,N.peak),bt=Kt(bt,N.peakNear),bt=Kt(bt,(N.peakRange||Ee)[0]),bt=Kt(bt,(N.peakRange||Ee)[1]);let ge=N.sources&&N.sources[1]||Ee;return bt=Kt(bt,ge.worldX),bt=Kt(bt,ge.worldY),bt=Kt(bt,ge.x),bt=Kt(bt,ge.y),bt=Kt(bt,ge.radius),bt=Kt(bt,ge.radiusY),bt=Kt(bt,ge.weight),bt>>>0}let Ye=null,Ar=!1,Jn=-1,un=-1,He=-1,vn=0,Gn=-1,br=(N,K)=>{let it=[];for(let yt=0;yt<N;yt+=K)it.push(yt);return it.push(N),it},Za=(N,K)=>Math.round(N*K)>>1;function id(N){let K=b.classes,it=v.shafts,yt=it.pass,Ct=vn>0&&Gn===O;if(vn>0&&vn--,Ar||(He=O),Ye&&(Ye.epoch!==O||Ye.pass!==yt)&&(Ye=null,le=Ne(),Qt=C,te=O),!yt||it.failed||zt.has("shafts")||K.far<0||!yt.canFreeze||!(K.farPar[0]>0)||!(K.farPar[1]>0)){Ye=null,Jn=O,A.frz[2]=0,A.frzTex=null,A.frzBand.fill(0);return}let jt=Ye;if(!jt){let Wn=K.farPar[0],dr=K.farPar[1],mr=yt.outWidth,Un=yt.outHeight,Zr=Math.max(1,Math.round(2/Wn)),Qr=Math.max(1,Math.round(2/dr)),Ci=Math.floor(K.camRange[0]/Zr),Pi=Math.floor(K.camRange[1]/Qr),Z0=Ci>0&&Pi>0,fd=Math.max(1,Math.ceil((Ci+1)/(Z0?16:en))),ud=Math.max(1,Math.ceil((Pi+1)/(Z0?10:en))),Q0=[];for(let Ja=0;Ja<K.count;Ja++)(Ja===K.world||K.kind[Ja]===1&&K.z[Ja]>i.bgStart-.02)&&Q0.push(Ja);jt={epoch:O,pass:yt,ow:mr,oh:Un,bx:Zr,by:Qr,lx:br(Ci,fd),ly:br(Pi,ud),ids:Q0,camX1:Ci*Zr,camY1:Pi*Qr,ys:[],at:0,slices:0,tier:Y},un!==O&&(A.frz[2]=0,A.frzTex=null,A.frzBand.fill(0))}let{ow:me,oh:ee,bx:bt,by:ge,lx:Ce,ly:wn,ids:Ie,camX1:bn,camY1:Me}=jt,Pn=Ce.length*wn.length,ln=!(N>0)||Ar||Tt||Mt||!Ct?Pn:Math.min(Pn,jt.at+(N|0)),Fn=A.camF[0],ur=A.camF[1],Ro=A.camI[0],ol=A.camI[1],hr=!0,Kr=!1;try{for(Ye||(jt.ys=yt.freezeBegin(Ie.map(Wn=>({w:me+Za(bn,K.px[Wn]),h:ee+Za(Me,K.py[Wn])}))),Ye=jt);jt.at<ln&&hr;jt.at++){let Wn=jt.at%Ce.length,dr=jt.at/Ce.length|0,mr=Ce[Wn]*bt,Un=wn[dr]*ge;if(A.camF[0]=mr,A.camF[1]=Un,A.camI[0]=mr,A.camI[1]=Un,b.render(A,null),Pt.gAlbedo=b.albedo,Pt.gAux=b.aux,Pt.env=C,Pt.time=0,Pt.dt=0,Pt.camera.x=mr,Pt.camera.y=Un,Pt.cameraF.x=mr,Pt.cameraF.y=Un,Pt.quality=jt.tier,!(yt.render(Pt)instanceof WebGLTexture)){hr=!1;break}for(let Qr=0;Qr<Ie.length;Qr++)yt.freezeAdd(Qr,Za(mr,K.px[Ie[Qr]]),Za(Un,K.py[Ie[Qr]]));jt.at===0&&Pt.shaftBeam&&A.frzBeam.set(Pt.shaftBeam)}if(jt.slices++,hr&&jt.at>=Pn){let Wn=C.shafts||Ee,dr=[];for(let Un=0;Un<Ie.length;Un++)dr.push(Ie[Un]===K.far?dt(Wn.peak,sn):dt(Wn.peakNear,yn));let mr=Wn.peakRange||Ee;yt.freezeEnd(dr,dt(mr[0],ma[0]),dt(mr[1],ma[1])),A.frzBand.fill(0);for(let Un=0;Un<Ie.length;Un++){let Zr=Ie[Un]*4;A.frzBand[Zr]=jt.ys[Un],A.frzBand[Zr+1]=me+Za(bn,K.px[Ie[Un]]),A.frzBand[Zr+2]=ee+Za(Me,K.py[Ie[Un]]),A.frzBand[Zr+3]=1}Kr=!0}}catch(Wn){hr=!1,console.warn("[renderer] light freeze failed \u2014 the shafts pass runs per frame.",Wn)}if(A.camF[0]=Fn,A.camF[1]=ur,A.camI[0]=Ro,A.camI[1]=ol,Pt.quality=Y,ie(),hr&&!Kr)return!0;if(Ye=null,Jn=O,!hr||!yt.frozenTexture){A.frz[2]=0,A.frzTex=null,A.frzBand.fill(0);return}A.frzTex=yt.frozenTexture,A.frz[0]=1/yt.frozenWidth,A.frz[1]=1/yt.frozenHeight,A.frz[2]=1,un=O,re.lightFreezes++,re.lightFreezeCams=Pn}let js=-1,pa=null,Li=null,Oa=0,Ri=0,Ii=0,Oi=0,j0=-1,Xs=0,Ni=!1,qs="",X0=12,So=64,_r=new Int32Array(X0*4),Xr=0,tr=new Int32Array(So*4),Qa=new Int32Array(So*4),Eo=new Int32Array(So*4),xa=new Float32Array(So*4),$s=0;function q0(){zo=$s;for(let N=0;N<zo;N++){let K=N*4,it=Math.floor(xa[K]-Ii),yt=Math.floor(xa[K+1]-Oi);tr[K]=it,tr[K+1]=yt,tr[K+2]=Math.ceil(xa[K]+xa[K+2]-Ii)-it,tr[K+3]=Math.ceil(xa[K+1]+xa[K+3]-Oi)-yt}}let zo=0,Gs=0;function sd(N,K,it,yt,Ct){if(Xs++,N!==qs||Xr<0)return;if(Xr>=X0){Xr=-1;return}let jt=Xr*4;_r[jt]=K|0,_r[jt+1]=it|0,_r[jt+2]=yt|0,_r[jt+3]=Ct|0,Xr++}function $0(N,K,it,yt,Ct){let jt=pa,me=N.albedo,ee=N.aux,bt=Math.max(0,K),ge=Math.max(0,it),Ce=Math.min(Oa,K+yt),wn=Math.min(Ri,it+Ct);for(let Ie=ge;Ie<wn;Ie++)for(let bn=bt,Me=(Ie*Oa+bt)*4,Pn=(Ie*Oa+bt)*2;bn<Ce;bn++,Me+=4,Pn+=2)jt[Pn]=ee[Me],jt[Pn+1]=me[Me+3]}function G0(N){let K=pa;for(let it=0;it<zo;it++){let yt=it*4,Ct=Math.max(0,tr[yt]),jt=Math.max(0,tr[yt+1]),me=Math.min(Oa,tr[yt]+tr[yt+2]),ee=Math.min(Ri,tr[yt+1]+tr[yt+3]);for(let bt=jt;bt<ee;bt++)for(let ge=Ct,Ce=(bt*Oa+Ct)*2;ge<me;ge++,Ce+=2)K[Ce]=N,K[Ce+1]=255}Qa.set(tr),Gs=zo}function ld(){let N=v.sun,K=N.pass;if(!K||N.failed||typeof K.setCasterMap!="function")return;let it=ot(),yt=it&&it.albedo&&it.aux?it:null,Ct=yt?yt.width|0:0,jt=yt?yt.height|0:0,me=Nt-j0,ee=Xs,bt=Ni;if(j0=Nt,Xs=0,Ni=!1,!yt||!(Ct>0&&jt>0)||yt.albedo.length<Ct*jt*4||yt.aux.length<Ct*jt*4){K.setCasterMap(null),Li=null,Xr=0,qs="",Gs=0;return}let ge=Ct*jt,Ce=typeof K.objZByte=="number"?K.objZByte:108,wn=Li===yt.albedo&&Oa===Ct&&Ri===jt&&!!pa&&Xr>=0&&me===ee&&typeof K.updateCasterMap=="function"&&K.hasCasterMap;try{if(wn){let Ie=pa;for(let Me=0;Me<Xr;Me++)$0(yt,_r[Me*4],_r[Me*4+1],_r[Me*4+2],_r[Me*4+3]);let bn=bt?Gs:0;for(let Me=0;Me<bn;Me++)$0(yt,Qa[Me*4],Qa[Me*4+1],Qa[Me*4+2],Qa[Me*4+3]);Eo.set(Qa),bt&&q0(),G0(Ce);for(let Me=0;Me<Xr;Me++)K.updateCasterMap(Ie,Ct,_r[Me*4],_r[Me*4+1],_r[Me*4+2],_r[Me*4+3]);for(let Me=0;Me<bn;Me++)K.updateCasterMap(Ie,Ct,Eo[Me*4],Eo[Me*4+1],Eo[Me*4+2],Eo[Me*4+3]);if(bt)for(let Me=0;Me<zo;Me++)K.updateCasterMap(Ie,Ct,tr[Me*4],tr[Me*4+1],tr[Me*4+2],tr[Me*4+3])}else{(!pa||pa.length<ge*2)&&(pa=new Uint8Array(ge*2)),Oa=Ct,Ri=jt,Ii=yt.x||0,Oi=yt.y||0,Li=yt.albedo,qs=yt.name||"";let Ie=yt.albedo,bn=yt.aux,Me=pa;for(let Pn=0,mn=0,ln=0;Pn<ge;Pn++,mn+=4,ln+=2)Me[ln]=bn[mn],Me[ln+1]=Ie[mn+3];q0(),G0(Ce),K.setCasterMap(Me,Ct,jt,Ii,Oi)}}catch(Ie){console.warn("[renderer] world-space shadow mask failed \u2014 the sun pass marches the screen.",Ie);try{K.setCasterMap(null)}catch{}Li=null}Xr=0,ie()}let Ws=["gbuffer","extract","sun","gi","shafts","composite","fx","bloom","lut","ui","present"],Hs=0,Vs=1,Ys=2,Ks=3,Zs=4,Qs=5,Js=6,tl=7,el=8,nl=9,rl=10,vr=new Float64Array(Ws.length),Fo=!1,al=16;function Tr(N){U&&U.begin(Ws[N]),Fo&&(H[L]=performance.now())}function Sr(N){if(Fo&&(vr[N]=performance.now()-H[L]),U&&U.end(),F){let K=h.getError();K!==h.NO_ERROR&&K!==h.CONTEXT_LOST_WEBGL&&(re.glErrors++,_n.has(N)||(_n.add(N),console.error(`[renderer] GL error 0x${K.toString(16)} after pass "${Ws[N]}"`)))}}function Di(N,K){let it=N.white?G:$;if(!N.pass||N.failed||zt.has(N.name))return it;let yt=it;try{let Ct=K?N.pass.render(Pt,K):N.pass.render(Pt);if(!(Ct instanceof WebGLTexture))throw new Error("render() did not return a WebGLTexture");yt=Ct}catch(Ct){N.failed=!0,xn(),console.warn(`[renderer] ${N.name} pass failed \u2014 disabled, using a neutral texture.`,Ct)}return ie(),yt}let Lo=null;if(p&&typeof ResizeObserver<"u"){Lo=new ResizeObserver(N=>{let K=N[N.length-1],it=K.devicePixelContentBoxSize;if(it&&it[0])Et=it[0].inlineSize,et=it[0].blockSize;else{let yt=window.devicePixelRatio||1,Ct=K.contentBoxSize&&K.contentBoxSize[0];Et=Math.round((Ct?Ct.inlineSize:K.contentRect.width)*yt),et=Math.round((Ct?Ct.blockSize:K.contentRect.height)*yt)}});try{Lo.observe(t,{box:"device-pixel-content-box"})}catch{Lo.observe(t)}}function cd(){if(!p)return;let N=Et,K=et;if(!(N>0&&K>0)){let it=typeof window<"u"&&window.devicePixelRatio||1;N=Math.round((t.clientWidth||0)*it),K=Math.round((t.clientHeight||0)*it)}N>0&&K>0&&(t.width!==N||t.height!==K)&&(t.width=N,t.height=K)}let W0=N=>{N.preventDefault(),st=!0,re.contextLost=!0,Z=!1},H0=()=>{try{let N=performance.now();ae(),st=!1,re.contextLost=!1;let K=performance.now();typeof Mn.onContextRestored=="function"&&Mn.onContextRestored(),re.restoreMs[0]=K-N,re.restoreMs[1]=performance.now()-K}catch(N){console.error("[renderer] could not rebuild GL resources after context restore",N)}};t.addEventListener("webglcontextlost",W0),t.addEventListener("webglcontextrestored",H0);function V0(N,K){let it=b.classes;switch(N){case"final":return I.render(oe,Ue,Yt.gAux,A,it,!0,K,Yt.gAlbedo);case"prelut":return I.render(oe,Ue,Yt.gAux,A,it,!1,K,Yt.gAlbedo);case"albedo":case"depth":case"normal":case"emissive":case"occluder":return I.renderDebug(N,Yt.gAlbedo,Yt.gAux,Yt.gAlbedo,it,1,K);case"scene":return I.renderDebug("scene",Yt.gAlbedo,Yt.gAux,V.texture,it,1,K);case"sun":return I.renderDebug("sun",Yt.gAlbedo,Yt.gAux,Yt.sun,it,1,K);case"shadow":return I.renderDebug("shadow",Yt.gAlbedo,Yt.gAux,Yt.sun,it,1,K);case"material":case"occlusion":return I.renderDebug(N,Yt.gAlbedo,Yt.gAux,Yt.gMat,it,1,K);case"gi":return I.renderDebug("gi",Yt.gAlbedo,Yt.gAux,Yt.gi,it,2,K);case"shafts":return I.renderDebug("shafts",Yt.gAlbedo,Yt.gAux,Yt.shafts,it,2,K);case"bloom":return I.renderDebug("linear",Yt.gAlbedo,Yt.gAux,Ue,it,1,K);case"hdr":return I.renderDebug("linear",Yt.gAlbedo,Yt.gAux,oe,it,1,K);case"fog":case"light":case"lightstops":case"haze":{let yt=j.render(Yt,A,N==="fog"?ti.fog:N==="haze"?ti.haze:ti.light,j.scratch);return N==="light"?I.renderDebug("lightHatch",Yt.gAlbedo,Yt.gAux,yt,it,.5,K):N==="lightstops"?I.renderDebug("lightStops",Yt.gAlbedo,Yt.gAux,yt,it,1,K):I.renderDebug("linear",Yt.gAlbedo,Yt.gAux,yt,it,N==="haze"?2:1,K)}default:return Dn.has(N)||(Dn.add(N),console.warn(`[renderer] unknown debugView "${N}" \u2014 showing final`)),I.render(oe,Ue,Yt.gAux,A,it,!0,K,Yt.gAlbedo)}}let Y0=N=>N==="final"||N==="prelut"||!cu.includes(N),K0=null,Mn={canvas:t,get gl(){return h},get caps(){return M},width:n,height:a,bufWidth:r,bufHeight:o,depth:i,batch:y,fx:E,ui:B,debugView:"final",stats:re,ctx:Pt,camera:{x:0,y:0},time:0,get quality(){return Y},get layout(){return P.layout},setEnvironment(N){C=N||Ee},get environment(){return C},frameLights(){let N=["pool","point","spark","glow"],K=[];for(let it=0;it<xe;it++){let yt=Jt[it];K.push({name:yt.name,x:yt.x,y:yt.y,radius:yt.radius,kind:N[yt.kind]||"pool",intensity:yt.intensity,color:[yt.color[0],yt.color[1],yt.color[2]]})}return K},setLayers(N,K){W=N||[],vt=K,wt.length=0,Q.clear(),lt=0,qt=!1;let it=A.playExt;it[0]=it[1]=Ta,it[2]=it[3]=-Ta;for(let jt of W){let me=jt&&jt.parallax,ee=jt?jt.width|0:0,bt=jt?jt.height|0:0;if(!jt||me&&(me[0]!==1||me[1]!==1)||ee<=0||bt<=0)continue;let ge=jt.x|0,Ce=jt.y|0;ge<it[0]&&(it[0]=ge),Ce<it[1]&&(it[1]=Ce),ge+ee-1>it[2]&&(it[2]=ge+ee-1),Ce+bt-1>it[3]&&(it[3]=Ce+bt-1)}it[2]<it[0]&&(it[0]=it[1]=-Ta,it[2]=it[3]=Ta);for(let jt of W)!jt||!jt.aux||!jt.albedo||!jt.parallax||jt.parallax[0]!==1||jt.parallax[1]!==1||K&&K.keep&&K.keep.indexOf(jt.name)<0||wt.push(jt);let yt=K&&K.keep?K.keep:null,Ct=W.length!==Gt.length;for(let jt=0;jt<W.length&&!Ct;jt++){let me=W[jt],ee=Gt[jt];(!me||me!==ee&&me.albedo!==ee)&&(Ct=!0)}Gt.length=0;for(let jt=0;jt<W.length;jt++){let me=W[jt];Gt.push(me?!yt||yt.indexOf(me.name)>=0?me.albedo:me:null)}st||b.setLayers(W,K),Nt++,Ct&&(O++,A.darkEnv=null),Ct?(gn(),$n()):xt(0,0,0,0),Vt=!1},get layersPending(){return st?0:b.pending},get layerStats(){return b.stats},updateLayerRect(N,K,it,yt,Ct){if(st)return!1;sd(N,K,it,yt,Ct);let jt=ot();return jt&&jt.name===N&&xt(K,it,yt,Ct),Nt++,b.updateLayerRect(N,K,it,yt,Ct)},setScreenShake(N,K){Ot[0]=+N||0,Ot[1]=+K||0},setZoom(N,K,it){P.setZoom(N,K,it)},get zoom(){return P.zoom},setDarkMap(N,K,it,yt){let Ct=A.darkMap;if(N|=0,K|=0,!it||!(N>0&&K>0)||it.length<N*K)return Mn.clearDarkMap(),!1;let jt=N*K,me=0;for(let ee=0;ee<jt;ee++)me+=it[ee];return Ct.cols=N,Ct.rows=K,Ct.data=it,Ct.x=yt?dt(yt.x,0):0,Ct.y=yt?dt(yt.y,0):0,Ct.tile=yt?Math.max(1,dt(yt.tile,8)):8,Ct.mean=me/(255*jt),Ct.on=!0,Ct.version++,Vt=!1,!0},clearDarkMap(){let N=A.darkMap;!N.on&&!N.data||(N.on=!1,N.data=null,N.mean=1,N.version++,Vt=!1)},get darkMap(){return A.darkMap.on?A.darkMap:null},setCasterRects(N,K){let it=N?Math.max(0,Math.min(So,Math.min(K===void 0?1/0:K|0,N.length/4|0))):0,yt=it===$s;for(let Ct=0;Ct<it*4&&yt;Ct++)xa[Ct]!==Math.fround(+N[Ct])&&(yt=!1);if(yt)return it;for(let Ct=0;Ct<it*4;Ct++)xa[Ct]=+N[Ct];return $s=it,Ni=!0,Vt=!1,it},onContextRestored:null,begin(N,K){A.camF[0]=+N.x||0,A.camF[1]=+N.y||0,A.camI[0]=Math.floor(A.camF[0]),A.camI[1]=Math.floor(A.camF[1]),H[T]=H[nt],H[nt]=K!==void 0?K:(performance.now()-Bt)/1e3,A.time[0]=H[nt],Mn.camera.x=A.camF[0],Mn.camera.y=A.camF[1],Mn.time=H[nt],Pt.camera.x=A.camI[0],Pt.camera.y=A.camI[1],Pt.cameraF.x=A.camF[0],Pt.cameraF.y=A.camF[1],Pt.time=H[nt],Pt.dt=H[nt]-H[T],y.clear().resetStyle(),E.clear().resetStyle(),B.clear(),xe=0,Z=!0},addLight(N){if(xe>=ss)return;let K=Jt[xe];K||(K=Jt[xe]={x:0,y:0,color:new Float32Array(3),intensity:1,radius:64,kind:0,soft:!1,aspect:1,gi:1,important:!1,name:""},he[xe]={x:0,y:0,color:K.color,intensity:1,radius:64,kind:0,soft:!1,aspect:1,gi:1,important:!1,name:""}),K.important=!!N.important,K.name=typeof N.name=="string"?N.name:"",K.x=N.x,K.y=N.y,K.intensity=dt(N.intensity,1),K.radius=dt(N.radius,64*Je(n,a)),K.soft=!!N.soft,K.aspect=Math.min(8,Math.max(.125,dt(N.aspect,1))),K.gi=Math.min(4,Math.max(0,dt(N.gi,1)));let it=N.kind;K.kind=it==="point"||it===1?1:it==="spark"||it===2?2:it==="glow"||it===3?3:0,On(K.color,N.color,1,1,1),xe++},end(){if(!Z||st||h.isContextLost()){Z=!1;return}Z=!1,Vt=!1,Mn._frame(),da()},_frame(){Fo=Rt&&(al<=1||re.frame%al===0),Fo&&(H[X]=performance.now());let N=A.camI[0],K=A.camI[1];cd(),ps(C,A,Pt,n,a),ie();let it=0,yt=!1;b.pending===0?(nr()&&(je(),yt=!0),js!==Nt&&(yt=!0),(js!==Nt||Ni)&&(js=Nt,ld())):(A.frz[2]=0,le=-1),kt(Tt||Mt,yt),Tr(Hs),it+=b.render(A,y),Sr(Hs);for(let mn=0;mn<xe;mn++){let ln=Jt[mn],Fn=he[mn];Fn.x=ln.x-N+Aa,Fn.y=ln.y-K+Aa,Fn.intensity=ln.intensity,Fn.radius=ln.radius,Fn.kind=ln.kind,Fn.soft=ln.soft,Fn.aspect=ln.aspect,Fn.gi=ln.gi,Fn.important=ln.important,Fn.name=ln.name}for(at(),tt(),gt(),on(),ue.length>xe&&(ue.length=xe);ue.length<xe;)ue.push(he[ue.length]);Tr(Vs);let Ct=!!v.gi.pass&&!v.gi.failed&&!zt.has("gi"),jt=Ct&&Y!=="low"&&(typeof v.gi.pass.wantsGuard!="function"||v.gi.pass.wantsGuard(Y))?rt:0,me=0;if(jt>0){it+=b.renderWide(A,y,jt);let mn=b.wideTarget;(!Lt||Lt.target.width!==r+2*jt)&&(Lt&&Lt.dispose(),Lt=ls(h,M,{width:r+2*jt,height:o+2*jt})),it+=Lt.render(mn.tex[0],mn.tex[1],A,he,xe,jt),V.copyFrom(Lt.target,jt),me=Lt.lightsDrawn,Pt.sceneWide=Lt.texture,Pt.gAlbedoWide=mn.tex[0],Pt.guard=jt}else{let mn=Y==="low"&&Ct&&typeof v.gi.pass.lowPool=="function"&&v.gi.pass.lowPool();it+=V.render(Yt.gAlbedo,Yt.gAux,A,he,mn?0:xe),me=mn?xe:V.lightsDrawn,Pt.sceneWide=null,Pt.gAlbedoWide=null,Pt.guard=0}Sr(Vs);let ee=2166136261,bt=2166136261;ee=Math.imul(ee^N,16777619),ee=Math.imul(ee^K,16777619),ee=Math.imul(ee^Nt,16777619),ee=Math.imul(ee^jt,16777619),ee=Math.imul(ee^b.scrollHash(A.camF),16777619),ee=Math.imul(ee^y.hash(),16777619),D[0]=A.gain[0],D[1]=A.gain[1],D[2]=A.lightGain,D[3]=xe;for(let mn=0;mn<8;mn++)ee=Math.imul(ee^ft[mn],16777619);for(let mn=0;mn<xe;mn++){let ln=he[mn];D[0]=ln.x,D[1]=ln.y,D[2]=ln.radius,D[3]=ln.intensity>0?1:0;for(let ur=0;ur<8;ur++)ee=Math.imul(ee^ft[ur],16777619);let Fn=ln.intensity*(ln.gi??1)*(ln.soft?-1:1);D[0]=ln.color[0]*Fn,D[1]=ln.color[1]*Fn,D[2]=ln.color[2]*Fn;for(let ur=0;ur<6;ur++)bt=Math.imul(bt^ft[ur],16777619)}ee&=1073741823,bt&=1073741823,Pt.fieldStatic=!Mt&&ee===It,Pt.sceneStatic=Pt.fieldStatic&&bt===_t,It=ee,_t=bt,Pt.sceneEmpty=!Mt&&me===0&&!y.hasEmissive&&!b.emissiveInView(A.camF,jt),Pt.giFull=Tt,Pt.gAlbedo=Yt.gAlbedo,Pt.gAux=Yt.gAux,Pt.scene=V.texture,Pt.env=C,Pt.time=H[nt],Pt.dt=H[nt]-H[T],Pt.frame=re.frame,Pt.camera.x=N,Pt.camera.y=K,Pt.cameraF.x=A.camF[0],Pt.cameraF.y=A.camF[1],Pt.quality=Y,Tr(Ys),Yt.sun=Di(v.sun),Sr(Ys),Pt.sunTex=Yt.sun,Tr(Ks),Yt.gi=Di(v.gi),Sr(Ks),Pt.giTex=Yt.gi;let ge=v.gi.pass&&!v.gi.failed?v.gi.pass.directionTex:null;Yt.giDir=ge instanceof WebGLTexture?ge:null;let Ce=v.gi.pass&&!v.gi.failed&&Yt.gi!==$?v.gi.pass.encoding:null;Yt.giRange=Ce&&Ce.type==="sqrt"?Ce.range|0:0,Tr(Zs);let wn=A.frz[2]>.5&&!!A.frzTex&&!zt.has("shafts"),Ie=v.shafts.pass,bn=Ut||b.classes.far<0||!Ie||!Ie.canFreeze;Yt.shafts=wn?A.frzTex:bn?Di(v.shafts):$,Yt.frozen=wn,Sr(Zs),Pt.shaftsTex=Yt.shafts,Tr(Qs),Yt.matOn=b.hasMat||Hi()>1,Yt.matOn&&dn(C),oe=j.render(Yt,A),it++,Sr(Qs),Tr(Js),Yt.dark=j.dark,Yt.matTab=Yt.matOn?j.materials:null,E.flush(j.target,Yt,A)>0&&it++,Sr(Js),Tr(tl),Ue=Y==="low"&&!Xt?$:Di(v.bloom,oe),Sr(tl),Tr(el);let Me=V0(Mn.debugView,I.target);it++,Sr(el),Tr(nl),B.flush()>0&&it++,Sr(nl),Tr(rl),P.render(Me,Y0(Mn.debugView)?B.target.tex[0]:null,b.classes,h.drawingBufferWidth,h.drawingBufferHeight,Dt,d,x,Ot),it++,Sr(rl);let Pn=v.gi.pass;re.giSkipped=Pn&&!v.gi.failed&&!zt.has("gi")&&Pn.debug?Pn.debug.stats.skipped:"none",U&&U.poll(),At=!0,re.frame++,re.drawCalls=it,re.batchInstances=y.lastCount,re.fxInstances=E.lastCount,re.uiInstances=B.lastCount,re.instances=y.lastCount+E.lastCount+B.lastCount,re.lights=xe,re.points=j.pointStats.used,re.pointCandidates=j.pointStats.candidates,re.lightBudget=j.pointStats,re.gpuBytes=hc(h),re.scale=P.layout.scale,Fo&&(ke.gbuffer=vr[Hs],ke.extract=vr[Vs],ke.sun=vr[Ys],ke.gi=vr[Ks],ke.shafts=vr[Zs],ke.composite=vr[Qs],ke.fx=vr[Js],ke.bloom=vr[tl],ke.lut=vr[el],ke.ui=vr[nl],ke.present=vr[rl],ke.total=performance.now()-H[X])},capture(N){let K=new Uint8Array(n*a*4);if(st||!At)return{width:n,height:a,data:K};let it=N??Mn.debugView;ie();let yt=it===Mn.debugView?I.texture:V0(it,I.scratch);return z||(z=_e(h,{width:n,height:a,attachments:[{}]})),P.compose(yt,Y0(it)?B.target.tex[0]:null,b.classes,z),h.readPixels(0,0,n,a,h.RGBA,h.UNSIGNED_BYTE,K),h.bindFramebuffer(h.FRAMEBUFFER,null),{width:n,height:a,data:K}},captureDataURL(N,K=1){return Mn.captureSettle&&!Vt&&!st&&At&&!h.isContextLost()&&Mn.settle(),xu(Mn.capture(N),K,K0||(K0=document.createElement("canvas")))},setQuality(N){Zt.set(!1),Cn(N)},setAutoQuality(N){if(!N){Zt.set(!1);return}Zt.set(N,performance.now());let K=$t.indexOf(Y);M&&M.software&&K>Zt.floorIndex?Ia($t[Zt.floorIndex],"software"):K<Zt.floorIndex?Cn($t[Zt.floorIndex]):K>Zt.ceilIndex&&Cn($t[Zt.ceilIndex]),re.autoTier=Y},get autoQuality(){return Zt.on?Zt.info(Y):null},noteHidden(){Zt.hidden()},onAutoQuality:null,captureSettle:!0,get shaftMarch(){return Ut},set shaftMarch(N){Ut=!!N,le=-1},get lowBloom(){return Xt},set lowBloom(N){Xt=!!N},get skyPending(){return Pe&&ve<de},finishSky(){return st||!b||h.isContextLost()||b.pending>0?!1:(ps(C,A,Pt,n,a),kt(!0),!!Pt.skyMap)},get skyMapEnabled(){return we},set skyMapEnabled(N){we=!!N,be=-1,It=-1,_t=-1,Vt=!1},get scrollClasses(){return st||!b?[]:b.scrollClasses()},get lightPending(){return vn=3,Gn=O,se||!st&&!!b&&(b.pending>0||Jn!==O)},finishLight(){if(st||!b||h.isContextLost()||b.pending>0||He!==O)return!1;if(ps(C,A,Pt,n,a),ie(),se||nr()){Ar=!0;try{je()}finally{Ar=!1}ie()}return!se},get freezeQuality(){return Y},setPassEnabled(N,K){let it=v[N];if(!it)return!1;let yt=!!it.pass&&!it.failed&&!zt.has(N);return K?(zt.delete(N),!it.pass&&!it.failed&&!st&&qn(it,!0)):zt.add(N),(!!it.pass&&!it.failed&&!zt.has(N))===yt||(It=-1,_t=-1,Vt=!1,N==="shafts"&&(le=-1,A.frz[2]=0),N==="gi"&&(be=-1),xn()),!0},passEnabled(N){let K=v[N];return!!K&&!!K.pass&&!K.failed&&!zt.has(N)},passObject(N){let K=v[N];return K&&K.pass&&!K.failed?K.pass:null},bench(N){let K=Math.max(2,(N&&N.frames||40)&-2),it=Math.max(1,N&&N.rounds||3),yt=["gi","sun","shafts","bloom"],Ct={frames:K,rounds:it,quality:Y,guard:rt,total:0,base:0,gi:0,sun:0,shafts:0,bloom:0};if(st||h.isContextLost())return Ct;let jt=yt.map(ge=>zt.has(ge)),me=()=>{yt.forEach((ge,Ce)=>{jt[Ce]?zt.add(ge):zt.delete(ge)})},ee=new Float64Array(yt.length+2).fill(1/0);Mt=!0;try{for(let ge=0;ge<it;ge++){me(),ee[0]=Math.min(ee[0],Qn(K));for(let Ce=0;Ce<yt.length;Ce++)me(),zt.add(yt[Ce]),ee[1+Ce]=Math.min(ee[1+Ce],Qn(K));for(let Ce of yt)zt.add(Ce);ee[yt.length+1]=Math.min(ee[yt.length+1],Qn(K))}}finally{me(),Mt=!1,It=-1,_t=-1}let bt=ge=>Math.round(ge*1e3)/1e3;return Ct.total=bt(ee[0]),Ct.base=bt(ee[yt.length+1]),Ct.gi=bt(ee[0]-ee[1]),Ct.sun=bt(ee[0]-ee[2]),Ct.shafts=bt(ee[0]-ee[3]),Ct.bloom=bt(ee[0]-ee[4]),Ct},async calibrate(N){let K=N&&N.budgetMs||8,it=Math.max(2,(N&&N.frames||24)&-2),yt=N&&N.gapMs!=null?Math.max(0,+N.gapMs||0):60,Ct=N&&N.tiers||["high","med","low"],jt=Y,me={budgetMs:K,pick:jt};if(st||h.isContextLost()||!Ct.length)return jt;let ee=Ct[Ct.length-1],bt=!!(M&&M.software)&&!(N&&N.measure===!0);bt&&(me.software=!0),Mt=!0;try{for(let Ce of bt?[]:Ct){Cn(Ce),Mn._frame(),fn();let wn=performance.now();Mn._frame(),fn();let Ie=performance.now()-wn;if(Ie<K*6&&(Ie=Qn(4)),Ie<K*4){Ie=1/0;for(let bn=0;bn<3&&(Ie=Math.min(Ie,Qn(it)),!(Ie<K*.6||st||h.isContextLost()));bn++)Mt=!1,await new Promise(Me=>setTimeout(Me,yt)),Mt=!0}if(me[Ce]=Math.round(Ie*100)/100,Ie<K){ee=Ce;break}if(st||h.isContextLost())break}}finally{Mt=!1,It=-1,_t=-1}me.pick=ee,re.calibration=me;let ge=!(N&&N.apply===!1);return Cn(ge?ee:jt),ge&&N&&N.auto?Mn.setAutoQuality({floor:Ct[Ct.length-1],ceil:Ct[0]}):ge&&Zt.set(!1),ee},settle(N=8,K=!0){if(st||h.isContextLost())return 0;K&&gn(),Tt=!0;try{for(let it=0;it<N;it++)Mn._frame()}finally{Tt=!1}return Vt=N>=8&&K,N},setGuardBand(N){rt=Math.max(0,Math.min(128,N|0)),rt===0&&!st&&(b.freeWide(),Lt&&(Lt.dispose(),Lt=null)),It=-1,_t=-1},get guardBand(){return rt},setProfile(N,K){Rt=!!N,K!==void 0&&(al=Math.max(1,K|0))},setScale(N){Dt=N>0?N:0},preloadPalette(N,K){let it=()=>{if(st)return;let yt=I.resolve(N);yt&&(re.lutBuildMs=yt.buildMs)};if(K&&K.async)return Lc(N,K).then(it);it()},clientToView(N,K){let it=t.getBoundingClientRect(),yt=P.layout,Ct=it.width>0?t.width/it.width:1,jt=it.height>0?t.height/it.height:1;return{x:((N-it.left)*Ct-yt.x)/yt.scale,y:((K-it.top)*jt-yt.y)/yt.scale}},get contextLost(){return st},dispose(){if(t.removeEventListener("webglcontextlost",W0),t.removeEventListener("webglcontextrestored",H0),Lo&&Lo.disconnect(),!st){for(let N of["sun","gi","shafts","bloom"]){let K=v[N];if(K.pass&&typeof K.pass.dispose=="function")try{K.pass.dispose()}catch{}}y.dispose(),E.dispose(),B.dispose(),b.dispose(),V.dispose(),j.dispose(),I.dispose(),P.dispose(),Lt&&Lt.dispose(),ye&&(ye.dispose(),ye=null),U&&typeof U.dispose=="function"&&U.dispose(),z&&z.dispose(),h.deleteTexture(G),h.deleteTexture($)}}};return ae(),Mn}function xu(t,e=1,n){let a=n||document.createElement("canvas"),r=Math.max(1,Math.round(e));if(a.width=t.width,a.height=t.height,a.getContext("2d").putImageData(new ImageData(new Uint8ClampedArray(t.data.buffer,t.data.byteOffset,t.data.length),t.width,t.height),0,0),r===1)return a.toDataURL("image/png");let s=document.createElement("canvas");s.width=t.width*r,s.height=t.height*r;let i=s.getContext("2d");return i.imageSmoothingEnabled=!1,i.drawImage(a,0,0,s.width,s.height),s.toDataURL("image/png")}var Aa,Ta,iu,su,lu,cu,fu,xs,U1,j1,dt,On,Ee,uu,X1,q1,hu,ms,si,ru,au,ou,$1,mu,pu,Ql=Qe(()=>{Hn();Vn();uo();vl();cn();Pa();ea();Yc();Sl();kl();Ll();wf();_a();fe();Dl();Tf();ql();Wl();eu();Vl();Zl();_a();Aa=1,Ta=1<<29,iu=640,su=360,lu=48,cu=Object.freeze(["final","prelut","albedo","depth","normal","emissive","occluder","scene","sun","gi","shafts","fog","light","lightstops","hdr","bloom","haze","material","occlusion","shadow"]),fu=Object.freeze(["sun","gi","shafts","bloom"]),xs={sun:Xl,gi:hs,shafts:Hl,bloom:Kl},U1={sun:!0,gi:!1,shafts:!1,bloom:!1};j1=t=>xs[t]??null,dt=(t,e)=>typeof t=="number"&&t===t?t:e,On=(t,e,n,a,r)=>{e&&e.length>=3?(t[0]=e[0],t[1]=e[1],t[2]=e[2]):(t[0]=n,t[1]=a,t[2]=r)},Ee=Object.freeze({}),uu=.5,X1=Object.freeze([.2,.2,.2]),q1=Object.freeze([1,1,1]),hu=.5,ms=Object.freeze({width:2,minThick:10,solid:.3}),si=t=>.2126*t[0]+.7152*t[1]+.0722*t[2],ru=!1;au=[.635,.32,.15],ou=[1.1,.42,.15],$1=.55,mu=.85,pu=4});var il={version:1,size:[270,480],scene:[270,480],start:[.18,.66],seed:7,tones:"local",source:{kind:"brief"},palette:{colors:[2828894,5917322,11037338,15239802,16763274,11752478,14711327,16753980,16767370,16774089,3025493,4537717,6247572,8220590,10128066,2373706,3496042,4881018,6527626,8830110,1720422,2581130,3705006,5615314,9427178,3810325,5913120,8213552,11041352,13213802,2375722,3498042,5079624,6989918,9751678,1980454,3036726,4421706,6199902,8830074,7223824,11754516,15239711,16763230,16771496,5909520,11031576,16162876,2896956,4872294,7372944,11058376,14478578,4867192,8022686,11045556,14198964,15912372],ramps:{r1:[2828894,5917322,11037338,15239802,16763274],r2:[11752478,14711327,16753980,16767370,16774089],r3:[3025493,4537717,6247572,8220590,10128066],r4:[2373706,3496042,4881018,6527626,8830110],r5:[1720422,2581130,3705006,5615314,9427178],r6:[3810325,5913120,8213552,11041352,13213802],r7:[2375722,3498042,5079624,6989918,9751678],r8:[1980454,3036726,4421706,6199902,8830074],r9:[7223824,11754516,15239711,16763230,16771496],r10:[5909520,11031576,14711327,16162876,16763274],r11:[2896956,4872294,7372944,11058376,14478578],r12:[4867192,8022686,11045556,14198964,15912372]}},planes:[{name:"fore",depth:-1,value:[12,40]},{name:"play",depth:0,value:[15,85]},{name:"mid",depth:.5,value:[25,75]},{name:"far",depth:1,value:[30,65]},{name:"sky",depth:1,value:[20,95]}],shapes:[{id:"cloud-a",plane:"sky",role:"mass",shape:{box:[.04,.07,.36,.05],kind:"ellipse"},form:{kind:"flat"},material:{ramp:"r12",body:2,cast:"none"},tone:11045556},{id:"cloud-b",plane:"sky",role:"mass",shape:{box:[.5,.13,.44,.045],kind:"ellipse"},form:{kind:"flat"},material:{ramp:"r12",body:3,cast:"none"},tone:14198964},{id:"cloud-c",plane:"sky",role:"mass",shape:{box:[.1,.2,.28,.04],kind:"ellipse"},form:{kind:"flat"},material:{ramp:"r12",body:1,cast:"none"},tone:8022686},{id:"sun",plane:"sky",role:"accent",shape:{box:[.66,.19,.19,.105],kind:"ellipse"},form:{kind:"flat"},material:{ramp:"r2",body:3,emis:120,cast:"none"},tone:16767370},{id:"far-mountains",plane:"far",role:"mass",shape:{box:[0,.26,1,.21],edge:{kind:"step",amp:.28,cell:.11}},form:{kind:"relief"},material:{ramp:"r3",body:2,cast:"none"},tone:6247572},{id:"far-ridge",plane:"far",role:"mass",shape:{box:[0,.38,1,.09],edge:{kind:"step",amp:.3,cell:.07}},form:{kind:"relief"},material:{ramp:"r3",body:1,cast:"none"},tone:4537717},{id:"mid-bank",plane:"mid",role:"mass",shape:{box:[0,.425,1,.05]},form:{kind:"relief"},material:{ramp:"r4",body:2,pattern:{kind:"clumps",cell:.04},cast:"none"},tone:4881018},{id:"mid-trees-l",plane:"mid",role:"mass",shape:{box:[0,.33,.32,.115],edge:{kind:"scallop",amp:.3,cell:.06}},form:{kind:"relief"},material:{ramp:"r4",body:2,pattern:{kind:"clumps",cell:.035},cast:"none"},tone:4881018},{id:"mid-trees-r",plane:"mid",role:"mass",shape:{box:[.76,.34,.24,.105],edge:{kind:"scallop",amp:.3,cell:.07}},form:{kind:"relief"},material:{ramp:"r4",body:2,pattern:{kind:"clumps",cell:.035},cast:"none"},tone:4881018},{id:"water",plane:"play",role:"mass",shape:{box:[0,.46,1,.54]},form:{kind:"plane",pitch:64,horizon:.44},material:{ramp:"r5",body:3,pattern:{kind:"streaks",cell:.045},light:{reflect:.9,gloss:.95,receive:.55},cast:"form"},tone:5615314},{id:"dock",plane:"play",role:"mass",shape:{box:[0,.645,.46,.045]},form:{kind:"plane",pitch:52,horizon:.6},material:{ramp:"r6",body:2,pattern:{kind:"boards",cell:.05},cast:"form"},tone:8213552},{id:"dock-post-a",plane:"play",role:"mass",shape:{box:[.05,.68,.035,.14]},form:{kind:"round",of:"cylinder"},material:{ramp:"r6",body:1,cast:"form"},tone:5913120},{id:"dock-post-b",plane:"play",role:"mass",shape:{box:[.38,.68,.035,.17]},form:{kind:"round",of:"cylinder"},material:{ramp:"r6",body:1,cast:"form"},tone:5913120},{id:"lantern-post",plane:"play",role:"mass",shape:{box:[.405,.5,.022,.15]},form:{kind:"round",of:"cylinder"},material:{ramp:"r6",body:0,cast:"none"},tone:3810325},{id:"lantern",plane:"play",role:"accent",shape:{box:[.385,.465,.062,.045]},form:{kind:"relief"},material:{ramp:"r9",body:3,emis:110,cast:"none"},tone:16763230},{id:"bucket",plane:"play",role:"mass",shape:{box:[.265,.585,.085,.062]},form:{kind:"round",of:"cylinder"},material:{ramp:"r11",body:2,cast:"form"},tone:7372944},{id:"hero",plane:"play",role:"mass",shape:{box:[.13,.545,.17,.105]},form:{kind:"flat"},material:{ramp:"r10",body:2,cast:"none"},tone:14711327,figure:!0},{id:"fore-grass-l",plane:"fore",role:"mass",shape:{box:[0,.9,.42,.1],edge:{kind:"scallop",amp:.3,cell:.05}},form:{kind:"relief"},material:{ramp:"r7",body:3,pattern:{kind:"clumps",cell:.04},cast:"form"},tone:6989918},{id:"fore-grass-r",plane:"fore",role:"mass",shape:{box:[.66,.925,.34,.075],edge:{kind:"scallop",amp:.3,cell:.06}},form:{kind:"relief"},material:{ramp:"r7",body:2,pattern:{kind:"clumps",cell:.04},cast:"form"},tone:5079624},{id:"fore-reeds-l",plane:"fore",role:"mass",shape:{box:[0,.74,.055,.26],edge:{kind:"scallop",amp:.18,cell:.045}},form:{kind:"relief"},material:{ramp:"r8",body:2,pattern:{kind:"streaks",cell:.03},cast:"none"},tone:4421706},{id:"fore-reeds-r",plane:"fore",role:"mass",shape:{box:[.945,.7,.055,.3],edge:{kind:"scallop",amp:.18,cell:.05}},form:{kind:"relief"},material:{ramp:"r8",body:2,pattern:{kind:"streaks",cell:.03},cast:"none"},tone:4421706}],light:{key:{azimuth:65,elevation:16,behind:!1,color:16757611,intensity:.85},fill:{near:.38,far:.52},haze:{color:9071262,from:.12,to:.62},lamps:[{plane:"play",color:16753980,radius:.85,x:.74,y:.4},{plane:"play",color:16757611,radius:.34,x:.416,y:.487}],mirrors:[{axis:"y",line:.46,plane:"play"}]},motion:[{shape:"fore-reeds-l",op:"warp",field:"wind"},{shape:"fore-reeds-r",op:"warp",field:"wind"},{shape:"lantern",op:"flicker"},{shape:"water",op:"flow",field:"wind"}],regions:[{name:"sun-gloss",box:[.55,.46,.4,.3],shape:"water"},{name:"far-haze",box:[0,.28,.45,.18],shape:"far-mountains"},{name:"dock-cat",box:[.02,.5,.44,.2],shape:"dock"}]};var qr=.016666666666666666,pd=5;function J0(t){let e=t.step??qr,n=e*1e3,a=t.maxSteps??pd,r=t.update,o=t.render??(()=>{}),s=t.frozenUpdate??null,i=t.now??(()=>globalThis.performance.now()),l=globalThis,c=t.raf??(typeof l.requestAnimationFrame=="function"?m=>l.requestAnimationFrame(m):m=>setTimeout(()=>m(i()),16)),f=t.caf??(typeof l.cancelAnimationFrame=="function"?m=>l.cancelAnimationFrame(m):m=>clearTimeout(m)),u=0,d=0,p=!1,x=-1,F=null;function _(){if(S.tick++,S.hitstopLeft>0){S.hitstopLeft--,s&&s(e);return}r(e),S.frame++,S.time=S.frame*e,d>0&&--d===0&&(S.timeScale=1)}function g(m){if(!S.running)return;F=c(g);let h=x<0?n:m-x;x=m,S.advance(h)}let S={running:!1,paused:!1,frame:0,tick:0,time:0,alpha:0,timeScale:1,hitstopLeft:0,stats:{stepsLastFrame:0,droppedMs:0,frames:0},start(){S.running||(S.running=!0,x=-1,F=c(g))},stop(){S.running=!1,F!==null&&f(F),F=null},pause(m=!0){S.paused=m,m||(u=0)},resume(){S.pause(!1)},step(m=1){for(let h=0;h<m;h++)_();u=0,S.alpha=0,o(0)},hitstop(m){m>S.hitstopLeft&&(S.hitstopLeft=m|0)},slowMo(m,h){S.timeScale=m>0?m:1,d=Math.max(0,h|0),d===0&&(S.timeScale=1)},resetAccumulator(){u=0,x=-1,p=!0},advance(m){let h=0;if(!S.paused){let M=m<0?0:m>250?250:m;for(Math.abs(M-n)<1.5?M=n:Math.abs(M-n*.5)<1?M=n*.5:Math.abs(M-n*2)<2&&(M=n*2),u+=M*S.timeScale,p=!1;u>=n-1e-6&&h<a;){if(_(),h++,p){u=0;break}u-=n}p=!1,u<0&&(u=0),u>=n&&(S.stats.droppedMs+=u-u%n,u%=n),S.alpha=u/n}return S.stats.stepsLastFrame=h,S.stats.frames++,o(S.paused?0:S.alpha),h}};return S}fe();function kr(t){let e=t>>>0,n=()=>{e=e+1831565813>>>0;let a=e;return a=Math.imul(a^a>>>15,a|1),a^=a+Math.imul(a^a>>>7,a|61),((a^a>>>14)>>>0)/4294967296};return Object.assign(n,{range:(a,r)=>a+(r-a)*n(),int:(a,r)=>a+Math.floor(n()*(r-a+1)),chance:a=>n()<a,pick:a=>a[Math.floor(n()*a.length)],signed:()=>n()*2-1,fork:(a=0)=>kr(Math.imul(e^2654435769,2246822507)+a*3266489909>>>0)})}function Oe(t,e,n=0){let a=(Math.imul(t|0,668265261)^Math.imul(e|0,374761393)^Math.imul(n|0,2654435761))>>>0;return a=Math.imul(a^a>>>15,739982445)>>>0,a=Math.imul(a^a>>>12,695872825)>>>0,((a^a>>>15)>>>0)/4294967296}var Xi=(t,e=0)=>Oe(t,20973,e);function to(t){let e=2166136261;for(let n=0;n<t.length;n++)e^=t.charCodeAt(n),e=Math.imul(e,16777619);return e>>>0}function Tn(t,e,n=0){let a=Math.floor(t),r=Math.floor(e),o=t-a,s=e-r;o=o*o*(3-2*o),s=s*s*(3-2*s);let i=Math.imul(n|0,2654435761),l=Math.imul(a|0,668265261),c=Math.imul(a+1|0,668265261),f=Math.imul(r|0,374761393),u=Math.imul(r+1|0,374761393),d=(l^f^i)>>>0;d=Math.imul(d^d>>>15,739982445)>>>0,d=Math.imul(d^d>>>12,695872825)>>>0;let p=((d^d>>>15)>>>0)/4294967296;d=(c^f^i)>>>0,d=Math.imul(d^d>>>15,739982445)>>>0,d=Math.imul(d^d>>>12,695872825)>>>0;let x=((d^d>>>15)>>>0)/4294967296;d=(l^u^i)>>>0,d=Math.imul(d^d>>>15,739982445)>>>0,d=Math.imul(d^d>>>12,695872825)>>>0;let F=((d^d>>>15)>>>0)/4294967296;d=(c^u^i)>>>0,d=Math.imul(d^d>>>15,739982445)>>>0,d=Math.imul(d^d>>>12,695872825)>>>0;let _=((d^d>>>15)>>>0)/4294967296;return p+(x-p)*o+(F-p)*s+(p-x-F+_)*o*s}var ec=()=>({f1:9,f2:9,id:0,dx:0,dy:0});var _2=Math.PI*2;var k2=Math.PI*2,Io=(t,e,n)=>t<e?e:t>n?n:t,nc=t=>t<0?0:t>1?1:t,Oo=(t,e,n)=>t+(e-t)*n;var Na=(t,e,n)=>t<e?Math.min(t+n,e):Math.max(t-n,e);var No=(t,e)=>1-Math.exp(-t*e);var ll=(t,e,n)=>(t&255)<<16|(e&255)<<8|n&255;var eo=t=>{let e=t/255;return e<=.04045?e/12.92:Math.pow((e+.055)/1.055,2.4)},no=t=>{let e=t<=.0031308?t*12.92:1.055*Math.pow(t,.4166666666666667)-.055;return Math.round(nc(e)*255)};function rc(t,e,n){let a=eo(t),r=eo(e),o=eo(n),s=Math.cbrt(.4122214708*a+.5363325363*r+.0514459929*o),i=Math.cbrt(.2119034982*a+.6806995451*r+.1073969566*o),l=Math.cbrt(.0883024619*a+.2817188376*r+.6299787005*o);return[.2104542553*s+.793617785*i-.0040720468*l,1.9779984951*s-2.428592205*i+.4505937099*l,.0259040371*s+.7827717662*i-.808675766*l]}function ac(t,e,n){let a=Math.pow(t+.3963377774*e+.2158037573*n,3),r=Math.pow(t-.1055613458*e-.0638541728*n,3),o=Math.pow(t-.0894841775*e-1.291485548*n,3);return[no(4.0767416621*a-3.3077115913*r+.2309699292*o),no(-1.2684380046*a+2.6097574011*r-.3413193965*o),no(-.0041960863*a-.7034186147*r+1.707614701*o)]}var $r=t=>rc(t>>16&255,t>>8&255,t&255);function Do(t,e,n){let a=ac(t,e,n);return ll(a[0],a[1],a[2])}var ya=(t,e=1)=>[eo(t>>16&255)*e,eo(t>>8&255)*e,eo(t&255)*e],cl=t=>ll(no(t[0]),no(t[1]),no(t[2]));function oc(){let t=new Map,e=[],n=new Map,a=0,r=0,o={history:[],on(s,i){let l=t.get(s);return t.set(s,l?[...l,i]:[i]),()=>o.off(s,i)},once(s,i){let l=(c,f)=>{o.off(s,l),i(c,f)};return o.on(s,l)},off(s,i){let l=t.get(s);if(!l)return;let c=l.indexOf(i);c<0||(l.length===1?t.delete(s):t.set(s,l.filter((f,u)=>u!==c)))},onAny(s){return e=[...e,s],()=>{e=e.filter(i=>i!==s)}},emit(s,i){r++,n.set(s,(n.get(s)||0)+1),a>0&&(o.history.push({type:s,payload:i,seq:r}),o.history.length>a&&o.history.splice(0,o.history.length-a));let l=t.get(s);if(l)for(let f=0;f<l.length;f++)l[f](i,s);let c=e;for(let f=0;f<c.length;f++)c[f](i,s)},record(s=256){a=s,s===0&&(o.history.length=0)},count(s){return n.get(s)||0},clear(){t.clear(),e=[],n.clear(),o.history.length=0}};return o}var fl=Object.freeze(["left","right","up","down","confirm","cancel","pause"]),ul={ArrowLeft:["left"],KeyA:["left"],ArrowRight:["right"],KeyD:["right"],ArrowUp:["up"],KeyW:["up"],ArrowDown:["down"],KeyS:["down"]},hl={12:["up"],13:["down"],14:["left"],15:["right"]},$i=Object.freeze({platformer:Object.freeze({actions:Object.freeze([...fl,"jump","attack","dash","interact"]),keys:Object.freeze({...ul,KeyZ:["jump","confirm"],Space:["jump","confirm"],KeyK:["jump","confirm"],KeyX:["attack","cancel"],KeyJ:["attack"],KeyC:["dash"],ShiftLeft:["dash"],KeyL:["dash"],KeyE:["interact"],Enter:["confirm","interact"],NumpadEnter:["confirm","interact"],Escape:["pause","cancel"],Backspace:["cancel"],KeyP:["pause"]}),padButtons:Object.freeze({...hl,0:["jump","confirm"],1:["dash","cancel"],2:["attack"],3:["interact"],5:["dash"],9:["pause"]})}),menu:Object.freeze({actions:fl,keys:Object.freeze({...ul,Enter:["confirm"],NumpadEnter:["confirm"],Space:["confirm"],KeyZ:["confirm"],Escape:["cancel","pause"],Backspace:["cancel"],KeyX:["cancel"]}),padButtons:Object.freeze({...hl,0:["confirm"],1:["cancel"],9:["pause"]})}),topdown:Object.freeze({actions:Object.freeze([...fl,"primary","secondary","interact"]),keys:Object.freeze({...ul,Space:["primary","confirm"],KeyZ:["primary","confirm"],KeyJ:["primary"],KeyX:["secondary","cancel"],KeyK:["secondary"],ShiftLeft:["secondary"],KeyE:["interact"],Enter:["confirm","interact"],NumpadEnter:["confirm","interact"],Escape:["pause","cancel"],Backspace:["cancel"]}),padButtons:Object.freeze({...hl,0:["primary","confirm"],1:["cancel"],2:["secondary"],3:["interact"],9:["pause"]})})}),S2=$i.platformer.actions,E2=$i.platformer.keys,z2=$i.platformer.padButtons,yd=.35,Md=.55,ic=60,qi=1e9;function sc(t={}){let e=typeof t.preset=="object"?t.preset:$i[t.preset??"platformer"];if(!e)throw new Error(`createInput: unknown preset ${String(t.preset)}`);let n=t.actions??e.actions,a=t.extraActions?[...n,...t.extraActions.filter(tt=>!n.includes(tt))]:n,r=a.length;if(r>31)throw new Error("createInput: at most 31 actions (they are bits of an int mask)");let o=t.deadzoneX??yd,s=t.deadzoneY??Md,i=Object.create(null);for(let tt=0;tt<r;tt++)i[a[tt]]=tt;let l=tt=>{let Nt=0;for(let O of tt)i[O]!==void 0&&(Nt|=1<<i[O]);return Nt},c=new Map;for(let[tt,Nt]of Object.entries({...t.keys??e.keys,...t.extraKeys??{}}))c.set(tt,l(Nt));let f=[];for(let[tt,Nt]of Object.entries(t.padButtons??e.padButtons))f.push([Number(tt),l(Nt)]);let u=tt=>i[tt]===void 0?0:1<<i[tt],d=u("left"),p=u("right"),x=u("up"),F=u("down"),_=globalThis,g=t.getGamepads??(_.navigator&&typeof _.navigator.getGamepads=="function"?()=>_.navigator.getGamepads():null),S=new Set,m=new Int16Array(r),h=0,M=0,y=new Int32Array(r),E=0,B=0,b=new Float64Array(r).fill(qi),V=null,j=0,I=!1,P=!1,z=null,G=-1,$=-1,U=0,q=!1,w=0,v=!1,A="mouse",C=!1,W=0,Y=0,H=!1,nt=0,T=!1,L=null,X=null,Z=!1,st=0,At=0,Rt=[],Bt=0,Dt=0,Et=tt=>{if(!X)return;let Nt=X(tt.clientX,tt.clientY);G=Nt.x,$=Nt.y,v=!0,tt.pointerType==="pen"||tt.pointerType==="touch"?A=tt.pointerType:A="mouse"},vt=[["pointermove",Et],["pointerdown",tt=>{if(Et(tt),(tt.button===0||tt.button===void 0)&&(U|=1,q=!0),tt.target&&typeof tt.target.setPointerCapture=="function"&&tt.pointerId!==void 0)try{tt.target.setPointerCapture(tt.pointerId)}catch{}}],["pointerup",tt=>{Et(tt),(tt.button===0||tt.button===void 0)&&(U&=-2)}],["pointerleave",()=>{U&1||(v=!1)}],["pointercancel",()=>{U=0,v=!1}],["wheel",tt=>{w+=Number(tt.deltaY)||0}]];function Gt(){let tt=gt.pointer,Nt,O,D;C?(Nt=W,O=Y,nt>0?(D=!0,nt--):D=H,tt.inside=!0,tt.type="script",tt.wheel=0):(Nt=G,O=$,D=!gt.suspended&&((U&1)!==0||q),tt.inside=v,tt.type=A,tt.wheel=w),q=!1,w=0,tt.moved=Nt!==tt.x||O!==tt.y,tt.x=Nt,tt.y=O,tt.pressed=D&&!T,tt.released=!D&&T,tt.down=D,T=D}let wt=(tt,Nt)=>{if(tt!==void 0)if(typeof tt=="string")Nt(tt);else for(let O=0;O<tt.length;O++)Nt(tt[O])},Wt=tt=>tt.at!==void 0?Math.max(0,Math.round(tt.at)):Math.max(0,Math.round((tt.t??0)*ic));function Q(tt){wt(tt.release,Nt=>gt.script.release(Nt)),wt(tt.hold,Nt=>gt.script.hold(Nt)),wt(tt.tap,Nt=>gt.script.tap(Nt,tt.ticks??1)),tt.pointer===null?C=!1:tt.pointer&&gt.script.pointerTo(tt.pointer[0],tt.pointer[1]),tt.down!==void 0&&gt.script.pointerButton(!!tt.down),tt.click&&gt.script.click(tt.click[0],tt.click[1],tt.ticks??2),tt.stick===null?gt.script.stick(null):tt.stick&&gt.script.stick(tt.stick[0],tt.stick[1])}function ct(){if(Bt>=Rt.length)return;let tt=gt.frame-Dt;for(;Bt<Rt.length&&Wt(Rt[Bt])<=tt;)Q(Rt[Bt++]);gt.script.timelineDone=Bt>=Rt.length}let ht=tt=>{tt.ctrlKey||tt.metaKey||tt.altKey||gt.handleKey(tt.code,!0)&&tt.preventDefault&&tt.preventDefault()},lt=tt=>{gt.handleKey(tt.code,!1)},at=()=>{S.clear(),m.fill(0),h=0};function ut(){if(!g)return 0;let tt=0,Nt=0,O=0,D=g();if(!D)return 0;for(let ft=0;ft<D.length;ft++){let It=D[ft];if(!It||It.connected===!1)continue;let _t=It.buttons;for(let St=0;St<f.length;St++){let Ut=_t[f[St][0]];Ut&&(Ut.pressed||Ut.value>.5)&&(tt|=f[St][1])}let Mt=It.axes[0]||0,Tt=It.axes[1]||0;Math.abs(Mt)>Math.abs(Nt)&&(Nt=Mt),Math.abs(Tt)>Math.abs(O)&&(O=Tt)}return gt.stickX=Math.abs(Nt)<o?0:Math.sign(Nt)*(Math.abs(Nt)-o)/(1-o),gt.stickY=Math.abs(O)<s?0:Math.sign(O)*(Math.abs(O)-s)/(1-s),Nt<=-o&&(tt|=d),Nt>=o&&(tt|=p),O<=-s&&(tt|=x),O>=s&&(tt|=F),tt}let pt=tt=>{let Nt=i[tt];return Nt===void 0?0:1<<Nt},gt={actions:a,stickX:0,stickY:0,mask:0,frame:0,lastDevice:"keyboard",suspended:!1,update(){ct(),B=E;let tt=0;if(V)tt=V[j++]|0,j>=V.length&&(I?j=0:(V=null,gt.script.playing=!1));else{let O=0;if(!gt.suspended){let ft=h;for(let _t=0;_t<r;_t++)m[_t]>0&&(ft|=1<<_t);let It=ut();Z&&(It&=~(d|p|x|F)),It&~B?gt.lastDevice="gamepad":ft&~B&&(gt.lastDevice="keyboard"),O=ft|It}let D=M;for(let ft=0;ft<r;ft++)y[ft]>0&&(D|=1<<ft,y[ft]--);Z&&(gt.stickX=st,gt.stickY=At,st<=-o&&(D|=d),st>=o&&(D|=p),At<=-s&&(D|=x),At>=s&&(D|=F)),D&~B&&(gt.lastDevice="script"),tt=O|D}h=0,E=tt,gt.mask=E;let Nt=E&~B;for(let O=0;O<r;O++)Nt&1<<O?b[O]=0:b[O]<qi&&b[O]++;P&&gt.script.recording.push(E),Gt(),gt.frame++},down(tt){return(E&pt(tt))!==0},pressed(tt){return(E&~B&pt(tt))!==0},released(tt){return(~E&B&pt(tt))!==0},buffered(tt,Nt){let O=i[tt];return O===void 0?!1:b[O]<Nt*ic-1e-6},consume(tt){let Nt=i[tt];Nt!==void 0&&(b[Nt]=qi)},has(tt){return i[tt]!==void 0},axisX(){return(E&p?1:0)-(E&d?1:0)},axisY(){return(E&F?1:0)-(E&x?1:0)},any(){return(E&~B)!==0},script:{recording:[],playing:!1,hold(tt){M|=pt(tt)},release(tt){M&=~pt(tt);let Nt=i[tt];Nt!==void 0&&(y[Nt]=0)},tap(tt,Nt=1){let O=i[tt];O!==void 0&&(y[O]=Math.max(1,Nt|0))},releaseAll(){M=0,y.fill(0),H=!1,nt=0},record(tt=!0){P=tt,tt&&(gt.script.recording=[])},play(tt,Nt=!1){V=tt.length?tt:null,j=0,I=Nt,gt.script.playing=!!V},timelineDone:!0,timeline(tt){let Nt=Array.from(tt||[]);for(let O of Nt)for(let D of["hold","release","tap"])wt(O[D],ft=>{if(i[ft]===void 0)throw new Error(`input timeline: unknown action "${ft}" (have: ${a.join(" ")})`)});Rt=Nt.map((O,D)=>({s:O,i:D,k:Wt(O)})).sort((O,D)=>O.k-D.k||O.i-D.i).map(O=>O.s),Bt=0,Dt=gt.frame,gt.script.timelineDone=Rt.length===0},pointerTo(tt,Nt){C=!0,W=+tt,Y=+Nt},pointerButton(tt){C=!0,H=!!tt,tt||(nt=0)},click(tt,Nt,O=2){C=!0,W=+tt,Y=+Nt,H=!1,nt=Math.max(1,O|0)},stick(tt,Nt=0){if(tt===null){Z=!1,gt.stickX=0,gt.stickY=0;return}Z=!0,st=Math.max(-1,Math.min(1,+tt||0)),At=Math.max(-1,Math.min(1,+Nt||0))},pointerOff(){C=!1,H=!1,nt=0}},pointer:{x:-1,y:-1,down:!1,pressed:!1,released:!1,moved:!1,inside:!1,wheel:0,type:"mouse",attach(tt,Nt){gt.pointer.detach(),L=tt,X=Nt;for(let[O,D]of vt)tt.addEventListener(O,D,O==="wheel"?{passive:!0}:void 0)},detach(){if(L){for(let[tt,Nt]of vt)L.removeEventListener(tt,Nt);L=null,X=null}},feed(tt,Nt,O){O&1&&!(U&1)&&(q=!0),G=tt,$=Nt,U=O|0,v=!0}},attach(tt){gt.detach(),z=tt,tt.addEventListener("keydown",ht),tt.addEventListener("keyup",lt),tt.addEventListener("blur",at)},detach(){z&&(z.removeEventListener("keydown",ht),z.removeEventListener("keyup",lt),z.removeEventListener("blur",at),z=null)},handleKey(tt,Nt){let O=c.get(tt);if(O===void 0)return!1;if(Nt){if(!S.has(tt)){S.add(tt);for(let D=0;D<r;D++)O&1<<D&&m[D]++;h|=O}}else if(S.delete(tt))for(let D=0;D<r;D++)O&1<<D&&m[D]>0&&m[D]--;return!0},reset(){at(),M=0,y.fill(0),Rt=[],Bt=0,gt.script.timelineDone=!0,C=!1,H=!1,nt=0,Z=!1,U=0,q=!1,w=0,T=!1,gt.pointer.down=gt.pointer.pressed=gt.pointer.released=!1,E=B=0,gt.mask=0,b.fill(qi),V=null,gt.script.playing=!1}},qt=t.source!==void 0?t.source:typeof _.window<"u"?_.window:null;return qt&&gt.attach(qt),gt}Ql();cn();uo();Nr();Vn();vl();Hn();fe();_a();cn();ea();fe();var W1=new Float32Array(256);for(let t=0;t<256;t++){let e=t/255;W1[t]=e<=.04045?e/12.92:Math.pow((e+.055)/1.055,2.4)}var Dy=Math.PI*2;var Py=new Float32Array(128);_a();Sl();Ll();Dl();ql();Wl();Vl();Zl();var qe=Object.freeze({EMPTY:0,SOLID:1,ONEWAY:2,LADDER:3,SLOPE_R:4,SLOPE_L:5,HAZARD:6,WATER:7,WATER_SURFACE:8,CRUMBLE:9,BREAKABLE:10}),Xy=Object.freeze({".":[qe.EMPTY,0]," ":[qe.EMPTY,0],"#":[qe.SOLID,1],"-":[qe.ONEWAY,1],H:[qe.LADDER,0]});var Dr=t=>t===qe.SOLID||t===qe.CRUMBLE||t===qe.BREAKABLE;Nr();fe();cn();var V1=t=>t>=na?255:hn(t),Y1=pn.behind,Cr=()=>typeof performance<"u"?performance.now():Date.now();function K1(t,e,n,a,r,o){return[Math.ceil(Math.max(0,t-r)*n)+r,Math.ceil(Math.max(0,e-o)*a)+o]}var Mu=(t,e,n)=>e*t+n/2*(1-t);function*Z1(t){let e=Cr(),n=Ln(),a=t.view??[n.w,n.h],r=t.grid??null,o=r?r.pxW:(t.size??a)[0],s=r?r.pxH:(t.size??a)[1],i=(t.seed??(r?r.seed:1))>>>0,l=kr(i),c=t.budgetMs??0,f=Cr(),u=[],d=[],p=[],x=new Uint8Array(o*s),F={},_={};for(let q of t.layers){if(F[q.name])throw new Error(`bakeScene: duplicate layer "${q.name}"`);let w=Array.isArray(q.parallax)?q.parallax[0]:q.parallax,v=Array.isArray(q.parallax)?q.parallax[1]:q.parallax,[A,C]=q.size??(w===1&&v===1?[o,s]:K1(o,s,w,v,a[0],a[1])),W=new ka(A,C);W.view=a;let Y=q.brush??{};W.brush({z:Y.z??q.z,occ:Y.occ??(w===1&&q.z<=Y1?255:0),emis:Y.emis??0,nx:Y.nx??0,ny:Y.ny??0}),F[q.name]=W,_[q.name]={...q,px:w,py:v,zb:V1(q.z)},q.z>=na&&q.z<1&&u.push(`layer "${q.name}" at z ${q.z} is SKY (z \u2265 ${na} \u2192 byte 255: unlit, unfogged); a lit, fogged far layer needs z < ${na}`)}for(let q=1;q<t.layers.length;q++)for(let w=0;w<q;w++)Math.abs(t.layers[q].z-t.layers[w].z)<.045&&u.push(`layers "${t.layers[w].name}" and "${t.layers[q].name}" have z closer than 0.045: the renderer may merge their scroll classes`);let g=q=>{let w=_[q];if(!w)throw new Error(`bakeScene: no layer "${q}"`);return w},S=new Set,m={seed:i,stage:"",rng:l,fork:q=>l.fork(typeof q=="string"?to(q):q),view:a,width:o,height:s,grid:r,surface:null,layers:F,defs:_,toLayerX:(q,w)=>Mu(g(q).px,w,a[0]),toLayerY:(q,w)=>Mu(g(q).py,w,a[1]),toLayer:(q,w,v)=>[m.toLayerX(q,w),m.toLayerY(q,v)],fromLayer:(q,w,v)=>{let A=g(q);return[(w-a[0]/2*(1-A.px))/A.px,(v-a[1]/2*(1-A.py))/A.py]},keep:(q,w)=>{q|=0,w|=0,q>=0&&w>=0&&q<o&&w<s&&(x[w*o+q]=1)},addLight:q=>{d.push(q)},addDynamic:q=>{p.push(q)},due:()=>c>0&&Cr()-f>=c,warn:q=>{S.has(q)||(S.add(q),u.push(q))},data:t.data??{}},h={};function*M(q,w){let v=Cr(),A=0,C=w();if(C&&typeof C.next=="function")for(;;){let W=C.next();if(W.done){C=W.value;break}A+=Cr()-v,(yield)!==!1&&(f=Cr()),v=Cr()}return A+=Cr()-v,h[q]=(h[q]??0)+A,C}r&&(m.surface=yield*M("surface",()=>nm(r,m.due)));let y={},E=()=>{let q=0;for(let w in F)q+=F[w].rejected;return q};for(let q of t.stages){m.stage=q.name,m.rng=l.fork(to(q.name));let w=m.rng;m.fork=C=>w.fork(typeof C=="string"?to(C):C);let v=E();yield*M(q.name,()=>q.paint(m));let A=E()-v;A>0&&(y[q.name]=(y[q.name]??0)+A),yield q.name}m.stage="finish";let B=0,b=0,V=0,j=0,I=Cr();for(let q of t.layers){if(!q.finish)continue;let w=q.finish===!0?{}:q.finish,v=F[q.name],A=v.w===o&&v.h===s,C=A?x:null;if(w.join!==!1&&(B+=wu(v,C),B+=wu(v,C)),w.despeckle&&r&&m.surface&&A){let W=typeof w.despeckle=="object"?w.despeckle:{};j+=rm(v,m.surface.solid,C,W.zMin??1,W.zMax??255).orphans}w.normals!==!1&&(b+=am(v,w.bevelRadius??2,w.bevelDepthGap??10,0,v.h,w.thinFlat!==!1)),w.normals!==!1&&w.joinNormals!==!1&&(V+=om(v)),m.due()&&(yield,f=Cr())}h.finish=Cr()-I;let P=[],z={};for(let q of t.layers){let w=F[q.name],v=im(w);if(z[q.name]={w:w.w,h:w.h,filled:v},v===0&&!t.keepEmpty)continue;let A=_[q.name];P.push(w.toLayer(q.name,q.z,[A.px,A.py]))}let G={};for(let q of t.layers){let w=_[q.name];if(w.px!==1||w.py!==1)continue;let v=J1(F[q.name]);if(v>0&&(G[q.name]=v),v>=Q1){let A=`layer "${q.name}": ${Math.round(v*100)} % of its px are back-wall depth (z \u2265 ${gu.toFixed(2)}) with occ 255 \u2014 an occluder the size of a wall. Lights in front of it show hard star-shaped cores and the wall stays dark. Back walls, panels and fixtures behind the actors take occ 0: brush({ z: Z.WALL, occ: 0 }) (a parallax-1 layer starts at occ 255).`;u.push(A),typeof console<"u"&&console.warn(`[bake] ${A}`)}}let $=0;for(let q in h)$+=h[q];h.total=$;let U=o*s/(a[0]*a[1]);return{layers:P,buffers:F,surface:m.surface,lights:d,dynamic:p,ctx:m,stats:{ms:h,screens:U,msPerScreen:$/Math.max(1e-6,U),joined:B,bevelPx:b,normalsJoined:V,orphans:j,layers:z,warnings:u,hidden:y,wallOcc:G}}}var gu=pn.Z.WALL-.04,Q1=.08;function J1(t){let e=hn(gu),n=hn(pn.playMax+.02),a=t.albedo,r=t.aux,o=t.w*t.h,s=0;for(let i=0;i<o;i++){let l=r[i*4];l>=e&&l<=n&&a[i*4+3]>=128&&s++}return o>0?s/o:0}function bu(t){let e=Z1({...t,budgetMs:0});for(;;){let n=e.next();if(n.done)return n.value}}function _u(t,e,n={}){let a=n.play??"SURFACE",r=e??t.bands.filter(s=>s.parallax!==1&&s.z<.97||s.name===a).map(s=>s.name),o=[];for(let s of r){let i=t.bands.find(l=>l.name===s);if(!i)throw new Error(`layersFromDepth: no band ${s}`);o.push({name:s.toLowerCase(),z:i.z,parallax:i.parallax,finish:s===a})}return o.sort((s,i)=>i.z-s.z)}var tm=Object.freeze({top:!0,bottom:!0,left:!0,right:!0});function*em(t,e,n,a,r){let o=e*n,s=new Uint8Array(o),i=new Uint8Array(o);a()&&(yield);let l=new Uint8Array(o),c=new Uint8Array(o);a()&&(yield);let f=n>512?31:63;for(let g=0;g<e;g++){let S=r.top?200:0;for(let m=0,h=g;m<n;m++,h+=e)S=t[h]?S<255?S+1:255:0,s[h]=S;S=r.bottom?200:0;for(let m=n-1,h=(n-1)*e+g;m>=0;m--,h-=e)S=t[h]?S<255?S+1:255:0,i[h]=S;(g&f)===f&&a()&&(yield)}for(let g=0;g<n;g++){let S=r.left?200:0;for(let m=0,h=g*e;m<e;m++,h++)S=t[h]?S<255?S+1:255:0,l[h]=S;S=r.right?200:0;for(let m=e-1,h=g*e+e-1;m>=0;m--,h--)S=t[h]?S<255?S+1:255:0,c[h]=S;(g&31)===31&&a()&&(yield)}a()&&(yield);let u=e+2,d=n+2,p=new Uint16Array(u*d),x=function*(){for(let g=1;g<=n;g++){(g&31)===0&&a()&&(yield);for(let S=1,m=g*u+1;S<=e;S++,m++){let h=p[m];if(h===0)continue;let M=p[m-1]+3;M<h&&(h=M),M=p[m-u]+3,M<h&&(h=M),M=p[m-u-1]+4,M<h&&(h=M),M=p[m-u+1]+4,M<h&&(h=M),p[m]=h}}for(let g=n;g>=1;g--){(g&31)===0&&a()&&(yield);for(let S=e,m=g*u+e;S>=1;S--,m--){let h=p[m];if(h===0)continue;let M=p[m+1]+3;M<h&&(h=M),M=p[m+u]+3,M<h&&(h=M),M=p[m+u+1]+4,M<h&&(h=M),M=p[m+u-1]+4,M<h&&(h=M),p[m]=h}}},F=new Uint8Array(o),_=new Uint8Array(o);a()&&(yield),p.fill(6e4),r.top||p.fill(0,0,u),r.bottom||p.fill(0,(d-1)*u,d*u);for(let g=0;g<d;g++)r.left||(p[g*u]=0),r.right||(p[g*u+u-1]=0);for(let g=0;g<n;g++){for(let S=0,m=g*e,h=(g+1)*u+1;S<e;S++,m++,h++)p[h]=t[m]?6e4:0;(g&127)===127&&a()&&(yield)}a()&&(yield),yield*x(),a()&&(yield);for(let g=0;g<n;g++){for(let S=0,m=g*e,h=(g+1)*u+1;S<e;S++,m++,h++){let M=(p[h]+1)/3|0;F[m]=M>255?255:M}(g&127)===127&&a()&&(yield)}a()&&(yield),p.fill(6e4);for(let g=0;g<n;g++){for(let S=0,m=g*e,h=(g+1)*u+1;S<e;S++,m++,h++)p[h]=t[m]?0:6e4;(g&127)===127&&a()&&(yield)}a()&&(yield),yield*x(),a()&&(yield);for(let g=0;g<n;g++){for(let S=0,m=g*e,h=(g+1)*u+1;S<e;S++,m++,h++){let M=(p[h]+1)/3|0;_[m]=M>255?255:M}(g&127)===127&&a()&&(yield)}return a()&&(yield),{up:s,dn:i,lf:l,rt:c,dist:F,distOut:_}}function*nm(t,e){let n=8,a=t.w,r=t.h,o=t.pxW,s=t.pxH,i=o*s,l=t.kinds,c=t.mats,f=new Uint8Array(i),u=new Uint8Array(i),d=new Uint8Array(a*r);for(let w=0;w<a*r;w++)l[w]===qe.EMPTY&&c[w]&&(d[w]=c[w]);let p=w=>w===qe.BREAKABLE||w===qe.CRUMBLE,x=w=>w===qe.ONEWAY||w===qe.LADDER||w===qe.HAZARD||p(w);for(let w=0;w<r;w++)for(let v=0;v<a;v++){if(!x(l[w*a+v]))continue;let A=v-1,C=v+1;for(;A>=0&&x(l[w*a+A]);)A--;for(;C<a&&x(l[w*a+C]);)C++;let W=A>=0&&l[w*a+A]===qe.EMPTY?c[w*a+A]:0,Y=C<a&&l[w*a+C]===qe.EMPTY?c[w*a+C]:0;if(W&&W===Y){d[w*a+v]=W;continue}for(A=w-1,C=w+1;A>=0&&x(l[A*a+v]);)A--;for(;C<r&&x(l[C*a+v]);)C++;let H=A>=0&&l[A*a+v]===qe.EMPTY?c[A*a+v]:0,nt=C<r&&l[C*a+v]===qe.EMPTY?c[C*a+v]:0;H&&H===nt?d[w*a+v]=H:W&&H&&W===H||W&&nt&&W===nt?d[w*a+v]=W:Y&&H&&Y===H||Y&&nt&&Y===nt?d[w*a+v]=Y:l[w*a+v]===qe.BREAKABLE&&(d[w*a+v]=W||Y||H||nt)}e()&&(yield);for(let w=0;w<r;w++){(w&7)===7&&e()&&(yield);for(let v=0;v<a;v++){let A=l[w*a+v],C=c[w*a+v],W=d[w*a+v];if(W)for(let H=0;H<n;H++)u.fill(W,(w*n+H)*o+v*n,(w*n+H)*o+v*n+n);if(A===qe.EMPTY)continue;let Y=C||1;if(Dr(A))for(let H=0;H<n;H++)f.fill(Y,(w*n+H)*o+v*n,(w*n+H)*o+v*n+n);else if(A===qe.SLOPE_R||A===qe.SLOPE_L)for(let H=0;H<n;H++)for(let nt=0;nt<n;nt++){let T=A===qe.SLOPE_R?nt:n-1-nt;H>=n-1-T&&(f[(w*n+H)*o+v*n+nt]=Y)}}}e()&&(yield);let{up:F,dn:_,lf:g,rt:S,dist:m,distOut:h}=yield*em(f,o,s,e,tm),M=(w,v)=>w<0||v<0||w>=a||v>=r?qe.SOLID:l[v*a+w],y=(w,v)=>w<0||v<0||w>=a||v>=r?0:c[v*a+w]||1,E=(w,v)=>Dr(M(w,v)),B=w=>w===qe.SLOPE_R||w===qe.SLOPE_L,b=new Float32Array(a*r),V=new Uint8Array(a*r),j=18;for(let w=0;w<r;w++){for(let v=0;v<a;v++){let A=0,C=0;for(let W=-1;W<=1;W++){let Y=1;for(let H=1;;H++){let nt=w-H;if(nt<0)break;let T=v+Math.round(W*H*.5);if(T<0||T>=a){C++,H<=j&&(Y=(H-1)/j);break}let L=l[nt*a+T];if(Dr(L)||B(L)){C++,H<=j&&(Y=(H-1)/j);break}}A+=Y}b[w*a+v]=A/3,V[w*a+v]=C}(w&7)===7&&e()&&(yield)}let I=(w,v)=>{for(w=w<0?0:w>=a?a-1:w,v=v<0?0:v>=r?r-1:v;v>0&&(Dr(l[v*a+w])||B(l[v*a+w]));)v--;return b[v*a+w]};e()&&(yield);let P=[],z=[],G=[],$=[],U=[];for(let w=0;w<r;w++){let v=null,A=null;for(let C=0;C<=a;C++){let W=C<a?l[w*a+C]:-1,Y=C<a?y(C,w):-1,H=M(C,w-1),nt=C<a&&(Dr(W)||W===qe.ONEWAY)&&!Dr(H)&&!B(H);v&&(!nt||v.mat!==Y||v.kind!==W)&&(v.sky/=v.len/n,P.push(v),v=null),nt&&(v||(v={tx:C,ty:w,x:C*n,y:w*n,len:0,mat:Y,kind:W,sky:0}),v.len+=n,v.sky+=I(C,w-1));let T=C<a&&(Dr(W)||B(W))&&!E(C,w+1);A&&(!T||A.mat!==Y)&&(z.push(A),A=null),T&&(A||(A={tx:C,ty:w,x:C*n,y:(w+1)*n,len:0,mat:Y,kind:W}),A.len+=n)}(w&31)===31&&e()&&(yield)}e()&&(yield);for(let w=0;w<a;w++){(w&31)===31&&e()&&(yield);for(let A of[-1,1]){let C=null;for(let W=0;W<=r;W++){let Y=W<r?l[W*a+w]:-1,H=W<r?y(w,W):-1,nt=M(w+A,W),T=Dr(nt)||(A<0?nt===qe.SLOPE_R:nt===qe.SLOPE_L),L=W<r&&Dr(Y)&&!T;C&&(!L||C.mat!==H)&&(G.push(C),C=null),L&&(C||(C={tx:w,ty:W,x:A<0?w*n:(w+1)*n,y:W*n,len:0,mat:H,kind:Y,side:A}),C.len+=n)}}let v=null;for(let A=0;A<=r;A++){let C=A<r&&l[A*a+w]===qe.LADDER;v&&!C&&(U.push(v),v=null),C&&(v||(v={tx:w,ty:A,x:w*n,y:A*n,len:0,mat:c[A*a+w],kind:qe.LADDER}),v.len+=n)}}e()&&(yield);for(let w=0;w<r;w++)for(let v=0;v<a;v++){let A=l[w*a+v];if(!B(A))continue;let C=A===qe.SLOPE_R?1:-1,W=y(v,w),Y=v-C,H=w+1;if(Y>=0&&Y<a&&H<r&&l[H*a+Y]===A&&y(Y,H)===W)continue;let nt=0,T=0;for(;;){let L=v+C*nt,X=w-nt;if(L<0||L>=a||X<0||l[X*a+L]!==A||y(L,X)!==W)break;T+=I(L,X-1),nt++}$.push({tx:v,ty:w,x:C>0?v*n:(v+1)*n,y:(w+1)*n,len:nt*n,mat:W,kind:A,dir:C,sky:T/nt})}let q=[];e()&&(yield);for(let w=1;w<r;w++)for(let v=1;v<a;v++){let A=E(v-1,w-1),C=E(v,w-1),W=E(v-1,w),Y=E(v,w),H=(A?1:0)+(C?1:0)+(W?1:0)+(Y?1:0);if(H!==1&&H!==3)continue;let nt=H===1,T=(nt?A||W:!A||!W)?-1:1,L=(nt?A||C:!A||!C)?-1:1,X=nt?-T:T,Z=nt?-L:L,st=nt?v+(T<0?-1:0):v+(T<0?0:-1),At=nt?w+(L<0?-1:0):w+(L<0?0:-1);q.push({x:v*n,y:w*n,convex:nt,sx:X,sy:Z,mat:y(st,At)})}return{w:o,h:s,tw:a,th:r,solid:f,back:u,backTile:d,dist:m,distOut:h,up:F,dn:_,lf:g,rt:S,skyTile:b,roofTile:V,roofed:(w,v)=>{let A=w>>3,C=v>>3;return A<0||C<0||A>=a||C>=r?0:V[C*a+A]/3},tops:P,undersides:z,walls:G,slopes:$,ladders:U,corners:q,sky:(w,v)=>I(w>>3,v>>3),solidAt:(w,v)=>w<0||v<0||w>=o||v>=s?255:f[v*o+w],distAt:(w,v)=>w<0||v<0||w>=o||v>=s?255:m[v*o+w]}}function rm(t,e,n,a=1,r=255,o=1,s=t.h-1){let i=t.w,l=t.h,c=t.albedo,f=t.aux,u=i*4,d=0,p=0;o<1&&(o=1),s>l-1&&(s=l-1);for(let x=o;x<s;x++)for(let F=1,_=x*i+1;F<i-1;F++,_++){if(e&&!e[_]||n&&n[_])continue;let g=_*4,S=f[g];if(S===0||S<a||S>r||f[g+1]!==0)continue;let m=g-4,h=g+4,M=g-u,y=g+u;if(f[m]===0||f[h]===0||f[M]===0||f[y]===0||(f[m]===S?1:0)+(f[h]===S?1:0)+(f[M]===S?1:0)+(f[y]===S?1:0)<3)continue;p++;let E=c[g]<<16|c[g+1]<<8|c[g+2],B=c[m]<<16|c[m+1]<<8|c[m+2];if(B===E)continue;let b=c[h]<<16|c[h+1]<<8|c[h+2];if(b===E)continue;let V=c[M]<<16|c[M+1]<<8|c[M+2];if(V===E)continue;let j=c[y]<<16|c[y+1]<<8|c[y+2];if(j===E)continue;let I=M-4,P=M+4,z=y-4,G=y+4;if((c[I]<<16|c[I+1]<<8|c[I+2])===E&&(c[G]<<16|c[G+1]<<8|c[G+2])===E||(c[P]<<16|c[P+1]<<8|c[P+2])===E&&(c[z]<<16|c[z+1]<<8|c[z+2])===E)continue;d++;let $=B;B===b||B===V||B===j?$=B:b===V||b===j?$=b:V===j&&($=V),c[g]=$>>16&255,c[g+1]=$>>8&255,c[g+2]=$&255}return{orphans:d,tested:p}}var Jl=4,Sa=12;function wu(t,e,n=1,a=t.h-1){let r=t.w,o=t.h,s=t.albedo,i=t.aux,l=r*4,c=0;n<1&&(n=1),a>o-1&&(a=o-1);for(let f=n;f<a;f++)for(let u=1,d=f*r+1;u<r-1;u++,d++){let p=d*4,x=i[p];if(x===0||i[p+1]!==0||e&&e[d])continue;let F=s[p],_=s[p+1],g=s[p+2],S=p-4,m=p+4,h=p-l,M=p+l;if(i[S]!==0&&s[S]===F&&s[S+1]===_&&s[S+2]===g||i[m]!==0&&s[m]===F&&s[m+1]===_&&s[m+2]===g)continue;let y=i[h]!==0&&s[h]===F&&s[h+1]===_&&s[h+2]===g,E=i[M]!==0&&s[M]===F&&s[M+1]===_&&s[M+2]===g;if(y||E){let U=1;if(y)for(let q=h,w=f-1;U<Jl&&w>=0&&i[q]!==0&&s[q]===F&&s[q+1]===_&&s[q+2]===g;q-=l,w--)U++;if(E)for(let q=M,w=f+1;U<Jl&&w<o&&i[q]!==0&&s[q]===F&&s[q+1]===_&&s[q+2]===g;q+=l,w++)U++;if(U>=Jl)continue}else{let U=h-4,q=h+4,w=M-4,v=M+4;if(i[U]!==0&&i[v]!==0&&s[U]===F&&s[U+1]===_&&s[U+2]===g&&s[v]===F&&s[v+1]===_&&s[v+2]===g||i[q]!==0&&i[w]!==0&&s[q]===F&&s[q+1]===_&&s[q+2]===g&&s[w]===F&&s[w+1]===_&&s[w+2]===g)continue}let B=i[S]!==0&&i[S+1]===0&&(i[S]>x?i[S]-x:x-i[S])<=Sa,b=i[m]!==0&&i[m+1]===0&&(i[m]>x?i[m]-x:x-i[m])<=Sa,V=!y&&i[h]!==0&&i[h+1]===0&&(i[h]>x?i[h]-x:x-i[h])<=Sa,j=!E&&i[M]!==0&&i[M+1]===0&&(i[M]>x?i[M]-x:x-i[M])<=Sa,I=B?s[S]<<16|s[S+1]<<8|s[S+2]:-1,P=b?s[m]<<16|s[m+1]<<8|s[m+2]:-2,z=V?s[h]<<16|s[h+1]<<8|s[h+2]:-3,G=j?s[M]<<16|s[M+1]<<8|s[M+2]:-4,$=-1;B&&(I===P||I===z||I===G)?$=S:b&&(P===z||P===G)?$=m:V&&z===G?$=h:B&&b?$=(u^f)&1?S:m:$=B?S:b?m:V?h:j?M:-1,!($<0)&&(s[p]=s[$],s[p+1]=s[$+1],s[p+2]=s[$+2],i[p]=i[$],i[p+2]=i[$+2],i[p+3]=i[$+3],c++)}return c}function am(t,e=2,n=10,a=0,r=t.h,o=!0){let s=t.w,i=t.h,l=t.aux,c=s*4,f=0;a<0&&(a=0),r>i&&(r=i);for(let u=a;u<r;u++){let d=u>=e&&u<i-e;for(let p=0,x=u*c;p<s;p++,x+=4){let F=l[x];if(F===0)continue;let _=F+n;if(d&&p>=e&&p<s-e){let h=l[x-4];if(h!==0&&h<=_&&(h=l[x+4],h!==0&&h<=_&&(h=l[x-c],h!==0&&h<=_&&(h=l[x+c],h!==0&&h<=_&&(h=l[x-e*4],h!==0&&h<=_&&(h=l[x+e*4],h!==0&&h<=_&&(h=l[x-e*c],h!==0&&h<=_&&(h=l[x+e*c],h!==0&&h<=_&&(h=l[x-c-4],h!==0&&h<=_&&(h=l[x-c+4],h!==0&&h<=_&&(h=l[x+c-4],h!==0&&h<=_&&(h=l[x+c+4],h!==0&&h<=_))))))))))))continue}if(o&&d&&p>=e&&p<s-e){let h=l[x-4],M=1;if(h!==0&&h<=_&&(M++,h=l[x-8],h!==0&&h<=_&&M++),h=l[x+4],h!==0&&h<=_&&(M++,h=l[x+8],h!==0&&h<=_&&M++),M<=2||(h=l[x-c],M=1,h!==0&&h<=_&&(M++,h=l[x-2*c],h!==0&&h<=_&&M++),h=l[x+c],h!==0&&h<=_&&(M++,h=l[x+2*c],h!==0&&h<=_&&M++),M<=2))continue}let g=0,S=0;for(let h=-e;h<=e;h++){let M=u+h;if(!(M<0||M>=i))for(let y=-e;y<=e;y++){if(y===0&&h===0)continue;let E=p+y;if(E<0||E>=s)continue;let B=l[(M*s+E)*4];if(B===0||B>_){let b=1/(y*y+h*h);g+=y*b,S+=h*b}}}let m=Math.sqrt(g*g+S*S);if(m>1e-4){let h=Math.min(1,m/e)/m;l[x+2]=Math.round(g*h*127+128),l[x+3]=Math.round(S*h*127+128),f++}}}return f}function om(t,e=1,n=t.h-1){let a=t.w,r=t.h,o=t.albedo,s=t.aux,i=a*4,l=0;e<1&&(e=1),n>r-1&&(n=r-1);for(let c=e;c<n;c++)for(let f=1,u=(c*a+1)*4;f<a-1;f++,u+=4){let d=s[u];if(d===0)continue;let p=o[u],x=o[u+1],F=o[u+2],_=s[u+2],g=s[u+3],S=u-4,m=u+4,h=u-i,M=u+i,y=s[S],E=y!==0&&o[S]===p&&o[S+1]===x&&o[S+2]===F&&(y>d?y-d:d-y)<=Sa;if(E&&s[S+2]===_&&s[S+3]===g)continue;y=s[m];let B=y!==0&&o[m]===p&&o[m+1]===x&&o[m+2]===F&&(y>d?y-d:d-y)<=Sa;if(B&&s[m+2]===_&&s[m+3]===g)continue;y=s[h];let b=y!==0&&o[h]===p&&o[h+1]===x&&o[h+2]===F&&(y>d?y-d:d-y)<=Sa;if(b&&s[h+2]===_&&s[h+3]===g)continue;y=s[M];let V=y!==0&&o[M]===p&&o[M+1]===x&&o[M+2]===F&&(y>d?y-d:d-y)<=Sa;if(V&&s[M+2]===_&&s[M+3]===g||!E&&!B&&!b&&!V)continue;let j=E?s[S+2]<<8|s[S+3]:-1,I=B?s[m+2]<<8|s[m+3]:-2,P=b?s[h+2]<<8|s[h+3]:-3,z=V?s[M+2]<<8|s[M+3]:-4,G;E&&(j===I||j===P||j===z)?G=S:B&&(I===P||I===z)?G=m:b&&P===z?G=h:E&&B?G=(f^c)&1?S:m:G=E?S:B?m:b?h:M,s[u+2]=s[G+2],s[u+3]=s[G+3],l++}return l}function im(t){let e=t.aux,n=0;for(let a=0;a<e.length;a+=4)e[a]!==0&&n++;return n}fe();var ys=.001,sm={FOCUS_OFFSET_Y:-18,LOOKAHEAD_X:40,LOOKAHEAD_SPEED:110,LOOKAHEAD_EASE_PX:10,LOOKAHEAD_FLIP_TIME:.3,DEADZONE_X:24,AIR_BAND_Y:56,FALL_TRACK_SPEED:220,FALL_LOOK_Y:32,K_X:24,K_Y:5,K_FALL:10,LOOK_HOLD_TIME:.6,LOOK_PAN_Y:64,LOOK_PAN_SPEED:160,ZONE_BLEND_TIME:.4,FRAME_BOTTOM:30,FRAME_TOP:28,FRAME_SIDE:28,ARRIVE_LOOK_Y:0,ARRIVE_HOLD:.5,ARRIVE_EASE:40,LOCK_BLEND_TIME:.6,LOCK_PAN_SPEED:200,SHAKE_MAX_X:6,SHAKE_MAX_Y:4,SHAKE_SPEED:25,SHAKE_RESTART:.1,TRAUMA_DECAY:2,KICK_DECAY:14},lm=Object.freeze(["FOCUS_OFFSET_Y","LOOKAHEAD_X","LOOKAHEAD_SPEED","LOOKAHEAD_EASE_PX","DEADZONE_X","AIR_BAND_Y","FALL_TRACK_SPEED","FALL_LOOK_Y","LOOK_PAN_Y","LOOK_PAN_SPEED","FRAME_BOTTOM","FRAME_TOP","FRAME_SIDE","ARRIVE_LOOK_Y","ARRIVE_EASE","LOCK_PAN_SPEED","SHAKE_MAX_X","SHAKE_MAX_Y"]);function vu(t={}){let e=Ln(),n=t.viewW??e.w,a=t.viewH??e.h,r={...Jr(sm,lm,t.unit??[n,a]),...t.tuning||{}},o=t.seed??11,s=0,i=0,l=0,c=0,f=0,u=0,d=0,p=NaN,x=0,F=0,_=0,g=0,S=0,m=0,h=0,M=0,y=0,E=0,B=0,b=!1,V=0,j=0,I=n,P=a,z=[],G=null,$=1,U=r.ZONE_BLEND_TIME,q=0,w=0,v=!1,A=0,C=0,W=0,Y=0,H=0,nt=0,T=!1,L=0,X=r.LOCK_BLEND_TIME,Z=0,st=0,At=0,Rt=0,Bt=!1,Dt=!1,Et=0,et=0,Ot=0,rt=0,Lt=at=>{let ut=W+r.FRAME_SIDE-n,pt=A-r.FRAME_SIDE;return ut>pt?(ut+pt)/2:at<ut?ut:at>pt?pt:at},zt=at=>{let ut=Y+r.FRAME_BOTTOM-a,pt=C-r.FRAME_TOP;return ut>pt?(ut+pt)/2:at<ut?ut:at>pt?pt:at},vt=(at,ut,pt)=>pt<=n?ut+(pt-n)/2:Io(at,ut,ut+pt-n),Gt=(at,ut,pt)=>pt<=a?ut+(pt-a)/2:Io(at,ut,ut+pt-a);function wt(at,ut){for(let pt=0;pt<z.length;pt++){let gt=z[pt].rect;if(at>=gt[0]&&at<gt[0]+gt[2]&&ut>=gt[1]&&ut<gt[1]+gt[3])return z[pt]}return null}function Wt(at,ut){let pt=Math.floor(at),gt=at-pt;gt=gt*gt*(3-2*gt);let qt=(pt&1?-1:1)*(pt===0?1:.6+.4*Xi(pt,ut)),tt=(pt&1?1:-1)*(pt===-1?1:.6+.4*Xi(pt+1,ut));return qt+(tt-qt)*gt}let Q=0,ct=0;function ht(){let at=s+l,ut=i+F+_+H;if(G){if(G.type==="camera-offset"&&G.offset)at+=G.offset[0],ut+=G.offset[1];else if(G.type==="camera-vista"){let qt=G.rect;at=G.target?G.target[0]:qt[0]+qt[2]/2,ut=G.target?G.target[1]:qt[1]+qt[3]/2}}let pt=Lt(at-n/2),gt=zt(ut-a/2);if(G&&G.type==="camera-lock"){let qt=G.bounds||G.rect;G.lockX!==!1&&(pt=vt(pt,qt[0],qt[2])),G.lockY!==!1&&(gt=Gt(gt,qt[1],qt[3]))}if(Et=pt,et=gt,L>0){let qt=L*L*(3-2*L),tt=vt(pt,Z,st-Z);if(pt=T?Ot+(tt-Ot)*qt:pt+(tt-pt)*qt,Bt){let Nt=Gt(gt,At,Rt-At);gt=T?rt+(Nt-rt)*qt:gt+(Nt-gt)*qt}}Q=vt(pt,V,I),ct=Gt(gt,j,P)}let lt={x:0,y:0,prevX:0,prevY:0,shakeX:0,shakeY:0,viewW:n,viewH:a,trauma:0,shakeEnabled:!0,tuning:r,get cx(){return lt.x+n/2},get cy(){return lt.y+a/2},get baseX(){return m},get baseY(){return h},get lookX(){return l},get lookSide(){return c},get zone(){return G},get locked(){return T},get lockWeight(){return L},get arriveLook(){return H},get window(){return[s-r.DEADZONE_X/2,i-r.AIR_BAND_Y,r.DEADZONE_X,r.AIR_BAND_Y*2]},setBounds(at,ut,pt,gt){V=at,j=ut,I=pt,P=gt},setZones(at){z=(at||[]).filter(ut=>ut&&typeof ut.type=="string"&&ut.type.startsWith("camera-")&&ut.rect),G=null},setScene(at){lt.setBounds(0,0,at.pxW,at.pxH),lt.setZones(at.zones??(at.def&&at.def.zones)??null),T=!1,L=0,Dt=!1,H=0,nt=0},setRoom(at){lt.setScene(at)},setLock(at,ut,pt){let gt=Math.min(at,ut),qt=Math.max(at,ut),tt=!!pt&&typeof pt.y0=="number"&&typeof pt.y1=="number",Nt=tt&&pt?Math.min(pt.y0,pt.y1):0,O=tt&&pt?Math.max(pt.y0,pt.y1):0;T&&gt===Z&&qt===st&&tt===Bt&&(!tt||Nt===At&&O===Rt)||(Z=gt,st=qt,Bt=tt,At=Nt,Rt=O,X=pt&&typeof pt.blend=="number"?Math.max(0,pt.blend):r.LOCK_BLEND_TIME,Dt=!(pt&&typeof pt.blend=="number"),Ot=m,rt=h,L=0,T=!0,(!v||X<=0)&&(L=1))},clearLock(at){at&&typeof at.blend=="number"?(X=Math.max(0,at.blend),Dt=!1):T&&(X=r.LOCK_BLEND_TIME,Dt=!0),T=!1,(!v||X<=0)&&(L=0)},addTrauma(at){at>0&&((lt.trauma<=0||at>=r.SHAKE_RESTART)&&(M=0,y++),lt.trauma=Io(lt.trauma+at,0,1))},kick(at,ut){E+=at,B+=ut},snap(at,ut){s=at.x+at.w/2,i=at.y+at.h/2+r.FOCUS_OFFSET_Y,A=at.x,C=at.y,W=at.x+at.w,Y=at.y+at.h,l=0,F=0,_=0,g=0,S=0,c=0,f=0,u=0,d=0,p=s,x=0,H=0,nt=0;let pt=ut||at.camArrive;pt&&((pt.dirX>0||pt.dirX<0)&&(c=pt.dirX>0?1:-1,l=c*(r.LOOKAHEAD_X+r.DEADZONE_X/2)),(pt.dirY>0||pt.dirY<0)&&(H=(pt.dirY>0?1:-1)*r.ARRIVE_LOOK_Y,nt=r.ARRIVE_HOLD),at.camArrive===pt&&(at.camArrive=null)),T&&(L=1),G=wt(s,i),$=1,ht(),m=q=Q,h=w=ct,E=B=0,lt.x=lt.prevX=m,lt.y=lt.prevY=h,lt.shakeX=lt.shakeY=0,v=!0},place(at,ut){return s=at+n/2,i=ut+a/2,l=0,F=0,_=0,g=0,S=0,c=0,f=0,u=0,d=0,p=s,x=0,H=0,nt=0,G=null,$=1,m=q=Q=vt(at,V,I),h=w=ct=Gt(ut,j,P),E=B=0,lt.x=lt.prevX=m,lt.y=lt.prevY=h,lt.shakeX=lt.shakeY=0,v=!0,lt},placeCentre(at,ut){return lt.place(at-n/2,ut-a/2)},update(at,ut){v||lt.snap(ut),lt.prevX=lt.x,lt.prevY=lt.y;let pt=ut.vx||0,gt=ut.vy||0,qt=ut.x+ut.w/2,tt=ut.y+ut.h/2+r.FOCUS_OFFSET_Y;A=ut.x,C=ut.y,W=ut.x+ut.w,Y=ut.y+ut.h;let Nt=r.DEADZONE_X/2;qt>s+Nt?s=qt-Nt:qt<s-Nt&&(s=qt+Nt);let O=qt-p;p=qt,(O!==O||Math.abs(O)>32||ut.camHoldLook)&&(O=0);let D=O>0?1:O<0?-1:0;if(D!==0&&(D!==f&&(f=D,u=0,d=0),u+=O*D,d+=at,f!==c&&(u>=r.DEADZONE_X||d>=r.LOOKAHEAD_FLIP_TIME-1e-6)&&(c=f,x=0),D===c)){let Ut=No(r.K_X,at);x=Math.max(x,Math.min(Math.abs(pt),200));let Xt=x*at*(1-Ut)/Ut,Qt=c*(r.LOOKAHEAD_X+Nt+Xt),te=Math.abs(Qt-l),se=r.LOOKAHEAD_SPEED*at,ne=te>=r.LOOKAHEAD_EASE_PX?se:Math.max(se*.12,se*te/r.LOOKAHEAD_EASE_PX);l=Na(l,Qt,ne)}let ft=ut.camAnchored!==void 0?ut.camAnchored:!!ut.onGround;if(b=!ft&&gt>r.FALL_TRACK_SPEED&&tt>i,ft||b?i=tt:tt<i-r.AIR_BAND_Y?i=tt+r.AIR_BAND_Y:tt>i+r.AIR_BAND_Y&&(i=tt-r.AIR_BAND_Y),F=Na(F,b?r.FALL_LOOK_Y:0,120*at),H!==0&&(ft&&nt>0&&(nt-=at),nt<=0&&(H=Na(H,0,r.ARRIVE_EASE*at))),Dt){Dt=!1,ht();let Ut=T?Ot:Et,Xt=T?rt:et,Qt=Math.abs(vt(Et,Z,st-Z)-Ut);Bt&&(Qt=Math.max(Qt,Math.abs(Gt(et,At,Rt-At)-Xt))),r.LOCK_PAN_SPEED>0&&Qt/r.LOCK_PAN_SPEED>X&&(X=Qt/r.LOCK_PAN_SPEED)}(T?L<1:L>0)&&(L=X>0?Na(L,T?1:0,at/X):T?1:0);let It=ut.camLook||0;It!==0&&It===S?g+=at:(g=0,S=It),_=Na(_,g>=r.LOOK_HOLD_TIME?It*r.LOOK_PAN_Y:0,r.LOOK_PAN_SPEED*at);let _t=wt(qt,tt);if(_t!==G){ht();let Ut=$*$*(3-2*$);q+=(Q-q)*Ut,w+=(ct-w)*Ut,U=_t&&_t.blend!==void 0?_t.blend:G&&G.blend!==void 0?G.blend:r.ZONE_BLEND_TIME,G=_t,$=U>0?0:1}$<1&&($=Math.min(1,$+at/U)),ht();let Mt=$*$*(3-2*$),Tt=q+(Q-q)*Mt,St=w+(ct-w)*Mt;$<1&&L<=0&&!(G&&G.type==="camera-lock")&&(Tt=vt(Lt(Tt),V,I),St=Gt(zt(St),j,P)),m+=(Tt-m)*No(r.K_X,at),h+=(St-h)*No(b?r.K_FALL:r.K_Y,at),Tt-m<ys&&m-Tt<ys&&(m=Tt),St-h<ys&&h-St<ys&&(h=St),m=vt(m,V,I),h=Gt(h,j,P),lt.shake(at)},shake(at){let ut=0,pt=0;if(lt.trauma>0){let qt=M*r.SHAKE_SPEED,tt=y&1?-1:1;ut=r.SHAKE_MAX_X*lt.trauma*tt*Wt(qt,o+y*7),pt=r.SHAKE_MAX_Y*lt.trauma*Wt(qt-.5,o+57+y*13),lt.trauma=Math.max(0,lt.trauma-r.TRAUMA_DECAY*at)}M+=at;let gt=No(r.KICK_DECAY,at);E-=E*gt,B-=B*gt,Math.abs(E)<.05&&(E=0),Math.abs(B)<.05&&(B=0),lt.shakeEnabled?(ut+=E,pt+=B):ut=pt=0,lt.x=m,lt.y=h,lt.shakeX=ut,lt.shakeY=pt},interp(at,ut){return ut.x=lt.prevX+(lt.x-lt.prevX)*at,ut.y=lt.prevY+(lt.y-lt.prevY)*at,ut},sees(at,ut,pt,gt,qt=16){return at+pt>lt.x-qt&&at<lt.x+n+qt&&ut+gt>lt.y-qt&&ut<lt.y+a+qt}};return lt}function cm(t){let e=new Map;return{name:t,register(n,a){e.set(n,a)},get(n){return e.get(n)},has(n){return e.has(n)},types(){return[...e.keys()]},unregister(n){return e.delete(n)},clear(){e.clear()},create(n,...a){let r=e.get(n);if(r===void 0)throw new Error(`${t} registry: unknown type "${n}" (registered: ${[...e.keys()].join(", ")||"none"})`);if(typeof r=="function")return r(...a);if(r&&typeof r.create=="function")return r.create(...a);throw new Error(`${t} registry: "${n}" has no factory`)}}}var eM=cm("entity");cn();Pa();var Pr=(t,e)=>t[e<=0?0:e>=t.length-1?t.length-1:e|0];function e0(t,e,n){if(n<=0)return t;if(n>=1)return e;let a=t*4096+Math.round(n*4095),r=e,o=ku.get(r);o||(o=new Map,ku.set(r,o));let s=o.get(a);if(s===void 0){let i=$r(t),l=$r(e);s=Do(Oo(i[0],l[0],n),Oo(i[1],l[1],n),Oo(i[2],l[2],n)),o.set(a,s)}return s}var ku=new Map;var li=.05,gs=7,ci=.64,Ms=.94,Au=.03,fi=1e-9,ws=["FRONT","HERO","ACTOR","SURFACE","PROP","WALL"],fm=[{name:"fore",z:.14,parallax:1.1},{name:"near",z:.06,parallax:1.25}],Yn=t=>Math.round(t*1e4)/1e4,ui=t=>typeof t=="number"?ya(t).map(Yn):[Yn(t[0]),Yn(t[1]),Yn(t[2])],Xa=(t,e,n)=>[Yn(t[0]+(e[0]-t[0])*n),Yn(t[1]+(e[1]-t[1])*n),Yn(t[2]+(e[2]-t[2])*n)],qa=t=>.2126*t[0]+.7152*t[1]+.0722*t[2],um=t=>t<=.04045?t/12.92:Math.pow((t+.055)/1.055,2.4),hm=t=>t<=.0031308?t*12.92:1.055*Math.pow(t,1/2.4)-.055,xo=Object.freeze({floor:Object.freeze({near:.1,far:.42}),hue:.5,form:.5,keepShade:.5}),Tu=Object.freeze({near:.14,far:.5}),dm=.18,hi=Object.freeze({sun:Object.freeze({shadowStrength:1,shadowLength:120,farShadowAir:.35,cast:Object.freeze({enabled:!0,dist:160}),cookie:Object.freeze({kind:"cloud",contrast:.34,scale:240,coverage:.6,softness:.5,speed:6,wind:Object.freeze([1,.2]),fps:6,far:0,aspect:1.5,farAspect:3})}),shafts:Object.freeze({enabled:!0,intensity:.6,levels:3,sky:.15,streak:Object.freeze({contrast:.3})})});function Su(t={}){let e=typeof t.planes=="number"||t.planes==null?Array.from({length:t.planes??3},()=>({})):t.planes,n=e.length;if(n<1||n>gs)throw new Error(`layerStack: 1 to ${gs} background planes (got ${n})`);let a=n<=5?.68:n===6?.66:ci,r=n<=6?.92:Ms,o=[],s=new Map,i=e.map((T,L)=>{let X=Yn(typeof T.z=="number"?T.z:typeof T.depth=="number"?ci+(Ms-ci)*T.depth:n===1?.8:a+(r-a)*L/(n-1)),Z=String(T.name??`bg${L+1}`);if(!(X>=ci-fi&&X<=Ms+fi))throw new Error(`layerStack: plane "${Z}" z ${X} is outside ${ci} \u2026 ${Ms}`);let st={name:Z.toLowerCase(),band:Z.toUpperCase(),z:X,parallax:T.parallax??NaN,haze:T.haze??NaN,color:T.color!=null?ui(T.color):[],hex:0,slot:"bg1",detail:T.detail??NaN,floor:0};return typeof T.floor=="number"&&s.set(st,T.floor),st}).sort((T,L)=>T.z-L.z);for(let T=0;T<n;T++){let L=i[T],X=i[T-1];if(X&&L.z-X.z<li-fi)throw new Error(`layerStack: planes "${X.name}" (z ${X.z}) and "${L.name}" (z ${L.z}) are closer than ${li}`);if(Number.isNaN(L.parallax)&&(L.parallax=Math.min(15,Math.max(1,Math.round((.75-(L.z-.68)*(.5/.24))*16)))/16,X&&L.parallax>=X.parallax&&(L.parallax=Math.max(1/32,X.parallax-1/16))),!(L.parallax>0&&L.parallax<1))throw new Error(`layerStack: plane "${L.name}" parallax must be in (0, 1)`);L.slot=T===0?"bg1":T===1?"bg2":"bg3",Number.isNaN(L.detail)&&(L.detail=Yn(1-.6*(n>1?T/(n-1):.5)))}let l=typeof t.near=="number"||t.near==null?fm.slice(0,Math.max(0,Math.min(2,t.near??1))):t.near,c=String(t.play??"SURFACE").toUpperCase();if(!ws.includes(c))throw new Error(`layerStack: play must be one of ${ws.join(", ")}`);let f={};for(let T of ws)f[T]=Po[T];let u=(T,L,X)=>{let Z=T.toUpperCase();if(Z in f||Z==="SKY")throw new Error(`layerStack: layer name "${T}" is taken`);return f[Z]={z:L,parallax:X},Z},d=[];for(let T of l){if(!(T.z>0&&T.z<Po.FRONT.z-li+fi&&T.parallax>1))throw new Error(`layerStack: near plane "${T.name}" needs z < 0.25 and parallax > 1`);d.push(u(T.name,T.z,T.parallax))}for(let T of i)d.push(u(T.name,T.z,T.parallax));d.push(c),f.SKY={z:1,parallax:typeof t.sky=="object"&&t.sky.parallax||Po.SKY.parallax},t.sky&&d.push("SKY");let p=Uo(f),x=_u(p,d,{play:c});for(let T=1;T<x.length;T++)if(x[T-1].z-x[T].z<li-fi)throw new Error(`layerStack: layers "${x[T-1].name}" and "${x[T].name}" are closer than ${li} in z`);let F=x.length-1;1+F>Xe&&o.push(`layerStack: ${F} parallax layers, the renderer scrolls ${Xe-1} on their own (MAX_CLS ${Xe}): the farthest will move with the play plane`);let _=typeof t.haze=="string"?{preset:t.haze}:t.haze||{};if(_.preset!=null&&_.preset!=="day")throw new Error(`layerStack: haze preset "${_.preset}" (known: 'day')`);let g=_.preset==="day";for(let T of["color","near"]){let L=_[T];typeof L=="number"&&!Number.isInteger(L)&&o.push(`layerStack: haze.${T} is a COLOUR (0xRRGGBB or linear [r, g, b]); ${L} reads as black. Shares are haze.from / haze.to`)}let S=ui(_.color??[.52,.52,.52]),m=_.near!=null?ui(_.near):Xa([0,0,0],S,.4),h=i[0].z,M=i[n-1].z,y=(T,L)=>{let X=.46;if(n>1&&T<L){let Z=Math.sqrt(Math.log(1-T)/Math.log(1-L));X=Math.min(h-.02,Math.max(0,(h-Z*M)/(1-Z)))}return Yn(X)},E=(T,L)=>Math.min(1,Math.max(0,(T-L)/(1-L))),B=(T,L)=>Math.min(.97,Math.max(.005,um(Math.min(1,Math.max(0,T)))/Math.max(L,1e-4))),b=_.floor??(g?xo.floor:null),V=b==null?null:typeof b=="number"?{near:b,far:b}:{near:b.near??xo.floor.near,far:b.far??xo.floor.far},j=Math.min(.97,Math.max(.01,_.to??.7)),I=Math.min(j,Math.max(.005,_.from??j*.34));if(V){let T=qa(S),L=T;for(let X=0;X<4;X++){_.to==null&&(j=Math.max(.01,B(V.far,L))),_.from==null&&(I=Math.min(j,B(n>1?V.near:V.far,T)));let Z=y(I,j);T=qa(Xa(m,S,E(h,Z))),L=qa(Xa(m,S,E(M,Z)))}}let P=y(I,j),z=T=>E(T,P),G=Yn(-Math.log(1-j)/(2*z(M)*z(M))),$=(T,L)=>Yn(-Math.log(1-T)/(2*z(L)*z(L))),U={};for(let T=0;T<n;T++){let L=i[T],X=z(L.z),Z=T<2||n===3,st=s.get(L)??NaN;(!Number.isNaN(L.haze)||L.color.length>0||!Number.isNaN(st))&&!Z&&(o.push(`layerStack: plane "${L.name}" shares the bg3 haze slot with the planes behind bg2: its own haze / color is ignored`),L.haze=NaN,L.color=[],st=NaN),L.color.length||(L.color=Xa(m,S,X)),L.haze=Yn(Number.isNaN(L.haze)?Number.isNaN(st)?1-Math.exp(-2*G*X*X):B(st,qa(L.color)):Math.min(.97,Math.max(0,L.haze))),L.hex=cl(L.color),L.floor=Yn(hm(L.haze*qa(L.color))),Z&&(U[L.slot]={density:$(L.haze,L.z),color:L.color})}let q={},w=typeof _.keepShade=="number"?Math.min(1,Math.max(0,_.keepShade)):g?xo.keepShade:null;if(t.fog!==!1&&(q.fog={...g?{hue:xo.hue,form:xo.form}:{},...w!=null?{keepShade:w}:{},...t.fog||{},density:G,start:P,near:m,far:S,layers:U}),t.ambient){let T=ui(t.ambient.from),L=ui(t.ambient.to),X=Z=>n>1?Z/(n-1):1;q.ambient={bg1:Xa(T,L,X(0))},n>1&&(q.ambient.bg2=Xa(T,L,X(1))),n>2&&(q.ambient.bg3=Xa(T,L,(X(2)+1)/2))}let v=T=>{let L=String(T).toUpperCase(),X=p.Z[L];if(typeof X!="number")throw new Error(`layerStack: no layer "${T}"`);return ws.includes(L)?[p.playMin,p.behind]:[X-Au,Math.min(1,X+Au)]},A=(T,L)=>{let X=v(T),Z=v(L),st=X[1]<=Z[1]?X:Z,At=st===X?Z:X,Rt=(st[1]+At[0])/2,Bt=At[0]-st[1]>=.01;return{zNear:Yn(Bt?st[1]:Rt-.005),zFar:Yn(Bt?At[0]:Rt+.005)}},C=t.light??(g?"day":!1);if(typeof C=="string"&&C!=="day")throw new Error(`layerStack: light preset "${C}" (known: 'day')`);if(C){let T=typeof C=="object"?C:{},L={};if(T.shadows!==!1){let X={...hi.sun,...T.shadows||{}};for(let Z in X)Z!=="cookie"&&Z!=="cast"&&(L[Z]=X[Z]);L.cast={...hi.sun.cast,...T.shadows&&T.shadows.cast||{}}}if(T.cookie!==!1&&(L.cookie={...hi.sun.cookie,...T.cookie||{}},L.cookie.wind=[L.cookie.wind[0],L.cookie.wind[1]],L.cookie.far>0&&L.cookie.kind!=="cloud"&&(o.push(`layerStack: light.cookie.far ${L.cookie.far} with a dapple cookie would boil over the planes behind the play plane (not rigid): held at 0. kind: 'cloud' lies in each plane's own px and may`),L.cookie.far=0)),Object.keys(L).length&&(q.sun=L),T.shafts!==!1){let X={...hi.shafts,...T.shafts||{}};X.streak={...hi.shafts.streak,...T.shafts&&T.shafts.streak||{}};let Z=n>1?A(i[0].name,i[Math.min(2,n-1)].name):A(c,i[0].name);X.zNear==null&&(X.zNear=Z.zNear),X.zFar==null&&(X.zFar=Z.zFar),q.shafts=X}}let W=_.limit,Y=W===!1?null:typeof W=="number"?{near:W,far:W}:{near:(W&&W.near)??Tu.near,far:(W&&W.far)??Tu.far},H=!1,nt=T=>{if(H||!Y||t.fog===!1)return"";H=!0;let L=[];for(let Z=0;Z<n;Z++){let st=i[Z],At=n>1?Y.near+(Y.far-Y.near)*Z/(n-1):Y.far;st.floor>At+.005&&L.push(`${st.name} ${st.floor.toFixed(2)} (limit ${At.toFixed(2)}, haze ${Math.round(st.haze*100)} %)`)}if(!L.length)return"";let X=`layerStack: ${T}: the haze lifts black to ${L.join(", ")} (sRGB 0..1). Nothing on those planes shows darker, so the picture loses its dark end and reads washed out. Fit the shares to a floor (haze: { preset: 'day', color } or haze.floor: { near, far }), lower haze.from / haze.to, give a plane its own floor, or darken haze.near; haze.limit / haze.daylight: false silence this`;return o.push(X),X};if((_.daylight===!0||g&&_.daylight!==!1)&&nt("daylight haze"),!t.quiet)for(let T of o)console.warn(T);return{layers:x,depth:p,env:q,planes:i,warnings:o,tone(T,L,X=.5){let Z=i.find(st=>st.name===String(T).toLowerCase());return Z?e0(L,Z.hex,Math.min(1,Z.haze*X)):(v(T),L)},between:A,apply(T){let L=T;q.fog&&(L.fog={...L.fog||{},...q.fog}),q.ambient&&(L.ambient={...L.ambient||{},...q.ambient});let X=[],Z=Rt=>typeof Rt=="object"&&Rt!==null?JSON.stringify(Rt):String(Rt),st=(Rt,Bt,Dt,Et=[])=>{let et=Bt&&typeof Bt=="object"?Bt:{},Ot={...Rt,...et};for(let rt in Rt){if(Et.includes(rt)){Ot[rt]=Rt[rt]&&typeof Rt[rt]=="object"?st(Rt[rt],et[rt],`${Dt}.${rt}`):et[rt]??Rt[rt];continue}et[rt]!==void 0&&Z(et[rt])!==Z(Rt[rt])&&X.push(`${Dt}.${rt} ${Z(et[rt])} (stack: ${Z(Rt[rt])})`)}return Ot};if(q.sun&&(L.sun=st(q.sun,L.sun,"sun",["cookie","cast"])),q.shafts&&(L.shafts=st(q.shafts,L.shafts,"shafts",["streak"])),X.length){let Rt=`layerStack.apply: the env's own values are kept where it sets them: ${X.join(", ")}. The stack's light preset does not replace an explicit field; drop it from the env to take the stack's, or pass it to layerStack({ light }) to say it once`;o.includes(Rt)||(o.push(Rt),t.quiet||console.warn(Rt))}let At=L.sky;if(_.daylight!==!1&&At&&At.top&&At.bottom&&At.top.length>=3&&At.bottom.length>=3){let Rt=.5*(qa(At.top)+qa(At.bottom))*(typeof At.gain=="number"?At.gain:1);if(Rt>=dm){let Bt=nt(`a daylight env (sky luma ${Rt.toFixed(2)})`);Bt&&!t.quiet&&console.warn(Bt)}}return T}}}cn();var xM=Object.freeze([1,.75,.5]);var yM=new Float32Array(2);fe();_a();uo();Nr();var mm=256,TM=Object.freeze(["flat","plane","round","relief"]),SM=Object.freeze(["sphere","dome","cylinder","cylinderX","cone"]),EM=Object.freeze(["courses","boards","panels","tiles","scales","weave","clumps","streaks","cells","grain","marks","none"]),zM=Object.freeze(["move","turn","warp","flow","cycle","flicker"]),FM=Object.freeze(["wind","wave","ripple","noise","pulse","disturb"]),LM=Object.freeze(["mass","opening","accent","light"]),RM=Object.freeze(["wobble","chip","scallop","step"]),Eu=7,pm=1.5,zu=.025,Fu=.04,Lu=12,Ru=.7;var lr=t=>typeof t=="number"&&Number.isFinite(t),di=t=>Array.isArray(t)&&t.length===2&&lr(t[0])&&lr(t[1]),Ea=t=>Number.isInteger(t)&&t>=0&&t<=16777215,wo=t=>lr(t)&&t>=0&&t<=1;function Ur(t){if(!t||typeof t!="object")return null;if(Array.isArray(t.box)&&t.box.length===4&&t.box.every(lr))return t.box.slice();if(Array.isArray(t.outline)&&t.outline.length>=3&&t.outline.every(di)){let e=1/0,n=1/0,a=-1/0,r=-1/0;for(let o of t.outline)o[0]<e&&(e=o[0]),o[1]<n&&(n=o[1]),o[0]>a&&(a=o[0]),o[1]>r&&(r=o[1]);return[e,n,a-e,r-n]}return null}function Iu(t){let e=(t.planes||[]).filter(i=>i&&typeof i.name=="string"&&lr(i.depth)),n=e.find(i=>i.name==="sky")||null,a=e.filter(i=>i!==n),r=a.find(i=>i.depth===0)||null,o=a.filter(i=>i.depth>0).sort((i,l)=>i.depth-l.depth).slice(0,gs),s=a.filter(i=>i.depth<0).sort((i,l)=>l.depth-i.depth).slice(0,2);return{sky:n,play:r,back:o,front:s}}function xm(t){let{sky:e,back:n,front:a}=Iu(t),r=n.length?n:[{name:"bg1",depth:.5}],o=r.length,s=r.map((f,u)=>{let d={name:f.name,depth:o===1?.55:.12+.88*u/(o-1)};return lr(f.parallax)&&f.parallax>0&&f.parallax<1&&(d.parallax=f.parallax),d}),i=a.map((f,u)=>({name:f.name,z:u===0?.14:.06,parallax:lr(f.parallax)&&f.parallax>1?f.parallax:u===0?1.1:1.25})),l=t.light&&t.light.haze||{},c={};return Ea(l.color)&&(c.color=l.color),wo(l.to)&&(c.to=Math.min(.97,Math.max(.01,l.to))),wo(l.from)&&(c.from=Math.min(c.to??.7,Math.max(.005,l.from))),{planes:s,near:i,sky:!!e,haze:c,quiet:!0,...t.tones==="seen"?{fog:!1}:{}}}var bs=t=>{let e=t/255;return e<=.04045?e/12.92:Math.pow((e+.055)/1.055,2.4)},yo=t=>[bs(t>>16&255),bs(t>>8&255),bs(t&255)];function Mo(t,e){let n=t.material||{},a=Array.isArray(n.ramp)?n.ramp:e[n.ramp];return a&&a.length?a[Math.max(0,Math.min(a.length-1,Number.isInteger(n.body)?n.body:a.length>>1))]:Ea(t.tone)?t.tone:8421504}function ym(t,e,n,a){if(a[0]=0,a[1]=0,!!t){if(t.kind==="plane")a[1]=-Math.sin((t.pitch||0)*Math.PI/180)*.9,a[0]=-Math.sin((t.yaw||0)*Math.PI/180)*.9;else if(t.kind==="round"){let r=t.of||"sphere",o=t.bands>1?t.bands:5,s=i=>(Math.min(o-1,Math.floor(i*o))+.5)/o*2-1;r!=="cylinderX"&&(a[0]=s(e)*.9),r==="sphere"||r==="cylinderX"?a[1]=s(n)*.9:r==="dome"&&(a[1]=-(1-Math.min(1,Math.floor(n*o)/o))*.9)}}}function Ou(t,e={}){if(!t||!di(t.size))throw new Error("blockoutScene: the plan has no size (run validatePlan)");let n=e.view??[t.size[0],t.size[1]],a=Te(n),r=di(t.scene)?t.scene:t.size,o=Math.max(n[0],Math.round(r[0]/t.size[0]*n[0])),s=Math.max(n[1],Math.round(r[1]/t.size[1]*n[1])),i=Math.min(n[0],n[1]),l=e.seed??t.seed??1,{sky:c,play:f,back:u,front:d}=Iu(t);if(!f)throw new Error("blockoutScene: the plan has no play plane (a plane with depth 0)");let p=Su(xm(t)),x={[f.name]:p.layers.find(Q=>Q.finish)?.name??"surface"};for(let Q of u)x[Q.name]=Q.name.toLowerCase();u.length||(x.bg1="bg1");for(let Q of d)x[Q.name]=Q.name.toLowerCase();c&&(x.sky="sky");let F=t.palette&&t.palette.ramps||{},_=[...p.warnings],g=(t.shapes||[]).filter(Q=>Q&&x[Q.plane]&&Q.shape),S=e.figures===!1?g.filter(Q=>Q.figure!==!0):g,m=new Map;if(c&&t.tones!=="seen")for(let Q of S)wm(Q)&&m.set(Q.id,gm(Q,F));let h=t.light&&t.light.key&&lr(t.light.key.azimuth)?t.light.key.azimuth*Math.PI/180:null,M=h===null?void 0:[Math.cos(h),-Math.sin(h)],y=[0,0],E={};for(let Q of u)E[Q.name]=p.planes.find(ct=>ct.name===Q.name.toLowerCase())?.detail??1;let B=(Q,ct,ht,lt)=>{let at=lt.shape,ut=Ur(at);if(!ut)return;let pt=Ut=>Ut*ct.w,gt=Ut=>Ut*ct.h,qt=Math.round(pt(ut[0])),tt=Math.round(gt(ut[1])),Nt=Math.round(pt(ut[0]+ut[2])),O=Math.round(gt(ut[1]+ut[3])),D=Mo(lt,F),ft=lt.material||{},It=lt.form||null,_t=Math.max(1,Nt-qt),Mt=Math.max(1,O-tt);ct.brush({emis:ft.emis?Math.round(ft.emis):0,nx:0,ny:0,mat:ft.light||0});let St=It&&(It.kind==="plane"||It.kind==="round")?_m(ct,qt,tt,_t,Mt):null;if(Array.isArray(at.outline)?ct.poly(at.outline.map(Ut=>[pt(Ut[0]),gt(Ut[1])]),D):at.kind==="ellipse"?ct.ellipse((qt+Nt)/2,(tt+O)/2,_t/2,Mt/2,D):ct.rect(qt,tt,_t,Mt,D),St)for(let Ut=Math.max(0,tt);Ut<Math.min(ct.h,O);Ut++)for(let Xt=Math.max(0,qt);Xt<Math.min(ct.w,Nt);Xt++){let Qt=(Ut*ct.w+Xt)*4,te=((Ut-tt)*_t+(Xt-qt))*4;ct.aux[Qt]===0||(ct.albedo[Qt]<<16|ct.albedo[Qt+1]<<8|ct.albedo[Qt+2])!==D||St[te+3]!==0&&(St[te]<<16|St[te+1]<<8|St[te+2])===D||(ym(It,(Xt-qt+.5)/_t,(Ut-tt+.5)/Mt,y),ct.setNormal(Xt,Ut,y[0],y[1]))}},b=[],V=[...c?[c]:[],...u.slice().reverse(),f,...d];for(let Q of V){let ct=x[Q.name],ht=S.filter(lt=>lt.plane===Q.name);ht.length&&(ht.sort((lt,at)=>{let ut=Ur(lt.shape),pt=Ur(at.shape);return(pt?pt[2]*pt[3]:0)-(ut?ut[2]*ut[3]:0)}),b.push({name:`plan:${Q.name}`,paint:lt=>{let at=lt.layers[ct];if(!at){lt.warn(`blockout: no layer "${ct}" for plane "${Q.name}"`);return}let ut=lt.defs[ct],pt=Q===f||d.includes(Q),gt=[0,0,at.w,at.h];for(let qt of ht){let tt=qt.material||{},O=(qt.role==="light"||qt.role==="opening"||tt.emis>0||qt.figure===!0)&&tt.cast!=="none"?{...tt,cast:"none"}:tt;at.brush({z:ut.z,occ:pt?O.cast==="slab"?255:O.cast==="form"?Or:0:0,emis:0,nx:0,ny:0});let D=m.get(qt.id);if(D){bm(at,Ur(qt.shape),D,i,l);continue}if(e.paint)try{let ft=e.paint,It={short:i,seed:l+b.length*131+ht.indexOf(qt)},_t=ft.shapeOf(qt.shape,gt,It),Mt=ft.formOf(qt.form||{kind:"flat"},gt,{...It,shape:_t,light:M}),Tt=ft.materialOf(O.ramp!=null?O:{...O,ramp:[Mo(qt,F)]},F,{...It,detail:E[Q.name]});ft.paintSurface(at,_t,Mt,Tt,{z:ut.z,ztest:!1});continue}catch(ft){lt.warn(`blockout: shape "${qt.id}" fell back to a flat fill (${ft.message})`)}B(lt,at,ct,qt)}at.brush({z:ut.z,occ:0,emis:0,nx:0,ny:0,mat:0})}}))}let j=t.light||{},I=j.key||null,P={};if(I&&lr(I.azimuth)){let Q=ht=>Math.round(ht*1e4)/1e4,ct=Il({azimuth:I.azimuth,elevation:lr(I.elevation)?I.elevation:45,behind:!!I.behind,color:yo(Ea(I.color)?I.color:16777215).map(Q),intensity:lr(I.intensity)?I.intensity:1,unit:a});P.sun=ct.sun,ct.rim&&(P.rim=ct.rim)}if(j.fill&&wo(j.fill.near)&&wo(j.fill.far)){let Q=Ea(j.haze&&j.haze.color)?yo(j.haze.color):[1,1,1],ct=Math.max(Q[0],Q[1],Q[2],.001),ht=lt=>Q.map(at=>Math.round(bs(lt*255)*(.5+.5*(at/ct))*1e4)/1e4);P.ambient={near:ht(j.fill.near),far:ht(j.fill.far)}}let z=c?S.filter(Q=>Q.plane==="sky"):[];if(z.length){let Q=z.slice().sort((lt,at)=>(Ur(lt.shape)||[0,0])[1]-(Ur(at.shape)||[0,0])[1]),ct=m.get(Q[0].id),ht=m.get(Q[Q.length-1].id);P.sky={top:yo(ct?ct[0]:Mo(Q[0],F)),bottom:yo(ht?ht[ht.length-1]:Mo(Q[Q.length-1],F))}}let G={};for(let Q of p.layers){let ct=Array.isArray(Q.parallax)?Q.parallax:[Q.parallax,Q.parallax];G[Q.name]=[Math.round(n[0]+(o-n[0])*ct[0]),Math.round(n[1]+(s-n[1])*ct[1])]}let $=Q=>(G[Q]||[o,s])[0],U=Q=>(G[Q]||[o,s])[1],q=(Q,ct,ht,lt)=>{let at=0,ut=1/0,pt=$(x[Q.plane]),gt=U(x[Q.plane]);for(let qt of S){let tt=qt.material&&qt.material.emis,Nt=qt.plane===Q.plane&&tt>0?Ur(qt.shape):null;if(!Nt)continue;let O=Math.max(Nt[0]*pt-ct,0,ct-(Nt[0]+Nt[2])*pt),D=Math.max(Nt[1]*gt-ht,0,ht-(Nt[1]+Nt[3])*gt),ft=Math.hypot(O,D);ft<=lt&&ft<ut&&(ut=ft,at=Math.round(tt))}return at},w=(j.lamps||[]).filter(Q=>x[Q.plane]&&lr(Q.x)&&lr(Q.y)).map(Q=>{let ct=Math.round(Q.x*$(x[Q.plane])),ht=Math.round(Q.y*U(x[Q.plane])),lt=Math.max(2,Math.round((Q.radius||.15)*i)),at=q(Q,ct,ht,lt);return{x:ct,y:ht,layer:x[Q.plane],color:Ea(Q.color)?Q.color:16777215,radius:lt,...at?{emis:at}:{}}}),v=(j.mirrors||[]).filter(Q=>x[Q.plane]&&lr(Q.line)).map(Q=>({axis:Q.axis==="x"?"x":"y",line:Math.round(Q.line*(Q.axis==="x"?$(x[Q.plane]):U(x[Q.plane]))),layer:x[Q.plane]})),A=(Q,ct="")=>{let ht=ct?$(ct):o,lt=ct?U(ct):s;return[Math.round(Q[0]*ht),Math.round(Q[1]*lt),Math.max(1,Math.round(Q[2]*ht)),Math.max(1,Math.round(Q[3]*lt))]},C=new Map(S.map(Q=>[Q.id,Q])),W=(t.motion||[]).filter(Q=>C.has(Q.shape)).map(Q=>{let ct=C.get(Q.shape);return{shape:Q.shape,layer:x[ct.plane],op:Q.op,field:Q.field??null,amp:Math.max(1,Math.round((Q.amp??.006)*i)),period:Q.period??null,box:A(Ur(ct.shape)||[0,0,1,1],x[ct.plane])}}),Y=(t.regions||[]).filter(Q=>Q&&Array.isArray(Q.box)).map(Q=>({name:Q.name,shape:Q.shape??null,box:A(Q.box)})),H=g.filter(Q=>Q.figure===!0&&Ur(Q.shape)).map(Q=>({id:Q.id,layer:x[Q.plane],box:A(Ur(Q.shape),x[Q.plane])})),nt=new Set;for(let Q of t.palette&&t.palette.colors||[])Ea(Q)&&nt.add(Q);for(let Q of Object.values(F))if(Array.isArray(Q))for(let ct of Q)Ea(ct)&&nt.add(ct);for(let Q of m.values())for(let ct of Q)nt.add(ct);let T=mm-Math.max(0,e.spare??40),L=P.ambient||{near:[.1,.1,.1],far:[.1,.1,.1]},X=P.sun?P.sun.color.map(Q=>Q*(P.sun.intensity??1)*1.75):null,Z=new Map(p.planes.map(Q=>[Q.name,Q])),st=new Map,At=[],Rt=[],Bt=[],Dt=new Set,Et=[0,0,0],et=(Q,ct,ht,lt,at,ut)=>{let pt=`${ct}|${ht}|${lt}|${at?at.haze:0}|${ut}`;if(Dt.has(pt))return;Dt.add(pt);let gt=X?Lu:1,qt=lt?Lu:1;for(let tt of ct){let Nt=yo(tt);for(let O=0;O<gt;O++)for(let D=0;D<qt;D++){let ft=gt>1?(O/(gt-1))**3:0,It=qt>1?(D/(qt-1))**3:0,_t=0;for(let St=0;St<3;St++)Et[St]=Nt[St]*(ht[St]+(X?X[St]*ft:0)+(lt?lt[St]*It:0)),Et[St]>_t&&(_t=Et[St]);if(_t>Ru)for(let St=0;St<3;St++)Et[St]*=Ru/_t;if(at)for(let St=0;St<3;St++)Et[St]+=(at.color[St]-Et[St])*at.haze;let Mt=_l(Et),Tt=st.get(Mt);Tt===void 0?(st.set(Mt,At.length),At.push(Mt),Rt.push(ut),Bt.push(Q)):Rt[Tt]<ut&&(Rt[Tt]=ut,Bt[Tt]=Q)}}};for(let Q of S){let ct=Q.material||{},ht=Q.plane,lt=x[ht],at=Ur(Q.shape);if(ht==="sky"||!at||ct.light&&ct.light.unlit||ct.emis>0||d.some(Tt=>Tt.name===ht))continue;let ut=Array.isArray(ct.ramp)?ct.ramp:F[ct.ramp],pt=ut?Math.max(0,Math.min(ut.length-1,Number.isInteger(ct.body)?ct.body:ut.length>>1)):0,gt=ut&&ut.length?ut.slice(Math.max(0,pt-2),pt+3).filter(Ea):[Mo(Q,F)];if(!gt.length)continue;let qt=ht===f.name?null:Z.get(lt),tt=qt&&t.tones!=="seen"&&qt.haze>0?qt:null,Nt=(ht===f.name?1:.7)*(at[2]*at[3]<.01?.8:1),O=ht===f.name?L.near:L.far,[D,ft,It,_t]=A(at,lt),Mt=!1;for(let Tt of w){if(Tt.layer!==lt)continue;let St=Math.max(D-Tt.x,0,Tt.x-(D+It)),Ut=Math.max(ft-Tt.y,0,Tt.y-(ft+_t));St*St+Ut*Ut>=Tt.radius*Tt.radius||(Mt=!0,et(Q.id,gt,O,yo(Tt.color).map(Xt=>Xt*pm),tt,Nt))}Mt||et(Q.id,gt,O,null,tt,Nt)}let Ot=At.length,rt=new Float64Array(Ot),Lt=new Float64Array(Ot),zt=new Float64Array(Ot),vt=new Float64Array(Ot).fill(1/0);for(let Q=0;Q<Ot;Q++){let ct=$r(At[Q]);rt[Q]=ct[0],Lt[Q]=ct[1],zt[Q]=ct[2]}let Gt=Q=>{let ct=$r(Q);for(let ht=0;ht<Ot;ht++){let lt=(rt[ht]-ct[0])**2+(Lt[ht]-ct[1])**2+(zt[ht]-ct[2])**2;lt<vt[ht]&&(vt[ht]=lt)}};for(let Q of nt)Gt(Q);for(;;){let Q=-1,ct=zu*zu;for(let ht=0;ht<Ot;ht++){let lt=vt[ht]*Rt[ht]*Rt[ht];lt>ct&&(ct=lt,Q=ht)}if(Q<0)break;if(nt.size>=T){let ht=0,lt=-1;for(let at=0;at<Ot;at++)vt[at]>ht&&(ht=vt[at],lt=at);Math.sqrt(ht)>Fu&&_.push(`blockout: the palette is full (${nt.size} of ${T} colours): a lit tone of shape "${Bt[lt]}" is left ${Math.sqrt(ht).toFixed(3)} (Oklab) from its nearest entry, far enough to snap to another hue (${Fu} at most); merge ramps in the plan or lower \`spare\``);break}nt.add(At[Q]),Gt(At[Q])}let{start:wt,first:Wt}=Mm(t,n);return{stack:p,stages:b,size:[o,s],view:n,seed:l,env:P,key:I,layerOf:x,layerBox:G,lamps:w,mirrors:v,motion:W,regions:Y,figures:H,colors:[...nt],start:wt,first:Wt,warnings:_}}function Mm(t,e){let n=e??t.size,a=di(t.scene)?t.scene:t.size,r=Math.max(n[0],Math.round(a[0]/t.size[0]*n[0])),o=Math.max(n[1],Math.round(a[1]/t.size[1]*n[1])),s=di(t.start)&&wo(t.start[0])&&wo(t.start[1]),i=s?t.start:[0,1],l=Math.max(0,Math.min(r-n[0],Math.round(i[0]*r-n[0]/2))),c=Math.max(0,Math.min(o-n[1],Math.round(i[1]*o-n[1]/2)));return{size:[r,o],start:s?[Math.round(i[0]*r),Math.round(i[1]*o)]:[l+(n[0]>>1),c+(n[1]>>1)],first:[l,c,n[0],n[1]]}}function wm(t){let e=t.shape,n=t.material||{};return t.plane==="sky"&&e&&Array.isArray(e.box)&&e.kind!=="ellipse"&&!e.edge&&!(n.emis>0)&&(!t.form||t.form.kind==="flat")&&(!n.pattern||n.pattern.kind==="none")}function gm(t,e){let n=t.material||{},a=Array.isArray(n.ramp)?n.ramp:e[n.ramp],r=Mo(t,e);if(!a||a.length<2)return[r];let o=a.length,s=Math.max(0,Math.min(o-1,Number.isInteger(n.body)?n.body:o>>1)),i=$r(r),l=$r(a[Math.max(0,s-1)]),c=$r(a[Math.min(o-1,s+1)]),f=[];for(let u=0;u<Eu;u++){let d=u/(Eu-1)*2-1,p=d<0?l:c,x=Math.abs(d)*.6,F=Do(i[0]+(p[0]-i[0])*x,i[1]+(p[1]-i[1])*x,i[2]+(p[2]-i[2])*x);f[f.length-1]!==F&&f.push(F)}return f}function bm(t,e,n,a,r){let o=Math.max(0,Math.round(e[0]*t.w)),s=Math.min(t.w,Math.round((e[0]+e[2])*t.w)),i=Math.max(0,Math.round(e[1]*t.h)),l=Math.min(t.h,Math.round((e[1]+e[3])*t.h)),c=n.length;if(c<2||l-i<c*3){t.rect(o,i,s-o,l-i,n[c>>1]);return}let f=(l-i)/c,u=Math.min(f*.3,a*.02),d=2*Math.PI/(a*1.3),p=r%97*.37;for(let x=o;x<s;x++){let F=i;for(let _=0;_<c;_++){let g=Math.sin(x*d+_*1.7+p)+.5*Math.sin(x*d*2.3+_*2.9+p),S=_===c-1?l:Math.max(F,Math.min(l,Math.round(i+f*(_+1)+u*g)+(x+_&1)));S>F&&t.rect(x,F,1,S-F,n[_]),F=S}}}function _m(t,e,n,a,r){let o=new Uint8Array(a*r*4);for(let s=0;s<r;s++)for(let i=0;i<a;i++){let l=e+i,c=n+s;if(l<0||c<0||l>=t.w||c>=t.h)continue;let f=(c*t.w+l)*4,u=(s*a+i)*4;o[u]=t.albedo[f],o[u+1]=t.albedo[f+1],o[u+2]=t.albedo[f+2],o[u+3]=t.aux[f]}return o}fe();fe();function Nu(t,e,n,a){return n=Math.max(0,Math.round(n)),a=Math.max(0,Math.round(a)),{x:Math.round(t),y:Math.round(e),w:n,h:a,m:new Uint8Array(n*a),f:null}}function $a(t,e,n,a){let r=Nu(t,e,n,a);return r.m.fill(1),r}function go(t,e,n,a,r){let o=Nu(t,e,n,a);for(let s=0;s<o.h;s++)for(let i=0;i<o.w;i++){let l=r(o.x+i,o.y+s);o.m[s*o.w+i]=l>0?l>=255?255:l<1?1:l|0:0}return o}function Du(t,e,n){let a=e-t.x,r=n-t.y;return a>=0&&r>=0&&a<t.w&&r<t.h?t.m[r*t.w+a]:0}fe();Nr();fe();fe();Nr();fe();var cr={dz:0,nx:0,ny:0,emis:-1};var KM=Object.freeze({courses:Object.freeze([18,8]),boards:Object.freeze([34,5]),panels:Object.freeze([24,16]),tiles:Object.freeze([12,12]),scales:Object.freeze([10,8]),weave:Object.freeze([6,6]),clumps:Object.freeze([11,8]),streaks:Object.freeze([70,5]),cells:Object.freeze([17,28]),grain:Object.freeze([38,10])});function Cu(t,e){let n=e.wear;if(!n)return 0;let a=Te(e.unit),r=typeof n=="number"?vm:n,o=typeof n=="number"?n:n.amount??.5;if(o<=0||(e.detail??1)<.67)return 0;let s=Math.max(3,r.run??a.px(5,3)),i=Math.max(s*2,r.cluster??a.px(26)),l=(e.seed??0)+587;if(i/Math.max(t.du,t.dv)<s)return 0;let c=Tn(t.u/i,t.v/i,l);if(c<.56)return 0;let f=t.x,u=t.y;t.uy!==0&&(f=Math.floor(t.x*t.ux+t.y*t.uy),u=Math.floor(t.y*t.ux-t.x*t.uy));let d=u>>1,p=Oe(d>>1,3,l+1)*s,x=Math.floor(f+p),F=Math.floor(x/s),_=x-F*s;if(((d^F)&1)!==(Oe(F,d>>1,l+6)<.5?0:1)||Oe(F,d,l+2)>=o*Math.min(1,(c-.56)*5)*Math.min(1,t.k))return 0;let g=2+Math.floor(Oe(F,u,l+3)*(s-2)),S=Math.floor(Oe(F,u,l+4)*(s-g));return _<S||_>=S+g||(u&1)===1&&Oe(F,d,l+5)<.45?0:r.step??-1}var vm=Object.freeze({});cn();var _s=6,Ga={mat:0,ao:0};function Mr(t,e,n,a,r={}){let o=a,s=o.ramp,i=o.body??s.length>>1,l=o.pattern??null,c=o.emis??0,f=r.clip??null,u=r.part??0,d=!!o.wear,p=t.zb,x=t.occ,F=t.emis,_=t.nx,g=t.ny,S=t.ztest,m=t.matId,h=t.ao,M=r.z!==void 0&&r.z>=na,y=r.z!==void 0?M?255:hn(r.z):t.zb,E=!!(o.light&&o.light.unlit),B=E&&r.shade?r.shade:null,b=0,V=0,j=0;if(B){let w=B.light??Am,v=Math.hypot(w[0],w[1])||1;b=w[0]/v,V=w[1]/v,j=B.steps??1}Ga.mat=o.light??0,Ga.ao=0,t.brush(Ga),t.occ=(o.occ??0)&255,r.ztest!==void 0&&(t.ztest=r.ztest);let I=Bu,P=e.w,z=e.m,G=t.rejected,$=r.origin?Math.round(r.origin[0]):0,U=r.origin?Math.round(r.origin[1]):0;ca.x=$,ca.y=U;let q=0;for(let w=0;w<e.h;w++){let v=e.y+w;if(!(v<0||v>=t.h))for(let A=0;A<P;A++){let C=z[w*P+A];if(!C||u&&C!==u)continue;let W=e.x+A;if(W<0||W>=t.w||f&&!Du(f,W,v)||!n.at(W,v,I))continue;I.x=W-$,I.y=v-U,cr.dz=0,cr.nx=0,cr.ny=0,cr.emis=-1;let Y=i+(l?l(I,o):0);d&&(Y+=Cu(I,o));let H=I.nx,nt=I.ny;if(cr.nx!==0||cr.ny!==0){H+=cr.nx*I.ux+cr.ny*I.vx,nt+=cr.nx*I.uy+cr.ny*I.vy;let X=Math.hypot(H,nt);X>1&&(H/=X,nt/=X)}B&&(Y+=Math.round((H*b+nt*V)*j*1.4));let T=I.dz+cr.dz;T=T<-_s?-_s:T>_s?_s:T;let L=M?255:y+T;t.zb=L<1?1:L>254&&!M?254:L,t.emis=(cr.emis>=0?cr.emis:c)&255,t.nx=Math.round(H*127+128),t.ny=Math.round(nt*127+128),t.put(W,v,Pr(s,Y)),q++}}return ca.x=0,ca.y=0,q-=t.rejected-G,Ga.mat=m,Ga.ao=h,t.brush(Ga),Ga.mat=0,t.zb=p,t.occ=x,t.emis=F,t.nx=_,t.ny=g,t.ztest=S,q}var Am=Object.freeze([-.5,-1]);var n0=6,Hr=16,cw=new Int32Array(Hr).fill(2147483647),fw=new Int32Array(Hr),uw=new Int32Array(Hr),hw=new Float32Array(Hr),dw=new Uint8Array(Hr),mw=new Float32Array(Hr),pw=new Int8Array(Hr),xw=new Float32Array(Hr*n0),yw=new Float32Array(Hr*n0),Mw=new Float32Array(Hr*n0);var ww=new Float32Array(0),gw=new Float32Array(0),bw=new Int16Array(0),_w=new Int16Array(0),vw=Object.freeze([[.02,3.5],[.065,1.2]]);var kw=Object.freeze([.4,.75]),Aw=Object.freeze([.35,.75]);var Tw=Object.freeze([Object.freeze([.75,.15,-.55]),Object.freeze([.8,.4,-.1,-.6]),Object.freeze([.8,.5,.2,-.25,-.65]),Object.freeze([.82,.58,.32,.08,-.3,-.68])]),Sw=Object.freeze([Object.freeze([.3,.72]),Object.freeze([.2,.47,.76]),Object.freeze([.14,.34,.57,.8]),Object.freeze([.11,.27,.45,.64,.83])]);var Ew=Object.freeze([-.5,-1]);var Bu={u:0,v:0,du:1,dv:1,nx:0,ny:0,dz:0,k:1,ux:1,uy:0,vx:0,vy:1,x:0,y:0},ca={x:0,y:0},$w=Math.PI/180;var Gw=Object.freeze([-.5,-1]);function Sm(t){t.ux=1,t.uy=0,t.vx=0,t.vy=1,t.k=1,t.dz=0}function Vr(t={}){let e=t.origin?t.origin[0]:0,n=t.origin?t.origin[1]:0,a=!t.origin;return{kind:"flat",free:a,at(r,o,s){return s.u=r-e,s.v=o-n,a&&(s.u-=ca.x,s.v-=ca.y),s.du=1,s.dv=1,s.nx=0,s.ny=0,Sm(s),!0},to(r,o,s){return s[0]=e+r+(a?ca.x:0),s[1]=n+o+(a?ca.y:0),s[2]=1,!0}}}var Ww=Object.freeze([.3,.72]),Hw=Object.freeze([.2,.47,.76]),Vw=Object.freeze([.14,.34,.57,.8]),Yw=Object.freeze([.11,.27,.45,.64,.83]);var Kw=Object.freeze([.4,.75]);var Zw=Object.freeze([-.55,-.6,0,-.8,.55,-.6,-.8,-.15,.8,-.15,0,0,-.45,-.2,.2,.4]);var sg=Object.freeze([17,28]),lg=Object.freeze({});var cg=Object.freeze([-.55,-.6,0,-.8,.55,-.6,-.8,-.15,.8,-.15,0,0,-.45,-.2,.2,.4]);fe();var pg=ec();var xg=Object.freeze([4,10,19]);var yg=Object.freeze({});fe();var vg=new Float32Array(3);fe();var Sg=new Float64Array(256);var Eg=new Uint16Array(0),zg=new Uint16Array(0),Fg=new Int32Array(0),Lg=new Float32Array(0);fe();var Fm=Object.freeze([0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5]),jg=(()=>{let t=[0,2,3,1],e=new Float32Array(64);for(let n=0;n<8;n++)for(let a=0;a<8;a++)e[n*8+a]=(4*Fm[(n&3)*4+(a&3)]+t[(n>>2)*2+(a>>2)]+.5)/64;return e})();Nr();cn();fe();Nr();var tb=Object.freeze({wide:[.84,1.2],tall:[.84,1.2],lean:[-1,1],sag:[0,1],wear:[0,1],tone:[-1,1,"int"]});var eb=Object.freeze({wide:1,tall:1,lean:0,sag:0,wear:.5,tone:0});fe();Nr();var Mb=Object.freeze([.5,1]),wb=Object.freeze([.6,-.3]);fe();Vn();fe();fe();fe();ea();var Yb=Uint8Array.of(0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5);fe();var o_=Object.freeze([0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5]);fe();var f_=Object.freeze({unlit:!0});fe();var k_=Object.freeze([.45,.8]);var E_=Object.freeze({NONE:0,BACK:1,FLOOR:2,CEIL:3,LEFT:4,RIGHT:5});fe();var X_=Object.freeze([0,0]),q_=Object.freeze([.35,.75]),$_=Object.freeze([.06,.11]),G_=Object.freeze([Object.freeze([.75,.1,-.6]),Object.freeze([.8,.4,-.1,-.6]),Object.freeze([.8,.5,.15,-.4,-.7]),Object.freeze([.82,.58,.3,.05,-.4,-.7])]);fe();var h5=Object.freeze([.4,.75]),d5=Object.freeze([.35,.75]);var m5=Object.freeze([Object.freeze([.75,.25,-.55]),Object.freeze([.78,.42,.14,-.55]),Object.freeze([.8,.52,.26,-.22,-.62]),Object.freeze([.82,.58,.34,.12,-.28,-.66])]);var p5=Object.freeze([Object.freeze([.75,0,-.6]),Object.freeze([.8,.4,0,-.62]),Object.freeze([.8,.46,0,-.44,-.72]),Object.freeze([.82,.56,.28,0,-.44,-.72])]);fe();var w5=Object.freeze({unlit:!0});fe();var v5=Int8Array.of(1,-1,0,0,1,1,-1,-1),k5=Int8Array.of(0,0,1,-1,1,-1,1,-1);var{EMPTY:iv,SOLID:sv,ONEWAY:lv,LADDER:cv,SLOPE_R:fv,SLOPE_L:uv,HAZARD:hv,WATER:dv,WATER_SURFACE:mv,CRUMBLE:pv,BREAKABLE:xv}=qe;fe();var Pm=Object.freeze({BODY_W:8,BODY_H:16,END_MARGIN:4,RUN_MAX:120,RUN_ACCEL:1200,RUN_DECEL:1400,RUN_TURN:1800,RUN_REDUCE:400,AIR_MULT:.65,GRAVITY:900,HALF_GRAV_THRESHOLD:40,MAX_FALL:300,FAST_FALL_MAX:400,JUMP_SPEED:285,JUMP_CUT_MULT:.45,COYOTE_TIME:.1,INPUT_BUFFER:.1,CORNER_CORRECTION:4,LEDGE_POP:4,ONEWAY_DROP_TIME:.15,LADDER_UP:60,LADDER_DOWN:90,LADDER_SNAP:120,HARD_LANDING_PX:48,STEP_UP:1,SLIDE_ANGLE:0,SLIDE_ACCEL:700,SLIDE_MAX:240,WALL_SLIDE_MAX:0,WALL_JUMP_X:0,WALL_JUMP_Y:270,WALL_JUMP_LOCK:.14,WALL_REACH:2,WALL_COYOTE:.08,SWIM:0,SWIM_DEPTH:8,SWIM_FLOAT:.75,SWIM_RUN_MAX:60,SWIM_DRAG:.5,SWIM_ACCEL:500,SWIM_RISE:50,SWIM_SINK:70,SWIM_STROKE:120,SWIM_JUMP:240}),Ev=Object.freeze(["BODY_W","BODY_H","END_MARGIN","RUN_MAX","RUN_ACCEL","RUN_DECEL","RUN_TURN","RUN_REDUCE","GRAVITY","HALF_GRAV_THRESHOLD","MAX_FALL","FAST_FALL_MAX","JUMP_SPEED","CORNER_CORRECTION","LEDGE_POP","LADDER_UP","LADDER_DOWN","LADDER_SNAP","HARD_LANDING_PX","SLIDE_ACCEL","SLIDE_MAX","WALL_SLIDE_MAX","WALL_JUMP_X","WALL_JUMP_Y","WALL_REACH","SWIM_DEPTH","SWIM_RUN_MAX","SWIM_ACCEL","SWIM_RISE","SWIM_SINK","SWIM_STROKE","SWIM_JUMP"]);fe();fe();var Yv=Math.PI/180,Kv=Object.freeze({}),i0=6,Um=256,Zv=new Float32Array(Um*i0);var Qv=new Float32Array(1);fe();cn();Vn();fe();var a3=Math.PI*2;var o3=new Float32Array(2),i3=Object.freeze(["wind","wave","ripple","noise","pulse","disturb"]);var x3=Math.PI*2,y3=new Float32Array(2);var M3=Xn({});fe();var F3=Object.freeze({blend:"alpha",lit:!1,gain:1,z:0,air:!1,on:null,absorb:1});fe();Vn();cn();fe();var U3=Math.PI*2;Vn();cn();fe();fe();uo();var j3=Math.PI*2,X3=Object.freeze({squash:Object.freeze({f:7,z:.35}),lean:Object.freeze({f:5,z:.9}),look:Object.freeze({f:4,z:.8}),tip:Object.freeze({f:3,z:.3}),cloth:Object.freeze({f:4.5,z:.45}),pose:Object.freeze({f:6,z:1}),snap:Object.freeze({f:14,z:1}),whip:Object.freeze({f:11,z:.55}),drift:Object.freeze({f:1.2,z:1}),aim:Object.freeze({f:6,z:.5}),heavy:Object.freeze({f:2.5,z:.7})}),q3=new Float64Array(2);var mi=()=>new Float64Array([1,0,0,0,-1,0]);function vs(t,e){let n=(e.sx??1)*(e.turn??1),a=e.sy??1,r=e.shear??0,o=e.rot??0,s=Math.cos(o),i=Math.sin(o),l=n,c=n*r,f=0,u=-a;return t[0]=s*l-i*f,t[1]=s*c-i*u,t[2]=e.px,t[3]=i*l+s*f,t[4]=i*c+s*u,t[5]=e.py,t}function gr(t,e,n,a){return a[0]=t[0]*e+t[1]*n+t[2],a[1]=t[3]*e+t[4]*n+t[5],a}function ks(t,e){let n=t[0]*t[4]-t[1]*t[3];if(Math.abs(n)<1e-9)return!1;let a=1/n;return e[0]=t[4]*a,e[1]=-t[1]*a,e[3]=-t[3]*a,e[4]=t[0]*a,e[2]=-(e[0]*t[2]+e[1]*t[5]),e[5]=-(e[3]*t[2]+e[4]*t[5]),!0}function Zu(t,e,n={}){let a=t*e,r=n.maxRects??256,o=new Uint8Array(a),s=new Uint8Array(a),i=new Int32Array([t,e,-1,-1]),l=new Float64Array(32),c={rx:new Int16Array(r),ry:new Int16Array(r),rw:new Int16Array(r),rh:new Int16Array(r),key:new Uint8Array(r),n:0,nSil:0,dropped:0},f=64,u=new Int16Array(f),d=new Int16Array(f),p=new Int16Array(f),x=new Int16Array(f),F=new Int16Array(f),_=new Uint8Array(f),g=n.ox??t>>1,S=n.oy??e-2;function m(E,B,b){E<1||B<1||E>=t-1||B>=e-1||(o[B*t+E]=b,E<i[0]&&(i[0]=E),E>i[2]&&(i[2]=E),B<i[1]&&(i[1]=B),B>i[3]&&(i[3]=B))}function h(E,B,b,V,j){let I=c.n;if(I>=r){c.dropped++;return}c.rx[I]=E-g,c.ry[I]=B-S,c.rw[I]=b,c.rh[I]=V,c.key[I]=j,c.n=I+1}function M(E,B,b,V){let j=0,I=i[0],P=i[2];for(let z=i[1];z<=i[3]+1;z++){let G=0;if(z<=i[3]){let U=z*t,q=I;for(;q<=P;){let w=E[U+q];if(w<B||w>b){q++;continue}let v=q;for(q++;q<=P;){let A=E[U+q];if(A<B||A>b)break;q++}G<f&&(x[G]=v,F[G]=q,_[G]=0,G++)}}let $=0;for(let U=0;U<j;U++){let q=!1;for(let w=0;w<G;w++)if(!_[w]&&x[w]===u[U]&&F[w]===d[U]){_[w]=1,q=!0;break}q?(u[$]=u[U],d[$]=d[U],p[$]=p[U],$++):h(u[U],p[U],d[U]-u[U],z-p[U],V)}j=$;for(let U=0;U<G;U++)!_[U]&&j<f&&(u[j]=x[U],d[j]=F[U],p[j]=z,j++)}}let y={w:t,h:e,ox:g,oy:S,part:o,tone:s,bb:i,list:c,reduced:!1,clear(){if(i[2]>=i[0])for(let E=i[1];E<=i[3];E++){let B=E*t;o.fill(0,B+i[0],B+i[2]+1),s.fill(0,B+i[0],B+i[2]+1)}i[0]=t,i[1]=e,i[2]=-1,i[3]=-1,c.n=0,c.nSil=0,c.dropped=0},put:m,capsule(E,B,b,V,j,I,P){let z=j>I?j:I,G=Math.floor((E<b?E:b)-z),$=Math.ceil((E>b?E:b)+z),U=Math.floor((B<V?B:V)-z),q=Math.ceil((B>V?B:V)+z),w=b-E,v=V-B,A=w*w+v*v;for(let C=U;C<=q;C++)for(let W=G;W<=$;W++){let Y=W+.5-E,H=C+.5-B,nt=A>1e-6?(Y*w+H*v)/A:0;nt=nt<0?0:nt>1?1:nt;let T=Y-w*nt,L=H-v*nt,X=j+(I-j)*nt;T*T+L*L<=X*X&&m(W,C,P)}},polyFill(E,B,b,V){let j=1/0,I=-1/0;for(let G=0;G<b;G++)B[G]<j&&(j=B[G]),B[G]>I&&(I=B[G]);let P=Math.ceil(j-.5),z=Math.ceil(I-.5)-1;P<1&&(P=1),z>e-2&&(z=e-2);for(let G=P;G<=z;G++){let $=G+.5,U=0;for(let q=0,w=b-1;q<b;w=q++){let v=B[w],A=B[q];v<=$!=A<=$&&U<32&&(l[U++]=E[w]+($-v)*(E[q]-E[w])/(A-v))}for(let q=1;q<U;q++){let w=l[q],v=q-1;for(;v>=0&&l[v]>w;)l[v+1]=l[v],v--;l[v+1]=w}for(let q=0;q+1<U;q+=2){let w=Math.ceil(l[q]-.5),v=Math.ceil(l[q+1]-.5)-1;for(let A=w;A<=v;A++)m(A,G,V)}}},line(E,B,b,V,j,I=!0){let P=Math.floor(E),z=Math.floor(B),G=Math.floor(b),$=Math.floor(V),U=Math.abs(G-P),q=-Math.abs($-z),w=P<G?1:-1,v=z<$?1:-1,A=U+q;for(let C=0;C<t+e&&((!I||P>0&&z>0&&P<t-1&&z<e-1&&o[z*t+P]===0)&&m(P,z,j),!(P===G&&z===$));C++){let W=2*A;W>=q&&(A+=q,P+=w),W<=U&&(A+=U,z+=v)}},classify(E){if(i[2]<i[0])return;let B=E.limbMax??0,b=E.outline,V=E.mid,j=E.rim??-1;for(let I=i[1];I<=i[3];I++){let P=I*t;for(let z=i[0];z<=i[2];z++){let G=P+z,$=o[G];if($===0)continue;if($<=B){s[G]=E.limbTone?E.limbTone($):b;continue}if(o[G-1]<=B||o[G+1]<=B||o[G-t]<=B||o[G+t]<=B){s[G]=b;continue}let U=j>=0&&G-2*t>=0&&o[G-2*t]<=B,q=E.tone?E.tone(z,I,$,U):-1;q<0&&(q=U?j:V),s[G]=q}}},emit(E,B){c.n=0,c.dropped=0,M(s,1,255,E),c.nSil=c.n;for(let b=0;b<B.length;b++)B[b]!==E&&M(s,B[b],B[b],B[b]);return c.n},emitBudget(E,B,b,V,j=8){if(y.reduced){let I=y.emit(E,B);if(I<=V-j)return y.reduced=!1,I}else{let I=y.emit(E,B);if(I<=V)return I;y.reduced=!0}return y.emit(E,b)}};return y}function Qu(t,e,n,a,r,o=0,s=e.n){for(let i=o;i<s;i++)t.rect(n+e.rx[i],a+e.ry[i],e.rw[i],e.rh[i],r[e.key[i]])}Vn();cn();var ck=Object.freeze({steady:{base:1,breath:.006,breathS:5.2,share:0,wave:"none",hz:0,amp:0,reach:1,duty:1},flame:{base:1,breath:.006,breathS:5.2,share:.3,wave:"step",hz:6,amp:.1,reach:.45,duty:1},gutter:{base:.4,breath:0,breathS:5.2,share:.6,wave:"drop",hz:5,amp:.5,reach:.7,duty:.6},pulse:{base:.4,breath:0,breathS:5.2,share:.6,wave:"sine",hz:1/2.4,amp:0,reach:1,duty:1},neon:{base:.65,breath:0,breathS:5.2,share:.35,wave:"drop",hz:12,amp:.25,reach:1,duty:.94},strobe:{base:0,breath:0,breathS:5.2,share:1,wave:"square",hz:2,amp:0,reach:1,duty:.5}});var fk=Object.freeze({intensity:.4,radius:.6,spill:.5,spillGain:.45,gi:.5,glass:.65,warm:.5,cap:.3}),uk=Object.freeze({bracket:{w:5,h:7,arm:5,post:0},post:{w:5,h:7,arm:0,post:22},lantern:{w:6,h:8,arm:0,post:0}});var hk=Math.PI*2;var Tk=Math.PI*2;Vn();cn();fe();var Ik=Math.PI*2,zn=t=>new Int8Array(t),c0=[-2,-1,4,0,-2,0,4,0,2,-1,1,0,3,-1,1,2,-3,0,1,0],f0=[-1,-1,2,0,-1,0,2,0],pi=[-1,-1,3,0,-2,0,5,0,-1,1,3,0,1,-1,1,2],Ok={birds:{rest:zn([1,-6,2,0,1,-5,2,0,3,-5,1,2,0,-4,3,0,-1,-3,4,0,-1,-3,2,1,-2,-2,3,0,0,-1,1,1]),alt:zn([-1,-4,3,0,-2,-3,5,0,-1,-2,2,0,2,-2,1,0,3,-1,1,2,0,-1,1,1]),fly:[zn([...c0,-1,-3,2,1,-1,-2,2,1]),zn([...c0,-3,-1,5,1]),zn([...c0,-1,1,2,1,-1,2,2,1])]},bats:{rest:zn([0,0,1,1,-1,1,3,1,-1,2,3,0,-1,3,3,0,0,4,1,0,-1,5,1,0,1,5,1,0]),alt:zn([0,0,1,1,-2,1,5,1,-1,2,3,0,-1,3,3,0,0,4,1,0,-1,5,1,0,1,5,1,0]),fly:[zn([...f0,-3,-2,2,1,1,-2,2,1,-4,-3,2,1,2,-3,2,1]),zn([...f0,-5,-1,4,1,1,-1,4,1]),zn([...f0,-3,1,2,1,1,1,2,1,-4,2,2,1,2,2,2,1])]},fish:{rest:zn([...pi,-4,-1,1,1,-3,0,1,1,-4,1,1,1]),alt:zn([...pi,-3,0,2,1]),fly:[zn([...pi,-4,-1,1,1,-3,0,1,1]),zn([...pi,-4,0,2,1]),zn([...pi,-3,0,1,1,-4,1,1,1])]},insects:{rest:zn([0,0,1,0]),alt:zn([0,0,1,0,-1,-1,1,1,1,-1,1,1]),fly:[zn([0,0,1,0,-1,-1,1,1,1,-1,1,1]),zn([0,0,1,0,-1,0,1,1,1,0,1,1]),zn([0,0,1,0,0,-1,1,1])]}};fe();var Bk=Math.PI*2;var jk=Object.freeze({blend:"add",lit:!1,gain:1,z:0,air:!0,on:null,absorb:1}),Xk=Object.freeze({blend:"alpha",lit:!1,gain:1,z:0,air:!1,on:null,absorb:1});Vn();cn();fe();Nr();cn();fe();var Vk=Math.PI*2;var Yk=Math.PI/180,Kk=new Float32Array(2),Zk={n:0,m:new Uint8Array(0),d:new Uint8Array(0),use:new Uint8Array(0),on:0,src:new Int32Array(0),u:new Float32Array(0),v:new Float32Array(0),om:new Uint8Array(0),od:new Uint8Array(0)};var iA=Math.PI*2;var sA=new Float64Array(8);fe();Vn();cn();fe();fe();Vn();cn();var u0=[16777215,14211288,10132122],th=[11579568,7368816],_o=[15263976,12632256],MA=Math.PI*2,wA=Math.PI/180,eh=Object.freeze({smoke:{rate:10,angle:-90,spread:25,speed:[14,30],life:[.8,1.6],gravity:-12,drag:.8,wind:2.5,size:[2,5],colors:[9211020,6974058],alpha:[0,.45,.25,0]},steam:{rate:8,angle:-90,spread:30,speed:[10,24],life:[.6,1.2],gravity:-18,drag:1.2,wind:2,size:[2,4],colors:_o,alpha:[0,.35,.15,0]},fire:{rate:26,angle:-90,spread:30,speed:[16,40],life:[.25,.55],gravity:-40,drag:1.5,wind:.8,size:[2.4,1],colors:u0,alpha:[1,.9,0],emissive:[1,.5],blend:"add",area:[4,2]},embers:{rate:5,angle:-90,spread:50,speed:[10,34],life:[1,2.2],gravity:-14,drag:.6,wind:1.6,wander:26,size:[1.4,1],colors:u0,alpha:[1,.9,0],emissive:[1,.3],blend:"add",dieInWater:!0},sparks:{burst:6,angle:-90,spread:120,speed:[60,160],life:[.25,.6],gravity:420,drag:1,size:[1.4,1],colors:u0,alpha:[1,.9,.2],emissive:[1,.4],blend:"add",collide:"bounce",bounce:.45,friction:.3,dieInWater:!0,report:!0},rain:{rate:120,angle:98,spread:3,speed:[280,330],life:[1.2,1.5],size:[1,1],colors:[13158600],alpha:[.5,.5],collide:"die",dieInWater:!0,report:!0,area:[700,8]},snow:{rate:14,angle:90,spread:30,speed:[18,34],life:[9,13],wind:1.2,wander:18,size:[2,2],colors:_o,alpha:[0,.9,.9,.9],collide:"die",dieInWater:!0,report:!0,area:[700,8]},leaves:{rate:2,angle:100,spread:50,speed:[14,30],life:[6,10],gravity:10,drag:.6,wind:2.2,wander:44,size:[2,2],colors:th,alpha:[1,1,1,0],collide:"stick",blend:"solid",area:[700,8]},petals:{rate:3,angle:100,spread:60,speed:[8,20],life:[7,11],gravity:6,drag:.8,wind:2.6,wander:36,size:[2,2],colors:_o,alpha:[1,1,1,0],collide:"stick",blend:"solid",area:[700,8]},dust:{burst:8,angle:-90,spread:170,speed:[20,60],life:[.25,.5],gravity:80,drag:5,wind:1,size:[2.4,1],colors:th,alpha:[.85,0]},motes:{rate:6,spread:360,speed:[1,6],life:[3,7],wander:14,wind:.8,size:[1,1],colors:[14737632],alpha:[0,.8,.8,0],emissive:[.6,.6],blend:"add",area:[64,64]},spores:{rate:3,angle:-90,spread:80,speed:[3,10],life:[4,8],gravity:-3,wander:22,wind:1.2,size:[2,2],colors:_o,alpha:[0,.7,.7,0],emissive:[.4,.4],blend:"add",area:[48,8]},drip:{rate:.7,angle:90,spread:0,speed:[4,10],life:[1.5,2.5],gravity:520,size:[2,2],colors:[13684944],alpha:[.9,.9],collide:"die",dieInWater:!0,report:!0},splash:{burst:3,angle:-90,spread:110,speed:[24,70],life:[.18,.4],gravity:380,drag:1,size:[1.6,1],colors:_o,alpha:[.8,.6,0]},spray:{rate:30,burst:4,angle:-90,spread:70,speed:[30,90],life:[.3,.7],gravity:260,drag:1.2,wind:1,size:[2,1],colors:_o,alpha:[.7,.4,0]},bubbles:{rate:4,angle:-90,spread:20,speed:[10,22],life:[1,2.4],gravity:-20,drag:1.5,wander:30,size:[1.6,2.6],colors:[15263976],alpha:[0,.6,.6,0]},ash:{rate:8,angle:95,spread:40,speed:[8,20],life:[5,9],gravity:4,drag:.5,wind:2,wander:20,size:[2,2],colors:[10132122,6974058],alpha:[0,.7,.7,0],collide:"die",area:[700,8]}});for(let t of Object.keys(eh))Object.freeze(eh[t]);var gA=Object.freeze(["speed","gravity","wander","area"]);var Gm=128,bA=new Float32Array(Gm*i0),_A=Object.freeze({blend:"alpha",lit:!1,gain:1,z:0,air:!1,on:null,absorb:1});var Wm={smoke:{life:3.2,len:54,sizes:[2,3,5,6],lean:22,wob:3,grow:.62,colors:[11579568,9211020,6974058]},steam:{life:1.6,len:34,sizes:[2,3,4],lean:14,wob:2,grow:.5,colors:[16777215,15263976,12632256]}},vA=Object.freeze(Object.keys(Wm));var RA=Math.PI*2;fe();fe();Vn();var KA=Object.freeze({crest:{len:[3,12],drift:.25,period:[2.4,5]},tuft:{len:[2,7],drift:.12,period:[3,6]},streak:{len:[5,34],drift:.5,period:[0,0]}}),ZA=new Float32Array(2);var QA=Math.PI*2;cn();fe();var Hm=Object.freeze({EMPTY:0,SOLID:1,SAND:2,WATER:3,SMOKE:4,FIRE:5});var{EMPTY:h0,SOLID:o4,SAND:i4,WATER:Vm,SMOKE:nh,FIRE:s4}=Hm;var l4=1<<h0|1<<Vm|1<<nh,c4=1<<h0|1<<nh,f4=1<<h0;function rh(){return{jx:0,jy:0,ex:0,ey:0,a0:0,a1:0,stretch:0}}function d0(t,e,n,a,r,o,s,i=1,l=.999){let c=a-e,f=r-n,u=Math.sqrt(c*c+f*f),d=o+s;t.stretch=d>0?u/d:0,u<1e-6&&(c=0,f=1,u=1e-6);let p=Math.abs(o-s)+1e-4,x=d*l,F=u<p?p:u>x?x:u,_=c/u,g=f/u,S=(o*o-s*s+F*F)/(2*F),m=o*o-S*S,h=m>0?Math.sqrt(m):0,M=i>=0?1:-1;return t.jx=e+_*S+g*h*M,t.jy=n+g*S-_*h*M,t.ex=e+_*F,t.ey=n+g*F,t.a0=Math.atan2(t.jy-n,t.jx-e),t.a1=Math.atan2(t.ey-t.jy,t.ex-t.jx),t}fe();var m4=new Float32Array(2);fe();var vo=Object.freeze({biped:Object.freeze([0,.5]),hop:Object.freeze([0,0]),walk:Object.freeze([0,.5,.75,.25]),trot:Object.freeze([0,.5,.5,0]),gallop:Object.freeze([0,.1,.6,.5]),bound:Object.freeze([0,0,.5,.5]),tripod:Object.freeze([0,.5,.5,0,0,.5]),ripple:Object.freeze([0,.5,1/3,5/6,2/3,1/6]),tetrapod:Object.freeze([0,.5,.5,0,0,.5,.5,0])});function xi(){return{x:0,y:0,planted:!0,swing:0,stanceT:0}}function m0(t,e,n){let a=t+e[n%e.length];return a-Math.floor(a)}function yi(t,e,n,a,r,o=0){if(e-=Math.floor(e),e<n){let s=e/n;t.x=a*(1-2*s),t.y=0,t.planted=!0,t.swing=0,t.stanceT=s}else{let s=(e-n)/(1-n),i=s*s*(3-2*s);t.x=a*(2*i-1),t.y=-r*(Math.sin(Math.PI*s)+o*Math.sin(Math.PI*Math.min(1,s*1.6))*(1-s)),t.planted=!1,t.swing=s,t.stanceT=0}return t}function ah(t,e,n=.08){return e*Math.cos(4*Math.PI*(t-n))}fe();var g4=Math.PI*2;var p0=48,b4=new Float64Array(p0+1),_4=new Float64Array(p0+1),v4=new Float64Array(p0+1);var Kn=32;function x0(t){let[e,n]=t.size,a=Object.keys(t.parts);if(a.length<1||a.length>Kn-1)throw new Error(`createFigure: 1\u2013${Kn-1} parts`);let r=t.root?t.root[0]:e>>1,o=t.root?t.root[1]:n-4,s=Zu(e,n,{ox:r,oy:o,maxRects:t.maxRects??Math.max(512,e*n>>3)}),i=mi(),l=mi(),c=mi(),f=mi(),u=t.light?t.light[0]:-.6,d=t.light?t.light[1]:-.8;{let O=Math.hypot(u,d)||1;u/=O,d/=O}let p=!1,x=t.march??24,F=[0,t.outline],_=new Uint8Array(Kn),g=new Uint8Array(Kn),S=new Uint8Array(Kn),m=new Uint8Array(Kn),h=new Uint8Array(Kn),M=new Uint8Array(Kn),y=new Uint8Array(Kn),E=new Uint8Array(Kn),B=new Array(Kn).fill(null),b=Object.create(null);if(a.forEach((O,D)=>{let ft=D+1,It=t.parts[O],_t=It.ramp.length;if(_t<1||_t>12)throw new Error(`createFigure: part ${O} needs 1\u201312 ramp colours`);if(b[O]=ft,_[ft]=F.length,g[ft]=_t,S[ft]=Math.min(_t-1,It.base??(_t<=4?1:2)),m[ft]=It.dim??0,h[ft]=It.flat?1:0,M[ft]=It.seam===!1?0:1,E[ft]=It.finish==="metal"?1:It.finish==="gloss"?2:0,B[ft]=It.pattern??null,y[ft]=ft,It.join!==void 0){let Mt=b[It.join];if(Mt===void 0)throw new Error(`createFigure: part ${O} joins '${It.join}', which is not declared before it`);y[ft]=y[Mt]}for(let Mt=0;Mt<_t;Mt++)F.push(It.ramp[Mt])}),F.length>255)throw new Error("createFigure: more than 254 colours");let V=new Uint8Array(F.length-1);for(let O=1;O<F.length;O++)V[O-1]=O;let j=new Float64Array(2),I=new Float64Array(2),P=new Float64Array(Kn),z=new Float64Array(Kn),G=rh(),$={ju:0,jv:0,eu:0,ev:0},U={px:r,py:o,sx:1,sy:1,shear:0,rot:0,turn:1},q=[-1,0,1,-1,1,-1,0,1],w=[-1,-1,-1,0,0,1,1,1],v=new Int8Array(x+1),A=new Int8Array(x+1),C=()=>{for(let O=0;O<=x;O++)v[O]=Math.round(u*O),A[O]=Math.round(d*O)};C();let W=new Float64Array(5),Y=new Uint8Array(Kn),H=new Uint8Array(e*n),nt=new Uint8Array(e*n),T=(O,D)=>{if(W[Z]>0||W[L]===0||D<4)return;(U.turn<0?-U.turn:U.turn)<.34&&(Y[O]=1)},L=0,X=1,Z=2,st=3,At=4,Rt=255,Bt=64,Dt=20,Et=new Uint8Array(e*n),et=new Float64Array(Bt*Dt),Ot=new Uint8Array(Bt),rt=new Float64Array(3),Lt=new Float64Array(6),zt=new Float64Array(6),vt=0;function Gt(O){let D=rt[0];if(D===0)return 0;let ft=U.turn,It=ft<0?-ft:ft,_t=U.px;U.px=W[X]+D*W[At],It<Wt&&(U.turn=ft<0?-Wt:Wt),vs(Lt,U),ks(Lt,zt),U.turn=ft,U.px=_t;let Mt=0;for(let St=vt;St>=1&&Mt===0;St--){let Ut=St*Dt;Ot[St]===O&&et[Ut]===zt[0]&&et[Ut+1]===zt[1]&&et[Ut+2]===zt[2]&&et[Ut+3]===zt[3]&&et[Ut+4]===zt[4]&&et[Ut+5]===zt[5]&&(Mt=St)}if(Mt===0){if(vt>=Bt-1)return 0;Mt=++vt,Ot[Mt]=O;let St=Mt*Dt;for(let Xt=0;Xt<6;Xt++)et[St+Xt]=zt[Xt];et[St+8]=rt[1],et[St+9]=rt[2],et[St+10]=It,et[St+11]=W[st],et[St+12]=W[Z],et[St+13]=D;let Ut=It<Wt?It/Wt:1;return et[St+14]=Lt[2],et[St+15]=Lt[5],et[St+16]=Lt[0]*Ut,et[St+17]=Lt[3]*Ut,Mt}let Tt=Mt*Dt;return rt[1]<et[Tt+8]&&(et[Tt+8]=rt[1]),rt[2]>et[Tt+9]&&(et[Tt+9]=rt[2]),W[Z]>et[Tt+12]&&(et[Tt+12]=W[Z]),Mt}function wt(O,D,ft,It,_t,Mt){let Tt=O<1?1:O,St=ft>e-2?e-2:ft,Ut=D<1?1:D,Xt=It>n-2?n-2:It,Qt=s.part;for(let te=Ut;te<=Xt;te++){let se=te*e;for(let ne=Tt;ne<=St;ne++)Qt[se+ne]===Rt&&(Qt[se+ne]=_t,Et[se+ne]=Mt)}}W[X]=r+.5;let Wt=.02,Q=()=>{if(W[Z]<=0)return 1;let O=U.turn<0?-U.turn:U.turn,D=O>Wt?O:Wt;return Math.sqrt(O*O+W[Z]*W[Z]*W[st]*W[st])/D};function ct(){let O=U.turn,D=O<0?-O:O;W[At]=-(O<0?-1:1)*W[st],U.px=W[X]+W[L]*W[At],D<Wt&&(U.turn=O<0?-Wt:Wt),vs(i,U),ks(i,l),U.turn=O}let ht={part:Object.freeze(b),colors:F,G:s,M:i,Mi:l,facing:1,turn:1,rot:0,front:0,joint:$,info:{key0:_,steps:g,flat:h,dim:m,base:S},squeezed:Y,rig:null,begin(O){U.sx=O?.sx??1,U.sy=O?.sy??1,U.shear=O?.shear??0,U.rot=O?.rot??0;let D=O?.yaw;if(D!==void 0&&D===D){let ft=Math.cos(D),It=Math.sin(D);U.turn=Math.abs(ft)<1e-9?0:ft,W[st]=Math.abs(It)<1e-9?0:It}else{U.turn=O?.turn??1;let ft=U.turn<0?-U.turn:U.turn;W[st]=ft<1?Math.sqrt(1-ft*ft):0}ht.facing=U.turn<0?-1:1,ht.turn=U.turn,ht.rot=U.rot,ht.front=W[st],U.px=r+.5+(O?.dx??0),U.py=o+1+(O?.dy??0),W[L]=0,W[X]=U.px,W[Z]=0,ct(),s.clear(),Y.fill(0),vt&&(Et.fill(0),vt=0)},reframe(O){if(O.sx!==void 0&&(U.sx=O.sx),O.sy!==void 0&&(U.sy=O.sy),O.shear!==void 0&&(U.shear=O.shear),O.rot!==void 0&&(U.rot=O.rot),O.yaw!==void 0&&O.yaw===O.yaw){let D=Math.cos(O.yaw),ft=Math.sin(O.yaw);U.turn=Math.abs(D)<1e-9?0:D,W[st]=Math.abs(ft)<1e-9?0:ft}else if(O.turn!==void 0){U.turn=O.turn;let D=U.turn<0?-U.turn:U.turn,ft=D<1?Math.sqrt(1-D*D):0;W[st]=W[st]<0?-ft:ft}ht.turn=U.turn,ht.rot=U.rot,ht.front=W[st],ct()},z(O){W[L]=O,ct()},solid(O){W[Z]=O<0?0:O>4?4:O},light(O,D){let ft=Math.sqrt(O*O+D*D);if(!(ft>1e-6))return;let It=O/ft,_t=D/ft;It===u&&_t===d||(u=It,d=_t,C())},depth(O,D){let ft=U.turn<0?-U.turn:U.turn;return O*W[st]+D*ft},bounds(O,D,ft){return gt[2]<gt[0]?(ft[0]=O,ft[1]=D,ft[2]=0,ft[3]=0,ft):(ft[0]=O+gt[0]-r,ft[1]=D+gt[1]-o,ft[2]=gt[2]-gt[0]+1,ft[3]=gt[3]-gt[1]+1,ft)},capsule(O,D,ft,It,_t,Mt,Tt){if(gr(i,O,D,j),gr(i,ft,It,I),B[Tt]===null||W[L]===0&&vt===0){s.capsule(j[0],j[1],I[0],I[1],_t,Mt,Tt);return}let St=_t>Mt?_t:Mt;rt[0]=W[L],rt[1]=(O<ft?O:ft)-St,rt[2]=(O>ft?O:ft)+St;let Ut=Gt(Tt);s.capsule(j[0],j[1],I[0],I[1],_t,Mt,Rt),wt(Math.floor((j[0]<I[0]?j[0]:I[0])-St),Math.floor((j[1]<I[1]?j[1]:I[1])-St),Math.ceil((j[0]>I[0]?j[0]:I[0])+St),Math.ceil((j[1]>I[1]?j[1]:I[1])+St),Tt,Ut)},ellipse(O,D,ft,It,_t,Mt=0){let Tt=Q(),St=1/Tt;T(_t,2*ft);let Ut=-1;B[_t]!==null&&(W[L]!==0||vt>0)&&(rt[0]=W[L],rt[1]=O-ft,rt[2]=O+ft,Ut=Gt(_t));let Xt=Math.cos(Mt),Qt=Math.sin(Mt),te=1/0,se=1/0,ne=-1/0,Vt=-1/0;for(let de=0;de<4;de++){let Pe=de<2?de?-ft:ft:0,Le=de<2?0:de===2?It:-It;gr(i,O+(Pe*Xt-Le*Qt)*Tt,D+Pe*Qt+Le*Xt,j);let Ht=Math.max(ft,It);j[0]-Ht<te&&(te=j[0]-Ht),j[0]+Ht>ne&&(ne=j[0]+Ht),j[1]-Ht<se&&(se=j[1]-Ht),j[1]+Ht>Vt&&(Vt=j[1]+Ht)}let ye=Math.max(1,Math.floor(te)),we=Math.min(e-2,Math.ceil(ne)),be=Math.max(1,Math.floor(se)),Se=Math.min(n-2,Math.ceil(Vt)),$e=1/Math.max(.25,ft),ve=1/Math.max(.25,It);for(let de=be;de<=Se;de++)for(let Pe=ye;Pe<=we;Pe++){gr(l,Pe+.5,de+.5,j);let Le=(j[0]-O)*St,Ht=j[1]-D,Fe=(Le*Xt+Ht*Qt)*$e,J=(-Le*Qt+Ht*Xt)*ve;Fe*Fe+J*J<=1&&(s.put(Pe,de,_t),Ut>=0&&(Et[de*e+Pe]=Ut))}},poly(O,D,ft,It){let _t=ft<Kn?ft:Kn,Mt=Q(),Tt=0;if(Mt!==1){for(let Vt=0;Vt<_t;Vt++)Tt+=O[Vt];Tt/=_t}else if(W[L]!==0&&W[Z]<=0){let Vt=1/0,ye=-1/0;for(let we=0;we<_t;we++)O[we]<Vt&&(Vt=O[we]),O[we]>ye&&(ye=O[we]);T(It,ye-Vt)}for(let Vt=0;Vt<_t;Vt++)gr(i,Tt+(O[Vt]-Tt)*Mt,D[Vt],j),P[Vt]=j[0],z[Vt]=j[1];if(B[It]===null||W[L]===0&&vt===0){s.polyFill(P,z,_t,It);return}let St=1/0,Ut=-1/0,Xt=1/0,Qt=-1/0,te=1/0,se=-1/0;for(let Vt=0;Vt<_t;Vt++)O[Vt]<St&&(St=O[Vt]),O[Vt]>Ut&&(Ut=O[Vt]),P[Vt]<Xt&&(Xt=P[Vt]),P[Vt]>Qt&&(Qt=P[Vt]),z[Vt]<te&&(te=z[Vt]),z[Vt]>se&&(se=z[Vt]);rt[0]=W[L],rt[1]=St,rt[2]=Ut;let ne=Gt(It);s.polyFill(P,z,_t,Rt),wt(Math.floor(Xt)-1,Math.floor(te)-1,Math.ceil(Qt)+1,Math.ceil(se)+1,It,ne)},line(O,D,ft,It,_t,Mt=!1){if(gr(i,O,D,j),gr(i,ft,It,I),B[_t]===null||W[L]===0&&vt===0){s.line(j[0],j[1],I[0],I[1],_t,Mt);return}rt[0]=W[L],rt[1]=O<ft?O:ft,rt[2]=O>ft?O:ft;let Tt=Gt(_t);s.line(j[0],j[1],I[0],I[1],Rt,Mt),wt(Math.floor(j[0]<I[0]?j[0]:I[0]),Math.floor(j[1]<I[1]?j[1]:I[1]),Math.floor(j[0]>I[0]?j[0]:I[0]),Math.floor(j[1]>I[1]?j[1]:I[1]),_t,Tt)},limb(O,D,ft,It,_t,Mt,Tt,St,Ut,Xt,Qt){d0(G,O,-D,ft,-It,_t,Mt,Tt),$.ju=G.jx,$.jv=-G.jy,$.eu=G.ex,$.ev=-G.ey,ht.capsule(O,D,$.ju,$.jv,St,Ut,Qt),ht.capsule($.ju,$.jv,$.eu,$.ev,Ut,Xt,Qt)},capsuleZ(O,D,ft,It,_t,Mt,Tt,St,Ut){gr(i,O,D,j),gr(i,It,_t,I);let Xt=j[0]+(ft-W[L])*W[At],Qt=I[0]+(Mt-W[L])*W[At],te=(ft+Mt)*.5;if(B[Ut]===null||te===0&&vt===0){s.capsule(Xt,j[1],Qt,I[1],Tt,St,Ut);return}let se=Tt>St?Tt:St;rt[0]=te,rt[1]=(O<It?O:It)-se,rt[2]=(O>It?O:It)+se;let ne=Gt(Ut);s.capsule(Xt,j[1],Qt,I[1],Tt,St,Rt),wt(Math.floor((Xt<Qt?Xt:Qt)-se),Math.floor((j[1]<I[1]?j[1]:I[1])-se),Math.ceil((Xt>Qt?Xt:Qt)+se),Math.ceil((j[1]>I[1]?j[1]:I[1])+se),Ut,ne)},limbZ(O,D,ft,It,_t,Mt,Tt,St,Ut,Xt,Qt,te,se){let ne=Mt-ft,Vt=Tt+St,ye=Math.sqrt(Math.max(.09,1-ne*ne/(Vt*Vt)));d0(G,O,-D,It,-_t,Tt*ye,St*ye,Ut),$.ju=G.jx,$.jv=-G.jy,$.eu=G.ex,$.ev=-G.ey;let we=ft+ne*.6;ht.capsuleZ(O,D,ft,$.ju,$.jv,we,Xt,Qt,se),ht.capsuleZ($.ju,$.jv,we,$.eu,$.ev,Mt,Qt,te,se)},toRest(O,D,ft){return gr(l,O+r,D+o,ft)},at(O,D,ft){return gr(i,O,D,ft),ft[0]-=r,ft[1]-=o,ft},finish(){p=t.selout??(gt[2]>=gt[0]&&gt[3]-gt[1]+1>=32);let O=U.turn,D=O<0?-O:O,ft=U.px;U.turn=(O<0?-1:1)*(D>.7?D:.7),U.px=W[X],vs(f,U),ks(f,c),U.turn=O,U.px=ft;for(let It=1;It<=vt;It++){let _t=It*Dt,Mt=et[_t+10],Tt=et[_t+11],St=et[_t+12],Ut=St>0?Math.sqrt(Mt*Mt+St*St*Tt*Tt):Mt,Xt=Ut>.7?Ut:.7,Qt=et[_t+13]<0&&Mt<.7?2*Mt/.7-1:1,te=(et[_t+8]+et[_t+9])*.5;et[_t+6]=te,et[_t+7]=(Mt>Wt?Mt:Wt)/Xt*Qt,et[_t+18]=et[_t+14]+et[_t+16]*te,et[_t+19]=et[_t+15]+et[_t+17]*te}return Nt(),s.emit(1,V)},draw(O,D,ft){Qu(O,s.list,D,ft,F)},stats(O){let D=O??{w:0,h:0,colors:0,tones:0,rects:0,dropped:0};if(lt.fill(0),gt[2]>=gt[0])for(let Mt=gt[1];Mt<=gt[3];Mt++)for(let Tt=gt[0];Tt<=gt[2];Tt++)lt[s.tone[Mt*e+Tt]]=1;let ft=0,It=0;for(let Mt=1;Mt<F.length;Mt++)lt[Mt]&&(at[ft++]=F[Mt]);at.subarray(0,ft).sort();let _t=ft?1:0;for(let Mt=1;Mt<ft;Mt++)at[Mt]!==at[Mt-1]&&_t++;ft=_t;for(let Mt=1;Mt<=a.length;Mt++){let Tt=0;for(let St=_[Mt];St<_[Mt]+g[Mt];St++)Tt+=lt[St];Tt>It&&(It=Tt)}return D.w=gt[2]<gt[0]?0:gt[2]-gt[0]+1,D.h=gt[2]<gt[0]?0:gt[3]-gt[1]+1,D.colors=ft,D.tones=It,D.rects=s.list.n,D.dropped=s.list.dropped,D}},lt=new Uint8Array(256),at=new Int32Array(256),ut=s.part,pt=s.tone,gt=s.bb,qt=new Int32Array([-1,1,-e,e]);function tt(O,D,ft,It){let _t=vt?Et[D]:0;if(_t===0)return gr(c,ft+.5,It+.5,j),O(j[0],j[1]);let Mt=_t*Dt,Tt=ft+.5-et[Mt+18],St=It+.5-et[Mt+19];return O(et[Mt+6]+(et[Mt]*Tt+et[Mt+1]*St)*et[Mt+7],et[Mt+3]*Tt+et[Mt+4]*St)}function Nt(){if(gt[2]<gt[0])return;let O=gt[0],D=gt[2],ft=gt[1],It=gt[3];for(let _t=ft;_t<=It;_t++){let Mt=_t*e;for(let Tt=O;Tt<=D;Tt++){let St=Mt+Tt,Ut=ut[St];if(Ut===0)continue;if(nt[St]=0,ut[St-1]===0||ut[St+1]===0||ut[St-e]===0||ut[St+e]===0){let se=1;if(p){let ne=0,Vt=0;for(let we=0;we<8;we++)ut[St+w[we]*e+q[we]]===0&&(ne+=q[we],Vt+=w[we]);let ye=Math.hypot(ne,Vt);ye>0&&(ne*u+Vt*d)/ye>.45&&(se=_[Ut])}pt[St]=se;continue}let Xt=g[Ut],Qt=y[Ut],te=S[Ut]-m[Ut];if(h[Ut]){let se=B[Ut];se&&(te+=tt(se,St,Tt,_t))}else{let se=!1;if(M[Ut]){let ne=ut[St-1],Vt=ut[St+1],ye=ut[St-e],we=ut[St+e];se=ne>Ut&&y[ne]!==Qt||Vt>Ut&&y[Vt]!==Qt||ye>Ut&&y[ye]!==Qt||we>Ut&&y[we]!==Qt}if(se)te=0;else{let ne=x,Vt=x,ye=0;for(let $e=1;$e<=x;$e++){let ve=Tt+v[$e],de=_t+A[$e],Pe=ve<0||de<0||ve>=e||de>=n?0:ut[de*e+ve];if(Pe===0||y[Pe]!==Qt){ne=$e,ye=Pe;break}}for(let $e=1;$e<=x;$e++){let ve=Tt-v[$e],de=_t-A[$e],Pe=ve<0||de<0||ve>=e||de>=n?0:ut[de*e+ve];if(Pe===0||y[Pe]!==Qt){Vt=$e;break}}let we=ne+Vt-1,be=(ne-.5)/we,Se=0;E[Ut]===1?(we<=2?Se=be<.5?2:-1:Se=be<.14?2:be<.3?1:be<.46?-2:be<.7?0:be<.88?-1:1,ne===2&&ye===0&&(Se=2)):we<=2?Se=be<.5?1:0:we>=10?(Se=be<.1?2:be<.3?1:be>.86?-2:be>.64?-1:0,ne===2&&ye===0&&(Se=2)):(be<.26?Se=1:be>.7&&(Se=-1),we>=7&&be>.88&&(Se=-2),ne===2&&ye===0&&we>=4&&(Se=2)),E[Ut]===2&&we>=4&&be<.12&&(Se=2),ye>Ut&&ne<=2&&(Se=Se>0?0:Se-1),te+=Se}if(!se){let ne=B[Ut];if(ne){let Vt=tt(ne,St,Tt,_t);Vt!==0&&(te+=Vt,nt[St]=1)}}}pt[St]=_[Ut]+(te<0?0:te>Xt-1?Xt-1:te)}}for(let _t=0;_t<2;_t++){let Mt=0;for(let Tt=ft;Tt<=It;Tt++){let St=Tt*e;for(let Ut=O;Ut<=D;Ut++){let Xt=St+Ut,Qt=ut[Xt];if(H[Xt]=0,Qt===0||h[Qt]||ut[Xt-1]===0||ut[Xt+1]===0||ut[Xt-e]===0||ut[Xt+e]===0)continue;let te=F[pt[Xt]],se=!1;for(let Se=0;Se<8;Se++)if(F[pt[Xt+w[Se]*e+q[Se]]]===te){se=!0;break}if(se)continue;let ne=_[Qt],Vt=ne+g[Qt],ye=nt[Xt],we=0,be=0;for(let Se=0;Se<4;Se++){let $e=pt[Xt+qt[Se]];if(ut[Xt+qt[Se]]!==Qt||$e<ne||$e>=Vt||nt[Xt+qt[Se]]!==ye)continue;let ve=0;for(let de=0;de<4;de++)ut[Xt+qt[de]]===Qt&&pt[Xt+qt[de]]===$e&&nt[Xt+qt[de]]===ye&&ve++;(ve>be||ve===be&&$e<we)&&(be=ve,we=$e)}be>0&&(H[Xt]=we,Mt++)}}if(!Mt)break;for(let Tt=ft;Tt<=It;Tt++){let St=Tt*e;for(let Ut=O;Ut<=D;Ut++){let Xt=St+Ut,Qt=H[Xt];if(!(Qt===0||Qt<pt[Xt]))for(let te=0;te<4;te++){let se=Xt+qt[te];if(H[se]!==0&&pt[se]===Qt&&ut[se]===ut[Xt]&&nt[se]===nt[Xt]){H[Xt]=0;break}}}}for(let Tt=ft;Tt<=It;Tt++){let St=Tt*e;for(let Ut=O;Ut<=D;Ut++)H[St+Ut]&&(pt[St+Ut]=H[St+Ut])}}}return ht}fe();var F4=Math.PI*2;function oh(t={}){let e=t.legs??2,n=t.table??(e===2?vo.biped:e===4?vo.walk:vo.tripod),a=t.unit??Je(),r=t.halfStride??3*a,o=t.stance??.6;return{legs:e,table:n,halfStride:r,stance:o,lift:t.lift??Math.max(1,2*a),bob:t.bob??Math.max(1,a),kick:t.kick??0,u:new Float64Array(e),v:new Float64Array(e),planted:new Uint8Array(e),swing:new Float64Array(e),body:0,cycleLen:2*r/o}}var Mi=xi();function ih(t,e){for(let n=0;n<t.legs;n++)yi(Mi,m0(e,t.table,n),t.stance,t.halfStride,t.lift,t.kick),t.u[n]=Mi.x,t.v[n]=-Mi.y,t.planted[n]=Mi.planted?1:0,t.swing[n]=Mi.swing;return t.body=-ah(e,t.bob*.5)-t.bob*.5,t}fe();var R4=Math.PI*2;var Ym=()=>({x:0,y:0,tx:1,ty:0,curv:0});var O4=Ym();var D4=new Float64Array(3);fe();var sh={blend:"alpha",lit:!1,gain:1,z:0};function y0(t,e,n,a,r,o=0,s=.5,i=3,l=0,c=!1){let f=Math.max(0,1-o/Math.max(8,a*1.5));if(f<=.02||a<1)return 0;sh.z=r,t.style(sh);let u=a*.5*(.6+.4*f),d=Math.max(1,u*.22),p=Math.floor(n)+.5,x=Math.max(1,i|0),F=s*f/x,_=Math.floor(e),g=Math.floor(n);for(let S=0;S<x;S++){let m=1-.75*S/x,h=Math.max(.6,u*m),M=Math.max(.6,d*(1-.5*S/x));if(c||!t.rect){t.ellipse(_+.5,p,h,M,l,F);continue}for(let y=0;y<M;y++){let E=(y+.5)/M;if(E>=1)break;let B=Math.floor(h*Math.sqrt(1-E*E));t.rect(_-B,g+y,2*B+1,1,l,F)}}return x}var B4=Object.freeze({front:Math.PI/2,threeQuarter:Math.PI/4,side:0,threeQuarterBack:-Math.PI/4,back:-Math.PI/2,sideLeft:Math.PI,threeQuarterLeft:3*Math.PI/4,threeQuarterBackLeft:-3*Math.PI/4}),j4={1:[["side",0]],2:[["front",Math.PI/2],["side",0]],3:[["front",Math.PI/2],["side",0],["back",-Math.PI/2]],4:[["front",Math.PI/2],["3/4",Math.PI/4],["side",0],["back",-Math.PI/2]],5:[["front",Math.PI/2],["3/4",Math.PI/4],["side",0],["3/4 back",-Math.PI/4],["back",-Math.PI/2]],8:[["front",Math.PI/2],["3/4",Math.PI/4],["side",0],["3/4 back",-Math.PI/4],["back",-Math.PI/2],["3/4 back L",-3*Math.PI/4],["side L",Math.PI],["3/4 L",3*Math.PI/4]]};var gi=[];function Km(t,e,n,a,r,o=0){let s=null;for(let i=0;i<gi.length;i++)if(gi[i].name===t){s=gi[i];break}return s||(s={name:t,x:0,y:0,w:0,h:0,t:0},gi.push(s)),s.x=e,s.y=n,s.w=a,s.h=r,s.t=o,s}var wi=new Float64Array(4),M0=new Map,w0=new Map;function Zm(t,e){let n=e.G,a=n.w*n.h;(!t||t.fig!==e||t.G.part.length!==a)&&(t={fig:e,part:e.part,colors:e.colors,info:e.info,front:0,turn:1,squeezed:new Uint8Array(e.squeezed.length),rig:null,G:{w:n.w,h:n.h,ox:n.ox,oy:n.oy,bb:new Int32Array(4),part:new Uint8Array(a),tone:new Uint8Array(a)}}),t.G.part.set(n.part),t.G.tone.set(n.tone),t.G.bb.set(n.bb),t.front=e.front,t.turn=e.turn,t.squeezed.set(e.squeezed);let r=e.rig;if(!r)t.rig=null;else{let o=t.rig;(!o||o.legs!==r.legs)&&(o=t.rig={legs:r.legs,feet:r.feet,head:r.head,face:r.face,pairs:r.pairs,v:new Float64Array(r.v.length),eyes:r.eyes?{want:r.eyes.want,on:new Uint8Array(2),x:new Int32Array(2),y:new Int32Array(2),w:r.eyes.w,h:r.eyes.h}:null}),o.v.set(r.v),o.eyes&&r.eyes&&(o.eyes.on.set(r.eyes.on),o.eyes.x.set(r.eyes.x),o.eyes.y.set(r.eyes.y),o.eyes.want=r.eyes.want,o.eyes.w=r.eyes.w,o.eyes.h=r.eyes.h)}return t}function g0(t,e,n,a,r=0){e.bounds(n,a,wi),M0.get(t)!==e&&M0.set(t,e);let o=w0.get(t),s=Zm(o,e);return s!==o&&w0.set(t,s),Km(t,wi[0],wi[1],wi[2],wi[3],r)}var bi=t=>M0.get(t),lh=t=>w0.get(t),_i=()=>gi;fe();fe();var ch=Object.freeze({hero:24,actor:14,subject:40,crowd:10,tiny:6,closeup:80}),hh=24,Qm=Object.freeze(["face","snout","muzzle","beak","bill","nose","mouth","jaw","eye","eyes","brow"]),Jm=-.2,tp=40;function b0(t,e){let n=(t>>16&255)-(e>>16&255),a=(t>>8&255)-(e>>8&255),r=(t&255)-(e&255);return Math.sqrt(.3*n*n+.59*a*a+.11*r*r)/255}function ep(t,e={}){let n=t.G,a=n.w,r=n.bb,o=t.rig,s=t.info,i=[],l=[];if(r[2]<r[0])return{problems:i,notes:l};let c=Object.keys(t.part),f=r[3]-r[1]+1,u=new Uint32Array(33);for(let y=r[1];y<=r[3];y++)for(let E=r[0];E<=r[2];E++)u[n.part[y*a+E]]++;for(let y of c)t.squeezed[t.part[y]]&&u[t.part[y]]&&l.push(`part '${y}' is placed with fig.z() and drawn without fig.solid(k): in this view it is 0\u20131 px wide (wrap its shapes in fig.solid(k), k = its width across / its depth along u)`);for(let[y,E]of e.pairs??(o?o.pairs:[])){let B=t.part[y],b=t.part[E];if(B===void 0||b===void 0||!u[B]||!u[b])continue;let V=s.steps[B],j=s.base[B]-s.dim[B],I=s.base[b]-s.dim[b],P=V===s.steps[b];for(let z=0;P&&z<V;z++)P=t.colors[s.key0[B]+z]===t.colors[s.key0[b]+z];if(P){let z=Math.abs(j-I);z<2?i.push(`limb-split: '${y}' and its far twin '${E}' are ${z} ramp step${z===1?"":"s"} apart (far: { dim: 2 } or far: { ramp })`):j>I&&j<=0&&i.push(`limb-split: '${y}' has its mid tone on the ramp's darkest step, so its far twin '${E}' cannot go under it (base: 1 or more on the near limb, or far: { ramp })`)}else{let z=($,U)=>t.colors[s.key0[$]+Math.max(0,Math.min(s.steps[$]-1,U))],G=b0(z(B,j),z(b,I));G<.12&&i.push(`limb-split: '${y}' and its far twin '${E}' are ${G.toFixed(2)} apart in colour, 0.12 needed (a darker or another-hued far ramp)`)}}if(!o)return{problems:i,notes:l};o.v[1]>.05&&f<ch.closeup&&i.push(`whole-px: the body sits ${o.v[1].toFixed(2)} px off the px grid, smooth on a ${f} px figure (leave smooth off under ${ch.closeup} px)`);let d=t.front,p=d>=.85?"front":d<=-.85?"back":"";if(!p||f<tp)return{problems:i,notes:l};let x=y=>y.map(E=>t.part[E]).filter(E=>E!==void 0),F=x(o.head),_=x(o.face),g=(y,E,B)=>{if(y<1||E<1||y>=a-1||E>=n.h-1)return!1;let b=E*a+y;return B.includes(n.part[b])&&n.part[b-1]!==0&&n.part[b+1]!==0&&n.part[b-a]!==0&&n.part[b+a]!==0},S=o.eyes;if(S&&S.want>0){let y=S.on[0]+S.on[1];if(p==="back")y&&i.push(`view-drawn: back view shows ${y===1?"an eye":"eyes"}`);else if(y<S.want)i.push(`view-drawn: front view shows ${y} of ${S.want} eye${S.want===1?"":"s"} (eyes.spread: about half the head's half width)`);else{let E=0;for(let B=0;B<2;B++)if(S.on[B]){let b=!0,V=0;for(let j=0;j<S.h;j++)for(let I=0;I<S.w;I++){let P=S.x[B]+I+n.ox,z=S.y[B]+j+n.oy;g(P,z,F)?_.includes(n.part[z*a+P])&&V++:b=!1}(!b||V*2>S.w*S.h)&&E++}E&&i.push(`view-drawn: front view: ${E===1?"an eye is":"both eyes are"} off the head, on its outline or on the snout (spread + w / 2 inside the head's half width \u2212 1, clear of the snout)`)}}if(p==="back"){let y=c.filter(B=>o.face.includes(B)||B.replace(/([a-z0-9])([A-Z])/g,"$1 $2").toLowerCase().split(/[^a-z]+/).some(b=>Qm.includes(b))),E=x(y);for(let B of y){let b=t.part[B];if(b===void 0||!u[b])continue;let V=0;for(let j=r[1];j<=r[3];j++){let I=-1,P=-1;for(let z=r[0];z<=r[2];z++)F.includes(n.part[j*a+z])&&!E.includes(n.part[j*a+z])&&(I<0&&(I=z),P=z);for(let z=I+1;z<P;z++)n.part[j*a+z]===b&&V++}V>=4&&i.push(`view-drawn: back view shows '${B}' on the back of the head, ${V} px (draw a face part before the head while fig.front < -0.2)`)}}let m=new Int8Array(33).fill(-1);o.legs.forEach((y,E)=>{let B=t.part[y];B!==void 0&&(m[B]=E)}),o.feet.forEach((y,E)=>{let B=t.part[y];B!==void 0&&m[B]<0&&(m[B]=E)});let h=1e9,M=-1;for(let y=r[1];y<=r[3];y++)for(let E=r[0];E<=r[2];E++)m[n.part[y*a+E]]>=0&&(y<h&&(h=y),y>M&&(M=y));if(o.v[0]>=2&&M>=h){let y=M-h+1,E=Math.max(3,Math.round(y*.2)),B=0,b=0,V=1e9,j=1e9,I=-1;for(let P=r[0];P<=r[2];P++)m[n.part[M*a+P]]>=0&&(P<j&&(j=P),I=P);for(let P=h;P<=r[3];P++){let z=0,G=0,$=-1,U=0,q=0,w=!1,v=0;for(let A=r[0];A<=r[2]+1;A++){let C=A<=r[2]?n.part[P*a+A]:0,W=C?m[C]:-1;W!==$&&($>=0&&(z++,G>U&&(U=G)),G=0,$=W),G++,C?(q++,(W>=0||P>M&&A>=j&&A<=I)&&(w=!0)):(w&&q>v&&(v=q),q=0,w=!1)}if(P>M){v>b&&(b=v);continue}P>=h+(y>>1)&&z>B&&(B=z),P>M-E?v>b&&(b=v):P>M-2*E&&U>0&&U<V&&(V=U)}B<2?i.push(`view-drawn: ${p} view shows one leg (set the pair's roots apart across the body: the z of \`at\`)`):o.v[2]&&V<1e9&&b<=V&&i.push(`view-drawn: ${p} view: the feet are no wider than the legs, ${b} px on ${V} px (a plan limb's foot: [len, r, across])`)}return{problems:i,notes:l}}function As(t,e){let n=t.G,a=n.bb,r=n.w;if(a[2]<a[0])return{w:0,h:0,bits:new Uint8Array(0)};let o=a[2]-a[0]+1,s=a[3]-a[1]+1,i=new Uint8Array(o*s),l=e?e.map(c=>t.part[c]).filter(c=>c!==void 0):null;for(let c=0;c<s;c++)for(let f=0;f<o;f++){let u=(c+a[1])*r+f+a[0],d=n.part[u];i[c*o+f]=d?l?l.includes(d)&&n.tone[u]!==1?1:0:1:0}return{w:o,h:s,bits:i}}var ua=(t,e)=>(.2126*t.data[e]+.7152*t.data[e+1]+.0722*t.data[e+2])/255,Zn=(t,e)=>{if(!t.length)return NaN;let n=t.slice().sort((a,r)=>a-r);return n[Math.min(n.length-1,Math.max(0,Math.round(e*(n.length-1))))]};function fh(t,e,n={}){let a=t.width,r=t.height,o=Te([a,r]),s=n.ring??o.px(4,3),i=Math.round(e.x),l=Math.round(e.y),c=Math.round(e.w),f=Math.round(e.h),u=(L,X)=>L>=0&&X>=0&&L<a&&X<r,d=[],p=[];for(let L=l-s;L<l+f+s;L++)for(let X=i-s;X<i+c+s;X++){if(X>=i&&X<i+c&&L>=l&&L<l+f||!u(X,L))continue;let Z=(L*a+X)*4;d.push(ua(t,Z)),p.push(t.data[Z]<<16|t.data[Z+1]<<8|t.data[Z+2])}let x=new Uint8Array(Math.max(0,c*f)),F=n.mask,_=[...new Set(p)],g=(L,X)=>{let Z=((l+X)*a+i+L)*4,st=t.data[Z],At=t.data[Z+1],Rt=t.data[Z+2],Bt=1e9;for(let Dt of _){let Et=st-(Dt>>16),et=At-(Dt>>8&255),Ot=Rt-(Dt&255),rt=Et*Et+et*et+Ot*Ot;if(rt<Bt&&(Bt=rt),Bt<400)break}return Bt>=400},S=NaN;if(F&&F.w===c&&F.h===f){x.set(F.bits);let L=0,X=0;for(let Z=0;Z<f;Z++)for(let st=0;st<c;st++)x[Z*c+st]&&u(i+st,l+Z)&&(L++,g(st,Z)&&X++);S=L?X/L:0}else for(let L=0;L<f;L++)for(let X=0;X<c;X++)u(i+X,l+L)&&(x[L*c+X]=g(X,L)?1:0);let m=[],h=0,M=0,y=[-1,1,0,0],E=[0,0,-1,1];for(let L=0;L<f;L++)for(let X=0;X<c;X++){if(!x[L*c+X]||!u(i+X,l+L))continue;let Z=ua(t,((l+L)*a+i+X)*4);m.push(Z);let st=!1,At=0;for(let Rt=0;Rt<4;Rt++){let Bt=X+y[Rt],Dt=L+E[Rt];if(Bt>=0&&Dt>=0&&Bt<c&&Dt<f&&x[Dt*c+Bt]||!u(i+Bt,l+Dt))continue;st=!0;let et=Math.abs(Z-ua(t,((l+Dt)*a+i+Bt)*4));et>At&&(At=et)}st&&(h++,At>=.08&&M++)}let B=Zn(m,.5),b=Zn(d,.5),V=Math.abs(B-b),j=Zn(m,.9)-Zn(m,.1),I=h?M/h:0,P=NaN,z=NaN,G=NaN,$=NaN,U=NaN,q=NaN,w=n.face;if(w&&w.w===c&&w.h===f){let L=[],X=[],Z=[],st=1e9,At=1e9,Rt=-1,Bt=-1;for(let Dt=0;Dt<f;Dt++)for(let Et=0;Et<c;Et++)if(w.bits[Dt*c+Et]&&u(i+Et,l+Dt)){let et=ua(t,((l+Dt)*a+i+Et)*4);L.push(et),w.bits[Dt*c+Et]===1&&X.push(et),Et<st&&(st=Et),Et>Rt&&(Rt=Et),Dt<At&&(At=Dt),Dt>Bt&&(Bt=Dt)}if(L.length>=6){let Dt=Zn(X.length>=6?X:L,.5);U=Zn(L,.5),G=Dt,P=0,q=X.length>=ap?Dt:U;let Et=U,et=[0,0,0,0,0,0,0,0];for(let zt=At;zt<=Bt;zt++)for(let vt=st;vt<=Rt;vt++){if(!w.bits[zt*c+vt]||!u(i+vt,l+zt))continue;let Gt=0;for(let Q=-1;Q<=1;Q++)for(let ct=-1;ct<=1;ct++){let ht=vt+ct,lt=zt+Q;(ct||Q)&&(ht<0||lt<0||ht>=c||lt>=f||!w.bits[lt*c+ht]||!u(i+ht,l+lt)||(et[Gt++]=ua(t,((l+lt)*a+i+ht)*4)))}if(Gt<5)continue;let wt=et.slice(0,Gt).sort((Q,ct)=>Q-ct),Wt=wt[Gt>>1]-ua(t,((l+zt)*a+i+vt)*4);Wt>P&&(P=Wt,Et=wt[Gt>>1])}$=0;for(let zt=0;zt<L.length;zt++)Math.abs(L[zt]-Et)<=.12&&$++;let Ot=n.over&&n.over.w===c&&n.over.h===f?n.over:null,rt=!!Ot;if(Ot){for(let zt=0;zt<Ot.bits.length;zt++)if(Ot.bits[zt]){rt=!1;break}}let Lt=[];if(!rt)for(let zt=At-3;zt<=Bt+3;zt++)for(let vt=st-3;vt<=Rt+3;vt++){if(vt<0||zt<0||vt>=c||zt>=f||w.bits[zt*c+vt]||!x[zt*c+vt]||!u(i+vt,l+zt))continue;let Gt=Math.abs(ua(t,((l+zt)*a+i+vt)*4)-Dt);vt>0&&zt>0&&vt<c-1&&zt<f-1&&x[zt*c+vt-1]&&x[zt*c+vt+1]&&x[(zt-1)*c+vt]&&x[(zt+1)*c+vt]?Z.push(Gt):Lt.push(Gt)}if(Z.length<4)for(let zt=0;zt<Lt.length;zt++)Z.push(Lt[zt]);Z.length>=4&&(z=Zn(Z,.5))}}let v=0,A=0,C=NaN,W=0;{let L=f,X=-1;for(let et=0;et<f;et++)for(let Ot=0;Ot<c;Ot++)x[et*c+Ot]&&(et<L&&(L=et),et>X&&(X=et));W=X>=L?X-L+1:0;let Z=L+Math.ceil(W*(n.headShare??.34)),st=[],At=(et,Ot)=>ua(t,((l+Ot)*a+i+et)*4),Rt=(et,Ot)=>et>0&&Ot>0&&et<c-1&&Ot<f-1&&u(i+et,l+Ot)&&x[Ot*c+et]&&x[Ot*c+et-1]&&x[Ot*c+et+1]&&x[(Ot-1)*c+et]&&x[(Ot+1)*c+et];for(let et=L;et<Z&&et<f;et++)for(let Ot=0;Ot<c;Ot++)Rt(Ot,et)&&st.push(At(Ot,et));let Bt=st.length>=4?(Zn(st,.1)+Zn(st,.9))/2:0,Dt=NaN,Et=[0,0,0,0,0,0,0,0];for(let et=L;et<Z&&et<f;et++)for(let Ot=0;Ot<c;Ot++){if(!Rt(Ot,et))continue;let rt=At(Ot,et);if(rt>Bt)continue;let Lt=0,zt=0;for(let Wt=-1;Wt<=1;Wt++)for(let Q=-1;Q<=1;Q++){if(!(Q||Wt))continue;let ct=Ot+Q,ht=et+Wt;if(ct<0||ht<0||ct>=c||ht>=f||!x[ht*c+ct]||!u(i+ct,l+ht))continue;let lt=At(ct,ht);Et[Lt++]=lt,lt>Bt&&zt++}if(Lt<7||zt<5)continue;let vt=Et.slice(0,Lt).sort((Wt,Q)=>Wt-Q),Gt=vt[Lt>>1],wt=Gt-rt;wt>v&&(v=wt,Dt=Gt)}if(st.length>=4&&(C=Zn(st,.9)-Zn(st,.1)),Dt===Dt)for(let et=0;et<st.length;et++)Math.abs(st[et]-Dt)<=.08&&A++}let Y={},H=n.minPart??.12,nt=n.partRing??o.px(3,2);if(n.parts)for(let L of Object.keys(n.parts)){let X=n.parts[L];if(!X||X.w!==c||X.h!==f){Y[L]={px:0,contrast:NaN,ok:!0,range:NaN};continue}let Z=[],st=c+2*nt,At=new Uint8Array(st*(f+2*nt)),Rt=[[],[],[]],Bt=[[],[],[]];for(let et=0;et<f;et++)for(let Ot=0;Ot<c;Ot++){if(!X.bits[et*c+Ot]||!u(i+Ot,l+et))continue;let rt=((l+et)*a+i+Ot)*4;Rt[0].push(t.data[rt]),Rt[1].push(t.data[rt+1]),Rt[2].push(t.data[rt+2]),Z.push(ua(t,rt));for(let Lt=-nt;Lt<=nt;Lt++)for(let zt=-nt;zt<=nt;zt++){let vt=Ot+zt,Gt=et+Lt,wt=(Gt+nt)*st+vt+nt;if(At[wt]||!u(i+vt,l+Gt)||(At[wt]=1,vt>=0&&Gt>=0&&vt<c&&Gt<f&&x[Gt*c+vt]))continue;let Wt=((l+Gt)*a+i+vt)*4;Bt[0].push(t.data[Wt]),Bt[1].push(t.data[Wt+1]),Bt[2].push(t.data[Wt+2])}}let Dt=et=>Math.round(Zn(et[0],.5))<<16|Math.round(Zn(et[1],.5))<<8|Math.round(Zn(et[2],.5)),Et=Rt[0].length>=2&&Bt[0].length>=4?b0(Dt(Rt),Dt(Bt)):NaN;Y[L]={px:Rt[0].length,contrast:Et,ok:!(Et<H),range:Z.length?Zn(Z,.9)-Zn(Z,.1):NaN}}let T=[];if(m.length<8)T.push(`only ${m.length} figure px found in the box: pass o.mask (figureMask) or check the box`);else{(n.features??n.role==="hero")&&W>=hh&&(v<(n.minMark??.25)?T.push(`face: no eye with skin round it in the head (the top ${Math.round((n.headShare??.34)*100)} % of the figure; strongest dark mark ${v.toFixed(2)} < ${n.minMark??.25}): it reads as a blob (an eye in the outline colour on a lighter face patch: createBiped face: true, head share \u2265 0.3)`):A<8&&T.push(`face: the tone round the eye covers only ${A} px: the face is too small to read (head share \u2265 0.3, a shorter hair cap, createBiped face: true)`),C===C&&C<.15&&T.push(`head: its inside spans only ${C.toFixed(2)} in luma: hair, skin and eye are one value under this light (hair 2+ steps off the skin, a lighter face patch)`));for(let L of Object.keys(Y)){let X=Y[L];X.ok||T.push(`part '${L}': only ${X.contrast.toFixed(2)} (colour distance) from what is behind it: it vanishes (contrastRamp(color, against), or a hue the background does not have)`)}I<.55&&T.push(`silhouette: only ${Math.round(I*100)} % of its edge stands \u2265 0.08 off what is beside it: it melts into the surroundings (darken the outline side away from the key, add a rim on the lit side, or move it off a same-value area)`),V<.05&&I<.75&&T.push(`value: the figure (${B.toFixed(2)}) sits on the same value as its surroundings (${b.toFixed(2)}): step its ramps apart or put it on a lighter / darker area`),j<.1&&T.push(`form: the inside spans only ${j.toFixed(2)} in luma under this light: the key flattens it (a ramp with more value range, a lit edge, less ambient on it)`),P===P&&P<Math.max(.15,.5*q)&&T.push(`face: the darkest marks sit only ${P.toFixed(2)} under the skin (${q.toFixed(2)}): the eye and brow do not read (an eye in the outline colour, a brow mark, form tones turned to the light, characters.md \xA70.6)`),z===z&&z<.1&&T.push(`face: the skin (\xB1${z.toFixed(2)}) is the same value as the hair and top round it under this light: the head reads as one blob (hair 2+ steps darker, a top off the key's hue, characters.md \xA70.6)`)}return{ok:T.length===0,problems:T,px:m.length,edge:I,figLuma:B,bgLuma:b,sep:V,range:j,faceLuma:G,faceMark:P,faceSep:z,faceSkin:$,visible:S,headMark:v,skinPx:A,headRange:C,parts:Y}}var uh=Object.freeze({head:Object.freeze(["head","face","hair","hat","hood","ear","ears","beak","snout","jaw","horn","horns","brow","eye","eyes"]),legs:Object.freeze(["leg","legs","shoe","shoes","foot","feet","boot","boots","thigh","shin","knee","paw","paws","hoof","hooves"])});function np(t){let e={},n=t.rig;for(let a of Object.keys(t.part)){let r=a.replace(/([a-z0-9])([A-Z])/g,"$1 $2").toLowerCase().split(/[^a-z]+/),o=n&&(n.head.includes(a)||n.face.includes(a))?"head":n&&(n.legs.includes(a)||n.feet.includes(a))?"legs":r.some(s=>uh.head.includes(s))?"head":r.some(s=>uh.legs.includes(s))?"legs":"body";(e[o]||(e[o]=[])).push(a)}return e}var dh=Object.freeze(["head","face"]),rp=Object.freeze(["hair","hat","hood","cap","helm","helmet"]),ap=12,op=new Uint8Array(0);function ip(t){let e=t.rig,n=Object.keys(t.part),a=e&&Array.isArray(e.head)?n.filter(r=>e.head.includes(r)&&!dh.includes(r)):n.filter(r=>r.replace(/([a-z0-9])([A-Z])/g,"$1 $2").toLowerCase().split(/[^a-z]+/).some(o=>rp.includes(o)));return a.length?As(t,a):null}function sp(t,e=dh){let n=e.filter(l=>t.part[l]!==void 0);if(!n.length)return null;let a=As(t,n),r=t.G,o=r.bb,s=r.w,i=t.info;for(let l=0;l<a.h;l++)for(let c=0;c<a.w;c++){if(!a.bits[l*a.w+c])continue;let f=(l+o[1])*s+c+o[0],u=r.part[f];!i.flat[u]&&i.base[u]>i.dim[u]&&r.tone[f]===i.key0[u]&&(a.bits[l*a.w+c]=2)}return a}function mh(t,e={}){let n=[],a=Math.floor(e.camX??0),r=Math.floor(e.camY??0);for(let o of _i()){if(e.names&&!e.names.includes(o.name))continue;let s=bi(o.name)?lh(o.name):void 0,i={x:o.x-a,y:o.y-r,w:o.w,h:o.h},l={};if(e.roles&&e.roles[o.name]&&(l.role=e.roles[o.name]),s){l.mask=As(s);let u=s.front<=Jm,d=u?null:sp(s);d&&(l.face=d,l.over=ip(s)??{w:l.mask.w,h:l.mask.h,bits:op}),u&&(l.features=!1)}let c=fh(t,i,l),f=[];if(s){let u=ep(s);f=u.notes;for(let d of u.problems)c.problems.push(d);u.problems.length&&(c.ok=!1)}if(s&&e.parts!==!1){let u=e.parts||np(s),d={};for(let p of Object.keys(u)){let x=u[p].filter(F=>s.part[F]!==void 0);x.length&&(d[p]=As(s,x))}Object.keys(d).length&&(c.parts=fh(t,i,{mask:l.mask,parts:d}).parts)}n.push({name:o.name,...c,notes:f})}return n}Vn();cn();var tT=Math.PI*2;function ph(t){let e=t.L??24,n=t.coat,a=t.belly??n,r=t.dark??n,o=(t.legs??.42)*e,s=(t.girth??.42)*e,i=(t.headSize??.17)*e,l=(t.neck??.18)*e,c=t.snout??.9,f=(t.earLen??.9)*i,u=t.ears??"up",d=(t.tailLen??.45)*e,p=Math.max(.8,(t.tailW??.05)*e),x=s/2,F=o+x*.75,_=Math.max(1,.055*e),g=Math.max(.9,.045*e),S=_*.8<3,m=S?2:1,h={},M=t.parts??{},y=wt=>{for(let Wt in M)(M[Wt].layer??"front")===wt&&(h[Wt]=M[Wt])};y("back"),h.earFar={ramp:n,dim:1},h.tail={ramp:n},h.legsFar={ramp:n,dim:m},h.pawsFar={ramp:r,dim:t.dark?m:m+1},S&&(h.legsMid={ramp:n,dim:1},h.pawsMid={ramp:r,dim:t.dark?1:2}),h.body={ramp:n},h.under={ramp:a,join:"body"},h.legsNear={ramp:n},h.pawsNear={ramp:r,dim:t.dark?0:2},y("body"),h.head={ramp:n},h.muzzle={ramp:a,join:"head"},h.earNear={ramp:n},y("head"),y("front");let E=Math.ceil(e*2.2)+14,B=Math.ceil(o+s+i*2+l+f)+14,b=x0({size:[E,B],outline:t.outline,light:t.light??[-.6,-.8],parts:h,root:[E>>1,B-4]}),V=b.part,j=oh({legs:4,stance:.68,halfStride:e*.13,lift:Math.max(1,e*.07),bob:1}),I=t.z??jn.ACTOR,P=co({z:I,occ:0,emis:0,emisGI:null,outline:null,shade:"flat"}),z=co({z:I-.004,occ:0,emis:0,emisGI:null,outline:null,shade:"flat"}),G=new Float64Array([I]),$=x*.6,U=i*.5,q={mode:"stand",stride:0,halfStride:e*.13,breath:0,ear:0,tail:0,head:0,look:0,blink:0,turn:1,dx:0,sy:1,yaw:NaN,feet:new Float64Array(8),pitch:0,lift:0},w={L:e,bodyU:0,bodyV:0,headU:0,headV:0,headR:i,tailU:0,tailV:0,backV:0},v={turn:1,dx:0,sy:1,yaw:NaN},A=new Float64Array(2),C=new Float64Array(4),W={x:0,y:0,h:1,on:!0},Y={x:0,y:0,h:1,on:!1},H=new Float64Array(7),nt=Math.max(1,(F-x*.3-g-.2)*.54),T="stand",L=t.smooth===!0,X=Math.max(2*g,Math.min(2*g+3,2*$-1)),Z={want:2,on:new Uint8Array(2),x:new Int32Array(2),y:new Int32Array(2),w:1,h:1},st=new Float64Array([4,0,1]);b.rig={legs:S?["legsNear","legsFar","legsMid"]:["legsNear","legsFar"],feet:S?["pawsNear","pawsFar","pawsMid"]:["pawsNear","pawsFar"],face:["muzzle"],pairs:S?[["legsNear","legsFar"]]:[],eyes:Z,v:st,head:Object.keys(h).filter(wt=>wt==="head"||wt==="muzzle"||wt==="earNear"||wt==="earFar"||M[wt]&&M[wt].layer==="head")};let At=S?V.legsMid:V.legsFar,Rt=S?V.pawsMid:V.pawsFar;function Bt(){let wt=q;T=wt.mode,v.turn=wt.turn,v.dx=wt.dx,v.sy=wt.sy,v.yaw=wt.yaw,b.begin(v);let Wt=b.front<-.15;t.add&&t.add(b,w,"back");let Q=L?0:Math.round(wt.breath*Math.max(1,s*.04)),ct=L?wt.breath*Math.max(.5,s*.04):Q*.5,ht=0,lt=F,at=0,ut=0,pt=0,gt=0;T==="walk"?(j.halfStride=wt.halfStride,ih(j,wt.stride),gt=j.body):T==="sit"?(ht=-.12*e,lt=o*.55+x,at=.55):T==="lie"?lt=x*.95:T==="curl"?lt=x*1.05:T==="free"&&(gt=wt.lift,at=wt.pitch);let qt=Math.round(gt);st[0]=T==="stand"||T==="walk"||T==="free"?4:0,st[1]=L?Math.abs(gt-qt):0,lt+=L?gt:qt;let tt=T==="curl"?e*.4:e*.5,Nt=(T==="curl"?x*1.15:x)+ct,O=lt+Q*.5;w.bodyU=ht,w.bodyV=lt,w.backV=O+Nt;let D=L?wt.head*.22*e:Math.round(wt.head*.22*e);if(T==="curl")ut=ht+tt*.72,pt=i*.95;else if(T==="lie")ut=ht+e*.5,pt=lt+x*.6+l*.7+D*.5;else if(T==="sit")ut=ht+e*.42,pt=lt+x*1.6+l+D;else if(T==="free"){let _t=e*.55+l*.35;ut=ht+_t*Math.cos(at),pt=lt+x*.55+l+D+_t*Math.sin(at)}else ut=ht+e*.55+l*.35,pt=lt+x*.55+l+D;if(ut+=L?wt.look*.5:Math.round(wt.look*.5),w.headU=ut,w.headV=pt,b.z(-i*.6),H[0]=ht,H[1]=lt,H[2]=tt,H[3]=ut,H[4]=pt,H[5]=wt.ear,H[6]=at,et(-1,V.earFar),b.z(0),d>0){let _t=ht-tt*.92*Math.cos(at),Mt=lt+x*.25-tt*.92*Math.sin(at)*.6;if(w.tailU=_t,w.tailV=Mt,T==="curl")b.capsule(_t,x*.4,ht+tt*.1,p*.9,p,p*.9,V.tail),b.capsule(ht+tt*.1,p*.9,ht+tt*.55+wt.tail*.6,p*.9,p*.9,p*.7,V.tail);else{let Tt=(T==="sit"||T==="lie"?-.15:.55)+wt.tail*.35,St=Tt+.35+wt.tail*.3,Ut=_t-Math.cos(Tt)*d*.5,Xt=Mt+Math.sin(Tt)*d*.5;T==="sit"||T==="lie"?b.capsule(_t,Mt,_t-d*.45,p+.3,p,p*.8,V.tail):(b.capsule(_t,Mt,Ut,Xt,p,p*.9,V.tail),b.capsule(Ut,Xt,Ut-Math.cos(St)*d*.5,Xt+Math.sin(St)*d*.5,p*.9,p*.6,V.tail))}}(b.turn<0?-b.turn:b.turn)>.34?Ot(1,V.legsFar,V.pawsFar):Ot(1,At,Rt),Wt&&Et(T),b.z(0),b.solid(.95*x/tt),b.ellipse(ht,O,tt,Nt,V.body,at),T!=="curl"&&b.ellipse(ht+tt*.15,lt-Nt*.55,tt*.6,Nt*.4,V.under,at),(T==="sit"||T==="lie")&&b.ellipse(ht-tt*.6,Math.max(x*.8,lt-x*.4),x*.9,x*.85,V.body),b.solid(0),Ot(0,V.legsNear,V.pawsNear),t.add&&t.add(b,w,"body"),Wt||Et(T),t.add&&t.add(b,w,"head"),t.add&&t.add(b,w,"front"),b.finish();let ft=e>=28?2:1;b.z(U),b.at(ut+i*.45,pt+i*.12,A),W.x=Math.floor(A[0]),W.y=Math.floor(A[1]),W.h=ft,W.on=!Wt&&b.depth(i*.7,U)>.05*i,b.z(-U),b.at(ut+i*.45,pt+i*.12,A),Y.x=Math.floor(A[0]),Y.y=Math.floor(A[1]),Y.h=ft,Y.on=!Wt&&b.front>.2&&b.depth(i*.7,-U)>.05*i&&Y.x!==W.x,Z.on[0]=W.on?1:0,Z.on[1]=Y.on?1:0,Z.x[0]=W.x,Z.y[0]=W.y,Z.x[1]=Y.x,Z.y[1]=Y.y,Z.h=ft,b.z(0);let It=i*c;b.at(ut+i*.4+It+i*.25,pt-i*.35,A),Dt.x=Math.floor(A[0]),Dt.y=Math.floor(A[1]),Dt.on=!Wt}let Dt={x:0,y:0,on:!0};function Et(wt){let Wt=H[0],Q=H[1],ct=H[2],ht=H[3],lt=H[4];b.z(0),wt!=="curl"&&b.capsule(Wt+ct*.7*(wt==="free"?Math.cos(H[6]):1),Q+x*.25+(wt==="free"?Math.sin(H[6])*ct*.7:0),ht-i*.2,lt-i*.2,x*.62,i*.7,V.body);let at=i*c,ut=b.front<-.2;at>.3&&ut&&b.capsule(ht+i*.4,lt-i*.3,ht+i*.4+at,lt-i*.45,i*.55,i*.42,V.muzzle),b.solid(.95),b.ellipse(ht,lt,i*1.05,i*(wt==="curl"?.85:1),V.head),b.solid(0),at>.3&&!ut&&b.capsule(ht+i*.4,lt-i*.3,ht+i*.4+at,lt-i*.45,i*.55,i*.42,V.muzzle),b.z(i*.6),et(1,V.earNear),b.z(0)}function et(wt,Wt){if(u==="none")return;let Q=H[3],ct=H[4],ht=H[5],lt=Q-i*(wt>0?.1:.35),at=ct+i*.7,ut=ht*.6;u==="up"?b.capsule(lt,at,lt-i*.25-ut*i*.4,at+f,i*.32,i*.12,Wt):u==="round"?b.ellipse(lt-i*.1,at+i*.25,i*.42,i*.38,Wt):b.capsule(lt,at,lt-i*.35,at-f*(.8-ut*.4),i*.32,i*.26,Wt)}function Ot(wt,Wt,Q){let ct=T,ht=H[0],lt=H[1],at=H[2],ut=b.front<0?-b.front:b.front;if(ct==="curl"){b.z(wt?-$:$),b.capsule(ht+at*.45,g+.2,ht+at*.75,g+.2,g*1.1,g,Q);return}for(let pt=0;pt<2;pt++){let gt=pt*2+wt,qt=pt===0,tt=(wt?-$:$)+(qt?.5:-.5);b.z(tt);let Nt=qt?ht+at*.55:ht-at*.55,O=lt-x*.3,D=Nt,ft=g+.2;if(ct==="free"){let _t=q.feet,Mt=Math.cos(H[6]),Tt=Math.sin(H[6]),St=(qt?1:-1)*at*.55;D+=_t[gt*2]+(wt?-.5:.5),ft+=_t[gt*2+1],Nt=ht+St*Mt,O=lt-x*.3+St*Tt,b.limb(Nt,O,D,ft,nt,nt,qt?1:-1,_*(qt?1:1.25),_*.8,_*.7,Wt),rt(b.joint.eu,b.joint.ev,Q,ut);continue}if(ct==="walk"?(D+=j.u[gt]+(wt?-.5:.5),ft+=j.v[gt]):ct==="stand"&&(D+=(wt?-.04:.04)*e*(qt?1:-1)),ct==="sit")if(qt)Nt=ht+at*.35,O=lt,D=Nt+e*.06;else{b.capsule(ht-at*.35,g+.2,ht-at*.05,g+.2,g*1.1,g,Q);continue}else if(ct==="lie"){qt&&(b.capsule(ht+at*.5,_,ht+at*1.05+(wt?-1:0),g,_,g,Wt),b.capsule(ht+at*1+(wt?-1:0),g,ht+at*1.15+(wt?-1:0),g,g,g,Q));continue}let It=Math.max(1,(O-ft)*.54);b.limb(Nt,O,D,ft,It,It,qt?1:-1,_*(qt?1:1.25),_*.8,_*.7,Wt),rt(b.joint.eu,b.joint.ev,Q,ut)}}function rt(wt,Wt,Q,ct){b.capsule(wt,Wt,wt+g*.8,Wt-.2,g,g,Q),ct>.75&&(b.solid(X/(2.8*g)),b.ellipse(wt+g*.4,Wt-.1,g*1.4,g,Q),b.solid(0))}function Lt(wt,Wt,Q,ct){!q.blink&&T!=="curl"?wt.rect(Wt+ct.x,Q+ct.y,1,ct.h,t.outline):wt.rect(Wt+ct.x-1,Q+ct.y+ct.h-1,2,1,t.outline)}function zt(wt,Wt,Q,ct,ht){let lt=Math.round(Wt),at=Math.round(Q),ut=wt.batch,pt=ct===void 0?I:ct;pt!==G[0]&&(G[0]=pt,P.z=pt,z.z=pt-.004),ut.style(P),b.draw(ut,lt,at),ut.style(z),W.on&&Lt(ut,lt,at,W),Y.on&&Lt(ut,lt,at,Y),c*i>.3&&Dt.on&&ut.rect(lt+Dt.x,at+Dt.y,1,1,t.outline),t.shadow!==!1&&wt.fx&&y0(wt.fx,lt,at,e*1.05,pt+.004,0,.5,3,0,t.shadow==="full");let gt=ht??t.name;gt&&g0(gt,b,lt,at,wt.time??0)}return{pose:q,J:w,fig:b,part:V,build:Bt,draw:zt,at:(wt,Wt,Q)=>b.at(wt,Wt,Q),bounds:(wt,Wt)=>b.bounds(Math.round(wt),Math.round(Wt),C),eye:W,eyeFar:Y,L:e,styles:{fig:P,eye:z}}}Vn();cn();fe();var cT=Math.PI*2;var uT=new Float64Array(2);var dT=Math.PI*2,mT=Object.freeze({});var xT=Object.freeze({});fe();Vn();cn();var DT=Math.PI*2,CT=Object.freeze(["idle","run","anticipate","rise","apex","fall","land","climb"]);var PT=new Uint8Array([0,1,2,3,3,3,4,5]);var UT=Object.freeze(["idle","travel","air","land","slide","wall","climb","sit","swim"]),lp=Object.freeze({PHASE:0,CLIMB:1,AIRK:2,LANDK:3,SPEEDK:4,TIME:5,SWIM:9,K:10,STRIDE:11,TURN:12});fe();var GT=Math.PI*2,cp=8,fp=9,up=10,hp=11,dp=12,mp=13,pp=14,WT=Object.freeze({FEET:0,PITCH:cp,LIFT:fp,SY:up,TAIL:hp,HEAD:dp,EAR:mp,SIZE:pp});var QT=Math.PI*2,JT=Object.freeze(["sine","linear","hold","bounce","in","out"]);var xp=Object.freeze({left:"\u25C0",right:"\u25B6",up:"\u25B2",down:"\u25BC",arrowL:"\u2190",arrowR:"\u2192",arrowU:"\u2191",arrowD:"\u2193",heart:"\u2665",bolt:"\u26A1",diamond:"\u25C6",dot:"\u2022",ellipsis:"\u2026",times:"\xD7",check:"\u2713",cursor:"\uE002"});var yp={A:".###./#...#/#...#/#####/#...#/#...#/#...#",B:"####./#...#/#...#/####./#...#/#...#/####.",C:".####/#..../#..../#..../#..../#..../.####",D:"####./#...#/#...#/#...#/#...#/#...#/####.",E:"#####/#..../#..../####./#..../#..../#####",F:"#####/#..../#..../####./#..../#..../#....",G:".####/#..../#..../#.###/#...#/#...#/.####",H:"#...#/#...#/#...#/#####/#...#/#...#/#...#",I:"###/.#./.#./.#./.#./.#./###",J:"..###/...#./...#./...#./...#./#..#./.##..",K:"#...#/#..#./#.#../##.../#.#../#..#./#...#",L:"#..../#..../#..../#..../#..../#..../#####",M:"#...#/##.##/#.#.#/#.#.#/#...#/#...#/#...#",N:"#...#/##..#/##..#/#.#.#/#..##/#..##/#...#",O:".###./#...#/#...#/#...#/#...#/#...#/.###.",P:"####./#...#/#...#/####./#..../#..../#....",Q:".###./#...#/#...#/#...#/#.#.#/#..#./.##.#",R:"####./#...#/#...#/####./#.#../#..#./#...#",S:".####/#..../#..../.###./....#/....#/####.",T:"#####/..#../..#../..#../..#../..#../..#..",U:"#...#/#...#/#...#/#...#/#...#/#...#/.###.",V:"#...#/#...#/#...#/#...#/.#.#./.#.#./..#..",W:"#...#/#...#/#...#/#.#.#/#.#.#/#.#.#/.#.#.",X:"#...#/#...#/.#.#./..#../.#.#./#...#/#...#",Y:"#...#/#...#/.#.#./..#../..#../..#../..#..",Z:"#####/....#/...#./..#../.#.../#..../#####",0:".###./#...#/#..##/#.#.#/##..#/#...#/.###.",1:".#./##./.#./.#./.#./.#./###",2:".###./#...#/....#/...#./..#../.#.../#####",3:"####./....#/....#/.###./....#/....#/####.",4:"...#./..##./.#.#./#..#./#####/...#./...#.",5:"#####/#..../####./....#/....#/#...#/.###.",6:".###./#..../#..../####./#...#/#...#/.###.",7:"#####/....#/...#./...#./..#../..#../..#..",8:".###./#...#/#...#/.###./#...#/#...#/.###.",9:".###./#...#/#...#/.####/....#/....#/.###.",".":"./././././#/#",",":"./././././#/#/#",":":"./#/#/././#/#",";":"./#/#/././#/#/#","!":"#/#/#/#/#/./#","?":".###./#...#/....#/..##./..#../...../..#..","'":"#/#",'"':"#.#/#.#","-":"..../..../..../####","+":"...../..#../..#../#####/..#../..#..","/":"....#/....#/...#./..#../.#.../#..../#....","\\":"#..../#..../.#.../..#../...#./....#/....#","(":".#/#./#./#./#./#./.#",")":"#./.#/.#/.#/.#/.#/#.","[":"##/#./#./#./#./#./##","]":"##/.#/.#/.#/.#/.#/##","%":"##..#/##.#./...#./..#../.#.../.#.##/#..##","#":".#.#./.#.#./#####/.#.#./#####/.#.#./.#.#.","*":"...../#.#.#/.###./#####/.###./#.#.#","=":"..../..../####/..../####","<":"...#/..#./.#../#.../.#../..#./...#",">":"#.../.#../..#./...#/..#./.#../#...",_:"...../...../...../...../...../...../#####","`":"#./.#","{":".##/.#./.#./#../.#./.#./.##","}":"##./.#./.#./..#/.#./.#./##.","&":".##../#..#./#..#./.##../#.#.#/#..#./.##.#","@":".###./#...#/#.###/#.#.#/#.###/#..../.####",$:"..#../.####/#.#../.###./..#.#/####./..#..","~":"...../...../.#..#/#.##.","^":".#./#.#","|":"#/#/#/#/#/#/#","\u25C0":"...#/..##/.###/####/.###/..##/...#","\u25B6":"#.../##../###./####/###./##../#...","\u25B2":"......./...#.../..###../.#####./#######","\u25BC":"......./......./#######/.#####./..###../...#...","\u2190":"...../..#../.#.../#####/.#.../..#..","\u2192":"...../..#../...#./#####/...#./..#..","\u2191":"..#../.###./#.#.#/..#../..#../..#../..#..","\u2193":"..#../..#../..#../..#../#.#.#/.###./..#..","\u2665":"......./.##.##./#######/#######/.#####./..###../...#...","\u26A1":"...##/..##./.##../#####/..##./.##../##...","\uE002":"#..../##.../###../####./###../##.../#....","\u25C6":"...../..#../.###./#####/.###./..#..","\u2022":".../.../.#./###/.#.","\u2026":"...../...../...../...../...../...../#.#.#","\xD7":".../.../#.#/.#./#.#","\u2713":"...../....#/...#./#.#../.#...","\u2013":"...../...../...../#####","\u2014":"......./......./......./#######","\u2018":".#/##","\u2019":"##/#.","\u201C":".#.#/####","\u201D":"####/#.#.","\xB0":".#./#.#/.#.","\xB7":"./././#","\u2212":"..../..../..../####","\xF7":"...../..#../...../#####/...../..#..","\xB1":"...../..#../..#../#####/..#../..#../#####"},Mp={a:".##./#..#/####/#..#/#..#",b:"###./#..#/###./#..#/###.",c:".###/#.../#.../#.../.###",d:"###./#..#/#..#/#..#/###.",e:"####/#.../###./#.../####",f:"####/#.../###./#.../#...",g:".###/#.../#.##/#..#/.###",h:"#..#/#..#/####/#..#/#..#",i:"#/#/#/#/#",j:"..#/..#/..#/#.#/.#.",k:"#..#/#.#./##../#.#./#..#",l:"#../#../#../#../###",m:"#...#/##.##/#.#.#/#...#/#...#",n:"#..#/##.#/#.##/#..#/#..#",o:".##./#..#/#..#/#..#/.##.",p:"###./#..#/###./#.../#...",q:".##./#..#/#..#/#.#./.#.#",r:"###./#..#/###./#.#./#..#",s:".###/#.../.##./...#/###.",t:"###/.#./.#./.#./.#.",u:"#..#/#..#/#..#/#..#/.##.",v:"#...#/#...#/.#.#./.#.#./..#..",w:"#...#/#...#/#.#.#/#.#.#/.#.#.",x:"#..#/#..#/.##./#..#/#..#",y:"#.#/#.#/.#./.#./.#.",z:"####/...#/.##./#.../####"},wp={M:"##...##/###.###/#######/##.#.##/##...##/##...##/##...##",N:"##..##/###.##/###.##/######/##.###/##.###/##..##",W:"##...##/##...##/##...##/##.#.##/##.#.##/#######/.##.##.",X:"##..##/##..##/.####./..##../.####./##..##/##..##",K:"##..##/##.##./####../###.../####../##.##./##..##",V:"##..##/##..##/##..##/##..##/.####./.####./..##..",Y:"##..##/##..##/.####./..##../..##../..##../..##..",Z:"######/...###/...##./..##../.##.../###.../######",0:".####./##..##/##.###/######/###.##/##..##/.####.",2:".####./##..##/....##/...##./..##../.##.../######",4:"...##./..###./.####./##.##./######/...##./...##.",7:"######/....##/...##./...##./..##../..##../..##..","%":"##..##/##.##./...##./..##../.##.../.##.##/##..##","#":".##.##./.##.##./#######/.##.##./#######/.##.##./.##.##.","*":"....../#.##.#/.####./######/.####./#.##.#","/":"....##/....##/...##./..##../.##.../##..../##....","?":".####./##..##/....##/...##./..##../....../..##..","&":".###../##.##./##.##./.###../##.###/##.##./.###.#","@":".####./##..##/##.###/##.#.#/##.###/##..../.#####","\u2665":"......./.##.##./#######/#######/.#####./..###../...#...","\u26A1":"...###/..###./.###../######/..###./.###../###...","\u25C0":"...#/..##/.###/####/.###/..##/...#","\u25B6":"#.../##../###./####/###./##../#...","\u25B2":"......./...#.../..###../.#####./#######","\u25BC":"......./......./#######/.#####./..###../...#...","\uE002":"#..../##.../###../####./###../##.../#....","\u25C6":"...../..#../.###./#####/.###./..#..","\u2713":"....../....##/...##./##.##./.###../..#...","\u2026":"......../......../......../......../......../##.##.##/##.##.##","\xB0":".##./#..#/#..#/.##."},gp={A:".#./#.#/###/#.#/#.#",B:"##./#.#/##./#.#/##.",C:".##/#../#../#../.##",D:"##./#.#/#.#/#.#/##.",E:"###/#../##./#../###",F:"###/#../##./#../#..",G:".##/#../#.#/#.#/.##",H:"#.#/#.#/###/#.#/#.#",I:"#/#/#/#/#",J:"..#/..#/..#/#.#/.#.",K:"#.#/#.#/##./#.#/#.#",L:"#../#../#../#../###",M:"#...#/##.##/#.#.#/#...#/#...#",N:"#..#/##.#/#.##/#..#/#..#",O:".#./#.#/#.#/#.#/.#.",P:"##./#.#/##./#../#..",Q:".#./#.#/#.#/#.#/.##",R:"##./#.#/##./#.#/#.#",S:".##/#../.#./..#/##.",T:"###/.#./.#./.#./.#.",U:"#.#/#.#/#.#/#.#/###",V:"#.#/#.#/#.#/#.#/.#.",W:"#...#/#...#/#.#.#/#.#.#/.#.#.",X:"#.#/#.#/.#./#.#/#.#",Y:"#.#/#.#/.#./.#./.#.",Z:"###/..#/.#./#../###",0:"###/#.#/#.#/#.#/###",1:".#/##/.#/.#/.#",2:"##./..#/.#./#../###",3:"##./..#/.#./..#/##.",4:"#.#/#.#/###/..#/..#",5:"###/#../##./..#/##.",6:".##/#../###/#.#/###",7:"###/..#/.#./.#./.#.",8:"###/#.#/###/#.#/###",9:"###/#.#/###/..#/##.",".":"./././#",",":"./././#/#",":":"./#/./#","!":"#/#/#/./#","?":"##./..#/.#./.../.#.","-":".../.../###","+":".../.#./###/.#.","/":"..#/..#/.#./#../#..","(":".#/#./#./#./.#",")":"#./.#/.#/.#/#.","'":"#/#","%":"#.#/..#/.#./#../#.#","=":".../###/.../###","<":"..#/.#./#../.#./..#",">":"#../.#./..#/.#./#..","[":"##/#./#./#./##","]":"##/.#/.#/.#/##",_:".../.../.../.../###","*":".../#.#/.#./#.#","\u25C0":"..#/.##/###/.##/..#","\u25B6":"#../##./###/##./#..","\u25B2":"...../..#../.###./#####","\u25BC":"...../#####/.###./..#..","\u2665":"#.#/###/###/.#.","\u26A1":"..#/.#./###/.#./#..","\u25C6":".../.#./###/.#.","\u2022":".../.../#","\xD7":".../#.#/.#./#.#","\u2713":".../..#/#.#/.#.","\uE002":"#../##./###/##./#..",'"':"#.#/#.#","#":"#.#/###/#.#/###/#.#",$:".##/##./.#./.##/##.","&":".#./#.#/.#./#.#/.##",";":"./#/./#/#","@":".##./#..#/#.##/#.../.###","\\":"#../#../.#./..#/..#","^":".#./#.#","`":"#./.#","{":".#/.#/#./.#/.#","|":"#/#/#/#/#","}":"#./#./.#/#./#.","~":"..../..../.#.#/#.#.","\u2190":"..#../.#.../#####/.#.../..#..","\u2192":"..#../...#./#####/...#./..#..","\u2191":"..#../.###./#.#.#/..#../..#..","\u2193":"..#../..#../#.#.#/.###./..#..","\u2026":"...../...../...../...../#.#.#","\u2013":"..../..../####","\u2014":"....../....../######","\u2018":".#/##","\u2019":"##/#.","\u201C":".#.#/####","\u201D":"####/#.#.","\xB0":".#./#.#/.#.","\xB7":"././#","\u2212":".../.../###","\xF7":".#./.../###/.../.#.","\xB1":".#./###/.#./.../###"},bp={"\u201A":",","\u201E":'"',"\u2032":"'","\u2033":'"',"\u2010":"-","\u2011":"-","\u2012":"-","\u2015":"\u2014","\u2039":"<","\u203A":">","\xAB":"<","\xBB":">","\u2715":"\xD7","\u2716":"\xD7","\u2219":"\xB7","\xB4":"'",\u02BC:"\u2019"};function v0(t,e){t.set(160,{bits:null,w:0,h:0,adv:e,yo:0});for(let[n,a]of Object.entries(bp)){let r=t.get(a.charCodeAt(0));r&&!t.has(n.charCodeAt(0))&&t.set(n.charCodeAt(0),r)}}function Ha(t,e=0){let n=t.split("/"),a=0;for(let i of n)i.length>a&&(a=i.length);let r=0;for(;r<n.length-1&&!n[r].includes("#");)r++;let o=n.length-r,s=new Uint8Array(a*o);for(let i=0;i<o;i++){let l=n[r+i];for(let c=0;c<l.length;c++)l.charCodeAt(c)===35&&(s[i*a+c]=1)}return{bits:s,w:a,h:o,adv:a+1,yo:e+r}}function _p(t){let e=t.w+1,n=t.h,a=t.bits,r=new Uint8Array(e*n);for(let o=0;o<n;o++)for(let s=0;s<t.w;s++)a[o*t.w+s]&&(r[o*e+s]=1,r[o*e+s+1]=1);return{bits:r,w:e,h:n,adv:e+1,yo:t.yo}}function Va(t,e,n){for(let a of t.split(" "))a.length===2&&n.set(a.charCodeAt(0)<<16|a.charCodeAt(1),e)}var _0="LT LV LY TA AT AV VA AY YA TJ FA PA FJ PJ VJ YJ WA AW T. T, Y. Y, V. V, P. P, F. F, W. W, 7. 7, L' A' 'A /A A\\ T- -T Y- -Y",vp="lt lv ly ta at av va ay ya tj fa pa fj pj Ta Tc Td Te Tg To Tq Ts Va Ya Fa Pa Ty Tu Tr Tm Tn t. t, y. y, v. v, p. p, f. f, r. r,";function kp(){let t=new Map;for(let[n,a]of Object.entries(yp))t.set(n.charCodeAt(0),Ha(a));for(let[n,a]of Object.entries(Mp))t.set(n.charCodeAt(0),Ha(a,2));let e=new Map;return Va(_0,-1,e),Va(vp,-1,e),Va("L'",-2,e),v0(t,4),{name:"ui",height:7,lineHeight:10,space:4,glyphs:t,kern:e,missing:Ha("####/#..#/#..#/#..#/#..#/#..#/####"),scale:1}}function Ap(t){let e=new Map;for(let[a,r]of t.glyphs)a>=97&&a<=122||e.set(a,_p(r));for(let[a,r]of Object.entries(wp))e.set(a.charCodeAt(0),Ha(r));for(let a=97;a<=122;a++)e.set(a,e.get(a-32));let n=new Map;return Va(_0,-1,n),Va(_0.toLowerCase(),-1,n),v0(e,5),{name:"bold",height:7,lineHeight:11,space:5,glyphs:e,kern:n,missing:Ha("#####/#...#/#...#/#...#/#...#/#...#/#####"),scale:1}}function Tp(){let t=new Map;for(let[n,a]of Object.entries(gp))t.set(n.charCodeAt(0),Ha(a));for(let n=97;n<=122;n++)t.set(n,t.get(n-32));let e=new Map;return Va("LT LY LV TA AT TJ",-1,e),Va("lt ly lv ta at tj",-1,e),v0(t,3),{name:"tiny",height:5,lineHeight:7,space:3,glyphs:t,kern:e,missing:Ha("###/#.#/#.#/#.#/###"),scale:1}}var k0=kp(),xh=Ap(k0),yh=Tp();fe();function A0(t){return Math.max(1,Math.round(Te(t).k))}var Mh=new WeakMap;function wh(t,e=A0(t)){let n=Math.max(1,Math.round(e));if(n===1)return t;let a=Mh.get(t);a||Mh.set(t,a=new Map);let r=a.get(n);return r||(r={unit:n,base:t,get width(){return Math.floor((t.width??Ln().w)/n)},get height(){return Math.floor((t.height??Ln().h)/n)},rect:(o,s,i,l,c,f)=>t.rect(o*n,s*n,i*n,l*n,c,f),px:(o,s,i,l)=>t.rect(Math.round(o)*n,Math.round(s)*n,n,n,i,l),bitmap:(o,s,i,l,c,f,u,d=1)=>t.bitmap(o,s,i,Math.round(l)*n,Math.round(c)*n,f,u,d*n),clip:(o,s,i,l)=>t.clip(o*n,s*n,i*n,l*n),unclip:()=>t.unclip()},a.set(n,r)),r}var gh=Object.freeze({ink:789518,fill:1842208,fillAlpha:.94,cell:2500139,frame:9211028,frameLo:5921378,inner:1118484,text:14606050,textHi:16777215,textDim:10132130,textOff:6052964,accent:13684952,barFrom:6974066,barTo:11842748,ghost:15790320,keyCap:12895436,keyLip:8026754,keyLegend:1842208});function zp(t={}){let e={...gh,...t},n={window:{fill:e.fill,fillAlpha:e.fillAlpha,frame:e.frame,frameLo:e.frameLo,inner:e.inner,cut:1,ornament:!0,accent:e.accent},tag:{fill:e.fill,fillAlpha:e.fillAlpha,frame:e.frame,frameLo:e.frameLo,inner:null,cut:1},cell:{fill:e.cell,frame:e.frameLo,inner:null,cut:1},strip:{fill:e.fill,fillAlpha:Math.min(e.fillAlpha,.86),frame:e.frame,frameLo:e.frame,inner:null,cut:0},...t.panels??{}};return{...e,font:t.font??k0,fontBold:t.fontBold??xh,fontTiny:t.fontTiny??yh,shadow:t.shadow===void 0?e.ink:t.shadow,panels:n,keyLabels:{left:"\u2190",right:"\u2192",up:"\u2191",down:"\u2193",confirm:"Z",cancel:"X",pause:"ESC",...t.keyLabels??{}},actions:{up:"up",down:"down",left:"left",right:"right",confirm:"confirm",cancel:"cancel",...t.actions??{}},cursor:t.cursor??"\uE002"}}var L6=zp();function vi(t,e={}){let n=t.split("/"),a=n.length,r=0;for(let i of n)i.length>r&&(r=i.length);let o=new Map;for(let i=0;i<a;i++){let l=n[i];for(let c=0;c<l.length;c++){let f=l[c];if(f==="."||f===" ")continue;let u=o.get(f);u||(u=new Uint8Array(r*a),o.set(f,u)),u[i*r+c]=1}}let s=[];for(let[i,l]of o){let c=e[i]!==void 0?e[i]:e["#"]!==void 0?e["#"]:gh.text;s.push({bits:l,color:c})}return{w:r,h:a,layers:s}}var R6=Object.freeze({heart:vi(".##.##./#######/#######/.#####./..###../...#..."),diamond:vi("..#../.###./#####/.###./..#.."),more:vi("#####/.###./..#.."),cursor:vi("#.../##../###./####/###./##../#..."),marker:vi(".###./#####/##.##/#####/.###.")});fe();var T0=new WeakMap;function bh(t){return!!t&&typeof t.startRendering=="function"}function pe(t,e){let n=e.context;if(!bh(n)){t.connect(e);return}let a=T0.get(e);if(!a){T0.set(e,e),t.connect(e);return}let r=n.createGain();r.connect(a),t.connect(r),T0.set(e,r)}var _h=new WeakMap;function kh(t){let e=_h.get(t);if(e)return e;let n=Math.floor(t.sampleRate);e=t.createBuffer(1,n,t.sampleRate);let a=e.getChannelData(0),r=kr(24301);for(let o=0;o<n;o++)a[o]=r()*2-1;return _h.set(t,e),e}function an(t,e,n,a,r,o,s,i,l=.004){let c=t.createOscillator(),f=t.createGain();return c.type=n,c.frequency.setValueAtTime(Math.max(1,r),a),o!==r&&c.frequency.exponentialRampToValueAtTime(Math.max(1,o),a+s),f.gain.setValueAtTime(0,a),f.gain.linearRampToValueAtTime(i,a+l),f.gain.exponentialRampToValueAtTime(8e-4,a+s),pe(c,f),pe(f,e),c.start(a),c.stop(a+s+.02),c}function Nn(t,e,n,a,r,o,s,i,l,c=.003,f=0){let u=t.createBufferSource(),d=t.createBiquadFilter(),p=t.createGain();u.buffer=kh(t),u.loop=!0,d.type=n,d.Q.value=s,d.frequency.setValueAtTime(Math.max(10,r),a),o!==r&&d.frequency.exponentialRampToValueAtTime(Math.max(10,o),a+i),p.gain.setValueAtTime(0,a),p.gain.linearRampToValueAtTime(l,a+c),p.gain.exponentialRampToValueAtTime(8e-4,a+i),pe(u,d),pe(d,p),pe(p,e),u.start(a,f%.9),u.stop(a+i+.02)}var z0={jump(t,e,n,a,r){return an(t,e,"square",n,250*a,540*a,.1,.1*r),an(t,e,"triangle",n,500*a,1080*a,.08,.1*r),.12},land(t,e,n,a,r){return an(t,e,"sine",n,130*a,48*a,.14,.5*r,.002),Nn(t,e,"lowpass",n,900,220,.7,.07,.22*r),.16},land_hard(t,e,n,a,r){return an(t,e,"sine",n,110*a,36*a,.24,.7*r,.002),Nn(t,e,"lowpass",n,1600,180,.7,.16,.4*r),.26},whoosh(t,e,n,a,r){return Nn(t,e,"bandpass",n,700*a,3200*a,1.4,.17,.5*r,.03,.31),.19},hit(t,e,n,a,r){return Nn(t,e,"highpass",n,900,2400,.7,.07,.42*r,.001,.12),an(t,e,"square",n,210*a,80*a,.09,.22*r,.001),an(t,e,"sine",n,95*a,50*a,.12,.4*r,.001),.13},hurt(t,e,n,a,r){let o=an(t,e,"sawtooth",n,330*a,110*a,.28,.2*r,.004),s=t.createOscillator(),i=t.createGain();return s.frequency.value=28,i.gain.value=26,pe(s,i),i.connect(o.frequency),s.start(n),s.stop(n+.3),Nn(t,e,"bandpass",n,1200,400,1,.16,.22*r,.002,.5),.3},pickup(t,e,n,a,r){return an(t,e,"sine",n,1175*a,1175*a,.22,.2*r,.002),an(t,e,"sine",n+.06,1760*a,1760*a,.32,.2*r,.002),an(t,e,"triangle",n+.06,3520*a,3520*a,.14,.05*r,.002),.4},ignite(t,e,n,a,r){return Nn(t,e,"bandpass",n,240,2600,.9,.55,.45*r,.12,.2),an(t,e,"sine",n,196*a,392*a,.7,.22*r,.15),an(t,e,"sine",n+.22,784*a,784*a,.5,.12*r,.01),an(t,e,"sine",n+.3,1175*a,1175*a,.5,.1*r,.01),.85},ui_move(t,e,n,a,r){return an(t,e,"triangle",n,700*a,700*a,.045,.22*r,.002),.06},ui_select(t,e,n,a,r){return an(t,e,"triangle",n,660*a,660*a,.06,.22*r,.002),an(t,e,"triangle",n+.055,990*a,990*a,.12,.22*r,.002),.19},ui_back(t,e,n,a,r){return an(t,e,"triangle",n,560*a,560*a,.06,.2*r,.002),an(t,e,"triangle",n+.055,392*a,392*a,.12,.2*r,.002),.19},dash(t,e,n,a,r){return Nn(t,e,"bandpass",n,500,2600,.8,.2,.5*r,.012,.66),an(t,e,"sawtooth",n,420*a,140*a,.16,.08*r,.004),.22},step(t,e,n,a,r){return Nn(t,e,"lowpass",n,1400*a,500*a,.8,.045,.22*r,.001,.4),.05},blip(t,e,n,a,r){return an(t,e,"square",n,440*a,420*a,.04,.09*r,.002),.05},error(t,e,n,a,r){return an(t,e,"square",n,150*a,140*a,.07,.14*r,.002),an(t,e,"square",n+.1,120*a,110*a,.1,.14*r,.002),.22},death(t,e,n,a,r){return an(t,e,"sawtooth",n,420*a,55*a,.9,.2*r,.006),an(t,e,"sine",n,210*a,40*a,.9,.3*r,.006),Nn(t,e,"lowpass",n,3e3,200,.7,.7,.25*r,.01,.05),.95},splash(t,e,n,a,r){return Nn(t,e,"lowpass",n,3800*a,500*a,.6,.36,.45*r,.006,.77),an(t,e,"sine",n,300*a,90*a,.12,.2*r,.002),.4},growl(t,e,n,a,r){let o=an(t,e,"sawtooth",n,90*a,60*a,.6,.3*r,.05),s=t.createOscillator(),i=t.createGain();return s.frequency.value=17,i.gain.value=14,pe(s,i),i.connect(o.frequency),s.start(n),s.stop(n+.62),Nn(t,e,"lowpass",n,500,260,1,.5,.2*r,.05,.6),.62},explosion(t,e,n,a,r){return Nn(t,e,"lowpass",n,2400*a,120*a,.8,.9,.7*r,.004,.1),an(t,e,"sine",n,90*a,30*a,.7,.8*r,.003),Nn(t,e,"highpass",n,2500,1200,.7,.08,.3*r,.001,.45),.95},generic(t,e,n,a,r){return an(t,e,"sine",n,520*a,480*a,.08,.2*r,.003),.1}},U6=Object.freeze(Object.keys(z0)),vh={land_soft:["land",1],land_heavy:["land_hard",1],double_jump:["jump",1.5],wall_jump:["jump",1.18],swing:["whoosh",1],swish:["whoosh",1.2],throw:["whoosh",1.3],flap:["whoosh",.6],gust:["whoosh",.4],footstep:["step",1],footstep_stone:["step",1.2],footstep_metal:["step",1.6],footstep_wood:["step",1],footstep_soft:["step",.8],footstep_water:["splash",2.2],ladder_step:["step",1.4],break:["hit",.8],smash:["hit",.7],crumble:["hit",.6],coin:["pickup",1.2],save:["pickup",.75],power_on:["ignite",1],power_up:["ignite",1.3],ui_pause:["ui_select",.75],ui_open:["ui_select",1.25],ui_close:["ui_back",1],splash_in:["splash",1],splash_out:["splash",1.3],drip:["pickup",2.2],thunder:["explosion",.5],boom:["explosion",1],roar:["growl",.8],creak:["growl",1.8]};var Fp=[[/step|foot/,"step",1],[/jump|bounce|boing|hop/,"jump",1],[/land|thud|drop/,"land",1],[/explo|boom|blast|thunder/,"explosion",1],[/swing|whip|swish|whoosh|throw|gust|flap|puff|vent|slash|swipe/,"whoosh",1],[/hit|smash|break|clank|fire|impact|punch|slam|knock/,"hit",1],[/hurt|pain|damage/,"hurt",1],[/pickup|chime|coin|gem|collect|get|recover|read/,"pickup",1],[/ignite|light|power|burn|activate/,"ignite",1],[/select|confirm|open/,"ui_select",1],[/back|cancel|close/,"ui_back",1],[/^ui|move|tick|hover/,"ui_move",1],[/dash|charge|rush/,"dash",1],[/die|death/,"death",1],[/splash|water|drip|swim/,"splash",1],[/blip|talk|voice/,"blip",1],[/fail|error|deny/,"error",1],[/roar|growl|rumble|creak/,"growl",1]],S0=new Map;function Ah(t){let e=S0.get(t);if(e)return e;let n=t.replace(/-/g,"_");if(n!==t)return e=Ah(n),S0.set(t,e),e;if(z0[t])e=[t,1];else if(vh[t])e=vh[t];else{for(let[a,r,o]of Fp)if(a.test(t)){e=[r,o];break}if(!e){let a=0;for(let r=0;r<t.length;r++)a=a*31+t.charCodeAt(r)>>>0;e=["generic",.7+a%13/12]}}return S0.set(t,e),e}function Ts(t,e,n,a){let[r,o]=Ah(n),s=a&&a.gain!==void 0?a.gain:1;if(s<=0)return 0;let i=o*(a&&a.pitch!==void 0?a.pitch:1),l=Math.max(t.currentTime,a&&a.when!==void 0?a.when:0)+.001;return z0[r](t,e,l,i,s)}var ki={hum:["lowpass",260,1.2,.14,55,0,0],machine:["lowpass",320,1.5,.18,48,3.3,80],rain:["highpass",2400,.5,.12,0,0,0],wind:["bandpass",520,.8,.16,0,.13,320],water:["lowpass",900,.7,.12,0,.4,260],fire:["bandpass",1300,.6,.1,0,7,500],default:["lowpass",800,.6,.1,0,0,0]},Lp=Object.freeze(Object.keys(ki).filter(t=>t!=="default"));function Rp(t){if(ki[t])return ki[t];let e=t.replace(/-/g,"_");for(let n of Lp)if(e.includes(n))return ki[n];return ki.default}function Th(t,e,n,a){let[r,o,s,i,l,c,f]=Rp(n),u=(a&&a.gain!==void 0?a.gain:1)*i,d=t.currentTime+.001,p=t.createBufferSource(),x=t.createBiquadFilter(),F=t.createGain();p.buffer=kh(t),p.loop=!0,x.type=r,x.frequency.value=o,x.Q.value=s,F.gain.setValueAtTime(0,d),F.gain.linearRampToValueAtTime(u,d+.08),pe(p,x),pe(x,F),pe(F,e),p.start(d);let _=null;if(l>0){_=t.createOscillator();let m=t.createGain();_.type="triangle",_.frequency.value=l,m.gain.value=.5,pe(_,m),pe(m,F),_.start(d)}let g=null;if(c>0){g=t.createOscillator();let m=t.createGain();g.frequency.value=c,m.gain.value=f,pe(g,m),m.connect(x.frequency),g.start(d)}let S=!1;return{stop(m=.1){if(S)return;S=!0;let h=t.currentTime;F.gain.cancelScheduledValues(h),F.gain.setTargetAtTime(0,h,Math.max(.005,m/4)),p.stop(h+m+.05),_&&_.stop(h+m+.05),g&&g.stop(h+m+.05)}}}var Ip={c:0,d:2,e:4,f:5,g:7,a:9,b:11};function Sh(t){if(typeof t=="number")return t;let e=/^([A-Ga-g])([#b]?)(-?\d)$/.exec(String(t).trim());if(!e)throw new Error(`note "${t}" is not a note (C4, F#3, Bb2 or a MIDI number)`);let n=Ip[e[1].toLowerCase()]+(e[2]==="#"?1:e[2]==="b"?-1:0);return(Number(e[3])+1)*12+n}var Eh=t=>440*Math.pow(2,(Sh(t)-69)/12);function Fa(t,e,n,a,r,o){let s=t.createGain();return s.gain.setValueAtTime(0,e),s.gain.linearRampToValueAtTime(a,e+n),r>n&&s.gain.setValueAtTime(a,e+r),s.gain.setTargetAtTime(0,Math.max(e+n,e+r),o/4),s}function fr(t,e,n,a,r,o,s=0){let i=t.createOscillator();return i.type=n,i.frequency.setValueAtTime(Math.max(1,a),r),s&&i.detune.setValueAtTime(s,r),pe(i,e),i.start(r),i.stop(o),i}var E0={pluck:{len:.3,play(t,e,n,a,r,o){let i=n+r+.18,l=t.createBiquadFilter();l.type="lowpass",l.Q.value=2,l.frequency.setValueAtTime(Math.min(16e3,a*8),n),l.frequency.exponentialRampToValueAtTime(Math.max(80,a*1.5),n+r+.18);let c=Fa(t,n,.004,.16*o,.02,r+.18);return pe(l,c),pe(c,e),fr(t,l,"sawtooth",a,n,i+.05),fr(t,l,"triangle",a*2,n,i+.05),r+.18}},bass:{len:.28,play(t,e,n,a,r,o){let i=n+r+.08,l=t.createBiquadFilter();l.type="lowpass",l.Q.value=4,l.frequency.setValueAtTime(Math.min(4e3,a*6),n),l.frequency.exponentialRampToValueAtTime(Math.max(60,a*2),n+Math.min(.2,r));let c=Fa(t,n,.006,.22*o,r,.08);return pe(l,c),pe(c,e),fr(t,l,"sawtooth",a,n,i+.05),fr(t,c,"sine",a/2,n,i+.05),r+.08}},lead:{len:.25,play(t,e,n,a,r,o){let i=n+r+.06,l=Fa(t,n,.01,.09*o,r,.06);pe(l,e);let c=fr(t,l,"square",a,n,i+.05),f=t.createOscillator(),u=t.createGain();return f.frequency.value=5.5,u.gain.setValueAtTime(0,n),u.gain.linearRampToValueAtTime(a*.012,n+Math.min(.3,r)),pe(f,u),u.connect(c.frequency),f.start(n),f.stop(i+.05),r+.06}},pad:{len:1.2,play(t,e,n,a,r,o){let i=n+r+.6,l=t.createBiquadFilter();l.type="lowpass",l.Q.value=.7,l.frequency.value=Math.min(6e3,a*3);let c=Fa(t,n,Math.min(.35,r*.4),.07*o,r,.6);return pe(l,c),pe(c,e),fr(t,l,"sawtooth",a,n,i+.05,-7),fr(t,l,"sawtooth",a,n,i+.05,7),r+.6}},bell:{len:.1,play(t,e,n,a,r,o){let s=1.4+r,i=n+s,l=Fa(t,n,.002,.14*o,.002,s);pe(l,e);let c=Fa(t,n,.002,.06*o,.002,s*.4);return pe(c,e),fr(t,l,"sine",a,n,i+.05),fr(t,c,"sine",a*2.76,n,i+.05),s}},organ:{len:.4,play(t,e,n,a,r,o){let i=n+r+.05,l=Fa(t,n,.01,.08*o,r,.05);return pe(l,e),fr(t,l,"sine",a,n,i+.05),fr(t,l,"sine",a*2,n,i+.05),fr(t,l,"triangle",a/2,n,i+.05),r+.05}},bowed:{len:.6,play(t,e,n,a,r,o){let i=n+r+.16,l=t.createBiquadFilter();l.type="lowpass",l.Q.value=1.2,l.frequency.value=Math.min(9e3,a*5);let c=t.createBiquadFilter();c.type="peaking",c.frequency.value=900,c.Q.value=1.4,c.gain.value=5;let f=Fa(t,n,Math.min(.09,r*.3),.1*o,r,.16);pe(l,c),pe(c,f),pe(f,e);let u=fr(t,l,"sawtooth",a,n,i+.05),d=fr(t,l,"sawtooth",a,n,i+.05,4),p=t.createOscillator(),x=t.createGain();return p.frequency.value=5.2,x.gain.setValueAtTime(0,n),x.gain.setValueAtTime(0,n+Math.min(.15,r*.5)),x.gain.linearRampToValueAtTime(a*.009,n+Math.min(.4,r)),pe(p,x),x.connect(u.frequency),x.connect(d.frequency),p.start(n),p.stop(i+.05),Nn(t,f,"bandpass",n,a*3,a*3,1.5,r+.16*.5,.05,Math.min(.08,r*.3)),r+.16}},kick:{len:.25,play(t,e,n,a,r,o){let s=a>0?a:140;return an(t,e,"sine",n,s,s*.32,r,.75*o,.002),Nn(t,e,"lowpass",n,2400,300,.7,.03,.2*o,.001),r}},snare:{len:.16,play(t,e,n,a,r,o){return Nn(t,e,"bandpass",n,2600,1400,.8,r,.45*o,.001,.4),an(t,e,"triangle",n,a>0?a:200,(a>0?a:200)*.7,r*.6,.25*o,.001),r}},clap:{len:.14,play(t,e,n,a,r,o){let s=a>0?a:1500;for(let i=0;i<3;i++)Nn(t,e,"bandpass",n+i*.011,s,s,1.1,.02,.38*o,.001,.13*i);return Nn(t,e,"bandpass",n+.03,s,s*.7,.9,r,.2*o,.002,.5),r+.03}},hat:{len:.05,play(t,e,n,a,r,o){return Nn(t,e,"highpass",n,a>0?a:7e3,a>0?a:7e3,.9,r,.22*o,.001,.7),r}}},Op=Object.freeze(Object.keys(E0));function zh(t,e,n,a,r={}){let o=E0[n]??E0.pluck,s=Math.max(t.currentTime,r.when??t.currentTime);return o.play(t,e,s,a,Math.max(.01,r.len??o.len),r.gain??1)}var Ss=Math.PI/2,Np=1.5;function ko(t,e,n,a,r){if(t.setValueAtTime(a,e),n<=0){t.setValueAtTime(r,e);return}let o=r>a;for(let s=1;s<=8;s++){let i=s/8,l=o?Math.sin(i*Ss):1-Math.cos(i*Ss);t.linearRampToValueAtTime(a+(r-a)*l,e+n*i)}}function F0(t,e){let n=e,a=e,r=0,o=0;t.value=e;let s={valueAt(i){if(o<=0||i>=r+o)return a;if(i<=r)return n;let l=(i-r)/o,c=a>n?Math.sin(l*Ss):1-Math.cos(l*Ss);return n+(a-n)*c},fade(i,l,c){let f=s.valueAt(l);t.cancelScheduledValues(l),ko(t,l,c,f,i),n=f,a=i,r=l,o=c},get target(){return a}};return s}function L0(t,e,n){let a=e&&n.loopEnd&&n.loopEnd>.1&&n.loopEnd<t?n.loopEnd:t,r=e&&n.loopStart&&n.loopStart>0&&n.loopStart<a-.2?n.loopStart:0,o=e?Math.max(0,Math.min(n.xfade||0,(a-r)/3)):0;return{S:r,E:a,X:o}}function Es(t,e,n,a){let r=t.createGain();pe(r,n);let o=F0(r.gain,0),s=a.rate&&a.rate>0?a.rate:1,i=!!a.loop,l=e.duration,c=a.duration&&a.duration>.05&&a.duration<l?a.duration:l,{S:f,E:u,X:d}=L0(c,i,a),p=(u-d)/s,x=(u-d-f)/s,F=d/s,_=[],g=0,S=!1,m=!1,h=0;function M(E,B,b,V){let j=t.createBufferSource(),I=t.createGain();j.buffer=e,j.playbackRate.value=s,pe(j,I),pe(I,r);let P=1/0;i&&d>0?(B?ko(I.gain,E,F,0,1):I.gain.setValueAtTime(1,E),ko(I.gain,E+V,F,1,0),P=E+V+F+.03,j.start(E,b),j.stop(P)):i?(j.loop=!0,j.loopStart=f,j.loopEnd=u,j.start(E,0)):(j.start(E,0),P=E+l/s+.03),_.push({src:j,g:I,end:P})}return{out:r,fader:o,loop:i,period:x,xfade:F,length:c,stream:!1,get stopped(){return m},done(E){return m?_.length===0||E>_[_.length-1].end:!i&&S&&E>_[0].end},start(E,B,b){S||(S=!0,h=E,o.fade(B,E,b),M(E,!1,0,p),g=E+p)},tick(E){if(!(!S||m)){if(i&&d>0)for(g<E&&(g=E+.02);g-E<Np;)M(g,!0,f,x),g+=x;for(;_.length>1&&_[0].end<E;)_.shift().g.disconnect()}},stop(E,B){if(m)return;m=!0,o.fade(0,E,B);let b=E+B+.05;for(let V of _){try{V.src.stop(b)}catch{}V.end=Math.min(V.end,b)}},dispose(){for(let E of _)E.g.disconnect();_.length=0,r.disconnect()},position(E){if(!S)return 0;let B=E-h;return B<p||x<=0?B*s:f+(B-p)%x*s},pause(){},resume(){}}}var zs=new WeakMap,R0=new WeakMap;function Dp(t){let e=zs.get(t),n=e&&e.pop();if(!n){let a=new Audio;a.preload="auto";let r=t.createMediaElementSource(a),o=t.createGain();pe(r,o),n={el:a,src:r,g:o,until:0,resume:!1},R0.set(t,(R0.get(t)||0)+1)}return n.until=0,n.resume=!1,n.g.gain.cancelScheduledValues(t.currentTime),n.g.gain.value=0,n}function Cp(t,e){e.el.pause(),e.el.removeAttribute("src");try{e.el.load()}catch{}e.g.disconnect();let n=zs.get(t);n||(n=[],zs.set(t,n)),n.push(e)}function Fh(t){let e=zs.get(t);return{made:R0.get(t)||0,idle:e?e.length:0}}function I0(t,e,n,a){let r=t.createGain();pe(r,n);let o=F0(r.gain,0),s=!!a.loop,i=[],l=0,c=!1,f=!1,u=1/0,d=!1,p=!1,x=!1,F=!1,_=!1,g=null;function S(){let I=Dp(t);return I.el.src=e,pe(I.g,r),i.push(I),I}function m(I,P){try{Math.abs(I.el.currentTime-P)>.01&&(I.el.currentTime=P)}catch{}let z=I.el.play();z&&typeof z.catch=="function"&&z.catch(G=>{G&&G.name==="NotAllowedError"&&!x&&!_&&(_=!0,a.onBlocked&&a.onBlocked())})}let h=S(),M=()=>{},y=new Promise(I=>{let P=!1,z=q=>{P||(P=!0,clearTimeout(U),h.el.removeEventListener("canplay",G),h.el.removeEventListener("error",$),F=!q,I(q))};M=z;let G=()=>z(!0),$=()=>z(!1);h.el.addEventListener("canplay",G),h.el.addEventListener("error",$);let U=setTimeout(()=>z(!h.el.error),a.timeout||6e3);h.el.readyState>=3&&z(!0)}),E=()=>a.duration&&a.duration>.05?a.duration:Number.isFinite(h.el.duration)?h.el.duration:0,B=null,b=()=>{if(B)return B;let I=E(),P=L0(I,s,a);return s&&P.X<.05&&(P.X=Math.min(.05,P.E/3)),I>0&&(B=P),P};function V(I){if(p=!1,f||d||x)return;let{S:P,X:z}=b(),G=i[l],$=i[1-l]||S();$.until=0,m($,P),$.g.gain.cancelScheduledValues(I),G.g.gain.cancelScheduledValues(I),ko($.g.gain,I,z,0,1),ko(G.g.gain,I,z,1,0),G.until=I+z+.15,l=i.indexOf($),j.loops++}let j={out:r,fader:o,loop:s,stream:!0,ready:y,get failed(){return F},loops:0,get stopped(){return f},get elements(){return i.length},done(I){return f?I>u:!s&&c&&h.el.ended},start(I,P,z){if(!(c||x)&&(c=!0,o.fade(P,I,z),h.g.gain.setValueAtTime(1,t.currentTime),m(h,0),s)){let G=S(),{S:$}=b();if($>0)try{G.el.currentTime=$}catch{}}},tick(I){if(!c||f||d||x)return;let P=b();for(let $=0;$<i.length;$++){let U=i[$];if(U.until&&I>U.until){U.until=0,U.el.pause();try{U.el.currentTime=P.S}catch{}}}if(!s||p||P.E<=0)return;let z=i[l],G=P.E-P.X-z.el.currentTime;z.el.ended||G<=.02?V(I):G<.3&&(p=!0,g=setTimeout(()=>{g=null,V(t.currentTime)},G*1e3))},stop(I,P){f||(f=!0,g&&(clearTimeout(g),g=null),o.fade(0,I,P),u=I+P+.1)},dispose(){if(!x){x=!0,f=!0,g&&(clearTimeout(g),g=null),M(!1);for(let I of i)Cp(t,I);i.length=0,r.disconnect()}},position(){return c&&i[l]?i[l].el.currentTime:0},pause(){if(!(d||x)){d=!0,g&&(clearTimeout(g),g=null,p=!1);for(let I of i)I.resume=!I.el.paused,I.resume&&I.el.pause()}},resume(){if(!(!d||x)){d=!1;for(let I of i){if(!I.resume)continue;I.resume=!1;let P=I.el.play();P&&typeof P.catch=="function"&&P.catch(()=>{})}}}};return j}var Pp=new Set(["play","stinger","duck","stopv","note"]);async function Fs(t,e){let n=globalThis.OfflineAudioContext;if(typeof n!="function")throw new Error("renderAudioTrace: no OfflineAudioContext (browser only)");let a=e.sampleRate??44100,r=e.from??0,o=Math.max(.05,e.seconds),s=Math.ceil(o*a),i=new n(e.channels??2,s,a),l=Is({context:i,manifest:e.manifestUrl?void 0:e.manifest??{},manifestUrl:e.manifestUrl||void 0,storageKey:null,seed:e.seed,pauseWhenHidden:!1});if(e.volumes)for(let[m,h]of Object.entries(e.volumes))l.setVolume(m,h);await l.unlock(),await l.preloadAsync();let c=128/a,f=new Map;for(let m of t){let h=m.t-r;if(h<0){if(Pp.has(m.op)&&h<-.25)continue;h=0}if(h>=o)continue;let M=Math.floor(h/c+1e-6),y=f.get(M);y||(y=[],f.set(M,y)),y.push(m)}let u=Math.max(c,e.tickEvery??.1);for(let m=u;m<o;m+=u){let h=Math.floor(m/c+1e-6);f.has(h)||f.set(h,[])}let d=new Map,p=new Map,x=m=>{let h=m.id;switch(m.op){case"play":{let M=l.play(h,m.o);M&&m.h!==void 0&&p.set(m.h,M);break}case"stopv":l.stop(p.get(m.h)??0,m.a);break;case"loop":d.set(m.h,l.loop(h,m.o));break;case"hstop":d.get(m.h)?.stop(m.a);break;case"hgain":d.get(m.h)?.setGain(m.a,m.b);break;case"hpos":d.get(m.h)?.setPosition(m.a,m.b);break;case"music":h===null?l.stopMusic(m.a):l.playMusic(h,{fade:m.a});break;case"amb":l.playAmbience(h,{fade:m.a});break;case"scene":l.setScene(h,{fade:m.a});break;case"stinger":l.stinger(h,m.o);break;case"note":l.note(h,m.a,m.o);break;case"duck":l.duck(m.a,m.b,m.c,m.d);break;case"lowpass":l.setLowpass(m.a,m.b);break;case"volume":l.setVolume(h,m.a);break;case"muted":l.setMuted(m.a);break;case"listener":l.setListener(m.a,m.b);break;default:break}},F=async()=>{for(let m=0;m<200&&l.stats().queued>0;m++)await new Promise(h=>setTimeout(h,10))},_=[...f.keys()].sort((m,h)=>m-h),g=f.get(0);if(g){for(let m of g)x(m);l.update(),await F()}for(let m of _){if(m===0)continue;let h=f.get(m);i.suspend(m*c).then(async()=>{for(let M of h)x(M);l.update(),await F(),i.resume()})}let S=await i.startRendering();return l.dispose(),S}async function O0(t,e){let n=e.sampleRate??44100,a=e.from??0,r=Math.max(.05,e.seconds),o=Math.max(0,e.pre??2),s=t.loop>0?r/t.loop:0,i=s>0&&Math.abs(s-Math.round(s))<1e-6,l=i?Math.min(e.xfade??.5,r/4):0,c=a-o,f=a+r+l,u=t.events(c,f,c),d=await Fs(u,{from:0,seconds:f-c,sampleRate:n,manifest:e.manifest,manifestUrl:e.manifestUrl,volumes:e.volumes,seed:e.seed}),p=Math.round(o*n),x=Math.round(r*n),F=Math.round(l*n),_=[];for(let S=0;S<d.numberOfChannels;S++){let m=d.getChannelData(S),h=new Float32Array(x);h.set(m.subarray(p,p+x));for(let M=0;M<F;M++){let y=M/F;h[M]=m[p+M]*y+m[p+x+M]*(1-y)}_.push(h)}return{buffer:{sampleRate:n,numberOfChannels:_.length,length:x,getChannelData:S=>_[S]},seamless:i,xfade:l,events:u.length}}function Ls(t){let e=t.numberOfChannels,n=t.length,a=t.sampleRate,r=44+n*e*2,o=new Uint8Array(r),s=new DataView(o.buffer),i=(f,u)=>{for(let d=0;d<u.length;d++)o[f+d]=u.charCodeAt(d)};i(0,"RIFF"),s.setUint32(4,r-8,!0),i(8,"WAVE"),i(12,"fmt "),s.setUint32(16,16,!0),s.setUint16(20,1,!0),s.setUint16(22,e,!0),s.setUint32(24,a,!0),s.setUint32(28,a*e*2,!0),s.setUint16(32,e*2,!0),s.setUint16(34,16,!0),i(36,"data"),s.setUint32(40,n*e*2,!0);let l=[];for(let f=0;f<e;f++)l.push(t.getChannelData(f));let c=44;for(let f=0;f<n;f++)for(let u=0;u<e;u++){let d=Math.max(-1,Math.min(1,l[u][f]));s.setInt16(c,d<0?Math.round(d*32768):Math.round(d*32767),!0),c+=2}return o}function Rs(t){let e=0,n=0,a=0;for(let r=0;r<t.numberOfChannels;r++){let o=t.getChannelData(r);for(let s=0;s<o.length;s++){let i=Math.abs(o[s]);i>e&&(e=i),n+=i*i,a++}}return{peakDb:e>0?20*Math.log10(e):-1/0,rmsDb:n>0?10*Math.log10(n/a):-1/0}}var K6=1/60;var N0=Object.freeze(["master","music","ambience","sfx","ui"]),Up=Object.freeze({master:1,music:.8,ambience:.8,sfx:1,ui:.9}),Os=24,Bp=6,Ns=8,jp=12,Xp=.5,qp=340,D0=150,Lh=780,Ai=Object.freeze({off:2e4,pause:900,underwater:520}),$p=Object.freeze({music:2,ambience:2}),Gp=16,Rh=.15,Wp=8,Ih=2,Hp=Object.freeze(["jump","land","land_*","step*","hit","hit_*","hurt","pickup","ui_*"]),Vp=()=>({music:{},ambience:{},sfx:{},scenes:{}}),Oh=Object.freeze({id:"",playing:!1,pending:!1,stop(){},setPosition(){},setGain(){}}),Nh=32,Yp=Object.freeze(["x","y","gain","pitch","pan","delay","bus","fadeIn","fade","duck","len"]);function Is(t={}){let e=typeof window<"u"?window:null,n=!!t.context,a=e?e.AudioContext||e.webkitAudioContext:void 0,r=e&&e.location?e.location.search:"",o=!n&&/[?&]mute=1(&|$)/.test(r)||t.muted===!0,s=(n||!!a)&&!o,i=s&&!n&&t.stream!==!1&&!/[?&]audiostream=0(&|$)/.test(r)&&!!e&&typeof e.Audio=="function"&&!!a&&typeof a.prototype.createMediaElementSource=="function",l=t.storageKey===void 0?"pixelcore.audio":t.storageKey,c=new Map,f=new Int16Array(Ns+1);for(let[k,R]of Object.entries(t.voiceBudgets??{})){if(c.size>=Ns)break;c.set(k,c.size+1),f[c.size]=Math.max(1,R|0)}let u=new Int16Array(Ns+1),d=new Array(Ns+1).fill(null),p=kr(t.seed===void 0?658704:t.seed),x=(t.sfxCapMB===void 0?Gp:t.sfxCapMB)*1048576,F=Object.assign({},Up),_=!1;try{if(l&&e&&e.localStorage){let k=JSON.parse(e.localStorage.getItem(l)||"null");if(k&&typeof k=="object"){for(let R of N0)typeof k[R]=="number"&&(F[R]=Math.min(1,Math.max(0,k[R])));_=!!k.muted}}}catch{}let g=t.manifest?Ch(t.manifest).manifest:Vp(),S="",m=!!t.manifest,h=null,M,y={},E=null,B=null,b=1,V=null,j=!1,I=null,P=0,z=0,G=0,$=t.trace===!0||/[?&]audiotrace=1(&|$)/.test(r),U=0,q=0,w=[],v=()=>h?h.currentTime:0;function A(k,R,ot,mt,xt,kt,ae,ie){let le={t:v(),op:k,id:R};if(ot){let en={};for(let sn of Yp)ot[sn]!==void 0&&(en[sn]=ot[sn]);le.o=en}mt!==void 0&&(le.h=mt),xt!==void 0&&(le.a=xt),kt!==void 0&&(le.b=kt),ae!==void 0&&(le.c=ae),ie!==void 0&&(le.d=ie),w.push(le)}function C(k,R){return{id:R,playing:!1,pending:!1,stop(ot=.12){$&&!U&&A("hstop",null,null,k,ot)},setPosition(ot,mt){$&&!U&&A("hpos",null,null,k,ot,mt)},setGain(ot,mt=.05){$&&!U&&A("hgain",null,null,k,ot,mt)}}}let W=new Map,Y=[],H=0,nt=0,T=0,L=1,X=5,Z=null,st=0,At=0,Rt=0,Bt=0,Dt=[],Et=[],et=[];function Ot(k){return/^([a-z]+:)?\/\//i.test(k)||k.startsWith("/")||k.startsWith("data:")||k.startsWith("mem:")?k:S+k}function rt(k,R){let ot=W.get(k);return ot||(ot={url:k,kind:R,data:null,buffer:null,fetching:null,decoding:null,failed:!1,used:0,pins:0,bytes:0,core:!1,set:0,hz:0},W.set(k,ot)),ot}function Lt(k){if(k.data)return Promise.resolve(k.data);if(k.failed||typeof fetch!="function")return Promise.resolve(null);if(!k.fetching){let R=typeof performance<"u"?performance.now():0;k.fetching=fetch(k.url).then(ot=>ot.ok?ot.arrayBuffer():null).then(ot=>(k.fetching=null,!ot||ot.byteLength===0?(k.failed=!0,null):(R&&(X+=(performance.now()-R-X)*.25),k.data=ot,ot)),()=>(k.fetching=null,k.failed=!0,null))}return k.fetching}function zt(k=0){if(n)return h;if(M===void 0){M=null;try{let R=e?e.OfflineAudioContext||e.webkitOfflineAudioContext:void 0;R&&s&&(M=new R(1,1,44100))}catch{M=null}}if(k>0&&k!==44100&&M){let R=vt.get(k);if(R===void 0){R=null;try{R=new M.constructor(1,1,k)}catch{R=null}vt.set(k,R)}if(R)return R}return M||h}let vt=new Map;function Gt(k){if(k.used=++G,k.buffer)return Promise.resolve(k.buffer);let R=zt(k.hz);return k.failed||!R?Promise.resolve(null):(k.decoding||(k.decoding=Lt(k).then(ot=>ot?R.decodeAudioData(ot.slice(0)).then(mt=>mt,()=>(k.failed=!0,null)):null).then(ot=>(k.decoding=null,ot&&(k.buffer=ot,k.kind==="sfx"?(k.bytes=ot.length*ot.numberOfChannels*4,nt+=k.bytes,Wt(k)):wt(k.kind)),ot))),k.decoding)}function wt(k){if(k==="sfx")return;let R=$p[k];for(;;){let ot=0,mt=null;for(let xt of W.values())xt.kind!==k||!xt.buffer||(ot++,xt.pins===0&&(!mt||xt.used<mt.used)&&(mt=xt));if(ot<=R||!mt)return;mt.buffer=null}}function Wt(k){for(;nt>x;){let R=null,ot=!0;for(let mt of W.values()){if(mt.kind!=="sfx"||!mt.buffer||mt.bytes===0||mt.pins>0||mt.core||mt===k)continue;let xt=mt.set===L;(!R||ot&&!xt||xt===ot&&mt.used<R.used)&&(R=mt,ot=xt)}if(!R)return;R.buffer=null,nt-=R.bytes,R.bytes=0,T++}}function Q(){for(;H<3&&Y.length;){let k=Y.shift(),R=W.get(k.url);if(!R||R.buffer||R.failed)continue;H++,(k.decode&&R.kind==="sfx"&&zt()?Gt(R):Lt(R)).then(()=>{H--,Q()})}}function ct(k,R,ot=!0){let mt=rt(k,R);if(mt.buffer||mt.failed||mt.data&&(R!=="sfx"||!ot))return;let xt=Y.find(kt=>kt.url===k);xt?xt.decode=xt.decode||ot:Y.push({url:k,decode:ot}),Q()}let ht=[],lt=[],at=new Map,ut=0,pt=new Float64Array(Nh),gt=0,qt=0;function tt(k,R,ot,mt){for(let xt=0;xt<ot;xt++){let kt=k.createGain(),ae=typeof k.createStereoPanner=="function"?k.createStereoPanner():null;ae?(pe(kt,ae),pe(ae,R)):pe(kt,R),mt.push({gain:kt,pan:ae,src:null,id:"",start:0,end:0,gen:0,wait:-1,cat:0})}}function Nt(){let k=h,R=k.createDynamicsCompressor();R.threshold.value=-6,R.knee.value=6,R.ratio.value=12,R.attack.value=.003,R.release.value=.15,pe(R,k.destination);for(let ot of N0)y[ot]=k.createGain();pe(y.master,R),V=k.createBiquadFilter(),V.type="lowpass",V.frequency.value=Ai.off,V.Q.value=.7,pe(V,y.master),pe(y.music,V),pe(y.ambience,V),pe(y.sfx,y.master),pe(y.ui,y.master),E=k.createGain(),pe(E,y.music),B=k.createGain(),pe(B,y.ambience),tt(k,y.sfx,Os,ht),tt(k,y.ui,Bp,lt),O(0)}function O(k){if(!h)return;let R=h.currentTime;for(let ot of N0){let mt=ot==="master"&&_?0:F[ot];k<=0?y[ot].gain.value=mt:y[ot].gain.setTargetAtTime(mt,R,k)}}function D(){try{l&&e&&e.localStorage&&e.localStorage.setItem(l,JSON.stringify(Object.assign({muted:_},F)))}catch{}}function ft(){return h||!s||(h=t.context||new a({latencyHint:"interactive"}),Nt()),h}let It=()=>!!h&&(n||h.state==="running");function _t(k){let R=null,ot=[],mt=null,xt=null,kt=1.5,ae=0,ie=null,le=Kt=>g[k][Kt],en=()=>k==="music"?E:B,sn=Kt=>({loop:Kt.loop!==!1,xfade:Kt.loopXfade||0,duration:Kt.duration,loopStart:Kt.loopStart,loopEnd:Kt.loopEnd,onBlocked:yn});function yn(){i=!1,mt&&(mt.looper.dispose(),mt=null),R&&R.looper.stream&&(R.looper.dispose(),R=null),ie=null,We()}let ma=(Kt,Ne)=>{let Ye=W.get(Ot(Ne.file));return i&&!!h&&!(Ye&&Ye.buffer)&&Kt!==""};function We(){if(!It()||!m)return;let Kt=h;if(R&&R.id===xt)return;if(!xt){rr(Kt.currentTime,kt);return}let Ne=xt,Ye=le(Ne);if(!Ye){rr(Kt.currentTime,kt);return}if(ie===Ne)return;ie=Ne;let Ar=++ae,Jn=Ye.gain===void 0?1:Ye.gain;if(ma(Ne,Ye)){let He;mt&&mt.id===Ne?(He=mt.looper,mt=null):He=I0(Kt,Ot(Ye.file),en(),sn(Ye)),He.ready.then(vn=>{if(ie===Ne&&(ie=null),Ar!==ae||xt!==Ne||!h){He.dispose();return}let Gn=h.currentTime,br=!!R;if(rr(Gn,kt),!vn){He.dispose();return}He.start(Gn+.02,Jn,br?kt:Math.min(kt,.8)),R={id:Ne,looper:He,entry:null}});return}let un=rt(Ot(Ye.file),k);un.pins++,Gt(un).then(He=>{if(un.pins--,ie===Ne&&(ie=null),Ar!==ae||xt!==Ne||!h)return;let vn=h.currentTime,Gn=!!R;if(rr(vn,kt),!He)return;let br=Es(h,He,en(),sn(Ye));un.pins++,br.start(vn+.02,Jn,Gn?kt:Math.min(kt,.8)),R={id:Ne,looper:br,entry:un}})}function rr(Kt,Ne){R&&(R.looper.stop(Kt,Ne),ot.push(R),R=null)}return{get id(){return R?R.id:null},get want(){return xt},get streamed(){return!!R&&R.looper.stream},get elements(){let Kt=mt?mt.looper.elements:0;R&&R.looper.stream&&(Kt+=R.looper.elements);for(let Ne of ot)Ne.looper.stream&&(Kt+=Ne.looper.elements);return Kt},get loops(){return R&&R.looper.stream?R.looper.loops:0},set(Kt,Ne){xt=Kt,kt=Ne,We()},apply:We,warm(Kt){if(!Kt||!It()||R&&R.id===Kt||ie===Kt||mt&&mt.id===Kt)return;let Ne=le(Kt);!Ne||!ma(Kt,Ne)||(mt&&mt.looper.dispose(),mt={id:Kt,looper:I0(h,Ot(Ne.file),en(),sn(Ne))})},tick(Kt){R&&R.looper.tick(Kt);for(let Ne=ot.length-1;Ne>=0;Ne--){let Ye=ot[Ne];Ye.looper.done(Kt)&&(Ye.looper.dispose(),Ye.entry&&Ye.entry.pins--,ot.splice(Ne,1),wt(k))}},position(Kt){return R?R.looper.position(Kt):0},hold(Kt){R&&(Kt?R.looper.pause():R.looper.resume());for(let Ne of ot)Kt?Ne.looper.pause():Ne.looper.resume()},dispose(){R&&R.looper.dispose();for(let Kt of ot)Kt.looper.dispose();mt&&mt.looper.dispose(),R=null,mt=null,ot.length=0}}}let Mt=_t("music"),Tt=_t("ambience"),St=null,Ut=2;function Xt(k){let R=at.get(k);return R||(R={last:-1,variant:-1,urls:null,tokens:1e3,tAt:0,loud:0,loudAt:-1,calls:0,starts:0,limited:0},at.set(k,R)),R}function Qt(k){let R=Xt(k);if(R.urls)return R.urls;let ot=g.sfx[k];if(!ot||!ot.files||!ot.files.length)return null;if(R.urls=ot.files.map(Ot),ot.hz)for(let mt of R.urls)rt(mt,"sfx").hz=ot.hz;return R.urls}function te(k){if(g.sfx[k]||!g.aliases)return k;let R=g.aliases[k];return R===void 0?k:R}let se=null;function ne(k){if(!se){se=new Map;let ot=g.sets;if(ot)for(let mt of Object.keys(ot)){if(mt==="core"||mt==="common")continue;let xt=Vt(ot[mt]);for(let kt of xt)se.has(kt)||se.set(kt,xt)}}let R=se.get(k);if(!(!R||t.preloadSfx===!1))for(let ot=0;ot<R.length;ot++)he(R[ot],!0,!0)}function Vt(k){let R=[];if(!k)return R;let ot=Object.keys(g.sfx);for(let mt of k)if(mt.startsWith("set:")){let xt=g.sets&&g.sets[mt.slice(4)];if(xt&&mt!=="set:core"&&mt!=="set:common")for(let kt of Vt(xt.filter(ae=>!ae.startsWith("set:"))))R.includes(kt)||R.push(kt)}else if(mt.startsWith("category:")){let xt=mt.slice(9);for(let kt of ot)g.sfx[kt].category===xt&&!R.includes(kt)&&R.push(kt)}else if(mt.endsWith("*")){let xt=mt.slice(0,-1);for(let kt of ot)kt.startsWith(xt)&&!R.includes(kt)&&R.push(kt)}else g.sfx[mt]&&!R.includes(mt)&&R.push(mt);return R}function ye(){if(!(!s||t.preloadSfx===!1||!m))for(let k of Vt(g.sets&&g.sets.core||Hp)){let R=Qt(k);if(R)for(let ot of R)rt(ot,"sfx").core=!0,ct(ot,"sfx")}}function we(k,R){let ot=M?44100:h?h.sampleRate:44100,mt=0;for(let xt of W.values())(xt.core||xt.pins>0)&&(mt+=xt.bytes);for(let xt of k){let kt=Qt(xt),ae=g.sfx[xt];if(kt){if(Ft(ae)){R&&he(xt,!0,!1);continue}for(let ie=0;ie<kt.length;ie++){let le=rt(kt[ie],"sfx");R&&(le.set=L),!le.core&&(mt+=le.bytes||(ae.durations&&ae.durations[ie]?ae.durations[ie]:1)*(ae.hz||ot)*4,ct(kt[ie],"sfx",R&&mt<=x))}}}}function be(k){let R=g.scenes[k];return Vt(g.sets&&g.sets.common).concat(Vt(R&&R.sfx)).filter((ot,mt,xt)=>xt.indexOf(ot)===mt)}function Se(k){if(!s||t.preloadSfx===!1||!m)return;L++,we(be(k),!0);let R=g.sets;if(R)for(let ot of Object.keys(R))ot!=="core"&&ot!=="common"&&we(Vt(R[ot]),!1);Wt(null)}function $e(k,R){let ot=k-P,mt=R-z;ve=ot/qp,ve<-1?ve=-1:ve>1&&(ve=1);let xt=Math.sqrt(ot*ot+mt*mt);if(xt<=D0)de=1;else if(xt>=Lh)de=0;else{let kt=1-(xt-D0)/(Lh-D0);de=kt*kt}}let ve=0,de=1;function Pe(k,R,ot,mt,xt){let kt=null,ae=null,ie=null,le=null,en=0;u.fill(0),d.fill(null);for(let sn=0;sn<k.length;sn++){let yn=k[sn];if(yn.end<=mt){kt||(kt=yn);continue}(!ie||yn.start<ie.start)&&(ie=yn),yn.id===R&&(en++,(!ae||yn.start<ae.start)&&(ae=yn)),yn.cat>0&&yn.id!==""&&(u[yn.cat]++,(!d[yn.cat]||yn.start<d[yn.cat].start)&&(d[yn.cat]=yn),(!le||yn.start<le.start)&&(le=yn))}if(en>=ot&&ae&&(ae.cat>0&&(u[ae.cat]--,d[ae.cat]===ae&&(d[ae.cat]=null)),ae===le&&(le=null),Le(ae,mt)),xt>0&&u[xt]>=f[xt]&&d[xt]){let sn=d[xt];sn===le&&(le=null),Le(sn,mt)}if(!kt&&ie){let sn=le||ie;if(Le(sn,mt),sn.src)try{sn.src.stop(mt)}catch{}kt=sn}return kt}function Le(k,R){if(k.gain.gain.cancelScheduledValues(R),k.gain.gain.setTargetAtTime(0,R,.006),k.src)try{k.src.stop(R+.04)}catch{}k.end=R+.04,k.wait=-1,k.id=""}function Ht(k,R,ot,mt){let kt=h.createBufferSource();kt.buffer=R,kt.playbackRate.value=mt,pe(kt,k.gain),kt.start(ot),k.src=kt,k.end=ot+R.duration/mt+.02}let Fe=(k,R)=>{k.length<40&&!k.includes(R)&&k.push(R)},J=new Map,Ft=k=>!!k&&k.stream===!0&&i&&!!h;function $t(k,R){let ot=J.get(k);if(!ot){let mt=h,xt=new Audio;xt.preload="auto",xt.preservesPitch=!1,xt.src=Ot(R.files[0]);let kt=mt.createMediaElementSource(xt),ae=mt.createGain(),ie=typeof mt.createStereoPanner=="function"?mt.createStereoPanner():null;pe(kt,ae),ie?(pe(ae,ie),pe(ie,y.sfx)):pe(ae,y.sfx),ot={el:xt,src:kt,g:ae,pan:ie},J.set(k,ot)}return ot}function Zt(k,R,ot,mt,xt,kt){let ae=$t(k,R);ae.g.gain.cancelScheduledValues(kt),ae.g.gain.setValueAtTime(ot,kt),ae.pan&&ae.pan.pan.setValueAtTime(mt,kt);try{ae.el.currentTime=0}catch{}ae.el.playbackRate=xt;let ie=ae.el.play();ie&&typeof ie.catch=="function"&&ie.catch(le=>{if(!le||le.name==="AbortError")return;R.stream=!1,Jt++;let en=at.get(k);en&&(en.last=-1,en.tokens+=1),Ds.gain=ot/(R.gain!==void 0?R.gain:1),Ds.pan=mt,Ds.pitch=xt,ue(k,Ds)})}let Jt=0;function he(k,R,ot){let mt=g.sfx[k];if(Ft(mt)){R&&It()&&$t(k,mt);return}let xt=Qt(k);if(xt)for(let kt=0;kt<xt.length;kt++)ot&&(rt(xt[kt],"sfx").set=L),ct(xt[kt],"sfx",R)}function ue(k,R){let ot=++q;$&&!U&&A("play",k,R,ot);let mt=Yt(k,R);return mt&&$&&xe.set(mt,ot),mt}let xe=new Map;function Yt(k,R){if(!It())return 0;let ot=h,mt=ot.currentTime;g.sfx[k]===void 0&&(k=te(k));let xt=g.sfx[k],kt=Xt(k);kt.calls++;let ae=xt&&xt.cooldown!==void 0?xt.cooldown:.02;if(mt-kt.last<ae)return kt.limited++,ut++,0;let ie=R&&R.pan!==void 0?R.pan:0,le=1;if(R&&R.x!==void 0&&R.y!==void 0&&($e(R.x,R.y),ie=ve,le=de,le<=.002))return 0;let en=xt&&xt.rate!==void 0?xt.rate:jp;if(en>0){let un=xt&&xt.burst!==void 0?xt.burst:en<6?2:3,He=kt.tokens+(mt-kt.tAt)*en;He>un&&(He=un);let vn=(R&&R.gain!==void 0?R.gain:1)*le;if(mt-kt.loudAt>.6&&(kt.loud=0),kt.tokens=He,kt.tAt=mt,He<1||He<2&&vn<kt.loud*Xp)return kt.limited++,ut++,0;kt.tokens=He-1,vn>=kt.loud&&(kt.loud=vn,kt.loudAt=mt)}if(Ft(xt)){kt.last=mt,kt.starts++;let un=(xt.gain!==void 0?xt.gain:1)*(R&&R.gain!==void 0?R.gain:1)*le,He=R&&R.pitch!==void 0?R.pitch:1;return xt.pitchVar&&(He*=1+(p()*2-1)*xt.pitchVar),un*=1+(p()*2-1)*(xt.gainVar!==void 0?xt.gainVar:.05),Zt(k,xt,un,ie,He,mt),0}let yn=R&&R.bus==="ui"||xt&&xt.bus==="ui"||(!R||!R.bus)&&k.startsWith("ui_")?lt:ht,ma=xt&&xt.category?c.get(xt.category)??0:0,We=Pe(yn,k,xt&&xt.max!==void 0?xt.max:3,mt,ma);if(!We)return 0;kt.last=mt,kt.starts++;let rr=mt+(R&&R.delay?R.delay:0),Kt=(xt&&xt.gain!==void 0?xt.gain:1)*(R&&R.gain!==void 0?R.gain:1)*le,Ne=R&&R.pitch!==void 0?R.pitch:1;xt&&xt.pitchVar&&(Ne*=1+(p()*2-1)*xt.pitchVar),Kt*=1+(p()*2-1)*(xt&&xt.gainVar!==void 0?xt.gainVar:.05);let Ye=null,Ar=null,Jn=Qt(k);if(Jn){let un=Jn.length===1?0:Math.floor(p()*Jn.length);Jn.length>1&&un===kt.variant&&(un=(un+1)%Jn.length);let He=rt(Jn[un],"sfx");if(He.buffer)Ye=He.buffer,He.used=++G;else if(!He.failed){for(let Gn=0;Gn<Jn.length&&!Ye;Gn++){let br=W.get(Jn[Gn]);br&&br.buffer&&(Ye=br.buffer,br.used=++G,un=Gn)}ne(k);let vn=Gt(He);!Ye&&!n&&(He.data||X<60)&&(Ar=vn)}kt.variant=un,xt.gains&&xt.gains[un]!==void 0&&(Kt*=xt.gains[un])}else xt||Fe(Dt,k);if(We.gen++,We.id=k,We.start=mt,We.wait=-1,We.cat=ma,We.gain.gain.cancelScheduledValues(mt),We.gain.gain.setValueAtTime(Kt,mt),We.pan&&We.pan.pan.setValueAtTime(ie,mt),Ye)Ht(We,Ye,rr,Ne);else if(Ar){let un=We.gen;We.src=null,We.wait=un,We.end=rr+Rh+.05,st++,Fe(Et,k),Ar.then(He=>{if(!h||We.wait!==un||We.gen!==un)return;We.wait=-1;let vn=h.currentTime,Gn=vn-mt;He&&Gn<=Rh?(Ht(We,He,Math.max(rr,vn),Ne),Gn*1e3>At&&(At=Gn*1e3)):He?(Bt++,We.end=vn):(Rt++,Fe(et,k),We.end=vn+Ts(h,We.gain,k,{pitch:Ne,when:Math.max(rr,vn)})+.03)})}else We.src=null,Rt++,Fe(et,k),We.end=rr+Ts(ot,We.gain,k,{pitch:Ne,when:rr})+.03;return((yn===lt?Os:0)+yn.indexOf(We)+1)*65536+(We.gen&65535)}function Ge(k,R=.03){if($&&!U&&k&&A("stopv",null,null,xe.get(k)??0,R),!h||!k)return;let ot=Math.floor(k/65536)-1,mt=k&65535,xt=ot<Os?ht[ot]:lt[ot-Os];if(!xt||(xt.gen&65535)!==mt)return;let kt=h.currentTime;if(!(xt.end<=kt)){if(xt.wait=-1,xt.gain.gain.cancelScheduledValues(kt),xt.gain.gain.setTargetAtTime(0,kt,Math.max(.004,R/4)),xt.src)try{xt.src.stop(kt+R+.02)}catch{}xt.end=kt+R+.02}}let ce=[];function dn(k){let R=0;for(let ot=0;ot<ce.length;ot++)ce[ot].id===k&&ce[ot].playing&&R++;return R>Ih?Math.sqrt(Ih/R):1}function Ue(k,R){if(!k._node||!h)return;let ot=0,mt=1;k._pos&&($e(k._x,k._y),ot=ve,mt=de);let xt=h.currentTime;k._node.gain.setTargetAtTime(k._base*k._gain*mt*dn(k.id),xt,R),k._pan&&k._pan.pan.setTargetAtTime(ot,xt,R)}function oe(k){for(let R=0;R<ce.length;R++)ce[R].id===k&&ce[R].playing&&Ue(ce[R],.05)}function Pt(k,R){let ot=++q;if($&&!U&&A("loop",k,R,ot),!s)return $?C(ot,k):Oh;m&&g.sfx[k]===void 0&&(k=te(k));let mt=g.sfx[k],xt=0;for(let ae=0;ae<ce.length;ae++)ce[ae].id===k&&ce[ae].playing&&xt++;if(xt>=(mt&&mt.maxLoops!==void 0?mt.maxLoops:Wp))return $?C(ot,k):Oh;let kt={id:k,playing:!0,pending:!0,_x:R&&R.x!==void 0?R.x:0,_y:R&&R.y!==void 0?R.y:0,_pos:!!(R&&R.x!==void 0&&R.y!==void 0),_gain:R&&R.gain!==void 0?R.gain:1,_base:1,_pitch:R&&R.pitch!==void 0?R.pitch:1,_fadeIn:R&&R.fadeIn!==void 0?R.fadeIn:.08,_node:null,_pan:null,_looper:null,_synth:null,_stopAt:1/0,_serial:ot,stop(ae=.12){if($&&!U&&A("hstop",null,null,ot,ae),!kt.playing)return;if(kt.playing=!1,!h||!kt._node){kt._stopAt=-1;return}let ie=h.currentTime;kt._looper&&kt._looper.stop(ie,ae),kt._synth&&kt._synth.stop(ae),kt._stopAt=ie+ae+.1,oe(kt.id)},setPosition(ae,ie){$&&!U&&A("hpos",null,null,ot,ae,ie),kt._x=ae,kt._y=ie,kt._pos=!0,Ue(kt,.03)},setGain(ae,ie=.05){$&&!U&&A("hgain",null,null,ot,ae,ie),kt._gain=ae,Ue(kt,Math.max(.005,ie/3))}};return ce.push(kt),It()&&ke(kt),kt}function ke(k){let R=h;g.sfx[k.id]===void 0&&(k.id=te(k.id));let ot=k.id,mt=g.sfx[ot];k.pending=!1,k._base=mt&&mt.gain!==void 0?mt.gain:1;let xt=R.createGain(),kt=typeof R.createStereoPanner=="function"?R.createStereoPanner():null;kt?(pe(xt,kt),pe(kt,y.sfx)):pe(xt,y.sfx),k._node=xt,k._pan=kt,xt.gain.value=0,Ue(k,.005),dn(ot)<1&&oe(ot);let ae=Qt(ot),ie=le=>{if(!(!k.playing||!h||!k._node))if(le){let en=mt&&mt.loopXfade!==void 0?mt.loopXfade:0;k._looper=Es(h,le,k._node,{loop:!0,xfade:en,rate:k._pitch}),k._looper.start(h.currentTime+.01,1,k._fadeIn)}else mt||Fe(Dt,ot),Rt++,Fe(et,ot),k._synth=Th(h,k._node,ot,{gain:1})};if(ae){let le=rt(ae[0],"sfx");le.buffer?(le.used=++G,ie(le.buffer)):(ne(ot),Gt(le).then(ie))}else ie(null)}let re=new Map,on=new Map;function _n(k,R){let ot=on.get(k);if(!ot){let mt=h,xt=new Audio;xt.preload="auto",xt.src=Ot(R.file);let kt=mt.createMediaElementSource(xt),ae=mt.createGain();pe(kt,ae),pe(ae,y.music),ot={el:xt,src:kt,g:ae},on.set(k,ot)}return ot}function Dn(){if(!(!i||!It()||!m))for(let k of Object.keys(g.music)){let R=g.music[k];R.loop===!1&&_n(k,R)}}function qn(){if(!h)return;let k=h.currentTime;Mt.tick(k),Tt.tick(k);let R=Mt.want,ot=R?g.music[R]:void 0,mt=ot&&ot.duckAmbience!==void 0?ot.duckAmbience:1;mt!==b&&B&&(B.gain.cancelScheduledValues(k),B.gain.setTargetAtTime(mt,k,mt<b?.2:.5),b=mt);for(let xt=ce.length-1;xt>=0;xt--){let kt=ce[xt];kt._looper&&kt._looper.tick(k),k>kt._stopAt&&(kt._looper&&kt._looper.dispose(),kt._node&&kt._node.disconnect(),kt._pan&&kt._pan.disconnect(),kt._node=null,kt._pan=null,kt._looper=null,kt._synth=null,ce.splice(xt,1))}for(let xt=xn.length-1;xt>=0;xt--)xn[xt].done(k)&&(xn[xt].dispose(),xn.splice(xt,1))}let xn=[];function gn(){if(!j){j=!0,Re.unlocked=!0,$n(),!n&&!I&&(I=setInterval(qn,120)),fn(),ye();for(let k=0;k<ce.length;k++)ce[k].pending&&ce[k].playing&&ke(ce[k])}}function fn(){if(m){if(St!==null){let k=g.scenes[St];k&&(Mt.set(k.music||null,Ut),Tt.set(k.ambience||null,Ut)),St=null,Dn()}Mt.apply(),Tt.apply()}}function Qn(){let k=ft();if(!k)return Promise.resolve(!1);if(n)return gn(),Promise.resolve(!0);let R=k;return R.state==="running"?(gn(),Promise.resolve(!0)):R.resume().then(()=>(R.state==="running"&&gn(),R.state==="running"),()=>!1)}let Cn=["pointerdown","keydown","touchend"],Ia=()=>{Qn()},da=!1;function Ka(){if(!(!e||!s||n||da)){da=!0;for(let k of Cn)e.addEventListener(k,Ia,{capture:!0,passive:!0})}}function $n(){if(!(!e||!da)){da=!1;for(let k of Cn)e.removeEventListener(k,Ia,{capture:!0})}}Ka();let nr=!1;e&&s&&!n&&t.pauseWhenHidden!==!1&&e.document&&e.document.addEventListener("visibilitychange",()=>{let k=h;!k||!j||(e.document.hidden?k.state==="running"&&(nr=!0,Mt.hold(!0),Tt.hold(!0),k.suspend()):nr&&(nr=!1,k.resume(),Mt.hold(!1),Tt.hold(!1)))});function je(){m=!0,at.clear(),se=null,ye(),Z!==null&&Se(Z),j&&fn()}let Ae;if(t.manifest)S=t.manifestUrl?t.manifestUrl.replace(/[^/]*$/,""):"",Ae=Promise.resolve();else if(!s||typeof fetch!="function"||!t.manifestUrl)m=!0,Ae=Promise.resolve();else{let k=t.manifestUrl;S=k.replace(/[^/]*$/,""),Ae=fetch(k).then(R=>R.ok?R.json():null).then(R=>{R&&typeof R=="object"&&(g=Ch(R).manifest,Re.manifest=g)},()=>{}).then(je)}let Re={enabled:s,unlocked:!1,ready:Ae,manifest:g,manifestUrl:t.manifestUrl??"",seed:t.seed===void 0?658704:t.seed,get context(){return h},unlock:Qn,trace(k=!0){$=!!k,k&&(w=[])},get tracing(){return $},traceEvents(){return w},setClock(k){v=k},async preloadAsync(k){if(!s)return;await Ae;let R=k?Vt(k):Object.keys(g.sfx),ot=[];for(let mt of R){let xt=Qt(mt);if(xt)for(let kt of xt)ot.push(Gt(rt(kt,"sfx")))}await Promise.all(ot)},update:qn,setVolume(k,R){$&&!U&&A("volume",k,null,void 0,R),k in F&&(F[k]=Math.min(1,Math.max(0,R)),O(.02),D())},getVolume(k){return F[k]===void 0?0:F[k]},setMuted(k){$&&!U&&A("muted",null,null,void 0,!!k),_=!!k,O(.02),D()},get muted(){return _||!s},setListener(k,R){if(!(k===P&&R===z)){$&&!U&&A("listener",null,null,void 0,k,R),P=k,z=R;for(let ot=0;ot<ce.length;ot++)ce[ot]._pos&&ce[ot].playing&&Ue(ce[ot],.04)}},play:ue,stop:Ge,loop:Pt,sfxLoop(k){if(!k||typeof k.id!="string")return null;let R=k.key===void 0?k.id:String(k.key),ot=re.get(R);if(k.on===!1)return ot&&(ot.stop(k.fade===void 0?.15:k.fade),re.delete(R)),null;if(ot&&ot.playing&&(ot.id===k.id||ot.id===te(k.id)))return k.x!==void 0&&k.y!==void 0&&ot.setPosition(k.x,k.y),k.gain!==void 0&&ot.setGain(k.gain),ot;ot&&(ot.stop(.1),re.delete(R));let mt=Pt(k.id,k);return mt.playing&&re.set(R,mt),mt},sfxLoopOn(k){let R=re.get(String(k));return!!R&&R.playing},stopLoops(k=.1){for(let R of re.values())R.stop(k);re.clear()},ui(k,R=1){return Dh.gain=R,ue(k,Dh)},playMusic(k,R){let ot=R&&R.fade!==void 0?R.fade:1.5;$&&!U&&A("music",k,null,void 0,ot),Mt.set(k,ot)},stopMusic(k=1.5){$&&!U&&A("music",null,null,void 0,k),Mt.set(null,k)},playAmbience(k,R){let ot=R&&R.fade!==void 0?R.fade:2;$&&!U&&A("amb",k,null,void 0,ot),Tt.set(k,ot)},setScene(k,R){Ut=R&&R.fade!==void 0?R.fade:2,$&&!U&&A("scene",k,null,void 0,Ut),St=k,Z!==k&&(Z=k,Se(k)),Re.preloadScene(k),It()&&fn()},preloadScene(k){if(!s||!m)return;let R=g.scenes[k];R&&(i?(Mt.warm(R.music),Tt.warm(R.ambience)):(R.music&&g.music[R.music]&&ct(Ot(g.music[R.music].file),"music"),R.ambience&&g.ambience[R.ambience]&&ct(Ot(g.ambience[R.ambience].file),"ambience")),k!==Z&&t.preloadSfx!==!1&&we(be(k),!1))},preload(k){if(!(!s||!m))for(let R of Vt(k))he(R,!0,!0)},stinger(k,R){if($&&!U&&A("stinger",k,R),!!It()){U++;try{Re._stinger(k,R)}finally{U--}}},_stinger(k,R){let ot=h;!g.music[k]&&g.aliases&&g.aliases[k]&&(k=g.aliases[k]);let mt=g.music[k],xt=R&&R.duck!==void 0?R.duck:.3,kt=(R&&R.gain!==void 0?R.gain:1)*(mt&&mt.gain!==void 0?mt.gain:1);if(!mt){Re.duck(xt,.8),ue(k,Kp);return}let ae=()=>{let le=rt(Ot(mt.file),"sfx");Gt(le).then(en=>{if(!h)return;if(!en){Re.duck(xt,.8),Ts(ot,y.music,"pickup",{gain:kt});return}let sn=Es(h,en,y.music,{loop:!1});sn.start(h.currentTime+.01,kt,0),xn.push(sn),Re.duck(xt,Math.max(.3,en.duration-.6))})},ie=W.get(Ot(mt.file));if(i&&!(ie&&ie.buffer)){let le=_n(k,mt);le.g.gain.cancelScheduledValues(ot.currentTime),le.g.gain.setValueAtTime(kt,ot.currentTime);try{le.el.currentTime=0}catch{}let en=le.el.play();en&&typeof en.catch=="function"&&en.catch(sn=>{!sn||sn.name==="AbortError"||(sn.name==="NotAllowedError"&&(i=!1),ae())}),Re.duck(xt,Math.max(.3,(mt.duration||3)-.6));return}ae()},duck(k=.35,R=1,ot=.08,mt=.9){if($&&!U&&A("duck",null,null,void 0,k,R,ot,mt),!h||!E)return;let xt=h.currentTime,kt=E.gain;kt.cancelScheduledValues(xt),kt.setTargetAtTime(k,xt,ot/3),kt.setTargetAtTime(1,xt+ot+R,mt/3)},setLowpass(k,R=.25){if($&&!U&&A("lowpass",null,null,void 0,k,R),!h||!V)return;let ot=typeof k=="number"?k:k===!0?Ai.pause:k===!1?Ai.off:Ai[k]||Ai.off,mt=h.currentTime;V.frequency.cancelScheduledValues(mt),V.frequency.setTargetAtTime(ot,mt,Math.max(.005,R/3)),V.Q.setTargetAtTime(k==="underwater"?1.6:.7,mt,.05)},registerBuffer(k,R,ot="sfx"){let mt=rt(Ot(k),ot);mt.buffer=R,mt.failed=!1,mt.pins++},stats(){let k=0,R=0,ot=0,mt=0,xt=0;for(let le of W.values())le.buffer&&(k++,ot+=le.buffer.length*le.buffer.numberOfChannels*4,le.core&&(mt+=le.bytes)),le.data&&(xt+=le.data.byteLength),le.failed&&R++;let kt=h?h.currentTime:0,ae=0;for(let le of ht)le.end>kt&&ae++;for(let le of lt)le.end>kt&&ae++;let ie=le=>Math.round(le/1048576*10)/10;return{enabled:s,unlocked:j,state:h?h.state:"none",time:kt,music:Mt.id,musicWanted:Mt.want,ambience:Tt.id,ambienceWanted:Tt.want,musicPos:Mt.position(kt),voices:ae,loops:ce.length,files:W.size,decoded:k,failed:R,queued:Y.length+H,decodedMB:ie(ot),sfxIds:Object.keys(g.sfx).length,musicIds:Object.keys(g.music).length,sfxMB:ie(nt),capMB:ie(x),coreMB:ie(mt),compressedMB:ie(xt),evictions:T,streaming:i,musicStreamed:Mt.streamed,ambienceStreamed:Tt.streamed,streams:Mt.elements+Tt.elements+on.size+J.size,musicLoops:Mt.loops,sfxStreams:J.size,streamFallbacks:Jt,decks:h?Fh(h).made:0,scene:Z,ambienceDuck:b,deferred:st,lateMaxMs:Math.round(At*10)/10,lateIds:Et.slice(),dropped:Bt,fallbacks:Rt,fallbackIds:et.slice(),missing:Dt.slice(),limited:ut,notesPlayed:gt,notesDropped:qt}},note(k,R,ot){if($&&!U&&A("note",k,ot,void 0,R),!It())return 0;let mt=h,xt=mt.currentTime+(ot&&ot.delay?Math.max(0,ot.delay):0),kt=-1;for(let ie=0;ie<Nh;ie++)if(pt[ie]<=xt){kt=ie;break}if(kt<0)return qt++,0;let ae=zh(mt,E??y.music,k,R===0?0:Eh(R),{len:ot&&ot.len,gain:ot&&ot.gain!==void 0?ot.gain:1,when:xt});return pt[kt]=xt+ae,gt++,ae},idStats(k){let R=at.get(k);return R?{calls:R.calls,starts:R.starts,limited:R.limited}:{calls:0,starts:0,limited:0}},dispose(){I&&(clearInterval(I),I=null),$n(),Mt.dispose(),Tt.dispose();for(let k of on.values()){k.el.pause(),k.el.removeAttribute("src");try{k.el.load()}catch{}k.src.disconnect(),k.g.disconnect()}for(let k of J.values()){k.el.pause(),k.el.removeAttribute("src");try{k.el.load()}catch{}k.src.disconnect(),k.g.disconnect(),k.pan&&k.pan.disconnect()}if(on.clear(),J.clear(),re.clear(),h&&!n){let k=h;k.state!=="closed"&&k.close()}h=null}};return t.manifest&&ye(),Re}var Dh={bus:"ui",gain:1},Kp={gain:1},Ds={gain:1,pan:0,pitch:1};function Ch(t){let e=[],n=[],a={music:{},ambience:{},sfx:{},scenes:{}};if(!t||typeof t!="object")return e.push("manifest is not an object"),{manifest:a,errors:e,warnings:n};let r=i=>typeof i=="number"&&Number.isFinite(i);for(let i of["music","ambience"]){let l=t[i]||{};for(let c of Object.keys(l)){let f=l[c];if(!f||typeof f.file!="string"||!f.file){e.push(`${i}.${c}: needs a "file"`);continue}for(let u of["duration","loopXfade","loopStart","loopEnd","gain","duckAmbience"])f[u]!==void 0&&!r(f[u])&&e.push(`${i}.${c}.${u}: not a number`);r(f.loopStart)&&r(f.loopEnd)&&f.loopEnd<=f.loopStart&&e.push(`${i}.${c}: loopEnd <= loopStart`),a[i][c]={...f}}}let o=t.sfx||{};for(let i of Object.keys(o)){let l=o[i];if(!l||!Array.isArray(l.files)||!l.files.length||!l.files.every(c=>typeof c=="string"&&c)){e.push(`sfx.${i}: needs "files": [non-empty strings]`);continue}for(let c of["gain","pitchVar","gainVar","max","cooldown","rate","burst","maxLoops","loopXfade","hz"])l[c]!==void 0&&!r(l[c])&&e.push(`sfx.${i}.${c}: not a number`);l.gains!==void 0&&(!Array.isArray(l.gains)||l.gains.length!==l.files.length)&&n.push(`sfx.${i}.gains: length differs from files`),a.sfx[i]={...l}}if(t.sets&&typeof t.sets=="object"){let i={};for(let l of Object.keys(t.sets)){let c=t.sets[l];if(!Array.isArray(c)){e.push(`sets.${l}: not a list`);continue}i[l]=c.filter(f=>typeof f=="string");for(let f of i[l])Ph(a,f,t.sets)||n.push(`sets.${l}: "${f}" matches no sfx`)}a.sets=i}let s=t.scenes||{};for(let i of Object.keys(s)){let l=s[i]||{};l.music&&!a.music[l.music]&&n.push(`scenes.${i}.music: no music "${l.music}"`),l.ambience&&!a.ambience[l.ambience]&&n.push(`scenes.${i}.ambience: no ambience "${l.ambience}"`);let c=Array.isArray(l.sfx)?l.sfx.filter(f=>typeof f=="string"):[];for(let f of c)Ph(a,f,t.sets)||n.push(`scenes.${i}.sfx: "${f}" matches no sfx`);a.scenes[i]={music:l.music,ambience:l.ambience,sfx:c}}if(t.aliases&&typeof t.aliases=="object"){let i={};for(let l of Object.keys(t.aliases)){let c=t.aliases[l];if(typeof c!="string"||!a.sfx[c]){n.push(`aliases.${l}: no sfx "${c}"`);continue}i[l]=c}a.aliases=i}return t.meta&&typeof t.meta=="object"&&(a.meta={...t.meta}),{manifest:a,errors:e,warnings:n}}function Ph(t,e,n){let a=Object.keys(t.sfx);if(e.startsWith("set:"))return!!(n&&n[e.slice(4)]);if(e.startsWith("category:")){let r=e.slice(9);return a.some(o=>t.sfx[o].category===r)}if(e.endsWith("*")){let r=e.slice(0,-1);return a.some(o=>o.startsWith(r))}return!!t.sfx[e]}fe();var Cs=1<<20,La=t=>Math.round(t*10)/10;function Ti(t,e=0,n=new Set){if(t===null||typeof t!="object")return typeof t=="function"?void 0:typeof t=="number"&&!Number.isFinite(t)?String(t):t;if(n.has(t)||e>6)return"[\u2026]";if(n.add(t),ArrayBuffer.isView(t))return Array.from(t).slice(0,256);if(Array.isArray(t))return t.slice(0,256).map(r=>Ti(r,e+1,n));let a={};for(let r of Object.keys(t)){let o=Ti(t[r],e+1,n);o!==void 0&&(a[r]=o)}return a}function Uh(t,e={}){let n=e.target??globalThis,a=e.name??"__px",r=null,o=()=>{let l=t.stack||[];for(let c=l.length-1;c>=0;c--)if(l[c].scene&&l[c].scene.score)return l[c].scene.score;return null},s=()=>({frame:t.loop.frame,tick:t.tick,sceneTick:t.sceneTick,scene:t.sceneName,fps:Math.round(t.fps*10)/10,paused:t.loop.paused}),i={get ready(){return!!t.ready},set ready(l){t.ready=l},stats(){return{...t.renderer&&t.renderer.stats?t.renderer.stats:{},...s(),enterMs:La(t.enterMs||0),bake:t.bake?{totalMs:La(t.bake.totalMs),msPerScreen:La(t.bake.msPerScreen)}:null}},state(){let l=t.scene,c=t.camera,f={...s(),time:t.renderer&&Number.isFinite(t.renderer.time)?t.renderer.time:t.tick/60,cam:c?{x:c.x,y:c.y}:null};return l&&typeof l.inspect=="function"&&Object.assign(f,Ti(l.inspect(t))),f},boxes(){let l=t.scene,c=t.camera||{x:0,y:0};return!l||typeof l.boxes!="function"?[]:(l.boxes(t)||[]).map(f=>({name:String(f.name),x:+f.x,y:+f.y,w:+f.w,h:+f.h,vx:Math.round(+f.x-Math.floor(c.x)),vy:Math.round(+f.y-Math.floor(c.y)),...f.role?{role:String(f.role)}:null,...f.state?{state:String(f.state)}:null}))},figures(){let l=t.renderer;if(!l||typeof l.capture!="function")return null;let c=-1/0,f=[];for(let x of _i())bi(x.name)&&x.t>c&&(c=x.t);for(let x of _i())bi(x.name)&&x.t===c&&f.push(x.name);if(!f.length)return null;t.loop.step(0);let u=t.camera||{x:0,y:0},d=t.scene,p={};if(d&&typeof d.boxes=="function")for(let x of d.boxes(t)||[])x&&x.role&&(p[String(x.name)]=String(x.role));return Ti(mh(l.capture("final"),{camX:u.x,camY:u.y,names:f,roles:p}))},bake(){return t.bake?{...t.bake,totalMs:La(t.bake.totalMs),msPerScreen:La(t.bake.msPerScreen),enterMs:La(t.enterMs||0),stages:t.bake.stages.map(l=>({name:l.name,ms:La(l.ms)}))}:t.enterMs?{scene:t.sceneName,enterMs:La(t.enterMs),stages:[],totalMs:0,msPerScreen:0,warnings:[]}:null},step(l=1){return t.loop.pause(!0),typeof t.releaseTime=="function"?t.releaseTime():t.timeOverride=null,t.loop.step(Math.max(0,l|0)),s()},pause(l=!0){return!l&&typeof t.releaseTime=="function"&&t.releaseTime(),t.loop.pause(!!l),t.loop.paused},async time(l){return await t.seek(Number(l)||0),s()},set(l){let c={};for(let u of Object.keys(l||{})){let d=l[u];u==="cam"?typeof t.setCam=="function"?t.setCam(d):t.camOverride=d&&Number.isFinite(d.x)&&Number.isFinite(d.y)?{x:+d.x,y:+d.y}:null:u==="hud"?t.hud=!!d:u==="view"&&t.renderer?t.renderer.debugView=String(d):u==="env"&&t.renderer&&t.renderer.patchEnvironment?t.renderer.patchEnvironment(d):c[u]=d}if(Object.keys(c).length){Object.assign(t.extras,c);let u=t.scene;u&&typeof u.set=="function"&&u.set(c,t)}t.loop.paused&&t.loop.step(0);let f=t.camOverride?{x:t.camOverride.x,y:t.camOverride.y}:t.camName&&t.camera?{x:t.camera.x,y:t.camera.y}:null;return t.camName?{...s(),cam:f,camName:t.camName}:{...s(),cam:f}},capture(l="final",c=1){let f=t.renderer;return!f||typeof f.captureDataURL!="function"?null:(t.loop.step(0),f.captureDataURL(l,c))},layers(){return t.layers.map(l=>({name:l.name,z:l.z,parallax:l.parallax}))},lights(){let l=t.renderer,c=l&&typeof l.frameLights=="function"?l.frameLights():null;return Array.isArray(c)?c:[]},env(){let l=t.renderer?t.renderer.environment:null;return!l||typeof l!="object"?null:Ti({palette:typeof l.palette=="string"?l.palette:null,litClamp:l.litClamp,emissiveGain:l.emissiveGain,lights:l.lights,bloom:l.bloom,grade:l.grade})},get input(){return t.input.script},audio:{events(){let l=t.audio;return l&&typeof l.traceEvents=="function"?l.traceEvents().slice():[]},score(){let l=o();return l?{loop:l.loop,beds:(l.beds||[]).map(c=>c.id),hits:l.hits??0}:null},async render(l){let c=t.audio;if(!c||typeof c.traceEvents!="function")return null;let f={};for(let p of["master","music","ambience","sfx","ui"])f[p]=c.getVolume(p);if(l.score){let p=o();if(!p)return{error:"the scene has no score (give it score: createScore({ \u2026 }), sound.md \xA79)"};let x=await O0(p,{from:l.from??0,seconds:l.seconds,manifest:c.manifest,manifestUrl:c.manifestUrl,volumes:f,seed:c.seed});return r=Ls(x.buffer),{bytes:r.length,chunks:Math.ceil(r.length/Cs),sampleRate:x.buffer.sampleRate,channels:x.buffer.numberOfChannels,events:x.events,seamless:x.seamless,xfade:x.xfade,loop:p.loop,...Rs(x.buffer)}}let u=c.traceEvents(),d=await Fs(u,{from:l.from??0,seconds:l.seconds,manifest:c.manifest,manifestUrl:c.manifestUrl,volumes:f,seed:c.seed});return r=Ls(d),{bytes:r.length,chunks:Math.ceil(r.length/Cs),sampleRate:d.sampleRate,channels:d.numberOfChannels,events:u.length,...Rs(d)}},chunk(l){if(!r)return"";let c=r.subarray(l*Cs,Math.min(r.length,(l+1)*Cs)),f="";for(let u=0;u<c.length;u+=32768)f+=String.fromCharCode.apply(null,c.subarray(u,u+32768));return btoa(f)}},get renderer(){return t.renderer},get app(){return t}};try{n[a]=i}catch{}return i}var dS=new Float32Array(2);fe();function Zp(){let t,e=function(){};return t=new Proxy(e,{get(n,a){if(a===Symbol.toPrimitive)return r=>r==="string"?"":0;if(a!=="then")return a==="length"?0:t},apply(){return t},set(){return!0}}),t}function Bh(t=Ln().w,e=Ln().h){let n=Zp(),a=[],r={headless:!0,width:t,height:e,time:0,camera:{x:0,y:0},stats:{drawCalls:0,lights:0},lightPending:!1,skyPending:!1,layersPending:!1,contextLost:!1,debugView:"final",layers:[],env:null,batch:n,fx:n,ui:n,begin(o,s){r.camera.x=o?o.x:0,r.camera.y=o?o.y:0,s!==void 0&&(r.time=s),a.length=0},end(){},setLayers(o){r.layers=o},setEnvironment(o){r.env=o},get environment(){return r.env},preloadPalette(){},addLight(o){o&&a.length<64&&a.push(o)},frameLights(){return a.map(o=>({name:typeof o.name=="string"?o.name:"",x:o.x,y:o.y,radius:o.radius,kind:typeof o.kind=="string"?o.kind:"pool",intensity:o.intensity??1,color:o.color?[o.color[0],o.color[1],o.color[2]]:[1,1,1]}))},finishLight(){},finishSky(){},settle(){},capture(){return null},captureDataURL(){return null},setScreenShake(){},clientToView(o,s){return{x:o,y:s}},dispose(){}};return new Proxy(r,{get(o,s){return s in o?o[s]:n}})}function C0(t=""){let e={},n=t.startsWith("?")?t.slice(1):t;for(let s of n.split("&")){if(!s)continue;let i=s.indexOf("="),l=decodeURIComponent(i<0?s:s.slice(0,i));e[l]=i<0?"1":decodeURIComponent(s.slice(i+1).replace(/\+/g," "))}let a={raw:e},r=s=>{let i=Number(e[s]);return e[s]!==void 0&&Number.isFinite(i)?i:void 0},o=s=>e[s]!==void 0&&e[s]!=="0"&&e[s]!=="false";if(r("seed")!==void 0&&(a.seed=r("seed")>>>0),e.paused!==void 0&&(a.paused=o("paused")),r("t")!==void 0&&(a.t=r("t")),e.cam){let[s,i]=e.cam.split(",").map(Number);e.cam.includes(",")&&Number.isFinite(s)&&Number.isFinite(i)?a.cam={x:s,y:i}:a.camName=e.cam}if(e.view&&(a.view=e.view),e.nohud!==void 0&&(a.nohud=o("nohud")),(e.q==="high"||e.q==="med"||e.q==="low"||e.q==="auto")&&(a.q=e.q),e.nopasses&&(a.nopasses=e.nopasses),(o("nofx")||e.nopasses!==void 0&&e.nopasses.split(",").map(s=>s.trim()).includes("fx"))&&(a.nofx=!0),o("noair")&&(a.noair=!0),o("baketime")&&(a.baketime=!0),e.mute!==void 0&&(a.mute=o("mute")),r("scale")!==void 0&&(a.scale=r("scale")),e.env)try{let s=JSON.parse(e.env);s&&typeof s=="object"&&!Array.isArray(s)?a.env=s:a.envError="not a JSON object"}catch(s){a.envError=String(s.message||s)}return a}function Qp(t,e,n){let r=(typeof t=="string"?C0(t).raw:t&&typeof t.raw=="object"&&t.raw!==null?t.raw:t||{})[e];if(r===void 0)return n;if(typeof n=="number"){let o=Number(r);return r.trim()!==""&&Number.isFinite(o)?o:n}return typeof n=="boolean"?!(r==="0"||r==="false"||r==="off"||r==="no"):r}function jh(t,e){let n=e??(typeof location<"u"?location.search:""),a=C0(n);return a.env?Si(t,a.env):t}function Si(t,e){if(!e)return t;let n={...t};for(let a of Object.keys(e)){let r=e[a],o=n[a];n[a]=r&&typeof r=="object"&&!Array.isArray(r)&&o&&typeof o=="object"&&!Array.isArray(o)?Si(o,r):r}return n}async function Xh(t){let e=globalThis,n=typeof t.params=="object"?t.params:C0(t.params??(e.location?String(e.location.search):"")),a=tc(),r=t.renderer&&typeof t.renderer=="object"&&t.renderer.width>0&&t.renderer.height>0?t.renderer:null,o=t.width??(r?r.width:a.w),s=t.height??(r?r.height:a.h);ji(o,s,t.unit??(a.w===o&&a.h===s?a.k:void 0));let i=null;if(t.renderer&&typeof t.renderer=="object")i=t.renderer;else if(e.__PX_NODE_RUN__)i=Bh(o,s);else if(t.canvas||typeof t.renderer=="function"){let d={width:o,height:s,...t.rendererOptions??{}};n.q&&n.q!=="auto"&&(d.quality=n.q),n.nopasses&&(d.nopasses=n.nopasses),n.scale&&(d.scale=n.scale),i=(typeof t.renderer=="function"?t.renderer:(await Promise.resolve().then(()=>(Ql(),yu))).createRenderer)(t.canvas,d),n.q==="auto"&&typeof i.setAutoQuality=="function"&&i.setAutoQuality(!0)}i&&n.view&&(i.debugView=n.view),i&&n.noair&&i.fx&&(i.fx.skipAir=!0);let l={base:null,patch:n.env??null};if(n.envError&&e.console&&e.console.error(`pixelcore: env= URL parameter ignored (${n.envError})`),i&&typeof i.setEnvironment=="function"){let d=i.setEnvironment.bind(i);i.setEnvironment=(p,...x)=>(l.base=p,d(Si(p,l.patch),...x)),i.patchEnvironment=p=>(l.patch=p?Si(l.patch??{},p):null,l.base&&d(Si(l.base,l.patch)),l.patch)}let c=t.input&&typeof t.input.update=="function"?t.input:sc(t.input??{}),f=null;t.audio&&typeof t.audio.play=="function"?f=t.audio:t.audio&&(f=Is({...t.audio,muted:n.mute===!0||t.audio.muted===!0}));let u=Jp(t,n,i,c,f,o,s);return t.canvas&&i&&typeof i.clientToView=="function"&&c.pointer&&t.pointer!==!1&&c.pointer.attach(t.canvas,(d,p)=>i.clientToView(d,p)),f&&typeof f.setClock=="function"&&f.setClock(()=>u.tick*qr),t.pageContract!==!1&&(typeof e.window<"u"||t.pageContract===!0)&&Uh(u),await u.enterInitial(),u}function Jp(t,e,n,a,r,o,s){let i=globalThis,l=()=>typeof performance<"u"?performance.now():Date.now(),c=(e.seed??t.seed??1)>>>0,f=oc(),u=[],d={x:0,y:0},p={x:0,y:0};function x(v){for(let A=u.length-1;A>=0;A--){let C=u[A].scene.cameras,W=C?C[v]:void 0;if(W!==void 0)return typeof W=="function"&&(W=W(w)),W?(Array.isArray(W)?(p.x=+W[0],p.y=+W[1]):Number.isFinite(W.cx)&&Number.isFinite(W.cy)?(p.x=W.cx-o/2,p.y=W.cy-s/2):(p.x=+W.x,p.y=+W.y),Number.isFinite(p.x)&&Number.isFinite(p.y)?p:null):null}return null}let F=0,_=0,g=0,S=0,m=null,h=0,M=0;function y(v,A){let C=t.scenes[v];if(!C)throw new Error(`app: no scene "${v}" (have: ${Object.keys(t.scenes).join(", ")})`);let W=typeof C=="function"?C(w,A):C;return W.name||(W.name=v),W}function E(){for(let v of a.actions)a.consume(v)}function B(v,A){let C=y(v,A);if(u.push({name:v,scene:C,data:A}),w.sceneTick=0,w.sceneRng=w.rng.fork(to(v)),!C.enter)return;let W=l(),Y=C.enter(w,A);return Y&&typeof Y.then=="function"?Y.then(()=>{w.enterMs=l()-W,b(v)}):(w.enterMs=l()-W,b(v),Y)}function b(v){if(!e.baketime||!i.console)return;let A=w.bake&&w.bake.scene===v?w.bake:null,C=`[bake] scene "${v}": enter ${w.enterMs.toFixed(1)} ms`;if(!A){i.console.info(`${C} (per-stage times: pass the whole bakeScene result to app.setLayers(baked))`);return}let W=A.stages.map(Y=>`  ${Y.name.padEnd(18)} ${Y.ms.toFixed(1).padStart(8)} ms`).join(`
`);i.console.info(`${C}, bake ${A.totalMs.toFixed(1)} ms (${A.msPerScreen.toFixed(1)} ms per screen)
${W}${A.warnings.length?`
  warnings: ${A.warnings.join(" | ")}`:""}`)}function V(v){v.exit&&v.exit(w),v.score&&typeof v.score.stop=="function"&&v.score.stop()}function j(){for(;u.length;)V(u.pop().scene)}function I(){let v=u.length-1;for(;v>0&&u[v].scene.modal===!1;)v--;return v<0?0:v}function P(){let v=u.length-1;for(;v>0&&u[v].scene.transparent;)v--;return v<0?0:v}function z(v){if(w.tick++,a.update(),m&&$(),!m||m.phase==="in"){let A=u.slice(I());for(let W=A.length-1;W>=0;W--){let Y=A[W];u.includes(Y)&&Y.scene.update&&Y.scene.update(v,w)}w.sceneTick++;let C=u[u.length-1];C&&C.scene.score&&r&&w.timeOverride===null&&C.scene.score.update(w.loop.frame*qr+w.timeOffset,r)}w.feel&&typeof w.feel.tick=="function"&&w.feel.tick(v),t.onTick&&t.onTick(w)}function G(v){w.tick++,a.update();let A=u[u.length-1];A&&A.scene.frozenUpdate&&A.scene.frozenUpdate(v,w),w.feel&&typeof w.feel.tick=="function"&&w.feel.tick(v),t.onTick&&t.onTick(w)}function $(){if(!m)return;let v=m.o;if(m.t++,m.phase==="out"){if(h=v.out>0?Math.min(1,m.t/v.out):1,m.t>=v.out){m.phase="enter",m.t=0,h=1,j(),E();let A=B(m.name,m.data);if(A&&typeof A.then=="function"){let C=m;m.pending=A.then(()=>{C.done=!0},W=>{C.done=!0,w.error=W,console.error(W)})}else m.done=!0}}else if(m.phase==="enter")h=1,m.done&&(m.phase="hold",m.t=0,w.loop.resetAccumulator());else if(m.phase==="hold"){h=1;let A=n&&n.lightPending&&m.t<90;m.t>=v.hold&&!A&&(m.phase="in",m.t=0)}else if(h=v.in>0?Math.max(0,1-m.t/v.in):0,m.t>=v.in){h=0;let A=m.resolve;m=null,A()}}function U(v){let A=typeof performance<"u"?performance.now():Date.now();if(S&&(F+=A-S,_++,F>=500&&(g=_*1e3/F,F=0,_=0)),S=A,w.frames++,!n){m||(w.ready=!0);return}let C=P(),W=null;for(let nt=u.length-1;nt>=C;nt--)if(u[nt].scene.camera){W=u[nt].scene.camera;break}let Y=w.camName&&!w.camOverride?x(w.camName):null;if(w.camOverride?(d.x=w.camOverride.x,d.y=w.camOverride.y):Y?(d.x=Y.x,d.y=Y.y):W&&typeof W.interp=="function"?W.interp(v,d):W?(d.x=W.x,d.y=W.y):(d.x=0,d.y=0),typeof n.setScreenShake=="function"){let nt=W&&!w.camOverride&&!Y&&!m;n.setScreenShake(nt&&W.shakeX||0,nt&&W.shakeY||0)}let H=w.timeOverride!==null?w.timeOverride:(w.loop.frame+v)*qr+w.timeOffset;n.begin(d,H);for(let nt=C;nt<u.length;nt++){let T=u[nt].scene;T.render&&T.render(n,v,w)}if(!w.fx&&n.fx&&typeof n.fx.clear=="function"&&n.fx.clear(),w.hud&&n.ui){let nt=w.uiUnit>1?wh(n.ui,w.uiUnit):n.ui;for(let T=C;T<u.length;T++){let L=u[T].scene;L.drawUi&&L.drawUi(nt,w)}}h>0&&n.ui&&n.ui.rect(0,0,o,s,M,h),n.end(),r&&typeof r.setListener=="function"&&(r.setListener(d.x+o/2,d.y+s/2),r.update()),w.firstFrame?!w.ready&&!n.lightPending&&!m&&(w.ready=!0):(w.firstFrame=!0,n.lightPending||(w.ready=!0))}let q=J0({update:z,frozenUpdate:G,render:U,now:t.clock?.now,raf:t.clock?.raf,caf:t.clock?.caf}),w={opts:t,params:e,width:o,height:s,frame:Ln(),seed:c,renderer:n,input:a,audio:r,events:f,loop:q,rng:kr(c),sceneRng:kr(c),feel:null,tick:0,sceneTick:0,frames:0,hud:e.nohud!==!0,uiUnit:t.uiUnit==="frame"?A0(Ln()):Math.max(1,Math.round(t.uiUnit||1)),fx:e.nofx!==!0,camOverride:e.cam??null,camName:e.camName??"",setCam(v){if(w.camOverride=null,w.camName="",v==null||v==="")return null;if(typeof v=="string"){let Y=v.split(",").map(Number);if(v.includes(",")&&Number.isFinite(Y[0])&&Number.isFinite(Y[1]))return w.camOverride={x:Y[0],y:Y[1]},w.camOverride;w.camName=v;let H=x(v);return H?{x:H.x,y:H.y}:v}let A=v,C=Array.isArray(A)||ArrayBuffer.isView(A)?+A[0]:+A.x,W=Array.isArray(A)||ArrayBuffer.isView(A)?+A[1]:+A.y;return Number.isFinite(C)&&Number.isFinite(W)&&(w.camOverride={x:C,y:W}),w.camOverride},timeOverride:null,timeOffset:0,ready:!1,firstFrame:!1,error:null,layers:[],extras:{},stack:u,get scene(){return u.length?u[u.length-1].scene:null},get sceneName(){return u.length?u[u.length-1].name:""},get transitioning(){return m!==null},get fade(){return h},get fps(){return g},get camera(){return d},enterMs:0,bake:null,param(v,A){return Qp(e,v,A)},start(){q.start()},releaseTime(){w.timeOverride!==null&&(w.timeOffset=w.timeOverride-w.loop.frame*qr,w.timeOverride=null)},stop(){q.stop()},setLayers(v,A){if(!Array.isArray(v)){let C=v&&v.stats;if(C&&C.ms){let W=Object.keys(C.ms).filter(Y=>Y!=="total").map(Y=>({name:Y,ms:+C.ms[Y]||0}));w.bake={scene:w.sceneName,stages:W,totalMs:+C.ms.total||W.reduce((Y,H)=>Y+H.ms,0),msPerScreen:+C.msPerScreen||0,warnings:(C.warnings||[]).map(String)}}v=v.layers}if(!Array.isArray(v))throw new Error("app.setLayers: expected the layers array or a bakeScene result ({ layers, stats })");w.layers=v.map(C=>({name:C.name,z:C.z,parallax:C.parallax})),n&&typeof n.setLayers=="function"&&n.setLayers(v,A)},switchTo(v,A,C={}){let W=()=>{},Y=new Promise(nt=>{W=nt}),H={out:C.out??11,hold:C.hold??2,in:C.in??14,color:C.color??0};return M=H.color,m={phase:"out",t:0,o:H,name:v,data:A,pending:null,done:!1,resolve:W},Y},replace(v,A){return j(),E(),B(v,A)},push(v,A){return E(),B(v,A)},pop(){let v=u.pop();return v&&V(v.scene),E(),v?v.scene:null},async seek(v){q.pause(!0);let A=u[u.length-1];if(!A)return;if(A.scene.score&&A.scene.score.seek(v),A.scene.time){w.timeOverride=v,A.scene.time(v,w),q.step(0);return}w.timeOverride=null;let C=Math.max(0,Math.round(v/qr));if(C<w.sceneTick){let{name:Y,data:H}=A;u.pop(),V(A.scene),a.reset();let nt=B(Y,H);nt&&typeof nt.then=="function"&&await nt}let W=C-w.sceneTick;q.step(W>0?W:0)},async enterInitial(){let v=B(t.initial,t.initialData);v&&typeof v.then=="function"&&await v,e.t!==void 0?await w.seek(e.t):q.step(0),n&&!w.ready&&typeof n.finishLight=="function"&&!m&&(n.finishLight(),q.step(0)),e.paused&&q.pause(!0)}};return w}cn();var ha=En([9063708,12876340,15179602,16171130,16507056],5),P0=En([12614712,14522960,15776890],3),Ei=En([10127990,14207150,16248024,16775920],4),qh=En([5530222,9150638,12899291,15660278],3),$h=En([4007954,7228962,11045210,14272158],3),Gh=En([10376544,14256786,16040644],3),Wh=[ha,Ei,qh,$h,Gh,P0],t2=Math.PI*2,e2={parts:{farCoat:{ramp:ha,dim:2,layer:"body",flat:!0,seam:!1},farWhite:{ramp:Ei,dim:2,layer:"body",flat:!0,seam:!1,base:3},coatBody:{ramp:ha,layer:"body",flat:!0,seam:!1},white:{ramp:Ei,layer:"body",flat:!0,seam:!1,base:3},stripe:{ramp:P0,layer:"body",flat:!0,seam:!1,base:0},earFar:{ramp:ha,dim:1,layer:"head",flat:!0,seam:!1},ear:{ramp:ha,layer:"head",flat:!0,seam:!1},headCoat:{ramp:ha,layer:"head",flat:!0,seam:!1},headStripe:{ramp:P0,layer:"head",flat:!0,seam:!1,base:0},faceWhite:{ramp:Ei,layer:"head",flat:!0,seam:!1,base:3},pink:{ramp:Gh,layer:"head",flat:!0},lid:{ramp:ha,layer:"head",flat:!0,base:0},fogNear:{ramp:qh,layer:"head",flat:!0,base:1},fogFar:{ramp:$h,layer:"head",flat:!0}},add(t,e,n){Hh(t,e,n,null)}};function Hh(t,e,n,a){let r=e.L,o=t.part,s=t.front,i=a?.mode??"stand",l=i==="free"?a.pitch??0:0,c=i==="free"?a.lift??0:0,f=(a?.head??0)*.07*r,u=(a?.tail??0)*.06*r,d=(a?.ear??0)*.03*r,p=(a?.breath??0)*.008*r,x=Math.cos(l),F=Math.sin(l),_=(G,$)=>G*x-($-.55*r)*F,g=(G,$)=>.55*r+G*F+($-.55*r)*x+c,S=(G,$,U,q,w,v,A)=>t.capsule(_(G,$),g(G,$),_(U,q),g(U,q),w,v,A),m=(G,$,U,q,w,v=0)=>t.ellipse(_(G,$),g(G,$),U,q,w,v-l),h=(G,$)=>t.poly(G.map(U=>_(U[0],U[1])),G.map(U=>g(U[0],U[1])),G.length,$),M=(G,$,U,q,w)=>t.line(_(G,$),g(G,$),_(U,q),g(U,q),w),y=[[.37,.035],[.29,.035],[-.33,.035],[-.25,.035]];if(i==="walk"&&a){let G=[.25,.75,0,.5];for(let $=0;$<4;$++){let U=t2*((a.stride??0)+G[$]);y[$][0]+=Math.sin(U)*.13,y[$][1]+=Math.max(0,Math.cos(U))*.07}}else if(i==="free"&&a?.feet)for(let G=0;G<4;G++)y[G][0]+=a.feet[G*2]/r,y[G][1]+=a.feet[G*2+1]/r;let E=(G,$,U)=>m(G*r+.02*r,Math.max($,.03)*r,.075*r,.034*r,U),B=(G,$,U)=>{let[q,w]=y[G],v=(G===0?.37:.3)*r,A=.54*r,C=(v+q*r)/2-.035*r,W=(A+w*r)/2;S(v,A,C,W,.072*r,.052*r,$),S(C,W,q*r,Math.max(w,.05)*r,.05*r,.042*r,$),E(q,w,U)},b=(G,$,U)=>{let[q,w]=y[G],v=(G===2?-.33:-.26)*r;m(v-.02*r,.47*r,.155*r,.2*r,$,.25);let A=v+.05*r,C=.3*r,W=q*r-.04*r,Y=Math.max(w+.1,.14)*r;S(A,C,W,Y,.062*r,.046*r,$),S(W,Y,q*r,Math.max(w,.05)*r,.046*r,.042*r,$),E(q,w,U)},V=(G,$,U,q)=>{let w=[[G,$],[G-.13*r,$+.16*r],[U-.03*r+u*.5,($+q)/2],[U+u,q]],v=[o.coatBody,o.stripe,o.coatBody,o.white];for(let A=0;A<3;A++)S(w[A][0],w[A][1],w[A+1][0],w[A+1][1],(.06-A*.006)*r,(.054-A*.006)*r,v[A]);S(w[3][0],w[3][1],w[3][0]+.015*r,w[3][1]+.06*r,.046*r,.038*r,o.white)},j=()=>{let G=[[-.34,.73,.64],[-.2,.76,.65],[-.06,.77,.68],[.08,.76,.66],[.2,.74,.65],[.3,.71,.64]];for(let[$,U,q]of G)S($*r,U*r+p,($+.05)*r,q*r,.011*r,.009*r,o.stripe);S(-.4*r,.56*r,-.3*r,.48*r,.013*r,.011*r,o.stripe),S(.3*r,.4*r,.38*r,.4*r,.011*r,.011*r,o.stripe),S(.31*r,.3*r,.38*r,.3*r,.011*r,.011*r,o.stripe)};if(n==="body"){if(t.z(0),s>.85)return r2(t,e,o,i,a);if(s<-.85)return o2(t,e,o,i,u);if(i==="sit"){S(-.34*r,.05*r,.05*r,.04*r,.045*r,.042*r,o.coatBody),S(.05*r,.04*r,.34*r,.05*r,.042*r,.038*r,o.stripe),m(.38*r,.05*r,.06*r,.035*r,o.white),m(-.24*r,.28*r,.24*r,.3*r,o.coatBody,-.15),h([[-.38*r,.1*r],[-.1*r,.62*r],[.22*r,.8*r],[.4*r,.72*r],[.42*r,.34*r],[.3*r,.08*r],[-.05*r,.05*r]],o.coatBody),m(.36*r,.54*r,.07*r,.22*r,o.white,.08),m(-.02*r,.07*r,.11*r,.04*r,o.white),S(.24*r,.46*r,.25*r,.06*r,.055*r,.045*r,o.farCoat),m(.28*r,.04*r,.07*r,.033*r,o.farWhite),S(.36*r,.46*r,.37*r,.06*r,.06*r,.048*r,o.coatBody),m(.4*r,.04*r,.075*r,.034*r,o.white),S(-.3*r,.52*r,-.2*r,.4*r,.013*r,.011*r,o.stripe),S(-.14*r,.6*r,-.06*r,.48*r,.013*r,.011*r,o.stripe);return}if(i==="lie"||i==="curl"){let G=i==="curl";V(-.42*r,.22*r,-.58*r,.3*r),m(0,(G?.3:.26)*r,(G?.44:.5)*r,(G?.3:.24)*r,o.coatBody),m(-.3*r,.24*r,.2*r,.22*r,o.coatBody,.2),G||(S(.34*r,.14*r,.62*r,.06*r,.055*r,.045*r,o.coatBody),m(.66*r,.045*r,.07*r,.033*r,o.white),m(.4*r,.3*r,.09*r,.16*r,o.white,.3)),n2(r,o,S);return}V(-.43*r,.64*r,-.52*r,1.08*r),B(1,o.farCoat,o.farWhite),b(3,o.farCoat,o.farWhite),h([[-.45*r,.6*r],[-.4*r,.74*r],[-.16*r,.79*r+p],[.14*r,.79*r+p],[.34*r,.75*r],[.45*r,.62*r],[.44*r,.47*r],[.32*r,.41*r],[.04*r,.43*r],[-.26*r,.43*r],[-.42*r,.48*r]],o.coatBody),m(-.34*r,.59*r,.16*r,.19*r,o.coatBody),m(.32*r,.57*r,.15*r,.2*r,o.coatBody),h([[.26*r,.77*r],[.48*r,.9*r+f],[.6*r,.72*r+f],[.45*r,.46*r],[.32*r,.52*r]],o.coatBody),b(2,o.coatBody,o.white),B(0,o.coatBody,o.white),j();return}if(n!=="head")return;if(t.z(0),s>.85)return a2(t,e,o,a,f,d);if(s<-.85)return i2(t,e,o,d);let I=.54*r,P=.86*r+f;i==="sit"&&(I=.34*r,P=.94*r+f),i==="lie"&&(I=.56*r,P=.56*r+f),i==="curl"&&(I=.34*r,P=.34*r);let z=.165*r;m(I-z*.1,P-z*.55,z*1.02,z*.92,o.coatBody),i!=="lie"&&i!=="curl"&&(h([[.26*r,.77*r],[.48*r,.9*r+f],[.6*r,.72*r+f],[.45*r,.46*r],[.32*r,.52*r]],o.coatBody),i==="sit"?m(.36*r,.54*r,.07*r,.22*r,o.white,.08):m((.42+s*.02)*r,.58*r,(.055+s*.045)*r,.155*r,o.white,.12)),h([[I-z*.72,P+z*.42],[I-z*.1,P+z*.62],[I-z*.52-d,P+z*1.52]],o.earFar),h([[I-z*.48,P+z*.55],[I+z*.38,P+z*.68],[I-z*.02-d,P+z*1.72]],o.ear),m(I-z*.06,P+z*.08,z*.92,z*.88,o.headCoat,-.05),h([[I+z*.3,P+z*.72],[I+z*.86,P+z*.34],[I+z*.92,P-z*.1],[I+z*.72,P-z*.62],[I+z*.18,P-z*.58]],o.headCoat),h([[I-z*.14,P+z*.82],[I+z*.1,P+z*.88],[I-z*.01-d,P+z*1.4]],o.pink);for(let G of[-.3,-.06,.18])M(I+z*G,P+z*.86,I+z*(G+.03),P+z*.6,o.headStripe);s<-.2||(h([[I+z*.6,P+z*.58],[I+z*.88,P+z*.1],[I+z*.82,P-z*.3],[I+z*.6,P-z*.08]],o.faceWhite),m(I+z*.68,P-z*.4,z*.24,z*.21,o.faceWhite),m(I+z*.48,P-z*.7,z*.28,z*.14,o.faceWhite),a?.blink?M(I+z*.14,P+z*.16,I+z*.48,P+z*.12,o.lid):(m(I+z*.3,P+z*.12,z*.23,z*.26,o.lid),m(I+z*.3,P+z*.11,z*.19,z*.22,o.fogNear),m(I+z*.37,P+z*.21,z*.055,z*.055,o.faceWhite)),s>.25&&!a?.blink&&(m(I+z*.62,P+z*.15,z*.12,z*.2,o.lid),m(I+z*.62,P+z*.14,z*.085,z*.16,o.fogFar),m(I+z*.65,P+z*.2,z*.045,z*.08,o.fogNear)),m(I+z*.9,P-z*.2,z*.12,z*.085,o.pink),M(I+z*.84,P-z*.38,I+z*.68,P-z*.5,o.lid),M(I+z*.66,P-z*.34,I+z*1.18,P-z*.24,o.faceWhite),M(I+z*.66,P-z*.48,I+z*1.12,P-z*.62,o.faceWhite))}function n2(t,e,n){for(let a of[-.3,-.16,-.02,.12,.26])n(a*t,.48*t,(a+.03)*t,.36*t,.013*t,.011*t,e.stripe)}function r2(t,e,n,a,r){let o=e.L,s=a==="sit"||a==="lie"||a==="curl";t.z(.3*o),t.capsule(0,.1*o,0,.05*o,.045*o,.042*o,n.coatBody),t.z(.22*o),t.capsule(0,.05*o,0,.045*o,.042*o,.038*o,n.stripe),t.z(.13*o),t.ellipse(0,.045*o,.06*o,.034*o,n.white),t.z(0);for(let i of[-1,1])t.z(i*.18*o),t.solid(.85),t.ellipse(0,(s?.24:.3)*o,.15*o,(s?.26:.3)*o,n.coatBody),t.solid(0);t.z(0),t.solid(1),t.ellipse(0,(s?.5:.54)*o,.24*o,(s?.36:.34)*o,n.coatBody),t.solid(0),t.solid(.9),t.ellipse(0,.62*o,.16*o,.2*o,n.white),t.ellipse(0,.4*o,.1*o,.18*o,n.white),t.solid(0);for(let i of[-1,1])t.z(i*.135*o),t.capsule(0,.44*o,0,.07*o,.058*o,.048*o,n.coatBody),t.solid(1.1),t.ellipse(0,.04*o,.068*o,.034*o,n.white),t.solid(0),t.z(i*.24*o),t.capsule(0,.58*o,0,.44*o,.012*o,.01*o,n.stripe);t.z(0),t.capsule(0,.42*o,0,.1*o,.01*o,.01*o,n.stripe),t.z(0)}function a2(t,e,n,a,r,o){let s=e.L,i=.94*s+r,l=.21*s;t.z(0),t.solid(.9),t.ellipse(0,.62*s,.16*s,.2*s,n.white),t.ellipse(0,.4*s,.1*s,.18*s,n.white),t.solid(0);for(let f of[-1,1])t.z(f*.13*s),t.capsule(0,i+l*.55,0,i+l*1.45-o,l*.42,l*.07,f<0?n.earFar:n.ear),t.capsule(0,i+l*.82,0,i+l*1.22-o,l*.18,l*.04,n.pink);t.z(0),t.solid(1),t.ellipse(0,i,l*1.02,l*.94,n.headCoat),t.ellipse(0,i-l*.42,l*.88,l*.6,n.headCoat),t.solid(0);for(let f of[-.36,-.13,.13,.36])t.z(f*l),t.line(0,i+l*.92,0,i+l*.64,n.headStripe);t.z(0),t.solid(.55),t.ellipse(0,i+l*.1,l*.3,l*.66,n.faceWhite),t.solid(.85),t.ellipse(0,i-l*.52,l*.46,l*.32,n.faceWhite),t.solid(0);let c=(f,u,d)=>{t.z(f*l*.46),t.solid(1),t.ellipse(0,i+l*.16,l*d,l*.27,n.lid),t.ellipse(0,i+l*.15,l*(d-.05),l*.23,u),t.solid(0),t.z(0)};if(a?.blink){for(let f of[-1,1])t.z(f*l*.46),t.line(0,i+l*.14,0,i+l*.14,n.lid);t.z(0)}else c(-1,n.fogNear,.26),c(1,n.fogFar,.23);t.solid(1),t.ellipse(0,i-l*.42,l*.15,l*.1,n.pink),t.solid(0),t.line(0,i-l*.54,0,i-l*.66,n.lid)}function o2(t,e,n,a,r){let o=e.L;t.z(.14*o+r),t.capsule(0,.62*o,0,1.04*o,.05*o,.04*o,n.coatBody),t.ellipse(0,1.08*o,.045*o,.06*o,n.white),t.z(0);for(let s of[-1,1])t.z(s*.17*o),t.solid(.85),t.ellipse(0,.34*o,.16*o,.3*o,n.coatBody),t.solid(0),t.capsule(0,.3*o,0,.07*o,.055*o,.046*o,n.coatBody),t.solid(1.1),t.ellipse(0,.04*o,.066*o,.033*o,n.white),t.solid(0);t.z(0),t.solid(1),t.ellipse(0,.58*o,.26*o,.3*o,n.coatBody),t.solid(0);for(let s of[-.14,0,.14])t.z(s*o),t.capsule(0,.8*o,0,.62*o,.012*o,.01*o,n.stripe);t.z(0)}function i2(t,e,n,a){let r=e.L,o=.94*r,s=.21*r;for(let i of[-1,1])t.z(i*.13*r),t.capsule(0,o+s*.55,0,o+s*1.45-a,s*.42,s*.07,i<0?n.earFar:n.ear);t.z(0),t.solid(1),t.ellipse(0,o,s*1.02,s*.94,n.headCoat),t.solid(0);for(let i of[-.3,0,.3])t.z(i*s),t.capsule(0,o+s*.8,0,o+s*.3,.012*r,.01*r,n.headStripe);t.z(0)}function Vh(t=54,e={}){let n=null;n=ph({L:t,girth:.36,coat:ha,belly:ha,dark:Ei,outline:4860948,legs:.42,neck:.06,snout:0,headSize:.19,tailW:.05,tailLen:0,ears:"none",name:"jumi",parts:e2.parts,add(r,o,s){Hh(r,o,s,n?.pose)},...e});let a=n.build;return n.build=()=>{a(),n.eye.on=!1,n.eyeFar.on=!1},n}var[jr,To]=il.size;ji(jr,To);var Yr=Ou(il,{view:[jr,To],figures:!1}),Yh=En([5909520,11031576,14711327,16162876,16763274],6),Kh=En([9075304,13351328,15984336,16775142],5),s2=En([10336472,14412542,16317180],3),zi={goldfish:En([8006672,12735518,15759916,16753980],5),carp:En([2898506,4876922,8038580,11851996],5),golden:En([9067008,14196748,16765500,16774056],5)},nd=ya(16753980).map(t=>t*2.2);Ec("plan",Ic({colors:Yr.colors,ramps:[...Wh,Yh,Kh,s2,En([10370396,15170203,16761553],3),...Object.values(zi),...Oc([Yh.slice(1,5),Kh.slice(1,4)],[nd],{steps:5,from:0,to:1,fill:[.06,.05,.09],litClamp:.8})]}));var l2=jh(Yr.stack.apply({...Yr.env,palette:"plan",areas:[],bloom:{halo:.12},lights:{dither:.02},sky:{top:[.1,.09,.28],bottom:[.98,.62,.42]},litClamp:.8}));function rd(t){let e=t>>>0;return()=>(e=e*1664525+1013904223>>>0)/4294967296}var Zh=En([9079490,14211314],3),c2=En([1841722,3288670],3),Qh=En([1851432,3041852,5084245],4),Jh=En([3810325,6964262],3),f2={name:"detail",paint(t){let e=rd(20261219),n=t.layers.sky,a=t.layers.surface,r=t.layers.fore,o=t.layers.mid,s=t.layers.far;for(let i=0;i<46;i++){let l=Math.floor(e()*jr),c=Math.floor(e()*92);e()<.75&&Mr(n,$a(l,c,2,2),Vr(),{ramp:Zh,body:1,emis:26,occ:0},{z:.95,ztest:!1})}for(let[i,l,c]of[[52,58,7],[78,44,5],[196,38,6],[222,54,4]]){let f=go(i-c,l-3,c*2,7,(u,d)=>Math.abs(d-(l-Math.abs(u-i)*.45))<1.1?1:0);Mr(n,f,Vr(),{ramp:c2,body:0,occ:0},{z:.94,ztest:!1})}for(let i=0;i<26;i++){let l=Math.floor(e()*jr),c=196+Math.floor(e()*18),f=7+Math.floor(e()*9),u=go(l-f,c-f,f*2,f*2,(d,p)=>(d-l)**2+(p-c)**2<f*f?1:0);Mr(o,u,Vr(),{ramp:Qh,body:1+i%2,occ:0},{z:.66,ztest:!1})}for(let i=0;i<40;i++){let l=Math.floor(e()*jr),c=132+Math.floor(e()*60);Mr(s,$a(l,c,5,2),Vr(),{ramp:Zh,body:0,occ:0},{z:.9,ztest:!1})}for(let[i,l,c]of[[168,402,13],[226,438,16],[138,452,11],[248,356,9]]){let f=go(i-c,l-4,c*2,9,(u,d)=>((u-i)/c)**2+((d-l)/4)**2<1&&!(u>i&&Math.abs(d-l)<1.4)?1:0);Mr(a,f,Vr(),{ramp:Qh,body:1,occ:0},{z:.42,ztest:!1})}for(let i=0;i<9;i++){let l=4+Math.floor(e()*18),c=356+Math.floor(e()*60);Mr(r,$a(l,c,3,12),Vr(),{ramp:Jh,body:1,occ:0},{z:.2,ztest:!1})}for(let i=0;i<7;i++){let l=248+Math.floor(e()*18),c=340+Math.floor(e()*70);Mr(r,$a(l,c,3,12),Vr(),{ramp:Jh,body:1,occ:0},{z:.2,ztest:!1})}}},Ao=Vh(58),td=66,ed=310,Ps={goldfish:{name:"\u91D1\u9B5A",points:10},carp:{name:"\u9BC9\u9B5A",points:30},golden:{name:"\u91D1\u8272\u5927\u9B5A",points:100}},U0=90,u2=.5,ad=1.5,An=t=>document.getElementById(t),Ra=null;function Ya(t,e=.09,n="triangle",a=.14){try{Ra=Ra||new(window.AudioContext||window.webkitAudioContext);let r=Ra.createOscillator(),o=Ra.createGain();r.type=n,r.frequency.value=t,o.gain.setValueAtTime(a,Ra.currentTime),o.gain.exponentialRampToValueAtTime(.001,Ra.currentTime+e),r.connect(o).connect(Ra.destination),r.start(),r.stop(Ra.currentTime+e)}catch{}}var B0=()=>{Ya(300,.12,"sine",.1),setTimeout(()=>Ya(210,.15,"sine",.09),90)},h2=()=>[660,880,1320].forEach((t,e)=>setTimeout(()=>Ya(t,.14,"triangle",.16),e*90)),d2=()=>Ya(170,.28,"sawtooth",.07);function m2(t){let e=rd((t.seed^20907)>>>0),a={cam:vu({viewW:jr,viewH:To,seed:t.seed}),state:"menu",sub:"idle",t:0,timeLeft:U0,score:0,combo:0,maxCombo:0,caught:0,bites:0,goldenBiteAt:0,goldenDone:!1,goldenMissed:!1,curFish:null,fails:{early:0,late:0,idle:0},bob:{x:196,y:322},ripples:[],fly:null,splash:[],shadows:[{x:40,y:368,v:13,s:1},{x:230,y:416,v:-10,s:1.3},{x:120,y:448,v:8,s:.8}],happyT:0,toastT:0,lastWin:!1,toast(r,o){let s=An("toast");s&&(s.textContent=r,s.classList.add("show")),a.toastT=o?2.4:1.5},prompt(r,o){let s=An("prompt");s&&(s.textContent=r,s.classList.toggle("hot",!!o)),An("reelBtn")?.classList.toggle("ready",!!o)},hud(){if(!An("score"))return;An("score").textContent=a.score+" \u5206",An("timer").textContent=Math.ceil(a.timeLeft)+" \u79D2",An("combo").textContent="\u9023\u64CA "+a.combo,An("caught").textContent=a.caught+" \u689D";let r=An("timeFill");r&&(r.style.width=a.timeLeft/U0*100+"%"),An("timer")?.classList.toggle("danger",a.state==="play"&&a.timeLeft<=10)},placeBobber(){a.bob.x=Math.round(152+e()*96),a.bob.y=Math.round(268+e()*118)},ripple(r,o,s){a.ripples.push({x:r,y:o,t:0,big:!!s})},pickFish(){return a.bites++,a.bites===a.goldenBiteAt&&!a.goldenDone?(a.goldenDone=!0,"golden"):e()<.6?"goldfish":"carp"},schedule(r){a.sub="idle",a.t=r?1.5+e():2+e()*2.5,a.prompt("\u7B49\u9B5A\u4E0A\u9264\u2026\u770B\u6D6E\u6A19")},start(){a.state="play",a.timeLeft=U0,a.score=0,a.combo=0,a.maxCombo=0,a.caught=0,a.bites=0,a.goldenDone=!1,a.goldenMissed=!1,a.goldenBiteAt=3+Math.floor(e()*5),a.fails={early:0,late:0,idle:0},a.fly=null,a.ripples=[],a.placeBobber(),a.schedule(!0),An("startOv")?.classList.add("hidden"),An("endOv")?.classList.add("hidden"),Ya(523,.08),setTimeout(()=>Ya(784,.09),90),a.hud()},end(){a.state="end",a.lastWin=a.score>=200,a.prompt("",!1);let r=0;try{r=parseInt(localStorage.getItem("jumi-fishing-best")||"0",10)||0}catch{}if(a.score>r){r=a.score;try{localStorage.setItem("jumi-fishing-best",String(r))}catch{}}let o=a.fails,s=o.late>=o.early&&o.late>0?`\u6700\u5927\u6F0F\u5206\uFF1A<b>\u592A\u665A\u62C9 ${o.late} \u6B21</b>\u2014\u2014\u6D6E\u6A19\u6C89\u4E0B\u53EA\u6709 1.5 \u79D2\uFF0C\u770B\u5230\u6C89\u5C31\u6309\uFF0C\u5225\u7B49\u3002`:o.early>0?`\u6700\u5927\u6F0F\u5206\uFF1A<b>\u592A\u65E9\u62C9 ${o.early} \u6B21</b>\u2014\u2014\u6D6E\u6A19\u6643\u53EA\u662F\u9B5A\u5728\u8A66\u63A2\uFF0C\u8981\u7B49\u5B83<b>\u6C89\u4E0B\u53BB</b>\u518D\u62C9\u3002`:o.idle>0?`\u4F60\u6709 ${o.idle} \u6B21\u6C92\u9B5A\u5C31\u4E82\u62C9\u2014\u2014\u5148\u770B\u6D6E\u6A19\u6C89\u4E86\u6C92\u3002`:"\u7BC0\u594F\u6293\u5F97\u5F88\u597D\uFF0C\u6C92\u4E82\u62C9\u4E5F\u6C92\u9072\u5230\u3002";An("endText")&&(An("endTitle").textContent=a.score>=300?"\u6293\u9B5A\u9AD8\u624B\uFF01":a.score>=150?"\u6C34\u6876\u6EFF\u6EFF\uFF01":"\u6642\u9593\u5230\uFF01",An("endText").innerHTML=`<b id="final-score">${a.score}</b> \u5206 \xB7 \u91E3\u5230 ${a.caught} \u689D \xB7 \u6700\u9AD8\u9023\u64CA ${a.maxCombo}<br>`+(a.goldenMissed?"<b>\u91D1\u8272\u5927\u9B5A\u4F86\u904E\uFF0C\u4F46\u8DD1\u6389\u4E86</b>\uFF08\u4E00\u5C40\u53EA\u4F86\u4E00\u6B21\uFF0C100 \u5206\u98DB\u4E86\uFF09\u3002<br>":"")+s+`<br>\u6700\u9AD8\u5206 ${r} \u5206\u3002`+(a.score>=300?"<br>\u7117\u7C73\u4ECA\u665A\u5403\u5230\u6490\u3002":a.score>=150?"<br>\u7117\u7C73\u6279\u51C6\uFF0C\u518D\u4F86\u4E00\u5C40\uFF1F":"<br>\u7117\u7C73\u9084\u9913\u8457\uFF0C\u518D\u8A66\u4E00\u6B21\u3002"),An("endOv").classList.remove("hidden"));try{window.JumiPlay?.complete()}catch{}a.hud()},reel(){if(a.state==="play"){if(a.sub==="bite"){let r=Ps[a.curFish];a.combo++,a.maxCombo=Math.max(a.maxCombo,a.combo);let o=a.combo>=3?10:0,s=r.points+o;a.score+=s,a.caught++,a.happyT=.9,a.fly={kind:a.curFish,x0:a.bob.x,y0:a.bob.y,t:0},a.ripple(a.bob.x,a.bob.y,!0),h2(),a.toast(a.curFish==="golden"?`\u91D1\u8272\u5927\u9B5A\uFF01+${s} \u5206`:`\u91E3\u5230${r.name}\uFF01+${s} \u5206${o?"\uFF08\u9023\u64CA +10\uFF09":""}`,a.curFish==="golden"),a.prompt("\u91E3\u5230\u4E86\uFF01"),a.placeBobber(),a.schedule(!1)}else a.sub==="wobble"?(a.fails.early++,B0(),a.toast("\u592A\u65E9\u4E86\uFF01\u6D6E\u6A19\u6643\u662F\u9B5A\u5728\u8A66\u63A2\uFF0C\u7B49\u5B83\u6C89\u4E0B\u53BB\u518D\u62C9"),a.prompt("\u7B49\u5B83\u6C89\u2026")):(a.fails.idle++,B0(),a.toast("\u9084\u6C92\u9B5A\u4E0A\u9264\u2014\u2014\u6D6E\u6A19\u6C89\u4E0B\u53BB\u624D\u62C9"));a.hud()}},step(r){for(let o of a.shadows)o.x+=o.v*r,o.x>jr+30&&(o.x=-30),o.x<-30&&(o.x=jr+30);if(a.ripples=a.ripples.filter(o=>(o.t+=r)<1.1),a.splash=a.splash.filter(o=>(o.t+=r)<.55),a.fly&&(a.fly.t+=r)>.85&&(a.fly=null),a.happyT>0&&(a.happyT-=r),a.toastT>0&&(a.toastT-=r)<=0&&An("toast")?.classList.remove("show"),a.state==="play"){if(a.timeLeft-=r,a.timeLeft<=0){a.timeLeft=0,a.end();return}if(a.t-=r,a.t>0){a.hud();return}if(a.sub==="idle")a.curFish=a.pickFish(),a.sub="wobble",a.t=u2,a.prompt("\u6D6E\u6A19\u5728\u6643\u2026\u5225\u6025"),Ya(520,.08,"triangle",.1),a.ripple(a.bob.x,a.bob.y);else if(a.sub==="wobble"){a.sub="bite",a.t=ad,a.prompt("\u6C89\u4E0B\u53BB\u4E86\uFF01\u5FEB\u62C9\u7AFF\uFF01",!0),B0(),a.ripple(a.bob.x,a.bob.y,!0);for(let o=0;o<10;o++)a.splash.push({x:a.bob.x+(e()-.5)*16,y:a.bob.y,vx:(e()-.5)*36,vy:-34-e()*30,t:0})}else if(a.sub==="bite"){let o=Ps[a.curFish];a.fails.late++,a.combo=0,a.curFish==="golden"&&(a.goldenMissed=!0),d2(),a.ripple(a.bob.x,a.bob.y,!0),a.toast(`${o.name}\u8DD1\u6389\u4E86\u2014\u2014\u6C89\u4E0B\u8D85\u904E 1.5 \u79D2\u6C92\u62C9\uFF0C\u9023\u64CA\u6B78\u96F6`,!0),a.placeBobber(),a.schedule(!1)}a.hud()}}};return t.param("auto",!1)&&a.start(),a.hud(),a}var Ze=null;function p2(t){let e=bu({layers:Yr.stack.layers,stages:[...Yr.stages,f2],view:[jr,To],size:Yr.size,seed:Yr.seed}),n=m2(t);Ze=n;let a=Xn({z:.38,emis:8,emisGI:0}),r=Xn({z:.38,emis:85,emisGI:0}),o=Xn({z:.4,emis:22,emisGI:0}),s=(i,l,c,f,u,d)=>{let p=d?-1:1;i.batch.ellipse(l,c,11*f,5*f,0,u[2]),i.batch.tri(l-p*9*f,c,l-p*17*f,c-6*f,l-p*17*f,c+6*f,u[1]),i.batch.ellipse(l+p*6*f,c-1,2,2,0,u[3]),i.batch.rect(l-2,c-5*f,5*f,2,u[1])};return{camera:n.cam,enter(){t.renderer.setEnvironment(l2),t.renderer.preloadPalette("plan"),t.setLayers(e),t.renderer.setAutoQuality?.(!0)},update(i){n.step(i)},time(i){n.start();for(let l=0,c=Math.round(i/qr);l<c;l++)n.step(qr)},render(i){let l=i.time;i.addLight({x:204,y:205,radius:190,color:nd,kind:"point",intensity:1.25});let c=.86+.14*Math.sin(l*11)*Math.sin(l*5.3+1);i.addLight({x:112,y:234,radius:78,color:ya(16757611).map(g=>g*1.6*c),kind:"point",intensity:1}),i.batch.style(Xn({z:.44,emis:0,emisGI:0}));for(let g of n.shadows)s(i,Math.round(g.x),Math.round(g.y+Math.sin(l*2+g.y)*2),g.s,zi.carp,g.v<0);(n.sub==="wobble"||n.sub==="bite")&&s(i,Math.round(n.bob.x-14+Math.sin(l*6)*3),Math.round(n.bob.y+14),1,zi[n.curFish]||zi.carp,!1),i.batch.style(Xn({z:.43,emis:30,emisGI:0}));for(let g of n.ripples){let S=g.t/1.1,m=(g.big?30:18)*S+4,h=m*.3;for(let M=0;M<22;M++){let y=M/22*Math.PI*2;i.batch.rect(Math.round(g.x+Math.cos(y)*m),Math.round(g.y+Math.sin(y)*h),2,1,14217976)}}let f=n.sub==="bite"?7:n.sub==="wobble"?Math.sin(l*30)*2:Math.sin(l*1.6)*1.5,u=168,d=238+f,p=98,x=288,F=n.bob.y+(n.sub==="bite"?6:Math.round(Math.sin(l*2.4)*2)),_=n.bob.x+(n.sub==="wobble"?Math.round(Math.sin(l*26)*3):0);i.batch.style(Xn({z:.36,emis:0,emisGI:0})),i.batch.line(p,x,u,d,3,5913120),i.batch.line(u,d,_,F-8,1,15919832),i.batch.style(o),n.sub==="bite"?i.batch.capsule(_,F-2,_,F+4,3,2,16729943):(i.batch.capsule(_,F-11,_,F-3,4,4,16729943),i.batch.rect(_-4,F-3,8,4,16775142),i.batch.capsule(_,F+1,_,F+7,3,1,16729943)),i.batch.style(Xn({z:.35,emis:40,emisGI:0}));for(let g of n.splash)i.batch.rect(Math.round(g.x+g.vx*g.t),Math.round(g.y+g.vy*g.t+130*g.t*g.t),2,2,15398911);if(n.fly){let g=n.fly.t/.85,S=n.fly.x0+(100-n.fly.x0)*g,m=n.fly.y0+(292-n.fly.y0)*g-Math.sin(g*Math.PI)*84;i.batch.style(n.fly.kind==="golden"?r:a),s(i,Math.round(S),Math.round(m),n.fly.kind==="golden"?1.5:1.15,zi[n.fly.kind],!0)}Ao.pose.mode="sit",Ao.pose.turn=1,Ao.pose.tail=Math.sin(l*(n.happyT>0?14:3))*.7,Ao.pose.headTilt=n.sub==="bite"?.35:.18+Math.sin(l*1.3)*.06,Ao.build(),Ao.draw(i,td,ed-(n.happyT>0?Math.round(Math.abs(Math.sin(n.happyT*12))*5):0),jn.ACTOR,"jumi")},inspect(){return{state:n.state,sub:n.sub,score:n.score,combo:n.combo,caught:n.caught,timeLeft:Math.ceil(n.timeLeft),fails:{...n.fails},warnings:Yr.warnings}},boxes(){return[{name:"jumi",role:"hero",x:td-30,y:ed-62,w:62,h:64},{name:"bobber",x:n.bob.x-8,y:n.bob.y-14,w:16,h:24}]}}}var Us=document.getElementById("view");function od(){let t=Us.getBoundingClientRect();return Math.max(.1,Math.min(t.width/jr,t.height/To))}var Fi=await Xh({canvas:Us,width:jr,height:To,seed:Yr.seed,scenes:{level:p2},initial:"level",input:{preset:"platformer"},rendererOptions:{depth:Yr.stack.depth,quality:"low",letterbox:[.1,.09,.28],scale:od()}});Fi.start();Us.focus();var Bs=()=>Fi.renderer.setScale(od());addEventListener("resize",Bs);addEventListener("orientationchange",()=>setTimeout(Bs,60));window.visualViewport?.addEventListener("resize",Bs);Bs();An("startBtn")?.addEventListener("click",()=>Ze.start());An("againBtn")?.addEventListener("click",()=>Ze.start());An("reelBtn")?.addEventListener("click",()=>Ze.reel());Us.addEventListener("pointerdown",()=>Ze.reel());addEventListener("keydown",t=>{t.code==="Space"&&(t.preventDefault(),Ze.reel())});An("shareBtn")?.addEventListener("click",async()=>{let t=`\u7117\u7C73\u6293\u9B5A\u9AD8\u624B\uFF1A\u6211 90 \u79D2\u91E3\u4E86 ${Ze.caught} \u689D\u3001${Ze.score} \u5206\uFF0C\u6700\u9AD8\u9023\u64CA ${Ze.maxCombo}${Ze.goldenMissed?"\uFF0C\u91D1\u8272\u5927\u9B5A\u9084\u88AB\u6211\u653E\u8DD1\u4E86":""}\u3002\u6D6E\u6A19\u6C89\u4E0B 1.5 \u79D2\uFF0C\u4F60\u62C9\u5F97\u53CA\u55CE\uFF1F`;try{if(window.JumiShare){let e=await JumiShare.share({text:t,medium:"endcard",campaign:"fishing"});Ze.toast(e==="cancelled"?"\u6C92\u5206\u4EAB\u4E5F\u6C92\u95DC\u4FC2":"\u6230\u5831\u9001\u51FA\u53BB\u4E86")}else await navigator.clipboard.writeText(t+" https://jumi-games.pages.dev/games/fishing/?utm_source=share&utm_medium=endcard&utm_campaign=fishing"),Ze.toast("\u6230\u5831\u8907\u88FD\u597D\u4E86")}catch{Ze.toast("\u5206\u4EAB\u5931\u6557\uFF0C\u518D\u8A66\u4E00\u6B21")}});window.__fishing={start:()=>Ze.start(),reel:()=>Ze.reel(),state:()=>Ze&&{state:Ze.state,sub:Ze.sub,score:Ze.score,combo:Ze.combo,caught:Ze.caught,timeLeft:Math.ceil(Ze.timeLeft),fish:Ze.curFish,fails:{...Ze.fails},viewFill:Fi.renderer.layout.canvasW?+(Fi.renderer.layout.w/Fi.renderer.layout.canvasW).toFixed(3):0,endText:document.getElementById("endText")?.textContent||""},forceFish(t){Ps[t]&&(Ze.curFish=t)},forceBite(t){Ze.state!=="play"&&Ze.start(),Ps[t]&&(Ze.curFish=t),Ze.sub="bite",Ze.t=ad,Ze.prompt("\u6C89\u4E0B\u53BB\u4E86\uFF01\u5FEB\u62C9\u7AFF\uFF01",!0)},forceEnd(){Ze.timeLeft=.01}};
