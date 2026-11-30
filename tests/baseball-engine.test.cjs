'use strict';
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const engine=require('../src/baseball-engine.js');
let checks=0;const check=fn=>{fn();checks++;};
const fresh=()=>engine.emptyHalf();
const add=(half,...events)=>events.reduce((h,e)=>engine.plateAppearance(h,e),half);
check(()=>{const h=add(fresh(),'single','single','single','homeRun');assert.equal(h.runs,4);assert.equal(h.hits,4);assert.deepEqual(h.bases,[false,false,false]);assert.equal(h.outs,0)});
check(()=>{const h=add(fresh(),'triple','walk');assert.equal(h.runs,0);assert.deepEqual(h.bases,[true,false,true]);const forced=add(h,'walk','walk');assert.equal(forced.runs,1);assert.deepEqual(forced.bases,[true,true,true])});
check(()=>{const h=add(fresh(),'single','double');assert.deepEqual(h.bases,[false,true,true]);assert.equal(h.runs,0);const h2=add(h,'single');assert.equal(h2.runs,1);assert.deepEqual(h2.bases,[true,false,true])});
check(()=>{const h=add(fresh(),'triple','sacFly');assert.equal(h.runs,1);assert.equal(h.outs,1);assert.deepEqual(h.bases,[false,false,false]);const twoOut=add(fresh(),'out','out','triple','sacFly');assert.equal(twoOut.runs,0);assert.equal(twoOut.outs,3)});
check(()=>{const h=add(fresh(),'single','doublePlay');assert.equal(h.outs,2);assert.equal(h.runs,0);assert.deepEqual(h.bases,[false,false,false]);const h2=add(fresh(),'out','out','single','doublePlay');assert.equal(h2.outs,3)});
// Every legal occupancy/out combination conserves runners, runs and outs; reducers are immutable.
for(let outs=0;outs<3;outs++)for(let mask=0;mask<8;mask++)for(const event of engine.EVENTS)check(()=>{
 const half={...fresh(),outs,bases:[0,1,2].map(n=>!!(mask&(1<<n)))};const original=JSON.stringify(half),next=engine.plateAppearance(half,event);
 assert.equal(JSON.stringify(half),original);assert.equal(engine.validHalf(next),true);assert.ok(next.outs>=outs&&next.outs<=3);
 assert.equal(half.bases.filter(Boolean).length+1,next.bases.filter(Boolean).length+(next.runs-half.runs)+(next.outs-half.outs));
});
for(const bad of ['bunt',null,{},''])check(()=>assert.throws(()=>engine.plateAppearance(fresh(),bad)));
check(()=>assert.throws(()=>engine.plateAppearance(add(fresh(),'out','out','out'),'homeRun')));
const ratings={batting:60,power:60,pitching:60,fielding:60,condition:75};
const seen={extra:false,skip:false,walkOff:false,walkOffHomer:false,incomplete:false};
let games=0;
for(const battingPlan of ['balanced','contact','power'])for(const pitchingPlan of ['balanced','attack','corners'])for(let seed=0;seed<100;seed++)check(()=>{
 const options={seed,away:{...ratings,battingPlan,pitchingPlan},home:{...ratings,battingPlan:'contact',pitchingPlan:'corners'}};const original=JSON.stringify(options),g=engine.simulateGame(options);games++;
 assert.equal(JSON.stringify(options),original);assert.deepEqual(engine.simulateGame(options),g);assert.equal(engine.validGame(g),true);assert.equal(g.innings.length>=9,true);assert.equal(g.innings.length<=18,true);
 let a=0,h=0;for(let i=0;i<g.innings.length;i++){
  const row=g.innings[i];assert.equal(row.inning,i+1);assert.equal(row.top.outs,3);assert.equal(row.top.walkOff,false);a+=row.top.runs;
  for(const half of [row.top,row.bottom].filter(Boolean)){assert.equal(engine.validHalf(half),true);assert.equal(half.hits,half.events.filter(e=>['single','double','triple','homeRun'].includes(e)).length);assert.equal(half.walks,half.events.filter(e=>e==='walk').length)}
  if(!row.bottom){assert.ok(row.inning>=9&&h>a&&i===g.innings.length-1);seen.skip=true;}
  else {h+=row.bottom.runs;if(row.bottom.walkOff){assert.ok(row.inning>=9&&h>a&&i===g.innings.length-1);assert.ok(row.bottom.outs<3);seen.walkOff=true;if(row.bottom.events.at(-1)==='homeRun')seen.walkOffHomer=true;else assert.equal(h,a+1)}else assert.equal(row.bottom.outs,3);}
  if(row.inning>=9&&i<g.innings.length-1)assert.equal(a,h);
 }
 assert.equal(g.awayRuns,a);assert.equal(g.homeRuns,h);assert.equal(g.complete,a!==h);assert.equal(g.winner,a===h?null:a>h?'away':'home');
 if(g.innings.length>9)seen.extra=true;
 // A safety limit at regulation must expose a tie as incomplete, never invent a winner.
 const nine=engine.simulateGame({...options,maxInnings:9});if(nine.awayRuns===nine.homeRuns){seen.incomplete=true;assert.equal(nine.complete,false);assert.equal(nine.winner,null);assert.equal(nine.innings.length,9)}
});
check(()=>assert.deepEqual(seen,{extra:true,skip:true,walkOff:true,walkOffHomer:true,incomplete:true}));
for(const patch of [{seed:-1},{seed:4294967296},{seed:1.5},{maxInnings:8},{maxInnings:10001},{away:{...ratings,power:NaN}},{home:{...ratings,pitching:101}},{away:{...ratings,battingPlan:'magic'}}])check(()=>assert.throws(()=>engine.simulateGame({seed:1,away:ratings,home:ratings,...patch})));
// Extra innings resume from the saved RNG without replaying or changing earlier innings.
check(()=>{let tie;for(let seed=0;seed<100;seed++){const g=engine.simulateGame({seed,away:ratings,home:ratings,maxInnings:9});if(!g.complete){tie={g,seed};break}}assert.ok(tie);const before=JSON.stringify(tie.g),continued=engine.continueGame({away:ratings,home:ratings,previous:tie.g,maxInnings:27});assert.equal(JSON.stringify(tie.g),before);assert.deepEqual(continued,engine.simulateGame({seed:tie.seed,away:ratings,home:ratings,maxInnings:27}));assert.equal(engine.validGame(tie.g),true);assert.equal(engine.validGame(continued),true);assert.deepEqual(continued.innings.slice(0,9),tie.g.innings);assert.throws(()=>engine.continueGame({away:ratings,home:ratings,previous:continued}))});
check(()=>{const g=engine.simulateGame({seed:42,away:ratings,home:ratings});assert.equal(engine.validGame(g),true);for(const mutate of [x=>x.homeRuns++,x=>x.winner='magic',x=>x.innings[0].top.runs++,x=>x.innings[0].top.events.push('homeRun'),x=>x.innings[0].bottom=null,x=>x.seed=-1]){const bad=JSON.parse(JSON.stringify(g));mutate(bad);assert.equal(engine.validGame(bad),false)}});
// The validated baseball program loads the engine through its normal sport entry.
check(()=>{const index=fs.readFileSync(path.join(__dirname,'../index.html'),'utf8');assert.ok(index.includes('src/baseball-engine.js'));assert.match(index,/onclick="openBaseball\(\)">⚾ Baseball/);assert.match(index,/Baseball Diamond/)});
console.log(`${checks} baseball foundation checks passed; ${games} deterministic games, every base/out/event combination, walk-off/extra/skipped innings, tie limits and invalid inputs. Baseball engine and browser entry are integrated.`);
