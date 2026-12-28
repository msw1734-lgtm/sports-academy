/* Sports Academy — Living Campus, original canvas terrain and facility renderer.
   Read-only presentation of the existing campus economy; no new save schema. */
(() => {
'use strict';
const W=1000,H=660, S=36, T=23, OX=500, OY=74;
const plots={
 football:{x:3.1,y:2.85,w:4.0,d:3.0,label:'Football',name:'Football Practice Field'},
 baseball:{x:8.8,y:2.8,w:3.8,d:3.4,label:'Baseball',name:'Baseball Training Center'},
 court:{x:2.9,y:7.45,w:3.6,d:2.65,label:'Basketball',name:'Training Court'},
 recovery:{x:8.8,y:7.0,w:3.1,d:2.7,label:'Recovery',name:'Recovery Lodge'},
 recruiting:{x:6.3,y:10.35,w:3,d:2.25,label:'Recruiting',name:'Recruiting Office'}
};
const themes={
 mountains:{sky:'#98c5d8',haze:'#d9e8e0',far:'#738b91',near:'#465b64',grass:'#628347',light:'#91a961',dark:'#3e623e',rock:'#5a665d',pine:'#315a45',path:'#baa98a',title:'Mountain Highlands'},
 coast:{sky:'#73bed2',haze:'#e6f4dc',far:'#6bb2ca',near:'#468b9d',grass:'#819e61',light:'#b3c18b',dark:'#557a55',rock:'#a39271',pine:'#477952',path:'#d4bc94',title:'Coastal Dunes'},
 desert:{sky:'#b9cad7',haze:'#f5d6ab',far:'#b3785e',near:'#936448',grass:'#be9768',light:'#dcb381',dark:'#9a7752',rock:'#8a6b54',pine:'#6d8258',path:'#e0c49b',title:'Desert Mesa'},
 forest:{sky:'#9abfc3',haze:'#d0e0c9',far:'#759c89',near:'#3b6354',grass:'#517747',light:'#779452',dark:'#345c3c',rock:'#53665b',pine:'#244f3d',path:'#b9a583',title:'Evergreen Forest'},
 plains:{sky:'#99c9de',haze:'#e6e8c9',far:'#b3bb87',near:'#819b6c',grass:'#879e53',light:'#b0bd74',dark:'#647d3e',rock:'#7b8064',pine:'#426950',path:'#d2bd96',title:'Golden Plains'},
 snow:{sky:'#a8cada',haze:'#f0f4ee',far:'#a4bbc9',near:'#718d9c',grass:'#cfdfdf',light:'#edf4f2',dark:'#94b0b3',rock:'#788d95',pine:'#355e58',path:'#cbd4c9',title:'Frozen North'}
};
const P=(x,y,z=0)=>[OX+(x-y)*S,OY+(x+y)*T-z];
const clamp=(x,a,b)=>Math.min(b,Math.max(a,x));
const lerp=(a,b,t)=>a+(b-a)*t;
function rand(seed){return ()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;}}
function polygon(c,pts,fill,stroke,width=1){c.beginPath();pts.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath();if(fill){c.fillStyle=fill;c.fill();}if(stroke){c.lineWidth=width;c.strokeStyle=stroke;c.stroke();}}
function line(c,pts,color,width=1){c.beginPath();pts.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.strokeStyle=color;c.lineWidth=width;c.lineJoin='round';c.lineCap='round';c.stroke();}
function ellipse(c,x,y,rx,ry,col){c.beginPath();c.ellipse(x,y,rx,ry,0,0,Math.PI*2);c.fillStyle=col;c.fill();}
function plane(c,x,y,w,d,col,edge,z=0){polygon(c,[P(x,y,z),P(x+w,y,z),P(x+w,y+d,z),P(x,y+d,z)],col,edge);}
function box(c,x,y,w,d,h,top,left,right,z=0){
 const A=P(x,y,z),B=P(x+w,y,z),C=P(x+w,y+d,z),D=P(x,y+d,z);
 const a=P(x,y,z+h),b=P(x+w,y,z+h),cc=P(x+w,y+d,z+h),dd=P(x,y+d,z+h);
 polygon(c,[D,C,cc,dd],left);polygon(c,[B,C,cc,b],right);polygon(c,[a,b,cc,dd],top);
}
function shadow(c,x,y,w,d){polygon(c,[P(x+.2,y+.1),P(x+w+.55,y+.1),P(x+w+.7,y+d+.25),P(x+.25,y+d+.25)],'#132a2840');}
function tree(c,x,y,size,t,seed=1){const [a,b]=P(x,y),k=size;ellipse(c,a+7*k,b+2*k,15*k,5*k,'#183b2a3c');c.fillStyle='#685846';c.fillRect(a-2*k,b-17*k,4*k,17*k);for(let i=0;i<3;i++){const yy=b-(13+i*13)*k,ww=(17-i*3)*k;polygon(c,[[a-ww,yy],[a,yy-28*k],[a+ww,yy],[a,yy+5*k]],i%2?t.pine:'#294d39');polygon(c,[[a,yy-28*k],[a,yy+5*k],[a+ww,yy]],i%2?'#244b3d':'#203c31');if(t.title==='Frozen North')line(c,[[a-ww*.66,yy-2*k],[a,yy+1*k],[a+ww*.6,yy-2*k]],'#e2eded',2*k);}}
function rock(c,x,y,scale,t){const [a,b]=P(x,y);polygon(c,[[a-11*scale,b],[a-7*scale,b-8*scale],[a+3*scale,b-13*scale],[a+12*scale,b-7*scale],[a+15*scale,b+1*scale],[a+2*scale,b+6*scale]],t.rock);polygon(c,[[a-7*scale,b-8*scale],[a+3*scale,b-13*scale],[a+12*scale,b-7*scale],[a,b-3*scale]],'#b8bca155');}
function path(c,pts,t,width=16){line(c,pts.map(([x,y])=>P(x,y)),t.dark,width+5);line(c,pts.map(([x,y])=>P(x,y)),t.path,width);line(c,pts.map(([x,y])=>P(x,y)),'#f0e2c035',2);}
function mountain(c,points,fill,highlight){polygon(c,points,fill);for(let i=1;i<points.length-1;i++){const a=points[i];if(a[1]<points[i-1][1]&&a[1]<points[i+1][1])polygon(c,[a,[a[0]+25,a[1]+55],[a[0]+8,a[1]+37],[a[0]-13,a[1]+65]],highlight);}}
function landscape(c,t,region){
 const g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,t.sky);g.addColorStop(.48,t.haze);g.addColorStop(1,t.dark);c.fillStyle=g;c.fillRect(0,0,W,H);
 ellipse(c,835,42,30,30,'#fff5cbce');
 if(region==='coast'){const sea=c.createLinearGradient(0,95,0,400);sea.addColorStop(0,'#81c5cc');sea.addColorStop(1,'#397a9b');c.fillStyle=sea;c.fillRect(0,94,W,390);for(let i=0;i<20;i++)line(c,[[i*74%W,118+i*12],[i*74%W+46,118+i*12]],'#d7f4eb69',2);}
 else if(region==='plains'){
  for(const [i,col] of [t.far,t.near,t.dark].entries()){c.beginPath();c.moveTo(0,300);c.lineTo(0,150+i*40);c.bezierCurveTo(190,65+i*45,340,225+i*25,550,135+i*30);c.bezierCurveTo(710,65+i*50,860,200+i*35,1000,110+i*40);c.lineTo(W,300);c.closePath();c.fillStyle=col;c.fill();}
 }else if(region==='desert'){
  polygon(c,[[0,260],[0,126],[67,126],[90,65],[229,65],[254,120],[300,144],[370,144],[393,95],[532,95],[552,156],[674,156],[700,48],[833,48],[859,114],[943,114],[970,85],[1000,85],[1000,275]],t.far);
  polygon(c,[[0,285],[0,205],[142,205],[167,140],[285,140],[309,184],[436,184],[460,123],[557,123],[578,175],[691,175],[718,136],[876,136],[903,192],[1000,192],[1000,310]],t.near);
 }else{
  mountain(c,[[0,200],[0,95],[88,55],[151,132],[246,22],[344,123],[407,48],[500,144],[564,85],[629,145],[725,40],[804,120],[903,41],[1000,110],[1000,245]],t.far,'#eff0de99');
  mountain(c,[[0,270],[0,138],[108,99],[180,188],[284,101],[363,191],[460,114],[546,187],[670,105],[754,181],[872,111],[1000,169],[1000,285]],t.near,'#dce3d833');
 }
 const r=rand(581);
 for(let i=0;i<32;i++){let xx=r()*1000,yy=172+r()*110;ellipse(c,xx,yy,90+r()*110,9+r()*13,'#dbe7d51a');}
 const A=P(0,0),B=P(12,0),C=P(12,12),D=P(0,12);
 polygon(c,[[D[0],D[1]+35],[C[0],C[1]+35],C,D],t.rock);polygon(c,[[B[0],B[1]+30],[C[0],C[1]+35],C,B],t.dark);
 polygon(c,[A,B,C,D],t.grass,'#b2bf7a',2);
 for(let i=0;i<4200;i++){const x=r()*12,y=r()*12,[a,b]=P(x,y);ellipse(c,a,b,0.8+r()*3,0.5+r()*1.5,i%3===0?t.light:i%3===1?'#203c2923':'#ffffff16');}
 for(let i=0;i<34;i++){let x=r()*12,y=r()*12;if(x<.7||x>11.3||y<.7||y>11.3)rock(c,x,y,.35+r()*.6,t);}
 // A shared promenade connects each of the existing facility plots.
 path(c,[[.5,5],[11.5,5]],t,17);path(c,[[6,1],[6,11.7]],t,16);
 path(c,[[3.1,4.4],[3.1,5]],t,10);path(c,[[8.8,4.4],[8.8,5]],t,10);
 path(c,[[2.9,5],[2.9,6.15]],t,10);path(c,[[8.8,5],[8.8,5.65]],t,10);
 path(c,[[6,9.2],[6.3,9.22]],t,8);
 const edges=[[.35,1],[.4,2.5],[.45,4.3],[.35,6.7],[.35,8.6],[.5,10.6],[1.4,11.55],[3.1,11.6],[4.3,11.66],[8.8,11.56],[10.7,11.5],[11.65,10.2],[11.65,8.2],[11.5,6],[11.6,4.3],[11.7,2],[9.8,.5],[7.8,.45],[5.7,.4],[3.8,.4],[1.9,.4]];
 edges.filter(([x,y])=>x+y<12).forEach(([x,y],i)=>tree(c,x,y,.6+r()*.34,t,i));
 return edges.filter(([x,y])=>x+y>=12);
}
function pad(c,p,t,selected){
 const {x,y,w,d}=p;let x0=x-w/2,y0=y-d/2;
 plane(c,x0-.15,y0-.15,w+.3,d+.3,'#273c2b45');
 plane(c,x0,y0,w,d,'#78906255',selected?'#ffe19a':'#e6e7bf80');
 if(selected){plane(c,x0-.08,y0-.08,w+.16,d+.16,null,'#ffe1a0');}
 return [x0,y0];
}
function marks(c,p,type){
 const x=p.x-p.w/2,y=p.y-p.d/2,w=p.w,d=p.d;
 plane(c,x+.12,y+.12,w-.24,d-.24,'#bca17155','#e7cd8a90');
 const r=rand(14);for(let i=0;i<17;i++){const [a,b]=P(x+.3+r()*(w-.6),y+.3+r()*(d-.6));ellipse(c,a,b,2.8,1.4,'#7e6d495e');}
 [[x,y],[x+w,y],[x+w,y+d],[x,y+d]].forEach(([a,b])=>{box(c,a-.05,b-.05,.11,.11,12,'#f9d280','#9e7439','#76542a');});
}
function stadium(c,p,l,kind,t){
 const x=p.x-p.w/2+.18,y=p.y-p.d/2+.18,w=p.w-.36,d=p.d-.36;
 shadow(c,x,y,w,d);box(c,x,y,w,d,5,'#c0bca8','#8b8b75','#6c796c');
 if(kind==='football'){
  const a=x+.22,b=y+.28,ww=w-.44,dd=d-.56;plane(c,a,b,ww,dd,'#367b51','#f4f2d9',5);
  for(let i=0;i<8;i++){if(i%2===0)plane(c,a+i*ww/8,b,ww/8,dd,'#4b9160',null,5);line(c,[P(a+i*ww/8,b,5),P(a+i*ww/8,b+dd,5)],'#f1e6c9c9',1.25);}
  plane(c,a,b,ww/8,dd,'#294c61',null,5);plane(c,a+ww*7/8,b,ww/8,dd,'#294c61',null,5);
  for(let e of [a+.08,a+ww-.08]){let [u,v]=P(e,b+dd/2,5);line(c,[[u,v],[u,v-15],[u-8,v-15],[u-8,v-27]],'#f2d475',2);line(c,[[u,v-15],[u+8,v-15],[u+8,v-27]],'#f2d475',2);}
 } else {
  const a=x+.12,b=y+.13,ww=w-.24,dd=d-.26;plane(c,a,b,ww,dd,'#b77745','#e8dec4',5);
  plane(c,a+.09,b+.09,ww-.18,dd-.18,null,'#f4eee0',5);
  line(c,[P(a+ww/2,b,5),P(a+ww/2,b+dd,5)],'#f5eee3',1.3);const [cx,cy]=P(a+ww/2,b+dd/2,5);c.beginPath();c.ellipse(cx,cy,13,8,0,0,Math.PI*2);c.strokeStyle='#f4e7d4';c.stroke();
  for(const e of [a+.19,a+ww-.19]){plane(c,e-.16,b+dd*.34,.32,dd*.32,'#5c7e82','#f3eee0',5);let [u,v]=P(e,b+dd/2,5);line(c,[[u,v],[u,v-16]],'#e6e4dc',2);line(c,[[u-7,v-16],[u+7,v-16]],'#f4eee4',3);ellipse(c,u,v-13,5,2,'#d57d3f');}
 }
 if(l>=2){for(let j=0;j<l;j++)box(c,x+.08,y-.055-j*.12,w-.16,.11,8+j*2,'#d4d4c9','#8c9b98','#748685');}
 if(l===3){for(const [a,b] of [[x,y],[x+w,y+d]]){const [u,v]=P(a,b);line(c,[[u,v],[u,v-33]],'#536268',3);box(c,a-.18,b-.08,.37,.18,5,'#f1e2b4','#e0d1a0','#839295',30);}}
}
function baseball(c,p,l){
 const x=p.x-p.w/2+.16,y=p.y-p.d/2+.16,w=p.w-.32,d=p.d-.32;
 shadow(c,x,y,w,d);box(c,x,y,w,d,5,'#477c4a','#667b52','#526c50');
 plane(c,x+.08,y+.08,w-.16,d-.16,'#558d55','#c6dcb5',5);
 const h=[x+w*.18,y+d*.82],f=[x+w*.18,y+d*.31],s=[x+w*.68,y+d*.31],th=[x+w*.68,y+d*.82];
 polygon(c,[h,f,s,th].map(v=>P(...v,5)),'#b8915e','#ead3a6');plane(c,x+w*.25,y+d*.39,w*.34,d*.35,'#5b975d',null,5);
 line(c,[P(...h,5),P(x+w*.18,y+.08,5)],'#f8ebcb',1.5);line(c,[P(...h,5),P(x+w-.08,y+d*.82,5)],'#f8ebcb',1.5);
 for(const [a,b] of [h,f,s,th])plane(c,a-.065,b-.065,.13,.13,'#fff0ce',null,6);
 let [u,v]=P(x+w*.43,y+d*.56,5);ellipse(c,u,v,8,4,'#bb9261');
 if(l>=2)box(c,x+.3,y+d-.08,w-.6,.22,10,'#d5d5c6','#8e9c92','#708779');
 if(l===3){box(c,x+w-.55,y+.1,.35,.72,19,'#dddfcf','#a8b6ae','#7b9089');}
}
function lodge(c,p,l,kind){
 const w=p.w*(.52+.108*l),d=p.d*(.49+.1*l),x=p.x-w/2,y=p.y-d/2, h=25+9*l;
 const face=kind==='recovery'?'#d9c5a2':'#e8d1a7',side=kind==='recovery'?'#a39377':'#b39b77',roof=kind==='recovery'?'#476c65':'#a45942';
 shadow(c,x,y,w,d);box(c,x-.08,y-.08,w+.16,d+.16,4,'#c9c4af','#a49f89','#858c80');
 box(c,x,y,w,d,h,face,face,side,4);
 // Roof ridge and eaves.
 const z=h+4,peak=z+14;
 polygon(c,[P(x-.08,y-.09,z),P(x+w+.08,y-.09,z),P(x+w+.08,y+d/2,peak),P(x-.08,y+d/2,peak)],roof);
 polygon(c,[P(x-.08,y+d/2,peak),P(x+w+.08,y+d/2,peak),P(x+w+.08,y+d+.09,z),P(x-.08,y+d+.09,z)],kind==='recovery'?'#5e837b':'#b76d4f');
 polygon(c,[P(x+w+.08,y-.09,z),P(x+w+.08,y+d+.09,z),P(x+w+.08,y+d/2,peak)],side);line(c,[P(x-.08,y+d/2,peak),P(x+w+.08,y+d/2,peak)],'#d6c6a8',1.6);
 for(let i=0;i<l+2;i++){const a=x+(i+.4)*w/(l+2),b=a+.11;polygon(c,[P(a,y+d,12),P(b,y+d,12),P(b,y+d,24),P(a,y+d,24)],'#405d64','#f1e2c3');}
 const mid=x+w*.5;polygon(c,[P(mid-.12,y+d,4),P(mid+.12,y+d,4),P(mid+.12,y+d,24),P(mid-.12,y+d,24)],'#4a514f','#dfcfaa');
 if(l>=2){box(c,x+w*.12,y+d-.12,w*.76,.45,5,'#d2cdb8','#a29e8a','#898e80');}
 if(l===3)box(c,x+w*.72,y+.2,.3,.3,15,'#c0bd9f','#a2a08b','#858f78',z);
 const [a,b]=P(x+w*.5,y+d,z-7);if(kind==='recovery'){line(c,[[a-4,b],[a+4,b]],'#b34442',3);line(c,[[a,b-4],[a,b+4]],'#b34442',3);}else{line(c,[[a-7,b],[a+7,b]],'#4d6870',3);}
}
function fountain(c){const [x,y]=P(6,5.04);ellipse(c,x,y,20,12,'#8b968a');ellipse(c,x,y-3,17,10,'#d2d6c1');ellipse(c,x,y-4,14,8,'#5499ad');ellipse(c,x,y-11,4,4,'#c1d4d0');line(c,[[x,y-12],[x,y-22]],'#b5e6e1',2);}
function person(c,x,y,color,phase){const [a,b]=P(x,y);ellipse(c,a,b,4,2,'#182e2948');let q=Math.sin(phase)*2;line(c,[[a,b-5],[a-q,b]],'#1b2a33',2);line(c,[[a,b-5],[a+q,b]],'#233946',2);line(c,[[a,b-11],[a,b-5]],color,4);ellipse(c,a,b-14,2.6,2.7,'#e7bd94');}
function building(c,id,p,l,t){if(!l){marks(c,p,id);return;}if(id==='football'||id==='court')stadium(c,p,l,id,t);else if(id==='baseball')baseball(c,p,l);else lodge(c,p,l,id);}
function construction(c,p,prev,next,t,progress){
 const x=p.x-p.w/2+.2,y=p.y-p.d/2+.2,w=p.w-.4,d=p.d-.4;
 if(progress<.56){building(c,Object.keys(plots).find(k=>plots[k]===p),p,prev,t);for(const [a,b] of [[x,y],[x+w,y],[x+w,y+d],[x,y+d]]){const [u,v]=P(a,b);line(c,[[u,v],[u,v-29]],'#e3bc63',3);}line(c,[P(x,y,29),P(x+w,y,29),P(x+w,y+d,29),P(x,y+d,29),P(x,y,29)],'#e3bc63',2);
 const [a,b]=P(p.x,p.y);line(c,[[a-25,b-5],[a-25,b-65],[a+23,b-65]],'#f2c258',4);line(c,[[a+14,b-65],[a+14,b-27-9*Math.sin(progress*8)]],'#f2c258',2);
 }else{building(c,Object.keys(plots).find(k=>plots[k]===p),p,next,t);for(let i=0;i<7;i++){const [a,b]=P(p.x+Math.cos(i)*.8,p.y+Math.sin(i)*.8);const alpha=Math.max(0,1-progress);ellipse(c,a,b-20-(progress-.56)*35,3,3,'rgba(255,227,150,'+alpha+')');}}
}
let frame=0, active=null, build=null, styles=false;
function noteBuild(id,prev,next){build={id,prev,next,at:performance.now()};}
function mount(host,model){
 if(!host)return;const existing=active;if(existing)cancelAnimationFrame(frame);
 const t=themes[model.region]||themes.mountains, canvas=document.createElement('canvas');
 canvas.width=W;canvas.height=H;canvas.setAttribute('aria-hidden','true');
 host.innerHTML='';host.className='living-campus';host.setAttribute('aria-label','Interactive campus world');
 const top=document.createElement('div');top.className='world-top';const title=document.createElement('span');title.textContent=t.title;const notice=document.createElement('span');notice.textContent='LIVE CAMPUS';top.append(title,notice);
 const stage=document.createElement('div');stage.className='world-scene';stage.append(canvas);
 const summary=document.createElement('p');summary.className='world-hint';summary.textContent='Tap a facility to build or upgrade. All programs share the same academy funds.';
 const footer=document.createElement('div');footer.className='world-footer';
 const status=document.createElement('div');status.className='world-status';status.setAttribute('role','status');status.setAttribute('aria-live','polite');
 const quick=document.createElement('button');quick.type='button';quick.className='world-build';const cost=model.cost;
 quick.textContent=cost===undefined?'Max level':(model.levels[model.selected]?'Upgrade':'Build')+' · '+cost;
 quick.disabled=cost===undefined||model.funds<cost;quick.setAttribute('aria-label',quick.textContent+' campus funds');quick.onclick=()=>model.build(model.selected);
 footer.append(status,quick);host.append(top,stage,footer,summary);
 Object.entries(plots).forEach(([id,p])=>{
  const btn=document.createElement('button');btn.type='button';btn.className='world-pin';btn.dataset.facility=id;
  const level=model.levels[id]||0;btn.setAttribute('aria-pressed',String(id===model.selected));btn.setAttribute('aria-label',p.name+', '+(level?'level '+level:'available to build'));
  const name=document.createElement('b');name.textContent=p.label;const small=document.createElement('small');small.textContent=level?'LV '+level:'＋ BUILD';btn.append(name,small);
  const [x,y]=P(p.x,p.y+p.d/2+.32);btn.style.left=(x/W*100)+'%';btn.style.top=(y/H*100)+'%';
  btn.onclick=()=>model.select(id);stage.append(btn);
 });
 const ctx=canvas.getContext('2d');if(!ctx){host.hidden=true;return;}
 if(!styles){styles=true;const style=document.createElement('style');style.textContent=`
 .living-campus{margin:16px 0;border:1px solid #617b78;background:#132a30;border-radius:18px;overflow:hidden;box-shadow:0 15px 30px #0003}
 .world-top{display:flex;justify-content:space-between;align-items:center;gap:10px;padding:12px 15px;font-size:13px;color:#cee2d7;font-weight:750;background:#172e36}
 .world-top span:last-child{font-size:10px;letter-spacing:.12em;color:#c9d9b1}
 .world-scene{position:relative;overflow:hidden;background:#52785e;isolation:isolate}
 .world-scene canvas{width:100%;height:auto;display:block}
 .world-pin{position:absolute;transform:translate(-50%,-50%);display:flex;align-items:center;justify-content:center;gap:5px;min-height:42px;padding:7px 9px;margin:0;background:#172e30e8;color:#f7f0d8;border:1px solid #d4d9bd8c;border-radius:8px;box-shadow:0 4px 10px #102c2b55;font-size:12px;white-space:nowrap;line-height:1.1}
 .world-pin small{color:#b3d9b8;font-size:9px;font-weight:800;white-space:nowrap}.world-pin[aria-pressed="true"]{background:#f2d18a;color:#142b32;border:2px solid #fff0c0;z-index:4}.world-pin[aria-pressed="true"] small{color:#274c47}
 .world-pin:focus-visible{outline:3px solid white;outline-offset:2px}.world-hint{padding:0 15px 12px;font-size:12px;margin:6px 0;color:#c2d2c5}
 .world-footer{display:flex;justify-content:space-between;align-items:center;gap:10px;padding:10px 12px 0}.world-status{font-size:13px;font-weight:700;color:#f6d58c;min-height:22px;flex:1}.world-build{white-space:nowrap;margin:0;font-size:13px;padding:11px 12px;min-height:44px}
 .world-classic summary{cursor:pointer;padding:12px;color:#e4c078;font-weight:750}.world-classic .campus-map{margin-top:6px}
 @media(max-width:500px){.world-pin{flex-direction:column;gap:3px;min-height:44px;padding:4px 6px;font-size:10px}.world-pin small{font-size:8px}.world-top{padding:10px 12px}.world-hint{font-size:11px}}
 `;document.head.append(style);}
 const back=document.createElement('canvas');back.width=W;back.height=H;const bc=back.getContext('2d');const foreground=landscape(bc,t,model.region);
 const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
 active={host};let lastTime=0;
 function draw(now){
  if(!host.isConnected||active.host!==host)return;
  if(now-lastTime<30&&!reduced){frame=requestAnimationFrame(draw);return;}lastTime=now;
  ctx.drawImage(back,0,0);
  for(const [id,p] of Object.entries(plots))pad(ctx,p,t,id===model.selected);
  fountain(ctx);
  // Draw from north to south for consistent isometric depth.
  const items=Object.entries(plots).map(([id,p])=>({id,p,depth:p.x+p.y}));foreground.forEach(([x,y],i)=>items.push({tree:[x,y],depth:x+y,seed:i+42}));
  for(let i=0;i<6;i++){const phase=(now/8500+i*.173)%1,forward=i%2===0, x=forward?lerp(1,11,phase):6,y=forward?5:lerp(1,11,phase);items.push({person:[x,y,i],depth:x+y});}
  items.sort((a,b)=>a.depth-b.depth);
  let currentBuild=build&&now-build.at<2600&&!reduced?build:null;
  for(const it of items){if(it.tree){tree(ctx,...it.tree,.76,t,it.seed);continue;}if(it.person){person(ctx,it.person[0],it.person[1],['#dbb75c','#e4e7d9','#456e94'][it.person[2]%3],now/100);continue;}if(currentBuild&&it.id===currentBuild.id){construction(ctx,it.p,currentBuild.prev,currentBuild.next,t,clamp((now-build.at)/2600,0,1));}else building(ctx,it.id,it.p,model.levels[it.id]||0,t);}
  const selected=plots[model.selected],level=model.levels[model.selected]||0;
  const message=currentBuild?'Construction underway · '+plots[currentBuild.id].name: selected.name+' · '+(level?'Level '+level+' / 3':'Ready to build');if(status.textContent!==message)status.textContent=message;
  if(!reduced||currentBuild)frame=requestAnimationFrame(draw);
 }
 stage.addEventListener('click',e=>{if(e.target!==canvas)return;const rect=canvas.getBoundingClientRect(),u=(e.clientX-rect.left)/rect.width*W,v=(e.clientY-rect.top)/rect.height*H;const a=(u-OX)/S,b=(v-OY)/T;const x=(a+b)/2,y=(b-a)/2;let found=Object.entries(plots).find(([id,p])=>Math.abs(x-p.x)<p.w/2+.1&&Math.abs(y-p.y)<p.d/2+.1);if(found)model.select(found[0]);});
 draw(performance.now());
}
window.CampusWorld={mount,noteBuild};
})();
