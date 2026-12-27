// Shared between the browser game and the native bridge. No identity or analytics SDK.
'use strict';
const Studio = (()=>{
 const native=typeof Blu!=='undefined';
 const platform=native?'ios':'web',policy='somm-1';
 const base='https://sommulator-feedback-bluviii.sableoatcake2048.chatgpt.site';
 const edition=String(phoneBank.version);
 const build=native?Blu.build:'Web 135';
 const key='sommConsentV1', queueKey='sommOptInCountsV1',prefix='sommVoteV1.';
 function get(k){try{return (native?Blu.storage:localStorage).getItem(k)}catch{return null}}
 function set(k,v){try{const store=native?Blu.storage:localStorage;
   if(v==null)store.removeItem(k);else store.setItem(k,v);return true
 }catch{return false}}
 function load(k,fallback){try{return JSON.parse(get(k))??fallback}catch{return fallback}}
 function id(){return Array.from(crypto.getRandomValues(new Uint8Array(16)),v=>v.toString(16).padStart(2,'0')).join('')}
 function records(){
   if(native)return Blu.feedbackRecords();
   const out=[];try{for(let i=0;i<localStorage.length;i++){
     const k=localStorage.key(i);if(k?.startsWith(prefix))out.push([k,get(k)]);
   }}catch{}return out
 }
 const nowDay=()=>Math.floor(Date.now()/86400000);
 let consent=get(key),enabled=consent===policy;
 let batches=enabled?load(queueKey,[]):[];
 if(!Array.isArray(batches))batches=[];
 if(!enabled&&get(queueKey))set(queueKey,null);
 const pending=new Set(),starts=new WeakMap();
 for(const [k,raw] of records())try{const v=JSON.parse(raw);if(v.pending&&v.proof)pending.add(k)}catch{}
 let timer,working=false,backoff=3000,aborter=null;
 function schedule(delay=400){
   clearTimeout(timer);if(pending.size||(enabled&&batches.length))timer=setTimeout(flush,delay)
 }
 async function post(msg){
   if(native)return Blu.submit(JSON.stringify(msg));
   const control=new AbortController();
   if(msg.kind==='stats')aborter=control;
   const timeout=setTimeout(()=>control.abort(),12000);
   try{
     const r=await fetch(base+'/v1/submit',{method:'POST',body:JSON.stringify(msg),credentials:'omit',mode:'cors',redirect:'error',cache:'no-store',
       headers:{'Content-Type':'text/plain;charset=UTF-8'},referrerPolicy:'no-referrer',signal:control.signal});
     return r.ok&&(await r.json()).ok===true
   }finally{clearTimeout(timeout);if(aborter===control)aborter=null}
 }
 function notify(){document.dispatchEvent(new Event('sommSync'))}
 function persist(){set(queueKey,enabled&&batches.length?JSON.stringify(batches):null)}
 async function flush(){
   if(working||navigator.onLine===false)return;
   working=true;
   let delay=180;
   try{
     const k=pending.values().next().value;
     if(k){
       const raw=load(k,null);
       if(!raw?.pending||!raw.proof){pending.delete(k);return}
       const {proof,pending:unused,...v}=raw;
       if(!(await post({kind:'rating',v,proof,platform,policy})))throw Error();
       const latest=load(k,null);
       if(latest?.seq===v.seq&&latest.proof===proof){latest.pending=false;if(set(k,JSON.stringify(latest)))pending.delete(k)}
     }else if(enabled&&batches.length){
       const batch=batches[0];
       if(!batch?.rows?.length||batch.rows[0].day<=nowDay()-30){batches.shift();persist();return}
       if(get(key)!==policy){disable();return}
       if(!(await post({kind:'stats',platform,policy,consent:true,id:batch.id,rows:batch.rows})))throw Error();
       if(batches[0]===batch){batches.shift();persist()}
     }
     backoff=3000;
   }catch{
     if(!enabled&&!pending.size)return;
     delay=backoff;backoff=Math.min(backoff*2,120000);
     if(pending.size>1){const k=pending.values().next().value;pending.delete(k);pending.add(k)}
   }finally{working=false;schedule(delay);notify()}
 }
 function putVote(v){
   const k=prefix+v.id,old=load(k,null);
   const proof=old?.proof||id();
   // Local votes from earlier builds do not enter the inbox on launch or when removed.
   const share=v.vote!==0||!!old?.proof;
   if(!set(k,JSON.stringify({...v,...(share?{proof,pending:true}:{})})))return false;
   if(share){pending.add(k);schedule(120)}
   return true
 }
 const syncState=v=>!v?'':pending.has(prefix+v.id)?'Queued for sync':load(prefix+v.id,null)?.proof?(v.vote?'Shared with the studio':'Rating withdrawn'):(v.vote?'This device only':'Rating removed');
 function snapshot(o){
   return {edition,code:String(o.code??o.id??'custom').slice(0,128),prompt:String(o.q||'').slice(0,1800),
      answer:String(o.a??'').slice(0,900),options:(o.options||[]).slice(0,32).map(s=>String(s).slice(0,500)),why:String(o.why||'').slice(0,2400)}
 }
 function start(item){if(enabled&&item&&typeof item==='object'&&!starts.has(item))starts.set(item,Date.now())}
 function record(item,mode,result,pick='',clock=item){
   if(!enabled||!item||get(key)!==policy)return;
   try{
     const q=snapshot(item);if(!q.prompt)return;
     const begin=starts.get(clock);starts.delete(clock);
     const elapsed=begin?Math.round((Date.now()-begin)/1000):null, timed=elapsed!==null&&elapsed>=0&&elapsed<=600;
     const row={...q,mode,result,pick:result==='incorrect'&&q.options.includes(pick)?pick:'',day:nowDay(),n:1,timed:timed?1:0,seconds:timed?elapsed:0};
     // A queued payload never changes after getting its random retry nonce.
     batches.push({id:id(),rows:[row]});batches=batches.slice(-160);
     persist();schedule(900)
   }catch{} // Reporting must never block an answer or the next guest.
 }
 function disable(){
   enabled=false;batches=[];persist();aborter?.abort();if(native)Blu.stopReports()
 }
 function choose(yes){
   consent=yes?policy:'no';
   if(!yes)disable();
   if(!set(key,consent)){set(key,null);consent='no';disable()}
   enabled=consent===policy;
   if(!enabled)persist();
   document.getElementById('sommSetup')?.remove();
   const lobby=document.getElementById('lobby');if(lobby&&!document.getElementById('studio'))lobby.inert=false;
   const panel=document.getElementById('sommSharing');if(panel)panel.outerHTML=settings();
   notify();
 }
 const info='Share answer choices, results, response times and timeouts by question, mode and platform with BluVIII Studios to improve the game. No name, profile or journal is sent. Statistics cover 30 days. Sharing is optional for adults 18+ and can be turned off in Settings.';
 const choices=()=>'<div class="shareChoices"><button type="button" onclick="Studio.choose(true)">Allow sharing</button><button type="button" onclick="Studio.choose(false)">No thanks</button></div>';
 const privacy=()=>native?'<button class="sommLink" type="button" onclick="Blu.about()">Privacy details</button>':'<a class="sommLink" href="'+base+'/privacy" target="_blank" rel="noopener noreferrer">Privacy details</a>';
 function settings(){
   return '<section id="sommSharing"><h3>Gameplay statistics</h3><p>'+info+'</p><button type="button" role="switch" class="sommSwitch" aria-checked="'+enabled+'" onclick="Studio.choose(!Studio.enabled)">Share statistics <b>'+(enabled?'On':'Off')+'</b></button><p>Turning this off discards unsent statistics. You can still send feedback separately.</p>'+privacy()+'</section>'
 }
 function setup(){
   if(document.documentElement.hasAttribute("data-opening"))return;
   if(consent!==policy&&consent!=='no'){
     const wrap=document.createElement('section');wrap.id='sommSetup';wrap.setAttribute('aria-labelledby','shareTitle');
     wrap.innerHTML='<div class="setupInner"><img alt="" src="BlueFox.png"><div class="setupLabel">BLUVIII STUDIOS</div><h1 id="shareTitle">Help improve Sommulator</h1><p>'+info+'</p><p>Either choice gives you the same game. Question feedback is separate.</p>'+choices()+(native?'<small>Read the privacy details in Settings.</small>':privacy())+'</div>';
     wrap.addEventListener('keydown',e=>e.stopPropagation());
     document.body.append(wrap);document.getElementById('lobby').inert=true;
   }
   schedule(1700)
 }
 document.addEventListener('DOMContentLoaded',setup,{once:true});
 window.addEventListener('online',()=>schedule(50));
 window.addEventListener('pageshow',()=>schedule(500));
 window.addEventListener('storage',e=>{
   if(e.key===key||e.key===null){consent=get(key);enabled=consent===policy;if(!enabled)disable();
     const holder=document.getElementById('sommSharing');if(holder)holder.outerHTML=settings();
   }
 });
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)schedule(300)});
 return Object.freeze({records,platform,edition,build,id,settings,choose,start,record,putVote,syncState,snapshot,flush,
   get enabled(){return enabled},get queued(){return pending.size}})
})();
