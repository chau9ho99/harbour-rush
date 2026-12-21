// Run the built game's traffic controller with the player at the starting grid.
// Only replace the animation loop for the duration of this browser test.
const fs=require('fs'),{chromium}=require('playwright-core'),assert=require('node:assert/strict');
function audit(seconds){
 hl(false);
 const first=zn.filter(b=>b.stop26);
 const test=[first.find(b=>b.dir===1),first.find(b=>b.dir===-1),stands14[0]];
 const logs=test.map((b,i)=>({bay:'ABC'[i],events:[],minKerb:99,maxSlip:0}));
 let last=test.map(()=>null),arcHits=0;
 const hz=120,num=Math.floor(seconds*hz);
 const f=n=>+n.toFixed(3);
 for(let k=1;k<=num;k++){
   Ny(1/hz);
   for(let j=0;j<test.length;j++){
     const b=test[j],entry=logs[j],p=j===2?b:Pt(b.d,b.offset);
     const d=stands16[j][0],gap=(stands16[j][1]-p.z)*d+2.43;
     const sp=Math.abs(b.speed),x=Math.abs(p.x),a=j===2?p.h:b.stop26.angle;
     if(j===2&&(p.z> -210.2||p.z< -372.6)){
        const c=Math.cos(a),s=Math.sin(a);
        for(let l of [-5.5,5.5])for(let w of [-1.275,1.275]){
          const X=p.x+w*c+l*s,Z=p.z+w*s-l*c;
          if(Math.abs(X)>10.6||Math.abs(X)<1.3&&islands14.some(([t,u])=>Z>=t&&Z<=u))arcHits++
        }
     }
     if(Math.abs(gap)>36||p.x*d<0)continue;
     entry.minKerb=Math.min(entry.minKerb,10.6-x-1.275*Math.abs(Math.cos(a))-5.5*Math.abs(Math.sin(a)));
     if(last[j]&&last[j].k===k-1)entry.maxSlip=Math.max(entry.maxSlip,Math.abs(p.x-last[j].x));
     last[j]={x:p.x,k};
     const prev=entry.events.at(-1);
     const state=gap>29?'cruise':b.hold>0&&sp<.001?'stopped':gap< -26?'merged':gap<-.27||(j===2?b.served:b.stop26.served)&&b.hold===0&&gap<.25?'depart':'approach';
     if(prev?.state!==state)entry.events.push({state,sec:f(k/hz),x:f(p.x),z:f(p.z),speed:f(sp),stops:b.stops});
   }
 }
 for(const l of logs){l.minKerb=f(l.minKerb);l.maxSlip=f(l.maxSlip)}
 hl(false);
 return {seconds,hz,arcHits,reset:[...test.map(x=>x.stops)],logs}
}
(async()=>{
 const [, ,src,dest,seconds='90']=process.argv;
 const br=await chromium.launch({executablePath:process.env.CHROMIUM||'/usr/bin/chromium',args:['--no-sandbox','--enable-unsafe-swiftshader','--use-angle=swiftshader','--disable-dev-shm-usage']});
 try{
   const p=await br.newPage({viewport:{width:540,height:320}});
   const text=fs.readFileSync(src,'utf8').replace('requestAnimationFrame(ld);})();',()=>('window.check26='+audit+';})();'));
   p.on('pageerror',e=>console.error(e.message));
   await p.route('http://localhost:3265/**',r=>{
     const f=new URL(r.request().url()).pathname.slice(1);
     if(r.request().resourceType()==='document')return r.fulfill({contentType:'text/html',body:text});
     if(f.startsWith('assets/')&&fs.existsSync(f))return r.fulfill({path:f});
     return r.fulfill({status:404,body:''})
   });
   await p.goto('http://localhost:3265/');
   await p.waitForFunction(()=>typeof window.check26==='function',null,{timeout:120000});
   const result=await p.evaluate(n=>check26(n),Number(seconds));
   result.version=await p.locator('meta[name=harbour-rush-build]').getAttribute('content');
   fs.writeFileSync(dest,JSON.stringify(result,null,2)+'\n');
   for(const log of result.logs){
     const stop=log.events.find(v=>v.state==='stopped'),exit=log.events.find(v=>v.state==='depart'),merge=log.events.find(v=>v.state==='merged');
     console.log(log.bay,stop,exit,merge,log.minKerb,log.maxSlip);
     assert(stop&&exit&&merge&&Math.abs(stop.x)>8.8&&exit.sec-stop.sec>6.2&&Math.abs(Math.abs(merge.x)-(log.bay==="C"&&result.version!=="26.2.0-nathan"?8.18:6.49))<.022);
     assert(log.minKerb>0&&log.maxSlip<.028)
   }
   assert.deepEqual(result.reset,[0,0,0]);assert.equal(result.arcHits,0);
   assert(result.seconds<85||result.logs[2].events.filter(v=>v.state==='stopped').length>=2);
   console.log('PASS');
 }finally{await br.close()}
})().catch(e=>{console.error(e);process.exit(1)})
