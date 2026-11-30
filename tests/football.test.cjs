const fs = require('fs');
const vm = require('vm');
const assert = require('node:assert/strict');
function boot(path, initial) {
  const html = fs.readFileSync(require('node:path').resolve(__dirname,'..',path), 'utf8');
  const storage = new Map(initial ? [['sports-academy-1-2-save', JSON.stringify(initial)]] : []);
  const alerts = [];
  const context = vm.createContext({
    localStorage: {getItem:k=>storage.get(k)||null,setItem:(k,v)=>storage.set(k,v)},
    document:{getElementById:()=>({innerHTML:''}),querySelector:()=>({focus(){}})},
    FileReader:class {readAsText(f){if(f.fail){this.onerror();return}this.result=f.data;this.onload()}},
    alert:m=>alerts.push(m),confirm:()=>true,console
  });
  vm.runInContext(html.match(/<script>([\s\S]*)<\/script>/)[1],context);
  return {run:code=>vm.runInContext(code,context),storage,alerts};
}
const read=b=>JSON.parse(b.run('JSON.stringify(s)'));
let checks=0;const check=fn=>{fn();checks++};
function start(b,coach='hale'){b.run(`startSeason();openFootball();fbCoach('${coach}');fbStart()`)}
function play(b,offense='balanced',defense='balanced',train='recovery'){b.run(`fbTrain('${train}');fbPlan('offense','${offense}');fbPlan('defensePlan','${defense}');fbPlay()`)}
for(let land=0;land<6;land++)for(const coach of ['Eli Navarro','Mara Bennett','Jonah Reed']){
 const b=boot('index.html');
 b.run(`s.land=lands[${land}];s.coach=${JSON.stringify(coach)};startSeason()`);for(let n=0;n<8;n++)b.run("choice('isaiah');choice('mentor');game('isaiah');choice('roster');advance()");
 check(()=>{const legacy=read(b);delete legacy.football;delete legacy.activeSport;const migrated=boot('index.html',legacy);assert.equal(read(migrated).activeSport,'basketball');assert.equal(read(migrated).football,null);assert.equal(read(migrated).w,8);const restored=read(migrated);delete restored.football;delete restored.activeSport;assert.deepEqual(restored,legacy)});
}
const b=boot('index.html');b.run("s.academy='Climbers Academy';s.mascot='Otters';startSeason();s.phase=2;s.tactic='pace';s.campus.levels.recovery=2;save()");
const before=read(b);b.run('openFootball()');
check(()=>{assert.equal(read(b).football.stage,'hire');assert.equal(read(b).activeSport,'football');const after=read(b);delete after.football;delete after.activeSport;const prior={...before};delete prior.football;delete prior.activeSport;assert.deepEqual(after,prior)});
check(()=>{b.run("fbCoach('morgan');fbStart();fbTrain('pass')");assert.equal(read(b).football.pass,64);assert.equal(read(b).football.phase,1);const saved=read(b);b.run("fbTrain('pass');fbCoach('stone')");assert.deepEqual(read(b),saved);assert.deepEqual(read(boot('index.html',saved)),saved)});
check(()=>{b.run("fbPlan('offense','pass');fbPlan('defensePlan','box');showBasketball()");assert.equal(read(b).phase,2);assert.equal(read(b).tactic,'pace');assert.equal(read(b).football.offense,'pass');b.run('openFootball();fbPlay()');assert.equal(read(b).football.phase,2);assert.equal(read(b).football.results.length,1);assert.equal(b.run('fbValidate(s.football)'),true);const saved=read(b);b.run('fbPlay()');assert.deepEqual(read(b),saved);assert.deepEqual(read(boot('index.html',saved)),saved)});
check(()=>{const saved=read(b);b.run(`importSave({target:{files:[{data:${JSON.stringify(JSON.stringify(saved))}}]}})`);assert.deepEqual(read(b),saved);b.run('fbAdvance()');const amount=read(b).campus.funds;b.run('fbAdvance()');assert.equal(read(b).campus.funds,amount)});
for(const coach of ['hale','morgan','stone'])for(const offense of ['balanced','run','pass'])for(const defense of ['balanced','box','deep'])for(let land=0;land<6;land++){
 const g=boot('index.html');g.run(`s.land=lands[${land}]`);start(g,coach);const basketball=read(g);let funding=200;
 for(let week=1;week<=8;week++){
  play(g,offense,defense,['rush','pass','defense','recovery'][(week-1)%4]);const result=read(g).football.last;
  check(()=>{assert.notEqual(result.us,result.them);assert.equal(result.drives.length,8);assert.equal(result.win,result.us>result.them);assert.equal(g.run('fbValidate(s.football)'),true);assert.ok(read(g).football.condition>=0&&read(g).football.morale<=100);assert.deepEqual(read(boot('index.html',read(g))),read(g))});
  funding+=50+(result.win?25:0);g.run('fbAdvance()');
 }
 check(()=>{const end=read(g);assert.equal(end.football.stage,'complete');assert.equal(end.football.w+end.football.l,8);assert.equal(end.football.results.length,8);assert.equal(end.campus.funds,funding);assert.equal(g.run('fbValidate(s.football)'),true);const past=read(g);g.run('fbAdvance()');assert.deepEqual(read(g),past);g.run('fbNextSeason();fbNextSeason()');assert.equal(read(g).football.year,2);assert.equal(read(g).football.phase,0);assert.equal(read(g).football.seasons.length,1);assert.equal(g.run('fbValidate(s.football)'),true);const now=read(g);delete now.football;delete now.activeSport;now.campus.funds=200;delete basketball.football;delete basketball.activeSport;assert.deepEqual(now,basketball)});
}
// Planning feedback uses the exact ratings consumed by the simulator.
for(const coach of ['hale','morgan','stone'])for(const offense of ['balanced','run','pass'])for(const plan of ['balanced','box','deep'])for(const week of [1,2])check(()=>{
 const g=boot('index.html');start(g,coach);g.run(`s.football.week=${week};s.football.offense='${offense}';s.football.defensePlan='${plan}';s.football.morale=75;s.football.phase=1`);
 const ratings=JSON.parse(g.run('JSON.stringify(fbStrengths())'));let attack=58+(offense==='balanced'?0:6)+1.2;if((coach==='hale'&&offense==='run')||(coach==='morgan'&&offense==='pass'))attack+=3;
 const match=(plan==='box'&&week===1)||(plan==='deep'&&week===2);assert.equal(ratings.attack,attack);assert.equal(ratings.defense,58+(coach==='stone'?3:0)+(plan==='balanced'?0:match?6:-4));const markup=g.run('footballScreen()');assert.ok(markup.includes(ratings.attack.toFixed(1)));assert.ok(markup.includes(ratings.defense.toFixed(1)));assert.ok(markup.includes('role="status"'));assert.ok(markup.includes(g.run('fbCoaches[s.football.coach].detail')));
});
check(()=>{const g=boot('index.html');g.run('startSeason();openFootball()');assert.match(g.run('footballScreen()'),/aria-pressed="true" data-coach="hale"/);g.run("fbCoach('stone')");assert.match(g.run('footballScreen()'),/aria-pressed="true" data-coach="stone"/)});
// Archived game details stay available after starting another football year.
check(()=>{const g=boot('index.html');start(g);for(let week=1;week<=8;week++){play(g);g.run('fbAdvance()')}g.run('fbNextSeason()');const saved=read(g),markup=g.run('fbResults(1)');assert.match(markup,/Football Year One schedule and results/);for(const r of saved.football.results)assert.ok(markup.includes(r.us+'–'+r.them));assert.match(g.run('footballScreen()'),/Football Year One schedule and results/);assert.deepEqual(read(boot('index.html',saved)),saved)});
// Independent seeds and coach/defensive effects are deterministic.
check(()=>{const a=boot('index.html'),c=boot('index.html');start(a);start(c);play(a,'run','box','rush');play(c,'run','box','rush');assert.deepEqual(read(a),read(c))});
let overtimeCount=0;for(let seed=1;seed<=100;seed++){const g=boot('index.html');start(g);g.run(`s.football.seed=${seed}`);play(g);if(read(g).football.last.overtime){overtimeCount++;check(()=>assert.equal(g.run('fbValidate(s.football)'),true))}}
check(()=>assert.ok(overtimeCount>0));
const good=read(b);for(const patch of [{activeSport:'baseball'},{activeSport:'football',football:null},{football:{...good.football,week:9}},{football:{...good.football,condition:-1}},{football:{...good.football,coach:'unknown'}},{football:{...good.football,results:[]} }])check(()=>{const saved=read(b);b.run(`importSave({target:{files:[{data:${JSON.stringify(JSON.stringify({...saved,...patch}))}}]}})`);assert.deepEqual(read(b),saved)});
check(()=>{const campus=read(b).campus,oldBasketball=read(b).history;b.run('fbReset()');assert.equal(read(b).football.stage,'hire');assert.deepEqual(read(b).campus,campus);assert.deepEqual(read(b).history,oldBasketball);assert.equal(b.run('fbValidate(s.football)'),true);b.run('restart()');assert.equal(read(b).football,null);assert.equal(read(b).activeSport,'basketball');assert.equal(read(b).campus.funds,200)});
console.log(`${checks} checks passed; 162 football seasons, basketball regression, saves/switching, funds, coach plans, overtime (${overtimeCount}/100 fixtures), import/reload and both reset scopes.`);
