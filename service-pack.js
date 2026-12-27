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

function pairedTonight(){return true}
function planMeal(p){
 if(s.floor?.privateEvent)return privateEvent.meal(p);
 const menu=dinnerMenu(),last=menu.length-1;
 p.course=-1;
 p.requestCourse=!p.willAsk?-1:tastingNight.featured(p)?tastingNight.current().steps[2].course:
  serviceNight.stepAt(p.i+1)?[0,last-1,last][p.seating]:
  p.early||eveningReview.first(p)?0:tastingNight.current()?pick(menu.map((_,i)=>i)):pick([0,1,1,last]);
 p.requestDish=p.willAsk?pick(menu[p.requestCourse])[0]:undefined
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
 for(const p of s.floor.parties){
  if(p.heldQuestion?.dish&&!sameMeal(p.heldQuestion,p)){
   delete p.heldQuestion;
   delete s.floor.pairCode;
   s.floor.mealAt=0;
   s.asked=s.asked.filter(k=>!mealsByCode.has(k))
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
const tastingNight=(()=>{
 const pay=10;
 const menus={"lake":{"level":1,"name":"Lakeside","plates":[0,5,"Brown butter scallop","Duck with cherries",20],"flight":[[0,[1],"We’re ready for the next glass.","You served the scheduled glass."],[2,[5],"We’re ready for the next glass.","You served the scheduled glass."],[3,[38],"We’re ready for the next glass.","You served the scheduled glass."]]},"orchard":{"level":1,"name":"The Kitchen Garden","plates":[1,10,"Mushroom tartlet","Pepper-crusted beef",21],"flight":[[0,[13],"We’re ready for the next glass.","You served the scheduled glass."],[2,[25],"We’re ready for the next glass.","You served the scheduled glass."],[3,[22],"We’re ready for the next glass.","You served the scheduled glass."]]},"terrace":{"level":1,"name":"The Terrace","plates":[6,8,7,"Lamb with rosemary",26],"flight":[[0,[15],"We’re ready for the next glass.","You served the scheduled glass."],[2,[41],"We’re ready for the next glass.","You served the scheduled glass."],[3,[20],"We’re ready for the next glass.","You served the scheduled glass."]]},"coast":{"level":2,"name":"The Coast","plates":[4,1,"Sole meunière",10,"Guinea hen with morels",25],"flight":[[0,[0],"We’re ready for the next glass.","You served the scheduled glass."],[2,[3],"We’re ready for the next glass.","You served the scheduled glass."],[4,[35],"We’re ready for the next glass.","You served the scheduled glass."]]},"market":{"level":2,"name":"Market Supper","plates":[9,2,14,23,"Beef with shallot jus",24],"flight":[[0,[14],"We’re ready for the next glass.","You served the scheduled glass."],[2,[2],"We’re ready for the next glass.","You served the scheduled glass."],[4,[29],"We’re ready for the next glass.","You served the scheduled glass."]]},"garden":{"level":2,"name":"The Courtyard","plates":[5,0,"Tuna with sesame",23,"Lamb with thyme",28],"flight":[[0,[13],"We’re ready for the next glass.","You served the scheduled glass."],[2,[39],"We’re ready for the next glass.","You served the scheduled glass."],[4,[26],"We’re ready for the next glass.","You served the scheduled glass."]]},"summit":{"level":3,"name":"Sea to Summit","plates":[0,9,"Brown butter scallop",10,23,"Venison with juniper",28],"flight":[[0,[1],"We’re ready for the next glass.","You served the scheduled glass."],[2,[2],"We’re ready for the next glass.","You served the scheduled glass."],[5,[42],"We’re ready for the next glass.","You served the scheduled glass."]]},"forest":{"level":3,"name":"The Woodland","plates":[2,5,"Mushroom tartlet",17,23,"Veal with porcini",22],"flight":[[0,[11],"We’re ready for the next glass.","You served the scheduled glass."],[2,[35],"We’re ready for the next glass.","You served the scheduled glass."],[5,[33],"We’re ready for the next glass.","You served the scheduled glass."]]},"harbor":{"level":3,"name":"The Harbor","plates":[6,4,14,10,23,"Quail with olives",27],"flight":[[0,[0],"We’re ready for the next glass.","You served the scheduled glass."],[2,[3],"We’re ready for the next glass.","You served the scheduled glass."],[5,[43],"We’re ready for the next glass.","You served the scheduled glass."]]}};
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
   '<div class="pourKey">'+icon()+' Table '+a.table+'<span>'+cash(pay)+' per pour</span></div>'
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
    (good?'Pour served · +'+cash(pay):'The manager suggests')+'</strong><p>'+label(row[1][0])+'</p><div>'+row[3]+'</div></div>';
   QuestionFeedback.mount($('pourPanel'),{code:'FLIGHT-'+a.id+'-'+index,q:row[2],a:label(row[1][0]),
    options:row[1].map(label),why:row[3]},'Wine flight',dish(menus[a.id].plates[v.course]));
   $('serviceClock').hidden=true;$('nextDiner').hidden=false;$('nextDiner').focus({preventScroll:true});return
  }
  $('pourPanel').innerHTML='<div class="pourAsk">Scheduled pour</div><div class="stationChoices">'+
   v.order.map((id,j)=>'<button onclick="tastingNight.choose('+j+')"><span>Pour '+label(id)+'</span></button>').join('')+'</div>'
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
  const prior=s.pending,p=partyAt(prior.table-1);
  s.pending={...prior,...question(p),pourOnly:false};
  save();showQ(true)
 }
 function expire(p){
  const v=step(p);
  if(!v)return false;
  v.result='late';v.closed=true;
  if(!early(v))return false;
  release(p);return true
 }
 return {ids:Object.keys(menus),current,menu,book,assign,featured,step,pending,early,finalCourse,report,card,briefing,icon,receipt,review,show,choose,next,expire,pay}
})();
;

// Discovery keeps guest advice throughout the dinner, including its live pairing.
const pairingNight={
 rows:new Map(),current:()=>s.floor?.discovery,book:f=>{f.discovery={length:shiftSize()}},
 menu:()=>dinnerMenu(),briefing:(covers,booking)=>'<h3>Wine Discovery Dinner</h3><p>Help guests choose a wine. Match one glass to the speaker’s plate. '+booking+'</p>',
 report:()=>s.log.filter(o=>o.night===s.night).map(o=>({code:o.code,good:o.good})),review:()=>''
};
/* private-event.js */
// A single booking takes the dining room. The reservation draw has already
// chosen any featured diner or service call before the host takes over.
const privateEvent=(()=>{
 const pay=10;
 const current=(f=s.floor)=>starredService()&&f?.night===s.night&&f.level===s.l?f.privateEvent:null;
 const titles=phoneBank.rules.host.map(row=>row[0]);
 const buttons=['Seat the room','Send entrées','Send dessert'];

 const bookings={"orchard":{"level":1,"name":"The Park wedding","host":"Mina","look":12,"kind":"wedding"},"studio":{"level":1,"name":"Studio team dinner","host":"Daniel","look":17,"kind":"company"},"reunion":{"level":1,"name":"The Rivera reunion","host":"Elena","look":9,"kind":"party"},"garden":{"level":2,"name":"The Chen wedding","host":"Jess","look":21,"kind":"wedding"},"launch":{"level":2,"name":"Design studio launch","host":"Julian","look":23,"kind":"company"},"retirement":{"level":2,"name":"A retirement dinner","host":"Nora","look":16,"kind":"party"},"terrace":{"level":3,"name":"The Bellini wedding","host":"Marco","look":4,"kind":"wedding"},"awards":{"level":3,"name":"Architecture awards","host":"Leah","look":26,"kind":"company"},"benefit":{"level":3,"name":"The gallery benefit","host":"Alex","look":15,"kind":"party"}};
 const contract=a=>bookings[a.id];
 const item=(a,i)=>byCode.get(a.steps[i].id);
 const row=(a,i)=>[item(a,i).q,item(a,i).options,item(a,i).why];
 const option=(a,i,j)=>item(a,i).options[j];
 function book(f){
  const recent=s.record.reports.filter(r=>r.level===s.l&&r.privateEvent).slice(0,2).map(r=>r.privateEvent.id);
  const id=pick(Object.keys(bookings).filter(key=>bookings[key].level===s.l&&!recent.includes(key)));
  const covers=tables.reduce((n,t)=>n+t.chairs.length,0);
  f.privateEvent={id,covers,batch:Math.floor(covers/8),round:0,ready:true,

   steps:extraRequests(f,true)};
  const slots=f.arrivals.filter(v=>v.willAsk);
  slots.forEach((v,i)=>v.eventCourse=i%3)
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
 function report(){
  const a=current();if(!a)return;
  return {id:a.id,covers:a.covers,batch:a.batch,steps:a.steps.map(({choice,id})=>({choice,id})),bonus:bonus(a)}
 }

 function icon(){
  return '<svg class="eventMark" viewBox="0 0 26 22" shape-rendering="crispEdges" aria-hidden="true">'+
   '<path fill="#ffecca" d="M2 4h3v2h3v2h4v4h-2v2H8v3H6v2h2v2H1v-2h3v-2h2v-4H4v-2H2zm22 0h-3v2h-3v2h-4v4h2v2h2v3h2v2h-2v2h7v-2h-3v-2h-2v-4h2v-2h2z"/>'+
   '<path fill="#ffa941" d="M4 8h3v1h3v2H8v1H6v-2H4zm18 0h-3v1h-3v2h2v1h2v-2h2z"/>'+
   '<path fill="#ffcf55" d="M12 0h2v4h-2zM8 2h2v2h2v2h-2V4H8zm8 0h2v2h-2v2h-2V4h2z"/></svg>'
 }

 function program(a,review=false){
  return '<div class="sheet"><b>'+contract(a).name+'</b> · '+a.covers+' guests'+a.steps.map((v,i)=>'<p>'+titles[i]+(v.choice==null?'':v.choice===0?' · Correct':' · Missed')+(review&&item(a,i)?'<br>'+item(a,i).why:'')+'</p>').join('')+'</div>'
 }
 const brief=()=> 'The host is ready for your advice.';
 function briefing(covers,booking){
  const a=current(),b=contract(a);
  return '<h3>Private Event</h3><p>“'+b.host+' booked the whole room.'+booking+
   ' Serve all '+covers+' guests together. Check in with '+b.host+' before each course. I’ll wait for your last check-in before dessert.”</p>'+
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

   const good=!!earned(v);
   panel.innerHTML='<div class="stationResult" role="status"><strong>'+(good?'Host approved · +'+cash(pay):'Manager’s correction')+'</strong><p>'+option(a,i,0)+'</p><div>'+item(a,i).why+'</div></div>';
   QuestionFeedback.mount(panel,item(a,i),'Private event',titles[i]);
   $('serviceClock').hidden=true;$('sendCourse').hidden=false;$('sendCourse').focus({preventScroll:true});return
  }
  panel.innerHTML='<div class="stationChoices">'+v.order.map((k,j)=>'<button onclick="privateEvent.choose('+j+')"><b>'+'ABCD'[j]+'</b><span>'+option(a,i,k)+'</span></button>').join('')+'</div>'
 }
 function choose(j){
  if(!pending()||!box.open||box.dataset.page!=='banquet'||!Number.isInteger(j)||j<0||j>3)return;
  const a=current(),v=a.steps[a.round];
  if(v.choice!=null)return;
  if(Studio.enabled)Studio.record(item(a,a.round),'Private event',v.order[j]===0?'correct':'incorrect',option(a,a.round,v.order[j]),v);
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
  pay,bookings,contract}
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
  const token={},start=performance.now(),c=colors[b.kind],rose=b.kind==='wedding';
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

const regionalCards={"Bordeaux":{"country":"France","wines":[20,21,29,30],"focus":"Compare the two banks. Ask whether they like a firm grip or a softer finish.","menu":[["Pâté on toast","Wellfleet oysters"],["Rack of lamb","Beef with shallot jus"],["Poached pears","Chocolate cake"]]},"Burgundy":{"country":"France","wines":[1,2,3,35],"focus":"Pour the whites side by side. Find out how much richness the table wants.","menu":[["Wellfleet oysters","Mushroom tartlet"],["Lobster with drawn butter","Roast duck"],["Pear tart","Crème brûlée"]]},"Tuscany":{"country":"Italy","wines":[41,40],"focus":"Compare the two Tuscan reds. Ask how much grip the guest enjoys.","menu":[["Tomato bruschetta","Prosciutto and melon"],["Braised short ribs","Spaghetti Bolognese"],["Tiramisu","Fresh peaches"]]},"Rioja":{"country":"Spain","wines":[48,49],"focus":"We’ve opened two reds side by side. Listen for fresh fruit, oak and signs of age.","menu":[["Charred peppers","Mushroom tartlet"],["Lamb with rosemary","Duck confit"],["Orange almond cake","Poached pears"]]},"Napa Valley":{"country":"United States","wines":[4,36,31,22,50],"focus":"We’ve opened five wines. Ask if the guest wants bright fruit or a fuller, riper style.","menu":[["Miso scallop","Tuna with sesame"],["Grilled ribeye","Roast chicken"],["Peach salad","Pecan pie"]]},"Loire Valley":{"country":"France","wines":[13,14,7,18,19],"focus":"Work from the coast upriver. Check sweetness before you recommend a white.","menu":[["Goat cheese salad","Mussels in white wine"],["Ginger pork","Quail with olives"],["Pear tart","Lemon sorbet"]]},"Mosel":{"country":"Germany","wines":[11],"focus":"We’re featuring a single Kabinett. Ask how sweet they like their wine.","menu":[["Smoked salmon","Chili shrimp"],["Ginger pork","Thai green curry"],["Sliced pears","Fresh peaches"]]}};
const regionalNight=(()=>{
 const names=Object.keys(regionalCards);
 const current=(f=s.floor)=>starredService()&&f?.night===s.night&&f.level===s.l?f.regional:null;

 const rows=new Map();
 function capacity(name,level=s.l,ids=s.ids){
  const plan=progression[level];
  return bands.reduce((n,band,i)=>n+Math.min([...plan].filter(t=>Number(t)===i).length,
   questionPool(i,ids,'Mixed',level).filter(r=>r.places?.includes(name)).length),0)
 }
 function options(){
  return names.filter(n=>capacity(n)>=Math.ceil(schedule().length*phoneBank.rules.regionalMinimum))
 }
 function book(f){
  const allowed=options();
  const recent=s.record.reports.filter(r=>r.regional).slice(0,names.length-1).map(r=>r.regional.name);
  const fresh=allowed.filter(n=>!recent.includes(n));
  if(allowed.length)f.regional={name:pick(fresh.length?fresh:allowed)}
  else pairingNight.book(f)
 }
 function menu(){
  const card=regionalCards[current().name];
  return card.menu.map(group=>group.map(plate=>[plate,[]]))
 }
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
    ' At least half the questions will feature the region or its wines.”</p>'+selection()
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
  return {name:a.name,study:by(o=>!isRecommendation(o)),pour:by(o=>!o.dish&&isRecommendation(o)),pair:[0,0]}
 }
 function review(r){
  const a=r.regional;if(!a)return '';
  receiptName=a.name;
  const total=a.study[1]+a.pour[1]+a.pair[1],right=a.study[0]+a.pour[0]+a.pair[0];
  const item=(title,[n,d])=>d?'<div><span>'+title+'</span><strong>'+n+' / '+d+'</strong></div>':'';
  return '<details class="planDebrief regionalReview"><summary>'+a.name+' · '+(total?right+' / '+total+' regional answers':'Regional Wine Night')+'</summary>'+
   postcard(a.name,'report')+'<div class="regionCounts">'+item('Wine and place',a.study)+item('Recommendations',a.pour)+'</div>'+
   '<p>'+atlasGuide.places.get(a.name).clue+'</p></details>'
 }
 return {current,rows,names,capacity,options,book,menu,bottles,shelf,briefing,notes,map,paint,report,review}

})();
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

  return num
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

 function column(a,{checks},met){
  if(s.served<s.done)return 'One or more tables were still waiting when time ran out.';
  const miss=checks.find(o=>!o.good);
  return met?'The team gave both guests sound advice and served the entire room on time.':miss?'At table '+miss.table+', '+miss.why:'We needed more consistent service throughout the room.'
 }
 function grade(){
  const a=current();if(!a)return;
  const results=progress(),{pair,passed}=results,total=schedule().length;
  const met=s.sat>=goal&&s.served===total&&passed===2;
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
   field('Service checks',a.checks+' / 2',a.checks===2)+'</div>'+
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

 function caseFor(id){
  const r=byCode.get(id);
  const action=/decant|sediment/i.test(r?.q)?'decant':/chill|cool|warm|temperature/i.test(r?.q)?'chill':'open';
  return {note:action==='chill'?'Temperature':action==='decant'?'Decanting':'Wine service',wine:'Guest request',action,fact:'',ask:r?.q,options:r?.options,why:r?.why||'',hint:'Let me put that another way.',reply:'Thanks for explaining.'}
 }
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

  const rows=extraRequests(f);
  f.tableside=rows.map((row,w)=>{
   const first=w?f.arrivals.indexOf(regular[cuts[w]]):0;
   const end=w===2?f.arrivals.length:f.arrivals.indexOf(regular[cuts[w+1]]);
   for(const slot of f.arrivals.slice(first,end))slot.seating=w;
   const slot=pick(regular.slice(cuts[w],cuts[w+1]));

   return {...row,table:slot.i+1,tries:[],closed:false}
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
   const c=caseFor(v.id),result=v.result;
   const status=({clean:'Served',saved:'Recovered',miss:'Manager helped',timeout:'Timed out'})[result];
   return '<li><span class="planTable">T'+v.table+'</span><div><small>'+phases[i]+'</small><b>'+c.note+'</b></div>'+
    (status?'<strong class="'+(earned(v)?'mint':'coral')+'">'+status+(earned(v)?'<br>+'+cash(earned(v)):'')+'</strong>':drinkMark(c.red?'red':c.wine==='Champagne Brut'?'flute':'white'))+
    (receipt&&!earned(v)?'<span class="planTip">'+c.why+'</span>':'')+'</li>'
  }).join('')+'</ol>'
 }
 // A saved v92 dinner may still have bell tables alongside a second plan.
 function bellNote(course,last){
  const index=[0,last-1,last].indexOf(course),v=plan()?.[index];
  return v?'<div class="bellCourse">'+icon()+'<b>T'+v.table+'</b> · '+caseFor(v.id).note+'</div>':''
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
    update='<p class="serviceNote">Wine Discovery Dinner <b>'+served+' / '+pairing.length+' requests</b></p>'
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
  const c=caseFor(v.id),i=plan().indexOf(v);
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
 function paintChoice(v){
  if(!v.result)Studio.start(v);
  const row=caseFor(v.id),ok=earned(v),again=v.tries.length>0;
  const party=partyAt(v.table-1),seat=(party.speaker+1)%party.people.length;
  const other={...party.people[seat],seat};
  const canvas=$('serviceScene');
  const mood=v.result?(ok?'happy':'unsure'):again?'unsure':'asking';
  canvas.setAttribute('aria-label',v.result?(ok?'The guest smiles. ':'The manager helps. ')+
   ({chill:'The bottle settles into the ice bucket.',decant:'Wine pours into a decanter.',open:'The cork comes free.',replace:'A fresh bottle replaces the first.'})[row.action]:'Guest at table '+v.table);
  drawTableside(canvas,other,row,mood,!!v.result);
  if(v.result){
   $('servicePanel').innerHTML='<div class="stationResult" role="status"><strong class="'+(ok?'mint':'coral')+'">'+
    (ok?(v.result==='saved'?'Recovered':'Smooth service')+' · +'+cash(ok):'The manager steps in')+'</strong>'+
    '<p>'+(ok?'“'+row.reply+'”':row.options[0])+'</p><div>'+row.why+'</div></div>';
   QuestionFeedback.mount($('servicePanel'),byCode.get(v.id),'Tableside service');
   $('serviceClock').hidden=true;$('nextDiner').hidden=false;
   $('nextDiner').focus({preventScroll:true});
   return
  }
  $('servicePanel').innerHTML='<div id="stationHint" aria-live="polite">'+(again?'“'+row.hint+'”':'Your reply')+'</div>'+
   '<div class="stationChoices">'+v.order.map((k,j)=>'<button onclick="serviceNight.act('+j+')" '+(v.tries.includes(k)?'disabled':'')+'><b>'+'ABCD'[j]+'</b><span>'+row.options[k]+'</span></button>').join('')+'</div>'
 }
 function act(j){
  const v=pending();
  if(!v||v.result||!box.open||box.dataset.page!=='tableside'||!Number.isInteger(j)||j<0||j>3)return;
  const k=v.order[j];
  if(v.tries.includes(k))return;
  v.tries.push(k);
  if(!k)v.result=v.tries.length===1?'clean':'saved';
  else if(v.tries.length===2)v.result='miss';
  if(Studio.enabled&&v.result){const report=byCode.get(v.id);Studio.record(report,'Tableside service',v.result==='clean'?'correct':'incorrect',report.options[v.tries[0]],v)}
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
