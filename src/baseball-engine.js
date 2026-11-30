'use strict';
// Future expansion foundation. Not loaded by index.html and not a playable program yet.
// Pure functions: no academy save, DOM, localStorage, campus funds or other sport RNG.
const BaseballEngine = (() => {
  const EVENTS = Object.freeze(['walk','single','double','triple','homeRun','strikeout','out','doublePlay','sacFly']);
  const clamp = (n, low, high) => Math.max(low, Math.min(high, n));
  function emptyHalf() { return {outs:0,bases:[false,false,false],runs:0,hits:0,walks:0,appearances:0,events:[]}; }
  function validHalf(h) {
    return !!h && Number.isInteger(h.outs) && h.outs>=0 && h.outs<=3 && Array.isArray(h.bases) && h.bases.length===3 &&
      h.bases.every(b=>typeof b==='boolean') && ['runs','hits','walks','appearances'].every(k=>Number.isSafeInteger(h[k])&&h[k]>=0) &&
      Array.isArray(h.events) && h.events.length===h.appearances && h.events.every(e=>EVENTS.includes(e));
  }
  function plateAppearance(half, event) {
    if (!validHalf(half) || half.outs===3 || !EVENTS.includes(event)) throw new Error('Invalid baseball plate appearance');
    const next={...half,bases:[...half.bases],events:[...half.events,event],appearances:half.appearances+1};
    if (event==='walk') {
      next.walks++;
      // Only forced runners advance. A runner on third alone stays on third.
      if(next.bases[0]) {if(next.bases[1]) {if(next.bases[2])next.runs++;next.bases[2]=true;}next.bases[1]=true;}
      next.bases[0]=true;
    } else if (['single','double','triple','homeRun'].includes(event)) {
      next.hits++;const distance={single:1,double:2,triple:3,homeRun:4}[event];const bases=[false,false,false];
      // Prototype baserunning: runners advance exactly the hit's number of bases.
      for(let base=0;base<3;base++)if(next.bases[base]) {if(base+distance>=3)next.runs++;else bases[base+distance]=true;}
      if(distance===4)next.runs++;else bases[distance-1]=true;
      next.bases=bases;
    } else if(event==='doublePlay' && next.outs<2 && next.bases[0]) {
      next.outs+=2;next.bases[0]=false; // Other runners hold; no run on this force double play.
    } else {
      if(event==='sacFly' && next.outs<2 && next.bases[2]) {next.runs++;next.bases[2]=false;}
      next.outs++;
    }
    return next;
  }
  function team(value) {
    if(!value || ['batting','power','pitching','fielding','condition'].some(k=>!Number.isFinite(value[k])||value[k]<0||value[k]>100))throw new Error('Invalid baseball team ratings');
    const battingPlan=value.battingPlan??'balanced',pitchingPlan=value.pitchingPlan??'balanced';
    if(!['balanced','contact','power'].includes(battingPlan)||!['balanced','attack','corners'].includes(pitchingPlan))throw new Error('Invalid baseball plan');
    return {...value,battingPlan,pitchingPlan};
  }
  function generator(seed) {
    if(!Number.isInteger(seed)||seed<0||seed>4294967295)throw new Error('Invalid baseball seed');
    let state=seed;
    return {next(){state=(Math.imul(state,1664525)+1013904223)>>>0;return state/4294967296;},seed(){return state;}};
  }
  function outcome(batting,fielding,half,random) {
    const contact=batting.battingPlan==='contact',power=batting.battingPlan==='power';
    const attack=fielding.pitchingPlan==='attack',corners=fielding.pitchingPlan==='corners';
    const probabilities=[
      ['walk',clamp(.08+(corners?.03:0)-(attack?.02:0),.04,.16)],
      ['strikeout',clamp(.20+(fielding.pitching-batting.batting)*.001+(attack?.03:0)-(contact?.04:0)+(power?.025:0),.08,.40)],
      ['homeRun',clamp(.025+(batting.power-fielding.pitching)*.0005+(power?.025:0)-(contact?.01:0),.005,.10)],
      ['triple',.005],
      ['double',clamp(.045+(batting.power-fielding.fielding)*.0003,.015,.08)],
      ['single',clamp(.15+(batting.batting-fielding.pitching)*.001+(contact?.03:0)-(power?.025:0)+(batting.condition-75)*.0004,.05,.28)]
    ];
    const roll=random.next();let boundary=0;
    for(const [event,chance] of probabilities){boundary+=chance;if(roll<boundary)return event;}
    if(roll>.94 && half.outs<2 && half.bases[0])return 'doublePlay';
    if(roll>.82 && half.outs<2 && half.bases[2])return 'sacFly';
    return 'out';
  }
  function halfInning(batting,fielding,random,runsToWin=null) {
    let half=emptyHalf();
    while(half.outs<3) {
      // Explicit guard against an engine error; never manufacture an out or winning run.
      if(half.appearances>=1000)throw new Error('Baseball half inning exceeded simulation limit');
      const event=outcome(batting,fielding,half,random);half=plateAppearance(half,event);
      if(runsToWin!==null && half.runs>=runsToWin) {
        // A walk-off homer credits every runner. Other walk-offs end at the winning run.
        if(event!=='homeRun')half={...half,runs:runsToWin};
        return {...half,walkOff:true};
      }
    }
    return {...half,walkOff:false};
  }
  function simulateGame(options) {
    const away=team(options?.away),home=team(options?.home),random=generator(options?.seed);
    const maxInnings=options.maxInnings??18;
    if(!Number.isInteger(maxInnings)||maxInnings<9||maxInnings>99)throw new Error('Invalid baseball inning limit');
    let awayRuns=0,homeRuns=0;const innings=[];
    for(let inning=1;inning<=maxInnings;inning++) {
      const top=halfInning(away,home,random);awayRuns+=top.runs;
      // The leading home team does not bat in the bottom of the ninth (or later).
      if(inning>=9 && homeRuns>awayRuns) {
        innings.push({inning,top,bottom:null});break;
      }
      const bottom=halfInning(home,away,random,inning>=9?awayRuns-homeRuns+1:null);homeRuns+=bottom.runs;
      innings.push({inning,top,bottom});
      if(inning>=9 && homeRuns!==awayRuns)break;
    }
    return {version:1,seed:random.seed(),awayRuns,homeRuns,innings,complete:awayRuns!==homeRuns,
      winner:awayRuns===homeRuns?null:awayRuns>homeRuns?'away':'home'};
  }
  // A tied game at the configured safety limit is incomplete, never a fabricated winner.
  return Object.freeze({EVENTS,emptyHalf,validHalf,plateAppearance,simulateGame});
})();
if(typeof module!=='undefined'&&module.exports)module.exports=BaseballEngine;
