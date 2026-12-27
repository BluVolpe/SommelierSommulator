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
// Numeric seeds preserve which menus each room rotates. Live wine keys come from platePairs.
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
// Legacy cellar numbers set menu availability only. The answer always comes from platePairs.
function dinnerMenu(n=s.night,l=s.l){
if(l===0)return bistroMenu(n);
if(n===s.night&&l===s.l&&s.floor?.regional&&regionalNight.current())return regionalNight.menu();
if(n===s.night&&l===s.l&&s.floor?.tasting&&tastingNight.current())return tastingNight.menu();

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
 if(s.free)return 'FREE PLAY '+shift+' · '+(s.free.difficulty||'Mixed').toUpperCase();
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
 for(const note of phoneBank.house){
  if(!byName.has(note.label))add(note.family,note.section,'white',note.label+'|'+note.note)
 }
 return {sections,items,byName}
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

 const reply=o=>o.good?'That helps, thanks!':'I had something different in mind.';
 function remember(book,report,item){
  if(!report.level||report.critic||!item?.good||item.expired)return;
  const look=item.guest?.look,wine=item.wineIds?.find(i=>bottles[i]);
  if(!names[look])return;
  const previous=book[look];
  if(!item.regular&&(previous?.returned||previous?.wins))return;
  const wins=item.regular?item.regular.wins+1:0;
  book[look]={look,wine,level:report.level,night:report.night,wins,returned:!!item.regular}
 }

 function restore(state,b){b.regulars??={}}
 function eligible(){return starredService()?Object.values(s.record?.regulars||{}).filter(g=>g.night<s.night&&g.level>0&&names[g.look]):[]}
 function close(b,r){
  if(!starredService()||r.critic)return;
  const c=s.floor?.celebration;
  const item=s.log.find(o=>o.night===r.night&&(!c||o.table===c.table));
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
  const result=r.occasion?n+' happy return'+(n===1?'':'s'):r.missedOccasion?.expired?'Missed visit':'Visit missed';
  const memory='First met at '+levels[g.level];
  return '<div class="guestMemory">'+celebrations.badge('regular')+'<div><b>'+name(g)+' · '+result+'</b><span>'+memory+'</span></div></div>'
 }
 function profile(b){
  if(!starredService())return '';
  const guests=Object.values(b.regulars||{}).filter(g=>g.returned).sort((a,b)=>b.wins-a.wins||b.night-a.night);
  if(!guests.length)return '';
  return '<details><summary>Regulars · '+guests.length+'</summary>'+
    guests.map(g=>'<div class="guestMemory">'+celebrations.badge('regular')+'<div><b>'+name(g)+' · '+g.wins+' happy return'+(g.wins===1?'':'s')+'</b><span>'+levels[g.level]+' · Shift '+g.night+'</span></div><strong>+'+cash(tip(g.wins))+'</strong></div>').join('')+
    '<p>The same diner can visit on a later shift. The amount shown is their extra tip if you get the next one right.</p></details>'
 }

 return {name,tip,reply,restore,eligible,close,note,profile,bottleName:id=>bottles[id]}
})();
const guestRecovery={satisfaction:0};
// Receipts from past dinners remain readable. Only catalog IDs enter a new shift.
const bottleCalls={type:()=>null,ticket:()=>null,active:()=>null,finish(){},close(){},receipt:()=>'',label:k=>k};
const starredService=(state=s)=>!state.free&&state.l>=1&&state.l<=3;

function restoreGuestRules(){if(!modes.includes(s.mode)&&s.mode!=='Wine')s.mode='Mixed'}
const celebrations=(()=>{
 const types={
  birthday:{label:'Birthday',topic:'Birthday',line:'It’s a birthday dinner!',double:true},
  anniversary:{label:'Anniversary',topic:'Anniversary',line:'It’s their anniversary!',double:true},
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
  // One draw per new shift. 40% announced, 10% undercover
  // Half the shifts have neither a critic nor an announced special guest.
  const roll=Math.random();
  if(roll>=.7)return;
  if(roll>=.4)return eveningReview.reserve(f,roll<.5);
  const guests=guestBook.eligible();
  const firstTimers=kinds.filter(k=>k!=='regular');
  let kind=pick(guests.length?kinds:firstTimers);
  const choices=f.arrivals.filter(v=>v.willAsk).slice(0,4);
  if(!choices.length)return;
  const pairs=choices.filter(v=>tables[v.i].chairs.length===2);
  const slot=pick(kind==='anniversary'&&pairs.length?pairs:choices);

  f.celebration={kind,table:slot.i+1,notice:6,...(kind==='regular'?{regular:{...pick(guests)}}:{})}
 }
 function reservation(p){
  const c=s.floor?.celebration;
  return c&&p?.i+1===c.table&&starredService()?c:null
 }
 function activeParty(p){
  const c=reservation(p);
  return c&&!c.closed?c:null
 }
 function dress(p,look){
  const c=reservation(p);
  if(!c)return;
  const seat=p.looks.indexOf(look);
  if(seat===c.seat||c.kind==='anniversary'&&seat===((c.seat+p.looks.length/2)%p.looks.length))return c.kind
 }

 function reply(o){return guestBook.reply(o)}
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
 return {kinds,plan,label,topic,reward,feedback,receipt,reservation,activeParty,dress,reply,badge,announce,clearNotice}
})();

const eveningReview=(()=>{
 function reserve(f,critic){
  const slots=f.arrivals.filter(a=>a.willAsk);
  if(slots.length<3)return;
  const guest=pick(slots.slice(0,Math.min(4,slots.length-2)));
  slots.at(-2).willAsk=false;f.followUps++;
  f.visit={table:guest.i+1,critic}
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

 const service=row=>row.advice;
 const names=['G. Bell','J. Moreau','A. Chen','L. Brooks','R. Laurent','M. Rossi','S. Park','C. Ellis'];

 function column(v,first,second,stars){
  return {headline:stars>=4?'A thoughtful wine service':'Room for improvement',
   copy:(first?.good?'My first question was handled well. ':'I needed more help with my first question. ')+(second?.good?'The follow-up was clear.':'I left with a few doubts.'),
   author:names[(v.look||0)%names.length]}
 }
 function grade(perfect){
  const v=s.floor?.visit;
  if(!v?.critic||!starredService()||s.floor.celebration)return;
  const entries=s.log.filter(o=>o.night===s.night&&o.table===v.table);
  const pair=entries.find(o=>o.code===v.code);
  const next=entries.find(o=>o.code!==v.code);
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
   '<div class="pressCheck">'+field('First question',c.pairing,c.pairing==='Correct')+field('Follow-up',c.follow,c.follow==='Correct')+field('Satisfaction',report.sat+'%',report.sat>=80)+'</div>'+
   '<div class="pressNote'+(c.cash?' pressPrize':'')+'">'+note+'</div></article>'
 }
 return {reserve,first,second,finishFirst,service,grade,rating,frontPage}
})();
/* guests.js */
const bands=['Easy','Medium','Hard'];

// Resolve the schedule against actual eligibility. 3J.2 has no Hard rows
// eligible at Maison Lumière. Do not leak Le Ciel or study-only material.
const progression=phoneBank.plan.map((plan,room)=>plan.replace(/2/g,()=>phoneBank.rows.some(r=>!r.context&&r.tier===2&&r.rooms.includes(room))?'2':'1'));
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

const poolFor=route=>phoneBank.rows.filter(r=>(r.context||'Restaurant')===route);
const bank=poolFor('Restaurant'),studyBank=[...bank,...poolFor('Academy & Flashcards')];
const byCode=new Map(bank.map(r=>[r.code,r]));
const catalogById=new Map(phoneBank.rows.map(r=>[r.code,r]));
const keyFor=id=>phoneBank.aliases[id]||id;
const modes=['Mixed','Recommendations','Wine knowledge'];
const isRecommendation=r=>!!r.advice;
const studyLevelAllowed=(r,level=s.l)=>!!r&&(!r.certified||level===3);
const speakerPlate=p=>p?.plates?.[p.speaker??0];
const pairingReason=o=>o.why;
function shiftLabel(){
 const base=s.free?[freeTopic(s.mode),s.free.difficulty].join(' · '):shiftMix(s.l);
 return base+(pairingsEnabled()?(s.floor?.pairCode?' · Pairing ✓':' · 1 pairing'):'')
}

// A pairing is a live service decision. Never put it in a general draw or a study deck.
const mealsByPlate=new Map(phoneBank.rules.platePairs.map(row=>[row.plate,row]));
const mealsByCode=new Map(phoneBank.rules.platePairs.map(row=>[row.code,row]));
const pairingsEnabled=()=>!s.free||s.free.pairing===true;
function atPlate(p,tier){
 if(!p||p.inTransit||p.phase!=='asking'||!Number.isInteger(p.course))return;
 const seat=p.speaker??0;
 if(!p.people?.[seat]||!(p.delivered>seat)||p.delivered!==p.plates?.length)return;
 const plate=speakerPlate(p),spec=mealsByPlate.get(plate);
 if(!spec||!dinnerMenu()[p.course]?.some(([name])=>name===plate))return;
 const courseLabel=tastingNight.current()?'Course '+(p.course+1):courses[p.course];
 const inStock=spec.wines.every((id,i)=>typeof id==='number'
   ?s.ids.includes(id)||regionalNight.bottles().includes(id):houseList.byName.has(spec.options[i]));
 const simple=tier===0&&spec.grapes&&inStock;
 const styles=!inStock||(!simple&&!tier);
 const options=simple?spec.grapes:styles?spec.styles:spec.options;
 const suggestion=styles?'':spec.options[0]+' · ';
 return {name:'Food pairing',code:spec.code,dish:courseLabel+' · '+plate,plate,courseLabel,
  course:p.course,speaker:seat,pairing:true,advice:true,glass:spec.glass,tier,options,
  q:spec.q,a:options[0],why:suggestion+spec.why,needs:[],serviceStyle:styles}
}
function sameMeal(o,p){
 return !!o?.dish&&!!p&&!p.inTransit&&p.delivered===p.plates?.length&&p.delivered>(p.speaker??0)&&
   o.course===p.course&&o.speaker===(p.speaker??0)&&o.plate===speakerPlate(p)&&
   mealsByCode.get(o.code)?.plate===o.plate&&dinnerMenu()[p.course]?.some(([n])=>n===o.plate)
}
function servedRequest(o,p){
 if(!o?.dish||sameMeal(o,p))return o;
 // Stale, interrupted service can never claim a different seat's plate.
 const replacement=atPlate(p,o.tier);
 if(replacement){s.floor.pairCode=replacement.code;return replacement}
 const pool=questionPool(o.tier,s.ids,'Mixed');
 return drawQuestion(pool,s.asked)||pick(pool)
}
function mealForSlot(p,slot,order,featured){
 const f=s.floor;
 if(!f||!pairingsEnabled()||f.pairCode||s.asked.some(id=>mealsByCode.has(id)))return;
 // Preserve the third pour, the local minimum and Le Ciel's seven Hard requests.
 const target=s.free?order[slot]:(!s.l||s.l===1&&f.regional?0:1);
 const j=order.indexOf(target,slot);
 if(j<0)return;
 const last=order.lastIndexOf(target)===slot;
 f.mealAt??=pick([1,2,3].filter(n=>n<order.length))??0;
 const due=slot>=f.mealAt||last||s.done>s.served;
 if(!featured&&due){
  const item=atPlate(p,target);
  if(item){
   [order[slot],order[j]]=[order[j],order[slot]];
   f.pairCode=item.code;
   return item
  }
 }
 if(!s.free&&last&&!featured){
  const alt=order.findIndex((v,i)=>i>slot&&v!==target);
  if(alt>=0)[order[slot],order[alt]]=[order[alt],order[slot]]
 }
}

function stocked(row,ids){
 return (!row.houseWine||houseList.byName.has(row.houseWine))&&
  (!row.shared||row.shared.every(name=>houseList.byName.has(name)))&&row.needs.every(id=>ids.includes(id))
}
const rotationFile=()=>s.free?'sommFreeRotation':'lastPourRotation';
const openingFile=()=>s.free?'sommFreeOpening':'lastIntroStart';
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

const separated=new Map();
for(const set of phoneBank.groups)for(const id of set){
 if(!separated.has(id))separated.set(id,new Set());
 for(const other of set)separated.get(id).add(other)
}
const family=r=>r.related||r.code;
const relatedTo=(a,b)=>a&&b&&(family(a)===family(b)||separated.get(a.code)?.has(b.code));
function similarChoices(previous,row){
 if(previous.a===row.a)return true;
 let matches=0;
 for(const option of previous.options)if(row.options.includes(option)&&++matches===3)return true;
 return false
}

function drawQuestion(pool,used=[],last,seekTasting=false){
 const current=used.map(k=>byCode.get(k)).filter(Boolean);
 let options=pool.filter(r=>!used.includes(r.code));
 if(!options.length)return;
 const recent=rotation().recent.slice(-30).map(k=>byCode.get(k)).filter(Boolean);
 function prefer(test){const subset=options.filter(test);if(subset.length)options=subset}
 prefer(r=>!relatedTo(r,current.at(-1)));
 prefer(r=>!current.some(c=>relatedTo(c,r)));
 prefer(r=>!current.some(c=>similarChoices(c,r)));
 prefer(r=>!current.some(c=>c.series===r.series));
 if(seekTasting)prefer(r=>r.sensory);
 if(!s.done)prefer(r=>r.code!==last);
 prefer(r=>!recent.includes(r));
 options=leastSeen(options);
 prefer(r=>!recent.slice(-6).some(c=>relatedTo(c,r)));
 return pick(options)
}
const questionsByTier=bands.map((_,i)=>bank.filter(r=>r.tier===i));
let eligiblePools;
function questionPool(tier,ids=s.ids,filter=s.mode,level=s.l){
 const key=[level,filter,!!s.free,ids.join(',')].join('|');
 if(eligiblePools?.key!==key)eligiblePools={key,rows:[]};
 return eligiblePools.rows[tier]??=questionsByTier[tier].filter(r=>{
  if(!s.free&&!r.rooms.includes(level)||!stocked(r,ids))return false;
  if(filter==='Recommendations')return !!r.advice;
  if(filter==='Wine knowledge')return !r.advice;
  if(filter==='Sensory')return !!r.sensory;
  return true
 })
}
function refreshQuestionTiers(){
 if(s.bankEdition===phoneBank.version)return;
 delete s.tierPlan;
 // Carry balances, earned rewards and completed answers forward. Stale choices
 // must never become an answer to a different question after a bank update.
 const lookup=o=>o?.dish&&mealsByCode.has(o.code)&&mealsByCode.get(o.code).plate===o.plate?o:catalogById.get(keyFor(o?.code));
 const same=o=>{const r=lookup(o);return !!r&&r.q===o.q&&r.a===o.a&&r.options.every(a=>o.options?.includes(a))};
 const refresh=o=>({...o,...lookup(o),options:o.options});
 s.log=(s.log||[]).filter(same).map(refresh);
 s.history=(s.history||[]).map(keyFor).filter(k=>byCode.has(k));
 s.asked=(s.asked||[]).map(keyFor).filter(k=>byCode.has(k));
 if(s.floor?.pairing||(!s.bankEdition&&(s.floor?.privateEvent||s.floor?.tableside||s.floor?.regional))||
    (s.floor?.tasting&&!s.bankEdition)){
  delete s.floor;delete s.position;s.pending=null;
  if(s.briefing==='menu')s.briefing=null
 }
 if(s.floor){
  // Keep an in-progress night. Replace only unfinished bonus prompts from earlier editions.
  const steps=s.floor.privateEvent?.steps||s.floor.tableside;
  if(steps){
   const old=s.floor.extraRows||[],used=[...s.asked,...old];
   steps.forEach((v,i)=>{
    const ids=s.floor.privateEvent?phoneBank.rules.host[i][1]:phoneBank.rules.tableside;
    if(v.closed||v.choice!=null||v.result||ids.includes(v.id))return;
    const pool=ids.map(k=>byCode.get(k)).filter(r=>r?.rooms.includes(s.l));
    const replacement=drawQuestion(pool,used)||drawQuestion(pool,steps.map(t=>t.id));
    if(replacement){v.id=replacement.code;v.tries=[];v.order=mix([0,1,2,3]);used.push(v.id)}
   });
   s.floor.extraRows=steps.map(t=>t.id)
  }
  for(const key of ['fault','recovery','bottleService'])delete s.floor[key];
  for(const p of s.floor.parties||[]){
   p.pairHold=false;
   if(p.heldQuestion){
    if(same(p.heldQuestion))p.heldQuestion=refresh(p.heldQuestion);
    else delete p.heldQuestion
   }
  }
 }
 if(s.pending&&!s.pending.pourOnly){
  const old=s.pending;
  if(same(old))s.pending=refresh(old);
  else if(old.choice)s.pending=null;
  else{
   const p=s.floor?.parties.find(x=>x.i+1===old.table);
   s.pending={...question(p),table:old.table,left:old.left,guest:old.guest,tierSlotFixed:true}
  }
 }
 s.bankEdition=phoneBank.version
}
function question(party){
 if(s.easyNight!==s.night){s.easyNight=s.night;s.asked=[]}
 const used=[...(s.asked??[]),...(s.floor?.extraRows||[])],held=s.floor?.parties?.filter(p=>p.heldQuestion&&!p.heldQuestion.pourOnly)||[];
 const slot=s.done+held.length,order=shiftTiers();
 const flight=tastingNight.current(),featured=s.l===1&&!s.free&&tastingNight.featured(party)&&flight.steps.slice(0,2).every(t=>t.closed&&t.result==='served')&&party.course===flight.steps[2].course;
 // Reserve an Easy slot for the featured diner. The final pour is completed before the question is shown.
 if(s.l===1&&flight&&!used.includes('HT-E13')){
  const swap=(i)=>{if(i>=0)[order[slot],order[i]]=[order[i],order[slot]]};
  if(featured)swap(order.indexOf(0,slot));
  else if(order[slot]===0&&!order.slice(slot+1).includes(0))swap(order.indexOf(1,slot))
 }
 // A tasting host already has a scheduled wine for the course.
 const meal=mealForSlot(party,slot,order,tastingNight.featured(party));
 let tier=order[slot]??Number(schedule()[0]),item=meal;
 if(featured&&!used.includes('HT-E13'))item=catalogById.get('HT-E13');
 const region=regionalNight.current(),discovery=s.floor?.discovery;
 // An event affects this draw only. Keep the saved Career preference intact.
 let pool=questionPool(tier,s.ids,discovery?'Recommendations':region?'Mixed':s.mode);
 if(!discovery&&!pool.some(r=>!used.includes(r.code)))pool=questionPool(tier,s.ids,'Mixed');
 if(region){
  const local=pool.filter(r=>r.places?.includes(region.name)&&!used.includes(r.code));
  if(local.length)pool=local
 }
 if(!region&&!s.free&&s.l===2&&slot%3===1){
  const comparison=pool.filter(r=>!used.includes(r.code)&&r.places?.length>1);
  if(comparison.length)pool=comparison
 }
 if(s.free&&s.ids.length<52){
  const focused=pool.filter(r=>!used.includes(r.code)&&r.wineIds?.some(i=>s.ids.includes(i)));
  if(focused.length)pool=focused
 }
 let last;try{last=localStorage[openingFile()]}catch{}
 item??=drawQuestion(pool,used,last,tier===1&&!used.some(id=>byCode.get(id)?.sensory)&&Math.random()<.5);
 if(!item)throw Error('Empty service pool for '+[tier,s.l,s.mode]);
 if(region&&item.places?.includes(region.name))item={...item,regional:region.name};
 const occasion=celebrations.activeParty(party),critic=eveningReview.first(party);
 if(occasion){occasion.code=item.code;item={...item,occasion:occasion.kind,regular:occasion.regular}}
 if(critic)critic.code=item.code;
 const check=!item.dish&&inspectionNight.request(tier,party);
 if(check)item={...item,inspectionCheck:check,title:item.name,praise:item.why};
 return presentQuestion(item,slot)
}
function presentQuestion(item,slot=s.done){
 remember(item);
 if(!slot)try{localStorage[openingFile()]=item.code}catch{}
 s.asked.push(item.code);s.history=[...s.history,item.code].slice(-15);
 return {...item,options:mix(item.options),intro16:true}
}

function extraRequests(f,host=false){
 f.extraRows=[];
 return [0,1,2].map(i=>{
  const ids=host?phoneBank.rules.host[i][1]:phoneBank.rules.tableside;
  // Service bonuses are extra decisions, separate from the scored shift mix.
  const available=ids.map(id=>byCode.get(id)).filter(r=>r&&r.rooms.includes(s.l)&&stocked(r,s.ids)&&!f.extraRows.includes(r.code));
  const level=s.l===1&&i===0?0:1,preferred=available.filter(r=>r.tier===level);
  const row=drawQuestion(preferred.length?preferred:available,f.extraRows);
  if(!row)throw Error('Missing service decision '+[s.l,host,i]);
  f.extraRows.push(row.code);remember(row);
  return {id:row.code,order:mix([0,1,2,3])}
 })
}
function listNotes(o){
 const data=catalogById.get(o.code);if(!data)return '';
 const card=data.preferenceCard||data.chardonnayCard||data.sauvignonCard;
 const items=card?.items||data.grid||data.textureNotes||data.fruitNotes;
 if(!items)return '';
 return '<details class="bankNotes"><summary>'+subjectLabel(card?.title||'House tasting notes')+'</summary>'+
  items.map(x=>'<p><b>'+subjectLabel(x.wine)+'</b><br>'+Object.entries(x.fields||{Nose:x.nose,Palate:x.palate}).map(([k,v])=>subjectLabel(k)+' · '+subjectLabel(String(v))).join('<br>')+'</p>').join('')+'</details>'
}
