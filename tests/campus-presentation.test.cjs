const {boot,assert}=require('./game-harness.cjs');
let checks=0;
for(const id of ['football','baseball','court','recovery','recruiting']) {
 const b=boot('index.html');
 b.run(`startSeason();openCampus(true);selectFacility('${id}');s.campus.funds=1000`);
 for(let level=b.run(`facilityLevel('${id}')`);level<=3;level++) {
  const before=b.run('JSON.stringify(s)'), cost=b.run(`upgradeCost('${id}')`);
  const html=b.run('campusScreen()');
  assert.equal(b.run('JSON.stringify(s)'),before);checks++;
  if(cost===undefined) {assert.match(html,/Fully upgraded/);checks++;continue;}
  assert.ok(html.includes(`Balance after ${level?'upgrade':'build'}: ${1000-cost} funds.`));checks++;
  b.run(`s.campus.funds=${cost-1}`);
  assert.match(b.run('campusScreen()'),/You need 1 more funds/);checks++;
  const poor=b.run('JSON.stringify(s)');b.run(`upgradeFacility('${id}')`);
  assert.equal(b.run('JSON.stringify(s)'),poor);checks++;
  b.run('s.campus.funds=1000');b.run(`upgradeFacility('${id}')`);
  assert.equal(b.run('s.campus.funds'),1000-cost);checks++;
  assert.equal(b.run(`facilityLevel('${id}')`),level+1);checks++;
  b.run('s.campus.funds=1000');
 }
}
console.log(`${checks} campus presentation checks passed: all facilities, cost previews, shortages, non-mutating rendering and purchases through max level.`);
