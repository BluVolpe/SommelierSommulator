// A new document already starts on the title. A restored document can still
// have a guest, a modal or a map on screen. Never auto-enter a saved shift.
(()=>{
 const build=document.documentElement.dataset.sommBuild;
 // Always display the installed version. Only the status comes from the network.
 const status=$('releaseStatus');
 const idleLimit=5*60*1000;
 const marker='sommUpdate';
 const url=new URL(location.href);
 let attempted=url.searchParams.has(marker);
 if(attempted){
  url.searchParams.delete(marker);
  try{history.replaceState(history.state,'',url.href)}catch{}
 }
 let hiddenAt=null,waitingForShow=false,needsMenu=false;
 let request=null,nextBuild=null,offline=false;

 function mainMenu(){
  atlasMap.release(true);tasting.release();flashcards.release();personalCellar.release();
  fitting=null;cabinet=null;profileView=profileScroll=profileReturn=null;profileTab=-1;
  if(inLobby){closeFront();renderTitle()}else home();
  box.replaceChildren();
  $('lobby').scrollTop=0;
  window.scrollTo(0,0)
 }
 function applyUpdate(){
  // A slow response must never pull someone out of a shift or a quiz.
  if(!nextBuild||attempted||document.hidden||!inLobby||box.open)return;
  // Respect the existing in-memory fallback when a player can't save.
  if(heldFree||storageWarning||settingsStore.temporary||academy.temporary||flashcards.temporary||tasting.temporary||realTasting.temporary)return;
  const target=new URL(location.href);
  target.searchParams.set(marker,nextBuild);
  attempted=true;
  location.replace(target.href)
 }
 async function check(){
  if(request||document.hidden)return;
  status.textContent='';
  const controller=request=new AbortController();
  const timer=setTimeout(()=>controller.abort(),5000);
  try{
   const response=await fetch('release.json?check='+Date.now(),{cache:'no-store',signal:controller.signal});
   if(!response.ok)throw Error('No build information');
   const latest=(await response.json()).build;
   if(!/^[a-f0-9]{16}$/.test(latest))throw Error('Invalid build information');
   if(request!==controller||controller.signal.aborted)return;
   offline=false;
   if(latest===build)attempted=false;
   nextBuild=latest===build?null:latest;
   status.textContent=nextBuild?' · Update available':' · Up to date';
   applyUpdate()
  }catch{
   // The current game remains playable if the connection goes away.
   if(request===controller){offline=true;status.textContent=' · Unable to check'}
  }finally{
   clearTimeout(timer);
   if(request===controller)request=null
  }
 }
 function suspend(){
  hiddenAt??=Date.now();
  request?.abort();request=null;nextBuild=null
 }
 function foreground(){
  if(document.hidden||waitingForShow)return;
  const reopen=needsMenu||(hiddenAt!==null&&Date.now()-hiddenAt>=idleLimit);
  hiddenAt=null;needsMenu=false;
  // A correction to an existing bottle is private until Save changes.
  // Keep the editor open on an app switch, including a history restoration.
  if(reopen&&!realTasting.editing){
   attempted=false;
   mainMenu()
  }
  if(reopen||(inLobby&&!box.open))check()
 }
 // Some phones suspend the web view instead of unloading it. Leave brief
 // app switches alone. A history restoration is a reopen at any duration.
 window.addEventListener('pagehide',()=>{waitingForShow=true;suspend()});
 window.addEventListener('pageshow',event=>{
  if(!event.persisted&&!waitingForShow)return;
  waitingForShow=false;needsMenu=true;foreground()
 });
 document.addEventListener('visibilitychange',()=>document.hidden?suspend():foreground());
 window.addEventListener('online',()=>{if(offline)check()});
 box.addEventListener('close',applyUpdate);
 check()
})();

;(()=>{
 const intro=document.getElementById('studio');
 if(!intro)return;
 const img=intro.querySelector('img');
 const lobby=document.getElementById('lobby');
 lobby.inert=true;
 const end=()=>{intro.remove();document.body.classList.remove('studioActive');lobby.inert=!!document.getElementById('sommSetup')};
 let shown=false;
 const reveal=()=>{
  if(shown)return;shown=true;
  intro.classList.add('ready');
  setTimeout(()=>{intro.classList.add('out');setTimeout(end,matchMedia('(prefers-reduced-motion: reduce)').matches?20:390)},2000);
 };
 if(img.decode){img.decode().then(reveal,reveal);setTimeout(reveal,2000)}else if(img.complete)reveal();else{img.addEventListener('load',reveal,{once:true});img.addEventListener('error',reveal,{once:true});setTimeout(reveal,1500)}
})();
