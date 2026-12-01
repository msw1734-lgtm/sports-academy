const {boot,assert}=require('./game-harness.cjs');
const read=b=>JSON.parse(b.run('JSON.stringify(s)'));
let checks=0;
for(const sport of ['football','baseball']) {
 const b=boot('index.html');
 b.run("startSeason();openFootball();fbCoach('morgan');fbStart();fbTrain('pass');fbPlan('offense','pass');openBaseball();bbCoach('bell');bbStart();bbTrain('fielding');bbPlan('battingPlan','contact')");
 b.run(sport==='football'?'openFootball()':'openBaseball()');
 const prior=read(b);
 b.run(sport==='football'?'fbCampus()':'bbCampus()');
 assert.match(b.run('campusScreen()'),new RegExp('Return to '+(sport==='football'?'Football':'Baseball')));checks++;
 b.run('returnFromCampus()');assert.deepEqual(read(b),prior);checks++;
 b.run(sport==='football'?'fbCampus()':'bbCampus()');b.run("upgradeFacility('recovery');returnFromCampus()");
 const upgraded=read(b);assert.equal(upgraded.activeSport,sport);assert.equal(upgraded.campus.levels.recovery,1);assert.equal(upgraded.campus.funds,prior.campus.funds-100);assert.deepEqual(upgraded.football,prior.football);assert.deepEqual(upgraded.baseball,prior.baseball);checks++;
 assert.deepEqual(read(boot('index.html',upgraded)),upgraded);checks++;
 b.run(`importSave({target:{files:[{data:${JSON.stringify(JSON.stringify(upgraded))}}]}})`);assert.deepEqual(read(b),upgraded);checks++;
 b.run("showBasketball();openCampus(true);returnFromCampus()");assert.equal(read(b).activeSport,'basketball');assert.deepEqual(read(b).football,prior.football);assert.deepEqual(read(b).baseball,prior.baseball);checks++;
}
console.log(`${checks} campus navigation checks passed: both origins, plans, upgrade persistence, reload/import and basketball return.`);
