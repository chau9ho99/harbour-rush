// Record the sign material numbers actually passed to the scene builders. No
// screenshot or render is necessary. Includes double-sided signs for checking.
const {chromium}=require('playwright-core'),fs=require('node:fs'),assert=require('node:assert/strict');
async function collect(browser,src){
 let s=(Buffer.isBuffer(src)?src:fs.readFileSync(src)).toString('utf8');
 const hook=(key,body)=>{assert.equal(s.split(key).length,2,key);s=s.replace(key,()=>key+body)};
 hook('function Ti(n,e,t,i,r,s,o=0,a=Ct){',`
  if(s===820||s>=800&&s<816||s>=1000&&s<1078||s>=1300&&s<2000&&!window.scope17)
    (window.letters??=[]).push(['lot',s,n,e,t,i,r,typeof o==='number'?o:0])
 `);
 hook('function buildPlaces17(){','window.scope17=true;');
 hook(s.includes('id=board22(p.x,y,p.z,id);')?'id=board22(p.x,y,p.z,id);':'function quad(u,y,w,width,height,id,col=Ct,a=0,b=0,c=0){',`
   if(id>=20&&id<38||id>=100&&id<=131||id>=140&&id<218||id>=240&&id<262||id>=1300){
     const v=P(u,y,w);(window.letters??=[]).push(['place',id,v.x,y,v.z,width,height,theta+a])
   }
 `);
 hook('function sign(text,u,y,w,width,height,depth,col,id=8,gap=0){',`
   const v22=P(u,y,w);
   (window.texts??=[]).push([text,v22.x,y,v22.z,width,height,theta]);
 `);
 hook('function room21(cx,cz,yaw,width,h,brand,tile,lot,baySide=0){',`
  (window.fitted??=[]).push([cx,cz,yaw,width,h,brand,tile,lot,baySide])
 `);
 s=s.replace('requestAnimationFrame(ld);})();',`window.inventory22={names:shops19,version:document.querySelector('meta[name="harbour-rush-build"]').content,signs:window.letters,shops:window.fitted,letters:window.texts,locals:typeof localSigns22!=='undefined'?localSigns22:[]};})();`);
 const p=await browser.newPage({viewport:{width:820,height:460}});
 p.setDefaultTimeout(120000);
 p.on('pageerror',e=>console.error(e.message,e.stack?.slice(0,350)));
 await p.route('http://localhost:8418/index.html',r=>r.fulfill({contentType:'text/html',body:s}));
 await p.goto('http://localhost:8418/index.html');await p.waitForFunction(()=>window.inventory22);
 const a=await p.evaluate(()=>window.inventory22);
 await p.close();return a
}
module.exports=collect;
if(require.main===module)(async()=>{const b=await chromium.launch({executablePath:process.env.CHROMIUM||'/usr/bin/chromium',args:['--no-sandbox','--enable-unsafe-swiftshader','--disable-dev-shm-usage']});
 try{for(let i=2;i<process.argv.length;i+=2){const a=await collect(b,process.argv[i]);console.log(a.version,a.shops.length,a.signs.length,a.letters.length);fs.writeFileSync(process.argv[i+1],JSON.stringify(a))}}finally{await b.close()}
})().catch(e=>{console.error(e);process.exit(1)})
