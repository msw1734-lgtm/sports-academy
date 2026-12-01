const {boot,assert}=require('./game-harness.cjs');
const read=b=>JSON.parse(b.run('JSON.stringify(s)'));
let checks=0;
for(const sport of ['football','baseball'])for(const coach of sport==='football'?['hale','morgan','stone']:['bell','ross','cruz'])for(const level of [0,1,2,3])for(const value of [0,98,100])for(const kind of sport==='football'?['rush','pass','defense','recovery']:['batting','power','pitching','fielding','recovery']){
 const b=boot('index.html');b.run(`startSeason();openFootball();fbStart();openBaseball();bbStart();s.${sport}.coach='${coach}';s.${sport}.condition=${value};s.${sport}.morale=${value};s.campus.levels.${sport}=${level}`);if(kind!=='recovery')b.run(`s.${sport}.${kind}=${value}`);
 const before=read(b),markup=b.run(`practiceButton('${sport}','${kind}','Choose practice')`);assert.deepEqual(read(b),before,'Preview must not change progress/save');
 assert.ok(markup.includes(`data-training="${kind}"`));assert.ok(markup.includes(sport==='football'?'fbTrain(this.dataset.training)':'bbTrain(this.dataset.training)'));
 b.run(`${sport==='football'?'fbTrain':'bbTrain'}('${kind}')`);const after=read(b)[sport],prior=before[sport];
 if(kind==='recovery'){assert.ok(markup.includes('Condition +'+(after.condition-prior.condition)));assert.ok(markup.includes('morale +'+(after.morale-prior.morale)));}
 else {assert.ok(markup.includes(`${prior[kind]} → ${after[kind]}`));assert.ok(markup.includes('+'+(after[kind]-prior[kind])+' development'));assert.ok(markup.includes('Condition −'+(prior.condition-after.condition)));assert.ok(markup.includes('morale −'+(prior.morale-after.morale)));}
 const log=after.history[0].detail;if(kind==='recovery'){assert.ok(log.includes('Condition +'+(after.condition-prior.condition)));assert.ok(log.includes('morale +'+(after.morale-prior.morale)));}else{assert.ok(log.includes('drills added '+(after[kind]-prior[kind])+' development'));assert.ok(log.includes('condition -'+(prior.condition-after.condition)));assert.ok(log.includes('morale -'+(prior.morale-after.morale)));}
 assert.equal(after.phase,1);const saved=read(b);b.run(`${sport==='football'?'fbTrain':'bbTrain'}('${kind}')`);assert.deepEqual(read(b),saved);checks++;
}
console.log(`${checks} practice previews match actual capped development/recovery and costs across both sports, every coach, facility level and skill boundary; previews never spend the weekly choice.`);
