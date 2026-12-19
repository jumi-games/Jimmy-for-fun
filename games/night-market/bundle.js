var k1=Object.create;var Gl=Object.defineProperty;var A1=Object.getOwnPropertyDescriptor;var T1=Object.getOwnPropertyNames;var S1=Object.getPrototypeOf,E1=Object.prototype.hasOwnProperty;var tn=(t,e,n)=>()=>{if(n)throw n[0];try{return t&&(e=t(t=0)),e}catch(r){throw n=[r],r}};var z1=(t,e)=>()=>{try{return e||t((e={exports:{}}).exports,e),e.exports}catch(n){throw e=0,n}},L1=(t,e)=>{for(var n in e)Gl(t,n,{get:e[n],enumerable:!0})},F1=(t,e,n,r)=>{if(e&&typeof e=="object"||typeof e=="function")for(let a of T1(e))!E1.call(t,a)&&a!==n&&Gl(t,a,{get:()=>e[a],enumerable:!(r=A1(e,a))||r.enumerable});return t};var R1=(t,e,n)=>(n=t!=null?k1(S1(t)):{},F1(e||!t||!t.__esModule?Gl(n,"default",{value:t,enumerable:!0}):n,t));var of=z1((rf,us)=>{(function(t,e){typeof us=="object"&&us.exports?us.exports=e():t.NMLogic=e()})(typeof self<"u"?self:rf,function(){"use strict";for(var t=480,e=640,n=98,r=120,a=300,i=8,s={A:{id:"A",name:"\u566A\u97F3\u63A9\u8B77",time:30,goalCollect:6,goalRare:2,kickLimit:3,speed:255,recordRate:28,collectAt:72,drainBase:6.5,drainCurve:220,meowCd:1.2,meowCost:26,meowNoise:30,rareWindow:2.2,coverRecordMul:1.7,coverDrainMul:.3},B:{id:"B",name:"\u51CC\u6668\u66B4\u885D",time:30,goalCollect:7,goalRare:0,kickLimit:2,speed:320,recordRate:30,collectAt:68,drainBase:9,drainCurve:260,meowCd:2.5,meowCost:6,meowNoise:8,rareWindow:0,dashMul:1.9,dashTime:.9,comboWindow:7,comboBonus:40,closeTimes:[6,10,14,18,22]}},o=[{id:"chicken",name:"\u9E79\u9165\u96DE",color:"#e07b39",freq:330,shout:"\u9E79\u9165\u96DE\uFF01\u73FE\u70B8\u7684\u5594\uFF01",rareShout:"\u9E79\u9165\u96DE\uFF5E\u4E5D\u5C64\u5854\u591A\u4E00\u9EDE\u5566\uFF01"},{id:"boba",name:"\u73CD\u5976",color:"#c98bb9",freq:392,shout:"\u73CD\u73E0\u5976\u8336\uFF5E\u534A\u7CD6\u53BB\u51B0\uFF01",rareShout:"\u73CD\u5976\uFF01\u73CD\u73E0\u525B\u716E\u597D Q \u7684\u5594\uFF01"},{id:"balloon",name:"\u5C04\u6C23\u7403",color:"#4aa3df",freq:440,shout:"\u5C04\u6C23\u7403\uFF01\u5341\u767C\u4E94\u5341\uFF01",rareShout:"\u5C04\u6C23\u7403\uFF01\u7834\u4E94\u9846\u9001\u5927\u5A03\u5A03\uFF01"},{id:"goldfish",name:"\u6488\u91D1\u9B5A",color:"#e05252",freq:494,shout:"\u6488\u91D1\u9B5A\uFF5E\u7D19\u7DB2\u4E0D\u7834\uFF01",rareShout:"\u6488\u91D1\u9B5A\uFF01\u6488\u5230\u5E7E\u96BB\u5E36\u5E7E\u96BB\uFF01"},{id:"tofu",name:"\u81ED\u8C46\u8150",color:"#8a9a5b",freq:262,shout:"\u81ED\u8C46\u8150\uFF01\u8D8A\u81ED\u8D8A\u9999\uFF01",rareShout:"\u81ED\u8C46\u8150\uFF5E\u6CE1\u83DC\u81EA\u5DF1\u52A0\u5230\u6EFF\uFF01"},{id:"tanghulu",name:"\u7CD6\u846B\u8606",color:"#d43d6e",freq:523,shout:"\u7CD6\u846B\u8606\uFF01\u51B0\u7CD6\u7684\u5594\uFF01",rareShout:"\u7CD6\u846B\u8606\uFF5E\u8349\u8393\u7684\u5269\u6700\u5F8C\u4E00\u4E32\uFF01"},{id:"ring",name:"\u5957\u5708\u5708",color:"#3fb27f",freq:370,shout:"\u5957\u5708\u5708\uFF01\u5957\u5230\u5C31\u5E36\u8D70\uFF01",rareShout:"\u5957\u5708\u5708\uFF01\u6700\u5F8C\u4E00\u6392\u5927\u734E\u5594\uFF01"},{id:"corn",name:"\u70E4\u7389\u7C73",color:"#e3b505",freq:294,shout:"\u70E4\u7389\u7C73\uFF01\u91AC\u5237\u4E09\u5C64\uFF01",rareShout:"\u70E4\u7389\u7C73\uFF5E\u70AD\u706B\u73FE\u70E4\u7B49\u4E00\u4E0B\u5594\uFF01"}],l=[],c=0;c<4;c++)l.push({x:72,y:118+c*132}),l.push({x:408,y:118+c*132});function u(h){var d=h>>>0;return function(){d|=0,d=d+1831565813|0;var M=Math.imul(d^d>>>15,1|d);return M=M+Math.imul(M^M>>>7,61|M)^M,((M^M>>>14)>>>0)/4294967296}}function f(h,d){for(var M=h.slice(),y=M.length-1;y>0;y--){var T=Math.floor(d()*(y+1)),I=M[y];M[y]=M[T],M[T]=I}return M}function m(h,d){var M=s[d]||s.A,y=u((h||1)*31+(M.id==="B"?7:3)),T=f(o,y),I=T.map(function(j,X){return{def:j,x:l[X].x,y:l[X].y,completeness:0,patience:100,patienceMul:.78+y()*.62,locked:!1,closed:!1,rare:!1,rareTimer:0,shoutTimer:y()*1.6,bubble:"",bubbleT:0,closeAt:-1,closeWarned:!1}});if(M.id==="B"){var b=f(I.map(function(j,X){return X}),y);M.closeTimes.forEach(function(j,X){I[b[X]].closeAt=j})}var G=[];return M.id==="A"&&[5,13,21].forEach(function(j){var X=j+(y()*2-1);G.push({start:X,end:X+3.5,warned:!1,started:!1})}),{seed:h,mode:M.id,cfg:M,t:0,timeLeft:M.time,px:t/2,py:e-56,stun:0,dashT:0,noise:0,kicks:0,meows:0,meowCd:0,stalls:I,activeIdx:-1,rng:y,coverWindows:G,coverState:"off",combo:0,maxCombo:0,lastCollectT:-99,scoreBonus:0,over:!1,win:!1,reason:"",events:[]}}function p(h){return h.stalls.filter(function(d){return d.completeness>=h.cfg.collectAt}).length}function x(h){return h.stalls.filter(function(d){return d.rare}).length}function _(h){var d=0;h.stalls.forEach(function(y){d+=Math.floor(y.completeness)*(y.rare?2:1)});var M=d+h.scoreBonus-h.kicks*r;return h.win&&(M+=a+Math.floor(h.timeLeft)*i),Math.max(0,M)}function w(h){var d=-1,M=1e9;return h.stalls.forEach(function(y,T){if(!y.locked){var I=Math.hypot(y.x-h.px,y.y-h.py);I<M&&(M=I,d=T)}}),{idx:d,dist:M}}function g(h){return h.coverState==="on"}function v(h,d,M){if(h.over)return h;var y=h.cfg;if(h.events.length=0,h.t+=M,h.timeLeft-=M,h.meowCd>0&&(h.meowCd-=M),h.stun>0&&(h.stun-=M),h.dashT>0&&(h.dashT-=M),h.noise=Math.max(0,h.noise-9*M),y.id==="A"){var T="off";h.coverWindows.forEach(function(S){h.t>=S.start&&h.t<S.end?(T="on",S.started||(S.started=!0,h.events.push({type:"coverOn",idx:-1}))):h.t>=S.start-1.2&&h.t<S.start&&(T!=="on"&&(T="warn"),S.warned||(S.warned=!0,h.events.push({type:"coverWarn",idx:-1})))}),h.coverState==="on"&&T!=="on"&&h.events.push({type:"coverOff",idx:-1}),h.coverState=T}if(y.id==="B"&&h.stalls.forEach(function(S,q){S.closeAt<0||S.locked||(!S.closeWarned&&h.t>=S.closeAt-3&&S.completeness<y.collectAt&&(S.closeWarned=!0,h.events.push({type:"closeWarn",idx:q})),h.t>=S.closeAt&&S.completeness<y.collectAt&&(S.locked=!0,S.closed=!0,S.rareTimer=0,S.bubble="\u6253\u70CA\u5566\uFF01\u660E\u5929\u518D\u4F86\uFF01",S.bubbleT=2,h.events.push({type:"closed",idx:q})))}),h.stun<=0&&d){var I=d.mx||0,b=d.my||0,G=Math.hypot(I,b);G>1&&(I/=G,b/=G);var j=y.speed*(h.dashT>0?y.dashMul:1);h.px=Math.max(26,Math.min(t-26,h.px+I*j*M)),h.py=Math.max(64,Math.min(e-26,h.py+b*j*M))}h.stalls.forEach(function(S){var q=h.px-S.x,H=h.py-S.y;Math.abs(q)<60&&Math.abs(H)<54&&(60-Math.abs(q)<54-Math.abs(H)?h.px=S.x+(q>=0?60:-60):h.py=S.y+(H>=0?54:-54))}),h.px=Math.max(36,Math.min(t-36,h.px)),h.py=Math.max(64,Math.min(e-26,h.py));var X=w(h);if(h.activeIdx=X.idx>=0&&X.dist<=n?X.idx:-1,d&&d.meow&&h.meowCd<=0&&h.stun<=0)if(h.meowCd=y.meowCd,h.meows++,h.events.push({type:"meow",idx:h.activeIdx}),y.id==="B")h.dashT=y.dashTime,h.events.push({type:"dash",idx:h.activeIdx}),h.activeIdx>=0&&(h.noise=Math.min(100,h.noise+y.meowNoise),h.stalls[h.activeIdx].patience-=y.meowCost);else if(h.activeIdx>=0){var C=h.stalls[h.activeIdx],Q=g(h);Q||(h.noise=Math.min(100,h.noise+y.meowNoise),C.patience-=y.meowCost,h.stalls.forEach(function(S,q){q!==h.activeIdx&&!S.locked&&Math.hypot(S.x-C.x,S.y-C.y)<150&&(S.patience-=2.5)})),!C.rare&&C.rareTimer<=0?(C.rareTimer=y.rareWindow,C.bubble=C.def.rareShout,C.bubbleT=y.rareWindow,h.events.push({type:"rareStart",idx:h.activeIdx})):(C.bubble="\u55B5\u4EC0\u9EBC\u5566\uFF01",C.bubbleT=1.2)}else h.noise=Math.min(100,h.noise+10);h.stalls.forEach(function(S,q){if(S.bubbleT>0&&(S.bubbleT-=M),!S.locked)if(q===h.activeIdx){var H=y.recordRate*(1-S.completeness/150);S.rareTimer>0&&(H*=1.5),g(h)&&(H*=y.coverRecordMul);var k=S.completeness;S.completeness=Math.min(100,S.completeness+H*M),k<y.collectAt&&S.completeness>=y.collectAt&&(h.events.push({type:"collected",idx:q}),y.id==="B"&&(h.combo=h.t-h.lastCollectT<=y.comboWindow?h.combo+1:1,h.maxCombo=Math.max(h.maxCombo,h.combo),h.combo>1&&(h.scoreBonus+=y.comboBonus*(h.combo-1),h.events.push({type:"combo",idx:q,combo:h.combo})),h.lastCollectT=h.t)),y.id==="B"&&!S.rare&&S.completeness>=95&&(S.rare=!0,h.events.push({type:"rareGot",idx:q}));var A=(y.drainBase+S.completeness*S.completeness/y.drainCurve)*S.patienceMul*(1+h.noise/45);g(h)&&(A*=y.coverDrainMul),S.patience-=A*M,S.shoutTimer-=M,S.shoutTimer<=0&&(S.shoutTimer=1.7,S.bubbleT<=0&&(S.bubble=S.def.shout,S.bubbleT=1.3),h.events.push({type:"shout",idx:q})),S.rareTimer>0&&(S.rareTimer-=M,S.rareTimer<=0&&!S.rare&&(S.rare=!0,h.events.push({type:"rareGot",idx:q})))}else S.patience=Math.min(100,S.patience+5*M),S.rareTimer>0&&(S.rareTimer=0)}),h.stalls.forEach(function(S,q){!S.locked&&S.patience<=0&&(S.locked=!0,S.patience=0,S.rareTimer=0,S.completeness=Math.min(S.completeness,y.collectAt-15),S.rare=!1,S.bubble="\u8D70\u958B\u5566\uFF01\u5435\u6B7B\u4E86\uFF01",S.bubbleT=2,h.kicks++,h.noise=Math.min(100,h.noise+10),h.px=t/2,h.stun=.8,h.events.push({type:"kick",idx:q}))});var O=h.stalls.filter(function(S){return!S.locked&&S.completeness<y.collectAt}).length;return p(h)>=y.goalCollect&&x(h)>=y.goalRare?(h.over=!0,h.win=!0,h.reason="collect"):h.kicks>=y.kickLimit?(h.over=!0,h.win=!1,h.reason="kicks"):h.timeLeft<=0&&(h.timeLeft=0,h.over=!0,h.win=!1,h.reason=p(h)+O<y.goalCollect?"closed":"time"),h.over&&h.events.push({type:"over",idx:-1}),h}return{W:t,H:e,MODES:s,RECORD_RADIUS:n,STALL_DEFS:o,createGame:m,step:v,score:_,collectedCount:p,rareCount:x,nearestStall:w,coverNow:g}})});function ds(t,e,n){t=Math.max(1,Math.round(+t||0)),e=Math.max(1,Math.round(+e||0));let r=n!==void 0&&n>0?+n:Math.min(t,e)/360,a=`${t}x${e}@${r}`,i=hs.get(a);if(i)return i;let s=t*e/230400;return i=Object.freeze({w:t,h:e,k:r,area:s,px:(o,l=1)=>o===0?0:Math.sign(o)*Math.max(l,Math.round(Math.abs(o)*r)),len:o=>o*r,count:(o,l=1)=>Math.max(l,Math.round(o*s)),fx:o=>Math.round(o*t),fy:o=>Math.round(o*e)}),hs.size>64&&hs.clear(),hs.set(a,i),i}function ms(t,e,n){let r=ds(t,e,n);if(!da[1]&&da[0]>0&&r.k!==1&&!da[2]){da[2]=1;let a=`setFrame(${r.w}, ${r.h}): the frame was asked ${da[0]} time(s) before it was set, and answered 640 \xD7 360 (unit 1): whatever was built then (kits, figures, feel tables at a module's top level) took its size DEFAULTS at that size and keeps them; this frame's unit is ${Math.round(r.k*1e3)/1e3}. Call setFrame(w, h) FIRST in the module (createApp calls it too, but only when it runs)`;N1.push(a),typeof console<"u"&&console.warn(`[pixelcore] ${a}`)}return da[1]=1,qn=r,qn}function An(){return da[1]||da[0]++,qn}function lf(){return qn}function Ae(t){if(t==null)return da[1]||da[0]++,qn;if(typeof t=="number")return t>0?ds(qn.w,qn.h,t):qn;if(Array.isArray(t)||ArrayBuffer.isView(t)){let e=t;return e.length>=2&&e[0]>0&&e[1]>0?Hl(e[0],e[1]):qn}if(typeof t!="object"&&typeof t!="function")return qn;if(typeof t.px=="function"&&typeof t.k=="number")return t;if(t.unit!==void 0&&t.unit!==null&&t.unit!==t&&typeof t.unit!="function"){let e=t.unit;if(typeof e!="number"||e>0)return Ae(e)}return t.view&&t.view!==t&&typeof t.view=="object"&&t.view.length>=2?Ae(t.view):t.viewW>0&&t.viewH>0?Hl(t.viewW,t.viewH):typeof t.width=="number"&&typeof t.height=="number"&&t.width>0&&t.height>0&&t.albedo===void 0?Hl(t.width,t.height):(da[1]||da[0]++,qn)}function Ve(t,e){return!(t>0)||!(e>0)?(da[1]||da[0]++,qn.k):t===qn.w&&e===qn.h?qn.k:Math.min(t,e)/360}function nr(t,e,n,r){let a=Ae(n),i=a.k,s={...t};if(i===1)return s;for(let o of e){let l=s[o];typeof l=="number"?s[o]=l*i:Array.isArray(l)&&(s[o]=l.map(c=>typeof c=="number"?c*i:c))}if(r)for(let o of r){let l=s[o];typeof l=="number"?s[o]=a.px(l):Array.isArray(l)&&(s[o]=l.map(c=>typeof c=="number"?a.px(c):c))}return s}var hs,qn,da,N1,Hl,me=tn(()=>{hs=new Map;qn=ds(640,360),da=new Int32Array(3),N1=[];Hl=(t,e)=>Math.round(t)===qn.w&&Math.round(e)===qn.h?qn:ds(t,e)});function yf(t){let e=t.getContext("webgl2",{alpha:!1,antialias:!1,depth:!1,stencil:!1,premultipliedAlpha:!1,preserveDrawingBuffer:!1,powerPreference:"high-performance",desynchronized:!0});if(!e)throw new Error("WebGL2 is required but not available");let n=e.getExtension("EXT_color_buffer_float"),r=e.getExtension("EXT_color_buffer_half_float"),a=e.getExtension("OES_texture_float_linear"),i=e.getExtension("WEBGL_debug_renderer_info"),s={floatTargets:!!(n||r),floatLinear:!!a,maxTextureSize:e.getParameter(e.MAX_TEXTURE_SIZE),maxDrawBuffers:e.getParameter(e.MAX_DRAW_BUFFERS),renderer:String(i?e.getParameter(i.UNMASKED_RENDERER_WEBGL):e.getParameter(e.RENDERER)),software:!1,timerExt:e.getExtension("EXT_disjoint_timer_query_webgl2")};return s.software=/swiftshader|llvmpipe|softpipe|software|basic render/i.test(s.renderer),e.pixelStorei(e.UNPACK_ALIGNMENT,1),e.pixelStorei(e.PACK_ALIGNMENT,1),Mf(e),{gl:e,caps:s}}function Mf(t){let e=Ms.get(t);if(e)return e.bytes=0,e.sizes=new WeakMap,e.kinds.clear(),e;let n=e={bytes:0,sizes:new WeakMap,kinds:new Map};Ms.set(t,n);let r=a=>{let i=t[a].bind(t);try{t[a]=s=>{if(s){let o=n.sizes.get(s);if(o){n.bytes-=o.b,n.sizes.delete(s);let l=n.kinds.get(o.k);l&&(l.n--,l.bytes-=o.b,l.n<=0&&n.kinds.delete(o.k))}}i(s)}}catch{}};return r("deleteTexture"),r("deleteRenderbuffer"),n}function P1(t,e){switch(e){case t.RGBA16F:case t.RGBA16UI:case t.RGBA16I:return 8;case t.RGBA32F:return 16;case t.R8:return 1;case t.RG8:case t.R16F:return 2;case t.RGB8:return 3;default:return 4}}function wf(t,e,n,r){let a=Ms.get(t)||Mf(t);a.sizes.set(e,{b:n,k:r}),a.bytes+=n;let i=a.kinds.get(r);i?(i.n++,i.bytes+=n):a.kinds.set(r,{n:1,bytes:n})}function U1(t,e){switch(e){case t.RGBA8:return"RGBA8";case t.RGBA16F:return"RGBA16F";case t.RGBA16UI:return"RGBA16UI";case t.RG8:return"RG8";case t.R8:return"R8";case t.RG16F:return"RG16F";case t.R16F:return"R16F";case t.RGBA32F:return"RGBA32F";case t.R11F_G11F_B10F:return"R11F_G11F_B10F";case t.RGB8:return"RGB8";default:return"0x"+e.toString(16)}}function gf(t){let e=Ms.get(t);return e?e.bytes:0}function Pe(t,e,n,r="program"){let a=xf(t,t.VERTEX_SHADER,e,r+".vs"),i=xf(t,t.FRAGMENT_SHADER,n,r+".fs"),s=t.createProgram();if(t.attachShader(s,a),t.attachShader(s,i),t.linkProgram(s),!t.getProgramParameter(s,t.LINK_STATUS)){let m=t.getProgramInfoLog(s);throw t.deleteProgram(s),new Error(`[gl] link failed for ${r}: ${m}`)}t.deleteShader(a),t.deleteShader(i);let o={},l={},c=t.getProgramParameter(s,t.ACTIVE_UNIFORMS);for(let m=0;m<c;m++){let p=t.getActiveUniform(s,m);if(!p)continue;let x=p.name.replace(/\[0\]$/,""),_=t.getUniformLocation(s,p.name);o[x]=_,l[x]=B1(t,p.type,p.size,_)}let u={},f=t.getProgramParameter(s,t.ACTIVE_ATTRIBUTES);for(let m=0;m<f;m++){let p=t.getActiveAttrib(s,m);p&&(u[p.name]=t.getAttribLocation(s,p.name))}return{program:s,loc:o,attr:u,use(){t.useProgram(s)},set(m){for(let p in m){let x=l[p];x&&x(m[p])}}}}function _f(t,e){bf.set(t,e||"")}function xf(t,e,n,r){let a=t.createShader(e),i=bf.get(t);if(i){let s=/^\s*#version[^\n]*\n/.exec(n);s&&(n=s[0]+i+(i.endsWith(`
`)?"":`
`)+n.slice(s[0].length))}if(t.shaderSource(a,n),t.compileShader(a),!t.getShaderParameter(a,t.COMPILE_STATUS)){let s=t.getShaderInfoLog(a)||"",o=n.split(`
`).map((l,c)=>String(c+1).padStart(4)+": "+l).join(`
`);throw t.deleteShader(a),new Error(`[gl] compile failed for ${r}:
${s}
${o}`)}return a}function B1(t,e,n,r){let a=n>1;switch(e){case t.FLOAT:return a?i=>t.uniform1fv(r,i):i=>t.uniform1f(r,i);case t.FLOAT_VEC2:return i=>t.uniform2fv(r,i);case t.FLOAT_VEC3:return i=>t.uniform3fv(r,i);case t.FLOAT_VEC4:return i=>t.uniform4fv(r,i);case t.INT:case t.BOOL:return a?i=>t.uniform1iv(r,i):i=>t.uniform1i(r,i);case t.INT_VEC2:case t.BOOL_VEC2:return i=>t.uniform2iv(r,i);case t.INT_VEC3:case t.BOOL_VEC3:return i=>t.uniform3iv(r,i);case t.INT_VEC4:case t.BOOL_VEC4:return i=>t.uniform4iv(r,i);case t.FLOAT_MAT2:return i=>t.uniformMatrix2fv(r,!1,i);case t.FLOAT_MAT3:return i=>t.uniformMatrix3fv(r,!1,i);case t.FLOAT_MAT4:return i=>t.uniformMatrix4fv(r,!1,i);case t.SAMPLER_2D:case t.SAMPLER_3D:case t.SAMPLER_2D_ARRAY:case t.INT_SAMPLER_2D:case t.UNSIGNED_INT_SAMPLER_2D:{let i=e===t.SAMPLER_3D?t.TEXTURE_3D:e===t.SAMPLER_2D_ARRAY?t.TEXTURE_2D_ARRAY:t.TEXTURE_2D;return s=>{if(typeof s=="number"){t.uniform1i(r,s);return}t.activeTexture(t.TEXTURE0+s.unit),t.bindTexture(s.target||i,s.tex),t.uniform1i(r,s.unit)}}default:return()=>{throw new Error("[gl] unsupported uniform type 0x"+e.toString(16))}}}function an(t,e){let n=t.createTexture(),r=e.depth?t.TEXTURE_3D:t.TEXTURE_2D,a=e.internalFormat??t.RGBA8,i=e.format??t.RGBA,s=e.type??t.UNSIGNED_BYTE,o=e.filter??t.NEAREST,l=e.wrap??t.CLAMP_TO_EDGE;return t.bindTexture(r,n),e.depth?(t.texImage3D(r,0,a,e.width,e.height,e.depth,0,i,s,e.data??null),t.texParameteri(r,t.TEXTURE_WRAP_R,l)):t.texImage2D(r,0,a,e.width,e.height,0,i,s,e.data??null),t.texParameteri(r,t.TEXTURE_MIN_FILTER,o),t.texParameteri(r,t.TEXTURE_MAG_FILTER,o),t.texParameteri(r,t.TEXTURE_WRAP_S,l),t.texParameteri(r,t.TEXTURE_WRAP_T,l),wf(t,n,e.width*e.height*(e.depth||1)*P1(t,a),`${e.width}x${e.height}${e.depth?"x"+e.depth:""} ${U1(t,a)}`),n}function ke(t,e){let n=e.attachments??[{}],r=t.createFramebuffer();t.bindFramebuffer(t.FRAMEBUFFER,r);let a=n.map((l,c)=>{let u=an(t,{width:e.width,height:e.height,...l});return t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+c,t.TEXTURE_2D,u,0),u}),i=null;e.depth&&(i=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,i),t.renderbufferStorage(t.RENDERBUFFER,t.DEPTH_COMPONENT24,e.width,e.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.RENDERBUFFER,i),i&&wf(t,i,e.width*e.height*4,`${e.width}x${e.height} depth`));let s=t.checkFramebufferStatus(t.FRAMEBUFFER);if(s!==t.FRAMEBUFFER_COMPLETE)throw new Error("[gl] framebuffer incomplete: 0x"+s.toString(16));t.bindFramebuffer(t.FRAMEBUFFER,null);let o=a.map((l,c)=>t.COLOR_ATTACHMENT0+c);return{fbo:r,tex:a,depth:i,width:e.width,height:e.height,bind(){t.bindFramebuffer(t.FRAMEBUFFER,r),t.viewport(0,0,e.width,e.height),t.drawBuffers(o)},dispose(){t.deleteFramebuffer(r),a.forEach(l=>t.deleteTexture(l)),i&&t.deleteRenderbuffer(i)}}}function Xe(t){t.bindVertexArray(null),t.drawArrays(t.TRIANGLES,0,3)}function Ua(t,e){return e.floatTargets?{internalFormat:t.RGBA16F,format:t.RGBA,type:t.HALF_FLOAT}:{internalFormat:t.RGBA8,format:t.RGBA,type:t.UNSIGNED_BYTE}}function vf(t,e){let r=e.timerExt,a={},i=[],s=[],o=[],l=null;return{results:a,get pendingCount(){return s.length},get poolSize(){return i.length},begin(c){if(!r||l||s.length>=64)return;let u=i.length?i.pop():t.createQuery();if(!u)return;t.beginQuery(r.TIME_ELAPSED_EXT,u),l=u;let f=o.length?o.pop():{name:"",q:null};f.name=c,f.q=u,s.push(f)},end(){!r||!l||(t.endQuery(r.TIME_ELAPSED_EXT),l=null)},poll(){if(!r||s.length===0)return a;let c=t.getParameter(r.GPU_DISJOINT_EXT),u=0;for(let f=0;f<s.length;f++){let m=s[f],p=m.q;p!==l&&t.getQueryParameter(p,t.QUERY_RESULT_AVAILABLE)?(c||(a[m.name]=t.getQueryParameter(p,t.QUERY_RESULT)/1e6),i.push(p),m.q=null,o.push(m)):s[u++]=m}return s.length=u,a},dispose(){l&&(t.endQuery(r.TIME_ELAPSED_EXT),l=null);for(let c of s)c.q&&t.deleteQuery(c.q);for(let c of i)t.deleteQuery(c);s.length=0,i.length=0,o.length=0}}}var Ms,Ze,bf,Zn=tn(()=>{Ms=new WeakMap;Ze=`#version 300 es
precision highp float;
out vec2 v_uv;
void main() {
  vec2 p = vec2(float((gl_VertexID << 1) & 2), float(gl_VertexID & 2));
  v_uv = p;
  gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0);
}`;bf=new WeakMap});function Zr(t){if(typeof t=="number"){if(!(t>=0&&t<32))throw new RangeError(`materialId: id ${t} is outside 0..31`);return t|0}if(!t)return 0;let e=ws(t.receive,1,2),n=ws(t.gloss,0,1),r=ws(t.transl,0,1),a=ws(t.reflect,0,1),i=e+n*64+r*64*32+a*64*32*32+(t.unlit?2048*32*32:0),s=kf.get(i);if(s!==void 0)return s;if(ai>=32)throw new RangeError("materialId: more than 32 distinct materials (light props are held in 1/16 steps: merge the ones that differ by less)");let o=ai++,l=o*8;return mr[l]=e/Kr,mr[l+1]=n/Kr,mr[l+2]=r/Kr,mr[l+3]=a/Kr,mr[l+4]=t.unlit?1:0,kf.set(i,o),Tf++,o}function Sf(){for(let t=1;t<ai;t++)if(mr[t*8+4]>.5)return!0;return!1}function n0(t=new Uint8Array(256)){for(let e=0;e<32;e++){let n=e*8,r=mr,a=e<ai;t[e*4]=Math.round((a?r[n]:1)*112),t[e*4+1]=Math.round(r[n+1]*255),t[e*4+2]=Math.round(r[n+2]*255),t[e*4+3]=Math.round(r[n+3]*255);let i=(32+e)*4;t[i]=r[n+4]>.5?255:0,t[i+1]=0,t[i+2]=0,t[i+3]=0}return t}var Af,mr,Kr,kf,ai,Tf,ws,gs,e0,pr=tn(()=>{Af=2.2767857142857144,mr=new Float32Array(256);mr[0]=1;Kr=16,kf=new Map([[Kr,0]]),ai=1,Tf=1,ws=(t,e,n)=>{let r=t==null?e:+t;return Math.max(0,Math.min(n*Kr,Math.round((r===r?r:e)*Kr)))};gs=()=>ai,e0=()=>Tf});function oi(t=ri,e={}){let n=[];for(let M of Object.keys(t)){let y=t[M];if(!y||typeof y.z!="number"||!(y.z>0&&y.z<=1))throw new Error(`depth band ${M}: z must be in (0, 1]`);n.push({name:M,z:y.z,parallax:typeof y.parallax=="number"?y.parallax:1})}for(let M of j1)if(!n.some(y=>y.name===M))throw new Error(`depth model needs a ${M} band`);n.sort((M,y)=>M.z-y.z);let r={},a={};for(let M of n)r[M.name]=M.z,a[M.name]=M.parallax;let i=r.WALL,s=r.FRONT,o=n.filter(M=>M.z>i&&M.parallax!==1&&M.z<.97),l=n.filter(M=>M.z>=.97),c=o.length?o[o.length-1].z:i,u=(M,y)=>(M+y)/2,f=e.bgStart??(o.length?u(i,o[0].z):u(i,1)),m=o.length>1?u(o[0].z,o[1].z):2,p=o.length>2?u(o[1].z,o[2].z):2,x=[];for(let M=0;M<n.length;M++){let y=n[M],T=n[M+1];if(!T){x.push([1/0,y.parallax]);break}T.parallax!==y.parallax&&x.push([u(y.z,T.z),y.parallax])}let _=M=>{for(let[y,T]of x)if(M<y)return T;return x[x.length-1][1]},w=Fn(x[x.length-1][1]);for(let M=x.length-2;M>=0;M--)w=`(z) < ${Fn(x[M][0])} ? ${Fn(x[M][1])} : ${w}`;let g={playMin:e.playMin??s-.05,playMax:e.playMax??i,behind:e.behind??i+.02,frameZ:e.frameZ??.18,fullFg:e.fullFg??s-.02,skyZ:e.skyZ??.97,airZ:e.airZ??.5,tol:e.tol??.045},v=Math.round(r.HERO*255),h=Math.round(r.ACTOR*255),d=[`#define Z_FRONT ${Fn(s)}`,`#define Z_WALL ${Fn(i)}`,`#define Z_FAR ${Fn(c)}`,`#define Z_SURFACE ${Fn(r.SURFACE)}`,`#define PLAY_Z_MIN ${Fn(g.playMin)}`,`#define PLAY_Z_MAX ${Fn(g.playMax)}`,`#define Z_BEHIND ${Fn(g.behind)}`,`#define Z_FRAME ${Fn(g.frameZ)}`,`#define Z_FULL_FG ${Fn(g.fullFg)}`,`#define Z_BG_START ${Fn(f)}`,`#define Z_BG_SPLIT1 ${Fn(m)}`,`#define Z_BG_SPLIT2 ${Fn(p)}`,`#define Z_AIR ${Fn(g.airZ)}`,`#define CLS_TOL ${Fn(g.tol)}`,`#define ZB_ACTOR_MIN ${Fn(v-1)}`,`#define ZB_ACTOR_MAX ${Fn(h+1)}`,`#define ZB_HERO_MAX ${Fn(v+1.5)}`,`#define PARALLAX_OF(z) (${w})`].join(`
`)+`
`;return Object.freeze({Z:Object.freeze(r),PARALLAX:Object.freeze(a),bands:Object.freeze(n),...g,bgStart:f,bgSplit1:m,bgSplit2:p,far:c,zToByte:hn,byteToZ:X1,parallaxOf:_,glsl:d,parallaxGlsl:w})}var ri,j1,Fn,xr,hn,X1,dn,On,ty,ey,ny,fn=tn(()=>{ri=Object.freeze({NEAR:{z:.06,parallax:1.25},FORE:{z:.14,parallax:1.1},FRONT:{z:.3},HERO:{z:.36},ACTOR:{z:.38},SURFACE:{z:.42},PROP:{z:.46},WALL:{z:.56},BG1:{z:.68,parallax:.75},BG2:{z:.8,parallax:.5},BG3:{z:.92,parallax:.25},SKY:{z:1,parallax:.05}}),j1=["FRONT","HERO","ACTOR","SURFACE","WALL"],Fn=t=>Number.isInteger(t)?t.toFixed(1):String(t),xr=.97,hn=t=>Math.max(1,Math.min(255,Math.round(t*255))),X1=t=>t/255;dn=oi(),On=dn.Z,ty=dn.PARALLAX,ey=dn.playMin,ny=dn.playMax});var Nn,bs,Ba,Fr,_s,vs,yr,ks,ja=tn(()=>{Nn=`#version 300 es
precision highp float;
precision highp int;
precision highp sampler2D;
precision mediump sampler3D;
`,bs=`
// depth defines: see depth.js (Z_FRONT, Z_WALL, PLAY_Z_MIN, PLAY_Z_MAX, \u2026)
`,Ba=`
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
`,_s=`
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
`,vs=`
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
`,yr=`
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
`,ks=`
vec2 homeView(vec2 lp, vec2 par, vec2 range, out vec2 homeCam) {
  homeCam = clamp((lp - VIEW_HALF) / max(par, vec2(1.0e-3)), vec2(0.0), range);
  return lp - homeCam * par;
}
`});var a0,Ef,As,Ts,Ss,zf,r0,o0,Lf,Ff,Rf,If=tn(()=>{ja();a0=0,Ef=1,As=2,Ts=3,Ss=4,zf=5,r0=6,o0=7,Lf=`
#define T_RECT 0
#define T_RECT_ROT 1
#define T_LINE 2
#define T_CAPSULE 3
#define T_CIRCLE 4
#define T_ELLIPSE 5
#define T_QUAD 6
#define T_TRI 7
`,Ff=`#version 300 es
precision highp float;
precision highp int;
${Lf}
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
`,Rf=`${Nn}
${Lf}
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
${vs}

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
`});function Dn(t){let e={...t},n=0;t.z!==void 0&&(n|=To,e._zb=hn(t.z)),t.occ!==void 0&&(n|=fi,e._occ=So(t.occ)),t.emis!==void 0&&(n|=ui,e._emis=So(t.emis)),t.shade!==void 0&&(n|=hi,e._shade=t.shade==="round"?1:t.shade==="bevel"?2:0),t.outline!==void 0&&(n|=di,e._outline=t.outline===null||t.outline===!1||t.outline<0?-1:t.outline|0);let r=V1(t);return r!==-2&&(n|=mi,e._egi=r),t.mat!==void 0&&(n|=pi,e._mat=Zr(t.mat)),e._m=n,Object.freeze(e)}var $1,Ls,ii,vo,si,q1,i0,Rr,Or,ma,So,G1,W1,ko,li,Aa,ci,Es,Mr,Ta,wr,zs,gr,Ao,Ir,Of,H1,V1,To,fi,ui,hi,di,mi,pi,s0,Eo,Fs,Qn=tn(()=>{pr();Zn();fn();If();$1=hn(On.ACTOR),Ls=12,ii=Ls*4,vo=64<<16,si=8388608,q1=16<<24,i0=32<<24,Rr=.75,Or=6,ma=(t,e)=>t>>16&255|t&65280|(t&255)<<16|e<<24,So=t=>t===!0?255:t<0?0:t>255?255:t|0,G1=t=>{let e=t.z;return e!==void 0?hn(e):-1},W1=t=>{let e=t.emis;return e!==void 0?So(e):-1},ko=new Float64Array(2),li=0,Aa=1,ci=2,Es=3,Mr=4,Ta=5,wr=6,zs=7,gr=8,Ao=9,Ir=10,Of=14,H1=t=>1+Math.round((t<0?0:t>255?255:t)*Of/255),V1=t=>t.emisGI!==void 0?t.emisGI===null||t.emisGI===!1||t.emisGI<0?-1:t.emisGI>255?255:t.emisGI|0:t.noGI!==void 0?t.noGI?0:-1:-2,To=1,fi=2,ui=4,hi=8,di=16,mi=32,pi=64;s0=class{constructor(e){this._m=0,this._zb=0,this._occ=0,this._emis=0,this._shade=0,this._outline=-1,this._egi=-1,this._mat=0,this._v=new Float64Array(3),this._sh="flat",this._ol=null,this._eg=null,e&&(e.z!==void 0&&(this.z=e.z),e.occ!==void 0&&(this.occ=e.occ),e.emis!==void 0&&(this.emis=e.emis),e.shade!==void 0&&(this.shade=e.shade),e.outline!==void 0&&(this.outline=e.outline),e.mat!==void 0&&(this.mat=e.mat),e.emisGI!==void 0?this.emisGI=e.emisGI:e.noGI!==void 0&&(this.noGI=e.noGI))}get z(){return this._m&To?this._v[0]:void 0}set z(e){if(e===void 0){this._m&=~To;return}this._m|=To,this._v[0]=e,this._zb=hn(e)}get zb(){return this._zb}set zb(e){this._m|=To,this._zb=e|0,this._v[0]=(e|0)/255}get mat(){return this._m&pi?this._mat:void 0}set mat(e){if(e===void 0){this._m&=~pi;return}this._m|=pi,this._mat=Zr(e)}get occ(){return this._m&fi?this._v[1]:void 0}set occ(e){if(e===void 0){this._m&=~fi;return}this._m|=fi,this._v[1]=e===!0?255:+e,this._occ=So(e)}get emis(){return this._m&ui?this._v[2]:void 0}set emis(e){if(e===void 0){this._m&=~ui;return}this._m|=ui,this._v[2]=e===!0?255:+e,this._emis=So(e)}get shade(){return this._m&hi?this._sh:void 0}set shade(e){if(e===void 0){this._m&=~hi;return}this._m|=hi,this._sh=e,this._shade=e==="round"?1:e==="bevel"?2:0}get outline(){return this._m&di?this._ol:void 0}set outline(e){if(e===void 0){this._m&=~di;return}this._m|=di,this._ol=e,this._outline=e===null||e===!1||e<0?-1:e|0}get emisGI(){return this._m&mi?this._eg:void 0}set emisGI(e){if(e===void 0){this._m&=~mi;return}this._m|=mi,this._eg=e,this._egi=e===null||e===!1||e<0?-1:e>255?255:e|0}get noGI(){}set noGI(e){e!==void 0&&(this.emisGI=e?0:null)}},Eo=t=>new s0(t),Fs=class{constructor(e=4096){this._cap=e,this._defZB=$1,this._buf=new ArrayBuffer(e*ii),this._f=new Float32Array(this._buf),this._u=new Uint32Array(this._buf),this.count=0,this.lastCount=0,this._scratch=new Float32Array(256),this._sx=new Float32Array(128),this._sy=new Float32Array(128),this._sw=new Float64Array(128),this._lb=new Float64Array(Or*64),this.hasEmissive=!1,this._uploaded=0,this._s=new Int32Array(12),this._s[Mr]=-1,this._s[gr]=-1,this.resetStyle(),this._gl=null,this._prog=null,this._vao=null,this._vbo=null}get defaultZ(){return this._defZB/255}set defaultZ(e){this._defZB=hn(e)}resetStyle(){return this._s[li]=this._defZB,this._s[zs]=0,this._s[ci]=0,this._s[Es]=0,this._s[Mr]=-1,this._s[gr]=-1,this._s[Ao]=0,this._restyle(),this}style(e){let n=e._m;if(n!==void 0){let u=e;return n&To&&(this._s[li]=u._zb),n&fi&&(this._s[zs]=u._occ),n&ui&&(this._s[ci]=u._emis),n&hi&&(this._s[Es]=u._shade),n&di&&(this._s[Mr]=u._outline),n&mi&&(this._s[gr]=u._egi),n&pi&&(this._s[Ao]=u._mat),this._restyle(),this}let r=e,a=this._s,i=r.occ,s=r.shade,o=r.outline,l=r.emisGI;if("z"in r){let u=G1(r);u>=0&&(a[li]=u)}if(i!==void 0&&(a[zs]=So(i)),"emis"in r){let u=W1(r);u>=0&&(a[ci]=u)}if(s!==void 0&&(a[Es]=s==="round"?1:s==="bevel"?2:0),o!==void 0&&(a[Mr]=o===null||o===!1||o<0?-1:o),l!==void 0)a[gr]=l===null||l===!1||l<0?-1:l>255?255:l|0;else{let u=r.noGI;u!==void 0&&(a[gr]=u?0:-1)}let c=r.mat;return c!==void 0&&(a[Ao]=Zr(c)),this._restyle(),this}styleZ(e,n){return this.style(e),this._s[li]=n|0,this._restyle(),this}_restyle(){this._s[Aa]=this._s[gr]>=0?H1(this._s[gr]):this._s[zs],this._s[Ta]=(this._s[li]|this._s[ci]<<8|this._s[Es]<<20|(this._s[Mr]>=0?vo:0))>>>0,this._s[Ir]=this._s[Ao]<<24,this._s[wr]=this._s[Mr]>=0?ma(this._s[Mr],this._s[Ao]>0?this._s[Ao]:255):this._s[Ir]}_next(){return this.count===this._cap&&this._grow(),(this._s[gr]<0?this._s[ci]!==0:this._s[gr]>0)&&(this.hasEmissive=!0),this.count++*Ls}_grow(){let e=this._cap*2,n=new ArrayBuffer(e*ii);new Uint32Array(n).set(this._u),this._buf=n,this._f=new Float32Array(n),this._u=new Uint32Array(n),this._cap=e}hash(){let e=this._u,n=this.count*Ls,r=2166136261^this.count,a=0;for(let i=0;i<n;i++){let s=e[i];r=Math.imul(r^s,16777619),a=a+Math.imul(s^i,2654435761)|0}return(r^a>>>7^Math.imul(a,2246822507))&1073741823}clear(){return this.count=0,this.hasEmissive=!1,this}rect(e,n,r,a,i,s=0){if(r<0&&(e+=r,r=-r),a<0&&(n+=a,a=-a),r===0||a===0)return this;let o=this._next(),l=this._f,c=this._u;return s===0?(l[o]=e,l[o+1]=n,l[o+2]=e+r,l[o+3]=n+a,l[o+4]=0,l[o+5]=0,l[o+6]=0,l[o+7]=0,c[o+9]=(this._s[Ta]|a0<<16)>>>0):(l[o]=e+r*.5,l[o+1]=n+a*.5,l[o+2]=r*.5,l[o+3]=a*.5,l[o+4]=Math.cos(s),l[o+5]=Math.sin(s),l[o+6]=0,l[o+7]=0,c[o+9]=(this._s[Ta]|Ef<<16)>>>0),c[o+8]=ma(i,this._s[Aa]),c[o+10]=this._s[wr],l[o+11]=(r<a?r:a)*.5,this}pixel(e,n,r){let a=this._next(),i=this._f,s=this._u;return e=Math.floor(e),n=Math.floor(n),i[a]=e,i[a+1]=n,i[a+2]=e+1,i[a+3]=n+1,i[a+4]=0,i[a+5]=0,i[a+6]=0,i[a+7]=0,s[a+8]=ma(r,this._s[Aa]),s[a+9]=(this._s[Ta]&~vo|a0<<16)>>>0,s[a+10]=this._s[Ir],i[a+11]=.5,this}line(e,n,r,a,i,s){if(!(i>=0&&i<=4096))throw new RangeError(`r.batch.line(x0, y0, x1, y1, width, color): width ${i} is not a px width (PixelBuf.line takes color, width; r.batch.line takes width, color)`);return i>=1.5?this.capsule(e,n,r,a,i*.5,i*.5,s):(this._thin(e,n,r,a,ma(s,this._s[Aa]),this._s[Ta]),this)}_thin(e,n,r,a,i,s){let o=r-e,l=a-n,c=0;if(Math.abs(o)>=Math.abs(l)?o<0:l<0){let p=e;e=r,r=p,p=n,n=a,a=p,c=i0}let u=this._next(),f=this._f,m=this._u;f[u]=e,f[u+1]=n,f[u+2]=r,f[u+3]=a,f[u+4]=0,f[u+5]=0,f[u+6]=0,f[u+7]=0,m[u+8]=i,m[u+9]=(s&~(vo|si)|As<<16|c)>>>0,m[u+10]=this._s[Ir],f[u+11]=.5}capsule(e,n,r,a,i,s,o){return this._capsule(e,n,r,a,i,s,ma(o,this._s[Aa]),this._s[Ta],this._s[wr],0,!0),this}_capsule(e,n,r,a,i,s,o,l,c,u,f){i<0&&(i=0),s<0&&(s=0);let m=i>s?i:s;if(m<Rr){f&&this._thin(e,n,r,a,o,(l|u)>>>0);return}let p=r-e,x=a-n,_=i-s;if(p*p+x*x<=_*_+1e-6){i>=s?this._circle(e,n,i,o,l,c):this._circle(r,a,s,o,l,c);return}let w=this._next(),g=this._f,v=this._u;g[w]=e,g[w+1]=n,g[w+2]=r,g[w+3]=a,g[w+4]=i,g[w+5]=s,g[w+6]=0,g[w+7]=0,v[w+8]=o,v[w+9]=(l|Ts<<16|u|(f&&(i<Rr||s<Rr)?si:0))>>>0,v[w+10]=c,g[w+11]=m}circle(e,n,r,a){return r<Rr?this.pixel(e,n,a):(this._circle(e,n,r,ma(a,this._s[Aa]),this._s[Ta],this._s[wr]),this)}_circle(e,n,r,a,i,s){let o=this._next(),l=this._f,c=this._u;l[o]=e,l[o+1]=n,l[o+2]=r,l[o+3]=0,l[o+4]=0,l[o+5]=0,l[o+6]=0,l[o+7]=0,c[o+8]=a,c[o+9]=(i|Ss<<16)>>>0,c[o+10]=s,l[o+11]=r}ellipse(e,n,r,a,i,s){r<.5&&(r=.5),a<.5&&(a=.5);let o=this._next(),l=this._f,c=this._u;return l[o]=e,l[o+1]=n,l[o+2]=r,l[o+3]=a,l[o+4]=i?Math.cos(i):1,l[o+5]=i?Math.sin(i):0,l[o+6]=0,l[o+7]=0,c[o+8]=ma(s,this._s[Aa]),c[o+9]=(this._s[Ta]|zf<<16)>>>0,c[o+10]=this._s[wr],l[o+11]=r<a?r:a,this}tri(e,n,r,a,i,s,o){let l=(r-e)*(s-n)-(i-e)*(a-n);if(l===0)return this;let c=r-e,u=a-n,f=i-r,m=s-a,p=e-i,x=n-s,_=Math.sqrt(c*c+u*u)+Math.sqrt(f*f+m*m)+Math.sqrt(p*p+x*x),w=ma(o,this._s[Aa]);return ko[1]=Math.abs(l)/_,l>0?this._poly3(e,n,r,a,i,s,w,7):this._poly3(e,n,i,s,r,a,w,7),this}quad(e,n,r,a,i,s,o,l,c){let u=e*a-r*n+(r*s-i*a)+(i*l-o*s)+(o*n-e*l);if(u===0)return this;let f=r-e,m=a-n,p=i-r,x=s-a,_=o-i,w=l-s,g=e-o,v=n-l,h=Math.sqrt(f*f+m*m)+Math.sqrt(p*p+x*x)+Math.sqrt(_*_+w*w)+Math.sqrt(g*g+v*v),d=ma(c,this._s[Aa]);return ko[1]=Math.abs(u)/h,u>0?this._poly4(e,n,r,a,i,s,o,l,d,15):this._poly4(e,n,o,l,i,s,r,a,d,15),this}_poly3(e,n,r,a,i,s,o,l){let c=this._next(),u=this._f,f=this._u;u[c]=e,u[c+1]=n,u[c+2]=r,u[c+3]=a,u[c+4]=i,u[c+5]=s,u[c+6]=i,u[c+7]=s,f[c+8]=o,f[c+9]=(this._s[Ta]|o0<<16|l<<24)>>>0,f[c+10]=this._s[wr],u[c+11]=ko[1]}_poly4(e,n,r,a,i,s,o,l,c,u){let f=this._next(),m=this._f,p=this._u;m[f]=e,m[f+1]=n,m[f+2]=r,m[f+3]=a,m[f+4]=i,m[f+5]=s,m[f+6]=o,m[f+7]=l,p[f+8]=c,p[f+9]=(this._s[Ta]|r0<<16|u<<24)>>>0,p[f+10]=this._s[wr],m[f+11]=ko[1]}_load(e){let n=e.length;if(n===0)return 0;if(ArrayBuffer.isView(e))return this._scratch.length<n&&(this._scratch=new Float32Array(n*2)),this._scratch.set(e),n>>1;let r=e[0];if(typeof r=="number")return this._scratch.length<n&&(this._scratch=new Float32Array(n*2)),this._scratch.set(e),n>>1;let a=n;this._scratch.length<a*2&&(this._scratch=new Float32Array(a*4));let i=this._scratch;if(r.length!==void 0)for(let s=0;s<a;s++){let o=e[s];i[s*2]=o[0],i[s*2+1]=o[1]}else for(let s=0;s<a;s++){let o=e[s];i[s*2]=o.x,i[s*2+1]=o.y}return a}poly(e,n){let r=this._load(e);if(r<3)return this;let a=this._scratch,i=0,s=0;for(let m=0,p=r-1;m<r;p=m++){i+=a[p*2]*a[m*2+1]-a[m*2]*a[p*2+1];let x=a[m*2]-a[p*2],_=a[m*2+1]-a[p*2+1];s+=Math.sqrt(x*x+_*_)}if(i===0)return this;let o=ma(n,this._s[Aa]),l=Math.abs(i)/s;if(i<0)for(let m=0,p=r-1;m<p;m++,p--){let x=a[m*2];a[m*2]=a[p*2],a[p*2]=x,x=a[m*2+1],a[m*2+1]=a[p*2+1],a[p*2+1]=x}let c=this._s[Ta],u=this._s[wr],f=1;for(;f+2<r;){let m=6|(f===1?1:0)|(f+2===r-1?8:0),p=f*2,x=this._next(),_=this._f,w=this._u;_[x]=a[0],_[x+1]=a[1],_[x+2]=a[p],_[x+3]=a[p+1],_[x+4]=a[p+2],_[x+5]=a[p+3],_[x+6]=a[p+4],_[x+7]=a[p+5],w[x+8]=o,w[x+9]=(c|r0<<16|m<<24)>>>0,w[x+10]=u,_[x+11]=l,f+=2}if(f+1<r){let m=f*2,p=this._next(),x=this._f,_=this._u;x[p]=a[0],x[p+1]=a[1],x[p+2]=a[m],x[p+3]=a[m+1],x[p+4]=a[m+2],x[p+5]=a[m+3],x[p+6]=a[m+2],x[p+7]=a[m+3],_[p+8]=o,_[p+9]=(c|o0<<16|(6|(f===1?1:0))<<24)>>>0,_[p+10]=u,x[p+11]=l}return this}strip(e,n,r){let a=this._load(e);if(a<2)return this;this._sx.length<a&&(this._sx=new Float32Array(a*2),this._sy=new Float32Array(a*2));let i=this._scratch,s=this._sx,o=this._sy;for(let u=0;u<a;u++)s[u]=i[u*2],o[u]=i[u*2+1];if(typeof n=="number")return this.polyline(s,o,a,n,r);let l=typeof n=="function"?a:n.length;this._sw.length<(l>a?l:a)&&(this._sw=new Float64Array((l>a?l:a)*2));let c=this._sw;if(typeof n=="function"){let u=1/(a-1);c[0]=n(0);for(let f=1;f<a;f++)c[f]=n(f*u)}else c.set(n);return this.polyline(s,o,a,c,r)}polyline(e,n,r,a,i,s=0){if(r<2)return this;if(!ArrayBuffer.isView(e)||!ArrayBuffer.isView(n)){let f=e.length>n.length?e.length:n.length;this._sx.length<f&&(this._sx=new Float32Array(f*2),this._sy=new Float32Array(f*2)),this._sx.set(e),this._sy.set(n),e=this._sx,n=this._sy}if(typeof a!="number"&&!ArrayBuffer.isView(a)){let f=a.length;this._sw.length<f&&(this._sw=new Float64Array(f*2)),this._sw.set(a),a=this._sw}let o=ma(i,this._s[Aa]),l=(this._s[Ta]&~vo)>>>0,c=r>2?q1:0,u=typeof a=="number"?null:a;return ko[0]=typeof a=="number"?a:0,this._s[Mr]>=0?(this._chainXY(e,n,r,s,u,ma(this._s[Mr],this._s[Aa]),(l&-65281)>>>0,c,0,!0),this._chainXY(e,n,r,s,u,o,l,c,1,!1)):this._chainXY(e,n,r,s,u,o,l,c,0,!0),this}_chainXY(e,n,r,a,i,s,o,l,c,u){let f=((o|l)&~(vo|si))>>>0,m=ko[0]*.5-c,p=Math.max(0,i!==null?i[a]*.5-c:m);for(let x=0;x+1<r;x++){let _=a+x,w=Math.max(0,i!==null?i[_+1]*.5-c:m),g=e[_],v=n[_],h=e[_+1],d=n[_+1],M=p>w?p:w,y=h-g,T=d-v,I=p-w;if(M<Rr){if(u){let b=0;if(Math.abs(y)>=Math.abs(T)?y<0:T<0){let C=g;g=h,h=C,C=v,v=d,d=C,b=i0}let G=this._next(),j=this._f,X=this._u;j[G]=g,j[G+1]=v,j[G+2]=h,j[G+3]=d,j[G+4]=0,j[G+5]=0,j[G+6]=0,j[G+7]=0,X[G+8]=s,X[G+9]=(f|As<<16|b)>>>0,X[G+10]=this._s[Ir],j[G+11]=.5}}else if(y*y+T*T<=I*I+1e-6){let b=this._next(),G=this._f,j=this._u;G[b]=p>=w?g:h,G[b+1]=p>=w?v:d,G[b+2]=M,G[b+3]=0,G[b+4]=0,G[b+5]=0,G[b+6]=0,G[b+7]=0,j[b+8]=s,j[b+9]=(o|Ss<<16)>>>0,j[b+10]=this._s[Ir],G[b+11]=M}else{let b=this._next(),G=this._f,j=this._u;G[b]=g,G[b+1]=v,G[b+2]=h,G[b+3]=d,G[b+4]=p,G[b+5]=w,G[b+6]=0,G[b+7]=0,j[b+8]=s,j[b+9]=(o|Ts<<16|l|(u&&(p<Rr||w<Rr)?si:0))>>>0,j[b+10]=this._s[Ir],G[b+11]=M}p=w}}lines(e,n,r=-1,a=0){if(!ArrayBuffer.isView(e)){let f=e.length;this._lb.length<f&&(this._lb=new Float64Array(f*2)),this._lb.set(e),e=this._lb}let i=this._s[Aa],s=this._s[Ta],o=this._s[wr],l=(s&~(vo|si))>>>0,c=r>=0,u=c?ma(r|0,i):0;for(let f=0;f<n;f++){let m=(a+f)*Or,p=e[m],x=e[m+1],_=e[m+2],w=e[m+3],g=e[m+4]*.5,v=c?u:ma(e[m+5]|0,i),h=_-p,d=w-x;if(g<Rr){let M=0;if(Math.abs(h)>=Math.abs(d)?h<0:d<0){let b=p;p=_,_=b,b=x,x=w,w=b,M=i0}let y=this._next(),T=this._f,I=this._u;T[y]=p,T[y+1]=x,T[y+2]=_,T[y+3]=w,T[y+4]=0,T[y+5]=0,T[y+6]=0,T[y+7]=0,I[y+8]=v,I[y+9]=(l|As<<16|M)>>>0,I[y+10]=this._s[Ir],T[y+11]=.5}else if(h*h+d*d<=1e-6){let M=this._next(),y=this._f,T=this._u;y[M]=p,y[M+1]=x,y[M+2]=g,y[M+3]=0,y[M+4]=0,y[M+5]=0,y[M+6]=0,y[M+7]=0,T[M+8]=v,T[M+9]=(s|Ss<<16)>>>0,T[M+10]=o,y[M+11]=g}else{let M=this._next(),y=this._f,T=this._u;y[M]=p,y[M+1]=x,y[M+2]=_,y[M+3]=w,y[M+4]=g,y[M+5]=g,y[M+6]=0,y[M+7]=0,T[M+8]=v,T[M+9]=(s|Ts<<16)>>>0,T[M+10]=o,y[M+11]=g}}return this}init(e){this._gl=e,this._prog=Pe(e,Ff,Rf,"batch"),this._vao=e.createVertexArray(),this._vbo=e.createBuffer(),e.bindVertexArray(this._vao),e.bindBuffer(e.ARRAY_BUFFER,this._vbo);let n=(r,a,i,s,o,l=!1)=>{e.enableVertexAttribArray(r),l?e.vertexAttribIPointer(r,a,i,ii,o):e.vertexAttribPointer(r,a,i,s,ii,o),e.vertexAttribDivisor(r,1)};n(0,4,e.FLOAT,!1,0),n(1,4,e.FLOAT,!1,16),n(2,4,e.UNSIGNED_BYTE,!0,32),n(3,4,e.UNSIGNED_BYTE,!1,36,!0),n(4,4,e.UNSIGNED_BYTE,!0,40),n(5,1,e.FLOAT,!1,44),e.bindVertexArray(null),e.bindBuffer(e.ARRAY_BUFFER,null)}flush(e,n,r,a){let i=this._gl,s=this.count;return this.lastCount=s,!i||!this._prog||s===0?0:(i.bindVertexArray(this._vao),i.bindBuffer(i.ARRAY_BUFFER,this._vbo),i.bufferData(i.ARRAY_BUFFER,this._cap*ii,i.STREAM_DRAW),i.bufferSubData(i.ARRAY_BUFFER,0,this._u,0,s*Ls),i.useProgram(this._prog.program),i.uniform2f(this._prog.loc.u_origin,e,n),i.uniform2f(this._prog.loc.u_bufSize,r,a),i.drawArraysInstanced(i.TRIANGLE_STRIP,0,4,s),i.bindVertexArray(null),this._uploaded=s,s)}redraw(e,n,r,a){let i=this._gl,s=this._uploaded<this.count?this._uploaded:this.count;return!i||!this._prog||s===0?0:(i.bindVertexArray(this._vao),i.useProgram(this._prog.program),i.uniform2f(this._prog.loc.u_origin,e,n),i.uniform2f(this._prog.loc.u_bufSize,r,a),i.drawArraysInstanced(i.TRIANGLE_STRIP,0,4,s),i.bindVertexArray(null),s)}dispose(){let e=this._gl;e&&(this._prog&&e.deleteProgram(this._prog.program),this._vao&&e.deleteVertexArray(this._vao),this._vbo&&e.deleteBuffer(this._vbo),this._prog=null,this._vao=null,this._vbo=null,this._gl=null)}}});function Df(t,e){l0.set(t,e),xi.delete(t),zo.delete(t)}function Y1(t){return[br(t>>16&255),br(t>>8&255),br(t&255)]}function Cf(t,e,n){let r=Math.cbrt(.4122214708*t+.5363325363*e+.0514459929*n),a=Math.cbrt(.2119034982*t+.6806995451*e+.1073969566*n),i=Math.cbrt(.0883024619*t+.2817188376*e+.6299787005*n);_r[0]=.2104542553*r+.793617785*a-.0040720468*i,_r[1]=1.9779984951*r-2.428592205*a+.4505937099*i,_r[2]=.0259040371*r+.7827717662*a-.808675766*i}function Pf(t,e={}){let n=typeof performance<"u"?()=>performance.now():()=>0,r=e.size??64,a=e.maxDitherDist??.25,i=e.deadZone??.08,s=e.chromaWeight??4,o=Math.min(256,t.length);if(o<1)throw new Error("[palette] empty palette");let l=n(),c=new Uint8Array(256*4),u=new Float64Array(o*3);for(let C=0;C<o;C++){let Q=t[C],O=Q>>16&255,S=Q>>8&255,q=Q&255;c[C*4]=O,c[C*4+1]=S,c[C*4+2]=q,c[C*4+3]=255,Cf(br(O),br(S),br(q)),u[C*3]=_r[0],u[C*3+1]=_r[1],u[C*3+2]=_r[2]}let f=Array.from({length:o},(C,Q)=>Q).sort((C,Q)=>u[C*3]-u[Q*3]),m=new Float64Array(o),p=new Float64Array(o),x=new Float64Array(o),_=new Int32Array(o);for(let C=0;C<o;C++){let Q=f[C];m[C]=u[Q*3],p[C]=u[Q*3+1],x[C]=u[Q*3+2],_[C]=Q}let w=new Int32Array(o+1),g=[],v=[];for(let C=0;C<o;C++){w[C]=g.length;for(let Q=0;Q<o;Q++){if(Q===C)continue;let O=u[C*3]-u[Q*3],S=(u[C*3+1]-u[Q*3+1])*s,q=(u[C*3+2]-u[Q*3+2])*s,H=O*O+S*S+q*q;if(H>1e-10&&H<=a*a){let k=u[Q*3]-u[C*3],A=u[Q*3+1]-u[C*3+1],z=u[Q*3+2]-u[C*3+2];g.push(Q),v.push(k,A,z,k*k+A*A+z*z)}}}w[o]=g.length;let h=Int32Array.from(g),d=Float64Array.from(v),M=new Float64Array(r);for(let C=0;C<r;C++){let Q=(C+.5)/r;M[C]=Q<=.04045?Q/12.92:Math.pow((Q+.055)/1.055,2.4)}let y=new Uint8Array(r*r*r*4),T={size:r,data:y,palette:c,count:o,buildMs:0},I=0,b=!1,G=n()-l;function j(C){let Q=C*r*r*4,O=M[C];for(let S=0;S<r;S++){let q=M[S],H=-1;for(let k=0;k<r;k++,Q+=4){let A=M[k],z=Math.cbrt(.4122214708*A+.5363325363*q+.0514459929*O),P=Math.cbrt(.2119034982*A+.6806995451*q+.1073969566*O),Y=Math.cbrt(.0883024619*A+.2817188376*q+.6299787005*O),Z=.2104542553*z+.793617785*P-.0040720468*Y,W=1.9779984951*z-2.428592205*P+.4505937099*Y,at=.0259040371*z+.7827717662*P-.808675766*Y,L=0,R=o;for(;L<R;){let V=L+R>>1;m[V]<Z?L=V+1:R=V}let $=L,K=L-1,ft=0,bt=1/0;if(H>=0){let V=u[H*3]-Z,ct=W-u[H*3+1],rt=at-u[H*3+2];bt=(V*V+ct*ct+rt*rt)*(1+1e-12)+1e-300}for(;;){let V=!1;if($<o){let ct=m[$]-Z;if(ct*ct<bt){let rt=W-p[$],Mt=at-x[$],F=ct*ct+rt*rt+Mt*Mt;F<bt&&(bt=F,ft=_[$]),$++,V=!0}else $=o}if(K>=0){let ct=m[K]-Z;if(ct*ct<bt){let rt=W-p[K],Mt=at-x[K],F=ct*ct+rt*rt+Mt*Mt;F<bt&&(bt=F,ft=_[K]),K--,V=!0}else K=-1}if(!V)break}H=ft;let Nt=ft,Dt=0,Ut=bt,Lt=u[ft*3],lt=u[ft*3+1],Ct=u[ft*3+2],ht=Z-Lt,Pt=W-lt,Ot=at-Ct;for(let V=w[ft],ct=w[ft+1];V<ct;V++){let rt=V*4,Mt=d[rt],F=d[rt+1],et=d[rt+2],ot=ht*Mt+Pt*F+Ot*et;if(ot<=0)continue;let tt=ot/d[rt+3];tt>.5&&(tt=.5);let nt=Lt+Mt*tt-Z,ut=lt+F*tt-W,pt=Ct+et*tt-at,_t=nt*nt+ut*ut+pt*pt;_t<Ut-1e-9&&(Ut=_t,Nt=h[V],Dt=tt)}Dt<i&&(Dt=0),y[Q]=ft,y[Q+1]=Nt,y[Q+2]=Math.round(Dt*510),y[Q+3]=255}}}function X(){let C=Q=>Math.min(r-1,Q*r/255|0);for(let Q=0;Q<o;Q++){let O=C(c[Q*4]),S=C(c[Q*4+1]),q=C(c[Q*4+2]);for(let k=-1;k<=1;k++)for(let A=-1;A<=1;A++)for(let z=-1;z<=1;z++){let P=O+z,Y=S+A,Z=q+k;if(P<0||Y<0||Z<0||P>=r||Y>=r||Z>=r)continue;let W=(P+r*(Y+r*Z))*4;y[W]===Q&&(y[W+2]=0)}let H=(O+r*(S+r*q))*4;y[H]=Q,y[H+1]=Q,y[H+2]=0}}return{lut:T,get done(){return b},get progress(){return b?1:I/(r+1)},step(C=1/0){if(b)return!0;let Q=n();do j(I++);while(I<r&&n()-Q<C);return I>=r&&(X(),b=!0),G+=n()-Q,T.buildMs=G,b}}}function Nf(t,e={}){let n=Pf(t,e);return n.step(1/0),n.lut}function Uf(t,e={}){let n=typeof t=="string"?xi.get(t):Rs.get(t);if(n)return Promise.resolve(n);let r=zo.get(t);if(r)return r.promise;let a=typeof t=="string"?l0.get(t):t;if(!a)return Promise.resolve(null);let i=Pf(a),s=e.sliceMs??4,o=(async()=>{for(;!i.done;){if(await K1(),zo.get(t)!==l)return typeof t=="string"?c0(t):i.lut;i.step(s)}return Bf(t,i.lut),i.lut})(),l={builder:i,promise:o};return zo.set(t,l),o}function Bf(t,e){zo.delete(t),typeof t=="string"?xi.set(t,e):Rs.set(t,e)}function c0(t){let e=zo.get(t);if(e)return e.builder.step(1/0),Bf(t,e.builder.lut),e.builder.lut;if(typeof t=="string"){let r=xi.get(t);if(!r){let a=l0.get(t);if(!a)return null;r=Nf(a),xi.set(t,r)}return r}let n=Rs.get(t);return n||(n=Nf(t),Rs.set(t,n)),n}function Nr(t){return Cf(br(t>>16&255),br(t>>8&255),br(t&255)),[_r[0],_r[1],_r[2]]}function Is(t,e,n){let r=(t+.3963377774*e+.2158037573*n)**3,a=(t-.1055613458*e-.0638541728*n)**3,i=(t-.0894841775*e-1.291485548*n)**3,s=o=>{let l=o<=.0031308?o*12.92:1.055*Math.pow(Math.max(0,o),.4166666666666667)-.055;return Math.max(0,Math.min(255,Math.round(l*255)))};return s(4.0767416621*r-3.3077115913*a+.2309699292*i)<<16|s(-1.2684380046*r+2.6097574011*a-.3413193965*i)<<8|s(-.0041960863*r-.7034186147*a+1.707614701*i)}function Ia(t,e,n={}){if(!t||!t.length)throw new Error("rampFrom: at least one anchor");let r=Math.max(1,e|0),a=t.map(Nr);if(a.length===1){let[o,l,c]=a[0],u=n.spread??.3,f=Math.max(.04,o-u),m=Math.min(.98,o+u),p=[];for(let x=0;x<r;x++){let _=r===1?.5:x/(r-1),w=f+(m-f)*_,g=1-Math.min(1,Math.abs(w-o)/Math.max(.001,u))*.6;p.push(Is(w,l*g,c*g))}return p}let i=[],s=a.length-1;for(let o=0;o<r;o++){let l=r===1?0:o/(r-1)*s,c=Math.min(s-1,Math.floor(l)),u=l-c,f=a[c],m=a[c+1];i.push(Is(f[0]+(m[0]-f[0])*u,f[1]+(m[1]-f[1])*u,f[2]+(m[2]-f[2])*u))}return i}function Z1(t=16,e=.15,n=.96){let r=[];for(let a=0;a<t;a++)r.push(Is(e+(n-e)*(t===1?0:a/(t-1)),0,0));return r}function jf(t){let e=Q1(t);if(e.count>256)throw new Error(e.message);return e.colors}function Q1(t,e={}){let n=[],r=new Set,a=[],i=w=>(w=w&16777215,r.has(w)?0:(r.add(w),n.push(w),1)),s=t&&t.names||[];(t&&t.ramps||[]).forEach((w,g)=>{let v=Array.isArray(w)?w:Ia(w.anchors,w.steps,{spread:w.spread}),h=0;for(let d of v)h+=i(d);a.push({name:s[g]??`ramp ${g}`,size:v.length,adds:h})});let o=0;for(let w of t&&t.colors||[])o+=i(w);if(o&&a.push({name:"colors",size:(t&&t.colors||[]).length,adds:o}),t&&t.grey){o=0;for(let w of Z1(t.grey))o+=i(w);a.push({name:"grey",size:t.grey,adds:o})}let l=e.twin??.012,c=n.map(Nr),u=0;for(let w=0;w<c.length;w++)for(let g=0;g<w;g++)if(Math.hypot(c[w][0]-c[g][0],c[w][1]-c[g][1],c[w][2]-c[g][2])<l){u++;break}let f=n.length,m=e.near??224,p=f<=256,x=[...a].sort((w,g)=>g.adds-w.adds).slice(0,5).map(w=>`${w.name} +${w.adds}`).join(", "),_=`palette: ${f} colours of 256 (${256-f} left)`;return f>m&&(_=(p?`palette: ${f} colours (near the cap: at most 256, ${256-f} left).`:`buildPalette: ${f} colours (at most 256: ${f-256} over).`)+` Biggest additions: ${x}. ${u} colours are near-twins of another (Oklab < ${l}). What to cut: fewer steps in mix / lit ramps (4\u20135 instead of 6\u20139); slice each ramp to the steps a plane really paints (body \xB1 2) before mixRamps / litRamp; mix ramps only for materials a light covers in BIG areas (props snap fine to their own ramps); one ramp per far plane, not per object; drop \`grey\` when the materials already hold neutrals.`),{count:f,left:256-f,colors:n,ramps:a,twins:u,ok:p,message:_}}function f0(t,e={}){let n=e.exposure??1,r=e.tint??[1,1,1],a=e.shoulder??.6,i=e.contrast??1,s=e.saturation??1,o=[0,0,0];for(let u=0;u<3;u++){let f=Math.max(0,t[u]*n*r[u]);a<.999&&f>a&&(f=a+(1-a)*(1-Math.exp(-(f-a)/(1-a)))),f=Math.min(1,f),o[u]=f<=.0031308?f*12.92:1.055*Math.pow(f,1/2.4)-.055,o[u]=(o[u]-.5)*i+.5}let l=.2126*o[0]+.7152*o[1]+.0722*o[2],c=0;for(let u=0;u<3;u++)c=c<<8|Math.max(0,Math.min(255,Math.round((l+(o[u]-l)*s)*255)));return c}function J1(t,e,n={}){let r=n.fill??[.1,.1,.1],a=Math.max(2,n.steps??6),i=Math.max(2,n.levels??12),s=n.litClamp??.7,o=t.length,l=Math.round((n.from??.15)*(o-1)),c=Math.round((n.to??.85)*(o-1)),u=[];for(let x=Math.min(l,c);x<=Math.max(l,c);x++){let _=Y1(t[x]);for(let w=0;w<i;w++){let g=w/(i-1),v=[0,0,0];for(let M=0;M<3;M++)v[M]=_[M]*(r[M]+e[M]*g);let h=Math.max(v[0],v[1],v[2]);if(h>s)for(let M=0;M<3;M++)v[M]*=s/h;if(n.fog&&n.fogAmount)for(let M=0;M<3;M++)v[M]+=(n.fog[M]-v[M])*n.fogAmount;let d=f0(v,n.grade);u.push([Nr(d)[0],d])}}u.sort((x,_)=>x[0]-_[0]);let f=u[0][0],m=u[u.length-1][0],p=[];for(let x=0;x<a;x++){let _=f+(m-f)*x/a,w=f+(m-f)*(x+1)/a,g=0,v=0,h=0,d=0;for(let[M,y]of u){if(M<_||(x<a-1?M>=w:M>m))continue;let T=Nr(y);g+=T[0],v+=T[1],h+=T[2],d++}if(d){let M=Is(g/d,v/d,h/d);p[p.length-1]!==M&&p.push(M)}}return p}function Xf(t,e,n={}){let r=[];for(let a of t)for(let i of e)r.push(J1(a,i,n));return r}var br,l0,xi,Rs,_r,zo,K1,Lo=tn(()=>{br=t=>{let e=t/255;return e<=.04045?e/12.92:Math.pow((e+.055)/1.055,2.4)},l0=new Map,xi=new Map,Rs=new WeakMap;_r=new Float64Array(3);zo=new Map,K1=()=>new Promise(t=>{if(typeof MessageChannel<"u"){let e=new MessageChannel;e.port1.onmessage=()=>{e.port1.close(),t(void 0)},e.port2.postMessage(0)}else setTimeout(t,0)})});function $f(t){let e={on:!1,floor:0,ceil:2,win:120,downWins:2,n:0,slow:0,fast:0,slowWins:0,backoff:1,hold:0,probing:!1,skip:!0,verify:!1,changes:0,last:"",from:0,everFast:!1},n=new Float64Array(12),r=0,a=1,i=2,s=3,o=4,l=5,c=6,u=7,f=8,m=9,p=10,x=11;n[i]=1/0,n[l]=18.5,n[s]=18.5,n[c]=2e4,n[f]=2e3;function _(){e.n=0,e.slow=0,e.fast=0,n[a]=0,n[u]=0}function w(d,M){d>e.hold&&(e.hold=d);let y=M+750*d/45;y>n[m]&&(n[m]=y)}function g(d,M,y){t.apply(Xa[d],M),e.hold=0,n[m]=0,w(45,y),_(),e.slowWins=0,e.everFast=!1,e.changes++,e.last=M}function v(d,M,y=!1){let T=Xa.indexOf(t.tier());T<=e.floor||(e.probing&&(e.probing=!1,e.backoff=Math.min(16,e.backoff*2)),g(y?e.floor:T-1,"slow",d),e.verify=!0,e.from=T,n[x]=M)}function h(d,M){if(!e.verify||(e.verify=!1,M<=.85*n[x]))return!0;let y=Xa.indexOf(t.tier());return M>250&&(M=250),M<n[i]&&(n[i]=M),n[s]=Math.max(n[l],n[i]*1.3),y<e.ceil&&g(Math.min(e.ceil,Math.max(y+1,e.from)),"same",d),!1}return{get on(){return e.on},set(d,M=0){if(!d){e.on=!1,e.probing=!1;return}let y=typeof d=="object"?d:{},T=Xa.indexOf(y.floor??"low"),I=Xa.indexOf(y.ceil??"high");e.floor=T<0?0:T,e.ceil=Math.max(e.floor,I<0?2:I),n[l]=typeof y.slowMs=="number"&&y.slowMs>0?y.slowMs:18.5,n[c]=typeof y.upAfterMs=="number"&&y.upAfterMs>=0?y.upAfterMs:2e4,n[f]=typeof y.windowMs=="number"&&y.windowMs>0?y.windowMs:2e3,e.win=Math.max(3,(typeof y.windowFrames=="number"?y.windowFrames:120)|0),e.downWins=Math.max(1,(typeof y.downWindows=="number"?y.downWindows:2)|0),e.on||(_(),e.slowWins=0,e.backoff=1,e.probing=!1,e.skip=!0,e.verify=!1,e.everFast=!1,n[o]=0,n[i]=1/0,n[s]=n[l],n[p]=0,e.hold=0,n[m]=0,w(30,M)),e.on=!0},get floorIndex(){return e.floor},get ceilIndex(){return e.ceil},frame(d){if(!e.on)return;let M=d-n[r];if(n[r]=d,e.skip){e.skip=!1;return}if(!(M>0)||M>2e4)return;if(e.hold>0){if(d<n[m]){e.hold--;return}e.hold=0}if(e.n++,n[u]+=M,n[a]+=M>250?250:M,M>n[s]&&e.slow++,M<(n[i]<1/0?Math.max(66,n[i]*1.3):66)&&(e.fast++,e.everFast=!0),e.fast===0&&(e.n>=3&&n[u]>=1e3||e.n>=2&&n[u]>=3e3||!e.everFast&&M>=2e3)){let G=n[u]/e.n;n[p]=G,n[o]=0,_(),e.slowWins=0,h(d,G)&&v(d,G,!0);return}if(e.n<3||e.n<e.win&&n[u]<n[f])return;let y=n[a]/e.n,T=e.slow>e.n*.1,I=n[u],b=I/e.n;if(n[p]=b,Xa.indexOf(t.tier())<=e.floor&&y<n[i]&&(n[i]=y),n[s]=n[i]<1/0?Math.max(n[l],n[i]*1.3):n[l],_(),!!h(d,b)){if(!T){e.slowWins=0,n[o]+=I,e.probing&&n[o]>8e3&&(e.probing=!1,e.backoff=1);return}n[o]=0,!(++e.slowWins<e.downWins)&&(e.slowWins=0,v(d,b))}},newScene(d){if(_(),e.slowWins=0,e.verify=!1,e.hold=0,n[m]=0,w(45,d),!e.on)return;let M=Xa.indexOf(t.tier());M<e.ceil&&n[o]>=n[c]*e.backoff&&(n[o]=0,e.probing=!0,g(M+1,"probe",d))},hold(d,M){e.on&&w(d,M)},hidden(){e.skip=!0},info(d){return{tier:d,floor:Xa[e.floor],ceil:Xa[e.ceil],slowWindows:e.slowWins,probing:e.probing,changes:e.changes,last:e.last,thresholdMs:n[s],goodMs:n[o],avgMs:n[p],windowFrames:e.n,held:e.hold}}}}var Xa,u0=tn(()=>{Xa=["low","med","high"]});var qf,Gf,Wf,Hf=tn(()=>{ja();qf=`${Nn}
${Ba}
uniform vec2 u_view;        // view size (px)
uniform vec3 u_top;
uniform vec3 u_bottom;
uniform vec3 u_glowColor;
uniform vec3 u_glow;        // centre x, y (home view px; x = far-layer px with u_glowFar), radius (px)
uniform ivec2 u_scroll;     // layer px = buffer px + u_scroll (the sky's scroll class)
uniform vec2 u_par;         // parallax of that class
uniform vec2 u_camRange;    // camera travel of the scene
uniform vec2 u_glowPar;     // parallax the glow centre scrolls with per axis (env.well; 0 = fixed in the view)
${ks}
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
`,Gf=`#version 300 es
precision highp float;
uniform vec4 u_rect;        // x0, y0, x1, y1 in buffer px
uniform vec2 u_bufSize;
void main() {
  vec2 c = vec2(float(gl_VertexID & 1), float((gl_VertexID >> 1) & 1));
  vec2 pos = mix(u_rect.xy, u_rect.zw, c);
  gl_Position = vec4(pos / u_bufSize * 2.0 - 1.0, 0.0, 1.0);
}
`,Wf=`${Nn}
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
`});function Qf(t,e,n){let r=n.width,a=n.height,i=n.depth||dn,s=i.bgStart,o=Math.round(i.playMin*255),l={internalFormat:t.RG8,format:t.RG,type:t.UNSIGNED_BYTE},c=ke(t,{width:r,height:a,depth:!0,attachments:[{},{},l]}),u=an(t,{width:1,height:1,...l,data:new Uint8Array(2)}),f=Pe(t,Ze,qf,"sky"),m=Pe(t,Gf,Wf,"layer");t.useProgram(m.program),t.uniform1i(m.loc.u_albedo,0),t.uniform1i(m.loc.u_aux,1),t.uniform1i(m.loc.u_mat,2),t.uniform1i(m.loc.u_hasMat,0),t.uniform2f(m.loc.u_bufSize,r,a);let p=[],x=null,_=null,w=0,g=!1,v=new Set,h={count:1,world:0,sky:-1,far:-1,farPar:new Float32Array(2),camRange:new Float32Array(2),scroll:new Int32Array(Ge*2),par:new Float32Array(Ge*2),z:new Float32Array(Ge).fill(-10),frac:new Float64Array(Ge*2),anchor:new Int32Array(Ge*2),kind:new Uint8Array(Ge),px:new Float64Array(Ge),py:new Float64Array(Ge),lx:new Float64Array(Ge),ly:new Float64Array(Ge)},d=!1,M=new Float32Array(3),y=new Float32Array(6),T={layers:0,chunks:0,bytes:0,fullBytes:0,reused:0,created:0,uploads:0,rectUploads:0};function I(){for(let Z of p)for(let W of Z.chunks)W.tex&&t.deleteTexture(W.tex),W.aux&&t.deleteTexture(W.aux),W.mat&&t.deleteTexture(W.mat);p=[]}function b(Z){let W=[{kind:0,z:i.Z.SURFACE,px:1,py:1,lx:0,ly:0}],at=!1,L=null;for(let R of Z){let $=R.parallax?R.parallax[0]:1,K=R.parallax?R.parallax[1]:1;$===1&&K===1||(R.z>=i.skyZ&&(at=!0),R.z>s&&(!L||R.z>L.z)&&(L=R),W.push({kind:1,z:R.z,px:$,py:K,lx:R.x||0,ly:R.y||0}))}if(!at&&!L&&W.push({kind:2,z:1,px:0,py:0,lx:0,ly:0}),W.sort((R,$)=>R.z-$.z),W.length>Ge)for(d||(d=!0,console.warn(`[gbuffer] more than ${Ge-2} parallax layers: the farthest share the world scroll class`));W.length>Ge;){let R=W.length-1;for(;R>=0&&W[R].kind!==1;)R--;W.splice(R,1)}h.count=W.length,h.sky=-1,h.far=-1,h.z.fill(-10);for(let R=0;R<W.length;R++){let $=W[R];h.kind[R]=$.kind,h.px[R]=$.px,h.py[R]=$.py,h.lx[R]=$.lx,h.ly[R]=$.ly,h.par[R*2]=$.px,h.par[R*2+1]=$.py,$.kind===0?h.world=R:$.kind===2&&(h.sky=R),$.kind===1&&(h.z[R]=$.z,L&&$.z===L.z&&(h.far=R))}h.far>=0&&!at&&(h.sky=h.far),h.farPar[0]=h.far>=0?h.px[h.far]:1,h.farPar[1]=h.far>=0?h.py[h.far]:1,h.camRange[0]=L&&h.farPar[0]>0?Math.max(0,Math.round((L.width-(r-2*Cn))/h.farPar[0])):0,h.camRange[1]=L&&h.farPar[1]>0?Math.max(0,Math.round((L.height-(a-2*Cn))/h.farPar[1])):0}function G(Z,W,at,L,R,$){for(let K=L;K<$;K++){let ft=K*W;for(let bt=at;bt<R;bt++)if((Z[ft+bt]&255)!==0)return 1}return 0}function j(Z,W,at,L,R,$){for(let K=L;K<$;K++){let ft=K*W;for(let bt=at;bt<R;bt++){let Nt=Z[ft+bt];if((Nt&65280)!==0){let Dt=Nt&255;if(Dt>=o&&Dt<=nm)return!0}}}return!1}function X(Z,W){return(Z.byteOffset&3)===0?new Uint32Array(Z.buffer,Z.byteOffset,W):null}function C(Z,W,at,L){let R=[],$=new Map;for(let K=0;K<at;K++){let ft=new Map,bt=0;for(;bt<W;){if(!(Z[K*W+bt]&1)){bt++;continue}let Nt=bt;for(;Nt<W&&Z[K*W+Nt]&1&&Nt-bt<L;)Nt++;let Dt=bt*4096+Nt,Ut=$.get(Dt);if(Ut&&Ut[3]<L)Ut[3]++,ft.set(Dt,Ut);else{let Lt=[bt,K,Nt-bt,1];R.push(Lt),ft.set(Dt,Lt)}bt=Nt}$=ft}return R}function Q(Z,W,at){let L=Z.src;if(!L)return;t.pixelStorei(t.UNPACK_ROW_LENGTH,Z.w),t.pixelStorei(t.UNPACK_SKIP_PIXELS,W.cx),t.pixelStorei(t.UNPACK_SKIP_ROWS,W.cy);let R=at?at.get(W.cw*8192+W.ch):null;if(R&&R.length){let K=R.pop();W.tex=K[0],W.aux=K[1],t.bindTexture(t.TEXTURE_2D,W.tex),t.texSubImage2D(t.TEXTURE_2D,0,0,0,W.cw,W.ch,t.RGBA,t.UNSIGNED_BYTE,L.albedo),t.bindTexture(t.TEXTURE_2D,W.aux),t.texSubImage2D(t.TEXTURE_2D,0,0,0,W.cw,W.ch,t.RGBA,t.UNSIGNED_BYTE,L.aux),T.reused++}else W.tex=an(t,{width:W.cw,height:W.ch,data:L.albedo}),W.aux=an(t,{width:W.cw,height:W.ch,data:L.aux}),T.created++;let $=L.mat;$&&$.length>=Z.w*Z.h*2&&(t.pixelStorei(t.UNPACK_ALIGNMENT,1),W.mat?(t.bindTexture(t.TEXTURE_2D,W.mat),t.texSubImage2D(t.TEXTURE_2D,0,0,0,W.cw,W.ch,t.RG,t.UNSIGNED_BYTE,$)):W.mat=an(t,{width:W.cw,height:W.ch,...l,data:$}),t.pixelStorei(t.UNPACK_ALIGNMENT,4),g=!0),t.pixelStorei(t.UNPACK_ROW_LENGTH,0),t.pixelStorei(t.UNPACK_SKIP_PIXELS,0),t.pixelStorei(t.UNPACK_SKIP_ROWS,0),T.uploads++}function O(Z){if(!(!x||x.has(Z.name)||!Z.src)){for(let W of Z.chunks)if(!W.tex)return;Z.src=null}}function S(Z,W){let at=new Map;for(let $ of p)for(let K of $.chunks){if(K.mat&&(t.deleteTexture(K.mat),K.mat=null),!K.tex||!K.aux)continue;let ft=K.cw*8192+K.ch,bt=at.get(ft);bt||at.set(ft,bt=[]),bt.push([K.tex,K.aux])}p=[],g=!1,x=W&&W.keep?new Set(W.keep):null;let L=Math.min(e.maxTextureSize,4096),R=Math.max(1,Math.floor(L/en));T.reused=0,T.created=0,T.uploads=0,T.bytes=0,T.fullBytes=0,T.chunks=0;for(let $ of Z||[]){let K=$&&$.width|0,ft=$&&$.height|0;if(!(K>0&&ft>0)||!$.albedo||!$.aux||$.albedo.length<K*ft*4||$.aux.length<K*ft*4){W&&W.restore&&$&&$.albedo==null&&$.aux==null||console.warn(`[gbuffer] skipping malformed layer "${$&&$.name}"`);continue}let bt=Math.ceil(K/en),Nt=Math.ceil(ft/en),Dt=new Uint8Array(bt*Nt),Ut=X($.aux,K*ft),Lt=0;for(let ht=0;ht<Nt;ht++)for(let Pt=0;Pt<bt;Pt++){let Ot=Ut?G(Ut,K,Pt*en,ht*en,Math.min(K,Pt*en+en),Math.min(ft,ht*en+en)):1;Dt[ht*bt+Pt]=Ot,Ot&1&&Lt++}let lt=[];if(Lt>=em*bt*Nt){for(let ht=0;ht<ft;ht+=L)for(let Pt=0;Pt<K;Pt+=L)lt.push({tex:null,aux:null,cx:Pt,cy:ht,cw:Math.min(L,K-Pt),ch:Math.min(L,ft-ht)});for(let ht=0;ht<Dt.length;ht++)Dt[ht]|=4}else for(let[ht,Pt,Ot,V]of C(Dt,bt,Nt,R)){let ct=ht*en,rt=Pt*en;lt.push({tex:null,aux:null,cx:ct,cy:rt,cw:Math.min(K,ct+Ot*en)-ct,ch:Math.min(ft,rt+V*en)-rt});for(let Mt=Pt;Mt<Pt+V;Mt++)for(let F=ht;F<ht+Ot;F++)Dt[Mt*bt+F]|=4}let Ct={name:$.name,z:$.z,px:$.parallax?$.parallax[0]:1,py:$.parallax?$.parallax[1]:1,x:$.x||0,y:$.y||0,w:K,h:ft,chunks:lt,src:$,cols:bt,rows:Nt,cells:Dt};for(let ht of lt)T.bytes+=ht.cw*ht.ch*8,Q(Ct,ht,at);T.fullBytes+=K*ft*8,T.chunks+=lt.length,p.push(Ct)}for(let $ of at.values())for(let K of $)t.deleteTexture(K[0]),t.deleteTexture(K[1]);for(let $ of p)O($);T.layers=p.length,p.sort(($,K)=>K.z-$.z),b(Z||[]),t.bindTexture(t.TEXTURE_2D,null)}function q(Z,W,at,L,R){let $=null;for(let Lt=0;Lt<p.length;Lt++)if(p[Lt].name===Z){$=p[Lt];break}if(!$)return!1;let K=$.src;if(!K)return v.has(Z)||(v.add(Z),console.warn(`[gbuffer] updateLayerRect("${Z}"): the layer's CPU arrays were released (setLayers keep list)`)),!1;let ft=Math.max(0,Math.floor(W)),bt=Math.max(0,Math.floor(at)),Nt=Math.min($.w,Math.ceil(W+L)),Dt=Math.min($.h,Math.ceil(at+R));if(Nt<=ft||Dt<=bt)return!0;let Ut=X(K.aux,$.w*$.h);for(let Lt=Math.floor(bt/en);Lt<=Math.floor((Dt-1)/en);Lt++)for(let lt=Math.floor(ft/en);lt<=Math.floor((Nt-1)/en);lt++){let Ct=Lt*$.cols+lt,ht=$.cells[Ct]&4,Pt=lt*en,Ot=Lt*en,V=Math.min($.w,Pt+en)-Pt,ct=Math.min($.h,Ot+en)-Ot,rt=Ut?G(Ut,$.w,Pt,Ot,Pt+V,Ot+ct):1;if($.cells[Ct]=rt|ht,!ht&&rt&1){let Mt={tex:null,aux:null,cx:Pt,cy:Ot,cw:V,ch:ct};Q($,Mt,null),$.chunks.push(Mt),$.cells[Ct]|=4,T.chunks++,T.bytes+=V*ct*8}}t.pixelStorei(t.UNPACK_ROW_LENGTH,$.w);for(let Lt=0;Lt<$.chunks.length;Lt++){let lt=$.chunks[Lt];if(!lt.tex||!lt.aux)continue;let Ct=Math.max(ft,lt.cx),ht=Math.max(bt,lt.cy),Pt=Math.min(Nt,lt.cx+lt.cw),Ot=Math.min(Dt,lt.cy+lt.ch);if(Pt<=Ct||Ot<=ht)continue;t.pixelStorei(t.UNPACK_SKIP_PIXELS,Ct),t.pixelStorei(t.UNPACK_SKIP_ROWS,ht),t.bindTexture(t.TEXTURE_2D,lt.tex),t.texSubImage2D(t.TEXTURE_2D,0,Ct-lt.cx,ht-lt.cy,Pt-Ct,Ot-ht,t.RGBA,t.UNSIGNED_BYTE,K.albedo),t.bindTexture(t.TEXTURE_2D,lt.aux),t.texSubImage2D(t.TEXTURE_2D,0,Ct-lt.cx,ht-lt.cy,Pt-Ct,Ot-ht,t.RGBA,t.UNSIGNED_BYTE,K.aux);let V=K.mat;V&&V.length>=$.w*$.h*2&&(t.pixelStorei(t.UNPACK_ALIGNMENT,1),lt.mat?(t.bindTexture(t.TEXTURE_2D,lt.mat),t.texSubImage2D(t.TEXTURE_2D,0,Ct-lt.cx,ht-lt.cy,Pt-Ct,Ot-ht,t.RG,t.UNSIGNED_BYTE,V)):(t.pixelStorei(t.UNPACK_SKIP_PIXELS,lt.cx),t.pixelStorei(t.UNPACK_SKIP_ROWS,lt.cy),lt.mat=an(t,{width:lt.cw,height:lt.ch,...l,data:V}),g=!0),t.pixelStorei(t.UNPACK_ALIGNMENT,4))}return t.pixelStorei(t.UNPACK_ROW_LENGTH,0),t.pixelStorei(t.UNPACK_SKIP_PIXELS,0),t.pixelStorei(t.UNPACK_SKIP_ROWS,0),t.bindTexture(t.TEXTURE_2D,null),T.rectUploads++,!0}function H(Z,W=0){for(let at=0;at<p.length;at++){let L=p[at],R=L.x-Math.floor(Z[0]*L.px)+Cn,$=L.y-Math.floor(Z[1]*L.py)+Cn,K=Math.max(0,Math.floor((-W-R)/en)),ft=Math.min(L.cols-1,Math.floor((r+W-1-R)/en)),bt=Math.max(0,Math.floor((-W-$)/en)),Nt=Math.min(L.rows-1,Math.floor((a+W-1-$)/en));for(let Dt=bt;Dt<=Nt;Dt++)for(let Ut=K;Ut<=ft;Ut++){let Lt=Dt*L.cols+Ut,lt=L.cells[Lt];if(lt&1){if(!(lt&8)){let Ct=L.src,ht=Ct?X(Ct.aux,L.w*L.h):null,Pt=ht?j(ht,L.w,Ut*en,Dt*en,Math.min(L.w,Ut*en+en),Math.min(L.h,Dt*en+en)):!0;lt=L.cells[Lt]=lt|8|(Pt?2:0)}if(lt&2)return!0}}}return!1}function k(Z){let W=2166136261;for(let at=0;at<p.length;at++){let L=p[at];W=Math.imul(W^Math.floor(Z[0]*L.px),16777619),W=Math.imul(W^Math.floor(Z[1]*L.py),16777619)}return W&1073741823}function A(Z){let W=Z[0],at=Z[1];for(let L=0;L<h.count;L++){if(h.kind[L]===2){h.frac[L*2]=0,h.frac[L*2+1]=0,h.anchor[L*2]=0,h.anchor[L*2+1]=0,h.scroll[L*2]=-Cn,h.scroll[L*2+1]=-Cn;continue}let $=W*h.px[L],K=at*h.py[L],ft=Math.floor($),bt=Math.floor(K);h.frac[L*2]=Math.round(($-ft)*4096)/4096,h.frac[L*2+1]=Math.round((K-bt)*4096)/4096,h.scroll[L*2]=ft-h.lx[L]-Cn,h.scroll[L*2+1]=bt-h.ly[L]-Cn,h.anchor[L*2]=Zf(h.scroll[L*2]),h.anchor[L*2+1]=Zf(h.scroll[L*2+1])}}function z(Z,W,at,L,R){if(!p.length)return 0;let $=0;t.useProgram(m.program),t.uniform2f(m.loc.u_bufSize,at,L);for(let K=0;K<p.length;K++){let ft=p[K],bt=ft.x-Math.floor(Z*ft.px)+Cn+R,Nt=ft.y-Math.floor(W*ft.py)+Cn+R;for(let Dt=0;Dt<ft.chunks.length;Dt++){let Ut=ft.chunks[Dt];if(!Ut.tex)continue;let Lt=bt+Ut.cx,lt=Nt+Ut.cy;Lt>=at||lt>=L||Lt+Ut.cw<=0||lt+Ut.ch<=0||(t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,Ut.tex),t.activeTexture(t.TEXTURE1),t.bindTexture(t.TEXTURE_2D,Ut.aux),t.activeTexture(t.TEXTURE2),t.bindTexture(t.TEXTURE_2D,Ut.mat||u),t.uniform1i(m.loc.u_hasMat,Ut.mat?1:0),t.uniform4f(m.loc.u_rect,Lt,lt,Lt+Ut.cw,lt+Ut.ch),t.uniform2i(m.loc.u_off,Lt,lt),t.drawArrays(t.TRIANGLE_STRIP,0,4),$++)}}return $}function P(Z,W){let at=Z.camF[0],L=Z.camF[1],R=0;A(Z.camF),c.bind(),t.disable(t.BLEND),t.enable(t.DEPTH_TEST),t.depthFunc(t.LEQUAL),t.depthMask(!0),t.clearBufferfv(t.COLOR,0,Vf),t.clearBufferfv(t.COLOR,1,Yf),t.clearBufferfv(t.COLOR,2,tm),t.clearBufferfv(t.DEPTH,0,Kf),t.useProgram(f.program),t.uniform2f(f.loc.u_view,r-2*Cn,a-2*Cn),t.uniform3fv(f.loc.u_top,Z.skyTop),t.uniform3fv(f.loc.u_bottom,Z.skyBottom),t.uniform3fv(f.loc.u_glowColor,Z.skyGlowColor),M[0]=Z.skyGlow[0]*(r-2*Cn),M[1]=Z.skyGlow[1]*(a-2*Cn),M[2]=Z.skyGlow[2]*(a-2*Cn),t.uniform3fv(f.loc.u_glow,M);let $=h.sky>=0?h.sky:h.world;t.uniform2i(f.loc.u_scroll,h.scroll[$*2],h.scroll[$*2+1]);let K=h.kind[$]===2;return y[0]=K?1:h.px[$],y[1]=K?1:h.py[$],y[2]=K?0:h.camRange[0],y[3]=K?0:h.camRange[1],y[4]=Z.skyGlowPar||0,y[5]=Z.skyGlowParY||0,t.uniform2fv(f.loc.u_par,y,0,2),t.uniform2fv(f.loc.u_camRange,y,2,2),t.uniform2fv(f.loc.u_glowPar,y,4,2),t.bindVertexArray(null),t.drawArrays(t.TRIANGLES,0,3),R++,R+=z(at,L,r,a,0),W&&W.flush(Math.floor(at)-Cn,Math.floor(L)-Cn,r,a)>0&&R++,t.disable(t.DEPTH_TEST),t.depthMask(!1),R}function Y(Z,W,at){(!_||w!==at)&&(_&&_.dispose(),_=ke(t,{width:r+2*at,height:a+2*at,depth:!0,attachments:[{},{}]}),w=at);let L=Z.camF[0],R=Z.camF[1],$=r+2*at,K=a+2*at;_.bind(),t.disable(t.BLEND),t.enable(t.DEPTH_TEST),t.depthFunc(t.LEQUAL),t.depthMask(!0),t.clearBufferfv(t.COLOR,0,Vf),t.clearBufferfv(t.COLOR,1,Yf),t.clearBufferfv(t.DEPTH,0,Kf),t.bindVertexArray(null);let ft=z(L,R,$,K,at);return W&&W.redraw(Math.floor(L)-Cn-at,Math.floor(R)-Cn-at,$,K)>0&&ft++,t.disable(t.DEPTH_TEST),t.depthMask(!1),ft}return{target:c,get albedo(){return c.tex[0]},get aux(){return c.tex[1]},get mat(){return c.tex[2]},get hasMat(){return g},get wideTarget(){return _},classes:h,setLayers:S,get pending(){return 0},updateLayerRect:q,emissiveInView:H,scrollHash:k,render:P,renderWide:Y,freeWide(){_&&(_.dispose(),_=null,w=0)},stats:T,layerNames:()=>p.map(Z=>Z.name),scrollClasses(){let Z=[];for(let W of p){let at=W.px===1&&W.py===1,L=h.world;if(!at){for(let R=0;R<h.count;R++)if(h.kind[R]===1&&h.z[R]===W.z&&h.px[R]===W.px&&h.py[R]===W.py){L=R;break}}Z.push({name:W.name,z:W.z,px:W.px,py:W.py,x:W.x,y:W.y,w:W.w,h:W.h,cls:L,kind:at?"world":"layer"})}return h.sky>=0&&Z.push({name:"sky",z:1,px:h.kind[h.sky]===2?0:h.px[h.sky],py:h.kind[h.sky]===2?0:h.py[h.sky],x:0,y:0,w:0,h:0,cls:h.sky,kind:"sky"}),Z},describe:()=>p.map(Z=>({name:Z.name,w:Z.w,h:Z.h,kept:!!Z.src,chunks:Z.chunks.map(W=>[W.cx,W.cy,W.cw,W.ch,W.tex?1:0])})),dispose(){I(),_&&_.dispose(),c.dispose(),t.deleteTexture(u),t.deleteProgram(f.program),t.deleteProgram(m.program)}}}var Ge,en,Cn,Vf,Yf,Kf,tm,Zf,em,nm,Qr=tn(()=>{Zn();Hf();fn();Ge=8,en=128,Cn=1,Vf=new Float32Array([0,0,0,0]),Yf=new Float32Array([0,0,128/255,128/255]),Kf=new Float32Array([1]),tm=new Float32Array([0,0,0,0]),Zf=t=>(t%4+4)%4,em=.8,nm=254});var Jf,tu,eu,nu=tn(()=>{ja();Jf=`${Nn}
${Ba}
${bs}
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
`,tu=`#version 300 es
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
`,eu=`${Nn}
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
`});function Ns(t,e,n){let r=n.width,a=n.height,i=ke(t,{width:r,height:a,attachments:[{...Ua(t,e),filter:t.NEAREST}]}),s=Pe(t,Ze,Jf,"extract");t.useProgram(s.program),t.uniform1i(s.loc.u_albedo,0),t.uniform1i(s.loc.u_aux,1);let o=Pe(t,tu,eu,"extract.light");t.useProgram(o.program),t.uniform2f(o.loc.u_bufSize,r,a);let l=new Float32Array(Os*yi),c=[t.COLOR_ATTACHMENT0],u=0,f=t.createVertexArray(),m=t.createBuffer();return t.bindVertexArray(f),t.bindBuffer(t.ARRAY_BUFFER,m),t.bufferData(t.ARRAY_BUFFER,l.byteLength,t.STREAM_DRAW),t.enableVertexAttribArray(0),t.vertexAttribPointer(0,4,t.FLOAT,!1,yi*4,0),t.vertexAttribDivisor(0,1),t.enableVertexAttribArray(1),t.vertexAttribPointer(1,3,t.FLOAT,!1,yi*4,16),t.vertexAttribDivisor(1,1),t.bindVertexArray(null),t.bindBuffer(t.ARRAY_BUFFER,null),{target:i,get texture(){return i.tex[0]},render(p,x,_,w,g,v=0){if(u=0,i.bind(),t.disable(t.BLEND),t.useProgram(s.program),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,p),t.activeTexture(t.TEXTURE1),t.bindTexture(t.TEXTURE_2D,x),t.uniform2fv(s.loc.u_gain,_.gain),t.bindVertexArray(null),t.drawArrays(t.TRIANGLES,0,3),g<=0)return 1;let h=0;for(let d=0;d<g&&h<Os;d++){let M=w[d];if(!(M.intensity>0)||!(M.radius>0))continue;let y=M.gi;if(y!==void 0&&!(y>0))continue;let T=!!M.soft,I=T?Math.min(32,Math.max(4,M.radius*.3)):Math.min(4,Math.max(1.5,M.radius*.04)),b=M.x+v,G=M.y+v,j=M.intensity*_.lightGain*M.radius/I*(y===void 0?1:y),X=Math.min(r-1-I,Math.max(I+1,b)),C=Math.min(a-1-I,Math.max(I+1,G));if(X!==b||C!==G){let O=1-Math.sqrt((X-b)*(X-b)+(C-G)*(C-G))/M.radius;if(O<=0)continue;j*=O*O,b=X,G=C}let Q=h*yi;l[Q]=b,l[Q+1]=G,l[Q+2]=I,l[Q+3]=T?1:0,l[Q+4]=M.color[0]*j,l[Q+5]=M.color[1]*j,l[Q+6]=M.color[2]*j,h++}return u=h,h===0?1:(t.enable(t.BLEND),t.blendFunc(t.ONE,t.ONE),t.colorMask(!0,!0,!0,!1),t.useProgram(o.program),t.bindVertexArray(f),t.bindBuffer(t.ARRAY_BUFFER,m),t.bufferSubData(t.ARRAY_BUFFER,0,l,0,h*yi),t.drawArraysInstanced(t.TRIANGLE_STRIP,0,4,h),t.bindVertexArray(null),t.colorMask(!0,!0,!0,!0),t.disable(t.BLEND),2)},get lightsDrawn(){return u},copyFrom(p,x){t.bindFramebuffer(t.READ_FRAMEBUFFER,p.fbo),t.readBuffer(t.COLOR_ATTACHMENT0),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,i.fbo),t.drawBuffers(c),t.blitFramebuffer(x,x,x+r,x+a,0,0,r,a,t.COLOR_BUFFER_BIT,t.NEAREST),t.bindFramebuffer(t.READ_FRAMEBUFFER,null),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null)},dispose(){i.dispose(),t.deleteProgram(s.program),t.deleteProgram(o.program),t.deleteVertexArray(f),t.deleteBuffer(m)}}}var Os,yi,au=tn(()=>{Zn();nu();Os=256,yi=7});var Sa,Dr,ru,h0=tn(()=>{ja();pr();Sa=16,Dr=8,ru=`${Nn}
#define MAX_POINTS ${Sa}
#define MAX_AREAS ${Dr}
#define PT_TAPS 72
${Ba}
${bs}
${Fr}
${_s}
float parallaxOf(float z) { return PARALLAX_OF(z); }
${yr}
${ks}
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
      mrow.x *= ${Af.toFixed(7)};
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
`});function iu(t,e,n){let r=n.width,a=n.height,i={...Ua(t,e),filter:t.NEAREST},s=ke(t,{width:r,height:a,attachments:[i]}),o=ke(t,{width:r,height:a,attachments:[i]}),l=Pe(t,Ze,ru,"composite"),c=l.loc;t.useProgram(l.program),t.uniform1i(c.u_albedo,0),t.uniform1i(c.u_aux,1),t.uniform1i(c.u_sunTex,2),t.uniform1i(c.u_giTex,3),t.uniform1i(c.u_shaftsTex,4),t.uniform1i(c.u_giDir,5),t.uniform1i(c.u_scene,6),t.uniform1i(c.u_darkMap,7),t.uniform1i(c.u_mat,8),t.uniform1i(c.u_matTab,9);let u=new Uint8Array(256),f=new Float32Array(4),m=new Float32Array(4),p=an(t,{width:32,height:2,data:n0(u)}),x=e0(),_=()=>{let N=e0();N!==x&&(x=N,t.bindTexture(t.TEXTURE_2D,p),t.texSubImage2D(t.TEXTURE_2D,0,0,0,32,2,t.RGBA,t.UNSIGNED_BYTE,n0(u)))};t.uniform2f(c.u_invBuf,1/r,1/a);let w=new Float32Array(4),g=new Float32Array(4),v=new Float32Array(4),h=new Float32Array(Sa*4),d=new Float32Array(Sa*4),M=new Float32Array(Sa*4),y=new Float32Array(Sa),T=new Float32Array($a),I=new Float32Array($a),b=new Float32Array($a*4),G=new Float32Array($a*4),j=new Float32Array($a*4),X=new Float32Array(Mi),C=new Float32Array(Mi),Q=new Float32Array(Mi),O=new Int32Array(Mi).fill(-1e9),S=0,q=NaN,H=null,k=!0;function A(N,B,yt,jt){let Tt=-1,kt=0,Et=-1,It=576;for(let Ft=0;Ft<Mi;Ft++){if(S-O[Ft]>30){Tt<0&&(Tt=Ft);continue}let xt=X[Ft]-N,$t=C[Ft]-B,Wt=xt*xt+$t*$t;if(Wt<4)return O[Ft]!==S&&(Q[Ft]=Math.min(1,Q[Ft]+yt),O[Ft]=S,X[Ft]=N,C[Ft]=B),Q[Ft];O[Ft]!==S&&Wt<It&&(It=Wt,Et=Ft),O[Ft]<O[kt]&&(kt=Ft)}if(jt)return-1;if(Et>=0)return Q[Et]=Math.min(1,Q[Et]+yt),O[Et]=S,X[Et]=N,C[Et]=B,Q[Et];if(Tt<0&&O[kt]===S)return 1;let qt=Tt>=0?Tt:kt;return X[qt]=N,C[qt]=B,Q[qt]=k||yt>=1?1:Math.min(1,yt),O[qt]=S,Q[qt]}let z={candidates:0,used:0,budget:m0,slots:Sa,dropped:0,droppedIdx:new Int16Array($a),overCap:0},P=new Int16Array($a),Y=new Float32Array($a),Z=new Set,W=new Float32Array($a),at=0,L=N=>N.name||`${cm[N.kind]||"plain"} at view ${Math.round(N.x-1)},${Math.round(N.y-1)}`;function R(N,B,yt,jt){if(Z.size>96)return;let Tt=[],kt=0;for(let Et=0;Et<2;Et++)for(let It=0;It<B;It++){let qt=N[z.droppedIdx[It]];if(!qt.name!=(Et===1))continue;let Ft=L(qt);Z.has(Ft)||(Z.add(Ft),kt++,Tt.length<4&&Tt.push(`"${Ft}" ${Math.round(W[It]*100)} %`))}kt!==0&&console.warn(`[renderer] light budget: ${yt} analytic lights reach the view and ${jt} are shown in full (env.lights.budget; important lights first, then nearest the view centre). Faded out: ${Tt.join(", ")}${kt>Tt.length?`, +${kt-Tt.length} more`:""}. Mark the light that must stay { important: true }, merge small lights (a string of lamps = a few lights), drop fills, or raise env.lights.budget (max ${Sa}). stats.lightBudget lists them.`)}let $=new Float32Array(3),K=new Float32Array(4),ft=new Int32Array(Ge*2),bt=new Float32Array(Ge).fill(-10),Nt=new Float32Array(Ge*2).fill(1),Dt=new Float32Array(2),Ut=new Float32Array([1,1]),Lt={internalFormat:t.R8,format:t.RED,type:t.UNSIGNED_BYTE,filter:t.LINEAR},lt=an(t,{width:1,height:1,data:new Uint8Array([255]),...Lt}),Ct=null,ht=0,Pt=0,Ot=-1,V=new Float32Array(4),ct=new Float32Array(4),rt={tex:lt,u:V,rect:ct};function Mt(N){let B=N.darkMap;return!B||!B.on||!B.data||!(B.cols>0&&B.rows>0)||B.data.length<B.cols*B.rows?!1:(B.version===Ot&&Ct||(t.activeTexture(t.TEXTURE7),t.pixelStorei(t.UNPACK_ALIGNMENT,1),!Ct||B.cols!==ht||B.rows!==Pt?(Ct&&t.deleteTexture(Ct),Ct=an(t,{width:B.cols,height:B.rows,data:B.data,...Lt}),ht=B.cols,Pt=B.rows):(t.bindTexture(t.TEXTURE_2D,Ct),t.texSubImage2D(t.TEXTURE_2D,0,0,0,ht,Pt,t.RED,t.UNSIGNED_BYTE,B.data)),t.pixelStorei(t.UNPACK_ALIGNMENT,4),Ot=B.version),!0)}let F=new Float32Array(4),et=new Float32Array(4),ot=new Float32Array(4),tt=new Float32Array(4),nt=new Float32Array(4),ut=new Float32Array(12),pt=ut,_t=ut.subarray(0,4),Gt=ut.subarray(4,8),st=ut.subarray(8,12);function Xt(N){let B=N.ctx,yt=B&&B.lights,jt=N.pt;if(!yt||!B.scene||jt[0]<=0)return 0;let Tt=jt[1],kt=jt[2],Et=N.ptBreath[0],It=N.ptBreath[1],qt=N.camI[0],Ft=N.camI[1],xt=N.pool,$t=N.ptTint,Wt=jt[3]>=1?Math.min(Sa,jt[3]):m0,Yt=N.time[0],St=Yt>q?(Yt-q)*60:Yt===q?0:1e6,Jt=N.ptArrive>=0?N.ptArrive:om,le=Jt>0?St/Jt:1;B.env!==H&&(H=B.env,k=!0,O.fill(-1e9)),S++,q=Yt;for(let ze=0;ze<yt.length;ze++){let Qt=yt[ze];Qt.kind===1&&Qt.intensity>0&&Qt.radius>0&&A(Qt.x+qt,Qt.y+Ft,le,!0)}B.pointRampFrame=B.frame;let ue=0,fe=0;for(let ze=0;ze<yt.length;ze++){let Qt=yt[ze];if(!(Qt.intensity>0)||!(Qt.radius>0)||Qt.kind!==1&&Qt.kind!==2&&Qt.kind!==3&&!(xt[0]>0&&Qt.intensity>=xt[2]&&Qt.radius>=24))continue;let Ie=Qt.intensity,it=Qt.radius,Bt=1;if(Qt.kind===1){let de=A(Qt.x+qt,Qt.y+Ft,le,!1),xn=de*de*(3-2*de);Qt.ramp=xn,Ie*=xn,Et>0&&(Ie*=1+Et*Math.sin(It+(Qt.x+qt)*.731+(Qt.y+Ft)*.377))}if(Qt.kind===2){let de=N.spark;if(Ie=de[0]*Math.min(1.6,Math.max(Qt.intensity,de[2]*Math.min(1,Qt.intensity*10))),!(Ie>.004))continue;it=Qt.radius*de[1],Bt=-1}else if(Qt.kind===3){if(Ie=Qt.intensity*N.glowL[0],it=Qt.radius*N.glowL[1],Bt=.001,!(Ie>.004))continue}else if(Qt.kind!==1&&(Ie=xt[0]*Math.min(1.5,Qt.intensity),it=Qt.radius*xt[1],Bt=0,!(Ie>.004)))continue;let Zt=it*kt;if(Qt.x<-Zt||Qt.y<-Zt||Qt.x>r+Zt||Qt.y>a+Zt)continue;if(ue>=$a){fe++;continue}let ne=Qt.x-r*.5,ae=Qt.y-a*.5;T[ue]=Math.sqrt(ne*ne+ae*ae)-it+(Qt.kind===2?-4096:Qt.kind===1?0:Qt.kind===3?2048:4096)+(Qt.important?fm:0),P[ue]=ze;let ye=Math.min(Qt.x+Zt,r+Zt-Qt.x),pe=Math.min(Qt.y+Zt,a+Zt-Qt.y);Y[ue]=Math.min(1,Math.min(ye,pe)/Math.max(rm,Zt*.5)),I[ue]=Y[ue]*(Qt.kind===1?Math.min(1,Qt.intensity*2):1);let ge=ue*4,te=N.ptColor[3]>.5&&(Qt.kind===1||Qt.kind===2||Qt.kind!==3&&!(xt[3]>.5))?N.ptColor:Qt.color;b[ge]=Qt.x,b[ge+1]=Qt.y,b[ge+2]=Math.max(1,it*Tt),b[ge+3]=Zt;let He=Qt.aspect;j[ge]=He>0?He:1,j[ge+1]=Qt.soft?1:0,j[ge+2]=0,j[ge+3]=0,G[ge]=te[0]*Ie*$t[0],G[ge+1]=te[1]*Ie*$t[1],G[ge+2]=te[2]*Ie*$t[2],G[ge+3]=Bt,ue++}let De=ue>Wt,_e=0,xe=0;for(let ze=0;ze<ue;ze++){let Qt=1,Ie=T[ze];if(De){let ne=0;for(let ae=0;ae<ue;ae++){if(ae===ze)continue;let ye=(Ie-T[ae])*(1/am)+.5;ye>0&&(ne+=I[ae]*(ye<1?ye:1))}if(Qt=Wt-ne,Qt<ou&&Y[ze]>=1&&(W[xe]=Math.max(0,Qt),z.droppedIdx[xe++]=P[ze]),!(Qt>.004))continue;Qt>1&&(Qt=1)}let it=_e<Sa?_e:Sa-1;if(_e>=Sa&&Ie>=y[it]){De&&Qt<ou||(W[xe]=0,z.droppedIdx[xe++]=P[ze]);continue}for(;it>0&&y[it-1]>Ie;){y[it]=y[it-1];for(let ne=0;ne<4;ne++)h[it*4+ne]=h[(it-1)*4+ne],d[it*4+ne]=d[(it-1)*4+ne],M[it*4+ne]=M[(it-1)*4+ne];it--}y[it]=Ie;let Bt=it*4,Zt=ze*4;h[Bt]=b[Zt],h[Bt+1]=b[Zt+1],h[Bt+2]=b[Zt+2],h[Bt+3]=b[Zt+3],d[Bt]=G[Zt]*Qt,d[Bt+1]=G[Zt+1]*Qt,d[Bt+2]=G[Zt+2]*Qt,d[Bt+3]=G[Zt+3],M[Bt]=j[Zt],M[Bt+1]=j[Zt+1],M[Bt+2]=j[Zt+2],M[Bt+3]=j[Zt+3],_e<Sa&&_e++}k=!1,z.candidates=ue,z.used=_e,z.dropped=xe,z.overCap=fe;let Re=0;for(let ze=0;ze<xe;ze++){let Qt=yt[z.droppedIdx[ze]];Re=Math.imul(Re^z.droppedIdx[ze]+1,16777619),Re=Math.imul(Re^Math.round(Qt.x),16777619),Re=Math.imul(Re^Math.round(Qt.y),16777619)}return xe>0&&Re!==at&&R(yt,xe,ue,Wt),at=Re,fe>0&&!Z.has("#over")&&(Z.add("#over"),console.warn(`[renderer] light budget: more than ${$a} analytic lights reach the view; ${fe} were ignored this frame. Merge small lights (a string of lamps = a few lights, not one each).`)),_e}return{target:s,scratch:o,pointStats:z,get texture(){return s.tex[0]},get dark(){return rt.tex=V[3]>.5&&Ct?Ct:lt,rt},get materials(){return t.activeTexture(t.TEXTURE9),_(),t.activeTexture(t.TEXTURE0),p},render(N,B,yt=0,jt=s){jt.bind(),t.disable(t.BLEND),t.useProgram(l.program);let Tt=Xt(B);t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,N.gAlbedo),t.activeTexture(t.TEXTURE1),t.bindTexture(t.TEXTURE_2D,N.gAux),t.activeTexture(t.TEXTURE2),t.bindTexture(t.TEXTURE_2D,N.sun),t.activeTexture(t.TEXTURE3),t.bindTexture(t.TEXTURE_2D,N.gi),t.activeTexture(t.TEXTURE4),t.bindTexture(t.TEXTURE_2D,N.shafts),t.activeTexture(t.TEXTURE5),t.bindTexture(t.TEXTURE_2D,N.giDir||N.gi),t.activeTexture(t.TEXTURE6),t.bindTexture(t.TEXTURE_2D,Tt>0?B.ctx.scene:N.gAlbedo);let kt=B.darkU[3]>.5&&Mt(B);t.activeTexture(t.TEXTURE7),t.bindTexture(t.TEXTURE_2D,kt&&Ct?Ct:lt);let Et=N.gMat;t.activeTexture(t.TEXTURE8),t.bindTexture(t.TEXTURE_2D,Et||lt),t.activeTexture(t.TEXTURE9),_(),t.bindTexture(t.TEXTURE_2D,p);let It=B.matK;f[0]=Et&&N.matOn?1:0,f[1]=It?It[1]:.6,f[2]=It?It[2]:.3,f[3]=It?It[3]:0,t.uniform4fv(c.u_matK,f);{let St=B.grade,Jt=B.tint,le=Math.max(.001,St[0]);m[0]=1/Math.max(.001,St[1]),m[1]=1/(le*Math.max(.001,Jt[0])),m[2]=1/(le*Math.max(.001,Jt[1])),m[3]=1/(le*Math.max(.001,Jt[2])),t.uniform4fv(c.u_unlit,m)}if(kt){let St=B.darkMap,Jt=St.tile>0?St.tile:8;V[0]=B.darkU[0],V[1]=B.darkU[1],V[2]=B.darkU[2],V[3]=1,ct[0]=St.x,ct[1]=St.y,ct[2]=1/(St.cols*Jt),ct[3]=1/(St.rows*Jt),t.uniform4fv(c.u_darkRect,ct),t.uniform3fv(c.u_giSky,B.giSkyL)}else V[0]=0,V[1]=0,V[2]=1,V[3]=0;t.uniform4fv(c.u_dark,V),t.uniform4fv(c.u_ptDith,B.ptDith),t.uniform4fv(c.u_ptW,B.ptW),t.uniform4fv(c.u_poolQ,B.poolQ),t.uniform4fv(c.u_toe2,B.toe2),t.uniform4fv(c.u_ambL,B.ambL),t.uniform4fv(c.u_warm,B.warm);let qt=B.skyLv;if(qt[0]>.5){let St=r-2,Jt=a-2,le=(qt[2]>0?qt[2]:B.skyGlow[2])*Jt;F[0]=B.skyTop[0],F[1]=B.skyTop[1],F[2]=B.skyTop[2],F[3]=qt[0],et[0]=B.skyBottom[0],et[1]=B.skyBottom[1],et[2]=B.skyBottom[2],et[3]=qt[1],ot[0]=B.skyGlowColor[0],ot[1]=B.skyGlowColor[1],ot[2]=B.skyGlowColor[2],ot[3]=qt[3],tt[0]=B.skyGlow[0]*St,tt[1]=B.skyGlow[1]*Jt,tt[2]=1/Math.max(1,B.skyGlow[2]*Jt),tt[3]=1/Math.max(1,le),nt[0]=B.skyGlowPar||0,nt[1]=B.skyGlowParY||0,nt[2]=Jt,nt[3]=0,t.uniform4fv(c.u_skyB,et),t.uniform4fv(c.u_skyG,ot),t.uniform4fv(c.u_skyP,tt),t.uniform4fv(c.u_skyQ,nt),qt[3]>.5&&t.uniform3fv(c.u_skyRamp,B.skyRamp)}else F[3]=0;t.uniform4fv(c.u_skyA,F),t.uniform2f(c.u_camera,B.camI[0],B.camI[1]);let Ft=B.cls;Ft?(t.uniform1fv(c.u_clsZ,Ft.z),t.uniform1i(c.u_clsWorld,Ft.world),t.uniform1i(c.u_clsSky,Ft.sky),t.uniform1i(c.u_clsCount,Ft.count),t.uniform2iv(c.u_clsScroll,Ft.scroll),t.uniform2fv(c.u_clsPar,Ft.par),t.uniform2fv(c.u_camRange,Ft.camRange),t.uniform2fv(c.u_farPar,Ft.farPar)):(t.uniform1fv(c.u_clsZ,bt),t.uniform1i(c.u_clsWorld,0),t.uniform1i(c.u_clsSky,-1),t.uniform1i(c.u_clsCount,1),ft[0]=B.camI[0]-1,ft[1]=B.camI[1]-1,t.uniform2iv(c.u_clsScroll,ft),t.uniform2fv(c.u_clsPar,Nt),t.uniform2fv(c.u_camRange,Dt),t.uniform2fv(c.u_farPar,Ut));let xt=!!N.frozen&&!!Ft&&B.frz[2]>.5;K[0]=xt?B.frz[0]:0,K[1]=xt?B.frz[1]:0,K[2]=xt?1:0,K[3]=0,t.uniform4fv(c.u_frz,K),xt&&t.uniform4fv(c.u_frzBand,B.frzBand),t.uniform1i(c.u_frzCls,xt&&B.frzOverlay&&Ft.far>=0?Ft.far:-1),t.uniform4fv(c.u_giFar,B.giFar),t.uniform3fv(c.u_ambNear,kt?B.ambNear0:B.ambNear),t.uniform3fv(c.u_ambFar,kt?B.ambFar0:B.ambFar),t.uniform3fv(c.u_sunColor,kt?B.sunColor0:B.sunColor),t.uniform3fv(c.u_ambNearF,B.farAmbNear),t.uniform3fv(c.u_ambFarF,B.farAmbFar),t.uniform3fv(c.u_sunColorF,B.farSun),t.uniform4fv(c.u_sun,B.sun),w[0]=B.gi[0],w[1]=B.gi[1],w[2]=B.gi[2],w[3]=N.giDir?B.gi[3]:0,t.uniform4fv(c.u_gi,w),t.uniform4fv(c.u_light,B.light),t.uniform3fv(c.u_fogNear,B.fogNear),t.uniform3fv(c.u_fogFar,B.fogFar),t.uniform4fv(c.u_fog,B.fog),g[0]=B.fog2[0]===B.fog2[0]?B.fog2[0]:B.camI[1]+(a-2),g[1]=B.fog2[1],g[2]=B.fog2[2],g[3]=B.fog2[3],t.uniform4fv(c.u_fog2,g),t.uniform3fv(c.u_shaft,B.shaft),t.uniform4fv(c.u_shaftCol,B.shaftCol),t.uniform4fv(c.u_shaftQ,B.shaftQ),t.uniform4fv(c.u_far,B.far),t.uniform4fv(c.u_far2,B.far2),t.uniform4fv(c.u_misc,B.misc);let $t=xt?B.frzBeam:B.ctx&&B.ctx.shaftBeam;$t&&$t[0]>.5?(pt[0]=$t[1],pt[1]=$t[2],pt[2]=$t[3],pt[3]=$t[4],pt[4]=$t[5],pt[5]=$t[6],pt[6]=$t[7],pt[7]=$t[8],pt[8]=$t[9],pt[9]=$t[10],pt[10]=$t[11],pt[11]=$t[12]):pt[0]=0,t.uniform4fv(c.u_beamA,_t),t.uniform4fv(c.u_beamB,Gt),t.uniform4fv(c.u_beamC,st);let Wt=B.frame;if(Wt[3]>0){let St=B.grade,Jt=B.tint,le=Math.max(.001,St[1]),ue=Math.max(.001,St[0]);for(let fe=0;fe<3;fe++){let De=(sm(Wt[fe])-.5)/le+.5;v[fe]=im(Math.min(1,Math.max(0,De)))/(ue*Math.max(.001,Jt[fe]))}v[3]=Wt[3]}else v[3]=0;t.uniform4fv(c.u_frame,v),t.uniform1i(c.u_ptCount,Tt),t.uniform4fv(c.u_actor,B.actor),t.uniform4fv(c.u_toe,B.toe);let Yt=Math.min(Dr,B.areaCount|0);if(t.uniform1i(c.u_areaCount,Yt),Yt>0&&(t.uniform4fv(c.u_area,B.area),t.uniform4fv(c.u_areaCol,B.areaCol),t.uniform4fv(c.u_areaK,B.areaK),t.uniform3fv(c.u_areaLv,B.areaLv)),t.uniform4fv(c.u_rimCol,B.rimCol),B.rimCol[3]>.5){t.uniform4fv(c.u_rim,B.rim),t.uniform4fv(c.u_rimK,B.rimK),t.uniform4fv(c.u_rimP,B.rimP);let St=B.playExt;t.uniform4i(c.u_rimExt,St[0]-B.camI[0]+1,St[1]-B.camI[1]+1,St[2]-B.camI[0]+1,St[3]-B.camI[1]+1)}if(t.uniform4fv(c.u_fogL,B.fogL),t.uniform4fv(c.u_fogLK,B.fogLK),Tt>0){t.uniform4fv(c.u_ptPos,h),t.uniform4fv(c.u_ptCol,d),t.uniform4fv(c.u_ptExt,M),t.uniform3fv(c.u_ptT,B.ptT);let St=B.ptV,Jt=B.pt[0];$[0]=St[0]*Jt,$[1]=St[1]*Jt,$[2]=St[2]*Jt,t.uniform3fv(c.u_ptV,$),t.uniform4fv(c.u_ptOpt,B.ptOpt),t.uniform4fv(c.u_ptQ,B.ptQ),t.uniform3fv(c.u_ptNear,B.ptNear),t.uniform2fv(c.u_ptN,B.ptN)}return t.uniform1f(c.u_giRange,N.giRange|0),t.uniform1i(c.u_mode,yt),t.bindVertexArray(null),t.drawArrays(t.TRIANGLES,0,3),t.activeTexture(t.TEXTURE8),t.bindTexture(t.TEXTURE_2D,null),t.activeTexture(t.TEXTURE7),t.bindTexture(t.TEXTURE_2D,null),t.activeTexture(t.TEXTURE6),t.bindTexture(t.TEXTURE_2D,null),t.activeTexture(t.TEXTURE0),jt.tex[0]},dispose(){s.dispose(),o.dispose(),Ct&&t.deleteTexture(Ct),t.deleteTexture(lt),t.deleteTexture(p),t.deleteProgram(l.program)}}}var wi,m0,am,rm,$a,om,Mi,im,sm,lm,cm,ou,fm,p0=tn(()=>{Zn();h0();Qr();pr();wi=Object.freeze({normal:0,fog:1,light:2,haze:3}),m0=12,am=96,rm=48,$a=64,om=9,Mi=48,im=t=>t<=.04045?t/12.92:Math.pow((t+.055)/1.055,2.4),sm=t=>t<=0?0:t<=.0031308?t*12.92:1.055*Math.pow(t,1/2.4)-.055,lm=Object.freeze({plain:0,point:1,spark:2,glow:3}),cm=["plain","point","spark","glow"],ou=.25,fm=-8192});var su,Ds,x0,y0,gi,lu,cu,fu,M0,uu,hu,du,mu,pu,xu,yu=tn(()=>{ja();su=0,Ds=1,x0=2,y0=3,gi=4,lu=5,cu=6,fu=7,M0=9,uu=8,hu=10,du=11,mu=12,pu=`#version 300 es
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
`,xu=`${Nn}
${Ba}
${vs}
${Fr}
${_s}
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
`});var wu,bi,qa,Mu,_i,w0=tn(()=>{Zn();fn();yu();wu=6,bi=26,qa=bi*4,Mu=(t,e)=>{let n=e<=0?0:e>=1?255:e*255+.5|0;return(t>>16&255|t&65280|(t&255)<<16|n<<24)>>>0},_i=class{constructor(e=2048){this._cap=e,this._buf=new ArrayBuffer(e*qa),this._f=new Float32Array(this._buf),this._u=new Uint32Array(this._buf),this.count=0,this.lastCount=0,this._gain=1,this._flags=0,this._air=!1,this._on=0,this._clear=0,this.skipAir=!1,this._vs=new Float32Array(13),this._ss=new Float32Array(5),this._hs=new Float32Array(5),this._cs=new Float32Array(10),this._ms=new Float32Array(12),this._readsScene=!1,this._sceneCopy=null,this._dummy=null,this._resetVeil(),this._gl=null,this._prog=null,this._vao=null,this._vbo=null,this._bufW=0,this._bufH=0}resetStyle(){return this._gain=1,this._flags=0,this._air=!1,this._on=0,this._clear=0,this._resetVeil(),this}_resetVeil(){let e=this._vs;e[0]=24,e[1]=24,e[2]=3,e[3]=.6,e[4]=.5,e[5]=1,e[6]=0,e[7]=.25,e[8]=Math.atan2(-1,-1),e[9]=0,e[10]=0,e[11]=0,e[12]=0;let n=this._ss;n[0]=.6,n[1]=1,n[2]=.6,n[3]=1,n[4]=0;let r=this._hs;r[0]=1,r[1]=32,r[2]=.3,r[3]=1,r[4]=0;let a=this._cs;a[0]=22,a[1]=22,a[2]=1,a[3]=.3,a[4]=.25,a[5]=1,a[6]=1,a[7]=1,a[8]=0,a[9]=0;let i=this._ms;i[0]=1,i[1]=1,i[2]=.35,i[3]=1,i[4]=0,i[5]=0,i[6]=0,i[7]=0,i[8]=0,i[9]=0,i[10]=0,i[11]=0}mirrorStyle(e){let n=this._ms;if(e.row!==void 0&&(n[0]=Math.max(1,Math.round(e.row))),e.jitter!==void 0&&(n[1]=Math.max(0,e.jitter)),e.gap!==void 0&&(n[2]=Math.max(0,Math.min(1,e.gap))),e.stretch!==void 0&&(n[3]=Math.max(.05,e.stretch)),e.src!==void 0){let r=e.src;r&&r.length>=2?(n[4]=Math.max(1,hn(Math.min(r[0],r[1]))),n[5]=Math.max(1,hn(Math.max(r[0],r[1])))):(n[4]=0,n[5]=0)}return e.seed!==void 0&&(n[6]=e.seed|0),e.axis!==void 0&&(n[7]=e.axis==="x"?1:0),e.dx!==void 0&&(n[8]=Math.round(e.dx)),e.fade!==void 0&&(n[9]=Math.max(0,Math.min(1,e.fade))),e.smear!==void 0&&(n[10]=Math.max(0,Math.round(e.smear))),e.depth!==void 0&&(n[11]=Math.max(0,e.depth)),this}mirror(e,n,r,a,i,s=16777215,o=1,l=0){if(!(r>0)||!(a>0)||!(o>0))return this;let c=this._ms,u=this._put(mu,e,n,e+r,n+a,i,s,o,Math.floor(l),c[6]);if(u<0)return this;let f=this._f;return f[u+10]=c[0],f[u+11]=c[1],f[u+12]=c[2],f[u+13]=c[3],f[u+14]=c[4],f[u+15]=c[5],f[u+16]=c[7],f[u+17]=c[8],f[u+18]=c[9],f[u+19]=c[10],f[u+20]=c[11],this._readsScene=!0,this}shimmerStyle(e){let n=this._hs;return e.row!==void 0&&(n[0]=Math.max(1,Math.round(e.row))),e.cell!==void 0&&(n[1]=Math.max(0,e.cell)),e.edge!==void 0&&(n[2]=Math.max(0,e.edge)),e.parallax!==void 0&&(n[3]=e.parallax),e.seed!==void 0&&(n[4]=e.seed|0),this}causticStyle(e){let n=this._cs;return e.cell!==void 0&&(typeof e.cell=="number"?(n[0]=e.cell,n[1]=e.cell):(n[0]=e.cell[0],n[1]=e.cell[1])),e.width!==void 0&&(n[2]=Math.max(.5,e.width)),e.grain!==void 0&&(n[3]=e.grain),e.edge!==void 0&&(n[4]=e.edge),e.fade!==void 0&&(n[5]=e.fade[0],n[6]=e.fade[1]),e.parallax!==void 0&&(n[7]=e.parallax),e.seed!==void 0&&(n[8]=e.seed|0),this}shimmer(e,n,r,a,i=1,s=0){if(!(r>0)||!(a>0)||!(i>=.5)||this.skipAir)return this;let o=this._put(hu,e,n,e+r,n+a,i,0,1,s,this._hs[4]);if(o<0)return this;let l=this._f,c=this._hs;return l[o+10]=c[0],l[o+11]=c[1],l[o+12]=c[2],l[o+13]=c[3],this._readsScene=!0,this}caustic(e,n,r,a,i,s=1,o=0){if(!(r>0)||!(a>0)||!(s>0))return this;let l=this._cs,c=this._put(du,e,n,e+r,n+a,l[2],i,s,o,l[8]);if(c<0)return this;let u=this._f;return u[c+10]=l[0],u[c+11]=l[1],u[c+12]=l[3],u[c+13]=l[4],u[c+14]=l[5],u[c+15]=l[6],u[c+16]=l[7],this}veilStyle(e){let n=this._vs;return e.cell!==void 0&&(typeof e.cell=="number"?(n[0]=e.cell,n[1]=e.cell):(n[0]=e.cell[0],n[1]=e.cell[1])),e.levels!==void 0&&(n[2]=Math.max(1,Math.min(15,Math.round(e.levels)))),e.grain!==void 0&&(n[3]=e.grain),e.edge!==void 0&&(n[4]=e.edge),e.parallax!==void 0&&(n[5]=e.parallax),e.shade!==void 0&&(n[6]=e.shade),e.dither!==void 0&&(n[7]=e.dither),e.light!==void 0&&(n[8]=Math.atan2(e.light[1],e.light[0])),e.wrap!==void 0&&(n[9]=Math.max(0,Math.round(e.wrap))),e.seed!==void 0&&(n[10]=e.seed|0),e.core!==void 0&&(n[11]=Math.max(0,Math.min(1,e.core))),e.turn!==void 0&&(n[12]=e.turn==="axis"?NaN:+e.turn||0),this}streakStyle(e){let n=this._ss;return e.gap!==void 0&&(n[0]=e.gap),e.jitter!==void 0&&(n[1]=e.jitter),e.taper!==void 0&&(n[2]=e.taper),e.row!==void 0&&(n[3]=Math.max(1,Math.round(e.row))),e.dir!==void 0&&(n[4]=e.dir==="right"?1:e.dir==="up"?2:e.dir==="left"?3:0),this}style(e){if(e.air!==void 0&&(this._air=!!e.air),e.on!==void 0){let r=e.on;this._on=r&&r.length>=2?Math.max(1,hn(Math.min(r[0],r[1])))*256+Math.max(1,hn(Math.max(r[0],r[1]))):0}e.absorb!==void 0&&(this._clear=1-Math.max(0,Math.min(1,e.absorb)));let n=this._flags;return e.blend!==void 0&&(n=n&-65281|(e.blend==="add"?256:e.blend==="mix"?512:0)),e.lit!==void 0&&(n=n&-65537|(e.lit?65536:0)),e.onMat!==void 0&&(n=n&-131073|(e.onMat?131072:0)),e.z!==void 0&&(n=n&16777215|(e.z>0?hn(e.z):0)<<24),e.gain!==void 0&&(this._gain=e.gain),this._flags=n>>>0,this}clear(){return this.count=0,this._readsScene=!1,this}_next(){if(this.count===this._cap){let e=this._cap*2,n=new ArrayBuffer(e*qa);new Uint32Array(n).set(this._u),this._buf=n,this._f=new Float32Array(n),this._u=new Uint32Array(n),this._cap=e}return this.count++*bi}_put(e,n,r,a,i,s,o,l,c=0,u=0){if(this._air&&this.skipAir)return-1;let f=this._next(),m=this._f,p=this._u;m[f]=n,m[f+1]=r,m[f+2]=a,m[f+3]=i,m[f+4]=s,m[f+5]=this._gain,m[f+6]=c,m[f+7]=u,p[f+8]=Mu(o,l),p[f+9]=(this._flags|e)>>>0;for(let x=10;x<bi;x++)m[f+x]=0;return m[f+22]=this._on,m[f+24]=this._clear,(this._flags&65280)===512&&(this._readsScene=!0),f}veil(e,n,r,a,i,s=1,o=0,l=0){return this._veil(cu,e,n,r,a,i,s,o,l)}veilRect(e,n,r,a,i,s=1,o=0,l=0){return this._veil(fu,e+r/2,n+a/2,r/2,a/2,i,s,o,l)}plume(e,n,r,a,i,s,o,l=1,c=0,u=0,f=0,m=0){if(!(l>0)||!(i>0||s>0))return this;let p=this._veilRec(M0,e,n,r,a,o,l,f,m);if(p>=0){let x=this._f;x[p+18]=i,x[p+19]=s,x[p+20]=c,x[p+21]=u,x[p+25]!==x[p+25]&&(x[p+25]=Math.atan2(r-e,a-n))}return this}_veilRec(e,n,r,a,i,s,o,l,c){let u=this._vs,f=this._put(e,n,r,a,i,u[8],s,o,l,c+u[10]*997);if(f<0)return f;let m=this._f;return m[f+10]=u[0],m[f+11]=u[1],m[f+12]=u[2]+16*u[9],m[f+13]=u[3],m[f+14]=u[4],m[f+15]=u[5],m[f+16]=u[6],m[f+17]=u[7],m[f+23]=u[11],m[f+25]=u[12]!==u[12]&&e!==M0?0:u[12],f}_veil(e,n,r,a,i,s,o,l,c){return!(o>0)||!(a>0)||!(i>0)?this:(this._veilRec(e,n,r,a,i,s,o,l,c),this)}streak(e,n,r,a,i,s=1,o=0,l=0){if(!(s>0)||!(r>0)||!(a>0))return this;let c=this._put(uu,e,n,r,a,this._ss[4],i,s,o|0,Math.floor(l));if(c<0)return this;let u=this._f,f=this._ss;return u[c+10]=f[0],u[c+11]=f[1],u[c+12]=f[2],u[c+13]=f[3],this}tri(e,n,r,a,i,s,o,l=1){return l>0&&this._put(gi,e,n,r,a,0,o,l,i,s),this}quad(e,n,r,a,i,s,o,l,c,u=1){return u<=0?this:(this._put(gi,e,n,r,a,0,c,u,i,s),this._put(gi,e,n,i,s,0,c,u,o,l),this)}poly(e,n,r=1,a=e.length>>1){if(r<=0||a<3)return this;let i=e[0],s=e[1];for(let o=1;o+1<a;o++)this._put(gi,i,s,e[o*2],e[o*2+1],0,n,r,e[o*2+2],e[o*2+3]);return this}band(e,n,r,a,i,s,o,l=1){let c=r-e,u=a-n,f=Math.sqrt(c*c+u*u);if(l<=0||f<1e-6)return this;let m=-u/f,p=c/f,x=i*.5,_=s*.5;return this.quad(e+m*x,n+p*x,r+m*_,a+p*_,r-m*_,a-p*_,e-m*x,n-p*x,o,l)}ring(e,n,r,a,i,s=1,o=1){return s>0&&r>0&&a>0&&this._put(lu,e,n,r,a,0,i,s,o>0?o:1,0),this}star(e,n,r,a,i=1,s=1){if(!(i>0))return this;let o=Math.floor(e),l=Math.floor(n),c=s>=2?2:1,u=Math.max(0,Math.round(r));if(this.rect(o,l,c,c,a,i),u<1)return this;let f=Math.ceil(u/2),m=u-f;if(this.rect(o-f,l,f,c,a,i).rect(o+c,l,f,c,a,i),this.rect(o,l-f,c,f,a,i).rect(o,l+c,c,f,a,i),m>0){let p=i*.5;this.rect(o-u,l,m,c,a,p).rect(o+c+f,l,m,c,a,p),this.rect(o,l-u,c,m,a,p).rect(o,l+c+f,c,m,a,p)}return this}ellipse(e,n,r,a,i,s=1){return r>0&&a>0?this.ring(e,n,r,r,i,s,a/r):this}glow(e,n,r,a,i=1,s=2){return r>0&&i>0&&this._put(su,e,n,r,s,0,a,i),this}rect(e,n,r,a,i,s=1){return r<0&&(e+=r,r=-r),a<0&&(n+=a,a=-a),r>0&&a>0&&s>0&&this._put(Ds,e,n,e+r,n+a,0,i,s),this}line(e,n,r,a,i,s,o=1){if(o<=0)return this;if(i<1.5){let l=r-e,c=a-n;if(Math.abs(l)>=Math.abs(c)?l<0:c<0){let u=e;e=r,r=u,u=n,n=a,a=u}this._put(x0,e,n,r,a,0,s,o)}else this._put(x0,e,n,r,a,i*.5,s,o);return this}circle(e,n,r,a,i=1){return i<=0?this:r<.75?this.point(e,n,1,a,i):(this._put(y0,e,n,r,0,0,a,i),this)}point(e,n,r,a,i=1){if(i<=0)return this;let s=r<1?1:Math.round(r),o=Math.floor(e-(s-1)*.5),l=Math.floor(n-(s-1)*.5);return this._put(Ds,o,l,o+s,l+s,0,a,i),this}pixel(e,n,r,a=1){return this.point(e,n,1,r,a)}points(e,n){if(this._air&&this.skipAir)return this;let r=this._flags,a=this._gain;for(let i=0,s=0;i<n;i++,s+=wu){let o=e[s+4];if(!(o>0))continue;let l=this._next(),c=this._f,u=this._u,f=e[s+2],m=Ds;if(e[s+5]>=.5&&f*.5>=.75)m=y0,c[l]=e[s],c[l+1]=e[s+1],c[l+2]=f*.5,c[l+3]=0;else{let p=e[s+5]>=.5||f<1?1:Math.round(f),x=(p-1)*.5,_=Math.floor(e[s]-x),w=Math.floor(e[s+1]-x);c[l]=_,c[l+1]=w,c[l+2]=_+p,c[l+3]=w+p}c[l+4]=0,c[l+5]=a,c[l+6]=0,c[l+7]=0,u[l+8]=Mu(e[s+3]|0,o),u[l+9]=(r|m)>>>0;for(let p=10;p<bi;p++)c[l+p]=0;c[l+22]=this._on,c[l+24]=this._clear,(r&65280)===512&&(this._readsScene=!0)}return this}init(e,n){this._gl=e,this._bufW=n.width,this._bufH=n.height;let r=this._prog=Pe(e,pu,xu,"fx");e.useProgram(r.program),e.uniform1i(r.loc.u_aux,0),e.uniform1i(r.loc.u_sun,1),e.uniform1i(r.loc.u_giTex,2),e.uniform1i(r.loc.u_darkMap,3),e.uniform1i(r.loc.u_scene,4),e.uniform1i(r.loc.u_mat,5),e.uniform1i(r.loc.u_matTab,6),this._dummy=an(e,{width:1,height:1,data:new Uint8Array(4)}),e.uniform2f(r.loc.u_bufSize,n.width,n.height),e.uniform2f(r.loc.u_invBuf,1/n.width,1/n.height),this._vao=e.createVertexArray(),this._vbo=e.createBuffer(),e.bindVertexArray(this._vao),e.bindBuffer(e.ARRAY_BUFFER,this._vbo),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,4,e.FLOAT,!1,qa,0),e.vertexAttribDivisor(0,1),e.enableVertexAttribArray(1),e.vertexAttribPointer(1,4,e.FLOAT,!1,qa,16),e.vertexAttribDivisor(1,1),e.enableVertexAttribArray(2),e.vertexAttribPointer(2,4,e.UNSIGNED_BYTE,!0,qa,32),e.vertexAttribDivisor(2,1),e.enableVertexAttribArray(3),e.vertexAttribIPointer(3,4,e.UNSIGNED_BYTE,qa,36),e.vertexAttribDivisor(3,1),e.enableVertexAttribArray(4),e.vertexAttribPointer(4,4,e.FLOAT,!1,qa,40),e.vertexAttribDivisor(4,1),e.enableVertexAttribArray(5),e.vertexAttribPointer(5,4,e.FLOAT,!1,qa,56),e.vertexAttribDivisor(5,1),e.enableVertexAttribArray(6),e.vertexAttribPointer(6,4,e.FLOAT,!1,qa,72),e.vertexAttribDivisor(6,1),e.enableVertexAttribArray(7),e.vertexAttribPointer(7,4,e.FLOAT,!1,qa,88),e.vertexAttribDivisor(7,1),e.bindVertexArray(null),e.bindBuffer(e.ARRAY_BUFFER,null)}flush(e,n,r){let a=this._gl,i=this.count,s=this._prog;if(this.lastCount=i,!a||!s||i===0)return 0;let o=this._readsScene?this._copyScene(a,e):null;e.bind(),a.enable(a.BLEND),a.blendFunc(a.ONE,a.ONE_MINUS_SRC_ALPHA),a.colorMask(!0,!0,!0,!1),a.useProgram(s.program),a.activeTexture(a.TEXTURE0),a.bindTexture(a.TEXTURE_2D,n.gAux),a.activeTexture(a.TEXTURE1),a.bindTexture(a.TEXTURE_2D,n.sun),a.activeTexture(a.TEXTURE2),a.bindTexture(a.TEXTURE_2D,n.gi),a.uniform2f(s.loc.u_origin,r.camI[0]-1,r.camI[1]-1),a.uniform2f(s.loc.u_camF,r.camF[0],r.camF[1]),a.uniform3fv(s.loc.u_ambient,r.ambNear),a.uniform3fv(s.loc.u_sunColor,r.sunColor),a.uniform4fv(s.loc.u_gi,r.gi),a.uniform1f(s.loc.u_giRange,n.giRange|0);let l=n.dark;return l&&l.tex?(a.activeTexture(a.TEXTURE3),a.bindTexture(a.TEXTURE_2D,l.tex),a.uniform4fv(s.loc.u_dark,l.u),a.uniform4fv(s.loc.u_darkRect,l.rect)):a.uniform4f(s.loc.u_dark,0,0,1,0),a.activeTexture(a.TEXTURE4),a.bindTexture(a.TEXTURE_2D,o||this._dummy),a.activeTexture(a.TEXTURE5),a.bindTexture(a.TEXTURE_2D,n.gMat||this._dummy),a.activeTexture(a.TEXTURE6),a.bindTexture(a.TEXTURE_2D,n.matTab||this._dummy),a.activeTexture(a.TEXTURE0),a.bindVertexArray(this._vao),a.bindBuffer(a.ARRAY_BUFFER,this._vbo),a.bufferData(a.ARRAY_BUFFER,this._cap*qa,a.STREAM_DRAW),a.bufferSubData(a.ARRAY_BUFFER,0,this._u,0,i*bi),a.drawArraysInstanced(a.TRIANGLE_STRIP,0,4,i),a.bindVertexArray(null),a.colorMask(!0,!0,!0,!0),a.disable(a.BLEND),i}_copyScene(e,n){let r=this._sceneCopy;if(!r||r.width!==n.width||r.height!==n.height){r&&r.dispose(),e.bindFramebuffer(e.FRAMEBUFFER,n.fbo);let a=e.getFramebufferAttachmentParameter(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.FRAMEBUFFER_ATTACHMENT_COMPONENT_TYPE),i=e.getFramebufferAttachmentParameter(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.FRAMEBUFFER_ATTACHMENT_RED_SIZE),s=a===e.FLOAT?i>16?{internalFormat:e.RGBA32F,format:e.RGBA,type:e.FLOAT}:{internalFormat:e.RGBA16F,format:e.RGBA,type:e.HALF_FLOAT}:{internalFormat:e.RGBA8,format:e.RGBA,type:e.UNSIGNED_BYTE};r=this._sceneCopy=ke(e,{width:n.width,height:n.height,attachments:[s]})}return e.bindFramebuffer(e.READ_FRAMEBUFFER,n.fbo),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,r.fbo),e.blitFramebuffer(0,0,n.width,n.height,0,0,n.width,n.height,e.COLOR_BUFFER_BIT,e.NEAREST),e.bindFramebuffer(e.FRAMEBUFFER,null),r.tex[0]}dispose(){let e=this._gl;e&&(this._sceneCopy&&(this._sceneCopy.dispose(),this._sceneCopy=null),this._dummy&&(e.deleteTexture(this._dummy),this._dummy=null),this._prog&&e.deleteProgram(this._prog.program),this._vao&&e.deleteVertexArray(this._vao),this._vbo&&e.deleteBuffer(this._vbo),this._prog=null,this._vao=null,this._vbo=null,this._gl=null)}}});var gu,g0,bu,_u,vu,ku=tn(()=>{ja();gu=`${Nn}
${Ba}
${Fr}
${yr}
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
`,g0=Object.freeze({albedo:1,depth:2,normal:3,emissive:4,occluder:5,scene:6,sun:7,gi:8,shafts:9,linear:10,lightHatch:11,lightStops:12,shadow:13,material:14,occlusion:15}),bu=9,_u=3,vu=`${Nn}
${Ba}
${yr}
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
`});function Au(t,e,n){let r=n.width,a=n.height,i=ke(t,{width:r,height:a,attachments:[{filter:t.LINEAR}]}),s=ke(t,{width:r,height:a,attachments:[{filter:t.LINEAR}]}),o=Pe(t,Ze,gu,"grade"),l=o.loc;t.useProgram(o.program),t.uniform1i(l.u_hdr,0),t.uniform1i(l.u_bloom,1),t.uniform1i(l.u_aux,2),t.uniform1i(l.u_palA,3),t.uniform1i(l.u_palB,4),t.uniform1i(l.u_lutA,5),t.uniform1i(l.u_lutB,6),t.uniform1i(l.u_albedo,7),t.uniform2f(l.u_invBuf,1/r,1/a);let c=Pe(t,Ze,vu,"debugview"),u=c.loc;t.useProgram(c.program),t.uniform1i(u.u_albedo,0),t.uniform1i(u.u_aux,1),t.uniform1i(u.u_tex,2),t.uniform2f(u.u_invBuf,1/r,1/a);let f=an(t,{width:1,height:1,depth:1,data:new Uint8Array([0,0,0,255])}),m=an(t,{width:1,height:1,data:new Uint8Array([0,0,0,255])}),p=new Float32Array(4),x=new Float32Array(1),_=new Float32Array(4),w=new Float32Array(4),g=new Float32Array(4),v=new Map,h=new Set;function d(y){if(y==null)return null;let T=v.get(y);if(T!==void 0)return T;let I=c0(y);if(!I)return h.has(y)||(h.add(y),console.warn(`[lut] palette "${String(y)}" is not registered \u2014 passing colours through`)),null;let b=I.size,G={lut:an(t,{width:b,height:b,depth:b,data:I.data}),pal:an(t,{width:256,height:1,data:I.palette}),size:b,buildMs:I.buildMs};return v.set(y,G),t.bindTexture(t.TEXTURE_3D,null),t.bindTexture(t.TEXTURE_2D,null),G}function M(y,T){t.uniform1fv(y.u_clsZ,T.z),t.uniform1i(y.u_clsWorld,T.world),t.uniform1i(y.u_clsSky,T.sky),t.uniform1i(y.u_clsCount,T.count)}return{target:i,scratch:s,get texture(){return i.tex[0]},resolve:d,render(y,T,I,b,G,j,X=i,C=null){let Q=j?d(b.palette):null,O=Q&&b.opts[1]>0?d(b.paletteB):null;X.bind(),t.disable(t.BLEND),t.useProgram(o.program),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,y),t.activeTexture(t.TEXTURE1),t.bindTexture(t.TEXTURE_2D,T),t.activeTexture(t.TEXTURE2),t.bindTexture(t.TEXTURE_2D,I),t.activeTexture(t.TEXTURE3),t.bindTexture(t.TEXTURE_2D,Q?Q.pal:m),t.activeTexture(t.TEXTURE4),t.bindTexture(t.TEXTURE_2D,O?O.pal:m),t.activeTexture(t.TEXTURE5),t.bindTexture(t.TEXTURE_3D,Q?Q.lut:f),t.activeTexture(t.TEXTURE6),t.bindTexture(t.TEXTURE_3D,O?O.lut:f),t.activeTexture(t.TEXTURE7),t.bindTexture(t.TEXTURE_2D,C||m),w[0]=C&&b.land?b.land[0]:0,w[1]=b.land?b.land[1]:0,w[2]=b.land?b.land[2]:0,t.uniform4fv(l.u_land,w),t.uniform4fv(l.u_grade,b.grade),t.uniform3fv(l.u_tint,b.tint),p[0]=b.opts[0],p[1]=b.opts[1],p[2]=Q?O?2:1:0,p[3]=b.opts[3],t.uniform4fv(l.u_opts,p);let S=b.post;return _[0]=S?S[0]:0,_[1]=S?S[1]:b.grade[3],_[2]=b.frame?b.frame[3]:0,b.ctx&&b.ctx.bloomQuantized&&(_[0]=0),_[3]=b.ptQ?1:0,t.uniform4fv(l.u_post,_),t.uniform2iv(l.u_clsAnchor,G.anchor),M(l,G),t.bindVertexArray(null),t.drawArrays(t.TRIANGLES,0,3),t.activeTexture(t.TEXTURE5),t.bindTexture(t.TEXTURE_3D,null),t.activeTexture(t.TEXTURE6),t.bindTexture(t.TEXTURE_3D,null),X.tex[0]},renderDebug(y,T,I,b,G,j=1,X=i){return X.bind(),t.disable(t.BLEND),t.useProgram(c.program),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,T),t.activeTexture(t.TEXTURE1),t.bindTexture(t.TEXTURE_2D,I),t.activeTexture(t.TEXTURE2),t.bindTexture(t.TEXTURE_2D,b),t.uniform1i(u.u_view,g0[y]||g0.linear),x[0]=j,t.uniform1fv(u.u_gain,x),g[0]=1,g[1]=bu,g[2]=_u,t.uniform4fv(u.u_lview,g),M(u,G),t.bindVertexArray(null),t.drawArrays(t.TRIANGLES,0,3),X.tex[0]},dispose(){i.dispose(),s.dispose(),t.deleteProgram(o.program),t.deleteProgram(c.program),t.deleteTexture(f),t.deleteTexture(m);for(let y of v.values())y&&(t.deleteTexture(y.lut),t.deleteTexture(y.pal));v.clear()}}}var Tu=tn(()=>{Zn();ku();Lo()});function Fo(t,e){let n=t&&t.loop>0?+t.loop:0;return n>0&&e>0?n/Math.max(1,Math.round(n/e)):e}function b0(t={}){let e=Math.PI/180,n=Ae(t.unit),r=(t.azimuth??110)*e,a=Math.min(90,Math.max(0,t.elevation??45)),i=a*e,s=!!t.behind,o=Math.sin(i),l=Math.cos(i),c=h=>Math.round(h*1e6)/1e6+0,u=[c(-Math.cos(r)),c(Math.sin(r))],f=t.color?[t.color[0],t.color[1],t.color[2]]:null,m=t.intensity??1,p=o>.001?Math.min(3,l/o):3,x=t.face!==void 0?Math.min(1,Math.max(0,t.face)):Eu(a,s),_=s?.9:.6+.35*l,w=t.length??n.len(90)*p*(s?1.5:1),g=t.caster??Math.min(n.len(48),t.length!==void 0?t.length*48/90:n.len(48)*Math.max(.25,p)),v={sun:{enabled:!0,dir:u,face:c(x),wrap:c(_),shadowLength:c(w),cast:{dist:c(Math.min(2*n.len(160),(t.length??n.len(160))*Math.max(.25,p))),casterDist:c(Math.max(0,g)),casterThrow:c(Math.max(0,t.throw??Math.max(.25,p))),actorDist:c(t.actor??n.len(24)*Math.min(1,Math.max(.75,p)))}}};return f&&(v.sun.color=f),t.intensity!==void 0&&(v.sun.intensity=m),s&&(v.rim={plane:!0,dir:u,gain:c(1.2*m),width:2},f&&(v.rim.color=f)),v}function Eu(t=45,e=!1){let n=Math.sin(Math.min(90,Math.max(0,t))*(Math.PI/180));return e?.3+.15*n:.35+.65*n}function _0(t){if(!t||!t.palette)return"";let e=t.lights?+t.lights.dither:NaN,n=t.grade?+t.grade.dither:NaN,r=[];return e>rr.lights&&r.push(`lights.dither ${e} is over ${rr.lights}`),n>rr.grade&&r.push(`grade.dither ${n} is over ${rr.grade}`),r.length?`dither: ${r.join(" and ")} with a palette set: the seam between two palette entries becomes a stipple of single px across every lit surface. Keep lights.dither \u2264 ${rr.lights} and grade.dither \u2264 ${rr.grade}; steps round a lamp are cured by ramps that hold the lamp-lit tones and by lights.wobble 0.1\u20130.4, not by a wider dither.`:""}var Su,or,rr,Cr=tn(()=>{me();Su=Object.freeze([["palette","null","registered palette name or a STABLE colour array; null = no snap","24\u201396 colours as hue ramps"],["paletteB / paletteMix","null / 0","second palette and cross-fade 0..1",""],["grade.exposure","1","multiplies the lit image before the shoulder","0.8\u20131.2"],["grade.contrast","1","contrast about 0.5 (sRGB)","0.9\u20131.1"],["grade.saturation","1","0 = grey","0.75\u20131.1"],["grade.tint","[1,1,1]","multiplies the image (keep ~neutral: tint shifts every material)",""],["grade.shoulder","0.6","identity below, soft roll-off to 1 above","0.5\u20130.8"],["grade.dither","0.03","width of the dithered seam between two palette entries (0 hard, 1 full ordered gradient); wide dither reads as a checker at 1\xD7. Past 0.06 with a palette set the renderer says so once (ditherNotice)","0\u20130.06"],["grade.ditherFar","0","the same behind the play plane [bg]","0"],["grade.bands","0","> 0: light quantised to that many perceptual bands before shading","0"],["sky.top / sky.bottom","[.03,.03,.03] / [.05,.05,.05]","sky gradient (unlit; \xD7 sky.gain) [bg]",""],["sky.gain","1","sky brightness [bg]","0.5\u20131.5"],["sky.glow {x,y,radius,color}",".5, .1, .6, black","glow blob (x, y view fractions; radius of the view height) [bg]","radius 0.45\u20130.6"],["sky.glow {levels,dither,radiusY,ramp}","3 when sky.glow is given, else 0; 0.2, = radius, \u2013","the glow as 1\u20134 FLAT levels, layer-anchored dither, ellipse, colour per level [bg]. levels > 0 REBUILDS the gradient px the sky pass wrote (z 1.0) from these numbers; a px whose albedo is not that gradient (a painted sky layer, a kit drawn on the sky plane) keeps it, so a sky you painted whole needs no sky.glow block (or levels 0)","levels 3, dither 0.2"],["well {x, y?, parallax}","\u2013, \u2013, 0.25","anchor the glow / shaft source in FAR-LAYER px (y for scenes that scroll vertically) [bg]",""],["ambient.near / ambient.far","[.3,.3,.3] / [.4,.4,.4]","fill at z = FRONT \u2192 at the last background band","near 0.05\u20130.3, far 0.1\u20130.45"],["ambient.bg1 / bg2 / bg3","\u2013","a background band's own constant ambient [bg]",""],["ambient.ceiling","\u2013 (silent)","true, or the share of the key the fill must stay under (0.5): ONE console line per scene when ambient.near is past it \u2014 the key = the sun + the strongest light of the frame; past half of it lit and shaded sides sit under a stop apart (flat light). stats.ambientCeiling holds fill / key for every env, asked or not","true while lighting a scene"],["ambient.form","0","the fill comes from the sky: a facet facing up gets (1 + form) of it, one facing down (1 \u2212 form). The form a mass keeps where no key reaches (in shade, and behind the play plane where the GI is one constant) [rigid]","0.4\u20130.7 with relief normals"],["fgLight","0.1","share of key / GI the framing foreground (z < frameZ) gets","0\u20130.2"],["sun.enabled","true","key light on",""],["sun.dir","[0.35, 0.94]","direction the light TRAVELS (x right, y down)","mostly down"],["sun.color / sun.intensity","white / 1 (0.6 without a sun block)","key light","intensity 0\u20131.6"],["sun.wrap","0.6","normal wrap of the key (face + wrap\xB7N\xB7L)","0.3\u20130.9; relief 0.9\u20131"],["sun.face","1","share of the key a CAMERA-FACING px gets (flat normal); a facet tilted away gets face \xD7 nz. < 1 = tops, ledges and lit flanks carry the key, faces sit in half light (high suns). FIGURES TAKE IT TOO: a flat-drawn mover is all camera-facing px, so every px of it gets exactly face \xD7 the key (one tone per colour, never a split) and it sits in the same half light as the walls round it. A figure whose ramp was picked for the full key reads a step dark under face < 1: lift it with env.actorLight, or pass keyLight({ face: 1 })","noon 0.35\u20130.5; 1 elsewhere"],["sun.shadowLength / softness / bias / slack / maxDist","90 / .5 / .012 / .75 / 48","depth-offset shadows (shadowLength and maxDist are px that scale with the frame)",""],["sun.casterMin / casterClamp / farFade / shadowStrength",".24 / Z.HERO / [WALL+.015, bgStart] / 1","who casts; receivers fade before the background",""],["sun.cast {dist, floor, floorFar, near, spread, soak, topDist}","160, .2, .55, [40,88], .06, [2.5,6], = dist","play-plane cast shadow (umbra floor, steps by distance; spread = the half-tone band at a shadow's edge, 2 \xD7 spread \xD7 distance px wide and drawn from where that is a whole px: within 0.5 / spread px of its caster a shadow is crisp, so a short one is all umbra; spread 0 = crisp at any distance)","floor 0.18\u20130.25, floorFar ~0.55"],["sun.cookie {scale, contrast, speed, coverage, softness, wind, fps, far}","140, 0 (off), 0, .55, .5, [1,.25], 12, 0","dappled light patches (contrast > 0 turns them on; speed > 0 makes the scene boil)","contrast \u2264 0.3, speed 0"],["sun.cookie {kind, aspect, farAspect}","'dapple', 1.5, 3","kind 'cloud' = CLOUD SHADOW, the key that is SEEN to move: a few large masses (scale px wide, scale / aspect tall) in two flat levels (umbra + a half-tone band `softness` wide) that TRANSLATE by whole px (wind \xD7 speed), so a shadow slides and nothing boils. Evaluated at the px's own layer position: with `far` > 0 the planes behind show it too (each at its own scale and speed \xD7 its parallax, squashed by farAspect: shadows lying on a sea, a plain), moving in time only, never with the camera [bg, rigid]. The dapple (default) is leaf light: it morphs, and at contrast < 0.3 its drift changes a few px in a hundred. stats.key.cloud says which","contrast 0.3\u20130.45, scale 200\u2013300, speed 4\u201310, far 0.5\u20130.8"],["sun.cast {casterDist, self}","48, true","FORM CASTERS: a play-plane solid painted with occ OCC_CAST (176; gfx/pixelbuf.js) keeps its own light \u2014 the key never shades it with its own body \u2014 and throws its shadow at most casterDist px: nothing more than casterDist px from a form caster is shaded by it, on the ground or on another form caster. casterDist is ONE length for every form caster of the frame, the CAP: under it each caster throws as far as its own body runs along the light (the casterThrow row), so a low prop's shadow is as long as the prop is tall and only a mass taller than the cap reaches it. keyLight() writes the cap from the elevation (48 up to 45\xB0, 28 at 60\xB0, 13 at 75\xB0, never under 12; its `caster` option sets it outright). A thing whose shadow must be longer than the cap, or lie apart from its body, leaves the per-frame cast: a thin thing held off the ground (a rail, a bar on posts) is painted occ 0 with contact shade (paint/rimbake.js bakeOcclusion), a standing mass gets its own baked cast (bakeCast with its `length` and `perByte`). For a mass with its own normals over what it shades (a hull, an envelope, a tank, a boulder); ground and ledges stay occ 255. self false = every solid is a form caster. A low sun with occ 255 masses otherwise puts each mass and everything `dist` px behind it in umbra","casterDist 12\u201364"],["sun.cast.casterThrow","1 (0 with a casterDist of your own)","px of shadow a FORM CASTER throws per px of its OWN BODY along the light, up to casterDist. The cast reads a silhouette, so the body behind the face that looks at a receiver stands for the caster's height: a bar 2 px thick throws 2 px \xD7 casterThrow, a prop 9 px tall 9 px \xD7 casterThrow, a tall mass the whole casterDist, and a rounded body a rounded shadow. An upright throws from its FOOT by the body straight above it: a pole 2 px thick under a side key throws a line as long as it is tall \xD7 casterThrow from its foot (beside its length only its thickness \xD7 casterThrow). keyLight() writes cot(elevation), 0.25 \u2026 3 (1.28 at 38\xB0, 1 at 45\xB0, 0.58 at 60\xB0; its `throw` option sets it outright). A COVER is exempt: an awning, a porch roof, a roof over an open side painted occ OCC_COVER (192; gfx/pixelbuf.js) shades everything within casterDist px down-light of it however thin it is. 0 = no such limit for any form caster, and that is what an env gets that sets casterDist itself and no casterThrow (the length it names is thrown by every form caster). Not applied with self false","0.25\u20133; 0 for the plain sweep"],["sun.cast.actorDist","\u2013 (no cap of its own)","px a MOVER throws its shadow: every px the frame drew that is not the play layer's own (a figure, a carried prop, a Batch platform). Caps the depth-offset shadow (a figure onto the wall behind it) and the cast march (a Batch solid) alike; the scene's own relief keeps shadowLength / maxDist / cast.dist. keyLight() sets it (24 px \xD7 the frame unit, less under a high key), so a low key that runs the scene's shadows long leaves a figure a short one. Needs the play layer's caster map (the renderer builds it for every scene)","12\u201332 \xD7 the frame unit"],["sun.farShadowAir","1","share of the shafts and area pools (env.areas) that still lands on a background px in FULL baked key shade (needs sun.farShadow). They are added after the key, so at 1 they lift a baked shade back to the plane's mid value [bg, rigid]","0.2\u20130.5"],["fog.keepShade","0","share of the haze taken off a background px in FULL baked key shade (needs sun.farShadow; mark door voids, deep undersides, the lee of a mass with paintKeyShade / castKeyShade): the darks of a far plane survive a daylight haze [bg, rigid]","0.4\u20130.7"],["rim {plane, minThick}","false, 10","the rim as a LIT PLANE (plane: true \u2014 ask for this one): an edge that faces the light along x is round(width \xD7 |dir.x|) px wide, one that faces it along y round(width \xD7 |dir.y|) (width default 2 here: 2 px where the edge faces the key squarely, 1 where it grazes it), and only a mass at least minThick px thick, into the mass and along the edge, takes it: posts, poles, crate lips, ropes, nets and grass keep their own colour. The foreground takes none unless fg is given (true / 'all'). solid defaults to 0.3; undithered and under the bloom threshold like the line. stats.key.rim = 3","width 2, minThick 8\u201314, gain 1\u20132.5"],["sun.farWell / farWellRange","0 / [.05,.35]","farWell > 0 WITH env.shafts: background layers get the key only where the frozen shaft haze amount passes farWellRange (the well). 0 = the key reaches every far layer. Without a shafts block the gate is off (a warning says so); a well with no visible haze = shafts.intensity 0 [bg]","0; 1 with a well"],["sun.farShadow","\u2013 (off)","key share left in a baked KEY SHADE behind the play plane: on background layers the occ byte becomes how deep a px sits in the key's shadow (paint/surface.js castKeyShade, paintKeyShade). The px keeps its relief and the fill, so the shaded part stays a form [bg, rigid]","0.1\u20130.25"],["litClamp","0.7","the brightest channel a non-emissive px reaches (the colour is scaled down whole, hue kept): keeps lit surfaces under the hot palette entries. White under a warm SUN needs 1\u20131.1, or it stops at a light grey and snaps to whatever pale entry is nearest; white under a warm LAMP is the lamp case (at 1\u20131.1 its pool sits near white and takes the ramp's own top steps)","0.42\u20130.7 lamps (on white 0.6\u20130.8); 1\u20131.1 sunlit white"],["warmCap {clamp, knee, ratio}","off (clamp .45, knee .6, ratio [1.15,1.6])","light whose r/g is in ratio stops at clamp through a shoulder",""],["emissiveGain","0.5","self-brightness of emissive pixels (albedo \xD7 emis \xD7 4 \xD7 gain)","0.25\u20131"],["gi.intensity","1","scale of the bounce / emitter light","0.6\u20131.4"],["gi.emissiveGain","1","how strongly emissive pixels light the scene","1\u20133 (small emitters need more)"],["gi.bgGain","0.3","emitters on background layers, relative",""],["gi.lightGain","0.35","addLight() disc gain",""],["gi.sky / gi.skyBelow","[0,0,0] / 1","skylight radiance and its share from below (world-space sky map)","outdoors 0.1\u20130.25; closed 0"],["gi.far","0.55","constant GI behind the play plane = sky \xD7 far [bg]",""],["gi.depthFalloff / normal / dirSign","2 / .7 / 1","GI behind the wall, normal response, direction sign",""],["gi.absorption / bounce / solidDepth / emitMin / opaqueAt / emitterOpacity / bgOpacity",".008 / 1 / 4 / .02 / .5 / .1 / 0","transport details (passes/gi.js)","solidDepth 6\u201312 in caves"],["gi.cadence / cadenceFrom / lowPool / edgeFade","2 / 0 / 1 / 0","perf knobs",""],["fog {near, far, density, start}","[.21]\xD73, [.52]\xD73, .825 (0 without a block), .46","depth fog behind the play plane only; the defaults give 24 / 48 / 70 % at z .68 / .80 / .92 [bg]","bg1 ~20\u201325 %, bg2 ~45 %, bg3 ~75 %"],["fog.hue","0","share of the material's own hue the fog colour takes on (its luma unchanged): a warm far mass in bright daylight stays warm and lighter instead of going to the fog's grey-blue [bg, rigid]","0.4\u20130.6 high-key daylight"],["fog.form","0","share of the key's MODELLING (lit facets brighter, shaded facets darker than a flat face) kept through the depth fog: the fog veils the body, the form stays [bg, rigid]","0.4\u20130.7 with relief normals behind"],["fog {heightFalloff, baseY, heightRange, mist, mistScale, mistSpeed, mistFps, emissiveCut}","0, view bottom, view height, 0, 90, 6, 10, 0","height fog, quantised mist (no drift when rigid), far emitters cut through [bg]","mist \u2264 0.05"],["shafts.enabled / mode / dir / origin","true when env.shafts is given, else off / auto / sun.dir / \u2013","god rays (parallel or radial); FROZEN per scene in scrolling scenes [bg]","parallel"],["shafts.color / intensity / gain","[1,1,1] / .75 / 1","haze colour and strength [bg]","intensity 0.3\u20131"],["shafts.sky","1","share of the haze added over SKY px (z 255). Over a painted sky the haze draws its own discs and arcs round the source: 0\u20130.2 keeps it on the far layers only [bg]","0\u20130.2 over a painted sky"],["shafts.decay / density / zNear / zFar / zFrame",".985 / 1.5 / .5 / .95 / .2","march reach and the volume's depth range [bg]","decay 0.96\u20130.99"],["shafts.occlusion / midOcclusion / softness / sourceDepth / farGain / glowWeight / skyLum",".4 / .15 / .4 / 20 / .9 / 1 / 0","volume definition [bg]",""],["shafts.source {x, y, radius, radiusY, power} / sources[\u22642]","sky.glow","bright source region; radiusY \u226B radius + power 2 = flat-topped column [bg]",""],["shafts.streak {scale|count, contrast, speed, parallax, sway, breathe}","{36, .26, 0, .1, 0, 0}","beam structure (frozen at t = 0 when rigid) [bg]","contrast \u2264 0.3"],["shafts.levels / levelTop","3 / .9","haze resolved to flat levels with binary beam edges at full res [bg]","levels 3"],["shafts.peak / peakNear / peakRange","1 / 1 / [.45,.95]","frozen-light resolve: mean vs brightest moment per layer pixel [bg]",""],["shafts.noise / motes / fps / anchor / overlay","0 / 0 / 12 / world / \u2013","dust variation along the beams, mote sparkle, beam animation steps per second (0 = continuous), what the half-res grid is locked to ('world' | 'screen'). overlay: 'far' breaks the rigid rule on purpose: only for seeing a rigid check fail [bg]",""],["bloom.enabled / threshold / knee / intensity","true / .95 / .5 / 1.6","glow source and strength","threshold 0.9\u20131.2, intensity 1\u20133"],["bloom.radius / halo / tight / emissive / sky / max / gain","10 / .1 / 1.4 / .8 / .1 / 6 / 1",'shape of the glow (a wide halo on small emitters draws a flat "soap bubble")',"radius 10, halo 0.1"],["bloom.quant / hyst / half / dither / ditherFar",".05 / .2 / 0 / 0 / 0","glow as flat levels with hysteresis (no flicker between palette steps)","quant 0.05"],["bloom.land / landGain / landMax",".85 / 4 / 1.5","share of the glow that lands on a surface as light on its material (\xD7 albedo \xD7 landGain, \u2264 landMax \xD7 the plain add): bricks round a lamp brighten in their own hue, joints stay dark. Sky, emitters: plain add. 0 = a flat veil (grey / violet discs over dark walls)","land .85; 0 only for a lens-glare look"],["bloom.glow {gain, radius, window, threshold, knee, points, step, stepDither}","{1.8, 8, 10, .02, .04, true, 0, 0}","a light's presence in the air: wide smooth halo round 'point' lights' emitters","gain \u2264 2, radius 6\u201310"],["lights.enabled / k","true / 3","analytic surface term of addLight kinds point / spark / glow / pools","k 2\u20134"],["lights.falloff / cutoff / steps",".55 / 2 / [[.635,1.1],[.32,.42],[.15,.15]]","u = e^(\u2212d / (falloff\xB7radius)) \u2192 value through steps; cut at cutoff\xB7radius",""],["lights.levels / fade","0 / .4","flat levels of the falloff (0 smooth, \u22121 three hard steps); fade end. Flat levels on a standing light = hard concentric discs","levels 0"],["lights.color / tint / tintNear","own / [1,1,1] / [1,1,1]","one colour for every point / spark light; multiplier; extra tint near the light",""],["lights.soak / shadow / free / normal / stride","28 / 6 / 3 / .3 / 2","occlusion march: soak = px a light fades over INSIDE the solid it touches; shadow = px over which it fades through OTHER solids (bigger = lighter shadows); free = px passed for free; normal = how much a surface facing the light gains (bumps, bevels, tilted blocks)","speckle: shadow 2, soak 40; figures by a lamp: shadow 12\u201316"],["lights.penumbra","0","soft occluder shadows: two more rays to the light's edges (\xB1 penumbra \xD7 distance) \u2014 the shadow of an occ 255 solid gets a half-tone band that widens away from it instead of a stepped hard wedge (3\xD7 the march cost of point / glow lights)","0.15\u20130.25 by shelves, beams, props"],["lights.shadowMin","0","least share of a point light that gets through other solids: the floor of every occluder shadow (an occ 255 figure by a lamp throws a readable shadow, not a black cone)","0.25\u20130.45"],["lights.dither / wobble / wobbleScale",".02 / .4 / 9","world-anchored dither seam and noise that bends the falloff contours (0 / 0 = the palette draws contour RINGS round every light). A dither past 0.02 stipples every lamp pool with single px: with a palette set the renderer says so once (ditherNotice); break rings with wobble and with ramps that hold the lamp-lit tones instead","dither \u2264 0.02, wobble 0.1\u20130.4"],["lights.breath / breathPeriod / arrive / budget",".02 / 4.2 / 9 / 12","slow swell of point lights; ticks to come on; lights shown in full (past it the furthest from the view centre fade: addLight({ important: true }) keeps one, the renderer names the faded ones once)","breath \u2264 0.03"],["loop","0 (off)","seamless-loop length in seconds: every time-driven period (lights.breathPeriod, shafts.streak.swayPeriod / breathePeriod) snaps to a divisor of it and every drift (fog.mistSpeed, sun.cookie.speed, shafts.streak.speed, shaft noise) stops. Time-driven fields otherwise: breath 4.2 s, sway 24 s, breathe 6.5 s","the clip length (films / GIF loops)"],["lights.spark {k, reach, lit, self, levels, dither, wobble}","{.5, 1.5, .12, .2, 3, .1, .35}","small carried light; weak on the HERO band (its carrier)","levels 3"],["lights.glow {k, reach}","{1, .6}","kind 'glow': own colour, lit scenes too",""],["lights.pool {enabled, k, reach, min, own, normal, levels, dither, wobble}","{true, 2.2, 1.8, .2, true, .55, 0, 0, = lights.wobble}","'plain' lights as pools of light in a dark scene","k 2\u20132.5"],["dark / darkGain","0 / 1","darkness of the play plane + foreground (\xD7 setDarkMap map)","0\u20130.95"],["darkAmbient","0.6","share of the fill that dims with darkness (rest = floor that keeps form)","0.6\u20130.85"],["darkFar / darkFarGain / darkFarRate","= dark / 1 / 3.5","constant darkness behind the play plane, eased per second [bg]",""],["toe","\u2013","[r,g,b] darkest lit tone (soft max) or [r,g,b,K] fading lift","K 5"],["toeAlbedo","\u2013","[gain, refLuma, low]: toe follows albedo (dark keeps form)","[0.3, 0.014, 0]"],["actorLight","\u2013","least light an actor-band pixel (HERO \u2026 ACTOR) receives","open-shade level"],["frame","\u2013","[r,g,b] or {color, z}: EVERY px nearer than z (default .18: NEAR and FORE) outputs this one flat colour \u2014 no light, bloom, dither or detail. A near layer that must show lit detail goes past z (or set z lower)","the palette's darkest ink; z .1\u2013.18"],["areas / areaGlow {color, gain, levels, spread, height}","\u2013 / {[.2,.2,.2], 1, [1,.55,.25], 1, 110}","columns of glow rising from world points, in each layer's own px [bg]",""],["areas[] {x, y, w, h, color, gain, shape, falloff, onMaterial, level}","\u2264 8; color / gain = areaGlow's, column, 1, 0, 1","one SPILL of light onto everything behind the play plane, placed in each layer's own px at the point's home camera (rigid: keep x, y fixed, e.g. a lamp's pivot, never its swinging bob). shape 'column' rises from (x, y); 'pool' is an ellipse w \xD7 h round it. gain multiplies areaGlow.gain; falloff = share kept per background band further back (wall 1, bg1 f, bg2 f\xB2, bg3 f\xB3, sky f\u2074); onMaterial = share that lands \xD7 the layer's albedo (sky px: plain); level 0..1 is held to 8 steps (a lamp that kindles) [bg]","pool w 80\u2013160; falloff 0.6\u20130.8; onMaterial 0.5\u20131"],["areaGlow.wobble","0.25","how far a layer-anchored noise bends the edge of a 'pool' spill (0 = clean ellipses) [bg, rigid]","0.15\u20130.3"],["rim {dir, width, color, gain, emissive, glow, fg}","\u2013 (off); sun.dir, 1, sun.color, 1, 0, 0, true","light from BEHIND on silhouette edges: a play-plane or foreground px whose neighbour toward the light (dir = the way the light TRAVELS, snapped to 8 ways; 1\u20134 px) is a background layer or the sky adds albedo \xD7 color \xD7 gain. emissive / glow: + that share of the neighbour's own emissive light / of the area glow there (light bleeding through). fg false = play plane only. With env.frame the flat band takes the rim too. Receivers are never behind the play plane","gain 0.4\u20131.5, width 1; glow \u2264 1"],["rim {line, solid, bloom}","false, 0.5, false","the rim as ONE UNBROKEN LINE (line: true; also on when solid or bloom is given; off by default: an env with only rim {width, color, gain} gets the plain albedo \xD7 color \xD7 gain rim): the share `solid` of it is the light's own colour whatever the albedo under it (an ink outline or a flat black frame px takes it too; albedo alone leaves a dotted edge), a rim px is never dithered by the grade, and it stops just under bloom.threshold, so gain is free of the bloom (bloom true = let it glow; a blooming rim slides its halo over the planes behind). Without line = albedo \xD7 color \xD7 gain only, dithered: a dotted edge wherever the edge px is dark. fg 'all' = a foreground px takes the rim against the play plane too (rope coils, caps of a fore frame in front of a lit deck), not only against the background. A rim for the planes BEHIND the play plane is baked: paint/rimbake.js bakeRim","solid 0.4\u20130.8; gain 1\u20133"],["fog.layers {bg1, bg2, bg3: {density, amount, color}}","\u2013 (the one fog curve)","a background band's own fog: density = fog.density for that band, or amount = its fog share 0..1 outright; color = one flat fog colour for it (else fog.near \u2192 fog.far). One haze step per plane [bg, rigid]","amount .2 / .45 / .7"],["occlusion {fill, key}","0.6, 0.3","how far a px's baked ao byte (paint/rimbake.js bakeOcclusion: contact and crevice darkening from the forms, on any plane) dims the fill and the key (and lamps). 0, 0 = the ao byte is ignored [rigid: a constant of the layer's own px]","fill 0.4\u20130.8, key 0.2\u20130.4"],["dof {focus, range, strength}","\u2013 (off); the middle of the play band, its half depth + .02, 0.6","depth of field on the play band and foreground ONLY: a px mixes toward the mean of its 3 \xD7 3 neighbours of the same scroll layer by strength \xD7 how far its z lies outside focus \xB1 range (full at 2 \xD7 range). Only out-of-focus px of the same layer are tapped: silhouettes stay crisp; background softness is baked into the layers, never blurred here","strength 0.4\u20130.8"]]);or=(t,e)=>t&&t.loop>0?0:e;rr=Object.freeze({lights:.02,grade:.06})});var zu,Lu,Fu=tn(()=>{ja();zu=`#version 300 es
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
`,Lu=`${Nn}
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
`});var v0,Jr,Pr,vi,k0=tn(()=>{Zn();Fu();v0=13,Jr=v0*4,Pr=1024,vi=class{constructor(e,n,r=1024){this.width=e,this.height=n,this._cap=r,this._buf=new ArrayBuffer(r*Jr),this._f=new Float32Array(this._buf),this._u=new Uint32Array(this._buf),this.count=0,this.lastCount=0,this._cx0=0,this._cy0=0,this._cx1=e,this._cy1=n,this._atlasH=256,this._atlas=new Uint8Array(Pr*this._atlasH),this._entries=new WeakMap,this._shelfX=0,this._shelfY=0,this._shelfH=0,this._dirty=!0,this._warnedFull=!1,this._gl=null,this._prog=null,this._vao=null,this._vbo=null,this._tex=null,this._texH=0,this.target=null}clear(){return this.count=0,this.unclip(),this}_next(){if(this.count===this._cap){let e=this._cap*2,n=new ArrayBuffer(e*Jr);new Uint32Array(n).set(this._u),this._buf=n,this._f=new Float32Array(n),this._u=new Uint32Array(n),this._cap=e}return this.count++*v0}_put(e,n,r,a,i,s,o,l,c){let u=this._next(),f=this._f;f[u]=e,f[u+1]=n,f[u+2]=r,f[u+3]=a,f[u+4]=i,f[u+5]=s,f[u+6]=o,f[u+7]=0,f[u+8]=this._cx0,f[u+9]=this._cy0,f[u+10]=this._cx1,f[u+11]=this._cy1;let m=c<=0?0:c>=1?255:c*255+.5|0;this._u[u+12]=(l>>16&255|l&65280|(l&255)<<16|m<<24)>>>0}rect(e,n,r,a,i,s=1){r<0&&(e+=r,r=-r),a<0&&(n+=a,a=-a);let o=Math.round(e),l=Math.round(n),c=Math.round(e+r),u=Math.round(n+a);return c>o&&u>l&&s>0&&this._put(o,l,c-o,u-l,0,0,0,i,s),this}px(e,n,r,a=1){return a>0&&this._put(Math.round(e),Math.round(n),1,1,0,0,0,r,a),this}bitmap(e,n,r,a,i,s,o=1,l=1){if(!e||o<=0||n<=0||r<=0)return this;let c=this._entries.get(e);if((!c||c.w!==n||c.h!==r)&&(c=this._add(e,n,r),!c))return this;let u=l<1?1:Math.round(l);return this._put(Math.round(a),Math.round(i),n*u,r*u,c.x,c.y,u,s,o),this}clip(e,n,r,a){return this._cx0=Math.round(e),this._cy0=Math.round(n),this._cx1=Math.round(e+r),this._cy1=Math.round(n+a),this}unclip(){return this._cx0=0,this._cy0=0,this._cx1=this.width,this._cy1=this.height,this}invalidate(e){let n=this._entries.get(e);return n&&this._copy(e,n),this}_add(e,n,r){if(n>Pr||e.length<n*r)return console.warn("[ui] bitmap too large or shorter than w*h \u2014 skipped"),null;for(this._shelfX+n>Pr&&(this._shelfY+=this._shelfH,this._shelfX=0,this._shelfH=0);this._shelfY+r>this._atlasH;){if(this._atlasH>=4096)return this._warnedFull||(this._warnedFull=!0,console.warn("[ui] bitmap atlas is full")),null;let i=new Uint8Array(Pr*this._atlasH*2);i.set(this._atlas),this._atlas=i,this._atlasH*=2,this._dirty=!0}let a={x:this._shelfX,y:this._shelfY,w:n,h:r};return this._shelfX+=n,r>this._shelfH&&(this._shelfH=r),this._entries.set(e,a),this._copy(e,a),a}_copy(e,n){let r=this._atlas;for(let i=0;i<n.h;i++){let s=(n.y+i)*Pr+n.x;for(let o=0;o<n.w;o++)r[s+o]=e[i*n.w+o]?255:0}let a=this._gl;a&&this._tex&&!this._dirty&&(a.bindTexture(a.TEXTURE_2D,this._tex),a.pixelStorei(a.UNPACK_ROW_LENGTH,Pr),a.pixelStorei(a.UNPACK_SKIP_PIXELS,n.x),a.pixelStorei(a.UNPACK_SKIP_ROWS,n.y),a.texSubImage2D(a.TEXTURE_2D,0,n.x,n.y,n.w,n.h,a.RED,a.UNSIGNED_BYTE,r),a.pixelStorei(a.UNPACK_ROW_LENGTH,0),a.pixelStorei(a.UNPACK_SKIP_PIXELS,0),a.pixelStorei(a.UNPACK_SKIP_ROWS,0),a.bindTexture(a.TEXTURE_2D,null))}init(e){this._gl=e,this.target=ke(e,{width:this.width,height:this.height,attachments:[{filter:e.LINEAR}]});let n=this._prog=Pe(e,zu,Lu,"ui");e.useProgram(n.program),e.uniform1i(n.loc.u_atlas,0),e.uniform2f(n.loc.u_viewSize,this.width,this.height),this._vao=e.createVertexArray(),this._vbo=e.createBuffer(),e.bindVertexArray(this._vao),e.bindBuffer(e.ARRAY_BUFFER,this._vbo),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,4,e.FLOAT,!1,Jr,0),e.vertexAttribDivisor(0,1),e.enableVertexAttribArray(1),e.vertexAttribPointer(1,4,e.FLOAT,!1,Jr,16),e.vertexAttribDivisor(1,1),e.enableVertexAttribArray(2),e.vertexAttribPointer(2,4,e.FLOAT,!1,Jr,32),e.vertexAttribDivisor(2,1),e.enableVertexAttribArray(3),e.vertexAttribPointer(3,4,e.UNSIGNED_BYTE,!0,Jr,48),e.vertexAttribDivisor(3,1),e.bindVertexArray(null),e.bindBuffer(e.ARRAY_BUFFER,null),this._tex=null,this._texH=0,this._dirty=!0}_uploadAtlas(){let e=this._gl;this._tex&&this._texH!==this._atlasH&&(e.deleteTexture(this._tex),this._tex=null),this._tex?(e.bindTexture(e.TEXTURE_2D,this._tex),e.texSubImage2D(e.TEXTURE_2D,0,0,0,Pr,this._atlasH,e.RED,e.UNSIGNED_BYTE,this._atlas)):(this._tex=an(e,{width:Pr,height:this._atlasH,internalFormat:e.R8,format:e.RED,data:this._atlas}),this._texH=this._atlasH),this._dirty=!1}flush(){let e=this._gl,n=this._prog,r=this.target,a=this.count;return this.lastCount=a,!e||!n||!r||(r.bind(),e.disable(e.BLEND),e.clearColor(0,0,0,0),e.clear(e.COLOR_BUFFER_BIT),a===0)?0:(this._dirty&&this._uploadAtlas(),e.enable(e.BLEND),e.blendFunc(e.ONE,e.ONE_MINUS_SRC_ALPHA),e.useProgram(n.program),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,this._tex),e.bindVertexArray(this._vao),e.bindBuffer(e.ARRAY_BUFFER,this._vbo),e.bufferData(e.ARRAY_BUFFER,this._cap*Jr,e.STREAM_DRAW),e.bufferSubData(e.ARRAY_BUFFER,0,this._u,0,a*v0),e.drawArraysInstanced(e.TRIANGLE_STRIP,0,4,a),e.bindVertexArray(null),e.disable(e.BLEND),a)}dispose(){let e=this._gl;e&&(this.target&&this.target.dispose(),this._prog&&e.deleteProgram(this._prog.program),this._vao&&e.deleteVertexArray(this._vao),this._vbo&&e.deleteBuffer(this._vbo),this._tex&&e.deleteTexture(this._tex),this.target=null,this._prog=null,this._vao=null,this._vbo=null,this._tex=null,this._gl=null)}}});function Ru(t,e,n){let r=Pe(t,Ze,um,"present"),a=r.loc;t.useProgram(r.program),t.uniform1i(a.u_final,0),t.uniform1i(a.u_ui,1),t.uniform2f(a.u_bufSize,n.width,n.height),t.uniform2f(a.u_viewSize,e.width,e.height);let i=an(t,{width:1,height:1,data:new Uint8Array([0,0,0,0])}),s=new Float32Array(Ge*2),o=new Float32Array(Ge*2),l=new Float32Array(4),c=new Float32Array(2),u=new Float32Array([0,0,1]),f={scale:1,x:0,y:0,w:e.width,h:e.height,canvasW:0,canvasH:0,integer:!0};function m(p,x,_,w,g,v,h,d,M,y){t.disable(t.BLEND),t.useProgram(r.program),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,p),t.activeTexture(t.TEXTURE1),t.bindTexture(t.TEXTURE_2D,x||i),l[0]=g,l[1]=v,l[2]=h,l[3]=d,t.uniform4fv(a.u_view,l),t.uniform2fv(a.u_frac,w),c[0]=M,c[1]=y,t.uniform2fv(a.u_shake,c),t.uniform3fv(a.u_zoom,u),t.uniform1i(a.u_clsCount,_.count),t.uniform1i(a.u_clsWorld,_.world),t.bindVertexArray(null),t.drawArrays(t.TRIANGLES,0,3)}return{layout:f,zoom:u,setZoom(p,x=e.width/2,_=e.height/2){let w=Math.min(8,Math.max(1,Math.round(+p||1))),g=e.width/w,v=e.height/w;u[2]=w,u[0]=w>1?Math.min(Math.floor(e.width-g),Math.max(0,Math.round(x-g/2))):0,u[1]=w>1?Math.min(Math.floor(e.height-v),Math.max(0,Math.round(_-v/2))):0},render(p,x,_,w,g,v,h,d,M){let y=v>0?v:Math.floor(Math.min(w/e.width,g/e.height));y<1&&(y=Math.min(w/e.width,g/e.height));let T=Number.isInteger(y),I=Math.round(e.width*y),b=Math.round(e.height*y),G=Math.floor((w-I)/2),j=Math.floor((g-b)/2);f.scale=y,f.x=G,f.y=j,f.w=I,f.h=b,f.canvasW=w,f.canvasH=g,f.integer=T;let X=y*u[2];for(let O=0;O<_.count*2;O++){let S=d?_.frac[O]:0;s[O]=T?Math.round(S*X)/X:S}t.bindFramebuffer(t.FRAMEBUFFER,null),t.viewport(0,0,w,g),t.disable(t.SCISSOR_TEST),t.clearBufferfv(t.COLOR,0,h),t.enable(t.SCISSOR_TEST),t.scissor(Math.max(0,G),Math.max(0,g-j-b),I,b);let C=M?M[0]:0,Q=M?M[1]:0;T&&(C=Math.round(C*y)/y,Q=Math.round(Q*y)/y),m(p,x,_,s,G,j,y,g,C,Q),t.disable(t.SCISSOR_TEST)},compose(p,x,_,w){w.bind(),m(p,x,_,o,0,0,1,0,0,0)},dispose(){t.deleteProgram(r.program),t.deleteTexture(i)}}}var um,Iu=tn(()=>{Zn();ja();Qr();um=`${Nn}
#define MAX_CLS ${Ge}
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
`});var Ga,A0,Ur,Wa=tn(()=>{fn();pr();pr();Ga=176,A0=192,Ur=class{constructor(e,n){this.w=e|0,this.h=n|0,this.albedo=new Uint8Array(this.w*this.h*4),this.aux=new Uint8Array(this.w*this.h*4),this.zb=hn(On.SURFACE),this.occ=0,this.emis=0,this.nx=128,this.ny=128,this.ztest=!0,this.mat=null,this.matId=0,this.ao=0,this.rejected=0,this.view=null}brush(e){return e.z!==void 0&&(this.zb=e.z>=xr?255:hn(e.z)),e.occ!==void 0&&(this.occ=e.occ&255),e.emis!==void 0&&(this.emis=e.emis&255),e.nx!==void 0&&(this.nx=Math.round(e.nx*127+128)),e.ny!==void 0&&(this.ny=Math.round(e.ny*127+128)),e.ztest!==void 0&&(this.ztest=e.ztest),e.mat!==void 0&&(this.matId=Zr(e.mat)),e.ao!==void 0&&(this.ao=e.ao<0?0:e.ao>255?255:e.ao|0),(this.matId!==0||this.ao!==0)&&!this.mat&&(this.mat=new Uint8Array(this.w*this.h*2)),this}needMat(){return this.mat||(this.mat=new Uint8Array(this.w*this.h*2))}inside(e,n){return e>=0&&n>=0&&e<this.w&&n<this.h}has(e,n){return e>=0&&n>=0&&e<this.w&&n<this.h&&this.aux[(n*this.w+e)*4]!==0}zAt(e,n){return e>=0&&n>=0&&e<this.w&&n<this.h?this.aux[(n*this.w+e)*4]:0}colorAt(e,n){if(!this.inside(e,n))return 0;let r=(n*this.w+e)*4;return this.albedo[r]<<16|this.albedo[r+1]<<8|this.albedo[r+2]}isEdge(e,n,r,a){return this.has(e,n)&&!this.has(e+r,n+a)}matAt(e,n){return this.mat&&e>=0&&n>=0&&e<this.w&&n<this.h?this.mat[(n*this.w+e)*2]:0}aoAt(e,n){return this.mat&&e>=0&&n>=0&&e<this.w&&n<this.h?this.mat[(n*this.w+e)*2+1]:0}clearAbove(e,n,r=8){let a=0;for(;a<r&&!this.has(e,n-1-a);)a++;return a}put(e,n,r){if(e|=0,n|=0,e<0||n<0||e>=this.w||n>=this.h)return;let a=(n*this.w+e)*4,i=this.aux[a];if(this.ztest&&i!==0&&i<this.zb){this.rejected++;return}let s=this.albedo,o=this.aux;s[a]=r>>16&255,s[a+1]=r>>8&255,s[a+2]=r&255,s[a+3]=this.occ,o[a]=this.zb,o[a+1]=this.emis,o[a+2]=this.nx,o[a+3]=this.ny;let l=this.mat;l!==null&&(l[a>>1]=this.matId,l[(a>>1)+1]=this.ao)}tint(e,n,r){if(!this.has(e,n))return;let a=(n*this.w+e)*4;this.albedo[a]=r>>16&255,this.albedo[a+1]=r>>8&255,this.albedo[a+2]=r&255}setEmis(e,n,r){this.has(e,n)&&(this.aux[(n*this.w+e)*4+1]=r&255)}setNormal(e,n,r,a){if(!this.has(e,n))return;let i=(n*this.w+e)*4;this.aux[i+2]=Math.round(r*127+128),this.aux[i+3]=Math.round(a*127+128)}setMat(e,n,r){if(!this.has(e,n))return;let a=Zr(r);a===0&&!this.mat||(this.needMat()[(n*this.w+e)*2]=a)}setAo(e,n,r,a=!1){if(!this.has(e,n))return;let i=r<0?0:r>255?255:r|0;if(i===0&&!this.mat)return;let s=this.needMat(),o=(n*this.w+e)*2+1;s[o]=a&&s[o]>i?s[o]:i}erase(e,n){if(!this.inside(e,n))return;let r=(n*this.w+e)*4;this.albedo[r]=this.albedo[r+1]=this.albedo[r+2]=this.albedo[r+3]=0,this.aux[r]=this.aux[r+1]=0,this.aux[r+2]=this.aux[r+3]=128,this.mat&&(this.mat[r>>1]=0,this.mat[(r>>1)+1]=0)}clear(){return this.albedo.fill(0),this.aux.fill(0),this.mat&&this.mat.fill(0),this}rect(e,n,r,a,i){e|=0,n|=0,r|=0,a|=0;let s=Math.max(0,e),o=Math.max(0,n),l=Math.min(this.w,e+r),c=Math.min(this.h,n+a);for(let u=o;u<c;u++)for(let f=s;f<l;f++)this.put(f,u,i);return this}hline(e,n,r,a){if(n<e){let i=e;e=n,n=i}for(let i=e|0;i<=(n|0);i++)this.put(i,r,a);return this}vline(e,n,r,a){if(r<n){let i=n;n=r,r=i}for(let i=n|0;i<=(r|0);i++)this.put(e,i,a);return this}line(e,n,r,a,i,s=1){if(!(s>=0&&s<=1024))throw new RangeError(`PixelBuf.line(x0, y0, x1, y1, color, width): width ${s} is not a px width (r.batch.line takes width, color; PixelBuf.line takes color, width)`);if(!Number.isFinite(e+n+r+a))throw new RangeError(`PixelBuf.line: endpoint not a finite number (${e}, ${n}) \u2192 (${r}, ${a})`);if(s>1.5)return this.capsule(e,n,r,a,s/2,s/2,i);e=Math.round(e),n=Math.round(n),r=Math.round(r),a=Math.round(a);let o=Math.abs(r-e),l=-Math.abs(a-n),c=e<r?1:-1,u=n<a?1:-1,f=o+l;for(;this.put(e,n,i),!(e===r&&n===a);){let m=2*f;m>=l&&(f+=l,e+=c),m<=o&&(f+=o,n+=u)}return this}disc(e,n,r,a){return this.ellipse(e,n,r,r,a)}ellipse(e,n,r,a,i){if(r<=0||a<=0)return this;if(!(r<=4096&&a<=4096))throw new RangeError(`PixelBuf.ellipse: radius ${Math.max(r,a)} (a colour passed as a size?)`);let s=Math.max(0,Math.floor(e-r)),o=Math.min(this.w-1,Math.ceil(e+r)),l=Math.max(0,Math.floor(n-a)),c=Math.min(this.h-1,Math.ceil(n+a));for(let u=l;u<=c;u++)for(let f=s;f<=o;f++){let m=(f+.5-e)/r,p=(u+.5-n)/a;m*m+p*p<=1&&this.put(f,u,i)}return this}ellipseRot(e,n,r,a,i,s){if(r<=0||a<=0)return this;let o=Math.cos(i),l=Math.sin(i);if(!(r<=4096&&a<=4096))throw new RangeError(`PixelBuf.ellipseRot: radius ${Math.max(r,a)} (a colour passed as a size?)`);let c=Math.sqrt(r*r*o*o+a*a*l*l),u=Math.sqrt(r*r*l*l+a*a*o*o),f=Math.max(0,Math.floor(n-u)),m=Math.min(this.h-1,Math.ceil(n+u)),p=Math.max(0,Math.floor(e-c)),x=Math.min(this.w-1,Math.ceil(e+c));for(let _=f;_<=m;_++)for(let w=p;w<=x;w++){let g=w+.5-e,v=_+.5-n,h=(g*o+v*l)/r,d=(-g*l+v*o)/a;h*h+d*d<=1&&this.put(w,_,s)}return this}paintRotated(e,n,r,a,i,s){let o=Math.cos(r),l=Math.sin(r),c=Math.abs(a*o)+Math.abs(i*l),u=Math.abs(a*l)+Math.abs(i*o),f=Math.max(0,Math.floor(e-c)),m=Math.min(this.w-1,Math.ceil(e+c)),p=Math.max(0,Math.floor(n-u)),x=Math.min(this.h-1,Math.ceil(n+u));for(let _=p;_<=x;_++)for(let w=f;w<=m;w++){let g=w+.5-e,v=_+.5-n,h=g*o+v*l,d=-g*l+v*o;if(h<-a||h>a||d<-i||d>i)continue;let M=s(h,d,w,_);M>=0&&this.put(w,_,M)}return this}capsule(e,n,r,a,i,s,o){let l=Math.max(i,s);if(!(l<=4096))throw new RangeError(`PixelBuf.capsule: radius ${l} (a colour passed as a size?)`);let c=Math.max(0,Math.floor(Math.min(e,r)-l)),u=Math.min(this.w-1,Math.ceil(Math.max(e,r)+l)),f=Math.max(0,Math.floor(Math.min(n,a)-l)),m=Math.min(this.h-1,Math.ceil(Math.max(n,a)+l)),p=r-e,x=a-n,_=p*p+x*x||1e-6;for(let w=f;w<=m;w++)for(let g=c;g<=u;g++){let v=g+.5-e,h=w+.5-n,d=(v*p+h*x)/_;d=d<0?0:d>1?1:d;let M=v-p*d,y=h-x*d,T=i+(s-i)*d;M*M+y*y<=T*T&&this.put(g,w,o)}return this}poly(e,n){let r=e.length;if(r<3)return this;let a=1/0,i=-1/0;for(let c of e)c[1]<a&&(a=c[1]),c[1]>i&&(i=c[1]);let s=Math.max(0,Math.floor(a)),o=Math.min(this.h-1,Math.ceil(i)),l=[];for(let c=s;c<=o;c++){let u=c+.5;l.length=0;for(let f=0,m=r-1;f<r;m=f++){let p=e[f][1],x=e[m][1];(p<=u&&x>u||x<=u&&p>u)&&l.push(e[f][0]+(u-p)/(x-p)*(e[m][0]-e[f][0]))}l.sort((f,m)=>f-m);for(let f=0;f+1<l.length;f+=2){let m=Math.ceil(l[f]-.5),p=Math.floor(l[f+1]-.5);for(let x=m;x<=p;x++)this.put(x,c,n)}}return this}tri(e,n,r,a,i,s,o){return this.poly([[e,n],[r,a],[i,s]],o)}strip(e,n,r){let a=e.length;for(let i=0;i+1<a;i++){let s=i/(a-1),o=(i+1)/(a-1),l=typeof n=="function"?n(s):n,c=typeof n=="function"?n(o):n,u=typeof r=="function"?r(s,e[i][0],e[i][1]):r;l<=1.5&&c<=1.5?this.line(e[i][0],e[i][1],e[i+1][0],e[i+1][1],u,1):this.capsule(e[i][0],e[i][1],e[i+1][0],e[i+1][1],l/2,c/2,u)}return this}paintRect(e,n,r,a,i){let s=Math.max(0,e|0),o=Math.max(0,n|0),l=Math.min(this.w,e+r|0),c=Math.min(this.h,n+a|0);for(let u=o;u<c;u++)for(let f=s;f<l;f++){let m=i(f,u);m>=0&&this.put(f,u,m)}return this}recolorRect(e,n,r,a,i){let s=Math.max(0,e|0),o=Math.max(0,n|0),l=Math.min(this.w,e+r|0),c=Math.min(this.h,n+a|0),u=this.albedo,f=this.aux,m=this.w;for(let p=o;p<c;p++)for(let x=s;x<l;x++){let _=(p*m+x)*4;if(f[_]===0)continue;let w=i(x,p,u[_]<<16|u[_+1]<<8|u[_+2]);w>=0&&(u[_]=w>>16&255,u[_+1]=w>>8&255,u[_+2]=w&255)}return this}computeNormals(e,n,r,a,i=2,s=10){let o=Math.max(0,e|0),l=Math.max(0,n|0),c=Math.min(this.w,e+r|0),u=Math.min(this.h,n+a|0),f=this.aux,m=this.w,p=this.h;for(let x=l;x<u;x++)for(let _=o;_<c;_++){let w=(x*m+_)*4,g=f[w];if(g===0)continue;let v=0,h=0;for(let M=-i;M<=i;M++)for(let y=-i;y<=i;y++){if(y===0&&M===0)continue;let T=_+y,I=x+M,b=!0;if(T>=0&&I>=0&&T<m&&I<p){let G=f[(I*m+T)*4];b=G===0||G>g+s}if(b){let G=1/Math.hypot(y,M);v+=y*G*G,h+=M*G*G}}let d=Math.hypot(v,h);if(d>1e-4){let M=Math.min(1,d/i)/d;f[w+2]=Math.round(v*M*127+128),f[w+3]=Math.round(h*M*127+128)}}return this}blit(e,n,r,a={}){let i=!!a.flipX,s=a.zShift|0,o=e.mat,l=o?this.needMat():this.mat;for(let c=0;c<e.h;c++){let u=c+r;if(!(u<0||u>=this.h))for(let f=0;f<e.w;f++){let m=(i?e.w-1-f:f)+n;if(m<0||m>=this.w)continue;let p=(c*e.w+f)*4,x=e.aux[p];if(x===0)continue;let _=Math.max(1,Math.min(255,x+s)),w=(u*this.w+m)*4,g=this.aux[w];g!==0&&g<_||(this.albedo[w]=e.albedo[p],this.albedo[w+1]=e.albedo[p+1],this.albedo[w+2]=e.albedo[p+2],this.albedo[w+3]=e.albedo[p+3],this.aux[w]=_,this.aux[w+1]=e.aux[p+1],this.aux[w+2]=i?256-e.aux[p+2]:e.aux[p+2],this.aux[w+3]=e.aux[p+3],l&&(l[w>>1]=o?o[p>>1]:0,l[(w>>1)+1]=o?o[(p>>1)+1]:0))}}return this}toLayer(e,n,r=[1,1],a=0,i=0){let s={name:e,z:n,parallax:r,x:a,y:i,width:this.w,height:this.h,albedo:this.albedo,aux:this.aux};return this.mat&&(s.mat=this.mat),s}}});function Du(t,e,n,r,a,i,s,o,l,c){if(r=Math.max(0,r|0),a=Math.max(0,a|0),i=Math.min(e,i|0),s=Math.min(n,s|0),i<=r||s<=a)return 0;let u=Ga-24,f=Ga+24,m=0;for(let p=a;p<s;p++)for(let x=r,_=(p*e+r)*2+1;x<i;x++,_+=2)t[_]<128&&(t[_]=0);for(let p=0;p<2;p++){let x=p===0,_=x?a:r,w=x?s:i,g=Math.max(0,(x?r:a)-o-1),v=Math.min(x?e:n,(x?i:s)+o+1),h=x?r:a,d=x?i:s,M=x?2:2*e;for(let y=_;y<w;y++){let T=-1,I=0;for(let b=g,G=x?(y*e+g)*2:(g*e+y)*2;b<v;b++,G+=M){let j=t[G+1];if(j<128)continue;let X=t[G],C=j>=u&&j<=f&&X>=l&&X<=c;if(C&&T>=0&&b-T>1&&b-T-1<=o)for(let Q=Math.max(T+1,h),O=G-(b-Q)*M;Q<b&&Q<d;Q++,O+=M){let S=t[O];t[O+1]!==Ai&&Math.abs(S-X)<=Nu&&Math.abs(S-I)<=Nu&&(t[O+1]=Ai,m++)}C?(T=b,I=X):T=-1}}}return m}function Uu(t){let e=Math.min(1,Math.max(0,t))*10,n=Math.min(9,Math.floor(e));return S0[n]+(S0[n+1]-S0[n])*(e-n)}function L0(t,e,n){let r=Ve(n.viewWidth||n.width-2,n.viewHeight||n.height-2),a=n.depth||dn,i=ym(a),s=Cs(a),o=Cu(r),l=mm(r),c=Math.ceil((a.playMin-.004)*255),u=Math.floor((a.playMax+.02)*255),f=a.bgStart-.02,m=a.bgStart+.01,p=[a.Z.WALL+.015,a.bgStart],x=ke(t,{width:n.width,height:n.height,attachments:[{filter:t.NEAREST}]}),_=ke(t,{width:n.width,height:n.height,attachments:[{internalFormat:t.RG8,format:t.RG,type:t.UNSIGNED_BYTE,filter:t.NEAREST}]}),w=Pe(t,Ze,wm(i,o),"sun.dilate"),g=Pe(t,Ze,Mm(i,o),"sun.mapDilate"),v={},h="high",d={internalFormat:t.RG8,format:t.RG,type:t.UNSIGNED_BYTE,filter:t.NEAREST},M=Math.min(e&&e.maxTextureSize||4096,8192),y=null,T=null,I=0,b=0,G=0,j=0,X=!1,C=NaN,Q=NaN,O=16,S=new Int32Array(O*4),q=0,H=new Int32Array([0,0,-1,-1]),k=an(t,{width:1,height:1,data:new Uint8Array([0,0]),...d}),A={u_gAlbedo:{tex:null,unit:0},u_gAux:{tex:null,unit:1},u_mapOcc:{tex:k,unit:2},u_mapRect:H,u_toLight:new Float32Array(2)},z={u_map:{tex:null,unit:0},u_toLight:A.u_toLight},P={u_gAux:{tex:null,unit:0},u_occ:{tex:_.tex[0],unit:1},u_map:{tex:k,unit:2},u_mapOcc:{tex:k,unit:3},u_mapRect:H,u_camera:new Float32Array(2),u_toLight:A.u_toLight,u_shadow:new Float32Array(4),u_range:new Float32Array(4),u_strength:1,u_clampZ:a.Z.HERO,u_cookie:new Float32Array(4),u_drift:new Float32Array(4),u_cast:new Float32Array(4),u_soak:new Float32Array(2),u_castFar:new Float32Array(3),u_castTop:192,u_form:new Float32Array(2),u_formRun:Ou,u_actor:1e4,u_cloud:new Float32Array(4),u_clsScroll:new Int32Array(Ge*2),u_clsPar:new Float32Array(Ge*2).fill(1),u_clsZ:new Float32Array(Ge).fill(-10),u_clsWorld:0,u_clsSky:-1,u_clsCount:1},Y=new Float32Array(Ge).fill(-10),Z=new Float32Array(Ge*2).fill(1),W=new Int32Array(Ge*2),at=L=>{let R=L in T0?L:"high";return v[R]||(v[R]=Pe(t,Ze,gm(T0[R],R==="low"?1:2,a,o),"sun."+R))};return at(h),{render(L){let R=L.env||{},$=R.sun||{},K=$.cookie||{},ft=$.cast||bm;if(t.disable(t.BLEND),t.disable(t.DEPTH_TEST),t.disable(t.SCISSOR_TEST),t.disable(t.CULL_FACE),t.disable(t.STENCIL_TEST),t.colorMask(!0,!0,!0,!0),$.enabled===!1||!L.gAux)return x.bind(),t.clearColor(1,1,1,1),t.clear(t.COLOR_BUFFER_BIT),t.bindFramebuffer(t.FRAMEBUFFER,null),x.tex[0];let bt=$.dir||km,Nt=+bt[0]||0,Dt=+bt[1]||0,Ut=Math.hypot(Nt,Dt);Ut<1e-6?(Nt=0,Dt=1):(Nt/=Ut,Dt/=Ut),P.u_toLight[0]=-Nt,P.u_toLight[1]=-Dt;let Lt=L.camera;P.u_camera[0]=Lt?Math.floor(Lt.x):0,P.u_camera[1]=Lt?Math.floor(Lt.y):0;let lt=Je($.shadowLength,90*r),Ct=$.farFade||p;P.u_shadow[0]=lt,P.u_shadow[1]=Je($.bias,.012),P.u_shadow[2]=Je($.slack,.75),P.u_shadow[3]=Math.max(0,Je($.softness,.5)),P.u_range[0]=Je($.maxDist,48*r),P.u_range[1]=Je($.casterMin,.24),P.u_range[2]=Math.min(Je(Ct[0],p[0]),f),P.u_range[3]=Math.min(Math.max(Je(Ct[1],p[1]),P.u_range[2]+.001),m),P.u_clampZ=Je($.casterClamp,a.Z.HERO),P.u_strength=lt>0?Math.min(1,Math.max(0,Je($.shadowStrength,1))):0;let ht=ft.enabled!==!1&&!!L.gAlbedo,Pt=ft.soak||_m;P.u_cast[0]=ht?Math.min(Pu*o,Math.max(0,Je(ft.dist,160*r))):0,P.u_cast[1]=Math.min(1,Math.max(0,Je(ft.floor,.2))),P.u_cast[2]=Math.max(0,Je(ft.spread,.06)),P.u_cast[3]=Math.min(1,Math.max(0,Je(K.far,0))),P.u_soak[0]=Math.max(0,Je(Pt[0],2.5)),P.u_soak[1]=Math.max(P.u_soak[0],Je(Pt[1],6));let Ot=ft.near||vm;P.u_castFar[0]=Math.min(1,Math.max(P.u_cast[1],Je(ft.floorFar,.55))),P.u_castFar[1]=Math.max(0,Je(Ot[0],40*r)),P.u_castFar[2]=Math.max(P.u_castFar[1],Je(Ot[1],88*r)),P.u_castTop=Math.max(0,Math.min(P.u_cast[0],Je(ft.topDist,P.u_cast[0]))),P.u_form[0]=Math.max(0,Math.min(P.u_cast[0],Je(ft.casterDist,48*r))),P.u_form[1]=ft.self===!1?1:0,P.u_formRun=Math.max(0,Je(ft.casterThrow,typeof ft.casterDist=="number"?0:Ou)),P.u_actor=Math.max(0,Je(ft.actorDist,1e4));let V=Math.max(4,Je(K.scale,140*r)),ct=Math.min(.98,Math.max(.02,Je(K.coverage,.55))),rt=Je(K.fps,12),Mt=+L.time||0,F=rt>0?Math.floor(Mt*rt)/rt:Mt,et=K.wind||Am,ot=Math.hypot(et[0],et[1])||1,tt=or(R,Je(K.speed,0))*F/V;P.u_cookie[0]=1/V,P.u_cookie[1]=Math.min(1,Math.max(0,Je(K.contrast,0))),P.u_cookie[2]=.5+(.5-ct)*.55,P.u_cookie[3]=.004+.03*Math.max(0,Je(K.softness,.5)),P.u_drift[0]=-(et[0]/ot)*tt,P.u_drift[1]=-(et[1]/ot)*tt,P.u_drift[2]=et[1]/ot*tt*.6+11.3,P.u_drift[3]=-(et[0]/ot)*tt*.45+4.7;let nt=K.kind==="cloud";if(P.u_cloud[0]=nt?1:0,nt){let Gt=or(R,Je(K.speed,0))*Mt;P.u_cookie[2]=Uu(ct),P.u_cloud[1]=Math.min(8,Math.max(.25,Je(K.aspect,1.5))),P.u_cloud[2]=Math.min(8,Math.max(.25,Je(K.farAspect,3))),P.u_cloud[3]=.03*Math.max(0,Je(K.softness,.5)),P.u_drift[0]=et[0]/ot*Gt,P.u_drift[1]=et[1]/ot*Gt;let st=L.cls;st?(P.u_clsScroll=st.scroll,P.u_clsPar=st.par,P.u_clsZ=st.z,P.u_clsWorld=st.world,P.u_clsSky=st.sky,P.u_clsCount=st.count):(W[0]=P.u_camera[0]-1,W[1]=P.u_camera[1]-1,P.u_clsScroll=W,P.u_clsPar=Z,P.u_clsZ=Y,P.u_clsWorld=0,P.u_clsSky=-1,P.u_clsCount=1)}let ut=!!y&&!!T;if(ut&&T&&(X||C!==P.u_toLight[0]||Q!==P.u_toLight[1]))X=!1,q=0,C=P.u_toLight[0],Q=P.u_toLight[1],z.u_map.tex=y,T.bind(),g.use(),g.set(z),Xe(t);else if(ut&&T&&q>0){z.u_map.tex=y,T.bind(),g.use(),g.set(z),t.enable(t.SCISSOR_TEST);for(let Gt=0;Gt<q;Gt++){let st=Math.max(0,S[Gt*4]-o),Xt=Math.max(0,S[Gt*4+1]-o),N=Math.min(I,S[Gt*4]+S[Gt*4+2]+o),B=Math.min(b,S[Gt*4+1]+S[Gt*4+3]+o);N<=st||B<=Xt||(t.scissor(st,Xt,N-st,B-Xt),Xe(t))}t.disable(t.SCISSOR_TEST),q=0}H[0]=P.u_camera[0]-1-G,H[1]=P.u_camera[1]-1-j,H[2]=ut?I-1:-1,H[3]=ut?b-1:-1;let pt=ut&&T?T.tex[0]:k;P.u_cast[0]>.5&&(A.u_gAlbedo.tex=L.gAlbedo,A.u_gAux.tex=L.gAux,A.u_mapOcc.tex=pt,_.bind(),w.use(),w.set(A),Xe(t)),P.u_gAux.tex=L.gAux,P.u_map.tex=ut?y:k,P.u_mapOcc.tex=pt,x.bind();let _t=at(L.quality||h);return _t.use(),_t.set(P),Xe(t),t.activeTexture(t.TEXTURE3),t.bindTexture(t.TEXTURE_2D,null),t.activeTexture(t.TEXTURE2),t.bindTexture(t.TEXTURE_2D,null),t.activeTexture(t.TEXTURE1),t.bindTexture(t.TEXTURE_2D,null),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,null),t.bindFramebuffer(t.FRAMEBUFFER,null),x.tex[0]},setCasterMap(L,R=0,$=0,K=0,ft=0){return!L||!(R>0&&$>0)||R>M||$>M||L.length<R*$*2?(y&&t.deleteTexture(y),T&&T.dispose(),y=null,T=null,I=b=0,!1):(Du(L,R,$,0,0,R,$,l,c,u),t.pixelStorei(t.UNPACK_ALIGNMENT,1),!y||!T||R!==I||$!==b?(y&&t.deleteTexture(y),T&&T.dispose(),y=an(t,{width:R,height:$,data:L,...d}),T=ke(t,{width:R,height:$,attachments:[d]}),I=R,b=$):(t.bindTexture(t.TEXTURE_2D,y),t.texSubImage2D(t.TEXTURE_2D,0,0,0,R,$,t.RG,t.UNSIGNED_BYTE,L)),t.pixelStorei(t.UNPACK_ALIGNMENT,4),t.bindTexture(t.TEXTURE_2D,null),t.bindFramebuffer(t.FRAMEBUFFER,null),G=K|0,j=ft|0,X=!0,!0)},updateCasterMap(L,R,$,K,ft,bt){if(!y||!T||R!==I||!L||L.length<I*b*2)return!1;if(Math.min(I,($|0)+(ft|0))<=Math.max(0,$|0)||Math.min(b,(K|0)+(bt|0))<=Math.max(0,K|0))return!0;let Nt=Math.max(0,($|0)-l),Dt=Math.max(0,(K|0)-l),Ut=Math.min(I,($|0)+(ft|0)+l),Lt=Math.min(b,(K|0)+(bt|0)+l);return Du(L,I,b,Nt,Dt,Ut,Lt,l,c,u),t.bindTexture(t.TEXTURE_2D,y),t.pixelStorei(t.UNPACK_ALIGNMENT,1),t.pixelStorei(t.UNPACK_ROW_LENGTH,I),t.pixelStorei(t.UNPACK_SKIP_PIXELS,Nt),t.pixelStorei(t.UNPACK_SKIP_ROWS,Dt),t.texSubImage2D(t.TEXTURE_2D,0,Nt,Dt,Ut-Nt,Lt-Dt,t.RG,t.UNSIGNED_BYTE,L),t.pixelStorei(t.UNPACK_ROW_LENGTH,0),t.pixelStorei(t.UNPACK_SKIP_PIXELS,0),t.pixelStorei(t.UNPACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_ALIGNMENT,4),t.bindTexture(t.TEXTURE_2D,null),q>=O?X=!0:(S[q*4]=Nt,S[q*4+1]=Dt,S[q*4+2]=Ut-Nt,S[q*4+3]=Lt-Dt,q++),!0},objZByte:s,get hasCasterMap(){return!!y},setQuality(L){h=L in T0?L:"high",at(h)},get occluderTexture(){return _.tex[0]},dispose(){x.dispose(),_.dispose(),y&&t.deleteTexture(y),T&&T.dispose(),t.deleteTexture(k),t.deleteProgram(w.program),t.deleteProgram(g.program);for(let L in v)t.deleteProgram(v[L].program)}}}var T0,Cu,Pu,ki,Ou,Cs,hm,pa,dm,z0,Ai,Nu,mm,pm,S0,E0,xm,ym,Mm,wm,gm,bm,_m,vm,km,Am,Je,F0=tn(()=>{Zn();fn();Cr();me();Wa();ja();Qr();T0={high:16,med:12,low:8},Cu=t=>Math.min(16,Math.max(4,Math.round(8*t))),Pu=24,ki=16,Ou=1,Cs=t=>Math.round(t.Z.SURFACE*255)+1,hm=Cs(dn),pa=t=>Number.isInteger(t)?t.toFixed(1):String(t),dm=(Ga-24)/255,z0=(Ga+24)/255,Ai=64,Nu=8,mm=t=>Math.min(48,Math.max(6,Math.round(24*t)));pm=(Ga+A0)/2/255,S0=[.95,.688,.627,.579,.537,.497,.458,.416,.369,.308,.06];E0=t=>`(${t} > ${pa((Ai-24)/255)} && ${t} < ${pa((Ai+24)/255)})`,xm=`
float parallaxOf(float z) { return PARALLAX_OF(z); }`,ym=t=>`z >= ${pa(t.playMin-.004)} && z <= ${pa(t.playMax+.02)}`,Mm=(t,e)=>`#version 300 es
precision highp float; precision highp int; precision highp sampler2D;
uniform sampler2D u_map;     // world px: r = z byte, g = occluder opacity (${Ai} / 255: a slot)
uniform vec2 u_toLight;
out vec4 o_color;
// x = what casts at q (a solid's opacity; a slot as a form caster), y = what is there (a solid's opacity, the slot mark, 0)
vec2 castAt(ivec2 q) {
  vec2 t = texelFetch(u_map, q, 0).rg;
  float z = t.r;
  if (t.g >= 0.5) { float a = (${t}) ? t.g : 0.0; return vec2(a, a); }
  return ${E0("t.g")} ? vec2(${pa(Ga/255)}, t.g) : vec2(0.0);
}
void main() {
  ivec2 ip = ivec2(gl_FragCoord.xy), hi = textureSize(u_map, 0) - 1;
  vec2 own = castAt(ip);
  float m = own.x;
  for (int j = 1; j < ${e}; j++) {
    if (m > ${pa(z0)}) break;
    m = max(m, castAt(clamp(ip + ivec2(floor(u_toLight * float(j) + 0.5)), ivec2(0), hi)).x);
  }
  o_color = vec4(m, own.y, 0.0, 1.0);
}`,wm=(t,e)=>`#version 300 es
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
    if (m > ${pa(z0)}) break;
    m = max(m, solidAt(ip + ivec2(floor(u_toLight * float(j) + 0.5)), hi));
  }
  o_color = vec4(m, own, 0.0, 1.0);
}`,gm=(t,e,n,r)=>`#version 300 es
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

${xm}
${yr}
uniform ivec2 u_clsScroll[MAX_CLS];   // per scroll class: layer px = buffer px + scroll
uniform vec2  u_clsPar[MAX_CLS];      // per scroll class: parallax
// a solid of the masks that keeps its own light (the OCC_CAST band of occluder opacity, or every solid)
bool isForm(float v) { return v > 0.5 && (u_form.y > 0.5 || (v > ${pa(dm)} && v < ${pa(z0)})); }
// the BODY of a form caster: its solid px, and the marks painted on it (the mask's slots: no solids, yet part of it)
bool isBody(float v) { return isForm(v) || ${E0("v")}; }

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
  for (int j = 0; j < ${r}; j++) { float v = occAt(q + ivec2(floor(u_toLight * float(j) + 0.5)), hi).y; if (v > 0.5 || ${E0("v")}) return float(j); }
  return float(${r-1});
}

// Does the FORM CASTER a march sample saw at q (dilated: its face is aheadTo px on) shade a receiver t px from q?
// Only within u_form.x px of its face, and (unless it is a cover) only as far as its own body runs along the light \xD7
// u_formRun: the body must go on for (distance / u_formRun) px behind that face, or, where the face is the body's
// foot, straight above it. Looked at px by px up to ${ki} px, in ${ki} even
// steps past that (a slot narrower than a step does not end a long body).
bool formHit(ivec2 q, ivec2 hi, float t) {
  float a = aheadTo(q, hi), d = t + a;
  if (d > u_form.x) return false;
  if (u_formRun <= 0.0 || u_form.y > 0.5) return true;
  if (occAt(q + ivec2(floor(u_toLight * a + 0.5)), hi).y > ${pa(pm)}) return true;   // a cover: the plain sweep
  float need = d / u_formRun;
  if (need <= 1.0) return true;
  float st = max(1.0, ceil(need / ${pa(ki)}));
  bool along = true;
  for (int j = 1; j <= ${ki}; j++) {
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
  for (int j = 1; j <= ${ki}; j++) {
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
  for (int i = 0; i < ${Pu}; i++) {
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
  bool castOn = u_cast.x > 0.5 && z >= u_range.y && z <= ${pa(n.Z.WALL+.04)};      // wall relief included
  // a slab's own face: a solid the frame drew, or the scene's solid when this pixel IS the scene's pixel (an actor
  // standing in front of a solid is a free receiver)
  bool solid = castOn && texelFetch(u_occ, ip, 0).g > 0.5;
  if (castOn && !solid && u_mapRect.z >= 0) {
    ivec2 rq = clamp(ip + u_mapRect.xy, ivec2(0), u_mapRect.zw);
    float rz = texelFetch(u_map, rq, 0).r;
    // (an object-owned solid is stamped with its own z byte: whatever the frame drew there is that object's face)
    solid = texelFetch(u_mapOcc, rq, 0).g > 0.5 && (abs(rz - z) < 0.003 || abs(rz * 255.0 - ${pa(Cs(n))}) < 0.5);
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
      vec2 cp = lp + u_toLight * (z - ${pa(n.Z.SURFACE)}) * u_shadow.x;
      ck = mix(1.0, cookie(cp), ckAmt);
    }
  }
  o_color = vec4(lit * ck, lit, ck, 1.0);
}`;bm=Object.freeze({}),_m=[2.5,6],vm=[40,88],km=[.35,.94],Am=[1,.25],Je=(t,e)=>typeof t=="number"&&Number.isFinite(t)?t:e});function Bu(t){return`#version 300 es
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
`}var ju,Xu,$u,qu,Gu,Wu,Hu,Vu,Yu,Ku,R0,Zu,Qu,Ju,Ro,th,eh,nh=tn(()=>{ju=`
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
`,Xu=`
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
`,$u=`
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
`,qu=`
uniform sampler2D u_surf;
uniform sampler2D u_vol;
out uvec4 o_seed;
void main() {
  ivec2 p = ivec2(gl_FragCoord.xy);
  bool solid = texelFetch(u_surf, p, 0).a >= 0.5;
  bool emit = abs(texelFetch(u_vol, p, 0).a) > ALPHA_MIN;
  o_seed = uvec4(solid ? 0x80u : 0u, 0u, emit ? 64u : 0u, 64u);
}
`,Gu=`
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
`,Wu=`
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
`,Hu=`
uniform sampler2D u_c0;       // half-res fluence, LINEAR
#ifdef DIR
uniform sampler2D u_c0dir;    // half-res direction, LINEAR
layout(location = 1) out vec4 o_dir;
#endif
uniform vec2 u_par;
uniform vec2 u_c0Inv;         // 1 / half-res size
${ju}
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
`,Vu=`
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
`,Yu=`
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
`,Ku=`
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
`,R0=`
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
`,Zu=`
${R0}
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
`,Qu=`
${R0}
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
`,Ju=`
${R0}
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
${ju}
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
`,Ro=32,th=`
uniform sampler2D u_fieldL;   // half-res field (g = distance to solid in cells / DMAX)
uniform vec2 u_par;
uniform vec2 u_invLow;
uniform int u_n;
uniform vec4 u_lpos[${Ro}];     // x, y (buffer px), radius, intensity \xB7 lightGain
uniform vec3 u_lcol[${Ro}];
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
`,eh=`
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
`});function Us(t,e,n,r={}){let a=Math.max(16,n.width|0),i=Math.max(16,n.height|0),s=!!e.floatTargets,o={...Ua(t,e),filter:t.LINEAR},l={internalFormat:t.RGBA8UI,format:t.RGBA_INTEGER,type:t.UNSIGNED_BYTE},c=Bu(s),u=s?`#define DIR
`:"",f=r.cellPx===2?2:1,m=f===2?`#define COV
`:"",p=0,x=a,_=i,w=1,g={};function v(it,Bt,Zt="",ne="scene"){let ae=g[it];if(ae)return ae;ae=Pe(t,Ze,c+Zt+Bt,"gi."+it),ae.use();for(let ye in rn)ae.loc[ye]!=null&&t.uniform1i(ae.loc[ye],rn[ye]);return ae.sizeInt=/uniform ivec2 u_size/.test(Bt),ae.space=ne,ae.sizeEpoch=0,g[it]=ae,ae}function h(it){if(it.use(),it.sizeEpoch===w)return;it.sizeEpoch=w;let Bt=it.space==="buf"?a:x,Zt=it.space==="buf"?i:_;it.loc.u_size!=null&&(it.sizeInt?t.uniform2i(it.loc.u_size,Bt,Zt):t.uniform2f(it.loc.u_size,Bt,Zt)),it.loc.u_invSize!=null&&t.uniform2f(it.loc.u_invSize,1/Bt,1/Zt)}function d(it,Bt){t.activeTexture(t.TEXTURE0+it),t.bindTexture(t.TEXTURE_2D,Bt)}let M={internalFormat:t.RG16F,format:t.RG,type:t.HALF_FLOAT,filter:t.LINEAR},y=ke(t,{width:a,height:i,attachments:s?[o,M]:[o]}),T=an(t,{width:1,height:1,data:new Uint8Array([128,128,128,255])}),I=Math.ceil(a/2)+1,b=Math.ceil(i/2)+1,G=null,j=null,X=null,C=v("prep",Xu,m),Q=v("seed",qu),O=v("jfa",Yu),S=v("dist",Ku);function q(){return G||(G={prep:ke(t,{width:x,height:_,attachments:[o,o]}),vol2:null,jfa:[ke(t,{width:x,height:_,attachments:[l]}),ke(t,{width:x,height:_,attachments:[l]})],field:ke(t,{width:x,height:_,attachments:[{filter:t.LINEAR}]})},st++,pt="",Yt.live.includes("shared")||Yt.live.push("shared"),G)}function H(){G&&(G.prep.dispose(),G.vol2&&G.vol2.dispose(),G.jfa[0].dispose(),G.jfa[1].dispose(),G.field.dispose(),G=null,pt="")}let k={},A={},z={};function P(it){return z[it]||(z[it]=A[it]||{...I0[it],...r.tiers&&r.tiers[it]})}function Y(it){return k[it]||Z(it)}function Z(it){let Bt=P(it),Zt=se=>Bt.sp&&Bt.sp[se]>0?Bt.sp[se]|0:Bt.s0*(1<<se),ne=Bt.altFrom!=null?Math.max(1,Bt.altFrom|0):99,ae=String(Bt.fix),ye=ae==="bilinear"?0:/^bilinear:\d+$/.test(ae)?+ae.slice(9):99,pe=/^bilinear<\d+$/.test(ae)?+ae.slice(9):0,ge=se=>se>=ye||se<pe,te=se=>Bt.L0*(Math.pow(4,se+1)-1)/3,He=se=>Bt.overlap*Zt(se+1),de=[];for(let se=0;se<Bt.n;se++){let Vt=Zt(se),Te=1<<se,oe=se===Bt.n-1,sn=Vt===1?a:Math.ceil(a/Vt)+1,Sn=Vt===1?i:Math.ceil(i/Vt)+1,Bn=se<=1&&s,Wn=se===0&&s&&Bt.n>1,Mn=ge(se)&&!oe,vn=se>0&&ge(se-1),un="casc"+(oe?"T":"")+(Bn?"D":"")+(Wn?"U":"")+(Mn?"B":"");de.push({c:se,s:Vt,T:Te,nx:sn,ny:Sn,top:oe,tw:sn*Te,th:Sn*Te,shift:Vt===1?0:-.5,maxReloc:Vt===1?0:.75*Vt,t0:se===0?0:te(se-1),tB:te(se),t1:oe?1e9:te(se)+He(se),bfix:Mn,winA:se===0||vn?[-1e6,1]:[te(se-1),1/He(se-1)],winB:oe||Mn?[1e9,1]:[te(se),1/He(se)],angStep:Math.PI*2/Math.pow(4,se+1),rays:Math.pow(4,se+1),minStep:Bt.minStep[Math.min(se,Bt.minStep.length-1)],maxSteps:Bt.maxSteps[Math.min(se,Bt.maxSteps.length-1)],prog:v(un+(se===0?"0":""),Qu,(oe?`#define TOP
`:"")+(se===0?`#define C0
`:"")+(Bn?`#define DIR
`:"")+(Wn?`#define UDIR
`:"")+(Mn?`#define BFIX
`:"")),pad:se===0?ia/Vt:0,target:ke(t,{width:sn*Te+(se===0?ia/Vt:0),height:Sn*Te+(se===0?ia/Vt:0),attachments:Bn?[o,se===0?o:M]:[o]}),link:oe?null:ke(t,{width:sn,height:Sn,attachments:[{}]}),lx:0,ly:0,valid:!1,linkEpoch:0,per:Math.max(1,(Bt.per&&Bt.per[se])|0||(se>=ne?2:1)),ph:Bt.ph&&Bt.ph[se]!=null?Bt.ph[se]|0:se&1,perM:Bt.perMove?Math.max(1,Bt.perMove[se]|0):0,phM:Bt.phMove&&Bt.phMove[se]!=null?Bt.phMove[se]|0:se&1,U:null})}for(let se=0;se<Bt.n;se++){let Vt=de[se],Te=se+1<Bt.n?de[se+1]:null;Vt.U=new Float32Array([Vt.t0,Vt.t1,Vt.winA[0],Vt.winA[1],Vt.winB[0],Vt.winB[1],Vt.angStep,Vt.minStep,.5+.25*Vt.minStep,Vt.tB,Te?1/Te.tw:0,Te?1/Te.th:0,Vt.maxReloc,Vt.s])}for(let se of de[0].target.tex)t.bindTexture(t.TEXTURE_2D,se),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR_MIPMAP_LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAX_LEVEL,Math.round(Math.log2(ia/de[0].s))),t.generateMipmap(t.TEXTURE_2D);let xn=de[0].s!==1,je={name:it,def:Bt,casc:de,altFrom:ne,moveAt:Bt.perMove?Math.max(0,+Bt.moveAt||0):0,jfa:Bt.reach===31?zm:ah,reach:Bt.reach===31?31.75:63.75,visTest:Bt.visTest!=null?!!Bt.visTest:!0,pLink:v("link",Zu),pWide:Bt.wide?v("volwide",$u):null,pFinal:v("final"+(xn?"H":""),Ju,u+(xn?`#define HALF
`:"")),lastUsed:ot};return k[it]=je,Yt.live.includes(it)||Yt.live.push(it),je}function W(it){let Bt=k[it];if(Bt){for(let Zt of Bt.casc)Zt.target.dispose(),Zt.link&&Zt.link.dispose();delete k[it],pt===it&&(pt="")}}let at=null,L=0;function R(){if(at)return at;let it=ke(t,{width:I,height:b,attachments:[{...Ua(t,e),filter:t.NEAREST},{}]}),Bt=Us(t,e,{width:I,height:b},{cellPx:2,quality:"high",tiers:{high:P("med").sub||{}}});return v("halfDown",Wu,"","buf"),v("halfUp",Hu,u,"buf"),at={down:it,pass:Bt,ctx:{gl:t,caps:e,scene:null,gAlbedo:null,env:null,time:0,camera:{x:0,y:0},quality:"high",timer:null,lights:null,fieldStatic:!1,sceneStatic:!1,sceneEmpty:!1,giFull:!1,skyScale:1,guard:0,sceneWide:null,gAlbedoWide:null}},Yt.live.includes("half")||Yt.live.push("half"),at}function $(){at&&(at.down.dispose(),at.pass.dispose(),at=null)}let K=it=>it==="med"&&P("med").half===!0;function ft(it,Bt,Zt,ne,ae,ye){let pe=R();L=ot;let ge=xa(ne,2),te=xa(ae,2),He=g.halfDown;pe.down.bind(),h(He),d(rn.u_scene,Bt),d(rn.u_albedo,it.gAlbedo||T),t.uniform2i(He.loc.u_par,ge,te),t.uniform1f(He.loc.u_sceneScale,Zt.sceneScale!=null?+Zt.sceneScale:1),t.uniform1f(He.loc.u_emitMin,Zt.emitMin!=null?+Zt.emitMin:.02),t.uniform1f(He.loc.u_opq,1/Math.max(.001,Zt.opaqueAt!=null?+Zt.opaqueAt:.5)),Xe(t);let de=pe.ctx;de.scene=pe.down.tex[0],de.gAlbedo=pe.down.tex[1],de.env=it.env,de.time=it.time,de.camera.x=Math.floor(ne/2)+1,de.camera.y=Math.floor(ae/2)+1,de.fieldStatic=it.fieldStatic===!0,de.sceneStatic=it.sceneStatic===!0,de.giFull=it.giFull===!0,de.skyScale=typeof it.skyScale=="number"?it.skyScale:1;let xn=!ye&&bt(it);de.skyOff=!!xn;let je,se;if(ye){let oe=pe.pass.bakeSky(de);je=oe?oe.tex:null,se=oe?oe.dir:null}else je=pe.pass.render(de),se=pe.pass.directionTex;let Vt=g.halfUp;if(t.disable(t.BLEND),(ye?X:y).bind(),h(Vt),d(rn.u_c0,je),s&&d(rn.u_c0dir,se),t.uniform2f(Vt.loc.u_par,ge,te),t.uniform2f(Vt.loc.u_c0Inv,1/I,1/b),Dt(Vt,xn,it,Zt,ne,ae),Xe(t),ye)return;let Te=pe.pass.debug.stats;Yt.traced=Te.traced,Yt.fieldSkipped=Te.fieldSkipped,Yt.jumped=Te.jumped,pt=""}function bt(it){let Bt=it.skyMap;return s&&Bt&&Bt.tex&&Bt.w>0&&Bt.h>0?Bt:null}let Nt=new Float32Array(4);function Dt(it,Bt,Zt,ne,ae,ye){if(it.loc.u_skyCol==null)return;let pe=ne.sky,ge=typeof Zt.skyScale=="number"?Zt.skyScale:1;Nt[0]=Bt&&pe?(+pe[0]||0)*ge:0,Nt[1]=Bt&&pe?(+pe[1]||0)*ge:0,Nt[2]=Bt&&pe?(+pe[2]||0)*ge:0,Nt[3]=Bt?1:0,t.uniform4fv(it.loc.u_skyCol,Nt),d(rn.u_skyMap,Bt?Bt.tex:T),t.uniform2i(it.loc.u_skyOff,Bt?ae-(Bt.x|0):0,Bt?ye-(Bt.y|0):0)}function Ut(){if(j)return j;j={jfa:[ke(t,{width:I,height:b,attachments:[l]}),ke(t,{width:I,height:b,attachments:[l]})],field:ke(t,{width:I,height:b,attachments:[{filter:t.LINEAR}]}),light:ke(t,{width:I+ia/2,height:b+ia/2,attachments:s?[o,o]:[o]}),emit:ke(t,{width:I+ia/2,height:b+ia/2,attachments:[o]})};for(let it of[...j.light.tex,j.emit.tex[0]])t.bindTexture(t.TEXTURE_2D,it),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR_MIPMAP_LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAX_LEVEL,Math.round(Math.log2(ia/2))),t.generateMipmap(t.TEXTURE_2D);return v("lowSeed",Gu,"","buf"),v("lowEmit",Vu,"","buf"),v("lowLight",th,u,"buf"),v("lowFinal",eh,u,"buf"),Yt.live.includes("low")||Yt.live.push("low"),j}function Lt(){j&&(j.jfa[0].dispose(),j.jfa[1].dispose(),j.field.dispose(),j.light.dispose(),j.emit.dispose(),j=null)}let lt=r.quality==="med"||r.quality==="low"?r.quality:"high",Ct=0,ht=0,Pt=0,Ot=!1,V=new Float64Array(3),ct=0,rt=1,Mt=2;V[ct]=NaN,V[rt]=NaN;let F=0,et=!1,ot=0,tt=!1,nt=0,ut=0,pt="",_t=0,Gt=0,st=0,Xt=0,N="",B=0,yt=0,jt=!1,Tt=new Float32Array(2),kt=new Float32Array(4),Et=new Float32Array(8),It=12,qt=13,Ft=new Float32Array(Ro*4),xt=new Float32Array(Ro*3),$t=new Float32Array(3),Wt=new Uint8Array(16),Yt={fieldSkipped:!1,lights:0,jumped:!1,skipped:"none",traced:0,live:[],moving:!1,skyMap:!1},St={prep:!1,field:!1,link:!1,casc:!1,final:!1,mask:0};function Jt(it){let Bt=it.sky;V[Mt]=(it.bounce!=null?+it.bounce:1)*1.37+(it.sceneScale!=null?+it.sceneScale:1)*2.11+(it.emitMin!=null?+it.emitMin:.02)*31.7+(it.opaqueAt!=null?+it.opaqueAt:.5)*5.3+(it.skyBelow!=null?+it.skyBelow:1)*7.9+(it.absorption!=null?+it.absorption:.008)*113.1+(it.solidDepth!=null?+it.solidDepth:4)*.61+(it.emitterOpacity!=null?+it.emitterOpacity:.1)*17.3+(it.bgOpacity!=null?+it.bgOpacity:0)*23.9+(it.lightGain!=null?+it.lightGain:.35)*3.3+(it.edgeFade!=null?+it.edgeFade*.0731:0)+(it.lowPool!=null?+it.lowPool*.0519:0)+(it.lowShadows===!1?.77:0)+(it.cadence!=null?+it.cadence:2)*.013+(it.cadenceFrom!=null?+it.cadenceFrom:0)*.0171+(Bt?(+Bt[0]||0)*41.3+(+Bt[1]||0)*57.1+(+Bt[2]||0)*71.9:0)}function le(){Yt.live.length=0;for(let it in k)Yt.live.push(it);at&&Yt.live.push("half"),j&&Yt.live.push("low"),G&&Yt.live.push("shared")}function ue(){for(let it in k)(it!==lt||K(lt))&&ot-k[it].lastUsed>Ps&&W(it);j&&lt!=="low"&&ot-B>Ps&&Lt(),at&&!K(lt)&&ot-L>Ps&&$(),G&&(lt==="low"||K(lt))&&ot-yt>Ps&&H(),le()}function fe(it){it!==p&&(p=it,x=a+2*it,_=i+2*it,w++,H(),De())}function De(){tt=!1,Xt=0,V[rt]=NaN,pt="",ht=0,Pt=0,V[ct]=NaN,F=0;for(let it in k)for(let Bt of k[it].casc)Bt.valid=!1;at&&at.pass.resetHistory()}function _e(it,Bt,Zt,ne){O.use(),t.uniform2i(O.loc.u_fsize,Bt,Zt);let ae=0;for(let ye=0;ye<ne.length;ye++)it[1-ae].bind(),d(rn.u_seeds,it[ae].tex[0]),t.uniform1i(O.loc.u_step,ne[ye]),Xe(t),ae=1-ae;return it[ae].tex[0]}function xe(it,Bt,Zt,ne){t.uniform2i(it.loc.u_N,Bt.nx,Bt.ny),t.uniform1fv(it.loc.u_s,Bt.U,qt,1),Tt[0]=Bt.shift-xa(Zt,Bt.s)+p,Tt[1]=Bt.shift-xa(ne,Bt.s)+p,t.uniform2fv(it.loc.u_poff,Tt),t.uniform1fv(it.loc.u_maxReloc,Bt.U,It,1)}function Re(it,Bt,Zt,ne){t.uniform1fv(it.loc.u_sU,Bt.U,qt,1),Tt[0]=Bt.shift-xa(Zt,Bt.s)+p,Tt[1]=Bt.shift-xa(ne,Bt.s)+p,t.uniform2fv(it.loc.u_poffU,Tt),t.uniform1fv(it.loc.u_maxRelocU,Bt.U,It,1)}function ze(it,Bt,Zt,ne,ae,ye,pe,ge,te,He){let de=ne.casc,xn=de.length,je=q();ne.pWide&&!je.vol2&&(je.vol2=ke(t,{width:x,height:_,attachments:[o]}));let se=tt&&!He?Math.max(0,Zt.bounce!=null?+Zt.bounce:1):0,Vt=He?null:bt(it),Te=!He&&(!!Vt||it.skyOff===!0);if(Yt.skyMap=!!Vt,ne.lastUsed=ot,yt=ot,ae&&ae.begin("gi.prep"),!St.prep){je.prep.bind(),h(C),d(rn.u_scene,Bt);let qe=p>0&&it.gAlbedoWide?it.gAlbedoWide:null;d(rn.u_albedo,qe||it.gAlbedo||T),d(rn.u_prev,y.tex[0]),t.uniform2i(C.loc.u_prevShift,ye-nt-p,pe-ut-p),t.uniform2i(C.loc.u_prevSize,a,i),t.uniform2i(C.loc.u_albOff,qe?0:-p,qe?0:-p);let Se=ne.def.legacy?0:Math.min(p,Zt.edgeFade!=null?Math.max(0,+Zt.edgeFade):Om);Et[0]=se,Et[1]=Zt.sceneScale!=null?+Zt.sceneScale:1,Et[2]=Zt.emitMin!=null?+Zt.emitMin:.02,Et[3]=1/Math.max(.001,Zt.opaqueAt!=null?+Zt.opaqueAt:.5),Et[4]=Se>0?1/Se:0,t.uniform1fv(C.loc.u_bounce,Et,0,1),t.uniform1fv(C.loc.u_sceneScale,Et,1,1),t.uniform1fv(C.loc.u_emitMin,Et,2,1),t.uniform1fv(C.loc.u_opq,Et,3,1),t.uniform1fv(C.loc.u_edgeFade,Et,4,1),Xe(t)}let oe=je.prep.tex[1];d(rn.u_surf,je.prep.tex[0]),d(rn.u_vol,oe),ne.pWide&&(St.prep||(je.vol2.bind(),h(ne.pWide),Xe(t)),oe=je.vol2.tex[0],d(rn.u_vol,oe)),ae&&ae.end();let sn=!He&&(te||it.fieldStatic===!0)&&pt===ne.name&&_t===ye&&Gt===pe;if(Yt.fieldSkipped=sn,!sn&&!St.field){ae&&ae.begin("gi.field"),je.jfa[0].bind(),Q.use(),Xe(t);let qe=_e(je.jfa,x,_,ne.jfa);je.field.bind(),S.use(),d(rn.u_seeds,qe),Et[5]=ne.reach,t.uniform1fv(S.loc.u_reach,Et,5,1),Xe(t),ae&&ae.end(),pt=ne.name,_t=ye,Gt=pe,st++}d(rn.u_field,je.field.tex[0]);let Sn=Zt.cadence!=null?Zt.cadence|0:2,Bn=Zt.cadenceFrom!=null?Math.max(1,Zt.cadenceFrom|0):-1,Wn=ne.def.legacy?Ct:ht+Pt,Mn=!He&&(et||F>0)&&ne.moveAt>0;Yt.moving=Mn;let vn=0;for(let qe=0;qe<xn;qe++){let Se=de[qe],Oe=Bn>=0?qe>=Bn?2:1:Mn&&Se.perM>0?Se.perM:Se.per,E=Mn&&Se.perM>0?Se.phM:Se.ph;Wt[qe]=He||ge||Sn<2||!Se.valid||Oe<2||(Wn+E)%Oe===0?1:0,Wt[qe]&&!(St.casc||St.mask&1<<qe)&&(vn|=1<<qe)}if(He||(Yt.traced=vn),!St.link){ae&&ae.begin("gi.link");let qe=ne.pLink,Se=!1;for(let Oe=0;Oe<xn-1;Oe++){let E=de[Oe],D=de[Oe+1];!Wt[Oe]||E.linkEpoch===st||(Se||(h(qe),Se=!0),E.link.bind(),t.uniform1f(qe.loc.u_visTest,ne.visTest||!E.bfix?1:0),xe(qe,E,ye,pe),t.uniform2i(qe.loc.u_NUi,D.nx,D.ny),Re(qe,D,ye,pe),Xe(t),E.linkEpoch=st)}ae&&ae.end()}ae&&ae.begin("gi.casc");let un=Zt.sky,aa=typeof it.skyScale=="number"?it.skyScale:1;$t[0]=un?(+un[0]||0)*aa:0,$t[1]=un?(+un[1]||0)*aa:0,$t[2]=un?(+un[2]||0)*aa:0,He?($t[0]=1,$t[1]=1,$t[2]=1):Te&&($t[0]=0,$t[1]=0,$t[2]=0);let jn=Zt.skyBelow!=null?+Zt.skyBelow:1,Hr=(Zt.absorption!=null?Math.max(0,+Zt.absorption||0):.008)*f,Sr=Zt.emitterOpacity!=null?Math.min(1,Math.max(0,+Zt.emitterOpacity||0)):.1,xo=Zt.bgOpacity!=null?Math.min(1,Math.max(0,+Zt.bgOpacity||0)):0;kt[0]=jn,kt[1]=Hr,kt[2]=Sr,kt[3]=xo;for(let qe=xn-1;qe>=0;qe--){if(!(vn&1<<qe))continue;let Se=de[qe],Oe=Se.prog;if(Se.target.bind(),h(Oe),xe(Oe,Se,ye,pe),qe===0){let E=xa(Math.floor(ye/Se.s),Se.pad),D=xa(Math.floor(pe/Se.s),Se.pad);t.clearBufferfv(t.COLOR,0,to),s&&t.clearBufferfv(t.COLOR,1,to),t.viewport(E,D,Se.nx,Se.ny),t.uniform2i(Oe.loc.u_fcOff,E,D)}else t.uniform2i(Oe.loc.u_fcOff,0,0);if(t.uniform1i(Oe.loc.u_T,Se.T),t.uniform1fv(Oe.loc.u_t0,Se.U,0,1),t.uniform1fv(Oe.loc.u_t1,Se.U,1,1),t.uniform2fv(Oe.loc.u_winA,Se.U,2,2),t.uniform2fv(Oe.loc.u_winB,Se.U,4,2),t.uniform1fv(Oe.loc.u_angStep,Se.U,6,1),t.uniform1fv(Oe.loc.u_minStep,Se.U,7,1),t.uniform1fv(Oe.loc.u_hit,Se.U,8,1),t.uniform1i(Oe.loc.u_maxSteps,Se.maxSteps),t.uniform3fv(Oe.loc.u_sky,$t),t.uniform1fv(Oe.loc.u_skyBelow,kt,0,1),t.uniform1fv(Oe.loc.u_sigma,kt,1,1),t.uniform2fv(Oe.loc.u_absorb,kt,2,2),!Se.top){let E=de[qe+1];d(rn.u_upper,E.target.tex[0]),qe===0&&s&&d(rn.u_upperDir,E.target.tex[1]),d(rn.u_link,Se.link.tex[0]),t.uniform2f(Oe.loc.u_NU,E.nx,E.ny),t.uniform1i(Oe.loc.u_TU,E.T),t.uniform2fv(Oe.loc.u_invTexU,Se.U,10,2),Re(Oe,E,ye,pe),t.uniform1fv(Oe.loc.u_tB,Se.U,9,1),t.uniform2f(Oe.loc.u_upShift,E.valid?Math.floor(ye/E.s)-E.lx:0,E.valid?Math.floor(pe/E.s)-E.ly:0)}Xe(t),Se.lx=Math.floor(ye/Se.s),Se.ly=Math.floor(pe/Se.s),Se.valid=!0}ae&&ae.end(),ae&&ae.begin("gi.final");let Vn=de[0],ua=ne.pFinal;if((He?X:y).bind(),h(ua),d(rn.u_c0,Vn.target.tex[0]),St.final||t.generateMipmap(t.TEXTURE_2D),s&&(d(rn.u_c0dir,Vn.target.tex[1]),St.final||t.generateMipmap(t.TEXTURE_2D)),xe(ua,Vn,ye,pe),t.uniform2i(ua.loc.u_c0Off,xa(Math.floor(ye/Vn.s),Vn.pad),xa(Math.floor(pe/Vn.s),Vn.pad)),Tt[0]=1/(Vn.nx+Vn.pad),Tt[1]=1/(Vn.ny+Vn.pad),t.uniform2fv(ua.loc.u_c0Inv,Tt),t.uniform2f(ua.loc.u_guard,p,p),Et[6]=Math.max(.05,(Zt.solidDepth!=null?+Zt.solidDepth:4)/f),t.uniform1fv(ua.loc.u_solidDepth,Et,6,1),Dt(ua,Vt,it,Zt,ye,pe),St.final||Xe(t),ae&&ae.end(),He){for(let qe=0;qe<xn;qe++)de[qe].valid=!1;pt=""}}function Qt(it,Bt,Zt,ne,ae,ye){let pe=Ut();B=ot;let ge=xa(ae,2),te=xa(ye,2);ne&&ne.begin("gi.field");let He=g.lowSeed;pe.jfa[0].bind(),h(He),d(rn.u_scene,Bt),t.uniform2i(He.loc.u_par,ge,te),t.uniform2i(He.loc.u_guard,p,p),Xe(t);let de=_e(pe.jfa,I,b,Lm);pe.field.bind(),S.use(),d(rn.u_seeds,de),t.uniform1f(S.loc.u_reach,15),Xe(t),ne&&ne.end(),ne&&ne.begin("gi.final");let xn=it.lights,je=xn?Math.min(typeof it.lightCount=="number"?it.lightCount:xn.length,xn.length):0,se=Zt.lightGain!=null?+Zt.lightGain:.35,Vt=0;for(let vn=0;vn<je&&Vt<Ro;vn++){let un=xn[vn];if(!un||!(un.intensity>0)||!(un.radius>0))continue;let aa=un.gi??1;if(!(aa>0))continue;let jn=un.color;Ft[Vt*4]=un.x,Ft[Vt*4+1]=un.y,Ft[Vt*4+2]=un.radius,Ft[Vt*4+3]=un.intensity*se*aa,xt[Vt*3]=jn?jn[0]:1,xt[Vt*3+1]=jn?jn[1]:1,xt[Vt*3+2]=jn?jn[2]:1,Vt++}Yt.lights=Vt;let Te=g.lowLight,oe=xa(Math.floor(ae/2),ia/2),sn=xa(Math.floor(ye/2),ia/2),Sn=Zt.lowPool!=null?Math.max(0,+Zt.lowPool||0):rh;if(Sn>0){let vn=g.lowEmit;pe.emit.bind(),t.clearBufferfv(t.COLOR,0,to),t.viewport(oe,sn,I,b),h(vn),d(rn.u_scene,Bt),t.uniform2i(vn.loc.u_par,ge,te),t.uniform2i(vn.loc.u_guard,p,p),t.uniform2f(vn.loc.u_fcOff,oe,sn),t.uniform1f(vn.loc.u_sceneScale,Zt.sceneScale!=null?+Zt.sceneScale:1),t.uniform1f(vn.loc.u_emitMin,Zt.emitMin!=null?+Zt.emitMin:.02),Xe(t),d(rn.u_emit,pe.emit.tex[0]),t.generateMipmap(t.TEXTURE_2D)}else d(rn.u_emit,pe.emit.tex[0]);pe.light.bind(),t.clearBufferfv(t.COLOR,0,to),s&&t.clearBufferfv(t.COLOR,1,to),t.viewport(oe,sn,I,b),h(Te),t.uniform2f(Te.loc.u_fcOff,oe,sn),d(rn.u_fieldL,pe.field.tex[0]),t.uniform2f(Te.loc.u_par,ge,te),t.uniform2f(Te.loc.u_invLow,1/I,1/b),t.uniform1i(Te.loc.u_n,Vt),t.uniform4fv(Te.loc.u_lpos,Ft),t.uniform3fv(Te.loc.u_lcol,xt);let Bn=Zt.sky,Wn=typeof it.skyScale=="number"?it.skyScale:1;$t[0]=Bn?(+Bn[0]||0)*Wn:0,$t[1]=Bn?(+Bn[1]||0)*Wn:0,$t[2]=Bn?(+Bn[2]||0)*Wn:0,t.uniform3fv(Te.loc.u_sky,$t),t.uniform1f(Te.loc.u_sigma,Zt.absorption!=null?Math.max(0,+Zt.absorption||0):.008),t.uniform1f(Te.loc.u_shadows,Zt.lowShadows===!1?0:1),t.uniform2f(Te.loc.u_emitInv,1/(I+ia/2),1/(b+ia/2)),t.uniform1f(Te.loc.u_pool,Sn),Xe(t);let Mn=g.lowFinal;y.bind(),h(Mn),d(rn.u_scene,Bt),d(rn.u_c0,pe.light.tex[0]),t.generateMipmap(t.TEXTURE_2D),s&&(d(rn.u_c0dir,pe.light.tex[1]),t.generateMipmap(t.TEXTURE_2D)),t.uniform2f(Mn.loc.u_par,ge,te),t.uniform2f(Mn.loc.u_c0Off,oe,sn),t.uniform2f(Mn.loc.u_c0Inv,1/(I+ia/2),1/(b+ia/2)),t.uniform2i(Mn.loc.u_guard,p,p),t.uniform1f(Mn.loc.u_solidDepth,Math.max(.05,Zt.solidDepth!=null?+Zt.solidDepth:4)),Xe(t),ne&&ne.end(),pt="",Yt.traced=0,Yt.fieldSkipped=!1}let Ie={directionTex:s?y.tex[1]:null,encoding:s?{type:"linear",range:1}:{type:"sqrt",range:16},profile:!1,render(it){if(!it||!it.scene)return y.tex[0];let Bt=it.quality;Bt!==lt&&(Bt==="high"||Bt==="med"||Bt==="low")&&(lt=Bt);let Zt=it.env&&it.env.gi||oh,ne=it.camera,ae=(ne?Math.floor(+ne.x||0):0)-1,ye=(ne?Math.floor(+ne.y||0):0)-1,pe=Ie.profile&&it.timer?it.timer:null,ge=it.sceneWide&&it.guard>0&&Ie.wantsGuard(lt)?it.guard|0:0;ge!==p&&fe(ge),ot++,lt==="low"?B=ot:K(lt)?L=ot:(yt=ot,k[lt]&&(k[lt].lastUsed=ot)),(ot&63)===0&&ue();let te=ge>0?it.sceneWide:it.scene,He=typeof it.skyScale=="number"?it.skyScale:1,de=lt==="low"?null:bt(it);Jt(Zt);let xn=V[Mt]+He*.917+(de?.0613+(de.rev|0)%4096*37e-5:0)+(it.skyOff===!0?.0291:0),je=Zt.sky;if(it.sceneEmpty===!0&&!(He>0&&je&&(je[0]>0||je[1]>0||je[2]>0))){jt||(y.bind(),t.colorMask(!0,!0,!0,!0),t.clearBufferfv(t.COLOR,0,to),s&&t.clearBufferfv(t.COLOR,1,to),jt=!0);for(let sn in k)for(let Sn of k[sn].casc)Sn.valid=!1;return tt=!0,nt=ae,ut=ye,Xt=0,pt="",Yt.skipped="empty",Yt.traced=0,Yt.fieldSkipped=!0,y.tex[0]}jt=!1;let se=typeof it.time=="number"?it.time:NaN,Vt=se-V[ct];if(Ot=tt&&(Vt<0||Vt>Rm),V[ct]=se,Ot){tt=!1,ht=0,Pt=0;for(let sn in k)for(let Sn of k[sn].casc)Sn.valid=!1}let Te=it.sceneStatic===!0&&tt&&ae===nt&&ye===ut&&xn===V[rt]&&lt===N;if(Te&&it.giFull!==!0){if(Xt>=Fm)return Yt.skipped="static",y.tex[0];Xt++}else Xt=0;V[rt]=xn,N=lt,Yt.skipped="none",Ot||(Vt===0?Pt++:(ht++,Pt=0));let oe=lt==="low"||K(lt)?0:Y(lt).moveAt;if(oe>0&&tt&&!Ot&&Math.max(Math.abs(ae-nt),Math.abs(ye-ut))>=oe?F=Nm:F>0&&F--,t.disable(t.BLEND),t.disable(t.DEPTH_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SCISSOR_TEST),t.disable(t.CULL_FACE),t.disable(t.DITHER),t.colorMask(!0,!0,!0,!0),Ct++,lt==="low")Qt(it,te,Zt,pe,ae,ye);else if(K(lt))ft(it,te,Zt,ae,ye,!1);else{let sn=Y(lt);if(ze(it,te,Zt,sn,pe,ae,ye,Te||it.giFull===!0||Ot,!1,!1),Ot&&!sn.def.legacy)for(let Sn=1;Sn<Im;Sn++)tt=!0,nt=ae,ut=ye,ze(it,te,Zt,sn,pe,ae,ye,!0,!0,!1)}return Yt.jumped=Ot,tt=!0,nt=ae,ut=ye,t.activeTexture(t.TEXTURE0),y.tex[0]},bakeSky(it){if(!it)return X&&(X.dispose(),X=null),at&&at.pass.bakeSky(null),null;let Bt=it.quality==="med"||it.quality==="low"||it.quality==="high"?it.quality:lt;if(!s||!it.scene||Bt==="low")return null;let Zt=it.env&&it.env.gi||oh,ne=it.camera,ae=(ne?Math.floor(+ne.x||0):0)-1,ye=(ne?Math.floor(+ne.y||0):0)-1,pe=it.sceneWide&&it.guard>0&&Ie.wantsGuard(Bt)?it.guard|0:0;return pe!==p&&fe(pe),X||(X=ke(t,{width:a,height:i,attachments:[o,M]})),t.disable(t.BLEND),t.disable(t.DEPTH_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SCISSOR_TEST),t.disable(t.CULL_FACE),t.disable(t.DITHER),t.colorMask(!0,!0,!0,!0),K(Bt)?ft(it,pe>0?it.sceneWide:it.scene,Zt,ae,ye,!0):ze(it,pe>0?it.sceneWide:it.scene,Zt,Y(Bt),null,ae,ye,!0,!1,!0),t.activeTexture(t.TEXTURE0),{tex:X.tex[0],dir:X.tex[1]}},lowPool(){return rh>0},wantsGuard(it){return(it==="high"||it==="med")&&P(it).guard!==!1},setQuality(it){it!=="high"&&it!=="med"&&it!=="low"||(lt=it,it==="low"?(Ut(),B=ot):K(it)?(R(),L=ot):(Y(it).lastUsed=ot,q(),yt=ot),le())},resetHistory:De,dispose(){for(let it in g)t.deleteProgram(g[it].program);for(let it in k)W(it);Lt(),$(),H(),y.dispose(),X&&(X.dispose(),X=null),t.deleteTexture(T)},debug:{width:a,height:i,isFloat:s,stats:Yt,skip:St,get quality(){return lt},get guard(){return p},get frame(){return Ct},get tier(){return lt==="low"?null:K(lt)?R().pass.debug.tier:Y(lt)},get half(){return at?at.pass:null},get low(){return j},out:y,get targets(){let it=q();return{prep:it.prep,vol2:it.vol2,jfa:it.jfa,field:it.field,out:y}},freeIdle:ue,expire(){for(let it in k)k[it].lastUsed=-1e9;B=-1e9,yt=-1e9,L=-1e9,ue()},jfaSteps:ah,useLegacy(it){et!==!!it&&(et=!!it,De())},get legacy(){return et},get moveHold(){return F},defineTier(it,Bt){Bt?A[it]={...I0[it],...Bt}:delete A[it],delete z[it],W(it),it==="med"&&$(),De()},taps(){if(K(lt))return at?at.pass.debug.taps():[];let it=lt==="low"?null:k[lt];if(!it||!s)return[];let Bt=t.createFramebuffer(),Zt=[];t.bindFramebuffer(t.FRAMEBUFFER,Bt);for(let ne of it.casc){let ae=ne.target.width,ye=ne.target.height,pe=new Float32Array(ae*ye*4);t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,ne.target.tex[ne.c===0?1:0],0),t.readBuffer(t.COLOR_ATTACHMENT0),t.readPixels(0,0,ae,ye,t.RGBA,t.FLOAT,pe);let ge=0;for(let te=ne.c===0?2:3;te<pe.length;te+=4)ge+=pe[te];Zt.push(Math.round(ge))}return t.bindFramebuffer(t.FRAMEBUFFER,null),t.deleteFramebuffer(Bt),Zt}}};return Ie}var rn,I0,ia,ah,zm,Lm,Fm,Rm,Im,rh,Om,Nm,Ps,oh,to,xa,O0=tn(()=>{Zn();nh();rn={u_scene:0,u_albedo:1,u_prev:2,u_surf:3,u_vol:4,u_seeds:5,u_field:6,u_upper:7,u_link:8,u_c0:9,u_c0dir:10,u_fieldL:11,u_upperDir:12,u_emit:13,u_skyMap:14},I0={high:{s0:1,L0:1,n:5,wide:!1,fix:"bilinear",overlap:1.5,per:[1,1,2,4,4],ph:[0,0,1,0,2],perMove:[1,1,1,2,2],phMove:[0,0,0,0,1],moveAt:3,maxSteps:[5,10,16,20,28],minStep:[1,1,1.25,1.5,1.75]},med:{half:!0,guard:!1,sub:{s0:1,L0:1,n:5,wide:!1,fix:"bilinear",overlap:1.5,per:[1,1,2,4,4],ph:[0,0,1,0,2],perMove:[1,1,1,2,2],phMove:[0,0,0,0,1],moveAt:2,maxSteps:[5,10,16,20,28],minStep:[1,1,1.25,1.5,1.75]}}},ia=32,ah=[1,32,16,8,4,2,1],zm=[1,16,8,4,2,1],Lm=[1,8,4,2,1],Fm=12,Rm=.25,Im=3,rh=1,Om=0,Nm=6,Ps=300,oh=Object.freeze({}),to=new Float32Array(4),xa=(t,e)=>(t%e+e)%e});function sh(t,e,n,r={}){let a=r.pad??1,i=n.width-2*a,s=n.height-2*a,o=!!e.floatTargets,l=Math.min(e.maxTextureSize,8192),c=null,u=null,f=null,m=null,p=new Int32Array(4),x=new Float32Array(2),_=new Float32Array(4),w={tex:null,x:0,y:0,w:0,h:0,rev:0},g=!1;function v(){c||(c=Pe(t,Ze,Dm,"sky.add"),c.use(),t.uniform1i(c.loc.u_tex,0),t.uniform1i(c.loc.u_dir,1),u=Pe(t,Ze,Cm,"sky.resolve"),u.use(),t.uniform1i(u.loc.u_acc,0))}return{ok:o,get map(){return w.tex?w:null},get building(){return g},get bytes(){return(f?f.width*f.height*4:0)+(m?m.width*m.height*8:0)},begin(h,d,M,y,T,I){if(!o||!(M>0&&y>0)||M>l||y>l)return!1;v();let b=!!f&&f.width===M&&f.height===y&&w.x===h&&w.y===d;if(!(!!T&&b&&!!w.tex))f&&(f.width!==M||f.height!==y)&&(f.dispose(),f=null),f||(f=ke(t,{width:M,height:y,attachments:[{}]})),I&&b||(w.tex=null),w.x=h,w.y=d,w.w=M,w.h=y,p[0]=0,p[1]=0,p[2]=M,p[3]=y;else{let j=T,X=Math.max(0,Math.floor(j[0])),C=Math.max(0,Math.floor(j[1]));p[0]=X,p[1]=C,p[2]=Math.max(0,Math.min(M,Math.ceil(j[0]+j[2]))-X),p[3]=Math.max(0,Math.min(y,Math.ceil(j[1]+j[3]))-C)}return m&&(m.width!==M||m.height!==y)&&(m.dispose(),m=null),m||(m=ke(t,{width:M,height:y,attachments:[{internalFormat:t.RGBA16F,format:t.RGBA,type:t.HALF_FLOAT}]})),m.bind(),t.disable(t.BLEND),t.enable(t.SCISSOR_TEST),t.scissor(p[0],p[1],p[2],p[3]),t.clearBufferfv(t.COLOR,0,_),t.disable(t.SCISSOR_TEST),g=!0,!0},add(h,d,M,y,T,I){if(!g||!m||!c)return;let b=M-w.x,G=y-w.y,j=Math.max(p[0],b),X=Math.max(p[1],G),C=Math.min(p[0]+p[2],b+i),Q=Math.min(p[1]+p[3],G+s);C<=j||Q<=X||(m.bind(),t.enable(t.SCISSOR_TEST),t.scissor(j,X,C-j,Q-X),t.enable(t.BLEND),t.blendFunc(t.ONE,t.ONE),c.use(),t.activeTexture(t.TEXTURE1),t.bindTexture(t.TEXTURE_2D,d),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,h),t.uniform2i(c.loc.u_org,b,G),x[0]=i,x[1]=s,t.uniform2fv(c.loc.u_view,x),x[0]=1/Math.max(1,T),x[1]=1/Math.max(1,I),t.uniform2fv(c.loc.u_ramp,x),t.uniform1i(c.loc.u_pad,a),Xe(t),t.disable(t.BLEND),t.disable(t.SCISSOR_TEST))},finish(){if(!g||!m||!f||!u){g=!1;return}f.bind(),t.disable(t.BLEND),t.enable(t.SCISSOR_TEST),t.scissor(p[0],p[1],p[2],p[3]),u.use(),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,m.tex[0]),Xe(t),t.disable(t.SCISSOR_TEST),m.dispose(),m=null,g=!1,w.tex=f.tex[0],w.rev=w.rev+1|0},cancel(){m&&(m.dispose(),m=null),g=!1},release(){m&&(m.dispose(),m=null),f&&(f.dispose(),f=null),w.tex=null,w.w=0,w.h=0,g=!1},dispose(){m&&m.dispose(),f&&f.dispose(),m=null,f=null,w.tex=null,g=!1,c&&t.deleteProgram(c.program),u&&t.deleteProgram(u.program),c=null,u=null}}}var ih,Dm,Cm,lh=tn(()=>{Zn();ih=`#version 300 es
precision highp float;
precision highp int;
precision highp sampler2D;
`,Dm=`${ih}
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
`,Cm=`${ih}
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
`});function N0(t,e,n){let r=n.width,a=n.height,i=Ve(n.viewWidth||n.width-2,n.viewHeight||n.height-2),s=Math.ceil(r/2),o=Math.ceil(a/2),l=s+1,c=o+1,u=Ua(t,e),f={filter:t.LINEAR},m=ke(t,{width:l,height:c,attachments:[f]}),p=ke(t,{width:l,height:c,attachments:[{...u,...f}]}),x=ke(t,{width:l,height:c,attachments:[{...u,...f}]});for(let O of[p,x])t.bindTexture(t.TEXTURE_2D,O.tex[0]),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR_MIPMAP_LINEAR),t.generateMipmap(t.TEXTURE_2D);t.bindTexture(t.TEXTURE_2D,null);let _=ke(t,{width:s,height:o,attachments:[{...u,...f}]}),w=Pe(t,Ze,Bm,"shafts.mask"),g={},v=O=>g[O]||(g[O]=[0,1,2].map(S=>Pe(t,Ze,jm(O,S),`shafts.march${S}.${O}`))),h="high",d=O=>Math.max(3,Math.min(12,Math.round(Math.cbrt(O))));v(d(Io.high));let M={u_gAux:{tex:null,unit:0},u_gAlbedo:{tex:null,unit:1},u_anchor:new Int32Array(2),u_z:new Float32Array(4),u_glow:new Float32Array(4),u_k:new Float32Array(4),u_midOcc:.15,u_glowB:new Float32Array(4),u_glowC:new Float32Array(2),u_glowD:new Float32Array(4),u_glowE:new Float32Array(2),u_glowPow:1},y={u_src:{tex:null,unit:0},u_srcTexel:new Float32Array([1/l,1/c]),u_anchor:new Float32Array(2),u_fragOff:new Float32Array(2),u_light:new Float32Array(3),u_march:new Float32Array(4),u_soft:0,u_color:new Float32Array(3),u_streak:new Float32Array(4),u_phase:new Float32Array(4),u_ref:new Float32Array(4),u_camera:new Float32Array(2),u_breathe:new Float32Array(2)},T=new Float32Array(13),I=null,b=null,G=null,j=null,X=null,C=null,Q=[];return{render(O){let S=O.env||{},q=S.shafts||{},H=q.streak||{};t.disable(t.BLEND),t.disable(t.DEPTH_TEST),t.disable(t.SCISSOR_TEST),t.disable(t.CULL_FACE),t.disable(t.STENCIL_TEST),t.colorMask(!0,!0,!0,!0);let k=Fe(q.intensity,.75);if(q.enabled===!1||q.enabled===void 0&&!S.shafts||k<=0||!O.gAux)return T[0]=0,O.shaftBeam=T,_.bind(),t.clearColor(0,0,0,0),t.clear(t.COLOR_BUFFER_BIT),t.bindFramebuffer(t.FRAMEBUFFER,null),_.tex[0];let A=O.camera,z=A?Math.floor(A.x):0,P=A?Math.floor(A.y):0,Y=q.anchor==="screen",Z=Y?0:z+1&1,W=Y?0:P+1&1,at=+O.time||0,L=Fe(q.fps,12),R=L>0?Math.floor(at*L)/L:at,$=Fe(q.zNear,.5),K=Math.max(Fe(q.zFar,.95),$+.01),ft=Math.min(1,Math.max(0,Fe(q.occlusion,.4))),bt=ft*ft*Bs,Nt=Math.min(Bs,1/Math.max(1,Fe(q.sourceDepth,20*i))),Dt=q.source||S.sky&&S.sky.glow||null,Ut=S.well&&typeof S.well.x=="number"?S.well:null,Lt=Ut?Fe(Ut.parallax,.25):0,lt=O.cameraF?+O.cameraF.x||0:z,Ct=Ut?Math.floor(lt*Lt):0,ht=O.cameraF?+O.cameraF.y||0:P,Pt=Ut&&typeof Ut.y=="number"?Ut.y-Math.floor(ht*Lt)+1:0;M.u_gAux.tex=O.gAux,M.u_gAlbedo.tex=O.gAlbedo||O.gAux,M.u_anchor[0]=Z,M.u_anchor[1]=W,M.u_z[0]=$,M.u_z[1]=K,M.u_z[2]=Fe(q.zFrame,.2),M.u_z[3]=Math.max(0,Fe(q.farGain,.9));let Ot=Dt?Fe(Dt.radius,.6):.6;M.u_glow[0]=Ut?Ut.x-Ct+1:(Dt?Fe(Dt.x,.5):.5)*r,M.u_glow[1]=Pt+(Dt?Fe(Dt.y,0):0)*a,M.u_glow[2]=1/Math.max(1,Ot*a),M.u_glow[3]=Dt||Ut?Math.min(1,Math.max(0,Fe(q.glowWeight,1))):0,M.u_glowB[0]=1/Math.max(1,(Dt?Fe(Dt.radiusY,Ot):Ot)*a),M.u_glowPow=Math.min(4,Math.max(.5,Dt?Fe(Dt.power,1):1));let V=q.sources&&q.sources.length?q.sources[0]:null;if(V&&M.u_glow[3]>0){let N=Fe(V.radius,.3);M.u_glowB[1]=Math.max(0,Fe(V.weight,.5)),M.u_glowB[2]=typeof V.worldX=="number"?V.worldX-Math.floor(lt*(Lt||.25))+1:Fe(V.x,.5)*r,M.u_glowB[3]=typeof V.worldY=="number"?V.worldY-Math.floor(ht*(Lt||.25))+1:Fe(V.y,0)*a,M.u_glowC[0]=1/Math.max(1,N*a),M.u_glowC[1]=1/Math.max(1,Fe(V.radiusY,N)*a)}else M.u_glowB[1]=0;let ct=q.sources&&q.sources.length>1?q.sources[1]:null;if(ct&&M.u_glow[3]>0){let N=Fe(ct.radius,.3);M.u_glowD[0]=Math.max(0,Fe(ct.weight,.5)),M.u_glowD[1]=typeof ct.worldX=="number"?ct.worldX-Math.floor(lt*(Lt||.25))+1:Fe(ct.x,.5)*r,M.u_glowD[2]=typeof ct.worldY=="number"?ct.worldY-Math.floor(ht*(Lt||.25))+1:Fe(ct.y,0)*a,M.u_glowE[0]=1/Math.max(1,N*a),M.u_glowE[1]=1/Math.max(1,Fe(ct.radiusY,N)*a)}else M.u_glowD[0]=0;M.u_k[0]=bt,M.u_k[1]=Nt,M.u_k[2]=O.gAlbedo?Math.max(0,Fe(q.skyLum,0)):0,M.u_k[3]=1/Bs,M.u_midOcc=Math.max(0,Fe(q.midOcclusion,.15)),m.bind(),w.use(),w.set(M),Xe(t);let rt=d(Fe(q.samples,Io[O.quality]||Io[h]||Io.high)),Mt=v(rt),et=Math.max(8,Fe(q.density,1.5)*a)/(rt*rt*rt),ot=Math.log(Math.min(1,Math.max(.5,Fe(q.decay,.985))))*32/a,tt=q.mode?q.mode==="radial":!!q.origin;if(tt){let N=q.origin||Wm;y.u_light[0]=Fe(N[0],.5)*r,y.u_light[1]=Fe(N[1],-.35)*a,y.u_light[2]=1}else{let N=q.dir||S.sun&&S.sun.dir||Hm,B=+N[0]||0,yt=+N[1]||0,jt=Math.hypot(B,yt);jt<1e-6?(B=0,yt=1):(B/=jt,yt/=jt),y.u_light[0]=-B,y.u_light[1]=-yt,y.u_light[2]=0}y.u_anchor[0]=Z,y.u_anchor[1]=W;let nt=q.color||Vm,ut=k*Pm;y.u_color[0]=Fe(nt[0],1)*ut,y.u_color[1]=Fe(nt[1],1)*ut,y.u_color[2]=Fe(nt[2],1)*ut;let pt=Math.max(3,H.count>0?r/H.count:Fe(H.scale,36*i));y.u_streak[0]=1/pt,y.u_streak[1]=Math.min(1,Math.max(0,Fe(H.contrast,.26))),y.u_streak[2]=Math.max(0,Fe(q.noise,0)),y.u_streak[3]=Math.max(0,Fe(q.motes,0));let _t=or(S,Fe(H.speed,0))*R/pt+(Ut?0:z*Fe(H.parallax,.1)/pt),Gt=Fe(H.sway,0)>0?Fe(H.sway,0)*Math.sin(6.2831853*at/Math.max(1,Fo(S,Fe(H.swayPeriod,24))))/pt:0;y.u_phase[0]=_t+Gt+3.7,y.u_phase[1]=-_t*1.7+Gt*2.37+31.7,y.u_phase[2]=_t*.45+Gt*.41+7.3,y.u_phase[3]=or(S,R*.06),y.u_ref[0]=tt?Math.max(60,Math.hypot(y.u_light[0]-r/2,y.u_light[1]-a/2)):1,y.u_ref[1]=Ut?M.u_glow[0]:r/2,y.u_ref[2]=a/2,y.u_ref[3]=at,y.u_breathe[0]=Math.max(0,Fe(H.breathe,0)),y.u_breathe[1]=6.2831853*at/Math.max(.5,Fo(S,Fe(H.breathePeriod,6.5))),T[0]=1,T[1]=y.u_streak[0],T[2]=y.u_phase[0],T[3]=y.u_phase[1],T[4]=y.u_phase[2],T[5]=y.u_light[0],T[6]=y.u_light[1],T[7]=y.u_ref[1],T[8]=y.u_ref[2],T[9]=y.u_light[2],T[10]=y.u_ref[0],T[11]=y.u_breathe[0],T[12]=y.u_breathe[1],O.shaftBeam=T,y.u_camera[0]=z,y.u_camera[1]=P;let st=Math.max(0,Fe(q.softness,.4));y.u_soft=st;let Xt=et;for(let N=0;N<3;N++){let B=N===0?p:N===1?x:_;y.u_src.tex=N===0?m.tex[0]:N===1?p.tex[0]:x.tex[0],y.u_fragOff[0]=N===2?0:-Z,y.u_fragOff[1]=N===2?0:-W,y.u_march[0]=Xt,y.u_march[1]=Math.exp(ot*Xt),y.u_march[2]=1-Math.exp(-Nt*et),y.u_march[3]=Bs,B.bind(),Mt[N].use(),Mt[N].set(y),Xe(t),N<2&&st>0&&(t.bindTexture(t.TEXTURE_2D,B.tex[0]),t.generateMipmap(t.TEXTURE_2D)),Xt*=rt}return t.activeTexture(t.TEXTURE1),t.bindTexture(t.TEXTURE_2D,null),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,null),t.bindFramebuffer(t.FRAMEBUFFER,null),_.tex[0]},outWidth:s,outHeight:o,canFreeze:!!e.floatTargets,freezeBegin(O){let S=1,q=0,H=[];for(let k of O)H.push(q),S=Math.max(S,k.w),q+=k.h+Gm;return q=Math.max(1,q),(!I||I.width!==S||I.height!==q)&&(I&&I.dispose(),I=ke(t,{width:S,height:q,attachments:[{...u,...f}]})),(!b||b.width!==S||b.height!==q)&&(b&&b.dispose(),b=ke(t,{width:S,height:q,attachments:[{...u},{...u}]})),(!G||G.width!==S||G.height!==q)&&(G&&G.dispose(),G=ke(t,{width:S,height:q,attachments:[{...u}]})),X||(X=Pe(t,Ze,Xm,"shafts.freezeAdd"),j=Pe(t,Ze,$m,"shafts.freezeMax"),C=Pe(t,Ze,qm,"shafts.freezeEnd")),Q=O.map((k,A)=>({y:H[A],w:k.w,h:k.h})),t.disable(t.SCISSOR_TEST),t.disable(t.BLEND),t.clearColor(0,0,0,0),b.bind(),t.clear(t.COLOR_BUFFER_BIT),G.bind(),t.clear(t.COLOR_BUFFER_BIT),t.bindFramebuffer(t.FRAMEBUFFER,null),H},freezeAdd(O,S,q){let H=Q[O];!b||!X||!H||(b.bind(),t.enable(t.SCISSOR_TEST),t.scissor(0,H.y,H.w,H.h),t.enable(t.BLEND),t.blendFunc(t.ONE,t.ONE),t.useProgram(X.program),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,_.tex[0]),t.uniform1i(X.loc.u_src,0),t.uniform2i(X.loc.u_off,S,H.y+q),Xe(t),G&&j&&(G.bind(),t.scissor(0,H.y,H.w,H.h),t.blendEquation(t.MAX),t.useProgram(j.program),t.uniform1i(j.loc.u_src,0),t.uniform2i(j.loc.u_off,S,H.y+q),Xe(t),t.blendEquation(t.FUNC_ADD)),t.disable(t.BLEND),t.disable(t.SCISSOR_TEST),t.bindTexture(t.TEXTURE_2D,null),t.bindFramebuffer(t.FRAMEBUFFER,null))},freezeEnd(O,S=.15,q=.6){if(!(!b||!I||!C||!G)){I.bind(),t.disable(t.BLEND),t.disable(t.SCISSOR_TEST),t.clearColor(0,0,0,0),t.clear(t.COLOR_BUFFER_BIT),t.useProgram(C.program),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,b.tex[0]),t.activeTexture(t.TEXTURE1),t.bindTexture(t.TEXTURE_2D,b.tex[1]),t.activeTexture(t.TEXTURE2),t.bindTexture(t.TEXTURE_2D,G.tex[0]),t.uniform1i(C.loc.u_sum,0),t.uniform1i(C.loc.u_cnt,1),t.uniform1i(C.loc.u_max,2),t.uniform2f(C.loc.u_range,S,Math.max(q,S+.001)),t.enable(t.SCISSOR_TEST);for(let H=0;H<Q.length;H++){let k=Q[H];t.scissor(0,k.y,k.w,k.h),t.uniform1f(C.loc.u_peak,O?Math.min(1,Math.max(0,+O[H]||0)):0),Xe(t)}t.disable(t.SCISSOR_TEST),t.activeTexture(t.TEXTURE2),t.bindTexture(t.TEXTURE_2D,null),t.activeTexture(t.TEXTURE1),t.bindTexture(t.TEXTURE_2D,null),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,null),t.bindFramebuffer(t.FRAMEBUFFER,null)}},freezeRelease(){b&&(b.dispose(),b=null),G&&(G.dispose(),G=null),Q=[]},get frozenTexture(){return I?I.tex[0]:null},get frozenWidth(){return I?I.width:0},get frozenHeight(){return I?I.height:0},setQuality(O){h=O in Io?O:"high",v(d(Io[h]))},get maskTexture(){return m.tex[0]},dispose(){m.dispose(),p.dispose(),x.dispose(),_.dispose(),I&&(I.dispose(),I=null),b&&(b.dispose(),b=null),G&&(G.dispose(),G=null),j&&t.deleteProgram(j.program),X&&t.deleteProgram(X.program),C&&t.deleteProgram(C.program),t.deleteProgram(w.program);for(let O in g)for(let S of g[O])t.deleteProgram(S.program)}}}var Io,Bs,Pm,Um,Bm,jm,Xm,$m,qm,Gm,Wm,Hm,Vm,Fe,D0=tn(()=>{Zn();Cr();me();Io={high:512,med:216,low:125},Bs=1,Pm=.4,Um=`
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
}`,Bm=`#version 300 es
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
}`,jm=(t,e)=>`#version 300 es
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
${Um}`:""}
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
}`;Xm=`#version 300 es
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
}`,$m=`#version 300 es
precision highp float; precision highp int; precision highp sampler2D;
uniform sampler2D u_src;
uniform ivec2 u_off;
out vec4 o_color;
void main() {
  ivec2 t = ivec2(gl_FragCoord.xy) - u_off;
  ivec2 size = textureSize(u_src, 0);
  if (t.x < 0 || t.y < 0 || t.x >= size.x || t.y >= size.y) discard;
  o_color = texelFetch(u_src, t, 0);
}`,qm=`#version 300 es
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
}`,Gm=2,Wm=[.5,-.35],Hm=[.35,.94],Vm=[1,1,1],Fe=(t,e)=>typeof t=="number"&&Number.isFinite(t)?t:e});function P0(t,e,n){let r=n.depth||dn,a=n.width,i=n.height,s=Ve(n.viewWidth||n.width-2,n.viewHeight||n.height-2),o=Math.min(1,s),l=Math.ceil((a+8)/8)*8,c=Math.ceil((i+8)/8)*8,u=[{...Ua(t,e),filter:t.LINEAR}];if(e.floatTargets)try{let L=[{internalFormat:t.R11F_G11F_B10F,format:t.RGB,type:t.UNSIGNED_INT_10F_11F_11F_REV,filter:t.LINEAR}];ke(t,{width:4,height:4,attachments:L}).dispose(),u=L}catch{}let f=(L,R)=>ke(t,{width:L,height:R,attachments:u}),m=f(l/2,c/2),p=f(l/4,c/4),x=f(l/8,c/8),_=f(l/2,c/2),w=f(a,i),g=f(l/4,c/4),v=new Float32Array([2/l,2/c]),h=new Float32Array([4/l,4/c]),d=new Float32Array([8/l,8/c]),M=Pe(t,Ze,Ym,"bloom.extract"),y=Pe(t,Ze,Km,"bloom.down"),T=Pe(t,Ze,Zm,"bloom.downblur"),I=Pe(t,Ze,Qm,"bloom.combine"),b=Pe(t,Ze,tp,"bloom.resolve"),G=Pe(t,Ze,Jm,"bloom.glow"),j=new Float32Array([1/l,1/c,0,0]),X=new Float32Array(2),C={u_src:{tex:null,unit:0},u_srcTexel:null,u_spread:1,u_thr:new Float32Array(2),u_vsize:new Float32Array([l,c,0,0]),u_winN:0,u_win:new Float32Array(C0*4)},Q=Pe(t,Ze,ep,"bloom.quant"),O={internalFormat:t.R8,format:t.RED,type:t.UNSIGNED_BYTE,filter:t.NEAREST},S=null;try{S=[ke(t,{width:a,height:i,attachments:[u[0],O]}),ke(t,{width:a,height:i,attachments:[u[0],O]})]}catch{S=null}let q=0,H=NaN,k=NaN,A={u_src:{tex:w.tex[0],unit:0},u_prev:{tex:null,unit:1},u_shift:new Int32Array(2),u_q:new Float32Array(3),u_glow:{tex:g.tex[0],unit:2},u_glowP:j,u_glowAnchor:X,u_gAux:{tex:null,unit:3},u_dw:new Float32Array(4),u_gsd:0,u_clsAnchor:new Int32Array(Ge*2),u_clsZ:new Float32Array(Ge).fill(-10),u_clsWorld:0,u_clsSky:-1,u_clsCount:1},z=Math.round(r.behind*255)+.5,P={u_hdr:{tex:null,unit:0},u_gAux:{tex:null,unit:1},u_anchor:new Int32Array(2),u_p:new Float32Array(4),u_max:6},Y={u_src:{tex:null,unit:0},u_srcTexel:v,u_spread:1,u_anchor:new Float32Array(2)},Z={u_src:Y.u_src,u_srcTexel:v,u_anchor:Y.u_anchor,u_addGlow:0,u_glow:{tex:g.tex[0],unit:2},u_glowP:j,u_glowAnchor:X},W={u_l1:{tex:m.tex[0],unit:0},u_l2:{tex:p.tex[0],unit:1},u_l3:{tex:x.tex[0],unit:2},u_t1:v,u_t2:h,u_t3:d,u_w:new Float32Array(3)},at=()=>(w.bind(),t.clearColor(0,0,0,0),t.clear(t.COLOR_BUFFER_BIT),t.bindFramebuffer(t.FRAMEBUFFER,null),w.tex[0]);return{render(L,R){let $=L.env||{},K=$.bloom||{};t.disable(t.BLEND),t.disable(t.DEPTH_TEST),t.disable(t.SCISSOR_TEST),t.disable(t.CULL_FACE),t.disable(t.STENCIL_TEST),t.colorMask(!0,!0,!0,!0);let ft=zn(K.intensity,1.6);if(K.enabled===!1||ft<=0||!R||!L.gAux)return at();let bt=L.camera,Nt=bt?Math.floor(bt.x):0,Dt=bt?Math.floor(bt.y):0,Ut=((Nt-1)%8+8)%8,Lt=((Dt-1)%8+8)%8;P.u_hdr.tex=R,P.u_gAux.tex=L.gAux,P.u_anchor[0]=Ut,P.u_anchor[1]=Lt,P.u_p[0]=zn(K.threshold,.95),P.u_p[1]=1/Math.max(.001,zn(K.knee,.5)),P.u_p[2]=Math.max(0,zn(K.emissive,.8)),P.u_p[3]=Math.max(0,zn(K.sky,.1)),P.u_max=Math.max(.1,zn(K.max,6)),m.bind(),M.use(),M.set(P),Xe(t),t.activeTexture(t.TEXTURE1),t.bindTexture(t.TEXTURE_2D,null);let lt=Math.max(0,zn(K.halo,.1));Y.u_src.tex=m.tex[0],Y.u_srcTexel=v,p.bind(),y.use(),y.set(Y),Xe(t),Y.u_src.tex=p.tex[0],Y.u_srcTexel=h,Y.u_spread=Math.min(40,Math.max(8*o,zn(K.radius,10*s)))/22,x.bind(),T.use(),T.set(Y),Xe(t);let Ct=K.glow||ap,ht=Math.max(0,zn(Ct.gain,1.8))*ft;if(j[2]=ht,X[0]=Ut,X[1]=Lt,ht>0){C.u_src.tex=p.tex[0],C.u_srcTexel=h,C.u_spread=Math.min(40,Math.max(6*o,zn(Ct.radius,8*s)))/11.2,C.u_thr[0]=Math.max(0,zn(Ct.threshold,.02)),C.u_thr[1]=1/Math.max(.001,zn(Ct.knee,.04)),C.u_vsize[2]=Ut,C.u_vsize[3]=Lt;let V=0,ct=Ct.points===!1?null:L.lights,rt=Math.max(4,zn(Ct.window,10*s)),Mt=L.pointRampFrame===L.frame;if(ct)for(let F=0;F<ct.length&&V<C0;F++){let et=ct[F];if(et.kind!==1||et.soft||!(et.intensity>0)||et.x<-48||et.y<-48||et.x>a+48||et.y>i+48)continue;let ot=V*4,tt=Math.min(2.5,Math.max(.5,et.radius/96));C.u_win[ot]=et.x,C.u_win[ot+1]=et.y,C.u_win[ot+2]=rt*tt,C.u_win[ot+3]=Math.min(1,et.intensity)*(Mt&&typeof et.ramp=="number"?et.ramp:1),V++}C.u_winN=V,ct&&V===0?j[2]=0:(g.bind(),G.use(),G.set(C),Xe(t))}let Pt=Math.max(0,zn(K.tight,1.4));W.u_w[0]=ft*Pt*.6,W.u_w[1]=ft*Pt*.9,W.u_w[2]=ft*lt*np,_.bind(),I.use(),I.set(W),Xe(t),t.activeTexture(t.TEXTURE2),t.bindTexture(t.TEXTURE_2D,null),t.activeTexture(t.TEXTURE1),t.bindTexture(t.TEXTURE_2D,null);let Ot=Math.max(0,zn(K.quant,.05));if(Y.u_src.tex=_.tex[0],Y.u_srcTexel=v,Y.u_anchor[0]=Ut,Y.u_anchor[1]=Lt,Z.u_addGlow=Ot>0&&S?0:1,w.bind(),b.use(),b.set(Z),Xe(t),t.activeTexture(t.TEXTURE2),t.bindTexture(t.TEXTURE_2D,null),L.bloomQuantized=!1,Ot>0&&S){let V=S[q],ct=S[1-q],rt=Nt-H,Mt=Dt-k,F=!(Math.abs(rt)<=64&&Math.abs(Mt)<=64);A.u_prev.tex=ct.tex[1],A.u_shift[0]=F?1e4:rt,A.u_shift[1]=F?0:Mt,A.u_q[0]=Ot,A.u_q[1]=Math.min(.45,Math.max(0,zn(K.hyst,.2))),A.u_q[2]=zn(K.half,0)>0?1:0;let et=L.cls;return A.u_gAux.tex=L.gAux,A.u_dw[0]=et?Math.min(1,Math.max(0,zn(K.ditherFar,0))):0,A.u_dw[1]=et?Math.min(1,Math.max(0,zn(K.dither,0))):0,A.u_dw[2]=et&&j[2]>0?Math.max(0,zn(Ct.step,0)):0,A.u_dw[3]=z,A.u_gsd=Math.min(1,Math.max(0,zn(Ct.stepDither,0))),et&&(A.u_clsAnchor=et.anchor,A.u_clsZ=et.z,A.u_clsWorld=et.world,A.u_clsSky=et.sky,A.u_clsCount=et.count),V.bind(),Q.use(),Q.set(A),Xe(t),H=Nt,k=Dt,q=1-q,L.bloomQuantized=!0,t.activeTexture(t.TEXTURE3),t.bindTexture(t.TEXTURE_2D,null),t.activeTexture(t.TEXTURE2),t.bindTexture(t.TEXTURE_2D,null),t.activeTexture(t.TEXTURE1),t.bindTexture(t.TEXTURE_2D,null),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,null),t.bindFramebuffer(t.FRAMEBUFFER,null),V.tex[0]}return t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,null),t.bindFramebuffer(t.FRAMEBUFFER,null),w.tex[0]},resetHistory(){H=NaN,k=NaN},dispose(){for(let L of[m,p,x,g,_,w])L.dispose();if(S)for(let L of S)L.dispose();for(let L of[M,y,T,I,b,Q,G])t.deleteProgram(L.program)}}}var eo,Ym,Km,Zm,Qm,C0,Jm,ch,tp,ep,np,ap,zn,U0=tn(()=>{Zn();ja();Qr();fn();me();eo=`#version 300 es
precision highp float; precision highp int; precision highp sampler2D;
`,Ym=eo+`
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
}`,Km=eo+`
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
}`,Zm=eo+`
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
}`,Qm=eo+`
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
}`,C0=6,Jm=eo+`#define GLOW_LIGHTS ${C0}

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
}`,ch=`
uniform sampler2D u_glow;    // wide glow, quarter res (world-anchored like the pyramid)
uniform vec4 u_glowP;        // xy = 1 / virtual full-res size, z = gain (0 = off)
uniform vec2 u_glowAnchor;
vec3 glowAt() {
  if (u_glowP.z <= 0.0) return vec3(0.0);
  vec2 uv = (gl_FragCoord.xy + u_glowAnchor) * u_glowP.xy, h = u_glowP.xy * 2.0;
  return 0.25 * u_glowP.z * (textureLod(u_glow, uv + vec2(-h.x, -h.y), 0.0).rgb + textureLod(u_glow, uv + vec2(h.x, -h.y), 0.0).rgb
                           + textureLod(u_glow, uv + vec2(-h.x, h.y), 0.0).rgb + textureLod(u_glow, uv + vec2(h.x, h.y), 0.0).rgb);
}`,tp=eo+`
uniform sampler2D u_src;
uniform vec2 u_srcTexel;
uniform vec2 u_anchor;
uniform float u_addGlow;     // 1: no quantise pass follows \u2014 the smooth glow is added here
${ch}
out vec4 o_color;
void main() {
  vec3 c = textureLod(u_src, (gl_FragCoord.xy + u_anchor) * 0.5 * u_srcTexel, 0.0).rgb;
  if (u_addGlow > 0.5) c += glowAt();
  o_color = vec4(c, 1.0);
}`,ep=eo+`
${Fr}
${yr}
uniform sampler2D u_src;     // smooth glow, BUF size
uniform sampler2D u_prev;    // r = level chosen last frame (0, 1, 2 \u2192 0, 85, 170 / 255)
uniform sampler2D u_gAux;    // r = z byte: which layer the pixel belongs to
uniform ivec2 u_clsAnchor[MAX_CLS];   // per scroll class: dither anchor (the grade pass's)
uniform ivec2 u_shift;       // previous buffer px = this px + shift (camera travel); x > 9000: no history
uniform vec3 u_q;            // x quantum (linear), y hysteresis (share of a level), z = 1: a half level below the first
uniform vec4 u_dw;           // dither width of a level edge (share of a level): x behind the play plane, y on it;
                             // z = step of the smooth glow behind the play plane (linear; 0 = smooth); w = z byte above which a pixel is behind
uniform float u_gsd;         // dither between two steps of the point lights' glow (0 = flat steps, 1 = a full ordered gradient)
${ch}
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
}`,np=3.5;ap=Object.freeze({}),zn=(t,e)=>typeof t=="number"&&Number.isFinite(t)?t:e});var kh={};L1(kh,{AMBIENT_CEILING:()=>Mh,BLOOM_LAND:()=>bh,BLOOM_LAND_GAIN:()=>_h,DEBUG_VIEW_NAMES:()=>xh,DEFAULT_HEIGHT:()=>mh,DEFAULT_WIDTH:()=>dh,GI_GUARD_DEFAULT:()=>ph,LIGHT_ENV_FIELDS:()=>Su,LIGHT_PASS_SLOTS:()=>yh,PAD:()=>Br,RIM_PLANE:()=>js,RIM_SOLID:()=>wh,captureToDataURL:()=>vh,createRenderer:()=>fp,createResolvedEnv:()=>gh,getLightPass:()=>ip,registerLightPass:()=>op,resolveEnv:()=>Xs});function op(t,e){if(!(t in $s))throw new Error(`registerLightPass: unknown slot "${t}" (${yh.join(", ")})`);$s[t]=e}function gh(){let t=e=>new Float32Array(e);return{camF:new Float64Array(2),camI:new Int32Array(2),time:t(1),skyTop:t(3),skyBottom:t(3),skyGlowColor:t(3),skyGlow:t(3),ambNear:t(3),ambFar:t(3),sunColor:t(3),sun:t(4),gi:t(4),light:t(4),fogNear:t(3),fogFar:t(3),fog:t(4),fog2:t(4),shaft:t(3),gain:t(2),lightGain:.35,grade:t(8),tint:t(3),opts:t(4),palette:null,paletteB:null,dark:0,darkFar:0,darkNow:0,darkT:0,darkEnv:null,farAmbNear:t(3),farAmbFar:t(3),farSun:t(3),frame:t(4),shaftCol:t(4),shaftQ:t(4),far:t(4),far2:t(4),misc:t(4),matK:t(4),warm:t(4),pt:t(4),ptT:t(3),ptV:t(3),ptOpt:t(4),ptN:t(2),ptTint:t(3),ptColor:t(4),ptNear:t(3),ptQ:t(4),spark:t(4),pool:t(4),ptDith:t(4),ptBreath:t(2),glowL:t(2),ptW:t(4),poolQ:t(4),ptArrive:-1,actor:t(4),toe:t(4),area:t(4*Dr),areaCount:0,areaCol:t(4*Dr),areaK:t(4*Dr),areaLv:t(3),rim:t(4),rimCol:t(4),rimK:t(4),rimP:t(4),playExt:Int32Array.of(-jr,-jr,jr,jr),fogL:t(12),fogLK:t(12),post:t(4),land:t(4),cls:null,skyGlowPar:0,skyGlowParY:0,giFar:t(4),frz:t(4),frzBand:t(4*Ge),frzOverlay:!1,frzBeam:t(13),frzTex:null,ctx:null,darkMap:{on:!1,cols:0,rows:0,data:null,x:0,y:0,tile:8,mean:1,version:0},darkU:t(4),giSkyL:t(3),ambNear0:t(3),ambFar0:t(3),sunColor0:t(3),skyLv:t(4),skyRamp:t(12),toe2:t(4),ambL:t(12)}}function Xs(t,e,n,r,a){let i=Ve(r,a),s=t.sky||Ee,o=s.glow||Ee;Pn(e.skyTop,s.top,.03,.03,.03),Pn(e.skyBottom,s.bottom,.05,.05,.05),Pn(e.skyGlowColor,o.color,0,0,0),e.skyGlow[0]=wt(o.x,.5),e.skyGlow[1]=wt(o.y,.1),e.skyGlow[2]=wt(o.radius,.6);let l=t.ambient||Ee;Pn(e.ambNear,l.near,.3,.3,.3),Pn(e.ambFar,l.far,.4,.4,.4);let c=t.sun||Ee,u=c.enabled===!1?0:wt(c.intensity,t.sun?1:.6);Pn(e.sunColor,c.color,1,1,1),e.sunColor[0]*=u,e.sunColor[1]*=u,e.sunColor[2]*=u;let f=.35,m=.94;c.dir&&c.dir.length>=2&&(f=+c.dir[0]||0,m=+c.dir[1]||0);let p=Math.sqrt(f*f+m*m);p<1e-6?(f=0,m=1):(f/=p,m/=p),e.sun[0]=-f,e.sun[1]=-m,e.sun[2]=wt(c.wrap,.6),e.sun[3]=Math.min(1,Math.max(0,wt(c.face,1)));let x=t.gi||Ee;e.gi[0]=wt(x.intensity,1),e.gi[1]=wt(x.depthFalloff,2),e.gi[2]=wt(x.normal,.7),e.gi[3]=wt(x.dirSign,1),e.gain[0]=wt(x.emissiveGain,1),e.gain[1]=wt(x.bgGain,.3)*e.gain[0],e.lightGain=wt(x.lightGain,.35);let _=t.grade||Ee;e.light[0]=wt(t.fgLight,.1),e.light[1]=wt(t.emissiveGain,.5),e.light[2]=wt(_.bands,0),e.light[3]=wt(s.gain,1);let w=t.fog||Ee;Pn(e.fogNear,w.near,.21,.21,.21),Pn(e.fogFar,w.far,.52,.52,.52),e.fog[0]=t.fog?wt(w.density,.825):0,e.fog[1]=wt(w.start,.46),e.fog[2]=wt(w.heightFalloff,0),e.fog[3]=wt(w.mist,0),e.fog2[0]=wt(w.baseY,NaN),e.fog2[1]=1/Math.max(1,wt(w.heightRange,a)),e.fog2[2]=1/Math.max(4,wt(w.mistScale,90*i)),e.fog2[3]=or(t,wt(w.mistSpeed,6*i));let g=t.shafts||Ee;e.shaft[0]=wt(g.zNear,.5),e.shaft[1]=Math.max(wt(g.zFar,.95),e.shaft[0]+.01),e.shaft[2]=g.enabled===!1||g.enabled===void 0&&!t.shafts?0:wt(g.gain,1),e.frzOverlay=g.overlay==="far";let v=t.bloom||Ee;e.grade[0]=wt(_.exposure,1),e.grade[1]=wt(_.contrast,1),e.grade[2]=wt(_.saturation,1),e.grade[3]=Math.min(1,Math.max(0,wt(_.dither,.03)));let h=t.dof;if(h&&typeof h=="object"&&h.enabled!==!1){let ht=Math.max(.005,wt(h.range,(dn.playMax-dn.playMin)*.5+.02));e.grade[4]=wt(h.focus,(dn.playMin+dn.playMax)*.5),e.grade[5]=ht,e.grade[6]=Math.min(1,Math.max(0,wt(h.strength,.6))),e.grade[7]=1/ht}else e.grade[4]=0,e.grade[5]=0,e.grade[6]=0,e.grade[7]=0;Pn(e.tint,_.tint,1,1,1),e.palette=t.palette??null,e.paletteB=t.paletteB??null,e.opts[0]=Math.min(1,Math.max(0,wt(_.shoulder,.6))),e.opts[1]=e.paletteB!==null?Math.min(1,Math.max(0,wt(t.paletteMix,0))):0,e.opts[2]=0,e.opts[3]=v.enabled===!1?0:wt(v.gain,1),n&&(e.ctx=n,n.cls=e.cls);let d=t.well;if(e.skyGlowPar=0,e.skyGlowParY=0,d&&typeof d.x=="number"){let ht=wt(d.parallax,.25);e.cls&&e.cls.far>=0?(e.skyGlow[0]=d.x/r,e.skyGlowPar=ht,typeof d.y=="number"&&(e.skyGlow[1]+=d.y/a,e.skyGlowParY=ht)):(e.skyGlow[0]=(d.x-Math.floor(e.camF[0]*ht))/r,typeof d.y=="number"&&(e.skyGlow[1]=(d.y-Math.floor(e.camF[1]*ht))/a))}let M=e.darkMap,y=!!(M&&M.on&&M.data),T=Math.min(1,Math.max(0,wt(t.dark,0)*Math.max(0,wt(t.darkGain,1)))),I=y?T*M.mean:T,b=1-I;e.dark=T;let G=T;if(typeof t.darkFar=="number"){let ht=Math.min(1,Math.max(0,t.darkFar*Math.max(0,wt(t.darkFarGain,1)))),Pt=e.time[0],Ot=Pt-e.darkT;e.darkEnv!==t||!(Ot>=0)||Ot>1?e.darkNow=ht:Ot>0&&(e.darkNow+=(ht-e.darkNow)*(1-Math.exp(-Ot*Math.max(0,wt(t.darkFarRate,3.5)))),Math.abs(ht-e.darkNow)<.002&&(e.darkNow=ht)),e.darkT=Pt,e.darkEnv=t,G=Math.round(e.darkNow*500)/500}e.darkFar=G;let j=1-G,X=Math.min(1,Math.max(0,wt(t.darkAmbient,.6))),C=1-X*I;n&&(n.skyScale=b),e.darkU[0]=T,e.darkU[1]=X,e.darkU[2]=b,e.darkU[3]=y?1:0,Pn(e.giSkyL,x.sky,0,0,0),e.giSkyL[0]*=b,e.giSkyL[1]*=b,e.giSkyL[2]*=b;for(let ht=0;ht<3;ht++)e.ambNear0[ht]=e.ambNear[ht],e.ambFar0[ht]=e.ambFar[ht],e.sunColor0[ht]=e.sunColor[ht],e.farAmbNear[ht]=e.ambNear[ht]*j,e.farAmbFar[ht]=e.ambFar[ht]*j,e.farSun[ht]=e.sunColor[ht]*j,e.ambNear[ht]*=C,e.ambFar[ht]*=C,e.sunColor[ht]*=b,e.fogNear[ht]*=j,e.fogFar[ht]*=j;e.shaft[2]*=j,e.light[3]*=j;let Q=Math.max(0,wt(x.far,cp))*j*e.gi[0];Pn(e.giFar,x.sky,0,0,0),e.giFar[0]*=Q,e.giFar[1]*=Q,e.giFar[2]*=Q,e.giFar[3]=e.cls&&e.cls.far>=0?1:0;let O=t.frame&&(t.frame.length>=3?t.frame:t.frame.color);O&&O.length>=3?(Pn(e.frame,O,0,0,0),e.frame[3]=Math.min(.5,Math.max(.01,wt(t.frame.length>=3?void 0:t.frame.z,e.frameZ0??dn.frameZ)))):e.frame[3]=0;let S=g.streak||Ee,q=wt(g.intensity,.75)*.4;Pn(e.shaftCol,g.color,1,1,1),e.shaftCol[0]*=q,e.shaftCol[1]*=q,e.shaftCol[2]*=q,e.shaftCol[3]=Math.min(1,Math.max(0,wt(S.contrast,.26)));let H=c.farWellRange||Ee;e.shaftQ[0]=Math.max(0,Math.round(wt(g.levels,3))),e.shaftQ[1]=Math.max(.001,wt(g.levelTop,.9)),e.shaftQ[2]=wt(H[0],.05),e.shaftQ[3]=Math.max(wt(H[1],.35),e.shaftQ[2]+.001);let k=!!(t.shafts&&typeof t.shafts=="object"&&t.shafts.enabled!==!1);e.far[0]=k?Math.min(1,Math.max(0,wt(c.farWell,0))):0,!k&&wt(c.farWell,0)>0&&!fh&&(fh=!0,console.warn("[renderer] env.sun.farWell needs env.shafts (the well is the shaft haze): ignored, the far layers take the key everywhere. Light far planes without visible haze: shafts.intensity 0; shade part of a band: sun.farShadow + castKeyShade / paintKeyShade.")),e.far[1]=Math.max(.05,wt(t.litClamp,.7)),e.far[2]=Math.max(0,wt(w.mistFps,10)),e.far[3]=Math.min(1,Math.max(0,wt(w.form,0)));let A=c.farShadow;e.far2[0]=A==null||A===!1?0:1,e.far2[1]=Math.min(1,Math.max(0,typeof A=="number"?A:.15)),e.far2[2]=Math.min(1,Math.max(0,wt((t.ambient||Ee).form,0))),e.far2[3]=Math.min(1,Math.max(0,wt(w.hue,0))),e.misc[0]=Math.max(0,wt(g.sky,1)),e.misc[1]=Math.min(.5,Math.max(0,wt((t.lights||Ee).penumbra,0))),e.misc[2]=Math.min(1,Math.max(0,wt(c.farShadowAir,1))),e.misc[3]=Math.min(1,Math.max(0,wt(w.keepShade,0)));let z=t.occlusion||Ee,P=t.bloom||Ee;e.matK[1]=Math.min(1,Math.max(0,wt(z.fill,.6))),e.matK[2]=Math.min(1,Math.max(0,wt(z.key,.3))),e.matK[3]=P.enabled!==!1?Math.max(.05,wt(P.threshold,.95))*.98:0;let Y=t.warmCap;if(Y&&typeof Y=="object"){let ht=Y.ratio||Ee;e.warm[0]=Math.max(.05,wt(Y.clamp,.45)),e.warm[1]=Math.min(1,Math.max(.1,wt(Y.knee,.6))),e.warm[2]=wt(ht[0],1.15),e.warm[3]=wt(ht[1],1.6)}else e.warm[0]=1,e.warm[1]=1,e.warm[2]=0,e.warm[3]=0;let Z=t.lights||Ee,W=Z.steps||Ee;e.pt[0]=Z.enabled===!1?0:Math.max(0,wt(Z.k,3)),e.pt[1]=Math.max(.01,wt(Z.falloff,.55)),e.pt[2]=Math.max(.1,wt(Z.cutoff,2)),e.pt[3]=Math.min(16,Math.max(0,Math.round(wt(Z.budget,0))));for(let ht=0;ht<3;ht++){let Pt=W[ht];e.ptT[ht]=Pt?wt(Pt[0],uh[ht]):uh[ht],e.ptV[ht]=Pt?wt(Pt[1],hh[ht]):hh[ht]}e.ptOpt[0]=Math.min(1,Math.max(0,wt(Z.shadowMin,0))),e.ptOpt[1]=Math.max(.5,wt(Z.soak,28*i)),e.ptOpt[2]=Math.max(.25,wt(Z.shadow,6*i)),e.ptOpt[3]=Math.max(0,wt(Z.free,3*i)),e.ptN[0]=wt(Z.normal,.3),e.ptN[1]=Math.max(1,wt(Z.stride,2)),Pn(e.ptTint,Z.tint,1,1,1),Z.color&&Z.color.length>=3?(Pn(e.ptColor,Z.color,1,1,1),e.ptColor[3]=1):e.ptColor[3]=0,Pn(e.ptNear,Z.tintNear,1,1,1);let at=Z.spark||Ee;if(e.ptQ[0]=Math.round(wt(Z.levels,0)),e.ptQ[1]=Math.min(.95,Math.max(.05,wt(Z.fade,.4))),e.ptQ[2]=Math.min(1,Math.max(0,wt(at.self,.2))),e.ptQ[3]=0,e.spark[0]=e.pt[0]>0&&at.enabled!==!1?Math.max(0,wt(at.k,.5)):0,e.spark[1]=Math.max(.2,wt(at.reach,1.5)),e.spark[2]=Math.min(1,Math.max(0,wt(at.lit,.12))),e.spark[3]=0,t.actorLight&&t.actorLight.length>=3?(Pn(e.actor,t.actorLight,0,0,0),e.actor[3]=1):e.actor[3]=0,t.toe&&t.toe.length>=3){let ht=wt(t.toe[3],0);Pn(e.toe,t.toe,0,0,0),e.toe[3]=ht>0?1+Math.max(1.5,ht):1}else e.toe[3]=0;let L=Z.pool||Ee,R=Math.min(1,Math.max(0,(T-.05)/.25));e.pool[0]=e.pt[0]>0&&L.enabled!==!1?Math.max(0,wt(L.k,2.2))*(y?R>0?1:0:R*R*(3-2*R)):0,e.pool[1]=Math.max(.2,wt(L.reach,1.8)),e.pool[2]=Math.max(0,wt(L.min,.2)),e.pool[3]=L.own===!1?0:1,e.ptDith[0]=Math.min(1,Math.max(0,wt(Z.dither,.02))),e.ptDith[1]=Math.max(0,Math.round(wt(at.levels,3))),e.ptDith[2]=Math.min(1,Math.max(0,wt(at.dither,.1))),e.ptDith[3]=0;let $=Z.glow||Ee;e.glowL[0]=e.pt[0]>0?Math.max(0,wt($.k,1)):0,e.glowL[1]=Math.max(.1,wt($.reach,.6)),e.ptW[0]=Math.min(1,Math.max(0,wt(Z.wobble,.4))),e.ptW[1]=Math.min(1,Math.max(0,wt(at.wobble,.35))),e.ptW[2]=Math.min(2,wt(L.normal,.55)),e.ptW[3]=1/Math.max(2,wt(Z.wobbleScale,9*i)),e.poolQ[0]=Math.max(0,Math.round(wt(L.levels,0))),e.poolQ[1]=Math.min(1,Math.max(0,wt(L.dither,0))),e.poolQ[2]=Math.min(1,Math.max(0,wt(L.wobble,e.ptW[0]))),e.poolQ[3]=0,e.ptArrive=wt(Z.arrive,-1),e.ptBreath[0]=Math.min(.1,Math.max(0,wt(Z.breath,.02))),e.ptBreath[1]=e.ptBreath[0]>0?6.2831853*Math.floor(e.time[0]*10)/(10*Math.max(.5,Fo(t,wt(Z.breathPeriod,4.2)))):0;let K=o.ramp;if(e.skyLv[0]=e.cls&&e.cls.far>=0?Math.min(4,Math.max(0,Math.round(wt(o.levels,s.glow?3:0)))):0,e.skyLv[1]=Math.min(1,Math.max(0,wt(o.dither,.2))),e.skyLv[2]=Math.max(0,wt(o.radiusY,0)),e.skyLv[3]=K&&K.length>=e.skyLv[0]&&e.skyLv[0]>0?1:0,e.skyLv[3]>0)for(let ht=0;ht<4&&ht<K.length;ht++){let Pt=K[ht]||Ee;e.skyRamp[ht*3]=wt(Pt[0],0),e.skyRamp[ht*3+1]=wt(Pt[1],0),e.skyRamp[ht*3+2]=wt(Pt[2],0)}let ft=t.toeAlbedo;e.toe2[0]=ft&&ft.length>=2?Math.min(.9,Math.max(0,wt(ft[0],0))):0,e.toe2[1]=ft&&ft.length>=2?1/Math.max(1e-4,wt(ft[1],.05)):0,e.toe2[2]=Math.max(0,wt(w.emissiveCut,0)),e.toe2[3]=ft?Math.min(0,Math.max(-1,wt(ft[2],-1))):-1;for(let ht=0;ht<3;ht++){let Pt=ht===0?l.bg1:ht===1?l.bg2:l.bg3,Ot=ht*4;Pt&&Pt.length>=3?(e.ambL[Ot]=wt(Pt[0],0)*j,e.ambL[Ot+1]=wt(Pt[1],0)*j,e.ambL[Ot+2]=wt(Pt[2],0)*j,e.ambL[Ot+3]=1):e.ambL[Ot+3]=0}let bt=t.areaGlow||Ee,Nt=bt.enabled===!1?null:t.areas,Dt=Math.max(0,wt(bt.gain,1)),Ut=0;if(Nt&&Nt.length&&Dt>0){let ht=bt.color&&bt.color.length>=3?bt.color:sp,Pt=wt(bt.spread,1),Ot=Math.min(1,Math.max(0,wt(bt.wobble,.25)));for(let ct=0;ct<Nt.length&&Ut<Dr;ct++){let rt=Nt[ct];if(!rt||typeof rt.x!="number"||typeof rt.y!="number")continue;let Mt=typeof rt.level=="number"?Math.round(Math.min(1,Math.max(0,rt.level))*8)/8:1;if(!(Mt>0))continue;let F=Ut*4,et=(rt.shape??bt.shape)==="pool";e.area[F]=rt.x,e.area[F+1]=rt.y,et?(e.area[F+2]=Math.max(4,wt(rt.w,80*i)*.5*Pt),e.area[F+3]=Math.max(4,wt(rt.h,wt(rt.w,80*i))*.5)):(e.area[F+2]=Math.max(4,wt(rt.w,40*i)*.5*Pt),e.area[F+3]=Math.max(8,wt(rt.h,wt(bt.height,110*i))));let ot=rt.color&&rt.color.length>=3?rt.color:ht,tt=Dt*j*Math.max(0,wt(rt.gain,1))*Mt;e.areaCol[F]=ot[0],e.areaCol[F+1]=ot[1],e.areaCol[F+2]=ot[2],e.areaCol[F]*=tt,e.areaCol[F+1]*=tt,e.areaCol[F+2]*=tt,e.areaCol[F+3]=Math.min(1,Math.max(0,wt(rt.onMaterial,wt(bt.onMaterial,0)))),e.areaK[F]=et?1:0,e.areaK[F+1]=Math.min(1,Math.max(0,wt(rt.falloff,wt(bt.falloff,1)))),e.areaK[F+2]=et?Ot:0,e.areaK[F+3]=i===1?0:1/(9*i),Ut++}let V=bt.levels||Ee;e.areaLv[0]=wt(V[0],1),e.areaLv[1]=wt(V[1],.55),e.areaLv[2]=wt(V[2],.25)}e.areaCount=Ut;let Lt=t.rim,lt=Lt&&typeof Lt=="object"&&Lt.enabled!==!1?Math.max(0,wt(Lt.gain,1)):0;if(lt>0||Lt&&(wt(Lt.emissive,0)>0||wt(Lt.glow,0)>0)&&Lt.enabled!==!1){let ht=f,Pt=m;Lt.dir&&Lt.dir.length>=2&&(+Lt.dir[0]||+Lt.dir[1])&&(ht=+Lt.dir[0]||0,Pt=+Lt.dir[1]||0);let Ot=Math.max(Math.abs(ht),Math.abs(Pt),1e-6);e.rim[0]=0-Math.round(ht/Ot),e.rim[1]=0-Math.round(Pt/Ot),e.rim[2]=Math.min(4,Math.max(1,Math.round(wt(Lt.width,1)))),e.rim[3]=Lt.fg===!1?0:Lt.fg==="all"?2:1;let V=Lt.plane===!0;if(V){let Mt=Math.hypot(ht,Pt)||1,F=Math.min(4,Math.max(1,wt(Lt.width,js.width))),et=Math.round(F*Math.abs(ht)/Mt),ot=Math.round(F*Math.abs(Pt)/Mt);e.rimP[0]=ht>0?0-et:et,e.rimP[1]=Pt>0?0-ot:ot,e.rimP[2]=Math.min(24,Math.max(1,Math.round(wt(Lt.minThick,js.minThick*i)))),e.rimP[3]=0,e.rim[3]=Lt.fg===!0?1:Lt.fg==="all"?2:0}else e.rimP[0]=0,e.rimP[1]=0,e.rimP[2]=0,e.rimP[3]=0;let ct=Lt.color&&Lt.color.length>=3?Lt.color:c.color&&c.color.length>=3?c.color:lp;e.rimCol[0]=ct[0]*lt*j,e.rimCol[1]=ct[1]*lt*j,e.rimCol[2]=ct[2]*lt*j,e.rimCol[3]=1,e.rimK[0]=Math.max(0,wt(Lt.emissive,0)),e.rimK[1]=Math.max(0,wt(Lt.glow,0));let rt=V||Lt.line===!0||Lt.line!==!1&&(Lt.solid!==void 0||Lt.bloom!==void 0);e.rimK[2]=rt?1+Math.min(1,Math.max(0,wt(Lt.solid,V?js.solid:wh))):0,e.rimK[3]=rt&&Lt.bloom!==!0&&v.enabled!==!1?Math.max(.05,wt(v.threshold,.95))*.98:0}else e.rimCol[0]=0,e.rimCol[1]=0,e.rimCol[2]=0,e.rimCol[3]=0,e.rimK[0]=0,e.rimK[1]=0,e.rimK[2]=0,e.rimK[3]=0,e.rimP[2]=0;let Ct=w.layers||Ee;for(let ht=0;ht<3;ht++){let Pt=ht===0?Ct.bg1:ht===1?Ct.bg2:Ct.bg3,Ot=ht*4,V=Pt&&Pt.color;V&&V.length>=3?(e.fogL[Ot]=wt(V[0],0)*j,e.fogL[Ot+1]=wt(V[1],0)*j,e.fogL[Ot+2]=wt(V[2],0)*j,e.fogL[Ot+3]=1):e.fogL[Ot+3]=0,Pt&&typeof Pt.amount=="number"?(e.fogLK[Ot]=2,e.fogLK[Ot+1]=Math.min(1,Math.max(0,Pt.amount))):Pt&&typeof Pt.density=="number"?(e.fogLK[Ot]=1,e.fogLK[Ot+1]=Math.max(0,Pt.density)):(e.fogLK[Ot]=0,e.fogLK[Ot+1]=0)}e.post[0]=Math.max(0,wt(v.quant,.05)),e.post[1]=Math.min(1,Math.max(0,wt(_.ditherFar,0))),e.land[0]=Math.min(1,Math.max(0,wt(v.land,bh))),e.land[1]=Math.max(0,wt(v.landGain,_h)),e.land[2]=Math.max(0,wt(v.landMax,1.5))}function fp(t,e={}){let n=Math.max(16,Math.round(e.width??dh)),r=Math.max(16,Math.round(e.height??mh)),a=n+2*Br,i=r+2*Br,s=e.depth,o=s?typeof s.glsl=="string"&&s.Z?s:oi(s):dn,l=Object.freeze({width:a,height:i,depth:o,viewWidth:n,viewHeight:r,pad:Br}),c=U=>Number.isInteger(U)?U.toFixed(1):String(U),u=`${o.glsl}#define VIEW_W ${c(n)}
#define VIEW_H ${c(r)}
#define VIEW_HALF vec2(${c(n/2)}, ${c(r/2)})
`,f=e.letterbox??[.027,.031,.039],m=new Float32Array([f[0],f[1],f[2],1]),p=e.autoResize!==!1,x=e.subpixel!==!1,_=!!e.debugGL,w=e.nopasses,g=w===!0||w==="1"||w==="true"||w==="all",v=new Set(Array.isArray(w)?w.map(String):typeof w=="string"&&!g?w.split(",").map(U=>U.trim()):[]),h=U=>!(g||v.has(U)),d,M,y=new Fs;y.defaultZ=o.Z.ACTOR;let T=new _i,I=new vi(n,r),b,G,j,X,C,Q,O,S,q=null,H=e.passes||{},k=U=>({name:U,factory:H[U]===!1||H[U]===null?null:H[U]||$s[U],pass:null,failed:!1,white:rp[U]}),A={sun:k("sun"),gi:k("gi"),shafts:k("shafts"),bloom:k("bloom")},z=gh();z.frameZ0=o.frameZ;let P=Ee,Y=[],Z=e.quality??"high",W=new Float64Array(4),at=0,L=1,R=2,$=3,K=!1,ft=!1,bt=!1,Nt=e.profile!==!1,Dt=performance.now(),Ut=e.scale??0,Lt=0,lt=0,Ct=new Float32Array(2),ht=Math.max(0,Math.min(128,(e.guard??ph)|0)),Pt=null,Ot=new Set,V,ct=[],rt=[],Mt=Math.round((o.playMax+.02)*255),F=new Set,et={layer:null,zb:0};function ot(U,J){let mt=256,At=-1;for(let Ht=0;Ht<rt.length;Ht++){let Kt=rt[Ht],Me=Math.floor(U-Kt.x),re=Math.floor(J-Kt.y);if(Me<0||re<0||Me>=Kt.width||re>=Kt.height)continue;let zt=(re*Kt.width+Me)*4,ve=Kt.aux[zt];ve===0||ve>Mt||ve>=mt||(mt=ve,At=Kt.albedo[zt+3],et.layer=Kt,et.zb=ve)}return At}let tt=0;function nt(){let U=0,J=0,mt=-1;if(rt.length===0){oe.lightsInSolid=0;return}for(let At=0;At<ge;At++){let Ht=ae[At];!(Ht.intensity>0)||!(Ht.radius>0)||ot(Ht.x,Ht.y)<128||(U++,mt<0&&(mt=At),J=Math.imul(J^At+1,16777619),J=Math.imul(J^Math.round(Ht.x),16777619),J=Math.imul(J^Math.round(Ht.y),16777619))}oe.lightsInSolid=U,U>0&&J!==tt&&F.size<64&&ut(mt),tt=J}function ut(U){let J=[],mt=0;for(let At=U;At<ge;At++){let Ht=ae[At];if(!(Ht.intensity>0)||!(Ht.radius>0))continue;let Kt=ot(Ht.x,Ht.y);if(Kt<128)continue;let Me=Ht.name||`${Ht.kind}@${Math.round(Ht.x)},${Math.round(Ht.y)}`;F.has(Me)||(F.add(Me),mt++,J.length<4&&J.push(`${Ht.name?`"${Ht.name}"`:`#${At}`} (${["plain","point","spark","glow"][Ht.kind]||"plain"} at ${Math.round(Ht.x)},${Math.round(Ht.y)}: layer "${et.layer.name}", occ ${Kt}, z ${(et.zb/255).toFixed(2)})`))}mt!==0&&console.warn(`[renderer] ${mt} light(s) sit INSIDE a play-plane occluder: ${J.join(", ")}${mt>J.length?`, +${mt-J.length} more`:""}. Blocked in every direction, such a light shows a hard star-shaped core and leaves the wall round it dark. Back walls, panels and fixtures behind the actors take occ 0 \u2014 brush({ z: Z.WALL, occ: 0 }) before painting them (a parallax-1 layer starts at occ 255) \u2014 or move the light out of the solid (stats.lightsInSolid counts them).`)}let pt=!1;function _t(){if(pt||!P.palette)return;let U=P.lights,J=P.grade;if(!(U&&U.dither>rr.lights||J&&J.dither>rr.grade))return;pt=!0;let mt=_0(P);mt&&console.warn(`[renderer] ${mt}`)}let Gt=!1;function st(){let U=P.ambient?P.ambient.ceiling:void 0,J=typeof U=="number"&&U>0?U:Mh,mt=0;for(let Kt=0;Kt<ge;Kt++){let Me=ae[Kt];if(!(Me.intensity>0)||!(Me.radius>0))continue;let re=Ti(Me.color)*Me.intensity;re>mt&&(mt=re)}let At=Ti(z.ambNear),Ht=Ti(z.sunColor)+mt;if(!(Ht>1e-4)||!(At>J*Ht*1.02)){oe.ambientCeiling=0;return}oe.ambientCeiling=Math.round(At/Ht*100)/100,!(Gt||!U)&&(Gt=!0,console.warn(`[renderer] ambient ceiling: env.ambient.near (luma ${At.toFixed(3)}) is ${Math.round(100*At/Ht)} % of the key (sun + the strongest light, luma ${Ht.toFixed(3)}); past ${Math.round(J*100)} % the lit and the shaded side sit under one stop apart and the scene reads flat. Lower ambient.near (0.05\u20130.3 of the key) or raise the key; shade keeps its form through ambient.form and the toe, not through more fill (stats.ambientCeiling).`))}let Xt=1,N=1,B=new Float64Array(4),yt=new Uint32Array(B.buffer),jt=-1,Tt=-1,kt=!1,Et=!1,It=new Uint8Array(4),qt=e.shaftMarch===!0,Ft=!0,xt=null,$t=-1,Wt=!1,Yt=8,St=!1,Jt=null,le=e.skyMap!==!1,ue=-1,fe="",De=NaN,_e=0,xe=0,Re=!1,ze=!1,Qt=new Int32Array(10),Ie=new Int32Array(5),it=0,Bt=new Int32Array(4),Zt=Xa,ne=$f({tier:()=>Z,apply:(U,J)=>Hr(U,J)}),ae=[],ye=[],pe=[],ge=0,te={gAlbedo:null,gAux:null,gMat:null,matOn:!1,matTab:null,sun:null,gi:null,giDir:null,shafts:null,giRange:0},He=null,de=-1;function xn(U){if(He===U&&de===gs()||(He=U,de=gs(),!Sf()))return;let J=U&&U.grade||Ee,mt=[];wt(J.saturation,1)!==1&&mt.push(`grade.saturation ${J.saturation} shifts it (set 1, or paint the tone you want after the desaturation)`),wt(J.shoulder,.6)<.999&&wt(J.exposure,1)>1.5&&mt.push(`grade.exposure ${J.exposure} pushes it into the shoulder`),M.floatTargets||mt.push("no float render targets: bloom may still land on it"),U&&U.palette&&wt(J.dither,.03)>.2&&mt.push("a wide grade.dither does not touch it, but a tone that is not a palette entry snaps to the nearest one"),mt.length&&console.warn(`[renderer] an unlit material's fixed tone is not exact under this env: ${mt.join("; ")}.`)}let je,se,Vt={gl:null,caps:null,width:a,height:i,viewWidth:n,viewHeight:r,pad:Br,gAlbedo:null,gAux:null,scene:null,env:Ee,time:0,dt:0,frame:0,camera:{x:0,y:0},cameraF:{x:0,y:0},quality:Z,timer:null,lights:pe,sunTex:null,giTex:null,shaftsTex:null,fieldStatic:!1,sceneStatic:!1,sceneEmpty:!1,giFull:!1,guard:0,sceneWide:null,gAlbedoWide:null,skyMap:null},Te={gbuffer:0,extract:0,sun:0,gi:0,shafts:0,composite:0,fx:0,bloom:0,lut:0,ui:0,present:0,total:0},oe={frame:0,drawCalls:0,instances:0,batchInstances:0,fxInstances:0,uiInstances:0,lights:0,submitMs:Te,passMs:Te,gpuMs:null,giSkipped:"none",calibration:null,glErrors:0,contextLost:!1,scale:1,lutBuildMs:0,lightFreezes:0,lightFreezeCams:0,lightFreezeMs:0,restoreMs:[0,0],skyMap:{bakes:0,partial:0,views:0,done:0,ready:!1,tier:"",bytes:0},autoTier:"",gpuBytes:0,passesOff:[],points:0,pointCandidates:0,lightBudget:null,lightsInSolid:0,ambientCeiling:0,key:{sun:0,shadows:0,cast:0,cookie:0,drift:0,shafts:0,rim:0,farShadow:0,cloud:0,cookieFar:0}};function sn(){let U=oe.key,J=P.sun||Ee,mt=J.cookie||Ee,At=J.cast||Ee,Ht=P.shafts,Kt=J.enabled!==!1&&Ti(z.sunColor)>1e-4;U.sun=Kt?Math.round(Ti(z.sunColor)*1e3)/1e3:0,U.shadows=Kt&&wt(J.shadowLength,90)>0?Math.min(1,Math.max(0,wt(J.shadowStrength,1))):0,U.cast=Kt&&At.enabled!==!1&&wt(At.dist,160)>0?1:0,U.cookie=Kt?Math.min(1,Math.max(0,wt(mt.contrast,0))):0,U.drift=U.cookie>0?Math.abs(or(P,wt(mt.speed,0))):0,U.cloud=U.cookie>0&&mt.kind==="cloud"?1:0,U.cookieFar=U.cookie>0?Math.min(1,Math.max(0,wt(mt.far,0))):0,U.shafts=Ht&&typeof Ht=="object"&&Ht.enabled!==!1?Math.max(0,wt(Ht.intensity,.75)):0,U.rim=z.rimCol[3]>.5?z.rimP[2]>.5?3:z.rimK[2]>.5?2:1:0,U.farShadow=z.far2[0]}let Sn=new Set,Bn=new Set;function Wn(U,J=!1){if(U.pass=null,U.failed=!1,!(!J&&!h(U.name)||!U.factory)){try{if(U.pass=U.factory(d,M,l),!U.pass||typeof U.pass.render!="function")throw new Error("factory did not return a pass");typeof U.pass.setQuality=="function"&&U.pass.setQuality(Z)}catch(mt){U.pass=null,U.failed=!0,console.warn(`[renderer] ${U.name} pass could not be created \u2014 using a neutral texture.`,mt)}ce()}}function Mn(){oe.passesOff.length=0;for(let U of["sun","gi","shafts","bloom"])(!A[U].pass||A[U].failed||Ot.has(U))&&oe.passesOff.push(U)}function vn(){let U=A.gi.pass;U&&!A.gi.failed&&typeof U.resetHistory=="function"&&U.resetHistory();let J=A.bloom.pass;J&&!A.bloom.failed&&typeof J.resetHistory=="function"&&J.resetHistory(),jt=-1,Tt=-1}function un(){d.bindFramebuffer(d.FRAMEBUFFER,null),d.readPixels(0,0,1,1,d.RGBA,d.UNSIGNED_BYTE,It)}function aa(U){gn._frame(),gn._frame(),un();let J=performance.now();for(let At=0;At<U;At++)gn._frame();un();let mt=performance.now();return un(),(mt-J-(performance.now()-mt))/U}function jn(U){Z=U,Vt.quality=U;for(let At of["sun","gi","shafts","bloom"]){let Ht=A[At];if(Ht.pass&&!Ht.failed&&typeof Ht.pass.setQuality=="function")try{Ht.pass.setQuality(U)}catch(Kt){console.warn(`[renderer] ${At}.setQuality failed`,Kt)}}let J=A.gi.pass;!(U!=="low"&&J&&!A.gi.failed&&(typeof J.wantsGuard!="function"||J.wantsGuard(U)))&&!ft&&b&&(b.freeWide(),Pt&&(Pt.dispose(),Pt=null)),jt=-1,Tt=-1,St=!1}function Hr(U,J){if(jn(U),oe.autoTier=U,typeof gn.onAutoQuality=="function")try{gn.onAutoQuality(U,J)}catch(mt){console.warn("[renderer] onAutoQuality threw",mt)}}function Sr(){!ne.on||kt||ne.frame(performance.now())}function xo(U){ne.on&&ne.hold(U,performance.now())}function Vn(){ne.on&&ne.newScene(performance.now())}function ua(){if(Wt)return!0;if(he!==-1&&P===xt&&N===$t&&(oe.frame&15)!==0)return!1;xt=P,$t=N;let U=Ce();return U===he?!1:(he=U,!0)}function qe(){let U=Nt?performance.now():0,J=M1(Yt)===!0;if(Wt=J,!J){let mt=A.shafts.pass;if(mt&&!A.shafts.failed&&typeof mt.freezeRelease=="function")try{mt.freezeRelease()}catch{}}Nt&&(oe.lightFreezeMs=performance.now()-U),xo(8),St=!1}let Se=96,Oe=1,E=24,D=96;function dt(){let U=null;for(let J=0;J<Y.length;J++){let mt=Y[J],At=mt&&mt.parallax;mt&&(!At||At[0]===1&&At[1]===1)&&(!U||mt.name==="play")&&(U=mt)}return U&&(U.width|0)>0&&(U.height|0)>0?U:null}function gt(){let U=P.gi||Ee;return Math.round((wt(U.skyBelow,1)*7.9+wt(U.solidDepth,4)*.61+wt(U.sceneScale,1)*2.11+ht*.0131)*1e3)|0}function vt(U,J,mt,At){let Ht=Qt[2],Kt=Qt[3],Me=0,re=0,zt=Ht,ve=Kt;mt>0&&At>0&&(Me=Math.max(0,Math.floor(U)),re=Math.max(0,Math.floor(J)),zt=Math.min(Ht,Math.ceil(U+mt)),ve=Math.min(Kt,Math.ceil(J+At))),Ie[4]&&(Me=Math.min(Me,Ie[0]),re=Math.min(re,Ie[1]),zt=Math.max(zt,Ie[2]),ve=Math.max(ve,Ie[3])),Ie[0]=Me,Ie[1]=re,Ie[2]=zt,Ie[3]=ve,Ie[4]=1,it=oe.frame}function Rt(U,J=!1){let mt=A.gi.pass,At=Jt,Ht=le&&!!At&&At.ok&&!!mt&&!A.gi.failed&&!Ot.has("gi")&&typeof mt.bakeSky=="function";if(!Ht||Z==="low"||b.pending>0){if(!Ht&&At&&(At.map||At.building))At.cancel(),At.release(),ue=-1,xe=0,_e=0,Re=!1;else if(At&&At.building&&Z==="low"&&(At.cancel(),ue=-1,_e=xe,Re=!1,ze=!1,mt&&typeof mt.bakeSky=="function"))try{mt.bakeSky(null)}catch{}Vt.skyMap=null,oe.skyMap.ready=!1;return}let Kt=At,Me=(P.gi||Ee).sky;if(!Kt.building&&!(Me&&(Me[0]>0||Me[1]>0||Me[2]>0))){Vt.skyMap=null,oe.skyMap.ready=!1;return}if(ue!==N||xe>0&&_e>=xe&&(De!==gt()||Zt.indexOf(Z)>Zt.indexOf(fe))){let re=ue!==N;ue=N,Ie[4]=0;let zt=dt();if(Kt.cancel(),xe=0,_e=0,Re=!1,ze=!1,!zt||!Kt.begin(zt.x|0,zt.y|0,zt.width|0,zt.height|0,null,!re))Kt.release();else{let ve=zt.width|0,Ue=zt.height|0,bn=Math.max(0,ve-n),Ne=Math.max(0,Ue-r),kn=bn>0?Math.ceil(bn/(n-Se))+1:1,be=Ne>0?Math.ceil(Ne/(r-Se))+1:1;Qt[0]=zt.x|0,Qt[1]=zt.y|0,Qt[2]=ve,Qt[3]=Ue,Qt[4]=kn,Qt[5]=be,Qt[6]=kn>1?Math.max(1,Math.round(n-bn/(kn-1))):1,Qt[7]=be>1?Math.max(1,Math.round(r-Ne/(be-1))):1,xe=kn*be,Re=re,fe=Z,De=gt(),oe.skyMap.bakes++,oe.skyMap.views=xe,oe.skyMap.tier=Z}}else Ie[4]&&xe>0&&_e>=xe&&(U||oe.frame-it>=E)&&(Ie[4]=0,Kt.begin(Qt[0],Qt[1],Qt[2],Qt[3],null,!0)&&(_e=0,ze=!1,fe=Z,oe.skyMap.partial++));if(_e<xe&&Kt.building&&(U||!J)){let re=Qt[4],zt=Qt[5],ve=Math.max(0,Qt[2]-n),Ue=Math.max(0,Qt[3]-r),bn=typeof mt.wantsGuard!="function"||mt.wantsGuard(Z)?ht:0,Ne=z.camF[0],kn=z.camF[1],be=z.camI[0],Xn=z.camI[1],yn=z.gain[0],cn=z.gain[1];z.gain[0]=0,z.gain[1]=0;let In=U?xe:Oe,ba=!0;try{for(;_e<xe&&In>0;){let Qo=_e%re,ql=_e/re|0,_a=Qt[0]+(re>1?Math.round(Qo*ve/(re-1)):0),fr=Qt[1]+(zt>1?Math.round(ql*Ue/(zt-1)):0);if(_e++,ze){let va=_a-Qt[0],ka=fr-Qt[1];if(va>=Bt[0]+Bt[2]||va+n<=Bt[0]||ka>=Bt[1]+Bt[3]||ka+r<=Bt[1])continue}if(In--,z.camF[0]=_a,z.camF[1]=fr,z.camI[0]=_a,z.camI[1]=fr,b.render(z,null),bn>0){b.renderWide(z,null,bn);let va=b.wideTarget;(!Pt||Pt.target.width!==a+2*bn)&&(Pt&&Pt.dispose(),Pt=Ns(d,M,{width:a+2*bn,height:i+2*bn})),Pt.render(va.tex[0],va.tex[1],z,ye,0,bn),G.copyFrom(Pt.target,bn),Vt.sceneWide=Pt.texture,Vt.gAlbedoWide=va.tex[0],Vt.guard=bn}else G.render(b.albedo,b.aux,z,ye,0),Vt.sceneWide=null,Vt.gAlbedoWide=null,Vt.guard=0;Vt.gAlbedo=b.albedo,Vt.gAux=b.aux,Vt.scene=G.texture,Vt.env=P,Vt.camera.x=_a,Vt.camera.y=fr,Vt.cameraF.x=_a,Vt.cameraF.y=fr,Vt.quality=Z;let Kn=mt.bakeSky(Vt);if(!Kn){ba=!1;break}Kt.add(Kn.tex,Kn.dir,_a,fr,Qt[6],Qt[7]),oe.skyMap.done=_e}}catch(Qo){ba=!1,console.warn("[renderer] sky map bake failed \u2014 the GI pass traces the sky per frame.",Qo)}if(z.gain[0]=yn,z.gain[1]=cn,z.camF[0]=Ne,z.camF[1]=kn,z.camI[0]=be,z.camI[1]=Xn,Vt.camera.x=be,Vt.camera.y=Xn,Vt.cameraF.x=Ne,Vt.cameraF.y=kn,ce(),!ba)Kt.cancel(),Re&&Kt.release(),_e=xe,Re=!1,ze=!1,le=!1;else if(_e>=xe){Kt.finish(),Re=!1,ze=!1;try{mt.bakeSky(null)}catch{}}jt=-1,Tt=-1,xo(4),St=!1}Vt.skyMap=Kt.map,oe.skyMap.ready=!!Vt.skyMap,oe.skyMap.bytes=Kt.bytes}function ie(){let U=yf(t);d=U.gl,M=U.caps,Vt.gl=d,Vt.caps=M,_f(d,u),O=an(d,{width:1,height:1,data:new Uint8Array([255,255,255,255])}),S=an(d,{width:1,height:1,data:new Uint8Array([0,0,0,255])}),b=Qf(d,M,l),G=Ns(d,M,l),Pt=null,Jt=null;try{Jt=sh(d,M,l,{pad:Br})}catch(mt){console.warn("[renderer] sky map unavailable \u2014 the GI pass traces the sky per frame.",mt)}ue=-1,xe=0,_e=0,Re=!1,ze=!1,Ie[4]=0,Vt.skyMap=null,j=iu(d,M,l),X=Au(d,M,l),C=Ru(d,{width:n,height:r},l),Q=null,y.init(d),T.init(d,l),I.init(d),Wn(A.sun),Wn(A.gi),Wn(A.shafts),Wn(A.bloom),Mn(),q=e.gpuTiming&&M.timerExt?vf(d,M):null,oe.gpuMs=q?q.results:null;let J=typeof gn.onContextRestored=="function";b.setLayers(Y,J?{...V||Ee,restore:!0}:V),z.cls=b.classes,he=-1,N++,z.frz[2]=0,z.frzTex=null,Xt++,jt=-1,Tt=-1,te.gAlbedo=b.albedo,te.gAux=b.aux,te.gMat=b.mat,te.sun=O,te.gi=S,te.giDir=null,te.shafts=S,je=S,se=j.texture,bt=!1,ce()}function ce(){d.disable(d.BLEND),d.disable(d.DEPTH_TEST),d.disable(d.SCISSOR_TEST),d.disable(d.CULL_FACE),d.disable(d.STENCIL_TEST),d.depthMask(!1),d.colorMask(!0,!0,!0,!0),d.bindVertexArray(null),d.activeTexture(d.TEXTURE0)}let he=-1,nn=96,ln=1,wn=1,Er=[.45,.95],Ye=new Float64Array(1),ha=new Uint32Array(Ye.buffer),ee=(U,J)=>(Ye[0]=typeof J=="number"?J:J===!1?-1:J==null?-2:1,Math.imul(Math.imul(U^ha[0],16777619)^ha[1],16777619));function Ce(){let U=P.shafts||Ee,J=U.source||P.sky&&P.sky.glow||Ee,mt=U.streak||Ee,At=P.well||Ee,Ht=U.sources&&U.sources[0]||Ee,Kt=U.dir||P.sun&&P.sun.dir||Ee,Me=U.origin||Ee,re=U.color||Ee,zt=2166136261^N;zt=ee(zt,U.enabled),zt=ee(zt,U.intensity),zt=ee(zt,U.decay),zt=ee(zt,U.density),zt=ee(zt,U.zNear),zt=ee(zt,U.zFar),zt=ee(zt,U.zFrame),zt=ee(zt,U.occlusion),zt=ee(zt,U.midOcclusion),zt=ee(zt,U.softness),zt=ee(zt,U.sourceDepth),zt=ee(zt,U.farGain),zt=ee(zt,U.glowWeight),zt=ee(zt,U.skyLum),zt=ee(zt,U.noise),zt=ee(zt,U.mode==="radial"?1:0),zt=ee(zt,J.x),zt=ee(zt,J.y),zt=ee(zt,J.radius),zt=ee(zt,J.radiusY),zt=ee(zt,J.power),zt=ee(zt,Ht.worldX),zt=ee(zt,Ht.x),zt=ee(zt,Ht.y),zt=ee(zt,Ht.radius),zt=ee(zt,Ht.radiusY),zt=ee(zt,Ht.weight),zt=ee(zt,At.x),zt=ee(zt,At.y),zt=ee(zt,At.parallax),zt=ee(zt,Ht.worldY),zt=ee(zt,Kt[0]),zt=ee(zt,Kt[1]),zt=ee(zt,Me[0]),zt=ee(zt,Me[1]),zt=ee(zt,re[0]),zt=ee(zt,re[1]),zt=ee(zt,re[2]),zt=ee(zt,mt.scale),zt=ee(zt,mt.count),zt=ee(zt,mt.contrast),zt=ee(zt,U.peak),zt=ee(zt,U.peakNear),zt=ee(zt,(U.peakRange||Ee)[0]),zt=ee(zt,(U.peakRange||Ee)[1]);let ve=U.sources&&U.sources[1]||Ee;return zt=ee(zt,ve.worldX),zt=ee(zt,ve.worldY),zt=ee(zt,ve.x),zt=ee(zt,ve.y),zt=ee(zt,ve.radius),zt=ee(zt,ve.radiusY),zt=ee(zt,ve.weight),zt>>>0}let Qe=null,Na=!1,ra=-1,pn=-1,Ke=-1,En=0,Yn=-1,za=(U,J)=>{let mt=[];for(let At=0;At<U;At+=J)mt.push(At);return mt.push(U),mt},yo=(U,J)=>Math.round(U*J)>>1;function M1(U){let J=b.classes,mt=A.shafts,At=mt.pass,Ht=En>0&&Yn===N;if(En>0&&En--,Na||(Ke=N),Qe&&(Qe.epoch!==N||Qe.pass!==At)&&(Qe=null,he=Ce(),xt=P,$t=N),!At||mt.failed||Ot.has("shafts")||J.far<0||!At.canFreeze||!(J.farPar[0]>0)||!(J.farPar[1]>0)){Qe=null,ra=N,z.frz[2]=0,z.frzTex=null,z.frzBand.fill(0);return}let Kt=Qe;if(!Kt){let Kn=J.farPar[0],va=J.farPar[1],ka=At.outWidth,$n=At.outHeight,ur=Math.max(1,Math.round(2/Kn)),hr=Math.max(1,Math.round(2/va)),cs=Math.floor(J.camRange[0]/ur),fs=Math.floor(J.camRange[1]/hr),nf=cs>0&&fs>0,_1=Math.max(1,Math.ceil((cs+1)/(nf?16:nn))),v1=Math.max(1,Math.ceil((fs+1)/(nf?10:nn))),af=[];for(let wo=0;wo<J.count;wo++)(wo===J.world||J.kind[wo]===1&&J.z[wo]>o.bgStart-.02)&&af.push(wo);Kt={epoch:N,pass:At,ow:ka,oh:$n,bx:ur,by:hr,lx:za(cs,_1),ly:za(fs,v1),ids:af,camX1:cs*ur,camY1:fs*hr,ys:[],at:0,slices:0,tier:Z},pn!==N&&(z.frz[2]=0,z.frzTex=null,z.frzBand.fill(0))}let{ow:Me,oh:re,bx:zt,by:ve,lx:Ue,ly:bn,ids:Ne,camX1:kn,camY1:be}=Kt,Xn=Ue.length*bn.length,cn=!(U>0)||Na||Et||kt||!Ht?Xn:Math.min(Xn,Kt.at+(U|0)),In=z.camF[0],ba=z.camF[1],Qo=z.camI[0],ql=z.camI[1],_a=!0,fr=!1;try{for(Qe||(Kt.ys=At.freezeBegin(Ne.map(Kn=>({w:Me+yo(kn,J.px[Kn]),h:re+yo(be,J.py[Kn])}))),Qe=Kt);Kt.at<cn&&_a;Kt.at++){let Kn=Kt.at%Ue.length,va=Kt.at/Ue.length|0,ka=Ue[Kn]*zt,$n=bn[va]*ve;if(z.camF[0]=ka,z.camF[1]=$n,z.camI[0]=ka,z.camI[1]=$n,b.render(z,null),Vt.gAlbedo=b.albedo,Vt.gAux=b.aux,Vt.env=P,Vt.time=0,Vt.dt=0,Vt.camera.x=ka,Vt.camera.y=$n,Vt.cameraF.x=ka,Vt.cameraF.y=$n,Vt.quality=Kt.tier,!(At.render(Vt)instanceof WebGLTexture)){_a=!1;break}for(let hr=0;hr<Ne.length;hr++)At.freezeAdd(hr,yo(ka,J.px[Ne[hr]]),yo($n,J.py[Ne[hr]]));Kt.at===0&&Vt.shaftBeam&&z.frzBeam.set(Vt.shaftBeam)}if(Kt.slices++,_a&&Kt.at>=Xn){let Kn=P.shafts||Ee,va=[];for(let $n=0;$n<Ne.length;$n++)va.push(Ne[$n]===J.far?wt(Kn.peak,ln):wt(Kn.peakNear,wn));let ka=Kn.peakRange||Ee;At.freezeEnd(va,wt(ka[0],Er[0]),wt(ka[1],Er[1])),z.frzBand.fill(0);for(let $n=0;$n<Ne.length;$n++){let ur=Ne[$n]*4;z.frzBand[ur]=Kt.ys[$n],z.frzBand[ur+1]=Me+yo(kn,J.px[Ne[$n]]),z.frzBand[ur+2]=re+yo(be,J.py[Ne[$n]]),z.frzBand[ur+3]=1}fr=!0}}catch(Kn){_a=!1,console.warn("[renderer] light freeze failed \u2014 the shafts pass runs per frame.",Kn)}if(z.camF[0]=In,z.camF[1]=ba,z.camI[0]=Qo,z.camI[1]=ql,Vt.quality=Z,ce(),_a&&!fr)return!0;if(Qe=null,ra=N,!_a||!At.frozenTexture){z.frz[2]=0,z.frzTex=null,z.frzBand.fill(0);return}z.frzTex=At.frozenTexture,z.frz[0]=1/At.frozenWidth,z.frz[1]=1/At.frozenHeight,z.frz[2]=1,pn=N,oe.lightFreezes++,oe.lightFreezeCams=Xn}let Tl=-1,zr=null,as=null,Vr=0,rs=0,os=0,is=0,Wc=-1,Sl=0,ss=!1,El="",Hc=12,Ho=64,La=new Int32Array(Hc*4),tr=0,oa=new Int32Array(Ho*4),Mo=new Int32Array(Ho*4),Vo=new Int32Array(Ho*4),Lr=new Float32Array(Ho*4),zl=0;function Vc(){Yo=zl;for(let U=0;U<Yo;U++){let J=U*4,mt=Math.floor(Lr[J]-os),At=Math.floor(Lr[J+1]-is);oa[J]=mt,oa[J+1]=At,oa[J+2]=Math.ceil(Lr[J]+Lr[J+2]-os)-mt,oa[J+3]=Math.ceil(Lr[J+1]+Lr[J+3]-is)-At}}let Yo=0,Ll=0;function w1(U,J,mt,At,Ht){if(Sl++,U!==El||tr<0)return;if(tr>=Hc){tr=-1;return}let Kt=tr*4;La[Kt]=J|0,La[Kt+1]=mt|0,La[Kt+2]=At|0,La[Kt+3]=Ht|0,tr++}function Yc(U,J,mt,At,Ht){let Kt=zr,Me=U.albedo,re=U.aux,zt=Math.max(0,J),ve=Math.max(0,mt),Ue=Math.min(Vr,J+At),bn=Math.min(rs,mt+Ht);for(let Ne=ve;Ne<bn;Ne++)for(let kn=zt,be=(Ne*Vr+zt)*4,Xn=(Ne*Vr+zt)*2;kn<Ue;kn++,be+=4,Xn+=2)Kt[Xn]=re[be],Kt[Xn+1]=Me[be+3]}function Kc(U){let J=zr;for(let mt=0;mt<Yo;mt++){let At=mt*4,Ht=Math.max(0,oa[At]),Kt=Math.max(0,oa[At+1]),Me=Math.min(Vr,oa[At]+oa[At+2]),re=Math.min(rs,oa[At+1]+oa[At+3]);for(let zt=Kt;zt<re;zt++)for(let ve=Ht,Ue=(zt*Vr+Ht)*2;ve<Me;ve++,Ue+=2)J[Ue]=U,J[Ue+1]=255}Mo.set(oa),Ll=Yo}function g1(){let U=A.sun,J=U.pass;if(!J||U.failed||typeof J.setCasterMap!="function")return;let mt=dt(),At=mt&&mt.albedo&&mt.aux?mt:null,Ht=At?At.width|0:0,Kt=At?At.height|0:0,Me=Xt-Wc,re=Sl,zt=ss;if(Wc=Xt,Sl=0,ss=!1,!At||!(Ht>0&&Kt>0)||At.albedo.length<Ht*Kt*4||At.aux.length<Ht*Kt*4){J.setCasterMap(null),as=null,tr=0,El="",Ll=0;return}let ve=Ht*Kt,Ue=typeof J.objZByte=="number"?J.objZByte:108,bn=as===At.albedo&&Vr===Ht&&rs===Kt&&!!zr&&tr>=0&&Me===re&&typeof J.updateCasterMap=="function"&&J.hasCasterMap;try{if(bn){let Ne=zr;for(let be=0;be<tr;be++)Yc(At,La[be*4],La[be*4+1],La[be*4+2],La[be*4+3]);let kn=zt?Ll:0;for(let be=0;be<kn;be++)Yc(At,Mo[be*4],Mo[be*4+1],Mo[be*4+2],Mo[be*4+3]);Vo.set(Mo),zt&&Vc(),Kc(Ue);for(let be=0;be<tr;be++)J.updateCasterMap(Ne,Ht,La[be*4],La[be*4+1],La[be*4+2],La[be*4+3]);for(let be=0;be<kn;be++)J.updateCasterMap(Ne,Ht,Vo[be*4],Vo[be*4+1],Vo[be*4+2],Vo[be*4+3]);if(zt)for(let be=0;be<Yo;be++)J.updateCasterMap(Ne,Ht,oa[be*4],oa[be*4+1],oa[be*4+2],oa[be*4+3])}else{(!zr||zr.length<ve*2)&&(zr=new Uint8Array(ve*2)),Vr=Ht,rs=Kt,os=At.x||0,is=At.y||0,as=At.albedo,El=At.name||"";let Ne=At.albedo,kn=At.aux,be=zr;for(let Xn=0,yn=0,cn=0;Xn<ve;Xn++,yn+=4,cn+=2)be[cn]=kn[yn],be[cn+1]=Ne[yn+3];Vc(),Kc(Ue),J.setCasterMap(be,Ht,Kt,os,is)}}catch(Ne){console.warn("[renderer] world-space shadow mask failed \u2014 the sun pass marches the screen.",Ne);try{J.setCasterMap(null)}catch{}as=null}tr=0,ce()}let Fl=["gbuffer","extract","sun","gi","shafts","composite","fx","bloom","lut","ui","present"],Rl=0,Il=1,Ol=2,Nl=3,Dl=4,Cl=5,Pl=6,Ul=7,Bl=8,jl=9,Xl=10,Fa=new Float64Array(Fl.length),Ko=!1,$l=16;function Da(U){q&&q.begin(Fl[U]),Ko&&(W[R]=performance.now())}function Ca(U){if(Ko&&(Fa[U]=performance.now()-W[R]),q&&q.end(),_){let J=d.getError();J!==d.NO_ERROR&&J!==d.CONTEXT_LOST_WEBGL&&(oe.glErrors++,Sn.has(U)||(Sn.add(U),console.error(`[renderer] GL error 0x${J.toString(16)} after pass "${Fl[U]}"`)))}}function ls(U,J){let mt=U.white?O:S;if(!U.pass||U.failed||Ot.has(U.name))return mt;let At=mt;try{let Ht=J?U.pass.render(Vt,J):U.pass.render(Vt);if(!(Ht instanceof WebGLTexture))throw new Error("render() did not return a WebGLTexture");At=Ht}catch(Ht){U.failed=!0,Mn(),console.warn(`[renderer] ${U.name} pass failed \u2014 disabled, using a neutral texture.`,Ht)}return ce(),At}let Zo=null;if(p&&typeof ResizeObserver<"u"){Zo=new ResizeObserver(U=>{let J=U[U.length-1],mt=J.devicePixelContentBoxSize;if(mt&&mt[0])Lt=mt[0].inlineSize,lt=mt[0].blockSize;else{let At=window.devicePixelRatio||1,Ht=J.contentBoxSize&&J.contentBoxSize[0];Lt=Math.round((Ht?Ht.inlineSize:J.contentRect.width)*At),lt=Math.round((Ht?Ht.blockSize:J.contentRect.height)*At)}});try{Zo.observe(t,{box:"device-pixel-content-box"})}catch{Zo.observe(t)}}function b1(){if(!p)return;let U=Lt,J=lt;if(!(U>0&&J>0)){let mt=typeof window<"u"&&window.devicePixelRatio||1;U=Math.round((t.clientWidth||0)*mt),J=Math.round((t.clientHeight||0)*mt)}U>0&&J>0&&(t.width!==U||t.height!==J)&&(t.width=U,t.height=J)}let Zc=U=>{U.preventDefault(),ft=!0,oe.contextLost=!0,K=!1},Qc=()=>{try{let U=performance.now();ie(),ft=!1,oe.contextLost=!1;let J=performance.now();typeof gn.onContextRestored=="function"&&gn.onContextRestored(),oe.restoreMs[0]=J-U,oe.restoreMs[1]=performance.now()-J}catch(U){console.error("[renderer] could not rebuild GL resources after context restore",U)}};t.addEventListener("webglcontextlost",Zc),t.addEventListener("webglcontextrestored",Qc);function Jc(U,J){let mt=b.classes;switch(U){case"final":return X.render(se,je,te.gAux,z,mt,!0,J,te.gAlbedo);case"prelut":return X.render(se,je,te.gAux,z,mt,!1,J,te.gAlbedo);case"albedo":case"depth":case"normal":case"emissive":case"occluder":return X.renderDebug(U,te.gAlbedo,te.gAux,te.gAlbedo,mt,1,J);case"scene":return X.renderDebug("scene",te.gAlbedo,te.gAux,G.texture,mt,1,J);case"sun":return X.renderDebug("sun",te.gAlbedo,te.gAux,te.sun,mt,1,J);case"shadow":return X.renderDebug("shadow",te.gAlbedo,te.gAux,te.sun,mt,1,J);case"material":case"occlusion":return X.renderDebug(U,te.gAlbedo,te.gAux,te.gMat,mt,1,J);case"gi":return X.renderDebug("gi",te.gAlbedo,te.gAux,te.gi,mt,2,J);case"shafts":return X.renderDebug("shafts",te.gAlbedo,te.gAux,te.shafts,mt,2,J);case"bloom":return X.renderDebug("linear",te.gAlbedo,te.gAux,je,mt,1,J);case"hdr":return X.renderDebug("linear",te.gAlbedo,te.gAux,se,mt,1,J);case"fog":case"light":case"lightstops":case"haze":{let At=j.render(te,z,U==="fog"?wi.fog:U==="haze"?wi.haze:wi.light,j.scratch);return U==="light"?X.renderDebug("lightHatch",te.gAlbedo,te.gAux,At,mt,.5,J):U==="lightstops"?X.renderDebug("lightStops",te.gAlbedo,te.gAux,At,mt,1,J):X.renderDebug("linear",te.gAlbedo,te.gAux,At,mt,U==="haze"?2:1,J)}default:return Bn.has(U)||(Bn.add(U),console.warn(`[renderer] unknown debugView "${U}" \u2014 showing final`)),X.render(se,je,te.gAux,z,mt,!0,J,te.gAlbedo)}}let tf=U=>U==="final"||U==="prelut"||!xh.includes(U),ef=null,gn={canvas:t,get gl(){return d},get caps(){return M},width:n,height:r,bufWidth:a,bufHeight:i,depth:o,batch:y,fx:T,ui:I,debugView:"final",stats:oe,ctx:Vt,camera:{x:0,y:0},time:0,get quality(){return Z},get layout(){return C.layout},setEnvironment(U){P=U||Ee},get environment(){return P},frameLights(){let U=["pool","point","spark","glow"],J=[];for(let mt=0;mt<ge;mt++){let At=ae[mt];J.push({name:At.name,x:At.x,y:At.y,radius:At.radius,kind:U[At.kind]||"pool",intensity:At.intensity,color:[At.color[0],At.color[1],At.color[2]]})}return J},setLayers(U,J){Y=U||[],V=J,rt.length=0,F.clear(),tt=0,Gt=!1;let mt=z.playExt;mt[0]=mt[1]=jr,mt[2]=mt[3]=-jr;for(let Kt of Y){let Me=Kt&&Kt.parallax,re=Kt?Kt.width|0:0,zt=Kt?Kt.height|0:0;if(!Kt||Me&&(Me[0]!==1||Me[1]!==1)||re<=0||zt<=0)continue;let ve=Kt.x|0,Ue=Kt.y|0;ve<mt[0]&&(mt[0]=ve),Ue<mt[1]&&(mt[1]=Ue),ve+re-1>mt[2]&&(mt[2]=ve+re-1),Ue+zt-1>mt[3]&&(mt[3]=Ue+zt-1)}mt[2]<mt[0]&&(mt[0]=mt[1]=-jr,mt[2]=mt[3]=jr);for(let Kt of Y)!Kt||!Kt.aux||!Kt.albedo||!Kt.parallax||Kt.parallax[0]!==1||Kt.parallax[1]!==1||J&&J.keep&&J.keep.indexOf(Kt.name)<0||rt.push(Kt);let At=J&&J.keep?J.keep:null,Ht=Y.length!==ct.length;for(let Kt=0;Kt<Y.length&&!Ht;Kt++){let Me=Y[Kt],re=ct[Kt];(!Me||Me!==re&&Me.albedo!==re)&&(Ht=!0)}ct.length=0;for(let Kt=0;Kt<Y.length;Kt++){let Me=Y[Kt];ct.push(Me?!At||At.indexOf(Me.name)>=0?Me.albedo:Me:null)}ft||b.setLayers(Y,J),Xt++,Ht&&(N++,z.darkEnv=null),Ht?(vn(),Vn()):vt(0,0,0,0),St=!1},get layersPending(){return ft?0:b.pending},get layerStats(){return b.stats},updateLayerRect(U,J,mt,At,Ht){if(ft)return!1;w1(U,J,mt,At,Ht);let Kt=dt();return Kt&&Kt.name===U&&vt(J,mt,At,Ht),Xt++,b.updateLayerRect(U,J,mt,At,Ht)},setScreenShake(U,J){Ct[0]=+U||0,Ct[1]=+J||0},setZoom(U,J,mt){C.setZoom(U,J,mt)},get zoom(){return C.zoom},setDarkMap(U,J,mt,At){let Ht=z.darkMap;if(U|=0,J|=0,!mt||!(U>0&&J>0)||mt.length<U*J)return gn.clearDarkMap(),!1;let Kt=U*J,Me=0;for(let re=0;re<Kt;re++)Me+=mt[re];return Ht.cols=U,Ht.rows=J,Ht.data=mt,Ht.x=At?wt(At.x,0):0,Ht.y=At?wt(At.y,0):0,Ht.tile=At?Math.max(1,wt(At.tile,8)):8,Ht.mean=Me/(255*Kt),Ht.on=!0,Ht.version++,St=!1,!0},clearDarkMap(){let U=z.darkMap;!U.on&&!U.data||(U.on=!1,U.data=null,U.mean=1,U.version++,St=!1)},get darkMap(){return z.darkMap.on?z.darkMap:null},setCasterRects(U,J){let mt=U?Math.max(0,Math.min(Ho,Math.min(J===void 0?1/0:J|0,U.length/4|0))):0,At=mt===zl;for(let Ht=0;Ht<mt*4&&At;Ht++)Lr[Ht]!==Math.fround(+U[Ht])&&(At=!1);if(At)return mt;for(let Ht=0;Ht<mt*4;Ht++)Lr[Ht]=+U[Ht];return zl=mt,ss=!0,St=!1,mt},onContextRestored:null,begin(U,J){z.camF[0]=+U.x||0,z.camF[1]=+U.y||0,z.camI[0]=Math.floor(z.camF[0]),z.camI[1]=Math.floor(z.camF[1]),W[L]=W[at],W[at]=J!==void 0?J:(performance.now()-Dt)/1e3,z.time[0]=W[at],gn.camera.x=z.camF[0],gn.camera.y=z.camF[1],gn.time=W[at],Vt.camera.x=z.camI[0],Vt.camera.y=z.camI[1],Vt.cameraF.x=z.camF[0],Vt.cameraF.y=z.camF[1],Vt.time=W[at],Vt.dt=W[at]-W[L],y.clear().resetStyle(),T.clear().resetStyle(),I.clear(),ge=0,K=!0},addLight(U){if(ge>=Os)return;let J=ae[ge];J||(J=ae[ge]={x:0,y:0,color:new Float32Array(3),intensity:1,radius:64,kind:0,soft:!1,aspect:1,gi:1,important:!1,name:""},ye[ge]={x:0,y:0,color:J.color,intensity:1,radius:64,kind:0,soft:!1,aspect:1,gi:1,important:!1,name:""}),J.important=!!U.important,J.name=typeof U.name=="string"?U.name:"",J.x=U.x,J.y=U.y,J.intensity=wt(U.intensity,1),J.radius=wt(U.radius,64*Ve(n,r)),J.soft=!!U.soft,J.aspect=Math.min(8,Math.max(.125,wt(U.aspect,1))),J.gi=Math.min(4,Math.max(0,wt(U.gi,1)));let mt=U.kind;J.kind=mt==="point"||mt===1?1:mt==="spark"||mt===2?2:mt==="glow"||mt===3?3:0,Pn(J.color,U.color,1,1,1),ge++},end(){if(!K||ft||d.isContextLost()){K=!1;return}K=!1,St=!1,gn._frame(),Sr()},_frame(){Ko=Nt&&($l<=1||oe.frame%$l===0),Ko&&(W[$]=performance.now());let U=z.camI[0],J=z.camI[1];b1(),Xs(P,z,Vt,n,r),ce();let mt=0,At=!1;b.pending===0?(ua()&&(qe(),At=!0),Tl!==Xt&&(At=!0),(Tl!==Xt||ss)&&(Tl=Xt,g1())):(z.frz[2]=0,he=-1),Rt(Et||kt,At),Da(Rl),mt+=b.render(z,y),Ca(Rl);for(let yn=0;yn<ge;yn++){let cn=ae[yn],In=ye[yn];In.x=cn.x-U+Br,In.y=cn.y-J+Br,In.intensity=cn.intensity,In.radius=cn.radius,In.kind=cn.kind,In.soft=cn.soft,In.aspect=cn.aspect,In.gi=cn.gi,In.important=cn.important,In.name=cn.name}for(nt(),st(),_t(),sn(),pe.length>ge&&(pe.length=ge);pe.length<ge;)pe.push(ye[pe.length]);Da(Il);let Ht=!!A.gi.pass&&!A.gi.failed&&!Ot.has("gi"),Kt=Ht&&Z!=="low"&&(typeof A.gi.pass.wantsGuard!="function"||A.gi.pass.wantsGuard(Z))?ht:0,Me=0;if(Kt>0){mt+=b.renderWide(z,y,Kt);let yn=b.wideTarget;(!Pt||Pt.target.width!==a+2*Kt)&&(Pt&&Pt.dispose(),Pt=Ns(d,M,{width:a+2*Kt,height:i+2*Kt})),mt+=Pt.render(yn.tex[0],yn.tex[1],z,ye,ge,Kt),G.copyFrom(Pt.target,Kt),Me=Pt.lightsDrawn,Vt.sceneWide=Pt.texture,Vt.gAlbedoWide=yn.tex[0],Vt.guard=Kt}else{let yn=Z==="low"&&Ht&&typeof A.gi.pass.lowPool=="function"&&A.gi.pass.lowPool();mt+=G.render(te.gAlbedo,te.gAux,z,ye,yn?0:ge),Me=yn?ge:G.lightsDrawn,Vt.sceneWide=null,Vt.gAlbedoWide=null,Vt.guard=0}Ca(Il);let re=2166136261,zt=2166136261;re=Math.imul(re^U,16777619),re=Math.imul(re^J,16777619),re=Math.imul(re^Xt,16777619),re=Math.imul(re^Kt,16777619),re=Math.imul(re^b.scrollHash(z.camF),16777619),re=Math.imul(re^y.hash(),16777619),B[0]=z.gain[0],B[1]=z.gain[1],B[2]=z.lightGain,B[3]=ge;for(let yn=0;yn<8;yn++)re=Math.imul(re^yt[yn],16777619);for(let yn=0;yn<ge;yn++){let cn=ye[yn];B[0]=cn.x,B[1]=cn.y,B[2]=cn.radius,B[3]=cn.intensity>0?1:0;for(let ba=0;ba<8;ba++)re=Math.imul(re^yt[ba],16777619);let In=cn.intensity*(cn.gi??1)*(cn.soft?-1:1);B[0]=cn.color[0]*In,B[1]=cn.color[1]*In,B[2]=cn.color[2]*In;for(let ba=0;ba<6;ba++)zt=Math.imul(zt^yt[ba],16777619)}re&=1073741823,zt&=1073741823,Vt.fieldStatic=!kt&&re===jt,Vt.sceneStatic=Vt.fieldStatic&&zt===Tt,jt=re,Tt=zt,Vt.sceneEmpty=!kt&&Me===0&&!y.hasEmissive&&!b.emissiveInView(z.camF,Kt),Vt.giFull=Et,Vt.gAlbedo=te.gAlbedo,Vt.gAux=te.gAux,Vt.scene=G.texture,Vt.env=P,Vt.time=W[at],Vt.dt=W[at]-W[L],Vt.frame=oe.frame,Vt.camera.x=U,Vt.camera.y=J,Vt.cameraF.x=z.camF[0],Vt.cameraF.y=z.camF[1],Vt.quality=Z,Da(Ol),te.sun=ls(A.sun),Ca(Ol),Vt.sunTex=te.sun,Da(Nl),te.gi=ls(A.gi),Ca(Nl),Vt.giTex=te.gi;let ve=A.gi.pass&&!A.gi.failed?A.gi.pass.directionTex:null;te.giDir=ve instanceof WebGLTexture?ve:null;let Ue=A.gi.pass&&!A.gi.failed&&te.gi!==S?A.gi.pass.encoding:null;te.giRange=Ue&&Ue.type==="sqrt"?Ue.range|0:0,Da(Dl);let bn=z.frz[2]>.5&&!!z.frzTex&&!Ot.has("shafts"),Ne=A.shafts.pass,kn=qt||b.classes.far<0||!Ne||!Ne.canFreeze;te.shafts=bn?z.frzTex:kn?ls(A.shafts):S,te.frozen=bn,Ca(Dl),Vt.shaftsTex=te.shafts,Da(Cl),te.matOn=b.hasMat||gs()>1,te.matOn&&xn(P),se=j.render(te,z),mt++,Ca(Cl),Da(Pl),te.dark=j.dark,te.matTab=te.matOn?j.materials:null,T.flush(j.target,te,z)>0&&mt++,Ca(Pl),Da(Ul),je=Z==="low"&&!Ft?S:ls(A.bloom,se),Ca(Ul),Da(Bl);let be=Jc(gn.debugView,X.target);mt++,Ca(Bl),Da(jl),I.flush()>0&&mt++,Ca(jl),Da(Xl),C.render(be,tf(gn.debugView)?I.target.tex[0]:null,b.classes,d.drawingBufferWidth,d.drawingBufferHeight,Ut,m,x,Ct),mt++,Ca(Xl);let Xn=A.gi.pass;oe.giSkipped=Xn&&!A.gi.failed&&!Ot.has("gi")&&Xn.debug?Xn.debug.stats.skipped:"none",q&&q.poll(),bt=!0,oe.frame++,oe.drawCalls=mt,oe.batchInstances=y.lastCount,oe.fxInstances=T.lastCount,oe.uiInstances=I.lastCount,oe.instances=y.lastCount+T.lastCount+I.lastCount,oe.lights=ge,oe.points=j.pointStats.used,oe.pointCandidates=j.pointStats.candidates,oe.lightBudget=j.pointStats,oe.gpuBytes=gf(d),oe.scale=C.layout.scale,Ko&&(Te.gbuffer=Fa[Rl],Te.extract=Fa[Il],Te.sun=Fa[Ol],Te.gi=Fa[Nl],Te.shafts=Fa[Dl],Te.composite=Fa[Cl],Te.fx=Fa[Pl],Te.bloom=Fa[Ul],Te.lut=Fa[Bl],Te.ui=Fa[jl],Te.present=Fa[Xl],Te.total=performance.now()-W[$])},capture(U){let J=new Uint8Array(n*r*4);if(ft||!bt)return{width:n,height:r,data:J};let mt=U??gn.debugView;ce();let At=mt===gn.debugView?X.texture:Jc(mt,X.scratch);return Q||(Q=ke(d,{width:n,height:r,attachments:[{}]})),C.compose(At,tf(mt)?I.target.tex[0]:null,b.classes,Q),d.readPixels(0,0,n,r,d.RGBA,d.UNSIGNED_BYTE,J),d.bindFramebuffer(d.FRAMEBUFFER,null),{width:n,height:r,data:J}},captureDataURL(U,J=1){return gn.captureSettle&&!St&&!ft&&bt&&!d.isContextLost()&&gn.settle(),vh(gn.capture(U),J,ef||(ef=document.createElement("canvas")))},setQuality(U){ne.set(!1),jn(U)},setAutoQuality(U){if(!U){ne.set(!1);return}ne.set(U,performance.now());let J=Zt.indexOf(Z);M&&M.software&&J>ne.floorIndex?Hr(Zt[ne.floorIndex],"software"):J<ne.floorIndex?jn(Zt[ne.floorIndex]):J>ne.ceilIndex&&jn(Zt[ne.ceilIndex]),oe.autoTier=Z},get autoQuality(){return ne.on?ne.info(Z):null},noteHidden(){ne.hidden()},onAutoQuality:null,captureSettle:!0,get shaftMarch(){return qt},set shaftMarch(U){qt=!!U,he=-1},get lowBloom(){return Ft},set lowBloom(U){Ft=!!U},get skyPending(){return Re&&_e<xe},finishSky(){return ft||!b||d.isContextLost()||b.pending>0?!1:(Xs(P,z,Vt,n,r),Rt(!0),!!Vt.skyMap)},get skyMapEnabled(){return le},set skyMapEnabled(U){le=!!U,ue=-1,jt=-1,Tt=-1,St=!1},get scrollClasses(){return ft||!b?[]:b.scrollClasses()},get lightPending(){return En=3,Yn=N,Wt||!ft&&!!b&&(b.pending>0||ra!==N)},finishLight(){if(ft||!b||d.isContextLost()||b.pending>0||Ke!==N)return!1;if(Xs(P,z,Vt,n,r),ce(),Wt||ua()){Na=!0;try{qe()}finally{Na=!1}ce()}return!Wt},get freezeQuality(){return Z},setPassEnabled(U,J){let mt=A[U];if(!mt)return!1;let At=!!mt.pass&&!mt.failed&&!Ot.has(U);return J?(Ot.delete(U),!mt.pass&&!mt.failed&&!ft&&Wn(mt,!0)):Ot.add(U),(!!mt.pass&&!mt.failed&&!Ot.has(U))===At||(jt=-1,Tt=-1,St=!1,U==="shafts"&&(he=-1,z.frz[2]=0),U==="gi"&&(ue=-1),Mn()),!0},passEnabled(U){let J=A[U];return!!J&&!!J.pass&&!J.failed&&!Ot.has(U)},passObject(U){let J=A[U];return J&&J.pass&&!J.failed?J.pass:null},bench(U){let J=Math.max(2,(U&&U.frames||40)&-2),mt=Math.max(1,U&&U.rounds||3),At=["gi","sun","shafts","bloom"],Ht={frames:J,rounds:mt,quality:Z,guard:ht,total:0,base:0,gi:0,sun:0,shafts:0,bloom:0};if(ft||d.isContextLost())return Ht;let Kt=At.map(ve=>Ot.has(ve)),Me=()=>{At.forEach((ve,Ue)=>{Kt[Ue]?Ot.add(ve):Ot.delete(ve)})},re=new Float64Array(At.length+2).fill(1/0);kt=!0;try{for(let ve=0;ve<mt;ve++){Me(),re[0]=Math.min(re[0],aa(J));for(let Ue=0;Ue<At.length;Ue++)Me(),Ot.add(At[Ue]),re[1+Ue]=Math.min(re[1+Ue],aa(J));for(let Ue of At)Ot.add(Ue);re[At.length+1]=Math.min(re[At.length+1],aa(J))}}finally{Me(),kt=!1,jt=-1,Tt=-1}let zt=ve=>Math.round(ve*1e3)/1e3;return Ht.total=zt(re[0]),Ht.base=zt(re[At.length+1]),Ht.gi=zt(re[0]-re[1]),Ht.sun=zt(re[0]-re[2]),Ht.shafts=zt(re[0]-re[3]),Ht.bloom=zt(re[0]-re[4]),Ht},async calibrate(U){let J=U&&U.budgetMs||8,mt=Math.max(2,(U&&U.frames||24)&-2),At=U&&U.gapMs!=null?Math.max(0,+U.gapMs||0):60,Ht=U&&U.tiers||["high","med","low"],Kt=Z,Me={budgetMs:J,pick:Kt};if(ft||d.isContextLost()||!Ht.length)return Kt;let re=Ht[Ht.length-1],zt=!!(M&&M.software)&&!(U&&U.measure===!0);zt&&(Me.software=!0),kt=!0;try{for(let Ue of zt?[]:Ht){jn(Ue),gn._frame(),un();let bn=performance.now();gn._frame(),un();let Ne=performance.now()-bn;if(Ne<J*6&&(Ne=aa(4)),Ne<J*4){Ne=1/0;for(let kn=0;kn<3&&(Ne=Math.min(Ne,aa(mt)),!(Ne<J*.6||ft||d.isContextLost()));kn++)kt=!1,await new Promise(be=>setTimeout(be,At)),kt=!0}if(Me[Ue]=Math.round(Ne*100)/100,Ne<J){re=Ue;break}if(ft||d.isContextLost())break}}finally{kt=!1,jt=-1,Tt=-1}Me.pick=re,oe.calibration=Me;let ve=!(U&&U.apply===!1);return jn(ve?re:Kt),ve&&U&&U.auto?gn.setAutoQuality({floor:Ht[Ht.length-1],ceil:Ht[0]}):ve&&ne.set(!1),re},settle(U=8,J=!0){if(ft||d.isContextLost())return 0;J&&vn(),Et=!0;try{for(let mt=0;mt<U;mt++)gn._frame()}finally{Et=!1}return St=U>=8&&J,U},setGuardBand(U){ht=Math.max(0,Math.min(128,U|0)),ht===0&&!ft&&(b.freeWide(),Pt&&(Pt.dispose(),Pt=null)),jt=-1,Tt=-1},get guardBand(){return ht},setProfile(U,J){Nt=!!U,J!==void 0&&($l=Math.max(1,J|0))},setScale(U){Ut=U>0?U:0},preloadPalette(U,J){let mt=()=>{if(ft)return;let At=X.resolve(U);At&&(oe.lutBuildMs=At.buildMs)};if(J&&J.async)return Uf(U,J).then(mt);mt()},clientToView(U,J){let mt=t.getBoundingClientRect(),At=C.layout,Ht=mt.width>0?t.width/mt.width:1,Kt=mt.height>0?t.height/mt.height:1;return{x:((U-mt.left)*Ht-At.x)/At.scale,y:((J-mt.top)*Kt-At.y)/At.scale}},get contextLost(){return ft},dispose(){if(t.removeEventListener("webglcontextlost",Zc),t.removeEventListener("webglcontextrestored",Qc),Zo&&Zo.disconnect(),!ft){for(let U of["sun","gi","shafts","bloom"]){let J=A[U];if(J.pass&&typeof J.pass.dispose=="function")try{J.pass.dispose()}catch{}}y.dispose(),T.dispose(),I.dispose(),b.dispose(),G.dispose(),j.dispose(),X.dispose(),C.dispose(),Pt&&Pt.dispose(),Jt&&(Jt.dispose(),Jt=null),q&&typeof q.dispose=="function"&&q.dispose(),Q&&Q.dispose(),d.deleteTexture(O),d.deleteTexture(S)}}};return ie(),gn}function vh(t,e=1,n){let r=n||document.createElement("canvas"),a=Math.max(1,Math.round(e));if(r.width=t.width,r.height=t.height,r.getContext("2d").putImageData(new ImageData(new Uint8ClampedArray(t.data.buffer,t.data.byteOffset,t.data.length),t.width,t.height),0,0),a===1)return r.toDataURL("image/png");let s=document.createElement("canvas");s.width=t.width*a,s.height=t.height*a;let o=s.getContext("2d");return o.imageSmoothingEnabled=!1,o.drawImage(r,0,0,s.width,s.height),s.toDataURL("image/png")}var Br,jr,dh,mh,ph,xh,yh,$s,rp,ip,wt,Pn,Ee,Mh,sp,lp,wh,js,Ti,fh,uh,hh,cp,bh,_h,B0=tn(()=>{Zn();Qn();Lo();u0();fn();Qr();pr();au();p0();h0();w0();Tu();Cr();me();k0();Iu();F0();O0();lh();D0();U0();Cr();Br=1,jr=1<<29,dh=640,mh=360,ph=48,xh=Object.freeze(["final","prelut","albedo","depth","normal","emissive","occluder","scene","sun","gi","shafts","fog","light","lightstops","hdr","bloom","haze","material","occlusion","shadow"]),yh=Object.freeze(["sun","gi","shafts","bloom"]),$s={sun:L0,gi:Us,shafts:N0,bloom:P0},rp={sun:!0,gi:!1,shafts:!1,bloom:!1};ip=t=>$s[t]??null,wt=(t,e)=>typeof t=="number"&&t===t?t:e,Pn=(t,e,n,r,a)=>{e&&e.length>=3?(t[0]=e[0],t[1]=e[1],t[2]=e[2]):(t[0]=n,t[1]=r,t[2]=a)},Ee=Object.freeze({}),Mh=.5,sp=Object.freeze([.2,.2,.2]),lp=Object.freeze([1,1,1]),wh=.5,js=Object.freeze({width:2,minThick:10,solid:.3}),Ti=t=>.2126*t[0]+.7152*t[1]+.0722*t[2],fh=!1;uh=[.635,.32,.15],hh=[1.1,.42,.15],cp=.55,bh=.85,_h=4});var Wl={version:1,size:[240,480],scene:[240,480],start:[.5,.92],seed:1,tones:"local",source:{kind:"brief"},palette:{colors:[197662,659245,1317693,2107465,3028565,7563333,11707772,16115384,16775373,16775376,461865,1317949,2305106,3423843,4673908,1380139,2564161,3814232,5130348,6512e3,6291462,8912928,11739962,13979996,16218752,1382436,2632763,4014418,5527656,7040895,725290,1778239,2897238,4213097,5529213,922937,2107987,3358830,4872324,6516891,4004871,6042911,8212792,10186840,12226682,2100505,3481132,4862016,6178132,7559785,6684689,9643823,12733006,15300214,16753055,7287552,10706176,14256683,16760173,16771231,4399872,6701082,9068342,11305563,13543042,18238,28516,3512716,7127990,10481633,7677440,11095808,14711327,16755811,16769181,330016,988720,1844290,2831184,3883871,396324,1186359,2107978,3226458,4344938],ramps:{r1:[197662,659245,1317693,2107465,3028565],r2:[7563333,11707772,16115384,16775373,16775376],r3:[461865,1317949,2305106,3423843,4673908],r4:[1380139,2564161,3814232,5130348,6512e3],r5:[6291462,8912928,11739962,13979996,16218752],r6:[1382436,2632763,4014418,5527656,7040895],r7:[725290,1778239,2897238,4213097,5529213],r8:[922937,2107987,3358830,4872324,6516891],r9:[4004871,6042911,8212792,10186840,12226682],r10:[2100505,3481132,4862016,6178132,7559785],r11:[6684689,9643823,12733006,15300214,16753055],r12:[7287552,10706176,14256683,16760173,16771231],r13:[4399872,6701082,9068342,11305563,13543042],r14:[18238,28516,3512716,7127990,10481633],r15:[7677440,11095808,14711327,16755811,16769181],r16:[330016,988720,1844290,2831184,3883871],r17:[396324,1186359,2107978,3226458,4344938]}},planes:[{name:"fore",depth:-1,value:[19,37]},{name:"play",depth:0,value:[26,78]},{name:"mid",depth:.5,value:[27,58]},{name:"far",depth:1,value:[23,39]},{name:"sky",depth:1,value:[16,100]}],shapes:[{id:"night-sky",plane:"sky",role:"mass",shape:{box:[0,0,1,.1333]},form:{kind:"flat"},material:{ramp:"r1",body:2,pattern:{cell:.03,kind:"marks"},cast:"none"},tone:1317693},{id:"moon",plane:"sky",role:"accent",shape:{box:[.8167,.0167,.0917,.0458],kind:"ellipse"},form:{kind:"flat"},material:{ramp:"r2",body:2,emis:110,cast:"none"},tone:16115384},{id:"far-roofs",plane:"far",role:"mass",shape:{box:[0,.05,1,.175],edge:{kind:"step",amp:.04,cell:.09}},form:{kind:"relief"},material:{ramp:"r3",body:2,cast:"none"},tone:2305106},{id:"far-tower0",plane:"far",role:"mass",shape:{box:[.0333,.0125,.125,.2292]},form:{kind:"relief"},material:{ramp:"r3",body:2,pattern:{cell:.03,kind:"panels"},cast:"none"},tone:2305106,group:"fartower"},{id:"far-tower1",plane:"far",role:"mass",shape:{box:[.4333,.0125,.1083,.2292]},form:{kind:"relief"},material:{ramp:"r3",body:2,pattern:{cell:.03,kind:"panels"},cast:"none"},tone:2305106,group:"fartower"},{id:"far-tower2",plane:"far",role:"mass",shape:{box:[.825,.0125,.1417,.2292]},form:{kind:"relief"},material:{ramp:"r3",body:2,pattern:{cell:.03,kind:"panels"},cast:"none"},tone:2305106,group:"fartower"},{id:"mid-left",plane:"mid",role:"mass",shape:{box:[0,.1333,.3083,.8667]},form:{kind:"relief"},material:{ramp:"r4",body:2,pattern:{cell:.05,kind:"courses"},cast:"none"},tone:3814232,group:"midb"},{id:"mid-right",plane:"mid",role:"mass",shape:{box:[.6917,.1333,.3083,.8667]},form:{kind:"relief"},material:{ramp:"r4",body:2,pattern:{cell:.05,kind:"courses"},cast:"none"},tone:3814232,group:"midb"},{id:"arch-sign",plane:"mid",role:"accent",shape:{box:[.26666666666666666,.075,.4666666666666667,.0625]},form:{kind:"flat"},material:{ramp:"r5",body:2,pattern:{cell:.04,kind:"marks"},emis:55,cast:"none"},tone:11739962},{id:"arch-post-l",plane:"mid",role:"mass",shape:{box:[.25,.12916666666666668,.025,.125]},form:{kind:"round",of:"cylinder"},material:{ramp:"r4",body:2,cast:"none"},tone:3814232,group:"midb"},{id:"arch-post-r",plane:"mid",role:"mass",shape:{box:[.725,.12916666666666668,.025,.125]},form:{kind:"round",of:"cylinder"},material:{ramp:"r4",body:2,cast:"none"},tone:3814232,group:"midb"},{id:"ground",plane:"play",role:"mass",shape:{box:[0,.8917,1,.1083]},form:{kind:"flat"},material:{ramp:"r6",body:2,pattern:{cell:.09,kind:"courses"},light:{reflect:.4,gloss:.65},cast:"form"},tone:4014418},{id:"aisle",plane:"play",role:"mass",shape:{box:[.2917,.1208,.4167,.8792]},form:{kind:"flat"},material:{ramp:"r7",body:2,pattern:{cell:.07,kind:"courses"},light:{reflect:.75,gloss:.9},cast:"none"},tone:2897238},{id:"puddle0",plane:"play",role:"accent",shape:{box:[.3833,.3125,.1833,.0292],kind:"ellipse"},form:{kind:"flat"},material:{ramp:"r8",body:2,light:{reflect:.85,gloss:.95},cast:"form"},tone:3358830},{id:"puddle1",plane:"play",role:"accent",shape:{box:[.4333,.625,.2167,.0292],kind:"ellipse"},form:{kind:"flat"},material:{ramp:"r8",body:2,light:{reflect:.85,gloss:.95},cast:"form"},tone:3358830},{id:"puddle2",plane:"play",role:"accent",shape:{box:[.3667,.8667,.1667,.0292],kind:"ellipse"},form:{kind:"flat"},material:{ramp:"r8",body:2,light:{reflect:.85,gloss:.95},cast:"form"},tone:3358830},{id:"stall0-body",plane:"play",role:"mass",shape:{box:[.0167,.1208,.2667,.15]},form:{kind:"relief"},material:{ramp:"r9",body:2,pattern:{kind:"boards",cell:.03},cast:"form"},tone:8212792,group:"stallbody0"},{id:"stall0-open",plane:"play",role:"opening",shape:{box:[.0417,.15,.2167,.0708]},form:{kind:"flat"},material:{ramp:"r10",body:2,pattern:{kind:"panels",cell:.03},cast:"none"},tone:4862016,group:"stallopen"},{id:"stall0-awning",plane:"play",role:"mass",shape:{box:[.0042,.0917,.2917,.0354]},form:{kind:"plane",pitch:42,ridged:{along:"u",period:.035,profile:"step"}},material:{ramp:"r11",body:2,pattern:{kind:"boards",cell:.03},cast:"form"},tone:12733006,group:"awning0"},{id:"stall0-sign",plane:"play",role:"accent",shape:{box:[.0458,.0625,.2083,.0271]},form:{kind:"flat"},material:{ramp:"r12",body:2,pattern:{cell:.03,kind:"marks"},emis:60,cast:"none"},tone:14256683,group:"stallsign"},{id:"stall0-counter",plane:"play",role:"mass",shape:{box:[.025,.2167,.25,.0312]},form:{kind:"relief"},material:{ramp:"r13",body:2,pattern:{kind:"boards",cell:.03},cast:"form"},tone:9068342,group:"counter"},{id:"stall0-crate",plane:"play",role:"mass",shape:{box:[.25,.2417,.05,.0292]},form:{kind:"relief"},material:{ramp:"r13",body:2,pattern:{kind:"boards",cell:.03},cast:"form"},tone:9068342,group:"counter"},{id:"stall1-body",plane:"play",role:"mass",shape:{box:[.7167,.1208,.2667,.15]},form:{kind:"relief"},material:{ramp:"r9",body:2,pattern:{kind:"boards",cell:.03},cast:"form"},tone:8212792,group:"stallbody1"},{id:"stall1-open",plane:"play",role:"opening",shape:{box:[.7417,.15,.2167,.0708]},form:{kind:"flat"},material:{ramp:"r10",body:2,pattern:{kind:"panels",cell:.03},cast:"none"},tone:4862016,group:"stallopen"},{id:"stall1-awning",plane:"play",role:"mass",shape:{box:[.7042,.0917,.2917,.0354]},form:{kind:"plane",pitch:42,ridged:{along:"u",period:.035,profile:"step"}},material:{ramp:"r14",body:2,pattern:{kind:"boards",cell:.03},cast:"form"},tone:3512716,group:"awning1"},{id:"stall1-sign",plane:"play",role:"accent",shape:{box:[.7458,.0625,.2083,.0271]},form:{kind:"flat"},material:{ramp:"r12",body:2,pattern:{cell:.03,kind:"marks"},emis:60,cast:"none"},tone:14256683,group:"stallsign"},{id:"stall1-counter",plane:"play",role:"mass",shape:{box:[.725,.2167,.25,.0312]},form:{kind:"relief"},material:{ramp:"r13",body:2,pattern:{kind:"boards",cell:.03},cast:"form"},tone:9068342,group:"counter"},{id:"stall1-crate",plane:"play",role:"mass",shape:{box:[.7,.2417,.05,.0292]},form:{kind:"relief"},material:{ramp:"r13",body:2,pattern:{kind:"boards",cell:.03},cast:"form"},tone:9068342,group:"counter"},{id:"stall2-body",plane:"play",role:"mass",shape:{box:[.0167,.3271,.2667,.15]},form:{kind:"relief"},material:{ramp:"r9",body:2,pattern:{kind:"boards",cell:.03},cast:"form"},tone:8212792,group:"stallbody0"},{id:"stall2-open",plane:"play",role:"opening",shape:{box:[.0417,.3563,.2167,.0708]},form:{kind:"flat"},material:{ramp:"r10",body:2,pattern:{kind:"panels",cell:.03},cast:"none"},tone:4862016,group:"stallopen"},{id:"stall2-awning",plane:"play",role:"mass",shape:{box:[.0042,.2979,.2917,.0354]},form:{kind:"plane",pitch:42,ridged:{along:"u",period:.035,profile:"step"}},material:{ramp:"r11",body:2,pattern:{kind:"boards",cell:.03},cast:"form"},tone:12733006,group:"awning0"},{id:"stall2-sign",plane:"play",role:"accent",shape:{box:[.0458,.2687,.2083,.0271]},form:{kind:"flat"},material:{ramp:"r12",body:2,pattern:{cell:.03,kind:"marks"},emis:60,cast:"none"},tone:14256683,group:"stallsign"},{id:"stall2-counter",plane:"play",role:"mass",shape:{box:[.025,.4229,.25,.0312]},form:{kind:"relief"},material:{ramp:"r13",body:2,pattern:{kind:"boards",cell:.03},cast:"form"},tone:9068342,group:"counter"},{id:"stall2-crate",plane:"play",role:"mass",shape:{box:[.25,.4479,.05,.0292]},form:{kind:"relief"},material:{ramp:"r13",body:2,pattern:{kind:"boards",cell:.03},cast:"form"},tone:9068342,group:"counter"},{id:"stall3-body",plane:"play",role:"mass",shape:{box:[.7167,.3271,.2667,.15]},form:{kind:"relief"},material:{ramp:"r9",body:2,pattern:{kind:"boards",cell:.03},cast:"form"},tone:8212792,group:"stallbody1"},{id:"stall3-open",plane:"play",role:"opening",shape:{box:[.7417,.3563,.2167,.0708]},form:{kind:"flat"},material:{ramp:"r10",body:2,pattern:{kind:"panels",cell:.03},cast:"none"},tone:4862016,group:"stallopen"},{id:"stall3-awning",plane:"play",role:"mass",shape:{box:[.7042,.2979,.2917,.0354]},form:{kind:"plane",pitch:42,ridged:{along:"u",period:.035,profile:"step"}},material:{ramp:"r14",body:2,pattern:{kind:"boards",cell:.03},cast:"form"},tone:3512716,group:"awning1"},{id:"stall3-sign",plane:"play",role:"accent",shape:{box:[.7458,.2687,.2083,.0271]},form:{kind:"flat"},material:{ramp:"r12",body:2,pattern:{cell:.03,kind:"marks"},emis:60,cast:"none"},tone:14256683,group:"stallsign"},{id:"stall3-counter",plane:"play",role:"mass",shape:{box:[.725,.4229,.25,.0312]},form:{kind:"relief"},material:{ramp:"r13",body:2,pattern:{kind:"boards",cell:.03},cast:"form"},tone:9068342,group:"counter"},{id:"stall3-crate",plane:"play",role:"mass",shape:{box:[.7,.4479,.05,.0292]},form:{kind:"relief"},material:{ramp:"r13",body:2,pattern:{kind:"boards",cell:.03},cast:"form"},tone:9068342,group:"counter"},{id:"stall4-body",plane:"play",role:"mass",shape:{box:[.0167,.5333,.2667,.15]},form:{kind:"relief"},material:{ramp:"r9",body:2,pattern:{kind:"boards",cell:.03},cast:"form"},tone:8212792,group:"stallbody0"},{id:"stall4-open",plane:"play",role:"opening",shape:{box:[.0417,.5625,.2167,.0708]},form:{kind:"flat"},material:{ramp:"r10",body:2,pattern:{kind:"panels",cell:.03},cast:"none"},tone:4862016,group:"stallopen"},{id:"stall4-awning",plane:"play",role:"mass",shape:{box:[.0042,.5042,.2917,.0354]},form:{kind:"plane",pitch:42,ridged:{along:"u",period:.035,profile:"step"}},material:{ramp:"r11",body:2,pattern:{kind:"boards",cell:.03},cast:"form"},tone:12733006,group:"awning0"},{id:"stall4-sign",plane:"play",role:"accent",shape:{box:[.0458,.475,.2083,.0271]},form:{kind:"flat"},material:{ramp:"r12",body:2,pattern:{cell:.03,kind:"marks"},emis:60,cast:"none"},tone:14256683,group:"stallsign"},{id:"stall4-counter",plane:"play",role:"mass",shape:{box:[.025,.6292,.25,.0312]},form:{kind:"relief"},material:{ramp:"r13",body:2,pattern:{kind:"boards",cell:.03},cast:"form"},tone:9068342,group:"counter"},{id:"stall4-crate",plane:"play",role:"mass",shape:{box:[.25,.6542,.05,.0292]},form:{kind:"relief"},material:{ramp:"r13",body:2,pattern:{kind:"boards",cell:.03},cast:"form"},tone:9068342,group:"counter"},{id:"stall5-body",plane:"play",role:"mass",shape:{box:[.7167,.5333,.2667,.15]},form:{kind:"relief"},material:{ramp:"r9",body:2,pattern:{kind:"boards",cell:.03},cast:"form"},tone:8212792,group:"stallbody1"},{id:"stall5-open",plane:"play",role:"opening",shape:{box:[.7417,.5625,.2167,.0708]},form:{kind:"flat"},material:{ramp:"r10",body:2,pattern:{kind:"panels",cell:.03},cast:"none"},tone:4862016,group:"stallopen"},{id:"stall5-awning",plane:"play",role:"mass",shape:{box:[.7042,.5042,.2917,.0354]},form:{kind:"plane",pitch:42,ridged:{along:"u",period:.035,profile:"step"}},material:{ramp:"r14",body:2,pattern:{kind:"boards",cell:.03},cast:"form"},tone:3512716,group:"awning1"},{id:"stall5-sign",plane:"play",role:"accent",shape:{box:[.7458,.475,.2083,.0271]},form:{kind:"flat"},material:{ramp:"r12",body:2,pattern:{cell:.03,kind:"marks"},emis:60,cast:"none"},tone:14256683,group:"stallsign"},{id:"stall5-counter",plane:"play",role:"mass",shape:{box:[.725,.6292,.25,.0312]},form:{kind:"relief"},material:{ramp:"r13",body:2,pattern:{kind:"boards",cell:.03},cast:"form"},tone:9068342,group:"counter"},{id:"stall5-crate",plane:"play",role:"mass",shape:{box:[.7,.6542,.05,.0292]},form:{kind:"relief"},material:{ramp:"r13",body:2,pattern:{kind:"boards",cell:.03},cast:"form"},tone:9068342,group:"counter"},{id:"stall6-body",plane:"play",role:"mass",shape:{box:[.0167,.7396,.2667,.15]},form:{kind:"relief"},material:{ramp:"r9",body:2,pattern:{kind:"boards",cell:.03},cast:"form"},tone:8212792,group:"stallbody0"},{id:"stall6-open",plane:"play",role:"opening",shape:{box:[.0417,.7688,.2167,.0708]},form:{kind:"flat"},material:{ramp:"r10",body:2,pattern:{kind:"panels",cell:.03},cast:"none"},tone:4862016,group:"stallopen"},{id:"stall6-awning",plane:"play",role:"mass",shape:{box:[.0042,.7104,.2917,.0354]},form:{kind:"plane",pitch:42,ridged:{along:"u",period:.035,profile:"step"}},material:{ramp:"r11",body:2,pattern:{kind:"boards",cell:.03},cast:"form"},tone:12733006,group:"awning0"},{id:"stall6-sign",plane:"play",role:"accent",shape:{box:[.0458,.6813,.2083,.0271]},form:{kind:"flat"},material:{ramp:"r12",body:2,pattern:{cell:.03,kind:"marks"},emis:60,cast:"none"},tone:14256683,group:"stallsign"},{id:"stall6-counter",plane:"play",role:"mass",shape:{box:[.025,.8354,.25,.0312]},form:{kind:"relief"},material:{ramp:"r13",body:2,pattern:{kind:"boards",cell:.03},cast:"form"},tone:9068342,group:"counter"},{id:"stall6-crate",plane:"play",role:"mass",shape:{box:[.25,.8604,.05,.0292]},form:{kind:"relief"},material:{ramp:"r13",body:2,pattern:{kind:"boards",cell:.03},cast:"form"},tone:9068342,group:"counter"},{id:"stall7-body",plane:"play",role:"mass",shape:{box:[.7167,.7396,.2667,.15]},form:{kind:"relief"},material:{ramp:"r9",body:2,pattern:{kind:"boards",cell:.03},cast:"form"},tone:8212792,group:"stallbody1"},{id:"stall7-open",plane:"play",role:"opening",shape:{box:[.7417,.7688,.2167,.0708]},form:{kind:"flat"},material:{ramp:"r10",body:2,pattern:{kind:"panels",cell:.03},cast:"none"},tone:4862016,group:"stallopen"},{id:"stall7-awning",plane:"play",role:"mass",shape:{box:[.7042,.7104,.2917,.0354]},form:{kind:"plane",pitch:42,ridged:{along:"u",period:.035,profile:"step"}},material:{ramp:"r14",body:2,pattern:{kind:"boards",cell:.03},cast:"form"},tone:3512716,group:"awning1"},{id:"stall7-sign",plane:"play",role:"accent",shape:{box:[.7458,.6813,.2083,.0271]},form:{kind:"flat"},material:{ramp:"r12",body:2,pattern:{cell:.03,kind:"marks"},emis:60,cast:"none"},tone:14256683,group:"stallsign"},{id:"stall7-counter",plane:"play",role:"mass",shape:{box:[.725,.8354,.25,.0312]},form:{kind:"relief"},material:{ramp:"r13",body:2,pattern:{kind:"boards",cell:.03},cast:"form"},tone:9068342,group:"counter"},{id:"stall7-crate",plane:"play",role:"mass",shape:{box:[.7,.8604,.05,.0292]},form:{kind:"relief"},material:{ramp:"r13",body:2,pattern:{kind:"boards",cell:.03},cast:"form"},tone:9068342,group:"counter"},{id:"hero",plane:"play",role:"mass",shape:{box:[.4333,.8833,.1417,.0625]},form:{kind:"flat"},material:{ramp:"r15",body:2,cast:"none"},tone:14711327,figure:!0},{id:"fore-left",plane:"fore",role:"mass",shape:{box:[0,.9167,.3833,.0833],edge:{kind:"scallop",amp:.03,cell:.05}},form:{kind:"relief"},material:{ramp:"r16",body:2,cast:"form"},tone:1844290},{id:"fore-top-l",plane:"fore",role:"mass",shape:{box:[0,0,.275,.05],edge:{kind:"scallop",amp:.03,cell:.05}},form:{kind:"relief"},material:{ramp:"r16",body:2,cast:"form"},tone:1844290},{id:"fore-top-r",plane:"fore",role:"mass",shape:{box:[.725,0,.275,.05],edge:{kind:"scallop",amp:.03,cell:.05}},form:{kind:"relief"},material:{ramp:"r17",body:2,cast:"form"},tone:2107978},{id:"fore-right",plane:"fore",role:"mass",shape:{box:[.6167,.9167,.3833,.0833],edge:{kind:"scallop",amp:.03,cell:.05}},form:{kind:"relief"},material:{ramp:"r17",body:2,cast:"form"},tone:2107978}],light:{key:{azimuth:115,elevation:50,behind:!1,color:10336511,intensity:.5},fill:{near:.3,far:.45},haze:{color:2833003,from:.15,to:.65},lamps:[{plane:"play",color:16757611,radius:.24,x:.5,y:.1458},{plane:"play",color:16757611,radius:.24,x:.5,y:.35},{plane:"play",color:16757611,radius:.24,x:.5,y:.5542},{plane:"play",color:16757611,radius:.24,x:.5,y:.7583},{plane:"play",color:16747627,radius:.18,x:.5,y:.07}],mirrors:[{axis:"y",line:.93,plane:"play"}]},motion:[{shape:"arch-sign",op:"flicker"},{shape:"fore-left",op:"warp",field:"wind"},{shape:"fore-top-l",op:"warp",field:"wind"},{shape:"fore-top-r",op:"warp",field:"wind"},{shape:"fore-right",op:"warp",field:"wind"}],regions:[{name:"bulb-pool",box:[.3333,.25,.3333,.1667],shape:"aisle"},{name:"wet-aisle",box:[.35,.6875,.3,.1458],shape:"aisle"},{name:"stall-awning",box:[.0167,.0917,.2667,.125],shape:"stall0-body"},{name:"far-roofs",box:[0,.0625,.3333,.125],shape:"far-roofs"}]};var $e=R1(of());var er=.016666666666666666,O1=5;function sf(t){let e=t.step??er,n=e*1e3,r=t.maxSteps??O1,a=t.update,i=t.render??(()=>{}),s=t.frozenUpdate??null,o=t.now??(()=>globalThis.performance.now()),l=globalThis,c=t.raf??(typeof l.requestAnimationFrame=="function"?h=>l.requestAnimationFrame(h):h=>setTimeout(()=>h(o()),16)),u=t.caf??(typeof l.cancelAnimationFrame=="function"?h=>l.cancelAnimationFrame(h):h=>clearTimeout(h)),f=0,m=0,p=!1,x=-1,_=null;function w(){if(v.tick++,v.hitstopLeft>0){v.hitstopLeft--,s&&s(e);return}a(e),v.frame++,v.time=v.frame*e,m>0&&--m===0&&(v.timeScale=1)}function g(h){if(!v.running)return;_=c(g);let d=x<0?n:h-x;x=h,v.advance(d)}let v={running:!1,paused:!1,frame:0,tick:0,time:0,alpha:0,timeScale:1,hitstopLeft:0,stats:{stepsLastFrame:0,droppedMs:0,frames:0},start(){v.running||(v.running=!0,x=-1,_=c(g))},stop(){v.running=!1,_!==null&&u(_),_=null},pause(h=!0){v.paused=h,h||(f=0)},resume(){v.pause(!1)},step(h=1){for(let d=0;d<h;d++)w();f=0,v.alpha=0,i(0)},hitstop(h){h>v.hitstopLeft&&(v.hitstopLeft=h|0)},slowMo(h,d){v.timeScale=h>0?h:1,m=Math.max(0,d|0),m===0&&(v.timeScale=1)},resetAccumulator(){f=0,x=-1,p=!0},advance(h){let d=0;if(!v.paused){let M=h<0?0:h>250?250:h;for(Math.abs(M-n)<1.5?M=n:Math.abs(M-n*.5)<1?M=n*.5:Math.abs(M-n*2)<2&&(M=n*2),f+=M*v.timeScale,p=!1;f>=n-1e-6&&d<r;){if(w(),d++,p){f=0;break}f-=n}p=!1,f<0&&(f=0),f>=n&&(v.stats.droppedMs+=f-f%n,f%=n),v.alpha=f/n}return v.stats.stepsLastFrame=d,v.stats.frames++,i(v.paused?0:v.alpha),d}};return v}me();function Ra(t){let e=t>>>0,n=()=>{e=e+1831565813>>>0;let r=e;return r=Math.imul(r^r>>>15,r|1),r^=r+Math.imul(r^r>>>7,r|61),((r^r>>>14)>>>0)/4294967296};return Object.assign(n,{range:(r,a)=>r+(a-r)*n(),int:(r,a)=>r+Math.floor(n()*(a-r+1)),chance:r=>n()<r,pick:r=>r[Math.floor(n()*r.length)],signed:()=>n()*2-1,fork:(r=0)=>Ra(Math.imul(e^2654435769,2246822507)+r*3266489909>>>0)})}function Le(t,e,n=0){let r=(Math.imul(t|0,668265261)^Math.imul(e|0,374761393)^Math.imul(n|0,2654435761))>>>0;return r=Math.imul(r^r>>>15,739982445)>>>0,r=Math.imul(r^r>>>12,695872825)>>>0,((r^r>>>15)>>>0)/4294967296}var ps=(t,e=0)=>Le(t,20973,e);function go(t){let e=2166136261;for(let n=0;n<t.length;n++)e^=t.charCodeAt(n),e=Math.imul(e,16777619);return e>>>0}function Ln(t,e,n=0){let r=Math.floor(t),a=Math.floor(e),i=t-r,s=e-a;i=i*i*(3-2*i),s=s*s*(3-2*s);let o=Math.imul(n|0,2654435761),l=Math.imul(r|0,668265261),c=Math.imul(r+1|0,668265261),u=Math.imul(a|0,374761393),f=Math.imul(a+1|0,374761393),m=(l^u^o)>>>0;m=Math.imul(m^m>>>15,739982445)>>>0,m=Math.imul(m^m>>>12,695872825)>>>0;let p=((m^m>>>15)>>>0)/4294967296;m=(c^u^o)>>>0,m=Math.imul(m^m>>>15,739982445)>>>0,m=Math.imul(m^m>>>12,695872825)>>>0;let x=((m^m>>>15)>>>0)/4294967296;m=(l^f^o)>>>0,m=Math.imul(m^m>>>15,739982445)>>>0,m=Math.imul(m^m>>>12,695872825)>>>0;let _=((m^m>>>15)>>>0)/4294967296;m=(c^f^o)>>>0,m=Math.imul(m^m>>>15,739982445)>>>0,m=Math.imul(m^m>>>12,695872825)>>>0;let w=((m^m>>>15)>>>0)/4294967296;return p+(x-p)*i+(_-p)*s+(p-x-_+w)*i*s}var cf=()=>({f1:9,f2:9,id:0,dx:0,dy:0});var Vl=Math.PI*2;function Pa(t,e){return!(e>0)||!(t>0)?t:e/Math.max(1,Math.round(e/t))}function Yl(t,e,n,r=1){let a=n>0?e/n:0;return r*(Math.sin(Vl*(a+t*.0033))*.55+Math.sin(Vl*(2*a+t*.0071)+1.3)*.28+Math.sin(Vl*(5*a+t*.017))*.1)}var Gx=Math.PI*2,Jo=(t,e,n)=>t<e?e:t>n?n:t,ff=t=>t<0?0:t>1?1:t,ti=(t,e,n)=>t+(e-t)*n;var Yr=(t,e,n)=>t<e?Math.min(t+n,e):Math.max(t-n,e);var ei=(t,e)=>1-Math.exp(-t*e);var Kl=(t,e,n)=>(t&255)<<16|(e&255)<<8|n&255;var bo=t=>{let e=t/255;return e<=.04045?e/12.92:Math.pow((e+.055)/1.055,2.4)},_o=t=>{let e=t<=.0031308?t*12.92:1.055*Math.pow(t,.4166666666666667)-.055;return Math.round(ff(e)*255)};function uf(t,e,n){let r=bo(t),a=bo(e),i=bo(n),s=Math.cbrt(.4122214708*r+.5363325363*a+.0514459929*i),o=Math.cbrt(.2119034982*r+.6806995451*a+.1073969566*i),l=Math.cbrt(.0883024619*r+.2817188376*a+.6299787005*i);return[.2104542553*s+.793617785*o-.0040720468*l,1.9779984951*s-2.428592205*o+.4505937099*l,.0259040371*s+.7827717662*o-.808675766*l]}function hf(t,e,n){let r=Math.pow(t+.3963377774*e+.2158037573*n,3),a=Math.pow(t-.1055613458*e-.0638541728*n,3),i=Math.pow(t-.0894841775*e-1.291485548*n,3);return[_o(4.0767416621*r-3.3077115913*a+.2309699292*i),_o(-1.2684380046*r+2.6097574011*a-.3413193965*i),_o(-.0041960863*r-.7034186147*a+1.707614701*i)]}var ar=t=>uf(t>>16&255,t>>8&255,t&255);function ni(t,e,n){let r=hf(t,e,n);return Kl(r[0],r[1],r[2])}var dr=(t,e=1)=>[bo(t>>16&255)*e,bo(t>>8&255)*e,bo(t&255)*e],Zl=t=>Kl(_o(t[0]),_o(t[1]),_o(t[2]));function df(){let t=new Map,e=[],n=new Map,r=0,a=0,i={history:[],on(s,o){let l=t.get(s);return t.set(s,l?[...l,o]:[o]),()=>i.off(s,o)},once(s,o){let l=(c,u)=>{i.off(s,l),o(c,u)};return i.on(s,l)},off(s,o){let l=t.get(s);if(!l)return;let c=l.indexOf(o);c<0||(l.length===1?t.delete(s):t.set(s,l.filter((u,f)=>f!==c)))},onAny(s){return e=[...e,s],()=>{e=e.filter(o=>o!==s)}},emit(s,o){a++,n.set(s,(n.get(s)||0)+1),r>0&&(i.history.push({type:s,payload:o,seq:a}),i.history.length>r&&i.history.splice(0,i.history.length-r));let l=t.get(s);if(l)for(let u=0;u<l.length;u++)l[u](o,s);let c=e;for(let u=0;u<c.length;u++)c[u](o,s)},record(s=256){r=s,s===0&&(i.history.length=0)},count(s){return n.get(s)||0},clear(){t.clear(),e=[],n.clear(),i.history.length=0}};return i}var Ql=Object.freeze(["left","right","up","down","confirm","cancel","pause"]),Jl={ArrowLeft:["left"],KeyA:["left"],ArrowRight:["right"],KeyD:["right"],ArrowUp:["up"],KeyW:["up"],ArrowDown:["down"],KeyS:["down"]},t0={12:["up"],13:["down"],14:["left"],15:["right"]},ys=Object.freeze({platformer:Object.freeze({actions:Object.freeze([...Ql,"jump","attack","dash","interact"]),keys:Object.freeze({...Jl,KeyZ:["jump","confirm"],Space:["jump","confirm"],KeyK:["jump","confirm"],KeyX:["attack","cancel"],KeyJ:["attack"],KeyC:["dash"],ShiftLeft:["dash"],KeyL:["dash"],KeyE:["interact"],Enter:["confirm","interact"],NumpadEnter:["confirm","interact"],Escape:["pause","cancel"],Backspace:["cancel"],KeyP:["pause"]}),padButtons:Object.freeze({...t0,0:["jump","confirm"],1:["dash","cancel"],2:["attack"],3:["interact"],5:["dash"],9:["pause"]})}),menu:Object.freeze({actions:Ql,keys:Object.freeze({...Jl,Enter:["confirm"],NumpadEnter:["confirm"],Space:["confirm"],KeyZ:["confirm"],Escape:["cancel","pause"],Backspace:["cancel"],KeyX:["cancel"]}),padButtons:Object.freeze({...t0,0:["confirm"],1:["cancel"],9:["pause"]})}),topdown:Object.freeze({actions:Object.freeze([...Ql,"primary","secondary","interact"]),keys:Object.freeze({...Jl,Space:["primary","confirm"],KeyZ:["primary","confirm"],KeyJ:["primary"],KeyX:["secondary","cancel"],KeyK:["secondary"],ShiftLeft:["secondary"],KeyE:["interact"],Enter:["confirm","interact"],NumpadEnter:["confirm","interact"],Escape:["pause","cancel"],Backspace:["cancel"]}),padButtons:Object.freeze({...t0,0:["primary","confirm"],1:["cancel"],2:["secondary"],3:["interact"],9:["pause"]})})}),Vx=ys.platformer.actions,Yx=ys.platformer.keys,Kx=ys.platformer.padButtons,D1=.35,C1=.55,mf=60,xs=1e9;function pf(t={}){let e=typeof t.preset=="object"?t.preset:ys[t.preset??"platformer"];if(!e)throw new Error(`createInput: unknown preset ${String(t.preset)}`);let n=t.actions??e.actions,r=t.extraActions?[...n,...t.extraActions.filter(st=>!n.includes(st))]:n,a=r.length;if(a>31)throw new Error("createInput: at most 31 actions (they are bits of an int mask)");let i=t.deadzoneX??D1,s=t.deadzoneY??C1,o=Object.create(null);for(let st=0;st<a;st++)o[r[st]]=st;let l=st=>{let Xt=0;for(let N of st)o[N]!==void 0&&(Xt|=1<<o[N]);return Xt},c=new Map;for(let[st,Xt]of Object.entries({...t.keys??e.keys,...t.extraKeys??{}}))c.set(st,l(Xt));let u=[];for(let[st,Xt]of Object.entries(t.padButtons??e.padButtons))u.push([Number(st),l(Xt)]);let f=st=>o[st]===void 0?0:1<<o[st],m=f("left"),p=f("right"),x=f("up"),_=f("down"),w=globalThis,g=t.getGamepads??(w.navigator&&typeof w.navigator.getGamepads=="function"?()=>w.navigator.getGamepads():null),v=new Set,h=new Int16Array(a),d=0,M=0,y=new Int32Array(a),T=0,I=0,b=new Float64Array(a).fill(xs),G=null,j=0,X=!1,C=!1,Q=null,O=-1,S=-1,q=0,H=!1,k=0,A=!1,z="mouse",P=!1,Y=0,Z=0,W=!1,at=0,L=!1,R=null,$=null,K=!1,ft=0,bt=0,Nt=[],Dt=0,Ut=0,Lt=st=>{if(!$)return;let Xt=$(st.clientX,st.clientY);O=Xt.x,S=Xt.y,A=!0,st.pointerType==="pen"||st.pointerType==="touch"?z=st.pointerType:z="mouse"},V=[["pointermove",Lt],["pointerdown",st=>{if(Lt(st),(st.button===0||st.button===void 0)&&(q|=1,H=!0),st.target&&typeof st.target.setPointerCapture=="function"&&st.pointerId!==void 0)try{st.target.setPointerCapture(st.pointerId)}catch{}}],["pointerup",st=>{Lt(st),(st.button===0||st.button===void 0)&&(q&=-2)}],["pointerleave",()=>{q&1||(A=!1)}],["pointercancel",()=>{q=0,A=!1}],["wheel",st=>{k+=Number(st.deltaY)||0}]];function ct(){let st=_t.pointer,Xt,N,B;P?(Xt=Y,N=Z,at>0?(B=!0,at--):B=W,st.inside=!0,st.type="script",st.wheel=0):(Xt=O,N=S,B=!_t.suspended&&((q&1)!==0||H),st.inside=A,st.type=z,st.wheel=k),H=!1,k=0,st.moved=Xt!==st.x||N!==st.y,st.x=Xt,st.y=N,st.pressed=B&&!L,st.released=!B&&L,st.down=B,L=B}let rt=(st,Xt)=>{if(st!==void 0)if(typeof st=="string")Xt(st);else for(let N=0;N<st.length;N++)Xt(st[N])},Mt=st=>st.at!==void 0?Math.max(0,Math.round(st.at)):Math.max(0,Math.round((st.t??0)*mf));function F(st){rt(st.release,Xt=>_t.script.release(Xt)),rt(st.hold,Xt=>_t.script.hold(Xt)),rt(st.tap,Xt=>_t.script.tap(Xt,st.ticks??1)),st.pointer===null?P=!1:st.pointer&&_t.script.pointerTo(st.pointer[0],st.pointer[1]),st.down!==void 0&&_t.script.pointerButton(!!st.down),st.click&&_t.script.click(st.click[0],st.click[1],st.ticks??2),st.stick===null?_t.script.stick(null):st.stick&&_t.script.stick(st.stick[0],st.stick[1])}function et(){if(Dt>=Nt.length)return;let st=_t.frame-Ut;for(;Dt<Nt.length&&Mt(Nt[Dt])<=st;)F(Nt[Dt++]);_t.script.timelineDone=Dt>=Nt.length}let ot=st=>{st.ctrlKey||st.metaKey||st.altKey||_t.handleKey(st.code,!0)&&st.preventDefault&&st.preventDefault()},tt=st=>{_t.handleKey(st.code,!1)},nt=()=>{v.clear(),h.fill(0),d=0};function ut(){if(!g)return 0;let st=0,Xt=0,N=0,B=g();if(!B)return 0;for(let yt=0;yt<B.length;yt++){let jt=B[yt];if(!jt||jt.connected===!1)continue;let Tt=jt.buttons;for(let It=0;It<u.length;It++){let qt=Tt[u[It][0]];qt&&(qt.pressed||qt.value>.5)&&(st|=u[It][1])}let kt=jt.axes[0]||0,Et=jt.axes[1]||0;Math.abs(kt)>Math.abs(Xt)&&(Xt=kt),Math.abs(Et)>Math.abs(N)&&(N=Et)}return _t.stickX=Math.abs(Xt)<i?0:Math.sign(Xt)*(Math.abs(Xt)-i)/(1-i),_t.stickY=Math.abs(N)<s?0:Math.sign(N)*(Math.abs(N)-s)/(1-s),Xt<=-i&&(st|=m),Xt>=i&&(st|=p),N<=-s&&(st|=x),N>=s&&(st|=_),st}let pt=st=>{let Xt=o[st];return Xt===void 0?0:1<<Xt},_t={actions:r,stickX:0,stickY:0,mask:0,frame:0,lastDevice:"keyboard",suspended:!1,update(){et(),I=T;let st=0;if(G)st=G[j++]|0,j>=G.length&&(X?j=0:(G=null,_t.script.playing=!1));else{let N=0;if(!_t.suspended){let yt=d;for(let Tt=0;Tt<a;Tt++)h[Tt]>0&&(yt|=1<<Tt);let jt=ut();K&&(jt&=~(m|p|x|_)),jt&~I?_t.lastDevice="gamepad":yt&~I&&(_t.lastDevice="keyboard"),N=yt|jt}let B=M;for(let yt=0;yt<a;yt++)y[yt]>0&&(B|=1<<yt,y[yt]--);K&&(_t.stickX=ft,_t.stickY=bt,ft<=-i&&(B|=m),ft>=i&&(B|=p),bt<=-s&&(B|=x),bt>=s&&(B|=_)),B&~I&&(_t.lastDevice="script"),st=N|B}d=0,T=st,_t.mask=T;let Xt=T&~I;for(let N=0;N<a;N++)Xt&1<<N?b[N]=0:b[N]<xs&&b[N]++;C&&_t.script.recording.push(T),ct(),_t.frame++},down(st){return(T&pt(st))!==0},pressed(st){return(T&~I&pt(st))!==0},released(st){return(~T&I&pt(st))!==0},buffered(st,Xt){let N=o[st];return N===void 0?!1:b[N]<Xt*mf-1e-6},consume(st){let Xt=o[st];Xt!==void 0&&(b[Xt]=xs)},has(st){return o[st]!==void 0},axisX(){return(T&p?1:0)-(T&m?1:0)},axisY(){return(T&_?1:0)-(T&x?1:0)},any(){return(T&~I)!==0},script:{recording:[],playing:!1,hold(st){M|=pt(st)},release(st){M&=~pt(st);let Xt=o[st];Xt!==void 0&&(y[Xt]=0)},tap(st,Xt=1){let N=o[st];N!==void 0&&(y[N]=Math.max(1,Xt|0))},releaseAll(){M=0,y.fill(0),W=!1,at=0},record(st=!0){C=st,st&&(_t.script.recording=[])},play(st,Xt=!1){G=st.length?st:null,j=0,X=Xt,_t.script.playing=!!G},timelineDone:!0,timeline(st){let Xt=Array.from(st||[]);for(let N of Xt)for(let B of["hold","release","tap"])rt(N[B],yt=>{if(o[yt]===void 0)throw new Error(`input timeline: unknown action "${yt}" (have: ${r.join(" ")})`)});Nt=Xt.map((N,B)=>({s:N,i:B,k:Mt(N)})).sort((N,B)=>N.k-B.k||N.i-B.i).map(N=>N.s),Dt=0,Ut=_t.frame,_t.script.timelineDone=Nt.length===0},pointerTo(st,Xt){P=!0,Y=+st,Z=+Xt},pointerButton(st){P=!0,W=!!st,st||(at=0)},click(st,Xt,N=2){P=!0,Y=+st,Z=+Xt,W=!1,at=Math.max(1,N|0)},stick(st,Xt=0){if(st===null){K=!1,_t.stickX=0,_t.stickY=0;return}K=!0,ft=Math.max(-1,Math.min(1,+st||0)),bt=Math.max(-1,Math.min(1,+Xt||0))},pointerOff(){P=!1,W=!1,at=0}},pointer:{x:-1,y:-1,down:!1,pressed:!1,released:!1,moved:!1,inside:!1,wheel:0,type:"mouse",attach(st,Xt){_t.pointer.detach(),R=st,$=Xt;for(let[N,B]of V)st.addEventListener(N,B,N==="wheel"?{passive:!0}:void 0)},detach(){if(R){for(let[st,Xt]of V)R.removeEventListener(st,Xt);R=null,$=null}},feed(st,Xt,N){N&1&&!(q&1)&&(H=!0),O=st,S=Xt,q=N|0,A=!0}},attach(st){_t.detach(),Q=st,st.addEventListener("keydown",ot),st.addEventListener("keyup",tt),st.addEventListener("blur",nt)},detach(){Q&&(Q.removeEventListener("keydown",ot),Q.removeEventListener("keyup",tt),Q.removeEventListener("blur",nt),Q=null)},handleKey(st,Xt){let N=c.get(st);if(N===void 0)return!1;if(Xt){if(!v.has(st)){v.add(st);for(let B=0;B<a;B++)N&1<<B&&h[B]++;d|=N}}else if(v.delete(st))for(let B=0;B<a;B++)N&1<<B&&h[B]>0&&h[B]--;return!0},reset(){nt(),M=0,y.fill(0),Nt=[],Dt=0,_t.script.timelineDone=!0,P=!1,W=!1,at=0,K=!1,q=0,H=!1,k=0,L=!1,_t.pointer.down=_t.pointer.pressed=_t.pointer.released=!1,T=I=0,_t.mask=0,b.fill(xs),G=null,_t.script.playing=!1}},Gt=t.source!==void 0?t.source:typeof w.window<"u"?w.window:null;return Gt&&_t.attach(Gt),_t}B0();fn();Lo();Wa();Qn();u0();Zn();me();Cr();fn();pr();me();var up=new Float32Array(256);for(let t=0;t<256;t++){let e=t/255;up[t]=e<=.04045?e/12.92:Math.pow((e+.055)/1.055,2.4)}var aw=Math.PI*2;var ow=new Float32Array(128);function Ah(t,e,n,r={}){let a=e.width,i=e.height,s=Math.max(1,Math.round(r.steps??4)),o=n.length,l=new Int32Array(o*4),c=new Int16Array(o).fill(-1),u=[],f=0;for(let d=0;d<o;d++){let M=n[d],y=Math.max(0,Math.floor(M.x)),T=Math.max(0,Math.floor(M.y)),I=Math.min(a,Math.ceil(M.x+M.w)),b=Math.min(i,Math.ceil(M.y+M.h));l[d*4]=y,l[d*4+1]=T,l[d*4+2]=Math.max(y,I),l[d*4+3]=Math.max(T,b),u.push(f),f+=Math.max(0,I-y)*Math.max(0,b-T)}let m=new Uint8Array(f),p=new Uint8Array(f*3);for(let d=0;d<o;d++){let M=u[d];for(let y=l[d*4+1];y<l[d*4+3];y++)for(let T=l[d*4];T<l[d*4+2];T++,M++){let I=(y*a+T)*4;m[M]=e.aux[I+1],p[M*3]=e.albedo[I],p[M*3+1]=e.albedo[I+1],p[M*3+2]=e.albedo[I+2]}}let x=r.off===void 0?-1:r.off>>16&255,_=(r.off??0)>>8&255,w=(r.off??0)&255,g=(d,M)=>{let y=M/s,T=u[d],I=l[d*4],b=l[d*4+1],G=l[d*4+2],j=l[d*4+3];for(let X=b;X<j;X++)for(let C=I;C<G;C++,T++){if(!m[T])continue;let Q=(X*a+C)*4;if(e.aux[Q+1]=Math.round(m[T]*y),x>=0){let O=M===0;e.albedo[Q]=O?x:p[T*3],e.albedo[Q+1]=O?_:p[T*3+1],e.albedo[Q+2]=O?w:p[T*3+2]}}return c[d]=M,t.updateLayerRect(e.name,I,b,G-I,j-b)},v=(d,M)=>{if(d<0||d>=o)return!1;let y=Math.max(0,Math.min(s,Math.round((M>0?M:0)*s)));return y===c[d]?!1:(g(d,y),!0)},h=r.start??0;for(let d=0;d<o;d++)v(d,h);return{count:o,set:v,level:d=>c[d]<0?0:c[d]/s,setAll(d){let M=0;for(let y=0;y<o;y++)v(y,d(y))&&M++;return M}}}Cr();p0();w0();k0();F0();O0();D0();U0();var We=Object.freeze({EMPTY:0,SOLID:1,ONEWAY:2,LADDER:3,SLOPE_R:4,SLOPE_L:5,HAZARD:6,WATER:7,WATER_SURFACE:8,CRUMBLE:9,BREAKABLE:10}),cw=Object.freeze({".":[We.EMPTY,0]," ":[We.EMPTY,0],"#":[We.SOLID,1],"-":[We.ONEWAY,1],H:[We.LADDER,0]});var Ha=t=>t===We.SOLID||t===We.CRUMBLE||t===We.BREAKABLE;Wa();me();fn();var dp=t=>t>=xr?255:hn(t),mp=dn.behind,Va=()=>typeof performance<"u"?performance.now():Date.now();function pp(t,e,n,r,a,i){return[Math.ceil(Math.max(0,t-a)*n)+a,Math.ceil(Math.max(0,e-i)*r)+i]}var Th=(t,e,n)=>e*t+n/2*(1-t);function*xp(t){let e=Va(),n=An(),r=t.view??[n.w,n.h],a=t.grid??null,i=a?a.pxW:(t.size??r)[0],s=a?a.pxH:(t.size??r)[1],o=(t.seed??(a?a.seed:1))>>>0,l=Ra(o),c=t.budgetMs??0,u=Va(),f=[],m=[],p=[],x=new Uint8Array(i*s),_={},w={};for(let H of t.layers){if(_[H.name])throw new Error(`bakeScene: duplicate layer "${H.name}"`);let k=Array.isArray(H.parallax)?H.parallax[0]:H.parallax,A=Array.isArray(H.parallax)?H.parallax[1]:H.parallax,[z,P]=H.size??(k===1&&A===1?[i,s]:pp(i,s,k,A,r[0],r[1])),Y=new Ur(z,P);Y.view=r;let Z=H.brush??{};Y.brush({z:Z.z??H.z,occ:Z.occ??(k===1&&H.z<=mp?255:0),emis:Z.emis??0,nx:Z.nx??0,ny:Z.ny??0}),_[H.name]=Y,w[H.name]={...H,px:k,py:A,zb:dp(H.z)},H.z>=xr&&H.z<1&&f.push(`layer "${H.name}" at z ${H.z} is SKY (z \u2265 ${xr} \u2192 byte 255: unlit, unfogged); a lit, fogged far layer needs z < ${xr}`)}for(let H=1;H<t.layers.length;H++)for(let k=0;k<H;k++)Math.abs(t.layers[H].z-t.layers[k].z)<.045&&f.push(`layers "${t.layers[k].name}" and "${t.layers[H].name}" have z closer than 0.045: the renderer may merge their scroll classes`);let g=H=>{let k=w[H];if(!k)throw new Error(`bakeScene: no layer "${H}"`);return k},v=new Set,h={seed:o,stage:"",rng:l,fork:H=>l.fork(typeof H=="string"?go(H):H),view:r,width:i,height:s,grid:a,surface:null,layers:_,defs:w,toLayerX:(H,k)=>Th(g(H).px,k,r[0]),toLayerY:(H,k)=>Th(g(H).py,k,r[1]),toLayer:(H,k,A)=>[h.toLayerX(H,k),h.toLayerY(H,A)],fromLayer:(H,k,A)=>{let z=g(H);return[(k-r[0]/2*(1-z.px))/z.px,(A-r[1]/2*(1-z.py))/z.py]},keep:(H,k)=>{H|=0,k|=0,H>=0&&k>=0&&H<i&&k<s&&(x[k*i+H]=1)},addLight:H=>{m.push(H)},addDynamic:H=>{p.push(H)},due:()=>c>0&&Va()-u>=c,warn:H=>{v.has(H)||(v.add(H),f.push(H))},data:t.data??{}},d={};function*M(H,k){let A=Va(),z=0,P=k();if(P&&typeof P.next=="function")for(;;){let Y=P.next();if(Y.done){P=Y.value;break}z+=Va()-A,(yield)!==!1&&(u=Va()),A=Va()}return z+=Va()-A,d[H]=(d[H]??0)+z,P}a&&(h.surface=yield*M("surface",()=>bp(a,h.due)));let y={},T=()=>{let H=0;for(let k in _)H+=_[k].rejected;return H};for(let H of t.stages){h.stage=H.name,h.rng=l.fork(go(H.name));let k=h.rng;h.fork=P=>k.fork(typeof P=="string"?go(P):P);let A=T();yield*M(H.name,()=>H.paint(h));let z=T()-A;z>0&&(y[H.name]=(y[H.name]??0)+z),yield H.name}h.stage="finish";let I=0,b=0,G=0,j=0,X=Va();for(let H of t.layers){if(!H.finish)continue;let k=H.finish===!0?{}:H.finish,A=_[H.name],z=A.w===i&&A.h===s,P=z?x:null;if(k.join!==!1&&(I+=Sh(A,P),I+=Sh(A,P)),k.despeckle&&a&&h.surface&&z){let Y=typeof k.despeckle=="object"?k.despeckle:{};j+=_p(A,h.surface.solid,P,Y.zMin??1,Y.zMax??255).orphans}k.normals!==!1&&(b+=vp(A,k.bevelRadius??2,k.bevelDepthGap??10,0,A.h,k.thinFlat!==!1)),k.normals!==!1&&k.joinNormals!==!1&&(G+=kp(A)),h.due()&&(yield,u=Va())}d.finish=Va()-X;let C=[],Q={};for(let H of t.layers){let k=_[H.name],A=Ap(k);if(Q[H.name]={w:k.w,h:k.h,filled:A},A===0&&!t.keepEmpty)continue;let z=w[H.name];C.push(k.toLayer(H.name,H.z,[z.px,z.py]))}let O={};for(let H of t.layers){let k=w[H.name];if(k.px!==1||k.py!==1)continue;let A=Mp(_[H.name]);if(A>0&&(O[H.name]=A),A>=yp){let z=`layer "${H.name}": ${Math.round(A*100)} % of its px are back-wall depth (z \u2265 ${Eh.toFixed(2)}) with occ 255 \u2014 an occluder the size of a wall. Lights in front of it show hard star-shaped cores and the wall stays dark. Back walls, panels and fixtures behind the actors take occ 0: brush({ z: Z.WALL, occ: 0 }) (a parallax-1 layer starts at occ 255).`;f.push(z),typeof console<"u"&&console.warn(`[bake] ${z}`)}}let S=0;for(let H in d)S+=d[H];d.total=S;let q=i*s/(r[0]*r[1]);return{layers:C,buffers:_,surface:h.surface,lights:m,dynamic:p,ctx:h,stats:{ms:d,screens:q,msPerScreen:S/Math.max(1e-6,q),joined:I,bevelPx:b,normalsJoined:G,orphans:j,layers:Q,warnings:f,hidden:y,wallOcc:O}}}var Eh=dn.Z.WALL-.04,yp=.08;function Mp(t){let e=hn(Eh),n=hn(dn.playMax+.02),r=t.albedo,a=t.aux,i=t.w*t.h,s=0;for(let o=0;o<i;o++){let l=a[o*4];l>=e&&l<=n&&r[o*4+3]>=128&&s++}return i>0?s/i:0}function zh(t){let e=xp({...t,budgetMs:0});for(;;){let n=e.next();if(n.done)return n.value}}function Lh(t,e,n={}){let r=n.play??"SURFACE",a=e??t.bands.filter(s=>s.parallax!==1&&s.z<.97||s.name===r).map(s=>s.name),i=[];for(let s of a){let o=t.bands.find(l=>l.name===s);if(!o)throw new Error(`layersFromDepth: no band ${s}`);i.push({name:s.toLowerCase(),z:o.z,parallax:o.parallax,finish:s===r})}return i.sort((s,o)=>o.z-s.z)}var wp=Object.freeze({top:!0,bottom:!0,left:!0,right:!0});function*gp(t,e,n,r,a){let i=e*n,s=new Uint8Array(i),o=new Uint8Array(i);r()&&(yield);let l=new Uint8Array(i),c=new Uint8Array(i);r()&&(yield);let u=n>512?31:63;for(let g=0;g<e;g++){let v=a.top?200:0;for(let h=0,d=g;h<n;h++,d+=e)v=t[d]?v<255?v+1:255:0,s[d]=v;v=a.bottom?200:0;for(let h=n-1,d=(n-1)*e+g;h>=0;h--,d-=e)v=t[d]?v<255?v+1:255:0,o[d]=v;(g&u)===u&&r()&&(yield)}for(let g=0;g<n;g++){let v=a.left?200:0;for(let h=0,d=g*e;h<e;h++,d++)v=t[d]?v<255?v+1:255:0,l[d]=v;v=a.right?200:0;for(let h=e-1,d=g*e+e-1;h>=0;h--,d--)v=t[d]?v<255?v+1:255:0,c[d]=v;(g&31)===31&&r()&&(yield)}r()&&(yield);let f=e+2,m=n+2,p=new Uint16Array(f*m),x=function*(){for(let g=1;g<=n;g++){(g&31)===0&&r()&&(yield);for(let v=1,h=g*f+1;v<=e;v++,h++){let d=p[h];if(d===0)continue;let M=p[h-1]+3;M<d&&(d=M),M=p[h-f]+3,M<d&&(d=M),M=p[h-f-1]+4,M<d&&(d=M),M=p[h-f+1]+4,M<d&&(d=M),p[h]=d}}for(let g=n;g>=1;g--){(g&31)===0&&r()&&(yield);for(let v=e,h=g*f+e;v>=1;v--,h--){let d=p[h];if(d===0)continue;let M=p[h+1]+3;M<d&&(d=M),M=p[h+f]+3,M<d&&(d=M),M=p[h+f+1]+4,M<d&&(d=M),M=p[h+f-1]+4,M<d&&(d=M),p[h]=d}}},_=new Uint8Array(i),w=new Uint8Array(i);r()&&(yield),p.fill(6e4),a.top||p.fill(0,0,f),a.bottom||p.fill(0,(m-1)*f,m*f);for(let g=0;g<m;g++)a.left||(p[g*f]=0),a.right||(p[g*f+f-1]=0);for(let g=0;g<n;g++){for(let v=0,h=g*e,d=(g+1)*f+1;v<e;v++,h++,d++)p[d]=t[h]?6e4:0;(g&127)===127&&r()&&(yield)}r()&&(yield),yield*x(),r()&&(yield);for(let g=0;g<n;g++){for(let v=0,h=g*e,d=(g+1)*f+1;v<e;v++,h++,d++){let M=(p[d]+1)/3|0;_[h]=M>255?255:M}(g&127)===127&&r()&&(yield)}r()&&(yield),p.fill(6e4);for(let g=0;g<n;g++){for(let v=0,h=g*e,d=(g+1)*f+1;v<e;v++,h++,d++)p[d]=t[h]?0:6e4;(g&127)===127&&r()&&(yield)}r()&&(yield),yield*x(),r()&&(yield);for(let g=0;g<n;g++){for(let v=0,h=g*e,d=(g+1)*f+1;v<e;v++,h++,d++){let M=(p[d]+1)/3|0;w[h]=M>255?255:M}(g&127)===127&&r()&&(yield)}return r()&&(yield),{up:s,dn:o,lf:l,rt:c,dist:_,distOut:w}}function*bp(t,e){let n=8,r=t.w,a=t.h,i=t.pxW,s=t.pxH,o=i*s,l=t.kinds,c=t.mats,u=new Uint8Array(o),f=new Uint8Array(o),m=new Uint8Array(r*a);for(let k=0;k<r*a;k++)l[k]===We.EMPTY&&c[k]&&(m[k]=c[k]);let p=k=>k===We.BREAKABLE||k===We.CRUMBLE,x=k=>k===We.ONEWAY||k===We.LADDER||k===We.HAZARD||p(k);for(let k=0;k<a;k++)for(let A=0;A<r;A++){if(!x(l[k*r+A]))continue;let z=A-1,P=A+1;for(;z>=0&&x(l[k*r+z]);)z--;for(;P<r&&x(l[k*r+P]);)P++;let Y=z>=0&&l[k*r+z]===We.EMPTY?c[k*r+z]:0,Z=P<r&&l[k*r+P]===We.EMPTY?c[k*r+P]:0;if(Y&&Y===Z){m[k*r+A]=Y;continue}for(z=k-1,P=k+1;z>=0&&x(l[z*r+A]);)z--;for(;P<a&&x(l[P*r+A]);)P++;let W=z>=0&&l[z*r+A]===We.EMPTY?c[z*r+A]:0,at=P<a&&l[P*r+A]===We.EMPTY?c[P*r+A]:0;W&&W===at?m[k*r+A]=W:Y&&W&&Y===W||Y&&at&&Y===at?m[k*r+A]=Y:Z&&W&&Z===W||Z&&at&&Z===at?m[k*r+A]=Z:l[k*r+A]===We.BREAKABLE&&(m[k*r+A]=Y||Z||W||at)}e()&&(yield);for(let k=0;k<a;k++){(k&7)===7&&e()&&(yield);for(let A=0;A<r;A++){let z=l[k*r+A],P=c[k*r+A],Y=m[k*r+A];if(Y)for(let W=0;W<n;W++)f.fill(Y,(k*n+W)*i+A*n,(k*n+W)*i+A*n+n);if(z===We.EMPTY)continue;let Z=P||1;if(Ha(z))for(let W=0;W<n;W++)u.fill(Z,(k*n+W)*i+A*n,(k*n+W)*i+A*n+n);else if(z===We.SLOPE_R||z===We.SLOPE_L)for(let W=0;W<n;W++)for(let at=0;at<n;at++){let L=z===We.SLOPE_R?at:n-1-at;W>=n-1-L&&(u[(k*n+W)*i+A*n+at]=Z)}}}e()&&(yield);let{up:_,dn:w,lf:g,rt:v,dist:h,distOut:d}=yield*gp(u,i,s,e,wp),M=(k,A)=>k<0||A<0||k>=r||A>=a?We.SOLID:l[A*r+k],y=(k,A)=>k<0||A<0||k>=r||A>=a?0:c[A*r+k]||1,T=(k,A)=>Ha(M(k,A)),I=k=>k===We.SLOPE_R||k===We.SLOPE_L,b=new Float32Array(r*a),G=new Uint8Array(r*a),j=18;for(let k=0;k<a;k++){for(let A=0;A<r;A++){let z=0,P=0;for(let Y=-1;Y<=1;Y++){let Z=1;for(let W=1;;W++){let at=k-W;if(at<0)break;let L=A+Math.round(Y*W*.5);if(L<0||L>=r){P++,W<=j&&(Z=(W-1)/j);break}let R=l[at*r+L];if(Ha(R)||I(R)){P++,W<=j&&(Z=(W-1)/j);break}}z+=Z}b[k*r+A]=z/3,G[k*r+A]=P}(k&7)===7&&e()&&(yield)}let X=(k,A)=>{for(k=k<0?0:k>=r?r-1:k,A=A<0?0:A>=a?a-1:A;A>0&&(Ha(l[A*r+k])||I(l[A*r+k]));)A--;return b[A*r+k]};e()&&(yield);let C=[],Q=[],O=[],S=[],q=[];for(let k=0;k<a;k++){let A=null,z=null;for(let P=0;P<=r;P++){let Y=P<r?l[k*r+P]:-1,Z=P<r?y(P,k):-1,W=M(P,k-1),at=P<r&&(Ha(Y)||Y===We.ONEWAY)&&!Ha(W)&&!I(W);A&&(!at||A.mat!==Z||A.kind!==Y)&&(A.sky/=A.len/n,C.push(A),A=null),at&&(A||(A={tx:P,ty:k,x:P*n,y:k*n,len:0,mat:Z,kind:Y,sky:0}),A.len+=n,A.sky+=X(P,k-1));let L=P<r&&(Ha(Y)||I(Y))&&!T(P,k+1);z&&(!L||z.mat!==Z)&&(Q.push(z),z=null),L&&(z||(z={tx:P,ty:k,x:P*n,y:(k+1)*n,len:0,mat:Z,kind:Y}),z.len+=n)}(k&31)===31&&e()&&(yield)}e()&&(yield);for(let k=0;k<r;k++){(k&31)===31&&e()&&(yield);for(let z of[-1,1]){let P=null;for(let Y=0;Y<=a;Y++){let Z=Y<a?l[Y*r+k]:-1,W=Y<a?y(k,Y):-1,at=M(k+z,Y),L=Ha(at)||(z<0?at===We.SLOPE_R:at===We.SLOPE_L),R=Y<a&&Ha(Z)&&!L;P&&(!R||P.mat!==W)&&(O.push(P),P=null),R&&(P||(P={tx:k,ty:Y,x:z<0?k*n:(k+1)*n,y:Y*n,len:0,mat:W,kind:Z,side:z}),P.len+=n)}}let A=null;for(let z=0;z<=a;z++){let P=z<a&&l[z*r+k]===We.LADDER;A&&!P&&(q.push(A),A=null),P&&(A||(A={tx:k,ty:z,x:k*n,y:z*n,len:0,mat:c[z*r+k],kind:We.LADDER}),A.len+=n)}}e()&&(yield);for(let k=0;k<a;k++)for(let A=0;A<r;A++){let z=l[k*r+A];if(!I(z))continue;let P=z===We.SLOPE_R?1:-1,Y=y(A,k),Z=A-P,W=k+1;if(Z>=0&&Z<r&&W<a&&l[W*r+Z]===z&&y(Z,W)===Y)continue;let at=0,L=0;for(;;){let R=A+P*at,$=k-at;if(R<0||R>=r||$<0||l[$*r+R]!==z||y(R,$)!==Y)break;L+=X(R,$-1),at++}S.push({tx:A,ty:k,x:P>0?A*n:(A+1)*n,y:(k+1)*n,len:at*n,mat:Y,kind:z,dir:P,sky:L/at})}let H=[];e()&&(yield);for(let k=1;k<a;k++)for(let A=1;A<r;A++){let z=T(A-1,k-1),P=T(A,k-1),Y=T(A-1,k),Z=T(A,k),W=(z?1:0)+(P?1:0)+(Y?1:0)+(Z?1:0);if(W!==1&&W!==3)continue;let at=W===1,L=(at?z||Y:!z||!Y)?-1:1,R=(at?z||P:!z||!P)?-1:1,$=at?-L:L,K=at?-R:R,ft=at?A+(L<0?-1:0):A+(L<0?0:-1),bt=at?k+(R<0?-1:0):k+(R<0?0:-1);H.push({x:A*n,y:k*n,convex:at,sx:$,sy:K,mat:y(ft,bt)})}return{w:i,h:s,tw:r,th:a,solid:u,back:f,backTile:m,dist:h,distOut:d,up:_,dn:w,lf:g,rt:v,skyTile:b,roofTile:G,roofed:(k,A)=>{let z=k>>3,P=A>>3;return z<0||P<0||z>=r||P>=a?0:G[P*r+z]/3},tops:C,undersides:Q,walls:O,slopes:S,ladders:q,corners:H,sky:(k,A)=>X(k>>3,A>>3),solidAt:(k,A)=>k<0||A<0||k>=i||A>=s?255:u[A*i+k],distAt:(k,A)=>k<0||A<0||k>=i||A>=s?255:h[A*i+k]}}function _p(t,e,n,r=1,a=255,i=1,s=t.h-1){let o=t.w,l=t.h,c=t.albedo,u=t.aux,f=o*4,m=0,p=0;i<1&&(i=1),s>l-1&&(s=l-1);for(let x=i;x<s;x++)for(let _=1,w=x*o+1;_<o-1;_++,w++){if(e&&!e[w]||n&&n[w])continue;let g=w*4,v=u[g];if(v===0||v<r||v>a||u[g+1]!==0)continue;let h=g-4,d=g+4,M=g-f,y=g+f;if(u[h]===0||u[d]===0||u[M]===0||u[y]===0||(u[h]===v?1:0)+(u[d]===v?1:0)+(u[M]===v?1:0)+(u[y]===v?1:0)<3)continue;p++;let T=c[g]<<16|c[g+1]<<8|c[g+2],I=c[h]<<16|c[h+1]<<8|c[h+2];if(I===T)continue;let b=c[d]<<16|c[d+1]<<8|c[d+2];if(b===T)continue;let G=c[M]<<16|c[M+1]<<8|c[M+2];if(G===T)continue;let j=c[y]<<16|c[y+1]<<8|c[y+2];if(j===T)continue;let X=M-4,C=M+4,Q=y-4,O=y+4;if((c[X]<<16|c[X+1]<<8|c[X+2])===T&&(c[O]<<16|c[O+1]<<8|c[O+2])===T||(c[C]<<16|c[C+1]<<8|c[C+2])===T&&(c[Q]<<16|c[Q+1]<<8|c[Q+2])===T)continue;m++;let S=I;I===b||I===G||I===j?S=I:b===G||b===j?S=b:G===j&&(S=G),c[g]=S>>16&255,c[g+1]=S>>8&255,c[g+2]=S&255}return{orphans:m,tested:p}}var j0=4,Xr=12;function Sh(t,e,n=1,r=t.h-1){let a=t.w,i=t.h,s=t.albedo,o=t.aux,l=a*4,c=0;n<1&&(n=1),r>i-1&&(r=i-1);for(let u=n;u<r;u++)for(let f=1,m=u*a+1;f<a-1;f++,m++){let p=m*4,x=o[p];if(x===0||o[p+1]!==0||e&&e[m])continue;let _=s[p],w=s[p+1],g=s[p+2],v=p-4,h=p+4,d=p-l,M=p+l;if(o[v]!==0&&s[v]===_&&s[v+1]===w&&s[v+2]===g||o[h]!==0&&s[h]===_&&s[h+1]===w&&s[h+2]===g)continue;let y=o[d]!==0&&s[d]===_&&s[d+1]===w&&s[d+2]===g,T=o[M]!==0&&s[M]===_&&s[M+1]===w&&s[M+2]===g;if(y||T){let q=1;if(y)for(let H=d,k=u-1;q<j0&&k>=0&&o[H]!==0&&s[H]===_&&s[H+1]===w&&s[H+2]===g;H-=l,k--)q++;if(T)for(let H=M,k=u+1;q<j0&&k<i&&o[H]!==0&&s[H]===_&&s[H+1]===w&&s[H+2]===g;H+=l,k++)q++;if(q>=j0)continue}else{let q=d-4,H=d+4,k=M-4,A=M+4;if(o[q]!==0&&o[A]!==0&&s[q]===_&&s[q+1]===w&&s[q+2]===g&&s[A]===_&&s[A+1]===w&&s[A+2]===g||o[H]!==0&&o[k]!==0&&s[H]===_&&s[H+1]===w&&s[H+2]===g&&s[k]===_&&s[k+1]===w&&s[k+2]===g)continue}let I=o[v]!==0&&o[v+1]===0&&(o[v]>x?o[v]-x:x-o[v])<=Xr,b=o[h]!==0&&o[h+1]===0&&(o[h]>x?o[h]-x:x-o[h])<=Xr,G=!y&&o[d]!==0&&o[d+1]===0&&(o[d]>x?o[d]-x:x-o[d])<=Xr,j=!T&&o[M]!==0&&o[M+1]===0&&(o[M]>x?o[M]-x:x-o[M])<=Xr,X=I?s[v]<<16|s[v+1]<<8|s[v+2]:-1,C=b?s[h]<<16|s[h+1]<<8|s[h+2]:-2,Q=G?s[d]<<16|s[d+1]<<8|s[d+2]:-3,O=j?s[M]<<16|s[M+1]<<8|s[M+2]:-4,S=-1;I&&(X===C||X===Q||X===O)?S=v:b&&(C===Q||C===O)?S=h:G&&Q===O?S=d:I&&b?S=(f^u)&1?v:h:S=I?v:b?h:G?d:j?M:-1,!(S<0)&&(s[p]=s[S],s[p+1]=s[S+1],s[p+2]=s[S+2],o[p]=o[S],o[p+2]=o[S+2],o[p+3]=o[S+3],c++)}return c}function vp(t,e=2,n=10,r=0,a=t.h,i=!0){let s=t.w,o=t.h,l=t.aux,c=s*4,u=0;r<0&&(r=0),a>o&&(a=o);for(let f=r;f<a;f++){let m=f>=e&&f<o-e;for(let p=0,x=f*c;p<s;p++,x+=4){let _=l[x];if(_===0)continue;let w=_+n;if(m&&p>=e&&p<s-e){let d=l[x-4];if(d!==0&&d<=w&&(d=l[x+4],d!==0&&d<=w&&(d=l[x-c],d!==0&&d<=w&&(d=l[x+c],d!==0&&d<=w&&(d=l[x-e*4],d!==0&&d<=w&&(d=l[x+e*4],d!==0&&d<=w&&(d=l[x-e*c],d!==0&&d<=w&&(d=l[x+e*c],d!==0&&d<=w&&(d=l[x-c-4],d!==0&&d<=w&&(d=l[x-c+4],d!==0&&d<=w&&(d=l[x+c-4],d!==0&&d<=w&&(d=l[x+c+4],d!==0&&d<=w))))))))))))continue}if(i&&m&&p>=e&&p<s-e){let d=l[x-4],M=1;if(d!==0&&d<=w&&(M++,d=l[x-8],d!==0&&d<=w&&M++),d=l[x+4],d!==0&&d<=w&&(M++,d=l[x+8],d!==0&&d<=w&&M++),M<=2||(d=l[x-c],M=1,d!==0&&d<=w&&(M++,d=l[x-2*c],d!==0&&d<=w&&M++),d=l[x+c],d!==0&&d<=w&&(M++,d=l[x+2*c],d!==0&&d<=w&&M++),M<=2))continue}let g=0,v=0;for(let d=-e;d<=e;d++){let M=f+d;if(!(M<0||M>=o))for(let y=-e;y<=e;y++){if(y===0&&d===0)continue;let T=p+y;if(T<0||T>=s)continue;let I=l[(M*s+T)*4];if(I===0||I>w){let b=1/(y*y+d*d);g+=y*b,v+=d*b}}}let h=Math.sqrt(g*g+v*v);if(h>1e-4){let d=Math.min(1,h/e)/h;l[x+2]=Math.round(g*d*127+128),l[x+3]=Math.round(v*d*127+128),u++}}}return u}function kp(t,e=1,n=t.h-1){let r=t.w,a=t.h,i=t.albedo,s=t.aux,o=r*4,l=0;e<1&&(e=1),n>a-1&&(n=a-1);for(let c=e;c<n;c++)for(let u=1,f=(c*r+1)*4;u<r-1;u++,f+=4){let m=s[f];if(m===0)continue;let p=i[f],x=i[f+1],_=i[f+2],w=s[f+2],g=s[f+3],v=f-4,h=f+4,d=f-o,M=f+o,y=s[v],T=y!==0&&i[v]===p&&i[v+1]===x&&i[v+2]===_&&(y>m?y-m:m-y)<=Xr;if(T&&s[v+2]===w&&s[v+3]===g)continue;y=s[h];let I=y!==0&&i[h]===p&&i[h+1]===x&&i[h+2]===_&&(y>m?y-m:m-y)<=Xr;if(I&&s[h+2]===w&&s[h+3]===g)continue;y=s[d];let b=y!==0&&i[d]===p&&i[d+1]===x&&i[d+2]===_&&(y>m?y-m:m-y)<=Xr;if(b&&s[d+2]===w&&s[d+3]===g)continue;y=s[M];let G=y!==0&&i[M]===p&&i[M+1]===x&&i[M+2]===_&&(y>m?y-m:m-y)<=Xr;if(G&&s[M+2]===w&&s[M+3]===g||!T&&!I&&!b&&!G)continue;let j=T?s[v+2]<<8|s[v+3]:-1,X=I?s[h+2]<<8|s[h+3]:-2,C=b?s[d+2]<<8|s[d+3]:-3,Q=G?s[M+2]<<8|s[M+3]:-4,O;T&&(j===X||j===C||j===Q)?O=v:I&&(X===C||X===Q)?O=h:b&&C===Q?O=d:T&&I?O=(u^c)&1?v:h:O=T?v:I?h:b?d:M,s[f+2]=s[O+2],s[f+3]=s[O+3],l++}return l}function Ap(t){let e=t.aux,n=0;for(let r=0;r<e.length;r+=4)e[r]!==0&&n++;return n}me();var qs=.001,Tp={FOCUS_OFFSET_Y:-18,LOOKAHEAD_X:40,LOOKAHEAD_SPEED:110,LOOKAHEAD_EASE_PX:10,LOOKAHEAD_FLIP_TIME:.3,DEADZONE_X:24,AIR_BAND_Y:56,FALL_TRACK_SPEED:220,FALL_LOOK_Y:32,K_X:24,K_Y:5,K_FALL:10,LOOK_HOLD_TIME:.6,LOOK_PAN_Y:64,LOOK_PAN_SPEED:160,ZONE_BLEND_TIME:.4,FRAME_BOTTOM:30,FRAME_TOP:28,FRAME_SIDE:28,ARRIVE_LOOK_Y:0,ARRIVE_HOLD:.5,ARRIVE_EASE:40,LOCK_BLEND_TIME:.6,LOCK_PAN_SPEED:200,SHAKE_MAX_X:6,SHAKE_MAX_Y:4,SHAKE_SPEED:25,SHAKE_RESTART:.1,TRAUMA_DECAY:2,KICK_DECAY:14},Sp=Object.freeze(["FOCUS_OFFSET_Y","LOOKAHEAD_X","LOOKAHEAD_SPEED","LOOKAHEAD_EASE_PX","DEADZONE_X","AIR_BAND_Y","FALL_TRACK_SPEED","FALL_LOOK_Y","LOOK_PAN_Y","LOOK_PAN_SPEED","FRAME_BOTTOM","FRAME_TOP","FRAME_SIDE","ARRIVE_LOOK_Y","ARRIVE_EASE","LOCK_PAN_SPEED","SHAKE_MAX_X","SHAKE_MAX_Y"]);function Fh(t={}){let e=An(),n=t.viewW??e.w,r=t.viewH??e.h,a={...nr(Tp,Sp,t.unit??[n,r]),...t.tuning||{}},i=t.seed??11,s=0,o=0,l=0,c=0,u=0,f=0,m=0,p=NaN,x=0,_=0,w=0,g=0,v=0,h=0,d=0,M=0,y=0,T=0,I=0,b=!1,G=0,j=0,X=n,C=r,Q=[],O=null,S=1,q=a.ZONE_BLEND_TIME,H=0,k=0,A=!1,z=0,P=0,Y=0,Z=0,W=0,at=0,L=!1,R=0,$=a.LOCK_BLEND_TIME,K=0,ft=0,bt=0,Nt=0,Dt=!1,Ut=!1,Lt=0,lt=0,Ct=0,ht=0,Pt=nt=>{let ut=Y+a.FRAME_SIDE-n,pt=z-a.FRAME_SIDE;return ut>pt?(ut+pt)/2:nt<ut?ut:nt>pt?pt:nt},Ot=nt=>{let ut=Z+a.FRAME_BOTTOM-r,pt=P-a.FRAME_TOP;return ut>pt?(ut+pt)/2:nt<ut?ut:nt>pt?pt:nt},V=(nt,ut,pt)=>pt<=n?ut+(pt-n)/2:Jo(nt,ut,ut+pt-n),ct=(nt,ut,pt)=>pt<=r?ut+(pt-r)/2:Jo(nt,ut,ut+pt-r);function rt(nt,ut){for(let pt=0;pt<Q.length;pt++){let _t=Q[pt].rect;if(nt>=_t[0]&&nt<_t[0]+_t[2]&&ut>=_t[1]&&ut<_t[1]+_t[3])return Q[pt]}return null}function Mt(nt,ut){let pt=Math.floor(nt),_t=nt-pt;_t=_t*_t*(3-2*_t);let Gt=(pt&1?-1:1)*(pt===0?1:.6+.4*ps(pt,ut)),st=(pt&1?1:-1)*(pt===-1?1:.6+.4*ps(pt+1,ut));return Gt+(st-Gt)*_t}let F=0,et=0;function ot(){let nt=s+l,ut=o+_+w+W;if(O){if(O.type==="camera-offset"&&O.offset)nt+=O.offset[0],ut+=O.offset[1];else if(O.type==="camera-vista"){let Gt=O.rect;nt=O.target?O.target[0]:Gt[0]+Gt[2]/2,ut=O.target?O.target[1]:Gt[1]+Gt[3]/2}}let pt=Pt(nt-n/2),_t=Ot(ut-r/2);if(O&&O.type==="camera-lock"){let Gt=O.bounds||O.rect;O.lockX!==!1&&(pt=V(pt,Gt[0],Gt[2])),O.lockY!==!1&&(_t=ct(_t,Gt[1],Gt[3]))}if(Lt=pt,lt=_t,R>0){let Gt=R*R*(3-2*R),st=V(pt,K,ft-K);if(pt=L?Ct+(st-Ct)*Gt:pt+(st-pt)*Gt,Dt){let Xt=ct(_t,bt,Nt-bt);_t=L?ht+(Xt-ht)*Gt:_t+(Xt-_t)*Gt}}F=V(pt,G,X),et=ct(_t,j,C)}let tt={x:0,y:0,prevX:0,prevY:0,shakeX:0,shakeY:0,viewW:n,viewH:r,trauma:0,shakeEnabled:!0,tuning:a,get cx(){return tt.x+n/2},get cy(){return tt.y+r/2},get baseX(){return h},get baseY(){return d},get lookX(){return l},get lookSide(){return c},get zone(){return O},get locked(){return L},get lockWeight(){return R},get arriveLook(){return W},get window(){return[s-a.DEADZONE_X/2,o-a.AIR_BAND_Y,a.DEADZONE_X,a.AIR_BAND_Y*2]},setBounds(nt,ut,pt,_t){G=nt,j=ut,X=pt,C=_t},setZones(nt){Q=(nt||[]).filter(ut=>ut&&typeof ut.type=="string"&&ut.type.startsWith("camera-")&&ut.rect),O=null},setScene(nt){tt.setBounds(0,0,nt.pxW,nt.pxH),tt.setZones(nt.zones??(nt.def&&nt.def.zones)??null),L=!1,R=0,Ut=!1,W=0,at=0},setRoom(nt){tt.setScene(nt)},setLock(nt,ut,pt){let _t=Math.min(nt,ut),Gt=Math.max(nt,ut),st=!!pt&&typeof pt.y0=="number"&&typeof pt.y1=="number",Xt=st&&pt?Math.min(pt.y0,pt.y1):0,N=st&&pt?Math.max(pt.y0,pt.y1):0;L&&_t===K&&Gt===ft&&st===Dt&&(!st||Xt===bt&&N===Nt)||(K=_t,ft=Gt,Dt=st,bt=Xt,Nt=N,$=pt&&typeof pt.blend=="number"?Math.max(0,pt.blend):a.LOCK_BLEND_TIME,Ut=!(pt&&typeof pt.blend=="number"),Ct=h,ht=d,R=0,L=!0,(!A||$<=0)&&(R=1))},clearLock(nt){nt&&typeof nt.blend=="number"?($=Math.max(0,nt.blend),Ut=!1):L&&($=a.LOCK_BLEND_TIME,Ut=!0),L=!1,(!A||$<=0)&&(R=0)},addTrauma(nt){nt>0&&((tt.trauma<=0||nt>=a.SHAKE_RESTART)&&(M=0,y++),tt.trauma=Jo(tt.trauma+nt,0,1))},kick(nt,ut){T+=nt,I+=ut},snap(nt,ut){s=nt.x+nt.w/2,o=nt.y+nt.h/2+a.FOCUS_OFFSET_Y,z=nt.x,P=nt.y,Y=nt.x+nt.w,Z=nt.y+nt.h,l=0,_=0,w=0,g=0,v=0,c=0,u=0,f=0,m=0,p=s,x=0,W=0,at=0;let pt=ut||nt.camArrive;pt&&((pt.dirX>0||pt.dirX<0)&&(c=pt.dirX>0?1:-1,l=c*(a.LOOKAHEAD_X+a.DEADZONE_X/2)),(pt.dirY>0||pt.dirY<0)&&(W=(pt.dirY>0?1:-1)*a.ARRIVE_LOOK_Y,at=a.ARRIVE_HOLD),nt.camArrive===pt&&(nt.camArrive=null)),L&&(R=1),O=rt(s,o),S=1,ot(),h=H=F,d=k=et,T=I=0,tt.x=tt.prevX=h,tt.y=tt.prevY=d,tt.shakeX=tt.shakeY=0,A=!0},place(nt,ut){return s=nt+n/2,o=ut+r/2,l=0,_=0,w=0,g=0,v=0,c=0,u=0,f=0,m=0,p=s,x=0,W=0,at=0,O=null,S=1,h=H=F=V(nt,G,X),d=k=et=ct(ut,j,C),T=I=0,tt.x=tt.prevX=h,tt.y=tt.prevY=d,tt.shakeX=tt.shakeY=0,A=!0,tt},placeCentre(nt,ut){return tt.place(nt-n/2,ut-r/2)},update(nt,ut){A||tt.snap(ut),tt.prevX=tt.x,tt.prevY=tt.y;let pt=ut.vx||0,_t=ut.vy||0,Gt=ut.x+ut.w/2,st=ut.y+ut.h/2+a.FOCUS_OFFSET_Y;z=ut.x,P=ut.y,Y=ut.x+ut.w,Z=ut.y+ut.h;let Xt=a.DEADZONE_X/2;Gt>s+Xt?s=Gt-Xt:Gt<s-Xt&&(s=Gt+Xt);let N=Gt-p;p=Gt,(N!==N||Math.abs(N)>32||ut.camHoldLook)&&(N=0);let B=N>0?1:N<0?-1:0;if(B!==0&&(B!==u&&(u=B,f=0,m=0),f+=N*B,m+=nt,u!==c&&(f>=a.DEADZONE_X||m>=a.LOOKAHEAD_FLIP_TIME-1e-6)&&(c=u,x=0),B===c)){let qt=ei(a.K_X,nt);x=Math.max(x,Math.min(Math.abs(pt),200));let Ft=x*nt*(1-qt)/qt,xt=c*(a.LOOKAHEAD_X+Xt+Ft),$t=Math.abs(xt-l),Wt=a.LOOKAHEAD_SPEED*nt,Yt=$t>=a.LOOKAHEAD_EASE_PX?Wt:Math.max(Wt*.12,Wt*$t/a.LOOKAHEAD_EASE_PX);l=Yr(l,xt,Yt)}let yt=ut.camAnchored!==void 0?ut.camAnchored:!!ut.onGround;if(b=!yt&&_t>a.FALL_TRACK_SPEED&&st>o,yt||b?o=st:st<o-a.AIR_BAND_Y?o=st+a.AIR_BAND_Y:st>o+a.AIR_BAND_Y&&(o=st-a.AIR_BAND_Y),_=Yr(_,b?a.FALL_LOOK_Y:0,120*nt),W!==0&&(yt&&at>0&&(at-=nt),at<=0&&(W=Yr(W,0,a.ARRIVE_EASE*nt))),Ut){Ut=!1,ot();let qt=L?Ct:Lt,Ft=L?ht:lt,xt=Math.abs(V(Lt,K,ft-K)-qt);Dt&&(xt=Math.max(xt,Math.abs(ct(lt,bt,Nt-bt)-Ft))),a.LOCK_PAN_SPEED>0&&xt/a.LOCK_PAN_SPEED>$&&($=xt/a.LOCK_PAN_SPEED)}(L?R<1:R>0)&&(R=$>0?Yr(R,L?1:0,nt/$):L?1:0);let jt=ut.camLook||0;jt!==0&&jt===v?g+=nt:(g=0,v=jt),w=Yr(w,g>=a.LOOK_HOLD_TIME?jt*a.LOOK_PAN_Y:0,a.LOOK_PAN_SPEED*nt);let Tt=rt(Gt,st);if(Tt!==O){ot();let qt=S*S*(3-2*S);H+=(F-H)*qt,k+=(et-k)*qt,q=Tt&&Tt.blend!==void 0?Tt.blend:O&&O.blend!==void 0?O.blend:a.ZONE_BLEND_TIME,O=Tt,S=q>0?0:1}S<1&&(S=Math.min(1,S+nt/q)),ot();let kt=S*S*(3-2*S),Et=H+(F-H)*kt,It=k+(et-k)*kt;S<1&&R<=0&&!(O&&O.type==="camera-lock")&&(Et=V(Pt(Et),G,X),It=ct(Ot(It),j,C)),h+=(Et-h)*ei(a.K_X,nt),d+=(It-d)*ei(b?a.K_FALL:a.K_Y,nt),Et-h<qs&&h-Et<qs&&(h=Et),It-d<qs&&d-It<qs&&(d=It),h=V(h,G,X),d=ct(d,j,C),tt.shake(nt)},shake(nt){let ut=0,pt=0;if(tt.trauma>0){let Gt=M*a.SHAKE_SPEED,st=y&1?-1:1;ut=a.SHAKE_MAX_X*tt.trauma*st*Mt(Gt,i+y*7),pt=a.SHAKE_MAX_Y*tt.trauma*Mt(Gt-.5,i+57+y*13),tt.trauma=Math.max(0,tt.trauma-a.TRAUMA_DECAY*nt)}M+=nt;let _t=ei(a.KICK_DECAY,nt);T-=T*_t,I-=I*_t,Math.abs(T)<.05&&(T=0),Math.abs(I)<.05&&(I=0),tt.shakeEnabled?(ut+=T,pt+=I):ut=pt=0,tt.x=h,tt.y=d,tt.shakeX=ut,tt.shakeY=pt},interp(nt,ut){return ut.x=tt.prevX+(tt.x-tt.prevX)*nt,ut.y=tt.prevY+(tt.y-tt.prevY)*nt,ut},sees(nt,ut,pt,_t,Gt=16){return nt+pt>tt.x-Gt&&nt<tt.x+n+Gt&&ut+_t>tt.y-Gt&&ut<tt.y+r+Gt}};return tt}var Rh=(t,e)=>t.x<e.x+e.w&&t.x+t.w>e.x&&t.y<e.y+e.h&&t.y+t.h>e.y;function Ep(t){let e=new Map;return{name:t,register(n,r){e.set(n,r)},get(n){return e.get(n)},has(n){return e.has(n)},types(){return[...e.keys()]},unregister(n){return e.delete(n)},clear(){e.clear()},create(n,...r){let a=e.get(n);if(a===void 0)throw new Error(`${t} registry: unknown type "${n}" (registered: ${[...e.keys()].join(", ")||"none"})`);if(typeof a=="function")return a(...r);if(a&&typeof a.create=="function")return a.create(...r);throw new Error(`${t} registry: "${n}" has no factory`)}}}var _w=Ep("entity");fn();Qr();var Ya=(t,e)=>t[e<=0?0:e>=t.length-1?t.length-1:e|0];function $0(t,e,n){if(n<=0)return t;if(n>=1)return e;let r=t*4096+Math.round(n*4095),a=e,i=Ih.get(a);i||(i=new Map,Ih.set(a,i));let s=i.get(r);if(s===void 0){let o=ar(t),l=ar(e);s=ni(ti(o[0],l[0],n),ti(o[1],l[1],n),ti(o[2],l[2],n)),i.set(r,s)}return s}var Ih=new Map;var Si=.05,Hs=7,Ei=.64,Gs=.94,Oh=.03,zi=1e-9,Ws=["FRONT","HERO","ACTOR","SURFACE","PROP","WALL"],zp=[{name:"fore",z:.14,parallax:1.1},{name:"near",z:.06,parallax:1.25}],Jn=t=>Math.round(t*1e4)/1e4,Li=t=>typeof t=="number"?dr(t).map(Jn):[Jn(t[0]),Jn(t[1]),Jn(t[2])],no=(t,e,n)=>[Jn(t[0]+(e[0]-t[0])*n),Jn(t[1]+(e[1]-t[1])*n),Jn(t[2]+(e[2]-t[2])*n)],ao=t=>.2126*t[0]+.7152*t[1]+.0722*t[2],Lp=t=>t<=.04045?t/12.92:Math.pow((t+.055)/1.055,2.4),Fp=t=>t<=.0031308?t*12.92:1.055*Math.pow(t,1/2.4)-.055,Oo=Object.freeze({floor:Object.freeze({near:.1,far:.42}),hue:.5,form:.5,keepShade:.5}),Nh=Object.freeze({near:.14,far:.5}),Rp=.18,Fi=Object.freeze({sun:Object.freeze({shadowStrength:1,shadowLength:120,farShadowAir:.35,cast:Object.freeze({enabled:!0,dist:160}),cookie:Object.freeze({kind:"cloud",contrast:.34,scale:240,coverage:.6,softness:.5,speed:6,wind:Object.freeze([1,.2]),fps:6,far:0,aspect:1.5,farAspect:3})}),shafts:Object.freeze({enabled:!0,intensity:.6,levels:3,sky:.15,streak:Object.freeze({contrast:.3})})});function Dh(t={}){let e=typeof t.planes=="number"||t.planes==null?Array.from({length:t.planes??3},()=>({})):t.planes,n=e.length;if(n<1||n>Hs)throw new Error(`layerStack: 1 to ${Hs} background planes (got ${n})`);let r=n<=5?.68:n===6?.66:Ei,a=n<=6?.92:Gs,i=[],s=new Map,o=e.map((L,R)=>{let $=Jn(typeof L.z=="number"?L.z:typeof L.depth=="number"?Ei+(Gs-Ei)*L.depth:n===1?.8:r+(a-r)*R/(n-1)),K=String(L.name??`bg${R+1}`);if(!($>=Ei-zi&&$<=Gs+zi))throw new Error(`layerStack: plane "${K}" z ${$} is outside ${Ei} \u2026 ${Gs}`);let ft={name:K.toLowerCase(),band:K.toUpperCase(),z:$,parallax:L.parallax??NaN,haze:L.haze??NaN,color:L.color!=null?Li(L.color):[],hex:0,slot:"bg1",detail:L.detail??NaN,floor:0};return typeof L.floor=="number"&&s.set(ft,L.floor),ft}).sort((L,R)=>L.z-R.z);for(let L=0;L<n;L++){let R=o[L],$=o[L-1];if($&&R.z-$.z<Si-zi)throw new Error(`layerStack: planes "${$.name}" (z ${$.z}) and "${R.name}" (z ${R.z}) are closer than ${Si}`);if(Number.isNaN(R.parallax)&&(R.parallax=Math.min(15,Math.max(1,Math.round((.75-(R.z-.68)*(.5/.24))*16)))/16,$&&R.parallax>=$.parallax&&(R.parallax=Math.max(1/32,$.parallax-1/16))),!(R.parallax>0&&R.parallax<1))throw new Error(`layerStack: plane "${R.name}" parallax must be in (0, 1)`);R.slot=L===0?"bg1":L===1?"bg2":"bg3",Number.isNaN(R.detail)&&(R.detail=Jn(1-.6*(n>1?L/(n-1):.5)))}let l=typeof t.near=="number"||t.near==null?zp.slice(0,Math.max(0,Math.min(2,t.near??1))):t.near,c=String(t.play??"SURFACE").toUpperCase();if(!Ws.includes(c))throw new Error(`layerStack: play must be one of ${Ws.join(", ")}`);let u={};for(let L of Ws)u[L]=ri[L];let f=(L,R,$)=>{let K=L.toUpperCase();if(K in u||K==="SKY")throw new Error(`layerStack: layer name "${L}" is taken`);return u[K]={z:R,parallax:$},K},m=[];for(let L of l){if(!(L.z>0&&L.z<ri.FRONT.z-Si+zi&&L.parallax>1))throw new Error(`layerStack: near plane "${L.name}" needs z < 0.25 and parallax > 1`);m.push(f(L.name,L.z,L.parallax))}for(let L of o)m.push(f(L.name,L.z,L.parallax));m.push(c),u.SKY={z:1,parallax:typeof t.sky=="object"&&t.sky.parallax||ri.SKY.parallax},t.sky&&m.push("SKY");let p=oi(u),x=Lh(p,m,{play:c});for(let L=1;L<x.length;L++)if(x[L-1].z-x[L].z<Si-zi)throw new Error(`layerStack: layers "${x[L-1].name}" and "${x[L].name}" are closer than ${Si} in z`);let _=x.length-1;1+_>Ge&&i.push(`layerStack: ${_} parallax layers, the renderer scrolls ${Ge-1} on their own (MAX_CLS ${Ge}): the farthest will move with the play plane`);let w=typeof t.haze=="string"?{preset:t.haze}:t.haze||{};if(w.preset!=null&&w.preset!=="day")throw new Error(`layerStack: haze preset "${w.preset}" (known: 'day')`);let g=w.preset==="day";for(let L of["color","near"]){let R=w[L];typeof R=="number"&&!Number.isInteger(R)&&i.push(`layerStack: haze.${L} is a COLOUR (0xRRGGBB or linear [r, g, b]); ${R} reads as black. Shares are haze.from / haze.to`)}let v=Li(w.color??[.52,.52,.52]),h=w.near!=null?Li(w.near):no([0,0,0],v,.4),d=o[0].z,M=o[n-1].z,y=(L,R)=>{let $=.46;if(n>1&&L<R){let K=Math.sqrt(Math.log(1-L)/Math.log(1-R));$=Math.min(d-.02,Math.max(0,(d-K*M)/(1-K)))}return Jn($)},T=(L,R)=>Math.min(1,Math.max(0,(L-R)/(1-R))),I=(L,R)=>Math.min(.97,Math.max(.005,Lp(Math.min(1,Math.max(0,L)))/Math.max(R,1e-4))),b=w.floor??(g?Oo.floor:null),G=b==null?null:typeof b=="number"?{near:b,far:b}:{near:b.near??Oo.floor.near,far:b.far??Oo.floor.far},j=Math.min(.97,Math.max(.01,w.to??.7)),X=Math.min(j,Math.max(.005,w.from??j*.34));if(G){let L=ao(v),R=L;for(let $=0;$<4;$++){w.to==null&&(j=Math.max(.01,I(G.far,R))),w.from==null&&(X=Math.min(j,I(n>1?G.near:G.far,L)));let K=y(X,j);L=ao(no(h,v,T(d,K))),R=ao(no(h,v,T(M,K)))}}let C=y(X,j),Q=L=>T(L,C),O=Jn(-Math.log(1-j)/(2*Q(M)*Q(M))),S=(L,R)=>Jn(-Math.log(1-L)/(2*Q(R)*Q(R))),q={};for(let L=0;L<n;L++){let R=o[L],$=Q(R.z),K=L<2||n===3,ft=s.get(R)??NaN;(!Number.isNaN(R.haze)||R.color.length>0||!Number.isNaN(ft))&&!K&&(i.push(`layerStack: plane "${R.name}" shares the bg3 haze slot with the planes behind bg2: its own haze / color is ignored`),R.haze=NaN,R.color=[],ft=NaN),R.color.length||(R.color=no(h,v,$)),R.haze=Jn(Number.isNaN(R.haze)?Number.isNaN(ft)?1-Math.exp(-2*O*$*$):I(ft,ao(R.color)):Math.min(.97,Math.max(0,R.haze))),R.hex=Zl(R.color),R.floor=Jn(Fp(R.haze*ao(R.color))),K&&(q[R.slot]={density:S(R.haze,R.z),color:R.color})}let H={},k=typeof w.keepShade=="number"?Math.min(1,Math.max(0,w.keepShade)):g?Oo.keepShade:null;if(t.fog!==!1&&(H.fog={...g?{hue:Oo.hue,form:Oo.form}:{},...k!=null?{keepShade:k}:{},...t.fog||{},density:O,start:C,near:h,far:v,layers:q}),t.ambient){let L=Li(t.ambient.from),R=Li(t.ambient.to),$=K=>n>1?K/(n-1):1;H.ambient={bg1:no(L,R,$(0))},n>1&&(H.ambient.bg2=no(L,R,$(1))),n>2&&(H.ambient.bg3=no(L,R,($(2)+1)/2))}let A=L=>{let R=String(L).toUpperCase(),$=p.Z[R];if(typeof $!="number")throw new Error(`layerStack: no layer "${L}"`);return Ws.includes(R)?[p.playMin,p.behind]:[$-Oh,Math.min(1,$+Oh)]},z=(L,R)=>{let $=A(L),K=A(R),ft=$[1]<=K[1]?$:K,bt=ft===$?K:$,Nt=(ft[1]+bt[0])/2,Dt=bt[0]-ft[1]>=.01;return{zNear:Jn(Dt?ft[1]:Nt-.005),zFar:Jn(Dt?bt[0]:Nt+.005)}},P=t.light??(g?"day":!1);if(typeof P=="string"&&P!=="day")throw new Error(`layerStack: light preset "${P}" (known: 'day')`);if(P){let L=typeof P=="object"?P:{},R={};if(L.shadows!==!1){let $={...Fi.sun,...L.shadows||{}};for(let K in $)K!=="cookie"&&K!=="cast"&&(R[K]=$[K]);R.cast={...Fi.sun.cast,...L.shadows&&L.shadows.cast||{}}}if(L.cookie!==!1&&(R.cookie={...Fi.sun.cookie,...L.cookie||{}},R.cookie.wind=[R.cookie.wind[0],R.cookie.wind[1]],R.cookie.far>0&&R.cookie.kind!=="cloud"&&(i.push(`layerStack: light.cookie.far ${R.cookie.far} with a dapple cookie would boil over the planes behind the play plane (not rigid): held at 0. kind: 'cloud' lies in each plane's own px and may`),R.cookie.far=0)),Object.keys(R).length&&(H.sun=R),L.shafts!==!1){let $={...Fi.shafts,...L.shafts||{}};$.streak={...Fi.shafts.streak,...L.shafts&&L.shafts.streak||{}};let K=n>1?z(o[0].name,o[Math.min(2,n-1)].name):z(c,o[0].name);$.zNear==null&&($.zNear=K.zNear),$.zFar==null&&($.zFar=K.zFar),H.shafts=$}}let Y=w.limit,Z=Y===!1?null:typeof Y=="number"?{near:Y,far:Y}:{near:(Y&&Y.near)??Nh.near,far:(Y&&Y.far)??Nh.far},W=!1,at=L=>{if(W||!Z||t.fog===!1)return"";W=!0;let R=[];for(let K=0;K<n;K++){let ft=o[K],bt=n>1?Z.near+(Z.far-Z.near)*K/(n-1):Z.far;ft.floor>bt+.005&&R.push(`${ft.name} ${ft.floor.toFixed(2)} (limit ${bt.toFixed(2)}, haze ${Math.round(ft.haze*100)} %)`)}if(!R.length)return"";let $=`layerStack: ${L}: the haze lifts black to ${R.join(", ")} (sRGB 0..1). Nothing on those planes shows darker, so the picture loses its dark end and reads washed out. Fit the shares to a floor (haze: { preset: 'day', color } or haze.floor: { near, far }), lower haze.from / haze.to, give a plane its own floor, or darken haze.near; haze.limit / haze.daylight: false silence this`;return i.push($),$};if((w.daylight===!0||g&&w.daylight!==!1)&&at("daylight haze"),!t.quiet)for(let L of i)console.warn(L);return{layers:x,depth:p,env:H,planes:o,warnings:i,tone(L,R,$=.5){let K=o.find(ft=>ft.name===String(L).toLowerCase());return K?$0(R,K.hex,Math.min(1,K.haze*$)):(A(L),R)},between:z,apply(L){let R=L;H.fog&&(R.fog={...R.fog||{},...H.fog}),H.ambient&&(R.ambient={...R.ambient||{},...H.ambient});let $=[],K=Nt=>typeof Nt=="object"&&Nt!==null?JSON.stringify(Nt):String(Nt),ft=(Nt,Dt,Ut,Lt=[])=>{let lt=Dt&&typeof Dt=="object"?Dt:{},Ct={...Nt,...lt};for(let ht in Nt){if(Lt.includes(ht)){Ct[ht]=Nt[ht]&&typeof Nt[ht]=="object"?ft(Nt[ht],lt[ht],`${Ut}.${ht}`):lt[ht]??Nt[ht];continue}lt[ht]!==void 0&&K(lt[ht])!==K(Nt[ht])&&$.push(`${Ut}.${ht} ${K(lt[ht])} (stack: ${K(Nt[ht])})`)}return Ct};if(H.sun&&(R.sun=ft(H.sun,R.sun,"sun",["cookie","cast"])),H.shafts&&(R.shafts=ft(H.shafts,R.shafts,"shafts",["streak"])),$.length){let Nt=`layerStack.apply: the env's own values are kept where it sets them: ${$.join(", ")}. The stack's light preset does not replace an explicit field; drop it from the env to take the stack's, or pass it to layerStack({ light }) to say it once`;i.includes(Nt)||(i.push(Nt),t.quiet||console.warn(Nt))}let bt=R.sky;if(w.daylight!==!1&&bt&&bt.top&&bt.bottom&&bt.top.length>=3&&bt.bottom.length>=3){let Nt=.5*(ao(bt.top)+ao(bt.bottom))*(typeof bt.gain=="number"?bt.gain:1);if(Nt>=Rp){let Dt=at(`a daylight env (sky luma ${Nt.toFixed(2)})`);Dt&&!t.quiet&&console.warn(Dt)}}return L}}}fn();var Cw=Object.freeze([1,.75,.5]);var Pw=new Float32Array(2);me();Cr();Lo();Wa();var Ip=256,Hw=Object.freeze(["flat","plane","round","relief"]),Vw=Object.freeze(["sphere","dome","cylinder","cylinderX","cone"]),Yw=Object.freeze(["courses","boards","panels","tiles","scales","weave","clumps","streaks","cells","grain","marks","none"]),Kw=Object.freeze(["move","turn","warp","flow","cycle","flicker"]),Zw=Object.freeze(["wind","wave","ripple","noise","pulse","disturb"]),Qw=Object.freeze(["mass","opening","accent","light"]),Jw=Object.freeze(["wobble","chip","scallop","step"]),Ch=7,Op=1.5,Ph=.025,Uh=.04,Bh=12,jh=.7;var ya=t=>typeof t=="number"&&Number.isFinite(t),Ri=t=>Array.isArray(t)&&t.length===2&&ya(t[0])&&ya(t[1]),$r=t=>Number.isInteger(t)&&t>=0&&t<=16777215,Co=t=>ya(t)&&t>=0&&t<=1;function Ka(t){if(!t||typeof t!="object")return null;if(Array.isArray(t.box)&&t.box.length===4&&t.box.every(ya))return t.box.slice();if(Array.isArray(t.outline)&&t.outline.length>=3&&t.outline.every(Ri)){let e=1/0,n=1/0,r=-1/0,a=-1/0;for(let i of t.outline)i[0]<e&&(e=i[0]),i[1]<n&&(n=i[1]),i[0]>r&&(r=i[0]),i[1]>a&&(a=i[1]);return[e,n,r-e,a-n]}return null}function Xh(t){let e=(t.planes||[]).filter(o=>o&&typeof o.name=="string"&&ya(o.depth)),n=e.find(o=>o.name==="sky")||null,r=e.filter(o=>o!==n),a=r.find(o=>o.depth===0)||null,i=r.filter(o=>o.depth>0).sort((o,l)=>o.depth-l.depth).slice(0,Hs),s=r.filter(o=>o.depth<0).sort((o,l)=>l.depth-o.depth).slice(0,2);return{sky:n,play:a,back:i,front:s}}function Np(t){let{sky:e,back:n,front:r}=Xh(t),a=n.length?n:[{name:"bg1",depth:.5}],i=a.length,s=a.map((u,f)=>{let m={name:u.name,depth:i===1?.55:.12+.88*f/(i-1)};return ya(u.parallax)&&u.parallax>0&&u.parallax<1&&(m.parallax=u.parallax),m}),o=r.map((u,f)=>({name:u.name,z:f===0?.14:.06,parallax:ya(u.parallax)&&u.parallax>1?u.parallax:f===0?1.1:1.25})),l=t.light&&t.light.haze||{},c={};return $r(l.color)&&(c.color=l.color),Co(l.to)&&(c.to=Math.min(.97,Math.max(.01,l.to))),Co(l.from)&&(c.from=Math.min(c.to??.7,Math.max(.005,l.from))),{planes:s,near:o,sky:!!e,haze:c,quiet:!0,...t.tones==="seen"?{fog:!1}:{}}}var Vs=t=>{let e=t/255;return e<=.04045?e/12.92:Math.pow((e+.055)/1.055,2.4)},No=t=>[Vs(t>>16&255),Vs(t>>8&255),Vs(t&255)];function Do(t,e){let n=t.material||{},r=Array.isArray(n.ramp)?n.ramp:e[n.ramp];return r&&r.length?r[Math.max(0,Math.min(r.length-1,Number.isInteger(n.body)?n.body:r.length>>1))]:$r(t.tone)?t.tone:8421504}function Dp(t,e,n,r){if(r[0]=0,r[1]=0,!!t){if(t.kind==="plane")r[1]=-Math.sin((t.pitch||0)*Math.PI/180)*.9,r[0]=-Math.sin((t.yaw||0)*Math.PI/180)*.9;else if(t.kind==="round"){let a=t.of||"sphere",i=t.bands>1?t.bands:5,s=o=>(Math.min(i-1,Math.floor(o*i))+.5)/i*2-1;a!=="cylinderX"&&(r[0]=s(e)*.9),a==="sphere"||a==="cylinderX"?r[1]=s(n)*.9:a==="dome"&&(r[1]=-(1-Math.min(1,Math.floor(n*i)/i))*.9)}}}function $h(t,e={}){if(!t||!Ri(t.size))throw new Error("blockoutScene: the plan has no size (run validatePlan)");let n=e.view??[t.size[0],t.size[1]],r=Ae(n),a=Ri(t.scene)?t.scene:t.size,i=Math.max(n[0],Math.round(a[0]/t.size[0]*n[0])),s=Math.max(n[1],Math.round(a[1]/t.size[1]*n[1])),o=Math.min(n[0],n[1]),l=e.seed??t.seed??1,{sky:c,play:u,back:f,front:m}=Xh(t);if(!u)throw new Error("blockoutScene: the plan has no play plane (a plane with depth 0)");let p=Dh(Np(t)),x={[u.name]:p.layers.find(F=>F.finish)?.name??"surface"};for(let F of f)x[F.name]=F.name.toLowerCase();f.length||(x.bg1="bg1");for(let F of m)x[F.name]=F.name.toLowerCase();c&&(x.sky="sky");let _=t.palette&&t.palette.ramps||{},w=[...p.warnings],g=(t.shapes||[]).filter(F=>F&&x[F.plane]&&F.shape),v=e.figures===!1?g.filter(F=>F.figure!==!0):g,h=new Map;if(c&&t.tones!=="seen")for(let F of v)Pp(F)&&h.set(F.id,Up(F,_));let d=t.light&&t.light.key&&ya(t.light.key.azimuth)?t.light.key.azimuth*Math.PI/180:null,M=d===null?void 0:[Math.cos(d),-Math.sin(d)],y=[0,0],T={};for(let F of f)T[F.name]=p.planes.find(et=>et.name===F.name.toLowerCase())?.detail??1;let I=(F,et,ot,tt)=>{let nt=tt.shape,ut=Ka(nt);if(!ut)return;let pt=qt=>qt*et.w,_t=qt=>qt*et.h,Gt=Math.round(pt(ut[0])),st=Math.round(_t(ut[1])),Xt=Math.round(pt(ut[0]+ut[2])),N=Math.round(_t(ut[1]+ut[3])),B=Do(tt,_),yt=tt.material||{},jt=tt.form||null,Tt=Math.max(1,Xt-Gt),kt=Math.max(1,N-st);et.brush({emis:yt.emis?Math.round(yt.emis):0,nx:0,ny:0,mat:yt.light||0});let It=jt&&(jt.kind==="plane"||jt.kind==="round")?jp(et,Gt,st,Tt,kt):null;if(Array.isArray(nt.outline)?et.poly(nt.outline.map(qt=>[pt(qt[0]),_t(qt[1])]),B):nt.kind==="ellipse"?et.ellipse((Gt+Xt)/2,(st+N)/2,Tt/2,kt/2,B):et.rect(Gt,st,Tt,kt,B),It)for(let qt=Math.max(0,st);qt<Math.min(et.h,N);qt++)for(let Ft=Math.max(0,Gt);Ft<Math.min(et.w,Xt);Ft++){let xt=(qt*et.w+Ft)*4,$t=((qt-st)*Tt+(Ft-Gt))*4;et.aux[xt]===0||(et.albedo[xt]<<16|et.albedo[xt+1]<<8|et.albedo[xt+2])!==B||It[$t+3]!==0&&(It[$t]<<16|It[$t+1]<<8|It[$t+2])===B||(Dp(jt,(Ft-Gt+.5)/Tt,(qt-st+.5)/kt,y),et.setNormal(Ft,qt,y[0],y[1]))}},b=[],G=[...c?[c]:[],...f.slice().reverse(),u,...m];for(let F of G){let et=x[F.name],ot=v.filter(tt=>tt.plane===F.name);ot.length&&(ot.sort((tt,nt)=>{let ut=Ka(tt.shape),pt=Ka(nt.shape);return(pt?pt[2]*pt[3]:0)-(ut?ut[2]*ut[3]:0)}),b.push({name:`plan:${F.name}`,paint:tt=>{let nt=tt.layers[et];if(!nt){tt.warn(`blockout: no layer "${et}" for plane "${F.name}"`);return}let ut=tt.defs[et],pt=F===u||m.includes(F),_t=[0,0,nt.w,nt.h];for(let Gt of ot){let st=Gt.material||{},N=(Gt.role==="light"||Gt.role==="opening"||st.emis>0||Gt.figure===!0)&&st.cast!=="none"?{...st,cast:"none"}:st;nt.brush({z:ut.z,occ:pt?N.cast==="slab"?255:N.cast==="form"?Ga:0:0,emis:0,nx:0,ny:0});let B=h.get(Gt.id);if(B){Bp(nt,Ka(Gt.shape),B,o,l);continue}if(e.paint)try{let yt=e.paint,jt={short:o,seed:l+b.length*131+ot.indexOf(Gt)},Tt=yt.shapeOf(Gt.shape,_t,jt),kt=yt.formOf(Gt.form||{kind:"flat"},_t,{...jt,shape:Tt,light:M}),Et=yt.materialOf(N.ramp!=null?N:{...N,ramp:[Do(Gt,_)]},_,{...jt,detail:T[F.name]});yt.paintSurface(nt,Tt,kt,Et,{z:ut.z,ztest:!1});continue}catch(yt){tt.warn(`blockout: shape "${Gt.id}" fell back to a flat fill (${yt.message})`)}I(tt,nt,et,Gt)}nt.brush({z:ut.z,occ:0,emis:0,nx:0,ny:0,mat:0})}}))}let j=t.light||{},X=j.key||null,C={};if(X&&ya(X.azimuth)){let F=ot=>Math.round(ot*1e4)/1e4,et=b0({azimuth:X.azimuth,elevation:ya(X.elevation)?X.elevation:45,behind:!!X.behind,color:No($r(X.color)?X.color:16777215).map(F),intensity:ya(X.intensity)?X.intensity:1,unit:r});C.sun=et.sun,et.rim&&(C.rim=et.rim)}if(j.fill&&Co(j.fill.near)&&Co(j.fill.far)){let F=$r(j.haze&&j.haze.color)?No(j.haze.color):[1,1,1],et=Math.max(F[0],F[1],F[2],.001),ot=tt=>F.map(nt=>Math.round(Vs(tt*255)*(.5+.5*(nt/et))*1e4)/1e4);C.ambient={near:ot(j.fill.near),far:ot(j.fill.far)}}let Q=c?v.filter(F=>F.plane==="sky"):[];if(Q.length){let F=Q.slice().sort((tt,nt)=>(Ka(tt.shape)||[0,0])[1]-(Ka(nt.shape)||[0,0])[1]),et=h.get(F[0].id),ot=h.get(F[F.length-1].id);C.sky={top:No(et?et[0]:Do(F[0],_)),bottom:No(ot?ot[ot.length-1]:Do(F[F.length-1],_))}}let O={};for(let F of p.layers){let et=Array.isArray(F.parallax)?F.parallax:[F.parallax,F.parallax];O[F.name]=[Math.round(n[0]+(i-n[0])*et[0]),Math.round(n[1]+(s-n[1])*et[1])]}let S=F=>(O[F]||[i,s])[0],q=F=>(O[F]||[i,s])[1],H=(F,et,ot,tt)=>{let nt=0,ut=1/0,pt=S(x[F.plane]),_t=q(x[F.plane]);for(let Gt of v){let st=Gt.material&&Gt.material.emis,Xt=Gt.plane===F.plane&&st>0?Ka(Gt.shape):null;if(!Xt)continue;let N=Math.max(Xt[0]*pt-et,0,et-(Xt[0]+Xt[2])*pt),B=Math.max(Xt[1]*_t-ot,0,ot-(Xt[1]+Xt[3])*_t),yt=Math.hypot(N,B);yt<=tt&&yt<ut&&(ut=yt,nt=Math.round(st))}return nt},k=(j.lamps||[]).filter(F=>x[F.plane]&&ya(F.x)&&ya(F.y)).map(F=>{let et=Math.round(F.x*S(x[F.plane])),ot=Math.round(F.y*q(x[F.plane])),tt=Math.max(2,Math.round((F.radius||.15)*o)),nt=H(F,et,ot,tt);return{x:et,y:ot,layer:x[F.plane],color:$r(F.color)?F.color:16777215,radius:tt,...nt?{emis:nt}:{}}}),A=(j.mirrors||[]).filter(F=>x[F.plane]&&ya(F.line)).map(F=>({axis:F.axis==="x"?"x":"y",line:Math.round(F.line*(F.axis==="x"?S(x[F.plane]):q(x[F.plane]))),layer:x[F.plane]})),z=(F,et="")=>{let ot=et?S(et):i,tt=et?q(et):s;return[Math.round(F[0]*ot),Math.round(F[1]*tt),Math.max(1,Math.round(F[2]*ot)),Math.max(1,Math.round(F[3]*tt))]},P=new Map(v.map(F=>[F.id,F])),Y=(t.motion||[]).filter(F=>P.has(F.shape)).map(F=>{let et=P.get(F.shape);return{shape:F.shape,layer:x[et.plane],op:F.op,field:F.field??null,amp:Math.max(1,Math.round((F.amp??.006)*o)),period:F.period??null,box:z(Ka(et.shape)||[0,0,1,1],x[et.plane])}}),Z=(t.regions||[]).filter(F=>F&&Array.isArray(F.box)).map(F=>({name:F.name,shape:F.shape??null,box:z(F.box)})),W=g.filter(F=>F.figure===!0&&Ka(F.shape)).map(F=>({id:F.id,layer:x[F.plane],box:z(Ka(F.shape),x[F.plane])})),at=new Set;for(let F of t.palette&&t.palette.colors||[])$r(F)&&at.add(F);for(let F of Object.values(_))if(Array.isArray(F))for(let et of F)$r(et)&&at.add(et);for(let F of h.values())for(let et of F)at.add(et);let L=Ip-Math.max(0,e.spare??40),R=C.ambient||{near:[.1,.1,.1],far:[.1,.1,.1]},$=C.sun?C.sun.color.map(F=>F*(C.sun.intensity??1)*1.75):null,K=new Map(p.planes.map(F=>[F.name,F])),ft=new Map,bt=[],Nt=[],Dt=[],Ut=new Set,Lt=[0,0,0],lt=(F,et,ot,tt,nt,ut)=>{let pt=`${et}|${ot}|${tt}|${nt?nt.haze:0}|${ut}`;if(Ut.has(pt))return;Ut.add(pt);let _t=$?Bh:1,Gt=tt?Bh:1;for(let st of et){let Xt=No(st);for(let N=0;N<_t;N++)for(let B=0;B<Gt;B++){let yt=_t>1?(N/(_t-1))**3:0,jt=Gt>1?(B/(Gt-1))**3:0,Tt=0;for(let It=0;It<3;It++)Lt[It]=Xt[It]*(ot[It]+($?$[It]*yt:0)+(tt?tt[It]*jt:0)),Lt[It]>Tt&&(Tt=Lt[It]);if(Tt>jh)for(let It=0;It<3;It++)Lt[It]*=jh/Tt;if(nt)for(let It=0;It<3;It++)Lt[It]+=(nt.color[It]-Lt[It])*nt.haze;let kt=f0(Lt),Et=ft.get(kt);Et===void 0?(ft.set(kt,bt.length),bt.push(kt),Nt.push(ut),Dt.push(F)):Nt[Et]<ut&&(Nt[Et]=ut,Dt[Et]=F)}}};for(let F of v){let et=F.material||{},ot=F.plane,tt=x[ot],nt=Ka(F.shape);if(ot==="sky"||!nt||et.light&&et.light.unlit||et.emis>0||m.some(Et=>Et.name===ot))continue;let ut=Array.isArray(et.ramp)?et.ramp:_[et.ramp],pt=ut?Math.max(0,Math.min(ut.length-1,Number.isInteger(et.body)?et.body:ut.length>>1)):0,_t=ut&&ut.length?ut.slice(Math.max(0,pt-2),pt+3).filter($r):[Do(F,_)];if(!_t.length)continue;let Gt=ot===u.name?null:K.get(tt),st=Gt&&t.tones!=="seen"&&Gt.haze>0?Gt:null,Xt=(ot===u.name?1:.7)*(nt[2]*nt[3]<.01?.8:1),N=ot===u.name?R.near:R.far,[B,yt,jt,Tt]=z(nt,tt),kt=!1;for(let Et of k){if(Et.layer!==tt)continue;let It=Math.max(B-Et.x,0,Et.x-(B+jt)),qt=Math.max(yt-Et.y,0,Et.y-(yt+Tt));It*It+qt*qt>=Et.radius*Et.radius||(kt=!0,lt(F.id,_t,N,No(Et.color).map(Ft=>Ft*Op),st,Xt))}kt||lt(F.id,_t,N,null,st,Xt)}let Ct=bt.length,ht=new Float64Array(Ct),Pt=new Float64Array(Ct),Ot=new Float64Array(Ct),V=new Float64Array(Ct).fill(1/0);for(let F=0;F<Ct;F++){let et=ar(bt[F]);ht[F]=et[0],Pt[F]=et[1],Ot[F]=et[2]}let ct=F=>{let et=ar(F);for(let ot=0;ot<Ct;ot++){let tt=(ht[ot]-et[0])**2+(Pt[ot]-et[1])**2+(Ot[ot]-et[2])**2;tt<V[ot]&&(V[ot]=tt)}};for(let F of at)ct(F);for(;;){let F=-1,et=Ph*Ph;for(let ot=0;ot<Ct;ot++){let tt=V[ot]*Nt[ot]*Nt[ot];tt>et&&(et=tt,F=ot)}if(F<0)break;if(at.size>=L){let ot=0,tt=-1;for(let nt=0;nt<Ct;nt++)V[nt]>ot&&(ot=V[nt],tt=nt);Math.sqrt(ot)>Uh&&w.push(`blockout: the palette is full (${at.size} of ${L} colours): a lit tone of shape "${Dt[tt]}" is left ${Math.sqrt(ot).toFixed(3)} (Oklab) from its nearest entry, far enough to snap to another hue (${Uh} at most); merge ramps in the plan or lower \`spare\``);break}at.add(bt[F]),ct(bt[F])}let{start:rt,first:Mt}=Cp(t,n);return{stack:p,stages:b,size:[i,s],view:n,seed:l,env:C,key:X,layerOf:x,layerBox:O,lamps:k,mirrors:A,motion:Y,regions:Z,figures:W,colors:[...at],start:rt,first:Mt,warnings:w}}function Cp(t,e){let n=e??t.size,r=Ri(t.scene)?t.scene:t.size,a=Math.max(n[0],Math.round(r[0]/t.size[0]*n[0])),i=Math.max(n[1],Math.round(r[1]/t.size[1]*n[1])),s=Ri(t.start)&&Co(t.start[0])&&Co(t.start[1]),o=s?t.start:[0,1],l=Math.max(0,Math.min(a-n[0],Math.round(o[0]*a-n[0]/2))),c=Math.max(0,Math.min(i-n[1],Math.round(o[1]*i-n[1]/2)));return{size:[a,i],start:s?[Math.round(o[0]*a),Math.round(o[1]*i)]:[l+(n[0]>>1),c+(n[1]>>1)],first:[l,c,n[0],n[1]]}}function Pp(t){let e=t.shape,n=t.material||{};return t.plane==="sky"&&e&&Array.isArray(e.box)&&e.kind!=="ellipse"&&!e.edge&&!(n.emis>0)&&(!t.form||t.form.kind==="flat")&&(!n.pattern||n.pattern.kind==="none")}function Up(t,e){let n=t.material||{},r=Array.isArray(n.ramp)?n.ramp:e[n.ramp],a=Do(t,e);if(!r||r.length<2)return[a];let i=r.length,s=Math.max(0,Math.min(i-1,Number.isInteger(n.body)?n.body:i>>1)),o=ar(a),l=ar(r[Math.max(0,s-1)]),c=ar(r[Math.min(i-1,s+1)]),u=[];for(let f=0;f<Ch;f++){let m=f/(Ch-1)*2-1,p=m<0?l:c,x=Math.abs(m)*.6,_=ni(o[0]+(p[0]-o[0])*x,o[1]+(p[1]-o[1])*x,o[2]+(p[2]-o[2])*x);u[u.length-1]!==_&&u.push(_)}return u}function Bp(t,e,n,r,a){let i=Math.max(0,Math.round(e[0]*t.w)),s=Math.min(t.w,Math.round((e[0]+e[2])*t.w)),o=Math.max(0,Math.round(e[1]*t.h)),l=Math.min(t.h,Math.round((e[1]+e[3])*t.h)),c=n.length;if(c<2||l-o<c*3){t.rect(i,o,s-i,l-o,n[c>>1]);return}let u=(l-o)/c,f=Math.min(u*.3,r*.02),m=2*Math.PI/(r*1.3),p=a%97*.37;for(let x=i;x<s;x++){let _=o;for(let w=0;w<c;w++){let g=Math.sin(x*m+w*1.7+p)+.5*Math.sin(x*m*2.3+w*2.9+p),v=w===c-1?l:Math.max(_,Math.min(l,Math.round(o+u*(w+1)+f*g)+(x+w&1)));v>_&&t.rect(x,_,1,v-_,n[w]),_=v}}}function jp(t,e,n,r,a){let i=new Uint8Array(r*a*4);for(let s=0;s<a;s++)for(let o=0;o<r;o++){let l=e+o,c=n+s;if(l<0||c<0||l>=t.w||c>=t.h)continue;let u=(c*t.w+l)*4,f=(s*r+o)*4;i[f]=t.albedo[u],i[f+1]=t.albedo[u+1],i[f+2]=t.albedo[u+2],i[f+3]=t.aux[u]}return i}me();me();function Xp(t,e,n,r){return n=Math.max(0,Math.round(n)),r=Math.max(0,Math.round(r)),{x:Math.round(t),y:Math.round(e),w:n,h:r,m:new Uint8Array(n*r),f:null}}function ro(t,e,n,r){let a=Xp(t,e,n,r);return a.m.fill(1),a}function qh(t,e,n){let r=e-t.x,a=n-t.y;return r>=0&&a>=0&&r<t.w&&a<t.h?t.m[a*t.w+r]:0}me();Wa();me();me();Wa();me();var Ma={dz:0,nx:0,ny:0,emis:-1};var yg=Object.freeze({courses:Object.freeze([18,8]),boards:Object.freeze([34,5]),panels:Object.freeze([24,16]),tiles:Object.freeze([12,12]),scales:Object.freeze([10,8]),weave:Object.freeze([6,6]),clumps:Object.freeze([11,8]),streaks:Object.freeze([70,5]),cells:Object.freeze([17,28]),grain:Object.freeze([38,10])});function Gh(t,e){let n=e.wear;if(!n)return 0;let r=Ae(e.unit),a=typeof n=="number"?$p:n,i=typeof n=="number"?n:n.amount??.5;if(i<=0||(e.detail??1)<.67)return 0;let s=Math.max(3,a.run??r.px(5,3)),o=Math.max(s*2,a.cluster??r.px(26)),l=(e.seed??0)+587;if(o/Math.max(t.du,t.dv)<s)return 0;let c=Ln(t.u/o,t.v/o,l);if(c<.56)return 0;let u=t.x,f=t.y;t.uy!==0&&(u=Math.floor(t.x*t.ux+t.y*t.uy),f=Math.floor(t.y*t.ux-t.x*t.uy));let m=f>>1,p=Le(m>>1,3,l+1)*s,x=Math.floor(u+p),_=Math.floor(x/s),w=x-_*s;if(((m^_)&1)!==(Le(_,m>>1,l+6)<.5?0:1)||Le(_,m,l+2)>=i*Math.min(1,(c-.56)*5)*Math.min(1,t.k))return 0;let g=2+Math.floor(Le(_,f,l+3)*(s-2)),v=Math.floor(Le(_,f,l+4)*(s-g));return w<v||w>=v+g||(f&1)===1&&Le(_,m,l+5)<.45?0:a.step??-1}var $p=Object.freeze({});fn();var Ys=6,oo={mat:0,ao:0};function ir(t,e,n,r,a={}){let i=r,s=i.ramp,o=i.body??s.length>>1,l=i.pattern??null,c=i.emis??0,u=a.clip??null,f=a.part??0,m=!!i.wear,p=t.zb,x=t.occ,_=t.emis,w=t.nx,g=t.ny,v=t.ztest,h=t.matId,d=t.ao,M=a.z!==void 0&&a.z>=xr,y=a.z!==void 0?M?255:hn(a.z):t.zb,T=!!(i.light&&i.light.unlit),I=T&&a.shade?a.shade:null,b=0,G=0,j=0;if(I){let k=I.light??Gp,A=Math.hypot(k[0],k[1])||1;b=k[0]/A,G=k[1]/A,j=I.steps??1}oo.mat=i.light??0,oo.ao=0,t.brush(oo),t.occ=(i.occ??0)&255,a.ztest!==void 0&&(t.ztest=a.ztest);let X=Vh,C=e.w,Q=e.m,O=t.rejected,S=a.origin?Math.round(a.origin[0]):0,q=a.origin?Math.round(a.origin[1]):0;vr.x=S,vr.y=q;let H=0;for(let k=0;k<e.h;k++){let A=e.y+k;if(!(A<0||A>=t.h))for(let z=0;z<C;z++){let P=Q[k*C+z];if(!P||f&&P!==f)continue;let Y=e.x+z;if(Y<0||Y>=t.w||u&&!qh(u,Y,A)||!n.at(Y,A,X))continue;X.x=Y-S,X.y=A-q,Ma.dz=0,Ma.nx=0,Ma.ny=0,Ma.emis=-1;let Z=o+(l?l(X,i):0);m&&(Z+=Gh(X,i));let W=X.nx,at=X.ny;if(Ma.nx!==0||Ma.ny!==0){W+=Ma.nx*X.ux+Ma.ny*X.vx,at+=Ma.nx*X.uy+Ma.ny*X.vy;let $=Math.hypot(W,at);$>1&&(W/=$,at/=$)}I&&(Z+=Math.round((W*b+at*G)*j*1.4));let L=X.dz+Ma.dz;L=L<-Ys?-Ys:L>Ys?Ys:L;let R=M?255:y+L;t.zb=R<1?1:R>254&&!M?254:R,t.emis=(Ma.emis>=0?Ma.emis:c)&255,t.nx=Math.round(W*127+128),t.ny=Math.round(at*127+128),t.put(Y,A,Ya(s,Z)),H++}}return vr.x=0,vr.y=0,H-=t.rejected-O,oo.mat=h,oo.ao=d,t.brush(oo),oo.mat=0,t.zb=p,t.occ=x,t.emis=_,t.nx=w,t.ny=g,t.ztest=v,H}var Gp=Object.freeze([-.5,-1]);var q0=6,sr=16,Lg=new Int32Array(sr).fill(2147483647),Fg=new Int32Array(sr),Rg=new Int32Array(sr),Ig=new Float32Array(sr),Og=new Uint8Array(sr),Ng=new Float32Array(sr),Dg=new Int8Array(sr),Cg=new Float32Array(sr*q0),Pg=new Float32Array(sr*q0),Ug=new Float32Array(sr*q0);var Bg=new Float32Array(0),jg=new Float32Array(0),Xg=new Int16Array(0),$g=new Int16Array(0),qg=Object.freeze([[.02,3.5],[.065,1.2]]);var Gg=Object.freeze([.4,.75]),Wg=Object.freeze([.35,.75]);var Hg=Object.freeze([Object.freeze([.75,.15,-.55]),Object.freeze([.8,.4,-.1,-.6]),Object.freeze([.8,.5,.2,-.25,-.65]),Object.freeze([.82,.58,.32,.08,-.3,-.68])]),Vg=Object.freeze([Object.freeze([.3,.72]),Object.freeze([.2,.47,.76]),Object.freeze([.14,.34,.57,.8]),Object.freeze([.11,.27,.45,.64,.83])]);var Yg=Object.freeze([-.5,-1]);var Vh={u:0,v:0,du:1,dv:1,nx:0,ny:0,dz:0,k:1,ux:1,uy:0,vx:0,vy:1,x:0,y:0},vr={x:0,y:0},ub=Math.PI/180;var hb=Object.freeze([-.5,-1]);function Hp(t){t.ux=1,t.uy=0,t.vx=0,t.vy=1,t.k=1,t.dz=0}function io(t={}){let e=t.origin?t.origin[0]:0,n=t.origin?t.origin[1]:0,r=!t.origin;return{kind:"flat",free:r,at(a,i,s){return s.u=a-e,s.v=i-n,r&&(s.u-=vr.x,s.v-=vr.y),s.du=1,s.dv=1,s.nx=0,s.ny=0,Hp(s),!0},to(a,i,s){return s[0]=e+a+(r?vr.x:0),s[1]=n+i+(r?vr.y:0),s[2]=1,!0}}}var db=Object.freeze([.3,.72]),mb=Object.freeze([.2,.47,.76]),pb=Object.freeze([.14,.34,.57,.8]),xb=Object.freeze([.11,.27,.45,.64,.83]);var yb=Object.freeze([.4,.75]);var Mb=Object.freeze([-.55,-.6,0,-.8,.55,-.6,-.8,-.15,.8,-.15,0,0,-.45,-.2,.2,.4]);var Eb=Object.freeze([17,28]),zb=Object.freeze({});var Lb=Object.freeze([-.55,-.6,0,-.8,.55,-.6,-.8,-.15,.8,-.15,0,0,-.45,-.2,.2,.4]);me();var Db=cf();var Cb=Object.freeze([4,10,19]);var Pb=Object.freeze({});me();var qb=new Float32Array(3);me();var Vb=new Float64Array(256);var Yb=new Uint16Array(0),Kb=new Uint16Array(0),Zb=new Int32Array(0),Qb=new Float32Array(0);me();var Zp=Object.freeze([0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5]),l_=(()=>{let t=[0,2,3,1],e=new Float32Array(64);for(let n=0;n<8;n++)for(let r=0;r<8;r++)e[n*8+r]=(4*Zp[(n&3)*4+(r&3)]+t[(n>>2)*2+(r>>2)]+.5)/64;return e})();Wa();fn();me();Wa();var b_=Object.freeze({wide:[.84,1.2],tall:[.84,1.2],lean:[-1,1],sag:[0,1],wear:[0,1],tone:[-1,1,"int"]});var __=Object.freeze({wide:1,tall:1,lean:0,sag:0,wear:.5,tone:0});me();Wa();var U_=Object.freeze([.5,1]),B_=Object.freeze([.6,-.3]);me();Qn();me();me();me();pr();var xv=Uint8Array.of(0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5);me();var Tv=Object.freeze([0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5]);var n2=(t,e)=>t-Math.floor(t/e)*e;function V0(t,e,n){let r=Math.max(1,Math.round(e*n));return Math.floor(n2(t,e)/e*r+.5)%r}function Jh(t,e,n,r=0,a=.05){return a*(2*Le(V0(t,e,n),713,r)-1)}me();var Fv=Object.freeze({unlit:!0});me();var Gv=Object.freeze([.45,.8]);var Yv=Object.freeze({NONE:0,BACK:1,FLOOR:2,CEIL:3,LEFT:4,RIGHT:5});me();var c5=Object.freeze([0,0]),f5=Object.freeze([.35,.75]),u5=Object.freeze([.06,.11]),h5=Object.freeze([Object.freeze([.75,.1,-.6]),Object.freeze([.8,.4,-.1,-.6]),Object.freeze([.8,.5,.15,-.4,-.7]),Object.freeze([.82,.58,.3,.05,-.4,-.7])]);me();var I5=Object.freeze([.4,.75]),O5=Object.freeze([.35,.75]);var N5=Object.freeze([Object.freeze([.75,.25,-.55]),Object.freeze([.78,.42,.14,-.55]),Object.freeze([.8,.52,.26,-.22,-.62]),Object.freeze([.82,.58,.34,.12,-.28,-.66])]);var D5=Object.freeze([Object.freeze([.75,0,-.6]),Object.freeze([.8,.4,0,-.62]),Object.freeze([.8,.46,0,-.44,-.72]),Object.freeze([.82,.56,.28,0,-.44,-.72])]);me();var B5=Object.freeze({unlit:!0});me();var q5=Int8Array.of(1,-1,0,0,1,1,-1,-1),G5=Int8Array.of(0,0,1,-1,1,-1,1,-1);var{EMPTY:S3,SOLID:E3,ONEWAY:z3,LADDER:L3,SLOPE_R:F3,SLOPE_L:R3,HAZARD:I3,WATER:O3,WATER_SURFACE:N3,CRUMBLE:D3,BREAKABLE:C3}=We;me();var i2=Object.freeze({BODY_W:8,BODY_H:16,END_MARGIN:4,RUN_MAX:120,RUN_ACCEL:1200,RUN_DECEL:1400,RUN_TURN:1800,RUN_REDUCE:400,AIR_MULT:.65,GRAVITY:900,HALF_GRAV_THRESHOLD:40,MAX_FALL:300,FAST_FALL_MAX:400,JUMP_SPEED:285,JUMP_CUT_MULT:.45,COYOTE_TIME:.1,INPUT_BUFFER:.1,CORNER_CORRECTION:4,LEDGE_POP:4,ONEWAY_DROP_TIME:.15,LADDER_UP:60,LADDER_DOWN:90,LADDER_SNAP:120,HARD_LANDING_PX:48,STEP_UP:1,SLIDE_ANGLE:0,SLIDE_ACCEL:700,SLIDE_MAX:240,WALL_SLIDE_MAX:0,WALL_JUMP_X:0,WALL_JUMP_Y:270,WALL_JUMP_LOCK:.14,WALL_REACH:2,WALL_COYOTE:.08,SWIM:0,SWIM_DEPTH:8,SWIM_FLOAT:.75,SWIM_RUN_MAX:60,SWIM_DRAG:.5,SWIM_ACCEL:500,SWIM_RISE:50,SWIM_SINK:70,SWIM_STROKE:120,SWIM_JUMP:240}),Y3=Object.freeze(["BODY_W","BODY_H","END_MARGIN","RUN_MAX","RUN_ACCEL","RUN_DECEL","RUN_TURN","RUN_REDUCE","GRAVITY","HALF_GRAV_THRESHOLD","MAX_FALL","FAST_FALL_MAX","JUMP_SPEED","CORNER_CORRECTION","LEDGE_POP","LADDER_UP","LADDER_DOWN","LADDER_SNAP","HARD_LANDING_PX","SLIDE_ACCEL","SLIDE_MAX","WALL_SLIDE_MAX","WALL_JUMP_X","WALL_JUMP_Y","WALL_REACH","SWIM_DEPTH","SWIM_RUN_MAX","SWIM_ACCEL","SWIM_RISE","SWIM_SINK","SWIM_STROKE","SWIM_JUMP"]);me();me();function td(t={}){let e=t.scale??120*Ve(),n=t.speed??.35,r=t.seed??7,a=8,i=new Float32Array(a*7),s=new Float64Array(4);function o(){let c=s[0],u=s[1],f=l.time,m=f*(l.baseX||20)/e,p=0,x=0;for(let g=0;g<2;g++){let v=g===0?c/e-m:c/(e*.37)-m*2,h=g===0?u/(e*2)+f*n:f*n*2.3,d=Math.floor(v),M=Math.floor(h),y=v-d,T=h-M;y=y*y*(3-2*y),T=T*T*(3-2*T);let I=Math.imul((g===0?r:r+31)|0,2654435761),b=Math.imul(d|0,668265261),G=Math.imul(d+1|0,668265261),j=Math.imul(M|0,374761393),X=Math.imul(M+1|0,374761393),C=(b^j^I)>>>0;C=Math.imul(C^C>>>15,739982445)>>>0,C=Math.imul(C^C>>>12,695872825)>>>0;let Q=((C^C>>>15)>>>0)/4294967296;C=(G^j^I)>>>0,C=Math.imul(C^C>>>15,739982445)>>>0,C=Math.imul(C^C>>>12,695872825)>>>0;let O=((C^C>>>15)>>>0)/4294967296;C=(b^X^I)>>>0,C=Math.imul(C^C>>>15,739982445)>>>0,C=Math.imul(C^C>>>12,695872825)>>>0;let S=((C^C>>>15)>>>0)/4294967296;C=(G^X^I)>>>0,C=Math.imul(C^C>>>15,739982445)>>>0,C=Math.imul(C^C>>>12,695872825)>>>0;let q=((C^C>>>15)>>>0)/4294967296,H=(Q+(O-Q)*y+(S-Q)*T+(Q-O-S+q)*y*T)*2-1;g===0?p=H:x=H}let _=l.baseX+l.gust*(p*.75+x*.25),w=l.baseY+l.gust*.25*x;for(let g=0;g<a;g++){let v=g*7,h=i[v+5];if(h<=0)continue;let d=c-i[v],M=u-i[v+1],y=i[v+2],T=d*d+M*M;if(T>=y*y)continue;let I=(1-T/(y*y))*(h/i[v+6]);_+=i[v+3]*I,w+=i[v+4]*I}s[2]=_,s[3]=w}let l={time:0,baseX:t.x??0,baseY:t.y??0,gust:t.gust??30*Ve(),update(c){l.time+=c;for(let u=0;u<a;u++)i[u*7+5]>0&&(i[u*7+5]-=c)},sample(c,u,f){s[0]=c,s[1]=u,o(),f[0]=s[2],f[1]=s[3]},at(c,u){s[0]=c,s[1]=u,o();let f=Math.abs(l.baseX)+Math.abs(l.gust);return f>0?Math.min(1.5,Math.max(-1.5,Math.fround(s[2])/f)):0},puff(c,u,f,m,p,x=.4){let _=0,w=1/0;for(let v=0;v<a;v++)i[v*7+5]<w&&(w=i[v*7+5],_=v);let g=_*7;i[g]=c,i[g+1]=u,i[g+2]=f,i[g+3]=m,i[g+4]=p,i[g+5]=x,i[g+6]=x}};return l}var xk=Math.PI/180,yk=Object.freeze({}),Y0=6,s2=256,Mk=new Float32Array(s2*Y0);var wk=new Float32Array(1);me();fn();Qn();me();var Ak=Math.PI*2;var Tk=new Float32Array(2),Sk=Object.freeze(["wind","wave","ripple","noise","pulse","disturb"]);var Gn=0,K0=1,so=2,lo=3,co=4,fo=5,Hn=6,nd=7,wa=8,Ii=0,Z0=1,Oi=2,Nk=Math.PI*2,ed=new Float32Array(2);var Za=(t,e,n=0)=>Le(Math.round(t),Le(Math.round(e),15470,n)*4294967296,n)*4294967296>>>0;function Ks(t={}){let e=td(t),n=(t.loop??0)>0?+t.loop:0;if(e.loopT=n,n>0){let r=120/(t.scale??120*Ve()),a=Le(t.seed??7,119,3)*1024,i=Pa(2.1/(t.speed??.35),n),s=(o,l,c)=>{let u=e.time-Math.floor(e.time/n)*n,f=(o+l*.5)*r+a;c[0]=e.baseX+e.gust*Yl(f,u,i),c[1]=e.baseY+e.gust*.25*Yl(f+211,u,i)};e.sample=s,e.at=(o,l)=>{s(o,l,ed);let c=Math.abs(e.baseX)+Math.abs(e.gust);return c>0?Math.min(1.5,Math.max(-1.5,ed[0]/c)):0},e.puff=()=>{}}return e}function Zs(t=16){let e=new Float32Array(t*wa),n={n:0,data:e,clear(){n.n=0},add(r,a,i,s,o,l,c=1,u=0){if(n.n>=t)return;let f=n.n++*wa;e[f]=r,e[f+1]=a,e[f+2]=i,e[f+3]=s,e[f+4]=o,e[f+5]=l,e[f+6]=c,e[f+7]=u},push(r,a,i){let s=0;for(let o=0,l=0;o<n.n;o++,l+=wa){let c=e[l+1],u=e[l+2]*.5;if(a<c-i||a>c+e[l+3]+i)continue;let f=r-e[l]-u,m=Math.max(0,Math.abs(f)-u);if(m>=i)continue;let x=((e[l+7]===Oi||f===0?e[l+4]:f)<0?-1:1)*(i-m)*e[l+6];Math.abs(x)>Math.abs(s)&&(s=x)}return s}};return n}var l2=254;function Ni(t,e=dn){let n=t;if(n&&n.off instanceof Int32Array)return n;if(!n||typeof n!="object")throw new Error("createPlane: needs { parallax, z, scale } or a layer ({ name, z, parallax })");let r=n.layer||null,a=n.z??(r?r.z:e.Z.ACTOR),i=n.parallax??(n.px!==void 0?n.px:r&&r.parallax!=null?r.parallax:e.parallaxOf(a)),s=typeof i=="number"?i:i[0],o=n.py??(typeof i=="number"?i:i[1]);if(!(a>0&&a<=1)||!Number.isFinite(s+o))throw new Error(`createPlane: z ${a} (0..1] and a finite parallax are needed`);let l=e.skyZ??.97,c=a>=l,u=c?l2/255:a;return{name:n.name??(r&&r.name)??"",px:s,py:o,z:u,zb:hn(u),scale:n.scale>0?+n.scale:1,ox:n.ox??(r?r.x||0:n.x||0),oy:n.oy??(r?r.y||0:n.y||0),behind:u>e.behind,off:new Int32Array(2),sky:c}}function ad(t,e,n=dn.tol??.045){let r=-1,a=n;for(let c=0;c<e.length;c++){let u=e[c],f=u.parallax??1;if((typeof f=="number"?f:f[0])===1&&(typeof f=="number"?f:f[1])===1)continue;let m=Math.abs(t.z-u.z);m<a&&(a=m,r=c)}let i=r<0?1:e[r].parallax??1,s=typeof i=="number"?i:i[0],o=typeof i=="number"?i:i[1];if(Math.abs(s-t.px)<1e-6&&Math.abs(o-t.py)<1e-6)return"";let l=r<0?"the play plane (no parallax layer is within "+n+" of it)":`layer "${e[r].name??r}" (z ${e[r].z})`;return`plane${t.name?` "${t.name}"`:""} at z ${Math.round(t.z*1e3)/1e3} scrolls at parallax ${t.px}${t.py!==t.px?` / ${t.py}`:""} but its depth falls in ${l}, parallax ${s}${o!==s?` / ${o}`:""}: its kits take that layer's light, haze and fog, which then slide over them when the camera moves. Use createPlane({ layer }) or give the plane that parallax`}function Q0(t,e,n){return t.off[0]=t.ox-Math.floor(e*t.px)+Math.floor(e),t.off[1]=t.oy-Math.floor(n*t.py)+Math.floor(n),t}function Qa(t,e,n,r){return e&&(t.plane=Ni(e),typeof n=="number"?t.origin=new Float32Array([n,r??0]):n&&(t.origin=n)),t}var c2=Dn({});function Qs(){let t=null,e=0,n=0,r=-1,a=1,i=0,s=0,o=new Float32Array(64),l=new Float32Array(64),c=new Float32Array(64*Or),u=[],f=w=>a===1||w<1.5?w:Math.max(1,w*a),m=w=>a===1?w+e:Math.floor(w*a+i)+.5,p=w=>a===1?w+n:Math.floor(w*a+s)+.5,x=w=>{let g=typeof w[0]=="number",v=g?w.length>>1:w.length,h=u[v]||(u[v]=new Float32Array(v*2));for(let d=0;d<v;d++){let M=w[d],y=g?w[d*2]:M.length!==void 0?M[0]:M.x,T=g?w[d*2+1]:M.length!==void 0?M[1]:M.y;h[d*2]=y*a+i,h[d*2+1]=T*a+s}return h},_={get target(){return t},bind(w,g,v,h=-1,d=1,M=0,y=0){return t=w,e=Math.round(g),n=Math.round(v),r=h|0,a=d>0?d:1,i=M*(1-a)+e,s=y*(1-a)+n,_},plane(w,g,v,h){let d=v?v[0]:h?h[0]+h[2]*.5:0,M=v?v[1]:h?h[1]+h[3]:0;return _.bind(w,g.off[0],g.off[1],g.zb,g.scale,d,M)},resetStyle(){return t.resetStyle(),r>=0&&t.styleZ(c2,r),_},style(w){return r>=0?t.styleZ(w,r):t.style(w),_},styleZ(w,g){return t.styleZ(w,r>=0?r:g),_},rect(w,g,v,h,d,M=0){if(a===1)return t.rect(w+e,g+n,v,h,d,M),_;let y=Math.round(w*a+i),T=Math.round(g*a+s);return v===0||h===0||t.rect(y,T,Math.max(1,Math.round((w+v)*a+i)-y),Math.max(1,Math.round((g+h)*a+s)-T),d,M),_},pixel(w,g,v){return t.pixel(a===1?w+e:Math.floor(w*a+i),a===1?g+n:Math.floor(g*a+s),v),_},line(w,g,v,h,d,M){return t.line(m(w),p(g),m(v),p(h),f(d),M),_},capsule(w,g,v,h,d,M,y){return t.capsule(w*a+i,g*a+s,v*a+i,h*a+s,d*a,M*a,y),_},circle(w,g,v,h){return a===1?t.circle(w+e,g+n,v,h):t.circle(Math.floor(w*a+i)+.5,Math.floor(g*a+s)+.5,Math.max(.5,Math.round(v*a-.5)+.5),h),_},ellipse(w,g,v,h,d,M){return t.ellipse(w*a+i,g*a+s,Math.max(.5,v*a),Math.max(.5,h*a),d,M),_},tri(w,g,v,h,d,M,y){return t.tri(w*a+i,g*a+s,v*a+i,h*a+s,d*a+i,M*a+s,y),_},quad(w,g,v,h,d,M,y,T,I){return t.quad(w*a+i,g*a+s,v*a+i,h*a+s,d*a+i,M*a+s,y*a+i,T*a+s,I),_},poly(w,g){return t.poly(x(w),g),_},strip(w,g,v){return t.strip(x(w),typeof g=="number"?f(g):g,v),_},polyline(w,g,v,h,d,M=0){if(v<2)return _;o.length<v&&(o=new Float32Array(v*2),l=new Float32Array(v*2));let y=a!==1&&typeof h=="number"&&h<1.5;for(let T=0;T<v;T++){let I=w[M+T]*a+i,b=g[M+T]*a+s;o[T]=y?Math.floor(I)+.5:I,l[T]=y?Math.floor(b)+.5:b}return t.polyline(o,l,v,typeof h=="number"?f(h):h,d,0),_},lines(w,g,v=-1,h=0){if(g<=0)return _;let d=Or;c.length<g*d&&(c=new Float32Array(g*d*2));for(let M=0,y=h*d,T=0;M<g;M++,y+=d,T+=d){let I=w[y+4],b=a!==1&&I<1.5,G=w[y]*a+i,j=w[y+1]*a+s,X=w[y+2]*a+i,C=w[y+3]*a+s;c[T]=b?Math.floor(G)+.5:G,c[T+1]=b?Math.floor(j)+.5:j,c[T+2]=b?Math.floor(X)+.5:X,c[T+3]=b?Math.floor(C)+.5:C,c[T+4]=a===1||I<1.5?I:Math.max(1,I*a),c[T+5]=w[y+5]}return t.lines(c,g,v,0),_}};return _}function J0(){let t=null,e=0,n=0,r=0,a={z:0},i=new Float32Array(64),s=new Float32Array(32),o={get target(){return t},get skipAir(){return!!(t&&t.skipAir)},bind(l,c,u,f=0){return t=l,e=Math.round(c),n=Math.round(u),r=f>0?f:0,a.z=r,r>0&&t.style(a),o},plane(l,c){return o.bind(l,c.off[0],c.off[1],c.z)},resetStyle(){return t.resetStyle(),r>0&&t.style(a),o},style(l){return t.style(l),r>0&&l.z!==void 0&&t.style(a),o},mirrorStyle(l){return t.mirrorStyle(l),o},shimmerStyle(l){return t.shimmerStyle(l),o},causticStyle(l){return t.causticStyle(l),o},veilStyle(l){return t.veilStyle(l),o},streakStyle(l){return t.streakStyle(l),o},mirror(l,c,u,f,m,p=16777215,x=1,_=0){return t.mirror(l+e,c+n,u,f,m+n,p,x,_),o},shimmer(l,c,u,f,m=1,p=0){return t.shimmer(l+e,c+n,u,f,m,p),o},caustic(l,c,u,f,m,p=1,x=0){return t.caustic(l+e,c+n,u,f,m,p,x),o},veil(l,c,u,f,m,p=1,x=0,_=0){return t.veil(l+e,c+n,u,f,m,p,x,_),o},veilRect(l,c,u,f,m,p=1,x=0,_=0){return t.veilRect(l+e,c+n,u,f,m,p,x,_),o},plume(l,c,u,f,m,p,x,_=1,w=0,g=0,v=0,h=0){return t.plume(l+e,c+n,u+e,f+n,m,p,x,_,w,g,v,h),o},streak(l,c,u,f,m,p=1,x=0,_=0){return t.streak(l+e,c+n,u,f,m,p,x,_),o},tri(l,c,u,f,m,p,x,_=1){return t.tri(l+e,c+n,u+e,f+n,m+e,p+n,x,_),o},quad(l,c,u,f,m,p,x,_,w,g=1){return t.quad(l+e,c+n,u+e,f+n,m+e,p+n,x+e,_+n,w,g),o},poly(l,c,u=1,f=l.length>>1){s.length<f*2&&(s=new Float32Array(f*4));for(let m=0;m<f;m++)s[m*2]=l[m*2]+e,s[m*2+1]=l[m*2+1]+n;return t.poly(s,c,u,f),o},band(l,c,u,f,m,p,x,_=1){return t.band(l+e,c+n,u+e,f+n,m,p,x,_),o},ring(l,c,u,f,m,p=1,x=1){return t.ring(l+e,c+n,u,f,m,p,x),o},star(l,c,u,f,m=1,p=1){return t.star(l+e,c+n,u,f,m,p),o},ellipse(l,c,u,f,m,p=1){return t.ellipse(l+e,c+n,u,f,m,p),o},glow(l,c,u,f,m=1,p=2){return t.glow(l+e,c+n,u,f,m,p),o},rect(l,c,u,f,m,p=1){return t.rect(l+e,c+n,u,f,m,p),o},line(l,c,u,f,m,p,x=1){return t.line(l+e,c+n,u+e,f+n,m,p,x),o},circle(l,c,u,f,m=1){return t.circle(l+e,c+n,u,f,m),o},point(l,c,u,f,m=1){return t.point(l+e,c+n,u,f,m),o},pixel(l,c,u,f=1){return t.point(l+e,c+n,1,u,f),o},points(l,c){i.length<c*6&&(i=new Float32Array(c*12));for(let u=0,f=0;u<c;u++,f+=6)i[f]=l[f]+e,i[f+1]=l[f+1]+n,i[f+2]=l[f+2],i[f+3]=l[f+3],i[f+4]=l[f+4],i[f+5]=l[f+5];return t.points(i,c),o}};return o}me();var rd=1,tc=2,od=4,id=8,ec=15,sd=80,nc=8,f2=Object.freeze({blend:"alpha",lit:!1,gain:1,z:0,air:!1,on:null,absorb:1});function ld(t={}){let e=t.wind&&t.wind.loopT||0,n=(t.loop??0)>0?+t.loop:e;if(t.wind&&e!==n)throw new Error(`createLife({ loop: ${n} }) needs a wind with the same loop: createWind({ loop: ${n} }) (this wind has loop ${e})`);let r=t.wind??Ks({seed:t.seed??7,loop:n||void 0}),a=Zs(t.disturbers??16),i=new Float64Array(nd);i[co]=t.view?t.view[0]:An().w,i[fo]=t.view?t.view[1]:An().h,i[Hn]=n;let s={v:i,wind:r,dist:a,events:t.events??null,particles:t.particles??null,collider:t.collider??null,emit:t.emit??{}},o={v:i,wind:r,dist:Zs(1),get events(){return s.events},particles:null,collider:null,get emit(){return s.emit}},l=Qs(),c=J0(),u=Qs(),f=J0(),m=Zs(t.disturbers??16),p=new Float32Array(2),x={v:i,wind:r,dist:m,get events(){return s.events},get particles(){return w&&s.particles?g(w):s.particles},get collider(){return s.collider},get emit(){return s.emit}},_=[],w=null,g=V=>{let ct=s.particles;if(V.psOf===ct)return V.ps;V.psOf=ct,V.ems.length=0;let rt=V.ps=Object.create(ct);return rt.burst=(Mt,F,et,ot,tt,nt,ut,pt)=>ct.burst(Mt,F+V.ox,et+V.oy,ot,tt,nt,ut,pt),rt.emitter=(Mt,F,et)=>{let ot=ct.emitter(Mt,F+V.ox,et+V.oy),tt={type:Mt,x:F,y:et,vx:0,vy:0,active:!0,rate:ot.rate,angle:NaN,real:ot,dead:!1,remove(){tt.dead=!0,ot.remove()}};return V.ems.push(tt),tt},rt},v=V=>{let ct=V.ems;for(let rt=ct.length-1;rt>=0;rt--){let Mt=ct[rt],F=Mt.real;if(Mt.dead){ct.splice(rt,1);continue}let et=Mt.x+V.ox,ot=Mt.y+V.oy;F.x!==et&&(F.x=et),F.y!==ot&&(F.y=ot),F.vx!==Mt.vx&&(F.vx=Mt.vx),F.vy!==Mt.vy&&(F.vy=Mt.vy),F.active!==Mt.active&&(F.active=Mt.active),F.rate!==Mt.rate&&(F.rate=Mt.rate),F.angle!==Mt.angle&&(F.angle===F.angle||Mt.angle===Mt.angle)&&(F.angle=Mt.angle)}},h=null,d=null,M=new Int32Array(2),y=(V,ct)=>(d!==V&&(d=V,h=Object.create(V),h.addLight=rt=>{let Mt=rt.x,F=rt.y;rt.x=Mt+M[0],rt.y=F+M[1],V.addLight(rt),rt.x=Mt,rt.y=F}),M[0]=ct.ox,M[1]=ct.oy,h),T=(V,ct)=>{if(typeof V.tip=="function"){V.tip(ct);return}if(V.pos&&V.pos.length>=2){ct[0]=V.pos[0],ct[1]=V.pos[1];return}if(typeof V.x=="number"&&typeof V.y=="number"){ct[0]=V.x,ct[1]=V.y;return}ct[0]=V.bounds[0]+V.bounds[2]*.5,ct[1]=V.bounds[1]+V.bounds[3]*.5},I=(V,ct)=>{let rt=ct.parent;if((V.plane||null)!==(rt.plane||null)&&(V.plane=rt.plane||null),T(rt,p),ct.off){ct.ox=Math.round(p[0]-ct.bx+ct.dx),ct.oy=Math.round(p[1]-ct.by+ct.dy);return}V.setFace&&typeof rt.face=="number"&&rt.face!==ct.face&&(ct.face=rt.face,V.setFace(rt.face)),V.moveTo(p[0]+ct.dx*(ct.face<0?-1:1),p[1]+ct.dy)},b=V=>{let ct=a.data,rt=m.data,Mt=a.n*wa;for(let F=0;F<Mt;F+=wa)rt[F]=ct[F]-V.ox,rt[F+1]=ct[F+1]-V.oy,rt[F+2]=ct[F+2],rt[F+3]=ct[F+3],rt[F+4]=ct[F+4],rt[F+5]=ct[F+5],rt[F+6]=ct[F+6],rt[F+7]=ct[F+7];m.n=a.n},G=Ae(t.unit??t.view).k,j=t.updateMargin??40*G,X=t.drawMargin??96*G,C=t.lightMargin??160*G,Q=t.maxLights??10,O=t.maxAreas??8,S=[],q=t.layers?Array.isArray(t.layers.layers)?t.layers.layers:t.layers:null,H=[],k=[],A=new Uint8Array(32),z=new Uint8Array(32),P=new Uint8Array(32),Y=new Float64Array(32),Z=new Uint8Array(32),W={kits:0,active:0,reactive:0,lights:0,particles:0,moved:0,reacted:0},at=null,L=!1,R=0,$=0,K=!1,ft=new Float64Array([0,-1,0]),bt=0,Nt=1,Dt=2,Ut={x:0,y:0,w:0,h:0},Lt={x:0,y:0,w:0,h:0},lt={},Ct=[];for(let V=0;V<O;V++)Ct.push({x:0,y:0,w:0,h:0,color:null,gain:1,shape:"pool",falloff:void 0,onMaterial:void 0,owner:lt});function ht(){at&&(i[so]=at.x,i[lo]=at.y);let V=i[so],ct=i[lo],rt=i[co],Mt=i[fo];for(let F=0;F<S.length;F++){let et=S[F].bounds,ot=S[F].plane,tt=_[F],nt=V,ut=ct;if(ot&&(Q0(ot,V,ct),nt=V-ot.off[0],ut=ct-ot.off[1]),tt&&tt.off&&(nt-=tt.ox,ut-=tt.oy),!Number.isFinite(et[0]+et[1]+et[2]+et[3])){A[F]=ec;continue}let pt=Math.max(nt-et[0]-et[2],et[0]-nt-rt,0),_t=Math.max(ut-et[1]-et[3],et[1]-ut-Mt,0),Gt=pt>_t?pt:_t;A[F]=(Gt<=j?rd:0)|(Gt<=X?tc:0)|(Gt<=C?od:0)|(Gt<=0?id:0)}}function Pt(V,ct,rt){let Mt=V.bounds,F=rt.data,et=!1;Ut.x=Mt[0],Ut.y=Mt[1],Ut.w=Mt[2],Ut.h=Mt[3];for(let ot=0,tt=0;ot<rt.n;ot++,tt+=wa){if(F[tt+7]===Oi||(Lt.x=F[tt],Lt.y=F[tt+1],Lt.w=F[tt+2],Lt.h=F[tt+3],!Rh(Ut,Lt)))continue;let nt=V.stat[1];V.bump(F[tt]+F[tt+2]*.5,F[tt+1]+F[tt+3]*.5,F[tt+4],F[tt+5])&&(!z[ct]&&!et&&V.stat[1]===nt&&(V.stat[1]=nt+1),et=!0)}z[ct]=et?1:0}let Ot={ctx:s,kits:S,stats:W,warnings:H,add(V,ct){if(!V||typeof V.update!="function"||!V.bounds||V.bounds.length<4||!V.stat||V.stat.length<2)throw new Error("life.add: not a LiveKit (needs update(dt, ctx), bounds [x, y, w, h] and stat [moved, reactions])");if(ct&&ct.plane&&Qa(V,ct.plane,ct.x,ct.y),S.includes(V))return V;if(q&&V.plane&&!k.includes(V.plane)){k.push(V.plane);let rt=ad(V.plane,q);rt&&(H.push(rt),console.warn(`[pixelcore] life.add: ${rt}`))}if(S.length>=A.length){let rt=Mt=>{let F=new Mt.constructor(Mt.length*2);return F.set(Mt),F};A=rt(A),z=rt(z),P=rt(P),Y=rt(Y),Z=rt(Z)}return A[S.length]=ec,z[S.length]=0,Z[S.length]=0,S.push(V),_.push(null),W.kits=S.length,typeof V.attach=="function"&&V.attach(V.plane?o:s),V},remove(V){let ct=S.indexOf(V);if(ct<0)return!1;V.sleep&&V.sleep(V.plane?o:s),S.splice(ct,1),_.splice(ct,1);for(let rt=0;rt<_.length;rt++)_[rt]&&_[rt].parent===V&&(_[rt]=null);return A.copyWithin(ct,ct+1),z.copyWithin(ct,ct+1),Z.copyWithin(ct,ct+1),W.kits=S.length,!0},attach(V,ct,rt=0,Mt=0){ct&&!S.includes(ct)&&Ot.add(ct),Ot.add(V);let F=S.indexOf(V);if(!ct)return _[F]=null,V;if(ct===V)throw new Error("life.attach: a kit cannot ride itself");T(ct,p);let et=typeof V.moveTo!="function",ot=_[F]={parent:ct,dx:Math.round(rt),dy:Math.round(Mt),bx:p[0],by:p[1],ox:0,oy:0,off:et,face:1,ps:null,psOf:null,ems:[]};return typeof V.carried=="function"&&V.carried(ct),I(V,ot),!et&&typeof V.compose=="function"&&V.compose(),V},carrierOf(V){let ct=S.indexOf(V);return ct>=0&&_[ct]?_[ct].parent:null},actor(V,ct=0,rt=0){a.add(V.x,V.y,V.w,V.h,ct,rt,1,Ii)},impact(V,ct,rt,Mt=sd){a.add(V-rt,ct-rt,rt*2,rt*2,0,Mt,Math.min(2,Math.max(.25,Math.abs(Mt)/sd)),Z0)},update(V,ct){if(ct&&(at=ct),V!==ft[Nt]||i[Gn]!==ft[Dt]){ft[bt]=i[Gn],R=0,ft[Nt]=V;let ot=n>0&&V>0?Math.round(n/V):0;$=ot>0&&Math.abs(ot*V-n)<1e-6?ot:0}R++,$&&R>=$&&(R-=$),ft[Dt]=i[Gn]=ft[bt]+R*V,i[K0]=V,n>0?r.time=i[Gn]:r.update(V),L=!0,ht();let rt=0,Mt=0,F=0,et=0;for(let ot=0;ot<S.length;ot++){let tt=S[ot],nt=A[ot],ut=_[ot],pt=tt.plane?o:s;w=null,ut&&(I(tt,ut),ut.off&&pt===s&&(b(ut),pt=x,w=ut)),nt&rd?(Z[ot]=1,tt.bump&&a.n&&pt!==o?Pt(tt,ot,pt.dist):z[ot]=0,tt.update(V,pt),F+=tt.stat[0]):(Z[ot]&&(Z[ot]=0,tt.sleep&&tt.sleep(pt)),(tt.areas||tt.always)&&(tt.tick?tt.tick(V,pt):tt.update(V,pt))),w&&w.ems.length&&v(w),nt&id&&(rt++,tt.reactive&&pt!==o&&Mt++),et+=tt.stat[1]}w=null,a.clear(),W.active=rt,W.reactive=Mt,W.moved=Math.round(F*100)/100,W.reacted=et,W.particles=s.particles?s.particles.count|0:0},draw(V,ct=0,rt){rt&&(at=rt),ct===0&&(L||rt)&&ht();for(let Mt=0;Mt<S.length;Mt++){let F=S[Mt];if(!(A[Mt]&tc)||!F.draw)continue;let et=_[Mt],ot=F.plane?l.plane(V,F.plane,F.origin,F.bounds):V;et&&et.off&&(ot=u.bind(ot,et.ox,et.oy)),w=et&&et.off&&!F.plane?et:null,F.draw(ot,F.plane?o:w?x:s,ct)}w=null},drawFx(V){for(let ct=0;ct<S.length;ct++){let rt=S[ct];if(!(A[ct]&tc)||!rt.drawFx)continue;let Mt=_[ct],F=rt.plane&&rt.fxSpace!=="world"?c.plane(V,rt.plane):V;Mt&&Mt.off&&(F=f.bind(F,Mt.ox,Mt.oy)),w=Mt&&Mt.off&&!rt.plane?Mt:null,rt.drawFx(F,rt.plane?o:w?x:s),V.resetStyle?V.resetStyle():V.style(f2)}w=null},lights(V){let ct=0,rt=1;for(let F=0;F<S.length;F++){let et=S[F];et.sync&&et.sync(V,et.plane?o:s),P[F]=A[F]&od&&et.lights?et.lit!==!1&&et.casts!==!1&&!(et.plane&&et.plane.behind)?1:3:0,P[F]===1&&ct++}if(ct>Q){let F=i[so]+i[co]*.5,et=i[lo]+i[fo]*.5;for(let ot=0;ot<S.length;ot++){if(!P[ot])continue;let tt=S[ot].bounds,nt=S[ot].plane,ut=_[ot],pt=ut&&ut.off,_t=tt[0]+tt[2]*.5+(nt?nt.off[0]:0)+(pt?ut.ox:0)-F,Gt=tt[1]+tt[3]*.5+(nt?nt.off[1]:0)+(pt?ut.oy:0)-et;Y[ot]=(Number.isFinite(_t+Gt)?_t*_t+Gt*Gt:0)-(S[ot].important?1e12:0)}for(let ot=0;ot<Q;ot++){let tt=-1;for(let nt=0;nt<S.length;nt++)P[nt]===1&&(tt<0||Y[nt]<Y[tt])&&(tt=nt);P[tt]=2}rt=2}let Mt=0;for(let F=0;F<S.length;F++){if(P[F]!==rt&&P[F]!==3)continue;let et=_[F],ot=et&&et.off;w=ot&&!S[F].plane?et:null;let tt=S[F].lights(ot?y(V,et):V,S[F].plane?o:w?x:s);Mt+=typeof tt=="number"?tt:P[F]===3?0:1}return w=null,W.lights=Mt,Mt},areas(V){let ct=V.areas;Array.isArray(ct)||(ct=V.areas=[]);let rt=0;for(let ot=0;ot<ct.length;ot++){let tt=ct[ot];tt&&tt.owner!==lt&&(ct[rt++]=tt)}let Mt=Math.min(Ct.length,O-rt),F=0,et=0;for(let ot=0;ot<S.length;ot++){let tt=S[ot].areas;if(tt)for(let nt=0;nt<tt.length;nt++){let ut=tt[nt];if(!(ut.level*nc>=.5)||!(ut.gain>0))continue;if(F>=Mt){et++;continue}let pt=Ct[F++];pt.x=ut.x,pt.y=ut.y,pt.w=ut.w,pt.h=ut.h,pt.color=ut.color,pt.shape=ut.shape,pt.gain=ut.gain*Math.round(Math.min(1,ut.level)*nc)/nc,pt.falloff=ut.falloff,pt.onMaterial=ut.onMaterial,ct[rt+F-1]=pt}}return ct.length!==rt+F&&(ct.length=rt+F),et>0&&!K&&(K=!0,console.warn(`[pixelcore] life.areas: ${et+F} spills are lit but only ${Math.max(0,Mt)} fit (maxAreas ${O}, the scene's own first); the last added are left out`)),F},reset(){for(let V=0;V<S.length;V++){let ct=S[V];ct.sleep&&ct.sleep(ct.plane?o:s),ct.reset&&ct.reset(),A[V]=ec,z[V]=0,Z[V]=0}a.clear(),i[Gn]=0,ft[bt]=0,R=0,ft[Dt]=0,ft[Nt]=-1,r.time=0,L=!1,W.active=W.reactive=W.lights=W.particles=W.moved=W.reacted=0}};return Ot}me();Qn();fn();me();var Yk=Math.PI*2;Qn();fn();me();me();Lo();var Zk=Math.PI*2,Qk=Object.freeze({squash:Object.freeze({f:7,z:.35}),lean:Object.freeze({f:5,z:.9}),look:Object.freeze({f:4,z:.8}),tip:Object.freeze({f:3,z:.3}),cloth:Object.freeze({f:4.5,z:.45}),pose:Object.freeze({f:6,z:1}),snap:Object.freeze({f:14,z:1}),whip:Object.freeze({f:11,z:.55}),drift:Object.freeze({f:1.2,z:1}),aim:Object.freeze({f:6,z:.5}),heavy:Object.freeze({f:2.5,z:.7})}),Jk=new Float64Array(2);var Di=()=>new Float64Array([1,0,0,0,-1,0]);function Js(t,e){let n=(e.sx??1)*(e.turn??1),r=e.sy??1,a=e.shear??0,i=e.rot??0,s=Math.cos(i),o=Math.sin(i),l=n,c=n*a,u=0,f=-r;return t[0]=s*l-o*u,t[1]=s*c-o*f,t[2]=e.px,t[3]=o*l+s*u,t[4]=o*c+s*f,t[5]=e.py,t}function Ea(t,e,n,r){return r[0]=t[0]*e+t[1]*n+t[2],r[1]=t[3]*e+t[4]*n+t[5],r}function tl(t,e){let n=t[0]*t[4]-t[1]*t[3];if(Math.abs(n)<1e-9)return!1;let r=1/n;return e[0]=t[4]*r,e[1]=-t[1]*r,e[3]=-t[3]*r,e[4]=t[0]*r,e[2]=-(e[0]*t[2]+e[1]*t[5]),e[5]=-(e[3]*t[2]+e[4]*t[5]),!0}function h2(t){return t=Math.imul(t^2654435769,2246822507),t^=t>>>13,t=Math.imul(t,3266489909),t^=t>>>16,(t>>>0)/4294967296}function ud(t,e=64){let n=new Float32Array(e);for(let r=0;r<e;r++)n[r]=h2(r+t*13);return n}function hd(t,e,n={}){let r=t*e,a=n.maxRects??256,i=new Uint8Array(r),s=new Uint8Array(r),o=new Int32Array([t,e,-1,-1]),l=new Float64Array(32),c={rx:new Int16Array(a),ry:new Int16Array(a),rw:new Int16Array(a),rh:new Int16Array(a),key:new Uint8Array(a),n:0,nSil:0,dropped:0},u=64,f=new Int16Array(u),m=new Int16Array(u),p=new Int16Array(u),x=new Int16Array(u),_=new Int16Array(u),w=new Uint8Array(u),g=n.ox??t>>1,v=n.oy??e-2;function h(T,I,b){T<1||I<1||T>=t-1||I>=e-1||(i[I*t+T]=b,T<o[0]&&(o[0]=T),T>o[2]&&(o[2]=T),I<o[1]&&(o[1]=I),I>o[3]&&(o[3]=I))}function d(T,I,b,G,j){let X=c.n;if(X>=a){c.dropped++;return}c.rx[X]=T-g,c.ry[X]=I-v,c.rw[X]=b,c.rh[X]=G,c.key[X]=j,c.n=X+1}function M(T,I,b,G){let j=0,X=o[0],C=o[2];for(let Q=o[1];Q<=o[3]+1;Q++){let O=0;if(Q<=o[3]){let q=Q*t,H=X;for(;H<=C;){let k=T[q+H];if(k<I||k>b){H++;continue}let A=H;for(H++;H<=C;){let z=T[q+H];if(z<I||z>b)break;H++}O<u&&(x[O]=A,_[O]=H,w[O]=0,O++)}}let S=0;for(let q=0;q<j;q++){let H=!1;for(let k=0;k<O;k++)if(!w[k]&&x[k]===f[q]&&_[k]===m[q]){w[k]=1,H=!0;break}H?(f[S]=f[q],m[S]=m[q],p[S]=p[q],S++):d(f[q],p[q],m[q]-f[q],Q-p[q],G)}j=S;for(let q=0;q<O;q++)!w[q]&&j<u&&(f[j]=x[q],m[j]=_[q],p[j]=Q,j++)}}let y={w:t,h:e,ox:g,oy:v,part:i,tone:s,bb:o,list:c,reduced:!1,clear(){if(o[2]>=o[0])for(let T=o[1];T<=o[3];T++){let I=T*t;i.fill(0,I+o[0],I+o[2]+1),s.fill(0,I+o[0],I+o[2]+1)}o[0]=t,o[1]=e,o[2]=-1,o[3]=-1,c.n=0,c.nSil=0,c.dropped=0},put:h,capsule(T,I,b,G,j,X,C){let Q=j>X?j:X,O=Math.floor((T<b?T:b)-Q),S=Math.ceil((T>b?T:b)+Q),q=Math.floor((I<G?I:G)-Q),H=Math.ceil((I>G?I:G)+Q),k=b-T,A=G-I,z=k*k+A*A;for(let P=q;P<=H;P++)for(let Y=O;Y<=S;Y++){let Z=Y+.5-T,W=P+.5-I,at=z>1e-6?(Z*k+W*A)/z:0;at=at<0?0:at>1?1:at;let L=Z-k*at,R=W-A*at,$=j+(X-j)*at;L*L+R*R<=$*$&&h(Y,P,C)}},polyFill(T,I,b,G){let j=1/0,X=-1/0;for(let O=0;O<b;O++)I[O]<j&&(j=I[O]),I[O]>X&&(X=I[O]);let C=Math.ceil(j-.5),Q=Math.ceil(X-.5)-1;C<1&&(C=1),Q>e-2&&(Q=e-2);for(let O=C;O<=Q;O++){let S=O+.5,q=0;for(let H=0,k=b-1;H<b;k=H++){let A=I[k],z=I[H];A<=S!=z<=S&&q<32&&(l[q++]=T[k]+(S-A)*(T[H]-T[k])/(z-A))}for(let H=1;H<q;H++){let k=l[H],A=H-1;for(;A>=0&&l[A]>k;)l[A+1]=l[A],A--;l[A+1]=k}for(let H=0;H+1<q;H+=2){let k=Math.ceil(l[H]-.5),A=Math.ceil(l[H+1]-.5)-1;for(let z=k;z<=A;z++)h(z,O,G)}}},line(T,I,b,G,j,X=!0){let C=Math.floor(T),Q=Math.floor(I),O=Math.floor(b),S=Math.floor(G),q=Math.abs(O-C),H=-Math.abs(S-Q),k=C<O?1:-1,A=Q<S?1:-1,z=q+H;for(let P=0;P<t+e&&((!X||C>0&&Q>0&&C<t-1&&Q<e-1&&i[Q*t+C]===0)&&h(C,Q,j),!(C===O&&Q===S));P++){let Y=2*z;Y>=H&&(z+=H,C+=k),Y<=q&&(z+=q,Q+=A)}},classify(T){if(o[2]<o[0])return;let I=T.limbMax??0,b=T.outline,G=T.mid,j=T.rim??-1;for(let X=o[1];X<=o[3];X++){let C=X*t;for(let Q=o[0];Q<=o[2];Q++){let O=C+Q,S=i[O];if(S===0)continue;if(S<=I){s[O]=T.limbTone?T.limbTone(S):b;continue}if(i[O-1]<=I||i[O+1]<=I||i[O-t]<=I||i[O+t]<=I){s[O]=b;continue}let q=j>=0&&O-2*t>=0&&i[O-2*t]<=I,H=T.tone?T.tone(Q,X,S,q):-1;H<0&&(H=q?j:G),s[O]=H}}},emit(T,I){c.n=0,c.dropped=0,M(s,1,255,T),c.nSil=c.n;for(let b=0;b<I.length;b++)I[b]!==T&&M(s,I[b],I[b],I[b]);return c.n},emitBudget(T,I,b,G,j=8){if(y.reduced){let X=y.emit(T,I);if(X<=G-j)return y.reduced=!1,X}else{let X=y.emit(T,I);if(X<=G)return X;y.reduced=!0}return y.emit(T,b)}};return y}function dd(t,e,n,r,a,i=0,s=e.n){for(let o=i;o<s;o++)t.rect(n+e.rx[o],r+e.ry[o],e.rw[o],e.rh[o],a[e.key[o]])}Qn();fn();var Po=Object.freeze({steady:{base:1,breath:.006,breathS:5.2,share:0,wave:"none",hz:0,amp:0,reach:1,duty:1},flame:{base:1,breath:.006,breathS:5.2,share:.3,wave:"step",hz:6,amp:.1,reach:.45,duty:1},gutter:{base:.4,breath:0,breathS:5.2,share:.6,wave:"drop",hz:5,amp:.5,reach:.7,duty:.6},pulse:{base:.4,breath:0,breathS:5.2,share:.6,wave:"sine",hz:1/2.4,amp:0,reach:1,duty:1},neon:{base:.65,breath:0,breathS:5.2,share:.35,wave:"drop",hz:12,amp:.25,reach:1,duty:.94},strobe:{base:0,breath:0,breathS:5.2,share:1,wave:"square",hz:2,amp:0,reach:1,duty:.5}}),md={wall:{model:"flame",radius:80},hanging:{model:"flame",radius:64},beacon:{model:"pulse",radius:110,important:!0},timed:{model:"flame",lit:!1,timer:{duration:8,gutter:1.5,rearm:2}},remote:{model:"steady",lit:!1,timer:{delay:.2,travel:240}},day:{model:"flame",radius:80,daylight:!0,cap:.3}},qr=Object.freeze({intensity:.4,radius:.6,spill:.5,spillGain:.45,gi:.5,glass:.65,warm:.5,cap:.3}),ac=Object.freeze({bracket:{w:5,h:7,arm:5,post:0},post:{w:5,h:7,arm:0,post:22},lantern:{w:6,h:8,arm:0,post:0}}),rc=[0,90,150,210],ll=(t,e)=>Math.min(255,Math.round((t>>16&255)*e))<<16|Math.min(255,Math.round((t>>8&255)*e))<<8|Math.min(255,Math.round((t&255)*e)),lc=(t,e)=>Math.round((t>>16&255)+(255-(t>>16&255))*e)<<16|Math.round((t>>8&255)+(255-(t>>8&255))*e)<<8|Math.round((t&255)+(255-(t&255))*e),d2=4;function jo(t,e,n=2,r){let a=Nr(e),i=-1,s=1/0;for(let o=0;o<t.length;o++){let l=t[o];if(r&&r.includes(l))continue;let c=Nr(l);if(c[0]>=n)continue;let u=(c[0]-a[0])*(c[0]-a[0])+d2*((c[1]-a[1])*(c[1]-a[1])+(c[2]-a[2])*(c[2]-a[2]));u<s&&(s=u,i=l)}return i}function pd(t,e){let n=ll(t,.26),r=Math.round(((n>>16&255)+(n>>8&255)+(n&255))/3),i=[Math.round(((n>>16&255)+r)/2)<<16|Math.round(((n>>8&255)+r)/2)<<8|Math.round(((n&255)+r)/2),ll(t,.58),ll(t,.82),t];if(!e||!e.length)return i;let s=[0,0,0,0],o=[];for(let l=3,c=2;l>=0;l--){let u=jo(e,i[l],c,o);s[l]=u<0?l<3?s[l+1]:jo(e,i[l]):u,o.push(s[l]),c=Nr(s[l])[0]}return s}var m2=(t,e)=>[jo(t,ll(e,.7)),jo(t,e),jo(t,lc(e,.6))];var oc=t=>t<=0?0:t<.5?1:t<1?2:3,el=0,Uo=1,Bo=2,uo=3,xd=4,nl=12,yd=Math.PI*2,Ci=1e-4,sa=0,la=1,ta=2,al=3,lr=4,rl=5,ol=6,ic=7,Md=8,sc=9,kr=10,il=11,sl=12,p2=13,_n=0,Pi=1,ho=2,x2=3;function wd(t,e){let n=typeof t=="number"?dr(t):t;return e[0]=n?n[0]:1,e[1]=n?n[1]:1,e[2]=n?n[2]:1,e}function cc(t){let e=Ae(t.unit).k,n=t.preset?md[t.preset]:null,r=n?nr(n,["radius"],e):null;if(t.preset&&!r)throw new Error(`createLamp: no preset "${t.preset}" (have: ${Object.keys(md).join(", ")})`);let a={...r,...t},i={...r&&r.timer,...t.timer};r&&r.timer&&r.timer.travel&&!(t.timer&&t.timer.travel!==void 0)&&(i.travel=r.timer.travel*e);let s=a.daylight===!0?1:Math.min(1,Math.max(0,+(a.daylight??0)||0)),o=xt=>1+(xt-1)*s,l=Po[a.model??"steady"]||Po.steady,c=typeof a.cap=="number"&&a.cap>0?a.cap:1/0,u=l.base*(1+l.breath)+l.share*(l.wave==="step"?1+l.amp:1),f=(a.radius??80*e)*o(qr.radius),m=Math.min((a.intensity??1)*o(qr.intensity),c/Math.max(1e-6,u)),p=Za(a.x,a.y,a.seed??0),x=a.soft??s>=.5,_=Math.max(0,Math.min(1.5,a.warm??qr.warm*s)),w=a.palette&&a.palette.length?a.palette:null,g=a.plane?Ni(a.plane):null,v=Po[a.model??"steady"]||Po.steady,h=Po.gutter,d=i.delay??0,M=i.travel??0,y=i.duration??0,T=i.rearm??-1,I=i.gutter??(y>0?1.2:0),b=a.fade??.2,G=a.proximity||null,j=G?G.radius*G.radius:0,X=G?G.hold??0:0,C=a.follow||null,Q=!!C&&typeof C.length=="number",O=new Float32Array(p2),S=new Int32Array(x2),q=ud(p&65535),H=p%97*.083,k=[null,null],A=!1,z=0,P=null,Y=wd(a.color,new Float32Array(3));if(_>0){let xt=Math.max(Y[0],Y[1],Y[2]);if(xt>0)for(let $t=0;$t<3;$t++)Y[$t]=xt*Math.pow(Y[$t]/xt,1+_)}let Z={x:.5,y:.5,color:Y,intensity:.5,radius:.5,kind:a.kind??"point",gi:(a.gi??1)*o(qr.gi),soft:!!x,important:!!a.important,name:a.name??""},W={x:.5,y:.5,color:Y,intensity:.5,radius:.5,kind:a.kind??"point",gi:0,soft:!!x,important:!1,name:a.name?a.name+":swing":""},at=a.spill,L=at?[{x:a.x+(at.dx??0),y:a.y+(at.dy??0),w:at.w*o(qr.spill),h:at.h*o(qr.spill),color:at.color===void 0?Float32Array.from(Y):wd(at.color,new Float32Array(3)),gain:(at.gain??1)*o(qr.spillGain),shape:at.shape??"pool",level:0,falloff:at.falloff,onMaterial:at.onMaterial}]:void 0,R={id:a.id??a.name??p,x:a.x,y:a.y,lamp:null},$=typeof a.fixture=="string"?{preset:a.fixture}:a.fixture||null;if($&&$.preset&&!ac[$.preset])throw new Error(`createLamp: no fixture "${$.preset}" (have: ${Object.keys(ac).join(", ")})`);let K=$?{...ac[$.preset??"lantern"],...$}:null,ft=null,bt=null,Nt=[],Dt=new Int16Array(4),Ut=0;if(K){let xt=Math.max(3,Math.round(K.w)),$t=Math.max(4,Math.round(K.h)),Wt=(K.side??-1)<0?-1:1,Yt=-(xt>>1),St=-($t>>1),Jt=K.colors&&K.colors.length>=3?K.colors:[2894892,4868682,7105644],le=K.glass??(typeof a.color=="number"?a.color:14211288);bt=typeof le=="number"?pd(le,w):le.length>=4?le:pd(le[le.length-1],w),Ut=w?jo(w,lc(bt[3],.45)):lc(bt[3],.45);for(let fe=0;fe<3;fe++)Nt.push(Jt[fe]);Nt.push(bt[0],bt[1],bt[2],bt[3],Ut),Dt[0]=Yt+1,Dt[1]=St+2,Dt[2]=xt-2,Dt[3]=$t-3;let ue=[];if(ue.push(Yt+(xt>>1),St,1,1,Jt[1],Yt,St+1,xt,1,Jt[0],Yt,St+2,1,$t-3,Jt[1],Yt+xt-1,St+2,1,$t-3,Jt[1],Yt,St+$t-1,xt,1,Jt[0]),K.arm>0){let fe=Math.round(K.arm),De=Wt<0?Yt-fe:Yt+xt-1+fe,_e=Math.min(De,Yt+(xt>>1)),xe=Math.max(De,Yt+(xt>>1));ue.push(_e,St-2,xe-_e+1,1,Jt[0],Yt+(xt>>1),St-1,1,1,Jt[0],De,St-3,1,4,Jt[1])}if(K.post>0){let fe=Math.round(K.post);ue.push(Yt+(xt>>1),St+$t,1,fe,Jt[1],Yt+(xt>>1)-1,St+$t+fe-1,3,1,Jt[0],Yt+(xt>>1)-1,St+$t,3,1,Jt[2])}ft=new Int32Array(ue)}let Lt=a.flame??((v===Po.flame||v===h)&&!C&&!a.switch&&!K),lt=a.colors&&a.colors.length>=3?a.colors:w?m2(w,typeof a.color=="number"?a.color:13684944):[10132122,13684944,16777215];Lt&&Nt.push(lt[1],lt[2]);let Ct=a.z??On.PROP-.02,ht=(a.front??0)>=.5?1:0,Pt=[70,130,190,230].map(xt=>Dn({z:Ct,occ:0,emis:xt,outline:null,shade:"flat"})),Ot=Dn({z:Ct-.002,occ:0,emis:200,emisGI:0,outline:null,shade:"flat"}),V=K?Dn({z:Ct,occ:0,emis:0,emisGI:null,outline:null,shade:"flat"}):null,ct=K?(K.emissive??Math.round(rc[3]*o(qr.glass)))/rc[3]:1,rt=K?rc.map(xt=>Dn({z:Ct,occ:0,emis:Math.min(255,Math.round(xt*ct)),emisGI:xt>0?0:null,outline:null,shade:"flat"})):null,Mt=(xt,$t)=>{let Wt=Ft.plane||null;if(F=Wt,et=xt,ot=$t,!L)return;if(!Wt||!Wt.behind){L[0].x=a.x+(at.dx??0),L[0].y=a.y+(at.dy??0);return}let Yt=at,St=a.x+(Yt.dx??0)+Wt.ox,Jt=a.y+(Yt.dy??0)+Wt.oy,le=Wt.px>0?(St-xt*.5*(1-Wt.px))/Wt.px:St,ue=Wt.py>0?(Jt-$t*.5*(1-Wt.py))/Wt.py:Jt;L[0].x=le<xt*.5?St:le,L[0].y=ue<$t*.5?Jt:ue},F=null,et=a.view?a.view[0]:An().w,ot=a.view?a.view[1]:An().h,tt=()=>{Mt(et,ot),Et()},nt=new Float64Array(3),ut=v.breathS,pt=v.hz>0?1/v.hz:1,_t=xt=>{nt[1]=xt,ut=Pa(v.breathS,xt),pt=Pa(v.hz>0?1/v.hz:1,xt),k[0]=k[1]=null},Gt=xt=>{let $t=xt?h.hz:v.hz||9,Wt=nt[1];if(!(Wt>0)){nt[2]=q[Math.floor(nt[0]*$t)&63];return}let Yt=k[xt];if(!Yt){let St=Math.max(1,Math.round(Wt*$t));Yt=k[xt]=new Float32Array(St);for(let Jt=0;Jt<St;Jt++)Yt[Jt]=.5+.5*Jh(Jt*Wt/St,Wt,$t,p&65535,1)}nt[2]=Yt[V0(nt[0],Wt,$t)]},st=(xt,$t)=>{let Wt=xt&&xt.events||a.events;Wt&&(R.x=O[sa],R.y=O[la],Wt.emit($t,R))},Xt=null,N=()=>{S[_n]=Uo,S[Pi]=0,O[lr]=-1,O[ta]=0,st(Xt,"lamp:lit")},B=xt=>{S[_n]=S[ho]?xd:el,O[Md]=T,O[ta]=0,O[lr]=-1,xt||st(Xt,"lamp:out")},yt=(xt,$t)=>{if(S[_n]!==el||O[lr]>=0)return!1;let Wt=d;if(M>0&&xt===xt&&$t===$t){let Yt=xt-O[sa],St=$t-O[la];Wt+=Math.sqrt(Yt*Yt+St*St)/M}return z++,Wt>0?O[lr]=Wt:N(),!0},jt=xt=>{(!a.when||a.when(xt))&&yt(xt&&typeof xt.x=="number"?xt.x:NaN,xt&&typeof xt.y=="number"?xt.y:NaN)},Tt=xt=>{(!a.when||a.when(xt))&&Ft.douse()},kt=xt=>{if(!(A||!xt||typeof xt.on!="function")){A=!0;for(let $t of a.igniteOn||[])xt.on($t,jt);for(let $t of a.douseOn||[])xt.on($t,Tt)}},Et=()=>{if(Ft.bounds[0]=O[sa]-f,Ft.bounds[1]=O[la]-f,K){let xt=Math.max(f,K.h+K.post+4,K.w+K.arm+4);Ft.bounds[0]=O[sa]-xt,Ft.bounds[1]=O[la]-xt,Ft.bounds[2]=Ft.bounds[3]=xt*2}if(L&&!(Ft.plane&&Ft.plane.behind)){let xt=L[0],$t=Math.min(Ft.bounds[0],xt.x-xt.w*.5),Wt=Math.min(Ft.bounds[1],xt.y-xt.h*.5);Ft.bounds[2]=Math.max(O[sa]+f,xt.x+xt.w*.5)-$t,Ft.bounds[3]=Math.max(O[la]+f,xt.y+xt.h*.5)-Wt,Ft.bounds[0]=$t,Ft.bounds[1]=Wt}},It=()=>{O.fill(0),S.fill(0),O[sa]=a.x,O[la]=a.y,O[lr]=-1,O[al]=1,O[kr]=1,O[sc]=X,a.lit!==!1&&(S[_n]=Bo,S[Pi]=nl,O[ta]=1,O[rl]=y),Ft.stat[0]=Ft.stat[1]=0,Et(),qt()},qt=()=>{let xt=nt[0],$t=nt[1],Wt=O[ta],Yt=S[_n],St=Yt===uo&&S[ho]?h:v,Jt=St===v?0:1,le=1;if(Yt===Uo){let Re=Wt<.7?Wt/.7:(Wt-.7)/.3,ze=Re*Re*(3-2*Re);le=Wt<.7?.3+.8*ze:1.1-.1*ze}if(O[al]=le,L&&(L[0].level=Math.round(Wt*8)/8),Wt<=0){O[il]=0,O[sl]=0,O[kr]=1;return}let ue=St.breath>0?Math.round(Math.sin(xt*yd/ut)*3)/3:0;O[il]=m*Wt*St.base*(1+ue*St.breath);let fe=0;if(St.wave==="step")Gt(Jt),fe=1+St.amp*(2*nt[2]-1);else if(St.wave==="drop")Gt(Jt),fe=nt[2]<St.duty?1:St.amp;else if(St.wave==="sine")fe=Math.round((.5+.5*Math.sin(xt*yd/pt))*8)/8;else if(St.wave==="square"){let Re=xt/pt;fe=Re-Math.floor(Re)<St.duty?1:0}if(O[sl]=m*Wt*St.share*fe,$t>0){Gt(Jt),O[kr]=.88+.12*nt[2];return}let De=xt*9,_e=Math.floor(De),xe=_e&63;O[kr]=.88+.12*(q[xe]+(q[xe+1&63]-q[xe])*(De-_e))},Ft={kind:"lamp",bounds:new Float32Array([0,0,f*2,f*2]),count:1,reactive:!!(G||a.igniteOn&&a.igniteOn.length||a.douseOn&&a.douseOn.length),stat:new Float32Array(2),areas:L,pos:O.subarray(sa,la+1),radius:f,model:a.model??"steady",important:!!a.important,always:!0,plane:void 0,get casts(){return!(Ft.plane&&Ft.plane.behind)},get state(){return S[_n]},get lit(){return S[_n]>=Uo&&S[_n]<=uo},get level(){return O[ta]},get flick(){return O[kr]},get x(){return O[sa]},get y(){return O[la]},get step(){return oc(O[ta])},get glass(){return bt?bt[oc(O[ta])]:-1},tones:Nt,ignite(xt=!1,$t=NaN,Wt=NaN){return xt?Ft.lit&&S[_n]!==uo?!1:(S[_n]=Bo,S[Pi]=nl,S[ho]=0,O[ta]=1,O[lr]=-1,O[rl]=y,qt(),!0):yt($t,Wt)},douse(xt=!1){return O[lr]>=0?(O[lr]=-1,!0):S[_n]!==Uo&&S[_n]!==Bo?!1:(S[ho]=0,z++,xt||b<=0?(B(xt),qt()):(S[_n]=uo,O[ol]=b*O[ta],O[ic]=b),!0)},moveTo(xt,$t){O[sa]=xt,O[la]=$t,Et()},attach(xt){Xt=xt,kt(xt.events||a.events),a.view||(et=xt.v[co],ot=xt.v[fo]),tt()},update(xt,$t){if(Xt=$t,A||kt($t.events||a.events),$t.v[Hn]!==nt[1]&&_t($t.v[Hn]),(Ft.plane||null)!==F&&tt(),nt[0]=$t.v[Gn]+H,Ft.stat[0]=0,C){let Wt=Q?C[0]:C.x,Yt=Q?C[1]:C.y;Ft.stat[0]=Math.abs(Wt-O[sa])+Math.abs(Yt-O[la]),Ft.stat[0]>0&&(O[sa]=Wt,O[la]=Yt,Et())}if(G&&$t.dist){let Wt=$t.dist.data,Yt=!1;for(let St=0,Jt=0;St<$t.dist.n;St++,Jt+=wa){if(Wt[Jt+7]!==Ii)continue;let le=Wt[Jt]+Wt[Jt+2]*.5-O[sa],ue=Wt[Jt+1]+Wt[Jt+3]*.5-O[la];if(le*le+ue*ue<j){Yt=!0;break}}Yt?(O[sc]=X,S[_n]===el&&yt(NaN,NaN)):X>0&&(S[_n]===Bo||S[_n]===Uo)&&(O[sc]-=xt)<=Ci&&Ft.douse()}O[lr]>=0&&(O[lr]-=xt)<=Ci?N():S[_n]===Uo?(O[ta]=++S[Pi]/nl,S[Pi]>=nl&&(S[_n]=Bo,O[ta]=1,O[rl]=y)):S[_n]===Bo?y>0&&(O[rl]-=xt)<=Ci&&(S[ho]=1,I>0?(S[_n]=uo,O[ol]=I,O[ic]=I):B(!1)):S[_n]===uo?(O[ol]-=xt)<=Ci?B(!1):O[ta]=Math.ceil(8*O[ol]/O[ic])/8:S[_n]===xd&&T>=0&&(O[Md]-=xt)<=Ci&&(S[_n]=el,S[ho]=0),Ft.stat[1]=z,qt()},sync(xt,$t){if(a.switch){P||(P=Ah(xt,a.switch.layer,a.switch.rects,{steps:a.switch.steps??4,off:a.switch.off,start:O[ta]}));for(let Wt=0;Wt<P.count;Wt++)P.set(Wt,O[ta])}},lights(xt,$t){Ft.sync(xt);let Wt=Ft.plane||null;if((Wt||null)!==F&&tt(),Wt&&Wt.behind)return 0;let Yt=Wt?Wt.off[0]:0,St=Wt?Wt.off[1]:0,Jt=0;if(O[il]>0&&(Z.x=Math.round(O[sa])+Yt,Z.y=Math.round(O[la])+St,Z.intensity=O[il],Z.radius=f*O[al],xt.addLight(Z),Jt++),O[sl]>0){let le=S[_n]===uo&&S[ho]?h:v;W.x=Math.round(O[sa])+Yt,W.y=Math.round(O[la])+St,W.intensity=O[sl],W.radius=f*O[al]*le.reach,xt.addLight(W),Jt++}return Jt},draw(xt,$t,Wt){if(Wt!==ht)return;let Yt=Math.round(O[sa]),St=Math.round(O[la]),Jt=O[ta],le=Jt>=1?3:Jt>.66?2:Jt>.33?1:0;if(ft&&bt&&rt){xt.style(V);for(let fe=0;fe<ft.length;fe+=5)xt.rect(Yt+ft[fe],St+ft[fe+1],ft[fe+2],ft[fe+3],ft[fe+4]);let ue=oc(Jt);xt.style(rt[ue]),xt.rect(Yt+Dt[0],St+Dt[1],Dt[2],Dt[3],bt[ue]),ue===3&&Dt[2]>=3&&Dt[3]>=3&&xt.rect(Yt+Dt[0]+1,St+Dt[1]+1+(O[kr]<.91?1:0),Dt[2]-2,Dt[3]-2,Ut)}!Lt||Jt<=0||(xt.style(Pt[le]),xt.rect(Yt-1,St-2,3,4,lt[1]),xt.rect(Yt,St,1,2,lt[2]),xt.style(Ot),xt.rect(Yt+(O[kr]>.97?1:O[kr]<.91?-1:0),St-(O[kr]>.94?4:3),1,1,lt[1]))},reset(){if(z=0,It(),P)for(let xt=0;xt<P.count;xt++)P.set(xt,O[ta])}};return R.lamp=Ft,kt(a.events),Qa(Ft,g,Ft.pos),Mt(et,ot),It(),Ft}var SA=Math.PI*2;Qn();fn();me();var OA=Math.PI*2,Rn=t=>new Int8Array(t),fc=[-2,-1,4,0,-2,0,4,0,2,-1,1,0,3,-1,1,2,-3,0,1,0],uc=[-1,-1,2,0,-1,0,2,0],Ui=[-1,-1,3,0,-2,0,5,0,-1,1,3,0,1,-1,1,2],NA={birds:{rest:Rn([1,-6,2,0,1,-5,2,0,3,-5,1,2,0,-4,3,0,-1,-3,4,0,-1,-3,2,1,-2,-2,3,0,0,-1,1,1]),alt:Rn([-1,-4,3,0,-2,-3,5,0,-1,-2,2,0,2,-2,1,0,3,-1,1,2,0,-1,1,1]),fly:[Rn([...fc,-1,-3,2,1,-1,-2,2,1]),Rn([...fc,-3,-1,5,1]),Rn([...fc,-1,1,2,1,-1,2,2,1])]},bats:{rest:Rn([0,0,1,1,-1,1,3,1,-1,2,3,0,-1,3,3,0,0,4,1,0,-1,5,1,0,1,5,1,0]),alt:Rn([0,0,1,1,-2,1,5,1,-1,2,3,0,-1,3,3,0,0,4,1,0,-1,5,1,0,1,5,1,0]),fly:[Rn([...uc,-3,-2,2,1,1,-2,2,1,-4,-3,2,1,2,-3,2,1]),Rn([...uc,-5,-1,4,1,1,-1,4,1]),Rn([...uc,-3,1,2,1,1,1,2,1,-4,2,2,1,2,2,2,1])]},fish:{rest:Rn([...Ui,-4,-1,1,1,-3,0,1,1,-4,1,1,1]),alt:Rn([...Ui,-3,0,2,1]),fly:[Rn([...Ui,-4,-1,1,1,-3,0,1,1]),Rn([...Ui,-4,0,2,1]),Rn([...Ui,-3,0,1,1,-4,1,1,1])]},insects:{rest:Rn([0,0,1,0]),alt:Rn([0,0,1,0,-1,-1,1,1,1,-1,1,1]),fly:[Rn([0,0,1,0,-1,-1,1,1,1,-1,1,1]),Rn([0,0,1,0,-1,0,1,1,1,0,1,1]),Rn([0,0,1,0,0,-1,1,1])]}};me();var jA=Math.PI*2;var XA=Object.freeze({blend:"add",lit:!1,gain:1,z:0,air:!0,on:null,absorb:1}),$A=Object.freeze({blend:"alpha",lit:!1,gain:1,z:0,air:!1,on:null,absorb:1});Qn();fn();me();Wa();fn();me();var YA=Math.PI*2;var KA=Math.PI/180,ZA=new Float32Array(2),QA={n:0,m:new Uint8Array(0),d:new Uint8Array(0),use:new Uint8Array(0),on:0,src:new Int32Array(0),u:new Float32Array(0),v:new Float32Array(0),om:new Uint8Array(0),od:new Uint8Array(0)};var s4=Math.PI*2;var l4=new Float64Array(8);me();Qn();fn();me();me();Qn();fn();var hc=[16777215,14211288,10132122],gd=[11579568,7368816],Xo=[15263976,12632256],w4=Math.PI*2,g4=Math.PI/180,bd=Object.freeze({smoke:{rate:10,angle:-90,spread:25,speed:[14,30],life:[.8,1.6],gravity:-12,drag:.8,wind:2.5,size:[2,5],colors:[9211020,6974058],alpha:[0,.45,.25,0]},steam:{rate:8,angle:-90,spread:30,speed:[10,24],life:[.6,1.2],gravity:-18,drag:1.2,wind:2,size:[2,4],colors:Xo,alpha:[0,.35,.15,0]},fire:{rate:26,angle:-90,spread:30,speed:[16,40],life:[.25,.55],gravity:-40,drag:1.5,wind:.8,size:[2.4,1],colors:hc,alpha:[1,.9,0],emissive:[1,.5],blend:"add",area:[4,2]},embers:{rate:5,angle:-90,spread:50,speed:[10,34],life:[1,2.2],gravity:-14,drag:.6,wind:1.6,wander:26,size:[1.4,1],colors:hc,alpha:[1,.9,0],emissive:[1,.3],blend:"add",dieInWater:!0},sparks:{burst:6,angle:-90,spread:120,speed:[60,160],life:[.25,.6],gravity:420,drag:1,size:[1.4,1],colors:hc,alpha:[1,.9,.2],emissive:[1,.4],blend:"add",collide:"bounce",bounce:.45,friction:.3,dieInWater:!0,report:!0},rain:{rate:120,angle:98,spread:3,speed:[280,330],life:[1.2,1.5],size:[1,1],colors:[13158600],alpha:[.5,.5],collide:"die",dieInWater:!0,report:!0,area:[700,8]},snow:{rate:14,angle:90,spread:30,speed:[18,34],life:[9,13],wind:1.2,wander:18,size:[2,2],colors:Xo,alpha:[0,.9,.9,.9],collide:"die",dieInWater:!0,report:!0,area:[700,8]},leaves:{rate:2,angle:100,spread:50,speed:[14,30],life:[6,10],gravity:10,drag:.6,wind:2.2,wander:44,size:[2,2],colors:gd,alpha:[1,1,1,0],collide:"stick",blend:"solid",area:[700,8]},petals:{rate:3,angle:100,spread:60,speed:[8,20],life:[7,11],gravity:6,drag:.8,wind:2.6,wander:36,size:[2,2],colors:Xo,alpha:[1,1,1,0],collide:"stick",blend:"solid",area:[700,8]},dust:{burst:8,angle:-90,spread:170,speed:[20,60],life:[.25,.5],gravity:80,drag:5,wind:1,size:[2.4,1],colors:gd,alpha:[.85,0]},motes:{rate:6,spread:360,speed:[1,6],life:[3,7],wander:14,wind:.8,size:[1,1],colors:[14737632],alpha:[0,.8,.8,0],emissive:[.6,.6],blend:"add",area:[64,64]},spores:{rate:3,angle:-90,spread:80,speed:[3,10],life:[4,8],gravity:-3,wander:22,wind:1.2,size:[2,2],colors:Xo,alpha:[0,.7,.7,0],emissive:[.4,.4],blend:"add",area:[48,8]},drip:{rate:.7,angle:90,spread:0,speed:[4,10],life:[1.5,2.5],gravity:520,size:[2,2],colors:[13684944],alpha:[.9,.9],collide:"die",dieInWater:!0,report:!0},splash:{burst:3,angle:-90,spread:110,speed:[24,70],life:[.18,.4],gravity:380,drag:1,size:[1.6,1],colors:Xo,alpha:[.8,.6,0]},spray:{rate:30,burst:4,angle:-90,spread:70,speed:[30,90],life:[.3,.7],gravity:260,drag:1.2,wind:1,size:[2,1],colors:Xo,alpha:[.7,.4,0]},bubbles:{rate:4,angle:-90,spread:20,speed:[10,22],life:[1,2.4],gravity:-20,drag:1.5,wander:30,size:[1.6,2.6],colors:[15263976],alpha:[0,.6,.6,0]},ash:{rate:8,angle:95,spread:40,speed:[8,20],life:[5,9],gravity:4,drag:.5,wind:2,wander:20,size:[2,2],colors:[10132122,6974058],alpha:[0,.7,.7,0],collide:"die",area:[700,8]}});for(let t of Object.keys(bd))Object.freeze(bd[t]);var b4=Object.freeze(["speed","gravity","wander","area"]);var y2=128,_4=new Float32Array(y2*Y0),v4=Object.freeze({blend:"alpha",lit:!1,gain:1,z:0,air:!1,on:null,absorb:1});var M2={smoke:{life:3.2,len:54,sizes:[2,3,5,6],lean:22,wob:3,grow:.62,colors:[11579568,9211020,6974058]},steam:{life:1.6,len:34,sizes:[2,3,4],lean:14,wob:2,grow:.5,colors:[16777215,15263976,12632256]}},k4=Object.freeze(Object.keys(M2));var I4=Math.PI*2;me();function _d(t={}){let e=t.tilemap??null,n=e&&typeof e.waterAt=="function"?e:null,r=t.heightfields??[],a=t.mask??null,i=t.spare??16,s=t.reach??256*Ve(),o=m=>{let p=m?m.length:0,x=new Float32Array((p+i)*4);for(let _=0;_<p;_++){let w=m[_],g=w.length===void 0;x[_*4]=g?w.x:w[0],x[_*4+1]=g?w.y:w[1],x[_*4+2]=g?w.w:w[2],x[_*4+3]=g?w.h:w[3]}return x},l=o(t.rects),c=o(t.water),u=(m,p,x,_)=>{for(let w=0,g=0;w<p;w++,g+=4)if(x>=m[g]&&_>=m[g+1]&&x<m[g]+m[g+2]&&_<m[g+1]+m[g+3])return!0;return!1},f={rects:l,rectCount:t.rects?t.rects.length:0,waterRects:c,waterCount:t.water?t.water.length:0,solidAt(m,p){let x=Math.floor(m)|0,_=Math.floor(p)|0;if(e&&e.solidAt(x,_)||f.rectCount&&u(l,f.rectCount,x,_))return!0;for(let w=0;w<r.length;w++)if(r[w].rectSolid(x,_,1,1))return!0;return a?!!a(x,_):!1},waterAt(m,p){let x=Math.floor(m)|0,_=Math.floor(p)|0;return n&&n.waterAt(x,_)?!0:f.waterCount?u(c,f.waterCount,x,_):!1},surfaceY(m,p){let x=Math.floor(m)|0,_=Math.floor(p)|0;if(f.solidAt(x,_)){for(let w=0;w<64&&f.solidAt(x,_-1);w++)_--;return _}for(let w=1;w<=s;w++)if(f.solidAt(x,_+w))return _+w;return p},addRect(m,p,x,_){if((f.rectCount+1)*4>l.length)return-1;let w=f.rectCount++;return l[w*4]=m,l[w*4+1]=p,l[w*4+2]=x,l[w*4+3]=_,w},moveRect(m,p,x){m>=0&&m<f.rectCount&&(l[m*4]=p,l[m*4+1]=x)},addWater(m,p,x,_){if((f.waterCount+1)*4>c.length)return-1;let w=f.waterCount++;return c[w*4]=m,c[w*4+1]=p,c[w*4+2]=x,c[w*4+3]=_,w}};return f}me();Qn();var Z4=Object.freeze({crest:{len:[3,12],drift:.25,period:[2.4,5]},tuft:{len:[2,7],drift:.12,period:[3,6]},streak:{len:[5,34],drift:.5,period:[0,0]}}),Q4=new Float32Array(2);var J4=Math.PI*2;fn();me();var w2=Object.freeze({EMPTY:0,SOLID:1,SAND:2,WATER:3,SMOKE:4,FIRE:5});var{EMPTY:dc,SOLID:iT,SAND:sT,WATER:g2,SMOKE:vd,FIRE:lT}=w2;var cT=1<<dc|1<<g2|1<<vd,fT=1<<dc|1<<vd,uT=1<<dc;function kd(){return{jx:0,jy:0,ex:0,ey:0,a0:0,a1:0,stretch:0}}function mc(t,e,n,r,a,i,s,o=1,l=.999){let c=r-e,u=a-n,f=Math.sqrt(c*c+u*u),m=i+s;t.stretch=m>0?f/m:0,f<1e-6&&(c=0,u=1,f=1e-6);let p=Math.abs(i-s)+1e-4,x=m*l,_=f<p?p:f>x?x:f,w=c/f,g=u/f,v=(i*i-s*s+_*_)/(2*_),h=i*i-v*v,d=h>0?Math.sqrt(h):0,M=o>=0?1:-1;return t.jx=e+w*v+g*d*M,t.jy=n+g*v-w*d*M,t.ex=e+w*_,t.ey=n+g*_,t.a0=Math.atan2(t.jy-n,t.jx-e),t.a1=Math.atan2(t.ey-t.jy,t.ex-t.jx),t}me();var pT=new Float32Array(2);me();var $o=Object.freeze({biped:Object.freeze([0,.5]),hop:Object.freeze([0,0]),walk:Object.freeze([0,.5,.75,.25]),trot:Object.freeze([0,.5,.5,0]),gallop:Object.freeze([0,.1,.6,.5]),bound:Object.freeze([0,0,.5,.5]),tripod:Object.freeze([0,.5,.5,0,0,.5]),ripple:Object.freeze([0,.5,1/3,5/6,2/3,1/6]),tetrapod:Object.freeze([0,.5,.5,0,0,.5,.5,0])});function Bi(){return{x:0,y:0,planted:!0,swing:0,stanceT:0}}function pc(t,e,n){let r=t+e[n%e.length];return r-Math.floor(r)}function ji(t,e,n,r,a,i=0){if(e-=Math.floor(e),e<n){let s=e/n;t.x=r*(1-2*s),t.y=0,t.planted=!0,t.swing=0,t.stanceT=s}else{let s=(e-n)/(1-n),o=s*s*(3-2*s);t.x=r*(2*o-1),t.y=-a*(Math.sin(Math.PI*s)+i*Math.sin(Math.PI*Math.min(1,s*1.6))*(1-s)),t.planted=!1,t.swing=s,t.stanceT=0}return t}function Ad(t,e,n=.08){return e*Math.cos(4*Math.PI*(t-n))}me();var bT=Math.PI*2;var xc=48,_T=new Float64Array(xc+1),vT=new Float64Array(xc+1),kT=new Float64Array(xc+1);var ea=32;function yc(t){let[e,n]=t.size,r=Object.keys(t.parts);if(r.length<1||r.length>ea-1)throw new Error(`createFigure: 1\u2013${ea-1} parts`);let a=t.root?t.root[0]:e>>1,i=t.root?t.root[1]:n-4,s=hd(e,n,{ox:a,oy:i,maxRects:t.maxRects??Math.max(512,e*n>>3)}),o=Di(),l=Di(),c=Di(),u=Di(),f=t.light?t.light[0]:-.6,m=t.light?t.light[1]:-.8;{let N=Math.hypot(f,m)||1;f/=N,m/=N}let p=!1,x=t.march??24,_=[0,t.outline],w=new Uint8Array(ea),g=new Uint8Array(ea),v=new Uint8Array(ea),h=new Uint8Array(ea),d=new Uint8Array(ea),M=new Uint8Array(ea),y=new Uint8Array(ea),T=new Uint8Array(ea),I=new Array(ea).fill(null),b=Object.create(null);if(r.forEach((N,B)=>{let yt=B+1,jt=t.parts[N],Tt=jt.ramp.length;if(Tt<1||Tt>12)throw new Error(`createFigure: part ${N} needs 1\u201312 ramp colours`);if(b[N]=yt,w[yt]=_.length,g[yt]=Tt,v[yt]=Math.min(Tt-1,jt.base??(Tt<=4?1:2)),h[yt]=jt.dim??0,d[yt]=jt.flat?1:0,M[yt]=jt.seam===!1?0:1,T[yt]=jt.finish==="metal"?1:jt.finish==="gloss"?2:0,I[yt]=jt.pattern??null,y[yt]=yt,jt.join!==void 0){let kt=b[jt.join];if(kt===void 0)throw new Error(`createFigure: part ${N} joins '${jt.join}', which is not declared before it`);y[yt]=y[kt]}for(let kt=0;kt<Tt;kt++)_.push(jt.ramp[kt])}),_.length>255)throw new Error("createFigure: more than 254 colours");let G=new Uint8Array(_.length-1);for(let N=1;N<_.length;N++)G[N-1]=N;let j=new Float64Array(2),X=new Float64Array(2),C=new Float64Array(ea),Q=new Float64Array(ea),O=kd(),S={ju:0,jv:0,eu:0,ev:0},q={px:a,py:i,sx:1,sy:1,shear:0,rot:0,turn:1},H=[-1,0,1,-1,1,-1,0,1],k=[-1,-1,-1,0,0,1,1,1],A=new Int8Array(x+1),z=new Int8Array(x+1),P=()=>{for(let N=0;N<=x;N++)A[N]=Math.round(f*N),z[N]=Math.round(m*N)};P();let Y=new Float64Array(5),Z=new Uint8Array(ea),W=new Uint8Array(e*n),at=new Uint8Array(e*n),L=(N,B)=>{if(Y[K]>0||Y[R]===0||B<4)return;(q.turn<0?-q.turn:q.turn)<.34&&(Z[N]=1)},R=0,$=1,K=2,ft=3,bt=4,Nt=255,Dt=64,Ut=20,Lt=new Uint8Array(e*n),lt=new Float64Array(Dt*Ut),Ct=new Uint8Array(Dt),ht=new Float64Array(3),Pt=new Float64Array(6),Ot=new Float64Array(6),V=0;function ct(N){let B=ht[0];if(B===0)return 0;let yt=q.turn,jt=yt<0?-yt:yt,Tt=q.px;q.px=Y[$]+B*Y[bt],jt<Mt&&(q.turn=yt<0?-Mt:Mt),Js(Pt,q),tl(Pt,Ot),q.turn=yt,q.px=Tt;let kt=0;for(let It=V;It>=1&&kt===0;It--){let qt=It*Ut;Ct[It]===N&&lt[qt]===Ot[0]&&lt[qt+1]===Ot[1]&&lt[qt+2]===Ot[2]&&lt[qt+3]===Ot[3]&&lt[qt+4]===Ot[4]&&lt[qt+5]===Ot[5]&&(kt=It)}if(kt===0){if(V>=Dt-1)return 0;kt=++V,Ct[kt]=N;let It=kt*Ut;for(let Ft=0;Ft<6;Ft++)lt[It+Ft]=Ot[Ft];lt[It+8]=ht[1],lt[It+9]=ht[2],lt[It+10]=jt,lt[It+11]=Y[ft],lt[It+12]=Y[K],lt[It+13]=B;let qt=jt<Mt?jt/Mt:1;return lt[It+14]=Pt[2],lt[It+15]=Pt[5],lt[It+16]=Pt[0]*qt,lt[It+17]=Pt[3]*qt,kt}let Et=kt*Ut;return ht[1]<lt[Et+8]&&(lt[Et+8]=ht[1]),ht[2]>lt[Et+9]&&(lt[Et+9]=ht[2]),Y[K]>lt[Et+12]&&(lt[Et+12]=Y[K]),kt}function rt(N,B,yt,jt,Tt,kt){let Et=N<1?1:N,It=yt>e-2?e-2:yt,qt=B<1?1:B,Ft=jt>n-2?n-2:jt,xt=s.part;for(let $t=qt;$t<=Ft;$t++){let Wt=$t*e;for(let Yt=Et;Yt<=It;Yt++)xt[Wt+Yt]===Nt&&(xt[Wt+Yt]=Tt,Lt[Wt+Yt]=kt)}}Y[$]=a+.5;let Mt=.02,F=()=>{if(Y[K]<=0)return 1;let N=q.turn<0?-q.turn:q.turn,B=N>Mt?N:Mt;return Math.sqrt(N*N+Y[K]*Y[K]*Y[ft]*Y[ft])/B};function et(){let N=q.turn,B=N<0?-N:N;Y[bt]=-(N<0?-1:1)*Y[ft],q.px=Y[$]+Y[R]*Y[bt],B<Mt&&(q.turn=N<0?-Mt:Mt),Js(o,q),tl(o,l),q.turn=N}let ot={part:Object.freeze(b),colors:_,G:s,M:o,Mi:l,facing:1,turn:1,rot:0,front:0,joint:S,info:{key0:w,steps:g,flat:d,dim:h,base:v},squeezed:Z,rig:null,begin(N){q.sx=N?.sx??1,q.sy=N?.sy??1,q.shear=N?.shear??0,q.rot=N?.rot??0;let B=N?.yaw;if(B!==void 0&&B===B){let yt=Math.cos(B),jt=Math.sin(B);q.turn=Math.abs(yt)<1e-9?0:yt,Y[ft]=Math.abs(jt)<1e-9?0:jt}else{q.turn=N?.turn??1;let yt=q.turn<0?-q.turn:q.turn;Y[ft]=yt<1?Math.sqrt(1-yt*yt):0}ot.facing=q.turn<0?-1:1,ot.turn=q.turn,ot.rot=q.rot,ot.front=Y[ft],q.px=a+.5+(N?.dx??0),q.py=i+1+(N?.dy??0),Y[R]=0,Y[$]=q.px,Y[K]=0,et(),s.clear(),Z.fill(0),V&&(Lt.fill(0),V=0)},reframe(N){if(N.sx!==void 0&&(q.sx=N.sx),N.sy!==void 0&&(q.sy=N.sy),N.shear!==void 0&&(q.shear=N.shear),N.rot!==void 0&&(q.rot=N.rot),N.yaw!==void 0&&N.yaw===N.yaw){let B=Math.cos(N.yaw),yt=Math.sin(N.yaw);q.turn=Math.abs(B)<1e-9?0:B,Y[ft]=Math.abs(yt)<1e-9?0:yt}else if(N.turn!==void 0){q.turn=N.turn;let B=q.turn<0?-q.turn:q.turn,yt=B<1?Math.sqrt(1-B*B):0;Y[ft]=Y[ft]<0?-yt:yt}ot.turn=q.turn,ot.rot=q.rot,ot.front=Y[ft],et()},z(N){Y[R]=N,et()},solid(N){Y[K]=N<0?0:N>4?4:N},light(N,B){let yt=Math.sqrt(N*N+B*B);if(!(yt>1e-6))return;let jt=N/yt,Tt=B/yt;jt===f&&Tt===m||(f=jt,m=Tt,P())},depth(N,B){let yt=q.turn<0?-q.turn:q.turn;return N*Y[ft]+B*yt},bounds(N,B,yt){return _t[2]<_t[0]?(yt[0]=N,yt[1]=B,yt[2]=0,yt[3]=0,yt):(yt[0]=N+_t[0]-a,yt[1]=B+_t[1]-i,yt[2]=_t[2]-_t[0]+1,yt[3]=_t[3]-_t[1]+1,yt)},capsule(N,B,yt,jt,Tt,kt,Et){if(Ea(o,N,B,j),Ea(o,yt,jt,X),I[Et]===null||Y[R]===0&&V===0){s.capsule(j[0],j[1],X[0],X[1],Tt,kt,Et);return}let It=Tt>kt?Tt:kt;ht[0]=Y[R],ht[1]=(N<yt?N:yt)-It,ht[2]=(N>yt?N:yt)+It;let qt=ct(Et);s.capsule(j[0],j[1],X[0],X[1],Tt,kt,Nt),rt(Math.floor((j[0]<X[0]?j[0]:X[0])-It),Math.floor((j[1]<X[1]?j[1]:X[1])-It),Math.ceil((j[0]>X[0]?j[0]:X[0])+It),Math.ceil((j[1]>X[1]?j[1]:X[1])+It),Et,qt)},ellipse(N,B,yt,jt,Tt,kt=0){let Et=F(),It=1/Et;L(Tt,2*yt);let qt=-1;I[Tt]!==null&&(Y[R]!==0||V>0)&&(ht[0]=Y[R],ht[1]=N-yt,ht[2]=N+yt,qt=ct(Tt));let Ft=Math.cos(kt),xt=Math.sin(kt),$t=1/0,Wt=1/0,Yt=-1/0,St=-1/0;for(let xe=0;xe<4;xe++){let Re=xe<2?xe?-yt:yt:0,ze=xe<2?0:xe===2?jt:-jt;Ea(o,N+(Re*Ft-ze*xt)*Et,B+Re*xt+ze*Ft,j);let Qt=Math.max(yt,jt);j[0]-Qt<$t&&($t=j[0]-Qt),j[0]+Qt>Yt&&(Yt=j[0]+Qt),j[1]-Qt<Wt&&(Wt=j[1]-Qt),j[1]+Qt>St&&(St=j[1]+Qt)}let Jt=Math.max(1,Math.floor($t)),le=Math.min(e-2,Math.ceil(Yt)),ue=Math.max(1,Math.floor(Wt)),fe=Math.min(n-2,Math.ceil(St)),De=1/Math.max(.25,yt),_e=1/Math.max(.25,jt);for(let xe=ue;xe<=fe;xe++)for(let Re=Jt;Re<=le;Re++){Ea(l,Re+.5,xe+.5,j);let ze=(j[0]-N)*It,Qt=j[1]-B,Ie=(ze*Ft+Qt*xt)*De,it=(-ze*xt+Qt*Ft)*_e;Ie*Ie+it*it<=1&&(s.put(Re,xe,Tt),qt>=0&&(Lt[xe*e+Re]=qt))}},poly(N,B,yt,jt){let Tt=yt<ea?yt:ea,kt=F(),Et=0;if(kt!==1){for(let St=0;St<Tt;St++)Et+=N[St];Et/=Tt}else if(Y[R]!==0&&Y[K]<=0){let St=1/0,Jt=-1/0;for(let le=0;le<Tt;le++)N[le]<St&&(St=N[le]),N[le]>Jt&&(Jt=N[le]);L(jt,Jt-St)}for(let St=0;St<Tt;St++)Ea(o,Et+(N[St]-Et)*kt,B[St],j),C[St]=j[0],Q[St]=j[1];if(I[jt]===null||Y[R]===0&&V===0){s.polyFill(C,Q,Tt,jt);return}let It=1/0,qt=-1/0,Ft=1/0,xt=-1/0,$t=1/0,Wt=-1/0;for(let St=0;St<Tt;St++)N[St]<It&&(It=N[St]),N[St]>qt&&(qt=N[St]),C[St]<Ft&&(Ft=C[St]),C[St]>xt&&(xt=C[St]),Q[St]<$t&&($t=Q[St]),Q[St]>Wt&&(Wt=Q[St]);ht[0]=Y[R],ht[1]=It,ht[2]=qt;let Yt=ct(jt);s.polyFill(C,Q,Tt,Nt),rt(Math.floor(Ft)-1,Math.floor($t)-1,Math.ceil(xt)+1,Math.ceil(Wt)+1,jt,Yt)},line(N,B,yt,jt,Tt,kt=!1){if(Ea(o,N,B,j),Ea(o,yt,jt,X),I[Tt]===null||Y[R]===0&&V===0){s.line(j[0],j[1],X[0],X[1],Tt,kt);return}ht[0]=Y[R],ht[1]=N<yt?N:yt,ht[2]=N>yt?N:yt;let Et=ct(Tt);s.line(j[0],j[1],X[0],X[1],Nt,kt),rt(Math.floor(j[0]<X[0]?j[0]:X[0]),Math.floor(j[1]<X[1]?j[1]:X[1]),Math.floor(j[0]>X[0]?j[0]:X[0]),Math.floor(j[1]>X[1]?j[1]:X[1]),Tt,Et)},limb(N,B,yt,jt,Tt,kt,Et,It,qt,Ft,xt){mc(O,N,-B,yt,-jt,Tt,kt,Et),S.ju=O.jx,S.jv=-O.jy,S.eu=O.ex,S.ev=-O.ey,ot.capsule(N,B,S.ju,S.jv,It,qt,xt),ot.capsule(S.ju,S.jv,S.eu,S.ev,qt,Ft,xt)},capsuleZ(N,B,yt,jt,Tt,kt,Et,It,qt){Ea(o,N,B,j),Ea(o,jt,Tt,X);let Ft=j[0]+(yt-Y[R])*Y[bt],xt=X[0]+(kt-Y[R])*Y[bt],$t=(yt+kt)*.5;if(I[qt]===null||$t===0&&V===0){s.capsule(Ft,j[1],xt,X[1],Et,It,qt);return}let Wt=Et>It?Et:It;ht[0]=$t,ht[1]=(N<jt?N:jt)-Wt,ht[2]=(N>jt?N:jt)+Wt;let Yt=ct(qt);s.capsule(Ft,j[1],xt,X[1],Et,It,Nt),rt(Math.floor((Ft<xt?Ft:xt)-Wt),Math.floor((j[1]<X[1]?j[1]:X[1])-Wt),Math.ceil((Ft>xt?Ft:xt)+Wt),Math.ceil((j[1]>X[1]?j[1]:X[1])+Wt),qt,Yt)},limbZ(N,B,yt,jt,Tt,kt,Et,It,qt,Ft,xt,$t,Wt){let Yt=kt-yt,St=Et+It,Jt=Math.sqrt(Math.max(.09,1-Yt*Yt/(St*St)));mc(O,N,-B,jt,-Tt,Et*Jt,It*Jt,qt),S.ju=O.jx,S.jv=-O.jy,S.eu=O.ex,S.ev=-O.ey;let le=yt+Yt*.6;ot.capsuleZ(N,B,yt,S.ju,S.jv,le,Ft,xt,Wt),ot.capsuleZ(S.ju,S.jv,le,S.eu,S.ev,kt,xt,$t,Wt)},toRest(N,B,yt){return Ea(l,N+a,B+i,yt)},at(N,B,yt){return Ea(o,N,B,yt),yt[0]-=a,yt[1]-=i,yt},finish(){p=t.selout??(_t[2]>=_t[0]&&_t[3]-_t[1]+1>=32);let N=q.turn,B=N<0?-N:N,yt=q.px;q.turn=(N<0?-1:1)*(B>.7?B:.7),q.px=Y[$],Js(u,q),tl(u,c),q.turn=N,q.px=yt;for(let jt=1;jt<=V;jt++){let Tt=jt*Ut,kt=lt[Tt+10],Et=lt[Tt+11],It=lt[Tt+12],qt=It>0?Math.sqrt(kt*kt+It*It*Et*Et):kt,Ft=qt>.7?qt:.7,xt=lt[Tt+13]<0&&kt<.7?2*kt/.7-1:1,$t=(lt[Tt+8]+lt[Tt+9])*.5;lt[Tt+6]=$t,lt[Tt+7]=(kt>Mt?kt:Mt)/Ft*xt,lt[Tt+18]=lt[Tt+14]+lt[Tt+16]*$t,lt[Tt+19]=lt[Tt+15]+lt[Tt+17]*$t}return Xt(),s.emit(1,G)},draw(N,B,yt){dd(N,s.list,B,yt,_)},stats(N){let B=N??{w:0,h:0,colors:0,tones:0,rects:0,dropped:0};if(tt.fill(0),_t[2]>=_t[0])for(let kt=_t[1];kt<=_t[3];kt++)for(let Et=_t[0];Et<=_t[2];Et++)tt[s.tone[kt*e+Et]]=1;let yt=0,jt=0;for(let kt=1;kt<_.length;kt++)tt[kt]&&(nt[yt++]=_[kt]);nt.subarray(0,yt).sort();let Tt=yt?1:0;for(let kt=1;kt<yt;kt++)nt[kt]!==nt[kt-1]&&Tt++;yt=Tt;for(let kt=1;kt<=r.length;kt++){let Et=0;for(let It=w[kt];It<w[kt]+g[kt];It++)Et+=tt[It];Et>jt&&(jt=Et)}return B.w=_t[2]<_t[0]?0:_t[2]-_t[0]+1,B.h=_t[2]<_t[0]?0:_t[3]-_t[1]+1,B.colors=yt,B.tones=jt,B.rects=s.list.n,B.dropped=s.list.dropped,B}},tt=new Uint8Array(256),nt=new Int32Array(256),ut=s.part,pt=s.tone,_t=s.bb,Gt=new Int32Array([-1,1,-e,e]);function st(N,B,yt,jt){let Tt=V?Lt[B]:0;if(Tt===0)return Ea(c,yt+.5,jt+.5,j),N(j[0],j[1]);let kt=Tt*Ut,Et=yt+.5-lt[kt+18],It=jt+.5-lt[kt+19];return N(lt[kt+6]+(lt[kt]*Et+lt[kt+1]*It)*lt[kt+7],lt[kt+3]*Et+lt[kt+4]*It)}function Xt(){if(_t[2]<_t[0])return;let N=_t[0],B=_t[2],yt=_t[1],jt=_t[3];for(let Tt=yt;Tt<=jt;Tt++){let kt=Tt*e;for(let Et=N;Et<=B;Et++){let It=kt+Et,qt=ut[It];if(qt===0)continue;if(at[It]=0,ut[It-1]===0||ut[It+1]===0||ut[It-e]===0||ut[It+e]===0){let Wt=1;if(p){let Yt=0,St=0;for(let le=0;le<8;le++)ut[It+k[le]*e+H[le]]===0&&(Yt+=H[le],St+=k[le]);let Jt=Math.hypot(Yt,St);Jt>0&&(Yt*f+St*m)/Jt>.45&&(Wt=w[qt])}pt[It]=Wt;continue}let Ft=g[qt],xt=y[qt],$t=v[qt]-h[qt];if(d[qt]){let Wt=I[qt];Wt&&($t+=st(Wt,It,Et,Tt))}else{let Wt=!1;if(M[qt]){let Yt=ut[It-1],St=ut[It+1],Jt=ut[It-e],le=ut[It+e];Wt=Yt>qt&&y[Yt]!==xt||St>qt&&y[St]!==xt||Jt>qt&&y[Jt]!==xt||le>qt&&y[le]!==xt}if(Wt)$t=0;else{let Yt=x,St=x,Jt=0;for(let De=1;De<=x;De++){let _e=Et+A[De],xe=Tt+z[De],Re=_e<0||xe<0||_e>=e||xe>=n?0:ut[xe*e+_e];if(Re===0||y[Re]!==xt){Yt=De,Jt=Re;break}}for(let De=1;De<=x;De++){let _e=Et-A[De],xe=Tt-z[De],Re=_e<0||xe<0||_e>=e||xe>=n?0:ut[xe*e+_e];if(Re===0||y[Re]!==xt){St=De;break}}let le=Yt+St-1,ue=(Yt-.5)/le,fe=0;T[qt]===1?(le<=2?fe=ue<.5?2:-1:fe=ue<.14?2:ue<.3?1:ue<.46?-2:ue<.7?0:ue<.88?-1:1,Yt===2&&Jt===0&&(fe=2)):le<=2?fe=ue<.5?1:0:le>=10?(fe=ue<.1?2:ue<.3?1:ue>.86?-2:ue>.64?-1:0,Yt===2&&Jt===0&&(fe=2)):(ue<.26?fe=1:ue>.7&&(fe=-1),le>=7&&ue>.88&&(fe=-2),Yt===2&&Jt===0&&le>=4&&(fe=2)),T[qt]===2&&le>=4&&ue<.12&&(fe=2),Jt>qt&&Yt<=2&&(fe=fe>0?0:fe-1),$t+=fe}if(!Wt){let Yt=I[qt];if(Yt){let St=st(Yt,It,Et,Tt);St!==0&&($t+=St,at[It]=1)}}}pt[It]=w[qt]+($t<0?0:$t>Ft-1?Ft-1:$t)}}for(let Tt=0;Tt<2;Tt++){let kt=0;for(let Et=yt;Et<=jt;Et++){let It=Et*e;for(let qt=N;qt<=B;qt++){let Ft=It+qt,xt=ut[Ft];if(W[Ft]=0,xt===0||d[xt]||ut[Ft-1]===0||ut[Ft+1]===0||ut[Ft-e]===0||ut[Ft+e]===0)continue;let $t=_[pt[Ft]],Wt=!1;for(let fe=0;fe<8;fe++)if(_[pt[Ft+k[fe]*e+H[fe]]]===$t){Wt=!0;break}if(Wt)continue;let Yt=w[xt],St=Yt+g[xt],Jt=at[Ft],le=0,ue=0;for(let fe=0;fe<4;fe++){let De=pt[Ft+Gt[fe]];if(ut[Ft+Gt[fe]]!==xt||De<Yt||De>=St||at[Ft+Gt[fe]]!==Jt)continue;let _e=0;for(let xe=0;xe<4;xe++)ut[Ft+Gt[xe]]===xt&&pt[Ft+Gt[xe]]===De&&at[Ft+Gt[xe]]===Jt&&_e++;(_e>ue||_e===ue&&De<le)&&(ue=_e,le=De)}ue>0&&(W[Ft]=le,kt++)}}if(!kt)break;for(let Et=yt;Et<=jt;Et++){let It=Et*e;for(let qt=N;qt<=B;qt++){let Ft=It+qt,xt=W[Ft];if(!(xt===0||xt<pt[Ft]))for(let $t=0;$t<4;$t++){let Wt=Ft+Gt[$t];if(W[Wt]!==0&&pt[Wt]===xt&&ut[Wt]===ut[Ft]&&at[Wt]===at[Ft]){W[Ft]=0;break}}}}for(let Et=yt;Et<=jt;Et++){let It=Et*e;for(let qt=N;qt<=B;qt++)W[It+qt]&&(pt[It+qt]=W[It+qt])}}}return ot}me();var FT=Math.PI*2;function Td(t={}){let e=t.legs??2,n=t.table??(e===2?$o.biped:e===4?$o.walk:$o.tripod),r=t.unit??Ve(),a=t.halfStride??3*r,i=t.stance??.6;return{legs:e,table:n,halfStride:a,stance:i,lift:t.lift??Math.max(1,2*r),bob:t.bob??Math.max(1,r),kick:t.kick??0,u:new Float64Array(e),v:new Float64Array(e),planted:new Uint8Array(e),swing:new Float64Array(e),body:0,cycleLen:2*a/i}}var Xi=Bi();function Sd(t,e){for(let n=0;n<t.legs;n++)ji(Xi,pc(e,t.table,n),t.stance,t.halfStride,t.lift,t.kick),t.u[n]=Xi.x,t.v[n]=-Xi.y,t.planted[n]=Xi.planted?1:0,t.swing[n]=Xi.swing;return t.body=-Ad(e,t.bob*.5)-t.bob*.5,t}me();var IT=Math.PI*2;var b2=()=>({x:0,y:0,tx:1,ty:0,curv:0});var NT=b2();var CT=new Float64Array(3);me();var Ed={blend:"alpha",lit:!1,gain:1,z:0};function Mc(t,e,n,r,a,i=0,s=.5,o=3,l=0,c=!1){let u=Math.max(0,1-i/Math.max(8,r*1.5));if(u<=.02||r<1)return 0;Ed.z=a,t.style(Ed);let f=r*.5*(.6+.4*u),m=Math.max(1,f*.22),p=Math.floor(n)+.5,x=Math.max(1,o|0),_=s*u/x,w=Math.floor(e),g=Math.floor(n);for(let v=0;v<x;v++){let h=1-.75*v/x,d=Math.max(.6,f*h),M=Math.max(.6,m*(1-.5*v/x));if(c||!t.rect){t.ellipse(w+.5,p,d,M,l,_);continue}for(let y=0;y<M;y++){let T=(y+.5)/M;if(T>=1)break;let I=Math.floor(d*Math.sqrt(1-T*T));t.rect(w-I,g+y,2*I+1,1,l,_)}}return x}var jT=Object.freeze({front:Math.PI/2,threeQuarter:Math.PI/4,side:0,threeQuarterBack:-Math.PI/4,back:-Math.PI/2,sideLeft:Math.PI,threeQuarterLeft:3*Math.PI/4,threeQuarterBackLeft:-3*Math.PI/4}),XT={1:[["side",0]],2:[["front",Math.PI/2],["side",0]],3:[["front",Math.PI/2],["side",0],["back",-Math.PI/2]],4:[["front",Math.PI/2],["3/4",Math.PI/4],["side",0],["back",-Math.PI/2]],5:[["front",Math.PI/2],["3/4",Math.PI/4],["side",0],["3/4 back",-Math.PI/4],["back",-Math.PI/2]],8:[["front",Math.PI/2],["3/4",Math.PI/4],["side",0],["3/4 back",-Math.PI/4],["back",-Math.PI/2],["3/4 back L",-3*Math.PI/4],["side L",Math.PI],["3/4 L",3*Math.PI/4]]};var qi=[];function _2(t,e,n,r,a,i=0){let s=null;for(let o=0;o<qi.length;o++)if(qi[o].name===t){s=qi[o];break}return s||(s={name:t,x:0,y:0,w:0,h:0,t:0},qi.push(s)),s.x=e,s.y=n,s.w=r,s.h=a,s.t=i,s}var $i=new Float64Array(4),wc=new Map,gc=new Map;function v2(t,e){let n=e.G,r=n.w*n.h;(!t||t.fig!==e||t.G.part.length!==r)&&(t={fig:e,part:e.part,colors:e.colors,info:e.info,front:0,turn:1,squeezed:new Uint8Array(e.squeezed.length),rig:null,G:{w:n.w,h:n.h,ox:n.ox,oy:n.oy,bb:new Int32Array(4),part:new Uint8Array(r),tone:new Uint8Array(r)}}),t.G.part.set(n.part),t.G.tone.set(n.tone),t.G.bb.set(n.bb),t.front=e.front,t.turn=e.turn,t.squeezed.set(e.squeezed);let a=e.rig;if(!a)t.rig=null;else{let i=t.rig;(!i||i.legs!==a.legs)&&(i=t.rig={legs:a.legs,feet:a.feet,head:a.head,face:a.face,pairs:a.pairs,v:new Float64Array(a.v.length),eyes:a.eyes?{want:a.eyes.want,on:new Uint8Array(2),x:new Int32Array(2),y:new Int32Array(2),w:a.eyes.w,h:a.eyes.h}:null}),i.v.set(a.v),i.eyes&&a.eyes&&(i.eyes.on.set(a.eyes.on),i.eyes.x.set(a.eyes.x),i.eyes.y.set(a.eyes.y),i.eyes.want=a.eyes.want,i.eyes.w=a.eyes.w,i.eyes.h=a.eyes.h)}return t}function bc(t,e,n,r,a=0){e.bounds(n,r,$i),wc.get(t)!==e&&wc.set(t,e);let i=gc.get(t),s=v2(i,e);return s!==i&&gc.set(t,s),_2(t,$i[0],$i[1],$i[2],$i[3],a)}var Gi=t=>wc.get(t),zd=t=>gc.get(t),Wi=()=>qi;me();me();var Ld=Object.freeze({hero:24,actor:14,subject:40,crowd:10,tiny:6,closeup:80}),Id=24,k2=Object.freeze(["face","snout","muzzle","beak","bill","nose","mouth","jaw","eye","eyes","brow"]),A2=-.2,T2=40;function _c(t,e){let n=(t>>16&255)-(e>>16&255),r=(t>>8&255)-(e>>8&255),a=(t&255)-(e&255);return Math.sqrt(.3*n*n+.59*r*r+.11*a*a)/255}function S2(t,e={}){let n=t.G,r=n.w,a=n.bb,i=t.rig,s=t.info,o=[],l=[];if(a[2]<a[0])return{problems:o,notes:l};let c=Object.keys(t.part),u=a[3]-a[1]+1,f=new Uint32Array(33);for(let y=a[1];y<=a[3];y++)for(let T=a[0];T<=a[2];T++)f[n.part[y*r+T]]++;for(let y of c)t.squeezed[t.part[y]]&&f[t.part[y]]&&l.push(`part '${y}' is placed with fig.z() and drawn without fig.solid(k): in this view it is 0\u20131 px wide (wrap its shapes in fig.solid(k), k = its width across / its depth along u)`);for(let[y,T]of e.pairs??(i?i.pairs:[])){let I=t.part[y],b=t.part[T];if(I===void 0||b===void 0||!f[I]||!f[b])continue;let G=s.steps[I],j=s.base[I]-s.dim[I],X=s.base[b]-s.dim[b],C=G===s.steps[b];for(let Q=0;C&&Q<G;Q++)C=t.colors[s.key0[I]+Q]===t.colors[s.key0[b]+Q];if(C){let Q=Math.abs(j-X);Q<2?o.push(`limb-split: '${y}' and its far twin '${T}' are ${Q} ramp step${Q===1?"":"s"} apart (far: { dim: 2 } or far: { ramp })`):j>X&&j<=0&&o.push(`limb-split: '${y}' has its mid tone on the ramp's darkest step, so its far twin '${T}' cannot go under it (base: 1 or more on the near limb, or far: { ramp })`)}else{let Q=(S,q)=>t.colors[s.key0[S]+Math.max(0,Math.min(s.steps[S]-1,q))],O=_c(Q(I,j),Q(b,X));O<.12&&o.push(`limb-split: '${y}' and its far twin '${T}' are ${O.toFixed(2)} apart in colour, 0.12 needed (a darker or another-hued far ramp)`)}}if(!i)return{problems:o,notes:l};i.v[1]>.05&&u<Ld.closeup&&o.push(`whole-px: the body sits ${i.v[1].toFixed(2)} px off the px grid, smooth on a ${u} px figure (leave smooth off under ${Ld.closeup} px)`);let m=t.front,p=m>=.85?"front":m<=-.85?"back":"";if(!p||u<T2)return{problems:o,notes:l};let x=y=>y.map(T=>t.part[T]).filter(T=>T!==void 0),_=x(i.head),w=x(i.face),g=(y,T,I)=>{if(y<1||T<1||y>=r-1||T>=n.h-1)return!1;let b=T*r+y;return I.includes(n.part[b])&&n.part[b-1]!==0&&n.part[b+1]!==0&&n.part[b-r]!==0&&n.part[b+r]!==0},v=i.eyes;if(v&&v.want>0){let y=v.on[0]+v.on[1];if(p==="back")y&&o.push(`view-drawn: back view shows ${y===1?"an eye":"eyes"}`);else if(y<v.want)o.push(`view-drawn: front view shows ${y} of ${v.want} eye${v.want===1?"":"s"} (eyes.spread: about half the head's half width)`);else{let T=0;for(let I=0;I<2;I++)if(v.on[I]){let b=!0,G=0;for(let j=0;j<v.h;j++)for(let X=0;X<v.w;X++){let C=v.x[I]+X+n.ox,Q=v.y[I]+j+n.oy;g(C,Q,_)?w.includes(n.part[Q*r+C])&&G++:b=!1}(!b||G*2>v.w*v.h)&&T++}T&&o.push(`view-drawn: front view: ${T===1?"an eye is":"both eyes are"} off the head, on its outline or on the snout (spread + w / 2 inside the head's half width \u2212 1, clear of the snout)`)}}if(p==="back"){let y=c.filter(I=>i.face.includes(I)||I.replace(/([a-z0-9])([A-Z])/g,"$1 $2").toLowerCase().split(/[^a-z]+/).some(b=>k2.includes(b))),T=x(y);for(let I of y){let b=t.part[I];if(b===void 0||!f[b])continue;let G=0;for(let j=a[1];j<=a[3];j++){let X=-1,C=-1;for(let Q=a[0];Q<=a[2];Q++)_.includes(n.part[j*r+Q])&&!T.includes(n.part[j*r+Q])&&(X<0&&(X=Q),C=Q);for(let Q=X+1;Q<C;Q++)n.part[j*r+Q]===b&&G++}G>=4&&o.push(`view-drawn: back view shows '${I}' on the back of the head, ${G} px (draw a face part before the head while fig.front < -0.2)`)}}let h=new Int8Array(33).fill(-1);i.legs.forEach((y,T)=>{let I=t.part[y];I!==void 0&&(h[I]=T)}),i.feet.forEach((y,T)=>{let I=t.part[y];I!==void 0&&h[I]<0&&(h[I]=T)});let d=1e9,M=-1;for(let y=a[1];y<=a[3];y++)for(let T=a[0];T<=a[2];T++)h[n.part[y*r+T]]>=0&&(y<d&&(d=y),y>M&&(M=y));if(i.v[0]>=2&&M>=d){let y=M-d+1,T=Math.max(3,Math.round(y*.2)),I=0,b=0,G=1e9,j=1e9,X=-1;for(let C=a[0];C<=a[2];C++)h[n.part[M*r+C]]>=0&&(C<j&&(j=C),X=C);for(let C=d;C<=a[3];C++){let Q=0,O=0,S=-1,q=0,H=0,k=!1,A=0;for(let z=a[0];z<=a[2]+1;z++){let P=z<=a[2]?n.part[C*r+z]:0,Y=P?h[P]:-1;Y!==S&&(S>=0&&(Q++,O>q&&(q=O)),O=0,S=Y),O++,P?(H++,(Y>=0||C>M&&z>=j&&z<=X)&&(k=!0)):(k&&H>A&&(A=H),H=0,k=!1)}if(C>M){A>b&&(b=A);continue}C>=d+(y>>1)&&Q>I&&(I=Q),C>M-T?A>b&&(b=A):C>M-2*T&&q>0&&q<G&&(G=q)}I<2?o.push(`view-drawn: ${p} view shows one leg (set the pair's roots apart across the body: the z of \`at\`)`):i.v[2]&&G<1e9&&b<=G&&o.push(`view-drawn: ${p} view: the feet are no wider than the legs, ${b} px on ${G} px (a plan limb's foot: [len, r, across])`)}return{problems:o,notes:l}}function cl(t,e){let n=t.G,r=n.bb,a=n.w;if(r[2]<r[0])return{w:0,h:0,bits:new Uint8Array(0)};let i=r[2]-r[0]+1,s=r[3]-r[1]+1,o=new Uint8Array(i*s),l=e?e.map(c=>t.part[c]).filter(c=>c!==void 0):null;for(let c=0;c<s;c++)for(let u=0;u<i;u++){let f=(c+r[1])*a+u+r[0],m=n.part[f];o[c*i+u]=m?l?l.includes(m)&&n.tone[f]!==1?1:0:1:0}return{w:i,h:s,bits:o}}var Ar=(t,e)=>(.2126*t.data[e]+.7152*t.data[e+1]+.0722*t.data[e+2])/255,na=(t,e)=>{if(!t.length)return NaN;let n=t.slice().sort((r,a)=>r-a);return n[Math.min(n.length-1,Math.max(0,Math.round(e*(n.length-1))))]};function Fd(t,e,n={}){let r=t.width,a=t.height,i=Ae([r,a]),s=n.ring??i.px(4,3),o=Math.round(e.x),l=Math.round(e.y),c=Math.round(e.w),u=Math.round(e.h),f=(R,$)=>R>=0&&$>=0&&R<r&&$<a,m=[],p=[];for(let R=l-s;R<l+u+s;R++)for(let $=o-s;$<o+c+s;$++){if($>=o&&$<o+c&&R>=l&&R<l+u||!f($,R))continue;let K=(R*r+$)*4;m.push(Ar(t,K)),p.push(t.data[K]<<16|t.data[K+1]<<8|t.data[K+2])}let x=new Uint8Array(Math.max(0,c*u)),_=n.mask,w=[...new Set(p)],g=(R,$)=>{let K=((l+$)*r+o+R)*4,ft=t.data[K],bt=t.data[K+1],Nt=t.data[K+2],Dt=1e9;for(let Ut of w){let Lt=ft-(Ut>>16),lt=bt-(Ut>>8&255),Ct=Nt-(Ut&255),ht=Lt*Lt+lt*lt+Ct*Ct;if(ht<Dt&&(Dt=ht),Dt<400)break}return Dt>=400},v=NaN;if(_&&_.w===c&&_.h===u){x.set(_.bits);let R=0,$=0;for(let K=0;K<u;K++)for(let ft=0;ft<c;ft++)x[K*c+ft]&&f(o+ft,l+K)&&(R++,g(ft,K)&&$++);v=R?$/R:0}else for(let R=0;R<u;R++)for(let $=0;$<c;$++)f(o+$,l+R)&&(x[R*c+$]=g($,R)?1:0);let h=[],d=0,M=0,y=[-1,1,0,0],T=[0,0,-1,1];for(let R=0;R<u;R++)for(let $=0;$<c;$++){if(!x[R*c+$]||!f(o+$,l+R))continue;let K=Ar(t,((l+R)*r+o+$)*4);h.push(K);let ft=!1,bt=0;for(let Nt=0;Nt<4;Nt++){let Dt=$+y[Nt],Ut=R+T[Nt];if(Dt>=0&&Ut>=0&&Dt<c&&Ut<u&&x[Ut*c+Dt]||!f(o+Dt,l+Ut))continue;ft=!0;let lt=Math.abs(K-Ar(t,((l+Ut)*r+o+Dt)*4));lt>bt&&(bt=lt)}ft&&(d++,bt>=.08&&M++)}let I=na(h,.5),b=na(m,.5),G=Math.abs(I-b),j=na(h,.9)-na(h,.1),X=d?M/d:0,C=NaN,Q=NaN,O=NaN,S=NaN,q=NaN,H=NaN,k=n.face;if(k&&k.w===c&&k.h===u){let R=[],$=[],K=[],ft=1e9,bt=1e9,Nt=-1,Dt=-1;for(let Ut=0;Ut<u;Ut++)for(let Lt=0;Lt<c;Lt++)if(k.bits[Ut*c+Lt]&&f(o+Lt,l+Ut)){let lt=Ar(t,((l+Ut)*r+o+Lt)*4);R.push(lt),k.bits[Ut*c+Lt]===1&&$.push(lt),Lt<ft&&(ft=Lt),Lt>Nt&&(Nt=Lt),Ut<bt&&(bt=Ut),Ut>Dt&&(Dt=Ut)}if(R.length>=6){let Ut=na($.length>=6?$:R,.5);q=na(R,.5),O=Ut,C=0,H=$.length>=L2?Ut:q;let Lt=q,lt=[0,0,0,0,0,0,0,0];for(let Ot=bt;Ot<=Dt;Ot++)for(let V=ft;V<=Nt;V++){if(!k.bits[Ot*c+V]||!f(o+V,l+Ot))continue;let ct=0;for(let F=-1;F<=1;F++)for(let et=-1;et<=1;et++){let ot=V+et,tt=Ot+F;(et||F)&&(ot<0||tt<0||ot>=c||tt>=u||!k.bits[tt*c+ot]||!f(o+ot,l+tt)||(lt[ct++]=Ar(t,((l+tt)*r+o+ot)*4)))}if(ct<5)continue;let rt=lt.slice(0,ct).sort((F,et)=>F-et),Mt=rt[ct>>1]-Ar(t,((l+Ot)*r+o+V)*4);Mt>C&&(C=Mt,Lt=rt[ct>>1])}S=0;for(let Ot=0;Ot<R.length;Ot++)Math.abs(R[Ot]-Lt)<=.12&&S++;let Ct=n.over&&n.over.w===c&&n.over.h===u?n.over:null,ht=!!Ct;if(Ct){for(let Ot=0;Ot<Ct.bits.length;Ot++)if(Ct.bits[Ot]){ht=!1;break}}let Pt=[];if(!ht)for(let Ot=bt-3;Ot<=Dt+3;Ot++)for(let V=ft-3;V<=Nt+3;V++){if(V<0||Ot<0||V>=c||Ot>=u||k.bits[Ot*c+V]||!x[Ot*c+V]||!f(o+V,l+Ot))continue;let ct=Math.abs(Ar(t,((l+Ot)*r+o+V)*4)-Ut);V>0&&Ot>0&&V<c-1&&Ot<u-1&&x[Ot*c+V-1]&&x[Ot*c+V+1]&&x[(Ot-1)*c+V]&&x[(Ot+1)*c+V]?K.push(ct):Pt.push(ct)}if(K.length<4)for(let Ot=0;Ot<Pt.length;Ot++)K.push(Pt[Ot]);K.length>=4&&(Q=na(K,.5))}}let A=0,z=0,P=NaN,Y=0;{let R=u,$=-1;for(let lt=0;lt<u;lt++)for(let Ct=0;Ct<c;Ct++)x[lt*c+Ct]&&(lt<R&&(R=lt),lt>$&&($=lt));Y=$>=R?$-R+1:0;let K=R+Math.ceil(Y*(n.headShare??.34)),ft=[],bt=(lt,Ct)=>Ar(t,((l+Ct)*r+o+lt)*4),Nt=(lt,Ct)=>lt>0&&Ct>0&&lt<c-1&&Ct<u-1&&f(o+lt,l+Ct)&&x[Ct*c+lt]&&x[Ct*c+lt-1]&&x[Ct*c+lt+1]&&x[(Ct-1)*c+lt]&&x[(Ct+1)*c+lt];for(let lt=R;lt<K&&lt<u;lt++)for(let Ct=0;Ct<c;Ct++)Nt(Ct,lt)&&ft.push(bt(Ct,lt));let Dt=ft.length>=4?(na(ft,.1)+na(ft,.9))/2:0,Ut=NaN,Lt=[0,0,0,0,0,0,0,0];for(let lt=R;lt<K&&lt<u;lt++)for(let Ct=0;Ct<c;Ct++){if(!Nt(Ct,lt))continue;let ht=bt(Ct,lt);if(ht>Dt)continue;let Pt=0,Ot=0;for(let Mt=-1;Mt<=1;Mt++)for(let F=-1;F<=1;F++){if(!(F||Mt))continue;let et=Ct+F,ot=lt+Mt;if(et<0||ot<0||et>=c||ot>=u||!x[ot*c+et]||!f(o+et,l+ot))continue;let tt=bt(et,ot);Lt[Pt++]=tt,tt>Dt&&Ot++}if(Pt<7||Ot<5)continue;let V=Lt.slice(0,Pt).sort((Mt,F)=>Mt-F),ct=V[Pt>>1],rt=ct-ht;rt>A&&(A=rt,Ut=ct)}if(ft.length>=4&&(P=na(ft,.9)-na(ft,.1)),Ut===Ut)for(let lt=0;lt<ft.length;lt++)Math.abs(ft[lt]-Ut)<=.08&&z++}let Z={},W=n.minPart??.12,at=n.partRing??i.px(3,2);if(n.parts)for(let R of Object.keys(n.parts)){let $=n.parts[R];if(!$||$.w!==c||$.h!==u){Z[R]={px:0,contrast:NaN,ok:!0,range:NaN};continue}let K=[],ft=c+2*at,bt=new Uint8Array(ft*(u+2*at)),Nt=[[],[],[]],Dt=[[],[],[]];for(let lt=0;lt<u;lt++)for(let Ct=0;Ct<c;Ct++){if(!$.bits[lt*c+Ct]||!f(o+Ct,l+lt))continue;let ht=((l+lt)*r+o+Ct)*4;Nt[0].push(t.data[ht]),Nt[1].push(t.data[ht+1]),Nt[2].push(t.data[ht+2]),K.push(Ar(t,ht));for(let Pt=-at;Pt<=at;Pt++)for(let Ot=-at;Ot<=at;Ot++){let V=Ct+Ot,ct=lt+Pt,rt=(ct+at)*ft+V+at;if(bt[rt]||!f(o+V,l+ct)||(bt[rt]=1,V>=0&&ct>=0&&V<c&&ct<u&&x[ct*c+V]))continue;let Mt=((l+ct)*r+o+V)*4;Dt[0].push(t.data[Mt]),Dt[1].push(t.data[Mt+1]),Dt[2].push(t.data[Mt+2])}}let Ut=lt=>Math.round(na(lt[0],.5))<<16|Math.round(na(lt[1],.5))<<8|Math.round(na(lt[2],.5)),Lt=Nt[0].length>=2&&Dt[0].length>=4?_c(Ut(Nt),Ut(Dt)):NaN;Z[R]={px:Nt[0].length,contrast:Lt,ok:!(Lt<W),range:K.length?na(K,.9)-na(K,.1):NaN}}let L=[];if(h.length<8)L.push(`only ${h.length} figure px found in the box: pass o.mask (figureMask) or check the box`);else{(n.features??n.role==="hero")&&Y>=Id&&(A<(n.minMark??.25)?L.push(`face: no eye with skin round it in the head (the top ${Math.round((n.headShare??.34)*100)} % of the figure; strongest dark mark ${A.toFixed(2)} < ${n.minMark??.25}): it reads as a blob (an eye in the outline colour on a lighter face patch: createBiped face: true, head share \u2265 0.3)`):z<8&&L.push(`face: the tone round the eye covers only ${z} px: the face is too small to read (head share \u2265 0.3, a shorter hair cap, createBiped face: true)`),P===P&&P<.15&&L.push(`head: its inside spans only ${P.toFixed(2)} in luma: hair, skin and eye are one value under this light (hair 2+ steps off the skin, a lighter face patch)`));for(let R of Object.keys(Z)){let $=Z[R];$.ok||L.push(`part '${R}': only ${$.contrast.toFixed(2)} (colour distance) from what is behind it: it vanishes (contrastRamp(color, against), or a hue the background does not have)`)}X<.55&&L.push(`silhouette: only ${Math.round(X*100)} % of its edge stands \u2265 0.08 off what is beside it: it melts into the surroundings (darken the outline side away from the key, add a rim on the lit side, or move it off a same-value area)`),G<.05&&X<.75&&L.push(`value: the figure (${I.toFixed(2)}) sits on the same value as its surroundings (${b.toFixed(2)}): step its ramps apart or put it on a lighter / darker area`),j<.1&&L.push(`form: the inside spans only ${j.toFixed(2)} in luma under this light: the key flattens it (a ramp with more value range, a lit edge, less ambient on it)`),C===C&&C<Math.max(.15,.5*H)&&L.push(`face: the darkest marks sit only ${C.toFixed(2)} under the skin (${H.toFixed(2)}): the eye and brow do not read (an eye in the outline colour, a brow mark, form tones turned to the light, characters.md \xA70.6)`),Q===Q&&Q<.1&&L.push(`face: the skin (\xB1${Q.toFixed(2)}) is the same value as the hair and top round it under this light: the head reads as one blob (hair 2+ steps darker, a top off the key's hue, characters.md \xA70.6)`)}return{ok:L.length===0,problems:L,px:h.length,edge:X,figLuma:I,bgLuma:b,sep:G,range:j,faceLuma:O,faceMark:C,faceSep:Q,faceSkin:S,visible:v,headMark:A,skinPx:z,headRange:P,parts:Z}}var Rd=Object.freeze({head:Object.freeze(["head","face","hair","hat","hood","ear","ears","beak","snout","jaw","horn","horns","brow","eye","eyes"]),legs:Object.freeze(["leg","legs","shoe","shoes","foot","feet","boot","boots","thigh","shin","knee","paw","paws","hoof","hooves"])});function E2(t){let e={},n=t.rig;for(let r of Object.keys(t.part)){let a=r.replace(/([a-z0-9])([A-Z])/g,"$1 $2").toLowerCase().split(/[^a-z]+/),i=n&&(n.head.includes(r)||n.face.includes(r))?"head":n&&(n.legs.includes(r)||n.feet.includes(r))?"legs":a.some(s=>Rd.head.includes(s))?"head":a.some(s=>Rd.legs.includes(s))?"legs":"body";(e[i]||(e[i]=[])).push(r)}return e}var Od=Object.freeze(["head","face"]),z2=Object.freeze(["hair","hat","hood","cap","helm","helmet"]),L2=12,F2=new Uint8Array(0);function R2(t){let e=t.rig,n=Object.keys(t.part),r=e&&Array.isArray(e.head)?n.filter(a=>e.head.includes(a)&&!Od.includes(a)):n.filter(a=>a.replace(/([a-z0-9])([A-Z])/g,"$1 $2").toLowerCase().split(/[^a-z]+/).some(i=>z2.includes(i)));return r.length?cl(t,r):null}function I2(t,e=Od){let n=e.filter(l=>t.part[l]!==void 0);if(!n.length)return null;let r=cl(t,n),a=t.G,i=a.bb,s=a.w,o=t.info;for(let l=0;l<r.h;l++)for(let c=0;c<r.w;c++){if(!r.bits[l*r.w+c])continue;let u=(l+i[1])*s+c+i[0],f=a.part[u];!o.flat[f]&&o.base[f]>o.dim[f]&&a.tone[u]===o.key0[f]&&(r.bits[l*r.w+c]=2)}return r}function Nd(t,e={}){let n=[],r=Math.floor(e.camX??0),a=Math.floor(e.camY??0);for(let i of Wi()){if(e.names&&!e.names.includes(i.name))continue;let s=Gi(i.name)?zd(i.name):void 0,o={x:i.x-r,y:i.y-a,w:i.w,h:i.h},l={};if(e.roles&&e.roles[i.name]&&(l.role=e.roles[i.name]),s){l.mask=cl(s);let f=s.front<=A2,m=f?null:I2(s);m&&(l.face=m,l.over=R2(s)??{w:l.mask.w,h:l.mask.h,bits:F2}),f&&(l.features=!1)}let c=Fd(t,o,l),u=[];if(s){let f=S2(s);u=f.notes;for(let m of f.problems)c.problems.push(m);f.problems.length&&(c.ok=!1)}if(s&&e.parts!==!1){let f=e.parts||E2(s),m={};for(let p of Object.keys(f)){let x=f[p].filter(_=>s.part[_]!==void 0);x.length&&(m[p]=cl(s,x))}Object.keys(m).length&&(c.parts=Fd(t,o,{mask:l.mask,parts:m}).parts)}n.push({name:i.name,...c,notes:u})}return n}Qn();fn();var e6=Math.PI*2;function Dd(t){let e=t.L??24,n=t.coat,r=t.belly??n,a=t.dark??n,i=(t.legs??.42)*e,s=(t.girth??.42)*e,o=(t.headSize??.17)*e,l=(t.neck??.18)*e,c=t.snout??.9,u=(t.earLen??.9)*o,f=t.ears??"up",m=(t.tailLen??.45)*e,p=Math.max(.8,(t.tailW??.05)*e),x=s/2,_=i+x*.75,w=Math.max(1,.055*e),g=Math.max(.9,.045*e),v=w*.8<3,h=v?2:1,d={},M=t.parts??{},y=rt=>{for(let Mt in M)(M[Mt].layer??"front")===rt&&(d[Mt]=M[Mt])};y("back"),d.earFar={ramp:n,dim:1},d.tail={ramp:n},d.legsFar={ramp:n,dim:h},d.pawsFar={ramp:a,dim:t.dark?h:h+1},v&&(d.legsMid={ramp:n,dim:1},d.pawsMid={ramp:a,dim:t.dark?1:2}),d.body={ramp:n},d.under={ramp:r,join:"body"},d.legsNear={ramp:n},d.pawsNear={ramp:a,dim:t.dark?0:2},y("body"),d.head={ramp:n},d.muzzle={ramp:r,join:"head"},d.earNear={ramp:n},y("head"),y("front");let T=Math.ceil(e*2.2)+14,I=Math.ceil(i+s+o*2+l+u)+14,b=yc({size:[T,I],outline:t.outline,light:t.light??[-.6,-.8],parts:d,root:[T>>1,I-4]}),G=b.part,j=Td({legs:4,stance:.68,halfStride:e*.13,lift:Math.max(1,e*.07),bob:1}),X=t.z??On.ACTOR,C=Eo({z:X,occ:0,emis:0,emisGI:null,outline:null,shade:"flat"}),Q=Eo({z:X-.004,occ:0,emis:0,emisGI:null,outline:null,shade:"flat"}),O=new Float64Array([X]),S=x*.6,q=o*.5,H={mode:"stand",stride:0,halfStride:e*.13,breath:0,ear:0,tail:0,head:0,look:0,blink:0,turn:1,dx:0,sy:1,yaw:NaN,feet:new Float64Array(8),pitch:0,lift:0},k={L:e,bodyU:0,bodyV:0,headU:0,headV:0,headR:o,tailU:0,tailV:0,backV:0},A={turn:1,dx:0,sy:1,yaw:NaN},z=new Float64Array(2),P=new Float64Array(4),Y={x:0,y:0,h:1,on:!0},Z={x:0,y:0,h:1,on:!1},W=new Float64Array(7),at=Math.max(1,(_-x*.3-g-.2)*.54),L="stand",R=t.smooth===!0,$=Math.max(2*g,Math.min(2*g+3,2*S-1)),K={want:2,on:new Uint8Array(2),x:new Int32Array(2),y:new Int32Array(2),w:1,h:1},ft=new Float64Array([4,0,1]);b.rig={legs:v?["legsNear","legsFar","legsMid"]:["legsNear","legsFar"],feet:v?["pawsNear","pawsFar","pawsMid"]:["pawsNear","pawsFar"],face:["muzzle"],pairs:v?[["legsNear","legsFar"]]:[],eyes:K,v:ft,head:Object.keys(d).filter(rt=>rt==="head"||rt==="muzzle"||rt==="earNear"||rt==="earFar"||M[rt]&&M[rt].layer==="head")};let bt=v?G.legsMid:G.legsFar,Nt=v?G.pawsMid:G.pawsFar;function Dt(){let rt=H;L=rt.mode,A.turn=rt.turn,A.dx=rt.dx,A.sy=rt.sy,A.yaw=rt.yaw,b.begin(A);let Mt=b.front<-.15;t.add&&t.add(b,k,"back");let F=R?0:Math.round(rt.breath*Math.max(1,s*.04)),et=R?rt.breath*Math.max(.5,s*.04):F*.5,ot=0,tt=_,nt=0,ut=0,pt=0,_t=0;L==="walk"?(j.halfStride=rt.halfStride,Sd(j,rt.stride),_t=j.body):L==="sit"?(ot=-.12*e,tt=i*.55+x,nt=.55):L==="lie"?tt=x*.95:L==="curl"?tt=x*1.05:L==="free"&&(_t=rt.lift,nt=rt.pitch);let Gt=Math.round(_t);ft[0]=L==="stand"||L==="walk"||L==="free"?4:0,ft[1]=R?Math.abs(_t-Gt):0,tt+=R?_t:Gt;let st=L==="curl"?e*.4:e*.5,Xt=(L==="curl"?x*1.15:x)+et,N=tt+F*.5;k.bodyU=ot,k.bodyV=tt,k.backV=N+Xt;let B=R?rt.head*.22*e:Math.round(rt.head*.22*e);if(L==="curl")ut=ot+st*.72,pt=o*.95;else if(L==="lie")ut=ot+e*.5,pt=tt+x*.6+l*.7+B*.5;else if(L==="sit")ut=ot+e*.42,pt=tt+x*1.6+l+B;else if(L==="free"){let Tt=e*.55+l*.35;ut=ot+Tt*Math.cos(nt),pt=tt+x*.55+l+B+Tt*Math.sin(nt)}else ut=ot+e*.55+l*.35,pt=tt+x*.55+l+B;if(ut+=R?rt.look*.5:Math.round(rt.look*.5),k.headU=ut,k.headV=pt,b.z(-o*.6),W[0]=ot,W[1]=tt,W[2]=st,W[3]=ut,W[4]=pt,W[5]=rt.ear,W[6]=nt,lt(-1,G.earFar),b.z(0),m>0){let Tt=ot-st*.92*Math.cos(nt),kt=tt+x*.25-st*.92*Math.sin(nt)*.6;if(k.tailU=Tt,k.tailV=kt,L==="curl")b.capsule(Tt,x*.4,ot+st*.1,p*.9,p,p*.9,G.tail),b.capsule(ot+st*.1,p*.9,ot+st*.55+rt.tail*.6,p*.9,p*.9,p*.7,G.tail);else{let Et=(L==="sit"||L==="lie"?-.15:.55)+rt.tail*.35,It=Et+.35+rt.tail*.3,qt=Tt-Math.cos(Et)*m*.5,Ft=kt+Math.sin(Et)*m*.5;L==="sit"||L==="lie"?b.capsule(Tt,kt,Tt-m*.45,p+.3,p,p*.8,G.tail):(b.capsule(Tt,kt,qt,Ft,p,p*.9,G.tail),b.capsule(qt,Ft,qt-Math.cos(It)*m*.5,Ft+Math.sin(It)*m*.5,p*.9,p*.6,G.tail))}}(b.turn<0?-b.turn:b.turn)>.34?Ct(1,G.legsFar,G.pawsFar):Ct(1,bt,Nt),Mt&&Lt(L),b.z(0),b.solid(.95*x/st),b.ellipse(ot,N,st,Xt,G.body,nt),L!=="curl"&&b.ellipse(ot+st*.15,tt-Xt*.55,st*.6,Xt*.4,G.under,nt),(L==="sit"||L==="lie")&&b.ellipse(ot-st*.6,Math.max(x*.8,tt-x*.4),x*.9,x*.85,G.body),b.solid(0),Ct(0,G.legsNear,G.pawsNear),t.add&&t.add(b,k,"body"),Mt||Lt(L),t.add&&t.add(b,k,"head"),t.add&&t.add(b,k,"front"),b.finish();let yt=e>=28?2:1;b.z(q),b.at(ut+o*.45,pt+o*.12,z),Y.x=Math.floor(z[0]),Y.y=Math.floor(z[1]),Y.h=yt,Y.on=!Mt&&b.depth(o*.7,q)>.05*o,b.z(-q),b.at(ut+o*.45,pt+o*.12,z),Z.x=Math.floor(z[0]),Z.y=Math.floor(z[1]),Z.h=yt,Z.on=!Mt&&b.front>.2&&b.depth(o*.7,-q)>.05*o&&Z.x!==Y.x,K.on[0]=Y.on?1:0,K.on[1]=Z.on?1:0,K.x[0]=Y.x,K.y[0]=Y.y,K.x[1]=Z.x,K.y[1]=Z.y,K.h=yt,b.z(0);let jt=o*c;b.at(ut+o*.4+jt+o*.25,pt-o*.35,z),Ut.x=Math.floor(z[0]),Ut.y=Math.floor(z[1]),Ut.on=!Mt}let Ut={x:0,y:0,on:!0};function Lt(rt){let Mt=W[0],F=W[1],et=W[2],ot=W[3],tt=W[4];b.z(0),rt!=="curl"&&b.capsule(Mt+et*.7*(rt==="free"?Math.cos(W[6]):1),F+x*.25+(rt==="free"?Math.sin(W[6])*et*.7:0),ot-o*.2,tt-o*.2,x*.62,o*.7,G.body);let nt=o*c,ut=b.front<-.2;nt>.3&&ut&&b.capsule(ot+o*.4,tt-o*.3,ot+o*.4+nt,tt-o*.45,o*.55,o*.42,G.muzzle),b.solid(.95),b.ellipse(ot,tt,o*1.05,o*(rt==="curl"?.85:1),G.head),b.solid(0),nt>.3&&!ut&&b.capsule(ot+o*.4,tt-o*.3,ot+o*.4+nt,tt-o*.45,o*.55,o*.42,G.muzzle),b.z(o*.6),lt(1,G.earNear),b.z(0)}function lt(rt,Mt){if(f==="none")return;let F=W[3],et=W[4],ot=W[5],tt=F-o*(rt>0?.1:.35),nt=et+o*.7,ut=ot*.6;f==="up"?b.capsule(tt,nt,tt-o*.25-ut*o*.4,nt+u,o*.32,o*.12,Mt):f==="round"?b.ellipse(tt-o*.1,nt+o*.25,o*.42,o*.38,Mt):b.capsule(tt,nt,tt-o*.35,nt-u*(.8-ut*.4),o*.32,o*.26,Mt)}function Ct(rt,Mt,F){let et=L,ot=W[0],tt=W[1],nt=W[2],ut=b.front<0?-b.front:b.front;if(et==="curl"){b.z(rt?-S:S),b.capsule(ot+nt*.45,g+.2,ot+nt*.75,g+.2,g*1.1,g,F);return}for(let pt=0;pt<2;pt++){let _t=pt*2+rt,Gt=pt===0,st=(rt?-S:S)+(Gt?.5:-.5);b.z(st);let Xt=Gt?ot+nt*.55:ot-nt*.55,N=tt-x*.3,B=Xt,yt=g+.2;if(et==="free"){let Tt=H.feet,kt=Math.cos(W[6]),Et=Math.sin(W[6]),It=(Gt?1:-1)*nt*.55;B+=Tt[_t*2]+(rt?-.5:.5),yt+=Tt[_t*2+1],Xt=ot+It*kt,N=tt-x*.3+It*Et,b.limb(Xt,N,B,yt,at,at,Gt?1:-1,w*(Gt?1:1.25),w*.8,w*.7,Mt),ht(b.joint.eu,b.joint.ev,F,ut);continue}if(et==="walk"?(B+=j.u[_t]+(rt?-.5:.5),yt+=j.v[_t]):et==="stand"&&(B+=(rt?-.04:.04)*e*(Gt?1:-1)),et==="sit")if(Gt)Xt=ot+nt*.35,N=tt,B=Xt+e*.06;else{b.capsule(ot-nt*.35,g+.2,ot-nt*.05,g+.2,g*1.1,g,F);continue}else if(et==="lie"){Gt&&(b.capsule(ot+nt*.5,w,ot+nt*1.05+(rt?-1:0),g,w,g,Mt),b.capsule(ot+nt*1+(rt?-1:0),g,ot+nt*1.15+(rt?-1:0),g,g,g,F));continue}let jt=Math.max(1,(N-yt)*.54);b.limb(Xt,N,B,yt,jt,jt,Gt?1:-1,w*(Gt?1:1.25),w*.8,w*.7,Mt),ht(b.joint.eu,b.joint.ev,F,ut)}}function ht(rt,Mt,F,et){b.capsule(rt,Mt,rt+g*.8,Mt-.2,g,g,F),et>.75&&(b.solid($/(2.8*g)),b.ellipse(rt+g*.4,Mt-.1,g*1.4,g,F),b.solid(0))}function Pt(rt,Mt,F,et){!H.blink&&L!=="curl"?rt.rect(Mt+et.x,F+et.y,1,et.h,t.outline):rt.rect(Mt+et.x-1,F+et.y+et.h-1,2,1,t.outline)}function Ot(rt,Mt,F,et,ot){let tt=Math.round(Mt),nt=Math.round(F),ut=rt.batch,pt=et===void 0?X:et;pt!==O[0]&&(O[0]=pt,C.z=pt,Q.z=pt-.004),ut.style(C),b.draw(ut,tt,nt),ut.style(Q),Y.on&&Pt(ut,tt,nt,Y),Z.on&&Pt(ut,tt,nt,Z),c*o>.3&&Ut.on&&ut.rect(tt+Ut.x,nt+Ut.y,1,1,t.outline),t.shadow!==!1&&rt.fx&&Mc(rt.fx,tt,nt,e*1.05,pt+.004,0,.5,3,0,t.shadow==="full");let _t=ot??t.name;_t&&bc(_t,b,tt,nt,rt.time??0)}return{pose:H,J:k,fig:b,part:G,build:Dt,draw:Ot,at:(rt,Mt,F)=>b.at(rt,Mt,F),bounds:(rt,Mt)=>b.bounds(Math.round(rt),Math.round(Mt),P),eye:Y,eyeFar:Z,L:e,styles:{fig:C,eye:Q}}}Qn();fn();me();var f6=Math.PI*2;var h6=new Float64Array(2);var m6=Math.PI*2,p6=Object.freeze({});var y6=Object.freeze({});me();Qn();fn();var C6=Math.PI*2,P6=Object.freeze(["idle","run","anticipate","rise","apex","fall","land","climb"]);var U6=new Uint8Array([0,1,2,3,3,3,4,5]);var B6=Object.freeze(["idle","travel","air","land","slide","wall","climb","sit","swim"]),O2=Object.freeze({PHASE:0,CLIMB:1,AIRK:2,LANDK:3,SPEEDK:4,TIME:5,SWIM:9,K:10,STRIDE:11,TURN:12});me();var W6=Math.PI*2,N2=8,D2=9,C2=10,P2=11,U2=12,B2=13,j2=14,H6=Object.freeze({FEET:0,PITCH:N2,LIFT:D2,SY:C2,TAIL:P2,HEAD:U2,EAR:B2,SIZE:j2});var J6=Math.PI*2,tS=Object.freeze(["sine","linear","hold","bounce","in","out"]);var X2=Object.freeze({left:"\u25C0",right:"\u25B6",up:"\u25B2",down:"\u25BC",arrowL:"\u2190",arrowR:"\u2192",arrowU:"\u2191",arrowD:"\u2193",heart:"\u2665",bolt:"\u26A1",diamond:"\u25C6",dot:"\u2022",ellipsis:"\u2026",times:"\xD7",check:"\u2713",cursor:"\uE002"});var $2={A:".###./#...#/#...#/#####/#...#/#...#/#...#",B:"####./#...#/#...#/####./#...#/#...#/####.",C:".####/#..../#..../#..../#..../#..../.####",D:"####./#...#/#...#/#...#/#...#/#...#/####.",E:"#####/#..../#..../####./#..../#..../#####",F:"#####/#..../#..../####./#..../#..../#....",G:".####/#..../#..../#.###/#...#/#...#/.####",H:"#...#/#...#/#...#/#####/#...#/#...#/#...#",I:"###/.#./.#./.#./.#./.#./###",J:"..###/...#./...#./...#./...#./#..#./.##..",K:"#...#/#..#./#.#../##.../#.#../#..#./#...#",L:"#..../#..../#..../#..../#..../#..../#####",M:"#...#/##.##/#.#.#/#.#.#/#...#/#...#/#...#",N:"#...#/##..#/##..#/#.#.#/#..##/#..##/#...#",O:".###./#...#/#...#/#...#/#...#/#...#/.###.",P:"####./#...#/#...#/####./#..../#..../#....",Q:".###./#...#/#...#/#...#/#.#.#/#..#./.##.#",R:"####./#...#/#...#/####./#.#../#..#./#...#",S:".####/#..../#..../.###./....#/....#/####.",T:"#####/..#../..#../..#../..#../..#../..#..",U:"#...#/#...#/#...#/#...#/#...#/#...#/.###.",V:"#...#/#...#/#...#/#...#/.#.#./.#.#./..#..",W:"#...#/#...#/#...#/#.#.#/#.#.#/#.#.#/.#.#.",X:"#...#/#...#/.#.#./..#../.#.#./#...#/#...#",Y:"#...#/#...#/.#.#./..#../..#../..#../..#..",Z:"#####/....#/...#./..#../.#.../#..../#####",0:".###./#...#/#..##/#.#.#/##..#/#...#/.###.",1:".#./##./.#./.#./.#./.#./###",2:".###./#...#/....#/...#./..#../.#.../#####",3:"####./....#/....#/.###./....#/....#/####.",4:"...#./..##./.#.#./#..#./#####/...#./...#.",5:"#####/#..../####./....#/....#/#...#/.###.",6:".###./#..../#..../####./#...#/#...#/.###.",7:"#####/....#/...#./...#./..#../..#../..#..",8:".###./#...#/#...#/.###./#...#/#...#/.###.",9:".###./#...#/#...#/.####/....#/....#/.###.",".":"./././././#/#",",":"./././././#/#/#",":":"./#/#/././#/#",";":"./#/#/././#/#/#","!":"#/#/#/#/#/./#","?":".###./#...#/....#/..##./..#../...../..#..","'":"#/#",'"':"#.#/#.#","-":"..../..../..../####","+":"...../..#../..#../#####/..#../..#..","/":"....#/....#/...#./..#../.#.../#..../#....","\\":"#..../#..../.#.../..#../...#./....#/....#","(":".#/#./#./#./#./#./.#",")":"#./.#/.#/.#/.#/.#/#.","[":"##/#./#./#./#./#./##","]":"##/.#/.#/.#/.#/.#/##","%":"##..#/##.#./...#./..#../.#.../.#.##/#..##","#":".#.#./.#.#./#####/.#.#./#####/.#.#./.#.#.","*":"...../#.#.#/.###./#####/.###./#.#.#","=":"..../..../####/..../####","<":"...#/..#./.#../#.../.#../..#./...#",">":"#.../.#../..#./...#/..#./.#../#...",_:"...../...../...../...../...../...../#####","`":"#./.#","{":".##/.#./.#./#../.#./.#./.##","}":"##./.#./.#./..#/.#./.#./##.","&":".##../#..#./#..#./.##../#.#.#/#..#./.##.#","@":".###./#...#/#.###/#.#.#/#.###/#..../.####",$:"..#../.####/#.#../.###./..#.#/####./..#..","~":"...../...../.#..#/#.##.","^":".#./#.#","|":"#/#/#/#/#/#/#","\u25C0":"...#/..##/.###/####/.###/..##/...#","\u25B6":"#.../##../###./####/###./##../#...","\u25B2":"......./...#.../..###../.#####./#######","\u25BC":"......./......./#######/.#####./..###../...#...","\u2190":"...../..#../.#.../#####/.#.../..#..","\u2192":"...../..#../...#./#####/...#./..#..","\u2191":"..#../.###./#.#.#/..#../..#../..#../..#..","\u2193":"..#../..#../..#../..#../#.#.#/.###./..#..","\u2665":"......./.##.##./#######/#######/.#####./..###../...#...","\u26A1":"...##/..##./.##../#####/..##./.##../##...","\uE002":"#..../##.../###../####./###../##.../#....","\u25C6":"...../..#../.###./#####/.###./..#..","\u2022":".../.../.#./###/.#.","\u2026":"...../...../...../...../...../...../#.#.#","\xD7":".../.../#.#/.#./#.#","\u2713":"...../....#/...#./#.#../.#...","\u2013":"...../...../...../#####","\u2014":"......./......./......./#######","\u2018":".#/##","\u2019":"##/#.","\u201C":".#.#/####","\u201D":"####/#.#.","\xB0":".#./#.#/.#.","\xB7":"./././#","\u2212":"..../..../..../####","\xF7":"...../..#../...../#####/...../..#..","\xB1":"...../..#../..#../#####/..#../..#../#####"},q2={a:".##./#..#/####/#..#/#..#",b:"###./#..#/###./#..#/###.",c:".###/#.../#.../#.../.###",d:"###./#..#/#..#/#..#/###.",e:"####/#.../###./#.../####",f:"####/#.../###./#.../#...",g:".###/#.../#.##/#..#/.###",h:"#..#/#..#/####/#..#/#..#",i:"#/#/#/#/#",j:"..#/..#/..#/#.#/.#.",k:"#..#/#.#./##../#.#./#..#",l:"#../#../#../#../###",m:"#...#/##.##/#.#.#/#...#/#...#",n:"#..#/##.#/#.##/#..#/#..#",o:".##./#..#/#..#/#..#/.##.",p:"###./#..#/###./#.../#...",q:".##./#..#/#..#/#.#./.#.#",r:"###./#..#/###./#.#./#..#",s:".###/#.../.##./...#/###.",t:"###/.#./.#./.#./.#.",u:"#..#/#..#/#..#/#..#/.##.",v:"#...#/#...#/.#.#./.#.#./..#..",w:"#...#/#...#/#.#.#/#.#.#/.#.#.",x:"#..#/#..#/.##./#..#/#..#",y:"#.#/#.#/.#./.#./.#.",z:"####/...#/.##./#.../####"},G2={M:"##...##/###.###/#######/##.#.##/##...##/##...##/##...##",N:"##..##/###.##/###.##/######/##.###/##.###/##..##",W:"##...##/##...##/##...##/##.#.##/##.#.##/#######/.##.##.",X:"##..##/##..##/.####./..##../.####./##..##/##..##",K:"##..##/##.##./####../###.../####../##.##./##..##",V:"##..##/##..##/##..##/##..##/.####./.####./..##..",Y:"##..##/##..##/.####./..##../..##../..##../..##..",Z:"######/...###/...##./..##../.##.../###.../######",0:".####./##..##/##.###/######/###.##/##..##/.####.",2:".####./##..##/....##/...##./..##../.##.../######",4:"...##./..###./.####./##.##./######/...##./...##.",7:"######/....##/...##./...##./..##../..##../..##..","%":"##..##/##.##./...##./..##../.##.../.##.##/##..##","#":".##.##./.##.##./#######/.##.##./#######/.##.##./.##.##.","*":"....../#.##.#/.####./######/.####./#.##.#","/":"....##/....##/...##./..##../.##.../##..../##....","?":".####./##..##/....##/...##./..##../....../..##..","&":".###../##.##./##.##./.###../##.###/##.##./.###.#","@":".####./##..##/##.###/##.#.#/##.###/##..../.#####","\u2665":"......./.##.##./#######/#######/.#####./..###../...#...","\u26A1":"...###/..###./.###../######/..###./.###../###...","\u25C0":"...#/..##/.###/####/.###/..##/...#","\u25B6":"#.../##../###./####/###./##../#...","\u25B2":"......./...#.../..###../.#####./#######","\u25BC":"......./......./#######/.#####./..###../...#...","\uE002":"#..../##.../###../####./###../##.../#....","\u25C6":"...../..#../.###./#####/.###./..#..","\u2713":"....../....##/...##./##.##./.###../..#...","\u2026":"......../......../......../......../......../##.##.##/##.##.##","\xB0":".##./#..#/#..#/.##."},W2={A:".#./#.#/###/#.#/#.#",B:"##./#.#/##./#.#/##.",C:".##/#../#../#../.##",D:"##./#.#/#.#/#.#/##.",E:"###/#../##./#../###",F:"###/#../##./#../#..",G:".##/#../#.#/#.#/.##",H:"#.#/#.#/###/#.#/#.#",I:"#/#/#/#/#",J:"..#/..#/..#/#.#/.#.",K:"#.#/#.#/##./#.#/#.#",L:"#../#../#../#../###",M:"#...#/##.##/#.#.#/#...#/#...#",N:"#..#/##.#/#.##/#..#/#..#",O:".#./#.#/#.#/#.#/.#.",P:"##./#.#/##./#../#..",Q:".#./#.#/#.#/#.#/.##",R:"##./#.#/##./#.#/#.#",S:".##/#../.#./..#/##.",T:"###/.#./.#./.#./.#.",U:"#.#/#.#/#.#/#.#/###",V:"#.#/#.#/#.#/#.#/.#.",W:"#...#/#...#/#.#.#/#.#.#/.#.#.",X:"#.#/#.#/.#./#.#/#.#",Y:"#.#/#.#/.#./.#./.#.",Z:"###/..#/.#./#../###",0:"###/#.#/#.#/#.#/###",1:".#/##/.#/.#/.#",2:"##./..#/.#./#../###",3:"##./..#/.#./..#/##.",4:"#.#/#.#/###/..#/..#",5:"###/#../##./..#/##.",6:".##/#../###/#.#/###",7:"###/..#/.#./.#./.#.",8:"###/#.#/###/#.#/###",9:"###/#.#/###/..#/##.",".":"./././#",",":"./././#/#",":":"./#/./#","!":"#/#/#/./#","?":"##./..#/.#./.../.#.","-":".../.../###","+":".../.#./###/.#.","/":"..#/..#/.#./#../#..","(":".#/#./#./#./.#",")":"#./.#/.#/.#/#.","'":"#/#","%":"#.#/..#/.#./#../#.#","=":".../###/.../###","<":"..#/.#./#../.#./..#",">":"#../.#./..#/.#./#..","[":"##/#./#./#./##","]":"##/.#/.#/.#/##",_:".../.../.../.../###","*":".../#.#/.#./#.#","\u25C0":"..#/.##/###/.##/..#","\u25B6":"#../##./###/##./#..","\u25B2":"...../..#../.###./#####","\u25BC":"...../#####/.###./..#..","\u2665":"#.#/###/###/.#.","\u26A1":"..#/.#./###/.#./#..","\u25C6":".../.#./###/.#.","\u2022":".../.../#","\xD7":".../#.#/.#./#.#","\u2713":".../..#/#.#/.#.","\uE002":"#../##./###/##./#..",'"':"#.#/#.#","#":"#.#/###/#.#/###/#.#",$:".##/##./.#./.##/##.","&":".#./#.#/.#./#.#/.##",";":"./#/./#/#","@":".##./#..#/#.##/#.../.###","\\":"#../#../.#./..#/..#","^":".#./#.#","`":"#./.#","{":".#/.#/#./.#/.#","|":"#/#/#/#/#","}":"#./#./.#/#./#.","~":"..../..../.#.#/#.#.","\u2190":"..#../.#.../#####/.#.../..#..","\u2192":"..#../...#./#####/...#./..#..","\u2191":"..#../.###./#.#.#/..#../..#..","\u2193":"..#../..#../#.#.#/.###./..#..","\u2026":"...../...../...../...../#.#.#","\u2013":"..../..../####","\u2014":"....../....../######","\u2018":".#/##","\u2019":"##/#.","\u201C":".#.#/####","\u201D":"####/#.#.","\xB0":".#./#.#/.#.","\xB7":"././#","\u2212":".../.../###","\xF7":".#./.../###/.../.#.","\xB1":".#./###/.#./.../###"},H2={"\u201A":",","\u201E":'"',"\u2032":"'","\u2033":'"',"\u2010":"-","\u2011":"-","\u2012":"-","\u2015":"\u2014","\u2039":"<","\u203A":">","\xAB":"<","\xBB":">","\u2715":"\xD7","\u2716":"\xD7","\u2219":"\xB7","\xB4":"'",\u02BC:"\u2019"};function kc(t,e){t.set(160,{bits:null,w:0,h:0,adv:e,yo:0});for(let[n,r]of Object.entries(H2)){let a=t.get(r.charCodeAt(0));a&&!t.has(n.charCodeAt(0))&&t.set(n.charCodeAt(0),a)}}function mo(t,e=0){let n=t.split("/"),r=0;for(let o of n)o.length>r&&(r=o.length);let a=0;for(;a<n.length-1&&!n[a].includes("#");)a++;let i=n.length-a,s=new Uint8Array(r*i);for(let o=0;o<i;o++){let l=n[a+o];for(let c=0;c<l.length;c++)l.charCodeAt(c)===35&&(s[o*r+c]=1)}return{bits:s,w:r,h:i,adv:r+1,yo:e+a}}function V2(t){let e=t.w+1,n=t.h,r=t.bits,a=new Uint8Array(e*n);for(let i=0;i<n;i++)for(let s=0;s<t.w;s++)r[i*t.w+s]&&(a[i*e+s]=1,a[i*e+s+1]=1);return{bits:a,w:e,h:n,adv:e+1,yo:t.yo}}function po(t,e,n){for(let r of t.split(" "))r.length===2&&n.set(r.charCodeAt(0)<<16|r.charCodeAt(1),e)}var vc="LT LV LY TA AT AV VA AY YA TJ FA PA FJ PJ VJ YJ WA AW T. T, Y. Y, V. V, P. P, F. F, W. W, 7. 7, L' A' 'A /A A\\ T- -T Y- -Y",Y2="lt lv ly ta at av va ay ya tj fa pa fj pj Ta Tc Td Te Tg To Tq Ts Va Ya Fa Pa Ty Tu Tr Tm Tn t. t, y. y, v. v, p. p, f. f, r. r,";function K2(){let t=new Map;for(let[n,r]of Object.entries($2))t.set(n.charCodeAt(0),mo(r));for(let[n,r]of Object.entries(q2))t.set(n.charCodeAt(0),mo(r,2));let e=new Map;return po(vc,-1,e),po(Y2,-1,e),po("L'",-2,e),kc(t,4),{name:"ui",height:7,lineHeight:10,space:4,glyphs:t,kern:e,missing:mo("####/#..#/#..#/#..#/#..#/#..#/####"),scale:1}}function Z2(t){let e=new Map;for(let[r,a]of t.glyphs)r>=97&&r<=122||e.set(r,V2(a));for(let[r,a]of Object.entries(G2))e.set(r.charCodeAt(0),mo(a));for(let r=97;r<=122;r++)e.set(r,e.get(r-32));let n=new Map;return po(vc,-1,n),po(vc.toLowerCase(),-1,n),kc(e,5),{name:"bold",height:7,lineHeight:11,space:5,glyphs:e,kern:n,missing:mo("#####/#...#/#...#/#...#/#...#/#...#/#####"),scale:1}}function Q2(){let t=new Map;for(let[n,r]of Object.entries(W2))t.set(n.charCodeAt(0),mo(r));for(let n=97;n<=122;n++)t.set(n,t.get(n-32));let e=new Map;return po("LT LY LV TA AT TJ",-1,e),po("lt ly lv ta at tj",-1,e),kc(t,3),{name:"tiny",height:5,lineHeight:7,space:3,glyphs:t,kern:e,missing:mo("###/#.#/#.#/#.#/###"),scale:1}}var Ac=K2(),Cd=Z2(Ac),Pd=Q2();me();function Tc(t){return Math.max(1,Math.round(Ae(t).k))}var Ud=new WeakMap;function Bd(t,e=Tc(t)){let n=Math.max(1,Math.round(e));if(n===1)return t;let r=Ud.get(t);r||Ud.set(t,r=new Map);let a=r.get(n);return a||(a={unit:n,base:t,get width(){return Math.floor((t.width??An().w)/n)},get height(){return Math.floor((t.height??An().h)/n)},rect:(i,s,o,l,c,u)=>t.rect(i*n,s*n,o*n,l*n,c,u),px:(i,s,o,l)=>t.rect(Math.round(i)*n,Math.round(s)*n,n,n,o,l),bitmap:(i,s,o,l,c,u,f,m=1)=>t.bitmap(i,s,o,Math.round(l)*n,Math.round(c)*n,u,f,m*n),clip:(i,s,o,l)=>t.clip(i*n,s*n,o*n,l*n),unclip:()=>t.unclip()},r.set(n,a)),a}var jd=Object.freeze({ink:789518,fill:1842208,fillAlpha:.94,cell:2500139,frame:9211028,frameLo:5921378,inner:1118484,text:14606050,textHi:16777215,textDim:10132130,textOff:6052964,accent:13684952,barFrom:6974066,barTo:11842748,ghost:15790320,keyCap:12895436,keyLip:8026754,keyLegend:1842208});function ex(t={}){let e={...jd,...t},n={window:{fill:e.fill,fillAlpha:e.fillAlpha,frame:e.frame,frameLo:e.frameLo,inner:e.inner,cut:1,ornament:!0,accent:e.accent},tag:{fill:e.fill,fillAlpha:e.fillAlpha,frame:e.frame,frameLo:e.frameLo,inner:null,cut:1},cell:{fill:e.cell,frame:e.frameLo,inner:null,cut:1},strip:{fill:e.fill,fillAlpha:Math.min(e.fillAlpha,.86),frame:e.frame,frameLo:e.frame,inner:null,cut:0},...t.panels??{}};return{...e,font:t.font??Ac,fontBold:t.fontBold??Cd,fontTiny:t.fontTiny??Pd,shadow:t.shadow===void 0?e.ink:t.shadow,panels:n,keyLabels:{left:"\u2190",right:"\u2192",up:"\u2191",down:"\u2193",confirm:"Z",cancel:"X",pause:"ESC",...t.keyLabels??{}},actions:{up:"up",down:"down",left:"left",right:"right",confirm:"confirm",cancel:"cancel",...t.actions??{}},cursor:t.cursor??"\uE002"}}var RS=ex();function Hi(t,e={}){let n=t.split("/"),r=n.length,a=0;for(let o of n)o.length>a&&(a=o.length);let i=new Map;for(let o=0;o<r;o++){let l=n[o];for(let c=0;c<l.length;c++){let u=l[c];if(u==="."||u===" ")continue;let f=i.get(u);f||(f=new Uint8Array(a*r),i.set(u,f)),f[o*a+c]=1}}let s=[];for(let[o,l]of i){let c=e[o]!==void 0?e[o]:e["#"]!==void 0?e["#"]:jd.text;s.push({bits:l,color:c})}return{w:a,h:r,layers:s}}var IS=Object.freeze({heart:Hi(".##.##./#######/#######/.#####./..###../...#..."),diamond:Hi("..#../.###./#####/.###./..#.."),more:Hi("#####/.###./..#.."),cursor:Hi("#.../##../###./####/###./##../#..."),marker:Hi(".###./#####/##.##/#####/.###.")});me();var Sc=new WeakMap;function Xd(t){return!!t&&typeof t.startRendering=="function"}function we(t,e){let n=e.context;if(!Xd(n)){t.connect(e);return}let r=Sc.get(e);if(!r){Sc.set(e,e),t.connect(e);return}let a=n.createGain();a.connect(r),t.connect(a),Sc.set(e,a)}var $d=new WeakMap;function Gd(t){let e=$d.get(t);if(e)return e;let n=Math.floor(t.sampleRate);e=t.createBuffer(1,n,t.sampleRate);let r=e.getChannelData(0),a=Ra(24301);for(let i=0;i<n;i++)r[i]=a()*2-1;return $d.set(t,e),e}function on(t,e,n,r,a,i,s,o,l=.004){let c=t.createOscillator(),u=t.createGain();return c.type=n,c.frequency.setValueAtTime(Math.max(1,a),r),i!==a&&c.frequency.exponentialRampToValueAtTime(Math.max(1,i),r+s),u.gain.setValueAtTime(0,r),u.gain.linearRampToValueAtTime(o,r+l),u.gain.exponentialRampToValueAtTime(8e-4,r+s),we(c,u),we(u,e),c.start(r),c.stop(r+s+.02),c}function Un(t,e,n,r,a,i,s,o,l,c=.003,u=0){let f=t.createBufferSource(),m=t.createBiquadFilter(),p=t.createGain();f.buffer=Gd(t),f.loop=!0,m.type=n,m.Q.value=s,m.frequency.setValueAtTime(Math.max(10,a),r),i!==a&&m.frequency.exponentialRampToValueAtTime(Math.max(10,i),r+o),p.gain.setValueAtTime(0,r),p.gain.linearRampToValueAtTime(l,r+c),p.gain.exponentialRampToValueAtTime(8e-4,r+o),we(f,m),we(m,p),we(p,e),f.start(r,u%.9),f.stop(r+o+.02)}var Lc={jump(t,e,n,r,a){return on(t,e,"square",n,250*r,540*r,.1,.1*a),on(t,e,"triangle",n,500*r,1080*r,.08,.1*a),.12},land(t,e,n,r,a){return on(t,e,"sine",n,130*r,48*r,.14,.5*a,.002),Un(t,e,"lowpass",n,900,220,.7,.07,.22*a),.16},land_hard(t,e,n,r,a){return on(t,e,"sine",n,110*r,36*r,.24,.7*a,.002),Un(t,e,"lowpass",n,1600,180,.7,.16,.4*a),.26},whoosh(t,e,n,r,a){return Un(t,e,"bandpass",n,700*r,3200*r,1.4,.17,.5*a,.03,.31),.19},hit(t,e,n,r,a){return Un(t,e,"highpass",n,900,2400,.7,.07,.42*a,.001,.12),on(t,e,"square",n,210*r,80*r,.09,.22*a,.001),on(t,e,"sine",n,95*r,50*r,.12,.4*a,.001),.13},hurt(t,e,n,r,a){let i=on(t,e,"sawtooth",n,330*r,110*r,.28,.2*a,.004),s=t.createOscillator(),o=t.createGain();return s.frequency.value=28,o.gain.value=26,we(s,o),o.connect(i.frequency),s.start(n),s.stop(n+.3),Un(t,e,"bandpass",n,1200,400,1,.16,.22*a,.002,.5),.3},pickup(t,e,n,r,a){return on(t,e,"sine",n,1175*r,1175*r,.22,.2*a,.002),on(t,e,"sine",n+.06,1760*r,1760*r,.32,.2*a,.002),on(t,e,"triangle",n+.06,3520*r,3520*r,.14,.05*a,.002),.4},ignite(t,e,n,r,a){return Un(t,e,"bandpass",n,240,2600,.9,.55,.45*a,.12,.2),on(t,e,"sine",n,196*r,392*r,.7,.22*a,.15),on(t,e,"sine",n+.22,784*r,784*r,.5,.12*a,.01),on(t,e,"sine",n+.3,1175*r,1175*r,.5,.1*a,.01),.85},ui_move(t,e,n,r,a){return on(t,e,"triangle",n,700*r,700*r,.045,.22*a,.002),.06},ui_select(t,e,n,r,a){return on(t,e,"triangle",n,660*r,660*r,.06,.22*a,.002),on(t,e,"triangle",n+.055,990*r,990*r,.12,.22*a,.002),.19},ui_back(t,e,n,r,a){return on(t,e,"triangle",n,560*r,560*r,.06,.2*a,.002),on(t,e,"triangle",n+.055,392*r,392*r,.12,.2*a,.002),.19},dash(t,e,n,r,a){return Un(t,e,"bandpass",n,500,2600,.8,.2,.5*a,.012,.66),on(t,e,"sawtooth",n,420*r,140*r,.16,.08*a,.004),.22},step(t,e,n,r,a){return Un(t,e,"lowpass",n,1400*r,500*r,.8,.045,.22*a,.001,.4),.05},blip(t,e,n,r,a){return on(t,e,"square",n,440*r,420*r,.04,.09*a,.002),.05},error(t,e,n,r,a){return on(t,e,"square",n,150*r,140*r,.07,.14*a,.002),on(t,e,"square",n+.1,120*r,110*r,.1,.14*a,.002),.22},death(t,e,n,r,a){return on(t,e,"sawtooth",n,420*r,55*r,.9,.2*a,.006),on(t,e,"sine",n,210*r,40*r,.9,.3*a,.006),Un(t,e,"lowpass",n,3e3,200,.7,.7,.25*a,.01,.05),.95},splash(t,e,n,r,a){return Un(t,e,"lowpass",n,3800*r,500*r,.6,.36,.45*a,.006,.77),on(t,e,"sine",n,300*r,90*r,.12,.2*a,.002),.4},growl(t,e,n,r,a){let i=on(t,e,"sawtooth",n,90*r,60*r,.6,.3*a,.05),s=t.createOscillator(),o=t.createGain();return s.frequency.value=17,o.gain.value=14,we(s,o),o.connect(i.frequency),s.start(n),s.stop(n+.62),Un(t,e,"lowpass",n,500,260,1,.5,.2*a,.05,.6),.62},explosion(t,e,n,r,a){return Un(t,e,"lowpass",n,2400*r,120*r,.8,.9,.7*a,.004,.1),on(t,e,"sine",n,90*r,30*r,.7,.8*a,.003),Un(t,e,"highpass",n,2500,1200,.7,.08,.3*a,.001,.45),.95},generic(t,e,n,r,a){return on(t,e,"sine",n,520*r,480*r,.08,.2*a,.003),.1}},BS=Object.freeze(Object.keys(Lc)),qd={land_soft:["land",1],land_heavy:["land_hard",1],double_jump:["jump",1.5],wall_jump:["jump",1.18],swing:["whoosh",1],swish:["whoosh",1.2],throw:["whoosh",1.3],flap:["whoosh",.6],gust:["whoosh",.4],footstep:["step",1],footstep_stone:["step",1.2],footstep_metal:["step",1.6],footstep_wood:["step",1],footstep_soft:["step",.8],footstep_water:["splash",2.2],ladder_step:["step",1.4],break:["hit",.8],smash:["hit",.7],crumble:["hit",.6],coin:["pickup",1.2],save:["pickup",.75],power_on:["ignite",1],power_up:["ignite",1.3],ui_pause:["ui_select",.75],ui_open:["ui_select",1.25],ui_close:["ui_back",1],splash_in:["splash",1],splash_out:["splash",1.3],drip:["pickup",2.2],thunder:["explosion",.5],boom:["explosion",1],roar:["growl",.8],creak:["growl",1.8]};var nx=[[/step|foot/,"step",1],[/jump|bounce|boing|hop/,"jump",1],[/land|thud|drop/,"land",1],[/explo|boom|blast|thunder/,"explosion",1],[/swing|whip|swish|whoosh|throw|gust|flap|puff|vent|slash|swipe/,"whoosh",1],[/hit|smash|break|clank|fire|impact|punch|slam|knock/,"hit",1],[/hurt|pain|damage/,"hurt",1],[/pickup|chime|coin|gem|collect|get|recover|read/,"pickup",1],[/ignite|light|power|burn|activate/,"ignite",1],[/select|confirm|open/,"ui_select",1],[/back|cancel|close/,"ui_back",1],[/^ui|move|tick|hover/,"ui_move",1],[/dash|charge|rush/,"dash",1],[/die|death/,"death",1],[/splash|water|drip|swim/,"splash",1],[/blip|talk|voice/,"blip",1],[/fail|error|deny/,"error",1],[/roar|growl|rumble|creak/,"growl",1]],Ec=new Map;function Wd(t){let e=Ec.get(t);if(e)return e;let n=t.replace(/-/g,"_");if(n!==t)return e=Wd(n),Ec.set(t,e),e;if(Lc[t])e=[t,1];else if(qd[t])e=qd[t];else{for(let[r,a,i]of nx)if(r.test(t)){e=[a,i];break}if(!e){let r=0;for(let a=0;a<t.length;a++)r=r*31+t.charCodeAt(a)>>>0;e=["generic",.7+r%13/12]}}return Ec.set(t,e),e}function fl(t,e,n,r){let[a,i]=Wd(n),s=r&&r.gain!==void 0?r.gain:1;if(s<=0)return 0;let o=i*(r&&r.pitch!==void 0?r.pitch:1),l=Math.max(t.currentTime,r&&r.when!==void 0?r.when:0)+.001;return Lc[a](t,e,l,o,s)}var Vi={hum:["lowpass",260,1.2,.14,55,0,0],machine:["lowpass",320,1.5,.18,48,3.3,80],rain:["highpass",2400,.5,.12,0,0,0],wind:["bandpass",520,.8,.16,0,.13,320],water:["lowpass",900,.7,.12,0,.4,260],fire:["bandpass",1300,.6,.1,0,7,500],default:["lowpass",800,.6,.1,0,0,0]},ax=Object.freeze(Object.keys(Vi).filter(t=>t!=="default"));function rx(t){if(Vi[t])return Vi[t];let e=t.replace(/-/g,"_");for(let n of ax)if(e.includes(n))return Vi[n];return Vi.default}function Hd(t,e,n,r){let[a,i,s,o,l,c,u]=rx(n),f=(r&&r.gain!==void 0?r.gain:1)*o,m=t.currentTime+.001,p=t.createBufferSource(),x=t.createBiquadFilter(),_=t.createGain();p.buffer=Gd(t),p.loop=!0,x.type=a,x.frequency.value=i,x.Q.value=s,_.gain.setValueAtTime(0,m),_.gain.linearRampToValueAtTime(f,m+.08),we(p,x),we(x,_),we(_,e),p.start(m);let w=null;if(l>0){w=t.createOscillator();let h=t.createGain();w.type="triangle",w.frequency.value=l,h.gain.value=.5,we(w,h),we(h,_),w.start(m)}let g=null;if(c>0){g=t.createOscillator();let h=t.createGain();g.frequency.value=c,h.gain.value=u,we(g,h),h.connect(x.frequency),g.start(m)}let v=!1;return{stop(h=.1){if(v)return;v=!0;let d=t.currentTime;_.gain.cancelScheduledValues(d),_.gain.setTargetAtTime(0,d,Math.max(.005,h/4)),p.stop(d+h+.05),w&&w.stop(d+h+.05),g&&g.stop(d+h+.05)}}}var ox={c:0,d:2,e:4,f:5,g:7,a:9,b:11};function Vd(t){if(typeof t=="number")return t;let e=/^([A-Ga-g])([#b]?)(-?\d)$/.exec(String(t).trim());if(!e)throw new Error(`note "${t}" is not a note (C4, F#3, Bb2 or a MIDI number)`);let n=ox[e[1].toLowerCase()]+(e[2]==="#"?1:e[2]==="b"?-1:0);return(Number(e[3])+1)*12+n}var Yd=t=>440*Math.pow(2,(Vd(t)-69)/12);function Gr(t,e,n,r,a,i){let s=t.createGain();return s.gain.setValueAtTime(0,e),s.gain.linearRampToValueAtTime(r,e+n),a>n&&s.gain.setValueAtTime(r,e+a),s.gain.setTargetAtTime(0,Math.max(e+n,e+a),i/4),s}function ga(t,e,n,r,a,i,s=0){let o=t.createOscillator();return o.type=n,o.frequency.setValueAtTime(Math.max(1,r),a),s&&o.detune.setValueAtTime(s,a),we(o,e),o.start(a),o.stop(i),o}var zc={pluck:{len:.3,play(t,e,n,r,a,i){let o=n+a+.18,l=t.createBiquadFilter();l.type="lowpass",l.Q.value=2,l.frequency.setValueAtTime(Math.min(16e3,r*8),n),l.frequency.exponentialRampToValueAtTime(Math.max(80,r*1.5),n+a+.18);let c=Gr(t,n,.004,.16*i,.02,a+.18);return we(l,c),we(c,e),ga(t,l,"sawtooth",r,n,o+.05),ga(t,l,"triangle",r*2,n,o+.05),a+.18}},bass:{len:.28,play(t,e,n,r,a,i){let o=n+a+.08,l=t.createBiquadFilter();l.type="lowpass",l.Q.value=4,l.frequency.setValueAtTime(Math.min(4e3,r*6),n),l.frequency.exponentialRampToValueAtTime(Math.max(60,r*2),n+Math.min(.2,a));let c=Gr(t,n,.006,.22*i,a,.08);return we(l,c),we(c,e),ga(t,l,"sawtooth",r,n,o+.05),ga(t,c,"sine",r/2,n,o+.05),a+.08}},lead:{len:.25,play(t,e,n,r,a,i){let o=n+a+.06,l=Gr(t,n,.01,.09*i,a,.06);we(l,e);let c=ga(t,l,"square",r,n,o+.05),u=t.createOscillator(),f=t.createGain();return u.frequency.value=5.5,f.gain.setValueAtTime(0,n),f.gain.linearRampToValueAtTime(r*.012,n+Math.min(.3,a)),we(u,f),f.connect(c.frequency),u.start(n),u.stop(o+.05),a+.06}},pad:{len:1.2,play(t,e,n,r,a,i){let o=n+a+.6,l=t.createBiquadFilter();l.type="lowpass",l.Q.value=.7,l.frequency.value=Math.min(6e3,r*3);let c=Gr(t,n,Math.min(.35,a*.4),.07*i,a,.6);return we(l,c),we(c,e),ga(t,l,"sawtooth",r,n,o+.05,-7),ga(t,l,"sawtooth",r,n,o+.05,7),a+.6}},bell:{len:.1,play(t,e,n,r,a,i){let s=1.4+a,o=n+s,l=Gr(t,n,.002,.14*i,.002,s);we(l,e);let c=Gr(t,n,.002,.06*i,.002,s*.4);return we(c,e),ga(t,l,"sine",r,n,o+.05),ga(t,c,"sine",r*2.76,n,o+.05),s}},organ:{len:.4,play(t,e,n,r,a,i){let o=n+a+.05,l=Gr(t,n,.01,.08*i,a,.05);return we(l,e),ga(t,l,"sine",r,n,o+.05),ga(t,l,"sine",r*2,n,o+.05),ga(t,l,"triangle",r/2,n,o+.05),a+.05}},bowed:{len:.6,play(t,e,n,r,a,i){let o=n+a+.16,l=t.createBiquadFilter();l.type="lowpass",l.Q.value=1.2,l.frequency.value=Math.min(9e3,r*5);let c=t.createBiquadFilter();c.type="peaking",c.frequency.value=900,c.Q.value=1.4,c.gain.value=5;let u=Gr(t,n,Math.min(.09,a*.3),.1*i,a,.16);we(l,c),we(c,u),we(u,e);let f=ga(t,l,"sawtooth",r,n,o+.05),m=ga(t,l,"sawtooth",r,n,o+.05,4),p=t.createOscillator(),x=t.createGain();return p.frequency.value=5.2,x.gain.setValueAtTime(0,n),x.gain.setValueAtTime(0,n+Math.min(.15,a*.5)),x.gain.linearRampToValueAtTime(r*.009,n+Math.min(.4,a)),we(p,x),x.connect(f.frequency),x.connect(m.frequency),p.start(n),p.stop(o+.05),Un(t,u,"bandpass",n,r*3,r*3,1.5,a+.16*.5,.05,Math.min(.08,a*.3)),a+.16}},kick:{len:.25,play(t,e,n,r,a,i){let s=r>0?r:140;return on(t,e,"sine",n,s,s*.32,a,.75*i,.002),Un(t,e,"lowpass",n,2400,300,.7,.03,.2*i,.001),a}},snare:{len:.16,play(t,e,n,r,a,i){return Un(t,e,"bandpass",n,2600,1400,.8,a,.45*i,.001,.4),on(t,e,"triangle",n,r>0?r:200,(r>0?r:200)*.7,a*.6,.25*i,.001),a}},clap:{len:.14,play(t,e,n,r,a,i){let s=r>0?r:1500;for(let o=0;o<3;o++)Un(t,e,"bandpass",n+o*.011,s,s,1.1,.02,.38*i,.001,.13*o);return Un(t,e,"bandpass",n+.03,s,s*.7,.9,a,.2*i,.002,.5),a+.03}},hat:{len:.05,play(t,e,n,r,a,i){return Un(t,e,"highpass",n,r>0?r:7e3,r>0?r:7e3,.9,a,.22*i,.001,.7),a}}},ix=Object.freeze(Object.keys(zc));function Kd(t,e,n,r,a={}){let i=zc[n]??zc.pluck,s=Math.max(t.currentTime,a.when??t.currentTime);return i.play(t,e,s,r,Math.max(.01,a.len??i.len),a.gain??1)}var ul=Math.PI/2,sx=1.5;function qo(t,e,n,r,a){if(t.setValueAtTime(r,e),n<=0){t.setValueAtTime(a,e);return}let i=a>r;for(let s=1;s<=8;s++){let o=s/8,l=i?Math.sin(o*ul):1-Math.cos(o*ul);t.linearRampToValueAtTime(r+(a-r)*l,e+n*o)}}function Fc(t,e){let n=e,r=e,a=0,i=0;t.value=e;let s={valueAt(o){if(i<=0||o>=a+i)return r;if(o<=a)return n;let l=(o-a)/i,c=r>n?Math.sin(l*ul):1-Math.cos(l*ul);return n+(r-n)*c},fade(o,l,c){let u=s.valueAt(l);t.cancelScheduledValues(l),qo(t,l,c,u,o),n=u,r=o,a=l,i=c},get target(){return r}};return s}function Rc(t,e,n){let r=e&&n.loopEnd&&n.loopEnd>.1&&n.loopEnd<t?n.loopEnd:t,a=e&&n.loopStart&&n.loopStart>0&&n.loopStart<r-.2?n.loopStart:0,i=e?Math.max(0,Math.min(n.xfade||0,(r-a)/3)):0;return{S:a,E:r,X:i}}function hl(t,e,n,r){let a=t.createGain();we(a,n);let i=Fc(a.gain,0),s=r.rate&&r.rate>0?r.rate:1,o=!!r.loop,l=e.duration,c=r.duration&&r.duration>.05&&r.duration<l?r.duration:l,{S:u,E:f,X:m}=Rc(c,o,r),p=(f-m)/s,x=(f-m-u)/s,_=m/s,w=[],g=0,v=!1,h=!1,d=0;function M(T,I,b,G){let j=t.createBufferSource(),X=t.createGain();j.buffer=e,j.playbackRate.value=s,we(j,X),we(X,a);let C=1/0;o&&m>0?(I?qo(X.gain,T,_,0,1):X.gain.setValueAtTime(1,T),qo(X.gain,T+G,_,1,0),C=T+G+_+.03,j.start(T,b),j.stop(C)):o?(j.loop=!0,j.loopStart=u,j.loopEnd=f,j.start(T,0)):(j.start(T,0),C=T+l/s+.03),w.push({src:j,g:X,end:C})}return{out:a,fader:i,loop:o,period:x,xfade:_,length:c,stream:!1,get stopped(){return h},done(T){return h?w.length===0||T>w[w.length-1].end:!o&&v&&T>w[0].end},start(T,I,b){v||(v=!0,d=T,i.fade(I,T,b),M(T,!1,0,p),g=T+p)},tick(T){if(!(!v||h)){if(o&&m>0)for(g<T&&(g=T+.02);g-T<sx;)M(g,!0,u,x),g+=x;for(;w.length>1&&w[0].end<T;)w.shift().g.disconnect()}},stop(T,I){if(h)return;h=!0,i.fade(0,T,I);let b=T+I+.05;for(let G of w){try{G.src.stop(b)}catch{}G.end=Math.min(G.end,b)}},dispose(){for(let T of w)T.g.disconnect();w.length=0,a.disconnect()},position(T){if(!v)return 0;let I=T-d;return I<p||x<=0?I*s:u+(I-p)%x*s},pause(){},resume(){}}}var dl=new WeakMap,Ic=new WeakMap;function lx(t){let e=dl.get(t),n=e&&e.pop();if(!n){let r=new Audio;r.preload="auto";let a=t.createMediaElementSource(r),i=t.createGain();we(a,i),n={el:r,src:a,g:i,until:0,resume:!1},Ic.set(t,(Ic.get(t)||0)+1)}return n.until=0,n.resume=!1,n.g.gain.cancelScheduledValues(t.currentTime),n.g.gain.value=0,n}function cx(t,e){e.el.pause(),e.el.removeAttribute("src");try{e.el.load()}catch{}e.g.disconnect();let n=dl.get(t);n||(n=[],dl.set(t,n)),n.push(e)}function Zd(t){let e=dl.get(t);return{made:Ic.get(t)||0,idle:e?e.length:0}}function Oc(t,e,n,r){let a=t.createGain();we(a,n);let i=Fc(a.gain,0),s=!!r.loop,o=[],l=0,c=!1,u=!1,f=1/0,m=!1,p=!1,x=!1,_=!1,w=!1,g=null;function v(){let X=lx(t);return X.el.src=e,we(X.g,a),o.push(X),X}function h(X,C){try{Math.abs(X.el.currentTime-C)>.01&&(X.el.currentTime=C)}catch{}let Q=X.el.play();Q&&typeof Q.catch=="function"&&Q.catch(O=>{O&&O.name==="NotAllowedError"&&!x&&!w&&(w=!0,r.onBlocked&&r.onBlocked())})}let d=v(),M=()=>{},y=new Promise(X=>{let C=!1,Q=H=>{C||(C=!0,clearTimeout(q),d.el.removeEventListener("canplay",O),d.el.removeEventListener("error",S),_=!H,X(H))};M=Q;let O=()=>Q(!0),S=()=>Q(!1);d.el.addEventListener("canplay",O),d.el.addEventListener("error",S);let q=setTimeout(()=>Q(!d.el.error),r.timeout||6e3);d.el.readyState>=3&&Q(!0)}),T=()=>r.duration&&r.duration>.05?r.duration:Number.isFinite(d.el.duration)?d.el.duration:0,I=null,b=()=>{if(I)return I;let X=T(),C=Rc(X,s,r);return s&&C.X<.05&&(C.X=Math.min(.05,C.E/3)),X>0&&(I=C),C};function G(X){if(p=!1,u||m||x)return;let{S:C,X:Q}=b(),O=o[l],S=o[1-l]||v();S.until=0,h(S,C),S.g.gain.cancelScheduledValues(X),O.g.gain.cancelScheduledValues(X),qo(S.g.gain,X,Q,0,1),qo(O.g.gain,X,Q,1,0),O.until=X+Q+.15,l=o.indexOf(S),j.loops++}let j={out:a,fader:i,loop:s,stream:!0,ready:y,get failed(){return _},loops:0,get stopped(){return u},get elements(){return o.length},done(X){return u?X>f:!s&&c&&d.el.ended},start(X,C,Q){if(!(c||x)&&(c=!0,i.fade(C,X,Q),d.g.gain.setValueAtTime(1,t.currentTime),h(d,0),s)){let O=v(),{S}=b();if(S>0)try{O.el.currentTime=S}catch{}}},tick(X){if(!c||u||m||x)return;let C=b();for(let S=0;S<o.length;S++){let q=o[S];if(q.until&&X>q.until){q.until=0,q.el.pause();try{q.el.currentTime=C.S}catch{}}}if(!s||p||C.E<=0)return;let Q=o[l],O=C.E-C.X-Q.el.currentTime;Q.el.ended||O<=.02?G(X):O<.3&&(p=!0,g=setTimeout(()=>{g=null,G(t.currentTime)},O*1e3))},stop(X,C){u||(u=!0,g&&(clearTimeout(g),g=null),i.fade(0,X,C),f=X+C+.1)},dispose(){if(!x){x=!0,u=!0,g&&(clearTimeout(g),g=null),M(!1);for(let X of o)cx(t,X);o.length=0,a.disconnect()}},position(){return c&&o[l]?o[l].el.currentTime:0},pause(){if(!(m||x)){m=!0,g&&(clearTimeout(g),g=null,p=!1);for(let X of o)X.resume=!X.el.paused,X.resume&&X.el.pause()}},resume(){if(!(!m||x)){m=!1;for(let X of o){if(!X.resume)continue;X.resume=!1;let C=X.el.play();C&&typeof C.catch=="function"&&C.catch(()=>{})}}}};return j}var fx=new Set(["play","stinger","duck","stopv","note"]);async function ml(t,e){let n=globalThis.OfflineAudioContext;if(typeof n!="function")throw new Error("renderAudioTrace: no OfflineAudioContext (browser only)");let r=e.sampleRate??44100,a=e.from??0,i=Math.max(.05,e.seconds),s=Math.ceil(i*r),o=new n(e.channels??2,s,r),l=yl({context:o,manifest:e.manifestUrl?void 0:e.manifest??{},manifestUrl:e.manifestUrl||void 0,storageKey:null,seed:e.seed,pauseWhenHidden:!1});if(e.volumes)for(let[h,d]of Object.entries(e.volumes))l.setVolume(h,d);await l.unlock(),await l.preloadAsync();let c=128/r,u=new Map;for(let h of t){let d=h.t-a;if(d<0){if(fx.has(h.op)&&d<-.25)continue;d=0}if(d>=i)continue;let M=Math.floor(d/c+1e-6),y=u.get(M);y||(y=[],u.set(M,y)),y.push(h)}let f=Math.max(c,e.tickEvery??.1);for(let h=f;h<i;h+=f){let d=Math.floor(h/c+1e-6);u.has(d)||u.set(d,[])}let m=new Map,p=new Map,x=h=>{let d=h.id;switch(h.op){case"play":{let M=l.play(d,h.o);M&&h.h!==void 0&&p.set(h.h,M);break}case"stopv":l.stop(p.get(h.h)??0,h.a);break;case"loop":m.set(h.h,l.loop(d,h.o));break;case"hstop":m.get(h.h)?.stop(h.a);break;case"hgain":m.get(h.h)?.setGain(h.a,h.b);break;case"hpos":m.get(h.h)?.setPosition(h.a,h.b);break;case"music":d===null?l.stopMusic(h.a):l.playMusic(d,{fade:h.a});break;case"amb":l.playAmbience(d,{fade:h.a});break;case"scene":l.setScene(d,{fade:h.a});break;case"stinger":l.stinger(d,h.o);break;case"note":l.note(d,h.a,h.o);break;case"duck":l.duck(h.a,h.b,h.c,h.d);break;case"lowpass":l.setLowpass(h.a,h.b);break;case"volume":l.setVolume(d,h.a);break;case"muted":l.setMuted(h.a);break;case"listener":l.setListener(h.a,h.b);break;default:break}},_=async()=>{for(let h=0;h<200&&l.stats().queued>0;h++)await new Promise(d=>setTimeout(d,10))},w=[...u.keys()].sort((h,d)=>h-d),g=u.get(0);if(g){for(let h of g)x(h);l.update(),await _()}for(let h of w){if(h===0)continue;let d=u.get(h);o.suspend(h*c).then(async()=>{for(let M of d)x(M);l.update(),await _(),o.resume()})}let v=await o.startRendering();return l.dispose(),v}async function Nc(t,e){let n=e.sampleRate??44100,r=e.from??0,a=Math.max(.05,e.seconds),i=Math.max(0,e.pre??2),s=t.loop>0?a/t.loop:0,o=s>0&&Math.abs(s-Math.round(s))<1e-6,l=o?Math.min(e.xfade??.5,a/4):0,c=r-i,u=r+a+l,f=t.events(c,u,c),m=await ml(f,{from:0,seconds:u-c,sampleRate:n,manifest:e.manifest,manifestUrl:e.manifestUrl,volumes:e.volumes,seed:e.seed}),p=Math.round(i*n),x=Math.round(a*n),_=Math.round(l*n),w=[];for(let v=0;v<m.numberOfChannels;v++){let h=m.getChannelData(v),d=new Float32Array(x);d.set(h.subarray(p,p+x));for(let M=0;M<_;M++){let y=M/_;d[M]=h[p+M]*y+h[p+x+M]*(1-y)}w.push(d)}return{buffer:{sampleRate:n,numberOfChannels:w.length,length:x,getChannelData:v=>w[v]},seamless:o,xfade:l,events:f.length}}function pl(t){let e=t.numberOfChannels,n=t.length,r=t.sampleRate,a=44+n*e*2,i=new Uint8Array(a),s=new DataView(i.buffer),o=(u,f)=>{for(let m=0;m<f.length;m++)i[u+m]=f.charCodeAt(m)};o(0,"RIFF"),s.setUint32(4,a-8,!0),o(8,"WAVE"),o(12,"fmt "),s.setUint32(16,16,!0),s.setUint16(20,1,!0),s.setUint16(22,e,!0),s.setUint32(24,r,!0),s.setUint32(28,r*e*2,!0),s.setUint16(32,e*2,!0),s.setUint16(34,16,!0),o(36,"data"),s.setUint32(40,n*e*2,!0);let l=[];for(let u=0;u<e;u++)l.push(t.getChannelData(u));let c=44;for(let u=0;u<n;u++)for(let f=0;f<e;f++){let m=Math.max(-1,Math.min(1,l[f][u]));s.setInt16(c,m<0?Math.round(m*32768):Math.round(m*32767),!0),c+=2}return i}function xl(t){let e=0,n=0,r=0;for(let a=0;a<t.numberOfChannels;a++){let i=t.getChannelData(a);for(let s=0;s<i.length;s++){let o=Math.abs(i[s]);o>e&&(e=o),n+=o*o,r++}}return{peakDb:e>0?20*Math.log10(e):-1/0,rmsDb:n>0?10*Math.log10(n/r):-1/0}}var ZS=1/60;var Dc=Object.freeze(["master","music","ambience","sfx","ui"]),ux=Object.freeze({master:1,music:.8,ambience:.8,sfx:1,ui:.9}),Ml=24,hx=6,wl=8,dx=12,mx=.5,px=340,Cc=150,Qd=780,Yi=Object.freeze({off:2e4,pause:900,underwater:520}),xx=Object.freeze({music:2,ambience:2}),yx=16,Jd=.15,Mx=8,t1=2,wx=Object.freeze(["jump","land","land_*","step*","hit","hit_*","hurt","pickup","ui_*"]),gx=()=>({music:{},ambience:{},sfx:{},scenes:{}}),e1=Object.freeze({id:"",playing:!1,pending:!1,stop(){},setPosition(){},setGain(){}}),n1=32,bx=Object.freeze(["x","y","gain","pitch","pan","delay","bus","fadeIn","fade","duck","len"]);function yl(t={}){let e=typeof window<"u"?window:null,n=!!t.context,r=e?e.AudioContext||e.webkitAudioContext:void 0,a=e&&e.location?e.location.search:"",i=!n&&/[?&]mute=1(&|$)/.test(a)||t.muted===!0,s=(n||!!r)&&!i,o=s&&!n&&t.stream!==!1&&!/[?&]audiostream=0(&|$)/.test(a)&&!!e&&typeof e.Audio=="function"&&!!r&&typeof r.prototype.createMediaElementSource=="function",l=t.storageKey===void 0?"pixelcore.audio":t.storageKey,c=new Map,u=new Int16Array(wl+1);for(let[E,D]of Object.entries(t.voiceBudgets??{})){if(c.size>=wl)break;c.set(E,c.size+1),u[c.size]=Math.max(1,D|0)}let f=new Int16Array(wl+1),m=new Array(wl+1).fill(null),p=Ra(t.seed===void 0?658704:t.seed),x=(t.sfxCapMB===void 0?yx:t.sfxCapMB)*1048576,_=Object.assign({},ux),w=!1;try{if(l&&e&&e.localStorage){let E=JSON.parse(e.localStorage.getItem(l)||"null");if(E&&typeof E=="object"){for(let D of Dc)typeof E[D]=="number"&&(_[D]=Math.min(1,Math.max(0,E[D])));w=!!E.muted}}}catch{}let g=t.manifest?r1(t.manifest).manifest:gx(),v="",h=!!t.manifest,d=null,M,y={},T=null,I=null,b=1,G=null,j=!1,X=null,C=0,Q=0,O=0,S=t.trace===!0||/[?&]audiotrace=1(&|$)/.test(a),q=0,H=0,k=[],A=()=>d?d.currentTime:0;function z(E,D,dt,gt,vt,Rt,ie,ce){let he={t:A(),op:E,id:D};if(dt){let nn={};for(let ln of bx)dt[ln]!==void 0&&(nn[ln]=dt[ln]);he.o=nn}gt!==void 0&&(he.h=gt),vt!==void 0&&(he.a=vt),Rt!==void 0&&(he.b=Rt),ie!==void 0&&(he.c=ie),ce!==void 0&&(he.d=ce),k.push(he)}function P(E,D){return{id:D,playing:!1,pending:!1,stop(dt=.12){S&&!q&&z("hstop",null,null,E,dt)},setPosition(dt,gt){S&&!q&&z("hpos",null,null,E,dt,gt)},setGain(dt,gt=.05){S&&!q&&z("hgain",null,null,E,dt,gt)}}}let Y=new Map,Z=[],W=0,at=0,L=0,R=1,$=5,K=null,ft=0,bt=0,Nt=0,Dt=0,Ut=[],Lt=[],lt=[];function Ct(E){return/^([a-z]+:)?\/\//i.test(E)||E.startsWith("/")||E.startsWith("data:")||E.startsWith("mem:")?E:v+E}function ht(E,D){let dt=Y.get(E);return dt||(dt={url:E,kind:D,data:null,buffer:null,fetching:null,decoding:null,failed:!1,used:0,pins:0,bytes:0,core:!1,set:0,hz:0},Y.set(E,dt)),dt}function Pt(E){if(E.data)return Promise.resolve(E.data);if(E.failed||typeof fetch!="function")return Promise.resolve(null);if(!E.fetching){let D=typeof performance<"u"?performance.now():0;E.fetching=fetch(E.url).then(dt=>dt.ok?dt.arrayBuffer():null).then(dt=>(E.fetching=null,!dt||dt.byteLength===0?(E.failed=!0,null):(D&&($+=(performance.now()-D-$)*.25),E.data=dt,dt)),()=>(E.fetching=null,E.failed=!0,null))}return E.fetching}function Ot(E=0){if(n)return d;if(M===void 0){M=null;try{let D=e?e.OfflineAudioContext||e.webkitOfflineAudioContext:void 0;D&&s&&(M=new D(1,1,44100))}catch{M=null}}if(E>0&&E!==44100&&M){let D=V.get(E);if(D===void 0){D=null;try{D=new M.constructor(1,1,E)}catch{D=null}V.set(E,D)}if(D)return D}return M||d}let V=new Map;function ct(E){if(E.used=++O,E.buffer)return Promise.resolve(E.buffer);let D=Ot(E.hz);return E.failed||!D?Promise.resolve(null):(E.decoding||(E.decoding=Pt(E).then(dt=>dt?D.decodeAudioData(dt.slice(0)).then(gt=>gt,()=>(E.failed=!0,null)):null).then(dt=>(E.decoding=null,dt&&(E.buffer=dt,E.kind==="sfx"?(E.bytes=dt.length*dt.numberOfChannels*4,at+=E.bytes,Mt(E)):rt(E.kind)),dt))),E.decoding)}function rt(E){if(E==="sfx")return;let D=xx[E];for(;;){let dt=0,gt=null;for(let vt of Y.values())vt.kind!==E||!vt.buffer||(dt++,vt.pins===0&&(!gt||vt.used<gt.used)&&(gt=vt));if(dt<=D||!gt)return;gt.buffer=null}}function Mt(E){for(;at>x;){let D=null,dt=!0;for(let gt of Y.values()){if(gt.kind!=="sfx"||!gt.buffer||gt.bytes===0||gt.pins>0||gt.core||gt===E)continue;let vt=gt.set===R;(!D||dt&&!vt||vt===dt&&gt.used<D.used)&&(D=gt,dt=vt)}if(!D)return;D.buffer=null,at-=D.bytes,D.bytes=0,L++}}function F(){for(;W<3&&Z.length;){let E=Z.shift(),D=Y.get(E.url);if(!D||D.buffer||D.failed)continue;W++,(E.decode&&D.kind==="sfx"&&Ot()?ct(D):Pt(D)).then(()=>{W--,F()})}}function et(E,D,dt=!0){let gt=ht(E,D);if(gt.buffer||gt.failed||gt.data&&(D!=="sfx"||!dt))return;let vt=Z.find(Rt=>Rt.url===E);vt?vt.decode=vt.decode||dt:Z.push({url:E,decode:dt}),F()}let ot=[],tt=[],nt=new Map,ut=0,pt=new Float64Array(n1),_t=0,Gt=0;function st(E,D,dt,gt){for(let vt=0;vt<dt;vt++){let Rt=E.createGain(),ie=typeof E.createStereoPanner=="function"?E.createStereoPanner():null;ie?(we(Rt,ie),we(ie,D)):we(Rt,D),gt.push({gain:Rt,pan:ie,src:null,id:"",start:0,end:0,gen:0,wait:-1,cat:0})}}function Xt(){let E=d,D=E.createDynamicsCompressor();D.threshold.value=-6,D.knee.value=6,D.ratio.value=12,D.attack.value=.003,D.release.value=.15,we(D,E.destination);for(let dt of Dc)y[dt]=E.createGain();we(y.master,D),G=E.createBiquadFilter(),G.type="lowpass",G.frequency.value=Yi.off,G.Q.value=.7,we(G,y.master),we(y.music,G),we(y.ambience,G),we(y.sfx,y.master),we(y.ui,y.master),T=E.createGain(),we(T,y.music),I=E.createGain(),we(I,y.ambience),st(E,y.sfx,Ml,ot),st(E,y.ui,hx,tt),N(0)}function N(E){if(!d)return;let D=d.currentTime;for(let dt of Dc){let gt=dt==="master"&&w?0:_[dt];E<=0?y[dt].gain.value=gt:y[dt].gain.setTargetAtTime(gt,D,E)}}function B(){try{l&&e&&e.localStorage&&e.localStorage.setItem(l,JSON.stringify(Object.assign({muted:w},_)))}catch{}}function yt(){return d||!s||(d=t.context||new r({latencyHint:"interactive"}),Xt()),d}let jt=()=>!!d&&(n||d.state==="running");function Tt(E){let D=null,dt=[],gt=null,vt=null,Rt=1.5,ie=0,ce=null,he=ee=>g[E][ee],nn=()=>E==="music"?T:I,ln=ee=>({loop:ee.loop!==!1,xfade:ee.loopXfade||0,duration:ee.duration,loopStart:ee.loopStart,loopEnd:ee.loopEnd,onBlocked:wn});function wn(){o=!1,gt&&(gt.looper.dispose(),gt=null),D&&D.looper.stream&&(D.looper.dispose(),D=null),ce=null,Ye()}let Er=(ee,Ce)=>{let Qe=Y.get(Ct(Ce.file));return o&&!!d&&!(Qe&&Qe.buffer)&&ee!==""};function Ye(){if(!jt()||!h)return;let ee=d;if(D&&D.id===vt)return;if(!vt){ha(ee.currentTime,Rt);return}let Ce=vt,Qe=he(Ce);if(!Qe){ha(ee.currentTime,Rt);return}if(ce===Ce)return;ce=Ce;let Na=++ie,ra=Qe.gain===void 0?1:Qe.gain;if(Er(Ce,Qe)){let Ke;gt&&gt.id===Ce?(Ke=gt.looper,gt=null):Ke=Oc(ee,Ct(Qe.file),nn(),ln(Qe)),Ke.ready.then(En=>{if(ce===Ce&&(ce=null),Na!==ie||vt!==Ce||!d){Ke.dispose();return}let Yn=d.currentTime,za=!!D;if(ha(Yn,Rt),!En){Ke.dispose();return}Ke.start(Yn+.02,ra,za?Rt:Math.min(Rt,.8)),D={id:Ce,looper:Ke,entry:null}});return}let pn=ht(Ct(Qe.file),E);pn.pins++,ct(pn).then(Ke=>{if(pn.pins--,ce===Ce&&(ce=null),Na!==ie||vt!==Ce||!d)return;let En=d.currentTime,Yn=!!D;if(ha(En,Rt),!Ke)return;let za=hl(d,Ke,nn(),ln(Qe));pn.pins++,za.start(En+.02,ra,Yn?Rt:Math.min(Rt,.8)),D={id:Ce,looper:za,entry:pn}})}function ha(ee,Ce){D&&(D.looper.stop(ee,Ce),dt.push(D),D=null)}return{get id(){return D?D.id:null},get want(){return vt},get streamed(){return!!D&&D.looper.stream},get elements(){let ee=gt?gt.looper.elements:0;D&&D.looper.stream&&(ee+=D.looper.elements);for(let Ce of dt)Ce.looper.stream&&(ee+=Ce.looper.elements);return ee},get loops(){return D&&D.looper.stream?D.looper.loops:0},set(ee,Ce){vt=ee,Rt=Ce,Ye()},apply:Ye,warm(ee){if(!ee||!jt()||D&&D.id===ee||ce===ee||gt&&gt.id===ee)return;let Ce=he(ee);!Ce||!Er(ee,Ce)||(gt&&gt.looper.dispose(),gt={id:ee,looper:Oc(d,Ct(Ce.file),nn(),ln(Ce))})},tick(ee){D&&D.looper.tick(ee);for(let Ce=dt.length-1;Ce>=0;Ce--){let Qe=dt[Ce];Qe.looper.done(ee)&&(Qe.looper.dispose(),Qe.entry&&Qe.entry.pins--,dt.splice(Ce,1),rt(E))}},position(ee){return D?D.looper.position(ee):0},hold(ee){D&&(ee?D.looper.pause():D.looper.resume());for(let Ce of dt)ee?Ce.looper.pause():Ce.looper.resume()},dispose(){D&&D.looper.dispose();for(let ee of dt)ee.looper.dispose();gt&&gt.looper.dispose(),D=null,gt=null,dt.length=0}}}let kt=Tt("music"),Et=Tt("ambience"),It=null,qt=2;function Ft(E){let D=nt.get(E);return D||(D={last:-1,variant:-1,urls:null,tokens:1e3,tAt:0,loud:0,loudAt:-1,calls:0,starts:0,limited:0},nt.set(E,D)),D}function xt(E){let D=Ft(E);if(D.urls)return D.urls;let dt=g.sfx[E];if(!dt||!dt.files||!dt.files.length)return null;if(D.urls=dt.files.map(Ct),dt.hz)for(let gt of D.urls)ht(gt,"sfx").hz=dt.hz;return D.urls}function $t(E){if(g.sfx[E]||!g.aliases)return E;let D=g.aliases[E];return D===void 0?E:D}let Wt=null;function Yt(E){if(!Wt){Wt=new Map;let dt=g.sets;if(dt)for(let gt of Object.keys(dt)){if(gt==="core"||gt==="common")continue;let vt=St(dt[gt]);for(let Rt of vt)Wt.has(Rt)||Wt.set(Rt,vt)}}let D=Wt.get(E);if(!(!D||t.preloadSfx===!1))for(let dt=0;dt<D.length;dt++)ye(D[dt],!0,!0)}function St(E){let D=[];if(!E)return D;let dt=Object.keys(g.sfx);for(let gt of E)if(gt.startsWith("set:")){let vt=g.sets&&g.sets[gt.slice(4)];if(vt&&gt!=="set:core"&&gt!=="set:common")for(let Rt of St(vt.filter(ie=>!ie.startsWith("set:"))))D.includes(Rt)||D.push(Rt)}else if(gt.startsWith("category:")){let vt=gt.slice(9);for(let Rt of dt)g.sfx[Rt].category===vt&&!D.includes(Rt)&&D.push(Rt)}else if(gt.endsWith("*")){let vt=gt.slice(0,-1);for(let Rt of dt)Rt.startsWith(vt)&&!D.includes(Rt)&&D.push(Rt)}else g.sfx[gt]&&!D.includes(gt)&&D.push(gt);return D}function Jt(){if(!(!s||t.preloadSfx===!1||!h))for(let E of St(g.sets&&g.sets.core||wx)){let D=xt(E);if(D)for(let dt of D)ht(dt,"sfx").core=!0,et(dt,"sfx")}}function le(E,D){let dt=M?44100:d?d.sampleRate:44100,gt=0;for(let vt of Y.values())(vt.core||vt.pins>0)&&(gt+=vt.bytes);for(let vt of E){let Rt=xt(vt),ie=g.sfx[vt];if(Rt){if(Bt(ie)){D&&ye(vt,!0,!1);continue}for(let ce=0;ce<Rt.length;ce++){let he=ht(Rt[ce],"sfx");D&&(he.set=R),!he.core&&(gt+=he.bytes||(ie.durations&&ie.durations[ce]?ie.durations[ce]:1)*(ie.hz||dt)*4,et(Rt[ce],"sfx",D&&gt<=x))}}}}function ue(E){let D=g.scenes[E];return St(g.sets&&g.sets.common).concat(St(D&&D.sfx)).filter((dt,gt,vt)=>vt.indexOf(dt)===gt)}function fe(E){if(!s||t.preloadSfx===!1||!h)return;R++,le(ue(E),!0);let D=g.sets;if(D)for(let dt of Object.keys(D))dt!=="core"&&dt!=="common"&&le(St(D[dt]),!1);Mt(null)}function De(E,D){let dt=E-C,gt=D-Q;_e=dt/px,_e<-1?_e=-1:_e>1&&(_e=1);let vt=Math.sqrt(dt*dt+gt*gt);if(vt<=Cc)xe=1;else if(vt>=Qd)xe=0;else{let Rt=1-(vt-Cc)/(Qd-Cc);xe=Rt*Rt}}let _e=0,xe=1;function Re(E,D,dt,gt,vt){let Rt=null,ie=null,ce=null,he=null,nn=0;f.fill(0),m.fill(null);for(let ln=0;ln<E.length;ln++){let wn=E[ln];if(wn.end<=gt){Rt||(Rt=wn);continue}(!ce||wn.start<ce.start)&&(ce=wn),wn.id===D&&(nn++,(!ie||wn.start<ie.start)&&(ie=wn)),wn.cat>0&&wn.id!==""&&(f[wn.cat]++,(!m[wn.cat]||wn.start<m[wn.cat].start)&&(m[wn.cat]=wn),(!he||wn.start<he.start)&&(he=wn))}if(nn>=dt&&ie&&(ie.cat>0&&(f[ie.cat]--,m[ie.cat]===ie&&(m[ie.cat]=null)),ie===he&&(he=null),ze(ie,gt)),vt>0&&f[vt]>=u[vt]&&m[vt]){let ln=m[vt];ln===he&&(he=null),ze(ln,gt)}if(!Rt&&ce){let ln=he||ce;if(ze(ln,gt),ln.src)try{ln.src.stop(gt)}catch{}Rt=ln}return Rt}function ze(E,D){if(E.gain.gain.cancelScheduledValues(D),E.gain.gain.setTargetAtTime(0,D,.006),E.src)try{E.src.stop(D+.04)}catch{}E.end=D+.04,E.wait=-1,E.id=""}function Qt(E,D,dt,gt){let Rt=d.createBufferSource();Rt.buffer=D,Rt.playbackRate.value=gt,we(Rt,E.gain),Rt.start(dt),E.src=Rt,E.end=dt+D.duration/gt+.02}let Ie=(E,D)=>{E.length<40&&!E.includes(D)&&E.push(D)},it=new Map,Bt=E=>!!E&&E.stream===!0&&o&&!!d;function Zt(E,D){let dt=it.get(E);if(!dt){let gt=d,vt=new Audio;vt.preload="auto",vt.preservesPitch=!1,vt.src=Ct(D.files[0]);let Rt=gt.createMediaElementSource(vt),ie=gt.createGain(),ce=typeof gt.createStereoPanner=="function"?gt.createStereoPanner():null;we(Rt,ie),ce?(we(ie,ce),we(ce,y.sfx)):we(ie,y.sfx),dt={el:vt,src:Rt,g:ie,pan:ce},it.set(E,dt)}return dt}function ne(E,D,dt,gt,vt,Rt){let ie=Zt(E,D);ie.g.gain.cancelScheduledValues(Rt),ie.g.gain.setValueAtTime(dt,Rt),ie.pan&&ie.pan.pan.setValueAtTime(gt,Rt);try{ie.el.currentTime=0}catch{}ie.el.playbackRate=vt;let ce=ie.el.play();ce&&typeof ce.catch=="function"&&ce.catch(he=>{if(!he||he.name==="AbortError")return;D.stream=!1,ae++;let nn=nt.get(E);nn&&(nn.last=-1,nn.tokens+=1),gl.gain=dt/(D.gain!==void 0?D.gain:1),gl.pan=gt,gl.pitch=vt,pe(E,gl)})}let ae=0;function ye(E,D,dt){let gt=g.sfx[E];if(Bt(gt)){D&&jt()&&Zt(E,gt);return}let vt=xt(E);if(vt)for(let Rt=0;Rt<vt.length;Rt++)dt&&(ht(vt[Rt],"sfx").set=R),et(vt[Rt],"sfx",D)}function pe(E,D){let dt=++H;S&&!q&&z("play",E,D,dt);let gt=te(E,D);return gt&&S&&ge.set(gt,dt),gt}let ge=new Map;function te(E,D){if(!jt())return 0;let dt=d,gt=dt.currentTime;g.sfx[E]===void 0&&(E=$t(E));let vt=g.sfx[E],Rt=Ft(E);Rt.calls++;let ie=vt&&vt.cooldown!==void 0?vt.cooldown:.02;if(gt-Rt.last<ie)return Rt.limited++,ut++,0;let ce=D&&D.pan!==void 0?D.pan:0,he=1;if(D&&D.x!==void 0&&D.y!==void 0&&(De(D.x,D.y),ce=_e,he=xe,he<=.002))return 0;let nn=vt&&vt.rate!==void 0?vt.rate:dx;if(nn>0){let pn=vt&&vt.burst!==void 0?vt.burst:nn<6?2:3,Ke=Rt.tokens+(gt-Rt.tAt)*nn;Ke>pn&&(Ke=pn);let En=(D&&D.gain!==void 0?D.gain:1)*he;if(gt-Rt.loudAt>.6&&(Rt.loud=0),Rt.tokens=Ke,Rt.tAt=gt,Ke<1||Ke<2&&En<Rt.loud*mx)return Rt.limited++,ut++,0;Rt.tokens=Ke-1,En>=Rt.loud&&(Rt.loud=En,Rt.loudAt=gt)}if(Bt(vt)){Rt.last=gt,Rt.starts++;let pn=(vt.gain!==void 0?vt.gain:1)*(D&&D.gain!==void 0?D.gain:1)*he,Ke=D&&D.pitch!==void 0?D.pitch:1;return vt.pitchVar&&(Ke*=1+(p()*2-1)*vt.pitchVar),pn*=1+(p()*2-1)*(vt.gainVar!==void 0?vt.gainVar:.05),ne(E,vt,pn,ce,Ke,gt),0}let wn=D&&D.bus==="ui"||vt&&vt.bus==="ui"||(!D||!D.bus)&&E.startsWith("ui_")?tt:ot,Er=vt&&vt.category?c.get(vt.category)??0:0,Ye=Re(wn,E,vt&&vt.max!==void 0?vt.max:3,gt,Er);if(!Ye)return 0;Rt.last=gt,Rt.starts++;let ha=gt+(D&&D.delay?D.delay:0),ee=(vt&&vt.gain!==void 0?vt.gain:1)*(D&&D.gain!==void 0?D.gain:1)*he,Ce=D&&D.pitch!==void 0?D.pitch:1;vt&&vt.pitchVar&&(Ce*=1+(p()*2-1)*vt.pitchVar),ee*=1+(p()*2-1)*(vt&&vt.gainVar!==void 0?vt.gainVar:.05);let Qe=null,Na=null,ra=xt(E);if(ra){let pn=ra.length===1?0:Math.floor(p()*ra.length);ra.length>1&&pn===Rt.variant&&(pn=(pn+1)%ra.length);let Ke=ht(ra[pn],"sfx");if(Ke.buffer)Qe=Ke.buffer,Ke.used=++O;else if(!Ke.failed){for(let Yn=0;Yn<ra.length&&!Qe;Yn++){let za=Y.get(ra[Yn]);za&&za.buffer&&(Qe=za.buffer,za.used=++O,pn=Yn)}Yt(E);let En=ct(Ke);!Qe&&!n&&(Ke.data||$<60)&&(Na=En)}Rt.variant=pn,vt.gains&&vt.gains[pn]!==void 0&&(ee*=vt.gains[pn])}else vt||Ie(Ut,E);if(Ye.gen++,Ye.id=E,Ye.start=gt,Ye.wait=-1,Ye.cat=Er,Ye.gain.gain.cancelScheduledValues(gt),Ye.gain.gain.setValueAtTime(ee,gt),Ye.pan&&Ye.pan.pan.setValueAtTime(ce,gt),Qe)Qt(Ye,Qe,ha,Ce);else if(Na){let pn=Ye.gen;Ye.src=null,Ye.wait=pn,Ye.end=ha+Jd+.05,ft++,Ie(Lt,E),Na.then(Ke=>{if(!d||Ye.wait!==pn||Ye.gen!==pn)return;Ye.wait=-1;let En=d.currentTime,Yn=En-gt;Ke&&Yn<=Jd?(Qt(Ye,Ke,Math.max(ha,En),Ce),Yn*1e3>bt&&(bt=Yn*1e3)):Ke?(Dt++,Ye.end=En):(Nt++,Ie(lt,E),Ye.end=En+fl(d,Ye.gain,E,{pitch:Ce,when:Math.max(ha,En)})+.03)})}else Ye.src=null,Nt++,Ie(lt,E),Ye.end=ha+fl(dt,Ye.gain,E,{pitch:Ce,when:ha})+.03;return((wn===tt?Ml:0)+wn.indexOf(Ye)+1)*65536+(Ye.gen&65535)}function He(E,D=.03){if(S&&!q&&E&&z("stopv",null,null,ge.get(E)??0,D),!d||!E)return;let dt=Math.floor(E/65536)-1,gt=E&65535,vt=dt<Ml?ot[dt]:tt[dt-Ml];if(!vt||(vt.gen&65535)!==gt)return;let Rt=d.currentTime;if(!(vt.end<=Rt)){if(vt.wait=-1,vt.gain.gain.cancelScheduledValues(Rt),vt.gain.gain.setTargetAtTime(0,Rt,Math.max(.004,D/4)),vt.src)try{vt.src.stop(Rt+D+.02)}catch{}vt.end=Rt+D+.02}}let de=[];function xn(E){let D=0;for(let dt=0;dt<de.length;dt++)de[dt].id===E&&de[dt].playing&&D++;return D>t1?Math.sqrt(t1/D):1}function je(E,D){if(!E._node||!d)return;let dt=0,gt=1;E._pos&&(De(E._x,E._y),dt=_e,gt=xe);let vt=d.currentTime;E._node.gain.setTargetAtTime(E._base*E._gain*gt*xn(E.id),vt,D),E._pan&&E._pan.pan.setTargetAtTime(dt,vt,D)}function se(E){for(let D=0;D<de.length;D++)de[D].id===E&&de[D].playing&&je(de[D],.05)}function Vt(E,D){let dt=++H;if(S&&!q&&z("loop",E,D,dt),!s)return S?P(dt,E):e1;h&&g.sfx[E]===void 0&&(E=$t(E));let gt=g.sfx[E],vt=0;for(let ie=0;ie<de.length;ie++)de[ie].id===E&&de[ie].playing&&vt++;if(vt>=(gt&&gt.maxLoops!==void 0?gt.maxLoops:Mx))return S?P(dt,E):e1;let Rt={id:E,playing:!0,pending:!0,_x:D&&D.x!==void 0?D.x:0,_y:D&&D.y!==void 0?D.y:0,_pos:!!(D&&D.x!==void 0&&D.y!==void 0),_gain:D&&D.gain!==void 0?D.gain:1,_base:1,_pitch:D&&D.pitch!==void 0?D.pitch:1,_fadeIn:D&&D.fadeIn!==void 0?D.fadeIn:.08,_node:null,_pan:null,_looper:null,_synth:null,_stopAt:1/0,_serial:dt,stop(ie=.12){if(S&&!q&&z("hstop",null,null,dt,ie),!Rt.playing)return;if(Rt.playing=!1,!d||!Rt._node){Rt._stopAt=-1;return}let ce=d.currentTime;Rt._looper&&Rt._looper.stop(ce,ie),Rt._synth&&Rt._synth.stop(ie),Rt._stopAt=ce+ie+.1,se(Rt.id)},setPosition(ie,ce){S&&!q&&z("hpos",null,null,dt,ie,ce),Rt._x=ie,Rt._y=ce,Rt._pos=!0,je(Rt,.03)},setGain(ie,ce=.05){S&&!q&&z("hgain",null,null,dt,ie,ce),Rt._gain=ie,je(Rt,Math.max(.005,ce/3))}};return de.push(Rt),jt()&&Te(Rt),Rt}function Te(E){let D=d;g.sfx[E.id]===void 0&&(E.id=$t(E.id));let dt=E.id,gt=g.sfx[dt];E.pending=!1,E._base=gt&&gt.gain!==void 0?gt.gain:1;let vt=D.createGain(),Rt=typeof D.createStereoPanner=="function"?D.createStereoPanner():null;Rt?(we(vt,Rt),we(Rt,y.sfx)):we(vt,y.sfx),E._node=vt,E._pan=Rt,vt.gain.value=0,je(E,.005),xn(dt)<1&&se(dt);let ie=xt(dt),ce=he=>{if(!(!E.playing||!d||!E._node))if(he){let nn=gt&&gt.loopXfade!==void 0?gt.loopXfade:0;E._looper=hl(d,he,E._node,{loop:!0,xfade:nn,rate:E._pitch}),E._looper.start(d.currentTime+.01,1,E._fadeIn)}else gt||Ie(Ut,dt),Nt++,Ie(lt,dt),E._synth=Hd(d,E._node,dt,{gain:1})};if(ie){let he=ht(ie[0],"sfx");he.buffer?(he.used=++O,ce(he.buffer)):(Yt(dt),ct(he).then(ce))}else ce(null)}let oe=new Map,sn=new Map;function Sn(E,D){let dt=sn.get(E);if(!dt){let gt=d,vt=new Audio;vt.preload="auto",vt.src=Ct(D.file);let Rt=gt.createMediaElementSource(vt),ie=gt.createGain();we(Rt,ie),we(ie,y.music),dt={el:vt,src:Rt,g:ie},sn.set(E,dt)}return dt}function Bn(){if(!(!o||!jt()||!h))for(let E of Object.keys(g.music)){let D=g.music[E];D.loop===!1&&Sn(E,D)}}function Wn(){if(!d)return;let E=d.currentTime;kt.tick(E),Et.tick(E);let D=kt.want,dt=D?g.music[D]:void 0,gt=dt&&dt.duckAmbience!==void 0?dt.duckAmbience:1;gt!==b&&I&&(I.gain.cancelScheduledValues(E),I.gain.setTargetAtTime(gt,E,gt<b?.2:.5),b=gt);for(let vt=de.length-1;vt>=0;vt--){let Rt=de[vt];Rt._looper&&Rt._looper.tick(E),E>Rt._stopAt&&(Rt._looper&&Rt._looper.dispose(),Rt._node&&Rt._node.disconnect(),Rt._pan&&Rt._pan.disconnect(),Rt._node=null,Rt._pan=null,Rt._looper=null,Rt._synth=null,de.splice(vt,1))}for(let vt=Mn.length-1;vt>=0;vt--)Mn[vt].done(E)&&(Mn[vt].dispose(),Mn.splice(vt,1))}let Mn=[];function vn(){if(!j){j=!0,Oe.unlocked=!0,Vn(),!n&&!X&&(X=setInterval(Wn,120)),un(),Jt();for(let E=0;E<de.length;E++)de[E].pending&&de[E].playing&&Te(de[E])}}function un(){if(h){if(It!==null){let E=g.scenes[It];E&&(kt.set(E.music||null,qt),Et.set(E.ambience||null,qt)),It=null,Bn()}kt.apply(),Et.apply()}}function aa(){let E=yt();if(!E)return Promise.resolve(!1);if(n)return vn(),Promise.resolve(!0);let D=E;return D.state==="running"?(vn(),Promise.resolve(!0)):D.resume().then(()=>(D.state==="running"&&vn(),D.state==="running"),()=>!1)}let jn=["pointerdown","keydown","touchend"],Hr=()=>{aa()},Sr=!1;function xo(){if(!(!e||!s||n||Sr)){Sr=!0;for(let E of jn)e.addEventListener(E,Hr,{capture:!0,passive:!0})}}function Vn(){if(!(!e||!Sr)){Sr=!1;for(let E of jn)e.removeEventListener(E,Hr,{capture:!0})}}xo();let ua=!1;e&&s&&!n&&t.pauseWhenHidden!==!1&&e.document&&e.document.addEventListener("visibilitychange",()=>{let E=d;!E||!j||(e.document.hidden?E.state==="running"&&(ua=!0,kt.hold(!0),Et.hold(!0),E.suspend()):ua&&(ua=!1,E.resume(),kt.hold(!1),Et.hold(!1)))});function qe(){h=!0,nt.clear(),Wt=null,Jt(),K!==null&&fe(K),j&&un()}let Se;if(t.manifest)v=t.manifestUrl?t.manifestUrl.replace(/[^/]*$/,""):"",Se=Promise.resolve();else if(!s||typeof fetch!="function"||!t.manifestUrl)h=!0,Se=Promise.resolve();else{let E=t.manifestUrl;v=E.replace(/[^/]*$/,""),Se=fetch(E).then(D=>D.ok?D.json():null).then(D=>{D&&typeof D=="object"&&(g=r1(D).manifest,Oe.manifest=g)},()=>{}).then(qe)}let Oe={enabled:s,unlocked:!1,ready:Se,manifest:g,manifestUrl:t.manifestUrl??"",seed:t.seed===void 0?658704:t.seed,get context(){return d},unlock:aa,trace(E=!0){S=!!E,E&&(k=[])},get tracing(){return S},traceEvents(){return k},setClock(E){A=E},async preloadAsync(E){if(!s)return;await Se;let D=E?St(E):Object.keys(g.sfx),dt=[];for(let gt of D){let vt=xt(gt);if(vt)for(let Rt of vt)dt.push(ct(ht(Rt,"sfx")))}await Promise.all(dt)},update:Wn,setVolume(E,D){S&&!q&&z("volume",E,null,void 0,D),E in _&&(_[E]=Math.min(1,Math.max(0,D)),N(.02),B())},getVolume(E){return _[E]===void 0?0:_[E]},setMuted(E){S&&!q&&z("muted",null,null,void 0,!!E),w=!!E,N(.02),B()},get muted(){return w||!s},setListener(E,D){if(!(E===C&&D===Q)){S&&!q&&z("listener",null,null,void 0,E,D),C=E,Q=D;for(let dt=0;dt<de.length;dt++)de[dt]._pos&&de[dt].playing&&je(de[dt],.04)}},play:pe,stop:He,loop:Vt,sfxLoop(E){if(!E||typeof E.id!="string")return null;let D=E.key===void 0?E.id:String(E.key),dt=oe.get(D);if(E.on===!1)return dt&&(dt.stop(E.fade===void 0?.15:E.fade),oe.delete(D)),null;if(dt&&dt.playing&&(dt.id===E.id||dt.id===$t(E.id)))return E.x!==void 0&&E.y!==void 0&&dt.setPosition(E.x,E.y),E.gain!==void 0&&dt.setGain(E.gain),dt;dt&&(dt.stop(.1),oe.delete(D));let gt=Vt(E.id,E);return gt.playing&&oe.set(D,gt),gt},sfxLoopOn(E){let D=oe.get(String(E));return!!D&&D.playing},stopLoops(E=.1){for(let D of oe.values())D.stop(E);oe.clear()},ui(E,D=1){return a1.gain=D,pe(E,a1)},playMusic(E,D){let dt=D&&D.fade!==void 0?D.fade:1.5;S&&!q&&z("music",E,null,void 0,dt),kt.set(E,dt)},stopMusic(E=1.5){S&&!q&&z("music",null,null,void 0,E),kt.set(null,E)},playAmbience(E,D){let dt=D&&D.fade!==void 0?D.fade:2;S&&!q&&z("amb",E,null,void 0,dt),Et.set(E,dt)},setScene(E,D){qt=D&&D.fade!==void 0?D.fade:2,S&&!q&&z("scene",E,null,void 0,qt),It=E,K!==E&&(K=E,fe(E)),Oe.preloadScene(E),jt()&&un()},preloadScene(E){if(!s||!h)return;let D=g.scenes[E];D&&(o?(kt.warm(D.music),Et.warm(D.ambience)):(D.music&&g.music[D.music]&&et(Ct(g.music[D.music].file),"music"),D.ambience&&g.ambience[D.ambience]&&et(Ct(g.ambience[D.ambience].file),"ambience")),E!==K&&t.preloadSfx!==!1&&le(ue(E),!1))},preload(E){if(!(!s||!h))for(let D of St(E))ye(D,!0,!0)},stinger(E,D){if(S&&!q&&z("stinger",E,D),!!jt()){q++;try{Oe._stinger(E,D)}finally{q--}}},_stinger(E,D){let dt=d;!g.music[E]&&g.aliases&&g.aliases[E]&&(E=g.aliases[E]);let gt=g.music[E],vt=D&&D.duck!==void 0?D.duck:.3,Rt=(D&&D.gain!==void 0?D.gain:1)*(gt&&gt.gain!==void 0?gt.gain:1);if(!gt){Oe.duck(vt,.8),pe(E,_x);return}let ie=()=>{let he=ht(Ct(gt.file),"sfx");ct(he).then(nn=>{if(!d)return;if(!nn){Oe.duck(vt,.8),fl(dt,y.music,"pickup",{gain:Rt});return}let ln=hl(d,nn,y.music,{loop:!1});ln.start(d.currentTime+.01,Rt,0),Mn.push(ln),Oe.duck(vt,Math.max(.3,nn.duration-.6))})},ce=Y.get(Ct(gt.file));if(o&&!(ce&&ce.buffer)){let he=Sn(E,gt);he.g.gain.cancelScheduledValues(dt.currentTime),he.g.gain.setValueAtTime(Rt,dt.currentTime);try{he.el.currentTime=0}catch{}let nn=he.el.play();nn&&typeof nn.catch=="function"&&nn.catch(ln=>{!ln||ln.name==="AbortError"||(ln.name==="NotAllowedError"&&(o=!1),ie())}),Oe.duck(vt,Math.max(.3,(gt.duration||3)-.6));return}ie()},duck(E=.35,D=1,dt=.08,gt=.9){if(S&&!q&&z("duck",null,null,void 0,E,D,dt,gt),!d||!T)return;let vt=d.currentTime,Rt=T.gain;Rt.cancelScheduledValues(vt),Rt.setTargetAtTime(E,vt,dt/3),Rt.setTargetAtTime(1,vt+dt+D,gt/3)},setLowpass(E,D=.25){if(S&&!q&&z("lowpass",null,null,void 0,E,D),!d||!G)return;let dt=typeof E=="number"?E:E===!0?Yi.pause:E===!1?Yi.off:Yi[E]||Yi.off,gt=d.currentTime;G.frequency.cancelScheduledValues(gt),G.frequency.setTargetAtTime(dt,gt,Math.max(.005,D/3)),G.Q.setTargetAtTime(E==="underwater"?1.6:.7,gt,.05)},registerBuffer(E,D,dt="sfx"){let gt=ht(Ct(E),dt);gt.buffer=D,gt.failed=!1,gt.pins++},stats(){let E=0,D=0,dt=0,gt=0,vt=0;for(let he of Y.values())he.buffer&&(E++,dt+=he.buffer.length*he.buffer.numberOfChannels*4,he.core&&(gt+=he.bytes)),he.data&&(vt+=he.data.byteLength),he.failed&&D++;let Rt=d?d.currentTime:0,ie=0;for(let he of ot)he.end>Rt&&ie++;for(let he of tt)he.end>Rt&&ie++;let ce=he=>Math.round(he/1048576*10)/10;return{enabled:s,unlocked:j,state:d?d.state:"none",time:Rt,music:kt.id,musicWanted:kt.want,ambience:Et.id,ambienceWanted:Et.want,musicPos:kt.position(Rt),voices:ie,loops:de.length,files:Y.size,decoded:E,failed:D,queued:Z.length+W,decodedMB:ce(dt),sfxIds:Object.keys(g.sfx).length,musicIds:Object.keys(g.music).length,sfxMB:ce(at),capMB:ce(x),coreMB:ce(gt),compressedMB:ce(vt),evictions:L,streaming:o,musicStreamed:kt.streamed,ambienceStreamed:Et.streamed,streams:kt.elements+Et.elements+sn.size+it.size,musicLoops:kt.loops,sfxStreams:it.size,streamFallbacks:ae,decks:d?Zd(d).made:0,scene:K,ambienceDuck:b,deferred:ft,lateMaxMs:Math.round(bt*10)/10,lateIds:Lt.slice(),dropped:Dt,fallbacks:Nt,fallbackIds:lt.slice(),missing:Ut.slice(),limited:ut,notesPlayed:_t,notesDropped:Gt}},note(E,D,dt){if(S&&!q&&z("note",E,dt,void 0,D),!jt())return 0;let gt=d,vt=gt.currentTime+(dt&&dt.delay?Math.max(0,dt.delay):0),Rt=-1;for(let ce=0;ce<n1;ce++)if(pt[ce]<=vt){Rt=ce;break}if(Rt<0)return Gt++,0;let ie=Kd(gt,T??y.music,E,D===0?0:Yd(D),{len:dt&&dt.len,gain:dt&&dt.gain!==void 0?dt.gain:1,when:vt});return pt[Rt]=vt+ie,_t++,ie},idStats(E){let D=nt.get(E);return D?{calls:D.calls,starts:D.starts,limited:D.limited}:{calls:0,starts:0,limited:0}},dispose(){X&&(clearInterval(X),X=null),Vn(),kt.dispose(),Et.dispose();for(let E of sn.values()){E.el.pause(),E.el.removeAttribute("src");try{E.el.load()}catch{}E.src.disconnect(),E.g.disconnect()}for(let E of it.values()){E.el.pause(),E.el.removeAttribute("src");try{E.el.load()}catch{}E.src.disconnect(),E.g.disconnect(),E.pan&&E.pan.disconnect()}if(sn.clear(),it.clear(),oe.clear(),d&&!n){let E=d;E.state!=="closed"&&E.close()}d=null}};return t.manifest&&Jt(),Oe}var a1={bus:"ui",gain:1},_x={gain:1},gl={gain:1,pan:0,pitch:1};function r1(t){let e=[],n=[],r={music:{},ambience:{},sfx:{},scenes:{}};if(!t||typeof t!="object")return e.push("manifest is not an object"),{manifest:r,errors:e,warnings:n};let a=o=>typeof o=="number"&&Number.isFinite(o);for(let o of["music","ambience"]){let l=t[o]||{};for(let c of Object.keys(l)){let u=l[c];if(!u||typeof u.file!="string"||!u.file){e.push(`${o}.${c}: needs a "file"`);continue}for(let f of["duration","loopXfade","loopStart","loopEnd","gain","duckAmbience"])u[f]!==void 0&&!a(u[f])&&e.push(`${o}.${c}.${f}: not a number`);a(u.loopStart)&&a(u.loopEnd)&&u.loopEnd<=u.loopStart&&e.push(`${o}.${c}: loopEnd <= loopStart`),r[o][c]={...u}}}let i=t.sfx||{};for(let o of Object.keys(i)){let l=i[o];if(!l||!Array.isArray(l.files)||!l.files.length||!l.files.every(c=>typeof c=="string"&&c)){e.push(`sfx.${o}: needs "files": [non-empty strings]`);continue}for(let c of["gain","pitchVar","gainVar","max","cooldown","rate","burst","maxLoops","loopXfade","hz"])l[c]!==void 0&&!a(l[c])&&e.push(`sfx.${o}.${c}: not a number`);l.gains!==void 0&&(!Array.isArray(l.gains)||l.gains.length!==l.files.length)&&n.push(`sfx.${o}.gains: length differs from files`),r.sfx[o]={...l}}if(t.sets&&typeof t.sets=="object"){let o={};for(let l of Object.keys(t.sets)){let c=t.sets[l];if(!Array.isArray(c)){e.push(`sets.${l}: not a list`);continue}o[l]=c.filter(u=>typeof u=="string");for(let u of o[l])o1(r,u,t.sets)||n.push(`sets.${l}: "${u}" matches no sfx`)}r.sets=o}let s=t.scenes||{};for(let o of Object.keys(s)){let l=s[o]||{};l.music&&!r.music[l.music]&&n.push(`scenes.${o}.music: no music "${l.music}"`),l.ambience&&!r.ambience[l.ambience]&&n.push(`scenes.${o}.ambience: no ambience "${l.ambience}"`);let c=Array.isArray(l.sfx)?l.sfx.filter(u=>typeof u=="string"):[];for(let u of c)o1(r,u,t.sets)||n.push(`scenes.${o}.sfx: "${u}" matches no sfx`);r.scenes[o]={music:l.music,ambience:l.ambience,sfx:c}}if(t.aliases&&typeof t.aliases=="object"){let o={};for(let l of Object.keys(t.aliases)){let c=t.aliases[l];if(typeof c!="string"||!r.sfx[c]){n.push(`aliases.${l}: no sfx "${c}"`);continue}o[l]=c}r.aliases=o}return t.meta&&typeof t.meta=="object"&&(r.meta={...t.meta}),{manifest:r,errors:e,warnings:n}}function o1(t,e,n){let r=Object.keys(t.sfx);if(e.startsWith("set:"))return!!(n&&n[e.slice(4)]);if(e.startsWith("category:")){let a=e.slice(9);return r.some(i=>t.sfx[i].category===a)}if(e.endsWith("*")){let a=e.slice(0,-1);return r.some(i=>i.startsWith(a))}return!!t.sfx[e]}me();var bl=1<<20,Wr=t=>Math.round(t*10)/10;function Ki(t,e=0,n=new Set){if(t===null||typeof t!="object")return typeof t=="function"?void 0:typeof t=="number"&&!Number.isFinite(t)?String(t):t;if(n.has(t)||e>6)return"[\u2026]";if(n.add(t),ArrayBuffer.isView(t))return Array.from(t).slice(0,256);if(Array.isArray(t))return t.slice(0,256).map(a=>Ki(a,e+1,n));let r={};for(let a of Object.keys(t)){let i=Ki(t[a],e+1,n);i!==void 0&&(r[a]=i)}return r}function i1(t,e={}){let n=e.target??globalThis,r=e.name??"__px",a=null,i=()=>{let l=t.stack||[];for(let c=l.length-1;c>=0;c--)if(l[c].scene&&l[c].scene.score)return l[c].scene.score;return null},s=()=>({frame:t.loop.frame,tick:t.tick,sceneTick:t.sceneTick,scene:t.sceneName,fps:Math.round(t.fps*10)/10,paused:t.loop.paused}),o={get ready(){return!!t.ready},set ready(l){t.ready=l},stats(){return{...t.renderer&&t.renderer.stats?t.renderer.stats:{},...s(),enterMs:Wr(t.enterMs||0),bake:t.bake?{totalMs:Wr(t.bake.totalMs),msPerScreen:Wr(t.bake.msPerScreen)}:null}},state(){let l=t.scene,c=t.camera,u={...s(),time:t.renderer&&Number.isFinite(t.renderer.time)?t.renderer.time:t.tick/60,cam:c?{x:c.x,y:c.y}:null};return l&&typeof l.inspect=="function"&&Object.assign(u,Ki(l.inspect(t))),u},boxes(){let l=t.scene,c=t.camera||{x:0,y:0};return!l||typeof l.boxes!="function"?[]:(l.boxes(t)||[]).map(u=>({name:String(u.name),x:+u.x,y:+u.y,w:+u.w,h:+u.h,vx:Math.round(+u.x-Math.floor(c.x)),vy:Math.round(+u.y-Math.floor(c.y)),...u.role?{role:String(u.role)}:null,...u.state?{state:String(u.state)}:null}))},figures(){let l=t.renderer;if(!l||typeof l.capture!="function")return null;let c=-1/0,u=[];for(let x of Wi())Gi(x.name)&&x.t>c&&(c=x.t);for(let x of Wi())Gi(x.name)&&x.t===c&&u.push(x.name);if(!u.length)return null;t.loop.step(0);let f=t.camera||{x:0,y:0},m=t.scene,p={};if(m&&typeof m.boxes=="function")for(let x of m.boxes(t)||[])x&&x.role&&(p[String(x.name)]=String(x.role));return Ki(Nd(l.capture("final"),{camX:f.x,camY:f.y,names:u,roles:p}))},bake(){return t.bake?{...t.bake,totalMs:Wr(t.bake.totalMs),msPerScreen:Wr(t.bake.msPerScreen),enterMs:Wr(t.enterMs||0),stages:t.bake.stages.map(l=>({name:l.name,ms:Wr(l.ms)}))}:t.enterMs?{scene:t.sceneName,enterMs:Wr(t.enterMs),stages:[],totalMs:0,msPerScreen:0,warnings:[]}:null},step(l=1){return t.loop.pause(!0),typeof t.releaseTime=="function"?t.releaseTime():t.timeOverride=null,t.loop.step(Math.max(0,l|0)),s()},pause(l=!0){return!l&&typeof t.releaseTime=="function"&&t.releaseTime(),t.loop.pause(!!l),t.loop.paused},async time(l){return await t.seek(Number(l)||0),s()},set(l){let c={};for(let f of Object.keys(l||{})){let m=l[f];f==="cam"?typeof t.setCam=="function"?t.setCam(m):t.camOverride=m&&Number.isFinite(m.x)&&Number.isFinite(m.y)?{x:+m.x,y:+m.y}:null:f==="hud"?t.hud=!!m:f==="view"&&t.renderer?t.renderer.debugView=String(m):f==="env"&&t.renderer&&t.renderer.patchEnvironment?t.renderer.patchEnvironment(m):c[f]=m}if(Object.keys(c).length){Object.assign(t.extras,c);let f=t.scene;f&&typeof f.set=="function"&&f.set(c,t)}t.loop.paused&&t.loop.step(0);let u=t.camOverride?{x:t.camOverride.x,y:t.camOverride.y}:t.camName&&t.camera?{x:t.camera.x,y:t.camera.y}:null;return t.camName?{...s(),cam:u,camName:t.camName}:{...s(),cam:u}},capture(l="final",c=1){let u=t.renderer;return!u||typeof u.captureDataURL!="function"?null:(t.loop.step(0),u.captureDataURL(l,c))},layers(){return t.layers.map(l=>({name:l.name,z:l.z,parallax:l.parallax}))},lights(){let l=t.renderer,c=l&&typeof l.frameLights=="function"?l.frameLights():null;return Array.isArray(c)?c:[]},env(){let l=t.renderer?t.renderer.environment:null;return!l||typeof l!="object"?null:Ki({palette:typeof l.palette=="string"?l.palette:null,litClamp:l.litClamp,emissiveGain:l.emissiveGain,lights:l.lights,bloom:l.bloom,grade:l.grade})},get input(){return t.input.script},audio:{events(){let l=t.audio;return l&&typeof l.traceEvents=="function"?l.traceEvents().slice():[]},score(){let l=i();return l?{loop:l.loop,beds:(l.beds||[]).map(c=>c.id),hits:l.hits??0}:null},async render(l){let c=t.audio;if(!c||typeof c.traceEvents!="function")return null;let u={};for(let p of["master","music","ambience","sfx","ui"])u[p]=c.getVolume(p);if(l.score){let p=i();if(!p)return{error:"the scene has no score (give it score: createScore({ \u2026 }), sound.md \xA79)"};let x=await Nc(p,{from:l.from??0,seconds:l.seconds,manifest:c.manifest,manifestUrl:c.manifestUrl,volumes:u,seed:c.seed});return a=pl(x.buffer),{bytes:a.length,chunks:Math.ceil(a.length/bl),sampleRate:x.buffer.sampleRate,channels:x.buffer.numberOfChannels,events:x.events,seamless:x.seamless,xfade:x.xfade,loop:p.loop,...xl(x.buffer)}}let f=c.traceEvents(),m=await ml(f,{from:l.from??0,seconds:l.seconds,manifest:c.manifest,manifestUrl:c.manifestUrl,volumes:u,seed:c.seed});return a=pl(m),{bytes:a.length,chunks:Math.ceil(a.length/bl),sampleRate:m.sampleRate,channels:m.numberOfChannels,events:f.length,...xl(m)}},chunk(l){if(!a)return"";let c=a.subarray(l*bl,Math.min(a.length,(l+1)*bl)),u="";for(let f=0;f<c.length;f+=32768)u+=String.fromCharCode.apply(null,c.subarray(f,f+32768));return btoa(u)}},get renderer(){return t.renderer},get app(){return t}};try{n[r]=o}catch{}return o}var mE=new Float32Array(2);me();function vx(){let t,e=function(){};return t=new Proxy(e,{get(n,r){if(r===Symbol.toPrimitive)return a=>a==="string"?"":0;if(r!=="then")return r==="length"?0:t},apply(){return t},set(){return!0}}),t}function s1(t=An().w,e=An().h){let n=vx(),r=[],a={headless:!0,width:t,height:e,time:0,camera:{x:0,y:0},stats:{drawCalls:0,lights:0},lightPending:!1,skyPending:!1,layersPending:!1,contextLost:!1,debugView:"final",layers:[],env:null,batch:n,fx:n,ui:n,begin(i,s){a.camera.x=i?i.x:0,a.camera.y=i?i.y:0,s!==void 0&&(a.time=s),r.length=0},end(){},setLayers(i){a.layers=i},setEnvironment(i){a.env=i},get environment(){return a.env},preloadPalette(){},addLight(i){i&&r.length<64&&r.push(i)},frameLights(){return r.map(i=>({name:typeof i.name=="string"?i.name:"",x:i.x,y:i.y,radius:i.radius,kind:typeof i.kind=="string"?i.kind:"pool",intensity:i.intensity??1,color:i.color?[i.color[0],i.color[1],i.color[2]]:[1,1,1]}))},finishLight(){},finishSky(){},settle(){},capture(){return null},captureDataURL(){return null},setScreenShake(){},clientToView(i,s){return{x:i,y:s}},dispose(){}};return new Proxy(a,{get(i,s){return s in i?i[s]:n}})}function Pc(t=""){let e={},n=t.startsWith("?")?t.slice(1):t;for(let s of n.split("&")){if(!s)continue;let o=s.indexOf("="),l=decodeURIComponent(o<0?s:s.slice(0,o));e[l]=o<0?"1":decodeURIComponent(s.slice(o+1).replace(/\+/g," "))}let r={raw:e},a=s=>{let o=Number(e[s]);return e[s]!==void 0&&Number.isFinite(o)?o:void 0},i=s=>e[s]!==void 0&&e[s]!=="0"&&e[s]!=="false";if(a("seed")!==void 0&&(r.seed=a("seed")>>>0),e.paused!==void 0&&(r.paused=i("paused")),a("t")!==void 0&&(r.t=a("t")),e.cam){let[s,o]=e.cam.split(",").map(Number);e.cam.includes(",")&&Number.isFinite(s)&&Number.isFinite(o)?r.cam={x:s,y:o}:r.camName=e.cam}if(e.view&&(r.view=e.view),e.nohud!==void 0&&(r.nohud=i("nohud")),(e.q==="high"||e.q==="med"||e.q==="low"||e.q==="auto")&&(r.q=e.q),e.nopasses&&(r.nopasses=e.nopasses),(i("nofx")||e.nopasses!==void 0&&e.nopasses.split(",").map(s=>s.trim()).includes("fx"))&&(r.nofx=!0),i("noair")&&(r.noair=!0),i("baketime")&&(r.baketime=!0),e.mute!==void 0&&(r.mute=i("mute")),a("scale")!==void 0&&(r.scale=a("scale")),e.env)try{let s=JSON.parse(e.env);s&&typeof s=="object"&&!Array.isArray(s)?r.env=s:r.envError="not a JSON object"}catch(s){r.envError=String(s.message||s)}return r}function kx(t,e,n){let a=(typeof t=="string"?Pc(t).raw:t&&typeof t.raw=="object"&&t.raw!==null?t.raw:t||{})[e];if(a===void 0)return n;if(typeof n=="number"){let i=Number(a);return a.trim()!==""&&Number.isFinite(i)?i:n}return typeof n=="boolean"?!(a==="0"||a==="false"||a==="off"||a==="no"):a}function l1(t,e){let n=e??(typeof location<"u"?location.search:""),r=Pc(n);return r.env?Zi(t,r.env):t}function Zi(t,e){if(!e)return t;let n={...t};for(let r of Object.keys(e)){let a=e[r],i=n[r];n[r]=a&&typeof a=="object"&&!Array.isArray(a)&&i&&typeof i=="object"&&!Array.isArray(i)?Zi(i,a):a}return n}async function c1(t){let e=globalThis,n=typeof t.params=="object"?t.params:Pc(t.params??(e.location?String(e.location.search):"")),r=lf(),a=t.renderer&&typeof t.renderer=="object"&&t.renderer.width>0&&t.renderer.height>0?t.renderer:null,i=t.width??(a?a.width:r.w),s=t.height??(a?a.height:r.h);ms(i,s,t.unit??(r.w===i&&r.h===s?r.k:void 0));let o=null;if(t.renderer&&typeof t.renderer=="object")o=t.renderer;else if(e.__PX_NODE_RUN__)o=s1(i,s);else if(t.canvas||typeof t.renderer=="function"){let m={width:i,height:s,...t.rendererOptions??{}};n.q&&n.q!=="auto"&&(m.quality=n.q),n.nopasses&&(m.nopasses=n.nopasses),n.scale&&(m.scale=n.scale),o=(typeof t.renderer=="function"?t.renderer:(await Promise.resolve().then(()=>(B0(),kh))).createRenderer)(t.canvas,m),n.q==="auto"&&typeof o.setAutoQuality=="function"&&o.setAutoQuality(!0)}o&&n.view&&(o.debugView=n.view),o&&n.noair&&o.fx&&(o.fx.skipAir=!0);let l={base:null,patch:n.env??null};if(n.envError&&e.console&&e.console.error(`pixelcore: env= URL parameter ignored (${n.envError})`),o&&typeof o.setEnvironment=="function"){let m=o.setEnvironment.bind(o);o.setEnvironment=(p,...x)=>(l.base=p,m(Zi(p,l.patch),...x)),o.patchEnvironment=p=>(l.patch=p?Zi(l.patch??{},p):null,l.base&&m(Zi(l.base,l.patch)),l.patch)}let c=t.input&&typeof t.input.update=="function"?t.input:pf(t.input??{}),u=null;t.audio&&typeof t.audio.play=="function"?u=t.audio:t.audio&&(u=yl({...t.audio,muted:n.mute===!0||t.audio.muted===!0}));let f=Ax(t,n,o,c,u,i,s);return t.canvas&&o&&typeof o.clientToView=="function"&&c.pointer&&t.pointer!==!1&&c.pointer.attach(t.canvas,(m,p)=>o.clientToView(m,p)),u&&typeof u.setClock=="function"&&u.setClock(()=>f.tick*er),t.pageContract!==!1&&(typeof e.window<"u"||t.pageContract===!0)&&i1(f),await f.enterInitial(),f}function Ax(t,e,n,r,a,i,s){let o=globalThis,l=()=>typeof performance<"u"?performance.now():Date.now(),c=(e.seed??t.seed??1)>>>0,u=df(),f=[],m={x:0,y:0},p={x:0,y:0};function x(A){for(let z=f.length-1;z>=0;z--){let P=f[z].scene.cameras,Y=P?P[A]:void 0;if(Y!==void 0)return typeof Y=="function"&&(Y=Y(k)),Y?(Array.isArray(Y)?(p.x=+Y[0],p.y=+Y[1]):Number.isFinite(Y.cx)&&Number.isFinite(Y.cy)?(p.x=Y.cx-i/2,p.y=Y.cy-s/2):(p.x=+Y.x,p.y=+Y.y),Number.isFinite(p.x)&&Number.isFinite(p.y)?p:null):null}return null}let _=0,w=0,g=0,v=0,h=null,d=0,M=0;function y(A,z){let P=t.scenes[A];if(!P)throw new Error(`app: no scene "${A}" (have: ${Object.keys(t.scenes).join(", ")})`);let Y=typeof P=="function"?P(k,z):P;return Y.name||(Y.name=A),Y}function T(){for(let A of r.actions)r.consume(A)}function I(A,z){let P=y(A,z);if(f.push({name:A,scene:P,data:z}),k.sceneTick=0,k.sceneRng=k.rng.fork(go(A)),!P.enter)return;let Y=l(),Z=P.enter(k,z);return Z&&typeof Z.then=="function"?Z.then(()=>{k.enterMs=l()-Y,b(A)}):(k.enterMs=l()-Y,b(A),Z)}function b(A){if(!e.baketime||!o.console)return;let z=k.bake&&k.bake.scene===A?k.bake:null,P=`[bake] scene "${A}": enter ${k.enterMs.toFixed(1)} ms`;if(!z){o.console.info(`${P} (per-stage times: pass the whole bakeScene result to app.setLayers(baked))`);return}let Y=z.stages.map(Z=>`  ${Z.name.padEnd(18)} ${Z.ms.toFixed(1).padStart(8)} ms`).join(`
`);o.console.info(`${P}, bake ${z.totalMs.toFixed(1)} ms (${z.msPerScreen.toFixed(1)} ms per screen)
${Y}${z.warnings.length?`
  warnings: ${z.warnings.join(" | ")}`:""}`)}function G(A){A.exit&&A.exit(k),A.score&&typeof A.score.stop=="function"&&A.score.stop()}function j(){for(;f.length;)G(f.pop().scene)}function X(){let A=f.length-1;for(;A>0&&f[A].scene.modal===!1;)A--;return A<0?0:A}function C(){let A=f.length-1;for(;A>0&&f[A].scene.transparent;)A--;return A<0?0:A}function Q(A){if(k.tick++,r.update(),h&&S(),!h||h.phase==="in"){let z=f.slice(X());for(let Y=z.length-1;Y>=0;Y--){let Z=z[Y];f.includes(Z)&&Z.scene.update&&Z.scene.update(A,k)}k.sceneTick++;let P=f[f.length-1];P&&P.scene.score&&a&&k.timeOverride===null&&P.scene.score.update(k.loop.frame*er+k.timeOffset,a)}k.feel&&typeof k.feel.tick=="function"&&k.feel.tick(A),t.onTick&&t.onTick(k)}function O(A){k.tick++,r.update();let z=f[f.length-1];z&&z.scene.frozenUpdate&&z.scene.frozenUpdate(A,k),k.feel&&typeof k.feel.tick=="function"&&k.feel.tick(A),t.onTick&&t.onTick(k)}function S(){if(!h)return;let A=h.o;if(h.t++,h.phase==="out"){if(d=A.out>0?Math.min(1,h.t/A.out):1,h.t>=A.out){h.phase="enter",h.t=0,d=1,j(),T();let z=I(h.name,h.data);if(z&&typeof z.then=="function"){let P=h;h.pending=z.then(()=>{P.done=!0},Y=>{P.done=!0,k.error=Y,console.error(Y)})}else h.done=!0}}else if(h.phase==="enter")d=1,h.done&&(h.phase="hold",h.t=0,k.loop.resetAccumulator());else if(h.phase==="hold"){d=1;let z=n&&n.lightPending&&h.t<90;h.t>=A.hold&&!z&&(h.phase="in",h.t=0)}else if(d=A.in>0?Math.max(0,1-h.t/A.in):0,h.t>=A.in){d=0;let z=h.resolve;h=null,z()}}function q(A){let z=typeof performance<"u"?performance.now():Date.now();if(v&&(_+=z-v,w++,_>=500&&(g=w*1e3/_,_=0,w=0)),v=z,k.frames++,!n){h||(k.ready=!0);return}let P=C(),Y=null;for(let at=f.length-1;at>=P;at--)if(f[at].scene.camera){Y=f[at].scene.camera;break}let Z=k.camName&&!k.camOverride?x(k.camName):null;if(k.camOverride?(m.x=k.camOverride.x,m.y=k.camOverride.y):Z?(m.x=Z.x,m.y=Z.y):Y&&typeof Y.interp=="function"?Y.interp(A,m):Y?(m.x=Y.x,m.y=Y.y):(m.x=0,m.y=0),typeof n.setScreenShake=="function"){let at=Y&&!k.camOverride&&!Z&&!h;n.setScreenShake(at&&Y.shakeX||0,at&&Y.shakeY||0)}let W=k.timeOverride!==null?k.timeOverride:(k.loop.frame+A)*er+k.timeOffset;n.begin(m,W);for(let at=P;at<f.length;at++){let L=f[at].scene;L.render&&L.render(n,A,k)}if(!k.fx&&n.fx&&typeof n.fx.clear=="function"&&n.fx.clear(),k.hud&&n.ui){let at=k.uiUnit>1?Bd(n.ui,k.uiUnit):n.ui;for(let L=P;L<f.length;L++){let R=f[L].scene;R.drawUi&&R.drawUi(at,k)}}d>0&&n.ui&&n.ui.rect(0,0,i,s,M,d),n.end(),a&&typeof a.setListener=="function"&&(a.setListener(m.x+i/2,m.y+s/2),a.update()),k.firstFrame?!k.ready&&!n.lightPending&&!h&&(k.ready=!0):(k.firstFrame=!0,n.lightPending||(k.ready=!0))}let H=sf({update:Q,frozenUpdate:O,render:q,now:t.clock?.now,raf:t.clock?.raf,caf:t.clock?.caf}),k={opts:t,params:e,width:i,height:s,frame:An(),seed:c,renderer:n,input:r,audio:a,events:u,loop:H,rng:Ra(c),sceneRng:Ra(c),feel:null,tick:0,sceneTick:0,frames:0,hud:e.nohud!==!0,uiUnit:t.uiUnit==="frame"?Tc(An()):Math.max(1,Math.round(t.uiUnit||1)),fx:e.nofx!==!0,camOverride:e.cam??null,camName:e.camName??"",setCam(A){if(k.camOverride=null,k.camName="",A==null||A==="")return null;if(typeof A=="string"){let Z=A.split(",").map(Number);if(A.includes(",")&&Number.isFinite(Z[0])&&Number.isFinite(Z[1]))return k.camOverride={x:Z[0],y:Z[1]},k.camOverride;k.camName=A;let W=x(A);return W?{x:W.x,y:W.y}:A}let z=A,P=Array.isArray(z)||ArrayBuffer.isView(z)?+z[0]:+z.x,Y=Array.isArray(z)||ArrayBuffer.isView(z)?+z[1]:+z.y;return Number.isFinite(P)&&Number.isFinite(Y)&&(k.camOverride={x:P,y:Y}),k.camOverride},timeOverride:null,timeOffset:0,ready:!1,firstFrame:!1,error:null,layers:[],extras:{},stack:f,get scene(){return f.length?f[f.length-1].scene:null},get sceneName(){return f.length?f[f.length-1].name:""},get transitioning(){return h!==null},get fade(){return d},get fps(){return g},get camera(){return m},enterMs:0,bake:null,param(A,z){return kx(e,A,z)},start(){H.start()},releaseTime(){k.timeOverride!==null&&(k.timeOffset=k.timeOverride-k.loop.frame*er,k.timeOverride=null)},stop(){H.stop()},setLayers(A,z){if(!Array.isArray(A)){let P=A&&A.stats;if(P&&P.ms){let Y=Object.keys(P.ms).filter(Z=>Z!=="total").map(Z=>({name:Z,ms:+P.ms[Z]||0}));k.bake={scene:k.sceneName,stages:Y,totalMs:+P.ms.total||Y.reduce((Z,W)=>Z+W.ms,0),msPerScreen:+P.msPerScreen||0,warnings:(P.warnings||[]).map(String)}}A=A.layers}if(!Array.isArray(A))throw new Error("app.setLayers: expected the layers array or a bakeScene result ({ layers, stats })");k.layers=A.map(P=>({name:P.name,z:P.z,parallax:P.parallax})),n&&typeof n.setLayers=="function"&&n.setLayers(A,z)},switchTo(A,z,P={}){let Y=()=>{},Z=new Promise(at=>{Y=at}),W={out:P.out??11,hold:P.hold??2,in:P.in??14,color:P.color??0};return M=W.color,h={phase:"out",t:0,o:W,name:A,data:z,pending:null,done:!1,resolve:Y},Z},replace(A,z){return j(),T(),I(A,z)},push(A,z){return T(),I(A,z)},pop(){let A=f.pop();return A&&G(A.scene),T(),A?A.scene:null},async seek(A){H.pause(!0);let z=f[f.length-1];if(!z)return;if(z.scene.score&&z.scene.score.seek(A),z.scene.time){k.timeOverride=A,z.scene.time(A,k),H.step(0);return}k.timeOverride=null;let P=Math.max(0,Math.round(A/er));if(P<k.sceneTick){let{name:Z,data:W}=z;f.pop(),G(z.scene),r.reset();let at=I(Z,W);at&&typeof at.then=="function"&&await at}let Y=P-k.sceneTick;H.step(Y>0?Y:0)},async enterInitial(){let A=I(t.initial,t.initialData);A&&typeof A.then=="function"&&await A,e.t!==void 0?await k.seek(e.t):H.step(0),n&&!k.ready&&typeof n.finishLight=="function"&&!h&&(n.finishLight(),H.step(0)),e.paused&&H.pause(!0)}};return k}fn();var[Ja,Oa]=Wl.size,Bc=ms(Ja,Oa),Kz=Bc.px,fa=$h(Wl,{view:[Ja,Oa],figures:!1}),Qi=t=>t*.5,Ji=t=>t*.75,_l=Ia([5909520,11031576,14711327,16162876,16763274],6),vl=Ia([9075304,13351328,15984336,16775142],5),u1=Ia([10336472,14412542,16317180],3),Tx=Ia([8010514,14256683,16765286,16770142],5),Sx=dr(16757611).map(t=>t*3);Df("plan",jf({colors:fa.colors,ramps:[_l,vl,Tx,u1,...Xf([_l.slice(1,5),vl.slice(1,4)],[Sx],{steps:5,from:0,to:1,fill:[.05,.05,.08],litClamp:.75})]}));var h1=l1(fa.stack.apply({...fa.env,palette:"plan",areas:[],bloom:{halo:0},lights:{dither:.02},sky:{top:[.03,.04,.13],bottom:[.1,.1,.28]},litClamp:.75})),jc=fa.lamps.map((t,e)=>({name:`lamp${e+1}`,...t,color:dr(t.color),kind:"point",intensity:1})),f1=Ia([7227934,14256683,16767392],4),Ex=Ia([1317424,2898022],3),zx=[Ia([9194002,14711609,16763274],4),Ia([7216698,13909358,16752324],4),Ia([1985082,4174463,11069128],4),Ia([7232014,14923013,16771466],4)];function Lx(t){let e=t>>>0;return()=>(e=e*1664525+1013904223>>>0)/4294967296}var ts=[[36,88],[204,88],[36,187],[204,187],[36,286],[204,286],[36,385],[204,385]],Fx={name:"detail",paint(t){let e=Lx(20261219),n=t.layers.mid,r=t.layers.far,a=t.layers.surface;for(let i=0;i<40;i++){let s=Math.floor(e()*230),o=30+Math.floor(e()*60);e()<.5&&ir(r,ro(s,o,3,4),io(),{ramp:f1,body:2,emis:36,occ:0},{z:.93,ztest:!1})}for(let i of[6,176])for(let s=0;s<9;s++)for(let o=0;o<2;o++){if(e()<.45)continue;let l=e()<.55;ir(n,ro(i+o*34+Math.floor(e()*6),84+s*46,11,14),io(),{ramp:l?f1:Ex,body:l?2:1,emis:l?30:0,occ:0},{z:.67,ztest:!1})}ts.forEach(([i,s],o)=>{for(let l=0;l<14;l++){let c=i-23+Math.floor(e()*42),u=s-12+Math.floor(e()*24);ir(a,ro(c,u,4+Math.floor(e()*4),4+Math.floor(e()*3)),io(),{ramp:zx[(o+l)%4],body:1+Math.floor(e()*2),emis:8,occ:0},{z:.52,ztest:!1})}ir(a,ro(i+(i<120?20:-28),s-8,8,16),io(),{ramp:vl,body:3,emis:22,occ:0},{z:.5,ztest:!1})})}},Rx={parts:{fogEye:{ramp:u1,layer:"head",flat:!0}},add(t,e,n){n==="head"&&(t.ellipse(e.headU+e.headR*.42,e.headV+e.headR*.14,2.4,2.8,t.part.fogEye),t.ellipse(e.headU+e.headR*.02,e.headV+e.headR*.2,1.1,1.4,t.part.fogEye))}},Tr=Dd({L:40,girth:.58,coat:_l,belly:vl,dark:_l[0],outline:2757640,legs:.3,snout:.25,headSize:.3,tailW:.09,tailLen:.55,ears:"up",name:"jumi",...Rx}),Be=t=>document.getElementById(t),Go=(t,e)=>e?Math.min(t,e):t;function Ix(){let t=new URLSearchParams(location.search).get("seed");if(t)return parseInt(t,10)||1;let e=new Date(Date.now()+8*3600*1e3);return e.getUTCFullYear()*1e4+(e.getUTCMonth()+1)*100+e.getUTCDate()}var Wo=Ix(),Tn=(new URLSearchParams(location.search).get("mode")||"A").toUpperCase()==="B"?"B":"A",cr=null,es=!1;function d1(){if(!cr)try{cr=new(window.AudioContext||window.webkitAudioContext)}catch{}return cr&&cr.state==="suspended"&&cr.resume(),cr}function ca(t,e,n,r,a,i){if(es||!d1())return;let s=cr.currentTime+(i||0),o=cr.createOscillator(),l=cr.createGain();o.type=n||"square",o.frequency.setValueAtTime(t,s),a&&o.frequency.exponentialRampToValueAtTime(a,s+e),l.gain.setValueAtTime(r||.06,s),l.gain.exponentialRampToValueAtTime(1e-4,s+e),o.connect(l).connect(cr.destination),o.start(s),o.stop(s+e+.02)}function $c(){try{return JSON.parse(localStorage.getItem("nm-ab-stats"))||{}}catch{return{}}}function m1(t){try{localStorage.setItem("nm-ab-stats",JSON.stringify(t))}catch{}}function kl(){let t=$c(),e=t.A||{},n=t.B||{};return`\u4F60\u7684\u7D00\u9304 \u{1F170}\uFE0F ${e.plays||0}\u5C40 \u52DD${e.wins||0} \u6700\u4F73${e.best||0}\u30FB\u{1F171}\uFE0F ${n.plays||0}\u5C40 \u52DD${n.wins||0} \u6700\u4F73${n.best||0}\u30FB\u6295\u7968 \u{1F170}\uFE0F${t.voteA||0} \u{1F171}\uFE0F${t.voteB||0}`}var Ox=Be("chips"),Nx=ts.map(([t,e])=>{let n=document.createElement("div");return n.className="chip",n.style.top=(e-48)/Oa*100+"%",t<120?n.style.left="0.8%":n.style.right="0.8%",n.innerHTML='<div class="nm"></div><div class="st"></div><div class="bar comp"><i></i><b></b></div><div class="bar pat"><i></i></div>',Ox.appendChild(n),{root:n,nm:n.querySelector(".nm"),st:n.querySelector(".st"),comp:n.querySelector(".comp"),compFill:n.querySelector(".comp i"),compMark:n.querySelector(".comp b"),patFill:n.querySelector(".pat i")}}),mn=null,p1=()=>null;function Dx(t){let e=!!t.param("demo",!1)||!!t.param("auto",!1),n=Fh({viewW:Ja,viewH:Oa,seed:Wo});n.setScene({pxW:Ja,pxH:Oa}),n.snap({x:Ja/2,y:Oa/2});let r={cam:n,state:"menu",s:$e.default.createGame(Wo,Tn),life:null,wind:null,lamps:[],keys:{},joy:null,meowQueued:!1,face:1,stride:0,flashT:0,toastT:0,endTimer:-1,endShown:!1,flash(a){let i=Be("flash");i&&(i.textContent=a,i.classList.add("show")),r.flashT=2.2},toast(a){let i=Be("toast");i&&(i.textContent=a,i.classList.add("show")),r.toastT=1.8},sfx(a){let i=r.s,s=a.idx>=0?i.stalls[a.idx]:null;a.type==="meow"?!es&&window.JumiMeow&&JumiMeow.play("boss"):a.type==="shout"&&s?(ca(s.def.freq,.09,"square",.03),ca(s.def.freq*1.25,.09,"square",.03,null,.11)):a.type==="rareStart"&&s?[1,1.25,1.5,2].forEach((o,l)=>ca(s.def.freq*o,.12,"triangle",.06,null,l*.09)):a.type==="rareGot"?(ca(880,.15,"triangle",.08),ca(1320,.25,"triangle",.08,null,.12),r.flash("\u2B50 \u7A00\u6709\u53EB\u8CE3\u9304\u5230\u4E86\uFF01")):a.type==="collected"&&s?(ca(660,.12,"triangle",.07),ca(990,.2,"triangle",.07,null,.1),r.flash(`\u{1F399}\uFE0F \u6536\u5230\u300C${s.def.name}\u300D\uFF01${Go($e.default.collectedCount(i),i.cfg.goalCollect)}/${i.cfg.goalCollect}`)):a.type==="kick"&&s?(ca(160,.35,"sawtooth",.09,60),r.flash(`\u{1F6AB} \u88AB\u300C${s.def.name}\u300D\u8D95\u8D70\u4E86\uFF01\u9304\u97F3\u53D7\u640D (${i.kicks}/${i.cfg.kickLimit})`)):a.type==="coverWarn"?(ca(520,.15,"square",.05),r.flash("\u{1F4E2} \u591C\u5E02\u5EE3\u64AD\u8981\u4F86\u4E86\uFF0C\u6E96\u5099\u55B5\uFF01")):a.type==="coverOn"?(ca(392,.4,"sawtooth",.04,784),r.flash("\u{1F4E2} \u566A\u97F3\u63A9\u8B77\u4E2D\uFF01\u5FEB\u6536\u3001\u5FEB\u55B5\uFF0C\u514D\u8CBB\uFF01")):a.type==="coverOff"?r.flash("\u{1F507} \u5EE3\u64AD\u7D50\u675F\uFF0C\u5B89\u975C\u4E86\u2026\u5C0F\u5FC3\u8010\u5FC3"):a.type==="closeWarn"&&s?(ca(220,.2,"square",.05,180),r.flash(`\u{1F319} \u300C${s.def.name}\u300D\u5FEB\u6253\u70CA\u4E86\uFF01`)):a.type==="closed"&&s?(ca(180,.35,"triangle",.06,90),r.flash(`\u{1F319} \u300C${s.def.name}\u300D\u6253\u70CA\u95DC\u9580\uFF01`)):a.type==="dash"?ca(500,.18,"sawtooth",.04,1100):a.type==="combo"&&(ca(880,.12,"triangle",.07),ca(1174,.18,"triangle",.07,null,.09),r.flash(`\u{1F525} ${a.combo} \u9023\u6536 combo\uFF01\u52A0\u5206\uFF01`))},hud(){let a=r.s;if(!Be("timeHud"))return;let i=Be("timeHud");i.textContent="\u23F0 "+Math.ceil(Math.max(0,a.timeLeft)),i.className="pill"+(a.timeLeft<=10&&r.state==="play"?" warn":""),Be("collectHud").textContent=`\u{1F399}\uFE0F ${Go($e.default.collectedCount(a),a.cfg.goalCollect)}/${a.cfg.goalCollect}`+($e.default.collectedCount(a)>=a.cfg.goalCollect?" \u2713":""),Be("rareHud").textContent=`\u2B50 ${Go($e.default.rareCount(a),a.cfg.goalRare)}${a.cfg.goalRare?"/"+a.cfg.goalRare:""}`+(a.cfg.goalRare&&$e.default.rareCount(a)>=a.cfg.goalRare?" \u2713":""),Be("kickHud").textContent=`\u{1F6AB} ${a.kicks}/${a.cfg.kickLimit}`,Be("scoreHud").textContent="\u{1F3C6} "+$e.default.score(a),Be("noiseFill").style.width=a.noise+"%",Be("banner").textContent=a.mode==="A"?a.coverState==="on"?"\u{1F4E2} \u63A9\u8B77\u4E2D\uFF01\u55B5\u514D\u8CBB\u3001\u6536\u97F3\u52A0\u901F":a.coverState==="warn"?"\u{1F4E2} \u5EE3\u64AD\u8981\u4F86\u4E86\uFF0C\u8DD1\u4F4D\uFF01":"":a.combo>1?`\u{1F525} ${a.combo} \u9023\u6536 combo \u4E2D\uFF01`:"";let s=Be("meowBtn");s&&(s.disabled=r.state!=="play"||a.meowCd>0);let o=null;a.stalls.forEach((u,f)=>{let m=Nx[f];m.nm.textContent=u.def.name;let p=u.closeAt>0&&!u.locked&&u.completeness<a.cfg.collectAt;m.st.textContent=u.closed?"\u{1F319} \u6253\u70CA\u4E86":u.locked?"\u{1F6AB} \u88AB\u8D95\u9396\u6524":u.rare?"\u2B50 \u7A00\u6709\u5DF2\u9304":u.completeness>=a.cfg.collectAt?"\u2713 \u5DF2\u6536\u5230":p?`\u{1F319} ${Math.max(0,u.closeAt-a.t).toFixed(0)}\u79D2\u5F8C\u6253\u70CA`:u.rareTimer>0?`\u2B50 \u7A00\u6709\u7A97 ${u.rareTimer.toFixed(1)}s \u5F85\u6EFF\uFF01`:`\u5B8C\u6574 ${Math.floor(u.completeness)}%`,m.st.style.color=p&&u.closeAt-a.t<=3?"#ff8a8a":"",m.compFill.style.width=u.completeness+"%",m.compMark.style.left=a.cfg.collectAt+"%",m.comp.classList.toggle("done",u.completeness>=a.cfg.collectAt),m.patFill.style.width=Math.max(0,u.patience)+"%",m.patFill.style.background=u.patience>50?"#7be382":u.patience>25?"#ffb347":"#e63946",m.root.classList.toggle("active",f===a.activeIdx&&r.state==="play"),m.root.classList.toggle("locked",u.locked),m.root.classList.toggle("rare",u.rareTimer>0),u.bubbleT>0&&u.bubble&&(!o||u.bubbleT>o.bubbleT)&&(o=u)});let l=Be("ring");if(a.activeIdx>=0&&r.state==="play"){let u=a.stalls[a.activeIdx];l.style.display="block",l.style.left=Qi(u.x)/Ja*100+"%",l.style.top=Ji(u.y)/Oa*100+"%"}else l.style.display="none";let c=Be("bubble");o&&r.state==="play"?(c.style.display="block",c.textContent=o.bubble,c.style.left=Math.max(18,Math.min(82,Qi(o.x)/Ja*100))+"%",c.style.top=(Ji(o.y)-66)/Oa*100+"%"):c.style.display="none"},applyModeUi(){Be("modeHud").textContent=Tn+"\u30FB"+$e.default.MODES[Tn].name,Be("hint").textContent=Tn==="A"?"\u{1F399}\uFE0F\u62D6\u8FD1\u6524\u4F4D\u6536\u97F3\u30FB\u{1F4E2}\u7A97\u53E3\u5167\u55B5\uFF01\u50AC\u7A00\u6709":"\u{1F319}\u5148\u6536\u5FEB\u6253\u70CA\u7684\u30FB\u55B5\uFF01\u66B4\u885D\u52A0\u901F",Be("meowBtn").textContent=Tn==="B"?"\u55B5\u885D\uFF01":"\u55B5\uFF01",Be("seedTxt").textContent="\u{1F4C5}"+Wo},start(a){(a==="A"||a==="B")&&(Tn=a),d1(),r.s=$e.default.createGame(Wo,Tn),r.state="play",r.endShown=!1,r.endTimer=-1,r.flashT=0,r.applyModeUi(),Be("startOv")?.classList.add("hidden"),Be("endOv")?.classList.add("hidden"),r.hud()},endGame(){if(r.endShown)return;r.endShown=!0,r.state="end";let a=r.s;try{window.JumiPlay?.complete()}catch{}let i,s;a.win?(i=`\u{1F389} \u6536\u6EFF\u5566\uFF01\u6A21\u5F0F${Tn}\u7562\u696D\uFF01`,s=`${$e.default.collectedCount(a)} \u7A2E\u53EB\u8CE3\uFF0B${$e.default.rareCount(a)} \u7A2E\u7A00\u6709\uFF0C\u9084\u5269 ${Math.ceil(a.timeLeft)} \u79D2\u3002\u7117\u7C73\u7684\u6536\u97F3\u5E36\u662F\u4ECA\u665A\u6700\u5435\u7684\u5BF6\u85CF\uFF0C\u55B5\uFF01`):a.reason==="kicks"?(i="\u{1F6AB} \u88AB\u8D95\u592A\u591A\u6B21\uFF0C\u6536\u6524\uFF01",s=`\u6B7B\u56E0\uFF1A\u88AB\u6524\u8CA9\u8D95\u4E86 ${a.kicks} \u6B21\uFF08\u4E0A\u9650 ${a.cfg.kickLimit}\uFF09\uFF0C\u806F\u5408\u628A\u7117\u7C73\u8ACB\u51FA\u591C\u5E02\u3002\u592A\u8CAA\u5FC3\u3001\u55B5\u592A\u5147\uFF0C\u4E0B\u6B21\u770B\u8010\u5FC3\u689D\u5148\u64A4\u3002\u6536\u5230 ${Go($e.default.collectedCount(a),a.cfg.goalCollect)}/${a.cfg.goalCollect} \u7A2E\u3002`):a.reason==="closed"?(i="\u{1F319} \u6524\u90FD\u95DC\u4E86\uFF0C\u4F86\u4E0D\u53CA",s=`\u6B7B\u56E0\uFF1A\u80FD\u6536\u7684\u6524\u4E0D\u5920\u4E86\u3002\u6536\u5230 ${Go($e.default.collectedCount(a),a.cfg.goalCollect)}/${a.cfg.goalCollect} \u7A2E\u3001\u7A00\u6709 ${$e.default.rareCount(a)} \u7A2E\u3002${Tn==="B"?"\u5148\u6536\u5FEB\u6253\u70CA\u7684\u6524\uFF0C\u55B5\u885D\u8D95\u8DEF\uFF01":"\u88AB\u8D95\u9396\u6524\u592A\u591A\uFF0C\u9304\u97F3\u90FD\u53D7\u640D\u4E86\u3002"}`):(i="\u23F0 30\u79D2\u5230\uFF0C\u591C\u5E02\u6253\u70CA",s=`\u6B7B\u56E0\uFF1A\u6642\u9593\u5230\u3002\u6536\u5230 ${Go($e.default.collectedCount(a),a.cfg.goalCollect)}/${a.cfg.goalCollect} \u7A2E\u3001\u7A00\u6709 ${$e.default.rareCount(a)} \u7A2E\u3002\u5DEE\u4E00\u9EDE\u9EDE\u2014\u2014${Tn==="A"?"\u6C92\u7B49\u5230\u63A9\u8B77\u7A97\u53E3\u5C31\u786C\u55B5\uFF1F":"\u8DEF\u7DDA\u9806\u5E8F\u6392\u932F\u4E86\uFF1F"}\u518D\u901B\u4E00\u6B21\uFF0C\u55B5\u3002`),Be("endTitle").textContent=i,Be("endTxt").textContent=s+`\uFF08\u88AB\u8D95 ${a.kicks} \u6B21\uFF0C\u55B5\u4E86 ${a.meows} \u8072${a.maxCombo>1?"\uFF0C\u6700\u9AD8 "+a.maxCombo+" \u9023\u6536":""}\uFF09`,Be("finalScore").textContent=$e.default.score(a),Be("switchBtn").textContent="\u63DB\u6A21\u5F0F"+(Tn==="A"?"B \u51CC\u6668\u66B4\u885D":"A \u566A\u97F3\u63A9\u8B77")+"\u73A9",Be("endOv")?.classList.remove("hidden");let o=$c();o[Tn]=o[Tn]||{plays:0,wins:0,best:0},o[Tn].plays++,a.win&&o[Tn].wins++,o[Tn].best=Math.max(o[Tn].best,$e.default.score(a)),m1(o),Be("statsTxt").textContent=kl(),Be("voteTxt").textContent=kl(),r.hud()},input(){if(e&&r.state==="play")return qc(r.s);let a=0,i=0,s=r.keys;if((s.a||s.arrowleft)&&(a-=1),(s.d||s.arrowright)&&(a+=1),(s.w||s.arrowup)&&(i-=1),(s.s||s.arrowdown)&&(i+=1),r.joy){let l=r.joy.cur.x-r.joy.start.x,c=r.joy.cur.y-r.joy.start.y,u=Math.hypot(l,c);u>8&&(a=l/Math.max(u,40),i=c/Math.max(u,40))}let o={mx:a,my:i,meow:r.meowQueued};return r.meowQueued=!1,o},reset(){r.wind=Ks({x:Bc.len(10),gust:Bc.len(16),seed:Wo}),h1.areas.length=0,r.life=ld({wind:r.wind,events:t.events,collider:_d({}),view:[Ja,Oa],seed:Wo,layers:fa.stack}),r.lamps=fa.lamps.map((a,i)=>r.life.add(cc({x:a.x,y:a.y,color:jc[i].color,intensity:.38,radius:a.radius,model:"steady",soft:!0,important:i<4,name:jc[i].name,...i<4?{fixture:"lantern"}:{}}))),r.applyModeUi(),r.hud()},step(a){let i=r.s;if(r.flashT>0&&(r.flashT-=a,r.flashT<=0&&Be("flash")?.classList.remove("show")),r.toastT>0&&(r.toastT-=a,r.toastT<=0&&Be("toast")?.classList.remove("show")),r.life?.update(a,r.cam),r.state!=="play")return;let s=r.input(),o=i.px,l=i.py;$e.default.step(i,s,a),i.events.forEach(f=>r.sfx(f));let c=Math.hypot(Qi(i.px-o),Ji(i.py-l));r.stride=(r.stride+c/26)%1,r.moving=c>.05,s.mx>.2?r.face=1:s.mx<-.2?r.face=-1:i.activeIdx>=0&&(r.face=i.stalls[i.activeIdx].x<i.px?-1:1);let u=i.coverState==="on"?.72:i.coverState==="warn"?.52:.38;r.lamps.forEach(f=>{f&&(f.intensity=u)}),r.hud(),i.over&&r.endTimer<0&&(r.flash(i.win?"\u{1F389} \u6536\u6EFF\u5566\uFF01":i.reason==="kicks"?"\u{1F6AB} \u88AB\u8D95\u51FA\u591C\u5E02\u4E86\u2026":"\u23F0 \u591C\u5E02\u6253\u70CA\u2026"),r.endTimer=1.4),r.endTimer>=0&&(r.endTimer-=a,r.endTimer<0&&r.endGame())}};return r.reset(),e&&r.start(Tn),r}function qc(t){let e=t.cfg,n=f=>({x:f.x<$e.default.W/2?f.x+62:f.x-62,y:f.y}),r=t.stalls.findIndex(f=>f.rareTimer>0),a=1e9;r<0&&(t.stalls.forEach((f,m)=>{if(f.locked||f.completeness>=e.collectAt+3)return;let p=Math.hypot(f.x-t.px,f.y-t.py);f.closeAt>0&&(p-=Math.max(0,30-(f.closeAt-t.t))*22),p<a&&(a=p,r=m)}),r<0&&t.stalls.forEach((f,m)=>{if(f.locked||f.rare||f.completeness>=92)return;let p=Math.hypot(f.x-t.px,f.y-t.py)-f.patience;p<a&&(a=p,r=m)}));let i={mx:0,my:0,meow:!1};if(r<0)return i;let s=t.stalls[r];if(s.patience<22&&!(s.rareTimer>0&&s.rareTimer<.7)){let f=$e.default.W/2-t.px,m=s.y-t.py,p=Math.hypot(f,m)||1;return i.mx=f/p,i.my=m/p,i}let o=n(s),l=o.x-t.px,c=o.y-t.py,u=Math.hypot(l,c);return u>6&&(i.mx=l/u,i.my=c/u),t.mode==="A"?i.meow=t.activeIdx===r&&!s.rare&&s.rareTimer<=0&&$e.default.rareCount(t)<e.goalRare&&s.completeness>=15&&s.patience>35&&($e.default.coverNow(t)||t.timeLeft<6):i.meow=u>150&&t.activeIdx<0,i}function Cx(t){let e=zh({layers:fa.stack.layers,stages:[...fa.stages,Fx],view:[Ja,Oa],size:fa.size,seed:fa.seed}),n=Dx(t);mn=n,p1=()=>n.life?.stats;let r=Dn({z:.42,emis:110,emisGI:0}),a=Dn({z:.45,emis:75,emisGI:0}),i=Dn({z:.45,emis:0,emisGI:0}),s=Dn({z:.4,emis:60,emisGI:0});return{camera:n.cam,enter(){t.renderer.setEnvironment(h1),t.renderer.preloadPalette("plan"),t.setLayers(e),t.renderer.setAutoQuality?.(!0)},update(o){n.step(o)},time(o){n.start(Tn);for(let l=0,c=Math.round(o/er);l<c;l++){let u=qc(n.s);$e.default.step(n.s,u,er),n.s.events.length=0}n.hud()},render(o){let l=n.s,c=o.time;n.life.draw(o.batch,0,o.camera),l.stalls.forEach((x,_)=>{let[w,g]=ts[_],v=parseInt(x.def.color.slice(1),16);if(o.batch.style(x.locked?i:a),o.batch.rect(w-25,g-58,50,13,x.locked?2763320:x.rareTimer>0?16770142:v),o.batch.rect(w-25,g-58,50,3,x.locked?3816010:16774102),x.closed){o.batch.style(i);for(let h=0;h<4;h++)o.batch.rect(w-30,g-24+h*16,60,7,2302767)}}),[64,163,262,361].forEach((x,_)=>{let w=Math.round(Math.sin(c*1.6+_*1.7)*2);o.batch.style(i);for(let g=66;g<=174;g+=4){let v=(g-66)/108,h=x+Math.round(Math.sin(v*Math.PI)*10)+w;o.batch.rect(g,h,4,1,1709094)}o.batch.style(r);for(let g=0;g<=8;g++){let v=70+g*12.5,h=(v-66)/108,d=x+Math.sin(h*Math.PI)*10+w,M=(g+_)%3===0?16747627:(g+_)%3===1?16765286:16757611;o.batch.rect(Math.round(v)-1,Math.round(d)+1,2,2,3811870),o.batch.ellipse(Math.round(v),Math.round(d)+6,3,4,0,l.coverState==="on"?16774102:M)}}),o.batch.style(s),ts.forEach(([x,_],w)=>{if(!l.stalls[w].locked)for(let g=0;g<3;g++){let v=(c*.35+w*.37+g*.33)%1;o.batch.ellipse(x-12+g*12+Math.round(Math.sin(c*2+g)*2),_+10-Math.round(v*22),3,2,0,14412542)}});let u=Math.round(Qi(l.px)),f=Math.round(Ji(l.py));if(l.activeIdx>=0&&n.state==="play"){let x=l.stalls[l.activeIdx];o.batch.style(s);for(let _=0;_<12;_++){let w=Math.round((x.rareTimer>0?9:5)*Math.abs(Math.sin(c*9+_*1.3))*(.4+x.completeness/120))+1;o.batch.rect(u-22+_*4,f-34-w,2,w*2,16765286)}}if(l.dashT>0){o.batch.style(s);for(let x=0;x<4;x++)o.batch.rect(u-n.face*(24+x*10),f-16+x*8,14,2,16765286)}Tr.pose.mode=n.moving&&n.state==="play"?"walk":"stand",Tr.pose.stride=n.stride%1,Tr.pose.turn=n.face,Tr.pose.tail=Math.sin(c*3.2)*.7,Tr.pose.head=l.activeIdx>=0?.35:.1,Tr.pose.ear=l.meowCd>l.cfg.meowCd-.25?1:0,Tr.pose.breath=Math.sin(c*2.4),Tr.build(),Tr.draw(o,u,f+14,On.ACTOR,"jumi"),o.batch.style(i);let m=u+n.face*20,p=f-6;o.batch.line(u+n.face*12,f+4,m,p,2,2763320),o.batch.ellipse(m,p-3,4,5,0,4868696),l.activeIdx>=0&&n.state==="play"&&(o.batch.style(r),o.batch.rect(m-1,p-5,2,2,15087942)),n.life.draw(o.batch,1),n.life.drawFx(o.fx),n.life.lights(o)},inspect(){let o=n.s;return{state:n.state,mode:o.mode,t:+o.t.toFixed(1),timeLeft:Math.ceil(o.timeLeft),collected:$e.default.collectedCount(o),rare:$e.default.rareCount(o),kicks:o.kicks,score:$e.default.score(o),cover:o.coverState,active:o.activeIdx,over:o.over,win:o.win,reason:o.reason,warnings:[...fa.warnings,...n.life?.warnings||[]],lamps:fa.lamps.length,regions:fa.regions.length,life:{...n.life?.stats||{}}}},boxes(){let o=n.s;return[{name:"jumi",role:"hero",x:Qi(o.px)-22,y:Ji(o.py)-22,w:44,h:38},...ts.map(([l,c],u)=>({name:"stall"+u,x:l-35,y:c-58,w:70,h:100}))]}}}var Gc=document.getElementById("view");function x1(){let t=Gc.getBoundingClientRect(),e=window.devicePixelRatio||1;return Math.max(.1,Math.min(t.width*e/Ja,t.height*e/Oa))}var y1=await c1({canvas:Gc,width:Ja,height:Oa,seed:fa.seed,scenes:{level:Cx},initial:"level",input:{preset:"platformer"},rendererOptions:{depth:fa.stack.depth,quality:"low",letterbox:[.03,.02,.08],scale:x1()},audio:{manifest:{},storageKey:"night-market.audio"}}),Uc=globalThis.__px;Uc&&(Uc.life=()=>p1(),Uc.lights=()=>jc);y1.start();Gc.focus();var Al=()=>y1.renderer.setScale(x1());addEventListener("resize",Al);addEventListener("orientationchange",()=>setTimeout(Al,60));window.visualViewport?.addEventListener("resize",Al);Al();var ns=Be("stage");function Xc(t){let e=ns.getBoundingClientRect();return{x:(t.clientX-e.left)/e.width*$e.default.W,y:(t.clientY-e.top)/e.height*$e.default.H}}ns.addEventListener("pointerdown",t=>{t.target.closest("button,a,.overlay")||(mn.joy={start:Xc(t),cur:Xc(t)},ns.setPointerCapture?.(t.pointerId))});ns.addEventListener("pointermove",t=>{mn.joy&&(mn.joy.cur=Xc(t))});["pointerup","pointercancel"].forEach(t=>ns.addEventListener(t,()=>{mn.joy=null}));addEventListener("keydown",t=>{mn.keys[t.key.toLowerCase()]=!0,t.key===" "&&(mn.meowQueued=!0,t.preventDefault())});addEventListener("keyup",t=>{mn.keys[t.key.toLowerCase()]=!1});Be("meowBtn").addEventListener("pointerdown",t=>{t.preventDefault(),mn.meowQueued=!0});Be("muteBtn").addEventListener("click",function(){es=!es,this.textContent=es?"\u{1F507}":"\u{1F50A}"});Be("startA").addEventListener("click",()=>mn.start("A"));Be("startB").addEventListener("click",()=>mn.start("B"));Be("againBtn").addEventListener("click",()=>mn.start(Tn));Be("switchBtn").addEventListener("click",()=>mn.start(Tn==="A"?"B":"A"));["A","B"].forEach(t=>Be("vote"+t).addEventListener("click",()=>{let e=$c();e["vote"+t]=(e["vote"+t]||0)+1,m1(e),Be("voteTxt").textContent=kl(),mn.toast(`\u6295\u7968\u6536\u5230\uFF1A\u6A21\u5F0F${t}\uFF01`)}));Be("shareBtn").addEventListener("click",async()=>{let t=mn.s,e=`\u591C\u5E02\u6536\u97F3\u6230\u6A21\u5F0F${Tn}\uFF1A\u6211\u6536\u5230 ${$e.default.collectedCount(t)} \u7A2E\u53EB\u8CE3\uFF0B\u7A00\u6709 ${$e.default.rareCount(t)} \u7A2E\uFF0C${$e.default.score(t)} \u5206\uFF0C${t.win?"\u6536\u6EFF\u7562\u696D":"\u88AB\u591C\u5E02\u6253\u6557"}\uFF08\u88AB\u8D95 ${t.kicks} \u6B21\uFF09\u3002\u4F60\u6562\u5728\u5EE3\u64AD\u63A9\u8B77\u5916\u786C\u55B5\u55CE\uFF1F`;try{if(window.JumiShare){let n=await JumiShare.share({text:e,medium:"endcard",campaign:"night-market"});mn.toast(n==="cancelled"?"\u6C92\u5206\u4EAB\u4E5F\u6C92\u95DC\u4FC2":"\u6230\u5831\u9001\u51FA\u53BB\u4E86")}else await navigator.clipboard.writeText(e+" https://jumi-games.pages.dev/games/night-market/?utm_source=share&utm_medium=endcard&utm_campaign=night-market"),mn.toast("\u6230\u5831\u8907\u88FD\u597D\u4E86")}catch{mn.toast("\u5206\u4EAB\u5931\u6557\uFF0C\u518D\u8A66\u4E00\u6B21")}});Be("statsTxt").textContent=kl();window.JumiBoard&&JumiBoard.init({game:"night-market",mount:"#endOv",before:"#boardMount",score:()=>$e.default.score(mn.s)});window.__NM={state:()=>mn.s,start:t=>mn.start(t),autoplay(t){mn.start(t||Tn);let e=0;for(;!mn.s.over&&e++<1800;)$e.default.step(mn.s,qc(mn.s),1/30),mn.s.events.length=0;mn.endGame();let n=mn.s;return{mode:n.mode,win:n.win,score:$e.default.score(n),kicks:n.kicks,collected:$e.default.collectedCount(n),rare:$e.default.rareCount(n),reason:n.reason,time:n.t,endText:Be("endTxt")?.textContent||""}}};
