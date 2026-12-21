// Browser-only review of the game at street level. No hooks in the release.
function capture(view){
 const [name,when]=view.split('_');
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
    pole:[-10.305,1.572,-132.803,-11.907,2.367,-127.882,58],
    flyer:[-10.186,1.619,-132.989,-11.065,2.177,-127.935,56],
    sign:[-10.221,2.972,-130.722,-11.473,3.166,-128.511,53],
    bus:[-6.51,3.08,-100.3,-9.742,1.89,-120.732,52],
    queue:[-7.003,1.589,-132.7,-12.605,1.873,-123.402,52],
    wait:[-7.742,1.784,-119.55,-11.922,1.762,-124.902,55],
    local:[9.958,1.967,-36.826,11.968,1.958,-43.803,54],
    arrival:[-4.227,2.448,-134.438,-9.444,1.622,-124.48,50],
    airport:[-11.607,1.626,-133.805,-10.479,2.192,-125.41,54],
    boarding:[-11.141,1.71,-120.934,-10.832,1.914,-127.954,62],
    panel:[-11.384,1.651,-120.374,-12.93,1.601,-120.929,64],
    localBus:[5.295,3.041,-34.06,9.556,1.754,-49.545,51],
    booth:[-9.247,1.956,-320.601,-11.013,2.24,-314.681,59],
    highStop:[-4.676,7.322,-104.502,-9.269,.884,-120.869,58],
    approach:[-4.5,2.5,-318.85,-2.41,5.92,-349.91,55],
    stairs:[-8.85,3.056,-320.7,-11.2,4.71,-341.32,54],
    roadBridge:[-5.22,2.18,-298.404,-3.8,4.895,-349.6,44],
    busBridge:[-5.09,7.24,-286.61,-4.621,1.37,-311.41,43],
    reference:[-5.97,8.862,-290.64,-5.662,1.62,-320.426,40],
    nathan:[-8.476,6.413,-281.89,-4.891,1.034,-314.63,37.5],
    stationRoad:[-7.082,7.311,-281.61,-5.3,.831,-317.81,39],
    stairsView:[-6.82,7.41,-298.24,-4.17,1.32,-328.3,32],
    stairsRef:[-6.22,7.36,-306.59,-4.238,2.52,-333.991,39],
    streetPhoto:[-6.319,8.016,-285.37,-5.19,1.26,-317.32,41],
    stopSteps:[-8.928,6.628,-284.202,-4.667,1.574,-314.82,38],
    sidewalk:[-5.562,6.672,-287.378,-3.779,1.269,-313.83,44],
    fromHigh:[-6.94,9.148,-280.624,-5.971,1.463,-315.42,34],
    overpass:[-5.205,2.726,-313.274,-1.965,4.848,-340.663,46],
    walkA:[-11.386,7.817,-348.91,.564,7.311,-349.403,58],
    walkB:[-11.511,7.98,-346.472,-1.808,7.432,-350.626,63],
    walkC:[-5.473,7.317,-357.733,-3.114,7.12,-349.142,50],
    crossing:[-4.623,2.753,-320.751,-4.962,5.81,-346.233,53],
    walkway:[-12.405,7.918,-348.361,1.88,7.641,-349.975,63],
    rank:[-5.204,2.015,-309.224,-1.503,2.773,-331.47,50],
    centre:[-4.728,2.149,-315.264,.024,2.439,-328.451,57],
    span:[6.116,3.081,-374.936,.076,5.682,-349.365,56],
    deck:[.45,8.028,-348.61,-8.24,6.921,-347.14,60],
    escalator:[12.241,1.957,-326.964,12.71,3.567,-334.046,63],
    glass:[-5.268,6.146,-363.48,-1.672,7.4,-349.219,52],
    stairway:[-13.755,1.583,-322.75,-12.643,3.109,-331.166,58],
    turn:[19.242,8.761,-351.348,5.581,.388,-367.182,51],
    yield:[-14.942,5.848,-357.05,6.089,1.431,-368.61,47],
    junction:[-12.571,9.833,-357.285,5.052,1.695,-367.232,47],
    above:[-6.811,8.51,-346.51,-5.977,.46,-308.11,50]
 };
 const v=views[name];
 if(when&&name!=="drive"){
    for(let k=0;k<Math.round(Number(when)*120);k++)Ny(1/120)
 }
 if(name==='drive'){
   // Begin on the northbound approach. Let the production driving
   // controller accelerate the cab to the bridge. Keep the chase HUD.
   hl(false);menu23.hidden=true;tm.hidden=true;Zf.visible=true;il.visible=false;Na.style.visibility='visible';bn=true;Rn=0;sn=0;ni=0;
   Gm({x:-5.36,z:-293,h:0});
   for(let k=0;k<Math.round(Number(when)*120);k++){sn+=1/120;ky(1/120,true,false,false,0)}
 } else if(name==='chase'){
   hl(true);menu23.hidden=true;tm.hidden=true;Zf.visible=true;il.visible=true;Na.style.visibility='visible';tt=true;bn=true;Rn=0;sn=4;ni=1;
 } else {
   if(!v)throw Error('Unknown view '+name);
   Object.assign(I,{x:v[0],z:v[2],h:0,v:0});sn=when?Number(when):7;bn=true
 }
 j0(1/60);
 if(v){
   Yo.car.value.set(1000,0,1000);rn.position.set(...v.slice(0,3));Os.set(...v.slice(3,6));
   rn.fov=v[6];rn.updateProjectionMatrix();rn.lookAt(Os)
 }
 Q0();if(!v)em();
 return {...(when?{seconds:Number(when),buses:[...zn.filter(b=>b.stop26).slice(0,2).map(b=>({x:Pt(b.d,b.offset).x,z:Pt(b.d).z,speed:b.speed,hold:b.hold})),{x:stands14[0].x,z:stands14[0].z,speed:stands14[0].speed,hold:stands14[0].hold}]}:{}),calls:Xh,triangles:qh,gl:Mi.getContext().getError(),eye:rn.position.toArray(),target:Os.toArray(),fov:rn.fov,buffer:[Mi.domElement.width,Mi.domElement.height],quality:quality12}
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
 const lens='window.painted26=()=>!!Yo.stencils26.value.image.naturalWidth && (typeof signs26==="undefined"||!!signs26.im.naturalWidth);window.take22='+capture+';})();';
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
