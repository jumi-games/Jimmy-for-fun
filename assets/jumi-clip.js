/* JumiClip — 反應時刻一鍵錄影 + emoji 分享卡(不爆雷)
   錄影只存玩家裝置,不上傳。9 秒一段輪替,mark() 標記的段落留作精華。
   用法:JumiClip.start(canvas,{title,link}) / JumiClip.mark('😻',2) /
        JumiClip.finish(mountEl,{score,emojiRows,filename}) */
(function(){
'use strict';
var SEG=9000;
var S=null;
function mime(){
 if(typeof MediaRecorder==='undefined')return null;
 var list=['video/webm;codecs=vp9','video/webm;codecs=vp8','video/webm','video/mp4'];
 for(var i=0;i<list.length;i++){try{if(MediaRecorder.isTypeSupported(list[i]))return list[i];}catch(e){}}
 return null;
}
function badge(on){
 var b=document.getElementById('jumi-clip-badge');
 if(on&&!b){
  b=document.createElement('div');b.id='jumi-clip-badge';
  b.textContent='● 反應時刻錄影中（只存你裝置）';
  b.style.cssText='position:fixed;top:54px;left:10px;max-width:72vw;z-index:9999;background:rgba(20,10,5,.78);color:#ffd9ae;font:700 12px system-ui;padding:5px 10px;border-radius:99px;pointer-events:none';
  document.body.appendChild(b);
 }
 if(!on&&b)b.remove();
}
function newSegment(){
 if(!S||!S.recording)return;
 var chunks=[];
 var rec;
 try{rec=new MediaRecorder(S.stream,{mimeType:S.mime,videoBitsPerSecond:2500000});}
 catch(e){S.supported=false;return;}
 S.rec=rec;S.chunks=chunks;S.segStart=Date.now();S.segKeep=false;S.segPrio=0;S.segLabel='';
 rec.ondataavailable=function(e){if(e.data&&e.data.size)chunks.push(e.data);};
 rec.onstop=function(){
  var blob=chunks.length?new Blob(chunks,{type:S.mime.split(';')[0]}):null;
  if(blob&&blob.size>1000){
   S.lastBlob=blob;
   if(S.segKeep&&S.segPrio>=S.hlPrio){S.highlight=blob;S.hlPrio=S.segPrio;S.hlLabel=S.segLabel;}
  }
  if(S.recording)newSegment();
  else if(S.onStopped){var f=S.onStopped;S.onStopped=null;f();}
 };
 try{rec.start(500);}catch(e){S.supported=false;return;}
 clearTimeout(S.segTimer);
 S.segTimer=setTimeout(function(){if(S&&S.recording&&rec.state==='recording')rec.stop();},SEG);
}
function start(canvas,opts){
 opts=opts||{};
 stop(true);
 S={canvas:canvas,title:opts.title||'焗米',link:opts.link||location.href,
    events:[],highlight:null,hlPrio:-1,hlLabel:'',lastBlob:null,
    recording:false,supported:false,mime:mime(),stream:null,rec:null};
 if(!S.mime||!canvas.captureStream)return S;
 try{S.stream=canvas.captureStream(30);}catch(e){return S;}
 S.supported=true;S.recording=true;badge(true);newSegment();
 return S;
}
function mark(emoji,prio,label){
 if(!S)return;
 S.events.push(emoji);
 prio=prio||1;
 if(!S.recording)return;
 /* 反應剛跨段:精華在上一段 */
 if(Date.now()-S.segStart<2500&&S.lastBlob&&prio>=S.hlPrio){
  S.highlight=S.lastBlob;S.hlPrio=prio;S.hlLabel=label||emoji;
 }
 if(prio>=S.segPrio){S.segKeep=true;S.segPrio=prio;S.segLabel=label||emoji;}
}
function stop(silent){
 if(S){S.recording=false;clearTimeout(S.segTimer);
  if(S.rec&&S.rec.state==='recording'){try{S.rec.stop();}catch(e){}}
  if(S.stream)S.stream.getTracks().forEach(function(t){t.stop();});
 }
 badge(false);
 if(!silent)S=null;
}
function rows(opts){
 if(opts&&opts.emojiRows)return opts.emojiRows;
 var ev=(S?S.events:[]).slice(-25),out=[];
 for(var i=0;i<ev.length;i+=5)out.push(ev.slice(i,i+5).join(''));
 return out.length?out:['🐱'];
}
function clipSlug(){var m=location.pathname.match(/\/games\/([a-z0-9-]+)\//);return m?m[1]:undefined;}
function trackClipShare(){try{if(window.JumiPlay&&JumiPlay.shareClicked)JumiPlay.shareClicked('clip',clipSlug());}catch(e){}}
function shareLink(){
 var link=S?S.link:location.href;
 try{var u=new URL(link,location.href);
  if(!u.searchParams.get('utm_source')){u.searchParams.set('utm_source','share');
   u.searchParams.set('utm_medium','clip');u.searchParams.set('utm_campaign',clipSlug()||'jumi-clip');}
  return u.toString();}catch(e){return link;}
}
function shareText(opts){
 var r=rows(opts);
 return '喵！！'+(S?S.title:'焗米')+'\n'+r.join('\n')
  +(opts&&opts.score!=null?'\n'+opts.score+'分':'')
  +'\n你能贏我嗎？'+shareLink();
}
function cardPNG(opts){
 var c=document.createElement('canvas');c.width=1080;c.height=1350;
 var x=c.getContext('2d');
 var g=x.createLinearGradient(0,0,0,1350);g.addColorStop(0,'#ffb37a');g.addColorStop(1,'#fff3df');
 x.fillStyle=g;x.fillRect(0,0,1080,1350);
 x.textAlign='center';x.fillStyle='#3a2a1a';
 x.font='900 84px system-ui';x.fillText('🐱 '+(S?S.title:'焗米'),540,170);
 x.font='800 40px system-ui';x.fillText('反應時刻。不爆雷。喵。',540,240);
 var r=rows(opts);
 x.font='110px system-ui';
 r.forEach(function(row,i){x.fillText(row,540,430+i*165);});
 if(opts&&opts.score!=null){x.fillStyle='#c25e00';x.font='900 120px system-ui';
  x.fillText(opts.score+' 分',540,430+r.length*165+90);}
 x.fillStyle='#3a2a1a';x.font='800 38px system-ui';
 x.fillText((S?S.link:location.href).replace('https://',''),540,1280);
 return new Promise(function(res){c.toBlob(res,'image/png');});
}
function download(blob,name){
 var a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;
 document.body.appendChild(a);a.click();a.remove();
 setTimeout(function(){URL.revokeObjectURL(a.href);},4000);
}
function finish(mount,opts){
 opts=opts||{};
 var el=typeof mount==='string'?document.querySelector(mount):mount;
 if(!el)return;
 var render=function(){
  badge(false);
  var blob=S&&(S.highlight||S.lastBlob);
  var ext=S&&S.mime&&S.mime.indexOf('mp4')>=0?'mp4':'webm';
  var base=opts.filename||'jumi-clip';
  el.replaceChildren();
  var box=document.createElement('div');
  box.style.cssText='margin:12px auto;max-width:440px;background:rgba(255,253,247,.95);border:3px dashed #f39c3c;border-radius:16px;padding:12px;color:#3a2a1a';
  var h=document.createElement('div');
  h.style.cssText='font-weight:900;font-size:17px;margin-bottom:6px';
  h.textContent='🎬 反應時刻'+(S&&S.hlLabel?'：'+S.hlLabel:'');
  box.appendChild(h);
  var grid=document.createElement('div');
  grid.style.cssText='font-size:26px;line-height:1.5;letter-spacing:2px';
  grid.textContent=rows(opts).join('\n');grid.style.whiteSpace='pre-line';
  box.appendChild(grid);
  var btns=document.createElement('div');
  btns.style.cssText='display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin-top:10px';
  function btn(label,fn){
   var b=document.createElement('button');b.textContent=label;
   b.style.cssText='font:900 15px system-ui;background:#f39c3c;color:#3a2a1a;border:0;border-radius:99px;padding:10px 16px;cursor:pointer;min-height:44px';
   b.onclick=fn;btns.appendChild(b);return b;
  }
  if(blob){
   btn('⬇️ 下載精華影片',function(){download(blob,base+'.'+ext);});
   if(navigator.canShare){
    var file=new File([blob],base+'.'+ext,{type:blob.type});
    if(navigator.canShare({files:[file]}))
     btn('📤 分享影片',function(){navigator.share({files:[file],text:shareText(opts)}).then(trackClipShare).catch(function(){});}); /* 成功才送 share_clicked，AbortError 取消不送 */
   }
  }
  btn('😻 複製 emoji 戰帖',function(){
   var t=shareText(opts);
   if(navigator.clipboard)navigator.clipboard.writeText(t).then(function(){trackClipShare();h.textContent='😻 複製好了。去曬。喵！';}).catch(function(){});
  });
  btn('🖼️ 下載分享卡',function(){cardPNG(opts).then(function(b){if(b)download(b,base+'-card.png');});});
  box.appendChild(btns);
  var note=document.createElement('div');
  note.style.cssText='font-size:12px;opacity:.75;margin-top:8px';
  note.textContent=blob?'影片只存在你裝置，沒上傳。emoji 不爆雷，朋友自己來打。'
                        :'這台瀏覽器不支援錄影，先用 emoji 戰帖曬。喵。';
  box.appendChild(note);
  el.appendChild(box);
 };
 if(S&&S.recording){
  S.recording=false;clearTimeout(S.segTimer);
  if(S.rec&&S.rec.state==='recording'){S.onStopped=render;try{S.rec.stop();}catch(e){render();}}
  else render();
 }else render();
}
window.JumiClip={start:start,mark:mark,finish:finish,stop:stop,
 state:function(){return S?{supported:S.supported,events:S.events.slice(),
  recording:S.recording,hasHighlight:!!S.highlight,hasLast:!!S.lastBlob,hlLabel:S.hlLabel}:null;}};
})();
