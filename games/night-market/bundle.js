var i1=Object.create;var N0=Object.defineProperty;var s1=Object.getOwnPropertyDescriptor;var l1=Object.getOwnPropertyNames;var c1=Object.getPrototypeOf,f1=Object.prototype.hasOwnProperty;var Qe=(t,e,n)=>()=>{if(n)throw n[0];try{return t&&(e=t(t=0)),e}catch(r){throw n=[r],r}};var u1=(t,e)=>()=>{try{return e||t((e={exports:{}}).exports,e),e.exports}catch(n){throw e=0,n}},h1=(t,e)=>{for(var n in e)N0(t,n,{get:e[n],enumerable:!0})},d1=(t,e,n,r)=>{if(e&&typeof e=="object"||typeof e=="function")for(let a of l1(e))!f1.call(t,a)&&a!==n&&N0(t,a,{get:()=>e[a],enumerable:!(r=s1(e,a))||r.enumerable});return t};var m1=(t,e,n)=>(n=t!=null?i1(c1(t)):{},d1(e||!t||!t.__esModule?N0(n,"default",{value:t,enumerable:!0}):n,t));var Wc=u1((Gc,os)=>{(function(t,e){typeof os=="object"&&os.exports?os.exports=e():t.NMLogic=e()})(typeof self<"u"?self:Gc,function(){"use strict";for(var t=480,e=640,n=98,r=120,a=300,o=8,s={A:{id:"A",name:"\u566A\u97F3\u63A9\u8B77",time:30,goalCollect:6,goalRare:2,kickLimit:3,speed:255,recordRate:28,collectAt:72,drainBase:6.5,drainCurve:220,meowCd:1.2,meowCost:26,meowNoise:30,rareWindow:2.2,coverRecordMul:1.7,coverDrainMul:.3},B:{id:"B",name:"\u51CC\u6668\u66B4\u885D",time:30,goalCollect:7,goalRare:0,kickLimit:2,speed:320,recordRate:30,collectAt:68,drainBase:9,drainCurve:260,meowCd:2.5,meowCost:6,meowNoise:8,rareWindow:0,dashMul:1.9,dashTime:.9,comboWindow:7,comboBonus:40,closeTimes:[6,10,14,18,22]}},i=[{id:"chicken",name:"\u9E79\u9165\u96DE",color:"#e07b39",freq:330,shout:"\u9E79\u9165\u96DE\uFF01\u73FE\u70B8\u7684\u5594\uFF01",rareShout:"\u9E79\u9165\u96DE\uFF5E\u4E5D\u5C64\u5854\u591A\u4E00\u9EDE\u5566\uFF01"},{id:"boba",name:"\u73CD\u5976",color:"#c98bb9",freq:392,shout:"\u73CD\u73E0\u5976\u8336\uFF5E\u534A\u7CD6\u53BB\u51B0\uFF01",rareShout:"\u73CD\u5976\uFF01\u73CD\u73E0\u525B\u716E\u597D Q \u7684\u5594\uFF01"},{id:"balloon",name:"\u5C04\u6C23\u7403",color:"#4aa3df",freq:440,shout:"\u5C04\u6C23\u7403\uFF01\u5341\u767C\u4E94\u5341\uFF01",rareShout:"\u5C04\u6C23\u7403\uFF01\u7834\u4E94\u9846\u9001\u5927\u5A03\u5A03\uFF01"},{id:"goldfish",name:"\u6488\u91D1\u9B5A",color:"#e05252",freq:494,shout:"\u6488\u91D1\u9B5A\uFF5E\u7D19\u7DB2\u4E0D\u7834\uFF01",rareShout:"\u6488\u91D1\u9B5A\uFF01\u6488\u5230\u5E7E\u96BB\u5E36\u5E7E\u96BB\uFF01"},{id:"tofu",name:"\u81ED\u8C46\u8150",color:"#8a9a5b",freq:262,shout:"\u81ED\u8C46\u8150\uFF01\u8D8A\u81ED\u8D8A\u9999\uFF01",rareShout:"\u81ED\u8C46\u8150\uFF5E\u6CE1\u83DC\u81EA\u5DF1\u52A0\u5230\u6EFF\uFF01"},{id:"tanghulu",name:"\u7CD6\u846B\u8606",color:"#d43d6e",freq:523,shout:"\u7CD6\u846B\u8606\uFF01\u51B0\u7CD6\u7684\u5594\uFF01",rareShout:"\u7CD6\u846B\u8606\uFF5E\u8349\u8393\u7684\u5269\u6700\u5F8C\u4E00\u4E32\uFF01"},{id:"ring",name:"\u5957\u5708\u5708",color:"#3fb27f",freq:370,shout:"\u5957\u5708\u5708\uFF01\u5957\u5230\u5C31\u5E36\u8D70\uFF01",rareShout:"\u5957\u5708\u5708\uFF01\u6700\u5F8C\u4E00\u6392\u5927\u734E\u5594\uFF01"},{id:"corn",name:"\u70E4\u7389\u7C73",color:"#e3b505",freq:294,shout:"\u70E4\u7389\u7C73\uFF01\u91AC\u5237\u4E09\u5C64\uFF01",rareShout:"\u70E4\u7389\u7C73\uFF5E\u70AD\u706B\u73FE\u70E4\u7B49\u4E00\u4E0B\u5594\uFF01"}],l=[],c=0;c<4;c++)l.push({x:72,y:118+c*132}),l.push({x:408,y:118+c*132});function u(h){var d=h>>>0;return function(){d|=0,d=d+1831565813|0;var y=Math.imul(d^d>>>15,1|d);return y=y+Math.imul(y^y>>>7,61|y)^y,((y^y>>>14)>>>0)/4294967296}}function f(h,d){for(var y=h.slice(),x=y.length-1;x>0;x--){var T=Math.floor(d()*(x+1)),U=y[x];y[x]=y[T],y[T]=U}return y}function m(h,d){var y=s[d]||s.A,x=u((h||1)*31+(y.id==="B"?7:3)),T=f(i,x),U=T.map(function(V,W){return{def:V,x:l[W].x,y:l[W].y,completeness:0,patience:100,patienceMul:.78+x()*.62,locked:!1,closed:!1,rare:!1,rareTimer:0,shoutTimer:x()*1.6,bubble:"",bubbleT:0,closeAt:-1,closeWarned:!1}});if(y.id==="B"){var F=f(U.map(function(V,W){return W}),x);y.closeTimes.forEach(function(V,W){U[F[W]].closeAt=V})}var G=[];return y.id==="A"&&[5,13,21].forEach(function(V){var W=V+(x()*2-1);G.push({start:W,end:W+3.5,warned:!1,started:!1})}),{seed:h,mode:y.id,cfg:y,t:0,timeLeft:y.time,px:t/2,py:e-140,stun:0,dashT:0,noise:0,kicks:0,meows:0,meowCd:0,stalls:U,activeIdx:-1,rng:x,coverWindows:G,coverState:"off",combo:0,maxCombo:0,lastCollectT:-99,scoreBonus:0,over:!1,win:!1,reason:"",events:[]}}function p(h){return h.stalls.filter(function(d){return d.completeness>=h.cfg.collectAt}).length}function M(h){return h.stalls.filter(function(d){return d.rare}).length}function b(h){var d=0;h.stalls.forEach(function(x){d+=Math.floor(x.completeness)*(x.rare?2:1)});var y=d+h.scoreBonus-h.kicks*r;return h.win&&(y+=a+Math.floor(h.timeLeft)*o),Math.max(0,y)}function w(h){var d=-1,y=1e9;return h.stalls.forEach(function(x,T){if(!x.locked){var U=Math.hypot(x.x-h.px,x.y-h.py);U<y&&(y=U,d=T)}}),{idx:d,dist:y}}function g(h){return h.coverState==="on"}function _(h,d,y){if(h.over)return h;var x=h.cfg;if(h.events.length=0,h.t+=y,h.timeLeft-=y,h.meowCd>0&&(h.meowCd-=y),h.stun>0&&(h.stun-=y),h.dashT>0&&(h.dashT-=y),h.noise=Math.max(0,h.noise-9*y),x.id==="A"){var T="off";h.coverWindows.forEach(function(S){h.t>=S.start&&h.t<S.end?(T="on",S.started||(S.started=!0,h.events.push({type:"coverOn",idx:-1}))):h.t>=S.start-1.2&&h.t<S.start&&(T!=="on"&&(T="warn"),S.warned||(S.warned=!0,h.events.push({type:"coverWarn",idx:-1})))}),h.coverState==="on"&&T!=="on"&&h.events.push({type:"coverOff",idx:-1}),h.coverState=T}if(x.id==="B"&&h.stalls.forEach(function(S,nt){S.closeAt<0||S.locked||(!S.closeWarned&&h.t>=S.closeAt-3&&S.completeness<x.collectAt&&(S.closeWarned=!0,h.events.push({type:"closeWarn",idx:nt})),h.t>=S.closeAt&&S.completeness<x.collectAt&&(S.locked=!0,S.closed=!0,S.rareTimer=0,S.bubble="\u6253\u70CA\u5566\uFF01\u660E\u5929\u518D\u4F86\uFF01",S.bubbleT=2,h.events.push({type:"closed",idx:nt})))}),h.stun<=0&&d){var U=d.mx||0,F=d.my||0,G=Math.hypot(U,F);G>1&&(U/=G,F/=G);var V=x.speed*(h.dashT>0?x.dashMul:1);h.px=Math.max(26,Math.min(t-26,h.px+U*V*y)),h.py=Math.max(64,Math.min(e-26,h.py+F*V*y))}h.stalls.forEach(function(S){var nt=h.px-S.x,H=h.py-S.y;Math.abs(nt)<60&&Math.abs(H)<54&&(60-Math.abs(nt)<54-Math.abs(H)?h.px=S.x+(nt>=0?60:-60):h.py=S.y+(H>=0?54:-54))}),h.px=Math.max(36,Math.min(t-36,h.px)),h.py=Math.max(64,Math.min(e-26,h.py));var W=w(h);if(h.activeIdx=W.idx>=0&&W.dist<=n?W.idx:-1,d&&d.meow&&h.meowCd<=0&&h.stun<=0)if(h.meowCd=x.meowCd,h.meows++,h.events.push({type:"meow",idx:h.activeIdx}),x.id==="B")h.dashT=x.dashTime,h.events.push({type:"dash",idx:h.activeIdx}),h.activeIdx>=0&&(h.noise=Math.min(100,h.noise+x.meowNoise),h.stalls[h.activeIdx].patience-=x.meowCost);else if(h.activeIdx>=0){var D=h.stalls[h.activeIdx],Z=g(h);Z||(h.noise=Math.min(100,h.noise+x.meowNoise),D.patience-=x.meowCost,h.stalls.forEach(function(S,nt){nt!==h.activeIdx&&!S.locked&&Math.hypot(S.x-D.x,S.y-D.y)<150&&(S.patience-=2.5)})),!D.rare&&D.rareTimer<=0?(D.rareTimer=x.rareWindow,D.bubble=D.def.rareShout,D.bubbleT=x.rareWindow,h.events.push({type:"rareStart",idx:h.activeIdx})):(D.bubble="\u55B5\u4EC0\u9EBC\u5566\uFF01",D.bubbleT=1.2)}else h.noise=Math.min(100,h.noise+10);h.stalls.forEach(function(S,nt){if(S.bubbleT>0&&(S.bubbleT-=y),!S.locked)if(nt===h.activeIdx){var H=x.recordRate*(1-S.completeness/150);S.rareTimer>0&&(H*=1.5),g(h)&&(H*=x.coverRecordMul);var A=S.completeness;S.completeness=Math.min(100,S.completeness+H*y),A<x.collectAt&&S.completeness>=x.collectAt&&(h.events.push({type:"collected",idx:nt}),x.id==="B"&&(h.combo=h.t-h.lastCollectT<=x.comboWindow?h.combo+1:1,h.maxCombo=Math.max(h.maxCombo,h.combo),h.combo>1&&(h.scoreBonus+=x.comboBonus*(h.combo-1),h.events.push({type:"combo",idx:nt,combo:h.combo})),h.lastCollectT=h.t)),x.id==="B"&&!S.rare&&S.completeness>=95&&(S.rare=!0,h.events.push({type:"rareGot",idx:nt}));var k=(x.drainBase+S.completeness*S.completeness/x.drainCurve)*S.patienceMul*(1+h.noise/45);g(h)&&(k*=x.coverDrainMul),S.patience-=k*y,S.shoutTimer-=y,S.shoutTimer<=0&&(S.shoutTimer=1.7,S.bubbleT<=0&&(S.bubble=S.def.shout,S.bubbleT=1.3),h.events.push({type:"shout",idx:nt})),S.rareTimer>0&&(S.rareTimer-=y,S.rareTimer<=0&&!S.rare&&(S.rare=!0,h.events.push({type:"rareGot",idx:nt})))}else S.patience=Math.min(100,S.patience+5*y),S.rareTimer>0&&(S.rareTimer=0)}),h.stalls.forEach(function(S,nt){!S.locked&&S.patience<=0&&(S.locked=!0,S.patience=0,S.rareTimer=0,S.completeness=Math.min(S.completeness,x.collectAt-15),S.rare=!1,S.bubble="\u8D70\u958B\u5566\uFF01\u5435\u6B7B\u4E86\uFF01",S.bubbleT=2,h.kicks++,h.noise=Math.min(100,h.noise+10),h.px=t/2,h.stun=.8,h.events.push({type:"kick",idx:nt}))});var C=h.stalls.filter(function(S){return!S.locked&&S.completeness<x.collectAt}).length;return p(h)>=x.goalCollect&&M(h)>=x.goalRare?(h.over=!0,h.win=!0,h.reason="collect"):h.kicks>=x.kickLimit?(h.over=!0,h.win=!1,h.reason="kicks"):h.timeLeft<=0&&(h.timeLeft=0,h.over=!0,h.win=!1,h.reason=p(h)+C<x.goalCollect?"closed":"time"),h.over&&h.events.push({type:"over",idx:-1}),h}return{W:t,H:e,MODES:s,RECORD_RADIUS:n,STALL_DEFS:i,createGame:m,step:_,score:b,collectedCount:p,rareCount:M,nearestStall:w,coverNow:g}})});function ss(t,e,n){t=Math.max(1,Math.round(+t||0)),e=Math.max(1,Math.round(+e||0));let r=n!==void 0&&n>0?+n:Math.min(t,e)/360,a=`${t}x${e}@${r}`,o=is.get(a);if(o)return o;let s=t*e/230400;return o=Object.freeze({w:t,h:e,k:r,area:s,px:(i,l=1)=>i===0?0:Math.sign(i)*Math.max(l,Math.round(Math.abs(i)*r)),len:i=>i*r,count:(i,l=1)=>Math.max(l,Math.round(i*s)),fx:i=>Math.round(i*t),fy:i=>Math.round(i*e)}),is.size>64&&is.clear(),is.set(a,o),o}function ls(t,e,n){let r=ss(t,e,n);if(!da[1]&&da[0]>0&&r.k!==1&&!da[2]){da[2]=1;let a=`setFrame(${r.w}, ${r.h}): the frame was asked ${da[0]} time(s) before it was set, and answered 640 \xD7 360 (unit 1): whatever was built then (kits, figures, feel tables at a module's top level) took its size DEFAULTS at that size and keeps them; this frame's unit is ${Math.round(r.k*1e3)/1e3}. Call setFrame(w, h) FIRST in the module (createApp calls it too, but only when it runs)`;y1.push(a),typeof console<"u"&&console.warn(`[pixelcore] ${a}`)}return da[1]=1,Gn=r,Gn}function kn(){return da[1]||da[0]++,Gn}function Vc(){return Gn}function ge(t){if(t==null)return da[1]||da[0]++,Gn;if(typeof t=="number")return t>0?ss(Gn.w,Gn.h,t):Gn;if(Array.isArray(t)||ArrayBuffer.isView(t)){let e=t;return e.length>=2&&e[0]>0&&e[1]>0?C0(e[0],e[1]):Gn}if(typeof t!="object"&&typeof t!="function")return Gn;if(typeof t.px=="function"&&typeof t.k=="number")return t;if(t.unit!==void 0&&t.unit!==null&&t.unit!==t&&typeof t.unit!="function"){let e=t.unit;if(typeof e!="number"||e>0)return ge(e)}return t.view&&t.view!==t&&typeof t.view=="object"&&t.view.length>=2?ge(t.view):t.viewW>0&&t.viewH>0?C0(t.viewW,t.viewH):typeof t.width=="number"&&typeof t.height=="number"&&t.width>0&&t.height>0&&t.albedo===void 0?C0(t.width,t.height):(da[1]||da[0]++,Gn)}function Ve(t,e){return!(t>0)||!(e>0)?(da[1]||da[0]++,Gn.k):t===Gn.w&&e===Gn.h?Gn.k:Math.min(t,e)/360}function tr(t,e,n,r){let a=ge(n),o=a.k,s={...t};if(o===1)return s;for(let i of e){let l=s[i];typeof l=="number"?s[i]=l*o:Array.isArray(l)&&(s[i]=l.map(c=>typeof c=="number"?c*o:c))}if(r)for(let i of r){let l=s[i];typeof l=="number"?s[i]=a.px(l):Array.isArray(l)&&(s[i]=l.map(c=>typeof c=="number"?a.px(c):c))}return s}var is,Gn,da,y1,C0,fe=Qe(()=>{is=new Map;Gn=ss(640,360),da=new Int32Array(3),y1=[];C0=(t,e)=>Math.round(t)===Gn.w&&Math.round(e)===Gn.h?Gn:ss(t,e)});function af(t){let e=t.getContext("webgl2",{alpha:!1,antialias:!1,depth:!1,stencil:!1,premultipliedAlpha:!1,preserveDrawingBuffer:!1,powerPreference:"high-performance",desynchronized:!0});if(!e)throw new Error("WebGL2 is required but not available");let n=e.getExtension("EXT_color_buffer_float"),r=e.getExtension("EXT_color_buffer_half_float"),a=e.getExtension("OES_texture_float_linear"),o=e.getExtension("WEBGL_debug_renderer_info"),s={floatTargets:!!(n||r),floatLinear:!!a,maxTextureSize:e.getParameter(e.MAX_TEXTURE_SIZE),maxDrawBuffers:e.getParameter(e.MAX_DRAW_BUFFERS),renderer:String(o?e.getParameter(o.UNMASKED_RENDERER_WEBGL):e.getParameter(e.RENDERER)),software:!1,timerExt:e.getExtension("EXT_disjoint_timer_query_webgl2")};return s.software=/swiftshader|llvmpipe|softpipe|software|basic render/i.test(s.renderer),e.pixelStorei(e.UNPACK_ALIGNMENT,1),e.pixelStorei(e.PACK_ALIGNMENT,1),rf(e),{gl:e,caps:s}}function rf(t){let e=hs.get(t);if(e)return e.bytes=0,e.sizes=new WeakMap,e.kinds.clear(),e;let n=e={bytes:0,sizes:new WeakMap,kinds:new Map};hs.set(t,n);let r=a=>{let o=t[a].bind(t);try{t[a]=s=>{if(s){let i=n.sizes.get(s);if(i){n.bytes-=i.b,n.sizes.delete(s);let l=n.kinds.get(i.k);l&&(l.n--,l.bytes-=i.b,l.n<=0&&n.kinds.delete(i.k))}}o(s)}}catch{}};return r("deleteTexture"),r("deleteRenderbuffer"),n}function g1(t,e){switch(e){case t.RGBA16F:case t.RGBA16UI:case t.RGBA16I:return 8;case t.RGBA32F:return 16;case t.R8:return 1;case t.RG8:case t.R16F:return 2;case t.RGB8:return 3;default:return 4}}function of(t,e,n,r){let a=hs.get(t)||rf(t);a.sizes.set(e,{b:n,k:r}),a.bytes+=n;let o=a.kinds.get(r);o?(o.n++,o.bytes+=n):a.kinds.set(r,{n:1,bytes:n})}function b1(t,e){switch(e){case t.RGBA8:return"RGBA8";case t.RGBA16F:return"RGBA16F";case t.RGBA16UI:return"RGBA16UI";case t.RG8:return"RG8";case t.R8:return"R8";case t.RG16F:return"RG16F";case t.R16F:return"R16F";case t.RGBA32F:return"RGBA32F";case t.R11F_G11F_B10F:return"R11F_G11F_B10F";case t.RGB8:return"RGB8";default:return"0x"+e.toString(16)}}function sf(t){let e=hs.get(t);return e?e.bytes:0}function Ie(t,e,n,r="program"){let a=nf(t,t.VERTEX_SHADER,e,r+".vs"),o=nf(t,t.FRAGMENT_SHADER,n,r+".fs"),s=t.createProgram();if(t.attachShader(s,a),t.attachShader(s,o),t.linkProgram(s),!t.getProgramParameter(s,t.LINK_STATUS)){let m=t.getProgramInfoLog(s);throw t.deleteProgram(s),new Error(`[gl] link failed for ${r}: ${m}`)}t.deleteShader(a),t.deleteShader(o);let i={},l={},c=t.getProgramParameter(s,t.ACTIVE_UNIFORMS);for(let m=0;m<c;m++){let p=t.getActiveUniform(s,m);if(!p)continue;let M=p.name.replace(/\[0\]$/,""),b=t.getUniformLocation(s,p.name);i[M]=b,l[M]=_1(t,p.type,p.size,b)}let u={},f=t.getProgramParameter(s,t.ACTIVE_ATTRIBUTES);for(let m=0;m<f;m++){let p=t.getActiveAttrib(s,m);p&&(u[p.name]=t.getAttribLocation(s,p.name))}return{program:s,loc:i,attr:u,use(){t.useProgram(s)},set(m){for(let p in m){let M=l[p];M&&M(m[p])}}}}function cf(t,e){lf.set(t,e||"")}function nf(t,e,n,r){let a=t.createShader(e),o=lf.get(t);if(o){let s=/^\s*#version[^\n]*\n/.exec(n);s&&(n=s[0]+o+(o.endsWith(`
`)?"":`
`)+n.slice(s[0].length))}if(t.shaderSource(a,n),t.compileShader(a),!t.getShaderParameter(a,t.COMPILE_STATUS)){let s=t.getShaderInfoLog(a)||"",i=n.split(`
`).map((l,c)=>String(c+1).padStart(4)+": "+l).join(`
`);throw t.deleteShader(a),new Error(`[gl] compile failed for ${r}:
${s}
${i}`)}return a}function _1(t,e,n,r){let a=n>1;switch(e){case t.FLOAT:return a?o=>t.uniform1fv(r,o):o=>t.uniform1f(r,o);case t.FLOAT_VEC2:return o=>t.uniform2fv(r,o);case t.FLOAT_VEC3:return o=>t.uniform3fv(r,o);case t.FLOAT_VEC4:return o=>t.uniform4fv(r,o);case t.INT:case t.BOOL:return a?o=>t.uniform1iv(r,o):o=>t.uniform1i(r,o);case t.INT_VEC2:case t.BOOL_VEC2:return o=>t.uniform2iv(r,o);case t.INT_VEC3:case t.BOOL_VEC3:return o=>t.uniform3iv(r,o);case t.INT_VEC4:case t.BOOL_VEC4:return o=>t.uniform4iv(r,o);case t.FLOAT_MAT2:return o=>t.uniformMatrix2fv(r,!1,o);case t.FLOAT_MAT3:return o=>t.uniformMatrix3fv(r,!1,o);case t.FLOAT_MAT4:return o=>t.uniformMatrix4fv(r,!1,o);case t.SAMPLER_2D:case t.SAMPLER_3D:case t.SAMPLER_2D_ARRAY:case t.INT_SAMPLER_2D:case t.UNSIGNED_INT_SAMPLER_2D:{let o=e===t.SAMPLER_3D?t.TEXTURE_3D:e===t.SAMPLER_2D_ARRAY?t.TEXTURE_2D_ARRAY:t.TEXTURE_2D;return s=>{if(typeof s=="number"){t.uniform1i(r,s);return}t.activeTexture(t.TEXTURE0+s.unit),t.bindTexture(s.target||o,s.tex),t.uniform1i(r,s.unit)}}default:return()=>{throw new Error("[gl] unsupported uniform type 0x"+e.toString(16))}}}function nn(t,e){let n=t.createTexture(),r=e.depth?t.TEXTURE_3D:t.TEXTURE_2D,a=e.internalFormat??t.RGBA8,o=e.format??t.RGBA,s=e.type??t.UNSIGNED_BYTE,i=e.filter??t.NEAREST,l=e.wrap??t.CLAMP_TO_EDGE;return t.bindTexture(r,n),e.depth?(t.texImage3D(r,0,a,e.width,e.height,e.depth,0,o,s,e.data??null),t.texParameteri(r,t.TEXTURE_WRAP_R,l)):t.texImage2D(r,0,a,e.width,e.height,0,o,s,e.data??null),t.texParameteri(r,t.TEXTURE_MIN_FILTER,i),t.texParameteri(r,t.TEXTURE_MAG_FILTER,i),t.texParameteri(r,t.TEXTURE_WRAP_S,l),t.texParameteri(r,t.TEXTURE_WRAP_T,l),of(t,n,e.width*e.height*(e.depth||1)*g1(t,a),`${e.width}x${e.height}${e.depth?"x"+e.depth:""} ${b1(t,a)}`),n}function we(t,e){let n=e.attachments??[{}],r=t.createFramebuffer();t.bindFramebuffer(t.FRAMEBUFFER,r);let a=n.map((l,c)=>{let u=nn(t,{width:e.width,height:e.height,...l});return t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+c,t.TEXTURE_2D,u,0),u}),o=null;e.depth&&(o=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,o),t.renderbufferStorage(t.RENDERBUFFER,t.DEPTH_COMPONENT24,e.width,e.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.RENDERBUFFER,o),o&&of(t,o,e.width*e.height*4,`${e.width}x${e.height} depth`));let s=t.checkFramebufferStatus(t.FRAMEBUFFER);if(s!==t.FRAMEBUFFER_COMPLETE)throw new Error("[gl] framebuffer incomplete: 0x"+s.toString(16));t.bindFramebuffer(t.FRAMEBUFFER,null);let i=a.map((l,c)=>t.COLOR_ATTACHMENT0+c);return{fbo:r,tex:a,depth:o,width:e.width,height:e.height,bind(){t.bindFramebuffer(t.FRAMEBUFFER,r),t.viewport(0,0,e.width,e.height),t.drawBuffers(i)},dispose(){t.deleteFramebuffer(r),a.forEach(l=>t.deleteTexture(l)),o&&t.deleteRenderbuffer(o)}}}function Be(t){t.bindVertexArray(null),t.drawArrays(t.TRIANGLES,0,3)}function Ca(t,e){return e.floatTargets?{internalFormat:t.RGBA16F,format:t.RGBA,type:t.HALF_FLOAT}:{internalFormat:t.RGBA8,format:t.RGBA,type:t.UNSIGNED_BYTE}}function ff(t,e){let r=e.timerExt,a={},o=[],s=[],i=[],l=null;return{results:a,get pendingCount(){return s.length},get poolSize(){return o.length},begin(c){if(!r||l||s.length>=64)return;let u=o.length?o.pop():t.createQuery();if(!u)return;t.beginQuery(r.TIME_ELAPSED_EXT,u),l=u;let f=i.length?i.pop():{name:"",q:null};f.name=c,f.q=u,s.push(f)},end(){!r||!l||(t.endQuery(r.TIME_ELAPSED_EXT),l=null)},poll(){if(!r||s.length===0)return a;let c=t.getParameter(r.GPU_DISJOINT_EXT),u=0;for(let f=0;f<s.length;f++){let m=s[f],p=m.q;p!==l&&t.getQueryParameter(p,t.QUERY_RESULT_AVAILABLE)?(c||(a[m.name]=t.getQueryParameter(p,t.QUERY_RESULT)/1e6),o.push(p),m.q=null,i.push(m)):s[u++]=m}return s.length=u,a},dispose(){l&&(t.endQuery(r.TIME_ELAPSED_EXT),l=null);for(let c of s)c.q&&t.deleteQuery(c.q);for(let c of o)t.deleteQuery(c);s.length=0,o.length=0,i.length=0}}}var hs,Ye,lf,Qn=Qe(()=>{hs=new WeakMap;Ye=`#version 300 es
precision highp float;
out vec2 v_uv;
void main() {
  vec2 p = vec2(float((gl_VertexID << 1) & 2), float(gl_VertexID & 2));
  v_uv = p;
  gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0);
}`;lf=new WeakMap});function Kr(t){if(typeof t=="number"){if(!(t>=0&&t<32))throw new RangeError(`materialId: id ${t} is outside 0..31`);return t|0}if(!t)return 0;let e=ds(t.receive,1,2),n=ds(t.gloss,0,1),r=ds(t.transl,0,1),a=ds(t.reflect,0,1),o=e+n*64+r*64*32+a*64*32*32+(t.unlit?2048*32*32:0),s=uf.get(o);if(s!==void 0)return s;if(ei>=32)throw new RangeError("materialId: more than 32 distinct materials (light props are held in 1/16 steps: merge the ones that differ by less)");let i=ei++,l=i*8;return hr[l]=e/Yr,hr[l+1]=n/Yr,hr[l+2]=r/Yr,hr[l+3]=a/Yr,hr[l+4]=t.unlit?1:0,uf.set(o,i),df++,i}function mf(){for(let t=1;t<ei;t++)if(hr[t*8+4]>.5)return!0;return!1}function W0(t=new Uint8Array(256)){for(let e=0;e<32;e++){let n=e*8,r=hr,a=e<ei;t[e*4]=Math.round((a?r[n]:1)*112),t[e*4+1]=Math.round(r[n+1]*255),t[e*4+2]=Math.round(r[n+2]*255),t[e*4+3]=Math.round(r[n+3]*255);let o=(32+e)*4;t[o]=r[n+4]>.5?255:0,t[o+1]=0,t[o+2]=0,t[o+3]=0}return t}var hf,hr,Yr,uf,ei,df,ds,ms,G0,dr=Qe(()=>{hf=2.2767857142857144,hr=new Float32Array(256);hr[0]=1;Yr=16,uf=new Map([[Yr,0]]),ei=1,df=1,ds=(t,e,n)=>{let r=t==null?e:+t;return Math.max(0,Math.min(n*Yr,Math.round((r===r?r:e)*Yr)))};ms=()=>ei,G0=()=>df});function ai(t=ni,e={}){let n=[];for(let y of Object.keys(t)){let x=t[y];if(!x||typeof x.z!="number"||!(x.z>0&&x.z<=1))throw new Error(`depth band ${y}: z must be in (0, 1]`);n.push({name:y,z:x.z,parallax:typeof x.parallax=="number"?x.parallax:1})}for(let y of v1)if(!n.some(x=>x.name===y))throw new Error(`depth model needs a ${y} band`);n.sort((y,x)=>y.z-x.z);let r={},a={};for(let y of n)r[y.name]=y.z,a[y.name]=y.parallax;let o=r.WALL,s=r.FRONT,i=n.filter(y=>y.z>o&&y.parallax!==1&&y.z<.97),l=n.filter(y=>y.z>=.97),c=i.length?i[i.length-1].z:o,u=(y,x)=>(y+x)/2,f=e.bgStart??(i.length?u(o,i[0].z):u(o,1)),m=i.length>1?u(i[0].z,i[1].z):2,p=i.length>2?u(i[1].z,i[2].z):2,M=[];for(let y=0;y<n.length;y++){let x=n[y],T=n[y+1];if(!T){M.push([1/0,x.parallax]);break}T.parallax!==x.parallax&&M.push([u(x.z,T.z),x.parallax])}let b=y=>{for(let[x,T]of M)if(y<x)return T;return M[M.length-1][1]},w=Rn(M[M.length-1][1]);for(let y=M.length-2;y>=0;y--)w=`(z) < ${Rn(M[y][0])} ? ${Rn(M[y][1])} : ${w}`;let g={playMin:e.playMin??s-.05,playMax:e.playMax??o,behind:e.behind??o+.02,frameZ:e.frameZ??.18,fullFg:e.fullFg??s-.02,skyZ:e.skyZ??.97,airZ:e.airZ??.5,tol:e.tol??.045},_=Math.round(r.HERO*255),h=Math.round(r.ACTOR*255),d=[`#define Z_FRONT ${Rn(s)}`,`#define Z_WALL ${Rn(o)}`,`#define Z_FAR ${Rn(c)}`,`#define Z_SURFACE ${Rn(r.SURFACE)}`,`#define PLAY_Z_MIN ${Rn(g.playMin)}`,`#define PLAY_Z_MAX ${Rn(g.playMax)}`,`#define Z_BEHIND ${Rn(g.behind)}`,`#define Z_FRAME ${Rn(g.frameZ)}`,`#define Z_FULL_FG ${Rn(g.fullFg)}`,`#define Z_BG_START ${Rn(f)}`,`#define Z_BG_SPLIT1 ${Rn(m)}`,`#define Z_BG_SPLIT2 ${Rn(p)}`,`#define Z_AIR ${Rn(g.airZ)}`,`#define CLS_TOL ${Rn(g.tol)}`,`#define ZB_ACTOR_MIN ${Rn(_-1)}`,`#define ZB_ACTOR_MAX ${Rn(h+1)}`,`#define ZB_HERO_MAX ${Rn(_+1.5)}`,`#define PARALLAX_OF(z) (${w})`].join(`
`)+`
`;return Object.freeze({Z:Object.freeze(r),PARALLAX:Object.freeze(a),bands:Object.freeze(n),...g,bgStart:f,bgSplit1:m,bgSplit2:p,far:c,zToByte:un,byteToZ:k1,parallaxOf:b,glsl:d,parallaxGlsl:w})}var ni,v1,Rn,mr,un,k1,hn,En,jx,Xx,qx,cn=Qe(()=>{ni=Object.freeze({NEAR:{z:.06,parallax:1.25},FORE:{z:.14,parallax:1.1},FRONT:{z:.3},HERO:{z:.36},ACTOR:{z:.38},SURFACE:{z:.42},PROP:{z:.46},WALL:{z:.56},BG1:{z:.68,parallax:.75},BG2:{z:.8,parallax:.5},BG3:{z:.92,parallax:.25},SKY:{z:1,parallax:.05}}),v1=["FRONT","HERO","ACTOR","SURFACE","WALL"],Rn=t=>Number.isInteger(t)?t.toFixed(1):String(t),mr=.97,un=t=>Math.max(1,Math.min(255,Math.round(t*255))),k1=t=>t/255;hn=ai(),En=hn.Z,jx=hn.PARALLAX,Xx=hn.playMin,qx=hn.playMax});var Dn,ps,Pa,Lr,xs,ys,pr,Ms,Ua=Qe(()=>{Dn=`#version 300 es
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
`,pr=`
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
`});var H0,pf,ws,gs,bs,xf,V0,Y0,yf,Mf,wf,gf=Qe(()=>{Ua();H0=0,pf=1,ws=2,gs=3,bs=4,xf=5,V0=6,Y0=7,yf=`
#define T_RECT 0
#define T_RECT_ROT 1
#define T_LINE 2
#define T_CAPSULE 3
#define T_CIRCLE 4
#define T_ELLIPSE 5
#define T_QUAD 6
#define T_TRI 7
`,Mf=`#version 300 es
precision highp float;
precision highp int;
${yf}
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
`,wf=`${Dn}
${yf}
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
`});function Cn(t){let e={...t},n=0;t.z!==void 0&&(n|=To,e._zb=un(t.z)),t.occ!==void 0&&(n|=li,e._occ=So(t.occ)),t.emis!==void 0&&(n|=ci,e._emis=So(t.emis)),t.shade!==void 0&&(n|=fi,e._shade=t.shade==="round"?1:t.shade==="bevel"?2:0),t.outline!==void 0&&(n|=ui,e._outline=t.outline===null||t.outline===!1||t.outline<0?-1:t.outline|0);let r=L1(t);return r!==-2&&(n|=hi,e._egi=r),t.mat!==void 0&&(n|=di,e._mat=Kr(t.mat)),e._m=n,Object.freeze(e)}var A1,ks,ri,vo,oi,T1,K0,Fr,Ir,ma,So,S1,E1,ko,ii,Aa,si,_s,xr,Ta,yr,vs,Mr,Ao,Rr,bf,z1,L1,To,li,ci,fi,ui,hi,di,Z0,Zr,As,Jn=Qe(()=>{dr();Qn();cn();gf();A1=un(En.ACTOR),ks=12,ri=ks*4,vo=64<<16,oi=8388608,T1=16<<24,K0=32<<24,Fr=.75,Ir=6,ma=(t,e)=>t>>16&255|t&65280|(t&255)<<16|e<<24,So=t=>t===!0?255:t<0?0:t>255?255:t|0,S1=t=>{let e=t.z;return e!==void 0?un(e):-1},E1=t=>{let e=t.emis;return e!==void 0?So(e):-1},ko=new Float64Array(2),ii=0,Aa=1,si=2,_s=3,xr=4,Ta=5,yr=6,vs=7,Mr=8,Ao=9,Rr=10,bf=14,z1=t=>1+Math.round((t<0?0:t>255?255:t)*bf/255),L1=t=>t.emisGI!==void 0?t.emisGI===null||t.emisGI===!1||t.emisGI<0?-1:t.emisGI>255?255:t.emisGI|0:t.noGI!==void 0?t.noGI?0:-1:-2,To=1,li=2,ci=4,fi=8,ui=16,hi=32,di=64;Z0=class{constructor(e){this._m=0,this._zb=0,this._occ=0,this._emis=0,this._shade=0,this._outline=-1,this._egi=-1,this._mat=0,this._v=new Float64Array(3),this._sh="flat",this._ol=null,this._eg=null,e&&(e.z!==void 0&&(this.z=e.z),e.occ!==void 0&&(this.occ=e.occ),e.emis!==void 0&&(this.emis=e.emis),e.shade!==void 0&&(this.shade=e.shade),e.outline!==void 0&&(this.outline=e.outline),e.mat!==void 0&&(this.mat=e.mat),e.emisGI!==void 0?this.emisGI=e.emisGI:e.noGI!==void 0&&(this.noGI=e.noGI))}get z(){return this._m&To?this._v[0]:void 0}set z(e){if(e===void 0){this._m&=~To;return}this._m|=To,this._v[0]=e,this._zb=un(e)}get zb(){return this._zb}set zb(e){this._m|=To,this._zb=e|0,this._v[0]=(e|0)/255}get mat(){return this._m&di?this._mat:void 0}set mat(e){if(e===void 0){this._m&=~di;return}this._m|=di,this._mat=Kr(e)}get occ(){return this._m&li?this._v[1]:void 0}set occ(e){if(e===void 0){this._m&=~li;return}this._m|=li,this._v[1]=e===!0?255:+e,this._occ=So(e)}get emis(){return this._m&ci?this._v[2]:void 0}set emis(e){if(e===void 0){this._m&=~ci;return}this._m|=ci,this._v[2]=e===!0?255:+e,this._emis=So(e)}get shade(){return this._m&fi?this._sh:void 0}set shade(e){if(e===void 0){this._m&=~fi;return}this._m|=fi,this._sh=e,this._shade=e==="round"?1:e==="bevel"?2:0}get outline(){return this._m&ui?this._ol:void 0}set outline(e){if(e===void 0){this._m&=~ui;return}this._m|=ui,this._ol=e,this._outline=e===null||e===!1||e<0?-1:e|0}get emisGI(){return this._m&hi?this._eg:void 0}set emisGI(e){if(e===void 0){this._m&=~hi;return}this._m|=hi,this._eg=e,this._egi=e===null||e===!1||e<0?-1:e>255?255:e|0}get noGI(){}set noGI(e){e!==void 0&&(this.emisGI=e?0:null)}},Zr=t=>new Z0(t),As=class{constructor(e=4096){this._cap=e,this._defZB=A1,this._buf=new ArrayBuffer(e*ri),this._f=new Float32Array(this._buf),this._u=new Uint32Array(this._buf),this.count=0,this.lastCount=0,this._scratch=new Float32Array(256),this._sx=new Float32Array(128),this._sy=new Float32Array(128),this._sw=new Float64Array(128),this._lb=new Float64Array(Ir*64),this.hasEmissive=!1,this._uploaded=0,this._s=new Int32Array(12),this._s[xr]=-1,this._s[Mr]=-1,this.resetStyle(),this._gl=null,this._prog=null,this._vao=null,this._vbo=null}get defaultZ(){return this._defZB/255}set defaultZ(e){this._defZB=un(e)}resetStyle(){return this._s[ii]=this._defZB,this._s[vs]=0,this._s[si]=0,this._s[_s]=0,this._s[xr]=-1,this._s[Mr]=-1,this._s[Ao]=0,this._restyle(),this}style(e){let n=e._m;if(n!==void 0){let u=e;return n&To&&(this._s[ii]=u._zb),n&li&&(this._s[vs]=u._occ),n&ci&&(this._s[si]=u._emis),n&fi&&(this._s[_s]=u._shade),n&ui&&(this._s[xr]=u._outline),n&hi&&(this._s[Mr]=u._egi),n&di&&(this._s[Ao]=u._mat),this._restyle(),this}let r=e,a=this._s,o=r.occ,s=r.shade,i=r.outline,l=r.emisGI;if("z"in r){let u=S1(r);u>=0&&(a[ii]=u)}if(o!==void 0&&(a[vs]=So(o)),"emis"in r){let u=E1(r);u>=0&&(a[si]=u)}if(s!==void 0&&(a[_s]=s==="round"?1:s==="bevel"?2:0),i!==void 0&&(a[xr]=i===null||i===!1||i<0?-1:i),l!==void 0)a[Mr]=l===null||l===!1||l<0?-1:l>255?255:l|0;else{let u=r.noGI;u!==void 0&&(a[Mr]=u?0:-1)}let c=r.mat;return c!==void 0&&(a[Ao]=Kr(c)),this._restyle(),this}styleZ(e,n){return this.style(e),this._s[ii]=n|0,this._restyle(),this}_restyle(){this._s[Aa]=this._s[Mr]>=0?z1(this._s[Mr]):this._s[vs],this._s[Ta]=(this._s[ii]|this._s[si]<<8|this._s[_s]<<20|(this._s[xr]>=0?vo:0))>>>0,this._s[Rr]=this._s[Ao]<<24,this._s[yr]=this._s[xr]>=0?ma(this._s[xr],this._s[Ao]>0?this._s[Ao]:255):this._s[Rr]}_next(){return this.count===this._cap&&this._grow(),(this._s[Mr]<0?this._s[si]!==0:this._s[Mr]>0)&&(this.hasEmissive=!0),this.count++*ks}_grow(){let e=this._cap*2,n=new ArrayBuffer(e*ri);new Uint32Array(n).set(this._u),this._buf=n,this._f=new Float32Array(n),this._u=new Uint32Array(n),this._cap=e}hash(){let e=this._u,n=this.count*ks,r=2166136261^this.count,a=0;for(let o=0;o<n;o++){let s=e[o];r=Math.imul(r^s,16777619),a=a+Math.imul(s^o,2654435761)|0}return(r^a>>>7^Math.imul(a,2246822507))&1073741823}clear(){return this.count=0,this.hasEmissive=!1,this}rect(e,n,r,a,o,s=0){if(r<0&&(e+=r,r=-r),a<0&&(n+=a,a=-a),r===0||a===0)return this;let i=this._next(),l=this._f,c=this._u;return s===0?(l[i]=e,l[i+1]=n,l[i+2]=e+r,l[i+3]=n+a,l[i+4]=0,l[i+5]=0,l[i+6]=0,l[i+7]=0,c[i+9]=(this._s[Ta]|H0<<16)>>>0):(l[i]=e+r*.5,l[i+1]=n+a*.5,l[i+2]=r*.5,l[i+3]=a*.5,l[i+4]=Math.cos(s),l[i+5]=Math.sin(s),l[i+6]=0,l[i+7]=0,c[i+9]=(this._s[Ta]|pf<<16)>>>0),c[i+8]=ma(o,this._s[Aa]),c[i+10]=this._s[yr],l[i+11]=(r<a?r:a)*.5,this}pixel(e,n,r){let a=this._next(),o=this._f,s=this._u;return e=Math.floor(e),n=Math.floor(n),o[a]=e,o[a+1]=n,o[a+2]=e+1,o[a+3]=n+1,o[a+4]=0,o[a+5]=0,o[a+6]=0,o[a+7]=0,s[a+8]=ma(r,this._s[Aa]),s[a+9]=(this._s[Ta]&~vo|H0<<16)>>>0,s[a+10]=this._s[Rr],o[a+11]=.5,this}line(e,n,r,a,o,s){if(!(o>=0&&o<=4096))throw new RangeError(`r.batch.line(x0, y0, x1, y1, width, color): width ${o} is not a px width (PixelBuf.line takes color, width; r.batch.line takes width, color)`);return o>=1.5?this.capsule(e,n,r,a,o*.5,o*.5,s):(this._thin(e,n,r,a,ma(s,this._s[Aa]),this._s[Ta]),this)}_thin(e,n,r,a,o,s){let i=r-e,l=a-n,c=0;if(Math.abs(i)>=Math.abs(l)?i<0:l<0){let p=e;e=r,r=p,p=n,n=a,a=p,c=K0}let u=this._next(),f=this._f,m=this._u;f[u]=e,f[u+1]=n,f[u+2]=r,f[u+3]=a,f[u+4]=0,f[u+5]=0,f[u+6]=0,f[u+7]=0,m[u+8]=o,m[u+9]=(s&~(vo|oi)|ws<<16|c)>>>0,m[u+10]=this._s[Rr],f[u+11]=.5}capsule(e,n,r,a,o,s,i){return this._capsule(e,n,r,a,o,s,ma(i,this._s[Aa]),this._s[Ta],this._s[yr],0,!0),this}_capsule(e,n,r,a,o,s,i,l,c,u,f){o<0&&(o=0),s<0&&(s=0);let m=o>s?o:s;if(m<Fr){f&&this._thin(e,n,r,a,i,(l|u)>>>0);return}let p=r-e,M=a-n,b=o-s;if(p*p+M*M<=b*b+1e-6){o>=s?this._circle(e,n,o,i,l,c):this._circle(r,a,s,i,l,c);return}let w=this._next(),g=this._f,_=this._u;g[w]=e,g[w+1]=n,g[w+2]=r,g[w+3]=a,g[w+4]=o,g[w+5]=s,g[w+6]=0,g[w+7]=0,_[w+8]=i,_[w+9]=(l|gs<<16|u|(f&&(o<Fr||s<Fr)?oi:0))>>>0,_[w+10]=c,g[w+11]=m}circle(e,n,r,a){return r<Fr?this.pixel(e,n,a):(this._circle(e,n,r,ma(a,this._s[Aa]),this._s[Ta],this._s[yr]),this)}_circle(e,n,r,a,o,s){let i=this._next(),l=this._f,c=this._u;l[i]=e,l[i+1]=n,l[i+2]=r,l[i+3]=0,l[i+4]=0,l[i+5]=0,l[i+6]=0,l[i+7]=0,c[i+8]=a,c[i+9]=(o|bs<<16)>>>0,c[i+10]=s,l[i+11]=r}ellipse(e,n,r,a,o,s){r<.5&&(r=.5),a<.5&&(a=.5);let i=this._next(),l=this._f,c=this._u;return l[i]=e,l[i+1]=n,l[i+2]=r,l[i+3]=a,l[i+4]=o?Math.cos(o):1,l[i+5]=o?Math.sin(o):0,l[i+6]=0,l[i+7]=0,c[i+8]=ma(s,this._s[Aa]),c[i+9]=(this._s[Ta]|xf<<16)>>>0,c[i+10]=this._s[yr],l[i+11]=r<a?r:a,this}tri(e,n,r,a,o,s,i){let l=(r-e)*(s-n)-(o-e)*(a-n);if(l===0)return this;let c=r-e,u=a-n,f=o-r,m=s-a,p=e-o,M=n-s,b=Math.sqrt(c*c+u*u)+Math.sqrt(f*f+m*m)+Math.sqrt(p*p+M*M),w=ma(i,this._s[Aa]);return ko[1]=Math.abs(l)/b,l>0?this._poly3(e,n,r,a,o,s,w,7):this._poly3(e,n,o,s,r,a,w,7),this}quad(e,n,r,a,o,s,i,l,c){let u=e*a-r*n+(r*s-o*a)+(o*l-i*s)+(i*n-e*l);if(u===0)return this;let f=r-e,m=a-n,p=o-r,M=s-a,b=i-o,w=l-s,g=e-i,_=n-l,h=Math.sqrt(f*f+m*m)+Math.sqrt(p*p+M*M)+Math.sqrt(b*b+w*w)+Math.sqrt(g*g+_*_),d=ma(c,this._s[Aa]);return ko[1]=Math.abs(u)/h,u>0?this._poly4(e,n,r,a,o,s,i,l,d,15):this._poly4(e,n,i,l,o,s,r,a,d,15),this}_poly3(e,n,r,a,o,s,i,l){let c=this._next(),u=this._f,f=this._u;u[c]=e,u[c+1]=n,u[c+2]=r,u[c+3]=a,u[c+4]=o,u[c+5]=s,u[c+6]=o,u[c+7]=s,f[c+8]=i,f[c+9]=(this._s[Ta]|Y0<<16|l<<24)>>>0,f[c+10]=this._s[yr],u[c+11]=ko[1]}_poly4(e,n,r,a,o,s,i,l,c,u){let f=this._next(),m=this._f,p=this._u;m[f]=e,m[f+1]=n,m[f+2]=r,m[f+3]=a,m[f+4]=o,m[f+5]=s,m[f+6]=i,m[f+7]=l,p[f+8]=c,p[f+9]=(this._s[Ta]|V0<<16|u<<24)>>>0,p[f+10]=this._s[yr],m[f+11]=ko[1]}_load(e){let n=e.length;if(n===0)return 0;if(ArrayBuffer.isView(e))return this._scratch.length<n&&(this._scratch=new Float32Array(n*2)),this._scratch.set(e),n>>1;let r=e[0];if(typeof r=="number")return this._scratch.length<n&&(this._scratch=new Float32Array(n*2)),this._scratch.set(e),n>>1;let a=n;this._scratch.length<a*2&&(this._scratch=new Float32Array(a*4));let o=this._scratch;if(r.length!==void 0)for(let s=0;s<a;s++){let i=e[s];o[s*2]=i[0],o[s*2+1]=i[1]}else for(let s=0;s<a;s++){let i=e[s];o[s*2]=i.x,o[s*2+1]=i.y}return a}poly(e,n){let r=this._load(e);if(r<3)return this;let a=this._scratch,o=0,s=0;for(let m=0,p=r-1;m<r;p=m++){o+=a[p*2]*a[m*2+1]-a[m*2]*a[p*2+1];let M=a[m*2]-a[p*2],b=a[m*2+1]-a[p*2+1];s+=Math.sqrt(M*M+b*b)}if(o===0)return this;let i=ma(n,this._s[Aa]),l=Math.abs(o)/s;if(o<0)for(let m=0,p=r-1;m<p;m++,p--){let M=a[m*2];a[m*2]=a[p*2],a[p*2]=M,M=a[m*2+1],a[m*2+1]=a[p*2+1],a[p*2+1]=M}let c=this._s[Ta],u=this._s[yr],f=1;for(;f+2<r;){let m=6|(f===1?1:0)|(f+2===r-1?8:0),p=f*2,M=this._next(),b=this._f,w=this._u;b[M]=a[0],b[M+1]=a[1],b[M+2]=a[p],b[M+3]=a[p+1],b[M+4]=a[p+2],b[M+5]=a[p+3],b[M+6]=a[p+4],b[M+7]=a[p+5],w[M+8]=i,w[M+9]=(c|V0<<16|m<<24)>>>0,w[M+10]=u,b[M+11]=l,f+=2}if(f+1<r){let m=f*2,p=this._next(),M=this._f,b=this._u;M[p]=a[0],M[p+1]=a[1],M[p+2]=a[m],M[p+3]=a[m+1],M[p+4]=a[m+2],M[p+5]=a[m+3],M[p+6]=a[m+2],M[p+7]=a[m+3],b[p+8]=i,b[p+9]=(c|Y0<<16|(6|(f===1?1:0))<<24)>>>0,b[p+10]=u,M[p+11]=l}return this}strip(e,n,r){let a=this._load(e);if(a<2)return this;this._sx.length<a&&(this._sx=new Float32Array(a*2),this._sy=new Float32Array(a*2));let o=this._scratch,s=this._sx,i=this._sy;for(let u=0;u<a;u++)s[u]=o[u*2],i[u]=o[u*2+1];if(typeof n=="number")return this.polyline(s,i,a,n,r);let l=typeof n=="function"?a:n.length;this._sw.length<(l>a?l:a)&&(this._sw=new Float64Array((l>a?l:a)*2));let c=this._sw;if(typeof n=="function"){let u=1/(a-1);c[0]=n(0);for(let f=1;f<a;f++)c[f]=n(f*u)}else c.set(n);return this.polyline(s,i,a,c,r)}polyline(e,n,r,a,o,s=0){if(r<2)return this;if(!ArrayBuffer.isView(e)||!ArrayBuffer.isView(n)){let f=e.length>n.length?e.length:n.length;this._sx.length<f&&(this._sx=new Float32Array(f*2),this._sy=new Float32Array(f*2)),this._sx.set(e),this._sy.set(n),e=this._sx,n=this._sy}if(typeof a!="number"&&!ArrayBuffer.isView(a)){let f=a.length;this._sw.length<f&&(this._sw=new Float64Array(f*2)),this._sw.set(a),a=this._sw}let i=ma(o,this._s[Aa]),l=(this._s[Ta]&~vo)>>>0,c=r>2?T1:0,u=typeof a=="number"?null:a;return ko[0]=typeof a=="number"?a:0,this._s[xr]>=0?(this._chainXY(e,n,r,s,u,ma(this._s[xr],this._s[Aa]),(l&-65281)>>>0,c,0,!0),this._chainXY(e,n,r,s,u,i,l,c,1,!1)):this._chainXY(e,n,r,s,u,i,l,c,0,!0),this}_chainXY(e,n,r,a,o,s,i,l,c,u){let f=((i|l)&~(vo|oi))>>>0,m=ko[0]*.5-c,p=Math.max(0,o!==null?o[a]*.5-c:m);for(let M=0;M+1<r;M++){let b=a+M,w=Math.max(0,o!==null?o[b+1]*.5-c:m),g=e[b],_=n[b],h=e[b+1],d=n[b+1],y=p>w?p:w,x=h-g,T=d-_,U=p-w;if(y<Fr){if(u){let F=0;if(Math.abs(x)>=Math.abs(T)?x<0:T<0){let D=g;g=h,h=D,D=_,_=d,d=D,F=K0}let G=this._next(),V=this._f,W=this._u;V[G]=g,V[G+1]=_,V[G+2]=h,V[G+3]=d,V[G+4]=0,V[G+5]=0,V[G+6]=0,V[G+7]=0,W[G+8]=s,W[G+9]=(f|ws<<16|F)>>>0,W[G+10]=this._s[Rr],V[G+11]=.5}}else if(x*x+T*T<=U*U+1e-6){let F=this._next(),G=this._f,V=this._u;G[F]=p>=w?g:h,G[F+1]=p>=w?_:d,G[F+2]=y,G[F+3]=0,G[F+4]=0,G[F+5]=0,G[F+6]=0,G[F+7]=0,V[F+8]=s,V[F+9]=(i|bs<<16)>>>0,V[F+10]=this._s[Rr],G[F+11]=y}else{let F=this._next(),G=this._f,V=this._u;G[F]=g,G[F+1]=_,G[F+2]=h,G[F+3]=d,G[F+4]=p,G[F+5]=w,G[F+6]=0,G[F+7]=0,V[F+8]=s,V[F+9]=(i|gs<<16|l|(u&&(p<Fr||w<Fr)?oi:0))>>>0,V[F+10]=this._s[Rr],G[F+11]=y}p=w}}lines(e,n,r=-1,a=0){if(!ArrayBuffer.isView(e)){let f=e.length;this._lb.length<f&&(this._lb=new Float64Array(f*2)),this._lb.set(e),e=this._lb}let o=this._s[Aa],s=this._s[Ta],i=this._s[yr],l=(s&~(vo|oi))>>>0,c=r>=0,u=c?ma(r|0,o):0;for(let f=0;f<n;f++){let m=(a+f)*Ir,p=e[m],M=e[m+1],b=e[m+2],w=e[m+3],g=e[m+4]*.5,_=c?u:ma(e[m+5]|0,o),h=b-p,d=w-M;if(g<Fr){let y=0;if(Math.abs(h)>=Math.abs(d)?h<0:d<0){let F=p;p=b,b=F,F=M,M=w,w=F,y=K0}let x=this._next(),T=this._f,U=this._u;T[x]=p,T[x+1]=M,T[x+2]=b,T[x+3]=w,T[x+4]=0,T[x+5]=0,T[x+6]=0,T[x+7]=0,U[x+8]=_,U[x+9]=(l|ws<<16|y)>>>0,U[x+10]=this._s[Rr],T[x+11]=.5}else if(h*h+d*d<=1e-6){let y=this._next(),x=this._f,T=this._u;x[y]=p,x[y+1]=M,x[y+2]=g,x[y+3]=0,x[y+4]=0,x[y+5]=0,x[y+6]=0,x[y+7]=0,T[y+8]=_,T[y+9]=(s|bs<<16)>>>0,T[y+10]=i,x[y+11]=g}else{let y=this._next(),x=this._f,T=this._u;x[y]=p,x[y+1]=M,x[y+2]=b,x[y+3]=w,x[y+4]=g,x[y+5]=g,x[y+6]=0,x[y+7]=0,T[y+8]=_,T[y+9]=(s|gs<<16)>>>0,T[y+10]=i,x[y+11]=g}}return this}init(e){this._gl=e,this._prog=Ie(e,Mf,wf,"batch"),this._vao=e.createVertexArray(),this._vbo=e.createBuffer(),e.bindVertexArray(this._vao),e.bindBuffer(e.ARRAY_BUFFER,this._vbo);let n=(r,a,o,s,i,l=!1)=>{e.enableVertexAttribArray(r),l?e.vertexAttribIPointer(r,a,o,ri,i):e.vertexAttribPointer(r,a,o,s,ri,i),e.vertexAttribDivisor(r,1)};n(0,4,e.FLOAT,!1,0),n(1,4,e.FLOAT,!1,16),n(2,4,e.UNSIGNED_BYTE,!0,32),n(3,4,e.UNSIGNED_BYTE,!1,36,!0),n(4,4,e.UNSIGNED_BYTE,!0,40),n(5,1,e.FLOAT,!1,44),e.bindVertexArray(null),e.bindBuffer(e.ARRAY_BUFFER,null)}flush(e,n,r,a){let o=this._gl,s=this.count;return this.lastCount=s,!o||!this._prog||s===0?0:(o.bindVertexArray(this._vao),o.bindBuffer(o.ARRAY_BUFFER,this._vbo),o.bufferData(o.ARRAY_BUFFER,this._cap*ri,o.STREAM_DRAW),o.bufferSubData(o.ARRAY_BUFFER,0,this._u,0,s*ks),o.useProgram(this._prog.program),o.uniform2f(this._prog.loc.u_origin,e,n),o.uniform2f(this._prog.loc.u_bufSize,r,a),o.drawArraysInstanced(o.TRIANGLE_STRIP,0,4,s),o.bindVertexArray(null),this._uploaded=s,s)}redraw(e,n,r,a){let o=this._gl,s=this._uploaded<this.count?this._uploaded:this.count;return!o||!this._prog||s===0?0:(o.bindVertexArray(this._vao),o.useProgram(this._prog.program),o.uniform2f(this._prog.loc.u_origin,e,n),o.uniform2f(this._prog.loc.u_bufSize,r,a),o.drawArraysInstanced(o.TRIANGLE_STRIP,0,4,s),o.bindVertexArray(null),s)}dispose(){let e=this._gl;e&&(this._prog&&e.deleteProgram(this._prog.program),this._vao&&e.deleteVertexArray(this._vao),this._vbo&&e.deleteBuffer(this._vbo),this._prog=null,this._vao=null,this._vbo=null,this._gl=null)}}});function vf(t,e){Q0.set(t,e),mi.delete(t),Eo.delete(t)}function F1(t){return[wr(t>>16&255),wr(t>>8&255),wr(t&255)]}function kf(t,e,n){let r=Math.cbrt(.4122214708*t+.5363325363*e+.0514459929*n),a=Math.cbrt(.2119034982*t+.6806995451*e+.1073969566*n),o=Math.cbrt(.0883024619*t+.2817188376*e+.6299787005*n);gr[0]=.2104542553*r+.793617785*a-.0040720468*o,gr[1]=1.9779984951*r-2.428592205*a+.4505937099*o,gr[2]=.0259040371*r+.7827717662*a-.808675766*o}function Af(t,e={}){let n=typeof performance<"u"?()=>performance.now():()=>0,r=e.size??64,a=e.maxDitherDist??.25,o=e.deadZone??.08,s=e.chromaWeight??4,i=Math.min(256,t.length);if(i<1)throw new Error("[palette] empty palette");let l=n(),c=new Uint8Array(256*4),u=new Float64Array(i*3);for(let D=0;D<i;D++){let Z=t[D],C=Z>>16&255,S=Z>>8&255,nt=Z&255;c[D*4]=C,c[D*4+1]=S,c[D*4+2]=nt,c[D*4+3]=255,kf(wr(C),wr(S),wr(nt)),u[D*3]=gr[0],u[D*3+1]=gr[1],u[D*3+2]=gr[2]}let f=Array.from({length:i},(D,Z)=>Z).sort((D,Z)=>u[D*3]-u[Z*3]),m=new Float64Array(i),p=new Float64Array(i),M=new Float64Array(i),b=new Int32Array(i);for(let D=0;D<i;D++){let Z=f[D];m[D]=u[Z*3],p[D]=u[Z*3+1],M[D]=u[Z*3+2],b[D]=Z}let w=new Int32Array(i+1),g=[],_=[];for(let D=0;D<i;D++){w[D]=g.length;for(let Z=0;Z<i;Z++){if(Z===D)continue;let C=u[D*3]-u[Z*3],S=(u[D*3+1]-u[Z*3+1])*s,nt=(u[D*3+2]-u[Z*3+2])*s,H=C*C+S*S+nt*nt;if(H>1e-10&&H<=a*a){let A=u[Z*3]-u[D*3],k=u[Z*3+1]-u[D*3+1],E=u[Z*3+2]-u[D*3+2];g.push(Z),_.push(A,k,E,A*A+k*k+E*E)}}}w[i]=g.length;let h=Int32Array.from(g),d=Float64Array.from(_),y=new Float64Array(r);for(let D=0;D<r;D++){let Z=(D+.5)/r;y[D]=Z<=.04045?Z/12.92:Math.pow((Z+.055)/1.055,2.4)}let x=new Uint8Array(r*r*r*4),T={size:r,data:x,palette:c,count:i,buildMs:0},U=0,F=!1,G=n()-l;function V(D){let Z=D*r*r*4,C=y[D];for(let S=0;S<r;S++){let nt=y[S],H=-1;for(let A=0;A<r;A++,Z+=4){let k=y[A],E=Math.cbrt(.4122214708*k+.5363325363*nt+.0514459929*C),N=Math.cbrt(.2119034982*k+.6806995451*nt+.1073969566*C),tt=Math.cbrt(.0883024619*k+.2817188376*nt+.6299787005*C),q=.2104542553*E+.793617785*N-.0040720468*tt,j=1.9779984951*E-2.428592205*N+.4505937099*tt,Q=.0259040371*E+.7827717662*N-.808675766*tt,z=0,I=i;for(;z<I;){let B=z+I>>1;m[B]<q?z=B+1:I=B}let P=z,X=z-1,ot=0,gt=1/0;if(H>=0){let B=u[H*3]-q,at=j-u[H*3+1],dt=Q-u[H*3+2];gt=(B*B+at*at+dt*dt)*(1+1e-12)+1e-300}for(;;){let B=!1;if(P<i){let at=m[P]-q;if(at*at<gt){let dt=j-p[P],Rt=Q-M[P],L=at*at+dt*dt+Rt*Rt;L<gt&&(gt=L,ot=b[P]),P++,B=!0}else P=i}if(X>=0){let at=m[X]-q;if(at*at<gt){let dt=j-p[X],Rt=Q-M[X],L=at*at+dt*dt+Rt*Rt;L<gt&&(gt=L,ot=b[X]),X--,B=!0}else X=-1}if(!B)break}H=ot;let Tt=ot,St=0,Ot=gt,kt=u[ot*3],ht=u[ot*3+1],zt=u[ot*3+2],ct=q-kt,Lt=j-ht,Et=Q-zt;for(let B=w[ot],at=w[ot+1];B<at;B++){let dt=B*4,Rt=d[dt],L=d[dt+1],et=d[dt+2],ft=ct*Rt+Lt*L+Et*et;if(ft<=0)continue;let rt=ft/d[dt+3];rt>.5&&(rt=.5);let it=kt+Rt*rt-q,xt=ht+L*rt-j,yt=zt+et*rt-Q,Ct=it*it+xt*xt+yt*yt;Ct<Ot-1e-9&&(Ot=Ct,Tt=h[B],St=rt)}St<o&&(St=0),x[Z]=ot,x[Z+1]=Tt,x[Z+2]=Math.round(St*510),x[Z+3]=255}}}function W(){let D=Z=>Math.min(r-1,Z*r/255|0);for(let Z=0;Z<i;Z++){let C=D(c[Z*4]),S=D(c[Z*4+1]),nt=D(c[Z*4+2]);for(let A=-1;A<=1;A++)for(let k=-1;k<=1;k++)for(let E=-1;E<=1;E++){let N=C+E,tt=S+k,q=nt+A;if(N<0||tt<0||q<0||N>=r||tt>=r||q>=r)continue;let j=(N+r*(tt+r*q))*4;x[j]===Z&&(x[j+2]=0)}let H=(C+r*(S+r*nt))*4;x[H]=Z,x[H+1]=Z,x[H+2]=0}}return{lut:T,get done(){return F},get progress(){return F?1:U/(r+1)},step(D=1/0){if(F)return!0;let Z=n();do V(U++);while(U<r&&n()-Z<D);return U>=r&&(W(),F=!0),G+=n()-Z,T.buildMs=G,F}}}function _f(t,e={}){let n=Af(t,e);return n.step(1/0),n.lut}function Tf(t,e={}){let n=typeof t=="string"?mi.get(t):Ts.get(t);if(n)return Promise.resolve(n);let r=Eo.get(t);if(r)return r.promise;let a=typeof t=="string"?Q0.get(t):t;if(!a)return Promise.resolve(null);let o=Af(a),s=e.sliceMs??4,i=(async()=>{for(;!o.done;){if(await R1(),Eo.get(t)!==l)return typeof t=="string"?J0(t):o.lut;o.step(s)}return Sf(t,o.lut),o.lut})(),l={builder:o,promise:i};return Eo.set(t,l),i}function Sf(t,e){Eo.delete(t),typeof t=="string"?mi.set(t,e):Ts.set(t,e)}function J0(t){let e=Eo.get(t);if(e)return e.builder.step(1/0),Sf(t,e.builder.lut),e.builder.lut;if(typeof t=="string"){let r=mi.get(t);if(!r){let a=Q0.get(t);if(!a)return null;r=_f(a),mi.set(t,r)}return r}let n=Ts.get(t);return n||(n=_f(t),Ts.set(t,n)),n}function Or(t){return kf(wr(t>>16&255),wr(t>>8&255),wr(t&255)),[gr[0],gr[1],gr[2]]}function Ss(t,e,n){let r=(t+.3963377774*e+.2158037573*n)**3,a=(t-.1055613458*e-.0638541728*n)**3,o=(t-.0894841775*e-1.291485548*n)**3,s=i=>{let l=i<=.0031308?i*12.92:1.055*Math.pow(Math.max(0,i),.4166666666666667)-.055;return Math.max(0,Math.min(255,Math.round(l*255)))};return s(4.0767416621*r-3.3077115913*a+.2309699292*o)<<16|s(-1.2684380046*r+2.6097574011*a-.3413193965*o)<<8|s(-.0041960863*r-.7034186147*a+1.707614701*o)}function In(t,e,n={}){if(!t||!t.length)throw new Error("rampFrom: at least one anchor");let r=Math.max(1,e|0),a=t.map(Or);if(a.length===1){let[i,l,c]=a[0],u=n.spread??.3,f=Math.max(.04,i-u),m=Math.min(.98,i+u),p=[];for(let M=0;M<r;M++){let b=r===1?.5:M/(r-1),w=f+(m-f)*b,g=1-Math.min(1,Math.abs(w-i)/Math.max(.001,u))*.6;p.push(Ss(w,l*g,c*g))}return p}let o=[],s=a.length-1;for(let i=0;i<r;i++){let l=r===1?0:i/(r-1)*s,c=Math.min(s-1,Math.floor(l)),u=l-c,f=a[c],m=a[c+1];o.push(Ss(f[0]+(m[0]-f[0])*u,f[1]+(m[1]-f[1])*u,f[2]+(m[2]-f[2])*u))}return o}function I1(t=16,e=.15,n=.96){let r=[];for(let a=0;a<t;a++)r.push(Ss(e+(n-e)*(t===1?0:a/(t-1)),0,0));return r}function Ef(t){let e=O1(t);if(e.count>256)throw new Error(e.message);return e.colors}function O1(t,e={}){let n=[],r=new Set,a=[],o=w=>(w=w&16777215,r.has(w)?0:(r.add(w),n.push(w),1)),s=t&&t.names||[];(t&&t.ramps||[]).forEach((w,g)=>{let _=Array.isArray(w)?w:In(w.anchors,w.steps,{spread:w.spread}),h=0;for(let d of _)h+=o(d);a.push({name:s[g]??`ramp ${g}`,size:_.length,adds:h})});let i=0;for(let w of t&&t.colors||[])i+=o(w);if(i&&a.push({name:"colors",size:(t&&t.colors||[]).length,adds:i}),t&&t.grey){i=0;for(let w of I1(t.grey))i+=o(w);a.push({name:"grey",size:t.grey,adds:i})}let l=e.twin??.012,c=n.map(Or),u=0;for(let w=0;w<c.length;w++)for(let g=0;g<w;g++)if(Math.hypot(c[w][0]-c[g][0],c[w][1]-c[g][1],c[w][2]-c[g][2])<l){u++;break}let f=n.length,m=e.near??224,p=f<=256,M=[...a].sort((w,g)=>g.adds-w.adds).slice(0,5).map(w=>`${w.name} +${w.adds}`).join(", "),b=`palette: ${f} colours of 256 (${256-f} left)`;return f>m&&(b=(p?`palette: ${f} colours (near the cap: at most 256, ${256-f} left).`:`buildPalette: ${f} colours (at most 256: ${f-256} over).`)+` Biggest additions: ${M}. ${u} colours are near-twins of another (Oklab < ${l}). What to cut: fewer steps in mix / lit ramps (4\u20135 instead of 6\u20139); slice each ramp to the steps a plane really paints (body \xB1 2) before mixRamps / litRamp; mix ramps only for materials a light covers in BIG areas (props snap fine to their own ramps); one ramp per far plane, not per object; drop \`grey\` when the materials already hold neutrals.`),{count:f,left:256-f,colors:n,ramps:a,twins:u,ok:p,message:b}}function tl(t,e={}){let n=e.exposure??1,r=e.tint??[1,1,1],a=e.shoulder??.6,o=e.contrast??1,s=e.saturation??1,i=[0,0,0];for(let u=0;u<3;u++){let f=Math.max(0,t[u]*n*r[u]);a<.999&&f>a&&(f=a+(1-a)*(1-Math.exp(-(f-a)/(1-a)))),f=Math.min(1,f),i[u]=f<=.0031308?f*12.92:1.055*Math.pow(f,1/2.4)-.055,i[u]=(i[u]-.5)*o+.5}let l=.2126*i[0]+.7152*i[1]+.0722*i[2],c=0;for(let u=0;u<3;u++)c=c<<8|Math.max(0,Math.min(255,Math.round((l+(i[u]-l)*s)*255)));return c}function N1(t,e,n={}){let r=n.fill??[.1,.1,.1],a=Math.max(2,n.steps??6),o=Math.max(2,n.levels??12),s=n.litClamp??.7,i=t.length,l=Math.round((n.from??.15)*(i-1)),c=Math.round((n.to??.85)*(i-1)),u=[];for(let M=Math.min(l,c);M<=Math.max(l,c);M++){let b=F1(t[M]);for(let w=0;w<o;w++){let g=w/(o-1),_=[0,0,0];for(let y=0;y<3;y++)_[y]=b[y]*(r[y]+e[y]*g);let h=Math.max(_[0],_[1],_[2]);if(h>s)for(let y=0;y<3;y++)_[y]*=s/h;if(n.fog&&n.fogAmount)for(let y=0;y<3;y++)_[y]+=(n.fog[y]-_[y])*n.fogAmount;let d=tl(_,n.grade);u.push([Or(d)[0],d])}}u.sort((M,b)=>M[0]-b[0]);let f=u[0][0],m=u[u.length-1][0],p=[];for(let M=0;M<a;M++){let b=f+(m-f)*M/a,w=f+(m-f)*(M+1)/a,g=0,_=0,h=0,d=0;for(let[y,x]of u){if(y<b||(M<a-1?y>=w:y>m))continue;let T=Or(x);g+=T[0],_+=T[1],h+=T[2],d++}if(d){let y=Ss(g/d,_/d,h/d);p[p.length-1]!==y&&p.push(y)}}return p}function zf(t,e,n={}){let r=[];for(let a of t)for(let o of e)r.push(N1(a,o,n));return r}var wr,Q0,mi,Ts,gr,Eo,R1,zo=Qe(()=>{wr=t=>{let e=t/255;return e<=.04045?e/12.92:Math.pow((e+.055)/1.055,2.4)},Q0=new Map,mi=new Map,Ts=new WeakMap;gr=new Float64Array(3);Eo=new Map,R1=()=>new Promise(t=>{if(typeof MessageChannel<"u"){let e=new MessageChannel;e.port1.onmessage=()=>{e.port1.close(),t(void 0)},e.port2.postMessage(0)}else setTimeout(t,0)})});function Lf(t){let e={on:!1,floor:0,ceil:2,win:120,downWins:2,n:0,slow:0,fast:0,slowWins:0,backoff:1,hold:0,probing:!1,skip:!0,verify:!1,changes:0,last:"",from:0,everFast:!1},n=new Float64Array(12),r=0,a=1,o=2,s=3,i=4,l=5,c=6,u=7,f=8,m=9,p=10,M=11;n[o]=1/0,n[l]=18.5,n[s]=18.5,n[c]=2e4,n[f]=2e3;function b(){e.n=0,e.slow=0,e.fast=0,n[a]=0,n[u]=0}function w(d,y){d>e.hold&&(e.hold=d);let x=y+750*d/45;x>n[m]&&(n[m]=x)}function g(d,y,x){t.apply(Ba[d],y),e.hold=0,n[m]=0,w(45,x),b(),e.slowWins=0,e.everFast=!1,e.changes++,e.last=y}function _(d,y,x=!1){let T=Ba.indexOf(t.tier());T<=e.floor||(e.probing&&(e.probing=!1,e.backoff=Math.min(16,e.backoff*2)),g(x?e.floor:T-1,"slow",d),e.verify=!0,e.from=T,n[M]=y)}function h(d,y){if(!e.verify||(e.verify=!1,y<=.85*n[M]))return!0;let x=Ba.indexOf(t.tier());return y>250&&(y=250),y<n[o]&&(n[o]=y),n[s]=Math.max(n[l],n[o]*1.3),x<e.ceil&&g(Math.min(e.ceil,Math.max(x+1,e.from)),"same",d),!1}return{get on(){return e.on},set(d,y=0){if(!d){e.on=!1,e.probing=!1;return}let x=typeof d=="object"?d:{},T=Ba.indexOf(x.floor??"low"),U=Ba.indexOf(x.ceil??"high");e.floor=T<0?0:T,e.ceil=Math.max(e.floor,U<0?2:U),n[l]=typeof x.slowMs=="number"&&x.slowMs>0?x.slowMs:18.5,n[c]=typeof x.upAfterMs=="number"&&x.upAfterMs>=0?x.upAfterMs:2e4,n[f]=typeof x.windowMs=="number"&&x.windowMs>0?x.windowMs:2e3,e.win=Math.max(3,(typeof x.windowFrames=="number"?x.windowFrames:120)|0),e.downWins=Math.max(1,(typeof x.downWindows=="number"?x.downWindows:2)|0),e.on||(b(),e.slowWins=0,e.backoff=1,e.probing=!1,e.skip=!0,e.verify=!1,e.everFast=!1,n[i]=0,n[o]=1/0,n[s]=n[l],n[p]=0,e.hold=0,n[m]=0,w(30,y)),e.on=!0},get floorIndex(){return e.floor},get ceilIndex(){return e.ceil},frame(d){if(!e.on)return;let y=d-n[r];if(n[r]=d,e.skip){e.skip=!1;return}if(!(y>0)||y>2e4)return;if(e.hold>0){if(d<n[m]){e.hold--;return}e.hold=0}if(e.n++,n[u]+=y,n[a]+=y>250?250:y,y>n[s]&&e.slow++,y<(n[o]<1/0?Math.max(66,n[o]*1.3):66)&&(e.fast++,e.everFast=!0),e.fast===0&&(e.n>=3&&n[u]>=1e3||e.n>=2&&n[u]>=3e3||!e.everFast&&y>=2e3)){let G=n[u]/e.n;n[p]=G,n[i]=0,b(),e.slowWins=0,h(d,G)&&_(d,G,!0);return}if(e.n<3||e.n<e.win&&n[u]<n[f])return;let x=n[a]/e.n,T=e.slow>e.n*.1,U=n[u],F=U/e.n;if(n[p]=F,Ba.indexOf(t.tier())<=e.floor&&x<n[o]&&(n[o]=x),n[s]=n[o]<1/0?Math.max(n[l],n[o]*1.3):n[l],b(),!!h(d,F)){if(!T){e.slowWins=0,n[i]+=U,e.probing&&n[i]>8e3&&(e.probing=!1,e.backoff=1);return}n[i]=0,!(++e.slowWins<e.downWins)&&(e.slowWins=0,_(d,F))}},newScene(d){if(b(),e.slowWins=0,e.verify=!1,e.hold=0,n[m]=0,w(45,d),!e.on)return;let y=Ba.indexOf(t.tier());y<e.ceil&&n[i]>=n[c]*e.backoff&&(n[i]=0,e.probing=!0,g(y+1,"probe",d))},hold(d,y){e.on&&w(d,y)},hidden(){e.skip=!0},info(d){return{tier:d,floor:Ba[e.floor],ceil:Ba[e.ceil],slowWindows:e.slowWins,probing:e.probing,changes:e.changes,last:e.last,thresholdMs:n[s],goodMs:n[i],avgMs:n[p],windowFrames:e.n,held:e.hold}}}}var Ba,el=Qe(()=>{Ba=["low","med","high"]});var Ff,Rf,If,Of=Qe(()=>{Ua();Ff=`${Dn}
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
`,Rf=`#version 300 es
precision highp float;
uniform vec4 u_rect;        // x0, y0, x1, y1 in buffer px
uniform vec2 u_bufSize;
void main() {
  vec2 c = vec2(float(gl_VertexID & 1), float((gl_VertexID >> 1) & 1));
  vec2 pos = mix(u_rect.xy, u_rect.zw, c);
  gl_Position = vec4(pos / u_bufSize * 2.0 - 1.0, 0.0, 1.0);
}
`,If=`${Dn}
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
`});function Uf(t,e,n){let r=n.width,a=n.height,o=n.depth||hn,s=o.bgStart,i=Math.round(o.playMin*255),l={internalFormat:t.RG8,format:t.RG,type:t.UNSIGNED_BYTE},c=we(t,{width:r,height:a,depth:!0,attachments:[{},{},l]}),u=nn(t,{width:1,height:1,...l,data:new Uint8Array(2)}),f=Ie(t,Ye,Ff,"sky"),m=Ie(t,Rf,If,"layer");t.useProgram(m.program),t.uniform1i(m.loc.u_albedo,0),t.uniform1i(m.loc.u_aux,1),t.uniform1i(m.loc.u_mat,2),t.uniform1i(m.loc.u_hasMat,0),t.uniform2f(m.loc.u_bufSize,r,a);let p=[],M=null,b=null,w=0,g=!1,_=new Set,h={count:1,world:0,sky:-1,far:-1,farPar:new Float32Array(2),camRange:new Float32Array(2),scroll:new Int32Array(qe*2),par:new Float32Array(qe*2),z:new Float32Array(qe).fill(-10),frac:new Float64Array(qe*2),anchor:new Int32Array(qe*2),kind:new Uint8Array(qe),px:new Float64Array(qe),py:new Float64Array(qe),lx:new Float64Array(qe),ly:new Float64Array(qe)},d=!1,y=new Float32Array(3),x=new Float32Array(6),T={layers:0,chunks:0,bytes:0,fullBytes:0,reused:0,created:0,uploads:0,rectUploads:0};function U(){for(let q of p)for(let j of q.chunks)j.tex&&t.deleteTexture(j.tex),j.aux&&t.deleteTexture(j.aux),j.mat&&t.deleteTexture(j.mat);p=[]}function F(q){let j=[{kind:0,z:o.Z.SURFACE,px:1,py:1,lx:0,ly:0}],Q=!1,z=null;for(let I of q){let P=I.parallax?I.parallax[0]:1,X=I.parallax?I.parallax[1]:1;P===1&&X===1||(I.z>=o.skyZ&&(Q=!0),I.z>s&&(!z||I.z>z.z)&&(z=I),j.push({kind:1,z:I.z,px:P,py:X,lx:I.x||0,ly:I.y||0}))}if(!Q&&!z&&j.push({kind:2,z:1,px:0,py:0,lx:0,ly:0}),j.sort((I,P)=>I.z-P.z),j.length>qe)for(d||(d=!0,console.warn(`[gbuffer] more than ${qe-2} parallax layers: the farthest share the world scroll class`));j.length>qe;){let I=j.length-1;for(;I>=0&&j[I].kind!==1;)I--;j.splice(I,1)}h.count=j.length,h.sky=-1,h.far=-1,h.z.fill(-10);for(let I=0;I<j.length;I++){let P=j[I];h.kind[I]=P.kind,h.px[I]=P.px,h.py[I]=P.py,h.lx[I]=P.lx,h.ly[I]=P.ly,h.par[I*2]=P.px,h.par[I*2+1]=P.py,P.kind===0?h.world=I:P.kind===2&&(h.sky=I),P.kind===1&&(h.z[I]=P.z,z&&P.z===z.z&&(h.far=I))}h.far>=0&&!Q&&(h.sky=h.far),h.farPar[0]=h.far>=0?h.px[h.far]:1,h.farPar[1]=h.far>=0?h.py[h.far]:1,h.camRange[0]=z&&h.farPar[0]>0?Math.max(0,Math.round((z.width-(r-2*Pn))/h.farPar[0])):0,h.camRange[1]=z&&h.farPar[1]>0?Math.max(0,Math.round((z.height-(a-2*Pn))/h.farPar[1])):0}function G(q,j,Q,z,I,P){for(let X=z;X<P;X++){let ot=X*j;for(let gt=Q;gt<I;gt++)if((q[ot+gt]&255)!==0)return 1}return 0}function V(q,j,Q,z,I,P){for(let X=z;X<P;X++){let ot=X*j;for(let gt=Q;gt<I;gt++){let Tt=q[ot+gt];if((Tt&65280)!==0){let St=Tt&255;if(St>=i&&St<=P1)return!0}}}return!1}function W(q,j){return(q.byteOffset&3)===0?new Uint32Array(q.buffer,q.byteOffset,j):null}function D(q,j,Q,z){let I=[],P=new Map;for(let X=0;X<Q;X++){let ot=new Map,gt=0;for(;gt<j;){if(!(q[X*j+gt]&1)){gt++;continue}let Tt=gt;for(;Tt<j&&q[X*j+Tt]&1&&Tt-gt<z;)Tt++;let St=gt*4096+Tt,Ot=P.get(St);if(Ot&&Ot[3]<z)Ot[3]++,ot.set(St,Ot);else{let kt=[gt,X,Tt-gt,1];I.push(kt),ot.set(St,kt)}gt=Tt}P=ot}return I}function Z(q,j,Q){let z=q.src;if(!z)return;t.pixelStorei(t.UNPACK_ROW_LENGTH,q.w),t.pixelStorei(t.UNPACK_SKIP_PIXELS,j.cx),t.pixelStorei(t.UNPACK_SKIP_ROWS,j.cy);let I=Q?Q.get(j.cw*8192+j.ch):null;if(I&&I.length){let X=I.pop();j.tex=X[0],j.aux=X[1],t.bindTexture(t.TEXTURE_2D,j.tex),t.texSubImage2D(t.TEXTURE_2D,0,0,0,j.cw,j.ch,t.RGBA,t.UNSIGNED_BYTE,z.albedo),t.bindTexture(t.TEXTURE_2D,j.aux),t.texSubImage2D(t.TEXTURE_2D,0,0,0,j.cw,j.ch,t.RGBA,t.UNSIGNED_BYTE,z.aux),T.reused++}else j.tex=nn(t,{width:j.cw,height:j.ch,data:z.albedo}),j.aux=nn(t,{width:j.cw,height:j.ch,data:z.aux}),T.created++;let P=z.mat;P&&P.length>=q.w*q.h*2&&(t.pixelStorei(t.UNPACK_ALIGNMENT,1),j.mat?(t.bindTexture(t.TEXTURE_2D,j.mat),t.texSubImage2D(t.TEXTURE_2D,0,0,0,j.cw,j.ch,t.RG,t.UNSIGNED_BYTE,P)):j.mat=nn(t,{width:j.cw,height:j.ch,...l,data:P}),t.pixelStorei(t.UNPACK_ALIGNMENT,4),g=!0),t.pixelStorei(t.UNPACK_ROW_LENGTH,0),t.pixelStorei(t.UNPACK_SKIP_PIXELS,0),t.pixelStorei(t.UNPACK_SKIP_ROWS,0),T.uploads++}function C(q){if(!(!M||M.has(q.name)||!q.src)){for(let j of q.chunks)if(!j.tex)return;q.src=null}}function S(q,j){let Q=new Map;for(let P of p)for(let X of P.chunks){if(X.mat&&(t.deleteTexture(X.mat),X.mat=null),!X.tex||!X.aux)continue;let ot=X.cw*8192+X.ch,gt=Q.get(ot);gt||Q.set(ot,gt=[]),gt.push([X.tex,X.aux])}p=[],g=!1,M=j&&j.keep?new Set(j.keep):null;let z=Math.min(e.maxTextureSize,4096),I=Math.max(1,Math.floor(z/Je));T.reused=0,T.created=0,T.uploads=0,T.bytes=0,T.fullBytes=0,T.chunks=0;for(let P of q||[]){let X=P&&P.width|0,ot=P&&P.height|0;if(!(X>0&&ot>0)||!P.albedo||!P.aux||P.albedo.length<X*ot*4||P.aux.length<X*ot*4){j&&j.restore&&P&&P.albedo==null&&P.aux==null||console.warn(`[gbuffer] skipping malformed layer "${P&&P.name}"`);continue}let gt=Math.ceil(X/Je),Tt=Math.ceil(ot/Je),St=new Uint8Array(gt*Tt),Ot=W(P.aux,X*ot),kt=0;for(let ct=0;ct<Tt;ct++)for(let Lt=0;Lt<gt;Lt++){let Et=Ot?G(Ot,X,Lt*Je,ct*Je,Math.min(X,Lt*Je+Je),Math.min(ot,ct*Je+Je)):1;St[ct*gt+Lt]=Et,Et&1&&kt++}let ht=[];if(kt>=C1*gt*Tt){for(let ct=0;ct<ot;ct+=z)for(let Lt=0;Lt<X;Lt+=z)ht.push({tex:null,aux:null,cx:Lt,cy:ct,cw:Math.min(z,X-Lt),ch:Math.min(z,ot-ct)});for(let ct=0;ct<St.length;ct++)St[ct]|=4}else for(let[ct,Lt,Et,B]of D(St,gt,Tt,I)){let at=ct*Je,dt=Lt*Je;ht.push({tex:null,aux:null,cx:at,cy:dt,cw:Math.min(X,at+Et*Je)-at,ch:Math.min(ot,dt+B*Je)-dt});for(let Rt=Lt;Rt<Lt+B;Rt++)for(let L=ct;L<ct+Et;L++)St[Rt*gt+L]|=4}let zt={name:P.name,z:P.z,px:P.parallax?P.parallax[0]:1,py:P.parallax?P.parallax[1]:1,x:P.x||0,y:P.y||0,w:X,h:ot,chunks:ht,src:P,cols:gt,rows:Tt,cells:St};for(let ct of ht)T.bytes+=ct.cw*ct.ch*8,Z(zt,ct,Q);T.fullBytes+=X*ot*8,T.chunks+=ht.length,p.push(zt)}for(let P of Q.values())for(let X of P)t.deleteTexture(X[0]),t.deleteTexture(X[1]);for(let P of p)C(P);T.layers=p.length,p.sort((P,X)=>X.z-P.z),F(q||[]),t.bindTexture(t.TEXTURE_2D,null)}function nt(q,j,Q,z,I){let P=null;for(let kt=0;kt<p.length;kt++)if(p[kt].name===q){P=p[kt];break}if(!P)return!1;let X=P.src;if(!X)return _.has(q)||(_.add(q),console.warn(`[gbuffer] updateLayerRect("${q}"): the layer's CPU arrays were released (setLayers keep list)`)),!1;let ot=Math.max(0,Math.floor(j)),gt=Math.max(0,Math.floor(Q)),Tt=Math.min(P.w,Math.ceil(j+z)),St=Math.min(P.h,Math.ceil(Q+I));if(Tt<=ot||St<=gt)return!0;let Ot=W(X.aux,P.w*P.h);for(let kt=Math.floor(gt/Je);kt<=Math.floor((St-1)/Je);kt++)for(let ht=Math.floor(ot/Je);ht<=Math.floor((Tt-1)/Je);ht++){let zt=kt*P.cols+ht,ct=P.cells[zt]&4,Lt=ht*Je,Et=kt*Je,B=Math.min(P.w,Lt+Je)-Lt,at=Math.min(P.h,Et+Je)-Et,dt=Ot?G(Ot,P.w,Lt,Et,Lt+B,Et+at):1;if(P.cells[zt]=dt|ct,!ct&&dt&1){let Rt={tex:null,aux:null,cx:Lt,cy:Et,cw:B,ch:at};Z(P,Rt,null),P.chunks.push(Rt),P.cells[zt]|=4,T.chunks++,T.bytes+=B*at*8}}t.pixelStorei(t.UNPACK_ROW_LENGTH,P.w);for(let kt=0;kt<P.chunks.length;kt++){let ht=P.chunks[kt];if(!ht.tex||!ht.aux)continue;let zt=Math.max(ot,ht.cx),ct=Math.max(gt,ht.cy),Lt=Math.min(Tt,ht.cx+ht.cw),Et=Math.min(St,ht.cy+ht.ch);if(Lt<=zt||Et<=ct)continue;t.pixelStorei(t.UNPACK_SKIP_PIXELS,zt),t.pixelStorei(t.UNPACK_SKIP_ROWS,ct),t.bindTexture(t.TEXTURE_2D,ht.tex),t.texSubImage2D(t.TEXTURE_2D,0,zt-ht.cx,ct-ht.cy,Lt-zt,Et-ct,t.RGBA,t.UNSIGNED_BYTE,X.albedo),t.bindTexture(t.TEXTURE_2D,ht.aux),t.texSubImage2D(t.TEXTURE_2D,0,zt-ht.cx,ct-ht.cy,Lt-zt,Et-ct,t.RGBA,t.UNSIGNED_BYTE,X.aux);let B=X.mat;B&&B.length>=P.w*P.h*2&&(t.pixelStorei(t.UNPACK_ALIGNMENT,1),ht.mat?(t.bindTexture(t.TEXTURE_2D,ht.mat),t.texSubImage2D(t.TEXTURE_2D,0,zt-ht.cx,ct-ht.cy,Lt-zt,Et-ct,t.RG,t.UNSIGNED_BYTE,B)):(t.pixelStorei(t.UNPACK_SKIP_PIXELS,ht.cx),t.pixelStorei(t.UNPACK_SKIP_ROWS,ht.cy),ht.mat=nn(t,{width:ht.cw,height:ht.ch,...l,data:B}),g=!0),t.pixelStorei(t.UNPACK_ALIGNMENT,4))}return t.pixelStorei(t.UNPACK_ROW_LENGTH,0),t.pixelStorei(t.UNPACK_SKIP_PIXELS,0),t.pixelStorei(t.UNPACK_SKIP_ROWS,0),t.bindTexture(t.TEXTURE_2D,null),T.rectUploads++,!0}function H(q,j=0){for(let Q=0;Q<p.length;Q++){let z=p[Q],I=z.x-Math.floor(q[0]*z.px)+Pn,P=z.y-Math.floor(q[1]*z.py)+Pn,X=Math.max(0,Math.floor((-j-I)/Je)),ot=Math.min(z.cols-1,Math.floor((r+j-1-I)/Je)),gt=Math.max(0,Math.floor((-j-P)/Je)),Tt=Math.min(z.rows-1,Math.floor((a+j-1-P)/Je));for(let St=gt;St<=Tt;St++)for(let Ot=X;Ot<=ot;Ot++){let kt=St*z.cols+Ot,ht=z.cells[kt];if(ht&1){if(!(ht&8)){let zt=z.src,ct=zt?W(zt.aux,z.w*z.h):null,Lt=ct?V(ct,z.w,Ot*Je,St*Je,Math.min(z.w,Ot*Je+Je),Math.min(z.h,St*Je+Je)):!0;ht=z.cells[kt]=ht|8|(Lt?2:0)}if(ht&2)return!0}}}return!1}function A(q){let j=2166136261;for(let Q=0;Q<p.length;Q++){let z=p[Q];j=Math.imul(j^Math.floor(q[0]*z.px),16777619),j=Math.imul(j^Math.floor(q[1]*z.py),16777619)}return j&1073741823}function k(q){let j=q[0],Q=q[1];for(let z=0;z<h.count;z++){if(h.kind[z]===2){h.frac[z*2]=0,h.frac[z*2+1]=0,h.anchor[z*2]=0,h.anchor[z*2+1]=0,h.scroll[z*2]=-Pn,h.scroll[z*2+1]=-Pn;continue}let P=j*h.px[z],X=Q*h.py[z],ot=Math.floor(P),gt=Math.floor(X);h.frac[z*2]=Math.round((P-ot)*4096)/4096,h.frac[z*2+1]=Math.round((X-gt)*4096)/4096,h.scroll[z*2]=ot-h.lx[z]-Pn,h.scroll[z*2+1]=gt-h.ly[z]-Pn,h.anchor[z*2]=Pf(h.scroll[z*2]),h.anchor[z*2+1]=Pf(h.scroll[z*2+1])}}function E(q,j,Q,z,I){if(!p.length)return 0;let P=0;t.useProgram(m.program),t.uniform2f(m.loc.u_bufSize,Q,z);for(let X=0;X<p.length;X++){let ot=p[X],gt=ot.x-Math.floor(q*ot.px)+Pn+I,Tt=ot.y-Math.floor(j*ot.py)+Pn+I;for(let St=0;St<ot.chunks.length;St++){let Ot=ot.chunks[St];if(!Ot.tex)continue;let kt=gt+Ot.cx,ht=Tt+Ot.cy;kt>=Q||ht>=z||kt+Ot.cw<=0||ht+Ot.ch<=0||(t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,Ot.tex),t.activeTexture(t.TEXTURE1),t.bindTexture(t.TEXTURE_2D,Ot.aux),t.activeTexture(t.TEXTURE2),t.bindTexture(t.TEXTURE_2D,Ot.mat||u),t.uniform1i(m.loc.u_hasMat,Ot.mat?1:0),t.uniform4f(m.loc.u_rect,kt,ht,kt+Ot.cw,ht+Ot.ch),t.uniform2i(m.loc.u_off,kt,ht),t.drawArrays(t.TRIANGLE_STRIP,0,4),P++)}}return P}function N(q,j){let Q=q.camF[0],z=q.camF[1],I=0;k(q.camF),c.bind(),t.disable(t.BLEND),t.enable(t.DEPTH_TEST),t.depthFunc(t.LEQUAL),t.depthMask(!0),t.clearBufferfv(t.COLOR,0,Nf),t.clearBufferfv(t.COLOR,1,Df),t.clearBufferfv(t.COLOR,2,D1),t.clearBufferfv(t.DEPTH,0,Cf),t.useProgram(f.program),t.uniform2f(f.loc.u_view,r-2*Pn,a-2*Pn),t.uniform3fv(f.loc.u_top,q.skyTop),t.uniform3fv(f.loc.u_bottom,q.skyBottom),t.uniform3fv(f.loc.u_glowColor,q.skyGlowColor),y[0]=q.skyGlow[0]*(r-2*Pn),y[1]=q.skyGlow[1]*(a-2*Pn),y[2]=q.skyGlow[2]*(a-2*Pn),t.uniform3fv(f.loc.u_glow,y);let P=h.sky>=0?h.sky:h.world;t.uniform2i(f.loc.u_scroll,h.scroll[P*2],h.scroll[P*2+1]);let X=h.kind[P]===2;return x[0]=X?1:h.px[P],x[1]=X?1:h.py[P],x[2]=X?0:h.camRange[0],x[3]=X?0:h.camRange[1],x[4]=q.skyGlowPar||0,x[5]=q.skyGlowParY||0,t.uniform2fv(f.loc.u_par,x,0,2),t.uniform2fv(f.loc.u_camRange,x,2,2),t.uniform2fv(f.loc.u_glowPar,x,4,2),t.bindVertexArray(null),t.drawArrays(t.TRIANGLES,0,3),I++,I+=E(Q,z,r,a,0),j&&j.flush(Math.floor(Q)-Pn,Math.floor(z)-Pn,r,a)>0&&I++,t.disable(t.DEPTH_TEST),t.depthMask(!1),I}function tt(q,j,Q){(!b||w!==Q)&&(b&&b.dispose(),b=we(t,{width:r+2*Q,height:a+2*Q,depth:!0,attachments:[{},{}]}),w=Q);let z=q.camF[0],I=q.camF[1],P=r+2*Q,X=a+2*Q;b.bind(),t.disable(t.BLEND),t.enable(t.DEPTH_TEST),t.depthFunc(t.LEQUAL),t.depthMask(!0),t.clearBufferfv(t.COLOR,0,Nf),t.clearBufferfv(t.COLOR,1,Df),t.clearBufferfv(t.DEPTH,0,Cf),t.bindVertexArray(null);let ot=E(z,I,P,X,Q);return j&&j.redraw(Math.floor(z)-Pn-Q,Math.floor(I)-Pn-Q,P,X)>0&&ot++,t.disable(t.DEPTH_TEST),t.depthMask(!1),ot}return{target:c,get albedo(){return c.tex[0]},get aux(){return c.tex[1]},get mat(){return c.tex[2]},get hasMat(){return g},get wideTarget(){return b},classes:h,setLayers:S,get pending(){return 0},updateLayerRect:nt,emissiveInView:H,scrollHash:A,render:N,renderWide:tt,freeWide(){b&&(b.dispose(),b=null,w=0)},stats:T,layerNames:()=>p.map(q=>q.name),scrollClasses(){let q=[];for(let j of p){let Q=j.px===1&&j.py===1,z=h.world;if(!Q){for(let I=0;I<h.count;I++)if(h.kind[I]===1&&h.z[I]===j.z&&h.px[I]===j.px&&h.py[I]===j.py){z=I;break}}q.push({name:j.name,z:j.z,px:j.px,py:j.py,x:j.x,y:j.y,w:j.w,h:j.h,cls:z,kind:Q?"world":"layer"})}return h.sky>=0&&q.push({name:"sky",z:1,px:h.kind[h.sky]===2?0:h.px[h.sky],py:h.kind[h.sky]===2?0:h.py[h.sky],x:0,y:0,w:0,h:0,cls:h.sky,kind:"sky"}),q},describe:()=>p.map(q=>({name:q.name,w:q.w,h:q.h,kept:!!q.src,chunks:q.chunks.map(j=>[j.cx,j.cy,j.cw,j.ch,j.tex?1:0])})),dispose(){U(),b&&b.dispose(),c.dispose(),t.deleteTexture(u),t.deleteProgram(f.program),t.deleteProgram(m.program)}}}var qe,Je,Pn,Nf,Df,Cf,D1,Pf,C1,P1,Qr=Qe(()=>{Qn();Of();cn();qe=8,Je=128,Pn=1,Nf=new Float32Array([0,0,0,0]),Df=new Float32Array([0,0,128/255,128/255]),Cf=new Float32Array([1]),D1=new Float32Array([0,0,0,0]),Pf=t=>(t%4+4)%4,C1=.8,P1=254});var Bf,jf,Xf,qf=Qe(()=>{Ua();Bf=`${Dn}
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
`,jf=`#version 300 es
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
`,Xf=`${Dn}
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
`});function zs(t,e,n){let r=n.width,a=n.height,o=we(t,{width:r,height:a,attachments:[{...Ca(t,e),filter:t.NEAREST}]}),s=Ie(t,Ye,Bf,"extract");t.useProgram(s.program),t.uniform1i(s.loc.u_albedo,0),t.uniform1i(s.loc.u_aux,1);let i=Ie(t,jf,Xf,"extract.light");t.useProgram(i.program),t.uniform2f(i.loc.u_bufSize,r,a);let l=new Float32Array(Es*pi),c=[t.COLOR_ATTACHMENT0],u=0,f=t.createVertexArray(),m=t.createBuffer();return t.bindVertexArray(f),t.bindBuffer(t.ARRAY_BUFFER,m),t.bufferData(t.ARRAY_BUFFER,l.byteLength,t.STREAM_DRAW),t.enableVertexAttribArray(0),t.vertexAttribPointer(0,4,t.FLOAT,!1,pi*4,0),t.vertexAttribDivisor(0,1),t.enableVertexAttribArray(1),t.vertexAttribPointer(1,3,t.FLOAT,!1,pi*4,16),t.vertexAttribDivisor(1,1),t.bindVertexArray(null),t.bindBuffer(t.ARRAY_BUFFER,null),{target:o,get texture(){return o.tex[0]},render(p,M,b,w,g,_=0){if(u=0,o.bind(),t.disable(t.BLEND),t.useProgram(s.program),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,p),t.activeTexture(t.TEXTURE1),t.bindTexture(t.TEXTURE_2D,M),t.uniform2fv(s.loc.u_gain,b.gain),t.bindVertexArray(null),t.drawArrays(t.TRIANGLES,0,3),g<=0)return 1;let h=0;for(let d=0;d<g&&h<Es;d++){let y=w[d];if(!(y.intensity>0)||!(y.radius>0))continue;let x=y.gi;if(x!==void 0&&!(x>0))continue;let T=!!y.soft,U=T?Math.min(32,Math.max(4,y.radius*.3)):Math.min(4,Math.max(1.5,y.radius*.04)),F=y.x+_,G=y.y+_,V=y.intensity*b.lightGain*y.radius/U*(x===void 0?1:x),W=Math.min(r-1-U,Math.max(U+1,F)),D=Math.min(a-1-U,Math.max(U+1,G));if(W!==F||D!==G){let C=1-Math.sqrt((W-F)*(W-F)+(D-G)*(D-G))/y.radius;if(C<=0)continue;V*=C*C,F=W,G=D}let Z=h*pi;l[Z]=F,l[Z+1]=G,l[Z+2]=U,l[Z+3]=T?1:0,l[Z+4]=y.color[0]*V,l[Z+5]=y.color[1]*V,l[Z+6]=y.color[2]*V,h++}return u=h,h===0?1:(t.enable(t.BLEND),t.blendFunc(t.ONE,t.ONE),t.colorMask(!0,!0,!0,!1),t.useProgram(i.program),t.bindVertexArray(f),t.bindBuffer(t.ARRAY_BUFFER,m),t.bufferSubData(t.ARRAY_BUFFER,0,l,0,h*pi),t.drawArraysInstanced(t.TRIANGLE_STRIP,0,4,h),t.bindVertexArray(null),t.colorMask(!0,!0,!0,!0),t.disable(t.BLEND),2)},get lightsDrawn(){return u},copyFrom(p,M){t.bindFramebuffer(t.READ_FRAMEBUFFER,p.fbo),t.readBuffer(t.COLOR_ATTACHMENT0),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,o.fbo),t.drawBuffers(c),t.blitFramebuffer(M,M,M+r,M+a,0,0,r,a,t.COLOR_BUFFER_BIT,t.NEAREST),t.bindFramebuffer(t.READ_FRAMEBUFFER,null),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null)},dispose(){o.dispose(),t.deleteProgram(s.program),t.deleteProgram(i.program),t.deleteVertexArray(f),t.deleteBuffer(m)}}}var Es,pi,$f=Qe(()=>{Qn();qf();Es=256,pi=7});var Sa,Nr,Gf,nl=Qe(()=>{Ua();dr();Sa=16,Nr=8,Gf=`${Dn}
#define MAX_POINTS ${Sa}
#define MAX_AREAS ${Nr}
#define PT_TAPS 72
${Pa}
${ps}
${Lr}
${xs}
float parallaxOf(float z) { return PARALLAX_OF(z); }
${pr}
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
      mrow.x *= ${hf.toFixed(7)};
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
`});function Hf(t,e,n){let r=n.width,a=n.height,o={...Ca(t,e),filter:t.NEAREST},s=we(t,{width:r,height:a,attachments:[o]}),i=we(t,{width:r,height:a,attachments:[o]}),l=Ie(t,Ye,Gf,"composite"),c=l.loc;t.useProgram(l.program),t.uniform1i(c.u_albedo,0),t.uniform1i(c.u_aux,1),t.uniform1i(c.u_sunTex,2),t.uniform1i(c.u_giTex,3),t.uniform1i(c.u_shaftsTex,4),t.uniform1i(c.u_giDir,5),t.uniform1i(c.u_scene,6),t.uniform1i(c.u_darkMap,7),t.uniform1i(c.u_mat,8),t.uniform1i(c.u_matTab,9);let u=new Uint8Array(256),f=new Float32Array(4),m=new Float32Array(4),p=nn(t,{width:32,height:2,data:W0(u)}),M=G0(),b=()=>{let ut=G0();ut!==M&&(M=ut,t.bindTexture(t.TEXTURE_2D,p),t.texSubImage2D(t.TEXTURE_2D,0,0,0,32,2,t.RGBA,t.UNSIGNED_BYTE,W0(u)))};t.uniform2f(c.u_invBuf,1/r,1/a);let w=new Float32Array(4),g=new Float32Array(4),_=new Float32Array(4),h=new Float32Array(Sa*4),d=new Float32Array(Sa*4),y=new Float32Array(Sa*4),x=new Float32Array(Sa),T=new Float32Array(ja),U=new Float32Array(ja),F=new Float32Array(ja*4),G=new Float32Array(ja*4),V=new Float32Array(ja*4),W=new Float32Array(xi),D=new Float32Array(xi),Z=new Float32Array(xi),C=new Int32Array(xi).fill(-1e9),S=0,nt=NaN,H=null,A=!0;function k(ut,K,ee,ie){let oe=-1,ne=0,Kt=-1,le=576;for(let qt=0;qt<xi;qt++){if(S-C[qt]>30){oe<0&&(oe=qt);continue}let bt=W[qt]-ut,jt=D[qt]-K,$t=bt*bt+jt*jt;if($t<4)return C[qt]!==S&&(Z[qt]=Math.min(1,Z[qt]+ee),C[qt]=S,W[qt]=ut,D[qt]=K),Z[qt];C[qt]!==S&&$t<le&&(le=$t,Kt=qt),C[qt]<C[ne]&&(ne=qt)}if(ie)return-1;if(Kt>=0)return Z[Kt]=Math.min(1,Z[Kt]+ee),C[Kt]=S,W[Kt]=ut,D[Kt]=K,Z[Kt];if(oe<0&&C[ne]===S)return 1;let de=oe>=0?oe:ne;return W[de]=ut,D[de]=K,Z[de]=A||ee>=1?1:Math.min(1,ee),C[de]=S,Z[de]}let E={candidates:0,used:0,budget:rl,slots:Sa,dropped:0,droppedIdx:new Int16Array(ja),overCap:0},N=new Int16Array(ja),tt=new Float32Array(ja),q=new Set,j=new Float32Array(ja),Q=0,z=ut=>ut.name||`${G1[ut.kind]||"plain"} at view ${Math.round(ut.x-1)},${Math.round(ut.y-1)}`;function I(ut,K,ee,ie){if(q.size>96)return;let oe=[],ne=0;for(let Kt=0;Kt<2;Kt++)for(let le=0;le<K;le++){let de=ut[E.droppedIdx[le]];if(!de.name!=(Kt===1))continue;let qt=z(de);q.has(qt)||(q.add(qt),ne++,oe.length<4&&oe.push(`"${qt}" ${Math.round(j[le]*100)} %`))}ne!==0&&console.warn(`[renderer] light budget: ${ee} analytic lights reach the view and ${ie} are shown in full (env.lights.budget; important lights first, then nearest the view centre). Faded out: ${oe.join(", ")}${ne>oe.length?`, +${ne-oe.length} more`:""}. Mark the light that must stay { important: true }, merge small lights (a string of lamps = a few lights), drop fills, or raise env.lights.budget (max ${Sa}). stats.lightBudget lists them.`)}let P=new Float32Array(3),X=new Float32Array(4),ot=new Int32Array(qe*2),gt=new Float32Array(qe).fill(-10),Tt=new Float32Array(qe*2).fill(1),St=new Float32Array(2),Ot=new Float32Array([1,1]),kt={internalFormat:t.R8,format:t.RED,type:t.UNSIGNED_BYTE,filter:t.LINEAR},ht=nn(t,{width:1,height:1,data:new Uint8Array([255]),...kt}),zt=null,ct=0,Lt=0,Et=-1,B=new Float32Array(4),at=new Float32Array(4),dt={tex:ht,u:B,rect:at};function Rt(ut){let K=ut.darkMap;return!K||!K.on||!K.data||!(K.cols>0&&K.rows>0)||K.data.length<K.cols*K.rows?!1:(K.version===Et&&zt||(t.activeTexture(t.TEXTURE7),t.pixelStorei(t.UNPACK_ALIGNMENT,1),!zt||K.cols!==ct||K.rows!==Lt?(zt&&t.deleteTexture(zt),zt=nn(t,{width:K.cols,height:K.rows,data:K.data,...kt}),ct=K.cols,Lt=K.rows):(t.bindTexture(t.TEXTURE_2D,zt),t.texSubImage2D(t.TEXTURE_2D,0,0,0,ct,Lt,t.RED,t.UNSIGNED_BYTE,K.data)),t.pixelStorei(t.UNPACK_ALIGNMENT,4),Et=K.version),!0)}let L=new Float32Array(4),et=new Float32Array(4),ft=new Float32Array(4),rt=new Float32Array(4),it=new Float32Array(4),xt=new Float32Array(12),yt=xt,Ct=xt.subarray(0,4),Ut=xt.subarray(4,8),J=xt.subarray(8,12);function Nt(ut){let K=ut.ctx,ee=K&&K.lights,ie=ut.pt;if(!ee||!K.scene||ie[0]<=0)return 0;let oe=ie[1],ne=ie[2],Kt=ut.ptBreath[0],le=ut.ptBreath[1],de=ut.camI[0],qt=ut.camI[1],bt=ut.pool,jt=ut.ptTint,$t=ie[3]>=1?Math.min(Sa,ie[3]):rl,Vt=ut.time[0],Bt=Vt>nt?(Vt-nt)*60:Vt===nt?0:1e6,ae=ut.ptArrive>=0?ut.ptArrive:j1,Fe=ae>0?Bt/ae:1;K.env!==H&&(H=K.env,A=!0,C.fill(-1e9)),S++,nt=Vt;for(let De=0;De<ee.length;De++){let Xt=ee[De];Xt.kind===1&&Xt.intensity>0&&Xt.radius>0&&k(Xt.x+de,Xt.y+qt,Fe,!0)}K.pointRampFrame=K.frame;let ve=0,Se=0;for(let De=0;De<ee.length;De++){let Xt=ee[De];if(!(Xt.intensity>0)||!(Xt.radius>0)||Xt.kind!==1&&Xt.kind!==2&&Xt.kind!==3&&!(bt[0]>0&&Xt.intensity>=bt[2]&&Xt.radius>=24))continue;let ze=Xt.intensity,Y=Xt.radius,At=1;if(Xt.kind===1){let ce=k(Xt.x+de,Xt.y+qt,Fe,!1),pn=ce*ce*(3-2*ce);Xt.ramp=pn,ze*=pn,Kt>0&&(ze*=1+Kt*Math.sin(le+(Xt.x+de)*.731+(Xt.y+qt)*.377))}if(Xt.kind===2){let ce=ut.spark;if(ze=ce[0]*Math.min(1.6,Math.max(Xt.intensity,ce[2]*Math.min(1,Xt.intensity*10))),!(ze>.004))continue;Y=Xt.radius*ce[1],At=-1}else if(Xt.kind===3){if(ze=Xt.intensity*ut.glowL[0],Y=Xt.radius*ut.glowL[1],At=.001,!(ze>.004))continue}else if(Xt.kind!==1&&(ze=bt[0]*Math.min(1.5,Xt.intensity),Y=Xt.radius*bt[1],At=0,!(ze>.004)))continue;let Pt=Y*ne;if(Xt.x<-Pt||Xt.y<-Pt||Xt.x>r+Pt||Xt.y>a+Pt)continue;if(ve>=ja){Se++;continue}let Ht=Xt.x-r*.5,Yt=Xt.y-a*.5;T[ve]=Math.sqrt(Ht*Ht+Yt*Yt)-Y+(Xt.kind===2?-4096:Xt.kind===1?0:Xt.kind===3?2048:4096)+(Xt.important?W1:0),N[ve]=De;let he=Math.min(Xt.x+Pt,r+Pt-Xt.x),ue=Math.min(Xt.y+Pt,a+Pt-Xt.y);tt[ve]=Math.min(1,Math.min(he,ue)/Math.max(B1,Pt*.5)),U[ve]=tt[ve]*(Xt.kind===1?Math.min(1,Xt.intensity*2):1);let xe=ve*4,Gt=ut.ptColor[3]>.5&&(Xt.kind===1||Xt.kind===2||Xt.kind!==3&&!(bt[3]>.5))?ut.ptColor:Xt.color;F[xe]=Xt.x,F[xe+1]=Xt.y,F[xe+2]=Math.max(1,Y*oe),F[xe+3]=Pt;let Ge=Xt.aspect;V[xe]=Ge>0?Ge:1,V[xe+1]=Xt.soft?1:0,V[xe+2]=0,V[xe+3]=0,G[xe]=Gt[0]*ze*jt[0],G[xe+1]=Gt[1]*ze*jt[1],G[xe+2]=Gt[2]*ze*jt[2],G[xe+3]=At,ve++}let Tn=ve>$t,Oe=0,Ne=0;for(let De=0;De<ve;De++){let Xt=1,ze=T[De];if(Tn){let Ht=0;for(let Yt=0;Yt<ve;Yt++){if(Yt===De)continue;let he=(ze-T[Yt])*(1/U1)+.5;he>0&&(Ht+=U[Yt]*(he<1?he:1))}if(Xt=$t-Ht,Xt<Wf&&tt[De]>=1&&(j[Ne]=Math.max(0,Xt),E.droppedIdx[Ne++]=N[De]),!(Xt>.004))continue;Xt>1&&(Xt=1)}let Y=Oe<Sa?Oe:Sa-1;if(Oe>=Sa&&ze>=x[Y]){Tn&&Xt<Wf||(j[Ne]=0,E.droppedIdx[Ne++]=N[De]);continue}for(;Y>0&&x[Y-1]>ze;){x[Y]=x[Y-1];for(let Ht=0;Ht<4;Ht++)h[Y*4+Ht]=h[(Y-1)*4+Ht],d[Y*4+Ht]=d[(Y-1)*4+Ht],y[Y*4+Ht]=y[(Y-1)*4+Ht];Y--}x[Y]=ze;let At=Y*4,Pt=De*4;h[At]=F[Pt],h[At+1]=F[Pt+1],h[At+2]=F[Pt+2],h[At+3]=F[Pt+3],d[At]=G[Pt]*Xt,d[At+1]=G[Pt+1]*Xt,d[At+2]=G[Pt+2]*Xt,d[At+3]=G[Pt+3],y[At]=V[Pt],y[At+1]=V[Pt+1],y[At+2]=V[Pt+2],y[At+3]=V[Pt+3],Oe<Sa&&Oe++}A=!1,E.candidates=ve,E.used=Oe,E.dropped=Ne,E.overCap=Se;let tn=0;for(let De=0;De<Ne;De++){let Xt=ee[E.droppedIdx[De]];tn=Math.imul(tn^E.droppedIdx[De]+1,16777619),tn=Math.imul(tn^Math.round(Xt.x),16777619),tn=Math.imul(tn^Math.round(Xt.y),16777619)}return Ne>0&&tn!==Q&&I(ee,Ne,ve,$t),Q=tn,Se>0&&!q.has("#over")&&(q.add("#over"),console.warn(`[renderer] light budget: more than ${ja} analytic lights reach the view; ${Se} were ignored this frame. Merge small lights (a string of lamps = a few lights, not one each).`)),Oe}return{target:s,scratch:i,pointStats:E,get texture(){return s.tex[0]},get dark(){return dt.tex=B[3]>.5&&zt?zt:ht,dt},get materials(){return t.activeTexture(t.TEXTURE9),b(),t.activeTexture(t.TEXTURE0),p},render(ut,K,ee=0,ie=s){ie.bind(),t.disable(t.BLEND),t.useProgram(l.program);let oe=Nt(K);t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,ut.gAlbedo),t.activeTexture(t.TEXTURE1),t.bindTexture(t.TEXTURE_2D,ut.gAux),t.activeTexture(t.TEXTURE2),t.bindTexture(t.TEXTURE_2D,ut.sun),t.activeTexture(t.TEXTURE3),t.bindTexture(t.TEXTURE_2D,ut.gi),t.activeTexture(t.TEXTURE4),t.bindTexture(t.TEXTURE_2D,ut.shafts),t.activeTexture(t.TEXTURE5),t.bindTexture(t.TEXTURE_2D,ut.giDir||ut.gi),t.activeTexture(t.TEXTURE6),t.bindTexture(t.TEXTURE_2D,oe>0?K.ctx.scene:ut.gAlbedo);let ne=K.darkU[3]>.5&&Rt(K);t.activeTexture(t.TEXTURE7),t.bindTexture(t.TEXTURE_2D,ne&&zt?zt:ht);let Kt=ut.gMat;t.activeTexture(t.TEXTURE8),t.bindTexture(t.TEXTURE_2D,Kt||ht),t.activeTexture(t.TEXTURE9),b(),t.bindTexture(t.TEXTURE_2D,p);let le=K.matK;f[0]=Kt&&ut.matOn?1:0,f[1]=le?le[1]:.6,f[2]=le?le[2]:.3,f[3]=le?le[3]:0,t.uniform4fv(c.u_matK,f);{let Bt=K.grade,ae=K.tint,Fe=Math.max(.001,Bt[0]);m[0]=1/Math.max(.001,Bt[1]),m[1]=1/(Fe*Math.max(.001,ae[0])),m[2]=1/(Fe*Math.max(.001,ae[1])),m[3]=1/(Fe*Math.max(.001,ae[2])),t.uniform4fv(c.u_unlit,m)}if(ne){let Bt=K.darkMap,ae=Bt.tile>0?Bt.tile:8;B[0]=K.darkU[0],B[1]=K.darkU[1],B[2]=K.darkU[2],B[3]=1,at[0]=Bt.x,at[1]=Bt.y,at[2]=1/(Bt.cols*ae),at[3]=1/(Bt.rows*ae),t.uniform4fv(c.u_darkRect,at),t.uniform3fv(c.u_giSky,K.giSkyL)}else B[0]=0,B[1]=0,B[2]=1,B[3]=0;t.uniform4fv(c.u_dark,B),t.uniform4fv(c.u_ptDith,K.ptDith),t.uniform4fv(c.u_ptW,K.ptW),t.uniform4fv(c.u_poolQ,K.poolQ),t.uniform4fv(c.u_toe2,K.toe2),t.uniform4fv(c.u_ambL,K.ambL),t.uniform4fv(c.u_warm,K.warm);let de=K.skyLv;if(de[0]>.5){let Bt=r-2,ae=a-2,Fe=(de[2]>0?de[2]:K.skyGlow[2])*ae;L[0]=K.skyTop[0],L[1]=K.skyTop[1],L[2]=K.skyTop[2],L[3]=de[0],et[0]=K.skyBottom[0],et[1]=K.skyBottom[1],et[2]=K.skyBottom[2],et[3]=de[1],ft[0]=K.skyGlowColor[0],ft[1]=K.skyGlowColor[1],ft[2]=K.skyGlowColor[2],ft[3]=de[3],rt[0]=K.skyGlow[0]*Bt,rt[1]=K.skyGlow[1]*ae,rt[2]=1/Math.max(1,K.skyGlow[2]*ae),rt[3]=1/Math.max(1,Fe),it[0]=K.skyGlowPar||0,it[1]=K.skyGlowParY||0,it[2]=ae,it[3]=0,t.uniform4fv(c.u_skyB,et),t.uniform4fv(c.u_skyG,ft),t.uniform4fv(c.u_skyP,rt),t.uniform4fv(c.u_skyQ,it),de[3]>.5&&t.uniform3fv(c.u_skyRamp,K.skyRamp)}else L[3]=0;t.uniform4fv(c.u_skyA,L),t.uniform2f(c.u_camera,K.camI[0],K.camI[1]);let qt=K.cls;qt?(t.uniform1fv(c.u_clsZ,qt.z),t.uniform1i(c.u_clsWorld,qt.world),t.uniform1i(c.u_clsSky,qt.sky),t.uniform1i(c.u_clsCount,qt.count),t.uniform2iv(c.u_clsScroll,qt.scroll),t.uniform2fv(c.u_clsPar,qt.par),t.uniform2fv(c.u_camRange,qt.camRange),t.uniform2fv(c.u_farPar,qt.farPar)):(t.uniform1fv(c.u_clsZ,gt),t.uniform1i(c.u_clsWorld,0),t.uniform1i(c.u_clsSky,-1),t.uniform1i(c.u_clsCount,1),ot[0]=K.camI[0]-1,ot[1]=K.camI[1]-1,t.uniform2iv(c.u_clsScroll,ot),t.uniform2fv(c.u_clsPar,Tt),t.uniform2fv(c.u_camRange,St),t.uniform2fv(c.u_farPar,Ot));let bt=!!ut.frozen&&!!qt&&K.frz[2]>.5;X[0]=bt?K.frz[0]:0,X[1]=bt?K.frz[1]:0,X[2]=bt?1:0,X[3]=0,t.uniform4fv(c.u_frz,X),bt&&t.uniform4fv(c.u_frzBand,K.frzBand),t.uniform1i(c.u_frzCls,bt&&K.frzOverlay&&qt.far>=0?qt.far:-1),t.uniform4fv(c.u_giFar,K.giFar),t.uniform3fv(c.u_ambNear,ne?K.ambNear0:K.ambNear),t.uniform3fv(c.u_ambFar,ne?K.ambFar0:K.ambFar),t.uniform3fv(c.u_sunColor,ne?K.sunColor0:K.sunColor),t.uniform3fv(c.u_ambNearF,K.farAmbNear),t.uniform3fv(c.u_ambFarF,K.farAmbFar),t.uniform3fv(c.u_sunColorF,K.farSun),t.uniform4fv(c.u_sun,K.sun),w[0]=K.gi[0],w[1]=K.gi[1],w[2]=K.gi[2],w[3]=ut.giDir?K.gi[3]:0,t.uniform4fv(c.u_gi,w),t.uniform4fv(c.u_light,K.light),t.uniform3fv(c.u_fogNear,K.fogNear),t.uniform3fv(c.u_fogFar,K.fogFar),t.uniform4fv(c.u_fog,K.fog),g[0]=K.fog2[0]===K.fog2[0]?K.fog2[0]:K.camI[1]+(a-2),g[1]=K.fog2[1],g[2]=K.fog2[2],g[3]=K.fog2[3],t.uniform4fv(c.u_fog2,g),t.uniform3fv(c.u_shaft,K.shaft),t.uniform4fv(c.u_shaftCol,K.shaftCol),t.uniform4fv(c.u_shaftQ,K.shaftQ),t.uniform4fv(c.u_far,K.far),t.uniform4fv(c.u_far2,K.far2),t.uniform4fv(c.u_misc,K.misc);let jt=bt?K.frzBeam:K.ctx&&K.ctx.shaftBeam;jt&&jt[0]>.5?(yt[0]=jt[1],yt[1]=jt[2],yt[2]=jt[3],yt[3]=jt[4],yt[4]=jt[5],yt[5]=jt[6],yt[6]=jt[7],yt[7]=jt[8],yt[8]=jt[9],yt[9]=jt[10],yt[10]=jt[11],yt[11]=jt[12]):yt[0]=0,t.uniform4fv(c.u_beamA,Ct),t.uniform4fv(c.u_beamB,Ut),t.uniform4fv(c.u_beamC,J);let $t=K.frame;if($t[3]>0){let Bt=K.grade,ae=K.tint,Fe=Math.max(.001,Bt[1]),ve=Math.max(.001,Bt[0]);for(let Se=0;Se<3;Se++){let Tn=(q1($t[Se])-.5)/Fe+.5;_[Se]=X1(Math.min(1,Math.max(0,Tn)))/(ve*Math.max(.001,ae[Se]))}_[3]=$t[3]}else _[3]=0;t.uniform4fv(c.u_frame,_),t.uniform1i(c.u_ptCount,oe),t.uniform4fv(c.u_actor,K.actor),t.uniform4fv(c.u_toe,K.toe);let Vt=Math.min(Nr,K.areaCount|0);if(t.uniform1i(c.u_areaCount,Vt),Vt>0&&(t.uniform4fv(c.u_area,K.area),t.uniform4fv(c.u_areaCol,K.areaCol),t.uniform4fv(c.u_areaK,K.areaK),t.uniform3fv(c.u_areaLv,K.areaLv)),t.uniform4fv(c.u_rimCol,K.rimCol),K.rimCol[3]>.5){t.uniform4fv(c.u_rim,K.rim),t.uniform4fv(c.u_rimK,K.rimK),t.uniform4fv(c.u_rimP,K.rimP);let Bt=K.playExt;t.uniform4i(c.u_rimExt,Bt[0]-K.camI[0]+1,Bt[1]-K.camI[1]+1,Bt[2]-K.camI[0]+1,Bt[3]-K.camI[1]+1)}if(t.uniform4fv(c.u_fogL,K.fogL),t.uniform4fv(c.u_fogLK,K.fogLK),oe>0){t.uniform4fv(c.u_ptPos,h),t.uniform4fv(c.u_ptCol,d),t.uniform4fv(c.u_ptExt,y),t.uniform3fv(c.u_ptT,K.ptT);let Bt=K.ptV,ae=K.pt[0];P[0]=Bt[0]*ae,P[1]=Bt[1]*ae,P[2]=Bt[2]*ae,t.uniform3fv(c.u_ptV,P),t.uniform4fv(c.u_ptOpt,K.ptOpt),t.uniform4fv(c.u_ptQ,K.ptQ),t.uniform3fv(c.u_ptNear,K.ptNear),t.uniform2fv(c.u_ptN,K.ptN)}return t.uniform1f(c.u_giRange,ut.giRange|0),t.uniform1i(c.u_mode,ee),t.bindVertexArray(null),t.drawArrays(t.TRIANGLES,0,3),t.activeTexture(t.TEXTURE8),t.bindTexture(t.TEXTURE_2D,null),t.activeTexture(t.TEXTURE7),t.bindTexture(t.TEXTURE_2D,null),t.activeTexture(t.TEXTURE6),t.bindTexture(t.TEXTURE_2D,null),t.activeTexture(t.TEXTURE0),ie.tex[0]},dispose(){s.dispose(),i.dispose(),zt&&t.deleteTexture(zt),t.deleteTexture(ht),t.deleteTexture(p),t.deleteProgram(l.program)}}}var yi,rl,U1,B1,ja,j1,xi,X1,q1,$1,G1,Wf,W1,ol=Qe(()=>{Qn();nl();Qr();dr();yi=Object.freeze({normal:0,fog:1,light:2,haze:3}),rl=12,U1=96,B1=48,ja=64,j1=9,xi=48,X1=t=>t<=.04045?t/12.92:Math.pow((t+.055)/1.055,2.4),q1=t=>t<=0?0:t<=.0031308?t*12.92:1.055*Math.pow(t,1/2.4)-.055,$1=Object.freeze({plain:0,point:1,spark:2,glow:3}),G1=["plain","point","spark","glow"],Wf=.25,W1=-8192});var Vf,Ls,il,sl,Mi,Yf,Kf,Zf,ll,Qf,Jf,tu,eu,nu,au,ru=Qe(()=>{Ua();Vf=0,Ls=1,il=2,sl=3,Mi=4,Yf=5,Kf=6,Zf=7,ll=9,Qf=8,Jf=10,tu=11,eu=12,nu=`#version 300 es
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
`,au=`${Dn}
${Pa}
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
`});var iu,wi,Xa,ou,gi,cl=Qe(()=>{Qn();cn();ru();iu=6,wi=26,Xa=wi*4,ou=(t,e)=>{let n=e<=0?0:e>=1?255:e*255+.5|0;return(t>>16&255|t&65280|(t&255)<<16|n<<24)>>>0},gi=class{constructor(e=2048){this._cap=e,this._buf=new ArrayBuffer(e*Xa),this._f=new Float32Array(this._buf),this._u=new Uint32Array(this._buf),this.count=0,this.lastCount=0,this._gain=1,this._flags=0,this._air=!1,this._on=0,this._clear=0,this.skipAir=!1,this._vs=new Float32Array(13),this._ss=new Float32Array(5),this._hs=new Float32Array(5),this._cs=new Float32Array(10),this._ms=new Float32Array(12),this._readsScene=!1,this._sceneCopy=null,this._dummy=null,this._resetVeil(),this._gl=null,this._prog=null,this._vao=null,this._vbo=null,this._bufW=0,this._bufH=0}resetStyle(){return this._gain=1,this._flags=0,this._air=!1,this._on=0,this._clear=0,this._resetVeil(),this}_resetVeil(){let e=this._vs;e[0]=24,e[1]=24,e[2]=3,e[3]=.6,e[4]=.5,e[5]=1,e[6]=0,e[7]=.25,e[8]=Math.atan2(-1,-1),e[9]=0,e[10]=0,e[11]=0,e[12]=0;let n=this._ss;n[0]=.6,n[1]=1,n[2]=.6,n[3]=1,n[4]=0;let r=this._hs;r[0]=1,r[1]=32,r[2]=.3,r[3]=1,r[4]=0;let a=this._cs;a[0]=22,a[1]=22,a[2]=1,a[3]=.3,a[4]=.25,a[5]=1,a[6]=1,a[7]=1,a[8]=0,a[9]=0;let o=this._ms;o[0]=1,o[1]=1,o[2]=.35,o[3]=1,o[4]=0,o[5]=0,o[6]=0,o[7]=0,o[8]=0,o[9]=0,o[10]=0,o[11]=0}mirrorStyle(e){let n=this._ms;if(e.row!==void 0&&(n[0]=Math.max(1,Math.round(e.row))),e.jitter!==void 0&&(n[1]=Math.max(0,e.jitter)),e.gap!==void 0&&(n[2]=Math.max(0,Math.min(1,e.gap))),e.stretch!==void 0&&(n[3]=Math.max(.05,e.stretch)),e.src!==void 0){let r=e.src;r&&r.length>=2?(n[4]=Math.max(1,un(Math.min(r[0],r[1]))),n[5]=Math.max(1,un(Math.max(r[0],r[1])))):(n[4]=0,n[5]=0)}return e.seed!==void 0&&(n[6]=e.seed|0),e.axis!==void 0&&(n[7]=e.axis==="x"?1:0),e.dx!==void 0&&(n[8]=Math.round(e.dx)),e.fade!==void 0&&(n[9]=Math.max(0,Math.min(1,e.fade))),e.smear!==void 0&&(n[10]=Math.max(0,Math.round(e.smear))),e.depth!==void 0&&(n[11]=Math.max(0,e.depth)),this}mirror(e,n,r,a,o,s=16777215,i=1,l=0){if(!(r>0)||!(a>0)||!(i>0))return this;let c=this._ms,u=this._put(eu,e,n,e+r,n+a,o,s,i,Math.floor(l),c[6]);if(u<0)return this;let f=this._f;return f[u+10]=c[0],f[u+11]=c[1],f[u+12]=c[2],f[u+13]=c[3],f[u+14]=c[4],f[u+15]=c[5],f[u+16]=c[7],f[u+17]=c[8],f[u+18]=c[9],f[u+19]=c[10],f[u+20]=c[11],this._readsScene=!0,this}shimmerStyle(e){let n=this._hs;return e.row!==void 0&&(n[0]=Math.max(1,Math.round(e.row))),e.cell!==void 0&&(n[1]=Math.max(0,e.cell)),e.edge!==void 0&&(n[2]=Math.max(0,e.edge)),e.parallax!==void 0&&(n[3]=e.parallax),e.seed!==void 0&&(n[4]=e.seed|0),this}causticStyle(e){let n=this._cs;return e.cell!==void 0&&(typeof e.cell=="number"?(n[0]=e.cell,n[1]=e.cell):(n[0]=e.cell[0],n[1]=e.cell[1])),e.width!==void 0&&(n[2]=Math.max(.5,e.width)),e.grain!==void 0&&(n[3]=e.grain),e.edge!==void 0&&(n[4]=e.edge),e.fade!==void 0&&(n[5]=e.fade[0],n[6]=e.fade[1]),e.parallax!==void 0&&(n[7]=e.parallax),e.seed!==void 0&&(n[8]=e.seed|0),this}shimmer(e,n,r,a,o=1,s=0){if(!(r>0)||!(a>0)||!(o>=.5)||this.skipAir)return this;let i=this._put(Jf,e,n,e+r,n+a,o,0,1,s,this._hs[4]);if(i<0)return this;let l=this._f,c=this._hs;return l[i+10]=c[0],l[i+11]=c[1],l[i+12]=c[2],l[i+13]=c[3],this._readsScene=!0,this}caustic(e,n,r,a,o,s=1,i=0){if(!(r>0)||!(a>0)||!(s>0))return this;let l=this._cs,c=this._put(tu,e,n,e+r,n+a,l[2],o,s,i,l[8]);if(c<0)return this;let u=this._f;return u[c+10]=l[0],u[c+11]=l[1],u[c+12]=l[3],u[c+13]=l[4],u[c+14]=l[5],u[c+15]=l[6],u[c+16]=l[7],this}veilStyle(e){let n=this._vs;return e.cell!==void 0&&(typeof e.cell=="number"?(n[0]=e.cell,n[1]=e.cell):(n[0]=e.cell[0],n[1]=e.cell[1])),e.levels!==void 0&&(n[2]=Math.max(1,Math.min(15,Math.round(e.levels)))),e.grain!==void 0&&(n[3]=e.grain),e.edge!==void 0&&(n[4]=e.edge),e.parallax!==void 0&&(n[5]=e.parallax),e.shade!==void 0&&(n[6]=e.shade),e.dither!==void 0&&(n[7]=e.dither),e.light!==void 0&&(n[8]=Math.atan2(e.light[1],e.light[0])),e.wrap!==void 0&&(n[9]=Math.max(0,Math.round(e.wrap))),e.seed!==void 0&&(n[10]=e.seed|0),e.core!==void 0&&(n[11]=Math.max(0,Math.min(1,e.core))),e.turn!==void 0&&(n[12]=e.turn==="axis"?NaN:+e.turn||0),this}streakStyle(e){let n=this._ss;return e.gap!==void 0&&(n[0]=e.gap),e.jitter!==void 0&&(n[1]=e.jitter),e.taper!==void 0&&(n[2]=e.taper),e.row!==void 0&&(n[3]=Math.max(1,Math.round(e.row))),e.dir!==void 0&&(n[4]=e.dir==="right"?1:e.dir==="up"?2:e.dir==="left"?3:0),this}style(e){if(e.air!==void 0&&(this._air=!!e.air),e.on!==void 0){let r=e.on;this._on=r&&r.length>=2?Math.max(1,un(Math.min(r[0],r[1])))*256+Math.max(1,un(Math.max(r[0],r[1]))):0}e.absorb!==void 0&&(this._clear=1-Math.max(0,Math.min(1,e.absorb)));let n=this._flags;return e.blend!==void 0&&(n=n&-65281|(e.blend==="add"?256:e.blend==="mix"?512:0)),e.lit!==void 0&&(n=n&-65537|(e.lit?65536:0)),e.onMat!==void 0&&(n=n&-131073|(e.onMat?131072:0)),e.z!==void 0&&(n=n&16777215|(e.z>0?un(e.z):0)<<24),e.gain!==void 0&&(this._gain=e.gain),this._flags=n>>>0,this}clear(){return this.count=0,this._readsScene=!1,this}_next(){if(this.count===this._cap){let e=this._cap*2,n=new ArrayBuffer(e*Xa);new Uint32Array(n).set(this._u),this._buf=n,this._f=new Float32Array(n),this._u=new Uint32Array(n),this._cap=e}return this.count++*wi}_put(e,n,r,a,o,s,i,l,c=0,u=0){if(this._air&&this.skipAir)return-1;let f=this._next(),m=this._f,p=this._u;m[f]=n,m[f+1]=r,m[f+2]=a,m[f+3]=o,m[f+4]=s,m[f+5]=this._gain,m[f+6]=c,m[f+7]=u,p[f+8]=ou(i,l),p[f+9]=(this._flags|e)>>>0;for(let M=10;M<wi;M++)m[f+M]=0;return m[f+22]=this._on,m[f+24]=this._clear,(this._flags&65280)===512&&(this._readsScene=!0),f}veil(e,n,r,a,o,s=1,i=0,l=0){return this._veil(Kf,e,n,r,a,o,s,i,l)}veilRect(e,n,r,a,o,s=1,i=0,l=0){return this._veil(Zf,e+r/2,n+a/2,r/2,a/2,o,s,i,l)}plume(e,n,r,a,o,s,i,l=1,c=0,u=0,f=0,m=0){if(!(l>0)||!(o>0||s>0))return this;let p=this._veilRec(ll,e,n,r,a,i,l,f,m);if(p>=0){let M=this._f;M[p+18]=o,M[p+19]=s,M[p+20]=c,M[p+21]=u,M[p+25]!==M[p+25]&&(M[p+25]=Math.atan2(r-e,a-n))}return this}_veilRec(e,n,r,a,o,s,i,l,c){let u=this._vs,f=this._put(e,n,r,a,o,u[8],s,i,l,c+u[10]*997);if(f<0)return f;let m=this._f;return m[f+10]=u[0],m[f+11]=u[1],m[f+12]=u[2]+16*u[9],m[f+13]=u[3],m[f+14]=u[4],m[f+15]=u[5],m[f+16]=u[6],m[f+17]=u[7],m[f+23]=u[11],m[f+25]=u[12]!==u[12]&&e!==ll?0:u[12],f}_veil(e,n,r,a,o,s,i,l,c){return!(i>0)||!(a>0)||!(o>0)?this:(this._veilRec(e,n,r,a,o,s,i,l,c),this)}streak(e,n,r,a,o,s=1,i=0,l=0){if(!(s>0)||!(r>0)||!(a>0))return this;let c=this._put(Qf,e,n,r,a,this._ss[4],o,s,i|0,Math.floor(l));if(c<0)return this;let u=this._f,f=this._ss;return u[c+10]=f[0],u[c+11]=f[1],u[c+12]=f[2],u[c+13]=f[3],this}tri(e,n,r,a,o,s,i,l=1){return l>0&&this._put(Mi,e,n,r,a,0,i,l,o,s),this}quad(e,n,r,a,o,s,i,l,c,u=1){return u<=0?this:(this._put(Mi,e,n,r,a,0,c,u,o,s),this._put(Mi,e,n,o,s,0,c,u,i,l),this)}poly(e,n,r=1,a=e.length>>1){if(r<=0||a<3)return this;let o=e[0],s=e[1];for(let i=1;i+1<a;i++)this._put(Mi,o,s,e[i*2],e[i*2+1],0,n,r,e[i*2+2],e[i*2+3]);return this}band(e,n,r,a,o,s,i,l=1){let c=r-e,u=a-n,f=Math.sqrt(c*c+u*u);if(l<=0||f<1e-6)return this;let m=-u/f,p=c/f,M=o*.5,b=s*.5;return this.quad(e+m*M,n+p*M,r+m*b,a+p*b,r-m*b,a-p*b,e-m*M,n-p*M,i,l)}ring(e,n,r,a,o,s=1,i=1){return s>0&&r>0&&a>0&&this._put(Yf,e,n,r,a,0,o,s,i>0?i:1,0),this}star(e,n,r,a,o=1,s=1){if(!(o>0))return this;let i=Math.floor(e),l=Math.floor(n),c=s>=2?2:1,u=Math.max(0,Math.round(r));if(this.rect(i,l,c,c,a,o),u<1)return this;let f=Math.ceil(u/2),m=u-f;if(this.rect(i-f,l,f,c,a,o).rect(i+c,l,f,c,a,o),this.rect(i,l-f,c,f,a,o).rect(i,l+c,c,f,a,o),m>0){let p=o*.5;this.rect(i-u,l,m,c,a,p).rect(i+c+f,l,m,c,a,p),this.rect(i,l-u,c,m,a,p).rect(i,l+c+f,c,m,a,p)}return this}ellipse(e,n,r,a,o,s=1){return r>0&&a>0?this.ring(e,n,r,r,o,s,a/r):this}glow(e,n,r,a,o=1,s=2){return r>0&&o>0&&this._put(Vf,e,n,r,s,0,a,o),this}rect(e,n,r,a,o,s=1){return r<0&&(e+=r,r=-r),a<0&&(n+=a,a=-a),r>0&&a>0&&s>0&&this._put(Ls,e,n,e+r,n+a,0,o,s),this}line(e,n,r,a,o,s,i=1){if(i<=0)return this;if(o<1.5){let l=r-e,c=a-n;if(Math.abs(l)>=Math.abs(c)?l<0:c<0){let u=e;e=r,r=u,u=n,n=a,a=u}this._put(il,e,n,r,a,0,s,i)}else this._put(il,e,n,r,a,o*.5,s,i);return this}circle(e,n,r,a,o=1){return o<=0?this:r<.75?this.point(e,n,1,a,o):(this._put(sl,e,n,r,0,0,a,o),this)}point(e,n,r,a,o=1){if(o<=0)return this;let s=r<1?1:Math.round(r),i=Math.floor(e-(s-1)*.5),l=Math.floor(n-(s-1)*.5);return this._put(Ls,i,l,i+s,l+s,0,a,o),this}pixel(e,n,r,a=1){return this.point(e,n,1,r,a)}points(e,n){if(this._air&&this.skipAir)return this;let r=this._flags,a=this._gain;for(let o=0,s=0;o<n;o++,s+=iu){let i=e[s+4];if(!(i>0))continue;let l=this._next(),c=this._f,u=this._u,f=e[s+2],m=Ls;if(e[s+5]>=.5&&f*.5>=.75)m=sl,c[l]=e[s],c[l+1]=e[s+1],c[l+2]=f*.5,c[l+3]=0;else{let p=e[s+5]>=.5||f<1?1:Math.round(f),M=(p-1)*.5,b=Math.floor(e[s]-M),w=Math.floor(e[s+1]-M);c[l]=b,c[l+1]=w,c[l+2]=b+p,c[l+3]=w+p}c[l+4]=0,c[l+5]=a,c[l+6]=0,c[l+7]=0,u[l+8]=ou(e[s+3]|0,i),u[l+9]=(r|m)>>>0;for(let p=10;p<wi;p++)c[l+p]=0;c[l+22]=this._on,c[l+24]=this._clear,(r&65280)===512&&(this._readsScene=!0)}return this}init(e,n){this._gl=e,this._bufW=n.width,this._bufH=n.height;let r=this._prog=Ie(e,nu,au,"fx");e.useProgram(r.program),e.uniform1i(r.loc.u_aux,0),e.uniform1i(r.loc.u_sun,1),e.uniform1i(r.loc.u_giTex,2),e.uniform1i(r.loc.u_darkMap,3),e.uniform1i(r.loc.u_scene,4),e.uniform1i(r.loc.u_mat,5),e.uniform1i(r.loc.u_matTab,6),this._dummy=nn(e,{width:1,height:1,data:new Uint8Array(4)}),e.uniform2f(r.loc.u_bufSize,n.width,n.height),e.uniform2f(r.loc.u_invBuf,1/n.width,1/n.height),this._vao=e.createVertexArray(),this._vbo=e.createBuffer(),e.bindVertexArray(this._vao),e.bindBuffer(e.ARRAY_BUFFER,this._vbo),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,4,e.FLOAT,!1,Xa,0),e.vertexAttribDivisor(0,1),e.enableVertexAttribArray(1),e.vertexAttribPointer(1,4,e.FLOAT,!1,Xa,16),e.vertexAttribDivisor(1,1),e.enableVertexAttribArray(2),e.vertexAttribPointer(2,4,e.UNSIGNED_BYTE,!0,Xa,32),e.vertexAttribDivisor(2,1),e.enableVertexAttribArray(3),e.vertexAttribIPointer(3,4,e.UNSIGNED_BYTE,Xa,36),e.vertexAttribDivisor(3,1),e.enableVertexAttribArray(4),e.vertexAttribPointer(4,4,e.FLOAT,!1,Xa,40),e.vertexAttribDivisor(4,1),e.enableVertexAttribArray(5),e.vertexAttribPointer(5,4,e.FLOAT,!1,Xa,56),e.vertexAttribDivisor(5,1),e.enableVertexAttribArray(6),e.vertexAttribPointer(6,4,e.FLOAT,!1,Xa,72),e.vertexAttribDivisor(6,1),e.enableVertexAttribArray(7),e.vertexAttribPointer(7,4,e.FLOAT,!1,Xa,88),e.vertexAttribDivisor(7,1),e.bindVertexArray(null),e.bindBuffer(e.ARRAY_BUFFER,null)}flush(e,n,r){let a=this._gl,o=this.count,s=this._prog;if(this.lastCount=o,!a||!s||o===0)return 0;let i=this._readsScene?this._copyScene(a,e):null;e.bind(),a.enable(a.BLEND),a.blendFunc(a.ONE,a.ONE_MINUS_SRC_ALPHA),a.colorMask(!0,!0,!0,!1),a.useProgram(s.program),a.activeTexture(a.TEXTURE0),a.bindTexture(a.TEXTURE_2D,n.gAux),a.activeTexture(a.TEXTURE1),a.bindTexture(a.TEXTURE_2D,n.sun),a.activeTexture(a.TEXTURE2),a.bindTexture(a.TEXTURE_2D,n.gi),a.uniform2f(s.loc.u_origin,r.camI[0]-1,r.camI[1]-1),a.uniform2f(s.loc.u_camF,r.camF[0],r.camF[1]),a.uniform3fv(s.loc.u_ambient,r.ambNear),a.uniform3fv(s.loc.u_sunColor,r.sunColor),a.uniform4fv(s.loc.u_gi,r.gi),a.uniform1f(s.loc.u_giRange,n.giRange|0);let l=n.dark;return l&&l.tex?(a.activeTexture(a.TEXTURE3),a.bindTexture(a.TEXTURE_2D,l.tex),a.uniform4fv(s.loc.u_dark,l.u),a.uniform4fv(s.loc.u_darkRect,l.rect)):a.uniform4f(s.loc.u_dark,0,0,1,0),a.activeTexture(a.TEXTURE4),a.bindTexture(a.TEXTURE_2D,i||this._dummy),a.activeTexture(a.TEXTURE5),a.bindTexture(a.TEXTURE_2D,n.gMat||this._dummy),a.activeTexture(a.TEXTURE6),a.bindTexture(a.TEXTURE_2D,n.matTab||this._dummy),a.activeTexture(a.TEXTURE0),a.bindVertexArray(this._vao),a.bindBuffer(a.ARRAY_BUFFER,this._vbo),a.bufferData(a.ARRAY_BUFFER,this._cap*Xa,a.STREAM_DRAW),a.bufferSubData(a.ARRAY_BUFFER,0,this._u,0,o*wi),a.drawArraysInstanced(a.TRIANGLE_STRIP,0,4,o),a.bindVertexArray(null),a.colorMask(!0,!0,!0,!0),a.disable(a.BLEND),o}_copyScene(e,n){let r=this._sceneCopy;if(!r||r.width!==n.width||r.height!==n.height){r&&r.dispose(),e.bindFramebuffer(e.FRAMEBUFFER,n.fbo);let a=e.getFramebufferAttachmentParameter(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.FRAMEBUFFER_ATTACHMENT_COMPONENT_TYPE),o=e.getFramebufferAttachmentParameter(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.FRAMEBUFFER_ATTACHMENT_RED_SIZE),s=a===e.FLOAT?o>16?{internalFormat:e.RGBA32F,format:e.RGBA,type:e.FLOAT}:{internalFormat:e.RGBA16F,format:e.RGBA,type:e.HALF_FLOAT}:{internalFormat:e.RGBA8,format:e.RGBA,type:e.UNSIGNED_BYTE};r=this._sceneCopy=we(e,{width:n.width,height:n.height,attachments:[s]})}return e.bindFramebuffer(e.READ_FRAMEBUFFER,n.fbo),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,r.fbo),e.blitFramebuffer(0,0,n.width,n.height,0,0,n.width,n.height,e.COLOR_BUFFER_BIT,e.NEAREST),e.bindFramebuffer(e.FRAMEBUFFER,null),r.tex[0]}dispose(){let e=this._gl;e&&(this._sceneCopy&&(this._sceneCopy.dispose(),this._sceneCopy=null),this._dummy&&(e.deleteTexture(this._dummy),this._dummy=null),this._prog&&e.deleteProgram(this._prog.program),this._vao&&e.deleteVertexArray(this._vao),this._vbo&&e.deleteBuffer(this._vbo),this._prog=null,this._vao=null,this._vbo=null,this._gl=null)}}});var su,fl,lu,cu,fu,uu=Qe(()=>{Ua();su=`${Dn}
${Pa}
${Lr}
${pr}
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
`,fl=Object.freeze({albedo:1,depth:2,normal:3,emissive:4,occluder:5,scene:6,sun:7,gi:8,shafts:9,linear:10,lightHatch:11,lightStops:12,shadow:13,material:14,occlusion:15}),lu=9,cu=3,fu=`${Dn}
${Pa}
${pr}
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
`});function hu(t,e,n){let r=n.width,a=n.height,o=we(t,{width:r,height:a,attachments:[{filter:t.LINEAR}]}),s=we(t,{width:r,height:a,attachments:[{filter:t.LINEAR}]}),i=Ie(t,Ye,su,"grade"),l=i.loc;t.useProgram(i.program),t.uniform1i(l.u_hdr,0),t.uniform1i(l.u_bloom,1),t.uniform1i(l.u_aux,2),t.uniform1i(l.u_palA,3),t.uniform1i(l.u_palB,4),t.uniform1i(l.u_lutA,5),t.uniform1i(l.u_lutB,6),t.uniform1i(l.u_albedo,7),t.uniform2f(l.u_invBuf,1/r,1/a);let c=Ie(t,Ye,fu,"debugview"),u=c.loc;t.useProgram(c.program),t.uniform1i(u.u_albedo,0),t.uniform1i(u.u_aux,1),t.uniform1i(u.u_tex,2),t.uniform2f(u.u_invBuf,1/r,1/a);let f=nn(t,{width:1,height:1,depth:1,data:new Uint8Array([0,0,0,255])}),m=nn(t,{width:1,height:1,data:new Uint8Array([0,0,0,255])}),p=new Float32Array(4),M=new Float32Array(1),b=new Float32Array(4),w=new Float32Array(4),g=new Float32Array(4),_=new Map,h=new Set;function d(x){if(x==null)return null;let T=_.get(x);if(T!==void 0)return T;let U=J0(x);if(!U)return h.has(x)||(h.add(x),console.warn(`[lut] palette "${String(x)}" is not registered \u2014 passing colours through`)),null;let F=U.size,G={lut:nn(t,{width:F,height:F,depth:F,data:U.data}),pal:nn(t,{width:256,height:1,data:U.palette}),size:F,buildMs:U.buildMs};return _.set(x,G),t.bindTexture(t.TEXTURE_3D,null),t.bindTexture(t.TEXTURE_2D,null),G}function y(x,T){t.uniform1fv(x.u_clsZ,T.z),t.uniform1i(x.u_clsWorld,T.world),t.uniform1i(x.u_clsSky,T.sky),t.uniform1i(x.u_clsCount,T.count)}return{target:o,scratch:s,get texture(){return o.tex[0]},resolve:d,render(x,T,U,F,G,V,W=o,D=null){let Z=V?d(F.palette):null,C=Z&&F.opts[1]>0?d(F.paletteB):null;W.bind(),t.disable(t.BLEND),t.useProgram(i.program),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,x),t.activeTexture(t.TEXTURE1),t.bindTexture(t.TEXTURE_2D,T),t.activeTexture(t.TEXTURE2),t.bindTexture(t.TEXTURE_2D,U),t.activeTexture(t.TEXTURE3),t.bindTexture(t.TEXTURE_2D,Z?Z.pal:m),t.activeTexture(t.TEXTURE4),t.bindTexture(t.TEXTURE_2D,C?C.pal:m),t.activeTexture(t.TEXTURE5),t.bindTexture(t.TEXTURE_3D,Z?Z.lut:f),t.activeTexture(t.TEXTURE6),t.bindTexture(t.TEXTURE_3D,C?C.lut:f),t.activeTexture(t.TEXTURE7),t.bindTexture(t.TEXTURE_2D,D||m),w[0]=D&&F.land?F.land[0]:0,w[1]=F.land?F.land[1]:0,w[2]=F.land?F.land[2]:0,t.uniform4fv(l.u_land,w),t.uniform4fv(l.u_grade,F.grade),t.uniform3fv(l.u_tint,F.tint),p[0]=F.opts[0],p[1]=F.opts[1],p[2]=Z?C?2:1:0,p[3]=F.opts[3],t.uniform4fv(l.u_opts,p);let S=F.post;return b[0]=S?S[0]:0,b[1]=S?S[1]:F.grade[3],b[2]=F.frame?F.frame[3]:0,F.ctx&&F.ctx.bloomQuantized&&(b[0]=0),b[3]=F.ptQ?1:0,t.uniform4fv(l.u_post,b),t.uniform2iv(l.u_clsAnchor,G.anchor),y(l,G),t.bindVertexArray(null),t.drawArrays(t.TRIANGLES,0,3),t.activeTexture(t.TEXTURE5),t.bindTexture(t.TEXTURE_3D,null),t.activeTexture(t.TEXTURE6),t.bindTexture(t.TEXTURE_3D,null),W.tex[0]},renderDebug(x,T,U,F,G,V=1,W=o){return W.bind(),t.disable(t.BLEND),t.useProgram(c.program),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,T),t.activeTexture(t.TEXTURE1),t.bindTexture(t.TEXTURE_2D,U),t.activeTexture(t.TEXTURE2),t.bindTexture(t.TEXTURE_2D,F),t.uniform1i(u.u_view,fl[x]||fl.linear),M[0]=V,t.uniform1fv(u.u_gain,M),g[0]=1,g[1]=lu,g[2]=cu,t.uniform4fv(u.u_lview,g),y(u,G),t.bindVertexArray(null),t.drawArrays(t.TRIANGLES,0,3),W.tex[0]},dispose(){o.dispose(),s.dispose(),t.deleteProgram(i.program),t.deleteProgram(c.program),t.deleteTexture(f),t.deleteTexture(m);for(let x of _.values())x&&(t.deleteTexture(x.lut),t.deleteTexture(x.pal));_.clear()}}}var du=Qe(()=>{Qn();uu();zo()});function Lo(t,e){let n=t&&t.loop>0?+t.loop:0;return n>0&&e>0?n/Math.max(1,Math.round(n/e)):e}function ul(t={}){let e=Math.PI/180,n=ge(t.unit),r=(t.azimuth??110)*e,a=Math.min(90,Math.max(0,t.elevation??45)),o=a*e,s=!!t.behind,i=Math.sin(o),l=Math.cos(o),c=h=>Math.round(h*1e6)/1e6+0,u=[c(-Math.cos(r)),c(Math.sin(r))],f=t.color?[t.color[0],t.color[1],t.color[2]]:null,m=t.intensity??1,p=i>.001?Math.min(3,l/i):3,M=t.face!==void 0?Math.min(1,Math.max(0,t.face)):pu(a,s),b=s?.9:.6+.35*l,w=t.length??n.len(90)*p*(s?1.5:1),g=t.caster??Math.min(n.len(48),t.length!==void 0?t.length*48/90:n.len(48)*Math.max(.25,p)),_={sun:{enabled:!0,dir:u,face:c(M),wrap:c(b),shadowLength:c(w),cast:{dist:c(Math.min(2*n.len(160),(t.length??n.len(160))*Math.max(.25,p))),casterDist:c(Math.max(0,g)),casterThrow:c(Math.max(0,t.throw??Math.max(.25,p))),actorDist:c(t.actor??n.len(24)*Math.min(1,Math.max(.75,p)))}}};return f&&(_.sun.color=f),t.intensity!==void 0&&(_.sun.intensity=m),s&&(_.rim={plane:!0,dir:u,gain:c(1.2*m),width:2},f&&(_.rim.color=f)),_}function pu(t=45,e=!1){let n=Math.sin(Math.min(90,Math.max(0,t))*(Math.PI/180));return e?.3+.15*n:.35+.65*n}function hl(t){if(!t||!t.palette)return"";let e=t.lights?+t.lights.dither:NaN,n=t.grade?+t.grade.dither:NaN,r=[];return e>nr.lights&&r.push(`lights.dither ${e} is over ${nr.lights}`),n>nr.grade&&r.push(`grade.dither ${n} is over ${nr.grade}`),r.length?`dither: ${r.join(" and ")} with a palette set: the seam between two palette entries becomes a stipple of single px across every lit surface. Keep lights.dither \u2264 ${nr.lights} and grade.dither \u2264 ${nr.grade}; steps round a lamp are cured by ramps that hold the lamp-lit tones and by lights.wobble 0.1\u20130.4, not by a wider dither.`:""}var mu,ar,nr,Dr=Qe(()=>{fe();mu=Object.freeze([["palette","null","registered palette name or a STABLE colour array; null = no snap","24\u201396 colours as hue ramps"],["paletteB / paletteMix","null / 0","second palette and cross-fade 0..1",""],["grade.exposure","1","multiplies the lit image before the shoulder","0.8\u20131.2"],["grade.contrast","1","contrast about 0.5 (sRGB)","0.9\u20131.1"],["grade.saturation","1","0 = grey","0.75\u20131.1"],["grade.tint","[1,1,1]","multiplies the image (keep ~neutral: tint shifts every material)",""],["grade.shoulder","0.6","identity below, soft roll-off to 1 above","0.5\u20130.8"],["grade.dither","0.03","width of the dithered seam between two palette entries (0 hard, 1 full ordered gradient); wide dither reads as a checker at 1\xD7. Past 0.06 with a palette set the renderer says so once (ditherNotice)","0\u20130.06"],["grade.ditherFar","0","the same behind the play plane [bg]","0"],["grade.bands","0","> 0: light quantised to that many perceptual bands before shading","0"],["sky.top / sky.bottom","[.03,.03,.03] / [.05,.05,.05]","sky gradient (unlit; \xD7 sky.gain) [bg]",""],["sky.gain","1","sky brightness [bg]","0.5\u20131.5"],["sky.glow {x,y,radius,color}",".5, .1, .6, black","glow blob (x, y view fractions; radius of the view height) [bg]","radius 0.45\u20130.6"],["sky.glow {levels,dither,radiusY,ramp}","3 when sky.glow is given, else 0; 0.2, = radius, \u2013","the glow as 1\u20134 FLAT levels, layer-anchored dither, ellipse, colour per level [bg]. levels > 0 REBUILDS the gradient px the sky pass wrote (z 1.0) from these numbers; a px whose albedo is not that gradient (a painted sky layer, a kit drawn on the sky plane) keeps it, so a sky you painted whole needs no sky.glow block (or levels 0)","levels 3, dither 0.2"],["well {x, y?, parallax}","\u2013, \u2013, 0.25","anchor the glow / shaft source in FAR-LAYER px (y for scenes that scroll vertically) [bg]",""],["ambient.near / ambient.far","[.3,.3,.3] / [.4,.4,.4]","fill at z = FRONT \u2192 at the last background band","near 0.05\u20130.3, far 0.1\u20130.45"],["ambient.bg1 / bg2 / bg3","\u2013","a background band's own constant ambient [bg]",""],["ambient.ceiling","\u2013 (silent)","true, or the share of the key the fill must stay under (0.5): ONE console line per scene when ambient.near is past it \u2014 the key = the sun + the strongest light of the frame; past half of it lit and shaded sides sit under a stop apart (flat light). stats.ambientCeiling holds fill / key for every env, asked or not","true while lighting a scene"],["ambient.form","0","the fill comes from the sky: a facet facing up gets (1 + form) of it, one facing down (1 \u2212 form). The form a mass keeps where no key reaches (in shade, and behind the play plane where the GI is one constant) [rigid]","0.4\u20130.7 with relief normals"],["fgLight","0.1","share of key / GI the framing foreground (z < frameZ) gets","0\u20130.2"],["sun.enabled","true","key light on",""],["sun.dir","[0.35, 0.94]","direction the light TRAVELS (x right, y down)","mostly down"],["sun.color / sun.intensity","white / 1 (0.6 without a sun block)","key light","intensity 0\u20131.6"],["sun.wrap","0.6","normal wrap of the key (face + wrap\xB7N\xB7L)","0.3\u20130.9; relief 0.9\u20131"],["sun.face","1","share of the key a CAMERA-FACING px gets (flat normal); a facet tilted away gets face \xD7 nz. < 1 = tops, ledges and lit flanks carry the key, faces sit in half light (high suns). FIGURES TAKE IT TOO: a flat-drawn mover is all camera-facing px, so every px of it gets exactly face \xD7 the key (one tone per colour, never a split) and it sits in the same half light as the walls round it. A figure whose ramp was picked for the full key reads a step dark under face < 1: lift it with env.actorLight, or pass keyLight({ face: 1 })","noon 0.35\u20130.5; 1 elsewhere"],["sun.shadowLength / softness / bias / slack / maxDist","90 / .5 / .012 / .75 / 48","depth-offset shadows (shadowLength and maxDist are px that scale with the frame)",""],["sun.casterMin / casterClamp / farFade / shadowStrength",".24 / Z.HERO / [WALL+.015, bgStart] / 1","who casts; receivers fade before the background",""],["sun.cast {dist, floor, floorFar, near, spread, soak, topDist}","160, .2, .55, [40,88], .06, [2.5,6], = dist","play-plane cast shadow (umbra floor, steps by distance; spread = the half-tone band at a shadow's edge, 2 \xD7 spread \xD7 distance px wide and drawn from where that is a whole px: within 0.5 / spread px of its caster a shadow is crisp, so a short one is all umbra; spread 0 = crisp at any distance)","floor 0.18\u20130.25, floorFar ~0.55"],["sun.cookie {scale, contrast, speed, coverage, softness, wind, fps, far}","140, 0 (off), 0, .55, .5, [1,.25], 12, 0","dappled light patches (contrast > 0 turns them on; speed > 0 makes the scene boil)","contrast \u2264 0.3, speed 0"],["sun.cookie {kind, aspect, farAspect}","'dapple', 1.5, 3","kind 'cloud' = CLOUD SHADOW, the key that is SEEN to move: a few large masses (scale px wide, scale / aspect tall) in two flat levels (umbra + a half-tone band `softness` wide) that TRANSLATE by whole px (wind \xD7 speed), so a shadow slides and nothing boils. Evaluated at the px's own layer position: with `far` > 0 the planes behind show it too (each at its own scale and speed \xD7 its parallax, squashed by farAspect: shadows lying on a sea, a plain), moving in time only, never with the camera [bg, rigid]. The dapple (default) is leaf light: it morphs, and at contrast < 0.3 its drift changes a few px in a hundred. stats.key.cloud says which","contrast 0.3\u20130.45, scale 200\u2013300, speed 4\u201310, far 0.5\u20130.8"],["sun.cast {casterDist, self}","48, true","FORM CASTERS: a play-plane solid painted with occ OCC_CAST (176; gfx/pixelbuf.js) keeps its own light \u2014 the key never shades it with its own body \u2014 and throws its shadow at most casterDist px: nothing more than casterDist px from a form caster is shaded by it, on the ground or on another form caster. casterDist is ONE length for every form caster of the frame, the CAP: under it each caster throws as far as its own body runs along the light (the casterThrow row), so a low prop's shadow is as long as the prop is tall and only a mass taller than the cap reaches it. keyLight() writes the cap from the elevation (48 up to 45\xB0, 28 at 60\xB0, 13 at 75\xB0, never under 12; its `caster` option sets it outright). A thing whose shadow must be longer than the cap, or lie apart from its body, leaves the per-frame cast: a thin thing held off the ground (a rail, a bar on posts) is painted occ 0 with contact shade (paint/rimbake.js bakeOcclusion), a standing mass gets its own baked cast (bakeCast with its `length` and `perByte`). For a mass with its own normals over what it shades (a hull, an envelope, a tank, a boulder); ground and ledges stay occ 255. self false = every solid is a form caster. A low sun with occ 255 masses otherwise puts each mass and everything `dist` px behind it in umbra","casterDist 12\u201364"],["sun.cast.casterThrow","1 (0 with a casterDist of your own)","px of shadow a FORM CASTER throws per px of its OWN BODY along the light, up to casterDist. The cast reads a silhouette, so the body behind the face that looks at a receiver stands for the caster's height: a bar 2 px thick throws 2 px \xD7 casterThrow, a prop 9 px tall 9 px \xD7 casterThrow, a tall mass the whole casterDist, and a rounded body a rounded shadow. An upright throws from its FOOT by the body straight above it: a pole 2 px thick under a side key throws a line as long as it is tall \xD7 casterThrow from its foot (beside its length only its thickness \xD7 casterThrow). keyLight() writes cot(elevation), 0.25 \u2026 3 (1.28 at 38\xB0, 1 at 45\xB0, 0.58 at 60\xB0; its `throw` option sets it outright). A COVER is exempt: an awning, a porch roof, a roof over an open side painted occ OCC_COVER (192; gfx/pixelbuf.js) shades everything within casterDist px down-light of it however thin it is. 0 = no such limit for any form caster, and that is what an env gets that sets casterDist itself and no casterThrow (the length it names is thrown by every form caster). Not applied with self false","0.25\u20133; 0 for the plain sweep"],["sun.cast.actorDist","\u2013 (no cap of its own)","px a MOVER throws its shadow: every px the frame drew that is not the play layer's own (a figure, a carried prop, a Batch platform). Caps the depth-offset shadow (a figure onto the wall behind it) and the cast march (a Batch solid) alike; the scene's own relief keeps shadowLength / maxDist / cast.dist. keyLight() sets it (24 px \xD7 the frame unit, less under a high key), so a low key that runs the scene's shadows long leaves a figure a short one. Needs the play layer's caster map (the renderer builds it for every scene)","12\u201332 \xD7 the frame unit"],["sun.farShadowAir","1","share of the shafts and area pools (env.areas) that still lands on a background px in FULL baked key shade (needs sun.farShadow). They are added after the key, so at 1 they lift a baked shade back to the plane's mid value [bg, rigid]","0.2\u20130.5"],["fog.keepShade","0","share of the haze taken off a background px in FULL baked key shade (needs sun.farShadow; mark door voids, deep undersides, the lee of a mass with paintKeyShade / castKeyShade): the darks of a far plane survive a daylight haze [bg, rigid]","0.4\u20130.7"],["rim {plane, minThick}","false, 10","the rim as a LIT PLANE (plane: true \u2014 ask for this one): an edge that faces the light along x is round(width \xD7 |dir.x|) px wide, one that faces it along y round(width \xD7 |dir.y|) (width default 2 here: 2 px where the edge faces the key squarely, 1 where it grazes it), and only a mass at least minThick px thick, into the mass and along the edge, takes it: posts, poles, crate lips, ropes, nets and grass keep their own colour. The foreground takes none unless fg is given (true / 'all'). solid defaults to 0.3; undithered and under the bloom threshold like the line. stats.key.rim = 3","width 2, minThick 8\u201314, gain 1\u20132.5"],["sun.farWell / farWellRange","0 / [.05,.35]","farWell > 0 WITH env.shafts: background layers get the key only where the frozen shaft haze amount passes farWellRange (the well). 0 = the key reaches every far layer. Without a shafts block the gate is off (a warning says so); a well with no visible haze = shafts.intensity 0 [bg]","0; 1 with a well"],["sun.farShadow","\u2013 (off)","key share left in a baked KEY SHADE behind the play plane: on background layers the occ byte becomes how deep a px sits in the key's shadow (paint/surface.js castKeyShade, paintKeyShade). The px keeps its relief and the fill, so the shaded part stays a form [bg, rigid]","0.1\u20130.25"],["litClamp","0.7","the brightest channel a non-emissive px reaches (the colour is scaled down whole, hue kept): keeps lit surfaces under the hot palette entries. White under a warm SUN needs 1\u20131.1, or it stops at a light grey and snaps to whatever pale entry is nearest; white under a warm LAMP is the lamp case (at 1\u20131.1 its pool sits near white and takes the ramp's own top steps)","0.42\u20130.7 lamps (on white 0.6\u20130.8); 1\u20131.1 sunlit white"],["warmCap {clamp, knee, ratio}","off (clamp .45, knee .6, ratio [1.15,1.6])","light whose r/g is in ratio stops at clamp through a shoulder",""],["emissiveGain","0.5","self-brightness of emissive pixels (albedo \xD7 emis \xD7 4 \xD7 gain)","0.25\u20131"],["gi.intensity","1","scale of the bounce / emitter light","0.6\u20131.4"],["gi.emissiveGain","1","how strongly emissive pixels light the scene","1\u20133 (small emitters need more)"],["gi.bgGain","0.3","emitters on background layers, relative",""],["gi.lightGain","0.35","addLight() disc gain",""],["gi.sky / gi.skyBelow","[0,0,0] / 1","skylight radiance and its share from below (world-space sky map)","outdoors 0.1\u20130.25; closed 0"],["gi.far","0.55","constant GI behind the play plane = sky \xD7 far [bg]",""],["gi.depthFalloff / normal / dirSign","2 / .7 / 1","GI behind the wall, normal response, direction sign",""],["gi.absorption / bounce / solidDepth / emitMin / opaqueAt / emitterOpacity / bgOpacity",".008 / 1 / 4 / .02 / .5 / .1 / 0","transport details (passes/gi.js)","solidDepth 6\u201312 in caves"],["gi.cadence / cadenceFrom / lowPool / edgeFade","2 / 0 / 1 / 0","perf knobs",""],["fog {near, far, density, start}","[.21]\xD73, [.52]\xD73, .825 (0 without a block), .46","depth fog behind the play plane only; the defaults give 24 / 48 / 70 % at z .68 / .80 / .92 [bg]","bg1 ~20\u201325 %, bg2 ~45 %, bg3 ~75 %"],["fog.hue","0","share of the material's own hue the fog colour takes on (its luma unchanged): a warm far mass in bright daylight stays warm and lighter instead of going to the fog's grey-blue [bg, rigid]","0.4\u20130.6 high-key daylight"],["fog.form","0","share of the key's MODELLING (lit facets brighter, shaded facets darker than a flat face) kept through the depth fog: the fog veils the body, the form stays [bg, rigid]","0.4\u20130.7 with relief normals behind"],["fog {heightFalloff, baseY, heightRange, mist, mistScale, mistSpeed, mistFps, emissiveCut}","0, view bottom, view height, 0, 90, 6, 10, 0","height fog, quantised mist (no drift when rigid), far emitters cut through [bg]","mist \u2264 0.05"],["shafts.enabled / mode / dir / origin","true when env.shafts is given, else off / auto / sun.dir / \u2013","god rays (parallel or radial); FROZEN per scene in scrolling scenes [bg]","parallel"],["shafts.color / intensity / gain","[1,1,1] / .75 / 1","haze colour and strength [bg]","intensity 0.3\u20131"],["shafts.sky","1","share of the haze added over SKY px (z 255). Over a painted sky the haze draws its own discs and arcs round the source: 0\u20130.2 keeps it on the far layers only [bg]","0\u20130.2 over a painted sky"],["shafts.decay / density / zNear / zFar / zFrame",".985 / 1.5 / .5 / .95 / .2","march reach and the volume's depth range [bg]","decay 0.96\u20130.99"],["shafts.occlusion / midOcclusion / softness / sourceDepth / farGain / glowWeight / skyLum",".4 / .15 / .4 / 20 / .9 / 1 / 0","volume definition [bg]",""],["shafts.source {x, y, radius, radiusY, power} / sources[\u22642]","sky.glow","bright source region; radiusY \u226B radius + power 2 = flat-topped column [bg]",""],["shafts.streak {scale|count, contrast, speed, parallax, sway, breathe}","{36, .26, 0, .1, 0, 0}","beam structure (frozen at t = 0 when rigid) [bg]","contrast \u2264 0.3"],["shafts.levels / levelTop","3 / .9","haze resolved to flat levels with binary beam edges at full res [bg]","levels 3"],["shafts.peak / peakNear / peakRange","1 / 1 / [.45,.95]","frozen-light resolve: mean vs brightest moment per layer pixel [bg]",""],["shafts.noise / motes / fps / anchor / overlay","0 / 0 / 12 / world / \u2013","dust variation along the beams, mote sparkle, beam animation steps per second (0 = continuous), what the half-res grid is locked to ('world' | 'screen'). overlay: 'far' breaks the rigid rule on purpose: only for seeing a rigid check fail [bg]",""],["bloom.enabled / threshold / knee / intensity","true / .95 / .5 / 1.6","glow source and strength","threshold 0.9\u20131.2, intensity 1\u20133"],["bloom.radius / halo / tight / emissive / sky / max / gain","10 / .1 / 1.4 / .8 / .1 / 6 / 1",'shape of the glow (a wide halo on small emitters draws a flat "soap bubble")',"radius 10, halo 0.1"],["bloom.quant / hyst / half / dither / ditherFar",".05 / .2 / 0 / 0 / 0","glow as flat levels with hysteresis (no flicker between palette steps)","quant 0.05"],["bloom.land / landGain / landMax",".85 / 4 / 1.5","share of the glow that lands on a surface as light on its material (\xD7 albedo \xD7 landGain, \u2264 landMax \xD7 the plain add): bricks round a lamp brighten in their own hue, joints stay dark. Sky, emitters: plain add. 0 = a flat veil (grey / violet discs over dark walls)","land .85; 0 only for a lens-glare look"],["bloom.glow {gain, radius, window, threshold, knee, points, step, stepDither}","{1.8, 8, 10, .02, .04, true, 0, 0}","a light's presence in the air: wide smooth halo round 'point' lights' emitters","gain \u2264 2, radius 6\u201310"],["lights.enabled / k","true / 3","analytic surface term of addLight kinds point / spark / glow / pools","k 2\u20134"],["lights.falloff / cutoff / steps",".55 / 2 / [[.635,1.1],[.32,.42],[.15,.15]]","u = e^(\u2212d / (falloff\xB7radius)) \u2192 value through steps; cut at cutoff\xB7radius",""],["lights.levels / fade","0 / .4","flat levels of the falloff (0 smooth, \u22121 three hard steps); fade end. Flat levels on a standing light = hard concentric discs","levels 0"],["lights.color / tint / tintNear","own / [1,1,1] / [1,1,1]","one colour for every point / spark light; multiplier; extra tint near the light",""],["lights.soak / shadow / free / normal / stride","28 / 6 / 3 / .3 / 2","occlusion march: soak = px a light fades over INSIDE the solid it touches; shadow = px over which it fades through OTHER solids (bigger = lighter shadows); free = px passed for free; normal = how much a surface facing the light gains (bumps, bevels, tilted blocks)","speckle: shadow 2, soak 40; figures by a lamp: shadow 12\u201316"],["lights.penumbra","0","soft occluder shadows: two more rays to the light's edges (\xB1 penumbra \xD7 distance) \u2014 the shadow of an occ 255 solid gets a half-tone band that widens away from it instead of a stepped hard wedge (3\xD7 the march cost of point / glow lights)","0.15\u20130.25 by shelves, beams, props"],["lights.shadowMin","0","least share of a point light that gets through other solids: the floor of every occluder shadow (an occ 255 figure by a lamp throws a readable shadow, not a black cone)","0.25\u20130.45"],["lights.dither / wobble / wobbleScale",".02 / .4 / 9","world-anchored dither seam and noise that bends the falloff contours (0 / 0 = the palette draws contour RINGS round every light). A dither past 0.02 stipples every lamp pool with single px: with a palette set the renderer says so once (ditherNotice); break rings with wobble and with ramps that hold the lamp-lit tones instead","dither \u2264 0.02, wobble 0.1\u20130.4"],["lights.breath / breathPeriod / arrive / budget",".02 / 4.2 / 9 / 12","slow swell of point lights; ticks to come on; lights shown in full (past it the furthest from the view centre fade: addLight({ important: true }) keeps one, the renderer names the faded ones once)","breath \u2264 0.03"],["loop","0 (off)","seamless-loop length in seconds: every time-driven period (lights.breathPeriod, shafts.streak.swayPeriod / breathePeriod) snaps to a divisor of it and every drift (fog.mistSpeed, sun.cookie.speed, shafts.streak.speed, shaft noise) stops. Time-driven fields otherwise: breath 4.2 s, sway 24 s, breathe 6.5 s","the clip length (films / GIF loops)"],["lights.spark {k, reach, lit, self, levels, dither, wobble}","{.5, 1.5, .12, .2, 3, .1, .35}","small carried light; weak on the HERO band (its carrier)","levels 3"],["lights.glow {k, reach}","{1, .6}","kind 'glow': own colour, lit scenes too",""],["lights.pool {enabled, k, reach, min, own, normal, levels, dither, wobble}","{true, 2.2, 1.8, .2, true, .55, 0, 0, = lights.wobble}","'plain' lights as pools of light in a dark scene","k 2\u20132.5"],["dark / darkGain","0 / 1","darkness of the play plane + foreground (\xD7 setDarkMap map)","0\u20130.95"],["darkAmbient","0.6","share of the fill that dims with darkness (rest = floor that keeps form)","0.6\u20130.85"],["darkFar / darkFarGain / darkFarRate","= dark / 1 / 3.5","constant darkness behind the play plane, eased per second [bg]",""],["toe","\u2013","[r,g,b] darkest lit tone (soft max) or [r,g,b,K] fading lift","K 5"],["toeAlbedo","\u2013","[gain, refLuma, low]: toe follows albedo (dark keeps form)","[0.3, 0.014, 0]"],["actorLight","\u2013","least light an actor-band pixel (HERO \u2026 ACTOR) receives","open-shade level"],["frame","\u2013","[r,g,b] or {color, z}: EVERY px nearer than z (default .18: NEAR and FORE) outputs this one flat colour \u2014 no light, bloom, dither or detail. A near layer that must show lit detail goes past z (or set z lower)","the palette's darkest ink; z .1\u2013.18"],["areas / areaGlow {color, gain, levels, spread, height}","\u2013 / {[.2,.2,.2], 1, [1,.55,.25], 1, 110}","columns of glow rising from world points, in each layer's own px [bg]",""],["areas[] {x, y, w, h, color, gain, shape, falloff, onMaterial, level}","\u2264 8; color / gain = areaGlow's, column, 1, 0, 1","one SPILL of light onto everything behind the play plane, placed in each layer's own px at the point's home camera (rigid: keep x, y fixed, e.g. a lamp's pivot, never its swinging bob). shape 'column' rises from (x, y); 'pool' is an ellipse w \xD7 h round it. gain multiplies areaGlow.gain; falloff = share kept per background band further back (wall 1, bg1 f, bg2 f\xB2, bg3 f\xB3, sky f\u2074); onMaterial = share that lands \xD7 the layer's albedo (sky px: plain); level 0..1 is held to 8 steps (a lamp that kindles) [bg]","pool w 80\u2013160; falloff 0.6\u20130.8; onMaterial 0.5\u20131"],["areaGlow.wobble","0.25","how far a layer-anchored noise bends the edge of a 'pool' spill (0 = clean ellipses) [bg, rigid]","0.15\u20130.3"],["rim {dir, width, color, gain, emissive, glow, fg}","\u2013 (off); sun.dir, 1, sun.color, 1, 0, 0, true","light from BEHIND on silhouette edges: a play-plane or foreground px whose neighbour toward the light (dir = the way the light TRAVELS, snapped to 8 ways; 1\u20134 px) is a background layer or the sky adds albedo \xD7 color \xD7 gain. emissive / glow: + that share of the neighbour's own emissive light / of the area glow there (light bleeding through). fg false = play plane only. With env.frame the flat band takes the rim too. Receivers are never behind the play plane","gain 0.4\u20131.5, width 1; glow \u2264 1"],["rim {line, solid, bloom}","false, 0.5, false","the rim as ONE UNBROKEN LINE (line: true; also on when solid or bloom is given; off by default: an env with only rim {width, color, gain} gets the plain albedo \xD7 color \xD7 gain rim): the share `solid` of it is the light's own colour whatever the albedo under it (an ink outline or a flat black frame px takes it too; albedo alone leaves a dotted edge), a rim px is never dithered by the grade, and it stops just under bloom.threshold, so gain is free of the bloom (bloom true = let it glow; a blooming rim slides its halo over the planes behind). Without line = albedo \xD7 color \xD7 gain only, dithered: a dotted edge wherever the edge px is dark. fg 'all' = a foreground px takes the rim against the play plane too (rope coils, caps of a fore frame in front of a lit deck), not only against the background. A rim for the planes BEHIND the play plane is baked: paint/rimbake.js bakeRim","solid 0.4\u20130.8; gain 1\u20133"],["fog.layers {bg1, bg2, bg3: {density, amount, color}}","\u2013 (the one fog curve)","a background band's own fog: density = fog.density for that band, or amount = its fog share 0..1 outright; color = one flat fog colour for it (else fog.near \u2192 fog.far). One haze step per plane [bg, rigid]","amount .2 / .45 / .7"],["occlusion {fill, key}","0.6, 0.3","how far a px's baked ao byte (paint/rimbake.js bakeOcclusion: contact and crevice darkening from the forms, on any plane) dims the fill and the key (and lamps). 0, 0 = the ao byte is ignored [rigid: a constant of the layer's own px]","fill 0.4\u20130.8, key 0.2\u20130.4"],["dof {focus, range, strength}","\u2013 (off); the middle of the play band, its half depth + .02, 0.6","depth of field on the play band and foreground ONLY: a px mixes toward the mean of its 3 \xD7 3 neighbours of the same scroll layer by strength \xD7 how far its z lies outside focus \xB1 range (full at 2 \xD7 range). Only out-of-focus px of the same layer are tapped: silhouettes stay crisp; background softness is baked into the layers, never blurred here","strength 0.4\u20130.8"]]);ar=(t,e)=>t&&t.loop>0?0:e;nr=Object.freeze({lights:.02,grade:.06})});var xu,yu,Mu=Qe(()=>{Ua();xu=`#version 300 es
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
`,yu=`${Dn}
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
`});var dl,Jr,Cr,bi,ml=Qe(()=>{Qn();Mu();dl=13,Jr=dl*4,Cr=1024,bi=class{constructor(e,n,r=1024){this.width=e,this.height=n,this._cap=r,this._buf=new ArrayBuffer(r*Jr),this._f=new Float32Array(this._buf),this._u=new Uint32Array(this._buf),this.count=0,this.lastCount=0,this._cx0=0,this._cy0=0,this._cx1=e,this._cy1=n,this._atlasH=256,this._atlas=new Uint8Array(Cr*this._atlasH),this._entries=new WeakMap,this._shelfX=0,this._shelfY=0,this._shelfH=0,this._dirty=!0,this._warnedFull=!1,this._gl=null,this._prog=null,this._vao=null,this._vbo=null,this._tex=null,this._texH=0,this.target=null}clear(){return this.count=0,this.unclip(),this}_next(){if(this.count===this._cap){let e=this._cap*2,n=new ArrayBuffer(e*Jr);new Uint32Array(n).set(this._u),this._buf=n,this._f=new Float32Array(n),this._u=new Uint32Array(n),this._cap=e}return this.count++*dl}_put(e,n,r,a,o,s,i,l,c){let u=this._next(),f=this._f;f[u]=e,f[u+1]=n,f[u+2]=r,f[u+3]=a,f[u+4]=o,f[u+5]=s,f[u+6]=i,f[u+7]=0,f[u+8]=this._cx0,f[u+9]=this._cy0,f[u+10]=this._cx1,f[u+11]=this._cy1;let m=c<=0?0:c>=1?255:c*255+.5|0;this._u[u+12]=(l>>16&255|l&65280|(l&255)<<16|m<<24)>>>0}rect(e,n,r,a,o,s=1){r<0&&(e+=r,r=-r),a<0&&(n+=a,a=-a);let i=Math.round(e),l=Math.round(n),c=Math.round(e+r),u=Math.round(n+a);return c>i&&u>l&&s>0&&this._put(i,l,c-i,u-l,0,0,0,o,s),this}px(e,n,r,a=1){return a>0&&this._put(Math.round(e),Math.round(n),1,1,0,0,0,r,a),this}bitmap(e,n,r,a,o,s,i=1,l=1){if(!e||i<=0||n<=0||r<=0)return this;let c=this._entries.get(e);if((!c||c.w!==n||c.h!==r)&&(c=this._add(e,n,r),!c))return this;let u=l<1?1:Math.round(l);return this._put(Math.round(a),Math.round(o),n*u,r*u,c.x,c.y,u,s,i),this}clip(e,n,r,a){return this._cx0=Math.round(e),this._cy0=Math.round(n),this._cx1=Math.round(e+r),this._cy1=Math.round(n+a),this}unclip(){return this._cx0=0,this._cy0=0,this._cx1=this.width,this._cy1=this.height,this}invalidate(e){let n=this._entries.get(e);return n&&this._copy(e,n),this}_add(e,n,r){if(n>Cr||e.length<n*r)return console.warn("[ui] bitmap too large or shorter than w*h \u2014 skipped"),null;for(this._shelfX+n>Cr&&(this._shelfY+=this._shelfH,this._shelfX=0,this._shelfH=0);this._shelfY+r>this._atlasH;){if(this._atlasH>=4096)return this._warnedFull||(this._warnedFull=!0,console.warn("[ui] bitmap atlas is full")),null;let o=new Uint8Array(Cr*this._atlasH*2);o.set(this._atlas),this._atlas=o,this._atlasH*=2,this._dirty=!0}let a={x:this._shelfX,y:this._shelfY,w:n,h:r};return this._shelfX+=n,r>this._shelfH&&(this._shelfH=r),this._entries.set(e,a),this._copy(e,a),a}_copy(e,n){let r=this._atlas;for(let o=0;o<n.h;o++){let s=(n.y+o)*Cr+n.x;for(let i=0;i<n.w;i++)r[s+i]=e[o*n.w+i]?255:0}let a=this._gl;a&&this._tex&&!this._dirty&&(a.bindTexture(a.TEXTURE_2D,this._tex),a.pixelStorei(a.UNPACK_ROW_LENGTH,Cr),a.pixelStorei(a.UNPACK_SKIP_PIXELS,n.x),a.pixelStorei(a.UNPACK_SKIP_ROWS,n.y),a.texSubImage2D(a.TEXTURE_2D,0,n.x,n.y,n.w,n.h,a.RED,a.UNSIGNED_BYTE,r),a.pixelStorei(a.UNPACK_ROW_LENGTH,0),a.pixelStorei(a.UNPACK_SKIP_PIXELS,0),a.pixelStorei(a.UNPACK_SKIP_ROWS,0),a.bindTexture(a.TEXTURE_2D,null))}init(e){this._gl=e,this.target=we(e,{width:this.width,height:this.height,attachments:[{filter:e.LINEAR}]});let n=this._prog=Ie(e,xu,yu,"ui");e.useProgram(n.program),e.uniform1i(n.loc.u_atlas,0),e.uniform2f(n.loc.u_viewSize,this.width,this.height),this._vao=e.createVertexArray(),this._vbo=e.createBuffer(),e.bindVertexArray(this._vao),e.bindBuffer(e.ARRAY_BUFFER,this._vbo),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,4,e.FLOAT,!1,Jr,0),e.vertexAttribDivisor(0,1),e.enableVertexAttribArray(1),e.vertexAttribPointer(1,4,e.FLOAT,!1,Jr,16),e.vertexAttribDivisor(1,1),e.enableVertexAttribArray(2),e.vertexAttribPointer(2,4,e.FLOAT,!1,Jr,32),e.vertexAttribDivisor(2,1),e.enableVertexAttribArray(3),e.vertexAttribPointer(3,4,e.UNSIGNED_BYTE,!0,Jr,48),e.vertexAttribDivisor(3,1),e.bindVertexArray(null),e.bindBuffer(e.ARRAY_BUFFER,null),this._tex=null,this._texH=0,this._dirty=!0}_uploadAtlas(){let e=this._gl;this._tex&&this._texH!==this._atlasH&&(e.deleteTexture(this._tex),this._tex=null),this._tex?(e.bindTexture(e.TEXTURE_2D,this._tex),e.texSubImage2D(e.TEXTURE_2D,0,0,0,Cr,this._atlasH,e.RED,e.UNSIGNED_BYTE,this._atlas)):(this._tex=nn(e,{width:Cr,height:this._atlasH,internalFormat:e.R8,format:e.RED,data:this._atlas}),this._texH=this._atlasH),this._dirty=!1}flush(){let e=this._gl,n=this._prog,r=this.target,a=this.count;return this.lastCount=a,!e||!n||!r||(r.bind(),e.disable(e.BLEND),e.clearColor(0,0,0,0),e.clear(e.COLOR_BUFFER_BIT),a===0)?0:(this._dirty&&this._uploadAtlas(),e.enable(e.BLEND),e.blendFunc(e.ONE,e.ONE_MINUS_SRC_ALPHA),e.useProgram(n.program),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,this._tex),e.bindVertexArray(this._vao),e.bindBuffer(e.ARRAY_BUFFER,this._vbo),e.bufferData(e.ARRAY_BUFFER,this._cap*Jr,e.STREAM_DRAW),e.bufferSubData(e.ARRAY_BUFFER,0,this._u,0,a*dl),e.drawArraysInstanced(e.TRIANGLE_STRIP,0,4,a),e.bindVertexArray(null),e.disable(e.BLEND),a)}dispose(){let e=this._gl;e&&(this.target&&this.target.dispose(),this._prog&&e.deleteProgram(this._prog.program),this._vao&&e.deleteVertexArray(this._vao),this._vbo&&e.deleteBuffer(this._vbo),this._tex&&e.deleteTexture(this._tex),this.target=null,this._prog=null,this._vao=null,this._vbo=null,this._tex=null,this._gl=null)}}});function wu(t,e,n){let r=Ie(t,Ye,H1,"present"),a=r.loc;t.useProgram(r.program),t.uniform1i(a.u_final,0),t.uniform1i(a.u_ui,1),t.uniform2f(a.u_bufSize,n.width,n.height),t.uniform2f(a.u_viewSize,e.width,e.height);let o=nn(t,{width:1,height:1,data:new Uint8Array([0,0,0,0])}),s=new Float32Array(qe*2),i=new Float32Array(qe*2),l=new Float32Array(4),c=new Float32Array(2),u=new Float32Array([0,0,1]),f={scale:1,x:0,y:0,w:e.width,h:e.height,canvasW:0,canvasH:0,integer:!0};function m(p,M,b,w,g,_,h,d,y,x){t.disable(t.BLEND),t.useProgram(r.program),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,p),t.activeTexture(t.TEXTURE1),t.bindTexture(t.TEXTURE_2D,M||o),l[0]=g,l[1]=_,l[2]=h,l[3]=d,t.uniform4fv(a.u_view,l),t.uniform2fv(a.u_frac,w),c[0]=y,c[1]=x,t.uniform2fv(a.u_shake,c),t.uniform3fv(a.u_zoom,u),t.uniform1i(a.u_clsCount,b.count),t.uniform1i(a.u_clsWorld,b.world),t.bindVertexArray(null),t.drawArrays(t.TRIANGLES,0,3)}return{layout:f,zoom:u,setZoom(p,M=e.width/2,b=e.height/2){let w=Math.min(8,Math.max(1,Math.round(+p||1))),g=e.width/w,_=e.height/w;u[2]=w,u[0]=w>1?Math.min(Math.floor(e.width-g),Math.max(0,Math.round(M-g/2))):0,u[1]=w>1?Math.min(Math.floor(e.height-_),Math.max(0,Math.round(b-_/2))):0},render(p,M,b,w,g,_,h,d,y){let x=_>0?_:Math.floor(Math.min(w/e.width,g/e.height));x<1&&(x=Math.min(w/e.width,g/e.height));let T=Number.isInteger(x),U=Math.round(e.width*x),F=Math.round(e.height*x),G=Math.floor((w-U)/2),V=Math.floor((g-F)/2);f.scale=x,f.x=G,f.y=V,f.w=U,f.h=F,f.canvasW=w,f.canvasH=g,f.integer=T;let W=x*u[2];for(let C=0;C<b.count*2;C++){let S=d?b.frac[C]:0;s[C]=T?Math.round(S*W)/W:S}t.bindFramebuffer(t.FRAMEBUFFER,null),t.viewport(0,0,w,g),t.disable(t.SCISSOR_TEST),t.clearBufferfv(t.COLOR,0,h),t.enable(t.SCISSOR_TEST),t.scissor(Math.max(0,G),Math.max(0,g-V-F),U,F);let D=y?y[0]:0,Z=y?y[1]:0;T&&(D=Math.round(D*x)/x,Z=Math.round(Z*x)/x),m(p,M,b,s,G,V,x,g,D,Z),t.disable(t.SCISSOR_TEST)},compose(p,M,b,w){w.bind(),m(p,M,b,i,0,0,1,0,0,0)},dispose(){t.deleteProgram(r.program),t.deleteTexture(o)}}}var H1,gu=Qe(()=>{Qn();Ua();Qr();H1=`${Dn}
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
`});var qa,pl,Pr,$a=Qe(()=>{cn();dr();dr();qa=176,pl=192,Pr=class{constructor(e,n){this.w=e|0,this.h=n|0,this.albedo=new Uint8Array(this.w*this.h*4),this.aux=new Uint8Array(this.w*this.h*4),this.zb=un(En.SURFACE),this.occ=0,this.emis=0,this.nx=128,this.ny=128,this.ztest=!0,this.mat=null,this.matId=0,this.ao=0,this.rejected=0,this.view=null}brush(e){return e.z!==void 0&&(this.zb=e.z>=mr?255:un(e.z)),e.occ!==void 0&&(this.occ=e.occ&255),e.emis!==void 0&&(this.emis=e.emis&255),e.nx!==void 0&&(this.nx=Math.round(e.nx*127+128)),e.ny!==void 0&&(this.ny=Math.round(e.ny*127+128)),e.ztest!==void 0&&(this.ztest=e.ztest),e.mat!==void 0&&(this.matId=Kr(e.mat)),e.ao!==void 0&&(this.ao=e.ao<0?0:e.ao>255?255:e.ao|0),(this.matId!==0||this.ao!==0)&&!this.mat&&(this.mat=new Uint8Array(this.w*this.h*2)),this}needMat(){return this.mat||(this.mat=new Uint8Array(this.w*this.h*2))}inside(e,n){return e>=0&&n>=0&&e<this.w&&n<this.h}has(e,n){return e>=0&&n>=0&&e<this.w&&n<this.h&&this.aux[(n*this.w+e)*4]!==0}zAt(e,n){return e>=0&&n>=0&&e<this.w&&n<this.h?this.aux[(n*this.w+e)*4]:0}colorAt(e,n){if(!this.inside(e,n))return 0;let r=(n*this.w+e)*4;return this.albedo[r]<<16|this.albedo[r+1]<<8|this.albedo[r+2]}isEdge(e,n,r,a){return this.has(e,n)&&!this.has(e+r,n+a)}matAt(e,n){return this.mat&&e>=0&&n>=0&&e<this.w&&n<this.h?this.mat[(n*this.w+e)*2]:0}aoAt(e,n){return this.mat&&e>=0&&n>=0&&e<this.w&&n<this.h?this.mat[(n*this.w+e)*2+1]:0}clearAbove(e,n,r=8){let a=0;for(;a<r&&!this.has(e,n-1-a);)a++;return a}put(e,n,r){if(e|=0,n|=0,e<0||n<0||e>=this.w||n>=this.h)return;let a=(n*this.w+e)*4,o=this.aux[a];if(this.ztest&&o!==0&&o<this.zb){this.rejected++;return}let s=this.albedo,i=this.aux;s[a]=r>>16&255,s[a+1]=r>>8&255,s[a+2]=r&255,s[a+3]=this.occ,i[a]=this.zb,i[a+1]=this.emis,i[a+2]=this.nx,i[a+3]=this.ny;let l=this.mat;l!==null&&(l[a>>1]=this.matId,l[(a>>1)+1]=this.ao)}tint(e,n,r){if(!this.has(e,n))return;let a=(n*this.w+e)*4;this.albedo[a]=r>>16&255,this.albedo[a+1]=r>>8&255,this.albedo[a+2]=r&255}setEmis(e,n,r){this.has(e,n)&&(this.aux[(n*this.w+e)*4+1]=r&255)}setNormal(e,n,r,a){if(!this.has(e,n))return;let o=(n*this.w+e)*4;this.aux[o+2]=Math.round(r*127+128),this.aux[o+3]=Math.round(a*127+128)}setMat(e,n,r){if(!this.has(e,n))return;let a=Kr(r);a===0&&!this.mat||(this.needMat()[(n*this.w+e)*2]=a)}setAo(e,n,r,a=!1){if(!this.has(e,n))return;let o=r<0?0:r>255?255:r|0;if(o===0&&!this.mat)return;let s=this.needMat(),i=(n*this.w+e)*2+1;s[i]=a&&s[i]>o?s[i]:o}erase(e,n){if(!this.inside(e,n))return;let r=(n*this.w+e)*4;this.albedo[r]=this.albedo[r+1]=this.albedo[r+2]=this.albedo[r+3]=0,this.aux[r]=this.aux[r+1]=0,this.aux[r+2]=this.aux[r+3]=128,this.mat&&(this.mat[r>>1]=0,this.mat[(r>>1)+1]=0)}clear(){return this.albedo.fill(0),this.aux.fill(0),this.mat&&this.mat.fill(0),this}rect(e,n,r,a,o){e|=0,n|=0,r|=0,a|=0;let s=Math.max(0,e),i=Math.max(0,n),l=Math.min(this.w,e+r),c=Math.min(this.h,n+a);for(let u=i;u<c;u++)for(let f=s;f<l;f++)this.put(f,u,o);return this}hline(e,n,r,a){if(n<e){let o=e;e=n,n=o}for(let o=e|0;o<=(n|0);o++)this.put(o,r,a);return this}vline(e,n,r,a){if(r<n){let o=n;n=r,r=o}for(let o=n|0;o<=(r|0);o++)this.put(e,o,a);return this}line(e,n,r,a,o,s=1){if(!(s>=0&&s<=1024))throw new RangeError(`PixelBuf.line(x0, y0, x1, y1, color, width): width ${s} is not a px width (r.batch.line takes width, color; PixelBuf.line takes color, width)`);if(!Number.isFinite(e+n+r+a))throw new RangeError(`PixelBuf.line: endpoint not a finite number (${e}, ${n}) \u2192 (${r}, ${a})`);if(s>1.5)return this.capsule(e,n,r,a,s/2,s/2,o);e=Math.round(e),n=Math.round(n),r=Math.round(r),a=Math.round(a);let i=Math.abs(r-e),l=-Math.abs(a-n),c=e<r?1:-1,u=n<a?1:-1,f=i+l;for(;this.put(e,n,o),!(e===r&&n===a);){let m=2*f;m>=l&&(f+=l,e+=c),m<=i&&(f+=i,n+=u)}return this}disc(e,n,r,a){return this.ellipse(e,n,r,r,a)}ellipse(e,n,r,a,o){if(r<=0||a<=0)return this;if(!(r<=4096&&a<=4096))throw new RangeError(`PixelBuf.ellipse: radius ${Math.max(r,a)} (a colour passed as a size?)`);let s=Math.max(0,Math.floor(e-r)),i=Math.min(this.w-1,Math.ceil(e+r)),l=Math.max(0,Math.floor(n-a)),c=Math.min(this.h-1,Math.ceil(n+a));for(let u=l;u<=c;u++)for(let f=s;f<=i;f++){let m=(f+.5-e)/r,p=(u+.5-n)/a;m*m+p*p<=1&&this.put(f,u,o)}return this}ellipseRot(e,n,r,a,o,s){if(r<=0||a<=0)return this;let i=Math.cos(o),l=Math.sin(o);if(!(r<=4096&&a<=4096))throw new RangeError(`PixelBuf.ellipseRot: radius ${Math.max(r,a)} (a colour passed as a size?)`);let c=Math.sqrt(r*r*i*i+a*a*l*l),u=Math.sqrt(r*r*l*l+a*a*i*i),f=Math.max(0,Math.floor(n-u)),m=Math.min(this.h-1,Math.ceil(n+u)),p=Math.max(0,Math.floor(e-c)),M=Math.min(this.w-1,Math.ceil(e+c));for(let b=f;b<=m;b++)for(let w=p;w<=M;w++){let g=w+.5-e,_=b+.5-n,h=(g*i+_*l)/r,d=(-g*l+_*i)/a;h*h+d*d<=1&&this.put(w,b,s)}return this}paintRotated(e,n,r,a,o,s){let i=Math.cos(r),l=Math.sin(r),c=Math.abs(a*i)+Math.abs(o*l),u=Math.abs(a*l)+Math.abs(o*i),f=Math.max(0,Math.floor(e-c)),m=Math.min(this.w-1,Math.ceil(e+c)),p=Math.max(0,Math.floor(n-u)),M=Math.min(this.h-1,Math.ceil(n+u));for(let b=p;b<=M;b++)for(let w=f;w<=m;w++){let g=w+.5-e,_=b+.5-n,h=g*i+_*l,d=-g*l+_*i;if(h<-a||h>a||d<-o||d>o)continue;let y=s(h,d,w,b);y>=0&&this.put(w,b,y)}return this}capsule(e,n,r,a,o,s,i){let l=Math.max(o,s);if(!(l<=4096))throw new RangeError(`PixelBuf.capsule: radius ${l} (a colour passed as a size?)`);let c=Math.max(0,Math.floor(Math.min(e,r)-l)),u=Math.min(this.w-1,Math.ceil(Math.max(e,r)+l)),f=Math.max(0,Math.floor(Math.min(n,a)-l)),m=Math.min(this.h-1,Math.ceil(Math.max(n,a)+l)),p=r-e,M=a-n,b=p*p+M*M||1e-6;for(let w=f;w<=m;w++)for(let g=c;g<=u;g++){let _=g+.5-e,h=w+.5-n,d=(_*p+h*M)/b;d=d<0?0:d>1?1:d;let y=_-p*d,x=h-M*d,T=o+(s-o)*d;y*y+x*x<=T*T&&this.put(g,w,i)}return this}poly(e,n){let r=e.length;if(r<3)return this;let a=1/0,o=-1/0;for(let c of e)c[1]<a&&(a=c[1]),c[1]>o&&(o=c[1]);let s=Math.max(0,Math.floor(a)),i=Math.min(this.h-1,Math.ceil(o)),l=[];for(let c=s;c<=i;c++){let u=c+.5;l.length=0;for(let f=0,m=r-1;f<r;m=f++){let p=e[f][1],M=e[m][1];(p<=u&&M>u||M<=u&&p>u)&&l.push(e[f][0]+(u-p)/(M-p)*(e[m][0]-e[f][0]))}l.sort((f,m)=>f-m);for(let f=0;f+1<l.length;f+=2){let m=Math.ceil(l[f]-.5),p=Math.floor(l[f+1]-.5);for(let M=m;M<=p;M++)this.put(M,c,n)}}return this}tri(e,n,r,a,o,s,i){return this.poly([[e,n],[r,a],[o,s]],i)}strip(e,n,r){let a=e.length;for(let o=0;o+1<a;o++){let s=o/(a-1),i=(o+1)/(a-1),l=typeof n=="function"?n(s):n,c=typeof n=="function"?n(i):n,u=typeof r=="function"?r(s,e[o][0],e[o][1]):r;l<=1.5&&c<=1.5?this.line(e[o][0],e[o][1],e[o+1][0],e[o+1][1],u,1):this.capsule(e[o][0],e[o][1],e[o+1][0],e[o+1][1],l/2,c/2,u)}return this}paintRect(e,n,r,a,o){let s=Math.max(0,e|0),i=Math.max(0,n|0),l=Math.min(this.w,e+r|0),c=Math.min(this.h,n+a|0);for(let u=i;u<c;u++)for(let f=s;f<l;f++){let m=o(f,u);m>=0&&this.put(f,u,m)}return this}recolorRect(e,n,r,a,o){let s=Math.max(0,e|0),i=Math.max(0,n|0),l=Math.min(this.w,e+r|0),c=Math.min(this.h,n+a|0),u=this.albedo,f=this.aux,m=this.w;for(let p=i;p<c;p++)for(let M=s;M<l;M++){let b=(p*m+M)*4;if(f[b]===0)continue;let w=o(M,p,u[b]<<16|u[b+1]<<8|u[b+2]);w>=0&&(u[b]=w>>16&255,u[b+1]=w>>8&255,u[b+2]=w&255)}return this}computeNormals(e,n,r,a,o=2,s=10){let i=Math.max(0,e|0),l=Math.max(0,n|0),c=Math.min(this.w,e+r|0),u=Math.min(this.h,n+a|0),f=this.aux,m=this.w,p=this.h;for(let M=l;M<u;M++)for(let b=i;b<c;b++){let w=(M*m+b)*4,g=f[w];if(g===0)continue;let _=0,h=0;for(let y=-o;y<=o;y++)for(let x=-o;x<=o;x++){if(x===0&&y===0)continue;let T=b+x,U=M+y,F=!0;if(T>=0&&U>=0&&T<m&&U<p){let G=f[(U*m+T)*4];F=G===0||G>g+s}if(F){let G=1/Math.hypot(x,y);_+=x*G*G,h+=y*G*G}}let d=Math.hypot(_,h);if(d>1e-4){let y=Math.min(1,d/o)/d;f[w+2]=Math.round(_*y*127+128),f[w+3]=Math.round(h*y*127+128)}}return this}blit(e,n,r,a={}){let o=!!a.flipX,s=a.zShift|0,i=e.mat,l=i?this.needMat():this.mat;for(let c=0;c<e.h;c++){let u=c+r;if(!(u<0||u>=this.h))for(let f=0;f<e.w;f++){let m=(o?e.w-1-f:f)+n;if(m<0||m>=this.w)continue;let p=(c*e.w+f)*4,M=e.aux[p];if(M===0)continue;let b=Math.max(1,Math.min(255,M+s)),w=(u*this.w+m)*4,g=this.aux[w];g!==0&&g<b||(this.albedo[w]=e.albedo[p],this.albedo[w+1]=e.albedo[p+1],this.albedo[w+2]=e.albedo[p+2],this.albedo[w+3]=e.albedo[p+3],this.aux[w]=b,this.aux[w+1]=e.aux[p+1],this.aux[w+2]=o?256-e.aux[p+2]:e.aux[p+2],this.aux[w+3]=e.aux[p+3],l&&(l[w>>1]=i?i[p>>1]:0,l[(w>>1)+1]=i?i[(p>>1)+1]:0))}}return this}toLayer(e,n,r=[1,1],a=0,o=0){let s={name:e,z:n,parallax:r,x:a,y:o,width:this.w,height:this.h,albedo:this.albedo,aux:this.aux};return this.mat&&(s.mat=this.mat),s}}});function vu(t,e,n,r,a,o,s,i,l,c){if(r=Math.max(0,r|0),a=Math.max(0,a|0),o=Math.min(e,o|0),s=Math.min(n,s|0),o<=r||s<=a)return 0;let u=qa-24,f=qa+24,m=0;for(let p=a;p<s;p++)for(let M=r,b=(p*e+r)*2+1;M<o;M++,b+=2)t[b]<128&&(t[b]=0);for(let p=0;p<2;p++){let M=p===0,b=M?a:r,w=M?s:o,g=Math.max(0,(M?r:a)-i-1),_=Math.min(M?e:n,(M?o:s)+i+1),h=M?r:a,d=M?o:s,y=M?2:2*e;for(let x=b;x<w;x++){let T=-1,U=0;for(let F=g,G=M?(x*e+g)*2:(g*e+x)*2;F<_;F++,G+=y){let V=t[G+1];if(V<128)continue;let W=t[G],D=V>=u&&V<=f&&W>=l&&W<=c;if(D&&T>=0&&F-T>1&&F-T-1<=i)for(let Z=Math.max(T+1,h),C=G-(F-Z)*y;Z<F&&Z<d;Z++,C+=y){let S=t[C];t[C+1]!==vi&&Math.abs(S-W)<=_u&&Math.abs(S-U)<=_u&&(t[C+1]=vi,m++)}D?(T=F,U=W):T=-1}}}return m}function Tu(t){let e=Math.min(1,Math.max(0,t))*10,n=Math.min(9,Math.floor(e));return yl[n]+(yl[n+1]-yl[n])*(e-n)}function gl(t,e,n){let r=Ve(n.viewWidth||n.width-2,n.viewHeight||n.height-2),a=n.depth||hn,o=J1(a),s=Fs(a),i=ku(r),l=K1(r),c=Math.ceil((a.playMin-.004)*255),u=Math.floor((a.playMax+.02)*255),f=a.bgStart-.02,m=a.bgStart+.01,p=[a.Z.WALL+.015,a.bgStart],M=we(t,{width:n.width,height:n.height,attachments:[{filter:t.NEAREST}]}),b=we(t,{width:n.width,height:n.height,attachments:[{internalFormat:t.RG8,format:t.RG,type:t.UNSIGNED_BYTE,filter:t.NEAREST}]}),w=Ie(t,Ye,em(o,i),"sun.dilate"),g=Ie(t,Ye,tm(o,i),"sun.mapDilate"),_={},h="high",d={internalFormat:t.RG8,format:t.RG,type:t.UNSIGNED_BYTE,filter:t.NEAREST},y=Math.min(e&&e.maxTextureSize||4096,8192),x=null,T=null,U=0,F=0,G=0,V=0,W=!1,D=NaN,Z=NaN,C=16,S=new Int32Array(C*4),nt=0,H=new Int32Array([0,0,-1,-1]),A=nn(t,{width:1,height:1,data:new Uint8Array([0,0]),...d}),k={u_gAlbedo:{tex:null,unit:0},u_gAux:{tex:null,unit:1},u_mapOcc:{tex:A,unit:2},u_mapRect:H,u_toLight:new Float32Array(2)},E={u_map:{tex:null,unit:0},u_toLight:k.u_toLight},N={u_gAux:{tex:null,unit:0},u_occ:{tex:b.tex[0],unit:1},u_map:{tex:A,unit:2},u_mapOcc:{tex:A,unit:3},u_mapRect:H,u_camera:new Float32Array(2),u_toLight:k.u_toLight,u_shadow:new Float32Array(4),u_range:new Float32Array(4),u_strength:1,u_clampZ:a.Z.HERO,u_cookie:new Float32Array(4),u_drift:new Float32Array(4),u_cast:new Float32Array(4),u_soak:new Float32Array(2),u_castFar:new Float32Array(3),u_castTop:192,u_form:new Float32Array(2),u_formRun:bu,u_actor:1e4,u_cloud:new Float32Array(4),u_clsScroll:new Int32Array(qe*2),u_clsPar:new Float32Array(qe*2).fill(1),u_clsZ:new Float32Array(qe).fill(-10),u_clsWorld:0,u_clsSky:-1,u_clsCount:1},tt=new Float32Array(qe).fill(-10),q=new Float32Array(qe*2).fill(1),j=new Int32Array(qe*2),Q=z=>{let I=z in xl?z:"high";return _[I]||(_[I]=Ie(t,Ye,nm(xl[I],I==="low"?1:2,a,i),"sun."+I))};return Q(h),{render(z){let I=z.env||{},P=I.sun||{},X=P.cookie||{},ot=P.cast||am;if(t.disable(t.BLEND),t.disable(t.DEPTH_TEST),t.disable(t.SCISSOR_TEST),t.disable(t.CULL_FACE),t.disable(t.STENCIL_TEST),t.colorMask(!0,!0,!0,!0),P.enabled===!1||!z.gAux)return M.bind(),t.clearColor(1,1,1,1),t.clear(t.COLOR_BUFFER_BIT),t.bindFramebuffer(t.FRAMEBUFFER,null),M.tex[0];let gt=P.dir||im,Tt=+gt[0]||0,St=+gt[1]||0,Ot=Math.hypot(Tt,St);Ot<1e-6?(Tt=0,St=1):(Tt/=Ot,St/=Ot),N.u_toLight[0]=-Tt,N.u_toLight[1]=-St;let kt=z.camera;N.u_camera[0]=kt?Math.floor(kt.x):0,N.u_camera[1]=kt?Math.floor(kt.y):0;let ht=Ze(P.shadowLength,90*r),zt=P.farFade||p;N.u_shadow[0]=ht,N.u_shadow[1]=Ze(P.bias,.012),N.u_shadow[2]=Ze(P.slack,.75),N.u_shadow[3]=Math.max(0,Ze(P.softness,.5)),N.u_range[0]=Ze(P.maxDist,48*r),N.u_range[1]=Ze(P.casterMin,.24),N.u_range[2]=Math.min(Ze(zt[0],p[0]),f),N.u_range[3]=Math.min(Math.max(Ze(zt[1],p[1]),N.u_range[2]+.001),m),N.u_clampZ=Ze(P.casterClamp,a.Z.HERO),N.u_strength=ht>0?Math.min(1,Math.max(0,Ze(P.shadowStrength,1))):0;let ct=ot.enabled!==!1&&!!z.gAlbedo,Lt=ot.soak||rm;N.u_cast[0]=ct?Math.min(Au*i,Math.max(0,Ze(ot.dist,160*r))):0,N.u_cast[1]=Math.min(1,Math.max(0,Ze(ot.floor,.2))),N.u_cast[2]=Math.max(0,Ze(ot.spread,.06)),N.u_cast[3]=Math.min(1,Math.max(0,Ze(X.far,0))),N.u_soak[0]=Math.max(0,Ze(Lt[0],2.5)),N.u_soak[1]=Math.max(N.u_soak[0],Ze(Lt[1],6));let Et=ot.near||om;N.u_castFar[0]=Math.min(1,Math.max(N.u_cast[1],Ze(ot.floorFar,.55))),N.u_castFar[1]=Math.max(0,Ze(Et[0],40*r)),N.u_castFar[2]=Math.max(N.u_castFar[1],Ze(Et[1],88*r)),N.u_castTop=Math.max(0,Math.min(N.u_cast[0],Ze(ot.topDist,N.u_cast[0]))),N.u_form[0]=Math.max(0,Math.min(N.u_cast[0],Ze(ot.casterDist,48*r))),N.u_form[1]=ot.self===!1?1:0,N.u_formRun=Math.max(0,Ze(ot.casterThrow,typeof ot.casterDist=="number"?0:bu)),N.u_actor=Math.max(0,Ze(ot.actorDist,1e4));let B=Math.max(4,Ze(X.scale,140*r)),at=Math.min(.98,Math.max(.02,Ze(X.coverage,.55))),dt=Ze(X.fps,12),Rt=+z.time||0,L=dt>0?Math.floor(Rt*dt)/dt:Rt,et=X.wind||sm,ft=Math.hypot(et[0],et[1])||1,rt=ar(I,Ze(X.speed,0))*L/B;N.u_cookie[0]=1/B,N.u_cookie[1]=Math.min(1,Math.max(0,Ze(X.contrast,0))),N.u_cookie[2]=.5+(.5-at)*.55,N.u_cookie[3]=.004+.03*Math.max(0,Ze(X.softness,.5)),N.u_drift[0]=-(et[0]/ft)*rt,N.u_drift[1]=-(et[1]/ft)*rt,N.u_drift[2]=et[1]/ft*rt*.6+11.3,N.u_drift[3]=-(et[0]/ft)*rt*.45+4.7;let it=X.kind==="cloud";if(N.u_cloud[0]=it?1:0,it){let Ut=ar(I,Ze(X.speed,0))*Rt;N.u_cookie[2]=Tu(at),N.u_cloud[1]=Math.min(8,Math.max(.25,Ze(X.aspect,1.5))),N.u_cloud[2]=Math.min(8,Math.max(.25,Ze(X.farAspect,3))),N.u_cloud[3]=.03*Math.max(0,Ze(X.softness,.5)),N.u_drift[0]=et[0]/ft*Ut,N.u_drift[1]=et[1]/ft*Ut;let J=z.cls;J?(N.u_clsScroll=J.scroll,N.u_clsPar=J.par,N.u_clsZ=J.z,N.u_clsWorld=J.world,N.u_clsSky=J.sky,N.u_clsCount=J.count):(j[0]=N.u_camera[0]-1,j[1]=N.u_camera[1]-1,N.u_clsScroll=j,N.u_clsPar=q,N.u_clsZ=tt,N.u_clsWorld=0,N.u_clsSky=-1,N.u_clsCount=1)}let xt=!!x&&!!T;if(xt&&T&&(W||D!==N.u_toLight[0]||Z!==N.u_toLight[1]))W=!1,nt=0,D=N.u_toLight[0],Z=N.u_toLight[1],E.u_map.tex=x,T.bind(),g.use(),g.set(E),Be(t);else if(xt&&T&&nt>0){E.u_map.tex=x,T.bind(),g.use(),g.set(E),t.enable(t.SCISSOR_TEST);for(let Ut=0;Ut<nt;Ut++){let J=Math.max(0,S[Ut*4]-i),Nt=Math.max(0,S[Ut*4+1]-i),ut=Math.min(U,S[Ut*4]+S[Ut*4+2]+i),K=Math.min(F,S[Ut*4+1]+S[Ut*4+3]+i);ut<=J||K<=Nt||(t.scissor(J,Nt,ut-J,K-Nt),Be(t))}t.disable(t.SCISSOR_TEST),nt=0}H[0]=N.u_camera[0]-1-G,H[1]=N.u_camera[1]-1-V,H[2]=xt?U-1:-1,H[3]=xt?F-1:-1;let yt=xt&&T?T.tex[0]:A;N.u_cast[0]>.5&&(k.u_gAlbedo.tex=z.gAlbedo,k.u_gAux.tex=z.gAux,k.u_mapOcc.tex=yt,b.bind(),w.use(),w.set(k),Be(t)),N.u_gAux.tex=z.gAux,N.u_map.tex=xt?x:A,N.u_mapOcc.tex=yt,M.bind();let Ct=Q(z.quality||h);return Ct.use(),Ct.set(N),Be(t),t.activeTexture(t.TEXTURE3),t.bindTexture(t.TEXTURE_2D,null),t.activeTexture(t.TEXTURE2),t.bindTexture(t.TEXTURE_2D,null),t.activeTexture(t.TEXTURE1),t.bindTexture(t.TEXTURE_2D,null),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,null),t.bindFramebuffer(t.FRAMEBUFFER,null),M.tex[0]},setCasterMap(z,I=0,P=0,X=0,ot=0){return!z||!(I>0&&P>0)||I>y||P>y||z.length<I*P*2?(x&&t.deleteTexture(x),T&&T.dispose(),x=null,T=null,U=F=0,!1):(vu(z,I,P,0,0,I,P,l,c,u),t.pixelStorei(t.UNPACK_ALIGNMENT,1),!x||!T||I!==U||P!==F?(x&&t.deleteTexture(x),T&&T.dispose(),x=nn(t,{width:I,height:P,data:z,...d}),T=we(t,{width:I,height:P,attachments:[d]}),U=I,F=P):(t.bindTexture(t.TEXTURE_2D,x),t.texSubImage2D(t.TEXTURE_2D,0,0,0,I,P,t.RG,t.UNSIGNED_BYTE,z)),t.pixelStorei(t.UNPACK_ALIGNMENT,4),t.bindTexture(t.TEXTURE_2D,null),t.bindFramebuffer(t.FRAMEBUFFER,null),G=X|0,V=ot|0,W=!0,!0)},updateCasterMap(z,I,P,X,ot,gt){if(!x||!T||I!==U||!z||z.length<U*F*2)return!1;if(Math.min(U,(P|0)+(ot|0))<=Math.max(0,P|0)||Math.min(F,(X|0)+(gt|0))<=Math.max(0,X|0))return!0;let Tt=Math.max(0,(P|0)-l),St=Math.max(0,(X|0)-l),Ot=Math.min(U,(P|0)+(ot|0)+l),kt=Math.min(F,(X|0)+(gt|0)+l);return vu(z,U,F,Tt,St,Ot,kt,l,c,u),t.bindTexture(t.TEXTURE_2D,x),t.pixelStorei(t.UNPACK_ALIGNMENT,1),t.pixelStorei(t.UNPACK_ROW_LENGTH,U),t.pixelStorei(t.UNPACK_SKIP_PIXELS,Tt),t.pixelStorei(t.UNPACK_SKIP_ROWS,St),t.texSubImage2D(t.TEXTURE_2D,0,Tt,St,Ot-Tt,kt-St,t.RG,t.UNSIGNED_BYTE,z),t.pixelStorei(t.UNPACK_ROW_LENGTH,0),t.pixelStorei(t.UNPACK_SKIP_PIXELS,0),t.pixelStorei(t.UNPACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_ALIGNMENT,4),t.bindTexture(t.TEXTURE_2D,null),nt>=C?W=!0:(S[nt*4]=Tt,S[nt*4+1]=St,S[nt*4+2]=Ot-Tt,S[nt*4+3]=kt-St,nt++),!0},objZByte:s,get hasCasterMap(){return!!x},setQuality(z){h=z in xl?z:"high",Q(h)},get occluderTexture(){return b.tex[0]},dispose(){M.dispose(),b.dispose(),x&&t.deleteTexture(x),T&&T.dispose(),t.deleteTexture(A),t.deleteProgram(w.program),t.deleteProgram(g.program);for(let z in _)t.deleteProgram(_[z].program)}}}var xl,ku,Au,_i,bu,Fs,V1,pa,Y1,wl,vi,_u,K1,Z1,yl,Ml,Q1,J1,tm,em,nm,am,rm,om,im,sm,Ze,bl=Qe(()=>{Qn();cn();Dr();fe();$a();Ua();Qr();xl={high:16,med:12,low:8},ku=t=>Math.min(16,Math.max(4,Math.round(8*t))),Au=24,_i=16,bu=1,Fs=t=>Math.round(t.Z.SURFACE*255)+1,V1=Fs(hn),pa=t=>Number.isInteger(t)?t.toFixed(1):String(t),Y1=(qa-24)/255,wl=(qa+24)/255,vi=64,_u=8,K1=t=>Math.min(48,Math.max(6,Math.round(24*t)));Z1=(qa+pl)/2/255,yl=[.95,.688,.627,.579,.537,.497,.458,.416,.369,.308,.06];Ml=t=>`(${t} > ${pa((vi-24)/255)} && ${t} < ${pa((vi+24)/255)})`,Q1=`
float parallaxOf(float z) { return PARALLAX_OF(z); }`,J1=t=>`z >= ${pa(t.playMin-.004)} && z <= ${pa(t.playMax+.02)}`,tm=(t,e)=>`#version 300 es
precision highp float; precision highp int; precision highp sampler2D;
uniform sampler2D u_map;     // world px: r = z byte, g = occluder opacity (${vi} / 255: a slot)
uniform vec2 u_toLight;
out vec4 o_color;
// x = what casts at q (a solid's opacity; a slot as a form caster), y = what is there (a solid's opacity, the slot mark, 0)
vec2 castAt(ivec2 q) {
  vec2 t = texelFetch(u_map, q, 0).rg;
  float z = t.r;
  if (t.g >= 0.5) { float a = (${t}) ? t.g : 0.0; return vec2(a, a); }
  return ${Ml("t.g")} ? vec2(${pa(qa/255)}, t.g) : vec2(0.0);
}
void main() {
  ivec2 ip = ivec2(gl_FragCoord.xy), hi = textureSize(u_map, 0) - 1;
  vec2 own = castAt(ip);
  float m = own.x;
  for (int j = 1; j < ${e}; j++) {
    if (m > ${pa(wl)}) break;
    m = max(m, castAt(clamp(ip + ivec2(floor(u_toLight * float(j) + 0.5)), ivec2(0), hi)).x);
  }
  o_color = vec4(m, own.y, 0.0, 1.0);
}`,em=(t,e)=>`#version 300 es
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
    if (m > ${pa(wl)}) break;
    m = max(m, solidAt(ip + ivec2(floor(u_toLight * float(j) + 0.5)), hi));
  }
  o_color = vec4(m, own, 0.0, 1.0);
}`,nm=(t,e,n,r)=>`#version 300 es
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

${Q1}
${pr}
uniform ivec2 u_clsScroll[MAX_CLS];   // per scroll class: layer px = buffer px + scroll
uniform vec2  u_clsPar[MAX_CLS];      // per scroll class: parallax
// a solid of the masks that keeps its own light (the OCC_CAST band of occluder opacity, or every solid)
bool isForm(float v) { return v > 0.5 && (u_form.y > 0.5 || (v > ${pa(Y1)} && v < ${pa(wl)})); }
// the BODY of a form caster: its solid px, and the marks painted on it (the mask's slots: no solids, yet part of it)
bool isBody(float v) { return isForm(v) || ${Ml("v")}; }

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
  for (int j = 0; j < ${r}; j++) { float v = occAt(q + ivec2(floor(u_toLight * float(j) + 0.5)), hi).y; if (v > 0.5 || ${Ml("v")}) return float(j); }
  return float(${r-1});
}

// Does the FORM CASTER a march sample saw at q (dilated: its face is aheadTo px on) shade a receiver t px from q?
// Only within u_form.x px of its face, and (unless it is a cover) only as far as its own body runs along the light \xD7
// u_formRun: the body must go on for (distance / u_formRun) px behind that face, or, where the face is the body's
// foot, straight above it. Looked at px by px up to ${_i} px, in ${_i} even
// steps past that (a slot narrower than a step does not end a long body).
bool formHit(ivec2 q, ivec2 hi, float t) {
  float a = aheadTo(q, hi), d = t + a;
  if (d > u_form.x) return false;
  if (u_formRun <= 0.0 || u_form.y > 0.5) return true;
  if (occAt(q + ivec2(floor(u_toLight * a + 0.5)), hi).y > ${pa(Z1)}) return true;   // a cover: the plain sweep
  float need = d / u_formRun;
  if (need <= 1.0) return true;
  float st = max(1.0, ceil(need / ${pa(_i)}));
  bool along = true;
  for (int j = 1; j <= ${_i}; j++) {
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
  for (int j = 1; j <= ${_i}; j++) {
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
  for (int i = 0; i < ${Au}; i++) {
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
    solid = texelFetch(u_mapOcc, rq, 0).g > 0.5 && (abs(rz - z) < 0.003 || abs(rz * 255.0 - ${pa(Fs(n))}) < 0.5);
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
}`;am=Object.freeze({}),rm=[2.5,6],om=[40,88],im=[.35,.94],sm=[1,.25],Ze=(t,e)=>typeof t=="number"&&Number.isFinite(t)?t:e});function Su(t){return`#version 300 es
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
`}var Eu,zu,Lu,Fu,Ru,Iu,Ou,Nu,Du,Cu,_l,Pu,Uu,Bu,Fo,ju,Xu,qu=Qe(()=>{Eu=`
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
`,zu=`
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
`,Lu=`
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
`,Fu=`
uniform sampler2D u_surf;
uniform sampler2D u_vol;
out uvec4 o_seed;
void main() {
  ivec2 p = ivec2(gl_FragCoord.xy);
  bool solid = texelFetch(u_surf, p, 0).a >= 0.5;
  bool emit = abs(texelFetch(u_vol, p, 0).a) > ALPHA_MIN;
  o_seed = uvec4(solid ? 0x80u : 0u, 0u, emit ? 64u : 0u, 64u);
}
`,Ru=`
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
`,Iu=`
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
`,Ou=`
uniform sampler2D u_c0;       // half-res fluence, LINEAR
#ifdef DIR
uniform sampler2D u_c0dir;    // half-res direction, LINEAR
layout(location = 1) out vec4 o_dir;
#endif
uniform vec2 u_par;
uniform vec2 u_c0Inv;         // 1 / half-res size
${Eu}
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
`,Nu=`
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
`,Du=`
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
`,Cu=`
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
`,_l=`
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
`,Pu=`
${_l}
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
`,Uu=`
${_l}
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
`,Bu=`
${_l}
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
${Eu}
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
`,Fo=32,ju=`
uniform sampler2D u_fieldL;   // half-res field (g = distance to solid in cells / DMAX)
uniform vec2 u_par;
uniform vec2 u_invLow;
uniform int u_n;
uniform vec4 u_lpos[${Fo}];     // x, y (buffer px), radius, intensity \xB7 lightGain
uniform vec3 u_lcol[${Fo}];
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
`,Xu=`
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
`});function Is(t,e,n,r={}){let a=Math.max(16,n.width|0),o=Math.max(16,n.height|0),s=!!e.floatTargets,i={...Ca(t,e),filter:t.LINEAR},l={internalFormat:t.RGBA8UI,format:t.RGBA_INTEGER,type:t.UNSIGNED_BYTE},c=Su(s),u=s?`#define DIR
`:"",f=r.cellPx===2?2:1,m=f===2?`#define COV
`:"",p=0,M=a,b=o,w=1,g={};function _(Y,At,Pt="",Ht="scene"){let Yt=g[Y];if(Yt)return Yt;Yt=Ie(t,Ye,c+Pt+At,"gi."+Y),Yt.use();for(let he in an)Yt.loc[he]!=null&&t.uniform1i(Yt.loc[he],an[he]);return Yt.sizeInt=/uniform ivec2 u_size/.test(At),Yt.space=Ht,Yt.sizeEpoch=0,g[Y]=Yt,Yt}function h(Y){if(Y.use(),Y.sizeEpoch===w)return;Y.sizeEpoch=w;let At=Y.space==="buf"?a:M,Pt=Y.space==="buf"?o:b;Y.loc.u_size!=null&&(Y.sizeInt?t.uniform2i(Y.loc.u_size,At,Pt):t.uniform2f(Y.loc.u_size,At,Pt)),Y.loc.u_invSize!=null&&t.uniform2f(Y.loc.u_invSize,1/At,1/Pt)}function d(Y,At){t.activeTexture(t.TEXTURE0+Y),t.bindTexture(t.TEXTURE_2D,At)}let y={internalFormat:t.RG16F,format:t.RG,type:t.HALF_FLOAT,filter:t.LINEAR},x=we(t,{width:a,height:o,attachments:s?[i,y]:[i]}),T=nn(t,{width:1,height:1,data:new Uint8Array([128,128,128,255])}),U=Math.ceil(a/2)+1,F=Math.ceil(o/2)+1,G=null,V=null,W=null,D=_("prep",zu,m),Z=_("seed",Fu),C=_("jfa",Du),S=_("dist",Cu);function nt(){return G||(G={prep:we(t,{width:M,height:b,attachments:[i,i]}),vol2:null,jfa:[we(t,{width:M,height:b,attachments:[l]}),we(t,{width:M,height:b,attachments:[l]})],field:we(t,{width:M,height:b,attachments:[{filter:t.LINEAR}]})},J++,yt="",Vt.live.includes("shared")||Vt.live.push("shared"),G)}function H(){G&&(G.prep.dispose(),G.vol2&&G.vol2.dispose(),G.jfa[0].dispose(),G.jfa[1].dispose(),G.field.dispose(),G=null,yt="")}let A={},k={},E={};function N(Y){return E[Y]||(E[Y]=k[Y]||{...vl[Y],...r.tiers&&r.tiers[Y]})}function tt(Y){return A[Y]||q(Y)}function q(Y){let At=N(Y),Pt=te=>At.sp&&At.sp[te]>0?At.sp[te]|0:At.s0*(1<<te),Ht=At.altFrom!=null?Math.max(1,At.altFrom|0):99,Yt=String(At.fix),he=Yt==="bilinear"?0:/^bilinear:\d+$/.test(Yt)?+Yt.slice(9):99,ue=/^bilinear<\d+$/.test(Yt)?+Yt.slice(9):0,xe=te=>te>=he||te<ue,Gt=te=>At.L0*(Math.pow(4,te+1)-1)/3,Ge=te=>At.overlap*Pt(te+1),ce=[];for(let te=0;te<At.n;te++){let It=Pt(te),be=1<<te,Qt=te===At.n-1,on=It===1?a:Math.ceil(a/It)+1,Sn=It===1?o:Math.ceil(o/It)+1,jn=te<=1&&s,Hn=te===0&&s&&At.n>1,yn=xe(te)&&!Qt,_n=te>0&&xe(te-1),fn="casc"+(Qt?"T":"")+(jn?"D":"")+(Hn?"U":"")+(yn?"B":"");ce.push({c:te,s:It,T:be,nx:on,ny:Sn,top:Qt,tw:on*be,th:Sn*be,shift:It===1?0:-.5,maxReloc:It===1?0:.75*It,t0:te===0?0:Gt(te-1),tB:Gt(te),t1:Qt?1e9:Gt(te)+Ge(te),bfix:yn,winA:te===0||_n?[-1e6,1]:[Gt(te-1),1/Ge(te-1)],winB:Qt||yn?[1e9,1]:[Gt(te),1/Ge(te)],angStep:Math.PI*2/Math.pow(4,te+1),rays:Math.pow(4,te+1),minStep:At.minStep[Math.min(te,At.minStep.length-1)],maxSteps:At.maxSteps[Math.min(te,At.maxSteps.length-1)],prog:_(fn+(te===0?"0":""),Uu,(Qt?`#define TOP
`:"")+(te===0?`#define C0
`:"")+(jn?`#define DIR
`:"")+(Hn?`#define UDIR
`:"")+(yn?`#define BFIX
`:"")),pad:te===0?ia/It:0,target:we(t,{width:on*be+(te===0?ia/It:0),height:Sn*be+(te===0?ia/It:0),attachments:jn?[i,te===0?i:y]:[i]}),link:Qt?null:we(t,{width:on,height:Sn,attachments:[{}]}),lx:0,ly:0,valid:!1,linkEpoch:0,per:Math.max(1,(At.per&&At.per[te])|0||(te>=Ht?2:1)),ph:At.ph&&At.ph[te]!=null?At.ph[te]|0:te&1,perM:At.perMove?Math.max(1,At.perMove[te]|0):0,phM:At.phMove&&At.phMove[te]!=null?At.phMove[te]|0:te&1,U:null})}for(let te=0;te<At.n;te++){let It=ce[te],be=te+1<At.n?ce[te+1]:null;It.U=new Float32Array([It.t0,It.t1,It.winA[0],It.winA[1],It.winB[0],It.winB[1],It.angStep,It.minStep,.5+.25*It.minStep,It.tB,be?1/be.tw:0,be?1/be.th:0,It.maxReloc,It.s])}for(let te of ce[0].target.tex)t.bindTexture(t.TEXTURE_2D,te),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR_MIPMAP_LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAX_LEVEL,Math.round(Math.log2(ia/ce[0].s))),t.generateMipmap(t.TEXTURE_2D);let pn=ce[0].s!==1,Ue={name:Y,def:At,casc:ce,altFrom:Ht,moveAt:At.perMove?Math.max(0,+At.moveAt||0):0,jfa:At.reach===31?um:$u,reach:At.reach===31?31.75:63.75,visTest:At.visTest!=null?!!At.visTest:!0,pLink:_("link",Pu),pWide:At.wide?_("volwide",Lu):null,pFinal:_("final"+(pn?"H":""),Bu,u+(pn?`#define HALF
`:"")),lastUsed:ft};return A[Y]=Ue,Vt.live.includes(Y)||Vt.live.push(Y),Ue}function j(Y){let At=A[Y];if(At){for(let Pt of At.casc)Pt.target.dispose(),Pt.link&&Pt.link.dispose();delete A[Y],yt===Y&&(yt="")}}let Q=null,z=0;function I(){if(Q)return Q;let Y=we(t,{width:U,height:F,attachments:[{...Ca(t,e),filter:t.NEAREST},{}]}),At=Is(t,e,{width:U,height:F},{cellPx:2,quality:"high",tiers:{high:N("med").sub||{}}});return _("halfDown",Iu,"","buf"),_("halfUp",Ou,u,"buf"),Q={down:Y,pass:At,ctx:{gl:t,caps:e,scene:null,gAlbedo:null,env:null,time:0,camera:{x:0,y:0},quality:"high",timer:null,lights:null,fieldStatic:!1,sceneStatic:!1,sceneEmpty:!1,giFull:!1,skyScale:1,guard:0,sceneWide:null,gAlbedoWide:null}},Vt.live.includes("half")||Vt.live.push("half"),Q}function P(){Q&&(Q.down.dispose(),Q.pass.dispose(),Q=null)}let X=Y=>Y==="med"&&N("med").half===!0;function ot(Y,At,Pt,Ht,Yt,he){let ue=I();z=ft;let xe=xa(Ht,2),Gt=xa(Yt,2),Ge=g.halfDown;ue.down.bind(),h(Ge),d(an.u_scene,At),d(an.u_albedo,Y.gAlbedo||T),t.uniform2i(Ge.loc.u_par,xe,Gt),t.uniform1f(Ge.loc.u_sceneScale,Pt.sceneScale!=null?+Pt.sceneScale:1),t.uniform1f(Ge.loc.u_emitMin,Pt.emitMin!=null?+Pt.emitMin:.02),t.uniform1f(Ge.loc.u_opq,1/Math.max(.001,Pt.opaqueAt!=null?+Pt.opaqueAt:.5)),Be(t);let ce=ue.ctx;ce.scene=ue.down.tex[0],ce.gAlbedo=ue.down.tex[1],ce.env=Y.env,ce.time=Y.time,ce.camera.x=Math.floor(Ht/2)+1,ce.camera.y=Math.floor(Yt/2)+1,ce.fieldStatic=Y.fieldStatic===!0,ce.sceneStatic=Y.sceneStatic===!0,ce.giFull=Y.giFull===!0,ce.skyScale=typeof Y.skyScale=="number"?Y.skyScale:1;let pn=!he&&gt(Y);ce.skyOff=!!pn;let Ue,te;if(he){let Qt=ue.pass.bakeSky(ce);Ue=Qt?Qt.tex:null,te=Qt?Qt.dir:null}else Ue=ue.pass.render(ce),te=ue.pass.directionTex;let It=g.halfUp;if(t.disable(t.BLEND),(he?W:x).bind(),h(It),d(an.u_c0,Ue),s&&d(an.u_c0dir,te),t.uniform2f(It.loc.u_par,xe,Gt),t.uniform2f(It.loc.u_c0Inv,1/U,1/F),St(It,pn,Y,Pt,Ht,Yt),Be(t),he)return;let be=ue.pass.debug.stats;Vt.traced=be.traced,Vt.fieldSkipped=be.fieldSkipped,Vt.jumped=be.jumped,yt=""}function gt(Y){let At=Y.skyMap;return s&&At&&At.tex&&At.w>0&&At.h>0?At:null}let Tt=new Float32Array(4);function St(Y,At,Pt,Ht,Yt,he){if(Y.loc.u_skyCol==null)return;let ue=Ht.sky,xe=typeof Pt.skyScale=="number"?Pt.skyScale:1;Tt[0]=At&&ue?(+ue[0]||0)*xe:0,Tt[1]=At&&ue?(+ue[1]||0)*xe:0,Tt[2]=At&&ue?(+ue[2]||0)*xe:0,Tt[3]=At?1:0,t.uniform4fv(Y.loc.u_skyCol,Tt),d(an.u_skyMap,At?At.tex:T),t.uniform2i(Y.loc.u_skyOff,At?Yt-(At.x|0):0,At?he-(At.y|0):0)}function Ot(){if(V)return V;V={jfa:[we(t,{width:U,height:F,attachments:[l]}),we(t,{width:U,height:F,attachments:[l]})],field:we(t,{width:U,height:F,attachments:[{filter:t.LINEAR}]}),light:we(t,{width:U+ia/2,height:F+ia/2,attachments:s?[i,i]:[i]}),emit:we(t,{width:U+ia/2,height:F+ia/2,attachments:[i]})};for(let Y of[...V.light.tex,V.emit.tex[0]])t.bindTexture(t.TEXTURE_2D,Y),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR_MIPMAP_LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAX_LEVEL,Math.round(Math.log2(ia/2))),t.generateMipmap(t.TEXTURE_2D);return _("lowSeed",Ru,"","buf"),_("lowEmit",Nu,"","buf"),_("lowLight",ju,u,"buf"),_("lowFinal",Xu,u,"buf"),Vt.live.includes("low")||Vt.live.push("low"),V}function kt(){V&&(V.jfa[0].dispose(),V.jfa[1].dispose(),V.field.dispose(),V.light.dispose(),V.emit.dispose(),V=null)}let ht=r.quality==="med"||r.quality==="low"?r.quality:"high",zt=0,ct=0,Lt=0,Et=!1,B=new Float64Array(3),at=0,dt=1,Rt=2;B[at]=NaN,B[dt]=NaN;let L=0,et=!1,ft=0,rt=!1,it=0,xt=0,yt="",Ct=0,Ut=0,J=0,Nt=0,ut="",K=0,ee=0,ie=!1,oe=new Float32Array(2),ne=new Float32Array(4),Kt=new Float32Array(8),le=12,de=13,qt=new Float32Array(Fo*4),bt=new Float32Array(Fo*3),jt=new Float32Array(3),$t=new Uint8Array(16),Vt={fieldSkipped:!1,lights:0,jumped:!1,skipped:"none",traced:0,live:[],moving:!1,skyMap:!1},Bt={prep:!1,field:!1,link:!1,casc:!1,final:!1,mask:0};function ae(Y){let At=Y.sky;B[Rt]=(Y.bounce!=null?+Y.bounce:1)*1.37+(Y.sceneScale!=null?+Y.sceneScale:1)*2.11+(Y.emitMin!=null?+Y.emitMin:.02)*31.7+(Y.opaqueAt!=null?+Y.opaqueAt:.5)*5.3+(Y.skyBelow!=null?+Y.skyBelow:1)*7.9+(Y.absorption!=null?+Y.absorption:.008)*113.1+(Y.solidDepth!=null?+Y.solidDepth:4)*.61+(Y.emitterOpacity!=null?+Y.emitterOpacity:.1)*17.3+(Y.bgOpacity!=null?+Y.bgOpacity:0)*23.9+(Y.lightGain!=null?+Y.lightGain:.35)*3.3+(Y.edgeFade!=null?+Y.edgeFade*.0731:0)+(Y.lowPool!=null?+Y.lowPool*.0519:0)+(Y.lowShadows===!1?.77:0)+(Y.cadence!=null?+Y.cadence:2)*.013+(Y.cadenceFrom!=null?+Y.cadenceFrom:0)*.0171+(At?(+At[0]||0)*41.3+(+At[1]||0)*57.1+(+At[2]||0)*71.9:0)}function Fe(){Vt.live.length=0;for(let Y in A)Vt.live.push(Y);Q&&Vt.live.push("half"),V&&Vt.live.push("low"),G&&Vt.live.push("shared")}function ve(){for(let Y in A)(Y!==ht||X(ht))&&ft-A[Y].lastUsed>Rs&&j(Y);V&&ht!=="low"&&ft-K>Rs&&kt(),Q&&!X(ht)&&ft-z>Rs&&P(),G&&(ht==="low"||X(ht))&&ft-ee>Rs&&H(),Fe()}function Se(Y){Y!==p&&(p=Y,M=a+2*Y,b=o+2*Y,w++,H(),Tn())}function Tn(){rt=!1,Nt=0,B[dt]=NaN,yt="",ct=0,Lt=0,B[at]=NaN,L=0;for(let Y in A)for(let At of A[Y].casc)At.valid=!1;Q&&Q.pass.resetHistory()}function Oe(Y,At,Pt,Ht){C.use(),t.uniform2i(C.loc.u_fsize,At,Pt);let Yt=0;for(let he=0;he<Ht.length;he++)Y[1-Yt].bind(),d(an.u_seeds,Y[Yt].tex[0]),t.uniform1i(C.loc.u_step,Ht[he]),Be(t),Yt=1-Yt;return Y[Yt].tex[0]}function Ne(Y,At,Pt,Ht){t.uniform2i(Y.loc.u_N,At.nx,At.ny),t.uniform1fv(Y.loc.u_s,At.U,de,1),oe[0]=At.shift-xa(Pt,At.s)+p,oe[1]=At.shift-xa(Ht,At.s)+p,t.uniform2fv(Y.loc.u_poff,oe),t.uniform1fv(Y.loc.u_maxReloc,At.U,le,1)}function tn(Y,At,Pt,Ht){t.uniform1fv(Y.loc.u_sU,At.U,de,1),oe[0]=At.shift-xa(Pt,At.s)+p,oe[1]=At.shift-xa(Ht,At.s)+p,t.uniform2fv(Y.loc.u_poffU,oe),t.uniform1fv(Y.loc.u_maxRelocU,At.U,le,1)}function De(Y,At,Pt,Ht,Yt,he,ue,xe,Gt,Ge){let ce=Ht.casc,pn=ce.length,Ue=nt();Ht.pWide&&!Ue.vol2&&(Ue.vol2=we(t,{width:M,height:b,attachments:[i]}));let te=rt&&!Ge?Math.max(0,Pt.bounce!=null?+Pt.bounce:1):0,It=Ge?null:gt(Y),be=!Ge&&(!!It||Y.skyOff===!0);if(Vt.skyMap=!!It,Ht.lastUsed=ft,ee=ft,Yt&&Yt.begin("gi.prep"),!Bt.prep){Ue.prep.bind(),h(D),d(an.u_scene,At);let Xe=p>0&&Y.gAlbedoWide?Y.gAlbedoWide:null;d(an.u_albedo,Xe||Y.gAlbedo||T),d(an.u_prev,x.tex[0]),t.uniform2i(D.loc.u_prevShift,he-it-p,ue-xt-p),t.uniform2i(D.loc.u_prevSize,a,o),t.uniform2i(D.loc.u_albOff,Xe?0:-p,Xe?0:-p);let _e=Ht.def.legacy?0:Math.min(p,Pt.edgeFade!=null?Math.max(0,+Pt.edgeFade):xm);Kt[0]=te,Kt[1]=Pt.sceneScale!=null?+Pt.sceneScale:1,Kt[2]=Pt.emitMin!=null?+Pt.emitMin:.02,Kt[3]=1/Math.max(.001,Pt.opaqueAt!=null?+Pt.opaqueAt:.5),Kt[4]=_e>0?1/_e:0,t.uniform1fv(D.loc.u_bounce,Kt,0,1),t.uniform1fv(D.loc.u_sceneScale,Kt,1,1),t.uniform1fv(D.loc.u_emitMin,Kt,2,1),t.uniform1fv(D.loc.u_opq,Kt,3,1),t.uniform1fv(D.loc.u_edgeFade,Kt,4,1),Be(t)}let Qt=Ue.prep.tex[1];d(an.u_surf,Ue.prep.tex[0]),d(an.u_vol,Qt),Ht.pWide&&(Bt.prep||(Ue.vol2.bind(),h(Ht.pWide),Be(t)),Qt=Ue.vol2.tex[0],d(an.u_vol,Qt)),Yt&&Yt.end();let on=!Ge&&(Gt||Y.fieldStatic===!0)&&yt===Ht.name&&Ct===he&&Ut===ue;if(Vt.fieldSkipped=on,!on&&!Bt.field){Yt&&Yt.begin("gi.field"),Ue.jfa[0].bind(),Z.use(),Be(t);let Xe=Oe(Ue.jfa,M,b,Ht.jfa);Ue.field.bind(),S.use(),d(an.u_seeds,Xe),Kt[5]=Ht.reach,t.uniform1fv(S.loc.u_reach,Kt,5,1),Be(t),Yt&&Yt.end(),yt=Ht.name,Ct=he,Ut=ue,J++}d(an.u_field,Ue.field.tex[0]);let Sn=Pt.cadence!=null?Pt.cadence|0:2,jn=Pt.cadenceFrom!=null?Math.max(1,Pt.cadenceFrom|0):-1,Hn=Ht.def.legacy?zt:ct+Lt,yn=!Ge&&(et||L>0)&&Ht.moveAt>0;Vt.moving=yn;let _n=0;for(let Xe=0;Xe<pn;Xe++){let _e=ce[Xe],Ee=jn>=0?Xe>=jn?2:1:yn&&_e.perM>0?_e.perM:_e.per,v=yn&&_e.perM>0?_e.phM:_e.ph;$t[Xe]=Ge||xe||Sn<2||!_e.valid||Ee<2||(Hn+v)%Ee===0?1:0,$t[Xe]&&!(Bt.casc||Bt.mask&1<<Xe)&&(_n|=1<<Xe)}if(Ge||(Vt.traced=_n),!Bt.link){Yt&&Yt.begin("gi.link");let Xe=Ht.pLink,_e=!1;for(let Ee=0;Ee<pn-1;Ee++){let v=ce[Ee],R=ce[Ee+1];!$t[Ee]||v.linkEpoch===J||(_e||(h(Xe),_e=!0),v.link.bind(),t.uniform1f(Xe.loc.u_visTest,Ht.visTest||!v.bfix?1:0),Ne(Xe,v,he,ue),t.uniform2i(Xe.loc.u_NUi,R.nx,R.ny),tn(Xe,R,he,ue),Be(t),v.linkEpoch=J)}Yt&&Yt.end()}Yt&&Yt.begin("gi.casc");let fn=Pt.sky,aa=typeof Y.skyScale=="number"?Y.skyScale:1;jt[0]=fn?(+fn[0]||0)*aa:0,jt[1]=fn?(+fn[1]||0)*aa:0,jt[2]=fn?(+fn[2]||0)*aa:0,Ge?(jt[0]=1,jt[1]=1,jt[2]=1):be&&(jt[0]=0,jt[1]=0,jt[2]=0);let Xn=Pt.skyBelow!=null?+Pt.skyBelow:1,Wr=(Pt.absorption!=null?Math.max(0,+Pt.absorption||0):.008)*f,Tr=Pt.emitterOpacity!=null?Math.min(1,Math.max(0,+Pt.emitterOpacity||0)):.1,xo=Pt.bgOpacity!=null?Math.min(1,Math.max(0,+Pt.bgOpacity||0)):0;ne[0]=Xn,ne[1]=Wr,ne[2]=Tr,ne[3]=xo;for(let Xe=pn-1;Xe>=0;Xe--){if(!(_n&1<<Xe))continue;let _e=ce[Xe],Ee=_e.prog;if(_e.target.bind(),h(Ee),Ne(Ee,_e,he,ue),Xe===0){let v=xa(Math.floor(he/_e.s),_e.pad),R=xa(Math.floor(ue/_e.s),_e.pad);t.clearBufferfv(t.COLOR,0,to),s&&t.clearBufferfv(t.COLOR,1,to),t.viewport(v,R,_e.nx,_e.ny),t.uniform2i(Ee.loc.u_fcOff,v,R)}else t.uniform2i(Ee.loc.u_fcOff,0,0);if(t.uniform1i(Ee.loc.u_T,_e.T),t.uniform1fv(Ee.loc.u_t0,_e.U,0,1),t.uniform1fv(Ee.loc.u_t1,_e.U,1,1),t.uniform2fv(Ee.loc.u_winA,_e.U,2,2),t.uniform2fv(Ee.loc.u_winB,_e.U,4,2),t.uniform1fv(Ee.loc.u_angStep,_e.U,6,1),t.uniform1fv(Ee.loc.u_minStep,_e.U,7,1),t.uniform1fv(Ee.loc.u_hit,_e.U,8,1),t.uniform1i(Ee.loc.u_maxSteps,_e.maxSteps),t.uniform3fv(Ee.loc.u_sky,jt),t.uniform1fv(Ee.loc.u_skyBelow,ne,0,1),t.uniform1fv(Ee.loc.u_sigma,ne,1,1),t.uniform2fv(Ee.loc.u_absorb,ne,2,2),!_e.top){let v=ce[Xe+1];d(an.u_upper,v.target.tex[0]),Xe===0&&s&&d(an.u_upperDir,v.target.tex[1]),d(an.u_link,_e.link.tex[0]),t.uniform2f(Ee.loc.u_NU,v.nx,v.ny),t.uniform1i(Ee.loc.u_TU,v.T),t.uniform2fv(Ee.loc.u_invTexU,_e.U,10,2),tn(Ee,v,he,ue),t.uniform1fv(Ee.loc.u_tB,_e.U,9,1),t.uniform2f(Ee.loc.u_upShift,v.valid?Math.floor(he/v.s)-v.lx:0,v.valid?Math.floor(ue/v.s)-v.ly:0)}Be(t),_e.lx=Math.floor(he/_e.s),_e.ly=Math.floor(ue/_e.s),_e.valid=!0}Yt&&Yt.end(),Yt&&Yt.begin("gi.final");let Yn=ce[0],ua=Ht.pFinal;if((Ge?W:x).bind(),h(ua),d(an.u_c0,Yn.target.tex[0]),Bt.final||t.generateMipmap(t.TEXTURE_2D),s&&(d(an.u_c0dir,Yn.target.tex[1]),Bt.final||t.generateMipmap(t.TEXTURE_2D)),Ne(ua,Yn,he,ue),t.uniform2i(ua.loc.u_c0Off,xa(Math.floor(he/Yn.s),Yn.pad),xa(Math.floor(ue/Yn.s),Yn.pad)),oe[0]=1/(Yn.nx+Yn.pad),oe[1]=1/(Yn.ny+Yn.pad),t.uniform2fv(ua.loc.u_c0Inv,oe),t.uniform2f(ua.loc.u_guard,p,p),Kt[6]=Math.max(.05,(Pt.solidDepth!=null?+Pt.solidDepth:4)/f),t.uniform1fv(ua.loc.u_solidDepth,Kt,6,1),St(ua,It,Y,Pt,he,ue),Bt.final||Be(t),Yt&&Yt.end(),Ge){for(let Xe=0;Xe<pn;Xe++)ce[Xe].valid=!1;yt=""}}function Xt(Y,At,Pt,Ht,Yt,he){let ue=Ot();K=ft;let xe=xa(Yt,2),Gt=xa(he,2);Ht&&Ht.begin("gi.field");let Ge=g.lowSeed;ue.jfa[0].bind(),h(Ge),d(an.u_scene,At),t.uniform2i(Ge.loc.u_par,xe,Gt),t.uniform2i(Ge.loc.u_guard,p,p),Be(t);let ce=Oe(ue.jfa,U,F,hm);ue.field.bind(),S.use(),d(an.u_seeds,ce),t.uniform1f(S.loc.u_reach,15),Be(t),Ht&&Ht.end(),Ht&&Ht.begin("gi.final");let pn=Y.lights,Ue=pn?Math.min(typeof Y.lightCount=="number"?Y.lightCount:pn.length,pn.length):0,te=Pt.lightGain!=null?+Pt.lightGain:.35,It=0;for(let _n=0;_n<Ue&&It<Fo;_n++){let fn=pn[_n];if(!fn||!(fn.intensity>0)||!(fn.radius>0))continue;let aa=fn.gi??1;if(!(aa>0))continue;let Xn=fn.color;qt[It*4]=fn.x,qt[It*4+1]=fn.y,qt[It*4+2]=fn.radius,qt[It*4+3]=fn.intensity*te*aa,bt[It*3]=Xn?Xn[0]:1,bt[It*3+1]=Xn?Xn[1]:1,bt[It*3+2]=Xn?Xn[2]:1,It++}Vt.lights=It;let be=g.lowLight,Qt=xa(Math.floor(Yt/2),ia/2),on=xa(Math.floor(he/2),ia/2),Sn=Pt.lowPool!=null?Math.max(0,+Pt.lowPool||0):Gu;if(Sn>0){let _n=g.lowEmit;ue.emit.bind(),t.clearBufferfv(t.COLOR,0,to),t.viewport(Qt,on,U,F),h(_n),d(an.u_scene,At),t.uniform2i(_n.loc.u_par,xe,Gt),t.uniform2i(_n.loc.u_guard,p,p),t.uniform2f(_n.loc.u_fcOff,Qt,on),t.uniform1f(_n.loc.u_sceneScale,Pt.sceneScale!=null?+Pt.sceneScale:1),t.uniform1f(_n.loc.u_emitMin,Pt.emitMin!=null?+Pt.emitMin:.02),Be(t),d(an.u_emit,ue.emit.tex[0]),t.generateMipmap(t.TEXTURE_2D)}else d(an.u_emit,ue.emit.tex[0]);ue.light.bind(),t.clearBufferfv(t.COLOR,0,to),s&&t.clearBufferfv(t.COLOR,1,to),t.viewport(Qt,on,U,F),h(be),t.uniform2f(be.loc.u_fcOff,Qt,on),d(an.u_fieldL,ue.field.tex[0]),t.uniform2f(be.loc.u_par,xe,Gt),t.uniform2f(be.loc.u_invLow,1/U,1/F),t.uniform1i(be.loc.u_n,It),t.uniform4fv(be.loc.u_lpos,qt),t.uniform3fv(be.loc.u_lcol,bt);let jn=Pt.sky,Hn=typeof Y.skyScale=="number"?Y.skyScale:1;jt[0]=jn?(+jn[0]||0)*Hn:0,jt[1]=jn?(+jn[1]||0)*Hn:0,jt[2]=jn?(+jn[2]||0)*Hn:0,t.uniform3fv(be.loc.u_sky,jt),t.uniform1f(be.loc.u_sigma,Pt.absorption!=null?Math.max(0,+Pt.absorption||0):.008),t.uniform1f(be.loc.u_shadows,Pt.lowShadows===!1?0:1),t.uniform2f(be.loc.u_emitInv,1/(U+ia/2),1/(F+ia/2)),t.uniform1f(be.loc.u_pool,Sn),Be(t);let yn=g.lowFinal;x.bind(),h(yn),d(an.u_scene,At),d(an.u_c0,ue.light.tex[0]),t.generateMipmap(t.TEXTURE_2D),s&&(d(an.u_c0dir,ue.light.tex[1]),t.generateMipmap(t.TEXTURE_2D)),t.uniform2f(yn.loc.u_par,xe,Gt),t.uniform2f(yn.loc.u_c0Off,Qt,on),t.uniform2f(yn.loc.u_c0Inv,1/(U+ia/2),1/(F+ia/2)),t.uniform2i(yn.loc.u_guard,p,p),t.uniform1f(yn.loc.u_solidDepth,Math.max(.05,Pt.solidDepth!=null?+Pt.solidDepth:4)),Be(t),Ht&&Ht.end(),yt="",Vt.traced=0,Vt.fieldSkipped=!1}let ze={directionTex:s?x.tex[1]:null,encoding:s?{type:"linear",range:1}:{type:"sqrt",range:16},profile:!1,render(Y){if(!Y||!Y.scene)return x.tex[0];let At=Y.quality;At!==ht&&(At==="high"||At==="med"||At==="low")&&(ht=At);let Pt=Y.env&&Y.env.gi||Wu,Ht=Y.camera,Yt=(Ht?Math.floor(+Ht.x||0):0)-1,he=(Ht?Math.floor(+Ht.y||0):0)-1,ue=ze.profile&&Y.timer?Y.timer:null,xe=Y.sceneWide&&Y.guard>0&&ze.wantsGuard(ht)?Y.guard|0:0;xe!==p&&Se(xe),ft++,ht==="low"?K=ft:X(ht)?z=ft:(ee=ft,A[ht]&&(A[ht].lastUsed=ft)),(ft&63)===0&&ve();let Gt=xe>0?Y.sceneWide:Y.scene,Ge=typeof Y.skyScale=="number"?Y.skyScale:1,ce=ht==="low"?null:gt(Y);ae(Pt);let pn=B[Rt]+Ge*.917+(ce?.0613+(ce.rev|0)%4096*37e-5:0)+(Y.skyOff===!0?.0291:0),Ue=Pt.sky;if(Y.sceneEmpty===!0&&!(Ge>0&&Ue&&(Ue[0]>0||Ue[1]>0||Ue[2]>0))){ie||(x.bind(),t.colorMask(!0,!0,!0,!0),t.clearBufferfv(t.COLOR,0,to),s&&t.clearBufferfv(t.COLOR,1,to),ie=!0);for(let on in A)for(let Sn of A[on].casc)Sn.valid=!1;return rt=!0,it=Yt,xt=he,Nt=0,yt="",Vt.skipped="empty",Vt.traced=0,Vt.fieldSkipped=!0,x.tex[0]}ie=!1;let te=typeof Y.time=="number"?Y.time:NaN,It=te-B[at];if(Et=rt&&(It<0||It>mm),B[at]=te,Et){rt=!1,ct=0,Lt=0;for(let on in A)for(let Sn of A[on].casc)Sn.valid=!1}let be=Y.sceneStatic===!0&&rt&&Yt===it&&he===xt&&pn===B[dt]&&ht===ut;if(be&&Y.giFull!==!0){if(Nt>=dm)return Vt.skipped="static",x.tex[0];Nt++}else Nt=0;B[dt]=pn,ut=ht,Vt.skipped="none",Et||(It===0?Lt++:(ct++,Lt=0));let Qt=ht==="low"||X(ht)?0:tt(ht).moveAt;if(Qt>0&&rt&&!Et&&Math.max(Math.abs(Yt-it),Math.abs(he-xt))>=Qt?L=ym:L>0&&L--,t.disable(t.BLEND),t.disable(t.DEPTH_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SCISSOR_TEST),t.disable(t.CULL_FACE),t.disable(t.DITHER),t.colorMask(!0,!0,!0,!0),zt++,ht==="low")Xt(Y,Gt,Pt,ue,Yt,he);else if(X(ht))ot(Y,Gt,Pt,Yt,he,!1);else{let on=tt(ht);if(De(Y,Gt,Pt,on,ue,Yt,he,be||Y.giFull===!0||Et,!1,!1),Et&&!on.def.legacy)for(let Sn=1;Sn<pm;Sn++)rt=!0,it=Yt,xt=he,De(Y,Gt,Pt,on,ue,Yt,he,!0,!0,!1)}return Vt.jumped=Et,rt=!0,it=Yt,xt=he,t.activeTexture(t.TEXTURE0),x.tex[0]},bakeSky(Y){if(!Y)return W&&(W.dispose(),W=null),Q&&Q.pass.bakeSky(null),null;let At=Y.quality==="med"||Y.quality==="low"||Y.quality==="high"?Y.quality:ht;if(!s||!Y.scene||At==="low")return null;let Pt=Y.env&&Y.env.gi||Wu,Ht=Y.camera,Yt=(Ht?Math.floor(+Ht.x||0):0)-1,he=(Ht?Math.floor(+Ht.y||0):0)-1,ue=Y.sceneWide&&Y.guard>0&&ze.wantsGuard(At)?Y.guard|0:0;return ue!==p&&Se(ue),W||(W=we(t,{width:a,height:o,attachments:[i,y]})),t.disable(t.BLEND),t.disable(t.DEPTH_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SCISSOR_TEST),t.disable(t.CULL_FACE),t.disable(t.DITHER),t.colorMask(!0,!0,!0,!0),X(At)?ot(Y,ue>0?Y.sceneWide:Y.scene,Pt,Yt,he,!0):De(Y,ue>0?Y.sceneWide:Y.scene,Pt,tt(At),null,Yt,he,!0,!1,!0),t.activeTexture(t.TEXTURE0),{tex:W.tex[0],dir:W.tex[1]}},lowPool(){return Gu>0},wantsGuard(Y){return(Y==="high"||Y==="med")&&N(Y).guard!==!1},setQuality(Y){Y!=="high"&&Y!=="med"&&Y!=="low"||(ht=Y,Y==="low"?(Ot(),K=ft):X(Y)?(I(),z=ft):(tt(Y).lastUsed=ft,nt(),ee=ft),Fe())},resetHistory:Tn,dispose(){for(let Y in g)t.deleteProgram(g[Y].program);for(let Y in A)j(Y);kt(),P(),H(),x.dispose(),W&&(W.dispose(),W=null),t.deleteTexture(T)},debug:{width:a,height:o,isFloat:s,stats:Vt,skip:Bt,get quality(){return ht},get guard(){return p},get frame(){return zt},get tier(){return ht==="low"?null:X(ht)?I().pass.debug.tier:tt(ht)},get half(){return Q?Q.pass:null},get low(){return V},out:x,get targets(){let Y=nt();return{prep:Y.prep,vol2:Y.vol2,jfa:Y.jfa,field:Y.field,out:x}},freeIdle:ve,expire(){for(let Y in A)A[Y].lastUsed=-1e9;K=-1e9,ee=-1e9,z=-1e9,ve()},jfaSteps:$u,useLegacy(Y){et!==!!Y&&(et=!!Y,Tn())},get legacy(){return et},get moveHold(){return L},defineTier(Y,At){At?k[Y]={...vl[Y],...At}:delete k[Y],delete E[Y],j(Y),Y==="med"&&P(),Tn()},taps(){if(X(ht))return Q?Q.pass.debug.taps():[];let Y=ht==="low"?null:A[ht];if(!Y||!s)return[];let At=t.createFramebuffer(),Pt=[];t.bindFramebuffer(t.FRAMEBUFFER,At);for(let Ht of Y.casc){let Yt=Ht.target.width,he=Ht.target.height,ue=new Float32Array(Yt*he*4);t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,Ht.target.tex[Ht.c===0?1:0],0),t.readBuffer(t.COLOR_ATTACHMENT0),t.readPixels(0,0,Yt,he,t.RGBA,t.FLOAT,ue);let xe=0;for(let Gt=Ht.c===0?2:3;Gt<ue.length;Gt+=4)xe+=ue[Gt];Pt.push(Math.round(xe))}return t.bindFramebuffer(t.FRAMEBUFFER,null),t.deleteFramebuffer(At),Pt}}};return ze}var an,vl,ia,$u,um,hm,dm,mm,pm,Gu,xm,ym,Rs,Wu,to,xa,kl=Qe(()=>{Qn();qu();an={u_scene:0,u_albedo:1,u_prev:2,u_surf:3,u_vol:4,u_seeds:5,u_field:6,u_upper:7,u_link:8,u_c0:9,u_c0dir:10,u_fieldL:11,u_upperDir:12,u_emit:13,u_skyMap:14},vl={high:{s0:1,L0:1,n:5,wide:!1,fix:"bilinear",overlap:1.5,per:[1,1,2,4,4],ph:[0,0,1,0,2],perMove:[1,1,1,2,2],phMove:[0,0,0,0,1],moveAt:3,maxSteps:[5,10,16,20,28],minStep:[1,1,1.25,1.5,1.75]},med:{half:!0,guard:!1,sub:{s0:1,L0:1,n:5,wide:!1,fix:"bilinear",overlap:1.5,per:[1,1,2,4,4],ph:[0,0,1,0,2],perMove:[1,1,1,2,2],phMove:[0,0,0,0,1],moveAt:2,maxSteps:[5,10,16,20,28],minStep:[1,1,1.25,1.5,1.75]}}},ia=32,$u=[1,32,16,8,4,2,1],um=[1,16,8,4,2,1],hm=[1,8,4,2,1],dm=12,mm=.25,pm=3,Gu=1,xm=0,ym=6,Rs=300,Wu=Object.freeze({}),to=new Float32Array(4),xa=(t,e)=>(t%e+e)%e});function Vu(t,e,n,r={}){let a=r.pad??1,o=n.width-2*a,s=n.height-2*a,i=!!e.floatTargets,l=Math.min(e.maxTextureSize,8192),c=null,u=null,f=null,m=null,p=new Int32Array(4),M=new Float32Array(2),b=new Float32Array(4),w={tex:null,x:0,y:0,w:0,h:0,rev:0},g=!1;function _(){c||(c=Ie(t,Ye,Mm,"sky.add"),c.use(),t.uniform1i(c.loc.u_tex,0),t.uniform1i(c.loc.u_dir,1),u=Ie(t,Ye,wm,"sky.resolve"),u.use(),t.uniform1i(u.loc.u_acc,0))}return{ok:i,get map(){return w.tex?w:null},get building(){return g},get bytes(){return(f?f.width*f.height*4:0)+(m?m.width*m.height*8:0)},begin(h,d,y,x,T,U){if(!i||!(y>0&&x>0)||y>l||x>l)return!1;_();let F=!!f&&f.width===y&&f.height===x&&w.x===h&&w.y===d;if(!(!!T&&F&&!!w.tex))f&&(f.width!==y||f.height!==x)&&(f.dispose(),f=null),f||(f=we(t,{width:y,height:x,attachments:[{}]})),U&&F||(w.tex=null),w.x=h,w.y=d,w.w=y,w.h=x,p[0]=0,p[1]=0,p[2]=y,p[3]=x;else{let V=T,W=Math.max(0,Math.floor(V[0])),D=Math.max(0,Math.floor(V[1]));p[0]=W,p[1]=D,p[2]=Math.max(0,Math.min(y,Math.ceil(V[0]+V[2]))-W),p[3]=Math.max(0,Math.min(x,Math.ceil(V[1]+V[3]))-D)}return m&&(m.width!==y||m.height!==x)&&(m.dispose(),m=null),m||(m=we(t,{width:y,height:x,attachments:[{internalFormat:t.RGBA16F,format:t.RGBA,type:t.HALF_FLOAT}]})),m.bind(),t.disable(t.BLEND),t.enable(t.SCISSOR_TEST),t.scissor(p[0],p[1],p[2],p[3]),t.clearBufferfv(t.COLOR,0,b),t.disable(t.SCISSOR_TEST),g=!0,!0},add(h,d,y,x,T,U){if(!g||!m||!c)return;let F=y-w.x,G=x-w.y,V=Math.max(p[0],F),W=Math.max(p[1],G),D=Math.min(p[0]+p[2],F+o),Z=Math.min(p[1]+p[3],G+s);D<=V||Z<=W||(m.bind(),t.enable(t.SCISSOR_TEST),t.scissor(V,W,D-V,Z-W),t.enable(t.BLEND),t.blendFunc(t.ONE,t.ONE),c.use(),t.activeTexture(t.TEXTURE1),t.bindTexture(t.TEXTURE_2D,d),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,h),t.uniform2i(c.loc.u_org,F,G),M[0]=o,M[1]=s,t.uniform2fv(c.loc.u_view,M),M[0]=1/Math.max(1,T),M[1]=1/Math.max(1,U),t.uniform2fv(c.loc.u_ramp,M),t.uniform1i(c.loc.u_pad,a),Be(t),t.disable(t.BLEND),t.disable(t.SCISSOR_TEST))},finish(){if(!g||!m||!f||!u){g=!1;return}f.bind(),t.disable(t.BLEND),t.enable(t.SCISSOR_TEST),t.scissor(p[0],p[1],p[2],p[3]),u.use(),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,m.tex[0]),Be(t),t.disable(t.SCISSOR_TEST),m.dispose(),m=null,g=!1,w.tex=f.tex[0],w.rev=w.rev+1|0},cancel(){m&&(m.dispose(),m=null),g=!1},release(){m&&(m.dispose(),m=null),f&&(f.dispose(),f=null),w.tex=null,w.w=0,w.h=0,g=!1},dispose(){m&&m.dispose(),f&&f.dispose(),m=null,f=null,w.tex=null,g=!1,c&&t.deleteProgram(c.program),u&&t.deleteProgram(u.program),c=null,u=null}}}var Hu,Mm,wm,Yu=Qe(()=>{Qn();Hu=`#version 300 es
precision highp float;
precision highp int;
precision highp sampler2D;
`,Mm=`${Hu}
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
`,wm=`${Hu}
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
`});function Al(t,e,n){let r=n.width,a=n.height,o=Ve(n.viewWidth||n.width-2,n.viewHeight||n.height-2),s=Math.ceil(r/2),i=Math.ceil(a/2),l=s+1,c=i+1,u=Ca(t,e),f={filter:t.LINEAR},m=we(t,{width:l,height:c,attachments:[f]}),p=we(t,{width:l,height:c,attachments:[{...u,...f}]}),M=we(t,{width:l,height:c,attachments:[{...u,...f}]});for(let C of[p,M])t.bindTexture(t.TEXTURE_2D,C.tex[0]),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR_MIPMAP_LINEAR),t.generateMipmap(t.TEXTURE_2D);t.bindTexture(t.TEXTURE_2D,null);let b=we(t,{width:s,height:i,attachments:[{...u,...f}]}),w=Ie(t,Ye,_m,"shafts.mask"),g={},_=C=>g[C]||(g[C]=[0,1,2].map(S=>Ie(t,Ye,vm(C,S),`shafts.march${S}.${C}`))),h="high",d=C=>Math.max(3,Math.min(12,Math.round(Math.cbrt(C))));_(d(Ro.high));let y={u_gAux:{tex:null,unit:0},u_gAlbedo:{tex:null,unit:1},u_anchor:new Int32Array(2),u_z:new Float32Array(4),u_glow:new Float32Array(4),u_k:new Float32Array(4),u_midOcc:.15,u_glowB:new Float32Array(4),u_glowC:new Float32Array(2),u_glowD:new Float32Array(4),u_glowE:new Float32Array(2),u_glowPow:1},x={u_src:{tex:null,unit:0},u_srcTexel:new Float32Array([1/l,1/c]),u_anchor:new Float32Array(2),u_fragOff:new Float32Array(2),u_light:new Float32Array(3),u_march:new Float32Array(4),u_soft:0,u_color:new Float32Array(3),u_streak:new Float32Array(4),u_phase:new Float32Array(4),u_ref:new Float32Array(4),u_camera:new Float32Array(2),u_breathe:new Float32Array(2)},T=new Float32Array(13),U=null,F=null,G=null,V=null,W=null,D=null,Z=[];return{render(C){let S=C.env||{},nt=S.shafts||{},H=nt.streak||{};t.disable(t.BLEND),t.disable(t.DEPTH_TEST),t.disable(t.SCISSOR_TEST),t.disable(t.CULL_FACE),t.disable(t.STENCIL_TEST),t.colorMask(!0,!0,!0,!0);let A=Te(nt.intensity,.75);if(nt.enabled===!1||nt.enabled===void 0&&!S.shafts||A<=0||!C.gAux)return T[0]=0,C.shaftBeam=T,b.bind(),t.clearColor(0,0,0,0),t.clear(t.COLOR_BUFFER_BIT),t.bindFramebuffer(t.FRAMEBUFFER,null),b.tex[0];let k=C.camera,E=k?Math.floor(k.x):0,N=k?Math.floor(k.y):0,tt=nt.anchor==="screen",q=tt?0:E+1&1,j=tt?0:N+1&1,Q=+C.time||0,z=Te(nt.fps,12),I=z>0?Math.floor(Q*z)/z:Q,P=Te(nt.zNear,.5),X=Math.max(Te(nt.zFar,.95),P+.01),ot=Math.min(1,Math.max(0,Te(nt.occlusion,.4))),gt=ot*ot*Os,Tt=Math.min(Os,1/Math.max(1,Te(nt.sourceDepth,20*o))),St=nt.source||S.sky&&S.sky.glow||null,Ot=S.well&&typeof S.well.x=="number"?S.well:null,kt=Ot?Te(Ot.parallax,.25):0,ht=C.cameraF?+C.cameraF.x||0:E,zt=Ot?Math.floor(ht*kt):0,ct=C.cameraF?+C.cameraF.y||0:N,Lt=Ot&&typeof Ot.y=="number"?Ot.y-Math.floor(ct*kt)+1:0;y.u_gAux.tex=C.gAux,y.u_gAlbedo.tex=C.gAlbedo||C.gAux,y.u_anchor[0]=q,y.u_anchor[1]=j,y.u_z[0]=P,y.u_z[1]=X,y.u_z[2]=Te(nt.zFrame,.2),y.u_z[3]=Math.max(0,Te(nt.farGain,.9));let Et=St?Te(St.radius,.6):.6;y.u_glow[0]=Ot?Ot.x-zt+1:(St?Te(St.x,.5):.5)*r,y.u_glow[1]=Lt+(St?Te(St.y,0):0)*a,y.u_glow[2]=1/Math.max(1,Et*a),y.u_glow[3]=St||Ot?Math.min(1,Math.max(0,Te(nt.glowWeight,1))):0,y.u_glowB[0]=1/Math.max(1,(St?Te(St.radiusY,Et):Et)*a),y.u_glowPow=Math.min(4,Math.max(.5,St?Te(St.power,1):1));let B=nt.sources&&nt.sources.length?nt.sources[0]:null;if(B&&y.u_glow[3]>0){let ut=Te(B.radius,.3);y.u_glowB[1]=Math.max(0,Te(B.weight,.5)),y.u_glowB[2]=typeof B.worldX=="number"?B.worldX-Math.floor(ht*(kt||.25))+1:Te(B.x,.5)*r,y.u_glowB[3]=typeof B.worldY=="number"?B.worldY-Math.floor(ct*(kt||.25))+1:Te(B.y,0)*a,y.u_glowC[0]=1/Math.max(1,ut*a),y.u_glowC[1]=1/Math.max(1,Te(B.radiusY,ut)*a)}else y.u_glowB[1]=0;let at=nt.sources&&nt.sources.length>1?nt.sources[1]:null;if(at&&y.u_glow[3]>0){let ut=Te(at.radius,.3);y.u_glowD[0]=Math.max(0,Te(at.weight,.5)),y.u_glowD[1]=typeof at.worldX=="number"?at.worldX-Math.floor(ht*(kt||.25))+1:Te(at.x,.5)*r,y.u_glowD[2]=typeof at.worldY=="number"?at.worldY-Math.floor(ct*(kt||.25))+1:Te(at.y,0)*a,y.u_glowE[0]=1/Math.max(1,ut*a),y.u_glowE[1]=1/Math.max(1,Te(at.radiusY,ut)*a)}else y.u_glowD[0]=0;y.u_k[0]=gt,y.u_k[1]=Tt,y.u_k[2]=C.gAlbedo?Math.max(0,Te(nt.skyLum,0)):0,y.u_k[3]=1/Os,y.u_midOcc=Math.max(0,Te(nt.midOcclusion,.15)),m.bind(),w.use(),w.set(y),Be(t);let dt=d(Te(nt.samples,Ro[C.quality]||Ro[h]||Ro.high)),Rt=_(dt),et=Math.max(8,Te(nt.density,1.5)*a)/(dt*dt*dt),ft=Math.log(Math.min(1,Math.max(.5,Te(nt.decay,.985))))*32/a,rt=nt.mode?nt.mode==="radial":!!nt.origin;if(rt){let ut=nt.origin||Em;x.u_light[0]=Te(ut[0],.5)*r,x.u_light[1]=Te(ut[1],-.35)*a,x.u_light[2]=1}else{let ut=nt.dir||S.sun&&S.sun.dir||zm,K=+ut[0]||0,ee=+ut[1]||0,ie=Math.hypot(K,ee);ie<1e-6?(K=0,ee=1):(K/=ie,ee/=ie),x.u_light[0]=-K,x.u_light[1]=-ee,x.u_light[2]=0}x.u_anchor[0]=q,x.u_anchor[1]=j;let it=nt.color||Lm,xt=A*gm;x.u_color[0]=Te(it[0],1)*xt,x.u_color[1]=Te(it[1],1)*xt,x.u_color[2]=Te(it[2],1)*xt;let yt=Math.max(3,H.count>0?r/H.count:Te(H.scale,36*o));x.u_streak[0]=1/yt,x.u_streak[1]=Math.min(1,Math.max(0,Te(H.contrast,.26))),x.u_streak[2]=Math.max(0,Te(nt.noise,0)),x.u_streak[3]=Math.max(0,Te(nt.motes,0));let Ct=ar(S,Te(H.speed,0))*I/yt+(Ot?0:E*Te(H.parallax,.1)/yt),Ut=Te(H.sway,0)>0?Te(H.sway,0)*Math.sin(6.2831853*Q/Math.max(1,Lo(S,Te(H.swayPeriod,24))))/yt:0;x.u_phase[0]=Ct+Ut+3.7,x.u_phase[1]=-Ct*1.7+Ut*2.37+31.7,x.u_phase[2]=Ct*.45+Ut*.41+7.3,x.u_phase[3]=ar(S,I*.06),x.u_ref[0]=rt?Math.max(60,Math.hypot(x.u_light[0]-r/2,x.u_light[1]-a/2)):1,x.u_ref[1]=Ot?y.u_glow[0]:r/2,x.u_ref[2]=a/2,x.u_ref[3]=Q,x.u_breathe[0]=Math.max(0,Te(H.breathe,0)),x.u_breathe[1]=6.2831853*Q/Math.max(.5,Lo(S,Te(H.breathePeriod,6.5))),T[0]=1,T[1]=x.u_streak[0],T[2]=x.u_phase[0],T[3]=x.u_phase[1],T[4]=x.u_phase[2],T[5]=x.u_light[0],T[6]=x.u_light[1],T[7]=x.u_ref[1],T[8]=x.u_ref[2],T[9]=x.u_light[2],T[10]=x.u_ref[0],T[11]=x.u_breathe[0],T[12]=x.u_breathe[1],C.shaftBeam=T,x.u_camera[0]=E,x.u_camera[1]=N;let J=Math.max(0,Te(nt.softness,.4));x.u_soft=J;let Nt=et;for(let ut=0;ut<3;ut++){let K=ut===0?p:ut===1?M:b;x.u_src.tex=ut===0?m.tex[0]:ut===1?p.tex[0]:M.tex[0],x.u_fragOff[0]=ut===2?0:-q,x.u_fragOff[1]=ut===2?0:-j,x.u_march[0]=Nt,x.u_march[1]=Math.exp(ft*Nt),x.u_march[2]=1-Math.exp(-Tt*et),x.u_march[3]=Os,K.bind(),Rt[ut].use(),Rt[ut].set(x),Be(t),ut<2&&J>0&&(t.bindTexture(t.TEXTURE_2D,K.tex[0]),t.generateMipmap(t.TEXTURE_2D)),Nt*=dt}return t.activeTexture(t.TEXTURE1),t.bindTexture(t.TEXTURE_2D,null),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,null),t.bindFramebuffer(t.FRAMEBUFFER,null),b.tex[0]},outWidth:s,outHeight:i,canFreeze:!!e.floatTargets,freezeBegin(C){let S=1,nt=0,H=[];for(let A of C)H.push(nt),S=Math.max(S,A.w),nt+=A.h+Sm;return nt=Math.max(1,nt),(!U||U.width!==S||U.height!==nt)&&(U&&U.dispose(),U=we(t,{width:S,height:nt,attachments:[{...u,...f}]})),(!F||F.width!==S||F.height!==nt)&&(F&&F.dispose(),F=we(t,{width:S,height:nt,attachments:[{...u},{...u}]})),(!G||G.width!==S||G.height!==nt)&&(G&&G.dispose(),G=we(t,{width:S,height:nt,attachments:[{...u}]})),W||(W=Ie(t,Ye,km,"shafts.freezeAdd"),V=Ie(t,Ye,Am,"shafts.freezeMax"),D=Ie(t,Ye,Tm,"shafts.freezeEnd")),Z=C.map((A,k)=>({y:H[k],w:A.w,h:A.h})),t.disable(t.SCISSOR_TEST),t.disable(t.BLEND),t.clearColor(0,0,0,0),F.bind(),t.clear(t.COLOR_BUFFER_BIT),G.bind(),t.clear(t.COLOR_BUFFER_BIT),t.bindFramebuffer(t.FRAMEBUFFER,null),H},freezeAdd(C,S,nt){let H=Z[C];!F||!W||!H||(F.bind(),t.enable(t.SCISSOR_TEST),t.scissor(0,H.y,H.w,H.h),t.enable(t.BLEND),t.blendFunc(t.ONE,t.ONE),t.useProgram(W.program),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,b.tex[0]),t.uniform1i(W.loc.u_src,0),t.uniform2i(W.loc.u_off,S,H.y+nt),Be(t),G&&V&&(G.bind(),t.scissor(0,H.y,H.w,H.h),t.blendEquation(t.MAX),t.useProgram(V.program),t.uniform1i(V.loc.u_src,0),t.uniform2i(V.loc.u_off,S,H.y+nt),Be(t),t.blendEquation(t.FUNC_ADD)),t.disable(t.BLEND),t.disable(t.SCISSOR_TEST),t.bindTexture(t.TEXTURE_2D,null),t.bindFramebuffer(t.FRAMEBUFFER,null))},freezeEnd(C,S=.15,nt=.6){if(!(!F||!U||!D||!G)){U.bind(),t.disable(t.BLEND),t.disable(t.SCISSOR_TEST),t.clearColor(0,0,0,0),t.clear(t.COLOR_BUFFER_BIT),t.useProgram(D.program),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,F.tex[0]),t.activeTexture(t.TEXTURE1),t.bindTexture(t.TEXTURE_2D,F.tex[1]),t.activeTexture(t.TEXTURE2),t.bindTexture(t.TEXTURE_2D,G.tex[0]),t.uniform1i(D.loc.u_sum,0),t.uniform1i(D.loc.u_cnt,1),t.uniform1i(D.loc.u_max,2),t.uniform2f(D.loc.u_range,S,Math.max(nt,S+.001)),t.enable(t.SCISSOR_TEST);for(let H=0;H<Z.length;H++){let A=Z[H];t.scissor(0,A.y,A.w,A.h),t.uniform1f(D.loc.u_peak,C?Math.min(1,Math.max(0,+C[H]||0)):0),Be(t)}t.disable(t.SCISSOR_TEST),t.activeTexture(t.TEXTURE2),t.bindTexture(t.TEXTURE_2D,null),t.activeTexture(t.TEXTURE1),t.bindTexture(t.TEXTURE_2D,null),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,null),t.bindFramebuffer(t.FRAMEBUFFER,null)}},freezeRelease(){F&&(F.dispose(),F=null),G&&(G.dispose(),G=null),Z=[]},get frozenTexture(){return U?U.tex[0]:null},get frozenWidth(){return U?U.width:0},get frozenHeight(){return U?U.height:0},setQuality(C){h=C in Ro?C:"high",_(d(Ro[h]))},get maskTexture(){return m.tex[0]},dispose(){m.dispose(),p.dispose(),M.dispose(),b.dispose(),U&&(U.dispose(),U=null),F&&(F.dispose(),F=null),G&&(G.dispose(),G=null),V&&t.deleteProgram(V.program),W&&t.deleteProgram(W.program),D&&t.deleteProgram(D.program),t.deleteProgram(w.program);for(let C in g)for(let S of g[C])t.deleteProgram(S.program)}}}var Ro,Os,gm,bm,_m,vm,km,Am,Tm,Sm,Em,zm,Lm,Te,Tl=Qe(()=>{Qn();Dr();fe();Ro={high:512,med:216,low:125},Os=1,gm=.4,bm=`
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
}`,_m=`#version 300 es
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
}`,vm=(t,e)=>`#version 300 es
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
${bm}`:""}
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
}`;km=`#version 300 es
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
}`,Am=`#version 300 es
precision highp float; precision highp int; precision highp sampler2D;
uniform sampler2D u_src;
uniform ivec2 u_off;
out vec4 o_color;
void main() {
  ivec2 t = ivec2(gl_FragCoord.xy) - u_off;
  ivec2 size = textureSize(u_src, 0);
  if (t.x < 0 || t.y < 0 || t.x >= size.x || t.y >= size.y) discard;
  o_color = texelFetch(u_src, t, 0);
}`,Tm=`#version 300 es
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
}`,Sm=2,Em=[.5,-.35],zm=[.35,.94],Lm=[1,1,1],Te=(t,e)=>typeof t=="number"&&Number.isFinite(t)?t:e});function El(t,e,n){let r=n.depth||hn,a=n.width,o=n.height,s=Ve(n.viewWidth||n.width-2,n.viewHeight||n.height-2),i=Math.min(1,s),l=Math.ceil((a+8)/8)*8,c=Math.ceil((o+8)/8)*8,u=[{...Ca(t,e),filter:t.LINEAR}];if(e.floatTargets)try{let z=[{internalFormat:t.R11F_G11F_B10F,format:t.RGB,type:t.UNSIGNED_INT_10F_11F_11F_REV,filter:t.LINEAR}];we(t,{width:4,height:4,attachments:z}).dispose(),u=z}catch{}let f=(z,I)=>we(t,{width:z,height:I,attachments:u}),m=f(l/2,c/2),p=f(l/4,c/4),M=f(l/8,c/8),b=f(l/2,c/2),w=f(a,o),g=f(l/4,c/4),_=new Float32Array([2/l,2/c]),h=new Float32Array([4/l,4/c]),d=new Float32Array([8/l,8/c]),y=Ie(t,Ye,Fm,"bloom.extract"),x=Ie(t,Ye,Rm,"bloom.down"),T=Ie(t,Ye,Im,"bloom.downblur"),U=Ie(t,Ye,Om,"bloom.combine"),F=Ie(t,Ye,Dm,"bloom.resolve"),G=Ie(t,Ye,Nm,"bloom.glow"),V=new Float32Array([1/l,1/c,0,0]),W=new Float32Array(2),D={u_src:{tex:null,unit:0},u_srcTexel:null,u_spread:1,u_thr:new Float32Array(2),u_vsize:new Float32Array([l,c,0,0]),u_winN:0,u_win:new Float32Array(Sl*4)},Z=Ie(t,Ye,Cm,"bloom.quant"),C={internalFormat:t.R8,format:t.RED,type:t.UNSIGNED_BYTE,filter:t.NEAREST},S=null;try{S=[we(t,{width:a,height:o,attachments:[u[0],C]}),we(t,{width:a,height:o,attachments:[u[0],C]})]}catch{S=null}let nt=0,H=NaN,A=NaN,k={u_src:{tex:w.tex[0],unit:0},u_prev:{tex:null,unit:1},u_shift:new Int32Array(2),u_q:new Float32Array(3),u_glow:{tex:g.tex[0],unit:2},u_glowP:V,u_glowAnchor:W,u_gAux:{tex:null,unit:3},u_dw:new Float32Array(4),u_gsd:0,u_clsAnchor:new Int32Array(qe*2),u_clsZ:new Float32Array(qe).fill(-10),u_clsWorld:0,u_clsSky:-1,u_clsCount:1},E=Math.round(r.behind*255)+.5,N={u_hdr:{tex:null,unit:0},u_gAux:{tex:null,unit:1},u_anchor:new Int32Array(2),u_p:new Float32Array(4),u_max:6},tt={u_src:{tex:null,unit:0},u_srcTexel:_,u_spread:1,u_anchor:new Float32Array(2)},q={u_src:tt.u_src,u_srcTexel:_,u_anchor:tt.u_anchor,u_addGlow:0,u_glow:{tex:g.tex[0],unit:2},u_glowP:V,u_glowAnchor:W},j={u_l1:{tex:m.tex[0],unit:0},u_l2:{tex:p.tex[0],unit:1},u_l3:{tex:M.tex[0],unit:2},u_t1:_,u_t2:h,u_t3:d,u_w:new Float32Array(3)},Q=()=>(w.bind(),t.clearColor(0,0,0,0),t.clear(t.COLOR_BUFFER_BIT),t.bindFramebuffer(t.FRAMEBUFFER,null),w.tex[0]);return{render(z,I){let P=z.env||{},X=P.bloom||{};t.disable(t.BLEND),t.disable(t.DEPTH_TEST),t.disable(t.SCISSOR_TEST),t.disable(t.CULL_FACE),t.disable(t.STENCIL_TEST),t.colorMask(!0,!0,!0,!0);let ot=Ln(X.intensity,1.6);if(X.enabled===!1||ot<=0||!I||!z.gAux)return Q();let gt=z.camera,Tt=gt?Math.floor(gt.x):0,St=gt?Math.floor(gt.y):0,Ot=((Tt-1)%8+8)%8,kt=((St-1)%8+8)%8;N.u_hdr.tex=I,N.u_gAux.tex=z.gAux,N.u_anchor[0]=Ot,N.u_anchor[1]=kt,N.u_p[0]=Ln(X.threshold,.95),N.u_p[1]=1/Math.max(.001,Ln(X.knee,.5)),N.u_p[2]=Math.max(0,Ln(X.emissive,.8)),N.u_p[3]=Math.max(0,Ln(X.sky,.1)),N.u_max=Math.max(.1,Ln(X.max,6)),m.bind(),y.use(),y.set(N),Be(t),t.activeTexture(t.TEXTURE1),t.bindTexture(t.TEXTURE_2D,null);let ht=Math.max(0,Ln(X.halo,.1));tt.u_src.tex=m.tex[0],tt.u_srcTexel=_,p.bind(),x.use(),x.set(tt),Be(t),tt.u_src.tex=p.tex[0],tt.u_srcTexel=h,tt.u_spread=Math.min(40,Math.max(8*i,Ln(X.radius,10*s)))/22,M.bind(),T.use(),T.set(tt),Be(t);let zt=X.glow||Um,ct=Math.max(0,Ln(zt.gain,1.8))*ot;if(V[2]=ct,W[0]=Ot,W[1]=kt,ct>0){D.u_src.tex=p.tex[0],D.u_srcTexel=h,D.u_spread=Math.min(40,Math.max(6*i,Ln(zt.radius,8*s)))/11.2,D.u_thr[0]=Math.max(0,Ln(zt.threshold,.02)),D.u_thr[1]=1/Math.max(.001,Ln(zt.knee,.04)),D.u_vsize[2]=Ot,D.u_vsize[3]=kt;let B=0,at=zt.points===!1?null:z.lights,dt=Math.max(4,Ln(zt.window,10*s)),Rt=z.pointRampFrame===z.frame;if(at)for(let L=0;L<at.length&&B<Sl;L++){let et=at[L];if(et.kind!==1||et.soft||!(et.intensity>0)||et.x<-48||et.y<-48||et.x>a+48||et.y>o+48)continue;let ft=B*4,rt=Math.min(2.5,Math.max(.5,et.radius/96));D.u_win[ft]=et.x,D.u_win[ft+1]=et.y,D.u_win[ft+2]=dt*rt,D.u_win[ft+3]=Math.min(1,et.intensity)*(Rt&&typeof et.ramp=="number"?et.ramp:1),B++}D.u_winN=B,at&&B===0?V[2]=0:(g.bind(),G.use(),G.set(D),Be(t))}let Lt=Math.max(0,Ln(X.tight,1.4));j.u_w[0]=ot*Lt*.6,j.u_w[1]=ot*Lt*.9,j.u_w[2]=ot*ht*Pm,b.bind(),U.use(),U.set(j),Be(t),t.activeTexture(t.TEXTURE2),t.bindTexture(t.TEXTURE_2D,null),t.activeTexture(t.TEXTURE1),t.bindTexture(t.TEXTURE_2D,null);let Et=Math.max(0,Ln(X.quant,.05));if(tt.u_src.tex=b.tex[0],tt.u_srcTexel=_,tt.u_anchor[0]=Ot,tt.u_anchor[1]=kt,q.u_addGlow=Et>0&&S?0:1,w.bind(),F.use(),F.set(q),Be(t),t.activeTexture(t.TEXTURE2),t.bindTexture(t.TEXTURE_2D,null),z.bloomQuantized=!1,Et>0&&S){let B=S[nt],at=S[1-nt],dt=Tt-H,Rt=St-A,L=!(Math.abs(dt)<=64&&Math.abs(Rt)<=64);k.u_prev.tex=at.tex[1],k.u_shift[0]=L?1e4:dt,k.u_shift[1]=L?0:Rt,k.u_q[0]=Et,k.u_q[1]=Math.min(.45,Math.max(0,Ln(X.hyst,.2))),k.u_q[2]=Ln(X.half,0)>0?1:0;let et=z.cls;return k.u_gAux.tex=z.gAux,k.u_dw[0]=et?Math.min(1,Math.max(0,Ln(X.ditherFar,0))):0,k.u_dw[1]=et?Math.min(1,Math.max(0,Ln(X.dither,0))):0,k.u_dw[2]=et&&V[2]>0?Math.max(0,Ln(zt.step,0)):0,k.u_dw[3]=E,k.u_gsd=Math.min(1,Math.max(0,Ln(zt.stepDither,0))),et&&(k.u_clsAnchor=et.anchor,k.u_clsZ=et.z,k.u_clsWorld=et.world,k.u_clsSky=et.sky,k.u_clsCount=et.count),B.bind(),Z.use(),Z.set(k),Be(t),H=Tt,A=St,nt=1-nt,z.bloomQuantized=!0,t.activeTexture(t.TEXTURE3),t.bindTexture(t.TEXTURE_2D,null),t.activeTexture(t.TEXTURE2),t.bindTexture(t.TEXTURE_2D,null),t.activeTexture(t.TEXTURE1),t.bindTexture(t.TEXTURE_2D,null),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,null),t.bindFramebuffer(t.FRAMEBUFFER,null),B.tex[0]}return t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,null),t.bindFramebuffer(t.FRAMEBUFFER,null),w.tex[0]},resetHistory(){H=NaN,A=NaN},dispose(){for(let z of[m,p,M,g,b,w])z.dispose();if(S)for(let z of S)z.dispose();for(let z of[y,x,T,U,F,Z,G])t.deleteProgram(z.program)}}}var eo,Fm,Rm,Im,Om,Sl,Nm,Ku,Dm,Cm,Pm,Um,Ln,zl=Qe(()=>{Qn();Ua();Qr();cn();fe();eo=`#version 300 es
precision highp float; precision highp int; precision highp sampler2D;
`,Fm=eo+`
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
}`,Rm=eo+`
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
}`,Im=eo+`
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
}`,Om=eo+`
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
}`,Sl=6,Nm=eo+`#define GLOW_LIGHTS ${Sl}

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
}`,Ku=`
uniform sampler2D u_glow;    // wide glow, quarter res (world-anchored like the pyramid)
uniform vec4 u_glowP;        // xy = 1 / virtual full-res size, z = gain (0 = off)
uniform vec2 u_glowAnchor;
vec3 glowAt() {
  if (u_glowP.z <= 0.0) return vec3(0.0);
  vec2 uv = (gl_FragCoord.xy + u_glowAnchor) * u_glowP.xy, h = u_glowP.xy * 2.0;
  return 0.25 * u_glowP.z * (textureLod(u_glow, uv + vec2(-h.x, -h.y), 0.0).rgb + textureLod(u_glow, uv + vec2(h.x, -h.y), 0.0).rgb
                           + textureLod(u_glow, uv + vec2(-h.x, h.y), 0.0).rgb + textureLod(u_glow, uv + vec2(h.x, h.y), 0.0).rgb);
}`,Dm=eo+`
uniform sampler2D u_src;
uniform vec2 u_srcTexel;
uniform vec2 u_anchor;
uniform float u_addGlow;     // 1: no quantise pass follows \u2014 the smooth glow is added here
${Ku}
out vec4 o_color;
void main() {
  vec3 c = textureLod(u_src, (gl_FragCoord.xy + u_anchor) * 0.5 * u_srcTexel, 0.0).rgb;
  if (u_addGlow > 0.5) c += glowAt();
  o_color = vec4(c, 1.0);
}`,Cm=eo+`
${Lr}
${pr}
uniform sampler2D u_src;     // smooth glow, BUF size
uniform sampler2D u_prev;    // r = level chosen last frame (0, 1, 2 \u2192 0, 85, 170 / 255)
uniform sampler2D u_gAux;    // r = z byte: which layer the pixel belongs to
uniform ivec2 u_clsAnchor[MAX_CLS];   // per scroll class: dither anchor (the grade pass's)
uniform ivec2 u_shift;       // previous buffer px = this px + shift (camera travel); x > 9000: no history
uniform vec3 u_q;            // x quantum (linear), y hysteresis (share of a level), z = 1: a half level below the first
uniform vec4 u_dw;           // dither width of a level edge (share of a level): x behind the play plane, y on it;
                             // z = step of the smooth glow behind the play plane (linear; 0 = smooth); w = z byte above which a pixel is behind
uniform float u_gsd;         // dither between two steps of the point lights' glow (0 = flat steps, 1 = a full ordered gradient)
${Ku}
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
}`,Pm=3.5;Um=Object.freeze({}),Ln=(t,e)=>typeof t=="number"&&Number.isFinite(t)?t:e});var uh={};h1(uh,{AMBIENT_CEILING:()=>oh,BLOOM_LAND:()=>lh,BLOOM_LAND_GAIN:()=>ch,DEBUG_VIEW_NAMES:()=>ah,DEFAULT_HEIGHT:()=>eh,DEFAULT_WIDTH:()=>th,GI_GUARD_DEFAULT:()=>nh,LIGHT_ENV_FIELDS:()=>mu,LIGHT_PASS_SLOTS:()=>rh,PAD:()=>Ur,RIM_PLANE:()=>Ns,RIM_SOLID:()=>ih,captureToDataURL:()=>fh,createRenderer:()=>Wm,createResolvedEnv:()=>sh,getLightPass:()=>Xm,registerLightPass:()=>jm,resolveEnv:()=>Ds});function jm(t,e){if(!(t in Cs))throw new Error(`registerLightPass: unknown slot "${t}" (${rh.join(", ")})`);Cs[t]=e}function sh(){let t=e=>new Float32Array(e);return{camF:new Float64Array(2),camI:new Int32Array(2),time:t(1),skyTop:t(3),skyBottom:t(3),skyGlowColor:t(3),skyGlow:t(3),ambNear:t(3),ambFar:t(3),sunColor:t(3),sun:t(4),gi:t(4),light:t(4),fogNear:t(3),fogFar:t(3),fog:t(4),fog2:t(4),shaft:t(3),gain:t(2),lightGain:.35,grade:t(8),tint:t(3),opts:t(4),palette:null,paletteB:null,dark:0,darkFar:0,darkNow:0,darkT:0,darkEnv:null,farAmbNear:t(3),farAmbFar:t(3),farSun:t(3),frame:t(4),shaftCol:t(4),shaftQ:t(4),far:t(4),far2:t(4),misc:t(4),matK:t(4),warm:t(4),pt:t(4),ptT:t(3),ptV:t(3),ptOpt:t(4),ptN:t(2),ptTint:t(3),ptColor:t(4),ptNear:t(3),ptQ:t(4),spark:t(4),pool:t(4),ptDith:t(4),ptBreath:t(2),glowL:t(2),ptW:t(4),poolQ:t(4),ptArrive:-1,actor:t(4),toe:t(4),area:t(4*Nr),areaCount:0,areaCol:t(4*Nr),areaK:t(4*Nr),areaLv:t(3),rim:t(4),rimCol:t(4),rimK:t(4),rimP:t(4),playExt:Int32Array.of(-Br,-Br,Br,Br),fogL:t(12),fogLK:t(12),post:t(4),land:t(4),cls:null,skyGlowPar:0,skyGlowParY:0,giFar:t(4),frz:t(4),frzBand:t(4*qe),frzOverlay:!1,frzBeam:t(13),frzTex:null,ctx:null,darkMap:{on:!1,cols:0,rows:0,data:null,x:0,y:0,tile:8,mean:1,version:0},darkU:t(4),giSkyL:t(3),ambNear0:t(3),ambFar0:t(3),sunColor0:t(3),skyLv:t(4),skyRamp:t(12),toe2:t(4),ambL:t(12)}}function Ds(t,e,n,r,a){let o=Ve(r,a),s=t.sky||ke,i=s.glow||ke;Un(e.skyTop,s.top,.03,.03,.03),Un(e.skyBottom,s.bottom,.05,.05,.05),Un(e.skyGlowColor,i.color,0,0,0),e.skyGlow[0]=mt(i.x,.5),e.skyGlow[1]=mt(i.y,.1),e.skyGlow[2]=mt(i.radius,.6);let l=t.ambient||ke;Un(e.ambNear,l.near,.3,.3,.3),Un(e.ambFar,l.far,.4,.4,.4);let c=t.sun||ke,u=c.enabled===!1?0:mt(c.intensity,t.sun?1:.6);Un(e.sunColor,c.color,1,1,1),e.sunColor[0]*=u,e.sunColor[1]*=u,e.sunColor[2]*=u;let f=.35,m=.94;c.dir&&c.dir.length>=2&&(f=+c.dir[0]||0,m=+c.dir[1]||0);let p=Math.sqrt(f*f+m*m);p<1e-6?(f=0,m=1):(f/=p,m/=p),e.sun[0]=-f,e.sun[1]=-m,e.sun[2]=mt(c.wrap,.6),e.sun[3]=Math.min(1,Math.max(0,mt(c.face,1)));let M=t.gi||ke;e.gi[0]=mt(M.intensity,1),e.gi[1]=mt(M.depthFalloff,2),e.gi[2]=mt(M.normal,.7),e.gi[3]=mt(M.dirSign,1),e.gain[0]=mt(M.emissiveGain,1),e.gain[1]=mt(M.bgGain,.3)*e.gain[0],e.lightGain=mt(M.lightGain,.35);let b=t.grade||ke;e.light[0]=mt(t.fgLight,.1),e.light[1]=mt(t.emissiveGain,.5),e.light[2]=mt(b.bands,0),e.light[3]=mt(s.gain,1);let w=t.fog||ke;Un(e.fogNear,w.near,.21,.21,.21),Un(e.fogFar,w.far,.52,.52,.52),e.fog[0]=t.fog?mt(w.density,.825):0,e.fog[1]=mt(w.start,.46),e.fog[2]=mt(w.heightFalloff,0),e.fog[3]=mt(w.mist,0),e.fog2[0]=mt(w.baseY,NaN),e.fog2[1]=1/Math.max(1,mt(w.heightRange,a)),e.fog2[2]=1/Math.max(4,mt(w.mistScale,90*o)),e.fog2[3]=ar(t,mt(w.mistSpeed,6*o));let g=t.shafts||ke;e.shaft[0]=mt(g.zNear,.5),e.shaft[1]=Math.max(mt(g.zFar,.95),e.shaft[0]+.01),e.shaft[2]=g.enabled===!1||g.enabled===void 0&&!t.shafts?0:mt(g.gain,1),e.frzOverlay=g.overlay==="far";let _=t.bloom||ke;e.grade[0]=mt(b.exposure,1),e.grade[1]=mt(b.contrast,1),e.grade[2]=mt(b.saturation,1),e.grade[3]=Math.min(1,Math.max(0,mt(b.dither,.03)));let h=t.dof;if(h&&typeof h=="object"&&h.enabled!==!1){let ct=Math.max(.005,mt(h.range,(hn.playMax-hn.playMin)*.5+.02));e.grade[4]=mt(h.focus,(hn.playMin+hn.playMax)*.5),e.grade[5]=ct,e.grade[6]=Math.min(1,Math.max(0,mt(h.strength,.6))),e.grade[7]=1/ct}else e.grade[4]=0,e.grade[5]=0,e.grade[6]=0,e.grade[7]=0;Un(e.tint,b.tint,1,1,1),e.palette=t.palette??null,e.paletteB=t.paletteB??null,e.opts[0]=Math.min(1,Math.max(0,mt(b.shoulder,.6))),e.opts[1]=e.paletteB!==null?Math.min(1,Math.max(0,mt(t.paletteMix,0))):0,e.opts[2]=0,e.opts[3]=_.enabled===!1?0:mt(_.gain,1),n&&(e.ctx=n,n.cls=e.cls);let d=t.well;if(e.skyGlowPar=0,e.skyGlowParY=0,d&&typeof d.x=="number"){let ct=mt(d.parallax,.25);e.cls&&e.cls.far>=0?(e.skyGlow[0]=d.x/r,e.skyGlowPar=ct,typeof d.y=="number"&&(e.skyGlow[1]+=d.y/a,e.skyGlowParY=ct)):(e.skyGlow[0]=(d.x-Math.floor(e.camF[0]*ct))/r,typeof d.y=="number"&&(e.skyGlow[1]=(d.y-Math.floor(e.camF[1]*ct))/a))}let y=e.darkMap,x=!!(y&&y.on&&y.data),T=Math.min(1,Math.max(0,mt(t.dark,0)*Math.max(0,mt(t.darkGain,1)))),U=x?T*y.mean:T,F=1-U;e.dark=T;let G=T;if(typeof t.darkFar=="number"){let ct=Math.min(1,Math.max(0,t.darkFar*Math.max(0,mt(t.darkFarGain,1)))),Lt=e.time[0],Et=Lt-e.darkT;e.darkEnv!==t||!(Et>=0)||Et>1?e.darkNow=ct:Et>0&&(e.darkNow+=(ct-e.darkNow)*(1-Math.exp(-Et*Math.max(0,mt(t.darkFarRate,3.5)))),Math.abs(ct-e.darkNow)<.002&&(e.darkNow=ct)),e.darkT=Lt,e.darkEnv=t,G=Math.round(e.darkNow*500)/500}e.darkFar=G;let V=1-G,W=Math.min(1,Math.max(0,mt(t.darkAmbient,.6))),D=1-W*U;n&&(n.skyScale=F),e.darkU[0]=T,e.darkU[1]=W,e.darkU[2]=F,e.darkU[3]=x?1:0,Un(e.giSkyL,M.sky,0,0,0),e.giSkyL[0]*=F,e.giSkyL[1]*=F,e.giSkyL[2]*=F;for(let ct=0;ct<3;ct++)e.ambNear0[ct]=e.ambNear[ct],e.ambFar0[ct]=e.ambFar[ct],e.sunColor0[ct]=e.sunColor[ct],e.farAmbNear[ct]=e.ambNear[ct]*V,e.farAmbFar[ct]=e.ambFar[ct]*V,e.farSun[ct]=e.sunColor[ct]*V,e.ambNear[ct]*=D,e.ambFar[ct]*=D,e.sunColor[ct]*=F,e.fogNear[ct]*=V,e.fogFar[ct]*=V;e.shaft[2]*=V,e.light[3]*=V;let Z=Math.max(0,mt(M.far,Gm))*V*e.gi[0];Un(e.giFar,M.sky,0,0,0),e.giFar[0]*=Z,e.giFar[1]*=Z,e.giFar[2]*=Z,e.giFar[3]=e.cls&&e.cls.far>=0?1:0;let C=t.frame&&(t.frame.length>=3?t.frame:t.frame.color);C&&C.length>=3?(Un(e.frame,C,0,0,0),e.frame[3]=Math.min(.5,Math.max(.01,mt(t.frame.length>=3?void 0:t.frame.z,e.frameZ0??hn.frameZ)))):e.frame[3]=0;let S=g.streak||ke,nt=mt(g.intensity,.75)*.4;Un(e.shaftCol,g.color,1,1,1),e.shaftCol[0]*=nt,e.shaftCol[1]*=nt,e.shaftCol[2]*=nt,e.shaftCol[3]=Math.min(1,Math.max(0,mt(S.contrast,.26)));let H=c.farWellRange||ke;e.shaftQ[0]=Math.max(0,Math.round(mt(g.levels,3))),e.shaftQ[1]=Math.max(.001,mt(g.levelTop,.9)),e.shaftQ[2]=mt(H[0],.05),e.shaftQ[3]=Math.max(mt(H[1],.35),e.shaftQ[2]+.001);let A=!!(t.shafts&&typeof t.shafts=="object"&&t.shafts.enabled!==!1);e.far[0]=A?Math.min(1,Math.max(0,mt(c.farWell,0))):0,!A&&mt(c.farWell,0)>0&&!Zu&&(Zu=!0,console.warn("[renderer] env.sun.farWell needs env.shafts (the well is the shaft haze): ignored, the far layers take the key everywhere. Light far planes without visible haze: shafts.intensity 0; shade part of a band: sun.farShadow + castKeyShade / paintKeyShade.")),e.far[1]=Math.max(.05,mt(t.litClamp,.7)),e.far[2]=Math.max(0,mt(w.mistFps,10)),e.far[3]=Math.min(1,Math.max(0,mt(w.form,0)));let k=c.farShadow;e.far2[0]=k==null||k===!1?0:1,e.far2[1]=Math.min(1,Math.max(0,typeof k=="number"?k:.15)),e.far2[2]=Math.min(1,Math.max(0,mt((t.ambient||ke).form,0))),e.far2[3]=Math.min(1,Math.max(0,mt(w.hue,0))),e.misc[0]=Math.max(0,mt(g.sky,1)),e.misc[1]=Math.min(.5,Math.max(0,mt((t.lights||ke).penumbra,0))),e.misc[2]=Math.min(1,Math.max(0,mt(c.farShadowAir,1))),e.misc[3]=Math.min(1,Math.max(0,mt(w.keepShade,0)));let E=t.occlusion||ke,N=t.bloom||ke;e.matK[1]=Math.min(1,Math.max(0,mt(E.fill,.6))),e.matK[2]=Math.min(1,Math.max(0,mt(E.key,.3))),e.matK[3]=N.enabled!==!1?Math.max(.05,mt(N.threshold,.95))*.98:0;let tt=t.warmCap;if(tt&&typeof tt=="object"){let ct=tt.ratio||ke;e.warm[0]=Math.max(.05,mt(tt.clamp,.45)),e.warm[1]=Math.min(1,Math.max(.1,mt(tt.knee,.6))),e.warm[2]=mt(ct[0],1.15),e.warm[3]=mt(ct[1],1.6)}else e.warm[0]=1,e.warm[1]=1,e.warm[2]=0,e.warm[3]=0;let q=t.lights||ke,j=q.steps||ke;e.pt[0]=q.enabled===!1?0:Math.max(0,mt(q.k,3)),e.pt[1]=Math.max(.01,mt(q.falloff,.55)),e.pt[2]=Math.max(.1,mt(q.cutoff,2)),e.pt[3]=Math.min(16,Math.max(0,Math.round(mt(q.budget,0))));for(let ct=0;ct<3;ct++){let Lt=j[ct];e.ptT[ct]=Lt?mt(Lt[0],Qu[ct]):Qu[ct],e.ptV[ct]=Lt?mt(Lt[1],Ju[ct]):Ju[ct]}e.ptOpt[0]=Math.min(1,Math.max(0,mt(q.shadowMin,0))),e.ptOpt[1]=Math.max(.5,mt(q.soak,28*o)),e.ptOpt[2]=Math.max(.25,mt(q.shadow,6*o)),e.ptOpt[3]=Math.max(0,mt(q.free,3*o)),e.ptN[0]=mt(q.normal,.3),e.ptN[1]=Math.max(1,mt(q.stride,2)),Un(e.ptTint,q.tint,1,1,1),q.color&&q.color.length>=3?(Un(e.ptColor,q.color,1,1,1),e.ptColor[3]=1):e.ptColor[3]=0,Un(e.ptNear,q.tintNear,1,1,1);let Q=q.spark||ke;if(e.ptQ[0]=Math.round(mt(q.levels,0)),e.ptQ[1]=Math.min(.95,Math.max(.05,mt(q.fade,.4))),e.ptQ[2]=Math.min(1,Math.max(0,mt(Q.self,.2))),e.ptQ[3]=0,e.spark[0]=e.pt[0]>0&&Q.enabled!==!1?Math.max(0,mt(Q.k,.5)):0,e.spark[1]=Math.max(.2,mt(Q.reach,1.5)),e.spark[2]=Math.min(1,Math.max(0,mt(Q.lit,.12))),e.spark[3]=0,t.actorLight&&t.actorLight.length>=3?(Un(e.actor,t.actorLight,0,0,0),e.actor[3]=1):e.actor[3]=0,t.toe&&t.toe.length>=3){let ct=mt(t.toe[3],0);Un(e.toe,t.toe,0,0,0),e.toe[3]=ct>0?1+Math.max(1.5,ct):1}else e.toe[3]=0;let z=q.pool||ke,I=Math.min(1,Math.max(0,(T-.05)/.25));e.pool[0]=e.pt[0]>0&&z.enabled!==!1?Math.max(0,mt(z.k,2.2))*(x?I>0?1:0:I*I*(3-2*I)):0,e.pool[1]=Math.max(.2,mt(z.reach,1.8)),e.pool[2]=Math.max(0,mt(z.min,.2)),e.pool[3]=z.own===!1?0:1,e.ptDith[0]=Math.min(1,Math.max(0,mt(q.dither,.02))),e.ptDith[1]=Math.max(0,Math.round(mt(Q.levels,3))),e.ptDith[2]=Math.min(1,Math.max(0,mt(Q.dither,.1))),e.ptDith[3]=0;let P=q.glow||ke;e.glowL[0]=e.pt[0]>0?Math.max(0,mt(P.k,1)):0,e.glowL[1]=Math.max(.1,mt(P.reach,.6)),e.ptW[0]=Math.min(1,Math.max(0,mt(q.wobble,.4))),e.ptW[1]=Math.min(1,Math.max(0,mt(Q.wobble,.35))),e.ptW[2]=Math.min(2,mt(z.normal,.55)),e.ptW[3]=1/Math.max(2,mt(q.wobbleScale,9*o)),e.poolQ[0]=Math.max(0,Math.round(mt(z.levels,0))),e.poolQ[1]=Math.min(1,Math.max(0,mt(z.dither,0))),e.poolQ[2]=Math.min(1,Math.max(0,mt(z.wobble,e.ptW[0]))),e.poolQ[3]=0,e.ptArrive=mt(q.arrive,-1),e.ptBreath[0]=Math.min(.1,Math.max(0,mt(q.breath,.02))),e.ptBreath[1]=e.ptBreath[0]>0?6.2831853*Math.floor(e.time[0]*10)/(10*Math.max(.5,Lo(t,mt(q.breathPeriod,4.2)))):0;let X=i.ramp;if(e.skyLv[0]=e.cls&&e.cls.far>=0?Math.min(4,Math.max(0,Math.round(mt(i.levels,s.glow?3:0)))):0,e.skyLv[1]=Math.min(1,Math.max(0,mt(i.dither,.2))),e.skyLv[2]=Math.max(0,mt(i.radiusY,0)),e.skyLv[3]=X&&X.length>=e.skyLv[0]&&e.skyLv[0]>0?1:0,e.skyLv[3]>0)for(let ct=0;ct<4&&ct<X.length;ct++){let Lt=X[ct]||ke;e.skyRamp[ct*3]=mt(Lt[0],0),e.skyRamp[ct*3+1]=mt(Lt[1],0),e.skyRamp[ct*3+2]=mt(Lt[2],0)}let ot=t.toeAlbedo;e.toe2[0]=ot&&ot.length>=2?Math.min(.9,Math.max(0,mt(ot[0],0))):0,e.toe2[1]=ot&&ot.length>=2?1/Math.max(1e-4,mt(ot[1],.05)):0,e.toe2[2]=Math.max(0,mt(w.emissiveCut,0)),e.toe2[3]=ot?Math.min(0,Math.max(-1,mt(ot[2],-1))):-1;for(let ct=0;ct<3;ct++){let Lt=ct===0?l.bg1:ct===1?l.bg2:l.bg3,Et=ct*4;Lt&&Lt.length>=3?(e.ambL[Et]=mt(Lt[0],0)*V,e.ambL[Et+1]=mt(Lt[1],0)*V,e.ambL[Et+2]=mt(Lt[2],0)*V,e.ambL[Et+3]=1):e.ambL[Et+3]=0}let gt=t.areaGlow||ke,Tt=gt.enabled===!1?null:t.areas,St=Math.max(0,mt(gt.gain,1)),Ot=0;if(Tt&&Tt.length&&St>0){let ct=gt.color&&gt.color.length>=3?gt.color:qm,Lt=mt(gt.spread,1),Et=Math.min(1,Math.max(0,mt(gt.wobble,.25)));for(let at=0;at<Tt.length&&Ot<Nr;at++){let dt=Tt[at];if(!dt||typeof dt.x!="number"||typeof dt.y!="number")continue;let Rt=typeof dt.level=="number"?Math.round(Math.min(1,Math.max(0,dt.level))*8)/8:1;if(!(Rt>0))continue;let L=Ot*4,et=(dt.shape??gt.shape)==="pool";e.area[L]=dt.x,e.area[L+1]=dt.y,et?(e.area[L+2]=Math.max(4,mt(dt.w,80*o)*.5*Lt),e.area[L+3]=Math.max(4,mt(dt.h,mt(dt.w,80*o))*.5)):(e.area[L+2]=Math.max(4,mt(dt.w,40*o)*.5*Lt),e.area[L+3]=Math.max(8,mt(dt.h,mt(gt.height,110*o))));let ft=dt.color&&dt.color.length>=3?dt.color:ct,rt=St*V*Math.max(0,mt(dt.gain,1))*Rt;e.areaCol[L]=ft[0],e.areaCol[L+1]=ft[1],e.areaCol[L+2]=ft[2],e.areaCol[L]*=rt,e.areaCol[L+1]*=rt,e.areaCol[L+2]*=rt,e.areaCol[L+3]=Math.min(1,Math.max(0,mt(dt.onMaterial,mt(gt.onMaterial,0)))),e.areaK[L]=et?1:0,e.areaK[L+1]=Math.min(1,Math.max(0,mt(dt.falloff,mt(gt.falloff,1)))),e.areaK[L+2]=et?Et:0,e.areaK[L+3]=o===1?0:1/(9*o),Ot++}let B=gt.levels||ke;e.areaLv[0]=mt(B[0],1),e.areaLv[1]=mt(B[1],.55),e.areaLv[2]=mt(B[2],.25)}e.areaCount=Ot;let kt=t.rim,ht=kt&&typeof kt=="object"&&kt.enabled!==!1?Math.max(0,mt(kt.gain,1)):0;if(ht>0||kt&&(mt(kt.emissive,0)>0||mt(kt.glow,0)>0)&&kt.enabled!==!1){let ct=f,Lt=m;kt.dir&&kt.dir.length>=2&&(+kt.dir[0]||+kt.dir[1])&&(ct=+kt.dir[0]||0,Lt=+kt.dir[1]||0);let Et=Math.max(Math.abs(ct),Math.abs(Lt),1e-6);e.rim[0]=0-Math.round(ct/Et),e.rim[1]=0-Math.round(Lt/Et),e.rim[2]=Math.min(4,Math.max(1,Math.round(mt(kt.width,1)))),e.rim[3]=kt.fg===!1?0:kt.fg==="all"?2:1;let B=kt.plane===!0;if(B){let Rt=Math.hypot(ct,Lt)||1,L=Math.min(4,Math.max(1,mt(kt.width,Ns.width))),et=Math.round(L*Math.abs(ct)/Rt),ft=Math.round(L*Math.abs(Lt)/Rt);e.rimP[0]=ct>0?0-et:et,e.rimP[1]=Lt>0?0-ft:ft,e.rimP[2]=Math.min(24,Math.max(1,Math.round(mt(kt.minThick,Ns.minThick*o)))),e.rimP[3]=0,e.rim[3]=kt.fg===!0?1:kt.fg==="all"?2:0}else e.rimP[0]=0,e.rimP[1]=0,e.rimP[2]=0,e.rimP[3]=0;let at=kt.color&&kt.color.length>=3?kt.color:c.color&&c.color.length>=3?c.color:$m;e.rimCol[0]=at[0]*ht*V,e.rimCol[1]=at[1]*ht*V,e.rimCol[2]=at[2]*ht*V,e.rimCol[3]=1,e.rimK[0]=Math.max(0,mt(kt.emissive,0)),e.rimK[1]=Math.max(0,mt(kt.glow,0));let dt=B||kt.line===!0||kt.line!==!1&&(kt.solid!==void 0||kt.bloom!==void 0);e.rimK[2]=dt?1+Math.min(1,Math.max(0,mt(kt.solid,B?Ns.solid:ih))):0,e.rimK[3]=dt&&kt.bloom!==!0&&_.enabled!==!1?Math.max(.05,mt(_.threshold,.95))*.98:0}else e.rimCol[0]=0,e.rimCol[1]=0,e.rimCol[2]=0,e.rimCol[3]=0,e.rimK[0]=0,e.rimK[1]=0,e.rimK[2]=0,e.rimK[3]=0,e.rimP[2]=0;let zt=w.layers||ke;for(let ct=0;ct<3;ct++){let Lt=ct===0?zt.bg1:ct===1?zt.bg2:zt.bg3,Et=ct*4,B=Lt&&Lt.color;B&&B.length>=3?(e.fogL[Et]=mt(B[0],0)*V,e.fogL[Et+1]=mt(B[1],0)*V,e.fogL[Et+2]=mt(B[2],0)*V,e.fogL[Et+3]=1):e.fogL[Et+3]=0,Lt&&typeof Lt.amount=="number"?(e.fogLK[Et]=2,e.fogLK[Et+1]=Math.min(1,Math.max(0,Lt.amount))):Lt&&typeof Lt.density=="number"?(e.fogLK[Et]=1,e.fogLK[Et+1]=Math.max(0,Lt.density)):(e.fogLK[Et]=0,e.fogLK[Et+1]=0)}e.post[0]=Math.max(0,mt(_.quant,.05)),e.post[1]=Math.min(1,Math.max(0,mt(b.ditherFar,0))),e.land[0]=Math.min(1,Math.max(0,mt(_.land,lh))),e.land[1]=Math.max(0,mt(_.landGain,ch)),e.land[2]=Math.max(0,mt(_.landMax,1.5))}function Wm(t,e={}){let n=Math.max(16,Math.round(e.width??th)),r=Math.max(16,Math.round(e.height??eh)),a=n+2*Ur,o=r+2*Ur,s=e.depth,i=s?typeof s.glsl=="string"&&s.Z?s:ai(s):hn,l=Object.freeze({width:a,height:o,depth:i,viewWidth:n,viewHeight:r,pad:Ur}),c=O=>Number.isInteger(O)?O.toFixed(1):String(O),u=`${i.glsl}#define VIEW_W ${c(n)}
#define VIEW_H ${c(r)}
#define VIEW_HALF vec2(${c(n/2)}, ${c(r/2)})
`,f=e.letterbox??[.027,.031,.039],m=new Float32Array([f[0],f[1],f[2],1]),p=e.autoResize!==!1,M=e.subpixel!==!1,b=!!e.debugGL,w=e.nopasses,g=w===!0||w==="1"||w==="true"||w==="all",_=new Set(Array.isArray(w)?w.map(String):typeof w=="string"&&!g?w.split(",").map(O=>O.trim()):[]),h=O=>!(g||_.has(O)),d,y,x=new As;x.defaultZ=i.Z.ACTOR;let T=new gi,U=new bi(n,r),F,G,V,W,D,Z,C,S,nt=null,H=e.passes||{},A=O=>({name:O,factory:H[O]===!1||H[O]===null?null:H[O]||Cs[O],pass:null,failed:!1,white:Bm[O]}),k={sun:A("sun"),gi:A("gi"),shafts:A("shafts"),bloom:A("bloom")},E=sh();E.frameZ0=i.frameZ;let N=ke,tt=[],q=e.quality??"high",j=new Float64Array(4),Q=0,z=1,I=2,P=3,X=!1,ot=!1,gt=!1,Tt=e.profile!==!1,St=performance.now(),Ot=e.scale??0,kt=0,ht=0,zt=new Float32Array(2),ct=Math.max(0,Math.min(128,(e.guard??nh)|0)),Lt=null,Et=new Set,B,at=[],dt=[],Rt=Math.round((i.playMax+.02)*255),L=new Set,et={layer:null,zb:0};function ft(O,$){let lt=256,wt=-1;for(let Ft=0;Ft<dt.length;Ft++){let Dt=dt[Ft],me=Math.floor(O-Dt.x),Zt=Math.floor($-Dt.y);if(me<0||Zt<0||me>=Dt.width||Zt>=Dt.height)continue;let _t=(Zt*Dt.width+me)*4,Me=Dt.aux[_t];Me===0||Me>Rt||Me>=lt||(lt=Me,wt=Dt.albedo[_t+3],et.layer=Dt,et.zb=Me)}return wt}let rt=0;function it(){let O=0,$=0,lt=-1;if(dt.length===0){Qt.lightsInSolid=0;return}for(let wt=0;wt<xe;wt++){let Ft=Yt[wt];!(Ft.intensity>0)||!(Ft.radius>0)||ft(Ft.x,Ft.y)<128||(O++,lt<0&&(lt=wt),$=Math.imul($^wt+1,16777619),$=Math.imul($^Math.round(Ft.x),16777619),$=Math.imul($^Math.round(Ft.y),16777619))}Qt.lightsInSolid=O,O>0&&$!==rt&&L.size<64&&xt(lt),rt=$}function xt(O){let $=[],lt=0;for(let wt=O;wt<xe;wt++){let Ft=Yt[wt];if(!(Ft.intensity>0)||!(Ft.radius>0))continue;let Dt=ft(Ft.x,Ft.y);if(Dt<128)continue;let me=Ft.name||`${Ft.kind}@${Math.round(Ft.x)},${Math.round(Ft.y)}`;L.has(me)||(L.add(me),lt++,$.length<4&&$.push(`${Ft.name?`"${Ft.name}"`:`#${wt}`} (${["plain","point","spark","glow"][Ft.kind]||"plain"} at ${Math.round(Ft.x)},${Math.round(Ft.y)}: layer "${et.layer.name}", occ ${Dt}, z ${(et.zb/255).toFixed(2)})`))}lt!==0&&console.warn(`[renderer] ${lt} light(s) sit INSIDE a play-plane occluder: ${$.join(", ")}${lt>$.length?`, +${lt-$.length} more`:""}. Blocked in every direction, such a light shows a hard star-shaped core and leaves the wall round it dark. Back walls, panels and fixtures behind the actors take occ 0 \u2014 brush({ z: Z.WALL, occ: 0 }) before painting them (a parallax-1 layer starts at occ 255) \u2014 or move the light out of the solid (stats.lightsInSolid counts them).`)}let yt=!1;function Ct(){if(yt||!N.palette)return;let O=N.lights,$=N.grade;if(!(O&&O.dither>nr.lights||$&&$.dither>nr.grade))return;yt=!0;let lt=hl(N);lt&&console.warn(`[renderer] ${lt}`)}let Ut=!1;function J(){let O=N.ambient?N.ambient.ceiling:void 0,$=typeof O=="number"&&O>0?O:oh,lt=0;for(let Dt=0;Dt<xe;Dt++){let me=Yt[Dt];if(!(me.intensity>0)||!(me.radius>0))continue;let Zt=ki(me.color)*me.intensity;Zt>lt&&(lt=Zt)}let wt=ki(E.ambNear),Ft=ki(E.sunColor)+lt;if(!(Ft>1e-4)||!(wt>$*Ft*1.02)){Qt.ambientCeiling=0;return}Qt.ambientCeiling=Math.round(wt/Ft*100)/100,!(Ut||!O)&&(Ut=!0,console.warn(`[renderer] ambient ceiling: env.ambient.near (luma ${wt.toFixed(3)}) is ${Math.round(100*wt/Ft)} % of the key (sun + the strongest light, luma ${Ft.toFixed(3)}); past ${Math.round($*100)} % the lit and the shaded side sit under one stop apart and the scene reads flat. Lower ambient.near (0.05\u20130.3 of the key) or raise the key; shade keeps its form through ambient.form and the toe, not through more fill (stats.ambientCeiling).`))}let Nt=1,ut=1,K=new Float64Array(4),ee=new Uint32Array(K.buffer),ie=-1,oe=-1,ne=!1,Kt=!1,le=new Uint8Array(4),de=e.shaftMarch===!0,qt=!0,bt=null,jt=-1,$t=!1,Vt=8,Bt=!1,ae=null,Fe=e.skyMap!==!1,ve=-1,Se="",Tn=NaN,Oe=0,Ne=0,tn=!1,De=!1,Xt=new Int32Array(10),ze=new Int32Array(5),Y=0,At=new Int32Array(4),Pt=Ba,Ht=Lf({tier:()=>q,apply:(O,$)=>Wr(O,$)}),Yt=[],he=[],ue=[],xe=0,Gt={gAlbedo:null,gAux:null,gMat:null,matOn:!1,matTab:null,sun:null,gi:null,giDir:null,shafts:null,giRange:0},Ge=null,ce=-1;function pn(O){if(Ge===O&&ce===ms()||(Ge=O,ce=ms(),!mf()))return;let $=O&&O.grade||ke,lt=[];mt($.saturation,1)!==1&&lt.push(`grade.saturation ${$.saturation} shifts it (set 1, or paint the tone you want after the desaturation)`),mt($.shoulder,.6)<.999&&mt($.exposure,1)>1.5&&lt.push(`grade.exposure ${$.exposure} pushes it into the shoulder`),y.floatTargets||lt.push("no float render targets: bloom may still land on it"),O&&O.palette&&mt($.dither,.03)>.2&&lt.push("a wide grade.dither does not touch it, but a tone that is not a palette entry snaps to the nearest one"),lt.length&&console.warn(`[renderer] an unlit material's fixed tone is not exact under this env: ${lt.join("; ")}.`)}let Ue,te,It={gl:null,caps:null,width:a,height:o,viewWidth:n,viewHeight:r,pad:Ur,gAlbedo:null,gAux:null,scene:null,env:ke,time:0,dt:0,frame:0,camera:{x:0,y:0},cameraF:{x:0,y:0},quality:q,timer:null,lights:ue,sunTex:null,giTex:null,shaftsTex:null,fieldStatic:!1,sceneStatic:!1,sceneEmpty:!1,giFull:!1,guard:0,sceneWide:null,gAlbedoWide:null,skyMap:null},be={gbuffer:0,extract:0,sun:0,gi:0,shafts:0,composite:0,fx:0,bloom:0,lut:0,ui:0,present:0,total:0},Qt={frame:0,drawCalls:0,instances:0,batchInstances:0,fxInstances:0,uiInstances:0,lights:0,submitMs:be,passMs:be,gpuMs:null,giSkipped:"none",calibration:null,glErrors:0,contextLost:!1,scale:1,lutBuildMs:0,lightFreezes:0,lightFreezeCams:0,lightFreezeMs:0,restoreMs:[0,0],skyMap:{bakes:0,partial:0,views:0,done:0,ready:!1,tier:"",bytes:0},autoTier:"",gpuBytes:0,passesOff:[],points:0,pointCandidates:0,lightBudget:null,lightsInSolid:0,ambientCeiling:0,key:{sun:0,shadows:0,cast:0,cookie:0,drift:0,shafts:0,rim:0,farShadow:0,cloud:0,cookieFar:0}};function on(){let O=Qt.key,$=N.sun||ke,lt=$.cookie||ke,wt=$.cast||ke,Ft=N.shafts,Dt=$.enabled!==!1&&ki(E.sunColor)>1e-4;O.sun=Dt?Math.round(ki(E.sunColor)*1e3)/1e3:0,O.shadows=Dt&&mt($.shadowLength,90)>0?Math.min(1,Math.max(0,mt($.shadowStrength,1))):0,O.cast=Dt&&wt.enabled!==!1&&mt(wt.dist,160)>0?1:0,O.cookie=Dt?Math.min(1,Math.max(0,mt(lt.contrast,0))):0,O.drift=O.cookie>0?Math.abs(ar(N,mt(lt.speed,0))):0,O.cloud=O.cookie>0&&lt.kind==="cloud"?1:0,O.cookieFar=O.cookie>0?Math.min(1,Math.max(0,mt(lt.far,0))):0,O.shafts=Ft&&typeof Ft=="object"&&Ft.enabled!==!1?Math.max(0,mt(Ft.intensity,.75)):0,O.rim=E.rimCol[3]>.5?E.rimP[2]>.5?3:E.rimK[2]>.5?2:1:0,O.farShadow=E.far2[0]}let Sn=new Set,jn=new Set;function Hn(O,$=!1){if(O.pass=null,O.failed=!1,!(!$&&!h(O.name)||!O.factory)){try{if(O.pass=O.factory(d,y,l),!O.pass||typeof O.pass.render!="function")throw new Error("factory did not return a pass");typeof O.pass.setQuality=="function"&&O.pass.setQuality(q)}catch(lt){O.pass=null,O.failed=!0,console.warn(`[renderer] ${O.name} pass could not be created \u2014 using a neutral texture.`,lt)}re()}}function yn(){Qt.passesOff.length=0;for(let O of["sun","gi","shafts","bloom"])(!k[O].pass||k[O].failed||Et.has(O))&&Qt.passesOff.push(O)}function _n(){let O=k.gi.pass;O&&!k.gi.failed&&typeof O.resetHistory=="function"&&O.resetHistory();let $=k.bloom.pass;$&&!k.bloom.failed&&typeof $.resetHistory=="function"&&$.resetHistory(),ie=-1,oe=-1}function fn(){d.bindFramebuffer(d.FRAMEBUFFER,null),d.readPixels(0,0,1,1,d.RGBA,d.UNSIGNED_BYTE,le)}function aa(O){wn._frame(),wn._frame(),fn();let $=performance.now();for(let wt=0;wt<O;wt++)wn._frame();fn();let lt=performance.now();return fn(),(lt-$-(performance.now()-lt))/O}function Xn(O){q=O,It.quality=O;for(let wt of["sun","gi","shafts","bloom"]){let Ft=k[wt];if(Ft.pass&&!Ft.failed&&typeof Ft.pass.setQuality=="function")try{Ft.pass.setQuality(O)}catch(Dt){console.warn(`[renderer] ${wt}.setQuality failed`,Dt)}}let $=k.gi.pass;!(O!=="low"&&$&&!k.gi.failed&&(typeof $.wantsGuard!="function"||$.wantsGuard(O)))&&!ot&&F&&(F.freeWide(),Lt&&(Lt.dispose(),Lt=null)),ie=-1,oe=-1,Bt=!1}function Wr(O,$){if(Xn(O),Qt.autoTier=O,typeof wn.onAutoQuality=="function")try{wn.onAutoQuality(O,$)}catch(lt){console.warn("[renderer] onAutoQuality threw",lt)}}function Tr(){!Ht.on||ne||Ht.frame(performance.now())}function xo(O){Ht.on&&Ht.hold(O,performance.now())}function Yn(){Ht.on&&Ht.newScene(performance.now())}function ua(){if($t)return!0;if(se!==-1&&N===bt&&ut===jt&&(Qt.frame&15)!==0)return!1;bt=N,jt=ut;let O=Re();return O===se?!1:(se=O,!0)}function Xe(){let O=Tt?performance.now():0,$=t1(Vt)===!0;if($t=$,!$){let lt=k.shafts.pass;if(lt&&!k.shafts.failed&&typeof lt.freezeRelease=="function")try{lt.freezeRelease()}catch{}}Tt&&(Qt.lightFreezeMs=performance.now()-O),xo(8),Bt=!1}let _e=96,Ee=1,v=24,R=96;function st(){let O=null;for(let $=0;$<tt.length;$++){let lt=tt[$],wt=lt&&lt.parallax;lt&&(!wt||wt[0]===1&&wt[1]===1)&&(!O||lt.name==="play")&&(O=lt)}return O&&(O.width|0)>0&&(O.height|0)>0?O:null}function pt(){let O=N.gi||ke;return Math.round((mt(O.skyBelow,1)*7.9+mt(O.solidDepth,4)*.61+mt(O.sceneScale,1)*2.11+ct*.0131)*1e3)|0}function Mt(O,$,lt,wt){let Ft=Xt[2],Dt=Xt[3],me=0,Zt=0,_t=Ft,Me=Dt;lt>0&&wt>0&&(me=Math.max(0,Math.floor(O)),Zt=Math.max(0,Math.floor($)),_t=Math.min(Ft,Math.ceil(O+lt)),Me=Math.min(Dt,Math.ceil($+wt))),ze[4]&&(me=Math.min(me,ze[0]),Zt=Math.min(Zt,ze[1]),_t=Math.max(_t,ze[2]),Me=Math.max(Me,ze[3])),ze[0]=me,ze[1]=Zt,ze[2]=_t,ze[3]=Me,ze[4]=1,Y=Qt.frame}function vt(O,$=!1){let lt=k.gi.pass,wt=ae,Ft=Fe&&!!wt&&wt.ok&&!!lt&&!k.gi.failed&&!Et.has("gi")&&typeof lt.bakeSky=="function";if(!Ft||q==="low"||F.pending>0){if(!Ft&&wt&&(wt.map||wt.building))wt.cancel(),wt.release(),ve=-1,Ne=0,Oe=0,tn=!1;else if(wt&&wt.building&&q==="low"&&(wt.cancel(),ve=-1,Oe=Ne,tn=!1,De=!1,lt&&typeof lt.bakeSky=="function"))try{lt.bakeSky(null)}catch{}It.skyMap=null,Qt.skyMap.ready=!1;return}let Dt=wt,me=(N.gi||ke).sky;if(!Dt.building&&!(me&&(me[0]>0||me[1]>0||me[2]>0))){It.skyMap=null,Qt.skyMap.ready=!1;return}if(ve!==ut||Ne>0&&Oe>=Ne&&(Tn!==pt()||Pt.indexOf(q)>Pt.indexOf(Se))){let Zt=ve!==ut;ve=ut,ze[4]=0;let _t=st();if(Dt.cancel(),Ne=0,Oe=0,tn=!1,De=!1,!_t||!Dt.begin(_t.x|0,_t.y|0,_t.width|0,_t.height|0,null,!Zt))Dt.release();else{let Me=_t.width|0,Ce=_t.height|0,gn=Math.max(0,Me-n),Le=Math.max(0,Ce-r),vn=gn>0?Math.ceil(gn/(n-_e))+1:1,ye=Le>0?Math.ceil(Le/(r-_e))+1:1;Xt[0]=_t.x|0,Xt[1]=_t.y|0,Xt[2]=Me,Xt[3]=Ce,Xt[4]=vn,Xt[5]=ye,Xt[6]=vn>1?Math.max(1,Math.round(n-gn/(vn-1))):1,Xt[7]=ye>1?Math.max(1,Math.round(r-Le/(ye-1))):1,Ne=vn*ye,tn=Zt,Se=q,Tn=pt(),Qt.skyMap.bakes++,Qt.skyMap.views=Ne,Qt.skyMap.tier=q}}else ze[4]&&Ne>0&&Oe>=Ne&&(O||Qt.frame-Y>=v)&&(ze[4]=0,Dt.begin(Xt[0],Xt[1],Xt[2],Xt[3],null,!0)&&(Oe=0,De=!1,Se=q,Qt.skyMap.partial++));if(Oe<Ne&&Dt.building&&(O||!$)){let Zt=Xt[4],_t=Xt[5],Me=Math.max(0,Xt[2]-n),Ce=Math.max(0,Xt[3]-r),gn=typeof lt.wantsGuard!="function"||lt.wantsGuard(q)?ct:0,Le=E.camF[0],vn=E.camF[1],ye=E.camI[0],qn=E.camI[1],xn=E.gain[0],ln=E.gain[1];E.gain[0]=0,E.gain[1]=0;let Nn=O?Ne:Ee,ba=!0;try{for(;Oe<Ne&&Nn>0;){let Ko=Oe%Zt,O0=Oe/Zt|0,_a=Xt[0]+(Zt>1?Math.round(Ko*Me/(Zt-1)):0),lr=Xt[1]+(_t>1?Math.round(O0*Ce/(_t-1)):0);if(Oe++,De){let va=_a-Xt[0],ka=lr-Xt[1];if(va>=At[0]+At[2]||va+n<=At[0]||ka>=At[1]+At[3]||ka+r<=At[1])continue}if(Nn--,E.camF[0]=_a,E.camF[1]=lr,E.camI[0]=_a,E.camI[1]=lr,F.render(E,null),gn>0){F.renderWide(E,null,gn);let va=F.wideTarget;(!Lt||Lt.target.width!==a+2*gn)&&(Lt&&Lt.dispose(),Lt=zs(d,y,{width:a+2*gn,height:o+2*gn})),Lt.render(va.tex[0],va.tex[1],E,he,0,gn),G.copyFrom(Lt.target,gn),It.sceneWide=Lt.texture,It.gAlbedoWide=va.tex[0],It.guard=gn}else G.render(F.albedo,F.aux,E,he,0),It.sceneWide=null,It.gAlbedoWide=null,It.guard=0;It.gAlbedo=F.albedo,It.gAux=F.aux,It.scene=G.texture,It.env=N,It.camera.x=_a,It.camera.y=lr,It.cameraF.x=_a,It.cameraF.y=lr,It.quality=q;let Zn=lt.bakeSky(It);if(!Zn){ba=!1;break}Dt.add(Zn.tex,Zn.dir,_a,lr,Xt[6],Xt[7]),Qt.skyMap.done=Oe}}catch(Ko){ba=!1,console.warn("[renderer] sky map bake failed \u2014 the GI pass traces the sky per frame.",Ko)}if(E.gain[0]=xn,E.gain[1]=ln,E.camF[0]=Le,E.camF[1]=vn,E.camI[0]=ye,E.camI[1]=qn,It.camera.x=ye,It.camera.y=qn,It.cameraF.x=Le,It.cameraF.y=vn,re(),!ba)Dt.cancel(),tn&&Dt.release(),Oe=Ne,tn=!1,De=!1,Fe=!1;else if(Oe>=Ne){Dt.finish(),tn=!1,De=!1;try{lt.bakeSky(null)}catch{}}ie=-1,oe=-1,xo(4),Bt=!1}It.skyMap=Dt.map,Qt.skyMap.ready=!!It.skyMap,Qt.skyMap.bytes=Dt.bytes}function Jt(){let O=af(t);d=O.gl,y=O.caps,It.gl=d,It.caps=y,cf(d,u),C=nn(d,{width:1,height:1,data:new Uint8Array([255,255,255,255])}),S=nn(d,{width:1,height:1,data:new Uint8Array([0,0,0,255])}),F=Uf(d,y,l),G=zs(d,y,l),Lt=null,ae=null;try{ae=Vu(d,y,l,{pad:Ur})}catch(lt){console.warn("[renderer] sky map unavailable \u2014 the GI pass traces the sky per frame.",lt)}ve=-1,Ne=0,Oe=0,tn=!1,De=!1,ze[4]=0,It.skyMap=null,V=Hf(d,y,l),W=hu(d,y,l),D=wu(d,{width:n,height:r},l),Z=null,x.init(d),T.init(d,l),U.init(d),Hn(k.sun),Hn(k.gi),Hn(k.shafts),Hn(k.bloom),yn(),nt=e.gpuTiming&&y.timerExt?ff(d,y):null,Qt.gpuMs=nt?nt.results:null;let $=typeof wn.onContextRestored=="function";F.setLayers(tt,$?{...B||ke,restore:!0}:B),E.cls=F.classes,se=-1,ut++,E.frz[2]=0,E.frzTex=null,Nt++,ie=-1,oe=-1,Gt.gAlbedo=F.albedo,Gt.gAux=F.aux,Gt.gMat=F.mat,Gt.sun=C,Gt.gi=S,Gt.giDir=null,Gt.shafts=S,Ue=S,te=V.texture,gt=!1,re()}function re(){d.disable(d.BLEND),d.disable(d.DEPTH_TEST),d.disable(d.SCISSOR_TEST),d.disable(d.CULL_FACE),d.disable(d.STENCIL_TEST),d.depthMask(!1),d.colorMask(!0,!0,!0,!0),d.bindVertexArray(null),d.activeTexture(d.TEXTURE0)}let se=-1,en=96,sn=1,Mn=1,Sr=[.45,.95],We=new Float64Array(1),ha=new Uint32Array(We.buffer),Wt=(O,$)=>(We[0]=typeof $=="number"?$:$===!1?-1:$==null?-2:1,Math.imul(Math.imul(O^ha[0],16777619)^ha[1],16777619));function Re(){let O=N.shafts||ke,$=O.source||N.sky&&N.sky.glow||ke,lt=O.streak||ke,wt=N.well||ke,Ft=O.sources&&O.sources[0]||ke,Dt=O.dir||N.sun&&N.sun.dir||ke,me=O.origin||ke,Zt=O.color||ke,_t=2166136261^ut;_t=Wt(_t,O.enabled),_t=Wt(_t,O.intensity),_t=Wt(_t,O.decay),_t=Wt(_t,O.density),_t=Wt(_t,O.zNear),_t=Wt(_t,O.zFar),_t=Wt(_t,O.zFrame),_t=Wt(_t,O.occlusion),_t=Wt(_t,O.midOcclusion),_t=Wt(_t,O.softness),_t=Wt(_t,O.sourceDepth),_t=Wt(_t,O.farGain),_t=Wt(_t,O.glowWeight),_t=Wt(_t,O.skyLum),_t=Wt(_t,O.noise),_t=Wt(_t,O.mode==="radial"?1:0),_t=Wt(_t,$.x),_t=Wt(_t,$.y),_t=Wt(_t,$.radius),_t=Wt(_t,$.radiusY),_t=Wt(_t,$.power),_t=Wt(_t,Ft.worldX),_t=Wt(_t,Ft.x),_t=Wt(_t,Ft.y),_t=Wt(_t,Ft.radius),_t=Wt(_t,Ft.radiusY),_t=Wt(_t,Ft.weight),_t=Wt(_t,wt.x),_t=Wt(_t,wt.y),_t=Wt(_t,wt.parallax),_t=Wt(_t,Ft.worldY),_t=Wt(_t,Dt[0]),_t=Wt(_t,Dt[1]),_t=Wt(_t,me[0]),_t=Wt(_t,me[1]),_t=Wt(_t,Zt[0]),_t=Wt(_t,Zt[1]),_t=Wt(_t,Zt[2]),_t=Wt(_t,lt.scale),_t=Wt(_t,lt.count),_t=Wt(_t,lt.contrast),_t=Wt(_t,O.peak),_t=Wt(_t,O.peakNear),_t=Wt(_t,(O.peakRange||ke)[0]),_t=Wt(_t,(O.peakRange||ke)[1]);let Me=O.sources&&O.sources[1]||ke;return _t=Wt(_t,Me.worldX),_t=Wt(_t,Me.worldY),_t=Wt(_t,Me.x),_t=Wt(_t,Me.y),_t=Wt(_t,Me.radius),_t=Wt(_t,Me.radiusY),_t=Wt(_t,Me.weight),_t>>>0}let Ke=null,Ia=!1,ra=-1,mn=-1,He=-1,zn=0,Kn=-1,Ea=(O,$)=>{let lt=[];for(let wt=0;wt<O;wt+=$)lt.push(wt);return lt.push(O),lt},yo=(O,$)=>Math.round(O*$)>>1;function t1(O){let $=F.classes,lt=k.shafts,wt=lt.pass,Ft=zn>0&&Kn===ut;if(zn>0&&zn--,Ia||(He=ut),Ke&&(Ke.epoch!==ut||Ke.pass!==wt)&&(Ke=null,se=Re(),bt=N,jt=ut),!wt||lt.failed||Et.has("shafts")||$.far<0||!wt.canFreeze||!($.farPar[0]>0)||!($.farPar[1]>0)){Ke=null,ra=ut,E.frz[2]=0,E.frzTex=null,E.frzBand.fill(0);return}let Dt=Ke;if(!Dt){let Zn=$.farPar[0],va=$.farPar[1],ka=wt.outWidth,$n=wt.outHeight,cr=Math.max(1,Math.round(2/Zn)),fr=Math.max(1,Math.round(2/va)),as=Math.floor($.camRange[0]/cr),rs=Math.floor($.camRange[1]/fr),qc=as>0&&rs>0,r1=Math.max(1,Math.ceil((as+1)/(qc?16:en))),o1=Math.max(1,Math.ceil((rs+1)/(qc?10:en))),$c=[];for(let wo=0;wo<$.count;wo++)(wo===$.world||$.kind[wo]===1&&$.z[wo]>i.bgStart-.02)&&$c.push(wo);Dt={epoch:ut,pass:wt,ow:ka,oh:$n,bx:cr,by:fr,lx:Ea(as,r1),ly:Ea(rs,o1),ids:$c,camX1:as*cr,camY1:rs*fr,ys:[],at:0,slices:0,tier:q},mn!==ut&&(E.frz[2]=0,E.frzTex=null,E.frzBand.fill(0))}let{ow:me,oh:Zt,bx:_t,by:Me,lx:Ce,ly:gn,ids:Le,camX1:vn,camY1:ye}=Dt,qn=Ce.length*gn.length,ln=!(O>0)||Ia||Kt||ne||!Ft?qn:Math.min(qn,Dt.at+(O|0)),Nn=E.camF[0],ba=E.camF[1],Ko=E.camI[0],O0=E.camI[1],_a=!0,lr=!1;try{for(Ke||(Dt.ys=wt.freezeBegin(Le.map(Zn=>({w:me+yo(vn,$.px[Zn]),h:Zt+yo(ye,$.py[Zn])}))),Ke=Dt);Dt.at<ln&&_a;Dt.at++){let Zn=Dt.at%Ce.length,va=Dt.at/Ce.length|0,ka=Ce[Zn]*_t,$n=gn[va]*Me;if(E.camF[0]=ka,E.camF[1]=$n,E.camI[0]=ka,E.camI[1]=$n,F.render(E,null),It.gAlbedo=F.albedo,It.gAux=F.aux,It.env=N,It.time=0,It.dt=0,It.camera.x=ka,It.camera.y=$n,It.cameraF.x=ka,It.cameraF.y=$n,It.quality=Dt.tier,!(wt.render(It)instanceof WebGLTexture)){_a=!1;break}for(let fr=0;fr<Le.length;fr++)wt.freezeAdd(fr,yo(ka,$.px[Le[fr]]),yo($n,$.py[Le[fr]]));Dt.at===0&&It.shaftBeam&&E.frzBeam.set(It.shaftBeam)}if(Dt.slices++,_a&&Dt.at>=qn){let Zn=N.shafts||ke,va=[];for(let $n=0;$n<Le.length;$n++)va.push(Le[$n]===$.far?mt(Zn.peak,sn):mt(Zn.peakNear,Mn));let ka=Zn.peakRange||ke;wt.freezeEnd(va,mt(ka[0],Sr[0]),mt(ka[1],Sr[1])),E.frzBand.fill(0);for(let $n=0;$n<Le.length;$n++){let cr=Le[$n]*4;E.frzBand[cr]=Dt.ys[$n],E.frzBand[cr+1]=me+yo(vn,$.px[Le[$n]]),E.frzBand[cr+2]=Zt+yo(ye,$.py[Le[$n]]),E.frzBand[cr+3]=1}lr=!0}}catch(Zn){_a=!1,console.warn("[renderer] light freeze failed \u2014 the shafts pass runs per frame.",Zn)}if(E.camF[0]=Nn,E.camF[1]=ba,E.camI[0]=Ko,E.camI[1]=O0,It.quality=q,re(),_a&&!lr)return!0;if(Ke=null,ra=ut,!_a||!wt.frozenTexture){E.frz[2]=0,E.frzTex=null,E.frzBand.fill(0);return}E.frzTex=wt.frozenTexture,E.frz[0]=1/wt.frozenWidth,E.frz[1]=1/wt.frozenHeight,E.frz[2]=1,mn=ut,Qt.lightFreezes++,Qt.lightFreezeCams=qn}let x0=-1,Er=null,Zi=null,Hr=0,Qi=0,Ji=0,ts=0,Ic=-1,y0=0,es=!1,M0="",Oc=12,Go=64,za=new Int32Array(Oc*4),Qa=0,oa=new Int32Array(Go*4),Mo=new Int32Array(Go*4),Wo=new Int32Array(Go*4),zr=new Float32Array(Go*4),w0=0;function Nc(){Ho=w0;for(let O=0;O<Ho;O++){let $=O*4,lt=Math.floor(zr[$]-Ji),wt=Math.floor(zr[$+1]-ts);oa[$]=lt,oa[$+1]=wt,oa[$+2]=Math.ceil(zr[$]+zr[$+2]-Ji)-lt,oa[$+3]=Math.ceil(zr[$+1]+zr[$+3]-ts)-wt}}let Ho=0,g0=0;function e1(O,$,lt,wt,Ft){if(y0++,O!==M0||Qa<0)return;if(Qa>=Oc){Qa=-1;return}let Dt=Qa*4;za[Dt]=$|0,za[Dt+1]=lt|0,za[Dt+2]=wt|0,za[Dt+3]=Ft|0,Qa++}function Dc(O,$,lt,wt,Ft){let Dt=Er,me=O.albedo,Zt=O.aux,_t=Math.max(0,$),Me=Math.max(0,lt),Ce=Math.min(Hr,$+wt),gn=Math.min(Qi,lt+Ft);for(let Le=Me;Le<gn;Le++)for(let vn=_t,ye=(Le*Hr+_t)*4,qn=(Le*Hr+_t)*2;vn<Ce;vn++,ye+=4,qn+=2)Dt[qn]=Zt[ye],Dt[qn+1]=me[ye+3]}function Cc(O){let $=Er;for(let lt=0;lt<Ho;lt++){let wt=lt*4,Ft=Math.max(0,oa[wt]),Dt=Math.max(0,oa[wt+1]),me=Math.min(Hr,oa[wt]+oa[wt+2]),Zt=Math.min(Qi,oa[wt+1]+oa[wt+3]);for(let _t=Dt;_t<Zt;_t++)for(let Me=Ft,Ce=(_t*Hr+Ft)*2;Me<me;Me++,Ce+=2)$[Ce]=O,$[Ce+1]=255}Mo.set(oa),g0=Ho}function n1(){let O=k.sun,$=O.pass;if(!$||O.failed||typeof $.setCasterMap!="function")return;let lt=st(),wt=lt&&lt.albedo&&lt.aux?lt:null,Ft=wt?wt.width|0:0,Dt=wt?wt.height|0:0,me=Nt-Ic,Zt=y0,_t=es;if(Ic=Nt,y0=0,es=!1,!wt||!(Ft>0&&Dt>0)||wt.albedo.length<Ft*Dt*4||wt.aux.length<Ft*Dt*4){$.setCasterMap(null),Zi=null,Qa=0,M0="",g0=0;return}let Me=Ft*Dt,Ce=typeof $.objZByte=="number"?$.objZByte:108,gn=Zi===wt.albedo&&Hr===Ft&&Qi===Dt&&!!Er&&Qa>=0&&me===Zt&&typeof $.updateCasterMap=="function"&&$.hasCasterMap;try{if(gn){let Le=Er;for(let ye=0;ye<Qa;ye++)Dc(wt,za[ye*4],za[ye*4+1],za[ye*4+2],za[ye*4+3]);let vn=_t?g0:0;for(let ye=0;ye<vn;ye++)Dc(wt,Mo[ye*4],Mo[ye*4+1],Mo[ye*4+2],Mo[ye*4+3]);Wo.set(Mo),_t&&Nc(),Cc(Ce);for(let ye=0;ye<Qa;ye++)$.updateCasterMap(Le,Ft,za[ye*4],za[ye*4+1],za[ye*4+2],za[ye*4+3]);for(let ye=0;ye<vn;ye++)$.updateCasterMap(Le,Ft,Wo[ye*4],Wo[ye*4+1],Wo[ye*4+2],Wo[ye*4+3]);if(_t)for(let ye=0;ye<Ho;ye++)$.updateCasterMap(Le,Ft,oa[ye*4],oa[ye*4+1],oa[ye*4+2],oa[ye*4+3])}else{(!Er||Er.length<Me*2)&&(Er=new Uint8Array(Me*2)),Hr=Ft,Qi=Dt,Ji=wt.x||0,ts=wt.y||0,Zi=wt.albedo,M0=wt.name||"";let Le=wt.albedo,vn=wt.aux,ye=Er;for(let qn=0,xn=0,ln=0;qn<Me;qn++,xn+=4,ln+=2)ye[ln]=vn[xn],ye[ln+1]=Le[xn+3];Nc(),Cc(Ce),$.setCasterMap(ye,Ft,Dt,Ji,ts)}}catch(Le){console.warn("[renderer] world-space shadow mask failed \u2014 the sun pass marches the screen.",Le);try{$.setCasterMap(null)}catch{}Zi=null}Qa=0,re()}let b0=["gbuffer","extract","sun","gi","shafts","composite","fx","bloom","lut","ui","present"],_0=0,v0=1,k0=2,A0=3,T0=4,S0=5,E0=6,z0=7,L0=8,F0=9,R0=10,La=new Float64Array(b0.length),Vo=!1,I0=16;function Oa(O){nt&&nt.begin(b0[O]),Vo&&(j[I]=performance.now())}function Na(O){if(Vo&&(La[O]=performance.now()-j[I]),nt&&nt.end(),b){let $=d.getError();$!==d.NO_ERROR&&$!==d.CONTEXT_LOST_WEBGL&&(Qt.glErrors++,Sn.has(O)||(Sn.add(O),console.error(`[renderer] GL error 0x${$.toString(16)} after pass "${b0[O]}"`)))}}function ns(O,$){let lt=O.white?C:S;if(!O.pass||O.failed||Et.has(O.name))return lt;let wt=lt;try{let Ft=$?O.pass.render(It,$):O.pass.render(It);if(!(Ft instanceof WebGLTexture))throw new Error("render() did not return a WebGLTexture");wt=Ft}catch(Ft){O.failed=!0,yn(),console.warn(`[renderer] ${O.name} pass failed \u2014 disabled, using a neutral texture.`,Ft)}return re(),wt}let Yo=null;if(p&&typeof ResizeObserver<"u"){Yo=new ResizeObserver(O=>{let $=O[O.length-1],lt=$.devicePixelContentBoxSize;if(lt&&lt[0])kt=lt[0].inlineSize,ht=lt[0].blockSize;else{let wt=window.devicePixelRatio||1,Ft=$.contentBoxSize&&$.contentBoxSize[0];kt=Math.round((Ft?Ft.inlineSize:$.contentRect.width)*wt),ht=Math.round((Ft?Ft.blockSize:$.contentRect.height)*wt)}});try{Yo.observe(t,{box:"device-pixel-content-box"})}catch{Yo.observe(t)}}function a1(){if(!p)return;let O=kt,$=ht;if(!(O>0&&$>0)){let lt=typeof window<"u"&&window.devicePixelRatio||1;O=Math.round((t.clientWidth||0)*lt),$=Math.round((t.clientHeight||0)*lt)}O>0&&$>0&&(t.width!==O||t.height!==$)&&(t.width=O,t.height=$)}let Pc=O=>{O.preventDefault(),ot=!0,Qt.contextLost=!0,X=!1},Uc=()=>{try{let O=performance.now();Jt(),ot=!1,Qt.contextLost=!1;let $=performance.now();typeof wn.onContextRestored=="function"&&wn.onContextRestored(),Qt.restoreMs[0]=$-O,Qt.restoreMs[1]=performance.now()-$}catch(O){console.error("[renderer] could not rebuild GL resources after context restore",O)}};t.addEventListener("webglcontextlost",Pc),t.addEventListener("webglcontextrestored",Uc);function Bc(O,$){let lt=F.classes;switch(O){case"final":return W.render(te,Ue,Gt.gAux,E,lt,!0,$,Gt.gAlbedo);case"prelut":return W.render(te,Ue,Gt.gAux,E,lt,!1,$,Gt.gAlbedo);case"albedo":case"depth":case"normal":case"emissive":case"occluder":return W.renderDebug(O,Gt.gAlbedo,Gt.gAux,Gt.gAlbedo,lt,1,$);case"scene":return W.renderDebug("scene",Gt.gAlbedo,Gt.gAux,G.texture,lt,1,$);case"sun":return W.renderDebug("sun",Gt.gAlbedo,Gt.gAux,Gt.sun,lt,1,$);case"shadow":return W.renderDebug("shadow",Gt.gAlbedo,Gt.gAux,Gt.sun,lt,1,$);case"material":case"occlusion":return W.renderDebug(O,Gt.gAlbedo,Gt.gAux,Gt.gMat,lt,1,$);case"gi":return W.renderDebug("gi",Gt.gAlbedo,Gt.gAux,Gt.gi,lt,2,$);case"shafts":return W.renderDebug("shafts",Gt.gAlbedo,Gt.gAux,Gt.shafts,lt,2,$);case"bloom":return W.renderDebug("linear",Gt.gAlbedo,Gt.gAux,Ue,lt,1,$);case"hdr":return W.renderDebug("linear",Gt.gAlbedo,Gt.gAux,te,lt,1,$);case"fog":case"light":case"lightstops":case"haze":{let wt=V.render(Gt,E,O==="fog"?yi.fog:O==="haze"?yi.haze:yi.light,V.scratch);return O==="light"?W.renderDebug("lightHatch",Gt.gAlbedo,Gt.gAux,wt,lt,.5,$):O==="lightstops"?W.renderDebug("lightStops",Gt.gAlbedo,Gt.gAux,wt,lt,1,$):W.renderDebug("linear",Gt.gAlbedo,Gt.gAux,wt,lt,O==="haze"?2:1,$)}default:return jn.has(O)||(jn.add(O),console.warn(`[renderer] unknown debugView "${O}" \u2014 showing final`)),W.render(te,Ue,Gt.gAux,E,lt,!0,$,Gt.gAlbedo)}}let jc=O=>O==="final"||O==="prelut"||!ah.includes(O),Xc=null,wn={canvas:t,get gl(){return d},get caps(){return y},width:n,height:r,bufWidth:a,bufHeight:o,depth:i,batch:x,fx:T,ui:U,debugView:"final",stats:Qt,ctx:It,camera:{x:0,y:0},time:0,get quality(){return q},get layout(){return D.layout},setEnvironment(O){N=O||ke},get environment(){return N},frameLights(){let O=["pool","point","spark","glow"],$=[];for(let lt=0;lt<xe;lt++){let wt=Yt[lt];$.push({name:wt.name,x:wt.x,y:wt.y,radius:wt.radius,kind:O[wt.kind]||"pool",intensity:wt.intensity,color:[wt.color[0],wt.color[1],wt.color[2]]})}return $},setLayers(O,$){tt=O||[],B=$,dt.length=0,L.clear(),rt=0,Ut=!1;let lt=E.playExt;lt[0]=lt[1]=Br,lt[2]=lt[3]=-Br;for(let Dt of tt){let me=Dt&&Dt.parallax,Zt=Dt?Dt.width|0:0,_t=Dt?Dt.height|0:0;if(!Dt||me&&(me[0]!==1||me[1]!==1)||Zt<=0||_t<=0)continue;let Me=Dt.x|0,Ce=Dt.y|0;Me<lt[0]&&(lt[0]=Me),Ce<lt[1]&&(lt[1]=Ce),Me+Zt-1>lt[2]&&(lt[2]=Me+Zt-1),Ce+_t-1>lt[3]&&(lt[3]=Ce+_t-1)}lt[2]<lt[0]&&(lt[0]=lt[1]=-Br,lt[2]=lt[3]=Br);for(let Dt of tt)!Dt||!Dt.aux||!Dt.albedo||!Dt.parallax||Dt.parallax[0]!==1||Dt.parallax[1]!==1||$&&$.keep&&$.keep.indexOf(Dt.name)<0||dt.push(Dt);let wt=$&&$.keep?$.keep:null,Ft=tt.length!==at.length;for(let Dt=0;Dt<tt.length&&!Ft;Dt++){let me=tt[Dt],Zt=at[Dt];(!me||me!==Zt&&me.albedo!==Zt)&&(Ft=!0)}at.length=0;for(let Dt=0;Dt<tt.length;Dt++){let me=tt[Dt];at.push(me?!wt||wt.indexOf(me.name)>=0?me.albedo:me:null)}ot||F.setLayers(tt,$),Nt++,Ft&&(ut++,E.darkEnv=null),Ft?(_n(),Yn()):Mt(0,0,0,0),Bt=!1},get layersPending(){return ot?0:F.pending},get layerStats(){return F.stats},updateLayerRect(O,$,lt,wt,Ft){if(ot)return!1;e1(O,$,lt,wt,Ft);let Dt=st();return Dt&&Dt.name===O&&Mt($,lt,wt,Ft),Nt++,F.updateLayerRect(O,$,lt,wt,Ft)},setScreenShake(O,$){zt[0]=+O||0,zt[1]=+$||0},setZoom(O,$,lt){D.setZoom(O,$,lt)},get zoom(){return D.zoom},setDarkMap(O,$,lt,wt){let Ft=E.darkMap;if(O|=0,$|=0,!lt||!(O>0&&$>0)||lt.length<O*$)return wn.clearDarkMap(),!1;let Dt=O*$,me=0;for(let Zt=0;Zt<Dt;Zt++)me+=lt[Zt];return Ft.cols=O,Ft.rows=$,Ft.data=lt,Ft.x=wt?mt(wt.x,0):0,Ft.y=wt?mt(wt.y,0):0,Ft.tile=wt?Math.max(1,mt(wt.tile,8)):8,Ft.mean=me/(255*Dt),Ft.on=!0,Ft.version++,Bt=!1,!0},clearDarkMap(){let O=E.darkMap;!O.on&&!O.data||(O.on=!1,O.data=null,O.mean=1,O.version++,Bt=!1)},get darkMap(){return E.darkMap.on?E.darkMap:null},setCasterRects(O,$){let lt=O?Math.max(0,Math.min(Go,Math.min($===void 0?1/0:$|0,O.length/4|0))):0,wt=lt===w0;for(let Ft=0;Ft<lt*4&&wt;Ft++)zr[Ft]!==Math.fround(+O[Ft])&&(wt=!1);if(wt)return lt;for(let Ft=0;Ft<lt*4;Ft++)zr[Ft]=+O[Ft];return w0=lt,es=!0,Bt=!1,lt},onContextRestored:null,begin(O,$){E.camF[0]=+O.x||0,E.camF[1]=+O.y||0,E.camI[0]=Math.floor(E.camF[0]),E.camI[1]=Math.floor(E.camF[1]),j[z]=j[Q],j[Q]=$!==void 0?$:(performance.now()-St)/1e3,E.time[0]=j[Q],wn.camera.x=E.camF[0],wn.camera.y=E.camF[1],wn.time=j[Q],It.camera.x=E.camI[0],It.camera.y=E.camI[1],It.cameraF.x=E.camF[0],It.cameraF.y=E.camF[1],It.time=j[Q],It.dt=j[Q]-j[z],x.clear().resetStyle(),T.clear().resetStyle(),U.clear(),xe=0,X=!0},addLight(O){if(xe>=Es)return;let $=Yt[xe];$||($=Yt[xe]={x:0,y:0,color:new Float32Array(3),intensity:1,radius:64,kind:0,soft:!1,aspect:1,gi:1,important:!1,name:""},he[xe]={x:0,y:0,color:$.color,intensity:1,radius:64,kind:0,soft:!1,aspect:1,gi:1,important:!1,name:""}),$.important=!!O.important,$.name=typeof O.name=="string"?O.name:"",$.x=O.x,$.y=O.y,$.intensity=mt(O.intensity,1),$.radius=mt(O.radius,64*Ve(n,r)),$.soft=!!O.soft,$.aspect=Math.min(8,Math.max(.125,mt(O.aspect,1))),$.gi=Math.min(4,Math.max(0,mt(O.gi,1)));let lt=O.kind;$.kind=lt==="point"||lt===1?1:lt==="spark"||lt===2?2:lt==="glow"||lt===3?3:0,Un($.color,O.color,1,1,1),xe++},end(){if(!X||ot||d.isContextLost()){X=!1;return}X=!1,Bt=!1,wn._frame(),Tr()},_frame(){Vo=Tt&&(I0<=1||Qt.frame%I0===0),Vo&&(j[P]=performance.now());let O=E.camI[0],$=E.camI[1];a1(),Ds(N,E,It,n,r),re();let lt=0,wt=!1;F.pending===0?(ua()&&(Xe(),wt=!0),x0!==Nt&&(wt=!0),(x0!==Nt||es)&&(x0=Nt,n1())):(E.frz[2]=0,se=-1),vt(Kt||ne,wt),Oa(_0),lt+=F.render(E,x),Na(_0);for(let xn=0;xn<xe;xn++){let ln=Yt[xn],Nn=he[xn];Nn.x=ln.x-O+Ur,Nn.y=ln.y-$+Ur,Nn.intensity=ln.intensity,Nn.radius=ln.radius,Nn.kind=ln.kind,Nn.soft=ln.soft,Nn.aspect=ln.aspect,Nn.gi=ln.gi,Nn.important=ln.important,Nn.name=ln.name}for(it(),J(),Ct(),on(),ue.length>xe&&(ue.length=xe);ue.length<xe;)ue.push(he[ue.length]);Oa(v0);let Ft=!!k.gi.pass&&!k.gi.failed&&!Et.has("gi"),Dt=Ft&&q!=="low"&&(typeof k.gi.pass.wantsGuard!="function"||k.gi.pass.wantsGuard(q))?ct:0,me=0;if(Dt>0){lt+=F.renderWide(E,x,Dt);let xn=F.wideTarget;(!Lt||Lt.target.width!==a+2*Dt)&&(Lt&&Lt.dispose(),Lt=zs(d,y,{width:a+2*Dt,height:o+2*Dt})),lt+=Lt.render(xn.tex[0],xn.tex[1],E,he,xe,Dt),G.copyFrom(Lt.target,Dt),me=Lt.lightsDrawn,It.sceneWide=Lt.texture,It.gAlbedoWide=xn.tex[0],It.guard=Dt}else{let xn=q==="low"&&Ft&&typeof k.gi.pass.lowPool=="function"&&k.gi.pass.lowPool();lt+=G.render(Gt.gAlbedo,Gt.gAux,E,he,xn?0:xe),me=xn?xe:G.lightsDrawn,It.sceneWide=null,It.gAlbedoWide=null,It.guard=0}Na(v0);let Zt=2166136261,_t=2166136261;Zt=Math.imul(Zt^O,16777619),Zt=Math.imul(Zt^$,16777619),Zt=Math.imul(Zt^Nt,16777619),Zt=Math.imul(Zt^Dt,16777619),Zt=Math.imul(Zt^F.scrollHash(E.camF),16777619),Zt=Math.imul(Zt^x.hash(),16777619),K[0]=E.gain[0],K[1]=E.gain[1],K[2]=E.lightGain,K[3]=xe;for(let xn=0;xn<8;xn++)Zt=Math.imul(Zt^ee[xn],16777619);for(let xn=0;xn<xe;xn++){let ln=he[xn];K[0]=ln.x,K[1]=ln.y,K[2]=ln.radius,K[3]=ln.intensity>0?1:0;for(let ba=0;ba<8;ba++)Zt=Math.imul(Zt^ee[ba],16777619);let Nn=ln.intensity*(ln.gi??1)*(ln.soft?-1:1);K[0]=ln.color[0]*Nn,K[1]=ln.color[1]*Nn,K[2]=ln.color[2]*Nn;for(let ba=0;ba<6;ba++)_t=Math.imul(_t^ee[ba],16777619)}Zt&=1073741823,_t&=1073741823,It.fieldStatic=!ne&&Zt===ie,It.sceneStatic=It.fieldStatic&&_t===oe,ie=Zt,oe=_t,It.sceneEmpty=!ne&&me===0&&!x.hasEmissive&&!F.emissiveInView(E.camF,Dt),It.giFull=Kt,It.gAlbedo=Gt.gAlbedo,It.gAux=Gt.gAux,It.scene=G.texture,It.env=N,It.time=j[Q],It.dt=j[Q]-j[z],It.frame=Qt.frame,It.camera.x=O,It.camera.y=$,It.cameraF.x=E.camF[0],It.cameraF.y=E.camF[1],It.quality=q,Oa(k0),Gt.sun=ns(k.sun),Na(k0),It.sunTex=Gt.sun,Oa(A0),Gt.gi=ns(k.gi),Na(A0),It.giTex=Gt.gi;let Me=k.gi.pass&&!k.gi.failed?k.gi.pass.directionTex:null;Gt.giDir=Me instanceof WebGLTexture?Me:null;let Ce=k.gi.pass&&!k.gi.failed&&Gt.gi!==S?k.gi.pass.encoding:null;Gt.giRange=Ce&&Ce.type==="sqrt"?Ce.range|0:0,Oa(T0);let gn=E.frz[2]>.5&&!!E.frzTex&&!Et.has("shafts"),Le=k.shafts.pass,vn=de||F.classes.far<0||!Le||!Le.canFreeze;Gt.shafts=gn?E.frzTex:vn?ns(k.shafts):S,Gt.frozen=gn,Na(T0),It.shaftsTex=Gt.shafts,Oa(S0),Gt.matOn=F.hasMat||ms()>1,Gt.matOn&&pn(N),te=V.render(Gt,E),lt++,Na(S0),Oa(E0),Gt.dark=V.dark,Gt.matTab=Gt.matOn?V.materials:null,T.flush(V.target,Gt,E)>0&&lt++,Na(E0),Oa(z0),Ue=q==="low"&&!qt?S:ns(k.bloom,te),Na(z0),Oa(L0);let ye=Bc(wn.debugView,W.target);lt++,Na(L0),Oa(F0),U.flush()>0&&lt++,Na(F0),Oa(R0),D.render(ye,jc(wn.debugView)?U.target.tex[0]:null,F.classes,d.drawingBufferWidth,d.drawingBufferHeight,Ot,m,M,zt),lt++,Na(R0);let qn=k.gi.pass;Qt.giSkipped=qn&&!k.gi.failed&&!Et.has("gi")&&qn.debug?qn.debug.stats.skipped:"none",nt&&nt.poll(),gt=!0,Qt.frame++,Qt.drawCalls=lt,Qt.batchInstances=x.lastCount,Qt.fxInstances=T.lastCount,Qt.uiInstances=U.lastCount,Qt.instances=x.lastCount+T.lastCount+U.lastCount,Qt.lights=xe,Qt.points=V.pointStats.used,Qt.pointCandidates=V.pointStats.candidates,Qt.lightBudget=V.pointStats,Qt.gpuBytes=sf(d),Qt.scale=D.layout.scale,Vo&&(be.gbuffer=La[_0],be.extract=La[v0],be.sun=La[k0],be.gi=La[A0],be.shafts=La[T0],be.composite=La[S0],be.fx=La[E0],be.bloom=La[z0],be.lut=La[L0],be.ui=La[F0],be.present=La[R0],be.total=performance.now()-j[P])},capture(O){let $=new Uint8Array(n*r*4);if(ot||!gt)return{width:n,height:r,data:$};let lt=O??wn.debugView;re();let wt=lt===wn.debugView?W.texture:Bc(lt,W.scratch);return Z||(Z=we(d,{width:n,height:r,attachments:[{}]})),D.compose(wt,jc(lt)?U.target.tex[0]:null,F.classes,Z),d.readPixels(0,0,n,r,d.RGBA,d.UNSIGNED_BYTE,$),d.bindFramebuffer(d.FRAMEBUFFER,null),{width:n,height:r,data:$}},captureDataURL(O,$=1){return wn.captureSettle&&!Bt&&!ot&&gt&&!d.isContextLost()&&wn.settle(),fh(wn.capture(O),$,Xc||(Xc=document.createElement("canvas")))},setQuality(O){Ht.set(!1),Xn(O)},setAutoQuality(O){if(!O){Ht.set(!1);return}Ht.set(O,performance.now());let $=Pt.indexOf(q);y&&y.software&&$>Ht.floorIndex?Wr(Pt[Ht.floorIndex],"software"):$<Ht.floorIndex?Xn(Pt[Ht.floorIndex]):$>Ht.ceilIndex&&Xn(Pt[Ht.ceilIndex]),Qt.autoTier=q},get autoQuality(){return Ht.on?Ht.info(q):null},noteHidden(){Ht.hidden()},onAutoQuality:null,captureSettle:!0,get shaftMarch(){return de},set shaftMarch(O){de=!!O,se=-1},get lowBloom(){return qt},set lowBloom(O){qt=!!O},get skyPending(){return tn&&Oe<Ne},finishSky(){return ot||!F||d.isContextLost()||F.pending>0?!1:(Ds(N,E,It,n,r),vt(!0),!!It.skyMap)},get skyMapEnabled(){return Fe},set skyMapEnabled(O){Fe=!!O,ve=-1,ie=-1,oe=-1,Bt=!1},get scrollClasses(){return ot||!F?[]:F.scrollClasses()},get lightPending(){return zn=3,Kn=ut,$t||!ot&&!!F&&(F.pending>0||ra!==ut)},finishLight(){if(ot||!F||d.isContextLost()||F.pending>0||He!==ut)return!1;if(Ds(N,E,It,n,r),re(),$t||ua()){Ia=!0;try{Xe()}finally{Ia=!1}re()}return!$t},get freezeQuality(){return q},setPassEnabled(O,$){let lt=k[O];if(!lt)return!1;let wt=!!lt.pass&&!lt.failed&&!Et.has(O);return $?(Et.delete(O),!lt.pass&&!lt.failed&&!ot&&Hn(lt,!0)):Et.add(O),(!!lt.pass&&!lt.failed&&!Et.has(O))===wt||(ie=-1,oe=-1,Bt=!1,O==="shafts"&&(se=-1,E.frz[2]=0),O==="gi"&&(ve=-1),yn()),!0},passEnabled(O){let $=k[O];return!!$&&!!$.pass&&!$.failed&&!Et.has(O)},passObject(O){let $=k[O];return $&&$.pass&&!$.failed?$.pass:null},bench(O){let $=Math.max(2,(O&&O.frames||40)&-2),lt=Math.max(1,O&&O.rounds||3),wt=["gi","sun","shafts","bloom"],Ft={frames:$,rounds:lt,quality:q,guard:ct,total:0,base:0,gi:0,sun:0,shafts:0,bloom:0};if(ot||d.isContextLost())return Ft;let Dt=wt.map(Me=>Et.has(Me)),me=()=>{wt.forEach((Me,Ce)=>{Dt[Ce]?Et.add(Me):Et.delete(Me)})},Zt=new Float64Array(wt.length+2).fill(1/0);ne=!0;try{for(let Me=0;Me<lt;Me++){me(),Zt[0]=Math.min(Zt[0],aa($));for(let Ce=0;Ce<wt.length;Ce++)me(),Et.add(wt[Ce]),Zt[1+Ce]=Math.min(Zt[1+Ce],aa($));for(let Ce of wt)Et.add(Ce);Zt[wt.length+1]=Math.min(Zt[wt.length+1],aa($))}}finally{me(),ne=!1,ie=-1,oe=-1}let _t=Me=>Math.round(Me*1e3)/1e3;return Ft.total=_t(Zt[0]),Ft.base=_t(Zt[wt.length+1]),Ft.gi=_t(Zt[0]-Zt[1]),Ft.sun=_t(Zt[0]-Zt[2]),Ft.shafts=_t(Zt[0]-Zt[3]),Ft.bloom=_t(Zt[0]-Zt[4]),Ft},async calibrate(O){let $=O&&O.budgetMs||8,lt=Math.max(2,(O&&O.frames||24)&-2),wt=O&&O.gapMs!=null?Math.max(0,+O.gapMs||0):60,Ft=O&&O.tiers||["high","med","low"],Dt=q,me={budgetMs:$,pick:Dt};if(ot||d.isContextLost()||!Ft.length)return Dt;let Zt=Ft[Ft.length-1],_t=!!(y&&y.software)&&!(O&&O.measure===!0);_t&&(me.software=!0),ne=!0;try{for(let Ce of _t?[]:Ft){Xn(Ce),wn._frame(),fn();let gn=performance.now();wn._frame(),fn();let Le=performance.now()-gn;if(Le<$*6&&(Le=aa(4)),Le<$*4){Le=1/0;for(let vn=0;vn<3&&(Le=Math.min(Le,aa(lt)),!(Le<$*.6||ot||d.isContextLost()));vn++)ne=!1,await new Promise(ye=>setTimeout(ye,wt)),ne=!0}if(me[Ce]=Math.round(Le*100)/100,Le<$){Zt=Ce;break}if(ot||d.isContextLost())break}}finally{ne=!1,ie=-1,oe=-1}me.pick=Zt,Qt.calibration=me;let Me=!(O&&O.apply===!1);return Xn(Me?Zt:Dt),Me&&O&&O.auto?wn.setAutoQuality({floor:Ft[Ft.length-1],ceil:Ft[0]}):Me&&Ht.set(!1),Zt},settle(O=8,$=!0){if(ot||d.isContextLost())return 0;$&&_n(),Kt=!0;try{for(let lt=0;lt<O;lt++)wn._frame()}finally{Kt=!1}return Bt=O>=8&&$,O},setGuardBand(O){ct=Math.max(0,Math.min(128,O|0)),ct===0&&!ot&&(F.freeWide(),Lt&&(Lt.dispose(),Lt=null)),ie=-1,oe=-1},get guardBand(){return ct},setProfile(O,$){Tt=!!O,$!==void 0&&(I0=Math.max(1,$|0))},setScale(O){Ot=O>0?O:0},preloadPalette(O,$){let lt=()=>{if(ot)return;let wt=W.resolve(O);wt&&(Qt.lutBuildMs=wt.buildMs)};if($&&$.async)return Tf(O,$).then(lt);lt()},clientToView(O,$){let lt=t.getBoundingClientRect(),wt=D.layout,Ft=lt.width>0?t.width/lt.width:1,Dt=lt.height>0?t.height/lt.height:1;return{x:((O-lt.left)*Ft-wt.x)/wt.scale,y:(($-lt.top)*Dt-wt.y)/wt.scale}},get contextLost(){return ot},dispose(){if(t.removeEventListener("webglcontextlost",Pc),t.removeEventListener("webglcontextrestored",Uc),Yo&&Yo.disconnect(),!ot){for(let O of["sun","gi","shafts","bloom"]){let $=k[O];if($.pass&&typeof $.pass.dispose=="function")try{$.pass.dispose()}catch{}}x.dispose(),T.dispose(),U.dispose(),F.dispose(),G.dispose(),V.dispose(),W.dispose(),D.dispose(),Lt&&Lt.dispose(),ae&&(ae.dispose(),ae=null),nt&&typeof nt.dispose=="function"&&nt.dispose(),Z&&Z.dispose(),d.deleteTexture(C),d.deleteTexture(S)}}};return Jt(),wn}function fh(t,e=1,n){let r=n||document.createElement("canvas"),a=Math.max(1,Math.round(e));if(r.width=t.width,r.height=t.height,r.getContext("2d").putImageData(new ImageData(new Uint8ClampedArray(t.data.buffer,t.data.byteOffset,t.data.length),t.width,t.height),0,0),a===1)return r.toDataURL("image/png");let s=document.createElement("canvas");s.width=t.width*a,s.height=t.height*a;let i=s.getContext("2d");return i.imageSmoothingEnabled=!1,i.drawImage(r,0,0,s.width,s.height),s.toDataURL("image/png")}var Ur,Br,th,eh,nh,ah,rh,Cs,Bm,Xm,mt,Un,ke,oh,qm,$m,ih,Ns,ki,Zu,Qu,Ju,Gm,lh,ch,Ll=Qe(()=>{Qn();Jn();zo();el();cn();Qr();dr();$f();ol();nl();cl();du();Dr();fe();ml();gu();bl();kl();Yu();Tl();zl();Dr();Ur=1,Br=1<<29,th=640,eh=360,nh=48,ah=Object.freeze(["final","prelut","albedo","depth","normal","emissive","occluder","scene","sun","gi","shafts","fog","light","lightstops","hdr","bloom","haze","material","occlusion","shadow"]),rh=Object.freeze(["sun","gi","shafts","bloom"]),Cs={sun:gl,gi:Is,shafts:Al,bloom:El},Bm={sun:!0,gi:!1,shafts:!1,bloom:!1};Xm=t=>Cs[t]??null,mt=(t,e)=>typeof t=="number"&&t===t?t:e,Un=(t,e,n,r,a)=>{e&&e.length>=3?(t[0]=e[0],t[1]=e[1],t[2]=e[2]):(t[0]=n,t[1]=r,t[2]=a)},ke=Object.freeze({}),oh=.5,qm=Object.freeze([.2,.2,.2]),$m=Object.freeze([1,1,1]),ih=.5,Ns=Object.freeze({width:2,minThick:10,solid:.3}),ki=t=>.2126*t[0]+.7152*t[1]+.0722*t[2],Zu=!1;Qu=[.635,.32,.15],Ju=[1.1,.42,.15],Gm=.55,lh=.85,ch=4});var D0={version:1,size:[240,480],scene:[240,480],start:[.5,.92],seed:1,tones:"local",source:{kind:"brief"},palette:{colors:[197662,659245,1317693,2107465,3028565,7563333,11707772,16115384,16775373,16775376,461865,1317949,2305106,3423843,4673908,1380139,2564161,3814232,5130348,6512e3,6291462,8912928,11739962,13979996,16218752,1382436,2632763,4014418,5527656,7040895,725290,1778239,2897238,4213097,5529213,922937,2107987,3358830,4872324,6516891,4004871,6042911,8212792,10186840,12226682,2100505,3481132,4862016,6178132,7559785,6684689,9643823,12733006,15300214,16753055,7287552,10706176,14256683,16760173,16771231,4399872,6701082,9068342,11305563,13543042,18238,28516,3512716,7127990,10481633,7677440,11095808,14711327,16755811,16769181,330016,988720,1844290,2831184,3883871,396324,1186359,2107978,3226458,4344938],ramps:{r1:[197662,659245,1317693,2107465,3028565],r2:[7563333,11707772,16115384,16775373,16775376],r3:[461865,1317949,2305106,3423843,4673908],r4:[1380139,2564161,3814232,5130348,6512e3],r5:[6291462,8912928,11739962,13979996,16218752],r6:[1382436,2632763,4014418,5527656,7040895],r7:[725290,1778239,2897238,4213097,5529213],r8:[922937,2107987,3358830,4872324,6516891],r9:[4004871,6042911,8212792,10186840,12226682],r10:[2100505,3481132,4862016,6178132,7559785],r11:[6684689,9643823,12733006,15300214,16753055],r12:[7287552,10706176,14256683,16760173,16771231],r13:[4399872,6701082,9068342,11305563,13543042],r14:[18238,28516,3512716,7127990,10481633],r15:[7677440,11095808,14711327,16755811,16769181],r16:[330016,988720,1844290,2831184,3883871],r17:[396324,1186359,2107978,3226458,4344938]}},planes:[{name:"fore",depth:-1,value:[19,37]},{name:"play",depth:0,value:[26,78]},{name:"mid",depth:.5,value:[27,58]},{name:"far",depth:1,value:[23,39]},{name:"sky",depth:1,value:[16,100]}],shapes:[{id:"night-sky",plane:"sky",role:"mass",shape:{box:[0,0,1,.1333]},form:{kind:"flat"},material:{ramp:"r1",body:2,pattern:{cell:.03,kind:"marks"},cast:"none"},tone:1317693},{id:"moon",plane:"sky",role:"accent",shape:{box:[.8167,.0167,.0917,.0458],kind:"ellipse"},form:{kind:"flat"},material:{ramp:"r2",body:2,emis:110,cast:"none"},tone:16115384},{id:"far-roofs",plane:"far",role:"mass",shape:{box:[0,.05,1,.175],edge:{kind:"step",amp:.04,cell:.09}},form:{kind:"relief"},material:{ramp:"r3",body:2,cast:"none"},tone:2305106},{id:"far-tower0",plane:"far",role:"mass",shape:{box:[.0333,.0125,.125,.2292]},form:{kind:"relief"},material:{ramp:"r3",body:2,pattern:{cell:.03,kind:"panels"},cast:"none"},tone:2305106,group:"fartower"},{id:"far-tower1",plane:"far",role:"mass",shape:{box:[.4333,.0125,.1083,.2292]},form:{kind:"relief"},material:{ramp:"r3",body:2,pattern:{cell:.03,kind:"panels"},cast:"none"},tone:2305106,group:"fartower"},{id:"far-tower2",plane:"far",role:"mass",shape:{box:[.825,.0125,.1417,.2292]},form:{kind:"relief"},material:{ramp:"r3",body:2,pattern:{cell:.03,kind:"panels"},cast:"none"},tone:2305106,group:"fartower"},{id:"mid-left",plane:"mid",role:"mass",shape:{box:[0,.1333,.3083,.8667]},form:{kind:"relief"},material:{ramp:"r4",body:2,pattern:{cell:.05,kind:"courses"},cast:"none"},tone:3814232,group:"midb"},{id:"mid-right",plane:"mid",role:"mass",shape:{box:[.6917,.1333,.3083,.8667]},form:{kind:"relief"},material:{ramp:"r4",body:2,pattern:{cell:.05,kind:"courses"},cast:"none"},tone:3814232,group:"midb"},{id:"arch-sign",plane:"mid",role:"accent",shape:{box:[.26666666666666666,.075,.4666666666666667,.0625]},form:{kind:"flat"},material:{ramp:"r5",body:2,pattern:{cell:.04,kind:"marks"},emis:55,cast:"none"},tone:11739962},{id:"arch-post-l",plane:"mid",role:"mass",shape:{box:[.25,.12916666666666668,.025,.125]},form:{kind:"round",of:"cylinder"},material:{ramp:"r4",body:2,cast:"none"},tone:3814232,group:"midb"},{id:"arch-post-r",plane:"mid",role:"mass",shape:{box:[.725,.12916666666666668,.025,.125]},form:{kind:"round",of:"cylinder"},material:{ramp:"r4",body:2,cast:"none"},tone:3814232,group:"midb"},{id:"ground",plane:"play",role:"mass",shape:{box:[0,.8917,1,.1083]},form:{kind:"flat"},material:{ramp:"r6",body:2,pattern:{cell:.09,kind:"courses"},light:{reflect:.4,gloss:.65},cast:"form"},tone:4014418},{id:"aisle",plane:"play",role:"mass",shape:{box:[.2917,.1208,.4167,.8792]},form:{kind:"flat"},material:{ramp:"r7",body:2,pattern:{cell:.07,kind:"courses"},light:{reflect:.75,gloss:.9},cast:"none"},tone:2897238},{id:"puddle0",plane:"play",role:"accent",shape:{box:[.3833,.3125,.1833,.0292],kind:"ellipse"},form:{kind:"flat"},material:{ramp:"r8",body:2,light:{reflect:.85,gloss:.95},cast:"form"},tone:3358830},{id:"puddle1",plane:"play",role:"accent",shape:{box:[.4333,.625,.2167,.0292],kind:"ellipse"},form:{kind:"flat"},material:{ramp:"r8",body:2,light:{reflect:.85,gloss:.95},cast:"form"},tone:3358830},{id:"puddle2",plane:"play",role:"accent",shape:{box:[.3667,.8667,.1667,.0292],kind:"ellipse"},form:{kind:"flat"},material:{ramp:"r8",body:2,light:{reflect:.85,gloss:.95},cast:"form"},tone:3358830},{id:"stall0-body",plane:"play",role:"mass",shape:{box:[.0167,.1208,.2667,.15]},form:{kind:"relief"},material:{ramp:"r9",body:2,pattern:{kind:"boards",cell:.03},cast:"form"},tone:8212792,group:"stallbody0"},{id:"stall0-open",plane:"play",role:"opening",shape:{box:[.0417,.15,.2167,.0708]},form:{kind:"flat"},material:{ramp:"r10",body:2,pattern:{kind:"panels",cell:.03},cast:"none"},tone:4862016,group:"stallopen"},{id:"stall0-awning",plane:"play",role:"mass",shape:{box:[.0042,.0917,.2917,.0354]},form:{kind:"plane",pitch:42,ridged:{along:"u",period:.035,profile:"step"}},material:{ramp:"r11",body:2,pattern:{kind:"boards",cell:.03},cast:"form"},tone:12733006,group:"awning0"},{id:"stall0-sign",plane:"play",role:"accent",shape:{box:[.0458,.0625,.2083,.0271]},form:{kind:"flat"},material:{ramp:"r12",body:2,pattern:{cell:.03,kind:"marks"},emis:60,cast:"none"},tone:14256683,group:"stallsign"},{id:"stall0-counter",plane:"play",role:"mass",shape:{box:[.025,.2167,.25,.0312]},form:{kind:"relief"},material:{ramp:"r13",body:2,pattern:{kind:"boards",cell:.03},cast:"form"},tone:9068342,group:"counter"},{id:"stall0-crate",plane:"play",role:"mass",shape:{box:[.25,.2417,.05,.0292]},form:{kind:"relief"},material:{ramp:"r13",body:2,pattern:{kind:"boards",cell:.03},cast:"form"},tone:9068342,group:"counter"},{id:"stall1-body",plane:"play",role:"mass",shape:{box:[.7167,.1208,.2667,.15]},form:{kind:"relief"},material:{ramp:"r9",body:2,pattern:{kind:"boards",cell:.03},cast:"form"},tone:8212792,group:"stallbody1"},{id:"stall1-open",plane:"play",role:"opening",shape:{box:[.7417,.15,.2167,.0708]},form:{kind:"flat"},material:{ramp:"r10",body:2,pattern:{kind:"panels",cell:.03},cast:"none"},tone:4862016,group:"stallopen"},{id:"stall1-awning",plane:"play",role:"mass",shape:{box:[.7042,.0917,.2917,.0354]},form:{kind:"plane",pitch:42,ridged:{along:"u",period:.035,profile:"step"}},material:{ramp:"r14",body:2,pattern:{kind:"boards",cell:.03},cast:"form"},tone:3512716,group:"awning1"},{id:"stall1-sign",plane:"play",role:"accent",shape:{box:[.7458,.0625,.2083,.0271]},form:{kind:"flat"},material:{ramp:"r12",body:2,pattern:{cell:.03,kind:"marks"},emis:60,cast:"none"},tone:14256683,group:"stallsign"},{id:"stall1-counter",plane:"play",role:"mass",shape:{box:[.725,.2167,.25,.0312]},form:{kind:"relief"},material:{ramp:"r13",body:2,pattern:{kind:"boards",cell:.03},cast:"form"},tone:9068342,group:"counter"},{id:"stall1-crate",plane:"play",role:"mass",shape:{box:[.7,.2417,.05,.0292]},form:{kind:"relief"},material:{ramp:"r13",body:2,pattern:{kind:"boards",cell:.03},cast:"form"},tone:9068342,group:"counter"},{id:"stall2-body",plane:"play",role:"mass",shape:{box:[.0167,.3271,.2667,.15]},form:{kind:"relief"},material:{ramp:"r9",body:2,pattern:{kind:"boards",cell:.03},cast:"form"},tone:8212792,group:"stallbody0"},{id:"stall2-open",plane:"play",role:"opening",shape:{box:[.0417,.3563,.2167,.0708]},form:{kind:"flat"},material:{ramp:"r10",body:2,pattern:{kind:"panels",cell:.03},cast:"none"},tone:4862016,group:"stallopen"},{id:"stall2-awning",plane:"play",role:"mass",shape:{box:[.0042,.2979,.2917,.0354]},form:{kind:"plane",pitch:42,ridged:{along:"u",period:.035,profile:"step"}},material:{ramp:"r11",body:2,pattern:{kind:"boards",cell:.03},cast:"form"},tone:12733006,group:"awning0"},{id:"stall2-sign",plane:"play",role:"accent",shape:{box:[.0458,.2687,.2083,.0271]},form:{kind:"flat"},material:{ramp:"r12",body:2,pattern:{cell:.03,kind:"marks"},emis:60,cast:"none"},tone:14256683,group:"stallsign"},{id:"stall2-counter",plane:"play",role:"mass",shape:{box:[.025,.4229,.25,.0312]},form:{kind:"relief"},material:{ramp:"r13",body:2,pattern:{kind:"boards",cell:.03},cast:"form"},tone:9068342,group:"counter"},{id:"stall2-crate",plane:"play",role:"mass",shape:{box:[.25,.4479,.05,.0292]},form:{kind:"relief"},material:{ramp:"r13",body:2,pattern:{kind:"boards",cell:.03},cast:"form"},tone:9068342,group:"counter"},{id:"stall3-body",plane:"play",role:"mass",shape:{box:[.7167,.3271,.2667,.15]},form:{kind:"relief"},material:{ramp:"r9",body:2,pattern:{kind:"boards",cell:.03},cast:"form"},tone:8212792,group:"stallbody1"},{id:"stall3-open",plane:"play",role:"opening",shape:{box:[.7417,.3563,.2167,.0708]},form:{kind:"flat"},material:{ramp:"r10",body:2,pattern:{kind:"panels",cell:.03},cast:"none"},tone:4862016,group:"stallopen"},{id:"stall3-awning",plane:"play",role:"mass",shape:{box:[.7042,.2979,.2917,.0354]},form:{kind:"plane",pitch:42,ridged:{along:"u",period:.035,profile:"step"}},material:{ramp:"r14",body:2,pattern:{kind:"boards",cell:.03},cast:"form"},tone:3512716,group:"awning1"},{id:"stall3-sign",plane:"play",role:"accent",shape:{box:[.7458,.2687,.2083,.0271]},form:{kind:"flat"},material:{ramp:"r12",body:2,pattern:{cell:.03,kind:"marks"},emis:60,cast:"none"},tone:14256683,group:"stallsign"},{id:"stall3-counter",plane:"play",role:"mass",shape:{box:[.725,.4229,.25,.0312]},form:{kind:"relief"},material:{ramp:"r13",body:2,pattern:{kind:"boards",cell:.03},cast:"form"},tone:9068342,group:"counter"},{id:"stall3-crate",plane:"play",role:"mass",shape:{box:[.7,.4479,.05,.0292]},form:{kind:"relief"},material:{ramp:"r13",body:2,pattern:{kind:"boards",cell:.03},cast:"form"},tone:9068342,group:"counter"},{id:"stall4-body",plane:"play",role:"mass",shape:{box:[.0167,.5333,.2667,.15]},form:{kind:"relief"},material:{ramp:"r9",body:2,pattern:{kind:"boards",cell:.03},cast:"form"},tone:8212792,group:"stallbody0"},{id:"stall4-open",plane:"play",role:"opening",shape:{box:[.0417,.5625,.2167,.0708]},form:{kind:"flat"},material:{ramp:"r10",body:2,pattern:{kind:"panels",cell:.03},cast:"none"},tone:4862016,group:"stallopen"},{id:"stall4-awning",plane:"play",role:"mass",shape:{box:[.0042,.5042,.2917,.0354]},form:{kind:"plane",pitch:42,ridged:{along:"u",period:.035,profile:"step"}},material:{ramp:"r11",body:2,pattern:{kind:"boards",cell:.03},cast:"form"},tone:12733006,group:"awning0"},{id:"stall4-sign",plane:"play",role:"accent",shape:{box:[.0458,.475,.2083,.0271]},form:{kind:"flat"},material:{ramp:"r12",body:2,pattern:{cell:.03,kind:"marks"},emis:60,cast:"none"},tone:14256683,group:"stallsign"},{id:"stall4-counter",plane:"play",role:"mass",shape:{box:[.025,.6292,.25,.0312]},form:{kind:"relief"},material:{ramp:"r13",body:2,pattern:{kind:"boards",cell:.03},cast:"form"},tone:9068342,group:"counter"},{id:"stall4-crate",plane:"play",role:"mass",shape:{box:[.25,.6542,.05,.0292]},form:{kind:"relief"},material:{ramp:"r13",body:2,pattern:{kind:"boards",cell:.03},cast:"form"},tone:9068342,group:"counter"},{id:"stall5-body",plane:"play",role:"mass",shape:{box:[.7167,.5333,.2667,.15]},form:{kind:"relief"},material:{ramp:"r9",body:2,pattern:{kind:"boards",cell:.03},cast:"form"},tone:8212792,group:"stallbody1"},{id:"stall5-open",plane:"play",role:"opening",shape:{box:[.7417,.5625,.2167,.0708]},form:{kind:"flat"},material:{ramp:"r10",body:2,pattern:{kind:"panels",cell:.03},cast:"none"},tone:4862016,group:"stallopen"},{id:"stall5-awning",plane:"play",role:"mass",shape:{box:[.7042,.5042,.2917,.0354]},form:{kind:"plane",pitch:42,ridged:{along:"u",period:.035,profile:"step"}},material:{ramp:"r14",body:2,pattern:{kind:"boards",cell:.03},cast:"form"},tone:3512716,group:"awning1"},{id:"stall5-sign",plane:"play",role:"accent",shape:{box:[.7458,.475,.2083,.0271]},form:{kind:"flat"},material:{ramp:"r12",body:2,pattern:{cell:.03,kind:"marks"},emis:60,cast:"none"},tone:14256683,group:"stallsign"},{id:"stall5-counter",plane:"play",role:"mass",shape:{box:[.725,.6292,.25,.0312]},form:{kind:"relief"},material:{ramp:"r13",body:2,pattern:{kind:"boards",cell:.03},cast:"form"},tone:9068342,group:"counter"},{id:"stall5-crate",plane:"play",role:"mass",shape:{box:[.7,.6542,.05,.0292]},form:{kind:"relief"},material:{ramp:"r13",body:2,pattern:{kind:"boards",cell:.03},cast:"form"},tone:9068342,group:"counter"},{id:"stall6-body",plane:"play",role:"mass",shape:{box:[.0167,.7396,.2667,.15]},form:{kind:"relief"},material:{ramp:"r9",body:2,pattern:{kind:"boards",cell:.03},cast:"form"},tone:8212792,group:"stallbody0"},{id:"stall6-open",plane:"play",role:"opening",shape:{box:[.0417,.7688,.2167,.0708]},form:{kind:"flat"},material:{ramp:"r10",body:2,pattern:{kind:"panels",cell:.03},cast:"none"},tone:4862016,group:"stallopen"},{id:"stall6-awning",plane:"play",role:"mass",shape:{box:[.0042,.7104,.2917,.0354]},form:{kind:"plane",pitch:42,ridged:{along:"u",period:.035,profile:"step"}},material:{ramp:"r11",body:2,pattern:{kind:"boards",cell:.03},cast:"form"},tone:12733006,group:"awning0"},{id:"stall6-sign",plane:"play",role:"accent",shape:{box:[.0458,.6813,.2083,.0271]},form:{kind:"flat"},material:{ramp:"r12",body:2,pattern:{cell:.03,kind:"marks"},emis:60,cast:"none"},tone:14256683,group:"stallsign"},{id:"stall6-counter",plane:"play",role:"mass",shape:{box:[.025,.8354,.25,.0312]},form:{kind:"relief"},material:{ramp:"r13",body:2,pattern:{kind:"boards",cell:.03},cast:"form"},tone:9068342,group:"counter"},{id:"stall6-crate",plane:"play",role:"mass",shape:{box:[.25,.8604,.05,.0292]},form:{kind:"relief"},material:{ramp:"r13",body:2,pattern:{kind:"boards",cell:.03},cast:"form"},tone:9068342,group:"counter"},{id:"stall7-body",plane:"play",role:"mass",shape:{box:[.7167,.7396,.2667,.15]},form:{kind:"relief"},material:{ramp:"r9",body:2,pattern:{kind:"boards",cell:.03},cast:"form"},tone:8212792,group:"stallbody1"},{id:"stall7-open",plane:"play",role:"opening",shape:{box:[.7417,.7688,.2167,.0708]},form:{kind:"flat"},material:{ramp:"r10",body:2,pattern:{kind:"panels",cell:.03},cast:"none"},tone:4862016,group:"stallopen"},{id:"stall7-awning",plane:"play",role:"mass",shape:{box:[.7042,.7104,.2917,.0354]},form:{kind:"plane",pitch:42,ridged:{along:"u",period:.035,profile:"step"}},material:{ramp:"r14",body:2,pattern:{kind:"boards",cell:.03},cast:"form"},tone:3512716,group:"awning1"},{id:"stall7-sign",plane:"play",role:"accent",shape:{box:[.7458,.6813,.2083,.0271]},form:{kind:"flat"},material:{ramp:"r12",body:2,pattern:{cell:.03,kind:"marks"},emis:60,cast:"none"},tone:14256683,group:"stallsign"},{id:"stall7-counter",plane:"play",role:"mass",shape:{box:[.725,.8354,.25,.0312]},form:{kind:"relief"},material:{ramp:"r13",body:2,pattern:{kind:"boards",cell:.03},cast:"form"},tone:9068342,group:"counter"},{id:"stall7-crate",plane:"play",role:"mass",shape:{box:[.7,.8604,.05,.0292]},form:{kind:"relief"},material:{ramp:"r13",body:2,pattern:{kind:"boards",cell:.03},cast:"form"},tone:9068342,group:"counter"},{id:"hero",plane:"play",role:"mass",shape:{box:[.4333,.8833,.1417,.0625]},form:{kind:"flat"},material:{ramp:"r15",body:2,cast:"none"},tone:14711327,figure:!0},{id:"fore-left",plane:"fore",role:"mass",shape:{box:[0,.9167,.3833,.0833],edge:{kind:"scallop",amp:.03,cell:.05}},form:{kind:"relief"},material:{ramp:"r16",body:2,cast:"form"},tone:1844290},{id:"fore-top-l",plane:"fore",role:"mass",shape:{box:[0,0,.275,.05],edge:{kind:"scallop",amp:.03,cell:.05}},form:{kind:"relief"},material:{ramp:"r16",body:2,cast:"form"},tone:1844290},{id:"fore-top-r",plane:"fore",role:"mass",shape:{box:[.725,0,.275,.05],edge:{kind:"scallop",amp:.03,cell:.05}},form:{kind:"relief"},material:{ramp:"r17",body:2,cast:"form"},tone:2107978},{id:"fore-right",plane:"fore",role:"mass",shape:{box:[.6167,.9167,.3833,.0833],edge:{kind:"scallop",amp:.03,cell:.05}},form:{kind:"relief"},material:{ramp:"r17",body:2,cast:"form"},tone:2107978}],light:{key:{azimuth:115,elevation:50,behind:!1,color:10336511,intensity:.5},fill:{near:.3,far:.45},haze:{color:2833003,from:.15,to:.65},lamps:[{plane:"play",color:16757611,radius:.24,x:.5,y:.1458},{plane:"play",color:16757611,radius:.24,x:.5,y:.35},{plane:"play",color:16757611,radius:.24,x:.5,y:.5542},{plane:"play",color:16757611,radius:.24,x:.5,y:.7583},{plane:"play",color:16747627,radius:.18,x:.5,y:.07}],mirrors:[{axis:"y",line:.93,plane:"play"}]},motion:[{shape:"arch-sign",op:"flicker"},{shape:"fore-left",op:"warp",field:"wind"},{shape:"fore-top-l",op:"warp",field:"wind"},{shape:"fore-top-r",op:"warp",field:"wind"},{shape:"fore-right",op:"warp",field:"wind"}],regions:[{name:"bulb-pool",box:[.3333,.25,.3333,.1667],shape:"aisle"},{name:"wet-aisle",box:[.35,.6875,.3,.1458],shape:"aisle"},{name:"stall-awning",box:[.0167,.0917,.2667,.125],shape:"stall0-body"},{name:"far-roofs",box:[0,.0625,.3333,.125],shape:"far-roofs"}]};var je=m1(Wc());var Ja=.016666666666666666,x1=5;function Hc(t){let e=t.step??Ja,n=e*1e3,r=t.maxSteps??x1,a=t.update,o=t.render??(()=>{}),s=t.frozenUpdate??null,i=t.now??(()=>globalThis.performance.now()),l=globalThis,c=t.raf??(typeof l.requestAnimationFrame=="function"?h=>l.requestAnimationFrame(h):h=>setTimeout(()=>h(i()),16)),u=t.caf??(typeof l.cancelAnimationFrame=="function"?h=>l.cancelAnimationFrame(h):h=>clearTimeout(h)),f=0,m=0,p=!1,M=-1,b=null;function w(){if(_.tick++,_.hitstopLeft>0){_.hitstopLeft--,s&&s(e);return}a(e),_.frame++,_.time=_.frame*e,m>0&&--m===0&&(_.timeScale=1)}function g(h){if(!_.running)return;b=c(g);let d=M<0?n:h-M;M=h,_.advance(d)}let _={running:!1,paused:!1,frame:0,tick:0,time:0,alpha:0,timeScale:1,hitstopLeft:0,stats:{stepsLastFrame:0,droppedMs:0,frames:0},start(){_.running||(_.running=!0,M=-1,b=c(g))},stop(){_.running=!1,b!==null&&u(b),b=null},pause(h=!0){_.paused=h,h||(f=0)},resume(){_.pause(!1)},step(h=1){for(let d=0;d<h;d++)w();f=0,_.alpha=0,o(0)},hitstop(h){h>_.hitstopLeft&&(_.hitstopLeft=h|0)},slowMo(h,d){_.timeScale=h>0?h:1,m=Math.max(0,d|0),m===0&&(_.timeScale=1)},resetAccumulator(){f=0,M=-1,p=!0},advance(h){let d=0;if(!_.paused){let y=h<0?0:h>250?250:h;for(Math.abs(y-n)<1.5?y=n:Math.abs(y-n*.5)<1?y=n*.5:Math.abs(y-n*2)<2&&(y=n*2),f+=y*_.timeScale,p=!1;f>=n-1e-6&&d<r;){if(w(),d++,p){f=0;break}f-=n}p=!1,f<0&&(f=0),f>=n&&(_.stats.droppedMs+=f-f%n,f%=n),_.alpha=f/n}return _.stats.stepsLastFrame=d,_.stats.frames++,o(_.paused?0:_.alpha),d}};return _}fe();function Fa(t){let e=t>>>0,n=()=>{e=e+1831565813>>>0;let r=e;return r=Math.imul(r^r>>>15,r|1),r^=r+Math.imul(r^r>>>7,r|61),((r^r>>>14)>>>0)/4294967296};return Object.assign(n,{range:(r,a)=>r+(a-r)*n(),int:(r,a)=>r+Math.floor(n()*(a-r+1)),chance:r=>n()<r,pick:r=>r[Math.floor(n()*r.length)],signed:()=>n()*2-1,fork:(r=0)=>Fa(Math.imul(e^2654435769,2246822507)+r*3266489909>>>0)})}function Ae(t,e,n=0){let r=(Math.imul(t|0,668265261)^Math.imul(e|0,374761393)^Math.imul(n|0,2654435761))>>>0;return r=Math.imul(r^r>>>15,739982445)>>>0,r=Math.imul(r^r>>>12,695872825)>>>0,((r^r>>>15)>>>0)/4294967296}var cs=(t,e=0)=>Ae(t,20973,e);function go(t){let e=2166136261;for(let n=0;n<t.length;n++)e^=t.charCodeAt(n),e=Math.imul(e,16777619);return e>>>0}function Fn(t,e,n=0){let r=Math.floor(t),a=Math.floor(e),o=t-r,s=e-a;o=o*o*(3-2*o),s=s*s*(3-2*s);let i=Math.imul(n|0,2654435761),l=Math.imul(r|0,668265261),c=Math.imul(r+1|0,668265261),u=Math.imul(a|0,374761393),f=Math.imul(a+1|0,374761393),m=(l^u^i)>>>0;m=Math.imul(m^m>>>15,739982445)>>>0,m=Math.imul(m^m>>>12,695872825)>>>0;let p=((m^m>>>15)>>>0)/4294967296;m=(c^u^i)>>>0,m=Math.imul(m^m>>>15,739982445)>>>0,m=Math.imul(m^m>>>12,695872825)>>>0;let M=((m^m>>>15)>>>0)/4294967296;m=(l^f^i)>>>0,m=Math.imul(m^m>>>15,739982445)>>>0,m=Math.imul(m^m>>>12,695872825)>>>0;let b=((m^m>>>15)>>>0)/4294967296;m=(c^f^i)>>>0,m=Math.imul(m^m>>>15,739982445)>>>0,m=Math.imul(m^m>>>12,695872825)>>>0;let w=((m^m>>>15)>>>0)/4294967296;return p+(M-p)*o+(b-p)*s+(p-M-b+w)*o*s}var Yc=()=>({f1:9,f2:9,id:0,dx:0,dy:0});var P0=Math.PI*2;function Da(t,e){return!(e>0)||!(t>0)?t:e/Math.max(1,Math.round(e/t))}function U0(t,e,n,r=1){let a=n>0?e/n:0;return r*(Math.sin(P0*(a+t*.0033))*.55+Math.sin(P0*(2*a+t*.0071)+1.3)*.28+Math.sin(P0*(5*a+t*.017))*.1)}var Rx=Math.PI*2,Zo=(t,e,n)=>t<e?e:t>n?n:t,Kc=t=>t<0?0:t>1?1:t,Qo=(t,e,n)=>t+(e-t)*n;var Vr=(t,e,n)=>t<e?Math.min(t+n,e):Math.max(t-n,e);var Jo=(t,e)=>1-Math.exp(-t*e);var B0=(t,e,n)=>(t&255)<<16|(e&255)<<8|n&255;var bo=t=>{let e=t/255;return e<=.04045?e/12.92:Math.pow((e+.055)/1.055,2.4)},_o=t=>{let e=t<=.0031308?t*12.92:1.055*Math.pow(t,.4166666666666667)-.055;return Math.round(Kc(e)*255)};function Zc(t,e,n){let r=bo(t),a=bo(e),o=bo(n),s=Math.cbrt(.4122214708*r+.5363325363*a+.0514459929*o),i=Math.cbrt(.2119034982*r+.6806995451*a+.1073969566*o),l=Math.cbrt(.0883024619*r+.2817188376*a+.6299787005*o);return[.2104542553*s+.793617785*i-.0040720468*l,1.9779984951*s-2.428592205*i+.4505937099*l,.0259040371*s+.7827717662*i-.808675766*l]}function Qc(t,e,n){let r=Math.pow(t+.3963377774*e+.2158037573*n,3),a=Math.pow(t-.1055613458*e-.0638541728*n,3),o=Math.pow(t-.0894841775*e-1.291485548*n,3);return[_o(4.0767416621*r-3.3077115913*a+.2309699292*o),_o(-1.2684380046*r+2.6097574011*a-.3413193965*o),_o(-.0041960863*r-.7034186147*a+1.707614701*o)]}var er=t=>Zc(t>>16&255,t>>8&255,t&255);function ti(t,e,n){let r=Qc(t,e,n);return B0(r[0],r[1],r[2])}var ur=(t,e=1)=>[bo(t>>16&255)*e,bo(t>>8&255)*e,bo(t&255)*e],j0=t=>B0(_o(t[0]),_o(t[1]),_o(t[2]));function Jc(){let t=new Map,e=[],n=new Map,r=0,a=0,o={history:[],on(s,i){let l=t.get(s);return t.set(s,l?[...l,i]:[i]),()=>o.off(s,i)},once(s,i){let l=(c,u)=>{o.off(s,l),i(c,u)};return o.on(s,l)},off(s,i){let l=t.get(s);if(!l)return;let c=l.indexOf(i);c<0||(l.length===1?t.delete(s):t.set(s,l.filter((u,f)=>f!==c)))},onAny(s){return e=[...e,s],()=>{e=e.filter(i=>i!==s)}},emit(s,i){a++,n.set(s,(n.get(s)||0)+1),r>0&&(o.history.push({type:s,payload:i,seq:a}),o.history.length>r&&o.history.splice(0,o.history.length-r));let l=t.get(s);if(l)for(let u=0;u<l.length;u++)l[u](i,s);let c=e;for(let u=0;u<c.length;u++)c[u](i,s)},record(s=256){r=s,s===0&&(o.history.length=0)},count(s){return n.get(s)||0},clear(){t.clear(),e=[],n.clear(),o.history.length=0}};return o}var X0=Object.freeze(["left","right","up","down","confirm","cancel","pause"]),q0={ArrowLeft:["left"],KeyA:["left"],ArrowRight:["right"],KeyD:["right"],ArrowUp:["up"],KeyW:["up"],ArrowDown:["down"],KeyS:["down"]},$0={12:["up"],13:["down"],14:["left"],15:["right"]},us=Object.freeze({platformer:Object.freeze({actions:Object.freeze([...X0,"jump","attack","dash","interact"]),keys:Object.freeze({...q0,KeyZ:["jump","confirm"],Space:["jump","confirm"],KeyK:["jump","confirm"],KeyX:["attack","cancel"],KeyJ:["attack"],KeyC:["dash"],ShiftLeft:["dash"],KeyL:["dash"],KeyE:["interact"],Enter:["confirm","interact"],NumpadEnter:["confirm","interact"],Escape:["pause","cancel"],Backspace:["cancel"],KeyP:["pause"]}),padButtons:Object.freeze({...$0,0:["jump","confirm"],1:["dash","cancel"],2:["attack"],3:["interact"],5:["dash"],9:["pause"]})}),menu:Object.freeze({actions:X0,keys:Object.freeze({...q0,Enter:["confirm"],NumpadEnter:["confirm"],Space:["confirm"],KeyZ:["confirm"],Escape:["cancel","pause"],Backspace:["cancel"],KeyX:["cancel"]}),padButtons:Object.freeze({...$0,0:["confirm"],1:["cancel"],9:["pause"]})}),topdown:Object.freeze({actions:Object.freeze([...X0,"primary","secondary","interact"]),keys:Object.freeze({...q0,Space:["primary","confirm"],KeyZ:["primary","confirm"],KeyJ:["primary"],KeyX:["secondary","cancel"],KeyK:["secondary"],ShiftLeft:["secondary"],KeyE:["interact"],Enter:["confirm","interact"],NumpadEnter:["confirm","interact"],Escape:["pause","cancel"],Backspace:["cancel"]}),padButtons:Object.freeze({...$0,0:["primary","confirm"],1:["cancel"],2:["secondary"],3:["interact"],9:["pause"]})})}),Nx=us.platformer.actions,Dx=us.platformer.keys,Cx=us.platformer.padButtons,M1=.35,w1=.55,tf=60,fs=1e9;function ef(t={}){let e=typeof t.preset=="object"?t.preset:us[t.preset??"platformer"];if(!e)throw new Error(`createInput: unknown preset ${String(t.preset)}`);let n=t.actions??e.actions,r=t.extraActions?[...n,...t.extraActions.filter(J=>!n.includes(J))]:n,a=r.length;if(a>31)throw new Error("createInput: at most 31 actions (they are bits of an int mask)");let o=t.deadzoneX??M1,s=t.deadzoneY??w1,i=Object.create(null);for(let J=0;J<a;J++)i[r[J]]=J;let l=J=>{let Nt=0;for(let ut of J)i[ut]!==void 0&&(Nt|=1<<i[ut]);return Nt},c=new Map;for(let[J,Nt]of Object.entries({...t.keys??e.keys,...t.extraKeys??{}}))c.set(J,l(Nt));let u=[];for(let[J,Nt]of Object.entries(t.padButtons??e.padButtons))u.push([Number(J),l(Nt)]);let f=J=>i[J]===void 0?0:1<<i[J],m=f("left"),p=f("right"),M=f("up"),b=f("down"),w=globalThis,g=t.getGamepads??(w.navigator&&typeof w.navigator.getGamepads=="function"?()=>w.navigator.getGamepads():null),_=new Set,h=new Int16Array(a),d=0,y=0,x=new Int32Array(a),T=0,U=0,F=new Float64Array(a).fill(fs),G=null,V=0,W=!1,D=!1,Z=null,C=-1,S=-1,nt=0,H=!1,A=0,k=!1,E="mouse",N=!1,tt=0,q=0,j=!1,Q=0,z=!1,I=null,P=null,X=!1,ot=0,gt=0,Tt=[],St=0,Ot=0,kt=J=>{if(!P)return;let Nt=P(J.clientX,J.clientY);C=Nt.x,S=Nt.y,k=!0,J.pointerType==="pen"||J.pointerType==="touch"?E=J.pointerType:E="mouse"},B=[["pointermove",kt],["pointerdown",J=>{if(kt(J),(J.button===0||J.button===void 0)&&(nt|=1,H=!0),J.target&&typeof J.target.setPointerCapture=="function"&&J.pointerId!==void 0)try{J.target.setPointerCapture(J.pointerId)}catch{}}],["pointerup",J=>{kt(J),(J.button===0||J.button===void 0)&&(nt&=-2)}],["pointerleave",()=>{nt&1||(k=!1)}],["pointercancel",()=>{nt=0,k=!1}],["wheel",J=>{A+=Number(J.deltaY)||0}]];function at(){let J=Ct.pointer,Nt,ut,K;N?(Nt=tt,ut=q,Q>0?(K=!0,Q--):K=j,J.inside=!0,J.type="script",J.wheel=0):(Nt=C,ut=S,K=!Ct.suspended&&((nt&1)!==0||H),J.inside=k,J.type=E,J.wheel=A),H=!1,A=0,J.moved=Nt!==J.x||ut!==J.y,J.x=Nt,J.y=ut,J.pressed=K&&!z,J.released=!K&&z,J.down=K,z=K}let dt=(J,Nt)=>{if(J!==void 0)if(typeof J=="string")Nt(J);else for(let ut=0;ut<J.length;ut++)Nt(J[ut])},Rt=J=>J.at!==void 0?Math.max(0,Math.round(J.at)):Math.max(0,Math.round((J.t??0)*tf));function L(J){dt(J.release,Nt=>Ct.script.release(Nt)),dt(J.hold,Nt=>Ct.script.hold(Nt)),dt(J.tap,Nt=>Ct.script.tap(Nt,J.ticks??1)),J.pointer===null?N=!1:J.pointer&&Ct.script.pointerTo(J.pointer[0],J.pointer[1]),J.down!==void 0&&Ct.script.pointerButton(!!J.down),J.click&&Ct.script.click(J.click[0],J.click[1],J.ticks??2),J.stick===null?Ct.script.stick(null):J.stick&&Ct.script.stick(J.stick[0],J.stick[1])}function et(){if(St>=Tt.length)return;let J=Ct.frame-Ot;for(;St<Tt.length&&Rt(Tt[St])<=J;)L(Tt[St++]);Ct.script.timelineDone=St>=Tt.length}let ft=J=>{J.ctrlKey||J.metaKey||J.altKey||Ct.handleKey(J.code,!0)&&J.preventDefault&&J.preventDefault()},rt=J=>{Ct.handleKey(J.code,!1)},it=()=>{_.clear(),h.fill(0),d=0};function xt(){if(!g)return 0;let J=0,Nt=0,ut=0,K=g();if(!K)return 0;for(let ee=0;ee<K.length;ee++){let ie=K[ee];if(!ie||ie.connected===!1)continue;let oe=ie.buttons;for(let le=0;le<u.length;le++){let de=oe[u[le][0]];de&&(de.pressed||de.value>.5)&&(J|=u[le][1])}let ne=ie.axes[0]||0,Kt=ie.axes[1]||0;Math.abs(ne)>Math.abs(Nt)&&(Nt=ne),Math.abs(Kt)>Math.abs(ut)&&(ut=Kt)}return Ct.stickX=Math.abs(Nt)<o?0:Math.sign(Nt)*(Math.abs(Nt)-o)/(1-o),Ct.stickY=Math.abs(ut)<s?0:Math.sign(ut)*(Math.abs(ut)-s)/(1-s),Nt<=-o&&(J|=m),Nt>=o&&(J|=p),ut<=-s&&(J|=M),ut>=s&&(J|=b),J}let yt=J=>{let Nt=i[J];return Nt===void 0?0:1<<Nt},Ct={actions:r,stickX:0,stickY:0,mask:0,frame:0,lastDevice:"keyboard",suspended:!1,update(){et(),U=T;let J=0;if(G)J=G[V++]|0,V>=G.length&&(W?V=0:(G=null,Ct.script.playing=!1));else{let ut=0;if(!Ct.suspended){let ee=d;for(let oe=0;oe<a;oe++)h[oe]>0&&(ee|=1<<oe);let ie=xt();X&&(ie&=~(m|p|M|b)),ie&~U?Ct.lastDevice="gamepad":ee&~U&&(Ct.lastDevice="keyboard"),ut=ee|ie}let K=y;for(let ee=0;ee<a;ee++)x[ee]>0&&(K|=1<<ee,x[ee]--);X&&(Ct.stickX=ot,Ct.stickY=gt,ot<=-o&&(K|=m),ot>=o&&(K|=p),gt<=-s&&(K|=M),gt>=s&&(K|=b)),K&~U&&(Ct.lastDevice="script"),J=ut|K}d=0,T=J,Ct.mask=T;let Nt=T&~U;for(let ut=0;ut<a;ut++)Nt&1<<ut?F[ut]=0:F[ut]<fs&&F[ut]++;D&&Ct.script.recording.push(T),at(),Ct.frame++},down(J){return(T&yt(J))!==0},pressed(J){return(T&~U&yt(J))!==0},released(J){return(~T&U&yt(J))!==0},buffered(J,Nt){let ut=i[J];return ut===void 0?!1:F[ut]<Nt*tf-1e-6},consume(J){let Nt=i[J];Nt!==void 0&&(F[Nt]=fs)},has(J){return i[J]!==void 0},axisX(){return(T&p?1:0)-(T&m?1:0)},axisY(){return(T&b?1:0)-(T&M?1:0)},any(){return(T&~U)!==0},script:{recording:[],playing:!1,hold(J){y|=yt(J)},release(J){y&=~yt(J);let Nt=i[J];Nt!==void 0&&(x[Nt]=0)},tap(J,Nt=1){let ut=i[J];ut!==void 0&&(x[ut]=Math.max(1,Nt|0))},releaseAll(){y=0,x.fill(0),j=!1,Q=0},record(J=!0){D=J,J&&(Ct.script.recording=[])},play(J,Nt=!1){G=J.length?J:null,V=0,W=Nt,Ct.script.playing=!!G},timelineDone:!0,timeline(J){let Nt=Array.from(J||[]);for(let ut of Nt)for(let K of["hold","release","tap"])dt(ut[K],ee=>{if(i[ee]===void 0)throw new Error(`input timeline: unknown action "${ee}" (have: ${r.join(" ")})`)});Tt=Nt.map((ut,K)=>({s:ut,i:K,k:Rt(ut)})).sort((ut,K)=>ut.k-K.k||ut.i-K.i).map(ut=>ut.s),St=0,Ot=Ct.frame,Ct.script.timelineDone=Tt.length===0},pointerTo(J,Nt){N=!0,tt=+J,q=+Nt},pointerButton(J){N=!0,j=!!J,J||(Q=0)},click(J,Nt,ut=2){N=!0,tt=+J,q=+Nt,j=!1,Q=Math.max(1,ut|0)},stick(J,Nt=0){if(J===null){X=!1,Ct.stickX=0,Ct.stickY=0;return}X=!0,ot=Math.max(-1,Math.min(1,+J||0)),gt=Math.max(-1,Math.min(1,+Nt||0))},pointerOff(){N=!1,j=!1,Q=0}},pointer:{x:-1,y:-1,down:!1,pressed:!1,released:!1,moved:!1,inside:!1,wheel:0,type:"mouse",attach(J,Nt){Ct.pointer.detach(),I=J,P=Nt;for(let[ut,K]of B)J.addEventListener(ut,K,ut==="wheel"?{passive:!0}:void 0)},detach(){if(I){for(let[J,Nt]of B)I.removeEventListener(J,Nt);I=null,P=null}},feed(J,Nt,ut){ut&1&&!(nt&1)&&(H=!0),C=J,S=Nt,nt=ut|0,k=!0}},attach(J){Ct.detach(),Z=J,J.addEventListener("keydown",ft),J.addEventListener("keyup",rt),J.addEventListener("blur",it)},detach(){Z&&(Z.removeEventListener("keydown",ft),Z.removeEventListener("keyup",rt),Z.removeEventListener("blur",it),Z=null)},handleKey(J,Nt){let ut=c.get(J);if(ut===void 0)return!1;if(Nt){if(!_.has(J)){_.add(J);for(let K=0;K<a;K++)ut&1<<K&&h[K]++;d|=ut}}else if(_.delete(J))for(let K=0;K<a;K++)ut&1<<K&&h[K]>0&&h[K]--;return!0},reset(){it(),y=0,x.fill(0),Tt=[],St=0,Ct.script.timelineDone=!0,N=!1,j=!1,Q=0,X=!1,nt=0,H=!1,A=0,z=!1,Ct.pointer.down=Ct.pointer.pressed=Ct.pointer.released=!1,T=U=0,Ct.mask=0,F.fill(fs),G=null,Ct.script.playing=!1}},Ut=t.source!==void 0?t.source:typeof w.window<"u"?w.window:null;return Ut&&Ct.attach(Ut),Ct}Ll();cn();zo();$a();Jn();el();Qn();fe();Dr();cn();dr();fe();var Hm=new Float32Array(256);for(let t=0;t<256;t++){let e=t/255;Hm[t]=e<=.04045?e/12.92:Math.pow((e+.055)/1.055,2.4)}var $M=Math.PI*2;var WM=new Float32Array(128);function hh(t,e,n,r={}){let a=e.width,o=e.height,s=Math.max(1,Math.round(r.steps??4)),i=n.length,l=new Int32Array(i*4),c=new Int16Array(i).fill(-1),u=[],f=0;for(let d=0;d<i;d++){let y=n[d],x=Math.max(0,Math.floor(y.x)),T=Math.max(0,Math.floor(y.y)),U=Math.min(a,Math.ceil(y.x+y.w)),F=Math.min(o,Math.ceil(y.y+y.h));l[d*4]=x,l[d*4+1]=T,l[d*4+2]=Math.max(x,U),l[d*4+3]=Math.max(T,F),u.push(f),f+=Math.max(0,U-x)*Math.max(0,F-T)}let m=new Uint8Array(f),p=new Uint8Array(f*3);for(let d=0;d<i;d++){let y=u[d];for(let x=l[d*4+1];x<l[d*4+3];x++)for(let T=l[d*4];T<l[d*4+2];T++,y++){let U=(x*a+T)*4;m[y]=e.aux[U+1],p[y*3]=e.albedo[U],p[y*3+1]=e.albedo[U+1],p[y*3+2]=e.albedo[U+2]}}let M=r.off===void 0?-1:r.off>>16&255,b=(r.off??0)>>8&255,w=(r.off??0)&255,g=(d,y)=>{let x=y/s,T=u[d],U=l[d*4],F=l[d*4+1],G=l[d*4+2],V=l[d*4+3];for(let W=F;W<V;W++)for(let D=U;D<G;D++,T++){if(!m[T])continue;let Z=(W*a+D)*4;if(e.aux[Z+1]=Math.round(m[T]*x),M>=0){let C=y===0;e.albedo[Z]=C?M:p[T*3],e.albedo[Z+1]=C?b:p[T*3+1],e.albedo[Z+2]=C?w:p[T*3+2]}}return c[d]=y,t.updateLayerRect(e.name,U,F,G-U,V-F)},_=(d,y)=>{if(d<0||d>=i)return!1;let x=Math.max(0,Math.min(s,Math.round((y>0?y:0)*s)));return x===c[d]?!1:(g(d,x),!0)},h=r.start??0;for(let d=0;d<i;d++)_(d,h);return{count:i,set:_,level:d=>c[d]<0?0:c[d]/s,setAll(d){let y=0;for(let x=0;x<i;x++)_(x,d(x))&&y++;return y}}}Dr();ol();cl();ml();bl();kl();Tl();zl();var $e=Object.freeze({EMPTY:0,SOLID:1,ONEWAY:2,LADDER:3,SLOPE_R:4,SLOPE_L:5,HAZARD:6,WATER:7,WATER_SURFACE:8,CRUMBLE:9,BREAKABLE:10}),KM=Object.freeze({".":[$e.EMPTY,0]," ":[$e.EMPTY,0],"#":[$e.SOLID,1],"-":[$e.ONEWAY,1],H:[$e.LADDER,0]});var Ga=t=>t===$e.SOLID||t===$e.CRUMBLE||t===$e.BREAKABLE;$a();fe();cn();var Ym=t=>t>=mr?255:un(t),Km=hn.behind,Wa=()=>typeof performance<"u"?performance.now():Date.now();function Zm(t,e,n,r,a,o){return[Math.ceil(Math.max(0,t-a)*n)+a,Math.ceil(Math.max(0,e-o)*r)+o]}var dh=(t,e,n)=>e*t+n/2*(1-t);function*Qm(t){let e=Wa(),n=kn(),r=t.view??[n.w,n.h],a=t.grid??null,o=a?a.pxW:(t.size??r)[0],s=a?a.pxH:(t.size??r)[1],i=(t.seed??(a?a.seed:1))>>>0,l=Fa(i),c=t.budgetMs??0,u=Wa(),f=[],m=[],p=[],M=new Uint8Array(o*s),b={},w={};for(let H of t.layers){if(b[H.name])throw new Error(`bakeScene: duplicate layer "${H.name}"`);let A=Array.isArray(H.parallax)?H.parallax[0]:H.parallax,k=Array.isArray(H.parallax)?H.parallax[1]:H.parallax,[E,N]=H.size??(A===1&&k===1?[o,s]:Zm(o,s,A,k,r[0],r[1])),tt=new Pr(E,N);tt.view=r;let q=H.brush??{};tt.brush({z:q.z??H.z,occ:q.occ??(A===1&&H.z<=Km?255:0),emis:q.emis??0,nx:q.nx??0,ny:q.ny??0}),b[H.name]=tt,w[H.name]={...H,px:A,py:k,zb:Ym(H.z)},H.z>=mr&&H.z<1&&f.push(`layer "${H.name}" at z ${H.z} is SKY (z \u2265 ${mr} \u2192 byte 255: unlit, unfogged); a lit, fogged far layer needs z < ${mr}`)}for(let H=1;H<t.layers.length;H++)for(let A=0;A<H;A++)Math.abs(t.layers[H].z-t.layers[A].z)<.045&&f.push(`layers "${t.layers[A].name}" and "${t.layers[H].name}" have z closer than 0.045: the renderer may merge their scroll classes`);let g=H=>{let A=w[H];if(!A)throw new Error(`bakeScene: no layer "${H}"`);return A},_=new Set,h={seed:i,stage:"",rng:l,fork:H=>l.fork(typeof H=="string"?go(H):H),view:r,width:o,height:s,grid:a,surface:null,layers:b,defs:w,toLayerX:(H,A)=>dh(g(H).px,A,r[0]),toLayerY:(H,A)=>dh(g(H).py,A,r[1]),toLayer:(H,A,k)=>[h.toLayerX(H,A),h.toLayerY(H,k)],fromLayer:(H,A,k)=>{let E=g(H);return[(A-r[0]/2*(1-E.px))/E.px,(k-r[1]/2*(1-E.py))/E.py]},keep:(H,A)=>{H|=0,A|=0,H>=0&&A>=0&&H<o&&A<s&&(M[A*o+H]=1)},addLight:H=>{m.push(H)},addDynamic:H=>{p.push(H)},due:()=>c>0&&Wa()-u>=c,warn:H=>{_.has(H)||(_.add(H),f.push(H))},data:t.data??{}},d={};function*y(H,A){let k=Wa(),E=0,N=A();if(N&&typeof N.next=="function")for(;;){let tt=N.next();if(tt.done){N=tt.value;break}E+=Wa()-k,(yield)!==!1&&(u=Wa()),k=Wa()}return E+=Wa()-k,d[H]=(d[H]??0)+E,N}a&&(h.surface=yield*y("surface",()=>ap(a,h.due)));let x={},T=()=>{let H=0;for(let A in b)H+=b[A].rejected;return H};for(let H of t.stages){h.stage=H.name,h.rng=l.fork(go(H.name));let A=h.rng;h.fork=N=>A.fork(typeof N=="string"?go(N):N);let k=T();yield*y(H.name,()=>H.paint(h));let E=T()-k;E>0&&(x[H.name]=(x[H.name]??0)+E),yield H.name}h.stage="finish";let U=0,F=0,G=0,V=0,W=Wa();for(let H of t.layers){if(!H.finish)continue;let A=H.finish===!0?{}:H.finish,k=b[H.name],E=k.w===o&&k.h===s,N=E?M:null;if(A.join!==!1&&(U+=mh(k,N),U+=mh(k,N)),A.despeckle&&a&&h.surface&&E){let tt=typeof A.despeckle=="object"?A.despeckle:{};V+=rp(k,h.surface.solid,N,tt.zMin??1,tt.zMax??255).orphans}A.normals!==!1&&(F+=op(k,A.bevelRadius??2,A.bevelDepthGap??10,0,k.h,A.thinFlat!==!1)),A.normals!==!1&&A.joinNormals!==!1&&(G+=ip(k)),h.due()&&(yield,u=Wa())}d.finish=Wa()-W;let D=[],Z={};for(let H of t.layers){let A=b[H.name],k=sp(A);if(Z[H.name]={w:A.w,h:A.h,filled:k},k===0&&!t.keepEmpty)continue;let E=w[H.name];D.push(A.toLayer(H.name,H.z,[E.px,E.py]))}let C={};for(let H of t.layers){let A=w[H.name];if(A.px!==1||A.py!==1)continue;let k=tp(b[H.name]);if(k>0&&(C[H.name]=k),k>=Jm){let E=`layer "${H.name}": ${Math.round(k*100)} % of its px are back-wall depth (z \u2265 ${ph.toFixed(2)}) with occ 255 \u2014 an occluder the size of a wall. Lights in front of it show hard star-shaped cores and the wall stays dark. Back walls, panels and fixtures behind the actors take occ 0: brush({ z: Z.WALL, occ: 0 }) (a parallax-1 layer starts at occ 255).`;f.push(E),typeof console<"u"&&console.warn(`[bake] ${E}`)}}let S=0;for(let H in d)S+=d[H];d.total=S;let nt=o*s/(r[0]*r[1]);return{layers:D,buffers:b,surface:h.surface,lights:m,dynamic:p,ctx:h,stats:{ms:d,screens:nt,msPerScreen:S/Math.max(1e-6,nt),joined:U,bevelPx:F,normalsJoined:G,orphans:V,layers:Z,warnings:f,hidden:x,wallOcc:C}}}var ph=hn.Z.WALL-.04,Jm=.08;function tp(t){let e=un(ph),n=un(hn.playMax+.02),r=t.albedo,a=t.aux,o=t.w*t.h,s=0;for(let i=0;i<o;i++){let l=a[i*4];l>=e&&l<=n&&r[i*4+3]>=128&&s++}return o>0?s/o:0}function xh(t){let e=Qm({...t,budgetMs:0});for(;;){let n=e.next();if(n.done)return n.value}}function yh(t,e,n={}){let r=n.play??"SURFACE",a=e??t.bands.filter(s=>s.parallax!==1&&s.z<.97||s.name===r).map(s=>s.name),o=[];for(let s of a){let i=t.bands.find(l=>l.name===s);if(!i)throw new Error(`layersFromDepth: no band ${s}`);o.push({name:s.toLowerCase(),z:i.z,parallax:i.parallax,finish:s===r})}return o.sort((s,i)=>i.z-s.z)}var ep=Object.freeze({top:!0,bottom:!0,left:!0,right:!0});function*np(t,e,n,r,a){let o=e*n,s=new Uint8Array(o),i=new Uint8Array(o);r()&&(yield);let l=new Uint8Array(o),c=new Uint8Array(o);r()&&(yield);let u=n>512?31:63;for(let g=0;g<e;g++){let _=a.top?200:0;for(let h=0,d=g;h<n;h++,d+=e)_=t[d]?_<255?_+1:255:0,s[d]=_;_=a.bottom?200:0;for(let h=n-1,d=(n-1)*e+g;h>=0;h--,d-=e)_=t[d]?_<255?_+1:255:0,i[d]=_;(g&u)===u&&r()&&(yield)}for(let g=0;g<n;g++){let _=a.left?200:0;for(let h=0,d=g*e;h<e;h++,d++)_=t[d]?_<255?_+1:255:0,l[d]=_;_=a.right?200:0;for(let h=e-1,d=g*e+e-1;h>=0;h--,d--)_=t[d]?_<255?_+1:255:0,c[d]=_;(g&31)===31&&r()&&(yield)}r()&&(yield);let f=e+2,m=n+2,p=new Uint16Array(f*m),M=function*(){for(let g=1;g<=n;g++){(g&31)===0&&r()&&(yield);for(let _=1,h=g*f+1;_<=e;_++,h++){let d=p[h];if(d===0)continue;let y=p[h-1]+3;y<d&&(d=y),y=p[h-f]+3,y<d&&(d=y),y=p[h-f-1]+4,y<d&&(d=y),y=p[h-f+1]+4,y<d&&(d=y),p[h]=d}}for(let g=n;g>=1;g--){(g&31)===0&&r()&&(yield);for(let _=e,h=g*f+e;_>=1;_--,h--){let d=p[h];if(d===0)continue;let y=p[h+1]+3;y<d&&(d=y),y=p[h+f]+3,y<d&&(d=y),y=p[h+f+1]+4,y<d&&(d=y),y=p[h+f-1]+4,y<d&&(d=y),p[h]=d}}},b=new Uint8Array(o),w=new Uint8Array(o);r()&&(yield),p.fill(6e4),a.top||p.fill(0,0,f),a.bottom||p.fill(0,(m-1)*f,m*f);for(let g=0;g<m;g++)a.left||(p[g*f]=0),a.right||(p[g*f+f-1]=0);for(let g=0;g<n;g++){for(let _=0,h=g*e,d=(g+1)*f+1;_<e;_++,h++,d++)p[d]=t[h]?6e4:0;(g&127)===127&&r()&&(yield)}r()&&(yield),yield*M(),r()&&(yield);for(let g=0;g<n;g++){for(let _=0,h=g*e,d=(g+1)*f+1;_<e;_++,h++,d++){let y=(p[d]+1)/3|0;b[h]=y>255?255:y}(g&127)===127&&r()&&(yield)}r()&&(yield),p.fill(6e4);for(let g=0;g<n;g++){for(let _=0,h=g*e,d=(g+1)*f+1;_<e;_++,h++,d++)p[d]=t[h]?0:6e4;(g&127)===127&&r()&&(yield)}r()&&(yield),yield*M(),r()&&(yield);for(let g=0;g<n;g++){for(let _=0,h=g*e,d=(g+1)*f+1;_<e;_++,h++,d++){let y=(p[d]+1)/3|0;w[h]=y>255?255:y}(g&127)===127&&r()&&(yield)}return r()&&(yield),{up:s,dn:i,lf:l,rt:c,dist:b,distOut:w}}function*ap(t,e){let n=8,r=t.w,a=t.h,o=t.pxW,s=t.pxH,i=o*s,l=t.kinds,c=t.mats,u=new Uint8Array(i),f=new Uint8Array(i),m=new Uint8Array(r*a);for(let A=0;A<r*a;A++)l[A]===$e.EMPTY&&c[A]&&(m[A]=c[A]);let p=A=>A===$e.BREAKABLE||A===$e.CRUMBLE,M=A=>A===$e.ONEWAY||A===$e.LADDER||A===$e.HAZARD||p(A);for(let A=0;A<a;A++)for(let k=0;k<r;k++){if(!M(l[A*r+k]))continue;let E=k-1,N=k+1;for(;E>=0&&M(l[A*r+E]);)E--;for(;N<r&&M(l[A*r+N]);)N++;let tt=E>=0&&l[A*r+E]===$e.EMPTY?c[A*r+E]:0,q=N<r&&l[A*r+N]===$e.EMPTY?c[A*r+N]:0;if(tt&&tt===q){m[A*r+k]=tt;continue}for(E=A-1,N=A+1;E>=0&&M(l[E*r+k]);)E--;for(;N<a&&M(l[N*r+k]);)N++;let j=E>=0&&l[E*r+k]===$e.EMPTY?c[E*r+k]:0,Q=N<a&&l[N*r+k]===$e.EMPTY?c[N*r+k]:0;j&&j===Q?m[A*r+k]=j:tt&&j&&tt===j||tt&&Q&&tt===Q?m[A*r+k]=tt:q&&j&&q===j||q&&Q&&q===Q?m[A*r+k]=q:l[A*r+k]===$e.BREAKABLE&&(m[A*r+k]=tt||q||j||Q)}e()&&(yield);for(let A=0;A<a;A++){(A&7)===7&&e()&&(yield);for(let k=0;k<r;k++){let E=l[A*r+k],N=c[A*r+k],tt=m[A*r+k];if(tt)for(let j=0;j<n;j++)f.fill(tt,(A*n+j)*o+k*n,(A*n+j)*o+k*n+n);if(E===$e.EMPTY)continue;let q=N||1;if(Ga(E))for(let j=0;j<n;j++)u.fill(q,(A*n+j)*o+k*n,(A*n+j)*o+k*n+n);else if(E===$e.SLOPE_R||E===$e.SLOPE_L)for(let j=0;j<n;j++)for(let Q=0;Q<n;Q++){let z=E===$e.SLOPE_R?Q:n-1-Q;j>=n-1-z&&(u[(A*n+j)*o+k*n+Q]=q)}}}e()&&(yield);let{up:b,dn:w,lf:g,rt:_,dist:h,distOut:d}=yield*np(u,o,s,e,ep),y=(A,k)=>A<0||k<0||A>=r||k>=a?$e.SOLID:l[k*r+A],x=(A,k)=>A<0||k<0||A>=r||k>=a?0:c[k*r+A]||1,T=(A,k)=>Ga(y(A,k)),U=A=>A===$e.SLOPE_R||A===$e.SLOPE_L,F=new Float32Array(r*a),G=new Uint8Array(r*a),V=18;for(let A=0;A<a;A++){for(let k=0;k<r;k++){let E=0,N=0;for(let tt=-1;tt<=1;tt++){let q=1;for(let j=1;;j++){let Q=A-j;if(Q<0)break;let z=k+Math.round(tt*j*.5);if(z<0||z>=r){N++,j<=V&&(q=(j-1)/V);break}let I=l[Q*r+z];if(Ga(I)||U(I)){N++,j<=V&&(q=(j-1)/V);break}}E+=q}F[A*r+k]=E/3,G[A*r+k]=N}(A&7)===7&&e()&&(yield)}let W=(A,k)=>{for(A=A<0?0:A>=r?r-1:A,k=k<0?0:k>=a?a-1:k;k>0&&(Ga(l[k*r+A])||U(l[k*r+A]));)k--;return F[k*r+A]};e()&&(yield);let D=[],Z=[],C=[],S=[],nt=[];for(let A=0;A<a;A++){let k=null,E=null;for(let N=0;N<=r;N++){let tt=N<r?l[A*r+N]:-1,q=N<r?x(N,A):-1,j=y(N,A-1),Q=N<r&&(Ga(tt)||tt===$e.ONEWAY)&&!Ga(j)&&!U(j);k&&(!Q||k.mat!==q||k.kind!==tt)&&(k.sky/=k.len/n,D.push(k),k=null),Q&&(k||(k={tx:N,ty:A,x:N*n,y:A*n,len:0,mat:q,kind:tt,sky:0}),k.len+=n,k.sky+=W(N,A-1));let z=N<r&&(Ga(tt)||U(tt))&&!T(N,A+1);E&&(!z||E.mat!==q)&&(Z.push(E),E=null),z&&(E||(E={tx:N,ty:A,x:N*n,y:(A+1)*n,len:0,mat:q,kind:tt}),E.len+=n)}(A&31)===31&&e()&&(yield)}e()&&(yield);for(let A=0;A<r;A++){(A&31)===31&&e()&&(yield);for(let E of[-1,1]){let N=null;for(let tt=0;tt<=a;tt++){let q=tt<a?l[tt*r+A]:-1,j=tt<a?x(A,tt):-1,Q=y(A+E,tt),z=Ga(Q)||(E<0?Q===$e.SLOPE_R:Q===$e.SLOPE_L),I=tt<a&&Ga(q)&&!z;N&&(!I||N.mat!==j)&&(C.push(N),N=null),I&&(N||(N={tx:A,ty:tt,x:E<0?A*n:(A+1)*n,y:tt*n,len:0,mat:j,kind:q,side:E}),N.len+=n)}}let k=null;for(let E=0;E<=a;E++){let N=E<a&&l[E*r+A]===$e.LADDER;k&&!N&&(nt.push(k),k=null),N&&(k||(k={tx:A,ty:E,x:A*n,y:E*n,len:0,mat:c[E*r+A],kind:$e.LADDER}),k.len+=n)}}e()&&(yield);for(let A=0;A<a;A++)for(let k=0;k<r;k++){let E=l[A*r+k];if(!U(E))continue;let N=E===$e.SLOPE_R?1:-1,tt=x(k,A),q=k-N,j=A+1;if(q>=0&&q<r&&j<a&&l[j*r+q]===E&&x(q,j)===tt)continue;let Q=0,z=0;for(;;){let I=k+N*Q,P=A-Q;if(I<0||I>=r||P<0||l[P*r+I]!==E||x(I,P)!==tt)break;z+=W(I,P-1),Q++}S.push({tx:k,ty:A,x:N>0?k*n:(k+1)*n,y:(A+1)*n,len:Q*n,mat:tt,kind:E,dir:N,sky:z/Q})}let H=[];e()&&(yield);for(let A=1;A<a;A++)for(let k=1;k<r;k++){let E=T(k-1,A-1),N=T(k,A-1),tt=T(k-1,A),q=T(k,A),j=(E?1:0)+(N?1:0)+(tt?1:0)+(q?1:0);if(j!==1&&j!==3)continue;let Q=j===1,z=(Q?E||tt:!E||!tt)?-1:1,I=(Q?E||N:!E||!N)?-1:1,P=Q?-z:z,X=Q?-I:I,ot=Q?k+(z<0?-1:0):k+(z<0?0:-1),gt=Q?A+(I<0?-1:0):A+(I<0?0:-1);H.push({x:k*n,y:A*n,convex:Q,sx:P,sy:X,mat:x(ot,gt)})}return{w:o,h:s,tw:r,th:a,solid:u,back:f,backTile:m,dist:h,distOut:d,up:b,dn:w,lf:g,rt:_,skyTile:F,roofTile:G,roofed:(A,k)=>{let E=A>>3,N=k>>3;return E<0||N<0||E>=r||N>=a?0:G[N*r+E]/3},tops:D,undersides:Z,walls:C,slopes:S,ladders:nt,corners:H,sky:(A,k)=>W(A>>3,k>>3),solidAt:(A,k)=>A<0||k<0||A>=o||k>=s?255:u[k*o+A],distAt:(A,k)=>A<0||k<0||A>=o||k>=s?255:h[k*o+A]}}function rp(t,e,n,r=1,a=255,o=1,s=t.h-1){let i=t.w,l=t.h,c=t.albedo,u=t.aux,f=i*4,m=0,p=0;o<1&&(o=1),s>l-1&&(s=l-1);for(let M=o;M<s;M++)for(let b=1,w=M*i+1;b<i-1;b++,w++){if(e&&!e[w]||n&&n[w])continue;let g=w*4,_=u[g];if(_===0||_<r||_>a||u[g+1]!==0)continue;let h=g-4,d=g+4,y=g-f,x=g+f;if(u[h]===0||u[d]===0||u[y]===0||u[x]===0||(u[h]===_?1:0)+(u[d]===_?1:0)+(u[y]===_?1:0)+(u[x]===_?1:0)<3)continue;p++;let T=c[g]<<16|c[g+1]<<8|c[g+2],U=c[h]<<16|c[h+1]<<8|c[h+2];if(U===T)continue;let F=c[d]<<16|c[d+1]<<8|c[d+2];if(F===T)continue;let G=c[y]<<16|c[y+1]<<8|c[y+2];if(G===T)continue;let V=c[x]<<16|c[x+1]<<8|c[x+2];if(V===T)continue;let W=y-4,D=y+4,Z=x-4,C=x+4;if((c[W]<<16|c[W+1]<<8|c[W+2])===T&&(c[C]<<16|c[C+1]<<8|c[C+2])===T||(c[D]<<16|c[D+1]<<8|c[D+2])===T&&(c[Z]<<16|c[Z+1]<<8|c[Z+2])===T)continue;m++;let S=U;U===F||U===G||U===V?S=U:F===G||F===V?S=F:G===V&&(S=G),c[g]=S>>16&255,c[g+1]=S>>8&255,c[g+2]=S&255}return{orphans:m,tested:p}}var Fl=4,jr=12;function mh(t,e,n=1,r=t.h-1){let a=t.w,o=t.h,s=t.albedo,i=t.aux,l=a*4,c=0;n<1&&(n=1),r>o-1&&(r=o-1);for(let u=n;u<r;u++)for(let f=1,m=u*a+1;f<a-1;f++,m++){let p=m*4,M=i[p];if(M===0||i[p+1]!==0||e&&e[m])continue;let b=s[p],w=s[p+1],g=s[p+2],_=p-4,h=p+4,d=p-l,y=p+l;if(i[_]!==0&&s[_]===b&&s[_+1]===w&&s[_+2]===g||i[h]!==0&&s[h]===b&&s[h+1]===w&&s[h+2]===g)continue;let x=i[d]!==0&&s[d]===b&&s[d+1]===w&&s[d+2]===g,T=i[y]!==0&&s[y]===b&&s[y+1]===w&&s[y+2]===g;if(x||T){let nt=1;if(x)for(let H=d,A=u-1;nt<Fl&&A>=0&&i[H]!==0&&s[H]===b&&s[H+1]===w&&s[H+2]===g;H-=l,A--)nt++;if(T)for(let H=y,A=u+1;nt<Fl&&A<o&&i[H]!==0&&s[H]===b&&s[H+1]===w&&s[H+2]===g;H+=l,A++)nt++;if(nt>=Fl)continue}else{let nt=d-4,H=d+4,A=y-4,k=y+4;if(i[nt]!==0&&i[k]!==0&&s[nt]===b&&s[nt+1]===w&&s[nt+2]===g&&s[k]===b&&s[k+1]===w&&s[k+2]===g||i[H]!==0&&i[A]!==0&&s[H]===b&&s[H+1]===w&&s[H+2]===g&&s[A]===b&&s[A+1]===w&&s[A+2]===g)continue}let U=i[_]!==0&&i[_+1]===0&&(i[_]>M?i[_]-M:M-i[_])<=jr,F=i[h]!==0&&i[h+1]===0&&(i[h]>M?i[h]-M:M-i[h])<=jr,G=!x&&i[d]!==0&&i[d+1]===0&&(i[d]>M?i[d]-M:M-i[d])<=jr,V=!T&&i[y]!==0&&i[y+1]===0&&(i[y]>M?i[y]-M:M-i[y])<=jr,W=U?s[_]<<16|s[_+1]<<8|s[_+2]:-1,D=F?s[h]<<16|s[h+1]<<8|s[h+2]:-2,Z=G?s[d]<<16|s[d+1]<<8|s[d+2]:-3,C=V?s[y]<<16|s[y+1]<<8|s[y+2]:-4,S=-1;U&&(W===D||W===Z||W===C)?S=_:F&&(D===Z||D===C)?S=h:G&&Z===C?S=d:U&&F?S=(f^u)&1?_:h:S=U?_:F?h:G?d:V?y:-1,!(S<0)&&(s[p]=s[S],s[p+1]=s[S+1],s[p+2]=s[S+2],i[p]=i[S],i[p+2]=i[S+2],i[p+3]=i[S+3],c++)}return c}function op(t,e=2,n=10,r=0,a=t.h,o=!0){let s=t.w,i=t.h,l=t.aux,c=s*4,u=0;r<0&&(r=0),a>i&&(a=i);for(let f=r;f<a;f++){let m=f>=e&&f<i-e;for(let p=0,M=f*c;p<s;p++,M+=4){let b=l[M];if(b===0)continue;let w=b+n;if(m&&p>=e&&p<s-e){let d=l[M-4];if(d!==0&&d<=w&&(d=l[M+4],d!==0&&d<=w&&(d=l[M-c],d!==0&&d<=w&&(d=l[M+c],d!==0&&d<=w&&(d=l[M-e*4],d!==0&&d<=w&&(d=l[M+e*4],d!==0&&d<=w&&(d=l[M-e*c],d!==0&&d<=w&&(d=l[M+e*c],d!==0&&d<=w&&(d=l[M-c-4],d!==0&&d<=w&&(d=l[M-c+4],d!==0&&d<=w&&(d=l[M+c-4],d!==0&&d<=w&&(d=l[M+c+4],d!==0&&d<=w))))))))))))continue}if(o&&m&&p>=e&&p<s-e){let d=l[M-4],y=1;if(d!==0&&d<=w&&(y++,d=l[M-8],d!==0&&d<=w&&y++),d=l[M+4],d!==0&&d<=w&&(y++,d=l[M+8],d!==0&&d<=w&&y++),y<=2||(d=l[M-c],y=1,d!==0&&d<=w&&(y++,d=l[M-2*c],d!==0&&d<=w&&y++),d=l[M+c],d!==0&&d<=w&&(y++,d=l[M+2*c],d!==0&&d<=w&&y++),y<=2))continue}let g=0,_=0;for(let d=-e;d<=e;d++){let y=f+d;if(!(y<0||y>=i))for(let x=-e;x<=e;x++){if(x===0&&d===0)continue;let T=p+x;if(T<0||T>=s)continue;let U=l[(y*s+T)*4];if(U===0||U>w){let F=1/(x*x+d*d);g+=x*F,_+=d*F}}}let h=Math.sqrt(g*g+_*_);if(h>1e-4){let d=Math.min(1,h/e)/h;l[M+2]=Math.round(g*d*127+128),l[M+3]=Math.round(_*d*127+128),u++}}}return u}function ip(t,e=1,n=t.h-1){let r=t.w,a=t.h,o=t.albedo,s=t.aux,i=r*4,l=0;e<1&&(e=1),n>a-1&&(n=a-1);for(let c=e;c<n;c++)for(let u=1,f=(c*r+1)*4;u<r-1;u++,f+=4){let m=s[f];if(m===0)continue;let p=o[f],M=o[f+1],b=o[f+2],w=s[f+2],g=s[f+3],_=f-4,h=f+4,d=f-i,y=f+i,x=s[_],T=x!==0&&o[_]===p&&o[_+1]===M&&o[_+2]===b&&(x>m?x-m:m-x)<=jr;if(T&&s[_+2]===w&&s[_+3]===g)continue;x=s[h];let U=x!==0&&o[h]===p&&o[h+1]===M&&o[h+2]===b&&(x>m?x-m:m-x)<=jr;if(U&&s[h+2]===w&&s[h+3]===g)continue;x=s[d];let F=x!==0&&o[d]===p&&o[d+1]===M&&o[d+2]===b&&(x>m?x-m:m-x)<=jr;if(F&&s[d+2]===w&&s[d+3]===g)continue;x=s[y];let G=x!==0&&o[y]===p&&o[y+1]===M&&o[y+2]===b&&(x>m?x-m:m-x)<=jr;if(G&&s[y+2]===w&&s[y+3]===g||!T&&!U&&!F&&!G)continue;let V=T?s[_+2]<<8|s[_+3]:-1,W=U?s[h+2]<<8|s[h+3]:-2,D=F?s[d+2]<<8|s[d+3]:-3,Z=G?s[y+2]<<8|s[y+3]:-4,C;T&&(V===W||V===D||V===Z)?C=_:U&&(W===D||W===Z)?C=h:F&&D===Z?C=d:T&&U?C=(u^c)&1?_:h:C=T?_:U?h:F?d:y,s[f+2]=s[C+2],s[f+3]=s[C+3],l++}return l}function sp(t){let e=t.aux,n=0;for(let r=0;r<e.length;r+=4)e[r]!==0&&n++;return n}fe();var Ps=.001,lp={FOCUS_OFFSET_Y:-18,LOOKAHEAD_X:40,LOOKAHEAD_SPEED:110,LOOKAHEAD_EASE_PX:10,LOOKAHEAD_FLIP_TIME:.3,DEADZONE_X:24,AIR_BAND_Y:56,FALL_TRACK_SPEED:220,FALL_LOOK_Y:32,K_X:24,K_Y:5,K_FALL:10,LOOK_HOLD_TIME:.6,LOOK_PAN_Y:64,LOOK_PAN_SPEED:160,ZONE_BLEND_TIME:.4,FRAME_BOTTOM:30,FRAME_TOP:28,FRAME_SIDE:28,ARRIVE_LOOK_Y:0,ARRIVE_HOLD:.5,ARRIVE_EASE:40,LOCK_BLEND_TIME:.6,LOCK_PAN_SPEED:200,SHAKE_MAX_X:6,SHAKE_MAX_Y:4,SHAKE_SPEED:25,SHAKE_RESTART:.1,TRAUMA_DECAY:2,KICK_DECAY:14},cp=Object.freeze(["FOCUS_OFFSET_Y","LOOKAHEAD_X","LOOKAHEAD_SPEED","LOOKAHEAD_EASE_PX","DEADZONE_X","AIR_BAND_Y","FALL_TRACK_SPEED","FALL_LOOK_Y","LOOK_PAN_Y","LOOK_PAN_SPEED","FRAME_BOTTOM","FRAME_TOP","FRAME_SIDE","ARRIVE_LOOK_Y","ARRIVE_EASE","LOCK_PAN_SPEED","SHAKE_MAX_X","SHAKE_MAX_Y"]);function Mh(t={}){let e=kn(),n=t.viewW??e.w,r=t.viewH??e.h,a={...tr(lp,cp,t.unit??[n,r]),...t.tuning||{}},o=t.seed??11,s=0,i=0,l=0,c=0,u=0,f=0,m=0,p=NaN,M=0,b=0,w=0,g=0,_=0,h=0,d=0,y=0,x=0,T=0,U=0,F=!1,G=0,V=0,W=n,D=r,Z=[],C=null,S=1,nt=a.ZONE_BLEND_TIME,H=0,A=0,k=!1,E=0,N=0,tt=0,q=0,j=0,Q=0,z=!1,I=0,P=a.LOCK_BLEND_TIME,X=0,ot=0,gt=0,Tt=0,St=!1,Ot=!1,kt=0,ht=0,zt=0,ct=0,Lt=it=>{let xt=tt+a.FRAME_SIDE-n,yt=E-a.FRAME_SIDE;return xt>yt?(xt+yt)/2:it<xt?xt:it>yt?yt:it},Et=it=>{let xt=q+a.FRAME_BOTTOM-r,yt=N-a.FRAME_TOP;return xt>yt?(xt+yt)/2:it<xt?xt:it>yt?yt:it},B=(it,xt,yt)=>yt<=n?xt+(yt-n)/2:Zo(it,xt,xt+yt-n),at=(it,xt,yt)=>yt<=r?xt+(yt-r)/2:Zo(it,xt,xt+yt-r);function dt(it,xt){for(let yt=0;yt<Z.length;yt++){let Ct=Z[yt].rect;if(it>=Ct[0]&&it<Ct[0]+Ct[2]&&xt>=Ct[1]&&xt<Ct[1]+Ct[3])return Z[yt]}return null}function Rt(it,xt){let yt=Math.floor(it),Ct=it-yt;Ct=Ct*Ct*(3-2*Ct);let Ut=(yt&1?-1:1)*(yt===0?1:.6+.4*cs(yt,xt)),J=(yt&1?1:-1)*(yt===-1?1:.6+.4*cs(yt+1,xt));return Ut+(J-Ut)*Ct}let L=0,et=0;function ft(){let it=s+l,xt=i+b+w+j;if(C){if(C.type==="camera-offset"&&C.offset)it+=C.offset[0],xt+=C.offset[1];else if(C.type==="camera-vista"){let Ut=C.rect;it=C.target?C.target[0]:Ut[0]+Ut[2]/2,xt=C.target?C.target[1]:Ut[1]+Ut[3]/2}}let yt=Lt(it-n/2),Ct=Et(xt-r/2);if(C&&C.type==="camera-lock"){let Ut=C.bounds||C.rect;C.lockX!==!1&&(yt=B(yt,Ut[0],Ut[2])),C.lockY!==!1&&(Ct=at(Ct,Ut[1],Ut[3]))}if(kt=yt,ht=Ct,I>0){let Ut=I*I*(3-2*I),J=B(yt,X,ot-X);if(yt=z?zt+(J-zt)*Ut:yt+(J-yt)*Ut,St){let Nt=at(Ct,gt,Tt-gt);Ct=z?ct+(Nt-ct)*Ut:Ct+(Nt-Ct)*Ut}}L=B(yt,G,W),et=at(Ct,V,D)}let rt={x:0,y:0,prevX:0,prevY:0,shakeX:0,shakeY:0,viewW:n,viewH:r,trauma:0,shakeEnabled:!0,tuning:a,get cx(){return rt.x+n/2},get cy(){return rt.y+r/2},get baseX(){return h},get baseY(){return d},get lookX(){return l},get lookSide(){return c},get zone(){return C},get locked(){return z},get lockWeight(){return I},get arriveLook(){return j},get window(){return[s-a.DEADZONE_X/2,i-a.AIR_BAND_Y,a.DEADZONE_X,a.AIR_BAND_Y*2]},setBounds(it,xt,yt,Ct){G=it,V=xt,W=yt,D=Ct},setZones(it){Z=(it||[]).filter(xt=>xt&&typeof xt.type=="string"&&xt.type.startsWith("camera-")&&xt.rect),C=null},setScene(it){rt.setBounds(0,0,it.pxW,it.pxH),rt.setZones(it.zones??(it.def&&it.def.zones)??null),z=!1,I=0,Ot=!1,j=0,Q=0},setRoom(it){rt.setScene(it)},setLock(it,xt,yt){let Ct=Math.min(it,xt),Ut=Math.max(it,xt),J=!!yt&&typeof yt.y0=="number"&&typeof yt.y1=="number",Nt=J&&yt?Math.min(yt.y0,yt.y1):0,ut=J&&yt?Math.max(yt.y0,yt.y1):0;z&&Ct===X&&Ut===ot&&J===St&&(!J||Nt===gt&&ut===Tt)||(X=Ct,ot=Ut,St=J,gt=Nt,Tt=ut,P=yt&&typeof yt.blend=="number"?Math.max(0,yt.blend):a.LOCK_BLEND_TIME,Ot=!(yt&&typeof yt.blend=="number"),zt=h,ct=d,I=0,z=!0,(!k||P<=0)&&(I=1))},clearLock(it){it&&typeof it.blend=="number"?(P=Math.max(0,it.blend),Ot=!1):z&&(P=a.LOCK_BLEND_TIME,Ot=!0),z=!1,(!k||P<=0)&&(I=0)},addTrauma(it){it>0&&((rt.trauma<=0||it>=a.SHAKE_RESTART)&&(y=0,x++),rt.trauma=Zo(rt.trauma+it,0,1))},kick(it,xt){T+=it,U+=xt},snap(it,xt){s=it.x+it.w/2,i=it.y+it.h/2+a.FOCUS_OFFSET_Y,E=it.x,N=it.y,tt=it.x+it.w,q=it.y+it.h,l=0,b=0,w=0,g=0,_=0,c=0,u=0,f=0,m=0,p=s,M=0,j=0,Q=0;let yt=xt||it.camArrive;yt&&((yt.dirX>0||yt.dirX<0)&&(c=yt.dirX>0?1:-1,l=c*(a.LOOKAHEAD_X+a.DEADZONE_X/2)),(yt.dirY>0||yt.dirY<0)&&(j=(yt.dirY>0?1:-1)*a.ARRIVE_LOOK_Y,Q=a.ARRIVE_HOLD),it.camArrive===yt&&(it.camArrive=null)),z&&(I=1),C=dt(s,i),S=1,ft(),h=H=L,d=A=et,T=U=0,rt.x=rt.prevX=h,rt.y=rt.prevY=d,rt.shakeX=rt.shakeY=0,k=!0},place(it,xt){return s=it+n/2,i=xt+r/2,l=0,b=0,w=0,g=0,_=0,c=0,u=0,f=0,m=0,p=s,M=0,j=0,Q=0,C=null,S=1,h=H=L=B(it,G,W),d=A=et=at(xt,V,D),T=U=0,rt.x=rt.prevX=h,rt.y=rt.prevY=d,rt.shakeX=rt.shakeY=0,k=!0,rt},placeCentre(it,xt){return rt.place(it-n/2,xt-r/2)},update(it,xt){k||rt.snap(xt),rt.prevX=rt.x,rt.prevY=rt.y;let yt=xt.vx||0,Ct=xt.vy||0,Ut=xt.x+xt.w/2,J=xt.y+xt.h/2+a.FOCUS_OFFSET_Y;E=xt.x,N=xt.y,tt=xt.x+xt.w,q=xt.y+xt.h;let Nt=a.DEADZONE_X/2;Ut>s+Nt?s=Ut-Nt:Ut<s-Nt&&(s=Ut+Nt);let ut=Ut-p;p=Ut,(ut!==ut||Math.abs(ut)>32||xt.camHoldLook)&&(ut=0);let K=ut>0?1:ut<0?-1:0;if(K!==0&&(K!==u&&(u=K,f=0,m=0),f+=ut*K,m+=it,u!==c&&(f>=a.DEADZONE_X||m>=a.LOOKAHEAD_FLIP_TIME-1e-6)&&(c=u,M=0),K===c)){let de=Jo(a.K_X,it);M=Math.max(M,Math.min(Math.abs(yt),200));let qt=M*it*(1-de)/de,bt=c*(a.LOOKAHEAD_X+Nt+qt),jt=Math.abs(bt-l),$t=a.LOOKAHEAD_SPEED*it,Vt=jt>=a.LOOKAHEAD_EASE_PX?$t:Math.max($t*.12,$t*jt/a.LOOKAHEAD_EASE_PX);l=Vr(l,bt,Vt)}let ee=xt.camAnchored!==void 0?xt.camAnchored:!!xt.onGround;if(F=!ee&&Ct>a.FALL_TRACK_SPEED&&J>i,ee||F?i=J:J<i-a.AIR_BAND_Y?i=J+a.AIR_BAND_Y:J>i+a.AIR_BAND_Y&&(i=J-a.AIR_BAND_Y),b=Vr(b,F?a.FALL_LOOK_Y:0,120*it),j!==0&&(ee&&Q>0&&(Q-=it),Q<=0&&(j=Vr(j,0,a.ARRIVE_EASE*it))),Ot){Ot=!1,ft();let de=z?zt:kt,qt=z?ct:ht,bt=Math.abs(B(kt,X,ot-X)-de);St&&(bt=Math.max(bt,Math.abs(at(ht,gt,Tt-gt)-qt))),a.LOCK_PAN_SPEED>0&&bt/a.LOCK_PAN_SPEED>P&&(P=bt/a.LOCK_PAN_SPEED)}(z?I<1:I>0)&&(I=P>0?Vr(I,z?1:0,it/P):z?1:0);let ie=xt.camLook||0;ie!==0&&ie===_?g+=it:(g=0,_=ie),w=Vr(w,g>=a.LOOK_HOLD_TIME?ie*a.LOOK_PAN_Y:0,a.LOOK_PAN_SPEED*it);let oe=dt(Ut,J);if(oe!==C){ft();let de=S*S*(3-2*S);H+=(L-H)*de,A+=(et-A)*de,nt=oe&&oe.blend!==void 0?oe.blend:C&&C.blend!==void 0?C.blend:a.ZONE_BLEND_TIME,C=oe,S=nt>0?0:1}S<1&&(S=Math.min(1,S+it/nt)),ft();let ne=S*S*(3-2*S),Kt=H+(L-H)*ne,le=A+(et-A)*ne;S<1&&I<=0&&!(C&&C.type==="camera-lock")&&(Kt=B(Lt(Kt),G,W),le=at(Et(le),V,D)),h+=(Kt-h)*Jo(a.K_X,it),d+=(le-d)*Jo(F?a.K_FALL:a.K_Y,it),Kt-h<Ps&&h-Kt<Ps&&(h=Kt),le-d<Ps&&d-le<Ps&&(d=le),h=B(h,G,W),d=at(d,V,D),rt.shake(it)},shake(it){let xt=0,yt=0;if(rt.trauma>0){let Ut=y*a.SHAKE_SPEED,J=x&1?-1:1;xt=a.SHAKE_MAX_X*rt.trauma*J*Rt(Ut,o+x*7),yt=a.SHAKE_MAX_Y*rt.trauma*Rt(Ut-.5,o+57+x*13),rt.trauma=Math.max(0,rt.trauma-a.TRAUMA_DECAY*it)}y+=it;let Ct=Jo(a.KICK_DECAY,it);T-=T*Ct,U-=U*Ct,Math.abs(T)<.05&&(T=0),Math.abs(U)<.05&&(U=0),rt.shakeEnabled?(xt+=T,yt+=U):xt=yt=0,rt.x=h,rt.y=d,rt.shakeX=xt,rt.shakeY=yt},interp(it,xt){return xt.x=rt.prevX+(rt.x-rt.prevX)*it,xt.y=rt.prevY+(rt.y-rt.prevY)*it,xt},sees(it,xt,yt,Ct,Ut=16){return it+yt>rt.x-Ut&&it<rt.x+n+Ut&&xt+Ct>rt.y-Ut&&xt<rt.y+r+Ut}};return rt}var wh=(t,e)=>t.x<e.x+e.w&&t.x+t.w>e.x&&t.y<e.y+e.h&&t.y+t.h>e.y;function fp(t){let e=new Map;return{name:t,register(n,r){e.set(n,r)},get(n){return e.get(n)},has(n){return e.has(n)},types(){return[...e.keys()]},unregister(n){return e.delete(n)},clear(){e.clear()},create(n,...r){let a=e.get(n);if(a===void 0)throw new Error(`${t} registry: unknown type "${n}" (registered: ${[...e.keys()].join(", ")||"none"})`);if(typeof a=="function")return a(...r);if(a&&typeof a.create=="function")return a.create(...r);throw new Error(`${t} registry: "${n}" has no factory`)}}}var cw=fp("entity");cn();Qr();var Ha=(t,e)=>t[e<=0?0:e>=t.length-1?t.length-1:e|0];function Il(t,e,n){if(n<=0)return t;if(n>=1)return e;let r=t*4096+Math.round(n*4095),a=e,o=gh.get(a);o||(o=new Map,gh.set(a,o));let s=o.get(r);if(s===void 0){let i=er(t),l=er(e);s=ti(Qo(i[0],l[0],n),Qo(i[1],l[1],n),Qo(i[2],l[2],n)),o.set(r,s)}return s}var gh=new Map;var Ai=.05,js=7,Ti=.64,Us=.94,bh=.03,Si=1e-9,Bs=["FRONT","HERO","ACTOR","SURFACE","PROP","WALL"],up=[{name:"fore",z:.14,parallax:1.1},{name:"near",z:.06,parallax:1.25}],ta=t=>Math.round(t*1e4)/1e4,Ei=t=>typeof t=="number"?ur(t).map(ta):[ta(t[0]),ta(t[1]),ta(t[2])],no=(t,e,n)=>[ta(t[0]+(e[0]-t[0])*n),ta(t[1]+(e[1]-t[1])*n),ta(t[2]+(e[2]-t[2])*n)],ao=t=>.2126*t[0]+.7152*t[1]+.0722*t[2],hp=t=>t<=.04045?t/12.92:Math.pow((t+.055)/1.055,2.4),dp=t=>t<=.0031308?t*12.92:1.055*Math.pow(t,1/2.4)-.055,Io=Object.freeze({floor:Object.freeze({near:.1,far:.42}),hue:.5,form:.5,keepShade:.5}),_h=Object.freeze({near:.14,far:.5}),mp=.18,zi=Object.freeze({sun:Object.freeze({shadowStrength:1,shadowLength:120,farShadowAir:.35,cast:Object.freeze({enabled:!0,dist:160}),cookie:Object.freeze({kind:"cloud",contrast:.34,scale:240,coverage:.6,softness:.5,speed:6,wind:Object.freeze([1,.2]),fps:6,far:0,aspect:1.5,farAspect:3})}),shafts:Object.freeze({enabled:!0,intensity:.6,levels:3,sky:.15,streak:Object.freeze({contrast:.3})})});function vh(t={}){let e=typeof t.planes=="number"||t.planes==null?Array.from({length:t.planes??3},()=>({})):t.planes,n=e.length;if(n<1||n>js)throw new Error(`layerStack: 1 to ${js} background planes (got ${n})`);let r=n<=5?.68:n===6?.66:Ti,a=n<=6?.92:Us,o=[],s=new Map,i=e.map((z,I)=>{let P=ta(typeof z.z=="number"?z.z:typeof z.depth=="number"?Ti+(Us-Ti)*z.depth:n===1?.8:r+(a-r)*I/(n-1)),X=String(z.name??`bg${I+1}`);if(!(P>=Ti-Si&&P<=Us+Si))throw new Error(`layerStack: plane "${X}" z ${P} is outside ${Ti} \u2026 ${Us}`);let ot={name:X.toLowerCase(),band:X.toUpperCase(),z:P,parallax:z.parallax??NaN,haze:z.haze??NaN,color:z.color!=null?Ei(z.color):[],hex:0,slot:"bg1",detail:z.detail??NaN,floor:0};return typeof z.floor=="number"&&s.set(ot,z.floor),ot}).sort((z,I)=>z.z-I.z);for(let z=0;z<n;z++){let I=i[z],P=i[z-1];if(P&&I.z-P.z<Ai-Si)throw new Error(`layerStack: planes "${P.name}" (z ${P.z}) and "${I.name}" (z ${I.z}) are closer than ${Ai}`);if(Number.isNaN(I.parallax)&&(I.parallax=Math.min(15,Math.max(1,Math.round((.75-(I.z-.68)*(.5/.24))*16)))/16,P&&I.parallax>=P.parallax&&(I.parallax=Math.max(1/32,P.parallax-1/16))),!(I.parallax>0&&I.parallax<1))throw new Error(`layerStack: plane "${I.name}" parallax must be in (0, 1)`);I.slot=z===0?"bg1":z===1?"bg2":"bg3",Number.isNaN(I.detail)&&(I.detail=ta(1-.6*(n>1?z/(n-1):.5)))}let l=typeof t.near=="number"||t.near==null?up.slice(0,Math.max(0,Math.min(2,t.near??1))):t.near,c=String(t.play??"SURFACE").toUpperCase();if(!Bs.includes(c))throw new Error(`layerStack: play must be one of ${Bs.join(", ")}`);let u={};for(let z of Bs)u[z]=ni[z];let f=(z,I,P)=>{let X=z.toUpperCase();if(X in u||X==="SKY")throw new Error(`layerStack: layer name "${z}" is taken`);return u[X]={z:I,parallax:P},X},m=[];for(let z of l){if(!(z.z>0&&z.z<ni.FRONT.z-Ai+Si&&z.parallax>1))throw new Error(`layerStack: near plane "${z.name}" needs z < 0.25 and parallax > 1`);m.push(f(z.name,z.z,z.parallax))}for(let z of i)m.push(f(z.name,z.z,z.parallax));m.push(c),u.SKY={z:1,parallax:typeof t.sky=="object"&&t.sky.parallax||ni.SKY.parallax},t.sky&&m.push("SKY");let p=ai(u),M=yh(p,m,{play:c});for(let z=1;z<M.length;z++)if(M[z-1].z-M[z].z<Ai-Si)throw new Error(`layerStack: layers "${M[z-1].name}" and "${M[z].name}" are closer than ${Ai} in z`);let b=M.length-1;1+b>qe&&o.push(`layerStack: ${b} parallax layers, the renderer scrolls ${qe-1} on their own (MAX_CLS ${qe}): the farthest will move with the play plane`);let w=typeof t.haze=="string"?{preset:t.haze}:t.haze||{};if(w.preset!=null&&w.preset!=="day")throw new Error(`layerStack: haze preset "${w.preset}" (known: 'day')`);let g=w.preset==="day";for(let z of["color","near"]){let I=w[z];typeof I=="number"&&!Number.isInteger(I)&&o.push(`layerStack: haze.${z} is a COLOUR (0xRRGGBB or linear [r, g, b]); ${I} reads as black. Shares are haze.from / haze.to`)}let _=Ei(w.color??[.52,.52,.52]),h=w.near!=null?Ei(w.near):no([0,0,0],_,.4),d=i[0].z,y=i[n-1].z,x=(z,I)=>{let P=.46;if(n>1&&z<I){let X=Math.sqrt(Math.log(1-z)/Math.log(1-I));P=Math.min(d-.02,Math.max(0,(d-X*y)/(1-X)))}return ta(P)},T=(z,I)=>Math.min(1,Math.max(0,(z-I)/(1-I))),U=(z,I)=>Math.min(.97,Math.max(.005,hp(Math.min(1,Math.max(0,z)))/Math.max(I,1e-4))),F=w.floor??(g?Io.floor:null),G=F==null?null:typeof F=="number"?{near:F,far:F}:{near:F.near??Io.floor.near,far:F.far??Io.floor.far},V=Math.min(.97,Math.max(.01,w.to??.7)),W=Math.min(V,Math.max(.005,w.from??V*.34));if(G){let z=ao(_),I=z;for(let P=0;P<4;P++){w.to==null&&(V=Math.max(.01,U(G.far,I))),w.from==null&&(W=Math.min(V,U(n>1?G.near:G.far,z)));let X=x(W,V);z=ao(no(h,_,T(d,X))),I=ao(no(h,_,T(y,X)))}}let D=x(W,V),Z=z=>T(z,D),C=ta(-Math.log(1-V)/(2*Z(y)*Z(y))),S=(z,I)=>ta(-Math.log(1-z)/(2*Z(I)*Z(I))),nt={};for(let z=0;z<n;z++){let I=i[z],P=Z(I.z),X=z<2||n===3,ot=s.get(I)??NaN;(!Number.isNaN(I.haze)||I.color.length>0||!Number.isNaN(ot))&&!X&&(o.push(`layerStack: plane "${I.name}" shares the bg3 haze slot with the planes behind bg2: its own haze / color is ignored`),I.haze=NaN,I.color=[],ot=NaN),I.color.length||(I.color=no(h,_,P)),I.haze=ta(Number.isNaN(I.haze)?Number.isNaN(ot)?1-Math.exp(-2*C*P*P):U(ot,ao(I.color)):Math.min(.97,Math.max(0,I.haze))),I.hex=j0(I.color),I.floor=ta(dp(I.haze*ao(I.color))),X&&(nt[I.slot]={density:S(I.haze,I.z),color:I.color})}let H={},A=typeof w.keepShade=="number"?Math.min(1,Math.max(0,w.keepShade)):g?Io.keepShade:null;if(t.fog!==!1&&(H.fog={...g?{hue:Io.hue,form:Io.form}:{},...A!=null?{keepShade:A}:{},...t.fog||{},density:C,start:D,near:h,far:_,layers:nt}),t.ambient){let z=Ei(t.ambient.from),I=Ei(t.ambient.to),P=X=>n>1?X/(n-1):1;H.ambient={bg1:no(z,I,P(0))},n>1&&(H.ambient.bg2=no(z,I,P(1))),n>2&&(H.ambient.bg3=no(z,I,(P(2)+1)/2))}let k=z=>{let I=String(z).toUpperCase(),P=p.Z[I];if(typeof P!="number")throw new Error(`layerStack: no layer "${z}"`);return Bs.includes(I)?[p.playMin,p.behind]:[P-bh,Math.min(1,P+bh)]},E=(z,I)=>{let P=k(z),X=k(I),ot=P[1]<=X[1]?P:X,gt=ot===P?X:P,Tt=(ot[1]+gt[0])/2,St=gt[0]-ot[1]>=.01;return{zNear:ta(St?ot[1]:Tt-.005),zFar:ta(St?gt[0]:Tt+.005)}},N=t.light??(g?"day":!1);if(typeof N=="string"&&N!=="day")throw new Error(`layerStack: light preset "${N}" (known: 'day')`);if(N){let z=typeof N=="object"?N:{},I={};if(z.shadows!==!1){let P={...zi.sun,...z.shadows||{}};for(let X in P)X!=="cookie"&&X!=="cast"&&(I[X]=P[X]);I.cast={...zi.sun.cast,...z.shadows&&z.shadows.cast||{}}}if(z.cookie!==!1&&(I.cookie={...zi.sun.cookie,...z.cookie||{}},I.cookie.wind=[I.cookie.wind[0],I.cookie.wind[1]],I.cookie.far>0&&I.cookie.kind!=="cloud"&&(o.push(`layerStack: light.cookie.far ${I.cookie.far} with a dapple cookie would boil over the planes behind the play plane (not rigid): held at 0. kind: 'cloud' lies in each plane's own px and may`),I.cookie.far=0)),Object.keys(I).length&&(H.sun=I),z.shafts!==!1){let P={...zi.shafts,...z.shafts||{}};P.streak={...zi.shafts.streak,...z.shafts&&z.shafts.streak||{}};let X=n>1?E(i[0].name,i[Math.min(2,n-1)].name):E(c,i[0].name);P.zNear==null&&(P.zNear=X.zNear),P.zFar==null&&(P.zFar=X.zFar),H.shafts=P}}let tt=w.limit,q=tt===!1?null:typeof tt=="number"?{near:tt,far:tt}:{near:(tt&&tt.near)??_h.near,far:(tt&&tt.far)??_h.far},j=!1,Q=z=>{if(j||!q||t.fog===!1)return"";j=!0;let I=[];for(let X=0;X<n;X++){let ot=i[X],gt=n>1?q.near+(q.far-q.near)*X/(n-1):q.far;ot.floor>gt+.005&&I.push(`${ot.name} ${ot.floor.toFixed(2)} (limit ${gt.toFixed(2)}, haze ${Math.round(ot.haze*100)} %)`)}if(!I.length)return"";let P=`layerStack: ${z}: the haze lifts black to ${I.join(", ")} (sRGB 0..1). Nothing on those planes shows darker, so the picture loses its dark end and reads washed out. Fit the shares to a floor (haze: { preset: 'day', color } or haze.floor: { near, far }), lower haze.from / haze.to, give a plane its own floor, or darken haze.near; haze.limit / haze.daylight: false silence this`;return o.push(P),P};if((w.daylight===!0||g&&w.daylight!==!1)&&Q("daylight haze"),!t.quiet)for(let z of o)console.warn(z);return{layers:M,depth:p,env:H,planes:i,warnings:o,tone(z,I,P=.5){let X=i.find(ot=>ot.name===String(z).toLowerCase());return X?Il(I,X.hex,Math.min(1,X.haze*P)):(k(z),I)},between:E,apply(z){let I=z;H.fog&&(I.fog={...I.fog||{},...H.fog}),H.ambient&&(I.ambient={...I.ambient||{},...H.ambient});let P=[],X=Tt=>typeof Tt=="object"&&Tt!==null?JSON.stringify(Tt):String(Tt),ot=(Tt,St,Ot,kt=[])=>{let ht=St&&typeof St=="object"?St:{},zt={...Tt,...ht};for(let ct in Tt){if(kt.includes(ct)){zt[ct]=Tt[ct]&&typeof Tt[ct]=="object"?ot(Tt[ct],ht[ct],`${Ot}.${ct}`):ht[ct]??Tt[ct];continue}ht[ct]!==void 0&&X(ht[ct])!==X(Tt[ct])&&P.push(`${Ot}.${ct} ${X(ht[ct])} (stack: ${X(Tt[ct])})`)}return zt};if(H.sun&&(I.sun=ot(H.sun,I.sun,"sun",["cookie","cast"])),H.shafts&&(I.shafts=ot(H.shafts,I.shafts,"shafts",["streak"])),P.length){let Tt=`layerStack.apply: the env's own values are kept where it sets them: ${P.join(", ")}. The stack's light preset does not replace an explicit field; drop it from the env to take the stack's, or pass it to layerStack({ light }) to say it once`;o.includes(Tt)||(o.push(Tt),t.quiet||console.warn(Tt))}let gt=I.sky;if(w.daylight!==!1&&gt&&gt.top&&gt.bottom&&gt.top.length>=3&&gt.bottom.length>=3){let Tt=.5*(ao(gt.top)+ao(gt.bottom))*(typeof gt.gain=="number"?gt.gain:1);if(Tt>=mp){let St=Q(`a daylight env (sky luma ${Tt.toFixed(2)})`);St&&!t.quiet&&console.warn(St)}}return z}}}cn();var kw=Object.freeze([1,.75,.5]);var Aw=new Float32Array(2);fe();Dr();zo();$a();var pp=256,Ow=Object.freeze(["flat","plane","round","relief"]),Nw=Object.freeze(["sphere","dome","cylinder","cylinderX","cone"]),Dw=Object.freeze(["courses","boards","panels","tiles","scales","weave","clumps","streaks","cells","grain","marks","none"]),Cw=Object.freeze(["move","turn","warp","flow","cycle","flicker"]),Pw=Object.freeze(["wind","wave","ripple","noise","pulse","disturb"]),Uw=Object.freeze(["mass","opening","accent","light"]),Bw=Object.freeze(["wobble","chip","scallop","step"]),kh=7,xp=1.5,Ah=.025,Th=.04,Sh=12,Eh=.7;var ya=t=>typeof t=="number"&&Number.isFinite(t),Li=t=>Array.isArray(t)&&t.length===2&&ya(t[0])&&ya(t[1]),Xr=t=>Number.isInteger(t)&&t>=0&&t<=16777215,Do=t=>ya(t)&&t>=0&&t<=1;function Va(t){if(!t||typeof t!="object")return null;if(Array.isArray(t.box)&&t.box.length===4&&t.box.every(ya))return t.box.slice();if(Array.isArray(t.outline)&&t.outline.length>=3&&t.outline.every(Li)){let e=1/0,n=1/0,r=-1/0,a=-1/0;for(let o of t.outline)o[0]<e&&(e=o[0]),o[1]<n&&(n=o[1]),o[0]>r&&(r=o[0]),o[1]>a&&(a=o[1]);return[e,n,r-e,a-n]}return null}function zh(t){let e=(t.planes||[]).filter(i=>i&&typeof i.name=="string"&&ya(i.depth)),n=e.find(i=>i.name==="sky")||null,r=e.filter(i=>i!==n),a=r.find(i=>i.depth===0)||null,o=r.filter(i=>i.depth>0).sort((i,l)=>i.depth-l.depth).slice(0,js),s=r.filter(i=>i.depth<0).sort((i,l)=>l.depth-i.depth).slice(0,2);return{sky:n,play:a,back:o,front:s}}function yp(t){let{sky:e,back:n,front:r}=zh(t),a=n.length?n:[{name:"bg1",depth:.5}],o=a.length,s=a.map((u,f)=>{let m={name:u.name,depth:o===1?.55:.12+.88*f/(o-1)};return ya(u.parallax)&&u.parallax>0&&u.parallax<1&&(m.parallax=u.parallax),m}),i=r.map((u,f)=>({name:u.name,z:f===0?.14:.06,parallax:ya(u.parallax)&&u.parallax>1?u.parallax:f===0?1.1:1.25})),l=t.light&&t.light.haze||{},c={};return Xr(l.color)&&(c.color=l.color),Do(l.to)&&(c.to=Math.min(.97,Math.max(.01,l.to))),Do(l.from)&&(c.from=Math.min(c.to??.7,Math.max(.005,l.from))),{planes:s,near:i,sky:!!e,haze:c,quiet:!0,...t.tones==="seen"?{fog:!1}:{}}}var Xs=t=>{let e=t/255;return e<=.04045?e/12.92:Math.pow((e+.055)/1.055,2.4)},Oo=t=>[Xs(t>>16&255),Xs(t>>8&255),Xs(t&255)];function No(t,e){let n=t.material||{},r=Array.isArray(n.ramp)?n.ramp:e[n.ramp];return r&&r.length?r[Math.max(0,Math.min(r.length-1,Number.isInteger(n.body)?n.body:r.length>>1))]:Xr(t.tone)?t.tone:8421504}function Mp(t,e,n,r){if(r[0]=0,r[1]=0,!!t){if(t.kind==="plane")r[1]=-Math.sin((t.pitch||0)*Math.PI/180)*.9,r[0]=-Math.sin((t.yaw||0)*Math.PI/180)*.9;else if(t.kind==="round"){let a=t.of||"sphere",o=t.bands>1?t.bands:5,s=i=>(Math.min(o-1,Math.floor(i*o))+.5)/o*2-1;a!=="cylinderX"&&(r[0]=s(e)*.9),a==="sphere"||a==="cylinderX"?r[1]=s(n)*.9:a==="dome"&&(r[1]=-(1-Math.min(1,Math.floor(n*o)/o))*.9)}}}function Lh(t,e={}){if(!t||!Li(t.size))throw new Error("blockoutScene: the plan has no size (run validatePlan)");let n=e.view??[t.size[0],t.size[1]],r=ge(n),a=Li(t.scene)?t.scene:t.size,o=Math.max(n[0],Math.round(a[0]/t.size[0]*n[0])),s=Math.max(n[1],Math.round(a[1]/t.size[1]*n[1])),i=Math.min(n[0],n[1]),l=e.seed??t.seed??1,{sky:c,play:u,back:f,front:m}=zh(t);if(!u)throw new Error("blockoutScene: the plan has no play plane (a plane with depth 0)");let p=vh(yp(t)),M={[u.name]:p.layers.find(L=>L.finish)?.name??"surface"};for(let L of f)M[L.name]=L.name.toLowerCase();f.length||(M.bg1="bg1");for(let L of m)M[L.name]=L.name.toLowerCase();c&&(M.sky="sky");let b=t.palette&&t.palette.ramps||{},w=[...p.warnings],g=(t.shapes||[]).filter(L=>L&&M[L.plane]&&L.shape),_=e.figures===!1?g.filter(L=>L.figure!==!0):g,h=new Map;if(c&&t.tones!=="seen")for(let L of _)gp(L)&&h.set(L.id,bp(L,b));let d=t.light&&t.light.key&&ya(t.light.key.azimuth)?t.light.key.azimuth*Math.PI/180:null,y=d===null?void 0:[Math.cos(d),-Math.sin(d)],x=[0,0],T={};for(let L of f)T[L.name]=p.planes.find(et=>et.name===L.name.toLowerCase())?.detail??1;let U=(L,et,ft,rt)=>{let it=rt.shape,xt=Va(it);if(!xt)return;let yt=de=>de*et.w,Ct=de=>de*et.h,Ut=Math.round(yt(xt[0])),J=Math.round(Ct(xt[1])),Nt=Math.round(yt(xt[0]+xt[2])),ut=Math.round(Ct(xt[1]+xt[3])),K=No(rt,b),ee=rt.material||{},ie=rt.form||null,oe=Math.max(1,Nt-Ut),ne=Math.max(1,ut-J);et.brush({emis:ee.emis?Math.round(ee.emis):0,nx:0,ny:0,mat:ee.light||0});let le=ie&&(ie.kind==="plane"||ie.kind==="round")?vp(et,Ut,J,oe,ne):null;if(Array.isArray(it.outline)?et.poly(it.outline.map(de=>[yt(de[0]),Ct(de[1])]),K):it.kind==="ellipse"?et.ellipse((Ut+Nt)/2,(J+ut)/2,oe/2,ne/2,K):et.rect(Ut,J,oe,ne,K),le)for(let de=Math.max(0,J);de<Math.min(et.h,ut);de++)for(let qt=Math.max(0,Ut);qt<Math.min(et.w,Nt);qt++){let bt=(de*et.w+qt)*4,jt=((de-J)*oe+(qt-Ut))*4;et.aux[bt]===0||(et.albedo[bt]<<16|et.albedo[bt+1]<<8|et.albedo[bt+2])!==K||le[jt+3]!==0&&(le[jt]<<16|le[jt+1]<<8|le[jt+2])===K||(Mp(ie,(qt-Ut+.5)/oe,(de-J+.5)/ne,x),et.setNormal(qt,de,x[0],x[1]))}},F=[],G=[...c?[c]:[],...f.slice().reverse(),u,...m];for(let L of G){let et=M[L.name],ft=_.filter(rt=>rt.plane===L.name);ft.length&&(ft.sort((rt,it)=>{let xt=Va(rt.shape),yt=Va(it.shape);return(yt?yt[2]*yt[3]:0)-(xt?xt[2]*xt[3]:0)}),F.push({name:`plan:${L.name}`,paint:rt=>{let it=rt.layers[et];if(!it){rt.warn(`blockout: no layer "${et}" for plane "${L.name}"`);return}let xt=rt.defs[et],yt=L===u||m.includes(L),Ct=[0,0,it.w,it.h];for(let Ut of ft){let J=Ut.material||{},ut=(Ut.role==="light"||Ut.role==="opening"||J.emis>0||Ut.figure===!0)&&J.cast!=="none"?{...J,cast:"none"}:J;it.brush({z:xt.z,occ:yt?ut.cast==="slab"?255:ut.cast==="form"?qa:0:0,emis:0,nx:0,ny:0});let K=h.get(Ut.id);if(K){_p(it,Va(Ut.shape),K,i,l);continue}if(e.paint)try{let ee=e.paint,ie={short:i,seed:l+F.length*131+ft.indexOf(Ut)},oe=ee.shapeOf(Ut.shape,Ct,ie),ne=ee.formOf(Ut.form||{kind:"flat"},Ct,{...ie,shape:oe,light:y}),Kt=ee.materialOf(ut.ramp!=null?ut:{...ut,ramp:[No(Ut,b)]},b,{...ie,detail:T[L.name]});ee.paintSurface(it,oe,ne,Kt,{z:xt.z,ztest:!1});continue}catch(ee){rt.warn(`blockout: shape "${Ut.id}" fell back to a flat fill (${ee.message})`)}U(rt,it,et,Ut)}it.brush({z:xt.z,occ:0,emis:0,nx:0,ny:0,mat:0})}}))}let V=t.light||{},W=V.key||null,D={};if(W&&ya(W.azimuth)){let L=ft=>Math.round(ft*1e4)/1e4,et=ul({azimuth:W.azimuth,elevation:ya(W.elevation)?W.elevation:45,behind:!!W.behind,color:Oo(Xr(W.color)?W.color:16777215).map(L),intensity:ya(W.intensity)?W.intensity:1,unit:r});D.sun=et.sun,et.rim&&(D.rim=et.rim)}if(V.fill&&Do(V.fill.near)&&Do(V.fill.far)){let L=Xr(V.haze&&V.haze.color)?Oo(V.haze.color):[1,1,1],et=Math.max(L[0],L[1],L[2],.001),ft=rt=>L.map(it=>Math.round(Xs(rt*255)*(.5+.5*(it/et))*1e4)/1e4);D.ambient={near:ft(V.fill.near),far:ft(V.fill.far)}}let Z=c?_.filter(L=>L.plane==="sky"):[];if(Z.length){let L=Z.slice().sort((rt,it)=>(Va(rt.shape)||[0,0])[1]-(Va(it.shape)||[0,0])[1]),et=h.get(L[0].id),ft=h.get(L[L.length-1].id);D.sky={top:Oo(et?et[0]:No(L[0],b)),bottom:Oo(ft?ft[ft.length-1]:No(L[L.length-1],b))}}let C={};for(let L of p.layers){let et=Array.isArray(L.parallax)?L.parallax:[L.parallax,L.parallax];C[L.name]=[Math.round(n[0]+(o-n[0])*et[0]),Math.round(n[1]+(s-n[1])*et[1])]}let S=L=>(C[L]||[o,s])[0],nt=L=>(C[L]||[o,s])[1],H=(L,et,ft,rt)=>{let it=0,xt=1/0,yt=S(M[L.plane]),Ct=nt(M[L.plane]);for(let Ut of _){let J=Ut.material&&Ut.material.emis,Nt=Ut.plane===L.plane&&J>0?Va(Ut.shape):null;if(!Nt)continue;let ut=Math.max(Nt[0]*yt-et,0,et-(Nt[0]+Nt[2])*yt),K=Math.max(Nt[1]*Ct-ft,0,ft-(Nt[1]+Nt[3])*Ct),ee=Math.hypot(ut,K);ee<=rt&&ee<xt&&(xt=ee,it=Math.round(J))}return it},A=(V.lamps||[]).filter(L=>M[L.plane]&&ya(L.x)&&ya(L.y)).map(L=>{let et=Math.round(L.x*S(M[L.plane])),ft=Math.round(L.y*nt(M[L.plane])),rt=Math.max(2,Math.round((L.radius||.15)*i)),it=H(L,et,ft,rt);return{x:et,y:ft,layer:M[L.plane],color:Xr(L.color)?L.color:16777215,radius:rt,...it?{emis:it}:{}}}),k=(V.mirrors||[]).filter(L=>M[L.plane]&&ya(L.line)).map(L=>({axis:L.axis==="x"?"x":"y",line:Math.round(L.line*(L.axis==="x"?S(M[L.plane]):nt(M[L.plane]))),layer:M[L.plane]})),E=(L,et="")=>{let ft=et?S(et):o,rt=et?nt(et):s;return[Math.round(L[0]*ft),Math.round(L[1]*rt),Math.max(1,Math.round(L[2]*ft)),Math.max(1,Math.round(L[3]*rt))]},N=new Map(_.map(L=>[L.id,L])),tt=(t.motion||[]).filter(L=>N.has(L.shape)).map(L=>{let et=N.get(L.shape);return{shape:L.shape,layer:M[et.plane],op:L.op,field:L.field??null,amp:Math.max(1,Math.round((L.amp??.006)*i)),period:L.period??null,box:E(Va(et.shape)||[0,0,1,1],M[et.plane])}}),q=(t.regions||[]).filter(L=>L&&Array.isArray(L.box)).map(L=>({name:L.name,shape:L.shape??null,box:E(L.box)})),j=g.filter(L=>L.figure===!0&&Va(L.shape)).map(L=>({id:L.id,layer:M[L.plane],box:E(Va(L.shape),M[L.plane])})),Q=new Set;for(let L of t.palette&&t.palette.colors||[])Xr(L)&&Q.add(L);for(let L of Object.values(b))if(Array.isArray(L))for(let et of L)Xr(et)&&Q.add(et);for(let L of h.values())for(let et of L)Q.add(et);let z=pp-Math.max(0,e.spare??40),I=D.ambient||{near:[.1,.1,.1],far:[.1,.1,.1]},P=D.sun?D.sun.color.map(L=>L*(D.sun.intensity??1)*1.75):null,X=new Map(p.planes.map(L=>[L.name,L])),ot=new Map,gt=[],Tt=[],St=[],Ot=new Set,kt=[0,0,0],ht=(L,et,ft,rt,it,xt)=>{let yt=`${et}|${ft}|${rt}|${it?it.haze:0}|${xt}`;if(Ot.has(yt))return;Ot.add(yt);let Ct=P?Sh:1,Ut=rt?Sh:1;for(let J of et){let Nt=Oo(J);for(let ut=0;ut<Ct;ut++)for(let K=0;K<Ut;K++){let ee=Ct>1?(ut/(Ct-1))**3:0,ie=Ut>1?(K/(Ut-1))**3:0,oe=0;for(let le=0;le<3;le++)kt[le]=Nt[le]*(ft[le]+(P?P[le]*ee:0)+(rt?rt[le]*ie:0)),kt[le]>oe&&(oe=kt[le]);if(oe>Eh)for(let le=0;le<3;le++)kt[le]*=Eh/oe;if(it)for(let le=0;le<3;le++)kt[le]+=(it.color[le]-kt[le])*it.haze;let ne=tl(kt),Kt=ot.get(ne);Kt===void 0?(ot.set(ne,gt.length),gt.push(ne),Tt.push(xt),St.push(L)):Tt[Kt]<xt&&(Tt[Kt]=xt,St[Kt]=L)}}};for(let L of _){let et=L.material||{},ft=L.plane,rt=M[ft],it=Va(L.shape);if(ft==="sky"||!it||et.light&&et.light.unlit||et.emis>0||m.some(Kt=>Kt.name===ft))continue;let xt=Array.isArray(et.ramp)?et.ramp:b[et.ramp],yt=xt?Math.max(0,Math.min(xt.length-1,Number.isInteger(et.body)?et.body:xt.length>>1)):0,Ct=xt&&xt.length?xt.slice(Math.max(0,yt-2),yt+3).filter(Xr):[No(L,b)];if(!Ct.length)continue;let Ut=ft===u.name?null:X.get(rt),J=Ut&&t.tones!=="seen"&&Ut.haze>0?Ut:null,Nt=(ft===u.name?1:.7)*(it[2]*it[3]<.01?.8:1),ut=ft===u.name?I.near:I.far,[K,ee,ie,oe]=E(it,rt),ne=!1;for(let Kt of A){if(Kt.layer!==rt)continue;let le=Math.max(K-Kt.x,0,Kt.x-(K+ie)),de=Math.max(ee-Kt.y,0,Kt.y-(ee+oe));le*le+de*de>=Kt.radius*Kt.radius||(ne=!0,ht(L.id,Ct,ut,Oo(Kt.color).map(qt=>qt*xp),J,Nt))}ne||ht(L.id,Ct,ut,null,J,Nt)}let zt=gt.length,ct=new Float64Array(zt),Lt=new Float64Array(zt),Et=new Float64Array(zt),B=new Float64Array(zt).fill(1/0);for(let L=0;L<zt;L++){let et=er(gt[L]);ct[L]=et[0],Lt[L]=et[1],Et[L]=et[2]}let at=L=>{let et=er(L);for(let ft=0;ft<zt;ft++){let rt=(ct[ft]-et[0])**2+(Lt[ft]-et[1])**2+(Et[ft]-et[2])**2;rt<B[ft]&&(B[ft]=rt)}};for(let L of Q)at(L);for(;;){let L=-1,et=Ah*Ah;for(let ft=0;ft<zt;ft++){let rt=B[ft]*Tt[ft]*Tt[ft];rt>et&&(et=rt,L=ft)}if(L<0)break;if(Q.size>=z){let ft=0,rt=-1;for(let it=0;it<zt;it++)B[it]>ft&&(ft=B[it],rt=it);Math.sqrt(ft)>Th&&w.push(`blockout: the palette is full (${Q.size} of ${z} colours): a lit tone of shape "${St[rt]}" is left ${Math.sqrt(ft).toFixed(3)} (Oklab) from its nearest entry, far enough to snap to another hue (${Th} at most); merge ramps in the plan or lower \`spare\``);break}Q.add(gt[L]),at(gt[L])}let{start:dt,first:Rt}=wp(t,n);return{stack:p,stages:F,size:[o,s],view:n,seed:l,env:D,key:W,layerOf:M,layerBox:C,lamps:A,mirrors:k,motion:tt,regions:q,figures:j,colors:[...Q],start:dt,first:Rt,warnings:w}}function wp(t,e){let n=e??t.size,r=Li(t.scene)?t.scene:t.size,a=Math.max(n[0],Math.round(r[0]/t.size[0]*n[0])),o=Math.max(n[1],Math.round(r[1]/t.size[1]*n[1])),s=Li(t.start)&&Do(t.start[0])&&Do(t.start[1]),i=s?t.start:[0,1],l=Math.max(0,Math.min(a-n[0],Math.round(i[0]*a-n[0]/2))),c=Math.max(0,Math.min(o-n[1],Math.round(i[1]*o-n[1]/2)));return{size:[a,o],start:s?[Math.round(i[0]*a),Math.round(i[1]*o)]:[l+(n[0]>>1),c+(n[1]>>1)],first:[l,c,n[0],n[1]]}}function gp(t){let e=t.shape,n=t.material||{};return t.plane==="sky"&&e&&Array.isArray(e.box)&&e.kind!=="ellipse"&&!e.edge&&!(n.emis>0)&&(!t.form||t.form.kind==="flat")&&(!n.pattern||n.pattern.kind==="none")}function bp(t,e){let n=t.material||{},r=Array.isArray(n.ramp)?n.ramp:e[n.ramp],a=No(t,e);if(!r||r.length<2)return[a];let o=r.length,s=Math.max(0,Math.min(o-1,Number.isInteger(n.body)?n.body:o>>1)),i=er(a),l=er(r[Math.max(0,s-1)]),c=er(r[Math.min(o-1,s+1)]),u=[];for(let f=0;f<kh;f++){let m=f/(kh-1)*2-1,p=m<0?l:c,M=Math.abs(m)*.6,b=ti(i[0]+(p[0]-i[0])*M,i[1]+(p[1]-i[1])*M,i[2]+(p[2]-i[2])*M);u[u.length-1]!==b&&u.push(b)}return u}function _p(t,e,n,r,a){let o=Math.max(0,Math.round(e[0]*t.w)),s=Math.min(t.w,Math.round((e[0]+e[2])*t.w)),i=Math.max(0,Math.round(e[1]*t.h)),l=Math.min(t.h,Math.round((e[1]+e[3])*t.h)),c=n.length;if(c<2||l-i<c*3){t.rect(o,i,s-o,l-i,n[c>>1]);return}let u=(l-i)/c,f=Math.min(u*.3,r*.02),m=2*Math.PI/(r*1.3),p=a%97*.37;for(let M=o;M<s;M++){let b=i;for(let w=0;w<c;w++){let g=Math.sin(M*m+w*1.7+p)+.5*Math.sin(M*m*2.3+w*2.9+p),_=w===c-1?l:Math.max(b,Math.min(l,Math.round(i+u*(w+1)+f*g)+(M+w&1)));_>b&&t.rect(M,b,1,_-b,n[w]),b=_}}}function vp(t,e,n,r,a){let o=new Uint8Array(r*a*4);for(let s=0;s<a;s++)for(let i=0;i<r;i++){let l=e+i,c=n+s;if(l<0||c<0||l>=t.w||c>=t.h)continue;let u=(c*t.w+l)*4,f=(s*r+i)*4;o[f]=t.albedo[u],o[f+1]=t.albedo[u+1],o[f+2]=t.albedo[u+2],o[f+3]=t.aux[u]}return o}fe();fe();function kp(t,e,n,r){return n=Math.max(0,Math.round(n)),r=Math.max(0,Math.round(r)),{x:Math.round(t),y:Math.round(e),w:n,h:r,m:new Uint8Array(n*r),f:null}}function ro(t,e,n,r){let a=kp(t,e,n,r);return a.m.fill(1),a}function Fh(t,e,n){let r=e-t.x,a=n-t.y;return r>=0&&a>=0&&r<t.w&&a<t.h?t.m[a*t.w+r]:0}fe();$a();fe();fe();$a();fe();var Ma={dz:0,nx:0,ny:0,emis:-1};var rg=Object.freeze({courses:Object.freeze([18,8]),boards:Object.freeze([34,5]),panels:Object.freeze([24,16]),tiles:Object.freeze([12,12]),scales:Object.freeze([10,8]),weave:Object.freeze([6,6]),clumps:Object.freeze([11,8]),streaks:Object.freeze([70,5]),cells:Object.freeze([17,28]),grain:Object.freeze([38,10])});function Rh(t,e){let n=e.wear;if(!n)return 0;let r=ge(e.unit),a=typeof n=="number"?Ap:n,o=typeof n=="number"?n:n.amount??.5;if(o<=0||(e.detail??1)<.67)return 0;let s=Math.max(3,a.run??r.px(5,3)),i=Math.max(s*2,a.cluster??r.px(26)),l=(e.seed??0)+587;if(i/Math.max(t.du,t.dv)<s)return 0;let c=Fn(t.u/i,t.v/i,l);if(c<.56)return 0;let u=t.x,f=t.y;t.uy!==0&&(u=Math.floor(t.x*t.ux+t.y*t.uy),f=Math.floor(t.y*t.ux-t.x*t.uy));let m=f>>1,p=Ae(m>>1,3,l+1)*s,M=Math.floor(u+p),b=Math.floor(M/s),w=M-b*s;if(((m^b)&1)!==(Ae(b,m>>1,l+6)<.5?0:1)||Ae(b,m,l+2)>=o*Math.min(1,(c-.56)*5)*Math.min(1,t.k))return 0;let g=2+Math.floor(Ae(b,f,l+3)*(s-2)),_=Math.floor(Ae(b,f,l+4)*(s-g));return w<_||w>=_+g||(f&1)===1&&Ae(b,m,l+5)<.45?0:a.step??-1}var Ap=Object.freeze({});cn();var qs=6,oo={mat:0,ao:0};function rr(t,e,n,r,a={}){let o=r,s=o.ramp,i=o.body??s.length>>1,l=o.pattern??null,c=o.emis??0,u=a.clip??null,f=a.part??0,m=!!o.wear,p=t.zb,M=t.occ,b=t.emis,w=t.nx,g=t.ny,_=t.ztest,h=t.matId,d=t.ao,y=a.z!==void 0&&a.z>=mr,x=a.z!==void 0?y?255:un(a.z):t.zb,T=!!(o.light&&o.light.unlit),U=T&&a.shade?a.shade:null,F=0,G=0,V=0;if(U){let A=U.light??Sp,k=Math.hypot(A[0],A[1])||1;F=A[0]/k,G=A[1]/k,V=U.steps??1}oo.mat=o.light??0,oo.ao=0,t.brush(oo),t.occ=(o.occ??0)&255,a.ztest!==void 0&&(t.ztest=a.ztest);let W=Nh,D=e.w,Z=e.m,C=t.rejected,S=a.origin?Math.round(a.origin[0]):0,nt=a.origin?Math.round(a.origin[1]):0;br.x=S,br.y=nt;let H=0;for(let A=0;A<e.h;A++){let k=e.y+A;if(!(k<0||k>=t.h))for(let E=0;E<D;E++){let N=Z[A*D+E];if(!N||f&&N!==f)continue;let tt=e.x+E;if(tt<0||tt>=t.w||u&&!Fh(u,tt,k)||!n.at(tt,k,W))continue;W.x=tt-S,W.y=k-nt,Ma.dz=0,Ma.nx=0,Ma.ny=0,Ma.emis=-1;let q=i+(l?l(W,o):0);m&&(q+=Rh(W,o));let j=W.nx,Q=W.ny;if(Ma.nx!==0||Ma.ny!==0){j+=Ma.nx*W.ux+Ma.ny*W.vx,Q+=Ma.nx*W.uy+Ma.ny*W.vy;let P=Math.hypot(j,Q);P>1&&(j/=P,Q/=P)}U&&(q+=Math.round((j*F+Q*G)*V*1.4));let z=W.dz+Ma.dz;z=z<-qs?-qs:z>qs?qs:z;let I=y?255:x+z;t.zb=I<1?1:I>254&&!y?254:I,t.emis=(Ma.emis>=0?Ma.emis:c)&255,t.nx=Math.round(j*127+128),t.ny=Math.round(Q*127+128),t.put(tt,k,Ha(s,q)),H++}}return br.x=0,br.y=0,H-=t.rejected-C,oo.mat=h,oo.ao=d,t.brush(oo),oo.mat=0,t.zb=p,t.occ=M,t.emis=b,t.nx=w,t.ny=g,t.ztest=_,H}var Sp=Object.freeze([-.5,-1]);var Ol=6,or=16,yg=new Int32Array(or).fill(2147483647),Mg=new Int32Array(or),wg=new Int32Array(or),gg=new Float32Array(or),bg=new Uint8Array(or),_g=new Float32Array(or),vg=new Int8Array(or),kg=new Float32Array(or*Ol),Ag=new Float32Array(or*Ol),Tg=new Float32Array(or*Ol);var Sg=new Float32Array(0),Eg=new Float32Array(0),zg=new Int16Array(0),Lg=new Int16Array(0),Fg=Object.freeze([[.02,3.5],[.065,1.2]]);var Rg=Object.freeze([.4,.75]),Ig=Object.freeze([.35,.75]);var Og=Object.freeze([Object.freeze([.75,.15,-.55]),Object.freeze([.8,.4,-.1,-.6]),Object.freeze([.8,.5,.2,-.25,-.65]),Object.freeze([.82,.58,.32,.08,-.3,-.68])]),Ng=Object.freeze([Object.freeze([.3,.72]),Object.freeze([.2,.47,.76]),Object.freeze([.14,.34,.57,.8]),Object.freeze([.11,.27,.45,.64,.83])]);var Dg=Object.freeze([-.5,-1]);var Nh={u:0,v:0,du:1,dv:1,nx:0,ny:0,dz:0,k:1,ux:1,uy:0,vx:0,vy:1,x:0,y:0},br={x:0,y:0},Qg=Math.PI/180;var Jg=Object.freeze([-.5,-1]);function zp(t){t.ux=1,t.uy=0,t.vx=0,t.vy=1,t.k=1,t.dz=0}function io(t={}){let e=t.origin?t.origin[0]:0,n=t.origin?t.origin[1]:0,r=!t.origin;return{kind:"flat",free:r,at(a,o,s){return s.u=a-e,s.v=o-n,r&&(s.u-=br.x,s.v-=br.y),s.du=1,s.dv=1,s.nx=0,s.ny=0,zp(s),!0},to(a,o,s){return s[0]=e+a+(r?br.x:0),s[1]=n+o+(r?br.y:0),s[2]=1,!0}}}var tb=Object.freeze([.3,.72]),eb=Object.freeze([.2,.47,.76]),nb=Object.freeze([.14,.34,.57,.8]),ab=Object.freeze([.11,.27,.45,.64,.83]);var rb=Object.freeze([.4,.75]);var ob=Object.freeze([-.55,-.6,0,-.8,.55,-.6,-.8,-.15,.8,-.15,0,0,-.45,-.2,.2,.4]);var pb=Object.freeze([17,28]),xb=Object.freeze({});var yb=Object.freeze([-.55,-.6,0,-.8,.55,-.6,-.8,-.15,.8,-.15,0,0,-.45,-.2,.2,.4]);fe();var vb=Yc();var kb=Object.freeze([4,10,19]);var Ab=Object.freeze({});fe();var Fb=new Float32Array(3);fe();var Nb=new Float64Array(256);var Db=new Uint16Array(0),Cb=new Uint16Array(0),Pb=new Int32Array(0),Ub=new Float32Array(0);fe();var Ip=Object.freeze([0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5]),Yb=(()=>{let t=[0,2,3,1],e=new Float32Array(64);for(let n=0;n<8;n++)for(let r=0;r<8;r++)e[n*8+r]=(4*Ip[(n&3)*4+(r&3)]+t[(n>>2)*2+(r>>2)]+.5)/64;return e})();$a();cn();fe();$a();var l_=Object.freeze({wide:[.84,1.2],tall:[.84,1.2],lean:[-1,1],sag:[0,1],wear:[0,1],tone:[-1,1,"int"]});var c_=Object.freeze({wide:1,tall:1,lean:0,sag:0,wear:.5,tone:0});fe();$a();var T_=Object.freeze([.5,1]),S_=Object.freeze([.6,-.3]);fe();Jn();fe();fe();fe();dr();var a5=Uint8Array.of(0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5);fe();var d5=Object.freeze([0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5]);var Pp=(t,e)=>t-Math.floor(t/e)*e;function Pl(t,e,n){let r=Math.max(1,Math.round(e*n));return Math.floor(Pp(t,e)/e*r+.5)%r}function Bh(t,e,n,r=0,a=.05){return a*(2*Ae(Pl(t,e,n),713,r)-1)}fe();var M5=Object.freeze({unlit:!0});fe();var R5=Object.freeze([.45,.8]);var D5=Object.freeze({NONE:0,BACK:1,FLOOR:2,CEIL:3,LEFT:4,RIGHT:5});fe();var K5=Object.freeze([0,0]),Z5=Object.freeze([.35,.75]),Q5=Object.freeze([.06,.11]),J5=Object.freeze([Object.freeze([.75,.1,-.6]),Object.freeze([.8,.4,-.1,-.6]),Object.freeze([.8,.5,.15,-.4,-.7]),Object.freeze([.82,.58,.3,.05,-.4,-.7])]);fe();var gv=Object.freeze([.4,.75]),bv=Object.freeze([.35,.75]);var _v=Object.freeze([Object.freeze([.75,.25,-.55]),Object.freeze([.78,.42,.14,-.55]),Object.freeze([.8,.52,.26,-.22,-.62]),Object.freeze([.82,.58,.34,.12,-.28,-.66])]);var vv=Object.freeze([Object.freeze([.75,0,-.6]),Object.freeze([.8,.4,0,-.62]),Object.freeze([.8,.46,0,-.44,-.72]),Object.freeze([.82,.56,.28,0,-.44,-.72])]);fe();var Sv=Object.freeze({unlit:!0});fe();var Fv=Int8Array.of(1,-1,0,0,1,1,-1,-1),Rv=Int8Array.of(0,0,1,-1,1,-1,1,-1);var{EMPTY:m3,SOLID:p3,ONEWAY:x3,LADDER:y3,SLOPE_R:M3,SLOPE_L:w3,HAZARD:g3,WATER:b3,WATER_SURFACE:_3,CRUMBLE:v3,BREAKABLE:k3}=$e;fe();var Xp=Object.freeze({BODY_W:8,BODY_H:16,END_MARGIN:4,RUN_MAX:120,RUN_ACCEL:1200,RUN_DECEL:1400,RUN_TURN:1800,RUN_REDUCE:400,AIR_MULT:.65,GRAVITY:900,HALF_GRAV_THRESHOLD:40,MAX_FALL:300,FAST_FALL_MAX:400,JUMP_SPEED:285,JUMP_CUT_MULT:.45,COYOTE_TIME:.1,INPUT_BUFFER:.1,CORNER_CORRECTION:4,LEDGE_POP:4,ONEWAY_DROP_TIME:.15,LADDER_UP:60,LADDER_DOWN:90,LADDER_SNAP:120,HARD_LANDING_PX:48,STEP_UP:1,SLIDE_ANGLE:0,SLIDE_ACCEL:700,SLIDE_MAX:240,WALL_SLIDE_MAX:0,WALL_JUMP_X:0,WALL_JUMP_Y:270,WALL_JUMP_LOCK:.14,WALL_REACH:2,WALL_COYOTE:.08,SWIM:0,SWIM_DEPTH:8,SWIM_FLOAT:.75,SWIM_RUN_MAX:60,SWIM_DRAG:.5,SWIM_ACCEL:500,SWIM_RISE:50,SWIM_SINK:70,SWIM_STROKE:120,SWIM_JUMP:240}),D3=Object.freeze(["BODY_W","BODY_H","END_MARGIN","RUN_MAX","RUN_ACCEL","RUN_DECEL","RUN_TURN","RUN_REDUCE","GRAVITY","HALF_GRAV_THRESHOLD","MAX_FALL","FAST_FALL_MAX","JUMP_SPEED","CORNER_CORRECTION","LEDGE_POP","LADDER_UP","LADDER_DOWN","LADDER_SNAP","HARD_LANDING_PX","SLIDE_ACCEL","SLIDE_MAX","WALL_SLIDE_MAX","WALL_JUMP_X","WALL_JUMP_Y","WALL_REACH","SWIM_DEPTH","SWIM_RUN_MAX","SWIM_ACCEL","SWIM_RISE","SWIM_SINK","SWIM_STROKE","SWIM_JUMP"]);fe();fe();function jh(t={}){let e=t.scale??120*Ve(),n=t.speed??.35,r=t.seed??7,a=8,o=new Float32Array(a*7),s=new Float64Array(4);function i(){let c=s[0],u=s[1],f=l.time,m=f*(l.baseX||20)/e,p=0,M=0;for(let g=0;g<2;g++){let _=g===0?c/e-m:c/(e*.37)-m*2,h=g===0?u/(e*2)+f*n:f*n*2.3,d=Math.floor(_),y=Math.floor(h),x=_-d,T=h-y;x=x*x*(3-2*x),T=T*T*(3-2*T);let U=Math.imul((g===0?r:r+31)|0,2654435761),F=Math.imul(d|0,668265261),G=Math.imul(d+1|0,668265261),V=Math.imul(y|0,374761393),W=Math.imul(y+1|0,374761393),D=(F^V^U)>>>0;D=Math.imul(D^D>>>15,739982445)>>>0,D=Math.imul(D^D>>>12,695872825)>>>0;let Z=((D^D>>>15)>>>0)/4294967296;D=(G^V^U)>>>0,D=Math.imul(D^D>>>15,739982445)>>>0,D=Math.imul(D^D>>>12,695872825)>>>0;let C=((D^D>>>15)>>>0)/4294967296;D=(F^W^U)>>>0,D=Math.imul(D^D>>>15,739982445)>>>0,D=Math.imul(D^D>>>12,695872825)>>>0;let S=((D^D>>>15)>>>0)/4294967296;D=(G^W^U)>>>0,D=Math.imul(D^D>>>15,739982445)>>>0,D=Math.imul(D^D>>>12,695872825)>>>0;let nt=((D^D>>>15)>>>0)/4294967296,H=(Z+(C-Z)*x+(S-Z)*T+(Z-C-S+nt)*x*T)*2-1;g===0?p=H:M=H}let b=l.baseX+l.gust*(p*.75+M*.25),w=l.baseY+l.gust*.25*M;for(let g=0;g<a;g++){let _=g*7,h=o[_+5];if(h<=0)continue;let d=c-o[_],y=u-o[_+1],x=o[_+2],T=d*d+y*y;if(T>=x*x)continue;let U=(1-T/(x*x))*(h/o[_+6]);b+=o[_+3]*U,w+=o[_+4]*U}s[2]=b,s[3]=w}let l={time:0,baseX:t.x??0,baseY:t.y??0,gust:t.gust??30*Ve(),update(c){l.time+=c;for(let u=0;u<a;u++)o[u*7+5]>0&&(o[u*7+5]-=c)},sample(c,u,f){s[0]=c,s[1]=u,i(),f[0]=s[2],f[1]=s[3]},at(c,u){s[0]=c,s[1]=u,i();let f=Math.abs(l.baseX)+Math.abs(l.gust);return f>0?Math.min(1.5,Math.max(-1.5,Math.fround(s[2])/f)):0},puff(c,u,f,m,p,M=.4){let b=0,w=1/0;for(let _=0;_<a;_++)o[_*7+5]<w&&(w=o[_*7+5],b=_);let g=b*7;o[g]=c,o[g+1]=u,o[g+2]=f,o[g+3]=m,o[g+4]=p,o[g+5]=M,o[g+6]=M}};return l}var ak=Math.PI/180,rk=Object.freeze({}),Ul=6,qp=256,ok=new Float32Array(qp*Ul);var ik=new Float32Array(1);fe();cn();Jn();fe();var hk=Math.PI*2;var dk=new Float32Array(2),mk=Object.freeze(["wind","wave","ripple","noise","pulse","disturb"]);var Wn=0,Bl=1,so=2,lo=3,co=4,fo=5,Vn=6,qh=7,wa=8,Fi=0,jl=1,Ri=2,_k=Math.PI*2,Xh=new Float32Array(2);var Ya=(t,e,n=0)=>Ae(Math.round(t),Ae(Math.round(e),15470,n)*4294967296,n)*4294967296>>>0;function $s(t={}){let e=jh(t),n=(t.loop??0)>0?+t.loop:0;if(e.loopT=n,n>0){let r=120/(t.scale??120*Ve()),a=Ae(t.seed??7,119,3)*1024,o=Da(2.1/(t.speed??.35),n),s=(i,l,c)=>{let u=e.time-Math.floor(e.time/n)*n,f=(i+l*.5)*r+a;c[0]=e.baseX+e.gust*U0(f,u,o),c[1]=e.baseY+e.gust*.25*U0(f+211,u,o)};e.sample=s,e.at=(i,l)=>{s(i,l,Xh);let c=Math.abs(e.baseX)+Math.abs(e.gust);return c>0?Math.min(1.5,Math.max(-1.5,Xh[0]/c)):0},e.puff=()=>{}}return e}function Gs(t=16){let e=new Float32Array(t*wa),n={n:0,data:e,clear(){n.n=0},add(r,a,o,s,i,l,c=1,u=0){if(n.n>=t)return;let f=n.n++*wa;e[f]=r,e[f+1]=a,e[f+2]=o,e[f+3]=s,e[f+4]=i,e[f+5]=l,e[f+6]=c,e[f+7]=u},push(r,a,o){let s=0;for(let i=0,l=0;i<n.n;i++,l+=wa){let c=e[l+1],u=e[l+2]*.5;if(a<c-o||a>c+e[l+3]+o)continue;let f=r-e[l]-u,m=Math.max(0,Math.abs(f)-u);if(m>=o)continue;let M=((e[l+7]===Ri||f===0?e[l+4]:f)<0?-1:1)*(o-m)*e[l+6];Math.abs(M)>Math.abs(s)&&(s=M)}return s}};return n}var $p=254;function Ii(t,e=hn){let n=t;if(n&&n.off instanceof Int32Array)return n;if(!n||typeof n!="object")throw new Error("createPlane: needs { parallax, z, scale } or a layer ({ name, z, parallax })");let r=n.layer||null,a=n.z??(r?r.z:e.Z.ACTOR),o=n.parallax??(n.px!==void 0?n.px:r&&r.parallax!=null?r.parallax:e.parallaxOf(a)),s=typeof o=="number"?o:o[0],i=n.py??(typeof o=="number"?o:o[1]);if(!(a>0&&a<=1)||!Number.isFinite(s+i))throw new Error(`createPlane: z ${a} (0..1] and a finite parallax are needed`);let l=e.skyZ??.97,c=a>=l,u=c?$p/255:a;return{name:n.name??(r&&r.name)??"",px:s,py:i,z:u,zb:un(u),scale:n.scale>0?+n.scale:1,ox:n.ox??(r?r.x||0:n.x||0),oy:n.oy??(r?r.y||0:n.y||0),behind:u>e.behind,off:new Int32Array(2),sky:c}}function $h(t,e,n=hn.tol??.045){let r=-1,a=n;for(let c=0;c<e.length;c++){let u=e[c],f=u.parallax??1;if((typeof f=="number"?f:f[0])===1&&(typeof f=="number"?f:f[1])===1)continue;let m=Math.abs(t.z-u.z);m<a&&(a=m,r=c)}let o=r<0?1:e[r].parallax??1,s=typeof o=="number"?o:o[0],i=typeof o=="number"?o:o[1];if(Math.abs(s-t.px)<1e-6&&Math.abs(i-t.py)<1e-6)return"";let l=r<0?"the play plane (no parallax layer is within "+n+" of it)":`layer "${e[r].name??r}" (z ${e[r].z})`;return`plane${t.name?` "${t.name}"`:""} at z ${Math.round(t.z*1e3)/1e3} scrolls at parallax ${t.px}${t.py!==t.px?` / ${t.py}`:""} but its depth falls in ${l}, parallax ${s}${i!==s?` / ${i}`:""}: its kits take that layer's light, haze and fog, which then slide over them when the camera moves. Use createPlane({ layer }) or give the plane that parallax`}function Xl(t,e,n){return t.off[0]=t.ox-Math.floor(e*t.px)+Math.floor(e),t.off[1]=t.oy-Math.floor(n*t.py)+Math.floor(n),t}function Ka(t,e,n,r){return e&&(t.plane=Ii(e),typeof n=="number"?t.origin=new Float32Array([n,r??0]):n&&(t.origin=n)),t}var Gp=Cn({});function Ws(){let t=null,e=0,n=0,r=-1,a=1,o=0,s=0,i=new Float32Array(64),l=new Float32Array(64),c=new Float32Array(64*Ir),u=[],f=w=>a===1||w<1.5?w:Math.max(1,w*a),m=w=>a===1?w+e:Math.floor(w*a+o)+.5,p=w=>a===1?w+n:Math.floor(w*a+s)+.5,M=w=>{let g=typeof w[0]=="number",_=g?w.length>>1:w.length,h=u[_]||(u[_]=new Float32Array(_*2));for(let d=0;d<_;d++){let y=w[d],x=g?w[d*2]:y.length!==void 0?y[0]:y.x,T=g?w[d*2+1]:y.length!==void 0?y[1]:y.y;h[d*2]=x*a+o,h[d*2+1]=T*a+s}return h},b={get target(){return t},bind(w,g,_,h=-1,d=1,y=0,x=0){return t=w,e=Math.round(g),n=Math.round(_),r=h|0,a=d>0?d:1,o=y*(1-a)+e,s=x*(1-a)+n,b},plane(w,g,_,h){let d=_?_[0]:h?h[0]+h[2]*.5:0,y=_?_[1]:h?h[1]+h[3]:0;return b.bind(w,g.off[0],g.off[1],g.zb,g.scale,d,y)},resetStyle(){return t.resetStyle(),r>=0&&t.styleZ(Gp,r),b},style(w){return r>=0?t.styleZ(w,r):t.style(w),b},styleZ(w,g){return t.styleZ(w,r>=0?r:g),b},rect(w,g,_,h,d,y=0){if(a===1)return t.rect(w+e,g+n,_,h,d,y),b;let x=Math.round(w*a+o),T=Math.round(g*a+s);return _===0||h===0||t.rect(x,T,Math.max(1,Math.round((w+_)*a+o)-x),Math.max(1,Math.round((g+h)*a+s)-T),d,y),b},pixel(w,g,_){return t.pixel(a===1?w+e:Math.floor(w*a+o),a===1?g+n:Math.floor(g*a+s),_),b},line(w,g,_,h,d,y){return t.line(m(w),p(g),m(_),p(h),f(d),y),b},capsule(w,g,_,h,d,y,x){return t.capsule(w*a+o,g*a+s,_*a+o,h*a+s,d*a,y*a,x),b},circle(w,g,_,h){return a===1?t.circle(w+e,g+n,_,h):t.circle(Math.floor(w*a+o)+.5,Math.floor(g*a+s)+.5,Math.max(.5,Math.round(_*a-.5)+.5),h),b},ellipse(w,g,_,h,d,y){return t.ellipse(w*a+o,g*a+s,Math.max(.5,_*a),Math.max(.5,h*a),d,y),b},tri(w,g,_,h,d,y,x){return t.tri(w*a+o,g*a+s,_*a+o,h*a+s,d*a+o,y*a+s,x),b},quad(w,g,_,h,d,y,x,T,U){return t.quad(w*a+o,g*a+s,_*a+o,h*a+s,d*a+o,y*a+s,x*a+o,T*a+s,U),b},poly(w,g){return t.poly(M(w),g),b},strip(w,g,_){return t.strip(M(w),typeof g=="number"?f(g):g,_),b},polyline(w,g,_,h,d,y=0){if(_<2)return b;i.length<_&&(i=new Float32Array(_*2),l=new Float32Array(_*2));let x=a!==1&&typeof h=="number"&&h<1.5;for(let T=0;T<_;T++){let U=w[y+T]*a+o,F=g[y+T]*a+s;i[T]=x?Math.floor(U)+.5:U,l[T]=x?Math.floor(F)+.5:F}return t.polyline(i,l,_,typeof h=="number"?f(h):h,d,0),b},lines(w,g,_=-1,h=0){if(g<=0)return b;let d=Ir;c.length<g*d&&(c=new Float32Array(g*d*2));for(let y=0,x=h*d,T=0;y<g;y++,x+=d,T+=d){let U=w[x+4],F=a!==1&&U<1.5,G=w[x]*a+o,V=w[x+1]*a+s,W=w[x+2]*a+o,D=w[x+3]*a+s;c[T]=F?Math.floor(G)+.5:G,c[T+1]=F?Math.floor(V)+.5:V,c[T+2]=F?Math.floor(W)+.5:W,c[T+3]=F?Math.floor(D)+.5:D,c[T+4]=a===1||U<1.5?U:Math.max(1,U*a),c[T+5]=w[x+5]}return t.lines(c,g,_,0),b}};return b}function ql(){let t=null,e=0,n=0,r=0,a={z:0},o=new Float32Array(64),s=new Float32Array(32),i={get target(){return t},get skipAir(){return!!(t&&t.skipAir)},bind(l,c,u,f=0){return t=l,e=Math.round(c),n=Math.round(u),r=f>0?f:0,a.z=r,r>0&&t.style(a),i},plane(l,c){return i.bind(l,c.off[0],c.off[1],c.z)},resetStyle(){return t.resetStyle(),r>0&&t.style(a),i},style(l){return t.style(l),r>0&&l.z!==void 0&&t.style(a),i},mirrorStyle(l){return t.mirrorStyle(l),i},shimmerStyle(l){return t.shimmerStyle(l),i},causticStyle(l){return t.causticStyle(l),i},veilStyle(l){return t.veilStyle(l),i},streakStyle(l){return t.streakStyle(l),i},mirror(l,c,u,f,m,p=16777215,M=1,b=0){return t.mirror(l+e,c+n,u,f,m+n,p,M,b),i},shimmer(l,c,u,f,m=1,p=0){return t.shimmer(l+e,c+n,u,f,m,p),i},caustic(l,c,u,f,m,p=1,M=0){return t.caustic(l+e,c+n,u,f,m,p,M),i},veil(l,c,u,f,m,p=1,M=0,b=0){return t.veil(l+e,c+n,u,f,m,p,M,b),i},veilRect(l,c,u,f,m,p=1,M=0,b=0){return t.veilRect(l+e,c+n,u,f,m,p,M,b),i},plume(l,c,u,f,m,p,M,b=1,w=0,g=0,_=0,h=0){return t.plume(l+e,c+n,u+e,f+n,m,p,M,b,w,g,_,h),i},streak(l,c,u,f,m,p=1,M=0,b=0){return t.streak(l+e,c+n,u,f,m,p,M,b),i},tri(l,c,u,f,m,p,M,b=1){return t.tri(l+e,c+n,u+e,f+n,m+e,p+n,M,b),i},quad(l,c,u,f,m,p,M,b,w,g=1){return t.quad(l+e,c+n,u+e,f+n,m+e,p+n,M+e,b+n,w,g),i},poly(l,c,u=1,f=l.length>>1){s.length<f*2&&(s=new Float32Array(f*4));for(let m=0;m<f;m++)s[m*2]=l[m*2]+e,s[m*2+1]=l[m*2+1]+n;return t.poly(s,c,u,f),i},band(l,c,u,f,m,p,M,b=1){return t.band(l+e,c+n,u+e,f+n,m,p,M,b),i},ring(l,c,u,f,m,p=1,M=1){return t.ring(l+e,c+n,u,f,m,p,M),i},star(l,c,u,f,m=1,p=1){return t.star(l+e,c+n,u,f,m,p),i},ellipse(l,c,u,f,m,p=1){return t.ellipse(l+e,c+n,u,f,m,p),i},glow(l,c,u,f,m=1,p=2){return t.glow(l+e,c+n,u,f,m,p),i},rect(l,c,u,f,m,p=1){return t.rect(l+e,c+n,u,f,m,p),i},line(l,c,u,f,m,p,M=1){return t.line(l+e,c+n,u+e,f+n,m,p,M),i},circle(l,c,u,f,m=1){return t.circle(l+e,c+n,u,f,m),i},point(l,c,u,f,m=1){return t.point(l+e,c+n,u,f,m),i},pixel(l,c,u,f=1){return t.point(l+e,c+n,1,u,f),i},points(l,c){o.length<c*6&&(o=new Float32Array(c*12));for(let u=0,f=0;u<c;u++,f+=6)o[f]=l[f]+e,o[f+1]=l[f+1]+n,o[f+2]=l[f+2],o[f+3]=l[f+3],o[f+4]=l[f+4],o[f+5]=l[f+5];return t.points(o,c),i}};return i}fe();var Gh=1,$l=2,Wh=4,Hh=8,Gl=15,Vh=80,Wl=8,Wp=Object.freeze({blend:"alpha",lit:!1,gain:1,z:0,air:!1,on:null,absorb:1});function Yh(t={}){let e=t.wind&&t.wind.loopT||0,n=(t.loop??0)>0?+t.loop:e;if(t.wind&&e!==n)throw new Error(`createLife({ loop: ${n} }) needs a wind with the same loop: createWind({ loop: ${n} }) (this wind has loop ${e})`);let r=t.wind??$s({seed:t.seed??7,loop:n||void 0}),a=Gs(t.disturbers??16),o=new Float64Array(qh);o[co]=t.view?t.view[0]:kn().w,o[fo]=t.view?t.view[1]:kn().h,o[Vn]=n;let s={v:o,wind:r,dist:a,events:t.events??null,particles:t.particles??null,collider:t.collider??null,emit:t.emit??{}},i={v:o,wind:r,dist:Gs(1),get events(){return s.events},particles:null,collider:null,get emit(){return s.emit}},l=Ws(),c=ql(),u=Ws(),f=ql(),m=Gs(t.disturbers??16),p=new Float32Array(2),M={v:o,wind:r,dist:m,get events(){return s.events},get particles(){return w&&s.particles?g(w):s.particles},get collider(){return s.collider},get emit(){return s.emit}},b=[],w=null,g=B=>{let at=s.particles;if(B.psOf===at)return B.ps;B.psOf=at,B.ems.length=0;let dt=B.ps=Object.create(at);return dt.burst=(Rt,L,et,ft,rt,it,xt,yt)=>at.burst(Rt,L+B.ox,et+B.oy,ft,rt,it,xt,yt),dt.emitter=(Rt,L,et)=>{let ft=at.emitter(Rt,L+B.ox,et+B.oy),rt={type:Rt,x:L,y:et,vx:0,vy:0,active:!0,rate:ft.rate,angle:NaN,real:ft,dead:!1,remove(){rt.dead=!0,ft.remove()}};return B.ems.push(rt),rt},dt},_=B=>{let at=B.ems;for(let dt=at.length-1;dt>=0;dt--){let Rt=at[dt],L=Rt.real;if(Rt.dead){at.splice(dt,1);continue}let et=Rt.x+B.ox,ft=Rt.y+B.oy;L.x!==et&&(L.x=et),L.y!==ft&&(L.y=ft),L.vx!==Rt.vx&&(L.vx=Rt.vx),L.vy!==Rt.vy&&(L.vy=Rt.vy),L.active!==Rt.active&&(L.active=Rt.active),L.rate!==Rt.rate&&(L.rate=Rt.rate),L.angle!==Rt.angle&&(L.angle===L.angle||Rt.angle===Rt.angle)&&(L.angle=Rt.angle)}},h=null,d=null,y=new Int32Array(2),x=(B,at)=>(d!==B&&(d=B,h=Object.create(B),h.addLight=dt=>{let Rt=dt.x,L=dt.y;dt.x=Rt+y[0],dt.y=L+y[1],B.addLight(dt),dt.x=Rt,dt.y=L}),y[0]=at.ox,y[1]=at.oy,h),T=(B,at)=>{if(typeof B.tip=="function"){B.tip(at);return}if(B.pos&&B.pos.length>=2){at[0]=B.pos[0],at[1]=B.pos[1];return}if(typeof B.x=="number"&&typeof B.y=="number"){at[0]=B.x,at[1]=B.y;return}at[0]=B.bounds[0]+B.bounds[2]*.5,at[1]=B.bounds[1]+B.bounds[3]*.5},U=(B,at)=>{let dt=at.parent;if((B.plane||null)!==(dt.plane||null)&&(B.plane=dt.plane||null),T(dt,p),at.off){at.ox=Math.round(p[0]-at.bx+at.dx),at.oy=Math.round(p[1]-at.by+at.dy);return}B.setFace&&typeof dt.face=="number"&&dt.face!==at.face&&(at.face=dt.face,B.setFace(dt.face)),B.moveTo(p[0]+at.dx*(at.face<0?-1:1),p[1]+at.dy)},F=B=>{let at=a.data,dt=m.data,Rt=a.n*wa;for(let L=0;L<Rt;L+=wa)dt[L]=at[L]-B.ox,dt[L+1]=at[L+1]-B.oy,dt[L+2]=at[L+2],dt[L+3]=at[L+3],dt[L+4]=at[L+4],dt[L+5]=at[L+5],dt[L+6]=at[L+6],dt[L+7]=at[L+7];m.n=a.n},G=ge(t.unit??t.view).k,V=t.updateMargin??40*G,W=t.drawMargin??96*G,D=t.lightMargin??160*G,Z=t.maxLights??10,C=t.maxAreas??8,S=[],nt=t.layers?Array.isArray(t.layers.layers)?t.layers.layers:t.layers:null,H=[],A=[],k=new Uint8Array(32),E=new Uint8Array(32),N=new Uint8Array(32),tt=new Float64Array(32),q=new Uint8Array(32),j={kits:0,active:0,reactive:0,lights:0,particles:0,moved:0,reacted:0},Q=null,z=!1,I=0,P=0,X=!1,ot=new Float64Array([0,-1,0]),gt=0,Tt=1,St=2,Ot={x:0,y:0,w:0,h:0},kt={x:0,y:0,w:0,h:0},ht={},zt=[];for(let B=0;B<C;B++)zt.push({x:0,y:0,w:0,h:0,color:null,gain:1,shape:"pool",falloff:void 0,onMaterial:void 0,owner:ht});function ct(){Q&&(o[so]=Q.x,o[lo]=Q.y);let B=o[so],at=o[lo],dt=o[co],Rt=o[fo];for(let L=0;L<S.length;L++){let et=S[L].bounds,ft=S[L].plane,rt=b[L],it=B,xt=at;if(ft&&(Xl(ft,B,at),it=B-ft.off[0],xt=at-ft.off[1]),rt&&rt.off&&(it-=rt.ox,xt-=rt.oy),!Number.isFinite(et[0]+et[1]+et[2]+et[3])){k[L]=Gl;continue}let yt=Math.max(it-et[0]-et[2],et[0]-it-dt,0),Ct=Math.max(xt-et[1]-et[3],et[1]-xt-Rt,0),Ut=yt>Ct?yt:Ct;k[L]=(Ut<=V?Gh:0)|(Ut<=W?$l:0)|(Ut<=D?Wh:0)|(Ut<=0?Hh:0)}}function Lt(B,at,dt){let Rt=B.bounds,L=dt.data,et=!1;Ot.x=Rt[0],Ot.y=Rt[1],Ot.w=Rt[2],Ot.h=Rt[3];for(let ft=0,rt=0;ft<dt.n;ft++,rt+=wa){if(L[rt+7]===Ri||(kt.x=L[rt],kt.y=L[rt+1],kt.w=L[rt+2],kt.h=L[rt+3],!wh(Ot,kt)))continue;let it=B.stat[1];B.bump(L[rt]+L[rt+2]*.5,L[rt+1]+L[rt+3]*.5,L[rt+4],L[rt+5])&&(!E[at]&&!et&&B.stat[1]===it&&(B.stat[1]=it+1),et=!0)}E[at]=et?1:0}let Et={ctx:s,kits:S,stats:j,warnings:H,add(B,at){if(!B||typeof B.update!="function"||!B.bounds||B.bounds.length<4||!B.stat||B.stat.length<2)throw new Error("life.add: not a LiveKit (needs update(dt, ctx), bounds [x, y, w, h] and stat [moved, reactions])");if(at&&at.plane&&Ka(B,at.plane,at.x,at.y),S.includes(B))return B;if(nt&&B.plane&&!A.includes(B.plane)){A.push(B.plane);let dt=$h(B.plane,nt);dt&&(H.push(dt),console.warn(`[pixelcore] life.add: ${dt}`))}if(S.length>=k.length){let dt=Rt=>{let L=new Rt.constructor(Rt.length*2);return L.set(Rt),L};k=dt(k),E=dt(E),N=dt(N),tt=dt(tt),q=dt(q)}return k[S.length]=Gl,E[S.length]=0,q[S.length]=0,S.push(B),b.push(null),j.kits=S.length,typeof B.attach=="function"&&B.attach(B.plane?i:s),B},remove(B){let at=S.indexOf(B);if(at<0)return!1;B.sleep&&B.sleep(B.plane?i:s),S.splice(at,1),b.splice(at,1);for(let dt=0;dt<b.length;dt++)b[dt]&&b[dt].parent===B&&(b[dt]=null);return k.copyWithin(at,at+1),E.copyWithin(at,at+1),q.copyWithin(at,at+1),j.kits=S.length,!0},attach(B,at,dt=0,Rt=0){at&&!S.includes(at)&&Et.add(at),Et.add(B);let L=S.indexOf(B);if(!at)return b[L]=null,B;if(at===B)throw new Error("life.attach: a kit cannot ride itself");T(at,p);let et=typeof B.moveTo!="function",ft=b[L]={parent:at,dx:Math.round(dt),dy:Math.round(Rt),bx:p[0],by:p[1],ox:0,oy:0,off:et,face:1,ps:null,psOf:null,ems:[]};return typeof B.carried=="function"&&B.carried(at),U(B,ft),!et&&typeof B.compose=="function"&&B.compose(),B},carrierOf(B){let at=S.indexOf(B);return at>=0&&b[at]?b[at].parent:null},actor(B,at=0,dt=0){a.add(B.x,B.y,B.w,B.h,at,dt,1,Fi)},impact(B,at,dt,Rt=Vh){a.add(B-dt,at-dt,dt*2,dt*2,0,Rt,Math.min(2,Math.max(.25,Math.abs(Rt)/Vh)),jl)},update(B,at){if(at&&(Q=at),B!==ot[Tt]||o[Wn]!==ot[St]){ot[gt]=o[Wn],I=0,ot[Tt]=B;let ft=n>0&&B>0?Math.round(n/B):0;P=ft>0&&Math.abs(ft*B-n)<1e-6?ft:0}I++,P&&I>=P&&(I-=P),ot[St]=o[Wn]=ot[gt]+I*B,o[Bl]=B,n>0?r.time=o[Wn]:r.update(B),z=!0,ct();let dt=0,Rt=0,L=0,et=0;for(let ft=0;ft<S.length;ft++){let rt=S[ft],it=k[ft],xt=b[ft],yt=rt.plane?i:s;w=null,xt&&(U(rt,xt),xt.off&&yt===s&&(F(xt),yt=M,w=xt)),it&Gh?(q[ft]=1,rt.bump&&a.n&&yt!==i?Lt(rt,ft,yt.dist):E[ft]=0,rt.update(B,yt),L+=rt.stat[0]):(q[ft]&&(q[ft]=0,rt.sleep&&rt.sleep(yt)),(rt.areas||rt.always)&&(rt.tick?rt.tick(B,yt):rt.update(B,yt))),w&&w.ems.length&&_(w),it&Hh&&(dt++,rt.reactive&&yt!==i&&Rt++),et+=rt.stat[1]}w=null,a.clear(),j.active=dt,j.reactive=Rt,j.moved=Math.round(L*100)/100,j.reacted=et,j.particles=s.particles?s.particles.count|0:0},draw(B,at=0,dt){dt&&(Q=dt),at===0&&(z||dt)&&ct();for(let Rt=0;Rt<S.length;Rt++){let L=S[Rt];if(!(k[Rt]&$l)||!L.draw)continue;let et=b[Rt],ft=L.plane?l.plane(B,L.plane,L.origin,L.bounds):B;et&&et.off&&(ft=u.bind(ft,et.ox,et.oy)),w=et&&et.off&&!L.plane?et:null,L.draw(ft,L.plane?i:w?M:s,at)}w=null},drawFx(B){for(let at=0;at<S.length;at++){let dt=S[at];if(!(k[at]&$l)||!dt.drawFx)continue;let Rt=b[at],L=dt.plane&&dt.fxSpace!=="world"?c.plane(B,dt.plane):B;Rt&&Rt.off&&(L=f.bind(L,Rt.ox,Rt.oy)),w=Rt&&Rt.off&&!dt.plane?Rt:null,dt.drawFx(L,dt.plane?i:w?M:s),B.resetStyle?B.resetStyle():B.style(Wp)}w=null},lights(B){let at=0,dt=1;for(let L=0;L<S.length;L++){let et=S[L];et.sync&&et.sync(B,et.plane?i:s),N[L]=k[L]&Wh&&et.lights?et.lit!==!1&&et.casts!==!1&&!(et.plane&&et.plane.behind)?1:3:0,N[L]===1&&at++}if(at>Z){let L=o[so]+o[co]*.5,et=o[lo]+o[fo]*.5;for(let ft=0;ft<S.length;ft++){if(!N[ft])continue;let rt=S[ft].bounds,it=S[ft].plane,xt=b[ft],yt=xt&&xt.off,Ct=rt[0]+rt[2]*.5+(it?it.off[0]:0)+(yt?xt.ox:0)-L,Ut=rt[1]+rt[3]*.5+(it?it.off[1]:0)+(yt?xt.oy:0)-et;tt[ft]=(Number.isFinite(Ct+Ut)?Ct*Ct+Ut*Ut:0)-(S[ft].important?1e12:0)}for(let ft=0;ft<Z;ft++){let rt=-1;for(let it=0;it<S.length;it++)N[it]===1&&(rt<0||tt[it]<tt[rt])&&(rt=it);N[rt]=2}dt=2}let Rt=0;for(let L=0;L<S.length;L++){if(N[L]!==dt&&N[L]!==3)continue;let et=b[L],ft=et&&et.off;w=ft&&!S[L].plane?et:null;let rt=S[L].lights(ft?x(B,et):B,S[L].plane?i:w?M:s);Rt+=typeof rt=="number"?rt:N[L]===3?0:1}return w=null,j.lights=Rt,Rt},areas(B){let at=B.areas;Array.isArray(at)||(at=B.areas=[]);let dt=0;for(let ft=0;ft<at.length;ft++){let rt=at[ft];rt&&rt.owner!==ht&&(at[dt++]=rt)}let Rt=Math.min(zt.length,C-dt),L=0,et=0;for(let ft=0;ft<S.length;ft++){let rt=S[ft].areas;if(rt)for(let it=0;it<rt.length;it++){let xt=rt[it];if(!(xt.level*Wl>=.5)||!(xt.gain>0))continue;if(L>=Rt){et++;continue}let yt=zt[L++];yt.x=xt.x,yt.y=xt.y,yt.w=xt.w,yt.h=xt.h,yt.color=xt.color,yt.shape=xt.shape,yt.gain=xt.gain*Math.round(Math.min(1,xt.level)*Wl)/Wl,yt.falloff=xt.falloff,yt.onMaterial=xt.onMaterial,at[dt+L-1]=yt}}return at.length!==dt+L&&(at.length=dt+L),et>0&&!X&&(X=!0,console.warn(`[pixelcore] life.areas: ${et+L} spills are lit but only ${Math.max(0,Rt)} fit (maxAreas ${C}, the scene's own first); the last added are left out`)),L},reset(){for(let B=0;B<S.length;B++){let at=S[B];at.sleep&&at.sleep(at.plane?i:s),at.reset&&at.reset(),k[B]=Gl,E[B]=0,q[B]=0}a.clear(),o[Wn]=0,ot[gt]=0,I=0,ot[St]=0,ot[Tt]=-1,r.time=0,z=!1,j.active=j.reactive=j.lights=j.particles=j.moved=j.reacted=0}};return Et}fe();Jn();cn();fe();var Dk=Math.PI*2;Jn();cn();fe();fe();zo();var Pk=Math.PI*2,Uk=Object.freeze({squash:Object.freeze({f:7,z:.35}),lean:Object.freeze({f:5,z:.9}),look:Object.freeze({f:4,z:.8}),tip:Object.freeze({f:3,z:.3}),cloth:Object.freeze({f:4.5,z:.45}),pose:Object.freeze({f:6,z:1}),snap:Object.freeze({f:14,z:1}),whip:Object.freeze({f:11,z:.55}),drift:Object.freeze({f:1.2,z:1}),aim:Object.freeze({f:6,z:.5}),heavy:Object.freeze({f:2.5,z:.7})}),Bk=new Float64Array(2);function Vp(t){return t=Math.imul(t^2654435769,2246822507),t^=t>>>13,t=Math.imul(t,3266489909),t^=t>>>16,(t>>>0)/4294967296}function Qh(t,e=64){let n=new Float32Array(e);for(let r=0;r<e;r++)n[r]=Vp(r+t*13);return n}Jn();cn();var Co=Object.freeze({steady:{base:1,breath:.006,breathS:5.2,share:0,wave:"none",hz:0,amp:0,reach:1,duty:1},flame:{base:1,breath:.006,breathS:5.2,share:.3,wave:"step",hz:6,amp:.1,reach:.45,duty:1},gutter:{base:.4,breath:0,breathS:5.2,share:.6,wave:"drop",hz:5,amp:.5,reach:.7,duty:.6},pulse:{base:.4,breath:0,breathS:5.2,share:.6,wave:"sine",hz:1/2.4,amp:0,reach:1,duty:1},neon:{base:.65,breath:0,breathS:5.2,share:.35,wave:"drop",hz:12,amp:.25,reach:1,duty:.94},strobe:{base:0,breath:0,breathS:5.2,share:1,wave:"square",hz:2,amp:0,reach:1,duty:.5}}),Jh={wall:{model:"flame",radius:80},hanging:{model:"flame",radius:64},beacon:{model:"pulse",radius:110,important:!0},timed:{model:"flame",lit:!1,timer:{duration:8,gutter:1.5,rearm:2}},remote:{model:"steady",lit:!1,timer:{delay:.2,travel:240}},day:{model:"flame",radius:80,daylight:!0,cap:.3}},qr=Object.freeze({intensity:.4,radius:.6,spill:.5,spillGain:.45,gi:.5,glass:.65,warm:.5,cap:.3}),Hl=Object.freeze({bracket:{w:5,h:7,arm:5,post:0},post:{w:5,h:7,arm:0,post:22},lantern:{w:6,h:8,arm:0,post:0}}),Vl=[0,90,150,210],t0=(t,e)=>Math.min(255,Math.round((t>>16&255)*e))<<16|Math.min(255,Math.round((t>>8&255)*e))<<8|Math.min(255,Math.round((t&255)*e)),Ql=(t,e)=>Math.round((t>>16&255)+(255-(t>>16&255))*e)<<16|Math.round((t>>8&255)+(255-(t>>8&255))*e)<<8|Math.round((t&255)+(255-(t&255))*e),Yp=4;function Bo(t,e,n=2,r){let a=Or(e),o=-1,s=1/0;for(let i=0;i<t.length;i++){let l=t[i];if(r&&r.includes(l))continue;let c=Or(l);if(c[0]>=n)continue;let u=(c[0]-a[0])*(c[0]-a[0])+Yp*((c[1]-a[1])*(c[1]-a[1])+(c[2]-a[2])*(c[2]-a[2]));u<s&&(s=u,o=l)}return o}function td(t,e){let n=t0(t,.26),r=Math.round(((n>>16&255)+(n>>8&255)+(n&255))/3),o=[Math.round(((n>>16&255)+r)/2)<<16|Math.round(((n>>8&255)+r)/2)<<8|Math.round(((n&255)+r)/2),t0(t,.58),t0(t,.82),t];if(!e||!e.length)return o;let s=[0,0,0,0],i=[];for(let l=3,c=2;l>=0;l--){let u=Bo(e,o[l],c,i);s[l]=u<0?l<3?s[l+1]:Bo(e,o[l]):u,i.push(s[l]),c=Or(s[l])[0]}return s}var Kp=(t,e)=>[Bo(t,t0(e,.7)),Bo(t,e),Bo(t,Ql(e,.6))];var Yl=t=>t<=0?0:t<.5?1:t<1?2:3,Hs=0,Po=1,Uo=2,uo=3,ed=4,Vs=12,nd=Math.PI*2,Oi=1e-4,sa=0,la=1,ea=2,Ys=3,ir=4,Ks=5,Zs=6,Kl=7,ad=8,Zl=9,_r=10,Qs=11,Js=12,Zp=13,bn=0,Ni=1,ho=2,Qp=3;function rd(t,e){let n=typeof t=="number"?ur(t):t;return e[0]=n?n[0]:1,e[1]=n?n[1]:1,e[2]=n?n[2]:1,e}function Jl(t){let e=ge(t.unit).k,n=t.preset?Jh[t.preset]:null,r=n?tr(n,["radius"],e):null;if(t.preset&&!r)throw new Error(`createLamp: no preset "${t.preset}" (have: ${Object.keys(Jh).join(", ")})`);let a={...r,...t},o={...r&&r.timer,...t.timer};r&&r.timer&&r.timer.travel&&!(t.timer&&t.timer.travel!==void 0)&&(o.travel=r.timer.travel*e);let s=a.daylight===!0?1:Math.min(1,Math.max(0,+(a.daylight??0)||0)),i=bt=>1+(bt-1)*s,l=Co[a.model??"steady"]||Co.steady,c=typeof a.cap=="number"&&a.cap>0?a.cap:1/0,u=l.base*(1+l.breath)+l.share*(l.wave==="step"?1+l.amp:1),f=(a.radius??80*e)*i(qr.radius),m=Math.min((a.intensity??1)*i(qr.intensity),c/Math.max(1e-6,u)),p=Ya(a.x,a.y,a.seed??0),M=a.soft??s>=.5,b=Math.max(0,Math.min(1.5,a.warm??qr.warm*s)),w=a.palette&&a.palette.length?a.palette:null,g=a.plane?Ii(a.plane):null,_=Co[a.model??"steady"]||Co.steady,h=Co.gutter,d=o.delay??0,y=o.travel??0,x=o.duration??0,T=o.rearm??-1,U=o.gutter??(x>0?1.2:0),F=a.fade??.2,G=a.proximity||null,V=G?G.radius*G.radius:0,W=G?G.hold??0:0,D=a.follow||null,Z=!!D&&typeof D.length=="number",C=new Float32Array(Zp),S=new Int32Array(Qp),nt=Qh(p&65535),H=p%97*.083,A=[null,null],k=!1,E=0,N=null,tt=rd(a.color,new Float32Array(3));if(b>0){let bt=Math.max(tt[0],tt[1],tt[2]);if(bt>0)for(let jt=0;jt<3;jt++)tt[jt]=bt*Math.pow(tt[jt]/bt,1+b)}let q={x:.5,y:.5,color:tt,intensity:.5,radius:.5,kind:a.kind??"point",gi:(a.gi??1)*i(qr.gi),soft:!!M,important:!!a.important,name:a.name??""},j={x:.5,y:.5,color:tt,intensity:.5,radius:.5,kind:a.kind??"point",gi:0,soft:!!M,important:!1,name:a.name?a.name+":swing":""},Q=a.spill,z=Q?[{x:a.x+(Q.dx??0),y:a.y+(Q.dy??0),w:Q.w*i(qr.spill),h:Q.h*i(qr.spill),color:Q.color===void 0?Float32Array.from(tt):rd(Q.color,new Float32Array(3)),gain:(Q.gain??1)*i(qr.spillGain),shape:Q.shape??"pool",level:0,falloff:Q.falloff,onMaterial:Q.onMaterial}]:void 0,I={id:a.id??a.name??p,x:a.x,y:a.y,lamp:null},P=typeof a.fixture=="string"?{preset:a.fixture}:a.fixture||null;if(P&&P.preset&&!Hl[P.preset])throw new Error(`createLamp: no fixture "${P.preset}" (have: ${Object.keys(Hl).join(", ")})`);let X=P?{...Hl[P.preset??"lantern"],...P}:null,ot=null,gt=null,Tt=[],St=new Int16Array(4),Ot=0;if(X){let bt=Math.max(3,Math.round(X.w)),jt=Math.max(4,Math.round(X.h)),$t=(X.side??-1)<0?-1:1,Vt=-(bt>>1),Bt=-(jt>>1),ae=X.colors&&X.colors.length>=3?X.colors:[2894892,4868682,7105644],Fe=X.glass??(typeof a.color=="number"?a.color:14211288);gt=typeof Fe=="number"?td(Fe,w):Fe.length>=4?Fe:td(Fe[Fe.length-1],w),Ot=w?Bo(w,Ql(gt[3],.45)):Ql(gt[3],.45);for(let Se=0;Se<3;Se++)Tt.push(ae[Se]);Tt.push(gt[0],gt[1],gt[2],gt[3],Ot),St[0]=Vt+1,St[1]=Bt+2,St[2]=bt-2,St[3]=jt-3;let ve=[];if(ve.push(Vt+(bt>>1),Bt,1,1,ae[1],Vt,Bt+1,bt,1,ae[0],Vt,Bt+2,1,jt-3,ae[1],Vt+bt-1,Bt+2,1,jt-3,ae[1],Vt,Bt+jt-1,bt,1,ae[0]),X.arm>0){let Se=Math.round(X.arm),Tn=$t<0?Vt-Se:Vt+bt-1+Se,Oe=Math.min(Tn,Vt+(bt>>1)),Ne=Math.max(Tn,Vt+(bt>>1));ve.push(Oe,Bt-2,Ne-Oe+1,1,ae[0],Vt+(bt>>1),Bt-1,1,1,ae[0],Tn,Bt-3,1,4,ae[1])}if(X.post>0){let Se=Math.round(X.post);ve.push(Vt+(bt>>1),Bt+jt,1,Se,ae[1],Vt+(bt>>1)-1,Bt+jt+Se-1,3,1,ae[0],Vt+(bt>>1)-1,Bt+jt,3,1,ae[2])}ot=new Int32Array(ve)}let kt=a.flame??((_===Co.flame||_===h)&&!D&&!a.switch&&!X),ht=a.colors&&a.colors.length>=3?a.colors:w?Kp(w,typeof a.color=="number"?a.color:13684944):[10132122,13684944,16777215];kt&&Tt.push(ht[1],ht[2]);let zt=a.z??En.PROP-.02,ct=(a.front??0)>=.5?1:0,Lt=[70,130,190,230].map(bt=>Cn({z:zt,occ:0,emis:bt,outline:null,shade:"flat"})),Et=Cn({z:zt-.002,occ:0,emis:200,emisGI:0,outline:null,shade:"flat"}),B=X?Cn({z:zt,occ:0,emis:0,emisGI:null,outline:null,shade:"flat"}):null,at=X?(X.emissive??Math.round(Vl[3]*i(qr.glass)))/Vl[3]:1,dt=X?Vl.map(bt=>Cn({z:zt,occ:0,emis:Math.min(255,Math.round(bt*at)),emisGI:bt>0?0:null,outline:null,shade:"flat"})):null,Rt=(bt,jt)=>{let $t=qt.plane||null;if(L=$t,et=bt,ft=jt,!z)return;if(!$t||!$t.behind){z[0].x=a.x+(Q.dx??0),z[0].y=a.y+(Q.dy??0);return}let Vt=Q,Bt=a.x+(Vt.dx??0)+$t.ox,ae=a.y+(Vt.dy??0)+$t.oy,Fe=$t.px>0?(Bt-bt*.5*(1-$t.px))/$t.px:Bt,ve=$t.py>0?(ae-jt*.5*(1-$t.py))/$t.py:ae;z[0].x=Fe<bt*.5?Bt:Fe,z[0].y=ve<jt*.5?ae:ve},L=null,et=a.view?a.view[0]:kn().w,ft=a.view?a.view[1]:kn().h,rt=()=>{Rt(et,ft),Kt()},it=new Float64Array(3),xt=_.breathS,yt=_.hz>0?1/_.hz:1,Ct=bt=>{it[1]=bt,xt=Da(_.breathS,bt),yt=Da(_.hz>0?1/_.hz:1,bt),A[0]=A[1]=null},Ut=bt=>{let jt=bt?h.hz:_.hz||9,$t=it[1];if(!($t>0)){it[2]=nt[Math.floor(it[0]*jt)&63];return}let Vt=A[bt];if(!Vt){let Bt=Math.max(1,Math.round($t*jt));Vt=A[bt]=new Float32Array(Bt);for(let ae=0;ae<Bt;ae++)Vt[ae]=.5+.5*Bh(ae*$t/Bt,$t,jt,p&65535,1)}it[2]=Vt[Pl(it[0],$t,jt)]},J=(bt,jt)=>{let $t=bt&&bt.events||a.events;$t&&(I.x=C[sa],I.y=C[la],$t.emit(jt,I))},Nt=null,ut=()=>{S[bn]=Po,S[Ni]=0,C[ir]=-1,C[ea]=0,J(Nt,"lamp:lit")},K=bt=>{S[bn]=S[ho]?ed:Hs,C[ad]=T,C[ea]=0,C[ir]=-1,bt||J(Nt,"lamp:out")},ee=(bt,jt)=>{if(S[bn]!==Hs||C[ir]>=0)return!1;let $t=d;if(y>0&&bt===bt&&jt===jt){let Vt=bt-C[sa],Bt=jt-C[la];$t+=Math.sqrt(Vt*Vt+Bt*Bt)/y}return E++,$t>0?C[ir]=$t:ut(),!0},ie=bt=>{(!a.when||a.when(bt))&&ee(bt&&typeof bt.x=="number"?bt.x:NaN,bt&&typeof bt.y=="number"?bt.y:NaN)},oe=bt=>{(!a.when||a.when(bt))&&qt.douse()},ne=bt=>{if(!(k||!bt||typeof bt.on!="function")){k=!0;for(let jt of a.igniteOn||[])bt.on(jt,ie);for(let jt of a.douseOn||[])bt.on(jt,oe)}},Kt=()=>{if(qt.bounds[0]=C[sa]-f,qt.bounds[1]=C[la]-f,X){let bt=Math.max(f,X.h+X.post+4,X.w+X.arm+4);qt.bounds[0]=C[sa]-bt,qt.bounds[1]=C[la]-bt,qt.bounds[2]=qt.bounds[3]=bt*2}if(z&&!(qt.plane&&qt.plane.behind)){let bt=z[0],jt=Math.min(qt.bounds[0],bt.x-bt.w*.5),$t=Math.min(qt.bounds[1],bt.y-bt.h*.5);qt.bounds[2]=Math.max(C[sa]+f,bt.x+bt.w*.5)-jt,qt.bounds[3]=Math.max(C[la]+f,bt.y+bt.h*.5)-$t,qt.bounds[0]=jt,qt.bounds[1]=$t}},le=()=>{C.fill(0),S.fill(0),C[sa]=a.x,C[la]=a.y,C[ir]=-1,C[Ys]=1,C[_r]=1,C[Zl]=W,a.lit!==!1&&(S[bn]=Uo,S[Ni]=Vs,C[ea]=1,C[Ks]=x),qt.stat[0]=qt.stat[1]=0,Kt(),de()},de=()=>{let bt=it[0],jt=it[1],$t=C[ea],Vt=S[bn],Bt=Vt===uo&&S[ho]?h:_,ae=Bt===_?0:1,Fe=1;if(Vt===Po){let tn=$t<.7?$t/.7:($t-.7)/.3,De=tn*tn*(3-2*tn);Fe=$t<.7?.3+.8*De:1.1-.1*De}if(C[Ys]=Fe,z&&(z[0].level=Math.round($t*8)/8),$t<=0){C[Qs]=0,C[Js]=0,C[_r]=1;return}let ve=Bt.breath>0?Math.round(Math.sin(bt*nd/xt)*3)/3:0;C[Qs]=m*$t*Bt.base*(1+ve*Bt.breath);let Se=0;if(Bt.wave==="step")Ut(ae),Se=1+Bt.amp*(2*it[2]-1);else if(Bt.wave==="drop")Ut(ae),Se=it[2]<Bt.duty?1:Bt.amp;else if(Bt.wave==="sine")Se=Math.round((.5+.5*Math.sin(bt*nd/yt))*8)/8;else if(Bt.wave==="square"){let tn=bt/yt;Se=tn-Math.floor(tn)<Bt.duty?1:0}if(C[Js]=m*$t*Bt.share*Se,jt>0){Ut(ae),C[_r]=.88+.12*it[2];return}let Tn=bt*9,Oe=Math.floor(Tn),Ne=Oe&63;C[_r]=.88+.12*(nt[Ne]+(nt[Ne+1&63]-nt[Ne])*(Tn-Oe))},qt={kind:"lamp",bounds:new Float32Array([0,0,f*2,f*2]),count:1,reactive:!!(G||a.igniteOn&&a.igniteOn.length||a.douseOn&&a.douseOn.length),stat:new Float32Array(2),areas:z,pos:C.subarray(sa,la+1),radius:f,model:a.model??"steady",important:!!a.important,always:!0,plane:void 0,get casts(){return!(qt.plane&&qt.plane.behind)},get state(){return S[bn]},get lit(){return S[bn]>=Po&&S[bn]<=uo},get level(){return C[ea]},get flick(){return C[_r]},get x(){return C[sa]},get y(){return C[la]},get step(){return Yl(C[ea])},get glass(){return gt?gt[Yl(C[ea])]:-1},tones:Tt,ignite(bt=!1,jt=NaN,$t=NaN){return bt?qt.lit&&S[bn]!==uo?!1:(S[bn]=Uo,S[Ni]=Vs,S[ho]=0,C[ea]=1,C[ir]=-1,C[Ks]=x,de(),!0):ee(jt,$t)},douse(bt=!1){return C[ir]>=0?(C[ir]=-1,!0):S[bn]!==Po&&S[bn]!==Uo?!1:(S[ho]=0,E++,bt||F<=0?(K(bt),de()):(S[bn]=uo,C[Zs]=F*C[ea],C[Kl]=F),!0)},moveTo(bt,jt){C[sa]=bt,C[la]=jt,Kt()},attach(bt){Nt=bt,ne(bt.events||a.events),a.view||(et=bt.v[co],ft=bt.v[fo]),rt()},update(bt,jt){if(Nt=jt,k||ne(jt.events||a.events),jt.v[Vn]!==it[1]&&Ct(jt.v[Vn]),(qt.plane||null)!==L&&rt(),it[0]=jt.v[Wn]+H,qt.stat[0]=0,D){let $t=Z?D[0]:D.x,Vt=Z?D[1]:D.y;qt.stat[0]=Math.abs($t-C[sa])+Math.abs(Vt-C[la]),qt.stat[0]>0&&(C[sa]=$t,C[la]=Vt,Kt())}if(G&&jt.dist){let $t=jt.dist.data,Vt=!1;for(let Bt=0,ae=0;Bt<jt.dist.n;Bt++,ae+=wa){if($t[ae+7]!==Fi)continue;let Fe=$t[ae]+$t[ae+2]*.5-C[sa],ve=$t[ae+1]+$t[ae+3]*.5-C[la];if(Fe*Fe+ve*ve<V){Vt=!0;break}}Vt?(C[Zl]=W,S[bn]===Hs&&ee(NaN,NaN)):W>0&&(S[bn]===Uo||S[bn]===Po)&&(C[Zl]-=bt)<=Oi&&qt.douse()}C[ir]>=0&&(C[ir]-=bt)<=Oi?ut():S[bn]===Po?(C[ea]=++S[Ni]/Vs,S[Ni]>=Vs&&(S[bn]=Uo,C[ea]=1,C[Ks]=x)):S[bn]===Uo?x>0&&(C[Ks]-=bt)<=Oi&&(S[ho]=1,U>0?(S[bn]=uo,C[Zs]=U,C[Kl]=U):K(!1)):S[bn]===uo?(C[Zs]-=bt)<=Oi?K(!1):C[ea]=Math.ceil(8*C[Zs]/C[Kl])/8:S[bn]===ed&&T>=0&&(C[ad]-=bt)<=Oi&&(S[bn]=Hs,S[ho]=0),qt.stat[1]=E,de()},sync(bt,jt){if(a.switch){N||(N=hh(bt,a.switch.layer,a.switch.rects,{steps:a.switch.steps??4,off:a.switch.off,start:C[ea]}));for(let $t=0;$t<N.count;$t++)N.set($t,C[ea])}},lights(bt,jt){qt.sync(bt);let $t=qt.plane||null;if(($t||null)!==L&&rt(),$t&&$t.behind)return 0;let Vt=$t?$t.off[0]:0,Bt=$t?$t.off[1]:0,ae=0;if(C[Qs]>0&&(q.x=Math.round(C[sa])+Vt,q.y=Math.round(C[la])+Bt,q.intensity=C[Qs],q.radius=f*C[Ys],bt.addLight(q),ae++),C[Js]>0){let Fe=S[bn]===uo&&S[ho]?h:_;j.x=Math.round(C[sa])+Vt,j.y=Math.round(C[la])+Bt,j.intensity=C[Js],j.radius=f*C[Ys]*Fe.reach,bt.addLight(j),ae++}return ae},draw(bt,jt,$t){if($t!==ct)return;let Vt=Math.round(C[sa]),Bt=Math.round(C[la]),ae=C[ea],Fe=ae>=1?3:ae>.66?2:ae>.33?1:0;if(ot&&gt&&dt){bt.style(B);for(let Se=0;Se<ot.length;Se+=5)bt.rect(Vt+ot[Se],Bt+ot[Se+1],ot[Se+2],ot[Se+3],ot[Se+4]);let ve=Yl(ae);bt.style(dt[ve]),bt.rect(Vt+St[0],Bt+St[1],St[2],St[3],gt[ve]),ve===3&&St[2]>=3&&St[3]>=3&&bt.rect(Vt+St[0]+1,Bt+St[1]+1+(C[_r]<.91?1:0),St[2]-2,St[3]-2,Ot)}!kt||ae<=0||(bt.style(Lt[Fe]),bt.rect(Vt-1,Bt-2,3,4,ht[1]),bt.rect(Vt,Bt,1,2,ht[2]),bt.style(Et),bt.rect(Vt+(C[_r]>.97?1:C[_r]<.91?-1:0),Bt-(C[_r]>.94?4:3),1,1,ht[1]))},reset(){if(E=0,le(),N)for(let bt=0;bt<N.count;bt++)N.set(bt,C[ea])}};return I.lamp=qt,ne(a.events),Ka(qt,g,qt.pos),Rt(et,ft),le(),qt}var mA=Math.PI*2;Jn();cn();fe();var bA=Math.PI*2,On=t=>new Int8Array(t),tc=[-2,-1,4,0,-2,0,4,0,2,-1,1,0,3,-1,1,2,-3,0,1,0],ec=[-1,-1,2,0,-1,0,2,0],Di=[-1,-1,3,0,-2,0,5,0,-1,1,3,0,1,-1,1,2],_A={birds:{rest:On([1,-6,2,0,1,-5,2,0,3,-5,1,2,0,-4,3,0,-1,-3,4,0,-1,-3,2,1,-2,-2,3,0,0,-1,1,1]),alt:On([-1,-4,3,0,-2,-3,5,0,-1,-2,2,0,2,-2,1,0,3,-1,1,2,0,-1,1,1]),fly:[On([...tc,-1,-3,2,1,-1,-2,2,1]),On([...tc,-3,-1,5,1]),On([...tc,-1,1,2,1,-1,2,2,1])]},bats:{rest:On([0,0,1,1,-1,1,3,1,-1,2,3,0,-1,3,3,0,0,4,1,0,-1,5,1,0,1,5,1,0]),alt:On([0,0,1,1,-2,1,5,1,-1,2,3,0,-1,3,3,0,0,4,1,0,-1,5,1,0,1,5,1,0]),fly:[On([...ec,-3,-2,2,1,1,-2,2,1,-4,-3,2,1,2,-3,2,1]),On([...ec,-5,-1,4,1,1,-1,4,1]),On([...ec,-3,1,2,1,1,1,2,1,-4,2,2,1,2,2,2,1])]},fish:{rest:On([...Di,-4,-1,1,1,-3,0,1,1,-4,1,1,1]),alt:On([...Di,-3,0,2,1]),fly:[On([...Di,-4,-1,1,1,-3,0,1,1]),On([...Di,-4,0,2,1]),On([...Di,-3,0,1,1,-4,1,1,1])]},insects:{rest:On([0,0,1,0]),alt:On([0,0,1,0,-1,-1,1,1,1,-1,1,1]),fly:[On([0,0,1,0,-1,-1,1,1,1,-1,1,1]),On([0,0,1,0,-1,0,1,1,1,0,1,1]),On([0,0,1,0,0,-1,1,1])]}};fe();var EA=Math.PI*2;var zA=Object.freeze({blend:"add",lit:!1,gain:1,z:0,air:!0,on:null,absorb:1}),LA=Object.freeze({blend:"alpha",lit:!1,gain:1,z:0,air:!1,on:null,absorb:1});Jn();cn();fe();$a();cn();fe();var DA=Math.PI*2;var CA=Math.PI/180,PA=new Float32Array(2),UA={n:0,m:new Uint8Array(0),d:new Uint8Array(0),use:new Uint8Array(0),on:0,src:new Int32Array(0),u:new Float32Array(0),v:new Float32Array(0),om:new Uint8Array(0),od:new Uint8Array(0)};var VA=Math.PI*2;var YA=new Float64Array(8);fe();Jn();cn();fe();fe();Jn();cn();var nc=[16777215,14211288,10132122],od=[11579568,7368816],jo=[15263976,12632256],i4=Math.PI*2,s4=Math.PI/180,id=Object.freeze({smoke:{rate:10,angle:-90,spread:25,speed:[14,30],life:[.8,1.6],gravity:-12,drag:.8,wind:2.5,size:[2,5],colors:[9211020,6974058],alpha:[0,.45,.25,0]},steam:{rate:8,angle:-90,spread:30,speed:[10,24],life:[.6,1.2],gravity:-18,drag:1.2,wind:2,size:[2,4],colors:jo,alpha:[0,.35,.15,0]},fire:{rate:26,angle:-90,spread:30,speed:[16,40],life:[.25,.55],gravity:-40,drag:1.5,wind:.8,size:[2.4,1],colors:nc,alpha:[1,.9,0],emissive:[1,.5],blend:"add",area:[4,2]},embers:{rate:5,angle:-90,spread:50,speed:[10,34],life:[1,2.2],gravity:-14,drag:.6,wind:1.6,wander:26,size:[1.4,1],colors:nc,alpha:[1,.9,0],emissive:[1,.3],blend:"add",dieInWater:!0},sparks:{burst:6,angle:-90,spread:120,speed:[60,160],life:[.25,.6],gravity:420,drag:1,size:[1.4,1],colors:nc,alpha:[1,.9,.2],emissive:[1,.4],blend:"add",collide:"bounce",bounce:.45,friction:.3,dieInWater:!0,report:!0},rain:{rate:120,angle:98,spread:3,speed:[280,330],life:[1.2,1.5],size:[1,1],colors:[13158600],alpha:[.5,.5],collide:"die",dieInWater:!0,report:!0,area:[700,8]},snow:{rate:14,angle:90,spread:30,speed:[18,34],life:[9,13],wind:1.2,wander:18,size:[2,2],colors:jo,alpha:[0,.9,.9,.9],collide:"die",dieInWater:!0,report:!0,area:[700,8]},leaves:{rate:2,angle:100,spread:50,speed:[14,30],life:[6,10],gravity:10,drag:.6,wind:2.2,wander:44,size:[2,2],colors:od,alpha:[1,1,1,0],collide:"stick",blend:"solid",area:[700,8]},petals:{rate:3,angle:100,spread:60,speed:[8,20],life:[7,11],gravity:6,drag:.8,wind:2.6,wander:36,size:[2,2],colors:jo,alpha:[1,1,1,0],collide:"stick",blend:"solid",area:[700,8]},dust:{burst:8,angle:-90,spread:170,speed:[20,60],life:[.25,.5],gravity:80,drag:5,wind:1,size:[2.4,1],colors:od,alpha:[.85,0]},motes:{rate:6,spread:360,speed:[1,6],life:[3,7],wander:14,wind:.8,size:[1,1],colors:[14737632],alpha:[0,.8,.8,0],emissive:[.6,.6],blend:"add",area:[64,64]},spores:{rate:3,angle:-90,spread:80,speed:[3,10],life:[4,8],gravity:-3,wander:22,wind:1.2,size:[2,2],colors:jo,alpha:[0,.7,.7,0],emissive:[.4,.4],blend:"add",area:[48,8]},drip:{rate:.7,angle:90,spread:0,speed:[4,10],life:[1.5,2.5],gravity:520,size:[2,2],colors:[13684944],alpha:[.9,.9],collide:"die",dieInWater:!0,report:!0},splash:{burst:3,angle:-90,spread:110,speed:[24,70],life:[.18,.4],gravity:380,drag:1,size:[1.6,1],colors:jo,alpha:[.8,.6,0]},spray:{rate:30,burst:4,angle:-90,spread:70,speed:[30,90],life:[.3,.7],gravity:260,drag:1.2,wind:1,size:[2,1],colors:jo,alpha:[.7,.4,0]},bubbles:{rate:4,angle:-90,spread:20,speed:[10,22],life:[1,2.4],gravity:-20,drag:1.5,wander:30,size:[1.6,2.6],colors:[15263976],alpha:[0,.6,.6,0]},ash:{rate:8,angle:95,spread:40,speed:[8,20],life:[5,9],gravity:4,drag:.5,wind:2,wander:20,size:[2,2],colors:[10132122,6974058],alpha:[0,.7,.7,0],collide:"die",area:[700,8]}});for(let t of Object.keys(id))Object.freeze(id[t]);var l4=Object.freeze(["speed","gravity","wander","area"]);var Jp=128,c4=new Float32Array(Jp*Ul),f4=Object.freeze({blend:"alpha",lit:!1,gain:1,z:0,air:!1,on:null,absorb:1});var t2={smoke:{life:3.2,len:54,sizes:[2,3,5,6],lean:22,wob:3,grow:.62,colors:[11579568,9211020,6974058]},steam:{life:1.6,len:34,sizes:[2,3,4],lean:14,wob:2,grow:.5,colors:[16777215,15263976,12632256]}},u4=Object.freeze(Object.keys(t2));var g4=Math.PI*2;fe();function sd(t={}){let e=t.tilemap??null,n=e&&typeof e.waterAt=="function"?e:null,r=t.heightfields??[],a=t.mask??null,o=t.spare??16,s=t.reach??256*Ve(),i=m=>{let p=m?m.length:0,M=new Float32Array((p+o)*4);for(let b=0;b<p;b++){let w=m[b],g=w.length===void 0;M[b*4]=g?w.x:w[0],M[b*4+1]=g?w.y:w[1],M[b*4+2]=g?w.w:w[2],M[b*4+3]=g?w.h:w[3]}return M},l=i(t.rects),c=i(t.water),u=(m,p,M,b)=>{for(let w=0,g=0;w<p;w++,g+=4)if(M>=m[g]&&b>=m[g+1]&&M<m[g]+m[g+2]&&b<m[g+1]+m[g+3])return!0;return!1},f={rects:l,rectCount:t.rects?t.rects.length:0,waterRects:c,waterCount:t.water?t.water.length:0,solidAt(m,p){let M=Math.floor(m)|0,b=Math.floor(p)|0;if(e&&e.solidAt(M,b)||f.rectCount&&u(l,f.rectCount,M,b))return!0;for(let w=0;w<r.length;w++)if(r[w].rectSolid(M,b,1,1))return!0;return a?!!a(M,b):!1},waterAt(m,p){let M=Math.floor(m)|0,b=Math.floor(p)|0;return n&&n.waterAt(M,b)?!0:f.waterCount?u(c,f.waterCount,M,b):!1},surfaceY(m,p){let M=Math.floor(m)|0,b=Math.floor(p)|0;if(f.solidAt(M,b)){for(let w=0;w<64&&f.solidAt(M,b-1);w++)b--;return b}for(let w=1;w<=s;w++)if(f.solidAt(M,b+w))return b+w;return p},addRect(m,p,M,b){if((f.rectCount+1)*4>l.length)return-1;let w=f.rectCount++;return l[w*4]=m,l[w*4+1]=p,l[w*4+2]=M,l[w*4+3]=b,w},moveRect(m,p,M){m>=0&&m<f.rectCount&&(l[m*4]=p,l[m*4+1]=M)},addWater(m,p,M,b){if((f.waterCount+1)*4>c.length)return-1;let w=f.waterCount++;return c[w*4]=m,c[w*4+1]=p,c[w*4+2]=M,c[w*4+3]=b,w}};return f}fe();Jn();var P4=Object.freeze({crest:{len:[3,12],drift:.25,period:[2.4,5]},tuft:{len:[2,7],drift:.12,period:[3,6]},streak:{len:[5,34],drift:.5,period:[0,0]}}),U4=new Float32Array(2);var B4=Math.PI*2;cn();fe();var e2=Object.freeze({EMPTY:0,SOLID:1,SAND:2,WATER:3,SMOKE:4,FIRE:5});var{EMPTY:ac,SOLID:H4,SAND:V4,WATER:n2,SMOKE:ld,FIRE:Y4}=e2;var K4=1<<ac|1<<n2|1<<ld,Z4=1<<ac|1<<ld,Q4=1<<ac;fe();var nT=new Float32Array(2);fe();var rc=Object.freeze({biped:Object.freeze([0,.5]),hop:Object.freeze([0,0]),walk:Object.freeze([0,.5,.75,.25]),trot:Object.freeze([0,.5,.5,0]),gallop:Object.freeze([0,.1,.6,.5]),bound:Object.freeze([0,0,.5,.5]),tripod:Object.freeze([0,.5,.5,0,0,.5]),ripple:Object.freeze([0,.5,1/3,5/6,2/3,1/6]),tetrapod:Object.freeze([0,.5,.5,0,0,.5,.5,0])});function Ci(){return{x:0,y:0,planted:!0,swing:0,stanceT:0}}fe();var lT=Math.PI*2;var oc=48,cT=new Float64Array(oc+1),fT=new Float64Array(oc+1),uT=new Float64Array(oc+1);fe();var ST=Math.PI*2;var ET=Ci();fe();var LT=Math.PI*2;var r2=()=>({x:0,y:0,tx:1,ty:0,curv:0});var RT=r2();var OT=new Float64Array(3);fe();var PT=Object.freeze({front:Math.PI/2,threeQuarter:Math.PI/4,side:0,threeQuarterBack:-Math.PI/4,back:-Math.PI/2,sideLeft:Math.PI,threeQuarterLeft:3*Math.PI/4,threeQuarterBackLeft:-3*Math.PI/4}),UT={1:[["side",0]],2:[["front",Math.PI/2],["side",0]],3:[["front",Math.PI/2],["side",0],["back",-Math.PI/2]],4:[["front",Math.PI/2],["3/4",Math.PI/4],["side",0],["back",-Math.PI/2]],5:[["front",Math.PI/2],["3/4",Math.PI/4],["side",0],["3/4 back",-Math.PI/4],["back",-Math.PI/2]],8:[["front",Math.PI/2],["3/4",Math.PI/4],["side",0],["3/4 back",-Math.PI/4],["back",-Math.PI/2],["3/4 back L",-3*Math.PI/4],["side L",Math.PI],["3/4 L",3*Math.PI/4]]};var Pi=[];function cd(t,e,n,r,a,o=0){let s=null;for(let i=0;i<Pi.length;i++)if(Pi[i].name===t){s=Pi[i];break}return s||(s={name:t,x:0,y:0,w:0,h:0,t:0},Pi.push(s)),s.x=e,s.y=n,s.w=r,s.h=a,s.t=o,s}var BT=new Float64Array(4),o2=new Map,i2=new Map;var Ui=t=>o2.get(t),fd=t=>i2.get(t),Bi=()=>Pi;fe();fe();var ud=Object.freeze({hero:24,actor:14,subject:40,crowd:10,tiny:6,closeup:80}),md=24,s2=Object.freeze(["face","snout","muzzle","beak","bill","nose","mouth","jaw","eye","eyes","brow"]),l2=-.2,c2=40;function sc(t,e){let n=(t>>16&255)-(e>>16&255),r=(t>>8&255)-(e>>8&255),a=(t&255)-(e&255);return Math.sqrt(.3*n*n+.59*r*r+.11*a*a)/255}function f2(t,e={}){let n=t.G,r=n.w,a=n.bb,o=t.rig,s=t.info,i=[],l=[];if(a[2]<a[0])return{problems:i,notes:l};let c=Object.keys(t.part),u=a[3]-a[1]+1,f=new Uint32Array(33);for(let x=a[1];x<=a[3];x++)for(let T=a[0];T<=a[2];T++)f[n.part[x*r+T]]++;for(let x of c)t.squeezed[t.part[x]]&&f[t.part[x]]&&l.push(`part '${x}' is placed with fig.z() and drawn without fig.solid(k): in this view it is 0\u20131 px wide (wrap its shapes in fig.solid(k), k = its width across / its depth along u)`);for(let[x,T]of e.pairs??(o?o.pairs:[])){let U=t.part[x],F=t.part[T];if(U===void 0||F===void 0||!f[U]||!f[F])continue;let G=s.steps[U],V=s.base[U]-s.dim[U],W=s.base[F]-s.dim[F],D=G===s.steps[F];for(let Z=0;D&&Z<G;Z++)D=t.colors[s.key0[U]+Z]===t.colors[s.key0[F]+Z];if(D){let Z=Math.abs(V-W);Z<2?i.push(`limb-split: '${x}' and its far twin '${T}' are ${Z} ramp step${Z===1?"":"s"} apart (far: { dim: 2 } or far: { ramp })`):V>W&&V<=0&&i.push(`limb-split: '${x}' has its mid tone on the ramp's darkest step, so its far twin '${T}' cannot go under it (base: 1 or more on the near limb, or far: { ramp })`)}else{let Z=(S,nt)=>t.colors[s.key0[S]+Math.max(0,Math.min(s.steps[S]-1,nt))],C=sc(Z(U,V),Z(F,W));C<.12&&i.push(`limb-split: '${x}' and its far twin '${T}' are ${C.toFixed(2)} apart in colour, 0.12 needed (a darker or another-hued far ramp)`)}}if(!o)return{problems:i,notes:l};o.v[1]>.05&&u<ud.closeup&&i.push(`whole-px: the body sits ${o.v[1].toFixed(2)} px off the px grid, smooth on a ${u} px figure (leave smooth off under ${ud.closeup} px)`);let m=t.front,p=m>=.85?"front":m<=-.85?"back":"";if(!p||u<c2)return{problems:i,notes:l};let M=x=>x.map(T=>t.part[T]).filter(T=>T!==void 0),b=M(o.head),w=M(o.face),g=(x,T,U)=>{if(x<1||T<1||x>=r-1||T>=n.h-1)return!1;let F=T*r+x;return U.includes(n.part[F])&&n.part[F-1]!==0&&n.part[F+1]!==0&&n.part[F-r]!==0&&n.part[F+r]!==0},_=o.eyes;if(_&&_.want>0){let x=_.on[0]+_.on[1];if(p==="back")x&&i.push(`view-drawn: back view shows ${x===1?"an eye":"eyes"}`);else if(x<_.want)i.push(`view-drawn: front view shows ${x} of ${_.want} eye${_.want===1?"":"s"} (eyes.spread: about half the head's half width)`);else{let T=0;for(let U=0;U<2;U++)if(_.on[U]){let F=!0,G=0;for(let V=0;V<_.h;V++)for(let W=0;W<_.w;W++){let D=_.x[U]+W+n.ox,Z=_.y[U]+V+n.oy;g(D,Z,b)?w.includes(n.part[Z*r+D])&&G++:F=!1}(!F||G*2>_.w*_.h)&&T++}T&&i.push(`view-drawn: front view: ${T===1?"an eye is":"both eyes are"} off the head, on its outline or on the snout (spread + w / 2 inside the head's half width \u2212 1, clear of the snout)`)}}if(p==="back"){let x=c.filter(U=>o.face.includes(U)||U.replace(/([a-z0-9])([A-Z])/g,"$1 $2").toLowerCase().split(/[^a-z]+/).some(F=>s2.includes(F))),T=M(x);for(let U of x){let F=t.part[U];if(F===void 0||!f[F])continue;let G=0;for(let V=a[1];V<=a[3];V++){let W=-1,D=-1;for(let Z=a[0];Z<=a[2];Z++)b.includes(n.part[V*r+Z])&&!T.includes(n.part[V*r+Z])&&(W<0&&(W=Z),D=Z);for(let Z=W+1;Z<D;Z++)n.part[V*r+Z]===F&&G++}G>=4&&i.push(`view-drawn: back view shows '${U}' on the back of the head, ${G} px (draw a face part before the head while fig.front < -0.2)`)}}let h=new Int8Array(33).fill(-1);o.legs.forEach((x,T)=>{let U=t.part[x];U!==void 0&&(h[U]=T)}),o.feet.forEach((x,T)=>{let U=t.part[x];U!==void 0&&h[U]<0&&(h[U]=T)});let d=1e9,y=-1;for(let x=a[1];x<=a[3];x++)for(let T=a[0];T<=a[2];T++)h[n.part[x*r+T]]>=0&&(x<d&&(d=x),x>y&&(y=x));if(o.v[0]>=2&&y>=d){let x=y-d+1,T=Math.max(3,Math.round(x*.2)),U=0,F=0,G=1e9,V=1e9,W=-1;for(let D=a[0];D<=a[2];D++)h[n.part[y*r+D]]>=0&&(D<V&&(V=D),W=D);for(let D=d;D<=a[3];D++){let Z=0,C=0,S=-1,nt=0,H=0,A=!1,k=0;for(let E=a[0];E<=a[2]+1;E++){let N=E<=a[2]?n.part[D*r+E]:0,tt=N?h[N]:-1;tt!==S&&(S>=0&&(Z++,C>nt&&(nt=C)),C=0,S=tt),C++,N?(H++,(tt>=0||D>y&&E>=V&&E<=W)&&(A=!0)):(A&&H>k&&(k=H),H=0,A=!1)}if(D>y){k>F&&(F=k);continue}D>=d+(x>>1)&&Z>U&&(U=Z),D>y-T?k>F&&(F=k):D>y-2*T&&nt>0&&nt<G&&(G=nt)}U<2?i.push(`view-drawn: ${p} view shows one leg (set the pair's roots apart across the body: the z of \`at\`)`):o.v[2]&&G<1e9&&F<=G&&i.push(`view-drawn: ${p} view: the feet are no wider than the legs, ${F} px on ${G} px (a plan limb's foot: [len, r, across])`)}return{problems:i,notes:l}}function e0(t,e){let n=t.G,r=n.bb,a=n.w;if(r[2]<r[0])return{w:0,h:0,bits:new Uint8Array(0)};let o=r[2]-r[0]+1,s=r[3]-r[1]+1,i=new Uint8Array(o*s),l=e?e.map(c=>t.part[c]).filter(c=>c!==void 0):null;for(let c=0;c<s;c++)for(let u=0;u<o;u++){let f=(c+r[1])*a+u+r[0],m=n.part[f];i[c*o+u]=m?l?l.includes(m)&&n.tone[f]!==1?1:0:1:0}return{w:o,h:s,bits:i}}var vr=(t,e)=>(.2126*t.data[e]+.7152*t.data[e+1]+.0722*t.data[e+2])/255,na=(t,e)=>{if(!t.length)return NaN;let n=t.slice().sort((r,a)=>r-a);return n[Math.min(n.length-1,Math.max(0,Math.round(e*(n.length-1))))]};function hd(t,e,n={}){let r=t.width,a=t.height,o=ge([r,a]),s=n.ring??o.px(4,3),i=Math.round(e.x),l=Math.round(e.y),c=Math.round(e.w),u=Math.round(e.h),f=(I,P)=>I>=0&&P>=0&&I<r&&P<a,m=[],p=[];for(let I=l-s;I<l+u+s;I++)for(let P=i-s;P<i+c+s;P++){if(P>=i&&P<i+c&&I>=l&&I<l+u||!f(P,I))continue;let X=(I*r+P)*4;m.push(vr(t,X)),p.push(t.data[X]<<16|t.data[X+1]<<8|t.data[X+2])}let M=new Uint8Array(Math.max(0,c*u)),b=n.mask,w=[...new Set(p)],g=(I,P)=>{let X=((l+P)*r+i+I)*4,ot=t.data[X],gt=t.data[X+1],Tt=t.data[X+2],St=1e9;for(let Ot of w){let kt=ot-(Ot>>16),ht=gt-(Ot>>8&255),zt=Tt-(Ot&255),ct=kt*kt+ht*ht+zt*zt;if(ct<St&&(St=ct),St<400)break}return St>=400},_=NaN;if(b&&b.w===c&&b.h===u){M.set(b.bits);let I=0,P=0;for(let X=0;X<u;X++)for(let ot=0;ot<c;ot++)M[X*c+ot]&&f(i+ot,l+X)&&(I++,g(ot,X)&&P++);_=I?P/I:0}else for(let I=0;I<u;I++)for(let P=0;P<c;P++)f(i+P,l+I)&&(M[I*c+P]=g(P,I)?1:0);let h=[],d=0,y=0,x=[-1,1,0,0],T=[0,0,-1,1];for(let I=0;I<u;I++)for(let P=0;P<c;P++){if(!M[I*c+P]||!f(i+P,l+I))continue;let X=vr(t,((l+I)*r+i+P)*4);h.push(X);let ot=!1,gt=0;for(let Tt=0;Tt<4;Tt++){let St=P+x[Tt],Ot=I+T[Tt];if(St>=0&&Ot>=0&&St<c&&Ot<u&&M[Ot*c+St]||!f(i+St,l+Ot))continue;ot=!0;let ht=Math.abs(X-vr(t,((l+Ot)*r+i+St)*4));ht>gt&&(gt=ht)}ot&&(d++,gt>=.08&&y++)}let U=na(h,.5),F=na(m,.5),G=Math.abs(U-F),V=na(h,.9)-na(h,.1),W=d?y/d:0,D=NaN,Z=NaN,C=NaN,S=NaN,nt=NaN,H=NaN,A=n.face;if(A&&A.w===c&&A.h===u){let I=[],P=[],X=[],ot=1e9,gt=1e9,Tt=-1,St=-1;for(let Ot=0;Ot<u;Ot++)for(let kt=0;kt<c;kt++)if(A.bits[Ot*c+kt]&&f(i+kt,l+Ot)){let ht=vr(t,((l+Ot)*r+i+kt)*4);I.push(ht),A.bits[Ot*c+kt]===1&&P.push(ht),kt<ot&&(ot=kt),kt>Tt&&(Tt=kt),Ot<gt&&(gt=Ot),Ot>St&&(St=Ot)}if(I.length>=6){let Ot=na(P.length>=6?P:I,.5);nt=na(I,.5),C=Ot,D=0,H=P.length>=d2?Ot:nt;let kt=nt,ht=[0,0,0,0,0,0,0,0];for(let Et=gt;Et<=St;Et++)for(let B=ot;B<=Tt;B++){if(!A.bits[Et*c+B]||!f(i+B,l+Et))continue;let at=0;for(let L=-1;L<=1;L++)for(let et=-1;et<=1;et++){let ft=B+et,rt=Et+L;(et||L)&&(ft<0||rt<0||ft>=c||rt>=u||!A.bits[rt*c+ft]||!f(i+ft,l+rt)||(ht[at++]=vr(t,((l+rt)*r+i+ft)*4)))}if(at<5)continue;let dt=ht.slice(0,at).sort((L,et)=>L-et),Rt=dt[at>>1]-vr(t,((l+Et)*r+i+B)*4);Rt>D&&(D=Rt,kt=dt[at>>1])}S=0;for(let Et=0;Et<I.length;Et++)Math.abs(I[Et]-kt)<=.12&&S++;let zt=n.over&&n.over.w===c&&n.over.h===u?n.over:null,ct=!!zt;if(zt){for(let Et=0;Et<zt.bits.length;Et++)if(zt.bits[Et]){ct=!1;break}}let Lt=[];if(!ct)for(let Et=gt-3;Et<=St+3;Et++)for(let B=ot-3;B<=Tt+3;B++){if(B<0||Et<0||B>=c||Et>=u||A.bits[Et*c+B]||!M[Et*c+B]||!f(i+B,l+Et))continue;let at=Math.abs(vr(t,((l+Et)*r+i+B)*4)-Ot);B>0&&Et>0&&B<c-1&&Et<u-1&&M[Et*c+B-1]&&M[Et*c+B+1]&&M[(Et-1)*c+B]&&M[(Et+1)*c+B]?X.push(at):Lt.push(at)}if(X.length<4)for(let Et=0;Et<Lt.length;Et++)X.push(Lt[Et]);X.length>=4&&(Z=na(X,.5))}}let k=0,E=0,N=NaN,tt=0;{let I=u,P=-1;for(let ht=0;ht<u;ht++)for(let zt=0;zt<c;zt++)M[ht*c+zt]&&(ht<I&&(I=ht),ht>P&&(P=ht));tt=P>=I?P-I+1:0;let X=I+Math.ceil(tt*(n.headShare??.34)),ot=[],gt=(ht,zt)=>vr(t,((l+zt)*r+i+ht)*4),Tt=(ht,zt)=>ht>0&&zt>0&&ht<c-1&&zt<u-1&&f(i+ht,l+zt)&&M[zt*c+ht]&&M[zt*c+ht-1]&&M[zt*c+ht+1]&&M[(zt-1)*c+ht]&&M[(zt+1)*c+ht];for(let ht=I;ht<X&&ht<u;ht++)for(let zt=0;zt<c;zt++)Tt(zt,ht)&&ot.push(gt(zt,ht));let St=ot.length>=4?(na(ot,.1)+na(ot,.9))/2:0,Ot=NaN,kt=[0,0,0,0,0,0,0,0];for(let ht=I;ht<X&&ht<u;ht++)for(let zt=0;zt<c;zt++){if(!Tt(zt,ht))continue;let ct=gt(zt,ht);if(ct>St)continue;let Lt=0,Et=0;for(let Rt=-1;Rt<=1;Rt++)for(let L=-1;L<=1;L++){if(!(L||Rt))continue;let et=zt+L,ft=ht+Rt;if(et<0||ft<0||et>=c||ft>=u||!M[ft*c+et]||!f(i+et,l+ft))continue;let rt=gt(et,ft);kt[Lt++]=rt,rt>St&&Et++}if(Lt<7||Et<5)continue;let B=kt.slice(0,Lt).sort((Rt,L)=>Rt-L),at=B[Lt>>1],dt=at-ct;dt>k&&(k=dt,Ot=at)}if(ot.length>=4&&(N=na(ot,.9)-na(ot,.1)),Ot===Ot)for(let ht=0;ht<ot.length;ht++)Math.abs(ot[ht]-Ot)<=.08&&E++}let q={},j=n.minPart??.12,Q=n.partRing??o.px(3,2);if(n.parts)for(let I of Object.keys(n.parts)){let P=n.parts[I];if(!P||P.w!==c||P.h!==u){q[I]={px:0,contrast:NaN,ok:!0,range:NaN};continue}let X=[],ot=c+2*Q,gt=new Uint8Array(ot*(u+2*Q)),Tt=[[],[],[]],St=[[],[],[]];for(let ht=0;ht<u;ht++)for(let zt=0;zt<c;zt++){if(!P.bits[ht*c+zt]||!f(i+zt,l+ht))continue;let ct=((l+ht)*r+i+zt)*4;Tt[0].push(t.data[ct]),Tt[1].push(t.data[ct+1]),Tt[2].push(t.data[ct+2]),X.push(vr(t,ct));for(let Lt=-Q;Lt<=Q;Lt++)for(let Et=-Q;Et<=Q;Et++){let B=zt+Et,at=ht+Lt,dt=(at+Q)*ot+B+Q;if(gt[dt]||!f(i+B,l+at)||(gt[dt]=1,B>=0&&at>=0&&B<c&&at<u&&M[at*c+B]))continue;let Rt=((l+at)*r+i+B)*4;St[0].push(t.data[Rt]),St[1].push(t.data[Rt+1]),St[2].push(t.data[Rt+2])}}let Ot=ht=>Math.round(na(ht[0],.5))<<16|Math.round(na(ht[1],.5))<<8|Math.round(na(ht[2],.5)),kt=Tt[0].length>=2&&St[0].length>=4?sc(Ot(Tt),Ot(St)):NaN;q[I]={px:Tt[0].length,contrast:kt,ok:!(kt<j),range:X.length?na(X,.9)-na(X,.1):NaN}}let z=[];if(h.length<8)z.push(`only ${h.length} figure px found in the box: pass o.mask (figureMask) or check the box`);else{(n.features??n.role==="hero")&&tt>=md&&(k<(n.minMark??.25)?z.push(`face: no eye with skin round it in the head (the top ${Math.round((n.headShare??.34)*100)} % of the figure; strongest dark mark ${k.toFixed(2)} < ${n.minMark??.25}): it reads as a blob (an eye in the outline colour on a lighter face patch: createBiped face: true, head share \u2265 0.3)`):E<8&&z.push(`face: the tone round the eye covers only ${E} px: the face is too small to read (head share \u2265 0.3, a shorter hair cap, createBiped face: true)`),N===N&&N<.15&&z.push(`head: its inside spans only ${N.toFixed(2)} in luma: hair, skin and eye are one value under this light (hair 2+ steps off the skin, a lighter face patch)`));for(let I of Object.keys(q)){let P=q[I];P.ok||z.push(`part '${I}': only ${P.contrast.toFixed(2)} (colour distance) from what is behind it: it vanishes (contrastRamp(color, against), or a hue the background does not have)`)}W<.55&&z.push(`silhouette: only ${Math.round(W*100)} % of its edge stands \u2265 0.08 off what is beside it: it melts into the surroundings (darken the outline side away from the key, add a rim on the lit side, or move it off a same-value area)`),G<.05&&W<.75&&z.push(`value: the figure (${U.toFixed(2)}) sits on the same value as its surroundings (${F.toFixed(2)}): step its ramps apart or put it on a lighter / darker area`),V<.1&&z.push(`form: the inside spans only ${V.toFixed(2)} in luma under this light: the key flattens it (a ramp with more value range, a lit edge, less ambient on it)`),D===D&&D<Math.max(.15,.5*H)&&z.push(`face: the darkest marks sit only ${D.toFixed(2)} under the skin (${H.toFixed(2)}): the eye and brow do not read (an eye in the outline colour, a brow mark, form tones turned to the light, characters.md \xA70.6)`),Z===Z&&Z<.1&&z.push(`face: the skin (\xB1${Z.toFixed(2)}) is the same value as the hair and top round it under this light: the head reads as one blob (hair 2+ steps darker, a top off the key's hue, characters.md \xA70.6)`)}return{ok:z.length===0,problems:z,px:h.length,edge:W,figLuma:U,bgLuma:F,sep:G,range:V,faceLuma:C,faceMark:D,faceSep:Z,faceSkin:S,visible:_,headMark:k,skinPx:E,headRange:N,parts:q}}var dd=Object.freeze({head:Object.freeze(["head","face","hair","hat","hood","ear","ears","beak","snout","jaw","horn","horns","brow","eye","eyes"]),legs:Object.freeze(["leg","legs","shoe","shoes","foot","feet","boot","boots","thigh","shin","knee","paw","paws","hoof","hooves"])});function u2(t){let e={},n=t.rig;for(let r of Object.keys(t.part)){let a=r.replace(/([a-z0-9])([A-Z])/g,"$1 $2").toLowerCase().split(/[^a-z]+/),o=n&&(n.head.includes(r)||n.face.includes(r))?"head":n&&(n.legs.includes(r)||n.feet.includes(r))?"legs":a.some(s=>dd.head.includes(s))?"head":a.some(s=>dd.legs.includes(s))?"legs":"body";(e[o]||(e[o]=[])).push(r)}return e}var pd=Object.freeze(["head","face"]),h2=Object.freeze(["hair","hat","hood","cap","helm","helmet"]),d2=12,m2=new Uint8Array(0);function p2(t){let e=t.rig,n=Object.keys(t.part),r=e&&Array.isArray(e.head)?n.filter(a=>e.head.includes(a)&&!pd.includes(a)):n.filter(a=>a.replace(/([a-z0-9])([A-Z])/g,"$1 $2").toLowerCase().split(/[^a-z]+/).some(o=>h2.includes(o)));return r.length?e0(t,r):null}function x2(t,e=pd){let n=e.filter(l=>t.part[l]!==void 0);if(!n.length)return null;let r=e0(t,n),a=t.G,o=a.bb,s=a.w,i=t.info;for(let l=0;l<r.h;l++)for(let c=0;c<r.w;c++){if(!r.bits[l*r.w+c])continue;let u=(l+o[1])*s+c+o[0],f=a.part[u];!i.flat[f]&&i.base[f]>i.dim[f]&&a.tone[u]===i.key0[f]&&(r.bits[l*r.w+c]=2)}return r}function xd(t,e={}){let n=[],r=Math.floor(e.camX??0),a=Math.floor(e.camY??0);for(let o of Bi()){if(e.names&&!e.names.includes(o.name))continue;let s=Ui(o.name)?fd(o.name):void 0,i={x:o.x-r,y:o.y-a,w:o.w,h:o.h},l={};if(e.roles&&e.roles[o.name]&&(l.role=e.roles[o.name]),s){l.mask=e0(s);let f=s.front<=l2,m=f?null:x2(s);m&&(l.face=m,l.over=p2(s)??{w:l.mask.w,h:l.mask.h,bits:m2}),f&&(l.features=!1)}let c=hd(t,i,l),u=[];if(s){let f=f2(s);u=f.notes;for(let m of f.problems)c.problems.push(m);f.problems.length&&(c.ok=!1)}if(s&&e.parts!==!1){let f=e.parts||u2(s),m={};for(let p of Object.keys(f)){let M=f[p].filter(b=>s.part[b]!==void 0);M.length&&(m[p]=e0(s,M))}Object.keys(m).length&&(c.parts=hd(t,i,{mask:l.mask,parts:m}).parts)}n.push({name:o.name,...c,notes:u})}return n}Jn();cn();var e6=Math.PI*2;Jn();cn();fe();var f6=Math.PI*2;var h6=new Float64Array(2);var m6=Math.PI*2,p6=Object.freeze({});var y6=Object.freeze({});fe();Jn();cn();var C6=Math.PI*2,P6=Object.freeze(["idle","run","anticipate","rise","apex","fall","land","climb"]);var U6=new Uint8Array([0,1,2,3,3,3,4,5]);var B6=Object.freeze(["idle","travel","air","land","slide","wall","climb","sit","swim"]),g2=Object.freeze({PHASE:0,CLIMB:1,AIRK:2,LANDK:3,SPEEDK:4,TIME:5,SWIM:9,K:10,STRIDE:11,TURN:12});fe();var W6=Math.PI*2,b2=8,_2=9,v2=10,k2=11,A2=12,T2=13,S2=14,H6=Object.freeze({FEET:0,PITCH:b2,LIFT:_2,SY:v2,TAIL:k2,HEAD:A2,EAR:T2,SIZE:S2});var J6=Math.PI*2,tS=Object.freeze(["sine","linear","hold","bounce","in","out"]);var E2=Object.freeze({left:"\u25C0",right:"\u25B6",up:"\u25B2",down:"\u25BC",arrowL:"\u2190",arrowR:"\u2192",arrowU:"\u2191",arrowD:"\u2193",heart:"\u2665",bolt:"\u26A1",diamond:"\u25C6",dot:"\u2022",ellipsis:"\u2026",times:"\xD7",check:"\u2713",cursor:"\uE002"});var z2={A:".###./#...#/#...#/#####/#...#/#...#/#...#",B:"####./#...#/#...#/####./#...#/#...#/####.",C:".####/#..../#..../#..../#..../#..../.####",D:"####./#...#/#...#/#...#/#...#/#...#/####.",E:"#####/#..../#..../####./#..../#..../#####",F:"#####/#..../#..../####./#..../#..../#....",G:".####/#..../#..../#.###/#...#/#...#/.####",H:"#...#/#...#/#...#/#####/#...#/#...#/#...#",I:"###/.#./.#./.#./.#./.#./###",J:"..###/...#./...#./...#./...#./#..#./.##..",K:"#...#/#..#./#.#../##.../#.#../#..#./#...#",L:"#..../#..../#..../#..../#..../#..../#####",M:"#...#/##.##/#.#.#/#.#.#/#...#/#...#/#...#",N:"#...#/##..#/##..#/#.#.#/#..##/#..##/#...#",O:".###./#...#/#...#/#...#/#...#/#...#/.###.",P:"####./#...#/#...#/####./#..../#..../#....",Q:".###./#...#/#...#/#...#/#.#.#/#..#./.##.#",R:"####./#...#/#...#/####./#.#../#..#./#...#",S:".####/#..../#..../.###./....#/....#/####.",T:"#####/..#../..#../..#../..#../..#../..#..",U:"#...#/#...#/#...#/#...#/#...#/#...#/.###.",V:"#...#/#...#/#...#/#...#/.#.#./.#.#./..#..",W:"#...#/#...#/#...#/#.#.#/#.#.#/#.#.#/.#.#.",X:"#...#/#...#/.#.#./..#../.#.#./#...#/#...#",Y:"#...#/#...#/.#.#./..#../..#../..#../..#..",Z:"#####/....#/...#./..#../.#.../#..../#####",0:".###./#...#/#..##/#.#.#/##..#/#...#/.###.",1:".#./##./.#./.#./.#./.#./###",2:".###./#...#/....#/...#./..#../.#.../#####",3:"####./....#/....#/.###./....#/....#/####.",4:"...#./..##./.#.#./#..#./#####/...#./...#.",5:"#####/#..../####./....#/....#/#...#/.###.",6:".###./#..../#..../####./#...#/#...#/.###.",7:"#####/....#/...#./...#./..#../..#../..#..",8:".###./#...#/#...#/.###./#...#/#...#/.###.",9:".###./#...#/#...#/.####/....#/....#/.###.",".":"./././././#/#",",":"./././././#/#/#",":":"./#/#/././#/#",";":"./#/#/././#/#/#","!":"#/#/#/#/#/./#","?":".###./#...#/....#/..##./..#../...../..#..","'":"#/#",'"':"#.#/#.#","-":"..../..../..../####","+":"...../..#../..#../#####/..#../..#..","/":"....#/....#/...#./..#../.#.../#..../#....","\\":"#..../#..../.#.../..#../...#./....#/....#","(":".#/#./#./#./#./#./.#",")":"#./.#/.#/.#/.#/.#/#.","[":"##/#./#./#./#./#./##","]":"##/.#/.#/.#/.#/.#/##","%":"##..#/##.#./...#./..#../.#.../.#.##/#..##","#":".#.#./.#.#./#####/.#.#./#####/.#.#./.#.#.","*":"...../#.#.#/.###./#####/.###./#.#.#","=":"..../..../####/..../####","<":"...#/..#./.#../#.../.#../..#./...#",">":"#.../.#../..#./...#/..#./.#../#...",_:"...../...../...../...../...../...../#####","`":"#./.#","{":".##/.#./.#./#../.#./.#./.##","}":"##./.#./.#./..#/.#./.#./##.","&":".##../#..#./#..#./.##../#.#.#/#..#./.##.#","@":".###./#...#/#.###/#.#.#/#.###/#..../.####",$:"..#../.####/#.#../.###./..#.#/####./..#..","~":"...../...../.#..#/#.##.","^":".#./#.#","|":"#/#/#/#/#/#/#","\u25C0":"...#/..##/.###/####/.###/..##/...#","\u25B6":"#.../##../###./####/###./##../#...","\u25B2":"......./...#.../..###../.#####./#######","\u25BC":"......./......./#######/.#####./..###../...#...","\u2190":"...../..#../.#.../#####/.#.../..#..","\u2192":"...../..#../...#./#####/...#./..#..","\u2191":"..#../.###./#.#.#/..#../..#../..#../..#..","\u2193":"..#../..#../..#../..#../#.#.#/.###./..#..","\u2665":"......./.##.##./#######/#######/.#####./..###../...#...","\u26A1":"...##/..##./.##../#####/..##./.##../##...","\uE002":"#..../##.../###../####./###../##.../#....","\u25C6":"...../..#../.###./#####/.###./..#..","\u2022":".../.../.#./###/.#.","\u2026":"...../...../...../...../...../...../#.#.#","\xD7":".../.../#.#/.#./#.#","\u2713":"...../....#/...#./#.#../.#...","\u2013":"...../...../...../#####","\u2014":"......./......./......./#######","\u2018":".#/##","\u2019":"##/#.","\u201C":".#.#/####","\u201D":"####/#.#.","\xB0":".#./#.#/.#.","\xB7":"./././#","\u2212":"..../..../..../####","\xF7":"...../..#../...../#####/...../..#..","\xB1":"...../..#../..#../#####/..#../..#../#####"},L2={a:".##./#..#/####/#..#/#..#",b:"###./#..#/###./#..#/###.",c:".###/#.../#.../#.../.###",d:"###./#..#/#..#/#..#/###.",e:"####/#.../###./#.../####",f:"####/#.../###./#.../#...",g:".###/#.../#.##/#..#/.###",h:"#..#/#..#/####/#..#/#..#",i:"#/#/#/#/#",j:"..#/..#/..#/#.#/.#.",k:"#..#/#.#./##../#.#./#..#",l:"#../#../#../#../###",m:"#...#/##.##/#.#.#/#...#/#...#",n:"#..#/##.#/#.##/#..#/#..#",o:".##./#..#/#..#/#..#/.##.",p:"###./#..#/###./#.../#...",q:".##./#..#/#..#/#.#./.#.#",r:"###./#..#/###./#.#./#..#",s:".###/#.../.##./...#/###.",t:"###/.#./.#./.#./.#.",u:"#..#/#..#/#..#/#..#/.##.",v:"#...#/#...#/.#.#./.#.#./..#..",w:"#...#/#...#/#.#.#/#.#.#/.#.#.",x:"#..#/#..#/.##./#..#/#..#",y:"#.#/#.#/.#./.#./.#.",z:"####/...#/.##./#.../####"},F2={M:"##...##/###.###/#######/##.#.##/##...##/##...##/##...##",N:"##..##/###.##/###.##/######/##.###/##.###/##..##",W:"##...##/##...##/##...##/##.#.##/##.#.##/#######/.##.##.",X:"##..##/##..##/.####./..##../.####./##..##/##..##",K:"##..##/##.##./####../###.../####../##.##./##..##",V:"##..##/##..##/##..##/##..##/.####./.####./..##..",Y:"##..##/##..##/.####./..##../..##../..##../..##..",Z:"######/...###/...##./..##../.##.../###.../######",0:".####./##..##/##.###/######/###.##/##..##/.####.",2:".####./##..##/....##/...##./..##../.##.../######",4:"...##./..###./.####./##.##./######/...##./...##.",7:"######/....##/...##./...##./..##../..##../..##..","%":"##..##/##.##./...##./..##../.##.../.##.##/##..##","#":".##.##./.##.##./#######/.##.##./#######/.##.##./.##.##.","*":"....../#.##.#/.####./######/.####./#.##.#","/":"....##/....##/...##./..##../.##.../##..../##....","?":".####./##..##/....##/...##./..##../....../..##..","&":".###../##.##./##.##./.###../##.###/##.##./.###.#","@":".####./##..##/##.###/##.#.#/##.###/##..../.#####","\u2665":"......./.##.##./#######/#######/.#####./..###../...#...","\u26A1":"...###/..###./.###../######/..###./.###../###...","\u25C0":"...#/..##/.###/####/.###/..##/...#","\u25B6":"#.../##../###./####/###./##../#...","\u25B2":"......./...#.../..###../.#####./#######","\u25BC":"......./......./#######/.#####./..###../...#...","\uE002":"#..../##.../###../####./###../##.../#....","\u25C6":"...../..#../.###./#####/.###./..#..","\u2713":"....../....##/...##./##.##./.###../..#...","\u2026":"......../......../......../......../......../##.##.##/##.##.##","\xB0":".##./#..#/#..#/.##."},R2={A:".#./#.#/###/#.#/#.#",B:"##./#.#/##./#.#/##.",C:".##/#../#../#../.##",D:"##./#.#/#.#/#.#/##.",E:"###/#../##./#../###",F:"###/#../##./#../#..",G:".##/#../#.#/#.#/.##",H:"#.#/#.#/###/#.#/#.#",I:"#/#/#/#/#",J:"..#/..#/..#/#.#/.#.",K:"#.#/#.#/##./#.#/#.#",L:"#../#../#../#../###",M:"#...#/##.##/#.#.#/#...#/#...#",N:"#..#/##.#/#.##/#..#/#..#",O:".#./#.#/#.#/#.#/.#.",P:"##./#.#/##./#../#..",Q:".#./#.#/#.#/#.#/.##",R:"##./#.#/##./#.#/#.#",S:".##/#../.#./..#/##.",T:"###/.#./.#./.#./.#.",U:"#.#/#.#/#.#/#.#/###",V:"#.#/#.#/#.#/#.#/.#.",W:"#...#/#...#/#.#.#/#.#.#/.#.#.",X:"#.#/#.#/.#./#.#/#.#",Y:"#.#/#.#/.#./.#./.#.",Z:"###/..#/.#./#../###",0:"###/#.#/#.#/#.#/###",1:".#/##/.#/.#/.#",2:"##./..#/.#./#../###",3:"##./..#/.#./..#/##.",4:"#.#/#.#/###/..#/..#",5:"###/#../##./..#/##.",6:".##/#../###/#.#/###",7:"###/..#/.#./.#./.#.",8:"###/#.#/###/#.#/###",9:"###/#.#/###/..#/##.",".":"./././#",",":"./././#/#",":":"./#/./#","!":"#/#/#/./#","?":"##./..#/.#./.../.#.","-":".../.../###","+":".../.#./###/.#.","/":"..#/..#/.#./#../#..","(":".#/#./#./#./.#",")":"#./.#/.#/.#/#.","'":"#/#","%":"#.#/..#/.#./#../#.#","=":".../###/.../###","<":"..#/.#./#../.#./..#",">":"#../.#./..#/.#./#..","[":"##/#./#./#./##","]":"##/.#/.#/.#/##",_:".../.../.../.../###","*":".../#.#/.#./#.#","\u25C0":"..#/.##/###/.##/..#","\u25B6":"#../##./###/##./#..","\u25B2":"...../..#../.###./#####","\u25BC":"...../#####/.###./..#..","\u2665":"#.#/###/###/.#.","\u26A1":"..#/.#./###/.#./#..","\u25C6":".../.#./###/.#.","\u2022":".../.../#","\xD7":".../#.#/.#./#.#","\u2713":".../..#/#.#/.#.","\uE002":"#../##./###/##./#..",'"':"#.#/#.#","#":"#.#/###/#.#/###/#.#",$:".##/##./.#./.##/##.","&":".#./#.#/.#./#.#/.##",";":"./#/./#/#","@":".##./#..#/#.##/#.../.###","\\":"#../#../.#./..#/..#","^":".#./#.#","`":"#./.#","{":".#/.#/#./.#/.#","|":"#/#/#/#/#","}":"#./#./.#/#./#.","~":"..../..../.#.#/#.#.","\u2190":"..#../.#.../#####/.#.../..#..","\u2192":"..#../...#./#####/...#./..#..","\u2191":"..#../.###./#.#.#/..#../..#..","\u2193":"..#../..#../#.#.#/.###./..#..","\u2026":"...../...../...../...../#.#.#","\u2013":"..../..../####","\u2014":"....../....../######","\u2018":".#/##","\u2019":"##/#.","\u201C":".#.#/####","\u201D":"####/#.#.","\xB0":".#./#.#/.#.","\xB7":"././#","\u2212":".../.../###","\xF7":".#./.../###/.../.#.","\xB1":".#./###/.#./.../###"},I2={"\u201A":",","\u201E":'"',"\u2032":"'","\u2033":'"',"\u2010":"-","\u2011":"-","\u2012":"-","\u2015":"\u2014","\u2039":"<","\u203A":">","\xAB":"<","\xBB":">","\u2715":"\xD7","\u2716":"\xD7","\u2219":"\xB7","\xB4":"'",\u02BC:"\u2019"};function cc(t,e){t.set(160,{bits:null,w:0,h:0,adv:e,yo:0});for(let[n,r]of Object.entries(I2)){let a=t.get(r.charCodeAt(0));a&&!t.has(n.charCodeAt(0))&&t.set(n.charCodeAt(0),a)}}function mo(t,e=0){let n=t.split("/"),r=0;for(let i of n)i.length>r&&(r=i.length);let a=0;for(;a<n.length-1&&!n[a].includes("#");)a++;let o=n.length-a,s=new Uint8Array(r*o);for(let i=0;i<o;i++){let l=n[a+i];for(let c=0;c<l.length;c++)l.charCodeAt(c)===35&&(s[i*r+c]=1)}return{bits:s,w:r,h:o,adv:r+1,yo:e+a}}function O2(t){let e=t.w+1,n=t.h,r=t.bits,a=new Uint8Array(e*n);for(let o=0;o<n;o++)for(let s=0;s<t.w;s++)r[o*t.w+s]&&(a[o*e+s]=1,a[o*e+s+1]=1);return{bits:a,w:e,h:n,adv:e+1,yo:t.yo}}function po(t,e,n){for(let r of t.split(" "))r.length===2&&n.set(r.charCodeAt(0)<<16|r.charCodeAt(1),e)}var lc="LT LV LY TA AT AV VA AY YA TJ FA PA FJ PJ VJ YJ WA AW T. T, Y. Y, V. V, P. P, F. F, W. W, 7. 7, L' A' 'A /A A\\ T- -T Y- -Y",N2="lt lv ly ta at av va ay ya tj fa pa fj pj Ta Tc Td Te Tg To Tq Ts Va Ya Fa Pa Ty Tu Tr Tm Tn t. t, y. y, v. v, p. p, f. f, r. r,";function D2(){let t=new Map;for(let[n,r]of Object.entries(z2))t.set(n.charCodeAt(0),mo(r));for(let[n,r]of Object.entries(L2))t.set(n.charCodeAt(0),mo(r,2));let e=new Map;return po(lc,-1,e),po(N2,-1,e),po("L'",-2,e),cc(t,4),{name:"ui",height:7,lineHeight:10,space:4,glyphs:t,kern:e,missing:mo("####/#..#/#..#/#..#/#..#/#..#/####"),scale:1}}function C2(t){let e=new Map;for(let[r,a]of t.glyphs)r>=97&&r<=122||e.set(r,O2(a));for(let[r,a]of Object.entries(F2))e.set(r.charCodeAt(0),mo(a));for(let r=97;r<=122;r++)e.set(r,e.get(r-32));let n=new Map;return po(lc,-1,n),po(lc.toLowerCase(),-1,n),cc(e,5),{name:"bold",height:7,lineHeight:11,space:5,glyphs:e,kern:n,missing:mo("#####/#...#/#...#/#...#/#...#/#...#/#####"),scale:1}}function P2(){let t=new Map;for(let[n,r]of Object.entries(R2))t.set(n.charCodeAt(0),mo(r));for(let n=97;n<=122;n++)t.set(n,t.get(n-32));let e=new Map;return po("LT LY LV TA AT TJ",-1,e),po("lt ly lv ta at tj",-1,e),cc(t,3),{name:"tiny",height:5,lineHeight:7,space:3,glyphs:t,kern:e,missing:mo("###/#.#/#.#/#.#/###"),scale:1}}var fc=D2(),yd=C2(fc),Md=P2();fe();function uc(t){return Math.max(1,Math.round(ge(t).k))}var wd=new WeakMap;function gd(t,e=uc(t)){let n=Math.max(1,Math.round(e));if(n===1)return t;let r=wd.get(t);r||wd.set(t,r=new Map);let a=r.get(n);return a||(a={unit:n,base:t,get width(){return Math.floor((t.width??kn().w)/n)},get height(){return Math.floor((t.height??kn().h)/n)},rect:(o,s,i,l,c,u)=>t.rect(o*n,s*n,i*n,l*n,c,u),px:(o,s,i,l)=>t.rect(Math.round(o)*n,Math.round(s)*n,n,n,i,l),bitmap:(o,s,i,l,c,u,f,m=1)=>t.bitmap(o,s,i,Math.round(l)*n,Math.round(c)*n,u,f,m*n),clip:(o,s,i,l)=>t.clip(o*n,s*n,i*n,l*n),unclip:()=>t.unclip()},r.set(n,a)),a}var bd=Object.freeze({ink:789518,fill:1842208,fillAlpha:.94,cell:2500139,frame:9211028,frameLo:5921378,inner:1118484,text:14606050,textHi:16777215,textDim:10132130,textOff:6052964,accent:13684952,barFrom:6974066,barTo:11842748,ghost:15790320,keyCap:12895436,keyLip:8026754,keyLegend:1842208});function j2(t={}){let e={...bd,...t},n={window:{fill:e.fill,fillAlpha:e.fillAlpha,frame:e.frame,frameLo:e.frameLo,inner:e.inner,cut:1,ornament:!0,accent:e.accent},tag:{fill:e.fill,fillAlpha:e.fillAlpha,frame:e.frame,frameLo:e.frameLo,inner:null,cut:1},cell:{fill:e.cell,frame:e.frameLo,inner:null,cut:1},strip:{fill:e.fill,fillAlpha:Math.min(e.fillAlpha,.86),frame:e.frame,frameLo:e.frame,inner:null,cut:0},...t.panels??{}};return{...e,font:t.font??fc,fontBold:t.fontBold??yd,fontTiny:t.fontTiny??Md,shadow:t.shadow===void 0?e.ink:t.shadow,panels:n,keyLabels:{left:"\u2190",right:"\u2192",up:"\u2191",down:"\u2193",confirm:"Z",cancel:"X",pause:"ESC",...t.keyLabels??{}},actions:{up:"up",down:"down",left:"left",right:"right",confirm:"confirm",cancel:"cancel",...t.actions??{}},cursor:t.cursor??"\uE002"}}var RS=j2();function ji(t,e={}){let n=t.split("/"),r=n.length,a=0;for(let i of n)i.length>a&&(a=i.length);let o=new Map;for(let i=0;i<r;i++){let l=n[i];for(let c=0;c<l.length;c++){let u=l[c];if(u==="."||u===" ")continue;let f=o.get(u);f||(f=new Uint8Array(a*r),o.set(u,f)),f[i*a+c]=1}}let s=[];for(let[i,l]of o){let c=e[i]!==void 0?e[i]:e["#"]!==void 0?e["#"]:bd.text;s.push({bits:l,color:c})}return{w:a,h:r,layers:s}}var IS=Object.freeze({heart:ji(".##.##./#######/#######/.#####./..###../...#..."),diamond:ji("..#../.###./#####/.###./..#.."),more:ji("#####/.###./..#.."),cursor:ji("#.../##../###./####/###./##../#..."),marker:ji(".###./#####/##.##/#####/.###.")});fe();var hc=new WeakMap;function _d(t){return!!t&&typeof t.startRendering=="function"}function pe(t,e){let n=e.context;if(!_d(n)){t.connect(e);return}let r=hc.get(e);if(!r){hc.set(e,e),t.connect(e);return}let a=n.createGain();a.connect(r),t.connect(a),hc.set(e,a)}var vd=new WeakMap;function Ad(t){let e=vd.get(t);if(e)return e;let n=Math.floor(t.sampleRate);e=t.createBuffer(1,n,t.sampleRate);let r=e.getChannelData(0),a=Fa(24301);for(let o=0;o<n;o++)r[o]=a()*2-1;return vd.set(t,e),e}function rn(t,e,n,r,a,o,s,i,l=.004){let c=t.createOscillator(),u=t.createGain();return c.type=n,c.frequency.setValueAtTime(Math.max(1,a),r),o!==a&&c.frequency.exponentialRampToValueAtTime(Math.max(1,o),r+s),u.gain.setValueAtTime(0,r),u.gain.linearRampToValueAtTime(i,r+l),u.gain.exponentialRampToValueAtTime(8e-4,r+s),pe(c,u),pe(u,e),c.start(r),c.stop(r+s+.02),c}function Bn(t,e,n,r,a,o,s,i,l,c=.003,u=0){let f=t.createBufferSource(),m=t.createBiquadFilter(),p=t.createGain();f.buffer=Ad(t),f.loop=!0,m.type=n,m.Q.value=s,m.frequency.setValueAtTime(Math.max(10,a),r),o!==a&&m.frequency.exponentialRampToValueAtTime(Math.max(10,o),r+i),p.gain.setValueAtTime(0,r),p.gain.linearRampToValueAtTime(l,r+c),p.gain.exponentialRampToValueAtTime(8e-4,r+i),pe(f,m),pe(m,p),pe(p,e),f.start(r,u%.9),f.stop(r+i+.02)}var pc={jump(t,e,n,r,a){return rn(t,e,"square",n,250*r,540*r,.1,.1*a),rn(t,e,"triangle",n,500*r,1080*r,.08,.1*a),.12},land(t,e,n,r,a){return rn(t,e,"sine",n,130*r,48*r,.14,.5*a,.002),Bn(t,e,"lowpass",n,900,220,.7,.07,.22*a),.16},land_hard(t,e,n,r,a){return rn(t,e,"sine",n,110*r,36*r,.24,.7*a,.002),Bn(t,e,"lowpass",n,1600,180,.7,.16,.4*a),.26},whoosh(t,e,n,r,a){return Bn(t,e,"bandpass",n,700*r,3200*r,1.4,.17,.5*a,.03,.31),.19},hit(t,e,n,r,a){return Bn(t,e,"highpass",n,900,2400,.7,.07,.42*a,.001,.12),rn(t,e,"square",n,210*r,80*r,.09,.22*a,.001),rn(t,e,"sine",n,95*r,50*r,.12,.4*a,.001),.13},hurt(t,e,n,r,a){let o=rn(t,e,"sawtooth",n,330*r,110*r,.28,.2*a,.004),s=t.createOscillator(),i=t.createGain();return s.frequency.value=28,i.gain.value=26,pe(s,i),i.connect(o.frequency),s.start(n),s.stop(n+.3),Bn(t,e,"bandpass",n,1200,400,1,.16,.22*a,.002,.5),.3},pickup(t,e,n,r,a){return rn(t,e,"sine",n,1175*r,1175*r,.22,.2*a,.002),rn(t,e,"sine",n+.06,1760*r,1760*r,.32,.2*a,.002),rn(t,e,"triangle",n+.06,3520*r,3520*r,.14,.05*a,.002),.4},ignite(t,e,n,r,a){return Bn(t,e,"bandpass",n,240,2600,.9,.55,.45*a,.12,.2),rn(t,e,"sine",n,196*r,392*r,.7,.22*a,.15),rn(t,e,"sine",n+.22,784*r,784*r,.5,.12*a,.01),rn(t,e,"sine",n+.3,1175*r,1175*r,.5,.1*a,.01),.85},ui_move(t,e,n,r,a){return rn(t,e,"triangle",n,700*r,700*r,.045,.22*a,.002),.06},ui_select(t,e,n,r,a){return rn(t,e,"triangle",n,660*r,660*r,.06,.22*a,.002),rn(t,e,"triangle",n+.055,990*r,990*r,.12,.22*a,.002),.19},ui_back(t,e,n,r,a){return rn(t,e,"triangle",n,560*r,560*r,.06,.2*a,.002),rn(t,e,"triangle",n+.055,392*r,392*r,.12,.2*a,.002),.19},dash(t,e,n,r,a){return Bn(t,e,"bandpass",n,500,2600,.8,.2,.5*a,.012,.66),rn(t,e,"sawtooth",n,420*r,140*r,.16,.08*a,.004),.22},step(t,e,n,r,a){return Bn(t,e,"lowpass",n,1400*r,500*r,.8,.045,.22*a,.001,.4),.05},blip(t,e,n,r,a){return rn(t,e,"square",n,440*r,420*r,.04,.09*a,.002),.05},error(t,e,n,r,a){return rn(t,e,"square",n,150*r,140*r,.07,.14*a,.002),rn(t,e,"square",n+.1,120*r,110*r,.1,.14*a,.002),.22},death(t,e,n,r,a){return rn(t,e,"sawtooth",n,420*r,55*r,.9,.2*a,.006),rn(t,e,"sine",n,210*r,40*r,.9,.3*a,.006),Bn(t,e,"lowpass",n,3e3,200,.7,.7,.25*a,.01,.05),.95},splash(t,e,n,r,a){return Bn(t,e,"lowpass",n,3800*r,500*r,.6,.36,.45*a,.006,.77),rn(t,e,"sine",n,300*r,90*r,.12,.2*a,.002),.4},growl(t,e,n,r,a){let o=rn(t,e,"sawtooth",n,90*r,60*r,.6,.3*a,.05),s=t.createOscillator(),i=t.createGain();return s.frequency.value=17,i.gain.value=14,pe(s,i),i.connect(o.frequency),s.start(n),s.stop(n+.62),Bn(t,e,"lowpass",n,500,260,1,.5,.2*a,.05,.6),.62},explosion(t,e,n,r,a){return Bn(t,e,"lowpass",n,2400*r,120*r,.8,.9,.7*a,.004,.1),rn(t,e,"sine",n,90*r,30*r,.7,.8*a,.003),Bn(t,e,"highpass",n,2500,1200,.7,.08,.3*a,.001,.45),.95},generic(t,e,n,r,a){return rn(t,e,"sine",n,520*r,480*r,.08,.2*a,.003),.1}},BS=Object.freeze(Object.keys(pc)),kd={land_soft:["land",1],land_heavy:["land_hard",1],double_jump:["jump",1.5],wall_jump:["jump",1.18],swing:["whoosh",1],swish:["whoosh",1.2],throw:["whoosh",1.3],flap:["whoosh",.6],gust:["whoosh",.4],footstep:["step",1],footstep_stone:["step",1.2],footstep_metal:["step",1.6],footstep_wood:["step",1],footstep_soft:["step",.8],footstep_water:["splash",2.2],ladder_step:["step",1.4],break:["hit",.8],smash:["hit",.7],crumble:["hit",.6],coin:["pickup",1.2],save:["pickup",.75],power_on:["ignite",1],power_up:["ignite",1.3],ui_pause:["ui_select",.75],ui_open:["ui_select",1.25],ui_close:["ui_back",1],splash_in:["splash",1],splash_out:["splash",1.3],drip:["pickup",2.2],thunder:["explosion",.5],boom:["explosion",1],roar:["growl",.8],creak:["growl",1.8]};var X2=[[/step|foot/,"step",1],[/jump|bounce|boing|hop/,"jump",1],[/land|thud|drop/,"land",1],[/explo|boom|blast|thunder/,"explosion",1],[/swing|whip|swish|whoosh|throw|gust|flap|puff|vent|slash|swipe/,"whoosh",1],[/hit|smash|break|clank|fire|impact|punch|slam|knock/,"hit",1],[/hurt|pain|damage/,"hurt",1],[/pickup|chime|coin|gem|collect|get|recover|read/,"pickup",1],[/ignite|light|power|burn|activate/,"ignite",1],[/select|confirm|open/,"ui_select",1],[/back|cancel|close/,"ui_back",1],[/^ui|move|tick|hover/,"ui_move",1],[/dash|charge|rush/,"dash",1],[/die|death/,"death",1],[/splash|water|drip|swim/,"splash",1],[/blip|talk|voice/,"blip",1],[/fail|error|deny/,"error",1],[/roar|growl|rumble|creak/,"growl",1]],dc=new Map;function Td(t){let e=dc.get(t);if(e)return e;let n=t.replace(/-/g,"_");if(n!==t)return e=Td(n),dc.set(t,e),e;if(pc[t])e=[t,1];else if(kd[t])e=kd[t];else{for(let[r,a,o]of X2)if(r.test(t)){e=[a,o];break}if(!e){let r=0;for(let a=0;a<t.length;a++)r=r*31+t.charCodeAt(a)>>>0;e=["generic",.7+r%13/12]}}return dc.set(t,e),e}function n0(t,e,n,r){let[a,o]=Td(n),s=r&&r.gain!==void 0?r.gain:1;if(s<=0)return 0;let i=o*(r&&r.pitch!==void 0?r.pitch:1),l=Math.max(t.currentTime,r&&r.when!==void 0?r.when:0)+.001;return pc[a](t,e,l,i,s)}var Xi={hum:["lowpass",260,1.2,.14,55,0,0],machine:["lowpass",320,1.5,.18,48,3.3,80],rain:["highpass",2400,.5,.12,0,0,0],wind:["bandpass",520,.8,.16,0,.13,320],water:["lowpass",900,.7,.12,0,.4,260],fire:["bandpass",1300,.6,.1,0,7,500],default:["lowpass",800,.6,.1,0,0,0]},q2=Object.freeze(Object.keys(Xi).filter(t=>t!=="default"));function $2(t){if(Xi[t])return Xi[t];let e=t.replace(/-/g,"_");for(let n of q2)if(e.includes(n))return Xi[n];return Xi.default}function Sd(t,e,n,r){let[a,o,s,i,l,c,u]=$2(n),f=(r&&r.gain!==void 0?r.gain:1)*i,m=t.currentTime+.001,p=t.createBufferSource(),M=t.createBiquadFilter(),b=t.createGain();p.buffer=Ad(t),p.loop=!0,M.type=a,M.frequency.value=o,M.Q.value=s,b.gain.setValueAtTime(0,m),b.gain.linearRampToValueAtTime(f,m+.08),pe(p,M),pe(M,b),pe(b,e),p.start(m);let w=null;if(l>0){w=t.createOscillator();let h=t.createGain();w.type="triangle",w.frequency.value=l,h.gain.value=.5,pe(w,h),pe(h,b),w.start(m)}let g=null;if(c>0){g=t.createOscillator();let h=t.createGain();g.frequency.value=c,h.gain.value=u,pe(g,h),h.connect(M.frequency),g.start(m)}let _=!1;return{stop(h=.1){if(_)return;_=!0;let d=t.currentTime;b.gain.cancelScheduledValues(d),b.gain.setTargetAtTime(0,d,Math.max(.005,h/4)),p.stop(d+h+.05),w&&w.stop(d+h+.05),g&&g.stop(d+h+.05)}}}var G2={c:0,d:2,e:4,f:5,g:7,a:9,b:11};function Ed(t){if(typeof t=="number")return t;let e=/^([A-Ga-g])([#b]?)(-?\d)$/.exec(String(t).trim());if(!e)throw new Error(`note "${t}" is not a note (C4, F#3, Bb2 or a MIDI number)`);let n=G2[e[1].toLowerCase()]+(e[2]==="#"?1:e[2]==="b"?-1:0);return(Number(e[3])+1)*12+n}var zd=t=>440*Math.pow(2,(Ed(t)-69)/12);function $r(t,e,n,r,a,o){let s=t.createGain();return s.gain.setValueAtTime(0,e),s.gain.linearRampToValueAtTime(r,e+n),a>n&&s.gain.setValueAtTime(r,e+a),s.gain.setTargetAtTime(0,Math.max(e+n,e+a),o/4),s}function ga(t,e,n,r,a,o,s=0){let i=t.createOscillator();return i.type=n,i.frequency.setValueAtTime(Math.max(1,r),a),s&&i.detune.setValueAtTime(s,a),pe(i,e),i.start(a),i.stop(o),i}var mc={pluck:{len:.3,play(t,e,n,r,a,o){let i=n+a+.18,l=t.createBiquadFilter();l.type="lowpass",l.Q.value=2,l.frequency.setValueAtTime(Math.min(16e3,r*8),n),l.frequency.exponentialRampToValueAtTime(Math.max(80,r*1.5),n+a+.18);let c=$r(t,n,.004,.16*o,.02,a+.18);return pe(l,c),pe(c,e),ga(t,l,"sawtooth",r,n,i+.05),ga(t,l,"triangle",r*2,n,i+.05),a+.18}},bass:{len:.28,play(t,e,n,r,a,o){let i=n+a+.08,l=t.createBiquadFilter();l.type="lowpass",l.Q.value=4,l.frequency.setValueAtTime(Math.min(4e3,r*6),n),l.frequency.exponentialRampToValueAtTime(Math.max(60,r*2),n+Math.min(.2,a));let c=$r(t,n,.006,.22*o,a,.08);return pe(l,c),pe(c,e),ga(t,l,"sawtooth",r,n,i+.05),ga(t,c,"sine",r/2,n,i+.05),a+.08}},lead:{len:.25,play(t,e,n,r,a,o){let i=n+a+.06,l=$r(t,n,.01,.09*o,a,.06);pe(l,e);let c=ga(t,l,"square",r,n,i+.05),u=t.createOscillator(),f=t.createGain();return u.frequency.value=5.5,f.gain.setValueAtTime(0,n),f.gain.linearRampToValueAtTime(r*.012,n+Math.min(.3,a)),pe(u,f),f.connect(c.frequency),u.start(n),u.stop(i+.05),a+.06}},pad:{len:1.2,play(t,e,n,r,a,o){let i=n+a+.6,l=t.createBiquadFilter();l.type="lowpass",l.Q.value=.7,l.frequency.value=Math.min(6e3,r*3);let c=$r(t,n,Math.min(.35,a*.4),.07*o,a,.6);return pe(l,c),pe(c,e),ga(t,l,"sawtooth",r,n,i+.05,-7),ga(t,l,"sawtooth",r,n,i+.05,7),a+.6}},bell:{len:.1,play(t,e,n,r,a,o){let s=1.4+a,i=n+s,l=$r(t,n,.002,.14*o,.002,s);pe(l,e);let c=$r(t,n,.002,.06*o,.002,s*.4);return pe(c,e),ga(t,l,"sine",r,n,i+.05),ga(t,c,"sine",r*2.76,n,i+.05),s}},organ:{len:.4,play(t,e,n,r,a,o){let i=n+a+.05,l=$r(t,n,.01,.08*o,a,.05);return pe(l,e),ga(t,l,"sine",r,n,i+.05),ga(t,l,"sine",r*2,n,i+.05),ga(t,l,"triangle",r/2,n,i+.05),a+.05}},bowed:{len:.6,play(t,e,n,r,a,o){let i=n+a+.16,l=t.createBiquadFilter();l.type="lowpass",l.Q.value=1.2,l.frequency.value=Math.min(9e3,r*5);let c=t.createBiquadFilter();c.type="peaking",c.frequency.value=900,c.Q.value=1.4,c.gain.value=5;let u=$r(t,n,Math.min(.09,a*.3),.1*o,a,.16);pe(l,c),pe(c,u),pe(u,e);let f=ga(t,l,"sawtooth",r,n,i+.05),m=ga(t,l,"sawtooth",r,n,i+.05,4),p=t.createOscillator(),M=t.createGain();return p.frequency.value=5.2,M.gain.setValueAtTime(0,n),M.gain.setValueAtTime(0,n+Math.min(.15,a*.5)),M.gain.linearRampToValueAtTime(r*.009,n+Math.min(.4,a)),pe(p,M),M.connect(f.frequency),M.connect(m.frequency),p.start(n),p.stop(i+.05),Bn(t,u,"bandpass",n,r*3,r*3,1.5,a+.16*.5,.05,Math.min(.08,a*.3)),a+.16}},kick:{len:.25,play(t,e,n,r,a,o){let s=r>0?r:140;return rn(t,e,"sine",n,s,s*.32,a,.75*o,.002),Bn(t,e,"lowpass",n,2400,300,.7,.03,.2*o,.001),a}},snare:{len:.16,play(t,e,n,r,a,o){return Bn(t,e,"bandpass",n,2600,1400,.8,a,.45*o,.001,.4),rn(t,e,"triangle",n,r>0?r:200,(r>0?r:200)*.7,a*.6,.25*o,.001),a}},clap:{len:.14,play(t,e,n,r,a,o){let s=r>0?r:1500;for(let i=0;i<3;i++)Bn(t,e,"bandpass",n+i*.011,s,s,1.1,.02,.38*o,.001,.13*i);return Bn(t,e,"bandpass",n+.03,s,s*.7,.9,a,.2*o,.002,.5),a+.03}},hat:{len:.05,play(t,e,n,r,a,o){return Bn(t,e,"highpass",n,r>0?r:7e3,r>0?r:7e3,.9,a,.22*o,.001,.7),a}}},W2=Object.freeze(Object.keys(mc));function Ld(t,e,n,r,a={}){let o=mc[n]??mc.pluck,s=Math.max(t.currentTime,a.when??t.currentTime);return o.play(t,e,s,r,Math.max(.01,a.len??o.len),a.gain??1)}var a0=Math.PI/2,H2=1.5;function Xo(t,e,n,r,a){if(t.setValueAtTime(r,e),n<=0){t.setValueAtTime(a,e);return}let o=a>r;for(let s=1;s<=8;s++){let i=s/8,l=o?Math.sin(i*a0):1-Math.cos(i*a0);t.linearRampToValueAtTime(r+(a-r)*l,e+n*i)}}function xc(t,e){let n=e,r=e,a=0,o=0;t.value=e;let s={valueAt(i){if(o<=0||i>=a+o)return r;if(i<=a)return n;let l=(i-a)/o,c=r>n?Math.sin(l*a0):1-Math.cos(l*a0);return n+(r-n)*c},fade(i,l,c){let u=s.valueAt(l);t.cancelScheduledValues(l),Xo(t,l,c,u,i),n=u,r=i,a=l,o=c},get target(){return r}};return s}function yc(t,e,n){let r=e&&n.loopEnd&&n.loopEnd>.1&&n.loopEnd<t?n.loopEnd:t,a=e&&n.loopStart&&n.loopStart>0&&n.loopStart<r-.2?n.loopStart:0,o=e?Math.max(0,Math.min(n.xfade||0,(r-a)/3)):0;return{S:a,E:r,X:o}}function r0(t,e,n,r){let a=t.createGain();pe(a,n);let o=xc(a.gain,0),s=r.rate&&r.rate>0?r.rate:1,i=!!r.loop,l=e.duration,c=r.duration&&r.duration>.05&&r.duration<l?r.duration:l,{S:u,E:f,X:m}=yc(c,i,r),p=(f-m)/s,M=(f-m-u)/s,b=m/s,w=[],g=0,_=!1,h=!1,d=0;function y(T,U,F,G){let V=t.createBufferSource(),W=t.createGain();V.buffer=e,V.playbackRate.value=s,pe(V,W),pe(W,a);let D=1/0;i&&m>0?(U?Xo(W.gain,T,b,0,1):W.gain.setValueAtTime(1,T),Xo(W.gain,T+G,b,1,0),D=T+G+b+.03,V.start(T,F),V.stop(D)):i?(V.loop=!0,V.loopStart=u,V.loopEnd=f,V.start(T,0)):(V.start(T,0),D=T+l/s+.03),w.push({src:V,g:W,end:D})}return{out:a,fader:o,loop:i,period:M,xfade:b,length:c,stream:!1,get stopped(){return h},done(T){return h?w.length===0||T>w[w.length-1].end:!i&&_&&T>w[0].end},start(T,U,F){_||(_=!0,d=T,o.fade(U,T,F),y(T,!1,0,p),g=T+p)},tick(T){if(!(!_||h)){if(i&&m>0)for(g<T&&(g=T+.02);g-T<H2;)y(g,!0,u,M),g+=M;for(;w.length>1&&w[0].end<T;)w.shift().g.disconnect()}},stop(T,U){if(h)return;h=!0,o.fade(0,T,U);let F=T+U+.05;for(let G of w){try{G.src.stop(F)}catch{}G.end=Math.min(G.end,F)}},dispose(){for(let T of w)T.g.disconnect();w.length=0,a.disconnect()},position(T){if(!_)return 0;let U=T-d;return U<p||M<=0?U*s:u+(U-p)%M*s},pause(){},resume(){}}}var o0=new WeakMap,Mc=new WeakMap;function V2(t){let e=o0.get(t),n=e&&e.pop();if(!n){let r=new Audio;r.preload="auto";let a=t.createMediaElementSource(r),o=t.createGain();pe(a,o),n={el:r,src:a,g:o,until:0,resume:!1},Mc.set(t,(Mc.get(t)||0)+1)}return n.until=0,n.resume=!1,n.g.gain.cancelScheduledValues(t.currentTime),n.g.gain.value=0,n}function Y2(t,e){e.el.pause(),e.el.removeAttribute("src");try{e.el.load()}catch{}e.g.disconnect();let n=o0.get(t);n||(n=[],o0.set(t,n)),n.push(e)}function Fd(t){let e=o0.get(t);return{made:Mc.get(t)||0,idle:e?e.length:0}}function wc(t,e,n,r){let a=t.createGain();pe(a,n);let o=xc(a.gain,0),s=!!r.loop,i=[],l=0,c=!1,u=!1,f=1/0,m=!1,p=!1,M=!1,b=!1,w=!1,g=null;function _(){let W=V2(t);return W.el.src=e,pe(W.g,a),i.push(W),W}function h(W,D){try{Math.abs(W.el.currentTime-D)>.01&&(W.el.currentTime=D)}catch{}let Z=W.el.play();Z&&typeof Z.catch=="function"&&Z.catch(C=>{C&&C.name==="NotAllowedError"&&!M&&!w&&(w=!0,r.onBlocked&&r.onBlocked())})}let d=_(),y=()=>{},x=new Promise(W=>{let D=!1,Z=H=>{D||(D=!0,clearTimeout(nt),d.el.removeEventListener("canplay",C),d.el.removeEventListener("error",S),b=!H,W(H))};y=Z;let C=()=>Z(!0),S=()=>Z(!1);d.el.addEventListener("canplay",C),d.el.addEventListener("error",S);let nt=setTimeout(()=>Z(!d.el.error),r.timeout||6e3);d.el.readyState>=3&&Z(!0)}),T=()=>r.duration&&r.duration>.05?r.duration:Number.isFinite(d.el.duration)?d.el.duration:0,U=null,F=()=>{if(U)return U;let W=T(),D=yc(W,s,r);return s&&D.X<.05&&(D.X=Math.min(.05,D.E/3)),W>0&&(U=D),D};function G(W){if(p=!1,u||m||M)return;let{S:D,X:Z}=F(),C=i[l],S=i[1-l]||_();S.until=0,h(S,D),S.g.gain.cancelScheduledValues(W),C.g.gain.cancelScheduledValues(W),Xo(S.g.gain,W,Z,0,1),Xo(C.g.gain,W,Z,1,0),C.until=W+Z+.15,l=i.indexOf(S),V.loops++}let V={out:a,fader:o,loop:s,stream:!0,ready:x,get failed(){return b},loops:0,get stopped(){return u},get elements(){return i.length},done(W){return u?W>f:!s&&c&&d.el.ended},start(W,D,Z){if(!(c||M)&&(c=!0,o.fade(D,W,Z),d.g.gain.setValueAtTime(1,t.currentTime),h(d,0),s)){let C=_(),{S}=F();if(S>0)try{C.el.currentTime=S}catch{}}},tick(W){if(!c||u||m||M)return;let D=F();for(let S=0;S<i.length;S++){let nt=i[S];if(nt.until&&W>nt.until){nt.until=0,nt.el.pause();try{nt.el.currentTime=D.S}catch{}}}if(!s||p||D.E<=0)return;let Z=i[l],C=D.E-D.X-Z.el.currentTime;Z.el.ended||C<=.02?G(W):C<.3&&(p=!0,g=setTimeout(()=>{g=null,G(t.currentTime)},C*1e3))},stop(W,D){u||(u=!0,g&&(clearTimeout(g),g=null),o.fade(0,W,D),f=W+D+.1)},dispose(){if(!M){M=!0,u=!0,g&&(clearTimeout(g),g=null),y(!1);for(let W of i)Y2(t,W);i.length=0,a.disconnect()}},position(){return c&&i[l]?i[l].el.currentTime:0},pause(){if(!(m||M)){m=!0,g&&(clearTimeout(g),g=null,p=!1);for(let W of i)W.resume=!W.el.paused,W.resume&&W.el.pause()}},resume(){if(!(!m||M)){m=!1;for(let W of i){if(!W.resume)continue;W.resume=!1;let D=W.el.play();D&&typeof D.catch=="function"&&D.catch(()=>{})}}}};return V}var K2=new Set(["play","stinger","duck","stopv","note"]);async function i0(t,e){let n=globalThis.OfflineAudioContext;if(typeof n!="function")throw new Error("renderAudioTrace: no OfflineAudioContext (browser only)");let r=e.sampleRate??44100,a=e.from??0,o=Math.max(.05,e.seconds),s=Math.ceil(o*r),i=new n(e.channels??2,s,r),l=c0({context:i,manifest:e.manifestUrl?void 0:e.manifest??{},manifestUrl:e.manifestUrl||void 0,storageKey:null,seed:e.seed,pauseWhenHidden:!1});if(e.volumes)for(let[h,d]of Object.entries(e.volumes))l.setVolume(h,d);await l.unlock(),await l.preloadAsync();let c=128/r,u=new Map;for(let h of t){let d=h.t-a;if(d<0){if(K2.has(h.op)&&d<-.25)continue;d=0}if(d>=o)continue;let y=Math.floor(d/c+1e-6),x=u.get(y);x||(x=[],u.set(y,x)),x.push(h)}let f=Math.max(c,e.tickEvery??.1);for(let h=f;h<o;h+=f){let d=Math.floor(h/c+1e-6);u.has(d)||u.set(d,[])}let m=new Map,p=new Map,M=h=>{let d=h.id;switch(h.op){case"play":{let y=l.play(d,h.o);y&&h.h!==void 0&&p.set(h.h,y);break}case"stopv":l.stop(p.get(h.h)??0,h.a);break;case"loop":m.set(h.h,l.loop(d,h.o));break;case"hstop":m.get(h.h)?.stop(h.a);break;case"hgain":m.get(h.h)?.setGain(h.a,h.b);break;case"hpos":m.get(h.h)?.setPosition(h.a,h.b);break;case"music":d===null?l.stopMusic(h.a):l.playMusic(d,{fade:h.a});break;case"amb":l.playAmbience(d,{fade:h.a});break;case"scene":l.setScene(d,{fade:h.a});break;case"stinger":l.stinger(d,h.o);break;case"note":l.note(d,h.a,h.o);break;case"duck":l.duck(h.a,h.b,h.c,h.d);break;case"lowpass":l.setLowpass(h.a,h.b);break;case"volume":l.setVolume(d,h.a);break;case"muted":l.setMuted(h.a);break;case"listener":l.setListener(h.a,h.b);break;default:break}},b=async()=>{for(let h=0;h<200&&l.stats().queued>0;h++)await new Promise(d=>setTimeout(d,10))},w=[...u.keys()].sort((h,d)=>h-d),g=u.get(0);if(g){for(let h of g)M(h);l.update(),await b()}for(let h of w){if(h===0)continue;let d=u.get(h);i.suspend(h*c).then(async()=>{for(let y of d)M(y);l.update(),await b(),i.resume()})}let _=await i.startRendering();return l.dispose(),_}async function gc(t,e){let n=e.sampleRate??44100,r=e.from??0,a=Math.max(.05,e.seconds),o=Math.max(0,e.pre??2),s=t.loop>0?a/t.loop:0,i=s>0&&Math.abs(s-Math.round(s))<1e-6,l=i?Math.min(e.xfade??.5,a/4):0,c=r-o,u=r+a+l,f=t.events(c,u,c),m=await i0(f,{from:0,seconds:u-c,sampleRate:n,manifest:e.manifest,manifestUrl:e.manifestUrl,volumes:e.volumes,seed:e.seed}),p=Math.round(o*n),M=Math.round(a*n),b=Math.round(l*n),w=[];for(let _=0;_<m.numberOfChannels;_++){let h=m.getChannelData(_),d=new Float32Array(M);d.set(h.subarray(p,p+M));for(let y=0;y<b;y++){let x=y/b;d[y]=h[p+y]*x+h[p+M+y]*(1-x)}w.push(d)}return{buffer:{sampleRate:n,numberOfChannels:w.length,length:M,getChannelData:_=>w[_]},seamless:i,xfade:l,events:f.length}}function s0(t){let e=t.numberOfChannels,n=t.length,r=t.sampleRate,a=44+n*e*2,o=new Uint8Array(a),s=new DataView(o.buffer),i=(u,f)=>{for(let m=0;m<f.length;m++)o[u+m]=f.charCodeAt(m)};i(0,"RIFF"),s.setUint32(4,a-8,!0),i(8,"WAVE"),i(12,"fmt "),s.setUint32(16,16,!0),s.setUint16(20,1,!0),s.setUint16(22,e,!0),s.setUint32(24,r,!0),s.setUint32(28,r*e*2,!0),s.setUint16(32,e*2,!0),s.setUint16(34,16,!0),i(36,"data"),s.setUint32(40,n*e*2,!0);let l=[];for(let u=0;u<e;u++)l.push(t.getChannelData(u));let c=44;for(let u=0;u<n;u++)for(let f=0;f<e;f++){let m=Math.max(-1,Math.min(1,l[f][u]));s.setInt16(c,m<0?Math.round(m*32768):Math.round(m*32767),!0),c+=2}return o}function l0(t){let e=0,n=0,r=0;for(let a=0;a<t.numberOfChannels;a++){let o=t.getChannelData(a);for(let s=0;s<o.length;s++){let i=Math.abs(o[s]);i>e&&(e=i),n+=i*i,r++}}return{peakDb:e>0?20*Math.log10(e):-1/0,rmsDb:n>0?10*Math.log10(n/r):-1/0}}var ZS=1/60;var bc=Object.freeze(["master","music","ambience","sfx","ui"]),Z2=Object.freeze({master:1,music:.8,ambience:.8,sfx:1,ui:.9}),f0=24,Q2=6,u0=8,J2=12,tx=.5,ex=340,_c=150,Rd=780,qi=Object.freeze({off:2e4,pause:900,underwater:520}),nx=Object.freeze({music:2,ambience:2}),ax=16,Id=.15,rx=8,Od=2,ox=Object.freeze(["jump","land","land_*","step*","hit","hit_*","hurt","pickup","ui_*"]),ix=()=>({music:{},ambience:{},sfx:{},scenes:{}}),Nd=Object.freeze({id:"",playing:!1,pending:!1,stop(){},setPosition(){},setGain(){}}),Dd=32,sx=Object.freeze(["x","y","gain","pitch","pan","delay","bus","fadeIn","fade","duck","len"]);function c0(t={}){let e=typeof window<"u"?window:null,n=!!t.context,r=e?e.AudioContext||e.webkitAudioContext:void 0,a=e&&e.location?e.location.search:"",o=!n&&/[?&]mute=1(&|$)/.test(a)||t.muted===!0,s=(n||!!r)&&!o,i=s&&!n&&t.stream!==!1&&!/[?&]audiostream=0(&|$)/.test(a)&&!!e&&typeof e.Audio=="function"&&!!r&&typeof r.prototype.createMediaElementSource=="function",l=t.storageKey===void 0?"pixelcore.audio":t.storageKey,c=new Map,u=new Int16Array(u0+1);for(let[v,R]of Object.entries(t.voiceBudgets??{})){if(c.size>=u0)break;c.set(v,c.size+1),u[c.size]=Math.max(1,R|0)}let f=new Int16Array(u0+1),m=new Array(u0+1).fill(null),p=Fa(t.seed===void 0?658704:t.seed),M=(t.sfxCapMB===void 0?ax:t.sfxCapMB)*1048576,b=Object.assign({},Z2),w=!1;try{if(l&&e&&e.localStorage){let v=JSON.parse(e.localStorage.getItem(l)||"null");if(v&&typeof v=="object"){for(let R of bc)typeof v[R]=="number"&&(b[R]=Math.min(1,Math.max(0,v[R])));w=!!v.muted}}}catch{}let g=t.manifest?Pd(t.manifest).manifest:ix(),_="",h=!!t.manifest,d=null,y,x={},T=null,U=null,F=1,G=null,V=!1,W=null,D=0,Z=0,C=0,S=t.trace===!0||/[?&]audiotrace=1(&|$)/.test(a),nt=0,H=0,A=[],k=()=>d?d.currentTime:0;function E(v,R,st,pt,Mt,vt,Jt,re){let se={t:k(),op:v,id:R};if(st){let en={};for(let sn of sx)st[sn]!==void 0&&(en[sn]=st[sn]);se.o=en}pt!==void 0&&(se.h=pt),Mt!==void 0&&(se.a=Mt),vt!==void 0&&(se.b=vt),Jt!==void 0&&(se.c=Jt),re!==void 0&&(se.d=re),A.push(se)}function N(v,R){return{id:R,playing:!1,pending:!1,stop(st=.12){S&&!nt&&E("hstop",null,null,v,st)},setPosition(st,pt){S&&!nt&&E("hpos",null,null,v,st,pt)},setGain(st,pt=.05){S&&!nt&&E("hgain",null,null,v,st,pt)}}}let tt=new Map,q=[],j=0,Q=0,z=0,I=1,P=5,X=null,ot=0,gt=0,Tt=0,St=0,Ot=[],kt=[],ht=[];function zt(v){return/^([a-z]+:)?\/\//i.test(v)||v.startsWith("/")||v.startsWith("data:")||v.startsWith("mem:")?v:_+v}function ct(v,R){let st=tt.get(v);return st||(st={url:v,kind:R,data:null,buffer:null,fetching:null,decoding:null,failed:!1,used:0,pins:0,bytes:0,core:!1,set:0,hz:0},tt.set(v,st)),st}function Lt(v){if(v.data)return Promise.resolve(v.data);if(v.failed||typeof fetch!="function")return Promise.resolve(null);if(!v.fetching){let R=typeof performance<"u"?performance.now():0;v.fetching=fetch(v.url).then(st=>st.ok?st.arrayBuffer():null).then(st=>(v.fetching=null,!st||st.byteLength===0?(v.failed=!0,null):(R&&(P+=(performance.now()-R-P)*.25),v.data=st,st)),()=>(v.fetching=null,v.failed=!0,null))}return v.fetching}function Et(v=0){if(n)return d;if(y===void 0){y=null;try{let R=e?e.OfflineAudioContext||e.webkitOfflineAudioContext:void 0;R&&s&&(y=new R(1,1,44100))}catch{y=null}}if(v>0&&v!==44100&&y){let R=B.get(v);if(R===void 0){R=null;try{R=new y.constructor(1,1,v)}catch{R=null}B.set(v,R)}if(R)return R}return y||d}let B=new Map;function at(v){if(v.used=++C,v.buffer)return Promise.resolve(v.buffer);let R=Et(v.hz);return v.failed||!R?Promise.resolve(null):(v.decoding||(v.decoding=Lt(v).then(st=>st?R.decodeAudioData(st.slice(0)).then(pt=>pt,()=>(v.failed=!0,null)):null).then(st=>(v.decoding=null,st&&(v.buffer=st,v.kind==="sfx"?(v.bytes=st.length*st.numberOfChannels*4,Q+=v.bytes,Rt(v)):dt(v.kind)),st))),v.decoding)}function dt(v){if(v==="sfx")return;let R=nx[v];for(;;){let st=0,pt=null;for(let Mt of tt.values())Mt.kind!==v||!Mt.buffer||(st++,Mt.pins===0&&(!pt||Mt.used<pt.used)&&(pt=Mt));if(st<=R||!pt)return;pt.buffer=null}}function Rt(v){for(;Q>M;){let R=null,st=!0;for(let pt of tt.values()){if(pt.kind!=="sfx"||!pt.buffer||pt.bytes===0||pt.pins>0||pt.core||pt===v)continue;let Mt=pt.set===I;(!R||st&&!Mt||Mt===st&&pt.used<R.used)&&(R=pt,st=Mt)}if(!R)return;R.buffer=null,Q-=R.bytes,R.bytes=0,z++}}function L(){for(;j<3&&q.length;){let v=q.shift(),R=tt.get(v.url);if(!R||R.buffer||R.failed)continue;j++,(v.decode&&R.kind==="sfx"&&Et()?at(R):Lt(R)).then(()=>{j--,L()})}}function et(v,R,st=!0){let pt=ct(v,R);if(pt.buffer||pt.failed||pt.data&&(R!=="sfx"||!st))return;let Mt=q.find(vt=>vt.url===v);Mt?Mt.decode=Mt.decode||st:q.push({url:v,decode:st}),L()}let ft=[],rt=[],it=new Map,xt=0,yt=new Float64Array(Dd),Ct=0,Ut=0;function J(v,R,st,pt){for(let Mt=0;Mt<st;Mt++){let vt=v.createGain(),Jt=typeof v.createStereoPanner=="function"?v.createStereoPanner():null;Jt?(pe(vt,Jt),pe(Jt,R)):pe(vt,R),pt.push({gain:vt,pan:Jt,src:null,id:"",start:0,end:0,gen:0,wait:-1,cat:0})}}function Nt(){let v=d,R=v.createDynamicsCompressor();R.threshold.value=-6,R.knee.value=6,R.ratio.value=12,R.attack.value=.003,R.release.value=.15,pe(R,v.destination);for(let st of bc)x[st]=v.createGain();pe(x.master,R),G=v.createBiquadFilter(),G.type="lowpass",G.frequency.value=qi.off,G.Q.value=.7,pe(G,x.master),pe(x.music,G),pe(x.ambience,G),pe(x.sfx,x.master),pe(x.ui,x.master),T=v.createGain(),pe(T,x.music),U=v.createGain(),pe(U,x.ambience),J(v,x.sfx,f0,ft),J(v,x.ui,Q2,rt),ut(0)}function ut(v){if(!d)return;let R=d.currentTime;for(let st of bc){let pt=st==="master"&&w?0:b[st];v<=0?x[st].gain.value=pt:x[st].gain.setTargetAtTime(pt,R,v)}}function K(){try{l&&e&&e.localStorage&&e.localStorage.setItem(l,JSON.stringify(Object.assign({muted:w},b)))}catch{}}function ee(){return d||!s||(d=t.context||new r({latencyHint:"interactive"}),Nt()),d}let ie=()=>!!d&&(n||d.state==="running");function oe(v){let R=null,st=[],pt=null,Mt=null,vt=1.5,Jt=0,re=null,se=Wt=>g[v][Wt],en=()=>v==="music"?T:U,sn=Wt=>({loop:Wt.loop!==!1,xfade:Wt.loopXfade||0,duration:Wt.duration,loopStart:Wt.loopStart,loopEnd:Wt.loopEnd,onBlocked:Mn});function Mn(){i=!1,pt&&(pt.looper.dispose(),pt=null),R&&R.looper.stream&&(R.looper.dispose(),R=null),re=null,We()}let Sr=(Wt,Re)=>{let Ke=tt.get(zt(Re.file));return i&&!!d&&!(Ke&&Ke.buffer)&&Wt!==""};function We(){if(!ie()||!h)return;let Wt=d;if(R&&R.id===Mt)return;if(!Mt){ha(Wt.currentTime,vt);return}let Re=Mt,Ke=se(Re);if(!Ke){ha(Wt.currentTime,vt);return}if(re===Re)return;re=Re;let Ia=++Jt,ra=Ke.gain===void 0?1:Ke.gain;if(Sr(Re,Ke)){let He;pt&&pt.id===Re?(He=pt.looper,pt=null):He=wc(Wt,zt(Ke.file),en(),sn(Ke)),He.ready.then(zn=>{if(re===Re&&(re=null),Ia!==Jt||Mt!==Re||!d){He.dispose();return}let Kn=d.currentTime,Ea=!!R;if(ha(Kn,vt),!zn){He.dispose();return}He.start(Kn+.02,ra,Ea?vt:Math.min(vt,.8)),R={id:Re,looper:He,entry:null}});return}let mn=ct(zt(Ke.file),v);mn.pins++,at(mn).then(He=>{if(mn.pins--,re===Re&&(re=null),Ia!==Jt||Mt!==Re||!d)return;let zn=d.currentTime,Kn=!!R;if(ha(zn,vt),!He)return;let Ea=r0(d,He,en(),sn(Ke));mn.pins++,Ea.start(zn+.02,ra,Kn?vt:Math.min(vt,.8)),R={id:Re,looper:Ea,entry:mn}})}function ha(Wt,Re){R&&(R.looper.stop(Wt,Re),st.push(R),R=null)}return{get id(){return R?R.id:null},get want(){return Mt},get streamed(){return!!R&&R.looper.stream},get elements(){let Wt=pt?pt.looper.elements:0;R&&R.looper.stream&&(Wt+=R.looper.elements);for(let Re of st)Re.looper.stream&&(Wt+=Re.looper.elements);return Wt},get loops(){return R&&R.looper.stream?R.looper.loops:0},set(Wt,Re){Mt=Wt,vt=Re,We()},apply:We,warm(Wt){if(!Wt||!ie()||R&&R.id===Wt||re===Wt||pt&&pt.id===Wt)return;let Re=se(Wt);!Re||!Sr(Wt,Re)||(pt&&pt.looper.dispose(),pt={id:Wt,looper:wc(d,zt(Re.file),en(),sn(Re))})},tick(Wt){R&&R.looper.tick(Wt);for(let Re=st.length-1;Re>=0;Re--){let Ke=st[Re];Ke.looper.done(Wt)&&(Ke.looper.dispose(),Ke.entry&&Ke.entry.pins--,st.splice(Re,1),dt(v))}},position(Wt){return R?R.looper.position(Wt):0},hold(Wt){R&&(Wt?R.looper.pause():R.looper.resume());for(let Re of st)Wt?Re.looper.pause():Re.looper.resume()},dispose(){R&&R.looper.dispose();for(let Wt of st)Wt.looper.dispose();pt&&pt.looper.dispose(),R=null,pt=null,st.length=0}}}let ne=oe("music"),Kt=oe("ambience"),le=null,de=2;function qt(v){let R=it.get(v);return R||(R={last:-1,variant:-1,urls:null,tokens:1e3,tAt:0,loud:0,loudAt:-1,calls:0,starts:0,limited:0},it.set(v,R)),R}function bt(v){let R=qt(v);if(R.urls)return R.urls;let st=g.sfx[v];if(!st||!st.files||!st.files.length)return null;if(R.urls=st.files.map(zt),st.hz)for(let pt of R.urls)ct(pt,"sfx").hz=st.hz;return R.urls}function jt(v){if(g.sfx[v]||!g.aliases)return v;let R=g.aliases[v];return R===void 0?v:R}let $t=null;function Vt(v){if(!$t){$t=new Map;let st=g.sets;if(st)for(let pt of Object.keys(st)){if(pt==="core"||pt==="common")continue;let Mt=Bt(st[pt]);for(let vt of Mt)$t.has(vt)||$t.set(vt,Mt)}}let R=$t.get(v);if(!(!R||t.preloadSfx===!1))for(let st=0;st<R.length;st++)he(R[st],!0,!0)}function Bt(v){let R=[];if(!v)return R;let st=Object.keys(g.sfx);for(let pt of v)if(pt.startsWith("set:")){let Mt=g.sets&&g.sets[pt.slice(4)];if(Mt&&pt!=="set:core"&&pt!=="set:common")for(let vt of Bt(Mt.filter(Jt=>!Jt.startsWith("set:"))))R.includes(vt)||R.push(vt)}else if(pt.startsWith("category:")){let Mt=pt.slice(9);for(let vt of st)g.sfx[vt].category===Mt&&!R.includes(vt)&&R.push(vt)}else if(pt.endsWith("*")){let Mt=pt.slice(0,-1);for(let vt of st)vt.startsWith(Mt)&&!R.includes(vt)&&R.push(vt)}else g.sfx[pt]&&!R.includes(pt)&&R.push(pt);return R}function ae(){if(!(!s||t.preloadSfx===!1||!h))for(let v of Bt(g.sets&&g.sets.core||ox)){let R=bt(v);if(R)for(let st of R)ct(st,"sfx").core=!0,et(st,"sfx")}}function Fe(v,R){let st=y?44100:d?d.sampleRate:44100,pt=0;for(let Mt of tt.values())(Mt.core||Mt.pins>0)&&(pt+=Mt.bytes);for(let Mt of v){let vt=bt(Mt),Jt=g.sfx[Mt];if(vt){if(At(Jt)){R&&he(Mt,!0,!1);continue}for(let re=0;re<vt.length;re++){let se=ct(vt[re],"sfx");R&&(se.set=I),!se.core&&(pt+=se.bytes||(Jt.durations&&Jt.durations[re]?Jt.durations[re]:1)*(Jt.hz||st)*4,et(vt[re],"sfx",R&&pt<=M))}}}}function ve(v){let R=g.scenes[v];return Bt(g.sets&&g.sets.common).concat(Bt(R&&R.sfx)).filter((st,pt,Mt)=>Mt.indexOf(st)===pt)}function Se(v){if(!s||t.preloadSfx===!1||!h)return;I++,Fe(ve(v),!0);let R=g.sets;if(R)for(let st of Object.keys(R))st!=="core"&&st!=="common"&&Fe(Bt(R[st]),!1);Rt(null)}function Tn(v,R){let st=v-D,pt=R-Z;Oe=st/ex,Oe<-1?Oe=-1:Oe>1&&(Oe=1);let Mt=Math.sqrt(st*st+pt*pt);if(Mt<=_c)Ne=1;else if(Mt>=Rd)Ne=0;else{let vt=1-(Mt-_c)/(Rd-_c);Ne=vt*vt}}let Oe=0,Ne=1;function tn(v,R,st,pt,Mt){let vt=null,Jt=null,re=null,se=null,en=0;f.fill(0),m.fill(null);for(let sn=0;sn<v.length;sn++){let Mn=v[sn];if(Mn.end<=pt){vt||(vt=Mn);continue}(!re||Mn.start<re.start)&&(re=Mn),Mn.id===R&&(en++,(!Jt||Mn.start<Jt.start)&&(Jt=Mn)),Mn.cat>0&&Mn.id!==""&&(f[Mn.cat]++,(!m[Mn.cat]||Mn.start<m[Mn.cat].start)&&(m[Mn.cat]=Mn),(!se||Mn.start<se.start)&&(se=Mn))}if(en>=st&&Jt&&(Jt.cat>0&&(f[Jt.cat]--,m[Jt.cat]===Jt&&(m[Jt.cat]=null)),Jt===se&&(se=null),De(Jt,pt)),Mt>0&&f[Mt]>=u[Mt]&&m[Mt]){let sn=m[Mt];sn===se&&(se=null),De(sn,pt)}if(!vt&&re){let sn=se||re;if(De(sn,pt),sn.src)try{sn.src.stop(pt)}catch{}vt=sn}return vt}function De(v,R){if(v.gain.gain.cancelScheduledValues(R),v.gain.gain.setTargetAtTime(0,R,.006),v.src)try{v.src.stop(R+.04)}catch{}v.end=R+.04,v.wait=-1,v.id=""}function Xt(v,R,st,pt){let vt=d.createBufferSource();vt.buffer=R,vt.playbackRate.value=pt,pe(vt,v.gain),vt.start(st),v.src=vt,v.end=st+R.duration/pt+.02}let ze=(v,R)=>{v.length<40&&!v.includes(R)&&v.push(R)},Y=new Map,At=v=>!!v&&v.stream===!0&&i&&!!d;function Pt(v,R){let st=Y.get(v);if(!st){let pt=d,Mt=new Audio;Mt.preload="auto",Mt.preservesPitch=!1,Mt.src=zt(R.files[0]);let vt=pt.createMediaElementSource(Mt),Jt=pt.createGain(),re=typeof pt.createStereoPanner=="function"?pt.createStereoPanner():null;pe(vt,Jt),re?(pe(Jt,re),pe(re,x.sfx)):pe(Jt,x.sfx),st={el:Mt,src:vt,g:Jt,pan:re},Y.set(v,st)}return st}function Ht(v,R,st,pt,Mt,vt){let Jt=Pt(v,R);Jt.g.gain.cancelScheduledValues(vt),Jt.g.gain.setValueAtTime(st,vt),Jt.pan&&Jt.pan.pan.setValueAtTime(pt,vt);try{Jt.el.currentTime=0}catch{}Jt.el.playbackRate=Mt;let re=Jt.el.play();re&&typeof re.catch=="function"&&re.catch(se=>{if(!se||se.name==="AbortError")return;R.stream=!1,Yt++;let en=it.get(v);en&&(en.last=-1,en.tokens+=1),h0.gain=st/(R.gain!==void 0?R.gain:1),h0.pan=pt,h0.pitch=Mt,ue(v,h0)})}let Yt=0;function he(v,R,st){let pt=g.sfx[v];if(At(pt)){R&&ie()&&Pt(v,pt);return}let Mt=bt(v);if(Mt)for(let vt=0;vt<Mt.length;vt++)st&&(ct(Mt[vt],"sfx").set=I),et(Mt[vt],"sfx",R)}function ue(v,R){let st=++H;S&&!nt&&E("play",v,R,st);let pt=Gt(v,R);return pt&&S&&xe.set(pt,st),pt}let xe=new Map;function Gt(v,R){if(!ie())return 0;let st=d,pt=st.currentTime;g.sfx[v]===void 0&&(v=jt(v));let Mt=g.sfx[v],vt=qt(v);vt.calls++;let Jt=Mt&&Mt.cooldown!==void 0?Mt.cooldown:.02;if(pt-vt.last<Jt)return vt.limited++,xt++,0;let re=R&&R.pan!==void 0?R.pan:0,se=1;if(R&&R.x!==void 0&&R.y!==void 0&&(Tn(R.x,R.y),re=Oe,se=Ne,se<=.002))return 0;let en=Mt&&Mt.rate!==void 0?Mt.rate:J2;if(en>0){let mn=Mt&&Mt.burst!==void 0?Mt.burst:en<6?2:3,He=vt.tokens+(pt-vt.tAt)*en;He>mn&&(He=mn);let zn=(R&&R.gain!==void 0?R.gain:1)*se;if(pt-vt.loudAt>.6&&(vt.loud=0),vt.tokens=He,vt.tAt=pt,He<1||He<2&&zn<vt.loud*tx)return vt.limited++,xt++,0;vt.tokens=He-1,zn>=vt.loud&&(vt.loud=zn,vt.loudAt=pt)}if(At(Mt)){vt.last=pt,vt.starts++;let mn=(Mt.gain!==void 0?Mt.gain:1)*(R&&R.gain!==void 0?R.gain:1)*se,He=R&&R.pitch!==void 0?R.pitch:1;return Mt.pitchVar&&(He*=1+(p()*2-1)*Mt.pitchVar),mn*=1+(p()*2-1)*(Mt.gainVar!==void 0?Mt.gainVar:.05),Ht(v,Mt,mn,re,He,pt),0}let Mn=R&&R.bus==="ui"||Mt&&Mt.bus==="ui"||(!R||!R.bus)&&v.startsWith("ui_")?rt:ft,Sr=Mt&&Mt.category?c.get(Mt.category)??0:0,We=tn(Mn,v,Mt&&Mt.max!==void 0?Mt.max:3,pt,Sr);if(!We)return 0;vt.last=pt,vt.starts++;let ha=pt+(R&&R.delay?R.delay:0),Wt=(Mt&&Mt.gain!==void 0?Mt.gain:1)*(R&&R.gain!==void 0?R.gain:1)*se,Re=R&&R.pitch!==void 0?R.pitch:1;Mt&&Mt.pitchVar&&(Re*=1+(p()*2-1)*Mt.pitchVar),Wt*=1+(p()*2-1)*(Mt&&Mt.gainVar!==void 0?Mt.gainVar:.05);let Ke=null,Ia=null,ra=bt(v);if(ra){let mn=ra.length===1?0:Math.floor(p()*ra.length);ra.length>1&&mn===vt.variant&&(mn=(mn+1)%ra.length);let He=ct(ra[mn],"sfx");if(He.buffer)Ke=He.buffer,He.used=++C;else if(!He.failed){for(let Kn=0;Kn<ra.length&&!Ke;Kn++){let Ea=tt.get(ra[Kn]);Ea&&Ea.buffer&&(Ke=Ea.buffer,Ea.used=++C,mn=Kn)}Vt(v);let zn=at(He);!Ke&&!n&&(He.data||P<60)&&(Ia=zn)}vt.variant=mn,Mt.gains&&Mt.gains[mn]!==void 0&&(Wt*=Mt.gains[mn])}else Mt||ze(Ot,v);if(We.gen++,We.id=v,We.start=pt,We.wait=-1,We.cat=Sr,We.gain.gain.cancelScheduledValues(pt),We.gain.gain.setValueAtTime(Wt,pt),We.pan&&We.pan.pan.setValueAtTime(re,pt),Ke)Xt(We,Ke,ha,Re);else if(Ia){let mn=We.gen;We.src=null,We.wait=mn,We.end=ha+Id+.05,ot++,ze(kt,v),Ia.then(He=>{if(!d||We.wait!==mn||We.gen!==mn)return;We.wait=-1;let zn=d.currentTime,Kn=zn-pt;He&&Kn<=Id?(Xt(We,He,Math.max(ha,zn),Re),Kn*1e3>gt&&(gt=Kn*1e3)):He?(St++,We.end=zn):(Tt++,ze(ht,v),We.end=zn+n0(d,We.gain,v,{pitch:Re,when:Math.max(ha,zn)})+.03)})}else We.src=null,Tt++,ze(ht,v),We.end=ha+n0(st,We.gain,v,{pitch:Re,when:ha})+.03;return((Mn===rt?f0:0)+Mn.indexOf(We)+1)*65536+(We.gen&65535)}function Ge(v,R=.03){if(S&&!nt&&v&&E("stopv",null,null,xe.get(v)??0,R),!d||!v)return;let st=Math.floor(v/65536)-1,pt=v&65535,Mt=st<f0?ft[st]:rt[st-f0];if(!Mt||(Mt.gen&65535)!==pt)return;let vt=d.currentTime;if(!(Mt.end<=vt)){if(Mt.wait=-1,Mt.gain.gain.cancelScheduledValues(vt),Mt.gain.gain.setTargetAtTime(0,vt,Math.max(.004,R/4)),Mt.src)try{Mt.src.stop(vt+R+.02)}catch{}Mt.end=vt+R+.02}}let ce=[];function pn(v){let R=0;for(let st=0;st<ce.length;st++)ce[st].id===v&&ce[st].playing&&R++;return R>Od?Math.sqrt(Od/R):1}function Ue(v,R){if(!v._node||!d)return;let st=0,pt=1;v._pos&&(Tn(v._x,v._y),st=Oe,pt=Ne);let Mt=d.currentTime;v._node.gain.setTargetAtTime(v._base*v._gain*pt*pn(v.id),Mt,R),v._pan&&v._pan.pan.setTargetAtTime(st,Mt,R)}function te(v){for(let R=0;R<ce.length;R++)ce[R].id===v&&ce[R].playing&&Ue(ce[R],.05)}function It(v,R){let st=++H;if(S&&!nt&&E("loop",v,R,st),!s)return S?N(st,v):Nd;h&&g.sfx[v]===void 0&&(v=jt(v));let pt=g.sfx[v],Mt=0;for(let Jt=0;Jt<ce.length;Jt++)ce[Jt].id===v&&ce[Jt].playing&&Mt++;if(Mt>=(pt&&pt.maxLoops!==void 0?pt.maxLoops:rx))return S?N(st,v):Nd;let vt={id:v,playing:!0,pending:!0,_x:R&&R.x!==void 0?R.x:0,_y:R&&R.y!==void 0?R.y:0,_pos:!!(R&&R.x!==void 0&&R.y!==void 0),_gain:R&&R.gain!==void 0?R.gain:1,_base:1,_pitch:R&&R.pitch!==void 0?R.pitch:1,_fadeIn:R&&R.fadeIn!==void 0?R.fadeIn:.08,_node:null,_pan:null,_looper:null,_synth:null,_stopAt:1/0,_serial:st,stop(Jt=.12){if(S&&!nt&&E("hstop",null,null,st,Jt),!vt.playing)return;if(vt.playing=!1,!d||!vt._node){vt._stopAt=-1;return}let re=d.currentTime;vt._looper&&vt._looper.stop(re,Jt),vt._synth&&vt._synth.stop(Jt),vt._stopAt=re+Jt+.1,te(vt.id)},setPosition(Jt,re){S&&!nt&&E("hpos",null,null,st,Jt,re),vt._x=Jt,vt._y=re,vt._pos=!0,Ue(vt,.03)},setGain(Jt,re=.05){S&&!nt&&E("hgain",null,null,st,Jt,re),vt._gain=Jt,Ue(vt,Math.max(.005,re/3))}};return ce.push(vt),ie()&&be(vt),vt}function be(v){let R=d;g.sfx[v.id]===void 0&&(v.id=jt(v.id));let st=v.id,pt=g.sfx[st];v.pending=!1,v._base=pt&&pt.gain!==void 0?pt.gain:1;let Mt=R.createGain(),vt=typeof R.createStereoPanner=="function"?R.createStereoPanner():null;vt?(pe(Mt,vt),pe(vt,x.sfx)):pe(Mt,x.sfx),v._node=Mt,v._pan=vt,Mt.gain.value=0,Ue(v,.005),pn(st)<1&&te(st);let Jt=bt(st),re=se=>{if(!(!v.playing||!d||!v._node))if(se){let en=pt&&pt.loopXfade!==void 0?pt.loopXfade:0;v._looper=r0(d,se,v._node,{loop:!0,xfade:en,rate:v._pitch}),v._looper.start(d.currentTime+.01,1,v._fadeIn)}else pt||ze(Ot,st),Tt++,ze(ht,st),v._synth=Sd(d,v._node,st,{gain:1})};if(Jt){let se=ct(Jt[0],"sfx");se.buffer?(se.used=++C,re(se.buffer)):(Vt(st),at(se).then(re))}else re(null)}let Qt=new Map,on=new Map;function Sn(v,R){let st=on.get(v);if(!st){let pt=d,Mt=new Audio;Mt.preload="auto",Mt.src=zt(R.file);let vt=pt.createMediaElementSource(Mt),Jt=pt.createGain();pe(vt,Jt),pe(Jt,x.music),st={el:Mt,src:vt,g:Jt},on.set(v,st)}return st}function jn(){if(!(!i||!ie()||!h))for(let v of Object.keys(g.music)){let R=g.music[v];R.loop===!1&&Sn(v,R)}}function Hn(){if(!d)return;let v=d.currentTime;ne.tick(v),Kt.tick(v);let R=ne.want,st=R?g.music[R]:void 0,pt=st&&st.duckAmbience!==void 0?st.duckAmbience:1;pt!==F&&U&&(U.gain.cancelScheduledValues(v),U.gain.setTargetAtTime(pt,v,pt<F?.2:.5),F=pt);for(let Mt=ce.length-1;Mt>=0;Mt--){let vt=ce[Mt];vt._looper&&vt._looper.tick(v),v>vt._stopAt&&(vt._looper&&vt._looper.dispose(),vt._node&&vt._node.disconnect(),vt._pan&&vt._pan.disconnect(),vt._node=null,vt._pan=null,vt._looper=null,vt._synth=null,ce.splice(Mt,1))}for(let Mt=yn.length-1;Mt>=0;Mt--)yn[Mt].done(v)&&(yn[Mt].dispose(),yn.splice(Mt,1))}let yn=[];function _n(){if(!V){V=!0,Ee.unlocked=!0,Yn(),!n&&!W&&(W=setInterval(Hn,120)),fn(),ae();for(let v=0;v<ce.length;v++)ce[v].pending&&ce[v].playing&&be(ce[v])}}function fn(){if(h){if(le!==null){let v=g.scenes[le];v&&(ne.set(v.music||null,de),Kt.set(v.ambience||null,de)),le=null,jn()}ne.apply(),Kt.apply()}}function aa(){let v=ee();if(!v)return Promise.resolve(!1);if(n)return _n(),Promise.resolve(!0);let R=v;return R.state==="running"?(_n(),Promise.resolve(!0)):R.resume().then(()=>(R.state==="running"&&_n(),R.state==="running"),()=>!1)}let Xn=["pointerdown","keydown","touchend"],Wr=()=>{aa()},Tr=!1;function xo(){if(!(!e||!s||n||Tr)){Tr=!0;for(let v of Xn)e.addEventListener(v,Wr,{capture:!0,passive:!0})}}function Yn(){if(!(!e||!Tr)){Tr=!1;for(let v of Xn)e.removeEventListener(v,Wr,{capture:!0})}}xo();let ua=!1;e&&s&&!n&&t.pauseWhenHidden!==!1&&e.document&&e.document.addEventListener("visibilitychange",()=>{let v=d;!v||!V||(e.document.hidden?v.state==="running"&&(ua=!0,ne.hold(!0),Kt.hold(!0),v.suspend()):ua&&(ua=!1,v.resume(),ne.hold(!1),Kt.hold(!1)))});function Xe(){h=!0,it.clear(),$t=null,ae(),X!==null&&Se(X),V&&fn()}let _e;if(t.manifest)_=t.manifestUrl?t.manifestUrl.replace(/[^/]*$/,""):"",_e=Promise.resolve();else if(!s||typeof fetch!="function"||!t.manifestUrl)h=!0,_e=Promise.resolve();else{let v=t.manifestUrl;_=v.replace(/[^/]*$/,""),_e=fetch(v).then(R=>R.ok?R.json():null).then(R=>{R&&typeof R=="object"&&(g=Pd(R).manifest,Ee.manifest=g)},()=>{}).then(Xe)}let Ee={enabled:s,unlocked:!1,ready:_e,manifest:g,manifestUrl:t.manifestUrl??"",seed:t.seed===void 0?658704:t.seed,get context(){return d},unlock:aa,trace(v=!0){S=!!v,v&&(A=[])},get tracing(){return S},traceEvents(){return A},setClock(v){k=v},async preloadAsync(v){if(!s)return;await _e;let R=v?Bt(v):Object.keys(g.sfx),st=[];for(let pt of R){let Mt=bt(pt);if(Mt)for(let vt of Mt)st.push(at(ct(vt,"sfx")))}await Promise.all(st)},update:Hn,setVolume(v,R){S&&!nt&&E("volume",v,null,void 0,R),v in b&&(b[v]=Math.min(1,Math.max(0,R)),ut(.02),K())},getVolume(v){return b[v]===void 0?0:b[v]},setMuted(v){S&&!nt&&E("muted",null,null,void 0,!!v),w=!!v,ut(.02),K()},get muted(){return w||!s},setListener(v,R){if(!(v===D&&R===Z)){S&&!nt&&E("listener",null,null,void 0,v,R),D=v,Z=R;for(let st=0;st<ce.length;st++)ce[st]._pos&&ce[st].playing&&Ue(ce[st],.04)}},play:ue,stop:Ge,loop:It,sfxLoop(v){if(!v||typeof v.id!="string")return null;let R=v.key===void 0?v.id:String(v.key),st=Qt.get(R);if(v.on===!1)return st&&(st.stop(v.fade===void 0?.15:v.fade),Qt.delete(R)),null;if(st&&st.playing&&(st.id===v.id||st.id===jt(v.id)))return v.x!==void 0&&v.y!==void 0&&st.setPosition(v.x,v.y),v.gain!==void 0&&st.setGain(v.gain),st;st&&(st.stop(.1),Qt.delete(R));let pt=It(v.id,v);return pt.playing&&Qt.set(R,pt),pt},sfxLoopOn(v){let R=Qt.get(String(v));return!!R&&R.playing},stopLoops(v=.1){for(let R of Qt.values())R.stop(v);Qt.clear()},ui(v,R=1){return Cd.gain=R,ue(v,Cd)},playMusic(v,R){let st=R&&R.fade!==void 0?R.fade:1.5;S&&!nt&&E("music",v,null,void 0,st),ne.set(v,st)},stopMusic(v=1.5){S&&!nt&&E("music",null,null,void 0,v),ne.set(null,v)},playAmbience(v,R){let st=R&&R.fade!==void 0?R.fade:2;S&&!nt&&E("amb",v,null,void 0,st),Kt.set(v,st)},setScene(v,R){de=R&&R.fade!==void 0?R.fade:2,S&&!nt&&E("scene",v,null,void 0,de),le=v,X!==v&&(X=v,Se(v)),Ee.preloadScene(v),ie()&&fn()},preloadScene(v){if(!s||!h)return;let R=g.scenes[v];R&&(i?(ne.warm(R.music),Kt.warm(R.ambience)):(R.music&&g.music[R.music]&&et(zt(g.music[R.music].file),"music"),R.ambience&&g.ambience[R.ambience]&&et(zt(g.ambience[R.ambience].file),"ambience")),v!==X&&t.preloadSfx!==!1&&Fe(ve(v),!1))},preload(v){if(!(!s||!h))for(let R of Bt(v))he(R,!0,!0)},stinger(v,R){if(S&&!nt&&E("stinger",v,R),!!ie()){nt++;try{Ee._stinger(v,R)}finally{nt--}}},_stinger(v,R){let st=d;!g.music[v]&&g.aliases&&g.aliases[v]&&(v=g.aliases[v]);let pt=g.music[v],Mt=R&&R.duck!==void 0?R.duck:.3,vt=(R&&R.gain!==void 0?R.gain:1)*(pt&&pt.gain!==void 0?pt.gain:1);if(!pt){Ee.duck(Mt,.8),ue(v,lx);return}let Jt=()=>{let se=ct(zt(pt.file),"sfx");at(se).then(en=>{if(!d)return;if(!en){Ee.duck(Mt,.8),n0(st,x.music,"pickup",{gain:vt});return}let sn=r0(d,en,x.music,{loop:!1});sn.start(d.currentTime+.01,vt,0),yn.push(sn),Ee.duck(Mt,Math.max(.3,en.duration-.6))})},re=tt.get(zt(pt.file));if(i&&!(re&&re.buffer)){let se=Sn(v,pt);se.g.gain.cancelScheduledValues(st.currentTime),se.g.gain.setValueAtTime(vt,st.currentTime);try{se.el.currentTime=0}catch{}let en=se.el.play();en&&typeof en.catch=="function"&&en.catch(sn=>{!sn||sn.name==="AbortError"||(sn.name==="NotAllowedError"&&(i=!1),Jt())}),Ee.duck(Mt,Math.max(.3,(pt.duration||3)-.6));return}Jt()},duck(v=.35,R=1,st=.08,pt=.9){if(S&&!nt&&E("duck",null,null,void 0,v,R,st,pt),!d||!T)return;let Mt=d.currentTime,vt=T.gain;vt.cancelScheduledValues(Mt),vt.setTargetAtTime(v,Mt,st/3),vt.setTargetAtTime(1,Mt+st+R,pt/3)},setLowpass(v,R=.25){if(S&&!nt&&E("lowpass",null,null,void 0,v,R),!d||!G)return;let st=typeof v=="number"?v:v===!0?qi.pause:v===!1?qi.off:qi[v]||qi.off,pt=d.currentTime;G.frequency.cancelScheduledValues(pt),G.frequency.setTargetAtTime(st,pt,Math.max(.005,R/3)),G.Q.setTargetAtTime(v==="underwater"?1.6:.7,pt,.05)},registerBuffer(v,R,st="sfx"){let pt=ct(zt(v),st);pt.buffer=R,pt.failed=!1,pt.pins++},stats(){let v=0,R=0,st=0,pt=0,Mt=0;for(let se of tt.values())se.buffer&&(v++,st+=se.buffer.length*se.buffer.numberOfChannels*4,se.core&&(pt+=se.bytes)),se.data&&(Mt+=se.data.byteLength),se.failed&&R++;let vt=d?d.currentTime:0,Jt=0;for(let se of ft)se.end>vt&&Jt++;for(let se of rt)se.end>vt&&Jt++;let re=se=>Math.round(se/1048576*10)/10;return{enabled:s,unlocked:V,state:d?d.state:"none",time:vt,music:ne.id,musicWanted:ne.want,ambience:Kt.id,ambienceWanted:Kt.want,musicPos:ne.position(vt),voices:Jt,loops:ce.length,files:tt.size,decoded:v,failed:R,queued:q.length+j,decodedMB:re(st),sfxIds:Object.keys(g.sfx).length,musicIds:Object.keys(g.music).length,sfxMB:re(Q),capMB:re(M),coreMB:re(pt),compressedMB:re(Mt),evictions:z,streaming:i,musicStreamed:ne.streamed,ambienceStreamed:Kt.streamed,streams:ne.elements+Kt.elements+on.size+Y.size,musicLoops:ne.loops,sfxStreams:Y.size,streamFallbacks:Yt,decks:d?Fd(d).made:0,scene:X,ambienceDuck:F,deferred:ot,lateMaxMs:Math.round(gt*10)/10,lateIds:kt.slice(),dropped:St,fallbacks:Tt,fallbackIds:ht.slice(),missing:Ot.slice(),limited:xt,notesPlayed:Ct,notesDropped:Ut}},note(v,R,st){if(S&&!nt&&E("note",v,st,void 0,R),!ie())return 0;let pt=d,Mt=pt.currentTime+(st&&st.delay?Math.max(0,st.delay):0),vt=-1;for(let re=0;re<Dd;re++)if(yt[re]<=Mt){vt=re;break}if(vt<0)return Ut++,0;let Jt=Ld(pt,T??x.music,v,R===0?0:zd(R),{len:st&&st.len,gain:st&&st.gain!==void 0?st.gain:1,when:Mt});return yt[vt]=Mt+Jt,Ct++,Jt},idStats(v){let R=it.get(v);return R?{calls:R.calls,starts:R.starts,limited:R.limited}:{calls:0,starts:0,limited:0}},dispose(){W&&(clearInterval(W),W=null),Yn(),ne.dispose(),Kt.dispose();for(let v of on.values()){v.el.pause(),v.el.removeAttribute("src");try{v.el.load()}catch{}v.src.disconnect(),v.g.disconnect()}for(let v of Y.values()){v.el.pause(),v.el.removeAttribute("src");try{v.el.load()}catch{}v.src.disconnect(),v.g.disconnect(),v.pan&&v.pan.disconnect()}if(on.clear(),Y.clear(),Qt.clear(),d&&!n){let v=d;v.state!=="closed"&&v.close()}d=null}};return t.manifest&&ae(),Ee}var Cd={bus:"ui",gain:1},lx={gain:1},h0={gain:1,pan:0,pitch:1};function Pd(t){let e=[],n=[],r={music:{},ambience:{},sfx:{},scenes:{}};if(!t||typeof t!="object")return e.push("manifest is not an object"),{manifest:r,errors:e,warnings:n};let a=i=>typeof i=="number"&&Number.isFinite(i);for(let i of["music","ambience"]){let l=t[i]||{};for(let c of Object.keys(l)){let u=l[c];if(!u||typeof u.file!="string"||!u.file){e.push(`${i}.${c}: needs a "file"`);continue}for(let f of["duration","loopXfade","loopStart","loopEnd","gain","duckAmbience"])u[f]!==void 0&&!a(u[f])&&e.push(`${i}.${c}.${f}: not a number`);a(u.loopStart)&&a(u.loopEnd)&&u.loopEnd<=u.loopStart&&e.push(`${i}.${c}: loopEnd <= loopStart`),r[i][c]={...u}}}let o=t.sfx||{};for(let i of Object.keys(o)){let l=o[i];if(!l||!Array.isArray(l.files)||!l.files.length||!l.files.every(c=>typeof c=="string"&&c)){e.push(`sfx.${i}: needs "files": [non-empty strings]`);continue}for(let c of["gain","pitchVar","gainVar","max","cooldown","rate","burst","maxLoops","loopXfade","hz"])l[c]!==void 0&&!a(l[c])&&e.push(`sfx.${i}.${c}: not a number`);l.gains!==void 0&&(!Array.isArray(l.gains)||l.gains.length!==l.files.length)&&n.push(`sfx.${i}.gains: length differs from files`),r.sfx[i]={...l}}if(t.sets&&typeof t.sets=="object"){let i={};for(let l of Object.keys(t.sets)){let c=t.sets[l];if(!Array.isArray(c)){e.push(`sets.${l}: not a list`);continue}i[l]=c.filter(u=>typeof u=="string");for(let u of i[l])Ud(r,u,t.sets)||n.push(`sets.${l}: "${u}" matches no sfx`)}r.sets=i}let s=t.scenes||{};for(let i of Object.keys(s)){let l=s[i]||{};l.music&&!r.music[l.music]&&n.push(`scenes.${i}.music: no music "${l.music}"`),l.ambience&&!r.ambience[l.ambience]&&n.push(`scenes.${i}.ambience: no ambience "${l.ambience}"`);let c=Array.isArray(l.sfx)?l.sfx.filter(u=>typeof u=="string"):[];for(let u of c)Ud(r,u,t.sets)||n.push(`scenes.${i}.sfx: "${u}" matches no sfx`);r.scenes[i]={music:l.music,ambience:l.ambience,sfx:c}}if(t.aliases&&typeof t.aliases=="object"){let i={};for(let l of Object.keys(t.aliases)){let c=t.aliases[l];if(typeof c!="string"||!r.sfx[c]){n.push(`aliases.${l}: no sfx "${c}"`);continue}i[l]=c}r.aliases=i}return t.meta&&typeof t.meta=="object"&&(r.meta={...t.meta}),{manifest:r,errors:e,warnings:n}}function Ud(t,e,n){let r=Object.keys(t.sfx);if(e.startsWith("set:"))return!!(n&&n[e.slice(4)]);if(e.startsWith("category:")){let a=e.slice(9);return r.some(o=>t.sfx[o].category===a)}if(e.endsWith("*")){let a=e.slice(0,-1);return r.some(o=>o.startsWith(a))}return!!t.sfx[e]}fe();var d0=1<<20,Gr=t=>Math.round(t*10)/10;function $i(t,e=0,n=new Set){if(t===null||typeof t!="object")return typeof t=="function"?void 0:typeof t=="number"&&!Number.isFinite(t)?String(t):t;if(n.has(t)||e>6)return"[\u2026]";if(n.add(t),ArrayBuffer.isView(t))return Array.from(t).slice(0,256);if(Array.isArray(t))return t.slice(0,256).map(a=>$i(a,e+1,n));let r={};for(let a of Object.keys(t)){let o=$i(t[a],e+1,n);o!==void 0&&(r[a]=o)}return r}function Bd(t,e={}){let n=e.target??globalThis,r=e.name??"__px",a=null,o=()=>{let l=t.stack||[];for(let c=l.length-1;c>=0;c--)if(l[c].scene&&l[c].scene.score)return l[c].scene.score;return null},s=()=>({frame:t.loop.frame,tick:t.tick,sceneTick:t.sceneTick,scene:t.sceneName,fps:Math.round(t.fps*10)/10,paused:t.loop.paused}),i={get ready(){return!!t.ready},set ready(l){t.ready=l},stats(){return{...t.renderer&&t.renderer.stats?t.renderer.stats:{},...s(),enterMs:Gr(t.enterMs||0),bake:t.bake?{totalMs:Gr(t.bake.totalMs),msPerScreen:Gr(t.bake.msPerScreen)}:null}},state(){let l=t.scene,c=t.camera,u={...s(),time:t.renderer&&Number.isFinite(t.renderer.time)?t.renderer.time:t.tick/60,cam:c?{x:c.x,y:c.y}:null};return l&&typeof l.inspect=="function"&&Object.assign(u,$i(l.inspect(t))),u},boxes(){let l=t.scene,c=t.camera||{x:0,y:0};return!l||typeof l.boxes!="function"?[]:(l.boxes(t)||[]).map(u=>({name:String(u.name),x:+u.x,y:+u.y,w:+u.w,h:+u.h,vx:Math.round(+u.x-Math.floor(c.x)),vy:Math.round(+u.y-Math.floor(c.y)),...u.role?{role:String(u.role)}:null,...u.state?{state:String(u.state)}:null}))},figures(){let l=t.renderer;if(!l||typeof l.capture!="function")return null;let c=-1/0,u=[];for(let M of Bi())Ui(M.name)&&M.t>c&&(c=M.t);for(let M of Bi())Ui(M.name)&&M.t===c&&u.push(M.name);if(!u.length)return null;t.loop.step(0);let f=t.camera||{x:0,y:0},m=t.scene,p={};if(m&&typeof m.boxes=="function")for(let M of m.boxes(t)||[])M&&M.role&&(p[String(M.name)]=String(M.role));return $i(xd(l.capture("final"),{camX:f.x,camY:f.y,names:u,roles:p}))},bake(){return t.bake?{...t.bake,totalMs:Gr(t.bake.totalMs),msPerScreen:Gr(t.bake.msPerScreen),enterMs:Gr(t.enterMs||0),stages:t.bake.stages.map(l=>({name:l.name,ms:Gr(l.ms)}))}:t.enterMs?{scene:t.sceneName,enterMs:Gr(t.enterMs),stages:[],totalMs:0,msPerScreen:0,warnings:[]}:null},step(l=1){return t.loop.pause(!0),typeof t.releaseTime=="function"?t.releaseTime():t.timeOverride=null,t.loop.step(Math.max(0,l|0)),s()},pause(l=!0){return!l&&typeof t.releaseTime=="function"&&t.releaseTime(),t.loop.pause(!!l),t.loop.paused},async time(l){return await t.seek(Number(l)||0),s()},set(l){let c={};for(let f of Object.keys(l||{})){let m=l[f];f==="cam"?typeof t.setCam=="function"?t.setCam(m):t.camOverride=m&&Number.isFinite(m.x)&&Number.isFinite(m.y)?{x:+m.x,y:+m.y}:null:f==="hud"?t.hud=!!m:f==="view"&&t.renderer?t.renderer.debugView=String(m):f==="env"&&t.renderer&&t.renderer.patchEnvironment?t.renderer.patchEnvironment(m):c[f]=m}if(Object.keys(c).length){Object.assign(t.extras,c);let f=t.scene;f&&typeof f.set=="function"&&f.set(c,t)}t.loop.paused&&t.loop.step(0);let u=t.camOverride?{x:t.camOverride.x,y:t.camOverride.y}:t.camName&&t.camera?{x:t.camera.x,y:t.camera.y}:null;return t.camName?{...s(),cam:u,camName:t.camName}:{...s(),cam:u}},capture(l="final",c=1){let u=t.renderer;return!u||typeof u.captureDataURL!="function"?null:(t.loop.step(0),u.captureDataURL(l,c))},layers(){return t.layers.map(l=>({name:l.name,z:l.z,parallax:l.parallax}))},lights(){let l=t.renderer,c=l&&typeof l.frameLights=="function"?l.frameLights():null;return Array.isArray(c)?c:[]},env(){let l=t.renderer?t.renderer.environment:null;return!l||typeof l!="object"?null:$i({palette:typeof l.palette=="string"?l.palette:null,litClamp:l.litClamp,emissiveGain:l.emissiveGain,lights:l.lights,bloom:l.bloom,grade:l.grade})},get input(){return t.input.script},audio:{events(){let l=t.audio;return l&&typeof l.traceEvents=="function"?l.traceEvents().slice():[]},score(){let l=o();return l?{loop:l.loop,beds:(l.beds||[]).map(c=>c.id),hits:l.hits??0}:null},async render(l){let c=t.audio;if(!c||typeof c.traceEvents!="function")return null;let u={};for(let p of["master","music","ambience","sfx","ui"])u[p]=c.getVolume(p);if(l.score){let p=o();if(!p)return{error:"the scene has no score (give it score: createScore({ \u2026 }), sound.md \xA79)"};let M=await gc(p,{from:l.from??0,seconds:l.seconds,manifest:c.manifest,manifestUrl:c.manifestUrl,volumes:u,seed:c.seed});return a=s0(M.buffer),{bytes:a.length,chunks:Math.ceil(a.length/d0),sampleRate:M.buffer.sampleRate,channels:M.buffer.numberOfChannels,events:M.events,seamless:M.seamless,xfade:M.xfade,loop:p.loop,...l0(M.buffer)}}let f=c.traceEvents(),m=await i0(f,{from:l.from??0,seconds:l.seconds,manifest:c.manifest,manifestUrl:c.manifestUrl,volumes:u,seed:c.seed});return a=s0(m),{bytes:a.length,chunks:Math.ceil(a.length/d0),sampleRate:m.sampleRate,channels:m.numberOfChannels,events:f.length,...l0(m)}},chunk(l){if(!a)return"";let c=a.subarray(l*d0,Math.min(a.length,(l+1)*d0)),u="";for(let f=0;f<c.length;f+=32768)u+=String.fromCharCode.apply(null,c.subarray(f,f+32768));return btoa(u)}},get renderer(){return t.renderer},get app(){return t}};try{n[r]=i}catch{}return i}var mE=new Float32Array(2);fe();function cx(){let t,e=function(){};return t=new Proxy(e,{get(n,r){if(r===Symbol.toPrimitive)return a=>a==="string"?"":0;if(r!=="then")return r==="length"?0:t},apply(){return t},set(){return!0}}),t}function jd(t=kn().w,e=kn().h){let n=cx(),r=[],a={headless:!0,width:t,height:e,time:0,camera:{x:0,y:0},stats:{drawCalls:0,lights:0},lightPending:!1,skyPending:!1,layersPending:!1,contextLost:!1,debugView:"final",layers:[],env:null,batch:n,fx:n,ui:n,begin(o,s){a.camera.x=o?o.x:0,a.camera.y=o?o.y:0,s!==void 0&&(a.time=s),r.length=0},end(){},setLayers(o){a.layers=o},setEnvironment(o){a.env=o},get environment(){return a.env},preloadPalette(){},addLight(o){o&&r.length<64&&r.push(o)},frameLights(){return r.map(o=>({name:typeof o.name=="string"?o.name:"",x:o.x,y:o.y,radius:o.radius,kind:typeof o.kind=="string"?o.kind:"pool",intensity:o.intensity??1,color:o.color?[o.color[0],o.color[1],o.color[2]]:[1,1,1]}))},finishLight(){},finishSky(){},settle(){},capture(){return null},captureDataURL(){return null},setScreenShake(){},clientToView(o,s){return{x:o,y:s}},dispose(){}};return new Proxy(a,{get(o,s){return s in o?o[s]:n}})}function vc(t=""){let e={},n=t.startsWith("?")?t.slice(1):t;for(let s of n.split("&")){if(!s)continue;let i=s.indexOf("="),l=decodeURIComponent(i<0?s:s.slice(0,i));e[l]=i<0?"1":decodeURIComponent(s.slice(i+1).replace(/\+/g," "))}let r={raw:e},a=s=>{let i=Number(e[s]);return e[s]!==void 0&&Number.isFinite(i)?i:void 0},o=s=>e[s]!==void 0&&e[s]!=="0"&&e[s]!=="false";if(a("seed")!==void 0&&(r.seed=a("seed")>>>0),e.paused!==void 0&&(r.paused=o("paused")),a("t")!==void 0&&(r.t=a("t")),e.cam){let[s,i]=e.cam.split(",").map(Number);e.cam.includes(",")&&Number.isFinite(s)&&Number.isFinite(i)?r.cam={x:s,y:i}:r.camName=e.cam}if(e.view&&(r.view=e.view),e.nohud!==void 0&&(r.nohud=o("nohud")),(e.q==="high"||e.q==="med"||e.q==="low"||e.q==="auto")&&(r.q=e.q),e.nopasses&&(r.nopasses=e.nopasses),(o("nofx")||e.nopasses!==void 0&&e.nopasses.split(",").map(s=>s.trim()).includes("fx"))&&(r.nofx=!0),o("noair")&&(r.noair=!0),o("baketime")&&(r.baketime=!0),e.mute!==void 0&&(r.mute=o("mute")),a("scale")!==void 0&&(r.scale=a("scale")),e.env)try{let s=JSON.parse(e.env);s&&typeof s=="object"&&!Array.isArray(s)?r.env=s:r.envError="not a JSON object"}catch(s){r.envError=String(s.message||s)}return r}function fx(t,e,n){let a=(typeof t=="string"?vc(t).raw:t&&typeof t.raw=="object"&&t.raw!==null?t.raw:t||{})[e];if(a===void 0)return n;if(typeof n=="number"){let o=Number(a);return a.trim()!==""&&Number.isFinite(o)?o:n}return typeof n=="boolean"?!(a==="0"||a==="false"||a==="off"||a==="no"):a}function Xd(t,e){let n=e??(typeof location<"u"?location.search:""),r=vc(n);return r.env?Gi(t,r.env):t}function Gi(t,e){if(!e)return t;let n={...t};for(let r of Object.keys(e)){let a=e[r],o=n[r];n[r]=a&&typeof a=="object"&&!Array.isArray(a)&&o&&typeof o=="object"&&!Array.isArray(o)?Gi(o,a):a}return n}async function qd(t){let e=globalThis,n=typeof t.params=="object"?t.params:vc(t.params??(e.location?String(e.location.search):"")),r=Vc(),a=t.renderer&&typeof t.renderer=="object"&&t.renderer.width>0&&t.renderer.height>0?t.renderer:null,o=t.width??(a?a.width:r.w),s=t.height??(a?a.height:r.h);ls(o,s,t.unit??(r.w===o&&r.h===s?r.k:void 0));let i=null;if(t.renderer&&typeof t.renderer=="object")i=t.renderer;else if(e.__PX_NODE_RUN__)i=jd(o,s);else if(t.canvas||typeof t.renderer=="function"){let m={width:o,height:s,...t.rendererOptions??{}};n.q&&n.q!=="auto"&&(m.quality=n.q),n.nopasses&&(m.nopasses=n.nopasses),n.scale&&(m.scale=n.scale),i=(typeof t.renderer=="function"?t.renderer:(await Promise.resolve().then(()=>(Ll(),uh))).createRenderer)(t.canvas,m),n.q==="auto"&&typeof i.setAutoQuality=="function"&&i.setAutoQuality(!0)}i&&n.view&&(i.debugView=n.view),i&&n.noair&&i.fx&&(i.fx.skipAir=!0);let l={base:null,patch:n.env??null};if(n.envError&&e.console&&e.console.error(`pixelcore: env= URL parameter ignored (${n.envError})`),i&&typeof i.setEnvironment=="function"){let m=i.setEnvironment.bind(i);i.setEnvironment=(p,...M)=>(l.base=p,m(Gi(p,l.patch),...M)),i.patchEnvironment=p=>(l.patch=p?Gi(l.patch??{},p):null,l.base&&m(Gi(l.base,l.patch)),l.patch)}let c=t.input&&typeof t.input.update=="function"?t.input:ef(t.input??{}),u=null;t.audio&&typeof t.audio.play=="function"?u=t.audio:t.audio&&(u=c0({...t.audio,muted:n.mute===!0||t.audio.muted===!0}));let f=ux(t,n,i,c,u,o,s);return t.canvas&&i&&typeof i.clientToView=="function"&&c.pointer&&t.pointer!==!1&&c.pointer.attach(t.canvas,(m,p)=>i.clientToView(m,p)),u&&typeof u.setClock=="function"&&u.setClock(()=>f.tick*Ja),t.pageContract!==!1&&(typeof e.window<"u"||t.pageContract===!0)&&Bd(f),await f.enterInitial(),f}function ux(t,e,n,r,a,o,s){let i=globalThis,l=()=>typeof performance<"u"?performance.now():Date.now(),c=(e.seed??t.seed??1)>>>0,u=Jc(),f=[],m={x:0,y:0},p={x:0,y:0};function M(k){for(let E=f.length-1;E>=0;E--){let N=f[E].scene.cameras,tt=N?N[k]:void 0;if(tt!==void 0)return typeof tt=="function"&&(tt=tt(A)),tt?(Array.isArray(tt)?(p.x=+tt[0],p.y=+tt[1]):Number.isFinite(tt.cx)&&Number.isFinite(tt.cy)?(p.x=tt.cx-o/2,p.y=tt.cy-s/2):(p.x=+tt.x,p.y=+tt.y),Number.isFinite(p.x)&&Number.isFinite(p.y)?p:null):null}return null}let b=0,w=0,g=0,_=0,h=null,d=0,y=0;function x(k,E){let N=t.scenes[k];if(!N)throw new Error(`app: no scene "${k}" (have: ${Object.keys(t.scenes).join(", ")})`);let tt=typeof N=="function"?N(A,E):N;return tt.name||(tt.name=k),tt}function T(){for(let k of r.actions)r.consume(k)}function U(k,E){let N=x(k,E);if(f.push({name:k,scene:N,data:E}),A.sceneTick=0,A.sceneRng=A.rng.fork(go(k)),!N.enter)return;let tt=l(),q=N.enter(A,E);return q&&typeof q.then=="function"?q.then(()=>{A.enterMs=l()-tt,F(k)}):(A.enterMs=l()-tt,F(k),q)}function F(k){if(!e.baketime||!i.console)return;let E=A.bake&&A.bake.scene===k?A.bake:null,N=`[bake] scene "${k}": enter ${A.enterMs.toFixed(1)} ms`;if(!E){i.console.info(`${N} (per-stage times: pass the whole bakeScene result to app.setLayers(baked))`);return}let tt=E.stages.map(q=>`  ${q.name.padEnd(18)} ${q.ms.toFixed(1).padStart(8)} ms`).join(`
`);i.console.info(`${N}, bake ${E.totalMs.toFixed(1)} ms (${E.msPerScreen.toFixed(1)} ms per screen)
${tt}${E.warnings.length?`
  warnings: ${E.warnings.join(" | ")}`:""}`)}function G(k){k.exit&&k.exit(A),k.score&&typeof k.score.stop=="function"&&k.score.stop()}function V(){for(;f.length;)G(f.pop().scene)}function W(){let k=f.length-1;for(;k>0&&f[k].scene.modal===!1;)k--;return k<0?0:k}function D(){let k=f.length-1;for(;k>0&&f[k].scene.transparent;)k--;return k<0?0:k}function Z(k){if(A.tick++,r.update(),h&&S(),!h||h.phase==="in"){let E=f.slice(W());for(let tt=E.length-1;tt>=0;tt--){let q=E[tt];f.includes(q)&&q.scene.update&&q.scene.update(k,A)}A.sceneTick++;let N=f[f.length-1];N&&N.scene.score&&a&&A.timeOverride===null&&N.scene.score.update(A.loop.frame*Ja+A.timeOffset,a)}A.feel&&typeof A.feel.tick=="function"&&A.feel.tick(k),t.onTick&&t.onTick(A)}function C(k){A.tick++,r.update();let E=f[f.length-1];E&&E.scene.frozenUpdate&&E.scene.frozenUpdate(k,A),A.feel&&typeof A.feel.tick=="function"&&A.feel.tick(k),t.onTick&&t.onTick(A)}function S(){if(!h)return;let k=h.o;if(h.t++,h.phase==="out"){if(d=k.out>0?Math.min(1,h.t/k.out):1,h.t>=k.out){h.phase="enter",h.t=0,d=1,V(),T();let E=U(h.name,h.data);if(E&&typeof E.then=="function"){let N=h;h.pending=E.then(()=>{N.done=!0},tt=>{N.done=!0,A.error=tt,console.error(tt)})}else h.done=!0}}else if(h.phase==="enter")d=1,h.done&&(h.phase="hold",h.t=0,A.loop.resetAccumulator());else if(h.phase==="hold"){d=1;let E=n&&n.lightPending&&h.t<90;h.t>=k.hold&&!E&&(h.phase="in",h.t=0)}else if(d=k.in>0?Math.max(0,1-h.t/k.in):0,h.t>=k.in){d=0;let E=h.resolve;h=null,E()}}function nt(k){let E=typeof performance<"u"?performance.now():Date.now();if(_&&(b+=E-_,w++,b>=500&&(g=w*1e3/b,b=0,w=0)),_=E,A.frames++,!n){h||(A.ready=!0);return}let N=D(),tt=null;for(let Q=f.length-1;Q>=N;Q--)if(f[Q].scene.camera){tt=f[Q].scene.camera;break}let q=A.camName&&!A.camOverride?M(A.camName):null;if(A.camOverride?(m.x=A.camOverride.x,m.y=A.camOverride.y):q?(m.x=q.x,m.y=q.y):tt&&typeof tt.interp=="function"?tt.interp(k,m):tt?(m.x=tt.x,m.y=tt.y):(m.x=0,m.y=0),typeof n.setScreenShake=="function"){let Q=tt&&!A.camOverride&&!q&&!h;n.setScreenShake(Q&&tt.shakeX||0,Q&&tt.shakeY||0)}let j=A.timeOverride!==null?A.timeOverride:(A.loop.frame+k)*Ja+A.timeOffset;n.begin(m,j);for(let Q=N;Q<f.length;Q++){let z=f[Q].scene;z.render&&z.render(n,k,A)}if(!A.fx&&n.fx&&typeof n.fx.clear=="function"&&n.fx.clear(),A.hud&&n.ui){let Q=A.uiUnit>1?gd(n.ui,A.uiUnit):n.ui;for(let z=N;z<f.length;z++){let I=f[z].scene;I.drawUi&&I.drawUi(Q,A)}}d>0&&n.ui&&n.ui.rect(0,0,o,s,y,d),n.end(),a&&typeof a.setListener=="function"&&(a.setListener(m.x+o/2,m.y+s/2),a.update()),A.firstFrame?!A.ready&&!n.lightPending&&!h&&(A.ready=!0):(A.firstFrame=!0,n.lightPending||(A.ready=!0))}let H=Hc({update:Z,frozenUpdate:C,render:nt,now:t.clock?.now,raf:t.clock?.raf,caf:t.clock?.caf}),A={opts:t,params:e,width:o,height:s,frame:kn(),seed:c,renderer:n,input:r,audio:a,events:u,loop:H,rng:Fa(c),sceneRng:Fa(c),feel:null,tick:0,sceneTick:0,frames:0,hud:e.nohud!==!0,uiUnit:t.uiUnit==="frame"?uc(kn()):Math.max(1,Math.round(t.uiUnit||1)),fx:e.nofx!==!0,camOverride:e.cam??null,camName:e.camName??"",setCam(k){if(A.camOverride=null,A.camName="",k==null||k==="")return null;if(typeof k=="string"){let q=k.split(",").map(Number);if(k.includes(",")&&Number.isFinite(q[0])&&Number.isFinite(q[1]))return A.camOverride={x:q[0],y:q[1]},A.camOverride;A.camName=k;let j=M(k);return j?{x:j.x,y:j.y}:k}let E=k,N=Array.isArray(E)||ArrayBuffer.isView(E)?+E[0]:+E.x,tt=Array.isArray(E)||ArrayBuffer.isView(E)?+E[1]:+E.y;return Number.isFinite(N)&&Number.isFinite(tt)&&(A.camOverride={x:N,y:tt}),A.camOverride},timeOverride:null,timeOffset:0,ready:!1,firstFrame:!1,error:null,layers:[],extras:{},stack:f,get scene(){return f.length?f[f.length-1].scene:null},get sceneName(){return f.length?f[f.length-1].name:""},get transitioning(){return h!==null},get fade(){return d},get fps(){return g},get camera(){return m},enterMs:0,bake:null,param(k,E){return fx(e,k,E)},start(){H.start()},releaseTime(){A.timeOverride!==null&&(A.timeOffset=A.timeOverride-A.loop.frame*Ja,A.timeOverride=null)},stop(){H.stop()},setLayers(k,E){if(!Array.isArray(k)){let N=k&&k.stats;if(N&&N.ms){let tt=Object.keys(N.ms).filter(q=>q!=="total").map(q=>({name:q,ms:+N.ms[q]||0}));A.bake={scene:A.sceneName,stages:tt,totalMs:+N.ms.total||tt.reduce((q,j)=>q+j.ms,0),msPerScreen:+N.msPerScreen||0,warnings:(N.warnings||[]).map(String)}}k=k.layers}if(!Array.isArray(k))throw new Error("app.setLayers: expected the layers array or a bakeScene result ({ layers, stats })");A.layers=k.map(N=>({name:N.name,z:N.z,parallax:N.parallax})),n&&typeof n.setLayers=="function"&&n.setLayers(k,E)},switchTo(k,E,N={}){let tt=()=>{},q=new Promise(Q=>{tt=Q}),j={out:N.out??11,hold:N.hold??2,in:N.in??14,color:N.color??0};return y=j.color,h={phase:"out",t:0,o:j,name:k,data:E,pending:null,done:!1,resolve:tt},q},replace(k,E){return V(),T(),U(k,E)},push(k,E){return T(),U(k,E)},pop(){let k=f.pop();return k&&G(k.scene),T(),k?k.scene:null},async seek(k){H.pause(!0);let E=f[f.length-1];if(!E)return;if(E.scene.score&&E.scene.score.seek(k),E.scene.time){A.timeOverride=k,E.scene.time(k,A),H.step(0);return}A.timeOverride=null;let N=Math.max(0,Math.round(k/Ja));if(N<A.sceneTick){let{name:q,data:j}=E;f.pop(),G(E.scene),r.reset();let Q=U(q,j);Q&&typeof Q.then=="function"&&await Q}let tt=N-A.sceneTick;H.step(tt>0?tt:0)},async enterInitial(){let k=U(t.initial,t.initialData);k&&typeof k.then=="function"&&await k,e.t!==void 0?await A.seek(e.t):H.step(0),n&&!A.ready&&typeof n.finishLight=="function"&&!h&&(n.finishLight(),H.step(0)),e.paused&&H.pause(!0)}};return A}cn();var Yz=In([9063708,12876340,15179602,16171130,16507056],5),Kz=In([12614712,14522960,15776890],3),Zz=In([10127990,14207150,16248024,16775920],4),Qz=In([5530222,9150638,12899291,15660278],3),Jz=In([4007954,7228962,11045210,14272158],3),tL=In([10376544,14256786,16040644],3);var $d="0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz!#$%&()*+,-.:;<=>?@[]^_{|}~",kc=[9417928,5913890,15239830,7027998,16249572,15985883,16115926,15656660,15720648,15327180,15652537,14865343,15582878,14731437,15449226,14793618,14272689,13878193,13745059,15184757,14922354,14856820,14726010,14790766,15051887,14723946,14592618,14397054,14461036,14394474,13806211,12692633,14458723,14196065,14130528,13868402,13998942,14128735,13866071,13735005,13409390,13407330,13406303,13405522,12621428,12750179,11572611,13011029,13207116,12878413,12746058,12157786,12155980,11370588,10387823,11827019,11498055,10974031,10056538,10905921,10184777,9263420],kr={side:{w:46,h:38,rows:["f!040B0H04","e!0C09170I","6!1ZV!0h0R0B0V0!","3!0t0b040Z0i0OT!0U0F0h0j1!","2!040j0x0y1U0pT!0F0A0I0C1!","2!040v0t0p1U0p0vS!0n0Z0U2!","2!0f0c0W0M0F0U0j0x0zR!0o0n0t2!","1!0Z0S0Q0P0Q0L0F0j0x1uQ!0Q0N0r2!","0!040F0R0S0K2P0Q0h0m0o0CO!0C0m0L0i2!","0!04081s0Z0d0W0a0Q0W0c0a0tO!0b1n0r2!","0!070A0s0V0L0Y0n0c0d0a0W0T0qO!0j0N0e0i2!","0807080F0d0Y0M0E0f0o0X0T0a0c0xM!0p0o0N0F0C2!","020B05080R0T1d0l0a0M0T0W0Y0q0x0u1O0J0q0t0u0t0o0n0l0n0q0b0E5!0l1m0c0r3!","0!0H29080C0T0a0M0F0P1a2h0x1o0h0c0o1c0o0h0Y1m0h0t0n0E0!0E0q0n0c0P0j0C3!","1!0V0G1B0G1A0D0R0N0P0c0a0c0W0q0n0m0o0W1m0a0m0o0Y1h0W0h0c0n0x0u0h0T0a0e0i4!","4!0k0V0H0G080C0E0T0N0c0Q0P0d0n0c0o1P0h0P0c0m1W0c0Y1a0m1o0m0Y0i0U5!","4!0C0V0G0B05080S0Q0W0a0P0Y0W0c0W0h0P0K0m1P0m1c0T0Q0a0P0c0h0o0u0v7!","5!0I0G07050C0a0N0W0P0N0c0W1N0c0Q0N0a0W0Y0P0W0m0a0Q0c0P0c0a0m0x0V7!","5!0I150D0a0M0K0P0c0Q0a0N0K0W0Q0N0a0P0W0h0P0c0m0h0P0Q0P0W0Q0a0t0i7!","5!0B05061C0L0N0K0c0P0W0Y0K0W0K0P0h0P0Y0m0P0h0n0c0Y0P0a0N0c0Y0l0o7!","5!0B15080E1P0a0N0a0W0m1Q0Y0P0m0N0Q0h0Q0c0o0W0Y0Q0a0P0Q0c0q0l7!","5!0D05060A0P0N0Q0P0c0a0Y0o0a0N0c0K0c1N1c1m0T0P0Q0N0h0W0Y0o0l7!","6!0H090A0M0Q0a0Q0a0P0c0u0c0N0a0K0X0K0N0Q0c0o0Y0d0K0N0X0m0h1o0C7!","6!0D0G0B0R0c0P0N0P0c0h0q0h0W1Q0P0Q0T0Y0h0m0W0T0c0Q0c1N0c0x8!","7!2I0M0Q0W1P0T0u0U0e0a0d0X0W0c0a1T0L0c0a0N0P0Y0h0o0v8!","8!0y0V0i0n1m1a0j0V0I0U0e0Z0e0U0F0I0U0F0a0N0a0m0c0W0h0p8!","8!0p0v0y0T1P0N0Q0l0k0V3I1H0G0V0D0N0c0m0Y0P0Y0q0p8!","8!0O0t0x0l0P0c0h0m0y0s0k2C0s0k1V0k0s0R0c0Q0a0h0W0l0r8!","9!0x0u0v0d0W0Q0h0U6!0w1y0x0r0M0m0l0W0K0c0x8!","9!0q0t0y0T1N0p8!0t0u0x0y0w0Z0M0X0h0X0m0l7!","9!0v0q0v0N0c0d0p9!0r0p0v0u0y0k0R0N0W0Y0t7!","9!0r0g0v0X0N0T0J9!0D0r0j0q0r0!040F0M0S0r7!","9!0r0f0r0a0c0gA!0H0p0j0p2!0k0E0F0R7!","9!0r0f0r1J0eA!0V0I0e0j2!0k040A0C7!","9!0i0e0r1E0j9!1V0I0V3!0V0!098!","7!041I0V0H1A0C8!1V0I0V3!060B0!0H8!","7!0A1k19060BA!0F0C3!04090B0!088!","A!2k06H!080A049!"]},front:{w:35,h:53,rows:["C!0A0v0eC!0k0r0j2!","C!0p0U1jA!0C0j0i0Z2!","C!0p0U0I0j0p8!0E0j1U0i2!","C!0p0U0D0I0j0f6!0R0f0U0I0U0i2!","C!0p0U0V0D0I0j0p0q0l0q0n0l0r0f0i0D0I0U0i2!","C!0r0Z0I0D0I0e0N0d0c0m1n0W0L0Z1D0U0i2!","C!0s0i0U0F0M0L0M0h0a0g0d0m0T0M0L0F1U0r2!","C!0s0i0U0M0N0M0E0d0g0d0X0g0T0M1L0F0U0w2!","C!0s0j0M0K0Q0T0M0T1e0g0M0e0M0a0N0L0Z0w2!","C!0s0g0K0N0L0M0E0S0M0A0R0E0R0F0S0L0N0X0v2!","C!0r0L0P0M0r1w0F0C050A0E0U0s0w0Z0M0P0g2!","C!0j0d0q0e030V010r0A05070F0s0H000s0q0n0d0Z1!","C!0f0n0X0E2z0w0A05070U0s000V0U0P0n0l0r1!","C!0q0Z0T0X0R1i0j0609070U0i1V0T0f0M0q0v1!","C!0v1E0L0c0T0D080905090A0D0R0c0X1E0f0E1!","C!0j0Z1g0e0D140I0F0U0B05080Z0e0l0g0v2!","D!0i0e0F0D060705090i0V0509050A0F0U0i0k2!","D!0w1I0G1705070k0905190G1D0i0k2!","D!0w0i3G0H3V1H1G0I0w0k2!","D!0i0I0H0G1I0H0B07090H0V0I1H0I0U0w2!","D!0Z0F090G0H0I0V2k0V1I0H0B0I0e0i2!","C!0r0R0D190G0H4V0I1G1B0U0p2!","C!0y0R0915081G0H1I2G0705090D0q2!","0!0H0B9!0v0f0D15071B3G0B090605080Z0n0Z1!","0I150G8!0u0a0S082507050B0817250C0m0l0z1!","0s170G7!0f0x0S0Y0M06950A0a0X0l0z1!","0s0G080I7!0v0x0a0L0T0C75060A1L0S0l0z1!","0k0U0R0Q0S6!0p0x1W0M0C0A65080C0M0L0W0l0z0w0!","0W0n0a0F0U6!0o0x1N0O0D05075507080M0S0J0g0z0y0!","0!0p0F0D0F0j4!0j0l0x0W0E1M0A0517150906080F0L0M0N0n0z0v0!","0!0i0U0F0g0h0f3!0y0d0x0d0X1M0E0D080906190A0F0M0L0S0a0n0y0t0U","1!0r1n0T0N0n0x0v0z0g0h0x0T0N0W0d0Z0D0G0817090D0F1d0S0L0u0x0q0y","2!0x0q0d0c0q0o0m0z0X0c0u0g0J0L0K0N0R0H0B07090G0D0L0N0K0L0T0x0t0n0y","3!0y0u0t0u1o0z0Y0b0q0g0a0X1N0L0I0H090B0G0F1N0P0c0W0x0q0g0y","4!0Z0y0x0u0t0z1h1q0Y0n1h0T0F1G1H0R0a0h0m0c0T0z0q0l0y","7!0Z0t0z0q0n0u0t0N0Q0c0o0l0U0G1H0V0Z0q0n0W0N0T0z0t0q0y","A!0z0o1u0h0P0K0P0n0i0I0H0I0V0j0f0K0N0a0l0z1t0f","A!0z0x0u0z0m0a1J0S0r0k0V0k0i0l0J0L0Q0h0z1u0y0!","A!0E0x0u0z0l0d0Y1X0l0s1k0v0d0X1Y0a0y1u0y0!","B!0y0u0x0p0T1n0q0t0w1k0z0t1n0h0R0z0u0x1!","C!0z0u0z0M1L0l0x0y0w0s0z0u0W1K0j0x0t0r1!","C!0j0x0y0g0T0M0N0u0z0!0i0z0g0K0N0g0t0v0y2!","D!1z0l2K0f0E1!0y2N0W1z062!","D!0w0x0v0X0h0Q0e0E1!0w0L0d0a0g0z0y042!","D!0w0q0z0n0W0N0e0E1!0w0M0Q0c0x0z0y042!","D!0w0i0z0Y0a0T0e0E1!0w0M0a0Y0v0r0w062!","D!0k0V0s0f0S0L0T0C1!0v1M0T0v1k0F2!","C!0k1V0s0f0L0M0S0U1!0j0L1M0v1V0k2!","C!0V0G0I0k0e1E0S0r1!0e0M1E0r1H0I0k1!","B!060k0I0k0s1D0C0R0r1!0e0F0D0B1k1V0k1!","C!0k0i0z0H26070s1!0I070507051s0k2!","F!0V0706080B0V1!0V0H070H0B0s4!","G!0s0k0w0k3!0s0V2s4!"]}},eL={source:"reference-sheet",side:[kr.side.w,kr.side.h],front:[kr.front.w,kr.front.h],palette:kc.length},hx=Math.PI*2;function Gd(t){let e={mode:"stand",stride:0,halfStride:t*.13,breath:0,ear:0,tail:0,head:0,headTilt:0,look:0,blink:0,turn:1,dx:0,sy:1,yaw:NaN,feet:new Float64Array(8),pitch:0,lift:0,air:0},n={L:t,bodyU:0,bodyV:t*.45,headU:t*.42,headV:t*.72,headR:t*.2,tailU:-t*.45,tailV:t*.55,backV:t*.8},r=Zr({z:En.ACTOR,occ:0,emis:0,shade:"flat"}),a=Zr({z:En.ACTOR,occ:0,emis:0,shade:"flat"}),o=kr.side.w,s=kr.side.h;function i(){}function l(f,m,p,M,b){let w=e.mode==="sit"||e.mode==="lie"||e.mode==="curl",g=w?kr.front:kr.side,_=!w&&e.turn>0,h=Math.max(.7,Math.min(1.3,e.sy||1)),d=Math.max(.8,Math.min(1.25,2-h)),y=g.w*d,x=g.h*h;o=y,s=x;let T=0,U=0;if(e.mode==="walk"){let Z=hx*(e.stride||0);T=-Math.abs(Math.sin(Z))*2,U=Math.sin(Z)*.035}else w?(T=Math.round((e.breath||0)*.5),U=(e.headTilt||0)*.12):T=Math.round((e.breath||0)*.5);let F=e.mode==="free"&&e.pitch||0,G=U-F*(e.turn<0?-1:1),V=Math.round(m),W=Math.round(p-(e.lift||0)*.5),D=M===void 0?En.ACTOR:M;if(f.batch){a.z=D+.004,f.batch.style(a),f.batch.ellipse(V,W+1,y*.34,3,0,1314846),r.z=D,f.batch.style(r);let Z=Math.cos(G),C=Math.sin(G),S=V,nt=W-x*.45;for(let H=0;H<g.h;H++){let A=g.rows[H],k=0;for(let E=0;E<A.length;E+=2){let N=$d.indexOf(A[E])+1,tt=$d.indexOf(A[E+1]);if(tt<kc.length){let q=_?g.w-k-N:k,j=V+(q+N/2-g.w/2)*d,Q=W-x+(H+.5)*h+T;if(G!==0){let z=j-S,I=Q-nt;j=S+z*Z-I*C,Q=nt+z*C+I*Z}f.batch.rect(j-N*d/2,Q-h/2,N*d,h,kc[tt],G)}k+=N}}}b&&cd(b,V-y/2,W-x+T,y,x,f.time??0)}return{pose:e,J:n,L:t,build:i,draw:l,at:(f,m,p)=>(p[0]=f,p[1]=-m,p),bounds:(f,m)=>[f-o/2,m-s,o,s],H:kr.front.h}}var[Za,Ra]=D0.size,Tc=ls(Za,Ra),sL=Tc.px,fa=Lh(D0,{view:[Za,Ra],figures:!1}),Wi=t=>t*.5,Hi=t=>t*.75,Wd=In([5909520,11031576,14711327,16162876,16763274],6),Sc=In([9075304,13351328,15984336,16775142],5),dx=In([10336472,14412542,16317180],3),mx=In([8010514,14256683,16765286,16770142],5),px=ur(16757611).map(t=>t*3);vf("plan",Ef({colors:fa.colors,ramps:[Wd,Sc,mx,dx,In([10370396,15170203,16761553],3),...zf([Wd.slice(1,5),Sc.slice(1,4)],[px],{steps:5,from:0,to:1,fill:[.05,.05,.08],litClamp:.75})]}));var Vd=Xd(fa.stack.apply({...fa.env,palette:"plan",areas:[],bloom:{halo:0},lights:{dither:.02},sky:{top:[.03,.04,.13],bottom:[.1,.1,.28]},litClamp:.75})),Ec=fa.lamps.map((t,e)=>({name:`lamp${e+1}`,...t,color:ur(t.color),kind:"point",intensity:1})),Hd=In([7227934,14256683,16767392],4),xx=In([1317424,2898022],3),yx=[In([9194002,14711609,16763274],4),In([7216698,13909358,16752324],4),In([1985082,4174463,11069128],4),In([7232014,14923013,16771466],4)];function Mx(t){let e=t>>>0;return()=>(e=e*1664525+1013904223>>>0)/4294967296}var Vi=[[36,88],[204,88],[36,187],[204,187],[36,286],[204,286],[36,385],[204,385]],wx={name:"detail",paint(t){let e=Mx(20261219),n=t.layers.mid,r=t.layers.far,a=t.layers.surface;for(let o=0;o<40;o++){let s=Math.floor(e()*230),i=30+Math.floor(e()*60);e()<.5&&rr(r,ro(s,i,3,4),io(),{ramp:Hd,body:2,emis:36,occ:0},{z:.93,ztest:!1})}for(let o of[6,176])for(let s=0;s<9;s++)for(let i=0;i<2;i++){if(e()<.45)continue;let l=e()<.55;rr(n,ro(o+i*34+Math.floor(e()*6),84+s*46,11,14),io(),{ramp:l?Hd:xx,body:l?2:1,emis:l?30:0,occ:0},{z:.67,ztest:!1})}Vi.forEach(([o,s],i)=>{for(let l=0;l<14;l++){let c=o-23+Math.floor(e()*42),u=s-12+Math.floor(e()*24);rr(a,ro(c,u,4+Math.floor(e()*4),4+Math.floor(e()*3)),io(),{ramp:yx[(i+l)%4],body:1+Math.floor(e()*2),emis:8,occ:0},{z:.52,ztest:!1})}rr(a,ro(o+(o<120?20:-28),s-8,8,16),io(),{ramp:Sc,body:3,emis:22,occ:0},{z:.5,ztest:!1})})}},Ar=Gd(46),Pe=t=>document.getElementById(t),qo=(t,e)=>e?Math.min(t,e):t;function gx(){let t=new URLSearchParams(location.search).get("seed");if(t)return parseInt(t,10)||1;let e=new Date(Date.now()+8*3600*1e3);return e.getUTCFullYear()*1e4+(e.getUTCMonth()+1)*100+e.getUTCDate()}var $o=gx(),An=(new URLSearchParams(location.search).get("mode")||"A").toUpperCase()==="B"?"B":"A",sr=null,Yi=!1;function Yd(){if(!sr)try{sr=new(window.AudioContext||window.webkitAudioContext)}catch{}return sr&&sr.state==="suspended"&&sr.resume(),sr}function ca(t,e,n,r,a,o){if(Yi||!Yd())return;let s=sr.currentTime+(o||0),i=sr.createOscillator(),l=sr.createGain();i.type=n||"square",i.frequency.setValueAtTime(t,s),a&&i.frequency.exponentialRampToValueAtTime(a,s+e),l.gain.setValueAtTime(r||.06,s),l.gain.exponentialRampToValueAtTime(1e-4,s+e),i.connect(l).connect(sr.destination),i.start(s),i.stop(s+e+.02)}function Lc(){try{return JSON.parse(localStorage.getItem("nm-ab-stats"))||{}}catch{return{}}}function Kd(t){try{localStorage.setItem("nm-ab-stats",JSON.stringify(t))}catch{}}function m0(){let t=Lc(),e=t.A||{},n=t.B||{};return`\u4F60\u7684\u7D00\u9304 \u{1F170}\uFE0F ${e.plays||0}\u5C40 \u52DD${e.wins||0} \u6700\u4F73${e.best||0}\u30FB\u{1F171}\uFE0F ${n.plays||0}\u5C40 \u52DD${n.wins||0} \u6700\u4F73${n.best||0}\u30FB\u6295\u7968 \u{1F170}\uFE0F${t.voteA||0} \u{1F171}\uFE0F${t.voteB||0}`}var bx=Pe("chips"),_x=Vi.map(([t,e])=>{let n=document.createElement("div");return n.className="chip",n.style.top=(e-48)/Ra*100+"%",t<120?n.style.left="0.8%":n.style.right="0.8%",n.innerHTML='<div class="nm"></div><div class="st"></div><div class="bar comp"><i></i><b></b></div><div class="bar pat"><i></i></div>',bx.appendChild(n),{root:n,nm:n.querySelector(".nm"),st:n.querySelector(".st"),comp:n.querySelector(".comp"),compFill:n.querySelector(".comp i"),compMark:n.querySelector(".comp b"),patFill:n.querySelector(".pat i")}}),dn=null,Zd=()=>null;function vx(t){let e=!!t.param("demo",!1)||!!t.param("auto",!1),n=Mh({viewW:Za,viewH:Ra,seed:$o});n.setScene({pxW:Za,pxH:Ra}),n.snap({x:Za/2,y:Ra/2});let r={cam:n,state:"menu",s:je.default.createGame($o,An),life:null,wind:null,lamps:[],keys:{},joy:null,meowQueued:!1,face:1,stride:0,flashT:0,toastT:0,endTimer:-1,endShown:!1,flash(a){let o=Pe("flash");o&&(o.textContent=a,o.classList.add("show")),r.flashT=2.2},toast(a){let o=Pe("toast");o&&(o.textContent=a,o.classList.add("show")),r.toastT=1.8},sfx(a){let o=r.s,s=a.idx>=0?o.stalls[a.idx]:null;a.type==="meow"?!Yi&&window.JumiMeow&&JumiMeow.play("boss"):a.type==="shout"&&s?(ca(s.def.freq,.09,"square",.03),ca(s.def.freq*1.25,.09,"square",.03,null,.11)):a.type==="rareStart"&&s?[1,1.25,1.5,2].forEach((i,l)=>ca(s.def.freq*i,.12,"triangle",.06,null,l*.09)):a.type==="rareGot"?(ca(880,.15,"triangle",.08),ca(1320,.25,"triangle",.08,null,.12),r.flash("\u2B50 \u7A00\u6709\u53EB\u8CE3\u9304\u5230\u4E86\uFF01")):a.type==="collected"&&s?(ca(660,.12,"triangle",.07),ca(990,.2,"triangle",.07,null,.1),r.flash(`\u{1F399}\uFE0F \u6536\u5230\u300C${s.def.name}\u300D\uFF01${qo(je.default.collectedCount(o),o.cfg.goalCollect)}/${o.cfg.goalCollect}`)):a.type==="kick"&&s?(ca(160,.35,"sawtooth",.09,60),r.flash(`\u{1F6AB} \u88AB\u300C${s.def.name}\u300D\u8D95\u8D70\u4E86\uFF01\u9304\u97F3\u53D7\u640D (${o.kicks}/${o.cfg.kickLimit})`)):a.type==="coverWarn"?(ca(520,.15,"square",.05),r.flash("\u{1F4E2} \u591C\u5E02\u5EE3\u64AD\u8981\u4F86\u4E86\uFF0C\u6E96\u5099\u55B5\uFF01")):a.type==="coverOn"?(ca(392,.4,"sawtooth",.04,784),r.flash("\u{1F4E2} \u566A\u97F3\u63A9\u8B77\u4E2D\uFF01\u5FEB\u6536\u3001\u5FEB\u55B5\uFF0C\u514D\u8CBB\uFF01")):a.type==="coverOff"?r.flash("\u{1F507} \u5EE3\u64AD\u7D50\u675F\uFF0C\u5B89\u975C\u4E86\u2026\u5C0F\u5FC3\u8010\u5FC3"):a.type==="closeWarn"&&s?(ca(220,.2,"square",.05,180),r.flash(`\u{1F319} \u300C${s.def.name}\u300D\u5FEB\u6253\u70CA\u4E86\uFF01`)):a.type==="closed"&&s?(ca(180,.35,"triangle",.06,90),r.flash(`\u{1F319} \u300C${s.def.name}\u300D\u6253\u70CA\u95DC\u9580\uFF01`)):a.type==="dash"?ca(500,.18,"sawtooth",.04,1100):a.type==="combo"&&(ca(880,.12,"triangle",.07),ca(1174,.18,"triangle",.07,null,.09),r.flash(`\u{1F525} ${a.combo} \u9023\u6536 combo\uFF01\u52A0\u5206\uFF01`))},hud(){let a=r.s;if(!Pe("timeHud"))return;let o=Pe("timeHud");o.textContent="\u23F0 "+Math.ceil(Math.max(0,a.timeLeft)),o.className="pill"+(a.timeLeft<=10&&r.state==="play"?" warn":""),Pe("collectHud").textContent=`\u{1F399}\uFE0F ${qo(je.default.collectedCount(a),a.cfg.goalCollect)}/${a.cfg.goalCollect}`+(je.default.collectedCount(a)>=a.cfg.goalCollect?" \u2713":""),Pe("rareHud").textContent=`\u2B50 ${qo(je.default.rareCount(a),a.cfg.goalRare)}${a.cfg.goalRare?"/"+a.cfg.goalRare:""}`+(a.cfg.goalRare&&je.default.rareCount(a)>=a.cfg.goalRare?" \u2713":""),Pe("kickHud").textContent=`\u{1F6AB} ${a.kicks}/${a.cfg.kickLimit}`,Pe("scoreHud").textContent="\u{1F3C6} "+je.default.score(a),Pe("noiseFill").style.width=a.noise+"%",Pe("banner").textContent=a.mode==="A"?a.coverState==="on"?"\u{1F4E2} \u63A9\u8B77\u4E2D\uFF01\u55B5\u514D\u8CBB\u3001\u6536\u97F3\u52A0\u901F":a.coverState==="warn"?"\u{1F4E2} \u5EE3\u64AD\u8981\u4F86\u4E86\uFF0C\u8DD1\u4F4D\uFF01":"":a.combo>1?`\u{1F525} ${a.combo} \u9023\u6536 combo \u4E2D\uFF01`:"";let s=Pe("meowBtn");s&&(s.disabled=r.state!=="play"||a.meowCd>0);let i=null;a.stalls.forEach((u,f)=>{let m=_x[f];m.nm.textContent=u.def.name;let p=u.closeAt>0&&!u.locked&&u.completeness<a.cfg.collectAt;m.st.textContent=u.closed?"\u{1F319} \u6253\u70CA\u4E86":u.locked?"\u{1F6AB} \u88AB\u8D95\u9396\u6524":u.rare?"\u2B50 \u7A00\u6709\u5DF2\u9304":u.completeness>=a.cfg.collectAt?"\u2713 \u5DF2\u6536\u5230":p?`\u{1F319} ${Math.max(0,u.closeAt-a.t).toFixed(0)}\u79D2\u5F8C\u6253\u70CA`:u.rareTimer>0?`\u2B50 \u7A00\u6709\u7A97 ${u.rareTimer.toFixed(1)}s \u5F85\u6EFF\uFF01`:`\u5B8C\u6574 ${Math.floor(u.completeness)}%`,m.st.style.color=p&&u.closeAt-a.t<=3?"#ff8a8a":"",m.compFill.style.width=u.completeness+"%",m.compMark.style.left=a.cfg.collectAt+"%",m.comp.classList.toggle("done",u.completeness>=a.cfg.collectAt),m.patFill.style.width=Math.max(0,u.patience)+"%",m.patFill.style.background=u.patience>50?"#7be382":u.patience>25?"#ffb347":"#e63946",m.root.classList.toggle("active",f===a.activeIdx&&r.state==="play"),m.root.classList.toggle("locked",u.locked),m.root.classList.toggle("rare",u.rareTimer>0),u.bubbleT>0&&u.bubble&&(!i||u.bubbleT>i.bubbleT)&&(i=u)});let l=Pe("ring");if(a.activeIdx>=0&&r.state==="play"){let u=a.stalls[a.activeIdx];l.style.display="block",l.style.left=Wi(u.x)/Za*100+"%",l.style.top=Hi(u.y)/Ra*100+"%"}else l.style.display="none";let c=Pe("bubble");i&&r.state==="play"?(c.style.display="block",c.textContent=i.bubble,c.style.left=Math.max(18,Math.min(82,Wi(i.x)/Za*100))+"%",c.style.top=(Hi(i.y)-66)/Ra*100+"%"):c.style.display="none"},applyModeUi(){Pe("modeHud").textContent=An+"\u30FB"+je.default.MODES[An].name,Pe("hint").textContent=An==="A"?"\u{1F399}\uFE0F\u62D6\u8FD1\u6524\u4F4D\u6536\u97F3\u30FB\u{1F4E2}\u7A97\u53E3\u5167\u55B5\uFF01\u50AC\u7A00\u6709":"\u{1F319}\u5148\u6536\u5FEB\u6253\u70CA\u7684\u30FB\u55B5\uFF01\u66B4\u885D\u52A0\u901F",Pe("meowBtn").textContent=An==="B"?"\u55B5\u885D\uFF01":"\u55B5\uFF01",Pe("seedTxt").textContent="\u{1F4C5}"+$o},start(a){(a==="A"||a==="B")&&(An=a),Yd(),r.s=je.default.createGame($o,An),r.state="play",r.endShown=!1,r.endTimer=-1,r.flashT=0,r.applyModeUi(),Pe("startOv")?.classList.add("hidden"),Pe("endOv")?.classList.add("hidden"),r.hud()},endGame(){if(r.endShown)return;r.endShown=!0,r.state="end";let a=r.s;try{window.JumiPlay?.complete()}catch{}let o,s;a.win?(o=`\u{1F389} \u6536\u6EFF\u5566\uFF01\u6A21\u5F0F${An}\u7562\u696D\uFF01`,s=`${je.default.collectedCount(a)} \u7A2E\u53EB\u8CE3\uFF0B${je.default.rareCount(a)} \u7A2E\u7A00\u6709\uFF0C\u9084\u5269 ${Math.ceil(a.timeLeft)} \u79D2\u3002\u7117\u7C73\u7684\u6536\u97F3\u5E36\u662F\u4ECA\u665A\u6700\u5435\u7684\u5BF6\u85CF\uFF0C\u55B5\uFF01`):a.reason==="kicks"?(o="\u{1F6AB} \u88AB\u8D95\u592A\u591A\u6B21\uFF0C\u6536\u6524\uFF01",s=`\u6B7B\u56E0\uFF1A\u88AB\u6524\u8CA9\u8D95\u4E86 ${a.kicks} \u6B21\uFF08\u4E0A\u9650 ${a.cfg.kickLimit}\uFF09\uFF0C\u806F\u5408\u628A\u7117\u7C73\u8ACB\u51FA\u591C\u5E02\u3002\u592A\u8CAA\u5FC3\u3001\u55B5\u592A\u5147\uFF0C\u4E0B\u6B21\u770B\u8010\u5FC3\u689D\u5148\u64A4\u3002\u6536\u5230 ${qo(je.default.collectedCount(a),a.cfg.goalCollect)}/${a.cfg.goalCollect} \u7A2E\u3002`):a.reason==="closed"?(o="\u{1F319} \u6524\u90FD\u95DC\u4E86\uFF0C\u4F86\u4E0D\u53CA",s=`\u6B7B\u56E0\uFF1A\u80FD\u6536\u7684\u6524\u4E0D\u5920\u4E86\u3002\u6536\u5230 ${qo(je.default.collectedCount(a),a.cfg.goalCollect)}/${a.cfg.goalCollect} \u7A2E\u3001\u7A00\u6709 ${je.default.rareCount(a)} \u7A2E\u3002${An==="B"?"\u5148\u6536\u5FEB\u6253\u70CA\u7684\u6524\uFF0C\u55B5\u885D\u8D95\u8DEF\uFF01":"\u88AB\u8D95\u9396\u6524\u592A\u591A\uFF0C\u9304\u97F3\u90FD\u53D7\u640D\u4E86\u3002"}`):(o="\u23F0 30\u79D2\u5230\uFF0C\u591C\u5E02\u6253\u70CA",s=`\u6B7B\u56E0\uFF1A\u6642\u9593\u5230\u3002\u6536\u5230 ${qo(je.default.collectedCount(a),a.cfg.goalCollect)}/${a.cfg.goalCollect} \u7A2E\u3001\u7A00\u6709 ${je.default.rareCount(a)} \u7A2E\u3002\u5DEE\u4E00\u9EDE\u9EDE\u2014\u2014${An==="A"?"\u6C92\u7B49\u5230\u63A9\u8B77\u7A97\u53E3\u5C31\u786C\u55B5\uFF1F":"\u8DEF\u7DDA\u9806\u5E8F\u6392\u932F\u4E86\uFF1F"}\u518D\u901B\u4E00\u6B21\uFF0C\u55B5\u3002`),Pe("endTitle").textContent=o,Pe("endTxt").textContent=s+`\uFF08\u88AB\u8D95 ${a.kicks} \u6B21\uFF0C\u55B5\u4E86 ${a.meows} \u8072${a.maxCombo>1?"\uFF0C\u6700\u9AD8 "+a.maxCombo+" \u9023\u6536":""}\uFF09`,Pe("finalScore").textContent=je.default.score(a),Pe("switchBtn").textContent="\u63DB\u6A21\u5F0F"+(An==="A"?"B \u51CC\u6668\u66B4\u885D":"A \u566A\u97F3\u63A9\u8B77")+"\u73A9",Pe("endOv")?.classList.remove("hidden");let i=Lc();i[An]=i[An]||{plays:0,wins:0,best:0},i[An].plays++,a.win&&i[An].wins++,i[An].best=Math.max(i[An].best,je.default.score(a)),Kd(i),Pe("statsTxt").textContent=m0(),Pe("voteTxt").textContent=m0(),r.hud()},input(){if(e&&r.state==="play")return Fc(r.s);let a=0,o=0,s=r.keys;if((s.a||s.arrowleft)&&(a-=1),(s.d||s.arrowright)&&(a+=1),(s.w||s.arrowup)&&(o-=1),(s.s||s.arrowdown)&&(o+=1),r.joy){let l=r.joy.cur.x-r.joy.start.x,c=r.joy.cur.y-r.joy.start.y,u=Math.hypot(l,c);u>8&&(a=l/Math.max(u,40),o=c/Math.max(u,40))}let i={mx:a,my:o,meow:r.meowQueued};return r.meowQueued=!1,i},reset(){r.wind=$s({x:Tc.len(10),gust:Tc.len(16),seed:$o}),Vd.areas.length=0,r.life=Yh({wind:r.wind,events:t.events,collider:sd({}),view:[Za,Ra],seed:$o,layers:fa.stack}),r.lamps=fa.lamps.map((a,o)=>r.life.add(Jl({x:a.x,y:a.y,color:Ec[o].color,intensity:.38,radius:a.radius,model:"steady",soft:!0,important:o<4,name:Ec[o].name,...o<4?{fixture:"lantern"}:{}}))),r.applyModeUi(),r.hud()},step(a){let o=r.s;if(r.flashT>0&&(r.flashT-=a,r.flashT<=0&&Pe("flash")?.classList.remove("show")),r.toastT>0&&(r.toastT-=a,r.toastT<=0&&Pe("toast")?.classList.remove("show")),r.life?.update(a,r.cam),r.state!=="play")return;let s=r.input(),i=o.px,l=o.py;je.default.step(o,s,a),o.events.forEach(f=>r.sfx(f));let c=Math.hypot(Wi(o.px-i),Hi(o.py-l));r.stride=(r.stride+c/26)%1,r.moving=c>.05,s.mx>.2?r.face=1:s.mx<-.2?r.face=-1:o.activeIdx>=0&&(r.face=o.stalls[o.activeIdx].x<o.px?-1:1);let u=o.coverState==="on"?.72:o.coverState==="warn"?.52:.38;r.lamps.forEach(f=>{f&&(f.intensity=u)}),r.hud(),o.over&&r.endTimer<0&&(r.flash(o.win?"\u{1F389} \u6536\u6EFF\u5566\uFF01":o.reason==="kicks"?"\u{1F6AB} \u88AB\u8D95\u51FA\u591C\u5E02\u4E86\u2026":"\u23F0 \u591C\u5E02\u6253\u70CA\u2026"),r.endTimer=1.4),r.endTimer>=0&&(r.endTimer-=a,r.endTimer<0&&r.endGame())}};return r.reset(),e&&r.start(An),r}function Fc(t){let e=t.cfg,n=f=>({x:f.x<je.default.W/2?f.x+62:f.x-62,y:f.y}),r=t.stalls.findIndex(f=>f.rareTimer>0),a=1e9;r<0&&(t.stalls.forEach((f,m)=>{if(f.locked||f.completeness>=e.collectAt+3)return;let p=Math.hypot(f.x-t.px,f.y-t.py);f.closeAt>0&&(p-=Math.max(0,30-(f.closeAt-t.t))*22),p<a&&(a=p,r=m)}),r<0&&t.stalls.forEach((f,m)=>{if(f.locked||f.rare||f.completeness>=92)return;let p=Math.hypot(f.x-t.px,f.y-t.py)-f.patience;p<a&&(a=p,r=m)}));let o={mx:0,my:0,meow:!1};if(r<0)return o;let s=t.stalls[r];if(s.patience<22&&!(s.rareTimer>0&&s.rareTimer<.7)){let f=je.default.W/2-t.px,m=s.y-t.py,p=Math.hypot(f,m)||1;return o.mx=f/p,o.my=m/p,o}let i=n(s),l=i.x-t.px,c=i.y-t.py,u=Math.hypot(l,c);return u>6&&(o.mx=l/u,o.my=c/u),t.mode==="A"?o.meow=t.activeIdx===r&&!s.rare&&s.rareTimer<=0&&je.default.rareCount(t)<e.goalRare&&s.completeness>=15&&s.patience>35&&(je.default.coverNow(t)||t.timeLeft<6):o.meow=u>150&&t.activeIdx<0,o}function kx(t){let e=xh({layers:fa.stack.layers,stages:[...fa.stages,wx],view:[Za,Ra],size:fa.size,seed:fa.seed}),n=vx(t);dn=n,Zd=()=>n.life?.stats;let r=Cn({z:.42,emis:110,emisGI:0}),a=Cn({z:.45,emis:75,emisGI:0}),o=Cn({z:.45,emis:0,emisGI:0}),s=Cn({z:.4,emis:60,emisGI:0});return{camera:n.cam,enter(){t.renderer.setEnvironment(Vd),t.renderer.preloadPalette("plan"),t.setLayers(e),t.renderer.setAutoQuality?.(!0)},update(i){n.step(i)},time(i){n.start(An);for(let l=0,c=Math.round(i/Ja);l<c;l++){let u=Fc(n.s);je.default.step(n.s,u,Ja),n.s.events.length=0}n.hud()},render(i){let l=n.s,c=i.time;n.life.draw(i.batch,0,i.camera),l.stalls.forEach((M,b)=>{let[w,g]=Vi[b],_=parseInt(M.def.color.slice(1),16);if(i.batch.style(M.locked?o:a),i.batch.rect(w-25,g-58,50,13,M.locked?2763320:M.rareTimer>0?16770142:_),i.batch.rect(w-25,g-58,50,3,M.locked?3816010:16774102),M.closed){i.batch.style(o);for(let h=0;h<4;h++)i.batch.rect(w-30,g-24+h*16,60,7,2302767)}}),[64,163,262,361].forEach((M,b)=>{let w=Math.round(Math.sin(c*1.6+b*1.7)*2);i.batch.style(o);for(let g=66;g<=174;g+=4){let _=(g-66)/108,h=M+Math.round(Math.sin(_*Math.PI)*10)+w;i.batch.rect(g,h,4,1,1709094)}i.batch.style(r);for(let g=0;g<=8;g++){let _=70+g*12.5,h=(_-66)/108,d=M+Math.sin(h*Math.PI)*10+w,y=(g+b)%3===0?16747627:(g+b)%3===1?16765286:16757611;i.batch.rect(Math.round(_)-1,Math.round(d)+1,2,2,3811870),i.batch.ellipse(Math.round(_),Math.round(d)+6,3,4,0,l.coverState==="on"?16774102:y)}}),i.batch.style(s),Vi.forEach(([M,b],w)=>{if(!l.stalls[w].locked)for(let g=0;g<3;g++){let _=(c*.35+w*.37+g*.33)%1;i.batch.ellipse(M-12+g*12+Math.round(Math.sin(c*2+g)*2),b+10-Math.round(_*22),3,2,0,14412542)}});let u=Math.round(Wi(l.px)),f=Math.round(Hi(l.py));if(l.activeIdx>=0&&n.state==="play"){let M=l.stalls[l.activeIdx];i.batch.style(s);for(let b=0;b<12;b++){let w=Math.round((M.rareTimer>0?9:5)*Math.abs(Math.sin(c*9+b*1.3))*(.4+M.completeness/120))+1;i.batch.rect(u-22+b*4,f-34-w,2,w*2,16765286)}}if(l.dashT>0){i.batch.style(s);for(let M=0;M<4;M++)i.batch.rect(u-n.face*(24+M*10),f-16+M*8,14,2,16765286)}Ar.pose.mode=n.moving&&n.state==="play"?"walk":"stand",Ar.pose.stride=n.stride%1,Ar.pose.turn=n.face,Ar.pose.tail=Math.sin(c*3.2)*.7,Ar.pose.head=l.activeIdx>=0?.35:.1,Ar.pose.ear=l.meowCd>l.cfg.meowCd-.25?1:0,Ar.pose.breath=Math.sin(c*2.4),Ar.build(),Ar.draw(i,u,f+14,En.ACTOR,"jumi"),i.batch.style(o);let m=u+n.face*20,p=f-6;i.batch.line(u+n.face*12,f+4,m,p,2,2763320),i.batch.ellipse(m,p-3,4,5,0,4868696),l.activeIdx>=0&&n.state==="play"&&(i.batch.style(r),i.batch.rect(m-1,p-5,2,2,15087942)),n.life.draw(i.batch,1),n.life.drawFx(i.fx),n.life.lights(i)},inspect(){let i=n.s;return{state:n.state,mode:i.mode,t:+i.t.toFixed(1),timeLeft:Math.ceil(i.timeLeft),collected:je.default.collectedCount(i),rare:je.default.rareCount(i),kicks:i.kicks,score:je.default.score(i),cover:i.coverState,active:i.activeIdx,over:i.over,win:i.win,reason:i.reason,warnings:[...fa.warnings,...n.life?.warnings||[]],lamps:fa.lamps.length,regions:fa.regions.length,life:{...n.life?.stats||{}}}},boxes(){let i=n.s;return[{name:"jumi",role:"hero",x:Wi(i.px)-22,y:Hi(i.py)-22,w:44,h:38},...Vi.map(([l,c],u)=>({name:"stall"+u,x:l-35,y:c-58,w:70,h:100}))]}}}var Rc=document.getElementById("view");function Qd(){let t=Rc.getBoundingClientRect(),e=window.devicePixelRatio||1;return Math.max(.1,Math.min(t.width*e/Za,t.height*e/Ra))}var Jd=await qd({canvas:Rc,width:Za,height:Ra,seed:fa.seed,scenes:{level:kx},initial:"level",input:{preset:"platformer"},rendererOptions:{depth:fa.stack.depth,quality:"low",letterbox:[.03,.02,.08],scale:Qd()},audio:{manifest:{},storageKey:"night-market.audio"}}),Ac=globalThis.__px;Ac&&(Ac.life=()=>Zd(),Ac.lights=()=>Ec);Jd.start();Rc.focus();var p0=()=>Jd.renderer.setScale(Qd());addEventListener("resize",p0);addEventListener("orientationchange",()=>setTimeout(p0,60));window.visualViewport?.addEventListener("resize",p0);p0();var Ki=Pe("stage");function zc(t){let e=Ki.getBoundingClientRect();return{x:(t.clientX-e.left)/e.width*je.default.W,y:(t.clientY-e.top)/e.height*je.default.H}}Ki.addEventListener("pointerdown",t=>{t.target.closest("button,a,.overlay")||(dn.joy={start:zc(t),cur:zc(t)},Ki.setPointerCapture?.(t.pointerId))});Ki.addEventListener("pointermove",t=>{dn.joy&&(dn.joy.cur=zc(t))});["pointerup","pointercancel"].forEach(t=>Ki.addEventListener(t,()=>{dn.joy=null}));addEventListener("keydown",t=>{dn.keys[t.key.toLowerCase()]=!0,t.key===" "&&(dn.meowQueued=!0,t.preventDefault())});addEventListener("keyup",t=>{dn.keys[t.key.toLowerCase()]=!1});Pe("meowBtn").addEventListener("pointerdown",t=>{t.preventDefault(),dn.meowQueued=!0});Pe("muteBtn").addEventListener("click",function(){Yi=!Yi,this.textContent=Yi?"\u{1F507}":"\u{1F50A}"});Pe("startA").addEventListener("click",()=>dn.start("A"));Pe("startB").addEventListener("click",()=>dn.start("B"));Pe("againBtn").addEventListener("click",()=>dn.start(An));Pe("switchBtn").addEventListener("click",()=>dn.start(An==="A"?"B":"A"));["A","B"].forEach(t=>Pe("vote"+t).addEventListener("click",()=>{let e=Lc();e["vote"+t]=(e["vote"+t]||0)+1,Kd(e),Pe("voteTxt").textContent=m0(),dn.toast(`\u6295\u7968\u6536\u5230\uFF1A\u6A21\u5F0F${t}\uFF01`)}));Pe("shareBtn").addEventListener("click",async()=>{let t=dn.s,e=`\u591C\u5E02\u6536\u97F3\u6230\u6A21\u5F0F${An}\uFF1A\u6211\u6536\u5230 ${je.default.collectedCount(t)} \u7A2E\u53EB\u8CE3\uFF0B\u7A00\u6709 ${je.default.rareCount(t)} \u7A2E\uFF0C${je.default.score(t)} \u5206\uFF0C${t.win?"\u6536\u6EFF\u7562\u696D":"\u88AB\u591C\u5E02\u6253\u6557"}\uFF08\u88AB\u8D95 ${t.kicks} \u6B21\uFF09\u3002\u4F60\u6562\u5728\u5EE3\u64AD\u63A9\u8B77\u5916\u786C\u55B5\u55CE\uFF1F`;try{if(window.JumiShare){let n=await JumiShare.share({text:e,medium:"endcard",campaign:"night-market"});dn.toast(n==="cancelled"?"\u6C92\u5206\u4EAB\u4E5F\u6C92\u95DC\u4FC2":"\u6230\u5831\u9001\u51FA\u53BB\u4E86")}else await navigator.clipboard.writeText(e+" https://jumi-games.pages.dev/games/night-market/?utm_source=share&utm_medium=endcard&utm_campaign=night-market"),dn.toast("\u6230\u5831\u8907\u88FD\u597D\u4E86")}catch{dn.toast("\u5206\u4EAB\u5931\u6557\uFF0C\u518D\u8A66\u4E00\u6B21")}});Pe("statsTxt").textContent=m0();window.JumiBoard&&JumiBoard.init({game:"night-market",mount:"#endOv",before:"#boardMount",score:()=>je.default.score(dn.s)});window.__NM={state:()=>dn.s,start:t=>dn.start(t),autoplay(t){dn.start(t||An);let e=0;for(;!dn.s.over&&e++<1800;)je.default.step(dn.s,Fc(dn.s),1/30),dn.s.events.length=0;dn.endGame();let n=dn.s;return{mode:n.mode,win:n.win,score:je.default.score(n),kicks:n.kicks,collected:je.default.collectedCount(n),rare:je.default.rareCount(n),reason:n.reason,time:n.t,endText:Pe("endTxt")?.textContent||""}}};
