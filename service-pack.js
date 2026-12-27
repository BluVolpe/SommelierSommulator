/* plates.js */
// One small pixel drawing per named dish. The tabletop, tray and enlarged menu use the same canvas.
const garnish={k:'#372234',b:'#713830',m:'#aa5140',t:'#d78947',c:'#ffd989',w:'#fff9de',y:'#ffbf1f',p:'#fe9a89',r:'#cf292d',o:'#f9692b',g:'#42712b',l:'#9bbe39',s:'#61748b',a:'#b7d1ce',v:'#923951',d:'#4f2924'};
const recipes={
 'Cucumber and dill':'.....g..lg/..glgllgg/.glwllgllg/glwclglwclg/.gllgglllg/.glgllgl.lg/..glwclgg/...gllg',
 'Chili shrimp':'..g.rr...g/.ooor.gooo/owpoo.owpoo/oop..rop.oo/.oop.rrpoo/.ggroo...lg/..oowporg/..oopp.l',
 'Beef skewers':'..bb..dd..g/.bmmb.dmblg/.bbmbbggb./.glgbmbb.r/.brb.glgg/.bmmbrmbb/.bbb.mmbb/..c...c',
 'Salmon blini':'..gl...pg/..powp.ooo/.tcopottppb/btcccbtcctb/.btbbtbbbb/..gppopg./..tcwcct/..btttbb',
 'Ginger pork':'...rr..gl/..btttggl/.bmttcb..g/.bpppmmbby/.bbmtttbc/..btpppmbg/..bbtmbbg/....bb',
 'Strawberry pavlova':'...gl...rr/..rrrg.rpr/.wvrwwwwrr/.cwwrpwwwc/cwwwrrwwwwc/wwcwwwwccww/.ccccccccc/..aaaaaaa',
 'Charred peppers':'..rr..glg/..rorrggll/.robrgllbg/rbro.glglg/rr.yyygg./r.ytyby..g/..yytyygl/...tt',
 'Orange almond cake':'..yygooo/..ocoyoyo/.tccototoo/.cyccccccc/tcoocococct/tcccccccoct/.ttttttttt/..bbbbbbb',
 'Miso scallop':'...ggl..gl/..bbtbgg..g/.tcctcttytb/.bcytytbbtb/.bttbtctctt/..bbctycytb/...gbttttb/..g..bbb',
 'Citrus and fennel':'..g.gl..g/..gllgg.oy/.oyggl.ycyo/oywoawcoyyo/oyyoawwwcc/.owwocwwa/..acwwaal/....lg',
 'Duck confit':'..bbbt..ww/.btmttbw.w/.mtbbttb/.btmtbb.gg/.bbbm.glgl/..b..tcyyt/..tgcyttb/...tttb',
 'Brown butter scallop':'.....gl/..yyyyyg.../..tccct..y/.tcwwcctyyt/.ycwwcctt.y/.ytccct.y/..bbbt.yyg/...gg..yy',
 'Duck with cherries':'..bbm..rr/..bppm.rvr/.bppmbb.b./.mbbbppm.g/.rb.bppmb.l/vrg.bbbb.g/..mmv..mm/..vrrv..',
 'Mushroom tartlet':'...lgg/...bbbbb/..btmttmb/.ttbccbbct/.cbcbtcbct/.ttcbbttct/..bcccttb/...bbbbb',
 'Pepper-crusted beef':'...ddbbd/..dbbdbbb/.dbmbmmbbd/.dpmpmpmdb/.bpppppdbgg/.bbbbbdgll/..mmmb.gl/..bb..m',
 'Lamb with rosemary':'..w....w.lg/..w...ww.g/..ww.ww.g/..bbb.bbgll/.bmppbbmg/.bmppbppmb/..bbbmmpmb/..gg.bbbb',
 'Sole meunière':'..yy...gll/.ywwy.ggl/..yytttccct/.tcwwccwwc/ttcwwcwwct/.ttctctct/..ggtt..yy/...g.....y',
 'Guinea hen with morels':'...ww..db/....w.dbmd/..tccct.bd/.tcycctt..g/.ttccttt.gl/dbbttbbtgg/bmd.bb.g/.d.bb',
 'Beef with shallot jus':'..vp..ggg/.ppvbmb.gl/..bmbmmmb/.bmpppmmb/..mpppbmv/.vbbbmvvv/..mvvm.pp/..mmv...v',
 'Tuna with sesame':'...gl..g/..gccttgl/..tppptcc/.ctrrttppt/.tppptprrt/.cttttpppt/..lg.cttt/...gg..vv',
 'Lamb with thyme':'..ww..glgl/..w..g.g.l/..bb.bgg/..bmbpbb.l/.bgpmbpmbg/.bmpgbpmb/..bb.bbbt/..g.ttt',
 'Venison with juniper':'...bb...vg/..bmpb..gg/.bmpbbmb.v/.bpbbmpbb/.bbbmpbbv/.v.bbbb.gg/..v.vvv..l/...gg...g',
 'Veal with porcini':'..gg..dbbd/..g.bb.ct/.btpccbtct/.bcpcctbbb/.bttccttb/dbbttbb.gl/bctt..bgg/.bb....g',
 'Quail with olives':'...w...w/..ww...w.g/...btctb.gl/.gbtctttb/.gtccctbt/.dbttttbg/..g.bbb.g../.gdg..g.d',
 'Fresh oysters':'..ss...ss/.swas.swas/.sacs.sacs/..ss...ss/....ss..yy/...swasyyc/...sacs/....ss',
 'Garlic bread':'..bbb..bbb/.bcwctbcwct/bwcglbcglct/bcgcwbcwcct/bcwctbcgctt/.tttb.tttb/..bb...bb',
 'Goat cheese ravioli':'..ctc...ctc/.cwwtc.cwwtc/.twyct.tcggt/..ctc.l.ctc/.lg..ctc..l/..g.cwwtc.g/....twyct/.....ctc',
 'Grilled ribeye':'...bbbbb/..bmmbmmbb/.bmbmmbmmmb/bmmbmmbbmpb/bmbmmbmmpbb/bppppppbb.g/.bbbbbb..gl/........lg',
 'Fresh peaches':'..lg..gl/...gggg/.yyooyyoo/ycooyccooo/yoooyyooro/yoorooyroo/.orroorro/..oooooo',
 'Sliced pears':'....g...b/..lcw..lcw/.lcw..lcw/.lww.lcww/lwcwlwcwwlc/lwwblwwblww/.cll.cll.cl',
 'Wellfleet oysters':'...kk..kk/..sawsawsk/.sacssack/.ksskkss.yy/..kk..kk.yc/.sawksawk.g/.sacsacsk/..ss..ss',
 'Caprese salad':'..gl...rrr/.lgrr.rrprr/.rrwwgwwwrr/rprwwwwwlgg/rrwwwgrrrll/.ggl.rrprr/..lg..rrr',
 'Smoked salmon':'..gg...yy/.poooppooy/powoopwooo/oopoopoopo/ooopooopop/.ooopoopo/..gg..oo',
 'Pâté on toast':'....gl..g/..bbggbb/.bpmpbbmpb/bpmpmbpmpmb/bmmmmmbmmmb/tbbbbbttbbt/.ttttttttt/..bbbbbbb',
 'Fried calamari':'...tt..tt/.ytccttccy/yt..ct..tt/.tcctttct..g/..ttcctt.gl/.gtc..ct.l/.l.ttct/....tt',
 'Goat cheese salad':'...glg.lg/.glwwwgllg/llgwwwggwww/glrgllrlwwg/.glwwwllggl/.rlwwwgllg/..glllggr',
 'Shrimp cocktail':'..pp..ppp/.powp.pwop/.po.pwp.op/..o.rrr.o/...rrrrr/...krrrk/....aka/.....s/....sss',
 'Tomato bruschetta':'..gr..rg/.rroggorr/.orgrogrrrg/tccrrccroct/btccctcccct/.bbbttbbbt/..bbbbbbb',
 'Prosciutto and melon':'..p...pp/.ppmooopmp/lccpmpccpml/glccpmccclg/.glccppclg/..glllllg/....ggg',
 'Mussels in white wine':'..kk.kk.k/.kykskcksk/kskkskkkyk/kckskykksk/.kkkykskk/.cckkkccc/..ccgclg',
 'Roast duck':'..bbb...lg/.bppmb.glg/bpppmbbb.l/bmbbbppmb/.bbpppmbb/r.bmbbbmmb/.rrbbppmb/.....bbb',
 'Spaghetti Bolognese':'...gg.ll/..yyrgcyy/.cyrrrmcyc/ycrmmorrccy/cyyrmrryyyc/.ycyycycyc/..cycycyc',
 'Lobster with drawn butter':'o..o...o..o/roor...roor/.rr.oro.rr/..oroporo/..orrroro/...ropor.yy/...oroo.ycy/..orrro.yy',
 'Braised short ribs':'...ddddd/..dbmbbbd/.cdbbbbbdc/..ddddddd/.dddbmbdd/cdbbbbbbddc/.dddddddd/..glg..gl',
 'Rack of lamb':'..c..c..c/..w..w..w/..b..b..b/.bmbbmbbmb/bpmbpmbpmbb/bmbbmbbmbbb/.bbgbbgbbg/..gl.gl.gl',
 'Roast chicken':'...tttt/..tccytt/.tcyyytbtw/.tyyyttbb/.bttttbtbw/..bbbbbtl/..gg...lg',
 'Steak with chimichurri':'..bbbbbbb/.bmmlggmbb/bmglglglmbb/bbmgllgmmbb/.bmmggmmbb/..bbbbbbb/..tty..yy',
 'Thai green curry':'...wwwww/..wwcwwww/.lllglglww/gllclollclg/gloclgllclg/.glglclgll/..ggggggg',
 'Pear tart':'...ttttt/..tcwwcct/.tcwcwcwct/tcwwcwcwwct/tcccgccccct/.ttttttttt/..bbbbbbb',
 'Chocolate cake':'.....rr/....wrww/...dddddd/..dbbbbbbd/.dddddddddd/.dccccccccd/.dbbbbbbbbd/.dddddddddd',
 'Apple tart':'...ttttt/..tccrcct/.tcrcrcrct/tcrcrcrcrct/tcycycycyct/.ttttttttt/..bbbbbbb',
 'Lemon sorbet':'....ggl/..cwwygl/.ywwwcyyy/.ycwycwwcy/..yycwwcy/..aaaaaaa/...sssss/.....s/...sssss',
 'Peach salad':'..gl..glg/.gyyolyyol/lycooyyoolg/glroolgorlg/.gllyyoolg/..gycoolg/...glllg',
 'Crème brûlée':'....rrg/..tbttrtt/.tyttbytyt/tybttytbtyt/.ttttttttt/.wawawawaw/..aaaaaaa',
 'Fresh lychees':'..rrr..gg/.rpvrwwgl/.rrvwwwarr/..wwawwrprr/.wwwarrrvr/.awwarrvr/....vvv',
 'Tiramisu':'....bbbbb/...bdbdbbb/..bbbbbbbbb/.wwwwwwwwwb/.bbbbbbbbbd/.wccwwccwwb/.ddddddddd',
 'Poached pears':'...b...g/..vp...b/..vm..vp/.vppm.vm/.vpmmvppm/vpmmvvpmmv/.vvvrrvvv/..rrrrrr',
 'Pecan pie':'....bbbbb/...btbtbtb/..bmbmbmbmb/.tbtbtbtbtb/.bbbbbbbbbb/.tccccccctt/..tttttttt'
};
const dinnerArt=new Map();
function dishSprite(name){
 if(!dinnerArt.has(name)){
  const c=document.createElement('canvas');c.width=17;c.height=13;
  const brush=c.getContext('2d');
  for(let j=-6;j<=6;j++){
   const w=Math.round(8*Math.sqrt(1-j*j/42));
   brush.fillStyle=Math.abs(j)>4?'#d6b589':'#fffaea';brush.fillRect(8-w,6+j,w*2+1,1)
  }
  const rows=recipes[name].split('/');
  rows.forEach((line,j)=>[...line].forEach((v,i)=>{
   if(v!=='.'){brush.fillStyle=garnish[v];brush.fillRect(i+2,j+Math.floor((13-rows.length)/2),1,1)}
  }));
  dinnerArt.set(name,c)
 }
 return dinnerArt.get(name)
}
const foodUrls=new Map();
function dishIcon(name){
 if(!foodUrls.has(name))foodUrls.set(name,dishSprite(name).toDataURL());
 return '<img alt="" width="34" height="26" style="image-rendering:pixelated;vertical-align:middle" src="'+foodUrls.get(name)+'">'
}
;
/* service.js */
// Party positions live in the career save. DOM markers exist only for calling tables.
function houseWineLabel(level){return ['Bistro wines','Auberge wines','Maison wines','Le Ciel wines'][level]}
const between=(lo,hi)=>lo+Math.random()*(hi-lo);
function frontDoor(level){return rooms[level].entry||(level?115:153)}
// Share the walkable grid with the player. Trace the small set of routes
// once per door and layout, then let each walker consume its own point list.
// The breadth-first search uses the original order to break ties at corners.
const routes=new Map();
function aisleRoute(t,chair,out,kitchen=false){
 const key=floorKey()*3+(kitchen?2:Number(out));
 const id=(table,seat)=>table.i*5+(kitchen?4:table.chairs.indexOf(seat));
 if(!routes.has(key)){
  const door=kitchen?W-frontDoor(s.l):frontDoor(s.l)+(out?6:-6),start=4*Math.round(door/4);
  const {valid,parent,queue}=navFloor(),root=start/4+(64+wallY)/4*stride;
  const neighbors=[stride,-1,1,-stride],paths=new Map();
  parent.fill(-1);parent[root]=root;queue[0]=root;
  for(let i=0,end=1;i<end;i++){
   const v=queue[i];
   for(const d of neighbors){
    const n=v+d;
    if(valid[n]&&parent[n]===-1){parent[n]=v;queue[end++]=n}
   }
  }
  for(const table of tables)for(const seat of kitchen?[table]:table.chairs){
   const endY=table.y-(table.depth===36?40:36);
   let n=seat.x/4+endY/4*stride;
   if(!(parent[n]>=0))throw Error('Blocked aisle at table '+(table.i+1));
   const points=[[seat.x,seat.y],[seat.x,endY]];
   while(n!==root){
    n=parent[n];
    const a=points.at(-2),b=points.at(-1),x=n%stride*4,y=Math.floor(n/stride)*4;
    if((a[0]===b[0]&&b[0]===x)||(a[1]===b[1]&&b[1]===y))points.pop();
    points.push([x,y])
   }
   points.push([start,43+wallY]);
   paths.set(id(table,seat),out?points:points.reverse())
  }
  routes.set(key,paths)
 }
 return routes.get(key).get(id(t,chair)).slice()
}
function hostCount(){return s.l===0?1:2}
function hostStand(slot){return frontDoor(s.l)+(slot===0?1:-1)*(rooms===tallRooms?37:34)}
function hostRoster(f){
 if(!f.hosts){
  f.hosts=Array(hostCount()).fill(null);
  // Keep a host already walking in a previous save.
  if(f.host){f.hosts[0]=f.host;delete f.host}
 }
 return f.hosts
}
function startWalk(p,out){
 const t=tables[p.i],speed=out?between(68,80):between(73,85);
 p.phase=out?'leaving':'entering';
 p.people=t.chairs.map((chair,j)=>{
  const points=aisleRoute(t,chair,out),[x,y]=points.shift();
  return {side:chair.side,x,y,points,speed,dir:out?2:0,look:p.looks[j]}
 });
 // The deeper seats fill first and the aisle seats leave first.
 if(out)p.people.reverse();
 const gap=between(.4,.55);
 p.people.forEach((g,j)=>g.wait=j*gap+(out?0:1.05));
 if(!out){
  const route=aisleRoute(t,t.chairs[0],false).slice(1,-1);
  const hosts=hostRoster(s.floor);
  const slot=hosts.findIndex(h=>!h);
  if(slot<0)return;
  const x=hostStand(slot);
  hosts[slot]={x,y:52+wallY,points:[[x,64+wallY],...route],speed:speed+6,dir:0,wait:.25,
   home:[...route].reverse().concat([[x,64+wallY],[x,52+wallY]]),pause:.55}
 }
}
function walkGuest(g,dt){
 if(g.wait>0){g.wait-=dt;if(g.wait>0)return;dt=-g.wait}
 let distance=dt*g.speed;
 while(distance>0&&g.points.length){
  const [x,y]=g.points[0],dx=x-g.x,dy=y-g.y,len=Math.hypot(dx,dy);
  if(len)g.dir=dx?Math.sign(dx):dy<0?2:0;
  if(len>distance){g.x+=dx*distance/len;g.y+=dy*distance/len;break}
  g.x=x;g.y=y;g.points.shift();distance-=len
 }
}
function partyAt(i){return s.floor.parties.find(p=>p.i===i)}
function reserveTable(i){
 const first=Math.floor(between(0,30));
 // Pick a seat before the kitchen plates dinner. Keep the seat on reload.
 const speaker=(first+i+s.night)%tables[i].chairs.length;
 const p={i,speaker,looks:tables[i].chairs.map((_,j)=>(first+7*j)%30)};
 s.floor.parties.push(p);return p
}
function seatParty(p,phase){
 const t=tables[p.i];p.phase=phase;
 p.people=t.chairs.map(({side,x,y},j)=>({side,x,y,points:[],wait:0,dir:-side,look:p.looks[j]}))
}
// Meal progress is independent of the number of sommelier requests.
function pairedTonight(){return (s.free&&!s.free.pairing)||s.easyNight===s.night&&s.tierPlan?.paired}
function planMeal(p){
 if(s.floor?.pairing&&pairingNight.current())return pairingNight.planMeal(p);
 if(celebrations.specialOrder(p))return;
 if(s.floor?.privateEvent)return privateEvent.meal(p);
 const menu=dinnerMenu(),flight=tastingNight.current();
 if(flight){
  // Every guest receives the same dish at a given point in the menu.
  // The bell tables still call near the start, main and dessert.
  const last=menu.length-1;
  if(!p.willAsk)p.requestCourse=-1;
  else if(tastingNight.featured(p))p.requestCourse=flight.steps[2].course;
  else if(serviceNight.stepAt(p.i+1))p.requestCourse=[0,last-1,last][p.seating];
  else if(!pairedTonight()&&!celebrations.owesPair()&&!bottleCalls.active(p)){
   const order=pick(leastSeen(tonightPairs(s.ids)));
   p.requestCourse=menu.findIndex(row=>row[0][0]===order.dish.split(' · ')[1])
  }else p.requestCourse=s.floor.arrivals.length?Math.floor(Math.random()*menu.length):last;
  p.requestDish=menu[p.requestCourse]?.[0][0];
  p.course=-1;return
 }
 const options=tonightPairs(s.ids);
 // Let the booked bottle arrive with the course on the manager’s sheet.
 if(serviceNight.stepAt(p.i+1)){
  p.course=-1;p.requestCourse=p.seating;
  p.requestDish=pick(menu[p.requestCourse])[0];
  return
 }

 const starters=options.filter(o=>o.dish.startsWith(courses[0]+' · '));
 const firstParty=!s.done&&s.floor.parties[0]===p;
 // Give tables with an early call time for a later conversation.
 if(p.willAsk&&!pairedTonight()&&starters.length&&((!s.l&&p.early)||dinnerRush.current()?.opening.includes(p.i+1))){
  p.requestDish=pick(leastSeen(starters)).dish.split(' · ')[1];
  p.requestCourse=0;p.course=-1;return
 }
 const names=leastSeen(firstParty&&starters.length?starters:options).map(o=>o.dish.split(' · ')[1]);
 const used=new Set(s.floor.parties.map(other=>other.requestDish));
 p.requestDish=pick(names.filter(n=>!used.has(n)))||pick(names);
 p.requestCourse=!p.willAsk?-1:s.free&&!s.free.pairing?(p.early?0:pick([0,1])):pairedTonight()?(p.early?0:pick([0,1,1,2])):menu.findIndex(row=>row.some(d=>d[0]===p.requestDish));
 p.course=-1
}
function placeOrder(p){
 if(p.course==null)planMeal(p);
 const row=dinnerMenu()[++p.course];
 const held=p.course===p.requestCourse&&(s.floor.pairing||!pairedTonight())&&row.some(([name])=>name===p.requestDish);
 p.plates=s.floor.tasting?p.people.map(()=>row[0][0]):p.people.map((_,j)=>held&&j===(p.speaker??0)?p.requestDish:pick(row)[0]);
 p.delivered=0;
 p.inTransit=true
}
function courseWait(p){
 if(tastingNight.current()||privateEvent.current())return between(2.8,4.6);
 const wait=p.course===0?between(5,8):between(7,11);
 return dinnerRush.current()?wait*.75:wait
}
function dinnerComplete(){
 return !s.floor||(!s.floor.arrivals?.length&&!s.floor.parties.length)
}
function deliveryRoute(p){
 const t=tables[p.i],route=aisleRoute(t,t,false,true);
 const [x,y]=route.shift();
 route[route.length-1]=[t.x,t.y-(t.depth===36?29:23)];
 return {x,y,points:route,home:[[x,y],...route].reverse().slice(1)}
}
function startDelivery(p){
 placeOrder(p);
 const roster=[4,1,0,3,2];
 let next=s.floor.nextServer??0;
 while(s.floor.staff.some(w=>w.look===roster[next]))next=(next+1)%roster.length;
 s.floor.nextServer=(next+1)%roster.length;
 s.floor.staff.push({i:p.i,look:roster[next],...deliveryRoute(p),speed:tastingNight.current()||privateEvent.current()?124:98,dir:0,wait:0,drop:0});
 if(p.phase==='ordering')p.phase='waiting'
}
function updateStaff(f,dt){
 const hosts=hostRoster(f);
 for(let slot=0;slot<hosts.length;slot++){
  const h=hosts[slot];
  if(!h)continue;
  walkGuest(h,dt);
  if(!h.points.length){
   if(!h.home)hosts[slot]=null;
   else if((h.pause-=dt)<=0){h.points=h.home;delete h.home;h.dir=2;h.speed=112}
   else h.dir=0
  }
 }
 for(let j=0;j<f.staff.length;j++){
  const w=f.staff[j];
  walkGuest(w,dt);
  if(w.points.length)continue;
  if(!w.home){f.staff.splice(j,1);j--;continue}
  const p=partyAt(w.i);
  w.dir=0;w.drop+=dt;
  if(w.drop<.34)continue;
  w.drop=0;
  if(++p.delivered===p.plates.length){
   p.inTransit=false;
   p.mealWait=courseWait(p);
   if(p.course===tastingNight.finalCourse()){p.dessertTime=0;p.dessertDuration=f.tasting?between(4,6):between(6,9)}
   if(p.phase==='waiting'){
    if(p.willAsk===false){p.phase='dining';p.rest=0}
    else if(p.course===p.requestCourse||tastingNight.step(p)){p.phase='settling';p.timer=between(.65,1.15)}
    else {p.phase='ordering';p.timer=p.mealWait}
   }
   w.points=w.home;delete w.home;save()
  }
 }
}
// The queue contains each unused table once. The service budget and the
// seating plan are independent: some guests simply come in for dinner.
function planSeating(f){
 f.visits??=tables.map(()=>0);
 for(const p of f.parties){
  f.visits[p.i]=Math.max(1,f.visits[p.i]||0);
  p.willAsk??=!['dining','leaving'].includes(p.phase)
 }
 const committed=f.parties.filter(p=>p.willAsk).length;
 const left=Math.max(0,shiftSize()-s.done-committed);
 const open=mix(tables.filter(t=>!f.visits[t.i]).map(t=>t.i));
 if(s.free)open.length=Math.min(open.length,left);
 // Never reopen a completed shift from an earlier save.
 if(s.done>=shiftSize())open.length=0;
 const n=Math.min(open.length,left);
 const slots=Array.from({length:open.length},(_,i)=>i);
 const requests=new Set(n>1?[0,open.length-1,...mix(slots.slice(1,-1)).slice(0,n-2)]:slots.slice(0,n));
 f.arrivals=open.map((i,j)=>({i,willAsk:requests.has(j),early:!s.l&&j<2}));
 f.followUps=left-n;
 celebrations.plan(f)
}
function prepareFloor(theme){
 if(!s.floor||s.floor.night!==s.night||s.floor.level!==s.l){
  s.floor={staff:[],layout:floorVersion(),night:s.night,level:s.l,parties:[],next:0,visits:tables.map(()=>0)};
  if(theme==='tasting')tastingNight.book(s.floor);
  if(s.pending){
   const p=reserveTable(s.pending.table-1);
   seatParty(p,s.pending.choice?'dining':'asking');
   if(s.pending.expired)startWalk(p,true)
  }
 }
 const f=s.floor;
 f.staff??=[];hostRoster(f);
 if(!f.arrivals)planSeating(f);
 return f
}
// Both a reservation led in by a host and a party already at its table
// need the same assigned speaker, wardrobe, regular and critic identity.
function takeReservation(f){
 const slot=f.arrivals.shift();
 f.visits[slot.i]=1;
 const p=Object.assign(reserveTable(slot.i),slot);
 const celebration=celebrations.activeParty(p);
 if(celebration)celebration.seat=p.speaker;
 // Preserve the returning speaker’s face without duplicating it at a nearby seat.
 const regular=f.celebration?.regular;
 if(regular){
  if(celebration)p.looks=p.looks.map((_,j)=>(regular.look+7*(j-p.speaker)+30)%30);
  else p.looks=p.looks.map(n=>n===regular.look?(n+1)%30:n)
 }
 const visit=eveningReview.first(p);
 if(visit)visit.look=p.looks[p.speaker];
 if(f.inspection?.table===p.i+1)f.inspection.look=p.looks[p.speaker];
 return p
}
function spawn(){seatNextParty(prepareFloor())}
function seatNextParty(f){
 if(f.privateEvent||f.next>0||!f.arrivals.length||f.hosts.every(Boolean)||serviceNight.hold(f.arrivals[0]))return;
 const rush=dinnerRush.current(f);
 if(rush&&rush.opening.includes(f.arrivals[0].i+1)){
  // This group orders together, with no active timers at the meeting.
  // Consuming the actual slots prevents duplicate parties on a reload.
  while(f.arrivals.length&&rush.opening.includes(f.arrivals[0].i+1)&&!serviceNight.hold(f.arrivals[0])){
   const p=takeReservation(f);
   seatParty(p,'ordering');p.timer=.4+.15*(f.parties.length-1)
  }
 }else startWalk(takeReservation(f),false);
 f.next=rush?between(1,1.6):between(2.5,4.5)*(s.free?[1.85,1,.62,.28][s.free.volume]:1);
 save()
}
function followUp(f,p){
 if(!f.followUps||p.phase!=='dining'||p.inTransit||!p.served)return false;
 const visit=f.visit;
 if(f.pairing&&p.course<2)return false;
 if(visit&&!visit.missed&&visit.table!==p.i+1)return false;
 // Prefer a new course and a different party. The last remaining diners
 // can pick up a spare question after other tables have timed out.
 if(p.served>1&&(f.arrivals.length||f.parties.some(other=>other!==p&&
   other.phase!=='leaving'&&(other.willAsk||(other.served||0)<2))))return false;
 if(p.course<tastingNight.finalCourse()&&(p.rest>0||p.course===p.lastCourse))return false;
 if(p.rest<=0){
  if(pairedTonight()&&!eveningReview.second(p))p.speaker=((p.speaker??0)+1)%p.people.length;
  p.phase='settling';p.timer=between(.9,1.8);p.willAsk=true;
  f.followUps--;save()
 }
 return p.course===tastingNight.finalCourse()
}
function serveParty(i,expired){
 const p=partyAt(i);
 if(!p)return;
 const occasion=celebrations.activeParty(p);
 if(occasion){occasion.closed=true;celebrations.clearNotice()}
 bottleCalls.finish(p);
 eveningReview.finishFirst(p,expired);
 p.pairHold=false;p.willAsk=false;p.lastCourse=p.course;
 if(expired){
  serviceNight.expire(p);
  if(s.floor.inspection)inspectionNight.late(i+1);
  // Recall a server who was still carrying the next course.
  for(const w of s.floor.staff)if(w.i===i&&w.home){
   w.points=w.home.slice(Math.max(0,w.points.length-1));delete w.home
  }
  p.inTransit=false;p.expired=true;startWalk(p,true)
 }
 else {p.phase='dining';p.served=(p.served||0)+1;p.rest=between(7,10)}
}
// The floor and the thumb controls use the same limit, including Free Play.
function callCapacity(rush=dinnerRush.current()){
 if(rush)return dinnerRush.limit();
 if(!s.free)return 2+s.l;
 return Math.min(tables.length,[1,2,4,6][s.free.volume])
}
function updateDiningRoom(dt,skipping=false){
 const f=s.floor;
 if(!f||f.privateEvent?.ready)return;
 f.next-=dt;updateStaff(f,dt);
 // Only the call queue grows. The kitchen still has five unique servers.
 const capacity=2+s.l,rush=dinnerRush.current(f);
 const callLimit=callCapacity(rush);
 for(let j=0;j<f.parties.length;j++){
  const p=f.parties[j];
  if(p.phase==='entering'||p.phase==='leaving'){
   for(const g of p.people)walkGuest(g,dt);
   if(p.people.every(g=>!g.points.length)){
    if(p.phase==='leaving'){f.parties.splice(j,1);j--}
    else {seatParty(p,'ordering');p.timer=between(.6,1.4)}
    save()
   }
  }else if(p.phase==='ordering'&&(p.timer-=dt)<=0&&f.staff.length<capacity&&(!f.privateEvent||!privateEvent.held(p))){
   startDelivery(p);save()
  }else if(p.phase==='settling'&&(p.timer-=dt)<=0&&calls.length+Number(!!s.pending)<callLimit){
   active=true;f.started=true;p.phase='calling';p.left=p.max=s.time;
   p.callOrder=f.callSequence=(f.callSequence||0)+1;
   createCall(tables[p.i],p);
   if(rush)rush.peak=Math.max(rush.peak,calls.length+Number(!!s.pending));
   save()
  }
  // The kitchen only advances diners who have resolved their request.
  // A full queue can leave the next party settling for an entire course.
  if(p.phase==='dining'){
   p.rest=Math.max(0,p.rest-dt);
   if(followUp(f,p)||p.inTransit||p.pairHold||p.phase!=='dining')continue;
   if(p.course===tastingNight.finalCourse()){
    p.dessertTime=(p.dessertTime||0)+dt;
    if(p.dessertTime>=(p.dessertDuration??7)){
     startWalk(p,true);save()
    }
    continue
   }
   p.mealWait-=dt;
   if(p.mealWait<=0&&f.staff.length<capacity&&(!f.privateEvent||!privateEvent.held(p))){startDelivery(p);save()}
  }
 }
 // Give the hostess her full on-screen time even if seating was skipped.
 if(f.celebration&&!skipping)celebrations.announce(dt);
 // All guests may time out before the Bistro can ask its follow-ups.
 // Only score requests that actually reached the floor.
 if(f.followUps&&dinnerComplete()&&!s.pending&&s.done){
  if(s.free){
   // Another party can take the remaining turns in a long practice service.
   f.visits=tables.map(()=>0);planSeating(f)
  }else{f.followUps=0;f.closedAt=s.done;s.sat=shiftSatisfaction();hud();save()}
 }
 if(f.privateEvent)privateEvent.check(f);
 else if(f.next<=0&&f.arrivals.length)seatNextParty(f)
}
function restoreService(){
 for(const p of s.floor?.parties||[]){
  p.speaker??=0; // Earlier versions always plated pairing requests at the first seat.
  if(p.phase==='asking'&&s.pending?.dish&&!s.pending.choice)p.pairHold=true;
  if(p.phase==='dining'&&p.rest==null){p.rest=10;p.served=1}
 }
 refitFloor();
 spawn();
 const menu=dinnerMenu();
 for(const p of s.floor.parties){
  // An older save may have a single course already plated or on its way.
  if(p.course==null&&!['entering','leaving','ordering'].includes(p.phase)){
   const dish=(s.pending?.table===p.i+1&&s.pending.dish||'').split(' · ')[1]||p.plates?.[0];
   planMeal(p);
   p.course=p.requestCourse=Math.max(0,menu.findIndex(row=>row.some(d=>d[0]===dish)));
   if(!p.plates){
    p.plates=p.people.map(()=>dish||pick(menu[p.course])[0]);p.delivered=p.people.length
   }
   p.inTransit=p.phase==='waiting';p.mealWait=courseWait(p);p.dessertTime=0
  }
  const row=menu[p.course];
  if(row&&p.plates){
   p.delivered??=p.inTransit?0:p.plates.length;
   for(const [seat,plate] of p.plates.entries()){
    if(!row.some(([name])=>name===plate))p.plates[seat]=row[0][0]
   }
  }
 }
 restorePlatedRequest();
 // The order in which parties sat down can differ from the order of their
 // calls. Keep the same buttons under the player's thumb on resume.
 const waiting=s.floor.parties.filter(p=>p.phase==='calling');
 waiting.sort((a,b)=>(a.callOrder||0)-(b.callOrder||0)||a.left-b.left);
 // A pre-v105 Bistro save has no arrival numbers. Preserve its oldest calls first.
 for(const p of waiting){
  if(!p.callOrder)p.callOrder=s.floor.callSequence=(s.floor.callSequence||0)+1;
  createCall(tables[p.i],p)
 }
 active=!!(s.floor.started||s.pending||s.done);
 if(s.pending)showQ();
 else if(privateEvent.pending())privateEvent.show();
 else if(s.done>=shiftSize())finish()
}
function restorePlatedRequest(){
 const old=s.pending;
 if(!old?.dish||old.choice)return;
 const p=partyAt(old.table-1);
 if(!p)return;
 const item=servedRequest(old,p);
 if(item===old){
  if(old.guest&&(old.guest.plate!==speakerPlate(p)||old.guest.seat!==p.speaker))old.guest=seatedSpeaker(p);
  return
 }
 // Only the live question is being repaired. Completed entries are history.
 const {table,left,tierSlotFixed,intro16}=old;
 s.pending={...item,table,left,tierSlotFixed,intro16,guest:seatedSpeaker(p),options:mix(item.options)};
 for(const list of [s.asked,s.history]){
  const i=list?.lastIndexOf(old.code);
  if(i>=0)list[i]=item.code
 }
 remember(item);save()
}
function serviceHint(){
 serviceShortcut();
 const parties=s.floor?.parties||[],closing=s.done>=shiftSize()&&!s.pending;
 const last=tastingNight.finalCourse(),counts=Array(last+1).fill(0);let seated=0;
 for(const p of parties){
  if(p.phase==='entering'||p.phase==='leaving')continue;
  seated++;
  if(!p.inTransit&&p.course>=0&&p.plates)counts[p.course]++
 }
 function set(id,label){const e=$(id);if(e&&e.textContent!==label)e.textContent=label}
 for(let i=0;i<=last;i++)set('plates'+i,String(counts[i]));
 $('art').classList.toggle('lastGuests',closing&&!s.free&&parties.every(p=>p.phase==='leaving'));
 const steps=serviceNight.plan(),flight=tastingNight.current();
 set('seated',privateEvent.current()?privateEvent.summary(s.floor.privateEvent):steps?serviceNight.summary(steps):flight?'T'+flight.table+' · '+flight.steps.filter(v=>v.closed).length+'/3 pours':seated+' / '+tables.length+' tables seated');
 const single=calls.length===1?calls[0]:null;
 set('callTitle',single?single.lastCourse+' for '+single.chairs.length:calls.length?calls.length+(calls.length===1?' table calling':' tables calling'):'Dinner service');
 const hint=closing?(!seated?'Guests are heading out':counts[last]===seated?'Guests are finishing dessert':'Dinner service continues'):
 target?'Walking to the selected guests':
 calls.length?'Tap a table to serve':
 bistroHintAge>=2.5&&!active&&s.l===0&&!s.free&&!s.done?'Tap a table when it calls':
 parties.some(p=>p.phase==='settling')?'Guests are getting settled':
 parties.some(p=>p.inTransit||p.phase==='ordering')?'Servers are bringing food':
 parties.some(p=>p.phase==='entering')?'Guests are arriving':
 seated?'Guests are dining':'Waiting for guests';
 set('hint',hint);
}

// Refit only the furniture and paths when an existing dinner changes orientation.
// The original parties, clocks, orders and the speaker's seat all stay in place.
function refitFloor(){
 const f=s.floor;
 if(!f||f.layout===floorVersion()||f.level!==s.l)return;
 const distance=(walker)=>walker.points.reduce(([total,x,y],[a,b])=>[total+Math.hypot(x-a,y-b),a,b],[0,walker.x,walker.y])[0];
 const length=pts=>distance({x:pts[0][0],y:pts[0][1],points:pts});
 f.hosts=Array(hostCount()).fill(null);
 for(const p of f.parties){
  p.looks=tables[p.i].chairs.map((_,j)=>p.looks[j]??(p.looks[0]+7*j)%30);
  if(p.phase==='entering'||p.phase==='leaving'){
   const before=p.people;
   startWalk(p,p.phase==='leaving');
   p.people.forEach((guest,i)=>{
    const old=before[i];if(!old)return;
    guest.wait=0;
    walkGuest(guest,Math.max(0,distance(guest)-distance(old))/guest.speed);
    guest.wait=Math.max(0,old.wait)
   })
  }else seatParty(p,p.phase)
 }
 // Only servers still carrying plates need a route to the new table.
 f.staff=(f.staff||[]).filter(w=>w.home&&partyAt(w.i)?.inTransit);
 for(const w of f.staff){
  const total=length(w.home),fraction=total?Math.min(1,distance(w)/total):0;
  Object.assign(w,deliveryRoute(partyAt(w.i)));
  walkGuest(w,(1-fraction)*distance(w)/w.speed);
  if(!fraction)w.points=[]
 }
 f.layout=floorVersion()
}
function setFloorOrientation(tall){
 const next=phoneView.phone||tall?tallRooms:wideRooms;
 if(next===rooms)return;
 rooms=next;
 if(inLobby)return;
 const wasActive=active,going=target,old=tables;
 layout();
 tables=tables.map((t,i)=>Object.assign(old[i],t));
 for(const t of calls)locateCall(t);
 refitFloor();
 if(going&&calls.includes(going))go(going.x,going.y,going);
 active=wasActive;
 save()
}
window.addEventListener('resize',()=>setFloorOrientation(portraitScreen.matches));

// Advance only an empty floor queue. Run the real kitchen and host routes
// until a table calls, without ever advancing a live guest clock.
function readyForReport(){
 return s.done>=shiftSize()&&!calls.length&&!(privateEvent.current()?.round<3)&&!tastingNight.current()?.steps.some(v=>!v.closed)
}
function canSkipServiceWait(){
 return !!s.floor&&!privateEvent.pending()
}
function skipServiceWait(){
 if(phoneView.blocked||!canSkipServiceWait()||s.pending||calls.length||box.open||inLobby||stepping)return;
 stepping=true;
 try{
  for(let i=0;i<1800&&!calls.length&&!dinnerComplete()&&!privateEvent.pending();i++)updateDiningRoom(.2,s.l>0)
 }finally{
  stepping=false;checkpointNeeded=false
 }
 say('',0);
 // On a quiet floor the same tap both finds a call and starts
 // the regular walk. From this point all table clocks run as usual.
 if(s.l>0&&s.floor.celebration)celebrations.announce(0);
 const next=priorityTable();
 if(next)go(next.x,next.y,next);
 else serviceHint();
 save();
 if(s.done>=shiftSize()&&dinnerComplete())finish()
}
;
/* piano.js */
// Use a single audio element across shifts. Start on a user gesture for mobile browsers.
const piano=(()=>{
 const track=new Audio();
 track.preload='none';
 track.loop=true;
 track.src='lounge.mp3?v=4d9241cbe52c1202';
 let muted=false,started=false;
 try{muted=localStorage.getItem('sommPianoMuted')==='1'}catch{}
 // Brief sine tones with rounded attacks. Reuse one context for the whole game.
 const levels={music:55,effects:80};
 for(const key of Object.keys(levels))try{
  const saved=localStorage.getItem('sommVolume.'+key);
  if(saved!==null&&/^([0-9]{1,2}|100)$/.test(saved))levels[key]=Number(saved)
 }catch{}
 let context,bus,musicBus,nextTap=0;
 function applyLevels(){
  const enabled=!muted&&!document.hidden;
  const volume=enabled?levels.music/100:0;
  if(musicBus){
   musicBus.gain.cancelScheduledValues(context.currentTime);
   musicBus.gain.setTargetAtTime(volume,context.currentTime,.012)
  }
  else track.volume=volume;
  if(bus){bus.gain.cancelScheduledValues(0);bus.gain.value=enabled?levels.effects/100:0}
 }
 function connect(){
  if(!context){
   const Engine=window.AudioContext||window.webkitAudioContext;
   if(!Engine)return false;
   context=new Engine();
   bus=context.createGain();
   bus.connect(context.destination);
   // A separate gain node keeps music adjustable on mobile Safari.
   try{
    const gain=context.createGain();
    context.createMediaElementSource(track).connect(gain).connect(context.destination);
    musicBus=gain;
    track.volume=1;
    gain.gain.value=levels.music/100
   }catch{}
   bus.gain.value=levels.effects/100
  }
  if(context.state!=='running')context.resume().catch(()=>{});
  return true
 }
 function tone(hz,start,duration,peak){
  const osc=context.createOscillator(),env=context.createGain();
  osc.frequency.value=hz;
  env.gain.setValueAtTime(0,start);
  env.gain.linearRampToValueAtTime(peak,start+.016);
  env.gain.exponentialRampToValueAtTime(.0001,start+duration);
  osc.connect(env).connect(bus);
  osc.onended=()=>{osc.disconnect();env.disconnect()};
  osc.start(start);osc.stop(start+duration+.005)
 }
 function cue(kind){
  if(muted||!levels.effects||document.hidden||performance.now()<nextTap&&kind==='tap')return;
  try{
   if(!connect())return;
   const t=context.currentTime;
   nextTap=performance.now()+(kind==='tap'?185:365);
   if(kind==='tap')tone(349.23,t,.155,.11);
   if(kind==='correct'){
    tone(349.23,t,.24,.115);
    tone(523.25,t+.105,.285,.09)
   }
   if(kind==='wrong')tone(261.63,t,.30,.10)
  }catch{} // Sound is optional even on browsers that block Web Audio.
 }
 function silence(){
  track.pause();
  if(bus)bus.gain.setTargetAtTime(0,context.currentTime,.004)
 }
 function play(){
  if(muted||document.hidden||!levels.music)return;
  try{connect()}catch{}
  if(track.paused)track.play()?.catch(()=>{})
 }
 function controls(){
  return '<div class="mixer">'+Object.entries(levels).map(([key,value])=>
   `<label><span>${key==='music'?'Music':'Buttons & answers'}</span>
   <span class="percent" aria-hidden="true">${value}%</span>
   <input type="range" min="0" max="100" value="${value}" data-volume="${key}" aria-valuetext="${value}%"
    oninput="piano.adjust(this)" onchange="settingsStore.flush()" onblur="settingsStore.flush()"></label>`
  ).join('')+'</div><label class="settingRow" id="pianoToggle">Mute all audio'+
   '<input role="switch" type="checkbox" '+(muted?'checked ':'')+'onchange="piano.toggle(this.checked)"></label>'
 }
 function adjust(input){
  const key=input.dataset.volume,value=Number(input.value);
  if(levels[key]===value)return;
  levels[key]=value;
  input.previousElementSibling.textContent=value+'%';
  input.setAttribute('aria-valuetext',value+'%');
  settingsStore.stage('sommVolume.'+key,input.value);
  started=true;
  if(key==='music'&&!value)track.pause();
  applyLevels();
  if(key==='music')play();
  if(key==='effects')cue('tap')
 }
 function gesture(e){
  if(e.target.closest?.('#pianoToggle,.mixer,#sound'))return;
  started=true;
  play();
  if(e.type==='click'&&e.target.closest?.('button')&&!e.target.closest('.opts'))cue('tap')
 }
 document.addEventListener('click',gesture,true);
 document.addEventListener('keydown',gesture,true);
 function resume(){
  applyLevels();
  if(started)play()
 }
 applyLevels();
 document.addEventListener('visibilitychange',()=>document.hidden?silence():resume());
 window.addEventListener('pagehide',silence);
 window.addEventListener('pageshow',resume);
 return {controls,adjust,answer(correct){cue(correct?'correct':'wrong')},toggle(on){
  muted=on;
  settingsStore.set('sommPianoMuted',muted?'1':'0');
  if(muted)silence();
  else{started=true;resume()}
 }}
})();
;
/* rush.js */
// The opening group comes from the room's actual reservations, including
// any featured guest. Existing saves may have tableside seatings too.
const dinnerRush=(()=>{
 const goal=80,pay=30,rep=3;
 const current=(f=s.floor)=>starredService()&&f?.night===s.night&&f.level===s.l?f.rush:null;
 const limit=()=>3+s.l;
 function book(f){
  // A double booking with tableside service still respects the manager's
  // three seatings. Never bring a later seating forward through a closed door.
  const first=f.arrivals.filter(a=>!a.seating&&a.willAsk).slice(0,s.l+1);
  f.arrivals=first.concat(f.arrivals.filter(a=>!first.includes(a)));
  f.rush={opening:first.map(a=>a.i+1),peak:0}
 }
 function grade(){
  const event=current();
  if(!event)return;
  const met=s.sat>=goal;
  return {peak:event.peak,goal,bonus:met?pay:0,rep:met?rep:0}
 }
 // Pocket watch and place settings on the manager's sheet.
 function watch(){
  return '<svg class="rushWatch" aria-hidden="true" viewBox="0 0 22 24" shape-rendering="crispEdges">'+
   '<path fill="#d5833f" d="M8 0h6v4H8zM4 5h14v2h2v3h2v8h-2v3h-3v2H5v-2H2v-3H0v-8h2V7h2z"/>'+
   '<path fill="#ffcf6d" d="M8 1h6v2H8zM6 4h10v2h3v3h2v8h-2v3h-3v2H6v-2H3v-3H1V9h2V6h3z"/>'+
   '<path fill="#712e40" d="M7 6h8v2h3v3h1v5h-2v2h-2v2H7v-2H5v-2H3v-5h1V8h3z"/>'+
   '<path fill="#ffeec1" d="M10 7h2v6h4v2h-6zM4 12h2v2H4zm6 5h2v2h-2zM5 6h2v2H5z"/></svg>'
 }
 function places(n){
  const four=tables[n-1].chairs.length===4;
  let art='<path fill="#6c3941" d="M7 4h24v16H7z"/><path fill="#b57746" d="M7 3h24v16H7z"/>'+
   '<path fill="#fff0c7" d="M8 4h22v13H8z"/><path fill="#a44650" d="M16 3h6v16h-6z"/>'+
   '<path fill="#f8ca77" d="M18 6h2v8h-2zm-1 2h4v4h-4z"/><path fill="#fffced" d="M18 7h2v3h-2z"/>';
  for(const y of four?[4,12]:[8]){
   art+='<g transform="translate(0 '+y+')"><path fill="#96514b" d="M1 0h5v7H1zm31 0h5v7h-5z"/>'+
    '<path fill="#e19159" d="M1 0h4v5H1zm32 0h4v5h-4z"/>'+
    '<path fill="#b8885a" d="M10 1h5v5h-5zm13 0h5v5h-5z"/><path fill="#fff" d="M11 1h3v4h-3zm13 0h3v4h-3z"/></g>'
  }
  return '<li><svg viewBox="0 0 38 22" aria-hidden="true" shape-rendering="crispEdges">'+art+'</svg>'+
   '<b>Table '+n+'</b><small>'+(four?4:2)+' guests</small></li>'
 }
 function target(){
  return '<div class="rushTarget">'+watch()+'<div><b>Finish at '+goal+'% satisfaction or higher</b>'+
   '<span>Earn '+cash(pay)+' and +'+rep+' reputation</span></div></div>'
 }
 function briefing(covers,booking,steps){
  const first=current().opening;
  const group=['','','two','three','four'][first.length];
  const handoff=steps?' I’ll hold each new seating until you handle the table with the bell.':' I’ll run the door. Start with whoever has the least time left.';
  return '<h3>Dinner Rush</h3><p>“We’ve got '+covers+' covers. Our first '+group+' parties are all here early.'+booking+handoff+'”</p>'+
   (steps?'<div class="rushOpening">Opening together · '+first.map(n=>'T'+n).join(' &amp; ')+'</div>':
    '<div class="rushChart"><h4>Opening together</h4><ul>'+first.map(places).join('')+'</ul></div>')+
   '<div class="rushPace">Up to '+limit()+' requests at once. <b>Serve next</b> takes you to the shortest timer.</div>'+target()
 }
 function notes(){
  if(!current())return '';
  return '<div class="rushNotes"><h3>Dinner Rush</h3><p>Up to '+limit()+' requests can overlap. Use <b>Serve next</b> to reach the table with the least time left.</p>'+target()+'</div>'
 }
 function receipt(r){
  const a=r.rush;
  if(!a)return '';
  const note=a.peak+' request'+(a.peak===1?'':'s')+' at peak';
  return line(watch()+'Dinner Rush<small>'+note+'</small>',
    a.bonus?cash(a.bonus)+' · +'+a.rep+' rep':'Below '+a.goal+'%','rushReceipt '+(a.bonus?'occasionTip':''))
 }
 return {current,limit,book,grade,briefing,notes,receipt,goal,pay,rep}
})();
;
/* tasting-menu.js */
// Menus are fixed for the whole room. A number refers to an existing dish.
// Each named pour has a guest preference and three bottles from this cellar.
// Save menu IDs and bottle order so every return to the table is consistent.
const tastingNight=(()=>{
 const pay=10;
 const menus={
  lake:{
   level:1,name:'Lakeside',
   plates:[0,5,'Brown butter scallop','Duck with cherries',20],
   flight:[
    [0,[1,5,11],'I want to taste the brine. Could we start with a dry Chardonnay without the toast?',
     'Chablis keeps the oyster front and center. Our Sonoma Chardonnay has a much toastier finish.'],
    [2,[5,9,13],'Can we stay with Chardonnay and find something richer for that brown butter?',
     'Sonoma brings toasted hazelnut and ripe lemon to the scallop. It’s a step up in richness from the Chablis.'],
    [3,[38,22,28],'I’d love a light red with the duck. Could you find one with some strawberry to it?',
     'The Central Coast Pinot has soft tannins and strawberry fruit. It lets the cherry sauce come through.']
   ]
  },
  orchard:{
   level:1,name:'The Kitchen Garden',
   plates:[1,10,'Mushroom tartlet','Pepper-crusted beef',21],
   flight:[
    [0,[13,8,5],'I love the smell of that basil. Can we start with a dry white that smells a little like fresh herbs?',
     'Sancerre has a fresh herbal note for the basil and bright acidity for the tomato.'],
    [2,[25,22,20],'I’m ready for a red, but I’d save the big ones for the beef. What’s light and juicy?',
     'Beaujolais is light enough for the tartlet. Its fresh cherry fruit leaves room for a firmer red with the beef.'],
    [3,[22,38,41],'Now for the pepper-crusted beef. Which Cabernet has that dark cherry and vanilla flavor?',
     'The Napa Cabernet brings dark cherry, vanilla and enough grip for the beef after the lighter Beaujolais.']
   ]
  },
  terrace:{
   level:1,name:'The Terrace',
   plates:[6,8,7,'Lamb with rosemary',26],
   flight:[
    [0,[15,7,9],'Could we start with a glass that tastes like lime and passion fruit? Something dry for the shrimp.',
     'Marlborough Sauvignon Blanc has the citrus bite to stand up to cocktail sauce and a tropical fruit note.'],
    [2,[41,28,32],'I’d like a red with the tomato. Which one has a tart cherry taste and a little oregano?',
     'Chianti Classico has the tang to match tomato and a savory edge that echoes the herbs.'],
    [3,[20,25,38],'That was lovely. For the lamb I’d like a firmer red, with blackcurrant and a hint of cedar.',
     'The Cabernet-led Haut-Médoc brings firmer tannins, dark fruit and cedar to the rosemary crust.']
   ]
  },
  coast:{
   level:2,name:'The Coast',
   plates:[4,1,'Sole meunière',10,'Guinea hen with morels',25],
   flight:[
    [0,[0,9,7],'I’d like a dry white with a hint of salt and lime. The calamari already has plenty of lemon.',
     'The saline finish of this Albariño echoes the calamari. Its acidity refreshes the palate after the fried crust.'],
    [2,[3,1,14],'The sole has browned butter. Could the next white bring a little pear and toast?',
     'This Pouilly-Fuissé has ripe pear and toast from oak. It carries more weight than the Albariño without overwhelming the fish.'],
    [4,[35,25,33],'Let’s try a silky red with the morels. I like a little forest floor, but very little grip.',
     'Volnay gives gentle tannins and an earthy note for the morels. Barolo would bring much more grip.']
   ]
  },
  market:{
   level:2,name:'Market Supper',
   plates:[9,2,14,23,'Beef with shallot jus',24],
   flight:[
    [0,[14,13,2],'I like both Loire whites. Which one has more grapefruit and flint for that mussel broth?',
     'Our Pouilly-Fumé leans toward grapefruit and flint. The Sancerre here has more gooseberry.'],
    [2,[2,1,0],'We’re going to use every drop of that butter. Which white has the texture and toasted nuts to match?',
     'Meursault has the creaminess and toasted nut character for the butter. The leaner whites would give more contrast.'],
    [4,[29,20,33],'I’d like a Bordeaux for the beef. Can we keep the tannins soft and get a little plum and cocoa?',
     'The Merlot-led Pomerol has soft tannins, plum and cocoa. Haut-Médoc would be firmer and more cedar scented.']
   ]
  },
  garden:{
   level:2,name:'The Courtyard',
   plates:[5,0,'Tuna with sesame',23,'Lamb with thyme',28],
   flight:[
    [0,[13,5,7],'A dry white with the goat cheese, please. I’d like something lemony that brings out the herbs.',
     'Sancerre has both the acidity to match the cheese and a fresh herb note for the dressing.'],
    [2,[39,22,41],'Could we ease into reds with the tuna? I’d love an Oregon Pinot with tart cherry fruit.',
     'Willamette Valley Pinot Noir brings tart cherry and a lighter touch to seared tuna before the lamb.'],
    [4,[26,42,28],'With the lamb I’d like a fuller Rhône red. More ripe strawberry and dried herbs than smoke.',
     'Our Grenache-led Châteauneuf-du-Pape has ripe strawberry and dried herbs. The Côte-Rôtie leans toward smoked meat.']
   ]
  },
  summit:{
   level:3,name:'Sea to Summit',
   plates:[0,9,'Brown butter scallop',10,23,'Venison with juniper',28],
   flight:[
    [0,[1,3,2],'Can we start with white Burgundy? I’d keep the first glass lean and save the oak for the scallop.',
     'All three are Chardonnay. Our Chablis has no new oak, so the brine comes through before a richer white.'],
    [2,[2,3,5],'Let’s stay in Burgundy. For this sauce I’d like something from the Côte de Beaune with a creamy, nutty finish.',
     'Meursault is in the Côte de Beaune. Its creamy texture and toasted nuts pick up the browned butter.'],
    [5,[42,26,45],'I’d like a Rhône red to finish. Can you find blackberry, violets and a smoky edge for the venison?',
     'Our Côte-Rôtie brings violet and smoked meat alongside blackberry. The southern Rhône choice is softer and more herbal.']
   ]
  },
  forest:{
   level:3,name:'The Woodland',
   plates:[2,5,'Mushroom tartlet',17,23,'Veal with porcini',22],
   flight:[
    [0,[11,12,7],'Can we start just off dry for the salmon? I’d love lime and green apple, without much honey.',
     'The Mosel Kabinett has a little sweetness for the salt and a lime and green apple profile. Our Spätlese is peachier.'],
    [2,[35,39,25],'Could we move to a delicate Pinot with some earthiness? I’d love a Côte de Beaune village with the mushrooms.',
     'Volnay is the Côte de Beaune Pinot here. Its forest floor note suits the mushrooms without a heavy tannic finish.'],
    [5,[33,40,48],'For the porcini I’d like an Italian red with a lot more grip. I love roses and a little tar on the nose.',
     'Barolo brings the rose and tar notes of Nebbiolo, with enough tannin and acidity for the rich porcini sauce.']
   ]
  },
  harbor:{
   level:3,name:'The Harbor',
   plates:[6,4,14,10,23,'Quail with olives',27],
   flight:[
    [0,[0,10,15],'Which dry white will give me lime and a saline finish with the shrimp? I’d skip anything grassy tonight.',
     'The Albariño has a lime and sea salt finish. Our Marlborough Sauvignon Blanc adds a distinct green note.'],
    [2,[3,1,4],'I’d like a fuller Chardonnay with the lobster. Is there one from the Mâconnais with ripe pear and toast?',
     'Pouilly-Fuissé is in the Mâconnais. Its ripe pear and oak notes add richness without the pineapple of our Napa Chardonnay.'],
    [5,[43,45,26],'I’d love Syrah with the quail. Which glass has a peppery finish and a hint of olive?',
     'Our Saint-Joseph has pepper and olive alongside black raspberry. It echoes the garnish without the sweeter spice of the Australian Shiraz.']
   ]
  }
 };
 const current=(f=s.floor)=>starredService()&&f?.night===s.night&&f.level===s.l?f.tasting:null;
 const dish=id=>typeof id==='number'?dishes[id][0]:id;
 const menu=()=>menus[current().id].plates.map(id=>[typeof id==='number'?dishes[id]:[id,[]]]);
 const label=id=>cellar[id].label;
 function book(f){
  const recent=s.record.reports.filter(r=>r.level===s.l&&r.tasting).slice(0,2).map(r=>r.tasting.id);
  const id=pick(Object.keys(menus).filter(key=>menus[key].level===s.l&&!recent.includes(key)));
  const steps=menus[id].flight.map(([course,wines])=>({course,order:mix(wines)}));
  f.tasting={id,steps}
 }
 function assign(f){
  const held=[f.celebration?.table,f.visit?.table,bottleCalls.ticket(f)?.table,...(f.tableside||[]).map(v=>v.table)];
  // Even a two-course visit leaves two ordinary requests in the first seating.
  const slot=f.arrivals.find(a=>a.willAsk&&!a.seating&&!held.includes(a.i+1));
  f.tasting.table=slot.i+1;
  f.arrivals.splice(f.arrivals.indexOf(slot),1);f.arrivals.unshift(slot)
 }
 const featured=p=>p&&current()?.table===p.i+1;
 function step(p){
  if(featured(p))return current().steps.find(v=>v.course===p.course&&!v.closed)
 }
 function pending(){
  const o=s.pending;
  if(o&&!o.choice&&current()?.table===o.table)return step(partyAt(o.table-1))
 }
 const early=v=>v&&v!==current().steps[2];
 const finalCourse=()=>current()?menus[current().id].plates.length-1:2;
 const bonus=v=>v.result==='served'?pay:0;
 const earned=a=>a.steps.reduce((sum,v)=>sum+bonus(v),0);
 const count=a=>a.steps.filter(v=>bonus(v)).length;
 function report(){
  const a=current();
  if(a)return {id:a.id,table:a.table,steps:a.steps.map(({course,result,choice})=>({course,result,choice})),bonus:earned(a)}
 }
 // The same numbered course card is used at lineup, in Menus and at closing.
 function icon(){
  return '<svg class="partyIcon flightMark" aria-hidden="true" viewBox="0 0 20 18" shape-rendering="crispEdges">'+
   '<path fill="#ffd17a" d="M0 3h5v5H3v5h2v1H0v-1h2V8H0zM7 1h6v7h-2v5h2v1H7v-1h2V8H7zM15 3h5v5h-2v5h2v1h-5v-1h2V8h-2zM0 15h20v2H0z"/>'+
   '<path fill="#f9faf5" d="M1 4h3v2H1zM8 2h4v3H8zM16 4h3v2h-3z"/>'+
   '<path fill="#b53657" d="M8 5h4v2H8zM16 6h3v2h-3z"/></svg>'
 }
 function list(a,review=false,bells=false){
  const menu=menus[a.id],next=a.steps.find(v=>!v.closed);
  return '<ol class="courseList">'+menu.plates.map((id,index)=>{
   const name=dish(id),p=a.steps.find(v=>v.course===index),done=p?.result;
   const details=done&&review?'<div class="pourReview">'+(p.choice!=null&&!bonus(p)?'You chose '+label(p.choice)+'. ':'')+
    '<b>'+label(menu.flight[a.steps.indexOf(p)][1][0])+'</b> · '+menu.flight[a.steps.indexOf(p)][3]+'</div>':'';
   const mark=p?done?'<strong class="'+(bonus(p)?'mint':'coral')+'">'+(bonus(p)?'+'+cash(pay):p.result==='late'?'Missed':'Corrected')+'</strong>':icon():'';
   return '<li'+(p&&!review&&p===next&&!s.briefing?' class="nextPour"':'')+'><span>'+(index+1)+'</span>'+dishIcon(name)+'<b>'+name+'</b>'+
    (mark?'<span class="courseMark" aria-label="Flight pour">'+mark+'</span>':'')+(bells?serviceNight.bellNote(index,menu.plates.length-1):'')+details+'</li>'
  }).join('')+'</ol>'
 }
 function card(){
  const a=current(),m=menus[a.id];
  return '<div class="flightNotes"><h3>Tasting Menu</h3><p>'+m.name+' · '+m.plates.length+' courses</p>'+
   '<div class="pourKey">'+icon()+' Table '+a.table+' · '+a.steps.filter(v=>v.closed).length+'/3 pours<span>'+cash(earned(a))+' earned</span></div>'+list(a)+'</div>'
 }
 function briefing(covers,booking,steps){
  const a=current(),m=menus[a.id];
  return '<h3>Tasting Menu</h3><p>“We’ve got '+covers+' covers.'+booking+' I’ve marked three pours for table '+a.table+'.'+
   (steps?' Handle each bell before I seat the next group.':' I’ll wait for your nod between courses.')+'”</p>'+
   '<div class="menuByline"><b>'+m.name+'</b><span>'+m.plates.length+' courses</span></div>'+list(a,false,steps)+
   '<div class="pourKey">'+icon()+' Table '+a.table+'<span>'+cash(pay)+' per correct pour</span></div>'
 }
 function receipt(r){
  const a=r.tasting;
  if(!a)return '';
  return line(icon()+'Tasting menu · '+count(a)+'/3',cash(a.bonus),'occasionTip')
 }
 function review(r){
  const a=r.tasting;
  if(!a)return '';
  return '<details class="planDebrief flightRecap"><summary>Wine flight · Table '+a.table+' · '+count(a)+'/3</summary>'+
   '<div class="menuByline"><b>'+menus[a.id].name+'</b><span>'+menus[a.id].plates.length+' courses</span></div>'+list(a,true)+'</details>'
 }
 function scene(a,index,v){
  const canvas=$('flightScene');
  if(!canvas?.getContext)return;
  const p=partyAt(a.table-1),diner=p.people[(p.speaker+1)%p.people.length];
  const dishName=p.plates[0],room=s.l,menu=menus[a.id];
  const still=document.body.classList.contains('still')||matchMedia('(prefers-reduced-motion: reduce)').matches;
  const start=performance.now(),stamp={};canvas.stamp=stamp;
  const cream='#fff4d4',brass='#f1b756',shadow='#2511298a';
  function draw(now){
   if(!canvas.isConnected||stamp!==canvas.stamp)return;
   const t=still?2:Math.min(2,(now-start)/1000),prior=g;
   g=canvas.getContext('2d');g.save();g.imageSmoothingEnabled=false;
   try{
    g.drawImage(guestPortrait.backdrop(room),-139,0);
    g.save();g.translate(69,0);
    guestPortrait.diner(diner,v.result?(bonus(v)?'happy':'unsure'):'asking',t,still);g.restore();
    r(0,64,232,18,['','#22594b','#743050','#293960'][room]);r(0,64,232,1,cream);
    r(0,78,232,2,brass);r(0,80,232,2,'#7e4036');
    oval(69,73,23,6,shadow);g.drawImage(dishSprite(dishName),48,63,42,16);
    for(const x of [41,94]){
     r(x,67,2,10,ivory);r(x+1,69,1,6,brass);
     if(x===41)r(x-1,66,4,4,cream)
    }
    r(13,69,13,2,brass);r(17,48,5,21,cream);r(20,48,2,20,brass);
    oval(19,44,2,4,'#fe9a36');r(19,41,1,5,ivory);glow(19,44,18);
    r(113,65,108,10,ink);r(114,65,106,8,'#9d5533');r(115,66,104,6,brass);r(116,67,102,4,'#643436');
    for(let k=0;k<3;k++){
     const x=133+k*34,at=k===index,c=at?'#fff4d4':'#ccbfac';
     if(at){glow(x,48,23);r(x-9,73,19,2,ivory)}
     oval(x,69,9,2,shadow);oval(x,68,7,1,c);r(x-1,53,3,14,'#accecf');r(x-1,55,1,12,c);
     r(x-9,34,19,14,'#a3dcff40');r(x-7,48,15,4,'#a3dcff40');
     r(x-8,33,17,1,c);r(x-9,34,1,14,c);r(x+9,34,1,14,c);
     r(x-8,48,2,4,c);r(x+7,48,2,4,c);r(x-6,52,13,2,c);
     if(a.steps[k].result){
      const red=cellar[menu.flight[k][1][0]].color,h=at?Math.round(9*Math.min(1,t*2.2)):9;
      const color=red?'#99183c':'#eca341';
      if(h){r(x-6,52-Math.min(h,4),13,Math.min(h,4),color);
       if(h>4)r(x-8,52-h,17,h-4,color);
       r(x-6,52-h,13,1,red?'#ff7997':'#ffe891')}
     }
     r(x-6,36,2,9,'#ffffffba');r(x-5,46,1,3,c);r(x+6,37,1,5,c)
    }
   }finally{g.restore();g=prior}
   if(t<2)requestAnimationFrame(draw)
  }
  draw(start)
 }
 function show(){
  const v=pending();if(!v)return false;
  const a=current(),index=a.steps.indexOf(v),m=menus[a.id],name=dish(m.plates[v.course]);
  const prev=index?'<div class="stationNote">Last pour · '+label(m.flight[index-1][1][0])+'</div>':'';
  const content='<div class="stationScene"><canvas id="flightScene" width="232" height="82" role="img" aria-label="Wine flight with '+name+'"></canvas></div>'+
   '<div class="sheet servicePrompt"><div class="kicker">Course '+(v.course+1)+' of '+m.plates.length+' · Pour '+(index+1)+' of 3</div>'+
   '<h3>'+name+'</h3><p>“'+m.flight[index][2]+'”</p>'+prev+'</div>'+
   '<div id="pourPanel" class="servicePanel"></div>';
  folio('Table '+a.table+' · Wine flight',content,
   '<span id="serviceClock">Timers paused</span><button id="nextDiner" class="primary" hidden onclick="tastingNight.next()">'+(early(v)?'Send next course':'Take the question')+'</button>',
   backToFloor,'Back','flight');
  paint(v);return true
 }
 function paint(v){
  const a=current(),index=a.steps.indexOf(v),row=menus[a.id].flight[index];
  scene(a,index,v);
  if(!v.result)Studio.start(v);
  if(v.result){
   const good=bonus(v);
   $('pourPanel').innerHTML='<div class="stationResult" role="status"><strong class="'+(good?'mint':'coral')+'">'+
    (good?'Well paired · +'+cash(pay):'The manager suggests')+'</strong><p>'+label(row[1][0])+'</p><div>'+row[3]+'</div></div>';
   QuestionFeedback.mount($('pourPanel'),{code:'FLIGHT-'+a.id+'-'+index,q:row[2],a:label(row[1][0]),
    options:row[1].map(label),why:row[3]},'Wine flight',dish(menus[a.id].plates[v.course]));
   $('serviceClock').hidden=true;$('nextDiner').hidden=false;$('nextDiner').focus({preventScroll:true});return
  }
  $('pourPanel').innerHTML='<div class="pourAsk">Which wine would you pour?</div><div class="stationChoices">'+
   v.order.map((id,j)=>'<button onclick="tastingNight.choose('+j+')"><b>'+'ABC'[j]+'</b><span>'+label(id)+'</span></button>').join('')+'</div>'
 }
 function choose(j){
  const v=pending();
  if(!v||v.result||!box.open||box.dataset.page!=='flight'||!Number.isInteger(j)||j<0||j>=v.order.length)return;
  const a=current(),row=menus[a.id].flight[a.steps.indexOf(v)];
  v.choice=v.order[j];v.result=v.choice===row[1][0]?'served':'helped';
  if(Studio.enabled)Studio.record({code:'FLIGHT-'+a.id+'-'+a.steps.indexOf(v),q:row[2],a:label(row[1][0]),options:row[1].map(label),why:row[3]},'Wine flight',bonus(v)?'correct':'incorrect',label(v.choice),v);
  save();piano.answer(!!bonus(v));paint(v)
 }
 // The first two visits are separate from the regular question at the
 // last pour. Never debit the normal clock or count an extra guest request.
 function release(p){
  p.phase='ordering';p.timer=2.4;delete p.left;delete p.max
 }
 function next(){
  const v=pending();
  if(!v?.result||!box.open||box.dataset.page!=='flight')return;
  v.closed=true;
  if(early(v)){
   release(partyAt(s.pending.table-1));s.pending=null;closeBox();save();return
  }
  save();showQ(true)
 }
 function expire(p){
  const v=step(p);
  if(!v)return false;
  v.result='late';v.closed=true;
  if(!early(v))return false;
  release(p);return true
 }
 return {current,menu,book,assign,featured,step,pending,early,finalCourse,report,card,briefing,icon,receipt,review,show,choose,next,expire,pay}
})();
;
/* pairing-night.js */
// Wine Pairing Dinner. The house list is shared, numbered bottles belong
// to the restaurant cellar. Keep permanent keys for saved meals and retries.
const pairingNight=(()=>{
 const rows=new Map();
 function add(tier,course,items,minStars=tier===2?2:1){
  for(const [key,plate,wines,q,why] of items){
   const code='supper-'+key,needs=wines.filter(Number.isInteger);
   const options=wines.map(id=>Number.isInteger(id)?
    (tier?cellar[id].label.replace(', ',' — '):cellar[id].grape):houseList.byName.get(id).label);
   rows.set(code,{code,tier,minStars,certified:minStars===3,name:'Food pairing',
    dish:courses[course]+' · '+plate,pour:wines[0],needs,options,a:options[0],q,why})
  }
 }
 // One star. Start with an obvious contrast in weight, sweetness or texture.
 add(0,0,[
  ['crumb','Fried calamari',['Champagne Brut',5,38,28],
   'Which dry, bubbly wine would you serve with fried calamari?',
   'The bubbles and acidity in Brut Champagne refresh your palate after the fried coating.'],
  ['cool','Cucumber and dill',[15,32,24,5],
   'I love the dill in this salad. Which crisp white has a fresh herbal smell?',
   'Sauvignon Blanc has a grassy edge that echoes the dill. Its bright acidity keeps the cucumber tasting fresh.'],
  ['shore','Fresh oysters',[9,32,24,5],
   'I eat my oysters plain. Which light, dry white will let me taste the brine?',
   'Our Pinot Grigio is light and clean. The richer, oaky Chardonnay would cover up some of that delicate brine.'],
  ['crostini','Garlic bread',[5,15,24,11],
   'Which white has a toasty flavor to go with the garlic butter on this bread?',
   'Our oak-aged Chardonnay has a toasty flavor and enough body to match the butter.'],
  ['chili','Chili shrimp',[11,15,28,9],
   'Those shrimp have a kick. Which white has a little sweetness to soften the heat?',
   'A touch of sugar in our Riesling softens the chili heat. The other whites here are dry.'],
  ['ham','Prosciutto and melon',[38,24,28,32],
   'I like red wine with prosciutto. Which one is light enough for the melon too?',
   'Pinot Noir is the lightest red here. Gentle tannins leave room for the melon alongside the salty ham.']
 ]);
 add(0,1,[
  ['grill','Grilled ribeye',[24,38,15,9],
   'I love a well-marbled ribeye. Which red has the firmest tannins?',
   'Cabernet Sauvignon has firm tannins and plenty of body. A bite of marbled steak softens that grippy feeling.'],
  ['butter','Lobster with drawn butter',[5,15,11,38],
   'I’m dipping every bite of lobster in butter. Could I have a big, creamy white to go with it?',
   'Our Chardonnay has the weight and creamy texture to match the butter without losing the flavor of the lobster.'],
  ['skin','Roast duck',[38,24,28,32],
   'Which lighter red has a cherry flavor that would go with the roast duck?',
   'Pinot Noir has gentle tannins for the duck and fresh acidity to balance the rich skin.'],
  ['herbs','Goat cheese ravioli',[15,5,32,24],
   'Which crisp white would bring out the fresh herbs in the goat cheese filling?',
   'Sauvignon Blanc matches the acidity of the goat cheese and echoes the fresh herbs.'],
  ['coconut','Thai green curry',[11,9,24,15],
   'This curry is hot and the coconut milk is rich. Which white is a little sweet and still refreshing?',
   'Our off-dry Riesling helps soften the chili heat. Its acidity cuts through the coconut milk.'],
  ['smoke','Beef skewers',[28,38,9,15],
   'These skewers are pretty smoky. Could I get a big, dark red with lots of plum to stand up to them?',
   'Malbec has ripe dark plum and enough body for the smoky beef. The lighter Pinot Noir would be easier to lose here.']
 ]);
 add(0,2,[
  ['orchard','Fresh peaches',['Moscato d’Asti','Champagne Brut',9,38],
   'I’d like a little fizz with my peaches. Which wine is sweet enough to go with the fruit?',
   'Moscato d’Asti is sweet with a gentle fizz. The drier Brut can taste sharp after a bite of ripe peach.'],
  ['cocoa','Chocolate cake',['Ruby Port','Champagne Brut',24,38],
   'I’d love a sweet red that can keep up with this thick chocolate frosting. Which would you pick?',
   'Ruby Port has the sweetness and rich berry fruit for chocolate cake. Dry reds can taste bitter after the icing.'],
  ['honey','Pear tart',['Late Harvest Riesling',5,15,9],
   'That pear tart has a honey glaze. Which white will still taste sweet after a bite?',
   'The late harvest wine has enough sweetness for the glaze, with fresh acidity to balance the buttery pastry.'],
  ['cream','Crème brûlée',['Sauternes','Champagne Brut',5,15],
   'Which rich, sweet white would you serve with the caramel on this custard?',
   'Sauternes is rich enough for the custard and sweet enough for the caramel. Its acidity keeps each sip fresh.']
 ]);
 // One and two stars. Let a sauce or a specific preference break the tie.
 add(1,0,[
  ['vinaigrette','Goat cheese salad',[13,5,7,9],
   'Could you find a dry white that holds up to this sharp vinaigrette and brings out the chives?',
   'Sancerre has the acidity to meet the vinegar and a fresh herbal note for the chives. The goat cheese softens its edge.'],
  ['cure','Smoked salmon',[11,1,9,15],
   'There’s quite a salty cure on the salmon. Could we balance it with just a hint of sweetness and a squeeze of lime?',
   'Our Mosel Kabinett is off-dry. A little sugar balances the cure, and lime-like acidity refreshes after the oily fish.'],
  ['shell','Mussels in white wine',[1,5,7,8],
   'I’m here for that lemony broth. Which dry white would keep it bright without any oak flavor?',
   'Our Chablis has lemony acidity and no new oak. It leaves the delicate, briny broth in focus.'],
  ['tomato','Tomato bruschetta',[41,32,22,28],
   'Can we start with red? The tomatoes are quite tart and I’d love something with that same bite and a little oregano.',
   'Chianti Classico has the acidity to match the tomatoes. Sour cherry and dried herbs work with the topping.'],
  ['quince','Pâté on toast',[7,11,5,1],
   'I usually put quince preserves on pâté. Is there a white with that flavor and enough zip to cut the richness?',
   'Demi-sec Vouvray brings quince and a little sweetness. Chenin Blanc’s acidity balances the richness of the pâté.'],
  ['blini','Salmon blini',['Champagne Brut','Moscato d’Asti',1,5],
   'The crème fraîche is so thick. Could you bring us something with fine bubbles and a dry finish for the salmon?',
   'Brut Champagne has a dry finish. The bubbles and acidity clear the cream between bites of salmon.'],
  ['sesame','Tuna with sesame',[25,28,22,41],
   'The tuna’s barely seared. Which red would be soft enough for it and taste of fresh cherries, with no oak?',
   'Our unoaked Beaujolais has fresh cherry fruit and low tannin. It’s light enough for the rare center of the tuna.'],
  ['lime','Chili shrimp',[15,5,9,8],
   'I like the heat. Could we keep the wine dry and bring out the lime and cilantro in that sauce?',
   'Our Marlborough Sauvignon Blanc echoes the lime and herbs. Its bright acidity carries the citrus through the chili.']
 ]);
 add(1,1,[
  ['crust','Brown butter scallop',[5,1,13,9],
   'That brown butter tastes almost nutty. Is there a white with a little toast that still has a lemony finish?',
   'Our Sonoma Chardonnay brings toasted hazelnut to match the browned butter, with ripe lemon to lift the scallop.'],
  ['sugo','Spaghetti Bolognese',[41,25,32,28],
   'The sauce has a real tomato tang. Could I get a red with enough acidity for that and a little grip for the beef?',
   'Sangiovese gives Chianti Classico both acidity and tannin. The lighter Beaujolais has less grip for the ragù.'],
  ['pepper','Steak with chimichurri',[28,20,38,41],
   'I’d like a red with dark plum and a floral edge for the garlicky steak. Can you steer clear of cedar?',
   'The Mendoza Malbec brings black plum and violet, with enough body for the garlic and char. Our Médoc leans toward cedar.'],
  ['braise','Braised short ribs',[32,25,38,20],
   'The beef is falling apart. I’d like a round, plummy red to go with it. Nothing too drying, please.',
   'Our Sonoma Merlot has ripe plum and a rounder feel than the Cabernet-led Bordeaux. It matches the soft braised meat.'],
  ['leaves','Lamb with rosemary',[20,32,25,38],
   'The lamb has a good cap of fat. Could we have a firm red with a cedar note alongside the rosemary?',
   'The Cabernet-led Haut-Médoc has enough tannin for the fat. Its cedar note complements the woodsy rosemary.'],
  ['ginger','Ginger pork',[8,11,1,13],
   'There’s a little chili in that ginger glaze. I like floral whites. Is there one with a hint of sweetness and rose?',
   'Our off-dry Gewürztraminer echoes the ginger and brings rose petals. A little sweetness helps with the heat.'],
  ['jus','Beef with shallot jus',[22,20,25,38],
   'I’d love a firm red that picks up the sweet edge of those roasted shallots. Dark cherry and vanilla would be lovely.',
   'Our Napa Cabernet has dark cherry and vanilla from oak, plus the tannin for beef. The Médoc offers more cedar.'],
  ['cherry','Duck with cherries',[38,28,24,20],
   'Could I have a silky red with some tart fruit? I want to cut the duck fat without drowning out the cherry sauce.',
   'Pinot Noir’s acidity cuts the duck fat. Its gentle tannins and red fruit let the cherry sauce come through.']
 ]);
 add(1,2,[
  ['praline','Pecan pie',['20 Year Old Tawny Port','Ruby Port','Moscato d’Asti','Late Harvest Riesling'],
   'The pecans are toasted almost to caramel. Is there a sweet glass with a nutty finish to match?',
   'Aged Tawny Port brings walnut and dried fig from time in wood. Ruby Port is much more about fresh berries.'],
  ['berry','Strawberry pavlova',['Brachetto d’Acqui','Moscato d’Asti','Champagne Brut','Ruby Port'],
   'The meringue is so light. Can we have something sweet and fizzy with red berries to match the strawberries?',
   'Brachetto d’Acqui has sweet red berry fruit and gentle fizz. Ruby Port would feel heavy next to the meringue.'],
  ['custard','Crème brûlée',['Sauternes','Moscato d’Asti','Ruby Port','Champagne Brut'],
   'I’m after a still white with honey and apricot. What would stand up to that caramel crust?',
   'Sauternes has the honeyed richness for caramel and custard. Its acidity keeps that sweetness in balance.'],
  ['coffee','Tiramisu',['Pedro Ximénez','Fino Sherry','Ruby Port','Riesling Auslese'],
   'I’d like something almost syrupy with a raisin flavor to go with the espresso and cocoa. Any ideas?',
   'Pedro Ximénez gives a rich, sweet raisin and date flavor. Dry Fino would taste especially sharp alongside the cream.'],
  ['pear','Sliced pears',[7,13,5,9],
   'These pears are just ripe. Do you have a gently sweet white with a touch of quince and a fresh finish?',
   'Our demi-sec Vouvray has quince and enough sweetness for fresh pear. Lively acidity keeps the finish clean.']
 ]);
 // More demanding pairings. Several wines suit the dish, but the guest
 // has a reason for preferring one treatment of it over the others.
 add(2,0,[
  ['brine','Wellfleet oysters',['Manzanilla','Amontillado','Cream Sherry','Sercial Madeira'],
   'We’d like a fortified wine with our oysters. Which one has a bone-dry, seaside tang to match the brine?',
   'Manzanilla’s dry, saline finish echoes the oyster liquor. Amontillado has a deeper, nuttier character from oxidation.'],
  ['broth','Mussels in white wine',[0,1,13,14],
   'The broth tastes like the sea. Can you keep that salty finish and add a little peach without much of an herbal note?',
   'Rías Baixas Albariño combines peach with a saline finish. The Loire Sauvignon Blancs bring a more herbal edge.'],
  ['tempura','Fried calamari',['Cava','Prosecco Extra Dry','Moscato d’Asti','Asti Spumante Dolce'],
   'I like the contrast of bubbles with fried squid. Which of these gets its fizz in the bottle and has a touch of toast?',
   'Traditional-method Cava spends time on its lees in the bottle. The toasty note suits the crust and the bubbles lift the oil.'],
  ['pickle','Salmon blini',[11,12,'Riesling Trocken','Riesling, Wachau'],
   'The pickled onion is sharp against the salmon. Which Riesling has a little sweetness and more green apple than peach?',
   'The Mosel Kabinett has a little sugar to soften the onion and green apple freshness. Our Spätlese runs to riper peach.'],
  ['pastry','Mushroom tartlet',[35,25,18,29],
   'I love the earthy mushrooms. Can I have a delicate red with that same woodland smell and very little grip?',
   'Volnay brings forest floor and fine tannins to the mushrooms. Pomerol has earthiness too, but it’s richer and fuller.'],
  ['fire','Charred peppers',[18,35,41,48],
   'That pepper still tastes green under the char. Which lighter red picks that up and has a bit of raspberry?',
   'Our Loire Cabernet Franc shows green pepper and raspberry. Its fresh acidity also brightens the oil on the peppers.'],
  ['capers','Tuna with sesame',[14,13,0,2],
   'The capers make this tuna quite punchy. I’d like a smoky, flinty white with a grapefruit edge to cut the sesame oil.',
   'Our Pouilly-Fumé has flint and grapefruit with the acidity for sesame oil. Our Sancerre leans toward gooseberry and herbs.']
 ]);
 add(2,1,[
  ['pan','Sole meunière',[2,3,1,0],
   'The lemon keeps that brown butter light. Can we play up the toasted nuts with a creamy white that still has some bite?',
   'The Meursault has the toasted nut and cream notes for brown butter, with enough acidity for lemon. Our Pouilly-Fuissé is fruitier.'],
  ['bird','Guinea hen with morels',[39,38,25,18],
   'I’d like something with tart cranberry and an earthy finish for the morels. Can we keep the tannin gentle for the hen?',
   'Willamette Valley Pinot Noir has the cranberry and earth tones for morels. Its light tannins suit the delicate bird.'],
  ['broiler','Pepper-crusted beef',[42,45,22,26],
   'There’s a smoky edge to that crust. I’d like a red that echoes it with a little violet and none of that chocolate flavor.',
   'Our Côte-Rôtie offers smoked meat and violet with the weight for beef. The Australian Shiraz has a richer chocolate note.'],
  ['thyme','Lamb with thyme',[26,42,49,20],
   'Can we match the lamb fat with a full, warm red? I’d like ripe strawberry and dried herbs to go with the thyme.',
   'Grenache-led Châteauneuf-du-Pape has ripe strawberry, herbs and ample body. Our aged Rioja leans toward leather and dried fruit.'],
  ['porcini','Veal with porcini',[33,35,41,48],
   'This sauce is rich. Which red has the acidity and grip to cut through the butter and a little rose on the nose?',
   'Barolo brings Nebbiolo’s acidity, tannin and rose perfume. Volnay suits mushrooms too, but it has much softer tannin.'],
  ['lardons','Braised short ribs',[29,21,20,22],
   'The sauce is reduced almost to a glaze. Can we find a plush Bordeaux with plum and cocoa, easy on the cedar?',
   'The Merlot-led Pomerol echoes the velvety texture of the reduction. Its plum and cocoa suit the dark, slow-cooked beef.'],
  ['bisque','Lobster with drawn butter',[3,2,1,13],
   'Could we stay with a dry white Burgundy and bring out the sweetness of the lobster with ripe pear and a little toast?',
   'Our Pouilly-Fuissé has ripe pear and toast to match the sweet meat and butter. The Meursault is nuttier and creamier.']
 ]);
 add(2,2,[
  ['orange','Orange almond cake',['Tokaji Aszú','Vin Santo','Pedro Ximénez','Ruby Port'],
   'There’s candied peel in that cake. Could we echo the marmalade flavor with a sweet wine that still feels bright?',
   'Tokaji Aszú has a marmalade note and bright acidity from Furmint. Vin Santo is a closer match for the almonds alone.'],
  ['walnut','Pecan pie',['Bual Madeira','Sercial Madeira','Verdelho Madeira','Malmsey Madeira'],
   'I love the caramel in this pie. Could we have a Madeira with some sweetness and orange peel, one step below the richest?',
   'Bual is medium rich with caramel and orange notes. Malmsey would be richer, while Verdelho and Sercial are drier.'],
  ['cherries','Chocolate cake',['Recioto della Valpolicella','Banyuls','Ruby Port','Brachetto d’Acqui'],
   'I’d like a still, sweet red with dried cherry for the ganache. Could we skip the fortified wines this time?',
   'Recioto gets its concentration from dried grapes. It pairs rich cherry fruit with chocolate without added spirit.'],
  ['fig','Poached pears',['Vin Santo','Sauternes','Riesling Auslese','20 Year Old Tawny Port'],
   'The pears are stuffed with toasted almonds. Is there a sweet, unfortified wine with dried fig and nuts to go with them?',
   'Our Tuscan Vin Santo has dried fig and almond notes to echo the filling. Tawny Port has similar flavors but is fortified.']
 ]);
 // Le Ciel also draws from the full cellar.
 add(2,0,[
  ['miso','Miso scallop',['Amontillado','Fino Sherry','Manzanilla','Oloroso'],
   'That miso glaze is quite savory. Is there a dry Sherry with both the tang of flor and some roasted hazelnut from time in air?',
   'Amontillado starts under flor, then ages oxidatively. That combination brings a salty tang and nutty depth to the miso.'],
  ['fennel','Citrus and fennel',[16,17,8,15],
   'I love the scent of the fennel. Could I have a dry, floral white with more jasmine and orange blossom than peach?',
   'The Salta Torrontés adds jasmine and orange blossom to the fennel. Our Mendoza bottling leans toward peach and orange peel.'],
  ['toast','Pâté on toast',[19,18,35,37],
   'There’s a little red currant jelly on the pâté. Is there a red with that tart fruit and a pencil-lead note for the herbs?',
   'Bourgueil has red currant, leafy herbs and graphite. The acidity cuts the pâté, while Chinon leans toward raspberry and pepper.']
 ],3);
 add(2,1,[
  ['olive','Quail with olives',[43,44,42,45],
   'I’d love a peppery red for the quail. Can we pick up the black olive sauce with some briny fruit and avoid the smoke?',
   'Our Saint-Joseph has olive, pepper and black raspberry. It echoes the sauce more closely than the smoky Côte-Rôtie.'],
  ['game','Venison with juniper',[27,26,43,49],
   'That juniper is pretty wild. Which full red would bring dark cherry and a licorice note to meet the intensity of the sauce?',
   'Our Gigondas has the dark cherry and licorice to match the juniper. The Châteauneuf has a riper strawberry character.'],
  ['confit','Duck confit',[34,33,40,37],
   'Could we cut through the confit with a high-acid red? I’d like rose and anise with the jus, and very little tar.',
   'Our Barbaresco has rose, red cherry and anise. Both Nebbiolos have acidity for the duck fat, but the Barolo shows more tar.']
 ],3);

 const current=()=>starredService()&&s.floor?.level===s.l&&s.floor.night===s.night?s.floor.pairing:null;
 const lookup=code=>rows.get(code)||byCode.get(code);
 const dishOf=row=>row.dish.split(' · ')[1];
 const courseOf=row=>courses.indexOf(row.dish.split(' · ')[0]);
 const wineOf=row=>row.pour??row.needs[0];
 function glass(o){
  if(!o.good)return 'empty';
  const wine=wineOf(lookup(o.code));
  if(Number.isInteger(wine))return cellar[wine].color?'red':'white';
  if(['Ruby Port','Brachetto d’Acqui','Recioto della Valpolicella'].includes(wine))return 'red';
  if(['Pedro Ximénez','Bual Madeira','20 Year Old Tawny Port','Vin Santo','Amontillado'].includes(wine))return 'amber';
  return 'white'
 }
 // Reserve the actual guest's order before filling the rest of the menu.
 // A critic and an ordinary two-visit party both get dessert at the same seat.
 function book(f){
  const guest=f.celebration||f.visit,call=bottleCalls.ticket(f);
  const tiers=mix([...schedule()].map(Number));
  const total=tiers.length-Number(!!call),sweet=call||f.visit?1:pick([1,2]);
  const starters=Math.floor((total-sweet)/2);
  const left=[starters,total-sweet-starters,sweet],plan=[],plates=new Set(),pours=new Set();
  const available=[...rows.values()].filter(r=>r.minStars<=s.l&&r.needs.every(id=>s.ids.includes(id)));
  function seat(table,row,follow=false){
   const course=courseOf(row);
   plan.push({table,code:row.code,course,follow});
   plates.add(dishOf(row));pours.add(wineOf(row));
   left[course]--
  }
  if(guest||call)tiers.splice(tiers.indexOf(Math.min(2,s.l)),1);
  if(guest)seat(guest.table,lookup(guest.code));
  function order(table,course,follow=false){
   const tier=tiers.pop();
   const pool=available.filter(r=>r.tier===tier&&courseOf(r)===course&&!plates.has(dishOf(r)));
   const fresh=pool.filter(r=>!pours.has(wineOf(r)));
   seat(table,pick(leastSeen(fresh.length?fresh:pool)),follow)
  }
  if(f.visit)order(f.visit.table,2,true);
  const slots=f.arrivals.filter(a=>a.willAsk&&a.i+1!==guest?.table&&a.i+1!==call?.table);
  // Give the first unreserved table an appetizer to get service moving.
  order(slots.shift().i+1,0);
  const remaining=mix(left.flatMap((n,i)=>Array(n).fill(i)));
  slots.forEach((a,i)=>order(a.i+1,remaining[i]));
  f.pairing=plan.sort((a,b)=>a.course-b.course)
 }
 function menu(){
  const result=courses.map(()=>[]);
  for(const {course,code} of current()){
   const row=lookup(code);
   result[course].push([dishOf(row),row.needs])
  }
  return result
 }
 // If the first party leaves, the spare reservation takes its dessert.
 // With no spare, the existing follow-up logic can use any diner's last
 // course. On two-visit nights the kitchen plates a single dessert.
 function assignment(p){
  const plan=current();
  return (!p.served&&plan.find(v=>v.table===p.i+1&&!v.follow))||plan.find(v=>v.follow)
 }
 function planMeal(p){
  p.course=-1;p.requestCourse=-1;
  if(!p.willAsk)return;
  if(bottleCalls.active(p)){
   p.requestCourse=1;p.requestDish=pick(menu()[1])[0];return
  }
  const v=assignment(p);
  p.requestCourse=v.course;p.requestDish=dishOf(lookup(v.code))
 }
 function item(p){
  const call=bottleCalls.active(p);
  if(call)return call;
  const v=assignment(p),row=lookup(v.code),guest=celebrations.activeParty(p);
  return guest?celebrations.question(row,guest.kind,guest.regular):row
 }
 // A short kitchen note drawn from the actual menu, with no wine named.
 const passNotes={
  'Chili shrimp':'For the shrimp, find out if they like the heat or want to cool it down.',
  'Fried calamari':'Chef’s frying the calamari to order. Think about the crunch as well as the squid.',
  'Pâté on toast':'The pâté is rich. Think about what would refresh the palate between bites.',
  'Goat cheese salad':'Taste the dressing before you pick a wine for the goat cheese.',
  'Salmon blini':'With the blini, weigh the salt of the salmon against the richness of the cream.',
  'Brown butter scallop':'Chef’s browning the butter for the scallops. That changes what I’d pour.',
  'Thai green curry':'Watch the heat in the curry. The coconut milk only softens it so much.',
  'Charred peppers':'The peppers still taste green under that char. Keep both flavors in mind.',
  'Steak with chimichurri':'For the steak, take the garlic and herbs into account before you open a bottle.',
  'Lobster with drawn butter':'The lobster is delicate. Find out how much butter they’re using.',
  'Sole meunière':'The sole comes with brown butter and plenty of lemon. Make room for both.',
  'Guinea hen with morels':'The morels are earthy, but the hen is delicate. Keep an eye on the weight of the wine.',
  'Venison with juniper':'Taste the juniper sauce with the venison. It’s the strongest flavor on the plate.',
  'Crème brûlée':'Remember the caramel crust on the custard when you get to dessert.',
  'Pecan pie':'Chef’s toasting the pecans. Think about that roasted flavor when you get to dessert.'
 };
 function briefing(covers,booking){
  const plan=current(),n=plan.length;
  const notes=plan.map(v=>passNotes[dishOf(lookup(v.code))]).filter(Boolean);
  const focus=notes.length?notes[s.night%notes.length]:['','Start with the guest’s taste. Then match the weight of the dish.',
   'Start with the sauce. Is it the richest, sharpest or sweetest thing on the plate?',
   'Listen for the detail that settles it. A charred edge or a splash of vinegar can change the wine.'][s.l];
  return '<h3>Wine Pairing Dinner</h3><p>“We’ve got '+covers+' covers and '+n+' pairings tonight.'+booking+
   (bottleCalls.ticket()?' Leave time for one other table request.':'')+' '+focus+'”</p>'+
   '<div class="pairCourses">'+menu().map((group,i)=>'<div>'+dishIcon(group[0][0])+
    '<b>'+group.length+'</b><span>'+courses[i]+(group.length>1?'s':'')+'</span></div>').join('')+'</div>'
 }
 function report(){
  const plan=current();
  if(!plan)return;
  const journal=s.log.filter(o=>o.night===s.night&&o.dish);
  // If the first visit expired and no other table remained to take the
  // follow-up, the guest never requested dessert. Exclude that unscored seat.
  return plan.filter(v=>!v.follow||s.floor.closedAt==null).map(v=>{
   const o=journal.find(o=>o.code===v.code);
   if(!o||o.expired)return {code:v.code,result:'timeout'};
   if(o.good)return {code:v.code,result:'right'};
   // Keep the actual reply, including a VIP's service instructions.
   return {code:v.code,result:'wrong',choice:o.choice,occasion:o.occasion}
  })
 }
 function review(r){
  if(!r.pairing)return '';
  const hits=group=>group.filter(v=>v.result==='right').length;
  const n=hits(r.pairing);
  return '<details class="pairRecap"><summary>Wine Pairing Dinner · '+n+'/'+r.pairing.length+'</summary>'+
   courses.map((label,i)=>{
    const group=r.pairing.filter(v=>courseOf(lookup(v.code))===i);
    if(!group.length)return '';
    return '<h4>'+label+(group.length>1?'s':'')+' · '+hits(group)+'/'+group.length+'</h4>'+group.map(v=>{
     const base=lookup(v.code),ok=v.result==='right',out=v.result==='timeout';
     const row=v.occasion==='vip'||v.occasion==='collector'?celebrations.question(base,v.occasion):base;
     return '<div class="pairResult">'+dishIcon(dishOf(row))+'<div><b>'+dishOf(row)+'</b><span>'+
      (out?'Timed out':ok?row.a:'You chose '+subjectLabel(v.choice))+'</span></div>'+
      '<strong class="'+(ok?'mint':'coral')+'">'+(ok?'✓':out?'–':'×')+'</strong></div>'+
      (v.result==='wrong'?'<p><b>Best match · '+row.a+'</b>'+row.why+'</p>':'')
    }).join('')
   }).join('')+'</details>'
 }
 return {rows,current,book,menu,planMeal,item,glass,briefing,report,review}
})();
;
/* private-event.js */
// A single booking takes the dining room. The reservation draw has already
// chosen any featured diner or service call before the host takes over.
const privateEvent=(()=>{
 const pay=10;
 const current=(f=s.floor)=>starredService()&&f?.night===s.night&&f.level===s.l?f.privateEvent:null;
 const titles=['Champagne reception','Dinner wines','Host’s toast'];
 const buttons=['Seat the room','Send entrées','Send dessert'];
 // These are this restaurant's event prices. Each entry is a whole bottle.
 // Eight small banquet pours per bottle. A fresh allocation is kept sealed
 // for the speech. Sparkling apple juice is included in the room charge.
 const fizz={
  'Champagne Brut':90,'Cuvée Rosé':130,'Demi-Sec':105,'Blanc de Blancs':150,
  'Blanc de Noirs':140,'Extra Brut':115,'Brut Nature':125,'Extra Dry':95,
  'Vintage Champagne':210,'La Grande Dame':275,'Bollinger R.D.':320
 };
 // House shorthand only where the label needs a regional distinction.
 const cellarRate={
  0:[70],1:[76],2:[168],3:[105],5:[72,'Sonoma Chardonnay'],7:[68,'Vouvray Demi-Sec'],
  8:[66,'Alsace Gewürztraminer'],9:[48,'Pinot Grigio'],11:[60,'Mosel Riesling'],
  12:[74,'Rheingau Spätlese'],13:[84,'Sancerre'],14:[90],15:[56,'Marlborough Sauvignon Blanc'],
  18:[72,'Chinon'],20:[98],22:[135,'Napa Cabernet'],24:[88,'Paso Robles Cabernet'],
  25:[52],26:[138],28:[65],29:[182],32:[68,'Sonoma Merlot'],33:[165],34:[146],
  35:[175],38:[74,'Central Coast Pinot Noir'],39:[96,'Willamette Pinot Noir'],
  41:[78],42:[185],43:[116],48:[90],49:[134]
 };
 const label=id=>cellarRate[id][1]||cellar[id].label.split(', ')[0];
 // name, host, appearance, theme, total wine allowance, dinner reserve,
 // number of white bottles, and three decisions. Option zero is the key.
 const bookings={
  orchard:{
   level:1,name:'The Park wedding',host:'Mina',look:12,kind:'wedding',budget:920,reserve:230,white:2,
   welcome:['We’d like a classic dry Champagne for both rounds. Could you leave enough for the dinner wines?',
    ['Champagne Brut','Demi-Sec','Vintage Champagne'],
    'Brut keeps the welcome dry. The vintage bottle would eat into the dinner money.'],
   dinner:['Could we have a light Italian white and a soft, fruity red?',
    [[9,25],[5,32],[9,22]],
    'Pinot Grigio keeps the white light and Italian. Beaujolais gives the red drinkers a gentle, fruity glass.'],
   toast:['My sister is giving the toast. Can you signal when everyone’s ready?',
    ['Check every glass, then give her a nod','Cue her as the first tray goes out','Ask her to start as soon as she’s served'],
    'Get every table ready, including the guests having apple juice. One signal lets the speaker start with the whole room.']
  },
  studio:{
   level:1,name:'Studio team dinner',host:'Daniel',look:17,kind:'company',budget:980,reserve:270,white:1,
   welcome:['We’d like a very dry Champagne with a brisk citrus finish. We’ll use it again for the toast.',
    ['Extra Brut','Extra Dry','Vintage Champagne'],
    'Extra Brut is drier than Extra Dry. This house pour also has the citrus finish Daniel wanted.'],
   dinner:['We’d like an oaky white and a big, dark red from Argentina.',
    [[5,28],[9,28],[5,22]],
    'The Sonoma Chardonnay brings toast and body. The Mendoza Malbec fills the request for a bold Argentine red.'],
   toast:['Our director’s on a call. Can we wait for her to raise a glass?',
    ['Keep the bottles cold and sealed until she returns','Fill the glasses now and wait at the tables','Have the team toast without her'],
    'Keeping the bottles sealed preserves the bubbles. Check with the director before sending the trays.']
  },
  reunion:{
   level:1,name:'The Rivera reunion',host:'Elena',look:9,kind:'party',budget:1060,reserve:250,white:2,
   welcome:['My cousins still talk about the pink Champagne at our last reunion. Could we have that again?',
    ['Cuvée Rosé','Champagne Brut','Blanc de Blancs'],
    'The rosé is the pink Champagne. The same wine is booked for the reception and the family toast.'],
   dinner:['Could we have a slightly sweet white and a light, fruity red?',
    [[11,25],[9,25],[11,24]],
    'The Mosel Riesling has a little sweetness. Beaujolais is lighter and softer than Cabernet.'],
   toast:['Two cousins are having apple juice. Can we all raise a glass together?',
    ['Send labeled trays together and check seats','Bring the juice after the speech','Let guests pick from one mixed tray'],
    'Mark the trays for staff, keep the drinks separate and serve everyone before the speech.']
  },
  garden:{
   level:2,name:'The Chen wedding',host:'Jess',look:21,kind:'wedding',budget:1620,reserve:400,white:2,
   welcome:['We remember a white Champagne made only from Chardonnay. Which one fits our reception allowance?',
    ['Blanc de Blancs','Blanc de Noirs','Vintage Champagne'],
    'Our Blanc de Blancs is all Chardonnay. The Blanc de Noirs is a white wine made from dark grapes.'],
   dinner:['A crisp, herbal Loire white and a Bordeaux with a touch of cedar, please.',
    [[13,20],[1,20],[13,29]],
    'Sancerre brings the herbs and bright acidity. Our Cabernet-led Haut-Médoc has the cedar note and fits the budget.'],
   toast:['Half the family’s out taking photos. Can we have everyone here for Dad’s toast?',
    ['Check when photos end and hold the pour','Set out full flutes at the empty seats','Start now and let them join halfway'],
    'Align the pour with the photographer’s return time. Serve the whole party together before cueing Dad.']
  },
  launch:{
   level:2,name:'Design studio launch',host:'Julian',look:23,kind:'company',budget:1480,reserve:440,white:3,
   welcome:['Our designer wants Champagne with no sugar added at dosage. Which bottle can we book for both pours?',
    ['Brut Nature','Extra Brut','Extra Dry'],
    'Brut Nature specifies no added sugar at dosage. Extra Brut alone doesn’t guarantee that.'],
   dinner:['I promised the team Burgundy. A lean white and a silky red, please.',
    [[1,35],[2,35],[1,39]],
    'Chablis keeps the white lean. Volnay gives the silky Pinot Noir they want from Burgundy. Meursault would exceed the allowance.'],
   toast:['We’ll dim the lights for a short film, then I’ll speak. I don’t want servers in front of the screen.',
    ['Finish pouring and clear the aisles before the film','Send the trays down the aisles during the film','Start pouring as the speech begins'],
    'Guests can watch the film without interruption and raise their glasses as soon as Julian stands.']
  },
  retirement:{
   level:2,name:'A retirement dinner',host:'Nora',look:16,kind:'party',budget:1480,reserve:350,white:1,
   welcome:['My mother wants white Champagne from dark grapes. Can you do that for the welcome and the toast?',
    ['Blanc de Noirs','Cuvée Rosé','Blanc de Blancs'],
    'Blanc de Noirs gives a white Champagne from dark grapes. Our house bottling uses Pinot Noir and Meunier.'],
   dinner:['Could we go Spanish? A saline white and a red with cherry and vanilla.',
    [[0,48],[0,49],[1,48]],
    'Albariño from Rías Baixas has a saline edge. Our Rioja Reserva brings cherry and vanilla and keeps the order in budget.'],
   toast:['Mum’s thanking each table before her toast. Can we keep things quiet?',
    ['Send the team together when she’s back','Follow her around with an open bottle','Toast each table as she arrives'],
    'Let her finish the visits. One coordinated pour near the speech keeps the room quiet and the wine fresh.']
  },
  terrace:{
   level:3,name:'The Bellini wedding',host:'Marco',look:4,kind:'wedding',budget:2810,reserve:660,white:3,
   welcome:['We’d love a Brut Champagne from a single harvest. Which one leaves the money we promised for dinner?',
    ['Vintage Champagne','Champagne Brut','La Grande Dame'],
    'Our vintage Brut comes from one harvest. La Grande Dame also carries a vintage, but its price cuts into the dinner reserve.'],
   dinner:['I’d love a toasty white Burgundy and a Nebbiolo from near Neive.',
    [[3,34],[2,34],[3,33]],
    'Our Pouilly-Fuissé has a toasty finish and fits the budget. Neive is in Barbaresco, northeast of Alba.'],
   toast:['The best man has a surprise. He’ll signal as the last entrée plates come off.',
    ['Wait out of sight, then pour on his cue','Hand him the mic during the main course','Announce the speaker as you pour'],
    'Brief the team away from the tables. A silent cue preserves the surprise and keeps clearing out of the speech.']
  },
  awards:{
   level:3,name:'Architecture awards',host:'Leah',look:26,kind:'company',budget:3970,reserve:740,white:2,
   welcome:['I’d like a vintage Champagne with extended lees aging and an Extra Brut finish. What would you reserve?',
    ['Bollinger R.D.','Extra Brut','La Grande Dame'],
    'Bollinger R.D. spends extended time on its lees and is released as Extra Brut. The other choices each miss part of the brief.'],
   dinner:['A creamy, nutty white and a peppery northern Rhône red, please.',
    [[2,43],[2,42],[3,26]],
    'Meursault supplies the cream and toasted nuts. Saint-Joseph brings pepper and olive. Côte-Rôtie would put us over budget.'],
   toast:['We’re filming the awards announcement. Can you keep the aisle clear?',
    ['Cue the camera once all trays are back','Start filming once the head table is set','Pour in the back during the announcement'],
    'Two teams can serve the room together. Give the camera operator one clear signal once all servers are out of the shot.']
  },
  benefit:{
   level:3,name:'The gallery benefit',host:'Alex',look:15,kind:'party',budget:2050,reserve:600,white:2,
   welcome:['I’d like the same pink Champagne on arrival and after dinner. How do we keep both pours within the allowance?',
    ['Cuvée Rosé','Blanc de Noirs','La Grande Dame'],
    'The rosé covers both pours. Blanc de Noirs is made from dark fruit but is white in the glass.'],
   dinner:['A flinty Loire white and a Spanish red with leather and dried strawberry?',
    [[14,49],[13,48],[14,48]],
    'Our Pouilly-Fumé has flint and grapefruit. The Rioja Gran Reserva brings the more developed leather and dried fruit.'],
   toast:['Our patron by the window just switched to apple juice. Can you be discreet?',
    ['Alert the server and check the new glass','Leave both glasses at the seat','Call out the change across the room'],
    'Update the seat assignment privately and check the replacement. The team can still send all the trays on one cue.']
  }
 };
 const contract=a=>bookings[a.id];
 const allowance=(a,i)=>i?contract(a).budget-total(a,0,0):contract(a).budget-contract(a).reserve;
 const row=(a,i)=>contract(a)[['welcome','dinner','toast'][i]];
 function hostReport(a,i){return {code:'HOST-'+a.id+'-'+i,q:row(a,i)[0],options:[0,1,2].map(k=>option(a,i,k)),a:option(a,i,0),why:row(a,i)[2]}}
 function total(a,i,j){
  const option=row(a,i)[1][j],w=contract(a).white;
  if(i===0)return fizz[option]*2*a.batch;
  if(i===1)return cellarRate[option[0]][0]*w+cellarRate[option[1]][0]*(a.batch-w);
  return 0
 }
 function option(a,i,j){
  const v=row(a,i)[1][j];
  return i===1?v.map(label).join(' + '):v
 }
 function book(f){
  const recent=s.record.reports.filter(r=>r.level===s.l&&r.privateEvent).slice(0,2).map(r=>r.privateEvent.id);
  const id=pick(Object.keys(bookings).filter(key=>bookings[key].level===s.l&&!recent.includes(key)));
  const covers=tables.reduce((n,t)=>n+t.chairs.length,0);
  f.privateEvent={id,covers,batch:Math.floor(covers/8),round:0,ready:true,
   steps:titles.map(()=>({order:mix([0,1,2])}))};
  // Keep one ordinary pairing, including the exact plate reserved for a
  // featured guest. Distribute all other requests across the three courses.
  const guest=f.celebration||f.visit,ticket=bottleCalls.ticket(f);
  const slots=f.arrivals.filter(v=>v.willAsk);
  const first=guest?slots.find(v=>v.i+1===guest.table):slots.find(v=>v.i+1!==ticket?.table);
  const plate=guest?byCode.get(guest.code):pick(leastSeen(tonightPairs(s.ids)));
  const [course,name]=plate.dish.split(' · ');
  first.eventDish=name;first.eventCourse=courses.indexOf(course);
  const loads=[0,0,0];loads[first.eventCourse]++;
  for(const slot of slots){
   if(first===slot)continue;
   const min=Math.min(...loads);
   slot.eventCourse=pick([0,1,2].filter(i=>loads[i]===min));
   loads[slot.eventCourse]++
  }
 }
 // The entire group takes its seats together after the reception.
 function seat(f){
  while(f.arrivals.length){
   const p=takeReservation(f);
   seatParty(p,'ordering');p.timer=.4+.09*(f.parties.length-1)
  }
  f.started=true;active=true;save()
 }
 function meal(p){
  p.course=-1;p.requestCourse=p.willAsk?p.eventCourse:-1;
  if(p.willAsk)p.requestDish=p.eventDish||pick(dinnerMenu()[p.requestCourse])[0]
 }
 const pending=()=>!s.briefing&&current()?.ready;
 // The kitchen can plate only a round released by the host. Finish all
 // active requests and deliveries before presenting the next decision.
 function held(p){
  const event=current();
  return event&&event.round<3&&(p.course??-1)>=event.round-1
 }
 function check(f){
  const a=current(f);
  if(!a||a.ready||a.round>=3||f.arrivals.length||s.pending||calls.length||box.open)return;
  const seated=f.parties.filter(p=>p.phase!=='leaving');
  if(!seated.length||!seated.every(p=>p.course===a.round-1&&!p.inTransit&&
   (p.phase==='ordering'?p.timer<=0:p.phase==='dining'&&p.mealWait<=0)))return;
  a.ready=true;save();show()
 }
 function summary(a){
  return ['Reception','Dinner wines next','Toast next','Toast complete'][a.round]
 }
 const earned=step=>step.choice===0?pay:0;
 const bonus=a=>a.steps.reduce((n,step)=>n+earned(step),0);
 const spent=a=>a.steps.reduce((n,step,i)=>n+(step.choice==null?0:total(a,i,0)),0);
 function report(){
  const a=current();if(!a)return;
  return {id:a.id,covers:a.covers,batch:a.batch,steps:a.steps.map(({choice})=>({choice})),bonus:bonus(a)}
 }

 function icon(){
  return '<svg class="eventMark" viewBox="0 0 26 22" shape-rendering="crispEdges" aria-hidden="true">'+
   '<path fill="#ffecca" d="M2 4h3v2h3v2h4v4h-2v2H8v3H6v2h2v2H1v-2h3v-2h2v-4H4v-2H2zm22 0h-3v2h-3v2h-4v4h2v2h2v3h2v2h-2v2h7v-2h-3v-2h-2v-4h2v-2h2z"/>'+
   '<path fill="#ffa941" d="M4 8h3v1h3v2H8v1H6v-2H4zm18 0h-3v1h-3v2h2v1h2v-2h2z"/>'+
   '<path fill="#ffcf55" d="M12 0h2v4h-2zM8 2h2v2h2v2h-2V4H8zm8 0h2v2h-2v2h-2V4h2z"/></svg>'
 }
 function program(a,review=false){
  const b=contract(a),pours=a.batch*8,juice=a.covers-pours;
  const details=[pours+' Champagne · '+juice+' apple juice',b.white+' white · '+(a.batch-b.white)+' red',
   'Before dessert · '+a.batch+' bottles held'];
  const bill=spent(a);
  return '<div class="eventBudget">'+icon()+'<b>'+b.name+'</b><span>'+a.covers+' guests</span></div>'+
   '<ol class="eventOrder">'+a.steps.map((v,i)=>{
    const done=v.choice!=null,right=!!earned(v);
    const tag=done?(right?'+$'+pay:'Adjusted'):review?'Missed':(a.round===i&&!s.briefing?'Next':'');
    const result=done?option(a,i,0)+(i<2?' · '+cash(total(a,i,0)):''):details[i];
    return '<li><span class="eventNo">'+(i+1)+'</span><div><b>'+titles[i]+'</b><small>'+result+'</small></div>'+
     '<strong class="'+(done?(right?'mint':'coral'):'')+'">'+tag+'</strong>'+
     (review&&done&&!right?'<p>You chose '+option(a,i,v.choice)+'. '+row(a,i)[2]+'</p>':'')+'</li>'
   }).join('')+'</ol><div class="eventTotal"><b>'+(bill?'Wine bill':'Wine budget')+'</b><span>'+
   (bill?cash(bill)+' of ':'')+cash(b.budget)+'</span></div>'
 }
 function briefing(covers,booking){
  const a=current(),b=contract(a);
  return '<h3>Private Event</h3><p>“'+b.host+' booked the whole room.'+booking+
   ' Serve all '+covers+' guests together. Check in with '+b.host+' before each course. I’ll hold dessert for the toast.”</p>'+
   program(a)+'<p class="eventTip">Earn '+cash(pay)+' for each decision you get right.</p>'
 }
 function notes(){
  const a=current();return a?'<div class="eventNotes">'+program(a)+'</div>':''
 }
 function receipt(r){
  return r.privateEvent?line(icon()+'Private Event · '+(r.privateEvent.bonus/pay)+'/3',cash(r.privateEvent.bonus),'occasionTip'):''
 }
 function review(r){
  const a=r.privateEvent;
  return a?'<details class="planDebrief eventReview"><summary>Private Event · '+contract(a).name+'</summary>'+program(a,true)+'</details>':''
 }
 function brief(a,i){
  const b=contract(a);
  if(i===0)return a.batch+' bottles now + '+a.batch+' for the toast · '+cash(allowance(a,0))+' limit';
  if(i===1)return b.white+' white + '+(a.batch-b.white)+' red · '+cash(allowance(a,1))+' left';
  return a.batch*8+' Champagne · '+(a.covers-a.batch*8)+' apple juice'
 }
 function show(){
  if(!pending())return false;
  const a=current(),b=contract(a),i=a.round;
  const body='<div class="stationScene"><canvas id="hostScene" width="232" height="82" role="img" aria-label="'+b.host+' at the head table"></canvas></div>'+
   '<div class="sheet servicePrompt"><div class="kicker">'+b.host+' · Host · '+(i+1)+' of 3</div>'+
   '<p>“'+row(a,i)[0]+'”</p><div class="stationNote">'+brief(a,i)+'</div></div>'+
   '<div id="hostPanel" class="servicePanel"></div>';
  folio(titles[i],body,'<span id="serviceClock">Service on hold</span>'+
   '<button id="sendCourse" hidden class="primary" onclick="privateEvent.next()">'+buttons[i]+'</button>',
   backToFloor,'Back','banquet');
  paint(a);return true
 }
 function paint(a){
  const b=contract(a),i=a.round,v=a.steps[i],panel=$('hostPanel');
  banquetArt.scene(b,i,v.choice);
  if(v.choice==null)Studio.start(v);
  if(v.choice!=null){
   const good=!!earned(v),over=total(a,i,v.choice)-allowance(a,i);
   const why=(over>0?'That order was '+cash(over)+' over the limit. ':'')+row(a,i)[2];
   panel.innerHTML='<div class="stationResult" role="status"><strong class="'+(good?'mint':'coral')+'">'+
    (good?'Host approved · +'+cash(pay):'Manager’s correction')+'</strong><p>'+option(a,i,0)+'</p><div>'+why+'</div>'+
    '<div class="eventTotal"><b>'+(i===0?'Dinner budget':'Wine bill')+'</b><span>'+
    (i===0?cash(b.budget-spent(a)):cash(spent(a))+' of '+cash(b.budget))+'</span></div></div>';
   QuestionFeedback.mount(panel,hostReport(a,i),'Private event',titles[i]);
   $('serviceClock').hidden=true;$('sendCourse').hidden=false;$('sendCourse').focus({preventScroll:true});return
  }
  const cue=i===0?'Choose the Champagne':i===1?'Choose both wines':'Before dessert';
  panel.innerHTML='<div class="hostCue">'+cue+(i<2?'<span>Order total</span>':'')+'</div>'+
   '<div class="stationChoices">'+v.order.map((k,j)=>'<button onclick="privateEvent.choose('+j+')"><b>'+'ABC'[j]+'</b><span>'+
    option(a,i,k)+'</span>'+(i<2?'<strong>'+cash(total(a,i,k))+'</strong>':'')+'</button>').join('')+'</div>'
 }
 function choose(j){
  if(!pending()||!box.open||box.dataset.page!=='banquet'||!Number.isInteger(j)||j<0||j>2)return;
  const a=current(),v=a.steps[a.round];
  if(v.choice!=null)return;
  if(Studio.enabled)Studio.record(hostReport(a,a.round),'Private event',v.order[j]===0?'correct':'incorrect',option(a,a.round,v.order[j]),v);
  v.choice=v.order[j];save();piano.answer(v.choice===0);paint(a)
 }
 function next(){
  if(!pending()||!box.open||box.dataset.page!=='banquet')return;
  const a=current();
  if(a.steps[a.round].choice==null)return;
  a.ready=false;a.round++;
  if(a.round===1)seat(s.floor);
  closeBox();active=true;save();serviceHint()
 }
 return {current,book,meal,held,check,pending,summary,report,icon,briefing,notes,receipt,review,show,choose,next,
  pay,bookings,contract,fizz,allowance,total,spent}
})();
;
/* banquet-art.js */
// The same linen and decorations appear at the briefing, around the dining
// room and at the host's place. Work on the restaurant's own pixel grid.
const banquetArt=(()=>{
 const colors={
  wedding:['#9d3553','#ff9a9c','#ffe6cb','#447957'],
  company:['#1d496a','#51a7ac','#ffde89','#294866'],
  party:['#642c74','#bd7eda','#ffc767','#39736d']
 };
 function bloom(x,y,c){
  r(x-4,y,9,2,c[3]);r(x+1,y-2,3,3,'#92b160');
  r(x-2,y-2,4,5,c[1]);r(x-3,y-1,6,3,c[1]);r(x-1,y-1,2,2,c[2])
 }
 function lights(b,t){
  const c=colors[b.kind];
  for(let j=0;j<58;j++){
   const x=4*j,y=1+Math.round(7*Math.abs(Math.sin(j*Math.PI/19)));
   r(x,y,5,2,'#5b3334');r(x,y,4,1,c[2]);
   if(j%3===1){
    const on=(Math.floor(4*t)+j)%5===1;
    r(x,y+1,2,3,'#e19851');r(x,y+3,2,2,on?'#fffef5':'#ffdd97');
    if(on)r(x-1,y+3,4,1,ivory)
   }
   if(j%6===3&&b.kind!=='company'){
    if(b.kind==='wedding')bloom(x,y+2,c);
    else for(let k=0;k<4;k++)r(x-3+k,y+1+2*k,7-2*k,2,c[j%4===1?1:2])
   }
  }
 }
 function flute(x,y,full,rose=false){
  r(x-3,y,7,9,'#f3edce');r(x-2,y+1,5,7,'#9da9be');
  r(x-2,y+9,5,2,ivory);r(x,y+10,1,5,ivory);r(x-3,y+15,7,1,ivory);
  if(full){
   r(x-2,y+3,5,6,rose?'#c45258':'#e4952f');
   r(x-2,y+3,5,1,rose?'#ffad93':'#ffda60');r(x+1,y+6,1,1,ivory)
  }
  r(x-2,y+1,1,5,'#fffdf0')
 }
 function bucket(x,y){
  r(x-2,y-28,5,12,'#30543b');r(x-2,y-29,5,6,gold);r(x-3,y-30,7,2,'#ffe4a1');
  r(x-4,y-20,9,4,'#416242');r(x-6,y-17,13,13,'#253b37');
  r(x-5,y-15,11,5,'#dbaa60');r(x-4,y-14,9,3,ivory);
  for(const side of [-1,1]){
   r(x+8*side-2,y-11,5,6,'#9bb6c6');r(x+8*side-1,y-10,3,3,ivory)
  }
  r(x-9,y-10,19,6,'#6b8195');r(x-7,y-4,15,4,'#566781');
  r(x-9,y-11,19,2,ivory);r(x-6,y-8,3,7,'#bccede');r(x+3,y-8,2,6,'#92b1ca');
  for(const d of [-7,5,0])r(x+d,y-13+(d?0:1),4,3,'#d5edec')
 }
 function meeting(a,t){
  const b=privateEvent.contract(a),c=colors[b.kind];
  lights(b,t);
  oval(113,71,18,2,'#351e2d');
  r(96,69,36,2,c[1]);r(96,70,36,1,c[0]);
  bucket(108,69);flute(122,53,true);flute(130,53,true);
  if(b.kind==='wedding')bloom(101,68,c)
 }
 function center(a,t){
  const c=colors[privateEvent.contract(a).kind],x=t.x,y=t.y;
  r(x-4,y-9,9,19,c[0]);r(x-4,y-9,1,19,c[2]);r(x+4,y-9,1,19,c[2]);
  r(x-3,y+5,7,2,'#532e42');
  if(a.round===3){
   for(const dx of [-2,2]){
    r(x+dx-1,y-4,3,5,ivory);r(x+dx,y-3,1,4,gold);r(x+dx,y+1,1,3,ivory)
   }
  }else{
   r(x-2,y,5,5,'#d2aa62');bloom(x,y-1,c)
  }
 }
 function scene(b,i,choice){
  const canvas=$('hostScene');
  if(!canvas?.getContext)return;
  const still=document.body.classList.contains('still')||matchMedia('(prefers-reduced-motion: reduce)').matches;
  const token={},start=performance.now(),c=colors[b.kind],rose=b.welcome[1][0]==='Cuvée Rosé';
  canvas.frameToken=token;
  function draw(now){
   if(!canvas.isConnected||token!==canvas.frameToken)return;
   const t=still?2:Math.min(2,(now-start)/1000),prior=g;
   const lift=choice===0&&i===2?Math.round(10*Math.min(1,t*2.5)):0;
   g=canvas.getContext('2d');g.save();g.imageSmoothingEnabled=false;
   try{
    g.drawImage(guestPortrait.backdrop(b.level),-92,0);
    r(0,0,232,82,'#190f2d30');
    // Two guests in the background leave the host and the order in focus.
    for(const side of [-1,1]){
     const x=116+side*82;
     g.save();g.translate(x,9);g.scale(.76,.76);
     guestPortrait.diner({look:(b.look+(side===1?10:7))%30,side:-side},lift?'happy':'',t,still);
     g.restore()
    }
    lights(b,t);
    g.save();g.translate(116,0);
    guestPortrait.diner({look:b.look,side:1},choice==null?'asking':choice?'unsure':'happy',t,still);
    g.restore();
    r(0,61,232,21,ink);r(0,63,232,19,c[0]);r(0,63,232,3,c[1]);r(0,67,232,1,c[2]);
    r(0,78,232,1,c[2]);r(0,80,232,2,ink);
    for(const x of [34,198]){
     oval(x,67,20,4,'#231c3580');oval(x,66,17,4,ivory);oval(x,66,14,3,'#cd9758');oval(x,65,13,3,'#fffbe1');
     flute(x-12,50-lift,i===2||choice===0,i!==1&&rose);
     if(lift){r(x-16,62-lift,5,4,guestPalette((b.look+(x>116?10:7))%30).skin)}
    }
    for(const x of [6,55,177,226]){
     r(x-3,52,7,14,'#c28b4b');r(x-2,51,5,14,ivory);r(x-1,46,3,5,'#fc9e58');r(x,45,1,5,'#fff8aa');
     glow(x,47,14)
    }
    if(i!==1)bucket(78,73);
    else{
     g.save();g.translate(77,73);g.scale(3,3);bottle(-2,0,2);bottle(3,0,1);g.restore()
    }
    r(95,65,42,10,ink);r(96,64,40,10,c[2]);r(98,65,36,7,'#fff4d6');
    for(const x of [106,118,126])r(x,68,6,1,'#9e5860');
    if(b.kind!=='company'){bloom(97,72,c);bloom(136,72,c)}
    else{r(100,66,3,5,c[0]);r(100,67,3,2,gold)}
    flute(150,53-lift,choice===0||i===2,i!==1&&rose);
    if(lift){
     const {shirt,skin}=guestPalette(b.look),hand=65-lift;
     r(136,hand-1,11,7,ink);r(135,hand,11,5,shirt);
     r(136,hand+4,9,1,'#291b2955');r(144,hand,2,5,ivory);
     r(146,hand,6,4,skin);r(147,hand-1,2,2,skin)
    }
    if(choice===0)for(let n=0;n<6;n++){
     const x=57+n*24,y=20+((n*17)%30)-Math.round(3*t);
     const d=1+Math.round(Math.abs(Math.sin(t*4+n)));
     r(x-d,y,2*d+1,1,gold);r(x,y-d-1,1,2*d+3,ivory)
    }
   }finally{g.restore();g=prior}
   if(!still&&t<2)requestAnimationFrame(draw)
  }
  draw(start)
 }
 return {meeting,center,scene}
})();
;
/* regional-cards.js */
// House menus for Regional Wine Night. Names match the Atlas. Numeric
// references are cellar IDs. Each named pour refers to this game's bottling.
// Keyed choices are first here, shuffled once when the guest is served.
// Ordinary bank codes are hand-picked. A region in a distractor isn't a match.
const regionalCards={
 'Bordeaux':{
  geography:'i61 m64 m65 m66 m67 m69 m70 h22 h23 h25 m438',
  map:['We’re in Bordeaux. Which Left Bank wine district starts just south of the city?','Graves|Pomerol|Saint-Émilion|Haut-Médoc','Graves stretches south from Bordeaux. The Médoc lies to the north, while Pomerol and Saint-Émilion are across the rivers.'],
  country:'France',wines:[20,21,29,30],focus:'Compare the two banks. Ask whether they like a firm grip or a softer finish.',
  menu:[['Pâté on toast','Wellfleet oysters'],['Rack of lamb','Beef with shallot jus'],['Poached pears','Chocolate cake']],
  // Keep introductory material separate from Certified estate questions.
  bank:'i61 i62 i63 m57 m58 m59 m60 m64 m65 m66 m67 m69 m70 h22 h23 h24 h25 m438 m439 h1 h2 h17 h18 h19 h20 h21 h202 h203 h205 h206 h207 h262 h343 h346 h349',
  easy:[
   ['We’d love to visit the vineyards of Bordeaux. Which country should we plan a trip to?','France|Italy|Spain|Portugal','Bordeaux is in France. Its red wines are often blends.'],
   ['This young Bordeaux leaves my gums feeling dry. What causes that?','Tannin|Acidity|Sugar|Alcohol','Tannin gives red wine that drying grip. Acidity makes your mouth water.'],
   ['The label calls this Bordeaux a blend. What does that mean?','The winemaker combined different batches|The grapes all came from one vineyard|The wine spent time in oak|The grapes were picked late','A winemaker can blend different grapes or batches of wine. Cabernet Sauvignon and Merlot are a familiar example.'],
   ['What gives my red Bordeaux most of its color?','Grape skins|Grape seeds|Oak barrels|Vine stems','The juice picks up color as it sits with the dark grape skins.'],
   ['I like a red that feels rich and has a good grip on the gums. Which style fits?','Full-bodied with firm tannins|Full-bodied with soft tannins|Light-bodied with firm tannins|Light-bodied with soft tannins','Full body gives a wine weight in your mouth. Firm tannins give you that grip on your gums.']
  ],
  pours:[
   [1,'I like Merlot. Which of your Bordeaux reds has ripe plum and cocoa?','Pomerol|Haut-Médoc|Graves Rouge|Saint-Émilion','Our Pomerol is soft and plummy with a cocoa note. The Saint-Émilion has more black cherry and herbs.',29],
   [1,'A friend loved one of your reds with tobacco and toasted wood on the nose. Which one was it?','Graves Rouge|Saint-Émilion|Haut-Médoc|Pomerol','The Graves has cassis, tobacco and toast. Our other Left Bank red leans toward cedar and pencil shavings.',21],
   [2,'Which flight starts with dried herbs on the Right Bank and finishes with cedar and pencil shavings on the Left?','Saint-Émilion then Haut-Médoc|Pomerol then Graves|Haut-Médoc then Saint-Émilion|Saint-Émilion then Pomerol','Our Saint-Émilion has dried herbs. Across the estuary, the Haut-Médoc has a cedary pencil-box aroma.'],
   [2,'We’d like to save the last glass of this old Médoc for later. How would you keep it clear of sediment?','Let it settle upright and decant slowly|Pour the first glasses and stand it up again|Decant twice to soften the tannin|Give it a quick pour through a cork sieve','Let the sediment settle. Use a light at the shoulder and stop pouring as the sediment approaches the neck.']
  ],
  pairs:[
   [1,'Rack of lamb',20,'I’d like a firm red with cedar and blackcurrant for the lamb.','I like some grip with the fat on this lamb. Which Left Bank red has that pencil-box aroma?','Haut-Médoc|Pomerol|Saint-Émilion|Graves Rouge','The tannin stands up to the lamb. The cedar and blackcurrant point to our Haut-Médoc.'],
   [1,'Beef with shallot jus',29,'Could we have a softer red with plum and cocoa for the beef?','My jus is silky. I’d like a Merlot-led red that echoes that texture, with plum and cocoa.','Pomerol|Saint-Émilion|Haut-Médoc|Graves Rouge','Pomerol has the soft texture and cocoa note. Our Saint-Émilion also has plum but finishes on dried herbs.']
  ]
 },
 'Burgundy':{
  geography:'m77 m78 m79 m80 h31 h32',
  map:['We’re starting in Chablis and heading south. Which of these places is in the Mâconnais?','Pouilly-Fuissé|Meursault|Volnay|Chablis','Pouilly-Fuissé is near Mâcon in southern Burgundy. Meursault and Volnay are farther north in the Côte de Beaune.'],
  country:'France',wines:[1,2,3,35],focus:'Pour the whites side by side. Find out how much richness the table wants.',
  menu:[['Wellfleet oysters','Mushroom tartlet'],['Lobster with drawn butter','Roast duck'],['Pear tart','Crème brûlée']],
  bank:'i66 m74 m76 m77 m78 m79 m80 m82 h31 h32 h35 h212 h213 m441 m442 h3 h16 h28 h29 h208 h209 h210 h211 h214 h215 h259 h268 h274 h275',
  easy:[
   ['We’d love to visit Burgundy on our honeymoon. Which country should we fly to?','France|Italy|Germany|Spain','Burgundy is in France. On a French label you may see its French name, Bourgogne.'],
   ['I’d like a light red Burgundy. Which of these is a red grape?','Pinot Noir|Chardonnay|Riesling|Sauvignon Blanc','Pinot Noir has dark skins and can make a light, silky red. The other three are white grapes.'],
   ['This white Burgundy makes my mouth water. What am I noticing?','Acidity|Tannin|Alcohol|Sweetness','Acidity gives a wine its tart edge. Think of how your mouth waters when you bite into a lemon.'],
   ['My Chardonnay smells of vanilla and toast. What might it have aged in?','Oak barrels|Stainless steel tanks|Glass bottles|Concrete tanks','Oak can give Chardonnay a toasted or vanilla scent. Steel, glass and concrete add little flavor.'],
   ['One white Burgundy feels much creamier than the other. What am I comparing?','Body and texture|Color and depth|Aroma intensity|Length of finish','Body is the weight of the wine. Texture describes how it feels, from silky to creamy or even rough.']
  ],
  pours:[
   [1,'I’d like a white Burgundy with ripe pear and toast and just a little richness. Which one fits?','Pouilly-Fuissé|Chablis|Meursault|Volnay','The Pouilly-Fuissé has ripe pear and light toast. The Meursault is creamier and the Chablis is leaner.',3],
   [1,'What should I expect to smell in your Volnay as it opens up?','Cherry, violet and forest floor|Plum, cocoa and vanilla|Blackcurrant, cedar and mint|Blackberry, raisin and pepper','The Volnay on our list is a lighter Pinot Noir with red cherry, violets and earthy notes.',35],
   [2,'How would you order our three Burgundian Chardonnays from north to south, ending in the Mâconnais?','Chablis, Meursault, Pouilly-Fuissé|Meursault, Chablis, Pouilly-Fuissé|Chablis, Pouilly-Fuissé, Meursault|Pouilly-Fuissé, Meursault, Chablis','Begin in Chablis. Meursault is in the Côte de Beaune, with Pouilly-Fuissé farther south in the Mâconnais.'],
   [2,'The Meursault smells buttery and toasty. Which cellar process can soften acidity and give that butter note?','Malolactic conversion|Whole-bunch pressing|Stirring the lees|Aging in new oak','Malolactic conversion changes malic acid into softer lactic acid. It can also yield buttery diacetyl.']
  ],
  pairs:[
   [0,'Wellfleet oysters',1,'For the oysters I’d like a lean, lemony white with very little oak.','I want the brine to linger. Which Chardonnay brings tart apple and a chalky edge without much toast?','Chablis|Meursault|Pouilly-Fuissé|Volnay','Our Chablis has enough acidity to lift the oysters and very little oak to cover their delicate brine.'],
   [1,'Lobster with drawn butter',2,'I want a creamy white with toasted nuts to match this lobster.','The drawn butter is the richest part of my plate. Which white echoes it with a toasted hazelnut note?','Meursault|Pouilly-Fuissé|Chablis|Volnay','Our Meursault matches the weight of the butter. Toasted nuts set it apart from the pear in our Pouilly-Fuissé.']
  ]
 },
 'Tuscany':{
  geography:'m129 m131 h62 m445',
  map:['Which Tuscan wine region is closest to the Mediterranean coast?','Bolgheri|Chianti Classico|Montalcino|Montepulciano','Bolgheri sits near the Tuscan coast. The other three are inland.'],
  country:'Italy',wines:[41,40],focus:'Ask about the sauce. The tomato and the slow braise need very different glasses.',
  menu:[['Tomato bruschetta','Prosciutto and melon'],['Braised short ribs','Spaghetti Bolognese'],['Tiramisu','Fresh peaches']],
  bank:'m124 m129 m131 m132 m137 m138 h62 h64 m445 h63 h219 h220 h221 h587 h590 h591 h592 h593 h596 h598 h599 h600 h601',
  easy:[
   ['We want to see the vineyards of Tuscany. Which country are we heading to?','Italy|Spain|France|Portugal','Tuscany is part of Italy. Sangiovese is a red grape you’ll encounter there.'],
   ['I see “rosso” on this Tuscan label. What color wine should I expect?','Red|White|Pink|Amber','Rosso means red in Italian. Bianco means white.'],
   ['I like the tart cherry flavor in this Tuscan red. What gives it that mouthwatering lift?','Bright acidity|High alcohol|Heavy oak flavors|Strong tannins','Acidity gives a wine its tart edge and makes your mouth water. Sangiovese often has that fresh cherry bite.'],
   ['My Sangiovese smells of strawberries and sour cherries. Where do those aromas fit?','Red fruit|Black fruit|Tropical fruit|Citrus fruit','Strawberry and sour cherry are red fruit aromas. Blackberries and blackcurrants belong in the black fruit group.'],
   ['The vintage on my Tuscan red is 2019. What happened that year?','The grapes were harvested|The wine was bottled|The wine went on sale|The vines were planted','The vintage tells you when the grapes were picked. The wine may have aged for years before it went on sale.']
  ],
  pours:[
   [1,'I’d like the brighter of your Tuscan reds. Which one has sour cherry and a little oregano?','Chianti Classico|Brunello di Montalcino|Haut-Médoc|Beaujolais','Our Chianti Classico has tart cherry and oregano. Our Brunello has more weight and dried fruit.',41],
   [1,'I like Sangiovese with some age. Which red on your list shows dried cherry and leather?','Brunello di Montalcino|Chianti Classico|Napa Cabernet|Haut-Médoc','Our Brunello shows dried cherry, herbs and leather. The Chianti Classico has a fresher cherry character.',40],
   [2,'Which order lets me compare both house Sangioveses, saving the fuller one for last?','Chianti Classico, then Brunello|Brunello, then Chianti Classico|Brunello, then Napa Cabernet|Chianti Classico, then Haut-Médoc','Our Chianti Classico is the lighter start. The more powerful Brunello follows. The other two wines are Cabernet-led.'],
   [2,'This mature Brunello has sediment and its perfume is fading fast. How would you serve the rest?','Separate the deposit gently and serve now|Allow an hour in a broad decanter|Pour it through a fine mesh into each glass|Decant twice to soften the tannins','Handle the mature wine gently. Remove sediment with minimal extra exposure to air to protect its fading aromas.']
  ],
  pairs:[
   [0,'Tomato bruschetta',41,'For the bruschetta I’d love a bright red with tart cherry and herbs.','Which red can handle the acid in these tomatoes and echo the oregano without overpowering the toast?','Chianti Classico|Brunello di Montalcino|Napa Cabernet|Haut-Médoc','Bright acidity keeps the wine fresh beside the tomatoes. The oregano in our Chianti Classico echoes the herbs.'],
   [1,'Braised short ribs',40,'I’d love a full red with dried cherry and leather for my short ribs.','The sauce has cooked down to a glaze. Which Sangiovese brings enough weight and a savory leather note?','Brunello di Montalcino|Chianti Classico|Haut-Médoc|Napa Cabernet','The more powerful Brunello stands up to the reduction. Its dried cherry and leather complement the slow braise.']
  ]
 },
 'Rioja':{
  geography:'m145 h173 m446',
  map:['We’ve booked a cellar tour in Haro. Which part of Rioja will we be in?','Rioja Alta|Rioja Oriental|Rioja Alavesa|Ribera del Duero','Haro is a wine town in Rioja Alta, in the west of the region.'],
  country:'Spain',wines:[48,49],focus:'We’ve opened two reds side by side. Listen for fresh fruit, oak and signs of age.',
  menu:[['Charred peppers','Mushroom tartlet'],['Lamb with rosemary','Duck confit'],['Orange almond cake','Poached pears']],
  bank:'i83 i84 m144 m145 m149 h173 m446 h84 h226 h548 h550 h551 h552 h555 h556 h557 h558 h559',
  easy:[
   ['We’re hoping to visit Rioja this fall. Which country should we head to?','Spain|Portugal|Argentina|Chile','Rioja is in Spain. Tempranillo is a common grape in its red wines.'],
   ['If I order a glass of Rioja tinto, what color wine will I get?','Red|White|Pink|Amber','Tinto means red on a Spanish wine label. Blanco means white.'],
   ['My Rioja smells of vanilla. Where might that aroma come from?','Oak barrels|Stainless steel tanks|Glass bottles|Concrete tanks','Wine can pick up vanilla and spice aromas while it ages in oak.'],
   ['My Rioja looks brick-colored at the rim. What can that suggest about a red?','It has some age|It has more tannin|It has more alcohol|It has more sugar','As red wine ages, its color often shifts toward brick or orange. The change is easiest to see at the rim.'],
   ['There’s a little sediment in our Rioja. How can we keep it out of the glasses?','Stand the bottle up and let it settle|Roll the bottle just before pouring|Pour it all into a pitcher at once|Swirl between each pour','Standing the bottle upright lets the sediment settle at the bottom. Pour slowly and leave the deposit behind.']
  ],
  pours:[
   [1,'Which of your Riojas has fresh red cherry, vanilla and a hint of dill?','Rioja Reserva|Rioja Gran Reserva|Chianti Classico|Napa Cabernet','The Reserva on this list shows cherry, vanilla and dill. The Gran Reserva shows more developed fruit.',48],
   [1,'I’d like the more mature of your Riojas, with dried strawberry, leather and coconut. Which is it?','Rioja Gran Reserva|Rioja Reserva|Haut-Médoc|Chianti Classico','Our Gran Reserva has those developed strawberry and leather aromas. Our Reserva tastes more of fresh cherry.',49],
   [2,'Both Riojas smell of oak. Which change points to fruit developing with age rather than a different barrel?','Fresh cherry to dried strawberry|Vanilla to coconut|Clove to toast|Dill to smoke','A shift from fresh to dried fruit suggests development. Vanilla, toast, dill and coconut can all come from oak.'],
   [2,'Heading east along the Ebro through Rioja, which of today’s zones would I reach last?','Rioja Oriental|Rioja Alta|Rioja Alavesa|Ribera del Duero','The Ebro passes through Rioja Alta and along Alavesa before reaching the eastern zone, Rioja Oriental.']
  ],
  pairs:[
   [1,'Lamb with rosemary',48,'I like fresh cherry and a touch of dill with rosemary lamb.','Which Rioja has a fresher fruit profile and an herbal oak note to pick up the rosemary on the lamb?','Rioja Reserva|Rioja Gran Reserva|Napa Cabernet|Haut-Médoc','Our Reserva has fresh cherry and a hint of dill that works with rosemary. Our Gran Reserva is more leathery.'],
   [1,'Duck confit',49,'Could we have a mature red with dried strawberry for the confit?','With all that slow-cooked duck, I’d like a Rioja showing leather and dried fruit.','Rioja Gran Reserva|Rioja Reserva|Beaujolais|Chianti Classico','Our Gran Reserva has the leather and dried strawberry to match the savory depth of the confit.']
  ]
 },
 'Napa Valley':{
  geography:'i12 m179 m190 h99',
  map:['We’re heading up the valley from Napa. Which of these stops is farthest north?','Calistoga|Oakville|Rutherford|Yountville','Heading up the valley, you pass Yountville, Oakville and Rutherford before reaching Calistoga.'],
  country:'United States',wines:[4,36,31,22,50],focus:'We’ve opened five wines. Ask if the guest wants bright fruit or a fuller, riper style.',
  menu:[['Miso scallop','Tuna with sesame'],['Grilled ribeye','Roast chicken'],['Peach salad','Pecan pie']],
  bank:'i12 m185 m179 m190 h100 h98 h99 h101 h231 h699 h700 h702 h704 h705 h707 h709 h710 h713 h715',
  easy:[
   ['We’re planning a trip to Napa Valley. Which country is it in?','United States|Canada|Chile|Australia','Napa Valley is in the United States. It’s especially well known for Cabernet Sauvignon.'],
   ['I’d like to try a white wine from Napa. Which of these is a white grape?','Chardonnay|Cabernet Sauvignon|Merlot|Zinfandel','Chardonnay is a white grape. Even White Zinfandel starts with a dark-skinned grape.'],
   ['I feel a little warmth as I swallow this Cabernet. What causes that?','Alcohol|Acidity|Tannin|Carbon dioxide','Alcohol can give you a warm feeling in your throat. Tannin gives you a dry feeling on your gums.'],
   ['I smell tropical fruit in this ripe Chardonnay. Which fruit fits that description?','Pineapple|Green apple|Lemon|Peach','Pineapple is a tropical fruit. Green apple is a tree fruit, lemon is citrus and peach is a stone fruit.'],
   ['I’d like to swirl my Cabernet. How much room should I leave in the glass?','Plenty of space above the wine|Just a finger below the rim|Enough space for one more sip|Almost none','A modest pour leaves room to swirl. It also lets the aromas collect in the bowl.']
  ],
  pours:[
   [1,'I’m looking for a Napa red with blackberry, a hint of raisin and some pepper. Which would you bring?','Zinfandel|Merlot|Cabernet Sauvignon|Pinot Noir','Our Zinfandel has brambly blackberry, raisin and pepper. The Napa Merlot leans toward plum and mocha.',50],
   [1,'I’d like a lighter Napa red with cranberry and spice. Which one fits?','Carneros Pinot Noir|Napa Merlot|Napa Zinfandel|Napa Cabernet','The Pinot from the Napa side of Carneros has tart red fruit and spice with less grip than the Cabernet.',36],
   [1,'Heading north from the bay to Calistoga, how does Napa Valley’s climate usually change?','Warmer as you leave the bay|Cooler as the valley narrows|Foggier the farther inland you go|Windier as ocean breezes pick up','Fog and breezes cool the southern end. The northern valley generally gets warmer farther from San Pablo Bay.'],
   [2,'We like vanilla in Napa reds. Which flight starts with soft plum and mocha, then gets firmer with blackcurrant?','Merlot then Cabernet Sauvignon|Cabernet Sauvignon then Merlot|Pinot Noir then Zinfandel|Zinfandel then Cabernet Sauvignon','Our Napa Merlot opens with ripe plum and mocha. The Cabernet follows with a firmer structure and blackcurrant.'],
   [2,'Our Napa Chardonnay smells of vanilla and butter. Which cellar choices best explain that combination?','Oak and malolactic conversion|Oak and cold stabilization|Stainless steel and lees stirring|Skin contact and barrel fermentation','Toasted oak can give vanilla. Malolactic conversion can add buttery diacetyl and soften the acidity.']
  ],
  pairs:[
   [1,'Grilled ribeye',22,'For the ribeye I’d like a firm red with blackcurrant and vanilla.','What would stand up to the marbling and echo the char, with cassis and vanilla?','Cabernet Sauvignon|Zinfandel|Merlot|Pinot Noir','The Napa Cabernet has grip for the marbling, cassis and a vanilla note from oak. The Zinfandel shows more raisin.'],
   [1,'Roast chicken',4,'Can you match the golden skin on my chicken with a buttery white?','I like the buttery pan juices best. What would echo that richness with a tropical fruit note?','Napa Chardonnay|Sancerre Blanc|Mosel Kabinett|Chablis','The Napa Chardonnay has the body and butter note for the pan juices, with ripe pineapple to finish.']
  ]
 },
 'Loire Valley':{
  geography:'m93 h40 m443',
  map:['We’re staying in Nantes. Which of these Loire wine regions is closest?','Muscadet|Vouvray|Chinon|Sancerre','Muscadet vineyards surround Nantes near the Atlantic end of the Loire Valley.'],
  country:'France',wines:[13,14,7,18,19],focus:'Work from the coast upriver. Check sweetness before you recommend a white.',
  menu:[['Goat cheese salad','Mussels in white wine'],['Ginger pork','Quail with olives'],['Pear tart','Lemon sorbet']],
  bank:'i69 m89 m90 m91 m93 h37 h38 h40 m443 h5 h625 h626 h627 h628 h629 h630 h631 h633 h634 h635 h638 h639 h640 h642',
  easy:[
   ['We’d love to tour the Loire Valley. Which country should we visit?','France|Spain|Italy|Germany','The Loire Valley is in France. It takes its name from the Loire River.'],
   ['Which of these grapes on the Loire list has pale green skins?','Sauvignon Blanc|Cabernet Franc|Pinot Noir|Gamay','Sauvignon Blanc is a white grape. Cabernet Franc, Pinot Noir and Gamay have dark skins.'],
   ['I’d like just a hint of sweetness in my white. What style should I ask for?','Off-dry|Bone dry|Medium-sweet|Very sweet','An off-dry wine has a little noticeable sweetness. A bone-dry wine has almost none.'],
   ['This Loire white smells like freshly cut grass. What kind of aroma is that?','Herbal|Floral|Tropical fruit|Baking spice','Fresh grass and green herbs go together in the herbal group. Sauvignon Blanc often has those aromas.'],
   ['I’d like a Loire white with the refreshing bite of a lemon. Which style should I try?','A crisp white with plenty of acidity|A soft white with little acidity|A rich white with lots of oak|A mellow, low-acid dessert wine','Acidity gives a white wine that crisp, mouthwatering taste. A low-acid white usually feels softer.']
  ],
  pours:[
   [1,'I like a white with quince, honey and enough acidity to stay refreshing. What would you pour?','Vouvray Demi-Sec|Sancerre Blanc|Pouilly-Fumé|Chablis','Our demi-sec Vouvray has a touch of sweetness and lively acidity. Its Chenin Blanc brings quince and honey.',7],
   [1,'Which of your Loire reds has raspberry, violets and a little green pepper?','Chinon Rouge|Bourgueil|Haut-Médoc|Chianti Classico','The Chinon has raspberry and pepper. Our other Cabernet Franc, Bourgueil, has red currant and graphite.',18],
   [2,'Which two Sauvignons take us across the Loire from the west bank to a flintier glass on the east?','Sancerre then Pouilly-Fumé|Pouilly-Fumé then Sancerre|Vouvray then Sancerre|Sancerre then Vouvray','Sancerre sits on the west bank. Across the Loire, our Pouilly-Fumé has grapefruit and a flinty finish.'],
   [2,'Which Loire reds did we taste first north of the river with leafy notes, then by the Vienne with green pepper?','Bourgueil then Chinon|Chinon then Bourgueil|Sancerre then Bourgueil|Chinon then Sancerre','Bourgueil lies north of the Loire. Chinon follows the Vienne. Both of these reds are Cabernet Franc.']
  ],
  pairs:[
   [0,'Goat cheese salad',13,'I like lemon and fresh herbs with goat cheese. Which dry white would you pour?','Which dry Sauvignon has enough acidity for the chèvre and has that gooseberry note I love?','Sancerre Blanc|Pouilly-Fumé|Vouvray Demi-Sec|Chablis','Our Sancerre echoes the herbs and has acidity to match the tang of the cheese. The Pouilly-Fumé is flintier.'],
   [0,'Mussels in white wine',14,'Which crisp white would bring a grapefruit note to this broth?','I want a dry white to cut through this garlicky broth. Can we go for one with a struck-flint aroma?','Pouilly-Fumé|Sancerre Blanc|Vouvray Demi-Sec|Chablis','Our Pouilly-Fumé has the grapefruit, flint and acidity for the broth. Sancerre gives more gooseberry.']
  ]
 },
 'Mosel':{
  geography:'',
  map:['If we follow the Mosel downstream through Germany, which river will we reach?','Rhine|Danube|Main|Elbe','The Mosel is a tributary of the Rhine. The Saar and Ruwer flow into the Mosel farther upstream.'],
  country:'Germany',wines:[11],focus:'We’re featuring a single Kabinett. Ask how sweet they like their wine and what’s on the plate.',
  menu:[['Smoked salmon','Chili shrimp'],['Ginger pork','Thai green curry'],['Sliced pears','Fresh peaches']],
  bank:'m161 m162 m163 m164 m404 h90 h91 h10 h93 h230 h604 h605 h606 h607 h608 h609 h611',
  easy:[
   ['We’d like to visit the Mosel wine region. Which country should we go to?','Germany|Austria|Switzerland|Hungary','The Mosel is one of Germany’s wine regions. Riesling is its best-known white grape.'],
   ['I’m new to the Mosel. What color wine do you usually get from Riesling?','White|Red|Rosé|Tawny','Riesling is a white grape. It can make a pale, almost colorless wine or a richly golden one.'],
   ['Our Riesling tastes a little sweet. What’s left in the wine to give it that sweetness?','Grape sugar|Grape tannin|Tartaric acid|Carbon dioxide','When yeast leaves some of the grape sugar behind, the wine can taste sweet.'],
   ['This white tastes so fresh. What does a cool growing season help grapes keep as they ripen?','Acidity|Extra sugar|Thicker skins|More tannin','Grapes lose acid as they ripen. Cooler conditions can slow that loss and help the wine stay crisp.'],
   ['You mentioned a citrus aroma in this Riesling. Which fruit should I look for?','Lime|Green apple|Peach|Pear','Lime, lemon and grapefruit are citrus fruits. This Riesling also smells of green apple, a different kind of fruit.']
  ],
  pours:[
   [1,'My Mosel Riesling tastes sweet at first, then makes my mouth water. What keeps it feeling light?','High acidity|High tannin|Heavy new oak|High alcohol','Acidity balances the residual sugar. Our Kabinett feels light even with a little sweetness.',11],
   [1,'When I see Kabinett on a Riesling, what does that word tell me?','How ripe the grapes were at harvest|How much sugar is left in the wine|How long the wine spent in barrel|How steep the vineyard is','Kabinett describes ripeness at harvest. The winemaker can ferment the wine dry or leave some sweetness.'],
   [1,'Why go to the trouble of growing Riesling on a steep, south-facing slope in the Mosel?','More direct sunlight for ripening|A longer stretch of morning shade|More water held near the roots|Less wind reaching the grapes','A well-oriented slope can catch sunlight more directly, helping Riesling ripen in a cool climate.'],
   [2,'Where were we standing when we watched the Mosel flow into the Rhine?','Koblenz|Mainz|Trier|Würzburg','The Mosel flows past Trier and eventually joins the Rhine at Koblenz.'],
   [2,'How can the slate in a Mosel vineyard help the vines after sunset?','It gives back heat stored during the day|It channels warm air uphill at night|It reflects heat from the river after dark|It draws warm water up to the roots','Sun-warmed slate releases some heat after sunset, helping moderate temperatures on these steep sites.']
  ],
  pairs:[
   [0,'Smoked salmon',11,'For the salty salmon, how would you want the Riesling to taste? I like light whites with a touch of sugar.','I want a little sweetness to contrast with the salt in the salmon. How would you balance the richness of the fish?','Off-dry with lively acidity|Dry with lively acidity|Off-dry with very low acidity|Rich, sweet and low in acidity','Our off-dry Kabinett contrasts the salt with a little sweetness. Fresh acidity cuts through the rich fish.'],
   [1,'Thai green curry',11,'This curry has some heat. What sort of Riesling could take the edge off?','How would you balance the heat of this curry if I want to avoid any extra burn from the wine?','Off-dry, lower alcohol|Bone dry, higher alcohol|Off-dry, higher alcohol|Bone dry, low acidity','Our Kabinett is off-dry and low in alcohol. Its sweetness helps with chili and its acidity lifts the coconut milk.']
  ]
 }
};

// A VIP adds a service preference. A collector asks about a specific
// place or wine and gets a cellar note alongside the pairing explanation.
const regionalHosts={
 'Rack of lamb':['price','Keep the price between us.',
  'I collect Left Bank reds. Which glass has the cedar and firm tannin I love with a fatty lamb chop?',
  'The Haut-Médoc is on the Left Bank, where Cabernet Sauvignon often leads the blend.'],
 'Beef with shallot jus':['taste','My guest will taste the bottle.',
  'I’m looking for a Right Bank red like the ones I’ve put away. What has plush plum and cocoa to go with this jus?',
  'Pomerol is on the Right Bank. Merlot is its signature grape.'],
 'Wellfleet oysters':['glass','Just one glass for me.',
  'I buy a lot of northern Burgundy. Which Chardonnay has the lemon and chalk notes I like with briny oysters?',
  'Chablis is Burgundy’s northern outpost in the Yonne.'],
 'Lobster with drawn butter':['wait','Wait until my guest gets here.',
  'I’m building a case of Côte de Beaune whites. Which one has that hazelnut note to go with the drawn butter?',
  'Meursault is a village in the Côte de Beaune.'],
 'Tomato bruschetta':['pour','A small pour, please.',
  'We collect reds from the hills between Florence and Siena. Which one has the bright cherry I like with tomato?',
  'Chianti Classico comes from the historic growing area between those two cities.'],
 'Braised short ribs':['host','I’ll taste the bottle first.',
  'I’m saving a few Tuscan reds for a dinner like this. Which full-bodied Sangiovese shows dried cherry and leather?',
  'Brunello is the local name for Sangiovese in Montalcino.'],
 'Lamb with rosemary':['quiet','Keep it quiet during the speech.',
  'I collect Rioja with a little American oak character. Which glass pairs that dill note with lively red cherry?',
  'Dill and vanilla can both suggest American oak.'],
 'Duck confit':['price','Show me the price discreetly.',
  'I have some older Rioja at home. What would give me that same dried strawberry and leather alongside the confit?',
  'Gran Reserva calls for extended aging. Look for developed fruit as well as oak.'],
 'Grilled ribeye':['check','Bring me a single check.',
  'I save my biggest Napa reds for a steak like this. What has enough grip for the ribeye, with cassis and vanilla?',
  'Cassis is blackcurrant, a classic Cabernet Sauvignon descriptor.'],
 'Roast chicken':['replace','Could I have a clean glass?',
  'I’m laying down a few California whites. Which glass has the oak and buttery texture I want with roast chicken?',
  'Oak can add vanilla, while malolactic conversion can add a buttery aroma.'],
 'Goat cheese salad':['refill','Ask before you top me up.',
  'I love the Sauvignon Blancs west of the river. Which glass brings that gooseberry note to the goat cheese?',
  'Sancerre is on the west bank of the upper Loire.'],
 'Mussels in white wine':['blind','Keep the label hidden.',
  'My cellar is mostly whites from the east bank opposite Sancerre. Which one brings a flinty edge to the broth?',
  'Pouilly-Fumé is made from Sauvignon Blanc on the east bank of the Loire.'],
 'Smoked salmon':['pour','A small pour to start, please.',
  'I collect delicate Rieslings. What balance would let a little sweetness soften the salt and keep the salmon fresh?',
  'An off-dry Kabinett can feel light when the acidity is high.'],
 'Thai green curry':['refill','Check before topping up.',
  'I’m picking a Riesling from my cellar for curry. What should I look for on sweetness and alcohol to soften the heat?',
  'Kabinett alone leaves the sweetness open. Check the producer’s tasting notes.']
};
;
/* regional-night.js */
// Regional Wine Night is a service theme. It uses the normal reservation,
// clocks, seat order, tier schedule and pay scale. A region never changes s.ids.
const regionalNight=(()=>{
 const names=Object.keys(regionalCards);
 const current=(f=s.floor)=>starredService()&&f?.night===s.night&&f.level===s.l?f.regional:null;
 const rows=new Map(),pools=new Map();
 const source=code=>rows.get(code)||byCode.get(code);
 function register(region,slug,group,tier,q,choices,why,extra={}){
  const options=choices.split('|'),code='vine-'+region.toLowerCase().split(' ')[0]+'-'+slug;
  const name=group==='pair'?'Food pairing':group==='pour'?'Choosing a bottle':'Wine basics';
  const row={code,name,regional:region,group,tier,q,why,needs:[],options,a:options[0],...extra};
  rows.set(code,row);
  return row
 }
 for(const [region,card] of Object.entries(regionalCards)){
  const geography=card.geography.split(' ');
  const pool=card.bank.split(' ').map(key=>{
   const id=({i:'intro16',m:'medium',h:'hard'})[key[0]]+'-'+key.slice(1);
   const row=byCode.get(id);
   return geography.includes(key)?{...row,geography:true}:row
  });
  const [q,choices,why]=card.map;
  pool.push(register(region,'map','study',1,q,choices,why,{geography:true,name:region==='Mosel'?'German wine':region}));
  card.easy.forEach(([q,opts,why],i)=>pool.push(register(region,'base'+i,'study',0,q,opts,why)));
  card.pours.forEach(([tier,q,opts,why,wine],i)=>pool.push(register(region,'glass'+i,'pour',tier,q,opts,why,
   {advice:true,...(wine==null?{}:{wineIds:[wine]})})));
  card.pairs.forEach(([course,plate,wine,intro,advanced,opts,why],i)=>{
   for(const tier of [1,2])pool.push(register(region,'plate'+i+'-'+tier,'pair',tier,tier===1?intro:advanced,opts,why,
    {dish:courses[course]+' · '+plate,needs:[wine],wineIds:[wine]}))
  });
  pools.set(region,pool)
 }
 function pairs(food){
  const a=current();
  return pools.get(a.name).filter(o=>o.dish&&o.tier===Math.min(s.l,2)&&(!food||o.dish.endsWith(' · '+food)))
 }
 function menu(){
  const card=regionalCards[current().name];
  return card.menu.map(group=>group.map(plate=>[plate,[]]))
 }
 // Plan one deck per difficulty. Reserve a geography question and a cellar
 // decision early, then rotate the rest. Unopened questions cost no exposure.
 function deck(region,tier){
  const pool=pools.get(region).filter(o=>!o.dish&&o.tier===tier&&studyLevelAllowed(o));
  const next=[],counts=rotation().counts;
  const shuffle=items=>mix(items).sort((a,b)=>(counts[a.code]||0)-(counts[b.code]||0));
  const study=shuffle(pool.filter(o=>!o.advice));
  const pour=shuffle(pool.filter(o=>o.advice));
  if(tier===0)return study.map(o=>o.code);
  const place=study.findIndex(o=>o.geography);
  if(study.length)next.push(...study.splice(Math.max(0,place),1));
  if(pour.length)next.push(pour.shift());
  if(tier===2&&s.l===3){
   const i=study.findIndex(o=>o.certified);
   if(i>=0)next.push(...study.splice(i,1))
  }
  // Spread the practical questions out through long runs of a single tier.
  while(study.length||pour.length){
   if(study.length)next.push(study.shift());
   if(study.length)next.push(study.shift());
   if(pour.length)next.push(pour.shift())
  }
  return next.map(o=>o.code)
 }
 function book(f){
  const recent=s.record.reports.filter(r=>r.regional).slice(0,names.length-1).map(r=>r.regional.name);
  const name=pick(names.filter(n=>!recent.includes(n)));
  f.regional={name,decks:[0,1,2].map(t=>deck(name,t))};
  // The reservation already exists. Keep the guest, their seat and their
  // history. Substitute the region's actual dinner order for the house dish.
  const guest=f.celebration||f.visit;
  if(guest){
   const menu=pairs(),fresh=menu.filter(o=>o.needs[0]!==guest.regular?.wine);
   guest.code=pick(leastSeen(fresh.length?fresh:menu)).code
  }
 }
 function question(tier,used){
  const a=current(),remaining=a.decks[tier].filter(id=>!used.includes(id));
  const covered=new Set(used.map(id=>source(id)).filter(Boolean).map(family));
  const code=remaining.find(id=>!covered.has(family(source(id))))||remaining[0];
  return {...source(code),regional:a.name}
 }
 // A returning diner remembers the previous successful recommendation.
 // VIPs require both a wine choice and a discreet service decision.
 function occasion(row,kind,regular){
  const item={...row,occasion:kind};
  const [service,request,question,note]=regionalHosts[row.dish.split(' · ')[1]];
  if(kind==='collector')return {...item,q:question,why:note+' '+row.why};
  if(kind==='vip'){
   const [yes,no,why]=specialRequests.service[service];
   const options=row.options.slice(0,2).flatMap(w=>[yes,no].map(act=>w+' · '+act));
   return {...item,q:request+' '+row.q,options,a:options[0],why:why+' '+row.why}
  }
  const prefix={
   birthday:'It’s my birthday. ',anniversary:'We’re celebrating our anniversary. ',
   indecisive:'Can you help me decide? ',
   demanding:'I’m particular about this. '
  };
  if(kind==='regular'){
   const wine=guestBook.bottleName(regular.wine);
   item.regular={...regular};
   return {...item,q:'I liked the '+wine+' last time. '+row.q}
  }
  item.q=(prefix[kind]||'')+row.q;
  return item
 }
 // The first group in the House list contains every featured pour exactly
 // once, including bottles on temporary loan. The other groups remain searchable.
 function bottles(){return regionalCards[current()?.name]?.wines||[]}
 function shelf(ids){
  const wines=bottles();
  return wines.length?[...wines,...ids.filter(id=>!wines.includes(id))]:ids
 }
 function label(id){
  return ({4:'Chardonnay',7:'Vouvray Demi-Sec',11:'Riesling Kabinett',13:'Sancerre',18:'Chinon',21:'Graves',22:'Cabernet Sauvignon',
   31:'Merlot',36:'Carneros Pinot Noir',40:'Brunello',48:'Reserva',49:'Gran Reserva',50:'Zinfandel'})[id]||cellar[id].label.split(',')[0]
 }
 function postcard(name,where){
  return '<button class="wineCountry" aria-label="Open '+name+' in the Wine Atlas" onclick="regionalNight.map(\''+where+'\')">'+
   '<canvas id="regionScene" width="252" height="54" aria-hidden="true"></canvas>'+
   '<span><small>Regional Wine Night</small><strong>'+name+'</strong></span><b>Map</b></button>'
 }
 function paint(name=current()?.name){
  const node=atlasGuide.places.get(name),canvas=$('regionScene');
  if(node&&canvas?.getContext)atlasArt.banner(canvas,node)
 }
 function selection(){
  const wines=bottles();
  return '<div class="regionalSelection"><b>Featured by the glass</b><div>'+wines.map(id=>
    '<span>'+drinkMark(cellar[id].color?'red':'white')+label(id)+'</span>').join('')+'</div></div>'
 }
 function briefing(covers,booking){
  const name=current().name;
  return postcard(name,'lineup')+'<p>“We’ve got '+covers+' covers for '+name+' night.'+booking+' '+regionalCards[name].focus+
    ' Expect questions about the region and one food pairing.”</p>'+selection()
 }
 function notes(){
  return current()?postcard(current().name,'dinner')+selection():''
 }
 let receiptName;
 function map(from){
  const name=from==='report'?receiptName:current()?.name;
  if(!name)return;
  const back=from==='report'?returnToReceipt:from==='dinner'?dinner:serviceNight.meeting;
  const restore=rememberPane();
  atlas.open(()=>{back();restore()},name,true)
 }
 function report(){
  const a=current(),entries=s.log.filter(o=>o.night===s.night&&o.regional===a.name);
  const by=test=>{
   const list=entries.filter(test);
   return [list.filter(o=>o.good).length,list.length]
  };
  return {name:a.name,study:by(o=>!isRecommendation(o)),pour:by(o=>!o.dish&&isRecommendation(o)),pair:by(o=>o.dish)}
 }
 function review(r){
  const a=r.regional;if(!a)return '';
  receiptName=a.name;
  const total=a.study[1]+a.pour[1]+a.pair[1],right=a.study[0]+a.pour[0]+a.pair[0];
  const item=(title,[n,d])=>d?'<div><span>'+title+'</span><strong>'+n+' / '+d+'</strong></div>':'';
  return '<details class="planDebrief regionalReview"><summary>'+a.name+' · '+(total?right+' / '+total+' regional answers':'Regional Wine Night')+'</summary>'+
   postcard(a.name,'report')+'<div class="regionCounts">'+item('Wine and place',a.study)+item('Recommendations',a.pour)+item('Food pairing',a.pair)+'</div>'+
   '<p>'+atlasGuide.places.get(a.name).clue+'</p></details>'
 }
 return {current,rows,names,pools,book,menu,pairs,question,occasion,bottles,shelf,briefing,notes,map,paint,report,review}
})();
;
/* inspection-service.js */
// Two ordinary guest slots carry the service checks. Each situation has
// a short observation for the inspector's column and a teachable correction.
// The first choice is the key. presentQuestion shuffles the four choices once.
const inspectionService=(()=>{
 const rows=new Map();
 function add(stage,tier,id,title,q,choices,why,praise){
  const code='guide-'+id,options=choices.split('|');
  rows.set(code,{code,name:'Table service',inspectionCheck:stage,tier,advice:true,
    title,q,options,a:options[0],needs:[],why,praise})
 }
 // First check · The guest sets a preference or describes the order.
 add(1,0,'price','Discretion',
  'I’m hosting and I’d rather keep my budget private. How can you show me what’s in my price range?',
  'Point out a few bottles in that range|Read out the prices as we go|Ask the table to agree on a price|Name the least expensive bottle',
  'Use the printed prices to discuss a range quietly. Let the host decide what to share.',
  'The host set a budget without anyone else hearing a number.');
 add(1,0,'approve','First taste',
  'I ordered the wine, but my sister knows this producer. Could she taste it for us?',
  'Offer her the first taste|Give the host a taste first|Start with the person by the bottle|Pour everyone a full glass together',
  'The host can ask someone else to taste the wine. In this case, offer the first taste to the sister.',
  'The first taste went to the sister who knew the producer.');
 add(1,0,'glass','One glass',
  'I’m only having one glass. Where on this wine list should I look first?',
  'Wines by the glass|Half bottles|The reserve cellar|The full dinner pairing',
  'Start with the by-the-glass selection for a single serving. A half bottle usually holds more than one glass.',
  'A guest who wanted one glass got a simple way to order it.');
 add(1,0,'label','The label',
  'Before you open it, I’d like to check the producer and year. Could you show me?',
  'Turn the unopened bottle’s label toward me|Show the capsule on the neck|Show the wine in a tasting glass|Offer the cork for inspection',
  'Turn the label toward the guest while the bottle is still sealed. Confirm the producer, wine and vintage.',
  'The host had time to read the label before the bottle was opened.');
 add(1,1,'quiet','Quiet service',
  'My partner is giving a speech. How can we open the Champagne quietly?',
  'Hold the cork and turn the bottle slowly|Hold the bottle and turn the cork quickly|Rock the cork gently from side to side|Pull the cork up in one steady motion',
  'With the chilled bottle pointed away from people, keep control of the cork and turn the bottle slowly for a gentle hiss.',
  'The Champagne was opened without interrupting a speech.');
 add(1,1,'oak','Serving temperature',
  'I can barely smell the fruit in this Chardonnay. It just came off ice. What would help?',
  'Let a small pour warm a little|Put the bottle back in ice water|Pour it into a chilled glass|Keep the pour cold and swirl harder',
  'Very cold wine can show little aroma. Let the sample warm a little and taste again before adjusting the bottle.',
  'A small sample of Chardonnay was allowed to open up in the glass.');
 add(1,1,'flight','Tasting order',
  'Could we compare a delicate dry white with a rich dessert wine? How would you serve them?',
  'Dry white first, separate glasses|Dessert first, separate glasses|Dessert first, reuse the same glass|Alternate pours in one glass',
  'Start with the lighter, dry wine. Separate glasses preserve each sample and let guests compare them side by side.',
  'A delicate white had its moment before the sweet wine arrived.');
 add(1,1,'waiting','Timing the pour',
  'The kitchen says our mains are twenty minutes away. Can you open the red when they arrive?',
  'Keep it sealed and confirm the timing|Open now and pour when the mains arrive|Decant now and pour with the mains|Offer a taste now and leave it open',
  'The guest chose the timing. Coordinate with the kitchen so the bottle can be presented and opened with the food.',
  'The red arrived just as the main course landed.');
 add(1,2,'basket','A mature bottle',
  'Our old claret arrived in a basket with the deposit along one side. How would you serve it now?',
  'Keep the same tilt and decant over a light|Stand it upright and decant immediately|Turn the deposit upward before decanting|Roll it label up and pour through a screen',
  'Keep the deposit on the same side. Pour in a gentle, continuous motion with a light under the shoulder and stop as sediment approaches.',
  'The claret stayed at its resting angle until the clear wine was off the deposit.');
 add(1,2,'sample','Deciding on air',
  'This young red seems closed. How can we see if air helps before decanting the rest?',
  'Compare swirled and still samples|Give the whole bottle a wide decant|Leave the cork out for a set hour|Warm one sample and chill the other',
  'Compare two small pours at the same temperature. Swirl just one and assess how its aromas change before deciding on a decanter.',
  'A two-glass trial let the host judge how much air the red needed.');
 add(1,2,'parallel','A blind comparison',
  'We’re comparing two vintages blind. How will you keep the pours fair and identify each wine afterward?',
  'Code both bottles and match numbered glasses|Mask both bottles and use different glass shapes|Pour both in the same glass in turn|Number the glasses after moving the bottles',
  'Code the bottles before pouring, keep a private key and use matching numbered glasses with equal pours. Glass shape can affect aroma.',
  'Even pours and numbered stems kept the blind comparison fair.');
 add(1,2,'vertical','A vertical tasting',
  'I brought three bottles from one estate. What do you check to make sure we have a vertical tasting?',
  'Same wine and cuvée, different vintages|Same vintage, different estates|Different cuvées from one vintage|Same wine and vintage, different formats',
  'A vertical compares vintages of the same wine. Check the exact cuvée as well as the producer and year.',
  'The sommelier checked each cuvée before setting up the vertical.');

 // Second check · Follow-through and finishing the service.
 add(2,0,'refill','A quiet refill',
  'I’m taking my time with this wine. How can I decide when I get a refill?',
  'Ask before each refill|Top up when the level drops|Match the other guests’ pours|Refill when the next course comes',
  'Let the guest set the pace. Ask before each refill when that is their preference.',
  'A guest who wanted to linger was given room to do so.');
 add(2,0,'no-wine','An empty place',
  'I’m skipping alcohol tonight. How can I still join the toast?',
  'Offer a nonalcoholic drink for the toast|Pour a very small taste of the wine|Bring a low-alcohol wine instead|Leave the guest out of the toast',
  'Include the guest in the toast with the alcohol-free choice they requested.',
  'Everyone had a glass for the toast, including a guest who skipped wine.');
 add(2,0,'space','Room in the glass',
  'I’m just learning to taste wine. How can I get more aroma from this glass without spilling any?',
  'Swirl gently with the base on the table|Swirl a full glass in the air|Leave a full glass completely still|Fill a narrow glass to the rim',
  'Leave space in the bowl for a gentle swirl and for aromas to gather.',
  'Measured pours left room for guests to explore the aromas.');
 add(2,0,'finish','Another bottle',
  'I ordered this bottle for the table. When it runs out, what should happen before you open another?',
  'Confirm the next bottle with the host|Open the same wine as soon as it runs out|Ask whoever has an empty glass|Let the server select a second wine',
  'An empty bottle isn’t an order. Ask the host if they’d like another and confirm the selection.',
  'A second order was cleared with the host before the cork was pulled.');
 add(2,1,'change','Changing wines',
  'I’d like to compare what’s left of my Pinot Noir with the next red. What should we do with my glass?',
  'Leave it and set a fresh glass beside it|Top it off with the new red|Empty it and reuse the stem|Take it away until the next course',
  'A fresh glass preserves the first wine and lets the guest compare both pours.',
  'Both reds stayed on the table in separate stems.');
 add(2,1,'host-last','Serving order',
  'I ordered the bottle and approved it. Everyone’s having some. Who gets the last full pour?',
  'The host’s|The person nearest the host|The first guest served|The person nearest the wine stand',
  'In formal service, pour for the other guests first, then return to complete the host’s glass.',
  'After approval, the other guests were served before the host’s full pour.');
 add(2,1,'sparkling','Keeping the bubbles',
  'We’re saving the rest of our Champagne for dessert. How can we keep the bubbles?',
  'Fit a sparkling stopper and keep it cold|Use a vacuum pump and keep it cold|Put a spoon in the neck and chill it|Leave it uncapped in an ice bucket',
  'Use a pressure-rated sparkling wine stopper and keep the bottle chilled. A vacuum pump draws out dissolved gas.',
  'A proper stopper kept the Champagne lively for dessert.');
 add(2,1,'equal','Sharing the last glass',
  'We have 150 mL left and three people sharing it equally. How much should you pour in each glass?',
  '50 mL|60 mL|75 mL|45 mL',
  'Divide the remaining 150 mL among three glasses. Start a little short and even up the pours.',
  'A question about splitting the last glass got a precise answer.');
 add(2,2,'fragile','A fragile vintage',
  'This older red has a deposit and the fruit is fading quickly. We’re ready to drink it. What would you do?',
  'Gently separate the deposit and serve at once|Use a broad decanter for an hour|Double decant and leave it open|Aerate each pour through a screen',
  'A fragile wine can lose its remaining fruit with prolonged aeration. Separate the sediment gently and serve promptly.',
  'A fragile red was served while its perfume was still there.');
 add(2,2,'balance','Matching pours',
  'After a 30 mL taste from a 750 mL bottle, how much can four of us have per pour over two equal rounds?',
  '90 mL|93.75 mL|100 mL|120 mL',
  'The tasting pour leaves 720 mL. Two rounds for four guests make eight pours of 90 mL each.',
  'The sommelier remembered to allow for the tasting pour when planning two equal rounds.');
 add(2,2,'port','A clear finish',
  'A streak of sediment has reached the shoulder of our Vintage Port as you decant. What happens now?',
  'Stop pouring and leave the last wine behind|Raise the bottle higher and finish quickly|Turn the bottle to move the streak aside|Let the last wine run into the decanter slowly',
  'Stop as sediment reaches the shoulder. Sacrifice the last little bit to keep the decanter clear.',
  'The last cloudy trickle of Port stayed in the bottle.');
 add(2,2,'second','The second bottle',
  'I’ve saved a sip of our first bottle. How can we compare it with a second bottle of the same vintage?',
  'Confirm the label and taste in a fresh stem|Top up the old glass and taste the blend|Check the second cork and pour straightaway|Pour into the first decanter and taste again',
  'Confirm the new bottle and offer a separate taste in a clean glass. Even two bottles of the same vintage can differ.',
  'A clean stem gave the host a fair comparison of two bottles from the same vintage.');
 return rows
})();
;
/* inspection.js */
// The Dining Guide inspects the whole shift. Its observer is a diner on the
// existing seating plan, never a second roll in the reservation pool.
const inspectionNight=(()=>{
 const goal=85,rep=10,pay=[0,75,100,125];
 const current=(f=s.floor)=>starredService()&&f?.night===s.night&&f.level===s.l?f.inspection:null;
 function book(f){
  const ticket=bottleCalls.ticket(f);
  const reserved=f.celebration||f.visit||ticket;
  const seats=f.arrivals.filter(a=>a.willAsk&&a.i+1!==reserved?.table);
  // Leave the booked pairing, any bottle call and any dining critic's
  // follow-up intact. Space the two service checks across the other calls.
  const ordinary=schedule().length-1-Number(!!(ticket||f.visit));
  f.inspection={table:pick(seats).i+1,slots:[pick([1,2]),ordinary-pick([1,2])],seen:0,late:[]}
 }
 function request(tier,party){
  const a=current();
  if(!a||eveningReview.second(party))return;
  const num=a.slots.indexOf(++a.seen)+1;
  if(!num)return;
  const pool=[...inspectionService.values()].filter(o=>o.tier===tier&&o.inspectionCheck===num);
  return pick(leastSeen(pool))
 }
 // An unvisited table leaves no journal row. Remember its number for the
 // closing column without manufacturing a question or scoring it again.
 function late(table){current()?.late.push(table)}
 function progress(){
  const log=s.log.filter(o=>o.night===s.night);
  const checks=log.filter(o=>o.inspectionCheck).reverse(),pair=log.find(o=>o.dish);
  const passed=checks.filter(o=>o.good).length;
  return {checks,pair,passed,log}
 }
 function observations(a,{checks,pair,log}){
  const notes=checks.map(o=>({table:o.table,title:o.title,ok:o.good,
   text:o.good?o.praise:'“'+o.q+'” '+o.why}));
  if(pair){
   const name=pair.dish.split(' · ')[1];
   const guidance=pair.good?pair.why:'Best match · '+pair.a+'. '+pair.why;
   notes.push({table:pair.table,title:name,ok:pair.good,
    text:pair.expired?'The course went by without a recommendation. '+guidance:guidance})
  }
  const seen=new Set(log.filter(o=>o.expired).map(o=>o.table));
  for(const table of a.late)if(!seen.has(table)){
   notes.push({table,title:'Missed call',ok:false,text:'The party left before the sommelier arrived.'})
  }
  // Include one specific study point from the rest of the room, even
  // when good recovery elsewhere brought satisfaction back to the target.
  const miss=log.find(o=>!o.dish&&!o.inspectionCheck&&!o.good);
  if(miss)notes.push({table:miss.table,title:miss.name||'Guest question',ok:false,text:miss.why});
  return notes
 }
 function column(a,results,met){
  const {checks,pair,log}=results,late=s.done-s.served;
  const dish=pair?.dish.split(' · ')[1];
  const course=dish&&(/^(Wellfleet|Caprese|Thai)/.test(dish)?dish:dish[0].toLowerCase()+dish.slice(1));
  if(late){
   const where=a.late[0]?'Table '+a.late[0]:'One party';
   return where+' waited too long. '+(late===1?'Even one unanswered request changes the feel of a meal.':late+' requests went unanswered across the room.')
  }
  const missed=checks.find(o=>!o.good);
  if(missed)return 'A guest at table '+missed.table+' needed better guidance on '+missed.title.toLowerCase()+'. '+
   (pair?.good?'The pairing for the '+course+' was a highlight, but I look for the same care throughout the meal.':'The team needs to give each request the same attention.');
  if(pair&&!pair.good)return 'Service was attentive, but the wine suggested for the '+course+' at table '+pair.table+' didn’t suit the guest’s preferences.';
  if(!met){
   if(s.sat<goal&&pair?.good)return 'The match for the '+course+' stood out. Advice elsewhere was uneven, and the room finished at '+s.sat+'% satisfaction.';
   return 'The team left part of the service unfinished. Every table deserves the same care from the first pour to the last.'
  }
  const praise=checks.find(o=>o.table===a.table)?.praise||checks[(s.night+a.table)%checks.length].praise;
  if(s.correct===s.done)return praise+' Every request across the room was handled correctly, including the pairing for the '+course+'.';
  const flaw=log.find(o=>!o.good);
  return praise+(flaw?' The advice at table '+flaw.table+' needed work, but':' Still,')+' the team earned a recommendation for the evening as a whole.'
 }
 function grade(){
  const a=current();if(!a)return;
  const results=progress(),{pair,passed}=results,total=schedule().length;
  const met=s.sat>=goal&&s.served===total&&passed===2&&!!pair?.good;
  return {table:a.table,look:a.look,goal,total,timely:s.served,checks:passed,pair:!!pair?.good,met,
   rep:met?rep:0,bonus:met?pay[s.l]:0,copy:column(a,results,met),notes:observations(a,results)}
 }
 // Gold-edged, burgundy pocket guide with a ribbon and gilt glass.
 function icon(){
  return '<svg class="guideIcon" viewBox="0 0 24 26" shape-rendering="crispEdges" aria-hidden="true">'+
   '<path fill="#281525" d="M3 1h18v23H3v-1H1V3h2z"/>'+
   '<path fill="#f8c36d" d="M3 0h18v21H4v1h17v1H3v-1H2V2h1z"/>'+
   '<path fill="#9e2f40" d="M3 2h16v18H3z"/><path fill="#632239" d="M4 2h2v18H4z"/>'+
   '<path fill="#ffeda5" d="M9 5h7v5h-1v1h-1v1h-1v3h2v1h-5v-1h2v-3h-1v-1h-1v-1H9z"/>'+
   '<path fill="#8e3139" d="M10 6h5v2h-5z"/><path fill="#e65540" d="M14 21h4v5h-1v-1h-2v1h-1z"/></svg>'
 }
 function targets(live=false){
  const a=live?progress():null;
  const row=(label,detail,status)=>'<div><span>'+label+'</span><b class="'+(status==null?'':status?'mint':'coral')+'">'+detail+'</b></div>';
  return '<div class="guideTargets">'+
   row(live?'Satisfaction · '+goal+'% goal':'Satisfaction',live?s.sat+'%':goal+'% or better',live?s.sat>=goal:null)+
   row('Service checks',live?a.passed+' / 2 correct':'Both correct',live?(a.passed<a.checks.length?false:a.passed===2||null):null)+
   row('Food pairing',live?(a.pair?(a.pair.good?'Correct':'Missed'):'To come'):'Correct',a?.pair?.good)+
   row('Timeouts',live?String(s.done-s.served):'None',live?s.done===s.served:null)+
   '</div><div class="guidePay">'+icon()+'<span>Pass the inspection</span><b>+'+cash(pay[s.l])+' · +'+rep+' rep</b></div>'
 }
 function briefing(covers,booking){
  return '<h3>Critic Inspection</h3><p>“We’ve got '+covers+' covers.'+booking+' A guide inspector is dining with us. We won’t know where until closing. They’ll judge service across the room.”</p>'+
   targets()+'<p class="guideHelp">Look for <b>Service check</b> above the choices. Track progress in Menus.</p>'
 }
 function notes(){
  return current()?'<section class="guidePlan"><h3>Critic Inspection</h3>'+targets(true)+'</section>':''
 }
 function review(r){
  const a=r.inspection,esc=subjectLabel;
  const field=(label,n,ok)=>'<div><span>'+label+'</span><b class="'+(ok?'':'shortfall')+'">'+n+'</b></div>';
  const notes=a.notes.map(o=>'<li><b'+(o.ok?' class="guideGood"':'')+'>Table '+o.table+' · '+esc(o.title)+'</b><p>'+esc(o.text)+'</p></li>').join('');
  return '<article class="guideReview" aria-label="Critic Inspection report">'+
   '<div class="guideMast">'+icon()+'The Dining Guide</div>'+
   '<div class="guideEdition"><b>'+levels[r.level]+'</b><span>Shift '+r.night+'</span></div>'+
   '<div class="guideLead"><canvas width="96" height="80" id="guidePortrait" role="img" aria-label="The inspector at table '+a.table+'"></canvas>'+
   '<div><h3>'+(a.met?(a.total===r.right?'Passed with distinction':'Inspection passed'):'Below standard')+'</h3>'+
   '<div class="guideBy">Inspector’s report · Table '+a.table+'</div></div></div><p>'+esc(a.copy)+'</p>'+
   '<div class="guideMarks">'+field('Satisfaction',r.sat+'% <small>Goal '+a.goal+'%</small>',r.sat>=a.goal)+
   field('On time',a.timely+' / '+a.total,a.timely===a.total)+
   field('Service checks',a.checks+' / 2',a.checks===2)+field('Pairing',a.pair?'Correct':'Missed',a.pair)+'</div>'+
   (a.met?'<div class="guideAward">Inspection bonus &nbsp; +'+cash(a.bonus)+' · +'+a.rep+' rep</div>':'')+
   (notes?'<details><summary>Table notes</summary><ol>'+notes+'</ol></details>':'')+'</article>'
 }
 function receipt(r){
  const a=r.inspection;
  return a?.bonus?line('Critic Inspection',cash(a.bonus)+' · +'+a.rep+' rep','occasionTip'):''
 }
 return {current,book,request,late,grade,icon,briefing,notes,review,receipt,goal,pay,rep}
})();
;
/* manager.js */
// All special nights share a single draw. Reservations are independent,
// so guests and table calls keep their usual chances.
const serviceNight=(()=>{
 const phases=['First seating','Second seating','Last seating'];
 // The team knows the booking. The guest supplies the new information.
 // Store stable IDs and shuffled indices so returning to a decision is safe.
 const cases={
  toast:{
   action:'open',wine:'Champagne Brut',note:'A quiet Champagne toast',
   ask:'My sister’s about to give a speech. Could you open this quietly?',
   fact:'Chilled and approved by the host.',
   options:['Hold the cork and slowly turn the bottle','Twist the cork out with a quick pull','Use the wine key for a little leverage'],
   hint:'Can you hold the cork?',
   why:'Point it away from people. Keep a firm grip on the cork and ease the pressure out as you turn the bottle.',
   reply:'She didn’t miss a word. Thank you.'},
  white:{
   action:'chill',wine:'Chablis',note:'Chablis with the starters',
   ask:'Our starters are on the way. Could you chill this down quickly?',
   fact:'The bottle just arrived warm.',
   options:['Use a bucket of ice and water','Rest the base on a bed of ice','Wrap it in linen and refrigerate it'],
   hint:'Could you cool the whole bottle?',
   why:'Ice water surrounds the glass and cools it evenly. Check the temperature before pouring.',
   reply:'That’s just how I like it. Nice and cool.'},
  ceremony:{
   action:'open',wine:'Sancerre',note:'The host will taste first',
   ask:'I ordered the wine. May I see the label before you open it?',
   fact:'The bottle is still sealed.',
   options:['Show the label and confirm the wine and year','Pull the cork and bring back the label','Set it on the sideboard and offer a taste'],
   hint:'I’d like to see the year first, please.',
   why:'Present the label to the person who ordered, name the wine and vintage, and wait for approval before opening.',
   reply:'Yes, that’s the year we had in Paris. Please go ahead.'},
  cellar:{
   action:'decant',red:true,wine:'Haut-Médoc',note:'An older Bordeaux',
   ask:'See the sediment? I’d love a clear glass if you can manage it.',
   fact:'Rested upright overnight. Decanting approved.',
   options:['Pour gently and stop as sediment nears the neck','Swirl the bottle before pouring it slowly','Pour in stages, standing it up between pours'],
   hint:'Can we keep the deposit in one place as you pour?',
   why:'Keep the sediment settled. Use a light under the shoulder, pour steadily and leave the cloudy last bit behind.',
   reply:'Beautiful. Look how clear that is.'},
  air:{
   action:'decant',red:true,wine:'Napa Cabernet',note:'Cabernet with the mains',
   ask:'That first taste has opened up nicely. Could we do that for the whole bottle?',
   fact:'A fresh pour still tastes tight.',
   options:['Offer a wide decanter and check it again soon','Recork it and wait until the main course','Pour straight into narrow flutes'],
   hint:'It smelled much better after some air.',
   why:'The comparison shows that air helps this wine. A wide decanter gives it more surface contact with air.',
   reply:'There’s that black cherry again. I love it.'},
  cellarCheck:{
   action:'replace',red:true,wine:'Chianti Classico',note:'Chianti for the table',
   ask:'Still smells like wet cardboard. Could we try a fresh bottle?',
   fact:'Confirmed. Exchange approved.',
   options:['Replace it and offer a fresh taste in a clean glass','Aerate this bottle and revisit it with the food','Chill this bottle and bring fresh glasses'],
   hint:'Could we try a new bottle?',
   why:'A persistent musty smell and muted fruit suggest cork taint. Set the bottle aside and check the replacement with the host.',
   reply:'That’s much better. Now I can smell the cherries.'},
  finish:{
   action:'chill',wine:'Sauternes',note:'Sauternes to share',
   ask:'Could we have our Sauternes chilled when dessert arrives?',
   fact:'The bottle is at room temperature.',
   options:['Set it in ice water and check before pouring','Pour now and leave the glasses on the table','Stand it beside the ice bucket until dessert'],
   hint:'Let’s cool the bottle itself while we wait.',
   why:'Chill the bottle in ice water and check it as dessert approaches. Pouring early lets the wine warm in the glass.',
   reply:'Perfect timing. Here comes dessert.'},
  port:{
   action:'decant',red:true,wine:'Vintage Port',note:'Mature Vintage Port',
   ask:'Can we leave the sediment in the bottle?',
   fact:'The Port smells clean.',
   options:['Decant slowly over a light, leaving the deposit','Exchange the Port for another bottle','Roll the bottle to loosen the deposit'],
   hint:'I’d love a clear pour.',
   why:'Mature Vintage Port can throw a deposit. A steady pour over a light shows you when to stop.',
   reply:'That last glass is as clear as the first.'},
  encore:{
   action:'replace',wine:'Champagne Brut',note:'Champagne to finish',
   ask:'This one’s flat. Could we try another bottle before the toast?',
   fact:'Flat in a fresh glass. Swap approved.',
   options:['Present a fresh bottle and offer a new taste','Fit a stopper and wait for the bubbles to return','Move the open bottle to a colder bucket'],
   hint:'Could we start with a fresh bottle?',
   why:'A stopper can preserve bubbles that remain. It cannot restore lost carbonation. Check the replacement before serving the group.',
   reply:'Now that’s a proper send-off. Cheers!'}
 };
 const pools=[['toast','white','ceremony'],['cellar','air','cellarCheck'],['finish','port','encore']];
 const plan=()=>starredService()&&s.floor?.night===s.night&&s.floor.level===s.l?s.floor.tableside:null;
 const stepAt=table=>plan()?.find(v=>v.table===table&&!v.closed);
 const pending=()=>s.pending&&!s.pending.choice&&stepAt(s.pending.table);
 const draw=()=>Math.random(),chance=.05;
 // Split the same 5% interval equally even when more nights are added.
 const themes=['tableside','rush','tasting','pairing','private','regional','inspection'];
 const themeFor=roll=>roll<chance?themes.find((_,i)=>roll<(i+1)/(themes.length/chance)):null;
 // Build the real seating chart before the doors open, without seating anyone.
 function prepare(){
  if(!starredService()||s.floor||s.done||s.pending||s.briefing==='promotion')return;
  const book=ensureRecord();
  if(book.shift.planDrawn)return;
  book.shift.planDrawn=true;
  const theme=themeFor(serviceNight.draw());
  if(!theme){save();return}
  // Choose the menu before a visitor commits to a dish. Assign the
  // special service only once the reservation book is in place.
  const f=prepareFloor(theme);
  if(theme==='tableside')bookTableside(f,book);
  else if(theme==='rush')dinnerRush.book(f);
  else if(theme==='tasting')tastingNight.assign(f);
  else if(theme==='pairing')pairingNight.book(f);
  else if(theme==='private')privateEvent.book(f);
  else if(theme==='regional')regionalNight.book(f);
  else if(theme==='inspection')inspectionNight.book(f);
  s.briefing='menu';
  save()
 }
 function bookTableside(f,book){
  const held=[f.celebration?.table,f.visit?.table,bottleCalls.ticket(f)?.table];
  const regular=f.arrivals.filter(a=>a.willAsk&&!held.includes(a.i+1));
  // Eight or ten requests leave at least six unreserved parties. Split
  // by those parties, retaining all other bookings in their original order.
  const cuts=[0,1,2,3].map(i=>Math.floor(i*regular.length/3));
  const prior=book.reports.find(r=>r.tableside)?.tableside.steps;
  const used=new Set();
  f.tableside=pools.map((pool,w)=>{
   const first=w?f.arrivals.indexOf(regular[cuts[w]]):0;
   const end=w===2?f.arrivals.length:f.arrivals.indexOf(regular[cuts[w+1]]);
   for(const slot of f.arrivals.slice(first,end))slot.seating=w;
   const slot=pick(regular.slice(cuts[w],cuts[w+1]));
   const fresh=pool.filter(id=>!used.has(cases[id].action));
   const id=pick(fresh.filter(id=>id!==prior?.[w]?.id))||pick(fresh);
   used.add(cases[id].action);
   return {table:slot.i+1,id,order:mix([0,1,2]),tries:[],closed:false}
  })
 }
 function hold(slot){
  return !!slot.seating&&plan()?.[slot.seating-1]?.closed===false
 }
 function expire(p){
  const step=stepAt(p.i+1);
  if(step){step.closed=true;step.result='timeout'}
 }
 const earned=v=>v.result==='clean'?10:v.result==='saved'?5:0;
 const total=steps=>steps.reduce((n,v)=>n+earned(v),0);
 const icon=()=>celebrations.badge('tableside');
 function summary(steps){
  const v=steps.find(x=>!x.closed);
  return v?'Seating '+(steps.indexOf(v)+1)+'/3 · T'+v.table:'Tableside · '+cash(total(steps))
 }
 function list(steps,receipt=false){
  return '<ol class="serviceList">'+steps.map((v,i)=>{
   const c=cases[v.id],result=v.result;
   const status=({clean:'Served',saved:'Recovered',miss:'Manager helped',timeout:'Timed out'})[result];
   return '<li><span class="planTable">T'+v.table+'</span><div><small>'+phases[i]+'</small><b>'+c.note+'</b></div>'+
    (status?'<strong class="'+(earned(v)?'mint':'coral')+'">'+status+(earned(v)?'<br>+'+cash(earned(v)):'')+'</strong>':drinkMark(c.red?'red':c.wine==='Champagne Brut'?'flute':'white'))+
    (receipt&&!earned(v)?'<span class="planTip">'+c.why+'</span>':'')+'</li>'
  }).join('')+'</ol>'
 }
 // A saved v92 dinner may still have bell tables alongside a second plan.
 function bellNote(course,last){
  const index=[0,last-1,last].indexOf(course),v=plan()?.[index];
  return v?'<div class="bellCourse">'+icon()+'<b>T'+v.table+'</b> · '+cases[v.id].note+'</div>':''
 }
 function meeting(){
  const steps=plan(),f=s.floor,rush=dinnerRush.current(),tasting=tastingNight.current(),pairing=pairingNight.current(),event=privateEvent.current(),regional=regionalNight.current(),inspection=inspectionNight.current();
  const covers=tables.reduce((n,t)=>n+t.chairs.length,0);
  const guest=f.celebration;
  let booking='';
  if(guest){
   const table=guest.table;
   const notes={birthday:'There’s a birthday at '+table,anniversary:'Table '+table+' is celebrating an anniversary',vip:'Keep it discreet with our VIP at '+table,
    collector:'We have a collector at '+table,demanding:'Table '+table+' has a few special requests',indecisive:'Table '+table+' may need help choosing',regular:'Our regulars are back at '+table};
   booking=' '+notes[guest.kind]+'.'
  }
  const intro=inspection?inspectionNight.briefing(covers,booking):regional?regionalNight.briefing(covers,booking):event?privateEvent.briefing(covers,booking):pairing?pairingNight.briefing(covers,booking):tasting?tastingNight.briefing(covers,booking,steps):rush?dinnerRush.briefing(covers,booking,steps):
   '<h3>Three seatings tonight</h3><p>“We’ve got '+covers+' covers.'+booking+' I’ll seat the next group once you’ve taken care of the table marked with the bell.”</p>';
  const orders=!steps?'':tasting?'<div class="pourKey bellKey">'+icon()+' Three seatings<span>$10 each · $5 recovery</span></div>':
   list(steps)+'<div class="planPay">'+icon()+'<span>Earn $10 on your first try or $5 for a recovery.</span></div>';
  const content='<div class="nightArt">'+sceneCanvas('The manager and sommelier going over tonight’s reservations')+'</div>'+
   '<div class="sheet serviceMeeting'+(inspection?' guideMeeting':regional?' regionalMeeting':event?' privateMeeting':rush?' rushMeeting':tasting?' tastingMeeting':'')+((rush||tasting)&&steps?' combinedPlan':'')+'"><p class="kicker">'+levels[s.l]+' · Shift '+s.night+' · '+starsFor(s.l)+'</p>'+
   intro+orders+(tasting?'':'<details><summary>Tonight’s menu</summary>'+menuCard()+'</details>')+'</div>';
  folio('Pre-shift meeting',content,'<button class="primary" onclick="beginDinner()">'+(inspection||regional||event||rush||tasting||pairing?'Start service':'Open the doors')+'</button>',home,'Main menu','lineup');
  if(regional)regionalNight.paint();
  playScene('lineup',s.l,true)
 }
 function dinnerNotes(){
  const steps=plan();
  let update='';
  if(s.l>0){
   const pairing=pairingNight.current();
   if(pairing){
    const served=s.done-Number(!!bottleCalls.ticket()?.closed);
    update='<p class="serviceNote">Wine Pairing Dinner <b>'+served+' / '+pairing.length+' pairings</b></p>'
   }
   // Only an announced reservation can appear here. Keep undercover visits private.
   const guest=s.floor?.celebration;
   if(guest&&!guest.closed&&guest.notice<6){
    update+='<p class="serviceNote">'+celebrations.badge(guest.kind)+celebrations.label(guest.kind)+'<b>Table '+guest.table+'</b></p>'
   }
  }
  return update+inspectionNight.notes()+regionalNight.notes()+privateEvent.notes()+dinnerRush.notes()+(steps?'<div class="planNotes"><h3>Tonight’s service plan</h3>'+list(steps)+'</div>':'')
 }
 function review(steps){
  const firstMiss=steps.find(v=>!earned(v));
  if(firstMiss?.result==='timeout')return 'Let’s get to table '+firstMiss.table+' sooner next time. I’ll keep an eye on the door.';
  if(firstMiss)return 'Let’s go over table '+firstMiss.table+' together before the next shift.';
  const saved=steps.find(v=>v.result==='saved');
  return saved?'You listened at table '+saved.table+' and turned it around. That’s good service.':'Three seatings, right on cue. The team could count on you tonight.'
 }
 function report(){
  const steps=plan()?.map(({id,table,result})=>({id,table,result}));
  if(steps)return {steps,bonus:total(steps),clean:steps.every(v=>v.result==='clean')}
 }
 function debrief(r){
  if(!r.tableside)return '';
  const {steps}=r.tableside;
  return '<details class="planDebrief"><summary>Manager’s recap · '+steps.filter(v=>earned(v)).length+'/3</summary>'+
   '<p>“'+review(steps)+'”</p>'+list(steps,true)+'</details>'
 }
 function receipt(r){
  return r.tableside?line(icon()+'Tableside bonus',cash(r.tableside.bonus),'occasionTip'):''
 }
 // A second diner at this table handles the wine before the regular
 // conversation. The normal question and its clock are already saved.
 function show(){
  const v=pending();
  if(!v)return false;
  const c=cases[v.id],i=plan().indexOf(v);
  const content='<div class="stationScene"><canvas id="serviceScene" width="232" height="82" role="img"></canvas></div>'+
   '<div class="sheet servicePrompt"><div class="kicker">'+phases[i]+' · '+c.wine+'</div>'+
   '<p>“'+c.ask+'”</p><div class="stationNote">'+c.fact+'</div></div>'+
   '<div class="servicePanel" id="servicePanel"></div>';
  folio('Table '+v.table+' · Tableside',content,
   '<span id="serviceClock">Timers paused</span><button id="nextDiner" class="primary" hidden onclick="serviceNight.next()">Take the question</button>',
   backToFloor,'Back','tableside');
  paintChoice(v);
  return true
 }
 function tableReport(v){const c=cases[v.id];return {code:'TABLE-'+v.id,q:c.ask,options:c.options,a:c.options[0],why:c.why}}
 function paintChoice(v){
  if(!v.result)Studio.start(v);
  const row=cases[v.id],ok=earned(v),again=v.tries.length>0;
  const party=partyAt(v.table-1),seat=(party.speaker+1)%party.people.length;
  const other={...party.people[seat],seat};
  const canvas=$('serviceScene');
  const mood=v.result?(ok?'happy':'unsure'):again?'unsure':'asking';
  canvas.setAttribute('aria-label',v.result?(ok?'The guest smiles. ':'The manager demonstrates. ')+
   ({chill:'The bottle settles into the ice bucket.',decant:'Wine pours into a decanter.',open:'The cork comes free.',replace:'A fresh bottle replaces the first.'})[row.action]:'Guest at table '+v.table);
  drawTableside(canvas,other,row,mood,!!v.result);
  if(v.result){
   $('servicePanel').innerHTML='<div class="stationResult" role="status"><strong class="'+(ok?'mint':'coral')+'">'+
    (ok?(v.result==='saved'?'Recovered':'Smooth service')+' · +'+cash(ok):'The manager steps in')+'</strong>'+
    '<p>'+(ok?'“'+row.reply+'”':row.options[0])+'</p><div>'+row.why+'</div></div>';
   QuestionFeedback.mount($('servicePanel'),tableReport(v),'Tableside service');
   $('serviceClock').hidden=true;$('nextDiner').hidden=false;
   $('nextDiner').focus({preventScroll:true});
   return
  }
  $('servicePanel').innerHTML='<div id="stationHint" aria-live="polite">'+(again?'“'+row.hint+'”':'What do you do?')+'</div>'+
   '<div class="stationChoices">'+v.order.map((k,j)=>'<button onclick="serviceNight.act('+j+')" '+(v.tries.includes(k)?'disabled':'')+'><b>'+'ABC'[j]+'</b><span>'+row.options[k]+'</span></button>').join('')+'</div>'
 }
 function act(j){
  const v=pending();
  if(!v||v.result||!box.open||box.dataset.page!=='tableside'||!Number.isInteger(j)||j<0||j>2)return;
  const k=v.order[j];
  if(v.tries.includes(k))return;
  v.tries.push(k);
  if(!k)v.result=v.tries.length===1?'clean':'saved';
  else if(v.tries.length===2)v.result='miss';
  if(Studio.enabled&&v.result){const report=tableReport(v);Studio.record(report,'Tableside service',v.result==='clean'?'correct':'incorrect',report.options[v.tries[0]],v)}
  save();piano.answer(!k);
  paintChoice(v)
 }
 function next(){
  const v=pending();
  if(!v?.result||!box.open||box.dataset.page!=='tableside')return;
  v.closed=true;save();serviceHint();showQ(true)
 }
 return {prepare,draw,chance,themeFor,plan,bellNote,hold,stepAt,pending,expire,meeting,dinnerNotes,summary,show,act,next,report,debrief,receipt}
})();
;
/* tableside-art.js */
// A small stage for the wine service, on the same grid as the guest and room.
// Draw only the bottle at first. A technique is illustrated once the decision
// is final. The clock, reading pane and buttons never depend on the animation.
function drawTableside(canvas,guest,row,mood,demonstrate){
 if(!canvas?.getContext)return;
 const still=document.body.classList.contains('still')||matchMedia('(prefers-reduced-motion: reduce)').matches;
 const start=performance.now(),scene={};
 canvas.scene=scene;
 const cream='#fff5dc',white='#ffffed',brass='#c88846',shadow='#2f183572',wine=row.red?'#9b1941':'#e7ad46';
 const jacket=uniform(),hand=jacket.skin.color;
 const red=row.red,brut=row.wine==='Champagne Brut';
 const round=Math.round,clamp=n=>Math.max(0,Math.min(1,n)),ease=f=>{const k=clamp(f);return k*k*(3-2*k)};
 function glint(x,y,size){
  if(size<=0)return;
  r(x-size,y,size*2+1,1,white);r(x,y-size-1,1,size*2+3,white);r(x-1,y-1,3,3,cream)
 }
 function arm(x,y){
  // Linen cuff and two curled fingers on the bottle.
  r(x+7,y-4,110,12,ink);r(x+10,y-3,107,9,jacketFabric(jacket).color);r(x+11,y-3,72,1,'#ffffff43');
  r(x+7,y-3,jacket.shirt.id==='french'?9:5,10,jacket.shirt.color);
  cuffPixels((a,j,w,h,c)=>r(x+10+a,y+3+j,w,h,c),jacket.cuff);
  if(jacket.watch.color){
   r(x+17,y-4,6,11,jacket.watch.shade);
   watchPixels((a,j,w,h,c)=>r(x+20+a,y+1+j,w,h,c),jacket.watch)
  }
  r(x-4,y-3,12,10,ink);r(x-6,y-1,10,6,ink);
  r(x-3,y-2,10,8,hand);r(x-5,y,10,4,hand);r(x-5,y+2,6,1,'#5829347a');r(x-2,y-1,7,1,'#fff0cc77')
 }
 // The local origin stays at the mouth as the bottle tilts.
 function flask(x,y,a=0,open=false,fresh=false){
  const body=red?'#542339':'#20554b',shade=red?'#30162b':'#123038',edge=red?'#a54356':'#438573';
  const cap=brut||fresh?'#ecaa45':red?'#ad314a':'#d4963e';
  g.save();g.translate(round(x),round(y));g.rotate(a);
  r(-4,0,9,18,ink);r(-6,12,13,5,ink);r(-8,15,17,31,ink);
  r(-3,1,7,16,body);r(-5,13,11,8,body);r(-7,16,15,28,shade);
  r(-6,16,11,26,body);r(-5,14,3,26,edge);r(-2,6,2,10,edge);
  r(-5,15,1,4,cream);r(-6,18,1,8,cream);r(5,24,1,14,edge);
  r(-5,0,11,3,ink);r(-4,1,9,brut?10:6,cap);r(-3,2,2,4,cream);
  r(-3,brut?10:7,7,1,gold);r(-4,0,9,1,gold);
  if(open){r(-4,0,9,3,shade);r(-3,2,6,1,edge)}
  r(-7,23,15,15,brass);r(-7,24,15,13,cream);r(-6,25,1,11,'#e3bb85');r(6,25,2,11,'#be8355');
  r(-3,27,7,1,brass);r(-2,29,5,3,'#8e2542');r(-1,32,3,1,'#8e2542');r(-4,34,9,1,brass);
  r(-5,42,9,1,edge);
  g.restore()
 }
 function glass(x,y){
  oval(x,y,9,2,shadow);oval(x,y-1,7,1,ivory);
  r(x-1,y-16,3,15,'#98b6c4');r(x-1,y-14,1,13,white);
  oval(x,y-16,7,4,'#bdd5dda1');r(x-7,y-27,15,11,'#cbdde58c');r(x-7,y-27,15,1,white);
  r(x-7,y-26,1,10,cream);r(x+7,y-26,1,10,cream);r(x-5,y-24,2,6,white);r(x+4,y-20,1,4,cream)
 }
 function decanter(x,fill){
  oval(x,71,20,3,shadow);oval(x,68,18,4,'#bdd4dc');
  r(x-6,35,13,2,white);r(x-4,37,9,15,'#cddffb92');r(x-4,37,1,15,cream);r(x+4,37,1,15,cream);
  for(let i=0;i<=14;i++){
   const d=4+i;
   r(x-d,51+i,d*2+1,1,'#bddae5a8');r(x-d,51+i,2,1,cream);r(x+d-1,51+i,2,1,white);
   if(65-i-51<fill*9)r(x-d+2,51+i,2*d-3,1,wine)
  }
  if(fill>0){
   oval(x,67,16,3,'#691135');r(x-16,65,33,2,wine);
   const depth=round(9*fill);
   r(x-15+depth,65-depth,31-2*depth,1,'#ff736d')
  }
  r(x-11,61,2,6,white);r(x-9,59,2,3,cream);r(x-2,40,1,9,white);r(x+12,64,2,4,cream)
 }
 function bucket(t){
  const p=ease(t/1.18),x=160;
  oval(x,72,20,3,shadow);oval(x,45,19,5,white);oval(x,45,18,4,'#446482');
  flask(x,8+p*22);if(p<.95)arm(x+4,22+p*22);
  for(let y=46;y<72;y++){
   const d=18-Math.floor((y-46)/6);
   r(x-d,y,2*d+1,1,ink);r(x-d+2,y,2*d-3,1,'#8db2c6');r(x-d+4,y,3,1,white);
   r(x+4,y,d-7,1,'#45668a');r(x+3,y,2,1,'#c5e7f2')
  }
  r(x-19,49,39,2,brass);r(x-19,49,39,1,gold);r(x-14,69,29,2,cream);
  for(const [dx,y] of [[-15,42],[-10,44],[-4,43],[2,45],[7,42],[12,44]]){
   const dy=round(2*Math.sin(p*6+dx)*Math.sin(p*Math.PI));
   r(x+dx,y+dy,5,5,'#83c4e3');r(x+dx,y+dy,4,2,white);r(x+dx,y+dy+2,1,2,cream)
  }
  glint(x-11,52,round(3*ease((t-1)*3)))
 }
 function serve(t){
  const act=demonstrate?row.action:'';
  if(act==='decant'){
   const tilt=ease(t/.52)-ease((t-1.36)/.57);
   const pour=clamp((t-.54)/.82);
   const x=132+42*tilt,y=25-6*Math.sin(Math.PI*tilt);
   if(t>.50&&t<1.48){
    const top=25+round(37*ease((t-1.32)/.16)),bottom=25+round(38*ease((t-.5)/.15));
    if(bottom>top){r(173,top,3,bottom-top,wine);r(174,top,1,bottom-top,'#f35664')}
   }
   decanter(174,pour);
   const angle=tilt*1.84;
   if(tilt>.8){
    // A lamp behind the shoulder makes the deposit easier to see.
    r(147,66,15,5,brass);r(151,43,7,23,ivory);r(152,44,2,21,white);
    oval(154,38,2,4,gold);r(154,34,1,7,white);glow(154,37,19)
   }
   flask(x,y,angle,true);
   if(t<1.91){
    g.save();g.translate(round(x-34*Math.sin(angle)),round(y+34*Math.cos(angle)));
    g.rotate(1.82);arm(0,0);g.restore()
   }
   if(t>1.32)glint(163,62,round(2*tilt));
   glass(209,73)
  }else if(act==='chill'){
   bucket(t);glass(199,72)
  }else if(act==='replace'){
   const pull=ease(t/.71),put=ease((t-.82)/.8);
   const x=round(154+92*(t<.76?pull:1-put)),y=25-round(9*Math.sin(Math.PI*(t<.76?pull:put)));
   flask(x,y,0,t<.76,t>=.76);
   if(put<1)arm(x+5,y+15);
   if(put>0){glass(199,72);glint(149,40,round(4*put))}
  }else{
   const open=act==='open',p=open?ease((t-.12)/.9):0;
   const x=157,y=25,offset=round((brut?10:16)*p),away=round(95*ease((t-1.13)/.61));
   oval(x,71,14,3,shadow);glass(199,72);
   flask(x,y,brut&&open?-.22*(1-ease((t-1.12)/.52)):0,open);
   if(open){
    const cx=x+away+round(p*3),cy=y-offset-3;
    r(cx-3,cy,7,7,'#77362c');r(cx-2,cy,5,6,'#dda469');r(cx-1,cy,2,4,'#f5ce8b');
    if(brut){
     r(cx-4,cy-1,9,4,brass);r(cx-3,cy-1,7,2,gold);
     r(cx-5,cy-3,13,5,white);r(cx-6,cy-1,4,7,ivory)
    }else{
     r(cx-1,cy-5,2,7,'#d2d9df');r(cx-7,cy-6,16,4,ink);r(cx-6,cy-5,13,2,'#b58657')
    }
    arm(cx+4,cy-(brut?1:4));glint(152,26,round(2*ease((t-1)*3)));
    if(p===1&&away>=92){
     // The cork is placed on a coaster for the host.
     oval(125,72,11,2,shadow);oval(125,70,10,3,white);r(119,65,12,5,'#a05f39');
     r(120,65,10,4,'#e4b575');r(120,65,3,4,brass);r(125,66,2,1,ink);r(128,67,1,1,ink)
    }
   }
  }
 }
 let prev=-1;
 function draw(now){
  if(canvas.scene!==scene||!canvas.isConnected||!box.open)return;
  const t=still?2.2:(now-start)/1000;
  if(t<2.15)requestAnimationFrame(draw);
  if(t-prev<.04&&t<2.15)return;
  prev=t;
  const prior=g;g=canvas.getContext('2d');g.save();
  try{
   g.imageSmoothingEnabled=false;
   g.drawImage(guestPortrait.backdrop(s.l),-143,0);
   r(0,0,232,82,'#1207242f');
   g.save();g.translate(65,1);guestPortrait.diner(guest,mood,t,still);g.restore();
   const cloth=['','#21504a','#682440','#223965'][s.l];
   r(0,65,232,17,cloth);r(0,65,232,1,ivory);r(0,78,232,1,brass);r(0,79,232,1,gold);
   oval(65,73,23,6,shadow);oval(65,72,22,6,cream);oval(65,72,19,5,brass);oval(65,72,18,4,white);
   const plate=partyAt(s.pending.table-1)?.plates?.[guest.seat];
   if(plate&&recipes[plate])g.drawImage(dishSprite(plate),49,64,32,13);
   oval(20,71,8,2,shadow);r(15,69,11,2,brass);r(17,52,7,17,gold);r(18,52,4,17,white);
   oval(20,47,2,4,'#ffad35');r(20,43+round(Math.sin(t*10)),1,7,cream);glow(20,47,20);
   r(108,65,114,10,'#e4bc87');r(109,65,112,8,ivory);r(114,66,1,7,brass);r(216,66,1,7,brass);
   serve(t)
  }finally{g.restore();g=prior}
 }
 draw(start)
}
