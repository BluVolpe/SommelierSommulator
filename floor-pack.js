/* game.js */
const $=s=>document.getElementById(s),box=$('box'),pick=a=>a[Math.floor(Math.random()*a.length)],mix=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a},all=wines.map((_,i)=>i),levels=['The Corner Bistro','Auberge du Lac','Maison Lumière','Le Ciel'],goals=[30,75,130],minimumSat=60,presets=[];
presets[0]=[9,5,15,11,38,28,32,24];
presets[1]=[...presets[0],1,13,7,8,20,22,41,25];
presets[2]=[...presets[1],0,2,3,12,14,35,33,49,29,42,26,39,18,21,48,45];
presets[3]=all;
function available(r,ids){return (!r.contrasts||ids.filter(i=>r.contrasts.includes(i)).length>=3)&&(r.wine==null||ids.includes(r.wine))&&(r.second==null||ids.includes(r.second))}
function newCareer(){return {edition:6,bankEdition:phoneBank.version,service26:true,intro16:true,bistroStart:1,dinnerOffset:Math.floor(Math.random()*840),menuSeed:Math.floor(Math.random()*8),offer:false,rep:0,sat:100,night:1,l:0,ids:[...presets[0]],mode:'Mixed',time:90,log:[],done:0,served:0,correct:0,history:[],pending:null}}
let savedService=null;
function modeOptions(selected){
 return modes.map(o=>'<option '+(selected===o?'selected':'')+'>'+o+'</option>').join('')
}
let inLobby=true,careerExists=false,diskCareer=null,unreadable=false,storageWarning='';
function read(key){try{return localStorage.getItem(key)}catch{return null}}
function storeValue(key,value){try{localStorage.setItem(key,value);return true}catch{return false}}
function validCareer(prior){
 return !!prior&&Number.isInteger(prior.l)&&!!levels[prior.l]&&Number.isInteger(prior.night)&&prior.night>=1&&!prior.free
}
let s=newCareer();
try{
diskCareer=read('lastPourV3');
const prior=JSON.parse(diskCareer||'{}');
careerExists=validCareer(prior);
if(diskCareer&&!careerExists)throw Error('Unrecognized career');
if(careerExists)s.bankEdition=prior.bankEdition||null;
if(prior.edition===6){
 // Keep every course and held pairing of a pre-rotation save intact.
 Object.assign(s,{menuSeed:0,dinnerOffset:0,intro16:false,bistroStart:prior.night},prior);
 if(!prior.service26){
  s.legacyShift=!!(s.done||s.pending);
  s.service26=true;
 }
}
else if(prior.edition===5){Object.assign(s,{bistroStart:prior.night},prior);s.intro16=false;s.edition=6;s.ids=[...presets[s.l]];if(s.pending&&!s.pending.choice)s.pending=null;save()}
else if(prior.night){
for(let key of ['rep','sat','night','l','offer','done','served','correct','time','mode'])if(prior[key]!=null)s[key]=prior[key];

s.bistroStart=s.night;s.ids=[...presets[s.l]];if(prior.log?.length)s.log=prior.log;
save()
}
}catch{unreadable=true;s=newCareer();careerExists=false}
delete s.difficulty;
s.rep=Math.max(0,s.rep);
s.sat=shiftSatisfaction();
s.ids=[...presets[s.l]];
// Never persist the title screen or a sandbox session as a career.
// Coalesce simultaneous staff, clock and guest changes into one checkpoint per tick.
let stepping=false,checkpointNeeded=false;
function servicePosition(){
 const pos={x:player.x,y:player.y,face,level:s.l,layout:floorVersion()};
 // Store the destination, never a route that could cross refitted furniture.
 if(target&&calls.includes(target)&&target.party.phase==='calling'){
  pos.walk={night:s.night,table:target.i+1,order:target.party.callOrder}
 }
 return pos
}
// An answer adds a new log entry. Closing a shift adds a report and a job
// decision can still change that newest report. Earlier rows are read-only
// after the legacy guest book has been restored. Reuse just those rows.
const savedRows=new WeakMap();
function encodeHistory(list){
 if(list.length<8)return JSON.stringify(list);
 let old=savedRows.get(list);
 if(!old||old.length!==list.length||old.head!==list[0]||old.second!==list[1]){
  old={length:list.length,head:list[0],second:list[1],tail:JSON.stringify(list.slice(1)).slice(1)};
  savedRows.set(list,old)
 }
 return '['+JSON.stringify(list[0])+','+old.tail
}
function encodeCareer(state){
 const {log,record}=state;
 if(!record?.regulars||!Array.isArray(record.reports)||!Array.isArray(log)||
    (log.length<8&&record.reports.length<8))return JSON.stringify(state);
 // Keep the existing single-slot format and one atomic storage write.
 const live=JSON.stringify({...state,log:undefined,record:undefined});
 const stats=JSON.stringify({...record,reports:undefined});
 return live.slice(0,-1)+',"log":'+encodeHistory(log)+',"record":'+
  stats.slice(0,-1)+',"reports":'+encodeHistory(record.reports)+'}}'
}
function save(){
 if(inLobby||s.free||savedService)return true;
 if(stepping){checkpointNeeded=true;return true}
 if(unreadable||read('lastPourV3')!==diskCareer){
  storageWarning='Career changed in another tab. Reload this page before continuing.';displayWarning();return false
 }
 if(player)s.position=servicePosition();
 const data=encodeCareer(s);
 if(data===diskCareer&&careerExists&&!storageWarning)return true;
 if(!storeValue('lastPourV3',data)){
  storageWarning='Device storage is unavailable. This career is only in memory.';displayWarning();return false
 }
 diskCareer=data;careerExists=true;storageWarning='';displayWarning();return true
}
function displayWarning(){
 const node=$('saveWarning');
 if(node&&node.textContent!==storageWarning)node.textContent=storageWarning
}
let tables=[],W,H,wallY,player={x:240,y:144},keys={},path=[],calls=[],target=null,active=false,screen='',message=0,draft;
// Menus and saved games can exist before the renderer is attached.
let wakeGame=()=>{};
// Each room defines its own table centers and starting aisle.
const wideRooms=[
 {height:260,start:[240,148],plan:[
  [136,108],[344,108,'long'],[136,200],[344,204]]},
 {height:324,start:[240,188],plan:[
  [72,108,'booth'],[224,112],[404,112,'booth'],
  [156,192],[324,196,'long'],
  [72,280,'booth'],[244,272],[412,280,'booth']]},
 {height:420,start:[256,212],plan:[
  [64,108,'booth'],[188,124],[308,108],[416,108,'booth'],
  [68,196],[192,216,'long'],[364,196,'long'],
  [116,292,'long'],[288,276],[416,280],
  [64,376,'booth'],[416,376,'booth']]},
 {height:504,start:[240,280],plan:[
  [64,108,'booth'],[180,112],[300,112],[416,108,'booth'],
  [100,200],[240,196,'long'],[380,200],
  [156,280,'long'],[324,280,'long'],
  [68,364],[220,364],[384,368],
  [64,456,'booth'],[180,444],[300,444],[416,456,'booth']]}
];
// Seat count, order and table identity are shared with the original plans.
const tallRooms=[
 {width:264,height:392,wall:24,entry:56,foot:52,start:[132,216],centers:[
   [64,144],[200,148],[64,280],[200,276]]},
 {width:296,height:444,wall:12,entry:64,foot:16,start:[148,260],centers:[
   [72,128],[224,132],[224,216],[72,216],[72,300],[224,300],[224,388],[72,388]]},
 {width:384,height:576,wall:24,entry:84,foot:40,start:[192,316],centers:[
   [64,144],[192,144],[192,256],[320,144],[64,256],[320,256],
   [64,368],[320,368],[192,368],[192,480],[64,480],[320,480]]},
 {width:408,height:624,wall:16,entry:92,foot:16,start:[204,308],centers:[
   [68,132],[204,132],[204,216],[340,132],
   [68,216],[204,388],[340,216],[68,300],[340,300],
   [68,388],[68,476],[340,388],[68,564],[204,564],[340,476],[340,564]]}
];
tallRooms.forEach((room,l)=>{
 room.plan=room.centers.map(([x,y],i)=>[x,y,wideRooms[l].plan[i][2]])
});
const portraitScreen=matchMedia('(orientation: portrait)');
let rooms=phoneView.phone||portraitScreen.matches?tallRooms:wideRooms;
const floorVersion=()=>rooms===tallRooms?23:22;
const floorKey=()=>s.l+4*Number(rooms===tallRooms);
function seats(l){return rooms[l].plan.map(tableAt)}
function tableAt([x,y,kind='pair'],i){
  const four=kind!=='pair';
  const chairs=[-1,1].flatMap(side=>(four?[12,-12]:[0]).map(offset=>({side,x:x+side*36,y:y+6+offset})));
  return {x,y,i,kind,chairs,depth:four?36:30}
}
function layout(){
const spec=rooms[s.l];
W=spec.width||480;H=spec.height;wallY=spec.wall||0;
const main=document.querySelector('main');main.dataset.level=s.l;
main.dataset.mode=s.free?'free':'career';
$('art').width=W;$('art').height=H;main.style.setProperty('--ratio',W/H);
tables=seats(s.l);
const [x,y]=rooms[s.l].start;player={x,y};path=[];target=null;keys={};active=false;
}
layout();
function hud(){
$('mix').textContent=shiftLabel();
const marks=s.outcomes||[];
$('steps').innerHTML=Array.from({length:shiftSize()},(_,i)=>`<i class="${i<s.done?marks[i]||'done':''}"></i>`).join('');
$('steps').ariaLabel=s.correct+' correct, '+(s.served-s.correct)+' wrong, '+(s.done-s.served)+' timed out';
$('sat').classList.toggle('danger',s.sat<minimumSat);
const flight=tastingNight.current();
document.querySelector('main').classList.toggle('tastingMenu',!!flight);
const kitchen=$('kitchen'),menu=dinnerMenu(),key=menu.map(row=>row[0][0]).join('|');
if(kitchen.dataset.menu!==key){
 kitchen.dataset.menu=key;
 kitchen.innerHTML=menu.map((row,i)=>`<div aria-label="${flight?'Course '+(i+1):courses[i]} · ${row[0][0]}">${dishIcon(row[0][0])}<span>${flight?i+1:courses[i]}</span><b id="plates${i}">0</b></div>`).join('');
}
serviceHint();

const rush=!!dinnerRush.current();
document.querySelector('main').classList.toggle('dinnerRush',rush);
if(s.l===0)$('night').textContent=bistroHeading();
else{
 const title=(savedService?'FREE PLAY · ':'SHIFT ')+String(s.night).padStart(2,'0')+' · '+'★'.repeat(s.l);
 const event=rush?'DINNER RUSH':flight?'TASTING MENU':pairingNight.current()?'WINE DISCOVERY':privateEvent.current()?'PRIVATE EVENT':regionalNight.current()?regionalNight.current().name.toUpperCase():inspectionNight.current()?'INSPECTION':serviceNight.plan()?'TABLESIDE':tables.length+' TABLES';
 $('night').textContent=title+' · '+event
}
$('venue').textContent=levels[s.l];$('rep').textContent=s.rep+(savedService?'':s.l<3?' / '+goals[s.l]:' ✦');$('sat').textContent=s.sat+'%';$('count').textContent=s.free?.length==='Endless'?((s.runDone||0)+s.done)+' / ∞':s.done+' / '+shiftSize();
}
function say(t,d=5){$('notice').textContent=t;message=d}
function modal(title,html,type='menu',actions=''){
keys={};screen=type;
box.dataset.kind=type;
if(type!=='folio')delete box.dataset.page;
box.setAttribute('aria-labelledby','dialogTitle');
if(type==='end')html='<div class="menuBody" tabindex="0">'+html+'</div><div class="menuTray"><button onclick="home()">Main menu</button>'+actions+'</div>';
box.innerHTML=type==='q'||type==='folio'?html:menuHeading(title)+html;
if(!box.open){box.showModal();if(phoneView.blocked)phoneView.cover()}
box.querySelector('h2').focus({preventScroll:true});box.scrollTop=0;wakeGame()
}
function closeBox(){
 box.close();screen='';wakeGame();
 if(s.floor){$('mix').textContent=shiftLabel();serviceHint()}
}
box.oncancel=e=>{e.preventDefault();if(screen==='practice')returnFromPractice();else if(screen==='front')frontBack();else if(screen==='folio')exitFolio();else if(screen==='end')home();else if(screen==='menu')closeBox();else if(screen==='q'||screen==='feedback')pause()}
let pausedGuest;
function resumeService(){
 if(privateEvent.pending())return privateEvent.show();
 if(!s.pending){closeBox();return}
 const state=pausedGuest;
 pausedGuest=null;
 showQ();
 if(state?.item!==s.pending)return;
 if(state.choices&&s.pending.choice)reviewAnswer();
 $('replies').scrollTop=state.replies;$('verdict').scrollTop=state.verdict
}
function pause(){
 if(inLobby)return;
 if(s.pending&&(screen==='q'||screen==='feedback')){
  pausedGuest={item:s.pending,choices:!$('replies').hidden,replies:$('replies').scrollTop,verdict:$('verdict').scrollTop}
 }
 const play=s.free;
 const context=tastingNight.pending()?'Table '+s.pending.table+' · Wine flight':serviceNight.pending()?'Table '+s.pending.table+' · Tableside service':s.pending?'Table '+s.pending.table+' · '+(s.pending.choice?'Answer review':play?.untimed?'Untimed':clock(s.pending.left??s.time)+' left'):
  play?levels[s.l]:(dinnerRush.current()?'Dinner Rush':tastingNight.current()?'Tasting Menu':pairingNight.current()?'Wine Discovery Dinner':privateEvent.current()?privateEvent.contract(s.floor.privateEvent).name:regionalNight.current()?regionalNight.current().name+' night':inspectionNight.current()?'Critic Inspection':'Shift '+s.night)+' · '+levels[s.l];
 const options=play||s.pending||privateEvent.pending()?'':'<div class="settings">'+(pairingNight.current()||regionalNight.current()?'':'<label>Questions<select onchange="s.mode=this.value;save()">'+modeOptions(s.mode)+'</select></label>')+'<label>Timer<select onchange="s.time=+this.value;save()">'+[120,90,60].map(n=>'<option value="'+n+'" '+(s.time===n?'selected':'')+'>'+n+' sec</option>').join('')+'</select></label></div>';
 const rows=[];
 if(!play&&!s.pending)rows.push(menuItem('Profile','profile(pause)','person'));
 rows.push(menuItem('How to play','instructions()','help'),menuItem('Settings','preferences()','settings'));
 const main='<button onclick="home()">Main menu</button>';
 const stop=play?'<button class="endSession" onclick="confirmEndRun()">End Free Play</button>':'';
 const progress=play?'<p class="freeProgress">'+freeProgress(s)+'<br>'+play.difficulty+' · '+freeTopic(s.mode)+(s.pending?'':' · '+(play.untimed?'Untimed':s.time+'s'))+'</p>':'';
 folio(play?'Free Play paused':'Service paused','<div class="sheet pauseSheet"><h3>'+context+'</h3>'+progress+options+menuGroup(rows)+stop+'</div>',
  main+'<button class="primary" onclick="resumeService()">'+(privateEvent.pending()?'Return to host':s.pending?'Return to table':'Resume service')+'</button>',resumeService,'','pause')
}
function confirmEndRun(){
 if(!s.free)return;
 front('End Free Play?','<p>Finish this run and see your results? You won’t be able to resume this dinner.</p>',pause,'<button class="newSave" onclick="endRun()">End run</button>','Cancel')
}
function journalRows(shift=false){
 return s.log.filter(o=>(byCode.has(keyFor(o.code))||mealsByCode.has(o.code))&&(!shift||o.night===s.night)&&o.q&&o.options?.includes(o.a))
}
function canPractice(o){
 return byCode.has(o.code)&&!o.good&&(!(bottleCalls.type(o)||o.inspectionCheck)||starredService())&&studyLevelAllowed(byCode.get(o.code)||o)
}
// Use the played topic, including the kitchen's pairing and service events.
// Prefer an explicit regional tag to a broad heading for higher tiers.
function studySubject(o){
 const row=byCode.get(o.code)||o;
 if(o.dish||row.dish)return 'Food pairing';
 if(row.tier>0&&geographicTags.has(row.code))return geographicTags.get(row.code);
 return row.name||o.name||''
}
function shiftReview(){
 // Ending a multi-dinner Free Play run summarizes its own recent journal.
 const items=journalRows(!s.ended).filter(canPractice);
 const attempts=items.filter(o=>!o.expired);
 const counts=new Map();
 // The journal is newest first. A tie goes to the most recent miss.
 for(const item of attempts.length?attempts:items){
  const key=studySubject(item);
  if(key)counts.set(key,(counts.get(key)||0)+1)
 }
 let topic='';
 for(const [key,n] of counts)if(n>(counts.get(topic)||0))topic=key;
 return {items,topic}
}
function studyHint(topic){
 return topic?'<span class="studyHint">Study next · <b>'+subjectLabel(topic)+'</b></span>':''
}
function practiceButton({items,topic},style='reviewButton'){
 const n=items.length;
 if(!n)return '';
 const recent=s.ended&&s.runDone+s.done>s.log.length&&s.log.length===60;
 return '<button class="'+style+'" onclick="practiceMisses(true)">Practice '+n+(recent?' recent':'')+' missed question'+(n===1?'':'s')+studyHint(topic)+'</button>'
}
let journalTab=0,journalPanes={};
function notes(missed=false,switching=false){
 if(!switching)journalPanes={};
 else{
  if(journalTab===+missed)return;
  journalPanes[journalTab]=rememberPane()
 }
 renderJournal(missed)
}
function renderJournal(missed){
 journalTab=+missed;
 const rows=journalRows(),wrong=rows.filter(o=>!o.good);
 const filters=rows.length?`<div class="folioTabs" role="group" aria-label="Journal entries"><button aria-pressed="${!missed}" onclick="notes(false,true)">All · ${rows.length}</button><button aria-pressed="${missed}" onclick="notes(true,true)">Missed · ${wrong.length}</button></div>`:'';
 const list=missed?wrong:rows;
 const retry=wrong.some(canPractice)?'<button class="primary" onclick="practiceMisses(false)">Retry misses</button>':'';
 folio('Study journal','<div class="sheet journalList">'+
 (wrong.some(o=>!o.dish&&!bottleCalls.type(o)&&!o.inspectionCheck&&!canPractice(o))?'<p class=dim>Return to Le Ciel to retry missed Certified questions.</p>':'')+
 (wrong.some(o=>(bottleCalls.type(o)||o.inspectionCheck)&&!canPractice(o))?'<p class=dim>Return to a starred restaurant to retry service calls and guest recoveries.</p>':'')+
 (list.length?list.map(o=>`<details class="entry"><summary><span class="${o.good?'mint':'coral'}">${o.good?'✓':o.expired?'Time':'✗'}</span> ${o.occasion?celebrations.topic(o.occasion):o.name}<span class="level">${bands[o.tier]||''}${o.supplement?' · Extra':o.certified?' · Certified':''}</span><span class="preview">${o.dish?o.dish+' · ':''}${o.q}</span></summary>
 ${o.good?'':`<p class=dim>${o.expired?'Time expired':'Your answer · '+o.choice}</p>`}
 <b class=mint>${o.a}</b><p>${pairingReason(o,o.choice)}</p></details>`).join(''):
 '<p>'+(rows.length?'All recorded questions were correct.':'Your last 60 answers will appear here. You can practice missed questions without changing your score.')+'</p>')+'</div>',retry,closeBox,retry?'Resume':'Resume service','journal',filters);journalPanes[journalTab]?.()
}
// Practice works on a copy. It never consumes a live question or changes the score.
let review;
function practiceMisses(shift){
 // Keep the journal as played, but rehearse the current wording and answer key.
 const plan=shift?shiftReview():null;
 const misses=plan?plan.items:journalRows().filter(canPractice);
 // Show the suggested topic first while retaining every other retry.
 if(plan){
  const rank=o=>(studySubject(o)===plan.topic?0:2)+Number(!!o.expired);
  misses.sort((a,b)=>rank(a)-rank(b))
 }
 const items=misses.map(o=>{
  const row=byCode.get(o.code)||o;
  return {...row,options:mix(row.options)}
 });
 if(!items.length)return;
 review={shift,items,index:0,right:0,tab:journalTab,restore:rememberPane()};showPractice()
}
function showPractice(){
 const {shift,items,index,right}=review;
 const o=items[index];
 const back=shift?'Report':'Journal';
 if(!o)return folio('Practice complete','<div class="sheet"><h3>'+right+' of '+items.length+' correct</h3><p>Your service scores are unchanged.</p></div>','',returnFromPractice,'Back to '+(shift?'shift results':'journal'),'journal');
 Studio.start(o);
 review.answered=false;
 const body='<div class="lessonQuiz"><div class="quizMeter">Review'+' · Untimed</div><div class="quizPrompt">'+(o.dish?o.dish+' · ':'')+o.q+'</div><div class="opts lessonOptions">'+o.options.map((v,i)=>'<button class="lessonChoice" onclick="checkPractice('+i+')"><b>'+'ABCD'[i]+'</b><span>'+v+'</span></button>').join('')+'</div><div id="feedback" role="status" class="explainStudy"></div></div>';
 const next='<button id="lessonToggle" hidden onclick="switchLessonResult()">Show choices</button><button class="primary" id="lessonNext" hidden disabled onclick="if(review?.answered){review.index++;showPractice()}">'+(index+1===items.length?'See results':'Next question')+'</button>';
 folio('Practice · '+(index+1)+' / '+items.length,body,next,returnFromPractice,back,'lesson');
 screen='practice'
}
function checkPractice(i){
 if(!review||review.answered||screen!=='practice'||!Number.isInteger(i)||i<0||i>3)return;
 review.answered=true;
 const o=review.items[review.index],correct=o.options[i]===o.a;
 Studio.record(o,review.shift?'Shift review':'Journal practice',correct?'correct':'incorrect',o.options[i]);
 piano.answer(correct);
 if(correct)review.right++;
 box.querySelectorAll('.opts button').forEach((b,j)=>{
  b.disabled=true;
  if(o.options[j]===o.a)b.className='lessonChoice isRight';else if(i===j)b.className='lessonChoice isWrong'
 });
 $('feedback').innerHTML=`<b class="${correct?'mint':'coral'}">${correct?'Correct':'Answer'} · ${o.a}</b><p>${pairingReason(o,o.options[i])}</p>`;
 QuestionFeedback.mount($('feedback'),o,review.shift?'Shift review':'Journal practice',o.dish);
 showLessonResult()
}
function returnFromPractice(){
 const {shift,tab,restore}=review;review=null;
 if(!shift)renderJournal(!!tab);
 else if(s.ended)endRun();
 else finish();
 restore()
}
function availableCounts(ids){return bands.map((_,tier)=>questionPool(tier,ids).length)}
function wineInfo(w){
 return `<span class="bottleInfo"><strong>${w.label}</strong><span class="origin">${w.country} · ${w.style}</span><span class="flavor">${w.fruit[0].toUpperCase()+w.fruit.slice(1)}</span></span>`
}
// Compact, pixel-sized glass silhouettes match the other menu pictograms.
function drinkMark(kind){
 const glass='#ffebc2',light='#fff8e6';
 const colors={red:'#dd5876',white:'#f5c859',pink:'#ff927c',gold:'#ffa148',port:'#b7395a',flute:'#ffda75',beer:'#ee9a38',sake:'#89cec5',cider:'#dfac53',rocks:'#d08137',brandy:'#e29045',rum:'#9c492c',clear:'#86cce4',agave:'#80c48f',aperitif:'#f4503b',liqueur:'#99c95e',coupe:'#f5728e'};
 const ink=colors[kind];
 const p=(fill,d)=>'<path fill="'+fill+'" d="'+d+'"/>';
 const stem=p(glass,'M7 10h2v4h3v1H4v-1h3z');
 let art;
 if(kind==='beer'){
  art=p(glass,'M2 4h13v8h-4v3H2z')+p('#352439','M11 6h2v4h-2z')+p(ink,'M3 5h7v8H3z')+p(light,'M1 3h2V2h2V1h3v1h2v1h1v2H1zm3 3h1v6H4z')
 }else if(kind==='flute'){
  art=stem+p(glass,'M5 2h6v7h-1v2H6V9H5z')+p(ink,'M6 5h4v4H6zM3 2h1v1H3zm9 2h1v1h-1zM8 0h1v1H8z')+p(light,'M7 6h1v1H7zm1 2h1v1H8z')
 }else if(kind==='coupe'||kind==='aperitif'){
  art=stem+p(glass,'M1 3h14v2h-2v2h-2v2H9v2H7V9H5V7H3V5H1z')+p(ink,'M4 5h8v1h-2v2H6V6H4z')+p('#b4dc7f','M10 1h3v3h-3z')
 }else if(kind==='sake'||kind==='clear'||kind==='agave'||kind==='rum'||kind==='liqueur'){
  art=p(ink,'M4 1h4v4h1v2h1v8H2V7h1V5h1z')+p(glass,'M4 1h4v1H4zm-1 7h6v5H3zm7 2h6v4h-1v1h-4v-1h-1z')+p('#844049','M5 9h2v3H5z')
 }else if(kind==='rocks'||kind==='cider'){
  art=p(glass,'M2 4h12v11H2z')+p('#4a3034','M3 5h10v8H3z')+p(ink,'M3 8h10v5H3z')+p(light,kind==='rocks'?'M5 6h3v3H5zm4 3h2v2H9z':'M3 7h10v1H3zm2 2h1v3H5z')
 }else{
  art=stem+p(glass,'M4 2h8v2h1v5h-2v2H5V9H3V4h1z')+p('#503342','M5 3h6v2h1v3h-2v2H6V8H4V5h1z')+p(ink,'M4 6h8v2h-2v2H6V8H4z')+p(light,'M5 5h1v3H5z')
 }
 return '<svg aria-hidden="true" width="20" height="20" viewBox="0 0 16 16" shape-rendering="crispEdges">'+art+'</svg>'
}
function wineShelf(ids=s.ids,edit=false,featured=[]){
 const roster=ids.filter(id=>!featured.includes(id)).map(i=>cellar[i]);
 let html='<p id="noWines" hidden>No drinks found. Try another name or ingredient.</p>';
 function section(name,icon,rows,cellarWine=false){
  if(!rows.length)return '';
  const cards=rows.map(w=>{
   const info=cellarWine?wineInfo(w):'<span class="bottleInfo"><strong>'+w.label+'</strong><span class="flavor">'+w.note+'</span></span>';
   if(edit&&cellarWine)return '<label data-bottle="'+w.id+'"><input type="checkbox" data-id="'+w.id+'" '+(draft.includes(w.id)?'checked':'')+' onchange="toggleWine(this)">'+info+'</label>';
   return '<div class="wineRow" data-bottle="'+(cellarWine?w.id:w.key)+'">'+info+'</div>'
  });
  return '<details class="wineGroup"'+(featured.length&&name.endsWith('by the glass')?' open':'')+'><summary>'+drinkMark(icon)+'<span>'+name+'</span><span class="wineCount">'+rows.length+'</span></summary><div class="shelf">'+cards.join('')+'</div></details>'
 }
 function heading(name){return '<h3 class="listFamily">'+name+'</h3>'}
 if(featured.length)html+=heading('Regional Wine Night')+section(regionalNight.current().name+' by the glass',cellar[featured[0]].color?'red':'white',featured.map(id=>cellar[id]),true);
 html+=heading('Cellar wines');
 if(edit)html+='<p class="dim">Choose at least four for bottle requests. The rest of the House list stays available.</p>'+
  '<div class="cellarTools"><button onclick="pickCellar(presets[freeDraft.room])">House · '+presets[freeDraft.room].length+'</button>'+
  '<button onclick="pickCellar()">All 52</button><button onclick="pickCellar([])">Clear</button></div>';
 groups.forEach((g,j)=>{html+=section(g,j?'red':'white',roster.filter(w=>w.color===j),true)});
 let last;
 for(const group of houseList.sections){
  if(last!==group.family){last=group.family;html+=heading(last==='Wine'?'More wines':last)}
  html+=section(group.name,group.icon,group.rows)
 }
 return html
}
function list(){serviceMenus(true)}
function baseSatisfaction(){
 return Math.max(0,Math.round(100*(1-Math.max(0,s.done-s.correct)/shiftSize())))
}
function shiftSatisfaction(){
 const shift=s.record?.shift;
 const credit=starredService()&&shift?.night===s.night?(shift.recovered||shift.occasion?.satisfaction||0):0;
 return Math.min(100,baseSatisfaction()+credit)
}
function score(outcome,item){
 const priorHonors=beforeMilestone();
 if(!s.free){
  logService(outcome,item);
  const totals=s.careerTotals??={correct:0,wrong:0,timeout:0,from:s.night};
  totals[outcome]++
 }
 (s.outcomes??=[])[s.done]=outcome;
 s.done++;
 if(outcome!=='timeout')s.served++;
 if(outcome==='correct')s.correct++;
 const extra=outcome==='correct'&&item?.occasion&&starredService()?celebrations.reward(item.occasion,s.l,item.regular).rep:0;
 s.rep=Math.max(0,s.rep+({correct:3,wrong:-5,timeout:-6})[outcome]+extra);
 s.sat=shiftSatisfaction();
 if(priorHonors)trackMilestones(priorHonors,item,s.record.shift);
 if(item&&!item.dish&&outcome!=='correct')academy.missed(item);
 hud()
}
function fired(){return !savedService&&s.done>=shiftSize()&&s.sat<minimumSat}
// A previously opened question can time out while a different guest is on
// screen. Record it through the same path without touching the current dialog.
function recordAnswer(o,i){
 o.expired=i<0;serveParty(o.table-1,o.expired);
 o.choice=o.expired?'Time expired':o.options[i];o.good=o.choice===o.a;
 if(Studio.enabled){
  const shown=bottleCalls.type(o)?{...o,q:[o.voice,o.check].filter(Boolean).join(' · ')}:o;
  Studio.record(shown,s.free?(s.free.quick?'Quick practice':'Free Play'):'Career',o.expired?'timeout':o.good?'correct':'incorrect',o.choice,o);
 }
 if(!o.expired)piano.answer(o.good);
 score(o.expired?'timeout':o.good?'correct':'wrong',o);
 o.night=s.night;s.log.unshift(o);s.log=s.log.slice(0,60)
}
function answer(i){
const o=s.pending;
if(!o||o.choice||serviceNight.pending()||tastingNight.pending())return;
recordAnswer(o,i);
if(o.expired){
 s.pending=null;closeBox();say(o.dish?'Time expired · −6 rep · See journal':'Time expired · −6 rep · Review in Academy',4);
 save();return
}
save();feedback()}
function canServeAfterAnswer(){
 return !!s.pending?.choice&&calls.length>0&&!privateEvent.pending()
}
function quickGuest(){
 return !!s.free?.quick&&!calls.length&&s.done<shiftSize()
}
function resume(serveNext=false){
 if(!s.pending?.choice)return;
 const walk=serveNext&&(canServeAfterAnswer()||quickGuest());
 s.pending=null;closeBox();
 // The floor shortcut skips quiet time only when no one is waiting.
 if(walk){
  serveFirst();
  if(!s.pending)save();
  return
 }
 // From the last explanation, finish the remaining meal through the
 // same service path used by the floor. The closing receipt pays once.
 if(readyForReport()&&!dinnerComplete())return skipServiceWait();
 save();
 if(s.done>=shiftSize())finish();else if(!calls.length)spawn()
}
function finish(){
if(!dinnerComplete()){active=true;return}
if(s.free?.length==='Endless'){nextWave();return}
if(s.free)return freeResults();
return closeCareerShift()
}
function chooseJob(accept,startNext=false){
if(s.free)return nextWave();
if(s.done<shiftSize()||!dinnerComplete())return;
const previous=s.l,priorHonors=beforeMilestone();
if(fired())s.l=Math.max(0,s.l-1);
else if(accept&&s.offer&&s.l<3)s.l++;
confirmPosition(previous);
trackMilestones(priorHonors,null,s.record.reports[0]);
s.ids=[...presets[s.l]];
s.offer=false;s.sat=100;s.outcomes=[];s.legacyShift=false;delete s.tierPlan;
delete s.floor;s.night++;s.done=s.correct=s.served=0;layout();hud();
// A starred shift must draw its service plan before the doors open.
if(startNext&&previous===0&&s.l===0)return beginDinner();
save();
return openBriefing(true,startNext&&previous===s.l&&s.l>0)
}
function remove(t){queueRevision++;delete t.party.callSlot;t.quick?.remove();calls=calls.filter(c=>c!==t);t.el.remove();if(target===t){target=null;path=[]}serviceHint()}
function locateCall(t){
 t.el.style.left=t.x*100/W+'%';t.el.style.top=(t.y-t.depth+9)*100/H+'%'
}
function createCall(t,p){
const pour=tastingNight.step(p);
t.flight=!!pour;

// Back leaves the player beside the calling table. Wait for a deliberate
// tap, or for the player to walk away and approach the table again.
t.justLeft=!!p.heldQuestion&&near(player.x,player.y,t);

t.left=p.left;t.max=p.max;calls.push(t);let b=t.el=document.createElement('button');b.className='call';locateCall(t);b.onclick=e=>{e.stopPropagation();if(t.el===b&&calls.includes(t)&&!box.open&&!inLobby)go(t.x,t.y,t)};$('markers').append(b);
t.quick=document.createElement('button');t.quick.onclick=b.onclick;

const kind=celebrations.activeParty(p)?.kind;
t.occasion=kind;
t.check=bottleCalls.type(bottleCalls.active(p));
t.tableside=!!serviceNight.stepAt(t.i+1);
const symbol=t.flight?'flight':t.check||kind||(t.tableside?'tableside':'');
const emblem=t.flight?tastingNight.icon():symbol?celebrations.badge(symbol):'';
if(symbol){t.quick.dataset.party=symbol;t.el.dataset.party=symbol}
const slots=callCapacity();
placeCall(t,p,slots);
const compact=slots>=4||tastingNight.current()||s.l===3;
t.quick.innerHTML=`<span>${emblem}<span>${compact?'T':'Table '}${tableDigits(t.i+1)}</span></span><small></small><time></time><i></i>`;
t.el.innerHTML=`<span aria-hidden="true" class="tableIndex">${tableDigits(t.i+1)}</span>${emblem||'<svg width="9" height="13" viewBox="0 0 15 22" aria-hidden="true">'+$('brand').innerHTML+'</svg>'}<time></time><i></i>`;
t.courseName=t.quick.querySelector('small');t.lastCourse=null;t.party=p;t.quickTime=t.quick.querySelector('time');t.mapTime=t.el.querySelector('time');t.lastTime=-1;t.moving=null;
$('queue').append(t.quick);mark(t);serviceHint()
}
// Keep the digit separate from the clock, icon and badge background.
function tableDigits(number){
 return '<span class="tableDigits">'+Number(number)+'</span>'
}
function timeWarning(seconds){
 return !s.free?.untimed&&seconds>0&&seconds<=30
}
function mark(t){
 const p=t.party;p.left=t.left;p.max=t.max;
 const n=Math.ceil(t.left),moving=target===t;
 if(moving!==t.moving){
  t.moving=moving;
  t.quick.classList.toggle('moving',moving);t.el.classList.toggle('moving',moving)
 }
 const course=t.flight?'Wine flight':t.tableside?'Tableside':t.check?bottleCalls.label(t.check):p.inTransit?'Serving':s.floor.tasting?'Course '+(p.course+1):courses[p.course];
 if(course!==t.lastCourse){t.lastCourse=course;t.courseName.textContent=course}
 if(t.lastTime===n)return;
 t.lastTime=n;
 t.quickTime.textContent=t.mapTime.textContent=s.free?.untimed?'∞':clock(n);
 const warning=timeWarning(n);
 queueRevision++;
 if(!s.pending&&(calls.length===1||n===30))serviceShortcut();
 for(const node of [t.quick,t.el]){
  node.classList.toggle('tableDue',warning);
  node.classList.toggle('urgent',!s.free?.untimed&&n<=20);
  node.style.setProperty('--remaining',Math.max(0,t.left/t.max));
  node.ariaLabel='Help table '+(t.i+1)+(!t.flight&&!t.tableside&&!t.check?', '+course.toLowerCase():'')+(t.flight?', wine flight':t.tableside?', tableside service':t.check?', '+bottleCalls.label(t.check).toLowerCase():t.occasion?', '+celebrations.topic(t.occasion):'')+', party of '+t.chairs.length+(s.free?.untimed?', untimed':', '+n+' seconds')
 }
}
function free(x,y){return x>=23&&x<=W-23&&(rooms===tallRooms||s.l||y<75||y>215||!((x>=38&&x<=96)||(x>=384&&x<=442)))&&y>=62+wallY&&y<=H-16-(rooms[s.l].foot||0)&&!tables.some(t=>Math.abs(x-t.x)<52&&Math.abs(y-t.y)<t.depth)}
function near(x,y,t){return Math.abs(x-t.x)<=57&&Math.abs(y-t.y)<=t.depth+6}
// Cache walkable cells per room. Route searches use flat arrays instead of
// allocating a linked object and rechecking every table for each cell.
const floors=new Map(),stride=120;
function navFloor(){
 if(!floors.has(floorKey())){
  const size=stride*Math.ceil(H/4),valid=new Uint8Array(size);
  for(let k=0;k<size;k++)valid[k]=free(k%stride*4,Math.floor(k/stride)*4);
  floors.set(floorKey(),{valid,parent:new Int32Array(size),queue:new Int32Array(size)})
 }
 return floors.get(floorKey())
}
// Clip a line against each blocked rectangle so shortcuts cannot cut a corner.
function clearWalk(a,b){
 const dx=b.x-a.x,dy=b.y-a.y;
 function crosses(left,right,top,bottom){
  let lo=0,hi=1;
  if(dx){
   const x0=(left-a.x)/dx,x1=(right-a.x)/dx;
   lo=Math.max(lo,Math.min(x0,x1));hi=Math.min(hi,Math.max(x0,x1))
  }else if(a.x<=left||a.x>=right)return false;
  if(dy){
   const y0=(top-a.y)/dy,y1=(bottom-a.y)/dy;
   lo=Math.max(lo,Math.min(y0,y1));hi=Math.min(hi,Math.max(y0,y1))
  }else if(a.y<=top||a.y>=bottom)return false;
  return hi-lo>1e-8
 }
 if(rooms===wideRooms&&!s.l&&(crosses(37.99,96.01,74.99,215.01)||crosses(383.99,442.01,74.99,215.01)))return false;
 return !tables.some(t=>crosses(t.x-52,t.x+52,t.y-t.depth,t.y+t.depth))
}
function go(x,y,t){
 active=true;target=t;path=[];
 for(const other of calls)mark(other);
 serviceHint();
 if(t&&near(player.x,player.y,t)){ask(t);return}
 if(!t&&free(x,y)&&clearWalk(player,{x,y})){path=[{x,y}];return}
 const {valid,parent,queue}=navFloor();
 parent.fill(-1);
 let tail=0,best=-1,dist=Infinity;
 const X=Math.round(player.x/4),Y=Math.round(player.y/4);
 for(let j=Y-1;j<=Y+1;j++)for(let i=X-1;i<=X+1;i++){
  const k=j*stride+i;
  if(valid[k]&&clearWalk(player,{x:i*4,y:j*4})){queue[tail++]=k;parent[k]=k}
 }
 const offsets=[1,-1,stride,-stride];
 for(let h=0;h<tail;h++){
  const k=queue[h],px=k%stride*4,py=Math.floor(k/stride)*4,d=(px-x)**2+(py-y)**2;
  if(d<dist){dist=d;best=k}
  if(t?near(px,py,t):d<9){best=k;break}
  for(const offset of offsets){
   const n=k+offset;
   if(valid[n]&&parent[n]===-1){parent[n]=k;queue[tail++]=n}
  }
 }
 const back=[];
 while(best>=0){
  back.push({x:best%stride*4,y:Math.floor(best/stride)*4});
  if(parent[best]===best)break;
  best=parent[best]
 }
 let from=player;
 for(let i=back.length-1;i>=0;){
  let j=0;
  while(j<i&&!clearWalk(from,back[j]))j++;
  from=back[j];path.push(from);i=j-1
 }
}
function moveSommelier(dt){
 let remaining=108*Math.min(dt,.15);
 const dx=(keys.d||keys.arrowright||0)-(keys.a||keys.arrowleft||0);
 const dy=(keys.s||keys.arrowdown||0)-(keys.w||keys.arrowup||0);
 const manual=Math.hypot(dx,dy);
 while(remaining>0&&(path.length||manual)){
  const a=player,v=path[0],x=a.x,y=a.y;
  if(v){
   const len=Math.hypot(v.x-x,v.y-y);
   if(len<=remaining){a.x=v.x;a.y=v.y;remaining-=len;path.shift()}
   else {a.x+=(v.x-x)*remaining/len;a.y+=(v.y-y)*remaining/len;remaining=0}
  }else{
   const step=Math.min(2,remaining);remaining-=step;
   if(free(x+step*dx/manual,y))a.x+=step*dx/manual;
   if(free(a.x,y+step*dy/manual))a.y+=step*dy/manual
  }
  const mx=a.x-x,my=a.y-y,travel=Math.hypot(mx,my);
  if(travel>.00001){
   walking=true;face=Math.abs(mx)>Math.abs(my)?Math.sign(mx):my<0?2:0;
   a.stride=((a.stride||0)+travel)%36
  }
 }
}
$('art').onclick=e=>{let r=e.target.getBoundingClientRect(),x=(e.clientX-r.left)*W/r.width,y=(e.clientY-r.top)*H/r.height,t=calls.find(t=>speakerHit(t.party,x,y))||calls.find(t=>near(x,y,t));go(x,y,t)}
onkeydown=e=>{if(academy.keypress(e)||flashcards.keypress(e))return;let k=e.key.toLowerCase();if(inLobby){if(!box.open)titleKeys(e);return}if(box.open){if(box.dataset.page==='banquet'&&!e.repeat&&/^[abc]$/.test(k))privateEvent.choose('abc'.indexOf(k));if(box.dataset.page==='flight'&&!e.repeat&&/^[abc]$/.test(k))tastingNight.choose('abc'.indexOf(k));if(box.dataset.page==='tableside'&&!e.repeat&&/^[abc]$/.test(k))serviceNight.act('abc'.indexOf(k));if(screen==='practice'&&!e.repeat&&/^[abcd]$/.test(k))checkPractice('abcd'.indexOf(k));if(screen==='q'&&!e.repeat&&/^[abcd]$/.test(k))answer('abcd'.indexOf(k));return}if(e.code==='Space'&&!e.repeat&&(calls.length||canSkipServiceWait())&&!(e.target instanceof Element&&e.target.closest('button,select,input,summary'))){
 e.preventDefault();serveFirst();return
}if(k==='escape'){e.preventDefault();pause();return}if(/^(arrow(up|down|left|right)|[wasd])$/.test(k)){active=true;keys[k]=1;path=[];target=null;e.preventDefault()}}
onkeyup=e=>delete keys[e.key.toLowerCase()];onblur=()=>{keys={};if(!phoneView.blocked&&!inLobby&&active&&!box.open)pause()}
let walking=false,face=0;
let hintClock=0;
function tick(dt){
walking=false;if(phoneView.blocked||inLobby||s.pending?.choice||(box.open&&screen!=='q')||document.hidden)return;
stepping=true;
try{advanceService(dt)}
finally{
 stepping=false;
 if(checkpointNeeded){checkpointNeeded=false;save()}
}
}
function advanceService(dt){
if(!active&&calls.length)active=true;
if(bistroHintAge!==null)bistroHintAge=active?null:bistroHintAge+dt;
if(active)s.floor.started=true;
updateDiningRoom(dt);
if(privateEvent.pending())return;
hintClock-=dt;
if(hintClock<=0&&!s.pending){hintClock=.2;serviceHint()}
if(s.done>=shiftSize()&&!s.pending){if(message>0){message-=dt;if(message<=0)say('',0)}finish();return}
if(!active)return;
if(s.pending&&!s.pending.choice&&!s.free?.untimed){
let before=Math.ceil(s.pending.left);s.pending.left-=dt;
if(s.pending.left<=0)answer(-1);
else if(Math.ceil(s.pending.left)!==before)save()
}
if(message>0){message-=dt;if(message<=0)say('',0)}
moveSommelier(dt);
const p=player;
// Keep every waiting table on the same clock, even when a marker is
// removed during this frame or a different question has just timed out.
const arrived=!s.pending&&calls.length?calls.find(t=>(target?target===t:!t.justLeft)&&near(p.x,p.y,t)):null;
for(let i=calls.length-1;i>=0;i--){
 const t=calls[i];
 if(t.justLeft&&!near(p.x,p.y,t))t.justLeft=false;
 if(t===arrived)continue;
 // An untimed call keeps its course and clock until it is served.
 // Only a change of walking destination can change its marker.
 if(s.free?.untimed){
  if(t.moving!==(t===target))mark(t);
  continue
 }
 t.left-=dt;mark(t);
 if(t.left>0)continue;
 remove(t);
 const held=t.party.heldQuestion;
 delete t.party.heldQuestion;
 if(held&&!t.flight&&!t.tableside){
  held.left=0;recordAnswer(held,-1);
  if(s.pending)s.pending.lost='A party left · −6 rep';
  save();say(held.dish?'Time expired · −6 rep · See journal':'Time expired · −6 rep · Review in Academy',4);continue
 }
 if(tastingNight.expire(t.party)){
  save();say('The manager covered a pour',3);continue
 }
 serveParty(t.i,true);score('timeout');
 if(s.pending)s.pending.lost='A party left · −6 rep';
 save();say('A party left · −6 rep')
}
if(arrived){ask(arrived);return}
if(s.done>=shiftSize()&&!s.pending){finish();return}
if(!bank.length)return;
if(calls.length&&!s.pending&&(s.floor.checkpoint=(s.floor.checkpoint||0)+dt)>=1){s.floor.checkpoint=0;save()}
if(s.pending)live()
}
if(!s.intro16){
 s.pending=null;s.history=[];s.intro16=true;
 for(const key of ['basicDeck','bistroPlan','servicePlan','tierPlan','lastOpening'])delete s[key];
}
// The title screen waits for an explicit start before restoring the floor.
;
/* title.js */
// The title and service share a sprite set. The demonstration has its own clock and positions.
const titleArt=(()=>{
 const alphabet={
 S:'011111/111111/110000/011110/000011/111111/111110',
 O:'011110/111111/110011/110011/110011/111111/011110',
 M:'1100011/1110111/1111111/1101011/1100011/1100011/1100011',
 E:'111111/111111/110000/111110/110000/111111/111111',
 L:'11000/11000/11000/11000/11000/11111/11111',
 I:'1111/1111/0110/0110/0110/1111/1111',
 R:'111110/111111/110011/111110/111100/110110/110011',
 U:'110011/110011/110011/110011/110011/111111/011110',
 A:'011110/111111/110011/111111/111111/110011/110011',
 T:'111111/111111/001100/001100/001100/001100/001100'
 };
 function word(id,letters,color){
  const c=$(id),b=c.getContext('2d');
  c.width=[...letters].reduce((n,l)=>n+alphabet[l].indexOf('/')+1,-1);
  c.height=7;let x=0;
  for(const l of letters){
   const rows=alphabet[l].split('/');
   rows.forEach((row,y)=>{
    b.fillStyle=y===6?'#ffcf8d':y>=4?'#ffebc7':color;
    [...row].forEach((p,i)=>{if(p==='1')b.fillRect(x+i,y,1,1)})
   });
   x+=rows[0].length+1
  }
 }
 word('lineOne','SOMMELIER','#fffcf2');word('lineTwo','SOMMULATOR','#fff4de');
 // ICONS
 const sprites={
  book:'................/.aaaaa...aaaaa../.a....a.a....a../aa.aa.aaa.aa.aa./aa....aaa....aa./aa.aa.aaa.aa.aa./aa....aaa....aa./aa.aa.aaa.aa.aa./aa....aaa....aa./.aaaaa.a.aaaaa../......aaa.......',
  on:'................/......a.....a.../.....aa......a../....aba...a...a./.aaaaba....a..a./.abbbba....a..a./.abbbba....a..a./.aaaaba....a..a./....aba...a...a./.....aa......a../......a.....a...',
  off:'................/......a........./.....aa........./....aba..a...a../.aaaaba...a.a.../.abbbba....a..../.abbbba...a.a.../.aaaaba..a...a../....aba........./.....aa........./......a.........'
 };
 function icon(name){
  const rows=sprites[name].split('/');
  let out='<svg aria-hidden="true" class="sigil" viewBox="0 0 '+(16)+' '+rows.length+'" shape-rendering="crispEdges">';
  for(const [p,color] of Object.entries({a:'#ffe0a1',b:'#d69a57',c:'#d5b663',d:'#ac3c57',e:'#ff9289'})){
   let path='';
   rows.forEach((r,y)=>[...r].forEach((v,x)=>{if(v===p)path+='M'+x+' '+y+'h1v1h-1z'}));
   if(path)out+='<path fill="'+color+'" d="'+path+'"/>'
  }
  return out+'</svg>'
 }
 // Three stars above the original two-line wordmark.
 const crest=$('crest');
 crest.width=49;crest.height=12;
 const badge=crest.getContext('2d');
 for(const x of [1,19,37]){
  for(const [j,width] of [1,3,3,11,9,7,7,7,3,2].entries()){
   const y=j+(x===19?0:2);
   badge.fillStyle=j<4?'#ffebaa':j<7?'#ffcb62':'#ed9142';
   if(j<8)badge.fillRect(x+(11-width)/2,y,width,1);
   else for(const dx of [1,10-width])badge.fillRect(x+dx,y,width,1)
  }
 }
 const canvas=$('lights'),context=canvas.getContext('2d');
 const {abs,min,max,sin,cos,round,floor,hypot}=Math;
 const clamp=n=>max(0,min(n,1)),loop=(n,len)=>(n%len+len)%len;
 const navy='#28445d',trim='#eabb70';
 const dishes=['Roast duck','Wellfleet oysters','Goat cheese ravioli','Caprese salad','Grilled ribeye','Lobster with drawn butter','Fried calamari','Shrimp cocktail'];
 const compact=matchMedia('(max-aspect-ratio: 6/5)');
 let scene,dirty=true,lastPaint=-1,clock=0;
 const invalidate=()=>{lastPaint=-1;dirty=true;wakeGame()};
 if(typeof ResizeObserver==='function')new ResizeObserver(invalidate).observe(canvas);
 window.addEventListener('resize',invalidate);
 function onCanvas(brush,draw){
  // Never change the active game camera, even if a device rotates during setup.
  const prior=g;
  g=brush;g.imageSmoothingEnabled=false;
  try{draw()}finally{g=prior}
 }
 function layoutScene(width,height,landscape){
  // The room grows with the available space. A small screen gets fewer tables
  // instead of squeezing the actor sprites or cutting off a party.
  const ratio=width/height;
  const w=2*round((landscape?max(516,ratio*310):max(292,min(324,ratio*305),ratio*246))/2),h=round(w/ratio);
  const cx=w/2,rows=h>=294?3:2;
  const x=round(landscape?w*.15:max(64,w*.213));
  const entry=round(landscape?w*.232:w*.228);
  const bar=min(93,cx-entry-28),pass=w-entry;
  const first=h<315?101:109,last=h-(landscape?46:51);
  const tables=[];
  for(const side of [-1,1])for(let row=0;row<rows;row++){
   const y=round(first+row*(last-first)/(rows-1));
   const kind=side===-1?(rows===3&&row===1?'pair':'booth'):(row===1&&rows===3?'long':'pair');
   const t=tableAt([side===-1?x:w-x,y,kind],tables.length);
   t.side=side;t.row=row;
   t.aisle=side===-1?x+65:w-x-65;
   tables.push(t)
  }
  const bg=document.createElement('canvas');bg.width=w;bg.height=h;
  canvas.width=w;canvas.height=h;
  const scene={w,h,cx,entry,pass,bar,rows,x,landscape,tables,bg};
  onCanvas(bg.getContext('2d'),()=>drawRoom(scene));
  return scene
 }
 // Night windows, blue drapes, gilded columns and a backlit bottle wall.
 function skyline(a,b){
  const width=b-a;
  r(a,0,width,52,'#141125');
  r(a+2,3,width-4,44,'#243368');
  for(const [i,color] of ['#343e79','#494882','#685381','#ad6670','#ed8b62'].entries())
   r(a+2,13+i*5,width-4,5,color);
  for(let j=5;j<width-2;j+=9)r(a+j,5+(j*13%16),1,1,'#fff7cf');
  for(let j=1;j<width-6;j+=6){
   const h=7+((j*29+a)%17);
   r(a+j,46-h,6,h,'#242442');
   if(h>19)r(a+j+3,41-h,1,7,'#242442');
   for(let n=1;n<h-2;n+=4){
    r(a+j+1,46-h+n,2,2,n%3?gold:'#7197c2');
    if((n+j)%3)r(a+j+4,46-h+n,1,2,'#ffa661')
   }
  }
  for(let x=a+27;x<b-20;x+=27)r(x,2,2,46,'#171830');
  r(a,20,width,2,'#141a34');r(a,45,width,6,ink);r(a,45,width,2,trim);
  for(const side of [-1,1]){
   const x=side<0?a:b-9;
   r(x,0,9,45,'#102749');r(x+2,0,4,45,'#28557d');r(x+2,0,1,45,'#628cac');
   r(x,29,9,3,trim);r(x+3,30,4,1,ivory)
  }
  r(a,0,width,3,'#0b172f');r(a,2,width,1,trim)
 }
 function column(x){
  r(x-5,0,11,55,ink);r(x-3,0,7,52,'#a16b42');r(x-2,0,4,52,'#f9d9a0');r(x-1,0,1,52,ivory);
  for(const y of [1,5,46,51]){r(x-5,y,11,3,'#87432c');r(x-5,y,11,2,trim);r(x-4,y,5,1,ivory)}
 }
 function chandelier(x){
  r(x-1,0,3,14,ink);r(x,0,1,14,gold);
  for(let j=-2;j<=2;j++){
   const a=x+6*j,y=22-2*abs(j);
   r(a,13,1,y-12,trim);r(a-1,y-4,3,5,ivory);r(a-2,y+1,5,2,gold);
   r(a,y+3,1,3,trim);r(a,y+5,1,2,ivory);glow(a,y-3,13)
  }
  r(x-12,13,25,1,trim);oval(x,27,2,2,ivory);glow(x,19,27)
 }
 function backBar({cx,bar}){
  r(cx-bar,0,bar*2,53,ink);
  for(let j=0;j<3;j++){
   const y=j*13+1;
   r(cx-bar+2,y,bar*2-4,11,'#562c36');
   r(cx-bar+2,y+5,bar*2-4,6,'#9f4a37');
   for(let k=-floor((bar-5)/8);k<=floor((bar-5)/8);k++)bottle(cx+k*8,y+11,k+j+20);
   r(cx-bar,y+11,2*bar,3,'#803735');r(cx-bar,y+11,2*bar,1,'#ffad53')
  }
  for(const sign of [-1,1]){
   const x=cx+round(bar*.56)*sign;
   r(x-1,0,2,15,ink);r(x-4,11,9,3,'#9c5834');r(x-6,14,13,3,trim);
   r(x-4,17,9,2,ivory);glow(x,18,27)
  }
 }
 function counter(cx,bar){
  const x=cx-bar;
  r(x-1,38,bar*2+2,22,ink);r(x+1,39,bar*2-2,18,'#934636');
  const n=round(bar/11),step=(bar*2-4)/n;
  for(let i=0;i<n;i++){
   const a=x+3+round(step*i);
   r(a,43,floor(step)-2,13,'#bd7046');r(a+1,45,floor(step)-4,10,'#502837');
   r(a+2,45,floor(step)-7,1,'#7c3937')
  }
  r(x+1,56,bar*2-2,1,trim);r(x-1,38,bar*2+2,5,'#813a2b');
  r(x-1,38,bar*2+2,3,'#ee9c56');r(x,38,bar*2,1,ivory);
  for(const side of [-1,1]){
   const a=cx+side*(bar-11);
   bottle(a,39,2);bottle(a+6*side,39,3)
  }
 }
 function drawRoom(room){
  const {w,h,cx,x,entry,pass,bar,tables,rows}=room;
  const left=tables.slice(0,rows);
  r(0,0,w,h,ink);
  for(let j=0;j<h-48;j+=16)for(let i=0;i<=w+8;i+=16){
   const a=i+cx%16-16,b=j+51;
   r(a,b,16,16,(i+j)%32?'#332f42':'#3c374a');r(a,b,16,1,'#ffffff11');r(a,b,1,16,'#21132244');
   for(let k=-3;k<=3;k++)r(a-3+abs(k),b+k,7-abs(k)*2,1,'#967552');
   r(a-1,b-1,3,3,ink)
  }
  // Inlaid runners and the same medallion as Le Ciel's central aisle.
  carpet(cx-17,55,34,h-55,navy);
  for(let j=1;j<rows;j++){
   const mid=round((left[j-1].y+left[j].y)/2);
   if(left[j].y-left[j-1].y>=70)carpet(6,mid-9,w-12,18,navy)
  }
  floorMedallion(cx,round((left[0].y+left.at(-1).y)/2),navy);
  for(const t of tables){
   oval(t.x,t.y+9,54,32,'#1a102d4a');
   drawTable(t,3,navy)
  }
  for(const sx of [10,w-11]){
   for(let j=0;j<=rows;j++){
    const y=j===0?77:j===rows?left.at(-1).y+53:round((left[j-1].y+left[j].y)/2)+13;
    plant(sx,y);
    for(const a of [-6,0,5])oval(sx+a,y-20+a/2,2,2,ivory)
   }
  }
  r(0,0,w,53,'#15304c');r(0,50,w,6,ink);r(0,50,w,2,trim);
  skyline(1,entry-24);skyline(pass+24,w-1);
  if(cx-bar-entry>52){skyline(entry+23,cx-bar);skyline(cx+bar,pass-23)}
  else if(cx-bar-entry>36)for(const a of [entry+23,pass-35]){
   r(a,8,12,37,ink);r(a+1,9,10,34,'#255075');r(a+4,18,4,19,trim);
   r(a+2,16,8,10,trim);r(a+3,17,6,7,ivory);glow(a+6,21,26)
  }
  for(const a of [3,entry-24,cx-bar-3,cx+bar+3,pass+24,w-4])column(a);
  backBar(room);
  for(const a of [round((entry-23)/2),w-round((entry-23)/2)])chandelier(a);
  portal(entry,3);portal(pass,3,true);
  if(x>=89)for(const t of tables){
   const a=t.side<0?1:w-24,y=t.y-25;
   r(a,y,23,52,ink);r(a+2,y+2,19,48,'#572635');
   for(let k=0;k<4;k++){
    for(let j=0;j<3;j++)bottle(a+5+6*j,y+12+12*k,k+j);
    r(a+1,y+12+12*k,21,1,trim)
   }
  }
 }
 function length(points){
  let total=0;
  for(let i=1;i<points.length;i++)total+=hypot(points[i][0]-points[i-1][0],points[i][1]-points[i-1][1]);
  return total
 }
 function along(points,distance){
  let [x,y]=points[0],dir=0;
  for(let i=1;i<points.length;i++){
   const [a,b]=points[i],dx=a-x,dy=b-y,d=hypot(dx,dy);
   if(!d)continue;
   dir=abs(dx)>abs(dy)?Math.sign(dx):dy<0?2:0;
   if(distance<d){
    const u=clamp(distance/d);
    return {x:round(x+dx*u),y:round(y+dy*u),dir}
   }
   distance-=d;x=a;y=b
  }
  return {x,y,dir}
 }
 const opposite=d=>d===2?0:d===0?2:-d;
 function party(room,t,age,span,turn,time,people,doors){
  const {entry}=room;
  const aisle=room.landscape?t.aisle-t.side*30:room.cx,approach=t.y-34;
  const exit=age>span-7.15;
  // Back seats fill first. Near seats clear first on departure.
  const chairs=t.chairs.slice().sort((a,b)=>abs(b.x-aisle)-abs(a.x-aisle)||b.y-a.y);
  chairs.forEach(({x,y,side},j)=>{
   const look=(turn*11+7*j+t.i*5+3)%30;
   const path=t.row===0
    ?[[entry,43],[entry,approach],[x,approach],[x,y]]
    :[[entry,43],[entry,69],[aisle,69],[aisle,approach],[x,approach],[x,y]];
   const len=length(path);
   const d=(exit?span-age-1.4:age)-j*.46;
   if(d<0)return;
   const distance=d*max(76,len/4.15);
   if(distance<len){
    const pos=along(path,distance);
    const fade=clamp((pos.y-43)/10);
    if(pos.y<68)doors.entry=max(doors.entry,clamp((68-pos.y)/10));
    people.push({y:pos.y,draw(){
     g.globalAlpha=fade;
     person(pos.x,pos.y,look,exit?opposite(pos.dir):pos.dir,false,time+look,true);
     g.globalAlpha=1
    }});
   }else{
    people.push({y,draw(){
     drawSeated(x,y,look,-side);
     const sip=loop(time*1.2+look*.91,9);
     if(sip<1.8&&age>19&&age<span-7){
      const lift=round(5*min(1,sip*2,(1.8-sip)*2)),a=x-side*8,b=y-4-lift;
      r(a-1,b,3,2,ivory);r(a,b-4,1,5,ivory);r(a-2,b-5,5,3,'#f6d9ab');r(a-1,b-4,3,2,'#ab2640')
     }
    }})
   }
  })
 }
 function host(room,t,age,time,people){
  const x=room.entry-32;
  const dest=t.aisle-t.side*3;
  const line=[[x,52],[x,75],[dest,75],[dest,t.y-18]];
  const total=length(line),d=age;
  const walk=min(2.87,total/85),back=d>walk+2.16;
  const u=clamp(back?1-(d-walk-2.16)/walk:d/walk);
  const pos=along(line,total*u);
  people.push({y:pos.y,draw(){
   hostSprite(pos.x,pos.y,0,u===0?0:u===1?t.side:back?opposite(pos.dir):pos.dir,time,u>0&&u<1)
  }});
  people.push({y:57,draw:()=>hostDesk(x)})
 }
 function service(room,t,age,span,turn,time,people,doors){
  const {pass}=room;
  const landing=t.y+38;
  const lane=room.landscape?t.aisle-12*t.side:room.cx+(t.row===0?-17:17);
  const route=t.row===0&&t.side===1
   ?[[pass,43],[pass,73],[t.x-t.side*6,73]]
   :[[pass,43],[pass,73],[lane,73],[lane,landing],[t.x-t.side*6,landing]];
  const len=length(route),travel=min(3.12,max(2.25,len/83));
  const arrive=12.35,delay=.32,wait=t.chairs.length*delay+.33;
  const plates=t.chairs.map((_,j)=>dishes[(turn*2+t.i+j)%dishes.length]);
  for(let j=0;j<plates.length;j++){
   if(age<arrive+(j+1)*delay||age>span-7.2)continue;
   const [a,b]=plateSpot(t,j);
   g.drawImage(dishSprite(plates[j]),a-8,b-6)
  }
  const back=age>arrive+wait;
  const d=back?age-arrive-wait:arrive-age;
  if(d>travel)return;
  const pos=along(route,len*(1-clamp(d/travel)));
  if(pos.y<68)doors.kitchen=max(doors.kitchen,clamp((68-pos.y)/10));
  const {x,y}=pos,facing=back?opposite(pos.dir):pos.dir;
  people.push({y,draw(){
   g.globalAlpha=clamp((y-43)/10);
   serverSprite(x,y,[4,1,0,3,2][t.i%5],facing,time,d>0);
   const idx=max(0,floor((age-arrive)/delay));
   if(!back&&idx<plates.length){
    const [a,b]=plateSpot(t,idx),k=clamp((age-arrive-idx*delay)/delay);
    const u=round(x+(facing===-1?-12:12));
    if(k===0)oval(u,y-7,10,5,ink);
    g.drawImage(dishSprite(plates[idx]),round(u+(a-u)*k)-8,round(y-9+(b-y+9)*k)-6)
   }
   g.globalAlpha=1
  }})
 }
 function somm(room,stops,time,people){
  const i=floor(loop(time,stops.length*8)/8),beat=loop(time,8);
  const a=stops[i],b=stops[(i+1)%stops.length];
  const spot=t=>[t.x-t.side*59,t.y+29];
  const gate=t=>[t.aisle,t.y+29];
  const cross=a.side!==b.side;
  const lane=a.row===0?84:room.h-14;
  const path=cross?[spot(a),gate(a),[a.aisle,lane],[b.aisle,lane],gate(b),spot(b)]:[spot(a),gate(a),gate(b),spot(b)];
  const len=length(path),duration=min(5.3,max(2.9,len/42)),hold=8-duration;
  const stride=len*clamp((beat-hold)/duration);
  const {x,y,dir}=along(path,stride);
  const facing=stride?dir:a.side;
  glow(x,y-15,28);
  people.push({y,draw(){
   person(x,y,0,facing,true,time,stride>0,false,stride);
   const pour=clamp(min(beat-.4,hold-.3-beat)*2);
   const side=facing===-1?-1:1;
   if(!stride&&pour>.25){
    const ax=x+side*23;
    r(ax-1,y-4,4,1,ivory);r(ax,y-7,1,4,ivory);r(ax-2,y-9,5,3,'#f9dab8');
    if(pour>.92){r(ax,y-12,1,4,'#ed526a');r(ax-1,y-8,3,2,'#9b2247')}
    r(x+(side<0?-11:6),y-10,6,4,ivory)
   }
   g.save();g.translate(x+side*9,y-3-round(pour*9));g.scale(side,1);
   g.rotate(pour*1.62);g.scale(1.3,1.4);bottle(0,0,2);g.restore()
  }})
 }
 function drawDinner(room,time){
  const {cx,bar,tables,rows,entry,pass}=room;
  g.drawImage(room.bg,0,0);
  const bartender=round(cx+bar*.34*sin(.91*time));
  person(bartender,44,4,cos(.91*time)>.8?1:cos(.91*time)<-.8?-1:0,false,time,abs(cos(.91*time))>.45);
  counter(cx,bar);
  const people=[],doors={kitchen:0,entry:0};
  const stops=[...tables.slice(0,rows),...tables.slice(rows).reverse()];
  const span=stops.length*8;
  let escort;
  // Two courses per party. Stagger arrivals so the center aisle stays open.
  stops.forEach((t,i)=>{
   const local=time+18.9-i*8;
   const age=loop(local,span),turn=floor(local/span)+10;
   const dining=local+(i%2)*span;
   const visit=loop(dining,span*2);
   party(room,t,visit,span*2,floor(dining/(2*span))+10,time,people,doors);
   service(room,t,age,span,turn,time,people,doors);
   const flicker=sin(time*4+t.i)+cos(time*6+t.x);
   glow(t.x,t.y-11,16+flicker);
   const greeting=loop(visit+1.05,span*2);
   if(greeting<8)escort={t,greeting}
  });
  host(room,escort?.t??tables[0],escort?.greeting??9,time,people);
  if(doors.kitchen)portal(pass,3,true,doors.kitchen);
  if(doors.entry)portal(entry,3,false,doors.entry);
  somm(room,stops,time,people);
  people.sort((a,b)=>a.y-b.y).forEach(p=>p.draw());
 }
 function paint(now){
  const still=document.body.classList.contains('still');
  if(!dirty&&lastPaint>=0&&(still||now-lastPaint<33))return;
  if(dirty){
   const w=canvas.clientWidth,h=canvas.clientHeight,landscape=!compact.matches;
   if(!w||!h)return;
   if(!scene||w!==scene.width||h!==scene.height||scene.landscape!==landscape){
    scene=layoutScene(w,h,landscape);scene.width=w;scene.height=h
   }
   dirty=false
  }
  if(lastPaint>=0&&!still)clock+=min(.15,(now-lastPaint)/1000);
  lastPaint=now;
  onCanvas(context,()=>drawDinner(scene,still ? 1.1 : clock))
 }
 return {icon,paint,invalidate}
})();
;
/* restaurants.js */
// Portrait scenes use the same pixels and furniture as the dining simulation.
// The static layer is composed once, including the directional lighting.
function portraitRestaurant(level){
 const spec=tallRooms[level],{width:w,height:h,entry,wall:dy}=spec;
 const cx=w/2,base=54+dy,pass=w-entry,rows=seats(level);
 const bg=document.createElement('canvas');bg.width=w;bg.height=h;
 const prior=g;g=bg.getContext('2d');g.imageSmoothingEnabled=false;
 const {abs,round,sin,cos,floor}=Math;
 const noir='#1b1426',cream='#fff1bf',brass=['#d89050','#d5ac68','#dd9c57','#e5b969'][level],
  cloth=['#983437','#1f5851','#682239','#1d4063'][level],
  highlight=['#d35441','#45a082','#b34869','#35649a'][level],
  shade=['#55202c','#103237','#371d35','#181e39'][level],
  wood=['#70322a','#5d382c','#552833','#372338'][level];
 function pool(x,y,a,b,color){
  g.save();g.translate(x,y);g.scale(a,b);
  const light=g.createRadialGradient(0,0,0,0,0,1);
  light.addColorStop(0,color);light.addColorStop(1,color.slice(0,7)+'00');
  g.fillStyle=light;g.fillRect(-1,-1,2,2);g.restore()
 }
 function diamond(x,y,rx,ry,c){
  for(let j=-ry;j<=ry;j++){const n=round((ry-abs(j))*rx/ry);r(x-n,y+j,n*2+1,1,c)}
 }
 function star(x,y,c){r(x-2,y,5,1,c);r(x,y-2,1,5,c);r(x,y,1,1,cream)}
 function bloom(x,y,kind=0){
  const [dark,light]=[['#9c2538','#ff7959'],['#f4995f','#fff6bc'],['#d7457d','#ffa9a1'],['#d6bc92','#fffae4']][kind];
  r(x-2,y-1,5,3,dark);r(x-1,y-2,3,4,light);r(x-2,y-1,5,1,light);r(x,y,1,1,gold)
 }
 function foliage(x,y,n=12){
  for(let j=0;j<n;j++){
   const a=x+round(cos(j*2.4)*(5+j%6)),b=y+round(sin(j*2.4)*6);
   oval(a,b,4,3,'#122b2a');oval(a,b-1,3,3,j%3?'#2e5c3a':'#42834b');
   r(a-2,b-3,3,1,j%3?'#639049':'#a2b559');r(a-1,b-2,1,2,'#94b952')
  }
  if(level||n>=13)for(const j of [-5,1,6])bloom(x+j,y-3+abs(j)%3,level)
 }
 function jardiniere(x,y,large=false){
  oval(x,y+2,13,4,'#170f2366');
  r(x-7,y-10,15,11,noir);r(x-6,y-10,13,10,wood);r(x-4,y-10,4,9,'#b3653d');
  r(x-6,y-2,13,1,brass);r(x-9,y-12,19,4,noir);r(x-8,y-11,17,2,brass);
  if(large){r(x-1,y-28,3,18,wood);foliage(x,y-28,16)}
  foliage(x,y-16,13)
 }
 function boards(){
  const planks=['#8b412e','#974b34','#a65337','#90402e','#a15137','#9b4930'];
  for(let y=base-4,j=1;y<h;y+=9,j++){
   for(let x=-((j*17)%54),i=0;x<w;x+=54,i++){
    const k=i*19+j*23+i*j*13;
    r(x,y,54,9,'#572833');r(x,y,53,8,planks[k%6]);
    r(x,y,53,1,'#e9935a88');r(x,y+7,53,1,'#5c202644');
    r(x+4+k%19,y+3,18+k%9,1,'#e8966133');r(x+k%27,y+5,17,1,'#4c132125');
    r(x+2,y+3,1,1,'#642325');r(x+50,y+4,1,1,'#81342d')
   }
  }
 }
 function tiles(){
  const step=level===1?16:20;
  for(let j=0,y=base-4;y<h;y+=step,j++)for(let i=0,x=cx-step*Math.ceil(cx/step);x<w;x+=step,i++){
   const alt=(i+j)%2;
   const colors=level===1?['#b88758','#ce9c6c']:level===2?['#754032','#8b4839']:['#302a40','#393449'];
   r(x,y,step,step,colors[alt]);r(x,y,step,1,'#ffffff18');r(x,y,1,step,'#220e202f');
   if(level===2){
    for(let n=0;n<step;n+=5){
     r(x+(alt?n:0),y+(alt?0:n),alt?1:step,alt?step:1,'#42172565');
     r(x+(alt?n+1:0),y+(alt?0:n+1),alt?1:step,alt?step:1,'#ed9e5f44')
    }
   }else if(level===3){
    diamond(x,y,4,4,'#88714e');diamond(x,y,2,2,'#20182c');r(x,y,1,1,brass);
    if((i+j*4)%7===0)for(let a=0;a<12;a+=2)r(x+2+a,y+13-a/2,3,1,'#c0b6e913')
   }else{
    diamond(x,y,3,3,'#855540');diamond(x,y,2,2,'#504032');r(x,y,1,1,'#e8c080');
    r(x+2,y+2,step-3,1,'#fff3b825');r(x+2,y+3,1,step-4,'#fff3b822')
   }
  }
 }
 function runner(x,y,width,height,vertical){
  r(x-1,y-1,width+2,height+3,'#220f1e77');
  r(x,y,width,height,shade);r(x+1,y+1,width-2,height-2,brass);r(x+2,y+2,width-4,height-4,cloth);
  const n=vertical?height:width,d=vertical?width:height;
  for(let j=4;j<n-3;j+=6)for(const a of [4,d-5]){
   const u=x+(vertical?a:j),v=y+(vertical?j:a);
   r(u,v,1,1,gold);r(u+(vertical?0:2),v+(vertical?2:0),1,1,'#ecc09399')
  }
  for(let j=12;j<n-7;j+=14){
   const a=round(d/2),u=x+(vertical?a:j),v=y+(vertical?j:a);
   diamond(u,v,5,4,highlight+'98');diamond(u,v,3,2,cloth);r(u,v,1,1,brass)
  }
 }
 function rosette(x,y,scale){
  g.save();g.translate(x,y);g.scale(scale,scale);
  diamond(0,0,29,25,shade);diamond(0,0,27,23,brass);diamond(0,0,25,21,cloth);
  diamond(0,0,21,18,highlight);diamond(0,0,20,17,shade);
  for(let j=0;j<8;j++){
   const a=round(cos(j*Math.PI/4)*10),b=round(sin(j*Math.PI/4)*9);
   diamond(a,b,j%2?2:3,j%2?2:3,brass)
  }
  oval(0,0,7,6,brass);oval(0,0,6,5,cloth);star(0,0,cream);
  g.restore()
 }
 function flooring(){
  if(!level)boards();else tiles();
  const start=base-2;
  if(!level){
   // Burgundy runner, framed parquet bays and a little mosaic at the cross aisle.
   for(const x of [9,153])for(const y of [102,235]){
    r(x,y,102,90,'#59213088');r(x+1,y+1,100,88,'#d2844988');r(x+3,y+3,96,84,'#69202c');
    r(x+5,y+5,92,80,'#8e3633');r(x+6,y+6,90,78,'#7e272d');
    for(let j=9;j<100;j+=9)for(let d of [9,80])diamond(x+j,y+d,2,2,'#d87f4c')
   }
   runner(cx-16,start,32,h-start,true);
   for(const y of [111,212,315])rosette(cx,y,y===212?.98:.52)
  }else if(level===1){
   runner(cx-19,start,38,h-start,true);
   for(const y of [172,258,344]){runner(12,y-8,w-24,16,false);rosette(cx,y,.8)}
  }else if(level===2){
   for(const x of [128,256])runner(x-11,start,22,h-start,true);
   for(const y of [200,312,424]){runner(6,y-11,w-12,22,false);rosette(cx,y,.95)}
   for(const x of [128,256])for(const y of [200,312,424])rosette(x,y,.56)
  }else{
   for(const x of [136,272])runner(x-11,start,22,h-start,true);
   for(const y of [174,344,520])runner(4,y-9,w-8,18,false);
   for(const y of [300,476]){
    runner(cx-17,y-49,34,98,true);
    for(const x of [136,204,272])floorMedallion(x,y,'#244867')
   }
  }
  for(const side of [0,1]){
   const x=side?w-7:0;
   r(x,base,7,h,shade);r(x+2,base,3,h,wood);r(x+3,base,1,h,brass);
   for(let j=0;j<28;j++)r(side?w-1-j:j,base,1,h,'rgba(13,6,28,'+(.42*(1-j/28))+')')
  }
  for(let j=0;j<18;j++)r(0,base+j,w,1,'rgba(28,7,15,'+(.5*(1-j/18))+')')
 }
 function windowPane(x,n){
  const bottom=base-11;
  r(x,2,n,bottom,ink);r(x+2,4,n-4,bottom-6,'#253259');
  const hues=level===1?['#495480','#8b7a94','#eb9b76','#efb97d']:['#323061','#514076','#974e76','#ef875f'];
  for(let j=0;j<4;j++)r(x+2,bottom-37+j*6,n-4,7,hues[j]);
  for(let j=0;j<11;j++)r(x+3+(j*17)%(n-6),5+(j*7)%13,1,1,ivory);
  if(x>w/2)oval(x+floor(n*.65),bottom-32,4,4,cream);
  if(level===1){
   for(let i=2;i<n-2;i++){
    const a=round(sin(i*.13)*5+cos(i*.32)*2);
    r(x+i,bottom-18+a,1,17-a,'#455073');r(x+i,bottom-14-a/2,1,9,'#223f49')
   }
   r(x+2,bottom-11,n-4,10,'#537e91');
   for(let j=0;j<20;j++)r(x+3+(j*13)%(n-10),bottom-10+j%8,5,1,j%3?'#a7c3bf':'#ffba7e')
  }else for(let i=2;i<n-6;i+=5){
   const d=7+(i*17+x)%17;
   r(x+i,bottom-d,6,d,'#201f38');
   for(let j=1;j<d-3;j+=4){r(x+i+1,bottom-d+j,2,2,j%3?'#ffbc79':'#566394');r(x+i+4,bottom-d+j,1,1,gold)}
  }
  r(x+floor(n/2),3,2,bottom-3,ink);r(x,bottom-25,n,2,ink);
  if(!level){
   for(let a=0;a<n;a+=7){
    const c=a%2?'#c63638':'#ffdda5';
    r(x+a,1,7,15,c);r(x+a,3,7,2,'#ffedb742');oval(x+a+3,16,3,3,c);r(x+a,14,7,2,'#27102a44')
   }
  }else{
   for(const a of [x,x+n-8]){
    r(a,0,8,bottom,shade);r(a+2,0,4,bottom,cloth);r(a+4,0,1,bottom,highlight);
    r(a,round(bottom*.64),8,3,brass)
   }
  }
  r(x-1,bottom,n+2,5,ink);r(x,bottom,n,2,brass);
  if(level<2){for(let j=10;j<n-4;j+=13)foliage(x+j,bottom+2,8)}
 }
 function chandelier(x,y,grand){
  r(x-1,0,2,y,ink);r(x,0,1,y,brass);
  if(!grand){
   r(x-3,y-4,7,4,wood);r(x-6,y,13,5,'#aa5232');r(x-8,y+3,17,2,brass);
   r(x-6,y+5,13,2,cream);oval(x,y+7,3,2,'#fffad0');r(x-4,y,2,3,'#ffbb64')
  }else{
   for(let j=-2;j<=2;j++){
    const a=x+j*6,b=y+6-abs(j)*3;
    r(a,y-5,1,b-y+10,brass);r(a-1,b-6,3,6,ivory);r(a-2,b,5,2,gold);r(a,b+4,1,3,cream);
    glow(a,b-2,14)
   }
   r(x-13,y-6,27,2,brass);oval(x,y+11,2,3,gold)
  }
  glow(x,y+5,26)
 }
 function panel(x,y,n,height){
  r(x,y,n,height,noir);r(x+1,y+1,n-2,height-3,wood);
  r(x+3,y+3,n-6,height-7,brass);r(x+4,y+4,n-8,height-9,wood);
  r(x+6,y+5,n-12,1,'#ffa95b55');r(x+4,y+height-5,n-8,1,'#331423');
  r(x+1,y+height-2,n-2,2,'#42202b')
 }
 function bottles(x,y,n,row){
  r(x,y,n,13,ink);r(x+1,y+1,n-2,11,'#6e3831');r(x+1,y+6,n-2,6,'#b45936');
  for(let j=5,k=0;j<n-4;j+=7,k++)bottle(x+j,y+12,k+row);
  r(x,y+12,n,3,wood);r(x,y+12,n,1,'#f0b262')
 }
 function barWall(){
  const left=entry+22,right=pass-22,n=right-left;
  const dark=base-20;
  r(0,0,w,base,wood);r(0,base-7,w,8,noir);r(0,base-7,w,2,brass);
  if(!level)for(let y=0;y<base-7;y+=6)for(let x=y%12?-6:0;x<w;x+=13){
   r(x,y,12,5,'#af5139');r(x,y,12,1,'#d17247')
  }
  for(const a of [2,pass+23])windowPane(a,entry-25);
  for(const x of [3,entry-23,left,right,pass+23,w-4]){
   r(x-3,0,7,base,noir);r(x-2,2,5,base-4,level===3?'#eed7a9':wood);r(x-1,4,1,base-6,brass);
   for(const y of [2,6,base-6])r(x-4,y,9,2,brass)
  }
  r(left,1,n,base-4,noir);
  for(let j=0;j<3;j++)bottles(left+2,dark-11-13*j,n-4,j);
  if(!level){
   r(cx-36,3,73,21,ink);r(cx-35,4,71,19,brass);r(cx-33,5,67,16,'#6e2830');
   const text=[[14,9,14,9,14],[7,2,2,2,7],[15,8,15,1,15],[15,6,6,6,6],[14,9,14,10,9],[6,9,9,9,6]];
   text.forEach((letter,i)=>letter.forEach((bits,y)=>{for(let j=0;j<4;j++)if(bits&(8>>j))r(cx-28+i*10+2*j,8+2*y,2,2,cream)}));
   for(const x of [entry,pass]){r(x-20,2,40,18,'#7f3428');r(x-18,4,36,14,ink);r(x-16,5,32,12,'#3d6257');
    for(const off of [-8,0,8]){r(x+off-1,6,2,11,'#243033');r(x+off+2,8,3,1,'#729984')}}
  }else if(dark>39){
   r(left+1,1,n-2,dark-38,shade);
   for(let i=-level+1;i<level;i+=2)star(cx+8*i,round((dark-38)/2),gold)
  }
  for(const a of [left+12,right-12])chandelier(a,level===0?24:13,false);
  if(level>=2){
   for(const a of [round((entry-24)/2),w-round((entry-24)/2)])chandelier(a,20,true);
   if(level===3)chandelier(cx,15,true)
  }
  person(cx,dark+6,level?4:2,0);
  for(const x of [left, right-5])r(x,0,5,base-6,wood);
  const cols=round(n/22);
  for(let j=0;j<cols;j++)panel(left+round(j*n/cols),dark+3,round(n/cols)+1,19);
  r(left-1,dark,n+2,7,ink);r(left,dark+1,n,4,'#c36736');r(left,dark+1,n,1,ivory);r(left,dark+4,n,1,brass);
  for(const a of [left+10,right-16]){
   bottle(a,dark+1,0);bottle(a+6,dark+1,1);
   glow(a,dark-5,17)
  }
  if(!level){
   r(cx+11,dark-11,22,12,ink);r(cx+12,dark-10,20,5,'#c3c3ad');r(cx+16,dark-4,4,4,cream);
   r(cx+24,dark-4,4,4,cream);r(cx+14,dark-9,2,2,'#ef713f')
  }
  portal(entry,level,false,0,dy);portal(pass,level,true,0,dy);
  for(const x of [entry,pass,cx])pool(x,base+4,33,16,'#ffae492a');
  for(let i=0;i<6;i++)r(0,i,w,1,'rgba(17,9,20,'+(.55-i*.09)+')')
 }
 function lamp(x,y){
  oval(x,y,7,3,noir);oval(x,y-1,6,2,brass);r(x-1,y-17,3,16,'#a76b3d');r(x,y-15,1,14,gold);
  r(x-6,y-24,13,11,ink);r(x-5,y-23,11,9,brass);r(x-4,y-22,9,7,cream);
  r(x-2,y-23,4,8,'#fffecc');r(x-7,y-15,15,2,brass);r(x,y-25,1,2,gold);glow(x,y-17,29)
 }
 function ends(){
  if(!level){
   // A short banquette beyond the aisle, with two lamps on the wine cabinets.
   for(const side of [-1,1]){
    const left=side<0?0:w-108;
    const x=side<0?13:w-14;
    panel(x-12,195,25,41);bottles(x-10,197,21,1);bottles(x-10,211,21,2);
    lamp(x,198);
    for(const y of [144,280]){
     r(x-7,y-31,15,65,ink);r(x-6,y-30,13,61,'#72232b');
     for(let j=-28;j<30;j+=8){
      r(x-4,y+j,8,7,'#c84738');r(x-3,y+j,6,2,'#e76c40');r(x,y+j+4,1,1,gold)
     }
    }
    for(const y of [110,255,334])jardiniere(x,y);
    r(left,h-48,108,51,ink);r(left,h-47,108,4,brass);
    for(let j=0;j<6;j++){
     const a=left+3+j*17;
     r(a,h-43,16,19,cloth);r(a+1,h-43,15,3,highlight);
     r(a+7,h-35,2,2,brass);r(a,h-27,16,4,'#67242b')
    }
    r(left,h-26,108,7,'#df9451');r(left,h-25,108,2,'#ffe2a1');
    for(let j=0;j<4;j++)panel(left+27*j,h-20,27,22);
    const a=side<0?91:w-91;
    lamp(a,h-24);bottle(a+side*14,h-24,0);bottle(a+side*20,h-24,1);
    for(let j=0;j<3;j++)foliage(x-side*16*j,h-24,15)
   }
  }else{
   const ends=level===1?[98,185,271,357,432]:level===2?[107,213,325,437,538]:[99,187,273,357,445,533,605];
   for(const x of [12,w-13])for(let i=0;i<ends.length;i++){
    const y=ends[i];
    if(i%2)lamp(x,y);else jardiniere(x,y,level===2)
   }
   if(level===2)for(const a of [0,w-154]){
    r(a,h-38,154,38,noir);r(a,h-37,154,3,brass);
    for(let j=0;j<6;j++)panel(a+1+25*j,h-33,26,34);
    for(let j=0;j<8;j++)foliage(a+13+18*j,h-35,14);
    for(const x of [a+24,a+129])lamp(x,h-32)
   }
   if(level!==2)for(const a of [0,cx+32]){
    r(a,h-15,cx-32,15,noir);r(a,h-14,cx-32,1,brass);
    r(a,h-12,cx-32,10,cloth);r(a,h-10,cx-32,1,highlight);
    for(let j=7;j<cx-34;j+=10)r(a+j,h-7,2,2,brass)
   }
  }
  for(let i=0;i<12;i++)r(0,h-i-1,w,1,'rgba(13,6,30,'+(.52-i*.043)+')')
 }
 try{
  r(0,0,w,h,noir);flooring();barWall();
  for(const t of rows){
   const {x,y}=t;
   pool(x,y+8,64,43,'#230d1f88');
   oval(x,y+8,49,t.chairs.length===4?30:24,'#1d12232a');
   drawTable(t,level,cloth);
   if(!level)for(const side of [-1,1]){
    const a=x+side*36;
    if(t.kind!=='pair')continue;
    oval(a,y+2,9,9,cloth);r(a-5,y-5,11,2,highlight);
    r(a+side*8-1,y-8,3,17,brass);r(a,y,2,2,brass)
   }
   pool(x,y-6,42,31,'#ffba5025')
  }
  ends()
 }finally{g=prior}
 return bg
}
;
/* art.js */
const ctx=$('art').getContext('2d');
let g=ctx;
function r(x,y,w,h,c){g.fillStyle=c;g.fillRect(Math.round(x),Math.round(y),w,h)}
function oval(x,y,w,h,c){for(let j=-h;j<=h;j++){let a=Math.round(w*Math.sqrt(1-j*j/(h+.5)**2));r(x-a,y+j,2*a+1,1,c)}}
const ink='#291b29',gold='#faca77',ivory='#fff0c7';
function glow(x,y,size){let grad=g.createRadialGradient(x,y,1,x,y,size);grad.addColorStop(0,'#ffb34455');grad.addColorStop(1,'#ff972700');g.fillStyle=grad;g.fillRect(x-size,y-size,size*2,size*2)}
function plant(x,y){oval(x,y,10,4,'#32182870');r(x-6,y-10,12,10,'#572938');r(x-5,y-10,7,9,'#a6513c');r(x-7,y-11,14,3,'#e59256');for(let i=0;i<9;i++){let a=i*4;let dx=Math.round(Math.cos(a)*7),dy=Math.round(Math.sin(a)*6);r(x+dx-3,y+dy-20,7,8,'#183535');r(x+dx-2,y+dy-21,5,7,i%2?'#347152':'#448550');r(x+dx-2,y+dy-21,3,2,'#94b960')}}
function bottle(x,y,i){let c=['#435e42','#873241','#24524b','#b2733d'][i%4];r(x-1,y-10,2,5,c);r(x-2,y-7,5,7,c);r(x-1,y-10,2,1,gold);r(x-2,y-5,5,3,i%3?ivory:'#e4a667');r(x-1,y-6,1,5,'#ffffff55')}
function markerOffset(seconds){return document.body.classList.contains("still")?0:Math.round(Math.sin(seconds*4)*1.5)}
function guestPalette(i){return {hair:['#4d2730','#ce7436','#271d2a','#75402f','#e9bb6d','#c5b0a1'][i%6],skin:['#f7bf89','#ae6649','#e8a06a','#874731','#ffcea2'][i%5],shirt:['#3d7a72','#a34b55','#46527c','#ba783e','#77496a','#4f6b47'][i%6]}}
function sommelierStep(stride){
 return Math.round(Math.sin((stride??player.stride??0)*Math.PI/18)*2)
}
function person(x,y,i,dir,hero=false,t=0,moving=false,seated=false,stride){
const look=hero?uniform():null;
const palette=guestPalette(i),hair=hero?look.hair.color:palette.hair,skin=hero?look.skin.color:palette.skin,shirt=hero?jacketFabric(look).color:palette.shirt;
const stepping=hero&&stride==null?walking:moving;
const walk=stepping?(hero?sommelierStep(stride):Math.round(Math.sin(t*16)*2)):0;
function b(a,d,w,h,c){r(x+a,y+d,w,h,c)}
if(seated){y+=3;b(-6,-6,12,4,ink)}else{oval(x,y,9,3,'#32172977');b(-5,-5+walk,4,6,ink);b(1,-5-walk,4,6,ink)}
if(hero?Math.abs(walk)===2:walk)y--;b(-7,-13,14,10,ink);b(-6,-12,12,8,shirt);b(-8,-11-walk,3,7,hero?ivory:shirt);b(5,-11+walk,3,7,hero?ivory:shirt);b(-8,-5-walk,3,3,skin);b(5,-5+walk,3,3,skin);
if(hero)floorUniform(b,look,dir,walk);
b(-7,-22,14,10,ink);b(-5,-24,10,13,ink);b(-6,-21,12,9,skin);b(-4,-13,8,2,skin);b(-6,-22,12,5,hair);b(-4,-23,8,2,hair);b(-5,-22,6,1,'#ffffff33');
if(dir===2)b(-6,-18,12,6,hair);else{b(-6,-18,dir===1?5:2,4,hair);b(dir===-1?1:4,-18,dir===-1?5:2,4,hair);for(let j of [-3,2])b(j+dir*2,-16,2,2,ink);b(-1+dir*2,-12,2,1,'#9a4c41')}
if(hero){floorHair(b,look,dir);let h=markerOffset(t);b(-5,-33+h,10,3,ink);b(-4,-32+h,8,2,gold);b(-3,-30+h,6,2,gold);b(-1,-28+h,2,2,gold)}
}
function cafe(){
for(let y=0;y<50;y+=6)for(let x=-8+(y%12?8:0);x<480;x+=16)r(x,y,15,5,['#b85a40','#9e493a','#c36b49','#a8553b'][Math.abs(x/8+y)%4]);
r(0,46,480,8,'#532d2a');r(0,47,480,2,'#b36c45');
for(let x of [21,363]){
r(x,6,96,38,ink);r(x+3,8,90,33,'#80aaac');
for(let j=0;j<9;j++){let a=x+3+10*j,h=8+j*7%15;r(a,41-h,10,h,'#425761');r(a+3,44-h,3,3,'#ffd58a')}
for(let j=1;j<4;j++)r(x+24*j-1,9,3,33,'#513533');
r(x-2,41,100,3,'#e6ac74');
for(let j=0;j<10;j++){let a=x-2+j*10,c=j%2?'#b63735':'#ffebbd';r(a,0,10,12,c);oval(a+5,11,4,3,c);r(a,9,10,2,'#62272b44')}
}
r(193,3,94,18,'#532b26');r(195,5,90,14,'#ffe6ad');g.fillStyle='#8a3029';g.font='bold 11px monospace';g.fillText('B I S T R O',204,16);
for(let x of [188,280]){r(x,36,12,4,ink);for(let j=0;j<3;j++)bottle(x+j*6,37,j)}
r(210,24,28,15,ink);r(211,25,26,5,'#bfc2ae');r(214,31,3,8,'#979484');r(229,31,3,8,'#979484');r(220,34,7,5,ivory);
person(258,47,2,0);
r(180,38,120,18,'#502929');for(let x=183;x<299;x+=7)r(x,43,6,11,'#985037');r(179,38,122,5,'#da9052');r(179,38,122,1,'#f7c581');
for(let x of [35,401]){
r(x,85,44,122,'#562c29');r(x+2,87,40,117,'#843432');
for(let j=0;j<8;j++){r(x+5,89+j*14,34,12,'#b84b3c');r(x+6,89+j*14,31,2,'#e1714e')}
r(x+(x<100?3:29),86,12,117,'#762c31');r(x+(x<100?5:31),87,8,114,'#a23933')
plant(x+22,83);plant(x+22,224)
}
}
function fourTop(t,star){
 const {x,y,kind}=t;
 const velvet=['#983430','#18463b','#661f43','#162d51'][star],light=['#cf5748','#398064','#ad4872','#385881'][star];
 const edge=star===3?'#f4ce78':star===2?'#cf9560':'#804731';
 oval(x,y+8,48,29,'#25142577');
 for(const side of [-1,1]){
  const a=x+36*side;
  if(kind==='booth'){
   // Two padded benches with rolled ends, a tufted back and brass piping.
   r(a-11,y-27,23,56,ink);r(a-10,y-26,21,52,edge);
   r(a-9,y-25,19,50,velvet);
   for(const k of [-1,1]){
    const b=y+k*12;
    r(a-9,b-11,19,22,light);r(a-8,b-9,17,20,velvet);
    r(a-7,b-9,15,2,'#ffffff22');
    for(const m of [-5,5])r(a+m,b,1,2,light)
   }
   const back=a+side*10;
   r(back-5,y-29,11,56,ink);r(back-4,y-28,9,54,edge);
   for(let k=-27;k<25;k+=6){r(back-3,y+k,7,5,velvet);r(back-2,y+k,5,2,light);if(star>1)r(back,y+k+3,1,1,gold)}
   for(const k of [-26,24]){oval(back,y+k,5,4,ink);oval(back,y+k,4,3,light);r(back-2,y+k-1,5,1,edge)}
  }else{
   for(const k of [-12,12]){
    oval(a,y+k+4,11,10,ink);oval(a,y+k+2,10,10,edge);oval(a,y+k+2,9,9,velvet);
    r(a+side*8-2,y+k-6,5,16,light);r(a+side*8,y+k-6,1,16,edge)
   }
  }
 }
 r(x-27,y-24,55,54,ink);r(x-26,y-23,53,50,edge);
 r(x-25,y-22,51,47,['#f6d19a','#9c5737','#ffe5bf','#fff8e4'][star]);
 if(!star){
  for(let u=-24;u<24;u+=6)for(let v=-21;v<21;v+=6)if((u+v+45)%12===0)r(x+u,y+v,6,6,'#d96551')
 }else if(star===1){
  for(let a=-20;a<24;a+=7)r(x-25,y+a,51,1,'#7c402a')
  for(let j of [-1,1])r(x+15*j-9,y-21,19,44,'#f9db9e')
 }
 r(x-6,y-22,13,47,velvet);r(x-5,y-22,1,47,edge);r(x+5,y-22,1,47,edge);
 for(const side of [-1,1])for(const off of [-11,11]){
  const a=x+side*16,b=y+off;
  oval(a,b+1,7,6,edge);oval(a,b,6,6,'#fffdf0');oval(a,b,4,4,'#ded5b9');oval(a,b,3,3,'#fffdf0');
  r(a-4,b+8,9,1,star===3?'#c0913d':'#958470');
  r(a-2,b-9,5,3,'#b27a63');r(a-1,b-8,3,2,'#7a293c')
 }
 if(star<2){bottle(x,y+4,t.i);return}
 for(let j of [-1,1]){
  r(x-1,y+j*14,3,5,edge);oval(x,y+j*14-2,1,2,'#ffffdd');
  if(star===3)glow(x,y+j*14-2,12)
 }
 oval(x,y,5,5,'#36654c');
 for(let a of [-3,0,3])oval(x+a,y-Math.abs(a),2,2,star===3?'#fff9dc':'#f48792')
}
// Both the playable room and the title scene use these same furnishings and people.
function drawTable(t,star,rug){
if(t.chairs.length===4){fourTop(t,star);return}
let {x,y,i}=t;oval(x,y+7,43,24,'#391b2877');
for(let j of [-1,1]){let a=x+j*36;oval(a,y+4,11,11,ink);oval(a,y+2,10,10,['#87402a','#225247','#702645','#243a60'][star]);r(a+j*7-2,y-9,4,19,star===3?gold:star===1?'#32715c':'#ad653f')}
if(!star){
r(x-28,y-18,56,42,ink);r(x-27,y-17,54,39,'#7c4029');r(x-27,y-17,54,34,'#d18950');
for(let a=-24;a<24;a+=6)for(let b=-15;b<15;b+=6)r(x+a,y+b,6,6,((a+b+39)/6)%2?'#e47964':'#ffe0af')
}else if(star===1){
r(x-28,y-18,56,41,ink);r(x-27,y-17,54,38,'#703f2e');for(let z=-16;z<18;z+=7){r(x-27,y+z,54,6,'#ae673d');r(x-26,y+z,52,1,'#dc915a')}
for(let j of [-1,1])r(x+15*j-10,y-12,20,23,'#ede0b7');
r(x-5,y-16,10,34,'#27544b')
}else{
oval(x,y+4,29,20,ink);oval(x,y+3,28,19,'#ba8264');oval(x,y,28,19,star===3?gold:'#f3cb97');oval(x,y-2,27,18,'#ffe5b5');oval(x,y-2,24,16,star===3?'#fffefa':'#fff1ce');r(x-6,y-19,12,36,rug);r(x-5,y-19,1,36,gold);r(x+4,y-19,1,36,gold)
}
for(let j of [-1,1]){let a=x+j*15;oval(a,y,7,6,'#c79871');oval(a,y-1,7,5,'#fff9ed');oval(a,y-1,5,3,'#e4d2bc');oval(a,y-1,4,3,'#fff8e2');r(a-4,y+7,9,1,'#997665');r(a-3,y-10,5,4,'#bd9580');r(a-2,y-10,3,3,'#932e41');r(a-1,y-6,1,3,'#b9998b')}
if(star>=2){for(let j of [-1,1]){r(x+j*23,y-5,1,10,gold);r(x+j*8,y-5,1,10,gold);oval(x+j*3,y-5,3,3,star===2?'#ba3862':'#fff1ae')}}
if(star===3){for(let j of [-1,1]){r(x+j*10,y-13,2,6,'#cda458');r(x+j*10,y-16,2,3,ivory);glow(x+j*10,y-15,9)}}
if(!star){r(x-3,y-6,7,11,'#74352b');r(x-2,y-9,5,10,ivory);r(x-2,y+4,4,6,'#a43228');r(x-1,y+2,2,2,'#ffdb88');return}
if(star===1){bottle(x,y+7,i);oval(x-2,y-7,4,3,'#396042');oval(x+1,y-10,3,3,'#7fa557');return}
bottle(x+1,y+11,i);r(x-2,y-12,4,7,'#eaae68');r(x-1,y-16,2,4,ivory);glow(x,y-13,18)
}
function carpet(x,y,w,h,rug){r(x,y,w,h,'#562635');r(x+1,y+1,w-2,h-2,'#ce8854');r(x+2,y+2,w-4,h-4,rug);r(x+5,y+5,w-10,h-10,'#dda269');r(x+6,y+6,w-12,h-12,rug);for(let j=x+10;j<x+w-6;j+=9){r(j,y+3,3,1,'#ffce83');r(j,y+h-4,3,1,'#ffce83')}for(let j=x+10;j<x+w-5;j+=10)for(let k=y+10;k<y+h-5;k+=10){r(j,k,3,1,'#ffae6928');r(j+1,k-1,1,3,'#ffae6928')}}
function floorMedallion(x,y,rug){
  for(let a=-22;a<=22;a++){
   let w=22-Math.abs(a);
   r(x-w,y+a,w*2+1,1,gold)
   if(w>=2)r(x-w+2,y+a,w*2-3,1,rug)
  }
  oval(x,y,13,13,gold);oval(x,y,12,12,ink);
  for(let d of [-1,1]){oval(x+5*d,y,4,2,gold);oval(x,y+5*d,2,4,gold)}
  oval(x,y,2,2,ivory)
}
function hostSprite(x,y,slot,dir,t,moving){
  person(x,y,slot?3:2,dir,false,t,moving);
  if(!slot){oval(x-2,y-24,4,3,ink);r(x-5,y-22,7,1,gold)}
  r(x-6,y-11,12,8,slot?'#1b6a60':'#7c193a');r(x-7,y-6,14,4,slot?'#16433f':'#5d1c37');
  r(x-4,y-9,2,2,gold);r(x-1,y-11,3,3,ivory);r(x-5,y-5,10,1,'#cb865b')
}
function hostDesk(x){
  r(x-12,45,25,16,ink);r(x-11,46,23,13,'#914c32');r(x-9,48,19,10,gold);
  r(x-8,49,17,8,'#452332');r(x-14,43,29,5,ink);r(x-13,44,27,3,'#d69352');
  r(x-10,41,12,5,ivory);r(x-5,41,1,5,'#b89a6a');r(x-9,43,3,1,'#775144');
  oval(x+8,43,3,2,gold);r(x+8,40,1,2,ivory);
  [5,5,7,5,5,7,5,5,5,7,7,4,7,1,7,7,2,2,2,2].forEach((bits,i)=>{
   for(let j=0;j<3;j++)if(bits&(4>>j))r(x-7+4*Math.floor(i/5)+j,50+i%5,1,1,ivory)
  })
}
function serverSprite(x,y,look,dir,t,moving){
   person(x,y,look,dir,false,t,moving);
   r(x-6,y-11,12,7,ivory);r(x-3,y-11,6,2,ink);r(x-6,y-6,12,4,'#234344');r(x-5,y-6,10,1,'#639187');
}
// Only the static background belongs in previews. Never cache a live floor.
// The preview and live dining room share the same static artwork.
// Build the first backdrop only when a restaurant is actually shown.
const paintedRooms=[];
function roomBase(star){
 return paintedRooms[star+4*Number(rooms===tallRooms)]??=room(star)
}
function room(star=s.l){
if(rooms===tallRooms)return portraitRestaurant(star);
const H=rooms[star].height,tables=seats(star);

let bg=document.createElement('canvas');bg.width=480;bg.height=H;g=bg.getContext('2d');
let wood=['#995439','#a45c3e','#ab6140','#934f38','#a75d40'],rug=['#903647','#26615b','#594268','#28445d'][star];
r(0,0,480,H,ink);
for(let y=48;y<H;y+=8)for(let j=-1;j<12;j++){let x=j*43+(y/8%3)*13,i=Math.abs(j*37+y*19+j*y);r(x,y,43,8,'#6c342e');r(x,y,42,7,wood[i%5]);r(x,y,41,1,'#ffc48645');r(x+i%20,y+3,9+i%10,1,'#612b2733');r(x+30,y+5,7,1,'#ffc48633')}

if(star===1){
for(let y=54;y<H;y+=12)for(let x=0;x<480;x+=12){
r(x,y,12,12,((x+y-54)/12)%2?'#ac8864':'#c49d75');r(x,y,12,1,'#79584966');r(x,y,1,12,'#79584966');r(x-1,y-1,3,3,'#675344')}
}
if(star>=2){
for(let y=50;y<H;y+=16)for(let x=0;x<480;x+=16){
let even=((x+y-50)/16)%2;
r(x,y,16,16,star===3?(even?'#312b3b':'#393446'):(even?'#79463c':'#8a513f'));
r(x,y,16,1,'#ffffff12');r(x,y,1,16,'#21132233');if(star===2){for(let z=0;z<16;z+=4)r(x+(even?z:0),y+(even?0:z),even?1:16,even?16:1,'#d5926744')}
else{for(let j=-3;j<=3;j++)r(x-3+Math.abs(j),y+j,7-2*Math.abs(j),'#ad8d57');r(x-1,y-1,3,3,ink)}
}
}
if(star===1){
 carpet(12,143,456,20,rug);carpet(224,163,32,73,rug)
}else if(star===2){
 carpet(248,54,26,196,rug);carpet(176,324,128,82,rug);
 for(let y of [346,382])for(let x of [198,240,282]){
  for(let d=-10;d<=10;d++)r(x-10+Math.abs(d),y+d,21-2*Math.abs(d),1,'#d5a56a')
  oval(x,y,5,5,rug);oval(x,y,2,2,ivory)
 }
}else if(star===3){
 carpet(226,231,28,98,rug);carpet(8,142,464,20,rug);carpet(8,320,464,20,rug);
 for(let x of [60,240,420]){
  let y=280;
  floorMedallion(x,y,rug)
 }
}
if(!star)cafe();
else{
r(0,0,480,52,['#6f4330','#275047','#442944','#19324a'][star]);r(0,45,480,9,ink);r(0,46,480,2,'#c47742');
for(let x of [12,411]){
r(x,2,58,42,ink);r(x+3,4,52,35,'#283359');r(x+3,20,52,19,'#664466');
for(let j=0;j<10;j++){let a=x+4+j*5,h=5+(j*x+7*j)%13;r(a,39-h,5,h,'#25213b');r(a+1,41-h,2,2,gold);r(a+1,44-h,1,1,'#ce7e52');r(a,6+(j*7)%12,1,1,ivory)}
if(x===337)oval(x+40,12,4,4,'#ffe8b4');r(x+28,4,2,36,ink);r(x,19,57,2,ink);
if(star)for(let a of [x,x+50]){r(a,2,8,39,['','#22513b','#76243b','#1c466b'][star]);r(a+2,3,2,37,['','#4c8862','#bf4851','#4a83a3'][star]);r(a,26,8,3,gold)}r(x,40,58,3,'#b36647')}
for(let a of [0,73,147,325,397,472]){r(a,0,8,52,ink);r(a+1,0,5,48,'#723838');r(a+2,0,1,45,'#b86241');r(a,18,8,9,'#bc6638');r(a+1,16,6,8,gold);r(a+2,16,4,6,ivory);glow(a+4,20,33)}
r(157,1,166,50,ink);for(let k=0;k<3;k++){for(let i=0;i<19;i+=star?1:3)bottle(163+i*8.5,12+13*k,i+k);r(158,12+k*13,164,3,'#925038');r(158,12+k*13,164,1,'#df9957')}
person(241,46,4,0);r(156,37,168,19,ink);r(158,39,164,14,'#733539');for(let x=161;x<318;x+=20){r(x,41,17,11,'#ab5940');r(x+1,42,15,9,'#633037')}r(156,36,168,6,'#c67943');r(156,36,168,2,'#ffc476');
for(let x of (star?[183,213,268,298]:[199,281])){r(x,0,1,18,ink);r(x-4,14,9,5,'#b4673d');r(x-7,18,15,3,gold);r(x-4,21,9,2,ivory);glow(x,21,30);bottle(x,39,x)}
if(star===1){
for(let x of [10,410]){r(x,0,60,5,'#ced49a');r(x,41,60,6,'#173c35');for(let k=0;k<11;k++){oval(x+4+k*5,40-k%3,3,3,k%2?'#5c874c':'#88a655');if(k%3===1)oval(x+4+k*5,37,2,1,ivory)}}
}
if(star===3)for(let x of [4,77,151,329,401,476]){
r(x-4,0,9,51,'#ba8956');r(x-3,4,7,43,'#fae3b7');r(x,5,2,41,'#cfac7c');for(let y of [2,45,50])r(x-6,y,13,3,gold)
}
}
for(let x of [10,470])for(let y of [[78,162,234],[76,172,240],[72,156,240,328],[72,156,248,324,412]][star]){plant(x,y);if(star>=2)for(let a of [-6,0,6])oval(x+a,y-20+a/2,2,2,star===3?ivory:'#ff8b84')}
if(star>=2)for(let x of (star===3?[41,240,440]:[41,440])){
r(x-1,0,2,11,gold);
for(let k=-2;k<=2;k++){let h=14-Math.abs(k)*2;r(x+k*6,5,1,h,gold);r(x+k*6-1,h+3,3,5,ivory);glow(x+k*6,h+5,12)}
r(x-14,12,29,2,gold);r(x-9,16,19,1,gold);oval(x,22,2,3,ivory)
}
for(let t of tables)drawTable(t,star,rug);
portal(frontDoor(star),star);portal(480-frontDoor(star),star,true);
g=ctx;return bg}
function portal(x,star,kitchen=false,open=0,offset=0){
 if(offset){g.save();g.translate(0,offset)}
 const frame=['#653226','#15483d','#63293d','#1e3555'][star],trim=star===3?'#ebc377':'#c38955';
 r(x-22,2,44,52,ink);r(x-20,4,40,49,trim);r(x-18,5,36,47,frame);
 r(x-16,14,32,38,ink);
 r(x-14,15,28,35,kitchen?'#c8985d':'#403959');
 if(kitchen){
  // Reveal the warm pass behind two swinging steel panels.
  r(x-14,15,28,35,'#482e30');r(x-12,17,24,31,'#976041');
  r(x-12,18,24,10,'#ca8750');r(x-12,29,24,2,'#623a32');
  r(x-11,26,9,2,ivory);r(x+3,26,7,2,ivory);
  r(x-12,41,24,9,'#694339');
  for(let side of [-1,1]){
   const w=Math.max(2,Math.round(14*(1-open))),a=side<0?x-14:x+14-w;
   r(a,15,w,35,ink);r(a,15,w-1,35,'#a6a298');
   if(w<4)continue;
   r(a+1,15,1,35,'#d5d1b7');
   const mid=a+Math.floor((w-1)/2),radius=Math.floor((w-3)/2);
   if(radius>0)oval(mid,25,radius,5,'#4e4649');
   if(radius>1)oval(mid,25,radius-1,3,'#ffca72');
   if(radius>2)r(mid-1,23,2,1,ivory);
   r(a+1,42,w-3,7,'#737374');r(a+1,43,w-3,1,'#c4c4ae')
  }
 }else{
  r(x-14,32,28,16,'#2a283e');r(x-14,44,28,6,'#906455');
  for(let i=-12;i<=12;i+=6){r(x+i,26+i%5,4,14,'#27243b');r(x+i+1,29+i%5,1,2,gold)}
  for(let side of [-1,1]){
   const w=Math.max(2,Math.round(14*(1-open))),a=side<0?x-14:x+15-w;
   r(a,15,w,35,ink);r(a,16,w-1,33,frame);
   if(w>5){r(a+2,17,w-4,16,trim);r(a+3,18,w-6,14,'#477384');r(a+3,19,w-6,2,'#86b7be');r(a+2,24,w-4,1,trim);r(a+2,38,w-4,9,trim);r(a+3,39,w-6,7,frame)}
   r(side<0?a+w-3:a,34,2,3,gold)
  }
  r(x-17,53,34,8,ink);r(x-16,54,32,6,trim);r(x-15,55,30,4,frame);
  for(let dx=-12;dx<=12;dx+=4)r(x+dx,56,1,2,trim)
 }
 r(x-17,50,34,2,trim);r(x-18,5,36,8,ink);
 const label=kitchen?'KITCHEN':'ENTRY';
 const glyphs={K:[5,5,6,5,5],I:[7,2,2,2,7],T:[7,2,2,2,2],C:[7,4,4,4,7],H:[5,5,7,5,5],E:[7,4,6,4,7],N:[5,7,7,5,5],R:[6,5,6,5,5],Y:[5,5,2,2,2]};
 [...label].forEach((letter,i)=>glyphs[letter].forEach((bits,j)=>{
  for(let k=0;k<3;k++)if(bits&(4>>k))r(x-label.length*2+1+i*4+k,6+j,1,1,ivory)
 }));
 if(offset)g.restore()
}
// One lazily painted sheet for the original walk cycle. Each of the
// 30 guests, two hosts and five servers has four views and five strides.
// Dish trays, event outfits and speech markers are drawn separately.
let walkers;
const poses=new Uint8Array(37*20);
function walkerSheet(){
 if(!walkers){
  const sheet=document.createElement('canvas');
  sheet.width=20*20;sheet.height=37*32+22;
  const prior=g;
  try{
   g=sheet.getContext('2d');g.save();g.translate(0,37*32-40);
   hostDesk(14);g.restore()
  }finally{g=prior}
  walkers=sheet
 }
 return walkers
}
function walkerArt(x,y,id,dir,time,moving){
 if(id<30)person(x,y,id,dir,false,time,moving);
 else if(id<32)hostSprite(x,y,id-30,dir,time,moving);
 else serverSprite(x,y,id-32,dir,time,moving)
}
function drawWalker(x,y,id,dir,time,moving){
 // The doorway fades individual brush strokes as the person enters.
 if(g.globalAlpha<1||dir==null||id<0||id>=37)return walkerArt(x,y,id,dir,time,moving);
 const pose=(dir+1)*5+2+(moving?Math.round(Math.sin(time*16)*2):0);
 const slot=id*20+pose,sheet=walkerSheet(),sx=pose*20,sy=id*32;
 if(!poses[slot]){
  const prior=g;
  try{
   g=sheet.getContext('2d');
   walkerArt(sx+10,sy+28,id,dir,time,moving);poses[slot]=1
  }finally{g=prior}
 }
 g.drawImage(sheet,sx,sy,20,32,Math.round(x)-10,Math.round(y)-28,20,32)
}
// Door width has just 13 pixel positions. Reuse the panels and lettering
// while preserving the exact swing determined by the moving staff.
let doorSheet,doorLevel;
const doorFrames=new Uint8Array(26);
function drawDoor(x,kitchen,opening){
 if(!doorSheet||doorLevel!==s.l){
  doorLevel=s.l;doorFrames.fill(0);
  doorSheet=document.createElement('canvas');doorSheet.width=13*44;doorSheet.height=2*62
 }
 const col=Math.max(2,Math.round(14*(1-opening)))-2,row=Number(kitchen);
 const slot=row*13+col,sx=col*44,sy=row*62;
 if(!doorFrames[slot]){
  const prior=g;
  try{
   g=doorSheet.getContext('2d');
   portal(sx+22,s.l,kitchen,opening,sy);
   doorFrames[slot]=1
  }finally{g=prior}
 }
 g.drawImage(doorSheet,sx,sy,44,62,x-22,wallY,44,62)
}
// Each table gets two 92×28 rows of seated diners above a 49×35 plate
// group. Keep the two rows separate so walkers can pass between them.
// The sheet is bounded by the largest room and reused across dinners.
let tableSheet,tableFrames=[];
function tableFrame(i){
 if(!tableSheet){
  tableSheet=document.createElement('canvas');
  tableSheet.width=4*92;tableSheet.height=4*91
 }
 return tableFrames[i]??={x:i%4*92,y:Math.floor(i/4)*91}
}
function drawPlates(t,p){
 if(!p.delivered)return;
 // During delivery draw only plates that have actually landed.
 if(p.delivered!==p.plates.length){
  for(let j=0;j<p.delivered;j++){
   const [x,y]=plateSpot(t,j);
   g.drawImage(dishSprite(p.plates[j]),x-8,y-6)
  }
  return
 }
 const slot=tableFrame(t.i),x=slot.x,y=slot.y+56;
 // placeOrder replaces the plates array for each new course.
 if(slot.order!==p.plates){
  const brush=tableSheet.getContext('2d');
  brush.clearRect(x,y,49,35);
  for(let j=0;j<p.delivered;j++){
   const [px,py]=plateSpot(t,j);
   brush.drawImage(dishSprite(p.plates[j]),x+16+px-t.x,y+11+py-t.y)
  }
  slot.order=p.plates
 }
 g.drawImage(tableSheet,x,y,49,35,t.x-24,t.y-17,49,35)
}
function seatedParty(p,people,now){
 const slot=tableFrame(p.i),half=p.people.length/2;
 // Seats are assigned together. A reload or a refit also replaces people.
 if(slot.seats!==p.people){
  const prior=g;
  try{
   g=tableSheet.getContext('2d');
   g.clearRect(slot.x,slot.y,92,56);
   for(let i=0;i<half;i++){
    const y=slot.y+i*28+23;
    drawSeated(slot.x+10,y,p.people[i].look,1);
    drawSeated(slot.x+82,y,p.people[i+half].look,-1)
   }
   slot.seats=p.people
  }finally{g=prior}
 }
 for(let i=0;i<half;i++){
  const {x,y}=p.people[i];
  people.push({y,draw(){
   g.drawImage(tableSheet,slot.x,slot.y+i*28,92,28,x-10,y-23,92,28);
   if(p.phase==='calling'&&p.speaker%half===i)speechMarker(p,now,target?.party===p)
  }})
 }
}
let kitchenSwing=0,kitchenFrame=0,kitchenFloor;
function drawTeam(people,now){
 const f=s.floor,roster=f&&hostRoster(f);
 for(let slot=0;slot<hostCount();slot++){
 const desk=hostStand(slot);
 const h=roster?.[slot]||{x:desk,y:52+wallY,dir:0};
 people.push({y:h.y,draw(){
  const {x,y}=h;
  drawWalker(x,y,30+slot,h.dir,now/1000,!!h.points?.length&&h.wait<=0)
 }});
 people.push({y:57+wallY,draw(){
  g.drawImage(walkerSheet(),0,37*32,29,22,desk-14,40+wallY,29,22)
 }});
 }
 for(const p of f?.parties||[]){
  if(p.phase==='entering'||p.phase==='leaving')continue;
  const t=tables[p.i],party=celebrations.reservation(p);
  if(f.privateEvent&&!party)banquetArt.center(f.privateEvent,t);
  if(party)occasionArt.centerpiece(party.kind,t.x,t.y);
  const request=bottleCalls.active(p);
  if(request&&['calling','asking'].includes(p.phase)){
   oval(t.x,t.y+4,7,2,'#2b143655');
   if(request.recovery){
    // The wine list is on the table. A substitute has yet to be approved.
    r(t.x-7,t.y-4,14,9,'#651d40');r(t.x-6,t.y-3,12,7,ivory);
    r(t.x-1,t.y-3,2,7,gold);
    for(const x of [-5,2])for(const y of [-2,0,2])r(t.x+x,t.y+y,3,1,'#994a54')
   }else{
    bottle(t.x-2,t.y+4,2);r(t.x+3,t.y-4,4,4,ivory);
    r(t.x+4,t.y,2,4,ivory);r(t.x+3,t.y+4,4,1,gold)
   }
  }
  if(f?.tasting?.table===p.i+1){
   r(t.x-7,t.y+3,15,2,ink);r(t.x-7,t.y+3,15,1,gold);
   for(const [i,v] of f.tasting.steps.entries()){
    const x=t.x+5*i-5;
    r(x-2,t.y-5,4,5,ink);r(x-1,t.y-4,2,3,v.result?i===2?'#d83362':gold:ivory);
    r(x-1,t.y,2,3,ivory)
   }
  }
  if(p.plates)drawPlates(t,p)
 }
 const doorX=W-frontDoor(s.l);
 if(kitchenFloor!==f){kitchenFloor=f;kitchenSwing=0;kitchenFrame=now}
 let opening=0;
 for(const w of f?.staff||[]){
  const distance=Math.hypot(w.x-doorX,Math.max(0,w.y-53-wallY));
  opening=Math.max(opening,Math.min(1,(23-distance)/16))
 }
 // Keep the door open for the closest server, then swing it shut.
 kitchenSwing=Math.max(opening,kitchenSwing-(now-kitchenFrame)/180);
 kitchenFrame=now;
 if(kitchenSwing)drawDoor(doorX,true,kitchenSwing);
 for(const w of f?.staff||[]){
  const {x,y}=w,p=partyAt(w.i);
  people.push({y,draw(){
   g.globalAlpha=Math.min(1,Math.max(0,(y-43-wallY)/10));
   drawWalker(x,y,32+(w.look??(w.i%5)),w.dir,now/1000,!!w.points.length)
   if(w.home&&p){
    const [a,b]=plateSpot(tables[w.i],p.delivered);
    const k=Math.min(1,w.drop/.34),side=w.dir===-1?-1:1;
    const tx=Math.round((x+side*12)*(1-k)+a*k),ty=Math.round((y-9)*(1-k)+b*k);
    if(!k)g.drawImage(floorMarks(),25,56,21,11,tx-10,ty-3,21,11);
    g.drawImage(dishSprite(p.plates[p.delivered]),tx-8,ty-6)
   }
   g.globalAlpha=1
  }})
 }
}
function plateSpot(t,j){
 const side=t.chairs[j].side;
 return t.kind==='pair'?[t.x+side*15,t.y-1]:[t.x+side*16,t.y+(j%2?-11:11)]
}
// Seated guests have 30 appearances and two orientations. Reuse the exact pixel art.
const seatedArt=new Map();
function drawSeated(x,y,look,dir){
 const key=look*2+Number(dir>0);
 let sprite=seatedArt.get(key);
 if(!sprite){
  sprite=document.createElement('canvas');sprite.width=20;sprite.height=28;
  const prior=g;g=sprite.getContext('2d');person(10,23,look,dir,false,0,false,true);g=prior;
  seatedArt.set(key,sprite)
 }
 g.drawImage(sprite,Math.round(x)-10,Math.round(y)-23)
}
function speechPosition(p){
 const {x,y,side}=p.people[p.speaker];
 // A diner sits directly behind the front seat at a four-top.
 const front=p.people.length===4&&p.speaker%2===0;
 return {left:x+side*(front?16:7)-8,top:y-(front?30:34),side,front}
}
function speakerHit(p,x,y){
 const {left,top}=speechPosition(p);
 return Math.abs(x-left-8)<=15&&Math.abs(y-top-6)<=14
}
// Eight bubble shapes (seat, side and selection) with four dot poses.
// A front tail can reach one pixel past either side of the 17px bubble.
let marksSheet;
function floorMarks(){
 if(!marksSheet){
  const sheet=document.createElement('canvas');
  sheet.width=19*8;sheet.height=14*4+11;
  const prior=g;
  try{
   g=sheet.getContext('2d');
   for(let col=0;col<8;col++)for(let beat=0;beat<4;beat++){
    paintSpeech(col*19+1,beat*14,col&1?1:-1,col&2,col&4,beat)
   }
   const x=12,y=60;
   oval(x,y+1,12,5,'#190e22bb');oval(x,y+1,11,4,'#f8c364');
   oval(x,y+1,9,3,'#6e3a28');r(x-8,y,5,1,ivory);
   // The servers' trays fit next to the sommelier's ring.
   oval(35,61,10,5,ink)
  }finally{g=prior}
  marksSheet=sheet
 }
 return marksSheet
}
function speechBeat(now){
 return document.body.classList.contains('still')?3:Math.min(3,Math.floor(now/240)%5)
}
function speechMarker(p,now,selected){
 const {left,top,side,front}=speechPosition(p);
 const col=(side>0?1:0)+(front?2:0)+(selected?4:0);
 g.drawImage(floorMarks(),19*col,14*speechBeat(now),19,14,Math.round(left)-1,Math.round(top),19,14)
}
function paintSpeech(left,top,side,front,selected,beat){
 const color=selected?'#a6ffcd':'#ffe7a8';
 r(left,top+1,17,9,ink);r(left+1,top,15,11,ink);
 r(left+1,top+2,15,7,color);r(left+2,top+1,13,9,color);
 const tail=left+(front?(side<0?12:0):(side<0?10:3));
 const dx=front?-side:0;
 r(tail,top+10,5,2,ink);r(tail+1+dx,top+12,3,1,ink);r(tail+1,top+9,3,2,color);
 if(front){r(tail+1+dx,top+10,3,2,color);r(tail+1+dx*2,top+12,3,2,ink)}
 for(let j=0;j<3;j++)r(left+4+4*j,top+5-Number(j===beat),2,2,ink)
}
// The player's uniform changes in the wardrobe. Reuse only poses from the
// currently worn outfit, indexed by direction, stride and marker height.
let playerSheet,playerLook;
const playerFrames=new Uint8Array(20*5);
function drawFloorPlayer(seconds){
 const look=uniform();
 if(!playerSheet||playerLook!==look){
  playerSheet=document.createElement('canvas');playerSheet.width=400;playerSheet.height=200;
  playerFrames.fill(0);playerLook=look
 }
 const col=(face+1)*5+2+(walking?sommelierStep():0),row=markerOffset(seconds)+2;
 const id=row*20+col,sx=col*20,sy=row*40;
 if(!playerFrames[id]){
  const prior=g;
  try{
   g=playerSheet.getContext('2d');
   person(sx+10,sy+36,0,face,true,seconds);
   playerFrames[id]=1
  }finally{g=prior}
 }
 g.drawImage(playerSheet,sx,sy,20,40,Math.round(player.x)-10,Math.round(player.y)-36,20,40)
}
function diningRoom(now){
 const people=[],parties=s.floor?.parties||[];
 let opening=0;
 for(const p of parties){
  const arriving=p.phase==='entering',leaving=p.phase==='leaving';
  // Visits with special outfits and moving parties use individual poses.
  if(!arriving&&!leaving&&!celebrations.reservation(p)){
   seatedParty(p,people,now);continue
  }
  for(const guest of p.people){
   if(arriving&&guest.wait>0||leaving&&!guest.points.length)continue;
   const moving=guest.points.length>0&&guest.wait<=0;
   const seated=!moving;
   const {x,y,side,look}=guest;
   const atDoor=moving&&Math.abs(x-frontDoor(s.l))<=12&&y<69+wallY;
   if(atDoor)opening=Math.max(opening,Math.min(1,(69+wallY-y)/10));
   people.push({y,draw(){
    if(atDoor)g.globalAlpha=Math.min(1,Math.max(0,(y-43-wallY)/9));
    if(seated)drawSeated(x,y,look,-side);
    else drawWalker(x,y,look,guest.dir,now/1000+look,moving);
    if(s.floor.celebration){
     const dress=celebrations.dress(p,look);
     if(dress)occasionArt.floorDress(dress,x,y-Number(moving&&!!Math.round(Math.sin((now/1000+look)*16)*2)),seated,seated?-side:guest.dir)
    }
    g.globalAlpha=1;
    if(p.phase==='calling'&&guest===p.people[p.speaker])speechMarker(p,now,target?.party===p);
    if(p.expired&&moving&&y>69&&guest===p.people[0]){r(x-2,y-34,5,7,ink);r(x-1,y-33,3,4,'#ff8068');r(x,y-28,1,1,'#ffb28b')}
   }})
  }
 }
 if(opening)drawDoor(frontDoor(s.l),false,opening);
 drawTeam(people,now);
 if(target){
  // Corner brackets stay clear of the plate art.
  const t=target;
  for(const dx of [-1,1])for(const dy of [-1,1]){
   const x=t.x+dx*50,y=t.y+dy*(t.depth-2);
   r(x-(dx>0?8:0),y,10,2,'#9fffd6');r(x,y-(dy>0?7:0),2,9,'#9fffd6')
  }
 }
 let origin=player;
 for(const point of path){
  const dx=point.x-origin.x,dy=point.y-origin.y,len=Math.hypot(dx,dy);
  for(let d=len;d>0;d-=12)r(origin.x+dx*d/len-1,origin.y+dy*d/len-1,3,3,target?'#9fffd6':gold);
  origin=point
 }
 people.push({y:player.y,draw(){
  if(rooms===tallRooms){
   const {x,y}=player;
   g.drawImage(floorMarks(),0,56,25,11,Math.round(x)-12,Math.round(y)-4,25,11);
   glow(x,y-10,23)
  }
  drawFloorPlayer(now/1000)
 }});
 people.sort((a,b)=>a.y-b.y).forEach(p=>p.draw())
}
let drawnRooms=rooms,bg=null,lvl=s.l,last=performance.now();
let lastPaint=-Infinity,previousScreen='',previousPlayer=null,previousFloor=null;
let lastIdleOffset=null,lastIdleQueue;
const inMotion=p=>p.phase==='entering'||p.phase==='leaving';
// One outstanding frame at most. A static dialog, a covered game or a
// motion-free title has no ongoing canvas work. On return start a new time
// interval so time spent reading a menu never comes off a guest's clock.
let frameRequested=null,sceneReady=false;
function queueFrame(){
 if(frameRequested===null&&sceneReady&&!document.hidden&&!phoneView.blocked)frameRequested=requestAnimationFrame(frame)
}
wakeGame=()=>{
 if(document.hidden||phoneView.blocked){
  if(frameRequested!==null)cancelAnimationFrame(frameRequested);
  frameRequested=null;return
 }
 if(frameRequested===null)last=performance.now();
 queueFrame()
};
function runningScene(){
 if(inLobby)return !box.open&&!document.body.classList.contains('still');
 if(!box.open||screen==='q')return true;
 return screen==='feedback'&&!document.body.classList.contains('still')
}
function frame(now){
 frameRequested=null;
 if(document.hidden||phoneView.blocked)return;
 // The renderer already caps floor repaints. Accumulate elapsed time for
 // the next update on high refresh displays instead of running extra ticks.
 if(!inLobby&&now-last<10&&screen===previousScreen&&player===previousPlayer&&runningScene()){
  queueFrame();return
 }
 const dt=Math.max(0,Math.min(.25,(now-last)/1000));last=now;
 try{paintScene(now,dt)}finally{if(runningScene())queueFrame()}
}
function paintScene(now,dt){
 if(inLobby){if(!box.open||previousScreen!=='lobby')titleArt.paint(now);previousScreen='lobby';return}
 if(box.open&&screen!=='q'&&screen!=='feedback'&&previousScreen===screen&&previousFloor===s.floor&&drawnRooms===rooms)return;
 tick(dt);
 if(s.pending&&box.open&&(screen==='q'||screen==='feedback'))guestPortrait.paint(now);
 const changed=lvl!==s.l||drawnRooms!==rooms||screen!==previousScreen||player!==previousPlayer||s.floor!==previousFloor;
 if(!bg||lvl!==s.l||drawnRooms!==rooms){drawnRooms=rooms;lvl=s.l;bg=roomBase(s.l)}
 previousScreen=screen;previousPlayer=player;previousFloor=s.floor;
 // Full refresh while walking. Static menus keep their last frame.
 // The clock and portrait above keep running while the floor is obscured.
 if(!changed&&box.open)return;
 const f=s.floor;
 const motion=kitchenSwing>0||walking||path.length||f?.staff?.length||f?.hosts?.some(Boolean)||f?.parties.some(inMotion);
 if(!changed&&now-lastPaint<(motion?15:65))return;
 lastPaint=now;
 // At rest only the arrow and speech dots animate. A new call changes
 // the length and a removed call replaces the array, even in still mode.
 const offset=motion?null:markerOffset(now/1000)+5*(calls.length?4*calls.length+speechBeat(now):0);
 if(!changed&&!motion&&lastIdleQueue===calls&&lastIdleOffset===offset)return;
 lastIdleOffset=offset;lastIdleQueue=calls;
 g.drawImage(bg,0,0);diningRoom(now)
}
document.addEventListener('visibilitychange',()=>{last=performance.now();if(document.hidden)save();wakeGame()});
window.addEventListener('pageshow',wakeGame);
// The title shares the player's outfit. Wait for the wardrobe and sprite
// scripts before the first frame, including on a slow, uncached connection.
document.addEventListener('DOMContentLoaded',()=>{
 if(document.documentElement.hasAttribute('data-opening'))return;
 sceneReady=true;wakeGame()
},{once:true})
;
/* occasion-art.js */
// Special guests and their table settings are drawn directly into the two existing pixel grids.
// Keep the face and dish visible, even at the tightest portrait crop.
const occasionArt=(()=>{
 const pink='#ff7491',cream='#fff1ca',berry='#9a224a',teal='#18615f',amber='#cb782b';
 function littleRose(x,y){
  r(x-2,y-2,5,5,ink);r(x-1,y-3,3,1,ink);r(x-2,y-1,4,3,berry);
  r(x-1,y-2,3,3,'#ee3458');r(x-1,y-2,2,1,'#ffb69a');r(x,y+1,2,1,'#c91f56')
 }
 // Jacket, trim and accessory colors are shared with the guest portrait.
 const suits={
  vip:['#1c1a39','#514376','#ffcd5c'],
  collector:['#12433e','#317562','#d9a159'],
  demanding:['#772b3b','#c14542','#ffd581'],
  indecisive:['#273568','#4271a9','#99e0ea']
 };
 function star(x,y){
  r(x-1,y-4,3,8,amber);r(x-4,y-1,9,2,amber);
  r(x,y-4,1,8,cream);r(x-4,y-1,9,1,cream);r(x-2,y-2,5,3,gold);r(x-1,y-2,2,2,cream)
 }
 function floorDress(kind,x,y,seated,dir){
  y+=seated?3:0;
  if(kind==='regular'){
   if(dir!==2){r(x+2,y-9,3,3,teal);r(x+2,y-9,2,2,gold);r(x+2,y-9,1,1,cream)}
   return
  }
  if(suits[kind]){
   const [coat,trim,accent]=suits[kind];
   r(x-6,y-11,12,7,coat);r(x-6,y-11,2,6,trim);r(x+4,y-11,2,6,trim);
   if(dir===2)return;
   r(x-2,y-11,5,3,cream);r(x-1,y-10,2,5,accent);
   if(kind==='collector'){
    for(const a of [-3,2]){
     const left=x+a+2*dir;
     r(left-1,y-17,4,1,gold);r(left-1,y-14,4,1,accent);
     r(left-1,y-16,1,2,accent);r(left+2,y-16,1,2,accent)
    }
   }else if(kind==='vip'){
    r(x-3,y-11,6,2,gold);r(x+3,y-9,1,4,cream);r(x+2,y-8,3,1,gold)
   }else if(kind==='demanding'){
    r(x-3,y-10,6,2,'#f9684c');r(x-1,y-9,2,2,cream)
   }else{
    r(x-6,y-11,11,2,accent);r(x-4,y-9,3,5,accent);r(x-4,y-7,3,1,trim)
   }
   return
  }
  if(kind==='birthday'){
   r(x-7,y-24,14,4,ink);r(x-6,y-24,12,3,amber);r(x-6,y-23,12,1,cream);
   for(const d of [-6,-1,4]){r(x+d,y-26,2,4,gold);r(x+d,y-26,1,1,cream)}
   r(x-1,y-24,2,2,berry);
   if(dir!==2)for(let i=0;i<4;i++)r(x-5+2*i,y-11+2*i,4,2,gold)
  }else if(dir!==2){
   r(x-5,y-11,10,6,teal);r(x-2,y-11,4,2,cream);r(x-1,y-9,2,2,gold);
   r(x+1,y-6,4,1,'#8bb752');littleRose(x+3,y-9)
  }
 }
 function centerpiece(kind,x,y){
  oval(x,y+6,8,2,'#37173466');
  if(kind==='regular'){
   r(x-6,y-5,13,11,ink);r(x-5,y-4,11,9,teal);
   for(const d of [-5,1]){
    r(x+d,y-5,5,8,cream);for(const h of [-3,0])r(x+d+1,y+h,3,1,amber)
   }
   r(x+1,y-5,2,11,berry);r(x+1,y+5,1,1,gold);
   return
  }
  if(suits[kind]){
   if(kind==='collector'){
    r(x-4,y-5,9,12,ink);r(x-3,y-4,7,10,teal);r(x-1,y-10,3,6,teal);
    r(x-2,y-10,5,2,gold);r(x-3,y,7,4,cream);r(x-2,y-6,1,11,'#c9ffdb99')
   }else if(kind==='demanding'){
    r(x-6,y+3,13,3,ink);r(x-6,y+3,13,1,gold);oval(x,y+1,5,3,'#8092ad');
    r(x-4,y-1,8,3,'#e8f3f2');r(x,y-4,2,3,amber);r(x-1,y-5,4,2,gold)
   }else{
    const vip=kind==='vip';
    r(x-7,y-5,14,12,ink);r(x-6,y-4,12,10,vip?'#3e2441':'#f7d8a3');
    if(vip){r(x-6,y-4,12,1,gold);star(x,y+1)}
    else{
     r(x-1,y-4,2,10,teal);
     for(const a of [-5,2])for(const b of [-2,0,2])r(x+a,y+b,3,1,amber)
    }
   }
   return
  }
  if(kind==='birthday'){
   r(x-6,y-5,13,11,ink);r(x-5,y-4,11,9,'#248687');r(x-5,y-1,11,1,teal);
   r(x-6,y-5,13,3,'#67d2bf');r(x-1,y-5,3,10,gold);
   for(const d of [-4,1]){r(x+d,y-8,4,3,amber);r(x+d,y-8,3,2,cream)}
   r(x-1,y-7,3,3,gold)
  }else{
   r(x-3,y-4,7,11,ink);r(x-2,y-2,5,7,'#48a2a1');r(x-1,y,1,4,'#b5efcc');
   r(x-3,y-3,7,2,gold);r(x-5,y-6,10,3,'#548446');
   littleRose(x-3,y-6);littleRose(x+3,y-6);littleRose(x,y-9)
  }
 }
 function attire(kind){
  if(kind==='regular'){
   // The guest wears their original colors with a tiny enamel pin.
   r(8,-21,8,8,ink);r(9,-20,6,6,teal);r(10,-19,4,4,gold);
   r(11,-20,2,6,gold);r(9,-18,6,2,gold);r(10,-19,2,2,cream);return
  }
  if(suits[kind]){
   const [coat,trim,accent]=suits[kind];
   r(-18,-23,36,16,coat);r(-18,-23,4,15,trim);r(14,-23,4,15,trim);
   for(let i=0;i<6;i++){
    r(-8+i,-23+i*2,16-2*i,2,cream);
    r(-13+i*2,-23+i*2,4,2,trim);r(9-i*2,-23+i*2,4,2,trim)
   }
   if(kind==='vip'){
    r(-9,-23,6,5,ink);r(3,-23,6,5,ink);
    r(-8,-23,5,3,accent);r(3,-23,5,3,accent);r(-3,-22,6,4,amber);r(-2,-22,4,2,gold);
    r(-1,-15,2,2,gold);r(9,-14,6,1,cream);star(12,-19)
   }else if(kind==='collector'){
    // Brass rims sit around the actual eyes so the expression stays visible.
    for(const x of [-14,2]){
     for(const a of [0,11])r(x+a,-39,2,8,ink);
     r(x+1,-41,11,2,ink);r(x+1,-32,11,2,ink);
     r(x+1,-40,11,1,accent);r(x+1,-32,11,1,gold);
     r(x+2,-39,3,1,cream);r(x+2,-38,1,2,cream)
    }
    r(-2,-38,5,2,ink);r(-1,-38,3,1,gold);
    r(-4,-23,8,3,berry);r(-2,-20,4,10,'#a53b38');
    for(const y of [-19,-15])r(-2,y,4,1,accent)
   }else if(kind==='demanding'){
    for(let i=0;i<4;i++)r(-9+2*i,-24+i*2,18-4*i,2,'#eb6640');
    r(-6,-23,12,2,'#ffaf68');r(-3,-19,6,7,'#ae252b');
    r(-2,-19,4,4,gold);r(-1,-19,2,2,cream);
    r(8,-15,7,2,cream);r(11,-16,3,2,gold)
   }else{
    r(-15,-23,30,6,'#4286bd');r(-14,-24,28,3,accent);r(-12,-21,22,2,'#66bad9');
    r(-13,-19,9,12,accent);r(-12,-19,3,12,'#67b2da');
    for(const y of [-16,-12])r(-13,y,9,1,'#2475a0');
    r(-9,-23,6,6,'#91d7ed');r(-9,-23,5,2,cream)
   }
   return
  }
  if(kind==='birthday'){
   r(-18,-61,36,7,ink);r(-17,-61,34,6,amber);
   for(const x of [-16,-8,0,8,16]){
    r(x-2,-64,4,4,ink);r(x-1,-66,2,7,amber);r(x-1,-65,2,3,cream);
    r(x-2,-62,4,4,gold);r(x-3,-60,6,3,gold)
   }
   r(-17,-57,34,1,cream);r(-15,-59,30,1,'#e79a2e');
   for(const x of [-12,0,12]){r(x-2,-61,5,5,amber);r(x-1,-60,3,3,x?teal:berry);r(x-1,-60,1,1,cream)}
   for(let i=0;i<7;i++){
    r(-18+i*3,-23+i*2,8,3,'#aa5729');r(-18+i*3,-24+i*2,7,3,gold);r(-18+i*3,-24+i*2,2,2,cream)
   }
   littleRose(-13,-21)
  }else{
   r(-17,-23,34,14,teal);r(-17,-22,4,13,'#257573');r(14,-22,3,13,'#124043');
   for(let i=0;i<5;i++)r(-7+i,-23+i*2,14-2*i,2,cream);
   r(-6,-24,4,4,berry);r(2,-24,4,4,berry);r(-2,-23,4,3,'#eb4c62');
   r(7,-15,8,2,'#98bc58');r(9,-16,2,5,'#6b924a');littleRose(11,-18);r(10,-19,1,1,cream)
  }
 }
 function festoon(kind){
  if(kind==='regular'||suits[kind])return;
  const birthday=kind==='birthday';
  for(const side of [-1,1]){
   for(let i=0;i<130;i++){
    const x=(30+i)*side,y=2+Math.round(10*Math.sin(i*Math.PI/77));
    r(x,y,1,2,'#472636');r(x,y,1,1,'#de984e');
    if(i%11!==4)continue;
    if(birthday){
     const c=['#ffb648','#e45162','#54b8a5'][Math.floor(i/11)%3];
     for(let j=0;j<4;j++)r(x-4+j,y+1+2*j,8-2*j,2,c);
     r(x-3,y+1,6,1,'#ffe098')
    }else{
     r(x,y+1,1,3,amber);r(x-1,y+4,3,3,gold);r(x,y+4,1,2,cream);glow(x,y+5,8)
    }
   }
  }
 }
 function cake(t){
  oval(64,72,17,3,'#35142366');oval(64,71,15,2,'#c07b38');oval(64,70,15,2,gold);
  r(63,64,3,6,'#da9547');r(63,65,1,5,cream);
  oval(64,64,18,3,'#944e2a');oval(64,63,18,2,cream);
  r(50,49,29,14,ink);r(51,49,27,13,'#dc7c55');r(51,58,27,3,'#ffcc85');
  r(51,55,27,2,'#9a334b');r(52,50,24,4,'#ffe4aa');
  oval(64,49,14,4,'#ff92a1');oval(64,48,14,3,'#fff2d5');
  for(let i=0;i<6;i++){const x=51+i*5;r(x,50,3,3+i%3,cream);r(x,60,2,2,'#fff0c2')}
  for(const x of [55,64,73]){
   r(x-1,39,3,9,x===64?teal:berry);r(x-1,39,1,9,cream);r(x,42,2,1,cream);r(x,45,2,1,cream);
   const d=Math.round(Math.sin(t*5+x)*.7);
   r(x,37,1,2,ink);r(x-1,33,3,5,'#ff9434');r(x+d,31,1,4,'#ffce48');r(x,34,1,3,cream);glow(x,36,12)
  }
  for(const [x,y] of [[-72,73],[-57,76],[-65,56]]){
   r(x-10,y-14,20,14,ink);r(x-9,y-13,18,12,x===-57?berry:teal);
   r(x-10,y-14,20,4,x===-57?pink:'#6dc6ac');r(x-1,y-14,3,13,gold);
   for(const d of [-6,1]){r(x+d,y-18,5,4,amber);r(x+d,y-18,4,2,gold)}
   r(x-1,y-17,3,4,cream)
  }
 }
 function roses(){
  oval(63,73,12,3,'#32153266');
  r(56,55,16,18,ink);r(57,55,14,17,'#237075');r(58,55,4,16,'#70bfaf');r(59,58,1,10,cream);
  r(55,53,18,3,gold);r(57,69,14,2,amber);r(56,61,16,2,berry);r(62,60,4,5,pink);
  for(const [x,y] of [[53,46],[74,47],[52,38],[64,39],[69,34],[61,48],[69,44]]){
   r(x-4,y+2,9,5,'#346248');r(x-7,y+1,7,3,'#6d9449');
   r(x-4,y-3,9,7,'#661734');r(x-3,y-5,6,9,berry);r(x-4,y-2,7,4,'#ed3056');
   r(x-3,y-4,5,2,pink);r(x-1,y-2,3,2,berry);r(x-2,y,4,1,'#ffad8d')
  }
  // A folded card with a wax heart and two rose petals.
  r(-81,53,24,17,'#592239');r(-80,54,22,15,'#d6a35b');r(-79,55,20,13,cream);
  r(-74,58,4,3,berry);r(-68,58,4,3,berry);
  for(let i=0;i<4;i++)r(-74+i,60+i,10-2*i,1,'#de325c');
  r(-56,71,5,2,berry);r(-56,71,3,1,pink);r(49,75,4,2,berry);r(50,74,3,1,pink)
 }
 function setting(kind){
  if(kind==='regular'){
   // Their wine journal, with a ribbon and a keepsake cork on a saucer.
   oval(-69,72,17,4,'#38263c66');r(-85,53,33,20,ink);r(-84,54,31,18,teal);
   for(const x of [-83,-69]){
    r(x,52,14,18,'#c28e55');r(x+1,51,13,17,cream);
    r(x+3,54,8,2,teal);for(let i=0;i<3;i++)r(x+3,58+3*i,8-i,1,amber)
   }
   r(-70,52,2,19,'#b77849');r(-63,52,3,22,berry);r(-63,73,1,2,berry);r(-61,73,1,2,berry);
   oval(66,70,16,4,'#37213c66');oval(66,68,15,5,amber);oval(66,67,15,5,cream);
   oval(66,66,12,3,'#d8ae78');r(56,56,19,11,ink);r(57,57,17,9,'#bd7634');
   r(57,57,17,6,'#efba67');r(58,58,13,1,cream);r(59,57,2,9,berry);
   r(64,60,2,2,amber);r(68,62,3,1,amber);oval(74,61,4,5,'#733740');
   oval(74,61,3,4,berry);r(72,59,2,2,pink);return
  }
  if(!suits[kind])return;
  const steel='#76889c',silver='#c1d6dd',shine='#fffdf0';
  oval(65,72,18,4,'#36233966');oval(-69,71,13,3,'#36233955');
  if(kind==='vip'){
   // Brass-rimmed ice bucket and a closed leather check presenter.
   oval(65,69,11,4,ink);
   r(53,52,25,18,steel);r(54,54,7,16,silver);r(56,56,2,13,shine);r(70,55,5,15,'#424763');
   oval(65,52,14,4,amber);oval(65,51,14,4,gold);oval(65,51,12,3,ink);
   r(58,40,12,13,'#134f49');r(60,38,8,3,teal);r(61,26,6,14,'#1e4341');
   r(61,26,6,8,berry);r(60,25,8,3,gold);r(62,29,1,11,'#fff9d991');
   r(60,41,2,11,'#438974');r(58,47,12,5,'#e6b85e');
   for(const [x,y] of [[54,50],[60,51],[69,49],[72,51]]){
    r(x,y,5,4,silver);r(x,y,4,2,shine)
   }
   r(52,55,27,2,'#ffde87');r(55,69,21,2,gold);star(65,63);
   r(-81,52,24,19,ink);r(-80,53,22,17,'#663550');r(-78,54,19,15,'#361e39');
   r(-79,54,1,15,gold);r(-59,54,1,15,amber);star(-69,61)
  }else if(kind==='collector'){
   // A resting bottle, tasting book and a glass decanter.
   const wine='#91213d';
   oval(65,67,17,5,ink);oval(65,66,16,5,silver);oval(65,63,14,6,'#dfb1a5');
   for(let i=0;i<9;i++)r(61-i,42+2*i,9+2*i,2,'#eeebd9');
   r(61,33,9,13,cream);r(63,33,5,14,'#b18a85');r(59,32,13,3,silver);r(60,32,11,1,shine);
   oval(65,65,14,4,wine);oval(65,61,12,4,'#b83648');r(54,59,23,4,wine);
   r(56,59,4,5,'#ea7d74');r(57,59,2,4,shine);
   r(62,36,2,11,shine);r(60,49,2,5,shine);r(58,52,2,4,shine);
   r(-81,56,25,15,ink);r(-80,57,22,12,teal);r(-78,55,19,12,cream);
   for(let j=0;j<3;j++)r(-75,58+3*j,10+j,1,amber);
   for(let i=0;i<12;i++)r(-68+i,-i+65,3,2,i<2?ink:gold)
  }else if(kind==='demanding'){
   // Silver cloche, reflection bands and a folded linen napkin.
   oval(65,69,18,4,'#64323d');oval(65,68,18,3,gold);
   oval(65,64,15,14,steel);r(50,61,31,6,steel);r(51,65,28,5,silver);
   oval(63,58,11,8,silver);r(52,59,7,9,silver);r(53,58,2,8,shine);
   r(56,55,3,6,shine);r(59,53,4,3,shine);r(73,57,3,10,'#535e7b');r(48,67,35,2,gold);
   r(63,47,5,5,amber);oval(65,46,5,3,amber);oval(65,45,4,2,gold);r(63,44,3,2,cream);
   for(let i=0;i<11;i++){r(-71-i,48+2*i,2+2*i,2,'#922236');r(-71-i,48+2*i,2+i,2,'#ef644f')}
   r(-81,66,22,3,gold);r(-74,65,8,5,amber);r(-73,65,6,3,cream)
  }else{
   // Open, ribbon-bound wine list and two different tasting pours.
   for(const x of [56,72]){
    oval(x,70,6,2,'#957669');oval(x,69,6,1,cream);r(x-1,56,3,13,silver);r(x-1,56,1,13,shine);
    oval(x,55,6,4,cream);r(x-6,44,13,12,silver);r(x-5,45,11,8,'#a4a3ad');
    r(x-5,50,11,6,x===56?amber:berry);r(x-5,49,11,2,x===56?'#ffdd78':'#e75c74');
    r(x-4,46,2,8,shine);r(x-5,44,11,1,cream)
   }
   r(-85,52,30,21,ink);r(-84,52,28,20,'#4174aa');
   for(const x of [-83,-70]){
    r(x,51,13,18,'#d6a15f');r(x+1,50,12,18,cream);
    r(x+2,53,8,2,berry);for(let i=0;i<3;i++)r(x+3,57+3*i,6+i,1,amber)
   }
   r(-71,52,2,19,'#a9664a');r(-66,63,3,11,berry)
  }
 }
 return {floorDress,centerpiece,attire,festoon,cake,roses,setting}
})();
;
/* conversation.js */
// Calls belong to seated diners. Never roll a second look for a close-up.
function seatedSpeaker(p){
 // Two guests may have ordered the same thing. The seat identifies the speaker.
 const seat=p.speaker??0;
 const diner=p.people[seat];
 const dress=celebrations.dress(p,diner.look);
 return {seat,look:diner.look,side:diner.side,size:p.people.length,...(dress?{dress}:{}),
  plate:p.delivered>seat?speakerPlate(p):null}
}
function ask(t){
 const p=partyAt(t.i);
 if(p?.phase!=='calling')return;
 p.phase='asking';celebrations.clearNotice();say('',0);path=[];target=null;remove(t);
 if(p.heldQuestion){
  const held=p.heldQuestion,valid=servedRequest(held,p);
  s.pending=held===valid?held:{...valid,guest:seatedSpeaker(p),table:p.i+1,options:mix(valid.options)};
  delete p.heldQuestion;
  s.pending.left=t.left;
  save();showQ();return
 }
 const q=tastingNight.step(p)?{pourOnly:true}:question(p);
 s.pending={...q,tierSlotFixed:true,table:t.i+1,left:t.left,guest:seatedSpeaker(p)};
 save();showQ(true)
}
// A visit can be interrupted. Keep the actual request with its diner so a
// second visit never draws a new question or resets the answer order.
function backToFloor(){
 if(inLobby||!box.open)return;
 if(screen==='folio'&&box.dataset.page==='banquet'&&privateEvent.pending()){
  closeBox();save();$('serveNext').focus({preventScroll:true});return
 }
 const o=s.pending;
 if(!o||!(screen==='q'||screen==='feedback'||screen==='folio'&&['tableside','flight'].includes(box.dataset.page)))return;
 if(o.choice)return resume();
 const p=partyAt(o.table-1);
 if(p?.phase!=='asking')return;
 p.heldQuestion=o;p.phase='calling';p.left=o.left;p.max??=s.time;
 s.pending=null;pausedGuest=null;
 const t=tables[p.i];
 createCall(t,p);closeBox();save();
 t.el.focus({preventScroll:true})
}
function guestReply(o){
 if(bottleCalls.type(o))return bottleCalls.reply(o);
 if(o.occasion)return celebrations.reply(o);
 const good=o.good;
 const lines=o.dish
  ?good?['That sounds delicious. I’ll try it.','Perfect. Let’s go with that.','That sounds like a great match.']:['What else would you suggest?','Hmm. What else might go with this?','I’m not sure about that pairing.']
  :good?['Ah, that makes sense. Thank you!','Exactly what I wanted to know. Thanks!','Oh, I see! Thanks for explaining.','That helps a lot. Thank you.','Now I understand. Thanks!']
       :['Hmm. Are you sure about that?','Really? I thought it was different.','Could you double-check that for me?','That doesn’t sound quite right.'];
 return lines[(o.guest.look+o.table+(o.night||0))%lines.length]
}
// Lay out the entire sentence once. Only ink appears during the reveal.
// A single accessible copy lets a screen reader read it as ordinary text.
function questionText(q,animate){
 const text='“'+q+'”',prefs=document.body.classList;
 if(!animate||prefs.contains('instantText')||prefs.contains('still')||matchMedia('(prefers-reduced-motion: reduce)').matches)return '<p>'+subjectLabel(text)+'</p>';
 const letters=Array.from(text.normalize('NFC'));
 const interval=Math.min(8,1050/letters.length);
 // Reveal one group per display frame, even for the longest prompts.
 const stride=Math.ceil(16/interval),ink=[];
 for(let i=0;i<letters.length;i+=stride){
  const part=subjectLabel(letters.slice(i,i+stride).join(''));
  ink.push('<span style="--at:'+Math.round(i*interval)+'ms">'+part+'</span>')
 }
 return '<p><span class="fullQuestion">'+subjectLabel(text)+'</span><span class="typeLine" aria-hidden="true">'+ink.join('')+'</span></p>'
}
function optionList(o){
 return '<div class="answers">'+o.options.map((v,i)=>
  '<button onclick="answer('+i+')"><b>'+'ABCD'[i]+'</b><span>'+v+
  (o.tips?'<small>'+o.tips[i]+'</small>':'')+'</span></button>').join('')+'</div>'
}
function courseLabel(o){
 if(o.dish)return '<div class="topic"><span>Food pairing</span><span>Table '+tableDigits(o.table)+' · '+(o.courseLabel||'Dinner')+'</span></div>';
 if(o.inspectionCheck)return '<div class="topic"><span>Service check '+o.inspectionCheck+' / 2</span><span>'+bands[o.tier]+' · Foundations</span></div>';
 const key=bottleCalls.type(o);
 if(key)return '<div class="topic"><span>'+celebrations.badge(key)+bottleCalls.label(key)+'</span><span>'+o.prompt+'</span></div>';
 const topic=o.occasion?celebrations.badge(o.occasion)+(o.regular?'Regular · '+guestBook.name(o.regular):celebrations.topic(o.occasion)):'Guest question';
 return '<div class="topic"><span>'+topic+'</span><span>'+bands[o.tier]+' · '+(o.supplement?'Extra':o.certified?'Advanced':'Foundations')+'</span></div>'
}
function response(o){
 const right=o.good,mark=right?'✓':'×',answered=o.options.indexOf(o.choice),key=o.options.indexOf(o.a);
 const reward=right&&o.recovery?'<span class="guestReward">'+celebrations.badge('recovery')+'Up to +'+guestRecovery.satisfaction+' satisfaction this shift</span>':
  right&&o.occasion?'<span class="guestReward">'+celebrations.badge(o.occasion)+celebrations.feedback(o)+'</span>':'';
 const rep=right?3+(o.occasion?celebrations.reward(o.occasion,s.l,o.regular).rep:0):-5;
 return '<div class="outcome"><strong>'+mark+' '+(right?(o.recovery?'Resolved':'Correct'):(answered>=0?'<span class="chosenKey">'+'ABCD'[answered]+' · </span>':'')+'Incorrect')+'</strong><b>'+(right?'+'+rep:'−5')+' rep</b></div>'+reward+
  '<p class="guestReply">“'+guestReply(o)+'”</p>'+
  (!right?'<p class="theirPick chosenText">Your answer · '+(answered<0?'':'ABCD'[answered]+'. ')+o.choice+'</p>':'')+
  '<p class="answerKey">'+(key<0?'':'ABCD'[key]+'. ')+o.a+'</p><p class="reason">'+pairingReason(o,o.choice)+'</p>'+
  (o.lost?'<p class="theirPick">'+o.lost+'</p>':'')
}
function portraitLabel(o){
 return (o.recovery?'Guest asking for help with a wine order':o.technique?'Guest requesting bottle service':o.fault?'Guest with a wine concern':o.occasion?celebrations.topic(o.occasion):'Guest')+' at table '+o.table+(o.choice?(o.good?' smiling':' looking uncertain'):' asking a question')
}
function showQ(fresh=false){
 liveQuestion=null;
 if(tastingNight.show()||serviceNight.show())return;
 const o=s.pending;
 o.left??=s.time;
 if(!o.choice)Studio.start(o);
 // Saves that predate guest portraits still carry the party in the dining room.
 if(!o.guest)o.guest=seatedSpeaker(partyAt(o.table-1));
 box.dataset.mood='asking';
 const timer='<span id="live" role="timer"></span>';
 const clockControl='<button class="holdClock" aria-label="Pause game" aria-describedby="live" onclick="pause()">'+timer+'</button>';
 const leave='<button class="leave questionBack" aria-label="Back to the floor" onclick="backToFloor()">‹ Back</button>';
 const rail='<div class="serviceRail">'+leave+'<div class="myTable"><h2 id="dialogTitle" tabindex="-1" autofocus><svg viewBox="0 0 15 22" aria-hidden="true" shape-rendering="crispEdges">'+$('brand').innerHTML+'</svg><span>Table '+tableDigits(o.table)+'</span></h2>'+
  clockControl+'</div><div id="waiting" aria-label="Service status"><span id="queueNote"></span><span id="queueTime" hidden>T<span id="nextTable" class="tableDigits"></span> · <time id="nextCountdown"></time></span></div></div>';
 const speaker='<div class="guestScene"><canvas id="speaker" width="416" height="80" role="img" aria-label="'+portraitLabel(o)+'"></canvas></div>';
 const bottle=bottleCalls.type(o);
 const bubble='<div class="speech" onclick="this.classList.add(\'instant\')">'+questionText(bottle?o.voice:o.q,fresh&&!o.choice)+
  (bottle?'<div class="meal checkNote"><span>'+o.check+'</span></div>':'')+
  (o.dish?'<div class="meal">'+dishIcon(o.guest.plate)+'<span>'+(tastingNight.current()?'Course '+(partyAt(o.table-1).course+1)+' · '+o.guest.plate:o.dish)+'</span></div>':'')+'</div>';
 const body='<div class="conversationBody'+(bottle?' partyQuestion bottleCheck '+bottle:o.occasion?' partyQuestion':'')+'"><div id="replies" class="readingPane" tabindex="0">'+listNotes(o)+optionList(o)+'</div>'+
  '<div id="verdict" class="readingPane" tabindex="0" role="status" hidden></div></div>';
 // Keep the exact Serve next hit area free of answer controls on the next turn.
 const footer='<div class="actionBar">'+courseLabel(o)+
  '<div id="afterAnswer" hidden><button id="seeOptions" onclick="reviewAnswer()">Show choices</button>'+
  '<button id="returnFloor" aria-label="Back to the floor" hidden onclick="resume()">Back</button>'+
  '<button id="continueService" class="gold" onclick="resume(true)">Back to the floor</button></div></div>';
 modal(o.name,speaker+bubble+rail+body+footer,'q');
 if(o.choice)feedback();else live()
}
function reviewAnswer(){
 if(!s.pending?.choice)return;
 const show=$('replies').hidden;
 $('replies').hidden=!show;$('verdict').hidden=show;
 $('seeOptions').textContent=$('returnFloor').hidden?(show?'Explanation':'Show choices'):(show?'Answer':'Choices')
}
function feedback(){
 // Never rebuild the dialog, recenter it or scroll the question after an answer.
 const o=s.pending;
 screen='feedback';
 box.dataset.mood=o.good?'happy':'unsure';
 $('speaker').setAttribute('aria-label',portraitLabel(o));
 box.querySelectorAll('.answers button').forEach((b,i)=>{
  b.disabled=true;
  const v=o.options[i],ok=v===o.a;
  if(!ok&&v!==o.choice)return;
  b.className=ok?'right':'wrong';
  b.querySelector('b').textContent=ok?'✓':'×';
  b.setAttribute('aria-label','ABCD'[i]+'. '+v+(ok?', correct':', your answer'))
 });
 $('replies').hidden=true;
 const next=canServeAfterAnswer()?priorityTable():null,advance=!!next||quickGuest();
 $('waiting').hidden=!next;
 box.querySelector('.actionBar .topic').hidden=true;
 $('afterAnswer').hidden=false;
 $('afterAnswer').classList.toggle('hasNext',advance);
 $('returnFloor').hidden=!advance;
 $('seeOptions').textContent=advance?'Choices':'Show choices';
 $('verdict').hidden=false;
 $('verdict').innerHTML=response(o);
 const source=s.free?(s.free.quick?'Quick practice':'Free Play'):'Career';
 const event=privateEvent.current()?'Private event':tastingNight.current()?'Tasting menu':
  pairingNight.current()?'Wine discovery':regionalNight.current()?'Regional night':
  inspectionNight.current()?'Inspection':dinnerRush.current()?'Dinner rush':'';
 const shown=bottleCalls.type(o)?{...o,q:[o.voice,o.check].filter(Boolean).join(' · ')}:o;
 QuestionFeedback.mount($('verdict'),shown,source,[levels[s.l],event,o.dish].filter(Boolean).join(' · '));
 const back=$('continueService');
 back.textContent=next?'Serve next':advance?'Next guest':readyForReport()?closingAction():'Back to the floor';
 if(next){
  back.dataset.destination='Table '+(next.i+1);
  back.setAttribute('aria-label','Serve next · '+back.dataset.destination)
 }
 live();
 back.focus({preventScroll:true})
}
// A clock changes only at a displayed second, an answer, or a queue change.
let liveQuestion,liveSecond,liveRevision,liveLost,queueRevision=0;
function live(){
 const o=s.pending;if(!o)return;
 const second=o.choice?-1:Math.ceil(o.left);
 if(o===liveQuestion&&second===liveSecond&&liveRevision===queueRevision&&liveLost===o.lost)return;
 liveQuestion=o;liveSecond=second;liveRevision=queueRevision;liveLost=o.lost;
 const node=$('live'),waiting=$('waiting');if(!node||!waiting)return;
 const timed=!o.choice&&!s.free?.untimed;
 node.textContent=o.choice?'Paused':timed?clock(o.left):'Untimed';
 $('dialogTitle').classList.toggle('tableDue',timed&&timeWarning(o.left));
 node.classList.toggle('hurry',timed&&o.left<=20);
 const soon=$('queueTime');
 if(o.choice&&waiting.hidden){soon.classList.remove('tableDue');return}
 const other=priorityTable(),lost=!o.choice&&o.lost;
 const note=$('queueNote');
 note.classList.toggle('hurry',!!lost);
 note.textContent=lost?'Party left':other?calls.length+' waiting':'Party of '+o.guest.size;
 // On feedback the next clock remains visible but paused. No warning motion.
 soon.hidden=!!s.free?.untimed||!other||!!lost;
 soon.classList.toggle('tableDue',timed&&!soon.hidden&&timeWarning(other.left));
 if(!soon.hidden){
  $('nextTable').textContent=String(other.i+1);
  $('nextCountdown').textContent=clock(other.left);
  soon.classList.toggle('hurry',other.left<=20)
 }
}
;
/* portrait.js */
// Viewed from the sommelier's side of the table. Coordinates use the same
// pixel grid as the room renderer. Only backgrounds are cached across calls.
const guestPortrait=(()=>{
 const {round,sin,cos,floor,abs}=Math,roomsBehind=[];
 const fabric=['#983430','#18463b','#661f43','#162d51'];
 const bright=['#cf5748','#398064','#ad4872','#385881'];
 const brass='#dda360',white='#fff7d8';
 let surface,expression,previousPose,last=-1,started=0;
 function windowView(x,level){
  const lake=level===1;
  r(x-2,0,62,45,ink);
  const skies=lake?['#304967','#627891','#c1918b','#ffb878','#f58a56']:['#171c42','#28356a','#534d81','#ae5f78','#fd9565'];
  skies.forEach((v,j)=>r(x,j*8,58,8,v));
  for(let i=0;i<16;i++)r(x+((i*11)%56),3+(i*7)%19,1,1,i%3?ivory:'#bbb4f6');
  if(x<0){oval(x+17,13,4,4,'#ffedb0');glow(x+17,12,19)}
  if(lake){
   for(let i=0;i<58;i++){
    const dy=round(4*sin(i*.18)+3*cos(i*.07));
    r(x+i,24+dy,1,10-dy,'#3b4967');
    r(x+i,29+round(2*cos(i*.28)),1,6,'#203f4f')
   }
   r(x,33,58,9,'#496884');
   for(let i=0;i<19;i++)r(x+((i*11)%53),33+i%8,4,1,i%3?'#92a4ad':'#f6aa67')
  }else{
   for(let j=0;j<10;j++){
    const a=x+6*j,h=8+(j*7+abs(x))%16;
    r(a,42-h,6,h,j%2?'#282645':'#181b38');
    if(h>19)r(a+2,38-h,1,7,'#181b38');
    for(let k=0;k<h-2;k+=4){
     if((j+k)%3)r(a+1,44-h+k,2,2,j%3?gold:'#db8d68');
     r(a+4,44-h+k,1,1,j%2?'#c7815f':'#84aadd')
    }
   }
  }
  for(let i=1;i<=2;i++)r(x+19*i,0,2,42,ink);
  r(x,17,58,2,ink);r(x,42,58,4,ink);r(x,42,58,1,brass);
  if(level===0){
   for(let i=0;i<7;i++){
    const col=i%2?'#f8ce91':'#b73936',dx=x-1+9*i;
    r(dx,0,9,7,col);oval(dx+4,7,4,2,col);r(dx,2,9,1,'#fff4c044')
   }
  }else{
   const curtain=['','#205749','#822c4e','#1e446f'][level];
   for(const a of [x-2,x+52]){
    r(a,0,9,44,curtain);r(a+2,0,2,43,'#fff6d52f');r(a+6,0,2,43,'#100d2444');
    r(a,26,9,3,brass);r(a+2,26,5,1,white)
   }
  }
 }
 function fixture(x,level){
  r(x-1,0,2,14,ink);
  if(level>=2){
   for(let j=-2;j<=2;j++){
    const a=x+5*j,y=17-2*abs(j);
    r(a,8,1,y-4,brass);r(a-1,y,3,5,white);r(a-2,y+5,5,1,gold);
    glow(a,y+2,14)
   }
   r(x-11,9,23,2,gold);oval(x,24,2,2,white)
  }else{
   r(x-4,10,9,4,'#80352f');r(x-6,13,13,4,'#d1753c');
   r(x-8,16,17,3,brass);r(x-6,19,13,2,white);oval(x,21,3,2,ivory);
   r(x-4,11,2,5,'#ffb957')
  }
  glow(x,20,29)
 }
 function backdrop(level){
  if(roomsBehind[level])return roomsBehind[level];
  const bg=document.createElement('canvas');bg.width=416;bg.height=80;
  const prev=g;g=bg.getContext('2d');g.translate(208,0);
  try{
   r(-208,0,416,80,['#602e2b','#233d36','#452641','#13253e'][level]);
   for(let y=0;y<48;y+=6)for(let x=-216+(y%12?8:0);x<208;x+=16){
    if(!level){
     r(x,y,15,5,(x+y)%3?'#aa5038':'#903d34');r(x,y,14,1,'#dc825444')
    }else{
     r(x,0,2,46,'#100e2426');r(x+2,0,1,46,'#fdbd6610')
    }
   }
   for(const side of [-1,1]){
    windowView(side<0?-97:39,level);
    // Wine shelves flank the booth at wider aspect ratios.
    const a=side<0?-204:106;
    for(let j=0;j<3;j++){
     r(a,j*15,98,15,'#40202b');
     r(a,j*15+6,98,9,'#844637');
     for(let i=0;i<12;i++)bottle(a+5+i*8,13+j*15,i+j);
     r(a,13+j*15,98,3,'#562734');r(a,13+j*15,98,1,'#f3ae61')
    }
    for(const col of [side*33,side*101]){
     r(col-4,0,9,49,ink);r(col-3,0,7,47,level===3?'#d1a267':'#73352c');
     r(col-2,0,3,45,level===3?ivory:'#b8653d');
     for(const y of [1,5,41])r(col-5,y,11,2,brass)
    }
    fixture(side*35,level);fixture(side*126,level);
    plant(side*74,52);
    if(level>1)for(const d of [-6,1,6])oval(side*74+d,31+d%4,2,2,level===3?white:'#ff99a1');
   }
   r(-208,46,416,16,ink);r(-208,47,416,2,brass);r(-208,49,416,12,'#562535');
   // Upholstery matches the booths on this floor.
   r(-65,37,130,25,ink);r(-64,38,128,22,brass);r(-63,39,126,22,fabric[level]);
   for(let i=-62;i<62;i+=11){
    r(i,39,9,21,bright[level]);r(i,41,8,15,fabric[level]);r(i,40,8,1,'#fffadd38');
    r(i+3,47,2,2,level===3?gold:bright[level]);r(i+1,53,6,3,'#25153022')
   }
   r(-208,0,416,62,'#0d0b2433');
  }finally{g=prev}
  roomsBehind[level]=bg;
  return bg
 }
 // Match the liquid to the labelled bottle on a service call. A check
 // for a musty glass deliberately leaves the cork and color unremarkable.
 function sample(o){
  const isRed=cellar[o.needs[0]]?.color===1;
  const color=isRed?['#681635','#a02146','#f6546d']:o.fault==='oxygen'&&!o.good?
   ['#7e4127','#ac602c','#e49b41']:['#c98929','#dcaa46','#ffdf81'];
  if(!o.technique||o.good){
   oval(36,54,6,4,color[0]);r(30,51,13,4,color[1]);r(31,51,11,1,color[2]);
   if(o.fault==='fizz'&&!o.good||o.technique==='sparkling'){
    for(const [x,y] of [[34,54],[36,52],[38,55],[39,51],[36,49],[33,50]])r(x,y,1,1,white)
   }
  }
  r(31,48,2,5,'#fffbe4ca');r(41,54,1,2,white);
  // Foil, brass shoulder band and a small vineyard label.
  const dark=isRed?'#34192c':'#113339',body=isRed?'#532036':'#205249';
  const edge=isRed?'#a94552':'#63a98b',cap=isRed?'#ac203d':'#cf8b37';
  oval(-69,72,15,3,'#33172e70');oval(-69,70,12,3,'#9b663f');oval(-69,69,12,2,ivory);
  r(-79,38,20,32,ink);r(-77,35,16,4,ink);r(-75,33,12,4,ink);r(-74,16,10,18,ink);
  r(-78,39,18,30,dark);r(-77,38,12,30,body);r(-76,36,14,6,body);
  r(-74,34,10,5,body);r(-73,18,8,17,body);r(-72,25,2,10,edge);
  r(-76,39,3,27,edge);r(-74,37,2,3,edge);r(-76,40,1,5,white);
  r(-73,17,8,10,cap);r(-75,17,12,4,ink);r(-74,17,10,3,cap);r(-73,17,3,2,ivory);
  r(-73,25,8,2,gold);r(-72,26,1,1,white);
  r(-78,46,18,18,brass);r(-77,47,15,15,ivory);r(-75,49,11,1,cap);
  r(-71,51,4,5,body);r(-73,53,8,3,body);r(-75,55,12,2,body);
  r(-75,59,11,1,cap);r(-75,61,8,1,brass);
  if(o.technique==='sparkling'){
   r(-74,18,10,15,'#dca548');r(-73,18,2,12,white);r(-74,24,10,2,'#802539');r(-75,32,12,3,gold);
   oval(-69,53,6,6,'#9e3950');r(-71,50,4,6,gold);r(-72,52,6,2,gold)
  }
  if(o.technique)return serviceTray(o,color);
  // A second, clean tasting glass on its own linen mat.
  r(53,67,26,7,'#51263577');r(53,66,25,7,ivory);r(54,71,23,1,'#c0845b');
  oval(65,69,7,2,brass);oval(65,68,7,1,white);r(64,55,3,13,'#86a8ad');r(64,55,1,13,white);
  oval(65,52,8,5,'#c4d8df');r(57,40,17,13,'#9dc8d9a8');r(57,40,17,1,white);
  r(57,41,1,11,ivory);r(73,41,1,11,ivory);
  if(o.good||o.code==='fault-cork-3'){
   oval(65,52,7,4,color[0]);r(58,49,15,4,color[1]);r(59,49,13,1,color[2])
  }
  r(59,43,2,8,white);r(61,42,2,2,ivory);r(70,48,1,5,white)
 }
 // A folded napkin on a brass salver keeps the equipment out of sight
 // during the question. Show the relevant service detail after a success.
 function serviceTray(o,color){
  oval(67,71,17,4,'#35203966');oval(67,69,17,4,brass);oval(67,68,16,3,ivory);
  r(54,65,26,5,'#caac93');r(54,64,26,4,white);r(55,66,24,1,'#e1d0b7');
  if(!o.good){r(67,64,5,4,'#78405a');r(69,64,1,4,gold);return}
  if(o.technique==='cork'){
   r(61,60,13,7,'#8f492a');r(62,60,11,5,'#d39a5d');r(61,60,3,5,'#f5d89a');
   for(const x of [65,68,70])r(x,61+x%3,1,1,'#673728')
  }else if(o.technique==='temp'){
   r(54,45,26,7,'#2c3f63');r(56,52,22,10,'#425a76');r(57,62,20,5,'#aad5e6');
   r(56,46,22,6,'#d8edee');r(57,52,20,11,'#83aab9');r(59,48,3,17,white);r(69,48,6,15,'#526f93');
   oval(67,45,13,4,white);oval(67,45,12,3,'#47688c');
   for(const [x,y] of [[60,43],[65,41],[69,44]]){r(x,y,5,4,'#97d3ef');r(x,y,4,1,white)}
   r(53,49,28,2,gold)
  }else if(o.technique==='sediment'||o.technique==='decant'&&o.code!=='service-decant-2'){
   r(63,36,8,17,'#b0d5dc99');r(62,35,10,2,white);r(63,37,1,15,white);r(70,37,1,15,ivory);
   for(let j=0;j<10;j++){
    r(63-j,51+j,8+j*2,1,'#bbdce697');r(63-j,51+j,2,1,white);r(69+j,51+j,2,1,ivory)
   }
   oval(67,62,14,5,'#bdd4dc');oval(67,62,12,4,color[0]);r(56,59,23,4,color[1]);
   r(57,58,21,2,color[2]);r(59,57,2,6,white);r(61,55,2,3,white)
  }else{
   oval(67,66,7,1,brass);r(66,52,2,14,ivory);
   oval(67,51,7,5,'#c5e3ef');r(60,39,15,13,'#acd4e08c');r(60,39,15,1,white);
   r(61,40,1,11,white);r(73,40,1,10,ivory);r(64,42,2,7,white);
   if(o.technique==='sparkling'&&o.code!=='service-sparkling-4'){
    oval(67,51,6,4,color[0]);r(61,47,13,5,color[1]);r(62,46,11,2,ivory);
    r(66,50,1,1,white);r(69,48,1,1,white);r(70,52,1,1,white)
   }
  }
 }
 // Leather wine list with gilt corners. Keep the guest's privacy and
 // avoid displaying any of the answers on the illustrated pages.
 function recoveryList(o){
  const red=cellar[o.needs[0]]?.color===1;
  if(o.recovery==='cork'||o.recovery==='taste'||o.recovery==='swap'){
   oval(36,54,6,4,red?'#741735':'#b47425');r(30,51,13,3,red?'#941939':'#e0ac47');
   r(31,51,11,1,red?'#e65a67':'#ffe694');r(31,48,2,5,'#fffbe4ca');r(41,54,1,2,white)
  }
  oval(-73,72,18,3,'#45233866');
  r(-89,35,32,37,ink);r(-88,36,30,35,'#751e40');
  r(-86,38,26,30,brass);r(-85,39,24,28,'#933551');
  r(-84,36,1,35,'#5d1b35');r(-82,40,1,26,'#ed9c6c');
  for(const y of [43,59])r(-79,y,15,1,gold);
  r(-78,62,13,1,ivory);r(-74,46,5,4,gold);r(-73,50,3,2,gold);
  r(-72,52,1,4,ivory);r(-75,56,7,1,gold);r(-86,69,26,1,ivory);
  // An open spread on the linen. The bookmark brightens on resolution.
  oval(66,72,18,3,'#35203966');r(49,56,35,16,'#641d39');r(50,55,33,15,brass);
  for(const x of [51,67]){
   r(x,54,15,15,ivory);r(x+2,56,11,2,'#9b3345');
   for(let j=0;j<3;j++){r(x+2,60+j*3,6+j,1,'#b37c55');r(x+11,60+j*3,2,1,'#b37c55')}
  }
  r(66,55,1,14,'#844230');r(69,64,3,9,o.good?'#428563':'#bf4261');r(70,72,1,1,gold)
 }
 function linen(level,meal,check,pour){
  r(-208,60,416,20,ink);
  const cloth=['#ffdc9f','#945537','#ffe6c2','#fff4db'][level];
  r(-208,62,416,18,cloth);
  if(level===0){
   for(let j=0;j<4;j++)for(let i=-21;i<=21;i++){
    r(i*10-5,62+j*5,10,5,(i+j)%2?'#d46450':'#ffd696')
   }
   for(let x=-207;x<208;x+=5)r(x,62,1,18,'#fff7d32b')
  }else if(level===1){
   for(let y=63;y<80;y+=6){r(-208,y,416,1,'#6b382d');r(-208,y+1,416,1,'#d89458')}
   r(-35,62,70,18,ivory)
  }else{
   for(const sign of [-1,1]){
    const x=sign*54;
    r(x-6,62,13,18,fabric[level]);r(x-5,62,1,18,brass);r(x+5,62,1,18,brass)
   }
  }
  r(-208,62,416,1,white);
  oval(0,73,22,7,'#35203966');oval(0,71,21,8,'#985933');oval(0,70,20,8,ivory);
  oval(0,70,19,7,'#cfa97b');oval(0,70,18,6,white);
  if(meal&&recipes[meal])g.drawImage(dishSprite(meal),-16,64,32,13);
  for(const x of [-26,26]){
   r(x,65,2,12,'#744647');r(x,65,1,11,'#ffffff');
   if(x<0){r(x-1,65,4,3,'#b8a69f');r(x-1,64,1,3,white);r(x+2,64,1,3,white)}
   else r(x+1,70,2,8,'#c38b4e')
  }
  // Stem, bowl and reflections.
  oval(36,71,8,2,'#45233866');oval(36,70,6,1,'#ffeabf');r(35,58,2,12,ivory);
  r(29,46,15,9,'#ffd89b88');r(30,45,13,1,white);r(29,47,1,8,white);r(43,47,1,8,white);
  oval(36,55,7,4,'#f8d6af');
  // On pairing nights the glass stays empty until the diner accepts.
  if(pour==='empty'){
   oval(36,54,6,4,'#c3def0');r(30,51,13,3,'#bbd4e0');r(31,48,2,7,white)
  }else if(!check?.technique&&!check?.recovery){
   const colors=pour==='white'?['#c78a32','#efbc4f','#fff399','#ffe476']:
    pour==='amber'?['#813814','#ae5316','#ffa047','#e88539']:['#741735','#8a1939','#e65a67','#ff8392'];
   oval(36,54,6,4,colors[0]);r(30,51,13,3,colors[1]);
   r(31,51,11,1,colors[2]);r(31,48,2,5,'#fffbe4ca');r(41,54,1,2,colors[3])
  }
  oval(-47,71,10,3,'#44203466');oval(-47,70,8,3,'#844230');oval(-47,69,8,2,gold);
  r(-52,54,11,15,'#b9652c');r(-51,53,9,15,'#ffcb69');r(-50,53,5,15,'#ffe595');r(-49,53,2,15,white);r(-51,52,9,1,white);
  r(-47,49,1,4,ink);
  if(check?.recovery){recoveryList(check);return}
  if(check){sample(check);return}
  for(const side of [-1,1]){
   g.save();g.translate(side*91,70);g.scale(2,2.4);bottle(0,0,side<0?1:2);g.restore()
  }
 }
 function dinerPose(guest,mood,t,still){
  const {look,side}=guest,happy=mood==='happy',unsure=mood==='unsure';
  const nod=!still&&happy&&t<1.3?round(3*sin(2.5*Math.PI*t)**2):0;
  const shake=!still&&unsure&&t<1?round(3*sin(4*Math.PI*t)*(1-t)):0;
  const turn=!still&&!happy&&!unsure&&t<.16?-side:0;
  const idle=still?0:round(.75*sin(t*2.4));
  const blink=!turn&&!still&&(t+.031*look)%3.7>3.55;
  const talking=!turn&&!still&&t<(happy||unsure?1.6:2.5)&&sin(t*15)>.05;
  return {shake,lift:nod+idle,turn,blink,talking}
 }
 function diner(guest,mood,t,still,pose=dinerPose(guest,mood,t,still)){
  const {look}=guest,colors=guestPalette(look),happy=mood==='happy',unsure=mood==='unsure';
  const {shake,lift,turn,blink,talking}=pose;
  g.save();g.translate(shake,68+lift);
  // Render the actual seated sprite. The extra pixels animate its expression.
  g.save();g.scale(3,3);person(0,0,look,turn,false,0,false,true);g.restore();
  r(-20,-15,40,5,'#1f123133');r(-23,-23,4,3,'#fff7e02b');r(19,-23,4,3,'#fff7e02b');
  r(-6,-23,12,2,'#22102b55');r(-4,-21,8,2,'#22102b44');
  r(-17,-58,3,5,'#ffffff22');r(-4,-60,9,2,'#ffffff16');
  if(!turn){
   for(const sign of [-1,1]){
    const a=sign===-1?-9:6;
    if(blink||happy){
     r(a,-39,6,6,colors.skin);r(a,-36,6,2,ink);
     if(!blink){r(a,-36,2,4,ink);r(a+4,-36,2,4,ink)}
    }else{
     r(a+1,-38,2,2,white);
     if(unsure){r(a-1,-42,8,2,ink);r(a+(sign<0?4:-1),-41,3,3,ink)}
    }
    r(sign===-1?-14:11,-32,5,2,happy?'#e85c5266':'#c94a4333')
   }
   r(-6,-29,12,5,colors.skin);
   if(happy){
    r(-7,-30,2,3,ink);r(5,-30,2,3,ink);r(-5,-29,10,4,ink);r(-4,-29,8,2,white);
    if(talking)r(-3,-26,6,2,'#cf5861')
   }else if(unsure){
    r(-5,-29,10,2,ink);r(-7,-28,3,3,ink);r(4,-28,3,3,ink);
    if(talking)r(-3,-28,6,3,ink)
   }else if(talking){r(-3,-29,6,5,'#481c2c');r(-2,-26,4,2,'#e88876')}
   else r(-4,-27,8,2,'#401c28')
  }
  if(guest.dress)occasionArt.attire(guest.dress);
  g.restore();
  // Cuffs and hands at the table edge.
  for(const sign of [-1,1]){
   const a=sign<0?-24:15;
   r(a,56,9,5,colors.shirt);r(a,59,9,2,'#30163255');
   r(a,61,9,4,ink);r(a+1,60,7,4,colors.skin);r(a+1,63,6,1,'#5e1e3244')
  }
  if(happy)for(const [x,y] of [[-29,30],[28,10],[32,35]]){
   const d=still?3:round(2+sin(x+t*5));
   r(x-d,y,2*d+1,1,gold);r(x,y-d-1,1,2*d+3,gold);r(x-1,y-1,3,3,white)
  }
 }
 function paint(now){
  const canvas=$('speaker'),o=s.pending;
  if(!canvas||!o?.guest)return;
  const still=document.body.classList.contains('still');
  // The conversation stays mounted. Replay just the character's reaction.
  if(canvas!==surface||expression!==box.dataset.mood){
   surface=canvas;expression=box.dataset.mood;started=now;last=-1;previousPose=null
  }
  if(last!==-1&&(still||now-last<48))return;
  last=now;
  const t=still?0:(now-started)/1000,prior=g;
  const pose=dinerPose(o.guest,expression,t,still),prev=previousPose;
  pose.flick=still?0:round(sin(7*t)*cos(4*t));
  // Most reading frames show exactly the same pixels. Keep the timing of
  // blinks and candlelight. Sparkles and birthday candles also move on their own.
  if(prev&&expression!=='happy'&&o.occasion!=='birthday'&&
     pose.lift===prev.lift&&pose.shake===prev.shake&&pose.turn===prev.turn&&
     pose.talking===prev.talking&&pose.blink===prev.blink&&pose.flick===prev.flick)return;
  previousPose=pose;
  g=canvas.getContext('2d');g.save();g.imageSmoothingEnabled=false;
  try{
   g.drawImage(backdrop(s.l),0,0);
   g.translate(208,0);
   if(o.occasion)occasionArt.festoon(o.occasion);
   diner(o.guest,expression,t,still,pose);
   linen(s.l,o.guest.plate,bottleCalls.type(o)?o:null,o.dish?(o.good?o.glass:'empty'):null);
   const flick=pose.flick;
   oval(-47,48,2,3,'#ffb335');r(-47+flick,43,1,6,ivory);r(-48,47,3,3,white);
   glow(-47,49,22+flick*2);
   if(o.occasion==='birthday')occasionArt.cake(t);
   if(o.occasion==='anniversary')occasionArt.roses();
   if(o.occasion)occasionArt.setting(o.occasion);
  }finally{g.restore();g=prior}
 }
 // A still of the same seat and room, with the notebook finally in view.
 function printCritic(report,guide=false){
  const canvas=$(guide?'guidePortrait':'criticPortrait');
  if(!canvas?.getContext)return;
  const {look,stars,met}=guide?report.inspection:report.critic;
  const prev=g;g=canvas.getContext('2d');g.save();
  try{
   g.drawImage(backdrop(report.level),-160,0);g.translate(48,0);
   diner({look,side:1},guide?(met?'happy':'unsure'):stars>=4?'happy':stars<=2?'unsure':'',0,true);
   r(-48,64,96,16,ink);r(-48,65,96,15,'#884534');r(-48,65,96,2,'#cd7650');
   r(-48,76,96,1,'#542e36');r(-42,71,10,1,'#d07446');r(31,73,14,1,'#d07446');
   // Bound notebook and fountain pen.
   r(-20,63,39,17,ink);r(-19,64,37,16,'#73314a');r(-17,62,33,16,'#ca9254');
   for(const x of [-16,0]){
    r(x,61,15,15,ivory);r(x+1,62,13,13,white);
    for(let j=0;j<4;j++)r(x+2,64+3*j,j%2?7:11,1,'#99664f')
   }
   for(let j=0;j<12;j++){r(6+j,71-j,3,3,ink);r(7+j,71-j,1,1,j<4?brass:'#547b8d')}
   r(5,73,2,2,gold);r(15,62,2,2,gold);
   if(guide){
    // Only the published portrait shows the inspector's pocket guide.
    r(22,55,21,24,ink);r(23,55,19,23,brass);r(24,56,17,19,'#193d37');
    r(25,56,2,19,'#0c2725');r(29,59,10,1,gold);r(29,71,10,1,brass);
    r(31,62,6,4,gold);r(33,66,2,3,gold);r(31,69,6,1,gold);
    r(25,76,16,1,ivory);r(36,75,3,5,'#b23632')
   }
   // Wineglass with a glint on the rim.
   r(-36,60,2,11,ivory);r(-40,70,10,1,ivory);r(-39,69,8,1,brass);
   oval(-35,55,6,6,'#fff6c666');r(-41,48,13,7,'#fff6c655');
   oval(-35,56,5,4,'#731935');r(-40,54,11,2,'#b94451');
   r(-41,48,13,1,white);r(-40,50,1,6,white);r(-39,55,1,3,'#fff8caaa')
  }finally{g.restore();g=prev}
 }
 function release(){surface=previousPose=null}
 return {paint,backdrop,printCritic,diner,release}
})();
