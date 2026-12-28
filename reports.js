// Local feedback only. A previous report can still be withdrawn from its original device.
'use strict';
const Studio=(()=>{
 const native=typeof Blu!=='undefined',platform=native?'ios':'web',policy='somm-1';
 const base='https://sommulator-feedback-bluviii.sableoatcake2048.chatgpt.site';
 const edition=String(phoneBank.version),build=native?Blu.build:'Web 136';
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
  return write(k,v)
 }
 function id(){return Array.from(crypto.getRandomValues(new Uint8Array(16)),v=>v.toString(16).padStart(2,'0')).join('')}
 function snapshot(o){
  return {edition,code:String(o.code??o.id??'custom').slice(0,128),prompt:String(o.q||'').slice(0,1800),answer:String(o.a??'').slice(0,900),
   options:(o.options||[]).slice(0,32).map(s=>String(s).slice(0,500)),why:String(o.why||'').slice(0,2400)}
 }
 const privacy=()=>native?'<button class="sommLink" type="button" onclick="Blu.about()">Privacy &amp; support</button>':'<a class="sommLink" href="'+base+'/privacy" target="_blank" rel="noopener noreferrer">Privacy &amp; support</a>';
 function settings(){
   return '<section id="sommSharing"><h3>Privacy</h3><p>Gameplay statistics are off. New ratings stay on this device unless you export them yourself. Use Question feedback to remove earlier reports.</p>'+privacy()+'<p>Independent study game. No alcohol is needed to play. The optional journal is for people of legal drinking age.</p></section>'
 }
 window.addEventListener('online',()=>schedule(40));
 window.addEventListener('pageshow',()=>schedule());
 window.addEventListener('storage',e=>{
   if(e.key==='sommConsentV1'||e.key==='sommOptInCountsV1')reset();
   if(e.key?.startsWith(prefix)){if(removal(e.key,read(e.key)))pending.add(e.key);else pending.delete(e.key);schedule();notify()}
 });
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)schedule()});
 schedule(1200);
 return Object.freeze({records,platform,edition,build,id,settings,start(){},record(){},enabled:false,putVote,
  syncState:v=>v?.vote?'Saved on this device':'Rating removed',snapshot,flush,get queued(){return pending.size}})
})();
