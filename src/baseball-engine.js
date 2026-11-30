'use strict';
// Baseball scoring engine, shared by the browser program and regression tests.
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
      ['homeRun',clamp(.025+(batting.power-fielding.pitching)*.0005+(power?.025:0)-(contact?.01:0)+(attack?.015:0)-(corners?.015:0),.005,.10)],
      ['triple',.005],
      ['double',clamp(.045+(batting.power-fielding.fielding)*.0003-(corners?.01:0),.015,.08)],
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
  function validGame(game) {
    try {
      if(!game||game.version!==1||!Number.isInteger(game.seed)||game.seed<0||game.seed>4294967295||!Array.isArray(game.innings)||game.innings.length<9||game.innings.length>10000)return false;
      let away=0,home=0;
      function verifyHalf(actual,target=null) {
        if(!actual||!Array.isArray(actual.events)||actual.events.length>1000||typeof actual.walkOff!=='boolean')return false;
        let expected=emptyHalf();
        for(let i=0;i<actual.events.length;i++) {
          const event=actual.events[i];expected=plateAppearance(expected,event);
          if(target!==null&&expected.runs>=target) {
            if(i!==actual.events.length-1)return false;
            if(event!=='homeRun')expected.runs=target;
            expected.walkOff=true;
          }
        }
        if(expected.walkOff!==true)expected.walkOff=false;
        return expected.walkOff===actual.walkOff&&(expected.outs===3||expected.walkOff)&&
          ['outs','runs','hits','walks','appearances'].every(k=>expected[k]===actual[k])&&
          Array.isArray(actual.bases)&&expected.bases.every((b,i)=>b===actual.bases[i])&&actual.bases.length===3;
      }
      for(let i=0;i<game.innings.length;i++) {
        const row=game.innings[i],last=i===game.innings.length-1;
        if(!row||row.inning!==i+1||!verifyHalf(row.top)||row.top.walkOff)return false;
        away+=row.top.runs;
        if(i>=8&&home>away) {if(row.bottom!==null||!last)return false;}
        else {if(!verifyHalf(row.bottom,i>=8?away-home+1:null))return false;home+=row.bottom.runs;}
        if(i>=8&&!last&&home!==away)return false;
      }
      return game.awayRuns===away&&game.homeRuns===home&&game.complete===(away!==home)&&game.winner===(away===home?null:away>home?'away':'home');
    } catch {return false;}
  }
  function runGame(away,home,random,maxInnings,previous=null) {
    let awayRuns=previous?.awayRuns??0,homeRuns=previous?.homeRuns??0;
    const innings=previous?JSON.parse(JSON.stringify(previous.innings)):[];
    for(let inning=innings.length+1;inning<=maxInnings;inning++) {
      const top=halfInning(away,home,random);awayRuns+=top.runs;
      if(inning>=9&&homeRuns>awayRuns){innings.push({inning,top,bottom:null});break;}
      const bottom=halfInning(home,away,random,inning>=9?awayRuns-homeRuns+1:null);homeRuns+=bottom.runs;
      innings.push({inning,top,bottom});if(inning>=9&&homeRuns!==awayRuns)break;
    }
    return {version:1,seed:random.seed(),awayRuns,homeRuns,innings,complete:awayRuns!==homeRuns,winner:awayRuns===homeRuns?null:awayRuns>homeRuns?'away':'home'};
  }
  function simulateGame(options) {
    const away=team(options?.away),home=team(options?.home),random=generator(options?.seed),max=options.maxInnings??18;
    if(!Number.isInteger(max)||max<9||max>10000)throw new Error('Invalid baseball inning limit');
    return runGame(away,home,random,max);
  }
  function continueGame(options) {
    const previous=options?.previous;
    if(!validGame(previous)||previous.complete)throw new Error('Baseball game is not awaiting extra innings');
    const max=options.maxInnings??previous.innings.length+18;
    if(!Number.isInteger(max)||max<=previous.innings.length||max>10000)throw new Error('Invalid baseball inning limit');
    return runGame(team(options.away),team(options.home),generator(previous.seed),max,previous);
  }
  return Object.freeze({EVENTS,emptyHalf,validHalf,plateAppearance,simulateGame,continueGame,validGame});
})();
if(typeof module!=='undefined'&&module.exports)module.exports=BaseballEngine;
