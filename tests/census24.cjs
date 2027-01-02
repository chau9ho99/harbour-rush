// Run from the repository root. Read the actual pedestrian roster and test
// transformations for 24 simulated seconds. The renderer itself is not timed.
const fs=require('node:fs'),assert=require('node:assert/strict'),{chromium}=require('playwright-core');
async function test(){
 const street=Um.filter(a=>!a.inside24),group=street.filter(a=>a.party24);
 const types=a=>({
  people:a.length, waiting:a.filter(b=>b.wait).length,walking:a.filter(b=>!b.wait).length,
  coats:new Set(a.map(b=>b.c)).size, umbrellas:a.filter(b=>b.umbrella).length, bags:a.filter(b=>b.carry).length,
  phones:a.filter(b=>b.phone).length,
  heightScale:[Math.min(...a.map(b=>b.size)),Math.max(...a.map(b=>b.size))],
  walkPace:[Math.min(...a.filter(b=>!b.wait).map(b=>b.pace24)),Math.max(...a.filter(b=>!b.wait).map(b=>b.pace24))]
 });
 const eyes=[[46,-193,95,-193],[103,-192,154,-192],[-20.46,-194.243,-20.427,-204],[722.2,-365,722.21,-244],[155.1,-186,152.6,-203],[0,-162,0,-206],[113.1,-404,109,-397],[121,-65,121,-35],[115,-48,113,-39]];
 const stats={street:types(street),parties:types(group),inside:Um.length-street.length,checks:0,maxPeople:0};
 // Check the final world-space geometry, including the projecting signs.
 stats.landmarks={};
 for(const [name,clearance,lo,hi] of [
   ['Argyle • Langham Place',(x,z)=>z+182.7,64,114.4],
   ['Fa Yuen • Sneakers Street',(x,z)=>Math.abs(x-179)-4.3,-182.7,-88.9],
   ['Tung Choi • Goldfish Street',(x,z)=>Math.abs(x-120)-5.6,-355.7,-301.6]
 ]){
   const mesh=di.children.find(m=>m.name===name);
   if(!mesh)throw Error('Missing '+name);
   const p=mesh.geometry.getAttribute('position');
   let gap=Infinity;
   for(let i=0;i<p.count;i++){
     const x=p.getX(i),z=p.getZ(i),along=name.startsWith('Argyle')?x:z;
     if(!(along>lo&&along<hi))throw Error(name+' extends into a junction');
     gap=Math.min(gap,clearance(x,z))
   }
   if(!(gap>0&&gap<4))throw Error(name+' kerb gap '+gap);
   if(name==='Argyle • Langham Place'){
     const bounds=mesh.geometry.boundingBox;
     if(bounds.max.y<210||bounds.min.x<=64||bounds.max.x>=114.4)
       throw Error('Langham Place height or street clearance');
     // Regression for the old 130 m cull and the four lots penetrating the mall.
     for(const x of [-94,0,54]){
       rn.position.set(x,1.41,-191);rn.lookAt(80,12,-177);showPlaces17();
       if(!mesh.visible||!mallInView296(rn))throw Error('Missing Langham Place from x='+x)
     }
     for(const [axis,t,side] of lots8){
       const front=axis.x+side*14.5;
       if(front>64&&front<114.4&&-t> -180&&-t< -136)
         throw Error('Tenement overlaps the mall')
     }
     rn.position.set(-2.24,1.41,-155);rn.lookAt(-2.24,1.15,-166);
     if(mallInView296(rn))throw Error('Tower drawn outside the opening driver view');
     stats.towerHeight=bounds.max.y
   }
   stats.landmarks[name]=gap
 }
 // Check the actual merged stock and trim vertices, including distant stalls.
 const booths=di.children.filter(m=>m.material?.uniforms?.goods293);
 if(booths.length){
   const browsers=street.filter(a=>a.market293);
   let edge=Infinity,setback=Infinity;
   const checkFootprint=(x,z,road)=>{
     if(Math.abs(x-road)>10||z< -154||z>98||Math.abs(z+85)<5.8||Math.abs(z-14)<8.7)
       throw Error('Market display outside inner street '+[x,z,road]);
     setback=Math.min(setback,z+191-8.3)
   };
   for(const m of booths){
     const positions=m.geometry.getAttribute('position');
     for(let i=0;i<positions.count;i++){
       edge=Math.min(edge,Math.abs(positions.getX(i)-120));
       checkFootprint(positions.getX(i),positions.getZ(i),120)
     }
   }
   if(booths.length!==2||!(edge>=5.6))throw Error('Stall inside driving lane');
   if(!browsers.length||browsers.some(a=>Math.abs(a.x-120)<5.84))throw Error('Market shopper placement');
   let faYuen=0;
   for(const batch of Nh)for(const a of batch.items){
     const tile=batch.paint[a.i+3];
     if(tile>=914&&tile<=925&&!batch.block16){
        checkFootprint(a.x,a.z,179);
        if(a.z<14)throw Error('Stall in Sneakers Street shop row');
        faYuen++
     }
   }
   if(!faYuen||marketBays294.length!==50)throw Error('Missing market displays');
   for(const x of [0,60,120,179]){
     rn.position.set(x,1.41,-191);showMarket293();
     if(booths.some(m=>m.visible))throw Error('Market rendered on Argyle');
   }
   rn.position.set(121,1.41,-43);showMarket293();
   if(booths.some(m=>!m.visible))throw Error('Market missing on Tung Choi');
   const queues=stops294.map(({x,side,half})=>street.filter(a=>a.argyle294&&
     Math.abs(a.x-x+side*(half+3.8))<3&&(a.z+191)*side>8.3).length);
   if(queues.some(n=>n<3))throw Error('Missing Argyle passengers '+queues);
   stats.market={edge,setback,faYuen,queues,browsers:browsers.length};
   rn.position.set(-2.24,1.41,-155);showMarket293();
   if(booths.some(m=>m.visible))throw Error('Market rendered at opening');
 }
 for(let [x,z,a,b] of eyes){
   rn.position.set(x,1.63,z);rn.lookAt(a,1.5,b);rn.updateMatrixWorld(true);
   for(let i=0;i<48;i++){
      sn=i*.5;wy();let count=0;
      for(let m of crowd15){
        if(m.count<0||m.count>m.instanceMatrix.count)throw Error('Pedestrian capacity');
        if(m.geometry.attributes.wardrobe24)count+=m.count;
        for(let v of [m.instanceMatrix,m.instanceColor,m.geometry.attributes.wardrobe24]){
           if(!v||!m.count)continue;
           const arr=v.array;
           for(let j=0;j<v.itemSize*m.count;j++)if(!Number.isFinite(arr[j]))throw Error('Invalid pedestrian state')
        }
      }
      stats.maxPeople=Math.max(count,stats.maxPeople);stats.checks++;
   }
 }
 return stats
}
(async()=>{
 const src=fs.readFileSync(process.argv[2]||'index.html','utf8').replace('requestAnimationFrame(ld);})();',()=> 'window.testPeople24=('+test+')();})();');
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM||'/usr/bin/chromium',args:['--no-sandbox','--enable-unsafe-swiftshader','--use-angle=swiftshader','--disable-dev-shm-usage']});
 try{
   const p=await browser.newPage();p.setDefaultTimeout(160000);p.on('pageerror',e=>console.log(e.message));
   await p.route('http://localhost:8713/',r=>r.fulfill({contentType:'text/html',body:src}));await p.goto('http://localhost:8713/');
   await p.waitForFunction(()=>!!window.testPeople24);
   const info=await p.evaluate(()=>window.testPeople24);
   assert(info.street.walking>1&&info.street.waiting>1&&info.parties.bags>0&&info.parties.umbrellas>0);
   assert(info.street.walkPace[0]<info.street.walkPace[1]);assert(info.maxPeople>0);console.log(JSON.stringify(info,null,2))
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exit(1)})
