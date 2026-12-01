const {boot,assert}=require('./game-harness.cjs');
const read=b=>JSON.parse(b.run('JSON.stringify(s)'));
let checks=0;const check=fn=>{fn();checks++};
for(const sport of ['football','baseball'])for(const level of [0,1,2,3]) {
 const b=boot('index.html');b.run("startSeason();openFootball();fbCoach('morgan');fbStart();openBaseball();bbCoach('bell');bbStart();s.campus.funds=1000");
 const old=read(b);delete old.campus.levels.football;delete old.campus.levels.baseball;
 const legacy=boot('index.html',old);check(()=>assert.deepEqual(read(legacy),old));
 for(let i=0;i<level;i++)b.run(`upgradeFacility('${sport}')`);
 const before=read(b);check(()=>assert.equal(before.campus.funds,1000-[0,100,250,475][level]));
 check(()=>assert.equal(b.run(`facilityLevel('${sport}')`),level));
 const other=sport==='football'?'baseball':'football';
 if(sport==='football')b.run("fbTrain('pass')");else b.run("bbTrain('batting')");
 check(()=>assert.equal(read(b)[sport][sport==='football'?'pass':'batting'],old[sport][sport==='football'?'pass':'batting']+6+level));
 check(()=>assert.deepEqual(read(b)[other],before[other]));
 const trained=read(b);b.run(sport==='football'?"fbTrain('pass')":"bbTrain('batting')");check(()=>assert.deepEqual(read(b),trained));
 check(()=>assert.deepEqual(read(boot('index.html',trained)),trained));
 b.run(`importSave({target:{files:[{data:${JSON.stringify(JSON.stringify(trained))}}]}})`);check(()=>assert.deepEqual(read(b),trained));
 b.run(`s.${sport}.phase=0;s.${sport}.${sport==='football'?'pass':'batting'}=99;${sport==='football'?"fbTrain('pass')":"bbTrain('batting')"}`);
 check(()=>assert.equal(read(b)[sport][sport==='football'?'pass':'batting'],100));
 const recovery=read(b);b.run(`s.${sport}.phase=0;${sport==='football'?"fbTrain('recovery')":"bbTrain('recovery')"}`);
 check(()=>assert.equal(read(b)[sport].condition,Math.min(100,recovery[sport].condition+10)));
 for(const bad of [-1,4,1.5,'1',null]) {const invalid=read(b);invalid.campus.levels[sport]=bad;const good=read(b);b.run(`importSave({target:{files:[{data:${JSON.stringify(JSON.stringify(invalid))}}]}})`);check(()=>assert.deepEqual(read(b),good));}
 b.run(`s.campus.funds=0;save()`);const poor=read(b);b.run(`upgradeFacility('${sport}')`);check(()=>assert.deepEqual(read(b),poor));
 b.run('s.campus.funds=1000');for(let i=0;i<4;i++)b.run(`upgradeFacility('${sport}')`);const max=read(b);b.run(`upgradeFacility('${sport}')`);check(()=>assert.deepEqual(read(b),max));
 b.run(sport==='football'?'fbReset()':'bbReset()');check(()=>assert.deepEqual(read(b).campus,max.campus));check(()=>assert.deepEqual(read(b)[other],max[other]));
}
// Training upgrades survive completed years; other programs do not advance.
for(const sport of ['football','baseball'])check(()=>{
 const b=boot('index.html');b.run("startSeason();openFootball();fbStart();openBaseball();bbStart();s.campus.funds=2000;upgradeFacility('football');upgradeFacility('baseball')");
 const initial=read(b),other=sport==='football'?'baseball':'football';
 for(let year=0;year<2;year++){
  for(let week=0;week<8;week++)b.run(sport==='football'?"fbTrain('rush');fbPlay();fbAdvance()":"bbTrain('batting');bbPlay();bbAdvance()");
  assert.equal(read(b)[sport].stage,'complete');b.run(sport==='football'?'fbNextSeason()':'bbNextSeason()');
 }
 const final=read(b);assert.equal(final[sport].year,3);assert.equal(final.campus.levels[sport],1);assert.deepEqual(final[other],initial[other]);
 for(const key of ['academy','mascot','land','coach','week','phase','tactic','w','l','recruits','gameResults','seasonResults'])assert.deepEqual(final[key],initial[key]);
 assert.deepEqual(read(boot('index.html',final)),final);
});
console.log(`${checks} sport facility checks passed: legacy migration, cost/limits, coach stacking, caps, sport isolation, weekly guards, reload/import and program resets.`);
