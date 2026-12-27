/* library.js */
// A still, low-resolution study scene. Draw in local coordinates so opening
// the Academy never touches the service canvas, character or random deck.
function drawStudyRoom(canvas){
 if(!canvas?.getContext)return;
 const c=canvas.getContext('2d');
 let seed=134;
 const rnd=n=>((seed=(Math.imul(1664525,seed)+1013904223)>>>0)>>>8)%n;
 const ink='#1c1126',oak='#612d32',honey='#d18747',gold='#ffbc61',light='#fff6bc',pine='#173337';
 function b(x,y,w,h,color){
  c.fillStyle=color;c.fillRect(Math.floor(x),Math.floor(y),Math.ceil(w),Math.ceil(h))
 }
 function halo(x,y,size,color){
  const g=c.createRadialGradient(x,y,0,x,y,size);g.addColorStop(0,color);g.addColorStop(1,'#ff962100');b(x-size,y-size,size*2,size*2,g)
 }
 function edge(x,y,w,h){
  b(x-1,y-1,w+2,h+2,ink);b(x,y,w,h,oak);b(x,y,w,1,honey);b(x+1,y+1,w-2,1,'#a0533c');b(x,y+h-1,w,1,'#371c2a')
 }
 function star(x,y){
  b(x-1,y,3,1,'#ffb987');b(x,y-2,1,5,'#ffbf83');b(x,y,1,1,light)
 }
 b(0,0,224,100,ink);
 // Layered hills in the arched west window.
 const sky=['#413570','#654780','#875287','#ad5b7b','#d46c7a','#ef876f','#ffae67','#ffdb89'];
 for(let y=0;y<41;y++)b(61,y,102,1,sky[Math.floor(y/5.3)]);
 for(let n=0;n<26;n++)b(62+rnd(96),2+rnd(20),1,1,'#ffe7bf99');
 for(let n=0;n<22;n++)b(62+rnd(86),19+rnd(17),4+rnd(15),1,'#ffbb8555');
 halo(127,31,25,'#ffce57cb');
 [5,9,11,11,13,13,13,13,13,11,11,9,5].forEach((w,i)=>b(127-(w>>1),25+i,w,1,light));
 b(115,34,26,1,'#ffca70');
 for(let x=61;x<163;x++){
  b(x,36+3*Math.sin(x*.13)+rnd(2),1,25,'#ab5970');
  b(x,41+4*Math.sin(x*.075+1)+rnd(2),1,32,'#644969');
  b(x,46+3*Math.sin(x*.09)+rnd(2),1,30,'#3c365a')
 }
 function villa(x,y,w,h){
  b(x,y,w,h,'#ba7152');b(x+w-3,y,3,h,'#83404b');
  for(let i=0;i<3;i++)b(x-1+i,y-1-i,w+2-i*2,1,'#582e49');
  for(let i=2;i<w-2;i+=4)b(x+i,y+1,1,2,gold)
 }
 villa(87,41,12,6);villa(97,37,5,9);villa(103,42,8,5);
 for(const [x,y] of [[80,35],[84,39],[137,41],[143,34],[148,29],[151,37],[76,32]]){
  b(x,y,1,20,ink);b(x-1,y+3,3,13,'#292647');b(x-2,y+8,5,10,'#292647');b(x+1,y+4,1,6,'#55314e')
 }
 for(let y=50;y<71;y++){
  b(61,y,102,1,'#483851');
  for(let i=-13;i<14;i++){
   const x=112+i*(4+(y-50)*.6);
   b(x,y,2+(y-50)*.35,1,rnd(3)?'#26344a':'#343c47');
   b(x,y,1+rnd(2),1,rnd(2)?'#cb724f':'#854659')
  }
 }
 for(let y=0;y<21;y++){
  const dx=Math.round(32*(1-Math.sqrt(1-((20-y)/20)**2)));
  for(const x of [64+dx,159-dx]){
   b(x<111?54:x,y,x<111?x-54:170-x,1,oak);
   b(x-2,y,4,1,'#3c2133');b(x,y,1,1,honey)
  }
 }
 for(const x of [63,110,158]){
  b(x,0,4,68,'#3e2134');b(x+1,0,1,67,'#874039');b(x+3,2,1,67,'#af553c')
 }
 for(const y of [17,49]){b(65,y,95,3,'#432133');b(66,y+2,94,1,'#a35241')}
 edge(59,65,107,5);
 // Carved shelves, old books and a framed map.
 function shelf(x,y,w){
  b(x,y-19,w,19,'#24162a');
  const shades=['#834047','#3c5364','#90432e','#387065','#b26543','#542e45','#4b4365'];
  for(let k=1;k<w-3;){
   const h=8+rnd(9),a=2+rnd(4),z=x+k;
   b(z,y-h,a,h,shades[rnd(shades.length)]);b(z,y-h,1,h,'#ffcb8b36');b(z+a-1,y-h,1,h,'#2b142da6');
   b(z,y-h+2,a-1,1,'#de9453');b(z,y-3,a-1,1,'#cd735088');
   if(a>3)b(z+1,y-h+4,1,2,'#ffc774a0');
   k+=a+rnd(2)
  }
  edge(x,y,w,4)
 }
 for(const x of [0,166]){
  for(const y of [7,28,49,70])shelf(x,y,59);
  for(const z of [x,x+54]){edge(z,0,5,74);b(z+1,0,1,74,'#9e5338');for(const y of [4,61])edge(z-1,y,7,4)}
 }
 for(let y=0;y<70;y++){
  const w=Math.round(16*(1-Math.min(1,y/51))**2+3+Math.max(0,y-52)*.25);
  for(const x of [59,165-w]){
   b(x,y,w,1,'#641d39');b(x+1,y,1,1,'#ab3742');b(x+w-2,y,1,1,'#3b1730');
   if(w>6)b(x+w*.58,y,2,1,'#a52f3d')
  }
 }
 for(const x of [58,160]){b(x,48,6,3,honey);b(x,49,6,1,gold)}
 edge(172,10,41,36);b(174,12,37,32,'#d2925d');b(175,13,35,30,'#f2bf7c');
 for(let y=14;y<43;y++){
  const w=13+Math.round(Math.sin(.32*y)*4)+rnd(5);
  b(176,y,w,1,'#b4714b');
  if(y>15&&y<39)b(177+rnd(4),y,w-4,1,rnd(3)?'#918856':'#a58a4f');
  b(190+3*Math.cos(.4*y),y,1,1,'#794746')
 }
 for(const [x,y] of [[185,18],[190,29],[184,34]]){b(x,y,3,3,'#a22e3b');b(x,y,1,1,light)}
 b(202,18,1,10,oak);b(199,21,7,1,oak);b(198,37,9,1,'#a86a48');b(201,39,6,1,'#a86a48');
 // Tufted leather chair and the desk.
 edge(92,53,40,20);edge(96,50,32,11);b(95,54,34,20,'#79263a');b(98,52,28,3,'#a63745');
 for(let k=0;k<3;k++)for(let x=98;x<128;x+=8){b(x+k%2*4,56+k*5,2,2,'#4c2035');b(x+k%2*4,56+k*5,1,1,honey)}
 b(0,70,224,30,'#884038');
 for(let y=71;y<95;y+=5){b(0,y,224,1,oak);for(let i=0;i<20;i++)b(rnd(220),y+1+rnd(4),3+rnd(18),1,'#c8653e64')}
 edge(0,95,224,6);b(0,96,224,1,'#f3a457');
 function pile(x,y,w,colors){
  for(const color of colors){
   let left=x+rnd(6);
   b(left-2,y-6,w+4,7,ink);b(left,y-6,w,6,color);b(left+4,y-5,w-4,3,'#e9af71');b(left+4,y-4,w-6,1,'#b86643');b(left+1,y-5,1,4,gold);y-=6
  }
 }
 pile(2,86,32,['#6f273f','#18463e','#9b3936','#3b3a55']);
 pile(188,90,29,['#9e3346','#234135','#953e32']);
 // Green glass reading lamp.
 halo(64,57,57,'#ffb12593');halo(63,73,40,'#ffc03bad');
 b(44,79,24,3,oak);b(46,77,20,3,honey);b(49,76,14,1,gold);b(53,46,5,31,oak);b(54,46,2,30,gold);
 b(54,43,15,4,honey);b(55,44,12,1,gold);b(62,32,4,9,honey);b(63,32,2,8,gold);
 b(44,47,40,3,ink);b(45,46,38,3,gold);b(48,48,32,2,light);
 for(let i=0;i<11;i++){
  const dx=Math.max(0,6-i);
  b(45+dx,36+i,38-2*dx,1,pine);
  if(i)b(46+dx,36+i,35-2*dx,1,i<4?'#45aa83':i<8?'#197e62':'#0d554c')
 }
 b(54,37,17,1,'#90eb99');b(51,39,4,2,'#bcfcbb');b(49,41,3,3,'#62d397');b(79,50,1,14,gold);b(78,62,3,3,honey);
 // Open notebook with stitched binding, pencilled lines and ribbon.
 b(78,87,66,6,'#401f2b');b(79,90,65,2,'#c16939');
 for(let y=0;y<20;y++){
  const w=25+Math.floor(y*.31);
  b(112-w-2,70+y,w*2+4,1,'#702938');
  for(let i=0;i<w;i++){
   const dy=i<3?3-i:i>w-5?1:0;
   b(111-i,68+y+dy,1,1,y>16?'#db944b':i<3?'#eeb362':'#fff3b9');
   b(112+i,68+y+dy,1,1,y>16?'#c08749':i<3?'#c48c4f':'#f9d899')
  }
 }
 for(let i=0;i<5;i++){b(89-i,71+i*3,15+rnd(6),1,'#bc7b4b');b(117,71+i*3,12+rnd(6),1,'#ab6846')}
 b(110,84,3,11,'#bc3544');b(111,85,1,8,'#f56850');
 // Burgundy bottle, glass of red and ink pen.
 halo(169,72,24,'#e4863e60');
 b(163,76,25,4,oak);b(171,34,7,18,ink);b(168,49,13,28,ink);b(166,52,17,26,ink);
 b(172,36,5,13,pine);b(169,50,11,25,pine);b(167,53,15,21,pine);b(168,53,2,20,'#407061');
 b(171,34,7,8,'#a73744');b(172,35,2,6,'#fc7755');b(171,41,7,1,gold);
 b(167,58,14,12,'#d89b64');b(168,58,11,11,'#ffdf90');b(171,60,5,4,'#983446');b(170,66,8,1,'#85303d');
 b(145,82,17,2,oak);b(152,70,2,13,'#edc6a4');b(147,81,12,2,'#ffdfa5');
 [13,13,13,15,15,15,15,15,15,13,11,9,7,3].forEach((w,i)=>{
  const x=153-(w>>1);
  b(x,58+i,w,1,i===0?'#f9d9ae':i>6?'#831539':'#ffdfba54');
  if(i===7)b(x,65,w,1,'#fd5060');b(x,58+i,1,1,'#ffdc9e');b(x+w-1,58+i,1,1,'#dd9691')
 });
 b(148,60,2,5,light);star(161,54);star(43,46);star(133,12);
 for(let i=0;i<18;i++)b(57+i,90-Math.floor(i/3),3,2,i>14?gold:ink)
}
;
/* academy.js */
// A separate notebook for this browser. No shift state, restaurant deck or
// career journal is written by the Academy, even when opened between tables.
const academy=(()=>{
 const key='sommAcademyV1';
 const subjects={
  'Wine basics':['Wine basics','Reading a label'],
  'Grapes & geography':['Grapes and countries','Wine regions'],
  'Vineyard & cellar':['In the vineyard','In the cellar','Vineyard sites'],
  'Tasting':['Tasting','Wine faults'],
  'Wine service':['Wine service','Table service','Hospitality','Bottle sizes','Bottle service','Guest recovery'],
  'Choosing a bottle':['Choosing a bottle'],
  'Food pairing':['Food pairing'],
  'Sparkling & sweet wines':['Sparkling & dessert wines','Sparkling wine','Sweet and fortified','Sweet and fortified wines','Champagne'],
  'Beer & cider':['Beer & cider'],'Sake':['Sake'],'Spirits & liqueurs':['Spirits','Liqueurs & aperitifs'],'Cocktails':['Cocktails']
 };
 const topics=new Map(Object.entries(subjects).flatMap(([k,v])=>v.map(n=>[n,k])));
 const topic=n=>topics.get(n)||'Regional wines';
 const areas=new WeakMap();
 function area(r){
  if(!areas.has(r))areas.set(r,r.drink||r.dish?'':questionArea(r)||'');
  return areas.get(r)
 }
 const rows=new Map(byCode);
 // Service scenarios are for revisiting actual misses, never for drawing
 // a new question in a general quiz or flashcard deck.
 for(const bank of [wineFaults,bottleService,guestRecovery]){
  for(const [code,row] of bank.cases)rows.set(code,row)
 }
 // Pairing dinners supply retries, without adding their menu to ordinary quizzes.
 for(const [code,row] of inspectionService)rows.set(code,row);
 for(const [code,row] of regionalNight.rows)rows.set(code,row.dish?{...row,q:row.dish.split(' · ')[1]+' · '+row.q}:row);
 for(const [code,row] of pairingNight.rows)rows.set(code,{...row,q:row.dish.split(' · ')[1]+' · '+row.q});
 // A limited Free Play list may have substituted a style for a bottle.
 for(const row of byCode.values())if(row.dish)rows.set('style:'+row.code,stylePair(row));
 // A VIP chooses a bottle and a service action together. The Academy
 // revisits that bottle pairing without adding Career events to quizzes.
 const codeOf=r=>r.dish&&!r.occasion&&r.a!==rows.get(r.code)?.a?'style:'+r.code:r.code;
 const sources=['Career','Free Play','Academy'];
 const blank=()=>({version:1,items:{},history:[],recent:[],answered:0,correct:0,cleared:0,quizzes:0,seq:0,round:null});
 let data,raw,warning='',blocked=false;
 let savedItems,planner,openCodes,artwork,lastTap;
 function changed(){savedItems=planner=openCodes=null}
 const esc=subjectLabel;
 const count=(n,word)=>n+' '+word+(n===1?'':'s');
 function note(code,entry,source){
  changed();
  const v=data.items[code]??={n:0,right:0};
  v.open=true;v.order=++data.seq;v.source=source;
  v.choice=entry.expired?-1:rows.get(code).options.indexOf(entry.choice);
  v.expired=!!entry.expired
 }
 function saveBook(){
  if(blocked)return;
  if(read(key)!==raw){
   blocked=true;warning='This notebook changed in another tab. Reload to use the latest copy. New practice is in memory only.';return
  }
  // Keep the round and notebook atomic. Advancing to the next prompt
  // doesn't change any of the saved scores, so reuse their encoding.
  const {items,...rest}=data;
  savedItems??=JSON.stringify(items);
  const json=JSON.stringify(rest).slice(0,-1)+',"items":'+savedItems+'}';
  if(storeValue(key,json)){raw=json;warning=''}
  else warning='Storage unavailable. New practice will be lost when you reload.'
 }
 const validRound=r=>r&&typeof r.title==='string'&&Array.isArray(r.cards)&&r.cards.length&&r.cards.length<=20&&
  Number.isInteger(r.index)&&r.index>=0&&r.index<r.cards.length&&new Set(r.cards.map(c=>c?.code)).size===r.cards.length&&r.cards.every((c,i)=>{
   const row=rows.get(c?.code);
   return row&&Array.isArray(c.order)&&c.order.length===4&&c.order.every(Number.isInteger)&&c.order.slice().sort().join('')==='0123'&&
    (c.pick==null?i>=r.index:i<=r.index&&c.order.includes(c.pick))
  });
 function loadBook(){
  if(data)return;
  raw=read(key);changed();
  if(raw!==null){
   try{
    const o=JSON.parse(raw);
    if(o.version!==1||!o.items||Array.isArray(o.items)||typeof o.items!=='object'||!Array.isArray(o.history)||!Array.isArray(o.recent))throw Error();
    const valid=n=>Number.isSafeInteger(n)&&n>=0;
    if(![o.answered,o.correct,o.cleared,o.quizzes,o.seq].every(valid)||o.correct>o.answered||
      !o.recent.every(n=>n===0||n===1)||o.round!=null&&!validRound(o.round))throw Error();
    for(const [k,v] of Object.entries(o.items)){
     if(!rows.has(k)){delete o.items[k];continue}
     if(!valid(v?.n)||!valid(v.right)||v.right>v.n||v.open&&(!valid(v.order)||!valid(v.source)||!sources[v.source]))throw Error()
    }
    o.recent=o.recent.slice(-20);
    o.history=o.history.filter(h=>typeof h?.title==='string'&&valid(h.when)&&h.when<=8640000000000000&&valid(h.n)&&valid(h.right)&&h.right<=h.n).slice(0,20);
    data=o;
    if(data.serviceHistoryImported===true)return
   }catch{blocked=true;warning='Stored study data couldn’t be read. It was left untouched. Practice is in memory only.'}
  }
  // Older notebooks omitted the three kinds of service call. Recover what
  // is still in the history without reopening any already-cleared question.
  const existing=!!data,imports=[];
  data??=blank();
  for(const state of [backup(),savedService||s]){
   if(!Array.isArray(state?.log))continue;
   for(let i=state.log.length-1;i>=0;i--){
    const o=state.log[i];
    if(!o||!(o.good===false||o.expired))continue;
    const code=codeOf(o);
    if(existing&&(!bottleCalls.type(o)||data.items[code]))continue;
    if(rows.has(code))imports.push(o)
   }
  }
  for(const o of imports)note(codeOf(o),o,0);
  data.serviceHistoryImported=true;
  if(!existing||imports.length)saveBook()
 }
 function missed(o){
  if(!o||!rows.has(codeOf(o)))return;
  loadBook();
  if(!s.free&&read('lastPourV3')!==diskCareer)return;
  // A different tab may have finished practice while a shift was running.
  if(!blocked&&read(key)!==raw){data=null;loadBook()}
  note(codeOf(o),o,s.free?1:0);saveBook()
 }
 // Reseed an old journal before any of its last 60 rows can roll off.
 if(careerExists||read(previousKey))loadBook();

 const state=()=>savedService||s;
 // A player can leave several questions open on the floor. Build the
 // exclusions once per deck, including a Career paused during Free Play.
 function tableQuestions(){
  const waiting=new Set();
  function add(o){
   if(o&&!o.choice&&!o.pourOnly){waiting.add(o.code);waiting.add(o.q)}
  }
  for(const t of [s,savedService,heldFree]){
   add(t?.pending);
   for(const p of t?.floor?.parties||[])add(p.heldQuestion)
  }
  return waiting
 }
 const pending=(row,waiting=tableQuestions())=>waiting.has(row.code)||waiting.has(row.q);
 const heldCheck=r=>!!(r.inspectionCheck||bottleCalls.type(r))&&!starredService(state());
 const eligible=(r,waiting)=>!heldCheck(r)&&studyLevelAllowed(r,state().l)&&!pending(r,waiting);
 const outstanding=()=>openCodes??=Object.keys(data.items).filter(k=>data.items[k].open).sort((a,b)=>data.items[b].order-data.items[a].order);
 const ready=(waiting=tableQuestions())=>outstanding().filter(k=>eligible(rows.get(k),waiting));
 function retryCodes(){
  const seen=new Set();
  return ready().filter(k=>{
   const q=rows.get(k).q;
   if(seen.has(q))return false;
   seen.add(q);return true
  }).slice(0,10)
 }
 function evidence(){
  const b=state().record||buildRecord(state());
  const t={topic:{},area:{}};
  function add(group,k,yes,n){
   if(!n||!k||k in Object.prototype)return;
   const v=t[group][k]??={key:k,group,right:0,total:0};
   v.right+=yes;v.total+=n
  }
  for(const [n,v] of Object.entries(b.topics))add('topic',topic(n),v.right,v.total);
  for(const [n,v] of Object.entries(b.areas))if(studyAreas.includes(n))add('area',n,v.right,v.total);
  for(const [k,v] of Object.entries(data.items)){
   const r=rows.get(k);
   add('topic',topic(r.name),v.right,v.n);add('area',area(r),v.right,v.n)
  }
  // Small samples stay visible, but do not outweigh established gaps.
  const sorted=group=>Object.values(t[group]).sort((x,y)=>
   Number(y.total>=3)-Number(x.total>=3)||x.right/x.total-y.right/y.total||y.total-x.total||x.key.localeCompare(y.key));
  return {topic:sorted('topic'),area:sorted('area')}
 }
 function weak(stats,canUse){
  return [...stats.area,...stats.topic].filter(v=>v.right<v.total&&canUse(v))
    .sort((x,y)=>Number(y.total>=3)-Number(x.total>=3)||x.right/x.total-y.right/y.total||y.total-x.total)[0]
 }
 const belongs=(r,group,k)=>(group==='area'?area(r):topic(r.name))===k;
 const defaultPlan=()=>({mode:'auto',tier:-1,size:5,topic:'Wine basics',area:'Bordeaux'});
 let plan,back,page=0,group='topic',lastSummary;
 const names={auto:'Personalized',miss:'Missed only',topic:'By subject',area:'By region',mix:'Mixed review'};
 const matching=(k,mode)=>mode!=='topic'&&mode!=='area'||belongs(rows.get(k),mode,plan[mode]);
 // Settings share one eligible pool and one order until the score, rank
 // or an unanswered guest changes. Atlas links need no random draw.
 function available(){
  const waiting=tableQuestions();
  const signature=JSON.stringify([state().l,starredService(state()),...waiting]);
  if(planner?.signature===signature)return planner;
  const set={signature,topic:new Set(),area:new Set(),codes:[],misses:ready(waiting)};
  for(const k of byCode.keys()){
   const r=rows.get(k);
   if(!eligible(r,waiting))continue;
   set.codes.push(k);set.topic.add(topic(r.name));set.area.add(area(r))
  }
  return planner=set
 }
 function choices(mode){
  const a=available();
  if(mode==='miss')return a.misses;
  a.ordered??=mix(a.codes).sort((k,j)=>(data.items[k]?.last||0)-(data.items[j]?.last||0));
  return mode==='area'||mode==='topic'?a.ordered.filter(k=>matching(k,mode)):a.ordered
 }
 function selection(){
  const {mode,size,tier}=plan;
  const pass=k=>tier===-1||rows.get(k).tier===tier;
  const a=available(),options=choices(mode);
  const misses=a.misses.filter(k=>pass(k)&&matching(k,mode));
  const pool=tier===-1?options:options.filter(pass);
  const seen=new Set(),cards=[];
  function take(list,limit=size){
   for(const k of list){
    if(cards.length>=limit)break;
    const text=rows.get(k).q;
    if(!seen.has(text)){cards.push(k);seen.add(text)}
   }
  }
  const stats=mode==='auto'?(a.stats??=evidence()):null;
  const w=stats&&weak(stats,v=>tier===-1?a[v.group].has(v.key):pool.some(k=>belongs(rows.get(k),v.group,v.key)));
  if(mode==='miss')take(misses);
  else if(mode!=='auto'){
   if(mode!=='mix')take(misses,Math.ceil(size/2));
   take(pool)
  }else{
   take(misses,Math.ceil(size/2));
   if(w)take(pool.filter(k=>belongs(rows.get(k),w.group,w.key)&&!data.items[k]?.open),Math.min(size,cards.length+Math.ceil(size/2)));
   // The first set builds a baseline. Expand the mix as experience grows.
   const level=Math.max(state().l,data.answered>=10&&data.correct/data.answered>=.8?2:data.answered>=5?1:0);
   const general=pool.filter(k=>!rows.get(k).drink&&rows.get(k).tier<=level);
   if(!stats.topic.length&&tier===-1){
    for(const n of ['Wine basics','Grapes & geography','Vineyard & cellar','Wine service','Food pairing'])
     take(general.filter(k=>topic(rows.get(k).name)===n),Math.min(size,cards.length+1))
   }
   take(general);take(pool)
  }
  const repeat=cards.filter(k=>data.items[k]?.open).length;
  const focus=w&&cards.some(k=>belongs(rows.get(k),w.group,w.key))?w:null;
  let title=names[mode],reason='';
  if(mode==='auto'){
   title=focus?focus.key:repeat?'Revisit missed questions':!stats.topic.length&&tier===-1?'Start with the basics':'Broaden your practice';
   if(focus)reason=focus.total===1?'You missed your first question here.':'You answered '+focus.right+' of '+focus.total+' correctly.';
   if(repeat)reason+=(reason?' ':'')+'Retry '+count(repeat,'missed question')+(cards.length>repeat?' and try '+(cards.length-repeat)+' more.':'.');
   if(!reason)reason=!stats.topic.length?'Try a mix of subjects.':'Revisit topics you haven’t practiced lately.'
  }else{
   if(mode==='area'||mode==='topic')title=plan[mode];
   reason=mode==='miss'?'Answer a question correctly here to clear it from your list.':
    mode==='mix'?'Explore different subjects with questions you haven’t practiced recently.':'Start with any missed questions, then try others on this topic.'
  }
  if(!cards.length)reason=mode==='miss'?'No missed questions match this selection. Try another quiz or difficulty.':'No questions match these settings. Try another difficulty or focus.';
  else if(cards.length<size)reason+=' Only '+cards.length+' available.';
  return {title,reason,cards,levels:new Set(options.map(k=>rows.get(k).tier))}
 }
 function begin(codes,title,settings){
  if(data.round||!codes.length||codes.some(k=>!eligible(rows.get(k))))return;
  lastSummary=null;
  data.round={title,index:0,settings,cards:codes.map(code=>({code,order:mix([0,1,2,3])}))};
  saveBook();quiz()
 }
 function grade(i){
  const r=data?.round;
  if(!r||screen!=='folio'||box.dataset.page!=='lesson'||!box.open||!Number.isInteger(i)||i<0||i>3)return;
  const card=r.cards[r.index],row=rows.get(card.code);
  if(card.pick!=null||!eligible(row))return;
  card.pick=card.order[i];
  const ok=row.options[card.pick]===row.a;
  Studio.record(row,'Academy',ok?'correct':'incorrect',row.options[card.pick],card);
  changed();
  const v=data.items[card.code]??={n:0,right:0};
  v.n++;v.last=++data.answered;
  if(ok){
   data.correct++;v.right++;
   if(v.open){data.cleared++;card.cleared=true;v.open=false}
  }else note(card.code,{choice:row.options[card.pick]},2);
  data.recent.push(+ok);data.recent=data.recent.slice(-20);
  saveBook();piano.answer(ok);reveal()
 }
 function advance(){
  const r=data.round;
  if(!r||!box.open||screen!=='folio'||box.dataset.page!=='lesson'||r.cards[r.index].pick==null)return;
  if(r.index===r.cards.length-1)return complete();
  r.index++;saveBook();quiz()
 }
 const correct=c=>rows.get(c.code).options[c.pick]===rows.get(c.code).a;
 function complete(){
  if(!data.round)return;
  const {title,cards,settings}=data.round,done=cards.filter(c=>c.pick!=null);
  data.round=null;
  if(!done.length){saveBook();return leaveQuiz()}
  const recap={title,n:done.length,right:done.filter(correct).length,when:Date.now()};
  if(done.length<cards.length)recap.partial=true;
  data.quizzes++;
  data.history.unshift(recap);
  data.perfectSize=perfectQuizSize(data);
  data.history=data.history.slice(0,20);
  lastSummary={...recap,done,settings};
  saveBook();results()
 }
 function noteBar(){
  return '<div id="studyWarning" role="alert" class="warning" '+(warning?'':'hidden')+'>'+esc(warning)+'</div>'
 }
 // The same spot can change from an answer to Next and back again.
 // Do not let a second tap submit either newly exposed action.
 function guardTap(e){
  if(!e.detail||!e.target.closest('button'))return;
  const x=e.clientX,y=e.clientY,now=performance.now();
  if(lastTap&&now-lastTap.now<300&&Math.hypot(x-lastTap.x,y-lastTap.y)<26){
   e.preventDefault();e.stopImmediatePropagation();return
  }
  lastTap={x,y,now}
 }
 function display(...args){
  folio(...args);
  box.querySelector('.folioDock').addEventListener?.('click',guardTap,true);
  box.querySelector('.folioScroll').addEventListener?.('click',guardTap,true)
 }
 function leave(){
  artwork=planner=lastSummary=missView=deck=quizOrigin=lastTap=null;back()
 }
 function open(onBack=closeFront,focus=null){
  if(!inLobby&&s.pending&&!s.pending.choice)return;
  if(!blocked&&read(key)!==raw)data=null;
  loadBook();planner=lastTap=lastSummary=missView=null;missLimit=batch;
  back=onBack;homePosition=null;plan=defaultPlan();group='topic';quizOrigin=null;setup=null;
  // Keep the current quiz intact. A requested topic must also be available
  // at this rank after excluding the questions waiting on the floor.
  if(focus&&!data.round&&available()[focus.mode]?.has(focus.name)){
   return configure({...plan,mode:focus.mode,[focus.mode]:focus.name},{leave,label:'Profile'})
  }
  show(0)
 }
 function fromStudy(mode,name){
  if(!inLobby&&s.pending&&!s.pending.choice)return;
  open(returnToProfile(),name?{mode,name}:null)
 }
 const btn=(text,fn,css='',off=false)=>'<button class="'+css+'" onclick="academy.'+fn+'" '+(off?'disabled':'')+'>'+text+'</button>';
 const startButton=(n,fn='start()')=>btn(n?'Start quiz · '+count(n,'question'):'No questions available',fn,'primary',!n);
 const paper=(tag,heading,body)=>'<div class="lessonNote"><span class="kicker">'+tag+'</span><h3>'+esc(heading)+'</h3><p>'+esc(body)+'</p></div>';
 const unlocked=r=>studyLevelAllowed(r,state().l);
 const batch=20;
 let deck,setup,quizOrigin,homePosition,missView,missLimit=batch;
 function returnPage(){
  const i=page,restore=rememberPane();
  return ()=>{show(i);restore()}
 }
 function section(i){
  if(i===1)missLimit=batch;
  homePosition=rememberPane();show(i)
 }
 function homePage(){
  const restore=homePosition;homePosition=null;show(0);restore?.()
 }
 function show(i=0){
  page=i;setup=null;
  const r=data.round;
  if(i!==0){
   const codes=i===1&&!r?retryCodes():[];
   const action=codes.length?btn('Retry '+count(codes.length,'question'),'retry()','primary'):'';
   display(i===1?'Missed questions':'Quiz progress',noteBar()+(i===1?missList():progress()),action,homePage,'Academy','academy');
   return
  }
  const art='<div class="studyRoom"><canvas id="libraryArt" width="224" height="100" role="img" aria-label="A lamplit study overlooking a vineyard at sunset"></canvas></div>';
  const study=menuGroup([menuItem('Flashcards','flashcards.open()','cards'),menuItem('Wine Atlas','atlas.open()','map'),menuItem('Blind Tasting','tasting.open()','bottle',tasting.status()),
   menuItem('Tasting Journal','realTasting.open()','study','Real bottles','realBottles')]);
  const history=menuGroup([menuItem('Missed questions','academy.section(1)','retry',String(outstanding().length)),
   menuItem('Quiz progress','academy.section(2)','chart',data.answered?rate(data.correct,data.answered):'')]);
  let card,action;
  if(r){
   const available=r.cards.every(c=>eligible(rows.get(c.code)));
   const done=r.cards.filter(c=>c.pick!=null).length;
   card=paper('Quiz paused',r.title,done+' of '+r.cards.length+' answered.'+(available?'':r.cards.some(c=>heldCheck(rows.get(c.code)))?' Return to a starred restaurant to review service checks.':' Finish the pending table or return to Le Ciel to resume.'));
   action=btn('End quiz','end()','quizConfig')+btn('Resume quiz','quiz()','primary',!available)
  }else{
   deck=selection();
   card=paper('Recommended quiz',deck.title,deck.reason);
   action=btn('Customize quiz','configure()','quizConfig')+
    btn('Start quiz <small>'+count(deck.cards.length,'question')+'</small>','start()','primary',!deck.cards.length)
  }
  const body=noteBar()+art+'<div class="academyDesk"><div class="quickQuiz">'+card+'</div>'+study+history+'</div>';
  display('Academy',body,action,leave,back===closeFront?'Main menu':'Profile','academy');
  const scene=$('libraryArt');
  if(!scene?.getContext)return;
  if(!artwork){
   artwork=document.createElement('canvas');artwork.width=scene.width;artwork.height=scene.height;
   drawStudyRoom(artwork)
  }
  scene.getContext('2d').drawImage(artwork,0,0)
 }
 function configure(preset=null,origin=null){
  if(data.round)return show(0);
  const prior=plan;
  setup=origin||{leave:returnPage(),label:'Academy'};
  plan={...(preset||prior)};deck=selection();
  const cancel=()=>{const dest=setup;setup=null;plan=prior;dest.leave()};
  display('Customize quiz',noteBar()+'<div class="lessonPlan" id="lessonPlan">'+planBody()+'</div>'+
   '<p class="studyFine">Untimed practice. Your career score stays the same.</p>',startButton(deck.cards.length),cancel,setup.label,'academy')
 }
 function select(label,key,options,disabled=[]){
  return '<label>'+label+'<select id="learn-'+key+'" onchange="academy.change(this)" data-field="'+key+'">'+
   options.map(([v,n])=>'<option value="'+esc(String(v))+'" '+(plan[key]===v?'selected ':'')+(disabled.includes(v)?'disabled':'')+'>'+esc(n)+'</option>').join('')+'</select></label>'
 }
 function planBody(){
  const {mode}=plan;
  const a=available();
  let field='';
  if(mode==='topic'||mode==='area'){
   const fields=mode==='topic'?[...Object.keys(subjects),'Regional wines']:studyAreas;
   const locked=fields.filter(f=>!a[mode].has(f));
   field=select(mode==='topic'?'Subject':'Region',mode,fields.map(f=>[f,f+(locked.includes(f)?' · unavailable':'')]),locked)
  }
  const empty=[0,1,2].filter(t=>!deck.levels.has(t));
  return paper(mode==='auto'?'Recommended for you':'Your practice set',deck.title,deck.reason)+
   '<div class="lessonFields">'+select('Focus', 'mode',Object.entries(names),a.misses.length?[]:['miss'])+field+
   select('Difficulty','tier',[[-1,mode==='auto'?'Adaptive':'Mixed'],...bands.map((b,i)=>[i,b])],empty)+
   select('Questions','size',[5,10,20].map(n=>[n,'Up to '+n]))+'</div>'
 }
 function change(el){
  if(!setup||data.round||!box.open||box.dataset.page!=='academy')return;
  const key=el.dataset.field;
  plan[key]=['size','tier'].includes(key)?+el.value:el.value;
  if(key==='mode')plan.tier=-1;
  deck=selection();
  if((key==='topic'||key==='area')&&plan.tier!==-1&&!deck.levels.has(plan.tier)){
   plan.tier=-1;deck=selection()
  }
  $('lessonPlan').innerHTML=planBody();
  box.querySelector('.folioActions').innerHTML=startButton(deck.cards.length);
  $('learn-'+key).focus({preventScroll:true})
 }
 function start(){
  if(data.round||!deck?.cards.length||!box.open||box.dataset.page!=='academy')return;
  quizOrigin=setup;setup=null;
  begin(deck.cards,deck.title,{...plan})
 }
 function leaveQuiz(){
  const dest=quizOrigin;
  quizOrigin=lastSummary=null;plan=defaultPlan();
  if(dest)dest.leave();else show(0)
 }
 function retry(){
  if(data.round||page!==1)return;
  const codes=retryCodes();
  if(!codes.length)return;
  quizOrigin={leave:returnPage(),label:'Misses'};begin(codes,'Missed questions')
 }
 function lineAnswer(row,choice,expired){
  return (expired?'<span class="pastChoice">Time expired</span>':choice!=null&&choice!==row.a?'<span class="pastChoice">You chose '+esc(choice)+'</span>':'')+
   '<strong class="mint">'+esc(row.a)+'</strong><p>'+esc(pairingReason(row,expired?null:choice))+'</p>'
 }
 const unanswered=()=>new Set((data.round?.cards||[]).filter(c=>c.pick==null).map(c=>rows.get(c.code).q));
 function missList(){
  const waiting=unanswered(),tables=tableQuestions(),open=outstanding(),list=[];
  let locked=0,service=0,wait=0,paused=0;
  for(const k of open){
   const row=rows.get(k);
   if(heldCheck(row))service++;
   else if(!unlocked(row))locked++;
   else if(pending(row,tables))wait++;
   else if(waiting.has(row.q))paused++;
   else list.push(k)
  }
  missView=list;
  const note=(locked?'<p class="muted">'+count(locked,'Certified question')+' saved for Le Ciel.</p>':'')+
   (service?'<p class="muted">'+count(service,'service check')+' saved for your next starred restaurant.</p>':'');
  const held=(wait?'<p class="muted">Questions at a waiting table stay hidden until you answer.</p>':'')+
   (paused?'<p class="muted">Unanswered questions in your paused quiz stay hidden.</p>':'');
  return '<div class="sheet studyList"><h3>'+(open.length?count(list.length,'question')+' ready':'No misses waiting')+'</h3>'+
   '<p>'+(open.length?(data.round?'Resume or end your paused quiz before retrying.':'Tap a question to review it. Answer it correctly to clear it.'):'Misses from Career, Free Play and the Academy appear here automatically.')+'</p>'+note+held+
   (list.length?'<button class="studyJump" onclick="flashcards.open(1)">Review misses with flashcards</button>':'')+
   '<div id="missRows">'+missRows(0)+'</div><div id="missMore">'+moreButton()+'</div></div>'
 }
 function missRows(from){
  return missView.slice(from,missLimit).map((k,i)=>{
   const o=rows.get(k),v=data.items[k];
   return '<details data-restore="'+encodeURIComponent(k)+'"><summary><span class="kicker">'+sources[v.source]+' · '+bands[o.tier]+(o.certified?' · Certified':'')+'</span><span class="missPrompt">'+esc(o.q)+'</span></summary>'+
    lineAnswer(o,o.options[v.choice],v.expired)+(data.round?'':btn('Try this question','single('+(from+i)+')'))+'</details>'
  }).join('')
 }
 function moreButton(){
  const left=missView.length-missLimit;
  return left>0?btn('Show '+Math.min(batch,left)+' more','more()','studyJump'):''
 }
 function more(){
  if(page!==1||box.dataset.page!=='academy'||!missView||missLimit>=missView.length)return;
  const start=missLimit;missLimit+=batch;
  $('missRows').insertAdjacentHTML('beforeend',missRows(start));
  $('missMore').innerHTML=moreButton()
 }
 function single(i){
  const k=missView?.[i];
  if(k&&page===1&&!data.round&&data.items[k]?.open){quizOrigin={leave:returnPage(),label:'Misses'};begin([k],'Quick review')}
 }
 function end(){
  const r=data.round;
  if(!r||!box.open||box.dataset.page!=='academy')return;
  const n=r.cards.filter(c=>c.pick!=null).length;
  display('End this quiz?',noteBar()+paper('Quiz paused',r.title,n?count(n,'answer')+' will stay in your practice record. Unanswered questions won’t count.':'You haven’t answered yet. You can start another set at any time.'),btn('Cancel','show('+page+')')+btn('End quiz','complete()','primary'),()=>show(page),'','academy')
 }
 let calendar;
 function progress(){
  const recent=data.recent;
  calendar??=new Intl.DateTimeFormat('en-US',{month:'short',day:'numeric'});
  const n=Math.min(10,Math.floor(recent.length/2));
  const sum=a=>a.reduce((x,y)=>x+y,0);
  const trend=n>=3?'<div class="studyTrend">'+[['Previous '+n,sum(recent.slice(-2*n,-n))],['Latest '+n,sum(recent.slice(-n))]].map(([label,x])=>
   '<div><span>'+label+'</span><div class="skillTrack"><i style="width:'+rate(x,n)+'"></i></div><b>'+rate(x,n)+'</b></div>').join('')+'</div>':
    '<p class="muted">Answer '+count(6-recent.length,'more question')+' in the Academy to compare your recent scores.</p>';
  return '<div class="sheet"><div class="statsBook">'+metric(rate(data.correct,data.answered),'Accuracy','check')+
   metric(data.correct+' / '+data.answered,'Correct','star')+metric(data.cleared,'Misses cleared','badge')+metric(data.quizzes,'Quizzes finished','streak')+
   '</div>'+trend+'<h3>Where to focus</h3><p class="muted">Current Career and Academy answers, weakest first. Areas with fewer than three answers come last.</p>'+
   '<div id="focusList">'+focusList()+'</div><h3>Recent quizzes</h3>'+
   (data.history.length?data.history.map(h=>'<div class="pastQuiz"><span>'+calendar.format(h.when)+'</span><b>'+esc(h.title)+'</b><strong>'+h.right+' / '+h.n+'</strong></div>').join(''):'<p class="muted">Finish your first set to see it here.</p>')+
   '</div>'
 }
 function focusList(){
  const pool=available();
  const all=(pool.stats??=evidence())[group];
  return '<div class="studyToggle">'+['topic','area'].map((g,i)=>'<button aria-pressed="'+(group===g)+'" onclick="academy.filter('+i+')">'+(i?'Regions':'Subjects')+'</button>').join('')+'</div>'+
   (all.length?all.map((v,i)=>{
    const usable=pool[group].has(v.key);
    return '<div class="studyStat"><div><b>'+esc(v.key)+'</b><span>'+v.right+' / '+v.total+' correct · '+rate(v.right,v.total)+'</span></div>'+
     (data.round?'':usable?btn('Practice','focus('+i+')'):'<span>Unavailable</span>')+'</div>'
   }).join(''):'<p class="muted">'+(group==='topic'?'Your first answers will appear here.':'Questions about specific regions will appear here.')+'</p>')
 }
 function filter(i){group=i?'area':'topic';$('focusList').innerHTML=focusList()}
 function focus(i){
  const v=(available().stats??=evidence())[group][i];
  if(v&&!data.round)configure({...defaultPlan(),mode:group,[group]:v.key},{leave:returnPage(),label:'Progress'})
 }
 function runningScore(r){
  const done=r.cards.filter(c=>c.pick!=null);
  return done.length?done.filter(correct).length+' / '+done.length+' correct':'Untimed'
 }
 function quiz(){
  const r=data.round;
  if(!r||!r.cards.every(c=>eligible(rows.get(c.code))))return show(0);
  const c=r.cards[r.index],o=rows.get(c.code);
  const body=noteBar()+'<div class="lessonQuiz academyQuiz"><div class="quizMeter"><span>'+bands[o.tier]+(o.certified?' · Certified':'')+'</span><span id="quizScore">'+runningScore(r)+'</span></div>'+
   '<div class="repTrack"><i style="width:'+rate(r.index+1,r.cards.length)+'"></i></div>'+
   '<div class="quizPrompt">'+esc(o.q)+'</div><div class="lessonOptions" id="quizOptions">'+
   c.order.map((j,i)=>btn('<b>'+'ABCD'[i]+'</b><span>'+esc(o.options[j])+'</span>','grade('+i+')','lessonChoice')).join('')+
   '</div><div class="explainStudy" id="lessonFeedback" role="status" aria-live="polite"></div></div>';
  display('Question '+(r.index+1)+' of '+r.cards.length,body,
   answerPad('academy.grade')+'<button id="lessonToggle" hidden aria-controls="quizOptions lessonFeedback" aria-expanded="false" onclick="academy.review()">Choices</button><button class="primary" id="lessonNext" disabled onclick="academy.advance()">'+(r.index===r.cards.length-1?'See results':'Next question')+'</button>',
   ()=>show(0),'Pause','lesson');
  box.querySelectorAll('.answerPad button').forEach((b,i)=>b.setAttribute('aria-label','Answer '+'ABCD'[i]+' · '+o.options[c.order[i]]));
  if(c.pick!=null)reveal();else Studio.start(c)
 }
 function review(){
  if(screen!=='folio'||box.dataset.page!=='lesson'||$('lessonToggle').hidden)return;
  const options=$('quizOptions'),feedback=$('lessonFeedback'),show=options.hidden;
  options.hidden=!show;feedback.hidden=show;
  $('lessonToggle').textContent=show?'Why?':'Choices';
  $('lessonToggle').setAttribute('aria-expanded',String(show));
  if(!show)readAnswer()
 }
 function readAnswer(){
  const pane=box.querySelector('.folioScroll');
  if(!(pane.scrollHeight>pane.clientHeight))return;
  const heading=$('lessonFeedback').querySelector('b').getBoundingClientRect(),view=pane.getBoundingClientRect();
  if(heading.top<view.top)pane.scrollTop+=heading.top-view.top-8;
  else if(heading.bottom>view.bottom)pane.scrollTop+=heading.bottom-view.bottom+8
 }
 function reveal(){
  const r=data.round,c=r.cards[r.index],o=rows.get(c.code),yes=correct(c);
  const selected=c.order.indexOf(c.pick),key=c.order.indexOf(o.options.indexOf(o.a));
  box.querySelectorAll('.lessonChoice').forEach((b,i)=>{
   b.disabled=true;
   if(i===key||i===selected){
    b.classList.add(i===key?'isRight':'isWrong');
    b.querySelector('b').textContent='ABCD'[i]+(i===key?'✓':'✕')
   }
  });
  $('quizScore').textContent=runningScore(r);
  $('studyWarning').hidden=!warning;$('studyWarning').textContent=warning;
  const heading=yes?(c.cleared?'Correct · Miss cleared · ':'Correct · '):'Answer ';
  $('lessonFeedback').innerHTML='<b class="mint">'+heading+'ABCD'[key]+'<span>'+esc(o.a)+'</span></b>'+
   (yes?'':'<div class="pickedAnswer">You chose '+'ABCD'[selected]+' · '+esc(o.options[c.pick])+'</div>')+
   '<p>'+esc(pairingReason(o,o.options[c.pick]))+'</p>';
  QuestionFeedback.mount($('lessonFeedback'),o,'Academy',o.dish);
  showLessonResult();readAnswer()
 }
 function validSettings(p){
  return p&&typeof p.mode==='string'&&Object.hasOwn(names,p.mode)&&[5,10,20].includes(p.size)&&
   [-1,0,1,2].includes(p.tier)&&studyAreas.includes(p.area)&&
   (p.topic==='Regional wines'||typeof p.topic==='string'&&Object.hasOwn(subjects,p.topic))
 }
 function results(){
  const {title,n,right,done,settings}=lastSummary;
  const visible=done.filter(c=>eligible(rows.get(c.code)));
  const wrong=visible.filter(c=>!correct(c)),cleared=done.filter(c=>c.cleared).length;
  let next='',action='';
  if(wrong.length){
   next=paper('Study next',count(wrong.length,'missed question'),'Retry just these questions. A correct answer clears a miss.');
   action=btn('Retry '+wrong.length+' missed','retrySet()','primary')
  }else if(validSettings(settings)){
   plan={...settings};deck=selection();
   const seen=new Set(done.map(c=>rows.get(c.code).q));
   if(deck.cards.some(k=>!seen.has(rows.get(k).q))){
    next=paper('Study next',deck.title,count(deck.cards.length,'question')+' with your current settings.');
    action=btn('Next quiz','nextSet()','primary')
   }
  }
  const body=noteBar()+'<div class="practiceScore"><span class="kicker">'+esc(title)+'</span><strong>'+right+' / '+n+'</strong><b>'+rate(right,n)+' correct'+(cleared?' · '+cleared+' cleared':'')+'</b></div>'+
   next+'<div class="sheet studyList"><h3>Answer review</h3>'+[...wrong,...visible.filter(correct)].map(c=>{
    const o=rows.get(c.code);
    return '<details><summary><span class="kicker '+(correct(c)?'mint':'coral')+'">'+(correct(c)?'Correct':'Missed')+'</span><span class="missPrompt">'+esc(o.q)+'</span></summary>'+lineAnswer(o,o.options[c.pick])+'</details>'
   }).join('')+'</div>';
  display('Quiz results',body,action,leaveQuiz,quizOrigin?.label==='Map'?'Back to map':'Done','academy')
 }
 function nextSet(){
  if(!lastSummary||data.round||box.dataset.page!=='academy'||!validSettings(lastSummary.settings)||lastSummary.right!==lastSummary.n)return;
  begin(deck.cards,deck.title,{...plan})
 }
 function retrySet(){
  if(!lastSummary||data.round||box.dataset.page!=='academy')return;
  const wrong=lastSummary.done.filter(c=>!correct(c)&&eligible(rows.get(c.code)));
  begin(wrong.map(c=>c.code),'Quiz retry',lastSummary.settings)
 }
 function keypress(e){
  if(box.open&&screen==='folio'&&box.dataset.page==='lesson'&&!e.repeat&&!e.altKey&&!e.ctrlKey&&!e.metaKey&&/^[abcd]$/i.test(e.key)){
   e.preventDefault();grade('abcd'.indexOf(e.key.toLowerCase()));return true
  }
 }
 function areaLink(r){
  if(!data)return '';
  if(data.round)return '<p class="atlasSmall">Finish or end the paused Academy quiz to start another practice set.</p>';
  if(!available().area.has(r.name))return '<p class="atlasSmall">No practice questions available here at your current rank.</p>';
  return menuItem('Practice '+esc(r.name)+' in Academy','academy.atRegion('+studyAreas.indexOf(r.name)+')','study')
 }
 function atRegion(i){
  const leave=atlas.returnMap();atlasMap.release();
  configure({...defaultPlan(),mode:'area',area:studyAreas[i]},{leave,label:'Map'})
 }
 // Read-only bridge. Flashcard ratings never substitute for a quiz answer.
 function cardSource(){
  loadBook();
  const waiting=unanswered(),tables=tableQuestions();
  const visible=row=>eligible(row,tables)&&!waiting.has(row.q);
  const list=[];
  for(const [id,row] of rows){
   const v=data.items[id];
   if((!v&&!byCode.has(id))||!visible(row))continue;
   list.push({id,row,area:area(row),subject:topic(row.name),miss:v?.open?v.order:0,source:v?.open?sources[v.source]:'',expired:!!v?.expired})
  }
  const stats=evidence();
  return {list,topics:[...Object.keys(subjects),'Regional wines'],stats,level:Math.min(2,state().l)}
 }
 return {get temporary(){return !!warning},subjectFor:topic,section,configure,returnPage,leaveQuiz,cardSource,areaLink,atRegion,open,fromStudy,missed,show,change,start,retry,single,more,filter,focus,grade,advance,quiz,review,end,complete,retrySet,nextSet,keypress}
})();
;
/* atlas-guide.js */
// Reading anchors in longitude/latitude. A pin represents a town, vineyard
// district or other reference point in the named area, never a legal boundary.
const atlasGuide=(()=>{
 const places=new Map();
 const add=(name,parent,x,y,span,iso,clue,grapes,climate,soil,style,ids=[])=>{
  const a={id:places.size,name,parent,x,y,span,iso:iso||places.get(parent)?.iso,clue,grapes,climate,soil,style,ids,children:[]};
  if(parent)places.get(parent).children.push(a);
  places.set(name,a);return a
 };
 add('World',null,0,10,170,0,'Follow the pins to a country, then a region and its vineyards.');
 add('Europe','World',8,47,23,0,'Follow the Atlantic coast, cross the Alps or trace the Mediterranean.');
 add('North America','World',-103,43,55,0,'Compare the Pacific coast with the inland lakes of the northeast.');
 add('South America','World',-65,-26,54,0,'The Andes divide Chile’s Pacific slopes from Argentina’s high desert vineyards.');
 add('Oceania','World',144,-28,49,0,'Cross the Tasman Sea from Australia to the islands of New Zealand.');
 add('France','Europe',2.35,46.65,11,250,'Follow the Loire west, the Rhône south and the Garonne toward the Atlantic.');
 // name | parent | longitude, latitude, map height, country | orientation | grapes | climate | soil examples | classic styles
 const notes=`Bordeaux|France|-0.57 44.98 1.48|The Dordogne and Garonne meet north of Bordeaux to form the Gironde estuary.|Cabernet Sauvignon, Merlot, Cabernet Franc, Sauvignon Blanc, Sémillon|Mild and maritime, with Atlantic rain|Left Bank gravel, Right Bank clay and limestone|Structured red blends, dry whites and botrytized Sauternes
Burgundy|France|4.8 47.08 3.5|Chablis lies northwest of the Côte d’Or. The Mâconnais is farther south.|Chardonnay, Pinot Noir|Continental, with a shorter season in the north|Limestone, marl and clay|Dry whites from lean to rich, fragrant red wines
Beaujolais|France|4.68 46.13 0.63|Look between Mâcon and Lyon, west of the Saône.|Gamay|Temperate with continental influences|Granite in many northern crus, clay and limestone farther south|Juicy reds with fresh cherry fruit, sometimes more structured in the crus
Champagne|France|3.98 49.05 1.96|Reims and Épernay sit northeast of Paris. The Aube vineyards lie farther south.|Chardonnay, Pinot Noir, Meunier|Cool with both continental and oceanic influences|Chalk, marl and limestone|High-acid traditional-method sparkling wine
Loire Valley|France|0.68 47.36 4.45|Trace the river west from Sancerre through Tours to Nantes and the Atlantic.|Chenin Blanc, Sauvignon Blanc, Cabernet Franc, Melon|Maritime near Nantes, more continental inland|Tuffeau limestone around Tours, flint and marl farther east|Crisp whites, off-dry to sweet Chenin, sparkling wines and fresh reds
Alsace|France|7.33 48.16 1.46|A narrow strip of vines on the French side of the Rhine, east of the Vosges.|Riesling, Gewürztraminer, Pinot Gris|The Vosges rain shadow keeps vineyards relatively dry|Granite, sandstone, marl and limestone|Aromatic whites, dry through late-harvest sweetness
Rhône|France|4.82 44.72 3.12|The river runs south from Lyon. Vines follow its steep banks before spreading out near Avignon.|Syrah, Grenache, Mourvèdre, Viognier|Continental influences in the north, Mediterranean warmth to the south|Granite slopes in the north, clay and river stones in the south|Peppery Syrah, generous red blends and fragrant whites
Northern Rhône|Rhône|4.79 45.25 1.12|The narrow river corridor between Vienne and Valence holds steep terraced vineyards.|Syrah, Viognier, Marsanne, Roussanne|Temperate with continental influences|Granite on many slopes, with alluvial terraces in flatter sites|Savory Syrah reds and full-bodied whites
Southern Rhône|Rhône|4.87 44.15 0.83|The valley widens around Orange and Avignon, where the mistral blows south.|Grenache, Syrah, Mourvèdre|Warm, dry and Mediterranean|Rounded stones, sand, limestone and clay|Ripe, spicy Grenache-led red blends
Provence|France|6.12 43.46 1.88|On the Mediterranean east of Marseille, vineyards follow the coast and climb inland.|Grenache, Cinsault, Mourvèdre|Sunny Mediterranean summers with cooling sea breezes|Limestone in the west, schist in parts of the east|Pale dry rosé and structured reds
Italy|Europe|12.35 42.65 14.5 380|The Apennines run down the peninsula between the Tyrrhenian and Adriatic seas.|Sangiovese, Nebbiolo, Pinot Grigio, Aglianico|Alpine influences in the north, warmer Mediterranean zones farther south|Marl, limestone and volcanic soils in different districts|From light dry whites to deeply tannic reds
Piedmont|Italy|7.98 44.73 0.69|The Langhe hills rise around Alba in Italy’s northwest, below the Alps.|Nebbiolo, Barbera, Dolcetto, Cortese|Continental with autumn fog|Calcareous marl, clay and sandstone|Aromatic, tannic Nebbiolo and high-acid Barbera
Northeast Italy|Italy|11.98 45.92 2.85|Compare the high Adige valley with the eastern hills on the Slovenian border.|Pinot Grigio, Garganega, Corvina|Alpine in the mountains, maritime influences near the Adriatic|Valley gravels, limestone and layers of marl and sandstone|Fresh Pinot Grigio, textured whites and Valpolicella reds
Tuscany|Italy|11.32 43.36 1.92|Look west of the Apennines, from the hills between Florence and Siena to the coast.|Sangiovese, Cabernet Sauvignon, Merlot|Warm Mediterranean with cooler elevated sites|Galestro, a flaky rock, and limestone-rich alberese in Chianti|Bright cherry, firm acidity and savory tannins in Sangiovese reds
Campania|Italy|14.96 40.99 1.23|Move inland from Naples to the hills around Avellino.|Aglianico, Fiano, Greco|Warm coastal conditions with cooler mountain vineyards|Volcanic deposits, clay and limestone|Firm Aglianico and aromatic dry whites
Sicily|Italy|14.44 37.57 3.19|The island off Italy’s toe has Mount Etna on its eastern side.|Nero d’Avola, Nerello Mascalese, Carricante|Mediterranean, cooler high on Etna|Volcanic soils on Etna, limestone and clay elsewhere|Ripe dark reds, fragrant lighter reds and bright whites
Sardinia|Italy|9.07 40.1 3.65|This island lies directly south of Corsica, across the Tyrrhenian Sea from mainland Italy.|Cannonau, Vermentino|Mediterranean with strong winds|Weathered granite in Gallura, limestone in other areas|Herbal reds and citrus-driven dry whites
Spain and Portugal|Europe|-4 40.12 9.6|The Iberian Peninsula faces the Atlantic to the west and the Mediterranean to the east.|Tempranillo, Albariño, Touriga Nacional|Wet Atlantic coasts contrast with a dry interior|Granite, schist, clay and limestone in different zones|Coastal whites, oak-aged reds and fortified wines
Spain|Spain and Portugal|-3.59 40.38 10.6 724|The Meseta sits in the interior. The Ebro crosses the north toward the Mediterranean.|Tempranillo, Garnacha, Albariño, Palomino|Maritime northwest, continental interior and Mediterranean east|Limestone, clay and alluvial gravels|Crisp whites, structured reds, sparkling Cava and Sherry
Galicia|Spain|-8.25 42.58 1.78|The far northwest corner of Spain overlooks the Atlantic, just above Portugal.|Albariño, Godello, Mencía|Cool and wet on the coast, drier inland|Granite near the coast and slate in some inland valleys|Zesty aromatic whites and fresh, fragrant reds
Rioja|Spain|-2.55 42.5 0.94|The Ebro flows east past Haro and Logroño, south of the Cantabrian mountains.|Tempranillo, Garnacha, Graciano, Viura|Atlantic influence in the west, warmer and drier toward the east|Clay with limestone or iron, plus alluvial soils|Red fruit and spice, often with vanilla and savory oak notes
Portugal|Spain and Portugal|-8 39.7 6.96 620|Follow the Douro west through steep terraces toward Porto on the Atlantic.|Touriga Nacional, Touriga Franca, Alvarinho|Cool Atlantic coast and a hot, sheltered Douro interior|Schist in the Douro, granite in much of the north|Fresh Vinho Verde, dry Douro reds and sweet fortified Port
Germany|Europe|10.15 50.92 9.95 276|The Mosel meets the Rhine at Koblenz, downstream of the Rheingau.|Riesling, Spätburgunder|Cool, with steep sunny slopes aiding ripening|Slate in the Mosel, loess and other soils along the Rhine|High-acid Riesling from dry to sweet, plus Pinot Noir
Austria|Europe|14.56 47.56 5.58 40|The Danube passes through the Wachau west of Vienna on its way toward Hungary.|Grüner Veltliner, Riesling, Blaufränkisch|Continental with warmer eastern plains|Loess, gneiss and other rocky terrace soils|Peppery dry whites, mineral Riesling and spicy reds
Hungary|Europe|19.36 47.15 5.2 348|In the northeast, the Tisza and Bodrog rivers meet at Tokaj.|Furmint, Hárslevelű, Kékfrankos|Continental, with autumn mist favoring noble rot in Tokaj|Volcanic rock and loess around Tokaj|Dry whites, sweet Tokaji Aszú and red blends
United States|North America|-99 39 43 840|Pacific vineyards stretch from California to Washington. New York sits near the Great Lakes.|Cabernet Sauvignon, Pinot Noir, Chardonnay, Riesling|Coastal fog, dry inland valleys and cool lake districts|Volcanic, sedimentary, alluvial and glacial deposits|From ripe Cabernet to crisp lake-grown Riesling
California|United States|-120.35 37.24 12.2|Across the Golden State, gaps in the coastal ranges funnel cool Pacific air inland.|Cabernet Sauvignon, Chardonnay, Pinot Noir, Zinfandel|Mediterranean with cooler coastal corridors|Alluvial fans, marine sediments and volcanic hills|Powerful valley reds, bright coastal Pinot and Chardonnay
Napa Valley|California|-122.41 38.5 0.54|The valley runs northwest from the city of Napa between the Mayacamas and Vaca ranges.|Cabernet Sauvignon, Merlot, Chardonnay, Zinfandel|Warm inland days, cooler near San Pablo Bay|Alluvial fans and volcanic hillside soils|Ripe, structured Cabernet with blackcurrant and firm tannins
Sonoma County|California|-122.91 38.51 1.06|West of Napa, this county reaches the Pacific and follows the Russian River inland.|Pinot Noir, Chardonnay, Cabernet Sauvignon, Zinfandel|Cool and foggy near the ocean, warmer inland|Marine sandstone, loam and river deposits|Fresh coastal reds and whites, richer inland Cabernet
Carneros|California|-122.39 38.24 0.34|The southern ends of Napa and Sonoma meet just north of San Pablo Bay.|Pinot Noir, Chardonnay|Cool, breezy and foggy|Shallow clay-rich soils|Bright Pinot, fresh Chardonnay and traditional-method sparkling wine
Central Coast|California|-120.78 35.56 4.2|Follow California’s Pacific coast from Monterey south to Santa Barbara.|Pinot Noir, Chardonnay, Cabernet Sauvignon, Syrah|Cold marine air reaches inland through coastal gaps|Marine sediment and pockets of limestone-rich soil|Cool-climate Pinot and Chardonnay, riper reds inland
Oregon|United States|-122.47 44.85 6.58|The Willamette Valley sits between the Coast Range and the Cascades, south of Portland.|Pinot Noir, Chardonnay, Pinot Gris|Cool maritime influences in the Willamette Valley|Volcanic basalt, marine sediments and windblown silt|Red-fruited Pinot Noir with lively acidity
Washington|United States|-120.22 47.16 5.66|Most vineyards lie east of the Cascades in the Columbia Valley rain shadow.|Cabernet Sauvignon, Merlot, Syrah, Riesling|Sunny and dry east of the mountains, with cool nights|Loess and ancient flood deposits over basalt|Concentrated reds and bright aromatic whites
New York|United States|-76.32 42.83 6.3|Compare the deep Finger Lakes in the west with Long Island on the Atlantic.|Riesling, Cabernet Franc, Chardonnay|Cool inland with lake moderation, more maritime on Long Island|Glacial deposits, shale and coastal sand|High-acid Riesling and fresh Cabernet Franc
Canada|North America|-106 54 42 124|Compare British Columbia’s Okanagan Valley with the Niagara Peninsula in Ontario.|Riesling, Vidal, Pinot Noir|Cool lake-moderated sites and a dry western interior|Glacial tills and lake sediments|Crisp table wines and intensely sweet Icewine
Mexico|North America|-102.2 23.66 21.4 484|Baja California extends south from the US border between the Pacific and Gulf of California.|Nebbiolo, Cabernet Sauvignon, Chenin Blanc|Dry and warm in Baja with Pacific cooling|Sand, granite-derived soil and alluvial deposits|Ripe red blends and dry whites
Argentina|South America|-65.23 -34.2 36 32|The eastern foothills of the Andes form a dry corridor from Salta south to Mendoza.|Malbec, Torrontés, Cabernet Sauvignon|Sunny and arid, with cool nights at altitude|Stony alluvial fans, sand and gravel|Violet-scented Malbec and floral, usually dry Torrontés
Chile|South America|-71.45 -34.5 38.8 152|A slender strip of vineyards lies between the Pacific and the Andes, west of Argentina.|Cabernet Sauvignon, Carmenère, Sauvignon Blanc|Cool Pacific air contrasts with warmer inland valleys|Alluvial terraces and weathered granite|Structured Cabernet, herbal Carmenère and crisp coastal whites
South Africa|World|23.8 -30.1 15.7 710|Most vineyards cluster in the southwest near the Cape of Good Hope.|Chenin Blanc, Pinotage, Cabernet Sauvignon|Mediterranean conditions with ocean breezes around the Cape|Decomposed granite, shale and sandstone|Textured Chenin, bold red blends and smoky dark-fruited Pinotage
Australia|Oceania|134 -27.7 39.8 36|Look along the southern rim, from Western Australia across South Australia to Victoria.|Shiraz, Cabernet Sauvignon, Chardonnay|Warm inland valleys and cooler maritime districts|Ironstone gravel, red clay and varied loams|Generous Barossa Shiraz, elegant cool-site Shiraz and coastal Cabernet
New Zealand|Oceania|172.5 -41.15 16.32 554|Cook Strait divides the two main islands, with Wellington on its northern shore.|Sauvignon Blanc, Pinot Noir, Chardonnay|Maritime, with sheltered sunny valleys east of the mountains|Alluvial gravel, silt and clay|Zesty Sauvignon Blanc, fragrant Pinot and structured Chardonnay
South Island|New Zealand|170.5 -43.82 8.65|The Southern Alps shelter eastern vineyards from prevailing westerly rain.|Sauvignon Blanc, Pinot Noir, Riesling|Cool maritime zones and a more continental interior in Central Otago|River gravel, loess and schist-derived soils|Aromatic whites and fragrant Pinot Noir
Marlborough|South Island|173.85 -41.55 0.76|The Wairau and Awatere valleys open to the coast near Blenheim in the island’s northeast.|Sauvignon Blanc, Pinot Noir|Sunny and relatively dry, with cool nights|Free-draining river gravels, with more clay in the Southern Valleys|Vivid citrus, passion fruit and green herbs in Sauvignon Blanc`;
 for(const line of notes.split('\n')){
  const [name,parent,point,clue,grapes,climate,soil,style]=line.split('|');
  const [x,y,h,iso]=point.split(' ').map(Number);
  add(name,parent,x,y,h,iso,clue,grapes,climate,soil,style)
 }
 // Specific stops, reference points and matching house-list bottles.
 const stops=`Bordeaux|Haut-Médoc|-0.77 45.12|Left Bank, west of the Gironde. Look for Cabernet-led blends along the gravel terraces.|20
Bordeaux|Graves|-0.52 44.64|Upstream from Bordeaux on the Garonne’s left bank. Both reds and dry whites thrive here.|21
Bordeaux|Pomerol|-0.2 44.93|Just northeast of Libourne. Merlot thrives in patches of clay and gravel.|29
Bordeaux|Saint-Émilion|-0.155 44.894|East of Pomerol, limestone slopes support Merlot and Cabernet Franc.|30
Bordeaux|Sauternes|-0.342 44.534|Morning mist near the Ciron helps noble rot concentrate the grapes for sweet whites.
Bordeaux|Pauillac|-0.752 45.197|A Médoc commune on the estuary, known for structured Cabernet-led reds.
Burgundy|Chablis|3.796 47.815|The Serein flows through this cool northern outpost of Chardonnay.|1
Burgundy|Meursault|4.77 46.98|A Côte de Beaune village known for full-textured Chardonnay.|2
Burgundy|Pouilly-Fuissé|4.74 46.28|Chardonnay grows around the limestone outcrops of the southern Mâconnais.|3
Burgundy|Volnay|4.78 47.002|Just north of Meursault, this Côte de Beaune village is known for fragrant Pinot Noir.|35
Beaujolais|Fleurie|4.698 46.192|Pink granite slopes above the village are associated with floral Gamay.|25
Beaujolais|Moulin-à-Vent|4.742 46.193|East of Fleurie, the landmark windmill overlooks a cru known for structured reds.
Beaujolais|Morgon|4.68 46.16|South of Fleurie, the Côte du Py produces some of the cru’s most structured Gamay.
Champagne|Montagne de Reims|4.09 49.14|Forested hills between Reims and Épernay, particularly associated with Pinot Noir.
Champagne|Côte des Blancs|4.01 48.95|Chardonnay dominates these chalk slopes south of Épernay.
Champagne|Vallée de la Marne|3.74 49.08|Follow the Marne west from Épernay. Meunier is especially important here.
Champagne|Côte des Bar|4.55 48.12|A southern district of Champagne in the Aube, known for Pinot Noir.
Loire Valley|Vouvray|0.8 47.42|East of Tours on the north bank. Chenin Blanc can be still or sparkling, dry or sweet.|7
Loire Valley|Sancerre|2.84 47.33|White Sancerre is Sauvignon Blanc from the west side of the upper Loire.|13
Loire Valley|Pouilly-Fumé|2.96 47.28|Opposite Sancerre on the east bank. Think dry Sauvignon Blanc.|14
Loire Valley|Chinon|0.24 47.17|Cabernet Franc grows along the Vienne, a tributary south of the Loire.|18
Loire Valley|Bourgueil|0.17 47.28|North of the Loire, gravel terraces and limestone slopes give contrasting Cabernet Franc styles.|19
Loire Valley|Muscadet Sèvre et Maine|-1.36 47.14|Close to Nantes at the Atlantic end of the valley. Melon gives light, crisp dry whites.
Alsace|Ribeauvillé|7.32 48.19|North of Colmar, steep vineyards climb the foothills of the Vosges.|8
Alsace|Eguisheim|7.31 48.04|A village just southwest of Colmar with vineyards rising to the west.
Alsace|Barr|7.45 48.41|North along the wine route toward Strasbourg, on the western side of the Rhine valley.
Northern Rhône|Côte-Rôtie|4.8 45.49|Steep terraces above Ampuis, close to Vienne. Syrah can be co-fermented with Viognier.|42
Northern Rhône|Saint-Joseph|4.81 45.08|A long strip on the Rhône’s west bank. This pin marks the historic area near Tournon.|43
Northern Rhône|Crozes-Hermitage|4.88 45.1|Vines spread around the hill of Hermitage on the east bank. Syrah leads the reds.|44
Northern Rhône|Condrieu|4.76 45.46|Just south of Côte-Rôtie, steep slopes yield fragrant Viognier.
Southern Rhône|Châteauneuf-du-Pape|4.83 44.06|Between Orange and Avignon. Some Grenache vineyards sit under large rounded stones.|26
Southern Rhône|Gigondas|5.005 44.164|Vineyards climb toward the Dentelles de Montmirail east of the Rhône.|27
Southern Rhône|Tavel|4.70 44.012|On the western side of the river, an appellation devoted to rosé.
Provence|Bandol|5.75 43.16|A coastal amphitheater east of Marseille where late-ripening Mourvèdre is central to the reds.
Provence|Cassis|5.54 43.22|Limestone cliffs frame this Mediterranean appellation known for white wines.
Provence|Côtes de Provence|6.49 43.39|The central Var is one part of this broad rosé-producing appellation.
Piedmont|Barolo|7.94 44.61|Southwest of Alba in the Langhe hills. Nebbiolo gives firm tannins and aromas of roses and tar.|33
Piedmont|Barbaresco|8.08 44.72|Northeast of Alba near the Tanaro. Like Barolo, the red wine is made from Nebbiolo.|34
Piedmont|Gavi|8.805 44.69|Near the Ligurian border, Cortese makes bright dry whites.
Northeast Italy|Friuli|13.38 45.97|Near Slovenia, the hills of Collio alternate layers of marl and sandstone.|9
Northeast Italy|Trentino-Alto Adige|11.22 46.28|Vines follow the Adige valley through the Italian Alps, south of Austria.|10
Northeast Italy|Valpolicella|10.94 45.52|North of Verona, Corvina is a key grape in both fresh reds and Amarone.
Tuscany|Montalcino|11.49 43.055|South of Siena. Brunello di Montalcino is a powerful expression of Sangiovese.|40
Tuscany|Chianti Classico|11.32 43.49|The historic hills between Florence and Siena produce Sangiovese-led reds.|41
Tuscany|Bolgheri|10.61 43.23|Near the Tuscan coast, maritime influence moderates Cabernet and Merlot vineyards.
Campania|Taurasi|14.96 41.01|East of Avellino, Aglianico produces ageworthy red wines.
Campania|Fiano di Avellino|14.83 40.95|An inland district for textured, aromatic whites made from Fiano.
Campania|Greco di Tufo|14.82 41.01|North of Avellino, Greco gives structured whites with lively acidity.
Sicily|Etna|15.08 37.86|High volcanic slopes on Sicily’s east side. Look for Nerello Mascalese and Carricante.
Sicily|Vittoria|14.54 36.95|The southeast is home to Cerasuolo di Vittoria, blending Nero d’Avola and Frappato.
Sicily|Marsala|12.49 37.79|On Sicily’s western shore, the port lends its name to a fortified wine.
Sardinia|Gallura|9.28 40.92|Granite in the island’s northeast is a classic setting for Vermentino.
Sardinia|Sulcis|8.48 39.10|Southwestern Sardinia, where Carignano grows near the coast.
Spain|Ribera del Duero|-3.69 41.67|The high northern plateau follows the Duero west. Tempranillo is often called Tinto Fino.
Spain|Jerez|-6.13 36.69|Near the Atlantic in Andalucía, white albariza soils support Palomino for Sherry.
Spain|Priorat|0.82 41.19|Inland from Tarragona, steep slate slopes yield concentrated Garnacha and Cariñena.
Galicia|Rías Baixas|-8.81 42.52|Along Galicia’s western estuaries, maritime influence keeps Albariño bright.|0
Galicia|Ribeira Sacra|-7.50 42.42|Steep inland river terraces follow the Sil and Miño. Mencía is an important red grape.
Rioja|Rioja Alta|-2.84 42.57|Around Haro in the west, Atlantic influence helps keep Tempranillo fresh.|48
Rioja|Rioja Alavesa|-2.58 42.55|Along the foothills north of the Ebro, clay and limestone are common.|49
Rioja|Rioja Oriental|-1.96 42.18|The warmer eastern zone around Alfaro favors Garnacha as well as Tempranillo.
Portugal|Douro|-7.55 41.19|East of Porto, terraces on schist slopes produce Port and dry table wines.
Portugal|Vinho Verde|-8.57 41.76|Northwestern Portugal. Atlantic breezes favor bright whites from varieties such as Alvarinho.
Portugal|Alentejo|-7.91 38.57|The warm inland plains east of Lisbon are known for generous red blends.
Germany|Mosel|7.07 49.92|The river loops below steep slate vineyards. Riesling often combines light body and high acidity.|11
Germany|Rheingau|8.02 50.01|Here the Rhine turns west, creating sunny south-facing vineyard slopes.|12
Germany|Pfalz|8.15 49.37|In the rain shadow of the Haardt hills, Riesling ripens in comparatively warm conditions.
Austria|Wachau|15.47 48.39|Steep stone terraces on the Danube west of Krems grow Riesling and Grüner Veltliner.
Austria|Kamptal|15.68 48.48|Around Langenlois, vineyards sit along the Kamp north of the Danube.
Austria|Burgenland|16.71 47.8|The warmer east near Hungary is known for Blaufränkisch and sweet wines.
Hungary|Tokaj|21.36 48.13|In the northeast, autumn mists can encourage noble rot on Furmint.
Hungary|Eger|20.38 47.90|West of Tokaj, home to the red blend Egri Bikavér.
Hungary|Villány|18.45 45.87|Near the Croatian border, sunny slopes favor Cabernet Franc.
Napa Valley|Oakville|-122.40 38.44|On the valley floor between Yountville and Rutherford, Cabernet is central.|22,31
Napa Valley|Rutherford|-122.43 38.46|Alluvial fans below the Mayacamas are a classic site for Cabernet Sauvignon.|4
Napa Valley|Calistoga|-122.58 38.58|Near the northern end of Napa Valley, hot days give way to cooler nights.|50
Sonoma County|Russian River Valley|-122.87 38.48|Pacific fog travels along the river and through coastal gaps, helping Pinot Noir and Chardonnay.|5,37
Sonoma County|Alexander Valley|-122.86 38.70|Farther inland, warm days suit Cabernet Sauvignon and other red grapes.|23,32
Sonoma County|Dry Creek Valley|-122.97 38.68|Northwest of Healdsburg, a valley especially associated with Zinfandel.|51
Carneros|Sonoma side|-122.49 38.25|The western part of this cross-county AVA lies in Sonoma County.
Carneros|Napa side|-122.34 38.245|The eastern part lies in Napa County, just north of the bay.|36
Central Coast|Paso Robles|-120.69 35.63|Inland from the Pacific, warm days and cool nights suit Cabernet and Rhône varieties.|24
Central Coast|Santa Lucia Highlands|-121.47 36.42|Along the Salinas Valley, fog and wind arrive from Monterey Bay.|6
Central Coast|Sta. Rita Hills|-120.32 34.65|East-west hills in Santa Barbara County draw ocean air toward Pinot Noir vineyards.|38
Oregon|Willamette Valley|-123.08 45.12|A broad valley between two mountain ranges, famous for Pinot Noir.|39
Oregon|Rogue Valley|-122.87 42.32|In southern Oregon, the valley’s warmer inland sites suit a wider range of reds.
Washington|Yakima Valley|-120.02 46.32|In the Columbia Valley, the Yakima River runs east through dry vineyard country.
Washington|Walla Walla Valley|-118.34 46.04|This region spans the Oregon border and is particularly known for Syrah and Cabernet.
New York|Finger Lakes|-76.89 42.62|Long, deep glacial lakes help protect vineyards from winter cold. Riesling thrives here.
New York|North Fork|-72.48 41.03|On eastern Long Island, water on both sides moderates vineyards planted to Merlot and other varieties.
Canada|Niagara Peninsula|-79.31 43.16|In Ontario, between Lake Ontario and the Niagara Escarpment. Look for Riesling and Vidal Icewine.
Canada|Okanagan Valley|-119.56 49.48|Inland British Columbia. The lake moderates vineyards in a dry valley east of the Coast Mountains.
Mexico|Valle de Guadalupe|-116.59 32.07|Just inland from Ensenada in northern Baja California, Pacific air tempers dry summers.
Mexico|Valle de Parras|-102.18 25.44|An inland valley in Coahuila where altitude offsets the heat of northern Mexico.
Argentina|Salta|-65.97 -26.07|Cafayate in the high Calchaquí Valleys is a classic home for Torrontés.|16
Argentina|Mendoza|-68.87 -33.01|Below the Andes, irrigation sustains dry vineyards producing Malbec and Torrontés.|17,28
Argentina|Río Negro|-67.83 -39.05|In northern Patagonia, irrigated river terraces support cool-site Pinot Noir.
Chile|Maipo Valley|-70.61 -33.65|South of Santiago, vines on Andean terraces are famous for Cabernet Sauvignon.
Chile|Casablanca|-71.41 -33.31|The Pacific cools this valley between Santiago and Valparaíso. Look for Sauvignon Blanc.
Chile|Colchagua|-71.37 -34.64|South of Maipo, warm inland vineyards ripen Carmenère and other red varieties.
South Africa|Stellenbosch|18.86 -33.94|East of Cape Town, slopes near False Bay support Cabernet and red blends.
South Africa|Swartland|18.73 -33.45|North of Cape Town, dry hills and older bush vines are associated with Chenin Blanc and Syrah.
South Africa|Constantia|18.41 -34.03|South of central Cape Town, ocean breezes cool vineyards close to the peninsula.
Australia|Barossa Valley|138.96 -34.53|Northeast of Adelaide in South Australia. Warm sites are known for rich, full-bodied Shiraz.|45
Australia|Margaret River|115.07 -33.95|In the southwest of Western Australia, the ocean moderates Cabernet and Chardonnay vineyards.|46
Australia|Yarra Valley|145.47 -37.68|East of Melbourne in Victoria, cooler sites favor Pinot Noir, Chardonnay and peppery Shiraz.|47
New Zealand|Hawke’s Bay|176.78 -39.60|On the North Island’s east coast, gravel terraces support red blends and Syrah.
New Zealand|Martinborough|175.46 -41.22|Near the southern tip of the North Island, a dry, windy district known for Pinot Noir.
South Island|Central Otago|169.19 -45.04|In the mountainous interior, dry summers and cold winters frame a distinctive Pinot Noir region.
South Island|North Canterbury|172.75 -43.05|North of Christchurch, the Waipara Valley is sheltered by coastal hills.
Marlborough|Wairau Valley|173.87 -41.5|The broad valley west of Blenheim has gravelly river terraces and bright Sauvignon Blanc.|15
Marlborough|Awatere Valley|174.04 -41.65|South of the Wairau, exposed vineyards often give a more herbal style of Sauvignon Blanc.
Marlborough|Southern Valleys|173.82 -41.55|Along the southern side of the Wairau plain, heavier clay soils support Pinot Noir.`;
 for(const line of stops.split('\n')){
  const [parent,name,pt,clue,ids]=line.split('|');
  const [x,y]=pt.split(' ').map(Number),a=places.get(parent);
  add(name,parent,x,y,Math.max(.1,Math.min(a.span*.29,2.8)),0,clue,null,null,null,null,ids?ids.split(',').map(Number):[])
 }
 // Keep generic bottles at their labeled origin, even when the map
 // also includes a more specific vineyard within that area.
 const broad=[4,5,6,8,22,23,25,31,32,37,38,45,46,47,48,49,50,51,15];
 for(const node of places.values()){
  for(const id of node.ids)if(broad.includes(id))places.get(node.parent).ids.push(id);
  if(!node.children.length)node.ids=node.ids.filter(id=>!broad.includes(id))
 }
 const entries=[...places.values()];
 const ancestors=a=>a?[...ancestors(places.get(a.parent)),a]:[];
 const area=a=>ancestors(a).reverse().find(t=>t.grapes);
 const countries=[...new Set(entries.filter(a=>a.iso&&places.get(a.parent)?.iso!==a.iso))];
 return {places,entries,ancestors,area,countries,regions:entries.filter(t=>t.grapes)}
})();
;
/* atlas-art.js */
// Render the geography directly onto a small integer grid. The map is always
// north-up. Its raster, hit testing and label anchors share a projection.
const atlasArt=(()=>{
 const {min,max,floor,round,sin,cos,abs,sqrt,PI,hypot}=Math;
 function painter(canvas,seed){
  const c=canvas.getContext('2d');
  const b=(x,y,w,h,color)=>{c.fillStyle=color;c.fillRect(floor(x),floor(y),Math.ceil(w),Math.ceil(h))};
  const rand=n=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)>>>8)%n;
  function line(x,y,X,Y,col,w=1){
   const len=max(1,Math.ceil(max(abs(x-X),abs(y-Y))));
   for(let i=0;i<=len;i++)b(round(x+(X-x)*i/len),round(y+(Y-y)*i/len),w,w,col)
  }
  function sprite(x,y,design,palette,scale=1){
   design.split('/').forEach((row,j)=>[...row].forEach((k,i)=>{if(k!=='.')b(x+i*scale,y+j*scale,scale,scale,palette[k])}))
  }
  function tree(x,y,kind=0){
   const dark=kind?'#275543':'#275a48',mid=kind?'#538049':'#37724e';
   b(x-1,y,5,1,'#4a512782');b(x,y-3,1,4,'#563f2d');
   if(kind===2){b(x-1,y-6,3,6,dark);b(x,y-9,1,8,dark);b(x,y-7,1,5,mid);return}
   b(x-2,y-3,5,3,dark);b(x-1,y-5,3,4,mid);
   b(x,y-6,1,4,mid);b(x-2,y-3,2,2,mid);b(x-1,y-5,1,2,'#a3b954')
  }
  function mountain(x,y,r,snow){
   for(let i=-r;i<=r;i++){
    const h=floor((r-abs(i))*.92)+rand(2),hue=i>0?'#584c54':'#a77050';
    b(x+i,y-h,1,h+1,hue);
    if(i<0)b(x+i,y-h,1,min(h+1,1+rand(3)),'#dca66b');
    if(i>0&&i<r*.7)b(x+i,y-h+1,1,round(h*.55),'#735654');
    if(snow&&abs(i)<r*.56)b(x+i,y-h,1,1+floor((r*.56-abs(i))*.42)+rand(2),i>0?'#b4cfd2':'#fff3cd')
   }
  }
  function estate(x,y,towers=true){
   b(x-12,y-1,25,3,'#5e4b3266');
   b(x-9,y-8,18,9,'#563039');b(x-8,y-7,16,7,'#f5d587');
   b(x-9,y-9,18,3,'#a13b34');b(x-8,y-10,16,2,'#cf5a38');b(x-7,y-10,12,1,'#f98b42');
   for(let i=-6;i<8;i+=3)b(x+i,y-5,1,2,'#6b3834');
   b(x-1,y-4,3,5,'#562f30');
   for(let d of (towers?[-8,8]:[-7])){
    const k=x+d;
    b(k-2,y-12,5,13,'#653035');b(k-1,y-11,3,11,'#ffe297');b(k+1,y-11,1,11,'#c67d4b');
    for(let i=0;i<4;i++)b(k-i,y-15+i,2*i+1,1,towers?'#3a3547':'#ac3935');
    b(k,y-9,1,2,'#513544');b(k,y-5,1,2,'#513544')
   }
  }
  function cloud(x,y){
   const shape=[[0,0,24],[2,-1,20],[6,-3,13],[8,-5,6],[15,-4,3],[4,-2,3],[21,-2,3]];
   for(const [u,v,w] of shape)b(x+u,y+v+2,w,2,'#17365844');
   for(const [u,v,w] of shape)b(x+u,y+v,w,2,v>=-1?'#bad0c5':'#fff3d4')
  }
  function ship(x,y){
   sprite(x-8,y-9,'........ra......../........rddd....../.......arp......../......aarpa......./.....aaarpaa....../....aaaarpaap...../...aaaaarpaaap..../..pppppprppppp..../........r........./.rrrrooooooooor../..woooooggggow..../...rrrrrrrrrr...../..sss.......sss...', {p:'#e5b773',a:'#fff0bd',r:'#412636',d:'#d74235',o:'#a14935',w:'#754034',g:'#fdac50',s:'#a4ecdc'})
  }
  function compass(x,y){
   const dark='#442b32',sun='#ffdd81';
   for(let a=0;a<2*PI;a+=.04){
    b(round(x+10*cos(a)),round(y+10*sin(a)),1,1,dark);
    b(round(x+9*cos(a)),round(y+9*sin(a)),1,1,'#e2ae60')
   }
   for(let i=-1;i<2;i+=2)for(let j=-1;j<2;j+=2)line(x,y,x+8*i,y+8*j,sun);
   for(let k=0;k<4;k++){
    c.save();c.translate(x,y);c.rotate(k*PI/2);
    for(let j=0;j<=14;j++){const t=round((14-j)*.24);b(-t,-j,t*2+1,1,dark);if(t)b(1-t,-j,t,1,!k?'#ed5840':sun)}
    c.restore()
   }
   b(x-2,y-2,5,5,dark);b(x-1,y-1,3,3,sun);
   sprite(x-2,y-22,'a...a/aa..a/a.a.a/a..aa/a...a',{a:'#ffeda2'})
  }
  const reseed=value=>{seed=value};
  return {c,b,line,rand,reseed,mountain,tree,estate,ship,cloud,compass,sprite}
 }
 // Approximate ridgelines used to place decorative mountain sprites.
 const ridges=[
 [-159,62,-137,61,-125,55,-116,49,-110,43,-106,38,-106,33,-106,28,-100,19,-92,16],
 [-125,53,-122,47,-122,42,-119,37,-117,35],[-81,36,-78,40,-73,44,-70,46],
 [-73,9,-77,1,-77,-9,-70,-16,-68,-24,-70,-33,-71,-39,-73,-49,-71,-54],
 [-7,31,0,35,7,36],[31,14,38,9,37,-5,33,-13],[27,-30,29,-29,30,-25],
 [-5,43,-1,43,1,42.7,2.5,42.5],[5.7,44.1,6.7,45.2,7.2,46.2,9,46.6,11.2,47,13,47.3,15.3,47.5],
 [7.8,44.3,10.2,44.3,12.4,43.4,13.6,42,15.6,40.4,16,38.7],[3,45.9,3.1,45.2,3.7,44.6],
 [7,48.6,7,47.9],[5.1,44.1,5.3,44.2],[5.1,60,13,65,20,68],[18,49,24,48.5,26,45.4],
 [30,39,43,39,50,35,57,29],[67,35,74,36,79,31,86,28,92,28,98,29,105,35],
 [92,50,101,52,110,51],[130,32,137,36,142,43],[146,-37,149,-35,151,-29,148,-20],
 [168,-45,170,-43.5,172,-42,173.2,-41.6]
 ];
 function view(node,w,h,targets=node.children){
  const f=node.id?max(.52,cos(node.y*PI/180)):1.02;
  let span=node.span;
  for(const p of targets)span=max(span,abs(p.x-node.x)*f*2.48*h/w,abs(p.y-node.y)*2.48);
  if(!node.id)span=max(span,368*h/w);
  return {x:node.x,y:node.y,w,h,scale:h/span,span,f,zoom:1}
 }
 const project=(v,x,y)=>[v.w/2+(x-v.x)*v.scale*v.f,v.h/2-(y-v.y)*v.scale];
 const unproject=(v,x,y)=>[v.x+(x-v.w/2)/v.scale/v.f,v.y-(y-v.h/2)/v.scale];
 function paint(canvas,v,node){
  const {w,h,scale,f}=v,cells=w*h;
  const map=new Uint16Array(cells),lake=new Uint8Array(cells);
  const {c,b,line,rand,reseed,tree,mountain,estate,cloud,ship,compass}=painter(canvas,1337+node.id);
  const sx=scale*f*.001,sy=-scale*.001,ox=w/2-v.x*scale*f,oy=h/2+v.y*scale;
  const [left,top]=unproject(v,0,0).map(n=>n*1000),[right,bottom]=unproject(v,w,h).map(n=>n*1000);
  const visible=g=>!(g[1]>right||g[3]<left||g[2]>top||g[4]<bottom);
  const world=v.span>80,regional=v.span<7;
  // Rasterize closed rings without canvas edge smoothing.
  function ring(g,dest,id){
   if(!visible(g))return;
   // At the date line TopoJSON can encode the eastern edge as -180.
   if(g[3]-g[1]>180000){
    const east=g[5]>0||g.some((n,j)=>j>=5&&j%2&&n>170000&&n<180000);
    g=g.map((n,j)=>j>=5&&j%2&&Math.abs(n)===180000?(east?180000:-180000):n)
   }
   const first=max(0,round(oy+g[4]*sy)),last=min(h,round(oy+g[2]*sy));
   if(first>=last)return;
   const hits=Array.from({length:last-first},()=>[]);
   for(let i=5,j=g.length-2;i<g.length;j=i,i+=2){
    const a=g[i+1]*sy+oy,z=g[j+1]*sy+oy,lo=max(first,round(min(a,z))),hi=min(last,round(max(a,z)));
    if(hi<=lo)continue;
    const x=g[i]*sx+ox,r=(g[j]-g[i])*sx/(z-a);
    for(let k=lo;k<hi;k++)hits[k-first].push(max(0,min(w,round(x+(k+.5-a)*r))))
   }
   for(let k=first;k<last;k++){
    const a=hits[k-first].sort((x,y)=>x-y);
    for(let j=0;j+1<a.length;j+=2)dest.fill(id,k*w+a[j],k*w+a[j+1])
   }
  }
  for(const g of atlasEarth.land)ring(g,map,g[0]);
  for(const g of atlasEarth.lakes)ring(g,lake,1);
  const water=new Uint16Array(cells);
  for(let i=0;i<cells;i++){
   if(lake[i])map[i]=0;
   if(!map[i])water[i]=1+min(i%w?water[i-1]:500,i>=w?water[i-w]:500)
  }
  for(let i=cells-1;i>=0;i--)water[i]=min(water[i],1+(i%w<w-1?water[i+1]:500),1+(i+w<cells?water[i+w]:500));
  const palette=[0xf1cd71,0xcfb962,0xa3b957,0x80ab57,0x629953,0x478458,0x336c52,0x2a564b];
  const arid=[0xf4d989,0xe3b968,0xd4a056,0xc38b4e,0xac7544];
  const sea=[0,0x7de0c8,0x3ebcb5,0x279eaa,0x1a839b,0x146184,0x144969,0x163e60];
  const neighbor=[0xbaaa75,0xaba77b,0x919b73,0x7d9270,0x76876b];
  const im=c.createImageData(w,h);
  const who=node.iso;
  // Lock the dither, trees, vineyard rows and estates to the map grid.
  // Entering the frame on one edge should never reshuffle the scenery.
  const offsetX=round(v.x*scale*f),offsetY=-round(v.y*scale);
  function hash(x,y){
   let n=Math.imul(x,1597334677)^Math.imul(y,3812015801)^node.id;
   n=Math.imul(n^(n>>>16),2246822519);
   return (n^(n>>>13))>>>0
  }
  function scatter(step,place){
   const margin=floor(step/8);
   for(let top=floor(offsetY/step)*step;top<offsetY+h;top+=step){
    for(let left=floor(offsetX/step)*step;left<offsetX+w;left+=step){
     reseed(hash(left+step,top));
     const x=left-offsetX+margin+rand(step-margin*2);
     const y=top-offsetY+margin+rand(step-margin*2);
     if(x>=0&&x<w&&y>=0&&y<h)place(x,y,x+y*w)
    }
   }
  }
  // Project once per column and row. Water needs no land shading.
  const lons=new Float64Array(w),chill=new Float64Array(w);
  for(let x=0;x<w;x++){
   lons[x]=v.x+(x-w/2)/scale/f;
   chill[x]=3*cos(lons[x]*.15)
  }
  const aridity=(lon,lat,cx,cy,rx,ry,rolling,grain)=>
   ((lon-cx)/rx)**2+((lat-cy)/ry)**2+rolling*.08+grain*.1;
  for(let y=0,i=0;y<h;y++){
   const yy=y+offsetY,lat=v.y-(y-h/2)/scale;
   const ridge=.7*sin(.122*yy),rows=round(sin(yy*.057)*3);
   for(let x=0;x<w;x++,i++){
    const xx=x+offsetX,id=map[i],grain=(hash(xx,yy)%9)/9;
    let hue;
    if(!id){
     const d=water[i],band=min(7,1+floor(sqrt(d-1)*1.22+grain*.35));
     hue=sea[band];
     if(d===1&&y&&map[i-w])hue=0x326a68;
     if(grain<.12&&d>5&&((yy+floor(sin(xx*.08)*2))%6===0))hue=sea[max(2,band-1)]
    }else{
     const lon=lons[x];
     const rolling=sin(.052*xx+.034*yy)+.64*sin(.21*xx-.09*yy)+.4*cos(yy*.44+xx*.14)+ridge;
     const dry=aridity(lon,lat,16,23,36,10,rolling,grain)<1||aridity(lon,lat,49,24,15,9,rolling,grain)<1||
      aridity(lon,lat,133,-25,17,9,rolling,grain)<1||aridity(lon,lat,-112,32,6.8,6.6,rolling,grain)<1||
      aridity(lon,lat,-68,-23,5,9,rolling,grain)<1||aridity(lon,lat,20,-24,9,7,rolling,grain)<1;
     const n=max(0,min(7,floor(3.3+rolling+grain*1.55-(regional?1:.2))));
     hue=dry?arid[min(4,n>>1)]:palette[n];
     const frost=abs(lat)+rolling*2-chill[x]+grain*4;
     if(frost>61)hue=frost>74||id===304?0xeee6bb:frost>69?0xb5bf96:0x83a77b;
     if(regional&&n<4&&grain<.96&&(xx+(yy>>1)+rows)%5===0)hue=0xcabb60;
     if(who&&who!==id)hue=neighbor[min(4,n>>1)];
     const west=x?map[i-1]:id,east=x<w-1?map[i+1]:id,north=y?map[i-w]:id,south=y<h-1?map[i+w]:id;
     if(!west||!east||!north||!south)hue=!south?0x845d3b:0xffe09a;
     else if(!world&&(west!==id||east!==id||north!==id||south!==id))hue=who===id?0xffdc83:0x67543e
    }
    const k=i*4;
    im.data[k]=hue>>16;im.data[k+1]=(hue>>8)&255;im.data[k+2]=hue&255;im.data[k+3]=255
   }
  }
  c.putImageData(im,0,0);
  scatter(9,(x,y,i)=>{
   const d=water[i];if(d<3)return;
   b(x,y,rand(5)+1,1,d>9?'#68bdd438':'#b2f7e367');
   if(rand(9)===0)b(x+2,y+1,3,1,'#cbfbdf5c')
  })
  function trace(g,col,thick,dots){
   if(!visible(g))return;
   let step=0;
   for(let i=7;i<g.length;i+=2){
    let x=ox+sx*g[i-2],y=oy+sy*g[i-1],X=ox+sx*g[i],Y=oy+sy*g[i+1];
    if(min(x,X)>w||max(x,X)<0||min(y,Y)>h||max(y,Y)<0)continue;
    const n=max(1,Math.ceil(max(abs(X-x),abs(Y-y))));
    for(let j=0;j<n;j++){
     const a=round(x+(X-x)*j/n),z=round(y+(Y-y)*j/n);
     if(a<0||a>=w||z<0||z>=h||!map[z*w+a]||dots&&step++%5>2)continue;
     if(regional&&thick>1)water[z*w+a]=1;
     b(a,z,thick,thick,col)
    }
   }
  }
  if(!world&&v.span>1.4)for(const g of atlasEarth.subunits)trace(g,'#5d452f9e',1,true);
  if(!world)scatter(regional?14:19,(x,y,i)=>{
    if(!map[i]||who&&map[i]!==who||y<6||x<4||x>w-7||!map[i-w*3])return;
    if(regional&&rand(4)===1){
     for(let k=0;k<5;k++){
      line(x-6+2*k,y+1,x-2+2*k,y-5,'#426739');
      line(x-6+2*k,y,x-2+2*k,y-6,'#94ac3e')
     }
    }else if(rand(3)!==1){
     tree(x,y,rand(2));if(rand(2))tree(x+4,y+1,1)
    }
  });
  if(v.span>1.3)for(const ridge of ridges){
   for(let i=2;i<ridge.length;i+=2){
    const [x,y]=project(v,ridge[i-2],ridge[i-1]),[X,Y]=project(v,ridge[i],ridge[i+1]);
    if(min(x,X)>w+8||max(x,X)<-8||min(y,Y)>h+10||max(y,Y)<-8)continue;
    const n=max(1,floor(hypot(X-x,Y-y)/(world?5:9)));
    for(let j=0;j<n;j++){
     reseed(hash(round(ridge[i]*100+j),round(ridge[i+1]*100)));
     const u=round(x+(X-x)*j/n)+rand(3)-1,z=round(y+(Y-y)*j/n)+rand(4)-1;
     if(u>=0&&u<w&&z>=0&&z<h&&map[u+z*w])mountain(u,z,world?3+rand(2):5+rand(6),rand(3)!==0)
    }
   }
  }
  if(!world)for(const g of atlasEarth.rivers){
   if(node.iso===250&&v.span<2.2&&g[1]===-558)continue;
   if(regional)trace(g,'#387d7a',2);
   trace(g,regional?'#69d7d3':'#4299a2',1)
  }
  // Close views use additional simplified watercourses to give the
  // vineyard pins geographic context on both sides of the river.
  const detail=[
   [[-1.06,45.61],[-1,45.57],[-.90,45.49],[-.80,45.38],[-.755,45.27],[-.683,45.18],[-.64,45.1],[-.60,45.045],[-.555,45.03]],
   [[-.555,45.03],[-.55,44.991],[-.535,44.967],[-.54,44.921],[-.529,44.879],[-.555,44.845],[-.549,44.807],[-.489,44.77],[-.455,44.709],[-.379,44.648],[-.27,44.58],[-.14,44.568],[.011,44.58]],
   [[-.555,45.03],[-.48,45.035],[-.436,45.01],[-.439,44.958],[-.395,44.935],[-.35,44.947],[-.31,44.92],[-.27,44.908],[-.252,44.916],[-.219,44.88],[-.18,44.853],[-.143,44.857],[-.052,44.827],[.052,44.85],[.216,44.84]],
   [[-122.64,38.65],[-122.58,38.58],[-122.518,38.539],[-122.46,38.502],[-122.425,38.467],[-122.393,38.444],[-122.35,38.422],[-122.337,38.375],[-122.30,38.338],[-122.28,38.301],[-122.286,38.274],[-122.30,38.24],[-122.31,38.20],[-122.27,38.156],[-122.25,38.10],[-122.25,38.075]],
   [[-123.13,38.45],[-123.06,38.45],[-122.994,38.50],[-122.92,38.49],[-122.87,38.51],[-122.84,38.55],[-122.86,38.61],[-122.82,38.66],[-122.90,38.71],[-123.00,38.80],[-123.04,38.97]],
   [[-122.57,38.43],[-122.55,38.38],[-122.50,38.314],[-122.49,38.264],[-122.465,38.22],[-122.44,38.18],[-122.41,38.15]]
  ];
  if(v.span<2.2)for(const [j,path] of detail.entries()){
   if(j<3?(v.x < -3||v.x>2):(v.x < -125||v.x>-120))continue;
   const pts=path.flat().map(u=>Math.round(u*1000));
   const g=[0,-180000,-90000,180000,90000,...pts];
   const thick=j===0?Math.min(9,Math.max(4,Math.round(v.scale*.036))):3;
   trace(g,'#346468',thick);trace(g,'#389ab4',thick-1);trace(g,'#89ddd4',1)
  }
  if(regional)scatter(99,(x,y,i)=>{
   if(!map[i]||who&&map[i]!==who||x<15||x>w-15||y<20||y>h-5||!map[i-10]||!map[i+10])return;
   // Keep decorative buildings away from pins and waterways.
   for(const p of node.children){
    const [u,z]=project(v,p.x,p.y);
    if(abs(u-x)<17&&abs(z-y+6)<13)return
   }
   for(let j=-10;j<=10;j+=2)for(let k=-9;k<=0;k+=2){
    if(water[(y+k)*w+x+j])return
   }
   estate(x,y,node.iso===250);tree(x-13,y,2);tree(x+12,y+1,2)
  });
  // A handful of hand-pixelled landmarks anchor major country maps.
  function landmark(lon,lat,draw){
   const [x,y]=project(v,lon,lat).map(round);
   if(x>8&&x<w-8&&y>18&&y<h-5)draw(x,y)
  }
  if(!world&&v.span>3&&v.span<23){
   landmark(2.295,48.858,(x,y)=>{
    b(x-5,y,12,2,'#37382777');
    for(const d of [-1,1]){
     line(x,y-15,x+d*2,y-5,'#492c35',2);line(x+d*2,y-5,x+d*5,y,'#392a38',2);
     line(x,y-13,x+d,y-6,'#bd7144')
    }
    b(x-3,y-8,8,1,'#472735');b(x-4,y-4,10,2,'#553537');b(x,y-18,1,4,'#5c3441');b(x,y-18,1,1,'#ffed7a')
   });
   landmark(-122.48,37.82,(x,y)=>{
    for(let i of [-5,5]){b(x+i,y-10,2,13,'#923131');b(x+i,y-9,1,11,'#f68244');line(x+i,y-9,x,y-5,'#6a222c');line(x+i,y-9,x+i*2,y-2,'#af3634')}
    b(x-11,y-3,23,3,'#6f2431');b(x-11,y-3,23,1,'#f8aa4f')
   });
   landmark(12.49,41.89,(x,y)=>{
    b(x-7,y-8,14,9,'#794737');b(x-7,y-8,12,7,'#eba55f');b(x-6,y-10,8,3,'#e9bc73');
    for(let i=0;i<4;i++)for(let j=0;j<2;j++)b(x-6+i*3,y-7+j*4,2,3,'#714233')
   })
  }
  if(!node.id&&v.zoom===1){
   for(const [x,y] of [[.31,.47],[.82,.60],[.5,.82],[.950,.32]])if(water[floor(x*w)+w*floor(y*h)]>5)ship(x*w,y*h);
   cloud(8,12);cloud(w-46,18);cloud(w*.38,h*.12);cloud(w*.60,h*.89)
  }else if(v.zoom>1){
   scatter(141,(x,y,i)=>{if(water[i]>15)ship(x,y)})
  }else{
   reseed(node.id*131+37);
   for(let j=0;j<60;j++){const x=rand(w-38)+19,y=rand(h-40)+20;if(water[x+w*y]>15&&(x>52||y<h-54)){ship(x,y);break}}
  }
  if(!node.id||v.zoom===1)compass(21,!node.id&&v.zoom===1?h-54:h-20);
  return map
 }
 // A changing miniature vineyard panorama along the top of the chart.
 function banner(canvas,node){
  const {b,rand,tree,estate,mountain,cloud,ship,line}=painter(canvas,node.id*111+71);
  const alpine=[32,152,554,40,276,124].includes(node.iso)||['Piedmont','Northeast Italy','Alsace','Washington','Oregon'].includes(node.name);
  const blue=[0,620,710,36,554,484].includes(node.iso||0)||['Provence','Galicia','Central Coast','Sardinia','Sicily','Carneros'].includes(node.name);
  const sky=alpine?['#34486a','#477a9b','#8fb8c0','#ffd89c']:['#6c3b69','#ba5a69','#fa8a57','#ffce70'];
  for(let i=0;i<4;i++)b(0,i*7,252,7,sky[i]);
  for(let i=0;i<28;i++)b(rand(252),rand(18)+5,3+rand(20),1,'#ffecad47');
  for(let i=-9;i<=9;i++){
   const d=round(sqrt(81-i*i));b(174-d,17+i,1+2*d,1,'#fff6b6')
  }
  for(let j=0;j<252;j++){
   const y=21+round(3*sin(j*.1+node.id)+3*sin(j*.04))+rand(2);
   b(j,y,1,20,alpine?'#4f5675':'#935068')
  }
  if(alpine)for(let i=0;i<12;i++)mountain(104+rand(156),31,8+rand(19),true);
  if(blue){
   b(0,26,252,17,'#39798d');
   for(let i=0;i<55;i++)b(rand(252),26+rand(10),rand(9)+1,1,'#71c6bc');
   for(let i=0;i<9;i++)b(167+rand(9),26+i,8+rand(8),1,'#ffdc89');
   if(!node.id||node.iso===620||node.iso===36)ship(145,30)
  }
  const u=201+rand(13);
  for(let j=0;j<252;j++){
   const k=round(31+sin((j-u)*.043-1.4)*5)+rand(2);
   b(j,k+(blue&&j<184?7:0),1,35,'#526443');
   b(j,39+4*sin(j*.046),1,18,'#739046')
  }
  for(let i=0;i<6;i++)tree(u-29+rand(20),29+rand(4),node.iso===380?2:0);
  for(let i=0;i<7;i++)tree(u+12+rand(24),29+rand(5),i%3);
  estate(u,29,!node.id||node.iso===250||node.iso===276);
  if(node.iso===380||node.iso===724){tree(u-14,31,2);tree(u-17,31,2)}
  const names=atlasGuide.ancestors(node).map(n=>n.name);
  if(names.includes('Beaujolais')||names.includes('Spain')){
   b(231,21,6,11,'#88412d');b(231,21,4,11,'#ffeab1');
   for(let k=0;k<4;k++)b(230+k,20-k,8-2*k,1,'#83352a');
   line(226,13,241,28,'#4e3033',2);line(241,13,226,28,'#4e3033',2);
   b(233,20,2,2,'#f6b165')
  }
  if(names.includes('Italy')||names.includes('Provence')){
   b(228,12,6,19,'#c2773f');b(228,12,4,19,'#faaf67');
   b(229,14,2,3,'#592d32');b(229,19,1,2,'#733438');
   for(let k=0;k<5;k++)b(227+k,12-k,9-2*k,1,'#80332f');
   b(231,6,1,4,'#5b383c');b(230,7,3,1,'#5b383c')
  }
  for(let y=0;y<18;y++)for(let x=0;x<252;x++){
   const n=floor((x-u)/(5+y*.81)+.23+sin(x*.033)*.3);
   const col=['#364637','#6f863b','#a9ae4b','#d9a943','#804330'];
   b(x,38+y+floor(2*cos(x*.05)),1,1,col[(n%5+5)%5])
  }
  for(let i=0;i<63;i++){
   const x=rand(252),y=47+rand(9);
   b(x,y,3,3,'#35442a');b(x,y-1,2,2,'#729332');if(!rand(4))b(x+2,y,2,2,'#622a52')
  }
  for(let i=0;i<3;i++){
   const x=131+i*6,y=7+rand(5);
   b(x,y,1,1,'#452938');b(x+1,y+1,2,1,'#452938');b(x+3,y,1,1,'#452938')
  }
 }
 return {paint,view,project,unproject,banner}
})();
;
/* atlas-map.js */
// Labels live over the canvas so they stay readable at every zoom. The
// footprint used for collision checks includes the measured text width.
const atlasMap=(()=>{
 let active=null,observer,loading;
 function fetchMap(done){
  if(!loading){
   const script=document.createElement('script');script.src='geography.js?v=8b26f43b0fb95e16';
   loading=new Promise((resolve,reject)=>{
    script.onload=()=>typeof atlasEarth==='undefined'?reject():resolve();
    script.onerror=reject
   });
   document.head.append(script)
  }
  loading.then(()=>done(true),()=>{loading=null;done(false)})
 }
 function layout(width,height,points,measure,penalty=()=>0,radius=5){
  const pad=5,boxes=[],gap=3;
  const overlap=(a,b)=>Math.max(0,Math.min(a.x+a.w,b.x+b.w)-Math.max(a.x,b.x))*
   Math.max(0,Math.min(a.y+a.h,b.y+b.h)-Math.max(a.y,b.y));
  // Even unnamed pins need room under the question mark in Identify.
  const anchors=points.map(p=>({x:p.x-radius,y:p.y-radius,w:radius*2,h:radius*2}));
  const tight=points.length>5;
  const sized=points.filter(p=>!p.quiet).map((p,i)=>({...p,i,w:Math.min(width-12,measure(p)),h:p.letter?32:tight?23:25}));
  for(const p of sized.sort((a,b)=>b.w-a.w)){
   const {w,h}=p;
   let best,cost=Infinity;
   const X=p.x-w/2,Y=p.y-h/2;
   const tryAt=(xx,yy,bias)=>{
    const x=Math.round(Math.max(pad,Math.min(width-w-pad,xx))),y=Math.round(Math.max(pad,Math.min(height-h-pad,yy)));
    const nx=Math.min(x+w-3,Math.max(x+3,p.x)),ny=Math.min(y+h-2,Math.max(y+2,p.y));
    const d=Math.hypot(p.x-nx,p.y-ny);
    let score=d+bias+Math.abs(x-X)*.10+Math.abs(y-Y)*.07;
    if(score>=cost)return;
    score+=penalty(x,y,w,h);
    const rect={x,y,w,h},gut={x:x-gap,y:y-gap,w:w+2*gap,h:h+2*gap};
    for(const a of anchors)score+=overlap(rect,a)*7;
    for(const a of boxes)score+=overlap(gut,a)*150;
    if(d<8)score+=60;
    for(const a of boxes){
     for(let k=1;k<8;k++){
      const q=p.x+(nx-p.x)*k/8,r=p.y+(ny-p.y)*k/8;
      if(q>a.x&&q<a.x+a.w&&r>a.y&&r<a.y+a.h)score+=30
     }
    }
    if(score<cost){best={...rect,nx,ny,point:p};cost=score}
   };
   for(let dist=11;dist<Math.max(width,height);dist+=9){
    if(dist>cost+18)break;
    for(const sign of [-1,1]){
     for(let off=0;off<=w/2+dist;off+=9){
      tryAt(X+off,p.y+sign*dist-(sign<0?h:0),sign<0?0:3);
      if(off)tryAt(X-off,p.y+sign*dist-(sign<0?h:0),sign<0?0:3)
     }
     for(let off=-dist;off<=dist;off+=8)tryAt(p.x+sign*dist-(sign<0?w:0),Y+off,5)
    }
   }
   boxes.push(best)
  }
  return boxes.sort((a,b)=>a.point.i-b.point.i)
 }
 const esc=subjectLabel;
 const inside=(v,x,y)=>x>=1&&x<=v.w-1&&y>=1&&y<=v.h-1;
 const inFrame=(v,p)=>inside(v,...atlasArt.project(v,p.x,p.y));
 // Only terrain and its matching country grid are reusable. Pins, feedback
 // and touch targets belong to the current screen and are always drawn fresh.
 const terrain=[];
 function surfaceFor(key,node,v){
  const pos=terrain.findIndex(t=>t.key===key);
  if(pos>=0){
   const tile=terrain.splice(pos,1)[0];terrain.unshift(tile);return tile
  }
  const tile=terrain.length<3?{surface:document.createElement('canvas')}:terrain.pop();
  const c=tile.surface;
  if(c.width!==v.w||c.height!==v.h){c.width=v.w;c.height=v.h}
  tile.grid=atlasArt.paint(c,v,node);tile.key=key;terrain.unshift(tile);
  return tile
 }
 function draw(){
  if(!active||active.waiting)return;
  const {canvas,pane,labels,v,node,quiz,feedback,resolve}=active;
  if(!canvas.isConnected)return;
  const width=pane.clientWidth,height=pane.clientHeight;
  if(!width||!height)return;
  const key=[node.id,v.w,v.h,v.x,v.y,v.f,v.scale,v.span,v.zoom].join('/');
  const viewKey=[key,width,height,!!active.hidden].join('/');
  if(active.viewKey===viewKey)return;
  const ctx=canvas.getContext('2d');
  if(key!==active.tile?.key){
   active.tile=surfaceFor(key,node,v);
   if(resolve)active.stops=resolve(v)
  }
  ctx.drawImage(active.tile.surface,0,0);
  const fz=width<331?12:13;
  ctx.font='bold '+fz+'px system-ui';
  const points=[];
  for(const t of active.stops){
   const [u,r]=atlasArt.project(v,t.place.x,t.place.y);
   if(!inside(v,u,r))continue;
   points.push({...t,u,r,x:u*width/v.w,y:r*height/v.h})
  }
  active.points=points;
  function measure(p){
   if(p.letter)return 34;
   const key=fz+' '+p.label;
   if(!active.widths.has(key))active.widths.set(key,Math.ceil(ctx.measureText(p.label).width)+(!node.id?10:16));
   return active.widths.get(key)
  }
  if(!node.id&&!quiz&&width<334)for(const p of points)p.label=p.label.replace('South America','S. America').replace('North America','N. America').replace('South Africa','S. Africa');
  function penalty(x,y,w,h){
   if(quiz||!node.iso||v.span<7)return 0;
   let sum=0;
   for(let a=1;a<8;a+=2)for(let b=1;b<4;b+=2){
    const px=Math.floor((x+w*a/8)*v.w/width),py=Math.floor((y+h*b/4)*v.h/height);
    if(active.tile.grid[py*v.w+px]===node.iso)sum+=3
   }
   return sum
  }
  let boxes=[];
  if(!active.hidden&&!node.id&&!quiz&&v.zoom===1){
   // Keep the continents visible. Place the legends over open water.
   const anchors=[[.50,.09],[.19,.10],[.205,.90],[.84,.90],[.54,.88]];
   boxes=points.map((p,i)=>{
    const w=measure(p),h=24;
    const x=Math.min(width-w-3,Math.max(3,anchors[i][0]*width-w/2)),y=height*anchors[i][1]-h/2;
    return {point:p,x,y,w,h,nx:Math.min(x+w-5,Math.max(x+5,p.x)),ny:y+(y<p.y?h:0)}
   })
  }else if(!active.hidden)boxes=layout(width,height,points,measure,penalty,Math.ceil(4.5*width/v.w));
  const sx=v.w/width,sy=v.h/height;
  for(const {nx,ny,point:p} of boxes){
   const dx=(nx-p.x)*sx,dy=(ny-p.y)*sy;
   const n=Math.ceil(Math.max(Math.abs(dx),Math.abs(dy)));
   for(let i=0;i<n;i++){
    const x=Math.round(p.x*sx+i*dx/n),y=Math.round(p.y*sy+i*dy/n);
    ctx.fillStyle='#372336';ctx.fillRect(x-1,y-1,3,3)
   }
   for(let i=0;i<n;i++){
    ctx.fillStyle='#ffe4a4';ctx.fillRect(Math.round(p.x*sx+i*dx/n),Math.round(p.y*sy+i*dy/n),1,1)
   }
  }
  for(const p of points.slice().sort((a,b)=>Number(!!b.quiet)-Number(!!a.quiet))){
   const x=Math.round(p.x*sx),y=Math.round(p.y*sy);
   for(const [r,c] of [[4,'#301c2c'],[3,'#fff0ab'],[2,p.color||'#b52541']]){
    ctx.fillStyle=c;ctx.fillRect(x-r,y-r+1,2*r+1,2*r-1);ctx.fillRect(x-r+1,y-r,2*r-1,2*r+1)
   }
   ctx.fillStyle='#fff8c4';ctx.fillRect(x-1,y-1,1,1)
  }
  // Panning often moves the same stops. Keep their buttons and focus.
  const same=active.font===fz&&labels.children?.length===boxes.length&&boxes.every(({point:p,w,h},i)=>{
   const prev=active.boxes[i],q=prev?.point;
   return q&&q.place.id===p.place.id&&q.label===p.label&&q.access===p.access&&q.frozen===p.frozen&&
    q.letter===p.letter&&q.mark===p.mark&&prev.w===w&&prev.h===h
  });
  if(same)boxes.forEach(({x,y},i)=>{
   const previous=active.boxes[i],style=labels.children[i].style;
   if(previous.x!==x)style.left=x+'px';
   if(previous.y!==y)style.top=y+'px'
  });
  else labels.innerHTML=boxes.map(({x,y,w,h,point:p})=>'<button class="pinLabel '+(p.mark||'')+(p.letter?' letterPin':'')+'" data-stop="'+p.place.id+'" style="left:'+x+'px;top:'+y+'px;width:'+w+'px;height:'+h+'px;font-size:'+(p.letter?17:fz)+'px" '+(feedback||p.frozen?'disabled ':'')+'aria-label="'+esc(p.access||p.label)+'">'+esc(p.label)+'</button>').join('');
  active.boxes=boxes;active.font=fz;active.viewKey=viewKey;
  if(!quiz){
   $('zoomOut').disabled=v.zoom<=1.001;$('zoomIn').disabled=v.zoom>=7.99;
   $('mapCenter').setAttribute('aria-label',v.zoom===1?'Fit map':'Fit map, zoom '+v.zoom.toFixed(1)+' times');
   $('mapCenter').disabled=v.zoom===1
  }
 }
 // Translate the previous pinch midpoint to the new one while scaling.
 function transform(factor,x,y,cx=x,cy=y){
  const {v,initial}=active;
  const [lon,lat]=atlasArt.unproject(v,x,y);
  v.zoom=Math.max(1,Math.min(8,v.zoom*factor));
  if(v.zoom===1){Object.assign(v,initial);return}
  v.scale=initial.scale*v.zoom;v.span=initial.span/v.zoom;
  v.x=lon-(cx-v.w/2)/v.scale/v.f;v.y=lat+(cy-v.h/2)/v.scale;
  clampView()
 }
 function revealMap(){
  const body=box.querySelector('.folioScroll');
  if(body.scrollTop>0)body.scrollTop=0
 }
 function zoom(factor,x,y){
  if(!active||active.waiting||active.quiz)return;
  const {v}=active;
  if(x==null)revealMap();
  transform(factor,x??v.w/2,y??v.h/2);draw()
 }
 function clampView(){
  const {v,initial}=active;
  const dy=(initial.span-v.span)/2,dx=dy*v.w/v.h/v.f;
  v.x=Math.min(initial.x+dx,Math.max(initial.x-dx,v.x));
  v.y=Math.min(initial.y+dy,Math.max(initial.y-dy,v.y))
 }
 function release(clear=false){
  observer?.disconnect();observer=null;
  if(active?.frame)cancelAnimationFrame(active.frame);
  active?.rim?.removeEventListener('touchmove',stopScroll,true);
  active?.rim?.removeEventListener('wheel',wheel,true);
  active=null;
  if(clear)terrain.length=0
 }
 function snapshot(){
  if(!active||active.quiz)return;
  if(active.waiting)return active.saved;
  return {id:active.node.id,view:{...active.v},hidden:!!active.hidden}
 }
 // On a one-pin map, the whole terrain becomes a single placement target.
 function placement(here){
  const {pane,v,action}=here;
  const pad=document.createElement('button');
  pad.className='dropTarget';pad.setAttribute('aria-label','Place your pin. Use arrow keys to move and Enter to choose.');
  let x=v.w/2,y=v.h/2;
  pad.onkeydown=e=>{
   const delta={ArrowLeft:[-8,0],ArrowRight:[8,0],ArrowUp:[0,-8],ArrowDown:[0,8]}[e.key];
   if(!delta)return;
   e.preventDefault();
   x=Math.max(0,Math.min(v.w,x+delta[0]));y=Math.max(0,Math.min(v.h,y+delta[1]));
   pad.style.setProperty('--x',x/v.w*100+'%');pad.style.setProperty('--y',y/v.h*100+'%')
  };
  pad.onclick=e=>{if(!e.detail&&active===here)action(x,y)};
  pane.append(pad)
 }
 // The rim owns touches from their start, including on inputs, at Fit, and
 // while the quiz is showing feedback. The rest of the folio scrolls normally.
 function stopScroll(e){if(e.cancelable)e.preventDefault()}
 function containMap(here,pane){
  const rim=here.rim=pane.parentElement||pane;
  rim.addEventListener('touchmove',stopScroll,{capture:true,passive:false});
  rim.addEventListener('wheel',wheel,{capture:true,passive:false})
 }
 function queueDraw(here){
  if(!here.frame)here.frame=requestAnimationFrame(()=>{here.frame=null;if(active===here)draw()})
 }
 function wheel(e){
  stopScroll(e);
  if(!active||active.waiting||active.quiz||active.v.zoom<=1)return;
  const {v,pane}=active;
  if(!pane.clientWidth||!pane.clientHeight)return;
  const step=e.deltaMode===1?16:e.deltaMode===2?pane.clientHeight:1;
  v.x+=e.deltaX*step*v.w/pane.clientWidth/v.scale/v.f;
  v.y-=e.deltaY*step*v.h/pane.clientHeight/v.scale;
  clampView();queueDraw(active)
 }
 // Capture on the stable pane. Its child labels can move or be replaced
 // under a finger without interrupting the gesture or opening a place.
 function gestures(here){
  const {canvas,pane,labels,v,action,quiz,node}=here;
  const held=new Map();
  let moved=false,start,prev,rect;
  const point=e=>[(e.clientX-rect.left)*v.w/rect.width,(e.clientY-rect.top)*v.h/rect.height];
  const pair=()=>{const [[x,y],[a,b]]=[...held.values()];return [Math.hypot(x-a,y-b),(x+a)/2,(y+b)/2]};
  const pin=e=>e.target.closest('button[data-stop]:not(:disabled)')?.dataset.stop;
  labels.onclick=e=>{
   const id=pin(e);
   if(id!=null&&active===here&&!e.detail)action(+id)
  };
  pane.onpointerdown=e=>{
   if(active!==here||e.button>0||held.size>=2)return;
   if(e.cancelable)e.preventDefault();
   const id=pin(e);
   if(!held.size){
    rect=canvas.getBoundingClientRect();
    moved=false;start={p:point(e),x:v.x,y:v.y,id}
   }
   held.set(e.pointerId,point(e));pane.setPointerCapture(e.pointerId);
   if(held.size===2){prev=pair();moved=true}
  };
  pane.onpointermove=e=>{
   if(active!==here||!held.has(e.pointerId))return;
   const p=point(e);held.set(e.pointerId,p);
   if(held.size===2){
    if(quiz)return;
    const [dist,cx,cy]=pair();
    if(prev[0]>2&&dist>2){
     transform(dist/prev[0],prev[1],prev[2],cx,cy);
     queueDraw(here)
    }
    prev=[dist,cx,cy];return
   }
   const dx=p[0]-start.p[0],dy=p[1]-start.p[1];
   if(!moved&&Math.hypot(dx*rect.width/v.w,dy*rect.height/v.h)<7)return;
   moved=true;
   if(quiz||v.zoom<=1)return;
   v.x=start.x-dx/v.scale/v.f;v.y=start.y+dy/v.scale;
   clampView();queueDraw(here)
  };
  pane.onpointercancel=pane.onlostpointercapture=e=>{
   if(!held.has(e.pointerId))return;
   moved=true;held.clear();start=null
  };
  pane.onpointerup=e=>{
   if(active!==here||!held.delete(e.pointerId))return;
   if(held.size){
    start={p:held.values().next().value,x:v.x,y:v.y};return
   }
   if(here.frame){cancelAnimationFrame(here.frame);here.frame=null;draw()}
   const [x,y]=point(e);
   if(moved||!start||Math.hypot((x-start.p[0])*rect.width/v.w,(y-start.p[1])*rect.height/v.h)>9)return;
   if(start.id!=null)return action(+start.id);
   if(x<0||y<0||x>=v.w||y>=v.h)return;
   if(quiz&&!here.stops.length)return action(x,y);
   let hit,nearest=22;
   for(const p of here.points){
    const d=Math.hypot((p.u-x)*rect.width/v.w,(p.r-y)*rect.height/v.h);
    if(d<nearest){nearest=d;hit=p}
   }
   if(hit){
    if(!quiz){
     // A label is unambiguous, but several nine-pixel dots can overlap.
     const group=here.points.filter(p=>Math.hypot(p.u-hit.u,p.r-hit.r)<10);
     if(group.length>1)return action(hit.place.id,group.map(p=>p.place))
    }
    if(!hit.frozen)action(hit.place.id);
    return
   }
   if(quiz)return;
   // Give narrow place names extra space for a thumb. Dots and direct
   // hits keep priority and quiz scoring uses its original targets.
   if(e.pointerType==='touch'){
    const px=x*rect.width/v.w,py=y*rect.height/v.h;
    let closest,margin=11;
    for(const b of here.boxes){
     if(b.point.frozen)continue;
     const d=Math.hypot(Math.max(0,b.x-px,px-b.x-b.w),Math.max(0,b.y-py,py-b.y-b.h));
     if(d<margin){closest=b.point;margin=d}
    }
    if(closest)return action(closest.place.id)
   }
   const iso=here.tile.grid[Math.floor(y)*v.w+Math.floor(x)];
   const country=atlasGuide.countries.find(c=>c.iso===iso);
   if(country&&node.iso!==iso)return action(country.id);
   if(v.zoom<8)zoom(1.7,x,y)
  }
 }
 function mount(node,stops,action,quiz=false,feedback=false,saved=null,resolve=null){
  release();
  const canvas=$('atlasCanvas'),pane=$('atlasPane'),labels=$('pinLayer');
  if(!canvas?.getContext)return;
  if(typeof atlasEarth==='undefined'){
   const job=active={canvas,waiting:true,quiz,saved};
   containMap(job,pane);
   if(!quiz)for(const id of ['mapNames','mapCenter','zoomIn','zoomOut','atlasQuiz'])$(id).disabled=true;
   const retry=()=>mount(node,stops,action,quiz,feedback,saved,resolve);
   labels.innerHTML='<div class="mapLoader" role="status">Drawing map…</div>';
   fetchMap(ok=>{
    if(active!==job||!canvas.isConnected)return;
    if(ok)return retry();
    labels.innerHTML='<div class="mapLoader"><button>Load map again</button></div>';
    labels.querySelector('button').onclick=retry
   });
   return
  }
  const v=atlasArt.view(node,canvas.width,canvas.height,stops.map(t=>t.place));
  const here=active={canvas,pane,labels,v,initial:{...v},node,stops,action,quiz,feedback,resolve,widths:new Map()};
  containMap(here,pane);
  if(saved?.id===node.id){
   Object.assign(v,saved.view);
   if(!quiz)clampView()
  }
  if(!quiz){
   here.hidden=!!(saved?.id===node.id&&saved.hidden);
   $('atlasQuiz').disabled=$('mapNames').disabled=false;
   syncLabels()
  }
  draw();
  if(!feedback){
   if(quiz&&!stops.length)placement(here);
   gestures(here)
  }
  if(typeof ResizeObserver!=='undefined'){
   observer=new ResizeObserver(()=>{if(active===here)draw()});
   observer.observe(pane)
  }
 }
 function syncLabels(){
  $('mapNames').setAttribute('aria-pressed',!active.hidden);
  $('mapNames').textContent=active.hidden?'Show labels':'Hide labels'
 }
 function names(){
  if(!active||active.waiting||active.quiz)return;
  revealMap();active.hidden=!active.hidden;syncLabels();draw()
 }
 return {mount,zoom,layout,release,names,snapshot,inFrame}
})();
;
/* atlas.js */
// The Atlas uses the current map as the entire question bank for a round.
// Only the number of correct first attempts in finished rounds is retained.
// Do not count a retry, re-opening results or returning from a map visit.
const atlas=(()=>{
 const {entries,places,area,countries}=atlasGuide;
 const esc=subjectLabel,root=entries[0],parent=a=>places.get(a.parent);
 const tracks=['Locate','Identify','Compare','Place the pin'];
 let here=root,onExit,round,trail=[],panel='map',quizBase;
 const button=(text,fn,cl='',disabled=false)=>'<button class="'+cl+'" onclick="atlas.'+fn+'" '+(disabled?'disabled':'')+'>'+text+'</button>';
 let serviceView=false;
 function open(back,name,fromService=false){
  serviceView=fromService;
  onExit=back||academy.returnPage();trail=[];quizBase=null;
  renderPlace(places.get(name)?.id??0)
 }
 function close(){serviceView=false;atlasMap.release(true);trail=[];round=quizBase=null;onExit()}
 // Keep the camera and scroll position, without keeping a detached canvas.
 function capture(snap=atlasMap.snapshot()){
  const restore=rememberPane(),node=here;
  const score=panel==='results'?{round,origin:quizBase}:null;
  return ()=>{
   here=node;
   if(score){round=score.round;quizBase=score.origin;results()}
   else renderPlace(node.id,snap);
   restore()
  }
 }
 function returnMap(){
  const restore=capture(),steps=trail.slice(),exit=onExit;
  return ()=>{trail=steps;onExit=exit;restore()}
 }
 function goBack(){
  const previous=trail.pop();
  if(previous)previous();else close()
 }
 const height=a=>a.id?196:166;
 function frame(a,quiz=false){
  return '<div class="mapRim"><div id="atlasPane" class="'+(quiz?'testMap':'')+'"><canvas id="atlasCanvas" aria-label="Map of '+esc(a.name)+', north at the top" role="img" width="252" height="'+height(a)+'"></canvas><div id="pinLayer"></div></div></div>'
 }
 function header(a){
  const pre=a.id?parent(a).name:'15 countries · 43 study areas';
  return '<div class="placeHeader"><canvas id="atlasScene" width="252" height="54" aria-hidden="true"></canvas><div><span class="kicker">'+esc(pre)+'</span><h3>'+esc(a.id?a.name:'Wine country')+'</h3></div></div>'
 }
 function zoomTools(){
  return '<div class="mapTools"><button id="mapNames" aria-pressed="true" onclick="atlasMap.names()">Hide labels</button><div><button aria-label="Zoom out" id="zoomOut" onclick="atlasMap.zoom(0.625)">−</button><button aria-label="Fit map" id="mapCenter" onclick="atlasMap.zoom(0)">Fit</button><button aria-label="Zoom in" id="zoomIn" onclick="atlasMap.zoom(1.6)">+</button></div></div>'
 }
 function row(a){
  return button('<span>'+esc(a.name)+'</span><em aria-hidden="true">›</em>','visit('+a.id+')','mapLink')
 }
 function destinations(a,scope){
  const zoomed=scope.view.zoom>1;
  const items=zoomed?scope.pins.filter(p=>p!==a):!a.id?countries:a.children;
  if(!items.length)return '';
  const title=zoomed?'Places in view':!a.id?'Choose a country':a.grapes?'Explore nearby':'Choose a destination';
  return '<h3>'+title+'</h3><div class="placeGrid">'+items.map(row).join('')+'</div>'
 }
 const indexKey=scope=>scope.view.zoom>1?scope.pins.map(p=>p.id).join('/'):'fit';
 function cellarNotes(a){
  const ids=[...a.ids,...a.children.flatMap(t=>t.ids)];
  if(!ids.length)return '';
  return '<h3>From the wine list</h3>'+ids.map(id=>{
   const w=cellar[id];
   return '<details class="atlasBottle"><summary>'+esc(w.label)+'</summary><p>'+esc(w.grape)+' · '+esc(w.style)+'</p><p>'+esc(w.fruit[0].toUpperCase()+w.fruit.slice(1))+'</p></details>'
  }).join('')
 }
 function guide(a,scope){
  const r=area(a);
  const bio=r?'<section class="terrain"><div class="kicker">'+esc(r.name)+' · Field notes</div>'+
   [['Grapes',r.grapes],['Climate',r.climate],['Soils',r.soil],['Styles',r.style]].map(([k,v])=>'<div><b>'+k+'</b><span>'+esc(v)+'</span></div>').join('')+'</section>':'';
  return '<div class="sheet atlasGuide"><p class="atlasClue">'+esc(a.clue)+'</p><div class="atlasIndex" id="atlasIndex">'+destinations(a,scope)+'</div>'+
   (r&&!serviceView?menuGroup([flashcards.mapLink(a,r),academy.areaLink(r)]):'')+bio+cellarNotes(a)+
   '<details class="atlasAbout"><summary>About the map</summary><p>Tap a name to open a place. Tap overlapping pins for a closer look. Pinch or use + to zoom, then drag in any direction. Swipe outside the map to scroll the page. Fit restores the map. Quiz uses the pins in view, even with labels hidden.</p>'+
   '<p>Pins mark representative locations. The drawings of estates, peaks and vines are decorative. Official wine zones can cover much larger areas and overlap.</p>'+
   '<p>Physical geography and country outlines from Natural Earth via World Atlas and sane-topojson. Some smaller waterways and islands are omitted at this scale.</p></details></div>'
 }
 function visit(id,group){
  let next=entries[id],snap;
  if(!next)return;
  if(group){
   // At world scale, even maximum zoom can leave three towns on one
   // dot. Use their shared area as the base and preserve Back and Fit.
   const current=atlasMap.snapshot(),region=parent(next);
   const base=here.children.length&&group.every(p=>parent(p)===region)?region:here;
   const view=closeView(fitView(base),group,8);
   if(base!==here||view.zoom>current.view.zoom){
    next=base;snap={id:base.id,view,hidden:current.hidden}
   }
  }
  if(panel==='map'&&next===here&&!snap)return;
  trail.push(capture());
  if(trail.length>48)trail.shift();
  renderPlace(next.id,snap)
 }
 function pinsFor(a){
  if(a.children.length)return a.children;
  const fx=Math.cos(a.y*Math.PI/180);
  return parent(a).children.filter(b=>Math.abs(b.y-a.y)<a.span*.37&&Math.abs(b.x-a.x)*fx<a.span*.46)
 }
 const fitView=a=>atlasArt.view(a,252,height(a),pinsFor(a));
 const flag=a=>({place:a,label:a.name,color:'#d33f50',frozen:a===here});
 // Use the same projected points for drawing, hit testing and starting a quiz.
 // A pinch can isolate a branch without ever tapping its label. Reveal its
 // visible children in place, keeping the exact extent of the player's map.
 function scopeFor(node,view){
  let level=pinsFor(node),title=node.name;
  const visible=p=>atlasMap.inFrame(view,p);
  let pins=level.filter(visible);
  if(view.zoom>1&&node.children.length){
   while(pins.length<=1&&level.length){
    const deeper=(pins.length?pins:level).flatMap(p=>p.children);
    const found=deeper.filter(visible);
    if(found.length){
     pins=found;
     title=pins.every(p=>p.parent===pins[0].parent)?pins[0].parent:node.name
    }else if(pins.length)break;
    level=deeper
   }
  }
  return {node,view,title,pins}
 }
 function quizLabel(scope){
  if(!scope.pins.length)return 'Fit map to quiz';
  if(scope.view.zoom>1&&scope.title===scope.node.name)return 'Quiz this view';
  return 'Quiz · '+scope.title
 }
 function renderPlace(id,snap){
  panel='map';const a=entries[id];
  round=null;here=a;
  const current=scopeFor(a,snap?.view||fitView(a));
  const actions='<button id="atlasQuiz" class="primary" onclick="atlas.challenge()">'+esc(quizLabel(current))+'</button>';
  let key=indexKey(current);
  folio('Wine Atlas',header(a)+frame(a)+guide(a,current),actions,goBack,trail.length||serviceView?'Back':'Academy','atlas',zoomTools());
  if(trail.length)box.querySelector('.folioTop')?.insertAdjacentHTML?.('beforeend',button(serviceView?'Done':'Academy','close()','atlasExit'));
  const scene=$('atlasScene');if(scene?.getContext)atlasArt.banner(scene,a);
  atlasMap.mount(a,pinsFor(a).map(flag),visit,false,false,snap,v=>{
   const scope=scopeFor(a,v),label=quizLabel(scope),action=$('atlasQuiz');
   if(action.textContent!==label)action.textContent=label;
   const next=indexKey(scope);
   if(next!==key){
    // A pan over open water can remove every destination. Keep enough
    // space below the map that the browser cannot clamp the scroll offset.
    const index=$('atlasIndex'),guide=index.parentElement,pane=box.querySelector('.folioScroll');
    if(guide){
     const room=pane.scrollTop>0?Math.ceil(pane.getBoundingClientRect().bottom-guide.getBoundingClientRect().top):0;
     guide.style.minHeight=room>0?room+'px':''
    }
    index.innerHTML=destinations(a,scope);key=next
   }
   return scope.pins.map(flag)
  })
 }
 const distance=(v,a,b)=>Math.hypot((a.x-b.x)*v.f,a.y-b.y)*v.scale;
 function closeView(v,pins,limit=Infinity){
  const xs=pins.map(p=>p.x),ys=pins.map(p=>p.y);
  const left=Math.min(...xs),right=Math.max(...xs),bottom=Math.min(...ys),top=Math.max(...ys);
  const x=(left+right)/2,y=(bottom+top)/2;
  const closest=Math.min(...pins.flatMap(a=>pins.filter(b=>b!==a).map(b=>distance(v,a,b))));
  // Fit the group with room for markers, even on a single line of latitude.
  const width=(right-left)*v.f*v.scale,height=(top-bottom)*v.scale;
  const factor=Math.min(limit,28/closest,(v.w-32)/width,(v.h-32)/height);
  if(factor<=1)return v;
  return {...v,x,y,scale:v.scale*factor,zoom:v.zoom*factor,span:v.span/factor}
 }
 // Lock the roster before enlarging it. Quiz close-ups are independent
 // of the manual zoom limit and never change the player's original view.
 function quizScope(scope){
  const {view:v,pins}=scope;
  if(pins.length<2||pins.every(a=>pins.some(b=>distance(v,a,b)>=11)))return scope;
  return {...scope,view:closeView(v,pins),detail:true}
 }
 // Keep individual choices far enough apart on wider maps too.
 function optionsFor({pins,view},answer){
  const options=[answer];
  for(const p of mix(pins)){
   if(options.every(t=>distance(view,t,p)>=11))options.push(p);
   if(options.length===4)break
  }
  if(options.length===1)options.push(pins.slice().sort((a,b)=>distance(view,b,answer)-distance(view,a,answer))[0]);
  return mix(options)
 }
 function comparison(scope){
  const options=optionsFor(scope,pick(scope.pins));
  if(options.length<3)return;
  const axes=[['north','y',1],['south','y',-1],['east','x',1],['west','x',-1]];
  const choices=axes.map(([direction,axis,sign])=>{
   const sorted=options.slice().sort((a,b)=>sign*(b[axis]-a[axis]));
   const gap=Math.abs(sorted[0][axis]-sorted[1][axis])*(axis==='x'?scope.view.f:1)*scope.view.scale;
   return {gap,direction,answer:sorted[0]}
  });
  const best=Math.max(...choices.map(c=>c.gap));
  if(best<10)return;
  const {direction,answer}=pick(choices.filter(c=>c.gap>=best*.68));
  return {kind:2,options,answer,prompt:'Which place is farthest '+direction+'?'}
 }
 function questions(scope){
  const {pins}=scope;
  if(pins.length===1)return [{kind:3,options:[],answer:pins[0],prompt:'Where is '+pins[0].name+'?'}];
  const compare=pins.length>=3&&comparison(scope);
  const targets=mix(pins.filter(p=>p!==compare?.answer)).slice(0,compare?4:5);
  const chosen=targets.map((answer,i)=>({
   kind:i%2,answer,options:optionsFor(scope,answer),
   prompt:i%2?'Which place does the gold pin mark?':'Find '+answer.name+' on the map.'
  }));
  if(compare)chosen.splice(2,0,compare);
  return chosen
 }
 function challenge(){
  if(panel!=='map'&&panel!=='results')return;
  let scope;
  if(panel==='results')scope=round.scope;
  else{
   const snap=atlasMap.snapshot()||{id:here.id,view:fitView(here),hidden:false};
   scope=scopeFor(here,snap.view);
   if(!scope.pins.length){atlasMap.zoom(0);return}
   quizBase=capture(snap);scope=quizScope(scope)
  }
  panel='quiz';round={scope,chosen:questions(scope),index:0};
  render()
 }
 // Preserve the view and the original choices, including the comparison
 // direction. Reordering answers prevents memorizing the previous button.
 function retry(){
  if(panel!=='results')return;
  const chosen=round.chosen.filter(q=>!q.correct).map(({kind,prompt,answer,options})=>({
   kind,prompt,answer,options:mix(options)
  }));
  if(!chosen.length)return;
  const original=round.original||round;
  panel='quiz';round={scope:original.scope,chosen,index:0,original};render()
 }
 function quizPins(q){
  const ended=q.correct!=null;
  if(q.kind===3)return ended?[{place:q.answer,label:q.answer.name,mark:'hit',color:'#20ab6d'}]:[];
  return q.options.map((place,i)=>{
   const target=place===q.answer;
   const mark=ended?(target?'hit':q.pick===i?'miss':''):'';
   const color=mark==='hit'?'#20ab6d':'#b22e42';
   if(q.kind===0)return {place,label:'ABCD'[i],letter:true,mark,color};
   if(ended)return {place,label:place.name,mark,color};
   const gold=q.kind===1&&target;
   return {place,label:gold?'?':'',letter:true,quiet:!gold,frozen:true,color:gold?'#ffaf17':q.kind===1?'#44415d':color}
  })
 }
 function render(){
  const {scope,chosen,index}=round;
  const q=chosen[index],ended=q.correct!=null;
  const scroll=ended?box.querySelector?.('.folioScroll')?.scrollTop:0;
  const header='<div class="geoMeta"><span>'+esc(scope.title)+'</span><span>'+(index+1)+' / '+chosen.length+'</span></div>';
  const line='<div class="geoPrompt">'+esc(q.prompt)+'</div>';
  const cards=q.options.map((a,i)=>button(q.kind===0?'ABCD'[i]:esc(a.name),'answer('+i+')',
   'geoChoice '+(ended?(a===q.answer?'hit':i===q.pick?'miss':''):''),ended)).join('');
  const choices=cards?'<div class="geoOptions '+(q.kind===0?'letterOptions':'')+'" style="--choices:'+q.options.length+'">'+cards+'</div>':'';
  const tips=['Tap a letter on the map or below.','Choose the place name below.','North is at the top.','Tap the map where the pin was.'];
  const feedback=ended?'<strong class="'+(q.correct?'mint':'coral')+'">'+(q.correct?'Correct':'Answer')+' · '+
   (q.kind===0?'ABCD'[q.options.indexOf(q.answer)]+' · ':'')+esc(q.answer.name)+'</strong><p>'+esc(q.answer.clue)+'</p>':tips[q.kind];
  const body=header+line+frame(scope.node,true)+'<div class="mapFeedback" role="status">'+feedback+'</div>';
  const title=(round.original?'Retry missed':'Map quiz')+(scope.detail?' · Close-up':'');
  folio(title,body,button(index+1===chosen.length?'See results':'Next question','next()','primary',!ended),exitQuiz,'Map','geo',choices);
  if(ended)QuestionFeedback.mount(box.querySelector('.mapFeedback'),reportPin(q),'Atlas',scope.title);
  else Studio.start(q);
  const action=q.kind===3?dropPin:id=>answer(q.options.findIndex(a=>a.id===id));
  atlasMap.mount(scope.node,quizPins(q),action,true,ended,{id:scope.node.id,view:scope.view});
  if(q.drop&&!q.correct){
   const [x,y]=q.drop;
   $('atlasPane').insertAdjacentHTML('beforeend','<span class="mapGuess" aria-label="Your guess" style="left:'+x+'%;top:'+y+'%">×</span>')
  }
  if(scroll)box.querySelector('.folioScroll').scrollTop=scroll
 }
 function reportPin(q){return {code:'MAP-'+q.answer.id+'-'+q.kind,q:q.prompt,a:q.answer.name,options:q.options.map(a=>a.name),why:q.answer.clue||''}}
 function dropPin(x,y){
  if(panel!=='quiz'||box.dataset.page!=='geo')return;
  const q=round.chosen[round.index],v=round.scope.view;
  if(q?.kind!==3||q.correct!=null)return;
  const [u,r]=atlasArt.project(v,q.answer.x,q.answer.y);
  q.drop=[x/v.w*100,y/v.h*100];
  q.correct=Math.hypot(x-u,y-r)<=20;
  Studio.record(reportPin(q),'Atlas',q.correct?'correct':'incorrect',q.options[q.pick]?.name||'',q);
  piano.answer(q.correct);render()
 }
 function answer(i){
  if(panel!=='quiz'||box.dataset.page!=='geo')return;
  const q=round.chosen[round.index];if(q.correct!=null||!q.options[i])return;
  q.pick=i;q.correct=q.options[i]===q.answer;
  Studio.record(reportPin(q),'Atlas',q.correct?'correct':'incorrect',q.options[q.pick]?.name||'',q);
  piano.answer(q.correct);render()
 }
 function exitQuiz(){atlasMap.release();quizBase()}
 function next(){
  if(panel!=='quiz'||round.chosen[round.index]?.correct==null)return;
  if(++round.index<round.chosen.length)return render();
  if(!round.original){
   const key='sommAtlasCorrectV1',before=Number(read(key));
   const right=round.chosen.filter(q=>q.correct).length;
   if(right&&Number.isSafeInteger(before)&&before>=0)storeValue(key,String(before+right))
  }
  results()
 }
 function results(){
  panel='results';atlasMap.release();
  const {chosen,original}=round;
  const missed=chosen.filter(q=>!q.correct);
  const score=items=>items.filter(q=>q.correct).length+' / '+items.length;
  const summary='<div class="practiceScore"><span class="kicker">'+esc(round.scope.title)+'</span><strong>'+score(chosen)+'</strong>'+
   (original?'<small>First round · '+score(original.chosen)+'</small>':'')+'</div>';
  const ordered=[...missed,...chosen.filter(q=>q.correct)];
  const details=ordered.map(q=>button('<span class="'+(q.correct?'mint':'coral')+'" aria-label="'+(q.correct?'Correct':'Missed')+'">'+(q.correct?'✓':'✕')+'</span><span>'+esc(q.answer.name)+'<small>'+
   (q===missed[0]?'Study next · ':'')+tracks[q.kind]+'</small></span><span>View map</span>','visit('+q.answer.id+')','resultMap')).join('');
  const actions=button('Play again','challenge()',missed.length?'':'primary')+
   (missed.length?button('Retry missed','retry()','primary'):'');
  folio(original?'Retry results':'Map results',summary+'<div class="sheet"><h3>Review the map</h3><div class="mapReview">'+details+'</div></div>',actions,exitQuiz,'Map','atlas')
 }
 return {open,visit,close,returnMap,challenge,retry,answer,next}
})();
;
/* cardart.js */
// A small still life on the open-air study desk. No animated card flips.
const cardArt=(()=>{
 const icon='<svg aria-hidden="true" viewBox="0 0 22 18" shape-rendering="crispEdges"><path fill="#c07a4e" d="M1 4h15v13H1z"/><path fill="#ffd983" d="M3 2h16v13H3z"/><path fill="#fff1ba" d="M6 0h15v13H6z"/><path fill="#923447" d="M7 1h13v11H7z"/><path fill="#ffce79" d="M10 3h7v2h-1v2h-2v2h2v1h-5V9h2V7h-2V5h-1z"/></svg>';
 const cluster=[
 '..............rr..........',
 '.......ll...rr............',
 '.....llhll.rr..gggl.......',
 '....lhhgmgrr.glhlg........',
 '...lggghgggrlgghhlgg......',
 '.....gggmgrggggggl........',
 '......gg...r...gg.........',
 '....ddd..dddd..ddd........',
 '...dvwvddvwwvddvwvd.......',
 '...dwpbddwppbddwpbd.......',
 '...dvbbddvbbbdvbbbd.......',
 '....ddddvdddvvdddd........',
 '......dvwvd.dvwd..........',
 '......dwpbddvwpbd.........',
 '......dvbvddvbbbd.........',
 '.......dddvddddd..........',
 '.........dvwvd............',
 '.........dwpbd............',
 '.........dvbbd............',
 '..........ddd.............'];
 const colors={d:'#45213e',p:'#9458a1',v:'#a8689b',b:'#643065',w:'#ffbbac',r:'#825033',g:'#486643',l:'#7c9339',h:'#ccd462',m:'#27483c'};
 const fruits=draw=>cluster.forEach((row,y)=>[...row].forEach((k,x)=>{if(colors[k])draw(x,y,colors[k])}));
 // One compound path per color keeps each new card's seal small.
 const pixels=new Map();
 fruits((x,y,c)=>pixels.set(c,(pixels.get(c)||'')+'M'+x+' '+y+'h1v1h-1z'));
 const paths=[...pixels].map(([c,d])=>'<path fill="'+c+'" d="'+d+'"/>').join('');
 const seal='<svg aria-hidden="true" viewBox="0 0 21 20" shape-rendering="crispEdges">'+paths+'</svg>';
 function draw(canvas,place){
  if(!canvas?.getContext)return;
  const ctx=canvas.getContext('2d');
  atlasArt.banner(canvas,place||atlasGuide.entries[0]);
  const b=(x,y,w,h,c)=>{ctx.fillStyle=c;ctx.fillRect(x,y,w,h)};
  const ink='#281529',light='#ffe59b',oak='#6e2b36',paper='#fff0ba';
  // Walnut table with light along the far edge.
  b(0,50,252,28,ink);b(0,51,252,27,'#9b4b36');b(0,51,252,1,'#ffb455');
  for(let i=0;i<95;i++)b(i*71%252,52+(i*13)%26,3+i%13,1,['#b95b32','#c57247','#833339'][i%3]);
  for(const y of [59,71]){b(0,y,252,1,oak);b(0,y+1,252,1,'#ec9053')}
  b(118,65,60,4,'#481b30aa');b(166,71,80,4,'#481b30aa');
  // A dark glass bottle with a foil capsule, paper label and seal.
  b(142,8,9,26,ink);b(143,11,5,20,'#304441');b(144,9,2,20,'#658054');
  b(142,8,9,10,'#67192e');b(143,9,3,9,'#d43c38');b(144,9,1,9,'#fd9661');
  b(141,9,11,3,ink);b(142,10,9,1,'#f56d46');b(142,17,9,1,light);
  for(let i=0;i<7;i++){b(142-i,24+i,9+i*2,4,ink);b(143-i,24+i,5+i*2,4,'#254136');b(144-i,24+i,3,3,'#678448')}
  b(135,31,23,34,ink);b(137,31,17,32,'#223e32');b(138,31,4,30,'#486441');b(138,32,1,28,'#a3a748');
  b(137,39,19,18,'#d69b64');b(138,39,15,17,light);b(138,40,4,15,paper);
  b(139,41,14,1,'#9f5736');b(139,54,14,1,'#9f5736');b(143,46,7,4,oak);b(144,45,5,6,oak);b(145,46,2,2,'#d55133');
  b(136,65,21,1,ink);
  // Balloon glass, ruby wine, reflected sky.
  b(171,49,3,16,'#613249');b(172,49,1,16,paper);b(165,65,15,2,ink);b(166,65,13,1,light);b(170,64,5,1,light);
  for(let j=0;j<19;j++){
   const half=j<8?8+Math.floor(j/4):j<13?10:10-Math.floor((j-12)*1.35);
   b(172-half,j+31,half*2+1,1,j>7?'#63203b':'#ffe3a655');
   b(172-half,j+31,1,1,paper);b(172+half,j+31,1,1,'#efb786');
   if(j>8&&j<17)b(174-half,j+31,half,1,'#a82039');
   if(j>1&&j<13)b(174-half,j+31,1,1,'#fff1b9')
  }
  b(164,31,17,1,paper);b(164,39,17,1,'#e24d43');b(169,49,7,1,paper);
  // Foil-stamped stack of tasting cards.
  for(let k=3;k>=0;k--){
   const x=191+k*2,y=39+k*2;
   b(x,y,44,30,ink);b(x+1,y+1,42,28,k?'#d69550':light);b(x+2,y+2,40,26,paper)
  }
  b(194,42,38,24,oak);b(195,43,36,22,light);b(196,44,34,20,paper);
  for(const x of [196,227])for(const y of [44,61])b(x,y,3,3,'#ad6536');
  fruits((x,y,c)=>b(201+x,44+y,1,1,c));
  fruits((x,y,c)=>b(169+x,56+y,1,1,c))
 }
 return {draw,icon,seal}
})();
;
/* flashcards.js */
// Independent recall history. A card keeps one schedule in every deck.
const flashcards=(()=>{
 const storage='sommCardsV1',day=86400000,goal=10;
 const labels=['Again','Hard','Good','Easy'],tones=['again','hard','good','easy'];
 const modes={daily:'Daily review',due:'Due now',miss:'Missed questions',star:'Starred',region:'By region',topic:'By subject'};
 const esc=subjectLabel,plural=n=>n+' card'+(n===1?'':'s');
 const button=(text,fn,cls='',disabled=false)=>'<button class="'+cls+'" onclick="flashcards.'+fn+'" '+(disabled?'disabled':'')+'>'+text+'</button>';
 const mapLink=(a,r)=>menuItem(esc(r.name)+' flashcards','flashcards.region('+a.id+')','cards');
 const notice=()=>warning?'<div class="warning" role="alert">'+esc(warning)+'</div>':'';
 const before=(c)=>book.cards[c.id];
 let source,catalog,book,raw,warning='',blocked=false,back,plan,deck,summary,timer;
 let fields,weak,snapshot,savedCards,painting,previous,lastTap,dates;
 function historyChanged(){snapshot=savedCards=null}
 function load(){
  const stored=read(storage);
  if(book&&stored===raw)return;
  raw=stored;warning='';blocked=false;historyChanged();
  book={version:1,cards:{},round:null,total:0};
  if(stored===null)return;
  try{
   const v=JSON.parse(stored),r=v.round;
   const valid=n=>Number.isSafeInteger(n)&&n>=0;
   if(v.version!==1||!valid(v.total)||!v.cards||typeof v.cards!=='object'||Array.isArray(v.cards))throw Error();
   for(const x of Object.values(v.cards)){
    if(!x||typeof x!=='object'||Array.isArray(x))throw Error();
    if(x.due!=null&&(!valid(x.due)||x.due>8640000000000000||!valid(x.last)||!valid(x.gap)||!valid(x.miss)||!valid(x.rating)||!labels[x.rating]))throw Error()
   }
   if(r!=null&&(!Array.isArray(r.ids)||!r.ids.length||r.ids.length>20||new Set(r.ids).size!==r.ids.length||
    !r.ids.every(k=>typeof k==='string'&&k.length)||typeof r.shown!=='boolean'||typeof r.title!=='string'||
    !Array.isArray(r.marks)||r.marks.length>=r.ids.length||r.marks.length>v.total||
    !r.marks.every((n,i)=>valid(n)&&labels[n]&&v.cards[r.ids[i]]?.due&&v.cards[r.ids[i]].rating===n)))throw Error();
   book=v
  }catch{warning='The flashcard save could not be read. It is protected. New reviews are temporary.';blocked=true}
 }
 function save(){
  if(blocked)return;
  if(read(storage)!==raw){
   warning='Flashcards changed in another tab. Reopen Flashcards for the latest copy. These changes are temporary.';blocked=true;return
  }
  // Hints and reveals only change the round. Keep one atomic save without
  // encoding a long rating history again for each of these actions.
  savedCards??=JSON.stringify(book.cards);
  const json=`{"version":1,"cards":${savedCards},"round":${JSON.stringify(book.round)},"total":${book.total}}`;
  if(storeValue(storage,json)){raw=json;warning=''}
  else warning='Saving is unavailable. Your flashcard progress will be lost on reload.'
 }
 // Each map lesson is available even in areas with no unlocked guest prompts.
 // Use the same field notes as the Atlas so the lessons stay in sync.
 function fieldCards(){
  const result=[];
  // The area is visible before the flip. Test a location within it.
  const locations={
   "Bordeaux":["Which two Right Bank appellations near Libourne are especially known for Merlot?","Pomerol and Saint-Émilion","Look for clay and gravel in Pomerol, then limestone slopes farther east in Saint-Émilion."],
   "Burgundy":["Which of the white Burgundy regions on our map sits on the Serein, well north of the Côte d’Or?","Chablis","The Serein runs through Chablis. Farther south, the Côte de Beaune is home to Meursault."],
   "Beaujolais":["Which Beaujolais cru takes its name from a windmill?","Moulin-à-Vent","The landmark windmill stands east of Fleurie. The cru is known for structured Gamay."],
   "Champagne":["Where would you go just south of Épernay for chalk slopes planted mainly to Chardonnay?","Côte des Blancs","The Côte des Blancs is known for Chardonnay. Head west along the Marne and Meunier becomes more prominent."],
   "Loire Valley":["Which two Loire appellations face each other across the river and are known for dry Sauvignon Blanc?","Sancerre and Pouilly-Fumé","Sancerre sits on the west bank. Pouilly-Fumé faces it from the east."],
   "Alsace":["On our Alsace map, which village sits just southwest of Colmar?","Eguisheim","Ribeauvillé and Barr are both north of Colmar. The vineyards above Eguisheim rise to the west."],
   "Rhône":["Where would you start for a Syrah-led red, and where for a Grenache-led blend in the Rhône?","Northern Rhône for Syrah, southern Rhône for Grenache","Côte-Rôtie is a northern example. Many Châteauneuf-du-Pape reds in the south lead with Grenache."],
   "Northern Rhône":["Which northern Rhône appellation just south of Côte-Rôtie is known for fragrant white wines made from Viognier?","Condrieu","Viognier makes the white wine of Condrieu. Next door in Côte-Rôtie it may join Syrah in a red wine."],
   "Southern Rhône":["Which southern Rhône appellation west of the river makes only rosé?","Tavel","Nearby Lirac also makes red and white wine. Tavel specializes in rosé."],
   "Provence":["Where on the Provençal coast would you look for a structured red led by Mourvèdre?","Bandol","This coastal area east of Marseille gives late-ripening Mourvèdre the warmth it needs."],
   "Italy":["Which two Italian islands would you visit to taste Etna reds and then Cannonau from the hills above the Tyrrhenian Sea?","Sicily, then Sardinia","Mount Etna rises on Sicily’s east side. Sardinia lies farther west, south of Corsica."],
   "Piedmont":["Which two Nebbiolo appellations lie southwest and northeast of Alba, in that order?","Barolo, then Barbaresco","Barolo is southwest of Alba in the Langhe. Barbaresco is northeast near the Tanaro."],
   "Northeast Italy":["Which part of northeast Italy would you visit just north of Verona to taste Amarone?","Valpolicella","Corvina is important in both the fresh reds of Valpolicella and Amarone made from dried grapes."],
   "Tuscany":["Where on the Tuscan coast would you look for vineyards known for Cabernet and Merlot?","Bolgheri","Maritime influence moderates the vineyards. Inland, Chianti Classico is better known for Sangiovese."],
   "Campania":["Where in Campania, east of Avellino, would you look for ageworthy reds made from Aglianico?","Taurasi","Nearby Fiano di Avellino and Greco di Tufo are known for whites."],
   "Sicily":["Which port on the west coast of Sicily gives its name to a fortified wine?","Marsala","Look to the Mediterranean on Sicily’s western shore. Etna stands across the island to the east."],
   "Sardinia":["Which corner of Sardinia is known for Vermentino grown on granite?","Gallura, in the northeast","Sulcis lies at the opposite end of the island, where Carignano grows near the coast."],
   "Spain and Portugal":["The river flowing west through Ribera del Duero changes its name at the Portuguese border. What do Port growers call it?","The Douro","The same river flows west from Spain into Portugal, past the terraced vineyards of the Douro toward Porto."],
   "Spain":["Which part of Andalucía would you visit to see Palomino growing on white albariza soil for Sherry?","Jerez","Look near the Atlantic in southern Spain. The pale soil helps store water for the dry summer."],
   "Galicia":["Where in Galicia would you go for coastal Albariño and then for Mencía on steep inland terraces?","Rías Baixas, then Ribeira Sacra","Rías Baixas faces the Atlantic. The Sil and Miño rivers run past inland terraces in Ribeira Sacra."],
   "Rioja":["Which Rioja zone surrounds Haro, and which lies farther east around Alfaro?","Rioja Alta, then Rioja Oriental","Atlantic influence is stronger near Haro. The warmer east also suits Garnacha."],
   "Portugal":["Which Portuguese valley produces both Port and dry reds on steep terraces east of Porto?","Douro","Follow the river inland from Porto to the vineyards on schist slopes."],
   "Germany":["Where does the Rhine turn west and give many Riesling vineyards a sunny southern exposure?","Rheingau","Where the river runs west, vineyards on its north side can slope south toward the water."],
   "Austria":["Which Austrian district is famous for the stone terraces along the Danube west of Krems?","Wachau","Riesling and Grüner Veltliner grow on those slopes. The Kamptal follows the Kamp farther north."],
   "Hungary":["Where in northeastern Hungary do autumn mists encourage noble rot on Furmint?","Tokaj","The Tisza and Bodrog meet near the town of Tokaj. Mist can help concentrate the grapes for sweet Aszú."],
   "United States":["Which three US wine states would you pass through going north along the Pacific from Mexico to Canada?","California, Oregon and Washington","All three border the Pacific. Most Washington vineyards lie inland, east of the Cascades."],
   "California":["Which California wine area straddles Napa and Sonoma just north of San Pablo Bay?","Carneros","Cool air from the bay helps Chardonnay and Pinot Noir ripen slowly."],
   "Napa Valley":["Which Napa Valley district sits between Yountville and Rutherford?","Oakville","Oakville is known for Cabernet Sauvignon. Calistoga lies much farther north."],
   "Sonoma County":["Which valley northwest of Healdsburg is especially associated with Zinfandel?","Dry Creek Valley","Compare the foggier Russian River Valley, where Pinot Noir thrives."],
   "Carneros":["Which county are you in on the western side of Carneros, and which is to the east?","Sonoma to the west, Napa to the east","The same appellation spans both counties just north of San Pablo Bay."],
   "Central Coast":["Where along California’s Central Coast does air from Monterey Bay cool vineyards overlooking the Salinas Valley?","Santa Lucia Highlands","Fog and wind travel inland from the bay. Sta. Rita Hills lies farther south in Santa Barbara County."],
   "Oregon":["Which Oregon valley runs south from Portland between the Coast Range and the Cascades?","Willamette Valley","The valley is a classic home for Pinot Noir. Rogue Valley lies much farther south."],
   "Washington":["Which valley on our Washington map crosses into Oregon and is known for Syrah?","Walla Walla Valley","The state line cuts across this growing area. Yakima Valley lies farther northwest in Washington."],
   "New York":["Where in New York would you look for Riesling beside deep glacial lakes, and where for Merlot on Long Island?","Finger Lakes, then North Fork","Deep lakes help protect vines from winter cold upstate. Long Island’s coastal waters moderate the North Fork."],
   "Canada":["Which Canadian regions on our map would you visit in Ontario and then British Columbia?","Niagara Peninsula, then Okanagan Valley","Niagara sits beside Lake Ontario. Okanagan Valley lies inland in western Canada."],
   "Mexico":["Which Mexican wine valley is just inland from Ensenada in Baja California?","Valle de Guadalupe","Pacific air moderates the vineyards. Valle de Parras is farther inland in Coahuila."],
   "Argentina":["Which Argentine province is home to the high vineyards around Cafayate?","Salta","Cafayate in the Calchaquí Valleys is especially known for aromatic Torrontés."],
   "Chile":["Which Chilean valley lies between Santiago and Valparaíso and gets cooling air from the Pacific?","Casablanca","Coastal air favors crisp whites. Maipo Valley, south of Santiago, is especially known for Cabernet."],
   "South Africa":["Which area on our South Africa map is known for old Chenin Blanc bush vines north of Cape Town?","Swartland","The dry hills of Swartland lie north of the city. Stellenbosch is east of Cape Town."],
   "Australia":["Which Australian wine region in the far southwest is known for both Cabernet and Chardonnay?","Margaret River","The ocean moderates vineyards in southwestern Western Australia. The Barossa and Yarra are much farther east."],
   "New Zealand":["Which two North Island wine areas on our map are known for gravel-grown Syrah and windswept Pinot Noir, in that order?","Hawke’s Bay, then Martinborough","Hawke’s Bay is on the east coast. Martinborough lies near the southern end of the North Island."],
   "South Island":["Where in the mountainous interior of New Zealand’s South Island is Pinot Noir grown through dry summers and cold winters?","Central Otago","Central Otago lies well south of Marlborough. Its vineyards are sheltered in the mountainous interior."],
   "Marlborough":["Which two Marlborough river valleys on our map open toward the coast near Blenheim?","Wairau and Awatere","The Awatere lies south of the Wairau. Both face the eastern coast of New Zealand’s South Island."]
  };
  function add(area,type,q,a,why){
   result.push({id:'field:'+area+':'+type,area,subject:'Regional wines',tier:1,q,a,why,field:true,miss:0})
  }
  add('Bordeaux','pauillac','In Pauillac, which grape usually leads the red blend, and what soil is typical?','Cabernet Sauvignon and gravel','Pauillac sits on the Left Bank. Its gravel terraces help drain rainwater.');
  add('Bordeaux','banks','I’m tasting Pauillac first, then Pomerol. Which grape usually leads each red blend?','Cabernet Sauvignon, then Merlot','Think Left Bank for Pauillac and Right Bank for Pomerol.');
  for(const r of atlasGuide.regions){
   const n=r.name,area=({'Rhône':'the Rhône Valley','Loire Valley':'the Loire Valley','United States':'the United States','Southern Rhône':'the southern Rhône','Northern Rhône':'the northern Rhône','South Island':'New Zealand’s South Island','Central Coast':'California’s Central Coast'})[n]||n;
   add(n,'grape',(r.grapes.includes(',')?'Name two grapes associated with ':'Which grape is most closely associated with ')+area+(r.grapes.includes(',')?'.':'?'),r.grapes,r.style+'.');
   add(n,'climate','How would you describe the growing climate in '+area+'?',r.climate,r.clue);
   add(n,'soil','Name a typical soil or rock found in the vineyards of '+area+'.',r.soil,r.clue);
   add(n,'style','Describe a characteristic wine style from '+area+'.',r.style,'Key grapes include '+r.grapes+'.');
   add(n,'places',...locations[n])
  }
  return result
 }
 function build(){
  source=academy.cardSource();
  // Only the Atlas notes are static. Recheck rank, misses and unanswered
  // questions every time the player comes back from another part of the game.
  fields??=fieldCards().map(c=>[c.id,c]);
  catalog=new Map(fields);
  for(const {id,row,area,subject,miss,expired,source:origin} of source.list){
   catalog.set(id,{id,area,subject,miss,expired,source:origin,tier:row.tier,certified:row.certified,drink:!!row.drink,
    q:row.q,a:row.a,why:row.why,options:row.options,
    menu:!!row.dish||!!row.shared||row.name==='Choosing a bottle'||/\b(of these|of your|on (?:your|this) list|of the following)\b/i.test(row.q)})
  }
  weak=[...source.stats.area,...source.stats.topic].filter(t=>t.total>=3&&t.right<t.total)
   .sort((a,b)=>a.right/a.total-b.right/b.total||b.total-a.total);
  snapshot=null
 }
 // Fresh cards start at one minute, ten minutes, one day or four days.
 // Repeated recall lengthens the intervals. A lapse starts the card over.
 function intervals(c){
  const prev=before(c),n=Math.floor((prev?.gap||0)/day);
  const hard=n>=2?Math.ceil(n*1.2)*day:600000;
  const good=Math.max(1,n*2)*day,easy=Math.max(4,n*3)*day;
  return [60000,hard,good,easy].map(x=>Math.min(x,365*day))
 }
 const duration=t=>t<day?Math.round(t/60000)+' min':t===day?'1 day':Math.round(t/day)+' days';
 const dueText=(when,now)=>when<=now?'now':when-now<3600000?'in '+Math.ceil((when-now)/60000)+' min':
  (dates??=new Intl.DateTimeFormat('en-US',{month:'short',day:'numeric',hour:'numeric',minute:'2-digit'})).format(when);
 function nextLabel(when,now){
  const left=when-now;
  if(left<=0)return Infinity;
  return left>=3600000?when-3600000+1:when-(Math.ceil(left/60000)-1)*60000
 }
 function stats(now){
  if(snapshot&&now>=snapshot.from&&now<snapshot.until)return snapshot;
  const local=new Date(now),start=local.setHours(0,0,0,0),midnight=local.setHours(24,0,0,0);
  const t={from:now,until:midnight,next:Infinity,midnight,today:0,due:0,seen:0,star:0,misses:0,
   overdue:[],lapses:[],unseen:[],later:[]};
  for(const v of Object.values(book.cards))if(v.last>=start&&v.last<midnight)t.today++;
  for(const c of catalog.values()){
   const v=before(c);
   if(v?.star)t.star++;
   if(c.miss)t.misses++;
   if(v?.due)t.seen++;
   if(c.miss>(v?.miss||0)){t.lapses.push(c);if(v?.due)t.due++}
   else if(!v?.due)t.unseen.push(c);
   else if(v.due<=now){t.overdue.push(c);t.due++}
   else{t.later.push(c);t.next=Math.min(t.next,v.due)}
  }
  t.overdue.sort((a,b)=>before(a).due-before(b).due);
  t.lapses.sort((a,b)=>b.miss-a.miss);
  t.until=Math.min(t.next,midnight);
  return snapshot=t
 }
 function choose(t){
  const {mode,topic,region,tier,size}=plan;
  const match=c=>(tier<0||c.tier===tier)&&
   (mode==='region'?c.area===region:mode==='topic'?c.subject===topic:mode==='star'?before(c)?.star:
    mode==='miss'?c.miss:mode==='due'?before(c)?.due:true);
  const due=t.overdue.filter(match),misses=t.lapses.filter(match);
  const daily=mode==='daily';
  let early=false,focus;
  const fits=c=>focus&&c[focus.group==='topic'?'subject':'area']===focus.key;
  const cards=[],seen=new Set();
  function take(list,limit=size){
   for(const c of list){
    if(cards.length>=limit)return;
    if(seen.has(c.q))continue;
    cards.push(c);seen.add(c.q)
   }
  }
  // Reserve space for overdue reviews even after a difficult service.
  take(misses,Math.ceil(size/2));take(due);take(misses);
  // Reuse one shuffle across changes to size, level and deck.
  const fresh=mode==='due'||cards.length>=size?[]:(t.shuffled??=mix(t.unseen)).filter(match);
  if(!daily&&mode!=='due'&&!cards.length&&!fresh.length){
   take(t.later.filter(match).sort((a,b)=>before(a).due-before(b).due));
   early=cards.length>0
  }
  if(mode==='region'){
   const target=fresh.filter(c=>c.field);
   take(target.filter(c=>c.id.endsWith(':pauillac')));
   take(target,Math.min(size,cards.length+1))
  }
  if(daily){
   focus=weak.find(w=>{
    const fitsArea=c=>c[w.group==='topic'?'subject':'area']===w.key;
    return cards.some(fitsArea)||fresh.some(fitsArea)
   });
   if(focus)take(fresh.filter(fits).sort((a,b)=>a.tier-b.tier),Math.min(size,cards.length+Math.ceil(size/3)));
   const level=Math.max(source.level,book.total<10?0:book.total<30?1:2);
   const wine=fresh.filter(c=>!c.drink&&c.tier<=level);
   const first=['Wine basics','Grapes & geography','Tasting','Wine service','Vineyard & cellar','Food pairing','Sparkling & sweet wines','Regional wines'];
   for(const subject of first){
    if(cards.length>=size)break;
    const c=wine.find(c=>c.subject===subject&&!seen.has(c.q));
    if(c)take([c])
   }
   take(wine)
  }
  take(fresh);
  const title=mode==='region'?region:mode==='topic'?topic:modes[mode];
  return {ids:cards.map(c=>c.id),title,early,focus:focus&&cards.some(fits)?focus.key:'',
   missed:cards.filter(c=>c.miss).length,due:cards.filter(c=>before(c)?.due&&!early).length}
 }
 function open(page=0){
  launch(page?'miss':'daily',null,academy.returnPage(),page?'Misses':'Academy')
 }
 function region(id){
  const a=atlasGuide.entries[id],r=a&&atlasGuide.area(a);
  if(!r)return;
  const restore=atlas.returnMap();atlasMap.release();launch('region',r.name,restore,'Map')
 }
 let backLabel;
 function launch(mode,name,exit,label){
  backLabel=label;
  load();build();back=exit;summary=previous=lastTap=null;
  plan={mode,topic:'Wine basics',region:name||'Bordeaux',tier:-1,size:10};
  const p=book.round?.plan;
  if(mode==='daily'&&p&&typeof p.mode==='string'&&Object.hasOwn(modes,p.mode)&&source.topics.includes(p.topic)&&studyAreas.includes(p.region)&&
   [-1,0,1,2].includes(p.tier)&&[5,10,20].includes(p.size))plan={...p};
  desk()
 }
 function release(){
  stopTimer();source=catalog=weak=snapshot=savedCards=painting=previous=summary=deck=lastTap=null
 }
 function leave(){release();back()}
 const on=page=>box.open&&screen==='folio'&&box.dataset.page===page;
 function stopTimer(){if(timer&&typeof clearTimeout==='function')clearTimeout(timer);timer=null}
 function refresh(next,update){
  stopTimer();
  if(!Number.isFinite(next)||typeof setTimeout!=='function')return;
  timer=setTimeout(update,Math.max(100,next-Date.now()+50))
 }
 // A fast second tap can otherwise rate a newly revealed answer or flip
 // the next card. Allow keyboard activation and taps on separate targets.
 function guardTap(e){
  if(!e.detail||!e.target.closest('button'))return;
  const x=e.clientX,y=e.clientY,now=performance.now();
  if(lastTap&&now-lastTap.now<300&&Math.hypot(x-lastTap.x,y-lastTap.y)<26){
   e.preventDefault();e.stopImmediatePropagation();return
  }
  lastTap={x,y,now}
 }
 function page(...args){
  folio(...args);
  box.querySelector('.folioDock').addEventListener?.('click',guardTap,true);
  box.querySelector('.folioScroll').addEventListener?.('click',guardTap,true)
 }
 function paint(){
  const place=plan.mode==='region'?atlasGuide.places.get(plan.region):null;
  const canvas=$('cardArt');
  if(!canvas?.getContext)return;
  if(!painting||painting.place!==place){
   const image=document.createElement('canvas');
   image.width=canvas.width;image.height=canvas.height;
   cardArt.draw(image,place);painting={place,image}
  }
  canvas.getContext('2d').drawImage(painting.image,0,0)
 }
 function select(label,key,fields){
  return '<label>'+label+'<select id="card-'+key+'" onchange="flashcards.change(this)" data-field="'+key+'">'+fields.map(([value,text])=>
   '<option value="'+esc(String(value))+'" '+(plan[key]===value?'selected':'')+'>'+esc(text)+'</option>').join('')+'</select></label>'
 }
 function form(t){
  const titles={...modes,due:'Due now · '+t.due,miss:'Missed · '+t.misses,star:'Starred · '+t.star};
  const field=plan.mode==='region'?select('Region','region',studyAreas.map(n=>[n,n])):
    plan.mode==='topic'?select('Subject','topic',source.topics.map(n=>[n,n])):'';
  return '<div class="lessonFields deckFields">'+select('Deck','mode',Object.entries(titles))+field+
   select('Difficulty','tier',[[-1,'All levels'],...bands.map((n,i)=>[i,n])])+
   select('Set size','size',[5,10,20].map(n=>[n,'Up to '+n]))+'</div>'
 }
 function change(el){
  if(!on('decks')||book.round)return;
  const key=el.dataset.field;
  plan[key]=['size','tier'].includes(key)?+el.value:el.value;
  if(key==='mode')plan.tier=-1;
  desk(true,key)
 }
 function preset(mode){if(!book.round&&on('decks')){plan.mode=mode;plan.tier=-1;desk(true)}}
 function details(now,t){
  if(!deck.ids.length){
   if(plan.tier!==-1)return 'No matching cards at this level. Try All levels.';
   if(plan.mode==='star')return 'Tap the star on any card to save it here.';
   if(plan.mode==='miss')return 'No misses ready. Missed guest and quiz questions appear here automatically.';
   return (t.next<Infinity?'Your next review is '+dueText(t.next,now)+'. ':'')+'Try a different deck or come back later.'
  }
  if(deck.early)return 'These cards are scheduled for later. Studying early will update their review dates.';
  if(plan.mode==='miss')return 'Ratings change review dates. Correct Academy quiz answers clear misses.';
  if(plan.mode==='star')return 'Your saved cards, starting with those due for review.';
  if(plan.mode==='due')return 'Review scheduled cards and recent setbacks first.';
  const hint=deck.missed?deck.missed+' missed '+(deck.missed===1?'question':'questions')+' included. ':'';
  if(deck.focus)return hint+'Extra practice in '+deck.focus+'.';
  if(plan.mode==='region')return hint+'Recall local grapes, climate and wine styles.';
  if(deck.due)return hint+'Due reviews come before new cards.';
  return hint+'Try to answer from memory. Then reveal and rate your recall.'
 }
 function banner(t){
  return '<div class="cardHills"><canvas id="cardArt" width="252" height="78" aria-hidden="true"></canvas>'+
    '<div><span class="kicker">Today</span><h3>'+t.today+' <small>/ '+goal+' cards</small></h3><div class="repTrack"><i style="width:'+Math.min(100,t.today*100/goal)+'%"></i></div>'+
    '<span>'+(t.today>=goal?'Daily goal reached':(goal-t.today)+' to go')+'</span></div></div>'
 }
 function desk(update=false,key){
  const now=Date.now(),t=stats(now),r=book.round;
  stopTimer();summary=null;
  let actions='',body=banner(t)+notice();
  if(r){
   const can=r.ids.slice(r.marks.length).every(id=>catalog.has(id));
   body+='<div class="deckInfo"><span class="kicker">Paused set</span><h3>'+esc(r.title)+'</h3><p>'+r.marks.length+' of '+r.ids.length+' rated. '+
    (can?'Continue where you left off or finish this set to choose a new deck.':'A card is unavailable. Finish the pending quiz or table, or return to Le Ciel for Certified questions.')+'</p></div>';
   actions=button('Finish set','end()')+button('Resume cards','study()','primary',!can)
  }else{
   deck=choose(t);
   body+='<div class="deckInfo"><h3>'+esc(deck.title)+'</h3><p id="deckMessage">'+esc(details(now,t))+'</p></div><div class="deckPlan">'+form(t)+'</div>';
   actions=deck.ids.length?button((deck.early?'Study early':'Study')+' · '+plural(deck.ids.length),'start()','primary'):
    plan.tier!==-1?button('All levels',"preset('"+plan.mode+"')",'primary'):
    plan.mode==='daily'?'':button('Back to daily review',"preset('daily')",'primary')
  }
  body+='<div class="deckFine">'+t.seen+' scheduled · '+book.total+' ratings</div>';
  const top=update?box.querySelector('.folioScroll').scrollTop:0;
  page('Flashcards',body,actions,leave,backLabel,'decks');
  paint();
  updateDeskTime(t,now);
  if(top)box.querySelector('.folioScroll').scrollTop=top;
  if(key)$('card-'+key).focus({preventScroll:true})
 }
 function updateDeskTime(t,now){
  const countdown=!book.round&&!deck.ids.length&&plan.tier===-1&&['due','daily'].includes(plan.mode);
  const deadline=book.round?t.midnight:t.until;
  refresh(countdown?Math.min(deadline,nextLabel(t.next,now)):deadline,()=>{
   if(!on('decks'))return;
   const at=Date.now();
   if(at>=deadline||at<t.from)return desk(true);
   if(countdown)$('deckMessage').textContent=details(at,t);
   updateDeskTime(t,at)
  })
 }
 function begin(ids,title){
  if(book.round||!ids.length||!ids.every(k=>catalog.has(k)))return;
  stopTimer();summary=previous=null;
  if(snapshot)snapshot.shuffled=null;
  book.round={ids,title,marks:[],shown:false,plan:{...plan}};
  save();study()
 }
 function start(){
  if(on('decks')&&!book.round&&deck?.ids.length)begin(deck.ids,deck.title)
 }
 function end(){
  if(!book.round||!on('decks'))return;
  const r=book.round;
  stopTimer();
  page('Finish this set?',notice()+'<div class="deckInfo"><h3>'+esc(r.title)+'</h3><p>'+(r.marks.length&&!warning?'Your ratings and review dates are saved. ':'')+'Unrated cards keep their review dates.</p></div>',
   button('Cancel','studyOrPause()')+button('Finish set','finish()','primary'),()=>desk(),'','cardEnd')
 }
 function studyOrPause(){if(on('cardEnd'))desk()}
 const current=()=>book?.round&&catalog?.get(book.round.ids[book.round.marks.length]);
 const starText=starred=>(starred?'★':'☆')+' Star';
 function starIcon(c){
  const starred=!!before(c)?.star;
  return '<button id="saveCard" aria-label="Star this card" aria-pressed="'+starred+'" onclick="flashcards.star()">'+starText(starred)+'</button>'
 }
 function star(){
  const c=current();if(!c||!on('recall'))return;
  const v=book.cards[c.id]??={};
  v.star=!v.star;historyChanged();save();
  $('saveCard').textContent=starText(v.star);$('saveCard').setAttribute('aria-pressed',String(v.star));
  showWarning()
 }
 function showWarning(){
  const n=$('cardAlert');if(n){n.hidden=!warning;n.textContent=warning}
 }
 function actions(c,shown){
  if(!shown)return button('Reveal answer','reveal()','primary revealCard');
  return '<div class="recallRatings" role="group" aria-label="Rate your recall">'+intervals(c).map((gap,i)=>
   button('<b>'+labels[i]+'</b><span>'+duration(gap)+'</span>','rateCard('+i+')',tones[i])).join('')+'</div>'
 }
 function explanation(c){
  return '<span class="kicker">'+(c.menu?'House answer':c.field?'Field notes':'Answer')+'</span><h3>'+esc(c.a)+'</h3><p>'+esc(c.why)+'</p>'+
   '<div class="cardCue">How well did you remember?</div>'
 }
 function tools(c,r){
  const choices=c.options?.length&&!r.shown?
   '<button id="cardClue" aria-controls="cardAnswer" aria-expanded="'+!!r.hint+'" onclick="flashcards.hint()">'+
    (r.hint?'Hide':c.menu?'Choices':'Hint')+'</button>':'';
  return '<div class="recallTools" id="recallTools"><button onclick="exitFolio()">Pause</button>'+
   '<button aria-label="Undo last rating" onclick="flashcards.undo()" '+(previous?'':'disabled')+'>Undo</button>'+
   choices+starIcon(c)+'</div>'
 }
 function validOrder(c,r){
  const n=c.options?.length;
  return n&&Array.isArray(r.order)&&r.order.length===n&&new Set(r.order).size===n&&
   r.order.every(i=>Number.isInteger(i)&&i>=0&&i<n)
 }
 function face(c,r){
  if(r.shown)return explanation(c);
  if(r.hint&&validOrder(c,r))return '<span class="kicker">Possible answers</span><ol class="cardChoices">'+
   r.order.map(i=>'<li>'+esc(c.options[i])+'</li>').join('')+'</ol>';
  return '<button class="faceDown" onclick="flashcards.reveal()">'+cardArt.seal+'<span>Recall your answer</span><small>Tap to reveal</small></button>'
 }
 function hint(){
  const r=book.round,c=current();
  if(!on('recall')||!c?.options?.length||r.shown)return;
  if(!validOrder(c,r))r.order=mix(c.options.map((_,i)=>i));
  r.hint=!r.hint;save();
  const el=$('cardClue');
  el.textContent=r.hint?'Hide':c.menu?'Choices':'Hint';el.setAttribute('aria-expanded',String(r.hint));
  $('cardAnswer').innerHTML=face(c,r);showWarning();
  if(r.hint)showFirstLine()
 }
 // Only adjust the reading position when a long question or scrolled hint
 // would hide the answer. Move the inner pane instantly, never the buttons.
 function showFirstLine(){
  const scroll=box.querySelector('.folioScroll'),answer=$('cardAnswer');
  if(!(scroll.scrollHeight>scroll.clientHeight))return;
  const first=answer.querySelector('h3,li');
  if(!first)return;
  const pane=scroll.getBoundingClientRect(),top=answer.getBoundingClientRect().top-pane.top;
  const below=first.getBoundingClientRect().bottom-pane.bottom;
  if(top<0||below>0)scroll.scrollTop+=Math.min(top-6,below>0?below+10:0)
 }
 function study(){
  if(!on('decks')&&!on('recall')&&!on('cardResult'))return;
  stopTimer();
  const r=book.round;
  if(!r||!r.ids.slice(r.marks.length).every(id=>catalog.has(id)))return desk();
  const c=current(),i=r.marks.length,v=before(c);
  if(r.hint&&(!validOrder(c,r)||r.hint!==true))r.hint=false;
  const tag=c.miss?(c.expired?'Timed out':'Missed')+' · '+c.source:v?.due?'Review':c.field?'Wine Atlas':'New';
  const front='<div class="recallMeta"><b>'+esc(r.title)+'</b><span>'+(i+1)+' of '+r.ids.length+'</span></div>'+
   '<div class="repTrack"><i style="width:'+100*(i+1)/r.ids.length+'%"></i></div>'+
   '<div id="cardAlert" class="warning" role="alert" '+(warning?'':'hidden')+'>'+esc(warning)+'</div>'+
   '<article class="recallPaper"><div class="recallLabel"><span class="kicker">'+esc(tag)+' · '+bands[c.tier]+(c.certified?' · Certified':'')+'</span></div>'+
   '<div class="cardQuestion">'+esc(c.q)+'</div><div class="goldRule"><i></i></div>'+
   '<div class="cardAnswer" id="cardAnswer" role="status" aria-live="polite">'+face(c,r)+'</div></article>';
  page('Flashcards','<div class="recallBody">'+front+'</div>',actions(c,r.shown),()=>desk(),'','recall',tools(c,r));
  if(r.shown)QuestionFeedback.mount($('cardAnswer'),c,'Flashcards');
  if(r.shown||r.hint)showFirstLine()
 }
 function reveal(){
  const c=current(),r=book.round;
  if(!on('recall')||!c||r.shown)return;
  r.shown=true;r.hint=false;save();
  // Keep the question, meter, and action bar mounted during reveal.
  $('cardAnswer').innerHTML=explanation(c);
  QuestionFeedback.mount($('cardAnswer'),c,'Flashcards');
  $('cardClue')?.remove();
  box.querySelector('.folioActions').innerHTML=actions(c,true);
  showWarning();showFirstLine()
 }
 function rateCard(i){
  const r=book.round,c=current();
  if(!on('recall')||!c||!r.shown||!Number.isInteger(i)||i<0||i>3)return;
  const now=Date.now(),gap=intervals(c)[i];
  previous={round:r,id:c.id,record:before(c)&&{...before(c)},order:r.order};
  const v=book.cards[c.id]??={};
  Object.assign(v,{gap,rating:i,last:now,due:now+gap,miss:c.miss||0});
  book.total++;r.marks.push(i);r.shown=false;delete r.order;historyChanged();
  if(r.marks.length===r.ids.length)return finish();
  save();study()
 }
 // Keep just the last rating in memory. A correction restores the exact
 // schedule (or no schedule) and never rolls back stars on the next card.
 function undo(){
  const r=on('recall')?book.round:on('cardResult')?summary:null;
  if(!r||previous?.round!==r||r.ids[r.marks.length-1]!==previous.id)return;
  const {id,record,order}=previous;
  if(record)book.cards[id]=record;else delete book.cards[id];
  r.marks.pop();r.shown=true;r.hint=false;r.order=order;
  book.total--;book.round=r;summary=previous=null;historyChanged();
  save();study()
 }
 function finish(){
  const r=book.round;
  if(!r||(!on('cardEnd')&&r.marks.length!==r.ids.length))return;
  book.round=null;save();
  if(!r.marks.length)return desk();
  summary=r;
  const now=Date.now(),t=stats(now);
  const reviewed=r.ids.slice(0,r.marks.length).filter(k=>catalog.has(k));
  reviewed.sort((a,b)=>book.cards[a].rating-book.cards[b].rating);
  const again=reviewed.filter(k=>book.cards[k].rating<2);
  const rows=reviewed.map((k,i)=>{
   const c=catalog.get(k),v=before(c);
   return '<details><summary><span class="kicker">'+labels[v.rating]+' · '+duration(v.gap)+'</span><span>'+esc(c.q)+'</span><span class="nextDue" id="reviewDue'+i+'">Next review '+dueText(v.due,now)+'</span></summary><b>'+esc(c.a)+'</b><p>'+esc(c.why)+'</p></details>'
  }).join('');
  const tally=labels.map((n,i)=>'<div class="'+tones[i]+'"><strong>'+r.marks.filter(m=>m===i).length+'</strong><span>'+n+'</span></div>').join('');
  const note=again.length?'Retry the cards you rated Again or Hard, or wait until they’re due.':'Your ratings set the next review for each card.';
  const body=notice()+banner(t)+'<div class="deckInfo"><span class="kicker">'+esc(r.title)+'</span><h3>'+plural(r.marks.length)+' reviewed</h3>'+
   '<div class="recallTally">'+tally+'</div><p>'+note+'</p></div><div class="sheet studyList cardRecap"><h3>Review dates</h3>'+rows+'</div>';
  page('Set complete',body,(again.length?button('Retry '+again.length,'retry()'):'')+button('Choose deck','again()','primary'),leave,backLabel,'cardResult',
   previous?button('Undo last rating','undo()','undoLast'):'');
  paint();updateDates(reviewed,r,now)
 }
 function updateDates(ids,r,now){
  // Change only the clock labels. Keep the player's open answers and position.
  const t=stats(now);
  let next=t.midnight;
  ids.forEach((k,i)=>{
   const due=book.cards[k].due;
   const el=$('reviewDue'+i),text='Next review '+dueText(due,now);
   if(el&&el.textContent!==text)el.textContent=text;
   next=Math.min(next,nextLabel(due,now))
  });
  refresh(next,()=>{
   if(!on('cardResult')||summary!==r)return;
   const at=Date.now();
   if(at>=t.midnight){box.querySelector('.cardHills').outerHTML=banner(stats(at));paint()}
   updateDates(ids,r,at)
  })
 }
 function again(){if(on('cardResult'))desk()}
 function retry(){
  if(!summary||!on('cardResult'))return;
  const ids=summary.ids.slice(0,summary.marks.length).filter((k,i)=>summary.marks[i]<2&&catalog.has(k));
  begin(ids,'Quick retry')
 }
 function keypress(e){
  if(!on('recall')||e.repeat||e.altKey||e.ctrlKey||e.metaKey)return;
  const key=e.key.toLowerCase();
  if(key===' '&&!book.round?.shown&&!/^(BUTTON|SUMMARY|SELECT)$/.test(e.target?.tagName)){e.preventDefault();reveal();return true}
  if(/^[1-4]$/.test(key)&&book.round?.shown){e.preventDefault();rateCard(+key-1);return true}
 }
 return {get temporary(){return !!warning},mapLink,open,region,release,change,preset,start,study,hint,reveal,rateCard,undo,star,end,studyOrPause,finish,retry,again,keypress}
})();
;
/* tasting-wines.js */
// House pours for the glass. Each describes one imagined bottle from wine.js.
// See wine.js and the CMS-A list referenced in QUESTION-REVIEW.md.
// The structure display uses our own five-step scale for these fictional pours.
// The four digits give acidity, body, alcohol and tannin, in that order.
// Tasting cues suggest possibilities. They cannot establish a cellar technique.
const tastingWines=(()=>{
 const colours=[
  ['Pale lemon-green','There’s a green glint at the edge. The center is clear enough to see the view through it.'],
  ['Pale straw','Almost clear at the rim, with a faint yellow tint where the glass is deepest.'],
  ['Lemon yellow','The center is a clean, bright yellow. It fades to pale straw at the edge.'],
  ['Golden yellow','A rich gold catches the light at the center. The rim is a softer yellow.'],
  ['Pale ruby','The color thins quickly at the rim. Even in the center, light comes through easily.'],
  ['Ruby red','The center is a clear cherry red. A narrow band of pink shows where the wine meets the glass.'],
  ['Deep ruby','The center is dark and dense. Tilt the glass and look for a narrow violet edge.'],
  ['Deep purple','Very little light gets through the center. Look for violet at the rim.'],
  ['Garnet','Look where the wine thins out. A brick-red edge surrounds a translucent red center.']
 ];
 // Short notes keep each observation in the same space as the glass changes.
 const pours=[
 [0,1,'5340','Lime zest comes first. Give it a swirl and a scent like fresh peach skin comes through.','Dry and juicy. A bite of lime makes your mouth water, and the last impression is almost salty.','There’s no vanilla or wood spice to pick out. The citrus stays clear all the way through.'],
 [1,0,'5330','Green apple and lemon peel, with a faint chalky smell like a wet stone.','Dry, with a sharp squeeze of lemon. The chalky texture stays with you after the fruit fades.','The apple tastes fresh, and there’s no obvious toast or vanilla to suggest new oak.'],
 [2,3,'4440','Yellow apple and toasted hazelnuts. A second pass brings out a little cream.','Dry and broad. Baked apple fills the mouth, then a line of acidity cuts through the richness.','Toasted nuts suggest oak. The creamy texture could also come from time on the lees.'],
 [3,2,'3440','Ripe pear, golden apple and the warm, toasty smell of a bakery.','Dry, with a rounded middle. There’s a little lemon under the pear and a nutty finish.','Light vanilla and a toasted edge to the pear suggest some new oak.'],
 [4,3,'3550','Ripe pineapple, vanilla bean and a rich scent like melted butter.','Dry despite the ripe fruit. Pineapple gives way to a creamy texture and a warm finish.','Vanilla suggests new oak. The buttery note is a separate clue to malolactic conversion.'],
 [5,2,'4440','A mix of apple and ripe lemon, with toasted hazelnut underneath.','Dry. The texture starts out silky, then the lemon comes back and brightens the finish.','Look past the lemon. A trace of toast and sweet spice points toward oak.'],
 [6,3,'3440','Yellow peach, baked apple and a little cinnamon.','Dry and generous. The peach softens into baked apple, with a warm spice note that lingers.','The fruit carries a distinct layer of vanilla and baking spice, consistent with new oak.'],
 [7,2,'5330','Quince, fresh honey and the tart smell of a sliced green apple.','A little sweetness up front. The acidity builds so quickly that the finish feels fresh.','A touch of sweetness remains even after the apple fades. That’s a clue to residual sugar.'],
 [8,3,'2540','Lychee and rose petals leap out of the glass. There’s a touch of fresh ginger behind them.','Off-dry, broad and almost oily. Ginger and a little grapefruit bitterness balance the sweetness.','The sweetness is still there on the tongue. The floral perfume alone wouldn’t tell you that.'],
 [9,1,'4330','A quiet nose of pear, lemon peel and almond. It takes a second swirl to find the fruit.','Dry, with a crisp pear flavor and a slight almond-skin bitterness at the end.','The almond note is subtle. Without toast or vanilla, there’s little here to suggest new oak.'],
 [10,0,'4230','Green pear and apple skin with a light, leafy scent, almost like an alpine herb.','Dry and light. A brisk citrus bite gives way to a clean, herbal finish.','The fruit stays bright and simple. No obvious wood or butter notes stand out.'],
 [11,0,'5110','Fresh lime, tart apple and a delicate white blossom scent.','A little sweet on the first sip. Lime-like acidity makes it feel almost weightless.','A sweet taste and very little alcohol warmth fit a wine with some grape sugar left over.'],
 [12,2,'5320','Ripe peach, a curl of lemon zest and a drop of honey.','Off-dry. Juicy peach fills the middle, with a long, mouthwatering citrus finish.','The peach is ripe, but the sweetness lasts even as the fruit fades. Some sugar remains.'],
 [13,1,'5330','Gooseberry and lemon with a fresh green note like crushed herbs.','Dry. A tart green-berry flavor runs into a long, chalky finish.','The herbs smell freshly cut. There’s no clear toast or vanilla here to suggest new oak.'],
 [14,1,'5430','Grapefruit peel and cut herbs, with a faint struck-match note when you swirl.','Dry and brisk. A pithy grapefruit flavor hangs on after the sip.','That smoky note has the edge of a struck match. On its own it isn’t enough to call oak.'],
 [15,0,'5330','Passion fruit jumps out first. Underneath it are lime zest and freshly cut grass.','Dry. Tart lime and a rush of tropical fruit give way to a clean, grassy finish.','Strong fresh fruit carries through the finish with no obvious wood spice.'],
 [16,1,'3340','Jasmine and orange blossom, then the scent of a freshly split grape.','Surprisingly dry after that perfume. A hint of citrus peel leaves a bitter edge.','The floral aroma suggested sweetness, but the dry finish gives little sign of sugar.'],
 [17,2,'3440','Orange peel, white flowers and a little ripe peach.','Dry and round, with a gentle warmth and a finish like bitter orange.','The flowers are vivid, yet there’s no sweetness left on the tongue or obvious oak flavor.'],
 [18,5,'4333','A handful of raspberries, then violet and a sharp green bell pepper note.','Dry and tangy. Red berries give way to a leafy flavor and a light tug on the gums.','The pepper smells green and fresh. It’s quite distinct from the toasted spice of new oak.'],
 [19,5,'4334','Red currants and leafy herbs. A second sniff brings up a pencil-lead scent.','Dry. Tart currant and a firm, grainy grip linger long after the sip.','There’s plenty of grip, but little vanilla or toast. Tannin alone can’t tell you about barrels.'],
 [20,6,'4545','Blackcurrant, cedar and fresh pencil shavings. A little tobacco comes through as the wine opens.','Dry, with dark fruit up front. Your gums feel the grip as the fruit gives way to a savory finish.','Cedar and a little toast sit alongside the fruit. Together they suggest time in new oak.'],
 [21,6,'4444','Cassis, tobacco leaf and the smell of wood just beginning to toast.','Dry and firm. Blackcurrant gives way to a smoky, savory finish.','Toast and a thread of vanilla point to new oak. The tobacco could also reflect bottle age.'],
 [22,6,'4555','Ripe blackcurrant, dark cherry and a generous layer of vanilla.','Dry and full. The dark fruit is plush at first, then the tannins build and warmth lingers.','Vanilla and a toasty edge around the ripe fruit are good clues to new oak.'],
 [23,6,'4444','Blackcurrant and cedar with a lift of mint as you swirl.','Dry and concentrated. The mint returns as the tannins start to dry your gums.','Cedar and sweet wood spice stand out behind the mint. Some new oak is likely.'],
 [24,7,'3554','Very ripe blackberries, cassis and a warm toast aroma.','Dry, with dense black fruit. There’s real warmth behind the ripe, firm tannin.','Charred wood and vanilla show through the fruit, suggesting a toasted new barrel.'],
 [25,5,'4231','Fresh cherry, violets and a playful hint of banana candy.','Dry and juicy. The cherries taste bright, and there’s barely any grip on the finish.','Banana candy, vivid fruit and low tannin together can point to carbonic maceration.'],
 [26,5,'3553','Ripe strawberry, dried herbs and a note of warm spice.','Dry, with a soft rush of berry fruit. Dried herbs and alcohol warmth build at the end.','The spice smells more like dried herbs than vanilla. There’s no strong signal of new oak.'],
 [27,6,'4554','Dark cherries, wild thyme and a twist of black licorice.','Dry and rich, with a chewy grip. Cherry skin and thyme last through a warm finish.','Warm spice and firm tannins are clear, but there’s little distinct toast to suggest new oak.'],
 [28,7,'3554','Black plum and blackberry, with a bright violet scent above the darker fruit.','Dry, with a velvety feel at first. Dark plum and cocoa stay as the tannins kick in.','A little cocoa comes through, but there’s no clear vanilla or toast. Oak is hard to call here.'],
 [29,6,'3443','Ripe plum and cocoa powder over a faint smell of damp earth.','Dry and supple. The plum fills the middle of the mouth and the tannins feel finely textured.','Cocoa and soft toast suggest a barrel influence. The earthier note could reflect some age.'],
 [30,6,'4444','Black cherry and plum with a savory hint of dried herbs.','Dry, with a firm backbone. The fruit turns tart and the herbal note returns on the finish.','A light touch of toasted spice behind the plum suggests oak without dominating the fruit.'],
 [31,6,'3553','Plum, mocha and vanilla, almost like the edge of a chocolate cake.','Dry, even with all that ripe fruit. The texture is soft, and the finish feels warm.','Mocha and vanilla linger together. That combination suggests toasted new oak.'],
 [32,5,'3443','Black cherry, fresh plum and a little baking spice as you swirl.','Dry and rounded. Cherry skin comes through just as the fine tannins start to grip.','The baking spice comes with a distinct vanilla note. New oak is a good possibility.'],
 [33,8,'5555','Dried rose petals and sour cherry over a deeper, tarry scent.','Dry. A burst of sour cherry makes you salivate even as the tannins pull at your gums.','Dried flowers and a brick rim suggest development. There’s no obvious vanilla to date the oak.'],
 [34,8,'5445','Red cherry, rose and a faint note of anise.','Dry, with a bright cherry bite. Firm tannins linger alongside the floral finish.','A garnet rim and dried flowers fit some maturation. The anise alone doesn’t establish new oak.'],
 [35,4,'4332','Tart red cherry and violet over a damp, forest-floor scent.','Dry and silky. Fresh acidity brings the red cherries back on a delicate finish.','The earthy note alongside the fresh fruit may reflect some development in bottle.'],
 [36,5,'4342','Cranberry, red cherry and a light dusting of spice.','Dry and bright. The cranberry gives it a tart edge while the tannins feel very fine.','There’s a hint of toast behind the spice. A little barrel influence is possible.'],
 [37,5,'4442','Ripe cherry and raspberry with clove just underneath.','Dry. The fruit feels round at first, then a little acidity carries it into a spicy finish.','Clove and a light vanilla scent make some oak plausible. The fruit is still easy to find.'],
 [38,4,'3342','Wild strawberries and ripe cherries with a faint dried-herb note.','Dry and soft. Ripe red fruit leads to a gently warm, savory finish.','Dried herbs linger, with little of the sweet wood spice that would suggest new oak.'],
 [39,4,'5332','Tart red cherries, fresh cranberry and the smell of earth after rain.','Dry and lively. A silky texture gives way to a mouthwatering red-berry finish.','The fruit is fresh and the oak, if present, is quiet. No strong vanilla or char stands out.'],
 [40,8,'5554','Dried cherry, worn leather and savory herbs.','Dry and powerful. There’s a sour cherry bite beneath all that warmth and a firm, lasting grip.','Leather and dried fruit point toward maturation. There’s little obvious new wood flavor.'],
 [41,5,'5444','Sour cherries, oregano and violet come through in turn.','Dry. The cherry is tart enough to make you salivate, and the finish feels dusty and savory.','The oregano and cherry stand out more than any toast. New oak is hard to pick out here.'],
 [42,7,'4444','Blackberry, violets and a smoky note like cured meat.','Dry and savory. Peppery dark fruit gives way to a long, fine-grained grip.','The smoke has a meaty character. It’s worth looking for toast or vanilla before calling new oak.'],
 [43,6,'4434','Black raspberry, peppercorn and a briny hint of black olive.','Dry. Fresh berry flavor gives way to a peppery, savory finish with a firm grip.','The spice is more like cracked pepper than toasted wood. There’s no clear new oak signature.'],
 [44,7,'4333','Blackberries and cracked pepper with a savory, herbal edge.','Dry, with bright fruit and a peppery bite. A little olive flavor lingers at the end.','The pepper carries from nose to palate. There’s little toast or vanilla behind it.'],
 [45,7,'3554','Very ripe blackberry, dark chocolate and sweet spice.','Dry and mouth-filling. Ripe berry fruit trails into chocolate and a flush of warmth.','Vanilla and sweet toast linger with the chocolate, pointing toward new oak.'],
 [46,6,'4444','Black plum, fresh pepper and a layer of toasted spice.','Dry, with a bright line of acidity through the plum and a firm, peppery finish.','There are two kinds of spice here. The toasted, sweeter one suggests barrel aging.'],
 [47,6,'4443','Blackberry and cracked black pepper, followed by clove.','Dry. The berries are juicy, and a gentle grip builds under the peppery finish.','Clove comes with a hint of vanilla and toast, both good clues to new oak.'],
 [48,5,'4443','Red cherry with vanilla and a distinct whiff of dill.','Dry. Tart cherry and gentle tannins lead into a savory, spiced finish.','The combination of dill and vanilla is a classic hint of American oak.'],
 [49,8,'4433','Dried strawberry and leather with a sweet coconut scent.','Dry and silky. Dried red fruit gives way to leather, and the acidity still feels fresh.','Coconut suggests American oak. The leather, dried fruit and garnet edge point to long aging.'],
 [50,6,'3553','Brambly blackberries, raisins and cracked pepper.','Dry, with a sweet impression of ripe berries. The warmth builds as the pepper fades.','A raisin note can come from very ripe grapes. It doesn’t necessarily mean the wine is sweet.'],
 [51,5,'4553','Raspberry preserves, ripe blackberry and a soft layer of sweet spice.','Dry and generous, with concentrated berries, a fresh streak of acidity and a warm finish.','The jammy aroma and warmth suggest ripe fruit. The spice alone doesn’t identify a barrel.']
 ];
 return pours.map(([id,hue,scale,nose,palate,cellarClue])=>({
  id,hue,sight:colours[hue],structure:[...scale].map(Number),nose,palate,cellarClue
 }))
})();
;
/* tasting-art.js */
// A pixel stage for a single glass. The window, linen and bottle are painted
// once per layout. The optical highlights and wine surface move independently.
const tastingArt=(()=>{
 const ink='#25192e',wood='#64303a',gold='#ffc565',ivory='#fff5c8';
 const tones=[
  ['#ffffde','#f5f5a5','#e8e983','#d4d677','#bdc66e','#fffff4'],
  ['#fffde7','#fff4aa','#ffe18c','#f2d372','#dfa953','#fffef3'],
  ['#fffdca','#fff17b','#ffdb52','#f5bf37','#d89822','#fffde8'],
  ['#fff5a6','#ffdf6b','#fcbd33','#eb8f17','#b85b0f','#fff8c0'],
  ['#ff8472','#e13254','#c91b4a','#931239','#661636','#ffb893'],
  ['#fd5d60','#d51641','#a90d33','#760a33','#4f0c2d','#ffb898'],
  ['#ee3d55','#a20c3a','#70042e','#420925','#270e23','#ff9978'],
  ['#dc467e','#9b1b51','#640d3c','#3e0b32','#24102a','#ff9e94'],
  ['#ff8053','#cc392c','#99202b','#71112a','#42132b','#ffbb74']
 ];
 const round=Math.round;
 const rgb=c=>[parseInt(c.slice(1,3),16),parseInt(c.slice(3,5),16),parseInt(c.slice(5,7),16)];
 const colours=tones.map(p=>p.map(rgb));
 const contour=rgb('#785265'),warm=rgb('#ffd69c'),white=rgb('#fffde7'),cool=rgb('#bee6ee');
 // Integer scan lines, even on high-DPI screens.
 function tools(ctx){
  function b(x,y,w,h,colour){
   ctx.fillStyle=colour;ctx.fillRect(round(x),round(y),round(w),round(h))
  }
  function line(x1,y1,x2,y2,col,w=1){
   const n=Math.max(1,Math.ceil(Math.max(Math.abs(x2-x1),Math.abs(y2-y1))));
   for(let i=0;i<=n;i++)b(x1+(x2-x1)*i/n,y1+(y2-y1)*i/n,w,w,col)
  }
  function oval(x,y,rx,ry,c){
   for(let dy=-ry;dy<=ry;dy++){
    const r=round(rx*Math.sqrt(1-(dy/(ry+.32))**2));b(x-r,y+dy,r*2+1,1,c)
   }
  }
  function poly(pts,c){
   const ys=pts.map(p=>p[1]);
   for(let y=Math.min(...ys);y<=Math.max(...ys);y++){
    const xs=[];
    for(let i=0;i<pts.length;i++){
     const [x1,y1]=pts[i],[x2,y2]=pts[(i+1)%pts.length];
     if(y>=Math.min(y1,y2)&&y<Math.max(y1,y2))xs.push(round(x1+(y-y1)*(x2-x1)/(y2-y1)))
    }
    xs.sort((a,b)=>a-b);
    for(let i=0;i<xs.length;i+=2)b(xs[i],y,xs[i+1]-xs[i]+1,1,c)
   }
  }
  function halo(x,y,r,c){
   const g=ctx.createRadialGradient(x,y,1,x,y,r);g.addColorStop(0,c);g.addColorStop(1,c.slice(0,7)+'00');
   b(x-r,y-r,2*r,2*r,g)
  }
  function glint(x,y,r){
   b(x-r,y,r*2+1,1,'#fffad7');b(x,y-r-1,1,r*2+3,'#fffad7');b(x-1,y-1,3,3,'#fffcea')
  }
  return {b,line,oval,poly,halo,glint}
 }
 function room(ctx,sx,top,right,revealed,hue){
  const {b,line,oval,poly,halo}=tools(ctx);
  let seed=572;
  const rnd=n=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)>>>8)%n;
  // West light through a deep oak casement.
  b(sx,top,right-sx,206-top,ink);
  const sky=['#668cc2','#75a8d4','#86c4e0','#9ed8e7','#bce8e4','#e5f4db','#fff4cf','#ffe29e','#ffc18a'];
  for(let y=top;y<79;y++)b(-15,y,211,1,sky[Math.min(8,Math.max(0,Math.floor((y+18)/10)))]);
  for(const [x,y,w] of [[10,32,56],[45,8,39],[121,36,60],[80,-14,69],[143,0,33],[35,43,27],[94,31,12]]){
   for(let j=0;j<9;j++){
    const z=x+rnd(w-10),h=2+rnd(6);
    oval(z,y-h+1,5+rnd(9),h,'#fff8db')
   }
   b(x,y,w,2,'#fffbe2');b(x+6,y+2,w-7,1,'#fff7d5');b(x+14,y+4,w*.6,1,'#fff4d5')
  }
  for(let k=0;k<12;k++)b(15+rnd(135),17+rnd(36),4+rnd(12),1,'#fffcdd85');
  halo(61,34,48,'#fff8aeaf');oval(60,33,8,8,'#fffad2');
  for(let x=-15;x<190;x++){
   const f=x*.057;
   b(x,58+4*Math.sin(f)+6*Math.sin(f*1.8)+rnd(2),1,42,'#a8939d');
   b(x,66+6*Math.sin(f-.6)+3*Math.sin(f*1.4)+rnd(2),1,37,'#667896');
   b(x,69+6*Math.sin(f+2)+rnd(3),1,30,'#467776');
   b(x,75+5*Math.sin(f+.8)+rnd(2),1,30,'#84a052');
   b(x,77+5*Math.sin(f+.8)+rnd(2),1,31,'#e5bd59');
   b(x,82+3*Math.sin(f+1.2)+rnd(2),1,26,'#849136')
  }
  function tree(x,y,h){
   b(x,y,1,h,'#543538');
   for(let k=0;k<h*.9;k++){
    const w=Math.min(Math.floor(h/6),Math.floor(k*.25),Math.floor((h-k)*.6));
    b(x-w,y+k,2*w+1,1,'#20414c');b(x-w,y+k,w+(rnd(2)?1:0),1,'#376152');
    if(!rnd(3))b(x-w,y+k,1,1,'#98a34c')
   }
  }
  function villa(x,y,w,h){
   b(x,y,w,h,'#ffde95');b(x+w-5,y,5,h,'#bb6550');
   b(x-1,y,w+2,2,'#9f3d38');b(x,y-2,w-1,2,'#d4553a');b(x+2,y-3,w-5,1,'#ff9c56');
   for(let i=x+2;i<x+w-4;i+=4)b(i,y+4,2,3,'#75404a');
   b(x+2,y+8,3,h-8,'#874141')
  }
  tree(29,39,30);tree(35,47,23);tree(67,47,25);tree(62,51,19);
  villa(37,58,20,12);villa(48,51,8,18);b(51,45,1,4,wood);b(50,46,3,1,wood);villa(55,61,8,10);
  for(let k=0;k<36;k++)b(27+rnd(42),69+rnd(4),3+rnd(3),2,rnd(2)?'#628448':'#366652');
  for(const x of [136,142,157,163])tree(x,52+rnd(12),26);
  // Rows of vines meeting a pale path.
  for(let y=0;y<27;y++){
   const step=4+y*.52;
   for(let i=-9;i<=14;i++){
    const x=66+i*step+y*1.1;
    b(x,81+y,step*.55,1,'#46633e');b(x,81+y,step*.21,1,rnd(3)?'#b5b83e':'#f0c953');
    if(rnd(2))b(x+step*.29,81+y,2,1,'#789338')
   }
   b(40-y*.8,81+y,1+y*.36,1,'#f4cd72')
  }
  // Tall bottles on dark shelves, either side of the view.
  function rack(x,w){
   b(x,top,w,126-top,'#291b31');
   for(let y=106;y>top-1;y-=36){
    b(x,y-30,w,29,'#402336');
    for(let i=x+2;i<x+w-6;i+=9){
     const h=19+rnd(8),col=['#246058','#713248','#394363'][rnd(3)];
     b(i+2,y-h,3,9,ink);b(i+2,y-h,3,4,rnd(2)?'#b64445':gold);
     b(i+1,y-h+7,5,h-6,ink);b(i,y-h+9,7,h-8,ink);b(i+1,y-h+9,5,h-10,col);
     b(i+1,y-h+10,1,3,'#ffc06b');b(i+1,y-9,5,6,rnd(3)?'#df9954':'#ba4b4c');
     b(i+2,y-8,2,2,'#ffdd8a');b(i+1,y-2,3,1,'#a25645')
    }
    b(x,y,w,6,wood);b(x,y,w,1,'#ea9759');b(x,y+2,w,1,'#a34d3f');b(x,y+5,w,2,ink)
   }
  }
  rack(-139,155);rack(176,201);
  function beam(x,w){
   b(x,top,w,117-top,'#422036');b(x+1,top,w-3,117-top,'#893e36');
   b(x+2,top,1,117-top,'#ffa559');b(x+w-3,top,2,117-top,'#5b2732');
   for(let i=0;i<17;i++)b(x+1+rnd(w-3),top+rnd(100-top),1,2+rnd(10),'#ffba663d')
  }
  beam(7,15);beam(166,12);beam(145,5);
  b(22,top,2,108-top,'#f69950');b(164,top,2,108-top,'#ffbb65');
  for(const y of [-12,13]){
   b(20,y,150,5,'#613038');b(22,y+3,144,2,'#b7563c');b(22,y+5,144,1,'#ffbd64')
  }
  b(10,101,165,13,'#472334');b(16,101,155,3,'#dc7940');b(17,101,153,1,'#ffd47a');b(16,105,154,1,'#984139');
  // Potted vine, climbing leaves and little brass fittings.
  function leaves(x,y,scale){
   for(let k=0;k<scale;k++){
    const xx=x+rnd(18)-9,yy=y+rnd(14)-7;
    const col=['#163d42','#24594a','#487d45','#88a337','#c7c33d'][k%5];
    b(xx,yy,4,3,col);b(xx+1,yy-1,2,5,col);b(xx+1,yy+1,4,1,'#18383f48')
   }
  }
  for(const [x,y] of [[21,0],[30,0],[43,-4],[20,13],[23,24],[17,33],[153,-5],[163,0],[165,13],[156,9],[168,22]])leaves(x,y,17);
  for(let y=-22;y>=top-9;y-=12)for(const x of [18,37,158,170])leaves(x,y,14);
  for(let j=0;j<10;j++){
   const x=151+rnd(24),y=64+rnd(27);
   line(163,95,x,y,'#305748');leaves(x,y,9)
  }
  b(151,87,25,5,wood);b(153,92,21,10,'#9b3c30');b(151,87,24,2,'#ffc366');b(154,92,10,10,'#df6537');b(155,92,3,9,'#ff9d50');
  halo(40,57,60,'#ffde7a6a');
  poly([[49,18],[84,18],[171,116],[110,116]],'#fff2ad32');
  poly([[28,18],[42,18],[123,116],[97,116]],'#fffccd25');
  // Oak counter, perspective seams and the white tasting cloth.
  b(sx,111,right-sx,91,'#ad5435');
  for(let y=111;y<196;y++){
   b(sx,y,right-sx,1,y<=114?'#f9994f':y>179?'#91402f':'#b55732');
   for(let j=0;j<16;j++)b(sx+rnd(right-sx),y,3+rnd(28),1,['#f3964559','#f4b86842','#71212f66'][rnd(3)])
  }
  for(const y of [113,127,148,172,191]){
   b(sx,y,right-sx,2,wood);b(sx,y+2,right-sx,1,'#fbac56')
  }
  for(let i=0;i<79;i++)b(sx+rnd(right-sx),115+rnd(84),2+rnd(13),1,'#f4914959');
  for(let y=120;y<201;y++){
   const dx=round((y-120)*.34),l=58-dx,r=146+dx;
   b(l-2,y+2,r-l+6,1,'#591d2cb0');
   b(l,y,r-l+1,1,y===120?'#fffdda':y<125?'#fcdfab':'#fff3d5');
   b(l,y,1,1,'#fffde3');b(r,y,1,1,'#ffddaa');
   for(let i=0;i<3;i++)b(l+4+rnd(r-l-8),y,1+rnd(5),1,'#f5d8b34d');
   for(const d of [4,7])for(const x of [l+d,r-d])b(x,y,1,1,d===4?'#c05441':'#d69262')
  }
  poly([[58,121],[119,121],[168,198],[95,198]],'#ffffff72');
  poly([[92,121],[105,121],[154,198],[130,198]],'#fffef1ad');
  // A linen sleeve hides the shape, label and closure until the reveal.
  oval(41,142,21,4,'#582338a8');oval(34,140,16,3,ink);
  if(!revealed){
   poly([[26,58],[42,58],[39,75],[44,86],[48,90],[49,138],[46,142],[22,142],[19,138],[20,90],[25,84],[28,75]],ink);
   poly([[27,59],[40,59],[37,75],[40,84],[46,92],[47,137],[43,140],[24,140],[21,137],[21,93],[29,79]],'#443650');
   poly([[26,60],[32,60],[31,76],[27,92],[29,117],[25,137],[22,125],[22,94],[29,78]],'#77546a');
   poly([[31,77],[33,81],[31,100],[32,121],[28,138],[35,136],[37,98]],'#241d39');
   poly([[36,66],[38,84],[44,96],[45,139],[41,131],[40,100]],'#211931');
   b(27,59,14,2,'#ab7569');b(27,60,2,9,'#996074');b(22,94,1,23,'#d89972');
   b(28,73,11,4,ink);b(28,74,11,2,gold);line(32,75,26,85,gold);line(34,75,37,90,gold);
   oval(34,76,4,4,'#741338');oval(33,75,3,3,'#c32641');b(31,73,3,1,'#ff8663');
   for(let k=0;k<7;k++){b(22+k*3,135,1,1,'#dc955f');b(22+k*3,137,1,1,'#bd7158')}
  }else{
   const colour=hue<4?'#407444':'#193e39';
   b(28,56,12,22,ink);b(30,58,8,21,colour);b(28,57,12,10,'#9b2344');b(30,59,3,7,'#f96548');b(28,57,12,1,gold);b(28,66,12,1,gold);
   for(let y=76;y<141;y++){
    const r=Math.min(14,5+round((y-76)*.84),152-y);
    b(34-r,y,r*2+1,1,ink);b(36-r,y,r*2-5,1,colour);b(35-r,y,2,1,'#88b661');b(37-r,y,1,1,'#ffe88f')
   }
   b(21,96,26,30,'#cd8a48');b(22,97,22,28,'#fff0bd');b(23,99,20,1,'#c79955');b(23,122,20,1,'#c79955');
   oval(33,106,5,4,'#963046');b(31,104,4,3,gold);b(26,113,15,2,wood);b(28,117,11,1,wood);b(31,119,5,1,wood)
  }
  // A small open notebook and a brass nib pen.
  poly([[134,132],[200,125],[231,169],[147,185]],'#58232f66');
  poly([[132,131],[194,122],[218,164],[146,181]],ink);
  poly([[133,131],[194,124],[217,162],[147,179]],'#ab2143');
  poly([[135,131],[194,123],[215,159],[148,176]],'#ce834a');
  poly([[134,129],[155,124],[163,127],[179,164],[172,163],[148,171]],'#ffefb3');
  poly([[163,127],[170,121],[193,118],[213,155],[186,161],[179,164]],'#fffdd1');
  for(let j=0;j<8;j++){
   const u=2*j,v=4*j;
   line(141+u,132+v,155+u+rnd(5),129+v,j?'#ce8556':'#8b4040',j?1:2);
   line(172+u,127+v,184+u+rnd(6),124+v,j?'#e1a45b':'#8b4040',j?1:2)
  }
  line(162,128,178,164,'#d99549');line(164,127,180,165,'#f6ce6c');
  poly([[176,158],[180,158],[189,178],[185,176],[184,180]],'#af1e3e');
  line(196,122,165,168,'#91432f',3);line(196,121,165,167,ink,3);line(196,121,166,166,'#6b4660');
  line(190,128,193,130,gold);line(170,158,173,160,gold);line(169,162,164,170,gold,2);b(164,170,1,1,ink);
  // Cork resting on its side.
  oval(28,169,13,3,'#54213488');
  for(let i=0;i<16;i++){
   const x=16+i,y=163+round(i*.33);
   b(x,y-5,1,10,wood);b(x,y-4,1,8,i%4?'#df9147':'#ba6a38');b(x,y-4,1,2,'#ffca72');b(x,y-2+rnd(6),1,1,'#8d4138')
  }
  oval(31,168,3,5,wood);oval(31,168,2,4,'#e6a45f');b(30,166,2,1,'#ffdc85');b(31,169,1,2,'#ad4c3e');
 }
 // Glass profile as horizontal sections, all measured down from the lip.
 const radii=Array.from({length:70},(_,j)=>round(j<=41?23+11*Math.sin(j/41*Math.PI/2)**1.3:
  34*Math.sqrt(Math.max(0,1-((j-41)/29)**2))));
 function vessel(ctx,rest,hue,drunk,action,t,held){
  const {b,oval,halo,glint}=tools(ctx),palette=tones[hue];
  const pulse=Math.sin(Math.PI*t)**2,tilt=held??(action===0?-.32*pulse:action===2?.20*pulse:0);
  const swirl=action===1?Math.sin(t*Math.PI*4)*pulse:0;
  const lift=held!=null?Math.abs(held)*18:(action===2?13:action===0?6:action===3?3:0)*pulse;
  const shift=round(swirl*3);
  // Offset sections about the stem. Compensate the meniscus for tilt so
  // gravity keeps the liquid level, with a small traveling wave on a swirl.
  const sin=Math.sin(tilt),cos=Math.cos(tilt);
  const x0=104+shift,y0=45-lift;
  function point(x,y){
   return [round(x0+x*cos-(y-84)*sin),round(y0+84+x*sin+(y-84)*cos)]
  }
  const spot=(x,y,w,h,c)=>{const [i,j]=point(x,y);b(i,j,w,h,c)};
  oval(114,171,28,4,'#93573847');oval(107,172,20,3,'#78383b33');
  // A reflected pool of wine-colored light on the linen.
  oval(127,176,15,3,palette[1]+'36');oval(124,175,10,2,palette[1]+'65');b(114,174,20,1,ivory);
  // Foot and stem.
  const [base,by]=point(0,124);
  for(let d=-22;d<=22;d++){
   const h=round(Math.sqrt(1-d*d/502)*5),x=base+d,y=by+round(d*sin);
   b(x,y-h,1,h*2+2,'#744957');b(x,y-h,1,h*2+1,'#af8a82');b(x,y-h+1,1,Math.max(1,h*2-1),'#ffebc4');
   b(x,y+h-1,1,1,'#ffffff');if(Math.abs(d)<17)b(x,y+round(h*.56),1,1,'#d5b4a3')
  }
  for(let j=119;j<=124;j++){const w=2+round((j-119)**1.7*.67);spot(-w,j,2*w+1,1,'#a78880');spot(-w+1,j,w+1,1,'#fffbee')}
  for(let j=68;j<121;j++){
   const w=2+Math.max(0,round((76-j)*.6));
   spot(-w,j,2*w+1,2,'#775458');spot(1-w,j,w,2,j%19<16?'#fffee9':'#f8bf7e');spot(1,j,1,2,'#c48b78')
  }
  // Inverse sampling avoids holes at oblique angles. Light hitting the curved
  // bowl picks up the window, the cloth and two narrow highlights.
  const fluid=37+(drunk?5:0);
  const wave=action===1?pulse:0;
  const surface=y0+fluid+(1-cos)*(84-fluid);
  const a=x0+round(43*sin),v=round(y0);
  const px=rest.data,ox=rest.width/2-104,oy=rest.height-196;
  const left=a-52,right=a+52,lower=v+75;
  const dst=frame.data;
  dst.fill(0);
  const [edge,bright,mid,dark,shadow,fire]=colours[hue];
  for(let yy=v-19;yy<lower;yy++){
   for(let xx=left;xx<=right;xx++){
    const dx=xx-x0,dy=yy-y0-84;
    const x=round(dx*cos+dy*sin),y=round(84-dx*sin+dy*cos);
    if(y<0||y>=70)continue;
    const r=radii[y],abs=Math.abs(x),d=r-abs;
    if(d<0)continue;
    const k=((yy-v+19)*105+xx-left)*4;
    const level=yy-surface+wave*(9*Math.sin(t*11+x*.051)+.008*x*x);
    const depth=round(5.2*Math.sqrt(Math.max(0,1-(x/(r+1))**2)));
    let c;
    if(level>=-depth&&d>1&&y<68){
     // A curved translucent meniscus over a darker core, then refracted light.
     const shade=(level-depth)+.014*x*x+.16*x;
     c=level<1-depth?fire:level<depth-1?bright:level<=depth?edge:
      d<4?bright:d<7?mid:shade>21?shadow:shade>11?dark:mid;
     if(level>depth&&d>=7&&d<10&&x<0)c=bright;
     if(level<depth&&x>-27&&x<-8&&level>.4*depth)c=edge;
     if(level<depth&&x>4&&level>depth-2)c=fire;
     if(x>0&&y>48&&d<6)c=edge;
     if(x>7&&y>56&&d<10)c=mid;
     if(y>=64&&x<0)c=bright;
     if(level>depth&&d===3&&x<0&&y<53)c=fire
    }else{
     // Narrower at the lip, more refraction around the sides.
     const bend=round(x*.19*d/r-3*x/(d+2));
     const sample=((yy+oy+round(.08*y))*rest.width+xx+ox+bend)*4;
     const light=d<4?116:d<7?80:38;
     for(let ch=0;ch<3;ch++)dst[k+ch]=px[sample+ch]*(1-light/255)+light;
     if(y>66)c=warm
    }
    if(d===0)c=contour;
    if(d===3&&y<36&&x<0)c=cool;
    if(y>9&&y<23&&d===10&&x<0)c=warm;
    if(d===1)c=(y>46||x<0)?white:warm;
    if(d===2&&x>0&&y<40)c=cool;
    if(x<0&&((d>=5&&d<=7&&y>5&&y<25)||(d>=5&&d<=6&&y>26&&y<39)||(d===6&&y>=40&&y<51)))c=white;
    if(x<0&&d===9&&y>7&&y<23)c=white;
    if(x>0&&((d===5&&y>12&&y<32)||(d===4&&y>33&&y<50)))c=y<32?white:fire;
    if(x<0&&y>54&&y<61&&d===4)c=warm;
    if(c){dst[k]=c[0];dst[k+1]=c[1];dst[k+2]=c[2]}
    dst[k+3]=255
   }
  }
  // A small scratch canvas composites transparent pixels over the stem.
  cupCtx.putImageData(frame,0,0);
  ctx.drawImage(cup,left,v-19);
  for(let x=-23;x<=23;x++){
   const z=round(Math.sqrt(1-x*x/540)*4);
   spot(x,-z-1,1,1,'#805260');spot(x,-z,1,1,'#fffcec');
   spot(x,z,1,1,'#a56860');spot(x,z+1,1,1,'#fffceb')
  }
  spot(-15,-3,12,1,'#ffffff');spot(15,2,4,1,'#ffffff');
  const [gx,gy]=point(-22,11);
  halo(gx,gy,9,'#fff595a8');glint(gx,gy,2);
  spot(12,58,4,1,palette[5]);spot(16,56,3,1,palette[5]);
  spot(-25,49,1,3,palette[5]);spot(-22,54,2,1,palette[5]);spot(18,54,1,1,ivory);
 }
 function accents(ctx,action,t){
  const pulse=Math.sin(Math.PI*t)**2;
  if(pulse>.12){
   const {b,glint}=tools(ctx);
   if(action===1||action===4){
    for(let n=0;n<3;n++)for(let i=0;i<15;i++){
     const f=t*20+i;
     b(88+n*15+Math.sin(.32*f+2*n)*3,39-i-t*10,1,2,'rgba(255,255,228,'+(.85*pulse*(1-i/18))+')')
    }
   }else if(action===5){glint(47,90-t*16,round(pulse*3));glint(20,121-t*18,round(pulse*2))}
   else glint(126+6*pulse,78-pulse*18,round(pulse*3))
  }
 }
 // Keep the glass, recap and reveal backgrounds across short trips to
 // the clues. Covered bottles use one layer for every wine colour.
 const rooms=new Map();
 function backdrop(w,h,revealed,hue){
  const key=w+'x'+h+(revealed?(hue<4?'white':'red'):'covered');
  let entry=rooms.get(key);
  if(entry)rooms.delete(key);
  else{
   const layer=document.createElement('canvas');
   layer.width=w;layer.height=h;
   const bg=layer.getContext('2d',{willReadFrequently:true});
   bg.translate(w/2-104,h-196);
   room(bg,104-w/2,196-h,104+w/2,revealed,hue);
   entry={layer,rest:bg.getImageData(0,0,w,h)};
   if(rooms.size>=4)rooms.delete(rooms.keys().next().value)
  }
  rooms.set(key,entry);
  return entry
 }
 let cup,cupCtx,frame;
 function mount(canvas){
  if(!canvas?.getContext)return {paint(){},dispose(){},tilt(){}};
  if(!cup){
   cup=document.createElement('canvas');cup.width=105;cup.height=94;cupCtx=cup.getContext('2d');
   frame=cupCtx.createImageData(105,94)
  }
  const c=canvas.getContext('2d');
  let roomImage,stillFrame,raf,observer,hue,action,drunk,revealed,disposed=false,manual=null;
  const reduced=()=>document.body.classList.contains('still')||matchMedia('(prefers-reduced-motion: reduce)').matches;
  function draw(t=1,held=null){
   c.drawImage(stillFrame||roomImage.layer,0,0);
   c.save();c.translate(canvas.width/2-104,canvas.height-196);
   if(!stillFrame)vessel(c,roomImage.rest,hue,drunk,action,t,held);
   accents(c,action,t);c.restore()
  }
  function prepare(){
   if(disposed||hue==null||!canvas.clientHeight||!canvas.clientWidth)return false;
   const aspect=canvas.clientWidth/canvas.clientHeight;
   const w=2*Math.ceil(Math.min(420,Math.max(192,177*aspect))/2);
   const h=round(Math.min(286,Math.max(172,w/aspect)));
   if(roomImage&&canvas.width===w&&canvas.height===h)return false;
   roomImage=backdrop(w,h,revealed,hue);stillFrame=null;
   if(canvas.width!==w)canvas.width=w;
   if(canvas.height!==h)canvas.height=h;
   c.imageSmoothingEnabled=false;
   return true
  }
  function resize(){if(prepare())draw(1,manual)}
  function cancel(){
   if(raf!=null)cancelAnimationFrame(raf);
   raf=null
  }
  function tilt(amount){
   if(disposed||!roomImage||reduced())return;
   if(manual==null)cancel();
   stillFrame=null;
   manual=Math.max(-.34,Math.min(.34,amount));
   if(raf==null)raf=requestAnimationFrame(()=>{raf=null;if(!disposed)draw(1,manual)})
  }
  function paint(colour,sipped,unwrapped,mode=-1){
   if(disposed)return;
   const changed=hue!==colour||revealed!==unwrapped||drunk!==sipped;
   const moving=raf!=null||manual!=null;
   cancel();stillFrame=null;
   if(revealed!==unwrapped||(unwrapped&&(hue<4)!==(colour<4)))roomImage=null;
   hue=colour;drunk=sipped;revealed=unwrapped;action=mode;
   const fresh=!roomImage&&prepare();
   if(!roomImage)return;
   const from=manual,animate=mode>=0&&!reduced();manual=null;
   if(fresh||changed||(moving&&(from==null||!animate)))draw();
   if(!animate)return;
   // Finish and reveal animate only the aroma or sparkle. Freeze the
   // underlying bowl for this effect instead of refracting it every frame.
   if((mode===4||mode===5)&&from==null){
    stillFrame=document.createElement('canvas');
    stillFrame.width=canvas.width;stillFrame.height=canvas.height;
    stillFrame.getContext('2d').drawImage(canvas,0,0)
   }
   const start=performance.now(),duration=from!=null?270:mode===1?960:690;
   let last=-50;
   function scene(time){
    if(disposed||!canvas.isConnected){dispose();return}
    const t=Math.max(0,Math.min(1,(time-start)/duration));
    if(time-last>31||t===1){draw(t,from==null?null:from*(1-t)**2);last=time}
    if(t<1)raf=requestAnimationFrame(scene);
    else{raf=null;stillFrame=null}
   }
   raf=requestAnimationFrame(scene)
  }
  function dispose(){disposed=true;observer?.disconnect();cancel();roomImage=stillFrame=null}
  if(typeof ResizeObserver!=='undefined'){observer=new ResizeObserver(resize);observer.observe(canvas)}
  return {paint,dispose,tilt}
 }
 function clear(){rooms.clear();cup=cupCtx=frame=null}
 return {mount,clear}
})();
;
/* deductions.js */
// One simulated bottle for each existing cellar entry. All five observations
// are supplied. Only the choice of wine is scored.
// See wine.js and the CMS-A wine list linked in QUESTION-REVIEW.md.
// Each row gives region, subregion, appellation, climate and age band,
// followed by similar wines, a flavor pair, a short palate and cellar note,
// an age clue, a beginner hint and a debrief.
// The first climate / age is the house call. Additional values are defensible
// for this pour. The scores are for this game, independent of exam scoring.
const deductions=(()=>{
 const C='Cool',M='Moderate',W='Warm';
 const profiles=[
  [0,'Galicia','','Rías Baixas',[C,M],[0,1],[9,13],
   'Lime & peach','A bite of lime gives way to a salty finish. No clear oak.',
   'The peach smells freshly cut, right down to the skin.',
   'Look to the Atlantic coast just north of Portugal for that salty finish.',
   'Peach skin and lime with a salty finish fit Albariño from Rías Baixas. The brisk acidity suggests a cooler influence despite the ripe peach.'],
  [1,'Burgundy','','Chablis',[C],[0,1],[13,14],
   'Apple & lemon','Sharp lemon and a chalky texture linger. No obvious new oak.',
   'The apple is still green and crisp, with no hint of bruising.',
   'Think white Burgundy. This grape can taste lemony without oak.',
   'Lemon, chalk and high acidity fit cool Chablis. The lack of grassy aromas favors Chardonnay over Sauvignon Blanc. Chardonnay can be this fresh without new oak.'],
  [2,'Burgundy','Côte de Beaune','Meursault',[M,C],[1,0],[3,5],
   'Apple & hazelnut','Baked apple with a creamy texture. The toast suggests oak.',
   'The apple has softened and a little beeswax is emerging.',
   'Think white Burgundy with a creamy texture and a touch of toast.',
   'Yellow apple, hazelnut and cream fit a barrel-aged Chardonnay. The acidity holds up against that richness. Meursault is our pick, though Sonoma can give a similar impression.'],
  [3,'Burgundy','Mâconnais','Pouilly-Fuissé',[M,W],[1,0],[2,6],
   'Pear & toast','Round and nutty, with a little vanilla from the barrel.',
   'A waxy note is just starting to come through the pear.',
   'In southern Burgundy, this grape can taste like ripe pear and toast.',
   'Pear, golden apple and toast suggest Chardonnay. The rounder fruit and softer acidity lean toward the Mâconnais. The exact village is a much closer call.'],
  [4,'California','North Coast','Napa Valley',[W,M],[1,0],[6,5],
   'Pineapple & butter','Rich, warm and creamy. Vanilla hints at new oak.',
   'The pineapple has mellowed and the toast is blending in.',
   'California makes a famous buttery white from this grape.',
   'Pineapple, a full body and warm alcohol suggest ripe California Chardonnay. Vanilla fits oak, while butter points to malolactic conversion. Neither alone identifies Napa.'],
  [5,'California','North Coast','Sonoma County',[M,C],[1,0],[2,4],
   'Lemon & hazelnut','Silky at first, then bright with lemon and toasted oak.',
   'Behind the fresh lemon, the apple is starting to turn golden.',
   'Think of a California white that often spends time in oak.',
   'Apple and lemon cut through the toasted nut flavor. That balance fits Chardonnay from a cooler part of Sonoma. Meursault is a good alternative for the same reason.'],
  [6,'California','','Central Coast',[M,W],[1,0],[4,3],
   'Peach & spice','Ripe peach, warm spice and a touch of vanilla from oak.',
   'The peach is softening and the spice no longer stands apart.',
   'Picture a barrel of rich white wine on the California coast.',
   'Peach, baked apple and baking spice fit ripe Chardonnay with new oak. The acidity is softer than in the Sonoma example. Either side of moderate is plausible here.'],
  [7,'Loire Valley','Touraine','Vouvray',[C,M],[1,0],[12,11],
   'Quince & honey','A little sugar softens the bite of tart green apple.',
   'A trace of beeswax is starting to mingle with the tart apple.',
   'Look to the Loire for honey and tart apple in the same glass.',
   'Quince, honey and tart apple are a useful combination for Chenin Blanc. The sweetness fits demi-sec Vouvray. Off-dry Riesling is plausible, especially if the acidity stood out.'],
  [8,'Alsace','','',[M,C],[0,1],[16,17],
   'Lychee & rose','Rich and slightly sweet, with ginger and a bitter citrus edge.',
   'The roses smell freshly picked and the lychee is vivid.',
   'Near the German border, this grape is famous for lychee and rose.',
   'Lychee and rose make Gewürztraminer a strong call. The broad texture, low acidity and actual sweetness separate this Alsace pour from the dry, floral Torrontés examples.'],
  [9,'Friuli','','',[M,C],[0,1],[10,0],
   'Pear & almond','Crisp pear, then a little almond bitterness. No clear oak.',
   'The pear is crisp and the lemon peel smells freshly cut.',
   'Think of a crisp, dry white from the hills near Venice.',
   'Delicate pear, lemon peel and a little almond skin fit Pinot Grigio. The extra weight suits this Friuli example, although Trentino-Alto Adige would be quite reasonable.'],
  [10,'Trentino-Alto Adige','','',[C,M],[0,1],[9],
   'Pear & herbs','Light and crisp, with a leafy finish and no obvious oak.',
   'The scent of green apple skin stays vivid to the last sip.',
   'Look for a light, pear-scented white from the Alps north of Venice.',
   'The light body and green apple suggest a cooler site. Pear and a soft herbal note fit an Alpine Pinot Grigio. The difference from Friuli is subtle.'],
  [11,'Mosel','','',[C],[0,1],[12,7],
   'Lime & blossom','A little sugar, lots of lime and hardly any alcohol warmth.',
   'The blossom is fresh and the lime still smells like zest.',
   'Think of a German river valley known for delicate, low-alcohol whites.',
   'Lime, apple blossom, high acidity and very little warmth point to Riesling. The light frame suits this off-dry Mosel Kabinett. A fuller peach flavor would push us toward the Rheingau example.'],
  [12,'Rheingau','','',[C,M],[1,0],[11,7],
   'Peach & honey','Juicy peach and a sweet finish balanced by bright acidity.',
   'A hint of beeswax is emerging beneath the juicy peach.',
   'Look along the Rhine for a sweet white with a sharp citrus edge.',
   'The sustained citrus acidity under sweet peach suggests Riesling. This Rheingau Spätlese has more weight than the Mosel Kabinett. It is off-dry in this glass.'],
  [13,'Loire Valley','Central Vineyards','Sancerre',[C],[0,1],[14,15],
   'Gooseberry & herbs','Tart berries and a long, chalky finish. No obvious oak.',
   'The herbs smell freshly crushed. The berries are bright.',
   'Which Loire grape is famous for smelling like fresh-cut grass?',
   'Gooseberry and cut herbs suggest Sauvignon Blanc. Chalky texture and restrained fruit fit Sancerre. Across the Loire, Pouilly-Fumé can show almost the same clues.'],
  [14,'Loire Valley','Central Vineyards','Pouilly-Fumé',[C],[0,1],[13,15],
   'Grapefruit & flint','Bitter citrus lingers. The smoke smells like a struck match.',
   'The grapefruit smells like fresh juice under the smoky note.',
   'Look across the Loire from Sancerre for this smoky white.',
   'Grapefruit and herbs suggest Sauvignon Blanc. The flinty edge nudges this glass toward Pouilly-Fumé, but Sancerre shares the grape and can smell just as smoky.'],
  [15,'Marlborough','','',[C,M],[0],[13,14],
   'Passion fruit & grass','A rush of tropical fruit, then grass and lime. No clear oak.',
   'The grass smells freshly mown. The lime is still vivid.',
   'Think of the grassy whites grown on islands southeast of Australia.',
   'Passion fruit alongside cut grass is a strong clue for Marlborough Sauvignon Blanc. The lime and lively acidity matter too. Tropical aromas alone can make the climate seem warmer.'],
  [16,'Salta','','',[M,W],[0],[17,8],
   'Jasmine & citrus','Floral on the nose, then dry with a bitter citrus edge.',
   'The jasmine is fresh and the grape smells just picked.',
   'Think of the high Andes east of Chile and a very fragrant white.',
   'Orange blossom, jasmine and a dry, slightly bitter finish fit Torrontés. Salta is our choice for the pronounced perfume. Mendoza is also a fair call.'],
  [17,'Mendoza','','',[W,M],[0,1],[16,8],
   'Blossom & peach','Round and warm, with bitter orange and no obvious oak.',
   'The flowers smell fresh, and the peach is still juicy.',
   'Malbec is famous here, but this white grape smells of orange blossoms.',
   'Peach and orange blossom with a dry finish favor Torrontés. The fuller feel suits this Mendoza example. Sweetness would be a stronger clue for our Alsace wine.'],
  [18,'Loire Valley','Touraine','Chinon',[C,M],[0,1],[19],
   'Raspberry & pepper','Tangy red fruit and a leafy finish. The pepper smells fresh.',
   'The raspberry smells freshly crushed. The violet is vivid.',
   'Think of the Cabernet that smells like green bell pepper.',
   'Green pepper and raspberry point to Cabernet Franc. A lifted violet note and moderate grip fit this Chinon. Bourgueil is a credible call across the Loire.'],
  [19,'Loire Valley','Touraine','Bourgueil',[C,M],[1,0],[18,20],
   'Currant & herbs','Tart red fruit and a grainy grip, with very little oak spice.',
   'An earthy note is emerging under the bright red currant.',
   'Look to the Loire for a Cabernet with bright red fruit and herbs.',
   'Red currant and leafy herbs suggest Cabernet Franc. Graphite can tempt you toward Bordeaux, but the lighter body fits the Loire. The firm grip favors this Bourgueil.'],
  [20,'Bordeaux','Left Bank','Haut-Médoc',[M],[1,2],[21,23],
   'Blackcurrant & cedar','Dark fruit and a firm grip. Cedar and toast suggest new oak.',
   'Tobacco is starting to emerge beneath the fresh cassis.',
   'Which Bordeaux grape is famous for blackcurrant and firm tannins?',
   'Blackcurrant and high tannin point to Cabernet Sauvignon. Savory cedar and pencil shavings fit the Left Bank. Graves is a close alternative to Haut-Médoc.'],
  [21,'Bordeaux','Left Bank','Graves',[M],[1,2],[20,23],
   'Cassis & tobacco','Blackcurrant and firm tannins. Toasted oak leaves a smoky edge.',
   'The tobacco is opening up, but juicy blackcurrant still leads.',
   'This Bordeaux blend leads with dark fruit and a drying grip.',
   'Cassis, tobacco and grip suit a Cabernet-led Bordeaux. Smoke gives this Graves example its distinctive note, but it cannot rule out Haut-Médoc or prove a specific soil.'],
  [22,'California','North Coast','Napa Valley',[W,M],[1,0],[23,24,20],
   'Cassis & vanilla','Plush dark fruit, strong tannins and warm vanilla from oak.',
   'The vanilla has mellowed and the grip is beginning to soften.',
   'Think of the bold red that made Napa Valley famous.',
   'Cassis and pronounced tannin favor Cabernet Sauvignon. Ripe cherry, vanilla and alcohol warmth lean toward Napa. A cooler, more savory version could point toward Bordeaux.'],
  [23,'California','North Coast','Sonoma County',[M,W],[1,0],[22,20],
   'Cassis & mint','Mint cuts through the dark fruit. A little sweet oak lingers.',
   'The cedar is blending into the fruit as the tannins soften.',
   'Look for a California red known for blackcurrant and cedar.',
   'The cassis and grip fit Cabernet Sauvignon. Mint lifts the ripe fruit in this Sonoma example. Cedar could suggest Bordeaux, and neighboring Napa is difficult to exclude.'],
  [24,'California','Central Coast','Paso Robles',[W],[0,1],[22,28],
   'Blackberry & toast','Dense fruit and warming alcohol, with a hint of charred oak.',
   'The blackberry tastes freshly crushed. The rim is vivid violet.',
   'Think of a bold California red with dark fruit and firm tannins.',
   'Cassis and firm tannins point to Cabernet Sauvignon. High alcohol, ripe fruit and softer acidity fit a warm Paso Robles site. Malbec is plausible from the color and blackberry.'],
  [25,'Beaujolais','','',[M,C],[0],[35,39],
   'Cherry & banana','Juicy cherry with almost no grip. Banana candy hints at carbonic maceration.',
   'The cherry is bright, the violet fresh and the rim still pink.',
   'This grape makes the juicy, light reds of Beaujolais.',
   'Bright cherry, a banana note and very low tannin suggest Gamay made with carbonic maceration. The light body could fit Pinot Noir, but the candy-like fruit favors Beaujolais.'],
  [26,'Rhône Valley','Southern Rhône','Châteauneuf-du-Pape',[W],[1,0],[27,51],
   'Strawberry & herbs','Soft berries, dried herbs and a warm finish. Little sign of oak.',
   'The strawberry is softening as the herbs come to the fore.',
   'Look to the sunny southern Rhône for strawberry and dried herbs.',
   'Ripe strawberry, dried herbs and warmth with moderate grip fit a Grenache-led southern Rhône blend. The softer texture is our clue for Châteauneuf-du-Pape over the Gigondas example.'],
  [27,'Rhône Valley','Southern Rhône','Gigondas',[W,M],[1,0],[26],
   'Cherry & thyme','Chewy tannins, warm spice and thyme. No distinct oak toast.',
   'The cherry still tastes fresh as the grip begins to soften.',
   'This grape loves the warmth of the southern Rhône.',
   'The warmth, thyme and dark cherry fit Grenache from the southern Rhône. The firmer texture leans toward this Gigondas, though Châteauneuf-du-Pape can taste much the same.'],
  [28,'Mendoza','','',[W,M],[0,1],[24,45],
   'Plum & violet','Velvety at first, then plum and cocoa. Oak is hard to pick out.',
   'The violet smells fresh. The wine stays purple to the rim.',
   'Think of the dark, plummy red that made Mendoza famous.',
   'Plum, violet and plush texture are good clues for Malbec. The deep color and warmth fit Mendoza. The absence of a clear pepper or cassis note helps narrow the grape.'],
  [29,'Bordeaux','Right Bank','Pomerol',[M,W],[1,2],[30,31],
   'Plum & cocoa','Soft tannins and ripe plum, with a touch of oak toast.',
   'Earthy notes are emerging as the plum begins to soften.',
   'Think of the soft, plummy grape of Bordeaux’s Right Bank.',
   'Soft grip and ripe plum favor Merlot. Earth beneath the cocoa suits a Right Bank blend. Pomerol is the house bottle, though Saint-Émilion is a very close call.'],
  [30,'Bordeaux','Right Bank','Saint-Émilion',[M],[1,2],[29,20,32],
   'Plum & herbs','Firm grip and a tart finish. Toasted spice suggests a little oak.',
   'The fruit is still clear, with a first trace of tobacco leaf.',
   'Which grape brings plum to the blends of the Right Bank?',
   'Plum and black cherry suggest Merlot, even with firm tannins. The herbs and acidity lean toward Saint-Émilion in this pair. Pomerol would also fit.'],
  [31,'California','North Coast','Napa Valley',[W],[1,0],[32,29,22],
   'Plum & mocha','Soft, ripe fruit with warming alcohol and vanilla from oak.',
   'The plum is softening and the mocha has started to blend in.',
   'Think of a softer, plummier California cousin to Cabernet Sauvignon.',
   'Plum and a supple texture suggest Merlot. The full body, mocha and warmth favor a ripe Napa style. A Cabernet of similar weight often has more drying tannin.'],
  [32,'California','North Coast','Sonoma County',[M,W],[0,1],[31,30],
   'Cherry & plum','Round and gently drying, with vanilla and spice from oak.',
   'The plum tastes freshly sliced and the rim is still pink.',
   'Look for a California red known for soft plum and rounded tannins.',
   'Ripe plum and an easy grip fit Merlot. Bright cherry and baking spice suit this Sonoma bottling. Its lighter feel helps separate it from our Napa example.'],
  [33,'Piedmont','Langhe','Barolo',[M,W],[2,1],[34,40],
   'Rose & tar','Sour cherry and a powerful grip. A brick rim hints at age.',
   'Dried rose and tar now linger much longer than the cherry.',
   'Think of the pale, powerful reds in the hills south of Turin.',
   'The combination of rose, tar, high acidity and very firm tannin points to Nebbiolo. This Barolo has real weight. Barbaresco can be just as compelling a call.'],
  [34,'Piedmont','Langhe','Barbaresco',[M],[1,2],[33],
   'Cherry & rose','Bright cherry and firm tannins. Dried petals suggest some age.',
   'Some petals smell dried, but bright cherry still leads.',
   'Look to Piedmont for a grape with a rose scent and a firm grip.',
   'Rose, cherry and strong tannins suggest Nebbiolo. Barbaresco is a reasonable fit for this somewhat lighter example. The garnet edge can appear early with this grape.'],
  [35,'Burgundy','Côte de Beaune','Volnay',[C,M],[1,2],[39,37,25],
   'Cherry & earth','Silky and tart. An earthy note hints at time in bottle.',
   'The first scent of fallen leaves mingles with fresh cherry.',
   'Which thin-skinned grape makes the silky reds of Burgundy?',
   'Pale ruby, red cherry and silky tannins point to Pinot Noir. The earthy finish fits Volnay. Willamette Valley Pinot can be equally convincing from these clues.'],
  [36,'California','Napa Valley','Los Carneros',[C,M],[0,1],[37,39],
   'Cranberry & spice','Tart cranberry, fine tannins and a trace of toasted oak.',
   'The cranberry is fresh and the rim remains pink.',
   'Think of a delicate California red that likes cool bay breezes.',
   'Tart red fruit with fine tannin points to Pinot Noir. Bay breezes help preserve freshness in Carneros. This bottle comes from the Napa side of an area that also reaches Sonoma.'],
  [37,'California','North Coast','Sonoma County',[M,C],[1,0],[36,38,35],
   'Raspberry & clove','Rounded fruit and a lively finish. Clove and vanilla hint at oak.',
   'The clove has mellowed and the berry fruit is softening.',
   'Look for a light red from the California coast with silky tannins.',
   'Fine tannin, raspberry and fresh acidity fit Pinot Noir. The ripe fruit with clove suits Sonoma, but both Carneros and the Central Coast offer similar examples.'],
  [38,'California','','Central Coast',[M,C],[0,1],[37,39,25],
   'Strawberry & herbs','Soft red fruit and a warm herbal finish. Little sign of new oak.',
   'The strawberry still smells like fresh fruit, even under the herbs.',
   'Think berries and light tannins near Santa Barbara.',
   'Pale color and gentle tannin suggest Pinot Noir. Soft acidity and ripe strawberry fit this Central Coast pour. The herbs offer a different clue from the banana candy of our Gamay.'],
  [39,'Oregon','','Willamette Valley',[C],[0,1],[35,36,38],
   'Cranberry & earth','Silky, tart red berries with very little sign of oak.',
   'The cranberry smells freshly crushed under that earthy note.',
   'Which light red grape is especially famous in Oregon?',
   'Pale color, cranberry and low tannin fit Pinot Noir. Bright acidity suggests a cool influence. Willamette Valley and Burgundy can both show this earthy side.'],
  [40,'Tuscany','','Brunello di Montalcino',[W,M],[2,1],[41,33],
   'Cherry & leather','Sour cherry and a lasting grip. Leather and dried fruit suggest age.',
   'Leather lingers well after the dried cherry fades.',
   'Think Tuscany. This grape also goes into Chianti.',
   'Sour cherry and savory herbs point toward Sangiovese. The weight and developed leather note fit Brunello. Nebbiolo is a reasonable thought given the acidity and grip.'],
  [41,'Tuscany','','Chianti Classico',[M,W],[1,0],[40,34],
   'Cherry & oregano','Tart cherry and a dusty finish. The herbs stand out more than toast.',
   'The cherry remains bright as an earthy note starts to emerge.',
   'Which grape gives Chianti its tangy cherry flavor?',
   'Tart cherry, dried herbs and a firm finish suggest Sangiovese. The fresh violet and sharper fruit favor Chianti Classico over our more developed Brunello.'],
  [42,'Rhône Valley','Northern Rhône','Côte-Rôtie',[M,C],[1,2],[43,44,47],
   'Violet & smoke','Peppery fruit and fine tannins. The smoke smells like cured meat.',
   'The violet is fading a little as the savory notes build.',
   'Think of a northern Rhône red with a smoky, meaty aroma.',
   'Violet and smoked meat over blackberry are classic Syrah clues. The floral lift suggests Côte-Rôtie here. Saint-Joseph or Crozes-Hermitage could also show that savory edge.'],
  [43,'Rhône Valley','Northern Rhône','Saint-Joseph',[M,C],[1,0],[42,44],
   'Pepper & olive','A firm, savory finish. The spice smells like fresh peppercorns.',
   'The grip is starting to soften. Fresh berries still come first.',
   'Look to the northern Rhône for pepper, olives and dark berries.',
   'Pepper and olive alongside black raspberry fit Syrah. Moderate warmth leans toward the northern Rhône. The savory grip suits this Saint-Joseph. Neighboring appellations can show it too.'],
  [44,'Rhône Valley','Northern Rhône','Crozes-Hermitage',[M,C],[0,1],[43,42,47],
   'Berries & pepper','Bright fruit, pepper and a touch of olive. Little sign of new oak.',
   'The blackberries smell freshly crushed. The rim is purple.',
   'This grape gives northern Rhône reds a peppery bite.',
   'Cracked pepper and black fruit without much sweet oak point to northern Rhône Syrah. The lighter frame fits this Crozes-Hermitage, but nearby Saint-Joseph can taste similar.'],
  [45,'South Australia','','',[W],[1,0],[46,47,28],
   'Blackberry & cocoa','Full and warm, with vanilla and sweet toast from the barrel.',
   'The oak has mellowed. A savory edge is starting to show.',
   'Think of the rich, dark reds grown near Adelaide.',
   'Ripe blackberry, chocolate and alcohol warmth fit a warm-climate Shiraz. The grape is Syrah. Sweet oak spice and breadth make South Australia a good call.'],
  [46,'Western Australia','','',[M,W],[1,0],[47,45,42],
   'Plum & pepper','Plum and a firm grip. Both pepper and sweet oak spice come through.',
   'The plum is softening and the wood spice is blending in.',
   'Look west of Sydney, all the way to Perth, for a peppery red.',
   'Pepper and plum with well-defined acidity fit Syrah. The toasted spice suits an oak-aged Australian Shiraz. Western Australia and Victoria overlap considerably in style.'],
  [47,'Victoria','','',[M,C],[1,0],[46,45,43],
   'Blackberry & clove','Juicy berries and a gentle grip. Vanilla and clove suggest oak.',
   'The clove has softened. There’s a first hint of dried herbs.',
   'This peppery red near Melbourne goes by another name in the Rhône.',
   'Blackberry and pepper suggest Syrah. Clove and vanilla support an oak-aged Shiraz from Victoria. The fresh acidity could also suggest the northern Rhône.'],
  [48,'Rioja','','',[M,W],[1,2],[49,41],
   'Cherry & dill','Tart cherry with a gentle grip. Dill and vanilla suggest American oak.',
   'The oak has mellowed but the cherry is still fresh.',
   'Which grape gives Rioja its cherry fruit under the vanilla?',
   'Cherry with dill and vanilla points to Tempranillo in American oak. Fresh fruit and gentle grip suit this Rioja Reserva. Oak flavor alone cannot tell you the age.'],
  [49,'Rioja','','',[M],[2,1],[48,40],
   'Strawberry & leather','Silky and savory. Coconut hints at American oak, leather at age.',
   'Leather and dried berries dominate. The rim has turned brick red.',
   'Look to Rioja for a red with a long rest in American oak.',
   'Dried strawberry, leather and coconut suggest mature Tempranillo aged in American oak. This is Rioja Gran Reserva. Reserva and Gran Reserva describe aging within the same region.'],
  [50,'California','North Coast','Napa Valley',[W],[0,1],[51,45],
   'Raisin & pepper','Ripe berries and warmth. The raisin note comes with a dry finish.',
   'Look past the raisin. The brambly berries smell freshly crushed.',
   'Think of a California grape with both fresh and raisiny flavors.',
   'Brambly blackberry, raisin and pepper with high alcohol fit Zinfandel. Napa is the house origin. Ripeness can account for raisin here without requiring an old wine.'],
  [51,'California','North Coast','Sonoma County',[W,M],[0,1],[50,26],
   'Raspberry & spice','Jammy berries, fresh acidity and warmth. No clear sign of oak.',
   'The raspberry is jammy but still vivid, with no leathery notes.',
   'Look for a jammy, peppery red from old vines in California.',
   'Raspberry preserves, fresh acidity and warmth fit Zinfandel from Sonoma. Napa would be reasonable too. The berry flavors suggest ripe grapes even though the wine is dry.']
 ];

 const difficulty=['Easy','Medium','Hard','Unscored'];
 const titles={tannin:'Tannin',sweet:'Sweetness',grape:'Grape',country:'Country',region:'Region',climate:'Climate',sub:'Subregion',app:'Appellation',age:'Age'};
 const hintLimits=[3,2,1,0];
 const grip=['Low','Med−','Medium','Med+','High'];
 const ages=[['1–2 years','3–4 years','5+ years'],['1–3 years','4–6 years','7+ years']];
 // Sensory development here is simulated. A grape with naturally pale color,
 // a buttery wine or a raisiny nose alone does not fix an age.
 const tint=new Map(tastingWines.map(p=>[p.id,p]));
 const pours=profiles.map(([id,region,sub,app,climates,age,near,pair,finish,development,hint,why])=>{
  const wine=cellar[id],p=tint.get(id),red=!!wine.color;
  const key={grape:wine.grape,country:wine.country,climate:climates[0],region,sub,app,
   age:ages[wine.color][age[0]],tannin:red?grip[p.structure[3]-1]:'',sweet:red?'':wine.style.includes('Off-dry')?'Off-dry':'Dry'};
  const grape=wine.grape==='Syrah'&&wine.country==='Australia'?'Shiraz':wine.grape;
  const place=region==='Rioja'?wine.label.split(',')[0]:app||region;
  const location=id===48?'The red is from northern Spain. The cherry still tastes fresh.':
   id===49?'Look to northern Spain for a red with extended aging and dried fruit.':
   'Think of '+wine.geo+'.';
  return {id,red,key,grape,place,pair,finish,development,hint,location,why,near,climates,age}
 });

 // Every live choice has a distinct variety. Easy gives contrasting wines,
 // Medium uses similar structures and Hard includes a plausible close call.
 function distance(a,b){
  const x=tint.get(a.id),y=tint.get(b.id);
  return x.structure.reduce((sum,n,i)=>sum+Math.abs(n-y.structure[i]),0)+
   Number(x.hue!==y.hue)+2*Number(a.key.sweet!==b.key.sweet)
 }
 const close=(p,q)=>p.key.grape===q.key.grape||p.near.includes(q.id)||q.near.includes(p.id);
 // Build just the requested wine's list. Stable ties keep saved pours intact.
 const rankings=[],draws=new WeakMap();
 function ranked(p){
  if(!rankings[p.id]){
   const pool=pours.filter(q=>q.id!==p.id&&p.red===q.red)
    .map(q=>({q,d:distance(p,q)})).sort((a,b)=>a.d-b.d).map(item=>item.q);
   rankings[p.id]={pool,nearby:new Set(pool.filter(q=>close(p,q)).map(q=>q.key.grape))}
  }
  return rankings[p.id]
 }
 function choices(g){
  if(g.level===3)return [];
  const p=pours[g.id],simple=g.level===0;
  // The shuffled cellar order supplies stable variety for this particular
  // pour. Reloading, reviewing or using a hint cannot change the line-up.
  const initial=g.remaining.reduce((a,n)=>Math.imul(a^n,16777619)>>>0,7919+g.id+53*g.level);
  const last=draws.get(g);
  if(last&&last.initial===initial&&last.id===g.id&&last.level===g.level&&last.format===g.format)return last.ids;
  const {pool}=ranked(p);
  let seed=initial;
  function pick(n){
   seed=(Math.imul(seed,1664525)+1013904223)>>>0;
   return Math.floor(n*seed/4294967296)
  }
  const list=[p];
  // Keep the original bottle draw for completed scorecards from v79–83.
  const oldHard=g.level===2&&g.format===2;
  if(oldHard)list.push(pours[p.near[pick(p.near.length)]]);
  while(list.length<3){
   const other=pool.filter(q=>list.every(r=>r.key.grape!==q.key.grape&&r.pair!==q.pair));
   let candidates;
   if(simple){
    const distinct=other.filter(q=>!close(p,q)&&q.pair.split(' & ').every(word=>
     !p.pair.toLowerCase().includes(word.toLowerCase())));
    candidates=(distinct.length?distinct:other).slice(-12)
   }else if(g.level===1){
    candidates=other.slice(0,7)
   }else if(!oldHard){
    // Work from closest structure outwards. Syrah and Shiraz share a key.
    const similar=list.length===1?other.filter(q=>overlap(p,q)):other;
    candidates=(similar.length?similar:other).slice(0,3)
   }else{
    const nearby=p.near.filter(i=>!list.includes(pours[i])).map(i=>pours[i]);
    candidates=[...new Set([...nearby,...other.slice(0,3)])]
   }
   list.push(candidates[pick(candidates.length)])
  }
  for(let j=list.length-1;j>0;j--){
   const i=pick(j+1);[list[i],list[j]]=[list[j],list[i]]
  }
  const ids=Object.freeze(list.map(p=>p.id));
  draws.set(g,{initial,id:g.id,level:g.level,format:g.format,ids});
  return ids
 }
 // A hint never costs points. The second eliminates a wrong bottle in
 // place. The last Easy hint gives the first letters of the grape.
 function clues(g){
  const p=pours[g.id],used=g.hints[g.level]||0;
  const left=hintLimits[g.level]-used;
  const others=used>=2?choices(g).filter(id=>id!==g.id):[];
  const out=others.find(id=>!close(p,pours[id]))??others[0]??null;
  let text=used?(g.level===2?p.location:p.hint):'';
  if(used===3){
   const other=pours[others.find(id=>id!==out)];
   let n=2;
   while(p.grape.slice(0,n)===other.grape.slice(0,n)&&n<p.grape.length)n++;
   const from=p.key.country==='United States'?'the United States':p.key.country;
   text='The grape starts with “'+p.grape.slice(0,n)+'…”. This bottle comes from '+from+'.'
  }
  return {left,used,out,text}
 }
 function hint(g){
  if(g.revealed||g.page!=='call'||g.level===3||!clues(g).left)return false;
  g.hints[g.level]++;return true
 }
 // Feedback for pairs of different grapes that can reasonably fit the clues.
 const shared={
  'Albariño + Pinot Grigio':'Both glasses are dry and crisp with a fresh citrus finish.',
  'Albariño + Sauvignon Blanc':'Both have lively citrus fruit and high acidity.',
  'Chardonnay + Sauvignon Blanc':'Both can show fresh citrus. Look for herbs in Sauvignon Blanc and a rounder texture in many Chardonnays.',
  'Chardonnay + Pinot Grigio':'Both can show apple and pear. Look for the weight of this Chardonnay or the lighter feel of Pinot Grigio.',
  'Chenin Blanc + Riesling':'Both balance a little sweetness with high acidity.',
  'Gewürztraminer + Torrontés':'Both smell intensely floral. The sweetness on the palate is a useful check.',
  'Cabernet Franc + Cabernet Sauvignon':'Both can taste leafy and firm. Look for raspberry and bell pepper in Cabernet Franc, cassis in Cabernet Sauvignon.',
  'Cabernet Sauvignon + Malbec':'Both can be deeply colored with dark fruit. Look for cassis in Cabernet or plum and violet in Malbec.',
  'Gamay + Pinot Noir':'Both show red fruit with gentle tannin. A hint of banana candy points toward this Gamay.',
  'Grenache + Zinfandel':'Both have ripe berries, a full body and a warm finish.',
  'Malbec + Syrah':'Both can show dark fruit and violet. A peppery note would favor Syrah over Malbec.',
  'Cabernet Sauvignon + Merlot':'Both have dark fruit and a touch of oak.',
  'Nebbiolo + Sangiovese':'Both have cherry, mouthwatering acidity and a firm grip.',
  'Sangiovese + Tempranillo':'Both have red fruit, lively acidity and a savory finish.',
  'Syrah + Zinfandel':'Both can show dark berries and spice. Olive or smoke favors Syrah. Jammy fruit and warmth can suggest Zinfandel.'
 };
 function overlap(p,q){
  if(p.key.grape===q.key.grape)return p.grape!==q.grape?'Syrah and Shiraz are the same grape.':'You got the grape right.';
  return shared[[p.key.grape,q.key.grape].sort().join(' + ')]
 }
 function score(g,guess=g.guess){
  if(g.level===3)return null;
  if(g.legacyPicks)return previousScore(g);
  if(!choices(g).includes(guess)||guess===clues(g).out)return null;
  const p=pours[g.id],q=pours[guess];
  // The player picks a grape. A different example of that grape behind the
  // same button must not change the points. Keep completed slips as awarded.
  let partial=close(p,q);
  if(g.level===2&&g.format!==2)partial=overlap(p,q);
  if(g.level===1&&g.format===3&&(!g.revealed||g.byVariety))partial=ranked(p).nearby.has(q.key.grape);
  return {earned:p===q?2:partial?1:0,possible:2,guessed:q}
 }
 function blank(){return Array.from({length:3},()=>({n:0,earned:0,possible:0}))}
 function fresh(){return {format:3,hints:[0,0,0],guess:null}}
 // An older glass only has aggregate points and the current scorecard.
 // Each point lost can rule out at most one perfect glass. Never assume
 // a partial score was a perfect identification.
 function fullScores(g){
  return g.totals.map(({n,earned,possible},level)=>{
   const known=g.fullScores?.[level];
   if(Number.isSafeInteger(known)&&known>=0&&known<=n&&known*2<=earned)return known;
   const current=g.revealed&&g.level===level?score(g):null;
   const loss=current?current.possible-current.earned:0;
   const guaranteed=Math.max(0,n-(possible-earned)+Math.max(0,loss-1),current&&loss===0?1:0);
   return Math.min(n,Math.floor(earned/2),guaranteed)
  })
 }
 function commit(g,guess=null){
  if(g.revealed||g.seen.length!==5)return false;
  if(g.level!==3){
   if(g.page!=='call')return false;
   const result=score(g,guess);
   if(!result)return false;
   g.fullScores=fullScores(g);
   if(result.earned===result.possible)g.fullScores[g.level]++;
   const t=g.totals[g.level];
   t.n++;t.earned+=result.earned;t.possible+=result.possible;
   if(g.level===1&&g.format===3)g.byVariety=true;
   g.guess=guess
  }else if(g.page!=='glass'||guess!==null)return false;
  g.revealed=true;g.view=5;g.page=g.level===3?'glass':'result';return true
 }

 // V78 scores came from several independent picks. Only completed scorecards
 // use this read-only path. No old answers are submitted on a player's behalf.
 function previousScore(g){
  const p=pours[g.id],picks=g.legacyPicks;
  const keys=[p.red?'tannin':'sweet','grape','country'];
  const fields=g.level===0?keys:(g.level===1?['grape','climate','country','region']:
   ['grape','climate','country','region','sub','app','age'].filter(k=>p.key[k]));
  const rows=[];
  for(const k of fields){
   const guess=picks[k],answer=p.key[k];
   const values=k==='age'?ages[+p.red]:k==='climate'?[C,M,W]:k==='tannin'?grip:
    k==='sweet'?['Dry','Off-dry']:pours.filter(q=>q.red===p.red).map(q=>q.key[k]);
   if(!guess||!values.includes(guess))return null;
   const similar=k==='age'?p.age.includes(values.indexOf(guess)):
    k==='climate'?p.climates.includes(guess):
    !['tannin','sweet'].includes(k)&&p.near.some(id=>pours[id].key[k]===guess);
   rows.push({k,answer,guess,points:answer===guess?2:similar?1:0})
  }
  return {rows,earned:rows.reduce((n,r)=>n+r.points,0),possible:2*rows.length}
 }
 function upgrade(g){
  // Unfinished pours keep their clues, hint counts and scores. Only the
  // Hard alternatives need a new draw to avoid indistinguishable buttons.
  if(g.format===2&&!g.revealed)g.format=3;
  if('format' in g)return;
  if(!('level' in g)&&!('picks' in g)&&!('totals' in g)&&!('page' in g)){
   // Reveals from the original unscored tasting stay unscored.
   Object.assign(g,{page:'glass',level:g.revealed?3:0,legacyReveal:g.revealed,totals:blank()})
  }else if(g.revealed&&g.level!==3){
   g.legacyPicks=g.picks
  }
  delete g.picks;
  Object.assign(g,fresh())
 }
 function valid(g){
  const natural=n=>Number.isSafeInteger(n)&&n>=0;
  if(![2,3].includes(g.format)||!natural(g.level)||g.level>=difficulty.length||!['glass','call','result'].includes(g.page))return false;
  if(!Array.isArray(g.totals)||g.totals.length!==3||!g.totals.every(t=>t&&natural(t.n)&&natural(t.earned)&&natural(t.possible)&&
    t.earned<=t.possible&&t.possible>=2*t.n&&t.possible<=14*t.n))return false;
  if(!Array.isArray(g.hints)||g.hints.length!==3||!g.hints.every((v,i)=>natural(v)&&v<=hintLimits[i]))return false;
  if(g.seen.length!==5&&(g.page!=='glass'||g.hints.some(Boolean)))return false;
  if(g.level===3&&g.page!=='glass')return false;
  if(g.page==='call'&&g.revealed||g.page==='result'&&!g.revealed)return false;
  if('byVariety' in g&&!(g.byVariety===true&&g.revealed&&g.level===1&&g.format===3&&!g.legacyPicks))return false;
  if(!g.revealed||g.level===3)return g.guess===null&&!g.legacyPicks;
  return !!g.totals[g.level].n&&!!score(g)
 }
 return {pours,difficulty,titles,choices,clues,hint,score,overlap,commit,valid,upgrade,blank,fresh,fullScores}
})();
;
/* tasting.js */
// The glass, used hints and lifetime points share one atomic save.
// They never write to a shift, quiz, flashcard schedule or atlas record.
const tasting=(()=>{
 const storage='sommGlassV1';
 const profiles=new Map(tastingWines.map(p=>[p.id,p]));
 const clues=['Sight','Nose','Palate','Structure','Cellar'];
 const actions=['Tilt the glass','Swirl & smell','Take a sip','Check structure','Read the finish','Reveal bottle','Pour next wine'];
 const names=['Sight','Nose','Palate','Structure','Winemaking'];
 const icons=[
  '<path fill="currentColor" d="M1 8h2V6h2V5h3V4h5v1h3v1h2v2h2v4h-2v2h-2v1h-3v1H8v-1H5v-1H3v-2H1z"/><path fill="#421e39" d="M6 8h2V6h5v2h2v4h-2v2H8v-2H6z"/><path fill="#fff4cb" d="M8 7h3v3H8z"/>',
  '<path fill="currentColor" d="M2 16h5v-2h2v-3H7V9H5V4h2V2h3v2H8v4h2v2h2v5h-2v2H8v1H2zM13 7h2V3h2v3h-1v2h-1v3h2v4h-2v-3h-2z"/>',
  '<path fill="currentColor" d="M4 2h12v7h-1v2h-2v1h-2v5h4v2H5v-2h4v-5H7v-1H5V9H4z"/><path fill="#63243e" d="M6 4h8v5H6z"/><path fill="#de5962" d="M6 6h8v3H6z"/>',
  '<path fill="currentColor" d="M2 12h4v5H2zM8 7h4v10H8zM14 3h4v14h-4z"/>',
  '<path fill="currentColor" d="M4 2h12v2h2v12h-2v2H4v-2H2V4h2z"/><path fill="#693442" d="M2 5h16v2H2zM2 13h16v2H2zM6 2h1v16H6zm7 0h1v16h-1z"/><path fill="#fff2ba" d="M4 8h2v4H4z"/>'
 ];
 const valid=id=>Number.isInteger(id)&&profiles.has(id);
 const D=deductions;
 let glass,raw,warning='',stage,back,lastTap,positions={},protectedGlass=false;
 const still=()=>document.body.classList.contains('still')||matchMedia('(prefers-reduced-motion: reduce)').matches;
 // A quick second tap can land on a new button at the same coordinates
 // (e.g. the first hint replacing Pick). Keyboard activation stays immediate.
 function repeated(e){
  if(!e||!e.detail||!Number.isFinite(e.clientX))return false;
  const x=e.clientX,y=e.clientY,time=performance.now();
  if(lastTap&&time-lastTap.time<275&&Math.hypot(x-lastTap.x,y-lastTap.y)<25)return true;
  lastTap={x,y,time};return false
 }
 function pour(remaining=[],last,level=0,totals=D.blank()){
  const order=remaining.length?remaining:mix([...profiles.keys()]);
  // Start with red against the linen, then alternate while both colours last.
  const lastColour=last==null?0:cellar[last].color;
  const next=order.findIndex(id=>cellar[id].color!==lastColour);
  const [id]=order.splice(next<0?0:next,1);
  return {id,remaining:order,seen:[],view:-1,revealed:false,level,page:'glass',totals,...D.fresh()}
 }
 function validGlass(g){
  if(!g||!valid(g.id)||!Array.isArray(g.remaining)||!g.remaining.every(valid)||
    new Set([g.id,...g.remaining]).size!==g.remaining.length+1)return false;
  return Array.isArray(g.seen)&&new Set(g.seen).size===g.seen.length&&g.seen.every(i=>Number.isInteger(i)&&i>=0&&i<5)&&
    typeof g.revealed==='boolean'&&(!g.revealed||g.seen.length===5)&&
    (g.view===-1?!g.seen.length:g.view===5?g.revealed:g.seen.includes(g.view))
 }
 function load(){
  const value=read(storage);
  if(glass&&value===raw)return;
  raw=value;warning='';protectedGlass=false;positions={};
  if(raw!=null)try{
   const saved=JSON.parse(raw);
   if(!validGlass(saved))throw Error();
   D.upgrade(saved);
   if(!D.valid(saved))throw Error();
   glass=saved;return
  }catch{protectedGlass=true;warning='Saved glass unreadable. This tasting is temporary.'}
  glass=pour();save()
 }
 // The Academy row can show progress without starting or changing a pour.
 function status(){
  try{
   const value=read(storage),g=glass&&raw===value?glass:JSON.parse(value);
   if(!validGlass(g))return '';
   if(g.revealed)return g.level===3||g.level==null?'Revealed':'View score';
   if(g.page==='call')return 'Pick grape';
   return g.seen.length?g.seen.length+'/5 clues':''
  }catch{return ''}
 }
 function save(){
  if(protectedGlass)return;
  if(read(storage)!==raw){protectedGlass=true;warning='Another tab changed this pour. Reopen Blind Tasting to load it.';return}
  const json=JSON.stringify(glass);
  if(json===raw||storeValue(storage,json)){raw=json;warning=''}
  else warning='This glass will reset when you reload. Storage is unavailable.'
 }
 function grid(p){
  const levels=['None','Low','Med−','Medium','Med+','High'];
  const weight=['','Light','Med−','Medium','Med+','Full'];
  return '<dl class="glassGrid">'+['Acidity','Body','Alcohol','Tannin'].map((label,i)=>{
   const n=p.structure[i],v=(i===1?weight:levels)[n];
   return '<div><dt>'+label+'</dt><dd>'+v+'<span class="glassMeter" aria-hidden="true">'+
    Array.from({length:5},(_,j)=>'<i'+(j<n?' class="lit"':'')+'></i>').join('')+'</span></dd></div>'
  }).join('')+'</dl>'
 }
 function note(){
  const {id,view,seen,revealed}=glass,p=profiles.get(id),wine=cellar[id];
  let tag=names[view],title='',copy='';
  if(view===-1){
   tag='Tasting room';title='What’s in the glass?';
   copy=still()?'Tap the glass or a clue below.':'Tap for clues or drag sideways to tilt the glass.';
   copy+=glass.level===3?' Explore all five to reveal the bottle.':' Use all five to name the grape.'
  }else if(view===0){
   title=p.sight[0];copy=p.sight[1]
  }else if(view===1){
   title='After a swirl';copy=p.nose
  }else if(view===2){
   title='On the palate';copy=p.palate
  }else if(view===4){
   title='Cellar clues';copy=p.cellarClue
  }else if(view===5){
   const [label,...area]=wine.label.split(', ');
   const location=[...new Set([...area,wine.country])].join(', ');
   const style=wine.style.split(' · ').map(s=>s.replace(/^Off-dry .+$/,'Off-dry'))
    .filter(s=>!s.includes('-led')&&!label.includes(s)&&!s.startsWith('Napa side')&&!s.includes('village')&&s!=='Village');
   const grape=label.includes(wine.grape)?'':wine.grape+(wine.style.includes('-led')?' blend':'');
   tag='Bottle revealed';title=label;
   copy=[location,[grape,...style].filter(Boolean).join(' · ')].filter(Boolean).join('<br>')
  }
  const progress=revealed?(wine.color?'Red wine':'White wine'):seen.length+' of 5 clues';
  return '<div class="glassMeta"><span class="kicker">'+tag+'</span><i></i><span>'+progress+'</span></div>'+
    (view===3?grid(p):'<h3>'+title+'</h3><p>'+copy+'</p>')
 }
 function next(){
  const i=clues.findIndex((_,i)=>!glass.seen.includes(i));
  if(i>=0)return i;
  return glass.view===5?6:5
 }
 function update(action=-1){
  const {id,seen,view,revealed}=glass;
  $('glassNote').innerHTML=note();$('glassNote').scrollTop=0;
  if(view===5&&revealed&&glass.level===3){
   const p=profiles.get(id);
   QuestionFeedback.mount($('glassNote'),{code:'BLIND-'+id+'-3',q:'What’s in the glass?',
    a:cellar[id].label,why:[p.sight[0],p.nose,p.palate,p.cellarClue].join(' · ')},'Blind tasting','Unscored reveal')
  }
  const message=$('glassWarning');
  message.textContent=warning;message.hidden=!warning;
  const step=next();
  const label=step===5&&glass.level!==3?(revealed?'View score':'Pick the grape'):
   revealed&&view!==5?'View bottle':step===0&&still()?'Check sight':actions[step];
  $('glassNext').textContent=label;
  const colour=cellar[id].color?'red':'white';
  $('glassTouch').setAttribute('aria-label','Glass of '+colour+' wine. '+label);
  clues.forEach((name,i)=>{
   const button=$('glassTab'+i),done=seen.includes(i);
   button.setAttribute('aria-pressed',String(view===i));
   button.setAttribute('aria-label',(i===4?'Cellar, winemaking':name)+(done?', observed':''));
   button.dataset.seen=String(done)
  });
  stage.paint(profiles.get(id).hue,seen.includes(2),revealed,action)
 }
 function active(){return !!stage&&box.open&&screen==='folio'&&box.dataset.page==='tasting'}
 function observe(i,e){
  if(!active()||!Number.isInteger(i)||i<0||i>=clues.length||repeated(e))return;
  if(glass.view===i){
   stage.paint(profiles.get(glass.id).hue,glass.seen.includes(2),glass.revealed,i);
   return
  }
  if(!glass.seen.includes(i))glass.seen.push(i);
  glass.view=i;save();update(i)
 }
 function advance(e){
  if(!active()||repeated(e))return;
  const i=next();
  if(i<5)return observe(i);
  if(i===5){
   if(glass.level!==3){
    glass.page=glass.revealed?'result':'call';save();return render()
   }
   if(glass.revealed)glass.view=5;
   else{
    D.commit(glass);
    box.querySelector('.pourLevel')?.remove();
    mountLevel()
   }
   save();update(5)
  }else nextWine()
 }
 // Horizontal drags control the glass directly. A drag releases into the
 // sight clue and consumes its own click, so it cannot skip the next clue.
 function bindGlass(button){
  let start=null,dragged=false;
  button.onpointerdown=e=>{
   if(!e.isPrimary||e.button!==0||!active())return;
   start={x:e.clientX,id:e.pointerId,quiet:still()};dragged=false;button.setPointerCapture(e.pointerId)
  };
  button.onpointermove=e=>{
   if(start?.id!==e.pointerId||!active())return;
   const dx=e.clientX-start.x;
   if(!dragged){
    if(Math.abs(dx)<9)return;
    dragged=true
   }
   if(!start.quiet)stage.tilt(dx/button.clientWidth*1.55)
  };
  button.onpointerup=e=>{
   if(start?.id!==e.pointerId)return;
   const quiet=start.quiet;start=null;
   if(dragged&&!quiet&&button.isConnected!==false)observe(0)
  };
  button.onpointercancel=button.onlostpointercapture=e=>{
   if(start?.id!==e.pointerId)return;
   start=null;if(dragged&&active()&&button.isConnected!==false)stage.paint(profiles.get(glass.id).hue,glass.seen.includes(2),glass.revealed)
  };
  button.onclick=e=>{if(button.isConnected!==false&&(!dragged||e.detail===0&&!e.pointerType))advance(e);dragged=false}
 }
 function unmount(){stage?.dispose();stage=null}
 function release(){unmount();tastingArt.clear();lastTap=null}
 function remember(){
  if(glass.page==='glass')positions.note=$('glassNote').scrollTop;
  else positions[glass.page]=box.querySelector('.folioScroll').scrollTop
 }
 function leave(e){
  if(!(active()||onPage('call')||onPage('tastingResult'))||repeated(e))return;
  remember();release();back()
 }
 function open(){
  if(screen!=='folio'||!box.open||box.dataset.page!=='academy')return;
  back=academy.returnPage();load();render()
 }
 function render(){
  unmount();
  if(glass.page==='call')return callSheet();
  if(glass.page==='result')return resultSheet();
  const tabs='<div class="glassTabs" role="group" aria-label="Explore tasting clues">'+clues.map((name,i)=>
   '<button type="button" id="glassTab'+i+'" onclick="tasting.observe('+i+',event)"><svg aria-hidden="true" viewBox="0 0 21 21" shape-rendering="crispEdges">'+icons[i]+'</svg><span>'+name+'</span></button>'
  ).join('')+'</div>';
  const content='<div class="tastingRoom"><button type="button" id="glassTouch">'+
    '<canvas id="glassScene" aria-hidden="true"></canvas></button>'+
    '<div id="glassNote" aria-live="polite" aria-atomic="true"></div></div><div hidden id="glassWarning" role="alert" class="warning"></div>';
  const action='<button type="button" class="primary" id="glassNext" onclick="tasting.advance(event)"></button>';
  folio('Blind Tasting',content,action,leave,'Academy','tasting',tabs);
  mountLevel();
  stage=tastingArt.mount($('glassScene'));bindGlass($('glassTouch'));update();
  if(positions.note){$('glassNote').scrollTop=positions.note;positions.note=0}
 }
 function onPage(name){return screen==='folio'&&box.open&&box.dataset.page===name}
 function mountLevel(){
  const label=D.difficulty[glass.level];
  const selector='<label class="pourLevel"><span id="levelText" aria-hidden="true">'+label+'</span><select aria-label="Tasting difficulty" onchange="tasting.level(Number(this.value))">'+
   D.difficulty.map((v,i)=>'<option value="'+i+'" '+(glass.level===i?'selected':'')+'>'+v+'</option>').join('')+'</select></label>';
  box.querySelector('.folioTop').insertAdjacentHTML('beforeend',glass.revealed?'<span class="fixedLevel">'+label+'</span>':selector)
 }
 function level(i){
  if(!glass||glass.revealed||!Number.isInteger(i)||!D.difficulty[i]||glass.level===i||
    (!active()&&!onPage('call')))return;
  glass.level=i;positions={};
  if(i===3)glass.page='glass';
  save();
  if(onPage('call'))render();
  else{$('levelText').textContent=D.difficulty[i];update()}
 }
 function nextWine(e){
  if(!glass?.revealed||(!active()&&!onPage('tastingResult'))||repeated(e))return;
  positions={};
  const fullScores=D.fullScores(glass);
  glass=pour(glass.remaining,glass.id,glass.legacyReveal?0:glass.level,glass.totals);
  glass.fullScores=fullScores;
  save();render()
 }
 function trophyScores(){
  // Opening Profile must never create a new pour or advance an unfinished glass.
  try{
   const g=JSON.parse(read(storage));
   if(validGlass(g)){
    D.upgrade(g);
    if(D.valid(g))return D.fullScores(g)
   }
  }catch{}
  return [0,0,0]
 }
 function review(e){
  if((!onPage('call')&&!onPage('tastingResult'))||repeated(e))return;
  remember();glass.page='glass';
  if(glass.view===5)glass.view=glass.seen.at(-1);
  save();render()
 }
 function paintBottle(reveal,action=-1){
  mountLevel();
  stage=tastingArt.mount($('callScene'));
  stage.paint(profiles.get(glass.id).hue,true,reveal,action);
  displayWarning();
  if(positions[glass.page])box.querySelector('.folioScroll').scrollTop=positions[glass.page]
 }
 function displayWarning(){
  $('glassWarning').textContent=warning;$('glassWarning').hidden=!warning
 }
 const banner='<div hidden id="glassWarning" role="alert" class="warning"></div>';
 const shortcuts='<button type="button" class="folioReturn" data-back onclick="tasting.leave(event)">Academy</button>'+
  '<button type="button" class="reviewClues" onclick="exitFolio(event)">Clues</button>';
 const scene='<div class="callArt"><canvas id="callScene" aria-hidden="true"></canvas></div>';
 const levelName=(k,x)=>k==='grape'&&x==='Syrah'?'Syrah / Shiraz':x;
 const star='<svg aria-hidden="true" viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="currentColor" d="M7 0h2v3h2v2h5v2h-2v2h-2v3h1v3h-2v-1H9v-1H7v1H5v1H3v-3h1V9H2V7H0V5h5V3h2z"/></svg>';
 const bottle='<svg class="guessIcon" viewBox="0 0 18 32" aria-hidden="true" shape-rendering="crispEdges">'+
   '<path fill="#171226" d="M5 0h8v9h2v2h2v20H1V11h2V9h2z"/>'+
   '<path fill="#386157" d="M6 4h6v6h2v2h2v17H2V12h2v-2h2z"/>'+
   '<path fill="#20373b" d="M11 6h1v4h2v2h2v17H4v-2h8V13h-1z"/>'+
   '<path fill="#a6d7b6" d="M7 6h1v5H6v3H4v-2h2v-2h1z"/>'+
   '<path fill="currentColor" d="M6 0h6v5H6zM2 15h14v11H2z"/>'+
   '<path fill="#fff2c0" d="M6 1h6v1H6zM2 15h14v1H2z"/>'+
   '<path fill="#704055" d="M8 17h3v1H9v1H8zM5 19h2v2H5zm3 0h2v2H8zm3 0h2v2h-2zm-4 3h2v2H7zm3 0h2v2h-2z"/></svg>';
 function option(id,i){
  return '<button type="button" class="guessWine" id="wineChoice'+i+'" onclick="tasting.guess('+id+',event)">'+
   bottle+'<b>'+D.pours[id].grape+'</b></button>'
 }
 function callSheet(){
  if(!glass.revealed)Studio.start(glass);
  const profile=D.pours[glass.id],p=profiles.get(glass.id),wine=cellar[glass.id];
  const nose=wine.fruit.charAt(0).toUpperCase()+wine.fruit.slice(1);
  const recap='<div class="wineRecap"><div class="wineSight"><h3>'+p.sight[0]+'</h3><span>'+(profile.key.sweet||'Dry')+'</span></div>'+
   '<p class="wineNose">'+nose+'.</p><p>'+profile.finish+'</p>'+
   (glass.level===2?'<p class="wineAge">'+profile.development+'</p>':'')+grid(p)+'</div>';
  const picks='<div class="bottlePicks" role="group" aria-label="Pick the grape">'+D.choices(glass).map(option).join('')+'</div>';
  const art='<div class="callArt"><canvas id="callScene" aria-hidden="true"></canvas>'+
   '<div id="wineHint" role="status" aria-live="polite" aria-atomic="true"></div></div>';
  const body=banner+'<div class="callSheet">'+art+recap+'</div>';
  const action='<button class="primary" id="getHint" type="button" onclick="tasting.hint(event)">'+star+'<span id="hintCount"></span></button>';
  folio('Which grape?',body,shortcuts+action,review,'','call',picks);
  paintBottle(false);syncHints()
 }
 function syncHints(){
  const {left,out,text}=D.clues(glass);
  const ids=D.choices(glass);
  ids.forEach((id,i)=>{
   const choice=$('wineChoice'+i);
   choice.disabled=id===out
  });
  const button=$('getHint');
  button.disabled=!left;
  $('hintCount').textContent=left?'Hint · '+left+' left':'Hints used';
  const notice=$('wineHint');
  notice.textContent=text;
  if(out!==null)notice.setAttribute('aria-label',text+' '+D.pours[out].grape+' ruled out.');
  displayWarning()
 }
 function hint(e){
  if(!onPage('call')||repeated(e)||!D.hint(glass))return;
  save();syncHints();
  const scroll=box.querySelector('.folioScroll');
  const hint=$('wineHint');
  if(scroll.scrollTop>0){
   const clipped=scroll.getBoundingClientRect().top-hint.getBoundingClientRect().top;
   if(clipped>0)scroll.scrollTop-=clipped+5
  }
 }
 function guess(id,e){
  if(!onPage('call')||repeated(e)||!D.commit(glass,id))return;
  save();unmount();resultSheet(true);
  if(id===glass.id)piano.answer(true)
 }
 function scoreRow({k,answer,guess,points}){
  const desc=['Miss','Close','Match'][points];
  return '<div class="scoreRow" data-points="'+points+'"><div><span>'+D.titles[k]+'</span>'+
   '<b>'+levelName(k,answer)+'</b>'+(points===2?'':'<small>You chose '+levelName(k,guess)+'</small>')+
   '</div><div class="callCredit"><span>'+desc+'</span> <b>'+points+'/2</b></div></div>'
 }
 function comparePours(p,q){
  const column=w=>'<div><b>'+w.grape+'</b><span>'+w.place+'</span><strong>'+w.pair+'</strong></div>';
  return '<section class="pourCompare"><h3>Compare two pours</h3>'+column(p)+column(q)+'</section>'
 }
 function resultSheet(justOpened=false){
  const wine=cellar[glass.id],profile=D.pours[glass.id];
  const {earned,possible,rows,guessed}=D.score(glass);
  const total=glass.totals[glass.level],key=profile.key;
  const grape=wine.label.includes(wine.grape)?'':wine.grape+(wine.style.includes('-led')?' blend':'');
  const sub=[grape,wine.label.includes(wine.country)?'':wine.country].filter(Boolean).join(' · ');
  const label='<div class="callLabel"><div><h3>'+wine.label+'</h3><p>'+sub+'</p></div>'+
   '<div class="callPoints" aria-label="'+earned+' out of '+possible+' points"><b>'+earned+'</b><span>/ '+possible+'</span></div></div>';
  const title=rows?'Bottle revealed':['Bottle revealed','Close call!','You got it!'][earned];
  const pick=rows||earned===2?'':'<p class="yourPick">You picked '+guessed.grape+
   (glass.format===2&&glass.level?' ('+guessed.place+')':'')+'.'+(earned===1?' '+D.overlap(profile,guessed):'')+'</p>';
  const comparison=!rows&&earned<2&&glass.format===3?comparePours(profile,guessed):'';
  const debrief='<div class="callExplanation">'+pick+'<h3>Reading the glass</h3><p>'+profile.why+'</p></div>';
  const origin=[key.region,key.sub,key.app].filter(Boolean).join(' · ');
  const details=rows?'<div class="callGroup">'+rows.map(scoreRow).join('')+'</div>':
   '<div class="wineFacts"><p>'+origin+'</p><p>'+key.climate+' climate · <span>Est. '+key.age+'</span></p></div>';
  const overall=total.n>1?'<p class="callTotals">'+D.difficulty[glass.level]+' · '+total.n+' wines · '+Math.round(100*total.earned/total.possible)+'% of points earned</p>':'';
  const body=banner+'<div class="resultSheet">'+scene+'<div class="callPad">'+label+debrief+details+comparison+overall+'</div></div>';
  folio(title,body,shortcuts+'<button type="button" class="primary" onclick="tasting.nextWine(event)">Next wine</button>',review,'','tastingResult');
  const clue=[profiles.get(glass.id).sight[0],key.sweet||'Dry',wine.fruit,profile.finish,glass.level===2?profile.development:''].filter(Boolean).join(' · ');
  const reportItem={
   code:'BLIND-'+glass.id+'-'+glass.level,q:(rows?'Identify the wine':'Which grape?')+' · '+clue,
   a:rows?rows.map(r=>D.titles[r.k]+' — '+levelName(r.k,r.answer)).join(' / '):profile.grape,
   options:rows?[]:D.choices(glass).map(id=>D.pours[id].grape),why:profile.why
  };
  QuestionFeedback.mount(box.querySelector('.callPad'),reportItem,'Blind tasting',D.difficulty[glass.level]);
  if(justOpened)Studio.record(reportItem,'Blind tasting',earned===possible?'correct':'incorrect',guessed?.grape||'',glass);
  paintBottle(true,justOpened&&earned===2?5:-1)
 }
 return {open,observe,advance,release,leave,status,level,hint,guess,nextWine,trophyScores,get temporary(){return !!warning}}
})();
;
/* journal-data.js */
// A real pour belongs to the person who tasted it. No age, grape or origin
// is inferred from the simulated cellar. Compare only supplied pairs.
const journalModel=(function(){
 const colors=[
  ['Straw','#f8eb9a'],['Lemon','#f5d049'],['Gold','#eba62d'],['Amber','#c66523'],
  ['Pink','#ff8a94'],['Ruby','#bc2042'],['Garnet','#872231'],['Purple','#5d174b']
 ];
 const families={
  color:colors.map(x=>x[0]),
  fruit:['Citrus','Apple','Pear','Peach','Tropical','Cherry','Strawberry','Raspberry','Plum','Blackberry','Cassis','Dried fruit'],
  other:['Flowers','Herbs','Pepper','Earth','Mineral','Leather','Vanilla','Toast','Spice','Butter','Honey','Tobacco']
 };
 const scale=['Low','Med−','Med','Med+','High'];
 const structure={
  Sweetness:['Dry','Off-dry','Medium','Sweet'],
  Acidity:scale,Tannin:['None',...scale],Alcohol:scale,
  Body:['Light','Med−','Med','Med+','Full'],
  Oak:['None','Subtle','Moderate','Strong']
 };
 const fields={grape:'Grape',country:'Country',region:'Region',age:'Age'};
 const words=['grape','country','region'];
 const limits={wine:120,producer:100,vintage:4,grape:70,country:60,region:100,note:540,lesson:540};
 const ages=['0–2 years','3–5 years','6–10 years','11+ years'];
 const ranges=[[0,2],[3,5],[6,10],[11]];
 function years(t,i){
  const [min,max]=ranges[i],yr=Number(t.date.slice(0,4));
  return max==null?(yr-min)+' or earlier':(yr-max)+'–'+(yr-min)
 }
 function ageOf(t){
  const v=Number(t.actual.vintage);
  if(!v)return -1;
  const age=Number(t.date.slice(0,4))-v;
  return ranges.findIndex(([a,b=Infinity])=>age>=a&&age<=b)
 }
 function today(){
  const d=new Date();
  return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-')
 }
 let dateFormat;
 function stamp(t){
  dateFormat??=new Intl.DateTimeFormat('en-US',{month:'short',day:'numeric',year:'numeric'});
  return dateFormat.format(new Date(t.date+'T12:00:00'))
 }
 const identity=()=>({grape:'',country:'',region:''});
 const label=()=>({...identity(),producer:'',wine:'',vintage:'',lesson:''});
 function start(id){
  return {id,date:today(),step:0,color:'',fruit:[],other:[],feel:{},note:'',
   call:{...identity(),age:-1},actual:label()}
 }
 const clean=s=>s.trim().replace(/\s+/g,' ');
 const fold=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/['’\.]/g,'').replace(/[^\p{L}\p{N}]+/gu,' ').trim();
 const aliases={
  grape:{'cab sauv':'cabernet sauvignon','cab franc':'cabernet franc','sauv blanc':'sauvignon blanc','shiraz':'syrah','pinot grigio':'pinot gris','garnacha':'grenache','primitivo':'zinfandel','chard':'chardonnay','riesling renano':'riesling'},
  country:{us:'united states',usa:'united states','united states of america':'united states',nz:'new zealand','espana':'spain',italia:'italy',deutschland:'germany'},
  region:{bourgogne:'burgundy',piemonte:'piedmont',toscana:'tuscany',rhone:'rhone valley',loire:'loire valley',napa:'napa valley',willamette:'willamette valley','mosel valley':'mosel'}
 };
 function key(k,s){
  const f=fold(s);
  return Object.hasOwn(aliases[k],f)?aliases[k][f]:f
 }
 const known=s=>!['','unknown','unsure','n a','na','not sure'].includes(fold(s));
 function called(t){
  return t.call.age>=0||words.some(k=>known(t.call[k]))
 }
 function check(t){
  const {wine,producer,vintage,grape,region}=t.actual;
  if(vintage&&vintage!=='NV'&&(!/^\d{4}$/.test(vintage)||+vintage<1000||+vintage>Number(t.date.slice(0,4))))
   return {field:'vintage',message:'Use a four-digit vintage up to '+t.date.slice(0,4)+', select NV or leave it blank.'};
  if(![wine,producer,grape,region].some(known))
   return {field:'wine',message:'Add the wine name, producer, grape or region to identify this bottle.'};
  return null
 }
 function rows(t){
  return Object.entries(fields).map(([k,title])=>{
   if(k==='age'){
    const i=t.call.age,j=ageOf(t);
    return {k,title,guess:ages[i]||'',answer:t.actual.vintage,from:ages[i],to:ages[j],match:i<0||j<0?null:i===j}
   }
   const guess=clean(t.call[k]),answer=clean(t.actual[k]),from=key(k,guess),to=key(k,answer);
   return {k,title,guess,answer,from,to,match:known(guess)&&known(answer)?from===to:null}
  })
 }
 function stats(items){
  const totals=Object.entries(fields).map(([k,title])=>({k,title,n:0,hits:0}));
  const repeats=new Map();
  for(const t of items)rows(t).forEach((r,i)=>{
   if(r.match===null)return;
   const a=totals[i];a.n++;
   if(r.match){a.hits++;return}
   const id=JSON.stringify([r.k,r.from,r.to]);
   if(!repeats.has(id))repeats.set(id,{id,k:r.k,title:r.title,from:r.guess,to:r.k==='age'?r.to:r.answer,ids:[]});
   repeats.get(id).ids.push(t.id)
  });
  return {totals,patterns:[...repeats.values()].filter(r=>r.ids.length>=2).sort((a,b)=>b.ids.length-a.ids.length)}
 }
 // Only saved entries enter the search index. Correcting a label replaces
 // the entry, so its old search terms can be collected with the old object.
 const searchIndex=new WeakMap();
 function searchable(t){
  let entry=searchIndex.get(t);
  if(entry)return entry;
  const names=words.map(k=>[key(k,t.call[k]),key(k,t.actual[k])]);
  const text=[t.date,stamp(t),t.note,t.color,...t.fruit,...t.other,...Object.values(t.feel),
   ...Object.values(t.actual),ages[t.call.age],...words.flatMap((k,i)=>[t.call[k],...names[i]])];
  entry={hay:fold(text.join(' ')),names};
  searchIndex.set(t,entry);return entry
 }
 function matching(query){
  const q=fold(query);
  if(!q)return ()=>true;
  const parts=q.split(' '),keys=words.map(k=>key(k,q));
  return t=>{
   const {hay,names}=searchable(t);
   return parts.every(s=>hay.includes(s))||names.some((pair,i)=>pair.includes(keys[i]))
  }
 }
 function valid(t){
  const str=(v,k)=>typeof v==='string'&&v.length<=limits[k];
  if(!t||!Number.isSafeInteger(t.id)||t.id<1||typeof t.date!=='string'||!/^\d{4}-\d{2}-\d{2}$/.test(t.date)||
    !Number.isFinite(Date.parse(t.date))||![0,1,2,3].includes(t.step))return false;
  if(!['',...families.color].includes(t.color)||!str(t.note,'note'))return false;
  for(const k of ['fruit','other'])if(!Array.isArray(t[k])||t[k].length!==new Set(t[k]).size||!t[k].every(v=>families[k].includes(v)))return false;
  if(!t.feel||typeof t.feel!=='object'||Array.isArray(t.feel)||Object.entries(t.feel).some(([k,v])=>!Object.hasOwn(structure,k)||!structure[k].includes(v)))return false;
  if(!t.actual||!t.call||!Object.keys(label()).every(k=>str(t.actual[k],k))||!words.every(k=>str(t.call[k],k))||
   ![-1,0,1,2,3].includes(t.call.age))return false;
  return t.step===3?called(t):Object.keys(label()).every(k=>t.actual[k]==='')
 }
 function validBook(b){
  if(!b||b.v!==1||!Number.isSafeInteger(b.next)||b.next<1||!Array.isArray(b.items))return false;
  if(!b.items.every(t=>valid(t)&&t.step===3&&!check(t))||!(b.draft===null||valid(b.draft)))return false;
  const ids=b.items.map(t=>t.id);if(b.draft)ids.push(b.draft.id);
  return ids.every(id=>id<b.next)&&ids.length===new Set(ids).size
 }
 const blank=()=>({v:1,next:1,draft:null,items:[]});
 return {colors,families,structure,fields,words,limits,ages,years,ageOf,stamp,clean,fold,start,blank,validBook,check,called,rows,stats,matching}
})();
;
/* journal-art.js */
// A close-up of the notebook on the terrace, painted only in the journal.
function drawJournal(canvas){
 if(!canvas?.getContext)return;
 const c=canvas.getContext('2d');
 let seed=744;
 const roll=n=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)>>>9)%n;
 const b=(x,y,w,h,col)=>{c.fillStyle=col;c.fillRect(Math.floor(x),Math.floor(y),w,h)};
 const ink='#27152e',dark='#56263b',wood='#8d4041',sun='#ffe6a4',cream='#fff7ce';
 function line(x,y,u,v,col,width=1){
  const n=Math.max(1,Math.abs(x-u),Math.abs(y-v));
  for(let i=0;i<=n;i++)b(x+(u-x)*i/n,y+(v-y)*i/n,width,width,col)
 }
 function oval(x,y,w,h,col){
  for(let i=-h;i<=h;i++){
   const r=Math.round(w*Math.sqrt(1-i*i/(h*h+.4)));
   b(x-r,y+i,2*r+1,1,col)
  }
 }
 function glow(x,y,r,hex){
  const fill=c.createRadialGradient(x,y,0,x,y,r);
  fill.addColorStop(0,hex);fill.addColorStop(1,hex.slice(0,7)+'00');b(x-r,y-r,2*r,2*r,fill)
 }
 function star(x,y){b(x-2,y,5,1,sun);b(x,y-2,1,5,cream)}
 // Late light over the terrace, from the distant ridges to rows of vines.
 ['#675186','#97669b','#c8758b','#ee8a82','#ffa06d','#ffbb72','#fed383'].forEach((col,i)=>b(0,i*8,224,8,col));
 for(let i=0;i<55;i++)b(roll(224),7+roll(31),4+roll(19),roll(2)+1,'#ffd49462');
 glow(114,32,38,'#ffbc59dd');oval(114,34,14,14,'#ffdf7f');oval(114,34,13,13,cream);
 for(let i=0;i<4;i++)b(89+i*12,33+roll(9),20,1,'#ffdfa1');
 for(let x=0;x<224;x++){
  const y=39+6*Math.sin((x-80)/21)+2*Math.sin(x/7)+roll(2);
  b(x,y,1,48,'#985477');b(x,y,1,1,'#dc7b73');
  const z=51+7*Math.cos((x-105)/29)+roll(2);
  b(x,z,1,32,'#593659');b(x,z,1,2,'#b55a62');
  const f=63+6*Math.sin((x-80)/28);
  b(x,f,1,20,'#d98145');b(x,f,1,2,'#ffbe62')
 }
 function tree(x,y,h){
  b(x-1,y-h,2,h,ink);oval(x,y-h*.55,3,Math.floor(h*.39),'#24333a');
  b(x-2,y-h+5,1,h-9,'#486043');b(x-1,y-h+2,1,6,'#8c8541')
 }
 for(const x of [5,13,24,57,148,181,188,219])tree(x,62,13+roll(18));
 b(153,46,25,14,'#ed9b66');b(170,46,8,14,'#9c4c53');
 for(let i=0;i<6;i++)b(149+i,46-i,32-i*2,1,i>4?'#ea7c43':'#943449');
 b(157,34,7,11,'#ffce77');b(162,34,3,11,'#be6156');
 for(let i=0;i<5;i++)b(155+i,34-i,12-i*2,1,'#75344a');
 b(159,37,2,3,dark);for(let x=155;x<178;x+=6)b(x,50,2,4,dark);
 for(let i=0;i<32;i++)oval(135+roll(64),58+roll(5),3+roll(5),2+roll(3),roll(2)?'#71374f':'#354441');
 for(let y=0;y<17;y++)for(let i=-17;i<18;i++){
  const x=115+i*(6+y*.68);
  b(x,66+y,4+(y>>2),1,roll(3)?'#39403c':'#553240');b(x,66+y,2+roll(2),1,roll(2)?'#aa773b':'#718041')
 }
 // Vine trellis and the edge of the tasting table.
 for(const x of [0,211]){b(x,0,13,82,ink);b(x+5,0,3,82,dark);b(x+10,0,1,82,wood)}
 for(let k=0;k<2;k++){
  for(let j=0;j<85;j++){
   const x=roll(78),y=roll(5+Math.floor(34*(1-x/78)**2));
   const a=k?223-x:x;
   const col=['#1b2434','#214339','#41603d','#566632','#213037'][roll(5)];
   oval(a,y,2+roll(4),2+roll(4),col);b(a-2,y+2,3,2,roll(3)?col:'#b68937')
  }
  for(let j=0;j<18;j++){const x=roll(10);b(k?205-x:12+x,20+roll(23),3,4,'#456342')}
 }
 for(const x of [24,201])for(let j=0;j<4;j++)for(let i=0;i<4-j;i++){
  const u=x+i*4+j*2,y=21+4*j;oval(u,y,2,2,'#643350');b(u-1,y-1,2,1,'#bf6174')
 }
 b(0,77,224,49,dark);
 for(let y=78;y<126;y+=8){
  b(0,y,224,7,wood);b(0,y,224,1,'#cf7148');
  for(let i=0;i<24;i++)b(roll(224),y+1+roll(6),3+roll(19),1,roll(2)?'#ffb25f44':'#4116384c')
 }
 glow(132,91,59,'#ffb35f89');
 // The wrapped bottle, tied with twine.
 oval(43,105,27,4,'#421831');b(34,25,14,3,ink);
 for(let y=0;y<78;y++){
  const w=y<5?8:Math.round(Math.min(16,6+Math.max(0,y-13)*.6))-(y>74?1:0);
  b(41-w,y+27,2*w+1,1,ink);b(42-w,y+27,2*w-1,1,'#584059');b(43-w,y+27,3,1,'#825969');
  b(41+w-4,y+27,3,1,'#ac6863');b(41+w-2,y+27,1,1,'#eda853');
  if(y>24){b(34+(y>>5),y+27,3,1,'#3d2947');b(46-(y>>5),y+27,2,1,'#714562')}
 }
 b(34,30,14,3,'#905568');b(32,45,18,3,ink);b(33,45,16,1,'#f6bb60');
 line(47,46,53,53,sun);line(48,46,55,44,sun);line(55,44,54,48,sun);line(54,48,49,46,sun);
 b(31,67,21,22,'#b76b50');b(31,66,20,21,'#ffe691');
 b(34,69,14,15,'#fff5c3');b(40,72,3,9,'#76213e');b(38,73,3,2,'#76213e');b(38,80,7,1,'#76213e');
 // Glass with a ruby meniscus and a thin reflected rim.
 oval(77,105,14,3,'#51213b');oval(77,103,12,2,'#e79b78');b(68,102,18,1,sun);
 b(75,78,4,24,'#eda578');b(76,78,1,23,cream);b(77,79,1,21,'#8b4b51');
 for(let i=0;i<34;i++){
  const w=i<18?13+Math.floor(i/4):Math.round(17*Math.sqrt(1-((i-17)/16.2)**2));
  b(77-w,46+i,2*w+1,1,i<15?'#fff8dc54':i===15?'#fc5363':i<20?'#b51f48':'#681435');
  b(77-w,46+i,1,1,cream);b(77+w,46+i,1,1,sun);if(i>15&&i<29)b(79-w,46+i,2,1,'#ef4861')
 }
 b(64,46,27,1,cream);b(65,50,2,7,cream);b(88,61,3,3,'#ff8b81');star(90,45);
 // An open field notebook, ribbon and gilded pen.
 for(let y=0;y<32;y++){
  const w=32+Math.floor(y*.34);
  b(142-w-3,88+y,w*2+6,1,ink);b(142-w-2,86+y,w*2+4,1,'#832342');
  for(let i=-w;i<=w;i++){
   const d=Math.abs(i),fold=Math.max(0,3-Math.floor(d/4))+(d>w-5?1:0);
   b(142+i,82+y+fold,1,1,y>28?'#ce8048':d<2?'#bd7449':d<6?'#ebae67':i>0?'#ffe5a4':'#fff2c1')
  }
 }
 for(let i=0;i<6;i++){b(113-i,87+i*4,16+roll(10),1,'#b77854');b(149,88+i*4,14+roll(8),1,'#b77854')}
 b(139,107,3,15,'#ae2341');b(139,108,1,13,'#ff7757');
 line(154,110,190,90,ink,3);line(155,110,188,91,'#325047');line(154,111,149,114,'#c9883e',2);b(181,95,3,3,sun);
 oval(199,98,12,3,ink);b(191,93,16,5,'#ad6a42');b(193,69,12,25,'#ffbf6a');b(194,68,8,24,sun);b(198,64,2,6,dark);
 glow(199,62,32,'#ffa33db2');oval(199,62,3,6,'#ffb03f');oval(199,62,2,4,cream);
 star(96,28);star(61,77);star(180,96)
}
;
/* journal.js */
// A private journal for real bottles. Only the draft can change before the
// lock. The editor for a saved bottle only replaces its label and takeaway.
const realTasting=(()=>{
 const M=journalModel,storage='sommRealTastingsV1',guideKey='sommRealGuideV1';
 const escape=s=>subjectLabel(String(s)).replaceAll('"','&quot;').replaceAll("'",'&#39;');
 const unique=a=>[...new Set(a.filter(Boolean))];
 const title=t=>M.clean(t.actual.wine)||M.clean(t.actual.grape)||M.clean(t.actual.producer)||M.clean(t.actual.region);
 const sub=t=>unique([t.actual.vintage,t.actual.producer,t.actual.region,t.actual.country].map(M.clean)).filter(s=>s!==title(t)).join(' · ');
 const count=n=>n+' tasting'+(n===1?'':'s');
 const steps=['Sight & nose','Palate','Your guess','Bottle reveal'];
 const action=(caption,run,style='',extra='')=>`<button type="button" class="${style}" onclick="realTasting.${run}" ${extra}>${caption}</button>`;
 const primary=(name,run)=>action(name,run,'primary','id="jrGo"');
 const banner='<div id="jrWarning" class="warning" role="alert" hidden></div>';
 const icon=(shape)=>`<svg aria-hidden="true" viewBox="0 0 20 20" shape-rendering="crispEdges" fill="currentColor"><path fill-rule="evenodd" d="${shape}"/></svg>`;
 const lockIcon=icon('M6 1h8v2h2v6h2v10H2V9h2V3h2v6h8V3H6zm3 11v4h2v-4z');
 const glassSwatch=c=>{
  const color=M.colors.find(([name])=>name===c)?.[1]||'#b79785';
  return `<i class="jrDot" style="--wine:${color}" aria-hidden="true"></i>`
 };
 let book,raw,back,view='',warning='',current,edit,query='',filter=null,returnTab='history';
 let positions={},limit=24,mixLimit=24,seenGuide=false,lastTap,painting;
 let savedItems,patternsCache,options={},stepScroll={},writeTimer=null,protectedBook=false;
 const entries=new WeakMap(),previousVintage=new WeakMap();
 const active=()=>screen==='folio'&&box.open&&box.dataset.page==='real';
 function historyChanged(){
  savedItems=null;patternsCache=null;options={}
 }
 const trends=()=>patternsCache??=M.stats(book.items);
 const pane=()=>box.querySelector('.folioScroll');
 function remember(){positions[filter?'mix':returnTab]=pane().scrollTop||0}
 function restore(){pane().scrollTop=positions[filter?'mix':returnTab]||0}
 function load(){
  const stored=read(storage);
  if(book&&(stored===raw||warning))return;
  raw=stored;book=M.blank();warning='';historyChanged();stepScroll={};
  if(raw===null)return;
  try{
   const saved=JSON.parse(raw);
   if(!M.validBook(saved))throw Error();
   book=saved
  }catch{protectedBook=true;warning='This journal could not be read. Existing data is untouched. New notes are temporary.'}
 }
 // Coalesce typing only. Buttons, step changes, blur and app switches
 // commit synchronously. The draft and its history remain one save.
 function flush(){if(writeTimer!==null)persist()}
 function saveSoon(){
  if(protectedBook)return;
  if(writeTimer!==null)clearTimeout(writeTimer);
  writeTimer=setTimeout(persist,180);
  const badge=box.querySelector('.jrSaved');
  if(badge&&!warning&&badge.textContent!=='Saving…')badge.textContent='Saving…'
 }
 document.addEventListener('visibilitychange',()=>{if(document.hidden)flush()});
 document.addEventListener('focusout',flush);
 window.addEventListener('pagehide',flush);
 function persist(){
  const typing=writeTimer!==null,prior=warning;
  if(typing){clearTimeout(writeTimer);writeTimer=null}
  if(protectedBook)return;
  if(read(storage)!==raw){
   protectedBook=true;
   warning='Another tab changed the journal. Your changes here are temporary. Keep this tab open to copy them.'
  }
  else{
   // Keep drafts and completed tastings in one atomic write. Only the small
   // draft changes on a keystroke and a field blur can repeat its last input.
   savedItems??=JSON.stringify(book.items);
   const text=`{"v":1,"next":${book.next},"draft":${JSON.stringify(book.draft)},"items":${savedItems}}`;
   if(text===raw||storeValue(storage,text)){raw=text;warning=''}
   else warning='Storage unavailable. Your journal changes are temporary until you close this page.'
  }
  if((typing||warning||prior)&&active())showWarning()
 }
 function showWarning(){
  const node=$('jrWarning');
  node.textContent=warning;node.hidden=!warning;
  const badge=box.querySelector('.jrSaved');
  if(badge)badge.textContent=warning?'Temporary':'Saved'
 }
 // Protect the footer when one tap swaps in the next set of controls.
 // Keyboard activation and quick selections in the tasting grid stay independent.
 function guardTap(e){
  if(!e.detail||!e.target.closest('button'))return;
  const x=e.clientX,y=e.clientY,now=performance.now();
  if(lastTap&&now-lastTap.now<300&&Math.hypot(x-lastTap.x,y-lastTap.y)<26){
   e.preventDefault();e.stopImmediatePropagation();return
  }
  lastTap={x,y,now}
 }
 function screenFor(name,heading,content,buttons,leave,label,top='',tools=''){
  view=name;
  folio(heading,content,buttons,leave,label,'real',banner+tools);
  box.dataset.journal=name;
  box.querySelector('.folioDock').addEventListener?.('click',guardTap,true);
  if(top)box.querySelector('.folioTop').insertAdjacentHTML('beforeend',top);
  showWarning()
 }
 function open(){
  if(screen!=='folio'||!box.open||box.dataset.page!=='academy')return;
  back=academy.returnPage();load();query='';filter=null;returnTab='history';limit=24;positions={};lastTap=null;
  seenGuide=seenGuide||read(guideKey)==='1';
  if(!seenGuide||!book.draft&&!book.items.length)return welcome();
  home()
 }
 function leave(){
  if(!active())return;
  painting=null;lastTap=null;back()
 }
 const scene='<canvas id="jrScene" width="224" height="126" role="img" aria-label="An open tasting notebook and a covered bottle at sunset"></canvas>';
 function illustrate(){
  const target=$('jrScene');
  if(!target?.getContext)return;
  if(!painting){
   painting=document.createElement('canvas');painting.width=224;painting.height=126;drawJournal(painting)
  }
  target.getContext('2d').drawImage(painting,0,0)
 }
 const draft=t=>`<div class="jrResume"><div><strong>${t.step===3?'Guess locked':'Tasting in progress'}</strong><small>${M.stamp(t)} · ${steps[t.step]}</small></div>${action('Discard','remove(0)','jrText')}</div>`;
 function welcome(review=false){
  const row=(ico,name,copy)=>`<div>${ico}<div><strong>${name}</strong><p>${copy}</p></div></div>`;
  const content=`<div class="jrHome jrFirst">${scene}<div class="jrInset"><div class="jrIntro">
   <h3>Taste a real bottle</h3>
   ${row(homeGlyph('bottle'),'Take notes','Cover the label. Note the color, aromas and taste.')}
   ${row(lockIcon,'Lock your guess','Guess the grape, origin or age. Then check the label.')}
   ${row(homeGlyph('study'),'Track your progress','Save each bottle to see your accuracy over time.')}
   </div></div></div>`;
  const notice=warning?'':'<p class="jrLocal">Drafts save as you go. Your journal stays in this browser only.</p>';
  const label=book.draft||book.items.length?'Open journal':'Start tasting';
  if(review)screenFor('guide','Tasting Journal',content,'',()=>home(returnTab,true),'Back to journal','',notice);
  else screenFor('welcome','Tasting Journal',content,primary(label,'begin()'),leave,'Academy','',notice);
  illustrate()
 }
 function guide(){
  if(!active()||view!=='home'||filter)return;
  remember();welcome(true)
 }
 function overview(t){
  const help=['Record the color and aromas you notice.','Add the structure and texture of the wine.','Review your notes and lock your guess.','Uncover the bottle when everyone is ready. You can add the label details now or later.'];
  return '<div class="jrOverview"><p>'+help[t.step]+'</p>'+notes(t)+'</div>'
 }
 function home(tab=returnTab,restorePosition=false){
  edit=null;current=null;
  const n=book.items.length,t=book.draft,patterns=tab==='patterns'&&n>0;
  if(!t&&!n)return welcome();
  returnTab=patterns?'patterns':'history';
  const tabs=n?'<div class="folioTabs jrTabs" role="group" aria-label="Tasting journal views">'+
   ['History','Patterns'].map((s,i)=>action(s,`tab(${i})`,'',`aria-pressed="${!!i===patterns}"`)).join('')+'</div>':'';
  const privacy=warning?'':'<p class="jrPrivate">Saved only in this browser. Separate from game scores.</p>';
  const content=`<div class="jrHome">${patterns?'':scene}<div class="jrInset">${t?draft(t):''}${t&&!n?overview(t):''}`+
   (n?(patterns?summary():historyPane()):'')+privacy+'</div></div>';
  const label=t?(t.step===3?'Reveal bottle':'Resume tasting'):'New tasting';
  screenFor('home','Tasting Journal',content,primary(label,'begin()'),leave,'Academy',action('Guide','guide()','jrText'),tabs);
  if(!patterns)illustrate();
  if(restorePosition)restore()
 }
 function tab(i){
  if(!active()||view!=='home'||![0,1].includes(i))return;
  const tab=i===1?'patterns':'history';
  if(!filter&&tab===returnTab)return;
  remember();filter=null;home(tab,true)
 }
 function begin(){
  if(!active())return;
  if(view==='welcome'){
   if(!seenGuide){seenGuide=true;storeValue(guideKey,'1')}
   if(book.draft||book.items.length)return home()
  }else if(view==='home'&&!filter)remember();
  else if(view!=='detail'||book.draft)return;
  if(!book.draft){book.draft=M.start(book.next++);stepScroll={};persist()}
  current=null;edit=null;filter=null;step()
 }
 function resumeHome(){
  if(!active()||!['step0','step1','step2','reveal'].includes(view))return;
  flush();
  stepScroll[view]=pane().scrollTop||0;
  filter=null;home(returnTab,true)
 }
 function pageTop(t){
  return `<div class="jrProgress"><span class="jrSaved"></span><span aria-label="Step ${t.step+1} of 4">${t.step+1} / 4</span></div>`
 }
 function step(){
  const t=book.draft;
  if(!t||t.step===3)return reveal();
  const next=['Palate','Your guess','Lock guess'][t.step];
  const body=[sight,palate,call][t.step](t);
  const pause=t.step?action('Pause','resumeHome()','jrPause'):'';
  screenFor('step'+t.step,steps[t.step],'<div class="jrInset jrEditor">'+body+'</div>',
   pause+primary(next,'next()'),previous,t.step?'Back':'Journal',pageTop(t));
  if(t.step===2)$('jrGo').disabled=!M.called(t);
  if(stepScroll[view])pane().scrollTop=stepScroll[view]
 }
 function previous(){
  if(!active()||!book.draft||view!=='step'+book.draft.step)return;
  if(!book.draft.step)return resumeHome();
  stepScroll[view]=pane().scrollTop||0;
  book.draft.step--;persist();step()
 }
 function next(){
  const t=book?.draft;
  if(!active()||!t||view!=='step'+t.step||t.step===3)return;
  if(t.step===2){
   if(!M.called(t))return;
   M.words.forEach(k=>t.call[k]=M.clean(t.call[k]))
  }
  stepScroll[view]=pane().scrollTop||0;
  t.step++;persist();step()
 }
 function chips(t,key,title,options){
  const many=key==='fruit'||key==='other';
  const picked=v=>many?t[key].includes(v):key==='color'?t.color===v:t.feel[key]===v;
  const buttons=options.map((v,i)=>action((key==='color'?glassSwatch(v):'')+v,`mark('${key}',${i})`,'jrChip',
   `id="jr-${key}-${i}" aria-pressed="${picked(v)}"`)).join('');
  return `<div class="jrSet jr-${key}" role="group" aria-label="${title}"><h3>${title}</h3><div class="jrChips">${buttons}</div></div>`
 }
 function sight(t){
  return '<p class="jrGuide">Tap what you notice. Tap again to clear.</p>'+
   chips(t,'color','Color',M.families.color)+chips(t,'fruit','Fruit',M.families.fruit)+chips(t,'other','Other aromas',M.families.other)
 }
 function palate(t){
  return Object.entries(M.structure).map(([key,values])=>chips(t,key,key,values)).join('')+
   noteField('note','Tasting notes',t.note,'Anything else in your glass?')
 }
 function mark(key,i){
  const t=book?.draft;
  if(!active()||!t||view!=='step'+t.step||t.step>1||!Number.isInteger(i))return;
  const config=t.step===0?M.families:M.structure;
  if(!Object.hasOwn(config,key)||!config[key][i])return;
  const values=config[key],v=values[i];
  if(key==='fruit'||key==='other'){
   const a=t[key],n=a.indexOf(v);
   if(n<0)a.push(v);else a.splice(n,1);
   $('jr-'+key+'-'+i).setAttribute('aria-pressed',String(n<0))
  }else{
   const before=key==='color'?t.color:t.feel[key],next=before===v?'':v;
   if(key==='color')t.color=next;
   else if(next)t.feel[key]=next;
   else delete t.feel[key];
   if(before)$('jr-'+key+'-'+values.indexOf(before)).setAttribute('aria-pressed','false');
   if(next)$('jr-'+key+'-'+i).setAttribute('aria-pressed','true')
  }
  persist()
 }

 function notes(t){
  const aromas=[...t.fruit,...t.other].join(' · ');
  const body=Object.keys(M.structure).filter(k=>t.feel[k]).map(k=>`<div><dt>${k}</dt><dd>${t.feel[k]}</dd></div>`).join('');
  if(!aromas&&!body&&!t.color&&!t.note.trim())return '';
  return `<section class="jrNotes"><h3>${t.color?glassSwatch(t.color)+t.color:'Tasting notes'}</h3>`+
   (aromas?`<p>${aromas}</p>`:'')+(body?`<dl>${body}</dl>`:'')+
   (t.note.trim()?`<p class="jrHand">${escape(t.note.trim())}</p>`:'')+'</section>'
 }
 const common={
  grape:()=>[...cellar.map(w=>w.grape),'Pinot Gris','Shiraz','Cabernet Franc','Garnacha','Viognier','Sémillon','Barbera','Chenin Blanc','Grüner Veltliner','Glera','Garganega','Mourvèdre','Petit Verdot','Petite Sirah','Zinfandel','Carignan','Carménère','Vermentino','Muscat','Red blend','White blend'],
  country:()=>atlasGuide.countries.map(a=>a.name),
  region:()=>[...atlasGuide.regions.map(a=>a.name),...deductions.pours.flatMap(p=>[p.key.region,p.key.app]),'Willamette Valley','Finger Lakes','Barossa Valley','Mosel Valley']
 };
 function suggestions(k){
  if(options[k])return options[k];
  const data=unique([...book.items.flatMap(t=>[t.actual[k],t.call[k]]),...common[k]()].map(M.clean)).sort((a,b)=>a.localeCompare(b));
  return options[k]=`<datalist id="jrList-${k}">${data.map(v=>`<option value="${escape(v)}"></option>`).join('')}</datalist>`
 }
 function input(k,v,desc,placeholder='',attrs=''){
  return `<input type="text" class="jrInput" id="jr-${k}" aria-label="${desc}" value="${escape(v)}" placeholder="${escape(placeholder)}" maxlength="${M.limits[k]}" autocomplete="off" autocorrect="off" spellcheck="false" enterkeyhint="done" ${attrs} oninput="realTasting.type('${k}',this.value,true)" onchange="realTasting.type('${k}',this.value)">`
 }
 function noteField(k,name,v,hint){
  return `<label class="jrLine"><span>${name} <small>Optional</small></span><textarea class="jrInput" maxlength="${M.limits[k]}" rows="2" autocapitalize="sentences" aria-label="${name}" placeholder="${hint}" oninput="realTasting.type('${k}',this.value,true)">${escape(v)}</textarea></label>`
 }
 function identityFields(t,locked){
  return '<div class="jrWho">'+M.words.map(k=>{
   const value=locked?t.actual[k]:t.call[k],guess=locked?t.call[k]:'';
   const reuse=guess?action('Use '+escape(guess),`use('${k}')`,'jrCopy',`aria-label="Use ${escape(guess)} for ${M.fields[k]}" title="${escape(guess)}"`):'';
   return `<div class="jrLine"><div><label for="jr-${k}">${M.fields[k]}</label>${reuse}</div>`+
    input(k,value,(locked?'Actual ':'Guessed ')+M.fields[k].toLowerCase(),locked?'As revealed':'Your call',`list="jrList-${k}"`)+suggestions(k)+'</div>'
  }).join('')+'</div>'
 }
 function call(t){
  const age=M.ages.map((name,i)=>action(`${name}<small>${M.years(t,i)}</small>`,`age(${i})`,'jrChip',
   `aria-pressed="${t.call.age===i}" id="jr-age-${i}"`)).join('');
  const recap=notes(t);
  return '<p class="jrGuide">Guess at least one field. Locking makes your notes and guess final.</p>'+
   (recap?`<details class="jrReview"><summary>Review tasting notes</summary>${recap}</details>`:'')+
   identityFields(t,false)+
   `<div class="jrSet jrAge" role="group" aria-label="Estimated age"><h3>Estimated age</h3><div class="jrChips">${age}</div></div>`
 }
 function age(i){
  const t=book?.draft;
  if(!active()||view!=='step2'||t?.step!==2||!Number.isInteger(i)||!M.ages[i])return;
  t.call.age=t.call.age===i?-1:i;
  M.ages.forEach((v,j)=>$('jr-age-'+j).setAttribute('aria-pressed',String(j===t.call.age)));
  $('jrGo').disabled=!M.called(t);persist()
 }
 function reveal(){
  const t=edit||book.draft;
  if(t?.step!==3)return;
  const a=t.actual,locked='<div class="jrLocked">'+lockIcon+'<strong>Guess locked</strong><span>'+M.stamp(t)+'</span></div>';
  const year=`<div class="jrLine"><label for="jr-vintage">Vintage</label><div class="jrVintage">`+
   input('vintage',a.vintage==='NV'?'':a.vintage,'Vintage',a.vintage==='NV'?'NV':'Year','inputmode="numeric"')+
   action('NV','nv()','jrChip',`id="jr-nv" aria-label="Non-vintage" aria-pressed="${a.vintage==='NV'}"`)+'</div></div>';
  const help=M.words.some(k=>t.call[k])?'Tap a correct guess to reuse it. Leave unknowns blank.':'Leave anything you can’t verify blank.';
  const start=locked+'<div class="jrLine"><label for="jr-wine">Wine or cuvée</label>'+input('wine',a.wine,'Wine or cuvée','Name on the label')+'</div>'+
   '<div class="jrMaker"><div class="jrLine"><label for="jr-producer">Producer</label>'+input('producer',a.producer,'Producer','Winery')+'</div>'+year+'</div>';
  const contents=`<div class="jrInset jrReveal">${start}<p class="jrGuide">${help}</p>`+identityFields(t,true)+
   noteField('lesson','Takeaway',a.lesson,'What will you look for next time?')+
   (edit?action('Delete tasting',`remove(${edit.id})`,'jrDanger'):'')+'</div>';
  const error='<p class="jrError" role="alert" id="jrError" hidden></p>';
  screenFor(edit?'edit':'reveal',edit?'Edit bottle':'Bottle reveal',contents,primary(edit?'Save changes':'Save & compare','save()'),
   edit?cancelEdit:resumeHome,edit?'Cancel':'Journal',edit?'':pageTop(t),error)
  if(!edit&&stepScroll.reveal)pane().scrollTop=stepScroll.reveal
 }
 function type(k,v,typing=false){
  if(!active()||typeof v!=='string'||!Object.hasOwn(M.limits,k))return;
  const t=edit||book.draft;
  if(!t)return;
  v=v.slice(0,M.limits[k]);
  if(view==='step1'&&t.step===1&&k==='note'){
   if(t.note===v)return;
   t.note=v
  }
  else if(view==='step2'&&t.step===2&&M.words.includes(k)){
   if(t.call[k]===v)return;
   t.call[k]=v;$('jrGo').disabled=!M.called(t)
  }else if((view==='reveal'||view==='edit')&&t.step===3&&Object.hasOwn(t.actual,k)){
   if(t.actual[k]===v)return;
   if(k==='vintage'){
    $('jr-nv').setAttribute('aria-pressed',String(v==='NV'));
    $('jr-vintage').placeholder=v==='NV'?'NV':'Year'
   }
   t.actual[k]=v;$('jrError').hidden=true
  }else return;
  if(!edit)typing?saveSoon():persist()
 }
 function use(k){
  if(!active()||!['reveal','edit'].includes(view)||!M.words.includes(k))return;
  const t=edit||book.draft;
  if(!t.call[k])return;
  $('jr-'+k).value=t.call[k];type(k,t.call[k])
 }
 function nv(){
  if(!active()||!['reveal','edit'].includes(view))return;
  const t=edit||book.draft;
  const nv=t.actual.vintage!=='NV';
  if(nv)previousVintage.set(t,t.actual.vintage);
  $('jr-vintage').value=nv?'':previousVintage.get(t)||'';
  type('vintage',nv?'NV':$('jr-vintage').value)
 }
 function save(){
  if(!active()||!['reveal','edit'].includes(view))return;
  const t=edit||book.draft;
  if(!t||t.step!==3)return;
  const error=M.check(t);
  if(error){
   $('jrError').textContent=error.message;$('jrError').hidden=false;
   const field=$('jr-'+error.field);
   field.focus({preventScroll:true});
   field.scrollIntoView?.({block:'nearest',behavior:'instant'});
   return
  }
  for(const k of Object.keys(t.actual))t.actual[k]=k==='lesson'?t.actual[k].trim():M.clean(t.actual[k]);
  if(edit){
   const index=book.items.findIndex(f=>f.id===edit.id);
   if(index<0)return;
   book.items[index]=edit;edit=null
  }else{
   book.items.unshift(t);book.draft=null;returnTab='history';filter=null;query='';positions={};limit=24
  }
  historyChanged();persist();detail(t.id,true)
 }

 function comparisons(t){
  if(entries.has(t))return entries.get(t);
  const rows=M.rows(t),graded=rows.filter(r=>r.match!==null);
  const matches=graded.filter(r=>r.match).length;
  const value={rows,graded,caption:graded.length?`${matches}/${graded.length} matched`:'Notes only'};
  entries.set(t,value);return value
 }
 function historyRow(t){
  const entry=comparisons(t);
  return entry.html??=action(glassSwatch(t.color)+`<span><strong>${escape(title(t))}</strong><small>${escape(sub(t))}</small>`+
    `<small>${M.stamp(t)} · ${entry.caption}</small></span><i class="jrMark" aria-hidden="true"></i>`,`show(${t.id})`,'jrItem')
 }
 function list(){
  const ids=filter?new Set(filter.ids):null,shown=filter?mixLimit:limit;
  const found=ids?book.items.filter(t=>ids.has(t.id)):query?book.items.filter(M.matching(query)):book.items;
  const rows=found.slice(0,shown).map(historyRow).join('');
  return `<p class="jrCount" role="status">${count(found.length)}</p>`+
   (rows?`<div class="jrList">${rows}</div>`:'<p class="jrGuide">No matching tastings. Try another name or aroma.</p>')+
   (found.length>shown?action('Show more','more()','jrMore'):'')
 }
 function historyPane(){
  return '<label class="jrSearch"><input type="search" aria-label="Search tastings" class="jrInput" placeholder="Search wines, regions, aromas…" autocomplete="off" enterkeyhint="search" oninput="realTasting.search(this.value)" value="'+escape(query)+'"></label>'+
   '<div id="jrResults">'+list()+'</div>'
 }
 function search(v){
  if(!active()||view!=='home'||returnTab!=='history'||query===v)return;
  query=v;limit=24;$('jrResults').innerHTML=list()
 }
 function more(){
  if(!active()||view!=='home'||(!filter&&returnTab!=='history'))return;
  if(filter)mixLimit+=24;else limit+=24;
  $('jrResults').innerHTML=list()
 }
 function summary(){
  const {totals,patterns}=trends();
  const bars=totals.map(a=>{
   const rate=a.n?Math.round(100*a.hits/a.n):0;
   return `<div class="jrStat"><b>${a.title==='Age'?'Vintage range':a.title}</b><span>${a.n?a.hits+' of '+a.n:'Unscored'}</span>`+
    `<strong>${a.n?rate+'%':'—'}</strong><div><i style="width:${rate}%"></i></div></div>`
  }).join('');
  const mixes=patterns.map((p,i)=>action(`<span><small>${p.title} · ${p.ids.length} times</small>`+
   `<strong>Called ${escape(p.from)}</strong>Actual ${escape(p.to)}</span><i class="jrMark" aria-hidden="true"></i>`,`review(${i})`,'jrItem')).join('');
  return `<section class="jrTrends"><div class="kicker">${count(book.items.length)}</div><h3>Your accuracy</h3>${bars}`+
   '<p class="jrGuide">Only paired answers count. Non-vintage bottles skip the age check.</p>'+
   '<h3>Recurring mix-ups</h3>'+(mixes?`<div class="jrList">${mixes}</div>`:
    '<p class="jrGuide">When you make the same mix-up twice, the bottles will appear here.</p>')+'</section>'
 }
 function review(i){
  if(!active()||view!=='home'||returnTab!=='patterns'||filter)return;
  const r=trends().patterns[i];if(!r)return;
  remember();mixLimit=24;positions.mix=0;
  patternList(r)
 }
 function patternList(r){
  // A country and a region can be missed on precisely the same bottles.
  // Track the comparison itself so corrections also update its membership.
  filter=r||null;
  if(!filter)return home('patterns',true);
  const header=`<div class="kicker">${r.title}</div><h3>Called ${escape(r.from)}</h3><p>Actual ${escape(r.to)}</p>`;
  screenFor('home','Recurring mix-up',`<div class="jrInset">${header}<div id="jrResults">${list()}</div></div>`,'',()=>tab(1),'Patterns')
 }
 function detail(id,afterSave=false){
  const t=book.items.find(x=>x.id===id);
  if(!t)return;
  current=t;
  const {rows,graded,caption}=comparisons(t);
  const lines=rows.map(r=>{
   const status=r.match===null?'Unscored':r.match?'Match':'Miss';
   const guessed=r.k==='age'&&r.guess?`<small>${M.years(t,t.call.age)}</small>`:'';
   return `<tr><th scope="row">${r.title}<small class="jr${status}">${status}</small></th>`+
    `<td>${escape(r.guess||'—')}${guessed}</td><td>${escape(r.answer||'—')}</td></tr>`
  }).join('');
  const compare='<table class="jrCompare"><thead><tr><th scope="col">Field</th><th scope="col">Your guess</th><th scope="col">Bottle</th></tr></thead><tbody>'+lines+'</tbody></table>';
  const header=`<div class="jrLabel"><span>${M.stamp(t)}</span><h3>${escape(title(t))}</h3><p>${escape(sub(t))}</p></div>`;
  const result=`<div class="jrVerdict">${lockIcon}<b>${caption}</b><small>${graded.length<4?'Unknowns skipped':''}</small></div>`;
  const lesson=t.actual.lesson?`<div class="jrLesson"><h3>Takeaway</h3><p class="jrHand">${escape(t.actual.lesson)}</p></div>`:'';
  const body=`<div class="jrInset">${header}${result}${compare}${notes(t)}${lesson}</div>`;
  const buttons=book.draft?action('Edit bottle','change()','jrEdit'):
   action('Edit','change()','jrEdit','aria-label="Edit bottle"')+primary('Next bottle','begin()');
  screenFor('detail',afterSave?'Your tasting':'Tasting notes',body,buttons,leaveDetail,filter?'Mix-up':'Journal')
 }
 function show(id){
  if(!active()||view!=='home')return;
  remember();detail(id)
 }
 function leaveDetail(){
  if(filter){patternList(trends().patterns.find(p=>p.id===filter.id));restore()}
  else home(returnTab,true)
 }
 function change(){
  if(!active()||view!=='detail'||!current)return;
  positions.detail=pane().scrollTop||0;
  edit={...current,actual:{...current.actual}};reveal()
 }
 function cancelEdit(){
  const id=edit.id;edit=null;detail(id);pane().scrollTop=positions.detail||0
 }
 function remove(id){
  if(!active()||(id?(view!=='edit'||id!==edit?.id):(view!=='home'||!book.draft)))return;
  const msg=id?'Remove this bottle and its results from your journal?':'Remove this unfinished tasting and its notes?';
  const body=`<div class="jrInset"><h3>${id?escape(title(current)):M.stamp(book.draft)}</h3><p>${msg} This can’t be undone.</p></div>`;
  screenFor(id?'delete':'discard',id?'Delete tasting?':'Discard draft?',body,
   action(id?'Delete':'Discard',`confirm(${id})`,'jrDanger'),id?reveal:()=>home(),'Cancel')
 }
 function confirm(id){
  if(!active())return;
  if(id&&view==='delete'&&id===edit?.id)book.items=book.items.filter(t=>t.id!==id);
  else if(id===0&&view==='discard')book.draft=null;
  else return;
  historyChanged();persist();leaveDetail()
 }
 return {open,guide,begin,tab,mark,type,age,use,nv,next,save,show,change,search,more,review,resumeHome,remove,confirm,
  get editing(){return !!edit&&active()&&(view==='edit'||view==='delete')},
  get temporary(){return !!warning||writeTimer!==null}}
})();
