/* career.js */
// Ranks follow the accepted job. Rep alone never changes the job or the question pool.
const roles=['Wine Steward','Junior Sommelier','Sommelier','Head Sommelier'];
const payScale=[
 {base:60,tip:8,perfect:30},{base:90,tip:12,perfect:50},
 {base:125,tip:16,perfect:75},{base:180,tip:24,perfect:120}
];
const cash=n=>'$'+n.toLocaleString('en-US');
const rate=(right,total)=>total?Math.round(right*100/total)+'%':'—';
const starsFor=l=>l?'★'.repeat(l):'Bistro';
const signedRep=n=>(n>0?'+':'')+n;

// Explicit tags for questions filed under broad headings. Never infer a region
// from distractors, inventory requirements or a word in the explanation.
const geographicTags=new Map();
function tagAreas(prefix,groups){
 for(const [area,ids] of Object.entries(groups))for(const id of ids)geographicTags.set(prefix+'-'+id,area)
}
tagAreas('intro16',{
 'Napa Valley':[12],Bordeaux:[61,62,63],Burgundy:[64,65,66,67],Beaujolais:[68],
 'Loire Valley':[69],Provence:[70],Alsace:[71,72],Rhône:[74],'Southern Rhône':[75],
 Piedmont:[77],Tuscany:[79,80],'Northeast Italy':[81],Italy:[82],Rioja:[83,84],
 Galicia:[85],'Spain and Portugal':[86],'Central Coast':[92],'United States':[93],
 Oregon:[94],Washington:[95],'New York':[96,97],Canada:[98],Mexico:[99],Argentina:[100],
 'South Africa':[103],'New Zealand':[105]
});
tagAreas('medium',{
 'Loire Valley':[89,90,91,93,443],Alsace:[97,99,100,101,102],Burgundy:[441,442],
 Piedmont:[113,114,116,117,444],'Northeast Italy':[118,121,122,123,125,127],
 Tuscany:[124,129,131,132,137,138,445],Campania:[134],Sicily:[135],Sardinia:[136],
 Spain:[141,143],Galicia:[142],Rioja:[144,145,149,446],Portugal:[153,154,155,157,158],
 Germany:[161,162,163,164,165,166,169,170,404],Austria:[171,173,175],Hungary:[174],
 'Sonoma County':[178,182,186],Carneros:[179,190],'Central Coast':[183,184],'Napa Valley':[185],
 California:[187],Oregon:[193],Washington:[194,196,197],Canada:[201,203,205,206],
 Argentina:[209,216],Chile:[211,212,213],'South Africa':[217,218],Australia:[220,226,229,231,232],
 Marlborough:[222],'New Zealand':[223,224,447]
});
tagAreas('hard',{
 Bordeaux:[1,2,17,18],Burgundy:[3,16],Beaujolais:[4],'Loire Valley':[5,37,38,40],
 'Southern Rhône':[6],'Northern Rhône':[7],Rhône:[8],Germany:[10,90,91,93],Portugal:[11,88,89,227],
 'New York':[13],Alsace:[42,43,44],Tuscany:[62,63,64,219,220,221],Piedmont:[66,222],
 'Northeast Italy':[68,70,72],Sicily:[74],Sardinia:[76],Galicia:[78],Spain:[79,80,81,83,85,228,229],
 Rioja:[84,173,226],Austria:[95],Carneros:[98],California:[99,232],'Napa Valley':[100,101,231],
 'Central Coast':[103],Argentina:[113],Chile:[112,114],'New Zealand':[118,119],
 Australia:[120,122,123,234],Oregon:[233]
});
const areaNames=new Set(['Bordeaux','Burgundy','Rhône','Italy','Spain and Portugal','Germany and Central Europe',
 'United States','The Americas','Southern Hemisphere','Champagne','Central Europe','North America',
 'Galicia','Rioja','Northeast Italy','Piedmont','Tuscany','Germany','Alsace','Loire Valley','Marlborough',
 'Argentina','Oregon','Napa Valley','Sonoma County','Central Coast','Carneros','Beaujolais','Northern Rhône','Southern Rhône']);
const aliases=new Map([['Chablis','Burgundy'],['Bordeaux estates','Bordeaux'],['German wine','Germany'],
 ['Italian wine law','Italy'],['Italian estates','Italy'],['Australian Shiraz','Australia']]);
function questionArea(row){
 if(row.regional)return row.regional==='Mosel'?'Germany':row.regional;
 if(geographicTags.has(row.code))return geographicTags.get(row.code);
 if(aliases.has(row.name))return aliases.get(row.name);
 if(areaNames.has(row.name))return row.name;
 const ids=row.wineIds;
 if(!ids?.length)return;
 const areas=new Set(ids.map(i=>cellar[i]?.region));
 if(areas.size===1)return [...areas][0]
}
function updateSkills(book,item){
 const row=byCode.get(item.code)||item;
 const add=(bucket,key)=>{
  if(!key||typeof key!=='string'||key in Object.prototype)return;
  const entry=bucket[key]??={right:0,total:0};
  entry.total++;if(item.good)entry.right++
 };
 add(book.topics,row.dish?'Food pairing':row.name);
 if(!row.dish&&!row.drink)add(book.areas,questionArea(row))
}
function countTable(book,shift,item){
 if(!item.table||shift.tables.includes(item.table)||!item.guest?.size)return;
 shift.tables.push(item.table);
 shift.covers+=item.guest.size;book.covers+=item.guest.size
}
function startRecordShift(state=s){
 return {night:state.night,opening:state.done?null:state.rep,tables:[],covers:0,tipped:0}
}
function markStreak(book,correct){
 book.current=correct?book.current+1:0;
 book.best=Math.max(book.best,book.current)
}
function buildRecord(state=s){
 const shift=startRecordShift(state),legacy=state.night>1||state.done>0;
 const book={from:state.night,legacy,earned:0,tips:0,bonuses:0,best:0,current:0,covers:0,
  perfect:0,promotions:0,topics:{},areas:{},reports:[],shift};
 // A previous save has at most 60 journal rows, and missed calls can be
 // absent. Seed only recorded facts. Never award old pay or invent job changes.
 if(legacy){
  const nights=new Map([[state.night,shift]]);
  for(const o of state.log||[]){
   if(!o.night||o.night>state.night)continue;
   updateSkills(book,o);
   if(o.expired)continue;
   if(!nights.has(o.night))nights.set(o.night,{tables:[],covers:0});
   countTable(book,nights.get(o.night),o);
   if(o.night===state.night&&o.good&&isRecommendation(o))creditTip(shift,o,state.l)
  }
  for(let i=0;i<state.done;i++)markStreak(book,state.outcomes?.[i]==='correct')
 }
 return book
}
function ensureRecord(){
 const b=s.record??=buildRecord();
 guestBook.restore(s,b);
 return b
}
// Track the unsupplemented recommendation count. Report guest rewards
// separately so that a collector bonus can never create a perfect shift.
function creditTip(shift,o,level=s.l){
 shift.tipped++;
 if(o.recovery&&level>=1&&level<=3)shift.recovered=guestRecovery.satisfaction;
 if(o.occasion)shift.occasion={kind:o.occasion,table:o.table,...celebrations.reward(o.occasion,level,o.regular)}
}
function logService(outcome,item){
 const b=ensureRecord(),q=b.shift;
 const ok=outcome==='correct';
 markStreak(b,ok);
 if(!item)return; // An unvisited table has no question, topic or guests served.
 updateSkills(b,item);
 if(outcome!=='timeout'){
  const prior=q.tables.length;
  countTable(b,q,item);
  b.tablesServed+=q.tables.length-prior
 }
 if(ok&&isRecommendation(item))creditTip(q,item)
}
function closeCareerShift(){
 const b=ensureRecord(),q=b.shift;
 const last=b.reports[0];
 if(last?.night===s.night)return showReport(last,false);
 const priorHonors=beforeMilestone();
 // v81 saved only the kind and table for birthday and anniversary bonuses.
 const pay=payScale[s.l],occasion=q.occasion;
 const extra=occasion?(occasion.extra??pay.tip):0,guestBonus=occasion?.bonus||0;
 const tips=pay.tip*q.tipped+extra;
 const perfect=s.correct===s.done&&s.done===schedule().length;
 const bonus=perfect?pay.perfect:0;
 const critic=eveningReview.grade(perfect),rush=dinnerRush.grade(),inspection=inspectionNight.grade();
 const closingRep=(critic?.rep||0)+(rush?.rep||0)+(inspection?.rep||0);
 if(closingRep){s.rep+=closingRep;hud()}
 // Count all closing awards before deciding the promotion.
 s.offer=!fired()&&s.l<3&&s.rep>=goals[s.l];
 const tableside=serviceNight.report(),tasting=tastingNight.report(),event=privateEvent.report();
 const bonuses=bonus+guestBonus+(critic?.cash||0)+(tableside?.bonus||0)+(rush?.bonus||0)+(tasting?.bonus||0)+(event?.bonus||0)+(inspection?.bonus||0);
 const total=pay.base+tips+bonuses;
 b.earned+=total;b.tips+=tips;b.bonuses+=bonuses;
 if(perfect)b.perfect++;
 const report={night:s.night,level:s.l,rep:s.rep,change:q.opening==null?null:s.rep-q.opening,
  right:s.correct,wrong:s.served-s.correct,out:s.done-s.served,sat:s.sat,covers:q.covers,
  base:pay.base,tipped:q.tipped,tips,bonus,total,earned:b.earned,offer:s.offer,fired:fired()};
 const reviewPlan=shiftReview();
 if(reviewPlan.topic)report.studyTopic=reviewPlan.topic;
 if(occasion)report.occasion={...occasion,extra};
 if(critic)report.critic=critic;
 if(inspection)report.inspection=inspection;
 if(tableside)report.tableside=tableside;
 if(rush)report.rush=rush;
 if(tasting)report.tasting=tasting;
 if(pairingNight.current())report.pairing=pairingNight.report();
 if(event)report.privateEvent=event;
 if(regionalNight.current())report.regional=regionalNight.report();
 guestBook.close(b,report);
 bottleCalls.close(report);
 if(q.highlights)report.highlights=q.highlights;
 b.reports.unshift(report);
 trackMilestones(priorHonors,null,report);
 // All rewards and the closing receipt share a single career snapshot.
 save();showReport(report,true,null,reviewPlan)
}
function confirmPosition(previous){
 const b=ensureRecord(),report=b.reports[0];
 const up=s.l>previous;
 if(up)b.promotions++;
 if(report?.night===s.night)report.next=s.l;
 s.briefing=up?'promotion':'menu';
 b.shift={night:s.night+1,opening:s.rep,tables:[],covers:0,tipped:0}
}

// The header, scrolling page and actions occupy independent tracks. Changing
// the numbers or the illustration never changes the position of the words.
let exitFolio=()=>{};
function folio(title,content,actions,back,label='Back',kind='profile',tools=''){
 exitFolio=back;
 const top=menuHeading(title);
 const alert=storageWarning?'<p class="warning" role="alert">'+storageWarning+'</p>':'';
 const directional=/^(Back|Settings|Profile|Academy|Misses|Progress|Map|Report|Journal)/.test(label);
 const exit=label?'<button class="folioReturn" '+(directional?'data-back ':'')+'onclick="exitFolio()">'+label+'</button>':'';
 const foot='<div class="folioDock">'+tools+'<div class="folioBase">'+exit+'<div class="folioActions">'+actions+'</div></div></div>';
 modal(title,top+'<div class="folioScroll" tabindex="0">'+alert+content+'</div>'+foot,'folio');
 box.dataset.page=kind
}
function sceneCanvas(label){
 return '<canvas id="careerScene" width="232" height="78" aria-label="'+label+'" role="img"></canvas>'
}
function portraitBand(l,night){
 return '<div class="personBand">'+sceneCanvas('Sommelier in '+levels[l])+
  '<div class="rankText"><span class="kicker">Shift '+String(night).padStart(2,'0')+(l?' &nbsp; '+starsFor(l):'')+'</span><strong>'+roles[l]+'</strong><span>'+levels[l]+'</span></div></div>'
}
function repLine(rep,l){
 const target=goals[l];
 const label=l===3?'Highest rank':rep<target?(target-rep)+' to target':'Target reached';
 return '<div class="repLine"><div><b>'+rep+(target?' / '+target:'')+' rep</b><span>'+label+'</span></div>'+
  '<div class="repTrack"><i style="width:'+(!target?100:Math.min(100,100*rep/target))+'%"></i></div></div>'
}
function metric(value,label,icon){
 const glyph={
  coin:'<path fill="#b55c33" d="M4 1h8v2h2v2h1v7h-2v2h-2v1H5v-1H3v-2H1V5h1V3h2z"/><path fill="#ffcb68" d="M5 1h6v1h2v2h1v7h-2v2H4v-2H2V4h1V2h2z"/><path fill="#df883a" d="M7 3h2v1h2v2H7v1h4v4H9v1H7v-1H5V9h4V8H5V4h2z"/><path fill="#fff4be" d="M3 4h2V2h4v1H5v2H3z"/>',
  guests:'<path fill="#a66554" d="M9 4h5v5H9z"/><path fill="#8c8ee3" d="M8 10h6v1h2v4H8z"/><path fill="#e69d76" d="M2 2h7v6H8v1H3V8H2z"/><path fill="#e6bd72" d="M2 1h6v1h2v4H8V4H3v2H1V2h1z"/><path fill="#7fd9be" d="M2 10h6v1h2v4H0v-4h2z"/>',
  check:'<path fill="#55998b" d="M2 8h2v2h2v2h2v-2h2V8h2V6h2V4h2v4h-2v2h-2v2h-2v2H8v2H5v-2H3v-2H1V8z"/><path fill="#a2efd1" d="M1 6h3v2h2v2h2V8h2V6h2V4h2V2h2v4h-2v2h-2v2h-2v2H8v2H5v-2H3v-2H1z"/>',
  streak:'<path fill="#ff9862" d="M9 0h2v3h2v5h2v5h-2v2H4v-2H2V7h2v2h2V5h2V3h1z"/><path fill="#ffdb85" d="M9 6h1v3h2v4h-2v2H6v-2H5v-2h2V9h2z"/>',
  star:'<path fill="#ffc569" d="M7 0h2v3h1v2h6v2h-2v2h-2v3h1v3h-2v-1H9v-1H7v1H5v1H3v-3h1V9H2V7H0V5h6V3h1z"/><path fill="#fff7ba" d="M7 4h1v5H5V8H3V6h4z"/>',
  badge:'<path fill="#d74264" d="M3 1h3v2h2v3H5V4H3zM10 1h3v3h-2v2H8V3h2z"/><path fill="#ffcc77" d="M5 5h6v2h2v6h-2v2H5v-2H3V7h2z"/><path fill="#ab5d33" d="M7 7h2v1h2v2H9v3H7v-3H5V8h2z"/>'
 };
 return '<div class="metric'+(String(value).length>=8?' wide':'')+'"><svg viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true">'+glyph[icon]+'</svg><div><b>'+value+'</b><span>'+label+'</span></div></div>'
}
function profileFold(title,body,detail=''){
 return '<details class="profileFold"><summary><span>'+title+'</span>'+(detail?'<b>'+detail+'</b>':'')+'</summary>'+body+'</details>'
}
function ladder(starting=false){
 const next=levels[s.l+1];
 const path=levels.map((name,l)=>{
  const active=s.l===l;
  const status=active?'<em>'+(starting?'Start here':'Current')+'</em>':l?goals[l-1]+' rep':'Starting rank';
  return '<div class="rung '+(active?'yourRank':'')+'"><div><strong>'+roles[l]+'</strong><span>'+name+'</span></div><div>'+status+'<span>'+cash(payScale[l].base)+' / shift</span></div></div>'
 }).join('');
 return profileFold('Career path',path+'<p>Finish a shift with at least '+minimumSat+'% satisfaction and enough reputation for the next job. You can accept the offer or stay and qualify again.</p>'+
  '<p>Below '+minimumSat+'% satisfaction you move down one restaurant, or retry the Bistro. Reputation carries over and stops at zero.</p>'+
  '<div class="slip">'+line('Correct answer','+3 rep')+line('Wrong answer','−5 rep')+line('Timed out','−6 rep')+'</div>',
  next?'Next · '+next:'Highest rank')
}
function payDetails(b){
 const p=payScale[s.l],wallet=wardrobePayments();
 const pay='<div class="slip">'+line('Base pay earned',cash(b.earned-b.tips-b.bonuses))+line('Tips',cash(b.tips))+line('Bonuses',cash(b.bonuses))+
  line('Career earnings',cash(b.earned),'sum')+line('Wardrobe purchases',cash(wallet.spent))+
  line('Bottles and racks',cash(personalCellar.summarize().spent))+line('Available to spend',cash(wardrobeBalance()),'banked')+'</div>';
 const terms='<p>At '+levels[s.l]+', each shift pays '+cash(p.base)+' plus '+cash(p.tip)+' per correct recommendation or pairing. A perfect shift adds '+cash(p.perfect)+'.</p>';
 const extras='<details><summary>Starred restaurant bonuses</summary>'+
  '<p>Birthdays, anniversaries and demanding guests tip double. A regular adds $5, then $10, then $15 on each successful return. Collectors add $20. A four- or five-star review earns $40 and 8 reputation.</p>'+
  '<div class="slip">'+line('Tableside · first try','$10')+line('Tableside · recovery','$5')+line('Dinner Rush · '+dinnerRush.goal+'% or more',cash(dinnerRush.pay)+' and +'+dinnerRush.rep+' rep')+
  line('Tasting menu · correct pour',cash(tastingNight.pay))+line('Private Event · correct decision',cash(privateEvent.pay))+'</div>'+
  '<p>Pass an inspection for +'+inspectionNight.rep+' reputation and '+inspectionNight.pay.slice(1).map(cash).join(' / ')+' at one, two or three stars.</p></details>';
 return profileFold('Pay and tips',pay+terms+extras,cash(p.base)+' / shift')
}
function profileStatus(b){
 const last=b.reports[0];
 if(s.pending){
  const detail=s.pending.choice?'Review answer':tastingNight.pending()?'Wine flight':serviceNight.pending()?'Tableside service':clock(s.pending.left??s.time)+' left';
  return 'Table '+s.pending.table+' · '+detail
 }
 if(s.briefing==='promotion')return 'Promotion accepted';
 if(s.briefing==='menu')return 'Pre-shift briefing';
 if(privateEvent.pending())return 'Host waiting';
 if(s.offer)return 'Job offer waiting';
 if(last?.night===s.night)return last.fired?'Below target':'Shift complete';
 return s.done+' / '+shiftSize()+' requests'
}
function profileAccuracy(b){
 // Older saves can predate either set of counters. Compare complete totals
 // with verifiable results, without adding the same dinner twice.
 const totals=s.careerTotals;
 if(totals&&!b.legacy&&totals.from<=b.from)return totals;
 const live=b.reports[0]?.night!==s.night;
 const found={correct:live?s.correct:0,wrong:live?s.served-s.correct:0,timeout:live?s.done-s.served:0};
 for(const r of b.reports){found.correct+=r.right;found.wrong+=r.wrong;found.timeout+=r.out}
 return totals&&totals.correct+totals.wrong+totals.timeout>=found.correct+found.wrong+found.timeout?totals:found
}
function overview(b){
 const t=profileAccuracy(b),count=t.correct+t.wrong+t.timeout;
 const record='<div class="slip">'+line('Correct',t.correct)+line('Incorrect',t.wrong)+line('Timed out',t.timeout)+
  line('All requests',count,'sum')+line('Current streak',b.current)+'</div>'+
  '<p>Timeouts count against accuracy. A miss or timeout ends your streak. Each guest at a table you answer counts once per shift.</p>'+
  '<p>Each shift starts at 100% satisfaction. Aim for at least '+Math.ceil(shiftSize()*.6)+' of '+shiftSize()+' correct. An undecided guest or a successful recovery can help restore satisfaction.</p>';
 return '<div class="inProgress '+(s.sat<minimumSat?'loss':'')+'"><b>'+profileStatus(b)+'</b><span>'+s.sat+'% satisfied</span></div>'+
  '<div class="statsBook">'+metric(cash(b.earned),'Earnings','coin')+metric(b.covers,'Guests served','guests')+
  metric(profileRate(t.correct,count),'Accuracy','check')+metric(b.best,'Best streak','streak')+
  metric(b.perfect,'Perfect shifts','star')+metric(b.promotions,'Promotions','badge')+'</div>'+
  profileFold('Service record',record,count?t.correct+' / '+count+' correct':'No answers yet')+
  payDetails(b)+ladder()+guestBook.profile(b)
}
function profileIntro(){
 const p=payScale[0];
 return '<h3>Your first shift</h3><p>Start at the Bistro with four tables, eight wines and six requests. Reputation carries over between shifts. Reach '+goals[0]+' and finish with at least '+minimumSat+'% satisfaction to earn your first job offer.</p>'+
  '<div class="slip">'+line('Base pay',cash(p.base))+line('Correct recommendation',cash(p.tip))+line('Perfect shift bonus',cash(p.perfect))+'</div>'+ladder(true)
}
function profileRate(right,total){
 if(!total)return '—';
 const pct=100*right/total;
 return (pct<80&&pct>=79.5||pct<100&&pct>=99.5?Math.floor(10*pct)/10:Math.round(pct))+'%'
}
function subjectLabel(name){
 return name.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
}
// Rank only groups with enough evidence. Break ties with the larger
// sample first. A single miss should never displace an established gap.
function skillStats(b,regions){
 const groups=new Map();
 for(const [name,v] of Object.entries(regions?b.areas:b.topics)){
  if(!v?.total)continue;
  const key=regions?name:academy.subjectFor(name);
  if(!groups.has(key))groups.set(key,{name:key,total:0,right:0,parts:[]});
  const g=groups.get(key);
  g.total+=v.total;g.right+=v.right;
  if(!regions)g.parts.push({name,total:v.total,right:v.right})
 }
 const bySample=(a,b)=>b.total-a.total||a.name.localeCompare(b.name,'en');
 const byRate=(a,b)=>a.right*b.total-b.right*a.total;
 const rows=[...groups.values()].sort((a,b)=>Number(b.total>=3)-Number(a.total>=3)||byRate(a,b)||bySample(a,b));
 let strong=null;
 for(const v of rows){
  if(v.total<3)continue;
  if(!strong||byRate(v,strong)>0||!byRate(v,strong)&&bySample(v,strong)<0)strong=v
 }
 const weak=rows.find(v=>v.total>=3&&v.right<v.total);
 if(weak&&strong&&!byRate(weak,strong))strong=null;
 return {rows,strong,weak,mode:regions?'area':'topic'}
}
function skillRow(v){
 const name=subjectLabel(v.name),percent=profileRate(v.right,v.total);
 const head='<div class="skillLine"><b>'+name+'</b><span>'+v.right+' / '+v.total+'</span><strong>'+percent+'</strong></div>'+
  '<div class="skillTrack"><i style="width:'+100*v.right/v.total+'%"></i></div>';
 if(!v.parts.length||v.parts.length===1&&v.parts[0].name===v.name)return '<div class="skillRow">'+head+'</div>';
 return '<details class="skillGroup"><summary>'+head+'</summary>'+
  v.parts.map(x=>'<div class="skillPart"><span>'+subjectLabel(x.name)+'</span><b>'+x.right+' / '+x.total+' · '+profileRate(x.right,x.total)+'</b></div>').join('')+'</details>'
}
function studyRecord(stats){
 const {rows,weak,strong,mode}=stats,regions=mode==='area';
 const title=regions?'Regions':'Subjects';
 const focus=(label,v)=>'<div class="focus"><span>'+label+'</span><b>'+subjectLabel(v.name)+'</b><strong>'+profileRate(v.right,v.total)+'</strong></div>';
 const intro=(weak?focus('Study next',weak):'')+(strong?focus('Strongest',strong):'');
 return '<h3>'+title+'</h3>'+(intro?'<div class="profileFocus">'+intro+'</div>':'')+
  (rows.length?'<p class="muted">'+(intro?'Career accuracy · Correct / total':'A study focus needs at least three questions in a group.')+'</p>'+rows.map(skillRow).join(''):
  '<p class="muted">'+(regions?'Answer a regional wine question in Career to see your first region here.':'Answer your first guest in Career to see your subjects here.')+'</p>')+
  '<p class="muted">'+(regions?'Only questions about a specific wine region count here.':'Subjects match the Academy. Open a group to see its topics.')+
  ' Practice leaves your Career scores unchanged.</p>'
}
function practiceSkill(){
 if(profileTab!==1||box.dataset.page!=='profile')return;
 const stats=profileView.skills[profileScroll.part];
 academy.fromStudy(stats.mode,stats.weak?.name)
}
const historySize=10;
function historyOutcome(r){
 if(r.next==null)return r.offer?'Offer pending':r.fired?'Below 60%':r.bonus?'Perfect shift':'Service complete';
 if(r.next>r.level)return 'Promoted to '+roles[r.next];
 if(r.next<r.level)return 'Moved to '+levels[r.next];
 return r.fired?'Bistro retry':r.offer?'Stayed on':r.bonus?'Perfect shift':'Service complete'
}
function historyEvent(r){
 // Older dinner plans could combine tableside service with another event.
 const names=[];
 if(r.tableside)names.push('Tableside Service');
 if(r.rush)names.push('Dinner Rush');
 if(r.tasting)names.push('Tasting Menu');
 if(r.pairing)names.push('Wine Pairing Dinner');
 if(r.privateEvent)names.push(subjectLabel(privateEvent.contract(r.privateEvent).name));
 if(r.regional)names.push(subjectLabel(r.regional.name)+' night');
 if(r.inspection)names.push(r.inspection.met?'Inspection passed':'Inspection below standard');
 return names.join(' · ')
}
function shiftHistory(b,start=0,selected=-1){
 const title='<h3>Shift history</h3>';
 if(!b.reports.length)return title+'<p class="muted">Your first report appears after the last guests leave. Each shift saves its results and pay here.</p>';
 return title+b.reports.slice(start,start+historySize).map((r,j)=>{
  const i=start+j,kind=historyEvent(r),outcome=historyOutcome(r);
  const status=[kind,outcome==='Service complete'?'':outcome].filter(Boolean).join(' · ');
  const total=r.right+r.wrong+r.out;
  return '<button id="receiptRow'+i+'" class="historyRow" onclick="pastReport('+i+')"'+(i===selected?' aria-current="true"':'')+'>'+
   '<span><b>Shift '+r.night+' · '+levels[r.level]+'</b>'+
   '<span>'+r.right+' / '+total+' correct · '+r.sat+'% satisfied</span>'+
   (status?'<span class="historyResult">'+status+'</span>':'')+
   (r.critic?'<span class="pressArchive">Review '+eveningReview.rating(r.critic.stars)+'</span>':'')+
   '</span><span><b>'+cash(r.total)+'</b></span></button>'
 }).join('')
}
function historyControls(){
 const {b}=profileView,start=profileScroll.start,length=b.reports.length;
 $('recentShifts').disabled=start===0;
 $('olderShifts').disabled=start+historySize>=length;
 $('shiftRange').textContent=(start+1)+'–'+Math.min(length,start+historySize)+' of '+length
}
function historyPage(direction){
 if(profileTab!==2||box.dataset.page!=='profile')return;
 const start=profileScroll.start+direction*historySize;
 if(start<0||start>=profileView.b.reports.length)return;
 profileScroll.start=start;
 delete profileScroll.places.history;
 // Discard the previous batch, even over a very long career.
 delete profileView.nodes.history;
 profileTab=-1;
 profilePage(2)
}
let profileReturn,profileTab=-1,profileScroll,profileView;
function profileKey(){
 return profileTab===0?'overview':profileTab===2?'history':profileScroll.part?'regions':'subjects'
}
function returnToProfile(){
 const back=profileReturn,tab=profileTab,panes=profileScroll;
 if(!panes||tab<0)return ()=>profile();
 panes.places[profileKey()]=rememberPane();
 profileView=null;
 return ()=>profile(back,tab,panes)
}
function closeProfile(){
 const back=profileReturn;
 profileTab=-1;profileView=profileScroll=profileReturn=null;
 back()
}
function profileLinks(){
 return menuItem('Wardrobe','wardrobe(returnToProfile())','outfit',cash(wardrobeBalance()))+
  menuItem('My cellar','personalCellar.open(returnToProfile())','bottle',personalCellar.summarize().count+' / '+personalCellar.total)+trophyEntry()
}
function profile(back=inLobby?closeFront:closeBox,tab=0,panes={part:0,start:0,selected:-1,places:{}}){
 profileReturn=back;profileTab=-1;profileScroll=panes;
 const b=s.record||buildRecord(),exists=careerExists||!inLobby;
 profileView={b,exists,nodes:{},skills:[],painted:false,linksReady:tab===0};
 const tabs='<div class="folioTabs" role="group" aria-label="Profile pages">'+['Overview','Skills','History'].map((v,i)=>'<button id="profileTab'+i+'" onclick="profilePage('+i+')">'+v+'</button>').join('')+'</div>';
 const links='<div class="profileLinks" id="profileLinks" hidden>'+(tab===0?profileLinks():'')+'</div>';
 const switcher='<div id="skillSwitch" class="profileTools" role="group" aria-label="Show skills by" hidden>'+
  '<button id="byTopic" onclick="changeSkill(0)">Subjects</button><button id="byArea" onclick="changeSkill(1)">Regions</button></div>';
 const range='<div id="historyNav" class="profileTools" role="group" aria-label="Shift pages" hidden>'+
  '<button id="recentShifts" onclick="historyPage(-1)">Newer</button><b id="shiftRange" role="status"></b><button id="olderShifts" onclick="historyPage(1)">Older</button></div>';
 const label=inLobby?'Main menu':back===pause?'Back to pause':back===closeBox?'Resume service':'Back to report';
 const body='<div id="profileIdentity" hidden>'+portraitBand(s.l,s.night)+(exists?repLine(s.rep,s.l):'')+'</div><div class="sheet" id="profilePage"></div>';
 const actions=exists?'<button class="primary" onclick="practiceSkill()">Practice in Academy</button>':'';
 folio('Profile',body,actions,closeProfile,label,'profile',links+(exists?switcher+range+tabs:''));
 profilePage(exists?tab:0)
}
function rememberProfilePage(){
 if(profileTab<0)return;
 const key=profileKey();
 profileScroll.places[key]=rememberPane();
 profileView.nodes[key]=[...$('profilePage').children]
}
function changeSkill(part){
 if(box.dataset.page!=='profile'||profileTab!==1||profileScroll.part===part)return;
 rememberProfilePage();
 profileScroll.part=part;profileTab=-1;
 profilePage(1)
}
function profilePage(i){
 if(!profileView||box.dataset.page!=='profile'||profileTab===i||![0,1,2].includes(i))return;
 const {b,exists,nodes,skills}=profileView;
 if(!exists&&i)return;
 rememberProfilePage();profileTab=i;
 const {part,start,selected,places}=profileScroll;
 const key=profileKey(),content=$('profilePage'),scroll=box.querySelector('.folioScroll');
 $('profileIdentity').hidden=$('profileLinks').hidden=i!==0;
 if(exists){
  $('skillSwitch').hidden=i!==1;
  $('historyNav').hidden=i!==2||b.reports.length<=historySize;
  box.querySelector('.folioActions').hidden=i!==1;
  for(let j=0;j<3;j++)$('profileTab'+j).setAttribute('aria-pressed',j===i);
  if(i===1){
   $('byTopic').setAttribute('aria-pressed',part===0);$('byArea').setAttribute('aria-pressed',part===1);
   skills[part]??=skillStats(b,part)
  }
  if(i===2&&b.reports.length>historySize)historyControls()
 }
 if(nodes[key]?.length)content.replaceChildren(...nodes[key]);
 else{
  const page=!exists?profileIntro():i===0?overview(b):i===1?studyRecord(skills[part]):shiftHistory(b,start,selected);
  content.innerHTML=page+(exists&&b.legacy?'<p class="muted">Shift reports and pay start with shift '+b.from+'. Earlier saved answers contribute to skills and guest counts.</p>':'')
 }
 if(i===0&&!profileView.painted){
  if(!profileView.linksReady)$('profileLinks').innerHTML=profileLinks();
  playScene('profile',s.l,false);profileView.painted=true
 }
 scroll.scrollTop=0;places[key]?.();
 if(i===2&&selected>=start&&selected<start+historySize&&profileScroll.reveal){
  $('receiptRow'+selected)?.scrollIntoView?.({block:'nearest'});
  profileScroll.reveal=false
 }
}
function pastReport(i){
 if(!s.record?.reports[i])return;
 const onHistory=box.dataset.page==='profile'&&profileTab===2;
 const state=onHistory?profileScroll:{part:0,start:0,selected:-1,places:{}};
 const back=onHistory?returnToProfile():()=>profile(undefined,2,state);
 browseReport(i,back,state)
}
function browseReport(i,back,state){
 const report=s.record?.reports[i];
 if(!report)return;
 const start=Math.floor(i/historySize)*historySize;
 if(start!==state.start){state.start=start;delete state.places.history}
 state.selected=i;state.reveal=true;
 showReport(report,false,back,null,{i,state})
}
function profileFromReport(){
 const restore=rememberPane(),receipt=returnToReceipt;
 profile(()=>{receipt();restore()})
}
function line(label,value,style=''){
 return '<div class="slipLine '+style+'"><span>'+label+'</span><b>'+value+'</b></div>'
}
function managerLine(r){
 if(r.fired)return r.level?'“We needed 60% satisfaction. Your next shift will be at '+levels[r.level-1]+'. Let’s build back from there.”':'“We needed 60% satisfaction. Let’s give it another go here at the Bistro.”';
 if(r.offer)return '“'+levels[r.level+1]+' has a spot for you as '+roles[r.level+1]+'. Interested?”';
 if(r.privateEvent?.bonus===3*privateEvent.pay)return '“The whole room raised a glass together, and you stayed within budget. '+privateEvent.contract(r.privateEvent).host+' sent '+cash(r.privateEvent.bonus)+' for you.”';
 if(r.bonus&&r.privateEvent)return '“Every guest question was right. Let’s look back at the host’s requests together.”';
 if(r.bonus&&r.tableside&&!r.tableside.clean)return '“You earned a perfect score on the guest questions. Let’s go over the wine service together.”';
 if(r.bonus&&r.tasting&&r.tasting.bonus<3*tastingNight.pay)return '“You got every guest question right. I’ve left a few notes on the flight for you.”';
 if(r.bonus)return '“Every request, spot on. You’ve earned a perfect-shift bonus tonight.”';
 if(r.tasting?.bonus===3*tastingNight.pay)return '“You took table '+r.tasting.table+' through all three pours beautifully. You earned another '+cash(r.tasting.bonus)+'.”';
 if(r.rush?.bonus)return '“You kept the room happy through the rush. That extra '+cash(r.rush.bonus)+' is yours.”';
 if(r.level>0&&r.out&&!r.rush)return '“When a timer hits 0:30, tap Serve next. It takes you to the table with the least time left.”';
 if(r.rush)return '“Next time the room fills up, take the shortest timer first. We’re aiming for '+r.rush.goal+'% satisfaction.”';
 if(r.out)return '“Keep an eye on the shortest timer. Those last few seconds can save a table.”';
 if(r.tipped)return '“Your recommendations made an impression. The guests left you '+cash(r.tips)+' in tips.”';
 return '“Thanks for looking after our guests. Take a moment to review tonight’s service.”'
}
function showReport(r,animate=false,historyBack=null,reviewPlan=null,browse=null){
 returnToReceipt=()=>showReport(r,false,historyBack,null,browse);
 const l=r.level;
 const outcome=historyBack?historyOutcome(r):r.offer?'Job offer':r.fired?'Below target':r.bonus?'Perfect shift':'Service complete';
 const message=historyBack&&(r.offer||r.fired)?
  r.next==null?'Return to Career to finish this shift.':r.next>l?'You accepted the offer at '+levels[r.next]+'.':
   r.fired?'Satisfaction finished below '+minimumSat+'%. Your next shift was assigned to '+levels[r.next]+'.':'You chose to stay at '+levels[l]+'.':
  managerLine(r);
 const title='Shift '+r.night+' · '+levels[l];
 const count=(id,end,format)=>'<span class="changing" data-number="'+id+'" aria-hidden="true">'+format(end)+'</span><span class="readOnly">'+format(end)+'</span>';
 const repChange=r.change==null?'':' <em class="'+(r.change<0?'loss':'')+'">('+signedRep(r.change)+')</em>';
 const extra=r.occasion?.extra||0,regularTips=r.tips-extra;
 const lead=r.inspection?inspectionNight.review(r):r.critic?eveningReview.frontPage(r):'<div class="nightArt">'+sceneCanvas('The manager presenting the end of shift report')+'</div>'+
  '<div class="managerNote"><div class="kicker">'+title+'</div><h3>'+outcome+'</h3><p>'+message+'</p></div>';
 // Historical reports carry their own subject even after the journal rolls over.
 const practice=historyBack?studyHint(r.studyTopic):practiceButton(reviewPlan||shiftReview());
 const result=lead+'<div class="sheet reportSheet">'+
  ((r.critic||r.inspection)&&(r.fired||r.offer)?'<div class="pressDecision"><b>'+outcome+'</b> '+message+'</div>':'')+
  '<div class="counts">'+[[r.covers,r.privateEvent?'Advised':l>=2?'Served':'Guests'],[r.right,'Correct'],[r.wrong,'Wrong'],[r.out,'Timed out']].map(([n,v])=>'<span><b>'+n+'</b>'+v+'</span>').join('')+'</div>'+
  practice+
  (r.inspection&&r.critic?'<details class="guidePress"><summary>Undercover critic · '+r.critic.stars+' / 5 stars</summary>'+eveningReview.frontPage(r)+'</details>':'')+
  tastingNight.review(r)+pairingNight.review(r)+privateEvent.review(r)+regionalNight.review(r)+serviceNight.debrief(r)+guestBook.note(r)+reportPrizes(r)+'<div class="slip">'+(r.critic||r.inspection?'':line('Satisfaction',r.sat+'%'))+line('Reputation'+repChange,count('rep',r.rep,String))+
  line('Base pay',cash(r.base),'divider')+line('Tips · '+r.tipped+' × '+cash(r.tipped?regularTips/r.tipped:payScale[l].tip),cash(regularTips))+
  celebrations.receipt(r)+bottleCalls.receipt(r)+serviceNight.receipt(r)+dinnerRush.receipt(r)+tastingNight.receipt(r)+privateEvent.receipt(r)+inspectionNight.receipt(r)+
  (r.critic?.cash?line('Critic’s bonus',cash(r.critic.cash),'occasionTip'):'')+
  (r.bonus?line('Perfect shift',cash(r.bonus)):'')+
  line('Tonight’s pay',count('pay',r.total,cash),'sum')+
  line('Career earnings',cash(r.earned),'banked')+'</div>'+
  (r.offer?'<div class="jobNote"><strong>'+starsFor(l+1)+' &nbsp; '+levels[l+1]+'</strong><span>'+cash(payScale[l+1].base)+' / shift · '+rooms[l+1].plan.length+' tables · '+presets[l+1].length+' wines</span>'+
   (r.next==null?'':r.next>l?'<span>Accepted · '+roles[r.next]+'</span>':'<span>Stayed at '+levels[l]+'</span>')+'</div>':
   !r.fired&&l<3?'<p class="muted center">'+(goals[l]-r.rep)+' more reputation for an offer from '+levels[l+1]+'.</p>':'')+
  (l===0&&!historyBack&&!r.offer?'<details class="bistroPreview" ontoggle="if(this.open)this.scrollIntoView({block:\'nearest\'})"><summary>Preview next menu</summary>'+menuCard(r.night+1,0)+'</details>':'')+
  (historyBack?'':menuGroup([menuItem('Profile','profileFromReport()','person')]))+'</div>';
 const paging=browse&&s.record.reports.length>1;
 const actions=paging?'<button id="newerReport" aria-label="Newer shift" '+(!browse.i?'disabled':'')+'>Newer</button>'+
  '<button id="olderReport" aria-label="Older shift" '+(browse.i===s.record.reports.length-1?'disabled':'')+'>Older</button>':historyBack?'':
  r.offer?'<button onclick="chooseJob(false)">Stay here</button><button class="primary" onclick="chooseJob(true)">Accept offer</button>':
  l>0&&r.fired?'<button class="primary" onclick="chooseJob(false)">Return to '+(l===1?'Bistro':levels[l-1])+'</button>':
  '<button class="primary" onclick="chooseJob(false,true)">Start shift '+(r.night+1)+'</button>';
 folio('Shift report',result,actions,historyBack||home,historyBack?'Back to history':'Main menu','report');
 if(paging){
  $('newerReport').onclick=()=>browseReport(browse.i-1,historyBack,browse.state);
  $('olderReport').onclick=()=>browseReport(browse.i+1,historyBack,browse.state)
 }
 if(r.regional)regionalNight.paint(r.regional.name);
 if(r.inspection)guestPortrait.printCritic(r,true);
 if(r.critic)guestPortrait.printCritic(r);
 else if(!r.inspection)playScene('report',l,animate,r)
}
function openBriefing(animate=true,startNext=false){
 const l=s.l;
 if(s.briefing==='promotion'){
  returnToReceipt=()=>openBriefing(false);
  const p=payScale[l];
  const detail='<div class="ceremonyArt">'+sceneCanvas('The manager awards your new rank at '+levels[l])+'</div>'+
   '<div class="appointment"><div class="kicker">'+starsFor(l)+' &nbsp; '+levels[l]+'</div><h3>'+roles[l]+'</h3>'+
   '<p>“'+(l===3?'Welcome to Le Ciel. Tap Serve next for the shortest timer, or pick a table in the queue.':l===2?'The gold outline marks the shortest timer. Tap Serve next or choose another table.':'When several tables call, tap Serve next for the shortest timer. You can also pick a table yourself.')+'”</p></div>'+
   repLine(s.rep,l)+'<div class="sheet">'+reportPrizes(s.record?.reports[0],true)+'<div class="slip">'+line('Shift '+s.night,rooms[l].plan.length+' tables')+line(houseWineLabel(l),s.ids.length)+
   line('Requests',shiftMix(l))+line('Base pay',cash(p.base),'divider')+line('Tip per recommendation',cash(p.tip))+line('Perfect shift bonus',cash(p.perfect))+'</div>'+
   '<p class="muted center">'+(l===3?'Certified questions and cocktail recipes are now in service.':'Next stop · '+levels[l+1]+' at '+goals[l]+' reputation')+'</p></div>';
  folio('Promotion',detail,'<button class="primary" onclick="viewDinner()">See tonight’s menu</button>',home,'Main menu','promotion');
  playScene('promotion',l,animate)
 }else{
  serviceNight.prepare();
  if(serviceNight.plan()||dinnerRush.current()||tastingNight.current()||pairingNight.current()||privateEvent.current()||regionalNight.current()||inspectionNight.current())return serviceNight.meeting();
  if(startNext)return beginDinner();
  folio('Shift '+s.night,portraitBand(l,s.night)+'<div class="sheet"><h3 class="center">Tonight’s menu</h3>'+menuCard()+'</div>',
   '<button class="primary" onclick="beginDinner()">Start next shift</button>',home,'Main menu','dinner');
  playScene('profile',l,false)
 }
}
function viewDinner(){
 s.briefing='menu';save();openBriefing()
}
function beginDinner(){
 if(s.briefing!=='menu'||s.free)return;
 delete s.briefing;
 refitFloor();closeBox();spawn();active=true;
 serviceHint();
 if(serviceNight.plan()||dinnerRush.current()||tastingNight.current()||pairingNight.current()||privateEvent.current()||regionalNight.current()||inspectionNight.current())hud();
 if(privateEvent.pending())privateEvent.show();
 save()
}
;
/* wardrobe.js */
// Every key is permanent. Save the price actually paid so a later catalogue
// price change can never alter the balance or charge for the same item twice.
// The picker uses broad style families. They only change browsing, never who
// can wear a cut. Existing outfits continue to use their original cut IDs.
const hairFamilies=[
 ['Short cuts',[
  ['part','Side part'],['pixie','Pixie'],['taper','Coily taper'],['quiff','Undercut'],
  ['fade','Fade'],['flattop','High top'],['crop','Crop'],['slick','Slicked back'],['shaved','Bald']
 ]],
 ['Bobs & layers',[
  ['beach','Long waves'],['silk','Long straight'],['lob','Angled lob'],['fringe','Full bangs'],
  ['curtain','Curtain bangs'],['bob','Bob'],['shag','Wolf cut'],['waves','Wavy']
 ]],
 ['Curls & coils',[
  ['afro','Afro'],['ringlets','Long curls'],['twistout','Twist-out'],['curlbob','Curly bob'],
  ['shortcoils','Short Afro'],['curls','Curls']
 ]],
 ['Braids & locs',[
  ['box','Box braids'],['locs','Locs'],['cornrows','Cornrows'],['sidebraid','Side braid'],
  ['twists','Two-strand twists'],['locbun','Loc bun'],['halo','Braided crown'],['braids','Braids']
 ]],
 ['Updos & ponies',[
  ['chignon','Low chignon'],['puff','High puff'],['halfup','Half-up bow'],['puffs','Twin puffs'],
  ['ponycurl','Curly pony'],['knots','Bantu knots'],['bun','High bun'],['pony','Ponytail']
 ]]
];
// Alternate families in the full gallery to show a range on the first screen.
const haircutList=[];
for(let row=0;hairFamilies.some(([,cuts])=>row<cuts.length);row++){
 for(const [,cuts] of hairFamilies)if(cuts[row])haircutList.push(cuts[row])
}
const uniformStock={
 jacket:[
  ['house','House suit',0,'#363047','#1a182d','#58516b'],
  ['sleeves','Shirt sleeves',0,'#fff1d7','#b7a3ab','#fffbed'],
  ['harbor','Harbor blue',115,'#345798','#182c58','#6994ce'],
  ['claret','Claret',180,'#a0324a','#55172c','#db6170'],
  ['pine','Evergreen',265,'#196458','#103139','#4da986'],
  ['ivory','Ivory tuxedo',450,'#ffedcc','#282439','#fffbee'],
  ['midnight','Midnight blue',220,'#233763','#101c38','#4e659f'],
  ['double','Double-breasted',325,'#78534b','#442e39','#b08063'],
  ['stripe','Pinstripe',390,'#423f54','#211d36','#8b8aa4'],
  ['champagne','Champagne',480,'#e1b979','#855937','#ffe7ab'],
  ['burgundy','Burgundy tuxedo',650,'#791e3d','#211729','#ca4661'],
  ['italian','Italian tailored suit',1200,'#446480','#20354c','#92bfd2'],
  ['velvet','Velvet dinner jacket',1500,'#0d4b46','#11172a','#61c8a2'],
  ['bespoke','Bespoke three-piece',5000,'#302342','#141526','#dfab5b']
 ],
 shirt:[
  ['white','White',0,'#fff6e4','#cdbca9','#ffffff'],
  ['cream','Cream',0,'#ffe4b9','#c59a77','#fff7dd'],
  ['blue','Powder blue',45,'#addeff','#6284ab','#ddf5ff'],
  ['black','Black',75,'#37374c','#191725','#74768e'],
  ['pink','Rose pink',65,'#ffbdcf','#bd708a','#ffecf1'],
  ['french','French cuffs',170,'#f5fcff','#8fa1b7','#ffffff']
 ],
 vest:[
  ['plain','No vest',0,'#ffedd2','#c2a68e'],
  ['slate','Slate',0,'#544f67','#242439'],
  ['honey','Honey gold',65,'#c0883f','#71422c'],
  ['sage','Sage',95,'#70a280','#2b544b'],
  ['merlot','Merlot',120,'#b03c57','#651630'],
  ['royal','Royal brocade',245,'#635198','#382359'],
  ['tweed','Tweed',145,'#b3815b','#684439'],
  ['charcoal','Charcoal',80,'#454458','#201f35'],
  ['herringbone','Herringbone',215,'#95a5b0','#455264'],
  ['burgundy','Burgundy',175,'#791934','#42172c'],
  ['emerald','Emerald',240,'#168369','#0c3d42']
 ],
 tie:[
  ['house','Red bow',0,'#c9334e','#7a2038'],
  ['silk','Black silk',0,'#353447','#100f25'],
  ['sea','Teal bow',24,'#40c0bc','#14616b'],
  ['stripe','Club stripe',45,'#435aa5','#222a60'],
  ['gold','Gold bow',85,'#ffc359','#b95c2c'],
  ['rose','Rosé satin',125,'#ff91a0','#a54764'],
  ['open','Open collar',0],['black','Black bow',40,'#37354c','#110f22'],
  ['skinny','Skinny tie',55,'#822852','#3f1428'],
  ['dotted','Polka dot bow',90,'#27365c','#151b37'],
  ['print','Floral silk',145,'#177766','#073a40'],
  ['ascot','Bordeaux ascot',190,'#ac264b','#571031'],
  ['paisley','Paisley ascot',290,'#463692','#201843']
 ],
 apron:[
  ['none','No apron'],['short','Short apron',0,'#403c51','#201b32'],
  ['long','Full length',95,'#262b44','#131427'],
  ['linen','French linen',135,'#f9e2ba','#b78563'],
  ['leather','Saddle leather',280,'#a75937','#512638'],
  ['stripe','Bistro stripe',185,'#2b5177','#182d4d']
 ],
 // Pin IDs stay stable across updates. Only the empty lapel is a starter.
 pin:[
  ['none','No pin'],
  ['brass','Brass stud',0,'#ffcf77','#aa6334',null,'pour'],
  ['silver','Silver leaf',0,'#e0efff','#8094b7',null,'perfect'],
  ['star','Gold star',0,'#ffda64','#d67a29',null,'star'],
  ['compass','Atlas compass',0,'#44d8c0','#187786',null,'map'],
  ['grape','Grape cluster',0,'#ce96ff','#7945ae',null,'case'],
  ['glass','Ruby glass',0,'#ff6375','#af2b51',null,'nose'],
  ['diamond','Blue diamond',0,'#74e5ff','#3d62d1',null,'ciel'],
  ['golden','Golden Grapes',0,'#ffd558','#b84b1a',null,'slam'],
  ['emerald','Emerald bottle',0,'#4fefae','#187669',null,'labelSet'],
  ['key','Cellar key',0,'#ffce58','#b56b32',null,'cellarMaster'],
  ['crown','Sommelier crown',0,'#ffc047','#bb561d',null,'legendary']
 ],
 tool:[
  ['steel','Brushed steel',0,'#adbaca','#62738d'],
  ['olive','Olive wood',55,'#d9985c','#84452a'],
  ['ebony','Black horn',110,'#494359','#171426'],
  ['lapis','Lapis lazuli',195,'#457ae9','#253879'],
  ['pearl','Pearl inlay',360,'#ffeff4','#b08bab'],
  ['reserve','Gold reserve',750,'#ffd461','#b2632a'],
  ['prong','Two-prong opener',325,'#bf9c76','#663e37'],
  ['walnut','Walnut wine key',485,'#ac6244','#58332d'],
  ['engraved','Engraved silver',925,'#c8d7ed','#495585'],
  ['platinum','Platinum wine key',3500,'#ecfaff','#7c8fb3']
 ],
 square:[
  ['house','House fold',0,'#fff3d4','#b39886'],['none','No square'],
  ['red','Silk red',40,'#e44254','#891630'],['sky','Blue linen',60,'#7ccafa','#3982c1'],
  ['green','Emerald puff',130,'#34cf9c','#19685e'],['print','Gold paisley',245,'#ffca6c','#a35329']
 ],
 chain:[
  ['none','No chain'],['steel','Silver chain',115,'#d0e2f8','#637295'],
  ['brass','Brass chain',150,'#ebb45b','#94552b'],['double','Double gold',480,'#ffe787','#c98231']
 ],
 earring:[
  ['none','No earrings'],['stud','Gold studs',65,'#ffcf5b','#a85827'],
  ['pearl','Pearl drops',140,'#fff5d9','#ca9394'],['hoop','Silver hoops',115,'#ddf0ff','#667597'],
  ['diamond','Diamonds',800,'#9feeff','#356ccc']
 ],
 watch:[
  ['none','No watch'],['leather','Brown leather',160,'#dda56e','#68372c'],
  ['steel','Steel diver',425,'#aabbd9','#455773'],['black','Black dial',600,'#666783','#1d1d36'],
  ['gold','Gold dress watch',2500,'#ffd45f','#b16630'],['diamond','Diamond dress watch',10000,'#b4faff','#566c9b']
 ],
 cuff:[
  ['none','No cufflinks'],['silver','Silver knots',80,'#dde6ff','#7786b3'],
  ['onyx','Onyx',125,'#393452','#18172b'],['sapphire','Sapphire',285,'#5389ff','#2e3674'],
  ['gold','Gold bars',350,'#ffcc56','#a85927']
 ],
 cut:haircutList,
 beard:[
  ['none','Clean shave'],['stubble','Stubble'],['mustache','Mustache'],['goatee','Goatee'],
  ['short','Short beard'],['full','Full beard'],['handlebar','Handlebar'],['classic','Handlebar beard']
 ],
 glasses:[
  ['none','No glasses'],['round','Round',0,'#48324a','#1c182a'],
  ['square','Square',0,'#31577b','#1d1e32'],['black','Black frames',0,'#242032','#110d23'],
  ['wire','Wire frames',80,'#e0eefe','#566580'],['tortoise','Tortoiseshell',175,'#b96c36','#53212a'],
  ['gold','Gold rims',425,'#ffd660','#985528']
 ],
 hair:[
  ['chestnut','Chestnut',0,'#4d2730','#874636'],['espresso','Black',0,'#231e30','#484361'],
  ['auburn','Copper',0,'#be4f26','#f58b44'],['wheat','Blond',0,'#e7b25b','#ffdc86'],
  ['silver','Silver',0,'#aca4b3','#f4ecdf'],['plum','Plum',0,'#763f7a','#c767a0'],
  ['salt','Salt & pepper',0,'#535264','#c9c5c7'],['brown','Walnut',0,'#72412e','#af7550'],
  ['honey','Honey',0,'#b56d2f','#ffbf59'],['cocoa','Dark brown',0,'#301d22','#634038'],
  ['wine','Burgundy',0,'#641532','#b93757'],['ash','Ash blond',0,'#b3977a','#ead4ac'],
  ['rose','Rose gold',0,'#c66d68','#ffc49e'],['platinum','Platinum',0,'#e0d4bc','#fff9e9']
 ],
 skin:[
  ['fair','Tone 1',0,'#ffe0bf','#e0a27e'],['warm','Tone 2',0,'#f7bf89','#cc8059'],
  ['sand','Tone 3',0,'#e5a06a','#ab5b46'],['bronze','Tone 4',0,'#bf7751','#884236'],
  ['umber','Tone 5',0,'#8f4c37','#5d2d2a'],['deep','Tone 6',0,'#63372d','#401e23']
 ]
};
const slots=Object.keys(uniformStock),pieces=new Map();
for(const slot of slots)uniformStock[slot]=uniformStock[slot].map(([id,name,price=0,color,shade,light,award])=>{
 const item={slot,id,key:slot+'.'+id,name,price,color,shade,light,award};
 pieces.set(item.key,item);return item
});
const starterStyle=Object.fromEntries(slots.map(k=>[k,k==='skin'?'warm':uniformStock[k][0].id]));
const styleKey='somm.startLook';
const stylePiece=(key,id)=>pieces.get(key+'.'+id)||pieces.get(key+'.'+starterStyle[key]);
const trophyPins=new Map(uniformStock.pin.filter(i=>i.award).map(i=>[i.award,i]));
function inCloset(item,state=s){
 if(!item.award)return item.price===0||Object.hasOwn(state.attire?.paid||{},item.key);
 // Unlocks follow lifetime progress, including the backup. Never sell a pin
 // or copy one into a fresh player’s starter outfit.
 if(state!==s&&state!==savedService)return false;
 if(fitting&&fitting.owner===state&&box.dataset.page==='wardrobe')return fitting.rewards.has(item.award);
 const d=awardById(item.award);
 return reached(d,d.shelf===3||d.id==='legendary'?trophyTotals():lifetimeTotals())
}
// Keep a former selection on disk even while its trophy is locked. All
// previews and worn looks go through the normal ownership check on read.
function ownedStyle(ids,state=s,retainPin=false){
 return Object.fromEntries(slots.map(key=>{
  const item=stylePiece(key,ids?.[key]);
  return [key,(retainPin&&key==='pin')||inCloset(item,state)?item.id:starterStyle[key]]
 }))
}
function wornIds(state=s){return ownedStyle(state.attire?.wear,state)}
function savedOutfits(state=s,retainPin=false){
 return Array.from({length:3},(_,i)=>{
  const ids=state.attire?.outfits?.[i];
  return ids&&typeof ids==='object'&&typeof ids.jacket==='string'?ownedStyle(ids,state,retainPin):null
 })
}
const sameStyle=(a,b)=>a&&b&&slots.every(k=>a[k]===b[k]);
function stylePieces(ids){
 return Object.fromEntries(slots.map(key=>[key,stylePiece(key,ids[key])]))
}
let firstLook=read(styleKey);
function starterAttire(reset){
 // The first outfit can be designed without creating a career. A fresh career
 // keeps the player's physical appearance and starts with the house uniform.
 if(reset){
  const {cut,hair,skin,beard,glasses}=wornIds();
  return {wear:ownedStyle({...starterStyle,cut,hair,skin,beard,glasses},{}),paid:{}}
 }
 try{
  // Before saved outfits were introduced the starter look was a flat list of IDs.
  firstLook=read(styleKey);
  const old=JSON.parse(firstLook||'null');
  if(old)return {wear:ownedStyle(old.wear||old,{},true),paid:{},outfits:savedOutfits({attire:{outfits:old.outfits}},true)}
 }catch{}
 return {wear:{...starterStyle},paid:{}}
}
if(!careerExists&&!unreadable&&firstLook)s.attire=starterAttire(false);
let styledFor,styledLook;
// A saved pin can unlock during service or while studying, without an
// outfit change. Refresh that cached look only when leaving a menu or
// earning an achievement, never on every animation frame.
function refreshSelectedPin(){
 const selected=s.attire?.wear?.pin;
 if(styledFor!==s.attire||styledLook?.pin.id!=='none'||!selected||selected==='none')return;
 styledLook=null;previousPlayer=null;titleArt.invalidate()
}
function uniform(){
 const owner=savedService||s;
 if(!styledLook||styledFor!==owner.attire){
  styledFor=owner.attire;styledLook=stylePieces(wornIds(owner))
 }
 return styledLook
}
function wardrobePayments(state=s){
 // The wallet is derived, so ignoring former pin charges refunds the exact
 // amount once, even after restoring a backup. Keep historic trophy credit.
 let spent=0,refunded=0;
 for(const [key,price] of Object.entries(state.attire?.paid||{})){
  if(!Number.isSafeInteger(price)||price<=0)continue;
  if(pieces.get(key)?.slot==='pin')refunded+=price;
  else spent+=price
 }
 return {spent,refunded}
}
function wardrobeBalance(state=s){
 return Math.max(0,(state.record?.earned||0)-wardrobePayments(state).spent-personalCellar.summarize(state).spent)
}
function estimateLook(ids){
 const before=wornIds();
 const changes=slots.filter(k=>ids[k]!==before[k]).map(k=>stylePiece(k,ids[k]));
 const buying=changes.filter(item=>!item.award&&!inCloset(item));
 return {changes,buying,total:buying.reduce((sum,i)=>sum+i.price,0)}
}
function applyLook(ids,confirmed){
 if(slots.some(k=>!pieces.has(k+'.'+ids[k])))return 'Choose a piece from the shop.';
 const {buying,total}=estimateLook(ids);
 const pin=stylePiece('pin',ids.pin);
 if(!inCloset(pin))return 'Earn '+awardById(pin.award).title+' to wear '+pin.name+'.';
 if(total!==confirmed)return 'Please check the total again.';
 if(total>wardrobeBalance()||(!careerExists&&total))return 'You need more shift pay for that outfit.';
 const next={wear:{...ids},paid:{...s.attire?.paid},outfits:savedOutfits(s,true)};
 for(const item of buying)next.paid[item.key]=item.price;
 return writeAttire(next)
}
function writeAttire(next){
 if(s.free||savedService||unreadable||read('lastPourV3')!==diskCareer||(!careerExists&&read(styleKey)!==firstLook))return 'Your save changed. Reload the game before changing outfits.';
 // Store the purchase and worn selections in one write. A failed write
 // leaves memory, wallet and the old save untouched, including paused timers.
 const snapshot={...s,attire:next};
 if(!inLobby&&s.floor)snapshot.position=servicePosition();
 const raw=careerExists?encodeCareer(snapshot):JSON.stringify(next);
 if(!storeValue(careerExists?'lastPourV3':styleKey,raw))return 'Couldn’t save this outfit. No money spent. Check your browser storage.';
 if(careerExists){
  diskCareer=raw;
  if(snapshot.position)s.position=snapshot.position
 }else firstLook=raw;
 s.attire=next;titleArt.invalidate();previousPlayer=null;
 return ''
}

// Every category stays within five thumb-sized buttons, even on a small phone.
const racks=[
 ['Clothes','jacket','shirt','vest','tie','apron'],
 ['Look','cut','hair','skin','beard','glasses'],
 ['Extras','pin','square','chain','earring'],
 ['Gear','tool','watch','cuff'],
 ['Saved']
];
const rackLabels={
 jacket:['Jackets','Jackets'],shirt:['Shirts','Shirts'],vest:['Vests','Waistcoats'],tie:['Ties','Neckwear'],apron:['Aprons','Aprons'],
 cut:['Hair','Hairstyles'],hair:['Color','Hair & beard color'],skin:['Skin','Skin tone'],beard:['Beard','Facial hair'],glasses:['Glasses','Glasses'],
 pin:['Pins','Lapel pins'],square:['Squares','Pocket squares'],chain:['Chains','Lapel chains'],earring:['Earrings','Earrings'],
 tool:['Openers','Wine openers'],watch:['Watches','Watches'],cuff:['Cufflinks','Cufflinks']
};
let fitting;
function wardrobe(back=closeFront){
 if(s.free||savedService)return;
 fitting={back,family:0,tab:0,features:racks.map(()=>0),owned:false,earnedOnly:false,review:false,scroll:{},replace:null,
  undo:[],tiles:new Map(),zoom:{},owner:s,rewards:new Set(),trophies:trophyTotals()};
 for(const id of trophyPins.keys())if(reached(awardById(id),fitting.trophies))fitting.rewards.add(id);
 const tabs=racks.map(([label],i)=>'<button id="rack'+i+'" onclick="openRack('+i+')" aria-pressed="'+(i===0)+'"><canvas width="32" height="28" aria-hidden="true" id="rackIcon'+i+'"></canvas>'+label+'</button>').join('');
 const content='<div class="dressingRoom"><canvas width="198" height="108" id="mirror" role="img" aria-label="Outfit preview"></canvas>'+
  '<button id="zoomOutfit" type="button" onclick="zoomOutfit()" aria-label="Zoom in">'+
  '<svg aria-hidden="true" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" stroke-linecap="round" fill="none">'+
  '<circle cx="10" cy="10" r="6.8"/><path d="m15 15 6 6M7 10h6"/><path class="zoomPlus" d="M10 7v6"/></svg></button>'+
  '<span id="fittingNote" aria-hidden="true" hidden></span></div>'+
  '<div class="closet"><div id="shopControls"></div><div id="shelfItems" tabindex="0"></div></div>';
 const actions='<div class="shopStatus" id="shopStatus" role="status" aria-atomic="true"></div>'+
  '<div class="shopButtons" id="shopButtons"><button id="undoLook" onclick="undoPreview()">Undo</button>'+
  '<button class="primary" id="wearLook" onclick="confirmWardrobe(event)">Wear outfit</button></div>';
 const tools='<div class="features" id="styleTabs" role="group" aria-label="Sections"></div><div class="racks" id="rackTabs" role="group" aria-label="Categories">'+tabs+'</div>';
 folio('Wardrobe',content,actions,closeWardrobe,'Back','wardrobe',tools);
 fitting.ids=wornIds();
 box.querySelector('.folioTop').insertAdjacentHTML('beforeend','<span class="purse"><canvas width="16" height="16" aria-hidden="true" id="coin"></canvas><b id="wallet"></b></span>');
 drawCoin($('coin'));
 drawRackIcons(stylePieces(starterStyle));
 renderRack()
}
function closeWardrobe(){
 if(!fitting)return;
 if(fitting.review){cancelLook();return}
 if(fitting.replace!==null){replacePrompt(null);return}
 const {back}=fitting;fitting=null;back()
}
function selectedSlot(){
 const i=fitting.tab;
 return racks[i][1+fitting.features[i]]||'saved'
}
function rackPosition(){
 const key=selectedSlot();
 if(fitting.review)return 'checkout';
 if(fitting.replace!==null)return 'replace';
 if(key==='cut')return key+fitting.family;
 if(key==='pin')return fitting.earnedOnly?'earnedPins':'pin';
 return key+(fitting.owned&&uniformStock[key]?.some(piece=>piece.price)?'-owned':'')
}
function rememberRack(){
 fitting.scroll[rackPosition()]=$('shelfItems').scrollTop||0
}
function browseHair(index){
 if(!fitting||fitting.review||selectedSlot()!=='cut'||!Number.isInteger(index)||index<0||index>hairFamilies.length||index===fitting.family)return;
 rememberRack();fitting.family=index;
 renderRack();
 $('hairPicker').focus({preventScroll:true})
}
function openRack(tab,feature=fitting.features[tab]){
 if(!racks[tab]||fitting.replace!==null)return;
 if(!fitting.review&&fitting.tab===tab&&fitting.features[tab]===feature)return;
 rememberRack();
 fitting.tab=tab;fitting.features[tab]=feature;fitting.review=false;
 renderRack()
}
function featureTab(index){
 if(racks[fitting.tab][1+index])openRack(fitting.tab,index)
}
function filterCloset(on){
 if(!fitting||fitting.review)return;
 const filter=selectedSlot()==='pin'?'earnedOnly':'owned';
 if(fitting[filter]===on)return;
 rememberRack();fitting[filter]=on;
 renderRack();
 $(on?'showOwned':'showAll').focus({preventScroll:true})
}
function replacePrompt(i){
 rememberRack();
 fitting.promptTime=performance.now();
 fitting.replace=i;renderRack()
}
// A rapid second tap can land on a confirmation that just moved under the finger.
// Keyboard and screen reader activation can confirm immediately.
function repeatedWardrobeTap(event){
 return event?.detail>0&&performance.now()-fitting.promptTime<350
}
function keepOutfit(i,event){
 if(!fitting||selectedSlot()!=='saved'||fitting.review||![0,1,2].includes(i))return;
 const outfits=savedOutfits(),ids=fitting.ids;
 if(estimateLook(ids).total)return refreshMirror('Buy the new pieces before saving.');
 if(outfits.some(other=>sameStyle(other,ids)))return refreshMirror('That look is already saved.');
 if(outfits[i]&&fitting.replace!==i)return replacePrompt(i);
 if(outfits[i]&&repeatedWardrobeTap(event))return;
 rememberRack();
 const next=savedOutfits(s,true);next[i]={...ids};
 const error=writeAttire({wear:wornIds(),paid:{...s.attire?.paid},outfits:next});
 if(error)return refreshMirror(error);
 fitting.replace=null;
 renderRack('Outfit '+(i+1)+' saved.')
}
function tryOutfit(i){
 if(!fitting||selectedSlot()!=='saved'||fitting.review)return;
 const ids=savedOutfits()[i];if(!ids)return;
 rememberRack();if(!sameStyle(ids,fitting.ids))beforeTry();
 fitting.ids=ids;fitting.replace=null;
 if(sameStyle(ids,wornIds()))fitting.undo.length=0;
 renderRack(sameStyle(ids,wornIds())?'You’re wearing this outfit.':'Previewing outfit '+(i+1)+'.')
}
function outfitList(pane,outfits){
 const selected=outfits.findIndex(other=>sameStyle(other,fitting.ids)),hasPrice=!!estimateLook(fitting.ids).total;
 const worn=wornIds(),editing=fitting.replace;
 if(editing!==null){
  pane.innerHTML='<div class="replacePrompt"><canvas width="52" height="94" id="savedBefore" aria-hidden="true"></canvas>'+
   '<div><strong>Replace outfit '+(editing+1)+'?</strong><p>This preview will replace the saved look. Your current outfit stays on.</p></div></div>';
  onTailorCanvas($('savedBefore'),()=>drawSommelier(26,stylePieces(outfits[editing])));
  return
 }
 pane.innerHTML=outfits.map((ids,i)=>{
  const label='Outfit '+(i+1),match=selected===i,wearing=sameStyle(ids,worn);
  const state=ids&&(wearing?'Wearing':match?'Previewing':stylePiece('jacket',ids.jacket).name);
  const preview=ids?'<button class="outfitPreview" aria-label="Preview '+label+', '+state+'" aria-pressed="'+match+'" onclick="tryOutfit('+i+')">'+
   '<canvas width="52" height="94" id="savedLook'+i+'" aria-hidden="true"></canvas><span><b>'+label+'</b><small>'+state+'</small></span></button>':
   '<div class="emptyOutfit"><span aria-hidden="true">'+(i+1)+'</span><b>'+label+'</b></div>';
  const save=selected!==-1||hasPrice?'':'<button class="saveHere" aria-label="'+(ids?'Replace ':'Save as ')+label+'" onclick="keepOutfit('+i+',event)">'+(ids?'Replace':'Save here')+'</button>';
  return '<div class="outfitRow">'+preview+save+'</div>'
 }).join('');
 outfits.forEach((ids,i)=>{
  if(ids)onTailorCanvas($('savedLook'+i),()=>drawSommelier(26,stylePieces(ids)))
 })
}
function reviewList(title,pane){
 const {changes,buying,total}=estimateLook(fitting.ids),balance=wardrobeBalance();
 const after=balance-total;
 title.innerHTML='<div class="shopHeading"><strong>Review outfit</strong><span>'+buying.length+(buying.length===1?' purchase':' purchases')+'</span></div>'+
  '<div class="billTotal"><span>Total <b>'+cash(total)+'</b></span><span class="'+(after<0?'short':'')+'">'+
  (after<0?'Need <b>'+cash(-after)+'</b> more':'Balance after <b>'+cash(after)+'</b>')+'</span></div>';
 // Keep the cost and remaining pay visible even with a long list of changes.
 pane.innerHTML='<div class="checkList">'+changes.map(item=>
  '<div class="orderLine"><canvas id="choice-'+item.slot+'" width="48" height="40" aria-hidden="true"></canvas>'+
  '<div><strong>'+item.name+'</strong><span>'+(item.award?'Earned':!item.price?'Free':inCloset(item)?'Owned':cash(item.price))+'</span></div>'+
  '<button aria-label="Remove '+item.name+'" onclick="removeChange(\''+item.slot+'\',event)">Remove</button></div>').join('')+'</div>';
 const look=stylePieces(fitting.ids);
 for(const item of changes)drawPiece($('choice-'+item.slot),item,look)
}
function stockFilter(on,label){
 return '<div class="closetFilter" role="group" aria-label="Show pieces">'+
  '<button id="showAll" aria-pressed="'+!on+'" onclick="filterCloset(false)">All</button>'+
  '<button id="showOwned" aria-pressed="'+on+'" onclick="filterCloset(true)">'+label+'</button></div>'
}
// The goal and progress stay beside each locked pin. Only earned pins and
// the empty lapel have a try-on button. No detour through the trophy room.
function pinRack(title,pane){
 const {ids,trophies,rewards,earnedOnly}=fitting;
 const items=uniformStock.pin.filter(i=>!earnedOnly||inCloset(i));
 const worn=wornIds().pin,look=stylePieces(ids);
 const count=rewards.size+' of '+trophyPins.size+' earned';
 const {refunded}=wardrobePayments();
 const lock='<svg class="pinLock" viewBox="0 0 16 18" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.7">'+
  '<path d="M4 8V6a4 4 0 0 1 8 0v2"/><rect x="2" y="8" width="12" height="9" rx="2"/><path d="M8 11v3"/></svg>';
 title.innerHTML='<div class="shopHeading"><strong>Lapel pins</strong>'+stockFilter(earnedOnly,'Earned')+'</div>';
 pane.innerHTML='<div class="pinList">'+items.map(item=>{
  const d=awardById(item.award);
  const art='<canvas id="tile-'+item.id+'" width="48" height="40" aria-hidden="true"></canvas>';
  const label='<span class="pinLabel"><b>'+item.name+'</b><small>'+(d?d.title:count)+'</small></span>';
  if(inCloset(item)){
   const state=d?(worn===item.id?'Wearing':'Earned'):'';
   return '<button class="pinRow" id="try-'+item.id+'" aria-pressed="'+(ids.pin===item.id)+'" onclick="tryPiece(\''+item.id+'\')">'+
    art+label+'<span class="pinState">'+state+'</span></button>'
  }
  const score=d.goal>1?'<span class="lockedText">Locked</span>'+d.value(trophies)+' / '+d.goal:'Locked';
  return '<div class="pinRow lockedPin">'+art+label+'<span class="pinState">'+lock+score+'</span>'+
   '<span class="pinGoal">'+goalText(d,trophies,false)+'</span></div>'
 }).join('')+'</div>'+
 (earnedOnly&&!rewards.size?'<p class="pinHelp">Finish your first Career shift to earn the Brass stud. Tap All to see every goal.</p>':'')+
 (refunded?'<p class="pinHelp">We returned '+cash(refunded)+' to your balance for past pin purchases. Earn the matching trophies to wear them.</p>':'');
 for(const item of items)wardrobeTile($('tile-'+item.id),item,look)
}
function wardrobeGrid(title,pane,slot){
 const {family,owned,ids}=fitting;
 const stock=slot==='cut'&&family?hairFamilies[family-1][1].map(([id])=>stylePiece('cut',id)):uniformStock[slot];
 const priced=stock.some(item=>item.price);
 if(slot==='cut'){
  const options=['All hairstyles',...hairFamilies.map(([name])=>name)];
  title.innerHTML='<div class="shopHeading"><select aria-label="Filter hairstyles" id="hairPicker" onchange="browseHair(this.selectedIndex)">'+
   options.map((name,i)=>'<option'+(i===family?' selected':'')+'>'+name+'</option>').join('')+
   '</select><span>'+stock.length+' free</span></div>'
 }else{
  const filter=priced?stockFilter(owned,'Owned'):'<span>All free</span>';
  title.innerHTML='<div class="shopHeading"><strong>'+rackLabels[slot][1]+'</strong>'+filter+'</div>'
 }
 const look=stylePieces(ids),current=wornIds();
 const items=stock.filter(item=>!owned||inCloset(item));
 const face=fitting.tab===1;
 pane.innerHTML='<div class="shopGrid'+(face?' lookGrid':'')+(priced?'':' freeGrid')+'">'+items.map(item=>{
  const wearing=current[slot]===item.id,available=inCloset(item);
  const caption=wearing?'Wearing':!item.price?'Free':available?'Owned':cash(item.price);
  return '<button class="piece" aria-pressed="'+(ids[slot]===item.id)+'" id="try-'+item.id+'" data-owned="'+available+'" data-wearing="'+wearing+'" onclick="tryPiece(\''+item.id+'\')">'+
   '<canvas id="tile-'+item.id+'" width="48" height="'+(face?52:40)+'" aria-hidden="true"></canvas><b>'+item.name+'</b><span class="price">'+caption+'</span></button>'
 }).join('')+'</div>';
 for(const item of items)wardrobeTile($('tile-'+item.id),item,look)
}
function renderRack(message=''){
 const {tab,features,review,ids,replace}=fitting;
 const slot=selectedSlot(),title=$('shopControls'),pane=$('shelfItems'),tabs=$('styleTabs');
 const confirm=review||replace!==null;
 $('rackTabs').hidden=confirm;
 for(let j=0;j<racks.length;j++)$('rack'+j).setAttribute('aria-pressed',j===tab);
 tabs.hidden=confirm||slot==='saved';
 if(tabs.dataset.group!==String(tab)){
  tabs.dataset.group=tab+'';
  tabs.innerHTML=racks[tab].slice(1).map((key,i)=>
   '<button id="section'+i+'" onclick="featureTab('+i+')">'+rackLabels[key][0]+'</button>').join('')
 }
 for(let i=0;i<racks[tab].length-1;i++)$('section'+i).setAttribute('aria-pressed',features[tab]===i);
 if(review)reviewList(title,pane);
 else if(slot==='pin')pinRack(title,pane);
 else if(slot==='saved'){
  const outfits=savedOutfits();
  const paid=estimateLook(ids).total>0;
  const caption=paid?'Buy before saving':outfits.filter(Boolean).length+' of 3';
  title.innerHTML='<div class="shopHeading"><strong>Saved outfits</strong><span>'+caption+'</span></div>';
  outfitList(pane,outfits);
  if(!message&&replace===null&&!paid){
   if(!outfits.some(Boolean))message='Save your look in an empty slot.';
   else if(outfits.some(o=>sameStyle(o,ids)))message='This look is already saved.'
  }
 }else wardrobeGrid(title,pane,slot);
 refreshMirror(message);
 pane.scrollTop=fitting.scroll[rackPosition()]||0
}
// Tapping the mirror keeps the same selection and shows the relevant detail.
function detailZone(){
 const key=selectedSlot();
 if(fitting.review||key==='saved')return 'outfit';
 if(fitting.tab===1||key==='earring')return 'face';
 return fitting.tab===3||key==='apron'?'waist':'lapel'
}
function showPreview(){
 const {ids,zoom}=fitting,zone=detailZone();
 const detail=zoom[zone]??(zone==='face');
 const mode=detail?(zone==='outfit'?'lapel':zone):false;
 const signature=mode+'|'+slots.map(key=>ids[key]).join('|');
 if(signature===fitting.rendered)return;
 const look=stylePieces(ids);
 const mirror=$('mirror'),btn=$('zoomOutfit');
 drawMirror(mirror,look,mode);
 mirror.setAttribute('aria-label','Outfit preview. '+Object.values(look).map(i=>i.name).join(', '));
 btn.setAttribute('aria-label',detail?'Show full outfit':'Zoom in on outfit');
 btn.dataset.zoom=detail?'in':'out';
 fitting.rendered=signature
}
function zoomOutfit(){
 if(!fitting||box.dataset.page!=='wardrobe')return;
 const zone=detailZone();
 fitting.zoom[zone]=!(fitting.zoom[zone]??(zone==='face'));showPreview()
}
function refreshMirror(message=''){
 const {review,ids,replace}=fitting,slot=selectedSlot();
 const {changes,total}=estimateLook(ids),balance=wardrobeBalance();
 const dirty=changes.length>0,short=total>balance,confirm=replace!==null;
 const status=$('shopStatus'),action=$('wearLook'),undo=$('undoLook');
 $('wallet').textContent=cash(balance);$('wallet').setAttribute('aria-label','Available balance '+cash(balance));
 showPreview();
 const close=box.querySelector('.folioReturn');
 close.toggleAttribute?.('data-back',!dirty&&!confirm||review);
 close.textContent=review?'Edit':confirm||dirty?'Cancel':'Back';
 $('shopButtons').hidden=!dirty&&!confirm;
 undo.hidden=review||confirm;
 action.disabled=review&&short;
 action.textContent=confirm?'Replace outfit':review?short?'Not enough funds':'Buy & wear · '+cash(total):total?'Review · '+cash(total):'Wear outfit';
 const selected=stylePiece(slot,ids[slot]);
 const pending=!review&&slot==='saved'&&total&&!confirm;
 const note=message||(pending?'Buy the new pieces before saving.':'');
 status.textContent=note||(confirm?'Confirm replacement.':
  review?(short?'Need '+cash(total-balance)+' more.':'Balance after purchase '+cash(balance-total)):
  slot==='saved'?'Tap a saved look to preview it.':
  slot==='pin'&&!dirty&&ids.pin==='none'?'No pin equipped':
  (dirty?'Preview · ':'Wearing · ')+selected.name);
 const notice=$('fittingNote');
 notice.hidden=!message||(!dirty&&!confirm&&note.length<=42);
 notice.textContent=notice.hidden?'':note;
 status.dataset.display=!dirty&&!confirm&&notice.hidden?'inline':'quiet'
}
function beforeTry(){
 fitting.undo.push({...fitting.ids});
 if(fitting.undo.length>32)fitting.undo.shift()
}
function undoPreview(){
 if(!fitting||fitting.review||fitting.replace!==null)return;
 rememberRack();
 fitting.ids=fitting.undo.pop()||wornIds();
 if(sameStyle(fitting.ids,wornIds()))fitting.undo.length=0;
 renderRack()
}
function tryPiece(id){
 if(!fitting||fitting.review||fitting.replace!==null)return;
 const slot=selectedSlot(),item=pieces.get(slot+'.'+id);
 if(!item)return;
 if(item.award&&!inCloset(item))return refreshMirror(awardById(item.award).description);
 if(fitting.owned&&!inCloset(item))return;
 if(id===fitting.ids[slot])return refreshMirror();
 beforeTry();
 $('try-'+fitting.ids[slot])?.setAttribute('aria-pressed',false);
 fitting.ids[slot]=id;
 $('try-'+id).setAttribute('aria-pressed',true);
 if(sameStyle(fitting.ids,wornIds()))fitting.undo.length=0;
 refreshMirror()
}
function removeChange(key,event){
 if(!fitting?.review||!slots.includes(key))return;
 if(event?.detail>0&&performance.now()-fitting.lastRemoval<300)return;
 fitting.lastRemoval=performance.now();
 rememberRack();
 beforeTry();
 fitting.ids[key]=wornIds()[key];
 if(!estimateLook(fitting.ids).total)fitting.review=false;
 fitting.promptTime=performance.now();
 renderRack()
}
function cancelLook(){
 if(fitting.review)fitting.review=false;
 else{rememberRack();fitting.ids=wornIds();fitting.undo.length=0}
 renderRack()
}
function confirmWardrobe(event){
 if(!fitting)return;
 if(fitting.replace!==null)return keepOutfit(fitting.replace,event);
 wearLook(event)
}
function wearLook(event){
 if(!fitting||box.dataset.page!=='wardrobe'||fitting.replace!==null)return;
 const {changes,total}=estimateLook(fitting.ids);
 if(!changes.length)return closeWardrobe();
 if(total&&!fitting.review){
  rememberRack();fitting.promptTime=performance.now();fitting.review=true;
  fitting.scroll.checkout=0;renderRack();
  $('shelfItems').focus({preventScroll:true});return
 }
 if(total&&repeatedWardrobeTap(event))return;
 const msg=applyLook(fitting.ids,total);
 if(msg){refreshMirror(msg);return}
 if(!fitting.review)rememberRack();
 fitting.review=false;fitting.undo.length=0;
 renderRack(total?'Bought & equipped · '+cash(total):'Outfit updated.')
}
;
/* hair.js */
// Hand-drawn pixel silhouettes for the mirror and the much smaller floor
// sprites. Cache geometry by style, separately from skin and hair color.
const salon=(()=>{
 const heads=new Map(),walks=new Map(),dyes=new Map();
 const edge=1,deep=2,base=3,lit=4,glint=5,band=6,shine=7,part=8,ribbon=9,rose=10;
 function tones(u){
  const {id,color,shade}=u.hair;
  if(!dyes.has(id)){
   function tint(a,b,weight){
    let result='#';
    for(const start of [1,3,5]){
     const n=parseInt(a.slice(start,start+2),16),m=parseInt(b.slice(start,start+2),16);
     result+=Math.round(n+(m-n)*weight).toString(16).padStart(2,'0')
    }
    return result
   }
   dyes.set(id,[null,'#171329',tint(color,'#120d24',.43),color,shade,tint(shade,'#ffe5d5',.33),
    '#eda54c','#fff4b7',null,'#94193b','#ff6382'])
  }
  const a=dyes.get(id);
  a[part]=u.skin.shade;
  return a
 }
 // Flatten overlapping shapes to horizontal runs just once, even when a
 // player tries multiple colors or the game caches a new walking pose.
 function design(left,top,width,height,draw){
  const pixels=new Uint8Array(width*height);
  function rect(x,y,w,h,c){
   const a=Math.max(0,x-left),b=Math.min(width,x-left+w);
   if(b<=a)return;
   for(let j=Math.max(0,y-top);j<Math.min(height,y-top+h);j++)pixels.fill(c,j*width+a,j*width+b)
  }
  function disk(x,y,rx,ry,c){
   for(let j=-ry;j<=ry;j++){
    const n=Math.round(rx*Math.sqrt(1-(j/(ry+.4))**2));
    rect(x-n,y+j,n*2+1,1,c)
   }
  }
  function line(points,c,r=0){
   for(let i=2;i<points.length;i+=2){
    const x=points[i-2],y=points[i-1],dx=points[i]-x,dy=points[i+1]-y,n=Math.max(1,Math.abs(dx),Math.abs(dy));
    for(let j=0;j<=n;j++){
     const px=x+Math.round(dx*j/n),py=y+Math.round(dy*j/n);
     if(r)disk(px,py,r,r,c);
     else rect(px,py,1,1,c)
    }
   }
  }
  if(!draw(rect,disk,line))return null;
  const spans=[];
  for(let j=0;j<height;j++)for(let i=0;i<width;){
   const value=pixels[j*width+i],start=i++;
   while(i<width&&pixels[j*width+i]===value)i++;
   if(value)spans.push([left+start,top+j,i-start,value])
  }
  return spans
 }
 function paint(cache,key,b,u,build){
  if(!cache.has(key))cache.set(key,build());
  const rows=cache.get(key);
  if(!rows)return false;
  const colors=tones(u);
  for(const [x,y,w,c] of rows)b(x,y,w,1,colors[c]);
  return true
 }
 function portrait(b,u){
  const id=u.cut.id;
  return paint(heads,id,b,u,()=>design(-21,-8,42,51,(box,oval,line)=>head(id,box,oval,line)))
 }
 function floor(b,u,dir){
  const id=u.cut.id;
  return paint(walks,id+':'+dir,b,u,()=>design(-10,-26,20,21,(box,oval,line)=>small(id,dir,box,oval,line)))
 }
 function head(id,box,oval,line){
  const both=[-1,1];
  // Keep the center of the face clear for the brow, glasses and eyes.
  function cap(){
   oval(-1,7,14,9,edge);oval(1,7,13,8,edge);
   box(-15,6,30,11,edge);box(-14,6,28,10,base);
   oval(-1,6,13,7,base);oval(1,6,12,6,base);
   box(-11,12,22,6,0);box(-9,10,18,4,0);
   for(const d of both){
    line([9*d,10,12*d,13,13*d,17],deep,1);
    line([12*d,7,13*d,12,13*d,15],base,1)
   }
  }
  function swept(side=1){
   cap();
   for(const d of both)for(const x of [3,7,10]){
    line([side+d*x,10,side+d*(x-1),6,side+d*(x-3),3],deep);
    line([side+d*x,8,side+d*(x-1),5,side+d*(x-2),4],lit)
   }
   box(-5,1,7,1,lit);box(-3,2,3,1,glint)
  }
  function split(offset=0){
   cap();
   for(const d of both){
    const a=offset;
    line([a,5,a+d*4,3,d*9,4,d*13,8,d*14,13],base,3);
    line([a,7,a+d*4,9,d*10,11,d*12,15],deep,1);
    line([a,5,a+d*4,7,d*10,9,d*12,12],base,1);
    line([a+2*d,5,a+5*d,4,d*9,5,d*12,8],lit);
    box(d<0?-9:6,5,3,1,lit);
    box(d<0?-8:7,4,2,1,glint)
   }
   line([offset-1,0,offset,3,offset,6,offset-1,8],deep);
   box(offset,6,1,3,part)
  }
  function lock(path,r){
   line(path,edge,r+1);line(path,base,r)
  }
  function loop(x,y,r,flip=1){
   oval(x,y,r,r,deep);oval(x,y-1,r-1,r-1,base);
   line([x-flip*(r-1),y,x-flip*(r-2),y-2,x,y-r+1,x+flip*(r-2),y-r+2],lit);
   box(x,y-r+1,1,1,glint);box(x,y,2,1,deep)
  }
  function puff(x,y,r){
   oval(x,y,r,r-1,edge);oval(x,y,r-1,r-2,deep);
   for(let i=0;i<9;i++){
    const a=i*2*Math.PI/9;
    const px=x+Math.round(Math.cos(a)*(r-3)),py=y+Math.round(Math.sin(a)*(r-3));
    oval(px,py,3,3,edge);oval(px,py,2,2,base)
   }
   oval(x,y,r-2,r-2,base);
   for(let j=-r+2;j<r;j+=3)for(let i=-r+2+(j&1)*2;i<r;i+=4){
    if(i*i+j*j>(r-1)**2)continue;
    const c=j>=1||i>r-3?deep:lit;
    box(x+i,y+j,2,1,c);box(x+i-1,y+j+1,1,1,c)
   }
  }
  function braid(x,y,n,side){
   for(let j=n-1;j>=0;j--){
    const a=x+(j%2)*side,k=y+3*j;
    oval(a,k,3,3,edge);oval(a,k,2,2,deep);
    line([a-2,k-1,a,k+1,a+2,k-1],base,1);
    box(a-2+(j%2)*2,k-1,2,1,lit)
   }
   box(x-2,y+n*3-1,5,2,band);box(x-1,y+n*3-1,2,1,shine);
   box(x-1,y+n*3+1,3,3,base)
  }
  switch(id){
   case 'pixie':
    cap();oval(-3,6,12,8,base);
    line([8,2,4,5,-6,9,-12,16],deep,2);
    line([8,2,0,5,-5,8,-11,13],base,2);
    line([-12,6,-8,3,-3,2,2,2],lit,1);
    line([4,4,-1,5,-9,10,-12,14],lit);box(-6,2,4,1,glint);
    line([6,6,11,9,13,13],lit);line([-14,13,-13,19,-11,15],deep);break;
   case 'quiff':
    cap();box(-11,10,22,6,0);
    oval(-3,3,13,7,edge);oval(-3,2,12,5,base);
    line([-14,4,-10,8,-3,9,7,6,12,8],deep,1);
    line([-13,2,-9,0,-2,-1,6,1,10,4],lit,1);box(-10,0,5,1,glint);
    line([-11,4,-6,5,0,4,5,5],lit);box(9,7,5,2,base);break;
   case 'taper':
    cap();box(-11,10,22,6,0);
    for(const [x,y] of [[-11,6],[-8,2],[-3,0],[2,0],[7,1],[11,5],[-6,6],[0,5],[6,6]])loop(x,y,4);
    for(const d of both)for(let i=0;i<4;i++)box(d<0?-14:11+i%2,10+i*2,3-i%2,1,deep);
    break;
   case 'flattop':
    cap();box(-11,10,22,6,0);box(-14,-4,28,14,edge);box(-13,-5,26,14,edge);
    box(-13,-3,26,11,base);box(-11,-4,22,2,base);box(-12,7,24,2,deep);
    for(let i=-12;i<12;i+=3){
     box(i,-3+Math.abs(i%2),2,2,lit);box(i+1,3+Math.abs(i%2),1,2,deep)
    }
    box(10,1,3,6,deep);box(11,9,3,1,part);break;
   case 'silk':case 'fringe':case 'lob':case 'curtain':case 'shag':case 'halfup':
    for(const d of both){
     const end=id==='lob'?33:id==='shag'?35:40;
     const x=d<0?-18:11;
     box(x,9,7,end-9,edge);box(x+1,9,5,end-11,base);
     box(x+2,16,2,end-21,lit);box(x+4,24,1,end-25,deep);
     box(x+2,12,2,3,glint);
     if(id==='lob'){
      line([d*12,25,d*11,34,d*10,36],base,1);
      line([d*17,29,d*13,33,d*10,37],deep);
      line([d*15,28,d*12,33],lit)
     }else if(id==='shag'||id==='curtain'||id==='halfup'){
      for(let j=0;j<(id==='shag'?3:2);j++){
       const y=14+j*8;
       line([d*13,y,d*15,y+5,d*19,y+8],deep,1);
       line([d*13,y,d*16,y+4,d*19,y+6],base,1);
       line([d*13,y+1,d*16,y+5,d*19,y+6],lit)
      }
      line([d*14,end-6,d*13,end-2,d*10,end+1],base,1)
     }else{
      box(d<0?-14:11,29,3,12,base);box(d<0?-18:16,36,2,3,deep);
      box(d<0?-13:11,41,2,1,deep)
     }
    }
    if(id==='fringe'||id==='shag'){
     cap();oval(0,5,14,7,base);
     for(let i=-12;i<=9;i+=4){
      const tip=id==='fringe'?13+(i%3===0?1:0):11+Math.abs(i%5);
      line([i,5,i+1,tip],deep,1);box(i,4,3,tip-4,base);
      box(i,5+Math.abs(i%3),3,2,lit)
     }
     if(id==='shag'){
      line([2,4,-2,8,-4,14],base,1);line([-7,9,-10,15,-14,18],base,1);
      line([12,3,16,6,19,11],base,1);line([-10,2,-6,0,-2,0],lit)
     }
    }else if(id==='halfup'){
     swept();
     for(const d of both){
      oval(d*6,-3,5,4,edge);oval(d*6,-3,4,3,ribbon);
      line([d*2,-3,d*9,-5,d*9,-1],rose);
      box(d*5,-4,2,1,shine);
      line([d*10,9,d*10,12,d*13,18],base,1)
     }
     box(-2,-5,5,5,ribbon);box(-1,-5,3,3,rose);box(-1,-5,2,1,shine)
    }else{
     split(id==='lob'?4:0);
     if(id==='curtain'||id==='lob'){
      for(const d of both){
       const offset=id==='lob'?4:0;
       line([offset,6,d*5,10,d*8,12,d*13,15,d*17,15],deep,1);
       line([offset,5,d*5,9,d*9,12,d*14,13,d*17,15],base,2);
       line([offset+d,6,d*7,10,d*11,11,d*14,13],lit)
      }
     }
    }
    break;
   case 'beach':
    for(const d of both){
     const path=[d*12,6,d*16,13,d*14,20,d*17,26,d*13,33,d*17,38];
     lock(path,3);line([d*12,9,d*16,13,d*14,19],lit);
     line([d*14,20,d*16,25,d*13,32,d*15,36,d*18,38],lit,1);
     line([d*14,21,d*14,23,d*15,23],glint);
     line([d*18,26,d*15,33,d*19,37],deep);
     line([d*13,29,d*11,34,d*14,39,d*12,42],base,1)
    }
    split(-2);
    line([-1,3,5,5,10,10,14,11],lit);line([-10,8,-12,12,-16,14],lit);break;
   case 'afro':case 'shortcoils':{
    // Build one rounded silhouette and a broken highlight, keeping the
    // hairline light enough to read against the darker complexions.
    const big=id==='afro';
    const lobes=big?[[0,0,8],[7,1,7],[12,4,6],[15,9,5],[15,15,5],[15,20,5],[14,24,4]]:
     [[0,3,6],[5,4,6],[10,6,5],[12,10,4],[13,14,3]];
    for(const [c,rim] of [[edge,0],[base,1]]){
     for(const [x,y,r] of lobes)for(const d of both)oval(x*d,y,r-rim,r-rim,c)
    }
    if(big){
     oval(0,5,13,7,base);
     for(const d of both){
      oval(d*11,11,4,5,base);oval(d*14,16,3,7,base);
      oval(d*15,20,3,6,deep);oval(d*14,17,3,4,base);
      box(d<0?-19:17,9,3,3,base)
     }
    }else box(-11,6,22,4,base);
    for(let y=big?-6:-1;y<=(big?21:13);y+=3){
     for(let x=-18+(y+7)%5;x<=18;x+=4){
      const ax=Math.abs(x),m=big?y+7:y+3;
      if(ax>(big?17:13)||ax>5+m*1.5||y>7&&ax<11||y>15&&ax<14)continue;
      const c=y>6||x>12?deep:lit;
      box(x,y,2,1,c);box(x-1,y+1,1,1,c);
      if(y<0&&(x+18)%3===0)box(x,y,1,1,glint)
     }
    }
    for(let i=-8;i<=8;i+=4)oval(i,(big?10:8)+Math.abs(i%3),2,2,base);
    break;
   }
   case 'curlbob':case 'ringlets':case 'twistout':
    for(const d of both){
     if(id==='twistout'){
      for(const a of [16,12]){
       const path=[];
       for(let i=0;i<8;i++)path.push(d*(a+(i%2?2:0)),6+i*4);
       lock(path,2);line(path,lit);
       for(let j=0;j<4;j++)box(a*d,7+j*8,2,1,glint)
      }
     }else{
      const n=id==='curlbob'?5:7;
      for(let i=n-1;i>=0;i--)loop(d*(i%2?13:16),9+5*i,i===n-1?3:4,d);
      if(id==='curlbob')loop(11*d,31,4,d);
      else for(const y of [24,33,38])loop(12*d,y,3,d)
     }
    }
    if(id==='ringlets'){
     split(1);loop(-13,9,4);loop(13,8,4,-1);loop(-16,14,4)
    }else{
     cap();
     for(const [x,y] of [[-13,6],[-10,2],[-5,0],[1,0],[6,1],[11,3],[14,7],[-9,8],[-3,6],[4,6],[10,9]])loop(x,y,4,x>0?-1:1);
     if(id==='curlbob'){loop(0,10,4);loop(-6,11,4);loop(6,10,3);loop(13,16,4)}
    }
    break;
   case 'box':case 'locs':case 'cornrows':case 'twists':case 'locbun':
    if(id==='locbun'){
     oval(0,-2,12,6,edge);oval(0,-2,11,5,base);
     for(let i=-9;i<10;i+=4){
      line([i-1,-2,i+1,-5,i+3,-5],deep,1);line([i,-1,i+2,-4,i+4,-4],lit)
     }
     box(-8,0,17,2,band);box(-4,0,3,1,shine)
    }
    cap();
    if(id==='locs'){
     for(let d=-12;d<=12;d+=4){
      const end=d<1?12-d%5:9;
      lock([d-2,3,d,6,d-4,end],2);line([d-2,4,d-1,6,d-3,9],lit)
     }
    }else{
     const corn=id==='cornrows';
     for(let i=-3;i<=3;i++){
      const a=i*4;
      if(i<3)line([Math.round((a+2)*.64),1,a+2,5+Math.abs(i),a+2,9+Math.abs(i)],part);
      for(let j=0;j<5;j++){
       const x=Math.round(a*(.52+j*.12)),y=2*j+Math.abs(i);
       box(x-1,y,3,2,deep);box(x-1+j%2,y,2,1,lit);
       box(x,y+1,1,1,base)
      }
     }
     if(corn){
      for(const d of both){
       line([d*10,9,d*13,12,d*13,17],deep,1);
       box(d*13-1,12,3,1,band);box(d*13,12,1,1,shine)
      }
      break
     }
    }
    for(const d of both){
     if(id==='locbun'){
      const x=11*d;
      lock([x,8,x-d,15,x+d,21,x,30],1);box(x-1,25,3,2,band);
      box(x-1,10,2,3,lit);box(x-1,28,3,1,shine);continue
     }
     if(id==='box'||id==='twists'){
      line([11*d,5,15*d,7,17*d,12],base,2);
      line([12*d,6,15*d,8,16*d,11],lit);
      for(const i of [1,0]){
       const x=(i===1?17:12)*d,steps=id==='box'?14:11;
       const y=11+(d===1?1:0)-3*i;
       for(let j=0;j<steps;j++){
        const a=x+(j%2?d:0);
        box(a-2,y+2*j,5,3,edge);box(a-1,y+2*j,3,2,base);
        if(id==='twists')line([a-1,y+2*j,a+1,y+2*j+2],lit);
        else box(a-1+j%2,y+2*j,2,1,lit)
       }
       if(id==='box'){
        const k=y+15+5*i+3*d;
        box(x-2,k,5,2,band);box(x-1,k,2,1,shine)
       }
      }
     }else{
      for(const [a,y] of [[17,30],[14,35],[13,26]]){
       const x=a*d;
       lock([x-d*2,9,x,17,x-d,23,x,y],2);
       line([x-d,12,x,16,x-d,19],lit);box(x-1,y-3,2,2,lit)
      }
      if(d===-1)box(-18,24,5,2,band)
     }
    }
    break;
   case 'halo':
    swept();
    for(const d of both){
     for(const [x,y] of [[14,11],[13,6],[10,2],[6,0],[2,-1]]){
      oval(x*d,y,4,4,edge);oval(x*d,y,3,3,base);
      line([(x-2)*d,y+1,x*d,y-2,(x+2)*d,y-2],lit,1);
      box(x*d-1,y-2,2,1,glint)
     }
     box(13*d-1,15,3,5,base)
    }
    oval(13,9,3,3,band);oval(13,9,2,2,shine);box(12,8,2,2,rose);break;
   case 'sidebraid':
    split(4);line([3,6,-6,10,-12,15],base,2);line([2,5,-6,8,-10,12],lit);
    braid(16,14,8,-1);box(13,14,6,2,ribbon);box(13,14,3,1,rose);break;
   case 'chignon':
    oval(-14,25,7,8,edge);oval(-14,25,6,7,base);
    line([-18,20,-15,28,-11,30],lit,1);
    line([-18,26,-16,31,-13,32],deep);box(-18,19,7,2,band);
    cap();line([9,3,4,8,-7,11,-14,17],base,2);
    line([8,3,1,6,-6,7,-13,12],lit,1);box(-6,6,4,1,glint);
    line([9,5,11,10,13,14],lit);
    for(const [x,y] of [[-18,18],[-15,17],[-12,16]])oval(x,y,1,1,shine);
    break;
   case 'puff':case 'puffs':case 'ponycurl':case 'knots':
    if(id==='puff'){
     puff(-6,0,8);puff(5,0,8);puff(0,0,7)
    }else if(id==='puffs'){
     for(const d of both)puff(13*d,0,8)
    }else if(id==='ponycurl'){
     for(const [x,y,r] of [[-16,31,4],[-15,24,6],[-16,16,5],[-14,8,7],[-12,2,7],[-6,-2,5]])puff(x,y,r)
    }
    swept();
    if(id==='puff'){
     oval(0,-2,9,5,base);
     for(let i=-9;i<=9;i+=3){
      box(i,-3+(i%2),2,1,lit);box(i-1,-2+(i%2),1,1,lit)
     }
     line([-9,5,-4,3,4,3,9,5],band,1);box(-4,2,6,1,shine);
     loop(-12,14,3);loop(12,14,3)
    }else if(id==='puffs'){
     for(const d of both){
      box(10*d-2,1,5,2,band);box(10*d-1,1,2,1,shine)
     }
     box(0,0,1,10,part)
    }else if(id==='ponycurl'){
     line([-12,-1,-9,0,-6,3],ribbon,1);box(-11,-1,4,1,rose);
     loop(-17,17,4);loop(-16,25,4);loop(-16,32,3);
     line([11,10,10,16,13,19,11,23],base,1)
    }else{
     for(const [x,y] of [[-15,9],[15,9],[-11,1],[11,1],[0,-3]]){
      oval(x,y,5,5,edge);oval(x,y,4,4,base);
      box(x-3,y-1,7,2,deep);box(x-2,y-3,4,1,lit);box(x-3,y,3,1,lit);
      box(x-3,y+3,7,1,band);box(x-3,y+3,2,1,shine)
     }
     line([-7,1,-4,6,-6,9],part);line([7,1,4,6,6,9],part)
    }
    break;
   default:return false
  }
  return true
 }
 // Four views share the original 20 × 40 walk frame. Keep tendrils on
 // the far side of a turn and leave the crown marker above the face.
 function small(id,dir,box,oval,line){
  const back=dir===2,turn=back?0:dir,sides=[-1,1];
  function tail(d,end,style){
   const x=d<0?-7:6;
   if(style==='wavy'){
    for(let j=-20;j<end;j+=3){
     const a=x-(j%2)*d;
     oval(a,j,1,2,base);box(a,j-1,1,2,lit)
    }
   }else{
    box(x-1,-20,3,end+20,base);
    box(x,-19,1,4,lit);box(x,end-3,1,2,lit);
    box(x-d,end-2,1,2,deep)
   }
  }
  function texture(){
   for(let x=-5;x<=4;x+=3)box(x,-22+(x%2),2,1,lit)
  }
  function center(){
   box(-1,-23,1,3,deep);
   for(const d of sides){
    line([d,-21,d*4,-20,d*5,-18],lit);
    box(5*d,-22,1,3,base)
   }
  }
  function curls(x,y,r){
   oval(x,y,r,r,deep);
   oval(x,y-1,r-1,r-1,base);box(x-1,y-r+1,2,1,lit);
   box(x-r+1,y,1,1,lit)
  }
  switch(id){
   case 'pixie':
    box(-4,-24,7,3,base);box(-7,-21,4,4,base);
    line([2,-22,-3,-21,-5,-19],lit);box(-4,-22,3,1,glint);break;
   case 'quiff':
    oval(-1,-22,6,3,base);box(-7,-23,4,3,base);
    line([-6,-23,-3,-24,2,-24,4,-22],lit);box(-4,-23,4,1,lit);
    box(-6,-19,9,1,deep);break;
   case 'flattop':
    box(-6,-25,12,7,edge);box(-5,-24,10,5,base);box(4,-24,1,5,deep);
    for(let x=-5;x<4;x+=2)box(x,-24,1,1,lit);
    box(4,-18,2,1,part);break;
   case 'taper':
    for(let i=-5;i<6;i+=3)curls(i,-21-(Math.abs(i)<4?2:0),2);
    for(const d of sides)box(5*d,-18,1,2,deep);break;
   case 'silk':case 'fringe':case 'lob':case 'shag':case 'curtain':case 'halfup':
    if(back){
     box(-6,-18,12,id==='lob'?8:11,base);box(-5,-12,10,2,deep);
     for(let i=-4;i<5;i+=4)box(i,-17,1,6,lit)
    }
    for(const d of sides){
     tail(d,id==='lob'?-11:id==='shag'?-10:-7);
     if(id==='lob')box(d<0?-6:4,-13,2,4,base);
     if(['shag','halfup','curtain'].includes(id)){
      for(const y of [-16,-12])line([6*d,y-1,8*d,y+1],lit);
      box(8*d,-12,1,2,base)
     }
    }
    if(id==='fringe'||id==='shag'){
     box(-5,-21,10,4,base);
     for(let j=-5;j<5;j+=3){
      box(j,-20,2,1,lit);box(j,-19,1,id==='shag'?2:1,deep)
     }
     if(id==='shag')box(-6,-23,3,2,base)
    }else center();
    if(id==='curtain')for(const d of sides)line([d,-20,4*d,-18,6*d,-18],lit);
    if(id==='halfup'){
     const y=back?-19:-24;
     box(-4,y-1,8,3,ribbon);box(-3,y,6,1,rose);box(-1,y,2,1,shine)
    }
    break;
   case 'beach':
    center();
    if(back){
     box(-6,-16,12,8,base);
     for(let j=-4;j<5;j+=3)line([j,-19,j+1,-16,j-1,-13,j,-10],lit)
    }
    for(const d of sides)tail(d,-7,'wavy');break;
   case 'afro':case 'shortcoils':{
    const big=id==='afro';
    oval(-1,-21,big?7:6,big?4:3,base);
    box(-5,-24,10,5,base);
    for(const d of sides){
     oval(6*d,-20,big?3:1,big?4:3,base);
     if(big){oval(d*7,-17,2,4,base);box(d*7,-17,1,2,lit)}
    }
    if(back&&big)box(-6,-17,13,6,base);
    texture();
    if(big)for(const a of [-7,-3,1,5]){box(a,-24,2,1,lit);box(a+1,-20,2,1,deep)}
    break
   }
   case 'curlbob':case 'ringlets':case 'twistout':
    if(back)box(-6,-17,12,id==='curlbob'?7:10,base);
    for(const d of sides){
     const a=d<0?-7:6;
     if(id==='twistout'){
      for(let i=0;i<6;i++){box(a-1+i%2,-20+2*i,3,2,base);box(a+i%2,-20+2*i,1,1,lit)}
     }else for(let i=0;i<(id==='curlbob'?4:5);i++)curls(a+i%2,-20+i*3,2)
    }
    if(id==='ringlets')center();
    else for(let i=-5;i<6;i+=3)curls(i,-21-(Math.abs(i)<4?2:0),2);
    break;
   case 'box':case 'locs':case 'cornrows':case 'twists':case 'locbun':
    for(let x=-5;x<6;x+=3){
     line([Math.trunc(x/2),-23,x,-19],lit);
     box(x,-20,1,2,deep);
     if(back)box(x,-17,1,5,lit)
    }
    if(id==='cornrows'){
     for(const d of sides)box(d*5,-18,1,1,band);
     break
    }
    if(id==='locbun'){
     const a=turn*-2,y=back?-20:-24;
     oval(a,y,4,2,deep);
     for(const i of [-2,0,2])box(a+i,y-1,1,2,lit);
     box(a-3,y+1,7,1,band)
    }
    if(back&&id!=='locbun'){
     box(-6,-13,12,id==='box'?6:4,base);
     for(let i=-5;i<6;i+=3)box(i,-16,1,7,deep)
    }
    for(const d of sides){
     const x=d<0?-7:6;
     if(id==='locbun')box(x,-19,1,9,base);
     else if(id==='locs'){
      for(const j of [-1,1]){
       box(x+j-1,-19,2,9+j,base);box(x+j,-18,1,5,lit);box(x+j,-12,1,2,deep)
      }
     }else{
      const n=id==='box'?7:6;
      for(let j=0;j<n;j++){
       const a=x+(id==='twists'?j%2:0);
       box(a-1,-21+j*2,3,2,base);box(a-1+(j%2)*2,-21+j*2,1,1,lit);
       if(id==='box')box(a,-20+j*2,1,1,deep)
      }
     }
     if(id==='box'||id==='locbun'||d<0&&id==='locs')box(x-1,-12+(id==='box'?d:0),3,1,band)
    }
    break;
   case 'halo':case 'sidebraid':case 'chignon':
    line([3,-22,0,-20,-5,-18],lit);
    if(id==='halo'){
     for(let i=-6;i<7;i+=2){
      const y=-24+Math.floor(i*i/8);
      oval(i,y,1,1,deep);box(i-1,y,2,1,lit)
     }
     box(4,-20,2,2,band);box(4,-20,1,1,shine)
    }else if(id==='sidebraid'){
     const x=turn===1||back?-7:6;
     for(let j=0;j<6;j++){
      box(x-1,-17+2*j,3,2,base);box(x-1+j%2,-17+2*j,1,1,lit)
     }
     box(x-1,-18,3,2,ribbon);box(x-1,-7,3,1,band)
    }else{
     const x=back?0:turn===-1?6:-7;
     oval(x,-14,back?4:2,3,deep);oval(x,-14,2,2,base);
     line([x-1,-15,x,-14,x+1,-14],lit);box(x-1,-17,3,1,shine)
    }
    break;
   case 'puff':case 'puffs':case 'ponycurl':case 'knots':
    texture();
    if(id==='puff'){
     const x=-turn*2;
     for(const d of sides)curls(x+d*2,-23,3);
     box(x-3,-22,7,1,band)
    }else if(id==='puffs'){
     for(const d of sides){
      curls(d*6,-23,3);box(d*6-1,-22,2,1,lit);
      box(d*5-1,-20,2,1,band)
     }
    }else if(id==='ponycurl'){
     const x=back?0:turn===-1?6:-7;
     for(let j=0;j<5;j++)curls(x,-11-j*3,2);
     box(x-1,-22,4,2,ribbon);box(x,-22,2,1,rose)
    }else{
     for(let i=-2;i<=2;i++){
      const y=-24+i*i;
      oval(i*3,y,2,2,deep);box(i*3-1,y-1,3,1,lit);box(i*3-1,y+1,3,1,band)
     }
    }
    break;
   default:return false
  }
  if(!back){
   // Keep the eye nearest a long side lock visible through every turn.
   for(const x of [-3,2])box(x+turn*2,-16,2,2,0)
  }
  return true
 }
 return {portrait,floor}
})();
;
/* tailor.js */
// Keep details inside the existing 20 × 40 walk frames, including the marker.
function jacketFabric(u){return u.jacket.id==='sleeves'?u.shirt:u.jacket}
function vestFabric(u){
 // The bespoke set comes with a matching waistcoat unless a different one is selected.
 return u.jacket.id==='bespoke'&&u.vest.id==='plain'?{id:'bespoke',color:'#755485',shade:'#342540'}:u.vest
}
function pocketFabric(u){
 return u.square.id==='house'&&['ivory','sleeves','champagne'].includes(u.jacket.id)?{id:'house',color:'#8e2642',shade:'#631334'}:u.square
}
const tieShape=id=>id==='open'?'open':['silk','stripe','rose','skinny','print'].includes(id)?'long':['ascot','paisley'].includes(id)?'ascot':'bow';
function floorUniform(b,u,dir,walk){
 const {shirt,tie:t,pin:p,tool:o,watch,cuff,chain,apron}=u;
 const j=jacketFabric(u),v=vestFabric(u),fold=pocketFabric(u);
 const sleeves=u.jacket.id==='sleeves',front=dir!==2,turn=front?dir:0;
 for(const side of [-1,1]){
  const x=side<0?-8:5,y=-11+side*walk;
  b(x,y,3,5,j.color);b(x,y,2,1,j.light);b(x,y+4,3,2,shirt.color);
  if(cuff.color)b(x+1,y+4,1,1,cuff.color);
  if(watch.color&&side===(front?1:-1)){
   b(x,y+5,3,2,watch.shade);b(x+1,y+5,2,1,watch.color)
  }
 }
 if(!front){
  b(-4,-12,8,7,sleeves&&v.id!=='plain'?v.color:j.color);
  b(-4,-10,8,1,'#f6ddff26');b(0,-8,1,4,'#16122633')
 }else{
  b(-4+turn,-11,8,6,v.id==='plain'?j.shade:v.color);
  b(-3+turn,-11,6,3,shirt.color);
  const shape=tieShape(t.id);
  if(shape==='long'){
   b(-1+turn,-11,t.id==='skinny'?1:2,5,t.color);b(-1+turn,-10,1,3,'#ffffff4d')
  }else if(shape==='bow'||shape==='ascot'){
   b(-3+turn,-11,6,2,t.shade);b(-3+turn,-11,5,1,t.color);
   b(-2+turn,-10,4,shape==='bow'?1:3,t.color)
  }else b(-1+turn,-11,2,2,u.skin.shade);
  if(j.id==='double'||j.id==='bespoke')for(const a of [-3,2])b(a+turn,-6,1,1,gold);
  if(chain.color)b(-4+turn,-7,3,1,chain.color);
  if(p.color){b(-4+turn,-9,2,2,p.color);b(-4+turn,-9,1,1,'#fff2cc')}
  if(fold.color)b(2+turn,-8,2,1,fold.color)
 }
 b(-6,-4,12,1,'#4a3041');
 if(apron.color){
  b(-5,-6,10,1,apron.shade);
  if(front){
   b(-5,-5,10,apron.id==='short'?2:4,apron.color);
   if(apron.id==='stripe')for(let x=-4;x<5;x+=3)b(x,-5,1,4,'#f6ebcd9c');
   if(apron.id==='leather')b(-4,-5,4,2,apron.shade)
  }else b(-2,-6,4,2,apron.color)
 }
 b(2,-6,4,2,o.shade);b(2,-6,3,1,o.color);b(5,-6,1,1,ivory)
}
function floorHair(b,u,dir){
 const {cut,hair,skin}=u,c=hair.color,h=hair.shade;
 const facing=dir===2?0:dir,front=dir!==2;
 if(salon.floor(b,u,dir)){
  if(front)floorFace(b,u,dir*2);
  return
 }
 if(cut.id==='shaved'||cut.id==='crop'||cut.id==='fade'){
  b(-6,-22,12,4,skin.color);b(-4,-23,8,2,skin.color);
  b(-6,-18,2,4,skin.color);b(4,-18,2,4,skin.color);
  if(!front)b(-6,-18,12,6,skin.color);
  if(cut.id!=='shaved'){
   b(-5,-22,10,2,c);b(-4,-23,8,2,c);b(-6,-21,12,2,c);
   if(!front)b(-6,-20,12,5,c);
   b(-4,-22,4,1,h);
   if(cut.id==='fade'){
    b(-4,-24,8,2,c);b(-6,-19,12,2,c+'77');b(-4,-23,5,1,h)
   }
  }else b(-4,-22,3,1,'#fff8ce55');
  if(front)for(let j of [-3,2])b(j+dir*2,-16,2,2,ink)
 }else if(cut.id==='curls'){
  for(let a=-6;a<=3;a+=3){
   const y=a===-6||a===3?-23:-25;
   b(a,y,4,5,c);b(a+1,y,2,1,h);b(a,y+4,3,2,c)
  }
  b(-7,-20,2,5,c);b(5,-20,2,5,c)
 }else if(cut.id==='bun'){
  b(-3-facing*3,-26,6,4,ink);b(-2-facing*3,-26,4,4,c);b(-2-facing*3,-24,4,1,gold)
 }else if(cut.id==='bob'){
  b(-7,-20,2,10,c);b(5,-20,2,10,c);b(-7,-19,1,5,h);b(6,-19,1,5,h);
  if(!front)b(-6,-13,12,3,c)
 }else if(cut.id==='pony'){
  const x=front?(dir===-1?5:-8):-2;
  b(x,-20,4,10,c);b(x,-20,4,2,gold);b(x+1,-17,1,5,h);b(x+1,-10,2,2,c)
 }else if(cut.id==='braids'){
  for(const x of [-7,5])for(let k=0;k<5;k++){
   b(x,-21+k*2,3,2,c);b(x+k%2,-21+k*2,1,1,h)
  }
  b(-7,-12,3,1,gold);b(5,-12,3,1,gold)
 }else if(cut.id==='waves'){
  b(-6,-23,7,4,c);b(-4,-24,5,2,c);b(-7,-20,2,7,c);b(5,-19,2,6,c);b(-5,-23,4,1,h);b(-3,-22,4,1,h)
 }else if(cut.id==='slick'){
  b(-4,-24,8,4,c);for(let i=-4;i<=2;i+=3)b(i,-23,1,3,h);
  if(front)b(-4,-18,8,2,skin.color)
 }else b(-4,-22,5,1,h);
 if(front)floorFace(b,u,dir*2)
}
function floorFace(b,u,x){
 const {glasses:f,beard,earring,hair}=u,c=hair.color;
 if(earring.color)for(const a of [-7,6])b(a,-14,1,2,earring.color);
 if(beard.id!=='none'){
  const full=['full','classic'].includes(beard.id),goatee=beard.id==='goatee';
  if(full||beard.id==='short'||beard.id==='stubble'){
   const shade=beard.id==='stubble'?c+'80':c;
   b(-5,-14,2,2,shade);b(3,-14,2,2,shade);b(-4,-12,8,2,shade);
   if(full){b(-4,-13,8,4,c);b(-2,-10,4,2,c);b(-3,-11,2,1,hair.shade)}
  }
  if(goatee)b(x-2,-12,4,3,c);
  if(beard.id!=='stubble')b(x-3,-13,6,1,c);
  if(beard.id==='handlebar'||beard.id==='classic')for(const a of [-5,3])b(x+a,-14,2,2,c);
  b(x-1,-12,2,1,full||goatee?hair.shade:'#9a4c41')
 }
 if(f.color){
  b(x-5,-17,11,1,f.color);
  for(const a of [x-5,x+1]){
   b(a,-17,1,4,f.color);b(a+4,-17,1,4,f.color);b(a,-14,5,1,f.color);
   b(a+1,-16,1,1,'#fffad5')
  }
 }
}
function drawOpener(x,y,item,folded=false){
 const steel=item.id==='reserve'?'#ffe5a5':item.id==='platinum'?'#fff':'#dbe5ed',dim='#79859e';
 const b=(a,h,w,d,c)=>r(x+a,y+h,w,d,c);
 if(item.id==='prong'){
  if(folded){
   b(-9,-2,6,5,item.color);b(-8,-1,4,3,ink);b(-3,-2,12,1,steel);b(-3,2,10,1,steel)
  }else{
   b(-12,-13,24,12,item.shade);b(-13,-11,26,7,item.color);b(-10,-14,20,13,item.color);
   b(-8,-11,16,7,ink);b(-9,-10,18,5,ink);b(-8,-13,12,1,ivory);
   for(const i of [-8,6]){
    const n=i<0?18:14;
    b(i,-1,3,n,dim);b(i,-1,2,n,steel);b(i+1,n-1,1,2,steel)
   }
  }
  return
 }
 if(folded){
  b(-8,-2,16,5,ink);b(-7,-1,14,3,item.shade);b(-6,-1,12,2,item.color);
  b(-7,-1,2,2,steel);b(4,-1,1,1,steel);b(-5,2,10,1,dim);
  if(item.id==='platinum')b(-1,-1,3,2,'#637dec');
  if(item.id==='engraved')for(let i=-4;i<=3;i+=2)b(i,0,1,1,item.shade);
  return
 }
 b(-13,-8,27,10,ink);b(-15,-6,31,6,ink);
 b(-13,-7,27,8,item.shade);b(-14,-6,29,6,item.color);
 b(-12,-7,24,1,steel);b(-9,-6,13,2,'#fff6b144');
 b(-9,0,17,1,dim);
 if(item.id==='olive')for(let i=0;i<4;i++)b(-10+i*4,-5+i%2,3,1,'#85411ba6');
 if(item.id==='walnut')for(let i=0;i<5;i++)b(-9+i*4,-6,2,6,i%2?gold:item.shade);
 if(item.id==='engraved')for(let i=-8;i<8;i+=4)for(let j=0;j<4;j++)b(i+j,-5+Math.abs(2-j),1,2,item.shade);
 if(item.id==='platinum'){
  for(const i of [-8,-6,5,7])b(i,-6,1,6,'#7b98c6');
  b(-3,-5,6,4,'#6776da');b(-2,-6,4,6,'#6486ef');b(-2,-5,2,2,'#fff')
 }
 if(['pearl','reserve','lapis'].includes(item.id))for(let i=-7;i<=6;i+=5){
  b(i,-5,1,4,steel);b(i-1,-4,3,2,steel);b(i,-4,1,1,'#ffffff')
 }
 for(const dx of [-12,9]){b(dx,-5,3,3,ink);b(dx,-5,2,2,steel)}
 b(-13,0,4,11,ink);b(-12,0,3,10,steel);b(-12,8,6,2,dim);b(-9,6,3,2,steel);
 b(12,-11,3,7,steel);b(14,-13,3,4,steel);b(16,-15,2,3,dim);
 b(0,1,2,3,steel);
 for(let i=0;i<3;i++){
  const y0=3+i*4;
  b(-2,y0,5,1,steel);b(-3,y0+1,2,2,dim);b(-1,y0+2,5,1,dim);b(3,y0+3,2,1,steel)
 }
 b(0,15,3,1,steel);b(0,16,1,1,steel)
}
function drawInsignia(x,y,pin){
 if(!pin.color)return;
 const {color:c,shade:d}=pin;
 const rows={
  brass:['..dd..','.dccd.','dcwwcd','dccccd','.dccd.','..dd..'],
  silver:['....cc','..ccwc','.cwccd','cwwccd','ccddd.','d.....'],
  grape:['..ggg.','.gg.g.','wc.wc.','cd.cd.','.cwc..','..d...'],
  golden:['...gg.','.gg.g.','wcwcwc','cdcdcd','.wcwc.','..cd..'],
  glass:['wwwwww','wccccw','.dccd.','..cc..','..ww..','.wwww.'],
  emerald:['..ww..','..cd..','.wccd.','.wccd.','.wrrd.','.wwwd.','.ccdd.'],
  key:['.wc....','w..c...','c..c...','.ccwc..','....cc.','....dcc','...cd.d'],
  star:['..cc..','..wc..','ccwccc','.cccd.','.cddc.','cd..dc'],
  diamond:['.wwww.','wccccc','wcwccd','.cccd.','..cd..','..d...'],
  compass:['..ccc..','.c.d.w.','c..ww.c','cdwrwdc','c.ww..c','.w.d.c.','..ccc..'],
  crown:['...w...','w..c..w','ccwcwcc','cdcccdc','.ccrcc.','.ddddd.','.wcccw.']
 }[pin.id];
 const colors={c,d,w:'#fffcd7',g:'#88d186',r:'#bf2444'};
 rows.forEach((row,j)=>{for(let i=0;i<row.length;i++)if(colors[row[i]])r(x+i-3,y+j-3,1,1,colors[row[i]])})
}
function drawNeckwear(x,y,tie){
 const b=(a,d,w,h,c)=>r(x+a,y+d,w,h,c),{color:c,shade:s}=tie;
 const shape=tieShape(tie.id);
 if(shape==='open'){
  b(-3,0,6,3,'#39223288');b(-2,3,4,3,'#39223266');b(-1,6,2,1,'#39223255')
 }else if(shape==='ascot'){
  b(-7,0,14,4,s);b(-5,0,10,3,c);
  for(let j=0;j<5;j++){b(-6+j,4+j*2,12-j*2,2,s);b(-5+j,4+j*2,9-j*2,2,c)}
  b(-3,2,6,4,s);b(-2,2,4,3,c);b(-1,7,2,2,gold);
  if(tie.id==='paisley')for(const a of [-4,2]){b(a,5,2,2,ivory);b(a,8,1,1,ivory)}
 }else if(tie.id==='skinny'){
  b(-2,0,4,3,s);b(-1,0,2,15,c);b(-1,2,1,10,'#ffffff40')
 }else if(shape==='long'){
  b(-3,0,6,4,s);b(-2,0,4,3,c);
  b(-2,4,4,9,c);b(-3,10,6,3,c);b(-2,13,4,1,c);b(-1,14,2,1,s);
  b(-2,4,1,8,'#fffdf658');b(1,4,1,9,'#17122555');
  if(tie.id==='stripe')for(const yy of [4,9]){b(0,yy,2,2,gold);b(-2,yy+2,2,2,gold)}
  if(tie.id==='print')for(const yy of [1,6,11]){b(-1,yy,2,2,gold);b(0,yy,1,1,ivory)}
 }else{
  b(-8,0,16,6,s);b(-7,0,14,5,c);
  b(-8,-1,3,8,s);b(5,-1,3,8,s);b(-7,-1,2,7,c);b(5,-1,2,7,c);
  b(-2,0,4,6,s);b(-1,1,2,3,c);
  b(-7,0,3,1,'#ffffff61');b(4,0,3,1,'#ffffff61');
  b(-6,3,3,1,s);b(3,3,3,1,s)
  if(tie.id==='dotted')for(const a of [-7,-4,3,6])for(const n of [1,4])b(a,n,1,1,ivory)
 }
}
function portraitHead(x,y,u){
 const b=(a,d,w,h,c)=>r(x+a,y+d,w,h,c);
 const hair=u.hair.color,h=u.hair.shade,skin=u.skin.color,d=u.skin.shade,cut=u.cut.id;
 const night='#17132a';
 if(cut==='pony'){
  b(-20,9,13,26,night);b(-21,15,6,16,hair);b(-19,11,10,22,hair);
  b(-18,12,3,16,h);b(-20,29,6,4,hair);b(-19,10,6,4,gold)
 }
 if(cut==='bun'){
  b(-6,-8,13,8,night);b(-8,-6,17,6,night);b(-6,-7,13,7,hair);b(-4,-7,7,1,h);b(-6,-2,12,2,gold)
 }
 b(-12,2,24,31,ink);b(-15,6,30,24,night);b(-10,30,20,5,night);
 b(-13,8,26,21,skin);b(-10,27,20,5,skin);b(-17,19,34,7,skin);
 b(-16,23,32,3,'#80283a20');b(-12,28,24,2,'#70233622');b(-7,31,14,2,d);
 if(!salon.portrait(b,u))classicHair(b,x,y,u);
 for(const dx of [-8,5]){
  b(dx,18,4,4,night);b(dx+1,18,1,2,'#fff7e8');b(dx-1,16,5,1,'#33182685');
  b(dx-1,24,6,2,'#d957534d')
 }
 b(-3,28,6,2,'#3d1624');b(-4,27,2,2,ink);b(2,27,2,2,ink);b(-2,28,4,1,'#ffeccc')
 beardPixels(b,u);
 lensPixels(b,u.glasses);
 for(const a of [-16,15])earPixels((i,j,w,d,c)=>b(a+i,25+j,w,d,c),u.earring)
}
function classicHair(b,x,y,u){
 const hair=u.hair.color,h=u.hair.shade,skin=u.skin.color,cut=u.cut.id;
 if(cut==='shaved'||cut==='crop'){
  b(-10,4,20,7,skin);b(-13,7,26,4,skin);b(-9,6,6,2,'#ffedd84d');
  if(cut==='crop'){
   b(-14,6,28,6,hair);b(-10,3,20,6,hair);b(-12,5,24,2,hair);
   b(-9,5,10,2,h);b(-14,12,3,5,hair);b(11,12,3,5,hair)
  }
 }else{
  b(-14,4,28,10,hair);b(-11,1,21,6,hair);b(-9,0,16,2,hair);
  b(-14,12,4,9,hair);b(10,12,4,9,hair);b(-10,14,4,2,hair);
  b(-12,5,10,2,h);b(-10,3,7,2,h);
  if(cut==='part'){b(3,12,7,4,skin);b(7,9,3,4,skin);b(5,6,3,4,h)}
  if(cut==='fade'){
   b(-14,10,28,8,skin);b(-14,10,28,4,hair+'77');b(-11,10,22,4,skin);
   b(-11,-1,21,10,hair);b(-9,-2,15,4,hair);b(-10,1,11,2,h);b(-12,4,8,1,h)
  }
  if(cut==='slick'||cut==='pony'){
   b(-11,10,22,6,skin);b(-6,10,12,2,hair);
   for(let a=-10;a<=8;a+=5){b(a,6,2,3,h);b(a+2,3,2,3,h)}
   b(-12,4,5,2,hair)
  }
  if(cut==='waves'){
   for(const [a,j] of [[-12,7],[-7,2],[-2,4],[2,9],[11,7],[-13,17],[13,15]]){
    oval(x+a,y+j,5,5,hair);b(a-3,j-2,6,1,h);b(a-4,j-1,2,2,h)
   }
   b(-6,12,7,4,hair);b(-2,12,4,1,h)
  }
  if(cut==='braids'){
   for(let a=-12;a<11;a+=5)b(a,4,2,9,h);
   for(const a of [-17,12]){
    for(let i=0;i<6;i++){
     b(a+i%2,10+i*4,5,5,hair);b(a+i%2+1,10+i*4,2,2,h)
    }
    b(a,31,6,2,gold)
   }
  }
  if(cut==='bun'){b(-10,10,20,5,skin);b(-11,10,4,3,hair);b(7,10,4,3,hair);b(-8,9,8,1,h)}
  if(cut==='bob'){
   b(-16,8,5,26,hair);b(11,8,5,26,hair);
   for(const a of [-15,12]){b(a,10,2,15,h);b(a-1,28,5,5,hair)}
   b(-10,12,20,4,hair);b(4,14,2,2,skin);b(-10,8,9,1,h)
  }
  if(cut==='curls'){
   for(const [a,j] of [[-13,9],[13,9],[-12,15],[12,15],[-9,3],[8,3],[-3,2],[2,3],[-6,9],[1,9],[6,8]]){
    oval(x+a,y+j,5,5,hair);b(a-2,j-3,4,2,h);b(a-3,j-2,1,3,h)
   }
  }
 }
}
// Portrait details use the same drawing routines on the avatar and the shop tiles.
function beardPixels(b,u){
 const id=u.beard.id,c=u.hair.color,h=u.hair.shade;
 if(id==='none')return;
 if(id==='stubble'){
  for(let j=0;j<4;j++)for(let i=-11+2*j;i<12-2*j;i+=3)
   if(Math.abs(i)>4||j>1)b(i+j%2,25+j*2,1,1,c+'bd');
  return
 }
 const long=id==='full'||id==='classic',tips=id==='handlebar'||id==='classic';
 if(long||id==='short'){
  for(const a of [-13,10])b(a,20,3,9,c);
  for(let i=0;i<4;i++){
   b(-12+i,25+i,4+i,2,c);b(8-i*2,25+i,4+i,2,c)
  }
  b(-10,30,20,3,c);b(-7,32,14,2,c);
  if(long){b(-9,32,18,4,c);b(-7,35,14,3,c);b(-4,38,8,2,c)}
  for(let i=-7;i<9;i+=4)b(i,30+Math.abs(i)%3,1,long?4:2,h);
  if(long)b(-3,37,3,1,h)
 }
 if(id==='goatee'){
  b(-6,27,2,6,c);b(4,27,2,6,c);b(-5,31,10,4,c);b(-3,34,6,2,c);b(-2,32,2,2,h)
 }
 for(const a of [-6,0]){
  b(a,25,6,2,c);b(a<0?-8:4,26,4,2,c);b(a+1,25,3,1,h)
 }
 if(tips){
  for(const sign of [-1,1]){
   b(sign<0?-12:5,27,7,2,c);b(sign<0?-14:11,25,3,3,c);
   b(sign<0?-13:10,24,3,1,c);b(sign<0?-11:7,27,4,1,h)
  }
 }
}
function lensPixels(b,f){
 if(!f.color)return;
 const curved=['round','gold','wire'].includes(f.id),thick=['black','tortoise'].includes(f.id)?2:1;
 const c=f.color,d=f.shade;
 for(const x of [-13,1]){
  b(x+1,17,10,6,'#bcf4ff2d');
  if(curved){
   b(x+3,14,6,1,c);b(x+3,25,6,1,c);
   for(const a of [x+1,x+9]){b(a,15,2,2,c);b(a,23,2,2,c)}
   b(x,17,1,6,c);b(x+11,17,1,6,c);
   if(f.id==='round')b(x+3,24,6,1,d)
  }else{
   b(x,15,12,thick,c);b(x,23,12,thick,c);b(x,16,thick,8,c);b(x+12-thick,16,thick,8,c);
   if(f.id==='tortoise')for(let a=0;a<12;a+=4){b(x+a,15,2,2,d);b(x+a+2,23,2,2,d)}
  }
  b(x+2,17,2,1,'#ffffffcc');b(x+1,18,1,1,'#ffffffaa')
 }
 b(-1,18,2,thick,c);b(-16,17,4,2,d);b(12,17,4,2,d)
}
function earPixels(b,item){
 if(!item.color)return;
 const {color:c,shade:d}=item;
 if(item.id==='hoop'){
  b(-2,0,1,5,c);b(2,0,1,5,c);b(-1,5,3,1,d);b(-1,4,3,1,c);b(-1,0,3,1,c)
 }else{
  if(item.id==='pearl')b(0,0,1,5,gold);
  const y=item.id==='pearl'?3:0;
  b(-1,y,3,3,d);b(-1,y,3,2,c);b(-1,y,1,1,'#fff');
  if(item.id==='diamond'){b(-2,1,5,1,c);b(0,-1,1,5,c);b(0,1,1,1,ivory)}
 }
}
function linkPixels(b,item){
 if(!item.color)return;
 for(let i=0;i<12;i++){
  const h=Math.round(i*.35+Math.sin(i*Math.PI/11)*3);
  b(i,h,1,1,i%2?item.color:ivory);
  if(item.id==='double')b(i,Math.round(i*.35+Math.sin(i*Math.PI/11)*6),1,1,i%2?item.color:gold)
 }
 b(11,3,2,2,item.color)
}
function foldPixels(b,item){
 if(!item.color)return;
 b(-4,-1,8,3,item.shade);b(-4,-1,8,2,item.color);
 if(item.id==='green'){b(-3,-3,6,3,item.color);b(-2,-4,4,1,item.color)}
 else if(item.id!=='sky'){b(-2,-3,2,3,item.color);b(1,-2,2,2,item.color)}
 if(item.id==='print')for(const i of [-3,0,3])b(i,0,1,1,item.shade)
}
function cuffPixels(b,item){
 if(!item.color)return;
 b(-1,-1,4,4,item.shade);b(-1,-1,3,3,item.color);b(-1,-1,1,1,ivory);
 if(item.id==='gold')b(-2,0,6,2,item.color)
}
function watchPixels(b,item){
 if(!item.color)return;
 b(-4,-2,8,5,item.shade);b(-4,-1,8,2,item.color);
 b(-2,-3,5,7,item.shade);b(-3,-2,7,5,item.shade);
 b(-2,-2,5,5,item.color);b(-1,-1,3,3,item.id==='gold'?'#af6c33':'#24213a');
 b(0,-1,1,2,ivory);b(1,0,1,1,ivory);
 if(item.id==='diamond')for(const n of [-2,2]){b(n,0,1,1,'#fff');b(0,n,1,1,'#fff')}
}
function apronPixels(b,item){
 if(!item.color)return;
 const {color:c,shade:d}=item,len=item.id==='short'?8:16;
 b(-14,0,28,len,d);b(-13,2,26,len-3,c);b(-14,0,28,1,c);
 if(item.id==='stripe')for(let x=-11;x<=11;x+=3)b(x,2,1,len-3,'#fff7d58f');
 if(item.id==='linen'){b(-13,len-4,26,1,'#be4249');b(-13,len-6,26,1,'#435d88')}
 b(-11,3,8,4,d);b(-10,4,6,2,c);b(-11,3,1,1,ivory);
 if(item.id==='leather'){b(-3,0,6,3,ink);b(-2,0,4,2,gold);b(-1,1,2,1,d)}
}
function dressCoat(x,y,u,vestOnly=false){
 const b=(a,d,w,h,c)=>r(x+a,y+d,w,h,c);
 const j=u.jacket,v=vestOnly?u.vest:vestFabric(u),sleeves=j.id==='sleeves'||vestOnly;
 const shirt=u.shirt,{color,shade}=sleeves?shirt:j;
 b(-19,3,38,29,ink);b(-15,0,30,6,ink);b(-23,6,46,20,ink);
 b(-21,7,42,17,color);b(-18,4,36,19,color);b(-15,2,30,29,color);
 b(-16,6,2,20,shade);b(14,6,2,20,shade);b(-21,8,2,12,'#fff6db24');
 b(-18,5,36,2,'#ffffff20');b(-13,29,26,1,'#27112344');
 if(j.id==='stripe'&&!sleeves)for(let i=-16;i<=16;i+=4)b(i,5,1,19,'#f1e7d95c');
 if(j.id==='velvet'&&!sleeves)for(const a of [-20,17])b(a,8,2,11,'#6ce1a943');
 const cuffY=shirt.id==='french'?18:20;
 b(-21,cuffY,6,24-cuffY,shirt.color);b(15,cuffY,6,24-cuffY,shirt.color);
 b(-20,22,2,1,shade);b(18,22,2,1,shade);
 b(-10,2,20,22,shirt.color);
 for(let i=0;i<10;i++){
  b(-12+i,2+i*2,24-i*2,2,shade);
  b(-9+i,2+i*2,18-i*2,2,shirt.color)
 }
 if(v.id!=='plain'){
  for(let i=0;i<10;i++){
   const w=vestOnly||sleeves?12:Math.max(4,9-Math.floor(i*.55));
   const gap=Math.max(0,8-i);
   for(const dx of [-w,gap]){
    b(dx,3+i*2,w-gap,2,v.color);
    if(v.id==='tweed'||v.id==='herringbone')for(let a=dx;a<dx+w-gap;a+=3){
     b(a,3+i*2,1,1,v.shade);
     if(v.id==='herringbone'&&a+1<dx+w-gap)b(a+1,4+i*2,1,1,v.shade)
    }
   }
  }
  const w=vestOnly||sleeves?12:5;
  b(-w,22,w*2,6,v.color);b(-1,19,1,9,v.shade);
  for(const k of [18,22,26])b(0,k,2,1,gold);
  if(['royal','honey','bespoke'].includes(v.id))for(const a of [-4,3])for(let i=0;i<3;i++)b(a+(i%2),16+i*4,1,2,gold)
 }else{
  if(sleeves)b(-10,3,20,24,shirt.color);
  b(-1,16,2,9,sleeves?shirt.shade:shade);
  if(!sleeves)b(-9,20,18,8,j.color);
  for(const k of [18,23,27])b(0,k,2,1,sleeves?'#a3806c':gold)
 }
 if(!sleeves){
  for(const sign of [-1,1]){
   const lapel=['ivory','burgundy','velvet'].includes(j.id)?j.shade:j.light;
   for(let row=0;row<8;row++){
    const a=12-row-(row>2?1:0);
    b(sign<0?-a:a-3,2+row*2,3,2,lapel)
   }
   b(sign<0?-12:8,6,5,2,shade);b(sign<0?-13:6,23,7,2,shade)
   if(j.id==='double')for(const k of [18,22,26])b(sign*4-1,k,2,2,gold);
   if(j.id==='italian')b(sign<0?-15:14,8,1,14,'#c4e7ff77');
   if(j.id==='bespoke')b(sign<0?-13:6,23,7,1,gold)
  }
 }
 if(!vestOnly){
  foldPixels((a,j,w,h,c)=>b(10+a,15+j,w,h,c),pocketFabric(u));
  linkPixels((a,j,w,h,c)=>b(-12+a,12+j,w,h,c),u.chain);
  drawNeckwear(x,y+5,u.tie);drawInsignia(x-11,y+11,u.pin);
  for(const dx of [-19,18])cuffPixels((a,j,w,h,c)=>b(dx+a,21+j,w,h,c),u.cuff)
 }
}
function drawSommelier(x,u){
 const b=(a,d,w,h,c)=>r(x+a,d,w,h,c);
 for(const a of [-13,2]){
  b(a,68,11,19,ink);b(a+1,69,9,16,'#302c43');b(a+2,74,2,10,'#4a435a');
  b(a-1,85,13,5,'#141221');b(a,85,5,1,'#80636a')
 }
 dressCoat(x,41,u);
 b(-20,65,6,6,u.skin.color);b(14,65,6,6,u.skin.color);
 b(-19,70,5,1,u.skin.shade);b(14,70,5,1,u.skin.shade);
 apronPixels((a,j,w,h,c)=>b(a,68+j,w,h,c),u.apron);
 watchPixels((a,j,w,h,c)=>b(17+a,66+j,w,h,c),u.watch);
 b(6,67,8,9,ink);b(7,67,6,7,'#784539');b(8,66,4,6,u.tool.color);b(9,66,1,2,ivory);b(6,71,8,2,'#573039');
 // A shirt collar and neck bridge the chin and jacket on light and dark coats.
 b(-6,40,12,5,ink);b(-5,40,10,4,u.skin.shade);
 b(-7,42,4,3,u.shirt.color);b(3,42,4,3,u.shirt.color);
 if(u.tie.id==='open'){b(-3,44,6,4,u.skin.color);b(-2,48,4,2,u.skin.color)}
 portraitHead(x,8,u)
}

// Render without leaking the canvas or transforms into the dinner scene.
function onTailorCanvas(canvas,fn){
 if(!canvas?.getContext)return;
 const before=g;g=canvas.getContext('2d');g.save();g.imageSmoothingEnabled=false;
 try{g.clearRect(0,0,canvas.width,canvas.height);fn()}finally{g.restore();g=before}
}
function drawCoin(canvas){
 onTailorCanvas(canvas,()=>{
  oval(8,8,7,7,'#ad592d');oval(8,7,6,6,'#ffce63');oval(8,7,4,4,'#e78835');
  r(6,6,5,3,'#ffcd5d');r(7,5,3,5,'#ffdf84');r(4,3,4,1,ivory);r(3,4,2,2,ivory)
 })
}
function drawRackIcons(base){
 const icons=[stylePiece('jacket','harbor'),stylePiece('cut','part'),stylePiece('pin','star'),stylePiece('tool','olive')];
 icons.forEach((item,i)=>drawPiece($('rackIcon'+i),item,base));
 onTailorCanvas($('rackIcon4'),()=>{
  r(13,2,6,2,gold);r(12,3,2,3,gold);r(18,4,2,4,gold);r(15,7,4,2,gold);r(15,8,2,4,gold);
  for(let i=0;i<=6;i++){
   r(14-i*2,11+i,4,2,ivory);r(14+i*2,11+i,4,2,ivory)
  }
  r(2,19,28,2,ivory);r(3,21,26,1,'#ab6041')
 })
}
function drawPiece(canvas,item,outfit){
 onTailorCanvas(canvas,()=>{
  const u={...outfit,[item.slot]:item};
  const w=canvas.width,h=canvas.height,small=w<40;
  g.translate(w/2,h/2);
  if(small)g.scale(.68,.68);
  if(item.id==='none'&&item.slot!=='beard'&&item.slot!=='glasses'){
   oval(0,0,13,13,'#b09489');oval(0,0,11,11,'#31283d');
   for(let a=-9;a<=8;a++)r(a,-a-1,2,3,'#f49380');
   return
  }
  switch(item.slot){
   case 'jacket':case 'shirt':{
    const shirt=item.slot==='shirt';
    const base=stylePieces(starterStyle);
    if(shirt)Object.assign(base,{jacket:stylePiece('jacket','sleeves'),square:stylePiece('square','none'),tie:stylePiece('tie','open')});
    dressCoat(0,-16,{...base,[item.slot]:item});break
   }
   case 'vest':
    if(item.id==='plain'){
     r(-12,-11,24,22,'#c6a8a8');r(-11,-12,22,24,'#fff1d4');r(-8,-12,16,3,'#cfada0');
     r(-1,-8,2,20,'#d3b397');for(let y=-8;y<=8;y+=5)r(0,y,2,2,'#896671');
     for(let a=0;a<22;a++){r(-12+a,10-a,3,3,'#8c233b');r(-12+a,10-a,3,1,'#fa8990')}
    }else{
     g.beginPath();g.rect(-14,-15,28,29);g.clip();dressCoat(0,-15,u,true)
    }
    break;
   case 'tie':{
    const shape=tieShape(item.id);
    if(shape==='open'){
     const base=stylePieces(starterStyle);
     dressCoat(0,-16,{...base,jacket:stylePiece('jacket','sleeves'),tie:item});break
    }
    g.scale(2,2);drawNeckwear(0,shape==='bow'?-2:-7,item);break
   }
   case 'pin':g.scale(4,4);drawInsignia(0,0,item);break;
   case 'tool':drawOpener(0,-1,item);break;
   case 'apron':g.translate(0,item.id==='short'?-6:-12);g.scale(1.5,1.5);apronPixels(r,item);break;
   case 'square':g.translate(0,4);g.scale(4,4);foldPixels(r,item);break;
   case 'chain':g.translate(-18,-10);g.scale(3,3);linkPixels(r,item);break;
   case 'watch':
    r(-6,-17,12,34,item.shade);r(-4,-16,8,32,item.color);
    g.translate(-1,-1);g.scale(3,3);watchPixels(r,item);break;
   case 'cuff':for(const i of [-12,10]){g.save();g.translate(i,-2);g.scale(3,3);cuffPixels(r,item);g.restore()}break;
   case 'earring':for(const i of [-11,10]){g.save();g.translate(i,-8);g.scale(3,3);earPixels(r,item);g.restore()}break;
   case 'hair':case 'skin':case 'cut':case 'beard':case 'glasses':
    if(u.cut.id==='shaved'&&item.slot==='hair'&&u.beard.id==='none')u.cut=uniformStock.cut[0];
    // Hair tiles use 52 rows to keep the hand-placed pixels crisp. Other
    // previews share the smaller swatch with collars and accessories.
    if(h>=52)portraitHead(0,-17,u);
    else{g.scale(.76,.76);portraitHead(0,-17,u)}
    break
  }
 })
}

// Keep at most one preview canvas per piece while the wardrobe is open.
// Move a matching canvas back into the list without redrawing or copying it.
const faceSlots=['cut','hair','skin','beard','glasses','earring'];
function wardrobeTile(canvas,item,u){
 if(!canvas?.getContext)return;
 const {tiles}=fitting;
 const tile=tiles.get(item.key);
 const face=racks[1].includes(item.slot);
 const variant=face?faceSlots.map(k=>k===item.slot?'':u[k].id).join('/'):item.slot==='vest'?u.shirt.id:'';
 if(tile?.variant===variant){
  if(tile.canvas!==canvas)canvas.replaceWith(tile.canvas);
  return
 }
 drawPiece(canvas,item,u);
 tiles.set(item.key,{variant,canvas})
}

// The room never changes. Draw the chosen opener and character separately.
let mirrorRoom;
function mirrorBackdrop(){
  const brass='#bc7448',glint='#ffe2a4',wood='#633038',shadow='#231423',plank='#914636';
  function trim(x,y,w){
   r(x,y,w,4,shadow);r(x,y,w,1,brass);r(x,y+1,w,1,'#9a5338');r(x+1,y,w-2,1,'#efb86b')
  }
  r(0,0,198,108,'#372033');
  for(let x=0;x<198;x+=10){
   r(x,0,9,81,wood);r(x+1,0,1,81,'#a951403a');r(x,0,9,8,shadow)
  }
  for(let x=0;x<198;x+=8){r(x,5,4,2,brass);r(x+1,7,2,1,brass)}
  trim(0,1,198);trim(0,79,198);
  // Inlaid parquet and a woven oxblood runner.
  r(0,83,198,25,plank);
  for(let y=83;y<108;y+=5){
   r(0,y,198,1,'#592534');
   for(let x=-16+(y%10)*2;x<198;x+=28){r(x,y,1,5,'#602535');r(x+1,y+1,16,1,'#ffca7338')}
  }
  for(let y=0;y<20;y++){
   const w=45+Math.floor(y*.88);
   r(99-w,88+y,w*2,1,y===0||y===17?brass:y===1||y===16?'#ffd187':'#721936');
   for(let sd of [-1,1]){r(99+sd*(w-3),88+y,2,1,'#d6884c');r(99+sd*(w-6),88+y,1,1,'#c06146')}
  }
  for(let j=0;j<14;j++){const x=48+j*8;r(x,101,3,1,'#df9258');r(x+1,100,1,3,'#df9258')}
  // Cabinet alcoves with brass sconces.
  for(const x of [0,144]){
   r(x,14,54,64,shadow);r(x+1,16,52,59,'#2e202e');
   for(let j=0;j<6;j++)r(x+3+j*9,16,3,59,'#381e2d');
   trim(x,11,54);
   for(const a of [x,x+51]){r(a,14,3,65,wood);r(a+1,14,1,65,brass)}
   r(x+2,63,50,19,wood);trim(x+1,62,52);
   for(let i=0;i<2;i++){
    const a=x+3+i*24;
    r(a,66,23,13,'#471f31');r(a+1,67,21,10,plank);r(a+2,68,19,8,'#753037');
    r(a+9,70,5,2,'#291527');r(a+9,70,5,1,gold);r(a+10,71,3,1,brass)
   }
  }
  r(2,21,51,2,brass);r(2,21,51,1,gold);
  for(const [x,i] of [[11,2],[23,3],[35,4],[45,5]]){
   const coat=uniformStock.jacket[i];
   r(x-1,20,3,2,gold);r(x+1,21,1,5,brass);r(x-3,25,9,2,'#e49456');
   r(x-6,28,14,27,ink);r(x-4,27,9,30,coat.shade);r(x-5,28,11,24,coat.color);
   r(x-4,28,1,22,coat.light);r(x-1,27,3,5,ivory);r(x+1,31,1,21,coat.shade);
   r(x-2,29,1,8,coat.shade);r(x+1,36,1,2,gold);r(x+1,41,1,2,gold);
   r(x+2,44,2,1,coat.shade)
  }
  for(let j=0;j<2;j++){
   const y=28+j*15;trim(145,y,52);
   for(let i=0;i<6;i++){
    const x=151+i*7;
    if(j===0)bottle(x,y,2+i);
    else{r(x-3,y-6,6,6,['#963644','#477266','#a56349'][i%3]);r(x-3,y-7,6,2,brass);r(x-1,y-4,2,2,gold)}
   }
  }
  // Velvet display for the selected corkscrew.
  r(151,47,40,15,'#170f24');r(152,48,38,13,'#c58b51');r(153,49,36,11,'#611331');
  // A tall arched mirror set between curtains.
  for(const [w,c] of [[41,shadow],[39,brass],[38,glint],[36,wood],[34,brass],[32,'#182337']]){
   oval(99,33,w,Math.round(w*.82),c);r(99-w,33,w*2+1,51,c)
  }
  for(let j=0;j<6;j++)r(68,31+j*8,63,8,['#272949','#303555','#3e4368','#5a4c70','#714965','#ab695c'][j]);
  for(let i=0;i<38;i++){
   const x=70+(i*13)%58,y=26+(i*17)%36;
   if(Math.abs(x-99)<26||y>33)r(x,y,1,1,i%3?glint:'#8197c0')
  }
  for(let i=0;i<12;i++){
   const x=68+5*i,y=53+i*11%12;r(x,y,6,81-y,'#1c1f37');
   for(let j=y+2;j<78;j+=5){r(x+1,j,1,2,i%3?gold:'#9385be');r(x+4,j,1,1,'#eab377')}
  }
  r(68,74,63,7,'#261c34');r(68,75,63,1,brass);
  for(const d of [-1,1]){
   const x=99+35*d;
   for(let j=0;j<5;j++){const a=x+(4+j)*d;r(a,0,2,79,j%2?'#762135':'#a2333e')}
   r(x+2*d-4,44,11,3,brass);r(x+2*d-3,44,9,1,glint);
   for(let j=0;j<6;j++){
    const y=22+j*11,ix=j===0?x-3*d:x;
    oval(ix,y,2,3,'#995137');oval(ix,y,2,2,gold);r(ix-1,y-1,3,3,ivory);glow(ix,y,10)
   }
   const a=99+d*52;r(a,0,1,11,ink);r(a-4,9,9,5,plank);r(a-6,13,13,3,brass);
   r(a-5,16,11,1,gold);oval(a,18,3,2,ivory);glow(a,18,28)
  }
  // A full-length look on a fixed plinth.
  oval(99,94,40,7,'#1e1429aa');oval(99,91,36,7,shadow);oval(99,90,36,6,brass);
  oval(99,89,35,6,glint);oval(99,88,34,6,'#9c4542');oval(99,89,22,4,'#4b1b33');
}
function drawMirror(canvas,u,detail=false){
 onTailorCanvas(canvas,()=>{
  if(g.drawImage){
   if(!mirrorRoom){
    mirrorRoom=document.createElement('canvas');mirrorRoom.width=198;mirrorRoom.height=108;
    onTailorCanvas(mirrorRoom,mirrorBackdrop)
   }
   g.drawImage(mirrorRoom,0,0)
  }else mirrorBackdrop();
  g.save();g.translate(171,55);g.scale(1.7,1.7);drawOpener(0,0,u.tool,true);g.restore();
  g.save();
  if(detail){
   const y=detail==='lapel'?-68:detail==='waist'?-86:3;
   g.beginPath();g.rect(50,0,98,108);g.clip();g.translate(99,y);g.scale(2,2);drawSommelier(0,u)
  }else{g.translate(0,2);drawSommelier(99,u)}
  g.restore()
 })
}
;
/* ceremony.js */
// Draw on the same pixel grid as the guest close-ups. Only the artwork
// and two tabular counters animate. Nothing moves the dialog or its text.
function playScene(kind,level,animate,report){
 const canvas=$('careerScene');
 if(!canvas?.getContext)return;
 const still=!animate||document.body.classList.contains('still')||matchMedia('(prefers-reduced-motion: reduce)').matches;
 const manager=kind==='report',promotion=kind==='promotion',lineup=kind==='lineup';
 const actor=manager?116:promotion||lineup?78:46;
 const rush=lineup&&dinnerRush.current(),flight=lineup&&tastingNight.current(),pairing=lineup&&pairingNight.current(),event=lineup&&privateEvent.current(),wines=lineup&&regionalNight.bottles().slice(0,3),inspection=lineup&&inspectionNight.current();
 const rep=box.querySelector('[data-number=rep]'),pay=box.querySelector('[data-number=pay]');
 const start=performance.now();
 const cream='#fff2ca',light='#ffdc8c',brass='#cd8742',wood='#763638',night='#151228';
 const clamp=x=>Math.min(1,Math.max(0,x));
 function glint(x,y,d){
  if(!d)return;
  r(x-d,y,2*d+1,1,light);r(x,y-d-1,1,2*d+3,light);r(x-1,y-1,3,3,cream)
 }
 const outfit=uniform();
 function managerPortrait(x,t){
  const look=[17,23,29,11][level];
  const {skin,hair}=guestPalette(look);
  const suit=['#56354a','#28534a','#683557','#283f67'][level];
  const shade='#372336';
  const y=(!still&&t<.9)?Math.round(1.6*Math.sin(Math.PI*t/.9)**2):0;
  const b=(a,h,w,l,c)=>r(x+a,h,w,l,c);
  // Jacket, satin lapels, collar and silk bow.
  b(-20,43,40,24,night);b(-15,40,30,5,ink);b(-23,47,46,20,night);
  b(-21,47,42,18,suit);b(-18,44,36,17,suit);b(-16,46,2,17,shade);
  b(14,46,2,17,shade);b(-12,43,24,5,'#ffffff26');
  for(let i=0;i<8;i++){
   b(-11+i,44+i*2,22-i*2,2,shade);
   b(-8+i,44+i*2,16-i*2,2,cream)
  }
  b(-7,46,14,4,'#94263c');b(-6,47,12,2,'#d4504f');b(-2,46,4,4,'#793040');
  b(7,56,6,2,cream);b(9,54,2,2,cream);
  b(-12,50,4,4,brass);b(-11,49,2,6,light);b(-12,50,2,2,cream);
  b(-1,60,2,2,gold);
  // The sommelier uses the floor sprite's hair and skin. The manager
  // has brushed silver hair, square spectacles and a moustache.
  g.save();g.translate(0,y);
  b(-12,10,24,31,ink);b(-15,14,30,24,night);b(-10,38,20,5,night);
  b(-13,16,26,21,skin);b(-10,35,20,5,skin);b(-17,27,34,7,skin);
  b(-16,31,32,3,'#90223426');b(-12,36,24,2,'#70233633');
  b(-7,39,14,2,'#9b423a55');
  b(-14,12,28,10,hair);b(-11,9,21,6,hair);b(-9,8,16,2,hair);
  b(-14,20,4,9,hair);b(10,20,4,9,hair);b(-10,22,4,2,hair);
  b(-12,13,10,2,'#ffffff36');b(-10,11,7,2,'#ffffff2d');
  {
   b(-12,12,7,7,'#eee2cd');b(-7,10,15,6,'#eee2cd');b(-12,15,10,2,'#fff1dc');
   b(-4,13,12,3,'#fff1dc');b(-2,17,11,5,skin);b(-9,19,9,5,skin);
   b(-13,24,26,2,ink);b(-2,26,4,1,ink);
   for(let dx of [-11,2]){
    b(dx,25,9,7,ink);b(dx+1,25,7,5,'#f0bd8a');
    b(dx+1,25,2,2,cream);b(dx+2,31,5,1,brass)
   }
   b(-5,34,10,2,'#645058');b(-7,35,5,2,'#645058');b(2,35,5,2,'#645058')
  }
  for(const dx of [-8,5]){
   const blink=!still&&t>.52&&t<.64;
   if(blink)b(dx,29,4,1,ink);
   else {b(dx,26,4,4,night);b(dx+1,26,1,2,cream)}
  }
  b(-3,36,6,2,ink);
  if(promotion||!report?.fired){b(-4,35,2,2,ink);b(2,35,2,2,ink);b(-2,36,4,1,cream)}
  g.restore()
 }
 function lights(x,t){
  oval(x,69,7,2,'#321a33aa');r(x-5,66,11,3,brass);r(x-3,54,7,12,'#e89655');
  r(x-3,54,5,11,cream);r(x-2,55,1,10,'#fff');
  const h=still?0:Math.round(Math.sin(t*12));
  oval(x,50,2,4,'#f9a548');r(x,45+h,1,8,cream);r(x-1,49,3,4,cream);glow(x,50,23)
 }
 function counter(t,p){
  r(0,61,232,17,ink);r(0,62,232,13,wood);r(0,62,232,1,brass);
  for(let i=0;i<20;i++)r(i*17%232,64+i%9,i%2?7:13,1,'#ffbc6f1c');
  r(0,75,232,3,'#421f2e');r(0,75,232,1,brass);
  for(const x of [actor-19,actor+12]){
   r(x,58,8,4,cream);r(x,62,8,4,ink);r(x+1,62,6,3,manager?guestPalette([17,23,29,11][level]).skin:outfit.skin.color)
  }
  if(manager){
   // Open ledger and gilt pen. The coins land on the counter alongside the book.
   r(100,61,32,13,night);r(101,60,30,12,'#a7542e');r(102,59,28,12,cream);
   r(115,59,2,12,'#d59055');r(113,60,2,11,'#f1c286');
   for(let y=62;y<70;y+=3){r(104,y,7+(y%3),1,wood);r(119,y,y===68?5:9,1,wood)}
   for(let i=0;i<10;i++)r(134+i,70-i,2,2,i<2?light:night);
   for(let j=0;j<Math.round(p*5);j++){
    const x=154+(j%2),y=70-j*2;
    r(x-5,y,10,2,brass);r(x-4,y-1,8,2,gold);r(x-3,y-1,3,1,cream)
   }
   if(report.bonus||report.offer)glint(161,54,Math.round(p*3))
  }else{
   const x=promotion||lineup?39:18;
   oval(x,70,8,2,'#351925');g.save();g.translate(x,70);g.scale(2,2.8);bottle(0,0,2);g.restore();
   r(x-2,39,5,5,'#ab3140');r(x-2,39,5,1,gold);r(x-4,56,10,7,'#ebc985');r(x-2,58,6,2,'#a63043');
   r(actor-11,63,22,11,night);r(actor-10,63,20,10,'#932d36');r(actor-9,64,18,8,'#4e1930');
   drawOpener(actor,67,outfit.tool,true)
  }
  lights(manager?74:lineup?201:promotion?186:77,t)
 }
 function award(t,p){
  const y=38+Math.round(4*(1-p));
  glow(116,y,35);
  r(107,y-10,19,24,night);r(108,y-9,17,22,brass);r(109,y-8,15,20,cream);
  r(111,y-6,11,1,wood);r(111,y-3,11,1,wood);r(111,y,7,1,wood);
  for(let i=0;i<2;i++)r(113+i*5,y+8,3,9,'#b82e42');
  oval(117,y+7,5,5,'#a1562d');oval(117,y+6,4,4,gold);r(116,y+4,2,5,cream);r(115,y+5,4,2,cream);
  for(let i=0;i<level;i++){
   const x=116+14*i-7*(level-1);
   if(p<(i+1)*.2)continue;
   r(x-1,9,3,8,gold);r(x-5,12,11,2,gold);r(x-3,14,7,2,gold);
   r(x-3,16,2,3,gold);r(x+2,16,2,3,gold);r(x-1,11,1,4,cream);glow(x,12,13)
  }
  for(const x of [54,99,134,177])glint(x,x%2?34:22,Math.round(2*p+Math.sin(8*t+x)*p))
 }
 // A station clock and rail of waiting order slips for a busy service.
 function tickets(){
  r(99,3,33,3,night);r(99,3,33,1,brass);
  for(let n=0;n<4;n++){
   const x=100+8*n;
   r(x,5,7,9+n%2*3,night);r(x,5,6,8+n%2*3,cream);
   r(x+1,6,4,1,n%2?'#a0324c':'#2a6c63');r(x+1,9,3,1,'#8c655a');r(x+1,11,4,1,'#8c655a')
  }
 }
 function clockFace(){
  oval(115,71,14,2,night);r(104,68,23,3,brass);r(105,68,21,1,gold);
  r(112,43,7,4,brass);r(112,43,7,1,light);
  oval(115,57,12,12,night);oval(115,57,11,11,brass);oval(115,56,10,10,gold);
  oval(115,57,9,9,night);oval(115,57,8,8,cream);
  for(const a of [-1,1]){r(114+7*a,56,3,2,wood);r(114,56+7*a,2,2,wood)}
  r(115,51,1,7,night);
  for(let i=0;i<5;i++)r(114-i,57+i,2,2,'#9d2735');
  r(114,56,3,3,brass);r(114,56,1,1,cream);glint(108,49,2)
 }
 let prev=-1;
 function draw(now){
  if(!canvas.isConnected||!box.open)return;
  const t=still?2:(now-start)*.001,p=1-(1-clamp(t/1.1))**3;
  if(t<1.55)requestAnimationFrame(draw);
  if(t-prev<.04&&t<1.55)return;
  prev=t;
  const prior=g;g=canvas.getContext('2d');g.save();
  try{
   g.imageSmoothingEnabled=false;g.drawImage(guestPortrait.backdrop(level),-92,0);
   r(0,0,232,78,manager?'rgba(9,8,30,'+(.08+.36*p)+')':'#130b241f');
   if(promotion||lineup)managerPortrait(154,t);
   if(manager)managerPortrait(actor,t);else drawSommelier(actor,outfit);
   counter(t,p);
   if(lineup){
    // The manager's booking ledger, a black pen and the brass service bell.
    for(const x of [134,167]){r(x,57,8,6,ivory);r(x,62,8,3,ink);r(x+1,62,6,2,guestPalette([17,23,29,11][level]).skin)}
    r(136,63,35,12,ink);r(137,62,33,12,'#91433a');r(139,61,29,12,cream);
    r(152,61,2,12,'#c2875f');
    for(let i=0;i<3;i++){
     r(141,63+3*i,8,1,'#834b56');r(155,63+3*i,10-i*2,1,'#834b56');r(156,64+i*3,5,1,'#c7854c')
    }
    for(let i=0;i<12;i++)r(166+i,71-i,2,2,i>2?night:gold);
    if(rush)tickets();
    if(flight){
     // A walnut tasting paddle and three sample pours on the counter.
     r(97,69,36,3,ink);r(98,69,34,2,brass);r(99,69,32,1,light);
     for(const [i,x] of [103,115,127].entries()){
      r(x-4,52,9,8,ink);r(x-3,53,7,6,ivory);
      r(x-3,55,7,4,['#ffce5b','#ef9844','#a52442'][i]);r(x-2,54,1,3,cream);
      r(x-2,59,5,2,ivory);r(x-1,60,2,7,ivory);r(x-3,67,7,2,cream)
     }
     glint(106,53,Math.round(2*p))
    }
    else if(inspection){
     // A leather dining guide, gilt page edges, ribbon and gold wine glass.
     oval(111,70,13,2,night);
     r(100,45,23,26,ink);r(101,45,21,25,'#6c253b');r(102,66,20,3,light);
     r(101,44,21,23,gold);r(102,45,19,21,'#91243b');r(103,45,2,21,'#531d35');
     r(106,47,14,1,brass);r(106,63,14,1,brass);
     r(109,50,8,6,gold);r(110,51,6,2,'#851735');r(110,56,6,1,gold);
     r(112,57,2,4,gold);r(110,60,6,1,light);
     r(115,67,4,6,'#c53136');r(116,72,2,1,wood);
     glint(118,48,still?1:Math.round(1+Math.sin(t*3)))
    }
    else if(wines.length){
     wines.forEach((id,i)=>{
      const x=110+(i-(wines.length-1)/2)*12;
      oval(x,70,7,2,'#351925');g.save();g.translate(x,70);g.scale(2,2);bottle(0,0,cellar[id].color?1:2);g.restore()
     });
     glint(110,47,still?1:Math.round(1+Math.sin(4*t)))
    }
    else if(event)banquetArt.meeting(event,t);
    else if(pairing){
     // Preview an actual main course beside the manager's ledger.
     oval(109,69,13,4,night);
     g.drawImage(dishSprite(pairingNight.menu()[1][0][0]),97,53,24,18);
     r(122,51,11,9,ink);r(123,52,9,7,ivory);r(123,55,9,4,'#922342');
     r(124,53,2,4,cream);r(124,59,7,2,ivory);r(127,60,2,9,ivory);r(124,68,8,2,cream);
     glint(130,52,Math.round(2*p))
    }
    else if(rush&&!serviceNight.plan())clockFace();
    else{
     oval(115,71,12,2,night);r(105,69,21,2,brass);oval(115,66,8,5,brass);
     oval(114,65,7,5,gold);r(109,63,2,4,cream);r(113,58,4,3,brass);r(113,58,4,1,cream);
     r(105,68,21,2,light);r(106,68,9,1,cream);glint(109,62,Math.round(2*p))
    }
   }
   if(promotion)award(t,p)
  }finally{g.restore();g=prior}
  if(report){
   rep.textContent=String(Math.round(report.rep-(1-p)*(report.change||0)));
   pay.textContent=cash(Math.round(report.total*p))
  }
 }
 draw(start)
}
;
/* cellar-art.js */
// Small, static pixel paintings. A slot and its touch target share coordinates.
const cellarArt=(()=>{
 const W=192,H=236,ink='#130e20',cream='#fff2b0',gold='#ffcc68';
 const glass=[
  ['#0d2022','#153835','#286053','#4e8a6a','#b4e2a5'],
  ['#172222','#283825','#526330','#96a538','#daec82'],
  ['#28201c','#51351b','#95501b','#cb8a26','#ffdf83'],
  ['#101429','#152a35','#15505c','#3f8e91','#a3dce3'],
  ['#171022','#321324','#5c2131','#942c43','#e2827c'],
  ['#141424','#211e35','#34304e','#5b5275','#b9aadb']
 ];
 const foil=[
  ['#822234','#d63545','#ff9282'],['#9f5726','#f5ab35','#fff0aa'],
  ['#343055','#6757ac','#ceabff'],['#114038','#318b70','#a4e49a'],
  ['#19487c','#337ac5','#9cecfc'],['#7a3252','#c75677','#ffc6b6'],
  ['#433d50','#a0a0ad','#ffffff'],['#30232b','#644333','#dfa466']
 ];
 const labels=[
  ['#fbebba','#e1b678','#842337'],['#fffcdd','#e1ceb0','#395779'],
  ['#702239','#491527','#ffd879'],['#193950','#15223b','#ffe4a1'],
  ['#ffe498','#cc9053','#704128'],['#eadbd6','#c3a69d','#824461'],
  ['#145456','#143339','#ffcf72'],['#ffefce','#e3c58b','#3d6247']
 ];
 const sprites=new Map();
 function canvas(w,h){
  const c=document.createElement('canvas');c.width=w;c.height=h;return c
 }
 function paint(c){
  const ctx=c.getContext('2d');ctx.imageSmoothingEnabled=false;
  const r=(x,y,w,h,color)=>{ctx.fillStyle=color;ctx.fillRect(x,y,w,h)};
  function halo(x,y,radius,color){
   const g=ctx.createRadialGradient(x,y,0,x,y,radius);
   g.addColorStop(0,color);g.addColorStop(1,color.slice(0,7)+'00');
   r(x-radius,y-radius,2*radius,2*radius,g)
  }
  function disc(x,y,radius,color){
   for(let j=-radius;j<=radius;j++){
    const dx=Math.round(Math.sqrt(radius*radius-j*j));r(x-dx,y+j,dx*2+1,1,color)
   }
  }
  function stamp(x,y,rows,colors){
   rows.forEach((row,j)=>{for(let i=0;i<row.length;i++)if(colors[row[i]])r(x+i,y+j,1,1,colors[row[i]])})
  }
  return {ctx,r,halo,disc,stamp}
 }
 function bottle(w){
  if(sprites.has(w.id))return sprites.get(w.id);
  const c=canvas(20,44),{r,stamp}=paint(c),n=w.id;
  const tall=[7,8,11,12,16,17].includes(n),round=[0,1,2,3,4,5,6,25,26,27,35,36,37,38,39,42,43,44,59].includes(n);
  const green=n<18?[1,1,0,2,0,1,2,1,3,1,0,3,2,0,1,0,1,2][n]:[4,0,5,0,3,5,4][n%7];
  const [dark,base,mid,light,hi]=glass[green];
  const [deep,cap,spot]=foil[w.estate?[0,5,2,0,1,0,6,1][n-52]:(n*3+Math.floor(n/7))%8];
  const [paper,shadow,print]=labels[w.estate?[4,1,6,0,3,7,2,1][n-52]:(n*5+Math.floor(n/3))%8];
  const dy=tall?0:round?2:n%3+1;
  // Shoulders, curved sides, reflected light and the punt.
  for(let y=dy+4;y<43;y++){
   const spread=tall?Math.min(7,3+Math.floor(Math.max(0,y-12)/3)):
    round?Math.min(9,3+Math.floor(Math.max(0,y-10)/2)):y<14?3:y<15?5:y<17?7:8;
   const a=spread-Number(y===42),x=10-a;
   r(x,y,2*a,1,ink);r(x+1,y,2*a-2,1,dark);r(x+1,y,2*a-4,1,base);
   r(x+1,y,1,1,mid);r(8+a,y,1,1,mid);
   if(y<38&&y%19!==0)r(x+2,y,1,1,light);
   if(y<21&&y>14)r(x+3,y,1,1,hi)
  }
  r(6,43,8,1,ink);r(5,40,10,1,mid);r(7,40,6,1,dark);r(4,39,2,1,light);
  r(6,dy,8,3,ink);r(7,dy+1,6,8,deep);r(7,dy+1,4,7,cap);r(8,dy+1,1,6,spot);
  r(7,dy+2,6,1,deep);r(7,dy,6,1,spot);r(7,dy+7,6,1,w.estate?gold:spot);
  if(w.estate||n%3===0){r(7,dy+9,6,2,deep);r(8,dy+9,4,1,gold)}
  const x=tall?4:round?2:3,y=tall?25:22+(n%2),width=20-2*x,h=tall?12:14;
  r(x,y,width,h,shadow);r(x+1,y,width-3,h-1,paper);r(x+1,y+1,1,h-2,'#ffffff42');
  if(n%3!==1||w.estate){r(x+1,y,width-2,1,print);r(x+1,y+h-1,width-2,1,print)}
  const motif=[
   ['...x...','..xxx..','.xxxxx.','...x...','..xxx..'],
   ['xx...xx','xxxxxxx','xx.x.xx','xxxxxxx','x.xxx.x'],
   ['..xxx..','.x..x..','xx.xx.x','.xxxxx.','..xxx..'],
   ['.x.x.x.','xxxxxxx','.xxxxx.','..xxx..','...x...'],
   ['..x.x..','xxxxxxx','xx.x.xx','.xxxxx.','..xxx..'],
   ['...x...','..x.x..','.x.x.x.','x.xxx.x','xxxxxxx'],
   ['...x...','x..x..x','xxxxxxx','.xxxxx.','.xxxxx.'],
   ['.xxxxx.','x.....x','x.xxx.x','x.....x','.xxxxx.']
  ][n%8];
  stamp(6,y+2,motif,{x:print});
  r(5,y+8,10,1,print);r(7,y+10,6,1,print);
  if(h>12)r(8,y+12,4,1,n%2?cap:print);
  if(w.estate){
   r(5,19,10,2,deep);r(6,19,8,1,gold);r(8,18,4,4,gold);r(9,19,2,2,deep)
  }
  sprites.set(n,c);return c
 }
 // Wood shadow, body, bevel, light, metal, lining, stone, glint.
 const themes=[
  ['#351a21','#673222','#9f502c','#d38343','#f4b967','#502433','#534054','#ffcb73'],
  ['#241722','#41212b','#753c33','#ab6851','#de9d65','#143e3e','#344554','#86ffd2'],
  ['#381322','#681b2c','#a23644','#cd5350','#ffbc72','#48192f','#604055','#ff9a86'],
  ['#10112a','#212444','#353e6b','#526ca3','#a7d8ee','#202352','#36375c','#86e3ff'],
  ['#361225','#58172a','#963224','#d77d2a','#ffdc79','#571a34','#50314d','#ffca59']
 ];
 function painter(c,id){
  const {ctx,r,halo,disc,stamp}=paint(c);
  const [shade,wood,rim,bevel,metal,velvet,stone,fire]=themes[id];
  let seed=9103+id;
  function roll(n){seed=(seed*16807)%2147483647;return seed%n|0}
  function jewel(x,y,c=metal){
   r(x-1,y-2,3,5,c);r(x-2,y-1,5,3,c);r(x,y,1,1,cream)
  }
  function beam(x,y,w,h){
   r(x-1,y,w+2,h+1,ink);r(x,y,w,h,shade);r(x,y,w,h-2,wood);
   r(x,y,w,1,bevel);r(x,y+1,w,1,rim);
   for(let j=0;j<w/5;j++)r(x+roll(w-10),y+2+roll(Math.max(h-4,1)),3+roll(8),1,j%2?rim:shade)
  }
  function wall(h){
   r(0,0,W,h,ink);
   for(let y=0;y<h;y+=9)for(let x=-roll(17);x<W;){
    const w=12+roll(15);
    r(x,y,w-1,8,stone);r(x,y,w-1,1,'#d0a79144');r(x+1,y+2,w-3,5,roll(2)?'#130d2744':'#84607136');
    r(x+roll(7),y+2+roll(4),3+roll(3),1,'#12132840');r(x,y+7,w-1,1,'#1c102863');
    x+=w
   }
   r(0,0,W,h,'#100b1d58')
  }
  function lamp(x,y){
   r(x-1,0,2,y,ink);
   for(let j=2;j<y;j+=4)r(x,j,1,2,metal);
   r(x-3,y,6,4,ink);r(x-5,y+2,10,11,ink);r(x-6,y+3,12,1,metal);
   r(x-4,y+4,8,8,fire);r(x-2,y+5,4,7,'#fffdaa');r(x-1,y+6,2,5,'#ffffff');
   r(x-4,y+13,8,2,wood);r(x-1,y+14,2,2,metal);
   halo(x,y+8,30,fire+'52');halo(x,y+8,12,fire+'70')
  }
  function vine(x,y,dir,length){
   const leaf=id===3?'#6098af':id===4?'#e6aa45':'#57915d';
   for(let j=0;j<length;j++){
    x+=dir*(j%6===1?1:j%6===4?-1:0);
    r(x,y+j,1,1,'#374d3d');
    if(j%3===0){
     const dx=(j%2?1:-1)*dir,px=x+(dx>0?1:-4);
     r(px,y+j,4,3,'#24443f');r(px+1,y+j,3,2,leaf);r(px+2,y+j,1,1,metal);
     if(j%12===3){disc(x+3*dx,y+j+3,2,id===2?'#cf305a':'#743765');r(x+3*dx-1,y+j+2,2,1,'#f799a0')}
    }
   }
  }
  function seal(x,y){
   disc(x,y,11,ink);disc(x,y,10,rim);disc(x,y,9,metal);disc(x,y,8,velvet);
   if(id===3){disc(x,y,6,metal);disc(x+3,y-2,5,velvet);jewel(x+3,y+2)}
   else if(id===4){
    stamp(x-6,y-5,['......w......','w....www....w','ww..wwwww..ww','www.wwwww.www','wwwwwwwwwwwww','.wwwwrrrwwww.','.wwwwwrwwwww.','.wwwwwwwwwww.','..wwwwwwwww..','..ccccccccc..'],{w:gold,c:cream,r:'#df3851'})
   }else if(id===2){
    for(let i=0;i<5;i++)disc(x+Math.round(4*Math.cos(i*1.257)),y+Math.round(4*Math.sin(i*1.257)),3,'#d04659');
    disc(x,y,4,'#913346');jewel(x,y,cream)
   }else{
    r(x-1,y-6,2,5,metal);r(x,y-5,5,2,'#8bcb83');
    for(const [dx,dy] of [[-4,-2],[0,-2],[4,-2],[-2,1],[2,1],[0,4]]){
     disc(x+dx,y+dy,2,id===1?'#4ed4aa':'#cb7fb3');r(x+dx-1,y+dy-1,1,1,cream)
    }
   }
   r(x-5,y-9,4,1,cream)
  }
  function barrel(x,y){
   disc(x,y,16,ink);disc(x,y,15,'#9d5836');disc(x,y,14,'#442632');disc(x,y,13,'#ac643b');
   disc(x,y,12,'#68372f');disc(x,y,10,'#8e4932');
   for(let j=-8;j<=8;j+=4){
    const half=Math.round(Math.sqrt(100-j*j));r(x+j,y-half,1,half*2,'#502a2e');r(x+j+1,y-half,1,half*2,'#bc7341')
   }
   disc(x,y+3,3,ink);r(x-1,y+1,3,2,gold);r(x,y+3,2,5,'#b57339')
  }
  function candle(x,y){
   r(x-4,y,9,2,rim);r(x-2,y-9,5,9,'#d79553');r(x-2,y-10,4,8,cream);
   r(x,y-12,1,3,ink);disc(x,y-14,2,fire);r(x,y-17,1,5,cream);halo(x,y-14,16,fire+'81')
  }
  function grapes(x,y){
   r(x-6,y,14,3,'#2b1c2a');r(x,y-7,6,4,'#4e8155');r(x+2,y-8,4,1,'#8abd65');
   for(let j=0;j<3;j++)for(let i=0;i<4-j;i++){
    const a=x-6+i*4+j*2,b=y-j*3;
    disc(a,b,2,'#4c214a');r(a-1,b-1,3,2,'#97417c');r(a-1,b-1,1,1,'#f898ab')
   }
  }
  return {ctx,r,disc,halo,wall,beam,jewel,seal,lamp,vine,barrel,candle,grapes,roll,shade,wood,rim,bevel,metal,velvet,fire}
 }
 const slot=i=>({x:32+32*(i%4),y:44+51*Math.floor(i/4),w:32,h:47});
 let background;
 function cabinet(id){
  if(background?.id===id)return background.c;
  const c=canvas(W,H);
  const {r,halo,wall,beam,jewel,seal,lamp,vine,barrel,candle,grapes,roll,shade,wood,rim,bevel,metal,velvet,fire}=painter(c,id);
  wall(H);
  // Stone vault, checked floor and the inside of the cabinet.
  for(let x=0;x<W;x++){
   const y=5+Math.floor((x-96)**2/118);
   r(x,y,1,8,ink);r(x,y+1,1,5,x%10?'#674654':ink);r(x,y+5,1,1,bevel)
  }
  for(let y=196;y<H;y++){
   const w=11+Math.floor((y-196)/3),j=Math.floor((y-196)/7);
   for(let i=-10;i<=10;i++)r(96+i*w,y,w-1,1,(i+j)%2?'#573643':'#342038')
  }
  r(16,35,160,179,'#0c081896');r(23,195,146,21,'#100a1fb3');
  r(28,41,136,158,ink);
  for(let j=0;j<3;j++){
   const y=slot(4*j).y;
   r(31,y,130,46,velvet);
   for(let x=32;x<160;x+=8){
    r(x,y,1,45,'#140e1e7a');r(x+1,y,1,45,'#ffe1be0b');
    if(roll(3)===0)r(x+3,y+roll(20),1,14,'#05071b2d')
   }
   r(31,y,130,9,'#0c061a55');r(31,y,130,3,'#0c061a66');
   for(let i=0;i<4;i++){
    const x=slot(j*4+i).x+16;
    halo(x,y+32,27,fire+'2c');
    if(id>=2){
     r(x-12,y+8,1,32,rim);r(x+11,y+8,1,32,rim);
     for(let k=0;k<4;k++){
      r(x-12+k*2,y+8-k*2,2,2,bevel);r(x+10-k*2,y+8-k*2,2,2,bevel)
     }
     r(x-4,y+2,8,1,bevel)
    }
    r(x-11,y+43,22,2,'#10071b8c');r(x-10,y+45,20,1,bevel)
   }
   beam(28,y+46,136,6);
   for(let i=0;i<4;i++){
    const x=slot(j*4+i).x+16;
    r(x-6,y+47,12,3,shade);r(x-5,y+47,10,2,metal);r(x-4,y+47,3,1,cream)
   }
  }
  for(const x of [21,161]){
   r(x-1,37,12,166,ink);r(x,39,10,161,wood);r(x,40,2,159,rim);
   r(x+2,40,1,160,bevel);r(x+4,40,4,161,shade);r(x+5,40,1,161,rim);
   if(id===4)r(x+7,38,1,165,metal);
   for(const y of [42,93,144,195]){
    r(x-2,y-4,14,8,shade);r(x-2,y-4,14,1,metal);r(x-2,y+3,14,1,bevel);
    jewel(x+5,y)
   }
  }
  beam(19,199,154,9);beam(16,206,160,6);
  for(const x of [24,156]){r(x,211,12,5,shade);r(x,211,12,2,rim);r(x+2,214,9,1,metal)}
  r(47,201,98,1,bevel);jewel(96,202);
  // A different carved lintel on each rack.
  for(let x=20;x<172;x++){
   const y=14+Math.floor((x-96)**2/310);
   r(x,y,1,39-y,shade);r(x,y+2,1,36-y,wood);r(x,y+1,1,1,metal);r(x,y+4,1,1,rim)
  }
  beam(18,34,156,8);r(26,36,140,1,metal);
  for(const side of [-1,1]){
   for(let k=0;k<21;k++){
    const x=96+side*(12+2*k),y=25+Math.floor(k/4);
    r(x,y,2,1,bevel);
    if(k%3===0){r(x,y-2,2,2,metal);r(x+side*2,y-3,2,1,metal)}
   }
   jewel(96+side*60,30);
   const x=side===1?181:11;
   lamp(x,24);vine(x-side*8,3,side,19);vine(x-side*6,43,side,id===1?61:36);
   if(id>=2)vine(x-side*7,115,side,42);
   halo(x,152,38,fire+'22');
   barrel(x-side*3,215)
  }
  halo(96,25,45,fire+'29');seal(96,24);
  candle(9,202);candle(185,202);
  grapes(34,227);grapes(47,230);grapes(166,231);
  r(132,226,23,2,ink);r(133,226,21,1,metal);candle(141,225);candle(150,227);
  background={id,c};return c
 }
 function rack(c,id,items,highlight=-1,owned=true){
  if(!c?.getContext)return;
  const {ctx,halo,r}=paint(c);
  ctx.drawImage(cabinet(id),0,0);
  items.forEach((w,i)=>{
   const {x,y}=slot(i);
   if(!w){
    if(owned){
     // A quiet brass inlay indicates that every empty space is tappable.
     r(x+12,y+28,9,1,'#ffdf9980');r(x+16,y+24,1,9,'#ffdf9980')
    }
    return
   }
   if(i===highlight){
    halo(x+16,y+23,26,'#ffc85f6a');
    for(const [a,b] of [[x+5,y+10],[x+26,y+23],[x+23,y+4]]){
     r(a-1,b,3,1,gold);r(a,b-2,1,5,cream)
    }
   }
   ctx.drawImage(bottle(w),x+6,y+1)
  });
  if(items.every(Boolean)){
   for(const side of [-1,1]){
    const x=96+side*62;
    r(x-7,35,15,2,gold);
    r(x-1,30,3,9,'#ffdd77');r(x-4,33,9,3,gold);
    r(x,30,1,9,cream);r(x-4,34,9,1,cream);halo(x,34,9,'#ffbc4450')
   }
  }
 }
 function portrait(c,id,w){
  if(!c?.getContext)return;
  const {ctx,r,halo,wall,beam,jewel,lamp,vine,candle,grapes,shade,wood,metal,fire}=painter(c,id);
  wall(136);
  for(let x=30;x<162;x++){
   const y=Math.floor((x-96)**2/68)-15;
   r(x,y,1,130,shade);r(x,y+1,1,123,metal);r(x,y+4,1,126,wood);r(x,y+7,1,125,ink)
  }
  for(const x of [26,156]){
   r(x,51,10,73,wood);r(x+1,51,2,70,metal);r(x+7,51,1,70,metal);
   for(const y of [47,110]){beam(x-3,y,16,8);jewel(x+5,y+3)}
  }
  lamp(16,27);lamp(176,27);vine(38,0,1,32);vine(154,0,-1,35);
  halo(96,52,83,fire+'77');halo(96,86,51,fire+'59');
  beam(0,116,192,20);beam(52,108,88,10);r(58,109,76,1,metal);jewel(96,114);
  candle(44,115);candle(151,114);grapes(47,124);grapes(145,122);
  ctx.drawImage(bottle(w),72,2,48,106)
 }
 function small(c,items){
  if(!c?.getContext)return;
  const {ctx}=paint(c);
  items.forEach((w,i)=>ctx.drawImage(bottle(w),i*14,0))
 }
 return {W,H,slot,rack,portrait,small,release(){background=null;sprites.clear()}}
})();
;
/* personal-cellar.js */
// Permanent, decorative purchases. No effect on the service cellar, study
// inventory or real tasting notes. Catalog IDs are stable save identifiers.
const personalCellar=(()=>{
 const size=12;
 const racks=[
  ['Oak',0],['Walnut',750],['Rosewood',2500],['Midnight',7500],['Grand Reserve',20000]
 ].map(([name,price],id)=>({id,name,price}));
 // In-game prices and showcase vintages, in house-list order.
 const prices=[
  55,65,350,95,145,115,50,75,80,45,60,70,120,85,95,50,35,40,
  60,75,110,125,290,175,85,45,240,130,90,380,210,140,110,225,185,320,
  135,170,95,125,260,90,310,150,85,165,130,105,75,150,95,80
 ];
 const years=[
  2023,2022,2020,2021,2021,2022,2023,2020,2021,2023,2022,2021,2019,2022,2021,2023,2023,2022,
  2020,2019,2016,2018,2018,2019,2020,2022,2016,2019,2020,2015,2016,2019,2018,2016,2018,2019,
  2021,2019,2020,2021,2016,2019,2017,2020,2021,2018,2019,2020,2018,2011,2019,2020
 ];
 const catalog=prices.map((price,id)=>{
  const {label,grape,country,color}=cellar[id], [name,...region]=label.split(', ');
  return {id,price,year:years[id],name,place:region.join(', '),country,grape,color}
 });
 // These display editions are exclusive to the personal collection.
 for(const [name,place,year,price] of [
  ['Château Lynch-Bages','Pauillac',2010,450],
  ['Château Haut-Brion','Pessac-Léognan',2005,1100],
  ['Château Mouton Rothschild','Pauillac',2000,1350],
  ['Château Margaux','Margaux',2015,1500],
  ['Château Latour','Pauillac',2009,1800],
  ['Château Lafite Rothschild','Pauillac',1982,3500],
  ['Pétrus','Pomerol',1990,7500],
  ['Romanée-Conti','Vosne-Romanée',2005,25000]
 ])catalog.push({id:catalog.length,name,place,year,price,country:'France',color:1,estate:true});
 const groups=[
  ['Fresh whites',[0,9,10,15]],
  ['Chardonnay',[1,2,3,4,5,6]],
  ['Aromatic whites',[7,8,11,12,16,17]],
  ['Loire Valley',[13,14,18,19]],
  ['Bordeaux & California',[20,21,22,23,24,29,30,31,32]],
  ['Pinot Noir & Gamay',[25,35,36,37,38,39]],
  ['Italy & Spain',[33,34,40,41,48,49]],
  ['Rhône & Australia',[26,27,42,43,44,45,46,47]],
  ['Malbec & Zinfandel',[28,50,51]],
  ['Great estates',[52,53,54,55,56,57,58,59]]
 ].map(([name,ids],index)=>({name,ids,index}));
 for(const group of groups)for(const id of group.ids)catalog[id].group=group.index;
 const byPrice=catalog.slice().sort((a,b)=>a.price-b.price||a.id-b.id);
 const empty={racks:{},bottles:{}},cache=new WeakMap();
 function summarize(state=s){
  const data=state.privateCellar??empty;
  if(cache.has(data))return cache.get(data);
  const positions=Array(catalog.length).fill(null),open=new Set([0]),owned=new Map();
  let spent=0,valid=!!data&&typeof data==='object'&&!!data.racks&&!!data.bottles;
  const payment=n=>Number.isSafeInteger(n)&&n>0&&n<=1000000;
  for(const [key,cost] of Object.entries(data.racks||{})){
   const rack=racks[key];
   if(!rack?.price||!payment(cost)){valid=false;continue}
   spent+=cost;open.add(rack.id)
  }
  for(const [key,entry] of Object.entries(data.bottles||{})){
   const wine=catalog[key],slot=entry?.slot;
   if(!Number.isInteger(wine?.id)||!payment(entry?.paid)||!Number.isInteger(slot)||
      !open.has(Math.floor(slot/size))||positions[slot]!==null){valid=false;continue}
   spent+=entry.paid;positions[slot]=wine.id;owned.set(wine.id,slot)
  }
  const counts=groups.map(g=>g.ids.filter(id=>owned.has(id)).length);
  const sets=groups.filter(g=>counts[g.index]===g.ids.length).length;
  const result={data,valid,spent,open,positions,owned,counts,sets,count:owned.size};
  // Every change replaces the ledger. Counting it once also keeps trophy
  // checks off the hot path during a shift.
  if(valid)cache.set(data,result);
  return result
 }
 function firstSpace(book,preferred){
  const base=preferred*size;
  if(book.open.has(preferred)){
   const index=book.positions.slice(base,base+size).indexOf(null);
   if(index>=0)return base+index
  }
  return book.positions.findIndex((id,i)=>id===null&&book.open.has(Math.floor(i/size)))
 }
 let visit;
 function commit(book,next){
  if(!visit||visit.owner!==s||s.free||savedService||!careerExists||unreadable||storageWarning||
    book!==summarize()||!book.valid||!diskCareer||read('lastPourV3')!==diskCareer)
   return 'Save unavailable or changed. Nothing was charged.';
  const snapshot={...s,privateCellar:next};
  if(!inLobby&&s.floor)snapshot.position=servicePosition();
  const raw=encodeCareer(snapshot);
  if(!storeValue('lastPourV3',raw))return 'Couldn’t save. Check device storage. Nothing was charged.';
  diskCareer=raw;s.privateCellar=next;
  if(snapshot.position)s.position=snapshot.position;
  return ''
 }
 function purchase(order){
  const book=summarize(),{kind,id,price,slot}=order;
  const item=kind==='rack'?racks[id]:catalog[id];
  if(!item||item.price!==price||!price||book!==order.book)return 'Your selection changed. Please try again.';
  if(!careerExists||price>wardrobeBalance())return 'You need more Career pay.';
  const data=book.data;
  if(kind==='rack'){
   if(book.open.has(id))return 'This rack is already yours.';
   return commit(book,{...data,racks:{...data.racks,[id]:price},last:id})
  }
  if(kind!=='bottle'||book.owned.has(id)||!Number.isInteger(slot)||!book.open.has(Math.floor(slot/size))||book.positions[slot]!==null)
   return 'Choose another open space.';
  return commit(book,{...data,bottles:{...data.bottles,[id]:{slot,paid:price}},last:Math.floor(slot/size)})
 }
 function swap(id,slot){
  const book=summarize(),from=book.owned.get(id);
  if(from===undefined||!Number.isInteger(slot)||!book.open.has(Math.floor(slot/size)))return 'Choose a space on a rack you own.';
  if(from===slot)return '';
  const other=book.positions[slot],bottles={...book.data.bottles};
  bottles[id]={...bottles[id],slot};
  if(other!==null)bottles[other]={...bottles[other],slot:from};
  return commit(book,{...book.data,bottles,last:Math.floor(slot/size)})
 }
 const button=(txt,method,css='',attrs='')=>'<button type="button" class="'+css+'" '+attrs+' onclick="personalCellar.'+method+'">'+txt+'</button>';
 const shopButton=()=>button('Wine shop','shop()','primary');
 const setsButton=()=>button('Collections','sets()','cellarSets');
 const lock='<svg viewBox="0 0 12 14" width="14" height="16" fill="currentColor" aria-hidden="true"><path d="M2 6V4a4 4 0 0 1 8 0v2h1v7H1V6zm2 0h4V4a2 2 0 1 0-4 0z" fill-rule="evenodd"/></svg>';
 const wallet=()=>'<span class="cellarWallet" aria-label="Available '+cash(wardrobeBalance())+'"><i aria-hidden="true"></i>'+cash(wardrobeBalance())+'</span>';
 function page(title,body,actions,back,label,tools='',view='cellarList'){
  visit.order=null;
  folio(title,body,actions,back,label,view,tools);
  box.querySelector('.folioTop').insertAdjacentHTML('beforeend',wallet())
 }
 function release(){visit=null;cellarArt.release()}
 function leave(){
  const back=visit.back;
  release();back()
 }
 function open(back){
  if(s.free||savedService)return;
  const book=summarize();
  visit={owner:s,back,rack:book.open.has(book.data.last)?book.data.last:0,choice:null,move:null,filter:0,scroll:{}};
  rack(visit.rack)
 }
 function artwork(index,book,interactive){
  const cells=book.positions.slice(index*size,index*size+size);
  const targets=interactive?cells.map((id,i)=>{
   const {x,y,w,h}=cellarArt.slot(i),slot=index*size+i,wine=catalog[id];
   const desc=wine?wine.year+' '+wine.name+', '+wine.place:'Empty space '+(i+1);
   const label=visit.move!==null?(wine?'Swap with ':'Move to ')+desc:wine?desc:'Shop for space '+(i+1);
   const style='left:'+x*100/cellarArt.W+'%;top:'+y*100/cellarArt.H+'%;width:'+w*100/cellarArt.W+'%;height:'+h*100/cellarArt.H+'%';
   return button('','place('+slot+')','bottleSpace','style="'+style+'" aria-label="'+label+'"')
  }).join(''):'';
  return '<div class="cellarPainting"><div class="rackInterior"><canvas id="rackArt" width="192" height="236" aria-hidden="true"></canvas>'+targets+'</div></div>'
 }
 function drawRack(index,book,focus){
  const items=book.positions.slice(index*size,index*size+size).map(id=>catalog[id]);
  cellarArt.rack($('rackArt'),index,items,focus===undefined?-1:focus%size,book.open.has(index))
 }
 function rack(index=visit.rack,message='',focus){
  const book=summarize(),moving=visit.move!==null,owned=book.open.has(index),r=racks[index];
  if(!r||moving&&!owned)return;
  visit.rack=index;visit.choice=null;
  const qty=book.positions.slice(index*size,index*size+size).filter(id=>id!==null).length;
  const controls='<div class="cellarSwitcher" role="group" aria-label="Racks">'+racks.map(a=>{
   const locked=!book.open.has(a.id);
   return button((locked?lock:'')+(a.id+1),'rack('+a.id+')','','aria-label="Rack '+(a.id+1)+', '+a.name+(locked?', '+cash(a.price):'')+'" aria-pressed="'+(index===a.id)+'"'+(moving&&locked?' disabled':''))
  }).join('')+'</div>';
  const hint=!book.valid?'Your saved collection couldn’t be read.':moving?'Tap an empty space or swap with another bottle.':
   !owned?'Add 12 permanent spaces for '+cash(r.price)+'.':
   !careerExists||!s.record?.earned?'Earn Career pay to buy bottles.':
   !qty?'Tap an empty space to shop for wine.':book.count===catalog.length?'Complete collection · All 60 bottles':
   qty===size?'Rack full. Tap a bottle to move it.':'Tap a bottle to inspect it or move it.';
  const status='<div class="rackInfo" role="status"><div><b>'+r.name+' rack</b><span>'+(owned?qty+' / 12 bottles':'Preview')+'</span></div>'+
   '<p>'+(message||hint)+'</p></div>';
  const actions=moving?'':book.count===catalog.length?button('Collections','sets()','primary'):
   setsButton()+(owned?shopButton():button('Add rack','reviewRack()','primary'));
  page(moving?'Move bottle':'My cellar',artwork(index,book,owned),actions,moving?cancelMove:leave,moving?'Cancel move':'Profile',status+controls,'myCellar');
  drawRack(index,book,focus)
 }
 function cancelMove(){
  const slot=summarize().owned.get(visit.move);
  visit.move=null;rack(Math.floor(slot/size),'',slot)
 }
 function place(slot){
  if(!visit||box.dataset.page!=='myCellar'||Math.floor(slot/size)!==visit.rack)return;
  const book=summarize(),id=book.positions[slot];
  if(!book.open.has(visit.rack))return;
  if(visit.move!==null){
   const from=visit.move;
   if(id===from)return cancelMove();
   const error=swap(from,slot);
   if(!error)visit.move=null;
   rack(visit.rack,error||(id===null?'Bottle moved.':'Bottles swapped.'),slot);return
  }
  if(id===null){visit.choice=slot;shop();return}
  detail(id,'rack')
 }
 function move(id){
  const slot=summarize().owned.get(id);if(slot===undefined)return;
  visit.move=id;rack(Math.floor(slot/size),'',slot)
 }
 function savePlace(){
  if(visit.list)visit.scroll[visit.list]=box.querySelector('.folioScroll').scrollTop||0
 }
 function listPosition(key){
  visit.list=key;
  const pane=box.querySelector('.folioScroll');
  if(pane)pane.scrollTop=visit.scroll[key]||0
 }
 function wineRow(w,book){
  const owned=book.owned.has(w.id);
  const sub=[w.year,w.place,w.country!==w.place?w.country:null].filter(Boolean).join(' · ');
  return button('<canvas aria-hidden="true" id="label'+w.id+'" width="20" height="44"></canvas>'+
   '<span><b>'+w.name+'</b><small>'+sub+'</small></span><strong>'+(owned?'Owned':cash(w.price))+'</strong>',
   'view('+w.id+')','winePick'+(owned?' inRack':''))
 }
 function drawList(wines){
  for(const w of wines)cellarArt.small($('label'+w.id),[w])
 }
 function shop(filter=visit.filter){
  const book=summarize();
  if(visit.list?.startsWith('shop')&&box.dataset.page==='cellarList')savePlace();
  visit.filter=filter;
  const list=byPrice.filter(w=>!book.owned.has(w.id)&&(!filter||(filter===3?w.estate:!w.estate&&w.color===filter-1)));
  const tabs='<div class="folioTabs" role="group" aria-label="Show available bottles">'+
   ['All','Whites','Reds','Estates'].map((name,i)=>button(name,'shop('+i+')','','aria-pressed="'+(filter===i)+'"')).join('')+'</div>';
  const intro=book.count===catalog.length?'Every bottle is in your cellar.':
   !list.length?'You own every bottle in this group.':
   firstSpace(book,visit.rack)<0?'Your racks are full. Add another rack to buy more bottles.':
   !careerExists||!s.record?.earned?'Earn money in Career to buy bottles.':'Choose a bottle to see it before you buy.';
  const body='<div class="cellarCatalog"><p>'+intro+'</p><div class="cellarRows">'+list.map(w=>wineRow(w,book)).join('')+'</div></div>';
  page('Wine shop',body,setsButton(),()=>rack(),'My cellar',tabs);
  drawList(list);listPosition('shop'+filter)
 }
 function sets(){
  if(box.dataset.page==='cellarList')savePlace();
  const book=summarize();
  const rows=groups.map(({index,name,ids})=>{
   const n=book.counts[index],done=n===ids.length;
   return button('<canvas id="set'+index+'" width="48" height="44" aria-hidden="true"></canvas><span><b>'+name+'</b>'+
    '<i aria-hidden="true"><i style="width:'+n*100/ids.length+'%"></i></i></span><strong>'+(done?'Complete':n+' / '+ids.length)+'</strong>',
    'group('+index+')','winePick setPick'+(done?' inRack':''))
  }).join('');
  page('Collections','<div class="cellarCatalog"><p><b>'+book.count+' / '+catalog.length+' bottles</b> · '+book.sets+' of '+groups.length+' sets complete</p><div class="cellarRows">'+rows+'</div></div>',
   book.count===catalog.length?'':shopButton(),()=>rack(),'My cellar');
  for(const g of groups)cellarArt.small($('set'+g.index),g.ids.slice(0,3).map(id=>catalog[id]));
  listPosition('sets')
 }
 function group(index){
  if(visit.list==='sets')savePlace();
  visit.group=index;
  const book=summarize(),g=groups[index],list=g.ids.map(id=>catalog[id]);
  const title='<h3>'+g.name+'</h3><p>'+book.counts[index]+' of '+list.length+' collected</p>';
  page('Collection','<div class="cellarCatalog">'+title+'<div class="cellarRows">'+list.map(w=>wineRow(w,book)).join('')+'</div></div>',
   button('My cellar','rack()'),sets,'Collections');
  drawList(list);listPosition('set'+index)
 }
 function view(id){
  if(!visit||box.dataset.page!=='cellarList')return;
  savePlace();
  detail(id,visit.list.startsWith('shop')?'shop':'group')
 }
 function ledger(price){
  const balance=wardrobeBalance();
  if(balance<price)return '<div class="cellarPrice">Still to earn <b>'+cash(price-balance)+'</b></div>';
  return '<div class="cellarPrice">Balance after purchase <b>'+cash(balance-price)+'</b></div>'
 }
 function checkout(price){
  return button('Buy · '+cash(price),'buy(event)','primary',(!careerExists||price>wardrobeBalance())?'disabled':'')
 }
 function reviewRack(){
  const id=visit.rack,book=summarize(),item=racks[id];
  if(!item||book.open.has(id))return;
  const text='<div class="cellarReview"><h3>'+item.name+' rack</h3><p>12 permanent bottle spaces</p>'+ledger(item.price)+'</div>';
  page('Add a rack','<div class="rackPreview">'+artwork(id,book,false)+'</div>'+text,checkout(item.price),()=>rack(),'Cancel',errorLine,'cellarReview');
  visit.order={book,kind:'rack',id,price:item.price,time:performance.now()};
  drawRack(id,book)
 }
 const errorLine='<div id="cellarError" role="alert"></div>';
 function detail(id,source){
  const w=catalog[id],book=summarize(),owned=book.owned.has(id);
  const slot=owned?book.owned.get(id):visit.choice!==null&&book.positions[visit.choice]===null?visit.choice:firstSpace(book,visit.rack);
  const index=slot<0?racks.find(a=>!book.open.has(a.id))?.id:Math.floor(slot/size);
  const back=source==='shop'?()=>shop():source==='group'?()=>group(visit.group):()=>rack();
  const place=[w.place,w.country!==w.place?w.country:null].filter(Boolean).join(' · ');
  const location=slot<0?'Your racks are full. Add another rack first.':
   (owned?'On ':'Goes on ')+'rack '+(index+1)+' · '+racks[index].name;
  const body='<canvas id="winePortrait" width="192" height="136" aria-hidden="true"></canvas>'+
   '<div class="cellarReview"><small>'+groups[w.group].name+'</small><h3>'+w.year+' '+w.name+'</h3><p>'+place+'</p>'+
   '<div class="cellarDestination">'+location+'</div>'+
   (owned?'<div class="cellarPrice">Paid <b>'+cash(book.data.bottles[id].paid)+'</b></div>':slot<0?'':ledger(w.price))+'</div>';
  const action=owned?button('Move bottle','move('+id+')','primary'):slot<0?button('View racks','rack('+index+')','primary'):checkout(w.price);
  page(owned?'Your bottle':'Wine shop',body,action,back,'Back',errorLine,'cellarReview');
  if(!owned&&slot>=0)visit.order={book,kind:'bottle',id,slot,price:w.price,time:performance.now()};
  cellarArt.portrait($('winePortrait'),index,w)
 }
 function buy(event){
  const order=visit?.order;
  if(!order||box.dataset.page!=='cellarReview'||(event?.detail&&performance.now()-order.time<300))return;
  const {kind,id,slot,book}=order,wasBottle=kind==='bottle';
  const prior=wasBottle?lifetimeTotals():null;
  const error=purchase(order);
  if(error){$('cellarError').textContent=error;return}
  visit.order=null;
  if(!wasBottle){rack(id,'New rack · 12 empty spaces');return}
  const now=summarize(),achieved={peakBottles:now.count,peakSets:now.sets};
  const awards=[...cellarAwards].map(awardById).filter(d=>!reached(d,prior)&&reached(d,achieved));
  const pin=awards.map(d=>trophyPins.get(d.id)).find(Boolean);
  const set=now.sets>book.sets?groups[catalog[id].group].name+' complete':'';
  const msg=awards.length?'Trophy earned · '+awards.map(d=>d.title).join(' & ')+(pin?' · '+pin.name+' pin':''):
   set||catalog[id].year+' '+catalog[id].name+' added.';
  rack(Math.floor(slot/size),msg,slot)
 }
 return {open,release,summarize,shop,sets,rack,reviewRack,group,view,buy,place,move,total:catalog.length}
})();
;
/* honors.js */
// Career progress is local to this browser. The active and backup careers each
// contribute once. When an older backup is replaced, only its compact totals
// travel into the next career. No third save or mutable cross-tab counter.
const masteryTarget=3;
const studyAreas=[...new Set(bank.filter(r=>!r.drink&&!r.dish).map(questionArea).filter(Boolean))].sort((a,b)=>a.localeCompare(b,'en'));
const areaMastered=v=>v&&v.total>=5&&v.right*5>=4*v.total;
const menuAnswer=new Map(cellar.map(w=>[w.label.replace(', ',' — '),w.id]));
function linkedWines(item){
 const row=byCode.get(item?.code)||regionalNight.rows.get(item?.code);
 if(!row||row.drink)return [];
 // A matching label or an explicit study link is evidence. Other wines in
 // 'needs' can be distractors and do not earn any credit.
 if(row.wineIds?.length)return row.wineIds;
 const direct=menuAnswer.get(item.a);
 if(direct!=null&&row.needs?.includes(direct))return [direct];
 if(row.dish&&row.tier===0&&item.a===row.a&&row.needs?.length)return [row.needs[0]];
 return []
}
function addWineMark(marks,id,code){
 if(!cellar[id])return;
 const list=marks[id]??=[];
 if(list.length<masteryTarget&&!list.includes(code))list.push(code)
}
function markBottle(marks,item){
 if(item?.good&&!item.expired)for(const id of linkedWines(item))addWineMark(marks,id,item.code)
}
function seedMilestones(state,b){
 const data={wines:{},seals:[],peak:state.rep||0,rank:state.l};
 for(const item of state.log||[])markBottle(data.wines,item);
 for(const name of studyAreas)if(areaMastered(b.areas[name]))data.seals.push(name);
 return data
}
// One entry per completed special table. Earlier receipts include successful
// guests, plus any misses recoverable from the service journal.
function guestTotals(){
 return {served:0,returns:0,vips:0,fiveStars:0,extra:0,rep:0,wins:{}}
}
// Earlier receipts saved guest counts, not table counts. Use only identified
// tables in the surviving answers and the current shift, once per dinner.
function earlierTables(state,book){
 const seen=new Set();
 for(const o of state.log||[])if(o.night&&o.table&&o.guest?.size&&!o.expired)seen.add(o.night+'-'+o.table);
 for(const i of book.shift?.tables||[])seen.add(book.shift.night+'-'+i);
 return seen.size
}
const awardNights=['tableside','rush','tasting','pairing','privateEvent','regional','inspection'];
function recordSpecial(t,r){
 if(!r.level)return;
 const guest=r.occasion||r.missedOccasion,critic=r.critic;
 if(!guest&&!critic)return;
 const kind=critic?'critic':guest.kind;
 const served=critic?critic.pairing!=='Timed out':!guest.expired;
 if(served){t.served++;if(kind==='regular')t.returns++}
 if(kind==='vip')t.vips++;
 if(critic?.stars===5)t.fiveStars++;
 if(critic?critic.stars>=4:!!r.occasion)t.wins[kind]=(t.wins[kind]||0)+1;
 t.extra+=(critic?.cash||0)+(guest?.extra||0)+(guest?.bonus||0);
 t.rep+=(critic?.rep||0)+(guest?.rep||0)
}
function blankTotals(){
 return {shifts:0,goldenBells:0,earned:0,tips:0,bonuses:0,covers:0,perfect:0,promotions:0,correct:0,wrong:0,timeout:0,
  tables:0,spent:0,purchases:[],nightTypes:[],rushWins:0,inspectionWins:0,peakBottles:0,peakSets:0,
  special:guestTotals(),pairs:0,streak:0,rank:0,peak:0,payBest:0,tipBest:0,guestBest:0,
  venues:levels.map(()=>({shifts:0,perfect:0,pay:0})),areas:{},wines:{},seals:[],partial:false}
}
function mergeTotals(t,x){
 if(!x)return t;
 for(const k of ['shifts','earned','tips','bonuses','covers','perfect','promotions','correct','wrong','timeout','pairs'])t[k]+=x[k];
 for(const key of ['goldenBells','tables','spent','rushWins','inspectionWins'])t[key]+=x[key]||0;
 for(const key of ['peakBottles','peakSets'])t[key]=Math.max(t[key],x[key]||0);
 for(const key of ['purchases','nightTypes'])if(x[key]?.length)t[key]=[...new Set([...t[key],...x[key]])].sort();
 if(x.special){
  for(const k of ['served','returns','vips','fiveStars','extra','rep'])t.special[k]+=x.special[k];
  for(const [k,n] of Object.entries(x.special.wins))t.special.wins[k]=(t.special.wins[k]||0)+n
 }
 for(const k of ['streak','rank','peak','payBest','tipBest','guestBest'])t[k]=Math.max(t[k],x[k]);
 x.venues.forEach((src,i)=>{
  const dest=t.venues[i];dest.shifts+=src.shifts;dest.perfect+=src.perfect;dest.pay=Math.max(dest.pay,src.pay)
 });
 for(const [name,v] of Object.entries(x.areas)){
  if(!studyAreas.includes(name))continue;
  const row=t.areas[name]??={right:0,total:0};row.right+=v.right;row.total+=v.total
 }
 for(const [id,list] of Object.entries(x.wines))for(const code of list)addWineMark(t.wines,id,code);
 t.seals=[...new Set([...t.seals,...x.seals])];
 t.partial=t.partial||x.partial;
 return t
}
function careerContribution(state){
 const t=blankTotals();
 if(!state||state.free)return t;
 let b=state.record||buildRecord(state);
 const m=state.milestones||seedMilestones(state,b);
 // Restore missing legacy guest data on a private copy. Browsing a trophy
 // or a pin must never edit receipts or initialize the actual guest book.
 if(!b.regulars){
  b={...b,reports:b.reports.map(r=>({...r}))};
  guestBook.restore(state,b)
 }
 const counts=state.careerTotals;
 // A legacy Career may have advanced before the first saved receipt.
 // Count the current night only once the closing report exists.
 const closed=b.reports[0]?.night===state.night;
 t.shifts=Math.max(b.reports.length,state.night-1+Number(closed));
 t.tables=b.tablesServed??earlierTables(state,b);
 const labels=personalCellar.summarize(state);
 t.peakBottles=labels.count;t.peakSets=labels.sets;
 for(const [key,price] of Object.entries(state.attire?.paid||{})){
  if(!pieces.has(key)||!Number.isSafeInteger(price)||price<=0)continue;
  t.spent+=price;t.purchases.push(key)
 }
 for(const k of ['earned','tips','bonuses','covers','perfect','promotions'])t[k]=b[k];
 t.pairs=b.topics['Food pairing']?.right||0;
 t.streak=b.best;t.rank=Math.max(m.rank,state.l);t.peak=Math.max(m.peak,state.rep||0);
 for(const r of b.reports){
  if(r.level&&r.tableside?.clean)t.goldenBells++;
  if(r.level){
   if(r.rush?.bonus)t.rushWins++;
   if(r.inspection?.met)t.inspectionWins++;
   if(t.nightTypes.length<awardNights.length){
    for(const key of awardNights)if(r[key]&&!t.nightTypes.includes(key))t.nightTypes.push(key)
   }
  }
  recordSpecial(t.special,r);
  const venue=t.venues[r.level];
  venue.shifts++;venue.perfect+=Number(r.bonus>0);venue.pay=Math.max(venue.pay,r.total);
  t.payBest=Math.max(t.payBest,r.total);t.tipBest=Math.max(t.tipBest,r.tips);
  t.guestBest=Math.max(t.guestBest,r.covers);t.peak=Math.max(t.peak,r.rep);t.rank=Math.max(t.rank,r.level,r.next??0);
  t.correct+=r.right;t.wrong+=r.wrong;t.timeout+=r.out
 }
 if(!closed){
  t.correct+=state.correct||0;t.wrong+=(state.served||0)-(state.correct||0);t.timeout+=(state.done||0)-(state.served||0)
 }
 // Totals can predate the shift reports. Never add the same shift twice.
 if(counts&&counts.correct+counts.wrong+counts.timeout>=t.correct+t.wrong+t.timeout){
  t.correct=counts.correct;t.wrong=counts.wrong;t.timeout=counts.timeout
 }
 t.partial=!!(b.legacy||(!state.milestones&&(state.night>1||state.done))||m.partial);
 for(const name of studyAreas)if(b.areas[name])t.areas[name]={...b.areas[name]};
 for(const [id,list] of Object.entries(m.wines))t.wines[id]=list.slice();
 t.seals=m.seals.slice();
 return mergeTotals(t,state.pastCareers)
}
// Reread the key in case another tab changed the backup. A score, outfit
// preview or trophy visit can reuse its totals while the bytes match.
let archivedBytes,archivedTotals;
function backupTotals(){
 const raw=read(previousKey);
 if(!archivedTotals||raw!==archivedBytes){
  archivedTotals=careerContribution(parseBackup(raw));archivedBytes=raw
 }
 return archivedTotals
}
function lifetimeTotals(other){
 return combinedTotals(other===undefined?backupTotals():careerContribution(other))
}
function combinedTotals(reserve){
 const t=mergeTotals(careerContribution(savedService||s),reserve);
 t.seals=t.seals.filter(name=>studyAreas.includes(name));
 for(const name of studyAreas)if(areaMastered(t.areas[name])&&!t.seals.includes(name))t.seals.push(name);
 t.mastered=cellar.filter(w=>t.wines[w.id]?.length>=masteryTarget).length;
 return t
}
// Study results belong to the player's device, not to either Career save.
// Trophy and pin progress can read them but must never feed service scores.
function perfectQuizSize(data){
 let best=Number.isSafeInteger(data.perfectSize)&&data.perfectSize>=0&&data.perfectSize<=20?data.perfectSize:0;
 for(const r of data.history)if(!r?.partial&&Number.isSafeInteger(r?.n)&&r.n<=20&&r.right===r.n)best=Math.max(best,r.n);
 return best
}
function educationTotals(){
 const readBook=key=>{
  try{const b=JSON.parse(read(key));if(b?.version===1)return b}catch{}
  return {}
 };
 const quiz=readBook('sommAcademyV1'),cards=readBook('sommCardsV1');
 const points=tasting.trophyScores();
 const count=n=>Number.isSafeInteger(n)&&n>=0?n:0;
 const valid=Array.isArray(quiz.history)&&quiz.items&&!Array.isArray(quiz.items)&&quiz.correct<=quiz.answered;
 const reviews=cards.cards&&typeof cards.cards==='object'&&!Array.isArray(cards.cards)?
  Object.values(cards.cards).filter(c=>count(c?.due)>0&&Number.isInteger(c.rating)&&c.rating>=0&&c.rating<=3).length:0;
 return {
  quiz:valid?perfectQuizSize(quiz):0,corrected:valid?Math.min(count(quiz.cleared),count(quiz.correct)):0,
  cards:Math.min(count(cards.total),reviews),atlas:count(Number(read('sommAtlasCorrectV1'))),
  perfect:points.reduce((n,v)=>n+v,0),hard:points[2]
 }
}
function trophyTotals(){
 return {...lifetimeTotals(),school:educationTotals()}
}
const classicRegions=['Bordeaux','Burgundy','Champagne','Loire Valley','Rhône'];
const italianRegions=['Piedmont','Northeast Italy','Tuscany'];
const countSeals=names=>t=>names.filter(name=>t.seals.includes(name)).length;
const awardShelves=[
 ['Career',[
  ['pour','Pour','First Pour','Finish your first Career shift.',1,t=>t.shifts],
  ['star','1 star','Rising Star','Accept a job at Auberge du Lac or higher.',1,t=>t.rank],
  ['maison','2 stars','A Seat at Maison','Reach Maison Lumière or higher.',2,t=>t.rank],
  ['ciel','Le Ciel','Three-Star Service','Reach Head Sommelier at Le Ciel.',3,t=>t.rank],
  ['pay','Payday','Four Figures','Earn $1,000 in Career, including tips and bonuses.',1000,t=>t.earned],
  ['guests','Guests','House Favorite','Serve 100 guests. Each party counts once.',100,t=>t.covers],
  ['iron','Iron','Iron Sommelier','Finish 100 Career shifts.',100,t=>t.shifts],
  ['veteran','Tables','The Veteran','Serve 1,000 tables. Each table counts once per shift.',1000,t=>t.tables],
  ['house','Legend','House Legend','Finish 50 shifts at Le Ciel.',50,t=>t.venues[3].shifts]
 ]],
 ['Service',[
  ['perfect','Perfect','Flawless Service','Get every request right in one full shift.',1,t=>t.perfect],
  ['pair','Pair','Perfect Pair','Recommend the right wine for five dishes.',5,t=>t.pairs],
  ['streak','Streak','Unshakeable','Answer 25 requests correctly in a row.',25,t=>t.streak],
  ['familiar','Familiar','Familiar Face','Serve your first returning guest at a starred restaurant.',1,t=>t.special.returns],
  ['usual','Usual','The Usual','Get 10 returning guests’ pairings right.',10,t=>t.special.wins.regular||0],
  ['vip','VIPs','VIP Treatment','Get the wine and service right for 10 VIPs.',10,t=>t.special.wins.vip||0],
  ['critic','Critic','Critic’s Choice','Earn five stars in The Evening Review.',1,t=>t.special.fiveStars],
  ['bell','Bell','Golden Bell','Get all three tableside decisions right on the first try in one shift.',1,t=>t.goldenBells],
  ['rush','Rush','Under Pressure','Meet the satisfaction goal on a Dinner Rush night.',1,t=>t.rushWins],
  ['guide','Guide','Undercover','Pass a surprise restaurant inspection.',1,t=>t.inspectionWins]
 ]],
 ['Wine knowledge',[
  ['seal','World','World Tour','Earn mastery seals in five wine regions.',5,t=>t.seals.length],
  ['france','France','French Classics','Earn seals for Bordeaux, Burgundy, Champagne, the Loire and the Rhône.',classicRegions.length,countSeals(classicRegions)],
  ['italy','Italy','Italian Journey','Earn seals for Piedmont, Northeast Italy and Tuscany.',italianRegions.length,countSeals(italianRegions)],
  ['expert','Bordeaux','Bordeaux Expert','Answer 50 Bordeaux questions correctly in Career.',50,t=>t.areas.Bordeaux?.right||0],
  ['burgundy','Burgundy','Burgundy Scholar','Answer 100 Burgundy questions correctly in Career.',100,t=>t.areas.Burgundy?.right||0],
  ['globe','All regions','Globetrotter','Earn every regional seal. Each needs 80% accuracy over at least five answers.',studyAreas.length,countSeals(studyAreas)]
 ]],
 ['Education',[
  ['quiz','Quiz','Top Marks','Finish an Academy quiz with at least 10 answers and no misses.',10,t=>t.school?.quiz||0],
  ['retry','Review','Second Look','Clear 10 missed questions by answering them correctly in Academy.',10,t=>t.school?.corrected||0],
  ['cards','Cards','Card Catalog','Rate 100 different flashcards. Repeats count once.',100,t=>t.school?.cards||0],
  ['map','Atlas','Cartographer','Get 25 answers right in completed Atlas quizzes. Retries don’t count.',25,t=>t.school?.atlas||0],
  ['nose','Blind','The Nose','Earn full points on 25 wines in Blind Tasting.',25,t=>t.school?.perfect||0],
  ['genius','Hard','Blind Genius','Earn full points on 10 Hard wines in Blind Tasting.',10,t=>t.school?.hard||0]
 ]],
 ['Collecting',[
  ['firstLabel','Bottle','First Bottle','Buy your first bottle in My cellar.',1,t=>t.peakBottles],
  ['labelSet','Set','A Matching Set','Finish one collection in My cellar.',1,t=>t.peakSets],
  ['twelveLabels','Dozen','A Collector’s Dozen','Own 12 different bottles in one career.',12,t=>t.peakBottles],
  ['cellarMaster','Cellar','Cellar Master','Collect every bottle in one career.',personalCellar.total,t=>t.peakBottles],
  ['tailor','Suit','Tailor Made','Buy a jacket, a vest and a tie in the Wardrobe.',3,t=>['jacket','vest','tie'].filter(k=>t.purchases.some(key=>key.startsWith(k+'.'))).length],
  ['dressed','Fashion','Dressed to Impress','Spend $5,000 in the Wardrobe across your careers.',5000,t=>t.spent],
  ['case','Case','A Full Case','Master 12 wines by answering three different questions per wine.',12,t=>t.mastered||0],
  ['list','List','Cover to Cover','Earn at least one Career mark on every wine in the house list.',cellar.length,t=>cellar.filter(w=>t.wines[w.id]?.length).length],
  ['complete','Wines','Complete Sommelier','Master every wine on the house list.',cellar.length,t=>t.mastered||0]
 ]],
 ['Prestige',[
  ['slam','Slam','Grand Slam','Finish a perfect shift at each restaurant.',levels.length,t=>t.venues.filter(v=>v.perfect>0).length],
  ['untouched','Streak','Untouchable','Answer 100 Career requests correctly in a row.',100,t=>t.streak],
  ['impeccable','All guests','Impeccable Service','Satisfy all eight guest types. Critics need at least four stars.',8,t=>Object.keys(t.special.wins).length],
  ['nights','Events','After Hours','Finish all seven kinds of special nights in starred restaurants.',awardNights.length,t=>t.nightTypes.length],
  ['six','Earnings','Six Figures','Earn $100,000 across your careers, including tips and bonuses.',100000,t=>t.earned]
 ]]
];
const distinctions=awardShelves.flatMap(([name,rows],shelf)=>rows.map(([id,short,title,description,goal,value])=>
 ({id,short,title,description,goal,value,shelf,money:['pay','six','dressed'].includes(id)})));
const reached=(d,t)=>d.value(t)>=d.goal;
const otherAwards=distinctions.slice();
// Preserve earned crowns. The four optional cellar goals do not move the
// finish line for an existing Legendary Sommelier.
const cellarAwards=new Set(['firstLabel','labelSet','twelveLabels','cellarMaster']);
const originalAwards=otherAwards.filter(d=>!cellarAwards.has(d.id));
distinctions.push({id:'legendary',short:'Legend',title:'Legendary Sommelier',description:'Earn all 41 original trophies. Personal cellar trophies are optional.',shelf:awardShelves.length-1,
 goal:originalAwards.length,value:t=>originalAwards.filter(d=>reached(d,t)).length});
const awardIndex=new Map(distinctions.map(d=>[d.id,d]));
const awardById=id=>awardIndex.get(id);
function beforeMilestone(){
 if(s.free||savedService)return;
 const b=ensureRecord();
 b.tablesServed??=earlierTables(s,b);
 if(!s.milestones){
  s.milestones=seedMilestones(s,b);
  s.milestones.partial=!!(s.done||s.night>1)
 }
 // A service action updates only the active save. Reuse the backup's totals
 // for the comparison, then discard them before the next action.
 const reserve=backupTotals();
 return {before:combinedTotals(reserve),reserve}
}
function trackMilestones(context,item,log){
 if(!context)return;
 const {before,reserve}=context,m=s.milestones;
 markBottle(m.wines,item);
 m.peak=Math.max(m.peak,s.rep);m.rank=Math.max(m.rank,s.l);
 const now=combinedTotals(reserve);
 now.seals=m.seals=[...new Set([...before.seals,...now.seals])];
 const earned=otherAwards.filter(d=>reached(d,now)&&!reached(d,before)).map(d=>d.id);
 if(earned.length&&originalAwards.every(d=>d.shelf===3||reached(d,now))){
  const all={...now,school:educationTotals()};
  if(reached(awardById('legendary'),all))earned.push('legendary')
 }
 if(earned.length)refreshSelectedPin();
 const seals=now.seals.filter(a=>!before.seals.includes(a));
 const wines=all.filter(id=>now.wines[id]?.length===masteryTarget&&before.wines[id]?.length!==masteryTarget);
 const bests=[];
 if(before.shifts){
  if(now.payBest>before.payBest)bests.push('Pay '+cash(now.payBest));
  if(now.tipBest>before.tipBest)bests.push('Tips '+cash(now.tipBest));
  if(now.guestBest>before.guestBest)bests.push(now.guestBest+' guests')
 }
 if(!log)return;
 for(const [key,values] of Object.entries({earned,seals,wines,bests})){
  if(values.length){
   const rewards=log.highlights??={};
   rewards[key]=[...new Set([...(rewards[key]||[]),...values])]
  }
 }
}
;
/* cabinet.js */
// Small pixel illustrations share the restaurant's palette. A shelf button
// stays in place while its description changes on the brass-edged plaque.
const trophyImages=new Map();
function trophyArt(id){
 if(trophyImages.has(id))return trophyImages.get(id);
 const dark='#261529',bronze='#9d4825',copper='#da792d',gold='#ffc94f',cream='#fff5b0',
  ice='#e6f6ff',blue='#70bff6',navy='#30458a',rubine='#b51b47',red='#fa4360',pink='#ffad91',leaf='#64d69a';
 let svg='<svg class="prizeArt" aria-hidden="true" viewBox="0 0 40 40" shape-rendering="crispEdges">';
 // Join adjacent runs of the same ink without changing the paint order.
 let ink,run='';
 function flush(){
  if(run)svg+='<path fill="'+ink+'" d="'+run+'"/>';
  run=''
 }
 function b(x,y,w,h,c){
  if(c!==ink){flush();ink=c}
  run+='M'+x+' '+y+'h'+w+'v'+h+'H'+x+'z'
 }
 function path(d,c){flush();svg+='<path d="'+d+'" fill="'+c+'"/>'}
 function disc(x,y,r,c){
  for(let j=-r;j<=r;j++){
   const dx=Math.floor(Math.sqrt((r+.35)**2-j*j));b(x-dx,y+j,dx*2+1,1,c)
  }
 }
 function star(x,y,n=1){
  const mask=['....a....','...aaa...','...aba...','aaabccaaa','.abbcccd.','..bcccd..','..bcddd..','.bcd.dcd.','.cd...dd.'];
  for(const [tone,color] of Object.entries({a:cream,b:gold,c:'#ffad2b',d:'#c35b22'})){
   mask.forEach((row,j)=>[...row].forEach((k,i)=>{
    if(k===tone)b(x+(i-4)*n,y+(j-4)*n,n,n,color)
   }))
  }
 }
 function pedestal(){
  b(9,35,22,4,dark);b(11,32,18,4,bronze);b(12,31,16,2,gold);b(14,31,5,1,cream);
  b(10,35,20,2,copper);b(11,35,6,1,cream);b(16,34,8,3,gold);b(17,34,6,1,cream)
 }
 function medal(){
  b(10,2,9,10,navy);b(21,2,9,10,rubine);b(12,2,3,11,blue);b(25,2,3,11,red);
  disc(20,21,14,dark);disc(20,21,13,bronze);disc(20,20,12,gold);disc(20,20,10,cream);
  disc(20,20,9,'#783449');disc(20,21,8,'#47234c');b(10,12,3,2,cream)
 }
 function stem(x,y){
  b(x-7,y,14,11,dark);b(x-8,y+6,16,6,dark);
  b(x-6,y+1,12,11,ice);b(x-7,y+7,14,4,blue);b(x-5,y+11,10,3,blue);
  b(x-4,y+3,9,5,'#63769a');b(x-5,y+6,10,5,rubine);b(x-4,y+5,9,3,red);
  b(x-4,y+6,2,3,pink);b(x-3,y+11,6,1,rubine);b(x-5,y+2,2,4,'#fff');
  b(x-1,y+13,3,10,blue);b(x-1,y+14,1,8,ice);b(x-3,y+21,7,2,ice);b(x-6,y+23,13,2,blue);b(x-5,y+23,8,1,ice)
 }
 function bottleArt(x,y,c,cap){
  b(x-2,y,5,8,dark);b(x-4,y+6,9,16,dark);b(x-3,y+5,7,16,c);
  b(x-1,y,3,8,c);b(x-2,y+1,5,3,cap);b(x-1,y+1,1,3,cream);b(x-2,y+7,1,11,leaf);
  b(x-3,y+11,7,6,cream);b(x-1,y+12,3,3,cap)
 }
 switch(id){
  case 'firstLabel':
   disc(20,18,15,bronze);disc(20,17,14,gold);disc(20,17,12,'#733051');
   bottleArt(20,6,'#258366',gold);star(30,9);pedestal();break;
  case 'labelSet':
   for(const [x,c,foil] of [[9,navy,blue],[31,rubine,pink],[20,'#10866a',gold]])bottleArt(x,x===20?5:10,c,foil);
   star(28,7);pedestal();break;
  case 'twelveLabels':
   b(3,4,34,28,bronze);b(5,6,30,24,dark);
   for(let j=0;j<3;j++)for(let i=0;i<4;i++){
    const x=9+i*7,y=10+j*8;
    disc(x,y,3,[red,leaf,blue,gold][(i+j)%4]);b(x-1,y-1,3,3,cream)
   }
   b(2,3,36,3,gold);pedestal();break;
  case 'cellarMaster':
   disc(21,19,16,bronze);disc(21,18,15,gold);disc(21,18,13,navy);
   disc(16,13,7,gold);disc(16,13,4,navy);
   for(let i=0;i<12;i++){b(19+i,16+i,4,4,gold);b(19+i,16+i,2,1,cream)}
   b(24,25,5,5,gold);b(29,30,4,3,gold);star(29,8);pedestal();break;
  case 'maison':
   medal();b(12,19,17,2,blue);star(15,18);star(25,22);break;
  case 'iron':
   for(const x of [8,26]){b(x,13,6,19,navy);b(x+1,13,3,18,blue)}
   b(11,8,18,25,'#39425d');b(13,9,14,23,'#8899ac');b(14,12,3,17,ice);
   b(7,6,26,7,'#44547e');b(8,7,24,4,'#b1cfda');b(10,7,8,2,ice);
   b(6,29,28,4,blue);star(21,21);pedestal();break;
  case 'veteran':
   b(6,25,4,10,copper);b(30,25,4,10,copper);b(3,18,34,10,pink);
   b(4,17,32,8,cream);b(7,23,26,6,ice);b(12,26,16,6,blue);b(14,27,12,5,ice);
   b(15,12,10,8,navy);b(17,7,6,8,blue);
   for(const x of [14,20,26]){disc(x,x===20?6:9,4,red);b(x-2,x===20?4:7,3,2,pink)}
   break;
  case 'house':
   b(6,16,28,17,navy);b(8,13,24,16,'#5369ae');b(5,12,30,4,gold);
   for(const x of [9,17,25]){b(x,18,6,12,dark);b(x+1,19,4,6,cream);b(x+1,20,2,5,copper)}
   for(const x of [8,20,32])star(x,x===20?5:8);pedestal();break;
  case 'rush':
   for(const x of [9,29])b(x,6,3,26,bronze);
   for(const y of [4,31]){b(6,y,28,5,copper);b(7,y,26,2,cream)}
   for(let i=0;i<10;i++){
    const w=9-Math.floor(i*.84);
    b(20-w,9+i,2*w,1,ice);b(20-w,29-i,2*w,1,blue);
    if(i>3)b(21-w,9+i,2*w-2,1,red);
    if(i<6)b(13+i,29-i,14-2*i,1,gold)
   }
   b(19,18,2,8,copper);star(31,9);break;
  case 'guide':
   b(5,9,23,24,bronze);b(6,7,21,24,'#197866');b(8,10,3,20,leaf);b(13,11,11,2,cream);
   for(let i=0;i<6;i++)b(23+i*2,22+i*2,5,5,copper);
   disc(20,19,10,dark);disc(20,19,9,gold);disc(20,19,7,navy);disc(19,18,6,blue);star(20,19);break;
  case 'france':case 'italy':
   b(4,4,23,22,dark);
   [id==='france'?navy:'#1a845f',ice,red].forEach((c,i)=>b(5+7*i,5,7,19,c));
   b(6,6,19,2,'#ffffff43');b(5,22,21,2,'#00000044');bottleArt(26,8,'#16775d',gold);star(31,8);pedestal();break;
  case 'burgundy':
   b(8,9,24,20,rubine);b(10,7,20,22,'#923552');b(13,8,3,20,pink);
   for(const y of [12,24]){b(8,y,24,3,bronze);b(9,y,22,1,gold)}
   for(const [a,j] of [[22,18],[27,18],[32,18],[25,23],[30,23],[27,28]]){
    disc(a,j,3,'#673482');b(a-1,j-2,2,2,'#eda0f9')
   }
   b(26,13,8,3,leaf);star(9,9);pedestal();break;
  case 'globe':
   disc(20,20,17,copper);disc(20,20,15,gold);disc(20,20,13,navy);disc(20,20,10,'#237086');
   for(const [a,j] of [[19,6],[19,31],[6,19],[31,19]])b(a,j,3,3,ice);
   path('M30 10v5h-3v4h-3v4h-6v-6h4v-3h4v-4z',red);
   path('M10 30v-5h3v-4h3v-4h6v6h-4v3h-4v4z',ice);disc(20,20,3,cream);break;
  case 'quiz':
   b(7,5,26,31,bronze);b(8,6,24,28,copper);b(10,8,20,24,cream);b(14,3,12,7,navy);b(16,4,8,2,blue);
   for(const y of [13,17,21])b(13,y,12,2,bronze);
   path('M16 24h4v3h3v-3h3v-3h3v-3h5v5h-3v3h-3v3h-3v3h-5v-3h-4z','#14846a');break;
  case 'retry':
   medal();path('M12 14h3v3h2v-3h10v3h2v10h-3v2H16v-4h9v-7h-6v2h3v3H12z',leaf);star(30,9);break;
  case 'cards':
   for(const [i,c] of [[0,red],[1,gold],[2,blue]]){
    b(3+i*5,3+i*4,24,24,dark);b(4+i*5,4+i*4,22,22,c);b(6+i*5,6+i*4,18,18,ice)
   }
   b(18,16,13,3,navy);b(18,22,9,2,navy);b(18,26,7,2,navy);star(32,30);break;
  case 'map':
   for(const [x,y,c] of [[3,7,cream],[14,10,gold],[25,6,cream]]){b(x,y,11,23,c);b(x+1,y+3,2,13,leaf)}
   for(let j=0;j<10;j++)b(6+j*3,22+Math.round(3*Math.cos(j*.7)),3,3,navy);
   disc(20,12,8,rubine);disc(20,11,7,red);disc(20,11,3,cream);b(17,18,7,3,rubine);b(19,21,3,3,rubine);break;
  case 'nose':case 'genius':
   if(id==='genius'){disc(20,18,16,bronze);disc(20,18,15,gold);disc(20,18,13,navy)}
   stem(19,9);
   if(id==='nose'){
    for(const x of [11,18,25]){b(x,5,2,3,leaf);b(x+2,3,2,3,leaf);b(x,1,2,3,leaf)}
   }else{b(11,14,17,7,dark);b(12,14,14,1,blue);star(30,7);star(8,23)}
   pedestal();break;
  case 'tailor':
   b(6,9,28,22,navy);b(9,6,22,26,'#4870a5');b(4,11,7,17,navy);b(29,11,7,17,navy);
   for(let i=0;i<8;i++){b(12+i,6+2*i,16-2*i,2,ice);b(10+i,8+2*i,3,2,blue);b(27-i,8+2*i,3,2,blue)}
   b(15,8,10,4,red);b(19,8,2,5,rubine);b(19,23,2,2,gold);b(19,27,2,2,gold);star(29,16);break;
  case 'dressed':
   b(13,2,14,36,bronze);b(16,2,8,36,gold);
   for(const y of [4,32])b(14,y,12,2,copper);
   disc(20,19,13,copper);disc(20,19,12,gold);disc(20,19,10,cream);disc(20,19,9,navy);
   b(19,12,2,9,ice);b(21,18,5,2,ice);disc(20,19,2,gold);star(32,9);break;
  case 'list':
   b(5,5,24,30,rubine);b(7,7,20,26,gold);b(8,8,18,24,cream);
   for(const y of [12,17,22,27])b(11,y,11,2,bronze);
   bottleArt(28,10,'#205a4f',red);star(28,7);break;
  case 'slam':
   b(19,3,3,9,bronze);b(10,6,10,4,leaf);b(21,5,10,4,leaf);
   for(const [x,y] of [[12,14],[20,14],[28,14],[16,21],[24,21],[20,28]]){
    disc(x,y,5,bronze);disc(x,y,4,gold);b(x-2,y-3,3,2,cream)
   }
   star(31,8);pedestal();break;
  case 'untouched':
   for(let i=0;i<12;i++){
    const w=15-Math.max(0,i-5)*2;
    b(20-w,6+2*i,w*2,3,gold);b(22-w,7+2*i,w*2-4,2,navy)
   }
   path('M20 7h7v4h-3v4h-3v2h5v2h-3v3h-3v3h-5v-4h2v-3h-5v-3h4v-4h4z',cream);
   star(31,6);pedestal();break;
  case 'nights':
   disc(20,19,16,navy);disc(17,18,12,gold);disc(22,14,11,navy);
   star(25,12);star(31,24);b(18,20,2,2,ice);pedestal();break;
  case 'six':
   for(let j=0;j<3;j++){const y=14+j*6;b(5,y,27,7,'#1c564c');b(7,y,23,4,leaf);b(14,y,6,6,cream)}
   disc(23,15,11,bronze);disc(23,14,10,gold);disc(23,14,8,copper);
   b(22,7,2,14,cream);b(19,9,8,2,cream);b(18,10,2,5,cream);b(20,13,7,2,cream);b(26,14,2,5,cream);b(19,18,8,2,cream);
   star(9,10);break;
  case 'legendary':
   for(const x of [3,28]){b(x,10,9,12,gold);b(x+2,12,5,7,rubine)}
   b(10,8,20,15,copper);b(11,8,18,12,gold);b(13,10,3,10,cream);b(13,20,14,5,gold);
   b(17,24,6,7,copper);b(17,24,3,7,cream);disc(20,17,7,rubine);star(20,17);
   for(const x of [10,20,30])star(x,x===20?4:6);pedestal();break;
  case 'pour':
   bottleArt(12,6,'#1a685f',gold);stem(25,7);star(33,5);pedestal();break;
  case 'perfect':
   b(6,29,28,3,bronze);b(4,26,32,3,cream);b(17,7,6,4,copper);b(18,6,4,2,gold);
   disc(20,24,13,copper);disc(19,23,12,gold);b(5,23,30,4,copper);b(6,23,28,2,gold);
   b(5,27,30,6,dark);b(4,27,32,2,cream);b(6,29,28,2,gold);b(9,31,22,2,bronze);
   b(10,17,3,6,cream);b(12,15,3,3,cream);b(15,13,5,2,cream);b(23,15,2,5,'#ffae28');star(31,7);break;
  case 'pair':
   disc(15,21,12,blue);disc(15,20,11,ice);disc(15,20,8,'#83abc9');disc(15,21,7,'#fff4cd');
   b(9,19,12,5,bronze);b(10,18,10,4,'#f0805a');b(12,17,4,2,leaf);b(17,17,2,2,'#268957');stem(29,8);break;
  case 'star':
   medal();star(19,19,2);break;
  case 'guests':
   for(const [x,y,h,c,skin] of [[9,15,bronze,blue,'#ffd293'],[31,15,'#412039',leaf,'#b86b47'],[20,18,'#542941',rubine,'#f6b67d']]){
    b(x-6,y+4,13,9,dark);b(x-5,y+5,11,7,c);b(x-2,y+5,5,2,cream);b(x,y+7,2,2,ice);
    b(x-5,y-5,11,10,dark);b(x-4,y-4,9,8,skin);b(x-5,y-5,11,4,h);b(x-3,y-6,7,3,h);
    b(x-3,y,2,2,dark);b(x+2,y,2,2,dark)
   }star(20,5);pedestal();break;
  case 'streak':
   medal();
   path('M20 8h8v4h-3v4h-3v3h6v2h-3v4h-3v3h-3v4h-4v-5h2v-5h-6v-3h3v-4h3v-4h3z',gold);
   b(21,9,5,2,cream);b(19,11,3,3,cream);b(16,15,3,4,cream);b(14,19,7,2,cream);break;
  case 'pay':
   for(const [x,y,n] of [[6,26,2],[22,26,4],[12,30,3]]){
    for(let j=0;j<n;j++){const a=y-j*4;b(x,a,13,5,bronze);b(x,a,13,2,gold);b(x+2,a,4,2,cream);b(x+8,a+2,2,2,copper)}
   }
   disc(15,13,9,bronze);disc(15,12,8,gold);disc(15,12,6,copper);
   b(14,6,2,12,cream);b(12,8,7,2,gold);b(11,10,3,3,gold);b(12,11,6,2,gold);b(16,13,3,3,gold);b(11,15,7,2,gold);
   star(31,6);break;
  case 'ciel':
   path('M4 12h7v4h6v-4h6v4h6v-4h7v13h-3v4h-5v3H12v-3H7v-4H4z',bronze);
   b(6,16,28,9,gold);b(8,23,24,5,copper);b(10,25,20,3,cream);b(9,28,22,3,gold);
   for(const [x,y] of [[6,11],[20,6],[34,11]])star(x,y);
   b(18,16,5,8,red);b(16,18,9,4,rubine);b(18,17,3,3,pink);b(9,19,3,3,blue);b(28,19,3,3,blue);pedestal();break;
  case 'seal':
   b(18,4,7,28,copper);disc(20,17,14,bronze);disc(20,16,13,gold);disc(20,16,11,navy);disc(19,15,10,blue);
   path('M10 12h4V8h8v3h-4v3h-4v3h5v3h-2v5h-3v-5h-3v-4h-1zM22 12h5v2h3v5h-4v5h-4v-7h-2v-3h2z',leaf);
   b(14,8,4,2,ice);b(12,10,2,2,ice);b(10,14,2,2,cream);pedestal();break;
  case 'expert':
   b(19,3,3,10,copper);b(21,3,6,3,gold);b(8,4,8,5,leaf);b(12,7,8,4,'#278463');b(9,5,4,2,cream);
   for(const [x,y] of [[12,14],[20,14],[28,14],[16,21],[24,21],[20,28]]){
    disc(x,y,5,dark);disc(x,y,4,'#773588');disc(x-1,y-1,3,'#c461c6');b(x-2,y-3,2,2,'#ffdeb7')
   }star(31,6);break;
  case 'case':
   for(const x of [10,20,30])bottleArt(x,x===20?3:6,'#207269',x===20?gold:red);
   b(3,20,34,15,dark);b(4,21,32,12,bronze);b(4,21,32,2,gold);b(4,27,32,2,copper);b(4,32,32,2,copper);
   for(const x of [6,31]){b(x,21,3,13,gold);b(x,23,2,2,bronze);b(x,30,2,2,bronze)}
   b(14,24,12,7,cream);b(16,26,8,3,rubine);break;
  case 'bell':
   disc(20,8,4,bronze);disc(20,7,3,cream);disc(20,8,2,navy);
   disc(20,19,11,dark);disc(20,19,10,bronze);disc(20,19,9,gold);
   b(9,19,23,7,bronze);b(11,18,18,6,gold);b(12,17,3,6,cream);b(14,14,3,4,cream);
   disc(20,27,4,bronze);disc(20,27,3,gold);b(6,24,29,4,copper);b(7,25,27,1,cream);
   star(31,10);pedestal();break;
  case 'familiar':
   // A familiar face in the gold frame of a place card.
   b(5,7,30,25,dark);b(6,8,28,23,gold);b(8,10,24,19,navy);b(10,24,20,5,leaf);
   b(13,13,14,11,'#ffc197');b(15,12,10,15,'#ffc197');b(12,12,16,5,bronze);
   b(15,10,10,3,bronze);b(15,18,2,2,dark);b(23,18,2,2,dark);
   b(18,22,4,1,rubine);b(6,8,3,2,cream);star(31,8);pedestal();break;
  case 'usual':
   // Open guestbook with a ribbon and a wax seal.
   b(3,11,34,21,dark);b(4,10,32,20,leaf);b(6,9,28,19,bronze);
   for(const x of [7,21]){
    b(x,8,12,18,cream);b(x+1,7,10,2,cream);b(x+2,11,7,2,rubine);
    for(let j=0;j<3;j++)b(x+2,15+3*j,8-j,1,copper)
   }
   b(17,7,2,14,red);b(18,7,1,10,pink);
   disc(30,25,6,rubine);disc(30,25,5,red);star(30,25);pedestal();break;
  case 'vip':
   medal();bottleArt(20,10,'#155852',gold);
   b(12,20,4,2,ice);b(25,20,4,2,ice);star(30,12);break;
  case 'critic':
   b(8,6,25,27,dark);b(5,4,25,26,bronze);b(6,5,23,24,cream);
   b(8,7,19,4,navy);b(8,13,8,7,rubine);b(10,15,4,3,red);
   for(let j=0;j<3;j++){b(18,13+3*j,9,1,bronze);b(8,22+2*j,18,1,bronze)}
   disc(30,24,7,gold);disc(30,24,6,navy);star(30,24);pedestal();break;
  case 'impeccable':
   for(const x of [6,27]){b(x,9,7,12,gold);b(x+2,11,3,8,bronze)}
   b(11,8,18,15,copper);b(13,9,14,16,gold);b(16,24,8,7,bronze);
   b(12,9,3,12,cream);b(9,7,22,3,cream);disc(20,17,6,rubine);star(20,17);
   for(const x of [6,20,34])star(x,x===20?4:6);
   pedestal();break;
  case 'complete':
   for(const x of [3,27]){b(x,8,10,12,gold);b(x+3,11,4,6,'#592637');b(x+3,19,6,3,copper)}
   b(9,6,22,13,copper);b(11,7,16,14,gold);b(13,20,14,4,copper);b(16,23,8,3,bronze);
   b(18,25,5,6,gold);b(15,29,10,3,copper);b(8,5,24,3,cream);b(11,8,3,9,cream);
   b(18,12,6,8,rubine);b(16,14,10,4,red);b(18,13,3,3,pink);star(32,5);pedestal();break
 }
 flush();svg+='</svg>';trophyImages.set(id,svg);return svg
}

const roomPages=['Awards','Regions','Wines','Records'];
const masteryFilters=['All','In progress','Mastered'];
let cabinet;
// A visit has a single snapshot. Keep only the panes and shelves the player
// has actually visited. Closing the room releases their DOM and scroll state.
const shelfList=awardShelves.map(([name],i)=>({name,awards:distinctions.filter(d=>d.shelf===i)}));
function openTrophies(back,tab=0,select){
 if(s.free||savedService)return;
 const t=trophyTotals(),progress=new Map();
 for(const d of otherAwards)progress.set(d.id,Math.min(d.goal,d.value(t)));
 const earned=otherAwards.filter(d=>progress.get(d.id)===d.goal).length;
 const legend=awardById('legendary');
 progress.set('legendary',legend.value(t));
 const count=earned+Number(progress.get('legendary')===legend.goal);
 const pick=awardById(select)||shelfList[0].awards[0];
 const counts=shelfList.map(group=>group.awards.filter(d=>progress.get(d.id)===d.goal).length);
 cabinet={t,progress,counts,pick,tab:-1,back,panes:[],last:[],wood:[],shelf:-1};
 const filters='<div class="masterFilters" id="honorFilters" role="group" aria-label="Mastery" hidden>'+
  masteryFilters.map((label,i)=>'<button id="filterHonor'+i+'" onclick="filterMastery('+i+')">'+label+'</button>').join('')+'</div>';
 const tabs='<div class="folioTabs cabinetTabs" role="group" aria-label="Trophy room">'+roomPages.map((label,i)=>
  '<button id="honorTab'+i+'" onclick="showHonors('+i+')">'+label+'</button>').join('')+'</div>';
 const steps='<button aria-label="Previous trophy" onclick="stepPrize(-1)">Previous</button>'+
  '<button class="primary" aria-label="Next trophy" onclick="stepPrize(1)">Next trophy</button>';
 folio('Trophy room','<div id="honorPage"></div>',steps,closeTrophies,'Back','honors',shelfControls()+filters+tabs);
 box.querySelector('.folioTop').insertAdjacentHTML('beforeend','<span class="earnedCount">'+count+' / '+distinctions.length+' earned</span>');
 showHonors(tab)
}
function closeTrophies(){
 if(!cabinet)return;
 const back=cabinet.back;
 cabinet=null;
 back()
}
function showHonors(tab){
 if(!cabinet||!roomPages[tab]||tab===cabinet.tab)return;
 const host=$('honorPage'),scroll=box.querySelector('.folioScroll');
 const prev=cabinet.panes[cabinet.tab];
 if(prev){
  prev.y[prev.filter]=scroll.scrollTop;
  prev.nodes=[...host.children]
 }
 cabinet.tab=tab;
 const pane=cabinet.panes[tab]??={filter:0,y:[]},mastery=tab===1||tab===2;
 $('shelfButtons').hidden=tab!==0;
 box.querySelector('.folioActions').hidden=tab!==0;
 $('honorFilters').hidden=!mastery;
 roomPages.forEach((_,i)=>$('honorTab'+i).setAttribute('aria-pressed',i===tab));
 if(pane.nodes?.length)host.replaceChildren(...pane.nodes);
 else{
  host.innerHTML=[awardShelf,regionPage,winePage,recordPage][tab](cabinet.t);
  if(tab===0){cabinet.shelf=-1;inspectPrize(cabinet.pick.id)}
  if(mastery)$('masterList').innerHTML=tab===1?regionRows(cabinet.t):wineRows(cabinet.t)
 }
 if(mastery)applyMastery(pane.filter);
 scroll.scrollTop=pane.y[pane.filter]||0
}
function fromProfile(tab=0){
 openTrophies(returnToProfile(),tab)
}
function shelfControls(){
 return '<div id="shelfButtons" class="shelfButtons" role="group" aria-label="Trophy shelves" hidden>'+
  shelfList.map(({name,awards},i)=>{
   const n=cabinet.counts[i];
   return '<button id="shelf'+i+'" onclick="chooseShelf('+i+')" aria-label="'+name+', '+n+' of '+awards.length+' earned">'+
    '<b>'+(i===2?'Wine':name)+'</b><span>'+n+' / '+awards.length+'</span></button>'
  }).join('')+'</div>'
}
function awardShelf(){
 return '<section class="awardPane"><div class="prizeHead"><h3 id="shelfName"></h3>'+
  '<b id="shelfEarned"></b></div><div class="cabinetWood" role="group" id="trophies" aria-labelledby="shelfName"></div>'+
  '<div id="prizeDetail" role="status" aria-live="polite" aria-atomic="true"></div></section>'
}
function chooseShelf(index){
 const group=shelfList[index];
 if(!group||cabinet?.tab!==0||cabinet.shelf===index)return;
 inspectPrize((cabinet.last[index]||group.awards[0]).id)
}
function stepPrize(dir){
 if(cabinet?.tab!==0)return;
 const {awards}=shelfList[cabinet.shelf];
 inspectPrize(awards[(awards.indexOf(cabinet.pick)+dir+awards.length)%awards.length].id)
}
function mountShelf(index){
 const {name,awards}=shelfList[index],wood=$('trophies');
 if(cabinet.shelf>=0)cabinet.wood[cabinet.shelf]=[...wood.children];
 cabinet.shelf=index;
 $('shelfName').textContent=name;
 $('shelfEarned').textContent=cabinet.counts[index]+' / '+awards.length;
 shelfList.forEach((_,i)=>$('shelf'+i).setAttribute('aria-pressed',i===index));
 wood.style.setProperty('--cols',Math.ceil(awards.length/2));
 wood.dataset.size=awards.length;
 if(cabinet.wood[index]?.length){wood.replaceChildren(...cabinet.wood[index]);return}
 wood.innerHTML=awards.map(d=>{
  const win=cabinet.progress.get(d.id)===d.goal;
  return '<button class="trophy '+(win?'polished':'waiting')+'" id="medal-'+d.id+'" onclick="inspectPrize(\''+d.id+'\')" aria-pressed="false" aria-label="'+d.title+', '+(win?'earned':'locked')+'">'+
   '<span class="platform">'+trophyArt(d.id)+'<i aria-hidden="true"></i></span><span class="engraving">'+d.short+'</span></button>'
 }).join('')
}
function goalText(d,t,win){
 const missing=list=>list.filter(n=>!t.seals.includes(n));
 if(win)return d.description;
 if(d.id==='france'||d.id==='italy'){
  const left=missing(d.id==='france'?classicRegions:italianRegions);
  if(left.length<=2)return 'Earn '+(left.length===1?'the seal':'seals')+' for '+left.join(' and ')+'.'
 }
 if(d.id==='tailor'&&d.value(t)){
  const left=['jacket','vest','tie'].filter(k=>!t.purchases.some(key=>key.startsWith(k+'.')));
  return 'Buy a '+left.join(' and a ')+' in the Wardrobe.'
 }
 if((d.id==='list'||d.id==='complete')&&d.goal-d.value(t)===1){
  const wine=cellar.find(w=>(t.wines[w.id]?.length||0)<(d.id==='list'?1:masteryTarget));
  if(wine)return (d.id==='list'?'Earn a mark on ':'Master ')+subjectLabel(wine.label)+'.'
 }
 if(d.id==='impeccable'&&d.value(t)>=6){
  const left=[...celebrations.kinds,'critic'].filter(k=>!t.special.wins[k]);
  return 'Still to satisfy · '+left.map(k=>k==='critic'?'Critic (4+ stars)':celebrations.label(k)).join(' and ')
 }
 if(d.id==='slam'&&d.value(t)>=2)return 'Get a perfect shift at '+levels.filter((_,i)=>!t.venues[i].perfect).join(' and ')+'.';
 if(d.id==='nights'&&d.value(t)>=5){
  const labels=['Tableside Service','Dinner Rush','Tasting Menu','Wine Pairing Dinner','Private Event','Regional Night','Inspection'];
  return 'Finish '+labels.filter((_,i)=>!t.nightTypes.includes(awardNights[i])).join(' and ')+' to complete every special night.'
 }
 if(d.id==='globe'&&missing(studyAreas).length<=3)return 'Earn your remaining seals in '+missing(studyAreas).join(', ')+'.';
 if(d.id==='legendary'&&d.goal-d.value(t)<=2)return 'Still to earn · '+originalAwards.filter(x=>!reached(x,t)).map(x=>x.title).join(' and ');
 return d.description
}
function inspectPrize(id){
 const d=awardById(id);
 if(!d||cabinet?.tab!==0||cabinet.shelf===d.shelf&&cabinet.pick===d)return;
 const t=cabinet.t,progress=cabinet.progress.get(d.id),win=progress===d.goal;
 if(cabinet.shelf!==d.shelf)mountShelf(d.shelf);
 const previous=cabinet.last[d.shelf];
 if(previous&&previous!==d)$('medal-'+previous.id).setAttribute('aria-pressed',false);
 cabinet.pick=cabinet.last[d.shelf]=d;
 $('medal-'+id).setAttribute('aria-pressed',true);
 const format=d.money?cash:n=>n.toLocaleString('en-US');
 const score=format(progress)+' / '+format(d.goal),pin=trophyPins.get(id);
 const reward=pin?'<div class="pinReward"><canvas id="prizePin" width="48" height="40" aria-hidden="true"></canvas>'+
  '<span><span class="pinVerb">'+(win?'Pin earned':'Unlocks')+' · </span>'+pin.name+'</span></div>':'';
 $('prizeDetail').innerHTML='<div class="prizeName"><b>'+d.title+'</b><span>'+(win?'Earned':'Locked')+'</span></div>'+
  '<p>'+goalText(d,t,win)+'</p><div class="targetLine">'+reward+'<div class="prizeMeter"><i style="width:'+progress/d.goal*100+'%"></i></div><b>'+score+'</b></div>';
 if(pin)drawPiece($('prizePin'),pin,stylePieces(starterStyle))
}
function masterHeader(title,count,total,help){
 return '<div class="prizeHead"><h3>'+title+'</h3><b>'+count+' / '+total+'</b></div>'+
  '<div class="collectionTrack"><i style="width:'+100*count/total+'%"></i></div><p class="trackHelp">'+help+'</p>'+
  '<div class="masterList" id="masterList"></div>'
}
function regionPage(t){
 return masterHeader('Regional mastery',t.seals.length,studyAreas.length,'Earn a permanent seal with 80% accuracy over at least five answers. Tap a region for your goal.')+
  '<p class="honorNote">Only regional wine questions in Career count. Pairings and unanswered calls are excluded.</p>'
}
function winePage(t){
 return masterHeader('Wine mastery',t.mastered,cellar.length,'Get three different questions right about a wine to master it. Tap a wine for tasting notes.')+
  '<p class="honorNote">Wine questions, recommendations and house pairings count in Career. One answer can earn a mark for each of two wines. Marks carry over between careers.</p>'
}
function filterMastery(filter){
 if(!masteryFilters[filter]||!(cabinet?.tab===1||cabinet?.tab===2))return;
 const pane=cabinet.panes[cabinet.tab];
 if(filter===pane.filter)return;
 const scroll=box.querySelector('.folioScroll');
 pane.y[pane.filter]=scroll.scrollTop;
 pane.filter=filter;
 applyMastery(filter);
 scroll.scrollTop=pane.y[filter]||0
}
// Filtering leaves the actual disclosures in place so their open state
// follows the wine or region even when its position in the list changes.
function applyMastery(filter){
 masteryFilters.forEach((_,i)=>$('filterHonor'+i).setAttribute('aria-pressed',i===filter));
 const body=$('masterList');
 body.dataset.filter=filter;
 for(const heading of body.querySelectorAll('.wineDivider')){
  const n=Number(heading.dataset.counts.split(',')[filter]);
  heading.hidden=!n;
  heading.textContent=heading.dataset.label+' · '+n
 }
}
function emptyMastery(counts,first,second){
 return (counts[1]?'':'<p class="noMarks" data-stage="1">'+first+'</p>')+
  (counts[2]?'':'<p class="noMarks" data-stage="2">'+second+'</p>')
}
function sealGoal(right,total){
 // Before five attempts the player may have room for a miss. Once they
 // have fallen behind, each correct answer closes one unit of the gap.
 if(total<5&&right===total){
  if(!total)return 'Get at least four of your first five questions right to earn this seal.';
  if(total===4)return 'Answer one more question to earn this seal. You already have four correct.';
  return 'Get at least '+(4-right)+' of the next '+(5-total)+' questions right to earn this seal.'
 }
 const more=Math.max(5-total,4*total-5*right);
 return more===1?'Get the next question right to earn this seal.':'Get the next '+more+' questions right to earn this seal.'
}
function regionRows(t){
 const counts=[0,0,0];
 const list=studyAreas.slice().sort((a,b)=>Number(!!t.areas[b])-Number(!!t.areas[a]));
 const rows=list.map(name=>{
  const {right=0,total=0}=t.areas[name]||{},seal=t.seals.includes(name);
  const stage=seal?2:total?1:0;
  counts[stage]++;
  const exact=total?100*right/total:0;
  // Rounding up to 80 or 100 would imply a seal or a perfect record.
  const percent=(exact<80&&exact>=79.5)||(exact<100&&exact>=99.5)?Math.floor(10*exact)/10:Math.round(exact);
  const detail=seal?'Seal earned. You keep it even if your accuracy drops.':sealGoal(right,total);
  return '<details class="originRow" data-stage="'+stage+'"><summary><span class="originMedal '+(seal?'sealed':'')+'" aria-hidden="true"></span><span class="areaName"><b>'+subjectLabel(name)+'</b>'+
   '<span class="microTrack"><i style="width:'+exact+'%"></i></span></span><span class="originResult">'+(total?right+' / '+total:'Unseen')+'</span><strong>'+(total?percent+'%':'—')+'</strong>'+
   '<span class="readOnly">'+(seal?'Mastered':'Seal pending')+'</span></summary><p>'+detail+'</p></details>'
 }).join('');
 return rows+emptyMastery(counts,'No regions in progress. Answer a regional question in Career to get started.','No seals yet. Choose All to see each region’s goal.')
}
function wineRows(t){
 const counts=[0,0,0];
 const rows=groups.map((label,i)=>{
  const wines=cellar.filter(w=>w.color===i),groupCounts=[wines.length,0,0];
  const marksByWine=wines.map(w=>{
   const marks=Math.min(masteryTarget,t.wines[w.id]?.length||0);
   const stage=marks===masteryTarget?2:marks?1:0;
   if(stage)groupCounts[stage]++;
   counts[stage]++;
   const title=w.label.split(', '),left=masteryTarget-marks;
   const next=stage===1?'<br>'+(left===1?'Get one more new question right.':'Get two more new questions right.'):'';
   return '<details data-stage="'+stage+'" class="wineMark '+(stage===2?'fullWine':'')+'"><summary><i class="pixelBottle '+(i?'redWine':'')+'" aria-hidden="true"></i><span><b>'+subjectLabel(title[0])+'</b><small>'+subjectLabel(title.slice(1).join(', '))+'</small></span>'+
    '<span class="wineMarks" aria-label="'+marks+' out of 3 marks">'+[0,1,2].map(j=>'<i class="'+(marks>j?'lit':'')+'"></i>').join('')+
    '<small>'+(stage===2?'Mastered':marks+' / 3')+'</small></span></summary>'+
    '<p><b>'+subjectLabel(w.grape)+' · '+subjectLabel(w.country)+'</b><br>'+subjectLabel(w.style)+' · '+subjectLabel(w.fruit)+next+'</p></details>'
  }).join('');
  return '<div class="wineDivider" data-counts="'+groupCounts.join(',')+'" data-label="'+label+'">'+label+' · '+wines.length+'</div>'+marksByWine
 }).join('');
 return rows+emptyMastery(counts,'No wines in progress. Choose All to see the house list.','No wines mastered yet. Answer three different questions correctly about the same wine.')
}
function specialRecords(t){
 const wins=t.wins;
 const names=[...celebrations.kinds,'critic'];
 return '<div class="slip">'+line('Special tables served',t.served)+
  line('Happy regulars',wins.regular||0)+line('VIP satisfaction',rate(wins.vip||0,t.vips))+
  line('Five-star reviews',t.fiveStars)+line('Extra tips & bonuses',cash(t.extra))+line('Bonus reputation',signedRep(t.rep))+'</div>'+
  '<details><summary>Guest types satisfied · '+Object.keys(wins).length+' / '+names.length+'</summary>'+
  '<div class="slip">'+names.map(k=>line(k==='critic'?'Critic · 4+ stars':celebrations.label(k),wins[k]||'—')).join('')+'</div>'+
  '<p class="muted">Counts each special table once at closing. A missed VIP call lowers VIP satisfaction. Earlier shifts include only recorded visits. Your earnings already include these rewards.</p></details>'
}
function recordPage(t){
 const requests=t.correct+t.wrong+t.timeout;
 const reports=t.venues.reduce((n,v)=>n+v.shifts,0),missing=t.shifts-reports;
 const venueSummary=missing>0?(reports?'Partial records':'No reports'):t.venues.filter(v=>v.shifts).length+' / '+levels.length;
 const venueNote=missing>0?'<p class="muted">'+(missing===1?'One earlier shift has':missing+' earlier shifts have')+' no restaurant report. '+(missing===1?'It still counts':'They still count')+' toward your lifetime shifts.</p>':'';
 const restaurants=t.venues.map((v,i)=>{
  const visits=missing>0&&!v.shifts?'No reports':v.shifts+' '+(v.shifts===1?'shift':'shifts')+' · '+v.perfect+' perfect';
  return '<div class="venueRow"><b>'+levels[i]+'</b><span>'+visits+'</span><strong>'+(v.shifts?cash(v.pay)+' best':'—')+'</strong></div>'
 }).join('');
 const group=(label,value,content)=>'<details class="recordGroup"><summary><span>'+label+'</span><b>'+value+'</b></summary>'+content+'</details>';
 return '<div class="sheet lifeSheet"><div class="recordBanner">'+trophyArt('complete')+
  '<div><span class="kicker">Lifetime records</span><strong>'+t.shifts+' '+(t.shifts===1?'shift':'shifts')+'</strong><span>'+t.covers+(t.covers===1?' guest':' guests')+' served</span></div></div>'+
  group('Personal bests',t.streak+' in a row','<div class="slip">'+line('Highest rank',t.shifts||careerExists?roles[t.rank]:'—')+line('Peak reputation',t.peak)+line('Longest correct streak',t.streak)+line('Most guests in one shift',t.guestBest)+line('Highest shift pay',cash(t.payBest))+line('Best tips in one shift',cash(t.tipBest))+'</div>')+
  group('Service',requests?rate(t.correct,requests)+' correct':'No requests','<div class="slip">'+line('Requests',requests)+line('Correct',t.correct)+line('Incorrect',t.wrong)+line('Timed out',t.timeout)+line('Accuracy',rate(t.correct,requests),'sum')+
  line('Correct food pairings',t.pairs)+line('Tables served',t.tables)+line('Perfect shifts',t.perfect)+line('Promotions',t.promotions)+'</div>')+
  group('Special guests',t.special.served+' served',specialRecords(t.special))+
  group('Career earnings',cash(t.earned),'<div class="slip">'+line('Base pay',cash(t.earned-t.tips-t.bonuses))+line('Tips',cash(t.tips))+line('Bonuses',cash(t.bonuses))+line('Total earned',cash(t.earned),'sum')+'</div>')+
  group('Restaurants',venueSummary,venueNote+restaurants)+
  '<p class="muted">These totals combine your Career saves in this browser. Free Play and Academy stay separate.</p>'+
  (t.partial?'<p class="muted">Older careers contribute their saved totals. Some past results and reputation peaks may be missing.</p>':'')+'</div>'
}

function trophyEntry(){
 const t=trophyTotals();
 return menuItem('Trophy room','fromProfile()','profile',distinctions.filter(d=>reached(d,t)).length+' / '+distinctions.length)
}
function reportPrizes(report,promotion=false){
 const h=report?.highlights;
 if(!h)return '';
 const names=(h.earned||[]).map(awardById).filter(d=>d&&(!promotion||d.id==='star'||d.id==='maison'||d.id==='ciel'));
 const first=names[0];
 if(promotion&&!first)return '';
 const list=[];
 if(first)list.push(names.map(d=>d.title).join(' · '));
 const pins=names.map(d=>trophyPins.get(d.id)?.name).filter(Boolean);
 if(pins.length)list.push((pins.length===1?'Pin earned':'Pins earned')+' · '+pins.join(' · '));
 if(!promotion){
  if(h.seals?.length)list.push('Mastered · '+h.seals.map(subjectLabel).join(' · '));
  if(h.wines?.length)list.push('Mastered · '+h.wines.map(id=>subjectLabel(cellar[id].label)).join(' · '));
  if(h.bests?.length)list.push('Personal best · '+h.bests.map(subjectLabel).join(' · '))
 }
 if(!list.length)return '';
 const id=first?.id||(h.seals?'seal':h.wines?'case':'complete');
 const tab=first?0:h.seals?1:h.wines?2:3;
 return '<button class="reportAward" onclick="openReportTrophies('+tab+',\''+id+'\')">'+trophyArt(id)+'<span><small>'+(first?(names.length>1?'Achievements earned':'Achievement earned'):'Trophy room')+'</small>'+list.map(v=>'<b>'+v+'</b>').join('')+'</span></button>'
}
let returnToReceipt;
function openReportTrophies(tab,id){
 const back=returnToReceipt,restore=rememberPane();
 openTrophies(()=>{back();restore()},tab,id)
}
;
/* hand.js */
// Shortcuts use the same walk, timer and grading paths as a tap on a table or answer.
function homeGlyph(name){
 const glyphs={
  play:'<path fill="#ffd680" d="M6 2h3v2h3v2h3v2h3v4h-3v2h-3v2H9v2H6z"/>',
  free:'<path fill="#e7aa52" d="M2 14h16v2H2zM4 9h2V7h3V5H8V3h4v2h-1v2h3v2h2v4H4z"/><path fill="#fff2ac" d="M6 9h3v2H6zM2 14h15v1H2z"/>',
  profile:'<path fill="#f4b54f" d="M2 3h16v7h-3v2h-3v3h3v2H5v-2h3v-3H5v-2H2z"/><path fill="#74213a" d="M4 5h2v3H4zM14 5h2v3h-2z"/><path fill="#fff0a8" d="M7 4h2v6H7z"/>',
  outfit:'<path fill="#ffda96" d="M6 3h8v2h3v2h2v6h-4v5H5v-5H1V7h2V5h3z"/><path fill="#8e2b45" d="M7 4h6v2h-2v2H9V6H7zM9 9h2v5H9z"/><path fill="#bc7345" d="M4 9h2v4H4zM14 9h2v4h-2z"/>',
  study:'<path fill="#eab565" d="M1 4h6v1h2v1h2V5h2V4h6v12h-6v1H7v-1H1z"/><path fill="#fff2b2" d="M2 3h6v1h1v10H7v-1H2zM11 4h1V3h6v10h-5v1h-2z"/><path fill="#842338" d="M13 3h3v8l-1-1h-1l-1 1z"/>',
  map:'<path fill="#e4af5a" d="M1 3h6v2h6V3h6v14h-6v2H7v-2H1z"/><path fill="#ffe1a0" d="M3 5h4v10H3zm10 0h4v10h-4z"/><path fill="#408a73" d="M3 8h2V6h2v4H3zm10 5h2v-3h2v5h-4z"/><path fill="#91253b" d="M8 8h4v4h-1v2H9v-2H8z"/>',
  cards:'<path fill="#bd7047" d="M1 6h11v13H1z"/><path fill="#ffdc92" d="M5 2h13v14H5z"/><path fill="#783049" d="M7 4h9v10H7z"/><path fill="#ffecab" d="M11 6h2v2h2v2h-2v2h-2v-2H9V8h2z"/>',
  retry:'<path fill="#ffce80" d="M3 3h2v2h3V3h7v2h2v2h2v8h-2v2h-2v2H6v-2H4v-3h3v2h7v-2h2V8h-2V6H9v2h2v2H3z"/>',
  chart:'<path fill="#e4b563" d="M1 16h18v2H1zM2 10h4v5H2z"/><path fill="#ffd78b" d="M8 7h4v8H8z"/><path fill="#97e2bd" d="M14 2h4v13h-4z"/>',
  bottle:'<path fill="#fac979" d="M4 1h4v5h2v13H2V6h2zM12 7h7v6h-2v1h-1v3h2v2h-6v-2h2v-3h-1v-1h-1z"/><path fill="#7a203b" d="M4 9h4v6H4zm9 0h5v3h-5z"/>',
  save:'<path fill="#fed089" d="M2 2h14v2h2v14H2z"/><path fill="#713147" d="M6 2h7v5H6zm-1 8h10v8H5z"/><path fill="#ffd78c" d="M7 12h6v2H7z"/>',
  person:'<path fill="#ffd49a" d="M8 2h4v1h2v5h-2v2H8V8H6V3h2zM5 11h3v2h4v-2h3v1h2v2h1v4H2v-4h1v-2h2z"/><path fill="#b86754" d="M8 15h4v2H8z"/>',
  settings:'<path fill="#fed184" d="M2 4h16v2H2zM2 9h16v2H2zM2 14h16v2H2zM5 3h4v4H5zM12 8h4v4h-4zM6 13h4v4H6z"/>'
 };
 return '<svg aria-hidden="true" class="homeGlyph" viewBox="0 0 20 20" shape-rendering="crispEdges">'+glyphs[name]+'</svg>'
}
function menuHeading(title){
 const icon='<svg viewBox="0 0 15 22" shape-rendering="crispEdges" aria-hidden="true">'+$('brand').innerHTML+'</svg>';
 return '<div class="folioTop">'+icon+'<h2 id="dialogTitle" tabindex="-1" autofocus>'+title+'</h2></div>'
}
// Menu rows only take the player to another screen. End, buy and reset
// actions are kept separate, with an explicit confirmation step.
function menuItem(name,action,icon,detail='',id=''){
 const badge=icon==='help'?titleArt.icon('book'):homeGlyph(icon);
 return '<button type="button" '+(id?'id="'+id+'" ':'')+'class="navItem" onclick="'+action+'">'+badge+'<b>'+name+'</b>'+
  (detail?'<span>'+detail+'</span>':'')+'<i aria-hidden="true"></i></button>'
}
function menuGroup(items){
 return '<div class="navGroup">'+items.join('')+'</div>'
}
// Remember the reader’s place, including expanded rows, on a round trip.
function rememberPane(){
 const pane=box.querySelector('.folioScroll, .menuBody');
 if(!pane)return ()=>{};
 const y=pane.scrollTop;
 // A cleared miss can disappear or move between visits. Use its question
 // code, otherwise keep the original positional behavior for static lists.
 const open=new Map([...pane.querySelectorAll('details')].map((el,i)=>[el.dataset?.restore??i,el.open]));
 return ()=>{
  const next=box.querySelector('.folioScroll, .menuBody');
  next?.querySelectorAll('details').forEach((el,i)=>{
   const key=el.dataset?.restore??i;
   if(open.has(key))el.open=open.get(key)
  });
  if(next)next.scrollTop=y||0
 }
}
function answerPad(action,choices){
 return '<div class="answerPad" role="group" aria-label="Quick answers">'+[0,1,2,3].map(i=>
  '<button type="button" onclick="'+action+'('+i+')" aria-label="Answer '+('ABCD'[i])+
  (choices?.[i]?' · '+subjectLabel(choices[i]).replaceAll('"','&quot;'):'')+'">'+('ABCD'[i])+'</button>').join('')+'</div>'
}
// Keep each live call in its own column until it leaves. Time priority
// changes only the highlight and the destination of Serve next.
function placeCall(t,p,slots){
 const queue=$('queue');
 if(queue.dataset.slots!==String(slots)){
  queue.dataset.slots=String(slots);
  queue.style.setProperty('--slots',slots)
 }
 const taken=n=>calls.some(c=>c!==t&&c.party.callSlot===n);
 if(!Number.isInteger(p.callSlot)||p.callSlot<1||p.callSlot>slots||taken(p.callSlot)){
  p.callSlot=1;
  while(taken(p.callSlot))p.callSlot++
 }
 t.quick.style.setProperty('--slot',p.callSlot)
}
function priorityTable(){
 return calls.reduce((next,t)=>next&&next.left<=t.left?next:t,null)
}
function serveFirst(){
 if(box.open||inLobby||s.pending)return;
 if(privateEvent.pending())return privateEvent.show();
 const t=priorityTable();
 if(!t&&canSkipServiceWait())return skipServiceWait();
 if(t&&t!==target)go(t.x,t.y,t)
}
function serviceShortcut(){
 const b=$('serveNext'),t=priorityTable(),enRoute=t&&target===t;
 const host=privateEvent.pending();
 const idle=!t&&canSkipServiceWait(),done=idle&&readyForReport();
 const solo=calls.length===1;
 let label=enRoute?'On the way':'Serve next',info=t?'Table '+(t.i+1):'No calls';
 if(host){
  label='Return to host';info='Paused'
 }else if(solo){
  label=enRoute?'On the way':t.party.heldQuestion?'Resume T'+(t.i+1):'Serve table '+(t.i+1);
  info=(enRoute?'T'+(t.i+1)+' · ':'')+(s.free?.untimed?'Untimed':clock(t.left))
 }else if(idle){
  label=done?closingAction():'Next guest';
  info=done?'':'Skip wait'
 }
 const warning=!!t&&timeWarning(t.left);
 const key=calls.length+info+label+warning+(t?.flight?'flight':t?.check||t?.occasion||(t?.tableside?'tableside':''));
 if(key===b.dataset.step)return;
 b.dataset.step=key;b.disabled=(!t&&!idle&&!host)||!!enRoute;
 b.classList.toggle('skipWait',idle);
 b.classList.toggle('oneTable',solo);
 b.classList.toggle('tableDue',warning);
 b.classList.toggle('urgent',solo&&!s.free?.untimed&&t.left<=20&&!enRoute);
 for(const call of calls)call.quick.classList.toggle('firstClock',t===call&&!s.free?.untimed);
 const heading=$('serveLabel');
 // Let the number finish each fade even as the clock updates.
 if(heading.textContent!==label){
  if(solo&&!enRoute)heading.innerHTML=(t.party.heldQuestion?'Resume T':'Serve table ')+tableDigits(t.i+1);
  else heading.textContent=label
 }
 const special=solo&&t.quick.dataset.party;
 const status=$('serveStatus');
 if(solo){
  const prefix=enRoute?'T'+(t.i+1)+' · ':'';
  const key=(special||'')+prefix;
  if(status.dataset.clock!==key){
   status.dataset.clock=key;
   status.innerHTML=(special?(t.flight?tastingNight.icon():celebrations.badge(special))+' ':'')+(enRoute?'T'+tableDigits(t.i+1)+' · ':'')+'<time></time>'
  }
  status.querySelector('time').textContent=info.slice(prefix.length)
 }else{
  delete status.dataset.clock;
  if(t){
   if(status.textContent!==info)status.innerHTML='Table '+tableDigits(t.i+1)
  }else status.textContent=info
 }
 b.setAttribute('aria-label',label+(info?' · '+info:'')+(t?.flight?' · Wine flight':t?.tableside?' · Tableside service':t?.check?' · '+bottleCalls.label(t.check):t?.occasion?' · '+celebrations.label(t.occasion):''));
 b.classList.toggle('walking',!!enRoute)
}
let menuPositions;
function serviceMenus(wines=false,switching=false){
 if(!switching||!menuPositions){
  // A custom Free Play selection may omit some of the house bottles.
  // Never introduce an unavailable bottle or filter the cellar editor.
  const featured=regionalNight.bottles().length;
  const scope=featured?'Regional wines':presets[s.l].every(id=>s.ids.includes(id))?
   houseWineLabel(s.l):'';
  menuPositions={scope,selection:new Set(featured?regionalNight.bottles():presets[s.l])}
 }
 else{
  if(menuPositions.wines===wines)return;
  if(menuPositions.wines){
   // Service is paused here. Keep this menu's rows, filters and expanded
   // groups for a round trip to Dinner. Release them on Resume service.
   menuPositions.shelf=box.querySelector('.restaurantMenus');
   menuPositions.scroll=box.querySelector('.folioScroll').scrollTop;
   menuPositions.search=box.querySelector('.wineSearch').value;
   menuPositions.hits=$('wineHits').textContent
  }else menuPositions.resumeDinner=rememberPane()
 }
 menuPositions.wines=wines;
 const restore=wines&&menuPositions.shelf;
 const tabs='<div class="folioTabs" role="group" aria-label="Restaurant menus">'+
  ['Dinner','House list'].map((n,i)=>'<button aria-pressed="'+(!!i===wines)+'" onclick="serviceMenus('+!!i+',true)">'+n+'</button>').join('')+'</div>';
 const overview='<div class="sheet restaurantMenus"><p class="kicker">'+levels[s.l]+' · Shift '+s.night+'</p>';
 const content=restore?'':overview+(wines?wineShelf(s.ids,false,regionalNight.bottles()):serviceNight.dinnerNotes()+menuCard(s.night,s.l,true))+'</div>';
 folio('Menus',content,'',()=>{menuPositions=null;closeBox()},'Resume service','serviceMenus',(wines?wineField(regionalNight.shelf(s.ids).length+houseList.items.length,menuPositions.scope):'')+tabs);
 if(restore){
  const pane=box.querySelector('.folioScroll');
  pane.append(menuPositions.shelf);
  box.querySelector('.wineSearch').value=menuPositions.search;
  $('wineHits').textContent=menuPositions.hits;
  pane.scrollTop=menuPositions.scroll
 }else if(!wines){
  if(regionalNight.current())regionalNight.paint();
  menuPositions.resumeDinner?.()
 }
}
function toggleCellarWines(button){
 if(!menuPositions?.wines||!menuPositions.scope)return;
 menuPositions.cellarOnly=!menuPositions.cellarOnly;
 button.setAttribute('aria-pressed',String(menuPositions.cellarOnly));
 sortShelf(box.querySelector('.wineSearch').value)
}
function sortShelf(value){
 const words=drinkTerms(value).split(/\s+/).filter(Boolean);
 const matches=matchDrinks(words);
 const only=menuPositions.cellarOnly,filtered=only||words.length>0;
 const pane=box.querySelector('.folioScroll, .menuBody');
 // Reuse the rendered rows while typing and across Dinner tab changes.
 const groups=menuPositions.rows??=Array.from(box.querySelectorAll('.wineGroup'),group=>({
  group,counter:group.querySelector('.wineCount'),
  bottles:Array.from(group.querySelectorAll('[data-bottle]'),row=>{
   const key=row.dataset.bottle;
   return {row,selected:menuPositions.selection?.has(+key),text:key[0]==='h'?drinkSearch.get(key):wineSearch[+key]}
  })
 }));
 // A filtered list opens only matching sections. Keep the original browsing
 // position, including when the player checks Dinner mid-search.
 if(filtered&&!menuPositions.browse)menuPositions.browse=rememberPane();
 let count=0,total=0;
 for(const {group,counter,bottles} of groups){
  let n=0;
  for(const {row,text,selected} of bottles){
   total++;
   const hide=!!(only&&!selected)||!matches(text);
   if(row.hidden!==hide)row.hidden=hide;
   if(!hide)n++
  }
  if(filtered&&group.open!==(n>0))group.open=n>0;
  if(group.hidden!==(n===0))group.hidden=n===0;
  count+=n;
  if(counter.textContent!==String(n))counter.textContent=String(n)
 }
 for(const heading of box.querySelectorAll('.listFamily')){
  let el=heading.nextElementSibling;
  while(el?.classList.contains('wineGroup')&&el.hidden)el=el.nextElementSibling;
  heading.hidden=!el?.classList.contains('wineGroup')
 }
 $('wineHits').textContent=menuPositions.scope?String(count):count+' / '+total;
 $('noWines').hidden=count>0;
 if(!count&&menuPositions.scope)$('noWines').textContent=only?'No match. Tap “'+menuPositions.scope+'” to search all drinks.':'No drinks found. Try another name or ingredient.';
 if(!filtered&&menuPositions.browse){
  menuPositions.browse();menuPositions.browse=null
 }else pane.scrollTop=filtered?(box.querySelector('.wineGroup:not([hidden])')?.offsetTop||0):0
}
function foldWine(v){return v.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase()}
// Partial names still work while typing. Exact short drink names keep
// "gin" distinct from ginjo and ginger, and "port" from porter or Portugal.
function matchDrinks(words){
 const parts=words.map(w=>/^(gin|rum|ipa|ale|port|rye|beer|red|sec|sake|rose|dry)$/.test(w)?' '+w+' ':w);
 return text=>parts.every(word=>(' '+text+' ').includes(word))
}
function drinkTerms(v){
 return foldWine(v).replace(/[’']/g,'').replace(/[-·.,/]/g,' ').replace(/whiskey/g,'whisky').replace(/\bamari\b/g,'amaro')
}
const wineSearch=cellar.map(w=>drinkTerms([groups[w.color],w.label,w.country,w.style,w.grape,w.fruit,w.region].join(' ')));
const drinkSearch=new Map(houseList.items.map(w=>[w.key,drinkTerms(w.terms)]));
function wineField(total,scope=false){
 const input='<input type="search" class="wineSearch" aria-label="Filter drinks" autocomplete="off" placeholder="'+(scope?'Search':'Drink, grape or region')+'" oninput="sortShelf(this.value)" enterkeyhint="done">';
 const count='<output id="wineHits" aria-label="Matching drinks">'+(scope?total:total+' / '+total)+'</output>';
 if(!scope)return '<div class="filterBar">'+input+count+'</div>';
 const mark='<svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true" shape-rendering="crispEdges">'+
  '<path class="filterGlyph" d="M1 2h14v2h-2v2h-2v2H9v5H7V8H5V6H3V4H1z"/><path class="checkGlyph" d="M1 7h3v2h2v2h1V9h2V7h2V5h2V3h2v4h-2v2h-2v2H9v2H5v-2H3V9H1z"/></svg>';
 return '<div class="filterBar bistroFilter"><div class="drinkQuery">'+input+count+'</div>'+
  '<button type="button" aria-pressed="'+!!menuPositions.cellarOnly+'" onclick="toggleCellarWines(this)">'+mark+scope+'</button></div>'
}
// Mobile browsers can show the keyboard without resizing the layout viewport.
if(window.visualViewport){
 const viewport=window.visualViewport;
 const fitSearch=()=>{
  if(!box.open||!document.activeElement?.matches('.wineSearch,.jrInput,.qf-note')||viewport.scale>1){
   box.style.removeProperty('--keyboard');return
  }
  const hidden=Math.max(0,window.innerHeight-viewport.height-viewport.offsetTop);
  box.style.setProperty('--keyboard',Math.round(hidden)+'px')
  if(hidden>0&&document.activeElement.matches('.qf-note'))document.activeElement.scrollIntoView({block:'nearest'})
 };
 viewport.addEventListener('resize',fitSearch);
 viewport.addEventListener('scroll',fitSearch);
 document.addEventListener('focusin',fitSearch);
 document.addEventListener('focusout',()=>box.style.removeProperty('--keyboard'));
 document.addEventListener('keydown',e=>{
  if(e.key==='Enter'&&!e.isComposing&&e.target.matches?.('input.wineSearch,input.jrInput'))e.target.blur()
 })
}
// For long explanations keep the question still and switch the area below it.
function showLessonResult(){
 box.querySelector('.answerPad').hidden=true;
 $('lessonNext').disabled=false;
 const pane=box.querySelector('.folioScroll');
 if(pane.scrollHeight>pane.clientHeight+1){
  $('lessonToggle').hidden=false;
  box.querySelector('.lessonOptions').hidden=true
 }
}
function switchLessonResult(){
 const choices=box.querySelector('.lessonOptions'),show=choices.hidden;
 choices.hidden=!show;box.querySelector('.explainStudy').hidden=show;
 $('lessonToggle').textContent=show?'Explanation':'Show choices'
}
;
/* lobby.js */
// The title scene is a separate canvas. No party objects or clocks are shared with it.
let heldFree=null,frontBack=()=>{},freeDraft,focusIndex=0;
const previousKey='sommCareerArchive';
const summaryOf=o=>levels[o.l]+' · Shift '+o.night+' · '+(Number.isFinite(o.rep)?o.rep:0)+' rep';
function parseBackup(raw){
 try{const old=JSON.parse(raw);if(validCareer(old))return old}catch{}
}
function backup(){return parseBackup(read(previousKey))}
function selectTitle(i){
 const buttons=[...$('choices').children];
 focusIndex=(i+buttons.length)%buttons.length;
 buttons.forEach((btn,j)=>btn.classList.toggle('chosen',j===focusIndex))
}
function titleKeys(e){
 if(['ArrowDown','ArrowUp','ArrowLeft','ArrowRight'].includes(e.key)){
  e.preventDefault();
  const modes=[...$('choices').children];
  const buttons=[...modes,$('profileButton'),$('instructions'),$('settingsButton')];
  // Move between the three visual rows, keeping the nearest column.
  const routes={ArrowUp:[0,0,0,1,1,2],ArrowDown:[1,3,5,3,4,5],
   ArrowLeft:[0,1,1,3,3,4],ArrowRight:[0,2,2,4,5,5]};
  const active=buttons.indexOf(e.target);
  buttons[routes[e.key][active<0?focusIndex:active]].focus()
 }else if(!e.repeat&&(e.key==='Enter'||e.code==='Space')&&!e.target.closest?.('button')){
  e.preventDefault();$('choices').children[focusIndex].click()
 }
}
function renderTitle(){
 const primary=careerExists?'Continue Career':'Career Mode';
 const status=s.briefing==='promotion'?'Promotion':s.briefing==='menu'?'Briefing':
  s.pending?'Paused':s.offer?'Job offer':s.done>=shiftSize()&&s.record?.reports?.[0]?.night===s.night?'Report':'Paused';
 const careerDetail=careerExists?levels[s.l]+' · Shift '+s.night+' · '+status:'The Corner Bistro · 4 tables';
 const opts=[
  [primary,careerExists?continueCareer:()=>startCareer(),'play'],
  ['Free Play',freePanel,'free'],['Academy',()=>academy.open(),'study']
 ];
 $('choices').replaceChildren();
 for(const [idx,[label,action,icon]] of opts.entries()){
  const button=document.createElement('button');
  button.className='carve '+icon;
  const sub=idx===0?careerDetail:idx===1&&heldFree?'Run paused':'';
  button.innerHTML=homeGlyph(icon)+'<span>'+label+(sub?'<small>'+sub+'</small>':'')+'</span>';
  button.onclick=()=>action();
  if(!idx&&careerExists)button.title=summaryOf(s);
  button.onfocus=()=>selectTitle(idx);
  button.onpointerenter=e=>{if(e.pointerType==='mouse')selectTitle(idx)};
  $('choices').append(button)
 }
 $('profileButton').innerHTML=homeGlyph('person')+'Profile';
 $('instructions').innerHTML=titleArt.icon('book')+'Help';
 $('instructions').setAttribute('aria-label','How to play');
 $('settingsButton').innerHTML=homeGlyph('settings')+'Settings';
 $('titleNote').textContent=unreadable?'Unrecognized save. Your data has been left untouched.':storageWarning;
 selectTitle(0);
 titleArt.invalidate()
}
function clearFloor(){
 menuPositions=null;delete $('serveNext').dataset.step;
 celebrations.clearNotice();
 $('queue').replaceChildren();$('markers').replaceChildren();
 calls=[];target=null;path=[];active=false;walking=false;keys={};review=null;face=0;say('',0);
 exposure=undefined
}
function home(){
 if(inLobby){closeFront();return}
 bistroHintAge=null;
 if(s.free){
  if(!s.ended&&(s.done<shiftSize()||s.pending||!dinnerComplete())){
   s.position=servicePosition();heldFree=s
  }
 }else{save();careerExists=true}
 inLobby=true;pausedGuest=null;
 closeBox();clearFloor();
 if(savedService){s=savedService;savedService=null}
 document.querySelector('main').hidden=true;$('lobby').hidden=false;document.body.classList.add('atTitle');
 renderTitle();window.scrollTo(0,0)
}
function closeFront(){
 viewedBackup=undefined;
 if(!inLobby){pause();return}
 refreshSelectedPin();
 box.close();screen='';wakeGame()
}
function front(title,html,back=closeFront,actions='',label='Back',tools=''){
 frontBack=back;
 const exit=label?'<button class="menuReturn" '+(/^(Back|Settings)/.test(label)?'data-back ':'')+'onclick="frontBack()">'+label+'</button>':'';
 modal(title,'<div class="menuBody" tabindex="0">'+html+'</div><div>'+tools+'<div class="menuTray">'+exit+actions+'</div></div>','front');
}
function enterService(){
 if(box.open)box.close();screen='';clearFloor();inLobby=false;
 $('lobby').hidden=true;document.querySelector('main').hidden=false;document.body.classList.remove('atTitle');
 layout();
 const pos=s.position;
 if(pos?.level===s.l&&(pos.layout??22)===floorVersion()&&free(pos.x,pos.y)){player.x=pos.x;player.y=pos.y;face=pos.face||0}
 restoreGuestRules();rotation();refreshQuestionTiers();hud();
 if(!s.free){ensureRecord();serviceNight.prepare()}
 if(!s.free&&s.briefing)openBriefing();
 else{
  restoreService();
  // Rebuild the path only for the original, still-waiting party.
  const walk=pos?.walk;
  if(pos?.level===s.l&&walk?.night===s.night&&Number.isInteger(walk.order)&&!box.open&&!s.pending){
   const t=calls.find(c=>c.i+1===walk.table&&c.party.callOrder===walk.order&&c.left>0);
   if(t)go(t.x,t.y,t)
  }
  serviceHint()
 }
 save();last=performance.now();previousPlayer=null;lastPaint=-Infinity;window.scrollTo(0,0);wakeGame()
}
function currentSave(){
 if(!unreadable&&read('lastPourV3')===diskCareer)return true;
 front('Save protected','<p>Your local save changed or could not be read. Reload to check for a newer save. Your original data is still in this browser.</p><button class="gold" onclick="location.reload()">Reload</button>');
 return false
}
function continueCareer(){
 if(!careerExists||!currentSave())return;
 enterService()
}
function careerPanel(){profile()}
// Bind each confirmation to the two saves the player actually saw.
let viewedBackup;
function careerSlots(){
 let current,raw;
 try{
  current=localStorage.getItem('lastPourV3');
  raw=localStorage.getItem(previousKey)
 }catch{return {offline:true,warning:'Storage is unavailable. Changes can’t be saved right now.'}}
 const old=parseBackup(raw);
 const stale=current!==diskCareer;
 const warning=unreadable?'This career couldn’t be read. Your saves have been left alone.':
  stale?'Your career changed in another tab. Reload to see it.':
  storageWarning||(raw!==null&&!old?'The backup couldn’t be read. It won’t be overwritten.':'');
 return {raw,old,stale,warning}
}
function saveProblem(message){
 front('Save protected','<p>'+message+'</p>',careerSaves,'','Back to saves')
}
function checkedSlots(){
 const slots=careerSlots();
 if(slots.warning)return saveProblem(slots.warning);
 if(viewedBackup!==undefined&&viewedBackup!==slots.raw)
  return saveProblem('The backup changed. Check both saves before trying again.');
 viewedBackup=slots.raw;
 return slots
}
function confirmNew(){
 if(!inLobby||!careerExists)return;
 const slots=checkedSlots();if(!slots)return;
 front('Start over at the Bistro?','<p>Move <b>'+summaryOf(s)+'</b> to the backup slot with your purchases.</p>'+
  (slots.old?'<p class="warning">This replaces the backup at '+summaryOf(slots.old)+'.</p>':'')+
  '<p>Start with the house uniform, zero earnings and an empty shift history. You keep your Academy progress and lifetime trophies.</p>',
  careerSaves,'<button class="newSave" onclick="startCareer(true)">Start over</button>','Keep career')
 box.dataset.page='restartCareer'
}
function removeSave(key){
 try{localStorage.removeItem(key);return true}catch{return false}
}
function replaceCareer(next,slots){
 const raw=JSON.stringify(next);
 // Never remove the only copy. If the second write fails, put back the
 // original bytes, including any fields migrated while loading a backup.
 if(careerExists&&!storeValue(previousKey,JSON.stringify(s)))
  return saveProblem('Couldn’t write the backup. Both careers are unchanged.');
 if(!storeValue('lastPourV3',raw)){
  const rolledBack=!careerExists||(slots.raw===null?removeSave(previousKey):storeValue(previousKey,slots.raw));
  return saveProblem(rolledBack?'Couldn’t save the change. Both slots are unchanged.':'Your current career is safe, but the previous backup couldn’t be put back.')
 }
 // A lone backup moves into the empty slot. Leaving it in both slots
 // would count the same career twice in lifetime trophies.
 if(!careerExists&&!removeSave(previousKey)){
  if(removeSave('lastPourV3'))return saveProblem('Couldn’t move the backup. Both slots are unchanged.');
  return saveProblem('Both slots contain the same career. Reload to check your saves.')
 }
 viewedBackup=undefined;diskCareer=raw;
 return true
}
function startCareer(reset=false){
 if(!inLobby||(careerExists&&!reset))return;
 if(!careerExists&&!currentSave())return;
 const next=newCareer();next.attire=starterAttire(reset);
 if(careerExists){
  const slots=checkedSlots();if(!slots)return;
  if(slots.old)next.pastCareers=careerContribution(slots.old);
  if(!replaceCareer(next,slots))return
 }
 // Only a brand new player gets the hint. Reloads, backup swaps and
 // deliberate restarts already know how to get to the first table.
 bistroHintAge=careerExists||reset?null:0;
 s=next;careerExists=true;enterService()
}
function restoreBackup(confirm=false){
 if(!inLobby)return;
 const slots=checkedSlots();if(!slots?.old)return;
 const old=slots.old;
 if(!confirm){
  front('Restore backup?','<p>Return to <b>'+summaryOf(old)+'</b>.</p><p>'+
   (careerExists?'Your current career at '+summaryOf(s)+' will become the backup.':'This moves the backup into your empty career slot.')+'</p>',
   careerSaves,'<button class="gold" onclick="restoreBackup(true)">Restore career</button>','Cancel');
  box.dataset.page='restoreCareer';return
 }
 old.bistroStart??=old.night;
 if(!replaceCareer(old,slots))return;
 s=old;careerExists=true;storageWarning='';renderTitle();careerSaves('Career restored.')
}
function instructions(){
 const steps=[
  ['Serve a table','Tap a table to walk over, or use the bottom button to serve whoever has the least time left. If several tables call, you can pick one from the queue. When the floor is quiet, Next guest skips the wait and starts your walk. On a keyboard, press Space or walk with WASD or the arrow keys.'],
  ['Answer a guest','Tap an answer or its letter. Tap the question to finish the text instantly. Back returns to the floor so you can help another table first. Timers keep running in timed games. Tap the same table to pick up where you left off. Tap the clock or Untimed to pause. On the floor, Main menu pauses service and returns to the title. Timers pause while you read an explanation.'],
  ['Advance in Career','Standard shifts include one food pairing. Finish with at least 60% satisfaction and enough reputation to earn an offer. Correct recommendations earn tips. A perfect dinner earns a bonus.'],
  ['Special guests','Each Career shift at a starred restaurant has a 50% chance of one special table. The hostess announces everyone except the critic. Get the pairing right for a bonus. For VIPs, choose the wine and service in one tap.</p><div class="guestGuide">'+celebrations.kinds.map(k=>{
   const a=celebrations.reward(k,1);
   const perk=k==='regular'?'+$5–15 · +1 rep':a.rep?'+'+a.rep+' reputation':a.bonus?'+'+cash(a.bonus):a.satisfaction?'+'+a.satisfaction+' satisfaction':'Double tip';
   return '<div>'+celebrations.badge(k)+'<span>'+celebrations.topic(k)+'</span><b>'+perk+'</b></div>'
  }).join('')+'</div><p>Regulars remember a wine you paired successfully on an earlier starred shift. Get their next pairing right for +1 reputation and an extra $5. Their second happy return earns $10 extra, then $15 each time.</p><p>Satisfaction stops at 100%. Leftover points cover later misses this shift. The usual penalties still apply.'],
  ['Undercover critics','About one in ten starred Career shifts has a critic, included in that 50%. They visit unannounced. Answer both requests at their table correctly and reach 80% satisfaction for four stars. A perfect shift earns five. Either earns $40 and 8 reputation. Read The Evening Review at closing or in Profile → History.'],
  ['Wine faults','On 5% of starred Career shifts, look for the '+celebrations.badge('fault')+' bottle check. Read the guest’s concern and the note below it. At one star, choose the likely cause or the next step. At two or three stars, pick both in one tap.</p><p>A bottle check takes one regular request on a night without a special guest. A correct call earns the usual tip and 3 reputation. Review missed checks in the Academy.'],
  ['Bottle service','On a separate 5% of starred Career shifts, look for the '+celebrations.badge('bottleService')+' bottle and glass. Help a guest with a cork, sediment, decanting, temperature, glassware or Champagne. Read the note under their question and choose one action or sequence.</p><p>This takes one regular request. A correct answer earns the usual tip and 3 reputation. Retry misses in the Academy.'],
  ['Guest recovery','Look for the '+celebrations.badge('recovery')+' heart in a speech bubble on 5% of starred Career shifts. Help a guest who dislikes a wine, suspects cork taint, changes their budget or needs an alternative. Read the table note and choose one response.</p><p>A good recovery earns the usual tip and 3 reputation, plus up to '+guestRecovery.satisfaction+' satisfaction points for this shift. Satisfaction tops out at 100%. Retry misses in the Academy.'],
  ['Special nights','Each starred Career shift has a <strong>'+serviceNight.chance*100+'% chance of a special night</strong>, about 1 in 20. The manager briefs you before service. All seven plans are equally likely, and only one happens per shift. Special guests, critics and individual table calls keep their usual chances.</p><p>'+
   celebrations.badge('tableside')+' <strong>Tableside Service</strong><br>Handle the bell table at each of three seatings so the host can seat the next group. Check the plan under Menus → Dinner. Timers pause while you decide. Earn $10 on your first try or $5 on your second. Three first-try successes earn the Golden Bell.</p><p>'+
   '<strong>Dinner Rush</strong><br>Several tables order together, parties arrive sooner and one more table can call at a time. You keep your selected timer. Tap Serve next to reach the table with the least time left. Finish at '+dinnerRush.goal+'% satisfaction or higher to earn '+cash(dinnerRush.pay)+' and +'+dinnerRush.rep+' reputation.</p><p>'+
   tastingNight.icon()+' <strong>Tasting Menu</strong><br>Serve five courses at one star, six at two or seven at three. Follow the three glasses to one table for three pours. Timers pause while you choose each wine. Earn '+cash(tastingNight.pay)+' per correct pour. Take a guest question on the last visit. You can skip the wait between calls.</p><p>'+
   '<strong>Wine Pairing Dinner</strong><br>Pair wines with appetizers, entrées and desserts across the room. The sauce, cooking method and guest’s preferences all matter. A table event can take one request. Each correct pairing earns the usual tip. Check your results by course at closing.</p><p>'+
   privateEvent.icon()+' <strong>Private Event</strong><br>The entire room is booked for a wedding, company dinner or celebration. Reserve Champagne for the welcome and toast, choose dinner wines within budget and cue the team before dessert. The kitchen waits for the room between courses. Host decisions pause the timers and pay '+cash(privateEvent.pay)+' each when correct. The manager corrects any misses. Check Menus → Dinner for the plan and wine bill.</p><p>'+
   drinkMark('red')+' <strong>Regional Wine Night</strong><br>One of seven regions takes over the menu. Tap the landscape to explore its map. Look for featured bottles at the top of the House list. Guests ask about the region, which wine to pour and one food pairing. Your usual question setting returns next shift.</p><p>'+
   inspectionNight.icon()+' <strong>Critic Inspection</strong><br>A guide inspector judges the whole room. Finish with at least '+inspectionNight.goal+'% satisfaction, both service checks and the food pairing correct, and no timeouts. Tap Menus → Dinner to check progress. Pass for +'+inspectionNight.rep+' reputation and '+inspectionNight.pay.slice(1).map(cash).join(' / ')+' at one, two or three stars. An undercover critic can review a different table on the same night. The usual 60% job threshold still applies.'],
  ['Practice in Free Play','Quick practice starts four untimed requests, one at a time. It uses your room, difficulty, questions and House list. Start Free Play uses your own length, pace and timer. Le Ciel adds Certified questions and cocktail recipes. Next dinner keeps your settings. Misses go to the Academy and your Career stays separate.'],
  ['Study at the Academy','Open Missed questions to retry a question or review it with Flashcards. Misses and expired questions from Career and Free Play appear automatically. Star cards for a personal deck. Again and Hard bring cards back sooner. Correct quiz answers clear misses. Practice leaves Career scores alone.'],
  ['Try Blind Tasting','Explore five clues and pick the main grape. Easy gives three free hints, Medium two and Hard one. A match earns two points and a close call earns one. Unscored lets you taste and reveal. Tap Academy to leave and pick up where you stopped.'],
  ['Taste a real bottle','In Academy, open Tasting Journal. Record your impressions, lock a guess, then fill in the label when the wine is revealed. Your history and patterns stay in this browser, separate from Blind Tasting and Career.'],
  ['Dress for service','Open Profile, then Wardrobe. Try on pieces for free. Wear outfit applies what you own. Review shows the cost of new pieces before you buy. Tap Saved to keep up to three looks. Clothes and tools are cosmetic.'],
  ['Collect bottles','Open Profile, then My cellar. Spend Career pay in the Wine shop or tap an empty spot on a rack. The first rack is free. Tap another rack to preview it. Tap a bottle and choose Move bottle to arrange your display. Your collection stays with its career.'],
  ['Find your things','Profile holds career stats, shift history and the Trophy room. Settings holds sound, accessibility and career saves. Free Play can resume until you close or reload this page.']
 ];
 front('How to play','<div class="help">'+steps.map(([h,p],i)=>'<details '+(i===0?'open':'')+'><summary>'+h+'</summary><p>'+p+'</p></details>').join('')+'</div>',closeFront,'',inLobby?'Main menu':'Back to pause')
}
// Sliders preview continuously. Commit the final value on release, blur,
// leaving Settings or switching apps. Retry blocked writes without losing the live choice.
const settingsStore=(()=>{
 const pending=new Map();
 function stage(key,value){pending.set(key,value)}
 function flush(){
  if(!pending.size)return;
  for(const [key,value] of pending)if(storeValue(key,value))pending.delete(key);
  const note=$('settingWarning');
  if(note)note.textContent=warning()
 }
 function warning(){return pending.size?'Some changes are only saved for this session.':''}
 document.addEventListener('visibilitychange',()=>{if(document.hidden)flush()});
 window.addEventListener('pagehide',flush);
 return {stage,flush,warning,set(key,value){stage(key,value);flush()},get temporary(){return pending.size>0}}
})();
const accessKeys={leftHand:'Left-handed controls',largeText:'Larger text',contrast:'High contrast',still:'Reduce motion',instantText:'Instant question text'};
const systemMotion=matchMedia('(prefers-reduced-motion: reduce)');
let reduceMotion=read('somm.still')==='1';
function syncMotion(){
 const still=reduceMotion||systemMotion.matches;
 document.body.classList.toggle('still',still);
 // Temporary overrides never overwrite the player's independent text preference.
 for(const [key,forced] of [['still',systemMotion.matches],['instantText',still]]){
  const input=$('setting-'+key);
  if(!input)continue;
  input.disabled=forced;
  input.checked=forced||document.body.classList.contains(key);
  $('override-'+key).hidden=!forced
 }
}
systemMotion.addEventListener?.('change',()=>{syncMotion();titleArt.invalidate()});
function access(key,on){
 if(key==='still'){reduceMotion=on;syncMotion();titleArt.invalidate()}
 else document.body.classList.toggle(key,on);
 settingsStore.set('somm.'+key,on?'1':'0')
}
let settingsPosition;
function preferences(restore=false){
 settingsStore.flush();
 const saves=inLobby?'<button class="manageSaves" onclick="openSaves()">Career saves</button>':'';
 const note='<div id="settingWarning" role="status">'+settingsStore.warning()+'</div>';
 const reason={still:'On in device settings',instantText:'On with Reduce motion'};
 const toggles=Object.entries(accessKeys).map(([k,v])=>{
  const hint=reason[k]?'<small id="override-'+k+'" hidden>'+reason[k]+'</small>':'';
  return '<label class="settingRow"><span>'+v+hint+'</span><input role="switch" type="checkbox" id="setting-'+k+'" data-access="'+k+'" '+(document.body.classList.contains(k)?'checked':'')+' onchange="access(this.dataset.access,this.checked)"></label>'
 }).join('');
 front('Settings','<div class="preferencePanel"><h3>Accessibility</h3><div class="preferenceGroup">'+toggles+
  '</div><h3>Audio</h3><div class="preferenceGroup">'+piano.controls()+'</div>'+Studio.settings()+'<div class="qf-entry">'+QuestionFeedback.settings()+'</div></div>',
  ()=>{settingsStore.flush();closeFront()},saves,inLobby?'Main menu':'Back to pause',note);
 box.dataset.page='preferences';
 syncMotion();
 if(restore)settingsPosition?.();
 settingsPosition=null
}
function openSaves(){
 if(!inLobby)return;
 settingsStore.flush();
 settingsPosition=rememberPane();careerSaves()
}
function careerSaves(status=''){
 if(!inLobby)return;
 const slots=careerSlots();
 viewedBackup=slots.raw;
 const entry=(name,summary)=>'<div class="saveSlot"><span>'+name+'</span><b>'+summary+'</b></div>';
 const current=unreadable?'Unreadable save':slots.stale?'Changed in another tab':careerExists?summaryOf(s):slots.offline?'Unavailable':'No career started yet';
 const previous=slots.offline?'Unavailable':slots.old?summaryOf(slots.old):slots.raw===null?'Empty':'Unreadable save';
 const notice=slots.warning?'<p role="alert" class="warning">'+slots.warning+'</p>':
  '<p class="dim">'+(status?'<strong role="status">'+status+'</strong> ':'')+'Your career saves automatically in this browser on this device.</p>';
 const actions=slots.warning?
  (slots.stale?'<button onclick="location.reload()">Reload game</button>':slots.offline?'<button onclick="careerSaves()">Try again</button>':''):
  (slots.old?'<button onclick="restoreBackup()">Restore backup</button>':'')+
  (careerExists?'<button class="newSave" onclick="confirmNew()">Back up and start over</button>':'');
 front('Career saves','<div class="saveManager">'+entry('Current career',current)+entry('Backup',previous)+notice+actions+'</div>',
  ()=>{viewedBackup=undefined;preferences(true)},'','Settings');
 box.dataset.page='careerSaves'
}
const defaultSetup={room:0,mode:'Mixed',difficulty:'Mixed',length:'Standard',volume:1,time:90,untimed:false,pairing:true,ids:all.slice()};
let temporarySetup;
function prefills(){
 try{
  const f=JSON.parse(temporarySetup||read('sommFreeConfig'));
  if(f&&Number.isInteger(f.room)&&levels[f.room]&&['Wine',...modes].includes(f.mode)&&
     ['Mixed',...bands].includes(f.difficulty)&&['Short','Standard','Extended','Endless'].includes(f.length)&&
     [0,1,2,3].includes(f.volume)&&[60,90,120].includes(f.time)&&Array.isArray(f.ids)&&
     f.ids.length>=4&&f.ids.length<=all.length&&new Set(f.ids).size===f.ids.length&&f.ids.every(i=>all.includes(i))){
   return {room:f.room,mode:f.mode,difficulty:f.difficulty,length:f.length,volume:f.volume,time:f.time,
    untimed:f.untimed===true,pairing:f.pairing!==false,ids:f.ids}
  }
 }catch{}
 return {...defaultSetup,ids:all.slice()}
}
// Mount the static room canvas itself. The live floor only reads this layer,
// and the setup and pause cards are never on screen at the same time.
function showFreeRooms(){
 for(const slot of box.querySelectorAll('[data-preview]')){
  const canvas=roomBase(+slot.dataset.preview);
  canvas.className=slot.className;
  canvas.setAttribute('aria-hidden','true');
  slot.replaceWith(canvas)
 }
}
function freeProgress(run){
 const count=run.runDone+run.done;
 const progress=run.free.length==='Endless'?count+' complete':run.done+' of '+run.free.size+' complete';
 return (run.free.quick?'Quick practice':'Dinner '+run.night)+' · '+progress
}
function freeTopic(mode){
 return ({'Wine knowledge':'Wine theory',Wine:'Wine only',Recommendations:'Guest advice'})[mode]||mode
}
let freeExpanded=false,freeScroll=0;
function freePanel(reset=true){
 if(reset&&heldFree){
  const run=heldFree,o=run.pending;
  const status=o?'Table '+o.table+' · '+(o.choice?'Answer review':run.free.untimed?'Untimed':clock(o.left)+' left'):run.free.difficulty+' · '+(run.free.untimed?'Untimed':run.time+'s');
  front('Free Play','<div class="runCard"><span class="summaryImage" data-preview="'+run.l+'"></span><h3>'+levels[run.l]+'</h3><p>'+freeProgress(run)+'</p><p>'+status+'</p><p class="dim">Closing or reloading this page ends the run.</p>'+
   '<button onclick="newSetup()">Set up a new run</button></div>',closeFront,'<button class="gold" onclick="resumeFree()">Resume Free Play</button>','Main menu');
  box.dataset.page='freeHold';return showFreeRooms()
 }
 menuPositions=null;
 if(reset){freeDraft=prefills();freeExpanded=false;freeScroll=0}
 const f=freeDraft;
 const select=(label,key,vals,labels=vals)=>'<label>'+label+'<select id="setup-'+key+'" data-key="'+key+'" onchange="setFree(this)">'+vals.map((v,i)=>'<option value="'+v+'" '+(f[key]===v?'selected':'')+'>'+labels[i]+'</option>').join('')+'</select></label>';
 const venue=levels.map((name,i)=>'<button aria-pressed="'+(i===f.room)+'" onclick="setVenue('+i+')"><i data-preview="'+i+'"></i><strong>'+name+'</strong><span>'+(i?'★'.repeat(i)+' · ':'')+rooms[i].plan.length+' tables</span></button>').join('');
 const quick='<button class="quickPractice" onclick="startFree(false,true)">'+homeGlyph('free')+'<span>Quick practice<small>4 untimed requests, one at a time</small></span></button>';
 const topics=['Mixed','Wine','Beyond wine','Recommendations','Wine knowledge'];
 front('Free Play','<div class="freeSetup"><div class="setupRooms" role="group" aria-label="Restaurant">'+venue+'</div>'+
  '<div class="setupRows">'+select('Difficulty','difficulty',['Mixed',...bands])+select('Length','length',['Short','Standard','Extended','Endless'])+'</div>'+
  '<details id="runOptions" '+(freeExpanded?'open':'')+'><summary>Service options<span id="optionSummary"></span></summary><div class="setupRows">'+
   select('Questions','mode',topics,topics.map(freeTopic))+
   select('Guest pace','volume',[0,1,2,3],['Relaxed','Normal','Busy','Packed'])+
   select('Timer','time',[0,60,90,120],['Off','60 seconds','90 seconds','120 seconds'])+
   select('Food pairing','pairing',['on','off'],['On','Off'])+'</div><p id="freeInfo" class="dim"></p></details>'+
  menuGroup([menuItem('House list','selectWines()','bottle',f.ids.length+' cellar wines')])+
  '</div>',heldFree?()=>freePanel():closeFront,'<button class="gold" onclick="startFree()">'+(heldFree?'New run':'Start Free Play')+'<small id="runLabel"></small></button>',heldFree?'Back':'Main menu',quick);
 box.dataset.page='freeSetup';showFreeRooms();
 $('setup-pairing').value=f.pairing?'on':'off';$('setup-time').value=f.untimed?'0':String(f.time);freeInfo();
 box.querySelector('.menuBody').scrollTop=freeScroll
}
function newSetup(){
 freeDraft=prefills();freeScroll=0;freeExpanded=false;freePanel(false)
}
function rememberSetup(){
 freeExpanded=$('runOptions').open;freeScroll=box.querySelector('.menuBody').scrollTop||0
}
function setFree(select){
 const k=select.dataset.key,v=select.value;
 if(k==='time'){freeDraft.untimed=v==='0';freeDraft.time=Number(v)||90}
 else freeDraft[k]=k==='volume'?Number(v):k==='pairing'?v==='on':v;
 freeInfo()
}
function setVenue(i){
 freeDraft.room=i;
 box.querySelectorAll('.setupRooms button').forEach((b,j)=>b.setAttribute('aria-pressed',i===j));freeInfo()
}
function freeInfo(){
 const f=freeDraft;
 f.size=f.length==='Short'?4:f.length==='Extended'?12:progression[f.room].length;
 $('runLabel').textContent=(f.length==='Endless'?'Endless':f.size+' requests')+' · '+(f.untimed?'Untimed':f.time+'s');
 $('optionSummary').textContent=[freeTopic(f.mode),['Relaxed','Normal','Busy','Packed'][f.volume],f.pairing?'1 pairing':'No pairing'].join(' · ');
 $('freeInfo').textContent=f.room===3?'Certified topics and cocktail recipes included.':'Le Ciel adds Certified topics and cocktail recipes.'
}
function selectWines(){
 rememberSetup();draft=freeDraft.ids.slice();showWines()
}
function showWines(){
 const f=freeDraft,edit=f.pairing||!['Beyond wine','Wine knowledge'].includes(f.mode);
 const ids=edit?all:draft;
 const apply=edit?'<button class="gold" id="useWines" onclick="applyWines()">Use selection<small id="listTotal" aria-live="polite"></small></button>':'';
 menuPositions={};
 front('House list','<div class="sheet restaurantMenus">'+wineShelf(ids,edit)+'</div>',()=>freePanel(false),apply,'Back',wineField(ids.length+houseList.items.length));
 box.dataset.page='houseSetup';
 if(edit)toggleWine()
}
function pickCellar(ids=all){
 draft=ids.slice();
 for(const input of box.querySelectorAll('.wineGroup input[data-id]'))input.checked=draft.includes(+input.dataset.id);
 toggleWine()
}
function toggleWine(input){
 if(input){
  const i=+input.dataset.id;
  if(input.checked&&!draft.includes(i))draft.push(i);
  if(!input.checked)draft=draft.filter(id=>id!==i)
 }
 const need=4-draft.length;
 $('useWines').disabled=need>0;
 $('listTotal').textContent=need>0?'Select '+need+' more':draft.length+' of 52 cellar wines'
}
function applyWines(){
 if(box.dataset.page!=='houseSetup'||draft.length<4)return;
 freeDraft.ids=draft.slice();freePanel(false)
}
function startFree(confirm=false,quick=false){
 if(!inLobby||!freeDraft)return;
 if(heldFree&&!confirm){
  rememberSetup();
  front('Replace paused run?','<p>'+(quick?'Quick practice':'A new run')+' will replace your paused dinner at '+levels[heldFree.l]+'. Your Career stays saved.</p>',()=>freePanel(false),'<button class="newSave" onclick="startFree(true,'+quick+')">Replace run</button>','Cancel');
  box.dataset.page='freeReplace';return
 }
 // A quick dinner borrows the chosen room and subject. Keep the regular
 // timer, length and guest volume for the next visit to setup.
 const settings=JSON.stringify(freeDraft);
 temporarySetup=storeValue('sommFreeConfig',settings)?null:settings;
 const f={...freeDraft,ids:freeDraft.ids.slice()};
 if(quick)Object.assign(f,{quick:true,size:4,length:'Short',untimed:true,volume:0});
 heldFree={...newCareer(),l:f.room,mode:f.mode,time:f.time,ids:f.ids.slice(),free:f,runDone:0,runCorrect:0,runServed:0};
 resumeFree();
 if(quick)skipServiceWait()
}
// A new button can appear under the thumb after an answer, a replacement
// prompt or the last request. Ignore only a repeated tap on that new button.
const guardedMenus=new Set(['freeSetup','freeHold','freeReplace','houseSetup','preferences','careerSaves','restartCareer','restoreCareer','myCellar','cellarReview','cellarList']);
let lastMenuTap;
function guardMenuTap(event){
 if(inLobby&&!guardedMenus.has(box.dataset.page)&&box.dataset.page!=='geo')return;
 const button=event.target.closest('button');
 if(!button||!event.detail)return;
 const x=event.clientX,y=event.clientY,now=performance.now(),last=lastMenuTap;
 if(last&&last.button!==button&&now-last.now<300&&Math.hypot(x-last.x,y-last.y)<26){
  event.preventDefault();event.stopImmediatePropagation();return
 }
 lastMenuTap={button,x,y,now}
}
box.addEventListener?.('click',guardMenuTap,true);
// The close event can arrive after the next conversation has opened.
// Drop the hidden menu tree only if it still belongs to a closed dialog.
box.addEventListener?.('close',()=>{
 if(box.open)return;
 box.replaceChildren();delete box.dataset.page;
 liveQuestion=null;guestPortrait.release()
});
// The floor shortcut and answer pad occupy the same thumb area.
document.querySelector('main').addEventListener?.('click',guardMenuTap,true);
function resumeFree(){
 if(!inLobby||!heldFree)return;
 savedService=s;s=heldFree;heldFree=null;enterService()
}
function nextWave(){
 if(!s.free||s.ended||s.pending||s.done<shiftSize()||!dinnerComplete())return;
 if(box.open)closeBox();
 s.runDone+=s.done;s.runServed+=s.served;s.runCorrect+=s.correct;
 s.night++;s.done=s.served=s.correct=0;s.outcomes=[];s.sat=100;
 delete s.tierPlan;delete s.floor;
 if(s.free.length!=='Endless'){
  const [x,y]=rooms[s.l].start;
  player={x,y};path=[];target=null;active=true;face=0
 }
 spawn();hud();say('New dinner · '+s.runDone+' requests so far',3);
 if(s.free.quick)skipServiceWait()
}
function endRun(){
 if(!s.free)return;
 s.ended=true;freeResults()
}
function freeResults(){
 const total=s.runDone+s.done,correct=s.runCorrect+s.correct;
 const n=s.ended?total:s.done,right=s.ended?correct:s.correct,answered=s.ended?s.runServed+s.served:s.served;
 const label=s.ended?'Run total':'Dinner '+s.night;
 let body='<small>'+levels[s.l]+(s.free.quick?' · Quick practice':'')+'</small><h3>'+label+' · '+right+' of '+n+' correct</h3>'+
  '<div class="topics"><span><b>'+right+'</b>Correct</span><span><b>'+(answered-right)+'</b>Wrong</span><span><b>'+(n-answered)+'</b>Timed out</span></div>';
 if(!n)body='<h3>'+levels[s.l]+'</h3><p>No requests completed.</p>';
 if(!s.ended){
  if(s.runDone)body+='<p class="runTotal">Run total · '+correct+' of '+total+' correct</p>';
  body+='<div class="result"><span>Reputation <b class="yellow">'+s.rep+'</b></span><span>Satisfaction <b>'+s.sat+'%</b></span></div>'
 }
 body+=practiceButton(shiftReview(),'retry');
 const setup='<button class="'+(s.ended?'gold':'changeSetup')+'" onclick="home();freePanel()">Change setup</button>';
 modal('Free Play results',body+(s.ended?'':setup),'end',s.ended?setup:'<button class="gold" onclick="nextWave()">Next dinner</button>');
 box.dataset.page='freeResults'
}
for(const key of Object.keys(accessKeys)){
 if(key!=='still')document.body.classList.toggle(key,read('somm.'+key)==='1')
}
syncMotion();
window.addEventListener('pagehide',()=>save());
renderTitle();
