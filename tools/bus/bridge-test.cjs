// Mounted inside a copy of the game. The test drives the same physics
// function as the free-roam controls, with no renderer between substeps.
const fs=require('fs'),assert=require('node:assert/strict'),{chromium}=require('playwright-core');
function checkBridge(){
 const hz=120,dt=1/hz,players=[],f=n=>+n.toFixed(3);
 for(const time of [0,5,10,14,16,18,20,23,40,51,57,63,76]){
   hl(false);bn=true;
   for(let k=0;k<time*hz;k++)Ny(dt);
   Gm({x:-5.36,h:0,z:-293});
   let slide=0,k=0;
   while(I.z>-354.2&&k<8*hz){
     sn=time+(++k)*dt;
     ky(dt,true,false,false,0);slide=Math.max(slide,Math.abs(I.x+5.36))
   }
   players.push({time,duration:f(k*dt),z:f(I.z),maxLateralDrift:f(slide),maxDamage:f(Math.max(...damage25))})
 }
 hl(false);bn=true;
 Gm({x:taxis26.at(-1).x,z:-307,h:0});
 for(let k=0;k<365;k++)ky(dt,true,false,false,0);
 const contact={z:f(I.z),speed:f(I.v),damage:[...damage25].map(f)};
 const walks=[];
 for(const [j,w] of routeWalk26.entries()){
   let low=99,high=-99,drift=0,gap=99;
   const crowd=Um.filter(person=>person.path26===w),m=crowd.length;
   for(let i=0;i<=1500;i++){
      const points=crowd.map(p=>arcWalk26(w,p.time26+w.pace*i*.1));
      for(let n=0;n<m;n++){
         const [x,y,z]=points[n];
         if(!i)drift+=Math.hypot(x-arcWalk26(w,crowd[n].time26+w.pace*1.5)[0],z-arcWalk26(w,crowd[n].time26+w.pace*1.5)[2]);
         low=Math.min(y,low);high=Math.max(high,y);
         for(let v=n+1;v<m;v++)gap=Math.min(gap,Math.hypot(x-points[v][0],z-points[v][2]))
      }
   }
   walks.push({route:j,count:m,minY:f(low),maxY:f(high),meanDisplacement1_5s:f(drift/m),minDistance:f(gap)})
 }
 // Check northbound and southbound conflicts, including where the rear
 // of the bus swings out on the U-turn. Use enclosing axis-aligned boxes.
 hl(false);
 const crossing={duration:480,passages:0,overlaps:0,minAxisGap:100,delayed:0,times:[]};
 let previous=0;
 for(let k=1;k<=crossing.duration*hz;k++){
   Ny(dt);
   const b=stands14[0],z=b.z+363;
   if(z*previous<0){
      crossing.passages++;
      crossing.times.push({sec:f(k*dt),x:f(b.x),speed:f(b.speed)})
   }
   previous=z;
   if(Math.abs(z)>18)continue;
   const c=Math.abs(Math.cos(b.h)),s=Math.abs(Math.sin(b.h));
   const width=1.275*c+5.5*s,length=5.5*c+1.275*s;
   for(const a of zn){
      const v=Pt(a.d,a.offset),dx=Math.abs(v.x-b.x),dz=Math.abs(v.z-b.z);
      if(a.brakeFor==='footbridge'&&a.braking)crossing.delayed++;
      if(dx>14||dz>14)continue;
      const u=Math.abs(Math.cos(v.h)),w=Math.abs(Math.sin(v.h));
      const gap=Math.max(dx-width-u*a.w-w*a.l,dz-length-w*a.w-u*a.l);
      if(gap<=0)crossing.overlaps++;
      if(gap<crossing.minAxisGap){
        crossing.minAxisGap=gap;
        crossing.closest={sec:f(k*dt),bus:[f(b.x),f(b.z)],other:[f(v.x),f(v.z)],kind:a.kind};
      }
   }
 }
 crossing.minAxisGap=f(crossing.minAxisGap);
 crossing.vehicleSecondsYielding=f(crossing.delayed/hz);
 delete crossing.delayed;
 return {hz,players,contact,walks,crossing,cabs:taxis26,clearance:f(over26.top-.721-.111/2)}
}
(async()=>{
 const [,,file,path]=process.argv;
 const br=await chromium.launch({executablePath:process.env.CHROMIUM||'/usr/bin/chromium',args:['--no-sandbox','--enable-unsafe-swiftshader','--use-angle=swiftshader','--disable-dev-shm-usage']});
 try{
   const p=await br.newPage({viewport:{width:540,height:320}});
   const text=fs.readFileSync(file,'utf8').replace('requestAnimationFrame(ld);})();',()=>('window.check26='+checkBridge+';})();'));
   p.on('pageerror',e=>console.error(e.message));
   await p.route('http://localhost:3265/**',r=>{
     const f=new URL(r.request().url()).pathname.slice(1);
     if(r.request().resourceType()==='document')return r.fulfill({contentType:'text/html',body:text});
     if(f.startsWith('assets/')&&fs.existsSync(f))return r.fulfill({path:f});
     return r.fulfill({status:404,body:''})
   });
   await p.goto('http://localhost:3265/');
   await p.waitForFunction(()=>typeof window.check26==='function',null,{timeout:120000});
   const result=await p.evaluate(()=>check26());
   result.version=await p.locator('meta[name=harbour-rush-build]').getAttribute('content');
   fs.writeFileSync(path,JSON.stringify(result,null,2)+'\n');
   console.log(result);
   for(const run of result.players)assert(run.maxLateralDrift<.02&&run.z<-354&&run.maxDamage===0);
   for(const w of result.walks)assert(w.minDistance>.45&&w.meanDisplacement1_5s>.5);
   assert(result.clearance>4.4&&result.contact.z>-320&&Math.max(...result.contact.damage)>0);
   assert(result.crossing.overlaps===0&&result.crossing.passages>=12&&result.crossing.vehicleSecondsYielding>0);
   console.log('PASS');
 }finally{await br.close()}
})().catch(e=>{console.error(e);process.exit(1)})
