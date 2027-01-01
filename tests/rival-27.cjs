// Run from repository root. Exercise the game's actual fixed-step AI in Chromium.
const fs=require('node:fs'), assert=require('node:assert/strict');
const {chromium}=require('playwright-core');
function inspect(){
 window.rivalTest=()=>{
  hl(true);
  bn=true;
  const dt=1/120, contacts=new Set(), count=zn.length;
  // Also test oriented footprints in world space. A transverse vehicle
  // at Argyle can be more than a kilometre away in lap coordinates.
  const footprints=new Set();
  function overlaps(a,b){
    const dx=a.x-b.x,dz=a.z-b.z,c=Math.abs(Math.cos(a.h-b.h)),s=Math.abs(Math.sin(a.h-b.h));
    for(const [p,q] of [[a,b],[b,a]]){
      if(Math.abs(dx*Math.sin(p.h)-dz*Math.cos(p.h))>=p.l+c*q.l+s*q.w||
        Math.abs(dx*Math.cos(p.h)+dz*Math.sin(p.h))>=p.w+c*q.w+s*q.l)return false;
    }
    return true;
  }
  // These parked services are off the course. Check them independently
  // against every moving footprint, including transverse traffic.
  const bays=stops294.map(b=>({x:b.x,z:-191+b.side*9.74,h:-b.side*Math.PI/2,
    l:b.mini?3.47:5.5,w:b.mini?1.04:1.275}));
  const bayContacts=new Set(),directions=new Set();
  function checkBays(p,l,w,id){
    if(Math.abs(p.z+191)>20||p.x<26||p.x>161)return;
    for(const b of bays){
      if(Math.abs(p.x-b.x)<13&&overlaps({...p,l,w},b))bayContacts.add(id)
    }
  }
  let peak=0,elapsed=0,step=0,gates=0;
  const times=[];
  for(;elapsed<240&&ae.d<Sn;elapsed+=dt){
   const last=ae.d;
   ni+=dt; Ny(dt); Oy(dt);
   step=Math.max(step,ae.d-last);
   if(last<Qi[gates]&&ae.d>=Qi[gates]){
     times.push([splits16[gates][1],+(elapsed+dt*(Qi[gates]-last)/(ae.d-last)).toFixed(4)]);
     gates++;
   }
   const me={...Pt(ae.d,ae.o),l:2.8,w:1};
   peak=Math.max(peak,ae.v);
   checkBays(me,me.l,me.w,'rival');
   for(const car of zn){
    const pos=Pt(car.d,car.offset);
    checkBays(pos,car.l,car.w,car.idx);
    if(pos.leg===route29.argyle&&Math.abs(car.speed)>1)directions.add(car.dir);
    if(Math.abs(qs(car.d-ae.d))<17||Math.abs(me.x-60)<17&&Math.abs(me.z+191)<17){
      const other={...Pt(car.d,car.offset),l:car.l,w:car.w};
      if(overlaps(me,other))footprints.add(car.idx)
    }
    if(Math.abs(qs(car.d-ae.d))<car.l+2.8&&Math.abs(car.offset-ae.o)*Pt(ae.d).scale<car.w+1)
     contacts.add([Math.round(ae.d/10),car.kind,Math.round(ae.o),Math.round(car.offset),Math.round(car.speed)].join('/'));
   }
  }
  const lap={bayContacts:[...bayContacts],directions:[...directions],peak,elapsed,step,times,footprints:[...footprints],contacts:[...contacts],distance:ae.d,length:Sn,count};
  // Place a slow car on the normal line and repeat with all exits blocked.
  function pass(blocked,player,vehicle={w:1,l:2.5,speed:9}){
   const straight=fn.slice(0,track16).filter(s=>!s.r).sort((a,b)=>b.l-a.l)[0];
   const start=straight.s-Hs+15;
   Object.assign(ae,{d:start,v:39,o:-2.24,goal:-2.24,lat:0,think:0});
   ts=false;ei=start+player;
   zn.length=0;
   for(const offset of blocked?[-6.35,-2.24,2.24,6.35]:[-2.24])
    zn.push({offset,d:start+90,w:vehicle.w,l:vehicle.l,speed:vehicle.speed});
   let minGap=Infinity,maxStep=0,firstMove=null;
   for(let frame=0;frame<(vehicle.speed?600:960);frame++){
    const before=ae.o;
    for(const car of zn)car.d+=car.speed*dt;
    Oy(dt);
    maxStep=Math.max(maxStep,Math.abs(ae.o-before));
    if(firstMove===null&&Math.abs(ae.o+2.24)>.1)firstMove=zn[0].d-ae.d;
    for(const car of zn){
     if(Math.abs(ae.o-car.offset)*Pt(ae.d).scale<car.w+1)
      minGap=Math.min(minGap,Math.abs(car.d-ae.d)-car.l-2.8);
    }
   }
   return {lead:ae.d-zn[0].d,minGap,maxStep,firstMove,speed:ae.v};
  }
  const report={lap,open:pass(false,300),behind:pass(false,-300),blocked:pass(true,300)};
  // Use each production collision envelope against a stationary queue.
  report.stopped={};
  for(const [kind,[l,w]] of Object.entries({...sizes282,mini:[3.47,1.04],bus:[5.5,1.275]})){
    const vehicle={l,w,speed:0};
    report.stopped[kind]={open:pass(false,300,vehicle),blocked:pass(true,300,vehicle)};
  }
  return report;
 };
}
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM||'/usr/bin/chromium',args:['--no-sandbox','--enable-unsafe-swiftshader','--use-angle=swiftshader']});
 try{
  const page=await browser.newPage({viewport:{width:360,height:600}});
  page.on('pageerror',console.error);
  const html=fs.readFileSync('index.html','utf8').replace('requestAnimationFrame(ld);})();',()=> '('+inspect+')();})();');
  await page.route('http://127.0.0.1:8787/**',route=>{
   const path=new URL(route.request().url()).pathname;
   if(path==='/')return route.fulfill({body:html,contentType:'text/html'});
   if(path.startsWith('/assets/'))return route.fulfill({path:'.'+path});
   return route.fulfill({status:204});
  });
  await page.goto('http://127.0.0.1:8787/',{timeout:120000});
  await page.waitForFunction(()=>window.rivalTest!==undefined,null,{timeout:120000});
  const report=await page.evaluate(()=>window.rivalTest());
  console.log(JSON.stringify(report,null,2));
  const {lap,open,behind,blocked}=report;
  assert(lap.distance>=lap.length&&lap.elapsed<200&&lap.peak===53);
  assert.equal(lap.count,77);
  assert.deepEqual(lap.bayContacts,[]);
  assert.equal(lap.directions.length,2);
  assert.deepEqual(lap.contacts,[]);
  assert.deepEqual(lap.footprints,[]);
  assert.equal(lap.times.length,16);
  assert(lap.step<.55);
  assert.deepEqual(open,behind);
  for(const {open,blocked} of Object.values(report.stopped)){
    assert(open.lead>8&&open.minGap>0&&open.firstMove>45);
    assert(blocked.lead<0&&blocked.minGap>0&&blocked.speed<.15);
    assert(Math.max(open.maxStep,blocked.maxStep)<=5.35/120+1e-9);
  }
  assert(open.lead>6&&open.firstMove>45&&open.minGap>0);
  assert(blocked.lead<0&&blocked.minGap>0&&blocked.speed<15);
  assert(Math.max(open.maxStep,blocked.maxStep)<=5.35/120+1e-9);
 }finally{await browser.close()}
})();
