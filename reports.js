// New uploads need a session grant. Previous receipts work for removal only.
'use strict';
const Studio=(()=>{
 const native=typeof Blu!=='undefined',platform=native?'ios':'web',policy='somm-1';
 const base='https://sommulator-feedback-bluviii.sableoatcake2048.chatgpt.site';
 const edition=String(phoneBank.version),build=native?Blu.build:'Web 138';
 const prefix='sommVoteV1.',pending=new Set();
 const valid=x=>typeof x==='string'&&/^[a-f0-9]{32}$/.test(x);
 const store=()=>native?Blu.storage:localStorage;
 function read(k){try{return JSON.parse(store().getItem(k))}catch{return null}}
 function write(k,v){
  try{if(v==null)store().removeItem(k);else store().setItem(k,JSON.stringify(v));return true}catch{return false}
 }
 function records(){
  if(native)return Blu.feedbackRecords();
  const out=[];try{const db=store();for(let i=0;i<db.length;i++){
    const k=db.key(i);if(k?.startsWith(prefix))out.push([k,db.getItem(k)]);
  }}catch{}return out
 }
 function reset(){
  try{
   const db=store();
   if(db.getItem('sommConsentV1')==='somm-1')db.setItem('sommConsentV1','no');
   if(db.getItem('sommOptInCountsV1')!=null)db.removeItem('sommOptInCountsV1');
  }catch{}
 }
 function removal(k,r){
  return r&&valid(r.id)&&k===prefix+r.id&&valid(r.proof)&&r.vote===0&&r.pending===true&&Number.isSafeInteger(r.seq)&&r.seq>0;
 }
 reset();
 for(const [k]of records()){
  const old=read(k);
  if(removal(k,old))pending.add(k);
  else if(old?.pending&&old.vote!==0&&old.id&&k===prefix+old.id)write(k,{...old,pending:false});
 }
 let timer,working=false,delay=2000;
 function schedule(ms=500){
  clearTimeout(timer);
  if(pending.size&&navigator.onLine!==false)timer=setTimeout(flush,ms);
 }
 function notify(){document.dispatchEvent(new Event('sommSync'))}
 async function post(r){
  // Never serialize the old record, even for a damaged or restored save.
  const payload=JSON.stringify({kind:'rating',policy,platform,proof:r.proof,v:{id:r.id,seq:r.seq,vote:0}});
  if(native)return (await Blu.submit(payload))===true;
  const control=new AbortController(),timeout=setTimeout(()=>control.abort(),12000);
  try{
   const resp=await fetch(base+'/v1/submit',{method:'POST',body:payload,credentials:'omit',mode:'cors',redirect:'error',cache:'no-store',
    headers:{'Content-Type':'text/plain;charset=UTF-8'},referrerPolicy:'no-referrer',signal:control.signal});
   const receipt=resp.ok&&await resp.json();return receipt?.ok===true&&receipt.policy===policy
  }finally{clearTimeout(timeout)}
 }
 async function flush(){
  if(working||navigator.onLine===false||!pending.size)return;
  working=true;
  const k=pending.values().next().value,old=read(k);
  let ms=150;
  try{
   if(!removal(k,old)){pending.delete(k);return}
   if(!await post(old))throw Error('Retry withdrawal');
   const latest=read(k);
   if(removal(k,latest)&&latest.seq===old.seq&&latest.proof===old.proof){
    if(!write(k,null))throw Error('Retry local cleanup');
   }
   if(!removal(k,read(k)))pending.delete(k);
   delay=2000;
  }catch{
   pending.delete(k);pending.add(k);ms=delay;delay=Math.min(delay*2,120000)
  }finally{working=false;schedule(ms);notify()}
 }
 function putVote(v){
  if(!valid(v.id)||!Number.isSafeInteger(v.seq)||v.seq<1||![0,-1,1].includes(v.vote))return false;
  const k=prefix+v.id,old=read(k);
  if(old?.seq>=v.seq)return false;
  if(old?.proof){
   if(v.vote!==0||!valid(old.proof))return false;
   if(!write(k,{id:v.id,seq:v.seq,vote:0,updated:v.updated,proof:old.proof,pending:true}))return false;
   pending.add(k);schedule(120);return true
  }
  // Local-only removals keep just a cancellation entry for manual file imports.
  if(!write(k,v))return false;
  rating(v);return true
 }
 function id(){return Array.from(crypto.getRandomValues(new Uint8Array(16)),v=>v.toString(16).padStart(2,'0')).join('')}
 function snapshot(o){
  return {edition,code:String(o.code??o.id??'custom').slice(0,128),prompt:String(o.q||'').slice(0,1800),answer:String(o.a??'').slice(0,900),
   options:(o.options||[]).slice(0,32).map(s=>String(s).slice(0,500)),why:String(o.why||'').slice(0,2400)}
 }
 // Grants are scoped to this open game, never read from a prior save.
 const slot='sommReceiptV2.',consent={stats:false,rating:false},epochs={},requests=new Map(),status=new Map();
 const modes=['Career','Free Play','Quick practice','Academy','Atlas','Blind tasting','Blind tasting practice','Flashcards','Shift review','Journal practice','Tableside service','Private event','Wine flight'];
 const book=new Map(phoneBank.rows.map(q=>[q.code,q]));
 const acceptedReasons=['incorrect','ambiguous','unclear','explanation','choices','level','repeat','other'];
 const day=()=>Math.floor(Date.now()/86400000);
 const purpose=k=>k==='stats'?'Answer statistics':'Question ratings';
 let clocks=new WeakMap(),running=false,later,backoff=1000,notice='',saving=0;
 const receipts=new Map(),byVote=new Map();
 function loadReceipt(k){
   const key=k.slice(slot.length),prev=receipts.get(key),value=read(k);
   if(!valid(key))return;
   if(prev?.link&&byVote.get(prev.link)===key)byVote.delete(prev.link);
   receipts.delete(key);
   if(!value||!['rating','stats'].includes(value.kind)||!Number.isInteger(value.day))return;
   if(value.day+32<day()&&!value.remove){write(k,null);return}
   receipts.set(key,value);
   if(value.link&&!value.remove)byVote.set(value.link,key);
 }
 function saveReceipt(key,value){
   if(!write(slot+key,value))return false;
   loadReceipt(slot+key);return true
 }
 try{
   const keys=native?Blu.receiptKeys():Array.from({length:localStorage.length},(_,i)=>localStorage.key(i));
   for(const k of keys)if(k?.startsWith(slot))loadReceipt(k)
 }catch{}
 const countErase=()=>Array.from(receipts.values()).filter(r=>r.remove).length;
 const epoch=k=>read('sommStopV2.'+k)||'start';
 function granted(k){return consent[k]===true&&epochs[k]===epoch(k)}
 const normalizeMode=m=>modes.includes(m)?m:'Activity';
 async function transmit(message,controller){
   const payload=JSON.stringify(message);
   if(native)return await Blu.submit(payload)===true;
   const timer=setTimeout(()=>controller.abort(),12000);
   try{
    const response=await fetch(base+'/v2/submit',{method:'POST',body:payload,credentials:'omit',mode:'cors',redirect:'error',cache:'no-store',
     referrerPolicy:'no-referrer',headers:{'Content-Type':'text/plain;charset=UTF-8'},signal:controller.signal});
    if(!response.ok)return false;
    const result=await response.json();
    if(message.kind==='check'){
     if(result.ok!==true||result.policy!=='somm-2'||typeof result.sharing!=='boolean')throw Error();
     return {sharing:result.sharing}
    }
    return result.ok===true&&result.policy==='somm-2'
   }finally{clearTimeout(timer)}
 }
 async function connection(button){
   if(native)return;
   button.disabled=true;
   const feedback=button.parentElement.querySelector('[role="status"]');
   feedback.textContent='Checking…';
   try{
     const result=await transmit({kind:'check',policy:'somm-2',platform},new AbortController());
     if(!result)throw Error();
     feedback.textContent=result.sharing?'Connected. Test entries removed. Optional sharing is available.':'Connected. Test entries removed. New sharing is paused.'
   }catch{feedback.textContent='Could not verify the connection. Try again later.'}
   finally{button.disabled=false}
 }
 function refresh(){
   notify();
   const root=document.getElementById('sommSharing');
   if(!root?.querySelector)return;
   for(const kind of ['stats','rating']){
    const on=granted(kind),has=Array.from(receipts.values()).some(v=>v.kind===kind&&!v.remove);
    const start=root.querySelector('#share-'+kind),stop=root.querySelector('#clear-'+kind);
    if(!start||!stop)continue;
    start.hidden=on;stop.hidden=!has&&!on;
    start.disabled=!root.querySelector('#adult-check').checked;
    stop.textContent=on?'Stop and erase '+(kind==='stats'?'statistics':'shared ratings'):'Erase earlier '+(kind==='stats'?'statistics':'shared ratings');
    root.querySelector('#state-'+kind).textContent=on?'On':'Off'
   }
   const waiting=countErase()+pending.size;
   const hint=root.querySelector('#privacy-result');
   if(hint)hint.textContent=(waiting?waiting+' removal(s) pending. Reconnect and keep the game open. ':saving?'Sending… ':'')+notice;
   const panel=root.querySelector('#somm-keys');
   if(panel){panel.hidden=!receipts.size;if(panel.open)panel.querySelector('textarea').value=[...receipts.keys()].join('\n')}
 }
 function retry(ms=40){
   clearTimeout(later);
   if(countErase()&&navigator.onLine!==false)later=setTimeout(erasePending,ms)
 }
 async function erasePending(){
   if(running||navigator.onLine===false)return;
   const keys=Array.from(receipts).filter(([,r])=>r.remove).slice(0,32).map(([k])=>k);
   if(!keys.length)return;
   running=true;
   try{
    if(!await transmit({policy:'somm-2',kind:'erase',platform,keys},native?null:new AbortController()))throw Error();
    for(const key of keys)if(!saveReceipt(key,null))throw Error();
    backoff=1000;notice='Removal processed. Local ratings stay until you remove them.'
   }catch{notice='Removal not confirmed. Will retry.';backoff=Math.min(backoff*2,120000)}
   finally{running=false;retry(backoff);refresh()}
 }
 function retire(key){
   const prev=receipts.get(key);
   if(!prev||prev.remove)return true;
   if(!saveReceipt(key,{kind:prev.kind,day:prev.day,remove:true})){notice='Removal could not be saved. Keep your keys and use Privacy & support.';return false}
   requests.get(key)?.abort();retry();return true
 }
 function stop(kind,otherTab=false){
   consent[kind]=false;
   if(kind==='stats')clocks=new WeakMap();
   if(native)Blu.stopReports(kind);
   if(!otherTab)write('sommStopV2.'+kind,id());
   notice=purpose(kind)+' off.';
   for(const [key,r] of receipts)if(r.kind===kind&&!r.remove)retire(key);
   refresh()
 }
 function allow(kind){
   const box=document.getElementById('adult-check');
   if(!box?.checked||!['stats','rating'].includes(kind))return;
   if(edition!=='3O.5'||!globalThis.crypto?.getRandomValues||!write('sommStorageCheckV2',true)){
    notice='Sharing unavailable. Play continues on this device.';refresh();return
   }
   write('sommStorageCheckV2',null);
   if(kind==='stats')clocks=new WeakMap();
   if(native)Blu.changeSharing(kind,true).then(ok=>{if(!ok)stop(kind)}).catch(()=>stop(kind));
   epochs[kind]=epoch(kind);
   consent[kind]=true;
   notice=purpose(kind)+' on for this session.';
   refresh()
 }
 function ageChanged(input){
   if(!input.checked)for(const k of ['stats','rating'])if(granted(k))stop(k);
   refresh()
 }
 async function sendOne(kind,code,mode,fields,link){
   const entry=book.get(code);
   if(!granted(kind))return;
   let key=link&&byVote.get(link),prior=key&&receipts.get(key);
   const today=day();
   if(prior&&(prior.day+29<=today||prior.code!==(entry?.code||'ACTIVITY')||prior.mode!==normalizeMode(mode))){
     if(!retire(key))return;
     key=null;prior=null
   }
   if(!key)key=id();
   const seq=(prior?.seq||0)+1;
   const meta={day:prior?.day??today,kind,seq,...(link?{link,code:entry?.code||'ACTIVITY',mode:normalizeMode(mode)}:{})};
   if(!saveReceipt(key,meta)){
     if(link)status.set(link,'Local only');
     notice='Storage unavailable. Nothing new was sent.';refresh();return
   }
   const message={policy:'somm-2',edition,platform,key,day:today,kind,code:entry?.code||'ACTIVITY',mode:normalizeMode(mode),seq,consent:true,adult:true,...fields};
   const controller=native?null:new AbortController();
   requests.set(key,controller);saving++;
   if(link)status.set(link,'Sending…');
   let sent=false;
   try{
    if(native&&!await Blu.receiptReady())throw Error();
    if(!granted(kind)||receipts.get(key)?.remove||receipts.get(key)?.seq!==seq)return;
    sent=navigator.onLine!==false&&await transmit(message,controller)
   }catch{}
   finally{
    saving--;
    if(requests.get(key)===controller)requests.delete(key);
    const latest=receipts.get(key);
    if(latest&&!latest.remove&&latest.seq===seq){
      if(!sent){notice='Sharing not confirmed. Failed uploads are not retried.';if(!prior)retire(key)}
      else if(!granted(kind))retire(key);
      if(link)status.set(link,sent&&granted(kind)?'Shared':'Saved locally · Sharing not confirmed')
    }
    refresh()
   }
 }
 function rating(v){
   const key=byVote.get(v.id);
   if(!v.vote||!granted('rating')){
     if(key)retire(key);
     status.delete(v.id);refresh();return
   }
   if(navigator.onLine===false){if(key)retire(key);status.set(v.id,'Offline · Saved here only');refresh();return}
   const reason=v.vote===-1&&acceptedReasons.includes(v.reason)?v.reason:'';
   void sendOne('rating',v.code,v.mode,{vote:v.vote,reason},v.id).catch(()=>{})
 }
 function start(o){if(granted('stats')&&o&&typeof o==='object'&&!clocks.has(o))clocks.set(o,Date.now())}
 function record(o,mode,result,pick='',clock=o){
   if(!granted('stats')||navigator.onLine===false||!o||!['correct','incorrect','timeout','skip'].includes(result))return;
   const start=clocks.get(clock);clocks.delete(clock);
   const secs=start==null?null:Math.max(0,Math.min(120,5*Math.round((Date.now()-start)/5000)));
   const code=o.code??o.id,q=book.get(code),i=q?.options.indexOf(pick)??-1;
   void sendOne('stats',code,mode,{result,pick:result==='incorrect'&&i>=0&&pick!==q.a?i:null,seconds:secs}).catch(()=>{})
 }
 function syncState(v){
   if(!v.vote)return 'Rating removed';
   if(byVote.has(v.id))return status.get(v.id)||'Saved here · Removal available';
   return status.get(v.id)?.includes('not confirmed')?status.get(v.id):'Saved on this device'
 }
 // Acknowledging this screen is local. It cannot authorize either kind of sharing.
 const seenKey='sommSharingWelcomeV2';
 let welcome=null;
 function seenWelcome(){
   if(read(seenKey)===true)return true;
   try{return !native&&sessionStorage.getItem(seenKey)==='seen'}catch{return false}
 }
 function closeWelcome(remember){
   if(!welcome)return;
   if(remember&&!write(seenKey,true)&&!native){
     try{sessionStorage.setItem(seenKey,'seen')}catch{}
   }
   const overlay=welcome;welcome=null;overlay.remove();
   const lobby=document.getElementById('lobby');
   if(lobby&&!document.getElementById('studio')){
     lobby.inert=false;
     lobby.querySelector('#choices button')?.focus({preventScroll:true})
   }
 }
 function welcomeScreen(){
   if(welcome||seenWelcome()||!document.documentElement||document.documentElement.hasAttribute('data-opening'))return;
   const overlay=document.createElement('section');
   overlay.id='sommSetup';overlay.inert=true;
   overlay.setAttribute('role','dialog');overlay.setAttribute('aria-modal','true');
   overlay.setAttribute('aria-labelledby','shareTitle');overlay.setAttribute('aria-describedby','welcomePurpose');
   const row=(k,title,details)=>'<button type="button" class="startChoice" id="choose-'+k+'" role="switch" aria-checked="false" aria-labelledby="label-'+k+'" aria-describedby="desc-'+k+'" disabled>'+
    '<span><strong id="label-'+k+'">'+title+'</strong><small id="desc-'+k+'">'+details+'</small></span><i aria-hidden="true"></i></button>';
   overlay.innerHTML='<div class="setupInner">'+
     '<div class="wineDivider" aria-hidden="true"><svg viewBox="0 0 15 22" shape-rendering="crispEdges"><path fill="#fada9b" d="M1 0h13v9h-2v2h-3v7h4v-1h2v5H0v-5h2v1h4v-7H3V9H1z"/><path fill="#3c2332" d="M3 2h9v6H3z"/><path fill="#d2475b" d="M3 5h9v4H3z"/><path fill="#ffad86" d="M4 5h1v3H4z"/></svg></div>'+
     '<h1 tabindex="-1" id="shareTitle">Privacy &amp; sharing</h1>'+
     '<p id="welcomePurpose">Help BluVIII Studios improve questions, or play privately. Both choices are optional and last only for this session.</p>'+
     '<label class="adultRow"><input type="checkbox" id="adult-check" autocomplete="off"><span>I’m 18 or older and can consent where I live.</span></label>'+
     '<div class="startList">'+
     row('stats','Answer statistics','Results, wrong choices and time rounded to five seconds.')+
     row('rating','Question ratings','Future thumbs up or down and any reason you select.')+'</div>'+
     '<p class="welcomeTerms">Shared entries expire after 30 days. Stop sharing and erase them in Settings.</p>'+
     '<div class="startActions"><button id="stayPrivate" type="button">Play privately</button><button id="startSharing" type="button" disabled>Share selected</button></div>'+
     '<div class="startSupport">'+privacy()+'</div></div>';
   const find=id=>overlay.querySelector('#'+id),age=find('adult-check'),confirm=find('startSharing');
   const kinds=['stats','rating'],selected=k=>find('choose-'+k).getAttribute('aria-checked')==='true';
   const validate=()=>{
     for(const k of kinds){
       const button=find('choose-'+k);
       button.disabled=!age.checked;
       if(!age.checked)button.setAttribute('aria-checked','false')
     }
     confirm.disabled=!age.checked||!kinds.some(selected)
   };
   age.checked=false;validate();
   age.addEventListener('change',validate);
   for(const k of kinds)find('choose-'+k).addEventListener('click',()=>{
     if(!age.checked)return;
     find('choose-'+k).setAttribute('aria-checked',String(!selected(k)));
     validate()
   });
   find('stayPrivate').addEventListener('click',()=>closeWelcome(true));
   confirm.addEventListener('click',()=>{
     if(!age.checked||!kinds.some(selected)||welcome!==overlay)return;
     for(const k of kinds)if(selected(k))allow(k);
     closeWelcome(true)
   });
   overlay.addEventListener('keydown',e=>{
     e.stopPropagation();
     if(e.key==='Escape'){e.preventDefault();closeWelcome(true)}
   });
   welcome=overlay;
   document.body.append(overlay)
 }
 function afterStudio(){
   document.body.classList.remove('studioActive');
   const lobby=document.getElementById('lobby');
   if(!document.documentElement?.hasAttribute('data-opening')){
     if(!welcome&&document.documentElement)welcomeScreen();
     if(welcome&&seenWelcome())closeWelcome(false)
   }
   lobby.inert=!!welcome;
   if(welcome){
     welcome.inert=false;
     welcome.querySelector('#shareTitle').focus({preventScroll:true})
   }
 }
 if(!native)window.addEventListener('storage',e=>{
   if(e.key===seenKey&&e.newValue==='true')closeWelcome(false)
 });
 const privacy=()=>native?'<button class="sommLink" type="button" onclick="Blu.about()">Privacy &amp; support</button>':'<a class="sommLink" href="'+base+'/privacy" target="_blank" rel="noopener noreferrer">Privacy &amp; support</a>';
 function settings(){
   const on=granted('stats')||granted('rating');
   const part=(k,desc)=>{
     const active=granted(k),has=Array.from(receipts.values()).some(v=>v.kind===k&&!v.remove);
     return '<section class="privacyChoice"><h4>'+purpose(k)+' <b id="state-'+k+'">'+(active?'On':'Off')+'</b></h4><p>'+desc+'</p>'+
      '<button type="button" id="share-'+k+'" onclick="Studio.allow(\''+k+'\')" '+(active?'hidden':'')+(on?'':' disabled')+'>Share '+(k==='stats'?'statistics':'ratings')+'</button>'+
      '<button type="button" id="clear-'+k+'" onclick="Studio.stop(\''+k+'\')" '+(active||has?'':'hidden')+'>'+(active?'Stop and erase ':'Erase earlier ')+(k==='stats'?'statistics':'shared ratings')+'</button></section>'
   };
   return '<section id="sommSharing"><h3>Privacy &amp; sharing</h3>'+
    '<p>Both choices are optional and last only for this session. You can play without sharing. BluVIII Studios uses new submissions to improve questions. They expire after 30 days. Stop and erase requests deletion of what you shared from this device. Closing the game ends sharing but keeps past submissions until expiry.</p>'+
    privacy()+'<p class="supportAddress">bluviiistudios@gmail.com</p>'+
    '<p>Each entry includes a question code or activity, mode, platform, day and a separate removal key. No names, notes or journal entries.</p>'+
    '<label class="ageCheck"><input type="checkbox" id="adult-check" onchange="Studio.ageChanged(this)" '+(on?'checked':'')+'>I’m 18 or older and can consent where I live.</label>'+
    part('stats','Send results, wrong choice number when available and time rounded to five seconds to balance difficulty.')+
    part('rating','Send future thumb taps and preset reasons immediately. Tap again to undo. Older ratings stay local.')+
    '<p role="status" id="privacy-result">'+(countErase()+pending.size?'Removal pending. Reconnect before clearing storage. ': '')+notice+'</p>'+
    '<details id="somm-keys" ontoggle="Studio.refresh()" '+(receipts.size?'':'hidden')+'><summary>Save private removal keys</summary><p>Copy and store securely before switching devices. Paste into Privacy &amp; support to remove shared entries. Never email these keys.</p><textarea readonly spellcheck="false" aria-label="Private removal keys" class="qf-note" onclick="this.select()"></textarea></details>'+
    (native?'':'<div><button type="button" class="sommLink" onclick="Studio.connection(this)">Test sharing connection</button><p role="status">Uses temporary examples. Sends no play data.</p></div>')+
    '<p>Use Question feedback to remove earlier reports. The journal is only for people of legal drinking age.</p></section>'
 }
 window.addEventListener('online',()=>{retry();schedule(40)});
 window.addEventListener('pageshow',()=>{retry();schedule();refresh()});
 window.addEventListener('pagehide',()=>{
   consent.stats=false;consent.rating=false;clocks=new WeakMap();notice='';
   const box=document.getElementById('adult-check');if(box)box.checked=false;
   if(native){Blu.stopReports('stats');Blu.stopReports('rating')}
 });
 window.addEventListener('storage',e=>{
   if(e.key==='sommConsentV1'||e.key==='sommOptInCountsV1')reset();
   if(e.key?.startsWith(prefix)){if(removal(e.key,read(e.key)))pending.add(e.key);else pending.delete(e.key);schedule();notify()}
   if(e.key?.startsWith(slot)){loadReceipt(e.key);retry();refresh()}
   for(const k of ['rating','stats'])if(!e.key||e.key==='sommStopV2.'+k)stop(k,true)
 });
 document.addEventListener('visibilitychange',()=>{if(!document.hidden){schedule();retry();refresh()}});
 schedule(1200);retry();
 return Object.freeze({records,platform,edition,build,id,settings,welcomeScreen,afterStudio,start,record,connection,allow,ageChanged,stop,refresh,
   get enabled(){return granted('stats')},get sharingRatings(){return granted('rating')},
   syncState,putVote,snapshot,async flush(){await flush();await erasePending()},get queued(){return pending.size+countErase()}})
})();
