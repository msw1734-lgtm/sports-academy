const {boot,assert}=require('./game-harness.cjs');
const read=b=>JSON.parse(b.run('JSON.stringify(s)'));
let checks=0;
for(const sport of ['football','baseball'])for(const interest of [25,55,69,70,95,100])for(const year of [1,2,11]){
 const b=boot('index.html'),prefix=sport==='football'?'fb':'bb';b.run(`startSeason();${sport==='football'?'openFootball();fbStart();fbTrain(\'recovery\');fbPlay()':'openBaseball();bbStart();bbTrain(\'recovery\');bbPlay()'};s.${sport}.prospect.interest=${interest};s.${sport}.year=${year}`);
 const before=read(b),hint=b.run(`sportRecruitHint('${sport}')`),markup=b.run(`${prefix}RecruitView()`);
 assert.deepEqual(read(b),before);assert.ok(markup.includes(hint));assert.ok(hint.includes('One decision available now.'));assert.ok(hint.includes(b.run(`yearTitle(${year+1})`)));
 assert.ok(hint.includes(interest<70?`Needs ${70-interest} more interest`:'Interest requirement met.'));
 b.run(`${prefix}Recruit('offer')`);if(interest<70)assert.deepEqual(read(b),before);else {assert.equal(read(b)[sport].prospect.entryYear,year+1);assert.equal(read(b)[sport].prospect.status,'committed');assert.ok(b.run(`sportRecruitHint('${sport}')`).includes('No bonus before'));}
 if(interest<70){b.run(`${prefix}Recruit('visit')`);assert.equal(read(b)[sport].prospect.interest,Math.min(100,interest+15));assert.ok(b.run(`sportRecruitHint('${sport}')`).includes('decision is used'));}
 checks++;
}
for(const sport of ['football','baseball']){
 const b=boot('index.html'),prefix=sport==='football'?'fb':'bb';b.run(`startSeason();${sport==='football'?'openFootball()':'openBaseball()'}`);assert.ok(b.run(`sportRecruitHint('${sport}')`).includes('Hire a coach'));b.run(`${prefix}Start()`);assert.ok(b.run(`sportRecruitHint('${sport}')`).includes('Finish this week'));
 b.run(`s.${sport}.stage='complete';s.${sport}.staffUsed=true`);assert.ok(b.run(`sportRecruitHint('${sport}')`).includes('finish its first game'));
 b.run(`s.${sport}.prospect.status='enrolled';s.${sport}.prospect.entryYear=1`);assert.ok(b.run(`sportRecruitHint('${sport}')`).includes('Active roster bonus:'));checks++;
}
const b=boot('index.html');b.run("startSeason();openBaseball();bbStart();bbTrain('recovery');bbPlay();s.baseball.last.game.complete=false");assert.ok(b.run("sportRecruitHint('baseball')").includes('Finish extra innings'));checks++;
for(const coach of ['Eli Navarro','Mara Bennett','Jonah Reed'])for(const level of [0,1,2,3])for(const interest of [25,69,95,100])for(const id of ['nolan','theo']){
 const b=boot('index.html');b.run(`startSeason();s.coach='${coach}';s.campus.levels.recruiting=${level};s.recruits.${id}.interest=${interest};s.phase=3`);
 const before=read(b),expected=Math.min(100-interest,15+(coach==='Jonah Reed'?5:0)+level*2),markup=b.run(`recruitCard('${id}')`);
 assert.ok(markup.includes('(+'+expected+' interest)'));assert.deepEqual(read(b),before);
 b.run(`visitRecruit('${id}')`);assert.equal(read(b).recruits[id].interest,interest+expected);
 if(interest===100)assert.deepEqual(read(b),before);else {assert.equal(read(b).phase,4);assert.ok(read(b).history[0].detail.includes('Interest rose by '+expected));}
 const used=read(b);b.run(`visitRecruit('${id}')`);assert.deepEqual(read(b),used);checks++;
}
console.log(`${checks} recruiting feedback cases passed: thresholds, exact entry years, offer/visit eligibility, status, pending innings and non-mutation.`);
