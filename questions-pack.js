/* wine.js */
// CMS-A tasting list, September 2025. Each row describes our particular selection.
// Menu name | lead variety | country | broader origin | cellar treatment | character | geography clue
const groups=['White wines','Red wines'];
const cellar=`Albariño, Rías Baixas|Albariño|Spain|Galicia|Unoaked|lime, peach and a saline finish|the Atlantic corner of northwestern Spain
Chablis, Burgundy|Chardonnay|France|Burgundy|Village · no new oak|green apple, lemon and a chalky edge|northern Burgundy near Auxerre
Meursault, Burgundy|Chardonnay|France|Burgundy|Village · new oak|yellow apple, toasted nuts and cream|the Côte de Beaune in the Côte d’Or
Pouilly-Fuissé, Burgundy|Chardonnay|France|Burgundy|Village · new oak|ripe pear, golden apple and toast|the Mâconnais in southern Burgundy
Chardonnay, Napa Valley|Chardonnay|United States|California|New oak|ripe pineapple, vanilla and butter|the California valley east of Sonoma Valley
Chardonnay, Sonoma County|Chardonnay|United States|California|New oak|apple, ripe lemon and toasted hazelnut|the California county west of Napa with a Pacific coastline
Chardonnay, Central Coast|Chardonnay|United States|California|New oak|peach, baked apple and baking spice|California’s coast between the Bay Area and Santa Barbara
Vouvray Demi-Sec, Loire|Chenin Blanc|France|Loire Valley|Off-dry|quince, honey and tart apple|Touraine, just east of Tours
Gewürztraminer, Alsace|Gewürztraminer|France|Alsace|Off-dry|lychee, rose petals and ginger|the French side of the Rhine near the Vosges
Pinot Grigio, Friuli|Pinot Grigio|Italy|Northeast Italy|Dry|pear, lemon peel and almond|the northeastern Italian region bordering Slovenia
Pinot Grigio, Trentino-Alto Adige|Pinot Grigio|Italy|Northeast Italy|Dry|green pear, apple and alpine herbs|the Italian Alps south of Austria in the Adige valley
Riesling Kabinett, Mosel|Riesling|Germany|Germany|Off-dry Kabinett|lime, green apple and delicate flowers|the winding German river that joins the Rhine at Koblenz
Riesling Spätlese, Rheingau|Riesling|Germany|Germany|Off-dry Spätlese|ripe peach, citrus zest and honey|the Rhine near Rüdesheim and Wiesbaden
Sancerre Blanc, Loire|Sauvignon Blanc|France|Loire Valley|Dry|gooseberry, lemon and fresh herbs|the eastern Loire on the west bank opposite Pouilly-sur-Loire
Pouilly-Fumé, Loire|Sauvignon Blanc|France|Loire Valley|Dry|grapefruit, cut herbs and flint|the eastern Loire across the river from Sancerre
Sauvignon Blanc, Marlborough|Sauvignon Blanc|New Zealand|South Island|Dry|passion fruit, lime and cut grass|the northeast of New Zealand’s South Island
Torrontés, Salta|Torrontés|Argentina|Argentina|Dry|jasmine, grape and orange blossom|Argentina’s high northwest around Cafayate
Torrontés, Mendoza|Torrontés|Argentina|Argentina|Dry|orange peel, white flowers and peach|the Argentine region across the Andes from central Chile
Chinon Rouge, Loire|Cabernet Franc|France|Loire Valley|Dry|raspberry, violet and green pepper|the Loire vineyards by the Vienne, south of Bourgueil
Bourgueil, Loire|Cabernet Franc|France|Loire Valley|Dry|red currant, leafy herbs and graphite|the north bank of the Loire across from the Chinon area
Haut-Médoc, Bordeaux|Cabernet Sauvignon|France|Bordeaux|Cabernet-led · new oak|blackcurrant, cedar and pencil shavings|the Médoc peninsula north of Bordeaux city
Graves Rouge, Bordeaux|Cabernet Sauvignon|France|Bordeaux|Cabernet-led · new oak|cassis, tobacco and toasted wood|the gravel country south of Bordeaux on the left bank of the Garonne
Cabernet Sauvignon, Napa Valley|Cabernet Sauvignon|United States|California|New oak|blackcurrant, dark cherry and vanilla|the California valley containing Oakville and Rutherford
Cabernet Sauvignon, Sonoma County|Cabernet Sauvignon|United States|California|New oak|cassis, mint and cedar|the California county containing Alexander Valley
Cabernet Sauvignon, Paso Robles|Cabernet Sauvignon|United States|California|New oak|ripe blackberry, cassis and toast|inland San Luis Obispo County on California’s Central Coast
Beaujolais, Burgundy|Gamay|France|Burgundy|Carbonic maceration · unoaked|fresh cherry, banana and violet|the area south of the Mâconnais toward Lyon
Châteauneuf-du-Pape, Rhône|Grenache|France|Southern Rhône|Grenache-led|ripe strawberry, dried herbs and warm spice|the southern Rhône village associated with the Avignon popes
Gigondas, Rhône|Grenache|France|Southern Rhône|Grenache-led|dark cherry, wild thyme and licorice|the southern Rhône at the foot of the Dentelles de Montmirail
Malbec, Mendoza|Malbec|Argentina|Argentina|Dry|black plum, violet and blackberry|Argentina’s principal wine region in the Andean rain shadow
Pomerol, Bordeaux|Merlot|France|Bordeaux|Merlot-led|ripe plum, cocoa and earthy notes|the small Right Bank neighbor immediately west of Saint-Émilion
Saint-Émilion, Bordeaux|Merlot|France|Bordeaux|Merlot-led|black cherry, plum and dried herbs|the medieval hill town just east of Pomerol
Merlot, Napa Valley|Merlot|United States|California|New oak|ripe plum, mocha and vanilla|the California valley home to St. Helena
Merlot, Sonoma County|Merlot|United States|California|New oak|black cherry, plum and baking spice|the North Coast county containing the Russian River Valley
Barolo, Piedmont|Nebbiolo|Italy|Piedmont|Dry|rose petals, sour cherry and tar|the Langhe hills around La Morra southwest of Alba
Barbaresco, Piedmont|Nebbiolo|Italy|Piedmont|Dry|red cherry, rose and anise|the Langhe hills northeast of Alba near Neive
Volnay, Burgundy|Pinot Noir|France|Burgundy|Côte d’Or · village|red cherry, violet and forest floor|the Côte de Beaune between Pommard and Meursault
Pinot Noir, Carneros, Napa Valley|Pinot Noir|United States|California|Napa side of Carneros|cranberry, red cherry and spice|the southern end of Napa cooled by San Pablo Bay
Pinot Noir, Sonoma County|Pinot Noir|United States|California|Dry|cherry, raspberry and clove|the California county spanning the Sonoma Coast and Russian River
Pinot Noir, Central Coast|Pinot Noir|United States|California|Dry|wild strawberry, cherry and dried herbs|the California coastal belt that includes Santa Barbara County
Pinot Noir, Willamette Valley|Pinot Noir|United States|Oregon|Dry|tart cherry, cranberry and earth|the Oregon valley south of Portland
Brunello di Montalcino, Tuscany|Sangiovese|Italy|Tuscany|Dry|dried cherry, leather and savory herbs|the Tuscan hills south of Siena, outside Chianti Classico
Chianti Classico, Tuscany|Sangiovese|Italy|Tuscany|Sangiovese-led|sour cherry, oregano and violet|the historic Tuscan zone between Florence and Siena
Côte-Rôtie, Rhône|Syrah|France|Northern Rhône|Syrah-led|blackberry, violet and smoked meat|the steep slopes around Ampuis at the northern end of the Rhône vineyards
Saint-Joseph, Rhône|Syrah|France|Northern Rhône|Dry|black raspberry, pepper and olive|the long stretch of the northern Rhône’s west bank around Mauves, south of Côte-Rôtie
Crozes-Hermitage, Rhône|Syrah|France|Northern Rhône|Dry|black fruit, cracked pepper and savory herbs|the eastern bank of the northern Rhône surrounding Hermitage hill
Shiraz, South Australia|Syrah|Australia|Australia|New oak|ripe blackberry, chocolate and sweet spice|the Australian state containing Barossa and McLaren Vale
Shiraz, Western Australia|Syrah|Australia|Australia|New oak|black plum, pepper and toasted spice|the Australian state on the Indian Ocean with Perth as its capital
Shiraz, Victoria|Syrah|Australia|Australia|New oak|blackberry, black pepper and clove|the southeastern Australian state around Melbourne
Rioja Reserva, Spain|Tempranillo|Spain|Rioja|Reserva · American oak|red cherry, vanilla and dill|the Ebro valley in northern Spain
Rioja Gran Reserva, Spain|Tempranillo|Spain|Rioja|Gran Reserva · American oak|dried strawberry, leather and coconut|the Ebro valley in northern Spain
Zinfandel, Napa Valley|Zinfandel|United States|California|New oak|brambly blackberry, raisin and pepper|the California valley east of the Mayacamas Mountains
Zinfandel, Sonoma County|Zinfandel|United States|California|New oak|raspberry preserves, blackberry and sweet spice|the California county containing Dry Creek Valley`.split('\n').map((line,id)=>{
let [label,grape,country,region,style,fruit,geo]=line.split('|');
return {id,label,grape,country,region,style,fruit,geo,color:id<18?0:1}
})
const wines=cellar.map(w=>[w.color,w.label,w.country])
;
/* dinner.js */
const dishes=[
 [
  "Wellfleet oysters",
  [
   1
  ]
 ],
 [
  "Caprese salad",
  [
   13
  ]
 ],
 [
  "Smoked salmon",
  [
   11
  ]
 ],
 [
  "Pâté on toast",
  [
   7
  ]
 ],
 [
  "Fried calamari",
  [
   0
  ]
 ],
 [
  "Goat cheese salad",
  [
   13
  ]
 ],
 [
  "Shrimp cocktail",
  [
   15
  ]
 ],
 [
  "Tomato bruschetta",
  [
   41
  ]
 ],
 [
  "Prosciutto and melon",
  [
   8
  ]
 ],
 [
  "Mussels in white wine",
  [
   14
  ]
 ],
 [
  "Goat cheese ravioli",
  [
   13
  ]
 ],
 [
  "Grilled ribeye",
  [
   22
  ]
 ],
 [
  "Roast duck",
  [
   35
  ]
 ],
 [
  "Spaghetti Bolognese",
  [
   41
  ]
 ],
 [
  "Lobster with drawn butter",
  [
   2
  ]
 ],
 [
  "Braised short ribs",
  [
   33
  ]
 ],
 [
  "Rack of lamb",
  [
   20
  ]
 ],
 [
  "Roast chicken",
  [
   3
  ]
 ],
 [
  "Steak with chimichurri",
  [
   28
  ]
 ],
 [
  "Thai green curry",
  [
   12
  ]
 ],
 [
  "Pear tart",
  [
   7
  ]
 ],
 [
  "Chocolate cake",
  [
   22
  ]
 ],
 [
  "Apple tart",
  [
   11
  ]
 ],
 [
  "Lemon sorbet",
  [
   13
  ]
 ],
 [
  "Peach salad",
  [
   12
  ]
 ],
 [
  "Crème brûlée",
  [
   1
  ]
 ],
 [
  "Fresh lychees",
  [
   8
  ]
 ],
 [
  "Tiramisu",
  [
   33
  ]
 ],
 [
  "Poached pears",
  [
   7
  ]
 ],
 [
  "Pecan pie",
  [
   49
  ]
 ]
];
const courses=['Appetizer','Entrée','Dessert'];
function dinnerMenu(n=s.night,l=s.l){
if(l===0)return bistroMenu(n);
if(n===s.night&&l===s.l&&s.floor?.regional&&regionalNight.current())return regionalNight.menu();
if(n===s.night&&l===s.l&&s.floor?.tasting&&tastingNight.current())return tastingNight.menu();
if(n===s.night&&l===s.l&&s.floor?.pairing&&pairingNight.current())return pairingNight.menu();
return courses.map((_,j)=>{
const menu=dishes.slice(j*10,j*10+10).filter(d=>presets[l].includes(d[1][0]));
const first=((n-1+(s.dinnerOffset||0))*[3,7,9][j])%menu.length;
return Array.from({length:l+1},(_,i)=>menu[(first+i)%menu.length])
})
}
// Surface each table once per dish, including split orders. Until the last
// plate arrives, the course still belongs to the kitchen.
function serviceCard(n,l,live){
 const menu=dinnerMenu(n,l);
 const served=menu.map(()=>new Map());
 if(live)for(const p of s.floor?.parties||[]){
  if(!p.plates||p.inTransit||p.phase==='leaving')continue;
  const course=served[p.course];
  if(!course)continue;
  for(const dish of new Set(p.plates)){
   if(!course.has(dish))course.set(dish,[]);
   course.get(dish).push(p.i+1)
  }
 }
 return '<div class="dishes serviceDishes">'+menu.map((row,i)=>
  '<section><small>'+courses[i]+(row.length>1?'s':'')+'</small>'+row.map(([name])=>{
   const tables=served[i].get(name)?.sort((a,b)=>a-b)||[];
   const label=tables.length?'<span class="tableTags">'+(tables.length===1?'Table ':'Tables ')+tables.join(', ')+'</span>':'';
   return '<div>'+dishIcon(name)+'<strong>'+name+'</strong>'+label+'</div>'
  }).join('')+'</section>').join('')+'</div>'
}
function menuCard(n=s.night,l=s.l,live=false){
if(l===0)return bistroCard(n,live);
if(n===s.night&&l===s.l&&s.floor?.tasting&&tastingNight.current())return tastingNight.card();
return serviceCard(n,l,live)
}
function dinner(){serviceMenus(false)}
function clock(left){let n=Math.max(0,Math.ceil(left));return Math.floor(n/60)+':'+String(n%60).padStart(2,'0')}
;
/* bistro.js */
const bistroDishes=[["Fresh oysters"], ["Garlic bread"], ["Goat cheese ravioli"], ["Grilled ribeye"], ["Fresh peaches"], ["Sliced pears"]];
// One bit per course. Every dinner changes two or three dishes, even
// at the wrap. Keep the first two menus of an existing career unchanged.
const bistroRotation=[0,7,1,6,3,4,2,5];
function bistroMenu(n){
 const start=s.bistroStart??1,turn=n-start;
 const changes=turn<0?((n-1)&1)*7:((start-1)&1)*7^bistroRotation[turn%8];
 const menu=s.menuSeed^changes;
 return [0,2,4].map((first,i)=>[bistroDishes[first+((menu>>i)&1)]])
}
// The opening hint uses actual floor time. Menus pause it, and skipping
// ahead, walking, or getting the first call ends it for this career.
let bistroHintAge=null;
function closingAction(){
 if(!s.free)return 'View report';
 return s.free.length==='Endless'?'Next dinner':'See results'
}
function bistroHeading(){
 const shift=String(s.night).padStart(2,'0');
 if(s.free)return 'FREE PLAY '+shift+' · '+(s.free.difficulty||'Mixed').toUpperCase()+(s.free.pairing?' · 1 PAIRING':'');
 return 'SHIFT '+shift+' · EASY · 1 PAIRING'
}
// The same dinner card works as a preview and as a snapshot during
// service. Only show tables whose plates have actually been delivered.
function bistroCard(n,live){
 const parties=live?s.floor?.parties||[]:[];
 return '<div class="dishes bistroDishes">'+bistroMenu(n).map(([[name]],i)=>{
  const tables=parties.filter(p=>p.course===i&&!p.inTransit&&p.phase!=='leaving'&&p.plates)
   .map(p=>p.i+1).sort((a,b)=>a-b);
  const where=tables.length?'<span class="bistroTables">'+(tables.length===1?'Table ':'Tables ')+tables.join(', ')+'</span>':'';
  return '<section>'+dishIcon(name)+'<div><small>'+courses[i]+'</small><strong>'+name+'</strong>'+where+'</div></section>'
 }).join('')+'</div>'
}

// Each wrong bottle has two explanations. When a custom cellar requires
// style choices, describe only the styles the guest and player actually saw.
const bistroPairNotes={
 'dish16-0':{
  5:['Our Chardonnay tastes toasty. The guest wants a lighter white with a hint of pear, which fits our Pinot Grigio.',
     'That toasted white could cover the brine. The lighter pear and lemon flavors leave room for the oyster.'],
  15:['Sauvignon Blanc works with oysters, but this one smells of cut grass. Our Pinot Grigio has the pear note the guest asked for.',
      'The passion fruit could overpower the oysters. A lighter white with pear and lemon lets the brine come through.'],
  28:['Malbec’s dark plum would overpower the oysters. Pinot Grigio keeps the pairing light and adds a touch of pear.',
      'The full red could overwhelm the oysters. The light, crisp white brings out their briny finish.']
 },
 'dish16-1':{
  9:['Pinot Grigio would freshen the palate. The toast in our Chardonnay brings out the browned butter.',
     'The crisp white would lighten the bite. The richer white brings out the browned butter with a little toast.'],
  15:['The lime in Sauvignon Blanc would cut through the butter. The toast in our Chardonnay brings out the flavor of the crust.',
      'The grassy white would add freshness. The richer, toasty one picks up the flavor of browned butter.'],
  11:['Our Riesling would add a little sweetness. The toasted hazelnut in Chardonnay echoes the buttery edges of the bread.',
      'A little sweetness would change the flavor of the bite. The toasty white echoes the browned butter.']
 },
 'dish16-2':{
  32:['Merlot brings plum and spice. Sauvignon Blanc gives the guest the grassy scent and bright lime that suit the tangy cheese.',
      'A soft red adds ripe plum to the filling. The herbal white keeps the goat cheese tasting fresh.'],
  5:['Our Chardonnay has citrus, but its toast stands out. Sauvignon Blanc brings both lime and the fresh grass the guest likes.',
     'The richer white has lemon, but its toast adds weight. The grassy white keeps the ravioli bright.'],
  24:['Cabernet’s tannins would dominate this filling. Sauvignon Blanc matches the cheese’s tang with lime and fresh herbs.',
      'A firm red adds grip to a delicate filling. The bright, herbal white carries the tang of the cheese through each bite.']
 },
 'dish16-3':{
  38:['Pinot Noir is softer than the guest wants. Cabernet Sauvignon has the weight and tannin to match a marbled ribeye.',
      'That light red could get lost beside the steak. The bolder red brings enough weight and grip for the marbling.'],
  32:['Our Merlot is round and soft. Cabernet Sauvignon has more tannin, giving the guest the grip they want with the ribeye.',
      'That round red has a soft finish. A firmer red gives the guest the grip they like with a rich cut.'],
  15:['Sauvignon Blanc could refresh the palate between bites. Cabernet Sauvignon gives the guest a full red with firm tannins.',
      'The bright white could refresh the palate. The guest wants a bold red with enough weight for that marbled steak.']
 },
 'dish16-4':{
  5:['Chardonnay can smell ripe and still taste dry. Our Riesling has a little sweetness to go with the peaches.',
     'That rich white is dry, so the peach can make it taste sharp. A little sweetness in the off-dry white softens that edge.'],
  15:['Sauvignon Blanc smells fruity but tastes dry. Our off-dry Riesling has the hint of sweetness the guest wants.',
      'Passion fruit is an aroma. The wine still tastes dry. The off-dry white has enough sweetness for ripe peach.'],
  28:['Malbec has ripe plum aromas, but it’s a dry red. Our Riesling is a gently sweet white that suits the peaches.',
      'The red has ripe fruit but still tastes dry. The off-dry white gives the guest a hint of sweetness with the peach.']
 },
 'dish16-5':{
  9:['Pinot Grigio echoes the pear beautifully, but it’s dry. Our Riesling gives the guest that little bit of sweetness.',
     'The pear aroma fits the dish, but the wine tastes dry. The off-dry white adds the touch of sweetness the guest wants.'],
  5:['Our Chardonnay feels rich from the oak, but it’s dry. Riesling adds just enough sweetness to go with the pears.',
     'The toasty white feels rich but tastes dry. An off-dry white gives the guest the gentle sweetness they asked for.'],
  24:['Cabernet’s tannin can overwhelm delicate pear. Our off-dry Riesling keeps the fruit in focus and adds a little sweetness.',
      'That bold red would dominate the pear. The off-dry white has a light touch of sweetness for the fruit.']
 }
};
function pairingReason(o,choice){
 const notes=o.dish&&bistroPairNotes[o.code];
 if(!notes||!choice||choice===o.a||o.occasion)return o.why;
 const row=byCode.get(o.code);
 if(!row||o.dish!==row.dish)return o.why;
 // A fresh shuffle can move the same bottle to any letter on a retry.
 const style=o.a!==row.a;
 const label=id=>style?styleDescriptions[id]:cellar[id].grape;
 if(o.a!==label(row.needs[0]))return o.why;
 const chosen=row.needs.find(id=>choice===label(id));
 return notes[chosen]?.[Number(style)]||o.why
}
;
/* easy.js */
// Question codes are permanent save IDs. Difficulty is set by tier.
const easy=[
{"code":"intro16-1","tier":0,"q":"When you say a white wine is dry, what do you mean?","a":"It has little or no sweetness","options":["It has little or no sweetness","It makes your gums feel dry","It tastes especially tart","It feels light in your mouth"],"why":"Dry describes sweetness. That rough, drying feeling on your gums comes from tannin.","name":"Wine basics","needs":[]},
{"code":"intro16-2","tier":0,"q":"I usually drink white. Which of your reds is lightest and softest?","a":"Pinot Noir","options":["Pinot Noir","Cabernet Sauvignon","Malbec","Merlot"],"why":"Our Pinot Noir has gentle tannins and tastes of strawberry and cherry. The other three reds have more grip.","name":"Wine basics","needs":[38,24,28,32]},
{"code":"intro16-3","tier":0,"q":"My gums feel dry after a sip of this red. What causes that?","a":"Tannins","options":["Tannins","Acidity","Residual sugar","Alcohol"],"why":"Tannins give your gums that dry, slightly rough feeling. Strong black tea can do the same thing.","name":"Wine basics","needs":[]},
{"code":"intro16-4","tier":0,"q":"I loved that South American Malbec. Which country is best known for it?","a":"Argentina","options":["Argentina","Chile","Uruguay","Brazil"],"why":"Malbec came from France and became Argentina’s signature red.","name":"Wine basics","needs":[]},
{"code":"intro16-5","tier":0,"q":"I had a rich white that smelled like butter. Which grape is best known for that style?","a":"Chardonnay","options":["Chardonnay","Sauvignon Blanc","Pinot Grigio","Riesling"],"why":"Chardonnay often gets that buttery smell from a winemaking step called malolactic fermentation.","name":"Wine basics","needs":[]},
{"code":"intro16-6","tier":0,"q":"This white makes my mouth water like a bite of lemon. What am I tasting?","a":"Acidity","options":["Acidity","Alcohol","Tannin","Sugar"],"why":"Acidity makes your mouth water. It gives a crisp white that refreshing bite.","name":"Wine basics","needs":[]},
{"code":"intro16-7","tier":0,"q":"The vintage on this label is 2022. What happened that year?","a":"The grapes were picked","options":["The grapes were picked","The wine was bottled","The wine went on sale","The wine left the barrel"],"why":"The vintage is the harvest year. A wine can spend years aging before it goes on sale.","name":"Wine basics","needs":[]},
{"code":"intro16-8","tier":0,"q":"Why do I get a small taste before you pour for everyone else?","a":"To check the wine for faults","options":["To check the wine for faults","To choose the size of each pour","To decide the serving order","To compare it with the house wine"],"why":"The first taste lets you catch problems like a musty smell before the server pours for everyone else.","name":"Wine basics","needs":[]},
{"code":"intro16-9","tier":0,"q":"How does grape juice become alcoholic?","a":"Yeast turns sugar into alcohol","options":["Yeast turns sugar into alcohol","The juice sits in an oak barrel","The skins soak in the juice","Oxygen mixes with the juice"],"why":"During fermentation, yeast turns the sugar in grape juice into alcohol and carbon dioxide.","name":"Wine basics","needs":[]},
{"code":"intro16-10","tier":0,"q":"What does a full-bodied wine feel like?","a":"Rich and weighty in the mouth","options":["Rich and weighty in the mouth","Rough and drying on the gums","Tart and mouthwatering","Warm in the throat"],"why":"Body is the weight of a sip. Think of the difference between whole milk and skim milk.","name":"Wine basics","needs":[]},
{"code":"intro16-11","tier":0,"q":"I’m serving a crisp Sauvignon Blanc at home. How cold should I serve it?","a":"Well chilled","options":["Well chilled","Just below room temperature","At room temperature","Almost frozen"],"why":"A good chill keeps this white refreshing. If it gets too cold, the aromas are harder to smell.","name":"Wine basics","needs":[]},
{"code":"intro16-13","tier":0,"q":"Where does most of the color in red wine come from?","a":"The skins","options":["The skins","The pulp","The seeds","The stems"],"why":"Most dark grapes have pale juice. As the juice sits with the skins, it picks up their color.","name":"Wine basics","needs":[]},
{"code":"intro16-14","tier":0,"q":"I’d like a white with just a hint of sweetness. What should I ask for?","a":"Off-dry","options":["Off-dry","Bone-dry","Medium-sweet","Very sweet"],"why":"Off-dry means you can taste a little sweetness. An off-dry Riesling can still taste crisp.","name":"Wine basics","needs":[]},
{"code":"intro16-15","tier":0,"q":"Why do you swirl the wine before smelling it?","a":"To release more aroma","options":["To release more aroma","To settle the sediment","To check the sugar level","To cool the wine"],"why":"Swirling spreads wine over the inside of the glass. That helps more of its aroma reach your nose.","name":"Wine basics","needs":[]},
{"code":"intro16-16","tier":0,"q":"I’ve seen Pinot Noir on bottles from several countries. What does the name tell me?","a":"The grape variety","options":["The grape variety","The vineyard","The aging method","The producer"],"why":"Pinot Noir is a grape. Winemakers use it for red, rosé and sparkling wines.","name":"Wine basics","needs":[]},
{"code":"intro16-17","tier":0,"q":"I’m saving this bottle for next year. Where should I keep it?","a":"A cool, dark closet","options":["A cool, dark closet","A sunny kitchen shelf","A garage that heats up in summer","A cabinet above the fridge"],"why":"Pick a dark spot that stays cool. Sunlight, heat and big temperature swings can damage wine.","name":"Wine basics","needs":[]},
{"code":"intro16-18","tier":0,"q":"That Sauvignon Blanc smelled of passion fruit and fresh grass. Which country is famous for that style?","a":"New Zealand","options":["New Zealand","Australia","South Africa","France"],"why":"New Zealand Sauvignon Blanc often has bold tropical fruit aromas, fresh herbs and bright acidity.","name":"Wine basics","needs":[]},
{"code":"intro16-19","tier":0,"q":"If we split a standard bottle, how many full 5-ounce glasses can we pour?","a":"Five","options":["Five","Four","Six","Seven"],"why":"A standard bottle holds just over 25 US fluid ounces. That gives you five full 5-ounce pours.","name":"Wine basics","needs":[]},
{"code":"intro16-20","tier":0,"q":"You said this red has a long finish. What lasts?","a":"The flavor after I swallow","options":["The flavor after I swallow","The smell before I sip","The time it needs to breathe","The time it can age in a cellar"],"why":"The finish is the taste that stays with you after a sip. A long one lingers.","name":"Wine basics","needs":[]},
{"code":"intro16-21","tier":0,"q":"This wine says 13% ABV. What does that percentage measure?","a":"Alcohol by volume","options":["Alcohol by volume","Alcohol by weight","Sugar by volume","Sugar by weight"],"why":"ABV stands for alcohol by volume. At 13% ABV, 100 mL of wine contains 13 mL of alcohol.","name":"Wine basics","needs":[]},
{"code":"intro16-22","tier":0,"q":"How do winemakers get a pale pink rosé from dark grapes?","a":"Keep skin contact brief","options":["Keep skin contact brief","Leave the skins in for weeks","Age the juice in oak","Press the skins after aging"],"why":"A little time with dark skins gives the juice a pink tint. Longer contact usually draws out more color.","name":"Wine basics","needs":[]},
{"code":"intro16-23","tier":0,"q":"I like light, crisp Pinot Grigio. Which country is famous for that style?","a":"Italy","options":["Italy","France","Spain","Germany"],"why":"Italy is known for crisp Pinot Grigio. A dry finish and light body are common in this style.","name":"Wine basics","needs":[]},
{"code":"intro16-24","tier":0,"q":"Why hold a chilled wineglass by the stem?","a":"To keep my hand from warming the wine","options":["To keep my hand from warming the wine","To concentrate the aroma","To keep air away from the wine","To let the sediment settle"],"why":"Holding the stem keeps your warm hand off the bowl and leaves the glass free of fingerprints.","name":"Wine basics","needs":[]},
{"code":"intro16-25","tier":0,"q":"I like softer reds. Would you suggest Merlot or Cabernet Sauvignon, and why?","a":"Merlot for its gentler tannins","options":["Merlot for its gentler tannins","Cabernet for its gentler tannins","Cabernet for its lower alcohol","Merlot for its higher sugar"],"why":"Merlot usually feels softer than Cabernet Sauvignon. A wine can be smooth and still taste dry.","name":"Wine basics","needs":[32,24]},
{"code":"intro16-26","tier":0,"q":"Where does that vanilla smell in my Chardonnay usually come from?","a":"Oak barrels","options":["Oak barrels","A steel tank","Grape skins","The bottle cork"],"why":"Oak can give wine hints of vanilla, toast and baking spices.","name":"Wine basics","needs":[]},
{"code":"intro16-27","tier":0,"q":"Which white grape is Germany especially famous for?","a":"Riesling","options":["Riesling","Pinot Gris","Silvaner","Gewürztraminer"],"why":"Riesling is Germany’s signature white grape. Its bright acidity comes through in dry and sweet wines.","name":"Wine basics","needs":[]},
{"code":"intro16-28","tier":0,"q":"This bottle smells like damp cardboard and I can barely taste the fruit. What’s wrong?","a":"Cork taint","options":["Cork taint","Too much oxygen","Too much new oak","A second fermentation"],"why":"A musty smell and muted fruit are classic signs of cork taint. Ask the server to check the bottle.","name":"Wine basics","needs":[]},
{"code":"intro16-29","tier":0,"q":"What does “red blend” usually mean on a wine list?","a":"Different grapes or batches were combined","options":["Different grapes or batches were combined","Grape spirit was added to the wine","The wine was sweetened before bottling","The juice fermented twice"],"why":"Blending brings different batches together. A winemaker might mix Cabernet Sauvignon with Merlot.","name":"Wine basics","needs":[]},
{"code":"intro16-30","tier":0,"q":"I’d like a rich white with a little toast. Which of your wines would you pour?","a":"Chardonnay","options":["Chardonnay","Pinot Grigio","Riesling","Sauvignon Blanc"],"why":"Our Chardonnay aged in new oak. Its fuller body and toasted hazelnut flavor fit what you’re looking for.","name":"Wine basics","needs":[5,9,11,15]},
{"code":"intro16-31","tier":0,"q":"My friend studies viticulture. What does that involve?","a":"Growing grapevines","options":["Growing grapevines","Making wine in a cellar","Blending finished wines","Serving wine in a restaurant"],"why":"Viticulture is the work of growing grapes, from planting vines to picking the fruit.","name":"In the vineyard","needs":[]},
{"code":"intro16-36","tier":0,"q":"Why would a winery pick grapes at night?","a":"To bring in cooler grapes","options":["To bring in cooler grapes","To raise the sugar overnight","To soften the grape skins","To dry out the fruit"],"why":"Night air helps keep the grapes cool and fresh on the way to the winery.","name":"In the vineyard","needs":[]},
{"code":"intro16-37","tier":0,"q":"As grapes ripen, what usually happens to their sugar and acidity?","a":"Sugar rises and acidity falls","options":["Sugar rises and acidity falls","Sugar falls and acidity rises","Both rise","Both fall"],"why":"Ripe grapes usually taste sweeter and less tart because they gain sugar and lose some acid.","name":"In the vineyard","needs":[]},
{"code":"intro16-39","tier":0,"q":"On our vineyard tour, the grower pointed out a trellis. What was it?","a":"A frame to support the vines","options":["A frame to support the vines","A line to water the vines","A net to keep birds away","A crop between the rows"],"why":"A trellis supports the vines and helps the grower spread the shoots out for sunlight and air.","name":"In the vineyard","needs":[]},
{"code":"intro16-41","tier":0,"q":"We visited a cool-climate vineyard during a heat wave. How can both be true?","a":"Climate describes many years of weather","options":["Climate describes many years of weather","Climate describes the last harvest","Only winter temperatures count","Only the coldest night counts"],"why":"A heat wave is a short spell of weather. Climate describes the usual conditions over many years.","name":"In the vineyard","needs":[]},
{"code":"intro16-42","tier":0,"q":"Why might grapes high on a mountain ripen more slowly than grapes near the bottom?","a":"It’s usually cooler higher up","options":["It’s usually cooler higher up","It’s usually warmer higher up","The days are much shorter higher up","The vines get no direct sun"],"why":"Air generally gets cooler as you climb. Cooler temperatures can slow down ripening.","name":"In the vineyard","needs":[]},
{"code":"intro16-43","tier":0,"q":"What does morning fog do for a vineyard by the ocean?","a":"It keeps the vines cooler for longer","options":["It keeps the vines cooler for longer","It warms the vines earlier","It gives the grapes more direct sun","It dries the leaves faster"],"why":"Fog blocks some of the morning sun, so the vineyard takes longer to warm up.","name":"In the vineyard","needs":[]},
{"code":"intro16-44","tier":0,"q":"I like crisp whites. What helps grapes hold on to their acidity?","a":"Cool days that slow ripening","options":["Cool days that slow ripening","Hot days that speed up ripening","Warm nights near harvest","A heat wave before picking"],"why":"Grapes lose acid as they ripen. Cooler conditions tend to slow that loss.","name":"In the vineyard","needs":[]},
{"code":"intro16-46","tier":0,"q":"We saw a machine taking grapes off their stalks. What’s that called?","a":"Destemming","options":["Destemming","Crushing","Pressing","Racking"],"why":"Destemming separates the grapes from their stems. Crushing breaks the skins to release juice.","name":"In the cellar","needs":[]},
{"code":"intro16-51","tier":0,"q":"How much flavor does a stainless steel tank add to the wine?","a":"Very little","options":["Very little","A toasty flavor","A buttery flavor","A vanilla flavor"],"why":"Steel adds very little flavor, so the fruit can come through clearly. Oak can add toast and vanilla.","name":"In the cellar","needs":[]},
{"code":"intro16-52","tier":0,"q":"Why use an older barrel if the winery has new ones?","a":"For a lighter touch of oak","options":["For a lighter touch of oak","For a stronger vanilla smell","For more wood tannin","For a stronger toasted flavor"],"why":"Each batch of wine takes some flavor from the wood. A used barrel usually gives a lighter oak flavor.","name":"In the cellar","needs":[]},
{"code":"intro16-55","tier":0,"q":"This wine says “unfiltered.” What might I see in the glass?","a":"A little cloudiness","options":["A little cloudiness","A steady stream of bubbles","An oily layer on top","A brown ring at the edge"],"why":"Tiny particles can stay in unfiltered wine. A little haze on its own is usually fine.","name":"In the cellar","needs":[]},
{"code":"intro16-57","tier":0,"q":"What’s residual sugar in a wine?","a":"Sugar left in the finished wine","options":["Sugar left in the finished wine","Sugar measured at harvest","Alcohol made from grape sugar","Sweet aromas from the barrel"],"why":"Residual sugar is the sugar that remains after fermentation. It can give the wine a little sweetness.","name":"In the cellar","needs":[]},
{"code":"intro16-58","tier":0,"q":"What gives this red that warm feeling in my throat?","a":"Alcohol","options":["Alcohol","Acidity","Tannin","Residual sugar"],"why":"Alcohol can feel warm in your throat. Tannin dries your gums and acidity makes your mouth water.","name":"In the cellar","needs":[]},
{"code":"intro16-60","tier":0,"q":"We need help choosing wine for our wedding. Who’s the restaurant’s wine specialist?","a":"The sommelier","options":["The sommelier","The maître d’hôtel","The captain","The banquet manager"],"why":"A sommelier selects wines, looks after the cellar and helps guests find bottles that go with their food.","name":"Hospitality","needs":[]},
{"code":"intro16-73","tier":0,"q":"I know Australian Shiraz. What’s another name for the same grape?","a":"Syrah","options":["Syrah","Grenache","Gamay","Merlot"],"why":"Syrah and Shiraz are the same grape. Shiraz is the name you’ll often see in Australia.","name":"Grapes and countries","needs":[]},
{"code":"intro16-76","tier":0,"q":"My wife orders Pinot Gris and I order Pinot Grigio. How are they related?","a":"Two names for the same grape","options":["Two names for the same grape","One is a blend made with the other","One is a place and one is a grape","Two different white grapes"],"why":"Gris is French and Grigio is Italian. The same grape can make wines that taste quite different.","name":"Grapes and countries","needs":[]},
{"code":"intro16-78","tier":0,"q":"My Italian friend ordered vino bianco. What color wine are we getting?","a":"White","options":["White","Red","Rosé","Amber"],"why":"Bianco means white in Italian. Rosso means red and rosato means rosé.","name":"Grapes and countries","needs":[]},
{"code":"intro16-87","tier":0,"q":"I prefer dry whites. What should I know about German Riesling?","a":"It can be dry or sweet","options":["It can be dry or sweet","It’s always sweet","It’s always dry","Only sparkling versions can be dry"],"why":"German Riesling comes in many styles. Look for the word trocken if you like it dry.","name":"Grapes and countries","needs":[]},
{"code":"intro16-89","tier":0,"q":"Which country is best known for Grüner Veltliner?","a":"Austria","options":["Austria","Germany","Switzerland","Hungary"],"why":"Grüner Veltliner is Austria’s signature white grape. It often has a hint of white pepper.","name":"Grapes and countries","needs":[]},
{"code":"intro16-90","tier":0,"q":"I’d like to try a sweet Tokaji. Which country is best known for it?","a":"Hungary","options":["Hungary","Austria","Germany","Romania"],"why":"Hungary is famous for Tokaji Aszú, a sweet wine that can taste of apricots and honey.","name":"Grapes and countries","needs":[]},
{"code":"intro16-91","tier":0,"q":"White Zinfandel looks pink in my glass. What color are the grape skins?","a":"Dark purple","options":["Dark purple","Pale green","Golden yellow","Light pink"],"why":"Zinfandel has dark skins. Brief contact with the juice gives White Zinfandel its pink color.","name":"Grapes and countries","needs":[]},
{"code":"intro16-101","tier":0,"q":"Which of these South American wine countries has a Pacific coast?","a":"Chile","options":["Chile","Argentina","Uruguay","Brazil"],"why":"Chile runs along the Pacific. Argentina, Uruguay and Brazil face the Atlantic.","name":"Grapes and countries","needs":[]},
{"code":"intro16-102","tier":0,"q":"I loved a red made from Carménère. Which South American country is famous for it?","a":"Chile","options":["Chile","Argentina","Peru","Uruguay"],"why":"Carménère came from France and found a second home in Chile.","name":"Grapes and countries","needs":[]},
{"code":"intro16-104","tier":0,"q":"I like big, peppery reds. Which country made the name Shiraz famous?","a":"Australia","options":["Australia","New Zealand","South Africa","United States"],"why":"Australia is famous for full-bodied Shiraz with ripe dark fruit and spice.","name":"Grapes and countries","needs":[]},
{"code":"intro16-107","tier":0,"q":"What gas makes the bubbles in sparkling wine?","a":"Carbon dioxide","options":["Carbon dioxide","Oxygen","Nitrogen","Sulfur dioxide"],"why":"Carbon dioxide dissolves in wine under pressure. When you open the bottle, it escapes as bubbles.","name":"Sparkling & dessert wines","needs":[]},
{"code":"intro16-109","tier":0,"q":"Which of these Champagnes is the driest?","a":"Champagne Brut","options":["Champagne Brut","Demi-Sec","Sec","Doux"],"why":"Brut is the driest of these four. Demi-Sec and Doux are sweeter styles often served with dessert.","name":"Sparkling & dessert wines","needs":[],"shared":["Champagne Brut","Demi-Sec","Sec","Doux"],"advice":true},
{"code":"intro16-110","tier":0,"q":"We had Prosecco at brunch. Which country makes it?","a":"Italy","options":["Italy","France","Spain","Portugal"],"why":"Prosecco comes from Italy. Most versions are sparkling, with fresh apple or pear flavors.","name":"Sparkling & dessert wines","needs":[]},
{"code":"intro16-111","tier":0,"q":"Which country makes the sparkling wine called Cava?","a":"Spain","options":["Spain","Germany","France","Italy"],"why":"Cava is Spanish. Its bubbles come from a second fermentation in the bottle.","name":"Sparkling & dessert wines","needs":[]},
{"code":"intro16-113","tier":0,"q":"This Riesling says “late harvest.” What did the grower do later than usual?","a":"Picked the grapes","options":["Picked the grapes","Pressed the grapes","Bottled the wine","Released the wine"],"why":"The grapes stayed on the vine longer. That extra time can help them build up more sugar.","name":"Sparkling & dessert wines","needs":[]},
{"code":"intro16-115","tier":0,"q":"What do winemakers add to make a fortified wine?","a":"A distilled spirit","options":["A distilled spirit","Concentrated grape juice","A sweeter wine","Extra yeast"],"why":"The added spirit raises the alcohol level. Fortified wines can be dry or sweet.","name":"Sparkling & dessert wines","needs":[]},
{"code":"intro16-116","tier":0,"q":"We’d love to try Port where it’s made. Which country should we visit?","a":"Portugal","options":["Portugal","Spain","France","Italy"],"why":"Port comes from Portugal. Most styles are sweet because the added spirit stops fermentation while sugar remains.","name":"Sparkling & dessert wines","needs":[]},
{"code":"intro16-118","tier":0,"q":"I like dry whites. Which Sherry on your list would be a good place to start?","a":"Fino Sherry","options":["Fino Sherry","Cream Sherry","Pedro Ximénez","Pale Cream"],"why":"Fino is pale and dry, often with an almond note. The other three choices have noticeable sweetness.","name":"Sparkling & dessert wines","needs":[],"shared":["Fino Sherry","Cream Sherry","Pedro Ximénez","Pale Cream"],"advice":true},
{"code":"intro16-119","tier":0,"q":"I’d like to visit a Sherry producer. Which country should I go to?","a":"Spain","options":["Spain","Portugal","Greece","France"],"why":"Sherry is a fortified wine from Spain. It ranges from very dry to intensely sweet.","name":"Sparkling & dessert wines","needs":[]},
{"code":"intro16-121","tier":0,"q":"We’d like a half bottle of wine. What size should we look for?","a":"375 mL","options":["375 mL","500 mL","250 mL","187 mL"],"why":"A standard wine bottle holds 750 mL. A half bottle holds 375 mL.","name":"Wine service","needs":[]},
{"code":"intro16-122","tier":0,"q":"We’re celebrating. How many standard bottles of wine are in a magnum?","a":"Two","options":["Two","Three","Four","One and a half"],"why":"A magnum holds 1.5 liters. That’s the same as two 750 mL bottles.","name":"Wine service","needs":[]},
{"code":"intro16-123","tier":0,"q":"Why leave so much room in my wineglass?","a":"So I can swirl without spilling","options":["So I can swirl without spilling","To keep the wine colder","To keep air away from the wine","To make sediment settle faster"],"why":"The extra space lets you swirl the wine and gives the aromas room to collect.","name":"Wine service","needs":[]},
{"code":"intro16-124","tier":0,"q":"When you show me the unopened bottle, what should I check?","a":"The wine, producer and year match my order","options":["The wine, producer and year match my order","The wine has the right serving temperature","The cork is in good condition","The wine has had enough air"],"why":"Check the label while the bottle is sealed. A familiar producer may make several wines in the same year.","name":"Wine service","needs":[]},
{"code":"intro16-125","tier":0,"q":"We have half a bottle of white left. How should I keep it until tomorrow?","a":"Seal it and put it in the fridge","options":["Seal it and put it in the fridge","Leave it open in the fridge","Seal it and leave it on the counter","Leave it in a decanter"],"why":"A stopper limits contact with fresh air. The cold slows down changes in the wine.","name":"Wine service","needs":[]},
{"code":"intro16-126","tier":0,"q":"I left a bottle open for days. Now it tastes flat and smells like bruised apples. What happened?","a":"Too much exposure to oxygen","options":["Too much exposure to oxygen","Too much contact with the cork","A sudden rise in tannin","A second fermentation"],"why":"Oxygen can dull fresh fruit flavors. A bruised apple smell is a common clue to oxidation.","name":"Wine service","needs":[]},
{"code":"intro16-127","tier":0,"q":"How would you keep the sediment in this older red out of our glasses?","a":"Decant slowly and stop at the sediment","options":["Decant slowly and stop at the sediment","Swirl the bottle before pouring","Empty the entire bottle into a decanter","Chill the wine to dissolve the sediment"],"why":"Stand the bottle upright to let the sediment settle. Pour gently and stop when the deposit reaches the neck.","name":"Wine service","needs":[]},
{"code":"intro16-128","tier":0,"q":"This young red barely has a scent. Why use a wide decanter?","a":"To expose more wine to air","options":["To expose more wine to air","To limit contact with air","To trap aromas in the neck","To catch sediment in the bowl"],"why":"A wide bowl gives the wine more contact with air. That can make a young red smell more expressive.","name":"Wine service","needs":[]},
{"code":"intro16-129","tier":0,"q":"My white is so cold I can barely smell it. What should I do?","a":"Let it warm up in the glass","options":["Let it warm up in the glass","Pour it into a chilled glass","Put it back on ice","Add a few ice cubes"],"why":"Very cold wine releases less aroma. Give it a few minutes in the glass and smell it again.","name":"Wine service","needs":[]},
{"code":"intro16-130","tier":0,"q":"Why tilt my glass over a white napkin at a tasting?","a":"To see the wine’s color clearly","options":["To see the wine’s color clearly","To judge its alcohol level","To measure its acidity","To check its sweetness"],"why":"A white background helps you judge the color and see how deep or pale it is.","name":"Wine service","needs":[]},
{"code":"intro16-131","tier":0,"q":"This bottle has a screw cap. What does that tell me about the quality?","a":"The cap alone can’t tell me","options":["The cap alone can’t tell me","It’s a lower grade of wine","It’s meant to be drunk young","It was made without oak"],"why":"Excellent wines can come with screw caps. The producer chooses the closure for several reasons.","name":"Wine service","needs":[]},
{"code":"intro16-132","tier":0,"q":"If I order a still wine, what should I expect?","a":"Little or no fizz","options":["Little or no fizz","Little or no sugar","No oak flavor","No sediment"],"why":"Still wine has little or no fizz. You can find both dry and sweet still wines.","name":"Wine service","needs":[]},
{"code":"intro16-133","tier":0,"q":"Same vineyard, different years. Why were the grapes riper one year?","a":"A warmer growing season","options":["A warmer growing season","More time aging in the bottle","A longer fermentation","More time in oak"],"why":"Sunshine and warmth help grapes ripen. Changes in weather help explain why vintages can taste different.","name":"Wine service","needs":[]},
{"code":"intro16-134","tier":0,"q":"If I order a wine flight, what will you bring me?","a":"Several small pours to compare","options":["Several small pours to compare","One large pour in a decanter","A bottle split between two glasses","A single glass of a house blend"],"why":"A flight lets you taste several wines side by side. Each pour is smaller than a regular glass.","name":"Wine service","needs":[]},
{"code":"intro16-135","tier":0,"q":"This wine smells like ripe peaches but tastes dry. What makes it fruity?","a":"Its aromas and flavors","options":["Its aromas and flavors","Its sugar content","Its age","Its alcohol level"],"why":"A dry wine can smell and taste of fruit even when there’s very little sugar left.","name":"Wine service","needs":[]},
{"code":"intro16-136","tier":0,"q":"What gives my IPA most of its bitterness?","a":"Hops","options":["Hops","Barley malt","Brewer’s yeast","Wheat"],"why":"Hops give an IPA its bitter edge. They can also add aromas like citrus or pine.","name":"Beer & cider","needs":[],"drink":"beer"},
{"code":"intro16-137","tier":0,"q":"My beer tastes like toasted bread. Where does that flavor usually come from?","a":"Malt","options":["Malt","Hops","Yeast","Brewing water"],"why":"Heating the malt brings out flavors that range from fresh bread to toast and coffee.","name":"Beer & cider","needs":[],"drink":"beer"},
{"code":"intro16-140","tier":0,"q":"I’ve never had sake. Which grain do they use to brew it?","a":"Rice","options":["Rice","Barley","Wheat","Corn"],"why":"Brewers use rice to make sake. They turn its starch into sugars that yeast can ferment.","name":"Sake","needs":[],"drink":"sake"},
{"code":"intro16-143","tier":0,"q":"How do you turn wine into brandy?","a":"Distilling it","options":["Distilling it","Aging it in oak","Blending several wines","Fermenting it in the bottle"],"why":"Distillation concentrates the alcohol in wine. The resulting spirit is a grape brandy.","name":"Spirits","needs":[],"drink":"spirits"},
{"code":"intro16-144","tier":0,"q":"Which ingredient gives gin its piney smell?","a":"Juniper","options":["Juniper","Coriander","Cardamom","Lemon peel"],"why":"Juniper berries give gin its signature pine aroma. Citrus and spices can add other notes.","name":"Spirits","needs":[],"drink":"spirits"},
{"code":"intro16-145","tier":0,"q":"What plant do they use to make tequila?","a":"Blue agave","options":["Blue agave","Prickly pear cactus","Sugarcane","Yucca"],"why":"Tequila comes from blue Weber agave. The central part of the plant provides the sugars for fermentation.","name":"Spirits","needs":[],"drink":"spirits"},
{"code":"intro16-146","tier":0,"q":"Whiskey starts with grain. What do you ferment to make rum?","a":"Sugarcane juice or molasses","options":["Sugarcane juice or molasses","Malted barley or rye","Grape juice or wine","Pressed apples or cider"],"why":"Rum starts with sugarcane. Producers can use fresh cane juice or a sugarcane product like molasses.","name":"Spirits","needs":[],"drink":"spirits"},
{"code":"intro16-147","tier":0,"q":"Which grain makes up most of the mix in bourbon?","a":"Corn","options":["Corn","Rye","Barley","Wheat"],"why":"Corn makes up more than half the grain in bourbon, even in a high-rye bourbon.","name":"Spirits","needs":[],"drink":"spirits"},
{"code":"intro16-148","tier":0,"q":"I liked the Cognac we had after dinner. What kind of spirit is it?","a":"Grape brandy","options":["Grape brandy","Apple brandy","Aged rum","Malt whisky"],"why":"Cognac is a French brandy made by distilling grape wine and aging the spirit in oak.","name":"Spirits","needs":[],"drink":"spirits"},
{"name":"Reading a label","tier":0,"code":"medium-383","a":"From the grape variety","q":"How does a varietal wine get its name?","why":"A bottle labeled Merlot is named for the grape. It may also contain a small amount of another grape.","needs":[],"options":["From the grape variety","From the vineyard","From the growing region","From the winery’s founder"]},
{"name":"Tasting","tier":0,"code":"medium-414","q":"Why offer plain crackers between wines at a tasting?","a":"To clear lingering flavors","options":["To clear lingering flavors","To make the next wine taste sweeter","To emphasize the oak aromas","To increase the wine’s body"],"why":"A plain cracker and a sip of water can help clear the taste of the previous wine.","needs":[]},
{"code":"intro16-151","tier":0,"name":"Grapes and countries","q":"Where did the Chardonnay grape originally come from?","a":"France","options":["France","Italy","Spain","Germany"],"why":"Chardonnay originated in France. Today it grows in wine countries around the world.","needs":[]},
{"code":"intro16-152","tier":0,"name":"Grapes and countries","q":"I’d like to try a red made from Sangiovese. Which country is most famous for it?","a":"Italy","options":["Italy","Spain","France","Argentina"],"why":"Sangiovese is a classic Italian red grape. Its tart cherry flavors and lively acidity work well with tomato sauce.","needs":[]},
{"code":"intro16-153","tier":0,"name":"Grapes and countries","q":"Which country is best known for reds made from Tempranillo?","a":"Spain","options":["Spain","Portugal","Italy","Argentina"],"why":"Tempranillo is a signature red grape of Spain. You’ll often taste cherry or plum.","needs":[]},
{"code":"intro16-154","tier":0,"name":"Grapes and countries","q":"I know Sauvignon Blanc from New Zealand. Which country did the grape come from?","a":"France","options":["France","Spain","Italy","Austria"],"why":"Sauvignon Blanc originated in France. Its fresh herbal aromas are a useful clue when tasting it.","needs":[]},
{"code":"intro16-155","tier":0,"name":"Grapes and countries","q":"Which country gave us the red grape Pinotage?","a":"South Africa","options":["South Africa","Argentina","Australia","New Zealand"],"why":"Pinotage was first bred in South Africa by crossing Pinot Noir with Cinsaut.","needs":[]},
{"code":"intro16-156","tier":0,"name":"Wine basics","q":"I like Italian wines with just a little fizz. What word should I look for?","a":"Frizzante","options":["Frizzante","Spumante","Tranquillo","Passito"],"why":"Frizzante means lightly sparkling. Spumante has more fizz and tranquillo means still.","needs":[],"related":"italian-fizz"},
{"code":"intro16-157","tier":0,"name":"Wine basics","q":"At a blind tasting, what do you keep hidden until the end?","a":"The identity of each wine","options":["The identity of each wine","The size of the pours","The color of each wine","The order of the glasses"],"why":"The bottles stay hidden so you can judge the wine by what you see, smell and taste.","needs":[],"related":"rev-intro16-157"},
{"code":"intro16-158","tier":0,"name":"Wine basics","q":"Why does orange wine look amber?","a":"White grapes ferment with their skins","options":["White grapes ferment with their skins","Dark grapes are pressed right away","White wine is blended with rosé","White grapes are picked early"],"why":"Leaving white grape juice with its skins draws out color and tannin. That can give the wine a little grip.","needs":[],"related":"rev-intro16-158"},
{"code":"intro16-159","tier":0,"name":"Wine basics","q":"Why does my Champagne go flat faster if I leave the bottle open?","a":"Dissolved gas escapes","options":["Dissolved gas escapes","The yeast uses up the bubbles","The wine gains sugar","The wine loses acidity"],"why":"Pressure keeps carbon dioxide in the wine. A sparkling wine stopper helps keep the fizz once you open the bottle.","needs":[],"related":"intro16-107"},
{"code":"intro16-160","tier":0,"name":"Wine basics","q":"I see a corkage fee on the menu. What does it cover?","a":"Serving a bottle I brought in","options":["Serving a bottle I brought in","Replacing a damaged cork","Serving a second round of tastes","Decanting a bottle from the list"],"why":"Corkage is what a restaurant charges to serve a bottle you bring in. It’s worth asking about the policy before you go.","needs":[],"related":"rev-intro16-160"},
{"code":"intro16-161","tier":0,"name":"Wine basics","q":"Why do people store wine with a natural cork on its side?","a":"To help keep the cork moist","options":["To help keep the cork moist","To collect sediment at the base","To speed up aging","To lower the acidity"],"why":"Sideways storage keeps the wine in contact with a natural cork. It’s the traditional way to help keep the cork moist.","needs":[],"related":"rev-intro16-161"},
{"code":"intro16-162","tier":0,"name":"Wine basics","q":"I keep seeing “Domaine” on French wine labels. What does it mean?","a":"A wine estate","options":["A wine estate","A vineyard ranking","A vintage year","A grape variety"],"why":"Domaine means an estate. The name that follows usually tells you who made the wine.","needs":[],"related":"rev-intro16-162"},
{"code":"intro16-163","tier":0,"name":"Wine basics","q":"These reds are the same color. What’s the best way to tell which has more body?","a":"Compare their weight as I sip","options":["Compare their weight as I sip","Compare the color at the rim","Smell them for riper fruit","Look for a darker stain on the glass"],"why":"Color comes largely from the skins. Body is how heavy the wine feels in your mouth.","needs":[],"related":"hard-66"},
{"code":"intro16-164","tier":0,"name":"Wine basics","q":"If the pours are the same size, which wine gives me the least alcohol?","a":"11% ABV","options":["11% ABV","12.5% ABV","14% ABV","15% ABV"],"why":"For equal pours, a lower ABV means less alcohol in the glass. The size of the pour matters too.","needs":[],"related":"intro16-19"},
{"code":"intro16-165","tier":0,"name":"Wine service","q":"How much wine is in a standard bottle?","a":"750 mL","options":["750 mL","500 mL","700 mL","1,000 mL"],"why":"A standard bottle holds 750 mL, just over 25 US fluid ounces. The number of glasses depends on the pour.","needs":[]},
{"code":"intro16-166","tier":0,"name":"Wine service","q":"When you pour the first taste, who should be able to see the label?","a":"The guest who ordered","options":["The guest who ordered","The server","The guest across the table","The guest nearest the aisle"],"why":"Face the label toward the person who ordered the wine so they can confirm the bottle.","needs":[],"related":"rev-intro16-166"},
{"code":"intro16-167","tier":0,"name":"Wine service","q":"I want to smell the Champagne and keep the bubbles. Which glass gives me room for both?","a":"A tulip with a narrow rim","options":["A tulip with a narrow rim","A wide, shallow coupe","A slim, straight flute","A wide bowl with a flared rim"],"why":"A tulip has room for aromas above the wine. The narrower rim directs them toward your nose and helps keep the fizz.","needs":[],"related":"rev-intro16-167"},
{"code":"house-easy-red-bubbles","tier":0,"name":"Choosing a bottle","q":"I’d love to try a sparkling red wine. What would you recommend?","a":"Lambrusco","options":["Lambrusco","Prosecco Extra Dry","Cava","Moscato d’Asti"],"why":"Our Lambrusco is a dry red with bubbles. The other three wines here are white.","needs":[],"advice":true,"shared":["Lambrusco","Prosecco Extra Dry","Cava","Moscato d’Asti"]},
{"code":"house-easy-pink","tier":0,"name":"Choosing a bottle","q":"I’d like a still rosé with raspberry and a little spice. Which would you suggest?","a":"Tavel","options":["Tavel","Cuvée Rosé","Côtes de Provence","Pinot Noir, Alsace"],"why":"Our Tavel has raspberry and spice. The Côtes de Provence is paler and more citrusy. The Cuvée Rosé has bubbles.","needs":[],"advice":true,"shared":["Tavel","Cuvée Rosé","Côtes de Provence","Pinot Noir, Alsace"]},
{"code":"house-easy-white","tier":0,"name":"Choosing a bottle","q":"I want a dry white. Which German label actually says the wine is dry?","a":"Riesling Trocken","options":["Riesling Trocken","Late Harvest Riesling","Riesling Auslese","Eiswein"],"why":"Trocken means dry in German. Riesling can range from bone dry to very sweet, so that word helps.","needs":[],"advice":true,"shared":["Riesling Trocken","Late Harvest Riesling","Riesling Auslese","Eiswein"],"related":"intro16-87"},
{"code":"house-easy-red","tier":0,"name":"Choosing a bottle","q":"I love reds that smell of blackberries and black pepper. Which would you suggest?","a":"Syrah, Hawke’s Bay","options":["Syrah, Hawke’s Bay","Merlot, Long Island","Pinot Noir, Central Otago","Cabernet Sauvignon, Maipo"],"why":"Our Syrah has both dark fruit and pepper. The Merlot leans toward plum and the Pinot toward cherry.","needs":[],"advice":true,"shared":["Syrah, Hawke’s Bay","Merlot, Long Island","Pinot Noir, Central Otago","Cabernet Sauvignon, Maipo"],"related":"intro16-104"},
{"code":"house-easy-ice","tier":0,"name":"Choosing a bottle","q":"I heard about a dessert wine made from grapes picked while frozen. Which one can we try?","a":"Vidal Icewine","options":["Vidal Icewine","Late Harvest Riesling","Vin Santo","Ruby Port"],"why":"When the frozen grapes are pressed, much of the water stays behind as ice. The juice that runs off is very sweet.","needs":[],"advice":true,"shared":["Vidal Icewine","Late Harvest Riesling","Vin Santo","Ruby Port"],"related":"intro16-113"},
{"code":"house-easy-port","tier":0,"name":"Choosing a bottle","q":"I’d love a sweet red after dinner with lots of fresh berry flavor. Any suggestions?","a":"Ruby Port","options":["Ruby Port","20 Year Old Tawny Port","Malmsey Madeira","Vidal Icewine"],"why":"Ruby Port keeps its bright red color and fresh berry flavors. A long stay in wood gives the tawny more nutty flavors.","needs":[],"advice":true,"shared":["Ruby Port","20 Year Old Tawny Port","Malmsey Madeira","Vidal Icewine"],"related":"intro16-116"},
{"code":"house-easy-madeira","tier":0,"name":"Choosing a bottle","q":"I love toffee and raisins. Which after-dinner wine on your list has both flavors?","a":"Malmsey Madeira","options":["Malmsey Madeira","Sercial Madeira","Ruby Port","Fino Sherry"],"why":"Our Malmsey is rich and sweet with toffee and raisin notes. Sercial is a much drier style of Madeira.","needs":[],"advice":true,"shared":["Malmsey Madeira","Sercial Madeira","Ruby Port","Fino Sherry"],"related":"intro16-115"},
{"code":"house-easy-bubbles","tier":0,"name":"Choosing a bottle","q":"I’d like something sweet with a gentle fizz. Which wine would you suggest?","a":"Moscato d’Asti","options":["Moscato d’Asti","Champagne Brut","Extra Brut","Brut Nature"],"why":"Moscato d’Asti is sweet with a gentle fizz. The three Brut styles here are much drier.","needs":[],"advice":true,"shared":["Moscato d’Asti","Champagne Brut","Extra Brut","Brut Nature"],"related":"intro16-109"},
{"code":"house-easy-last","tier":0,"name":"Wine service","q":"I’m hosting and I’ve approved the wine. When do I get my full pour?","a":"After the other guests","options":["After the other guests","Before the other guests","After the first guest","Halfway around the table"],"why":"The host tastes first to check the wine. Once it’s approved, the server pours for the other guests and finishes with the host.","needs":[],"advice":true,"related":"intro16-8"},
{"code":"house-easy-refill","tier":0,"name":"Wine service","q":"I’m still enjoying my white. Can I also try a red with my next course?","a":"Bring a separate glass for the red","options":["Bring a separate glass for the red","Wait until the white is finished","Replace the white with the red","Take the white back to the bar"],"why":"A fresh glass lets you enjoy both wines. The server should ask before clearing a glass that still has wine in it.","needs":[],"advice":true},
];
;
/* medium.js */
// Question codes are permanent save IDs. Difficulty is set by tier.
const medium=[
{"code":"intro16-138","tier":1,"q":"This IPA lists 60 IBU. What does that number measure?","a":"Bitterness","options":["Bitterness","Alcohol by volume","Depth of color","Carbonation"],"why":"IBU stands for International Bitterness Units. A malty beer can taste less bitter than another beer with the same IBU.","name":"Beer & cider","needs":[],"related":"beer-ibu","drink":"beer","certified":true},
{"code":"intro16-141","tier":1,"q":"I’d like a chilled ginjo. What’s a good starting temperature for bringing out the fruit?","a":"Around 50°F (10°C)","options":["Around 50°F (10°C)","Around 35°F (2°C)","Around 65°F (18°C)","Around 86°F (30°C)"],"why":"A light chill keeps ginjo refreshing while letting you smell the fruit. Near freezing, those aromas can be hard to pick up.","name":"Sake","needs":[],"drink":"sake","certified":true},
{"code":"intro16-149","tier":1,"q":"Which vermouth goes in a classic Manhattan?","a":"Sweet vermouth","options":["Sweet vermouth","Dry vermouth","Equal parts sweet and dry","Blanc vermouth"],"why":"A classic Manhattan uses whiskey, sweet vermouth and bitters. A Perfect Manhattan splits the vermouth between sweet and dry.","name":"Cocktails","needs":[],"drink":"cocktails","certified":true},
{"code":"intro16-150","tier":1,"q":"What’s the cocktail with just white rum, lime and sugar, shaken and served up?","a":"Daiquiri","options":["Daiquiri","Gimlet","Hemingway Special","Mai Tai"],"why":"A Daiquiri balances rum with lime and sugar. The Hemingway Special also calls for grapefruit and maraschino.","name":"Cocktails","needs":[],"drink":"cocktails","certified":true,"shared":["Daiquiri","Gimlet","Hemingway Special","Mai Tai"],"advice":true},
{"code":"intro16-32","tier":1,"q":"Why does the grower count the buds left on each vine after pruning?","a":"To manage how many shoots can grow","options":["To manage how many shoots can grow","To measure the size of each bunch","To tell how far flowering has progressed","To estimate the size of each berry"],"why":"A bud can grow into a shoot. Leaving more buds generally gives the vine more potential shoots and fruit.","name":"In the vineyard","needs":[]},
{"code":"intro16-33","tier":1,"q":"We just missed budbreak. What would we have seen on the vines?","a":"New shoots emerging from buds","options":["New shoots emerging from buds","Tiny flowers opening","Small green grapes forming","Grapes starting to change color"],"why":"Budbreak marks the start of new growth in spring, before flowering.","name":"In the vineyard","needs":[]},
{"code":"intro16-34","tier":1,"q":"A frost hit just after budbreak. Which part of the vine was most at risk?","a":"The tender new shoots","options":["The tender new shoots","The roots in the soil","The woody trunk","The previous year’s canes"],"why":"Tender green shoots are especially vulnerable to frost. Losing those shoots can mean losing the crop they would have carried.","name":"In the vineyard","needs":[]},
{"code":"intro16-35","tier":1,"q":"We saw the vines in flower. What comes next if fruit set goes well?","a":"Tiny green berries form","options":["Tiny green berries form","The berries change color","The first leaves unfold","The shoots turn woody"],"why":"Fruit set is the step after flowering when the fertilized flowers develop into berries.","name":"In the vineyard","needs":[]},
{"code":"intro16-38","tier":1,"q":"Why cut healthy bunches off a vine that’s carrying a lot of fruit?","a":"To help the remaining grapes ripen","options":["To help the remaining grapes ripen","To slow sugar buildup in the fruit","To protect the grapes from sunburn","To encourage longer shoots for shade"],"why":"That’s a green harvest. With fewer bunches to support, an overloaded vine can ripen its remaining fruit more evenly.","name":"In the vineyard","needs":[]},
{"code":"intro16-40","tier":1,"q":"This vineyard is dry-farmed. How do the vines get through a dry summer?","a":"They draw on moisture in the soil","options":["They draw on moisture in the soil","They get occasional drip irrigation","They get water from overhead sprinklers","They’re irrigated only at night"],"why":"Dry farming relies on natural moisture. Rain stored in the soil can sustain vines long after the surface dries out.","name":"In the vineyard","needs":[]},
{"code":"intro16-45","tier":1,"q":"We’re visiting Mendoza in March. What are we most likely to see in the vineyards?","a":"The grape harvest","options":["The grape harvest","Winter pruning","Spring budbreak","Early flowering"],"why":"March is early autumn in Argentina, when many growers are picking grapes.","name":"In the vineyard","needs":[]},
{"code":"intro16-47","tier":1,"q":"I saw a crusher and a press at the winery. What does each one do?","a":"Crushing opens berries, pressing extracts juice","options":["Crushing opens berries, pressing extracts juice","Crushing removes stems, pressing opens berries","Crushing extracts juice, pressing removes stems","Crushing sorts berries, pressing cracks seeds"],"why":"Crushing breaks the skins. Pressing separates the liquid from the skins, seeds and other solids.","name":"In the cellar","needs":[]},
{"code":"intro16-48","tier":1,"q":"The winemaker gave us a taste of fresh must. What was in the glass?","a":"Grape juice, sometimes with skins and seeds","options":["Grape juice, sometimes with skins and seeds","Young wine straight from the fermenter","Wine drawn off the sediment","Juice concentrated by boiling"],"why":"Must is freshly crushed grape juice. Depending on how it’s handled, it can include pulp, skins and seeds.","name":"In the cellar","needs":[]},
{"code":"intro16-49","tier":1,"q":"How do you make white wine from dark-skinned grapes?","a":"Press gently and separate the juice early","options":["Press gently and separate the juice early","Ferment the juice on the skins","Soak the grapes before pressing","Press after fermenting whole berries"],"why":"Most dark grapes have pale juice. Separating it from the skins right away keeps the color light.","name":"In the cellar","needs":[]},
{"code":"intro16-50","tier":1,"q":"These reds came from the same fruit. Why might one have firmer tannins?","a":"Longer skin contact during fermentation","options":["Longer skin contact during fermentation","Gentler pressing of the grapes","Removing more seeds before fermentation","Draining the juice off the skins sooner"],"why":"The skins contain tannins. More time on the skins can give the wine a firmer grip on your gums.","name":"In the cellar","needs":[]},
{"code":"intro16-53","tier":1,"q":"The label says “aged on the lees.” What did the wine rest on?","a":"Spent yeast cells","options":["Spent yeast cells","Dried grape stems","Fresh grape skins","Toasted oak chips"],"why":"Lees include yeast left after fermentation. Contact can add texture and savory aromas.","name":"In the cellar","needs":[]},
{"code":"intro16-54","tier":1,"q":"I watched a winemaker rack a red. What was she doing?","a":"Moving wine off its sediment","options":["Moving wine off its sediment","Collecting sediment in the bottle neck","Topping up barrels after evaporation","Stirring yeast back into the wine"],"why":"Racking moves the clear wine to another container and leaves the sediment behind. Stirring the lees mixes them back in.","name":"In the cellar","needs":[]},
{"code":"intro16-56","tier":1,"q":"Why add sulfites to wine?","a":"To limit oxidation and spoilage","options":["To limit oxidation and spoilage","To raise acidity in very ripe grapes","To bind and remove cloudy particles","To help a second fermentation start"],"why":"Sulfur dioxide helps protect wine from oxygen and unwanted microbes. Fermentation also produces some sulfites.","name":"In the cellar","needs":[]},
{"code":"intro16-59","tier":1,"q":"This bottle says “unfined.” What step did the winemaker skip?","a":"Adding a substance to bind particles","options":["Adding a substance to bind particles","Passing the wine through a filter","Drawing clear wine off the sediment","Chilling the wine to form crystals"],"why":"Fining uses a substance that binds unwanted material so it can be removed. An unfined wine can still be filtered.","name":"In the cellar","needs":[]},
{"code":"intro16-88","tier":1,"q":"My Riesling says halbtrocken instead of trocken. How should I expect it to taste?","a":"Off-dry","options":["Off-dry","Fully dry","Medium-sweet","Richly sweet"],"why":"Halbtrocken means off-dry. A little sugar remains, though Riesling’s acidity can make the wine taste quite crisp.","name":"Grapes and countries","needs":[]},
{"code":"intro16-108","tier":1,"q":"Where does the second fermentation of a traditional-method sparkling wine take place?","a":"In the bottle you buy","options":["In the bottle you buy","In a sealed pressurized tank","In a barrel before bottling","In a large bottle used for several blends"],"why":"A second fermentation in the sealed bottle traps carbon dioxide. That’s where the bubbles come from.","name":"Sparkling & dessert wines","needs":[]},
{"code":"intro16-112","tier":1,"q":"Why do icewine producers press the grapes while they’re still frozen?","a":"To separate concentrated juice from ice","options":["To separate concentrated juice from ice","To squeeze out more juice per grape","To keep the sugar with the frozen pulp","To extract more color from the skins"],"why":"Much of the water stays in the press as ice. The small amount of juice that runs off is rich in sugar and flavor.","name":"Sparkling & dessert wines","needs":[]},
{"code":"intro16-114","tier":1,"q":"What do growers call Botrytis when it helps make a concentrated sweet wine?","a":"Noble rot","options":["Noble rot","Gray rot","Powdery mildew","Sour rot"],"why":"Under the right conditions Botrytis shrivels ripe grapes and concentrates their sugar. In wet weather it can spoil the crop.","name":"Sparkling & dessert wines","needs":[]},
{"code":"intro16-117","tier":1,"q":"How does a sweet Port keep so much of the grapes’ natural sugar?","a":"Add spirit partway through fermentation","options":["Add spirit partway through fermentation","Add spirit once the wine is dry","Age the wine longer in new oak","Restart fermentation in a sealed tank"],"why":"Grape spirit raises the alcohol enough to stop the yeast while there’s still grape sugar left.","name":"Sparkling & dessert wines","needs":[]},
{"code":"intro16-139","tier":1,"q":"How does a traditional lager ferment compared with a typical ale?","a":"Cooler, with bottom-fermenting yeast","options":["Cooler, with bottom-fermenting yeast","Cooler, with top-fermenting yeast","Warmer, with bottom-fermenting yeast","Warmer, with top-fermenting yeast"],"why":"Lagers traditionally use bottom-fermenting yeast at cooler temperatures. Most ales use top-fermenting yeast at warmer temperatures.","name":"Beer & cider","needs":[],"drink":"beer"},
{"code":"intro16-142","tier":1,"q":"I liked the cloudy sake we tried last time. Which label tells me to expect that texture?","a":"Nigori","options":["Nigori","Namazake","Genshu","Junmai"],"why":"Nigori gets its cloudy look from fine rice particles. Junmai tells you there’s no added distilled alcohol. It can be clear or cloudy.","name":"Sake","needs":[],"drink":"sake","certified":true,"shared":["Nigori","Namazake","Genshu","Junmai"],"advice":true},
{"code":"intro16-12","tier":1,"q":"We’re heading north from Oakville along the Napa Valley floor. Which appellation comes next?","a":"Rutherford","options":["Rutherford","Yountville","Calistoga","Oak Knoll District"],"why":"Rutherford lies just north of Oakville. Yountville is to the south, and Calistoga is farther up the valley.","name":"Wine regions","needs":[]},
{"code":"intro16-61","tier":1,"q":"Where in France would we go to visit Bordeaux?","a":"The southwest, near the Atlantic","options":["The southwest, near the Atlantic","The northeast, near Germany","The southeast, near the Mediterranean","The east, near Switzerland"],"why":"Bordeaux is in southwestern France, near the Atlantic coast.","name":"Wine regions","needs":[]},
{"code":"intro16-62","tier":1,"q":"I’d like a red blend in the Bordeaux style. Which two grapes are the classic starting point?","a":"Cabernet Sauvignon and Merlot","options":["Cabernet Sauvignon and Merlot","Cabernet Sauvignon and Shiraz","Merlot and Sangiovese","Grenache and Syrah"],"why":"Cabernet Sauvignon and Merlot are widely blended in Bordeaux. The proportions change with the site and producer.","name":"Wine regions","needs":[]},
{"code":"intro16-63","tier":1,"q":"I thought Bordeaux was all red. How much sweetness can I expect in a white Bordeaux?","a":"Anything from dry to very sweet","options":["Anything from dry to very sweet","Only dry wines","Only off-dry wines","Only sweet wines"],"why":"Pessac-Léognan makes dry whites. Sauternes gives you the sweet end of the range.","name":"Wine regions","needs":[]},
{"code":"intro16-64","tier":1,"q":"I see Bourgogne on the bottle. What’s the English name for that region?","a":"Burgundy","options":["Burgundy","Bordeaux","Beaujolais","The Loire Valley"],"why":"Bourgogne is the French name for Burgundy. It can also appear as a regional appellation on a bottle.","name":"Wine regions","needs":[]},
{"code":"intro16-65","tier":1,"q":"Which French region built its reputation for reds mainly on Pinot Noir?","a":"Burgundy","options":["Burgundy","Bordeaux","The Rhône Valley","The Loire Valley"],"why":"Pinot Noir is the classic red grape of Burgundy. Bordeaux is better known for Cabernet Sauvignon and Merlot.","name":"Wine regions","needs":[]},
{"code":"intro16-66","tier":1,"q":"I’d love another white Burgundy. Which grape is in most of them?","a":"Chardonnay","options":["Chardonnay","Aligoté","Sauvignon Blanc","Pinot Blanc"],"why":"Chardonnay is the principal grape behind white Burgundy, though the region grows other whites too.","name":"Wine regions","needs":[]},
{"code":"intro16-67","tier":1,"q":"Which French wine region includes Chablis?","a":"Burgundy","options":["Burgundy","Alsace","Bordeaux","The Rhône Valley"],"why":"Chablis is in northern Burgundy. The cool climate helps its Chardonnay keep that crisp acidity.","name":"Wine regions","needs":[]},
{"code":"intro16-68","tier":1,"q":"I’ve never tried Beaujolais. What style is it best known for?","a":"Light, fruity reds","options":["Light, fruity reds","Full-bodied, oaky reds","Crisp, citrusy whites","Pale, dry rosés"],"why":"Beaujolais is best known for fruity reds made from Gamay.","name":"Wine regions","needs":[]},
{"code":"intro16-69","tier":1,"q":"I loved that white Sancerre. Which grape should I look for on a New Zealand label?","a":"Sauvignon Blanc","options":["Sauvignon Blanc","Chardonnay","Pinot Gris","Gewürztraminer"],"why":"White Sancerre is Sauvignon Blanc. In New Zealand, Marlborough is a good place to start with the same grape.","name":"Wine regions","needs":[]},
{"code":"intro16-70","tier":1,"q":"We loved the pale rosé we had near Nice. Which French wine region were we in?","a":"Provence","options":["Provence","Languedoc","Roussillon","Corsica"],"why":"Provence is on the Mediterranean in southeastern France and is especially well known for pale rosé.","name":"Wine regions","needs":[]},
{"code":"intro16-71","tier":1,"q":"I like German Riesling. Which French region just across the Rhine is known for it too?","a":"Alsace","options":["Alsace","Lorraine","Jura","Savoie"],"why":"Alsace sits along the Rhine across from Germany and has a long tradition of Riesling.","name":"Wine regions","needs":[]},
{"code":"intro16-72","tier":1,"q":"Which style makes up most of the wine in Alsace?","a":"Still whites","options":["Still whites","Still reds","Still rosés","Sparkling whites"],"why":"Alsace focuses on whites, including Riesling, Pinot Gris and Gewürztraminer.","name":"Wine regions","needs":[]},
{"code":"intro16-74","tier":1,"q":"I’d love to try a classic French Syrah. Which river valley should I look for?","a":"The Rhône","options":["The Rhône","The Loire","The Garonne","The Dordogne"],"why":"Syrah leads the reds of the northern Rhône, including Hermitage and Côte-Rôtie.","name":"Wine regions","needs":[]},
{"code":"intro16-75","tier":1,"q":"Where in France is Châteauneuf-du-Pape?","a":"The southern Rhône","options":["The southern Rhône","The northern Rhône","The eastern Languedoc","The western Loire"],"why":"Châteauneuf-du-Pape is a southern Rhône appellation near Avignon.","name":"Wine regions","needs":[]},
{"code":"intro16-77","tier":1,"q":"We’re planning a trip to Barolo. Which Italian region should we head to?","a":"Piedmont","options":["Piedmont","Lombardy","Veneto","Tuscany"],"why":"Barolo comes from Piedmont in northwestern Italy.","name":"Wine regions","needs":[]},
{"code":"intro16-79","tier":1,"q":"Which region of Italy are we in if we’re touring Chianti?","a":"Tuscany","options":["Tuscany","Umbria","Marche","Emilia-Romagna"],"why":"Chianti is made in Tuscany, in central Italy.","name":"Wine regions","needs":[]},
{"code":"intro16-80","tier":1,"q":"I love Chianti Classico. Which grape gives it most of its character?","a":"Sangiovese","options":["Sangiovese","Nebbiolo","Barbera","Montepulciano"],"why":"Sangiovese is the main grape of Chianti Classico. Tart cherry and a savory finish are good clues.","name":"Wine regions","needs":[]},
{"code":"intro16-81","tier":1,"q":"My Pinot Grigio is from Alto Adige. Where in Italy is that?","a":"In the Alps near Austria","options":["In the Alps near Austria","In the Apennines near Florence","On the Adriatic coast near Ancona","In the hills around Naples"],"why":"Alto Adige lies in the Italian Alps near Austria.","name":"Wine regions","needs":[]},
{"code":"intro16-82","tier":1,"q":"Which Italian island is known for Cannonau?","a":"Sardinia","options":["Sardinia","Sicily","Elba","Pantelleria"],"why":"Cannonau is a signature red of Sardinia, the large Italian island south of Corsica.","name":"Wine regions","needs":[]},
{"code":"intro16-83","tier":1,"q":"I know red Rioja. What other colors of still wine does the region make?","a":"Both white and rosé","options":["Both white and rosé","White only","Rosé only","Neither white nor rosé"],"why":"Rioja also produces white wines, often based on Viura, and rosados.","name":"Wine regions","needs":[]},
{"code":"intro16-84","tier":1,"q":"Which grape usually leads the blend in a red Rioja?","a":"Tempranillo","options":["Tempranillo","Garnacha","Graciano","Mazuelo"],"why":"Tempranillo is the main red grape of Rioja. Garnacha, Graciano and Mazuelo can all be part of the blend.","name":"Wine regions","needs":[]},
{"code":"intro16-85","tier":1,"q":"Which Spanish region is home to the Albariño vineyards of Rías Baixas?","a":"Galicia","options":["Galicia","Catalonia","Castile and León","The Basque Country"],"why":"Galicia on the Atlantic coast is home to Rías Baixas and its Albariño.","name":"Wine regions","needs":[]},
{"code":"intro16-86","tier":1,"q":"The Douro flows into Portugal from Spain. What’s the river called on the Spanish side?","a":"The Duero","options":["The Duero","The Ebro","The Miño","The Tagus"],"why":"The river is called the Duero in Spain and the Douro in Portugal.","name":"Wine regions","needs":[]},
{"code":"intro16-92","tier":1,"q":"Which part of California is Paso Robles in?","a":"Central Coast","options":["Central Coast","North Coast","Sierra Foothills","Central Valley"],"why":"Paso Robles lies in San Luis Obispo County on California’s Central Coast.","name":"Wine regions","needs":[]},
{"code":"intro16-93","tier":1,"q":"What does the AVA on an American wine label tell me?","a":"Where the grapes grew","options":["Where the grapes grew","Where the wine was bottled","Where the winery is based","Where the wine was aged"],"why":"An American Viticultural Area is a defined grape-growing area.","name":"Wine regions","needs":[]},
{"code":"intro16-94","tier":1,"q":"Which Oregon valley is especially famous for Pinot Noir?","a":"Willamette Valley","options":["Willamette Valley","Rogue Valley","Umpqua Valley","Applegate Valley"],"why":"Oregon’s Willamette Valley has a cool climate well suited to Pinot Noir.","name":"Wine regions","needs":[]},
{"code":"intro16-95","tier":1,"q":"Which state is home to the Yakima Valley wine region?","a":"Washington","options":["Washington","Oregon","Idaho","California"],"why":"Yakima Valley is a winegrowing area in eastern Washington.","name":"Wine regions","needs":[]},
{"code":"intro16-96","tier":1,"q":"I had a Riesling from Seneca Lake. Which New York wine region is that part of?","a":"Finger Lakes","options":["Finger Lakes","North Fork of Long Island","Hudson River Region","Lake Erie"],"why":"The deep Finger Lakes moderate temperatures around vineyards known for Riesling.","name":"Wine regions","needs":[]},
{"code":"intro16-97","tier":1,"q":"We had a North Fork red at a wedding. Where in New York are those vineyards?","a":"Eastern Long Island","options":["Eastern Long Island","The Hudson Valley","The Finger Lakes","The Lake Erie shore"],"why":"Long Island splits into two forks at its eastern end. The North Fork has many vineyards.","name":"Wine regions","needs":[]},
{"code":"intro16-98","tier":1,"q":"My icewine says Niagara Peninsula. Which Canadian province is that in?","a":"Ontario","options":["Ontario","British Columbia","Quebec","Nova Scotia"],"why":"The Niagara Peninsula in Ontario is one of Canada’s main winegrowing areas.","name":"Wine regions","needs":[]},
{"code":"intro16-99","tier":1,"q":"This Mexican red comes from Valle de Guadalupe. Which state is that in?","a":"Baja California","options":["Baja California","Jalisco","Oaxaca","Querétaro"],"why":"The Valle de Guadalupe is near Ensenada in Baja California.","name":"Wine regions","needs":[]},
{"code":"intro16-100","tier":1,"q":"Mendoza is so dry. What supplies much of the water for its vineyards?","a":"Snowmelt from the Andes","options":["Snowmelt from the Andes","Rain from Atlantic summer storms","Fog rolling in from the Pacific","Winter rain stored in deep clay"],"why":"Mendoza sits in the rain shadow of the Andes. Rivers carry mountain snowmelt to the vineyards for irrigation.","name":"Wine regions","needs":[]},
{"code":"intro16-103","tier":1,"q":"Which South African city makes a good base for a short drive to Stellenbosch?","a":"Cape Town","options":["Cape Town","Johannesburg","Durban","Pretoria"],"why":"Stellenbosch is a short trip from Cape Town in South Africa’s Western Cape.","name":"Wine regions","needs":[]},
{"code":"intro16-105","tier":1,"q":"Which red grape made Central Otago famous in New Zealand?","a":"Pinot Noir","options":["Pinot Noir","Merlot","Syrah","Cabernet Sauvignon"],"why":"Central Otago’s cool vineyards are particularly suited to Pinot Noir.","name":"Wine regions","needs":[]},
{"code":"intro16-106","tier":1,"q":"What does the name Champagne guarantee about a French sparkling wine?","a":"It’s from Champagne and follows local rules","options":["It’s from Champagne and follows local rules","The grapes all come from a single harvest","Only Pinot Noir and Chardonnay were used","It spent three years aging on the lees"],"why":"The name identifies a specific region and production rules. Other French regions also make sparkling wine in the bottle.","name":"Sparkling & dessert wines","needs":[]},
{"code":"intro16-120","tier":1,"q":"If we visited the vineyards that gave Madeira its name, where would we be?","a":"On a Portuguese island","options":["On a Portuguese island","On a Spanish island","In a Portuguese river valley","In a Spanish coastal town"],"why":"Madeira is a fortified wine named for the Portuguese island where it’s made.","name":"Sparkling & dessert wines","needs":[]},
{"name":"In the vineyard","tier":1,"code":"medium-1","a":"Continental","q":"Hot summers and freezing winters, well inland. What kind of climate is that?","why":"Landlocked regions feel less of the ocean’s moderating influence.","needs":[],"options":["Continental","Maritime","Mediterranean","Tropical"]},
{"name":"In the vineyard","tier":1,"code":"medium-2","a":"Maritime","q":"The Atlantic keeps Bordeaux’s winters mild, and it rains year-round. What’s that climate called?","why":"The ocean moderates both winter cold and summer heat. Rain can fall in any season, including during harvest.","needs":[],"options":["Maritime","Continental","Mediterranean","Semi-arid"]},
{"name":"In the vineyard","tier":1,"code":"medium-3","a":"Mediterranean","q":"Napa gets most of its rain in the mild winter. Summers are dry. What kind of climate is that?","why":"Napa Valley has a Mediterranean climate. Winter rain helps replenish soil moisture before the dry summer.","needs":[],"options":["Mediterranean","Continental","Maritime","Monsoonal"]},
{"name":"In the vineyard","tier":1,"code":"medium-5","a":"The direction the slope faces","q":"When you say a vineyard has a good “aspect,” what are you describing?","why":"An east-facing vineyard gets the morning sun. One facing west gets more light later in the day.","needs":[],"options":["The direction the slope faces","The steepness of the slope","The height above sea level","The distance from the equator"]},
{"name":"In the vineyard","tier":1,"code":"medium-8","a":"The day’s high and low","q":"Our guide mentioned a big diurnal range. Which two temperatures was she comparing?","why":"A big diurnal range means a large swing between the warmest and coolest parts of the same day.","needs":[],"options":["The day’s high and low","The warmest and coldest months","The highs on two consecutive days","The averages at flowering and harvest"]},
{"name":"In the vineyard","tier":1,"code":"medium-9","a":"A south-facing slope","q":"In Burgundy, which way should a slope face to catch the most direct sun at noon?","why":"At Burgundy’s latitude, the midday sun is to the south. A slope facing that way catches its rays more directly.","needs":[],"options":["A south-facing slope","A north-facing slope","An east-facing slope","A west-facing slope"]},
{"name":"In the vineyard","tier":1,"code":"medium-13","a":"Mix warmer air down to the buds","q":"How do wind machines protect buds on a still, frosty night with warmer air above the vines?","why":"On still nights, cold air can settle around the vines. Fans mix it with warmer air from above to protect the buds.","needs":[],"options":["Mix warmer air down to the buds","Move cold air up from the valley","Keep dew from forming on the fruit","Cool the buds to delay spring growth"]},
{"name":"In the vineyard","tier":1,"code":"medium-17","a":"Grafting","q":"How did the grower get a Chardonnay vine to grow on American roots?","why":"A grower joins a Chardonnay shoot to a separate rootstock. The fruiting part keeps the identity of the grape.","needs":[],"options":["Grafting","Layering","Crossbreeding","Rooting a cutting"]},
{"name":"In the vineyard","tier":1,"code":"medium-18","a":"Winter pruning","q":"We saw workers cutting back last year’s canes in January in Bordeaux. What were they doing?","why":"Winter pruning determines how many buds remain to produce new shoots in spring.","needs":[],"options":["Winter pruning","Shoot thinning","Leaf pulling","Green harvesting"]},
{"name":"In the vineyard","tier":1,"code":"medium-20","a":"To let air circulate around the fruit","q":"The crew removed some leaves around the grapes after a wet spell. Why?","why":"Opening the canopy helps wet bunches dry faster. A green harvest removes whole bunches instead.","needs":[],"options":["To let air circulate around the fruit","To slow evaporation around the bunches","To shade the grapes from afternoon sun","To reduce the number of bunches"]},
{"name":"In the vineyard","tier":1,"code":"medium-21","a":"Phylloxera","q":"What pest nearly wiped out Europe’s vineyards by attacking the roots?","why":"The phylloxera crisis led to widespread use of resistant rootstocks, many derived from American grapevines.","needs":[],"options":["Phylloxera","Grape berry moth","Glassy-winged sharpshooter","Grape leafhopper"]},
{"name":"In the vineyard","tier":1,"code":"medium-22","a":"Misty mornings and dry afternoons","q":"In Sauternes, what weather helps noble rot develop without spoiling the grapes?","why":"Morning mist helps the fungus take hold. Dry afternoons let water escape through the grape skins and concentrate the juice.","needs":[],"options":["Misty mornings and dry afternoons","Steady rain and mild nights","Dry mornings and frosty nights","Hot days and dry winds"]},
{"name":"In the vineyard","tier":1,"code":"medium-26","a":"Biodynamics","q":"Which approach to farming uses compost preparations and manure buried in cow horns?","why":"Those preparations are a hallmark of biodynamics. Organic certification alone doesn’t require them.","needs":[],"options":["Biodynamics","Precision viticulture","Dry farming","Integrated pest management"]},
{"name":"In the vineyard","tier":1,"code":"medium-29","a":"Sugar concentration","q":"Our grower checked the grapes in degrees Brix. What was she estimating?","why":"Degrees Brix measure soluble solids. Sugar makes up most of those solids in ripe grape juice.","needs":[],"options":["Sugar concentration","Total acidity","Tannin concentration","Juice yield"]},
{"name":"In the vineyard","tier":1,"code":"medium-30","a":"It’s more acidic","q":"These wines have different pH readings. What does a lower pH tell me?","why":"A lower pH means greater acidity in the chemical sense. Sugar, total acidity and other factors affect how tart it tastes.","needs":[],"options":["It’s more acidic","It has less residual sugar","It has more tannin","It has less alcohol"]},
{"name":"In the cellar","tier":1,"code":"medium-34","a":"Malolactic conversion","q":"What softens the sharp, green apple acid in some Chardonnays?","why":"Bacteria convert sharper malic acid into softer lactic acid. This can make a Chardonnay feel rounder.","needs":[],"options":["Malolactic conversion","Alcoholic fermentation","Cold stabilization","Lees stirring"]},
{"name":"In the cellar","tier":1,"code":"medium-35","a":"Cold stabilization","q":"How could a winemaker keep those little tartrate crystals from forming in my chilled white?","why":"Chilling encourages tartrates to crystallize in the tank so the producer can remove them before bottling.","needs":[],"options":["Cold stabilization","Protein stabilization","Malolactic conversion","Sterile filtration"]},
{"name":"In the cellar","tier":1,"code":"medium-37","a":"Carbonic maceration","q":"In Beaujolais, what’s it called when intact grapes start fermenting in a tank filled with CO₂?","why":"Fermentation begins inside each berry during carbonic maceration. The reds can smell of banana or bright cherry.","needs":[],"options":["Carbonic maceration","Cold soaking","Extended maceration","Direct pressing"]},
{"name":"In the cellar","tier":1,"code":"medium-38","a":"Cold soaking","q":"They left the Pinot Noir juice on the skins at low temperature before fermentation. What’s that called?","why":"A cold soak gives juice time with skins before significant alcohol develops.","needs":[],"options":["Cold stabilization","Cold soaking","Carbonic maceration","Whole-bunch pressing"]},
{"name":"In the cellar","tier":1,"code":"medium-39","a":"Extended maceration","q":"This red stayed on the skins for weeks after fermentation. What’s that technique called?","why":"Extended skin contact after fermentation can change texture and tannin.","needs":[],"options":["Lees aging","Cold soaking","Extended maceration","Barrel fermentation"]},
{"name":"In the cellar","tier":1,"code":"medium-41","a":"Punching down","q":"I pushed the floating layer of grape skins back into the wine with a paddle. What was I doing?","why":"The floating skins form a cap. A punch-down wets the cap and helps extract color and tannin.","needs":[],"options":["Punching down","Pumping over","Topping up","Lees stirring"]},
{"name":"In the cellar","tier":1,"code":"medium-42","a":"Pumping over","q":"They sprayed wine from the bottom of the tank over the floating grape skins. What’s that called?","why":"In a pump-over, liquid circulates over the skins. In a punch-down, the skins get pushed into the liquid.","needs":[],"options":["Punching down","Pumping over","Racking","Pressing"]},
{"name":"In the cellar","tier":1,"code":"medium-43","a":"Topping up","q":"Some wine evaporates in barrel. What’s it called when the winemaker replaces that lost wine?","why":"Replacing lost volume reduces the air space above the wine.","needs":[],"options":["Racking","Blending","Topping up","Lees stirring"]},
{"name":"In the cellar","tier":1,"code":"medium-44","a":"Lees stirring","q":"The producer mentioned bâtonnage. What did she do to this Chardonnay?","why":"Stirring lees increases contact with yeast sediment and can build texture.","needs":[],"options":["Barrel fermentation","Malolactic conversion","Racking","Lees stirring"]},
{"name":"In the cellar","tier":1,"code":"medium-45","a":"Free-run juice","q":"What do you call the juice that drains from crushed grapes before the press goes to work?","why":"Free-run juice drains under gravity or the fruit’s own weight. Press juice comes from applying pressure.","needs":[],"options":["Free-run juice","First-press juice","Press fractions","Settled juice"]},
{"name":"In the cellar","tier":1,"code":"medium-47","a":"Pomace","q":"What do winemakers call the skins and seeds left in the press?","why":"Pomace is the solid grape residue left in the press. Lees settle out of the juice or wine.","needs":[],"options":["Pomace","Gross lees","Fine lees","Tartrate sediment"]},
{"name":"In the cellar","tier":1,"code":"medium-51","a":"Canopy","q":"What’s the name for the mass of leaves and shoots above the bunches?","why":"The canopy includes the vine’s leaves and shoots. How the grower manages it affects airflow and sun exposure around the bunches.","needs":[],"options":["Canopy","Trellis","Spur","Cordon"]},
{"name":"In the cellar","tier":1,"code":"medium-55","a":"Fired clay","q":"The winemaker aged this white in amphorae. What are they traditionally made of?","why":"An amphora is a pottery vessel. Winemakers can use it for fermentation or aging.","needs":[],"options":["Fired clay","Carved stone","Oak staves","Cast concrete"]},
{"name":"Bordeaux","tier":1,"code":"medium-57","a":"Cabernet Sauvignon","q":"I loved that Pauillac. Which grape usually leads the blend?","why":"Pauillac is a Left Bank appellation known for Cabernet-led blends.","needs":[],"options":["Cabernet Sauvignon","Merlot","Cabernet Franc","Petit Verdot"]},
{"name":"Bordeaux","tier":1,"code":"medium-58","a":"Merlot","q":"What’s usually the main grape in a Pomerol?","why":"Most Pomerol blends lean heavily on Merlot.","needs":[],"options":["Merlot","Cabernet Sauvignon","Cabernet Franc","Malbec"]},
{"name":"Bordeaux","tier":1,"code":"medium-59","a":"Sauvignon Blanc","q":"My white Bordeaux smells of gooseberries and cut grass. Which grape brings those aromas?","why":"Sauvignon Blanc is especially known for grassy, gooseberry-like aromas. Sémillon tends to bring more weight to the blend.","needs":[],"options":["Sauvignon Blanc","Sémillon","Muscadelle","Colombard"]},
{"name":"Bordeaux","tier":1,"code":"medium-60","a":"Sémillon","q":"I’d love a dry white made from the main grape in Sauternes. Which grape should I ask for?","why":"Sémillon usually leads the blend in Sauternes. Growers also use it to make dry wines, including white Graves.","needs":[],"options":["Sémillon","Sauvignon Blanc","Muscadelle","Sauvignon Gris"]},
{"name":"Bordeaux","tier":1,"code":"medium-64","a":"Entre-Deux-Mers","q":"We tasted between the Garonne and Dordogne rivers. What’s that part of Bordeaux called?","why":"Entre-Deux-Mers lies between the tidal reaches of those rivers. They meet downstream of Bordeaux.","needs":[],"options":["Entre-Deux-Mers","Fronsac","The Médoc","Graves"]},
{"name":"Bordeaux","tier":1,"code":"medium-65","a":"The Garonne","q":"Which river am I looking at from the waterfront in the city of Bordeaux?","why":"The Garonne flows through Bordeaux. Downstream it meets the Dordogne to form the Gironde estuary.","needs":[],"options":["The Garonne","The Dordogne","The Isle","The Lot"]},
{"name":"Bordeaux","tier":1,"code":"medium-66","a":"The Dordogne","q":"Which river would we cross going south from Saint-Émilion to Entre-Deux-Mers?","why":"The Dordogne runs south of Saint-Émilion and forms the northern boundary of Entre-Deux-Mers.","needs":[],"options":["The Dordogne","The Garonne","The Charente","The Isle"]},
{"name":"Bordeaux","tier":1,"code":"medium-67","a":"The Gironde","q":"Which estuary runs alongside the vineyards of Pauillac?","why":"The Gironde flows past the Médoc on its way to the Atlantic. The vineyards of Pauillac lie on its left bank.","needs":[],"options":["The Gironde","The Loire","The Adour","The Charente"]},
{"name":"Bordeaux","tier":1,"code":"medium-69","a":"The Médoc","q":"We visited Margaux and Saint-Julien. What’s the name of that peninsula?","why":"Both appellations lie on the Médoc peninsula, between the Gironde estuary and the Atlantic.","needs":[],"options":["The Médoc","Graves","Entre-Deux-Mers","The Libournais"]},
{"name":"Bordeaux","tier":1,"code":"medium-70","a":"Graves","q":"Which district just south of Bordeaux takes its name from the gravel in the vineyards?","why":"Graves takes its name from the gravel deposits on the left bank of the Garonne.","needs":[],"options":["Graves","The Médoc","Fronsac","Sauternes"]},
{"name":"Burgundy","tier":1,"code":"medium-73","a":"Chardonnay","q":"I love Chablis. Which grape should I look for if I want to try the California version?","why":"Chablis is white Burgundy made from Chardonnay. California growers work with the same variety in a range of styles.","needs":[],"options":["Chardonnay","Sauvignon Blanc","Chenin Blanc","Pinot Gris"]},
{"name":"Burgundy","tier":1,"code":"medium-74","a":"Pinot Noir","q":"What’s the main grape in a red Volnay from Burgundy?","why":"Volnay is a red wine appellation in Burgundy’s Côte de Beaune. Pinot Noir is its signature grape.","needs":[],"options":["Pinot Noir","Gamay","César","Pinot Meunier"]},
{"name":"Burgundy","tier":1,"code":"medium-76","a":"Aligoté","q":"I tried a Kir in Burgundy. Which local white grape is traditional for the wine?","why":"A traditional Kir uses tart, dry Bourgogne Aligoté to balance the sweetness of crème de cassis.","needs":[],"options":["Aligoté","Chardonnay","Sauvignon Blanc","Melon de Bourgogne"]},
{"name":"Burgundy","tier":1,"code":"medium-77","a":"Chablis","q":"Which of these wine areas is farthest north in Burgundy?","why":"Chablis lies in the Yonne, northwest of the Côte d’Or. The Côte Chalonnaise is even farther south.","needs":[],"options":["Chablis","Côte de Nuits","Côte de Beaune","Côte Chalonnaise"]},
{"name":"Burgundy","tier":1,"code":"medium-78","a":"Côte de Nuits","q":"Which part of Burgundy should we visit for Gevrey-Chambertin and Vosne-Romanée?","why":"Both villages sit in the Côte de Nuits, the northern half of the Côte d’Or.","needs":[],"options":["Côte de Nuits","Côte de Beaune","Côte Chalonnaise","Mâconnais"]},
{"name":"Burgundy","tier":1,"code":"medium-79","a":"Côte de Beaune","q":"I’d love to visit Meursault and Puligny-Montrachet. Where in Burgundy should I go?","why":"These Chardonnay villages lie in the southern half of the Côte d’Or.","needs":[],"options":["Côte de Beaune","Côte de Nuits","Chablis","Mâconnais"]},
{"name":"Burgundy","tier":1,"code":"medium-80","a":"Mâconnais","q":"Which part of Burgundy makes Pouilly-Fuissé?","why":"Pouilly-Fuissé is in southern Burgundy near Mâcon.","needs":[],"options":["Mâconnais","Côte Chalonnaise","Chablis","Côte de Beaune"]},
{"name":"Burgundy","tier":1,"code":"medium-82","a":"Chablis Premier Cru","q":"I usually buy village Chablis. Which label takes me up one level?","why":"Premier Cru sits between village Chablis and Grand Cru. Vieilles Vignes means old vines and doesn’t change the rank.","needs":[],"options":["Chablis Premier Cru","Petit Chablis","Chablis Grand Cru","Chablis Vieilles Vignes"]},
{"name":"Burgundy","tier":1,"code":"medium-87","a":"Beaujolais Nouveau","q":"Which young Gamay goes on sale on the third Thursday of November?","why":"Beaujolais Nouveau goes on sale on the third Thursday of November, just weeks after the harvest.","needs":[],"options":["Beaujolais Nouveau","Beaujolais Supérieur","Bourgogne Gamay","Coteaux Bourguignons"]},
{"name":"Burgundy","tier":1,"code":"medium-88","a":"Morgon","q":"I like Gamay. Which red on your list comes from a Beaujolais cru?","why":"Morgon is one of the ten Beaujolais crus. Its Gamay can have more body and structure than a young Beaujolais Nouveau.","needs":[],"options":["Morgon","Sancerre Rouge","Saint-Julien","Vinsobres"],"shared":["Morgon","Sancerre Rouge","Saint-Julien","Vinsobres"],"advice":true},
{"name":"Loire and Alsace","tier":1,"code":"medium-89","a":"Chenin Blanc","q":"My Vouvray was a little sweet. Which grape was I tasting?","why":"Chenin Blanc makes Vouvray in styles ranging from dry to richly sweet. Demi-sec is the off-dry style.","needs":[],"options":["Chenin Blanc","Melon de Bourgogne","Sauvignon Blanc","Chardonnay"]},
{"name":"Loire and Alsace","tier":1,"code":"medium-90","a":"Cabernet Franc","q":"I liked the leafy edge to that red Chinon. What’s the main grape?","why":"Cabernet Franc is the main red grape in Chinon. Its fresh herbal notes can remind you of leaves or green pepper.","needs":[],"options":["Cabernet Franc","Cabernet Sauvignon","Gamay","Pineau d’Aunis"]},
{"name":"Loire and Alsace","tier":1,"code":"medium-91","a":"Melon de Bourgogne","q":"I tried Muscadet near Nantes. Which grape makes it?","why":"Melon de Bourgogne, also called Melon Blanc, is the grape of Muscadet. Folle Blanche grows nearby in Gros Plant du Pays Nantais.","needs":[],"options":["Melon de Bourgogne","Chenin Blanc","Folle Blanche","Sauvignon Blanc"]},
{"name":"Loire and Alsace","tier":1,"code":"medium-93","a":"Pouilly-Fumé","q":"I mix up the Pouilly wines. Which one is Sauvignon Blanc?","why":"Pouilly-Fumé is Loire Sauvignon Blanc. Pouilly-sur-Loire uses Chasselas. The two Burgundian wines use Chardonnay.","needs":[],"options":["Pouilly-Fumé","Pouilly-Fuissé","Pouilly-sur-Loire","Pouilly-Vinzelles"]},
{"name":"Loire and Alsace","tier":1,"code":"medium-97","a":"Gewürztraminer","q":"That Alsace white smelled of roses and lychee. Which grape does that sound like?","why":"Gewürztraminer often smells of lychee, rose petals and spice. Muscat tends to smell more like fresh grapes.","needs":[],"options":["Gewürztraminer","Pinot Gris","Riesling","Muscat"]},
{"name":"Loire and Alsace","tier":1,"code":"medium-99","a":"Riesling","q":"My older Alsace white had sharp acidity, lime and a hint of petrol. Which grape fits best?","why":"Mature Riesling can develop a distinctive petrol aroma alongside citrus.","needs":[],"options":["Riesling","Gewürztraminer","Pinot Gris","Pinot Blanc"]},
{"name":"Loire and Alsace","tier":1,"code":"medium-100","a":"Pinot Noir","q":"I’ve only tried Alsace whites. What grape should I expect in an Alsace red?","why":"Pinot Noir is the red variety for still red Alsace AOC.","needs":[],"options":["Pinot Noir","Gamay","Cabernet Franc","Syrah"]},
{"name":"Loire and Alsace","tier":1,"code":"medium-101","a":"The Vosges","q":"Which mountains shelter the Alsace vineyards near Colmar from rain?","why":"The Vosges create a rain shadow on their eastern side.","needs":[],"options":["The Vosges","The Jura","The Alps","The Massif Central"]},
{"name":"Loire and Alsace","tier":1,"code":"medium-102","a":"The Rhine","q":"We followed the river between Alsace and Germany. Which one was it?","why":"Alsace’s vineyards lie between the Vosges and the Rhine.","needs":[],"options":["The Rhine","The Mosel","The Saar","The Neckar"]},
{"name":"Rhône","tier":1,"code":"medium-105","a":"Syrah","q":"I know white Hermitage can be a blend. Which grape gives red Hermitage its peppery edge?","why":"Syrah is the red grape of Hermitage. It can have a distinctive black pepper aroma.","needs":[],"options":["Syrah","Grenache","Mourvèdre","Carignan"]},
{"name":"Rhône","tier":1,"code":"medium-106","a":"Viognier","q":"I love the apricot aroma in Condrieu. Which grape gives it that character?","why":"Condrieu is made from aromatic Viognier.","needs":[],"options":["Viognier","Marsanne","Roussanne","Clairette"]},
{"name":"Rhône","tier":1,"code":"medium-107","a":"Grenache","q":"Which grape usually leads a red Gigondas blend?","why":"Grenache is central to classic southern Rhône reds.","needs":[],"options":["Grenache","Syrah","Mourvèdre","Cinsault"]},
{"name":"Rhône","tier":1,"code":"medium-108","a":"Mourvèdre","q":"We’re looking at a Rhône blend called GSM. What does the M stand for?","why":"GSM stands for Grenache, Syrah and Mourvèdre.","needs":[],"options":["Mourvèdre","Merlot","Malbec","Mondeuse"]},
{"name":"Rhône","tier":1,"code":"medium-109","a":"Côte-Rôtie","q":"Which northern Rhône red takes its name from the French for “roasted slope”?","why":"Côte-Rôtie takes its name from the steep, sunny slopes above the Rhône near Ampuis.","needs":[],"options":["Côte-Rôtie","Cornas","Saint-Joseph","Crozes-Hermitage"]},
{"name":"Rhône","tier":1,"code":"medium-111","a":"In Saint-Joseph","q":"We tasted Syrah above Tournon on the Rhône’s west bank. Which appellation were we in?","why":"The Tournon vineyards are part of Saint-Joseph on the west bank. Hermitage and Crozes-Hermitage are across the river.","needs":[],"options":["In Saint-Joseph","In Cornas","In Côte-Rôtie","In Crozes-Hermitage"]},
{"name":"Italy","tier":1,"code":"medium-113","a":"Nebbiolo","q":"Barolo and Barbaresco taste different to me. Which grape do they share?","why":"Both Piedmont appellations require Nebbiolo alone. The vineyards occupy different parts of the Langhe.","needs":[],"options":["Nebbiolo","Dolcetto","Grignolino","Barbera"]},
{"name":"Italy","tier":1,"code":"medium-114","a":"Cortese","q":"I enjoyed the Gavi we had in Piedmont. Which grape was in it?","why":"Cortese gives Gavi its crisp acidity. Arneis is another Piedmont white, especially associated with Roero.","needs":[],"options":["Cortese","Arneis","Erbaluce","Timorasso"]},
{"name":"Italy","tier":1,"code":"medium-116","a":"Barbera","q":"We tried a dry red in Asti with lively acidity and soft tannins. Which grape fits best?","why":"Barbera from Asti typically has lively acidity and gentler tannins than Nebbiolo.","needs":[],"options":["Barbera","Nebbiolo","Dolcetto","Brachetto"]},
{"name":"Italy","tier":1,"code":"medium-117","a":"Piedmont","q":"We’re staying in Alba to explore the Langhe vineyards. Which Italian region is that?","why":"Alba is a center for wine in the Langhe hills of Piedmont.","needs":[],"options":["Piedmont","Veneto","Lombardy","Emilia-Romagna"]},
{"name":"Italy","tier":1,"code":"medium-118","a":"Veneto","q":"Which region should we visit to taste both Valpolicella and Soave?","why":"Both are in Veneto, near Verona. Valpolicella is known for reds and Soave for whites.","needs":[],"options":["Friuli-Venezia Giulia","Veneto","Lombardy","Trentino-Alto Adige"]},
{"name":"Italy","tier":1,"code":"medium-120","a":"Emilia-Romagna","q":"Our Lambrusco came from Modena. Which Italian region is that?","why":"Modena is an important center of Lambrusco production in Emilia-Romagna.","needs":[],"options":["Tuscany","Veneto","Lombardy","Emilia-Romagna"]},
{"name":"Italy","tier":1,"code":"medium-121","a":"Corvina","q":"Which grape usually gives red Valpolicella its cherry flavor?","why":"Corvina usually leads the blend and brings cherry fruit. Rondinella and other local varieties play supporting roles.","needs":[],"options":["Corvina","Rondinella","Molinara","Oseleta"]},
{"name":"Italy","tier":1,"code":"medium-122","a":"Garganega","q":"What’s the main grape in the Soave I had near Verona?","why":"Garganega leads the blend in Soave. Trebbiano di Soave can play a supporting role.","needs":[],"options":["Garganega","Trebbiano di Soave","Chardonnay","Cortese"]},
{"name":"Italy","tier":1,"code":"medium-123","a":"Glera","q":"Which grape makes up most of a typical Prosecco?","why":"Glera is the main grape in Prosecco. Moscato Bianco is the grape behind the sweeter sparkling wines of Asti.","needs":[],"options":["Glera","Moscato Bianco","Garganega","Pinot Grigio"]},
{"name":"Italy","tier":1,"code":"medium-124","a":"Sangiovese","q":"I heard Brunello is a local name for a grape I know. Which one?","why":"Growers in Montalcino call Sangiovese Brunello. Brunello di Montalcino is made entirely from that grape.","needs":[],"options":["Sangiovese","Aglianico","Nebbiolo","Montepulciano"]},
{"name":"Italy","tier":1,"code":"medium-125","a":"Amarone della Valpolicella","q":"Near Verona we tried a big, dry red made from partially dried grapes. What was it?","why":"Amarone comes from partially dried grapes fermented to a dry or near-dry finish. Recioto retains much more sweetness.","needs":[],"options":["Amarone della Valpolicella","Recioto della Valpolicella","Valpolicella Ripasso","Valpolicella Classico"],"shared":["Amarone della Valpolicella","Recioto della Valpolicella","Valpolicella Ripasso","Valpolicella Classico"],"advice":true},
{"name":"Italy","tier":1,"code":"medium-127","a":"Valpolicella Ripasso","q":"Which Valpolicella gets a second fermentation on the skins left over from making Amarone?","why":"Ripasso gets a second fermentation on the grape skins left over from Amarone or Recioto production.","needs":[],"options":["Valpolicella Ripasso","Amarone della Valpolicella","Recioto della Valpolicella","Valpolicella Superiore"]},
{"name":"Italy","tier":1,"code":"medium-129","a":"Chianti Classico","q":"I remember a black rooster on the bottle. Which Tuscan red uses that symbol?","why":"The black rooster is the symbol of Chianti Classico.","needs":[],"options":["Chianti Classico","Brunello di Montalcino","Vino Nobile di Montepulciano","Bolgheri Rosso"]},
{"name":"Italy","tier":1,"code":"medium-131","a":"Vino Nobile di Montepulciano","q":"Which Sangiovese-based red is named for a Tuscan town, even though its name sounds like a grape from Abruzzo?","why":"The town gives Vino Nobile its name. Its leading grape is Sangiovese, locally called Prugnolo Gentile.","needs":[],"options":["Vino Nobile di Montepulciano","Montepulciano d’Abruzzo","Rosso di Montalcino","Morellino di Scansano"]},
{"name":"Italy","tier":1,"code":"medium-132","a":"Vernaccia","q":"What’s the grape behind the dry white that San Gimignano is famous for?","why":"San Gimignano is known for its towers and its local Vernaccia white.","needs":[],"options":["Vernaccia","Vermentino","Malvasia Bianca Lunga","Trebbiano Toscano"]},
{"name":"Italy","tier":1,"code":"medium-134","a":"Aglianico","q":"I’d like another bold red like Taurasi. What’s its main grape?","why":"Aglianico gives Taurasi its dark fruit, lively acidity and firm tannins. It grows in Campania in southern Italy.","needs":[],"options":["Aglianico","Montepulciano","Piedirosso","Negroamaro"]},
{"name":"Italy","tier":1,"code":"medium-135","a":"Nero d’Avola","q":"I tried a Sicilian red called Calabrese. What other name does that grape go by?","why":"Calabrese is another name for Nero d’Avola. Despite that name, the grape is closely associated with Sicily.","needs":[],"options":["Nero d’Avola","Nerello Mascalese","Frappato","Perricone"]},
{"name":"Italy","tier":1,"code":"medium-136","a":"Vermentino","q":"Which white grape is Gallura in northern Sardinia known for?","why":"Vermentino di Gallura is the white wine appellation of northeastern Sardinia.","needs":[],"options":["Vermentino","Vernaccia","Nuragus","Malvasia"]},
{"name":"Italy","tier":1,"code":"medium-137","a":"Classico","q":"Which word on a Chianti label points to the historic area between Florence and Siena?","why":"Chianti Classico covers the historic area between Florence and Siena. It has its own appellation and production rules.","needs":[],"options":["Classico","Riserva","Superiore","Annata"]},
{"name":"Italy","tier":1,"code":"medium-138","a":"Riserva","q":"Which word on a Chianti Classico label tells me it aged longer than the basic release requires?","why":"Riserva calls for longer aging. Vigna refers to a vineyard, and Classico identifies the historic growing area.","needs":[],"options":["Riserva","Annata","Classico","Vigna"]},
{"name":"Spain and Portugal","tier":1,"code":"medium-141","a":"Tempranillo","q":"A grower in Ribera del Duero called his grape Tinto Fino. What name would I know it by?","why":"Tinto Fino and Tinta del País are local names for Tempranillo, the foundation of red Ribera del Duero.","needs":[],"options":["Tempranillo","Garnacha","Monastrell","Mencía"]},
{"name":"Spain and Portugal","tier":1,"code":"medium-142","a":"Albariño","q":"Which white grape dominates the vineyards of Rías Baixas?","why":"Albariño dominates the vineyards of this coastal appellation. Loureira and Treixadura also grow there and can appear in blends.","needs":[],"options":["Albariño","Loureira","Treixadura","Godello"]},
{"name":"Spain and Portugal","tier":1,"code":"medium-143","a":"Garnacha","q":"I love Grenache from France. What’s the same grape called in Spain?","why":"Garnacha Tinta is Spain’s name for Grenache Noir. Monastrell is known as Mourvèdre in France.","needs":[],"options":["Garnacha","Monastrell","Mazuelo","Graciano"]},
{"name":"Spain and Portugal","tier":1,"code":"medium-144","a":"Viura","q":"I usually drink red Rioja. Which grape should I expect in a traditional white Rioja?","why":"Viura, also called Macabeo, is Rioja’s most widely planted white variety. Other local white grapes can join it in a blend.","needs":[],"options":["Viura","Garnacha Blanca","Malvasía","Tempranillo Blanco"]},
{"name":"Spain and Portugal","tier":1,"code":"medium-145","a":"The Ebro","q":"We crossed a river in Logroño on our Rioja trip. Which river was it?","why":"The Ebro runs through Rioja and past Logroño. The Duero flows through another famous red wine region, Ribera del Duero.","needs":[],"options":["The Ebro","The Duero","The Tagus","The Guadalquivir"]},
{"name":"Spain and Portugal","tier":1,"code":"medium-149","a":"Gran Reserva","q":"Which of these red Rioja labels calls for the longest aging before release?","why":"Gran Reserva comes after Crianza and Reserva in Rioja’s aging categories. These terms describe aging, not sweetness.","needs":[],"options":["Gran Reserva","Reserva","Crianza","Genérico"]},
{"name":"Spain and Portugal","tier":1,"code":"medium-153","a":"Alvarinho","q":"I like Galician Albariño. What’s the grape called across the border in Portugal?","why":"Portuguese growers call the grape Alvarinho. It’s especially associated with the north of Vinho Verde.","needs":[],"options":["Alvarinho","Arinto","Avesso","Azal"]},
{"name":"Spain and Portugal","tier":1,"code":"medium-154","a":"Touriga Nacional","q":"I love the violet scent in Port. Which grape is known for bringing that to dry Douro reds too?","why":"Touriga Nacional brings deep color, floral aromas and firm tannins to both Port and dry reds from the Douro and Dão.","needs":[],"options":["Touriga Nacional","Aragonez","Baga","Trincadeira"]},
{"name":"Spain and Portugal","tier":1,"code":"medium-155","a":"Sercial Madeira","q":"I’d like the driest of these four traditional Madeiras. Which would you suggest?","why":"Sercial is the traditional dry style. Verdelho follows it on the sweeter side, then Bual and Malmsey.","needs":[],"options":["Sercial Madeira","Verdelho Madeira","Bual Madeira","Malmsey Madeira"],"shared":["Sercial Madeira","Verdelho Madeira","Bual Madeira","Malmsey Madeira"],"advice":true},
{"name":"Spain and Portugal","tier":1,"code":"medium-157","a":"Vinho Verde","q":"We had a light white with a hint of spritz in northwest Portugal. Which region fits?","why":"Vinho Verde in northwest Portugal is known for fresh whites, some with a gentle spritz. The region also makes still wines.","needs":[],"options":["Vinho Verde","Douro","Dão","Bairrada"]},
{"name":"Spain and Portugal","tier":1,"code":"medium-158","a":"Douro","q":"Where can I visit the steep terraces that grow grapes for Port?","why":"The grapes for Port grow in the Douro’s demarcated vineyards, many on steep terraced slopes above the river.","needs":[],"options":["Douro","Dão","Bairrada","Alentejo"]},
{"name":"Germany and Central Europe","tier":1,"code":"medium-161","a":"Kabinett","q":"What’s one step below Spätlese on Germany’s scale of grape ripeness at harvest?","why":"Kabinett comes just below Spätlese in the scale of grape ripeness at harvest. Both can come in different levels of sweetness.","needs":[],"options":["Kabinett","Auslese","Beerenauslese","Eiswein"]},
{"name":"Germany and Central Europe","tier":1,"code":"medium-162","a":"Spätlese","q":"Which German label term means “late harvest”?","why":"Spätlese translates as late harvest. It can be fermented dry.","needs":[],"options":["Kabinett","Spätlese","Auslese","Eiswein"]},
{"name":"Germany and Central Europe","tier":1,"code":"medium-163","a":"Auslese","q":"A German grower picked out especially ripe bunches for this Riesling. Which term means “selected harvest”?","why":"Auslese means selected harvest. Beerenauslese goes a step further by selecting individual berries.","needs":[],"options":["Auslese","Spätlese","Beerenauslese","Trockenbeerenauslese"]},
{"name":"Germany and Central Europe","tier":1,"code":"medium-164","a":"Eiswein","q":"Which German wine is made from grapes that freeze naturally on the vine?","why":"Eiswein grapes are picked and pressed frozen. Much of the water stays behind as ice.","needs":[],"options":["Late Harvest Riesling","Riesling Auslese","Beerenauslese","Eiswein"],"shared":["Late Harvest Riesling","Riesling Auslese","Beerenauslese","Eiswein"]},
{"name":"Germany and Central Europe","tier":1,"code":"medium-165","a":"Spätburgunder","q":"I’d like a German Pinot Noir. What name should I look for?","why":"Spätburgunder is the usual German name for Pinot Noir. Frühburgunder is a distinct, earlier-ripening variant.","needs":[],"options":["Spätburgunder","Grauburgunder","Weissburgunder","Frühburgunder"]},
{"name":"Germany and Central Europe","tier":1,"code":"medium-166","a":"Grauburgunder","q":"What’s the usual German name for Pinot Gris?","why":"Grau means gray, just like gris in French. Grauburgunder is Pinot Gris, while Weissburgunder is Pinot Blanc.","needs":[],"options":["Grauburgunder","Spätburgunder","Weissburgunder","Silvaner"]},
{"name":"Germany and Central Europe","tier":1,"code":"medium-169","a":"The Mosel","q":"Which river winds past those steep Riesling vineyards at Bernkastel?","why":"Bernkastel is a major wine town on the Mosel.","needs":[],"options":["The Mosel","The Rhine","The Saar","The Nahe"]},
{"name":"Germany and Central Europe","tier":1,"code":"medium-170","a":"The Rhine","q":"Our boat passed Rüdesheim in the Rheingau. Which river were we on?","why":"The Rhine turns west along the Rheingau.","needs":[],"options":["The Rhine","The Mosel","The Nahe","The Ahr"]},
{"name":"Germany and Central Europe","tier":1,"code":"medium-171","a":"The Danube","q":"Which river flows past the terraced vineyards of the Wachau?","why":"The Wachau follows the Danube west of Vienna.","needs":[],"options":["The Danube","The Inn","The Mur","The Drava"]},
{"name":"Germany and Central Europe","tier":1,"code":"medium-173","a":"Grüner Veltliner","q":"I loved that Austrian white with citrus and a little white pepper. Which grape is known for that?","why":"Grüner Veltliner often shows citrus and a savory white pepper note, particularly in Austria’s Weinviertel.","needs":[],"options":["Grüner Veltliner","Weissburgunder","Welschriesling","Riesling"]},
{"name":"Germany and Central Europe","tier":1,"code":"medium-174","a":"Furmint","q":"I’d love to try the main grape in Tokaji Aszú as a dry white. Which one should I ask for?","why":"Furmint is the leading grape in Tokaj. It retains enough acidity for both dry and intensely sweet styles.","needs":[],"options":["Furmint","Hárslevelű","Sárga Muskotály","Olaszrizling"]},
{"name":"Germany and Central Europe","tier":1,"code":"medium-175","a":"Blaufränkisch","q":"What do Austrian growers call the grape I know as Lemberger in Germany?","why":"Austrian Blaufränkisch is the grape called Lemberger in Germany. Look for dark fruit, spice and lively acidity.","needs":[],"options":["Blaufränkisch","Zweigelt","St. Laurent","Spätburgunder"]},
{"name":"United States","tier":1,"code":"medium-178","a":"Russian River Valley","q":"We tasted Pinot near Guerneville in thick morning fog. Which Sonoma appellation were we in?","why":"Guerneville sits along the Russian River. Marine fog travels inland through the valley, helping Pinot Noir ripen slowly.","needs":[],"options":["Russian River Valley","Dry Creek Valley","Alexander Valley","Knights Valley"]},
{"name":"United States","tier":1,"code":"medium-179","a":"Carneros","q":"Which cool Pinot Noir region straddles Napa and Sonoma just north of the bay?","why":"Los Carneros straddles Napa and Sonoma counties. Petaluma Gap also spans two counties, but its vineyards lie in Sonoma and Marin.","needs":[],"options":["Carneros","Petaluma Gap","Bennett Valley","Oak Knoll District"]},
{"name":"United States","tier":1,"code":"medium-182","a":"Sonoma County","q":"Which California county includes both Alexander Valley and Dry Creek Valley?","why":"Alexander Valley and Dry Creek Valley are in northern Sonoma County, close to the town of Healdsburg.","needs":[],"options":["Sonoma County","Napa County","Mendocino County","Lake County"]},
{"name":"United States","tier":1,"code":"medium-183","a":"Santa Barbara County","q":"Which California county has vineyards in both Santa Maria Valley and Santa Ynez Valley?","why":"Both valleys have vineyards in Santa Barbara County. Santa Maria Valley also extends into neighboring San Luis Obispo County.","needs":[],"options":["Santa Barbara County","San Luis Obispo County","Santa Cruz County","Monterey County"]},
{"name":"United States","tier":1,"code":"medium-184","a":"Monterey County","q":"Which county should I visit to taste Pinot Noir in the Santa Lucia Highlands?","why":"The Santa Lucia Highlands overlook the Salinas Valley in Monterey County.","needs":[],"options":["Monterey County","San Luis Obispo County","Santa Cruz County","Sonoma County"]},
{"name":"United States","tier":1,"code":"medium-185","a":"Cabernet Sauvignon","q":"I’d like a Napa red with blackcurrant, cedar and firm tannins. Which grape fits best?","why":"Napa Cabernet often combines blackcurrant with firm tannins and cedar notes from oak aging.","needs":[],"options":["Cabernet Sauvignon","Zinfandel","Merlot","Petite Sirah"]},
{"name":"United States","tier":1,"code":"medium-186","a":"Zinfandel","q":"I loved an old-vine red from Dry Creek Valley with brambly fruit. Which grape is the area known for?","why":"Dry Creek Valley is especially known for old-vine Zinfandel with ripe bramble fruit. Petite Sirah sometimes grows in the same blocks.","needs":[],"options":["Zinfandel","Cabernet Sauvignon","Petite Sirah","Syrah"]},
{"name":"United States","tier":1,"code":"medium-187","a":"Chardonnay","q":"I’d like a rich California white with pineapple and a touch of vanilla. Which grape fits best?","why":"Warm-site Chardonnay can show ripe pineapple. Oak aging often adds vanilla and spice to the fuller-bodied California style.","needs":[],"options":["Chardonnay","Sauvignon Blanc","Viognier","Chenin Blanc"]},
{"name":"United States","tier":1,"code":"medium-190","a":"San Pablo Bay","q":"Which bay helps keep the Pinot Noir vineyards of Carneros cool?","why":"Breezes and fog from San Pablo Bay keep Carneros cool, slowing ripening and helping the grapes retain acidity.","needs":[],"options":["San Pablo Bay","Monterey Bay","Tomales Bay","Bodega Bay"]},
{"name":"United States","tier":1,"code":"medium-193","a":"Willamette Valley","q":"My Pinot says Dundee Hills. Which larger Oregon wine region is that part of?","why":"Dundee Hills is a smaller appellation within Oregon’s Willamette Valley.","needs":[],"options":["Willamette Valley","Rogue Valley","Umpqua Valley","Columbia Valley"]},
{"name":"United States","tier":1,"code":"medium-194","a":"Columbia Valley","q":"Which wine region covers much of eastern Washington and stretches into Oregon?","why":"Columbia Valley covers much of eastern Washington. Walla Walla Valley also crosses the state line but is much smaller.","needs":[],"options":["Columbia Valley","Walla Walla Valley","Columbia Gorge","Yakima Valley"]},
{"name":"United States","tier":1,"code":"medium-196","a":"Yakima Valley","q":"Red Mountain and Rattlesnake Hills are both in Columbia Valley. Which smaller AVA includes both?","why":"Both sit inside Yakima Valley, which is itself part of the much larger Columbia Valley.","needs":[],"options":["Yakima Valley","Columbia Gorge","Horse Heaven Hills","Walla Walla Valley"]},
{"name":"United States","tier":1,"code":"medium-197","a":"The Cascades","q":"Which mountains keep much of the Pacific rain out of eastern Washington?","why":"The Cascades create a rain shadow to the east.","needs":[],"options":["The Cascades","The Olympic Mountains","The Coast Range","The Blue Mountains"]},
{"name":"The Americas","tier":1,"code":"medium-201","a":"Vidal","q":"My Ontario icewine came from a thick-skinned white hybrid. Which grape fits best?","why":"Vidal is a hybrid whose thick skins help the grapes withstand a long wait for winter picking.","needs":[],"options":["Vidal","Seyval Blanc","Vignoles","Traminette"]},
{"name":"The Americas","tier":1,"code":"medium-203","a":"Cabernet Franc","q":"That red icewine from Ontario tasted like strawberries. Which grape is a classic choice there?","why":"Cabernet Franc is a classic choice for Ontario’s red icewines, often giving vivid strawberry and raspberry flavors.","needs":[],"options":["Cabernet Franc","Merlot","Pinot Noir","Gamay"]},
{"name":"The Americas","tier":1,"code":"medium-205","a":"British Columbia","q":"We loved the wines around Kelowna. Which province is the Okanagan Valley in?","why":"Kelowna sits on Okanagan Lake in the interior of British Columbia. Vineyards line both sides of the lake.","needs":[],"options":["Ontario","British Columbia","New Brunswick","Quebec"]},
{"name":"The Americas","tier":1,"code":"medium-206","a":"Ontario","q":"My Pinot Noir says Prince Edward County. Which Canadian province grew the grapes?","why":"Prince Edward County is on the north shore of Lake Ontario, a long way from Prince Edward Island.","needs":[],"options":["Ontario","British Columbia","Prince Edward Island","Quebec"]},
{"name":"The Americas","tier":1,"code":"medium-209","a":"Torrontés","q":"We had a dry white in Salta that smelled of jasmine and fresh grapes. Which variety fits?","why":"Torrontés is especially associated with Salta’s Cafayate Valley. Its floral, grapey aroma can be intense even in a dry wine.","needs":[],"options":["Torrontés","Viognier","Chardonnay","Sauvignon Blanc"]},
{"name":"The Americas","tier":1,"code":"medium-211","a":"Carménère","q":"Which red grape did growers in Chile mistake for Merlot for years?","why":"In the 1990s, specialists identified Carménère growing among vines that Chilean growers had long called Merlot.","needs":[],"options":["Carménère","Cabernet Franc","Malbec","Cabernet Sauvignon"]},
{"name":"The Americas","tier":1,"code":"medium-212","a":"Cabernet Sauvignon","q":"My Maipo red had firm tannins and lots of blackcurrant. Which grape is that valley famous for?","why":"The upper Maipo, including Puente Alto, is known for structured Cabernet Sauvignon.","needs":[],"options":["Cabernet Sauvignon","Malbec","Carménère","Pinot Noir"]},
{"name":"The Americas","tier":1,"code":"medium-213","a":"Casablanca Valley","q":"We stopped for Chardonnay between Santiago and Valparaíso. Which cool valley were we crossing?","why":"Casablanca lies along the route to Valparaíso. Pacific influence helps Chardonnay and Sauvignon Blanc retain freshness.","needs":[],"options":["Casablanca Valley","Maipo Valley","Colchagua Valley","Limarí Valley"]},
{"name":"The Americas","tier":1,"code":"medium-216","a":"Mendoza","q":"We want to visit Luján de Cuyo and the Uco Valley. Which Argentine province are they in?","why":"Both wine areas lie in Mendoza province, near the Andes in western Argentina.","needs":[],"options":["Mendoza","Salta","San Juan","La Rioja"]},
{"name":"Southern Hemisphere","tier":1,"code":"medium-217","a":"Chenin Blanc","q":"I saw Steen on an old South African wine label. What’s the grape called today?","why":"Steen is the local historical name for Chenin Blanc.","needs":[],"options":["Chenin Blanc","Chardonnay","Sémillon","Sauvignon Blanc"]},
{"name":"Southern Hemisphere","tier":1,"code":"medium-218","a":"Pinotage","q":"Which South African red grape came from crossing Pinot Noir and Cinsault?","why":"Pinotage takes part of its name from Hermitage, an old local name for Cinsault.","needs":[],"options":["Pinotage","Cabernet Franc","Carménère","Shiraz"]},
{"name":"Southern Hemisphere","tier":1,"code":"medium-220","a":"Sémillon","q":"Which Hunter Valley white develops a toasty aroma in bottle even without oak?","why":"Hunter Valley Sémillon often starts out light and citrusy. Years in bottle can bring honey and toast even when the wine never saw oak.","needs":[],"options":["Sémillon","Chardonnay","Verdelho","Riesling"]},
{"name":"Southern Hemisphere","tier":1,"code":"medium-222","a":"Marlborough","q":"We’re staying near Blenheim on New Zealand’s South Island. Which wine region are we in?","why":"Blenheim is in Marlborough, the region at the top of the South Island known for Sauvignon Blanc.","needs":[],"options":["Marlborough","Nelson","North Canterbury","Central Otago"]},
{"name":"Southern Hemisphere","tier":1,"code":"medium-223","a":"Hawke’s Bay","q":"We tasted wine near Napier on New Zealand’s North Island. Which region was that?","why":"Napier and Hastings are the main cities of Hawke’s Bay, on the east coast of the North Island.","needs":[],"options":["Hawke’s Bay","Gisborne","Martinborough","Northland"]},
{"name":"Southern Hemisphere","tier":1,"code":"medium-224","a":"Central Otago","q":"I loved a local Pinot Noir near Queenstown. Which New Zealand region should I look for?","why":"Queenstown is a gateway to Central Otago. This inland South Island region is famous for Pinot Noir.","needs":[],"options":["Central Otago","Marlborough","North Canterbury","Wairarapa"]},
{"name":"Southern Hemisphere","tier":1,"code":"medium-226","a":"Western Australia","q":"Which Australian state would we visit to taste in Margaret River?","why":"Margaret River lies south of Perth in Western Australia.","needs":[],"options":["South Australia","Western Australia","Victoria","New South Wales"]},
{"name":"Southern Hemisphere","tier":1,"code":"medium-229","a":"Riesling","q":"I like dry whites with that intense lime flavor from Clare Valley. Which grape should I look for?","why":"Clare Valley in South Australia is famous for dry Riesling with bright acidity and lime aromas.","needs":[],"options":["Riesling","Chardonnay","Sémillon","Sauvignon Blanc"]},
{"name":"Southern Hemisphere","tier":1,"code":"medium-231","a":"Cabernet Sauvignon","q":"Which grape is Coonawarra known for turning into reds with blackcurrant and a hint of mint?","why":"Coonawarra is renowned for Cabernet with cassis and sometimes mint aromas.","needs":[],"options":["Cabernet Sauvignon","Shiraz","Pinot Noir","Grenache"]},
{"name":"Southern Hemisphere","tier":1,"code":"medium-232","a":"Muscat","q":"Our Rutherglen fortified wine smelled of raisins, roses and grapes. Which grape fits best?","why":"Rutherglen Muscat uses a dark-skinned form of Muscat à Petits Grains. Muscadelle makes the local fortified style called Topaque.","needs":[],"options":["Muscat","Muscadelle","Sémillon","Riesling"]},
{"name":"Sparkling wine","tier":1,"code":"medium-234","a":"The tank method","q":"How does most sparkling Prosecco get its bubbles?","why":"Most Prosecco gets its bubbles from a second fermentation in a sealed tank. You may hear it called the Charmat method.","needs":[],"options":["The tank method","The traditional method","The ancestral method","The transfer method"]},
{"name":"Sparkling wine","tier":1,"code":"medium-235","a":"The ancestral method","q":"Our pét-nat went into the bottle before its first fermentation ended. Which method is that?","why":"In the ancestral method, the wine finishes its first fermentation in bottle. The trapped carbon dioxide gives it bubbles.","needs":[],"options":["The ancestral method","The traditional method","The tank method","Direct carbonation"]},
{"name":"Sparkling wine","tier":1,"code":"medium-237","a":"Tirage","q":"Which step starts Champagne’s second fermentation by bottling the wine with yeast and sugar?","why":"At tirage, the producer bottles the blend with yeast and sugar. Fermentation traps carbon dioxide in the sealed bottle.","needs":[],"options":["Tirage","Assemblage","Disgorgement","Dosage"]},
{"name":"Sparkling wine","tier":1,"code":"medium-238","a":"Riddling","q":"I watched them gradually turn and tilt Champagne bottles neck down. What’s that step called?","why":"Riddling brings the yeast sediment into the neck so the producer can remove it during disgorgement.","needs":[],"options":["Tirage","Riddling","Disgorgement","Lees aging"]},
{"name":"Sparkling wine","tier":1,"code":"medium-239","a":"Disgorgement","q":"A frozen plug of sediment popped out of the Champagne bottle. What did I just see?","why":"Disgorgement ejects the sediment collected in the neck. Freezing the neck helps the sediment come out in one piece.","needs":[],"options":["Racking","Riddling","Disgorgement","Dosage"]},
{"name":"Sparkling wine","tier":1,"code":"medium-240","a":"Dosage","q":"What’s the final addition that can adjust a Champagne’s sweetness just before corking?","why":"Dosage adjusts sweetness after disgorgement. The sugar at tirage is there to feed the second fermentation.","needs":[],"options":["Tirage","Assemblage","Chaptalization","Dosage"]},
{"name":"Sparkling wine","tier":1,"code":"medium-242","a":"Blanc de Noirs","q":"This white Champagne is all Pinot Noir. Which term means it was made entirely from dark grapes?","why":"Blanc de Noirs is white wine from dark grapes such as Pinot Noir or Meunier. Gentle pressing keeps the juice pale.","needs":[],"options":["Blanc de Noirs","Blanc de Blancs","Cuvée Rosé","Brut Nature"],"shared":["Blanc de Noirs","Blanc de Blancs","Cuvée Rosé","Brut Nature"],"advice":true},
{"name":"Sparkling wine","tier":1,"code":"medium-243","a":"The wine can blend several harvests","q":"What does it mean when the Champagne list has NV where I’d expect a year?","why":"NV means non-vintage. The producer can blend wines from different years to keep the house style consistent.","needs":[],"options":["The wine can blend several harvests","The producer used one reserve vintage","It’s the first release from a new vineyard","The wine was bottled in the harvest year"]},
{"name":"Sparkling wine","tier":1,"code":"medium-245","a":"Meunier","q":"Which grape usually joins Pinot Noir and Chardonnay in a classic three-grape Champagne blend?","why":"Meunier is the third major Champagne grape alongside Pinot Noir and Chardonnay.","needs":[],"options":["Meunier","Gamay","Pinot Gris","Pinot Blanc"]},
{"name":"Sparkling wine","tier":1,"code":"medium-246","a":"Chardonnay","q":"Which grape should I expect in a Blanc de Blancs from the Côte des Blancs?","why":"Chardonnay dominates the Côte des Blancs. The other white grapes are permitted in Champagne but are much rarer.","needs":[],"options":["Chardonnay","Pinot Blanc","Arbane","Petit Meslier"]},
{"name":"Sparkling wine","tier":1,"code":"medium-249","a":"Franciacorta","q":"Which Italian sparkling wine gets its bubbles in the bottle near Lake Iseo in Lombardy?","why":"Franciacorta comes from the hills south of Lake Iseo in Lombardy. Its second fermentation takes place in the bottle.","needs":[],"options":["Franciacorta","Trento DOC","Alta Langa","Oltrepò Pavese Metodo Classico"]},
{"name":"Sparkling wine","tier":1,"code":"medium-251","a":"Crémant de Loire","q":"We loved the bubbles in Saumur. Which of these Crémants comes from that part of France?","why":"Saumur is in the Loire Valley. Crémant de Loire is a traditional-method sparkling wine from this region.","needs":[],"options":["Crémant de Loire","Crémant de Bourgogne","Crémant d’Alsace","Crémant de Limoux"],"shared":["Crémant de Loire","Crémant de Bourgogne","Crémant d’Alsace","Crémant de Limoux"],"advice":true},
{"name":"Sparkling wine","tier":1,"code":"medium-252","a":"Moscato d’Asti","q":"I tried a sweet, gently fizzy white in Piedmont with peach aromas and about 5% alcohol. What was it?","why":"Moscato d’Asti is a low-alcohol white with gentle bubbles. Asti Spumante is more fully sparkling, and Brachetto is a red grape.","needs":[],"options":["Moscato d’Asti","Asti Spumante Dolce","Brachetto d’Acqui","Prosecco Extra Dry"],"shared":["Moscato d’Asti","Asti Spumante Dolce","Brachetto d’Acqui","Prosecco Extra Dry"],"advice":true},
{"name":"Sparkling wine","tier":1,"code":"medium-253","a":"Brut Nature","q":"Which Champagne label means the driest category, with no sugar added after the second fermentation?","why":"Brut Nature allows very little residual sugar and no sugar addition after the second fermentation.","needs":[],"options":["Brut Nature","Extra Brut","Champagne Brut","Extra Dry"],"shared":["Brut Nature","Extra Brut","Champagne Brut","Extra Dry"],"advice":true},
{"name":"Sparkling wine","tier":1,"code":"medium-254","a":"Extra Dry","q":"Which Champagne sounds drier than Brut but is actually the next category sweeter?","why":"Extra Dry comes just above Brut in sweetness. Extra Brut points in the opposite direction.","needs":[],"options":["Extra Dry","Extra Brut","Brut Nature","Sec"],"shared":["Extra Dry","Extra Brut","Brut Nature","Sec"],"advice":true},
{"name":"Sparkling wine","tier":1,"code":"medium-255","a":"Demi-Sec","q":"I’d like a Champagne sweeter than Sec but a step below Doux. Which would you pour?","why":"Demi-Sec sits between Sec and Doux on the Champagne sweetness scale. It tastes distinctly sweet.","needs":[],"options":["Demi-Sec","Extra Dry","Champagne Brut","Extra Brut"],"shared":["Demi-Sec","Extra Dry","Champagne Brut","Extra Brut"],"advice":true},
{"name":"Sweet and fortified","tier":1,"code":"medium-258","a":"Tokaji Aszú","q":"We tried a sweet Hungarian wine made from handpicked berries with noble rot. What was it?","why":"Aszú berries are selected individually in Tokaj. Szamorodni uses whole bunches that can include both healthy and botrytized grapes.","needs":[],"options":["Tokaji Aszú","Tokaji Szamorodni","Sauternes","Beerenauslese"]},
{"name":"Sweet and fortified","tier":1,"code":"medium-260","a":"Vin Santo","q":"In Chianti we had an amber sweet wine made from grapes dried indoors. Which one was it?","why":"In Tuscany, producers traditionally dry grapes indoors for Vin Santo, then age the wine in small casks.","needs":[],"options":["Vin Santo","Recioto di Soave","Passito di Pantelleria","Moscato d’Asti"],"shared":["Vin Santo","Recioto di Soave","Passito di Pantelleria","Moscato d’Asti"],"advice":true},
{"name":"Sweet and fortified","tier":1,"code":"medium-261","a":"Ruby Port","q":"I’d like a young Port with fresh berry flavors and no vintage date. Which style fits?","why":"A basic Ruby keeps its youthful fruit and deep color. Vintage and Late Bottled Vintage are both tied to a single harvest.","needs":[],"options":["Ruby Port","Tawny Port","Late Bottled Vintage Port","Vintage Port"]},
{"name":"Sweet and fortified","tier":1,"code":"medium-262","a":"20 Year Old Tawny Port","q":"I want a Port with a lighter color, walnuts and caramel from years in wood. Which one would you pour?","why":"Long aging in wood gives Tawny its amber color and nutty flavor. The age on the label describes the style of the blend.","needs":[],"options":["20 Year Old Tawny Port","Ruby Port","Vintage Port","Late Bottled Vintage Port"],"shared":["20 Year Old Tawny Port","Ruby Port","Vintage Port","Late Bottled Vintage Port"],"advice":true},
{"name":"Sweet and fortified","tier":1,"code":"medium-263","a":"Vintage Port","q":"Which single-harvest Port usually spends just a few years in wood, then ages for decades in bottle?","why":"Vintage Port spends relatively little time in wood. Late Bottled Vintage spends longer in wood, and Colheita is a single-harvest Tawny.","needs":[],"options":["Vintage Port","Late Bottled Vintage Port","Colheita Port","Tawny Port with an age indication"]},
{"name":"Sweet and fortified","tier":1,"code":"medium-265","a":"Fino","q":"I want a pale, dry Sherry from Jerez aged under a layer of yeast throughout. Which one fits?","why":"The veil of yeast called flor protects Fino from much of the oxygen in the cask, keeping it pale.","needs":[],"options":["Fino","Amontillado","Oloroso","Palo Cortado"]},
{"name":"Sweet and fortified","tier":1,"code":"medium-266","a":"Amontillado","q":"I tried a dry Sherry that started like Fino, then aged in contact with air. What was it called?","why":"Amontillado starts with biological aging under flor. It then ages in contact with oxygen, developing a deeper color and nutty aromas.","needs":[],"options":["Amontillado","Fino Sherry","Oloroso","Manzanilla"],"shared":["Amontillado","Fino Sherry","Oloroso","Manzanilla"],"advice":true},
{"name":"Sweet and fortified","tier":1,"code":"medium-267","a":"Oloroso","q":"Which dry Sherry ages in contact with air from the start and develops a rich, nutty flavor?","why":"Oloroso ages oxidatively from the beginning. Its fuller texture and deep nutty aromas develop as it matures.","needs":[],"options":["Oloroso","Fino Sherry","Amontillado","Palo Cortado"],"shared":["Oloroso","Fino Sherry","Amontillado","Palo Cortado"],"advice":true},
{"name":"Sweet and fortified","tier":1,"code":"medium-268","a":"Pedro Ximénez","q":"I had a dark Sherry that poured like syrup and tasted of raisins and figs. Which style fits best?","why":"Pedro Ximénez, often called PX, gets its raisin flavor and intense sweetness from sun-dried grapes.","needs":[],"options":["Pedro Ximénez","Pale Cream","Cream Sherry","Amontillado"],"shared":["Pedro Ximénez","Pale Cream","Cream Sherry","Amontillado"],"advice":true},
{"name":"Sweet and fortified","tier":1,"code":"medium-269","a":"Flor","q":"What’s the layer of yeast floating on the surface of a cask of Fino called?","why":"Flor is the film of yeast that grows at the surface. Lees are sediment that settles at the bottom.","needs":[],"options":["Flor","Lees","Tartar","Must"]},
{"name":"Sweet and fortified","tier":1,"code":"medium-270","a":"Criaderas and solera","q":"In Jerez, they topped up older casks from a series of younger ones. What’s that system called?","why":"A solera blends ages gradually. Each time wine is drawn off, the producer replaces it with wine from a younger tier.","needs":[],"options":["Criaderas and solera","Añada aging","Biological aging","Oxidative aging"]},
{"name":"Sweet and fortified","tier":1,"code":"medium-271","a":"Estufagem","q":"What’s the name for warming Madeira in heated tanks?","why":"Estufagem warms the wine in heated tanks. In the canteiro method, Madeira matures more slowly in casks in warm cellars.","needs":[],"options":["Estufagem","Canteiro","Solera","Fortification"]},
{"name":"Sweet and fortified","tier":1,"code":"medium-273","a":"Palomino","q":"Which grape gives dry Fino Sherry its base wine?","why":"Palomino is the main grape for dry Sherry. Pedro Ximénez and Moscatel are better known for sweet styles.","needs":[],"options":["Palomino","Pedro Ximénez","Moscatel","Viura"]},
{"name":"Sweet and fortified","tier":1,"code":"medium-275","a":"Verdelho","q":"Sercial is a little dry for me. Which traditional Madeira style is medium-dry?","why":"Verdelho is the traditional medium-dry style. Sercial is drier, while Bual and Malmsey are sweeter.","needs":[],"options":["Verdelho","Bual","Malmsey","Sercial"]},
{"name":"Sweet and fortified","tier":1,"code":"medium-276","a":"Grenache Noir","q":"Which red grape gives most sweet red Banyuls its dark fruit?","why":"Grenache Noir is the signature grape for red Banyuls, a fortified sweet wine from the Roussillon coast.","needs":[],"options":["Grenache Noir","Carignan","Syrah","Mourvèdre"]},
{"name":"Sweet and fortified","tier":1,"code":"medium-277","a":"Marsala","q":"Which fortified wine takes its name from a port on Sicily’s west coast?","why":"Marsala is named for the port where it’s made. Pantelleria and Lipari are islands off Sicily.","needs":[],"options":["Marsala","Passito di Pantelleria","Malvasia delle Lipari","Moscato di Noto"]},
{"name":"Sweet and fortified","tier":1,"code":"medium-279","a":"Muscat de Beaumes-de-Venise","q":"We had a sweet, floral fortified white near Gigondas. Which southern Rhône wine was it?","why":"Beaumes-de-Venise is near Gigondas. Adding spirit during fermentation keeps some of the Muscat grape’s sugar.","needs":[],"options":["Muscat de Beaumes-de-Venise","Muscat de Frontignan","Muscat de Rivesaltes","Muscat de Saint-Jean-de-Minervois"]},
{"name":"Sweet and fortified","tier":1,"code":"medium-280","a":"Manzanilla","q":"Which pale, dry wine has to age under flor in Sanlúcar de Barrameda?","why":"Manzanilla has its own designation tied specifically to aging under flor in Sanlúcar de Barrameda.","needs":[],"options":["Manzanilla","Fino Sherry","Amontillado","Palo Cortado"],"shared":["Manzanilla","Fino Sherry","Amontillado","Palo Cortado"],"advice":true},
{"name":"Beer & cider","tier":1,"code":"medium-282","a":"Grapefruit peel and pine","q":"My pale ale uses Cascade hops. Which aromas should I look for?","why":"Cascade is known for citrus and pine aromas. The banana and clove you might find in a wheat beer usually come from yeast.","needs":[],"options":["Grapefruit peel and pine","Banana and clove","Coffee and dark chocolate","Toffee and toasted bread"],"drink":"beer"},
{"name":"Beer & cider","tier":1,"code":"medium-283","a":"Yeast","q":"My German wheat beer tastes of banana and clove. What usually gives it those flavors?","why":"Certain wheat beer yeasts produce fruity esters that suggest banana and spicy phenols reminiscent of clove.","needs":[],"options":["Yeast","Wheat malt","Hops","Barley malt"],"drink":"beer"},
{"name":"Beer & cider","tier":1,"code":"medium-285","a":"Germination","q":"The maltster let the soaked barley sprout for a few days. What’s that stage called?","why":"Germination starts when the grain sprouts. Enzymes develop that help turn starch into sugar later in the mash.","needs":[],"options":["Germination","Steeping","Kilning","Mashing"],"drink":"beer","certified":true},
{"name":"Beer & cider","tier":1,"code":"medium-286","a":"Mashing","q":"The brewer mixed crushed malt with warm water to turn starch into sugar. What’s that step called?","why":"During mashing, enzymes in the malt break starch into sugars. Lautering separates the sweet liquid from the grain.","needs":[],"options":["Mashing","Malting","Lautering","Boiling"],"drink":"beer","certified":true},
{"name":"Beer & cider","tier":1,"code":"medium-290","a":"Irish Stout","q":"I’d like a dry, coffee-scented ale like the one I had in Dublin. Which would you suggest?","why":"Roasted grain gives Irish Stout its coffee flavor. A dry finish sets it apart from Sweet Stout.","needs":[],"options":["Irish Stout","Sweet Stout","English Brown Ale","Scottish Heavy"],"drink":"beer","shared":["Irish Stout","Sweet Stout","English Brown Ale","Scottish Heavy"],"advice":true},
{"name":"Beer & cider","tier":1,"code":"medium-292","a":"Pilsner","q":"I had a golden lager in Plzeň. Which style takes its name from that Czech city?","why":"Pilsner takes its name from Pilsen, the German name for Plzeň. The first batch was brewed there in 1842.","needs":[],"options":["Pilsner","Helles","Märzen","Vienna Lager"],"drink":"beer"},
{"name":"Beer & cider","tier":1,"code":"medium-293","a":"Wort","q":"I tasted a sweet liquid at the brewery just before they added yeast. What was it?","why":"Wort is the sweet liquid yeast ferments into beer. Grist is crushed grain, and the mash is grain mixed with water.","needs":[],"options":["Wort","Mash","Grist","Trub"],"related":"wort","drink":"beer","certified":true},
{"name":"Sake","tier":1,"code":"medium-297","a":"Koji","q":"What do sake brewers use to turn rice starch into sugar for the yeast?","why":"Sake brewers grow a mold on steamed rice to make koji. Its enzymes break starch into sugars for the yeast to ferment.","needs":[],"options":["Koji","Sake yeast","Malted barley","Lactic acid"],"drink":"sake"},
{"name":"Sake","tier":1,"code":"medium-301","a":"Junmai","q":"I’d like a sake without added alcohol. Which label term tells me that?","why":"Junmai indicates that no brewer’s alcohol was added. Namazake describes pasteurization and nigori describes a cloudy appearance.","needs":[],"options":["Junmai","Namazake","Nigori","Honjozo"],"drink":"sake","shared":["Junmai","Namazake","Nigori","Honjozo"],"advice":true},
{"name":"Sake","tier":1,"code":"medium-302","a":"Namazake","q":"Which sake skips pasteurization altogether?","why":"Namazake is unpasteurized. Namazume is heated once before storage and nama-chozo once at bottling. Genshu refers to dilution.","needs":[],"options":["Namazake","Namazume","Nama-chozo","Genshu"],"drink":"sake","certified":true,"shared":["Namazake","Namazume","Nama-chozo","Genshu"],"advice":true},
{"name":"Spirits","tier":1,"code":"medium-305","a":"Ugni Blanc","q":"Which grape do Cognac producers grow most for their base wine?","why":"Ugni Blanc dominates Cognac vineyards. It produces a high-acid base wine well suited to distillation.","needs":[],"options":["Ugni Blanc","Folle Blanche","Colombard","Montils"],"drink":"spirits","certified":true},
{"name":"Spirits","tier":1,"code":"medium-306","a":"Apples","q":"Which fruit is the main ingredient in most Calvados from Normandy?","why":"Most Calvados is apple-based. Pears also have a traditional role, particularly in the Domfrontais area.","needs":[],"options":["Apples","Pears","Plums","Cherries"],"drink":"spirits"},
{"name":"Spirits","tier":1,"code":"medium-307","a":"Cherries","q":"I tried a clear brandy called Kirsch. Which fruit is it distilled from?","why":"Kirsch is distilled from fermented cherries. It’s a fruit brandy, also known as an eau-de-vie.","needs":[],"options":["Apples","Cherries","Plums","Apricots"],"drink":"spirits"},
{"name":"Spirits","tier":1,"code":"medium-309","a":"Grappa","q":"In Italy I tried a spirit distilled from leftover grape skins and seeds. What was it called?","why":"Grappa is Italy’s grape pomace spirit. France has marc, Spain has orujo and Portugal has bagaceira.","needs":[],"options":["Grappa","Marc de Bourgogne","Orujo","Bagaceira"],"drink":"spirits","shared":["Grappa","Marc de Bourgogne","Orujo","Bagaceira"],"advice":true},
{"name":"Spirits","tier":1,"code":"medium-311","a":"Armagnac","q":"We tried the local grape brandy in Gascony. What was it called?","why":"Armagnac comes from Gascony in southwestern France. Producers distill local white wine to make it.","needs":[],"options":["Armagnac","Cognac","Calvados","Marc de Bourgogne"],"drink":"spirits"},
{"name":"Spirits","tier":1,"code":"medium-312","a":"Cognac","q":"I saw Grande Champagne on a brandy label. Which French spirit has a region by that name?","why":"Grande Champagne is a cru in Cognac. Marc champenois comes from grape pomace in the Champagne wine region.","needs":[],"options":["Cognac","Armagnac","Calvados","Marc champenois"],"drink":"spirits","certified":true},
{"name":"Spirits","tier":1,"code":"medium-314","a":"Tennessee Whiskey","q":"We saw whiskey run through sugar maple charcoal before barreling. Which style is known for that?","why":"That charcoal mellowing is known as the Lincoln County Process. It’s a signature step in Tennessee whiskey production.","needs":[],"options":["Tennessee Whiskey","Straight Bourbon","American Rye","American Single Malt"],"drink":"spirits","certified":true,"shared":["Tennessee Whiskey","Straight Bourbon","American Rye","American Single Malt"],"advice":true},
{"name":"Spirits","tier":1,"code":"medium-317","a":"Peat smoke as the malt dried","q":"I smelled campfire smoke in a new Islay spirit before it went into oak. Where did that come from?","why":"Smoke from burning peat can flavor malted barley as it dries. Some of those smoky compounds carry through distillation.","needs":[],"options":["Peat smoke as the malt dried","Charcoal filtration after distilling","A wood fire heating the still from below","A smoky yeast strain during fermentation"],"drink":"spirits","certified":true},
{"name":"Spirits","tier":1,"code":"medium-318","a":"New charred oak","q":"Scotch often ages in used bourbon barrels. What kind of barrel does the bourbon itself start in?","why":"Bourbon must be aged in new charred oak. Many other whiskies can mature in used barrels.","needs":[],"options":["New charred oak","New toasted but uncharred oak","Previously used charred oak","Previously used sherry casks"],"drink":"spirits","certified":true},
{"name":"Spirits","tier":1,"code":"medium-322","a":"Mezcal","q":"We tried a spirit made from espadín agave in Oaxaca. What were we most likely drinking?","why":"Espadín is widely used for mezcal in Oaxaca. Tequila requires blue Weber agave.","needs":[],"options":["Mezcal","Tequila","Sotol","Raicilla"],"drink":"spirits"},
{"name":"Spirits","tier":1,"code":"medium-323","a":"Cachaça","q":"I want to make a classic Caipirinha. Which sugarcane spirit should I buy?","why":"Cachaça is the Brazilian cane juice spirit used in a Caipirinha. Rhum agricole also uses fresh juice.","needs":[],"options":["Cachaça","Rhum Agricole Blanc","Clairin","Cuban White Rum"],"drink":"spirits","certified":true,"shared":["Cachaça","Rhum Agricole Blanc","Clairin","Cuban White Rum"],"advice":true},
{"name":"Spirits","tier":1,"code":"medium-324","a":"Pisco","q":"We had a grape brandy sour in Lima and again in Santiago. What do both countries call the brandy?","why":"Peru and Chile both produce pisco, each under its own rules.","needs":[],"options":["Pisco","Grappa","Brandy de Jerez","Singani"],"drink":"spirits","certified":true},
{"name":"Table service","tier":1,"code":"medium-326","a":"The host","q":"I’m hosting dinner and I’ve approved the bottle. In traditional service, who gets the last pour?","why":"In standard formal service, the host tastes first and receives the final pour after the guests.","needs":[],"options":["The host","The guest of honor","The guest to the host’s right","The guest to the host’s left"]},
{"name":"Table service","tier":1,"code":"medium-333","a":"Pour a sample in a fresh wine glass","q":"I still have some of the first red. How would you offer me a taste of the next bottle?","why":"A fresh glass keeps the new sample separate so you can check the second bottle on its own.","needs":[],"options":["Pour a sample in a fresh wine glass","Add a small pour to the first wine","Ask me to finish the first glass","Rinse my glass with water at the table"]},
{"name":"Table service","tier":1,"code":"medium-334","a":"A decanting basket","q":"How can I carry an old Bordeaux from its rack to the table without stirring up the sediment?","why":"A cradle supports the bottle at a gentle angle to avoid disturbing sediment.","needs":[],"options":["A decanting basket","A decanter with a wide base","A funnel with a fine screen","A pourer with a built-in filter"]},
{"name":"Table service","tier":1,"code":"medium-335","a":"Under the shoulder and neck","q":"Where should I hold the light to spot sediment as I decant an old red?","why":"Light through the shoulder and neck lets you see the first particles approaching the opening.","needs":[],"options":["Under the shoulder and neck","Under the base of the bottle","Behind the bowl of the decanter","Above the bottle’s punt"]},
{"name":"Table service","tier":1,"code":"medium-337","a":"46°F (8°C)","q":"I want my Brut Champagne chilled enough for a toast but still aromatic. Where should I start?","why":"Around 46°F, or 8°C, is a good target for Champagne. Serving it much colder can hide the aromas.","needs":[],"options":["46°F (8°C)","35°F (2°C)","57°F (14°C)","63°F (17°C)"]},
{"name":"Table service","tier":1,"code":"medium-338","a":"54°F (12°C)","q":"I’m pouring a rich, oaked Chardonnay. What’s a good serving temperature to bring out the aromas?","why":"A rich white often shows more aroma around 54°F than straight from the fridge, while still feeling cool and fresh.","needs":[],"options":["54°F (12°C)","41°F (5°C)","64°F (18°C)","36°F (2°C)"]},
{"name":"Table service","tier":1,"code":"medium-341","a":"Provenance","q":"What do you call a bottle’s history of ownership and storage?","why":"Provenance covers where a bottle has been and who has owned it.","needs":[],"options":["Provenance","Ullage","Seepage","Sediment"]},
{"name":"Table service","tier":1,"code":"medium-342","a":"Ullage","q":"What’s the gap between the wine and the cork in an old bottle called?","why":"Ullage is the space above the wine. A larger gap than you’d expect for the age of the bottle is worth checking.","needs":[],"options":["Provenance","Ullage","Seepage","Fill level"]},
{"name":"Tasting","tier":1,"code":"medium-346","a":"Oxidation","q":"This young white looks brown and smells of bruised apples and stale nuts. What’s likely gone wrong?","why":"Excess oxygen can brown wine and dull fresh fruit aromas.","needs":[],"options":["Cork taint","Oxidation","Volatile acidity","Reduction"]},
{"name":"Tasting","tier":1,"code":"medium-347","a":"Volatile acidity","q":"I smell vinegar and nail polish remover in this red. What fault does that suggest?","why":"Acetic acid smells of vinegar. Ethyl acetate, often present alongside it, can smell like nail polish remover.","needs":[],"options":["Cork taint","Heat damage","Volatile acidity","Reduction"]},
{"name":"Tasting","tier":1,"code":"medium-348","a":"Reduction","q":"This red smells like rotten eggs just after pouring. What’s the likely cause?","why":"Sulfur compounds such as hydrogen sulfide can give a wine reductive aromas.","needs":[],"options":["Cork taint","Oxidation","Refermentation","Reduction"]},
{"name":"Tasting","tier":1,"code":"medium-359","a":"Bread dough and brioche","q":"This sparkling wine spent years on the lees. Which aromas could come from that?","why":"Yeast breakdown can give traditional sparkling wines a bready character.","needs":[],"options":["Bread dough and brioche","Vanilla and clove","Butter and cream","Peach and apricot"]},
{"name":"Tasting","tier":1,"code":"medium-361","a":"High aroma intensity","q":"When you say the wine has a powerful nose, what are you describing?","why":"Intensity is the strength of the aroma. A wine can smell very powerful even if you notice only one or two scents.","needs":[],"options":["High aroma intensity","High complexity","A long finish","Full body"]},
{"name":"Tasting","tier":1,"code":"medium-362","a":"Complexity","q":"Every sniff brings something new, from fruit to spice to leather. What do you call that?","why":"Several distinct layers of aroma and flavor contribute to complexity.","needs":[],"options":["Intensity","Complexity","Balance","Length"]},
{"name":"Tasting","tier":1,"code":"medium-363","a":"Balance","q":"The fruit, acidity and alcohol work well together. Which tasting term describes that?","why":"Balance describes how well the different parts work together.","needs":[],"options":["Concentration","Complexity","Balance","Length"]},
{"name":"Choosing a bottle","tier":1,"code":"medium-369","a":"Haut-Médoc — Bordeaux","q":"I usually drink Napa Cabernet. Which of these reds also has Cabernet Sauvignon in the lead?","why":"Our Haut-Médoc is a Cabernet Sauvignon-led Bordeaux. The Chianti Classico is Sangiovese-led and the Beaujolais is Gamay.","needs":[20,41,25,28],"options":["Haut-Médoc — Bordeaux","Chianti Classico — Tuscany","Beaujolais — Burgundy","Malbec — Mendoza"]},
{"name":"Choosing a bottle","tier":1,"code":"medium-371","a":"Beaujolais — Burgundy","q":"I’d like a light, juicy red made from Gamay. Which bottle would you suggest?","why":"Our Beaujolais is an unoaked Gamay with fresh cherry aromas.","needs":[22,41,25,28],"options":["Cabernet Sauvignon — Napa Valley","Chianti Classico — Tuscany","Beaujolais — Burgundy","Malbec — Mendoza"]},
{"name":"Choosing a bottle","tier":1,"code":"medium-376","a":"Sauvignon Blanc — Marlborough","q":"I’d love a crisp white with passion fruit and cut grass on the nose. Which would you pour?","why":"Our Marlborough Sauvignon Blanc shows passion fruit, lime and cut grass. The Mosel Riesling on this list is off-dry.","needs":[9,5,11,15],"options":["Pinot Grigio — Friuli","Chardonnay — Sonoma County","Riesling Kabinett — Mosel","Sauvignon Blanc — Marlborough"]},
{"name":"Choosing a bottle","tier":1,"code":"medium-379","a":"Cabernet Sauvignon — Napa Valley","q":"We went tasting near St. Helena and Yountville. Which red comes from that California valley?","why":"St. Helena and Yountville are in Napa Valley. Our other California Cabernet here comes from Paso Robles on the Central Coast.","needs":[38,32,22,24],"options":["Pinot Noir — Central Coast","Merlot — Sonoma County","Cabernet Sauvignon — Napa Valley","Cabernet Sauvignon — Paso Robles"]},
{"name":"Reading a label","tier":1,"code":"medium-387","a":"Vieilles vignes","q":"Which French phrase on the label tells me the wine comes from old vines?","why":"Vieilles vignes means old vines. The exact age can vary.","needs":[],"options":["Vieilles vignes","Grand vin","Vieilli en fût","Sélection parcellaire"]},
{"name":"Reading a label","tier":1,"code":"medium-388","a":"Millésime","q":"Which word on a French wine list means the year the grapes were picked?","why":"Millésime refers to the year the grapes were harvested.","needs":[],"options":["Millésime","Élevage","Mise en bouteille","Vendanges tardives"]},
{"name":"In the vineyard","tier":1,"code":"medium-391","a":"Véraison","q":"Some grapes on the bunch had just turned purple while others were still green. What stage was that?","why":"Véraison marks the onset of ripening, including color changes and softening.","needs":[],"options":["Véraison","Fruit set","Flowering","Budbreak"]},
{"name":"In the cellar","tier":1,"code":"medium-393","a":"Chaptalization","q":"What’s it called when a winemaker adds sugar to raise the alcohol during fermentation?","why":"Where permitted, added sugar can ferment into extra alcohol.","needs":[],"options":["Chaptalization","Fortification","Dosage","Acidification"]},
{"name":"Bottle sizes","tier":1,"code":"medium-400","a":"3 L","q":"We’re opening a double magnum of Bordeaux. How much wine is in it?","why":"A double magnum holds four regular bottles, or three liters.","needs":[],"options":["3 L","1.5 L","4.5 L","6 L"]},
{"name":"Reading a label","q":"For California Cabernet, how much extra oak aging does the word “Reserve” guarantee?","a":"There’s no fixed minimum for that word","tier":1,"code":"medium-401","needs":[],"options":["There’s no fixed minimum for that word","Six months longer than the regular wine","At least a year in new oak","At least two years in any oak"],"why":"In California, Reserve is a producer’s designation. You’d need the winery’s notes to know the aging regimen."},
{"name":"Germany and Central Europe","q":"I thought Spätlese meant sweet. How can this Riesling also say trocken?","a":"Ripe grapes were fermented dry","tier":1,"code":"medium-404","needs":[],"options":["Ripe grapes were fermented dry","The grapes were picked before ripening","The wine blends two levels of sweetness","Barrel aging removed the sugar"],"why":"Spätlese refers to ripeness at harvest. Trocken describes the dryness of the finished wine."},
{"name":"Tasting","q":"These Rieslings have equal sugar levels. What could make one taste less sweet?","a":"Higher acidity","tier":1,"code":"medium-405","needs":[],"options":["Higher acidity","Lower acidity","Stronger ripe peach aromas","A richer honeyed aroma"],"why":"Higher acidity can make the same amount of sugar taste less sweet by balancing it with tartness."},
{"name":"Table service","q":"Why do you add water to the ice when you chill a bottle in a bucket?","a":"To chill more of the glass surface at once","tier":1,"code":"medium-406","needs":[],"options":["To chill more of the glass surface at once","To lower the freezing point of the water","To slow down melting in the bucket","To cool the neck faster than the base"],"why":"Water fills the air gaps between ice cubes. The chilled bath touches more of the bottle and pulls heat away faster."},
{"name":"Table service","q":"We’re opening an old red tomorrow. How should I leave it overnight to settle the sediment?","a":"Standing upright and undisturbed","tier":1,"code":"medium-408","needs":[],"options":["Standing upright and undisturbed","Flat on its side with the label up","Flat on its side with the label down","Angled with the neck pointing down"],"why":"Standing the bottle upright gives sediment time to settle at the bottom before decanting."},
{"tier":1,"code":"medium-409","needs":[],"q":"What should I use to seal a half-full bottle of Champagne before putting it in the fridge?","a":"A locking sparkling-wine stopper","options":["A locking sparkling-wine stopper","A vacuum stopper for still wine","A standard push-in wine stopper","A regular cork from a still wine"],"why":"A pressure-rated stopper clips onto the lip and helps hold the bubbles in. Keep the bottle chilled.","name":"Table service"},
{"tier":1,"code":"medium-410","needs":[],"q":"A few cork crumbs fell into my glass. What would tell me the wine is actually corked?","a":"A musty smell and muted fruit","options":["A musty smell and muted fruit","A vinegary smell and a solvent note","A rotten egg smell on pouring","A stale, bruised apple smell"],"why":"Cork crumbs alone say little about the wine. Cork taint can mute the fruit and make the wine smell like damp cardboard.","name":"Table service"},
{"tier":1,"code":"medium-411","needs":[],"q":"What do you call the aromas I pick up as I breathe out through my nose after a sip?","a":"Retronasal aromas","options":["Retronasal aromas","Orthonasal aromas","Astringency","Viscosity"],"why":"Retronasal aromas reach the nose from the mouth. Orthonasal aromas are what you smell by sniffing the glass.","name":"Tasting"},
{"tier":1,"code":"medium-412","needs":[],"q":"What does the G stand for in DOCG on an Italian label?","a":"Garantita","options":["Garantita","Geografica","Generale","Grande"],"why":"The full term is Denominazione di Origine Controllata e Garantita. It refers to a controlled and guaranteed designation of origin.","name":"Italy"},
{"name":"Bordeaux","tier":1,"code":"hard-22","q":"Which Médoc appellation sits between Margaux and Pauillac along the river road?","a":"Saint-Julien","options":["Saint-Julien","Saint-Estèphe","Listrac-Médoc","Pessac-Léognan"],"why":"Traveling north, the classic sequence is Margaux, Saint-Julien, Pauillac, then Saint-Estèphe.","needs":[]},
{"name":"Bordeaux","tier":1,"code":"hard-23","q":"We’ve toured the Médoc. Which two places can we visit together on Bordeaux’s Right Bank?","a":"Pomerol and Saint-Émilion","options":["Pomerol and Saint-Émilion","Graves and Pessac-Léognan","Pomerol and Saint-Julien","Margaux and Saint-Émilion"],"why":"The Right Bank includes Pomerol and Saint-Émilion on the Dordogne side of Bordeaux.","needs":[]},
{"name":"Bordeaux","tier":1,"code":"hard-24","q":"Which two grapes usually form the base of a dry white Pessac-Léognan?","a":"Sauvignon Blanc and Sémillon","options":["Sauvignon Blanc and Sémillon","Sémillon and Muscadelle","Sauvignon Blanc and Sauvignon Gris","Sauvignon Gris and Muscadelle"],"why":"Sauvignon Blanc often brings freshness and Sémillon can add body and texture to dry white Bordeaux.","needs":[]},
{"name":"Bordeaux","tier":1,"code":"hard-25","q":"Where in Bordeaux is Cabernet Franc especially known for partnering with Merlot?","a":"Saint-Émilion","options":["Saint-Émilion","Pauillac","Saint-Julien","Saint-Estèphe"],"why":"Cabernet Franc is an important partner for Merlot in Saint-Émilion. The Médoc communes tend to favor Cabernet Sauvignon.","needs":[]},
{"name":"Bordeaux","tier":1,"code":"hard-27","q":"Which vineyard soil in the Médoc drains quickly and helps Cabernet ripen by holding warmth?","a":"Deep gravel","options":["Deep gravel","Heavy clay","Fine silt","Chalky marl"],"why":"Many Left Bank vineyards sit on gravel. It drains well and holds heat, which helps late-ripening Cabernet Sauvignon.","needs":[]},
{"name":"Burgundy","tier":1,"code":"hard-31","q":"Heading south from the Côte de Beaune toward the Mâconnais, which wine district comes next?","a":"Côte Chalonnaise","options":["Côte Chalonnaise","Côte de Nuits","Beaujolais","Chablis"],"why":"The Côte Chalonnaise lies between the Côte de Beaune and the Mâconnais.","needs":[]},
{"name":"Burgundy","tier":1,"code":"hard-32","q":"Which two villages in the Côte de Beaune are especially known for red Burgundy?","a":"Pommard and Volnay","options":["Pommard and Volnay","Meursault and Puligny-Montrachet","Gevrey-Chambertin and Vosne-Romanée","Volnay and Chambolle-Musigny"],"why":"Pommard and Volnay are neighbors known for Pinot Noir. Gevrey-Chambertin and Vosne-Romanée are in the Côte de Nuits.","needs":[]},
{"name":"Burgundy","tier":1,"code":"hard-36","q":"I usually drink Beaujolais-Villages. What level am I buying if the label says Fleurie?","a":"A Beaujolais cru","options":["A Beaujolais cru","A Beaujolais Nouveau","A regional Bourgogne Rouge","A Beaujolais-Villages blend"],"why":"Fleurie is one of the ten Beaujolais crus. Its own place name can appear on the label in place of Beaujolais.","needs":[]},
{"name":"Loire and Alsace","tier":1,"code":"hard-37","q":"I loved a red Sancerre. Which grape should I look for to try it from somewhere else?","a":"Pinot Noir","options":["Pinot Noir","Cabernet Franc","Gamay","Malbec"],"why":"Sancerre’s reds and rosés come from Pinot Noir. Its whites are Sauvignon Blanc.","needs":[]},
{"name":"Loire and Alsace","tier":1,"code":"hard-38","q":"I’d like a dry, still Vouvray this time. Which word should I look for on the label?","a":"Sec","options":["Sec","Demi-sec","Moelleux","Doux"],"why":"For still Vouvray, sec indicates dry. Demi-sec has more sweetness, followed by richer sweet styles.","needs":[]},
{"name":"Loire and Alsace","tier":1,"code":"hard-40","q":"Starting at the coast and following the Loire inland, in what order would we pass these vineyards?","a":"Muscadet, Vouvray, Sancerre","options":["Muscadet, Vouvray, Sancerre","Sancerre, Vouvray, Muscadet","Vouvray, Muscadet, Sancerre","Muscadet, Sancerre, Vouvray"],"why":"Muscadet lies near Nantes, Vouvray near Tours and Sancerre much farther inland.","needs":[]},
{"name":"Loire and Alsace","tier":1,"code":"hard-42","q":"What does Vendanges Tardives tell me about an Alsace wine?","a":"The grapes were picked late","options":["The grapes were picked late","Ripe berries were frozen before pressing","The wine matured in barrel longer","The grapes came from a single Grand Cru"],"why":"Vendanges Tardives means late harvest. It tells you the grapes were very ripe, but the wine can vary in sweetness.","needs":[]},
{"name":"Rhône","tier":1,"code":"hard-50","q":"Which of these comes from a southern Rhône appellation devoted entirely to rosé?","a":"Tavel","options":["Tavel","Côtes de Provence","Rosé des Riceys","Côtes du Rhône"],"why":"Tavel is a southern Rhône cru dedicated to rosé and often makes a deeply colored, substantial style.","needs":[],"shared":["Tavel","Côtes de Provence","Rosé des Riceys","Côtes du Rhône"],"advice":true},
{"name":"Rhône","tier":1,"code":"hard-51","q":"Where does Gigondas fit in the southern Rhône’s appellations?","a":"A cru with its own appellation","options":["A cru with its own appellation","A village name within Côtes du Rhône Villages","A vineyard within Vacqueyras","A subzone of Châteauneuf-du-Pape"],"why":"Gigondas is a cru with its own appellation and rules, more geographically specific than Côtes du Rhône Villages.","needs":[]},
{"name":"Champagne","tier":1,"code":"hard-56","q":"Which Champagne grape is especially common in the Marne Valley west of Épernay?","a":"Meunier","options":["Meunier","Chardonnay","Pinot Noir","Pinot Blanc"],"why":"Meunier is strongly associated with the Vallée de la Marne. Its relatively late budbreak helps on frost-prone sites.","needs":[]},
{"name":"Italy","tier":1,"code":"hard-62","q":"We loved Brunello. Which younger red from the same town is also entirely Sangiovese?","a":"Rosso di Montalcino","options":["Rosso di Montalcino","Rosso di Montepulciano","Morellino di Scansano","Vino Nobile di Montepulciano"],"why":"Rosso di Montalcino also uses Sangiovese and can be released younger than Brunello.","needs":[]},
{"name":"Italy","tier":1,"code":"hard-72","q":"I kept seeing Südtirol on labels around Bolzano. What’s the Italian name for that area?","a":"Alto Adige","options":["Alto Adige","Friuli","Veneto","Valle d’Aosta"],"why":"Südtirol and Alto Adige are German and Italian names for the same Alpine area.","needs":[]},
{"name":"Italy","tier":1,"code":"hard-73","q":"What’s Pinot Noir called on an Italian-language label?","a":"Pinot Nero","options":["Pinot Nero","Pinot Grigio","Nero d’Avola","Nerello Mascalese"],"why":"Pinot Nero is the Italian name for Pinot Noir. Nero d’Avola is a separate Sicilian grape.","needs":[]},
{"name":"Italy","tier":1,"code":"hard-76","q":"What do growers in Sardinia call Grenache?","a":"Cannonau","options":["Cannonau","Carignano","Monica","Bovale"],"why":"Cannonau is the local Sardinian name for Grenache.","needs":[]},
{"name":"Spain and Portugal","tier":1,"code":"hard-79","q":"I like Albariño. If I want to try Rueda’s signature white grape, what should I look for?","a":"Verdejo","options":["Verdejo","Godello","Viura","Garnacha Blanca"],"why":"Verdejo is the signature white of Rueda, often with citrus and herbal notes.","needs":[]},
{"name":"Spain and Portugal","tier":1,"code":"hard-80","q":"I enjoyed a Tinta de Toro. What would the same grape be called in Rioja?","a":"Tempranillo","options":["Tempranillo","Garnacha","Cariñena","Mencía"],"why":"Growers in Toro call their local form of Tempranillo Tinta de Toro. In Rioja, look for Tempranillo itself.","needs":[]},
{"name":"Spain and Portugal","tier":1,"code":"hard-83","q":"Which two local red grapes would you expect to find together in a classic Priorat blend?","a":"Garnacha and Cariñena","options":["Garnacha and Cariñena","Tempranillo and Graciano","Mencía and Tempranillo","Monastrell and Bobal"],"why":"Garnacha and Cariñena are central to many Priorat reds, sometimes alongside international grapes.","needs":[]},
{"name":"Spain and Portugal","tier":1,"code":"hard-85","q":"I heard Viura from Rioja also goes into Cava. What do Cava producers call it?","a":"Macabeo","options":["Macabeo","Xarel·lo","Parellada","Garnacha Blanca"],"why":"Viura and Macabeo are names for the same grape. On a label in Catalan, look for Macabeu.","needs":[]},
{"name":"Central Europe","tier":1,"code":"hard-95","q":"I loved the dry whites in the Wachau. Which two grapes is the region best known for?","a":"Grüner Veltliner and Riesling","options":["Grüner Veltliner and Riesling","Riesling and Welschriesling","Grüner Veltliner and Sauvignon Blanc","Weissburgunder and Muskateller"],"why":"The Wachau is particularly known for dry Grüner Veltliner and Riesling on steep Danube terraces.","needs":[]},
{"name":"North America","tier":1,"code":"hard-99","q":"Which mountains separate Napa Valley from Sonoma Valley?","a":"Mayacamas Mountains","options":["Mayacamas Mountains","Vaca Mountains","Santa Lucia Mountains","Santa Cruz Mountains"],"why":"The Mayacamas separate Napa and Sonoma valleys. The Vaca range borders Napa Valley to the east.","needs":[]},
{"name":"North America","tier":1,"code":"hard-100","q":"Both Cabernets say Napa Valley. What does the extra name Oakville tell me?","a":"The fruit comes from a smaller winegrowing area","options":["The fruit comes from a smaller winegrowing area","The wine came from a single vineyard","The estate controlled all the vines","The grapes were picked within the town limits"],"why":"Oakville is an AVA within Napa Valley. It narrows down where the fruit grew, without guaranteeing a single vineyard.","needs":[]},
{"name":"Southern Hemisphere","tier":1,"code":"hard-118","q":"I like Bordeaux blends. Which New Zealand region is known for Cabernet Sauvignon and Merlot together?","a":"Hawke’s Bay","options":["Hawke’s Bay","Central Otago","Marlborough","Canterbury"],"why":"The warmer parts of Hawke’s Bay are well suited to ripe Merlot and Cabernet Sauvignon in blends.","needs":[]},
{"name":"Southern Hemisphere","tier":1,"code":"hard-120","q":"Which two warm regions in South Australia would you suggest for a Shiraz tasting?","a":"Barossa Valley and McLaren Vale","options":["Barossa Valley and McLaren Vale","Barossa Valley and Hunter Valley","McLaren Vale and Heathcote","Clare Valley and Great Southern"],"why":"Barossa Valley and McLaren Vale both produce generous, ripe Shiraz in South Australia.","needs":[]},
{"name":"Southern Hemisphere","tier":1,"code":"hard-123","q":"How much territory does “South Eastern Australia” on a label cover?","a":"Parts of several states","options":["Parts of several states","Only the state of South Australia","The coast of Victoria alone","One district within New South Wales"],"why":"South Australia is one state. South Eastern Australia is a much broader geographical indication that crosses state boundaries.","needs":[]},
{"name":"Spain and Portugal","tier":1,"code":"hard-173","q":"Which mountains shelter Rioja’s vineyards from damp Atlantic winds to the north?","a":"Sierra de Cantabria","options":["Sierra de Cantabria","Sierra de la Demanda","Sierra Nevada","Sierra de Gredos"],"why":"The Sierra de Cantabria shelters Rioja from cold, moist winds to the north. The Sierra de la Demanda lies to the south.","needs":[]},
{"name":"Sparkling wine","tier":1,"code":"medium-415","q":"I see frizzante on one Prosecco and spumante on another. What’s different?","a":"The strength of the bubbles","options":["The strength of the bubbles","The ripeness of the grapes","The sweetness of the wine","The length of aging on the lees"],"why":"Frizzante has a gentle fizz. Spumante is fully sparkling. Look for a separate term such as Brut to judge sweetness.","needs":[],"related":"prosecco-pressure"},
{"name":"Sparkling wine","tier":1,"code":"medium-417","q":"Which word can mean dry on a still Vouvray but fairly sweet on a Champagne?","a":"Sec","options":["Sec","Brut","Doux","Extra Brut"],"why":"Sec means dry for still Vouvray. On Champagne, it falls on the sweeter side of Extra Dry.","needs":[]},
{"name":"Sparkling wine","tier":1,"code":"medium-418","q":"We’d like a sparkling red from Emilia-Romagna with dark cherry fruit. What would you suggest?","a":"Lambrusco","options":["Lambrusco","Brachetto d’Acqui","Moscato d’Asti","Franciacorta"],"why":"Lambrusco is a specialty of Emilia-Romagna and can be dry or sweet. Brachetto d’Acqui is a red from Piedmont.","needs":[],"shared":["Lambrusco","Brachetto d’Acqui","Moscato d’Asti","Franciacorta"],"advice":true,"related":"house-easy-red-bubbles"},
{"name":"Tasting","tier":1,"code":"medium-419","q":"You mentioned cassis in our Cabernet. Which fruit should I be looking for?","a":"Blackcurrant","options":["Blackcurrant","Blackberry","Black cherry","Black plum"],"why":"Cassis is French for blackcurrant. Think of the concentrated, slightly leafy scent of blackcurrant cordial.","needs":[]},
{"name":"Tasting","tier":1,"code":"medium-420","q":"You mentioned red fruit in this Pinot Noir. Which group of aromas fits?","a":"Cranberry, raspberry and red cherry","options":["Cranberry, raspberry and red cherry","Raspberry, blackberry and strawberry","Red cherry, cassis and cranberry","Strawberry, blueberry and red currant"],"why":"Cranberry, raspberry and red cherry all belong to the red fruit family. Blackberry and cassis are black fruit notes.","needs":[]},
{"name":"Tasting","tier":1,"code":"medium-421","q":"When you say this white smells of stone fruit, which aromas do you mean?","a":"Peach and apricot","options":["Peach and apricot","Apple and pear","Pineapple and mango","Lemon and grapefruit"],"why":"Peach, apricot and nectarine are stone fruit notes. Apple and pear fall into the orchard fruit group.","needs":[]},
{"name":"Tasting","tier":1,"code":"medium-422","q":"The winemaker called these Chardonnay barrels “medium toast.” What exactly was heated?","a":"The inside of the barrel","options":["The inside of the barrel","The grape must before fermentation","The finished wine in the cask","The lees before blending"],"why":"A cooper heats the inside of the barrel. The heat and time involved influence which aromas the wood contributes.","needs":[]},
{"name":"Tasting","tier":1,"code":"medium-423","q":"What could give this Chardonnay its fresh butter aroma?","a":"Malolactic conversion","options":["Malolactic conversion","Lees stirring","Barrel toasting","Whole-bunch pressing"],"why":"During malolactic conversion, bacteria can produce diacetyl, the compound behind that buttery smell.","needs":[]},
{"name":"Tasting","tier":1,"code":"medium-424","q":"This pale red tastes of tart cherry and cranberry, with very little grip. Which grape fits best?","a":"Pinot Noir","options":["Pinot Noir","Sangiovese","Nebbiolo","Cabernet Franc"],"why":"Pinot Noir often combines red fruit with relatively gentle tannins. Nebbiolo can look just as pale but usually has much more grip.","needs":[]},
{"name":"Tasting","tier":1,"code":"medium-425","q":"My Australian red has a minty smell. Leaves from which nearby trees can give it that aroma?","a":"Eucalyptus","options":["Eucalyptus","Pine","Cedar","Bay laurel"],"why":"Eucalyptus leaves mixed in with the grapes at harvest can give the wine a distinctive minty smell.","needs":[]},
{"name":"Tasting","tier":1,"code":"medium-426","q":"I smell cracked pepper, blackberries and smoked meat. Which red grape comes to mind first?","a":"Syrah","options":["Syrah","Mourvèdre","Cabernet Franc","Malbec"],"why":"Syrah often combines dark berries with black pepper and a savory, smoky edge, especially in the northern Rhône.","needs":[]},
{"name":"Tasting","tier":1,"code":"medium-427","q":"This deep purple Mendoza red smells of black plums and violets. Which grape fits best?","a":"Malbec","options":["Malbec","Merlot","Cabernet Sauvignon","Bonarda"],"why":"Mendoza Malbec often shows deep color, ripe dark plum and a floral note reminiscent of violets.","needs":[]},
{"name":"Tasting","tier":1,"code":"medium-428","q":"Which grape gives the sweet, sparkling red from Acqui in Piedmont its rose and red berry aromas?","a":"Brachetto","options":["Brachetto","Dolcetto","Barbera","Freisa"],"why":"Brachetto d’Acqui comes from Piedmont. Its sweet sparkling style combines a floral perfume with bright red fruit.","needs":[],"related":"brachetto"},
{"name":"Tasting","tier":1,"code":"medium-429","q":"Our Tuscan red had sour cherry, dried herbs and mouthwatering acidity. Which grape likely led the blend?","a":"Sangiovese","options":["Sangiovese","Merlot","Syrah","Cabernet Sauvignon"],"why":"Sangiovese, the main grape in Chianti Classico, often shows tart cherry, savory herbs and lively acidity.","needs":[]},
{"name":"Tasting","tier":1,"code":"medium-430","q":"This off-dry Loire white has sharp acidity and smells of quince and honey. Which grape fits best?","a":"Chenin Blanc","options":["Chenin Blanc","Sauvignon Blanc","Melon de Bourgogne","Pinot Gris"],"why":"Chenin Blanc can keep its bright acidity even in off-dry Vouvray. Quince, apple and honey are useful clues.","needs":[]},
{"name":"Tasting","tier":1,"code":"medium-431","q":"I loved a Galician white with lime, peach and a salty finish. Which grape does that sound like?","a":"Albariño","options":["Albariño","Godello","Verdejo","Viura"],"why":"Albariño from Rías Baixas often combines citrus and stone fruit with bright acidity and a saline impression on the finish.","needs":[]},
{"name":"Tasting","tier":1,"code":"medium-432","q":"Next to a ripe, oaked Napa Chardonnay, which aromas would point to a young, unoaked Chablis?","a":"Lemon and green apple","options":["Lemon and green apple","Pineapple and vanilla","Baked apple and toast","Ripe peach and baking spice"],"why":"The cooler climate of Chablis favors lemon and green apple. A ripe Napa Chardonnay aged in new oak might show pineapple and vanilla.","needs":[]},
{"name":"Tasting","tier":1,"code":"medium-433","q":"Our southern Rhône red was soft and warming with ripe strawberry and wild herbs. Which grape likely led?","a":"Grenache","options":["Grenache","Syrah","Cinsault","Carignan"],"why":"Grenache often brings ripe red fruit, warmth from alcohol and a soft texture to southern Rhône blends.","needs":[]},
{"name":"Tasting","tier":1,"code":"medium-434","q":"We’re tasting two vintages of the same red. Which aromas would point to the older bottle?","a":"Dried cherry and leather","options":["Dried cherry and leather","Fresh raspberry and violet","Red currant and mint","Blackberry and fresh plum"],"why":"As red wine matures, fresh fruit can take on a dried quality and savory notes such as leather may appear.","needs":[]},
{"name":"Tasting","tier":1,"code":"medium-435","q":"This white smells so peachy I expect it to be sweet. How can I taste it with less influence from smell?","a":"Briefly pinch my nose while I taste","options":["Briefly pinch my nose while I taste","Hold the glass farther away after swirling","Take a sip without sniffing the glass","Keep my lips closed as I taste"],"why":"Pinching your nose briefly limits aromas from your mouth. Release it and notice the fruit return without a change in sugar.","needs":[]},
{"name":"Tasting","tier":1,"code":"medium-436","q":"Which tasting term covers both fresh-cut grass and green bell pepper?","a":"Herbaceous","options":["Herbaceous","Floral","Earthy","Baking spice"],"why":"Herbaceous notes recall green plants and vegetables. Think cut grass in Sauvignon Blanc or bell pepper in Cabernet Franc.","needs":[]},
{"name":"Tasting","tier":1,"code":"medium-437","q":"This dry Zinfandel smells like raspberry jam. What does “jammy” describe here?","a":"The ripeness of the fruit aromas","options":["The ripeness of the fruit aromas","The amount of sugar left in the wine","The level of alcohol on the finish","The thickness of the wine on the palate"],"why":"Very ripe fruit can smell like preserves. That aroma can stay even after yeast has fermented most of the sugar.","needs":[]},
{"tier":1,"code":"medium-413","needs":[],"q":"My Bordeaux says mis en bouteille au château. What does that tell me about the wine?","a":"It was bottled at the estate","options":["It was bottled at the estate","It was bottled by a merchant elsewhere","It all came from a single plot","It was bottled before the next harvest"],"why":"Au château identifies estate bottling. It says nothing about the oak or the quality of the vintage.","name":"Reading a label"},
{"name":"Vineyard sites","tier":1,"code":"hard-14","q":"Why would a grower in a warm valley welcome cool nights before harvest?","a":"To slow the loss of acidity","options":["To slow the loss of acidity","To speed up malic acid breakdown","To keep respiration high overnight","To speed up sugar accumulation overnight"],"why":"Cool nights slow respiration, helping grapes retain malic acid while warm days support ripening.","needs":[]},
{"name":"Burgundy","tier":1,"code":"hard-35","q":"Our Chablis tastes leaner than our Meursault. They’re both Chardonnay. What might explain that?","a":"A cooler site and less new oak for Chablis","options":["A cooler site and less new oak for Chablis","Riper fruit and more new oak for Chablis","A cooler site and earlier pick for Meursault","Less ripe fruit and less oak for Meursault"],"why":"Chablis lies farther north. Many producers emphasize its acidity and use little new oak, though cellar choices vary.","needs":[]},
{"name":"Rhône","tier":1,"code":"hard-47","q":"What did the winemaker mean when she said she co-fermented Syrah and Viognier?","a":"They fermented together in one vat","options":["They fermented together in one vat","They were blended after separate fermentations","They shared a barrel only during aging","They were picked together but fermented apart"],"why":"Co-fermentation means grapes or juice from different varieties ferment together. A blend can also be made by combining finished wines.","needs":[]},
{"name":"Champagne","tier":1,"code":"hard-53","q":"My Champagne says Brut and Blanc de Blancs. What do those terms describe, in that order?","a":"Sweetness and grape color","options":["Sweetness and grape color","Grape color and harvest year","Harvest year and sweetness","Aging time and grape color"],"why":"Brut is a sweetness category. Blanc de Blancs means white wine made only from white grapes.","needs":[]},
{"name":"Champagne","tier":1,"code":"hard-54","q":"Which two wines can a producer blend to give rosé Champagne its color?","a":"Still red and still white","options":["Still red and still white","Two white wines from different years","Still white and clear grape spirit","Finished Champagne and white reserve wine"],"why":"A producer can add still red wine to white base wine before the second fermentation. Skin contact is another route to rosé.","needs":[]},
{"name":"Italy","tier":1,"code":"hard-64","q":"Which designation sits above Riserva in Chianti Classico?","a":"Gran Selezione","options":["Gran Selezione","Superiore","Classico Superiore","Riserva Speciale"],"why":"The Chianti Classico pyramid rises from the standard wine through Riserva to Gran Selezione.","needs":[]},
{"name":"Italy","tier":1,"code":"hard-65","q":"What do they call those huge wooden casks in traditional Barolo cellars?","a":"Botti","options":["Botti","Barriques","Tonneaux","Anfore"],"why":"Botti are large wooden casks. Traditional Piedmont cellars often use them for long aging with a gentle oak influence.","needs":[]},
{"name":"Italy","tier":1,"code":"hard-66","q":"Why does this pale Barolo dry my gums more than the darker red beside it?","a":"Nebbiolo can be pale and high in tannin","options":["Nebbiolo can be pale and high in tannin","Pale reds usually have more oak tannin","Acidity creates the grip on my gums","Less color means more alcohol"],"why":"Tannin and color come from different compounds. Nebbiolo often combines a translucent appearance with firm grip.","needs":[]},
{"name":"Italy","tier":1,"code":"hard-68","q":"In Valpolicella we saw grapes drying on racks. What’s that technique called?","a":"Appassimento","options":["Appassimento","Ripasso","Governo","Metodo classico"],"why":"Appassimento concentrates grapes through water loss. Ripasso uses the grape solids left from other wines.","needs":[]},
{"name":"Spain and Portugal","tier":1,"code":"hard-89","q":"When would a Madeira producer add spirit to keep more natural grape sugar?","a":"Earlier in fermentation","options":["Earlier in fermentation","Just after fermentation finishes","Midway through barrel aging","After concentrating the wine with heat"],"why":"Adding spirit sooner stops the yeast while more sugar remains in the must.","needs":[]},
{"name":"Central Europe","tier":1,"code":"hard-90","q":"Which German term means a selection of individual ripe berries, a step beyond selecting whole bunches?","a":"Beerenauslese","options":["Beerenauslese","Spätlese","Eiswein","Kabinett"],"why":"Beerenauslese refers to selected berries. Trockenbeerenauslese specifies the selection of dried or shriveled berries.","needs":[]},
{"name":"Central Europe","tier":1,"code":"hard-91","q":"If trocken means dry, why does Trockenbeerenauslese taste sweet?","a":"It describes the shriveled grapes","options":["It describes the shriveled grapes","It describes a dry base wine sweetened later","It refers to drying the grapes in an oven","It refers to a dry spell just after flowering"],"why":"In this term, trocken refers to dried, intensely concentrated berries. On its own on a German wine label it describes a dry wine.","needs":[]},
{"name":"Southern Hemisphere","tier":1,"code":"hard-112","q":"We felt a cold breeze in Chile’s Casablanca Valley. What keeps this coastal region cool?","a":"The cold Humboldt Current","options":["The cold Humboldt Current","Meltwater from the Andes","Winds crossing the Argentine plains","Cold air draining from the high Andes"],"why":"The Humboldt Current cools the Pacific coast. Fog and ocean breezes bring that cooling influence into Casablanca.","needs":[],"related":"medium-213"},
{"name":"Southern Hemisphere","tier":1,"code":"hard-113","q":"How does growing Malbec high above Mendoza help it ripen in a hot summer?","a":"Cooler air with plenty of sunlight","options":["Cooler air with plenty of sunlight","Warmer nights with less direct sunlight","Cooler days with very little sunlight","Warmer air and more humid nights"],"why":"Higher sites tend to be cooler. The combination of sunshine and cool nights can preserve acidity while fruit ripens.","needs":[]},
{"name":"Southern Hemisphere","tier":1,"code":"hard-114","q":"We saw lots of vines on their own roots in Chile. Which pest has the country largely avoided?","a":"Grape phylloxera","options":["Grape phylloxera","Root-knot nematodes","Dagger nematodes","Root mealybugs"],"why":"Chile’s freedom from widespread grape phylloxera has allowed extensive planting without resistant rootstocks.","needs":[]},
{"name":"Southern Hemisphere","tier":1,"code":"hard-119","q":"Compared with coastal Marlborough, what’s typical of the climate in inland Central Otago?","a":"Bigger swings between day and night","options":["Bigger swings between day and night","Milder winters near the vineyards","A stronger influence from the ocean","Less change between summer and winter"],"why":"Inland Central Otago has a more continental climate. Warm days and cool nights are a hallmark of the region.","needs":[]},
{"name":"Sweet and fortified wines","tier":1,"code":"hard-129","q":"Which is more likely to need decanting, mature Vintage Port or filtered Tawny, and why?","a":"Vintage Port can develop sediment","options":["Vintage Port can develop sediment","Tawny forms a deposit after filtering","Vintage Port needs air to lose its heat","Tawny needs air to soften its tannins"],"why":"Mature Vintage Port can throw a heavy deposit in bottle. A filtered Tawny is usually ready to pour.","needs":[]},
{"name":"Sweet and fortified wines","tier":1,"code":"hard-132","q":"Which of these sweet wines keeps its grape sugar by adding spirit during fermentation?","a":"Banyuls","options":["Banyuls","Sauternes","Tokaji Aszú","Alsace Sélection de Grains Nobles"],"why":"Banyuls is a vin doux naturel. Grape spirit stops fermentation so some of the original sugar remains.","needs":[]},
{"name":"In the cellar","tier":1,"code":"hard-138","q":"How could the winemaker preserve this white’s fresh fruit aromas during fermentation?","a":"Use a cool, controlled ferment","options":["Use a cool, controlled ferment","Let the ferment run hot and fast","Aerate the juice throughout the ferment","Ferment in heavily toasted new oak"],"why":"Cool, controlled fermentation helps preserve volatile fruit aromas in many fresh white styles.","needs":[]},
{"name":"In the cellar","tier":1,"code":"hard-140","q":"I saw pink juice drawn off a tank of red grapes to make rosé. What’s that method called?","a":"Saignée","options":["Saignée","Assemblage","Pressurage direct","Bâtonnage"],"why":"Saignée means bleeding off. Some lightly colored juice is drawn away from dark skins and fermented separately as rosé.","needs":[]},
{"name":"In the cellar","tier":1,"code":"hard-143","q":"What makes the layer of grape skins float to the top of a fermenting red?","a":"Carbon dioxide released by the yeast","options":["Carbon dioxide released by the yeast","Air introduced by pumping over","Warm juice rising from the tank floor","Oxygen released as the skins break down"],"why":"Carbon dioxide bubbles lift skins and other grape solids into a floating cap during fermentation.","needs":[]},
{"name":"Tasting","tier":1,"code":"hard-145","q":"Reds can turn brick-colored with age. What usually happens to the color of a pale white?","a":"It deepens toward gold","options":["It deepens toward gold","It fades toward pale green","It develops a pink rim","It loses most of its yellow tint"],"why":"White wines often deepen in color as they mature, while red wines commonly lose some color intensity.","needs":[]},
{"name":"Tasting","tier":1,"code":"hard-146","q":"I’m saving a young, tannic red. If it ages well, how might that grip on my gums change?","a":"The tannins may feel smoother","options":["The tannins may feel smoother","The grip may get sharper as the color fades","The wine may feel increasingly sour","The finish may feel hotter from rising alcohol"],"why":"As reds mature, tannins can change and some material may settle out. The drying sensation often becomes gentler.","needs":[]},
{"name":"Tasting","tier":1,"code":"hard-148","q":"What causes the streaks of wine that run down the inside of my glass?","a":"Alcohol evaporation and surface tension","options":["Alcohol evaporation and surface tension","Grape sugar sticking to the glass","Tannins collecting on the glass","Carbon dioxide escaping from the wine"],"why":"Alcohol evaporates faster than water. The change in surface tension helps form those streaks, or legs.","needs":[]},
{"name":"Tasting","tier":1,"code":"hard-149","q":"I’m learning about pairings. How can chili heat change the way a red wine tastes?","a":"The alcohol feels stronger and the fruit less vivid","options":["The alcohol feels stronger and the fruit less vivid","The alcohol feels softer and the fruit less vivid","The alcohol feels stronger and the fruit more vivid","The alcohol feels softer and the fruit more vivid"],"why":"Chili heat can make the alcohol feel hotter and the fruit less vivid. A lower-alcohol red can be a gentler match.","needs":[],"related":"chili-heat"},
{"name":"Tasting","tier":1,"code":"hard-152","q":"This fresh white has clear crystals on the cork. What are they likely to be?","a":"Tartrate salts","options":["Tartrate salts","Crystallized grape sugar","Fine yeast sediment","Particles of cork"],"why":"Naturally occurring tartaric acid can form crystals with potassium. Their presence alone does not indicate spoilage.","needs":[]},
{"name":"Table service","tier":1,"code":"hard-154","q":"When should I stop pouring an older red into the decanter?","a":"When sediment reaches the shoulder","options":["When sediment reaches the shoulder","When sediment collects in the decanter","When the wine reaches the widest part","When there’s one glass left in the bottle"],"why":"Watch the shoulder and neck against a light. Stop before the sediment gets into the decanter.","needs":[]},
{"name":"Table service","tier":1,"code":"hard-156","q":"What did you turn to get such a quiet hiss when you opened the Champagne?","a":"Turn the bottle and hold the cork steady","options":["Turn the bottle and hold the cork steady","Turn the cork and hold the bottle steady","Turn just the cage around the cork","Twist the bottle and cork together"],"why":"With the cork controlled and pointed away from people, turning the bottle allows a gradual, quiet release.","needs":[]},
{"name":"Spirits","tier":1,"code":"hard-166","q":"I like blanco tequila. Which style is the first step up in oak aging, before añejo?","a":"Tequila Reposado","options":["Tequila Reposado","Tequila Joven","Tequila Blanco","Tequila Extra Añejo"],"why":"Reposado means rested. A short stay in oak can soften the agave flavor and add light vanilla notes.","needs":[],"drink":"spirits","certified":true,"shared":["Tequila Reposado","Tequila Joven","Tequila Blanco","Tequila Extra Añejo"],"advice":true},
{"name":"Spirits","tier":1,"code":"hard-167","q":"How are agave hearts traditionally cooked to give some mezcals that smoky aroma?","a":"Roasted in an earthen pit over heated stones","options":["Roasted in an earthen pit over heated stones","Steamed in a sealed pressure cooker","Baked with steam in a masonry oven","Boiled in an open copper pot"],"why":"Roasting agave in an earthen pit can give mezcal smoky notes that carry through distillation.","needs":[],"drink":"spirits","certified":true},
{"name":"Spirits","tier":1,"code":"hard-168","q":"My single malt Scotch came from several casks. What does “single” mean?","a":"One distillery","options":["One distillery","One year of distillation","One barley harvest","One type of cask"],"why":"Single malt Scotch is made at one distillery from malted barley. It can bring several casks together.","needs":[],"drink":"spirits","certified":true},
{"tier":1,"code":"hard-170","needs":[],"q":"Which of these aromas comes most directly from the grape itself?","a":"Blackcurrant in Cabernet Sauvignon","options":["Blackcurrant in Cabernet Sauvignon","Vanilla in Chardonnay","Brioche in Champagne","Leather in mature Rioja"],"why":"Primary aromas include fresh fruit. Oak can add vanilla, yeast aging can give brioche, and mature reds can develop leather notes.","name":"Tasting"},
{"tier":1,"code":"hard-171","needs":[],"q":"Why pour the delicate Pinot Noir before the young Cabernet in our tasting?","a":"The Cabernet’s grip could overwhelm the Pinot","options":["The Cabernet’s grip could overwhelm the Pinot","The Pinot needs longer to warm up in the glass","The Cabernet is quicker to lose its fruit","The Pinot has more tannin to soften"],"why":"Intense flavors and astringency can linger. Working from delicate to powerful makes it easier to appreciate both wines.","name":"Table service"},
{"name":"In the vineyard","tier":1,"code":"hard-181","q":"Why leave more leaves on the west side of the vines during a heat wave?","a":"To shade fruit from afternoon sun","options":["To shade fruit from afternoon sun","To block the first direct rays at dawn","To help the berries dry faster after rain","To give the fruit more afternoon light"],"why":"West-facing fruit gets late-day sun. In hot weather a little leaf cover can help prevent sunburn.","needs":[]},
{"name":"In the vineyard","tier":1,"code":"hard-183","q":"Why pick into shallow crates when a big trailer would be quicker?","a":"To limit crushing under the grapes’ own weight","options":["To limit crushing under the grapes’ own weight","To let the grapes dry out before arrival","To start extracting color during transport","To warm up the berries before crushing"],"why":"A shallow load puts less weight on the bottom bunches and helps them reach the sorting table intact.","needs":[]},
{"name":"In the vineyard","tier":1,"code":"hard-185","q":"Why might a grower worry about heavy rain just before harvest after a dry summer?","a":"The juice can become more dilute","options":["The juice can become more dilute","The sugar concentration can jump up","A sudden chill can raise the potential alcohol","Water can concentrate the tannins in the skins"],"why":"A sudden influx of water can swell ripe berries. It can dilute flavors and sometimes split skins.","needs":[]},
{"name":"In the cellar","tier":1,"code":"hard-186","q":"When do winemakers usually press grapes for dry white wine compared with red?","a":"White before fermentation, red during or after","options":["White before fermentation, red during or after","Red before fermentation, white during or after","Both before fermentation starts","Both after fermentation ends"],"why":"Most whites ferment as juice. Reds usually spend much of fermentation with their skins before pressing.","needs":[]},
{"name":"In the cellar","tier":1,"code":"hard-187","q":"One Pinot used whole bunches, the other whole berries. What went into the first tank that the second lacked?","a":"The stems","options":["The stems","The grape skins","The seeds","The pulp"],"why":"Whole bunches include the stems. A winemaker can remove the stems while keeping individual berries intact.","needs":[]},
{"name":"In the cellar","tier":1,"code":"hard-188","q":"I’m vegan and heard some wineries use egg whites in red wine. What are they for?","a":"To soften rough tannins during fining","options":["To soften rough tannins during fining","To feed yeast during fermentation","To prevent tartrate crystals after chilling","To bring out more color from the skins"],"why":"Proteins in egg whites can bind tannins and settle out with them. The processing aid matters to some guests even after it’s removed.","needs":[]},
{"name":"In the cellar","tier":1,"code":"hard-190","q":"The winemaker added tartaric acid in a hot year. What was she trying to fix?","a":"A flat taste from low acidity","options":["A flat taste from low acidity","Too little alcohol after fermentation","Harsh tannins from the skins","A vinegary smell from excess volatile acidity"],"why":"Grapes can lose acidity during hot ripening conditions. Where allowed, acidification can help bring the wine back into balance.","needs":[]},
{"name":"Bottle sizes","tier":1,"code":"hard-191","q":"How many standard bottles would fill a 225-liter Bordeaux barrel?","a":"300","options":["300","225","375","450"],"why":"A standard bottle holds 750 mL, or 0.75 liters. Dividing 225 by 0.75 gives 300 bottles.","needs":[]},
{"name":"Sparkling wine","tier":1,"code":"hard-192","q":"The still wine they use for Champagne tasted so tart. Why pick the grapes early?","a":"To keep acidity high and potential alcohol low","options":["To keep acidity high and potential alcohol low","To build up sugar for the second fermentation","To extract more tannin during pressing","To lower acidity before the first fermentation"],"why":"The base wine needs freshness, and the second fermentation will add a little more alcohol.","needs":[]},
{"name":"Sparkling wine","tier":1,"code":"hard-193","q":"Why keep still wines from earlier harvests to blend into a non-vintage Champagne?","a":"To keep the house style consistent","options":["To keep the house style consistent","To give the blend a vintage date","To set the final sweetness at dosage","To start fermentation in the bottle"],"why":"Reserve wines give the blender more options for balancing a new harvest and maintaining the house style.","needs":[]},
{"name":"Sparkling wine","tier":1,"code":"hard-195","q":"Our Champagne producer talked about assemblage. What was she deciding?","a":"Which base wines to blend before bottling","options":["Which base wines to blend before bottling","How much sugar to add after disgorgement","When to remove the yeast from each bottle","How often to turn bottles on the racks"],"why":"Assemblage is the blending of base wines. Different grapes and vineyard sites can contribute to the final balance.","needs":[]},
{"name":"Sweet and fortified wines","tier":1,"code":"hard-196","q":"I know Vintage Port comes from one year. What does Single Quinta tell me as well?","a":"The grapes came from one estate","options":["The grapes came from one estate","Only one grape variety was used","The wine matured in one cask","The grapes were picked on one day"],"why":"A quinta is a wine estate. A Single Quinta Vintage Port identifies both one harvest and one property.","needs":[]},
{"name":"Sweet and fortified wines","tier":1,"code":"hard-197","q":"I like Bual but want an even sweeter Madeira. Which would you suggest?","a":"Malmsey Madeira","options":["Malmsey Madeira","Verdelho Madeira","Sercial Madeira","20 Year Old Tawny Port"],"why":"Malmsey, also called Malvasia, is usually richer and sweeter than Bual. Verdelho and Sercial are drier styles.","needs":[],"shared":["Malmsey Madeira","Verdelho Madeira","Sercial Madeira","20 Year Old Tawny Port"],"advice":true},
{"name":"Tasting","tier":1,"code":"hard-198","q":"How can I tell that a red has both high acidity and firm tannin?","a":"More saliva and a drying grip on the gums","options":["More saliva and a drying grip on the gums","Dry gums with very little salivation","Lots of saliva with very little grip","A warm throat and a soft, rounded finish"],"why":"Acidity stimulates saliva while tannins create a drying grip. You can feel both in the same sip.","needs":[]},
{"name":"Tasting","tier":1,"code":"hard-199","q":"Same dry red, same vineyard, two vintages. Which clues would point to the warmer year?","a":"Higher alcohol and lower acidity","options":["Higher alcohol and lower acidity","Lower alcohol and higher acidity","Lower alcohol and lower acidity","Higher alcohol and higher acidity"],"why":"In a warmer year, grapes often ripen with more sugar and less acidity. More sugar can mean more alcohol in a dry wine.","needs":[]},
{"name":"Beer & cider","tier":1,"code":"hard-200","q":"Which Belgian beer is famous for spontaneous fermentation with wild yeast and bacteria?","a":"Lambic","options":["Lambic","Witbier","Tripel","Dubbel"],"why":"Traditional lambic ferments spontaneously with a community of yeasts and bacteria from the brewing environment.","needs":[],"drink":"beer","certified":true},
{"name":"Spirits","tier":1,"code":"hard-201","q":"Which two kinds of whisky go into Blended Scotch?","a":"Single malt and single grain Scotches","options":["Single malt and single grain Scotches","Single malts from several distilleries","Single grain Scotches from several distilleries","Malt whisky and unaged grain spirit"],"why":"Blended Scotch combines malt and grain Scotch. A blend of single malts from different distilleries is a blended malt.","needs":[],"drink":"spirits","certified":true},
{"name":"Burgundy","tier":1,"code":"hard-212","q":"Our Burgundy guide called part of a vineyard a climat. What did she mean?","a":"A named vineyard site with defined boundaries","options":["A named vineyard site with defined boundaries","The weather during a single growing season","All the land held by one producer","A group of villages sharing an appellation"],"why":"In Burgundy a climat is a named, delimited site with its own history and growing conditions. Several growers may own parts of it.","needs":[]},
{"name":"Burgundy","tier":1,"code":"hard-213","q":"What does monopole tell me about a vineyard on a Burgundy label?","a":"One owner holds the entire site","options":["One owner holds the entire site","Only one grape is planted there","The estate makes just one wine","One merchant sells the entire harvest"],"why":"A monopole is a vineyard in single ownership. The word alone tells you nothing about the vineyard’s classification.","needs":[]},
{"name":"Table service","tier":1,"code":"hard-240","q":"My wine smells soapy but my friend’s seems fine. How can we check if it’s my glass?","a":"Try our wine in a fresh, clean glass","options":["Try our wine in a fresh, clean glass","Top up my glass from the same bottle","Decant the wine and refill my glass","Chill the wine and reuse my glass"],"why":"Keeping the wine the same and changing only the glass helps isolate a stray odor from detergent, storage or a polishing cloth.","needs":[]},
{"code":"medium-438","tier":1,"name":"Bordeaux","q":"Which of these Left Bank appellations lies north of Pauillac in the Médoc?","a":"Saint-Estèphe","options":["Saint-Estèphe","Saint-Julien","Margaux","Pessac-Léognan"],"why":"Saint-Estèphe is the northernmost of the four famous Médoc communes. Saint-Julien and Margaux lie south of Pauillac.","needs":[]},
{"code":"medium-439","tier":1,"name":"Bordeaux","q":"Which soils are especially associated with Merlot on Bordeaux’s Right Bank?","a":"Clay and limestone","options":["Clay and limestone","Gravel and coarse sand","Granite and schist","Slate and quartz"],"why":"Clay holds water well. Many Right Bank vineyards, particularly around Saint-Émilion, have clay and limestone.","needs":[]},
{"code":"medium-441","tier":1,"name":"Wine regions","q":"We’re staying in Beaune. Which traditional-method sparkling wine is local?","a":"Crémant de Bourgogne","options":["Crémant de Bourgogne","Crémant de Loire","Crémant du Jura","Crémant d’Alsace"],"why":"Crémant de Bourgogne is a sparkling wine from Burgundy. Its second fermentation takes place in the bottle.","needs":[]},
{"code":"medium-442","tier":1,"name":"Wine regions","q":"What kind of rock is common under the vineyards of Chablis and the Côte d’Or?","a":"Limestone","options":["Limestone","Granite","Slate","Basalt"],"why":"Limestone and clay are common in both areas of Burgundy. Granite is especially associated with northern Beaujolais.","needs":[]},
{"code":"medium-443","tier":1,"name":"Wine regions","q":"I like white Sancerre. Which other Loire white uses the same grape?","a":"Quincy","options":["Quincy","Savennières","Saumur Blanc","Muscadet Sèvre et Maine"],"why":"Quincy and white Sancerre use Sauvignon Blanc. Savennières and Saumur Blanc feature Chenin, and Muscadet uses Melon.","needs":[],"shared":["Quincy","Savennières","Saumur Blanc","Muscadet Sèvre et Maine"]},
{"code":"medium-444","tier":1,"name":"Wine regions","q":"Dolcetto d’Alba sounds sweet. What should I expect in the glass?","a":"A dry red with a hint of almond","options":["A dry red with a hint of almond","A sweet red from dried grapes","A sweet fortified red","A dry white with a honeyed aroma"],"why":"Dolcetto d’Alba is a dry red from Piedmont. It often tastes of dark fruit with a slightly bitter almond finish.","needs":[]},
{"code":"medium-445","tier":1,"name":"Wine regions","q":"I’d like to try a Tuscan Cabernet blend from the coast. Which region should I look for?","a":"Bolgheri","options":["Bolgheri","Chianti Classico","Montalcino","Montepulciano"],"why":"Bolgheri is on the Tuscan coast and is known for blends based on Cabernet Sauvignon, Merlot and Cabernet Franc.","needs":[]},
{"code":"medium-446","tier":1,"name":"Wine regions","q":"Which wine area would we visit to taste Rioja in Spain’s Basque Country?","a":"Rioja Alavesa","options":["Rioja Alavesa","Rioja Alta","Rioja Oriental","Ribera del Duero"],"why":"Rioja Alavesa is in the Basque province of Álava. Rioja Alta and Rioja Oriental are the other two zones of Rioja.","needs":[]},
{"code":"medium-447","tier":1,"name":"Wine regions","q":"I loved a New Zealand Pinot Noir from Martinborough. Which larger region includes it?","a":"Wairarapa","options":["Wairarapa","Marlborough","Hawke’s Bay","Central Otago"],"why":"Martinborough is in Wairarapa at the southern end of the North Island. Marlborough is across Cook Strait on the South Island.","needs":[]},
{"code":"medium-448","tier":1,"name":"Tasting","q":"You found two citrus notes in this Riesling. Which pair could they be?","a":"Lime and grapefruit","options":["Lime and grapefruit","Lemon and green apple","Peach and nectarine","Pineapple and mango"],"why":"Lime and grapefruit are both citrus aromas. The other pair with lemon includes green apple, an orchard fruit.","needs":[]},
{"code":"medium-449","tier":1,"name":"Tasting","q":"What are two examples of fresh black fruit aromas in a red?","a":"Blackberry and blackcurrant","options":["Blackberry and blackcurrant","Raspberry and cranberry","Black cherry and red currant","Prune and raisin"],"why":"Blackberry and blackcurrant both fit. Black cherry counts too, but red currant is a red fruit aroma.","needs":[]},
{"code":"medium-450","tier":1,"name":"Tasting","q":"I always think of roses. Which other two scents would you call floral?","a":"Honeysuckle and jasmine","options":["Honeysuckle and jasmine","Lemon peel and orange blossom","Basil and fresh mint","Apricot and peach"],"why":"Jasmine, honeysuckle and orange blossom are floral. Lemon peel counts as citrus even though lemon blossoms smell floral.","needs":[]},
{"code":"medium-451","tier":1,"name":"Tasting","q":"I mix up bitterness and astringency. How do they feel different?","a":"Bitterness is a taste, astringency a dry grip","options":["Bitterness is a taste, astringency a dry grip","Bitterness is a dry grip, astringency a taste","Bitterness is a scent, astringency a flavor","Bitterness is heat, astringency a sour taste"],"why":"Bitterness is a taste you might recognize from dark cocoa. Astringency is the rough, drying sensation you get from strong tea.","needs":[]},
{"code":"medium-452","tier":1,"name":"Tasting","q":"You mentioned baking spice in this red. Which aromas do you mean?","a":"Clove and cinnamon","options":["Clove and cinnamon","Mint and eucalyptus","Bell pepper and cut grass","Leather and forest floor"],"why":"Clove and cinnamon are familiar baking spices. Oak aging can add those scents to the fruit character of a wine.","needs":[]},
{"code":"medium-453","tier":1,"name":"Tasting","q":"You called this young red a little closed. What are you noticing?","a":"Very little aroma comes through at first","options":["Very little aroma comes through at first","The fruit tastes overripe and jammy","The flavors disappear immediately after a sip","One strong aroma dominates the others"],"why":"A closed wine is giving very little away on the nose for now. A few minutes in the glass may help it open up.","needs":[]},
{"code":"medium-454","tier":1,"name":"Tasting","q":"This wine smells of dried leaves and mushrooms. How would you describe those notes?","a":"Earthy","options":["Earthy","Herbaceous","Spicy","Floral"],"why":"Earthy notes can recall mushrooms, damp soil or the forest floor. Herbaceous notes lean toward green plants and fresh herbs.","needs":[]},
{"code":"medium-455","tier":1,"name":"Tasting","q":"We’re trying the same château’s top red from six vintages. What’s that kind of tasting called?","a":"A vertical tasting","options":["A vertical tasting","A horizontal tasting","A triangle test","A barrel tasting"],"why":"A vertical follows the same wine across several vintages. A horizontal compares different wines from the same vintage.","needs":[],"related":"tasting-formats"},
{"code":"medium-456","tier":1,"name":"In the vineyard","q":"Why grow grass between the rows of vines on a steep hill?","a":"To keep soil from washing downhill","options":["To keep soil from washing downhill","To increase the speed of surface runoff","To eliminate competition for water","To prevent cold air from settling"],"why":"Cover crops slow runoff and help anchor soil with their roots. They can also compete with the vines for water.","needs":[],"related":"rev-medium-456"},
{"code":"medium-457","tier":1,"name":"In the vineyard","q":"If these vineyard soils are equally deep, which tends to hold the most water after rain?","a":"Clay","options":["Clay","Coarse sand","Loose gravel","Silt"],"why":"Clay particles are finer than silt or sand and retain more water. Some of that water is held too tightly for roots to use.","needs":[]},
{"code":"medium-458","tier":1,"name":"In the cellar","q":"At the winery, they used a long glass tube to draw a sample from a barrel. What’s that tool called?","a":"A wine thief","options":["A wine thief","A hydrometer","A refractometer","A racking cane"],"why":"A wine thief draws out a small sample. A racking cane helps transfer wine between containers, leaving sediment behind.","needs":[],"related":"wine-thief"},
{"code":"medium-459","tier":1,"name":"In the cellar","q":"Why would a winemaker use a sterile filter on a sweet white just before bottling?","a":"Yeast restarting fermentation in the bottle","options":["Yeast restarting fermentation in the bottle","Tartrate crystals forming in the fridge","Oxygen getting in through the closure","Oak aromas fading during storage"],"why":"Sterile filtration removes yeast that could start fermenting the remaining sugar in the bottle.","needs":[],"related":"rev-medium-459"},
{"code":"house-medium-white","tier":1,"name":"Choosing a bottle","q":"Which grape is in the dry white on your list with pear, lemon peel and a hint of almond?","a":"Pinot Grigio","options":["Pinot Grigio","Chardonnay","Sauvignon Blanc","Riesling"],"why":"Our Friuli Pinot Grigio has pear, lemon peel and almond. The Sonoma Chardonnay has a toastier hazelnut note.","needs":[9,5,15,11],"wineIds":[9]},
{"code":"house-medium-red","tier":1,"name":"Choosing a bottle","q":"I’d like a lighter red with wild strawberry and a little dried herb. Which one fits?","a":"Pinot Noir — Central Coast","options":["Pinot Noir — Central Coast","Malbec — Mendoza","Merlot — Sonoma County","Cabernet Sauvignon — Paso Robles"],"why":"Our Central Coast Pinot Noir has strawberry, cherry and herbs. Our Sonoma Merlot has darker fruit and baking spice.","needs":[38,28,32,24],"wineIds":[38]},
{"code":"house-medium-chalk","tier":1,"name":"Champagne","q":"Which pale, soft rock lies under many vineyards on the Côte des Blancs in Champagne?","a":"Chalk","options":["Chalk","Granite","Slate","Basalt"],"why":"Chalk is a form of limestone. Its pores can store water for the vines even when the surface looks dry.","needs":[]},
{"code":"house-medium-gamay","tier":1,"name":"Beaujolais","q":"Which rock is especially common in the hills where the Beaujolais crus grow Gamay?","a":"Granite","options":["Granite","Chalk","Slate","Limestone"],"why":"Many of the northern hills of Beaujolais have granite soils. Farther south you’ll find more clay and limestone.","needs":[]},
{"code":"house-medium-chile","tier":1,"name":"Choosing a bottle","q":"I want a Chilean red with ripe plum and a little green pepper. Which one on your list fits best?","a":"Carménère, Colchagua","options":["Carménère, Colchagua","Cabernet Sauvignon, Maipo","Pinotage, Stellenbosch","Cabernet Sauvignon, Coonawarra"],"why":"Our Colchagua Carménère shows plum and green pepper. The Maipo Cabernet leans toward blackcurrant and mint.","needs":[],"shared":["Carménère, Colchagua","Cabernet Sauvignon, Maipo","Pinotage, Stellenbosch","Cabernet Sauvignon, Coonawarra"],"advice":true},
{"code":"house-medium-white-blend","tier":1,"name":"Choosing a bottle","q":"I like the freshness of Sauvignon Blanc. Which white here blends it with Sémillon for a little more body?","a":"Bordeaux Blanc","options":["Bordeaux Blanc","Quincy","Saumur Blanc","Muscadet Sèvre et Maine"],"why":"Our white Bordeaux blends the two grapes. Quincy is Sauvignon Blanc, and Saumur Blanc is based on Chenin Blanc.","needs":[],"shared":["Bordeaux Blanc","Quincy","Saumur Blanc","Muscadet Sèvre et Maine"],"advice":true},
];
;
/* hard.js */
// Question codes are permanent save IDs. Difficulty is set by tier.
const hard=[
{"name":"Sweet and fortified","tier":2,"code":"medium-264","a":"Late Bottled Vintage Port","q":"My Port was harvested in 2017 and bottled in 2022. Which single-harvest style fits?","why":"LBV is bottled four to six years after harvest. Vintage Port is bottled sooner. Colheita spends at least seven years in wood.","needs":[],"options":["Late Bottled Vintage Port","Vintage Port","Single Quinta Vintage Port","Colheita Port"],"certified":true,"shared":["Late Bottled Vintage Port","Vintage Port","Single Quinta Vintage Port","Colheita Port"]},
{"name":"Reading a label","tier":2,"code":"medium-381","a":"Estate bottled","q":"Which U.S. label term tells me the winery grew all the fruit in its AVA and made the wine on site?","why":"The winery must own or control the vineyards in its AVA and make the wine there from crushing through bottling.","needs":[],"options":["Estate bottled","Vinted and bottled by","Cellared and bottled by","Bottled by"],"certified":true},
{"name":"Reading a label","q":"If a California red names Cabernet Sauvignon as its only variety, what’s the minimum share of that grape?","a":"75%","tier":2,"code":"medium-402","needs":[],"options":["75%","85%","95%","100%"],"why":"The U.S. minimum for a single Cabernet Sauvignon varietal label is 75%. A producer can use more.","certified":true},
{"name":"Reading a label","q":"How much of the fruit must come from Napa Valley to use that AVA on a California wine label?","a":"85%","tier":2,"code":"medium-403","needs":[],"options":["85%","80%","95%","90%"],"why":"For the Napa Valley AVA, at least 85% of the grapes must come from inside its boundaries. The winery address is a separate detail.","certified":true},
{"name":"Rhône","tier":2,"code":"hard-46","q":"Which white grape can a Côte-Rôtie producer ferment alongside Syrah?","a":"Viognier","options":["Viognier","Roussanne","Marsanne","Grenache Blanc"],"why":"Viognier can join Syrah in Côte-Rôtie. When a producer uses both, the grapes ferment together.","needs":[],"certified":true},
{"name":"Rhône","tier":2,"code":"hard-48","q":"Which northern Rhône appellation requires its red wine to be entirely Syrah?","a":"Cornas","options":["Cornas","Côte-Rôtie","Hermitage","Saint-Joseph"],"why":"Cornas is exclusively red Syrah. The other three appellations permit some white grapes in their reds.","needs":[],"certified":true},
{"name":"Rhône","tier":2,"code":"hard-49","q":"Which two grapes are allowed in white Hermitage?","a":"Marsanne and Roussanne","options":["Marsanne and Roussanne","Viognier and Marsanne","Roussanne and Grenache Blanc","Viognier and Roussanne"],"why":"Marsanne and Roussanne are the permitted white varieties of Hermitage.","needs":[],"certified":true},
{"name":"Champagne","tier":2,"code":"medium-416","q":"This Champagne has 10 grams of sugar per liter. Which sweetness category fits?","a":"Champagne Brut","options":["Champagne Brut","Extra Brut","Extra Dry","Sec"],"why":"Brut is below 12 grams per liter. At 10 grams, this bottle is above the Extra Brut limit of 6.","needs":[],"certified":true,"shared":["Champagne Brut","Extra Brut","Extra Dry","Sec"]},
{"name":"Bordeaux estates","tier":2,"code":"medium-62","a":"Pauillac","q":"Which Médoc village could we visit to see both Château Latour and Château Lafite Rothschild?","why":"Both estates are in Pauillac in the Médoc.","needs":[],"options":["Pauillac","Margaux","Saint-Julien","Saint-Estèphe"],"shared":["Pauillac","Margaux","Saint-Julien","Saint-Estèphe"]},
{"name":"Bordeaux estates","tier":2,"code":"medium-63","a":"Sauternes","q":"What appellation will I see on the sweet grand vin of Château d’Yquem?","why":"Château d’Yquem is in Sauternes, famous for sweet wines made with grapes affected by noble rot.","needs":[],"options":["Sauternes","Barsac","Loupiac","Cadillac"]},
{"name":"Bordeaux estates","tier":2,"code":"medium-72","a":"Pessac-Léognan","q":"Which appellation should I see on a recent bottle of red Château Haut-Brion?","why":"Haut-Brion is in Pessac-Léognan, within the wider Graves district.","needs":[],"options":["Pessac-Léognan","Margaux","Pauillac","Saint-Émilion"]},
{"name":"Vineyard sites","tier":2,"code":"hard-1","q":"Why is a gravel bank in the Médoc a good spot for Cabernet Sauvignon after heavy rain?","a":"Water drains quickly around the roots","options":["Water drains quickly around the roots","Fine pores hold water near the surface","A dense layer slows water movement","Water rises steadily by capillary action"],"why":"Water moves readily through gravel. That drainage matters in Bordeaux’s rainy maritime climate.","needs":[]},
{"name":"Vineyard sites","tier":2,"code":"hard-2","q":"Which Bordeaux grape would you favor on a cooler site with heavy clay?","a":"Merlot","options":["Merlot","Cabernet Sauvignon","Petit Verdot","Carménère"],"why":"Merlot ripens earlier than Cabernet Sauvignon and has a long association with cool, moisture-retaining clay.","needs":[]},
{"name":"Vineyard sites","tier":2,"code":"hard-3","q":"We saw tiny shells in the Kimmeridgian marl in Chablis. What two materials make up that marl?","a":"Limestone and clay","options":["Limestone and clay","Sandstone and clay","Granite and sand","Flint and slate"],"why":"Much of Chablis sits on limestone and clay rich in marine fossils.","needs":[]},
{"name":"Vineyard sites","tier":2,"code":"hard-4","q":"What’s the pink rock that breaks down into sandy soil in Fleurie?","a":"Granite","options":["Granite","Sandstone","Schist","Limestone"],"why":"Pink granite dominates Fleurie. As it breaks down, it leaves coarse, sandy material among the vines.","needs":[]},
{"name":"Vineyard sites","tier":2,"code":"hard-5","q":"What’s the soft white stone they carve the cellars out of in Vouvray?","a":"Tuffeau","options":["Tuffeau","Silex","Falun","Poudingue"],"why":"Tuffeau is soft local limestone. Growers in Touraine have long hollowed it out for cellars.","needs":[]},
{"name":"Vineyard sites","tier":2,"code":"hard-6","q":"What do growers call those big rounded stones in Châteauneuf-du-Pape?","a":"Galets roulés","options":["Galets roulés","Caillottes","Lauzes","Grès"],"why":"Galets roulés are rounded stones carried and deposited by water. They cover some of the region’s best-known sites.","needs":[]},
{"name":"Vineyard sites","tier":2,"code":"hard-7","q":"What rock breaks down to form much of the soil on Condrieu’s steep slopes?","a":"Weathered granite","options":["Weathered granite","River terraces of rounded gravel","Clay over marine limestone","Layers of marl and sandstone"],"why":"The steep northern Rhône slopes around Condrieu are closely associated with decomposed granite.","needs":[]},
{"name":"Vineyard sites","tier":2,"code":"hard-8","q":"What’s the strong, dry northerly wind that blows down the Rhône Valley?","a":"Mistral","options":["Mistral","Tramontane","Sirocco","Levante"],"why":"The mistral is a strong, dry northerly wind funneled down the Rhône Valley.","needs":[]},
{"name":"Vineyard sites","tier":2,"code":"hard-10","q":"What’s the dark rock that splits into thin sheets on the steep banks of the Mosel?","a":"Slate","options":["Slate","Basalt","Quartzite","Sandstone"],"why":"Slate breaks into thin layers. It is common on the steep slopes of the Mosel.","needs":[]},
{"name":"Vineyard sites","tier":2,"code":"hard-11","q":"What’s the main rock the vines grow through on the steep slopes of the Douro’s Port country?","a":"Schist","options":["Schist","Granite","Sandstone","Quartzite"],"why":"Douro roots can follow cracks in the region’s layered schist.","needs":[]},
{"name":"Vineyard sites","tier":2,"code":"hard-13","q":"How do the Finger Lakes help delay autumn frost in nearby vineyards?","a":"Deep water releases stored summer heat","options":["Deep water releases stored summer heat","Winds over the lake dry out the buds","Lake breezes trap cold air on the slopes","Mist shades the vines before sunset"],"why":"Deep water cools slowly. When the air turns cold in autumn, heat from the lakes can moderate temperatures along their shores.","needs":[]},
{"name":"Vineyard sites","tier":2,"code":"hard-15","q":"Why might a spring frost hurt Chardonnay more than Cabernet Sauvignon in the next row?","a":"Chardonnay often starts growing earlier","options":["Chardonnay often starts growing earlier","Cabernet tends to reach flowering first","Chardonnay usually keeps its buds dormant longer","Cabernet produces its new leaves earlier"],"why":"Chardonnay usually breaks bud earlier. Once the shoots appear, they’re more vulnerable to a freeze.","needs":[]},
{"name":"Vineyard sites","tier":2,"code":"hard-16","q":"Cold rain in June left gaps in the bunches in Burgundy. Which stage of growth did it disrupt?","a":"Flowering and fruit set","options":["Flowering and fruit set","Budbreak","Véraison","Shoot dormancy"],"why":"Cold, wet weather at flowering can reduce fertilization and leave fewer berries on each cluster.","needs":[]},
{"name":"Vineyard sites","tier":2,"code":"hard-17","q":"Why do Sauternes growers want sunshine after a misty morning?","a":"It helps affected berries lose water","options":["It helps affected berries lose water","It cools the fruit and slows ripening","It thickens the skins after infection","It restores water lost overnight"],"why":"Morning moisture favors Botrytis. Drier afternoons help infected berries lose water and concentrate their juice.","needs":[]},
{"name":"Vineyard sites","tier":2,"code":"hard-18","q":"Why do pickers in Sauternes revisit the same bunch several times?","a":"Noble rot develops unevenly","options":["Noble rot develops unevenly","They select by berry size","They wait for the first frost","They separate sunlit and shaded fruit"],"why":"Pickers take berries at the right stage of noble rot and concentration. The rest stay on the vine for a later pass.","needs":[]},
{"name":"Bordeaux","tier":2,"code":"hard-19","q":"Which Bordeaux château was promoted to first growth in 1973?","a":"Château Mouton Rothschild","options":["Château Mouton Rothschild","Château Lafite Rothschild","Château Latour","Château Margaux"],"why":"Mouton Rothschild was promoted from second to first growth in 1973.","needs":[]},
{"name":"Bordeaux","tier":2,"code":"hard-20","q":"Which red first growth from the 1855 classification is outside the Médoc?","a":"Château Haut-Brion","options":["Château Haut-Brion","Château Margaux","Château Latour","Château Lafite Rothschild"],"why":"Haut-Brion is in Pessac-Léognan in Graves. The other four first growths are in the Médoc.","needs":[]},
{"name":"Bordeaux","tier":2,"code":"hard-21","q":"Why don’t I see a formal growth ranking on a Pomerol like Pétrus?","a":"Pomerol has no official ranking of its estates","options":["Pomerol has no official ranking of its estates","Pomerol ranks vineyards instead of estates","Its châteaux share a single classified tier","It uses the Saint-Émilion estate rankings"],"why":"Pomerol has no formal cru classification, even for highly regarded estates.","needs":[]},
{"name":"Bordeaux","tier":2,"code":"hard-26","q":"How does planting Merlot alongside Cabernet help in a wet Bordeaux autumn?","a":"Merlot ripens earlier, spreading harvest risk","options":["Merlot ripens earlier, spreading harvest risk","Cabernet ripens first, spreading harvest risk","Both varieties can be picked on the same day","Merlot’s thicker skins resist autumn rain"],"why":"Merlot usually ripens first. The producer can adjust the proportions according to how each variety performs.","needs":[]},
{"name":"Chablis","tier":2,"code":"hard-28","q":"Our Chablis says Les Clos. Where does that vineyard sit in the classification?","a":"Grand Cru","options":["Grand Cru","Premier Cru","Chablis village","Petit Chablis"],"why":"Les Clos is one of the named vineyard sites of Chablis Grand Cru.","needs":[]},
{"name":"Burgundy","tier":2,"code":"hard-29","q":"How can several Burgundy producers put the same Grand Cru vineyard on their labels?","a":"The rank follows the vineyard parcel","options":["The rank follows the vineyard parcel","The rank follows the bottling house","The rank goes to every grower in the village","The rank is reassessed after each harvest"],"why":"A classified vineyard can be divided among several owners. Each can bottle wine from their own parcel under the site’s name.","needs":[]},
{"name":"Loire and Alsace","tier":2,"code":"hard-43","q":"Which Alsace label term signals a selection of individual berries affected by noble rot?","a":"Sélection de Grains Nobles","options":["Sélection de Grains Nobles","Vendanges Tardives","Grand Cru","Vieilles Vignes"],"why":"Sélection de Grains Nobles denotes selected, concentrated fruit affected by Botrytis. Late harvest alone is less specific.","needs":[]},
{"name":"Loire and Alsace","tier":2,"code":"hard-44","q":"Which grape joins Riesling, Pinot Gris and Gewürztraminer in the classic Alsace Grand Cru quartet?","a":"Muscat","options":["Muscat","Pinot Blanc","Sylvaner","Chardonnay"],"why":"Muscat completes the traditional four. Individual vineyards can have exceptions to the general rules.","needs":[]},
{"name":"Italy","tier":2,"code":"hard-63","q":"What do growers in Chianti call the flaky shale we saw in the vineyards?","a":"Galestro","options":["Galestro","Alberese","Macigno","Terra rossa"],"why":"Galestro is a friable, flaky rock associated with many Sangiovese vineyards in Tuscany.","needs":[]},
{"name":"Italy","tier":2,"code":"hard-70","q":"Which grape has to join Corvina or Corvinone in a Valpolicella DOC blend?","a":"Rondinella","options":["Rondinella","Molinara","Oseleta","Croatina"],"why":"Rondinella must account for 5% to 30% of the vineyard mix for Valpolicella DOC. Molinara is optional.","needs":[]},
{"name":"Italy","tier":2,"code":"hard-74","q":"Why can neighboring vineyards on Etna have such different soils?","a":"Lava flows and ash of different ages","options":["Lava flows and ash of different ages","Layers of marine limestone between ash deposits","Glacial gravel mixed into volcanic sand","River terraces laid down over a single lava flow"],"why":"Etna’s lava flows and ash deposits date from different eruptions. Older material has had more time to break down into soil.","needs":[]},
{"name":"Spain and Portugal","tier":2,"code":"hard-78","q":"Why train Albariño so high in damp parts of Galicia that you can walk underneath the vines?","a":"To help air circulate through the bunches","options":["To help air circulate through the bunches","To draw more heat from the ground at night","To encourage the bunches to dry into raisins","To shield the fruit from humid sea breezes"],"why":"The high canopy lets air circulate around the fruit, helping it dry in damp Atlantic conditions.","needs":[]},
{"name":"Spain and Portugal","tier":2,"code":"hard-81","q":"Along with Macabeo and Parellada, which grape completes the classic Cava trio?","a":"Xarel·lo","options":["Xarel·lo","Chardonnay","Malvasía","Garnacha Blanca"],"why":"Xarel·lo, Macabeo and Parellada are the classic trio for Cava.","needs":[]},
{"name":"Spain and Portugal","tier":2,"code":"hard-84","q":"I smell vanilla, coconut and dill in this Rioja. Which barrel wood would you suspect first?","a":"American oak","options":["American oak","French oak","Slavonian oak","Hungarian oak"],"why":"American oak often gives Rioja hints of coconut and dill. They’re useful clues, though aromas alone can’t prove the origin.","needs":[]},
{"name":"Spain and Portugal","tier":2,"code":"hard-88","q":"What’s the Madeira aging method where casks spend years in warm lofts?","a":"Canteiro","options":["Canteiro","Estufagem","Solera","Soleo"],"why":"Canteiro relies on gradual warming in cask over time. Estufagem uses a more direct source of heat.","needs":[]},
{"name":"Central Europe","tier":2,"code":"hard-93","q":"Which German wine category rules out adding sugar to raise the alcohol level?","a":"Prädikatswein","options":["Prädikatswein","Qualitätswein without a Prädikat","Landwein","Deutscher Wein"],"why":"Enrichment by adding sugar to raise alcohol is prohibited for Prädikatswein.","needs":[]},
{"name":"North America","tier":2,"code":"hard-98","q":"Why choose Carneros for sparkling Pinot Noir and a warmer spot up the valley for Napa Cabernet?","a":"Bay fog helps Carneros fruit keep its acidity","options":["Bay fog helps Carneros fruit keep its acidity","The bay warms Carneros more than inland sites","Bay breezes cool the northern end more strongly","Cabernet needs less heat to ripen than Pinot"],"why":"Bay breezes and fog make Carneros useful for high-acid sparkling base wines. Inland warmth helps Cabernet ripen.","needs":[]},
{"name":"North America","tier":2,"code":"hard-101","q":"This Napa Valley wine says 2020. What’s the minimum share of grapes that must come from that vintage?","a":"95%","options":["95%","75%","90%","100%"],"why":"A U.S. wine bearing a viticultural area as its appellation needs at least 95% of its grapes from the stated year.","needs":[]},
{"name":"North America","tier":2,"code":"hard-103","q":"How does cool Pacific air reach so far into Santa Barbara County’s vineyards?","a":"East–west valleys open to the ocean","options":["East–west valleys open to the ocean","North–south valleys funnel air from the coast","A broad, low coastal plain extends far inland","Winds carry fog over a high coastal ridge"],"why":"The unusual east–west orientation of the coastal ranges gives ocean breezes and fog a route inland.","needs":[]},
{"name":"Southern Hemisphere","tier":2,"code":"hard-122","q":"What’s the name for Coonawarra’s red soil over limestone?","a":"Terra rossa","options":["Terra rossa","Terra fusca","Albariza","Terra preta"],"why":"Coonawarra is famous for a strip of iron-rich red soil above limestone.","needs":[]},
{"name":"Sweet and fortified wines","tier":2,"code":"hard-124","q":"Both our Fino and Port were fortified. Why is the Fino dry and the Port sweet?","a":"Its base wine fermented dry before fortification","options":["Its base wine fermented dry before fortification","It received its spirit earlier than the Port","The spirit added to the Port supplied its sugar","The Fino lost its sugar through evaporation"],"why":"Fino ferments dry before fortification. Adding spirit partway through Port’s fermentation leaves natural grape sugar.","needs":[]},
{"name":"Sweet and fortified wines","tier":2,"code":"hard-125","q":"On our way to Jerez the vineyards looked almost white. What’s that chalky soil called?","a":"Albariza","options":["Albariza","Arena","Barro","Pizarra"],"why":"Albariza is a pale, chalk-rich soil that stores water from winter rains for the dry growing season.","needs":[]},
{"name":"Sweet and fortified wines","tier":2,"code":"hard-127","q":"How do Fino and Oloroso age differently if both start with Palomino?","a":"Flor shields Fino while Oloroso ages with oxygen","options":["Flor shields Fino while Oloroso ages with oxygen","Flor shields Oloroso while Fino ages with oxygen","Both age under flor, but Fino stays there longer","Both age without flor, but Oloroso stays longer"],"why":"The yeast layer limits oxygen contact in Fino. Oxidative aging gives Oloroso a deeper color and richer nutty character.","needs":[]},
{"name":"Sweet and fortified wines","tier":2,"code":"hard-128","q":"Why fortify a Fino to a lower strength than an Oloroso?","a":"Flor can thrive at the lower strength","options":["Flor can thrive at the lower strength","A lower strength speeds up oxidative aging","It preserves more unfermented grape sugar","It keeps the wine from developing a yeast film"],"why":"Flor can thrive at the usual Fino strength. Fortifying to the higher strength typical of Oloroso discourages that yeast.","needs":[]},
{"name":"Sweet and fortified wines","tier":2,"code":"hard-130","q":"What does the age on a 20 Year Old Tawny Port tell me about the blend?","a":"The blend shows the character of that age","options":["The blend shows the character of that age","The youngest component is at least 20 years old","The oldest component must be 20 years old","The cask and bottle aging add up to 20 years"],"why":"An age indication describes the approved maturity profile of the blend. Individual components can be younger or older.","needs":[]},
{"name":"In the cellar","tier":2,"code":"hard-137","q":"Which new barrel gives the most wood contact per liter, with the same shape and toast level?","a":"225 liters","options":["225 liters","300 liters","450 liters","500 liters"],"why":"A smaller barrel has more wood surface for each liter of wine. With equal aging time, that can make the oak stand out.","needs":[]},
{"name":"In the cellar","tier":2,"code":"hard-139","q":"Why keep the last pressings of a red separate from the free-run wine?","a":"It can add extra tannin and grip","options":["It can add extra tannin and grip","It usually has a much softer texture","Pressing strips out much of the alcohol","It usually contains very little skin material"],"why":"Pressing can extract extra tannin from solids. Keeping press wine separate lets the winemaker choose how much to blend back.","needs":[]},
{"name":"In the cellar","tier":2,"code":"hard-141","q":"The winery used bentonite to keep a white clear in warm weather. What did it remove?","a":"Unstable proteins","options":["Unstable proteins","Tartrate crystals","Dissolved oxygen","Residual sugar"],"why":"Bentonite binds proteins that could turn a white wine hazy in warm conditions. Tartrate crystals are a separate stability issue.","needs":[]},
{"name":"In the cellar","tier":2,"code":"hard-142","q":"How could a winemaker stop fermentation in a still white and keep some natural grape sugar?","a":"Chill the wine and filter out the yeast","options":["Chill the wine and filter out the yeast","Rack it into fresh oak and stir the lees","Warm the wine and add yeast nutrients","Encourage malolactic conversion"],"why":"Cooling slows fermentation. Removing yeast and stabilizing the wine can preserve residual sugar without fortification.","needs":[]},
{"name":"Table service","tier":2,"code":"hard-159","q":"I’m serving Fino first and Vintage Port later. Which temperatures would you aim for, in that order?","a":"45°F then 60°F","options":["45°F then 60°F","55°F then 45°F","60°F then 55°F","55°F then 65°F"],"why":"Fino is especially refreshing at about 43–46°F. Vintage Port generally shows better around cool cellar temperature.","needs":[]},
{"name":"Sake","tier":2,"code":"hard-163","q":"In sake brewing, starch turns to sugar as yeast makes alcohol in the same tank. What’s that process called?","a":"Multiple parallel fermentation","options":["Multiple parallel fermentation","Sequential saccharification and fermentation","Secondary fermentation in the tank","Spontaneous fermentation"],"why":"Koji enzymes release sugars from rice starch while yeast converts those sugars into alcohol in the same mash.","needs":[],"drink":"sake","certified":true},
{"name":"Beer & cider","tier":2,"code":"hard-165","q":"How can a brewer get lots of fresh hop aroma with little extra bitterness?","a":"Add hops near the end of the boil or afterward","options":["Add hops near the end of the boil or afterward","Boil the hops longer to release their oils","Add all the hops at the start of the mash","Use a larger dose halfway through the boil"],"why":"Early additions usually contribute more bitterness. Late additions and dry hopping help preserve aromatic oils.","needs":[],"drink":"beer","certified":true},
{"tier":2,"code":"hard-169","needs":[],"q":"Why use a two-prong opener for the fragile cork in an old Bordeaux?","a":"It grips the sides without piercing the center","options":["It grips the sides without piercing the center","It supports the cork with a central screw","It uses air pressure to lift the cork","It loosens the cork by warming the glass"],"why":"The two blades slide between cork and glass so you can ease the cork out without piercing its center.","name":"Table service"},
{"tier":2,"code":"hard-172","needs":[],"q":"This smells like a struck match. What else would point to excess sulfur dioxide?","a":"A sharp, irritating sensation in the nose","options":["A sharp, irritating sensation in the nose","A musty smell and muted fruit","A vinegary smell with a solvent edge","A barnyard smell with a medicinal note"],"why":"Excess free sulfur dioxide can smell pungent and irritate the nose. A smoky note alone is inconclusive.","name":"Tasting"},
{"tier":2,"code":"hard-174","name":"Bordeaux estates","needs":[],"q":"Cheval Blanc borders Pomerol. Which appellation is on its main red?","options":["Saint-Émilion Grand Cru","Pomerol","Lalande-de-Pomerol","Montagne-Saint-Émilion"],"a":"Saint-Émilion Grand Cru","why":"Château Cheval Blanc sits in Saint-Émilion on the Pomerol boundary. Its red grand vin carries the Saint-Émilion Grand Cru appellation."},
{"tier":2,"code":"hard-175","name":"Bordeaux estates","needs":[],"q":"Which grape does Château Margaux use for Pavillon Blanc?","options":["Sauvignon Blanc","Sémillon","Muscadelle","Sauvignon Gris"],"a":"Sauvignon Blanc","why":"Pavillon Blanc du Château Margaux is made entirely from Sauvignon Blanc."},
{"tier":2,"code":"hard-176","name":"Bordeaux estates","needs":[],"q":"Which first growth began commissioning a new label design each vintage in 1945?","options":["Château Mouton Rothschild","Château Lafite Rothschild","Château Latour","Château Haut-Brion"],"a":"Château Mouton Rothschild","why":"Château Mouton Rothschild began its annual tradition of illustrated labels in 1945."},
{"name":"Bordeaux estates","tier":2,"code":"hard-177","q":"What kind of Bordeaux should I expect from Château Ausone?","a":"A Right Bank red with Cabernet Franc and Merlot","options":["A Right Bank red with Cabernet Franc and Merlot","A Left Bank red led by Cabernet Sauvignon","A Right Bank red led by Cabernet Sauvignon","A Left Bank red with Merlot and Petit Verdot"],"why":"Ausone is in Saint-Émilion on the Right Bank. Cabernet Franc and Merlot are central to its dry red wine.","needs":[]},
{"name":"Bordeaux estates","tier":2,"code":"hard-178","q":"How does Saint-Émilion classify its top estates compared with the Médoc?","a":"It has a separate ranking reviewed periodically","options":["It has a separate ranking reviewed periodically","It uses the original Médoc list","It gives permanent ranks to vineyards","Its classified estates all share one rank"],"why":"Saint-Émilion has a separate classification that is reviewed periodically. An estate’s status can change.","needs":[]},
{"name":"In the vineyard","tier":2,"code":"hard-179","q":"On a clear, still night, why did frost damage the vines at the bottom of the hill but spare the slope?","a":"Cold air flowed down and pooled at the bottom","options":["Cold air flowed down and pooled at the bottom","Cold air rose and pushed warm air downhill","Valley soil stored more heat overnight","The slope lost heat faster than the valley"],"why":"Cold air is denser and can drain downhill into pockets. A mid-slope site can escape the worst of a radiation frost.","needs":[]},
{"name":"In the vineyard","tier":2,"code":"hard-180","q":"Our grower ran sprinklers through a frost. How can ice forming on the buds help protect them?","a":"Water releases heat as it freezes","options":["Water releases heat as it freezes","Ice reflects cold air away from the buds","The spray lowers the freezing point of the sap","Moving droplets draw heat from the roots"],"why":"As more water freezes, it releases heat that can keep the buds near freezing. The water supply has to continue while protection is needed.","needs":[]},
{"name":"In the vineyard","tier":2,"code":"hard-182","q":"I saw one long fruiting cane and one short renewal spur per vine in Burgundy. Which pruning system is that?","a":"Guyot simple","options":["Guyot simple","Guyot double","Cordon de Royat","Gobelet"],"why":"In single Guyot, one cane bears the crop. Shoots on the short spur provide wood for the following year.","needs":[]},
{"name":"In the vineyard","tier":2,"code":"hard-184","q":"The sugar was right, but the grower said the skins and seeds still tasted green. What was she waiting for?","a":"Phenolic ripeness","options":["Phenolic ripeness","The start of véraison","A drop in potential alcohol","An increase in malic acidity"],"why":"Sugar can build up before the tannins in the skins and seeds lose their harsh, green character.","needs":[]},
{"name":"In the cellar","tier":2,"code":"hard-189","q":"When bacteria soften the acidity in Chardonnay, which acid do they convert and what do they produce?","a":"Malic into lactic","options":["Malic into lactic","Lactic into malic","Malic into tartaric","Tartaric into lactic"],"why":"Bacteria convert sharper malic acid into softer lactic acid and release carbon dioxide.","needs":[]},
{"name":"Sparkling wine","tier":2,"code":"hard-194","q":"How does Champagne’s chalk help vines through a dry summer?","a":"Its pores release stored water gradually","options":["Its pores release stored water gradually","It seals moisture into the topsoil","It keeps a pool of water at the surface","It draws water up through shallow roots"],"why":"Porous chalk stores moisture while allowing excess water to drain. That reserve helps vines through dry spells.","needs":[]},
{"name":"Bordeaux estates","tier":2,"code":"hard-202","q":"What was Château d’Yquem’s unique rank in the 1855 classification?","a":"Premier Cru Supérieur","options":["Premier Cru Supérieur","Premier Cru","Deuxième Cru","Premier Grand Cru Classé A"],"why":"Yquem stands alone as Premier Cru Supérieur in the Sauternes and Barsac list, above the first growths.","needs":[],"certified":true},
{"name":"Bordeaux estates","tier":2,"code":"hard-203","q":"Which Médoc village is home to the pagodas at Cos d’Estournel?","a":"Saint-Estèphe","options":["Saint-Estèphe","Pauillac","Moulis-en-Médoc","Margaux"],"why":"Cos d’Estournel is a second growth in Saint-Estèphe, just north of Pauillac.","needs":[],"certified":true},
{"name":"Bordeaux estates","tier":2,"code":"hard-204","q":"How did Léoville Barton and Langoa Barton compare in the 1855 classification?","a":"Léoville second, Langoa third","options":["Léoville second, Langoa third","Léoville third, Langoa second","Both second growths","Both third growths"],"why":"Both estates are in Saint-Julien. Léoville Barton was classified second and Langoa Barton third.","needs":[],"certified":true},
{"name":"Bordeaux estates","tier":2,"code":"hard-205","q":"Which of these châteaux is both a second growth and in Margaux?","a":"Château Rauzan-Ségla","options":["Château Rauzan-Ségla","Château Léoville Barton","Château Cos d’Estournel","Château Margaux"],"why":"Rauzan-Ségla is a second growth in Margaux. Château Margaux is a first growth, and the other two estates are in different communes.","needs":[],"certified":true},
{"name":"Bordeaux estates","tier":2,"code":"hard-206","q":"Which first growth calls the vineyard at the heart of the estate L’Enclos?","a":"Château Latour","options":["Château Latour","Château Haut-Brion","Château Margaux","Château Mouton Rothschild"],"why":"Latour selects the fruit for its grand vin from old vines within L’Enclos at Pauillac.","needs":[],"certified":true},
{"name":"Bordeaux estates","tier":2,"code":"hard-207","q":"Pape Clément’s red is a Cru Classé de Graves. How does the classification treat its white?","a":"No, the white has no classification of its own","options":["No, the white has no classification of its own","Yes, the whole estate shares one classification","No, only reds qualify in Graves","Yes, both wines are listed separately"],"why":"The Graves list recognizes red and white wines separately. Château Pape Clément appears on the red list only.","needs":[],"certified":true},
{"name":"Chablis","tier":2,"code":"hard-208","q":"Where are the seven named Chablis Grands Crus in relation to the Serein River?","a":"All seven on the right bank","options":["All seven on the right bank","All seven on the left bank","Six on the right, Les Clos on the left","Six on the left, Blanchot on the right"],"why":"All seven climats share a hillside on the right bank of the Serein. You can visit the whole group without changing banks.","needs":[],"certified":true},
{"name":"Chablis","tier":2,"code":"hard-209","q":"I’ve tried Les Clos. Which other Chablis vineyard here is also a Grand Cru?","a":"Vaudésir","options":["Vaudésir","Fourchaume","Montée de Tonnerre","Vaillons"],"why":"Vaudésir is one of the seven Chablis Grand Cru climats. The other three are Premier Cru names.","needs":[],"certified":true},
{"name":"Chablis","tier":2,"code":"hard-210","q":"Where in Chablis am I most likely to find Portlandian limestone?","a":"On the higher plateaus of Petit Chablis","options":["On the higher plateaus of Petit Chablis","On the slope of Les Clos","On the hillside of Vaudésir","On the slopes of Montée de Tonnerre"],"why":"Petit Chablis often occupies higher ground with Portlandian limestone. Kimmeridgian marl is typical of the main cru slopes.","needs":[],"certified":true},
{"name":"Chablis","tier":2,"code":"hard-211","q":"We walked from Vaillons to Montmains in Chablis. Which bank and rank do they share?","a":"Both are left-bank Premier Crus","options":["Both are left-bank Premier Crus","Both are right-bank Premier Crus","Both are Grand Cru sites","Both are on the Petit Chablis plateau"],"why":"Vaillons and Montmains are Premier Cru names on the left bank of the Serein, opposite the Grand Cru hillside.","needs":[],"certified":true},
{"name":"Burgundy","tier":2,"code":"hard-214","q":"Which two villages share the Montrachet Grand Cru vineyard?","a":"Puligny-Montrachet and Chassagne-Montrachet","options":["Puligny-Montrachet and Chassagne-Montrachet","Puligny-Montrachet and Meursault","Chassagne-Montrachet and Santenay","Meursault and Volnay"],"why":"The Montrachet vineyard straddles Puligny and Chassagne. Both villages added the vineyard’s name to their own.","needs":[],"certified":true},
{"name":"Burgundy","tier":2,"code":"hard-215","q":"Which Burgundy village should I visit to see the Romanée-Conti vineyard?","a":"Vosne-Romanée","options":["Vosne-Romanée","Gevrey-Chambertin","Chambolle-Musigny","Morey-Saint-Denis"],"why":"Romanée-Conti is a Grand Cru vineyard in Vosne-Romanée in the Côte de Nuits.","needs":[],"certified":true},
{"name":"Champagne","tier":2,"code":"hard-216","q":"My Champagne has RM in small print on the label. Who made it?","a":"A grower who makes and sells their own Champagne","options":["A grower who makes and sells their own Champagne","A cooperative bottling wine for its members","A retailer selling a private label","A house buying fruit to make its blend"],"why":"RM stands for récoltant-manipulant. It identifies a grower making and marketing Champagne from their own harvest.","needs":[],"certified":true},
{"name":"Champagne","tier":2,"code":"hard-217","q":"What’s included in Champagne’s UNESCO World Heritage listing for winemaking?","a":"Hillsides, houses and cellars","options":["Hillsides, houses and cellars","Cathedrals, abbeys and vineyards","Chalk quarries and Roman roads","Vineyards, presses and cooperatives"],"why":"The World Heritage site links historic vineyard slopes with Champagne houses and their cellars in places including Reims and Épernay.","needs":[],"certified":true,"related":"rev-hard-217"},
{"name":"Champagne","tier":2,"code":"hard-218","q":"Roughly how much pressure is in a typical bottle of Champagne at room temperature?","a":"5 to 6 bar","options":["5 to 6 bar","1 to 2 bar","3 to 4 bar","8 to 9 bar"],"why":"A typical bottle of Champagne holds around five to six bar of pressure. Keep control of the cork throughout opening.","needs":[],"certified":true},
{"name":"Italian estates","tier":2,"code":"hard-219","q":"Which two grapes did Tenuta San Guido blend for its 2021 Sassicaia?","a":"Cabernet Sauvignon and Cabernet Franc","options":["Cabernet Sauvignon and Cabernet Franc","Sangiovese and Merlot","Cabernet Sauvignon and Petit Verdot","Sangiovese and Cabernet Franc"],"why":"Tenuta San Guido blended Cabernet Sauvignon and Cabernet Franc for Sassicaia on Tuscany’s Bolgheri coast.","needs":[],"certified":true},
{"name":"Italian estates","tier":2,"code":"hard-220","q":"Which grape is the star of Masseto’s clay hillside in Tuscany?","a":"Merlot","options":["Merlot","Sangiovese","Cabernet Sauvignon","Syrah"],"why":"Merlot is the signature grape of Masseto’s clay-rich vineyard. The precise blend can vary with the vintage.","needs":[],"certified":true},
{"name":"Italian estates","tier":2,"code":"hard-221","q":"Tignanello blends Tuscan and Bordeaux grapes. Which local variety leads the blend?","a":"Sangiovese","options":["Sangiovese","Canaiolo","Colorino","Ciliegiolo"],"why":"Antinori’s Tignanello is based on Sangiovese, joined by Cabernet Sauvignon and Cabernet Franc.","needs":[],"certified":true},
{"name":"Italian estates","tier":2,"code":"hard-222","q":"I see Produttori del Barbaresco on several vineyard labels. Who are the Produttori?","a":"A cooperative of local growers","options":["A cooperative of local growers","A family estate with several vineyards","A merchant buying finished wines","The local growers’ regulatory council"],"why":"The cooperative’s members grow Nebbiolo in Barbaresco. Its wines include individual vineyard bottlings in selected vintages.","needs":[],"certified":true},
{"name":"Italian wine law","tier":2,"code":"hard-223","q":"Same vintage, no Riserva. Which can be released first, Barolo or Barbaresco, and by how much?","a":"Barbaresco, by a year","options":["Barbaresco, by a year","Barolo, by a year","Barbaresco, by six months","Barolo, by six months"],"why":"Barbaresco requires 26 months of aging and Barolo 38. Both clocks start on November 1 of the harvest year.","needs":[],"certified":true},
{"name":"Italian wine law","tier":2,"code":"hard-224","q":"What’s the minimum bottle aging for a Brunello di Montalcino that isn’t a Riserva?","a":"Four months","options":["Four months","Six months","Twelve months","There’s no bottle minimum"],"why":"Regular Brunello di Montalcino must spend at least four months in bottle. Riserva requires at least six.","needs":[],"certified":true},
{"name":"Italian wine law","tier":2,"code":"hard-225","q":"My Chianti Classico Annata includes Merlot. What’s the minimum share of Sangiovese?","a":"80%","options":["80%","70%","90%","100%"],"why":"Chianti Classico Annata requires at least 80% Sangiovese. Other permitted red grapes can make up the balance.","needs":[],"certified":true},
{"name":"Spain and Portugal","tier":2,"code":"hard-226","q":"My red Rioja spent two years in oak and one in bottle. What’s the highest aging category it could qualify for?","a":"Reserva","options":["Reserva","Crianza","Gran Reserva","Only Genérico"],"why":"Red Reserva needs at least 36 months overall, including at least 12 in oak and six in bottle. Three years falls short of Gran Reserva.","needs":[],"certified":true},
{"name":"Spain and Portugal","tier":2,"code":"hard-227","q":"Our tawny came from a single harvest and spent decades in cask. Which Port style was it?","a":"Colheita Port","options":["Colheita Port","Vintage Port","Late Bottled Vintage Port","20 Year Old Tawny Port"],"why":"Colheita comes from one harvest and spends at least seven years in wood. Extended cask aging gives it a tawny character.","needs":[],"certified":true,"shared":["Colheita Port","Vintage Port","Late Bottled Vintage Port","20 Year Old Tawny Port"]},
{"name":"Spain and Portugal","tier":2,"code":"hard-228","q":"Which Sherry combines the delicate nose of Amontillado with the weight of Oloroso?","a":"Palo Cortado","options":["Palo Cortado","Amontillado","Oloroso","Manzanilla"],"why":"Palo Cortado is known for combining Amontillado-like aromatic finesse with the rounder body of Oloroso.","needs":[],"certified":true,"shared":["Palo Cortado","Amontillado","Oloroso","Manzanilla"]},
{"name":"Spain and Portugal","tier":2,"code":"hard-229","q":"After drawing Sherry from the solera, which tier of casks replenishes it?","a":"The first criadera","options":["The first criadera","The second criadera","The third criadera","The fourth criadera"],"why":"The first criadera feeds the solera. Each successive younger tier replenishes the one before it.","needs":[],"certified":true},
{"name":"German wine","tier":2,"code":"hard-230","q":"I see GG on a Riesling from a VDP producer. What does that tell me about the site and style?","a":"A dry wine from a top-ranked vineyard","options":["A dry wine from a top-ranked vineyard","A dry wine from the village tier","A sweet wine from a top-ranked vineyard","A dry blend from several villages"],"why":"GG stands for Grosses Gewächs. In the VDP system it’s a dry wine from a Grosse Lage vineyard.","needs":[],"certified":true},
{"name":"New World estates","tier":2,"code":"hard-231","q":"Who partnered with Baron Philippe de Rothschild to start Opus One in Napa?","a":"Robert Mondavi","options":["Robert Mondavi","Warren Winiarski","Paul Draper","André Tchelistcheff"],"why":"Robert Mondavi and Baron Philippe de Rothschild founded Opus One in Napa Valley.","needs":[],"certified":true},
{"name":"New World estates","tier":2,"code":"hard-232","q":"Which California appellation is home to Ridge’s Monte Bello vineyard?","a":"Santa Cruz Mountains","options":["Santa Cruz Mountains","Santa Lucia Highlands","Mount Veeder","Howell Mountain"],"why":"Ridge’s Monte Bello vineyard is high in the Santa Cruz Mountains, overlooking the San Francisco Bay area.","needs":[],"certified":true},
{"name":"New World estates","tier":2,"code":"hard-233","q":"Which Burgundy producer started making Oregon Pinot Noir in the Dundee Hills in the 1980s?","a":"Domaine Drouhin Oregon","options":["Domaine Drouhin Oregon","The Eyrie Vineyards","Erath","Ponzi Vineyards"],"why":"The Drouhin family of Burgundy established its Oregon estate in the Dundee Hills of the Willamette Valley.","needs":[],"certified":true},
{"name":"New World estates","tier":2,"code":"hard-234","q":"Why does Penfolds Grange often say South Australia instead of naming a single vineyard?","a":"It draws Shiraz from several regions","options":["It draws Shiraz from several regions","It uses only Shiraz from one Barossa vineyard","It blends Cabernet from several regions","It uses one Shiraz vineyard in Coonawarra"],"why":"Grange is built around Shiraz from several vineyards and regions. Some vintages also include Cabernet Sauvignon.","needs":[],"certified":true},
{"name":"Sake","tier":2,"code":"hard-235","q":"This sake says seimaibuai 60%. How much of the original rice weight was polished away?","a":"40%","options":["40%","60%","30%","50%"],"why":"The polishing ratio gives the percentage of the original rice weight remaining. If 60% remains, 40% was removed.","needs":[],"certified":true,"drink":"sake"},
{"name":"Sake","tier":2,"code":"hard-236","q":"What’s the maximum share of the original rice weight that can remain after polishing for Daiginjo?","a":"50%","options":["50%","60%","70%","80%"],"why":"Daiginjo requires a polishing ratio of 50% or less. Some brewers mill the rice considerably further.","needs":[],"certified":true,"drink":"sake"},
{"name":"Tasting","tier":2,"code":"hard-237","q":"A blind red is pale and floral but really grips my gums. Which Piedmont grape fits best?","a":"Nebbiolo","options":["Nebbiolo","Barbera","Dolcetto","Brachetto"],"why":"Nebbiolo is especially known for a pale color with pronounced tannin. Its rose and tar notes can help confirm the call.","needs":[],"certified":true},
{"name":"Tasting","tier":2,"code":"hard-238","q":"This white smells of roses and lychee. Which palate clues favor Gewürztraminer over Riesling?","a":"A broad texture with relatively gentle acidity","options":["A broad texture with relatively gentle acidity","A light body with piercing acidity","A light body with relatively gentle acidity","A broad texture with piercing acidity"],"why":"Gewürztraminer often feels full and soft beside Riesling. The texture and acidity help confirm the impression from the aromas.","needs":[],"certified":true},
{"name":"Tasting","tier":2,"code":"hard-239","q":"Which part of a Syrah grape holds most of the compound that smells like cracked pepper?","a":"The skins","options":["The skins","The seeds","The pulp","The juice between the cells"],"why":"Rotundone gives Syrah its black pepper scent. It concentrates in the berry skins, so contact with those skins matters.","needs":[],"certified":true},
{"code":"hard-241","tier":2,"name":"Tasting","q":"We’re comparing two pale, floral reds. Which order takes us from silky tannins to a much firmer grip?","a":"Volnay then Barolo","options":["Volnay then Barolo","Barolo then Volnay","Barbaresco then Volnay","Barolo then Fleurie"],"why":"Volnay’s Pinot Noir generally has finer, gentler tannins. Barolo’s Nebbiolo can look just as pale while feeling much more astringent.","needs":[],"certified":true},
{"code":"hard-242","tier":2,"name":"Tasting","q":"I guessed Gewürztraminer from the perfume. Which white better fits a light body, sharp acidity and lime?","a":"Mosel Riesling","options":["Mosel Riesling","Alsace Pinot Gris","Condrieu","Mendoza Torrontés"],"why":"Mosel Riesling often combines lime, brisk acidity and a light body. The other aromatic whites here tend to feel broader.","needs":[],"certified":true},
{"code":"hard-243","tier":2,"name":"Tasting","q":"Both whites smell of lemon. The first has gooseberry and herbs, the second green apple and chalk. Which order fits?","a":"Sancerre then Chablis","options":["Sancerre then Chablis","Chablis then Sancerre","Chablis then Marlborough Sauvignon Blanc","Pouilly-Fuissé then Sancerre"],"why":"Herbal gooseberry notes favor the Sauvignon Blanc of white Sancerre. The more restrained, apple-scented glass fits a young Chablis.","needs":[],"certified":true},
{"code":"hard-244","tier":2,"name":"Tasting","q":"My dry white feels creamy. Which clue points more to time on the lees than to new oak?","a":"A doughy aroma with a rounded middle","options":["A doughy aroma with a rounded middle","Coconut and sweet spice","Cedar and a drying finish","Char and toasted wood"],"why":"Fine lees can lend a broader texture and a bread-like aroma. Coconut, cedar and char would give more support to a barrel explanation.","needs":[],"certified":true},
{"code":"hard-246","tier":2,"name":"Tasting","q":"Both reds smell leafy. One has raspberry and gentle tannins, the next cassis and cedar. Which order fits?","a":"Chinon then Pauillac","options":["Chinon then Pauillac","Pauillac then Chinon","Napa Cabernet then Bourgueil","Margaux then Chinon"],"why":"Chinon’s Cabernet Franc often shows leafy red fruit. Pauillac’s Cabernet Sauvignon tends toward darker fruit and firmer tannins.","needs":[],"certified":true},
{"code":"hard-247","tier":2,"name":"Tasting","q":"Both Riojas smell of vanilla. Which clues would tell me more about bottle age?","a":"Dried fruit, leather and softening tannins","options":["Dried fruit, leather and softening tannins","A distinct coconut and dill note","Stronger toast and vanilla aromas","A more pronounced fresh cedar aroma"],"why":"A barrel can add vanilla early on. Dried fruit, savory notes and softening tannins together give better clues to maturity.","needs":[],"certified":true},
{"code":"hard-248","tier":2,"name":"Tasting","q":"Both Chardonnays saw new oak. Which clues point to the cooler growing site?","a":"Tart apple, higher acidity and less alcohol","options":["Tart apple, higher acidity and less alcohol","Pineapple, softer acidity and more alcohol","Stronger vanilla and deeper toast","More butter and a creamier texture"],"why":"Cooler conditions help preserve acidity and slow sugar buildup. The winemaker can influence vanilla and butter aromas.","needs":[],"certified":true},
{"code":"hard-249","tier":2,"name":"Tasting","q":"Which compound gives aged Riesling that petrol smell?","a":"TDN","options":["TDN","TCA","Rotundone","Diacetyl"],"why":"TDN can build up as Riesling ages. TCA smells musty, rotundone smells peppery and diacetyl smells buttery.","needs":[],"certified":true},
{"code":"hard-250","tier":2,"name":"Tasting","q":"What’s the name for the pigments behind that deep purple color in young Malbec?","a":"Anthocyanins","options":["Anthocyanins","Catechins","Carotenoids","Chlorophylls"],"why":"Anthocyanins give young reds much of their color. Acidity affects the shade you see in the glass.","needs":[],"certified":true},
{"code":"hard-251","tier":2,"name":"Tasting","q":"Which compound can give young Beaujolais that banana candy aroma?","a":"Isoamyl acetate","options":["Isoamyl acetate","Ethyl acetate","Diacetyl","Vanillin"],"why":"Isoamyl acetate is an ester with a banana-like smell. It can stand out in fruity young wines such as Beaujolais.","needs":[],"certified":true},
{"code":"hard-252","tier":2,"name":"Tasting","q":"Both whites smell floral. Which clues favor Salta Torrontés over an off-dry Mosel Kabinett?","a":"Orange blossom, a fuller body and more alcohol","options":["Orange blossom, a fuller body and more alcohol","Lime, low alcohol and noticeable sweetness","Baked apple, a full body and a sweet finish","Jasmine, a light body and very low alcohol"],"why":"Torrontés can smell very floral while tasting dry and relatively full. An off-dry Mosel Kabinett usually has less alcohol.","needs":[],"certified":true},
{"code":"hard-253","tier":2,"name":"Table service","q":"Our old red has sediment and fades quickly once open. How should we prepare it for tomorrow’s dinner?","a":"Stand it up now and decant just before service","options":["Stand it up now and decant just before service","Stand it up now and decant tomorrow morning","Decant tonight and leave it open until dinner","Stand it up at dinner and decant it quickly"],"why":"Let the deposit settle overnight. A gentle decant just before service separates the wine without prolonged air exposure.","needs":[],"certified":true},
{"code":"hard-254","tier":2,"name":"Table service","q":"We’ve opened two young reds from the same year. How can we tell which needs more air?","a":"Taste small samples again after a few minutes","options":["Taste small samples again after a few minutes","Give the more tannic wine an extra hour","Air the wine with more new oak first","Give the higher-alcohol wine longer to breathe"],"why":"Retaste a small pour of each. See whether the aromas open up or fade before deciding how much air to give either bottle.","needs":[],"certified":true},
{"code":"hard-255","tier":2,"name":"Table service","q":"Our red still smells musty in a clean glass. How can we check for a problem with just this bottle?","a":"Open and compare a second bottle of that wine","options":["Open and compare a second bottle of that wine","Swirl it vigorously to drive off any cork taint","Strain a sample to remove cork particles","Compare it with an older vintage"],"why":"Check a second bottle of the same wine after ruling out the glass. Air alone won’t reliably remove cork taint.","needs":[],"certified":true},
{"code":"hard-256","tier":2,"name":"Table service","q":"The rotten egg smell faded after a swirl. What would you try before decanting the whole bottle?","a":"Compare an aired sample with a fresh pour","options":["Compare an aired sample with a fresh pour","Check the wine for dissolved carbon dioxide","Compare chilled samples at two temperatures","Check the cork for signs of wine seepage"],"why":"Some volatile sulfur odors dissipate with air. Comparing samples lets you check the effect of aeration without exposing the entire bottle.","needs":[],"certified":true},
{"code":"hard-258","tier":2,"name":"Table service","q":"An old red has sediment along one side in its basket. How would you decant it for service right now?","a":"Keep that side down and pour slowly once","options":["Keep that side down and pour slowly once","Turn the deposit to the top before pouring","Stand the bottle up and pour immediately","Pause and stand it upright between pours"],"why":"Sudden changes of angle or rotation can disturb the deposit. Keep the settled side down and watch the shoulder as the wine flows.","needs":[],"certified":true},
{"code":"hard-259","tier":2,"name":"Chablis","q":"Which of the seven named Chablis Grands Crus covers the most land?","a":"Les Clos","options":["Les Clos","Grenouilles","Valmur","Vaudésir"],"why":"Les Clos covers about 26 hectares, making it the largest of the seven Grand Cru climats.","needs":[],"certified":true},
{"code":"hard-260","tier":2,"name":"Chablis","q":"How do Vaillons and Valmur compare in the Chablis hierarchy?","a":"Vaillons is Premier Cru and Valmur is Grand Cru","options":["Vaillons is Premier Cru and Valmur is Grand Cru","Vaillons is Grand Cru and Valmur is Premier Cru","Both are Premier Cru","Both are Grand Cru"],"why":"Vaillons is a left-bank Premier Cru. Valmur is one of the seven Grand Cru climats on the right bank of the Serein.","needs":[],"certified":true},
{"code":"hard-261","tier":2,"name":"Chablis","q":"How did Mont de Milieu in Chablis get its name?","a":"It marked the Champagne–Burgundy boundary","options":["It marked the Champagne–Burgundy boundary","It sits halfway from Chablis to Auxerre","It straddles two appellation levels","It marks the middle of the Grand Cru slope"],"why":"The hillside stood between two jurisdictions. Chablis once belonged to the County of Champagne and Fleys to the Duchy of Burgundy.","needs":[],"certified":true},
{"code":"hard-262","tier":2,"name":"Bordeaux estates","q":"Which three red first growths share the same Bordeaux appellation today?","a":"Lafite Rothschild, Latour and Mouton Rothschild","options":["Lafite Rothschild, Latour and Mouton Rothschild","Latour, Margaux and Haut-Brion","Margaux, Mouton Rothschild and Latour","Haut-Brion, Lafite Rothschild and Margaux"],"why":"Lafite, Latour and Mouton are all in Pauillac. Château Margaux is in Margaux and Haut-Brion is in Pessac-Léognan.","needs":[],"certified":true},
{"code":"hard-263","tier":2,"name":"Bordeaux estates","q":"Whose art appeared on Mouton Rothschild’s label in 1973, the year it became a first growth?","a":"Pablo Picasso","options":["Pablo Picasso","Salvador Dalí","Marc Chagall","Joan Miró"],"why":"The 1973 label reproduced a work by Picasso. It marked Mouton Rothschild’s promotion to first growth and the year of Picasso’s death.","needs":[],"certified":true},
{"code":"hard-264","tier":2,"name":"Bordeaux estates","q":"Which pair gives us a Médoc first growth and the only Premier Cru Supérieur of Sauternes?","a":"Château Latour and Château d’Yquem","options":["Château Latour and Château d’Yquem","Château Haut-Brion and Château d’Yquem","Château Margaux and Château Suduiraut","Château Léoville Barton and Château d’Yquem"],"why":"Latour is a Pauillac first growth. Yquem holds the top rank for sweet whites. Haut-Brion is in Graves, outside the Médoc.","needs":[],"certified":true},
{"code":"hard-265","tier":2,"name":"Champagne","q":"Counting from bottling for the second fermentation, how long must non-vintage and vintage Champagne age?","a":"15 months and 36 months","options":["15 months and 36 months","12 months and 36 months","15 months and 24 months","18 months and 30 months"],"why":"Non-vintage Champagne needs at least 15 months of maturation, including 12 on the lees. Vintage Champagne needs at least three years.","needs":[],"certified":true},
{"code":"hard-266","tier":2,"name":"Champagne","q":"Who sets Champagne’s annual marketable grape yield per hectare?","a":"The Comité Champagne’s executive board","options":["The Comité Champagne’s executive board","The council of each village","The growers’ union acting alone","The houses’ association acting alone"],"why":"Growers and houses sit on the Comité Champagne’s executive board. Together they agree on a yield for the harvest.","needs":[],"certified":true},
{"code":"hard-267","tier":2,"name":"Reading a label","q":"If a U.S. wine label gives only California as its origin, how much must come from the vintage shown?","a":"85%","options":["85%","75%","90%","95%"],"why":"A state appellation requires at least 85% from the stated vintage. An AVA on the label raises that federal vintage minimum to 95%.","needs":[],"certified":true,"related":"hard-101"},
{"code":"hard-268","tier":2,"name":"Burgundy","q":"How do Fourchaume and Bougros compare in the Chablis classification?","a":"Fourchaume is Premier Cru, Bougros Grand Cru","options":["Fourchaume is Premier Cru, Bougros Grand Cru","Fourchaume is Grand Cru, Bougros Premier Cru","Both are Premier Cru","Both are Grand Cru"],"why":"Fourchaume is a Premier Cru north of the Grand Cru hillside. Bougros is one of the seven climats within Chablis Grand Cru.","needs":[],"certified":true,"series":"burgundy","related":"hard-28"},
{"code":"hard-269","tier":2,"name":"Burgundy","q":"How are Les Preuses and Grenouilles classified in Chablis?","a":"Two sites in one Grand Cru appellation","options":["Two sites in one Grand Cru appellation","Two Grand Cru appellations","Two sites in one Premier Cru","A Grand Cru and a Premier Cru"],"why":"They’re two named sites, or climats, within one Chablis Grand Cru appellation. Each can appear on a label.","needs":[],"certified":true,"series":"burgundy","related":"hard-28"},
{"code":"hard-270","tier":2,"name":"Burgundy","q":"I loved Les Clos. Which two Chablis Premiers Crus are on the same side of the Serein?","a":"Montée de Tonnerre and Mont de Milieu","options":["Montée de Tonnerre and Mont de Milieu","Montmains and Vaillons","Fourchaume and Vaillons","Montmains and Mont de Milieu"],"why":"Les Clos is on the right bank, as are Montée de Tonnerre and Mont de Milieu. Vaillons and Montmains are across the river on the left bank.","needs":[],"certified":true,"series":"burgundy","related":"hard-28"},
{"code":"hard-271","tier":2,"name":"Burgundy","q":"The grower says Chapelot, but my Chablis says Montée de Tonnerre. How do the two names fit together?","a":"Chapelot is part of Montée de Tonnerre","options":["Chapelot is part of Montée de Tonnerre","Montée de Tonnerre is part of Chapelot","Chapelot is the village name","Chapelot is the old name for the whole site"],"why":"Chapelot is a smaller Premier Cru within Montée de Tonnerre. Producers can use the smaller or the broader name.","needs":[],"certified":true,"series":"burgundy","related":"burgundy-ch-label"},
{"code":"hard-272","tier":2,"name":"Burgundy","q":"What are the 17 main Premier Cru names in Chablis used for?","a":"Grouping vineyards under broader names","options":["Grouping vineyards under broader names","Identifying the right-bank sites","Identifying the left-bank sites","Identifying sites bottled separately"],"why":"Chablis recognizes 40 Premier Cru climats. Seventeen are principal names, some of which can also cover smaller neighboring sites.","needs":[],"certified":true,"series":"burgundy","related":"burgundy-ch-label"},
{"code":"hard-273","tier":2,"name":"Burgundy","q":"Which Burgundy village is home to both François Raveneau and Vincent Dauvissat?","a":"Chablis","options":["Chablis","Meursault","Puligny-Montrachet","Pouilly-Fuissé"],"why":"Both domaines are in Chablis. Try the same vineyard and vintage from each to compare the producers’ styles.","needs":[],"certified":true,"series":"burgundy","related":"burgundy-ch-producers"},
{"code":"hard-274","tier":2,"name":"Burgundy","q":"I had a Sauvignon Blanc near Auxerre. Which Burgundy village appellation allows it?","a":"Saint-Bris","options":["Saint-Bris","Montagny","Chablis","Bouzeron"],"why":"Saint-Bris allows Sauvignon Blanc and Sauvignon Gris. Chablis and Montagny use Chardonnay. Bouzeron uses Aligoté.","needs":[],"certified":true,"series":"burgundy","related":"burgundy-yonne-white"},
{"code":"hard-275","tier":2,"name":"Burgundy","q":"Which other white grape can join Sauvignon Blanc in Saint-Bris?","a":"Sauvignon Gris","options":["Sauvignon Gris","Pinot Gris","Aligoté","Chardonnay"],"why":"Saint-Bris allows Sauvignon Blanc and its pink-skinned relative Sauvignon Gris. Both make white wine here.","needs":[],"certified":true,"series":"burgundy","related":"burgundy-yonne-white"},
{"code":"hard-276","tier":2,"name":"Burgundy","q":"There’s a little César in this Irancy. What can it add to the Pinot Noir?","a":"Deeper color and more tannin","options":["Deeper color and more tannin","Paler color and less grip","Higher acidity and softer tannins","More perfume with very little pigment"],"why":"César is a deeply colored, tannic local red variety. A small proportion can add structure to the Pinot Noir of Irancy.","needs":[],"certified":true,"series":"burgundy","related":"burgundy-yonne-red"},
{"code":"hard-277","tier":2,"name":"Burgundy","q":"What’s the maximum share of César allowed in red Irancy?","a":"10%","options":["10%","5%","15%","20%"],"why":"Irancy allows up to 10% César. Its influence can be noticeable even though Pinot Noir makes up most or all of the wine.","needs":[],"certified":true,"series":"burgundy","related":"burgundy-yonne-red"},
{"code":"hard-278","tier":2,"name":"Burgundy","q":"How do Clos Saint-Jacques and Clos de Bèze compare in Gevrey-Chambertin’s hierarchy?","a":"Only Clos de Bèze is Grand Cru","options":["Only Clos de Bèze is Grand Cru","Only Clos Saint-Jacques is Grand Cru","Both are Grand Cru","Both are Premier Cru"],"why":"Clos Saint-Jacques is a highly regarded Gevrey-Chambertin Premier Cru. Chambertin-Clos de Bèze is a Grand Cru appellation in its own right.","needs":[],"certified":true,"series":"burgundy","related":"burgundy-gev"},
{"code":"hard-279","tier":2,"name":"Burgundy","q":"How many Grand Cru appellations are in Gevrey-Chambertin?","a":"Nine","options":["Nine","Six","Seven","Eight"],"why":"Gevrey has nine. Chambertin and Chambertin-Clos de Bèze are separate, and seven more carry the Chambertin name.","needs":[],"certified":true,"series":"burgundy","related":"burgundy-gev"},
{"code":"hard-280","tier":2,"name":"Burgundy","q":"Which village is home to the Grands Crus called Griotte, Chapelle and Ruchottes?","a":"Gevrey-Chambertin","options":["Gevrey-Chambertin","Morey-Saint-Denis","Vougeot","Vosne-Romanée"],"why":"The full names are Griotte-Chambertin, Chapelle-Chambertin and Ruchottes-Chambertin. All three lie in Gevrey-Chambertin.","needs":[],"certified":true,"series":"burgundy","related":"burgundy-gev"},
{"code":"hard-281","tier":2,"name":"Burgundy","q":"Which village is home to both Clos de Tart and Clos des Lambrays?","a":"Morey-Saint-Denis","options":["Morey-Saint-Denis","Vougeot","Chambolle-Musigny","Gevrey-Chambertin"],"why":"Both are Morey-Saint-Denis Grands Crus. Clos Saint-Denis and Clos de la Roche are in the same village.","needs":[],"certified":true,"series":"burgundy","related":"burgundy-morey"},
{"code":"hard-282","tier":2,"name":"Burgundy","q":"Which Morey-Saint-Denis Grand Cru did Cistercian nuns establish in 1141?","a":"Clos de Tart","options":["Clos de Tart","Clos Saint-Denis","Clos des Lambrays","Clos de la Roche"],"why":"Cistercian nuns from the Abbey of Tart established the vineyard in 1141. It still bears their name.","needs":[],"certified":true,"series":"burgundy","related":"burgundy-morey"},
{"code":"hard-283","tier":2,"name":"Burgundy","q":"Which two villages share the Bonnes-Mares vineyard?","a":"Chambolle-Musigny and Morey-Saint-Denis","options":["Chambolle-Musigny and Morey-Saint-Denis","Morey-Saint-Denis and Gevrey-Chambertin","Chambolle-Musigny and Vougeot","Vougeot and Flagey-Échezeaux"],"why":"Most of Bonnes-Mares lies in Chambolle-Musigny. A smaller part extends north into Morey-Saint-Denis.","needs":[],"certified":true,"series":"burgundy","related":"burgundy-bonnes"},
{"code":"hard-284","tier":2,"name":"Burgundy","q":"Which Grand Cru in the Côte de Nuits can produce white wine?","a":"Musigny","options":["Musigny","Bonnes-Mares","Clos de Vougeot","Clos de Tart"],"why":"Musigny is the unusual Côte de Nuits Grand Cru that permits white wine. Its rare white bottlings are made from Chardonnay.","needs":[],"certified":true,"series":"burgundy","related":"burgundy-musigny"},
{"code":"hard-285","tier":2,"name":"Burgundy","q":"Where could I find white Burgundy in Vougeot? Does the Grand Cru allow it too?","a":"Vougeot at village or Premier Cru level","options":["Vougeot at village or Premier Cru level","Only Clos de Vougeot Grand Cru","Both, including the Grand Cru","Neither, both are red only"],"why":"Vougeot can be red or white, including its Premier Crus. The separate Clos de Vougeot Grand Cru appellation allows red wine only.","needs":[],"certified":true,"series":"burgundy","related":"burgundy-vougeot"},
{"code":"hard-286","tier":2,"name":"Burgundy","q":"Which Grand Cru surrounds the château with the old wine presses of the monks of Cîteaux?","a":"Clos de Vougeot","options":["Clos de Vougeot","Clos de Tart","Clos des Lambrays","Clos Saint-Denis"],"why":"The Cistercians of Cîteaux assembled Clos de Vougeot. Its historic winery and presses remain within the walls.","needs":[],"certified":true,"series":"burgundy","related":"burgundy-vougeot"},
{"code":"hard-287","tier":2,"name":"Burgundy","q":"Besides Romanée-Conti, which Vosne-Romanée Grand Cru does Domaine de la Romanée-Conti own in full?","a":"La Tâche","options":["La Tâche","Richebourg","Romanée-Saint-Vivant","La Grande Rue"],"why":"La Tâche and Romanée-Conti are both monopoles of Domaine de la Romanée-Conti. The domaine owns only part of Richebourg and Romanée-Saint-Vivant.","needs":[],"certified":true,"series":"burgundy","related":"hard-215"},
{"code":"hard-288","tier":2,"name":"Burgundy","q":"Which two Grands Crus are in the same commune as Richebourg?","a":"La Romanée and La Grande Rue","options":["La Romanée and La Grande Rue","Échezeaux and Grands Échezeaux","Musigny and Bonnes-Mares","Clos de Tart and Clos de la Roche"],"why":"La Romanée, La Grande Rue, Richebourg and Romanée-Saint-Vivant are all in Vosne-Romanée. La Tâche and Romanée-Conti complete the six.","needs":[],"certified":true,"series":"burgundy","related":"hard-215"},
{"code":"hard-289","tier":2,"name":"Burgundy","q":"I see Échezeaux listed with Vosne-Romanée. Which commune are the vines actually in?","a":"Flagey-Échezeaux","options":["Flagey-Échezeaux","Vougeot","Nuits-Saint-Georges","Chambolle-Musigny"],"why":"Échezeaux and Grands Échezeaux are both in Flagey-Échezeaux. The village shares its village-level appellation with Vosne-Romanée.","needs":[],"certified":true,"series":"burgundy","related":"burgundy-flagey"},
{"code":"hard-290","tier":2,"name":"Burgundy","q":"Does Grands Échezeaux rank above Échezeaux? How do the two compare?","a":"They’re two separate Grands Crus","options":["They’re two separate Grands Crus","Échezeaux is a Premier Cru","Grands Échezeaux is a selection of older vines","Grands Échezeaux gets longer cellar aging by law"],"why":"Échezeaux and Grands Échezeaux are neighboring Grand Cru appellations in Flagey-Échezeaux. The extra word is part of the vineyard name.","needs":[],"certified":true,"series":"burgundy","related":"burgundy-flagey"},
{"code":"hard-291","tier":2,"name":"Burgundy","q":"My Nuits-Saint-Georges says Les Saint-Georges. What does that name identify?","a":"A Premier Cru vineyard","options":["A Premier Cru vineyard","A Grand Cru appellation","An unclassified village vineyard","The name of a neighboring commune"],"why":"Les Saint-Georges is a Premier Cru in Nuits-Saint-Georges. The village has no Grand Cru appellation.","needs":[],"certified":true,"series":"burgundy","related":"burgundy-nuits"},
{"code":"hard-292","tier":2,"name":"Burgundy","q":"Which neighboring village also produces wine under the Nuits-Saint-Georges appellation?","a":"Premeaux-Prissey","options":["Premeaux-Prissey","Vosne-Romanée","Flagey-Échezeaux","Vougeot"],"why":"The Nuits-Saint-Georges appellation includes vineyards in Premeaux-Prissey as well as Nuits-Saint-Georges itself.","needs":[],"certified":true,"series":"burgundy","related":"burgundy-nuits"},
{"code":"hard-293","tier":2,"name":"Burgundy","q":"Which Côte de Nuits village can put its name on red, white and rosé wines?","a":"Marsannay","options":["Marsannay","Fixin","Vougeot","Gevrey-Chambertin"],"why":"Marsannay is unusual among Burgundy’s village appellations in allowing all three colors, including Marsannay Rosé.","needs":[],"certified":true,"series":"burgundy","related":"burgundy-marsannay"},
{"code":"hard-294","tier":2,"name":"Burgundy","q":"I’d like a red Grand Cru from the Côte de Beaune. Which appellation should I look for?","a":"Corton","options":["Corton","Corton-Charlemagne","Chevalier-Montrachet","Bâtard-Montrachet"],"why":"Corton is the Côte de Beaune’s red Grand Cru exception. It can also produce white wine. Corton-Charlemagne is white only.","needs":[],"certified":true,"series":"burgundy","related":"burgundy-corton"},
{"code":"hard-295","tier":2,"name":"Burgundy","q":"Corton-Charlemagne extends into Aloxe-Corton and Pernand-Vergelesses. What’s the third commune?","a":"Ladoix-Serrigny","options":["Ladoix-Serrigny","Savigny-lès-Beaune","Chorey-lès-Beaune","Beaune"],"why":"The Corton hill spans Aloxe-Corton, Pernand-Vergelesses and Ladoix-Serrigny. All three contribute to Corton-Charlemagne.","needs":[],"certified":true,"series":"burgundy","related":"burgundy-corton"},
{"code":"hard-296","tier":2,"name":"Burgundy","q":"On a bottle of Corton Clos du Roi, what does Clos du Roi identify?","a":"The specific vineyard within Corton","options":["The specific vineyard within Corton","The grower who bottled the wine","The commune where the vines grow","The cellar where the wine was aged"],"why":"Clos du Roi identifies a particular site on the Corton hill. A red Corton can carry the name of its climat after the appellation.","needs":[],"certified":true,"series":"burgundy","related":"burgundy-corton"},
{"code":"hard-297","tier":2,"name":"Burgundy","q":"Which Grand Cru crosses the same village boundary as Montrachet?","a":"Bâtard-Montrachet","options":["Bâtard-Montrachet","Chevalier-Montrachet","Criots-Bâtard-Montrachet","Bienvenues-Bâtard-Montrachet"],"why":"Montrachet and Bâtard-Montrachet both cross from Puligny into Chassagne. Chevalier and Bienvenues are on the Puligny side.","needs":[],"certified":true,"series":"burgundy","related":"hard-214"},
{"code":"hard-298","tier":2,"name":"Burgundy","q":"Which two Montrachet Grands Crus lie entirely within Puligny?","a":"Chevalier and Bienvenues-Bâtard","options":["Chevalier and Bienvenues-Bâtard","Montrachet and Bâtard","Chevalier and Criots-Bâtard","Bienvenues-Bâtard and Montrachet"],"why":"Chevalier and Bienvenues lie entirely in Puligny. Criots lies in Chassagne, while Montrachet and Bâtard cross the boundary.","needs":[],"certified":true,"series":"burgundy","related":"hard-214"},
{"code":"hard-299","tier":2,"name":"Burgundy","q":"I liked Les Rugiens and Les Épenots. Where would you list both wines in Burgundy?","a":"Pommard Premier Cru","options":["Pommard Premier Cru","Volnay Premier Cru","Beaune Premier Cru","Meursault Premier Cru"],"why":"Les Rugiens and Les Épenots are celebrated Pommard Premier Cru sites. Pommard has no Grand Cru vineyard.","needs":[],"certified":true,"series":"burgundy","related":"burgundy-beaune-sites"},
{"code":"hard-300","tier":2,"name":"Burgundy","q":"My red says Volnay-Santenots. Which neighboring village are the vines in?","a":"Meursault","options":["Meursault","Pommard","Monthelie","Puligny-Montrachet"],"why":"Santenots lies in Meursault. The qualifying reds can carry the Volnay name, while the whites are Meursault.","needs":[],"certified":true,"series":"burgundy","related":"burgundy-beaune-sites"},
{"code":"hard-301","tier":2,"name":"Burgundy","q":"How do Perrières, Genevrières and Charmes rank in Meursault?","a":"Yes, all three are Premier Cru","options":["Yes, all three are Premier Cru","Yes, all three are Grand Cru","Only Perrières is Grand Cru","Only Charmes is village level"],"why":"Meursault has no Grand Cru appellation. These three Premier Crus are among its best-known Chardonnay sites.","needs":[],"certified":true,"series":"burgundy","related":"burgundy-meursault"},
{"code":"hard-302","tier":2,"name":"Burgundy","q":"Which house is famous for making both red and white Beaune Clos des Mouches?","a":"Joseph Drouhin","options":["Joseph Drouhin","Domaine Roulot","Domaine François Raveneau","Domaine de la Romanée-Conti"],"why":"Joseph Drouhin farms both Pinot Noir and Chardonnay at Beaune Premier Cru Clos des Mouches. The house makes a separate wine from each.","needs":[],"certified":true,"series":"burgundy","related":"burgundy-beaune-producers"},
{"code":"hard-303","tier":2,"name":"Burgundy","q":"We’d like to visit Roulot and Coche-Dury. Which village are they based in?","a":"Meursault","options":["Meursault","Puligny-Montrachet","Saint-Aubin","Chassagne-Montrachet"],"why":"Both domaines are based in Meursault. Their village wines are a good starting point for comparing their styles.","needs":[],"certified":true,"series":"burgundy","related":"burgundy-beaune-producers"},
{"code":"hard-304","tier":2,"name":"Burgundy","q":"Where in the Côte de Beaune is Domaine Leflaive based?","a":"Puligny-Montrachet","options":["Puligny-Montrachet","Chassagne-Montrachet","Meursault","Pernand-Vergelesses"],"why":"Domaine Leflaive is based in Puligny-Montrachet. The whole Chevalier-Montrachet Grand Cru lies in that commune.","needs":[],"certified":true,"series":"burgundy","related":"burgundy-beaune-producers"},
{"code":"hard-305","tier":2,"name":"Burgundy","q":"What label could show the rank of a Volnay blended from Champans and Les Caillerets?","a":"Volnay Premier Cru","options":["Volnay Premier Cru","Volnay-Santenots Premier Cru","Volnay Clos des Ducs Premier Cru","Volnay Les Caillerets Premier Cru"],"why":"Both sites are Premier Cru. The blend can show Volnay and its rank, but it can’t claim either vineyard as its sole source.","needs":[],"certified":true,"series":"burgundy","related":"hard-29"},
{"code":"hard-306","tier":2,"name":"Burgundy","q":"What does a vineyard name alone tell me if the Burgundy label doesn’t say Premier Cru?","a":"It tells you where the grapes grew","options":["It tells you where the grapes grew","It guarantees at least Premier Cru","It means one domaine owns the whole site","It guarantees the wine was bottled at the estate"],"why":"A village wine may name a lieu-dit. The printed place name alone grants neither a higher classification nor exclusive ownership.","needs":[],"certified":true,"series":"burgundy","related":"hard-29"},
{"code":"hard-307","tier":2,"name":"Burgundy","q":"Why can a Richebourg Grand Cru label leave out Vosne-Romanée?","a":"Richebourg has its own appellation","options":["Richebourg has its own appellation","Richebourg spans two villages","Richebourg is a producer’s private label","Richebourg is a synonym for Vosne-Romanée"],"why":"Richebourg has its own Grand Cru appellation. A Premier Cru usually carries the village name along with the rank.","needs":[],"certified":true,"series":"burgundy","related":"hard-29"},
{"code":"hard-308","tier":2,"name":"Burgundy","q":"How long must a Crémant de Bourgogne Éminent spend on the lees?","a":"24 months","options":["24 months","12 months","18 months","36 months"],"why":"Éminent requires at least 24 months on the lees. As spent yeast breaks down, it can add texture and aromas of bread dough.","needs":[],"certified":true,"series":"burgundy","related":"burgundy-cremant"},
{"code":"hard-309","tier":2,"name":"Burgundy","q":"After disgorgement, how long must a Crémant de Bourgogne Grand Éminent rest before release?","a":"Three months","options":["Three months","One month","Six months","Twelve months"],"why":"After at least 36 months on the lees, Grand Éminent needs at least another three months in bottle following disgorgement.","needs":[],"certified":true,"series":"burgundy","related":"burgundy-cremant"},
{"code":"hard-310","tier":2,"name":"Burgundy","q":"If we order a Bouzeron and a white Montagny, what grape will we get in each glass?","a":"Aligoté then Chardonnay","options":["Aligoté then Chardonnay","Chardonnay then Aligoté","Chardonnay in both","Aligoté then Sauvignon Blanc"],"why":"Bouzeron is devoted to Aligoté and Montagny to Chardonnay. Both are white-only village appellations in the Côte Chalonnaise.","needs":[],"certified":true,"series":"burgundy","related":"burgundy-chal-white"},
{"code":"hard-311","tier":2,"name":"Burgundy","q":"Which Côte Chalonnaise village appellation makes Premier Cru whites and no reds?","a":"Montagny","options":["Montagny","Rully","Givry","Mercurey"],"why":"Montagny produces white Chardonnay only. Rully, Givry and Mercurey all have Premier Cru vineyards and allow both colors.","needs":[],"certified":true,"series":"burgundy","related":"burgundy-chal-white"},
{"code":"hard-312","tier":2,"name":"Burgundy","q":"Why can I order a Montagny Premier Cru but never a Bouzeron Premier Cru?","a":"Bouzeron has no Premier Cru sites","options":["Bouzeron has no Premier Cru sites","Its Premier Crus use the Rully name","Only red wines qualify in Bouzeron","Premier Cru is reserved for blends there"],"why":"Bouzeron is a village appellation for Aligoté without a Premier Cru tier. Montagny has classified Premier Cru sites for Chardonnay.","needs":[],"certified":true,"series":"burgundy","related":"burgundy-chal-white"},
{"code":"hard-313","tier":2,"name":"Burgundy","q":"In Burgundy, how much wine does a traditional barrel called a pièce hold?","a":"228 liters","options":["228 liters","225 liters","250 liters","300 liters"],"why":"The traditional Burgundy pièce holds 228 liters. A Bordeaux barrique holds 225.","needs":[],"certified":true,"series":"burgundy","related":"burgundy-chal-rank"},
{"code":"hard-314","tier":2,"name":"Burgundy","q":"What was the first vintage of Pouilly-Fuissé that could say Premier Cru on the label?","a":"2020","options":["2020","2018","2019","2021"],"why":"The 2020 vintage was the first eligible for Pouilly-Fuissé Premier Cru. Older vintages from the same land cannot be relabeled retroactively.","needs":[],"certified":true,"series":"burgundy","related":"burgundy-mac-rank"},
{"code":"hard-315","tier":2,"name":"Burgundy","q":"How many sites did Pouilly-Fuissé promote to Premier Cru in its first classification?","a":"22","options":["22","19","24","27"],"why":"Twenty-two climats were recognized for the 2020 vintage. The designation applies to specific sites within the appellation.","needs":[],"certified":true,"series":"burgundy","related":"burgundy-mac-rank"},
{"code":"hard-316","tier":2,"name":"Burgundy","q":"I remember Fuissé, Chaintré and Vergisson. What’s the fourth village in Pouilly-Fuissé?","a":"Solutré-Pouilly","options":["Solutré-Pouilly","Loché","Vinzelles","Clessé"],"why":"Pouilly-Fuissé covers Fuissé, Chaintré, Vergisson and Solutré-Pouilly. Pouilly-Loché and Pouilly-Vinzelles are separate appellations.","needs":[],"certified":true,"series":"burgundy","related":"burgundy-mac-sites"},
{"code":"hard-317","tier":2,"name":"Burgundy","q":"How do Pouilly-Loché and Pouilly-Vinzelles fit in with Pouilly-Fuissé?","a":"All three are separate appellations","options":["All three are separate appellations","Both are sites within Pouilly-Fuissé","Only Loché is part of Pouilly-Fuissé","Only Vinzelles is part of Pouilly-Fuissé"],"why":"These are three distinct Mâconnais appellations for Chardonnay. The shared word Pouilly does not make one a subdivision of another.","needs":[],"certified":true,"series":"burgundy","related":"burgundy-mac-sites"},
{"code":"hard-318","tier":2,"name":"Burgundy","q":"Which Mâconnais appellation brought together two village names in the late 1990s?","a":"Viré-Clessé","options":["Viré-Clessé","Saint-Véran","Pouilly-Vinzelles","Pouilly-Loché"],"why":"Viré-Clessé replaced the two older white wine names Mâcon-Viré and Mâcon-Clessé. The village appellation produces Chardonnay.","needs":[],"certified":true,"series":"burgundy","related":"burgundy-mac-label"},
{"code":"hard-319","tier":2,"name":"Burgundy","q":"I’ve had red Mâcon. What colors can a wine labeled Mâcon-Villages be?","a":"White only","options":["White only","Red and white","White and rosé","Red, white and rosé"],"why":"Mâcon can be red, rosé or white. The specific designation Mâcon-Villages is reserved for white Chardonnay.","needs":[],"certified":true,"series":"burgundy","related":"burgundy-mac-label"},
{"code":"hard-320","tier":2,"name":"Burgundy","q":"Which Chablis Grand Cru catches the morning sun at the eastern end of the hill?","a":"Blanchot","options":["Blanchot","Bougros","Preuses","Vaudésir"],"why":"Blanchot faces east and southeast at the eastern end of the Grand Cru slope. It catches the sun earlier and gets less direct afternoon sun.","needs":[],"certified":true,"series":"burgundy","related":"hard-3"},
{"code":"hard-321","tier":2,"name":"Burgundy","q":"What helps keep Montmains cool compared with other Chablis Premiers Crus?","a":"It’s exposed to the wind","options":["It’s exposed to the wind","Cold air pools on the valley floor","Its slopes face due north","The Grand Cru hill shades it all day"],"why":"Wind exposure helps keep Montmains cool. That can slow ripening even compared with nearby Chardonnay vineyards.","needs":[],"certified":true,"series":"burgundy","related":"hard-3"},
{"code":"hard-322","tier":2,"name":"Burgundy","q":"How does Grenouilles compare in size with the other six Chablis Grands Crus?","a":"Smallest","options":["Smallest","Second smallest","Second largest","Largest"],"why":"Grenouilles is the smallest, with fewer than ten hectares. Les Clos, the largest, covers about 26.","needs":[],"certified":true,"series":"burgundy","related":"hard-28"},
{"code":"hard-323","tier":2,"name":"Burgundy","q":"How does the soil change as you walk downhill through Clos de Vougeot?","a":"Thin gravelly soil above, more clay below","options":["Thin gravelly soil above, more clay below","Deep clay above, more gravel below","Deep alluvial soil above, bare limestone below","Sandy soil above, coarse granite below"],"why":"The upper slope has thin, stony soil over limestone. Lower down, clay and soil washed down the hill become more important.","needs":[],"certified":true,"series":"burgundy","related":"burgundy-vougeot-soils"},
{"code":"hard-324","tier":2,"name":"Burgundy","q":"Which of these Morey-Saint-Denis Grands Crus is a monopole?","a":"Clos de Tart","options":["Clos de Tart","Clos de la Roche","Clos Saint-Denis","Bonnes-Mares"],"why":"Clos de Tart is under single ownership. A wall or the word Clos by itself is no guarantee that a vineyard has just one owner.","needs":[],"certified":true,"series":"burgundy","related":"burgundy-morey"},
{"code":"hard-325","tier":2,"name":"Burgundy","q":"How does Les Amoureuses rank compared with Musigny?","a":"Only Musigny is Grand Cru","options":["Only Musigny is Grand Cru","Both are Grand Cru","Both are Premier Cru","Only Les Amoureuses is Grand Cru"],"why":"Les Amoureuses is a prized Premier Cru in Chambolle-Musigny. Musigny has its own Grand Cru appellation.","needs":[],"certified":true,"series":"burgundy","related":"burgundy-musigny"},
{"code":"hard-326","tier":2,"name":"Burgundy","q":"What lies beneath the reddish, stony soil halfway up the hill of Corton?","a":"Brown limestone and marl","options":["Brown limestone and marl","Red granite and sand","Iron-rich gravel and flint","Volcanic rock and clay"],"why":"The middle of the Corton slope has pebbly soils derived from brown limestone and marl. The mix and depth change as you move up the hill.","needs":[],"certified":true,"series":"burgundy","related":"burgundy-corton-soil"},
{"code":"hard-327","tier":2,"name":"Burgundy","q":"What’s the pale soil under the Aligoté high on the slopes of Bouzeron?","a":"White marl derived from limestone","options":["White marl derived from limestone","Decomposed pink granite","Pale volcanic tuff","Bleached river gravel"],"why":"Bouzeron’s Aligoté grows on upper slopes with pale marl, a mix of limestone and clay.","needs":[],"certified":true,"series":"burgundy","related":"burgundy-chal-soil"},
{"code":"hard-328","tier":2,"name":"Burgundy","q":"What soils would we see in the Pouilly-Fuissé vineyards below the Rock of Solutré?","a":"Clay and limestone with loose rock fragments","options":["Clay and limestone with loose rock fragments","Deep river gravel over sandy clay","Weathered granite with coarse sand","Flint and clay over chalk"],"why":"The limestone cliffs rise above clay and limestone soils. Loose rock fragments wash down onto the slopes.","needs":[],"certified":true,"series":"burgundy","related":"burgundy-mac-soil"},
{"code":"hard-329","tier":2,"name":"Burgundy","q":"Saint-Véran looks split in two on the map. Which appellation sits between the two parts?","a":"Pouilly-Fuissé","options":["Pouilly-Fuissé","Viré-Clessé","Pouilly-Loché","Pouilly-Vinzelles"],"why":"The northern and southern parts of Saint-Véran sit on either side of Pouilly-Fuissé. Both appellations produce Chardonnay.","needs":[],"certified":true,"series":"burgundy","related":"burgundy-mac-sites"},
{"code":"hard-330","tier":2,"name":"Burgundy","q":"I loved a Beaujolais from Côte du Py. Which cru should I look for?","a":"Morgon","options":["Morgon","Moulin-à-Vent","Fleurie","Côte de Brouilly"],"why":"Côte du Py is a famous named site within Morgon. Its hill overlooks Villié-Morgon and is associated with structured Gamay.","needs":[],"certified":true,"series":"burgundy","related":"medium-88"},
{"code":"hard-331","tier":2,"name":"Burgundy","q":"What sort of rock would I find in the vineyards on Morgon’s Côte du Py?","a":"Weathered blue rock and shale","options":["Weathered blue rock and shale","Pink granite and coarse sand","Flint and pale chalk","White marl and limestone"],"why":"Weathered blue rock and decomposed shale are characteristic of Côte du Py. Other parts of Morgon do have substantial granite.","needs":[],"certified":true,"series":"burgundy","related":"medium-88"},
{"code":"hard-332","tier":2,"name":"Burgundy","q":"Does Côte de Brouilly outrank Brouilly? How do they compare?","a":"Two separate crus of equal rank","options":["Two separate crus of equal rank","Côte de Brouilly is the higher rank","Brouilly is the higher rank","Two names for exactly the same cru"],"why":"Côte de Brouilly covers the slopes of Mont Brouilly. Brouilly surrounds it. Both have cru status.","needs":[],"certified":true,"series":"burgundy","related":"burgundy-brouilly"},
{"code":"hard-333","tier":2,"name":"Burgundy","q":"How did the blue rock of Mont Brouilly form?","a":"Ancient volcanic activity","options":["Ancient volcanic activity","Coral reefs in a shallow sea","Sediment laid down by the Saône","Sand deposited by the wind"],"why":"The blue stone comes from ancient volcanic rock, quite different from the granite found in much of northern Beaujolais.","needs":[],"certified":true,"series":"burgundy","related":"burgundy-brouilly"},
{"code":"hard-334","tier":2,"name":"Burgundy","q":"We’re heading south from the Mâconnais. Which Beaujolais cru lies farthest north?","a":"Saint-Amour","options":["Saint-Amour","Juliénas","Chénas","Chiroubles"],"why":"Saint-Amour sits at the northern end of the cru belt near the Mâconnais. Juliénas and Chénas lie farther south.","needs":[],"certified":true,"series":"burgundy","related":"burgundy-cru-map"},
{"code":"hard-335","tier":2,"name":"Burgundy","q":"Which Beaujolais cru gained its own appellation in 1988?","a":"Régnié","options":["Régnié","Chénas","Juliénas","Saint-Amour"],"why":"Régnié gained cru status in 1988. It is the most recent addition to the ten Beaujolais crus.","needs":[],"certified":true,"series":"burgundy","related":"burgundy-cru-map"},
{"code":"hard-336","tier":2,"name":"Burgundy","q":"We liked Juliénas and Chénas. Which pair would give us two more Beaujolais crus?","a":"Chiroubles and Régnié","options":["Chiroubles and Régnié","Fleurie and Saint-Véran","Morgon and Viré-Clessé","Saint-Amour and Pouilly-Loché"],"why":"Chiroubles and Régnié are both Beaujolais crus. Saint-Véran, Viré-Clessé and Pouilly-Loché are Mâconnais appellations farther north.","needs":[],"certified":true,"series":"burgundy","related":"burgundy-cru-map"},
{"code":"hard-337","tier":2,"name":"Burgundy","q":"There’s no town called Moulin-à-Vent on my map. Which two villages grow the grapes?","a":"Chénas and Romanèche-Thorins","options":["Chénas and Romanèche-Thorins","Fleurie and Villié-Morgon","Juliénas and Saint-Amour-Bellevue","Chiroubles and Régnié-Durette"],"why":"The hilltop windmill gives the cru its name. Its vines lie in the communes of Chénas and Romanèche-Thorins.","needs":[],"certified":true,"series":"burgundy","related":"burgundy-cru-site"},
{"code":"hard-338","tier":2,"name":"Burgundy","q":"Why do growers in Chiroubles often pick later than other Beaujolais growers?","a":"Higher vineyard elevations","options":["Higher vineyard elevations","Heavier clay on low terraces","More river fog before noon","Cooler north-facing slopes throughout"],"why":"Some Chiroubles vines grow around 600 meters above sea level. Cooler conditions higher up the slopes slow ripening.","needs":[],"certified":true,"series":"burgundy","related":"burgundy-cru-site"},
{"code":"hard-339","tier":2,"name":"Tasting","q":"Can butter and toast alone tell me whether this Chardonnay is Meursault or Chablis?","a":"No, both can use oak and malolactic conversion","options":["No, both can use oak and malolactic conversion","Yes, Chablis must ferment in steel","Yes, Chablis must keep all its malic acid","No, both require aging in oak"],"why":"Chablis can see oak and malolactic conversion too. Fruit ripeness, acidity and texture give you more to go on.","needs":[],"certified":true,"series":"burgundy","related":"hard-35"},
{"code":"hard-340","tier":2,"name":"Tasting","q":"I guessed Chablis because it smelled flinty. Which other aromas would point to Pouilly-Fumé?","a":"Grapefruit and freshly cut herbs","options":["Grapefruit and freshly cut herbs","High acidity and a dry finish","Pale color and a lemon note","Very little obvious new oak"],"why":"Both can smell flinty. Grapefruit and fresh herbs point to the Sauvignon Blanc of Pouilly-Fumé. Chablis often suggests apple and lemon.","needs":[],"certified":true,"series":"burgundy","related":"hard-243"},
{"code":"hard-341","tier":2,"name":"Bordeaux","q":"Who drew up the Bordeaux classification for the 1855 Paris exhibition?","a":"Bordeaux wine brokers","options":["Bordeaux wine brokers","A panel of Médoc château owners","The Paris wine merchants’ guild","The Bordeaux city council"],"why":"Brokers had a broad view of what the wines fetched in trade. They drew up the ranking for the Paris Universal Exhibition.","needs":[],"certified":true,"series":"bordeaux","related":"bordeaux-rank"},
{"code":"hard-342","tier":2,"name":"Bordeaux","q":"How did the brokers decide which Bordeaux châteaux ranked highest in 1855?","a":"Reputation and selling prices","options":["Reputation and selling prices","A blind tasting of the latest vintage","Vineyard size and annual production","The age of the vines and depth of gravel"],"why":"The brokers drew on commercial records and long-standing reputations. An estate’s historical position can differ from how two bottles show today.","needs":[],"certified":true,"series":"bordeaux","related":"bordeaux-rank"},
{"code":"hard-343","tier":2,"name":"Bordeaux","q":"Burgundy gives vineyards a rank. What did Bordeaux rank in the 1855 classification?","a":"Individual estates and their wines","options":["Individual estates and their wines","Individual vineyard plots","Whole wine villages","Specific vintages from each district"],"why":"The Bordeaux ranking names estates. In Burgundy, a vineyard such as Clos de Vougeot retains its Grand Cru status across many different producers.","needs":[],"certified":true,"series":"bordeaux","related":"bordeaux-rank"},
{"code":"hard-344","tier":2,"name":"Bordeaux","q":"Les Forts de Latour is a second wine. How does that relate to the growth system?","a":"No, it’s another bottling from a first growth","options":["No, it’s another bottling from a first growth","Yes, it has its own second-growth ranking","No, it’s the flagship of a second growth","Yes, Latour’s rank depends on the bottling"],"why":"Les Forts is a separate selection from first-growth Château Latour. A second growth is an estate on the second rung of the 1855 classification.","needs":[],"certified":true,"series":"bordeaux","related":"bordeaux-second"},
{"code":"hard-345","tier":2,"name":"Bordeaux","q":"We want one bottle from every Médoc second growth. How many should we buy?","a":"14","options":["14","12","16","18"],"why":"Five are in Margaux, five in Saint-Julien, two in Pauillac and two in Saint-Estèphe. That makes fourteen.","needs":[],"certified":true,"series":"bordeaux","related":"hard-262"},
{"code":"hard-346","tier":2,"name":"Bordeaux","q":"Which two Médoc appellations have five second growths apiece?","a":"Margaux and Saint-Julien","options":["Margaux and Saint-Julien","Pauillac and Saint-Estèphe","Margaux and Pauillac","Saint-Julien and Saint-Estèphe"],"why":"Margaux and Saint-Julien account for ten of the fourteen second growths. Pauillac and Saint-Estèphe have two each.","needs":[],"certified":true,"series":"bordeaux","related":"hard-262"},
{"code":"hard-347","tier":2,"name":"Bordeaux","q":"Which two Médoc village appellations have no estates in the 1855 classification?","a":"Moulis-en-Médoc and Listrac-Médoc","options":["Moulis-en-Médoc and Listrac-Médoc","Moulis-en-Médoc and Saint-Estèphe","Listrac-Médoc and Saint-Julien","Saint-Estèphe and Saint-Julien"],"why":"The classified village wines come from Saint-Estèphe, Pauillac, Saint-Julien and Margaux. Some estates use Haut-Médoc.","needs":[],"certified":true,"series":"bordeaux","related":"hard-262"},
{"code":"hard-348","tier":2,"name":"Bordeaux","q":"What comes just above Cru Bourgeois Supérieur in the Médoc’s 2025 classification?","a":"Cru Bourgeois Exceptionnel","options":["Cru Bourgeois Exceptionnel","Premier Cru Bourgeois","Grand Cru Classé","Cru Artisan"],"why":"The three levels are Cru Bourgeois, Cru Bourgeois Supérieur and Cru Bourgeois Exceptionnel. This is separate from the 1855 growths.","needs":[],"certified":true,"series":"bordeaux","related":"bordeaux-bourgeois"},
{"code":"hard-349","tier":2,"name":"Bordeaux","q":"Where does Carruades de Lafite fit in at Château Lafite Rothschild?","a":"It’s the estate’s second wine","options":["It’s the estate’s second wine","It’s a separate second-growth estate","It’s the estate’s third wine","It’s a single-vineyard version of the grand vin"],"why":"It’s Lafite’s second wine. The estate sets aside specific parcels for it and usually includes more Merlot than in the grand vin.","needs":[],"certified":true,"series":"bordeaux","related":"medium-62"},
{"code":"hard-350","tier":2,"name":"Bordeaux","q":"Which grape does Lafite say usually plays a bigger part in Carruades than in the grand vin?","a":"Merlot","options":["Merlot","Petit Verdot","Cabernet Franc","Cabernet Sauvignon"],"why":"Lafite describes a typically higher proportion of Merlot in Carruades. The exact blend varies by harvest, so think of this as a tendency.","needs":[],"certified":true,"series":"bordeaux","related":"medium-62"},
{"code":"hard-351","tier":2,"name":"Bordeaux","q":"What rock lies beneath the deep gravel and sand at Château Lafite Rothschild?","a":"Limestone","options":["Limestone","Dense blue clay","Iron-rich sandstone","Schist"],"why":"Lafite’s fine, deep gravel and sand sit above limestone. Even close neighbors in Pauillac can have quite different subsoils.","needs":[],"certified":true,"series":"bordeaux","related":"hard-1"},
{"code":"hard-352","tier":2,"name":"Bordeaux","q":"Most of Lafite’s vines are in Pauillac. Which neighboring commune has a few of them?","a":"Saint-Estèphe","options":["Saint-Estèphe","Saint-Julien","Margaux","Listrac-Médoc"],"why":"The property reaches into neighboring Saint-Estèphe to the north. The château’s grand vin carries the Pauillac appellation.","needs":[],"certified":true,"series":"bordeaux","related":"hard-1"},
{"code":"hard-353","tier":2,"name":"Bordeaux","q":"What are Château Latour’s second and third wines, in that order?","a":"Les Forts, then Le Pauillac","options":["Les Forts, then Le Pauillac","Le Pauillac, then Les Forts","Les Forts, then Le Petit Mouton","Le Pauillac, then Carruades"],"why":"Les Forts de Latour is the second wine. Le Pauillac de Château Latour often draws on younger vines and lots outside the selection for Les Forts.","needs":[],"certified":true,"series":"bordeaux","related":"hard-206"},
{"code":"hard-354","tier":2,"name":"Bordeaux","q":"Why couldn’t I buy the 2012 Château Latour en primeur?","a":"The estate held it for a later release","options":["The estate held it for a later release","The estate switched entirely to auctions","All of it went into the second wine","No grand vin was made that year"],"why":"Latour left the usual en primeur system for new vintages. The estate now keeps the wines in its own cellars longer before releasing them.","needs":[],"certified":true,"series":"bordeaux","related":"hard-206"},
{"code":"hard-355","tier":2,"name":"Bordeaux","q":"What did the original tower at Château Latour protect?","a":"The approach along the estuary","options":["The approach along the estuary","The estate’s stock of wine","The road between two vineyards","The château’s inner courtyard"],"why":"Permission to build a fortified tower dates to 1331. The Tour de Saint-Maubert helped defend the estuary during the Hundred Years’ War.","needs":[],"certified":true,"series":"bordeaux","related":"hard-1"},
{"code":"hard-356","tier":2,"name":"Bordeaux","q":"Who did Château Latour originally make its third wine, Le Pauillac, for?","a":"Restaurants","options":["Restaurants","Private collectors","Wine auction houses","The château’s staff"],"why":"Latour developed its third wine primarily for the restaurant trade. It has produced it every year since 1989.","needs":[],"certified":true,"series":"bordeaux","related":"hard-1"},
{"code":"hard-357","tier":2,"name":"Bordeaux","q":"I’d like Mouton Rothschild’s second red. What name should I look for?","a":"Le Petit Mouton","options":["Le Petit Mouton","Mouton Cadet","Le Pauillac de Château Latour","Carruades de Lafite"],"why":"Le Petit Mouton is the second red of Château Mouton Rothschild. Younger vines are an important source for this selection.","needs":[],"certified":true,"series":"bordeaux","related":"hard-176"},
{"code":"hard-358","tier":2,"name":"Bordeaux","q":"What’s the name of Mouton Rothschild’s white wine?","a":"Aile d’Argent","options":["Aile d’Argent","Pavillon Blanc","La Clarté de Haut-Brion","Le Petit Cheval Blanc"],"why":"Aile d’Argent is Mouton’s white wine. The vineyard includes Sauvignon Blanc, Sauvignon Gris, Sémillon and Muscadelle.","needs":[],"certified":true,"series":"bordeaux","related":"hard-176"},
{"code":"hard-359","tier":2,"name":"Bordeaux","q":"What grows alongside Sauvignon Blanc and Sémillon in Mouton’s vineyard for Aile d’Argent?","a":"Sauvignon Gris and Muscadelle","options":["Sauvignon Gris and Muscadelle","Muscadelle and Colombard","Sauvignon Gris and Ugni Blanc","Colombard and Ugni Blanc"],"why":"The white vineyard includes both forms of Sauvignon, Sémillon and a little Muscadelle. Their shares in a given bottle can vary with the vintage.","needs":[],"certified":true,"series":"bordeaux","related":"hard-176"},
{"code":"hard-360","tier":2,"name":"Bordeaux","q":"What changed about the way Mouton bottled its 1924 vintage?","a":"He bottled the whole vintage at the château","options":["He bottled the whole vintage at the château","He reserved estate bottling for export orders","He let each merchant use its own label","He sent all the wine to one Bordeaux bottler"],"why":"Merchants used to receive wine in barrels. Bottling the whole vintage on the property gave the château control of that last step.","needs":[],"certified":true,"series":"bordeaux","related":"hard-176"},
{"code":"hard-361","tier":2,"name":"Bordeaux","q":"Which two Pauillac second growths were once a single property?","a":"Pichon Baron and Pichon Comtesse de Lalande","options":["Pichon Baron and Pichon Comtesse de Lalande","Léoville Barton and Léoville Poyferré","Rauzan-Ségla and Rauzan-Gassies","Pichon Baron and Duhart-Milon"],"why":"Pichon Baron and Pichon Comtesse were once part of a single property. Today they are the two second growths in Pauillac.","needs":[],"certified":true,"series":"bordeaux","related":"bordeaux-pichon"},
{"code":"hard-362","tier":2,"name":"Bordeaux","q":"I’d like a second growth from Pauillac. Which of these would you pour?","a":"Pichon Baron","options":["Pichon Baron","Lynch-Bages","Ducru-Beaucaillou","Duhart-Milon"],"why":"Pichon Baron is a Pauillac second growth. Duhart-Milon ranks fourth and Lynch-Bages fifth. Ducru is in Saint-Julien.","needs":[],"certified":true,"series":"bordeaux","related":"bordeaux-pichon"},
{"code":"hard-363","tier":2,"name":"Bordeaux","q":"Hugh Barton bought the Léoville vines without a winery. Where could he make the wine?","a":"In his cellars at Langoa","options":["In his cellars at Langoa","In rented cellars at Talbot","At the original Léoville winery","At a merchant’s cellar in Bordeaux"],"why":"Barton had already purchased Langoa in 1821. Its winemaking facilities allowed him to buy just the vineyards when he acquired part of Léoville.","needs":[],"certified":true,"series":"bordeaux","related":"hard-204"},
{"code":"hard-364","tier":2,"name":"Bordeaux","q":"Do all three Léoville estates in Saint-Julien have the same rank?","a":"Yes, all three are second growths","options":["Yes, all three are second growths","Only Barton is a third growth","Only Las Cases is a first growth","Yes, all three are third growths"],"why":"Las Cases, Barton and Poyferré all ranked as second growths in 1855. They share an origin but make distinct wines.","needs":[],"certified":true,"series":"bordeaux","related":"hard-204"},
{"code":"hard-365","tier":2,"name":"Bordeaux","q":"I’ve tried all three Léovilles. Which other two Saint-Julien second growths could we taste?","a":"Ducru-Beaucaillou and Gruaud Larose","options":["Ducru-Beaucaillou and Gruaud Larose","Talbot and Beychevelle","Lagrange and Langoa Barton","Branaire-Ducru and Saint-Pierre"],"why":"Ducru-Beaucaillou and Gruaud Larose make five with the Léovilles. The other pairs are Saint-Julien estates in the third or fourth tier.","needs":[],"certified":true,"series":"bordeaux","related":"bordeaux-julien"},
{"code":"hard-366","tier":2,"name":"Bordeaux","q":"How do Ducru-Beaucaillou and Branaire-Ducru rank in the 1855 classification, in that order?","a":"Second and fourth","options":["Second and fourth","Fourth and second","Second and third","Third and fourth"],"why":"Ducru-Beaucaillou is a second growth. Branaire-Ducru is a fourth growth. Both are in Saint-Julien, so the similar names can be confusing.","needs":[],"certified":true,"series":"bordeaux","related":"bordeaux-julien"},
{"code":"hard-367","tier":2,"name":"Bordeaux","q":"Which river deposited the gravel under the vines at Léoville Barton?","a":"Garonne","options":["Garonne","Dordogne","Isle","Ciron"],"why":"The estate sits on an outcrop of Garonne gravel in Saint-Julien. The gravel varies in depth above a layer of clay.","needs":[],"certified":true,"series":"bordeaux","related":"hard-1"},
{"code":"hard-368","tier":2,"name":"Bordeaux","q":"Which Saint-Julien flight takes us from a second to a third to a fourth growth?","a":"Gruaud Larose, Lagrange, Talbot","options":["Gruaud Larose, Lagrange, Talbot","Gruaud Larose, Talbot, Lagrange","Lagrange, Léoville Barton, Beychevelle","Ducru-Beaucaillou, Saint-Pierre, Langoa Barton"],"why":"Gruaud Larose is a second growth, Lagrange a third and Talbot a fourth. All three share the same communal appellation.","needs":[],"certified":true,"series":"bordeaux","related":"bordeaux-julien"},
{"code":"hard-369","tier":2,"name":"Bordeaux","q":"Which two Saint-Estèphe second growths could we taste side by side?","a":"Cos d’Estournel and Montrose","options":["Cos d’Estournel and Montrose","Montrose and Calon-Ségur","Cos d’Estournel and Cos Labory","Calon-Ségur and Lafon-Rochet"],"why":"Cos d’Estournel and Montrose are the commune’s two second growths. Calon-Ségur is a third, Lafon-Rochet a fourth and Cos Labory a fifth.","needs":[],"certified":true,"series":"bordeaux","related":"hard-203"},
{"code":"hard-370","tier":2,"name":"Bordeaux","q":"We’re pouring Cos Labory and then Cos d’Estournel. What are their 1855 ranks?","a":"Fifth and second","options":["Fifth and second","Second and fifth","Fourth and second","Fifth and third"],"why":"Both come from Saint-Estèphe. Cos Labory is a fifth growth and Cos d’Estournel a second, despite the shared first word.","needs":[],"certified":true,"series":"bordeaux","related":"hard-203"},
{"code":"hard-371","tier":2,"name":"Bordeaux","q":"Where do the breezes that dry the vines at Château Montrose come from?","a":"The Gironde estuary","options":["The Gironde estuary","The Atlantic side of the Médoc dunes","The Dordogne valley","The Ciron valley"],"why":"Montrose sits alongside the Gironde. Its exposure to air movement can help dry the canopy after showers, while gravel helps drain the soil.","needs":[],"certified":true,"series":"bordeaux","related":"hard-1"},
{"code":"hard-372","tier":2,"name":"Bordeaux","q":"What type of soil is under the Cabernet vines at Château Montrose?","a":"Deep gravel over clay","options":["Deep gravel over clay","Thin clay over limestone","Sand over gravel","Gravel over chalk"],"why":"Montrose describes deep gravel over a clay subsoil. The surface sheds excess rain while the underlying clay can buffer dry periods.","needs":[],"certified":true,"series":"bordeaux","related":"hard-1"},
{"code":"hard-373","tier":2,"name":"Bordeaux","q":"I loved Château Margaux. What’s the estate’s second red called?","a":"Pavillon Rouge","options":["Pavillon Rouge","Le Petit Mouton","Le Clarence de Haut-Brion","Les Forts de Latour"],"why":"Pavillon Rouge du Château Margaux is the estate’s second red. Pavillon Blanc is a separate white wine.","needs":[],"certified":true,"series":"bordeaux","related":"hard-175"},
{"code":"hard-374","tier":2,"name":"Bordeaux","q":"Why is Château Margaux’s Pavillon Blanc labeled Bordeaux instead of Margaux?","a":"The Margaux appellation covers reds only","options":["The Margaux appellation covers reds only","Margaux requires Sémillon in white blends","Margaux allows only sweet whites","Only the grand vin can carry the Margaux name"],"why":"The estate can make a white wine, but the Margaux appellation covers reds. Pavillon Blanc is sold under the broader Bordeaux appellation.","needs":[],"certified":true,"series":"bordeaux","related":"hard-175"},
{"code":"hard-375","tier":2,"name":"Bordeaux","q":"How do Rauzan-Ségla and Rauzan-Gassies compare in the 1855 classification?","a":"Both are second growths","options":["Both are second growths","Ségla ranks second and Gassies third","Gassies ranks second and Ségla third","Both are third growths"],"why":"These are two separate estates in Margaux. Both sit in the second tier of the 1855 red classification.","needs":[],"certified":true,"series":"bordeaux","related":"hard-205"},
{"code":"hard-376","tier":2,"name":"Bordeaux","q":"Where does Château Palmer rank in the 1855 classification?","a":"Third growth","options":["Third growth","Second growth","Fourth growth","Fifth growth"],"why":"Palmer is a third growth in Margaux. Its wines can cost as much as a second growth, but price today doesn’t change the rank.","needs":[],"certified":true,"series":"bordeaux","related":"hard-205"},
{"code":"hard-377","tier":2,"name":"Bordeaux","q":"We’re visiting both Rauzans and Lascombes. Which two Margaux second growths are we missing?","a":"Brane-Cantenac and Durfort-Vivens","options":["Brane-Cantenac and Durfort-Vivens","Brane-Cantenac and Cantenac Brown","Durfort-Vivens and Palmer","Giscours and d’Issan"],"why":"Brane-Cantenac and Durfort-Vivens complete the five. Cantenac Brown, Palmer, Giscours and d’Issan are all Margaux third growths.","needs":[],"certified":true,"series":"bordeaux","related":"hard-205"},
{"code":"hard-378","tier":2,"name":"Bordeaux","q":"My label says Pessac-Léognan. Why does the older classification list the wine under Graves?","a":"The ranking predates the appellation","options":["The ranking predates the appellation","The château changed districts after a sale","Pessac-Léognan is a rank within Graves","Graves is the ranking for red wines alone"],"why":"Graves classified its wines in 1953 and revised the list in 1959. The Pessac-Léognan appellation followed in 1987.","needs":[],"certified":true,"series":"bordeaux","related":"bordeaux-gr-history"},
{"code":"hard-379","tier":2,"name":"Bordeaux","q":"The Médoc’s classified growths have five ranks. How many are there in Graves?","a":"One","options":["One","Two","Three","Five"],"why":"Graves lists its classified wines by estate and color. They share one rank. The five numbered growths belong to the 1855 red list.","needs":[],"certified":true,"series":"bordeaux","related":"bordeaux-gr-history"},
{"code":"hard-380","tier":2,"name":"Bordeaux","q":"When did Graves expand the list of wines it first classified in 1953?","a":"1959","options":["1959","1955","1973","1987"],"why":"The first Graves list appeared in 1953 and was revised in 1959. The 1987 date refers to the creation of Pessac-Léognan.","needs":[],"certified":true,"series":"bordeaux","related":"bordeaux-gr-history"},
{"code":"hard-381","tier":2,"name":"Bordeaux","q":"Which estate could pour us both a red and a white that are classified in Graves?","a":"Domaine de Chevalier","options":["Domaine de Chevalier","Château Haut-Bailly","Château Pape Clément","Château Couhins"],"why":"Domaine de Chevalier is classified for both its red and its dry white. Haut-Bailly and Pape Clément were listed for red and Couhins for white.","needs":[],"certified":true,"series":"bordeaux","related":"hard-207"},
{"code":"hard-382","tier":2,"name":"Bordeaux","q":"I loved Laville Haut-Brion. Which white should I look for from the 2009 vintage onward?","a":"Château La Mission Haut-Brion Blanc","options":["Château La Mission Haut-Brion Blanc","Château Haut-Brion Blanc","La Clarté de Haut-Brion","Domaine de Chevalier Blanc"],"why":"The classified white formerly called Laville Haut-Brion resumed the name Château La Mission Haut-Brion Blanc in 2009.","needs":[],"certified":true,"series":"bordeaux","related":"hard-207"},
{"code":"hard-383","tier":2,"name":"Bordeaux","q":"Like Couhins, which of these Graves estates is classified for white alone?","a":"Château Couhins-Lurton","options":["Château Couhins-Lurton","Château Carbonnieux","Château Olivier","Château Haut-Bailly"],"why":"Couhins and Couhins-Lurton are both listed for white. Carbonnieux and Olivier are listed for both colors, Haut-Bailly for red.","needs":[],"certified":true,"series":"bordeaux","related":"hard-207"},
{"code":"hard-384","tier":2,"name":"Bordeaux","q":"Which château appears on both the 1855 red list and the Graves classification?","a":"Château Haut-Brion","options":["Château Haut-Brion","Château La Mission Haut-Brion","Château Pape Clément","Château Haut-Bailly"],"why":"Haut-Brion appears in both systems. Its red is a first growth on the 1855 list and a Cru Classé de Graves.","needs":[],"certified":true,"series":"bordeaux","related":"hard-20"},
{"code":"hard-385","tier":2,"name":"Bordeaux","q":"Does Haut-Brion’s white share the red’s first-growth status from 1855?","a":"No, only the red received that title","options":["No, only the red received that title","Yes, the title covers both colors","No, the white received a second-growth title","Yes, but only for vintages after 1959"],"why":"The 1855 white classification covered sweet Sauternes and Barsac. Haut-Brion’s dry white does not inherit the red’s first-growth title.","needs":[],"certified":true,"series":"bordeaux","related":"hard-20"},
{"code":"hard-386","tier":2,"name":"Bordeaux","q":"I remember drinking Bahans Haut-Brion. What name replaced it?","a":"Le Clarence de Haut-Brion","options":["Le Clarence de Haut-Brion","La Chapelle de La Mission Haut-Brion","La Clarté de Haut-Brion","Pavillon Rouge"],"why":"The second red changed its name to Le Clarence de Haut-Brion with the 2007 vintage. The new name honors Clarence Dillon.","needs":[],"certified":true,"series":"bordeaux","related":"medium-72"},
{"code":"hard-387","tier":2,"name":"Bordeaux","q":"What does Saint-Émilion Grand Cru by itself tell me on a label?","a":"The wine qualifies for that appellation","options":["The wine qualifies for that appellation","The château holds Grand Cru Classé status","The vineyard has a permanent cru ranking","The estate holds the top rank on the new list"],"why":"Saint-Émilion Grand Cru is an appellation. The extra word Classé identifies a classified estate.","needs":[],"certified":true,"series":"bordeaux","related":"bordeaux-st-label"},
{"code":"hard-388","tier":2,"name":"Bordeaux","q":"Which two Saint-Émilion estates earned the A rank in the 2022 classification?","a":"Figeac and Pavie","options":["Figeac and Pavie","Ausone and Cheval Blanc","Angélus and Pavie","Figeac and Cheval Blanc"],"why":"Figeac joined Pavie at Premier Grand Cru Classé A in 2022. Older lists include different names, so the year matters.","needs":[],"certified":true,"series":"bordeaux","related":"hard-178"},
{"code":"hard-389","tier":2,"name":"Bordeaux","q":"What did UNESCO recognize in Saint-Émilion in 1999?","a":"Its historic vineyard landscape","options":["Its historic vineyard landscape","Its underground church alone","Its wine classification system","Its traditional barrel-making methods"],"why":"UNESCO recognized the whole cultural landscape, from the vineyards to the settlements and historic buildings.","needs":[],"certified":true,"series":"bordeaux","related":"hard-178"},
{"code":"hard-390","tier":2,"name":"Bordeaux","q":"Why aren’t Cheval Blanc and Ausone on the 2022 Saint-Émilion list?","a":"They chose not to participate","options":["They chose not to participate","They moved down to Grand Cru Classé","Their previous rankings were renewed separately","They applied through their second labels"],"why":"Cheval Blanc and Ausone withdrew from the 2022 process. Their absence reflects that choice. Both estates remain in Saint-Émilion.","needs":[],"certified":true,"series":"bordeaux","related":"hard-178"},
{"code":"hard-391","tier":2,"name":"Bordeaux","q":"I’ve seen 12 and 14 Premiers Grands Crus Classés in the 2022 Saint-Émilion ranking. Why?","a":"The larger count includes both A estates","options":["The larger count includes both A estates","The larger count includes two satellite estates","Two estates joined after an appeal","Two were left out after a change of ownership"],"why":"Figeac and Pavie are the two A estates. Together with 12 other Premiers Grands Crus Classés they bring the total to 14.","needs":[],"certified":true,"series":"bordeaux","related":"hard-178"},
{"code":"hard-392","tier":2,"name":"Bordeaux","q":"Montagne, Lussac and Puisseguin are three Saint-Émilion satellites. What’s the fourth?","a":"Saint-Georges","options":["Saint-Georges","Lalande","Castillon","Fronsac"],"why":"Saint-Georges completes the four satellites. Each has its own appellation, even though Saint-Émilion appears in the name.","needs":[],"certified":true,"series":"bordeaux","related":"bordeaux-st-sat"},
{"code":"hard-393","tier":2,"name":"Bordeaux","q":"Why can’t a wine labeled Montagne-Saint-Émilion qualify as Saint-Émilion Grand Cru Classé?","a":"Its vines are in a separate appellation","options":["Its vines are in a separate appellation","It must bottle the wine in Saint-Émilion first","It has to make a pure Merlot first","It needs to be owned by a classified estate"],"why":"The classification concerns estates in the Saint-Émilion Grand Cru appellation. Montagne-Saint-Émilion has its own boundaries and rules.","needs":[],"certified":true,"series":"bordeaux","related":"bordeaux-st-sat"},
{"code":"hard-394","tier":2,"name":"Bordeaux","q":"What’s under the famous gravel ridges at Château Figeac?","a":"Blue clay","options":["Blue clay","Chalk","Schist","Limestone"],"why":"Figeac’s three rises of Günz gravel have blue clay at depth. The gravel drains readily and the deeper clay can retain water.","needs":[],"certified":true,"series":"bordeaux","related":"bordeaux-fig"},
{"code":"hard-395","tier":2,"name":"Bordeaux","q":"Which Saint-Émilion estate grows roughly equal shares of Merlot, Cabernet Franc and Cabernet Sauvignon?","a":"Château Figeac","options":["Château Figeac","Château Ausone","Château Pavie","Château Angélus"],"why":"At Figeac the two Cabernets together occupy roughly two-thirds of the vineyard, a distinctive planting for Saint-Émilion.","needs":[],"certified":true,"series":"bordeaux","related":"bordeaux-fig"},
{"code":"hard-396","tier":2,"name":"Bordeaux","q":"Which grape usually partners Cabernet Franc in Cheval Blanc?","a":"Merlot","options":["Merlot","Cabernet Sauvignon","Malbec","Petit Verdot"],"why":"Merlot and Cabernet Franc are central to Cheval Blanc. There is also some Cabernet Sauvignon, and the proportions in the final wine vary.","needs":[],"certified":true,"series":"bordeaux","related":"hard-174"},
{"code":"hard-397","tier":2,"name":"Bordeaux","q":"Which three soil types would we see on a walk through Cheval Blanc’s vineyards?","a":"Clay, gravel and sand","options":["Clay, gravel and sand","Clay, limestone and flint","Chalk, marl and sand","Gravel, limestone and chalk"],"why":"Clay, gravel and sand hold and drain water differently. One season can have very different effects across the estate.","needs":[],"certified":true,"series":"bordeaux","related":"hard-174"},
{"code":"hard-398","tier":2,"name":"Bordeaux","q":"What did our Pomerol guide mean by crasse de fer?","a":"An iron-rich layer below the surface","options":["An iron-rich layer below the surface","A layer of compacted blue clay","A seam of fossil-rich limestone","A surface layer of quartz gravel"],"why":"Crasse de fer refers to iron-rich material in the subsoil, sometimes called ironpan. Its presence varies across the appellation.","needs":[],"certified":true,"series":"bordeaux","related":"bordeaux-pom-iron"},
{"code":"hard-399","tier":2,"name":"Bordeaux","q":"Which Pomerol estate sits on the famous mound of deep blue clay?","a":"Pétrus","options":["Pétrus","Le Pin","Château Lafleur","Château La Conseillante"],"why":"Pétrus sits on an unusual concentration of blue clay on the Pomerol plateau. Its ability to retain water is important for the estate’s Merlot.","needs":[],"certified":true,"series":"bordeaux","related":"hard-2"},
{"code":"hard-400","tier":2,"name":"Bordeaux","q":"Which Pomerol did the Moueix family create from the heart of Certan Giraud?","a":"Château Hosanna","options":["Château Hosanna","Château Trotanoy","Château La Fleur-Pétrus","Château Providence"],"why":"When the Moueix firm bought Certan Giraud in 1999, its core parcels became Château Hosanna.","needs":[],"certified":true,"series":"bordeaux","related":"hard-2"},
{"code":"hard-401","tier":2,"name":"Bordeaux","q":"Which of these Pomerols usually has the largest share of Cabernet Franc?","a":"Lafleur","options":["Lafleur","Le Pin","Pétrus","La Conseillante"],"why":"Cabernet Franc can account for about half of Lafleur. Merlot dominates the other three wines.","needs":[],"certified":true,"series":"bordeaux","related":"medium-58"},
{"code":"hard-402","tier":2,"name":"Bordeaux","q":"Which Pomerol did Jacques Thienpont first make in 1979?","a":"Le Pin","options":["Le Pin","Vieux Château Certan","Lafleur","La Conseillante"],"why":"Jacques Thienpont made his first vintage of Le Pin in 1979. The name refers to a pine tree by the vineyard.","needs":[],"certified":true,"series":"bordeaux","related":"medium-58"},
{"code":"hard-403","tier":2,"name":"Bordeaux","q":"I loved Lafleur, Le Pin and Clos l’Église. Which other wine here comes from the same appellation?","a":"Pétrus","options":["Pétrus","Ausone","Angélus","Pavie"],"why":"The first three estates and Pétrus are in Pomerol. Ausone, Angélus and Pavie are in neighboring Saint-Émilion.","needs":[],"certified":true,"series":"bordeaux","related":"hard-21"},
{"code":"hard-404","tier":2,"name":"Bordeaux","q":"What rock lies under Saint-Émilion’s plateau and forms the walls of its underground church?","a":"Limestone","options":["Limestone","Sandstone","Schist","Basalt"],"why":"Much of the old town sits on fossil-bearing limestone. The builders dug the church directly into this rock.","needs":[],"certified":true,"series":"bordeaux","related":"hard-2"},
{"code":"hard-405","tier":2,"name":"Bordeaux","q":"A grower in Pomerol mentioned Bouchet in his blend. Which grape did he mean?","a":"Cabernet Franc","options":["Cabernet Franc","Merlot","Cabernet Sauvignon","Malbec"],"why":"Bouchet is a traditional local name for Cabernet Franc. You may hear it particularly at Château Lafleur.","needs":[],"certified":true,"series":"bordeaux","related":"hard-2"},
{"code":"hard-406","tier":2,"name":"Bordeaux","q":"Which of these places uses its own Côtes designation for reds outside the Côtes de Bordeaux appellation?","a":"Bourg","options":["Bourg","Castillon","Francs","Cadillac"],"why":"Côtes de Bourg is a separate appellation. Castillon, Francs and Cadillac can all appear before Côtes de Bordeaux on a red wine label.","needs":[],"certified":true,"series":"bordeaux","related":"bordeaux-cotes"},
{"code":"hard-407","tier":2,"name":"Bordeaux","q":"Which river meets the Garonne and helps create the morning mist in Sauternes?","a":"The Ciron","options":["The Ciron","The Isle","The Dronne","The Dordogne"],"why":"The cooler Ciron meets the warmer Garonne in the Sauternes area. The temperature contrast helps create the mist that encourages Botrytis.","needs":[],"certified":true,"series":"bordeaux","related":"hard-17"},
{"code":"hard-408","tier":2,"name":"Bordeaux","q":"Of vineyards in Barsac and Sauternes village, which could use the Barsac appellation?","a":"The Barsac vineyard only","options":["The Barsac vineyard only","The Sauternes village vineyard only","Both, if they meet the same sweetness rules","Both, if the estates are classified"],"why":"Barsac is one of the five Sauternes communes. Its qualifying wines can use either name. Sauternes village lies outside Barsac.","needs":[],"certified":true,"series":"bordeaux","related":"bordeaux-saut-rules"},
{"code":"hard-409","tier":2,"name":"Bordeaux","q":"Barsac, Bommes, Preignac and Sauternes are four of the five villages for Sauternes. What’s the fifth?","a":"Fargues","options":["Fargues","Cérons","Loupiac","Cadillac"],"why":"Fargues is the fifth commune. Château Rieussec is one of its best-known estates. The other choices have their own sweet-wine appellations.","needs":[],"certified":true,"series":"bordeaux","related":"bordeaux-saut-rules"},
{"code":"hard-410","tier":2,"name":"Bordeaux","q":"Counting d’Yquem’s special rank, how many tiers were in the 1855 sweet-wine classification?","a":"Three","options":["Three","Two","Four","Five"],"why":"The sweet list has second growths, first growths and a unique superior first growth for Yquem. The red list has five numbered tiers.","needs":[],"certified":true,"series":"bordeaux","related":"hard-202"},
{"code":"hard-411","tier":2,"name":"Bordeaux","q":"Which pair would give us two first growths from Barsac?","a":"Coutet and Climens","options":["Coutet and Climens","Coutet and Doisy-Daëne","Climens and Nairac","Doisy-Védrines and Doisy-Daëne"],"why":"Coutet and Climens are the two Barsac first growths. The other Barsac estates in these choices were classified as second growths.","needs":[],"certified":true,"series":"bordeaux","related":"bordeaux-barsac"},
{"code":"hard-412","tier":2,"name":"Bordeaux","q":"I know Climens for sweet Barsac. What should I expect if I order its Asphodèle?","a":"A dry white Bordeaux","options":["A dry white Bordeaux","A sweet Barsac","A late-harvest Loupiac","A sweet Graves Supérieures"],"why":"Asphodèle was the estate’s first dry white. It’s a Bordeaux Blanc Sec made entirely from Sémillon.","needs":[],"certified":true,"series":"bordeaux","related":"bordeaux-barsac"},
{"code":"hard-413","tier":2,"name":"Bordeaux","q":"Which grape does Climens use on its own for sweet Barsac?","a":"Sémillon","options":["Sémillon","Sauvignon Blanc","Muscadelle","Chenin Blanc"],"why":"Climens makes its classic sweet Barsac from Sémillon alone. Many neighboring estates blend Sémillon with Sauvignon Blanc.","needs":[],"certified":true,"series":"bordeaux","related":"medium-60"},
{"code":"hard-414","tier":2,"name":"Bordeaux","q":"What lies beneath the reddish, clay-rich sand at Château Climens?","a":"Limestone","options":["Limestone","Sandstone","Iron-rich gravel","Blue clay"],"why":"At Climens, reddish clay and sand cover limestone. Roots can follow cracks in the underlying rock.","needs":[],"certified":true,"series":"bordeaux","related":"medium-60"},
{"code":"hard-415","tier":2,"name":"Bordeaux","q":"We’re visiting Suduiraut first and Rieussec second. Which villages will we visit, in order?","a":"Preignac and Fargues","options":["Preignac and Fargues","Fargues and Preignac","Barsac and Bommes","Bommes and Barsac"],"why":"Suduiraut is in Preignac and Rieussec is in Fargues. Both are first growths in the sweet 1855 classification.","needs":[],"certified":true,"series":"bordeaux","related":"bordeaux-saut-estates"},
{"code":"hard-416","tier":2,"name":"Bordeaux","q":"Which two Sauternes first growths could we visit in Bommes?","a":"La Tour Blanche and Lafaurie-Peyraguey","options":["La Tour Blanche and Lafaurie-Peyraguey","Suduiraut and Rieussec","Coutet and Climens","Guiraud and Suduiraut"],"why":"La Tour Blanche and Lafaurie-Peyraguey are in Bommes. Coutet and Climens would keep you together in a different commune, Barsac.","needs":[],"certified":true,"series":"bordeaux","related":"bordeaux-saut-estates"},
{"code":"hard-417","tier":2,"name":"Bordeaux","q":"I’ve seen a wine from d’Yquem called just Y. What style is it?","a":"A dry Bordeaux white","options":["A dry Bordeaux white","A lighter sweet Sauternes","A sweet second wine from Barsac","A sparkling Crémant de Bordeaux"],"why":"Y, pronounced Ygrec, is the estate’s dry white Bordeaux. It’s a different style from the celebrated botrytized Sauternes.","needs":[],"certified":true,"series":"bordeaux","related":"medium-63"},
{"code":"hard-418","tier":2,"name":"Bordeaux","q":"Why can’t a Sauternes château sell its dry white under the same appellation as its sweet wine?","a":"The dry wine lacks the required sweetness","options":["The dry wine lacks the required sweetness","The designation requires pure Sémillon","The dry wine must mature in new barrels","Only classified estates qualify"],"why":"The Sauternes designation is for sweet white wine. Producers can bottle qualifying dry whites under a broader designation such as Bordeaux.","needs":[],"certified":true,"series":"bordeaux","related":"medium-63"},
{"code":"hard-419","tier":2,"name":"Bordeaux","q":"Where would I find fossil oyster beds above the Garonne in sweet-wine country?","a":"Sainte-Croix-du-Mont","options":["Sainte-Croix-du-Mont","Barsac","Cérons","Loupiac"],"why":"Sainte-Croix-du-Mont is famous for its exposed fossil oyster beds. It sits on the right bank of the Garonne, across from the Sauternes area.","needs":[],"certified":true,"series":"bordeaux","related":"bordeaux-sweet-east"},
{"code":"hard-420","tier":2,"name":"Bordeaux","q":"Which two sweet wines come from the opposite bank of the Garonne from Sauternes?","a":"Loupiac and Sainte-Croix-du-Mont","options":["Loupiac and Sainte-Croix-du-Mont","Barsac and Cérons","Cérons and Loupiac","Barsac and Sainte-Croix-du-Mont"],"why":"Loupiac and Sainte-Croix-du-Mont lie on the right bank of the Garonne. Barsac and Cérons are on the left bank.","needs":[],"certified":true,"series":"bordeaux","related":"bordeaux-sweet-east"},
{"code":"hard-421","tier":2,"name":"Bordeaux","q":"I read that Entre-Deux-Mers is always white. What changed with the 2023 vintage?","a":"Red wine became eligible under the appellation","options":["Red wine became eligible under the appellation","Rosé became eligible alongside white","Sweet whites could use the same designation","The name became a subzone of Bordeaux Supérieur"],"why":"Reds already grew in the area but carried other names. Qualifying reds from 2023 onward can use Entre-Deux-Mers.","needs":[],"certified":true,"series":"bordeaux","related":"bordeaux-entre"},
{"code":"hard-422","tier":2,"name":"Bordeaux","q":"What can a small share of Petit Verdot add to a red Médoc?","a":"Dark color, firm tannins and spice","options":["Dark color, firm tannins and spice","Rounded texture, soft tannins and plum","Lighter color, fresh acidity and red fruit","Gentle tannins, mint and raspberry"],"why":"Petit Verdot can bring concentrated pigment, grip and spicy aromas even in small proportions. It needs enough warmth and time to ripen fully.","needs":[],"certified":true,"series":"bordeaux","related":"bordeaux-verdot"},
{"code":"hard-423","tier":2,"name":"Bordeaux","q":"Why might Petit Verdot struggle in a short, cool Bordeaux season?","a":"It ripens late and may taste green","options":["It ripens late and may taste green","It ripens early and can lose acidity","Its thin skins give too little color","Sugars climb before the tannins ripen"],"why":"Petit Verdot ripens later than Merlot. In a short season its skins and seeds may still taste green at harvest.","needs":[],"certified":true,"series":"bordeaux","related":"bordeaux-verdot"},
{"code":"hard-424","tier":2,"name":"Tasting","q":"In a classic white Bordeaux, which grape brings the herbal notes and which adds body?","a":"Sauvignon Blanc for herbs, Sémillon for body","options":["Sauvignon Blanc for herbs, Sémillon for body","Sémillon for herbs, Sauvignon Blanc for body","Muscadelle for herbs, Sauvignon Blanc for body","Sémillon for herbs, Muscadelle for body"],"why":"Sauvignon Blanc often brings citrus and herbs. Sémillon can add a waxy texture. Oak and lees can add richness too.","needs":[],"certified":true,"series":"bordeaux","related":"hard-24"},
{"code":"hard-425","tier":2,"name":"Tasting","q":"This white smells of cut herbs and grapefruit but feels creamy and finishes with toast. Which style fits?","a":"A barrel-fermented white Pessac-Léognan","options":["A barrel-fermented white Pessac-Léognan","A barrel-fermented Meursault","A tank-fermented Sancerre","A tank-fermented Chablis"],"why":"Oak can explain the toast in either Meursault or Pessac-Léognan. The herbal note suggests Sauvignon Blanc in the Bordeaux blend.","needs":[],"certified":true,"series":"bordeaux","related":"hard-24"},
{"code":"hard-426","tier":2,"name":"Tasting","q":"Both wines smell of honey and apricot. Which clues favor Sauternes over a sweet Mosel Auslese?","a":"A full body with about 14% alcohol","options":["A full body with about 14% alcohol","A light body with about 8% alcohol","Delicate lime notes with low alcohol","A light texture and a faint spritz"],"why":"Both can be very sweet. Sauternes often feels fuller and higher in alcohol, while a sweet Mosel Auslese tends to feel lighter.","needs":[],"certified":true,"series":"bordeaux","related":"hard-17"},
{"code":"hard-427","tier":2,"name":"Tasting","q":"Both whites smell of honey and toast. What best separates sweet Sauternes from mature dry Graves?","a":"Noticeable sweetness on the palate","options":["Noticeable sweetness on the palate","A deep gold color","Toasty aromas from the barrel","A waxy texture"],"why":"Sémillon and bottle age can give dry Graves honeyed aromas. Look for actual sweetness on the palate in Sauternes.","needs":[],"certified":true,"series":"bordeaux","related":"hard-17"},
{"code":"hard-428","tier":2,"name":"Tasting","q":"Both young reds have dark fruit. Which clues favor Pauillac over Beaujolais?","a":"Firm tannins and a full body","options":["Firm tannins and a full body","Light tannins and juicy acidity","A full body with very little grip","A silky texture with banana and violet"],"why":"Cabernet-led Pauillac generally has more tannin and weight than young Gamay. Both wines can have lively acidity.","needs":[],"certified":true,"series":"bordeaux","related":"hard-246"},
{"code":"hard-429","tier":2,"name":"Tasting","q":"Both reds smell of cedar. Which clues favor a mature Médoc over a young Cabernet aged in new oak?","a":"Softening tannins, a tawny rim and tobacco","options":["Softening tannins, a tawny rim and tobacco","Firm tannins, a purple rim and cassis","A purple core with vanilla and toast","A drying grip with blackberry and mint"],"why":"Oak can give cedar to a young wine. A changing rim, softened tannins and developed savory aromas together make a stronger case for bottle age.","needs":[],"certified":true,"series":"bordeaux","related":"hard-246"},
{"code":"hard-430","tier":2,"name":"Tasting","q":"Why can it be so hard to tell Saint-Émilion from Pomerol in a blind tasting?","a":"Both can be Merlot-led with similar oak","options":["Both can be Merlot-led with similar oak","Both mainly grow Cabernet Franc","Both depend on deep gravel near the river","Many vineyards qualify for either name"],"why":"The two regions share grapes and cellar techniques. A plush texture can suggest Merlot without pinpointing the appellation.","needs":[],"certified":true,"series":"bordeaux","related":"medium-439"},
{"code":"hard-431","tier":2,"name":"Tasting","q":"We’re tasting young Pomerol first and Pauillac second. Which notes best fit that order?","a":"Soft plum and cocoa, then firm cassis and cedar","options":["Soft plum and cocoa, then firm cassis and cedar","Firm cassis and cedar, then soft plum and cocoa","Tart cherry and violet, then plum and cocoa","Firm cedar and cassis, then raspberry and rose"],"why":"Merlot-led Pomerol often feels rounder than Cabernet-led Pauillac. The vintage and producer can affect that contrast.","needs":[],"certified":true,"series":"bordeaux","related":"medium-439"},
{"code":"hard-432","tier":2,"name":"Champagne","q":"I’d like to visit the house that makes Cristal. Which one is it?","a":"Louis Roederer","options":["Louis Roederer","Pol Roger","Taittinger","Perrier-Jouët"],"why":"Louis Roederer created Cristal in 1876 for Tsar Alexander II of Russia.","needs":[],"certified":true,"series":"champagne","related":"champagne-houses"},
{"code":"hard-433","tier":2,"name":"Champagne","q":"I loved La Grande Dame at a wedding. Which Champagne house makes it?","a":"Veuve Clicquot","options":["Veuve Clicquot","Laurent-Perrier","Bollinger","Pommery"],"why":"La Grande Dame honors Madame Clicquot, who helped pioneer the riddling table in 1816.","needs":[],"certified":true,"series":"champagne","related":"champagne-houses"},
{"code":"hard-434","tier":2,"name":"Champagne","q":"Which house should I look for if I want Comtes de Champagne Blanc de Blancs?","a":"Taittinger","options":["Taittinger","Charles Heidsieck","Louis Roederer","Pol Roger"],"why":"Taittinger sources the Chardonnay for this wine from five Grand Cru villages in the Côte des Blancs.","needs":[],"certified":true,"series":"champagne","related":"champagne-houses"},
{"code":"hard-435","tier":2,"name":"Champagne","q":"I’ve had Pol Roger’s Brut Réserve. Which prestige cuvée on your list comes from the same house?","a":"Cuvée Sir Winston Churchill","options":["Cuvée Sir Winston Churchill","La Grande Dame","Belle Époque","Blanc des Millénaires"],"why":"Pol Roger named its prestige cuvée for Churchill. La Grande Dame is from Veuve Clicquot and Belle Époque from Perrier-Jouët.","needs":[],"certified":true,"series":"champagne","related":"champagne-houses","shared":["Cuvée Sir Winston Churchill","La Grande Dame","Belle Époque","Blanc des Millénaires"]},
{"code":"hard-436","tier":2,"name":"Champagne","q":"I remember the white flowers on a Belle Époque bottle. Which Champagne house was it?","a":"Perrier-Jouët","options":["Perrier-Jouët","Piper-Heidsieck","Charles Heidsieck","Laurent-Perrier"],"why":"Émile Gallé designed the Japanese anemones for Perrier-Jouët in 1902.","needs":[],"certified":true,"series":"champagne","related":"champagne-houses"},
{"code":"hard-437","tier":2,"name":"Champagne","q":"We had Blanc des Millénaires at our wedding. Who makes that Champagne?","a":"Charles Heidsieck","options":["Charles Heidsieck","Piper-Heidsieck","Taittinger","Ruinart"],"why":"Charles Heidsieck makes this vintage Blanc de Blancs from Chardonnay. Piper-Heidsieck is a separate house.","needs":[],"certified":true,"series":"champagne","related":"champagne-houses"},
{"code":"hard-438","tier":2,"name":"Champagne","q":"What do the initials R.D. mean on a Bollinger label?","a":"Recently disgorged","options":["Recently disgorged","Reserve blend","Reduced dosage","Recently bottled"],"why":"R.D. stands for récemment dégorgé. The wine spends an extended time on its lees before the sediment is removed close to release.","needs":[],"certified":true,"series":"champagne","related":"champagne-release"},
{"code":"hard-439","tier":2,"name":"Champagne","q":"I found two Dom Pérignons from the same vintage. What sets the P2 release apart?","a":"It aged longer on the lees","options":["It aged longer on the lees","It was made from the second press fraction","It received a second dosage","It was bottled at a lower pressure"],"why":"P2 means Plénitude 2. The house holds some bottles back on their yeast sediment for a later release.","needs":[],"certified":true,"series":"champagne","related":"champagne-release"},
{"code":"hard-440","tier":2,"name":"Champagne","q":"Which grape does Krug use for its single-vineyard Clos du Mesnil?","a":"Chardonnay","options":["Chardonnay","Pinot Noir","Meunier","Pinot Blanc"],"why":"Clos du Mesnil is a walled Chardonnay vineyard in Le Mesnil-sur-Oger. Each release comes from a single harvest.","needs":[],"certified":true,"series":"champagne","related":"champagne-clos"},
{"code":"hard-441","tier":2,"name":"Champagne","q":"Which grape does Krug grow in its walled vineyard Clos d’Ambonnay?","a":"Pinot Noir","options":["Pinot Noir","Chardonnay","Meunier","Pinot Gris"],"why":"Krug makes this Blanc de Noirs from one walled plot of Pinot Noir in Ambonnay.","needs":[],"certified":true,"series":"champagne","related":"champagne-clos"},
{"code":"hard-442","tier":2,"name":"Champagne","q":"Salon gets its Chardonnay from a single village. Which one?","a":"Le Mesnil-sur-Oger","options":["Le Mesnil-sur-Oger","Avize","Cramant","Chouilly"],"why":"Salon comes from several plots within Le Mesnil-sur-Oger. A single village can supply more than one vineyard.","needs":[],"certified":true,"series":"champagne","related":"champagne-villages"},
{"code":"hard-443","tier":2,"name":"Champagne","q":"Where in Champagne is the Jacques Selosse estate based?","a":"Avize","options":["Avize","Bouzy","Aÿ","Verzenay"],"why":"The Selosse family is based in Avize, a Grand Cru village in the Côte des Blancs.","needs":[],"certified":true,"series":"champagne","related":"champagne-villages"},
{"code":"hard-444","tier":2,"name":"Champagne","q":"What did Champagne’s historic échelle des crus rank, compared with Burgundy’s vineyard system?","a":"Whole villages","options":["Whole villages","Individual vineyards","Individual producers","Single harvests"],"why":"Champagne ranked whole villages under the échelle des crus. A Grand Cru Champagne can blend fruit from several qualifying villages.","needs":[],"certified":true,"series":"champagne","related":"champagne-cru"},
{"code":"hard-445","tier":2,"name":"Champagne","q":"How many villages reached Grand Cru status on Champagne’s historic scale?","a":"17","options":["17","12","33","42"],"why":"Champagne has 17 historic Grand Cru villages. The larger group of 42 is Premier Cru.","needs":[],"certified":true,"series":"champagne","related":"champagne-cru"},
{"code":"hard-446","tier":2,"name":"Champagne","q":"Which of these Côte des Blancs villages was rated Premier Cru?","a":"Vertus","options":["Vertus","Avize","Oger","Cramant"],"why":"Vertus is Premier Cru. Avize, Oger and Cramant all hold Grand Cru rank.","needs":[],"certified":true,"series":"champagne","related":"champagne-cru"},
{"code":"hard-447","tier":2,"name":"Champagne","q":"If we’re visiting Bouzy and Ambonnay, which part of Champagne are we in?","a":"Montagne de Reims","options":["Montagne de Reims","Côte des Blancs","Côte des Bar","Côte de Sézanne"],"why":"Both are Grand Cru villages on the southern side of the Montagne de Reims, known for Pinot Noir.","needs":[],"certified":true,"series":"champagne","related":"champagne-map"},
{"code":"hard-448","tier":2,"name":"Champagne","q":"We’re staying in Avize. Which other village here is in the Côte des Blancs?","a":"Chouilly","options":["Chouilly","Mailly-Champagne","Verzenay","Louvois"],"why":"Chouilly lies near the northern end of the Côte des Blancs. The other three are in the Montagne de Reims.","needs":[],"certified":true,"series":"champagne","related":"champagne-map"},
{"code":"hard-449","tier":2,"name":"Champagne","q":"What kind of Champagne producer puts NM next to its registration number?","a":"A house that can buy grapes to make its wine","options":["A house that can buy grapes to make its wine","A cooperative pressing its members’ grapes","A grower selling wine made by a cooperative","A distributor buying finished bottles"],"why":"NM means négociant-manipulant. These producers can buy grapes, must or wine and can also farm vineyards of their own.","needs":[],"certified":true,"series":"champagne","related":"hard-216"},
{"code":"hard-450","tier":2,"name":"Champagne","q":"There’s a CM on my Champagne label. Who produced it?","a":"A growers’ cooperative","options":["A growers’ cooperative","An independent grower-producer","A merchant buying finished bottles","A grower selling a cooperative’s wine"],"why":"CM stands for coopérative de manipulation. The cooperative makes Champagne from grapes supplied by its members.","needs":[],"certified":true,"series":"champagne","related":"hard-216"},
{"code":"hard-451","tier":2,"name":"Champagne","q":"This grower’s Champagne says RC instead of RM. Where was it made?","a":"At the grower’s cooperative","options":["At the grower’s cooperative","At the grower’s own cellar","At a merchant’s blending facility","At a retailer’s contract winery"],"why":"A récoltant-coopérateur delivers grapes to a cooperative and sells the resulting Champagne under the grower’s own label.","needs":[],"certified":true,"series":"champagne","related":"hard-216"},
{"code":"hard-452","tier":2,"name":"Champagne","q":"Which initials would you expect on a Champagne sold under a restaurant’s own brand?","a":"MA","options":["MA","ND","NM","RC"],"why":"MA means marque d’acheteur. The buyer owns the brand and has a producer make the Champagne.","needs":[],"certified":true,"series":"champagne","related":"hard-216"},
{"code":"hard-453","tier":2,"name":"Champagne","q":"I’d like to visit Egly-Ouriet. Which village should I head to?","a":"Ambonnay","options":["Ambonnay","Cramant","Oger","Aÿ"],"why":"Egly-Ouriet is based in Ambonnay, where Pinot Noir is central to the estate’s style.","needs":[],"certified":true,"series":"champagne","related":"champagne-villages"},
{"code":"hard-454","tier":2,"name":"Champagne","q":"Who makes Les Chétillons from Le Mesnil-sur-Oger?","a":"Pierre Péters","options":["Pierre Péters","Jacques Selosse","Egly-Ouriet","Gaston Chiquet"],"why":"Pierre Péters draws on three old-vine plots in Les Chétillons for this single-vineyard Blanc de Blancs.","needs":[],"certified":true,"series":"champagne","related":"champagne-clos"},
{"code":"hard-455","tier":2,"name":"Champagne","q":"The oldest wine in Krug Grande Cuvée’s 172nd edition is from 1998. Which harvest is the youngest?","a":"2016","options":["2016","2014","2015","2017"],"why":"The youngest wine in this blend is from 2016. Krug built the edition around that harvest, with reserve wines dating back to 1998.","needs":[],"certified":true,"series":"champagne","related":"medium-243"},
{"code":"hard-456","tier":2,"name":"Champagne","q":"I’ve seen Spécial Club on several growers’ Champagnes. Which group is behind it?","a":"Club Trésors de Champagne","options":["Club Trésors de Champagne","Comité Champagne","Union des Maisons de Champagne","Syndicat Général des Vignerons"],"why":"Club Trésors de Champagne is a group of growers. Each member makes their own prestige vintage wine for approval.","needs":[],"certified":true,"series":"champagne","related":"champagne-club"},
{"code":"hard-457","tier":2,"name":"Champagne","q":"How many blind tastings must a Champagne pass to qualify for Spécial Club?","a":"Two","options":["Two","Three","Four","One"],"why":"An independent panel of enologists evaluates each candidate twice. The distinctive club bottle identifies approved wines.","needs":[],"certified":true,"series":"champagne","related":"champagne-club"},
{"code":"hard-458","tier":2,"name":"Champagne","q":"In the Champagne cellars, what position are bottles in when they rest sur lattes?","a":"Lying on their sides","options":["Lying on their sides","Standing upright","Resting vertically neck down","Tilted in riddling racks"],"why":"Sur lattes refers to bottles stacked horizontally during maturation on their lees. They are gradually tipped neck down later during riddling.","needs":[],"certified":true,"series":"champagne","related":"medium-237"},
{"code":"hard-459","tier":2,"name":"Champagne","q":"After a September harvest, when can Champagne first be bottled for its second fermentation?","a":"January 1 the following year","options":["January 1 the following year","November 1 of that year","December 1 of that year","March 1 the following year"],"why":"Tirage has to wait until at least January 1 of the year after the harvest, even if the base wine is ready earlier.","needs":[],"certified":true,"series":"champagne","related":"medium-237"},
{"code":"hard-460","tier":2,"name":"Champagne","q":"What happens inside a Champagne bottle during the prise de mousse?","a":"A second fermentation creates the bubbles","options":["A second fermentation creates the bubbles","Riddling gathers the lees in the neck","Yeast cells break down after fermentation","Disgorgement removes the sediment"],"why":"Yeast turns sugar into alcohol and carbon dioxide. The sealed bottle traps the gas under pressure until you pour.","needs":[],"certified":true,"series":"champagne","related":"medium-237"},
{"code":"hard-461","tier":2,"name":"Champagne","q":"What do they call the sloping wooden racks for turning Champagne bottles?","a":"Pupitres","options":["Pupitres","Gyropalettes","Casiers","Palox"],"why":"A pupitre holds bottles by the neck so a riddler can rotate them and gradually tip them upside down.","needs":[],"certified":true,"series":"champagne","related":"medium-238"},
{"code":"hard-462","tier":2,"name":"Champagne","q":"Which part of making Champagne can a gyropalette do for the cellar team?","a":"Turning and tilting the bottles","options":["Turning and tilting the bottles","Freezing the bottle necks","Adding the final dosage","Applying the caps after tirage"],"why":"A gyropalette riddles a whole cage of bottles at once, guiding the sediment toward the neck.","needs":[],"certified":true,"series":"champagne","related":"medium-238"},
{"code":"hard-463","tier":2,"name":"Champagne","q":"The grower said she disgorges her Champagne à la volée. How does she do it?","a":"By hand without freezing the neck","options":["By hand without freezing the neck","By hand after freezing the neck","By machine after freezing the neck","By filtering the wine in a tank"],"why":"She opens the inverted bottle and tips it upright as pressure pushes out the loose sediment. Timing limits wine loss.","needs":[],"certified":true,"series":"champagne","related":"medium-239"},
{"code":"hard-464","tier":2,"name":"Champagne","q":"Why freeze the neck of a Champagne bottle just before disgorgement?","a":"To trap the sediment in a plug of ice","options":["To trap the sediment in a plug of ice","To dissolve the sediment back into the wine","To stop the second fermentation early","To draw sediment from the base to the neck"],"why":"The cold bath traps the sediment in a small plug of ice. When the cap comes off, pressure pushes the plug out with very little loss of wine.","needs":[],"certified":true,"series":"champagne","related":"medium-239"},
{"code":"hard-465","tier":2,"name":"Champagne","q":"What usually goes into the liqueur d’expédition added to Champagne after disgorgement?","a":"Wine and dissolved sugar","options":["Wine and dissolved sugar","Wine, yeast and sugar","Grape spirit and yeast","Wine and malolactic bacteria"],"why":"The dosage often uses cane sugar dissolved in wine. It lets the producer fine-tune the final sweetness.","needs":[],"certified":true,"series":"champagne","related":"medium-240"},
{"code":"hard-466","tier":2,"name":"Champagne","q":"If a non-vintage Champagne is released after 15 months, how much time on the lees is required?","a":"12 months","options":["12 months","9 months","15 months","6 months"],"why":"At least 12 months must be spent with the yeast sediment. Producers can choose to leave the wine on its lees much longer.","needs":[],"certified":true,"series":"champagne","related":"hard-217"},
{"code":"hard-467","tier":2,"name":"Champagne","q":"At a Champagne press, how many kilos of grapes go into one standard marc?","a":"4,000 kg","options":["4,000 kg","2,000 kg","3,000 kg","5,000 kg"],"why":"A standard marc is 4,000 kilograms of grapes. That load yields up to 2,550 liters of juice for Champagne.","needs":[],"certified":true,"series":"champagne","related":"champagne-press"},
{"code":"hard-468","tier":2,"name":"Champagne","q":"At the Champagne press, what does cuvée mean when the grower talks about cuvée and taille?","a":"The first press fraction","options":["The first press fraction","The second press fraction","The final juice for distillation","The solids left after pressing"],"why":"Here cuvée means the first fraction of juice. On a bottle the same word can refer to a particular blend.","needs":[],"certified":true,"series":"champagne","related":"champagne-press"},
{"code":"hard-469","tier":2,"name":"Champagne","q":"How much juice from a standard 4,000 kg press load can count as cuvée in Champagne?","a":"2,050 liters","options":["2,050 liters","2,550 liters","2,000 liters","500 liters"],"why":"The first 2,050 liters are the cuvée. The next 500 liters are collected separately as the taille.","needs":[],"certified":true,"series":"champagne","related":"champagne-press"},
{"code":"hard-470","tier":2,"name":"Champagne","q":"At the Champagne press, how does juice from the taille usually differ from the cuvée?","a":"Lower acidity and more potassium","options":["Lower acidity and more potassium","Higher acidity and more potassium","Lower acidity and less potassium","Higher acidity and less potassium"],"why":"The later pressing gives juice with more mineral salts, particularly potassium, and less acidity than the cuvée.","needs":[],"certified":true,"series":"champagne","related":"champagne-press"},
{"code":"hard-471","tier":2,"name":"Champagne","q":"What are the vins clairs a Champagne maker tastes before blending?","a":"Still base wines","options":["Still base wines","Freshly pressed grape juice","Sparkling wines still on their lees","Wines sweetened for the final dosage"],"why":"Vins clairs have finished their first fermentation. The cellar team tastes these still wines before deciding on the blend.","needs":[],"certified":true,"series":"champagne","related":"vins-clairs"},
{"code":"hard-472","tier":2,"name":"Champagne","q":"Why plant Meunier on sites in Champagne where spring frosts are a problem?","a":"It breaks bud later","options":["It breaks bud later","It breaks bud earlier","It sets fruit earlier","It ripens later"],"why":"Later budbreak means tender new growth is less likely to be exposed when a late frost hits.","needs":[],"certified":true,"series":"champagne","related":"medium-245"},
{"code":"hard-473","tier":2,"name":"Champagne","q":"Where did the chalk beneath many Champagne vineyards come from?","a":"Tiny calcite plates from marine plankton","options":["Tiny calcite plates from marine plankton","Shell beds from fossil oysters","Compacted volcanic ash","Fine windblown sand"],"why":"Marine plankton called coccolithophores left behind microscopic plates of calcite that accumulated as chalk.","needs":[],"certified":true,"series":"champagne","related":"hard-194"},
{"code":"hard-474","tier":2,"name":"Champagne","q":"Which soils do the Côte des Bar and Chablis have in common?","a":"Kimmeridgian marl and limestone","options":["Kimmeridgian marl and limestone","Granite and schist","Flint and clay over chalk","Sandstone and river gravel"],"why":"Both areas have Jurassic deposits of limestone and clay-rich marl. Farther north in Champagne, chalk is more widespread.","needs":[],"certified":true,"series":"champagne","related":"champagne-soil"},
{"code":"hard-475","tier":2,"name":"Champagne","q":"Which grape is planted most widely in the Côte des Bar in the Aube?","a":"Pinot Noir","options":["Pinot Noir","Chardonnay","Meunier","Arbane"],"why":"Pinot Noir dominates the vineyards of the Côte des Bar in southern Champagne, close to Burgundy.","needs":[],"certified":true,"series":"champagne","related":"champagne-map"},
{"code":"hard-476","tier":2,"name":"Champagne","q":"Beyond the three main Champagne grapes, which other pair is permitted?","a":"Arbane and Petit Meslier","options":["Arbane and Petit Meslier","Arbane and Aligoté","Petit Meslier and Melon","Pinot Blanc and Savagnin"],"why":"Arbane and Petit Meslier are two of Champagne’s historic white varieties. They account for very little vineyard land today.","needs":[],"certified":true,"series":"champagne","related":"champagne-grapes"},
{"code":"hard-477","tier":2,"name":"Champagne","q":"Which house launched its Pinot Noir Cuvée Rosé in a shield-shaped bottle in 1968?","a":"Laurent-Perrier","options":["Laurent-Perrier","Billecart-Salmon","Ruinart","Charles Heidsieck"],"why":"Laurent-Perrier introduced Cuvée Rosé in its distinctive bottle in 1968. It gets its color from macerating Pinot Noir.","needs":[],"certified":true,"series":"champagne","related":"champagne-rose-producers"},
{"code":"hard-478","tier":2,"name":"Tasting","q":"The tasting notes mention autolysis. What’s breaking down inside the Champagne bottle?","a":"Spent yeast cells","options":["Spent yeast cells","Grape skins","Malic acid","Oak tannins"],"why":"After the second fermentation, spent yeast cells gradually release compounds that contribute texture and savory complexity.","needs":[],"certified":true,"series":"champagne","related":"medium-359"},
{"code":"hard-479","tier":2,"name":"Bottle sizes","q":"Which Champagne bottle holds the equivalent of four standard bottles?","a":"Jéroboam","options":["Jéroboam","Magnum","Réhoboam","Mathusalem"],"why":"A Champagne Jéroboam holds three liters, equal to four standard 750 ml bottles or two magnums.","needs":[],"certified":true,"series":"champagne","related":"champagne-formats"},
{"code":"hard-480","tier":2,"name":"Bottle sizes","q":"How many regular bottles of Champagne would fill a Mathusalem?","a":"Eight","options":["Eight","Six","Ten","Twelve"],"why":"A Mathusalem holds six liters. A Réhoboam is one size smaller at four and a half liters.","needs":[],"certified":true,"series":"champagne","related":"champagne-formats"},
{"code":"hard-481","tier":2,"name":"Bottle sizes","q":"I’d like nine liters of Champagne in a single bottle. Which size should I order?","a":"Salmanazar","options":["Salmanazar","Mathusalem","Balthazar","Nabuchodonosor"],"why":"A Salmanazar holds the equivalent of twelve standard bottles. A Balthazar holds twelve liters.","needs":[],"certified":true,"series":"champagne","related":"champagne-formats"},
{"code":"hard-482","tier":2,"name":"Champagne","q":"On Champagne’s old village scale, what share of the reference price did Grand Cru grapes fetch?","a":"100%","options":["100%","99%","95%","90%"],"why":"Only villages at 100% qualified as Grand Cru. The scale once helped set grape prices.","needs":[],"certified":true,"series":"champagne","related":"champagne-cru"},
{"code":"hard-483","tier":2,"name":"Champagne","q":"We toured the crayères in Reims. What were they before the Champagne houses used them as cellars?","a":"Chalk quarries","options":["Chalk quarries","Sandstone quarries","Salt mines","Clay pits"],"why":"Producers in Reims use former chalk quarries as cellars. The deep galleries keep temperatures steady as the wines age.","needs":[],"certified":true,"series":"champagne","related":"champagne-soil"},
{"code":"hard-484","tier":2,"name":"Champagne","q":"I ordered Rosé des Riceys on a trip to Champagne. Which grape and style should I expect?","a":"Still Pinot Noir rosé","options":["Still Pinot Noir rosé","Sparkling Pinot Noir rosé","Still Meunier rosé","Sparkling Meunier rosé"],"why":"Les Riceys is in Champagne, but Rosé des Riceys has its own appellation for still rosé made from Pinot Noir.","needs":[],"certified":true,"series":"champagne","related":"champagne-still"},
{"code":"hard-485","tier":2,"name":"Champagne","q":"Why shake a bottle of Champagne in the cellar just after fitting the final cork?","a":"To distribute the dosage evenly","options":["To distribute the dosage evenly","To get the yeast working again","To check whether riddling is complete","To release pressure before labeling"],"why":"After disgorgement the producer adds the dosage and seals the bottle. Shaking distributes the liqueur evenly.","needs":[],"certified":true,"series":"champagne","related":"medium-240"},
{"code":"hard-486","tier":2,"name":"Table service","q":"When you mentioned the muselet on our Champagne, which part did you mean?","a":"The wire cage","options":["The wire cage","The metal cap over the cork","The foil wrap","The cork itself"],"why":"The muselet holds the cork in place under pressure. The little metal disc under the wire is the plaque.","needs":[],"certified":true,"series":"champagne","related":"hard-156"},
{"code":"hard-487","tier":2,"name":"Tasting","q":"If a Champagne house skips malolactic conversion, what difference might I taste?","a":"A sharper edge from retained malic acid","options":["A sharper edge from retained malic acid","A softer edge from extra lactic acid","More sweetness from residual sugar","More grip from skin tannins"],"why":"Skipping the conversion preserves sharper malic acid. A producer can use that choice to keep the wine brisk.","needs":[],"certified":true,"series":"champagne","related":"hard-189"},
{"code":"hard-488","tier":2,"name":"Tasting","q":"What’s the cellar team checking during the final Champagne inspection called mirage?","a":"Clarity of the wine","options":["Clarity of the wine","Pressure inside the bottle","Tightness of the wire cage","Depth of the cork"],"why":"After corking, the team looks through the bottle for stray particles or haze. This visual check is called mirage.","needs":[],"certified":true,"series":"champagne","related":"hard-54"},
{"code":"hard-489","tier":2,"name":"Rhône","q":"What’s the maximum share of Viognier in a Côte-Rôtie blend?","a":"20%","options":["20%","25%","10%","15%"],"why":"Syrah must make up at least 80%. A grower can use Syrah alone or ferment it with up to 20% Viognier.","needs":[],"certified":true,"series":"rhone","related":"hard-46"},
{"code":"hard-490","tier":2,"name":"Rhône","q":"We stayed in Ampuis. What are the two famous slopes just above town?","a":"Côte Brune and Côte Blonde","options":["Côte Brune and Côte Blonde","Les Bessards and Le Méal","Les Reynards and La Geynale","Les Châssis and Les Sept Chemins"],"why":"Ampuis sits below the Côte Brune and Côte Blonde. Both slopes are part of Côte-Rôtie.","needs":[],"certified":true,"series":"rhone","related":"rhone-rotie"},
{"code":"hard-491","tier":2,"name":"Rhône","q":"What do the growers in Côte-Rôtie call their stone-walled vineyard terraces?","a":"Chaillées","options":["Chaillées","Clos","Croupes","Combes"],"why":"The narrow terraces are called chaillées. Their stone walls hold soil in place on the steep slopes.","needs":[],"certified":true,"series":"rhone","related":"rhone-rotie"},
{"code":"hard-492","tier":2,"name":"Rhône","q":"Who makes La Mouline, La Turque and La Landonne in Côte-Rôtie?","a":"E. Guigal","options":["E. Guigal","Paul Jaboulet Aîné","M. Chapoutier","Domaine Jamet"],"why":"Guigal bottles the three sites separately. Collectors often call them the La Las.","needs":[],"certified":true,"series":"rhone","related":"rhone-guigal"},
{"code":"hard-493","tier":2,"name":"Rhône","q":"I’d like a Guigal Côte-Rôtie made entirely from Syrah. Which should I order?","a":"La Landonne","options":["La Landonne","La Turque","La Mouline","Brune et Blonde"],"why":"Guigal makes La Landonne entirely from Syrah. La Mouline, La Turque and Brune et Blonde all include some Viognier.","needs":[],"certified":true,"series":"rhone","related":"rhone-guigal"},
{"code":"hard-494","tier":2,"name":"Rhône","q":"Which part of Côte-Rôtie is Guigal’s La Mouline in?","a":"Côte Blonde","options":["Côte Blonde","Côte Brune","Les Grandes Places","La Landonne"],"why":"La Mouline sits in a natural amphitheater on the Côte Blonde. La Turque is on the Côte Brune.","needs":[],"certified":true,"series":"rhone","related":"rhone-guigal"},
{"code":"hard-495","tier":2,"name":"Rhône","q":"I had a Viognier from a tiny appellation inside the Condrieu area. What was it called?","a":"Château-Grillet","options":["Château-Grillet","Saint-Péray","Saint-Joseph","Crozes-Hermitage"],"why":"Château-Grillet has its own appellation within the Condrieu area. Both make white wine from Viognier.","needs":[],"certified":true,"series":"rhone","related":"rhone-grillet"},
{"code":"hard-496","tier":2,"name":"Rhône","q":"Which two villages share the vineyards of Château-Grillet?","a":"Vérin and Saint-Michel-sur-Rhône","options":["Vérin and Saint-Michel-sur-Rhône","Ampuis and Tupin-et-Semons","Vérin and Chavanay","Chavanay and Malleval"],"why":"Château-Grillet occupies a small amphitheater of vines between Vérin and Saint-Michel-sur-Rhône, inside the wider Condrieu area.","needs":[],"certified":true,"series":"rhone","related":"rhone-grillet"},
{"code":"hard-497","tier":2,"name":"Rhône","q":"An old book mentions Vin de Mauves. Which Rhône appellation should I look for today?","a":"Saint-Joseph","options":["Saint-Joseph","Saint-Péray","Crozes-Hermitage","Cornas"],"why":"Mauves is one of the original villages of Saint-Joseph. Its name was once used for the local wine.","needs":[],"certified":true,"series":"rhone","related":"rhone-joseph"},
{"code":"hard-498","tier":2,"name":"Rhône","q":"How much Marsanne and Roussanne combined can go into red Saint-Joseph?","a":"10%","options":["10%","5%","15%","25%"],"why":"The two white grapes share a 10% allowance. Syrah accounts for at least 90% of the red blend.","needs":[],"certified":true,"series":"rhone","related":"rhone-joseph"},
{"code":"hard-499","tier":2,"name":"Rhône","q":"What’s the combined limit for Marsanne and Roussanne in red Hermitage?","a":"15%","options":["15%","30%","10%","20%"],"why":"The two white grapes can make up 15% together, compared with 10% in red Saint-Joseph. Growers ferment them with Syrah.","needs":[],"certified":true,"series":"rhone","related":"hard-49"},
{"code":"hard-500","tier":2,"name":"Rhône","q":"Which appellation do Les Bessards and Le Méal share?","a":"Hermitage","options":["Hermitage","Crozes-Hermitage","Côte-Rôtie","Saint-Joseph"],"why":"Both are named sites on the hill of Hermitage. Les Bessards lies toward the western end.","needs":[],"certified":true,"series":"rhone","related":"rhone-herm-site"},
{"code":"hard-501","tier":2,"name":"Rhône","q":"What’s the bedrock at Les Bessards on the hill of Hermitage?","a":"Granite","options":["Granite","Schist","Limestone","Basalt"],"why":"Les Bessards sits on the granite end of the hill. Farther east the soils of Hermitage become more varied.","needs":[],"certified":true,"series":"rhone","related":"rhone-herm-site"},
{"code":"hard-502","tier":2,"name":"Rhône","q":"What would I see on the ground at Le Méal that’s less typical of Les Bessards?","a":"Rounded stones","options":["Rounded stones","Shattered slate","White chalk fragments","Black volcanic gravel"],"why":"Rounded stones cover parts of Le Méal. Les Bessards is better known for exposed granite.","needs":[],"certified":true,"series":"rhone","related":"rhone-herm-site"},
{"code":"hard-503","tier":2,"name":"Rhône","q":"What town is just across the footbridge from Tain-l’Hermitage?","a":"Tournon-sur-Rhône","options":["Tournon-sur-Rhône","Mauves","Ampuis","Chavanay"],"why":"Tain-l’Hermitage lies at the foot of the hill on the east bank. A footbridge links it to Tournon-sur-Rhône across the river.","needs":[],"certified":true,"series":"rhone","related":"rhone-herm-map"},
{"code":"hard-504","tier":2,"name":"Rhône","q":"Which way does most of the hill of Hermitage face?","a":"South","options":["South","North","East","West"],"why":"The river bends here, giving the main hillside a sunny southern exposure that helps Syrah ripen.","needs":[],"certified":true,"series":"rhone","related":"rhone-herm-map"},
{"code":"hard-505","tier":2,"name":"Rhône","q":"Our bottle says Ermitage without the H. Does that change the appellation?","a":"It’s another spelling of Hermitage","options":["It’s another spelling of Hermitage","It’s a site in Crozes-Hermitage","It’s a separate cru across the river","It’s a smaller zone within Hermitage"],"why":"Both spellings refer to the same hill and the same appellation. Some producers prefer the older spelling without the H.","needs":[],"certified":true,"series":"rhone","related":"rhone-herm-label"},
{"code":"hard-506","tier":2,"name":"Rhône","q":"How does a grower concentrate the grapes for Hermitage Vin de Paille?","a":"By drying the bunches after harvest","options":["By drying the bunches after harvest","By letting the grapes freeze on the vine","By waiting for noble rot","By warming the must to evaporate water"],"why":"For vin de paille, harvested grapes lose water as they dry before pressing. The name recalls the straw traditionally used for drying.","needs":[],"certified":true,"series":"rhone","related":"rhone-herm-straw"},
{"code":"hard-507","tier":2,"name":"Rhône","q":"Who made the 1990 Hermitage La Chapelle?","a":"Paul Jaboulet Aîné","options":["Paul Jaboulet Aîné","Jean-Louis Chave","M. Chapoutier","Delas Frères"],"why":"Paul Jaboulet Aîné produced the 1990 La Chapelle. The name refers to the chapel on the hill.","needs":[],"certified":true,"series":"rhone","related":"rhone-chapelle"},
{"code":"hard-508","tier":2,"name":"Rhône","q":"Who bottles Hermitage Cuvée Cathelin in select vintages?","a":"Jean-Louis Chave","options":["Jean-Louis Chave","Paul Jaboulet Aîné","M. Chapoutier","E. Guigal"],"why":"The Chave family releases Cuvée Cathelin in selected vintages. It takes its name from the painter Bernard Cathelin.","needs":[],"certified":true,"series":"rhone","related":"rhone-chave"},
{"code":"hard-509","tier":2,"name":"Rhône","q":"I loved Chapoutier’s white Ermitage De l’Orée. What grape was I drinking?","a":"Marsanne","options":["Marsanne","Roussanne","Viognier","Clairette"],"why":"Chapoutier makes De l’Orée from old Marsanne vines in Les Murets. The appellation also allows Roussanne.","needs":[],"certified":true,"series":"rhone","related":"rhone-oree"},
{"code":"hard-510","tier":2,"name":"Rhône","q":"We drove through Les Châssis south of Tain. Which appellation were we in?","a":"Crozes-Hermitage","options":["Crozes-Hermitage","Saint-Joseph","Hermitage","Cornas"],"why":"Les Châssis is a broad, stony terrace in southern Crozes-Hermitage. The hill of Hermitage lies farther north.","needs":[],"certified":true,"series":"rhone","related":"rhone-crozes"},
{"code":"hard-511","tier":2,"name":"Rhône","q":"A Cornas grower showed us crumbly rock called gore. What did it start out as?","a":"Granite","options":["Granite","Schist","Basalt","Sandstone"],"why":"Gore is local shorthand for decomposed granite. Weathering breaks the rock down into loose, gritty material.","needs":[],"certified":true,"series":"rhone","related":"rhone-cornas"},
{"code":"hard-512","tier":2,"name":"Rhône","q":"I had Vincent Paris’s La Geynale. Which northern Rhône cru is it from?","a":"Cornas","options":["Cornas","Côte-Rôtie","Crozes-Hermitage","Saint-Joseph"],"why":"La Geynale is an old-vine Syrah parcel in Cornas. Vincent Paris took over the vines from his uncle Robert Michel.","needs":[],"certified":true,"series":"rhone","related":"rhone-cornas"},
{"code":"hard-513","tier":2,"name":"Rhône","q":"I’d like a traditional-method sparkling wine from the northern Rhône. Which appellation makes one?","a":"Saint-Péray","options":["Saint-Péray","Condrieu","Château-Grillet","Saint-Joseph"],"why":"Saint-Péray makes sparkling and still whites. The sparkling wines get their bubbles from a second fermentation in bottle.","needs":[],"certified":true,"series":"rhone","related":"rhone-peray"},
{"code":"hard-514","tier":2,"name":"Rhône","q":"Which pair of grapes can go into sparkling Saint-Péray?","a":"Marsanne and Roussanne","options":["Marsanne and Roussanne","Clairette and Muscat","Marsanne and Viognier","Roussanne and Grenache Blanc"],"why":"Saint-Péray uses Marsanne and Roussanne for both styles. Marsanne is the more widely planted of the two.","needs":[],"certified":true,"series":"rhone","related":"rhone-peray"},
{"code":"hard-515","tier":2,"name":"Rhône","q":"Which pope had the castle above the vineyards of Châteauneuf-du-Pape built?","a":"John XXII","options":["John XXII","Clement V","Benedict XII","Clement VI"],"why":"John XXII commissioned the castle during the Avignon papacy. Its ruins still stand above the village.","needs":[],"certified":true,"series":"rhone","related":"rhone-pape"},
{"code":"hard-516","tier":2,"name":"Rhône","q":"Who do the crossed keys and crown on our Châteauneuf-du-Pape bottle honor?","a":"The popes of Avignon","options":["The popes of Avignon","The dukes of Burgundy","The counts of Toulouse","The kings of France"],"why":"The papal tiara and crossed keys recall the popes who lived in nearby Avignon. The growers introduced the embossed bottle in 1937.","needs":[],"certified":true,"series":"rhone","related":"rhone-pape"},
{"code":"hard-517","tier":2,"name":"Rhône","q":"I’ve heard both 13 and 18 grapes quoted for Châteauneuf-du-Pape. Why do the counts differ?","a":"Some counts separate color variants","options":["Some counts separate color variants","One list includes the grapes of nearby Lirac","One count excludes all white varieties","One list includes former varieties now banned"],"why":"The traditional count groups color variants together. Counting Grenache Noir, Blanc and Gris separately is one step toward 18.","needs":[],"certified":true,"series":"rhone","related":"rhone-pape-grapes"},
{"code":"hard-518","tier":2,"name":"Rhône","q":"Which of these white grapes can go into Châteauneuf-du-Pape?","a":"Bourboulenc","options":["Bourboulenc","Marsanne","Viognier","Vermentino"],"why":"Bourboulenc is a traditional white grape in Châteauneuf-du-Pape. Growers can also use Clairette, Roussanne and Grenache Blanc.","needs":[],"certified":true,"series":"rhone","related":"rhone-pape-grapes"},
{"code":"hard-519","tier":2,"name":"Rhône","q":"Our Châteauneuf includes Counoise. Which other red grape is allowed there?","a":"Vaccarèse","options":["Vaccarèse","Carignan","Caladoc","Marselan"],"why":"Vaccarèse is a traditional Châteauneuf variety. Carignan is common elsewhere in the south but falls outside this appellation’s list.","needs":[],"certified":true,"series":"rhone","related":"rhone-pape-grapes"},
{"code":"hard-520","tier":2,"name":"Rhône","q":"Which Châteauneuf estate is known for pure Grenache grown on sand?","a":"Château Rayas","options":["Château Rayas","Château de Beaucastel","Clos des Papes","Château La Nerthe"],"why":"Rayas is known for Grenache on sandy soils surrounded by woods. Many other estates in the appellation blend several grapes.","needs":[],"certified":true,"series":"rhone","related":"rhone-rayas"},
{"code":"hard-521","tier":2,"name":"Rhône","q":"Which Châteauneuf estate makes Hommage à Jacques Perrin?","a":"Château de Beaucastel","options":["Château de Beaucastel","Domaine du Vieux Télégraphe","Château Rayas","Clos des Papes"],"why":"The Perrin family makes this special red at Beaucastel in selected years. It honors Jacques Perrin.","needs":[],"certified":true,"series":"rhone","related":"rhone-beau"},
{"code":"hard-522","tier":2,"name":"Rhône","q":"Which grape usually leads the blend in Beaucastel’s Hommage à Jacques Perrin?","a":"Mourvèdre","options":["Mourvèdre","Grenache","Syrah","Counoise"],"why":"Old-vine Mourvèdre forms the core of this cuvée. That makes it an unusual choice alongside the many Grenache-led reds of Châteauneuf.","needs":[],"certified":true,"series":"rhone","related":"rhone-beau"},
{"code":"hard-523","tier":2,"name":"Rhône","q":"Which plateau in Châteauneuf-du-Pape is Vieux Télégraphe known for?","a":"La Crau","options":["La Crau","Pignan","Les Bédines","Cabrières"],"why":"The Brunier family’s Vieux Télégraphe sits on La Crau, a high, stony plateau in Châteauneuf-du-Pape.","needs":[],"certified":true,"series":"rhone","related":"rhone-crau"},
{"code":"hard-524","tier":2,"name":"Rhône","q":"What does a Grenache vine trained en gobelet look like in Châteauneuf?","a":"Free-standing bushes with short arms","options":["Free-standing bushes with short arms","Canes tied horizontally along a wire","Tall vines trained across a pergola","Two curtains of shoots on parallel wires"],"why":"Gobelet is a traditional bush-vine shape. Short arms spread from the trunk, and the canopy can shade the bunches in the southern sun.","needs":[],"certified":true,"series":"rhone","related":"rhone-training"},
{"code":"hard-525","tier":2,"name":"Rhône","q":"What are those jagged limestone ridges above Gigondas called?","a":"Dentelles de Montmirail","options":["Dentelles de Montmirail","Monts du Vivarais","Monts du Lyonnais","Alpilles"],"why":"The Dentelles rise above Gigondas and nearby Vacqueyras. Their name refers to the lace-like outline of the ridges.","needs":[],"certified":true,"series":"rhone","related":"rhone-dentelles"},
{"code":"hard-526","tier":2,"name":"Rhône","q":"What’s the first vintage I could order as white Gigondas?","a":"2023","options":["2023","2016","2019","2021"],"why":"The Gigondas appellation expanded to include white wine starting with the 2023 harvest. It already covered red and rosé.","needs":[],"certified":true,"series":"rhone","related":"rhone-gig-white"},
{"code":"hard-527","tier":2,"name":"Rhône","q":"Which grape must make up at least 70% of white Gigondas?","a":"Clairette Blanche","options":["Clairette Blanche","Grenache Blanc","Roussanne","Bourboulenc"],"why":"Clairette Blanche is the required base of white Gigondas. The other permitted varieties share the remaining 30% at most.","needs":[],"certified":true,"series":"rhone","related":"rhone-gig-white"},
{"code":"hard-528","tier":2,"name":"Rhône","q":"I’d like a red, white and rosé from one southern Rhône cru. Which of these makes all three?","a":"Vacqueyras","options":["Vacqueyras","Cairanne","Vinsobres","Tavel"],"why":"Vacqueyras makes all three colors. Cairanne makes red and white, Vinsobres makes red, and Tavel makes rosé.","needs":[],"certified":true,"series":"rhone","related":"rhone-vacq"},
{"code":"hard-529","tier":2,"name":"Rhône","q":"I had a white from the Rhône cru next to Tavel on the west bank. Where was it from?","a":"Lirac","options":["Lirac","Cairanne","Vacqueyras","Gigondas"],"why":"Lirac borders Tavel on the right bank. It offers whites and reds alongside its rosés.","needs":[],"certified":true,"series":"rhone","related":"rhone-lirac"},
{"code":"hard-530","tier":2,"name":"Rhône","q":"A grower in Tavel called the flat stones in her vineyard lauzes. What are they made of?","a":"Limestone","options":["Limestone","Granite","Slate","Sandstone"],"why":"In Tavel, lauzes are flat pieces of limestone. Other parts of the appellation have sand or rounded stones.","needs":[],"certified":true,"series":"rhone","related":"rhone-tavel"},
{"code":"hard-531","tier":2,"name":"Rhône","q":"Which southern Rhône village gained cru status for reds and whites in 2016?","a":"Cairanne","options":["Cairanne","Laudun","Vinsobres","Rasteau"],"why":"Cairanne earned its own appellation in 2016. Its dry whites share cru status with its reds.","needs":[],"certified":true,"series":"rhone","related":"rhone-cru-year"},
{"code":"hard-532","tier":2,"name":"Rhône","q":"My older bottles say Côtes du Rhône Villages Laudun. When could the label first say just Laudun?","a":"2024","options":["2024","2006","2010","2016"],"why":"Laudun was elevated to cru status in 2024. Its own appellation covers white and red wine.","needs":[],"certified":true,"series":"rhone","related":"rhone-cru-year"},
{"code":"hard-533","tier":2,"name":"Rhône","q":"Which southern Rhône cru lies in the Drôme, in the hills along the Eygues?","a":"Vinsobres","options":["Vinsobres","Rasteau","Cairanne","Beaumes-de-Venise"],"why":"Vinsobres sits in the hills of the Eygues valley in the Drôme. Its reds earned cru status in 2006.","needs":[],"certified":true,"series":"rhone","related":"rhone-cru-year"},
{"code":"hard-534","tier":2,"name":"Rhône","q":"Rasteau makes both dry reds and sweet fortified wines. Which got appellation status first?","a":"The fortified wine in 1944","options":["The fortified wine in 1944","The dry red in 1944","Both styles in 1936","Both styles in 2010"],"why":"The fortified wine won recognition in 1944. Dry reds gained their own Rasteau appellation in 2010.","needs":[],"certified":true,"series":"rhone","related":"rhone-rasteau"},
{"code":"hard-535","tier":2,"name":"Rhône","q":"How was a sweet red Rasteau marked tuilé aged?","a":"With exposure to oxygen","options":["With exposure to oxygen","In a sealed tank to retain fruit","Under a layer of yeast","On its lees in bottle"],"why":"Tuilé means tile-colored. Oxidative aging moves the color toward brick and can bring out dried fruit and nut flavors.","needs":[],"certified":true,"series":"rhone","related":"rhone-rasteau"},
{"code":"hard-536","tier":2,"name":"Rhône","q":"Which variety of Muscat gives Muscat de Beaumes-de-Venise its perfume?","a":"Muscat à Petits Grains","options":["Muscat à Petits Grains","Muscat of Alexandria","Muscat Ottonel","Muscat of Hamburg"],"why":"The appellation calls for Muscat à Petits Grains. Both the white and dark-skinned forms can be used.","needs":[],"certified":true,"series":"rhone","related":"medium-279"},
{"code":"hard-537","tier":2,"name":"Rhône","q":"My bottle says Beaumes-de-Venise without the word Muscat. What style should I expect?","a":"Dry red","options":["Dry red","Sweet fortified white","Dry white","Sweet fortified red"],"why":"Beaumes-de-Venise is the cru for dry reds. The sweet fortified appellation includes Muscat in its name.","needs":[],"certified":true,"series":"rhone","related":"medium-279"},
{"code":"hard-538","tier":2,"name":"Rhône","q":"A grower in Beaumes-de-Venise mentioned mutage. How did she keep her Muscat sweet?","a":"Added grape spirit during fermentation","options":["Added grape spirit during fermentation","Blended in fresh juice after fermentation","Chilled the finished wine before bottling","Dried the grapes before crushing"],"why":"Adding spirit raises the alcohol enough to stop the yeast while some grape sugar remains. That’s how this vin doux naturel keeps its sweetness.","needs":[],"certified":true,"series":"rhone","related":"rhone-mutage"},
{"code":"house-hard-white","tier":2,"name":"Choosing a bottle","q":"I’d like a white with lime and flowers, low alcohol and a little sugar. Which bottle would you choose?","a":"Riesling Kabinett — Mosel","options":["Riesling Kabinett — Mosel","Pinot Grigio — Friuli","Chardonnay — Sonoma County","Sauvignon Blanc — Marlborough"],"why":"The Mosel Kabinett is our off-dry Riesling. The Marlborough Sauvignon has lime too, but it’s dry and smells more of cut grass.","needs":[11,9,5,15],"wineIds":[11]},
{"code":"house-hard-red","tier":2,"name":"Choosing a bottle","q":"Which rich red on your list gives me blackberry and toast with a firmer grip than your Sonoma Merlot?","a":"Cabernet Sauvignon — Paso Robles","options":["Cabernet Sauvignon — Paso Robles","Merlot — Sonoma County","Pinot Noir — Central Coast","Malbec — Mendoza"],"why":"The Paso Cabernet has firm tannins, blackberry, cassis and toast. Our Malbec has blackberry too, with violet and plum.","needs":[24,32,38,28],"wineIds":[24]},
{"code":"house-hard-editions","tier":2,"name":"Choosing a bottle","q":"I’d like a prestige Champagne blended across harvests and released in numbered editions. Which one fits?","a":"Krug Grande Cuvée","options":["Krug Grande Cuvée","Bollinger R.D.","Dom Pérignon P2","La Grande Dame"],"why":"Krug builds each edition around one harvest and adds reserve wines from other years. These other cuvées carry a vintage.","needs":[],"shared":["Krug Grande Cuvée","Bollinger R.D.","Dom Pérignon P2","La Grande Dame"],"advice":true,"related":"medium-243"},
{"code":"house-hard-mountain","tier":2,"name":"Choosing a bottle","q":"I’d like Italian bubbles from the mountains above the Adige, with the second fermentation in bottle. Which one?","a":"Trentodoc","options":["Trentodoc","Franciacorta","Prosecco Extra Dry","Asti Spumante Dolce"],"why":"Trentodoc comes from Trentino. Franciacorta uses the same method farther west in Lombardy, near Lake Iseo.","needs":[],"shared":["Trentodoc","Franciacorta","Prosecco Extra Dry","Asti Spumante Dolce"],"advice":true},
{"code":"house-hard-aube","tier":2,"name":"Choosing a bottle","q":"Which pink wine would let me try still Pinot Noir from the Aube instead of bubbles?","a":"Rosé des Riceys","options":["Rosé des Riceys","Tavel","Côtes de Provence","Cuvée Rosé"],"why":"Les Riceys is in the Aube, in southern Champagne. Its still rosé comes from Pinot Noir. Tavel is in the Rhône.","needs":[],"shared":["Rosé des Riceys","Tavel","Côtes de Provence","Cuvée Rosé"],"advice":true,"related":"champagne-still"},
{"code":"house-hard-schist","tier":2,"name":"Choosing a bottle","q":"Which Loire white would you pour for dry Chenin grown on schist just downstream from Angers?","a":"Savennières","options":["Savennières","Chinon Blanc","Saumur Blanc","Quincy"],"why":"Savennières lies west of Angers on the north bank. Saumur and Chinon also grow Chenin, farther upstream on limestone-rich ground.","needs":[],"shared":["Savennières","Chinon Blanc","Saumur Blanc","Quincy"],"advice":true},
{"code":"house-hard-terra","tier":2,"name":"Choosing a bottle","q":"I want a Cabernet from the narrow strip of red soil over limestone near Penola. Which one is it?","a":"Cabernet Sauvignon, Coonawarra","options":["Cabernet Sauvignon, Coonawarra","Cabernet Sauvignon, Maipo","Cabernet Sauvignon, Columbia Valley","Carménère, Colchagua"],"why":"Penola sits at the southern end of Coonawarra’s terra rossa strip. The red color comes from iron oxides in the soil.","needs":[],"shared":["Cabernet Sauvignon, Coonawarra","Cabernet Sauvignon, Maipo","Cabernet Sauvignon, Columbia Valley","Carménère, Colchagua"],"advice":true,"related":"hard-122"},
{"code":"house-hard-frozen","tier":2,"name":"Choosing a bottle","q":"Which German sweet wine needs at least Beerenauslese must weight but gets its concentration from frost?","a":"Eiswein","options":["Eiswein","Trockenbeerenauslese","Riesling Auslese","Vidal Icewine"],"why":"Eiswein meets the Beerenauslese threshold. Growers pick and press naturally frozen fruit. Our Vidal is Canadian.","needs":[],"shared":["Eiswein","Trockenbeerenauslese","Riesling Auslese","Vidal Icewine"],"advice":true,"related":"medium-164"},
{"code":"house-hard-rich","tier":2,"name":"Choosing a bottle","q":"I’d like a Madeira sweeter than Bual, with toffee and raisin. Which traditional style would you pour?","a":"Malmsey Madeira","options":["Malmsey Madeira","Bual Madeira","Verdelho Madeira","Sercial Madeira"],"why":"Malmsey is the traditional rich style from Malvasia. Bual is medium-rich, Verdelho medium-dry and Sercial dry.","needs":[],"shared":["Malmsey Madeira","Bual Madeira","Verdelho Madeira","Sercial Madeira"],"advice":true},
{"code":"house-hard-flor","tier":2,"name":"Choosing a bottle","q":"I like the yeast notes in Fino but want a dry Sherry that also spends years aging without flor. Which fits?","a":"Amontillado","options":["Amontillado","Manzanilla","Oloroso","Cream Sherry"],"why":"Amontillado begins under flor and then ages with oxygen. Oloroso takes the oxidative route from the start.","needs":[],"shared":["Amontillado","Manzanilla","Oloroso","Cream Sherry"],"advice":true,"related":"hard-127"},
];
// Menu questions draw their labels from the same cellar as the wine list.
const bottleRequests=[
[1,[3,14,2,1],"We loved a Chardonnay from the Mâconnais near Solutré. Which of your bottles comes from there?","The vineyards of Pouilly-Fuissé surround the Rock of Solutré in the Mâconnais. Pouilly-Fumé is in the Loire Valley."],
[3,[7,8,11,12],"I like dry Savennières. Could you suggest the same grape with a touch of sweetness?","Savennières and Vouvray share Chenin Blanc. Our Vouvray is demi-sec, with just enough sweetness to balance its tart apple flavor."],
[4,[12,11,7,0],"We had a late-harvest white near Rüdesheim. Which of yours comes from there and tastes a little sweet?","Rüdesheim is in the Rheingau. Spätlese means late harvest, and this particular Riesling is off-dry."],
[5,[0,13,9,15],"I’d like a crisp, unoaked white from the inlets of Spain’s Atlantic coast. Which bottle fits?","Rías Baixas takes its name from the inlets along Galicia’s Atlantic coast. Our Albariño has lime, peach and a salty finish."],
[6,[18,29,20,35],"I love raspberry and fresh green pepper in a Loire red. Which bottle would you pour?","Our Chinon is a Cabernet Franc with raspberry and a green pepper note. The Haut-Médoc leans more toward blackcurrant and cedar."],
[7,[29,20,21,18],"Which of your French reds has Merlot in the lead, like the wine we love from Sonoma?","Merlot leads our Pomerol. Cabernet Sauvignon leads our Haut-Médoc and Graves, while Chinon is Cabernet Franc."],
[8,[26,42,18,21],"Which of your Grenache blends has that ripe strawberry and dried herb character we loved near Avignon?","Châteauneuf-du-Pape lies just north of Avignon. Our Grenache-led blend has ripe strawberry, dried herbs and warm spice."],
[9,[42,26,18,35],"I’d like a red with blackberry and violets on the nose and a hint of smoked meat. Which would you pour?","Our Côte-Rôtie has smoked meat, violets and blackberry. Our Chinon is floral too, but its savory note is green pepper."],
[10,[35,25,18,20],"I usually drink Oregon Pinot. Which of your French reds has the same grape and a little earthiness?","Volnay is the French Pinot Noir here. Our bottling has red cherry and a forest-floor note. The Beaujolais is Gamay."],
[11,[33,41,48,20],"I want the Piedmont red on your list with rose petals, sour cherry and a hint of tar. Which is it?","Our Barolo is Nebbiolo from Piedmont. Rose petals and tar are two classic clues, along with its firm tannins."],
[13,[48,49,41,33],"I’d like the Rioja on your list with fresh red cherry, vanilla and a hint of dill. Which is it?","Our Rioja Reserva shows dill and vanilla from American oak. The Gran Reserva on this list leans toward leather and coconut."],
[14,[34,33,40,41],"Which Piedmont red has red cherry, rose and anise in your tasting notes?","Our Barbaresco shows red cherry, rose and anise. Both reds from Piedmont use Nebbiolo, but our Barolo has a hint of tar."],
[15,[40,41,34,49],"Which of your Tuscan reds lists dried cherry, leather and savory herbs?","Our Brunello combines dried cherry, leather and herbs. Our Chianti Classico shows fresher sour cherry and violet."],
[16,[44,43,42,27],"Which peppery Syrah on your list comes from the east bank of the Rhône near Tain-l’Hermitage?","Crozes-Hermitage is on the east bank near Tain. Saint-Joseph and Côte-Rôtie are across the river. Gigondas is farther south."],
[17,[16,17,8,15],"We loved a fragrant white near Cafayate. Which bottle here comes from that part of Argentina?","Cafayate is in Salta, in northwestern Argentina. Our Salta Torrontés has jasmine and orange blossom notes."],
[19,[51,50,31,23],"I love Primitivo. Do you have the same grape from the county that includes Russian River Valley?","Primitivo and Zinfandel are names for the same grape variety. The Russian River Valley lies in Sonoma County."]
];
bottleRequests.forEach(([i,needs,q,why])=>{
 const options=needs.map(id=>cellar[id].label.replace(', ',' — '));
 const tier=1;
 medium.push({needs,q,why,a:options[0],options,name:'Choosing a bottle',tier,code:'hard-wine-'+i})
});
;
/* regions.js */
// Supplementary Hard questions. Stable game IDs. wineIds link to the cellar independently of stock.
hard.push({"code":"hard-539","tier":2,"name":"Galicia","q":"I loved the Albariño around Cambados. Which Rías Baixas subzone was I in?","a":"Val do Salnés","options":["Val do Salnés","O Rosal","Condado do Tea","Soutomaior"],"why":"Val do Salnés wraps around Cambados. Its long Atlantic coastline makes it especially cool and wet.","needs":[],"certified":true,"series":"galicia","related":"galicia-zones","wineIds":[0]});
hard.push({"code":"hard-540","tier":2,"name":"Galicia","q":"Which Rías Baixas subzone has terraced vineyards near the mouth of the Miño?","a":"O Rosal","options":["O Rosal","Val do Salnés","Condado do Tea","Ribeira do Ulla"],"why":"O Rosal sits at the mouth of the Miño. Condado do Tea follows the river farther inland.","needs":[],"certified":true,"series":"galicia","related":"galicia-zones","wineIds":[0]});
hard.push({"code":"hard-541","tier":2,"name":"Galicia","q":"I’d like an Albariño from the head of the Vigo estuary. Which subzone should I look for?","a":"Soutomaior","options":["Soutomaior","Val do Salnés","O Rosal","Ribeira do Ulla"],"why":"Soutomaior is the smallest subzone. Its light, sandy soils lie over granite near the head of the estuary.","needs":[],"certified":true,"series":"galicia","related":"galicia-zones","wineIds":[0]});
hard.push({"code":"hard-542","tier":2,"name":"Galicia","q":"Which Rías Baixas subzone is closest to Santiago de Compostela?","a":"Ribeira do Ulla","options":["Ribeira do Ulla","O Rosal","Condado do Tea","Soutomaior"],"why":"Ribeira do Ulla is the northernmost subzone. The Ulla runs through its inland vineyards.","needs":[],"certified":true,"series":"galicia","related":"galicia-ulla","wineIds":[0]});
hard.push({"code":"hard-543","tier":2,"name":"Galicia","q":"Which grape counts with Albariño toward the 70% minimum for Condado do Tea?","a":"Treixadura","options":["Treixadura","Loureira","Godello","Caíño Blanco"],"why":"Albariño and Treixadura together must account for at least 70%. All the grapes must come from the Condado do Tea subzone.","needs":[],"certified":true,"series":"galicia","related":"galicia-blend","wineIds":[0]});
hard.push({"code":"hard-544","tier":2,"name":"Galicia","q":"Our Rías Baixas Rosal is 55% Albariño. Which of these grapes can bring it up to the 70% minimum?","a":"Loureira","options":["Loureira","Treixadura","Godello","Torrontés"],"why":"Albariño and Loureira both count toward the minimum for Rosal. Treixadura is the key partner in Condado do Tea.","needs":[],"certified":true,"series":"galicia","related":"galicia-blend","wineIds":[0]});
hard.push({"code":"hard-545","tier":2,"name":"Galicia","q":"What do growers in Rías Baixas call the overhead trellis on stone posts?","a":"Parra","options":["Parra","Espaldera","Vaso","Cordón doble"],"why":"A parra carries the canopy overhead. The traditional posts are granite and the hanging fruit gets good airflow.","needs":[],"certified":true,"series":"galicia","related":"hard-78","wineIds":[0]});
hard.push({"code":"hard-546","tier":2,"name":"Galicia","q":"What local rock do growers around Cambados traditionally use for vineyard posts?","a":"Granite","options":["Granite","Slate","Limestone","Basalt"],"why":"Local granite forms the bedrock beneath much of the valley and supplied the sturdy posts for its pergolas.","needs":[],"certified":true,"series":"galicia","related":"galicia-bedrock","wineIds":[0]});
hard.push({"code":"hard-547","tier":2,"name":"Tasting","q":"How did Pazo Señorans age its 2016 Selección de Añada Albariño before bottling?","a":"On the lees in stainless steel","options":["On the lees in stainless steel","On the lees in new oak","Off the lees in seasoned oak","Off the lees in concrete"],"why":"The estate kept the 2016 on its lees in stainless steel for over 30 months. Contact with spent yeast helps explain its creamy texture.","needs":[],"certified":true,"series":"galicia","related":"galicia-lees","wineIds":[0]});
hard.push({"code":"hard-548","tier":2,"name":"Rioja","q":"My red Rioja Reserva aged three years in all. What’s the least time it could have spent in bottle?","a":"6 months","options":["6 months","12 months","18 months","24 months"],"why":"Red Reserva requires six months in bottle and a year in oak within at least three years of combined aging.","needs":[],"certified":true,"series":"rioja","related":"hard-226","wineIds":[48]});
hard.push({"code":"hard-549","tier":2,"name":"Rioja","q":"A red Rioja Gran Reserva ages exactly two years in oak and the rest in bottle. How long in bottle at minimum?","a":"36 months","options":["36 months","18 months","24 months","30 months"],"why":"It needs five years total. The bottle minimum is two years, but two years in oak leaves three more to reach five.","needs":[],"certified":true,"series":"rioja","related":"rioja-gr","wineIds":[49]});
hard.push({"code":"hard-550","tier":2,"name":"Rioja","q":"How do the minimum total aging times for red and white Rioja Gran Reserva compare?","a":"Red 5 years, white 4 years","options":["Red 5 years, white 4 years","Red 5 years, white 3 years","Red 4 years, white 3 years","Both 5 years"],"why":"Red Gran Reserva needs at least 60 months in all. The minimum for white and rosé is 48 months, including at least six in oak.","needs":[],"certified":true,"series":"rioja","related":"rioja-gr","wineIds":[49]});
hard.push({"code":"hard-551","tier":2,"name":"Rioja","q":"What size oak barrel normally counts toward Rioja Reserva aging?","a":"225 liters","options":["225 liters","300 liters","500 liters","600 liters"],"why":"Rioja measures the qualifying oak period in barrels of about 225 liters, the familiar Bordeaux size.","needs":[],"certified":true,"series":"rioja","related":"rioja-oak","wineIds":[48]});
hard.push({"code":"hard-552","tier":2,"name":"Rioja","q":"What does Viñedo Singular on a Rioja tell me about the harvest?","a":"They were harvested by hand","options":["They were harvested by hand","They were picked late","They were gathered in several passes","They were picked before sunrise"],"why":"This vineyard designation requires hand harvesting. It also sets rules for vine age, yields and tasting approval.","needs":[],"certified":true,"series":"rioja","related":"rioja-sites","wineIds":[48,49]});
hard.push({"code":"hard-553","tier":2,"name":"Rioja","q":"How old must the vines be for a Rioja to carry the words Viñedo Singular?","a":"35 years","options":["35 years","20 years","25 years","50 years"],"why":"The vineyard must be at least 35 years old. The rules also require hand harvesting and limit yields.","needs":[],"certified":true,"series":"rioja","related":"rioja-sites","wineIds":[48,49]});
hard.push({"code":"hard-554","tier":2,"name":"Rioja","q":"My old wine map shows Rioja Baja. What’s that area called now?","a":"Rioja Oriental","options":["Rioja Oriental","Rioja Alavesa","Rioja Alta","Ribera Baja"],"why":"The warmer eastern zone is now Rioja Oriental. Rioja Alta and Rioja Alavesa are the other two zones.","needs":[],"certified":true,"series":"rioja","related":"rioja-geography","wineIds":[48]});
hard.push({"code":"hard-555","tier":2,"name":"Rioja","q":"I know Carignan from southern France. What do Rioja growers call it?","a":"Mazuelo","options":["Mazuelo","Graciano","Maturana Tinta","Garnacha Tinta"],"why":"Mazuelo is Rioja’s name for Carignan. Its acidity and tannin can lend structure to a Tempranillo blend.","needs":[],"certified":true,"series":"rioja","related":"rioja-grapes","wineIds":[48,49]});
hard.push({"code":"hard-556","tier":2,"name":"Rioja","q":"What changed for Rioja in 1991?","a":"It became Spain’s first DOCa","options":["It became Spain’s first DOCa","It gained DO status for the first time","It introduced Viñedo Singular","It created Spain’s first pago designation"],"why":"Rioja gained DO status in 1925. In 1991 it became the first Spanish region to earn the higher Calificada designation.","needs":[],"certified":true,"series":"rioja","related":"rioja-history","wineIds":[48,49]});
hard.push({"code":"hard-557","tier":2,"name":"Rioja","q":"We tried Viña Tondonia and Viña Bosconia on the same cellar tour. Which house did we visit?","a":"López de Heredia","options":["López de Heredia","CVNE","La Rioja Alta, S.A.","Marqués de Murrieta"],"why":"The López de Heredia family bottles both vineyard names. Viña Cubillo is another of its Haro wines.","needs":[],"certified":true,"series":"rioja","related":"rioja-haro","wineIds":[48]});
hard.push({"code":"hard-558","tier":2,"name":"Rioja","q":"Which Haro producer made our Imperial Gran Reserva?","a":"CVNE","options":["CVNE","López de Heredia","La Rioja Alta, S.A.","Muga"],"why":"Imperial has its own winery within the original CVNE premises in Haro’s station district.","needs":[],"certified":true,"series":"rioja","related":"rioja-haro","wineIds":[49]});
hard.push({"code":"hard-559","tier":2,"name":"Rioja","q":"A friend offered us two Gran Reservas marked 904 and 890. Who makes both?","a":"La Rioja Alta, S.A.","options":["La Rioja Alta, S.A.","Muga","CVNE","Marqués de Murrieta"],"why":"La Rioja Alta, S.A. makes both numbered Gran Reservas. The numbers identify two distinct wines, so look separately for the vintage.","needs":[],"certified":true,"series":"rioja","related":"rioja-haro","wineIds":[49]});
hard.push({"code":"hard-560","tier":2,"name":"Tasting","q":"How does a Friuli grower get that coppery ramato color in Pinot Grigio?","a":"Letting the juice sit on the skins","options":["Letting the juice sit on the skins","Aging the wine in new oak","Stirring the fine lees","Aging under a film of yeast"],"why":"Pinot Grigio has pinkish gray skins. Leaving the juice with them before pressing extracts the coppery pigment.","needs":[],"certified":true,"series":"northeast-italy","related":"northeast-italy-ramato","wineIds":[9]});
hard.push({"code":"hard-561","tier":2,"name":"Northeast Italy","q":"A grower in Collio showed us a slab of ponca. Which two rocks form those layers?","a":"Marl and sandstone","options":["Marl and sandstone","Granite and slate","Basalt and volcanic ash","Flint and chalk"],"why":"Ponca is the local term for layers of marl and sandstone that crumble as they weather.","needs":[],"certified":true,"series":"northeast-italy","related":"northeast-italy-soils","wineIds":[9]});
hard.push({"code":"hard-562","tier":2,"name":"Northeast Italy","q":"I tasted Pinot Grigio in the hills between Gorizia and Dolegna on the Slovenian border. Which DOC was I in?","a":"Collio","options":["Collio","Friuli Grave","Friuli Aquileia","Friuli Annia"],"why":"Collio follows the border from Gorizia toward Dolegna. The slopes continue into Slovenia.","needs":[],"certified":true,"series":"northeast-italy","related":"northeast-italy-collio","wineIds":[9]});
hard.push({"code":"hard-563","tier":2,"name":"Northeast Italy","q":"Which Friuli producer puts an old map on its Pinot Grigio label?","a":"Livio Felluga","options":["Livio Felluga","Jermann","Attems","Vie di Romans"],"why":"Livio Felluga uses a historic map as a signature across the range, including the estate’s Pinot Grigio.","needs":[],"certified":true,"series":"northeast-italy","related":"northeast-italy-maker","wineIds":[9]});
hard.push({"code":"hard-564","tier":2,"name":"Northeast Italy","q":"Our Pinot Grigio says Delle Venezie DOC. Which three areas does that cover?","a":"Veneto, Friuli Venezia Giulia and Trentino","options":["Veneto, Friuli Venezia Giulia and Trentino","Veneto, Friuli Venezia Giulia and Alto Adige","Veneto, Lombardy and Trentino","Friuli Venezia Giulia, Trentino and Alto Adige"],"why":"The DOC includes the province of Trento alongside Veneto and Friuli Venezia Giulia. The province of Bolzano falls outside it.","needs":[],"certified":true,"series":"northeast-italy","related":"northeast-italy-venezie","wineIds":[9,10]});
hard.push({"code":"hard-565","tier":2,"name":"Northeast Italy","q":"The Pinot Grigio grapes we saw in Alto Adige were almost purple. Which variety did they mutate from?","a":"Pinot Noir","options":["Pinot Noir","Schiava","Meunier","Lagrein"],"why":"A change in berry color gave rise to Pinot Grigio from Pinot Noir. Its skins can range from pinkish gray to dusky purple.","needs":[],"certified":true,"series":"northeast-italy","related":"northeast-italy-synonyms","wineIds":[10]});
hard.push({"code":"hard-566","tier":2,"name":"Northeast Italy","q":"What’s the German name for the Isarco valley near Bressanone in Alto Adige?","a":"Eisacktal","options":["Eisacktal","Vinschgau","Unterland","Überetsch"],"why":"Eisack is the German name of the Isarco. Bressanone, also called Brixen, lies in that Alpine valley.","needs":[],"certified":true,"series":"northeast-italy","related":"northeast-italy-valleys","wineIds":[10]});
hard.push({"code":"hard-567","tier":2,"name":"Northeast Italy","q":"A grower near Lake Caldaro mentioned the Ora. Which lake does that afternoon breeze come from?","a":"Lake Garda","options":["Lake Garda","Lake Como","Lake Iseo","Lake Maggiore"],"why":"The Ora blows north from Lake Garda. It brings afternoon air movement to vineyards in the southern part of Alto Adige.","needs":[],"certified":true,"series":"northeast-italy","related":"northeast-italy-wind","wineIds":[10]});
hard.push({"code":"hard-568","tier":2,"name":"Northeast Italy","q":"Who makes Unterebner Pinot Grigio in Alto Adige?","a":"Cantina Tramin","options":["Cantina Tramin","Cantina Terlano","Abbazia di Novacella","Alois Lageder"],"why":"Cantina Tramin launched Unterebner in 1989. It’s the cooperative’s take on a Pinot Grigio with the structure to age.","needs":[],"certified":true,"series":"northeast-italy","related":"northeast-italy-producer","wineIds":[10]});
hard.push({"code":"hard-569","tier":2,"name":"Northeast Italy","q":"Whose 1961 Pinot Grigio helped popularize a pale version of the wine in Italy?","a":"Santa Margherita","options":["Santa Margherita","Livio Felluga","Elena Walch","Jermann"],"why":"Santa Margherita’s Gaetano Marzotto chose to separate the juice from the colored skins early, a departure from coppery ramato wines.","needs":[],"certified":true,"series":"northeast-italy","related":"northeast-italy-ramato","wineIds":[10]});
hard.push({"code":"hard-570","tier":2,"name":"Northeast Italy","q":"What do growers in Trentino call those sloping overhead frames for vines?","a":"Pergola trentina","options":["Pergola trentina","Guyot semplice","Cordone speronato","Alberello"],"why":"The Trentino pergola carries the canopy up and out over a frame. Growers at Mezzacorona still use this system.","needs":[],"certified":true,"series":"northeast-italy","related":"northeast-italy-pergola","wineIds":[10]});
hard.push({"code":"hard-571","tier":2,"name":"Piedmont","q":"Which needs more time in wood, a regular Barolo or a Barbaresco Riserva? By how much?","a":"Barolo by 9 months","options":["Barolo by 9 months","Barbaresco Riserva by 9 months","Barolo by 12 months","They require the same time"],"why":"Barolo requires 18 months in wood. Barbaresco Riserva has a longer total aging period but needs only nine months in wood.","needs":[],"certified":true,"series":"piedmont","related":"piedmont-wood","wineIds":[33,34]});
hard.push({"code":"hard-572","tier":2,"name":"Piedmont","q":"When could a winery first release its 2020 Barolo Riserva?","a":"January 2026","options":["January 2026","January 2024","January 2025","January 2027"],"why":"Count 62 months from November 1, 2020. That takes the Riserva to January 1, 2026.","needs":[],"certified":true,"series":"piedmont","related":"piedmont-aging","wineIds":[33]});
hard.push({"code":"hard-573","tier":2,"name":"Piedmont","q":"How much extra aging in total does Barbaresco Riserva need over a regular Barbaresco?","a":"24 months","options":["24 months","12 months","18 months","30 months"],"why":"Riserva increases total aging from 26 to 50 months. The nine-month minimum in wood stays the same.","needs":[],"certified":true,"series":"piedmont","related":"piedmont-aging","wineIds":[34]});
hard.push({"code":"hard-574","tier":2,"name":"Piedmont","q":"How many towns fall at least partly inside the Barolo zone?","a":"11","options":["11","4","7","13"],"why":"The zone takes in all or part of eleven municipalities. The village of Barolo itself is just one of them.","needs":[],"certified":true,"series":"piedmont","related":"piedmont-villages","wineIds":[33]});
hard.push({"code":"hard-575","tier":2,"name":"Piedmont","q":"We’d like to visit Cannubi. Which village is it in?","a":"Barolo","options":["Barolo","Monforte d’Alba","Serralunga d’Alba","Castiglione Falletto"],"why":"Cannubi sits beside the village of Barolo. On the label, the village and the wider appellation share a name.","needs":[],"certified":true,"series":"piedmont","related":"piedmont-west","wineIds":[33]});
hard.push({"code":"hard-576","tier":2,"name":"Piedmont","q":"Our Barolo says Bussia. Which village has the largest share of that site?","a":"Monforte d’Alba","options":["Monforte d’Alba","Barolo","Serralunga d’Alba","Novello"],"why":"Most of Bussia lies in Monforte d’Alba. A smaller part extends into the neighboring commune of Barolo.","needs":[],"certified":true,"series":"piedmont","related":"piedmont-east","wineIds":[33]});
hard.push({"code":"hard-577","tier":2,"name":"Piedmont","q":"Which village is home to Massolino’s Margheria, Parafada and Vigna Rionda vineyards?","a":"Serralunga d’Alba","options":["Serralunga d’Alba","La Morra","Monforte d’Alba","Verduno"],"why":"All three sites are in Serralunga d’Alba. Tasting them side by side lets you compare sites within one commune.","needs":[],"certified":true,"series":"piedmont","related":"piedmont-east","wineIds":[33]});
hard.push({"code":"hard-578","tier":2,"name":"Piedmont","q":"We ordered a Barolo from Villero. Which village is that vineyard in?","a":"Castiglione Falletto","options":["Castiglione Falletto","Barolo","Novello","La Morra"],"why":"Villero lies in Castiglione Falletto. Oddero is among the producers bottling Barolo from this site.","needs":[],"certified":true,"series":"piedmont","related":"piedmont-west","wineIds":[33]});
hard.push({"code":"hard-579","tier":2,"name":"Piedmont","q":"A Barolo producer called this site an MGA. What does that tell me?","a":"It has a defined geographical boundary","options":["It has a defined geographical boundary","It holds a higher quality rank","It belongs to a single estate","Its vines meet an age requirement"],"why":"MGA stands for menzione geografica aggiuntiva, a named area with defined boundaries. Several growers can bottle wine from the same area.","needs":[],"certified":true,"series":"piedmont","related":"piedmont-mga","wineIds":[33,34]});
hard.push({"code":"hard-580","tier":2,"name":"Piedmont","q":"A grower blends 5% Barbera into Nebbiolo. Which of these labels could the wine still carry?","a":"Neither DOCG","options":["Neither DOCG","Barolo alone","Barbaresco alone","Either DOCG"],"why":"Both Barolo and Barbaresco require 100% Nebbiolo. A small addition of another grape changes the labeling options.","needs":[],"certified":true,"series":"piedmont","related":"piedmont-blend","wineIds":[33,34]});
hard.push({"code":"hard-581","tier":2,"name":"Piedmont","q":"Besides Neive, Treiso and Barbaresco, which town has vineyards that qualify for Barbaresco?","a":"Alba","options":["Alba","La Morra","Mango","Diano d’Alba"],"why":"The qualifying part of Alba is San Rocco Seno d’Elvio. Only that portion of the municipality is included.","needs":[],"certified":true,"series":"piedmont","related":"piedmont-map","wineIds":[34]});
hard.push({"code":"hard-582","tier":2,"name":"Piedmont","q":"I’d like two single-vineyard Riservas from Produttori del Barbaresco. Which pair could I order?","a":"Asili and Rabajà","options":["Asili and Rabajà","Asili and Cannubi","Rabajà and Villero","Bussia and Pora"],"why":"Asili and Rabajà both belong to the cooperative’s Riserva lineup. Cannubi, Villero and Bussia are Barolo sites.","needs":[],"certified":true,"series":"piedmont","related":"piedmont-sites","wineIds":[34]});
hard.push({"code":"hard-583","tier":2,"name":"Piedmont","q":"How many vineyards make up a full set of single-site Riservas from Produttori del Barbaresco?","a":"9","options":["9","6","8","11"],"why":"The cooperative bottles nine individual sites in selected vintages. The regular Barbaresco is a separate wine.","needs":[],"certified":true,"series":"piedmont","related":"piedmont-sites","wineIds":[34]});
hard.push({"code":"hard-584","tier":2,"name":"Piedmont","q":"Which river runs below the Pora vineyard in Barbaresco?","a":"Tanaro","options":["Tanaro","Dora Baltea","Sesia","Ticino"],"why":"The Tanaro runs close to Pora. The river’s influence gives this vineyard a distinct microclimate.","needs":[],"certified":true,"series":"piedmont","related":"piedmont-river","wineIds":[34]});
hard.push({"code":"hard-585","tier":2,"name":"Piedmont","q":"Who bottles both Sorì Tildìn and Costa Russi in Barbaresco?","a":"Gaja","options":["Gaja","Ceretto","Bruno Giacosa","Produttori del Barbaresco"],"why":"These are two of the Gaja family’s individual vineyard bottlings. Sorì San Lorenzo is another.","needs":[],"certified":true,"series":"piedmont","related":"piedmont-producer","wineIds":[34]});
hard.push({"code":"hard-586","tier":2,"name":"Piedmont","q":"Which family makes the Asili and Bernadot Barbarescos at Bricco Asili?","a":"Ceretto","options":["Ceretto","Gaja","Roagna","Pio Cesare"],"why":"Bricco Asili is the Ceretto family’s winery devoted to Barbaresco. It handles fruit from several named sites.","needs":[],"certified":true,"series":"piedmont","related":"piedmont-producer","wineIds":[34]});
hard.push({"code":"hard-587","tier":2,"name":"Tuscany","q":"Brunello takes years to reach the market. How much of that time must it spend in oak?","a":"2 years","options":["2 years","3 years","4 years","5 years"],"why":"The minimum in oak is two years. The release calendar also allows time in other vessels and requires time in bottle.","needs":[],"certified":true,"series":"tuscany","related":"tuscany-wood","wineIds":[40]});
hard.push({"code":"hard-588","tier":2,"name":"Tuscany","q":"How much longer is the minimum bottle aging for Brunello Riserva than for regular Brunello?","a":"2 months","options":["2 months","4 months","6 months","12 months"],"why":"The bottle minimum rises from four months to six. The Riserva release date is also a year later.","needs":[],"certified":true,"series":"tuscany","related":"hard-224","wineIds":[40]});
hard.push({"code":"hard-589","tier":2,"name":"Tuscany","q":"When could a winery first release a 2019 Brunello without the Riserva designation?","a":"January 2024","options":["January 2024","January 2023","January 2025","January 2026"],"why":"Regular Brunello can go on sale on January 1 five calendar years after the harvest year. The 2019 Riserva had to wait until 2025.","needs":[],"certified":true,"series":"tuscany","related":"tuscany-release","wineIds":[40]});
hard.push({"code":"hard-590","tier":2,"name":"Tuscany","q":"Which mountain shelters Montalcino’s vineyards to the south?","a":"Monte Amiata","options":["Monte Amiata","Monte Baldo","Monte Vulture","Monte Conero"],"why":"Monte Amiata rises south of the production area. The vineyard slopes also feel the influence of the nearby Tyrrhenian coast.","needs":[],"certified":true,"series":"tuscany","related":"tuscany-place","wineIds":[40]});
hard.push({"code":"hard-591","tier":2,"name":"Tuscany","q":"Which rivers mark the western and southern edges of Montalcino’s wine country?","a":"Ombrone and Orcia","options":["Ombrone and Orcia","Arno and Sieve","Serchio and Lima","Cecina and Era"],"why":"The Ombrone and Orcia frame the western and southern sides of Montalcino. The Asso lies to the east.","needs":[],"certified":true,"series":"tuscany","related":"tuscany-place","wineIds":[40]});
hard.push({"code":"hard-592","tier":2,"name":"Tuscany","q":"I saw a photo of an 1888 Brunello Riserva in the cellars at Tenuta Greppo. Whose wine was it?","a":"Biondi-Santi","options":["Biondi-Santi","Banfi","Casanova di Neri","Il Poggione"],"why":"Biondi-Santi still keeps historic Riservas in the library at Greppo. The 1888 is among the earliest surviving examples.","needs":[],"certified":true,"series":"tuscany","related":"tuscany-estate","wineIds":[40]});
hard.push({"code":"hard-593","tier":2,"name":"Tuscany","q":"At a Brunello tasting, a grower mentioned BBS11. What was she referring to?","a":"A Sangiovese clone","options":["A Sangiovese clone","A strain of cellar yeast","A rootstock selection","A pruning system"],"why":"Biondi-Santi selected this clone of Sangiovese Grosso. The family and the Brunello name are reflected in the code.","needs":[],"certified":true,"series":"tuscany","related":"tuscany-estate","wineIds":[40]});
hard.push({"code":"hard-594","tier":2,"name":"Tuscany","q":"A Brunello producer also bottles a pure Merlot from Montalcino. Which local DOC could it carry?","a":"Sant’Antimo","options":["Sant’Antimo","Rosso di Montalcino","Moscadello di Montalcino","Rosso di Montepulciano"],"why":"Sant’Antimo permits a varietal Merlot. Both Brunello and Rosso di Montalcino require Sangiovese alone.","needs":[],"certified":true,"series":"tuscany","related":"tuscany-doc","wineIds":[40]});
hard.push({"code":"hard-595","tier":2,"name":"Tuscany","q":"Which grape is picked late for Moscadello di Montalcino Vendemmia Tardiva?","a":"Moscato Bianco","options":["Moscato Bianco","Moscato Giallo","Zibibbo","Malvasia Bianca Lunga"],"why":"Moscadello is Montalcino’s white Muscat denomination. Vendemmia Tardiva identifies the late-harvest style.","needs":[],"certified":true,"series":"tuscany","related":"tuscany-doc","wineIds":[40]});
hard.push({"code":"hard-596","tier":2,"name":"Tuscany","q":"How much longer must Chianti Classico Gran Selezione age than Riserva?","a":"6 months","options":["6 months","3 months","9 months","12 months"],"why":"Gran Selezione needs at least 30 months compared with 24 for Riserva. Both include three months in bottle.","needs":[],"certified":true,"series":"tuscany","related":"tuscany-aging","wineIds":[41]});
hard.push({"code":"hard-597","tier":2,"name":"Tuscany","q":"Which Chianti Classico tier rules out fruit bought from an independent grower?","a":"Gran Selezione alone","options":["Gran Selezione alone","Riserva alone","Both Riserva and Gran Selezione","All three tiers"],"why":"Gran Selezione calls for grapes from vineyards that the producing winery manages. Buying fruit from another grower falls outside that rule.","needs":[],"certified":true,"series":"tuscany","related":"tuscany-gs","wineIds":[41]});
hard.push({"code":"hard-598","tier":2,"name":"Tuscany","q":"Our Chianti Classico Gran Selezione says Panzano. What does that tell me?","a":"Which smaller area the fruit came from","options":["Which smaller area the fruit came from","Which aging tier the producer chose","Which Sangiovese clone was planted","Which single vineyard supplied the grapes"],"why":"Panzano is one of eleven additional geographical units, known as UGAs, within Chianti Classico. A single unit can include many vineyards.","needs":[],"certified":true,"series":"tuscany","related":"tuscany-uga","wineIds":[41]});
hard.push({"code":"hard-599","tier":2,"name":"Tuscany","q":"Which pair of villages have their own growing areas, or UGAs, in Chianti Classico?","a":"Lamole and Montefioralle","options":["Lamole and Montefioralle","Rufina and Lamole","Montespertoli and Radda","Gaiole and Montalbano"],"why":"Lamole and Montefioralle are both Classico UGAs. Rufina, Montespertoli and Montalbano belong to the separate Chianti DOCG.","needs":[],"certified":true,"series":"tuscany","related":"tuscany-uga","wineIds":[41]});
hard.push({"code":"hard-600","tier":2,"name":"Tuscany","q":"Which Medici ruler set boundaries for Chianti in 1716?","a":"Cosimo III de’ Medici","options":["Cosimo III de’ Medici","Cosimo II de’ Medici","Ferdinando II de’ Medici","Gian Gastone de’ Medici"],"why":"Cosimo III de’ Medici set the boundaries of the historic Chianti area, the heart of today’s Chianti Classico.","needs":[],"certified":true,"series":"tuscany","related":"tuscany-history","wineIds":[41]});
hard.push({"code":"hard-601","tier":2,"name":"Tuscany","q":"What changed for Chianti Classico in 1996?","a":"It became a separate DOCG","options":["It became a separate DOCG","It first received the DOC rank","It introduced Gran Selezione","It drew its first official boundaries"],"why":"Chianti Classico gained its own production rules as an independent DOCG. That is why Chianti and Chianti Classico have separate specifications.","needs":[],"certified":true,"series":"tuscany","related":"tuscany-history","wineIds":[41]});
hard.push({"code":"hard-602","tier":2,"name":"Tuscany","q":"Where did Baron Ricasoli work on his Chianti blend?","a":"Castello di Brolio","options":["Castello di Brolio","Castello di Ama","Castello di Volpaia","Castello di Fonterutoli"],"why":"Bettino Ricasoli worked at Brolio. His 1872 letter described a blend that put Sangiovese at the heart of Chianti.","needs":[],"certified":true,"series":"tuscany","related":"tuscany-producer","wineIds":[41]});
hard.push({"code":"hard-603","tier":2,"name":"Tuscany","q":"Who makes Badia a Passignano Chianti Classico Gran Selezione?","a":"Antinori","options":["Antinori","Frescobaldi","Mazzei","Ricasoli"],"why":"Antinori selects Sangiovese from the estate around the abbey for this bottling.","needs":[],"certified":true,"series":"tuscany","related":"tuscany-producer","wineIds":[41]});
hard.push({"code":"hard-604","tier":2,"name":"Germany","q":"I loved a Mosel Kabinett from a blue slate vineyard named for a sundial. Which vineyard was it?","a":"Wehlener Sonnenuhr","options":["Wehlener Sonnenuhr","Ürziger Würzgarten","Erdener Treppchen","Bernkasteler Doctor"],"why":"Sonnenuhr means sundial. The Wehlen site has a historic dial on its blue slate slope, and other villages also have vineyards called Sonnenuhr.","needs":[],"certified":true,"series":"germany","related":"germany-soils","wineIds":[11]});
hard.push({"code":"hard-605","tier":2,"name":"Germany","q":"Which of Dr. Loosen’s Mosel sites is famous for its red volcanic soil?","a":"Ürziger Würzgarten","options":["Ürziger Würzgarten","Wehlener Sonnenuhr","Graacher Himmelreich","Bernkasteler Lay"],"why":"The red volcanic material at Würzgarten in Ürzig stands out among the slate vineyards of the Middle Mosel.","needs":[],"certified":true,"series":"germany","related":"germany-soils","wineIds":[11]});
hard.push({"code":"hard-606","tier":2,"name":"Germany","q":"Our Mosel Riesling came from a vineyard called Doctor. Which town is just below it?","a":"Bernkastel","options":["Bernkastel","Graach","Wehlen","Erden"],"why":"The Doctor rises steeply above Bernkastel. The two names come together on a label as Bernkasteler Doctor.","needs":[],"certified":true,"series":"germany","related":"germany-village","wineIds":[11]});
hard.push({"code":"hard-607","tier":2,"name":"Germany","q":"We tasted Scharzhofberger Kabinett in Wiltingen. Which river valley were we in?","a":"Saar","options":["Saar","Ruwer","Nahe","Ahr"],"why":"Wiltingen sits on the Saar. Riesling grown there carries the broader Mosel regional designation.","needs":[],"certified":true,"series":"germany","related":"germany-saar","wineIds":[11]});
hard.push({"code":"hard-608","tier":2,"name":"Germany","q":"Which grower is behind the Scharzhof estate in Wiltingen?","a":"Egon Müller","options":["Egon Müller","J.J. Prüm","Dr. Loosen","Fritz Haag"],"why":"Egon Müller’s family estate lies at the foot of the Scharzhofberg. Its wines include Scharzhofberger Riesling Kabinett.","needs":[],"certified":true,"series":"germany","related":"germany-saar","wineIds":[11]});
hard.push({"code":"hard-609","tier":2,"name":"Germany","q":"Which village name goes with Calmont on a Mosel Riesling label?","a":"Bremm","options":["Bremm","Piesport","Zeltingen","Trittenheim"],"why":"Bremmer Calmont rises above Bremm on the lower Mosel. The pitch of the hillside makes mechanized work difficult.","needs":[],"certified":true,"series":"germany","related":"germany-slope","wineIds":[11]});
hard.push({"code":"hard-610","tier":2,"name":"Germany","q":"The grower recorded 88 degrees Oechsle at harvest. What did she measure?","a":"Juice density compared with water","options":["Juice density compared with water","Acidity expressed as tartaric acid","Sugar in grams per liter","Sugar as a percentage by weight"],"why":"Oechsle compares the density of freshly pressed juice with water at the same temperature. Sugar accounts for most of the difference.","needs":[],"certified":true,"series":"germany","related":"germany-density","wineIds":[11,12]});
hard.push({"code":"hard-611","tier":2,"name":"Germany","q":"Our still German Riesling has 8 g/L of residual sugar. How much acidity does it need to qualify as trocken?","a":"6 g/L","options":["6 g/L","4 g/L","7 g/L","8 g/L"],"why":"At this sugar level, the wine can have up to 2 g/L more sugar than total acidity, expressed as tartaric acid. That sets the minimum at 6 g/L.","needs":[],"certified":true,"series":"germany","related":"germany-dry","wineIds":[11,12]});
hard.push({"code":"hard-612","tier":2,"name":"Germany","q":"The Rhine usually runs north. Why do so many riverside vineyards in the Rheingau face south?","a":"The river turns west below the vineyards","options":["The river turns west below the vineyards","The river turns east below the vineyards","Most vines sit on the south bank","Most vines face a northbound tributary"],"why":"The Rhine takes a long westward turn here. Vineyards on the north bank slope south toward the water.","needs":[],"certified":true,"series":"germany","related":"germany-bend","wineIds":[12]});
hard.push({"code":"hard-613","tier":2,"name":"Germany","q":"Which wooded hills shelter the Rheingau vineyards from the north?","a":"Taunus","options":["Taunus","Hunsrück","Eifel","Odenwald"],"why":"The Taunus rises behind the vineyards to the north. Together with the Rhine, it helps shape the conditions for Riesling.","needs":[],"certified":true,"series":"germany","related":"germany-bend","wineIds":[12]});
hard.push({"code":"hard-614","tier":2,"name":"Germany","q":"Which estate credits a late messenger with its famous Riesling harvest of 1775?","a":"Schloss Johannisberg","options":["Schloss Johannisberg","Schloss Vollrads","Kloster Eberbach","Schloss Reinhartshausen"],"why":"The estate traces its Spätlese tradition to a rider returning late with harvest permission from Fulda.","needs":[],"certified":true,"series":"germany","related":"germany-history","wineIds":[12]});
hard.push({"code":"hard-615","tier":2,"name":"Germany","q":"My Schloss Johannisberg Kabinett had a red seal. Which color marks the estate’s Spätlese?","a":"Green","options":["Green","Yellow","Silver","Pink"],"why":"Grünlack is the estate’s green-seal Spätlese. Rotlack is its Kabinett, and these colors belong to this producer’s system.","needs":[],"certified":true,"series":"germany","related":"germany-history","wineIds":[12]});
hard.push({"code":"hard-616","tier":2,"name":"Germany","q":"Who makes Rheingau Rieslings from both Kiedricher Gräfenberg and Kiedricher Turmberg?","a":"Robert Weil","options":["Robert Weil","Schloss Johannisberg","Georg Breuer","Schloss Vollrads"],"why":"Robert Weil farms these two sites above Kiedrich. Turmberg takes its name from the old castle tower above the vines.","needs":[],"certified":true,"series":"germany","related":"germany-producer","wineIds":[12]});
hard.push({"code":"hard-617","tier":2,"name":"Germany","q":"Which hard, pale rock lies alongside phyllite at Rüdesheimer Berg Schlossberg?","a":"Quartzite","options":["Quartzite","Basalt","Limestone","Granite"],"why":"Quartzite and phyllite form the stony ground on this steep vineyard near the bend in the Rhine at Bingen.","needs":[],"certified":true,"series":"germany","related":"germany-rock","wineIds":[12]});
hard.push({"code":"hard-618","tier":2,"name":"Alsace","q":"My Gewürztraminer came from a steep volcanic Grand Cru above Thann. Which vineyard was it?","a":"Rangen","options":["Rangen","Hengst","Furstentum","Kaefferkopf"],"why":"Rangen stretches across Thann and Vieux-Thann. Its steep slopes and volcanic rocks are unusual in Alsace.","needs":[],"certified":true,"series":"alsace","related":"alsace-site","wineIds":[8]});
hard.push({"code":"hard-619","tier":2,"name":"Alsace","q":"Which Alsace Grand Cru near Wintzenheim takes its name from the German word for stallion?","a":"Hengst","options":["Hengst","Rangen","Schlossberg","Pfersigberg"],"why":"Hengst means stallion in German. Its vineyard combines marl, limestone and sandstone.","needs":[],"certified":true,"series":"alsace","related":"alsace-site","wineIds":[8]});
hard.push({"code":"hard-620","tier":2,"name":"Alsace","q":"Which two Alsace Grands Crus allow traditional blends that include Gewürztraminer?","a":"Altenberg de Bergheim and Kaefferkopf","options":["Altenberg de Bergheim and Kaefferkopf","Kaefferkopf and Rangen","Hengst and Altenberg de Bergheim","Furstentum and Hengst"],"why":"Altenberg de Bergheim and Kaefferkopf have special rules for blended grand cru wines. Most Alsace grands crus are bottled by variety.","needs":[],"certified":true,"series":"alsace","related":"alsace-blends","wineIds":[8]});
hard.push({"code":"hard-621","tier":2,"name":"Alsace","q":"Besides Riesling and Gewürztraminer, which of these grapes can carry the Zotzenberg Grand Cru name on its own?","a":"Sylvaner","options":["Sylvaner","Chasselas","Auxerrois","Pinot Blanc"],"why":"Zotzenberg has a specific allowance for Sylvaner. That makes it an exception to the familiar Alsace grand cru grape list.","needs":[],"certified":true,"series":"alsace","related":"alsace-exception","wineIds":[8]});
hard.push({"code":"hard-622","tier":2,"name":"Alsace","q":"I tried Klevener de Heiligenstein alongside Gewürztraminer. Which grape is the Klevener?","a":"Savagnin Rose","options":["Savagnin Rose","Pinot Gris","Muscat Ottonel","Auxerrois"],"why":"This local name refers to Savagnin Rose, a less aromatic relative of Gewürztraminer grown around Heiligenstein.","needs":[],"certified":true,"series":"alsace","related":"alsace-family","wineIds":[8]});
hard.push({"code":"hard-623","tier":2,"name":"Alsace","q":"Who bottles the Alsace Gewürztraminer called Cuvée des Seigneurs de Ribeaupierre?","a":"Trimbach","options":["Trimbach","Hugel","Weinbach","Zind-Humbrecht"],"why":"Trimbach makes this selection in Ribeauvillé. The name recalls the local lords of Ribeaupierre.","needs":[],"certified":true,"series":"alsace","related":"alsace-producer","wineIds":[8]});
hard.push({"code":"hard-624","tier":2,"name":"Alsace","q":"Which of these grapes can carry the same Vendanges Tardives designation as my Alsace Riesling?","a":"Gewürztraminer","options":["Gewürztraminer","Pinot Blanc","Sylvaner","Auxerrois"],"why":"Alsace reserves Vendanges Tardives for late-harvest wines from Riesling, Gewürztraminer, Pinot Gris or Muscat.","needs":[],"certified":true,"series":"alsace","related":"hard-42","wineIds":[8]});
hard.push({"code":"hard-625","tier":2,"name":"Loire Valley","q":"Which Vouvray estate bottles Le Haut-Lieu, Le Mont and Clos du Bourg separately?","a":"Domaine Huet","options":["Domaine Huet","Domaine du Clos Naudin","Domaine des Aubuisières","Domaine François et Julien Pinon"],"why":"Huet bottles all three sites separately. They show how differently Chenin can taste from one Vouvray vineyard to another.","needs":[],"certified":true,"series":"loire","related":"loire-huet","wineIds":[7]});
hard.push({"code":"hard-626","tier":2,"name":"Loire Valley","q":"At Huet in Vouvray, which site has deep brown clay and which has flint, in that order?","a":"Le Haut-Lieu and Le Mont","options":["Le Haut-Lieu and Le Mont","Le Mont and Le Haut-Lieu","Clos du Bourg and Le Mont","Le Haut-Lieu and Clos du Bourg"],"why":"Le Haut-Lieu has deep brown clay. Le Mont has flint, while Clos du Bourg has a thin layer of soil over limestone.","needs":[],"certified":true,"series":"loire","related":"loire-huet","wineIds":[7]});
hard.push({"code":"hard-627","tier":2,"name":"Loire Valley","q":"A grower in Vouvray called the soil perruches. What would I see there?","a":"Clay containing flint","options":["Clay containing flint","Sand over river gravel","Pure chalk rubble","Weathered volcanic rock"],"why":"Perruches is a Touraine term for clay rich in pieces of flint. You can see those stones among the vines.","needs":[],"certified":true,"series":"loire","related":"loire-soil","wineIds":[7]});
hard.push({"code":"hard-628","tier":2,"name":"Tasting","q":"In a flight of still Vouvray, which order takes us from driest to sweetest?","a":"Sec, Demi-Sec, Moelleux","options":["Sec, Demi-Sec, Moelleux","Demi-Sec, Sec, Moelleux","Sec, Moelleux, Demi-Sec","Moelleux, Demi-Sec, Sec"],"why":"Sec is the dry style. Demi-Sec has some sweetness and Moelleux takes the flight further toward dessert wine.","needs":[],"certified":true,"series":"loire","related":"loire-sweet","wineIds":[7]});
hard.push({"code":"hard-629","tier":2,"name":"Loire Valley","q":"I’d like two Loire whites that can both be pure Chenin Blanc. Which pair could I order?","a":"Chinon Blanc and Vouvray","options":["Chinon Blanc and Vouvray","Chinon Blanc and Sancerre Blanc","Vouvray and Pouilly-Fumé","Vouvray and Pouilly-sur-Loire"],"why":"Chenin makes white Chinon and can be the sole grape in Vouvray. Pouilly-Fumé and white Sancerre use Sauvignon Blanc.","needs":[],"certified":true,"series":"loire","related":"loire-white","wineIds":[7,18]});
hard.push({"code":"hard-630","tier":2,"name":"Loire Valley","q":"What do Sancerre growers call the Kimmeridgian marl on the western hills?","a":"Terres blanches","options":["Terres blanches","Caillottes","Silex","Graves"],"why":"Terres blanches are clay and limestone soils formed from marl. The stony limestone soils are known as caillottes.","needs":[],"certified":true,"series":"loire","related":"loire-soil","wineIds":[13]});
hard.push({"code":"hard-631","tier":2,"name":"Loire Valley","q":"What do growers in Sancerre call the stony soils full of broken limestone?","a":"Caillottes","options":["Caillottes","Terres blanches","Silex","Perruches"],"why":"Caillottes are the limestone fragments scattered through these soils. Terres blanches have a larger clay component.","needs":[],"certified":true,"series":"loire","related":"loire-soil","wineIds":[13]});
hard.push({"code":"hard-632","tier":2,"name":"Loire Valley","q":"Where in Sancerre would I find the strip of flint-rich soil known as silex?","a":"Near the Loire on the eastern edge","options":["Near the Loire on the eastern edge","On the marl hills in the far west","On the central limestone plateau","On the far bank at Saint-Andelain"],"why":"Flinty clays follow the Loire along Sancerre’s eastern edge. The white marl hills lie farther west.","needs":[],"certified":true,"series":"loire","related":"loire-soil","wineIds":[13]});
hard.push({"code":"hard-633","tier":2,"name":"Loire Valley","q":"I’d like to see Les Monts Damnés in Sancerre. Which hamlet sits below that steep slope?","a":"Chavignol","options":["Chavignol","Bué","Verdigny","Maimbray"],"why":"Les Monts Damnés rises above Chavignol. Its steep, sunny exposure makes it one of Sancerre’s best-known sites.","needs":[],"certified":true,"series":"loire","related":"loire-village","wineIds":[13]});
hard.push({"code":"hard-634","tier":2,"name":"Loire Valley","q":"Our Sancerre came from Les Monts Damnés. What soil is that vineyard known for?","a":"Kimmeridgian marl","options":["Kimmeridgian marl","Flint-rich clay","River gravel","Decomposed granite"],"why":"The steep slopes of Les Monts Damnés above Chavignol are known for Kimmeridgian marl, a mix of clay and limestone rich in fossil shells.","needs":[],"certified":true,"series":"loire","related":"hard-633","wineIds":[13]});
hard.push({"code":"hard-635","tier":2,"name":"Loire Valley","q":"Our bottle says Pouilly-sur-Loire instead of Pouilly-Fumé. Which grape are we getting?","a":"Chasselas","options":["Chasselas","Sauvignon Blanc","Chardonnay","Chenin Blanc"],"why":"Pouilly-sur-Loire is a separate appellation for Chasselas. Pouilly-Fumé uses Sauvignon Blanc in the same area.","needs":[],"certified":true,"series":"loire","related":"loire-label","wineIds":[14]});
hard.push({"code":"hard-636","tier":2,"name":"Loire Valley","q":"What might a grower see on ripe Sauvignon Blanc that helps explain the name Blanc Fumé?","a":"A gray film develops on the skins","options":["A gray film develops on the skins","The pulp darkens as the seeds mature","The berries turn bronze in the sun","Noble rot leaves dark spots on the skins"],"why":"A fine gray bloom can give the skins a smoky appearance. Blanc Fumé is a local name for Sauvignon Blanc.","needs":[],"certified":true,"series":"loire","related":"loire-bloom","wineIds":[14]});
hard.push({"code":"hard-637","tier":2,"name":"Loire Valley","q":"A grower showed us tiny, comma-shaped fossils in the marl at Pouilly-Fumé. What were they?","a":"Oysters","options":["Oysters","Sea urchins","Ammonites","Corals"],"why":"These marls contain small, curved oyster shells. The same kind of marine deposits appears in other vineyards of the Paris Basin.","needs":[],"certified":true,"series":"loire","related":"loire-soil","wineIds":[14]});
hard.push({"code":"hard-638","tier":2,"name":"Loire Valley","q":"Who bottles the Pouilly-Fumé called Baron de L?","a":"de Ladoucette","options":["de Ladoucette","Didier Dagueneau","Domaine Masson-Blondelet","Domaine Langlois"],"why":"Baron de L is a Pouilly-Fumé selection from de Ladoucette at Château du Nozet.","needs":[],"certified":true,"series":"loire","related":"loire-producer","wineIds":[14]});
hard.push({"code":"hard-639","tier":2,"name":"Loire Valley","q":"We crossed the Loire from Sancerre to Pouilly-Fumé. Which département did we enter?","a":"Nièvre","options":["Nièvre","Cher","Loiret","Indre-et-Loire"],"why":"Sancerre lies in Cher on the left bank. The Pouilly vineyards are on the right bank in Nièvre.","needs":[],"certified":true,"series":"loire","related":"loire-bank","wineIds":[14,13]});
hard.push({"code":"hard-640","tier":2,"name":"Loire Valley","q":"A grower in Bourgueil called his grape Breton. Which variety did he mean?","a":"Cabernet Franc","options":["Cabernet Franc","Cabernet Sauvignon","Côt","Pineau d’Aunis"],"why":"Breton is a Loire name for Cabernet Franc. You can hear it around both Bourgueil and Chinon.","needs":[],"certified":true,"series":"loire","related":"loire-breton","wineIds":[18,19]});
hard.push({"code":"hard-641","tier":2,"name":"Loire Valley","q":"Besides Cabernet Franc, which red grape is permitted in both Chinon and Bourgueil?","a":"Cabernet Sauvignon","options":["Cabernet Sauvignon","Grolleau Noir","Côt","Gamay"],"why":"Both appellations allow a small share of Cabernet Sauvignon. Their vineyard rules limit that grape to 10% of the relevant plantings.","needs":[],"certified":true,"series":"loire","related":"loire-law","wineIds":[18,19]});
hard.push({"code":"hard-642","tier":2,"name":"Loire Valley","q":"What soils would I find on the low river terraces in Chinon and Bourgueil?","a":"Sand and rounded gravel","options":["Sand and rounded gravel","Flint over chalk","Weathered schist","Marl with oyster shells"],"why":"The Loire and Vienne deposited sand and gravel along their banks. Higher slopes often expose limestone and clay.","needs":[],"certified":true,"series":"loire","related":"loire-terraces","wineIds":[18,19]});
hard.push({"code":"hard-643","tier":2,"name":"Loire Valley","q":"Which Chinon vineyard once belonged to the family of François Rabelais?","a":"Clos de l’Écho","options":["Clos de l’Écho","Les Grézeaux","La Croix Boissée","Clos Guillot"],"why":"Couly-Dutheil’s Clos de l’Écho has ties to the writer’s family. The vineyard faces the fortress of Chinon.","needs":[],"certified":true,"series":"loire","related":"loire-echo","wineIds":[18]});
hard.push({"code":"hard-644","tier":2,"name":"Loire Valley","q":"Which Chinon grower bottles both Les Grézeaux and La Croix Boissée?","a":"Bernard Baudry","options":["Bernard Baudry","Charles Joguet","Couly-Dutheil","Olga Raffault"],"why":"Bernard Baudry bottles both sites. La Croix Boissée is especially rich in limestone.","needs":[],"certified":true,"series":"loire","related":"loire-baudry","wineIds":[18]});
hard.push({"code":"hard-645","tier":2,"name":"Loire Valley","q":"I tried Cabernet Franc in Restigné and Benais. Which appellation do they share?","a":"Bourgueil","options":["Bourgueil","Chinon","Saumur-Champigny","Saint-Nicolas-de-Bourgueil"],"why":"Both villages are in the Bourgueil production area on the north side of the Loire. Saint-Nicolas has a separate appellation.","needs":[],"certified":true,"series":"loire","related":"loire-restigne","wineIds":[19]});
hard.push({"code":"hard-646","tier":2,"name":"Loire Valley","q":"Which estate in Restigné bottles the Bourgueils called Galichets and Busardières?","a":"Domaine de la Chevalerie","options":["Domaine de la Chevalerie","Domaine de la Butte","Domaine des Ouches","Domaine du Bel Air"],"why":"Domaine de la Chevalerie bottles several Bourgueil sites separately. Galichets comes from sandy clay soils.","needs":[],"certified":true,"series":"loire","related":"loire-restigne","wineIds":[19]});
hard.push({"code":"hard-647","tier":2,"name":"Marlborough","q":"How does Marlborough’s Awatere Valley generally compare with the Wairau plain?","a":"Cooler, drier and windier","options":["Cooler, drier and windier","Cooler, wetter and less windy","Warmer, wetter and windier","Warmer, drier and less windy"],"why":"The Awatere tends to be cooler, drier and windier. Higher sites and exposure to coastal winds can slow ripening.","needs":[],"certified":true,"series":"marlborough","related":"marlborough-subzone","wineIds":[15]});
hard.push({"code":"hard-648","tier":2,"name":"Marlborough","q":"We’re tasting in Omaka, Brancott and Waihopai. Which part of Marlborough includes all three?","a":"Southern Valleys","options":["Southern Valleys","Lower Wairau","Upper Awatere","Lower Awatere"],"why":"The Southern Valleys curve around the hills south of the Wairau plain. Their soils generally contain more clay than the plain.","needs":[],"certified":true,"series":"marlborough","related":"marlborough-subzone","wineIds":[15]});
hard.push({"code":"hard-649","tier":2,"name":"Marlborough","q":"What mountain range did we see north of the Wairau vineyards?","a":"Richmond Range","options":["Richmond Range","Kaikōura Ranges","Southern Alps","Tararua Range"],"why":"The Richmond Range runs along the north of the Wairau. Lower foothills frame its southern side.","needs":[],"certified":true,"series":"marlborough","related":"marlborough-ranges","wineIds":[15]});
hard.push({"code":"hard-650","tier":2,"name":"Tasting","q":"One Sauvignon Blanc smells of passion fruit, the other of green pepper. Which compounds fit, in order?","a":"Thiols then methoxypyrazines","options":["Thiols then methoxypyrazines","Methoxypyrazines then thiols","Terpenes then rotundone","Rotundone then terpenes"],"why":"Volatile thiols contribute tropical fruit aromas in Sauvignon. Methoxypyrazines can smell like green bell pepper.","needs":[],"certified":true,"series":"marlborough","related":"marlborough-aroma","wineIds":[15]});
hard.push({"code":"hard-651","tier":2,"name":"Marlborough","q":"How much Marlborough fruit must a Sauvignon Blanc contain to earn the AMW seal?","a":"100%","options":["100%","95%","90%","85%"],"why":"Appellation Marlborough Wine requires 100% local grapes. New Zealand’s usual minimum for a single regional claim is 85%.","needs":[],"certified":true,"series":"marlborough","related":"marlborough-amw","wineIds":[15]});
hard.push({"code":"hard-652","tier":2,"name":"Marlborough","q":"How far from Marlborough can a winery bottle its Sauvignon Blanc and still qualify for the AMW seal?","a":"Anywhere in New Zealand","options":["Anywhere in New Zealand","Only in Marlborough","Anywhere on the South Island","Anywhere in the world"],"why":"AMW requires bottling within New Zealand. The producer can use a bottling facility outside Marlborough as long as it’s in the country.","needs":[],"certified":true,"series":"marlborough","related":"marlborough-amw","wineIds":[15]});
hard.push({"code":"hard-653","tier":2,"name":"Tasting","q":"Cloudy Bay’s Te Koko tastes richer than my usual Marlborough Sauvignon. How is it fermented?","a":"Wild yeasts in oak barrels","options":["Wild yeasts in oak barrels","Cultured yeasts in steel tanks","Wild yeasts in concrete eggs","Cultured yeasts in clay amphorae"],"why":"Te Koko ferments in oak barrels with wild yeasts. That helps build a different texture from a quick, cool tank fermentation.","needs":[],"certified":true,"series":"marlborough","related":"marlborough-barrel","wineIds":[15]});
hard.push({"code":"hard-654","tier":2,"name":"Marlborough","q":"Who makes the Marlborough Sauvignon Blanc called Section 94?","a":"Dog Point","options":["Dog Point","Greywacke","Cloudy Bay","Saint Clair"],"why":"Dog Point makes Section 94 with extended time in older French oak. The producer also makes a separate Sauvignon Blanc bottling.","needs":[],"certified":true,"series":"marlborough","related":"marlborough-barrel","wineIds":[15]});
hard.push({"code":"hard-655","tier":2,"name":"Australian Shiraz","q":"Our Barossa Shiraz vines are 82 years old. What’s their highest grade under the Old Vine Charter?","a":"Survivor Vine","options":["Survivor Vine","Old Vine","Centenarian Vine","Ancestor Vine"],"why":"Survivor starts at 70 years. Old Vine starts at 35, while the next step up is Centenarian at 100.","needs":[],"certified":true,"series":"australia","related":"australia-charter","wineIds":[45]});
hard.push({"code":"hard-656","tier":2,"name":"Australian Shiraz","q":"How old must Shiraz vines be to qualify as Barossa Ancestor Vines?","a":"125 years","options":["125 years","100 years","120 years","150 years"],"why":"The oldest category begins at 125 years. The charter recognizes vine age separately from how long a wine spends in barrel.","needs":[],"certified":true,"series":"australia","related":"australia-charter","wineIds":[45]});
hard.push({"code":"hard-657","tier":2,"name":"Australian Shiraz","q":"Our Shiraz blends fruit from both regions in the Barossa Zone. Which two are they?","a":"Barossa Valley and Eden Valley","options":["Barossa Valley and Eden Valley","Barossa Valley and Clare Valley","Eden Valley and Adelaide Hills","Barossa Valley and McLaren Vale"],"why":"Barossa Valley and the higher Eden Valley share the larger Barossa geographical indication. Clare Valley belongs to a different zone.","needs":[],"certified":true,"series":"australia","related":"australia-zone","wineIds":[45]});
hard.push({"code":"hard-658","tier":2,"name":"Australian Shiraz","q":"Which region is home to Henschke’s Hill of Grace and Mount Edelstone vineyards?","a":"Eden Valley","options":["Eden Valley","Barossa Valley","Clare Valley","McLaren Vale"],"why":"Both are single vineyards in Eden Valley. The distinction matters because the broader Barossa name covers two regions.","needs":[],"certified":true,"series":"australia","related":"australia-henschke","wineIds":[45]});
hard.push({"code":"hard-659","tier":2,"name":"Tasting","q":"I barely taste any new oak in Penfolds St Henri Shiraz. What does it age in?","a":"Large seasoned oak vats","options":["Large seasoned oak vats","Small used French oak barrels","New American oak hogsheads","Concrete tanks with oak staves"],"why":"St Henri matures in large old wooden vats. Used wood and a low surface area relative to the wine’s volume keep fresh oak flavors subtle.","needs":[],"certified":true,"series":"australia","related":"australia-cellar","wineIds":[45]});
hard.push({"code":"hard-660","tier":2,"name":"Australian Shiraz","q":"Which region supplies the Shiraz for Penfolds Bin 128?","a":"Coonawarra","options":["Coonawarra","Clare Valley","Barossa Valley","McLaren Vale"],"why":"Bin 128 is the Coonawarra Shiraz. Penfolds uses French oak for the wine, including a mix of new and seasoned wood.","needs":[],"certified":true,"series":"australia","related":"australia-penfolds","wineIds":[45]});
hard.push({"code":"hard-661","tier":2,"name":"Australian Shiraz","q":"Which body of water helps moderate temperatures in McLaren Vale?","a":"Gulf St Vincent","options":["Gulf St Vincent","Spencer Gulf","Port Phillip Bay","Great Oyster Bay"],"why":"McLaren Vale lies between Gulf St Vincent and the Mount Lofty Ranges. Coastal air helps moderate summer heat.","needs":[],"certified":true,"series":"australia","related":"australia-gulf","wineIds":[45]});
hard.push({"code":"hard-662","tier":2,"name":"Australian Shiraz","q":"Which white grape does Torbreck blend with Shiraz in RunRig?","a":"Viognier","options":["Viognier","Marsanne","Roussanne","Semillon"],"why":"Torbreck blends a small amount of Viognier with old-vine Barossa Shiraz. It adds another layer of fragrance.","needs":[],"certified":true,"series":"australia","related":"australia-blend","wineIds":[45]});
hard.push({"code":"hard-663","tier":2,"name":"Australian Shiraz","q":"I’d like to taste Shiraz in both coastal subregions of Great Southern. Where should I go?","a":"Albany and Denmark","options":["Albany and Denmark","Denmark and Mount Barker","Albany and Frankland River","Mount Barker and Porongurup"],"why":"Albany and Denmark have the most direct ocean influence. The three other subregions lie farther inland.","needs":[],"certified":true,"series":"australia","related":"australia-great","wineIds":[46]});
hard.push({"code":"hard-664","tier":2,"name":"Australian Shiraz","q":"Which Western Australian region includes Mount Barker and Porongurup?","a":"Great Southern","options":["Great Southern","Margaret River","Geographe","Blackwood Valley"],"why":"Both are inland subregions of Great Southern. They share the region with Frankland River, Albany and Denmark.","needs":[],"certified":true,"series":"australia","related":"australia-great","wineIds":[46]});
hard.push({"code":"hard-665","tier":2,"name":"Australian Shiraz","q":"What does Frankland Estate mean by coffee rock at its Isolation Ridge vineyard?","a":"Ironstone gravel over clay","options":["Ironstone gravel over clay","Granite sand over clay","Weathered basalt over granite","Brown loam over limestone"],"why":"At Isolation Ridge the name refers to rusty ironstone gravel. Clay lies beneath that gravelly surface.","needs":[],"certified":true,"series":"australia","related":"australia-isolation","wineIds":[46]});
hard.push({"code":"hard-666","tier":2,"name":"Australian Shiraz","q":"Plantagenet’s 2021 Wyjup Shiraz came from Bouverie Vineyard. Where in Great Southern is that?","a":"Mount Barker","options":["Mount Barker","Frankland River","Denmark","Porongurup"],"why":"Plantagenet lists Bouverie as the source of the 2021 Wyjup Collection Shiraz, a Mount Barker bottling.","needs":[],"certified":true,"series":"australia","related":"australia-mount","wineIds":[46]});
hard.push({"code":"hard-667","tier":2,"name":"Australian Shiraz","q":"Which current carries warm water south past Margaret River?","a":"Leeuwin Current","options":["Leeuwin Current","East Australian Current","Benguela Current","Humboldt Current"],"why":"The Leeuwin flows south from tropical waters along Western Australia. It helps shape the region’s long maritime growing season.","needs":[],"certified":true,"series":"australia","related":"australia-current","wineIds":[46]});
hard.push({"code":"hard-668","tier":2,"name":"Australian Shiraz","q":"I’d like to taste Shiraz near Perth. Which wine region includes Swan Valley?","a":"Swan District","options":["Swan District","Perth Hills","Peel","Geographe"],"why":"Swan Valley has its own protected name as a subregion of the larger Swan District near Perth.","needs":[],"certified":true,"series":"australia","related":"australia-swan","wineIds":[46]});
hard.push({"code":"hard-669","tier":2,"name":"Australian Shiraz","q":"We tried a Victorian Shiraz from the red Cambrian soils near Mount Camel. Which region was that?","a":"Heathcote","options":["Heathcote","Grampians","Yarra Valley","Mornington Peninsula"],"why":"A strip of Cambrian rock follows the Mount Camel Range through Heathcote. The weathered red soils have become a signature of the region.","needs":[],"certified":true,"series":"australia","related":"australia-cambrian","wineIds":[47]});
hard.push({"code":"hard-670","tier":2,"name":"Tasting","q":"My Victorian Shiraz smells like freshly cracked pepper. Which compound gives it that scent?","a":"Rotundone","options":["Rotundone","Guaiacol","Linalool","Vanillin"],"why":"Rotundone contributes the distinctive black pepper aroma found in some Shiraz. Guaiacol tends toward smoke and linalool toward flowers.","needs":[],"certified":true,"series":"australia","related":"australia-pepper","wineIds":[47]});
hard.push({"code":"hard-671","tier":2,"name":"Australian Shiraz","q":"We’d like to visit Seppelt’s underground cellars, the Drives. Which Victorian town are they in?","a":"Great Western","options":["Great Western","Rutherglen","Yarra Glen","Bendigo"],"why":"The Drives are cellars beneath the Great Western winery in the Grampians. Seppelt has a long history of sparkling red wine there.","needs":[],"certified":true,"series":"australia","related":"australia-bubbles","wineIds":[47]});
hard.push({"code":"hard-672","tier":2,"name":"Australian Shiraz","q":"Which estate makes Shiraz from vines planted in 1860 at Nagambie Lakes?","a":"Tahbilk","options":["Tahbilk","Seppelt","Best’s Great Western","Yering Station"],"why":"Tahbilk bottles the surviving fruit as 1860 Vines Shiraz. The vineyard is part of the Nagambie Lakes region.","needs":[],"certified":true,"series":"australia","related":"australia-old","wineIds":[47]});
hard.push({"code":"hard-673","tier":2,"name":"Australian Shiraz","q":"What feature of the soil helped Tahbilk’s 1860 Shiraz vines survive phylloxera?","a":"A sandy subsoil","options":["A sandy subsoil","A dense clay layer","Exposed slate","Deep deposits of volcanic ash"],"why":"Phylloxera struggles in sandy conditions. A Victorian government viticulturist credited the sandy subsoil with helping these vines survive.","needs":[],"certified":true,"series":"australia","related":"australia-old","wineIds":[47]});
hard.push({"code":"hard-674","tier":2,"name":"Australian Shiraz","q":"An Australian Shiraz lists Heathcote as its only region. What share must come from there?","a":"85%","options":["85%","75%","80%","95%"],"why":"Australia requires at least 85% from a single named region. The percentage of Shiraz is a separate test.","needs":[],"certified":true,"series":"australia","related":"australia-region","wineIds":[45,46,47]});
hard.push({"code":"hard-675","tier":2,"name":"Argentina","q":"Our Torrontés Riojano reminds me of Muscat. Which two grapes are its parents?","a":"Muscat of Alexandria and Criolla Chica","options":["Muscat of Alexandria and Criolla Chica","Muscat Blanc à Petits Grains and Criolla Chica","Muscat of Alexandria and Pedro Giménez","Muscat Blanc à Petits Grains and Cereza"],"why":"DNA analysis links Torrontés Riojano to Muscat of Alexandria and Criolla Chica. The Muscat connection helps explain its perfume.","needs":[],"certified":true,"series":"argentina","related":"argentina-parentage","wineIds":[16,17]});
hard.push({"code":"hard-676","tier":2,"name":"Argentina","q":"How does Torrontés Riojano compare with Torrontés Sanjuanino in Argentina?","a":"More widely planted and more aromatic","options":["More widely planted and more aromatic","More widely planted but less aromatic","Less widely planted but more aromatic","Less widely planted and less aromatic"],"why":"Riojano is the most widely planted of Argentina’s three Torrontés varieties. Its floral aromas are usually more intense.","needs":[],"certified":true,"series":"argentina","related":"argentina-variety","wineIds":[16,17]});
hard.push({"code":"hard-677","tier":2,"name":"Argentina","q":"What does Mendocino mean when a grower calls a grape Torrontés Mendocino?","a":"A distinct grape variety","options":["A distinct grape variety","An origin restricted to Mendoza","A clone of Torrontés Riojano","A vineyard classification"],"why":"Mendocino identifies one of Argentina’s three Torrontés varieties. A vineyard in another province can grow it too.","needs":[],"certified":true,"series":"argentina","related":"argentina-variety","wineIds":[17]});
hard.push({"code":"hard-678","tier":2,"name":"Argentina","q":"Our Torrontés came from Cafayate. Which valley system is that part of?","a":"Valles Calchaquíes","options":["Valles Calchaquíes","Valle de Uco","Valle de Famatina","Valle de Tulum"],"why":"Cafayate is a major center of the high Calchaquí valleys. The system crosses provincial boundaries in northwest Argentina.","needs":[],"certified":true,"series":"argentina","related":"argentina-valleys","wineIds":[16]});
hard.push({"code":"hard-679","tier":2,"name":"Argentina","q":"Which estate makes an Old Vines Torrontés from a 1945 planting at Finca Las Mercedes?","a":"El Esteco","options":["El Esteco","Colomé","El Porvenir de Cafayate","San Pedro de Yacochuya"],"why":"El Esteco’s Old Vines range identifies historic plantings. Its Cafayate Torrontés comes from Las Mercedes.","needs":[],"certified":true,"series":"argentina","related":"argentina-vines","wineIds":[16]});
hard.push({"code":"hard-680","tier":2,"name":"Argentina","q":"Which Salta producer grows Torrontés at La Brava, about 1,700 meters above sea level?","a":"Bodega Colomé","options":["Bodega Colomé","El Esteco","El Porvenir de Cafayate","San Pedro de Yacochuya"],"why":"Colomé uses fruit from La Brava in the Calchaquí valleys for its high-elevation Torrontés.","needs":[],"certified":true,"series":"argentina","related":"argentina-colome","wineIds":[16]});
hard.push({"code":"hard-681","tier":2,"name":"Argentina","q":"What soil would I most likely see on the valley floor in Cafayate?","a":"Sandy soils mixed with gravel","options":["Sandy soils mixed with gravel","Dense clay over fine silt","Thin soils over exposed slate","Deep loess over solid chalk"],"why":"Much of the valley floor has loose sand and gravel carried down by water. This mixture allows water to drain readily.","needs":[],"certified":true,"series":"argentina","related":"argentina-soil","wineIds":[16]});
hard.push({"code":"hard-682","tier":2,"name":"Tasting","q":"What do the initials B.F. tell me about how Susana Balbo made this Torrontés?","a":"The juice fermented in barrels","options":["The juice fermented in barrels","The wine finished fermenting in bottle","The winery blended tank fermentations","The wine went into oak only after fermentation"],"why":"B.F. stands for Barrel Fermented. The 2020 wine fermented in oak and then aged there for four months. The initials refer to the first step.","needs":[],"certified":true,"series":"argentina","related":"argentina-oak","wineIds":[17]});
hard.push({"code":"hard-683","tier":2,"name":"Argentina","q":"I’d like to visit Paraje Altamira for a Malbec tasting. Which department is it in?","a":"San Carlos","options":["San Carlos","Tupungato","Tunuyán","Luján de Cuyo"],"why":"Paraje Altamira lies in San Carlos in the southern Uco Valley. Its soils vary markedly over short distances.","needs":[],"certified":true,"series":"argentina","related":"argentina-altamira","wineIds":[17,28]});
hard.push({"code":"hard-684","tier":2,"name":"Argentina","q":"Which river carried those large, smooth stones down to Paraje Altamira from the Andes?","a":"Tunuyán","options":["Tunuyán","Mendoza","Diamante","Atuel"],"why":"The Tunuyán carried rock and sand down from the Andes. Its old fan contains deposits ranging from fine sediment to boulders.","needs":[],"certified":true,"series":"argentina","related":"argentina-altamira","wineIds":[17,28]});
hard.push({"code":"hard-685","tier":2,"name":"Argentina","q":"Which part of Mendoza includes Tupungato, Tunuyán and San Carlos?","a":"Valle de Uco","options":["Valle de Uco","Primera Zona","Oasis Este","Oasis Sur"],"why":"The Uco Valley spans these three departments along the eastern foothills of the Andes.","needs":[],"certified":true,"series":"argentina","related":"argentina-uco","wineIds":[17,28]});
hard.push({"code":"hard-686","tier":2,"name":"Argentina","q":"Which two departments make up Mendoza’s traditional Primera Zona?","a":"Maipú and Luján de Cuyo","options":["Maipú and Luján de Cuyo","Maipú and San Carlos","Tunuyán and Tupungato","San Rafael and General Alvear"],"why":"Primera Zona is the traditional heartland around Maipú and Luján de Cuyo, close to the city of Mendoza.","needs":[],"certified":true,"series":"argentina","related":"argentina-primera","wineIds":[28]});
hard.push({"code":"hard-687","tier":2,"name":"Argentina","q":"Where is Catena’s Adrianna Vineyard, the source of Mundus Bacillus Terrae Malbec?","a":"Gualtallary","options":["Gualtallary","Agrelo","Las Compuertas","Paraje Altamira"],"why":"Adrianna is in Gualtallary in the Tupungato department of the Uco Valley. The named wine comes from a particular parcel.","needs":[],"certified":true,"series":"argentina","related":"argentina-catena","wineIds":[28]});
hard.push({"code":"hard-688","tier":2,"name":"Argentina","q":"Which French agronomist helped introduce Malbec to Mendoza in the 1850s?","a":"Michel Aimé Pouget","options":["Michel Aimé Pouget","Jules-Émile Planchon","Pierre Viala","Victor Pulliat"],"why":"Michel Aimé Pouget brought French vines to Mendoza to develop the teaching vineyard at its new agricultural school.","needs":[],"certified":true,"series":"argentina","related":"argentina-pouget","wineIds":[28]});
hard.push({"code":"hard-689","tier":2,"name":"Argentina","q":"Why does Argentina celebrate Malbec on April 17? What happened in Mendoza that day in 1853?","a":"A farming school was proposed","options":["A farming school was proposed","The school’s first class graduated","Mendoza held its first public wine exhibition","Officials completed the first vine census"],"why":"Mendoza’s legislature received the proposal on April 17. The school went on to train growers and experiment with European grape varieties.","needs":[],"certified":true,"series":"argentina","related":"argentina-pouget","wineIds":[28]});
hard.push({"code":"hard-690","tier":2,"name":"Oregon","q":"For Oregon’s Willamette Valley Pinot Noir, what are the minimum shares of Pinot and valley fruit?","a":"90% Pinot, 95% from the valley","options":["90% Pinot, 95% from the valley","95% Pinot, 90% from the valley","75% Pinot, 85% from the valley","85% Pinot, 95% from the valley"],"why":"Oregon’s Pinot Noir minimum is 90%. At least 95% of the grapes must come from the Willamette Valley, and the rest must also be Oregon-grown.","needs":[],"certified":true,"series":"oregon","related":"oregon-law","wineIds":[39]});
hard.push({"code":"hard-691","tier":2,"name":"Oregon","q":"Which rock weathered to form the red Jory soil in the Dundee Hills?","a":"Basalt","options":["Basalt","Sandstone","Granite","Shale"],"why":"Jory is a deeply weathered volcanic soil. Iron gives these soils of the Dundee Hills their distinctive red color.","needs":[],"certified":true,"series":"oregon","related":"oregon-jory","wineIds":[39]});
hard.push({"code":"hard-692","tier":2,"name":"Oregon","q":"What gap in the Coast Range lets cool afternoon winds into the Eola-Amity Hills?","a":"Van Duzer Corridor","options":["Van Duzer Corridor","Columbia Gorge","Petaluma Gap","Templeton Gap"],"why":"Pacific air passes through the Van Duzer Corridor. Temperatures in the Eola-Amity Hills can drop sharply late in the day.","needs":[],"certified":true,"series":"oregon","related":"oregon-wind","wineIds":[39]});
hard.push({"code":"hard-693","tier":2,"name":"Oregon","q":"Which small AVA in the Chehalem Mountains has unusually uniform marine sedimentary soils?","a":"Ribbon Ridge","options":["Ribbon Ridge","Dundee Hills","Laurelwood District","McMinnville"],"why":"Ribbon Ridge is an uplifted spur of marine sediments. Laurelwood District, also in the Chehalem Mountains, is known for its layer of loess.","needs":[],"certified":true,"series":"oregon","related":"oregon-sediment","wineIds":[39]});
hard.push({"code":"hard-694","tier":2,"name":"Oregon","q":"How did the loess over the basalt in Oregon’s Laurelwood District get there?","a":"Wind deposited fine silt","options":["Wind deposited fine silt","Floodwater deposited fine silt","A glacier left unsorted sediment","A shallow sea deposited fine mud"],"why":"Loess is silt carried and deposited by wind. In the Laurelwood District it lies over much older volcanic rock.","needs":[],"certified":true,"series":"oregon","related":"oregon-loess","wineIds":[39]});
hard.push({"code":"hard-695","tier":2,"name":"Oregon","q":"What spread fine sediment across the lower Willamette Valley near the end of the last ice age?","a":"Missoula Floods","options":["Missoula Floods","Columbia River basalt flows","An eruption of Mount Mazama","Uplift of the Coast Range"],"why":"Repeated outbursts from glacial Lake Missoula backed water into the valley. Fine sediment settled out as the floodwater slowed.","needs":[],"certified":true,"series":"oregon","related":"oregon-floods","wineIds":[39]});
hard.push({"code":"hard-696","tier":2,"name":"Oregon","q":"Who made the 1975 South Block Pinot Noir that put Oregon on the map at tastings in France?","a":"The Eyrie Vineyards","options":["The Eyrie Vineyards","Sokol Blosser","Ponzi Vineyards","Adelsheim"],"why":"David Lett’s Eyrie Pinot showed how well Oregon could compete with Burgundy. The South Block was a small planting in the Dundee Hills.","needs":[],"certified":true,"series":"oregon","related":"oregon-history","wineIds":[39]});
hard.push({"code":"hard-697","tier":2,"name":"Oregon","q":"We’d like Pinot from the original Beaux Frères vineyard near Newberg. Which AVA is it in?","a":"Ribbon Ridge","options":["Ribbon Ridge","Laurelwood District","Yamhill-Carlton","Dundee Hills"],"why":"The original Beaux Frères property sits on Ribbon Ridge. Planting there began in 1988.","needs":[],"certified":true,"series":"oregon","related":"oregon-ridge","wineIds":[39]});
hard.push({"code":"hard-698","tier":2,"name":"Oregon","q":"Which of these Oregon Pinot Noir appellations is inside the Willamette Valley?","a":"Mount Pisgah, Polk County, Oregon","options":["Mount Pisgah, Polk County, Oregon","Elkton Oregon","Red Hill Douglas County, Oregon","The Rocks District of Milton-Freewater"],"why":"Mount Pisgah, Polk County, Oregon is near Dallas in the Willamette Valley. The other choices are in southern Oregon or the Walla Walla Valley.","needs":[],"certified":true,"series":"oregon","related":"oregon-hill","wineIds":[39]});
hard.push({"code":"hard-699","tier":2,"name":"Napa Valley","q":"Who made the Chateau Montelena Chardonnay that won in Paris in 1976?","a":"Mike Grgich","options":["Mike Grgich","Warren Winiarski","André Tchelistcheff","Robert Mondavi"],"why":"Grgich made the winning Chardonnay. Winiarski founded the winery that won the red flight at the same tasting in 1976.","needs":[],"certified":true,"series":"napa-fine","related":"napa-fine-paris","wineIds":[4]});
hard.push({"code":"hard-700","tier":2,"name":"Napa Valley","q":"The two California winners at the 1976 Judgment of Paris came from the same vintage. Which one?","a":"1973","options":["1973","1972","1974","1975"],"why":"Both the Château Montelena Chardonnay and the Stag’s Leap Wine Cellars Cabernet came from the 1973 harvest.","needs":[],"certified":true,"series":"napa-fine","related":"napa-fine-paris","wineIds":[4,22]});
hard.push({"code":"hard-701","tier":2,"name":"Tasting","q":"Between Far Niente’s Napa Chardonnay and Cabernet, which undergoes malolactic fermentation?","a":"The Cabernet only","options":["The Cabernet only","The Chardonnay only","Both wines","Neither wine"],"why":"The Cabernet goes through malolactic fermentation. Far Niente preserves the Chardonnay’s bright acidity by skipping that step.","needs":[],"certified":true,"series":"napa-fine","related":"napa-fine-acidity","wineIds":[4]});
hard.push({"code":"hard-702","tier":2,"name":"Napa Valley","q":"Which cool corner of Napa supplies some of the fruit for Far Niente’s Chardonnay?","a":"Coombsville","options":["Coombsville","Calistoga","Howell Mountain","Diamond Mountain District"],"why":"Coombsville is near the southern end of Napa Valley. Far Niente values its cooler conditions for Chardonnay.","needs":[],"certified":true,"series":"napa-fine","related":"napa-fine-place","wineIds":[4]});
hard.push({"code":"hard-703","tier":2,"name":"Napa Valley","q":"Our Carneros Chardonnay says HdV. Which two families formed that partnership?","a":"Hyde and de Villaine","options":["Hyde and de Villaine","Hyde and Drouhin","Hudson and de Villaine","Hudson and Drouhin"],"why":"The Hyde family of Napa and the de Villaine family of Burgundy created HdV. Hyde Vineyard supplies the flagship Chardonnay.","needs":[],"certified":true,"series":"napa-fine","related":"napa-fine-hyde","wineIds":[4]});
hard.push({"code":"hard-704","tier":2,"name":"Napa Valley","q":"Which mountain do we drive up to visit Mayacamas Vineyards in Napa?","a":"Mount Veeder","options":["Mount Veeder","Howell Mountain","Diamond Mountain","Atlas Peak"],"why":"Mayacamas Vineyards sits high on Mount Veeder. The wider Mayacamas range includes several other winegrowing districts.","needs":[],"certified":true,"series":"napa-fine","related":"napa-fine-veeder","wineIds":[4,22]});
hard.push({"code":"hard-705","tier":2,"name":"Napa Valley","q":"Which Stag’s Leap Wine Cellars Cabernet won the 1976 Paris tasting?","a":"S.L.V.","options":["S.L.V.","FAY","CASK 23","ARTEMIS"],"why":"The 1973 S.L.V. won the tasting. The first vintage of CASK 23 came a year later in 1974.","needs":[],"certified":true,"series":"napa-fine","related":"napa-fine-paris","wineIds":[22]});
hard.push({"code":"hard-706","tier":2,"name":"Napa Valley","q":"Which grower sold his namesake vineyard to Stag’s Leap Wine Cellars in 1986?","a":"Nathan Fay","options":["Nathan Fay","Warren Winiarski","John Shafer","Robert Mondavi"],"why":"Nathan Fay’s vineyard was an early source of inspiration for Warren Winiarski, who later bought the property.","needs":[],"certified":true,"series":"napa-fine","related":"napa-fine-stags","wineIds":[22]});
hard.push({"code":"hard-707","tier":2,"name":"Napa Valley","q":"I loved Shafer’s Hillside Select. Which Napa district are those vines in?","a":"Stags Leap District","options":["Stags Leap District","Oakville","Rutherford","Diamond Mountain District"],"why":"Shafer selects the wine from hillside blocks in Stags Leap District. The district name covers many vineyards beyond one estate.","needs":[],"certified":true,"series":"napa-fine","related":"napa-fine-stags","wineIds":[22]});
hard.push({"code":"hard-708","tier":2,"name":"Napa Valley","q":"Why does the Howell Mountain appellation start about 1,400 feet above sea level?","a":"That’s about where the valley fog tops out","options":["That’s about where the valley fog tops out","The county line follows that contour","The valley’s alluvial fans end there","Volcanic soils first appear at that height"],"why":"Above the usual fog layer, the vines can receive morning sun while the valley floor is still covered.","needs":[],"certified":true,"series":"napa-fine","related":"napa-fine-fog","wineIds":[22]});
hard.push({"code":"hard-709","tier":2,"name":"Napa Valley","q":"Which Napa town is closest to Robert Mondavi’s To Kalon Vineyard?","a":"Oakville","options":["Oakville","Rutherford","Yountville","St. Helena"],"why":"To Kalon lies along the western side of Oakville. Several estates have holdings in the historic vineyard area.","needs":[],"certified":true,"series":"napa-fine","related":"napa-fine-oakville","wineIds":[22]});
hard.push({"code":"hard-710","tier":2,"name":"Napa Valley","q":"How did the alluvial fans below Rutherford’s hills form?","a":"Streams dropped rock and silt as they slowed","options":["Streams dropped rock and silt as they slowed","Wind deposited layers of fine silt","Lava flowed down and cooled in sheets","Tides left marine sediment along the hills"],"why":"Streams descending the Mayacamas slowed and spread sediment as they reached the valley. The deposits form broad fans.","needs":[],"certified":true,"series":"napa-fine","related":"napa-fine-fan","wineIds":[22]});
hard.push({"code":"hard-711","tier":2,"name":"Napa Valley","q":"What often keeps vines from rooting deeply in the clay soils of Carneros?","a":"A hard layer of compressed clay","options":["A hard layer of compressed clay","A continuous shelf of limestone","A dense layer of volcanic tuff","A sheet of solid granite"],"why":"In much of Carneros, compacted clay forms a hardpan below the topsoil. Roots can have trouble penetrating it.","needs":[],"certified":true,"series":"napa-fine","related":"napa-fine-border","wineIds":[36,4]});
hard.push({"code":"hard-712","tier":2,"name":"Napa Valley","q":"Why can groundwater near San Pablo Bay be a problem for growers in Carneros?","a":"Too much dissolved salt","options":["Too much dissolved salt","Excessive acidity","A shortage of calcium","Too much dissolved iron"],"why":"The Carneros Wine Alliance flags salty groundwater as a problem for vines close to the bay. Conditions vary across the appellation.","needs":[],"certified":true,"series":"napa-fine","related":"napa-fine-soil","wineIds":[36]});
hard.push({"code":"hard-713","tier":2,"name":"Napa Valley","q":"Which Champagne family founded Domaine Carneros in 1987?","a":"Taittinger","options":["Taittinger","Bollinger","Roederer","Perrier-Jouët"],"why":"Claude Taittinger chose Carneros for a California sparkling wine estate. The domaine also bottles still Pinot Noir.","needs":[],"certified":true,"series":"napa-fine","related":"napa-fine-bubbles","wineIds":[36]});
hard.push({"code":"hard-714","tier":2,"name":"Napa Valley","q":"The vineyard notes for our Carneros Pinot mention Swan. What does that refer to?","a":"A selection of Pinot vines","options":["A selection of Pinot vines","A vineyard soil series","A barrel maker’s toast level","A fermentation yeast strain"],"why":"Swan refers to a particular selection of Pinot Noir. A producer may blend it with other selections to build the finished wine.","needs":[],"certified":true,"series":"napa-fine","related":"napa-fine-clones","wineIds":[36]});
hard.push({"code":"hard-715","tier":2,"name":"Napa Valley","q":"Which Napa town is closest to Duckhorn’s Three Palms Vineyard?","a":"Calistoga","options":["Calistoga","Rutherford","Oakville","Yountville"],"why":"Three Palms sits near Calistoga on a stony alluvial fan. It’s a warm site for Merlot.","needs":[],"certified":true,"series":"napa-fine","related":"napa-red-palms","wineIds":[31]});
hard.push({"code":"hard-716","tier":2,"name":"Napa Valley","q":"I picture Merlot growing on clay. What would I see at Duckhorn’s Three Palms instead?","a":"Stones deposited on an alluvial fan","options":["Stones deposited on an alluvial fan","Fine silt deposited in an ancient lake","A dense layer of compacted clay","Windblown sand over volcanic ash"],"why":"Running water built a fan of rocky debris here. This famous Napa Merlot comes from an unusually stony vineyard.","needs":[],"certified":true,"series":"napa-fine","related":"napa-red-palms","wineIds":[31]});
hard.push({"code":"hard-717","tier":2,"name":"Napa Valley","q":"Which part of Bordeaux inspired Dan Duckhorn to bottle a varietal Merlot?","a":"Pomerol and Saint-Émilion","options":["Pomerol and Saint-Émilion","Pauillac and Saint-Julien","Margaux and Saint-Estèphe","Pessac-Léognan and Sauternes"],"why":"Duckhorn admired the Merlot-led reds of Bordeaux’s Right Bank. Three Palms Merlot was part of his inaugural 1978 harvest.","needs":[],"certified":true,"series":"napa-fine","related":"napa-red-founder","wineIds":[31]});
hard.push({"code":"hard-718","tier":2,"name":"Napa Valley","q":"We tried a 2023 Merlot from Bosché Vineyard in Rutherford. Who bottled it?","a":"Freemark Abbey","options":["Freemark Abbey","Duckhorn Vineyards","Shafer Vineyards","Pride Mountain Vineyards"],"why":"Freemark Abbey bottles wine from the Bosché vineyard on the Rutherford bench. The estate is also known for Cabernet from the same site.","needs":[],"certified":true,"series":"napa-fine","related":"napa-red-bosche","wineIds":[31]});
hard.push({"code":"hard-719","tier":2,"name":"Napa Valley","q":"Which two grape varieties are Merlot’s parents?","a":"Cabernet Franc & Magdeleine Noire des Charentes","options":["Cabernet Franc & Magdeleine Noire des Charentes","Cabernet Franc & Sauvignon Blanc","Petit Verdot & Magdeleine Noire des Charentes","Petit Verdot & Sauvignon Blanc"],"why":"Cabernet Franc is the shared parent. Merlot’s other parent is Magdeleine Noire des Charentes, while Cabernet Sauvignon’s is Sauvignon Blanc.","needs":[],"certified":true,"series":"napa-fine","related":"napa-red-parents","wineIds":[31]});
hard.push({"code":"hard-720","tier":2,"name":"Napa Valley","q":"Which grape does Truchard blend into its Carneros Merlot for a softer, more fragrant wine?","a":"Cabernet Franc","options":["Cabernet Franc","Cabernet Sauvignon","Malbec","Petit Verdot"],"why":"Truchard says it blends about a quarter Cabernet Franc into its Merlot. The winery looks to Bordeaux’s Right Bank for inspiration.","needs":[],"certified":true,"series":"napa-fine","related":"napa-red-clay","wineIds":[31]});
hard.push({"code":"hard-721","tier":2,"name":"Napa Valley","q":"How did the Biale family come up with the name Black Chicken for its Zinfandel?","a":"It was a code for wine on a shared phone line","options":["It was a code for wine on a shared phone line","It was a vineyard’s original name","It referred to a rooster on a family crest","It described the dark color of the berries"],"why":"Aldo Biale sold produce and used the phrase to take discreet orders for homemade wine on the party line.","needs":[],"certified":true,"series":"napa-fine","related":"napa-red-black","wineIds":[50]});
hard.push({"code":"hard-722","tier":2,"name":"Napa Valley","q":"Which Napa district is home to Aldo Biale’s original Zinfandel vineyard?","a":"Oak Knoll District","options":["Oak Knoll District","Stags Leap District","Spring Mountain District","Diamond Mountain District"],"why":"Aldo’s Vineyard is in Oak Knoll District. The family still farms Zinfandel vines planted there in 1937.","needs":[],"certified":true,"series":"napa-fine","related":"napa-red-black","wineIds":[50]});
hard.push({"code":"hard-723","tier":2,"name":"Napa Valley","q":"Which Napa district is home to the 1905 planting at Biale’s R.W. Moore Vineyard?","a":"Coombsville","options":["Coombsville","Rutherford","Oakville","Chiles Valley District"],"why":"R.W. Moore is a historic Coombsville planting. Its age is a reminder that Napa’s southern vineyards have long grown red varieties beyond Pinot.","needs":[],"certified":true,"series":"napa-fine","related":"napa-red-moore","wineIds":[50]});
hard.push({"code":"hard-724","tier":2,"name":"Napa Valley","q":"Our Turley Zinfandel came from Hayne Vineyard. Which Napa town is it near?","a":"St. Helena","options":["St. Helena","Napa","Yountville","Calistoga"],"why":"Hayne lies on the west side of St. Helena. Its head-trained Zinfandel vines include plantings from 1902 and 1903.","needs":[],"certified":true,"series":"napa-fine","related":"napa-red-hayne","wineIds":[50]});
hard.push({"code":"hard-725","tier":2,"name":"Napa Valley","q":"Where in Napa would we find Storybook Mountain’s old Zinfandel vines?","a":"Eastern slopes of the Mayacamas","options":["Eastern slopes of the Mayacamas","Western slopes of the Vaca Mountains","Western bench of Rutherford","Rolling hills of Carneros"],"why":"Storybook Mountain lies at the north end of Napa on an east-facing Mayacamas slope near Calistoga.","needs":[],"certified":true,"series":"napa-fine","related":"napa-red-story","wineIds":[50]});
hard.push({"code":"hard-726","tier":2,"name":"Napa Valley","q":"Which Croatian grape is the same variety as our Napa Zinfandel?","a":"Tribidrag","options":["Tribidrag","Plavac Mali","Babić","Teran"],"why":"Tribidrag and Crljenak Kaštelanski are Croatian names for the variety known as Zinfandel in California and Primitivo in Italy.","needs":[],"certified":true,"series":"napa-fine","related":"napa-red-dna","wineIds":[50]});
hard.push({"code":"hard-727","tier":2,"name":"Napa Valley","q":"When a Napa wine names one vineyard as its source, what share must come from there?","a":"95%","options":["95%","80%","85%","100%"],"why":"A vineyard designation requires at least 95% from that named vineyard. The usual federal minimum for a larger AVA is 85%.","needs":[],"certified":true,"series":"napa-fine","related":"napa-red-vineyard","wineIds":[31,50]});
hard.push({"code":"hard-728","tier":2,"name":"Sonoma County","q":"We’re ordering Jordan Chardonnay, then Cabernet. Which Sonoma valleys will we see on the labels?","a":"Russian River then Alexander","options":["Russian River then Alexander","Alexander then Russian River","Dry Creek then Bennett","Bennett then Dry Creek"],"why":"Jordan’s Chardonnay bears the Russian River Valley name. Its Cabernet Sauvignon carries Alexander Valley.","needs":[],"certified":true,"series":"sonoma","related":"sonoma-jordan","wineIds":[5,23]});
hard.push({"code":"hard-729","tier":2,"name":"Sonoma County","q":"Which Sonoma family grew some of the fruit for Montelena’s winning 1973 Chardonnay?","a":"Bacigalupi","options":["Bacigalupi","Rochioli","Dutton","Martinelli"],"why":"The Bacigalupis supplied Chardonnay from the Russian River Valley for the wine that won the Paris tasting.","needs":[],"certified":true,"series":"sonoma","related":"napa-fine-paris","wineIds":[5]});
hard.push({"code":"hard-730","tier":2,"name":"Sonoma County","q":"Where did the Bacigalupis source cuttings for their first Russian River Chardonnay vines?","a":"Wente in Livermore","options":["Wente in Livermore","Hanzell in Sonoma Valley","Stony Hill on Spring Mountain","Chalone in Monterey County"],"why":"The family obtained cuttings from Wente in Livermore. Wente selections became a major source of Chardonnay vines in California.","needs":[],"certified":true,"series":"sonoma","related":"sonoma-paris","wineIds":[5]});
hard.push({"code":"hard-731","tier":2,"name":"Sonoma County","q":"I thought Chalk Hill meant limestone. What actually makes the district’s soils so pale?","a":"Light volcanic ash and tuff","options":["Light volcanic ash and tuff","Marine chalk and oyster shells","White granite sand","Windblown quartz dust"],"why":"The light material that inspired the name is volcanic tuff. True chalk is a type of limestone.","needs":[],"certified":true,"series":"sonoma","related":"sonoma-ash","wineIds":[5]});
hard.push({"code":"hard-732","tier":2,"name":"Sonoma County","q":"Which Sonoma winery did James Zellerbach start with three acres each of Chardonnay and Pinot Noir?","a":"Hanzell","options":["Hanzell","Kistler","Williams Selyem","Flowers"],"why":"Zellerbach established Hanzell above Sonoma Valley. Both varieties have been part of the estate since those first plantings.","needs":[],"certified":true,"series":"sonoma","related":"sonoma-history","wineIds":[5,37]});
hard.push({"code":"hard-733","tier":2,"name":"Sonoma County","q":"Which foggy part of the Russian River Valley is known for sandy Goldridge soils?","a":"Green Valley","options":["Green Valley","Bennett Valley","Chalk Hill","Dry Creek Valley"],"why":"Green Valley of Russian River Valley has a strong marine influence. Goldridge is a fine sandy soil found in many vineyards there.","needs":[],"certified":true,"series":"sonoma","related":"sonoma-green","wineIds":[5,37]});
hard.push({"code":"hard-734","tier":2,"name":"Sonoma County","q":"Our Pinot came from the Petaluma Gap. Which two counties does that AVA span?","a":"Sonoma and Marin","options":["Sonoma and Marin","Sonoma and Napa","Sonoma and Mendocino","Marin and San Mateo"],"why":"The gap channels Pacific wind across southern Sonoma and northern Marin. The AVA follows that influence across the county line.","needs":[],"certified":true,"series":"sonoma","related":"sonoma-gap","wineIds":[37,5]});
hard.push({"code":"hard-735","tier":2,"name":"Sonoma County","q":"Which way does the afternoon breeze blow through the Petaluma Gap?","a":"From the Pacific toward San Pablo Bay","options":["From the Pacific toward San Pablo Bay","From San Pablo Bay toward the Pacific","From the Pacific up the Russian River","From San Pablo Bay up the Napa Valley"],"why":"A low opening in the coast range funnels air east toward San Pablo Bay. Wind exposure is a defining feature of the vineyards.","needs":[],"certified":true,"series":"sonoma","related":"sonoma-gap","wineIds":[37]});
hard.push({"code":"hard-736","tier":2,"name":"Sonoma County","q":"How do vineyards at Fort Ross-Seaview get enough sun to ripen Pinot so close to the coast?","a":"The ridge tops rise above the fog","options":["The ridge tops rise above the fog","Offshore winds clear the coast each morning","The vines sit in a sheltered inland valley","A western ridge blocks the fog"],"why":"The vines grow on elevated coastal ridges. They can receive direct light above the fog while the ocean keeps the area cool.","needs":[],"certified":true,"series":"sonoma","related":"sonoma-ridge","wineIds":[37]});
hard.push({"code":"hard-737","tier":2,"name":"Sonoma County","q":"Who planted the Pinot vineyard near Fort Ross in 1980 that later supplied Williams Selyem?","a":"David Hirsch","options":["David Hirsch","Burt Williams","Joe Rochioli","Joseph Swan"],"why":"David Hirsch planted on the rugged coastal ridges. Hirsch Vineyard became a source of fruit for several prominent Pinot producers.","needs":[],"certified":true,"series":"sonoma","related":"sonoma-hirsch","wineIds":[37]});
hard.push({"code":"hard-738","tier":2,"name":"Sonoma County","q":"Which river did we follow through Alexander Valley from Cloverdale to Healdsburg?","a":"Russian River","options":["Russian River","Eel River","Napa River","Navarro River"],"why":"The Russian River flows through warm Alexander Valley before turning toward the cooler vineyards near Healdsburg and beyond.","needs":[],"certified":true,"series":"sonoma","related":"sonoma-river","wineIds":[23]});
hard.push({"code":"hard-739","tier":2,"name":"Sonoma County","q":"I’d like a hillside Cabernet from the Mayacamas above the town of Sonoma. Which AVA fits?","a":"Moon Mountain District","options":["Moon Mountain District","Sonoma Mountain","Knights Valley","Spring Mountain District"],"why":"Moon Mountain District rises on the east side of Sonoma Valley in the Mayacamas. Sonoma Mountain is across the valley to the west.","needs":[],"certified":true,"series":"sonoma","related":"sonoma-mountain","wineIds":[23]});
hard.push({"code":"hard-740","tier":2,"name":"Sonoma County","q":"Who bottles Cabernet from Alexander Mountain Estate above Alexander Valley?","a":"Stonestreet","options":["Stonestreet","Jordan","Silver Oak","Chalk Hill"],"why":"Stonestreet farms at a wide range of elevations above Alexander Valley. The blocks can ripen at different times as a result.","needs":[],"certified":true,"series":"sonoma","related":"sonoma-stonestreet","wineIds":[23]});
hard.push({"code":"hard-741","tier":2,"name":"Sonoma County","q":"Which Bordeaux appellation inspired Vérité’s Cabernet Sauvignon blend La Joie?","a":"Pauillac","options":["Pauillac","Saint-Émilion","Pomerol","Margaux"],"why":"Vérité looks to the Cabernet-led wines of Pauillac for La Joie. The estate blends fruit from hillside vineyards along the Mayacamas.","needs":[],"certified":true,"series":"sonoma","related":"sonoma-verite","wineIds":[23,32]});
hard.push({"code":"hard-742","tier":2,"name":"Sonoma County","q":"I’d like Vérité’s Merlot blend followed by its Cabernet Franc blend. Which two wines should I order?","a":"La Muse then Le Désir","options":["La Muse then Le Désir","Le Désir then La Muse","La Joie then Le Désir","La Muse then La Joie"],"why":"La Muse leads with Merlot. Cabernet Franc shapes Le Désir, while Cabernet Sauvignon leads La Joie.","needs":[],"certified":true,"series":"sonoma","related":"sonoma-verite","wineIds":[32]});
hard.push({"code":"hard-743","tier":2,"name":"Sonoma County","q":"What does Vérité mean when it talks about micro-crus in its vineyards?","a":"Small vineyard sections farmed individually","options":["Small vineyard sections farmed individually","Individual barrels chosen for a reserve blend","Separate estates with a shared vineyard name","Vineyards with an official classification"],"why":"Seillan divides vineyards into small units with distinct growing conditions. He uses those lots to build the estate’s blends.","needs":[],"certified":true,"series":"sonoma","related":"sonoma-verite","wineIds":[32,23]});
hard.push({"code":"hard-744","tier":2,"name":"Sonoma County","q":"My Matanzas Creek Merlot says Jackson Park Vineyard. Which Sonoma AVA is that in?","a":"Bennett Valley","options":["Bennett Valley","Dry Creek Valley","Knights Valley","Chalk Hill"],"why":"Jackson Park is a Bennett Valley source for Matanzas Creek. Merlot was one of the varieties that brought this small valley early recognition.","needs":[],"certified":true,"series":"sonoma","related":"sonoma-bennett","wineIds":[32]});
hard.push({"code":"hard-745","tier":2,"name":"Sonoma County","q":"Who makes Merlot at Summit Ranch on the Napa–Sonoma county line?","a":"Pride Mountain Vineyards","options":["Pride Mountain Vineyards","Duckhorn Vineyards","Matanzas Creek","Château St. Jean"],"why":"Pride Mountain sits astride the county line high in the Mayacamas. Wine from this property can draw fruit from both counties.","needs":[],"certified":true,"series":"sonoma","related":"sonoma-pride","wineIds":[32]});
hard.push({"code":"hard-746","tier":2,"name":"Sonoma County","q":"If Napa and Sonoma counties both appear as the appellation on a Merlot, what else must the label show?","a":"How much of the wine came from each county","options":["How much of the wine came from each county","Which grape varieties came from each county","Which winery grew the grapes in each county","The vineyard names in both counties"],"why":"The label must give each county’s share when the counties form the appellation. One AVA crossing a county line is a different case.","needs":[],"certified":true,"series":"sonoma","related":"sonoma-pride","wineIds":[32]});
hard.push({"code":"hard-747","tier":2,"name":"Sonoma County","q":"Which valleys are Ridge’s Geyserville and Lytton Springs in, respectively?","a":"Alexander then Dry Creek","options":["Alexander then Dry Creek","Dry Creek then Alexander","Russian River then Sonoma","Sonoma then Russian River"],"why":"Geyserville comes from Alexander Valley. Lytton Springs is across the hills in Dry Creek Valley.","needs":[],"certified":true,"series":"sonoma","related":"sonoma-ridgezin","wineIds":[51]});
hard.push({"code":"hard-748","tier":2,"name":"Sonoma County","q":"What would I see in the vineyard that makes Ridge’s Lytton Springs a field blend?","a":"Several varieties grow together in one block","options":["Several varieties grow together in one block","The same grape grows on different rootstocks","One variety comes from several growers","The winery blends fruit from different valleys"],"why":"Zinfandel grows among Petite Sirah, Carignane and other varieties. Ridge picks and ferments the different grapes from a mixed block together.","needs":[],"certified":true,"series":"sonoma","related":"sonoma-ridgezin","wineIds":[51]});
hard.push({"code":"hard-749","tier":2,"name":"Sonoma County","q":"Which AVA overlooks Lake Sonoma and starts at roughly 800 feet?","a":"Rockpile","options":["Rockpile","Dry Creek Valley","Alexander Valley","Knights Valley"],"why":"Rockpile’s higher vineyards rise above much of the fog near the lake. Zinfandel is one of the area’s signature reds.","needs":[],"certified":true,"series":"sonoma","related":"sonoma-rockpile","wineIds":[51]});
hard.push({"code":"hard-750","tier":2,"name":"Sonoma County","q":"Which family planted the Home Ranch Zinfandel vineyard in Alexander Valley in 1895?","a":"Seghesio","options":["Seghesio","Biale","Bacigalupi","Sangiacomo"],"why":"Seghesio’s founders planted the original Home Ranch vines in Alexander Valley. The family still bottles a vineyard-designated Zinfandel.","needs":[],"certified":true,"series":"sonoma","related":"sonoma-home","wineIds":[51]});
hard.push({"code":"hard-751","tier":2,"name":"Sonoma County","q":"Who replanted Sonoma’s Bedrock Vineyard in 1888?","a":"George Hearst","options":["George Hearst","Agoston Haraszthy","Charles Krug","Gustave Niebaum"],"why":"Senator George Hearst replanted the property. The old mixed vineyard is now at the heart of Bedrock Wine Co.’s work.","needs":[],"certified":true,"series":"sonoma","related":"sonoma-bedrock","wineIds":[51]});
hard.push({"code":"hard-752","tier":2,"name":"Sonoma County","q":"Why does a wine labeled Dry Creek Valley also say Sonoma County?","a":"California requires both names on the label","options":["California requires both names on the label","The grapes came from two different Sonoma AVAs","The wine was bottled outside Dry Creek Valley","The fruit came from a single Sonoma estate"],"why":"California’s rule for smaller AVAs entirely in Sonoma County requires the county name to appear too. That’s called conjunctive labeling.","needs":[],"certified":true,"series":"sonoma","related":"sonoma-county","wineIds":[5,23,32,37,51]});
hard.push({"code":"hard-753","tier":2,"name":"Central Coast","q":"How many smaller districts did Paso Robles gain in 2014?","a":"11","options":["11","7","9","13"],"why":"Eleven districts gained recognition together. They let producers give more precise origins for a Paso Robles Cabernet.","needs":[],"certified":true,"series":"central-coast","related":"central-coast-districts","wineIds":[24]});
hard.push({"code":"hard-754","tier":2,"name":"Central Coast","q":"Which pair of Cabernet growing areas are both inside Paso Robles?","a":"Creston and El Pomar","options":["Creston and El Pomar","El Pomar and Edna Valley","Adelaida and Arroyo Grande Valley","Creston and Santa Lucia Highlands"],"why":"Creston and El Pomar are districts inside Paso Robles. The other valleys and highlands are separate Central Coast areas.","needs":[],"certified":true,"series":"central-coast","related":"central-coast-districts","wineIds":[24]});
hard.push({"code":"hard-755","tier":2,"name":"Central Coast","q":"I loved DAOU’s Soul of a Lion. Which part of Paso Robles is the mountain estate in?","a":"Adelaida District","options":["Adelaida District","Paso Robles Estrella District","San Miguel District","Creston District"],"why":"DAOU Mountain is in the Adelaida District west of town. Soul of a Lion is one of its flagship Cabernet bottlings.","needs":[],"certified":true,"series":"central-coast","related":"central-coast-adelaida","wineIds":[24]});
hard.push({"code":"hard-756","tier":2,"name":"Central Coast","q":"What gap funnels cool ocean air into the vineyards southwest of Paso Robles?","a":"Templeton Gap","options":["Templeton Gap","Petaluma Gap","Van Duzer Corridor","San Gorgonio Pass"],"why":"Templeton Gap lets marine air through the Santa Lucia range. That cooling is especially important late in the day.","needs":[],"certified":true,"series":"central-coast","related":"central-coast-gap","wineIds":[24]});
hard.push({"code":"hard-757","tier":2,"name":"Central Coast","q":"Which mountains shelter most of Paso Robles from the Pacific?","a":"Santa Lucia Mountains","options":["Santa Lucia Mountains","Santa Cruz Mountains","Gavilan Range","Mayacamas Mountains"],"why":"The Santa Lucias lie to the west. Low passes let more ocean air into some districts than others.","needs":[],"certified":true,"series":"central-coast","related":"central-coast-gap","wineIds":[24]});
hard.push({"code":"hard-758","tier":2,"name":"Central Coast","q":"The winemaker called his Paso Robles vineyard calcareous. What’s abundant in the soil?","a":"Calcium carbonate","options":["Calcium carbonate","Iron oxide","Magnesium sulfate","Silica crystals"],"why":"Calcareous soils contain calcium carbonate. In Paso, carbonate-rich material can occur in several kinds of underlying rock.","needs":[],"certified":true,"series":"central-coast","related":"central-coast-soil","wineIds":[24]});
hard.push({"code":"hard-759","tier":2,"name":"Central Coast","q":"Besides Cabernet Sauvignon, which two grapes went into JUSTIN’s 2021 Isosceles?","a":"Cabernet Franc and Merlot","options":["Cabernet Franc and Merlot","Malbec and Petit Verdot","Merlot and Petit Verdot","Cabernet Franc and Malbec"],"why":"Cabernet Sauvignon makes up 86% of the 2021. Cabernet Franc and Merlot each account for 7%.","needs":[],"certified":true,"series":"central-coast","related":"central-coast-blend","wineIds":[24]});
hard.push({"code":"hard-760","tier":2,"name":"Central Coast","q":"My Pinot says Sta. Rita Hills. Which larger Santa Barbara appellation contains it?","a":"Santa Ynez Valley","options":["Santa Ynez Valley","Santa Maria Valley","Happy Canyon of Santa Barbara","Ballard Canyon"],"why":"Sta. Rita Hills occupies the cooler western reach of the Santa Ynez Valley between Buellton and Lompoc.","needs":[],"certified":true,"series":"central-coast","related":"central-coast-sta","wineIds":[6,38]});
hard.push({"code":"hard-761","tier":2,"name":"Central Coast","q":"Which pale soil in the Sta. Rita Hills formed from microscopic algae?","a":"Diatomaceous earth","options":["Diatomaceous earth","Volcanic tuff","Decomposed granite","Windblown loess"],"why":"The silica shells of diatoms built up as marine sediment. Patches remain among the soils of Sta. Rita Hills.","needs":[],"certified":true,"series":"central-coast","related":"central-coast-sta","wineIds":[6,38]});
hard.push({"code":"hard-762","tier":2,"name":"Central Coast","q":"Which AVA was the first in Santa Barbara County, established in 1981?","a":"Santa Maria Valley","options":["Santa Maria Valley","Sta. Rita Hills","Santa Ynez Valley","Ballard Canyon"],"why":"Santa Maria Valley won recognition in 1981. Its broad opening to the Pacific makes it particularly windy and foggy.","needs":[],"certified":true,"series":"central-coast","related":"central-coast-maria","wineIds":[6,38]});
hard.push({"code":"hard-763","tier":2,"name":"Central Coast","q":"Which valley is home to Talley’s Rosemary’s and Rincon Chardonnay vineyards?","a":"Arroyo Grande Valley","options":["Arroyo Grande Valley","Edna Valley","Santa Maria Valley","Santa Lucia Highlands"],"why":"Talley farms both vineyards in Arroyo Grande Valley in southern San Luis Obispo County.","needs":[],"certified":true,"series":"central-coast","related":"central-coast-talley","wineIds":[6]});
hard.push({"code":"hard-764","tier":2,"name":"Central Coast","q":"Melville lists 4, 76, 95 and 96 in its notes for the 2024 Estate Chardonnay. What do those numbers mean?","a":"Vine clones","options":["Vine clones","Vineyard blocks","Yeast strains","Barrel lots"],"why":"These numbers identify different selections of Chardonnay vines. The estate blends fruit from several clones in this wine.","needs":[],"certified":true,"series":"central-coast","related":"central-coast-melville","wineIds":[6]});
hard.push({"code":"hard-765","tier":2,"name":"Central Coast","q":"Which bay sends that strong afternoon breeze into the Santa Lucia Highlands?","a":"Monterey Bay","options":["Monterey Bay","Morro Bay","San Pablo Bay","Tomales Bay"],"why":"Cool Pacific air blows inland from Monterey Bay up the Salinas Valley. The wind slows ripening in the vineyards above the valley.","needs":[],"certified":true,"series":"central-coast","related":"central-coast-slh","wineIds":[6,38]});
hard.push({"code":"hard-766","tier":2,"name":"Central Coast","q":"Which way do most vineyard slopes in the Santa Lucia Highlands face?","a":"East toward the Salinas Valley","options":["East toward the Salinas Valley","West toward the Pacific","North toward Monterey Bay","South toward Paso Robles"],"why":"Many terraces face east or southeast over the Salinas Valley. That exposure gives the vines morning light before the afternoon winds pick up.","needs":[],"certified":true,"series":"central-coast","related":"central-coast-slh","wineIds":[6,38]});
hard.push({"code":"hard-767","tier":2,"name":"Central Coast","q":"I’d like Calera’s Jensen Vineyard Pinot. Which appellation should I look for?","a":"Mt. Harlan","options":["Mt. Harlan","Chalone","Santa Cruz Mountains","Santa Lucia Highlands"],"why":"Josh Jensen sought out limestone for Pinot Noir and found it on Mt. Harlan in the Gavilan Mountains. Calera takes its name from a lime kiln.","needs":[],"certified":true,"series":"central-coast","related":"central-coast-calera","wineIds":[38]});
hard.push({"code":"hard-768","tier":2,"name":"Central Coast","q":"Which two growers gave Garys’ Vineyard in the Santa Lucia Highlands its name?","a":"Gary Pisoni and Gary Franscioni","options":["Gary Pisoni and Gary Franscioni","Gary Pisoni and Gary Farrell","Gary Farrell and Gary Andrus","Gary Andrus and Gary Franscioni"],"why":"Pisoni and Franscioni partnered on Garys’ Vineyard in the Santa Lucia Highlands. They also farm Soberanes together.","needs":[],"certified":true,"series":"central-coast","related":"central-coast-garys","wineIds":[38]});
hard.push({"code":"hard-769","tier":2,"name":"Central Coast","q":"Which winemaker helped start Au Bon Climat in Santa Barbara County?","a":"Jim Clendenen","options":["Jim Clendenen","Josh Jensen","Burt Williams","Ted Lemon"],"why":"Clendenen helped establish Au Bon Climat’s reputation with wines from cool Santa Barbara sites, including Bien Nacido.","needs":[],"certified":true,"series":"central-coast","related":"central-coast-abc","wineIds":[38,6]});
hard.push({"code":"hard-770","tier":2,"name":"Carneros","q":"My Pinot says Carneros and yours says Los Carneros. How do the areas compare?","a":"Both refer to the same AVA","options":["Both refer to the same AVA","Los Carneros means the Napa side only","Carneros means the Sonoma side only","Los Carneros is a district within Carneros"],"why":"Federal rules recognize the names as equivalent. Either can describe fruit from the same vineyard.","needs":[],"certified":true,"series":"napa-fine","related":"carneros-name","wineIds":[36]});
hard.push({"code":"hard-771","tier":2,"name":"Carneros","q":"Which Carneros winery did Dick Ward and David Graves start in 1981?","a":"Saintsbury","options":["Saintsbury","Etude","Acacia","Bouchaine"],"why":"Saintsbury began with Chardonnay and Pinot Noir. Its first releases included a 1981 Rancho Carneros Pinot.","needs":[],"certified":true,"series":"napa-fine","related":"carneros-founders","wineIds":[36]});
hard.push({"code":"hard-772","tier":2,"name":"Carneros","q":"When did Carneros get its own AVA?","a":"1983","options":["1983","1981","1985","1987"],"why":"Carneros was recognized in 1983. Plantings and bottlings under the local name predate that legal recognition.","needs":[],"certified":true,"series":"napa-fine","related":"carneros-date","wineIds":[36]});
hard.push({"code":"hard-773","tier":2,"name":"Burgundy","q":"Our Chablis says Vaulorent. Which broader Premier Cru name could those grapes carry?","a":"Fourchaume","options":["Fourchaume","Montmains","Vaillons","Mont de Milieu"],"why":"Vaulorent is one of the individual sites grouped under Fourchaume. Both names can appear at Premier Cru level.","needs":[],"certified":true,"series":"burgundy","related":"burgundy-sites-four","wineIds":[1]});
hard.push({"code":"hard-774","tier":2,"name":"Burgundy","q":"Our Chablis flight includes Forêts and Butteaux. Which Premier Cru covers both?","a":"Montmains","options":["Montmains","Beauroy","Vaillons","Fourchaume"],"why":"Forêts and Butteaux sit on the same left-bank slope. Both can use the broader Montmains name.","needs":[],"certified":true,"series":"burgundy","related":"burgundy-sites-left","wineIds":[1]});
hard.push({"code":"hard-775","tier":2,"name":"Burgundy","q":"Which Chablis vineyard shares the broader Vaillons Premier Cru name with Les Lys?","a":"Les Épinottes","options":["Les Épinottes","Butteaux","Chapelot","Vaulorent"],"why":"Les Lys and Les Épinottes are two of the eight sites grouped under Vaillons on the left bank of the Serein.","needs":[],"certified":true,"series":"burgundy","related":"burgundy-sites-left","wineIds":[1]});
hard.push({"code":"hard-776","tier":2,"name":"Burgundy","q":"Why did growers in Chablis build a reservoir below Côte de Savant?","a":"To supply water for spring frost protection","options":["To supply water for spring frost protection","To cool the harvest before pressing","To irrigate young vines throughout summer","To trap sediment from vineyard erosion"],"why":"Late frost threatens the Beauroy vineyards. The reservoir supplies water for protective spraying when temperatures drop.","needs":[],"certified":true,"series":"burgundy","related":"burgundy-sites-frost","wineIds":[1]});
hard.push({"code":"hard-777","tier":2,"name":"Burgundy","q":"We’d like to see Vaucoupin Premier Cru in Chablis. Which village should we visit?","a":"Chichée","options":["Chichée","Beine","Maligny","Fleys"],"why":"Vaucoupin is in Chichée, southeast of Chablis. Its steep slopes follow the bends of the Serein.","needs":[],"certified":true,"series":"burgundy","related":"burgundy-sites-village","wineIds":[1]});
hard.push({"code":"hard-778","tier":2,"name":"Burgundy","q":"Which broader Chablis Premier Cru name can growers use for both Troesmes and Côte de Savant?","a":"Beauroy","options":["Beauroy","Fourchaume","Montée de Tonnerre","Vaucoupin"],"why":"Beauroy groups Troesmes and Côte de Savant with Beauroy itself. A grower may use the more specific name.","needs":[],"certified":true,"series":"burgundy","related":"burgundy-sites-frost","wineIds":[1]});
hard.push({"code":"hard-779","tier":2,"name":"Burgundy","q":"Which family owns the entire Clos de la Barre vineyard behind its home in Meursault?","a":"Lafon","options":["Lafon","Roulot","Coche","Michelot"],"why":"Clos de la Barre is a monopole of Comtes Lafon. It’s a village Meursault even though the vineyard has its own name.","needs":[],"certified":true,"series":"burgundy","related":"burgundy-sites-barre","wineIds":[2]});
hard.push({"code":"hard-780","tier":2,"name":"Burgundy","q":"How do Meursault Le Porusot and Les Gouttes d’Or compare in rank?","a":"Both are Premier Cru","options":["Both are Premier Cru","Both are village sites","Only Le Porusot is Premier Cru","Only Les Gouttes d’Or is Premier Cru"],"why":"Both are recognized Meursault Premiers Crus. Meursault has no Grand Cru vineyard.","needs":[],"certified":true,"series":"burgundy","related":"burgundy-sites-sites","wineIds":[2]});
hard.push({"code":"hard-781","tier":2,"name":"Burgundy","q":"Blagny gives its name to reds. Which two village names can appear on whites from the same hillside?","a":"Meursault and Puligny-Montrachet","options":["Meursault and Puligny-Montrachet","Meursault and Volnay","Puligny-Montrachet and Chassagne-Montrachet","Meursault and Auxey-Duresses"],"why":"Blagny is a red appellation. The whites carry either Meursault or Puligny-Montrachet according to the location of the vines.","needs":[],"certified":true,"series":"burgundy","related":"burgundy-sites-blagny","wineIds":[2]});
hard.push({"code":"hard-782","tier":2,"name":"Burgundy","q":"I usually order white Meursault. Which grape would I find in a red from the same appellation?","a":"Pinot Noir","options":["Pinot Noir","Gamay","César","Mondeuse"],"why":"Meursault also permits red Burgundy from Pinot Noir. The village’s reputation for whites can make these reds easy to overlook.","needs":[],"certified":true,"series":"burgundy","related":"burgundy-sites-village","wineIds":[2]});
hard.push({"code":"hard-783","tier":2,"name":"Burgundy","q":"On Roulot’s Meursault, how is the vineyard called Meix Chavaux classified?","a":"A named site at village level","options":["A named site at village level","A Premier Cru site","A Grand Cru site","A group of Premier Cru sites"],"why":"Meix Chavaux is a named village site. Its presence on the label gives more detail about origin without raising the rank.","needs":[],"certified":true,"series":"burgundy","related":"burgundy-sites-roulot","wineIds":[2]});
hard.push({"code":"hard-784","tier":2,"name":"Burgundy","q":"Which Côte de Beaune village is home to Champans Premier Cru?","a":"Volnay","options":["Volnay","Pommard","Meursault","Monthélie"],"why":"Champans is a Volnay Premier Cru. You’ll also see the names Taillepieds and Clos des Ducs on other Premier Cru reds from this village.","needs":[],"certified":true,"series":"burgundy","related":"burgundy-sites-crus","wineIds":[2,35]});
hard.push({"code":"hard-785","tier":2,"name":"Burgundy","q":"Which domaine owns all of Clos des Ducs in Volnay?","a":"Marquis d’Angerville","options":["Marquis d’Angerville","Comtes Lafon","Domaine de Montille","La Pousse d’Or"],"why":"Clos des Ducs is a Premier Cru monopole of Domaine Marquis d’Angerville. Other Volnay sites are shared by several domaines.","needs":[],"certified":true,"series":"burgundy","related":"burgundy-sites-dukes","wineIds":[35]});
hard.push({"code":"hard-786","tier":2,"name":"Burgundy","q":"I loved a Volnay Les Caillerets labeled Ancienne Cuvée Carnot. Who made it?","a":"Bouchard Père & Fils","options":["Bouchard Père & Fils","Joseph Drouhin","Louis Jadot","Louis Latour"],"why":"Bouchard acquired the parcel in 1775. The old cuvée name remains on its bottling from Les Caillerets.","needs":[],"certified":true,"series":"burgundy","related":"burgundy-sites-carnot","wineIds":[35]});
hard.push({"code":"hard-787","tier":2,"name":"Burgundy","q":"I’d like a white Burgundy. Which of these appellations can I rule out because it only allows reds?","a":"Volnay","options":["Volnay","Meursault","Chassagne-Montrachet","Saint-Aubin"],"why":"Volnay is reserved for red Pinot Noir. The other three appellations allow both white and red wines.","needs":[],"certified":true,"series":"burgundy","related":"burgundy-sites-color","wineIds":[35]});
hard.push({"code":"hard-788","tier":2,"name":"Burgundy","q":"I’d like to compare two Volnay Premiers Crus. Which pair should I order?","a":"Le Ronceret and Les Caillerets","options":["Le Ronceret and Les Caillerets","Le Ronceret and Les Genevrières","Les Caillerets and Le Porusot","Champans and Les Gouttes d’Or"],"why":"Le Ronceret and Les Caillerets are both Volnay sites. The other pairs each include a vineyard from Meursault.","needs":[],"certified":true,"series":"burgundy","related":"burgundy-sites-sites","wineIds":[35]});
hard.push({"code":"hard-789","tier":2,"name":"Burgundy","q":"Which larger Volnay Premier Cru includes Clos des 60 Ouvrées?","a":"Les Caillerets","options":["Les Caillerets","Champans","Clos des Chênes","Taillepieds"],"why":"The full site name is Les Caillerets-Clos des 60 Ouvrées. It identifies a particular enclosed parcel within Les Caillerets.","needs":[],"certified":true,"series":"burgundy","related":"burgundy-sites-parcel","wineIds":[35]});
hard.push({"code":"hard-790","tier":2,"name":"Burgundy","q":"Which family owns Le Clos, the walled Premier Cru at Château de Fuissé?","a":"Vincent","options":["Vincent","Guffens","Cordier","Bret"],"why":"Château de Fuissé belongs to the Vincent family. Le Clos is a monopole, meaning the estate owns the entire vineyard.","needs":[],"certified":true,"series":"burgundy","related":"burgundy-sites-vincent","wineIds":[3]});
hard.push({"code":"hard-791","tier":2,"name":"Burgundy","q":"Which Pouilly-Fuissé village is home to Les Crays and Sur la Roche?","a":"Vergisson","options":["Vergisson","Fuissé","Chaintré","Solutré-Pouilly"],"why":"Both sites lie in Vergisson. La Maréchaude is another Premier Cru in the same commune.","needs":[],"certified":true,"series":"burgundy","related":"burgundy-sites-village","wineIds":[3]});
hard.push({"code":"hard-792","tier":2,"name":"Burgundy","q":"Which village is home to both Les Ménétrières and Les Vignes Blanches in the Mâconnais?","a":"Fuissé","options":["Fuissé","Vergisson","Chaintré","Davayé"],"why":"Both Premiers Crus are in Fuissé. The commune also includes Le Clos and Les Brûlés.","needs":[],"certified":true,"series":"burgundy","related":"burgundy-sites-village","wineIds":[3]});
hard.push({"code":"hard-793","tier":2,"name":"Burgundy","q":"Our Pouilly-Fuissés came from Aux Quarts and Le Clos Reyssier. Which village do they share?","a":"Chaintré","options":["Chaintré","Vergisson","Fuissé","Saint-Vérand"],"why":"Both vineyards lie in Chaintré in the southern part of Pouilly-Fuissé.","needs":[],"certified":true,"series":"burgundy","related":"burgundy-sites-village","wineIds":[3]});
hard.push({"code":"hard-794","tier":2,"name":"Burgundy","q":"How does Château de Fuissé source its Tête de Cuvée compared with Le Clos?","a":"It blends several Pouilly-Fuissé parcels","options":["It blends several Pouilly-Fuissé parcels","It selects a small parcel within Le Clos","It uses a single vineyard in Chaintré","It blends several vintages of Le Clos"],"why":"The Vincent family blends several Pouilly-Fuissé parcels for Tête de Cuvée. Le Clos is their single Premier Cru monopole.","needs":[],"certified":true,"series":"burgundy","related":"burgundy-sites-vincent","wineIds":[3]});
hard.push({"code":"hard-795","tier":2,"name":"Burgundy","q":"Which fossils helped the cliffs at Solutré and Vergisson resist erosion?","a":"Hard fossil corals","options":["Hard fossil corals","Oyster shells","Tiny chalky plankton shells","Silica shells of diatoms"],"why":"The two escarpments contain especially hard fossil corals. They resisted erosion while softer material around them wore away.","needs":[],"certified":true,"series":"burgundy","related":"burgundy-sites-map","wineIds":[3]});
hard.push({"code":"hard-796","tier":2,"name":"Beaujolais","q":"In semi-carbonic Beaujolais, where does the gas around the intact grapes come from?","a":"Yeast fermenting the juice at the bottom","options":["Yeast fermenting the juice at the bottom","Carbon dioxide pumped in before the grapes","Dry ice packed into the tank","Gas retained from an earlier fermentation"],"why":"The weight of the bunches crushes some grapes at the bottom. Fermenting juice releases gas around the intact berries above.","needs":[],"certified":true,"series":"burgundy","related":"beaujolais-semi","wineIds":[25]});
hard.push({"code":"hard-797","tier":2,"name":"Beaujolais","q":"Besides extracting color, what does pumping juice over the cap do in a Beaujolais fermenter?","a":"It evens out the temperature","options":["It evens out the temperature","It separates the seeds by density","It settles the lees below the cap","It separates the press wine"],"why":"Circulating juice through the cap helps spread the heat generated by fermentation throughout the tank.","needs":[],"certified":true,"series":"burgundy","related":"beaujolais-semi","wineIds":[25]});
hard.push({"code":"hard-798","tier":2,"name":"Beaujolais","q":"The grower offered us a taste of paradis at harvest in Beaujolais. What was in the glass?","a":"Sweet juice from the newly pressed grapes","options":["Sweet juice from the newly pressed grapes","Free-run juice drained before pressing","New wine after malolactic fermentation","A little finished wine from the previous harvest"],"why":"In Beaujolais, paradis is the sweet press juice from the macerated bunches. It can be combined with the free-run juice to finish fermentation.","needs":[],"certified":true,"series":"burgundy","related":"beaujolais-semi","wineIds":[25]});
hard.push({"code":"hard-799","tier":2,"name":"Beaujolais","q":"Which Beaujolais style typically gets just four to six days on its skins before pressing?","a":"Beaujolais Nouveau","options":["Beaujolais Nouveau","Morgon Côte du Py","Moulin-à-Vent","Côte de Brouilly"],"why":"A producer might give Nouveau just four to six days of maceration. A red cru intended for aging often spends considerably longer on its skins.","needs":[],"certified":true,"series":"burgundy","related":"beaujolais-nouveau","wineIds":[25]});
hard.push({"code":"hard-800","tier":2,"name":"Beaujolais","q":"What gives so many stone buildings in southern Beaujolais their golden color?","a":"Iron in the local limestone","options":["Iron in the local limestone","Copper in the granite","Sulfur in volcanic rock","Manganese in blue schist"],"why":"Builders used the local iron-rich limestone. Its warm color gave the Pierres Dorées area its name.","needs":[],"certified":true,"series":"burgundy","related":"beaujolais-rock","wineIds":[25]});
hard.push({"code":"hard-801","tier":2,"name":"Beaujolais","q":"We hiked up to the Chapelle de la Madone. Which Beaujolais cru was below us?","a":"Fleurie","options":["Fleurie","Chiroubles","Juliénas","Morgon"],"why":"The chapel sits above Fleurie. La Madone is also a vineyard name you may see on a bottle from the cru.","needs":[],"certified":true,"series":"burgundy","related":"beaujolais-chapel","wineIds":[25]});
hard.push({"code":"hard-802","tier":2,"name":"Beaujolais","q":"Which Beaujolais cru takes its name from old oak woods?","a":"Chénas","options":["Chénas","Régnié","Juliénas","Brouilly"],"why":"The name recalls old oak plantings, or chênes, that were cleared over time to make way for agriculture and vines.","needs":[],"certified":true,"series":"burgundy","related":"beaujolais-oak","wineIds":[25]});
hard.push({"code":"hard-803","tier":2,"name":"Beaujolais","q":"I’d like a white Beaujolais. Which of these labels could I find?","a":"Beaujolais-Villages Blanc","options":["Beaujolais-Villages Blanc","Fleurie Blanc","Saint-Amour Blanc","Morgon Blanc"],"why":"Beaujolais and Beaujolais-Villages allow whites from Chardonnay. The ten cru appellations are for red wines.","needs":[],"certified":true,"series":"burgundy","related":"beaujolais-white","wineIds":[25]});
hard.push({"code":"hard-804","tier":2,"name":"Beaujolais","q":"Driving north to south through Beaujolais, which two départements do we cross in order?","a":"Saône-et-Loire then Rhône","options":["Saône-et-Loire then Rhône","Rhône then Saône-et-Loire","Saône-et-Loire then Ain","Ain then Rhône"],"why":"Most vineyards are in Rhône. The northern end crosses into Saône-et-Loire, the département that also includes the Mâconnais.","needs":[],"certified":true,"series":"burgundy","related":"beaujolais-departments","wineIds":[25]});
hard.push({"code":"hard-805","tier":2,"name":"Bordeaux","q":"Of these four classified Haut-Médoc estates, which ranked highest in 1855?","a":"Château La Lagune","options":["Château La Lagune","Château La Tour Carnet","Château Belgrave","Château de Camensac"],"why":"La Lagune is a third growth. La Tour Carnet is a fourth, while Belgrave and Camensac are fifths.","needs":[],"certified":true,"series":"bordeaux","related":"bordeaux-estates-rank","wineIds":[20]});
hard.push({"code":"hard-806","tier":2,"name":"Bordeaux","q":"Besides Cabernet Sauvignon and Merlot, which grape went into the 2021 Moulin du Château La Lagune?","a":"Petit Verdot","options":["Petit Verdot","Cabernet Franc","Malbec","Carménère"],"why":"Petit Verdot rounds out the 2021 blend. The estate can change the proportions in each vintage of its second wine.","needs":[],"certified":true,"series":"bordeaux","related":"bordeaux-estates-rank","wineIds":[20]});
hard.push({"code":"hard-807","tier":2,"name":"Bordeaux","q":"Which classified Haut-Médoc estate has its main house in Ludon-Médoc?","a":"La Lagune","options":["La Lagune","Cantemerle","Belgrave","La Tour Carnet"],"why":"Château La Lagune is in Ludon-Médoc, in the southern Médoc. Its red wines carry the Haut-Médoc appellation.","needs":[],"certified":true,"series":"bordeaux","related":"bordeaux-estates-map","wineIds":[20]});
hard.push({"code":"hard-808","tier":2,"name":"Bordeaux","q":"Driving north from Bordeaux, which classified estate could we visit in Macau?","a":"Cantemerle","options":["Cantemerle","La Lagune","Camensac","Belgrave"],"why":"Cantemerle’s château is in Macau in the southern Médoc. Its wine carries the wider Haut-Médoc appellation.","needs":[],"certified":true,"series":"bordeaux","related":"bordeaux-estates-map","wineIds":[20]});
hard.push({"code":"hard-809","tier":2,"name":"Bordeaux","q":"Which Haut-Médoc château makes a second wine called Diane?","a":"Château Belgrave","options":["Château Belgrave","Château Cantemerle","Château de Camensac","Château La Tour Carnet"],"why":"Diane de Belgrave is the second wine of Château Belgrave. It shares the estate’s Haut-Médoc origin.","needs":[],"certified":true,"series":"bordeaux","related":"bordeaux-estates-second","wineIds":[20]});
hard.push({"code":"hard-810","tier":2,"name":"Bordeaux","q":"Which pair of classified reds would both say Haut-Médoc on the label?","a":"La Tour Carnet and Cantemerle","options":["La Tour Carnet and Cantemerle","La Tour Carnet and Grand-Puy-Lacoste","Belgrave and Lynch-Bages","Camensac and Talbot"],"why":"La Tour Carnet and Cantemerle use the broader appellation. Grand-Puy-Lacoste and Lynch-Bages use Pauillac, while Talbot uses Saint-Julien.","needs":[],"certified":true,"series":"bordeaux","related":"bordeaux-estates-appellation","wineIds":[20]});
hard.push({"code":"hard-811","tier":2,"name":"Bordeaux","q":"What borders the Graves vineyards on either side as we drive south from Bordeaux?","a":"The Garonne and the Landes forest","options":["The Garonne and the Landes forest","The Dordogne and the Double forest","The Gironde and the Atlantic dunes","The Isle and the Dronne"],"why":"Graves follows the left bank of the Garonne. The Landes pine forest forms a broad boundary on the other side.","needs":[],"certified":true,"series":"bordeaux","related":"bordeaux-estates-geography","wineIds":[21]});
hard.push({"code":"hard-812","tier":2,"name":"Bordeaux","q":"Where should we stop to try red Graves south of Pessac-Léognan?","a":"Portets and Podensac","options":["Portets and Podensac","Pessac and Talence","Libourne and Pomerol","Macau and Ludon"],"why":"Portets and Podensac are in the Graves appellation area. Pessac and Talence are farther north in Pessac-Léognan.","needs":[],"certified":true,"series":"bordeaux","related":"bordeaux-estates-communes","wineIds":[21]});
hard.push({"code":"hard-813","tier":2,"name":"Bordeaux","q":"I usually drink red Graves. What would I get if I ordered Graves Supérieures?","a":"A still white with residual sugar","options":["A still white with residual sugar","A red with longer barrel aging","A dry white from a classified estate","A red from older vines"],"why":"Graves Supérieures is a separate appellation for still whites with some sweetness. It covers both medium-sweet and sweeter wines.","needs":[],"certified":true,"series":"bordeaux","related":"bordeaux-estates-superior","wineIds":[21]});
hard.push({"code":"hard-814","tier":2,"name":"Bordeaux","q":"Which grape usually leads the red blend at Château Rahoul in Graves?","a":"Merlot","options":["Merlot","Cabernet Franc","Cabernet Sauvignon","Carménère"],"why":"Merlot leads at Château Rahoul. Cabernet Sauvignon and Petit Verdot round out the red blend, and the proportions can change each year.","needs":[],"certified":true,"series":"bordeaux","related":"bordeaux-estates-rahoul","wineIds":[21]});
hard.push({"code":"hard-815","tier":2,"name":"Bordeaux","q":"Which Graves estate near Portets takes its name from the knight who built the house in the 1600s?","a":"Château Rahoul","options":["Château Rahoul","Château de Chantegrive","Château Carbonnieux","Château Olivier"],"why":"Chevalier Guillaume Rahoul built the house that gave the estate its name. The property makes both red and white Graves.","needs":[],"certified":true,"series":"bordeaux","related":"bordeaux-estates-rahoul","wineIds":[21]});
hard.push({"code":"hard-816","tier":2,"name":"Bordeaux","q":"Which Graves château did Henri and Françoise Lévêque start by selling their stamp collection?","a":"Château de Chantegrive","options":["Château de Chantegrive","Château Rahoul","Domaine de Chevalier","Château Haut-Bailly"],"why":"In 1966 the Lévêques sold their stamps to buy the first two hectares of Château de Chantegrive. The estate now makes both red and white Graves.","needs":[],"certified":true,"series":"bordeaux","related":"bordeaux-estates-family","wineIds":[21]});
hard.push({"code":"hard-817","tier":2,"name":"Bordeaux","q":"A friend says some Pomerol grapes grow in Libourne. Is that allowed?","a":"Yes, in a defined part of Libourne","options":["Yes, in a defined part of Libourne","Yes, anywhere in Libourne","Only for a château’s second wine","No, the vines must all be in Pomerol"],"why":"The legal area includes a defined part of Libourne. Its boundaries were described in a Bordeaux court judgment in 1928.","needs":[],"certified":true,"series":"bordeaux","related":"bordeaux-estates-limit","wineIds":[29]});
hard.push({"code":"hard-818","tier":2,"name":"Bordeaux","q":"What stream did we cross heading north from Pomerol to Lalande-de-Pomerol?","a":"Barbanne","options":["Barbanne","Ciron","Jalle de Ludon","Eau Bourde"],"why":"The Barbanne marks the northern edge of Pomerol. Crossing it takes you toward Lalande-de-Pomerol.","needs":[],"certified":true,"series":"bordeaux","related":"bordeaux-estates-limit","wineIds":[29]});
hard.push({"code":"hard-819","tier":2,"name":"Bordeaux","q":"Which family bought Vieux Château Certan in 1924?","a":"Thienpont","options":["Thienpont","Moueix","Rothschild","Vauthier"],"why":"The Thienpont family has owned Vieux Château Certan since 1924. Alexandre and Guillaume Thienpont are closely associated with the estate.","needs":[],"certified":true,"series":"bordeaux","related":"bordeaux-estates-famille","wineIds":[29]});
hard.push({"code":"hard-820","tier":2,"name":"Bordeaux","q":"Which Pomerol estate bottles La Gravette de Certan?","a":"Vieux Château Certan","options":["Vieux Château Certan","Château Certan de May","Château Hosanna","Château Clinet"],"why":"La Gravette is the second wine of Vieux Château Certan. The estate uses fruit from younger vines for the bottling.","needs":[],"certified":true,"series":"bordeaux","related":"bordeaux-estates-famille","wineIds":[29]});
hard.push({"code":"hard-821","tier":2,"name":"Bordeaux","q":"I like Lafite’s wines. Which Pomerol estate is in the same group?","a":"Château L’Évangile","options":["Château L’Évangile","Château Trotanoy","Château Hosanna","Vieux Château Certan"],"why":"Domaines Barons de Rothschild Lafite owns L’Évangile. Its second wine is called Blason de L’Évangile.","needs":[],"certified":true,"series":"bordeaux","related":"bordeaux-estates-evangile","wineIds":[29]});
hard.push({"code":"hard-822","tier":2,"name":"Bordeaux","q":"I heard Trotanoy’s name comes from how hard the land was to work. What makes it so difficult?","a":"It sets almost like concrete as it dries","options":["It sets almost like concrete as it dries","It washes away easily on steep slopes","Loose sand shifts in the wind","The limestone lies just below the surface"],"why":"The dense mixture of clay and gravel sets hard after rain. The name recalls how tiring it was to cultivate.","needs":[],"certified":true,"series":"bordeaux","related":"bordeaux-estates-soil","wineIds":[29]});
hard.push({"code":"hard-823","tier":2,"name":"Bordeaux","q":"Which Pomerol estate was Jean-Pierre Moueix’s first vineyard purchase in 1950?","a":"Château La Fleur-Pétrus","options":["Château La Fleur-Pétrus","Château Trotanoy","Château Hosanna","Château Latour à Pomerol"],"why":"Moueix bought La Fleur-Pétrus in 1950 and Trotanoy in 1953. La Fleur-Pétrus sits between Lafleur and Pétrus.","needs":[],"certified":true,"series":"bordeaux","related":"bordeaux-estates-neighbor","wineIds":[29]});
hard.push({"code":"hard-824","tier":2,"name":"Bordeaux","q":"Which English king granted the charter behind Saint-Émilion’s Jurade in 1199?","a":"John","options":["John","Richard I","Henry II","Edward I"],"why":"King John of England granted Saint-Émilion its charter in 1199. Local winegrowers revived the Jurade in 1948.","needs":[],"certified":true,"series":"bordeaux","related":"bordeaux-estates-jurade","wineIds":[30]});
hard.push({"code":"hard-825","tier":2,"name":"Bordeaux","q":"What does the Jurade announce at Saint-Émilion’s Ban des Vendanges?","a":"The opening of the grape harvest","options":["The opening of the grape harvest","The release of the new vintage","The results of the estate classification","The opening of the barrel tastings"],"why":"The proclamation celebrates the start of harvest. The ceremony recalls the Jurade’s historic role in local winegrowing.","needs":[],"certified":true,"series":"bordeaux","related":"bordeaux-estates-jurade","wineIds":[30]});
hard.push({"code":"hard-826","tier":2,"name":"Bordeaux","q":"When did the minimum aging period end for our 2022 Saint-Émilion Grand Cru?","a":"February 1, 2024","options":["February 1, 2024","February 1, 2023","September 1, 2023","February 1, 2025"],"why":"The minimum runs to February 1 of the second year after harvest. This rule applies to the Grand Cru appellation itself.","needs":[],"certified":true,"series":"bordeaux","related":"bordeaux-estates-age","wineIds":[30]});
hard.push({"code":"hard-827","tier":2,"name":"Bordeaux","q":"What name should I look for on Château Figeac’s second wine from 2010?","a":"La Grange Neuve de Figeac","options":["La Grange Neuve de Figeac","Petit-Figeac","Clos de Figeac","La Croix de Figeac"],"why":"The estate called its second wine La Grange Neuve de Figeac through 2011. Petit-Figeac became the name with the 2012 vintage.","needs":[],"certified":true,"series":"bordeaux","related":"bordeaux-estates-figeac","wineIds":[30]});
hard.push({"code":"hard-828","tier":2,"name":"Bordeaux","q":"Who took the reins at Figeac in 1947 and spent more than 60 years shaping the estate?","a":"Thierry Manoncourt","options":["Thierry Manoncourt","Jean-Pierre Moueix","Pierre Lurton","Gérard Perse"],"why":"Thierry Manoncourt guided Figeac for more than six decades. His work helped establish its distinctive Cabernet-rich style.","needs":[],"certified":true,"series":"bordeaux","related":"bordeaux-estates-figeac","wineIds":[30]});
hard.push({"code":"hard-829","tier":2,"name":"Bordeaux","q":"Which Saint-Émilion estate began using the name Arômes for its second wine in 2005?","a":"Château Pavie","options":["Château Pavie","Château Angélus","Château Ausone","Château Canon"],"why":"Arômes de Pavie became the name of Pavie’s second wine with the 2005 vintage.","needs":[],"certified":true,"series":"bordeaux","related":"bordeaux-estates-pavie","wineIds":[30]});
hard.push({"code":"hard-830","tier":2,"name":"Bordeaux","q":"Which two grapes went into Château Cheval Blanc’s 2020 Le Petit Cheval Blanc?","a":"Sauvignon Blanc and Sémillon","options":["Sauvignon Blanc and Sémillon","Sauvignon Blanc and Muscadelle","Sémillon and Muscadelle","Sauvignon Gris and Colombard"],"why":"The estate blended 82% Sauvignon Blanc with 18% Sémillon in 2020. The Saint-Émilion appellation itself covers reds.","needs":[],"certified":true,"series":"bordeaux","related":"bordeaux-estates-white","wineIds":[30]});
hard.push({"code":"hard-831","tier":2,"name":"Northern Rhône","q":"Besides Ampuis, which two villages can grow grapes for Côte-Rôtie?","a":"Saint-Cyr-sur-le-Rhône and Tupin-et-Semons","options":["Saint-Cyr-sur-le-Rhône and Tupin-et-Semons","Condrieu and Saint-Cyr-sur-le-Rhône","Tupin-et-Semons and Chavanay","Vérin and Saint-Michel-sur-Rhône"],"why":"The area takes in just three communes. Condrieu and Chavanay are farther south along the river.","needs":[],"certified":true,"series":"rhone","related":"north-rhone-communes","wineIds":[42]});
hard.push({"code":"hard-832","tier":2,"name":"Northern Rhône","q":"At what stage does a Côte-Rôtie producer have to combine Viognier with Syrah when using both?","a":"As grapes, before they ferment together","options":["As grapes, before they ferment together","As separate wines, before malolactic conversion","As separate wines, before barrel aging","At any time before bottling"],"why":"The rules require the two grapes to be vinified together when both are used. A grower can also make Côte-Rôtie entirely from Syrah.","needs":[],"certified":true,"series":"rhone","related":"hard-47","wineIds":[42]});
hard.push({"code":"hard-833","tier":2,"name":"Northern Rhône","q":"Which Guigal Côte-Rôtie brings together seven sites on both slopes?","a":"Château d’Ampuis","options":["Château d’Ampuis","La Mouline","La Turque","La Landonne"],"why":"Guigal draws Château d’Ampuis from seven distinct sites. The other three wines are individual vineyard bottlings.","needs":[],"certified":true,"series":"rhone","related":"north-rhone-guigal","wineIds":[42]});
hard.push({"code":"hard-834","tier":2,"name":"Northern Rhône","q":"What shares of Viognier does Guigal list for La Mouline and La Turque, in that order?","a":"11% and 7%","options":["11% and 7%","7% and 11%","11% and 4%","4% and 7%"],"why":"Guigal lists 11% Viognier in La Mouline and 7% in La Turque. Both sit below the appellation ceiling.","needs":[],"certified":true,"series":"rhone","related":"north-rhone-guigal","wineIds":[42]});
hard.push({"code":"hard-835","tier":2,"name":"Northern Rhône","q":"We want to see Côte-Rôtie at Ampuis and Saint-Joseph at Tournon. Which bank of the Rhône do we follow?","a":"Right bank all the way","options":["Right bank all the way","Left bank all the way","Left at Ampuis, then right at Tournon","Right at Ampuis, then left at Tournon"],"why":"Both appellations are on the Rhône’s right bank. Crossing at Tournon would take you to Tain and the Hermitage vineyards.","needs":[],"certified":true,"series":"rhone","related":"north-rhone-river","wineIds":[42,43]});
hard.push({"code":"hard-836","tier":2,"name":"Northern Rhône","q":"How many villages made up Saint-Joseph when it became an appellation in 1956?","a":"6","options":["6","11","18","26"],"why":"The original zone contained six communes. It later grew to take in 26 along the river.","needs":[],"certified":true,"series":"rhone","related":"north-rhone-size","wineIds":[43]});
hard.push({"code":"hard-837","tier":2,"name":"Northern Rhône","q":"Which two départements would we cross on a drive through the length of Saint-Joseph?","a":"Ardèche and Loire","options":["Ardèche and Loire","Drôme and Ardèche","Rhône and Drôme","Loire and Rhône"],"why":"Most of the appellation lies in Ardèche. Three communes at its northern end are in the département of Loire.","needs":[],"certified":true,"series":"rhone","related":"north-rhone-size","wineIds":[43]});
hard.push({"code":"hard-838","tier":2,"name":"Northern Rhône","q":"Which village is at the northern end of Saint-Joseph, near Condrieu?","a":"Chavanay","options":["Chavanay","Mauves","Tournon-sur-Rhône","Saint-Jean-de-Muzols"],"why":"Saint-Joseph stretches from Chavanay south toward Guilherand-Granges. The other villages are closer to its historic center.","needs":[],"certified":true,"series":"rhone","related":"north-rhone-extent","wineIds":[43]});
hard.push({"code":"hard-839","tier":2,"name":"Northern Rhône","q":"Which appellation should I look under for Guigal’s Vignes de l’Hospice?","a":"Saint-Joseph","options":["Saint-Joseph","Gigondas","Crozes-Hermitage","Côte-Rôtie"],"why":"Guigal bottles it as Saint-Joseph. The geology of the slope has often drawn comparisons with Les Bessards across the Rhône.","needs":[],"certified":true,"series":"rhone","related":"north-rhone-guigal","wineIds":[43]});
hard.push({"code":"hard-840","tier":2,"name":"Northern Rhône","q":"Which rock underlies Chapoutier’s Le Clos vineyard in Saint-Joseph?","a":"Granite","options":["Granite","Gneiss","Limestone","Schist"],"why":"The estate describes brown soil formed from the granite of Tournon. The precise site matters along this long stretch of the valley.","needs":[],"certified":true,"series":"rhone","related":"north-rhone-chapoutier","wineIds":[43]});
hard.push({"code":"hard-841","tier":2,"name":"Northern Rhône","q":"Which Rhône house has owned Domaine de Thalabert since 1834?","a":"Paul Jaboulet Aîné","options":["Paul Jaboulet Aîné","M. Chapoutier","E. Guigal","Alain Graillot"],"why":"Paul Jaboulet Aîné has owned Thalabert since 1834. The estate predates the official recognition of Crozes-Hermitage in 1937.","needs":[],"certified":true,"series":"rhone","related":"north-rhone-jaboulet","wineIds":[44]});
hard.push({"code":"hard-842","tier":2,"name":"Northern Rhône","q":"Crozes-Hermitage began with just one village. How many more joined in 1952?","a":"10","options":["10","5","11","15"],"why":"When the appellation was created in 1937 it covered just one village. Ten more joined in 1952, bringing the total to eleven.","needs":[],"certified":true,"series":"rhone","related":"north-rhone-size","wineIds":[44]});
hard.push({"code":"hard-843","tier":2,"name":"Northern Rhône","q":"For red Crozes-Hermitage, what’s the usual minimum share of Syrah in the vineyard?","a":"85%","options":["85%","80%","90%","100%"],"why":"The vineyard minimum is 85% Syrah. Marsanne and Roussanne are the permitted supporting varieties.","needs":[],"certified":true,"series":"rhone","related":"north-rhone-planting","wineIds":[44]});
hard.push({"code":"hard-844","tier":2,"name":"Northern Rhône","q":"Which appellation is home to Chapoutier’s old Syrah vines for Les Varonniers?","a":"Crozes-Hermitage","options":["Crozes-Hermitage","Côte-Rôtie","Cornas","Hermitage"],"why":"Chapoutier selects old Crozes-Hermitage vines for Les Varonniers. Their average age exceeds 60 years according to the estate.","needs":[],"certified":true,"series":"rhone","related":"north-rhone-chapoutier","wineIds":[44]});
hard.push({"code":"hard-845","tier":2,"name":"Northern Rhône","q":"Which grape does Jaboulet use for its white Domaine de Roure from Gervans?","a":"Marsanne","options":["Marsanne","Roussanne","Viognier","Bourboulenc"],"why":"Jaboulet uses Marsanne for Domaine de Roure Blanc. The wider appellation also permits Roussanne.","needs":[],"certified":true,"series":"rhone","related":"north-rhone-jaboulet","wineIds":[44]});
hard.push({"code":"hard-846","tier":2,"name":"Northern Rhône","q":"What ground would I see on the Crozes-Hermitage terraces south of Tain, away from the granite slopes?","a":"Rounded stones mixed with red clay","options":["Rounded stones mixed with red clay","Slate over a layer of chalk","Volcanic ash over basalt","Sand dunes over marine limestone"],"why":"South and east of Tain, the terraces have deep layers of rounded stones and red clay. Farther north around Gervans, granite is common.","needs":[],"certified":true,"series":"rhone","related":"north-rhone-bank","wineIds":[43,44]});
hard.push({"code":"hard-847","tier":2,"name":"Southern Rhône","q":"Besides Châteauneuf-du-Pape itself, which pair of towns have vineyards in that appellation?","a":"Courthézon and Bédarrides","options":["Courthézon and Bédarrides","Bédarrides and Gigondas","Sorgues and Vacqueyras","Orange and Tavel"],"why":"The five communes are Châteauneuf-du-Pape, Orange, Courthézon, Bédarrides and Sorgues. Only part of each neighboring commune qualifies.","needs":[],"certified":true,"series":"rhone","related":"south-rhone-map","wineIds":[26]});
hard.push({"code":"hard-848","tier":2,"name":"Southern Rhône","q":"Where can Châteauneuf-du-Pape growers carry out the required sorting of their grapes?","a":"In the vineyard or at the winery","options":["In the vineyard or at the winery","Only in the vineyard","Only at the winery","At both stages, with two separate sorts required"],"why":"Châteauneuf requires hand harvesting and quality sorting. The grower can sort the grapes in the vines or at the cellar.","needs":[],"certified":true,"series":"rhone","related":"south-rhone-harvest","wineIds":[26]});
hard.push({"code":"hard-849","tier":2,"name":"Southern Rhône","q":"What’s the standard yield per hectare for Châteauneuf-du-Pape?","a":"35 hectoliters","options":["35 hectoliters","25 hectoliters","45 hectoliters","55 hectoliters"],"why":"The standard is 35 hectoliters per hectare, or 3,500 liters. A grower may produce considerably less in a difficult year.","needs":[],"certified":true,"series":"rhone","related":"south-rhone-yield","wineIds":[26]});
hard.push({"code":"hard-850","tier":2,"name":"Southern Rhône","q":"We’d like to visit Baron Le Roy’s estate in Châteauneuf-du-Pape. Which château was his?","a":"Château Fortia","options":["Château Fortia","Château Rayas","Château de Beaucastel","Château La Nerthe"],"why":"Baron Le Roy worked at Fortia and helped define local production standards. His work influenced the wider French appellation system.","needs":[],"certified":true,"series":"rhone","related":"south-rhone-fortia","wineIds":[26]});
hard.push({"code":"hard-851","tier":2,"name":"Southern Rhône","q":"Which family makes the reds and whites at Clos des Papes?","a":"Avril","options":["Avril","Perrin","Reynaud","Brunier"],"why":"Vincent Avril joined his family’s estate in 1987. The domaine is known for its red and white bottlings under the Clos des Papes name.","needs":[],"certified":true,"series":"rhone","related":"south-rhone-avril","wineIds":[26]});
hard.push({"code":"hard-852","tier":2,"name":"Southern Rhône","q":"I’d like Beaucastel’s old-vine white Châteauneuf. Which single grape goes into it?","a":"Roussanne","options":["Roussanne","Grenache Blanc","Bourboulenc","Clairette"],"why":"Beaucastel makes Roussanne Vieilles Vignes entirely from old Roussanne. It’s a separate wine from the estate’s regular white blend.","needs":[],"certified":true,"series":"rhone","related":"south-rhone-white","wineIds":[26]});
hard.push({"code":"hard-853","tier":2,"name":"Southern Rhône","q":"Which family makes Château Rayas, Pignan and Château de Fonsalette?","a":"Reynaud","options":["Reynaud","Avril","Féraud","Perrin"],"why":"Emmanuel Reynaud took over Rayas after his uncle Jacques died in 1997. Pignan and Fonsalette are other wines associated with the family.","needs":[],"certified":true,"series":"rhone","related":"south-rhone-rayas","wineIds":[26]});
hard.push({"code":"hard-854","tier":2,"name":"Southern Rhône","q":"Which village was the first to move up from Côtes du Rhône Villages to its own cru in 1971?","a":"Gigondas","options":["Gigondas","Vacqueyras","Cairanne","Vinsobres"],"why":"Gigondas moved up in January 1971. Several other villages have since followed the same route to independent appellations.","needs":[],"certified":true,"series":"rhone","related":"south-rhone-history","wineIds":[27]});
hard.push({"code":"hard-855","tier":2,"name":"Southern Rhône","q":"Why can Grenache ripen more slowly near the Dentelles in Gigondas than on the plains?","a":"Higher sites get shade from the ridges","options":["Higher sites get shade from the ridges","The lower slopes stay cooler at night","Deeper alluvial soils retain more water","A river breeze cools the vines at midday"],"why":"Altitude and the shade of the Dentelles help temper the heat. Many west to northwest-facing sites also receive good ventilation.","needs":[],"certified":true,"series":"rhone","related":"south-rhone-cool","wineIds":[27]});
hard.push({"code":"hard-856","tier":2,"name":"Southern Rhône","q":"Which Gigondas estate bottles Le Claux, Le Poste and Hominis Fides?","a":"Château de Saint Cosme","options":["Château de Saint Cosme","Domaine Santa Duc","Montirius","Domaine du Cayron"],"why":"Louis Barruol at Saint Cosme bottles these sites separately. Grenache dominates the trio.","needs":[],"certified":true,"series":"rhone","related":"south-rhone-cosme","wineIds":[27]});
hard.push({"code":"hard-857","tier":2,"name":"Southern Rhône","q":"Which family makes Les Hautes Garrigues at Domaine Santa Duc?","a":"Gras","options":["Gras","Barruol","Avril","Reynaud"],"why":"The Gras family farms Santa Duc in Gigondas. Les Hautes Garrigues takes its name from a historic part of the estate.","needs":[],"certified":true,"series":"rhone","related":"south-rhone-santa","wineIds":[27]});
hard.push({"code":"hard-858","tier":2,"name":"Tasting","q":"How does Montirius age its Gigondas Terre des Aînés before bottling?","a":"Two winters in cement vats","options":["Two winters in cement vats","One winter in stainless steel","Two winters in old oak vats","One winter in cement and one in steel"],"why":"Montirius specifies two winters in cement vats before bottle aging. The wine sees no oak.","needs":[],"certified":true,"series":"rhone","related":"south-rhone-mont","wineIds":[27]});
hard.push({"code":"hard-859","tier":2,"name":"Southern Rhône","q":"Montirius lists 80% Grenache for Terre des Aînés. Which grape makes up the other 20%?","a":"Mourvèdre","options":["Mourvèdre","Syrah","Cinsault","Carignan"],"why":"Montirius lists 80% Grenache and 20% Mourvèdre for this Gigondas. The family named it for land passed to the eldest child.","needs":[],"certified":true,"series":"rhone","related":"south-rhone-mont","wineIds":[27]});
hard.push({"code":"hard-860","tier":2,"name":"Choosing a bottle","q":"Two crisp whites, please. Which would give us peach and sea salt first, then green apple and chalk?","a":"Albariño → Chablis","options":["Albariño → Chablis","Albariño → Pouilly-Fumé","Sancerre Blanc → Chablis","Sancerre Blanc → Pouilly-Fumé"],"why":"Our Rías Baixas brings peach, lime and a saline finish. The village Chablis follows with green apple, lemon and a chalky edge.","needs":[0,1,13,14],"certified":true,"series":"cellar-white","related":"hard-wine-5","wineIds":[0,1]});
hard.push({"code":"hard-861","tier":2,"name":"Choosing a bottle","q":"I guessed Loire Sauvignon, but I taste green apple, lemon and chalk. Which white on your list fits better?","a":"Chablis","options":["Chablis","Pouilly-Fumé","Sancerre Blanc","Albariño"],"why":"The green apple and chalky finish match our Chablis. Both Loire Sauvignons on this list show herbs, while our Albariño leans toward peach.","needs":[0,1,13,14],"certified":true,"series":"cellar-white","related":"menu-1","wineIds":[1]});
hard.push({"code":"hard-862","tier":2,"name":"Choosing a bottle","q":"Which two oaked Chardonnays take us from toasted nuts and cream to ripe pear and toast?","a":"Meursault → Pouilly-Fuissé","options":["Meursault → Pouilly-Fuissé","Sonoma Chardonnay → Pouilly-Fuissé","Meursault → Central Coast Chardonnay","Sonoma Chardonnay → Central Coast Chardonnay"],"why":"Our Meursault has yellow apple, nuts and cream. Pouilly-Fuissé adds pear and toast. The nutty Sonoma has more lemon.","needs":[2,3,5,6],"certified":true,"series":"cellar-white","related":"menu-oaked","wineIds":[2,3]});
hard.push({"code":"hard-863","tier":2,"name":"Choosing a bottle","q":"I love the pear in Pinot Grigio. Which Chardonnay on your list keeps the pear and adds toast?","a":"Pouilly-Fuissé","options":["Pouilly-Fuissé","Meursault","Central Coast Chardonnay","Sonoma Chardonnay"],"why":"Our Pouilly-Fuissé has pear and toast. The Meursault has a nuttier finish and the Central Coast bottle has more peach and spice.","needs":[2,3,5,6],"certified":true,"series":"cellar-white","related":"hard-wine-1","wineIds":[3]});
hard.push({"code":"hard-864","tier":2,"name":"Choosing a bottle","q":"Which glasses give us pineapple and butter from California, then creamy apple from Burgundy?","a":"Napa Chardonnay → Meursault","options":["Napa Chardonnay → Meursault","Napa Chardonnay → Pouilly-Fuissé","Central Coast Chardonnay → Meursault","Central Coast Chardonnay → Pouilly-Fuissé"],"why":"Napa gives the tropical fruit and butter in our lineup. Meursault follows with a creamier apple and toasted nut profile. Both see new oak.","needs":[2,3,4,6],"certified":true,"series":"cellar-white","related":"menu-oaked","wineIds":[4,2]});
hard.push({"code":"hard-865","tier":2,"name":"Choosing a bottle","q":"I loved the toasted nuts in that Meursault. Which California Chardonnay adds a little lemon to that?","a":"Sonoma Chardonnay","options":["Sonoma Chardonnay","Meursault","Napa Chardonnay","Central Coast Chardonnay"],"why":"Our Sonoma Chardonnay has ripe lemon and toasted hazelnut. The Central Coast selection shifts toward peach, baked apple and baking spice.","needs":[2,4,5,6],"certified":true,"series":"cellar-white","related":"menu-oaked","wineIds":[5]});
hard.push({"code":"hard-866","tier":2,"name":"Choosing a bottle","q":"Which California Chardonnays would give us baked apple and spice first, then lemon and hazelnut?","a":"Central Coast Chardonnay → Sonoma Chardonnay","options":["Central Coast Chardonnay → Sonoma Chardonnay","Sonoma Chardonnay → Central Coast Chardonnay","Central Coast Chardonnay → Napa Chardonnay","Napa Chardonnay → Sonoma Chardonnay"],"why":"The Central Coast wine has baked apple and spice. Sonoma brings lemon and toasted hazelnut. Napa has pineapple and butter.","needs":[4,5,6],"certified":true,"series":"cellar-white","related":"menu-oaked","wineIds":[6,5]});
hard.push({"code":"hard-867","tier":2,"name":"Choosing a bottle","q":"I’d like a little sweetness with tart apple, quince and honey. Which of your whites fits?","a":"Vouvray Demi-Sec","options":["Vouvray Demi-Sec","Mosel Kabinett","Rheingau Spätlese","Alsace Gewürztraminer"],"why":"The quince and tart apple in our demi-sec Vouvray fit that balance. Our Spätlese also shows honey, but its fruit runs toward ripe peach.","needs":[7,8,11,12],"certified":true,"series":"cellar-white","related":"hard-wine-3","wineIds":[7]});
hard.push({"code":"hard-868","tier":2,"name":"Choosing a bottle","q":"Which two glasses give us roses and ginger with a little sweetness, then a dry white with jasmine?","a":"Alsace Gewürztraminer → Salta Torrontés","options":["Alsace Gewürztraminer → Salta Torrontés","Alsace Gewürztraminer → Mendoza Torrontés","Rheingau Spätlese → Salta Torrontés","Rheingau Spätlese → Mendoza Torrontés"],"why":"Our Alsace Gewürztraminer opens with rose and ginger. Salta Torrontés follows with jasmine and grape aromas but finishes dry.","needs":[8,12,16,17],"certified":true,"series":"cellar-white","related":"menu-aromatic","wineIds":[8,16]});
hard.push({"code":"hard-869","tier":2,"name":"Choosing a bottle","q":"Which flight gives us pear in both whites, with almond in the first and herbs in the second?","a":"Friuli → Trentino-Alto Adige","options":["Friuli → Trentino-Alto Adige","Trentino-Alto Adige → Friuli","Friuli → Chablis","Chablis → Trentino-Alto Adige"],"why":"Our Friuli Pinot Grigio has pear and almond. The one from Trentino-Alto Adige has green pear with alpine herbs.","needs":[1,9,10],"certified":true,"series":"cellar-white","related":"menu-grigio","wineIds":[9,10]});
hard.push({"code":"hard-870","tier":2,"name":"Choosing a bottle","q":"I like the herbs in Sancerre. Which white on your list keeps that note but trades gooseberry for green pear?","a":"Trentino-Alto Adige Pinot Grigio","options":["Trentino-Alto Adige Pinot Grigio","Friuli Pinot Grigio","Sancerre Blanc","Pouilly-Fumé"],"why":"The Trentino-Alto Adige Pinot Grigio shows pear, apple and alpine herbs. The Friuli Pinot Grigio has more lemon peel and almond.","needs":[9,10,13,14],"certified":true,"series":"cellar-white","related":"menu-grigio","wineIds":[10]});
hard.push({"code":"hard-871","tier":2,"name":"Choosing a bottle","q":"Which two off-dry Rieslings would take us from lime and flowers to honey and ripe stone fruit?","a":"Mosel Kabinett → Rheingau Spätlese","options":["Mosel Kabinett → Rheingau Spätlese","Rheingau Spätlese → Mosel Kabinett","Mosel Kabinett → Vouvray Demi-Sec","Vouvray Demi-Sec → Rheingau Spätlese"],"why":"Our Mosel Kabinett has lime and flowers. Our Rheingau Spätlese has peach and honey. Both are off-dry in this flight.","needs":[7,11,12],"certified":true,"series":"cellar-white","related":"menu-sweet","wineIds":[11,12]});
hard.push({"code":"hard-872","tier":2,"name":"Choosing a bottle","q":"I loved the honey in that Vouvray. Which white keeps a little sweetness and trades quince for peach?","a":"Rheingau Spätlese","options":["Rheingau Spätlese","Vouvray Demi-Sec","Mosel Kabinett","Albariño"],"why":"Our Rheingau Riesling has peach, honey and citrus zest. The Albariño has peach too, but it’s dry with a salty finish.","needs":[0,7,11,12],"certified":true,"series":"cellar-white","related":"hard-wine-4","wineIds":[12]});
hard.push({"code":"hard-873","tier":2,"name":"Choosing a bottle","q":"Which flight takes us from a Loire Sauvignon on the west bank to one on the east?","a":"Sancerre Blanc → Pouilly-Fumé","options":["Sancerre Blanc → Pouilly-Fumé","Pouilly-Fumé → Sancerre Blanc","Sancerre Blanc → Marlborough Sauvignon","Marlborough Sauvignon → Pouilly-Fumé"],"why":"Our Sancerre Blanc is the gooseberry-led wine west of the river. Pouilly-Fumé comes from the opposite bank and shows grapefruit and flint.","needs":[13,14,15],"certified":true,"series":"cellar-white","related":"menu-sauvignon","wineIds":[13,14]});
hard.push({"code":"hard-874","tier":2,"name":"Choosing a bottle","q":"I like the stony finish of my Chablis. Which Sauvignon has that same edge with grapefruit?","a":"Pouilly-Fumé","options":["Pouilly-Fumé","Sancerre Blanc","Chablis","Marlborough Sauvignon"],"why":"Our Pouilly-Fumé has grapefruit and flint. The Sancerre shows more gooseberry and lemon, the Marlborough more tropical fruit.","needs":[1,13,14,15],"certified":true,"series":"cellar-white","related":"menu-sauvignon","wineIds":[14]});
hard.push({"code":"hard-875","tier":2,"name":"Choosing a bottle","q":"Which two whites would give us passion fruit and cut grass first, then lemon and gooseberry?","a":"Marlborough Sauvignon → Sancerre Blanc","options":["Marlborough Sauvignon → Sancerre Blanc","Marlborough Sauvignon → Pouilly-Fumé","Albariño → Sancerre Blanc","Albariño → Pouilly-Fumé"],"why":"Our Marlborough Sauvignon has passion fruit and grass. Sancerre has lemon and gooseberry. Pouilly-Fumé shows more grapefruit.","needs":[0,13,14,15],"certified":true,"series":"cellar-white","related":"menu-sauvignon","wineIds":[15,13]});
hard.push({"code":"hard-876","tier":2,"name":"Choosing a bottle","q":"I guessed Muscat from the fresh grape and orange blossom aromas. Which dry white on your list fits?","a":"Salta Torrontés","options":["Salta Torrontés","Mendoza Torrontés","Alsace Gewürztraminer","Rheingau Spätlese"],"why":"Our Torrontés from Salta shows jasmine, fresh grape and orange blossom. The Mendoza example leans toward peach and orange peel.","needs":[8,12,16,17],"certified":true,"series":"cellar-white","related":"hard-wine-17","wineIds":[16]});
hard.push({"code":"hard-877","tier":2,"name":"Choosing a bottle","q":"We’d like peach in both glasses. Which pair starts floral in Argentina and finishes salty in Spain?","a":"Mendoza Torrontés → Albariño","options":["Mendoza Torrontés → Albariño","Salta Torrontés → Albariño","Mendoza Torrontés → Marlborough Sauvignon","Salta Torrontés → Marlborough Sauvignon"],"why":"Our Mendoza Torrontés has peach, white flowers and orange peel. The Galician Albariño echoes the peach but adds lime and a saline finish.","needs":[0,15,16,17],"certified":true,"series":"cellar-white","related":"menu-aromatic","wineIds":[17,0]});
hard.push({"code":"hard-878","tier":2,"name":"Choosing a bottle","q":"Which two leafy reds take us from raspberry and green pepper to red currant and pencil lead?","a":"Chinon Rouge → Bourgueil","options":["Chinon Rouge → Bourgueil","Bourgueil → Chinon Rouge","Chinon Rouge → Haut-Médoc","Haut-Médoc → Bourgueil"],"why":"Our Chinon has raspberry and green pepper. Bourgueil has red currant and graphite. Haut-Médoc also has graphite, with darker fruit.","needs":[18,19,20],"certified":true,"series":"cellar-red","related":"hard-wine-6","wineIds":[18,19]});
hard.push({"code":"hard-879","tier":2,"name":"Choosing a bottle","q":"Which Loire red has that pencil-shaving smell I liked in Bordeaux, with red currant instead of cassis?","a":"Bourgueil","options":["Bourgueil","Chinon Rouge","Haut-Médoc","Graves Rouge"],"why":"The red currant and graphite point to our Bourgueil. The Chinon also uses Cabernet Franc but shows raspberry, violet and pepper.","needs":[18,19,20,21],"certified":true,"series":"cellar-red","related":"menu-loire","wineIds":[19]});
hard.push({"code":"hard-880","tier":2,"name":"Choosing a bottle","q":"Which two Cabernet blends take us from cedar and pencil shavings to tobacco and toast?","a":"Haut-Médoc → Graves Rouge","options":["Haut-Médoc → Graves Rouge","Haut-Médoc → Sonoma Cabernet","Napa Cabernet → Graves Rouge","Napa Cabernet → Sonoma Cabernet"],"why":"Our Haut-Médoc has cedar and pencil shavings. Graves follows with tobacco and toasted wood. The Sonoma Cabernet shares the cedar but adds mint.","needs":[20,21,22,23],"certified":true,"series":"cellar-red","related":"menu-cabernet","wineIds":[20,21]});
hard.push({"code":"hard-881","tier":2,"name":"Choosing a bottle","q":"I like the blackcurrant in this Haut-Médoc. Which other blend keeps that fruit and adds tobacco and toast?","a":"Graves Rouge","options":["Graves Rouge","Haut-Médoc","Napa Cabernet","Paso Cabernet"],"why":"Our Graves Rouge combines cassis with tobacco and toast. The Paso Cabernet also has toast, but its fruit leans toward blackberry.","needs":[20,21,22,24],"certified":true,"series":"cellar-red","related":"menu-cabernet","wineIds":[21]});
hard.push({"code":"hard-882","tier":2,"name":"Choosing a bottle","q":"Which California Cabernets would give us dark cherry and vanilla first, then mint and cedar?","a":"Napa Cabernet → Sonoma Cabernet","options":["Napa Cabernet → Sonoma Cabernet","Sonoma Cabernet → Napa Cabernet","Paso Cabernet → Sonoma Cabernet","Napa Cabernet → Paso Cabernet"],"why":"Our Napa Cabernet has dark cherry and vanilla. Sonoma follows with mint and cedar. The Paso Robles Cabernet leans toward blackberry and toast.","needs":[22,23,24],"certified":true,"series":"cellar-red","related":"menu-cabernet","wineIds":[22,23]});
hard.push({"code":"hard-883","tier":2,"name":"Choosing a bottle","q":"I liked the cedar in that Haut-Médoc. Which California Cabernet gives me cedar with a little mint?","a":"Sonoma Cabernet","options":["Sonoma Cabernet","Napa Cabernet","Paso Cabernet","Haut-Médoc"],"why":"Our Sonoma Cabernet has cassis, cedar and mint. The Napa Cabernet shows dark cherry and vanilla, while Paso Robles adds toast and blackberry.","needs":[20,22,23,24],"certified":true,"series":"cellar-red","related":"menu-cabernet","wineIds":[23]});
hard.push({"code":"hard-884","tier":2,"name":"Choosing a bottle","q":"I love blackberry in Zinfandel. Which Cabernet on your list has that with blackcurrant and toast?","a":"Paso Cabernet","options":["Paso Cabernet","Napa Cabernet","Sonoma Cabernet","Graves Rouge"],"why":"Paso Robles is the blackberry and toast selection among our Cabernets. The Napa Zinfandel also shows blackberry, but its fruit has a raisin edge.","needs":[21,22,23,24],"certified":true,"series":"cellar-red","related":"menu-cabernet","wineIds":[24]});
hard.push({"code":"hard-885","tier":2,"name":"Choosing a bottle","q":"Which reds both smell of violets, with a hint of banana in the first and forest floor in the second?","a":"Beaujolais → Volnay","options":["Beaujolais → Volnay","Beaujolais → Chianti Classico","Chinon Rouge → Volnay","Chinon Rouge → Chianti Classico"],"why":"The banana note points to our carbonic Beaujolais. Volnay keeps the cherry and violet but adds forest floor as we move to Pinot Noir.","needs":[18,25,35,41],"certified":true,"series":"cellar-red","related":"menu-25","wineIds":[25,35]});
hard.push({"code":"hard-886","tier":2,"name":"Choosing a bottle","q":"She likes strawberry and warm spice. I like dark cherry and thyme. Which two reds would you pour in that order?","a":"Châteauneuf-du-Pape → Gigondas","options":["Châteauneuf-du-Pape → Gigondas","Châteauneuf-du-Pape → Crozes-Hermitage","Chianti Classico → Gigondas","Chianti Classico → Crozes-Hermitage"],"why":"Our Châteauneuf has ripe strawberry and warm spice. Our Gigondas has dark cherry, thyme and licorice. Grenache leads both.","needs":[26,27,41,44],"certified":true,"series":"cellar-red","related":"hard-wine-8","wineIds":[26,27]});
hard.push({"code":"hard-887","tier":2,"name":"Choosing a bottle","q":"Northern Rhône Syrah can be peppery for me. Which red farther south has wild herbs and a hint of licorice?","a":"Gigondas","options":["Gigondas","Châteauneuf-du-Pape","Crozes-Hermitage","Saint-Joseph"],"why":"Our Gigondas has the licorice and thyme notes. The other southern blend, Châteauneuf-du-Pape, leans more toward ripe strawberry and warm spice.","needs":[26,27,43,44],"certified":true,"series":"cellar-red","related":"menu-grenache","wineIds":[27]});
hard.push({"code":"hard-888","tier":2,"name":"Choosing a bottle","q":"Which two reds both taste of plum, with violets and blackberry first, then mocha and vanilla?","a":"Malbec → Napa Merlot","options":["Malbec → Napa Merlot","Malbec → Sonoma Merlot","Côte-Rôtie → Napa Merlot","Côte-Rôtie → Sonoma Merlot"],"why":"Our Malbec shows plum, violet and blackberry. The Napa Merlot adds mocha and vanilla. Our Sonoma Merlot has more baking spice.","needs":[28,31,32,42],"certified":true,"series":"cellar-red","related":"menu-28","wineIds":[28,31]});
hard.push({"code":"hard-889","tier":2,"name":"Choosing a bottle","q":"I like cocoa in Merlot but find vanilla a bit much. Which of yours has an earthier finish?","a":"Pomerol","options":["Pomerol","Saint-Émilion","Napa Merlot","Sonoma Merlot"],"why":"The earthy cocoa note belongs to our Pomerol. The Napa Merlot has the closest chocolate-like aroma, but it also shows vanilla.","needs":[29,30,31,32],"certified":true,"series":"cellar-red","related":"hard-wine-7","wineIds":[29]});
hard.push({"code":"hard-890","tier":2,"name":"Choosing a bottle","q":"Can we try a Right Bank red with dried herbs, then one from the Left Bank with cassis and cedar?","a":"Saint-Émilion → Haut-Médoc","options":["Saint-Émilion → Haut-Médoc","Saint-Émilion → Graves Rouge","Pomerol → Haut-Médoc","Pomerol → Graves Rouge"],"why":"Our Saint-Émilion has black cherry and herbs. Haut-Médoc brings cassis and cedar. Our other Left Bank wine shows tobacco and toast.","needs":[20,21,29,30],"certified":true,"series":"cellar-red","related":"menu-merlot","wineIds":[30,20]});
hard.push({"code":"hard-891","tier":2,"name":"Choosing a bottle","q":"Which two Merlot blends both have a chocolate note, starting in California and finishing in France?","a":"Napa Merlot → Pomerol","options":["Napa Merlot → Pomerol","Napa Merlot → Saint-Émilion","Sonoma Merlot → Pomerol","Sonoma Merlot → Saint-Émilion"],"why":"Our Napa Merlot has ripe plum, mocha and vanilla. The Merlot-led Pomerol echoes the chocolate note but adds earth.","needs":[29,30,31,32],"certified":true,"series":"cellar-red","related":"menu-merlot","wineIds":[31,29]});
hard.push({"code":"hard-892","tier":2,"name":"Choosing a bottle","q":"I loved the plum and black cherry in that Saint-Émilion. Which California red adds baking spice to those?","a":"Sonoma Merlot","options":["Sonoma Merlot","Napa Merlot","Napa Cabernet","Saint-Émilion"],"why":"Our Sonoma Merlot is the match. The Napa Merlot also has plum but moves toward mocha and vanilla.","needs":[22,30,31,32],"certified":true,"series":"cellar-red","related":"menu-merlot","wineIds":[32]});
hard.push({"code":"hard-893","tier":2,"name":"Choosing a bottle","q":"Which Italian reds both smell of roses, with a hint of tar in the first and anise in the second?","a":"Barolo → Barbaresco","options":["Barolo → Barbaresco","Barbaresco → Barolo","Barolo → Brunello di Montalcino","Brunello di Montalcino → Barbaresco"],"why":"Our Barolo has rose, sour cherry and tar. Our Barbaresco shares the rose aroma but shows red cherry and anise.","needs":[33,34,40],"certified":true,"series":"cellar-red","related":"hard-wine-11","wineIds":[33,34]});
hard.push({"code":"hard-894","tier":2,"name":"Choosing a bottle","q":"I loved the Nebbiolo near La Morra. Which wine uses the same grape in the hills northeast of Alba?","a":"Barbaresco","options":["Barbaresco","Barolo","Brunello di Montalcino","Chianti Classico"],"why":"La Morra is in Barolo, southwest of Alba. Barbaresco lies northeast of town. Both appellations require pure Nebbiolo.","needs":[33,34,40,41],"certified":true,"series":"cellar-red","related":"hard-wine-14","wineIds":[34]});
hard.push({"code":"hard-895","tier":2,"name":"Choosing a bottle","q":"Which Pinots give us violets and forest floor in Burgundy, then cranberry and earth in the U.S.?","a":"Volnay → Willamette Pinot","options":["Volnay → Willamette Pinot","Volnay → Carneros Pinot","Beaujolais → Willamette Pinot","Beaujolais → Carneros Pinot"],"why":"Our Volnay has violet and forest floor. Willamette Valley adds cranberry to the earthy note. Carneros has cranberry and spice.","needs":[25,35,36,39],"certified":true,"series":"cellar-red","related":"hard-wine-10","wineIds":[35,39]});
hard.push({"code":"hard-896","tier":2,"name":"Choosing a bottle","q":"I like the cranberry in your Oregon Pinot. Which California Pinot keeps that fruit with a spicier finish?","a":"Carneros Pinot","options":["Carneros Pinot","Sonoma Pinot","Central Coast Pinot","Willamette Pinot"],"why":"Our Carneros Pinot has cranberry and red cherry with a touch of spice. Sonoma shows clove, too, but the fruit runs to raspberry and cherry.","needs":[36,37,38,39],"certified":true,"series":"cellar-red","related":"menu-pinot","wineIds":[36]});
hard.push({"code":"hard-897","tier":2,"name":"Choosing a bottle","q":"I like raspberry and clove. My date likes wild strawberry and herbs. Which California Pinots fit us in order?","a":"Sonoma Pinot → Central Coast Pinot","options":["Sonoma Pinot → Central Coast Pinot","Sonoma Pinot → Carneros Pinot","Carneros Pinot → Central Coast Pinot","Central Coast Pinot → Sonoma Pinot"],"why":"Our Sonoma Pinot gives the raspberry and clove. The Central Coast Pinot has wild strawberry and dried herbs. Both also show cherry.","needs":[36,37,38],"certified":true,"series":"cellar-red","related":"menu-pinot","wineIds":[37,38]});
hard.push({"code":"hard-898","tier":2,"name":"Choosing a bottle","q":"Which of your California Pinots has wild strawberry, cherry and dried herbs?","a":"Central Coast Pinot","options":["Central Coast Pinot","Sonoma Pinot","Volnay","Willamette Pinot"],"why":"Our Central Coast Pinot shows wild strawberry and dried herbs. Santa Barbara County is part of the Central Coast, well south of Sonoma County.","needs":[35,37,38,39],"certified":true,"series":"cellar-red","related":"menu-pinot","wineIds":[38]});
hard.push({"code":"hard-899","tier":2,"name":"Choosing a bottle","q":"Which flight takes us from tart cherry and earth in Oregon to raspberry and clove in California?","a":"Willamette Pinot → Sonoma Pinot","options":["Willamette Pinot → Sonoma Pinot","Willamette Pinot → Central Coast Pinot","Carneros Pinot → Sonoma Pinot","Carneros Pinot → Central Coast Pinot"],"why":"Willamette Valley gives the earthy first glass. Our Sonoma Pinot has raspberry and clove. The Central Coast wine finishes herbal.","needs":[36,37,38,39],"certified":true,"series":"cellar-red","related":"menu-pinot","wineIds":[39,37]});
hard.push({"code":"hard-900","tier":2,"name":"Choosing a bottle","q":"Which two reds take us from dried cherry and leather to sour cherry and oregano?","a":"Brunello di Montalcino → Chianti Classico","options":["Brunello di Montalcino → Chianti Classico","Brunello di Montalcino → Barbaresco","Rioja Gran Reserva → Chianti Classico","Rioja Gran Reserva → Barbaresco"],"why":"Brunello brings dried cherry and leather. Our Chianti Classico has sour cherry and oregano. Both showcase Sangiovese.","needs":[34,40,41,49],"certified":true,"series":"cellar-red","related":"hard-wine-15","wineIds":[40,41]});
hard.push({"code":"hard-901","tier":2,"name":"Choosing a bottle","q":"I liked the cherry and violets in that Volnay. Which red keeps both and adds a hint of oregano?","a":"Chianti Classico","options":["Chianti Classico","Volnay","Brunello di Montalcino","Beaujolais"],"why":"Our Chianti Classico is the sour cherry, oregano and violet selection. Brunello is also Tuscan but shows dried cherry, leather and savory herbs.","needs":[25,35,40,41],"certified":true,"series":"cellar-red","related":"menu-sangiovese","wineIds":[41]});
hard.push({"code":"hard-902","tier":2,"name":"Choosing a bottle","q":"Which pair takes us from smoky French Syrah to Australian Shiraz with chocolate, both with blackberry?","a":"Côte-Rôtie → South Australian Shiraz","options":["Côte-Rôtie → South Australian Shiraz","Côte-Rôtie → Victorian Shiraz","Crozes-Hermitage → South Australian Shiraz","Crozes-Hermitage → Victorian Shiraz"],"why":"Our Côte-Rôtie has the violet and smoke. The South Australian Shiraz shares blackberry but adds chocolate and sweet spice. Both use Syrah.","needs":[42,44,45,47],"certified":true,"series":"cellar-red","related":"hard-wine-9","wineIds":[42,45]});
hard.push({"code":"hard-903","tier":2,"name":"Choosing a bottle","q":"I love that black olive smell in Syrah. Which of yours has it with black raspberry and pepper?","a":"Saint-Joseph","options":["Saint-Joseph","Crozes-Hermitage","Côte-Rôtie","Western Australian Shiraz"],"why":"Our Saint-Joseph gives black raspberry, pepper and olive. Crozes-Hermitage is also peppery but has a broader black-fruit and herb profile.","needs":[42,43,44,46],"certified":true,"series":"cellar-red","related":"menu-syrah","wineIds":[43]});
hard.push({"code":"hard-904","tier":2,"name":"Choosing a bottle","q":"Which Syrahs let us start on the east bank of the Rhône, then cross to the vineyards around Mauves?","a":"Crozes-Hermitage → Saint-Joseph","options":["Crozes-Hermitage → Saint-Joseph","Crozes-Hermitage → Côte-Rôtie","Saint-Joseph → Crozes-Hermitage","Côte-Rôtie → Saint-Joseph"],"why":"Crozes-Hermitage lies on the east bank near Tain. Mauves is on the west bank in Saint-Joseph. Côte-Rôtie is farther north.","needs":[42,43,44],"certified":true,"series":"cellar-red","related":"hard-wine-16","wineIds":[44,43]});
hard.push({"code":"hard-905","tier":2,"name":"Choosing a bottle","q":"I like blackberry and sweet spice. Which rich red on your list finishes with chocolate instead of pepper?","a":"South Australian Shiraz","options":["South Australian Shiraz","Western Australian Shiraz","Victorian Shiraz","Napa Zinfandel"],"why":"Our South Australian Shiraz has blackberry, chocolate and sweet spice. Both the Victorian and Western Australian bottlings feature pepper.","needs":[45,46,47,50],"certified":true,"series":"cellar-red","related":"menu-syrah","wineIds":[45]});
hard.push({"code":"hard-906","tier":2,"name":"Choosing a bottle","q":"Which peppery Shiraz would you pour first for plum and toasted spice, then for blackberry and clove?","a":"Western Australia → Victoria","options":["Western Australia → Victoria","Victoria → Western Australia","Western Australia → South Australia","South Australia → Victoria"],"why":"Our Western Australian Shiraz has plum, pepper and toasted spice. Victoria gives us blackberry, pepper and clove.","needs":[45,46,47],"certified":true,"series":"cellar-red","related":"menu-syrah","wineIds":[46,47]});
hard.push({"code":"hard-907","tier":2,"name":"Choosing a bottle","q":"I liked the pepper in your Western Australian Shiraz. Which other one adds blackberry and clove?","a":"Victorian Shiraz","options":["Victorian Shiraz","Western Australian Shiraz","South Australian Shiraz","Saint-Joseph"],"why":"Our Victorian Shiraz has blackberry, pepper and clove. Western Australia gives us plum and toasted spice, South Australia chocolate.","needs":[43,45,46,47],"certified":true,"series":"cellar-red","related":"menu-syrah","wineIds":[47]});
hard.push({"code":"hard-908","tier":2,"name":"Choosing a bottle","q":"Which pair stays in one region and takes us from fresh cherry and vanilla to dried strawberry and leather?","a":"Rioja Reserva → Rioja Gran Reserva","options":["Rioja Reserva → Rioja Gran Reserva","Rioja Gran Reserva → Rioja Reserva","Rioja Reserva → Brunello di Montalcino","Brunello di Montalcino → Rioja Gran Reserva"],"why":"On our list, the Reserva has red cherry, vanilla and dill. The Gran Reserva shows more dried fruit, leather and coconut.","needs":[40,48,49],"certified":true,"series":"cellar-red","related":"hard-wine-13","wineIds":[48,49]});
hard.push({"code":"hard-909","tier":2,"name":"Choosing a bottle","q":"I liked the leather in that Brunello. Which other red has a similar note with a hint of coconut from oak?","a":"Rioja Gran Reserva","options":["Rioja Gran Reserva","Rioja Reserva","Brunello di Montalcino","Châteauneuf-du-Pape"],"why":"Our Rioja Gran Reserva has that combination. The Rioja Reserva also sees American oak but shows a fresher cherry profile with dill.","needs":[26,40,48,49],"certified":true,"series":"cellar-red","related":"menu-rioja","wineIds":[49]});
hard.push({"code":"hard-910","tier":2,"name":"Choosing a bottle","q":"We’d like blackberry in both reds. Which pair gives us raisin and pepper first, then raspberry jam?","a":"Napa Zinfandel → Sonoma Zinfandel","options":["Napa Zinfandel → Sonoma Zinfandel","Sonoma Zinfandel → Napa Zinfandel","Napa Zinfandel → South Australian Shiraz","South Australian Shiraz → Sonoma Zinfandel"],"why":"Our Napa Zin has blackberry, raisin and pepper. The Sonoma Zin adds raspberry preserves. The Shiraz has more chocolate.","needs":[45,50,51],"certified":true,"series":"cellar-red","related":"menu-zinfandel","wineIds":[50,51]});
hard.push({"code":"hard-911","tier":2,"name":"Choosing a bottle","q":"From the same county as your minty Cabernet, which rich red tastes more of berry preserves than plums?","a":"Sonoma Zinfandel","options":["Sonoma Zinfandel","Napa Zinfandel","Sonoma Merlot","Napa Merlot"],"why":"The minty Cabernet comes from Sonoma. Our Sonoma Zinfandel has raspberry preserves, while the Merlot has plum and baking spice.","needs":[31,32,50,51],"certified":true,"series":"cellar-red","related":"hard-wine-19","wineIds":[51]});
;
/* drinks.js */
// Beverage questions use permanent IDs for saved tables, rotation and the study journal.
const drinks=[
{"code":"bar-beer-ipa","tier":0,"name":"Beer & cider","drink":"beer","q":"I’d like a hoppy ale. Which of these beers would you pour?","a":"American IPA","options":["American IPA","Czech Pilsner","Munich Helles","Märzen"],"why":"IPA stands for India pale ale. Our American IPA has a bold hop flavor. The other three are lagers.","needs":[],"shared":["American IPA","Czech Pilsner","Munich Helles","Märzen"],"advice":true},
{"code":"bar-beer-grain","tier":0,"name":"Beer & cider","drink":"beer","q":"Which grain do brewers use as the base for most beers?","a":"Barley","options":["Barley","Wheat","Rye","Oats"],"why":"Most brewers start with malted barley. They may add other grains like wheat, oats or rye.","needs":[]},
{"code":"bar-beer-ferment","tier":0,"name":"Beer & cider","drink":"beer","q":"When you brew beer, what does the yeast turn into alcohol?","a":"Sugar from the grain","options":["Sugar from the grain","Starch in the grain","Oil from the hops","Protein from the malt"],"why":"Brewers first break down grain starch into sugars. Yeast then turns those sugars into alcohol and carbon dioxide.","needs":[]},
{"code":"bar-beer-lagering","tier":0,"name":"Beer & cider","drink":"beer","q":"The brewer says this beer was lagered for six weeks. What happened during that time?","a":"It rested in the cold","options":["It rested in the cold","It aged in oak","It fermented in the bottle","It soaked with fresh hops"],"why":"Lagering means letting beer mature at a low temperature. It helps the beer clear and the flavors mellow.","needs":[]},
{"code":"bar-beer-water","tier":0,"name":"Beer & cider","drink":"beer","q":"Why might the same beer taste different if the brewer switches from soft water to hard water?","a":"Different mineral levels","options":["Different mineral levels","More sugar in the water","More bubbles in the water","Different amounts of yeast"],"why":"Hard water has more dissolved minerals such as calcium and magnesium. Water chemistry can affect how a beer tastes.","needs":[]},
{"code":"bar-beer-head","tier":0,"name":"Beer & cider","drink":"beer","q":"Why tilt the glass at first and then straighten it as you pour my beer?","a":"To control the foam","options":["To control the foam","To bring out the bitterness","To stir up the yeast","To let all the fizz escape"],"why":"Tilting the glass slows the buildup of foam. Straightening it toward the end helps form a head.","needs":[],"advice":true},
{"code":"bar-beer-wheat","tier":1,"name":"Beer & cider","drink":"beer","q":"I loved that cloudy Belgian wheat beer with orange peel and coriander. Which style was it?","a":"Witbier","options":["Witbier","Hefeweizen","Berliner Weisse","American Wheat Beer"],"why":"Witbier is a Belgian wheat ale traditionally spiced with coriander and citrus peel. A Hefeweizen gets many of its aromas from yeast.","needs":[],"advice":true,"shared":["Witbier","Hefeweizen","Berliner Weisse","American Wheat Beer"]},
{"code":"bar-beer-porter","tier":1,"name":"Beer & cider","drink":"beer","q":"I’d like a dark ale with chocolate notes and less roast than an Irish stout. Which would you pour?","a":"English Porter","options":["English Porter","Irish Extra Stout","American Stout","Munich Dunkel"],"why":"English porter often shows chocolate and a soft roast. The two stouts tend toward a stronger roast, and Munich Dunkel is a lager.","needs":[],"advice":true,"shared":["English Porter","Irish Extra Stout","American Stout","Munich Dunkel"]},
{"code":"bar-beer-bock","tier":1,"name":"Beer & cider","drink":"beer","q":"I’d like a strong, dark German lager with rich, bready malt and little hop aroma. What would you suggest?","a":"Doppelbock","options":["Doppelbock","Helles Bock","Munich Dunkel","Schwarzbier"],"why":"Doppelbock combines strength with deep malt richness. Helles Bock is paler, while Dunkel and Schwarzbier tend to be lower in alcohol.","needs":[],"advice":true,"shared":["Doppelbock","Helles Bock","Munich Dunkel","Schwarzbier"]},
{"code":"bar-beer-hazy","tier":1,"name":"Beer & cider","drink":"beer","q":"I like tropical hops and a soft, juicy finish. Which IPA would you recommend?","a":"Hazy IPA","options":["Hazy IPA","West Coast IPA","Black IPA","English IPA"],"why":"A typical hazy IPA emphasizes juicy hop aromas and softer perceived bitterness. Individual breweries vary.","needs":[],"advice":true,"shared":["Hazy IPA","West Coast IPA","Black IPA","English IPA"]},
{"code":"bar-beer-math","tier":1,"name":"Beer & cider","drink":"beer","q":"This 500 mL beer is 5% ABV. How much pure alcohol is in the bottle?","a":"25 mL","options":["25 mL","12.5 mL","50 mL","5 mL"],"why":"Alcohol by volume is a share of the total volume. Five percent of 500 mL is 25 mL.","needs":[]},
{"code":"bar-beer-dark","tier":2,"name":"Beer & cider","drink":"beer","q":"I had a nearly black German lager with a light body, gentle roast and no smoke. What might it have been?","a":"Schwarzbier","options":["Schwarzbier","Doppelbock","Munich Dunkel","Rauchbier"],"why":"Schwarzbier has a restrained roast and a surprisingly light feel. Dunkel leans toward bread crust, Doppelbock toward richer malt.","needs":[],"advice":true,"related":"bar-beer-bock","shared":["Schwarzbier","Doppelbock","Munich Dunkel","Rauchbier"]},
{"code":"bar-beer-double","tier":2,"name":"Beer & cider","drink":"beer","q":"I like American barleywine. What’s paler and drier with intense hops and similar strength?","a":"Double IPA","options":["Double IPA","American Strong Ale","English Barleywine","Belgian Tripel"],"why":"Double IPA puts hops up front and finishes fairly dry. The other strong ales lean more toward malt or spicy yeast aromas.","needs":[],"advice":true,"related":"bar-beer-hazy","shared":["Double IPA","American Strong Ale","English Barleywine","Belgian Tripel"]},
{"code":"bar-beer-ale-pair","tier":2,"name":"Beer & cider","drink":"beer","q":"Which pale German ale is top-fermented and then conditioned cold for a crisp finish?","a":"Kölsch","options":["Kölsch","Altbier","Munich Helles","German Pils"],"why":"Kölsch is a pale ale from Cologne with a cold conditioning period. Altbier is darker. Helles and German Pils are lagers.","needs":[],"advice":true,"related":"intro16-139","shared":["Kölsch","Altbier","Munich Helles","German Pils"]},
{"code":"bar-beer-heat","tier":1,"name":"Beer & cider","drink":"beer","q":"We watched the maltster dry sprouted barley with warm air. What’s that step called?","a":"Kilning","options":["Kilning","Steeping","Roasting","Germination"],"why":"Kilning dries the germinated grain, stops its growth and develops malt color and flavor.","needs":[],"certified":true,"advice":true,"related":"medium-285"},
{"code":"bar-beer-glass","tier":1,"name":"Beer & cider","drink":"beer","q":"Which beer traditionally comes in a tall glass with a narrow waist and flared top?","a":"Hefeweizen","options":["Hefeweizen","Kölsch","Belgian Tripel","English Bitter"],"why":"A tall Weizen glass gives a German wheat beer room for its generous head. The shape also shows off its cloudy appearance.","needs":[],"certified":true,"advice":true,"shared":["Hefeweizen","Kölsch","Belgian Tripel","English Bitter"]},
{"code":"bar-beer-clean","tier":1,"name":"Beer & cider","drink":"beer","q":"Bubbles are sticking in patches all over the inside of my pint glass. What would you check first?","a":"Residue on the glass walls","options":["Residue on the glass walls","A tiny etched mark at the base","The beer’s serving pressure","The temperature of the keg"],"why":"Patches clinging to the wall can signal residue. A regular stream of bubbles from an intentionally etched mark is a different matter.","needs":[],"certified":true,"related":"bar-beer-glass"},
{"code":"bar-beer-lauter","tier":2,"name":"Beer & cider","drink":"beer","q":"The brewers separated sweet wort from the grain after mashing. What’s that step called?","a":"Lautering","options":["Lautering","Sparging","Whirlpooling","Conditioning"],"why":"Lautering separates the wort from the grain bed. Sparging is the more specific step of rinsing that grain to recover extra sugar.","needs":[],"certified":true,"related":"medium-286"},
{"code":"bar-beer-duvel","tier":2,"name":"Beer & cider","drink":"beer","q":"I’d like to serve Duvel in the brewery’s own style of glass. Which shape should I use?","a":"A stemmed tulip","options":["A stemmed tulip","A tall, straight flute","A wide, shallow coupe","A flared wheat beer vase"],"why":"Duvel uses a stemmed tulip with a broad bowl and room at the top for the beer’s head.","needs":[],"certified":true},
{"code":"bar-beer-maine","tier":2,"name":"Beer & cider","drink":"beer","q":"I had a Belgian-style wheat beer called White in Portland, Maine. Which brewery makes it?","a":"Allagash","options":["Allagash","Oxbow","Maine Beer Company","Bissell Brothers"],"why":"Allagash White is the Portland brewery’s Belgian-style wheat beer, brewed with coriander and Curaçao orange peel.","needs":[],"certified":true,"related":"bar-beer-wheat"},
{"code":"bar-beer-torpedo","tier":2,"name":"Beer & cider","drink":"beer","q":"Who makes Torpedo Extra IPA, named for a piece of dry-hopping equipment?","a":"Sierra Nevada","options":["Sierra Nevada","Stone","Lagunitas","Firestone Walker"],"why":"Sierra Nevada names Torpedo after its Hop Torpedo, a device used to extract hop aroma during dry hopping.","needs":[],"certified":true},
{"code":"bar-beer-keg","tier":2,"name":"Beer & cider","drink":"beer","q":"If we lose 10% of a 992-ounce keg to foam and spills, how many full 16-ounce pints can we pour?","a":"55","options":["55","56","60","62"],"why":"After losing 99.2 ounces we have 892.8 left. That’s 55 full pints with 12.8 ounces left over.","needs":[],"certified":true},
{"code":"bar-beer-event","tier":2,"name":"Beer & cider","drink":"beer","q":"A $188 keg gives me sixty 16-ounce pints after waste. At the same loss, what does a 12-ounce pour cost?","a":"$2.35","options":["$2.35","$2.27","$3.13","$4.18"],"why":"Sixty pints give us 960 usable ounces. That’s eighty 12-ounce pours, so $188 divided by 80 comes to $2.35 each.","needs":[],"certified":true,"related":"bar-beer-keg"},
{"code":"bar-cider-perry","tier":0,"name":"Beer & cider","drink":"cider","q":"I love pears. Which of these is made by fermenting pear juice?","a":"Perry","options":["Perry","Dry Apple Cider","English Cider","Pétillant Cider"],"why":"Perry is the pear counterpart to traditional apple cider. Both get their alcohol from fermenting fruit juice.","needs":[],"supplement":true,"shared":["Perry","Dry Apple Cider","English Cider","Pétillant Cider"],"advice":true},
{"code":"bar-cider-fizz","tier":0,"name":"Beer & cider","drink":"cider","q":"I see “pétillant” on the cider list. What does that tell me?","a":"A gentle fizz","options":["A gentle fizz","A completely still cider","A pronounced sweetness","A bone-dry finish"],"why":"Pétillant means lightly sparkling. You can have that gentle fizz in a dry cider or a sweet one.","needs":[],"supplement":true},
{"code":"bar-cider-ice","tier":1,"name":"Beer & cider","drink":"cider","q":"How do Québec ice cider makers concentrate the apples or juice before fermentation?","a":"By using natural winter cold","options":["By using natural winter cold","By cooking the juice down to a syrup","By drying apples on racks indoors","By concentrating the juice under vacuum"],"why":"Natural winter cold freezes water in the apples or juice. Separating out ice leaves a more concentrated juice for fermentation.","needs":[],"supplement":true},
{"code":"bar-cider-asturias","tier":1,"name":"Beer & cider","drink":"cider","q":"In Asturias our server held the cider bottle high above the glass. Why?","a":"To aerate the cider as it lands","options":["To aerate the cider as it lands","To leave more sediment in the bottle","To measure the pour by the height of the foam","To keep as much carbonation as possible"],"why":"The high pour, or escanciado, briefly aerates the cider and releases its aromas. Servers pour a little at a time.","needs":[],"supplement":true},
{"code":"bar-cider-apple","tier":2,"name":"Beer & cider","drink":"cider","q":"I like the grip in English cider. Which two classes of cider apples are both high in tannin?","a":"Bittersweet and bittersharp","options":["Bittersweet and bittersharp","Bittersweet and sharp","Sweet and bittersharp","Sweet and sharp"],"why":"Bittersweets and bittersharps are the two high-tannin groups. Bittersharps also bring more acidity.","needs":[],"supplement":true},
{"code":"bar-cider-keeve","tier":2,"name":"Beer & cider","drink":"cider","q":"The cidermaker used keeving to retain some sweetness. How does that slow the yeast?","a":"It takes nutrients out of the juice","options":["It takes nutrients out of the juice","It chills the juice close to freezing","It raises the alcohol with apple brandy","It heats the juice to stop fermentation"],"why":"Keeving removes nutrients from the juice, slowing yeast activity. That can leave some apple sugar in the finished cider.","needs":[],"certified":true,"supplement":true},
{"code":"bar-cider-pear","tier":2,"name":"Beer & cider","drink":"cider","q":"All the fermentable sugar is gone from this perry. What natural part of the pear can still taste sweet?","a":"Sorbitol","options":["Sorbitol","Glucose","Sucrose","Fructose"],"why":"Pears contain sorbitol, a sweet sugar alcohol. Typical brewing yeasts leave it behind even after they consume the sugars.","needs":[],"certified":true,"supplement":true,"related":"bar-cider-perry"},
{"code":"bar-sake-origin","tier":0,"name":"Sake","drink":"sake","q":"We’d love to visit a traditional sake brewery. Which country is the home of sake?","a":"Japan","options":["Japan","South Korea","China","Thailand"],"why":"Sake is a traditional Japanese rice drink. Today you can also find breweries making it in other countries.","needs":[]},
{"code":"bar-sake-process","tier":0,"name":"Sake","drink":"sake","q":"How does sake get most of its alcohol?","a":"Yeast ferments sugars from the rice","options":["Yeast ferments sugars from the rice","A distiller concentrates it in a still","A brewer adds a distilled spirit","A brewer steams the rice"],"why":"Like beer, sake gets most of its alcohol from fermentation. Some styles also include a little distilled alcohol.","needs":[],"related":"medium-297"},
{"code":"bar-sake-strength","tier":0,"name":"Sake","drink":"sake","q":"Which of these drinks is closest in alcohol content to a typical sake?","a":"Wine at 15% ABV","options":["Wine at 15% ABV","Beer at 5% ABV","Whisky at 40% ABV","A light cider at 3% ABV"],"why":"Many sakes are around 15% alcohol by volume, close to a fuller wine. Check the label for the bottle’s strength.","needs":[]},
{"code":"bar-sake-taste","tier":0,"name":"Sake","drink":"sake","q":"I usually order a crisp white. How might a dry sake taste different?","a":"Less tart and more savory","options":["Less tart and more savory","More tart and more tannic","More tart and less savory","Less tart and more tannic"],"why":"Sake usually has less acidity than white wine. It can have a savory quality called umami.","needs":[],"advice":true},
{"code":"bar-sake-steam","tier":1,"name":"Sake","drink":"sake","q":"Why steam the rice for sake instead of boiling it?","a":"To control how much water the grains absorb","options":["To control how much water the grains absorb","To wash away the outer layer of protein","To convert all the starch directly into sugar","To dry the rice before it’s milled"],"why":"Steaming cooks the rice while controlling moisture and texture. The brewer can then use it for koji or the main mash.","needs":[]},
{"code":"bar-sake-milling","tier":1,"name":"Sake","drink":"sake","q":"What does a sake brewer remove by polishing the rice?","a":"The outer layers rich in fats and proteins","options":["The outer layers rich in fats and proteins","The starchy center of the grain","The natural sugars on the grain’s surface","The oils concentrated in the center"],"why":"Polishing removes the outer layers, leaving more of the starchy core. It can help produce a delicate style.","needs":[]},
{"code":"bar-sake-honjozo","tier":1,"name":"Sake","drink":"sake","q":"What can a small addition of distilled alcohol do for the aroma and finish of Honjozo?","a":"Brings out aromas and lightens the finish","options":["Brings out aromas and lightens the finish","Adds sweetness and makes the sake richer","Builds acidity and sharpens the finish","Tones down aromas and thickens the texture"],"why":"A small addition of brewer’s alcohol can help release fragrant compounds from the mash and give Honjozo a lighter finish.","needs":[],"related":"medium-301"},
{"code":"bar-sake-ginjo","tier":1,"name":"Sake","drink":"sake","q":"I’d like to try an aged sake. Which term on your list should I look for?","a":"Koshu","options":["Koshu","Genshu","Nigori","Namazake"],"why":"Koshu means aged sake. The exact age and flavor can vary, so it’s worth asking how long the brewery kept it.","needs":[],"shared":["Koshu","Genshu","Nigori","Namazake"],"advice":true},
{"code":"bar-sake-fruit","tier":2,"name":"Sake","drink":"sake","q":"This sake smells of banana and apple. Which family of fermentation compounds gives it those aromas?","a":"Esters","options":["Esters","Volatile acids","Higher alcohols","Sulfur compounds"],"why":"Yeast produces fruity esters during fermentation. Isoamyl acetate is especially associated with the banana note.","needs":[],"advice":true},
{"code":"bar-sake-roles","tier":2,"name":"Sake","drink":"sake","q":"What’s the purpose of the shubo at a sake brewery?","a":"Building up yeast for the main mash","options":["Building up yeast for the main mash","Growing mold on the steamed rice","Separating sake from the rice solids","Adjusting the strength before bottling"],"why":"Shubo, also called moto, is the fermentation starter. It builds a healthy population of yeast for the main mash.","needs":[],"related":"bar-sake-kimoto"},
{"code":"bar-sake-masu","tier":1,"name":"Sake","drink":"sake","q":"In Japan they served my sake in a square wooden box. What’s it called?","a":"Masu","options":["Masu","Tokkuri","Ochoko","Sakazuki"],"why":"A masu is a traditional measuring box also used to serve sake. A tokkuri is a flask, and ochoko and sakazuki are drinking cups.","needs":[],"certified":true},
{"code":"bar-sake-cedar","tier":1,"name":"Sake","drink":"sake","q":"I liked the cedar aroma in a cask-aged sake. Which style should I order?","a":"Taruzake","options":["Taruzake","Genshu","Namazake","Nigori"],"why":"Taruzake has taken on aroma from a wooden cask, traditionally cedar. The other terms refer to dilution, pasteurization or cloudiness.","needs":[],"certified":true,"shared":["Taruzake","Genshu","Namazake","Nigori"],"advice":true},
{"code":"bar-sake-heat","tier":1,"name":"Sake","drink":"sake","q":"I like sake gently warmed to about 104°F (40°C). How would I ask for it in Japanese?","a":"Nuru-kan","options":["Nuru-kan","Atsu-kan","Jō-kan","Hiya"],"why":"Nuru-kan is about 40°C, or 104°F. Jō-kan is warmer at about 45°C and atsu-kan warmer still at about 50°C.","needs":[],"certified":true,"advice":true,"related":"intro16-141"},
{"code":"bar-sake-strength-word","tier":1,"name":"Sake","drink":"sake","q":"My sake says genshu. Which step has the brewer usually skipped?","a":"Diluting the finished sake with water","options":["Diluting the finished sake with water","Pressing the fermented rice mash","Polishing the rice before steaming","Heating the sake for pasteurization"],"why":"Genshu generally goes into the bottle without dilution. It can taste fuller, though its alcohol level varies.","needs":[],"certified":true},
{"code":"bar-sake-junmai","tier":2,"name":"Sake","drink":"sake","q":"This sake says Junmai even though 75% of each rice grain remains. How is that allowed?","a":"Basic Junmai has no fixed polishing limit","options":["Basic Junmai has no fixed polishing limit","Local rice qualifies for a 75% limit","Junmai allows 80% if the sake is unfiltered","The 75% tells us how much was removed"],"why":"Plain Junmai no longer has a fixed numerical milling limit. Junmai Ginjo and Junmai Daiginjo still have specific limits.","needs":[],"certified":true,"related":"hard-235"},
{"code":"bar-sake-compare","tier":2,"name":"Sake","drink":"sake","q":"For Honjozo and Junmai Ginjo, what’s the highest percentage of the rice that can remain after polishing?","a":"70% then 60%","options":["70% then 60%","60% then 70%","70% then 50%","60% then 50%"],"why":"Seimaibuai is the percentage of rice weight left. Honjozo permits up to 70% remaining. Ginjo and Junmai Ginjo allow up to 60%.","needs":[],"certified":true,"related":"hard-235"},
{"code":"bar-sake-smv","tier":2,"name":"Sake","drink":"sake","q":"Two sakes have similar alcohol and acidity. With meter values of +6 and −4, which should taste drier and why?","a":"The +6, which indicates lower density","options":["The +6, which indicates lower density","The −4, which indicates lower density","The +6, which indicates higher density","The −4, which indicates higher density"],"why":"A higher sake meter value indicates lower density and often a drier impression. Alcohol, acidity and aroma also affect perceived sweetness.","needs":[],"certified":true},
{"code":"bar-sake-kimoto","tier":2,"name":"Sake","drink":"sake","q":"Which step in making a Kimoto sake starter do Yamahai brewers skip?","a":"Mashing steamed rice and koji together by hand","options":["Mashing steamed rice and koji together by hand","Steaming the rice before use","Growing koji on the rice","Building acidity with lactic acid bacteria"],"why":"Yamahai omits the labor of mashing the starter rice and koji into a paste. Both methods rely on lactic acid bacteria to build acidity.","needs":[],"certified":true},
{"code":"bar-sake-stages","tier":2,"name":"Sake","drink":"sake","q":"What do sake brewers add at each of the three stages of building the main mash?","a":"Steamed rice, koji and water","options":["Steamed rice, koji and water","Steamed rice, yeast and water","Steamed rice, koji and brewer’s alcohol","Steamed rice, yeast and lactic acid"],"why":"The three-stage process is called sandan-jikomi. Gradual additions of steamed rice, koji and water let the yeast population keep pace.","needs":[],"certified":true},
{"code":"bar-brown-scotchgrain","tier":0,"name":"Spirits","drink":"spirits","q":"What grain goes into a single malt Scotch?","a":"Malted barley","options":["Malted barley","Malted rye","Malted wheat","Malted oats"],"why":"Single malt Scotch uses malted barley. “Single” means the whisky comes from one distillery.","needs":[],"related":"hard-168"},
{"code":"bar-brown-scotch","tier":0,"name":"Spirits","drink":"spirits","q":"We want to try whisky where it’s made. Where should we go for Scotch?","a":"Scotland","options":["Scotland","Ireland","Canada","Japan"],"why":"Scotch whisky has to be made and matured in Scotland.","needs":[],"advice":true},
{"code":"bar-brown-bourbon","tier":0,"name":"Spirits","drink":"spirits","q":"I’ve heard bourbon has to come from Kentucky. Where can it actually be made?","a":"Anywhere in the United States","options":["Anywhere in the United States","Only in Kentucky","Anywhere in North America","Only in Kentucky or Tennessee"],"why":"Bourbon is an American whiskey. Kentucky makes a lot of it, but distillers in other states make it too.","needs":[],"related":"intro16-147"},
{"code":"bar-brown-cognac","tier":0,"name":"Spirits","drink":"spirits","q":"Which country makes the brandy called Cognac?","a":"France","options":["France","Spain","Italy","Portugal"],"why":"Cognac is a French grape brandy. Its name tells you where it was made.","needs":[]},
{"code":"bar-brown-scotchage","tier":1,"name":"Spirits","drink":"spirits","q":"My Scotch spent time in oak and then years in my cabinet. Which time counts toward its age?","a":"Only the time in cask","options":["Only the time in cask","Only the time in bottle","Time in cask and bottle combined","Only time in the final cask"],"why":"Scotch matures in oak. A 12-year-old Scotch kept at home for five years is still a 12-year-old whisky.","needs":[],"certified":true},
{"code":"bar-brown-rye","tier":1,"name":"Spirits","drink":"spirits","q":"I’d like an American whiskey with a peppery kick. Which one has more rye than corn in the mash?","a":"American Rye","options":["American Rye","High-Rye Bourbon","Straight Bourbon","American Single Malt"],"why":"Rye is the largest part of the mash in American Rye. Even a high-rye bourbon is still mostly corn.","needs":[],"shared":["American Rye","High-Rye Bourbon","Straight Bourbon","American Single Malt"],"advice":true},
{"code":"bar-brown-blend","tier":1,"name":"Spirits","drink":"spirits","q":"My blended Scotch says 12 years old. Which whisky in the blend sets that age?","a":"The age of the youngest whisky","options":["The age of the youngest whisky","The age of the oldest whisky","The age of the largest component","The average age of the whiskies"],"why":"The stated age is the youngest whisky’s time maturing in cask. The blend may also contain older whisky.","needs":[],"related":"bar-brown-scotchage"},
{"code":"bar-brown-region","tier":1,"name":"Spirits","drink":"spirits","q":"Which two French departments make up the heart of Cognac country?","a":"Charente and Charente-Maritime","options":["Charente and Charente-Maritime","Gironde and Charente-Maritime","Charente and Dordogne","Gers and Lot-et-Garonne"],"why":"Most of the Cognac area lies in the two Charentes. It also reaches into parts of Dordogne and Deux-Sèvres.","needs":[],"related":"bar-brown-cognac"},
{"code":"bar-brown-malt","tier":1,"name":"Spirits","drink":"spirits","q":"Besides the cask, what can a Scotch producer use to adjust the color?","a":"Plain caramel coloring","options":["Plain caramel coloring","A little aged sherry","Concentrated malt syrup","An infusion of oak chips"],"why":"Plain caramel coloring can even out the color of Scotch. Cask type matters too, so darker whisky isn’t always older.","needs":[],"certified":true},
{"code":"bar-brown-vintage","tier":1,"name":"Spirits","drink":"spirits","q":"My Armagnac says 1985 but was bottled much later. What does 1985 tell me?","a":"The year of the grape harvest","options":["The year of the grape harvest","The year the cask was made","The year the spirit left the cask","The year the blend was assembled"],"why":"A vintage Armagnac comes from one harvest. Its bottling date can be much later and helps show how long it matured before bottling.","needs":[]},
{"code":"bar-brown-straight","tier":2,"name":"Spirits","drink":"spirits","q":"How many months in barrel does the word straight on a U.S. bourbon label guarantee?","a":"24 months","options":["24 months","18 months","36 months","48 months"],"why":"Straight bourbon spends at least two years in new charred oak. Bourbon without the straight designation has no fixed minimum age.","needs":[],"certified":true},
{"code":"bar-brown-threshold","tier":2,"name":"Spirits","drink":"spirits","q":"A distiller uses five parts corn, four parts rye and one part malted barley. Is that enough corn for bourbon?","a":"No, it needs at least 51%","options":["No, it needs at least 51%","Yes, 50% is the cutoff","No, it needs at least 60%","Yes, corn just has to be the largest share"],"why":"At least 51% of the grain mixture must be corn. Exactly half falls one percentage point short.","needs":[],"related":"intro16-147"},
{"code":"bar-brown-xo-label","tier":2,"name":"Spirits","drink":"spirits","q":"In a VSOP Cognac, how long has the youngest spirit spent in oak at a minimum?","a":"Four years","options":["Four years","Two years","Six years","Ten years"],"why":"VSOP starts at four years for the youngest eau-de-vie. The comparable minimums are two for VS and ten for XO.","needs":[],"certified":true},
{"code":"bar-brown-speyside","tier":1,"name":"Spirits","drink":"spirits","q":"I liked Glenfiddich and The Glenlivet. Which part of Scotland could I visit to see both distilleries?","a":"Speyside","options":["Speyside","Islay","Campbeltown","Lowlands"],"why":"Glenfiddich and The Glenlivet are both in Speyside, in northeastern Scotland.","needs":[],"certified":true},
{"code":"bar-brown-twice","tier":1,"name":"Spirits","drink":"spirits","q":"I saw copper pot stills in Cognac. How many times do they distill the wine?","a":"Twice","options":["Twice","Once","Three times","Four times"],"why":"The Charentais method uses two pot-still runs. The first makes brouillis, and the second yields the heart selected for Cognac.","needs":[],"certified":true},
{"code":"bar-brown-white","tier":1,"name":"Spirits","drink":"spirits","q":"My Blanche Armagnac is clear. What does it rest in before bottling?","a":"An inert tank such as stainless steel","options":["An inert tank such as stainless steel","A lightly toasted new oak barrel","A well-used Armagnac cask","An uncharred chestnut barrel"],"why":"Blanche Armagnac rests in inert containers so it stays clear and retains a fresh, fruity character.","needs":[],"certified":true},
{"code":"bar-brown-harbor","tier":2,"name":"Spirits","drink":"spirits","q":"We want to visit Springbank and Glen Scotia. Which Scottish whisky town is home to both?","a":"Campbeltown","options":["Campbeltown","Dufftown","Bowmore","Oban"],"why":"Springbank and Glen Scotia are both in Campbeltown, near the southern end of the Kintyre peninsula.","needs":[],"certified":true},
{"code":"bar-brown-proof","tier":2,"name":"Spirits","drink":"spirits","q":"For bourbon, what’s the maximum U.S. proof off the still and then on entry into the barrel?","a":"160 proof, then 125 proof","options":["160 proof, then 125 proof","160 proof, then 130 proof","150 proof, then 125 proof","150 proof, then 130 proof"],"why":"Bourbon can be distilled to at most 80% ABV and enter the barrel at no more than 62.5% ABV. U.S. proof is twice the ABV.","needs":[],"certified":true},
{"code":"bar-brown-age-rule","tier":2,"name":"Spirits","drink":"spirits","q":"At what age can a straight bourbon first leave the age statement off its U.S. label?","a":"Four years","options":["Four years","Two years","Three years","Five years"],"why":"A U.S. straight bourbon younger than four years must carry an age statement. The minimum for using “straight” is a separate rule.","needs":[],"certified":true,"related":"bar-brown-straight"},
{"code":"bar-brown-fine","tier":2,"name":"Spirits","drink":"spirits","q":"I’d like a Fine Champagne Cognac. Which of these blends qualifies?","a":"60% Grande Champagne and 40% Petite Champagne","options":["60% Grande Champagne and 40% Petite Champagne","40% Grande Champagne and 60% Petite Champagne","60% Grande Champagne and 40% Borderies","60% Petite Champagne and 40% Borderies"],"why":"Fine Champagne combines only the two Champagne crus, with at least half from Grande Champagne. The percentages refer to the Cognac blend.","needs":[],"certified":true},
{"code":"bar-brown-deadline","tier":2,"name":"Spirits","drink":"spirits","q":"For a Cognac harvested in fall 2025, what’s the usual deadline to finish distilling the wine?","a":"March 31, 2026","options":["March 31, 2026","December 31, 2025","January 31, 2026","June 30, 2026"],"why":"The standard deadline is the last day of March after the harvest. The distillation season therefore spans two calendar years.","needs":[],"certified":true},
{"code":"bar-brown-armagnac","tier":2,"name":"Spirits","drink":"spirits","q":"I saw a copper still on wheels in Gascony. How does a traditional Armagnac still work?","a":"One continuous pass through a column","options":["One continuous pass through a column","Two separate runs in a pot still","Three separate runs in a pot still","A pot run followed by a column run"],"why":"The traditional alambic armagnacais is a continuous copper still. Most Armagnac makes one pass through it.","needs":[],"certified":true,"related":"bar-brown-twice"},
{"code":"bar-brown-domfront","tier":2,"name":"Spirits","drink":"spirits","q":"Which Calvados appellation requires at least 30% perry pears in the mix?","a":"Calvados Domfrontais","options":["Calvados Domfrontais","Calvados Pays d’Auge","The broader Calvados appellation","Both Pays d’Auge and Domfrontais"],"why":"Calvados Domfrontais requires at least 30% perry pears. Its apple and pear cider goes through a single continuous distillation.","needs":[],"certified":true},
{"code":"bar-clear-mexico","tier":0,"name":"Spirits","drink":"spirits","q":"We’d like to visit both tequila and mezcal distilleries. Which country should we visit?","a":"Mexico","options":["Mexico","Peru","Brazil","Chile"],"why":"Tequila and mezcal are Mexican agave spirits. Each has its own rules about where and how it’s made.","needs":[]},
{"code":"bar-clear-vodka","tier":0,"name":"Spirits","drink":"spirits","q":"My friend says vodka comes from potatoes. I thought it was grain. Who’s right?","a":"Both can be used separately","options":["Both can be used separately","Only potatoes can be used","Only grain can be used","You have to mix the two"],"why":"Vodka can start with grain, potatoes or even fruit. Distillers have several choices for the base.","needs":[]},
{"code":"bar-clear-tequila","tier":0,"name":"Spirits","drink":"spirits","q":"What does “100% agave” on my tequila tell me?","a":"Where the sugars came from","options":["Where the sugars came from","How much alcohol is in it","How long it aged","What kind of barrel was used"],"why":"All the sugars used for fermentation came from blue agave. Look for the ABV to see how strong the tequila is.","needs":[],"related":"intro16-145"},
{"code":"bar-clear-gin","tier":0,"name":"Spirits","drink":"spirits","q":"Your London Dry gin is made in Spain. How does that work?","a":"London Dry is a style","options":["London Dry is a style","The gin was bottled in London","The juniper came from England","The recipe was written in London"],"why":"London Dry describes how the gin is made. Distillers in many countries can make that style.","needs":[]},
{"code":"bar-clear-rum","tier":0,"name":"Spirits","drink":"spirits","q":"How can a rum look clear after spending time in a barrel?","a":"Filtering can remove the color","options":["Filtering can remove the color","A longer time in oak removes it","Adding water makes it colorless","Chilling it removes the color"],"why":"Some producers filter rum after aging to remove color it picked up from the wood.","needs":[]},
{"code":"bar-clear-jalisco","tier":1,"name":"Spirits","drink":"spirits","q":"I’d like to visit the town of Tequila and the agave fields around it. Which state is that in?","a":"Jalisco","options":["Jalisco","Nayarit","Guanajuato","Michoacán"],"why":"The town of Tequila is in Jalisco. Producers also make tequila in parts of several neighboring regions.","needs":[],"certified":true},
{"code":"bar-clear-still","tier":1,"name":"Spirits","drink":"spirits","q":"What makes a traditional pot still different from a continuous still?","a":"It runs one batch at a time","options":["It runs one batch at a time","It takes a steady feed as spirit flows out","It separates alcohol by filtering","It works without a condenser"],"why":"A traditional pot still works one charge at a time. A continuous column can keep taking in fresh liquid while distillate comes out.","needs":[]},
{"code":"bar-clear-hearts","tier":1,"name":"Spirits","drink":"spirits","q":"The distiller kept the middle part of the run for aging. What’s that part called?","a":"Hearts","options":["Hearts","Heads","Tails","Low wines"],"why":"The central cut is the heart. Heads come through first and tails later. The distiller chooses where to separate them.","needs":[]},
{"code":"bar-clear-mezcal","tier":1,"name":"Spirits","drink":"spirits","q":"My mezcal says joven and artesanal. What do those words mean, in that order?","a":"Unaged spirit and production method","options":["Unaged spirit and production method","Agave variety and growing region","Still type and unaged spirit","Plant age and batch size"],"why":"Joven, also called blanco, is clear and unaged. Artesanal sets rules for how the agave is cooked, crushed, fermented and distilled.","needs":[],"certified":true},
{"code":"bar-clear-rum-pair","tier":2,"name":"Spirits","drink":"spirits","q":"I’m tasting Martinique AOC rhum agricole, then Appleton Estate rum. What did each producer ferment?","a":"Fresh cane juice then molasses","options":["Fresh cane juice then molasses","Molasses then fresh cane juice","Fresh cane juice for both","Molasses for both"],"why":"Martinique AOC rhum agricole comes from fermented sugarcane juice. Appleton Estate starts with molasses.","needs":[],"advice":true,"related":"intro16-146"},
{"code":"bar-clear-botanicals","tier":2,"name":"Spirits","drink":"spirits","q":"How does Bombay Sapphire get the flavor of the botanicals into its gin?","a":"Vapor passes through baskets of botanicals","options":["Vapor passes through baskets of botanicals","Botanicals steep in the finished gin","Botanicals boil in the spirit in the still","The distiller blends separate extracts"],"why":"This is vapor infusion. Bombay Sapphire uses perforated baskets that let the vapor pick up aromas as it passes through.","needs":[]},
{"code":"bar-clear-vodka-pair","tier":2,"name":"Spirits","drink":"spirits","q":"Which grains are used for Absolut Original and classic Belvedere, in that order?","a":"Wheat then rye","options":["Wheat then rye","Rye then wheat","Barley then rye","Wheat then barley"],"why":"Absolut Original is made from Swedish winter wheat. Belvedere’s classic vodka uses Polish rye.","needs":[],"certified":true,"related":"bar-clear-vodka"},
{"code":"bar-clear-coffey","tier":1,"name":"Spirits","drink":"spirits","q":"What does Coffey refer to on a bottle of Nikka whisky?","a":"A continuous still design","options":["A continuous still design","A blend of several cereals","A particular cask finish","A strain of distiller’s yeast"],"why":"The Coffey still is a continuous still named for Aeneas Coffey. Nikka uses it to make both grain and malt whiskies.","needs":[],"certified":true,"related":"bar-clear-still"},
{"code":"bar-clear-glass","tier":1,"name":"Spirits","drink":"spirits","q":"My mezcal says madurado en vidrio. What did the producer rest it in?","a":"Glass","options":["Glass","Clay","Oak","Stainless steel"],"why":"Vidrio means glass. The spirit rests in glass containers, so it doesn’t pick up oak flavor during that time.","needs":[],"certified":true,"advice":true,"related":"bar-clear-mezcal"},
{"code":"bar-clear-sugars","tier":2,"name":"Spirits","drink":"spirits","q":"For tequila outside the 100% agave category, what share of the sugars by weight must come from blue agave?","a":"51%","options":["51%","49%","75%","80%"],"why":"At least 51% of the reducing sugars by weight must come from blue agave. The separate 100% agave category uses agave for all of them.","needs":[],"certified":true,"related":"intro16-145"},
{"code":"bar-clear-age","tier":2,"name":"Spirits","drink":"spirits","q":"How much time in oak do añejo and extra añejo tequila each guarantee?","a":"One year then three years","options":["One year then three years","One year then two years","Two years then three years","Two years then four years"],"why":"Añejo requires a year and extra añejo three years. Both use oak containers with a capacity of no more than 600 liters.","needs":[],"certified":true},
{"code":"bar-clear-ancestral","tier":2,"name":"Spirits","drink":"spirits","q":"I tried a mezcal distilled in clay. Which category requires a clay pot?","a":"Mezcal Ancestral","options":["Mezcal Ancestral","Mezcal Artesanal","Both Ancestral and Artesanal","Every category of Mezcal"],"why":"Ancestral requires direct heat and a clay pot. Artesanal can also use clay but allows other equipment, including copper.","needs":[],"certified":true,"related":"bar-clear-mezcal"},
{"code":"bar-clear-added","tier":2,"name":"Spirits","drink":"spirits","q":"My mezcal says destilado con ciruelas. When did the distiller use the plums?","a":"During distillation","options":["During distillation","During roasting of the agave","During barrel maturation","After distillation as a flavoring"],"why":"Destilado con identifies ingredients used during distillation. Abocado con describes a direct addition to the mezcal.","needs":[],"certified":true},
{"code":"bar-clear-rum-vieux","tier":2,"name":"Spirits","drink":"spirits","q":"My Martinique AOC rhum agricole says vieux without a vintage. What’s the minimum time in oak?","a":"Three years","options":["Three years","One year","Two years","Six years"],"why":"Vieux requires at least three years in qualifying oak vessels. A vintage statement on this category brings a longer minimum.","needs":[],"certified":true},
{"code":"bar-clear-london","tier":2,"name":"Spirits","drink":"spirits","q":"Why can’t a gin flavored with citrus extract after distillation qualify as London gin in the EU?","a":"The flavor must come through distillation","options":["The flavor must come through distillation","The peel must be dried before use","The citrus must be distilled separately","Only berries and roots can supply flavor"],"why":"London gin gets its botanical flavor through distillation with natural plant materials. Adding citrus flavor afterward rules out the designation.","needs":[],"certified":true,"related":"bar-clear-gin"},
{"code":"bar-clear-usa","tier":2,"name":"Spirits","drink":"spirits","q":"What’s the minimum bottling strength for plain vodka in the U.S. and the EU, respectively?","a":"40% and 37.5%","options":["40% and 37.5%","37.5% and 40%","40% in both","37.5% in both"],"why":"Plain vodka sold in the U.S. must be at least 40% ABV. The EU minimum is 37.5% ABV.","needs":[],"certified":true},
{"code":"bar-clear-eu","tier":2,"name":"Spirits","drink":"spirits","q":"Why does my EU vodka label specify that the spirit was produced from grapes?","a":"The source was outside potatoes and cereals","options":["The source was outside potatoes and cereals","Grape flavor was added after distillation","The spirit is a blend of vodka and brandy","Wine was used to reduce the proof"],"why":"EU rules require the raw material on the label when vodka comes from anything other than potatoes or cereals.","needs":[],"certified":true,"related":"bar-clear-vodka"},
{"code":"bar-liqueurs-aperitif","tier":0,"name":"Liqueurs & aperitifs","drink":"liqueurs","q":"What do you call a drink served before dinner to whet your appetite?","a":"An aperitif","options":["An aperitif","A digestif","A nightcap","A chaser"],"why":"An aperitif starts a meal. A digestif comes afterward.","needs":[]},
{"code":"bar-liqueurs-amaro","tier":0,"name":"Liqueurs & aperitifs","drink":"liqueurs","q":"I keep seeing “amaro” on the menu. What does it mean in Italian?","a":"Bitter","options":["Bitter","Sweet","Dry","Strong"],"why":"Amaro means bitter. Many amari also have sweetness and flavors of herbs, roots or citrus peel.","needs":[]},
{"code":"bar-liqueurs-coffee","tier":0,"name":"Liqueurs & aperitifs","drink":"liqueurs","q":"In Italy we had a sweet lemon liqueur served ice cold. Which one was it?","a":"Limoncello","options":["Limoncello","Mandarinetto","Luxardo Sambuca","Nocino"],"why":"Limoncello gets its flavor from lemon peel. Mandarinetto uses mandarin oranges.","needs":[],"advice":true,"shared":["Limoncello","Mandarinetto","Luxardo Sambuca","Nocino"]},
{"code":"bar-liqueurs-mint","tier":0,"name":"Liqueurs & aperitifs","drink":"liqueurs","q":"I’d like a sweet liqueur that tastes of peppermint. Which one should I order?","a":"Crème de menthe","options":["Crème de menthe","Crème de cassis","Crème de cacao","Crème de violette"],"why":"Crème de menthe is a mint liqueur. You’ll find both clear and green versions.","needs":[],"advice":true,"shared":["Crème de menthe","Crème de cassis","Crème de cacao","Crème de violette"]},
{"code":"bar-liqueurs-cassis","tier":0,"name":"Liqueurs & aperitifs","drink":"liqueurs","q":"Which of your fruit liqueurs tastes of blackberries?","a":"Crème de mûre","options":["Crème de mûre","Crème de cassis","Crème de framboise","Crème de fraise"],"why":"Mûre means blackberry in French. Cassis is blackcurrant, framboise is raspberry and fraise is strawberry.","needs":[],"shared":["Crème de mûre","Crème de cassis","Crème de framboise","Crème de fraise"],"advice":true},
{"code":"bar-liqueurs-nut","tier":0,"name":"Liqueurs & aperitifs","drink":"liqueurs","q":"Which of these Italian liqueurs is flavored with hazelnuts?","a":"Frangelico","options":["Frangelico","Disaronno Originale","Nocino","Luxardo Sambuca"],"why":"Frangelico tastes of toasted hazelnuts. Nocino gets its flavor from green walnuts.","needs":[],"advice":true,"shared":["Frangelico","Disaronno Originale","Nocino","Luxardo Sambuca"]},
{"code":"bar-liqueurs-elderflower","tier":0,"name":"Liqueurs & aperitifs","drink":"liqueurs","q":"I love the floral smell of St-Germain. Which flower gives it that aroma?","a":"Elderflower","options":["Elderflower","Violet","Orange blossom","Rose"],"why":"St-Germain is made with elderflowers. They give it a delicate floral scent with hints of pear.","needs":[],"advice":true},
{"code":"bar-liqueurs-campari","tier":0,"name":"Liqueurs & aperitifs","drink":"liqueurs","q":"I like an Aperol Spritz. Which bright red Italian aperitif would give it a more bitter edge?","a":"Campari","options":["Campari","Averna","Fernet-Branca","Limoncello"],"why":"Campari is red and has a stronger bitter edge than Aperol. It works well in a spritz.","needs":[],"advice":true,"shared":["Campari","Averna","Fernet-Branca","Limoncello"]},
{"code":"bar-liqueurs-digestif","tier":1,"name":"Liqueurs & aperitifs","drink":"liqueurs","q":"Your list calls both brandy and amaro digestifs. What do they have in common?","a":"When they’re served in the meal","options":["When they’re served in the meal","The amount of sugar they contain","How long they’ve spent in oak","The herbs used to flavor them"],"why":"Digestif describes the after-meal role of the drink. A brandy or a liqueur can fill that role.","needs":[],"related":"bar-liqueurs-aperitif"},
{"code":"bar-liqueurs-chartreuse","tier":1,"name":"Liqueurs & aperitifs","drink":"liqueurs","q":"Which French herbal liqueur is made to a recipe guarded by Carthusian monks?","a":"Chartreuse","options":["Chartreuse","Bénédictine","Fernet-Branca","Amaro Lucano"],"why":"The Carthusian monks oversee the blend of herbs and other plants used to make both green and yellow Chartreuse.","needs":[]},
{"code":"bar-liqueurs-marnier","tier":1,"name":"Liqueurs & aperitifs","drink":"liqueurs","q":"I’d like an orange liqueur with the richness of Cognac. Which one would you pour?","a":"Grand Marnier Cordon Rouge","options":["Grand Marnier Cordon Rouge","Cointreau L’Unique","L’Original Combier","Giffard Curaçao Bleu"],"why":"Grand Marnier Cordon Rouge combines Cognac with the essence of bitter orange.","needs":[],"shared":["Grand Marnier Cordon Rouge","Cointreau L’Unique","L’Original Combier","Giffard Curaçao Bleu"],"advice":true},
{"code":"bar-liqueurs-cream","tier":1,"name":"Liqueurs & aperitifs","drink":"liqueurs","q":"Which whiskey gives Baileys Original its character?","a":"Irish whiskey","options":["Irish whiskey","Canadian whisky","Bourbon whiskey","Scotch whisky"],"why":"Baileys Original combines Irish whiskey and other spirits with Irish dairy cream, chocolate and vanilla flavors.","needs":[]},
{"code":"bar-liqueurs-anise","tier":1,"name":"Liqueurs & aperitifs","drink":"liqueurs","q":"Which spice gives Luxardo Sambuca that licorice aroma?","a":"Star anise","options":["Star anise","Juniper","Caraway","Cardamom"],"why":"Luxardo uses star anise in its Sambuca dei Cesari. That’s where the distinctive licorice-like aroma comes from.","needs":[]},
{"code":"bar-liqueurs-cherry","tier":1,"name":"Liqueurs & aperitifs","drink":"liqueurs","q":"I was surprised Luxardo Maraschino was clear. Which fruit do they make it from?","a":"Marasca cherries","options":["Marasca cherries","Apricots","Damson plums","Bitter oranges"],"why":"Luxardo makes its maraschino liqueur from marasca cherries. The finished liqueur is clear.","needs":[]},
{"code":"bar-liqueurs-honey","tier":1,"name":"Liqueurs & aperitifs","drink":"liqueurs","q":"Which Scotch liqueur gets its sweetness from heather honey?","a":"Drambuie","options":["Drambuie","Irish Mist","Southern Comfort","Bénédictine"],"why":"Drambuie combines Scotch whisky with heather honey, herbs and spices.","needs":[],"shared":["Drambuie","Irish Mist","Southern Comfort","Bénédictine"],"advice":true},
{"code":"bar-liqueurs-triple","tier":2,"name":"Liqueurs & aperitifs","drink":"liqueurs","q":"Which ingredients give Cointreau its orange aroma during distillation?","a":"Peels of sweet and bitter oranges","options":["Peels of sweet and bitter oranges","Juice of sweet and bitter oranges","Peels of lemons and sweet oranges","Flowers of bitter orange trees"],"why":"Cointreau distills sweet and bitter orange peels. Their aromatic oils give the liqueur its citrus character.","needs":[]},
{"code":"bar-liqueurs-bb","tier":2,"name":"Liqueurs & aperitifs","drink":"liqueurs","q":"I like Bénédictine but want something drier. What do they blend it with to make B&B?","a":"French brandy","options":["French brandy","Scotch whisky","Aged rum","Dry vermouth"],"why":"B&B blends Bénédictine with French brandy, tempering the sweetness of the herbal liqueur.","needs":[],"advice":true},
{"code":"bar-liqueurs-afterpair","tier":2,"name":"Liqueurs & aperitifs","drink":"liqueurs","q":"I’d like two Italian herbal bitters after dinner. Which pair would give me two different amari?","a":"Fernet-Branca and Averna","options":["Fernet-Branca and Averna","Fernet-Branca and Frangelico","Averna and Sambuca","Frangelico and Sambuca"],"why":"Fernet-Branca and Averna are both Italian amari. Frangelico is a hazelnut liqueur and Sambuca is anise-flavored.","needs":[],"advice":true,"related":"bar-liqueurs-amaro"},
{"code":"bar-liqueurs-piedmont","tier":2,"name":"Liqueurs & aperitifs","drink":"liqueurs","q":"Which part of Italy is home to Frangelico?","a":"Piedmont","options":["Piedmont","Veneto","Campania","Sicily"],"why":"Frangelico traces its origins to the hills of Piedmont in northern Italy, a region known for hazelnuts.","needs":[],"certified":true,"related":"bar-liqueurs-nut"},
{"code":"bar-liqueurs-green","tier":2,"name":"Liqueurs & aperitifs","drink":"liqueurs","q":"What strengths does the distillery list for its standard Green and Yellow Chartreuse today?","a":"Green 55%, yellow 43%","options":["Green 55%, yellow 43%","Green 43%, yellow 55%","Green 55%, yellow 40%","Green 50%, yellow 43%"],"why":"The current standard Green Chartreuse is bottled at 55% ABV and Yellow at 43%. Older releases and special editions can differ.","needs":[],"certified":true,"related":"bar-liqueurs-chartreuse"},
{"code":"bar-liqueurs-coffee-spirit","tier":2,"name":"Liqueurs & aperitifs","drink":"liqueurs","q":"Which spirits are the bases for original Kahlúa and Mr Black Cold Brew, in that order?","a":"Rum, then vodka","options":["Rum, then vodka","Vodka, then rum","Rum in both","Vodka in both"],"why":"Kahlúa combines Arabica coffee with rum. Mr Black Cold Brew Coffee Liqueur uses vodka.","needs":[],"certified":true},
{"code":"bar-cocktails-mule","tier":1,"name":"Cocktails","drink":"cocktails","q":"For a classic Moscow Mule, which fizzy mixer goes with the vodka and lime?","a":"Ginger beer","options":["Ginger beer","Ginger ale","Tonic water","Soda water"],"why":"The classic Moscow Mule combines vodka, ginger beer and fresh lime. The ginger beer gives it spice and fizz.","needs":[],"certified":true},
{"code":"bar-cocktails-mint","tier":1,"name":"Cocktails","drink":"cocktails","q":"I want a Mint Julep like the one at the Kentucky Derby. Which spirit should I use?","a":"Bourbon","options":["Bourbon","Rye whiskey","Cognac","Tennessee whiskey"],"why":"The Derby version pairs bourbon with fresh mint, sugar and plenty of crushed ice.","needs":[],"certified":true,"advice":true},
{"code":"bar-cocktails-russian","tier":1,"name":"Cocktails","drink":"cocktails","q":"I usually order a Black Russian. What would you add to turn it into a White Russian?","a":"Cream","options":["Cream","Irish cream liqueur","Vanilla vodka","Coconut milk"],"why":"Both drinks start with vodka and coffee liqueur. Adding cream makes the White Russian.","needs":[],"certified":true},
{"code":"bar-cocktails-sidecar","tier":1,"name":"Cocktails","drink":"cocktails","q":"Which classic cocktail is just Cognac, orange liqueur and lemon juice shaken together?","a":"Sidecar","options":["Sidecar","Brandy Crusta","Vieux Carré","French 75"],"why":"A Sidecar calls for Cognac, triple sec and lemon juice. A Brandy Crusta adds other ingredients, including maraschino and bitters.","needs":[],"certified":true,"shared":["Sidecar","Brandy Crusta","Vieux Carré","French 75"],"advice":true},
{"code":"bar-cocktails-julep-alt","tier":1,"name":"Cocktails","drink":"cocktails","q":"I’d love a tall drink with white rum, fresh lime, mint and soda. What should I order?","a":"Mojito","options":["Mojito","Caipirinha","Daiquiri","Cuba Libre"],"why":"A Mojito mixes white rum, mint, lime, sugar and soda. A classic Daiquiri skips the mint and soda.","needs":[],"certified":true,"related":"intro16-150","shared":["Mojito","Caipirinha","Daiquiri","Cuba Libre"],"advice":true},
{"code":"bar-cocktails-americano","tier":2,"name":"Cocktails","drink":"cocktails","q":"If I switch from a Negroni to an Americano, what takes the place of the gin?","a":"Soda water","options":["Soda water","Prosecco","Tonic water","Dry vermouth"],"why":"The Americano combines Campari, sweet vermouth and soda water. A classic Negroni uses gin alongside the Campari and vermouth.","needs":[],"certified":true,"related":"bar-liqueurs-campari"},
{"code":"bar-cocktails-vesper","tier":2,"name":"Cocktails","drink":"cocktails","q":"I have gin and vodka. Which other bottle do I need for the IBA version of a Vesper?","a":"Lillet Blanc","options":["Lillet Blanc","Dry Vermouth","Blanc Vermouth","Suze"],"why":"The International Bartenders Association recipe calls for Lillet Blanc with gin and vodka. It’s served with lemon zest.","needs":[],"certified":true,"shared":["Lillet Blanc","Dry Vermouth","Blanc Vermouth","Suze"]},
{"code":"bar-cocktails-aviation","tier":2,"name":"Cocktails","drink":"cocktails","q":"Besides maraschino, which liqueur goes into the IBA version of an Aviation?","a":"Crème de violette","options":["Crème de violette","Crème de cassis","Crème de mûre","Crème de rose"],"why":"A little crème de violette adds the color and floral aroma in the modern IBA Aviation.","needs":[],"certified":true,"shared":["Crème de violette","Crème de cassis","Crème de mûre","Crème de rose"]},
{"code":"bar-cocktails-nail","tier":2,"name":"Cocktails","drink":"cocktails","q":"I have Drambuie. Which whisky and citrus twist complete a classic Rusty Nail?","a":"Scotch and a lemon twist","options":["Scotch and a lemon twist","Scotch and an orange twist","Bourbon and a lemon twist","Bourbon and an orange twist"],"why":"The IBA recipe combines Scotch and Drambuie over ice and finishes the drink with lemon zest.","needs":[],"certified":true,"related":"bar-liqueurs-honey"},
{"code":"bar-cocktails-vieux","tier":2,"name":"Cocktails","drink":"cocktails","q":"I taste rye, Cognac and sweet vermouth in my Vieux Carré. Which herbal liqueur rounds it out?","a":"Bénédictine","options":["Bénédictine","Green Chartreuse","Drambuie","Fernet-Branca"],"why":"A bar spoon of Bénédictine rounds out the rye, Cognac and sweet vermouth in the IBA recipe.","needs":[],"certified":true,"shared":["Bénédictine","Green Chartreuse","Drambuie","Fernet-Branca"]},
{"code":"bar-cocktails-french","tier":2,"name":"Cocktails","drink":"cocktails","q":"I can taste raspberry in this French Martini. Which juice gives it a tropical flavor and a frothy top?","a":"Pineapple","options":["Pineapple","Passion fruit","Pink grapefruit","Blood orange"],"why":"A French Martini combines vodka, raspberry liqueur and pineapple juice. Shaking helps the pineapple juice foam.","needs":[],"certified":true,"related":"bar-cocktails-russian"},
{"code":"bar-cocktails-sour","tier":2,"name":"Cocktails","drink":"cocktails","q":"What does the bartender rinse the glass with before pouring a classic Sazerac?","a":"Absinthe","options":["Absinthe","Peychaud’s Bitters","Green Chartreuse","Dry Vermouth"],"why":"An absinthe rinse leaves a trace of anise in the glass. The bartender adds Peychaud’s bitters to the drink itself.","needs":[],"certified":true,"shared":["Absinthe","Peychaud’s Bitters","Green Chartreuse","Dry Vermouth"]},
{"code":"bar-cocktails-breeze","tier":2,"name":"Cocktails","drink":"cocktails","q":"I’m making Sea Breezes this weekend. Which two juices go with the vodka?","a":"Cranberry and grapefruit","options":["Cranberry and grapefruit","Cranberry and pineapple","Grapefruit and pineapple","Cranberry and orange"],"why":"The classic Sea Breeze mixes vodka with cranberry and grapefruit. Grapefruit gives it a tart, slightly bitter edge.","needs":[],"certified":true},
{"code":"bar-cocktails-kir-alternative","tier":2,"name":"Cocktails","drink":"cocktails","q":"I’d like gin, lemon and sugar topped with Champagne. Which cocktail on your list fits?","a":"French 75","options":["French 75","Tom Collins","Champagne Cocktail","Kir Royale"],"why":"The gin version of the French 75 combines gin, lemon juice and sugar syrup, topped with Champagne.","needs":[],"certified":true,"shared":["French 75","Tom Collins","Champagne Cocktail","Kir Royale"],"advice":true},
{"code":"house-easy-roast","tier":0,"name":"Beer & cider","q":"I like dark beer that tastes of roasted coffee and finishes dry. What would you suggest?","a":"Irish Stout","options":["Irish Stout","Sweet Stout","Munich Helles","American Pale Ale"],"why":"Roasted barley gives our Irish Stout a dark, coffee-like flavor. It finishes drier than the Sweet Stout.","needs":[],"advice":true,"drink":"beer","shared":["Irish Stout","Sweet Stout","Munich Helles","American Pale Ale"]},
{"code":"house-easy-apple","tier":0,"name":"Beer & cider","q":"I’d love a crisp apple drink without much sweetness. Which one would you suggest?","a":"Dry Apple Cider","options":["Dry Apple Cider","Perry","Québec Ice Cider","Keeved Cider"],"why":"Dry cider has little sweetness. Our ice cider and keeved cider are sweeter, and perry is made from pears.","needs":[],"advice":true,"drink":"cider","supplement":true,"shared":["Dry Apple Cider","Perry","Québec Ice Cider","Keeved Cider"],"related":"bar-cider-perry"},
{"code":"house-easy-rice","tier":0,"name":"Sake","q":"I like my sake dry. Which word on your list should I look for?","a":"Karakuchi","options":["Karakuchi","Nigori","Koshu","Genshu"],"why":"Karakuchi means dry. Our pour is crisp and savory, while the Nigori has a soft, creamy feel.","needs":[],"advice":true,"drink":"sake","shared":["Karakuchi","Nigori","Koshu","Genshu"],"related":"bar-sake-taste"},
{"code":"house-easy-smoke","tier":0,"name":"Spirits","q":"I’d like a whisky that smells like a campfire. Which of these would you pour?","a":"Islay Single Malt","options":["Islay Single Malt","Straight Bourbon","Irish Whiskey","Canadian Whisky"],"why":"Our Islay malt gets its smoky aroma from peat smoke used to dry the malted barley.","needs":[],"advice":true,"drink":"spirits","shared":["Islay Single Malt","Straight Bourbon","Irish Whiskey","Canadian Whisky"]},
{"code":"house-easy-orchard","tier":0,"name":"Spirits","q":"We had a French brandy that tasted like baked apples. Which of these was it?","a":"Calvados","options":["Calvados","VSOP Cognac","Kirsch","Grappa"],"why":"Our Calvados is distilled from apple cider. Cognac starts with grapes and Kirsch with cherries.","needs":[],"advice":true,"drink":"spirits","shared":["Calvados","VSOP Cognac","Kirsch","Grappa"],"related":"intro16-148"},
{"code":"house-easy-juniper","tier":0,"name":"Spirits","q":"I like a classic gin and tonic with more pine than citrus. Which bottle should we use?","a":"London Dry Gin","options":["London Dry Gin","Citrus Gin","Belvedere","Vanilla Vodka"],"why":"Our London Dry puts juniper first. The Citrus Gin emphasizes citrus peel, and the other two bottles are vodkas.","needs":[],"advice":true,"drink":"spirits","shared":["London Dry Gin","Citrus Gin","Belvedere","Vanilla Vodka"],"related":"intro16-144"},
{"code":"house-easy-cane","tier":0,"name":"Spirits","q":"I’d like a light, dry rum without a strong barrel flavor. Which one would you pick?","a":"Cuban White Rum","options":["Cuban White Rum","Appleton Estate","Rhum Agricole Vieux","Straight Bourbon"],"why":"The white rum on our list is light and dry. The two aged rums have more flavor from oak.","needs":[],"advice":true,"drink":"spirits","shared":["Cuban White Rum","Appleton Estate","Rhum Agricole Vieux","Straight Bourbon"],"related":"bar-clear-rum"},
{"code":"house-easy-agave","tier":0,"name":"Spirits","q":"I’m looking for a tequila with plenty of vanilla and oak. Which one should I sip?","a":"Tequila Añejo","options":["Tequila Añejo","Tequila Blanco","Mezcal Artesanal Joven","Cuban White Rum"],"why":"Añejo means aged. The time our tequila spends in oak gives it rich vanilla notes.","needs":[],"advice":true,"drink":"spirits","shared":["Tequila Añejo","Tequila Blanco","Mezcal Artesanal Joven","Cuban White Rum"],"related":"intro16-145"},
{"code":"house-easy-cream","tier":0,"name":"Liqueurs & aperitifs","q":"I’d like something creamy with Irish whiskey to add to my coffee. What would you suggest?","a":"Baileys Original","options":["Baileys Original","Irish Mist","Kahlúa","Drambuie"],"why":"Baileys blends Irish whiskey with cream. Kahlúa adds coffee flavor but doesn’t give you that creamy texture.","needs":[],"advice":true,"drink":"liqueurs","shared":["Baileys Original","Irish Mist","Kahlúa","Drambuie"]},
{"code":"house-easy-herbs","tier":0,"name":"Liqueurs & aperitifs","q":"I’d like an Italian herbal bitter after dinner. Which one has orange and caramel notes?","a":"Averna","options":["Averna","Fernet-Branca","Limoncello","Frangelico"],"why":"Averna has a bittersweet mix of herbs, citrus and caramel. Fernet-Branca has a sharper, minty finish.","needs":[],"advice":true,"drink":"liqueurs","shared":["Averna","Fernet-Branca","Limoncello","Frangelico"],"related":"bar-liqueurs-afterpair"},
{"code":"house-easy-fizz","tier":0,"name":"Cocktails","q":"I want something bubbly and orange with a little bitterness before dinner. What would you suggest?","a":"Aperol Spritz","options":["Aperol Spritz","Negroni","Dry Martini","Moscow Mule"],"why":"Aperol gives this spritz its orange color and bittersweet taste. Prosecco and soda add the bubbles.","needs":[],"advice":true,"drink":"cocktails","supplement":true,"shared":["Aperol Spritz","Negroni","Dry Martini","Moscow Mule"],"related":"bar-liqueurs-campari"},
{"code":"house-easy-cola","tier":0,"name":"Cocktails","q":"I like rum and cola with a squeeze of fresh lime. What should I order?","a":"Cuba Libre","options":["Cuba Libre","Mojito","Moscow Mule","Daiquiri"],"why":"A Cuba Libre pairs rum and cola with lime. A Mojito also has rum and lime, but it gets its fizz from soda water.","needs":[],"advice":true,"drink":"cocktails","supplement":true,"shared":["Cuba Libre","Mojito","Moscow Mule","Daiquiri"]},
{"code":"house-easy-martini","tier":0,"name":"Cocktails","q":"I’d like a cold, strong gin drink with an olive. No juice or bubbles. What would you make?","a":"Dry Martini","options":["Dry Martini","Gimlet","Tom Collins","French 75"],"why":"A classic gin Martini pairs gin with dry vermouth and can be served with an olive. The other three use citrus juice.","needs":[],"advice":true,"drink":"cocktails","supplement":true,"shared":["Dry Martini","Gimlet","Tom Collins","French 75"]},
{"code":"house-easy-bitter","tier":0,"name":"Cocktails","q":"I like Campari and gin. Which short, bittersweet drink would you recommend?","a":"Negroni","options":["Negroni","Americano","Aperol Spritz","Manhattan"],"why":"The Negroni balances bitter Campari with gin and sweet vermouth. An Americano has soda in place of the gin.","needs":[],"advice":true,"drink":"cocktails","supplement":true,"shared":["Negroni","Americano","Aperol Spritz","Manhattan"],"related":"bar-cocktails-americano"},
{"code":"house-easy-lime","tier":0,"name":"Cocktails","q":"I loved that Brazilian cocktail with crushed lime and sugar. Which one was it?","a":"Caipirinha","options":["Caipirinha","Daiquiri","Pisco Sour","Mojito"],"why":"A Caipirinha gets its flavor from fresh lime and cachaça, a Brazilian spirit made from sugarcane juice.","needs":[],"advice":true,"drink":"cocktails","supplement":true,"shared":["Caipirinha","Daiquiri","Pisco Sour","Mojito"]},
{"code":"house-medium-perry","tier":1,"name":"Beer & cider","q":"I loved the delicate poiré we had in Normandy. Which drink on your list uses the same fruit?","a":"Perry","options":["Perry","Pétillant Cider","Keeved Cider","Sidra Natural"],"why":"Poiré is made by fermenting pear juice. Its English name is perry. The other drinks here use apples.","needs":[],"shared":["Perry","Pétillant Cider","Keeved Cider","Sidra Natural"],"advice":true,"drink":"cider","supplement":true,"related":"bar-cider-perry"},
{"code":"house-medium-keeve","tier":1,"name":"Beer & cider","q":"Which cider keeps some of the apples’ own sweetness by slowing fermentation without freezing the juice?","a":"Keeved Cider","options":["Keeved Cider","Québec Ice Cider","Dry Apple Cider","English Cider"],"why":"Keeving limits nutrients for the yeast. Fermentation can slow down while some apple sugar remains.","needs":[],"shared":["Keeved Cider","Québec Ice Cider","Dry Apple Cider","English Cider"],"advice":true,"drink":"cider","supplement":true,"related":"bar-cider-keeve"},
{"code":"house-medium-scotch","tier":1,"name":"Spirits","q":"I’d like to try a peated single malt from a Scottish island. Which one on your list fits?","a":"Islay Single Malt","options":["Islay Single Malt","The Glenlivet","Springbank","Lowland Single Grain"],"why":"Our Islay malt has a smoky finish. The Glenlivet is from Speyside, and Springbank is from Campbeltown on the mainland.","needs":[],"shared":["Islay Single Malt","The Glenlivet","Springbank","Lowland Single Grain"],"advice":true,"drink":"spirits","related":"house-easy-smoke"},
{"code":"house-medium-gin","tier":1,"name":"Spirits","q":"Which of your gins is listed as vapor infused, with the spirit passing through baskets of botanicals?","a":"Bombay Sapphire","options":["Bombay Sapphire","Citrus Gin","London Dry Gin","Absolut Original"],"why":"Bombay Sapphire uses vapor infusion. London Dry describes a style and doesn’t specify how the still holds the botanicals.","needs":[],"shared":["Bombay Sapphire","Citrus Gin","London Dry Gin","Absolut Original"],"advice":true,"drink":"spirits","related":"bar-clear-botanicals"},
{"code":"house-medium-vodka","tier":1,"name":"Spirits","q":"I’d like a Polish vodka distilled from rye. Which bottle would you bring?","a":"Belvedere","options":["Belvedere","Absolut Original","Potato Vodka","Grape Vodka"],"why":"Belvedere uses Polish rye. Absolut Original is a Swedish vodka made with winter wheat.","needs":[],"shared":["Belvedere","Absolut Original","Potato Vodka","Grape Vodka"],"advice":true,"drink":"spirits","related":"bar-clear-vodka-pair"},
{"code":"house-medium-tequila","tier":1,"name":"Spirits","q":"Which tequila is a step up in barrel aging from reposado but short of the longest-aged category?","a":"Tequila Añejo","options":["Tequila Añejo","Tequila Joven","Tequila Blanco","Tequila Extra Añejo"],"why":"Añejo spends longer in oak than reposado. Extra añejo takes the aging a step further.","needs":[],"shared":["Tequila Añejo","Tequila Joven","Tequila Blanco","Tequila Extra Añejo"],"advice":true,"drink":"spirits","related":"hard-166"},
{"code":"house-medium-mezcal","tier":1,"name":"Spirits","q":"I’d like an unaged mezcal from Oaxaca made with espadín. Which one on your list fits?","a":"Mezcal Artesanal Joven","options":["Mezcal Artesanal Joven","Mezcal Madurado en Vidrio","Mezcal Destilado con Ciruelas","Tequila Blanco"],"why":"Our artesanal joven is unaged espadín. Madurado en vidrio rests in glass, and the ciruelas bottling uses plums.","needs":[],"shared":["Mezcal Artesanal Joven","Mezcal Madurado en Vidrio","Mezcal Destilado con Ciruelas","Tequila Blanco"],"advice":true,"drink":"spirits","related":"medium-322"},
{"code":"house-medium-rum","tier":1,"name":"Spirits","q":"Which white rum from Martinique starts with fresh cane juice and keeps that grassy character?","a":"Rhum Agricole Blanc","options":["Rhum Agricole Blanc","Rhum Agricole Vieux","Clairin","Cuban White Rum"],"why":"Our agricole blanc is an unaged cane juice rum from Martinique. The vieux spends time in oak, and our clairin is Haitian.","needs":[],"shared":["Rhum Agricole Blanc","Rhum Agricole Vieux","Clairin","Cuban White Rum"],"advice":true,"drink":"spirits","related":"bar-clear-rum-pair"},
{"code":"house-medium-highball","tier":1,"name":"Cocktails","q":"I like a Gimlet, but I’d prefer a longer gin drink with lemon and soda. What would you recommend?","a":"Tom Collins","options":["Tom Collins","Moscow Mule","French 75","Mojito"],"why":"A Tom Collins lengthens gin and lemon with soda. A French 75 has the same citrus lift but gets its bubbles from Champagne.","needs":[],"shared":["Tom Collins","Moscow Mule","French 75","Mojito"],"advice":true,"drink":"cocktails","supplement":true},
{"code":"house-medium-aperitif","tier":1,"name":"Liqueurs & aperitifs","q":"I’d like a pale French aperitif made with white wine and citrus. Which would you suggest?","a":"Lillet Blanc","options":["Lillet Blanc","Suze","Aperol","Campari"],"why":"Lillet Blanc has a white wine base with citrus notes. Suze is French too, with bitterness from gentian.","needs":[],"shared":["Lillet Blanc","Suze","Aperol","Campari"],"advice":true,"drink":"liqueurs"},
{"code":"house-medium-amaro","tier":1,"name":"Liqueurs & aperitifs","q":"Which Italian amaro would you pour for someone who likes an intensely bitter, herbal finish?","a":"Fernet-Branca","options":["Fernet-Branca","Averna","Amaro Lucano","Aperol"],"why":"Fernet-Branca has a pronounced herbal bitterness and a long finish. Averna leans toward citrus and caramel.","needs":[],"shared":["Fernet-Branca","Averna","Amaro Lucano","Aperol"],"advice":true,"drink":"liqueurs","related":"house-easy-herbs"},
{"code":"house-medium-vermouth","tier":1,"name":"Liqueurs & aperitifs","q":"I like pale vermouth but want something a little sweeter and more floral than the dry style. Which one fits?","a":"Blanc Vermouth","options":["Blanc Vermouth","Dry Vermouth","Sweet Vermouth","Lillet Blanc"],"why":"Our blanc vermouth is pale, floral and gently sweet. Our sweet vermouth is red and more richly spiced.","needs":[],"shared":["Blanc Vermouth","Dry Vermouth","Sweet Vermouth","Lillet Blanc"],"advice":true,"drink":"liqueurs"},
{"code":"house-medium-fizz","tier":1,"name":"Cocktails","q":"I like a Tom Collins. Which drink keeps the gin and lemon but gives me Champagne bubbles?","a":"French 75","options":["French 75","Champagne Cocktail","Kir Royale","Aperol Spritz"],"why":"A French 75 has gin, lemon and Champagne. Our Champagne Cocktail uses Cognac and bitters instead.","needs":[],"shared":["French 75","Champagne Cocktail","Kir Royale","Aperol Spritz"],"advice":true,"drink":"cocktails","supplement":true,"related":"bar-cocktails-kir-alternative"},
{"code":"house-medium-violet","tier":1,"name":"Cocktails","q":"I like a tart gin drink with a floral note. Which one has a hint of violet and cherry?","a":"Aviation","options":["Aviation","French Martini","Gimlet","Tom Collins"],"why":"Crème de violette and maraschino give the Aviation its floral and cherry notes. A Gimlet leans toward lime.","needs":[],"shared":["Aviation","French Martini","Gimlet","Tom Collins"],"advice":true,"drink":"cocktails","supplement":true,"related":"bar-cocktails-aviation"},
{"code":"house-medium-vermouth-highball","tier":1,"name":"Cocktails","q":"I like the bitter orange and vermouth in a Negroni. Which drink is lighter and fizzy, with no gin?","a":"Americano","options":["Americano","Aperol Spritz","French 75","Tom Collins"],"why":"The Americano keeps the Campari and sweet vermouth and uses soda in place of gin. An Aperol Spritz uses Prosecco.","needs":[],"shared":["Americano","Aperol Spritz","French 75","Tom Collins"],"advice":true,"drink":"cocktails","supplement":true,"related":"bar-cocktails-americano"},
{"code":"house-medium-grapefruit","tier":1,"name":"Cocktails","q":"I like a Daiquiri. Which rum drink adds the tartness of grapefruit and a hint of cherry?","a":"Hemingway Special","options":["Hemingway Special","Mai Tai","Mojito","Sea Breeze"],"why":"The Hemingway Special adds grapefruit and maraschino to rum and lime. A Sea Breeze has grapefruit but starts with vodka.","needs":[],"shared":["Hemingway Special","Mai Tai","Mojito","Sea Breeze"],"advice":true,"drink":"cocktails","supplement":true},
{"code":"house-hard-asturias","tier":2,"name":"Beer & cider","q":"I remember a tart cider poured from high above the glass in small servings near Oviedo. Which was it?","a":"Sidra Natural","options":["Sidra Natural","English Cider","Pétillant Cider","Keeved Cider"],"why":"Oviedo is in Asturias. The traditional high pour, called escanciado, briefly aerates the cider. Each small pour is drunk promptly.","needs":[],"shared":["Sidra Natural","English Cider","Pétillant Cider","Keeved Cider"],"advice":true,"drink":"cider","supplement":true},
{"code":"house-hard-storage","tier":2,"name":"Sake","q":"Which sake gets one pasteurization before storage and skips the usual second one at bottling?","a":"Namazume","options":["Namazume","Nama-chozo","Namazake","Koshu"],"why":"Namazume is heated before storage. Nama-chozo is heated only at bottling. Namazake skips both treatments.","needs":[],"shared":["Namazume","Nama-chozo","Namazake","Koshu"],"advice":true,"drink":"sake","related":"medium-302"},
{"code":"house-hard-grain","tier":2,"name":"Spirits","q":"I’d like a Japanese whisky made mainly from corn in a continuous still at Miyagikyo. Which bottle fits?","a":"Nikka Coffey Grain","options":["Nikka Coffey Grain","Lowland Single Grain","Canadian Whisky","American Single Malt"],"why":"Nikka runs traditional Coffey stills at Miyagikyo. The name refers to the still design, and corn is the main grain.","needs":[],"shared":["Nikka Coffey Grain","Lowland Single Grain","Canadian Whisky","American Single Malt"],"advice":true,"drink":"spirits","related":"bar-clear-coffey"},
{"code":"house-hard-pears","tier":2,"name":"Spirits","q":"I’d like a Normandy brandy from the pear orchards around Domfront, made in a single pass. Which is it?","a":"Calvados Domfrontais","options":["Calvados Domfrontais","Calvados","Blanche Armagnac","Fine Champagne Cognac"],"why":"Domfrontais requires perry pears and a single continuous distillation. The broader Calvados name alone guarantees neither.","needs":[],"shared":["Calvados Domfrontais","Calvados","Blanche Armagnac","Fine Champagne Cognac"],"advice":true,"drink":"spirits","related":"bar-brown-domfront"},
{"code":"house-hard-wheat","tier":2,"name":"Spirits","q":"I liked the winter wheat vodka from Åhus. Which bottle should I ask for to compare it with Polish rye?","a":"Absolut Original","options":["Absolut Original","Belvedere","Vanilla Vodka","Grape Vodka"],"why":"Absolut uses winter wheat from southern Sweden. Belvedere is the rye vodka in this comparison.","needs":[],"shared":["Absolut Original","Belvedere","Vanilla Vodka","Grape Vodka"],"advice":true,"drink":"spirits","related":"bar-clear-vodka"},
{"code":"house-hard-cane","tier":2,"name":"Spirits","q":"I like grassy rhum agricole. Which cane spirit on your list comes from small Haitian distilleries?","a":"Clairin","options":["Clairin","Cachaça","Rhum Agricole Blanc","Appleton Estate"],"why":"Clairin is a Haitian cane spirit. Cachaça is Brazilian, our agricole is from Martinique and Appleton Estate is Jamaican.","needs":[],"shared":["Clairin","Cachaça","Rhum Agricole Blanc","Appleton Estate"],"advice":true,"drink":"spirits","related":"house-medium-rum"},
{"code":"house-hard-glass","tier":2,"name":"Spirits","q":"I’d like a mezcal rested for over a year in glass so I can taste the agave without oak. Which label fits?","a":"Mezcal Madurado en Vidrio","options":["Mezcal Madurado en Vidrio","Mezcal Artesanal Joven","Mezcal Ancestral","Tequila Reposado"],"why":"Madurado en Vidrio means more than 12 months in glass. Ancestral tells you how it was made, without specifying the resting vessel.","needs":[],"shared":["Mezcal Madurado en Vidrio","Mezcal Artesanal Joven","Mezcal Ancestral","Tequila Reposado"],"advice":true,"drink":"spirits"},
{"code":"house-hard-gentian","tier":2,"name":"Liqueurs & aperitifs","q":"I’d like a pale French aperitif with the earthy bitterness of gentian root. Which bottle would you pour?","a":"Suze","options":["Suze","Lillet Blanc","Blanc Vermouth","Aperol"],"why":"Yellow gentian root gives Suze its earthy bitterness. Lillet Blanc is also French, but its base is wine with citrus notes.","needs":[],"shared":["Suze","Lillet Blanc","Blanc Vermouth","Aperol"],"advice":true,"drink":"liqueurs"},
{"code":"house-hard-cherry","tier":2,"name":"Liqueurs & aperitifs","q":"I’d like a clear cherry liqueur with a hint of almond from the pits. Which one should I order?","a":"Luxardo Maraschino","options":["Luxardo Maraschino","Disaronno Originale","Kirsch","Crème de mûre"],"why":"Luxardo uses Marasca cherries. Kirsch is a dry cherry spirit. Disaronno has an almond note, and crème de mûre is blackberry.","needs":[],"shared":["Luxardo Maraschino","Disaronno Originale","Kirsch","Crème de mûre"],"advice":true,"drink":"liqueurs","related":"bar-liqueurs-cherry"},
{"code":"house-hard-crusta","tier":2,"name":"Cocktails","q":"I usually order a Sidecar. Which brandy drink adds maraschino and bitters but keeps the orange and lemon?","a":"Brandy Crusta","options":["Brandy Crusta","Sazerac","Vieux Carré","Aviation"],"why":"The Crusta combines brandy and citrus with maraschino and bitters. The Aviation has lemon and maraschino too, with gin.","needs":[],"shared":["Brandy Crusta","Sazerac","Vieux Carré","Aviation"],"advice":true,"drink":"cocktails","supplement":true},
{"code":"house-hard-creole","tier":2,"name":"Cocktails","q":"I like a Manhattan. Which drink keeps the rye and sweet vermouth but adds Cognac and a little herbal richness?","a":"Vieux Carré","options":["Vieux Carré","Sazerac","Rusty Nail","Brandy Crusta"],"why":"The Vieux Carré combines rye and Cognac with sweet vermouth, bitters and Bénédictine. Our Sazerac skips the vermouth.","needs":[],"shared":["Vieux Carré","Sazerac","Rusty Nail","Brandy Crusta"],"advice":true,"drink":"cocktails","supplement":true,"related":"bar-cocktails-vieux"},
{"code":"house-hard-orgeat","tier":2,"name":"Cocktails","q":"I like rum and lime. Which drink adds orange curaçao and almond syrup without the grapefruit?","a":"Mai Tai","options":["Mai Tai","Hemingway Special","Daiquiri","Caipirinha"],"why":"Orgeat is the almond syrup in a Mai Tai. The Hemingway Special adds grapefruit and maraschino to rum and lime.","needs":[],"shared":["Mai Tai","Hemingway Special","Daiquiri","Caipirinha"],"advice":true,"drink":"cocktails","supplement":true},
{"code":"house-hard-toast","tier":2,"name":"Cocktails","q":"I like Champagne with a little sugar. Which drink adds Cognac and bitters without lemon juice?","a":"Champagne Cocktail","options":["Champagne Cocktail","French 75","Kir Royale","Brandy Crusta"],"why":"Our Champagne Cocktail has Cognac and bitters over sugar. A French 75 uses gin and lemon, while a Kir Royale adds blackcurrant.","needs":[],"shared":["Champagne Cocktail","French 75","Kir Royale","Brandy Crusta"],"advice":true,"drink":"cocktails","supplement":true},
{"code":"house-hard-froth","tier":2,"name":"Cocktails","q":"Which citrus drink on your list uses a grape spirit and a foamy top from egg white, without orange liqueur?","a":"Pisco Sour","options":["Pisco Sour","Sidecar","Brandy Crusta","French Martini"],"why":"Our Pisco Sour gets its foam from egg white. A French Martini also foams when shaken, but its froth comes from pineapple juice.","needs":[],"shared":["Pisco Sour","Sidecar","Brandy Crusta","French Martini"],"advice":true,"drink":"cocktails","supplement":true},
];
for(const row of drinks)[easy,medium,hard][row.tier].push(row);
;
/* special-requests.js */
// Each entry uses a dish and the actual cellar list from guests.js.
// The VIP chooses between two wines AND two ways of serving the table in
// one tap. The collector's extra clue has its own teaching note.
const specialRequests=(()=>{
 const service={
  price:['Point to price','Quote aloud','Point to the price so only the host sees it.'],
  wait:['Wait to pour','Pour now','Hold the pour until the party is together.'],
  glass:['One glass','Full bottle','A single glass suits just this course.'],
  taste:['Guest tastes','Host tastes','Let the host’s guest approve the wine.'],
  host:['Host tastes','Guest tastes','Offer the host the first taste as requested.'],
  quiet:['Show label','Announce it','Showing the label lets the speaker continue.'],
  check:['One check','Split check','Hand one check directly to the host.'],
  pour:['Small pour','Full pour','Start with the small pour the guest requested.'],
  toast:['Pour now','Wait to pour','Pour before the toast begins.'],
  refill:['Ask first','Top up','Ask before adding more wine.'],
  blind:['Hide label','Show label','Cover the label to keep the tasting blind.'],
  replace:['Fresh glass','Same glass','Use a clean glass to avoid mixing wines.']
 };
 const names={
  0:'Albariño',1:'Chablis',2:'Meursault',3:'Pouilly-Fuissé',5:'Sonoma Chardonnay',7:'Vouvray',
  8:'Gewürztraminer',9:'Pinot Grigio',11:'Mosel Kabinett',12:'Rheingau Spätlese',13:'Sancerre',
  14:'Pouilly-Fumé',15:'Marlborough Sauvignon',20:'Haut-Médoc',22:'Napa Cabernet',
  25:'Beaujolais',28:'Mendoza Malbec',29:'Pomerol',32:'Sonoma Merlot',33:'Barolo',
  35:'Volnay',38:'Central Coast Pinot',41:'Chianti Classico',45:'Australian Shiraz'
 };
 // Explain both decisions in the existing answer panel, including on short screens.
 const vipNotes={
  'Wellfleet oysters':'Chablis is a lean Chardonnay with lemon and no new oak to mask the brine.',
  'Caprese salad':'Sancerre echoes the basil and has enough acidity for tomato.',
  'Smoked salmon':'The off-dry Mosel Kabinett softens the salt with lime and apple.',
  'Pâté on toast':'The quince and honey in this Vouvray taste like preserves with pâté.',
  'Fried calamari':'Albariño has a salty finish and the acidity to lift the fried coating.',
  'Goat cheese salad':'This Loire Sancerre has herbs and bright acidity for the chèvre.',
  'Shrimp cocktail':'Our dry Marlborough Sauvignon brings lime and passion fruit to the sauce.',
  'Tomato bruschetta':'Chianti Classico echoes the herbs and matches the acidity of tomato.',
  'Prosciutto and melon':'Gewürztraminer brings roses, ginger and a little sweetness to the salty ham.',
  'Mussels in white wine':'Our Pouilly-Fumé has more flint and grapefruit than our Sancerre.',
  'Goat cheese ravioli':'Sancerre has the fresh herbs and lemon that suit the filling.',
  'Grilled ribeye':'Napa Cabernet has the grip for steak, with dark cherry and vanilla.',
  'Roast duck':'Volnay brings earthy cherry fruit and soft tannins to the duck.',
  'Spaghetti Bolognese':'Chianti Classico brings acidity, sour cherry and herbs to the ragù.',
  'Lobster with drawn butter':'This Meursault echoes the butter with cream and toasted nuts.',
  'Braised short ribs':'Barolo combines roses and sour cherry with firm tannins for braised beef.',
  'Rack of lamb':'The Cabernet-led Haut-Médoc has firm tannins and a cedar note.',
  'Roast chicken':'Pouilly-Fuissé has ripe pear and toast, with less cream than Meursault.',
  'Steak with chimichurri':'Mendoza Malbec brings bold plum and violet notes to the steak.',
  'Thai green curry':'Our Rheingau Spätlese balances the heat with peach and a little sweetness.',
  'Peach salad':'The Rheingau Spätlese echoes the peach and adds a note of honey.',
  'Fresh lychees':'This off-dry Gewürztraminer echoes the lychees with rose and ginger.'
 };
 const cases={
 // Auberge du Lac
 'dish17-0':{
  vip:[1,'price','Let’s keep the cost between us. Which lean, lemony Chardonnay would you suggest, and how will you tell me the price?'],
  collector:['I keep a few white Burgundies for shellfish. Which Chardonnay on your list has that lemony edge without new oak?', 'Chablis is the northern Burgundy choice here. This bottle’s lemon and green apple leave room for the brine.'],
  demanding:'I’m picky about Chardonnay with oysters. I want a squeeze of lemon and absolutely no toast. Which one can do that?',
  indecisive:'I usually order Chardonnay, but I don’t want to lose the taste of these oysters. Which one is light and lemony?'
 },
 'dish17-1':{
  vip:[3,'quiet','We’re in a meeting. Could you show me a dry, herbal white for the basil without interrupting the speaker?'],
  collector:['I collect Loire whites. Which Sauvignon Blanc would you open for the fresh basil and the acidity of those tomatoes?', 'Sancerre Blanc is Loire Sauvignon Blanc. Its fresh herbs echo basil and its acidity keeps up with tomato.'],
  demanding:'The tomato needs a really crisp white. I also want to smell fresh herbs, with no trace of butter. What have you got?',
  indecisive:'I’m stuck between a light Italian white and something French. I love the smell of that basil. Which wine brings it out?'
 },
 'dish17-2':{
  vip:[2,'glass','I’ll change wines after the salmon. What could I try by the glass with a touch of sweetness to soften the salt?'],
  collector:['I’ve been laying down German whites. Which off-dry Riesling has the acidity to cut through the oily salmon?', 'The Mosel Kabinett on this list is off-dry. Its sweetness offsets salt while its acidity refreshes after the fish.'],
  demanding:'I’d like enough sweetness to round off the salt, but the finish has to be fresh and limey. Which white fits?',
  indecisive:'I was thinking of a dry white, then I tasted how salty the salmon is. Would one with a tiny bit of sweetness work?'
 },
 'dish17-3':{
  vip:[1,'taste','My guest chose the pâté. Let them taste the wine for us. Which white would bring a little honey and quince to the toast?'],
  collector:['I bought a case of Chenin in the Loire years ago. Which off-dry bottle has the quince note I remember?', 'Vouvray is made from Chenin Blanc. This demi-sec bottling has sweetness and quince to balance the richness of pâté.'],
  demanding:'I want something like quince jelly on this pâté, but it still needs to cut through the fat. Which white does both?',
  indecisive:'I’ve never ordered wine with pâté. I usually put fruit preserves on it. Is there a glass that would do the same thing?'
 },
 'dish17-5':{
  vip:[3,'wait','My guest stepped out. Could you hold the pour until they’re back and pick a dry Loire white to go with the chèvre?'],
  collector:['My cellar leans heavily toward the Loire. Which of your whites has the classic Sauvignon Blanc character I want with chèvre?', 'Sancerre Blanc is a Loire Sauvignon Blanc. Fresh herbal aromas and a sharp citrus edge make it a natural fit for goat cheese.'],
  demanding:'I need a dry white sharp enough for the dressing. I’d like fresh herbs on the nose, too. Which one would you open?',
  indecisive:'I like crisp French whites. I’d love to taste those fresh herbs again with every sip. Which one would you try?'
 },
 'dish17-6':{
  vip:[2,'toast','I’m about to give a toast. Could you pour before I start and pick a dry white with a hit of lime for the shrimp?'],
  collector:['I tasted a flight of Sauvignon Blanc on New Zealand’s South Island. Which dry, lime-scented white would take me back there?', 'Marlborough is on the South Island. Its Sauvignon Blanc brings dry citrus and cut grass to the shrimp.'],
  demanding:'The sauce is sweet enough. I need a completely dry white with a sharp lime flavor. Which glass would you bring?',
  indecisive:'I love the lime in some Rieslings, but I want a dry glass this time. Which wine would give the shrimp that same lift?'
 },
 'dish17-7':{
  vip:[3,'pour','Just a little wine to start. Which red will bring out the oregano and stand up to the tomatoes on this toast?'],
  collector:['I’m comparing Tuscan reds at home. Which one is led by Sangiovese and has the acidity to match these tomatoes?', 'Chianti Classico is Sangiovese-led. Tart cherry and oregano echo the bruschetta, and the wine has the acidity for tomato.'],
  demanding:'Please skip the soft, jammy reds. I want tart cherries, a savory herb note and plenty of acidity. Which red fits?',
  indecisive:'I almost ordered a white for the tomatoes, but I feel like a red. Is there one with a tart cherry flavor and a bit of oregano?'
 },
 'dish17-8':{
  vip:[3,'check','Dinner is on me. One bill, please. Which fragrant white would give my guests roses and a little sweetness with the melon?'],
  collector:['I keep a few aromatic Alsace wines. Which grape would you pick for rose petals, lychee and spice with prosciutto?', 'Gewürztraminer has the rose and lychee aromas. A touch of sweetness in this Alsace bottling balances the salty ham.'],
  demanding:'I’d like to skip the oak. Which white smells of rose petals and has a little sweetness to go with the ham?',
  indecisive:'Salt on one side, sweet melon on the other. I’m lost. Could we do something a little sweet that smells like roses?'
 },
 'dish17-10':{
  vip:[1,'refill','Please check with me before refilling. Which fresh, lemony white would echo the herbs in the goat cheese filling?'],
  collector:['I have a soft spot for French Sauvignon Blanc. Which one would you pour for its lemon and herb notes with this ravioli?', 'Sancerre Blanc is Sauvignon Blanc. Its citrus and herbal character suits tangy goat cheese.'],
  demanding:'No oak or sweetness for me. I’m after fresh lemon and a real herbal edge with the goat cheese. What would you pour?',
  indecisive:'A light white sounds good, but I don’t want something too plain. Which one has the lemon and herb flavors in this filling?'
 },
 'dish17-11':{
  vip:[3,'host','I’ll approve the bottle myself. Which firm red has the dark cherry and vanilla I like with a ribeye, and who tastes first?'],
  collector:['I have some California Cabernet tucked away. Which bottle shows the firm tannins and vanilla from new oak I like with steak?', 'The Napa Cabernet brings a vanilla note from new oak and enough tannin for a marbled ribeye.'],
  demanding:'The last red was too soft. I want real grip, dark cherry and a little vanilla with the char. What can you recommend?',
  indecisive:'I’m torn between Merlot and something bolder. I like a red that dries my mouth a bit and tastes of vanilla. Which way would you go?'
 },
 'dish17-13':{
  vip:[3,'replace','Please switch out these white wine glasses. Which red has the tang for our tomato sauce and a little grip for the beef?'],
  collector:['I collect Sangiovese. Which red here would give me both that bright acidity and the savory edge I love with a meat ragù?', 'Chianti Classico is the Sangiovese-led wine. It has the acidity to match tomato and enough tannin for the beef.'],
  demanding:'I need a red with some bite for that tomato sauce and tannin for the beef. No soft plum flavors. Which would you choose?',
  indecisive:'I always get stuck on meat sauce. Is there a red with enough tang for the tomatoes and a bit of grip for the beef?'
 },
 'dish17-16':{
  vip:[3,'blind','My friend wants to guess the wine. Can you keep the label out of sight and pick a firm, cedar-scented red for the lamb?'],
  collector:['I’d like to compare this to a Left Bank bottle in my cellar. Which Cabernet-led red has a cedar note to go with the lamb?', 'The Haut-Médoc is on the Left Bank of Bordeaux. This Cabernet-led blend has cedar and enough structure for roast lamb.'],
  demanding:'Please find me a firm red with a distinct cedar smell. Nothing too plummy or light for my lamb. Which bottle fits?',
  indecisive:'I usually drink softer reds, but I love that smell of a cedar box. Which one would give me that with the lamb?'
 },
 'dish17-18':{
  vip:[3,'quiet','We’re discussing something private. Could you quietly show me a bold red with black plum for the steak?'],
  collector:['I’m building up the Argentine side of my cellar. Which full red would give me black plum and violet with the chimichurri?', 'Mendoza Malbec is the Argentine red here. Its dark fruit and body stand up to the steak and garlic.'],
  demanding:'That’s a lot of garlic. I need a full red with black plum, not a light one with red berries. Which would hold up?',
  indecisive:'Pinot is my usual order, but that garlic is strong. Is there something bigger with a deep plum taste I could try?'
 },
 'dish17-26':{
  vip:[2,'pour','Only a splash with the fruit, please. Which white has that same lychee perfume and a touch of rose?'],
  collector:['I’ve been buying whites from the French side of the Rhine. Which aromatic grape has the rose and ginger notes to pair with lychee?', 'Gewürztraminer from Alsace has the rose, ginger and lychee aromas. This bottle is off-dry, so it works well with fruit.'],
  demanding:'I want rose petals, a little sweetness and no grassy flavors. Which white will do that for the lychees?',
  indecisive:'I’m still deciding whether to have a last glass. Is there one that tastes a little sweet and smells like the fruit on my plate?'
 },
 // Maison Lumière and Le Ciel
 'dish19-0':{
  vip:[1,'blind','We’re tasting blind. Which Burgundy would you pour for lemon over toast with our oysters, and how would you present it?'],
  collector:['My white Burgundies are mostly from the Côte de Beaune. Which Chardonnay from farther north trades oak for lemon and chalk?', 'Chablis lies farther north, near Auxerre. Our example has no new oak, so a lemony edge comes through with the brine.'],
  demanding:'I want Chardonnay with these oysters. It has to be lean, lemony and free of new oak. Which one meets all three?',
  indecisive:'I love the grape in Meursault. I’m just afraid the buttery taste will drown out the oysters. What’s a lighter way to go?'
 },
 'dish19-1':{
  vip:[3,'refill','Ask before topping us up. Which of the Loire whites leans toward gooseberry and garden herbs with the basil?'],
  collector:['I’ve put away Sauvignon Blanc from both banks of the Loire. Which west bank bottle has more gooseberry than smoky flint?', 'Sancerre sits west of the river across from Pouilly-sur-Loire. The Sancerre on our list has gooseberry and fresh herbs.'],
  demanding:'It must be a dry Loire Sauvignon with gooseberry and herbs. I don’t want flint or grapefruit with my tomatoes. Which one?',
  indecisive:'The two Loire whites sound so similar. I like the smell of basil more than the smoky note you mentioned. Which way would you go?'
 },
 'dish19-2':{
  vip:[1,'wait','Please hold the pour until my guest gets back. Which off-dry Riesling would you pick for lime rather than peach?'],
  collector:['I’m comparing two German Prädikat wines from your list. Which off-dry Riesling shows more lime and green apple than peach?', 'These two Rieslings are both off-dry. The Mosel Kabinett has lime and green apple here. The Rheingau Spätlese has peach and honey.'],
  demanding:'I’ll take Riesling, but only if it’s off-dry, with green apple and lime. I don’t care for peach in my glass. Which one?',
  indecisive:'I’m looking at both Rieslings. I love tart apples with smoked fish and I’d like a little sweetness. Which bottle should we try?'
 },
 'dish19-3':{
  vip:[1,'price','I’d like to know the price without the others hearing it. Which white has quince and honey, and how will you quote it?'],
  collector:['I’ve tucked away a few bottles from Touraine. Which Chenin has enough sweetness to mimic quince preserves on my toast?', 'Vouvray is in Touraine. This demi-sec Chenin Blanc pairs quince and honey with enough acidity to refresh after the pâté.'],
  demanding:'I want a hint of sweetness without any floral perfume. Which white has quince, honey and enough acidity for the pâté?',
  indecisive:'I love the idea of a sweet white, but the pâté is rich already. Could I get a taste of quince jam and a bright finish together?'
 },
 'dish19-4':{
  vip:[2,'glass','I’ll switch to red for the main course. Could I have just one glass of something bright and salty with the calamari?'],
  collector:['I’m adding Atlantic whites to my cellar. Which one from Galicia would give me that saline edge and lime with fried squid?', 'Rías Baixas is in Galicia on the Atlantic coast of Spain. The Albariño here has lime and a saline finish that lifts the fried coating.'],
  demanding:'I want the finish to taste almost salty. No smoke, no toast, and it has to cut through the batter. Which white works?',
  indecisive:'I can’t decide between a smoky white and something that tastes of the sea. I’d love to bring out the brine. What would you pour?'
 },
 'dish19-5':{
  vip:[3,'taste','My guest knows this list. Could they taste first and try a dry, herbal white with enough acidity for the dressing?'],
  collector:['I have a dozen bottles from the eastern Loire. Which Sauvignon Blanc has the acidity for chèvre and the herbs to match the greens?', 'Sancerre Blanc comes from the eastern Loire. The Sauvignon Blanc in this bottle has both the acidity and herbal lift the salad needs.'],
  demanding:'I want fresh green herbs, not just lemon and apple. Which dry white can hold its own against both the cheese and the dressing?',
  indecisive:'I thought of Chablis for the tangy cheese. Then I tasted all those herbs. Is there an equally fresh white that picks them up?'
 },
 'dish19-6':{
  vip:[1,'replace','I can still smell the last wine in this glass. Could I have a clean one and a dry Sauvignon with passion fruit for my shrimp?'],
  collector:['I collect Sauvignon from the Loire and the South Island. Which bottle here has more passion fruit and lime than gooseberry?', 'Marlborough is on New Zealand’s South Island. This Sauvignon has a tropical note that stands up to the cocktail sauce.'],
  demanding:'Dry Sauvignon Blanc, please. Big on passion fruit and lime, light on gooseberry. Which bottle will stand up to this sauce?',
  indecisive:'I once had a Sauvignon that smelled of passion fruit. I forget where it came from. Which one tastes like that?'
 },
 'dish19-7':{
  vip:[1,'toast','I’d like glasses filled before my remarks. Which savory red could we toast with that has the bite for these tomatoes?'],
  collector:['I’ve cellared reds from the hills between Florence and Siena. Which Sangiovese blend brings sour cherry and herbs to the toast?', 'Chianti Classico is the historic Tuscan zone between Florence and Siena. The Sangiovese here has sour cherry and oregano.'],
  demanding:'I want sour cherry, oregano and enough tang for raw tomato. Nothing chocolatey. Which red is closest?',
  indecisive:'I’m between a juicy red and something more savory. I’d like to bring out the oregano and keep the tomatoes lively. What do you think?'
 },
 'dish19-8':{
  vip:[1,'quiet','Someone’s speaking. Could you quietly show me an off-dry white with roses and spice for the prosciutto?'],
  collector:['I’ve been collecting whites from the foothills of the Vosges. Which aromatic one will match this melon with rose and ginger?', 'Alsace lies by the Vosges. Our Gewürztraminer brings rose petals, lychee and ginger, with a little sweetness for the salty ham.'],
  demanding:'Please find a white with roses and ginger, just off-dry. Nothing with that sharp apple taste. Which would you pick?',
  indecisive:'I want to soften the salt, but I like a little spice, too. Is there a gently sweet white that smells of roses and ginger?'
 },
 'dish19-9':{
  vip:[1,'host','I’m hosting and I’ll taste first. Which Loire Sauvignon would you present for a flinty, grapefruit note in the mussel broth?'],
  collector:['My cellar is full of Sancerre. Which Sauvignon from the opposite bank of the Loire has that smoky flint note with grapefruit?', 'Pouilly-Fumé lies across the Loire from Sancerre. The bottle here is dry with grapefruit and flint, a match for the broth.'],
  demanding:'I want grapefruit and a touch of smoke, but no new oak. Which dry Loire white will give me that with the mussels?',
  indecisive:'I’m lost between the two French Sauvignons. I’d love a little grapefruit in the broth and a smoky smell. Which glass is that?'
 },
 'dish19-10':{
  vip:[3,'pour','A small pour, please. Which unoaked Sauvignon has more fresh herbs and lemon than tropical fruit for my ravioli?'],
  collector:['I cellar Sauvignon from both hemispheres. Which has more herbs and lemon than tropical fruit for the chèvre?', 'The Loire Sancerre is the more herbal Sauvignon on this list. The Marlborough bottle has a stronger passion fruit note.'],
  demanding:'I want a dry white with lemon and fresh herbs. No barrel flavors, no tropical fruit. Which one would you put with the ravioli?',
  indecisive:'Both Sauvignons sound good. Could we try the one that tastes more like lemon and the fresh herbs in the filling?'
 },
 'dish19-11':{
  vip:[2,'check','I’m covering dinner for everyone. Could you keep us on one bill and bring a firm Cabernet with dark cherry and vanilla for the ribeye?'],
  collector:['My cellar is mostly Left Bank Bordeaux. Which wine keeps the lead grape but shows the dark cherry and new oak I remember from Oakville?', 'Oakville is in Napa Valley. The Napa Cabernet shares the lead grape of this Haut-Médoc but shows more vanilla and dark cherry.'],
  demanding:'I want Cabernet with the grip for a ribeye. Dark cherry and vanilla are fine, but skip the cedar. Which bottle fits?',
  indecisive:'I normally get a red Bordeaux. Is there something with the same firm feel and a little vanilla in place of that cedar smell?'
 },
 'dish19-12':{
  vip:[1,'wait','Please wait for the others before you pour. Which silky red gives me cherry and a hint of forest floor with the duck?'],
  collector:['I’ve got a few bottles from the Côte de Beaune. Which Pinot from there would give me silky tannins and forest floor with duck?', 'Volnay is a Côte de Beaune village. This Pinot Noir has earthy cherry fruit and soft tannins that suit delicate duck meat.'],
  demanding:'Silky tannins are essential. I also want red cherry, an earthy smell and enough freshness for the duck skin. Which would you open?',
  indecisive:'I like the perfume of Barolo but that drying feel worries me. Is there an earthy cherry red with a much softer touch for the duck?'
 },
 'dish19-13':{
  vip:[1,'blind','My guest is trying to name the grape. Can we hide the label and choose a savory red with tart cherry and oregano for the ragù?'],
  collector:['I collect Tuscan reds. Which Sangiovese-led wine has both the acidity for the tomato and the tannin to match the beef?', 'Chianti Classico is the Tuscan Sangiovese blend here. Its acidity, firm texture and savory herbs suit the ragù.'],
  demanding:'No soft, fruity reds tonight. I need a sour cherry edge, some tannin and an herbal note for the meat sauce. Which one can do that?',
  indecisive:'I’m tempted by the lighter red. Would we lose it in this sauce? Which one still has tart cherry and some grip for the beef?'
 },
 'dish19-14':{
  vip:[2,'price','I’d like to treat my guest discreetly. Which creamy, nutty Burgundy would you choose for the lobster, and how would you share the cost?'],
  collector:['I’ve put away Chardonnay from the Mâconnais and the Côte de Beaune. Which of those bottles has the richer, toasted nut finish here?', 'The Côte de Beaune wine here is Meursault. It gives more cream and toasted nuts than the pear-scented Pouilly-Fuissé from the Mâconnais.'],
  demanding:'It has to be white Burgundy, rich enough for drawn butter. I want toasted nuts and cream more than ripe pear. Which one works?',
  indecisive:'I keep coming back to both white Burgundies. If I really love the butter with the lobster, which one will give me the creamier sip?'
 },
 'dish19-15':{
  vip:[3,'taste','My guest collects Italian reds. I’d like them to taste first. Which firm red has roses and tart cherry for the short ribs?'],
  collector:['I cellar reds from the Langhe. Which Nebbiolo here has the high acidity, firm grip and rose perfume I love with braised beef?', 'Barolo comes from the Langhe in Piedmont. Its Nebbiolo brings roses, sour cherry, firm tannins and high acidity to the braise.'],
  demanding:'I want serious tannin and plenty of acidity, but I also expect roses and sour cherry on the nose. What do you have for short ribs?',
  indecisive:'I like floral reds, but these short ribs are rich. Can I get that smell of roses and still have plenty of grip for the beef?'
 },
 'dish19-16':{
  vip:[2,'quiet','Please show me the label without breaking into the conversation. Which of your two Bordeaux reds has more cedar and firmer tannins?'],
  collector:['I have plenty of Right Bank Merlot. Which Bordeaux here comes from the other side and brings cassis and pencil shavings to the lamb?', 'Haut-Médoc is on the Left Bank. This Cabernet-led wine is firmer and more cedar-scented than the Merlot-led Pomerol.'],
  demanding:'I’m set on Bordeaux. Firm tannins, blackcurrant and cedar, with very little plum. Which of these would you pour with lamb?',
  indecisive:'I’m trying to remember a Bordeaux that smelled like a cedar chest. Was it the softer one or the firmer one? Which would you pour?'
 },
 'dish19-17':{
  vip:[1,'glass','Just a glass with the chicken. Which Chardonnay has some toast and ripe pear without a creamy finish?'],
  collector:['I’ve been buying Mâconnais Chardonnay. Which white Burgundy has that blend of ripe pear and toast I like with browned chicken skin?', 'Pouilly-Fuissé is the Mâconnais Chardonnay here. It shows ripe pear and toast, with less cream than the Meursault.'],
  demanding:'A little oak is fine. I want ripe pear and golden apple without a big creamy finish. Which Chardonnay would you send out?',
  indecisive:'I think I want some toast to go with the crispy skin, but I’m unsure about a buttery wine. Could we go for pear and toast together?'
 },
 'dish19-18':{
  vip:[2,'replace','Could we change glasses after that white? Which bold red has the plum and violet notes I like with chimichurri?'],
  collector:['My cellar has reds from both sides of the Andes. Which one from the Argentine side has plum and violets for this grilled steak?', 'Mendoza lies east of the Andes in Argentina. This Malbec is bold enough for the garlic and has plum and violet notes.'],
  demanding:'Plenty of body for the garlic, black plum and violets on the nose. I’d pass on chocolate or sweet spice. Which red works?',
  indecisive:'I like the sound of both big reds. I’m more excited by dark plum and flowers than by chocolate. Which one would you bring?'
 },
 'dish19-19':{
  vip:[1,'refill','Please ask before pouring more. Which off-dry Riesling would calm the curry heat with ripe peach and a little honey?'],
  collector:['I have Riesling from the Mosel and the Rhine. Which of your off-dry bottles shows the peach and honey I recall from Rüdesheim?', 'Rüdesheim is in the Rheingau. Our Spätlese is off-dry and peachy, with more honey than the Mosel Kabinett.'],
  demanding:'I want a touch of sweetness for the heat and ripe stone fruit, not green apple. Which Riesling meets both requests?',
  indecisive:'I’d like something to take the edge off the curry. Both Rieslings sound good. Which one leans toward peaches and honey?'
 },
 'dish19-24':{
  vip:[2,'toast','We’re making a toast over dessert. Could you fill the glasses before I speak and choose a white with peach and honey for the fruit?'],
  collector:['I collect German whites with a little residual sugar. Which of these has enough sweetness for the peaches and a honeyed finish?', 'Our Rheingau Spätlese is off-dry and shows peach and honey. Vouvray is also off-dry here, but its fruit is more quince.'],
  demanding:'No tart apple or quince. I’d like an off-dry white with ripe peach, honey and a fresh finish. What would you bring?',
  indecisive:'My dry wine suddenly tastes sharp. Should I change to something a little sweet? Which one has that same ripe peach flavor?'
 },
 'dish19-26':{
  vip:[1,'host','I’ll taste for the table. Which off-dry white would you offer for the scent of roses and a little ginger with the lychees?'],
  collector:['I’m restocking the Alsace shelf. Which off-dry white has the rose, lychee and ginger aromas to mirror our last course?', 'Our Alsace Gewürztraminer has the rose and ginger perfume and a little sweetness. The Chenin and Riesling lean toward orchard fruit.'],
  demanding:'I want enough sweetness for the fruit, an unmistakable scent of roses, and a hint of ginger. Which white does all three?',
  indecisive:'The honeyed white sounds nice, but I want to keep that flowery lychee taste. Is there one with roses and a hint of spice?'
 }
 };
 function create(row,kind){
  const entry=cases[row.code];
  if(!entry?.[kind])return row;
  const item={...row,occasion:kind};
  if(kind==='vip'){
   const [other,request,q]=entry.vip;
   const [yes,no,why]=service[request];
   const options=[0,other].flatMap(i=>[yes,no].map(action=>names[row.needs[i]]+' · '+action));
   const note=vipNotes[row.dish.split(' · ')[1]];
   return {...item,q,options,a:options[0],why:why+' '+(note||row.why)}
  }
  if(kind==='collector'){
   const [q,why]=entry.collector;
   return {...item,q,why}
  }
  return {...item,q:entry[kind]}
 }
 return {create,service}
})();
;
/* regulars.js */
// A guest belongs to the current career. Keep a compact record for each
// seated look. Only lifetime counters travel into a new career.
const guestBook=(()=>{
 const names=['Nico','Mae','Eli','Rae','Owen','Bea','Mina','Leo','Jo','Max',
  'Iris','Luca','Sam','Jade','Alex','Theo','Alma','Ben','Kai','Ada',
  'Finn','Nora','Milo','Lena','Tess','Pia','Ari','Remy','Noel','Kit'];
 const name=guest=>names[guest.look];
 const tip=wins=>5*Math.min(3,wins+1);
 // Use the wine the diner really ordered, including the vintage-free
 // regional distinction when the house has more than one of a variety.
 const bottles={
  0:'Albariño',1:'Chablis',2:'Meursault',3:'Pouilly-Fuissé',7:'Vouvray',8:'Gewürztraminer',
  11:'Mosel Riesling',12:'Rheingau Riesling',13:'Sancerre',14:'Pouilly-Fumé',
  15:'Marlborough Sauvignon Blanc',20:'Haut-Médoc',22:'Napa Cabernet',28:'Malbec',
  33:'Barolo',35:'Volnay',41:'Chianti Classico',
  4:'Napa Chardonnay',29:'Pomerol',40:'Brunello',48:'Rioja Reserva',49:'Rioja Gran Reserva'
 };
 // The memory sets the starting point. A second preference separates the
 // new bottle from the other three choices on that particular dinner menu.
 const requests={
  0:'Could we try a Spanish white with a little lime and that salty tang I love?',
  1:'Could I try a lean Burgundy with lemon and green apple, easy on the oak?',
  2:'Which white Burgundy would give me toasted nuts and a really creamy finish?',
  3:'I’d love a white Burgundy with ripe pear and just a little toast. Which one?',
  7:'Could I get a slightly sweet Loire white with that lovely quince flavor?',
  8:'Which white has a hint of sweetness and smells of roses and fresh lychee?',
  11:'Could I try a delicate German white with green apple, lime and a little sweetness?',
  12:'Which off-dry German white tastes of ripe peach with a little honey?',
  13:'Could you pick a dry Loire white with gooseberry and a fresh herbal lift?',
  14:'Is there a dry Loire white with grapefruit and a whiff of struck flint?',
  15:'Which New Zealand white has plenty of lime and that passion fruit smell?',
  20:'Could we have a firm Left Bank red with blackcurrant and a hint of cedar?',
  22:'How about a California red with firm tannins, dark cherry and a little vanilla?',
  28:'Which Argentine red would give me black plum and a hint of violets?',
  33:'Could we have a firm Piedmont red with sour cherry and dried roses?',
  35:'I’d like a silky red Burgundy with a little forest floor under the cherry. Which one?',
  41:'Which Tuscan red has tart cherry, a hint of oregano and a little grip?'
 };
 // Favor a direct comparison when tonight's menu has a close match.
 const comparisons={
  0:{1:'Could we keep that salty edge but try a French Chardonnay with more green apple?',
     13:'Could we keep that citrus snap and get more fresh herbs and gooseberry this time?'},
  1:{0:'Could we keep that bright, salty edge but go to Spain for a little more peach?',
     2:'Could we stay with white Burgundy and go richer, with cream and toasted nuts?',
     3:'Another white Burgundy, please. Which one has ripe pear and a little toast?',
     13:'Could we keep that lemony freshness but go for gooseberry and herbs instead of apple?'},
  2:{1:'Could we stay in Burgundy but trade the creamy oak for lemon and green apple?',
     3:'Another white Burgundy sounds good. Could we go lighter on the cream and get more pear?'},
  3:{1:'Can we stay with Chardonnay but lose the toast and go for crisp lemon and chalk?',
     2:'Which other white Burgundy would give me more cream and toasted hazelnut?'},
  7:{11:'Could we keep that touch of sweetness but go lighter, with green apple and lime?',
     12:'Can we keep that honeyed edge but try a German white with more ripe peach?',
     8:'Could we keep a little sweetness and trade quince for lychee and roses?'},
  8:{7:'I’d love that hint of sweetness again. Which Loire white gives me quince and honey?',
     11:'Could we keep a little sweetness but go lighter and brighter, with apple and lime?',
     12:'Which German white keeps a little sweetness but tastes more of peach and honey?'},
  11:{7:'Can we keep that sweet and tart balance but try a Loire white with a little quince?',
      12:'Could we stay with the same grape and get a fuller glass with more peach and honey?',
      8:'Could we keep a touch of sweetness and get a bigger perfume of roses and lychee?'},
  12:{7:'Could we keep that touch of honey but go to the Loire for a little quince?',
      11:'Which other Riesling is lighter, with more green apple and lime than peach?',
      8:'Could we keep the hint of sweetness but try a white that smells of lychee and roses?'},
  13:{1:'Could we keep the bright acidity and swap the grassy notes for green apple and chalk?',
      14:'Can we stay with the same Loire grape and try something more flinty, with grapefruit?',
      15:'Which wine keeps that grassy note but gives us more passion fruit and lime?'},
  14:{13:'Could we stick with the same Loire grape and try something more herbal, with gooseberry?',
      15:'Which wine keeps that grassy note but leans more toward passion fruit than flint?'},
  15:{13:'Could I try the same grape from the Loire, with more gooseberry and fresh herbs?',
      14:'Could we try the same grape in France, with a little smoke and grapefruit?'},
  20:{22:'Could we try the same lead grape in California, with dark cherry and more vanilla?',
      28:'Could we keep that dark fruit but try an Argentine red with a softer feel and violets?',
      33:'Could we keep that firm grip and try something Italian that smells of dried roses?'},
  22:{20:'What’s a Left Bank red with that same lead grape and a bit more cedar than vanilla?',
      28:'Could we keep the weight but go for plum and violets in an Argentine red?',
      35:'Could we go much lighter tonight, with silky tannins and that earthy red Burgundy flavor?'},
  28:{22:'Could we try a California red with the same weight but more dark cherry and vanilla?',
      20:'I’d like that dark fruit again. Which Left Bank red has a firmer grip and some cedar?',
      33:'I liked the floral note. Which Italian red has dried roses and a much firmer grip?'},
  33:{41:'Another Italian red with tart cherry sounds good. Could we go for less grip and more herbs?',
      35:'Could we keep that red cherry but go much silkier with an earthy Burgundy?',
      20:'I’d love another firm red. What would give me blackcurrant and cedar from the Left Bank?'},
  35:{41:'Could we keep the red cherry and pick up some grip and oregano in a Tuscan red?',
      33:'Could we stay with red cherry but go for serious grip and dried roses from Piedmont?'},
  41:{33:'Could we stay in Italy and trade that herbal note for dried roses and more tannin?',
      35:'Could we keep that cherry flavor and go softer, with an earthy red Burgundy?'}
 };
 // A regular keeps the same tone when requesting a new bottle, even if
 // they follow the player to a different restaurant.
 const greetings=[
  ['I loved that % last time.','That % was just right.','I enjoyed your % pick.'],
  ['You picked a great % for us!','We’re back! That % was a hit.','We loved your %!'],
  ['We still talk about that %.','I saved the cork from that %.','I still remember your %.'],
  ['Remember the % you poured us?','Wasn’t that % lovely?','Do you remember our %?']
 ];
 const reactions=[
  ['That sounds just right. I’ll have a glass.','I had something a little different in mind.'],
  ['I knew we could count on you! We’ll take it.','Maybe another idea? We’d love to try something new.'],
  ['You remembered what I like. I’m glad we came back.','Could we try something closer to what I asked for?'],
  ['That sounds lovely. Shall we try it?','Is there a closer match on the list?']
 ];
 function reply(o){
  return reactions[o.regular.look%reactions.length][o.good?0:1]
 }
 function create(row,guest){
  if(!guest||!bottles[guest.wine])return row;
  const from=guest.wine,to=row.needs[0],wine=bottles[from];
  const ask=comparisons[from]?.[to]||requests[to];
  if(!ask||from===to)return row;
  const openings=greetings[guest.look%greetings.length];
  const q=openings[guest.wins%openings.length].replace('%',wine)+' '+ask;
  return {...row,q,occasion:'regular',regular:{...guest}}
 }
 function remember(book,report,item){
  if(!report.level||report.critic||!item?.good||item.expired||!item.dish)return;
  const look=item.guest?.look,row=byCode.get(item.code)||regionalNight.rows.get(item.code),wine=row?.needs?.[0];
  if(!Number.isInteger(look)||!names[look]||!bottles[wine]||row.tier!==Math.min(report.level,2))return;
  // A VIP chooses wine and service in one answer. The wine is still the
  // first keyed bottle in the same dish row.
  if(item.occasion!=='vip'&&item.a!==row.a)return;
  const previous=book[look];
  if(!item.regular&&(previous?.returned||previous?.wins))return;
  const wins=item.regular?item.regular.wins+1:0;
  book[look]={look,wine,level:report.level,night:report.night,wins,returned:!!item.regular}
 }
 function restore(state,b){
  if(b.regulars||state.free)return;
  const book=b.regulars={};
  // Existing careers can supply the real diner from a journal entry only
  // when there is a matching completed starred dinner. Never infer a visit.
  const byNight=new Map(b.reports.filter(r=>r.level>0).map(r=>[r.night,r]));
  for(const item of [...(state.log||[])].reverse()){
   const r=byNight.get(item.night);
   if(!r||r.critic||!item.dish)continue;
   remember(book,r,item);
   if(item.occasion&&!item.good&&!r.occasion&&!r.missedOccasion)
    r.missedOccasion={kind:item.occasion,table:item.table,expired:!!item.expired}
  }
 }
 function eligible(){
  if(!starredService())return [];
  return Object.values(s.record?.regulars||{}).filter(g=>g.night<s.night&&g.level>0&&names[g.look]&&bottles[g.wine])
 }
 function assign(guests,options){
  // A loyal diner gets a chance to come back again. Prefer a first-hand
  // comparison to the last wine, and always pick a different bottle.
  const returning=guests.filter(g=>g.wins);
  if(returning.length&&Math.random()<.5)guests=returning;
  const pairs=guests.flatMap(g=>options.filter(r=>g.wine!==r.needs[0]&&requests[r.needs[0]]).map(r=>({g,r})));
  if(!pairs.length)return;
  const comparable=pairs.filter(({g,r})=>comparisons[g.wine]?.[r.needs[0]]);
  const sameColor=pairs.filter(({g,r})=>cellar[g.wine].color===cellar[r.needs[0]].color);
  const pool=comparable.length?comparable:sameColor.length?sameColor:pairs;
  const plausible=leastSeen([...new Set(pool.map(p=>p.r))]);
  const row=pick(plausible),guest=pick(pool.filter(p=>p.r===row)).g;
  return {code:row.code,regular:{...guest}}
 }
 function close(b,r){
  if(!starredService()||r.critic)return;
  const c=s.floor?.celebration;
  const item=s.log.find(o=>o.night===r.night&&o.dish&&(!c||o.table===c.table));
  if(c&&!r.occasion)r.missedOccasion={kind:c.kind,table:c.table,expired:!item||item.expired};
  if(c?.regular){
   r.regular={...c.regular};
   if(b.regulars[c.regular.look])b.regulars[c.regular.look].returned=true
  }
  remember(b.regulars,r,item);
  if(r.regular&&r.occasion)r.newWine=b.regulars[r.regular.look].wine
 }
 function note(r){
  const g=r.regular;
  if(!g||!r.level)return '';
  const n=g.wins+1;
  const result=r.occasion?n+' happy return'+(n===1?'':'s'):r.missedOccasion?.expired?'Missed visit':'Pairing missed';
  const memory=r.occasion?bottles[g.wine]+' → '+bottles[r.newWine]:'Last favorite · '+bottles[g.wine];
  return '<div class="guestMemory">'+celebrations.badge('regular')+'<div><b>'+name(g)+' · '+result+'</b><span>'+memory+'</span></div></div>'
 }
 function profile(b){
  if(!starredService())return '';
  const guests=Object.values(b.regulars||{}).filter(g=>g.returned).sort((a,b)=>b.wins-a.wins||b.night-a.night);
  if(!guests.length)return '';
  return '<details><summary>Regulars · '+guests.length+'</summary>'+
    guests.map(g=>'<div class="guestMemory">'+celebrations.badge('regular')+'<div><b>'+name(g)+' · '+g.wins+' happy return'+(g.wins===1?'':'s')+'</b><span>'+bottles[g.wine]+' · Shift '+g.night+'</span></div><strong>+'+cash(tip(g.wins))+'</strong></div>').join('')+
    '<p>Each guest remembers their last successful pairing. The amount shown is their extra tip if you get the next one right.</p></details>'
 }
 return {name,tip,create,reply,restore,eligible,assign,close,note,profile,bottleName:id=>bottles[id]}
})();
;
/* faults.js */
// These are original service situations. Keep them out of the quiz, Free Play
// and blind-tasting banks. Only a reserved Career table can draw one.
// Sensory references for the scenarios and the limits of a visual diagnosis:
// https://www.wsetglobal.com/news-insights/insight-opinion/common-wine-faults-and-how-to-spot-them/
// https://www.awri.com.au/industry_support/winemaking_resources/sensory_assessment/recognition-of-wine-faults-and-taints/wine_faults/
// https://www.awri.com.au/industry_support/winemaking_resources/fining-stabilities/hazes_and_deposits/microbiological/
// https://www.awri.com.au/wp-content/uploads/TN09.pdf
const wineFaults=(()=>{
 const names={cork:'Cork taint',oxygen:'Oxidation',heat:'Heat damage',fizz:'Refermentation',sulfur:'Reduction'};
 const cases=new Map();
 const next='Your next step?',cause='Likely cause?',both='Cause and response?';
 function add(fault,n,id,fact,voice,prompt,options,why,reply){
  const code='fault-'+fault+'-'+n,check=cellar[id].label.split(',')[0]+' · '+fact;
  // The note comes from the sommelier, separately from the guest’s words.
  // Include it in the journal and retries, where there is no table scene.
  cases.set(code,{code,fault,tier:n<4?1:2,name:'Wine faults',advice:true,needs:[id],
   voice,check,prompt,options,a:options[0],q:'“'+voice+'” '+check+'. '+prompt,why,reply})
 }
 // One star. Ask for the next move, or what best explains the guest's experience.
 add('cork',1,13,'Same smell in a clean glass',
  'This smells like wet cardboard. I barely smell any fruit. Could you check it?',next,
  ['Check a replacement bottle','Let this bottle breathe','Serve it a little cooler','Strain it into a decanter'],
  'A musty smell with muted fruit points to cork taint. Check another bottle before pouring it for the table.',
  'That second glass smells like the wine I remember.')
 add('cork',2,38,'You confirm a musty smell',
  'It smells like old books in a damp basement. Where did the cherry go?',cause,
  ['Cork taint','Heat damage','Reduction','Oxidation'],
  'Cork taint can hide fruit behind a damp, musty odor. Offer a fresh bottle and clean glasses.',
  'Thanks for checking. I thought it was just me.')
 add('cork',3,1,'One glass smells musty',
  'My wife’s glass smells fine. Mine smells like a damp towel. Same bottle. Can you check?',next,
  ['Compare a pour in a clean glass','Aerate both glasses together','Chill the bottle a little more','Rinse my glass with more wine'],
  'Check the glass before blaming cork taint. A clean sample helps tell a musty glass from a problem with the wine.',
  'That’s much better in the clean glass. Thank you.')
 add('oxygen',1,9,'Young wine · Open for days',
  'It was pale on Friday. Now it’s brown and smells like a bruised apple. What happened?',cause,
  ['Oxidation','Cork taint','Reduction','A second fermentation'],
  'Air exposure can dull fresh fruit and turn a young white brown. Retire the open bottle and check a fresh pour.',
  'I’d love to try it from a freshly opened bottle.')
 add('oxygen',2,15,'By the glass · Stale on tasting',
  'I usually taste lime. Today it’s flat and smells of bruised apples.',next,
  ['Replace it from a fresh bottle','Pour again from the open bottle','Give the wine more air','Cool this glass down further'],
  'Bruised apple and lost freshness suggest oxidation. A new glass from the same tired bottle would taste the same.',
  'There’s that fresh lime again. Thank you.')
 add('oxygen',3,13,'Young vintage · Deep amber',
  'Is this supposed to smell like old walnuts? I remember it being fresh and grassy.',cause,
  ['Excess oxygen exposure','Cork taint','Sulfur compounds on opening','A second fermentation'],
  'The amber color and stale nutty taste suggest oxidation in this young Sancerre. Check a different bottle.',
  'I’m glad you knew how it usually tastes.')
 add('heat',1,28,'Case spent days in a hot van',
  'It tastes like stewed plums. Could something have happened on the way here?',cause,
  ['Heat damage in transit','Cork taint','Reduction','Fermentation in the bottle'],
  'Prolonged heat can dull fruit and leave a cooked taste. Check a bottle from a different shipment.',
  'Could we try the one from the cellar instead?')
 add('heat',2,25,'Hot storage · Seepage at cork',
  'We’ve had this before. This bottle tastes cooked and tired. Can we try another?',next,
  ['Check a bottle stored elsewhere','Cool this bottle and pour again','Air this bottle in a decanter','Strain this wine through a filter'],
  'Seepage alone is inconclusive. The heat history and cooked taste together warrant a bottle from unaffected stock.',
  'That’s the bright fruit we were hoping for.')
 add('heat',3,22,'Weeks in a sunny window',
  'It tastes like cooked fruit. Could a few minutes on ice bring it back?',next,
  ['Check a bottle from cool storage','Cool this bottle and try again','Aerate this bottle before chilling','Decant it into a chilled carafe'],
  'Chilling can correct serving temperature. It cannot restore fresh aromas lost to prolonged heat damage.',
  'Thanks for explaining why chilling it wouldn’t help.')
 add('fizz',1,7,'Normally clear and still',
  'The first bottle was still. This one’s cloudy, smells yeasty and keeps fizzing. Why?',cause,
  ['Fermentation restarted','Cork taint','Too much air after opening','Harmless wine crystals'],
  'Unexpected fizz with haze and a yeasty smell suggests refermentation. Stop pouring and check a replacement.',
  'Thanks for catching that before we shared it.')
 add('fizz',2,8,'Still wine · New haze and fizz',
  'I feel bubbles on my tongue and smell bread dough. Is that normal for this wine?',next,
  ['Set it aside and check another','Let the bubbles fade and pour','Filter it into a clean carafe','Serve it colder in a flute'],
  'Refermentation can produce gas and a yeasty haze in a still wine. Hold this bottle and alert the cellar team.',
  'I’d prefer a fresh bottle too. Thank you.')
 add('fizz',3,11,'Clear first bottle · Hazy second',
  'This one’s less sweet, and now it’s foamy and smells of yeast. What happened?',cause,
  ['Yeast fermenting leftover sugar','Cork taint muting the fruit','Oxidation after opening','Crystals forming in the cold'],
  'Yeast can restart fermentation in the bottle, using sugar and producing gas. The change from the first bottle matters.',
  'I’m glad we checked before pouring the rest.')
 add('sulfur',1,5,'Smell fades with a gentle swirl',
  'I smelled rotten eggs at first. Now I’m getting apple. Can we see if it clears?',next,
  ['Swirl a small pour and reassess','Filter the wine through a strainer','Warm the entire bottle','Decant and serve it right away'],
  'Some reductive sulfur smells fade with air. Recheck a small sample and offer a replacement if the odor persists.',
  'That little bit of air made a difference.')
 add('sulfur',2,15,'Freshly opened · Improves in air',
  'At first I smelled egg. Now I’m getting passion fruit. What was that first smell?',cause,
  ['Reduction','Oxidation','Cork taint','Heat damage'],
  'Some volatile sulfur compounds give an eggy smell that can fade with air. Check that the wine now smells clean.',
  'It’s opening up nicely. I’ll try that glass.')
 add('sulfur',3,41,'Odor persists after airing',
  'It still smells like rotten eggs in the new glass. Could we try another bottle?',next,
  ['Check another bottle for them','Keep airing it through dinner','Serve it at a lower temperature','Strain it into a clean decanter'],
  'Some reductive odors persist. With the smell still dominating the wine, replace the bottle and check the new one.',
  'Thank you. I’m glad we didn’t have to keep waiting.')

 // Two and three stars. Both the suspected fault and the response must fit.
 // Vary the plausible diagnoses, and whether a check or exchange comes first.
 add('cork',4,35,'You confirm the odor in two glasses',
  'The last bottle was all cherries. This smells like a damp box. Can we save it?',both,
  ['Cork taint · Replace the bottle','Oxidation · Replace the bottle','Cork taint · Decant and wait','Reduction · Swirl and recheck'],
  'Damp cardboard and suppressed fruit suggest cork taint. Aeration won’t reliably remove TCA. Check a new bottle.',
  'There’s the cherry I remembered.')
 add('cork',5,2,'No cork fragments in the glass',
  'I smell mustiness under the toast. Can the wine be off if the cork looks fine?',both,
  ['Cork taint · Verify in clean glass','Cork taint · Strain the wine','New oak · Pour the next round','Oxidation · Check a new bottle'],
  'An intact cork cannot rule out cork taint. Verify the smell in a clean glass, then replace the wine if confirmed.',
  'I’m glad you checked the wine itself.')
 add('cork',6,20,'Fresh pour · Mustiness persists',
  'All I smell is wet newspaper. The blackcurrant is gone. Would a little air help?',both,
  ['Cork taint · Check a new bottle','Reduction · Air a sample','Oak aging · Decant for sediment','Cork taint · Air a sample'],
  'Cork taint can flatten the fruit under a musty odor. Check a replacement instead of waiting for this one to open up.',
  'This bottle smells much clearer. Thank you.')
 add('oxygen',4,0,'Young white · Open several days',
  'It’s turning brown and tastes of old apple skins. Shouldn’t I be getting lime?',both,
  ['Oxidation · Open a fresh bottle','Reduction · Swirl a sample','Oxidation · Aerate the wine','Cork taint · Open a fresh bottle'],
  'Rapid browning and bruised apple after days open point to oxidation. More oxygen would compound the problem.',
  'The new pour has that fresh lime flavor again.')
 add('oxygen',5,1,'Open bottle · Golden brown',
  'Yesterday it was bright and lemony. Today I’m getting stale nuts. What changed?',both,
  ['Oxidation · Retire this bottle','Bottle age · Continue service','Reduction · Try a wider glass','Oxidation · Decant this bottle'],
  'A sudden change in an open bottle points to oxidation. Deliberately oxidative wines can be nutty, but this young Chablis has faded.',
  'I’d be happy to wait for a fresh pour.')
 add('oxygen',6,14,'Pale when opened · Now amber',
  'I remember smoke and grapefruit. Now all I taste is bruised apple. What happened?',both,
  ['Oxidation · Check a fresh pour','Reduction · Try a little air','Oxidation · Use a wider glass','Cork taint · Replace the bottle'],
  'Smoke can be part of this wine’s style. The darkening and loss of fruit suggest oxidation. Check a newly opened bottle.',
  'That’s the grapefruit I was looking for.')
 add('heat',4,39,'Delivery sat in summer heat for days',
  'The cork stuck out a bit. Why does this taste like cooked jam?',both,
  ['Heat damage · Check another lot','Cork taint · Check another lot','Heat damage · Cool and repour','Reduction · Aerate a sample'],
  'A raised cork alone proves little. Cooked fruit and prolonged heat exposure together suggest damage. Check unaffected stock.',
  'Thanks for finding one from another shipment.')
 add('heat',5,3,'Weeks above a hot kitchen pass',
  'It’s cold now, but the pear still tastes stewed. Why does it seem so tired?',both,
  ['Heat damage · Check cellar stock','Served warm · Chill a sample','Heat damage · Chill it again','Reduction · Air it briefly'],
  'Cool service cannot reverse storage damage. Compare with a properly stored bottle and flag the exposed stock.',
  'I can taste the fresh pear in this one.')
 add('heat',6,18,'Van overheated · Several corks rose',
  'The berries taste cooked and the neck is sticky. Is the wine okay?',both,
  ['Heat damage · Hold this shipment','Cork taint · Check a fresh glass','Heat damage · Rechill this case','Cork taint · Change the bottle'],
  'Several raised corks plus a cooked flavor after hot transport warrant holding the shipment and checking other stock.',
  'I appreciate you checking the rest of the case too.')
 add('fizz',4,12,'Off-dry still wine · New cloudiness',
  'This one’s fizzy, smells of dough and tastes less sweet. Why?',both,
  ['Refermentation · Hold the bottle','Retained gas · Continue pouring','Refermentation · Let it go flat','Oxidation · Change the bottle'],
  'Yeast can consume sugar and release gas. New haze and a yeasty smell point to refermentation. Stop serving this bottle.',
  'I’m glad we noticed before you poured for everyone.')
 add('fizz',5,7,'Still wine · First bottle clear',
  'This one’s cloudy and foaming. Is that bread dough I smell?',both,
  ['Refermentation · Check fresh stock','Sparkling style · Offer flutes','Retained gas · Swirl each glass','Refermentation · Filter and pour'],
  'Vouvray can sparkle by design. In this still bottling, new gas, haze and yeast point to refermentation. Set it aside.',
  'Thanks for taking it off the table. Let’s try a fresh one.')
 add('fizz',6,8,'Unusual yeast aroma · Still wine',
  'Is that sediment swirling around? Our first bottle didn’t have any fizz.',both,
  ['Refermentation · Stop pouring','Wine crystals · Decant carefully','Refermentation · Pour off the lees','Reduction · Air the wine'],
  'Crystals alone would not explain new fizz and yeast aromas. Suspect refermentation, set the bottle aside and alert the cellar.',
  'Let’s check another before we continue.')
 add('sulfur',4,42,'Eggy smell fades as fruit returns',
  'First I smelled sulfur. Now I get pepper and berries. Should we wait?',both,
  ['Reduction · Air a small sample','Oxidation · Air a small sample','Cork taint · Replace the bottle','Reduction · Pour without checking'],
  'Some reductive aromas dissipate with air. Reassess the sample with the guest before pouring for everyone.',
  'The berries are coming through now. Let’s try it.')
 add('sulfur',5,2,'Clean glass · Odor persists in air',
  'This still smells strongly of rotten eggs. Could we change it?',both,
  ['Reduction · Check a replacement','Reduction · Decant and wait','Cork taint · Check a replacement','Oxidation · Try a fresh bottle'],
  'A faint smoky note can suit the style. A dominant, persistent eggy odor suggests a reductive fault. Honor the request to replace it.',
  'Thank you for taking that seriously.')
 add('sulfur',6,14,'Fresh pour · Aroma changes in air',
  'It smelled of eggs at first. Now I get grapefruit. Is it the cork?',both,
  ['Reduction · Reassess after air','Cork taint · Replace the bottle','Oxidation · Reassess after air','Reduction · Filter out sediment'],
  'An eggy smell fading in air fits volatile sulfur compounds. Recheck the sample. If the odor still dominates, offer a new bottle.',
  'There’s the citrus. I’m happy with this glass.')
 return {cases,names}
})();
;
/* house-list.js */
// Service reference. Only wine.js owns numeric bottle IDs, so changing
// a section here never changes saved careers, pairings or blind flights.
// House pours illustrate the styles studied. Notes describe our selection.
// See BEVERAGES.md for the question sources. Additional style references:
// https://www.bjcp.org/style/2021-beer-style-guidelines/
// https://japansake.or.jp/sake/en/wp-content/uploads/2022/06/Japanese-Sake_Service-and-Knowledge_The-Sake-Manual.pdf
// https://iba-world.com/iba-cocktails/
// https://www.ivdp.pt/en/wines/port-wines/special-categories
const houseList=(()=>{
 const sections=[],items=[],byName=new Map();
 // Menu name | house note | alternate spellings and search terms
 function add(family,name,icon,lines,keywords=''){
  // Only index terms that apply to the entire section. A search for
  // "mezcal" should not find tequila just because the two share a heading.
  const category={flute:name==='Champagne'?'champagne':'sparkling wine',pink:'rose',beer:'beer',sake:'sake',
   rocks:'whisky',brandy:'brandy eau de vie',liqueur:'liqueurs',coupe:'cocktails'}[icon]||'';
  const rows=lines.trim().split('\n').map(line=>{
   const [label,note,aliases='']=line.split('|');
   const row={label,note,key:'h'+items.length,terms:[category,label,note,aliases,keywords].join(' ')};
   items.push(row);byName.set(label,row);return row
  });
  sections.push({family,name,icon,rows})
 }
 add('Wine','Champagne','flute',`
Champagne Brut|Non-vintage · Pol Roger Brut Réserve|nv dry sparkling france
Vintage Champagne|Louis Roederer · Cristal|millesime brut france
Blanc de Blancs|Taittinger · Comtes de Champagne, Chardonnay|white
Blanc de Noirs|Pinot Noir and Meunier · White from dark grapes|pinot meunier
Cuvée Rosé|Laurent-Perrier · Pinot Noir|pink rose de saignee maceration
Brut Nature|No added sugar at dosage|zero dosage
Extra Brut|Very dry, brisk citrus finish
Extra Dry|A little softer than Brut
Sec|A touch of sweetness with ripe pear
Demi-Sec|Sweet apple and brioche|dessert
Doux|Our sweetest Champagne|dessert
La Grande Dame|Veuve Clicquot · Vintage
Cuvée Sir Winston Churchill|Pol Roger · Vintage
Belle Époque|Perrier-Jouët · Vintage
Blanc des Millénaires|Charles Heidsieck · Chardonnay
Bollinger R.D.|Late disgorgement · Extra Brut|recently disgorged
Dom Pérignon P2|Extended time on the lees|plenitude
Les Chétillons|Pierre Péters · Le Mesnil-sur-Oger|cuvee speciale chardonnay
Krug Grande Cuvée|Blend of multiple vintages|multi vintage nv
Krug Clos du Mesnil|Single vineyard · Chardonnay|blanc de blancs
Krug Clos d’Ambonnay|Single vineyard · Pinot Noir|blanc de noirs
`,'France sparkling bubbles')
 add('Wine','Other sparkling wines','flute',`
Prosecco Extra Dry|Italy · Glera, fresh pear and apple|veneto tank method
Cava|Spain · Macabeo, Xarel·lo and Parellada|penedes traditional method
Franciacorta|Lombardy · Chardonnay, fine mousse|italy traditional method
Trentodoc|Trentino · Mountain-grown Chardonnay|italy trento doc
Crémant de Loire|France · Chenin Blanc, quince|loire valley
Crémant de Bourgogne|Burgundy · Chardonnay and Pinot Noir|france
Crémant d’Alsace|France · Pinot Blanc, orchard fruit
Crémant de Limoux|France · Chardonnay and Chenin Blanc|languedoc
Pét-nat|Loire · Lightly cloudy, tart apple|petillant naturel ancestral method france
Moscato d’Asti|Piedmont · Sweet, lightly sparkling Muscat|italy frizzante
Asti Spumante Dolce|Piedmont · Sweet Muscat, lively foam|italy moscato bianco
Lambrusco|Emilia-Romagna · Dry, fizzy red|italy
Brachetto d’Acqui|Piedmont · Sweet red, rose and berries|italy
`,'bubbles')
 add('Wine','Rosé','pink',`
Côtes de Provence|France · Pale, dry and citrusy|grenache
Tavel|Southern Rhône · Raspberry and spice|grenache france
Rosé des Riceys|Champagne · Still Pinot Noir rosé|france
`,'pink wine')
 add('Wine','Regional whites','white',`
Muscadet Sèvre et Maine|Loire · Melon de Bourgogne, sur lie|france
Quincy|Loire · Sauvignon Blanc|france
Savennières|Loire · Dry Chenin Blanc|france
Chinon Blanc|Loire · Chenin Blanc|france
Saumur Blanc|Loire · Chenin Blanc|france
Bordeaux Blanc|France · Sauvignon Blanc and Sémillon|graves
Bourgogne Aligoté|Burgundy · Tart lemon and apple|france
Riesling, Alsace|France · Dry with a citrus lift
Pinot Gris, Alsace|France · Pear and spice
Condrieu|Northern Rhône · Viognier|france
Gavi|Piedmont · Cortese|italy
Soave Classico|Veneto · Garganega|italy
Vernaccia di San Gimignano|Tuscany · Almond and lemon|italy
Vermentino di Sardegna|Sardinia · Citrus and herbs|italy
Rueda|Spain · Verdejo
Rioja Blanco|Spain · Viura|macabeo
Vinho Verde|Portugal · Alvarinho|albarino
Grauburgunder|Germany · Pinot Gris
Riesling Trocken|Rheingau · Dry Riesling|germany
Grüner Veltliner|Wachau · Pear and white pepper|austria danube
Riesling, Wachau|Austria · Dry, white peach|danube
Furmint|Tokaj · Dry, with crisp acidity|hungary
Riesling, Finger Lakes|New York · Lime and green apple|united states usa
Sauvignon Blanc, Casablanca|Chile · Citrus and cut grass|valley
Chenin Blanc, Stellenbosch|South Africa · Apple and quince|steen
Sémillon, Hunter Valley|Australia · Lemon and toast
Riesling, Clare Valley|South Australia · Lime zest
Chardonnay, Margaret River|Western Australia · Peach and oak
`,'wine white')
 add('Wine','Regional reds','red',`
Beaujolais Nouveau|France · Young Gamay, fresh berries|burgundy
Morgon|Beaujolais · Gamay, dark cherry|burgundy france
Sancerre Rouge|Loire · Pinot Noir|france
Pinot Noir, Alsace|France · Red cherry and spice
Pauillac|Bordeaux · Cabernet Sauvignon blend|france medoc
Margaux|Bordeaux · Cabernet Sauvignon blend|france medoc
Saint-Julien|Bordeaux · Cabernet Sauvignon blend|france medoc
Saint-Estèphe|Bordeaux · Cabernet Sauvignon blend|france medoc
Pessac-Léognan Rouge|Bordeaux · Cabernet and Merlot|france graves
Hermitage Rouge|Northern Rhône · Syrah|france
Vinsobres|Southern Rhône · Grenache and Syrah|france
Côtes du Rhône|France · Grenache and Syrah
Barbera d’Asti|Piedmont · Red plum and sour cherry|italy
Dolcetto d’Alba|Piedmont · Black cherry and almond|italy
Valpolicella Classico|Veneto · Corvina and Rondinella|italy
Valpolicella Ripasso|Veneto · Cherry and spice|italy corvina
Amarone della Valpolicella|Veneto · Dried grapes, rich and dry|italy corvina appassimento
Vino Nobile di Montepulciano|Tuscany · Sangiovese|italy prugnolo gentile
Rosso di Montalcino|Tuscany · Sangiovese|italy
Chianti Classico Gran Selezione|Tuscany · Sangiovese|italy
Pinot Nero|Alto Adige · Pinot Noir|italy
Taurasi|Campania · Aglianico|italy
Etna Rosso|Sicily · Nerello Mascalese|italy
Nero d’Avola|Sicily · Black plum and spice|italy
Cannonau di Sardegna|Sardinia · Grenache|italy
Ribera del Duero|Spain · Tempranillo|tinto fino
Priorat|Spain · Garnacha and Cariñena|grenache carignan
Douro Tinto|Portugal · Touriga Nacional blend
Spätburgunder|Baden · Pinot Noir|germany
Blaufränkisch|Burgenland · Dark berries and pepper|austria
Cabernet Sauvignon, Columbia Valley|Washington · Blackcurrant and cedar|united states usa
Merlot, Long Island|New York · Plum and herbs|united states usa north fork
Cabernet Franc, Niagara|Ontario · Bright cherry and herbs|canada
Carménère, Colchagua|Chile · Plum and green pepper
Cabernet Sauvignon, Maipo|Chile · Blackcurrant and mint
Pinotage, Stellenbosch|South Africa · Dark plum and spice
Cabernet Sauvignon, Coonawarra|South Australia · Cassis and mint
Pinot Noir, Central Otago|New Zealand · Ripe cherry
Pinot Noir, Martinborough|Wairarapa · Cherry and earth|new zealand
Syrah, Hawke’s Bay|New Zealand · Blackberry and pepper
`,'wine red')
 add('Wine','Sweet wines','gold',`
Sauternes|Bordeaux · Sémillon blend, honey and apricot|france noble rot botrytis
Barsac|Bordeaux · Sémillon, candied citrus|france noble rot botrytis
Tokaji Aszú|Hungary · Furmint blend, marmalade|tokaj noble rot botrytis
Late Harvest Riesling|Washington · Peach and honey|usa united states
Riesling Auslese|Mosel · Ripe peach, sweet finish|germany
Beerenauslese|Germany · Selected berries, rich apricot|riesling noble rot
Trockenbeerenauslese|Germany · Shriveled grapes, concentrated honey|riesling noble rot tba
Eiswein|Germany · Riesling picked frozen|icewine ice wine
Vidal Icewine|Niagara · Grapes picked frozen|canada ontario ice wine
Vin Santo|Tuscany · Dried grapes, almond and fig|italy
Passito di Pantelleria|Italy · Zibibbo, dried apricot|muscat sicily
Recioto di Soave|Veneto · Dried Garganega|italy
Recioto della Valpolicella|Veneto · Sweet red, dried cherry|italy corvina
`,'dessert wine')
 add('Wine','Port & Madeira','port',`
Ruby Port|Douro · Bright berry fruit
20 Year Old Tawny Port|Douro · Walnut and dried fig|20 year age
Colheita Port|Douro · Tawny from one harvest
Late Bottled Vintage Port|Douro · Dark fruit, longer in wood|lbv
Vintage Port|Douro · One harvest, bottle aged
Single Quinta Vintage Port|Douro · A single estate
Sercial Madeira|Dry · Citrus peel and almond
Verdelho Madeira|Medium dry · Smoky citrus
Bual Madeira|Medium rich · Caramel and orange|boal
Malmsey Madeira|Rich · Toffee and raisin|malvasia
`,'Portugal fortified wine dessert')
 add('Wine','Sherry & other fortified','port',`
Fino Sherry|Jerez · Dry, almond, aged under flor|spain palomino
Manzanilla|Sanlúcar de Barrameda · Dry and saline|spain palomino flor sherry
Amontillado|Jerez · Flor, then oxidative aging|spain palomino sherry
Oloroso|Jerez · Dry, oxidative, walnut|spain palomino sherry
Palo Cortado|Jerez · Delicate nose, rich palate|spain palomino sherry
Pedro Ximénez|Jerez · Sweet, raisin and date|spain px sherry
Pale Cream|Jerez · Pale and sweetened|spain sherry
Cream Sherry|Jerez · Rich, sweet and nutty|spain
Banyuls|Roussillon · Sweet Grenache Noir|france vin doux naturel
Muscat de Beaumes-de-Venise|Rhône · Orange blossom|france vin doux naturel
Muscat de Rivesaltes|Roussillon · Apricot and citrus|france vin doux naturel
Muscat de Frontignan|Languedoc · Peach and honey|france vin doux naturel
Marsala|Sicily · Amber, nutty and dry|italy
Rutherglen Muscat|Victoria · Raisin and caramel|australia
`,'fortified wine')
 add('Beer, cider & sake','Beer','beer',`
American IPA|Citrus, pine and firm bitterness|india pale ale hops
Hazy IPA|Soft bitterness, tropical fruit|juicy new england neipa india pale ale
West Coast IPA|Dry, piney and bitter|american india pale ale
Double IPA|Extra hop intensity and strength|imperial dipa india pale ale
Black IPA|Dark malt and bright hops|india pale ale
English IPA|Earthy hops and a malty middle|india pale ale
Torpedo Extra IPA|Sierra Nevada · Bold American hops|india pale ale
American Pale Ale|Cascade hops, grapefruit and pine|apa
English Bitter|Biscuit malt, earthy hops|ale
Kölsch|Cologne · Pale ale, cold conditioned|german germany
Altbier|Düsseldorf · Amber, crisp and bitter|german germany ale
Scottish Heavy|Copper ale, toffee malt
English Brown Ale|Toasted nuts and caramel
American Wheat Beer|Light and bready|ale
Hefeweizen|German wheat beer · Banana and clove|weissbier
Berliner Weisse|Tart and light · German wheat beer|sour
Witbier|Belgian wheat beer · Orange and coriander
Allagash White|Portland, Maine · Belgian-style witbier|wheat
Lambic|Belgium · Tart, spontaneous fermentation|belgian sour
Belgian Dubbel|Dark fruit and caramel|abbey ale
Belgian Tripel|Pale, spicy and strong|abbey ale
Duvel|Belgian Golden Strong Ale · Dry finish|belgium
Czech Pilsner|Plzeň · Floral hops and soft malt|pils lager
German Pils|Pale, dry and bitter|pilsner lager germany
Munich Helles|Soft, pale and malty|german lager germany
Vienna Lager|Amber with a toasty finish|austria
Märzen|German amber lager · Toasted bread|oktoberfest
Munich Dunkel|Brown lager · Toast and bread crust|german germany
Schwarzbier|Dark lager · Clean finish, mild roast|german germany
Rauchbier|Smoked malt, amber lager|german germany
Helles Bock|Strong, pale German lager|maibock
Doppelbock|Rich German lager · Deep malt
English Porter|Brown malt, cocoa and toast|ale
Baltic Porter|Silky dark malt, plum and cocoa
Irish Stout|Roasted barley and a dry finish|ale
Irish Extra Stout|Fuller roast and dark chocolate
Sweet Stout|Creamy, sweet roasted malt|milk stout
American Stout|Roasted malt and assertive hops
American Strong Ale|Dark caramel, firm hop bite
American Barleywine|Rich malt and powerful hops|ale barley wine
English Barleywine|Full-bodied malt and dried fruit|ale barley wine
`,'brewing')
 add('Beer, cider & sake','Cider & perry','cider',`
Dry Apple Cider|Fresh apple with a crisp finish|hard cider
Pétillant Cider|Apple cider with a gentle fizz|sparkling
English Cider|Bittersweet and bittersharp apples|tannin
Keeved Cider|Slow fermentation, natural sweetness|apple
Sidra Natural|Asturias · Dry, tart apple cider|spain asturian
Québec Ice Cider|Winter-concentrated apple juice|canada cidre de glace
Perry|Fermented pears · Delicate fruit|pear sorbitol
`)
 add('Beer, cider & sake','Sake','sake',`
Junmai|Savory rice notes, no added spirit|pure rice
Honjozo|A little brewer’s alcohol, light finish
Ginjo|Fragrant pear and melon, served cool
Junmai Ginjo|Fruit and gentle rice notes
Daiginjo|Highly polished rice, delicate aroma
Junmai Daiginjo|Fine, floral and silky
Karakuchi|Dry finish, crisp and savory
Nigori|Cloudy, soft and creamy
Namazake|Fresh and unpasteurized|nama
Namazume|Pasteurized before storage
Nama-chozo|Stored unpasteurized, heated at bottling|namachozo
Genshu|Undiluted, full and rich
Koshu|Aged sake · Nuts and caramel
Taruzake|Aged in a wooden cask · Cedar|taru
Kimoto|Traditional hand-mashed starter
Yamahai|Traditional starter without hand-mashing
`,'Japan Japanese rice nihonshu')
 add('The bar','Whisky & whiskey','rocks',`
Straight Bourbon|Kentucky · Corn, vanilla and charred oak|usa american
High-Rye Bourbon|Kentucky · Corn sweetness and rye spice|usa american
American Rye|Pennsylvania · Pepper and grain|usa rye whiskey
Tennessee Whiskey|Charcoal mellowed, sweet oak|usa american
American Single Malt|Malted barley and toasted oak|usa
Islay Single Malt|Scotland · Peated Scotch, smoky finish|peat scottish
Glenfiddich|Speyside · Single malt Scotch|scotland
The Glenlivet|Speyside · Single malt Scotch|scotland
Springbank|Campbeltown · Single malt Scotch|scotland
Glen Scotia|Campbeltown · Single malt Scotch|scotland
Lowland Single Grain|Scotland · Light, sweet Scotch|lowlands
Blended Scotch|Scotland · Single malt and single grain whiskies
Irish Whiskey|Ireland · Soft orchard fruit
Canadian Whisky|Canada · Light with a hint of rye
Nikka Coffey Grain|Japan · Continuous still, sweet cereal|japanese
`,'spirits liquor')
 add('The bar','Brandy & eau-de-vie','brandy',`
VSOP Cognac|France · Ugni Blanc, vanilla and oak|grape charente
Grande Champagne Cognac|France · Floral grape brandy|charente
Fine Champagne Cognac|Grande and Petite Champagne blend|grape france
Vintage Armagnac|Gascony · A single harvest year|france grape
Blanche Armagnac|Gascony · Unaged, fragrant and clear|france grape
Brandy de Jerez|Spain · Aged in sherry casks|grape
Calvados|Normandy · Apple brandy|france cider
Calvados Domfrontais|Normandy · Apple and perry pear|france
Kirsch|Clear cherry eau-de-vie|cherries kirschwasser
Grappa|Italy · Distilled grape pomace
Marc de Bourgogne|Burgundy · Grape pomace|france
Marc Champenois|Champagne · Grape pomace|france
Orujo|Spain · Grape pomace
Bagaceira|Portugal · Grape pomace
Peruvian Pisco|Peru · Aromatic grape brandy
Chilean Pisco|Chile · Muscat grape brandy
Singani|Bolivia · Muscat of Alexandria|grape
`,'spirits liquor digestif')
 add('The bar','Gin & vodka','clear',`
London Dry Gin|Spain · Juniper and dry citrus|distilled
Bombay Sapphire|London Dry Gin · Vapor-infused botanicals|juniper
Citrus Gin|Juniper with added citrus extract
Absolut Original|Swedish wheat vodka|sweden
Belvedere|Polish rye vodka|poland
Potato Vodka|Full texture, soft finish
Grape Vodka|Soft fruit and a clean finish
Vanilla Vodka|Sweet vanilla aroma
`,'spirits liquor')
 add('The bar','Rum & sugarcane','rum',`
Bacardí Carta Blanca|White rum · Charcoal filtered|puerto rico bacardi
Cuban White Rum|Light-bodied, dry finish|cuba
Appleton Estate|Jamaica · Aged molasses rum|jamaican
Rhum Agricole Blanc|Martinique · Fresh sugarcane juice|aoc french rum
Rhum Agricole Vieux|Martinique · Oak-aged cane spirit|aoc french rum
Cachaça|Brazil · Fresh sugarcane juice|caipirinha
Clairin|Haiti · Rustic cane spirit
`,'spirits liquor cane')
 add('The bar','Tequila & mezcal','agave',`
Tequila Blanco|Jalisco · 100% blue Weber agave|silver plata
Tequila Joven|Jalisco · Soft, rounded agave|gold oro
Tequila Reposado|Jalisco · Rested in oak|blue agave
Tequila Añejo|Jalisco · Rich vanilla and oak|blue agave
Tequila Extra Añejo|Jalisco · Long oak aging, dark spice|blue agave
Mezcal Artesanal Joven|Oaxaca · Unaged Espadín agave
Mezcal Ancestral|Oaxaca · Clay pot distillation|agave
Mezcal Madurado en Vidrio|Oaxaca · Matured in glass|agave
Mezcal Destilado con Ciruelas|Oaxaca · Distilled with plums|agave
Raicilla|Jalisco · Agave spirit
Sotol|Chihuahua · Desert spoon spirit|dasylirion
`,'spirits liquor Mexico Mexican')
 add('The bar','Aperitifs & amari','aperitif',`
Aperol|Italy · Bittersweet orange|aperitif
Campari|Italy · Bitter red aperitif
Lillet Blanc|France · White wine and citrus|aperitif
Sweet Vermouth|Aromatized wine · Red, rich and spiced|aperitif|rosso
Dry Vermouth|Aromatized wine · Herbal, dry and pale|aperitif
Blanc Vermouth|Aromatized wine · Floral and gently sweet|aperitif|bianco
Suze|France · Bitter gentian|aperitif
Averna|Sicily · Amaro, citrus and caramel|italy digestif
Fernet-Branca|Italy · Intensely bitter herbal amaro|digestif
Amaro Lucano|Italy · Herbal bitters and spice|digestif
Absinthe|Anise, fennel and wormwood|spirits
Peychaud’s Bitters|Aromatic cocktail bitters · Anise|new orleans
`,'bar')
 add('The bar','Liqueurs','liqueur',`
Limoncello|Italy · Lemon peel, served cold
Mandarinetto|Italy · Mandarin orange
Grand Marnier Cordon Rouge|Bitter orange and Cognac|france
Cointreau L’Unique|Triple sec · Sweet and bitter orange peels|france
L’Original Combier|Triple sec · Orange peel|france
Giffard Curaçao Bleu|Blue orange liqueur|france
Crème de cassis|Blackcurrant|black currant
Crème de mûre|Blackberry|blackberries
Crème de framboise|Raspberry|raspberries
Crème de fraise|Strawberry|strawberries
Crème de violette|Violet flowers
Crème de rose|Rose petals
Crème de menthe|Peppermint
Crème de cacao|Cocoa and chocolate
Luxardo Maraschino|Marasca cherries|cherry
Luxardo Sambuca|Star anise and sweet spice|licorice
St-Germain|France · Elderflower|st germain
Frangelico|Piedmont · Hazelnut|italy
Disaronno Originale|Italy · Almond flavor|amaretto
Nocino|Italy · Green walnut
Green Chartreuse|France · Intense herbs and spice|carthusian
Yellow Chartreuse|France · Softer herbs and honey|carthusian
Bénédictine|France · Herbs and spices
B&B|Bénédictine and French brandy|b and b
Drambuie|Scotch whisky, heather honey and herbs|scotland whiskey
Irish Mist|Irish whiskey and honey
Southern Comfort|Whiskey, fruit and spice
Baileys Original|Irish whiskey and cream|irish cream
Kahlúa|Coffee and rum|mexico
Mr Black Cold Brew|Coffee and vodka|australia
`,'digestif')
 add('The bar','Cocktails','coupe',`
Americano|Campari, sweet vermouth and soda water
Aperol Spritz|Aperol, Prosecco and soda water
Aviation|Gin, maraschino, crème de violette and lemon
Black Russian|Vodka and coffee liqueur|kahlua
Brandy Crusta|Brandy, maraschino, curaçao, lemon, sugar and bitters
Caipirinha|Cachaça, lime and sugar
Champagne Cocktail|Champagne, Cognac, sugar and bitters
Cuba Libre|White rum, cola and lime
Daiquiri|White rum, lime and sugar
Dry Martini|Gin and dry vermouth|bombay sapphire
French 75|Gin, lemon, sugar and Champagne
French Martini|Vodka, raspberry liqueur and pineapple juice
Gimlet|Gin and lime cordial
Hemingway Special|White rum, grapefruit, maraschino and lime|daiquiri
Kir Royale|Crème de cassis and Champagne|kir royal
Mai Tai|Rum, orange curaçao, orgeat, lime and sugar
Manhattan|Rye whiskey, sweet vermouth and bitters|angostura
Mint Julep|Bourbon, mint, sugar and water|kentucky derby whiskey
Mojito|White rum, mint, lime, sugar and soda water
Moscow Mule|Vodka, ginger beer and lime
Negroni|Gin, Campari and sweet vermouth
Pisco Sour|Pisco, lemon, sugar and egg white
Rusty Nail|Scotch whisky, Drambuie and a lemon twist|whiskey
Sazerac|Cognac, sugar, Peychaud’s bitters and an absinthe rinse
Sea Breeze|Vodka, cranberry and grapefruit juice
Sidecar|Cognac, orange liqueur and lemon|triple sec
Tom Collins|Gin, lemon, sugar and soda water
Vesper|Gin, vodka and Lillet Blanc
Vieux Carré|Rye, Cognac, sweet vermouth, Bénédictine and bitters|whiskey
White Russian|Vodka, coffee liqueur and cream|kahlua
`,'mixed drinks')
 return {sections,items,byName}
})();
;
/* bottle-service.js */
// Original tableside situations. A house wine must be on this room’s list.
// Champagne comes from the shared drinks list. Numeric IDs stay reserved
// for the 52 still wines in wine.js.
// Service references for the techniques and their limits:
// https://www.mastersommeliers.org/wp-content/uploads/2025/05/2025-ADV-MS-HS-Standards-and-Guidlines-FINAL.pdf
// https://www.decanter.com/learn/advice/what-to-do-if-your-wine-cork-breaks-or-crumbles-ask-decanter-385980/
// https://thedurand.com/how-to-use-the-durand/
// https://www.decanter.com/learn/decanting-wine-when-and-how-to-do-it-471149/
// https://www.wsetglobal.com/news-insights/insight-opinion/ideal-serving-temperatures-and-top-tips-for-wine-storage
// https://wsetglobal.com/news-insights/insight-opinion/how-to-taste-wine/
// https://www.champagne.fr/en/champagne-frequently-asked-questions
// https://www.champagne.fr/system/files/2023-06/Fiches_Service-Champagne_EN.pdf
const bottleService=(()=>{
 const names={cork:'Cork removal',sediment:'Sediment',decant:'Decanting',temp:'Temperature',glass:'Glassware',sparkling:'Sparkling service'};
 const cases=new Map();
 // Two single decisions per topic, two harder service problems and a
 // final case for Le Ciel. Live answers are shuffled once in question().
 function add(technique,n,id,note,voice,prompt,options,why,reply){
  const code='service-'+technique+'-'+n,minStars=n<3?1:n<5?2:3;
  const houseWine=id===null?(n===5?'Vintage Champagne':'Champagne Brut'):null;
  const wine=houseWine||cellar[id].label.split(',')[0];
  const check=wine+' · '+note;
  cases.set(code,{code,technique,houseWine,minStars,tier:Math.min(minStars,2),name:'Bottle service',advice:true,needs:id===null?[]:[id],
   voice,check,prompt,options,a:options[0],q:'“'+voice+'” '+check+'. '+prompt,why,reply})
 }

 add('cork',1,20,'Broken cork · Firm lower half',
  'The cork snapped. Can you get the rest out without pushing it in?', 'Your next move?',
  ['Reset the screw and pull gently','Pull on the loose top half','Press the cork below the neck','Rock the screw from side to side'],
  'The remaining cork is firm enough to take the screw. Get a fresh grip and ease it out without forcing it down.',
  'There it is. I was afraid we’d lose half the cork.')
 add('cork',2,22,'Cork crumbs floating in the wine',
  'It smells good. Could you get the bits of cork out before pouring?', 'What would help?',
  ['A clean, fine wine strainer','A drip collar on the neck','A few minutes standing upright','A slow swirl in the decanter'],
  'Loose cork can float. A clean, odorless fine strainer catches the pieces. Check the wine again before serving.',
  'Much better. Now I can enjoy the wine.')
 add('cork',3,29,'Old natural cork · Soft center',
  'Dad saves the corks from family dinners. Any chance we can get this one out intact?', 'Which tool?',
  ['Two prongs along the sides','A thick screw in the center','A short screw near the edge','A standard winged corkscrew'],
  'A two-prong opener slips between glass and cork. It can lift a fragile cork without boring into the soft center.',
  'I can still read the vintage. He’ll love this.')
 add('cork',4,49,'Cork removed · Crumbs on the lip',
  'We’re sharing the first taste. Could you pour a little for each of us?', 'Before pouring?',
  ['Wipe the lip, then inspect it','Rinse the lip with the first pour','Strain only the second glass','Tip the bottle to dislodge them'],
  'Clear the lip with clean, lint-free linen and check the neck. A small first pour can carry those crumbs straight into a glass.',
  'That’s just enough for us to try it.')
 add('cork',5,40,'Aged cork · Loose and fragile',
  'Last time the blades pushed the cork inside. How do you prevent that?', 'Using a Durand?',
  ['Seat the screw, then the blades','Seat the blades, then the screw','Pull with the screw alone first','Lift the blades separately'],
  'The screw anchors the cork as the blades slide down its sides. Keep the two handles together as you turn and lift.',
  'That came out in one piece. May I keep it?')

 add('sediment',1,20,'Mature red · Deposit at the base',
  'I see a dark line at the bottom. Can you keep that out of our glasses?', 'How would you pour?',
  ['Decant slowly under a light','Swirl between each small pour','Pour each glass separately','Splash it into a wide bowl'],
  'Leave the sediment settled. A steady pour with light behind the shoulder lets you see when the deposit starts to move.',
  'That’s beautifully clear. Thank you.')
 add('sediment',2,41,'Fine sediment nearing the shoulder',
  'There’s a little left. Can we get one more clear glass from it?', 'When do you stop?',
  ['When it reaches the shoulder','When it reaches the lip','After the first cloudy splash','Once the last drop runs out'],
  'Stop as the deposit reaches the shoulder. Chasing the final sip can cloud the whole decanter.',
  'Let’s leave that last bit in the bottle.')
 add('sediment',3,33,'Stored upright · Sediment settled',
  'You stood this up for us yesterday. How will you bring it over?', 'Best handling?',
  ['Carry upright, then tilt gently','Lay it flat, then set it upright','Roll it into a cradle on its side','Tilt the base to check clarity'],
  'The sediment has settled at the base. Keep that position through transport and opening, then tilt for one slow pour.',
  'I see why you left it standing overnight.')
 add('sediment',4,21,'Deposit settled along one side',
  'We’d like this bottle now. Can you bring it straight from the rack?', 'How do you carry it?',
  ['Cradle it with that side down','Turn the deposit to the top','Stand it up and pour at once','Rotate it slowly as you pour'],
  'Keep the settled side down in a cradle or basket. Moving the deposit before the pour can scatter it through the wine.',
  'Thank you. I can see the sediment stayed in place.')
 add('sediment',5,34,'Just transported · Fine sediment',
  'We’re saving this for the last course. Will that haze have time to settle?', 'Best preparation?',
  ['Let it settle, then inspect it','Decant twice right away','Pour through a coarse cork sieve','Tilt it back after each glass'],
  'Travel can suspend fine sediment that slips through a cork sieve. Allow time to settle and reassess before promising a clear pour.',
  'That works. We’ve still got two courses to go.')

 add('decant',1,22,'Young red · No deposit',
  'Swirling brought out the fruit. Could we give the rest more air before dinner?', 'Which vessel?',
  ['A broad, open decanter','A narrow bottle filled to the neck','A stoppered half bottle','A tall carafe with a narrow neck'],
  'A wide base spreads the wine over a larger surface, exposing more to air. Taste again before the main course.',
  'That’s exactly how I liked the first glass.')
 add('decant',2,38,'Delicate red · Clear and expressive',
  'I love it as it is. Do we need to wait for it to breathe?', 'What would you suggest?',
  ['Serve it now from the bottle','Aerate it for a full hour','Splash it into a wide decanter','Decant twice before tasting'],
  'The guest already likes it and there’s no deposit to remove. Serve a small pour and let it develop in the glass.',
  'Great. I’d like to see how it changes over dinner.')
 add('decant',3,26,'Young red · Clear but reserved',
  'We have an hour. How can we tell if a decanter would help?', 'How would you decide?',
  ['Swirl a sample, then reassess','Decant for an hour by vintage','Check for sediment with a light','Open it now and leave it upright'],
  'Test a small pour with air first. If the fruit opens up, suggest decanting and check again as dinner approaches.',
  'Let’s try that side by side before we decide.')
 add('decant',4,35,'Mature red · Fine deposit',
  'This wine faded so quickly last time. How can we keep out the sediment and save the perfume?', 'Best approach?',
  ['Gently decant just before service','Splash decant well before service','Double decant and leave it open','Swirl the bottle before serving'],
  'Separate the deposit close to service. A gentle pour and a short wait limit exposure for this fragile wine.',
  'I can still smell those roses.')
 add('decant',5,42,'Sound red · Sediment and a tight nose',
  'The sample opened up nicely. Can you give the rest air and keep it clear?', 'Which sequence?',
  ['Separate sediment, then aerate','Aerate in bottle, then strain','Aerate first, then let it settle','Pour through a coarse screen'],
  'First transfer clear wine off the deposit under a light. Then give that wine air and retaste without stirring up the sediment.',
  'Clear and fragrant. That was worth the wait.')

 add('temp',1,13,'Bottle at 4°C / 39°F',
  'I can barely smell the wine. Could we try it a little less cold?', 'Your next step?',
  ['Take it off ice and retaste','Leave it buried in the ice','Transfer it to a chilled carafe','Serve it in a frosted glass'],
  'Very cold wine can smell muted. Take the bottle out of the bucket and let a small pour warm gradually before trying it again.',
  'There’s the citrus. That made a difference.')
 add('temp',2,9,'Warm bottle · Bucket of ice cubes',
  'We’d like to try this in a few minutes. Can you chill it quickly?', 'To chill it faster?',
  ['Add cold water to the ice','Cover just the neck with ice','Rest the bottle on top of the ice','Put the bottle in a chilled sleeve'],
  'Ice water surrounds the bottle and fills gaps between cubes. Check the temperature before serving.',
  'Thanks. Let’s have a taste when it’s ready.')
 add('temp',3,35,'Red Burgundy · 24°C / 75°F',
  'This tastes warm and the alcohol stands out. Could you cool it down a bit?', 'Best adjustment?',
  ['Chill briefly, then retaste','Leave on ice until fully chilled','Decant at room temperature','Move to shade until the next pour'],
  'A brief chill brings this warm red closer to cellar temperature. Check frequently and taste before topping up their glasses.',
  'That feels much fresher. Please leave it there.')
 add('temp',4,2,'Full-bodied, oaked white · 5°C / 41°F',
  'I’d like to smell more of the toasted hazelnut. What temperature would you aim for?', 'First target?',
  ['10–13°C / 50–55°F','4–6°C / 39–43°F','16–18°C / 61–64°F','20–22°C / 68–72°F'],
  'A lightly chilled serving temperature is a good starting point for full-bodied oaked Chardonnay. Check the aroma as it warms.',
  'Now I can pick up the nuttiness.')
 add('temp',5,30,'16°C / 61°F · Terrace at 30°C / 86°F',
  'It’s perfect now. Can you keep it that way out here on the terrace?', 'Best plan?',
  ['Small pours, monitor the bottle','Full glasses, cool only the bottle','Keep it submerged in ice all meal','Full pours, leave it in the shade'],
  'Use small pours and keep the bottle shaded. Check often and cool it briefly as needed so the wine stays near the guest’s preference.',
  'Perfect. Another small pour when you come back, please.')

 add('glass',1,11,'Empty glass smells of detergent',
  'Could you check my glass before you pour? It smells like soap.', 'Your next step?',
  ['Bring a clean, odor-free glass','Rinse it with a splash of wine','Let the empty glass air out','Polish it with a dry cloth'],
  'Check a fresh glass before bringing it over. Residual scent can mask the wine even when the glass looks spotless.',
  'That one smells clean. Thank you for checking.')
 add('glass',2,38,'First pour of the evening',
  'I like a little room to swirl without spilling. How much would you pour?', 'Best first pour?',
  ['A small pour in a roomy bowl','A full pour in a small glass','Fill to the narrowest part','Fill to just below the rim'],
  'Space above the wine lets it move when swirled and leaves room to smell the aromas that collect in the bowl.',
  'Just right. There’s plenty of room to swirl.')
 add('glass',3,39,'Two vintages · Same producer',
  'How would you set up a fair comparison of two vintages from the same producer?', 'How would you set up?',
  ['Matching stems and equal pours','A wider bowl for the older wine','A larger pour of the younger wine','Chill one glass for contrast'],
  'Use identical clean glasses, equal pours and similar serving temperatures so the guests can focus on the vintage differences.',
  'Now I can go back and forth between the two.')
 add('glass',4,3,'White Burgundy after an aromatic red',
  'I’d like the white again, but my glass smells of red. What would you use?', 'Which glass?',
  ['A fresh, dry, neutral stem','The red glass after a quick swirl','The red glass with a larger pour','The same glass after it dries'],
  'A fresh glass keeps the previous wine’s color and aroma out of the next pour. Check it for stray odors before serving.',
  'That’s the white I remember from earlier.')
 add('glass',5,34,'Mature red · Small tasting pour',
  'Which glass lets me swirl and still catch those delicate aromas at the rim?', 'Which bowl?',
  ['Roomy bowl tapering at the rim','Wide, shallow bowl flaring out','Narrow glass with straight sides','Small bowl filled to the rim'],
  'A roomy bowl allows a gentle swirl. The inward taper helps gather aromas above the small pour so the guest can smell them.',
  'There’s that floral note again.')

 add('sparkling',1,null,'Bottle at 19°C / 66°F',
  'Our guests will be here in a little while. Can you get this ready for the toast?', 'Before opening?',
  ['Chill the bottle to 46–50°F','Serve it at room temperature','Chill only the glasses','Open it before putting it on ice'],
  'Chill the unopened bottle first. A well-chilled Champagne is easier to control when opening and less prone to foaming over.',
  'We can wait a few minutes. I’ll let everyone know.')
 add('sparkling',2,null,'Foam rising toward the rim',
  'Can everyone have a glass of Champagne ready before the toast?', 'As the foam rises?',
  ['Pause, let it settle, then finish','Pour faster to finish in one go','Raise the bottle for a longer pour','Swirl the glass as you pour'],
  'Pour gently in two stages. Let the foam settle between pours and leave space above the wine.',
  'Thanks. Everyone’s ready for the toast.')
 add('sparkling',3,null,'Chilled · Pointed away from people',
  'The toast is a surprise. How can you open this quietly?', 'With the cork secured?',
  ['Turn the bottle, ease the cork out','Pull the cork straight up quickly','Rock the neck to loosen the cork','Give the cork one sharp twist'],
  'Keep a firm grip on the cork and rotate the bottle slowly. Resist the pressure so the gas escapes with a quiet sigh.',
  'He slept right through it. Thank you.')
 add('sparkling',4,null,'Open bottle · One hour until the next pour',
  'How do we keep the bubbles until we’re ready for the next glass?', 'Best way to hold it?',
  ['Sparkling stopper, keep chilled','Sparkling stopper, leave warm','Silver spoon, keep chilled','Leave open in the ice bucket'],
  'Use a locking stopper made for sparkling wine and keep the bottle cold. A spoon cannot seal in the gas.',
  'Lovely. We’ll have the last two glasses later.')
 add('sparkling',5,null,'First pour',
  'I’d like to smell the wine and still see the bubbles rise. What glass and pour would you use?', 'Glass and pour?',
  ['Tapered tulip, two gentle pours','Wide coupe, two gentle pours','Tapered tulip, fill to the rim','Narrow flute, fill to the rim'],
  'A tulip gives aromas space and narrows toward the rim. Pour in stages to manage the foam and leave room for the bouquet.',
  'I can smell the brioche before I even take a sip.')
 return {cases,names}
})();
;
/* recovery.js */
// Guest recovery is a starred Career call. Nothing here is a blind flight
// or part of the general theory pool. Prices, sample pours and permissions
// describe the particular table, not a universal restaurant policy.
// Sensory notes follow the cellar selections in wine.js and the checks
// in faults.js. A guest's suspicion alone never establishes a fault.
const guestRecovery=(()=>{
 const names={taste:'Taste mismatch',cork:'Cork concern',stock:'Sold out',budget:'New budget',swap:'Another pour'};
 const cases=new Map();
 // Two first decisions, two more involved cases and two Le Ciel cases
 // per topic. question() shuffles the replies once for the saved table.
 function add(recovery,n,wines,check,voice,prompt,options,why,reply,miss){
  const code='recovery-'+recovery+'-'+n,minStars=Math.ceil(n/2);
  const needs=wines.filter(Number.isInteger),shared=wines.filter(w=>typeof w==='string');
  cases.set(code,{code,recovery,shared,minStars,tier:Math.min(2,minStars),name:'Guest recovery',advice:true,
   needs,check,voice,prompt,options,a:options[0],why,reply,miss,q:'“'+voice+'” '+check+'. '+prompt})
 }

 // A sound wine can still be a poor match. Find out what matters first.
 add('taste',1,[13],'Sancerre · Clean first taste',
  'I’m sorry, I don’t love this one. I can’t put my finger on why.', 'What do you ask?',
  ['What stands out when you sip it?','Do you want a sweeter wine?','Shall I bring it back colder?','Would you prefer a red?'],
  'Let the guest describe the problem in their own words. You can narrow the choices once you know what bothered them.',
  'It’s the sharpness. It makes my mouth pucker.',
  'I’m still trying to work out what I dislike.')
 add('taste',2,[22],'Napa Cabernet · Host’s taste',
  'I like the flavor, but my mouth feels dry. Can you hold off on pouring the rest?', 'Your next move?',
  ['Pause and offer a softer red','Let it breathe and pour tastes','Pour for the others while we talk','Chill it to soften the grip'],
  'The host has asked you to stop. Acknowledge the drying grip and ask whether they would like a less tannic red.',
  'A softer red sounds perfect. Can I try one?',
  'Please wait. I haven’t decided about the bottle.')
 add('taste',3,[5,1,7,13,8],'Sonoma Chardonnay · All four by the glass',
  'I like Chardonnay. Can we lose that toasted flavor and keep the grape?', 'Offer a taste of…',
  ['Chablis','Vouvray Demi-Sec','Sancerre Blanc','Gewürztraminer'],
  'Our Chablis is Chardonnay made without new oak. It keeps the grape the guest likes and loses the pronounced toast.',
  'There’s the apple I like. Much fresher.',
  'I was hoping to stick with Chardonnay.')
 add('taste',4,[28],'Two glasses poured · Manager approves credits',
  'I said yes to the bottle, but it’s too rich for me. Can you take it off the bill?', 'Your next move?',
  ['Pause and ask the manager','Promise the whole bottle credit','Bill for just the two glasses','Promise a half-price replacement'],
  'Acknowledge the mismatch. Explain that you’ll check with the person who can approve a credit before promising a price.',
  'Thanks for checking. We’ll wait before ordering.',
  'Could you make sure that’s been approved?')
 add('taste',5,[35],'Volnay · Both guests have tasted',
  'I love this bottle. My partner finds it too earthy. Can we keep it and get her something else?', 'Best offer?',
  ['A separate glass for your partner','Trade the bottle for a fruitier red','Open a second bottle to share','Decant the rest for both of you'],
  'Keep the bottle they chose. Offer the other guest a taste of a fruitier wine by the glass and confirm the price.',
  'Perfect. We can each enjoy what we like.',
  'I’d like to keep my wine. What about my partner?')
 add('taste',6,[12],'Riesling · No further pour requested',
  'I asked for a dry wine. The one you suggested tastes too sweet to me.', 'Your opening line?',
  ['I’m sorry. Let’s try a dry one.','The acidity balances the sugar.','It may seem drier with your food.','I can serve it a little colder.'],
  'Own the recommendation and go back to the guest’s request. Explaining the balance won’t make this pour taste dry to them.',
  'Thank you. Something really dry would be great.',
  'I did ask for something dry when we ordered.')

 // Check the concern discreetly. Do not argue or declare a fault from a
 // cork fragment, a wine style or one person's perception.
 add('cork',1,[9],'Pinot Grigio · A fleck of cork in one glass',
  'A little cork fell in. Does that mean the wine is bad?', 'First response?',
  ['Check a pour in a fresh glass','Smell just the cork','Replace the bottle immediately','Strain the glass and resume pouring'],
  'A cork fragment alone cannot tell you whether the wine is tainted. Take care of the affected glass and check the wine.',
  'That’s much better. The new glass tastes fine.',
  'Can we check the wine itself before we decide?')
 add('cork',2,[15],'Sauvignon Blanc · One glass smells of soap',
  'Mine smells soapy, but my partner’s smells fine. Could the wine be corked?', 'What do you try?',
  ['Compare in a fresh, clean stem','Top up the same glass','Check only the smell of the cork','Chill both glasses for a minute'],
  'Compare a fresh sample from the same bottle in a clean glass. That separates a possible glass issue from a bottle issue.',
  'It’s gone. Now I can smell the lime.',
  'I’d rather try it in a different glass.')
 add('cork',3,[39],'Pinot Noir · Your sample smells clean',
  'I still smell damp cardboard. Could we get a second opinion?', 'Best response?',
  ['Ask a colleague to check quietly','Check the same glass once more','Open a second bottle immediately','Give the wine a few minutes'],
  'People can notice different levels of a taint. Pause service and get a discreet second assessment as requested.',
  'Thanks for taking me seriously.',
  'I’d prefer a second opinion away from the table.')
 add('cork',4,[0],'Albariño · Screwcap, wine still unchecked',
  'My friend says a screwcap wine can’t smell corked. Would you check this one?', 'What comes first?',
  ['Assess a sample in a clean glass','Rule it out based on the closure','Inspect the cap for a broken seal','Let it breathe before checking'],
  'Assess the wine before reaching a conclusion. The closure alone cannot settle a guest’s concern about a musty aroma.',
  'I appreciate you checking the glass yourself.',
  'Could you smell the wine itself for me?')
 add('cork',5,[34],'Barbaresco · Two clean checks, no mustiness',
  'Maybe it’s the anise I dislike. Could I try a different red?', 'Next offer?',
  ['A fruitier red without the anise','Another bottle of this Barbaresco','More time in a wide decanter','A colder pour of this same wine'],
  'Anise is part of this Barbaresco’s profile. The guest has identified the aroma they dislike and asked for a different red.',
  'Yes, a little more fruit would be lovely.',
  'I’d rather skip that anise note.')
 add('cork',6,[30],'Saint-Émilion · Host speaking privately',
  'I think it’s corked. Could you check it quietly? I’m here with clients.', 'How do you handle it?',
  ['Pause, check away, return quietly','Ask the table who else noticed','Have the host explain it to staff','Keep pouring until you’re certain'],
  'Protect the host’s privacy. Hold the pour, assess a clean sample away from the table and return to the host with your findings.',
  'Thanks. They carried on with dinner.',
  'I’d really like to keep this between us.')

 // An unavailable label is a conversation before it is a substitution.
 add('stock',1,[41],'Chianti Classico · Last bottle sold',
  'We always order that Chianti. Is there something similar?', 'What do you ask?',
  ['What do you love about it?','Should I find another Italian red?','Do you want the same vintage?','Should I match the price first?'],
  'A familiar label can mean a favorite flavor, a place or a price. Find out which matters before suggesting a replacement.',
  'It’s the sour cherry flavor we keep coming back for.',
  'I’m looking for that same cherry flavor.')
 add('stock',2,[13,15],'Sancerre sold out · Same price for both wines',
  'That New Zealand Sauvignon Blanc sounds good. Let me check with my wife first.', 'What now?',
  ['Wait for their go-ahead','Open it to save the table time','Order two single pours instead','Enter the bottle as confirmed'],
  'Give them a moment to agree. Confirm the substitute with the couple before opening it or adding it to the bill.',
  'Thanks for waiting. We’ll share that one.',
  'We haven’t decided together yet.')
 add('stock',3,[1,2,3,5,13],'Chablis sold out · Four dry whites',
  'It doesn’t have to be Burgundy. What else is crisp with no new oak?', 'Suggest a bottle',
  ['Sancerre Blanc','Meursault','Pouilly-Fuissé','Sonoma Chardonnay'],
  'The guest is flexible about the region. Our Sancerre is crisp and unoaked. The other three selections all see new oak.',
  'That sounds like what I wanted with the fish.',
  'Could we skip the oak this time?')
 add('stock',4,[33,35,41,22,'Rosso di Montalcino'],'Barolo sold out · Four choices on hand',
  'We’d like to stay in Italy and under $95. Other grapes are fine.', 'Best suggestion?',
  ['Chianti Classico · $88','Volnay · $92','Rosso di Montalcino · $99','Napa Cabernet · $95'],
  'The Chianti fits both requests. Rosso di Montalcino is Italian but over budget. The other two bottles come from France and the United States.',
  'Let’s go with the Chianti. That works for us.',
  'Do you have anything Italian in our range?')
 add('stock',5,[34,33],'Barbaresco sold out · Barolo available at $145',
  'We wanted Piedmont Nebbiolo. If the $110 bottle is gone, how much is the other one?', 'What do you say?',
  ['It’s $145. Would that work?','It’s one step up from that one.','It’s about the same price.','I’ll bring it out for you now.'],
  'Quote the full bottle price clearly. A guest asking about another option has yet to approve the extra $35.',
  'Thanks. Let me check with my brother first.',
  'I’d like to know the actual price before we agree.')
 add('stock',6,['Champagne Brut','Cava'],'One Champagne Brut left · No more in reserve',
  'We need two matching bottles for the toast. What else do you have enough of?', 'First step?',
  ['Confirm two of one alternative','Hold a Brut and a rosé for them','Offer one Brut and one Cava','Open the last Brut to get started'],
  'Check that two bottles of the same alternative are available, then agree on the choice and the price before either is opened.',
  'Wonderful. It’ll be the same toast for everyone.',
  'We’d like both tables to have the same wine.')

 // Budgets are for the specified guest, unit and course. Keep private
 // limits private and distinguish an inquiry from an accepted order.
 add('budget',1,[13,9,11,'Soave Classico'],'Unopened · All prices per bottle',
  'Can we keep it under $60? We’d still like a dry Italian white.', 'Which fits?',
  ['Friuli Pinot Grigio · $54','Sancerre Blanc · $58','Mosel Riesling · $52','Soave Classico · $62'],
  'Both the Pinot Grigio and Soave are dry Italian whites. Only the Pinot Grigio comes in under $60.',
  'Perfect. I can relax about the price now.',
  'Could we stay with Italy for the white?')
 add('budget',2,[],'Wine list open · No order placed',
  'We’d like to spend a bit less than we planned. Can you help us choose again?', 'First question?',
  ['What price range works for you?','Shall I find the cheapest bottle?','Would you prefer a half bottle?','Should we switch to glasses?'],
  'A new spending range gives you a useful starting point. Let the guest set it without asking them to justify the change.',
  'Around $50 would be comfortable.',
  'We’d still like a bottle. Just a little less.')
 add('budget',3,[],'Host points to $80 in the wine list',
  'This is my limit. Can you suggest a couple of wines without mentioning it to my guests?', 'How do you respond?',
  ['Point out two within it by style','Name the limit before the wines','Ask guests to approve the limit','Ask each guest what they’d pay'],
  'Use the printed prices to confirm the range with the host. Discuss the wines by style at the table and keep the limit private.',
  'Thank you for being discreet.',
  'I’d rather keep the price conversation private.')
 add('budget',4,[9,13],'Four pours · Pinot Grigio $14, Sancerre $17',
  'We have $60 before tax for four glasses. How many can be Sancerre?', 'Choose the mix',
  ['One Sancerre, three Pinot Grigio','Two glasses of each','Three Sancerre, one Pinot Grigio','Four glasses of Pinot Grigio'],
  'One $17 glass and three at $14 total $59. A second Sancerre would bring the total to $62, above the new limit.',
  'Great, one Sancerre for me and three for them.',
  'Can we double-check the total and the mix?')
 add('budget',5,[33],'Barolo $140 · Manager approval for credits',
  'We’ve only tasted the Barolo. Can we still keep the wine bill to $100?', 'Next step?',
  ['Pause and ask about an adjustment','Promise to charge just $100','Charge for two glasses instead','Swap bottles at the lower price'],
  'Acknowledge the change and consult the manager. The opened bottle already exceeds the limit, so a new order alone cannot fix it.',
  'Thanks for asking before we order anything else.',
  'Can you check what the restaurant can do?')
 add('budget',6,[],'Two bottles ordered · Neither open',
  'Could we bring that down to $90? I’d still like both the white and the red.', 'Clarify what first?',
  ['Is $90 total or per bottle?','Which red should we drop?','Shall I find two $90 bottles?','Should I split it $45 each?'],
  'The host could mean $90 altogether or $90 each. Ask before you start choosing the two bottles.',
  'That’s $90 for both together. Thanks for asking.',
  'Let me explain what I meant by $90.')

 // A guest has already tasted a wine and now wants a change. Establish
 // what can be offered, who is changing, and what to do with the first pour.
 add('swap',1,[13,7,15,1,9],'All four open for tastes · Same glass price',
  'That Sancerre is a bit dry for me. Could I taste a white with a little sweetness?', 'Which sample?',
  ['Vouvray Demi-Sec','Marlborough Sauvignon Blanc','Chablis','Friuli Pinot Grigio'],
  'Our Vouvray Demi-Sec has some sweetness. Each of the other wines is dry, even when its fruit smells ripe.',
  'Just a little sweetness. That’s exactly it.',
  'Is there one with a touch more sweetness?')
 add('swap',2,[22,25],'Napa Cabernet poured · Beaujolais open',
  'Could I taste the lighter red before I decide on a full glass?', 'What do you bring?',
  ['A small taste in a fresh glass','A half pour of Beaujolais','A taste in the Cabernet glass','A full pour in a separate glass'],
  'A separate small taste lets the guest decide without mixing the two wines or committing to a second glass.',
  'That’s the one. I’ll have a glass, please.',
  'I just wanted a sip to help me choose.')
 add('swap',3,[13,14,1,7,0],'Sancerre Blanc · Four samples available',
  'Could I try the same grape from another Loire appellation?', 'Which wine?',
  ['Pouilly-Fumé','Chablis','Vouvray Demi-Sec','Albariño from Rías Baixas'],
  'Like Sancerre Blanc, Pouilly-Fumé is Sauvignon Blanc from the Loire. It changes the appellation while keeping both requests.',
  'I’d love to see how the two compare.',
  'Does that keep both the grape and the region?')
 add('swap',4,[22,25],'Cabernet in both glasses · Beaujolais ready',
  'I’m switching to the lighter red. She’s keeping her Cabernet. We swapped seats.', 'Before clearing?',
  ['Confirm whose glass is whose','Clear the glass nearest the aisle','Clear both and bring two reds','Rely on the original seat numbers'],
  'Check with both diners before lifting a glass. The original positions no longer tell you whose pour to keep.',
  'This Cabernet is hers. You can take mine.',
  'Hang on, that one belongs to my friend.')
 add('swap',5,[42,43,44,45,27],'Côte-Rôtie tasted · Four reds available',
  'Could we try this grape again, but from outside France?', 'Which sample?',
  ['South Australian Shiraz','Saint-Joseph','Crozes-Hermitage','Gigondas'],
  'Shiraz is another name for Syrah. The South Australian pour changes the country and keeps the grape.',
  'I hadn’t tried it from Australia. Let’s do that.',
  'I was hoping to try something from outside France.')
 add('swap',6,['Champagne Brut','Cava'],'Open Champagne · Another server is free',
  'Cava for the toast, please. Can you save this Champagne for dessert? We start in two minutes.', 'First move?',
  ['Have it sealed and chilled now','Keep both open in the ice bucket','Recork it after the speeches','Chill it uncovered until dessert'],
  'Have your colleague fit a sparkling stopper and keep the Champagne cold. You can confirm the Cava with the host in time for the toast.',
  'Lovely. We’ll have both wines when we want them.',
  'Will there still be bubbles by dessert?')
 return {cases,names,satisfaction:5}
})();
;
/* bottle-calls.js */
// Three mutually exclusive events share one regular request. Keep their
// reservations, history, topic totals and receipts separate. Preserve the
// existing save keys for in-progress v86–v88 dinners.
const bottleCalls=(()=>{
 const types={
  recovery:{...guestRecovery,topic:'recovery',report:'recovery',label:'Guest recovery'},
  fault:{...wineFaults,topic:'fault',report:'bottleCheck',label:'Bottle check'},
  bottleService:{...bottleService,topic:'technique',report:'bottleService',label:'Bottle service'}
 };
 const type=o=>o?.recovery?'recovery':o?.technique?'bottleService':o?.fault?'fault':null;
 const label=key=>types[key].label;
 const reserved=f=>f?.recovery?'recovery':f?.bottleService?'bottleService':f?.fault?'fault':null;
 const ticket=(floor=s.floor)=>floor?.[reserved(floor)];
 function reserve(f,key){
  if(!starredService()||ticket(f)||f.celebration||f.visit)return;
  const {names,cases,report,topic}=types[key];
  // Complete a cycle of distinct topics before repeating one. A new
  // cycle cannot start with the same topic that closed the previous one.
  const kinds=Object.keys(names);
  const history=(s.record?.reports||[]).map(r=>r[report]).filter(Boolean);
  const past=history.map(r=>r.kind);
  const avoid=past.slice(0,past.length%kinds.length||1);
  const kind=pick(kinds.filter(k=>!avoid.includes(k)));
  let rows=[...cases.values()].filter(o=>o[topic]===kind&&o.tier===Math.min(s.l,2)&&
   (!o.minStars||s.l>=o.minStars)&&stocked(o,s.ids));
  // The selection expands at three stars. Avoid drawing the newly
  // unlocked case twice while its lifetime exposure catches up.
  const eligible=new Set(rows.map(o=>o.code));
  const recent=history.filter(r=>eligible.has(r.code)).slice(0,rows.length-1);
  rows=rows.filter(o=>!recent.some(r=>r.code===o.code));
  const slot=pick(f.arrivals.filter(a=>a.willAsk).slice(1,5));
  if(!slot||!rows.length)return;
  f[key]={code:pick(leastSeen(rows)).code,table:slot.i+1}
 }
 function active(p){
  const t=ticket();
  if(!t||t.closed||!starredService()||p&&p.i+1!==t.table)return null;
  return types[reserved(s.floor)].cases.get(t.code)
 }
 function finish(p){
  if(active(p))ticket().closed=true
 }
 function reply(o){
  if(o.good)return o.reply;
  if(o.recovery)return o.miss;
  const lines=o.technique?
   ['Could we pause for a moment?','Is there another way to do that?','Could we try a different approach?']:
   ['Could you check that for me once more?','I’m still unsure about this glass.','Could we hold off on pouring the rest?'];
  return lines[o.guest.look%lines.length]
 }
 function close(r){
  const t=ticket();
  if(!t||!starredService())return;
  const {cases,report,topic}=types[reserved(s.floor)];
  const row=cases.get(t.code);
  if(!row)return;
  const item=s.log.find(o=>o.night===r.night&&o.table===t.table&&o.code===t.code);
  r[report]={table:t.table,code:t.code,kind:row[topic],outcome:!item||item.expired?'Timed out':item.good?'Resolved':'Missed'}
  if(item?.good&&row.recovery)r.recovery.satisfaction=Math.max(0,r.sat-baseSatisfaction())
 }
 function receipt(r){
  const key=r.recovery?'recovery':r.bottleService?'bottleService':'fault';
  const {names,report}=types[key],b=r[report];
  if(!b||!r.level)return '';
  const result=b.outcome+(b.satisfaction?'<br>+'+b.satisfaction+' satisfaction':'');
  return line(celebrations.badge(key)+names[b.kind]+' · T'+b.table,result,'bottleResult '+(b.outcome==='Resolved'?'mint':'coral'))
 }
 return {type,label,ticket,reserve,active,finish,reply,close,receipt}
})();
;
/* occasions.js */
// Shared rule for Phase 5. Only Career shifts in starred rooms qualify.
// Strip any unearned v81 Bistro event when a saved dinner is resumed.
// Completed tips, receipts, journal history and the ongoing order stay put.
const starredService=(state=s)=>!state.free&&state.l>=1&&state.l<=3;
function restoreGuestRules(){
 if(starredService())return;
 if(s.floor?.celebration)s.floor.celebration=null;
 if(s.floor?.visit)delete s.floor.visit;
 if(s.floor?.fault)delete s.floor.fault;
 if(s.floor?.bottleService)delete s.floor.bottleService;
 if(s.floor?.recovery)delete s.floor.recovery;
 if(s.floor?.tableside)delete s.floor.tableside;
 if(s.floor?.rush)delete s.floor.rush;
 if(s.floor?.tasting)delete s.floor.tasting;
 if(s.floor?.pairing)delete s.floor.pairing;
 if(s.floor?.privateEvent)delete s.floor.privateEvent;
 if(s.floor?.regional)delete s.floor.regional;
 if(s.floor?.inspection)delete s.floor.inspection;
 const o=s.pending;
 if(!o||o.choice)return;
 if(o.guest)delete o.guest.dress;
 if(bottleCalls.type(o)){
  for(const key of ['fault','technique','recovery','minStars','voice','check','prompt','reply','miss','shared','houseWine','advice'])delete o[key];
  o.tier=shiftTiers()[s.done]??0
 }
 if(!o.occasion)return;
 const row=byCode.get(o.code);
 if(row?.dish){o.q=row.q;o.why=row.why}
 delete o.regular;delete o.occasion
}
// The existing 'celebration' save field stores one special reservation.
// The selected dish and tier stay with this table in any serving order.
const celebrations=(()=>{
 const stories={
 'dish16-0':[
  'It’s my birthday and I finally tried an oyster! Which light, dry white tastes of pear and lemon?',
  'We had oysters in Italy on our honeymoon. Which light Italian white would you pour with these?'],
 'dish16-1':[
  'My birthday wish is the corner piece with all that golden butter. Is there a white with a toasty flavor to match?',
  'We split garlic bread on our first date. Which rich white has that same buttery, toasted flavor?'],
 'dish16-2':[
  'I always order this ravioli on my birthday. Can I get a fresh white with a little lime and a grassy smell?',
  'We both love that tangy filling. For our anniversary, which crisp white brings a squeeze of citrus and fresh herbs?'],
 'dish16-3':[
  'I wait all year for my birthday steak. Which big red will give me the most grip with this ribeye?',
  'It’s our anniversary and we’re sharing the ribeye. Which full red has enough tannin to stand up to all that marbling?'],
 'dish16-4':[
  'I’m having fresh peaches for my birthday. Which white has just a little sweetness to go with them?',
  'We had fresh peaches at our wedding. Which white has a touch of sweetness to go with these?'],
 'dish16-5':[
  'I saved the last slice of pear for my birthday toast. Do you have a white that’s just a little sweet?',
  'One last glass for our anniversary. Which white won’t taste bone dry after a bite of pear?'],

 'dish17-0':[
  'I’d love to start my birthday with oysters and Chardonnay. Is there one with lemon and no new oak?',
  'We had a lean, lemony Chardonnay on our first date. Which glass would let the oyster brine come through?'],
 'dish17-1':[
  'My birthday dinner always starts with tomatoes and basil. Which crisp white will pick up the fresh herbs?',
  'We grow basil together every summer. For our anniversary, which white will echo it and stand up to the tomato?'],
 'dish17-2':[
  'I’d love a German white for my birthday. Which one has enough sweetness to soften the salt in the salmon?',
  'We shared smoked salmon at our wedding brunch. Which white is just off-dry and bright enough for the oily fish?'],
 'dish17-3':[
  'I love fruit preserves on pâté. For my birthday, could we try a white with that same touch of quince and honey?',
  'Our wedding caterer served this with quince paste. Which Loire white would give us that hint of sweetness?'],
 'dish17-5':[
  'I spent my last birthday in the Loire. Which dry white from there would you pair with fresh goat cheese?',
  'We fell for goat cheese in France on our honeymoon. Which crisp French white brings fresh herbs more than apple?'],
 'dish17-6':[
  'We used to squeeze limes over shrimp at my birthday parties. Which dry white has that same bite?',
  'Our first trip together was to New Zealand. Which dry white will bring some of that bright lime to our shrimp?'],
 'dish17-7':[
  'My birthday pick is always bruschetta. Which Italian red has the sour cherry and herbal edge to go with it?',
  'We got engaged in Tuscany. Could we toast with a red that has tart cherry and enough bite for the tomatoes?'],
 'dish17-8':[
  'They brought me roses for my birthday. Is there a slightly sweet white that smells like that to go with the melon?',
  'Our wedding flowers were pink roses. Which white smells like roses and lychee and balances the salty ham?'],
 'dish17-10':[
  'I want to try a Loire white for my birthday. Which one has that lemon and fresh herb flavor for the ravioli?',
  'We both love goat cheese. For our anniversary, which dry white has plenty of herbs and citrus without the toast?'],
 'dish17-11':[
  'My birthday treat is a ribeye and a big California red. Which one has dark cherry, vanilla and plenty of grip?',
  'We went to Napa on our honeymoon. Which red has the tannin for this ribeye and a little vanilla on the finish?'],
 'dish17-13':[
  'My family always makes ragù for my birthday. Which red has tart cherry and enough acidity for the tomatoes?',
  'We ate pasta in Florence the night we got engaged. Which Tuscan red brings a little grip and a savory herbal note?'],
 'dish17-16':[
  'For my birthday, I’d like a Bordeaux with the lamb. Which one has firm tannins and a cedar note?',
  'Our wedding red was a Cabernet-led blend from France. Which bottle brings that same cedar aroma to this lamb?'],
 'dish17-18':[
  'I’d like a big red from Argentina for my birthday. Which one has dark plum fruit for this steak?',
  'We learned to make chimichurri on our honeymoon. Which rich red has enough black plum fruit for the garlic and beef?'],
 'dish17-26':[
  'I love lychee and roses. For my birthday toast, could I have a glass that smells like both?',
  'To finish our anniversary dinner, which white would echo the lychee and add a little rose and sweetness?'],

 'dish19-0':[
  'I had Meursault on my last birthday. Can I stay with that grape and trade the toast for lemon and brine with my oysters?',
  'Our wedding white was a rich Burgundy. Which one keeps the grape but goes leaner and more lemony for the oysters?'],
 'dish19-1':[
  'We’re splitting the Caprese for my birthday. Which dry Loire white has more gooseberry and fresh herbs than flint?',
  'We tasted two Loire whites on our honeymoon. Which will echo the basil with herbs and gooseberry rather than grapefruit?'],
 'dish19-2':[
  'I always have Riesling on my birthday. Which off-dry one leans toward lime and green apple with the salmon?',
  'Our wedding wine was a lightly sweet German white. Which one has lime and green apple instead of peach and honey?'],
 'dish19-3':[
  'I usually order bubbly on my birthday. Is there an off-dry white with quince and enough acidity to cut through the pâté?',
  'We served pâté and quince at our wedding. Which white brings honey and quince with a bright finish, without a lime note?'],
 'dish19-4':[
  'Last birthday I had fried squid by the sea. Which unoaked white brings lime and a little salt to the finish?',
  'We honeymooned on Spain’s Atlantic coast. Which crisp white has a saline finish to cut through the fried coating?'],
 'dish19-5':[
  'My birthday pick is always chèvre. Which dry white has the acidity for this dressing and a fresh herb aroma?',
  'We visited the Loire on our honeymoon. Which dry white will lift the herbs in our salad and keep up with the tangy cheese?'],
 'dish19-6':[
  'Let’s start my birthday dinner with something lively. Which Sauvignon Blanc has more passion fruit and lime than herbs?',
  'We shared a tropical Sauvignon Blanc on our first date. Which one has the lime and passion fruit to take on this sauce?'],
 'dish19-7':[
  'I’d like a savory red to start my birthday dinner. Which one brings sour cherry and oregano to the tomatoes?',
  'This takes us right back to our wedding in Tuscany. Which tart red brings out the oregano in the bruschetta?'],
 'dish19-8':[
  'Let’s toast with an off-dry white. Which one has roses, lychee and a little ginger to go with the salty ham?',
  'We had an Alsatian white at our wedding. Which bottle balances the salty ham with floral spice and a touch of sweetness?'],
 'dish19-9':[
  'My birthday tradition is mussels and a Loire white. Which one has a flinty edge and grapefruit instead of gooseberry?',
  'We spent our honeymoon along the Loire. Which Sauvignon Blanc has smoke and grapefruit for the mussel broth?'],
 'dish19-10':[
  'I’d love Sauvignon Blanc for my birthday. Which one is more lemon and fresh herbs than tropical fruit with the chèvre?',
  'Our first meal together was goat cheese ravioli. Which unoaked white has a lemony, herbal edge without the passion fruit?'],
 'dish19-11':[
  'I usually have Left Bank Bordeaux for my birthday. Which red keeps the lead grape but gives me vanilla and dark cherry?',
  'Our wedding red was Cabernet. Which bottle has the grip for ribeye with more dark cherry and vanilla than cedar?'],
 'dish19-12':[
  'Duck is my birthday treat. Can I get cherry and forest floor with enough acidity for the skin but very gentle tannins?',
  'We got engaged in Burgundy. Which silky red has the earthy cherry fruit and freshness to go with roast duck?'],
 'dish19-13':[
  'I grew up eating ragù on my birthday. Which red has a savory oregano note, tart cherry and some grip for the beef?',
  'We made this pasta on our first date. Which red has the acidity for the tomatoes, a bit of tannin and a sour cherry note?'],
 'dish19-14':[
  'I splurged on lobster for my birthday. Which white Burgundy has more cream and toasted nuts than pear?',
  'We had Chardonnay with lobster at our wedding. Which Burgundy leans toward toasted nuts and cream instead of apple and pear?'],
 'dish19-15':[
  'My birthday wish is a fragrant red with serious grip. Which one has roses, sour cherry and enough tannin for these ribs?',
  'We honeymooned in Piedmont. Which red has that perfume of roses and tart cherries with firm tannins for the braise?'],
 'dish19-16':[
  'I’m treating myself to Bordeaux for my birthday. Which bottle gives me firmer tannins and more cedar than plum with the lamb?',
  'We poured a Cabernet-led Bordeaux at our wedding. Which has that cassis and cedar character with enough structure for lamb?'],
 'dish19-17':[
  'I love the crisp skin on this chicken. For my birthday, which white Burgundy has ripe pear and a touch of toast?',
  'Our first dinner together was roast chicken and white Burgundy. Which one has more pear and toast than cream and nuts?'],
 'dish19-18':[
  'We always do steak for my birthday. Which bold red brings black plum and violets instead of chocolate and spice?',
  'We shared grilled steak in Argentina on our honeymoon. Which full red brings plum and violets to the chimichurri?'],
 'dish19-19':[
  'I love some heat on my birthday. Which off-dry Riesling tastes more of ripe peach and honey than green apple?',
  'We ordered this curry on our first date. Which German white softens the heat with a little sweetness and ripe peach?'],
 'dish19-24':[
  'I’m celebrating with the peach salad. Which off-dry white tastes of ripe peaches and honey but still finishes fresh?',
  'We had peaches and honey at our wedding. Which white echoes both, with enough acidity for a fresh finish?'],
 'dish19-26':[
  'A last toast for my birthday. Which lightly sweet white brings out the lychee with rose petals and ginger?',
  'We carried roses at our wedding. Which white brings that perfume, a little ginger and a touch of sweetness to the lychees?']
 };

 const types={
  birthday:{label:'Birthday',topic:'Birthday pairing',line:'It’s a birthday dinner!',double:true},
  anniversary:{label:'Anniversary',topic:'Anniversary pairing',line:'It’s their anniversary!',double:true},
  vip:{label:'VIP',topic:'VIP service',line:'VIP guest. Keep it discreet.',rep:2},
  collector:{label:'Collector',topic:'Wine collector',line:'A wine collector is here.',bonus:20},
  demanding:{label:'Demanding guest',topic:'Demanding guest',line:'They’re very particular.',double:true},
  indecisive:{label:'Undecided',topic:'Undecided guest',line:'They need help choosing.',satisfaction:10},
  regular:{label:'Regular',topic:'Returning guest',rep:1}
 };
 const kinds=Object.keys(types);
 const label=k=>types[k].label;
 const topic=k=>types[k].topic;
 // Store the actual reward on the shift. Old receipts keep their own amounts.
 function reward(k,level,guest){
  if(k==='regular')return {rep:1,bonus:0,satisfaction:0,extra:guestBook.tip(guest?.wins||0)};
  const {double,rep=0,bonus=0,satisfaction=0}=types[k];
  return {rep,bonus,satisfaction,extra:double?payScale[level].tip:0}
 }
 function feedback(o){
  const {rep,bonus,satisfaction,extra}=reward(o.occasion,s.l,o.regular);
  if(o.regular)return guestBook.name(o.regular)+' · +'+cash(extra)+' tip · +1 rep included';
  if(rep)return 'VIP · Includes '+rep+' bonus rep';
  if(bonus)return 'Collector bonus · +'+cash(bonus);
  if(satisfaction)return 'Up to +'+satisfaction+' satisfaction this shift';
  return 'Double tip · '+cash(2*extra)
 }
 function receipt(r){
  const c=r.occasion;
  if(!c)return '';
  let who=label(c.kind),value;
  if(c.kind==='regular'&&r.regular){
   who=guestBook.name(r.regular)+'’s extra tip';value='+'+c.rep+' rep · '+cash(c.extra)
  }else if(c.rep)value='+'+c.rep+' rep included';
  else if(c.satisfaction)value=!r.wrong&&!r.out?'At 100%':'+'+c.satisfaction+' satisfaction';
  else if(c.bonus){who+=' bonus';value=cash(c.bonus)}
  else{who+=' extra tip';value=cash(c.extra)}
  return line(badge(c.kind)+who+' · T'+c.table,value,'occasionTip')
 }
 // Draw once when creating the seating plan. Saving a null reservation also
 // keeps an ordinary dinner ordinary across restarts and orientation changes.
 function plan(f){
  if(s.free||s.done||s.pending||f.parties.length||Object.hasOwn(f,'celebration'))return;
  f.celebration=null;
  if(!starredService())return;
  // One draw per new shift. 40% announced, 10% undercover, 35% ordinary
  // (including cover visits), 5% each for recovery, service and faults.
  const roll=Math.random();
  if(roll>=.95)return bottleCalls.reserve(f,'fault');
  if(roll>=.90)return bottleCalls.reserve(f,'bottleService');
  if(roll>=.85)return bottleCalls.reserve(f,'recovery');
  if(roll>=.7)return;
  if(roll>=.4)return eveningReview.reserve(f,roll<.5);
  const guests=guestBook.eligible();
  const firstTimers=kinds.filter(k=>k!=='regular');
  let kind=pick(guests.length?kinds:firstTimers);
  const choices=f.arrivals.filter(v=>v.willAsk).slice(0,4);
  if(!choices.length)return;
  const pairs=choices.filter(v=>tables[v.i].chairs.length===2);
  const slot=pick(kind==='anniversary'&&pairs.length?pairs:choices);
  const options=tonightPairs(s.ids).filter(r=>stories[r.code]);
  if(!options.length)return;
  if(kind==='regular'){
   const booking=guestBook.assign(guests,options);
   if(booking){f.celebration={kind,table:slot.i+1,...booking,notice:6};return}
   kind=pick(firstTimers)
  }
  // Vary the dish when this type of guest comes back.
  const last=s.log.find(row=>row.occasion===kind)?.code;
  const fresh=options.filter(row=>row.code!==last);
  const dish=pick(leastSeen(fresh.length?fresh:options));
  f.celebration={kind,table:slot.i+1,code:dish.code,notice:6}
 }
 function reservation(p){
  const c=s.floor?.celebration;
  return c&&p?.i+1===c.table&&starredService()?c:null
 }
 function owesPair(){
  const c=s.floor?.celebration;
  return !!(c&&!c.closed&&starredService()||eveningReview.first())
 }
 function activeParty(p){
  const c=reservation(p);
  return c&&!c.closed?c:null
 }
 function specialOrder(p){
  const c=activeParty(p)||eveningReview.first(p);
  if(!c)return false;
  const row=byCode.get(c.code)||regionalNight.rows.get(c.code);
  if(!row||!dinnerMenu().flat().some(d=>d[0]===row.dish.split(' · ')[1])){
   // If a later menu revision retires this plate, release the pairing.
   if(s.floor.visit===c)delete s.floor.visit;
   c.closed=true;return false
  }
  p.requestDish=row.dish.split(' · ')[1];
  p.requestCourse=s.floor.tasting?dinnerMenu().findIndex(group=>group[0][0]===p.requestDish):courses.indexOf(row.dish.split(' · ')[0]);p.course=-1;
  return true
 }
 function question(row,kind,guest){
  if(row.regional)return regionalNight.occasion(row,kind,guest);
  if(kind==='regular')return guestBook.create(row,guest);
  if(kind!=='birthday'&&kind!=='anniversary')return specialRequests.create(row,kind);
  const story=stories[row.code];
  return kind&&story?{...row,occasion:kind,q:story[kind==='birthday'?0:1]}:row
 }
 function dress(p,look){
  const c=reservation(p);
  if(!c)return;
  const seat=p.looks.indexOf(look);
  if(seat===c.seat||c.kind==='anniversary'&&seat===((c.seat+p.looks.length/2)%p.looks.length))return c.kind
 }
 const responses={
  birthday:[
   ['Now that’s a birthday toast. Let’s open it!','I’ve been looking forward to this dinner all week. Thank you!','I’m glad I asked you. Let’s try a glass.'],
   ['For my birthday I’d love to get this just right. Any other ideas?','Could we try a different glass for the toast?']],
  vip:[
   ['Beautifully handled. I appreciate it.','Just as I’d hoped. Thank you.','You thought of everything. Thank you.'],
   ['Could we go over the arrangement once more?','I had something slightly different in mind for my guests.']],
  collector:[
   ['I’ll be making a note of that bottle.','I’d love to try this alongside one from my cellar.','That’s what I was hoping to find on your list.'],
   ['Does that bottle fit the profile we discussed?','I remember that one a little differently.']],
  demanding:[
   ['That’s exactly what I asked for.','You caught every detail. I’ll take it.','That sounds spot on. Let’s try it.'],
   ['That’s close, but one detail is off.','I’m particular about this. Could you check again?']],
  indecisive:[
   ['That makes it easy. I’ll try it!','Now I can picture how it’ll taste. Thank you.','I’d never have picked it myself. Let’s try a glass.'],
   ['I’m still not quite sure about that one.','Could you walk me through the difference again?']],
  anniversary:[
   ['That sounds just right for the two of us. Thank you.','This is going to be a lovely way to celebrate.','We’ll take two glasses. Here’s to another year!'],
   ['I had a different flavor in mind for tonight. What else would work?','Could you suggest something closer to what we described?']]
 };
 function reply(o){
  if(o.regular)return guestBook.reply(o);
  if(o.occasion==='vip'&&!o.good){
   if(o.choice.split(' · ')[0]===o.a.split(' · ')[0])return 'The wine sounds right. Could we change the service?';
   if(o.choice.split(' · ')[1]===o.a.split(' · ')[1])return 'That works for the service. Is there a closer match for the wine?'
  }
  const lines=responses[o.occasion][o.good?0:1];
  return lines[(o.table+o.night+o.guest.look)%lines.length]
 }
 // Match the lobby's pixel icons, including a text alternative on each call.
 const path=(d,c)=>'<path fill="'+c+'" d="'+d+'"/>';
 const icons={
  tableside:path('M7 1h4v2H7zM6 4h6v2h2v2h1v4h2v2H1v-2h2V8h1V6h2zm1 11h4v2H7z','#ffcc66')+path('M5 8h2V6h3v2H8v2H7v2H5zM1 12h16v1H1z','#fff6bc'),
  recovery:path('M2 1h14v2h2v9h-2v2H8v1H6v2H3v-3H2v-2H0V3h2z','#fff1cd')+
   path('M2 3h14v9H6v2H5v-2H2z','#713157')+
   path('M5 5h3v1h2V5h3v3h-1v1h-1v1h-1v1H8v-1H7V9H6V8H5z','#ff93a6')+
   path('M6 5h2v1H6zM5 6h1v1H5z','#fff2d0'),
  bottleService:path('M2 1h4v5h1v1h1v10H0V7h1V6h1z','#8ac6ff')+
   path('M2 1h4v3H2zM1 9h6v5H1z','#ffd58a')+path('M1 7h2v2H1zM2 10h3v1H2z','#fffced')+
   path('M10 4h8v5h-1v2h-2v4h2v2h-6v-2h2v-4h-2V9h-1z','#fff4d2')+
   path('M11 5h6v2h-6z','#62446a')+path('M11 7h6v2h-1v1h-4V9h-1z','#e3617a'),
  fault:path('M4 1h4v5h1v1h1v10H2V7h1V6h1z','#70d6b5')+
   path('M4 1h4v3H4zM3 9h6v5H3z','#ffdf9e')+path('M3 7h2v2H3zM3 14h2v2H3z','#efffe0')+
   path('M12 2h5v5h-1v4h-3V7h-1zM13 13h3v3h-3z','#ffb653')+path('M13 3h2v4h-2zM13 13h2v1h-2z','#fff7d6'),
  regular:path('M1 4h3V2h10v2h3v12H1z','#11695e')+
   path('M2 5h5v1h1v10H7v-1H2zM10 6h1V5h5v10h-5v1h-1z','#ffdf9c')+
   path('M3 7h4v1H3zM3 10h4v1H3zM11 7h4v1h-4zM11 10h4v1h-4z','#a35839')+
   path('M8 3h2v9H8z','#fc6681'),
  vip:path('M8 0h2v3h2v3h6v2h-2v2h-2v2h1v5h-3v-2H6v2H3v-5h1v-2H2V8H0V6h6V3h2z','#ffc349')+
   path('M8 3h2v5H4V7h3V5h1zM6 10h2v2H6z','#fff8c8')+path('M9 13h3v-3h2v5h-2v-1H9z','#ec871d'),
  collector:path('M7 1h4v6h2v2h1v8H4V9h1V7h2z','#76ecc5')+
   path('M6 0h6v3H6zM5 10h8v5H5z','#ffe497')+path('M10 4h1v4h1v2H9V6h1zM8 11h2v3H8z','#186b65')+
   path('M5 8h2v2H5zM5 15h2v1H5z','#faffdc'),
  demanding:path('M6 1h6v6h-1v4H7V7H6zM7 13h4v4H7z','#ff9463')+
   path('M6 1h6v2H6zM7 3h2v7H7zM7 13h3v2H7z','#fff5ba'),
  indecisive:path('M5 1h8v2h2v6h-2v2h-2v1H7V9h2V8h2V5H7v2H3V3h2zM7 14h4v4H7z','#74e0ff')+
   path('M5 1h7v2H5zM3 3h2v3H3zM9 8h3v2H9zM7 14h3v2H7z','#e4fcff'),
  birthday:path('M1 15h16v2H1zM4 4h2v4H4zm4-2h2v6H8zm4 2h2v4h-2z','#ffce64')+
   path('M2 8h14v7H2z','#ec7d75')+path('M2 7h14v3h-2v2h-2v-2H9v1H7v-1H5v2H3v-2H2zM3 13h12v1H3z','#fff2ca'),
  anniversary:path('M1 5h2V3h5v2h2V3h5v2h2v5h-2v2h-2v2h-2v2H7v-2H5v-2H3v-2H1z','#f87087')+
   path('M3 6h2V5h2v2H5v2H3zM9 14h2v-2h2v-2h2v2h-2v2h-2v2H9z','#ffeabb')
 };
 function badge(kind){
  return '<svg class="partyIcon" viewBox="0 0 18 18" aria-hidden="true" shape-rendering="crispEdges">'+icons[kind]+'</svg>'
 }
 function clearNotice(){
  const el=$('hostGreeting');
  if(el.dataset.key){el.hidden=true;el.textContent='';delete el.dataset.key}
 }
 function announce(dt){
  const c=s.floor?.celebration;
  if(!c||c.closed||!c.notice||s.pending||!starredService())return clearNotice();
  const p=partyAt(c.table-1);
  if(!p||p.phase==='entering')return;
  const el=$('hostGreeting');
  if(!el.dataset.key){
   el.dataset.key=c.kind;
   const line=c.regular?guestBook.name(c.regular)+(c.regular.level===s.l?' is back for dinner!':' followed you here!'):types[c.kind].line;
   el.innerHTML='<span class="hostFace" aria-hidden="true">'+hostFace+'</span><span><b>Hostess · Table '+c.table+'</b><span>'+line+'</span></span>'+badge(c.kind);
   el.hidden=false
  }
  c.notice=Math.max(0,c.notice-dt);
  if(!c.notice){clearNotice();save()}
 }
 const hostFace='<svg viewBox="0 0 24 26" shape-rendering="crispEdges">'+
  '<path fill="#231729" d="M8 0h7v2h3v2h2v3h2v10h-3v2h2v2h2v5H1v-5h2v-2h2v-2H2V7h2V4h2V2h2z"/>'+
  '<path fill="#603347" d="M8 1h6v2H8zM4 7h2V5h5v2H8v2H6v4H4zM14 5h3v2h2v3h-2V8h-3z"/>'+
  '<path fill="#eaa073" d="M10 8h4v2h3v2h2v5h-3v2h-2v3h-4v-3H8v-2H5v-5h2v-2h3z"/>'+
  '<path fill="#f7bb8d" d="M9 10h6v2h2v4h-2v2H9v-2H7v-4h2z"/>'+
  '<path fill="#381928" d="M8 12h2v2H8zm6 0h2v2h-2zm-4 4h4v1h-4z"/>'+
  '<path fill="#932144" d="M2 26v-4h2v-2h5l3 4 3-4h5v2h2v4z"/>'+
  '<path fill="#ffda81" d="M7 3h9v1H7zM4 16h2v2H4zm14 0h2v2h-2zM6 22h3v2H6z"/>'+
  '<path fill="#fff2ce" d="M9 20h6l-3 4z"/></svg>';
 return {stories,kinds,plan,label,topic,reward,feedback,receipt,reservation,owesPair,activeParty,specialOrder,question,dress,reply,badge,announce,clearNotice}
})();
;
/* critics.js */
// A two-course conversation is ordinary service on the floor. Only closing
// reads the critic flag. Nothing about the visitor goes on a call or a card.
const eveningReview=(()=>{
 function reserve(f,critic){
  const slots=f.arrivals.filter(a=>a.willAsk);
  const choices=tonightPairs(s.ids).filter(row=>!row.dish.startsWith(courses[2]+' · '));
  if(slots.length<3||!choices.length)return;
  // Keep the first and final calls, converting an intervening one into
  // a second request from the same diner. Never increase the shift length.
  const guest=pick(slots.slice(0,Math.min(4,slots.length-2)));
  const dish=pick(leastSeen(choices));
  slots.at(-2).willAsk=false;
  f.followUps++;
  f.visit={table:guest.i+1,code:dish.code,critic}
 }
 function first(p){
  const v=s.floor?.visit;
  return v&&!v.closed&&(!p||v.table===p.i+1)&&starredService()?v:null
 }
 function second(p){
  const v=s.floor?.visit;
  return !!(v?.closed&&!v.missed&&v.table===p?.i+1&&p.served===1&&starredService())
 }
 function finishFirst(p,expired){
  const v=first(p);
  if(!v)return;
  v.closed=true;
  if(!expired)return;
  // An unanswered call sends the guest home. Restore a regular request
  // if there's still a spare reservation, otherwise use the usual follow-up.
  v.missed=true;
  const spare=s.floor.arrivals.find(a=>!a.willAsk);
  if(spare&&s.floor.followUps){spare.willAsk=true;s.floor.followUps--}
 }
 // Choose from the player's existing mode, tier, cellar and beverage slot.
 // These notes also let the reviewer refer to the actual second conversation.
 // Each pair is a line for good advice and one for a missed detail.
 const notes={
  'intro16-121':['I got a useful tip for dining solo, too. Look for 375 mL on the label.','Half bottles caused some confusion. The size I wanted was 375 mL.'],
  'intro16-122':['A quick bit of arithmetic settled our order. One magnum would give us two bottles’ worth.','The bottle math was off. One magnum holds two standard bottles.'],
  'intro16-123':['I loved the explanation for the modest pour. Try swirling a full glass.','The reason for leaving room in a glass eluded my host. How else would I swirl it?'],
  'intro16-124':['I liked being told exactly what to check on the label, right down to the vintage.','I wanted to check the producer, wine and year before the cork came out. That detail got lost.'],
  'intro16-125':['I went home with a plan for the rest of my white. Seal it and put it in the fridge.','I’d rethink the advice on leftover white. I’ll seal mine and put it in the fridge.'],
  'intro16-127':['On old reds, the advice was sound. Pour slowly and leave the last bit behind.','I’d decant the red gently and leave the sediment behind. I got different advice.'],
  'intro16-128':['At last, a good explanation for that wide decanter. More wine meets the air.','The sommelier missed the point of a wide decanter. It gives the wine more air.'],
  'intro16-129':['The best advice cost me nothing. Give a chilly white a few minutes to warm up.','For an overchilled white, the simple advice I’d hoped for was to let it warm a little.'],
  'intro16-130':['I even learned a trick for judging color. Hold the glass over a white napkin.','The point of the white napkin got lost. It gives you a neutral background to judge color.'],
  'intro16-131':['I was glad to hear that a screw cap alone says little about the wine inside.','I’d be wary of judging a wine by its closure, as the answer at my table suggested.'],
  'intro16-134':['A wine flight sounded tempting once I heard I could compare several small pours.','I asked about a flight expecting a few small pours to compare. The answer left me puzzled.'],
  'intro16-165':['The glasses varied. The sommelier reminded me that a standard bottle still holds 750 mL.','The bottle sizes need a second look. A standard bottle holds 750 mL.'],
  'intro16-166':['The sommelier knew to keep the label facing the person who ordered the wine.','One small correction on the first taste. The label should face the person who ordered.'],
  'intro16-167':['I’ll take the sommelier’s suggestion of a tulip glass for my next Champagne.','I’d have liked a tall tulip glass for the Champagne. It never came up.'],
  'medium-326':['My question about the order of service got a crisp answer. The host gets the last pour.','A detail of traditional service tripped up the sommelier. The host gets the last pour.'],
  'medium-333':['A fresh glass for the second bottle was just the suggestion I’d hoped for.','A fresh glass would have let me taste the second bottle on its own. Nobody suggested it.'],
  'medium-334':['I appreciated the tip about carrying my old Bordeaux in a decanting basket.','The answer on moving old Bordeaux overlooked a useful tool, the decanting basket.'],
  'medium-335':['I’ll remember the tip to keep a light beneath the shoulder and neck when decanting.','I’d put the light under the shoulder and neck to watch for sediment. I heard otherwise.'],
  'medium-337':['The tip for my Champagne toast was precise. Aim for about 46°F.','The Champagne advice was off. For my toast, I’d aim for about 46°F.'],
  'medium-338':['About 54°F for a rich Chardonnay struck me as just the right advice.','For that full-bodied Chardonnay, I’d have steered closer to 54°F.'],
  'medium-341':['I came away with a useful word for a bottle’s history. Provenance.','I asked for the word that covers a bottle’s history. I was hoping to hear “provenance.”'],
  'medium-342':['I finally have a name for that gap under a cork. Ullage.','The word for the gap under the cork escaped the sommelier. It’s ullage.'],
  'medium-406':['I’ll remember why the ice bucket needs water. It chills more of the bottle at once.','The reason for water in the ice bucket went unexplained. It chills more of the bottle at once.'],
  'medium-408':['I took the advice to stand tomorrow’s red upright tonight so the sediment can settle.','For tomorrow’s old red, I’d have suggested standing it upright tonight to let the sediment settle.'],
  'medium-409':['I’m taking the hint and buying a locking stopper for leftover Champagne.','My question on leftover Champagne could have been settled with a locking stopper.'],
  'medium-410':['The sommelier put my mind at ease. Cork crumbs alone don’t mean a wine is corked.','I’d look for musty aromas and muted fruit to spot cork taint. That distinction got lost.'],
  'hard-154':['I liked the rule for decanting an old red. Stop when the sediment reaches the shoulder.','I’d stop pouring when the sediment reaches the shoulder. The sommelier had other ideas.'],
  'hard-156':['The secret to a quiet Champagne cork, I learned, is to hold it still and turn the bottle.','For a quiet opening I’d hold the cork steady and turn the bottle. I got different advice.'],
  'hard-171':['The order of the tasting made sense. A grippy Cabernet could bury a delicate Pinot.','The order of the tasting deserved a better explanation. Cabernet can easily overpower Pinot.'],
  'hard-240':['A clean glass and a fresh pour from the same bottle was just the test I had in mind.','I wish someone had suggested a fresh pour in a clean glass to rule out soap residue.'],
  'hard-159':['The advice on serving Fino cool and Vintage Port a little warmer was spot on.','The temperatures were off. I’d aim for about 45°F for Fino and 60°F for Vintage Port.'],
  'hard-169':['I’ll remember the tip for fragile corks. A two-prong opener grips the sides.','A two-prong opener can grip a fragile cork without piercing it. The explanation missed that.'],
  'hard-253':['The plan for my delicate old red made sense. Stand it up tonight and decant slowly at dinner.','I’d stand the old bottle up tonight and decant it gently at dinner. I was advised otherwise.'],
  'hard-254':['I liked the suggestion to taste both reds again after a few minutes before decanting.','I’d have sampled both reds again after a few minutes to see which needed air. That idea never came up.'],
  'hard-255':['When I asked about a musty wine, the sommelier wisely suggested comparing a second bottle.','With that musty smell persisting, I wanted to hear about comparing a second bottle of the same wine.'],
  'hard-256':['The idea of tasting an aired sample beside a fresh pour was worth writing down.','For a fleeting sulfur smell, I’d have compared an aired sample with a fresh pour first.'],
  'hard-258':['I liked the careful advice to keep the sediment underneath through one slow pour.','The advice on decanting overlooked the need to keep the sediment underneath as you pour.'],
  'hard-486':['I picked up a word to use at my next toast. The wire cage is a muselet.','My question about the muselet drew a blank. It’s the wire cage over a Champagne cork.'],
  'bar-beer-ipa':['An American IPA was a good call when I asked for an ale.','I’d asked for an ale. An American IPA would have fit the bill.'],
  'bar-sake-taste':['The comparison with white wine helped. I knew to expect a softer, more savory glass of sake.','I’d describe a dry sake as less tart and more savory than a typical dry white. I heard otherwise.'],
  'medium-290':['An Irish stout was exactly the dark, dry ale I had in mind.','When I asked for a crisp dark ale with a hint of coffee, I was hoping to hear Irish stout.'],
  'medium-301':['I now know to look for Junmai when I want sake made without added spirit.','I asked which sake had no added spirit. “Junmai” would have settled it.'],
  'bar-liqueurs-digestif':['I liked the simple answer on digestifs. It’s when you serve them that counts.','I’d have welcomed a reminder that digestifs get their name from when they’re served.'],
  'bar-liqueurs-marnier':['Grand Marnier was a fine suggestion for someone who loves both Cognac and orange.','My request for an orange liqueur made with Cognac called for Grand Marnier.'],
  'bar-beer-ale-pair':['A Kölsch was exactly the crisp German ale I wanted.','I wanted a pale German ale with a lager’s crisp finish. Kölsch would have done nicely.'],
  'bar-liqueurs-afterpair':['Fernet-Branca and Averna made an inspired suggestion for our after-dinner flight.','I’d have offered two amari after dinner, perhaps Fernet-Branca and Averna.'],
  'bar-liqueurs-bb':['The sommelier knew just what takes the edge off the sweetness in B&B. French brandy.','I’d check that answer on B&B. It’s French brandy that joins the Bénédictine.'],
  'bar-beer-head':['I even learned how the tilt of a pint glass controls the head on a beer.','I’d have liked a clearer answer on why you tilt a pint glass. It helps control the foam.'],
  'bar-cider-fizz':['I’m glad I asked about pétillant cider. A gentle fizz was just what I wanted.','I was led astray on pétillant cider. I’d expect a gentle fizz.'],
  'intro16-141':['I’ll try the sommelier’s suggestion of serving my fruity ginjo near 50°F.','I’d serve that fragrant ginjo closer to 50°F than the temperature I was given.'],
  'bar-beer-glass':['The sommelier even knew those tall, flared glasses at home were made for Hefeweizen.','My flared beer glasses went unidentified. They’re just right for Hefeweizen.'],
  'bar-beer-clean':['A sharp eye for glassware, too. Those patches of bubbles can give away residue on the glass.','Bubbles sticking to a pint glass should prompt a check for residue. That detail slipped by.'],
  'bar-cider-asturias':['I finally know why they pour cider from such a height in Asturias. It aerates the cider.','The point of that high cider pour in Asturias went unexplained. It aerates the cider.'],
  'bar-sake-masu':['I even learned the name of the little wooden box used for sake. It’s a masu.','The wooden sake box stumped the sommelier. I was looking for the word “masu.”'],
  'bar-sake-heat':['I came away knowing how to ask for sake at my favorite temperature. Nuru-kan.','I wanted the term for sake served around 104°F. The answer I was after was nuru-kan.'],
  'bar-beer-duvel':['The sommelier knew exactly which glass I wanted for Duvel, a stemmed tulip.','The Duvel glass was a sticking point. I was after a stemmed tulip.'],
  'bar-beer-double':['The suggestion of a double IPA fit my taste for pale, assertively hoppy beers.','A double IPA would have suited my request for a paler, drier beer with plenty of hops.'],
  'bar-cocktails-sour':['Even my question on the Sazerac got a sure answer. That rinse is absinthe.','I’d brush up on the Sazerac. Its classic rinse is absinthe.']
 };
 const service=row=>Object.hasOwn(notes,row.code);
 // The dish index is shared by both starred menus.
 const plates=[
  'The Chablis let the brine of those Wellfleets linger. I ordered another six.',
  'With a sip of Sancerre, I could taste the basil in the Caprese all over again.',
  'A little sweetness in the Mosel Riesling took the edge off the salt in my smoked salmon.',
  'The Vouvray gave the pâté just the lift I usually get from a spoonful of quince preserves.',
  'The Albariño left me with the sea salt on the calamari and none of the oil.',
  'A glass of Sancerre was every bit as lively as the goat cheese in my salad.',
  'The Marlborough Sauvignon Blanc supplied all the lime my shrimp needed.',
  'The tart cherry in the Chianti Classico stood up beautifully to the tomatoes on the bruschetta.',
  'A hint of rose in the Gewürztraminer made the melon the star of the plate.',
  'The Pouilly-Fumé picked up the herbs in the broth. I finished every last mussel.',
  'The Sancerre brought a welcome squeeze of lemon to a rich forkful of goat cheese ravioli.',
  'I liked the Napa Cabernet on its own. After a bite of ribeye, I liked it twice as much.',
  'A light touch with the Volnay let the roast duck have the last word.',
  'The Chianti Classico kept pace with both the tomato and the beef in the Bolognese.',
  'The toasted notes in the Meursault were lovely with a bite of lobster dipped in butter.',
  'For all its grip, the Barolo smelled of roses. It was just the thing for the short ribs.',
  'The cedar in the Haut-Médoc came through beautifully with the lamb.',
  'A little toast in the Pouilly-Fuissé echoed the crisp skin on the roast chicken.',
  'The Malbec held its own against a generous spoonful of chimichurri on my steak.',
  'Peach and a touch of sweetness in the Riesling cooled the heat of my green curry.'
 ];
 const names=['G. Bell','J. Moreau','A. Chen','L. Brooks','R. Laurent','M. Rossi','S. Park','C. Ellis'];
 function column(v,pair,next,stars){
  const printed=pair||byCode.get(v.code)||regionalNight.rows.get(v.code);
  const i=Number(printed?.code.split('-')[1]);
  const plate=printed?.dish.split(' · ')[1]||'dinner';
  const name=/^(Wellfleet|Caprese|Thai)/.test(plate)?plate:plate.charAt(0).toLowerCase()+plate.slice(1);
  const wine=printed?.regional?guestBook.bottleName(printed.needs[0]):printed?.a.split(' — ')[0];
  const advice=notes[next?.code];
  const topic=next?.name?.toLowerCase()||'the drinks list';
  const voice=(s.night+v.look)%3;
  const correct=pair?.good,missed=!pair||pair.expired;
  let headline,copy;
  if(missed){
   headline='Dinner without a pour';
   copy='I had hoped for a glass to go with the '+name+'. I left the table still wondering what the sommelier would have chosen.'
  }else{
   const selection=pair.choice.split(' — ')[0];
   const pairing=pair.regional==='Mosel'?(correct?'The off-dry Kabinett was just right with the '+name+'.':'I would have preferred an off-dry Kabinett with the '+name+'.'):correct?plates[i]||'The '+wine+' was a fine choice with the '+name+'.':
    ['I’d have preferred '+wine+' with the '+name+'. The sommelier suggested '+selection+'.',
     'The '+selection+' missed what I’d asked for with the '+name+'. I had '+wine+' in mind.',
     'My pick for the '+name+' would have been '+wine+'. I was steered toward '+selection+'.'][voice];
   let follow;
   if(!next||next.expired){
    headline=correct?'A fine start, then a wait':'Left waiting';
    follow='I waited in vain for an answer to my second question.'
   }else if(!next.good){
    headline=correct?'A good glass, a shaky answer':'Two missed chances';
    follow=advice?.[1]||'The advice on '+topic+' was off the mark.'
   }else{
    headline=!correct?'A welcome recovery':stars===5?['A table worth booking','Every detail in place','A flawless evening'][voice]:
     stars===4?['A deft hand with wine','In very good hands','A pour to remember'][voice]:'An uneven evening';
    follow=advice?.[0]||'My question about '+topic+' got a clear, thoughtful answer.'
   }
   if(next?.dish&&!next.expired){
    const dessert=next.dish.split(' · ')[1].toLowerCase(),glass=next.a.split(' — ')[0];
    follow=next.good?'The '+glass+' was just right with the '+dessert+'.':
     'With the '+dessert+', I’d have gone for the '+glass+'.'
   }
   copy=pairing+' '+follow
  }
  if(stars===5)copy+=' Every table seemed just as well looked after.';
  else if(s.sat<80&&correct&&next?.good)copy+=' Other tables fared less well.';
  return {headline,copy,author:names[v.look%names.length]}
 }
 // One immutable clipping per dinner, including the two actual results.
 // Missed calls have no journal row. They never trigger a second penalty.
 function grade(perfect){
  const v=s.floor?.visit;
  if(!v?.critic||!starredService()||s.floor.celebration)return;
  const entries=s.log.filter(o=>o.night===s.night&&o.table===v.table);
  const pair=entries.find(o=>o.code===v.code);
  const next=entries.find(o=>s.floor.pairing?o.dish&&o.code!==v.code:!o.dish);
  const hits=Number(!!pair?.good)+Number(!!next?.good);
  const house=s.sat>=80;
  let stars=1;
  if(hits===2)stars=perfect?5:house?4:3;
  else if(hits===1)stars=house&&next&&!next.expired?3:2;
  const result=o=>!o||o.expired?'Timed out':o.good?'Correct':'Missed';
  return {table:v.table,look:v.look,stars,rep:stars>=4?8:0,cash:stars>=4?40:0,
   pairing:result(pair),follow:pair&&!pair.expired?result(next):'Guest left',
   ...column(v,pair,next,stars)}
 }
 function rating(stars){
  const outline='M5 0h2v3h1v1h4v2h-1v1h-1v1H9v2h1v2H8v-1H7v-1H5v1H4v1H2v-2h1V8H2V7H1V6H0V4h4V3h1z';
  const hole='M5 4h2v1h3v1H9v1H8v3H7V9H5v1H4V7H3V6H2V5h3z';
  return '<svg viewBox="0 0 72 12" class="pressStars" role="img" aria-label="'+stars+' out of 5 stars" shape-rendering="crispEdges" fill="currentColor" fill-rule="evenodd">'+
   Array.from({length:5},(_,i)=>'<path transform="translate('+15*i+' 0)" d="'+outline+(i<stars?'':hole)+'"/>').join('')+'</svg>'
 }
 function frontPage(report){
  const c=report.critic,esc=subjectLabel;
  const field=(title,value,ok)=>'<div>'+title+'<strong'+(ok?'':' class="shortfall"')+'>'+esc(value)+'</strong></div>';
  const note=c.cash?'Critic’s bonus &nbsp; +'+c.rep+' rep &nbsp; · &nbsp; +'+cash(c.cash):
   c.pairing!=='Correct'||c.follow!=='Correct'?report.sat<80?'Four stars take both answers and 80% satisfaction.':'For four stars, get both requests right.':
    'Both answers right. Aim for 80% satisfaction for four stars.';
  const vine='<svg viewBox="0 0 14 16" fill="currentColor" shape-rendering="crispEdges" aria-hidden="true"><path d="M0 1h4v1h2v2H2V3H0zm7 0h2v2h1V2h3v2h-2v1H7zM1 6h3v3H1zm5 0h3v3H6zm5 0h3v3h-3zm-8 4h3v3H3zm5 0h3v3H8zm-3 4h3v2H5z"/></svg>';
  return '<article class="newsprint" aria-label="Undercover critic’s review">'+
   '<div class="pressTitle">'+vine+'The Evening Review'+vine+'</div><div class="pressEdition"><span>'+levels[report.level]+'</span><span>Shift '+report.night+'</span></div>'+
   '<div class="pressLead"><canvas id="criticPortrait" width="96" height="80" aria-label="The critic from table '+c.table+'" role="img"></canvas>'+
    '<div>'+rating(c.stars)+'<h3>'+esc(c.headline)+'</h3><div class="pressAuthor">Critic '+esc(c.author)+' &nbsp;·&nbsp; Table '+c.table+'</div></div></div>'+
   '<p>'+esc(c.copy)+'</p>'+
   '<div class="pressCheck">'+field('Pairing',c.pairing,c.pairing==='Correct')+field(report.pairing?'Dessert':'Service',c.follow,c.follow==='Correct')+field('Satisfaction',report.sat+'%',report.sat>=80)+'</div>'+
   '<div class="pressNote'+(c.cash?' pressPrize':'')+'">'+note+'</div></article>'
 }
 return {reserve,first,second,finishFirst,service,grade,rating,frontPage}
})();
;
/* guests.js */
const bands=['Easy','Medium','Hard'];
const progression=['000000','00001111','1111111222','1112222222'];
function schedule(l=s.l){
 if(s.free){
  const count=s.free.size;
  if(s.free.difficulty==='Mixed')return '012'.repeat(Math.ceil(count/3)).slice(0,count);
  return String(bands.indexOf(s.free.difficulty)).repeat(count)
 }
 return s.legacyShift&&l===s.l&&l<2?['0000000000','0000011111'][l]:progression[l]
}
// Free Play already knows the count. Only build its difficulty sequence
// when a dinner actually needs to assign question tiers.
function shiftSize(){return s.floor?.closedAt??s.free?.size??schedule().length}
function shiftMix(l){
 return bands.map((label,i)=>{const n=[...schedule(l)].filter(v=>Number(v)===i).length;
 return n?n+' '+label.toLowerCase():''}).filter(Boolean).join(' · ')
}
function shiftTiers(){
 const tiers=schedule(),key=[s.night,s.l,tiers].join('/');
 if(s.tierPlan?.key!==key)s.tierPlan={key,order:mix([...tiers].map(Number))};
 return s.tierPlan.order
}
const bank=[...easy,...medium,...hard];
// Each room has its own request and reason for each dish. The first wine
// identifies the best fit. Shuffling happens only when the table is served.
// A custom cellar may have to offer styles instead of named bottles.
const styleDescriptions={
 0:"Crisp white with lime and a saline finish",
 1:"Lean, dry white with lemon and no new oak",
 2:"Creamy, oaked white with toasted nuts",
 3:"Round white with ripe pear, apple and toast",
 5:"Rich, toasty white with ripe lemon",
 7:"Lively, off-dry white with quince and honey",
 8:"Off-dry white with roses, lychee and ginger",
 9:"Light, crisp dry white with pear and lemon",
 11:"Off-dry white with lime and green apple",
 12:"Off-dry white with ripe peach and honey",
 13:"Dry white with fresh herbs and gooseberry",
 14:"Dry white with grapefruit and smoky flint",
 15:"Dry white with passion fruit, grass and lime",
 20:"Firm red with blackcurrant and cedar",
 22:"Full, tannic red with dark cherry and vanilla",
 24:"Bold, structured red with blackberry and toast",
 25:"Light, juicy red with fresh cherry and violet",
 28:"Full red with dark plum and violet",
 29:"Soft, earthy red with ripe plum and cocoa",
 32:"Round, soft red with plum and baking spice",
 33:"Tannic, high-acid red with rose and sour cherry",
 35:"Silky red with red cherry and forest floor",
 38:"Light, soft red with strawberry and herbs",
 41:"Tangy, savory red with sour cherry and oregano",
 45:"Powerful red with blackberry, chocolate and spice"
};
const styleRequests=new Map();
function buildPairings(tier,items){
 return items.map(([i,needs,q,why,styleQ,styleWhy])=>{
  const code=['dish16-','dish17-','dish19-'][tier]+i;
  const options=needs.map(id=>tier?cellar[id].label.replace(', ',' — '):cellar[id].grape);
  const plate=tier?dishes[i]:bistroDishes[i];
  const dish=courses[Math.floor(i/(tier?10:2))]+' · '+plate[0];
  styleRequests.set(code,{q:styleQ,why:styleWhy});
  return {code,tier,q,why,needs,options,a:options[0],dish,name:'Food pairing'}
 })
}
function stocked(row,ids){
 return (!row.houseWine||houseList.byName.has(row.houseWine))&&
  (!row.shared||row.shared.every(name=>houseList.byName.has(name)))&&row.needs.every(id=>ids.includes(id))
}
const matches=buildPairings(0,[
 [0,[9,5,15,28],"I’m having oysters. Which light, dry white has a hint of pear and no toast?","Our Pinot Grigio tastes of pear and lemon. The Chardonnay is toastier, and the Sauvignon Blanc has a grassy note.","I want to taste the brine in these oysters. Which white is light and crisp without much oak or tropical fruit?","The light white with pear and lemon leaves room for the briny flavor of the oysters."],
 [1,[5,9,15,11],"I love the buttery edges of this garlic bread. Which white has a toasty flavor to match?","Our Chardonnay has a rich texture and a toasted hazelnut flavor that goes well with the browned butter.","The browned butter is my favorite part of the garlic bread. What style of white would bring it out?","A rich white matches the butter, and a little toast in the wine echoes the golden crust."],
 [2,[15,32,5,24],"I’m having the goat cheese ravioli. Which white has a little citrus and that fresh-cut grass smell?","Our Sauvignon Blanc has a grassy aroma and a bright lime flavor that goes well with tangy goat cheese.","I like the tang in this goat cheese ravioli. Which white would bring out the herbs in the filling?","The grassy white picks up the herbs. Its fresh lime flavor keeps each bite of rich pasta tasting bright."],
 [3,[24,38,32,15],"I’m having the ribeye. Which red has plenty of body and a good firm grip?","Cabernet Sauvignon has the weight to match a marbled ribeye. The protein in the steak can soften the feel of its tannins.","Which red has enough weight and grip for a thick, juicy ribeye?","A bold, firm red stands up to a rich steak. The meat can make those firm tannins feel softer."],
 [4,[11,5,15,28],"The peaches are sweet. Which white has a touch of sugar to go with them?","Our Riesling is off-dry. A little sugar helps it keep its fruit flavor after a bite of sweet peach.","My dry white tasted sharp after a bite of peach. Which style would you try instead?","Sweet fruit can make dry wine taste sharper. A white with a little sweetness of its own helps balance the peach."],
 [5,[11,9,5,24],"Your Pinot Grigio smells like pear. Which white has a little sweetness to go with these pear slices?","Our Riesling has a touch of sweetness. Pinot Grigio has a pear aroma but finishes dry.","With my sliced pears I’d like a white with a little sweetness and a fresh citrus bite. Any ideas?","Off-dry means a touch of sweetness. The lime and green apple in this white keep the pairing fresh."]
]);
const starPairs=buildPairings(1,[
 [0,[1,5,8,7],"I love Chardonnay, but with these Wellfleet oysters I’d skip the buttery kind. What would you pour?","Chablis is Chardonnay. Our bottle has a lemony bite and no new oak, so the brine comes through. The Sonoma Chardonnay has a toastier finish.","I like a squeeze of lemon with Wellfleet oysters. What sort of dry white would do that job without any oak flavor?","Fresh acidity and citrus lift the brine. A rich, toasted white can cover up the delicate finish."],
 [1,[13,5,11,9],"The basil is my favorite part of this Caprese. Which white will bring that out and still taste fresh with the tomato?","The Sauvignon Blanc in Sancerre has a fresh herb note and enough acidity to match ripe tomato. Pinot Grigio is crisp but less herbal.","The Caprese has plenty of basil. What kind of white could pick that up and still keep pace with the acid in the tomato?","Look for a dry white with green herb aromas and lively acidity. The herbs echo the basil and the acidity stands up to tomato."],
 [2,[11,5,13,25],"With the smoked salmon, could we get a refreshing white with just a hint of sweetness to balance the salt?","The Mosel Riesling has a touch of sweetness for the salt and bright acidity to refresh your palate after the oily fish. The Sancerre is dry.","The salmon’s smoky and quite salty. What kind of white would take the edge off the salt and still cut through the oil?","A touch of sweetness balances the salt. Bright citrus acidity keeps the oily fish tasting fresh."],
 [3,[7,9,20,5],"I usually put a spoonful of fruit preserves on pâté. Which glass would give me a little of that same effect?","The demi-sec Vouvray has quince and honey notes, a little sweetness and enough acidity to lift the rich pâté.","I like a little fruit jelly with pâté. Which style would give me that sweetness and still cut through the richness?","An off-dry white with quince and a bright finish can play the part of a fruit preserve and refresh the palate between bites."],
 [5,[13,5,8,1],"I’ve heard there’s a classic Loire white to have with fresh goat cheese. Which one should I try with my salad?","Sancerre is a Loire Sauvignon Blanc. Its acidity matches the tang of the cheese and its fresh herb notes work with the salad.","I love the herbs in this goat cheese salad. Which style would bring those out and match the tang of the cheese?","Fresh herb aromas echo the greens. A dry white with bright acidity stays lively next to tangy goat cheese."],
 [6,[15,5,11,7],"With the shrimp cocktail, I’d like a dry white that tastes almost like a squeeze of lime. Which one fits?","The dry Marlborough Sauvignon Blanc has lime and green herb notes. The Kabinett also has lime, but this bottle has some sweetness.","I like lime with shrimp cocktail. What kind of white would give me that lift without adding sweetness?","A dry, lime-scented white gives a squeeze of citrus. It also has the freshness to stand up to the cocktail sauce."],
 [7,[41,22,28,25],"Which red would go with the tomato bruschetta if I like a tart cherry flavor and a little herbal note?","Chianti Classico brings sour cherry, savory herbs and enough acidity for the tomato. Beaujolais is fruity but less savory.","We’re sharing bruschetta. I’d like a red that picks up the herbs and still tastes lively with the tomatoes. What style works?","A savory red with bright acidity can handle ripe tomato. Sour cherry and oregano complement the herbs on the toast."],
 [8,[8,9,22,11],"I love whites that smell of roses. Which one would you try with the prosciutto and melon?","The house Gewürztraminer smells of roses and lychee. Its touch of sweetness works with both the ripe melon and salty ham.","I’d like a white that smells of flowers with the prosciutto and melon. What would balance the salt and the sweet fruit?","A fragrant, gently sweet white echoes the melon and helps soften the salty edge of the ham."],
 [10,[13,5,28,9],"I’d like something bright with the goat cheese ravioli. Which white has that lemon and fresh herb flavor?","Sancerre’s lemon and herb notes complement the cheese, and its acidity balances the creamy filling. The Chardonnay leans toward toast.","I don’t want oak with my goat cheese ravioli. What sort of dry white will pick up the fresh herbs and lighten the filling?","Choose a dry, herbal white with lively acidity. The herbal character links the wine to the filling and acidity balances the rich cheese."],
 [11,[22,25,38,32],"I like a big, firm red with a grilled ribeye. Which one has that dark cherry and vanilla flavor you get with some Cabernets?","Our Napa Cabernet has dark cherry and vanilla, with enough tannin to stand up to a marbled steak. The Sonoma Merlot is softer.","I’d like to taste a little barrel spice with the char on this ribeye. What kind of red would have enough grip for the steak?","A firm, full-bodied red stands up to the marbling. Oak spice ties in with the dark crust from the grill."],
 [13,[41,9,25,32],"Our Bolognese is pretty rich, but you can still taste the tomato. Which red has enough tang for that and a bit of grip for the meat?","Chianti Classico brings the acidity for tomato and a firmer grip than Beaujolais. Its savory herbs suit the ragù.","The tomato in this Bolognese really comes through. Which style of red would stay fresh and still have a little grip for the beef?","A lively red with savory herbs brings enough acidity for the tomato and some tannin for the ragù. A very soft red can taste flat."],
 [16,[20,25,38,32],"I like a red that smells a bit like cedar. Which one would you open with the rack of lamb?","The Cabernet-led Haut-Médoc has a cedar note and the structure for roast lamb. The softer Merlot leans more toward plum and sweet spice.","I like a red with a little cedar when I have roast lamb. What style would you look for?","A structured red with a woodsy aroma can complement the roast. A lighter, fruitier red has less grip and less of that cedar character."],
 [18,[28,9,25,38],"With the chimichurri steak I’d like something plummy and full enough for all that garlic. What would you pick?","Mendoza Malbec has black plum and plenty of body. The lighter reds here could get lost beside the garlic and grilled beef.","The chimichurri has quite a kick of garlic. Which style of red has enough body for the steak and plenty of dark fruit?","A full red with deep plum fruit can stand up to the strong sauce. Delicate reds can lose their fruit beside the garlic."],
 [26,[8,5,11,15],"These lychees smell almost like flowers. Which white would bring out that perfume and give me a little sweetness?","The Alsace Gewürztraminer echoes the lychees with rose petals and lychee on the nose. A little sweetness helps it hold its own with the fruit.","I love the perfume of fresh lychees. What style would echo it with a bit of sweetness and a hint of spice?","An off-dry white with rose and spice notes brings out the fruit’s floral side. A rich, oaked white brings toast instead."]
]);
const finePairs=buildPairings(2,[
 [0,[1,2,13,7],"I usually order Meursault, but I want the brine in these oysters to come through. Can we stay with the same grape and lose the toast?","Chablis keeps the Chardonnay grape but trades the richer oak notes of this Meursault for lemon and green apple. The Sancerre is a different grape.","I want these Wellfleets to taste like the sea. Which style keeps the freshness of Chardonnay without buttery oak or grassy flavors?","A lean, lemony white gives the lift of citrus while leaving room for the brine. A richer white with toast draws attention to the barrel."],
 [1,[13,2,12,14],"I like the basil in the Caprese and my friend wants a dry white with a hint of gooseberry. What works with the tomato, too?","Sancerre has herbal and gooseberry notes plus enough acidity for the tomato. Our Pouilly-Fumé is also dry Sauvignon Blanc, with a more flinty, grapefruit finish.","Could we bring out the basil in the Caprese with something dry that tastes more of gooseberry than grapefruit?","A dry, herbal white echoes the basil and meets the acidity of tomato. Gooseberry points to the greener of the two citrus styles."],
 [2,[11,12,7,5],"We’re starting with smoked salmon. I’d like a little sweetness for the salt, with more lime and green apple than peach. What would you pour?","Both Rieslings are off-dry. The Mosel Kabinett has lime and green apple, while the Rheingau Spätlese leans toward peach and honey.","The salmon is rich and salty. I’d love a little sweetness to balance that, with tart apple instead of honey. Which style fits?","An off-dry, limey white with green apple gives both sweetness and acidity. The peachier alternative brings a riper honey note."],
 [3,[7,11,8,2],"I like the richness of pâté, but I’d love a little quince and honey with it. Which white would cut through the fat without tasting bone dry?","The demi-sec Chenin brings quince, honey and lively acidity. Our Riesling also has acidity and sweetness but goes more toward lime.","What would give me the effect of quince jam with this pâté without making the whole course feel heavy?","The quince note and slight sweetness echo fruit preserves. High acidity refreshes the palate after the rich pâté."],
 [4,[0,2,14,5],"The calamari’s fried, but I still want to taste the sea. What would give me that salty edge and freshen things up without any toast?","Albariño gives a saline finish and bright acidity. The Pouilly-Fumé also has freshness, but its distinctive note here is flint.","The calamari’s fried. Can we keep a little taste of the sea and cut through the batter without bringing in a smoky flavor?","Bright acidity lifts the fried coating and a saline finish brings out the squid. A flinty, smoky white gives a different impression."],
 [5,[13,5,8,1],"The dressing is sharp and the goat cheese is tangy. Can you find a dry white that keeps up with both and brings out the herbs?","Sancerre has the acidity to stand up to the dressing and the green aromas to pick up the herbs. Chablis has the acidity but leans more toward apple and lemon.","I like the sharp dressing on this goat cheese salad. What kind of white can stand up to that and echo the green herbs?","Brisk acidity holds up to the dressing. Green herb aromas tie the wine to the salad, while a rich oaked white emphasizes the cheese."],
 [6,[15,13,8,1],"I want a dry white with the shrimp cocktail. Which one has the tropical fruit and lime to hold its own against the sauce?","Our Marlborough Sauvignon Blanc has passion fruit, lime and lively acidity. Sancerre has the same grape but a more herbal, gooseberry character on this list.","The sauce on the shrimp cocktail is pretty bold. Is there a dry style with more tropical fruit than garden herbs?","A dry white with passion fruit and lime can hold its own against a punchy cocktail sauce. A grassier, gooseberry-led white is less tropical."],
 [7,[41,25,35,45],"Can we share a red with the bruschetta? I like tart cherry and my friend wants something savory to bring out the oregano. What works for both?","Chianti Classico combines sour cherry and oregano with the acidity tomato needs. Volnay has cherry too, but its second note is more floral and earthy.","I want a red that brings out the oregano in this bruschetta. Which style has a sour cherry edge for the tomatoes, too?","A savory, tart red matches the acidity of tomato and echoes the oregano. A silky cherry red can have more floral than herbal character."],
 [8,[8,7,11,9],"I’d like a little sweetness with the salty prosciutto. Which white would echo the melon and give us something floral and spicy, too?","Our Gewürztraminer offers rose, lychee and ginger with a touch of sweetness. The Chenin and Riesling also have sweetness but different aromas.","Which white could balance salty prosciutto and sweet melon with a little spice and a scent of roses?","A gently sweet, spicy white echoes the melon and offsets the salt. The rose aroma distinguishes it from apple or quince styles."],
 [9,[14,13,5,0],"I love the herbs in the mussel broth. Can we stay with a dry Loire white and get more grapefruit and flint than gooseberry?","Both Loire whites here are Sauvignon Blanc. Our Pouilly-Fumé leans toward grapefruit and flint, while Sancerre shows more gooseberry.","Could we pick a dry white for the mussels that brings a hint of smoke and grapefruit to the broth without any oak?","A flinty white gives a smoky impression without the vanilla or toast of a barrel. Grapefruit adds lift to the broth."],
 [10,[13,2,8,15],"I’d like to avoid oak with the goat cheese ravioli. Which white has fresh herbs and lemon more than tropical fruit?","Sancerre’s lemon and herb notes match the chèvre. Our Marlborough Sauvignon Blanc is just as lively but shows more passion fruit.","With the ravioli I’d like a dry white that picks up fresh herbs in the goat cheese. Could we avoid tropical fruit and toast?","A brisk herbal white suits the cheese and filling. The tropical white is fresh too, but its passion fruit stands out."],
 [11,[22,35,20,25],"I usually get a Left Bank red with ribeye. Could I keep the same lead grape but get more dark cherry and vanilla than cedar?","The Napa Cabernet has tannin for the marbling, plus dark cherry and vanilla. The Haut-Médoc has the same lead grape but leans toward cedar and pencil shavings.","I like firm reds with ribeye. What style would pair with the char and give me more ripe cherry and vanilla than cedar?","A full, tannic red with ripe fruit matches the marbling. Vanilla from oak complements the crust without the cedar note of the other firm red."],
 [12,[35,33,22,41],"The duck skin is rich, but the meat’s delicate. Which red gives me cherry and a little forest floor without much grip?","Volnay has enough acidity to balance duck fat, silky tannins and earthy cherry fruit. Barolo has cherry too, but more grip.","The skin on the duck is rich, but the meat’s delicate. Can I get a red that’s earthy with cherry fruit and very little grip?","A silky, earthy red leaves room for the meat. Its fresh cherry fruit balances the skin, while a more tannic red can dominate."],
 [13,[41,25,20,45],"I’d like a red with enough bite for the tomato in the Bolognese and some grip for the beef. Could we get a hint of oregano, too?","Chianti Classico brings the acidity and tannin the ragù calls for, with sour cherry and oregano. Beaujolais is fruity and lighter in tannin.","I usually go for big reds with beef. With this tomato ragù I’d like more tang and herbs, but still some grip. What style fits?","Look for a savory, high-acid red with some tannin. Acidity matches the tomato, and the grip suits the meat better than a very light red."],
 [14,[2,15,3,9],"We both like white Burgundy with lobster. Which one is as rich as the drawn butter, with more toasted nuts than ripe pear?","The house Meursault echoes the butter with cream and toasted nuts. The Pouilly-Fuissé is also oaked Chardonnay, with more pear and apple.","I’d like the wine to feel as rich as the drawn butter on the lobster. What style would do that and give me a hint of toasted nuts?","A creamy, nutty white can match the weight of the butter. A rounder apple-and-pear style offers toast but less of that creamy texture."],
 [15,[33,25,20,35],"The short ribs are so rich that I’m happy with a lot of tannin. Which red will cut through the sauce and still smell of roses and sour cherry?","Barolo brings firm tannin and high acidity for the braise, plus rose and sour cherry. Volnay is fragrant too, but much softer.","I’m happy with some grip alongside the braised short ribs. What style would give me a floral aroma and enough acidity for the sauce?","A red with high tannin, bright acidity and rose aromas balances the rich braise. A softer cherry red gives less grip."],
 [16,[20,25,29,45],"We’re torn between the two Bordeaux reds for the lamb. Which one is firmer, with more cedar than plum?","Our Haut-Médoc is Cabernet-led, with cedar, cassis and firm tannin for lamb. The Merlot-led Pomerol is softer and more plummy.","I’d like a red with the lamb that smells woodsy, almost like a cigar box. Which style has that aroma and firmer tannins than a plum-heavy red?","Look for cedar and firm tannin. That structure suits rich lamb, while the plummier red has a softer feel."],
 [17,[3,2,8,1],"I’d like a white that picks up the browned skin on the roast chicken. Can we get a little toast and ripe pear without going too creamy?","The Pouilly-Fuissé has both ripe pear and toast. Meursault is also oaked Chardonnay but tastes creamier and nuttier in this cellar.","I love the browned skin on the roast chicken. What kind of white brings out that flavor with a bit of pear but very little creaminess?","A rounded, pear-scented white with toast echoes the browned skin. The creamier alternative leans toward nuts."],
 [18,[28,25,45,20],"I like a bold red with chimichurri steak. Which one gives me dark plum and a hint of violets instead of chocolate and spice?","Mendoza Malbec has the weight for grilled steak and the plum and violet notes you like. The Shiraz leans more toward chocolate and sweet spice.","The steak has a lot of chimichurri. Which red would stand up to the garlic with dark fruit and a floral note instead of chocolate?","A deep, plummy red with violet has the weight for the steak and a floral lift. A spicy, chocolatey red takes the pairing in a richer direction."],
 [19,[12,11,22,45],"I love ripe peach more than tart apple. Which white would give me that flavor and tame the heat of this green curry?","Our off-dry Rheingau Spätlese balances the heat and echoes ripe peach. The Mosel Riesling also works with heat but shows more green apple.","Which white would soften the heat in the green curry and taste of ripe stone fruit rather than green apple?","A little sweetness softens chili heat and acidity balances coconut milk. A peach-scented style gives the ripe fruit requested."],
 [24,[12,1,7,15],"The peach salad’s sweet enough that my usual dry white tastes sharp. Is there something with honey and stone fruit that still feels fresh?","Our Rheingau Spätlese is off-dry with peach and honey, plus enough acidity to keep it fresh. The Vouvray also has honey but shows more quince.","The peach salad made my first sip of dry white taste sour. What style has a little sweetness and honey without losing that fresh peach flavor?","An off-dry white with peach and honey echoes the fruit. The quince style also has honey, but the stone fruit is the deciding detail."],
 [26,[8,7,11,1],"With the lychees, I’d like a little sweetness and the scent of roses. Which glass would bring out the fruit without adding a tart apple flavor?","The Alsace Gewürztraminer offers lychee, rose and ginger. The Vouvray and Riesling have sweetness, but both bring an apple note.","I love the perfume of lychees. Can we pair them with a white that has a little sweetness, a floral scent and a spicy finish?","A gently sweet white with rose and ginger mirrors the lychee perfume. Apple and quince styles bring less of that distinctive spice."]
]);
function tonightPairs(ids,food){
 if(s.floor?.regional&&regionalNight.current())return regionalNight.pairs(food);
 const menu=dinnerMenu().flat().map(d=>d[0]);
 const rows=(s.l>=2?finePairs:s.l?starPairs:matches).filter(r=>{
  const name=r.dish.split(' · ')[1];
  return menu.includes(name)&&(!food||food===name)
 });
 const stockedRows=rows.filter(r=>stocked(r,ids));
 if(stockedRows.length)return stockedRows;
 return rows.map(stylePair)
}
function stylePair(row){
 const options=row.needs.map(i=>styleDescriptions[i]);
 return {...row,...styleRequests.get(row.code),needs:[],options,a:options[0]}
}
// Keep completed journals as played and retain the meal and answer format
// when practicing or reopening a table from an earlier release.
function currentPair(saved,row){
 if(!row||row.dish!==saved.dish)return saved;
 if(saved.occasion==='vip')return celebrations.question(row,'vip');
 const activeRow=saved.a===row.a?row:stylePair(row);
 return saved.occasion?celebrations.question(activeRow,saved.occasion,saved.regular):activeRow
}
const practical=new Set([2,5,11,13,14,17,19,24,25,28,30,44,58,88,109,121,122,123,124,125,127,128,129,131,132,133,134,135,141,142,149,150,157,158,159,160,165,166,167].map(id=>'intro16-'+id));
function shiftLabel(){
 if(s.floor?.inspection&&inspectionNight.current())return 'Critic Inspection · '+inspectionNight.goal+'% goal';
 if(s.floor?.regional&&regionalNight.current())return regionalNight.current().name+' · Regional Wine Night';
 if(s.floor?.privateEvent&&privateEvent.current())return privateEvent.contract(s.floor.privateEvent).name+' · '+s.floor.privateEvent.covers+' guests';
 if(s.floor?.pairing&&pairingNight.current())return 'Wine Pairing Dinner · '+s.floor.pairing.length+' pairings';
 if(s.free)return [freeTopic(s.mode),s.free.difficulty,s.free.pairing?(s.easyNight===s.night&&s.tierPlan?.paired?'Pairing ✓':'1 pairing'):'No pairing'].join(' · ');
 return (s.mode==='Beyond wine'?'Beyond wine':shiftMix(s.l))+' · '+(s.easyNight===s.night&&s.tierPlan?.paired?'Pairing ✓':'Includes 1 pairing')
}
// Independent rotations keep a practice run from changing the next career draw.
const rotationFile=()=>s.free?'sommFreeRotation':'lastPourRotation';
const openingFile=()=>s.free?'sommFreeOpening':'lastIntroStart';
const byCode=new Map([...bank,...matches,...starPairs,...finePairs].map(r=>[r.code,r]));
const rotationKey=r=>r.dish?'meal-'+r.dish.split(' · ')[1]:r.code;
let exposure;
function rotation(){
 if(exposure)return exposure;
 try{
  const data=JSON.parse(localStorage[rotationFile()]||'null');
  if(data?.counts&&Array.isArray(data.recent))return exposure=data
 }catch{}
 const counts={},recent=[];
 function seed(code){
  const row=byCode.get(code);
  if(!row)return;
  counts[rotationKey(row)]=1;
  recent.push(code)
 }
 function importDecks(state){
  for(const [k,v] of Object.entries(state))if(/^(easy|medium|hard|study|advice)/.test(k)&&Array.isArray(v))v.forEach(seed)
 }
 if(!s.free)try{importDecks(JSON.parse(localStorage.lastPourFreeStudy||'{}'))}catch{}
 importDecks(s);
 for(const row of [...s.log].reverse())seed(row.code);
 s.history.forEach(seed);
 return exposure={counts,recent:recent.slice(-40)}
}
function remember(row){
 const data=rotation(),k=rotationKey(row);
 data.counts[k]=(data.counts[k]||0)+1;
 data.recent=[...data.recent,row.code].slice(-40);
 try{localStorage[rotationFile()]=JSON.stringify(data)}catch{}
}
function leastSeen(rows){
 const {counts}=rotation(),count=r=>counts[rotationKey(r)]||0;
 const n=Math.min(...rows.map(count));
 return rows.filter(r=>count(r)===n)
}
// Group by the fact being tested, across levels. Keep individual exposure
// counts so the next encounter can teach a different member of the group.
const families=new Map();
function group(...codes){for(const code of codes)families.set(code,codes[0])}
group('intro16-109','hard-266','hard-53','medium-253','medium-254','medium-255','medium-416','medium-417');
group('hard-195','medium-237','medium-238','medium-239','medium-240');
group('hard-56','medium-245');
group('hard-193','medium-243');
group('intro16-112','hard-90','hard-91','hard-93','medium-161','medium-162','medium-163','medium-164','medium-404');
group('hard-129','hard-130','hard-196','hard-227','medium-261','medium-262','medium-263','medium-264');
group('hard-197','medium-155','medium-275');
group('hard-27','medium-64','medium-65','medium-66','medium-67');
group('hard-101','hard-267','medium-402','medium-403');
group('medium-1','medium-2','medium-3');
group('hard-143','medium-41','medium-42');
group('hard-159','medium-337','medium-338');
group('medium-361','medium-362','medium-363','medium-453');
group('intro16-129','hard-149');
group('intro16-114','hard-17','hard-18','medium-22');
group('intro16-18','medium-376','medium-59');
group('intro16-26','hard-84','hard-wine-13','medium-422','medium-452');
group('intro16-5','hard-189','medium-34','medium-423','medium-458');
group('hard-251','medium-37','medium-371');
group('hard-238','hard-242','medium-97');
group('hard-246','hard-wine-6','medium-90');
group('hard-252','hard-wine-17','medium-209');
group('hard-239','hard-wine-16','hard-wine-9','medium-105','medium-426');
group('intro16-2','hard-wine-10','medium-424');
group('hard-237','hard-241','hard-66','hard-wine-11','hard-wine-14','medium-113','medium-428','medium-444');
group('intro16-80','hard-wine-15','medium-124','medium-429','medium-445');
group('hard-wine-3','medium-430','medium-89');
group('intro16-85','hard-wine-5','medium-142','medium-431');
group('hard-wine-8','medium-107','medium-433');
group('hard-146','hard-247','medium-434');
group('hard-wine-19','medium-186','medium-437');
group('medium-185','medium-212','medium-419','medium-425');
group('medium-420','medium-421','medium-436','medium-448','medium-449','medium-454');
group('hard-248','hard-35','medium-187','medium-432');
group('intro16-136','hard-165','medium-282');
group('intro16-161','intro16-7','medium-388');
group('intro16-104','intro16-73');
group('intro16-76','medium-166');
group('intro16-13','intro16-22','intro16-49','intro16-50','hard-140');
group('intro16-127','hard-154','hard-253','hard-258','medium-334','medium-335','medium-408');
group('intro16-158','intro16-3','hard-198');
group('intro16-121','intro16-122','intro16-165','intro16-19','hard-191','medium-400');
group('intro16-151','intro16-67','medium-441','medium-73','medium-77');
group('intro16-152','intro16-79');
group('intro16-153','intro16-84','hard-80','medium-141','medium-446');
group('intro16-154','intro16-69','hard-243','hard-wine-1','medium-443','medium-93');
group('intro16-155','medium-218');
group('intro16-156','intro16-77','medium-117');
group('intro16-135','intro16-157','medium-435');
group('intro16-159','intro16-6','medium-405');
group('intro16-10','intro16-160','intro16-163');
group('intro16-162','intro16-29');
group('intro16-1','intro16-164','intro16-57','intro16-9');
group('intro16-166','intro16-24');
group('intro16-167','intro16-17');
group('intro16-20','medium-451');
group('hard-wine-7','medium-439','medium-58');
group('hard-22','hard-23','medium-438','medium-69');
group('medium-442','medium-82');
group('intro16-105','medium-224','medium-447');
group('hard-170','medium-450');
group('medium-359','medium-455');
group('hard-1','hard-2','medium-456','medium-457');
group('intro16-53','hard-141','hard-244','medium-44','medium-459');
group('hard-208','hard-209','hard-211','hard-259','hard-260','hard-28');
group('hard-210','hard-261','hard-3');
group('hard-20','hard-206','hard-262','medium-62');
group('hard-176','hard-19','hard-263');
group('hard-202','hard-264','medium-63');
group('hard-217','hard-265');
group('hard-249','medium-99');
group('intro16-4','hard-250','medium-427');
group('intro16-128','hard-254');
group('intro16-32','medium-18');
group('intro16-38','medium-20');
group('hard-64','medium-129','medium-137','medium-138');
group('hard-226','medium-149');
group('medium-381','medium-413');
group('intro16-117','hard-124','hard-89');
group('intro16-139','medium-293');
group('hard-114','medium-21');
group('intro16-42','hard-113');
group('intro16-37','intro16-44','hard-199');
group('intro16-43','hard-98','medium-190');
group('hard-152','medium-35');
group('hard-36','medium-88');
group('hard-68','medium-125');
group('medium-242','medium-246');
group('hard-212','hard-213','hard-29');
group('intro16-126','intro16-28','hard-172','hard-240','hard-255','hard-256','medium-346','medium-347','medium-348','medium-410');
group('intro16-95','medium-196');
group('intro16-94','medium-193');
group('hard-118','medium-223');
group('intro16-110','medium-123');
group('intro16-148','medium-305','medium-312');
group('intro16-115','hard-132');
group('intro16-8','medium-326','medium-333');
group('intro16-123','intro16-15');
group('intro16-33','intro16-34','medium-13');
group('intro16-47','hard-186');
group('hard-168','hard-201');
group('medium-118','medium-122');
group('intro16-100','medium-216');
group('medium-38','medium-39');
group('hard-235','hard-236');
group('hard-88','medium-271');
group('hard-127','hard-128','hard-228','medium-265','medium-266','medium-267','medium-268','medium-269','medium-280');
group('hard-229','medium-270');
group('medium-169','medium-170','medium-171');
group('hard-73','medium-165');
group('hard-76','medium-143');
group('intro16-68','medium-87');
// New study sets may reference an existing question or share a new topic.
const family=r=>families.get(r.related||r.code)||r.related||r.code;
const sensoryCodes=new Set(['hard-146','hard-170','medium-106','medium-173','medium-185','medium-186','medium-187','medium-209','medium-212','medium-220','medium-229','medium-359','medium-37','medium-376','medium-419','medium-420','medium-421','medium-422','medium-423','medium-424','medium-425','medium-426','medium-427','medium-428','medium-429','medium-430','medium-431','medium-432','medium-433','medium-434','medium-435','medium-436','medium-437','medium-448','medium-449','medium-450','medium-452','medium-454','medium-455','medium-59','medium-90','medium-97','medium-99']);
function similarChoices(previous,row){
 if(previous.a===row.a)return true;
 let matches=0;
 for(const option of previous.options)if(row.options.includes(option)&&++matches===3)return true;
 return false
}
function drawQuestion(pool,used,last,seekTasting=false){
 const current=used.map(c=>byCode.get(c)).filter(Boolean);
 const covered=new Set(current.map(family));
 // Keep a newly released series from filling an entire shift for returning players.
 const series=new Set(current.map(r=>r.series).filter(Boolean));
 let eligible=pool.filter(r=>!covered.has(family(r))&&!series.has(r.series));
 if(seekTasting){
  const tasting=eligible.filter(r=>sensoryCodes.has(r.code));
  if(tasting.length)eligible=tasting
 }
 // A very narrow custom practice list can run out of independent topics.
 if(!eligible.length&&s.free){
  eligible=pool.filter(r=>!used.includes(r.code));
  if(!eligible.length)eligible=pool
 }
 let options=leastSeen(eligible);
 const recent=rotation().recent.map(c=>byCode.get(c)).filter(Boolean);
 function prefer(test){const subset=options.filter(test);if(subset.length)options=subset}
 if(!s.done)prefer(r=>r.code!==last);
 if(options.length&&options.every(r=>r.drink)){
  // Vary the beverage on focused shifts while retaining least-seen priority.
  const served=current.filter(r=>r.drink);
  prefer(r=>r.drink!==served.at(-1)?.drink);
  const count=r=>served.filter(t=>t.drink===r.drink).length;
  const fewest=Math.min(...options.map(count));
  prefer(r=>count(r)===fewest)
 }
 // Space related angles across shifts as long as the pool allows.
 const priorFamilies=new Set(recent.slice(-10).map(family));
 prefer(r=>!priorFamilies.has(family(r)));
 for(const n of [3,12,40])prefer(r=>!recent.includes(r,-n));
 for(const rows of [current,recent.slice(-6)]){
  prefer(r=>!rows.some(o=>similarChoices(o,r)));
  prefer(r=>!rows.some(o=>o.name===r.name))
 }
 return pick(options)
}
function speakerPlate(p){return p?.plates?.[p.speaker??0]}
// The kitchen is authoritative. A booking or a saved prompt can predate a
// menu change. Never infer the diner's plate from the question itself.
function servedRequest(item,p){
 if(!item.dish)return item;
 const plate=speakerPlate(p),menu=dinnerMenu();
 const course=p?.course??menu.findIndex(row=>row.some(([name])=>name===plate));
 const delivered=p?.delivered==null||p.delivered>(p.speaker??0);
 if(!p?.inTransit&&delivered&&plate&&menu[course]?.some(([name])=>name===plate)){
  if(item.dish.split(' · ')[1]===plate)return item;
  // A split order may have had a different speaker in an older save.
  const replacement=s.floor?.pairing
   ?s.floor.pairing.filter(v=>v.course===course).map(v=>pairingNight.rows.get(v.code)||byCode.get(v.code))
     .find(row=>row?.dish.split(' · ')[1]===plate)
   :tonightPairs(s.ids,plate)[0];
  if(replacement){
   const guest=celebrations.activeParty(p);
   return guest?celebrations.question(replacement,guest.kind,guest.regular):replacement
  }
 }
 // No matching plate. Keep the guest and clock, and ask about a drink.
 const pool=questionPool(item.tier);
 return drawQuestion(pool,s.asked||[])||pick(pool)
}
// Reserve a pairing at call time so only that party needs to keep its dish.
function reservePairing(p){
 if(s.floor?.pairing)return;
 if(s.free&&!s.free.pairing||bottleCalls.active(p))return;
 shiftTiers();
 const plan=s.tierPlan;
 plan.pairSlot??=s.floor?.tasting||s.floor?.privateEvent||s.floor?.regional?0:pick([1,2,3]);
 if(pairedTonight()||s.floor.parties.some(other=>other.pairHold))return;
 if(celebrations.owesPair()){
  // The occasion is assigned to a guest, never to the order of taps.
  if((celebrations.activeParty(p)||eveningReview.first(p))&&!p.inTransit&&speakerPlate(p)===p.requestDish)p.pairHold=true;
  return
 }
 const earlier=s.done+calls.length+Number(!!s.pending&&!s.pending.choice);
 if(earlier<plan.pairSlot&&s.done<=s.served)return;
 if(!p.inTransit&&p.plates&&tonightPairs(s.ids,speakerPlate(p)).length)p.pairHold=true
}
const modes=['Mixed','Beyond wine','Recommendations','Wine knowledge'];
function studyLevelAllowed(row,level=s.l){return !row.certified||level===3}
function isRecommendation(row){
 return !!(row.dish||row.advice||(row.tier?['Table service','Tasting','Choosing a bottle','Bottle sizes'].includes(row.name):practical.has(row.code)))
}
// Eligibility is stable for a given room, cellar and mode. Keep only the
// current selection. Rotation, pairing, recent topics and draws stay live.
const questionsByTier=bands.map(()=>[]);
for(const row of bank)questionsByTier[row.tier].push(row);
let eligiblePools;
function questionPool(tier,ids=s.ids,filter=s.mode,level=s.l){
 const key=level+'|'+filter+'|'+ids.join(',');
 if(eligiblePools?.key!==key)eligiblePools={key,rows:[]};
 return eligiblePools.rows[tier]??=(questionsByTier[tier]||[]).filter(row=>{
   if(!studyLevelAllowed(row,level)||!stocked(row,ids))return false;
   if(filter==='Wine')return !row.drink;
   if(filter==='Beyond wine')return !!row.drink;
   if(filter==='Wine knowledge')return !row.drink&&row.name!=='Choosing a bottle'&&!row.needs.length;
   if(filter==='Recommendations')return isRecommendation(row);
   return true
 });
}
// Count requests separately from pairings so delayed food service cannot take
// the beverage slot. In five dinners the 6-, 8- and 10-request rooms get
// 3, 4 and 5 beverage requests respectively. Store the draw across reloads.
function mixedPool(pool,plan,used){
 const size=plan.order.length;
 // A reserved service call replaces an ordinary question. Keep the beverage slot
 // within the remaining non-pairing requests, even when the check comes last.
 const slots=size-Number(!s.free||s.free.pairing)-Number(!!bottleCalls.ticket())-(s.floor?.inspection?2:0);
 plan.drinkAt??=((s.night-1)*3%5<size/2?Math.floor(Math.random()*slots):-1);
 const asked=used.map(c=>byCode.get(c)).filter(row=>row&&!row.dish);
 const wantDrink=asked.length===plan.drinkAt&&!asked.some(r=>r.drink);
 return pool.filter(r=>!!r.drink===wantDrink)
}
// A saved shift can contain a complete copy of a question from an older bank.
// Preserve the live table, its timer and the planned tier when replacing it.
function refreshQuestionTiers(){
 for(const entry of s.log){
  const row=byCode.get(entry.code);
  if(row){entry.tier=row.tier;entry.name=row.name;entry.certified=!!row.certified}
 }
 const old=s.pending;
 if(!old||old.inspectionCheck||old.pourOnly)return;
 // These events keep a separate question catalog. Preserve the button
 // order for copy edits. A replacement lesson needs its current answers.
 if(old.regional||bottleCalls.type(old)&&starredService()){
  if(old.choice||old.dish)return;
  const current=old.regional?(regionalNight.rows.get(old.code)||byCode.get(old.code)):bottleCalls.active();
  if(current&&current.code===old.code){
   for(const key of ['q','why','voice','check','prompt','reply'])if(key in current)old[key]=current[key]
   if(old.a!==current.a||!current.options.every(option=>old.options.includes(option))){
    old.a=current.a;old.options=mix(current.options)
   }
  }
  return
 }
 const row=byCode.get(old.code);
 if(old.choice){
  if(row){old.tier=row.tier;old.name=row.name;old.certified=!!row.certified}
  return
 }
 let replacement=row;
 if(!old.dish&&(!row||row.tier!==old.tier||!studyLevelAllowed(row)||!stocked(row,s.ids))){
  const used=(s.asked||[]).filter(code=>code!==old.code);
  const pool=questionPool(old.tier);
  replacement=drawQuestion(s.mode==='Mixed'?pool.filter(r=>!!r.drink===!!row?.drink):pool,used);
  s.asked=[...used.filter(code=>code!==old.code),replacement.code];
  s.history=[...s.history,replacement.code].slice(-15);
  remember(replacement)
 }
 if(!replacement)return;
 if(old.dish){
  replacement=currentPair(old,row);
  if(replacement===row&&!stocked(row,s.ids))replacement=stylePair(row);
 }
 if(replacement.q===old.q&&replacement.a===old.a&&replacement.options.every(v=>old.options.includes(v))){
  old.why=replacement.why;
  old.name=replacement.name;
  // A missing flag already means Intro. Keep a saved answer intact on resume.
  if(!!old.certified!==!!replacement.certified)old.certified=!!replacement.certified;
  old.drink=replacement.drink;
  return
 }
 s.pending={...old,...replacement,drink:replacement.drink,supplement:replacement.supplement,certified:!!replacement.certified,options:mix(replacement.options)};
 save()
}
function question(party){
 if(s.easyNight!==s.night){s.easyNight=s.night;s.asked=[]}
 // A question left at a table already used a slot in this shift's mix.
 // Early flight visits are pours only and never use a question slot.
 const held=s.floor?.parties?.filter(p=>p.heldQuestion&&!p.heldQuestion.pourOnly)||[];
 const slot=s.done+held.length;
 if(s.floor?.pairing&&pairingNight.current())return presentQuestion(servedRequest(pairingNight.item(party),party),slot);
 const used=s.asked,order=shiftTiers(),plan=s.tierPlan;
 let last;
 try{last=localStorage[openingFile()]}catch{}
 // When guests are helped out of order, a reserved table may be the last
 // one reached. Transfer the hold only to a matching plate already served.
 const allowPair=!s.free||s.free.pairing;
 const bottle=bottleCalls.active(party);
 if(!bottle&&allowPair&&!plan.paired&&!party.pairHold&&!celebrations.owesPair()&&(slot>=plan.pairSlot||s.done>s.served)
    &&!party.inTransit&&party.plates&&tonightPairs(s.ids,speakerPlate(party)).length){
  for(const other of s.floor.parties)other.pairHold=false;
  party.pairHold=true
 }
 const due=!bottle&&allowPair&&!plan.paired&&party.pairHold;
 const pairingTier=s.free?order[slot]:Math.min(s.l,2);
 // Bottle calls and pairings share the room's target tier. Leave room
 // for both if the player deliberately serves these two tables last.
 const holds=Number(allowPair&&!plan.paired)+Number(!!bottleCalls.active()&&!held.some(p=>bottleCalls.type(p.heldQuestion)));
 if(due||bottle){
  const j=order.indexOf(pairingTier,slot);
  if(j>=0)[order[slot],order[j]]=[order[j],order[slot]]
 }else if(holds&&order[slot]===pairingTier&&order.slice(slot).filter(v=>v===pairingTier).length<=holds){
  const j=order.findIndex((v,i)=>i>slot&&v!==pairingTier);
  if(j>=0)[order[slot],order[j]]=[order[j],order[slot]]
 }
 const tier=order[slot];
 let item;
 if(bottle)item=bottle;
 else if(due){
  const pairs=tonightPairs(s.ids,speakerPlate(party));
  item=pick(pairs.filter(r=>!s.history.includes(r.code)&&(slot||r.code!==last)))||pick(pairs);
  const occasion=celebrations.activeParty(party);
  if(occasion)item=celebrations.question(item,occasion.kind,occasion.regular);
  plan.paired=true
 }else if(s.floor?.regional&&regionalNight.current())item=regionalNight.question(tier,used);
 else if(s.floor?.inspection)item=inspectionNight.request(tier,party);
 if(!item){
  let pool=questionPool(tier);
  if(!s.mode||s.mode==='Mixed')pool=mixedPool(pool,plan,used);
  if(s.free&&s.ids.length<52){
   const focused=pool.filter(r=>!r.wineIds?.length||r.wineIds.some(id=>s.ids.includes(id)));
   if(focused.length)pool=focused
  }
  // Randomly reserve one of the remaining non-pairing Medium slots.
  // Recount after a missed call so a missed slot can still be made up.
  const remaining=order.slice(slot).filter(v=>v===1).length-(pairingTier===1?holds:0);
  const seek=tier===1&&!used.some(code=>sensoryCodes.has(code))&&Math.random()<1/remaining;
  if(eveningReview.second(party))item=drawQuestion(pool.filter(eveningReview.service),used,last);
  item??=drawQuestion(pool,used,last,seek)
 }
 return presentQuestion(servedRequest(item,party),slot)
}
function presentQuestion(item,slot=s.done){
 remember(item);
 if(!slot)try{localStorage[openingFile()]=item.code}catch{}
 s.asked.push(item.code);s.history=[...s.history,item.code].slice(-15);
 return {...item,options:mix(item.options),intro16:true}
}
