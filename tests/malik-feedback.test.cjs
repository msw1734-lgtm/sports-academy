const {boot,assert}=require('./game-harness.cjs');
const read=b=>JSON.parse(b.run('JSON.stringify(s)'));
let checks=0;
for(const coach of ['Eli Navarro','Mara Bennett','Jonah Reed'])for(const office of [0,1,2,3])for(const interest of [0,25,69,70,98,100])for(const action of ['promise','fulfill','visit']){
 const b=boot('index.html');b.run(`startSeason();s.coach='${coach}';s.campus.levels.recruiting=${office};s.malik=${interest};s.phase=3;s.promise=${action!=='promise'};s.promiseKept=${action==='visit'}`);
 const before=read(b),expected=Math.min(100-interest,({promise:15,fulfill:22,visit:10})[action]+(coach==='Jonah Reed'?5:0)+office*2);
 const markup=b.run(`malikActionButton('${action}','Choose action')`);assert.ok(markup.includes('(+'+expected+' interest)'));assert.ok(markup.includes(`data-malik-action="${action}"`));assert.deepEqual(read(b),before);
 b.run(`choice('${action}')`);assert.equal(read(b).malik,interest+expected);assert.equal(read(b).phase,action==='visit'&&interest===100?3:4);if(!(action==='visit'&&interest===100))assert.ok(read(b).history[0].detail.includes('Malik gained '+expected+' interest'));const used=read(b);b.run(`choice('${action}')`);assert.deepEqual(read(b),used);assert.equal(read(b).promiseKept,action!=='promise');assert.deepEqual(read(boot('index.html',read(b))),read(b));checks++;
}
for(const action of ['promise','fulfill','delay','visit'])for(const phase of [0,1,2,4]){const b=boot('index.html');b.run(`startSeason();s.phase=${phase};s.promise=true;s.promiseKept=${action==='visit'}`);const saved=read(b);b.run(`choice('${action}')`);assert.deepEqual(read(b),saved);checks++;}
for(const action of ['fulfill','delay']){const b=boot('index.html');b.run('startSeason();s.phase=3');const saved=read(b);b.run(`choice('${action}')`);assert.deepEqual(read(b),saved);checks++;}
console.log(`${checks} Malik previews match executed promise, fulfill and visit gains for all coaches, office levels and interest caps; saves reload.`);
