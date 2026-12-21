// From the repository root, with Playwright Core and headless Chromium.
// node tools/taxi/capture.cjs index.html /tmp/taxi-proof front0 front25 front50 front75 front100 m-front100
// Test code is appended inside the IIFE only in the intercepted test response.
function capture(name){
 const coordinates=si.high.children[0].geometry.attributes.uv.array;
 if(coordinates.some(u=>u<0||u>1||!Number.isFinite(u))||!coordinates.some(u=>u>.5))
    throw Error('Cab atlas coordinates must be decoded before use');
 hl();Zf.visible=true;Na.style.visibility='visible';bi=0;sn=0;
 menu23.hidden=true;tm.hidden=true;
 function showroom25(key,level){
 clearCab25();
 const end=key==='rear'||key==='boot'||key==='tail'?-1:key==='side'||key==='rside'||key==='door'?0:1;
 const side=key==='rside'||end<0?-1:1;
 if(level){
  // Trigger the real collision function. The rig is facing world north.
  rs=0;
  J0(level/.019,side,I.x+side*(end?.442:.82),I.z+(end?-2.25*end:-.163),end?0:side,-end)
 }
 // Only impact and flash views are sampled inside the burst.
 sn+=key==='impact'?.164:key==='flash'?.234:1.61;$i=0;I.pitchV=I.spring=0
}

 const match25=/^(front|side|door|rear|bonnet|boot|rside|look|light|chase|impact|flash|dash|tail)(0|25|50|75|100)$/.exec(name);
 if(match25){
  const key=match25[1],pose={
   impact:[3.44,1.23,-4.74,.18,.723,-.639,32],
   flash:[3.73,1.419,-5.363,.071,.722,-.139,30],
   dash:[-2.311,1.549,-5.516,.051,.829,-.178,32],
   front:[3.73,1.419,-5.363,.071,.722,-.139,30],
   side:[6.397,1.116,-.011,0,.799,0,32],
   door:[2.914,1.172,-2.601,.639,.716,-.122,26.5],
   rear:[-3.03,1.325,5.249,0,.799,.19,29.5],
   bonnet:[-1.856,1.371,-4.995,.141,.874,-.85,30],
   boot:[.762,1.226,5.174,.005,.808,.69,29],
   rside:[-4.813,1.33,.314,.041,.775,.017,35],
   look:[3.024,1.47,-2.003,.096,1.044,-.106,37],
   light:[1.74,1.19,-4.626,.121,.762,-.974,34]
  }[key];
  tt=false;il.visible=false;Zf.visible=true;Object.assign(I,{x:-3.52,z:-188.34,h:0,v:0});sn=4.257;bn=true;ni=2.312;
  showroom25(key,Number(match25[2])/100);
  j0(1/60);
  if(pose){
   const [x,y,z,a,b,c,t]=pose;
   rn.position.set(I.x+x,y,I.z+z);Os.set(I.x+a,b,I.z+c);
   rn.fov=2*Math.atan(Math.tan(t*Math.PI/360)*1.65/(ln/Ft))*180/Math.PI;
   rn.updateProjectionMatrix();rn.lookAt(Os);Na.style.visibility='hidden'
  }
  Q0();if(!pose)em();
  return {calls:Xh,triangles:qh,gl:Mi.getContext().getError(),eye:rn.position.toArray(),buffer:[Mi.domElement.width,Mi.domElement.height],quality:quality12,percent:ks*100,lamps:Yo.beams25.value.toArray(),sparkCount:Ls.count,zones:Array.from(damage25),centres:Array.from(centre25)}
 }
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
 const lens='window.take22='+capture+';})();';
 let html=orig.replace('requestAnimationFrame(ld);})();',()=>lens);
 for(let mobile of [false,true]){
 let group=l.filter(n=>n.startsWith('m-')===mobile);if(!group.length)continue;
 let width=Number(process.env.W||1000);
 let p=await br.newPage(mobile?{isMobile:true,hasTouch:true,deviceScaleFactor:3,viewport:{width:844,height:390}}:{viewport:{width,height:Number(process.env.H||Math.round(width*.6))}});
 p.setDefaultTimeout(160000);p.on('pageerror',e=>console.log('ERROR',e.message,e.stack?.slice(0,500)));p.on('console',m=>{if(m.type()==='error')console.log('ERR',m.text().slice(-1000))});
 await p.route('http://127.0.0.1:3265/**',r=>{let f=new URL(r.request().url()).pathname.slice(1);if(f==='index.html')return r.fulfill({contentType:'text/html',body:html});if(f.startsWith('assets/')&&fs.existsSync(f))return r.fulfill({path:f});return r.fulfill({status:404,body:''})});
 if(mobile){const c=await p.context().newCDPSession(p);await c.send('Emulation.setSafeAreaInsetsOverride',{insets:{top:0,left:47,right:47,bottom:21}})}
 if(process.env.QUALITY)await p.addInitScript(q=>localStorage.setItem("hr.fx12",q),process.env.QUALITY);
 await p.goto('http://127.0.0.1:3265/index.html');
 await p.waitForFunction(()=>typeof take22==='function');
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
