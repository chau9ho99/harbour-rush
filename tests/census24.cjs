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
 const eyes=[[-20.46,-194.243,-20.427,-204],[722.2,-365,722.21,-244],[155.1,-186,152.6,-203],[0,-162,0,-206],[113.1,-404,109,-397],[121,-65,121,-35],[115,-48,113,-39]];
 const stats={street:types(street),parties:types(group),inside:Um.length-street.length,checks:0,maxPeople:0};
 // Check the actual merged stock and trim vertices, including distant stalls.
 const booths=di.children.filter(m=>m.material?.uniforms?.goods293);
 if(booths.length){
   const browsers=street.filter(a=>a.market293);
   let edge=Infinity;
   for(const m of booths){
     const positions=m.geometry.getAttribute('position');
     for(let i=0;i<positions.count;i++)edge=Math.min(edge,Math.abs(positions.getX(i)-120));
   }
   if(booths.length!==2||!(edge>=5.6))throw Error('Stall inside driving lane');
   if(!browsers.length||browsers.some(a=>Math.abs(a.x-120)<5.84))throw Error('Market shopper placement');
   stats.market={edge,browsers:browsers.length};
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
