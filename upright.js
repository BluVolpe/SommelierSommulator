// A phone always uses the tall floor, including a cold launch on its side.
// Some browsers only honor an orientation lock in installed or fullscreen mode.
const phoneView=(()=>{
 const nav=typeof window==='undefined'?null:window.navigator;
 const device=nav&&window.screen,axis=device?.orientation;
 const shortSide=Math.min(device?.width,device?.height);
 const phone=!!nav&&(!!nav.userAgentData?.mobile||/iPhone|iPod|Android.+Mobile|Windows Phone/i.test(nav.userAgent)||
  (shortSide>0&&shortSide<=600&&(nav.maxTouchPoints>0||matchMedia('(pointer: coarse)').matches)));
 if(!phone)return {phone:false,blocked:false};
 const shield=document.getElementById('upright'),wide=matchMedia('(orientation: landscape)');
 let blocked=false,requesting=false;
 async function lock(){
  if(!axis?.lock||requesting||document.hidden)return;
  requesting=true;
  try{await axis.lock('portrait')}catch{/* The portrait screen remains available without the native lock. */}
  finally{requesting=false}
 }
 // A new game dialog may finish opening while the browser rotates.
 // Place the shield above it without touching the dialog's contents.
 function cover(){
  if(!blocked)return;
  if(shield.open)shield.close();
  shield.showModal()
 }
 function fit(){
  // A search field can temporarily make an upright viewport wider than tall.
  const editing=document.activeElement?.matches('input,textarea,[contenteditable="true"]');
  const keyboard=editing&&window.innerWidth<=shortSide+2&&!axis?.type?.startsWith('landscape')&&Math.abs(window.orientation||0)!==90;
  const next=wide.matches&&!keyboard;
  if(next===blocked)return;
  blocked=next;
  if(next)cover();
  else shield.close();
  if(typeof wakeGame==='function')wakeGame()
 }
 function resumeView(){fit();lock()}
 shield.addEventListener('cancel',e=>e.preventDefault());
 window.addEventListener('resize',fit);
 window.addEventListener('orientationchange',fit);
 wide.addEventListener?.('change',fit);
 axis?.addEventListener?.('change',fit);
 window.addEventListener('pageshow',resumeView);
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)resumeView()});
 document.addEventListener('fullscreenchange',resumeView);
 document.addEventListener('pointerup',lock,{once:true,passive:true});
 document.addEventListener('keydown',e=>{
  if(blocked){e.preventDefault();e.stopImmediatePropagation()}
 },true);
 fit();
 return {phone:true,cover,get blocked(){return blocked}}
})();
