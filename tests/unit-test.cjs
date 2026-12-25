const vm=require('vm'),fs=require('fs'),assert=require('node:assert/strict');
const html=fs.readFileSync('index.html','utf8'),js=html.match(/<script>([\s\S]*?)<\/script>/)[1];
const ids=[...html.matchAll(/\bid="([^"]+)"/g)].map(x=>x[1]);
const nodes=Object.fromEntries(ids.map(id=>[id,{id,value:"",innerHTML:"",textContent:"",style:{setProperty(){}},classList:{add(){},remove(){},toggle(){}},querySelector(){return null},setAttribute(){},addEventListener(){}}]));
for(const id of ['drinkGuest','drinkName','pizzaGuest','pizzaName'])nodes[id].value='';
nodes.kidsQty.value='1';nodes.adultQty.value='0';nodes.pizzaQty.value='1';
const saved={};let hash='';
const context={document:{getElementById:id=>nodes[id],querySelectorAll:()=>[],addEventListener(){}},localStorage:{getItem:k=>saved[k],setItem:(k,v)=>saved[k]=v},window:{addEventListener(){},scrollTo(){}},location:{hash},history:{replaceState(){}},setTimeout(){},clearTimeout(){},setInterval(){},clearInterval(){},console,confirm:()=>true};
vm.createContext(context);vm.runInContext(js,context);vm.runInContext(`
state.drinks=[{id:'one',color:'rainbow',name:'Stjärna',guest:'Test',garnishes:['lime'],kids:2,adults:1},{id:'two',color:'gold',name:'Gold',guest:'',garnishes:[],kids:2,adults:2}];
state.pizzas=[{id:'p',name:'Pizza',guest:'Test',toppings:['ham','cheese'],qty:2}]; state.games=['quiz']; save();renderSaved();renderPlan();
`,context);
const result=JSON.parse(vm.runInContext('JSON.stringify(shoppingData())',context));
const amount=(key,type='normal')=>result[type].find(x=>x.key===key)?.amount;
assert.equal(amount("Pizzadeg"),300);assert.equal(amount("Mozzarella"),150);assert.equal(amount("Apelsinjuice"),27);assert.equal(amount("Ljus rom","adult"),4);assert.equal(amount("Prosecco","adult"),24);assert.equal(amount("Alkoholfritt mousserande äpple, 0,0 %"),24);assert.equal(amount("Lime/citron"),3);
assert.equal(nodes.menuSummary.innerHTML.includes("Stjärna"),true);assert.equal(nodes.pickedGames.innerHTML.includes("Familjequiz"),true);assert.equal(nodes.drinkSaved.innerHTML.includes("Stjärna"),true);assert.equal(nodes.pizzaSaved.innerHTML.includes("Pizza"),true);
assert.equal(vm.runInContext('drinks.every(d=>d.base.reduce((n,x)=>n+x[1],0)===16)',context),true);assert.equal(vm.runInContext('games.length',context),15);
assert.equal(JSON.parse(saved["nyarsfest-v1"]).drinks.length,2);
console.log("PASS: init, local storage, all 11 recipe volumes, 15 games, grouped shopping amounts, two adult variants, topping totals, and menu rendering");
assert.equal(vm.runInContext('games.filter(g=>extraGameIds.includes(g.id)).length',context),7);
assert.match(nodes.timeline.innerHTML,/Zeb spelar Bingolotto på TV4/);
assert.equal(html.includes('id="envelopes"'),false);
for (const id of ["taste","bag","backdraw","capsule"]) {
 vm.runInContext('currentGame='+JSON.stringify(id)+';openExtraGame(currentGame);handleExtraGame({dataset:{extra:"next"}})',context);
 assert.match(nodes.gameContent.innerHTML,/Uppdrag 2/);
}
vm.runInContext('currentGame="bingo";openExtraGame("bingo");state.bingoMarked=[0,1,2];renderExtraGame()',context);assert.equal(vm.runInContext('bingoLines().length',context),1);assert.match(nodes.gameContent.innerHTML,/BINGO/);
vm.runInContext('currentGame="music";openExtraGame("music");handleExtraGame({dataset:{extraScore:"0",delta:"1"}})',context);assert.equal(vm.runInContext('teamPoints[0]',context),1);
console.log("PASS: seven additional game cards, clue decks, bingo, team scoring, Zeb Easter egg, first-version page structure");
