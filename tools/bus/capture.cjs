// Browser-only review of the game at street level. No hooks in the release.
function capture(name){
 hl(false);menu23.hidden=true;tm.hidden=true;Zf.visible=false;il.visible=false;Na.style.visibility='hidden';bi=0;sn=0;
 const views={
    lane:[-10.91,1.695,-155.4,-8.851,1.063,-168.45,53],
    laneWide:[-11.295,1.879,-153.84,-8.341,.607,-166.75,61],
    bay:[-10.12,2.71,-100.8,-8.945,.388,-115.842,49],
    bayHigh:[-9.11,7.38,-100.12,-8.21,.3,-116.18,57],
    north:[-11.09,2.01,-286.62,-8.87,1.43,-301.1,53],
    south:[10.67,2.06,-69.2,8.58,.327,-52.169,58],
    carLane:[-6.74,3.492,-154.93,-8.35,.824,-166.83,56],
    overview:[-5.21,12.84,-150.29,-5.27,.427,-127.41,56],
    pole:[-10.54,1.63,-125.6,-11.606,2.777,-120.39,55],
    approach:[-4.5,2.5,-318.85,-2.41,5.92,-349.91,55],
    stairs:[-8.85,3.056,-320.7,-11.2,4.71,-341.32,54],
    above:[-6.811,8.51,-346.51,-5.977,.46,-308.11,50]
 };
 const v=views[name];
 if(name==='chase'){
   hl(true);menu23.hidden=true;tm.hidden=true;Zf.visible=true;il.visible=true;Na.style.visibility='visible';tt=true;bn=true;Rn=0;sn=4;ni=1;
 } else {
   if(!v)throw Error('Unknown view '+name);
   Object.assign(I,{x:v[0],z:v[2],h:0,v:0});sn=7;bn=true
 }
 j0(1/60);
 if(v){
   Yo.car.value.set(1000,0,1000);rn.position.set(...v.slice(0,3));Os.set(...v.slice(3,6));
   rn.fov=v[6];rn.updateProjectionMatrix();rn.lookAt(Os)
 }
 Q0();if(!v)em();
 return {calls:Xh,triangles:qh,gl:Mi.getContext().getError(),eye:rn.position.toArray(),target:Os.toArray(),fov:rn.fov,buffer:[Mi.domElement.width,Mi.domElement.height],quality:quality12}
}
const fs=require('fs'),{chromium}=require('playwright-core');
(async()=>{
 let [,,src,out,...l]=process.argv;
 if(!src||!out||!l.length)throw Error('Expected index.html, output folder and view names');
 const br=await chromium.launch({executablePath:process.env.CHROMIUM||'/usr/bin/chromium',args:['--no-sandbox','--enable-unsafe-swiftshader','--use-angle=swiftshader','--disable-dev-shm-usage']});
 fs.mkdirSync(out,{recursive:true});
 try{
 let orig=fs.readFileSync(src,'utf8');
 const version=orig.match(/harbour-rush-build" content="([^"]+)"/)[1];
 const lens='window.painted26=()=>!!Yo.stencils26.value.image.naturalWidth;window.take22='+capture+';})();';
 let html=orig.replace('requestAnimationFrame(ld);})();',()=>lens);
 for(let mobile of [false,true]){
 let group=l.filter(n=>n.startsWith('m-')===mobile);if(!group.length)continue;
 let width=Number(process.env.W||1120);
 let p=await br.newPage(mobile?{isMobile:true,hasTouch:true,deviceScaleFactor:3,viewport:{width:844,height:390}}:{viewport:{width,height:Number(process.env.H||Math.round(width*.6))}});
 p.setDefaultTimeout(160000);p.on('pageerror',e=>console.log('ERROR',e.message,e.stack?.slice(0,500)));p.on('console',m=>{if(m.type()==='error')console.log('ERR',m.text().slice(-1450))});
 await p.route('http://127.0.0.1:3265/**',r=>{let f=new URL(r.request().url()).pathname.slice(1);if(f==='index.html')return r.fulfill({contentType:'text/html',body:html});if(f.startsWith('assets/')&&fs.existsSync(f))return r.fulfill({path:f});return r.fulfill({status:404,body:''})});
 if(mobile){const c=await p.context().newCDPSession(p);await c.send('Emulation.setSafeAreaInsetsOverride',{insets:{top:0,left:47,right:47,bottom:21}})}
 if(process.env.QUALITY)await p.addInitScript(q=>localStorage.setItem("hr.fx12",q),process.env.QUALITY);
 await p.goto('http://127.0.0.1:3265/index.html');
 await p.waitForFunction(()=>typeof take22==='function');
 await p.waitForFunction(()=>window.painted26());
 for(let id of group){
   let n=id.replace(/^m-/,'');
   let shot=await p.evaluate(name=>take22(name),n);
   if(!shot||shot.gl!==0)throw Error('Render failed: '+id);
   shot.version=version;
   console.log(id,JSON.stringify(shot));fs.writeFileSync(out+'/'+id+'.json',JSON.stringify(shot,null,2));
   if(!process.env.NOSHOTS)await p.screenshot({path:out+'/'+id+'.jpg',scale:'css',type:'jpeg',quality:96,timeout:160000})
 }
 await p.close()
 }
 }finally{await br.close()}
})().catch(e=>{console.error(e);process.exit(1)})
