const {boot,assert}=require('./game-harness.cjs');
const read=b=>JSON.parse(b.run('JSON.stringify(s)'));
let checks=0;
for(const sport of ['basketball','football','baseball'])for(const status of ['prospect','committed','enrolled']){
 const b=boot('index.html');b.run("startSeason();openFootball();fbStart();openBaseball();bbStart()");
 const year=status==='committed'?2:status==='enrolled'?1:0;
 if(sport==='basketball')b.run(`s.malikStatus='${status}';s.malikEntryYear=${year};s.malik=${status==='prospect'?25:70};s.promise=${status!=='prospect'};s.promiseKept=${status!=='prospect'};for(const r of Object.values(s.recruits)){r.status='${status}';r.entryYear=${year};r.interest=${status==='prospect'?25:70}}`);
 else b.run(`s.${sport}.prospect.status='${status}';s.${sport}.prospect.entryYear=${year};s.${sport}.prospect.interest=${status==='prospect'?25:70}`);
 const before=read(b),markup=b.run(`rosterSummary('${sport}')`);assert.deepEqual(read(b),before);assert.match(markup,/individual player ratings and substitutions are future development/);
 const active=markup.split('<h3>Active players and bonuses</h3>')[1].split('<h3>Incoming recruits</h3>')[0];
 const names=sport==='basketball'?['Malik Carter','Nolan Price','Theo Grant']:sport==='football'?['Trey Lawson']:['Evan Brooks'];
 for(const name of names){assert.equal(active.includes(name),status==='enrolled');assert.equal(markup.includes(name),status!=='prospect');}
 if(status==='committed'){assert.match(markup,/Joins Year Two/);assert.match(markup,/Incoming recruits do not add bonuses this season/);}
 if(status==='enrolled')assert.match(markup,/Enrolled · Year One. Active:/);
 if(sport==='basketball')for(const name of ['Isaiah Cole','Darius Kent'])assert.ok(active.includes(name));
 if(sport==='football')for(const name of ['Mason Tate','Eli Brooks','Noah Price'])assert.ok(active.includes(name));
 assert.deepEqual(read(boot('index.html',before)),before);b.run(`importSave({target:{files:[{data:${JSON.stringify(JSON.stringify(before))}}]}})`);assert.deepEqual(read(b),before);checks++;
}
for(let mask=0;mask<8;mask++){
 const b=boot('index.html');b.run(`startSeason();s.malikStatus='${mask&1?'enrolled':'prospect'}';s.recruits.nolan.status='${mask&2?'enrolled':'prospect'}';s.recruits.theo.status='${mask&4?'enrolled':'prospect'}'`);
 const before=read(b),markup=b.run("rosterSummary('basketball')"),strength=(mask&1?3:0)+(mask&2?1:0)+(mask&4?1:0);
 assert.ok(markup.includes('Active recruit effects: +'+strength+' team strength · +'+(mask&2?1:0)+' morale recovery after games · +'+(mask&4?1:0)+' mentoring development.'));assert.deepEqual(read(b),before);checks++;
}
console.log(`${checks} roster summary cases passed: all sports, prospect/committed/enrolled separation, established roles, future limits, non-mutation and save/import/reload.`);
