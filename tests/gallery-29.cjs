// Reproducible driver-view comparisons, including the full map. These camera
// bookmarks are for screenshots only. verify-17.cjs drives with real inputs.
const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const { chromium } = require('playwright-core');
const marks = {
  fife:0, fifeArc:0, fifeExit:0, plate:0, sneakersPost:215, fishPost:0, ladiesPost:390,
  map:0, corner:88, tower:62, distantLP:40, skylineLP:40, nathanLP:34, mallEarly:49, mallApproach:66, shoeApproach:214, fishApproach:0, langham:86, sneakers:231, goldfish:0, wide:73, bags:0, start:0, neon:5320, wet:10, skyline:3350, argyle:113, avenue:62, eastEnd:142, busStop:98, arterial:81, faYuen:236, nelson:318, market:404, entry:378, goods:400, canopy:390, crowd:410,
  soy:585, east:784, yimPoFong:856, waterloo:942, dundas:1065,
  choi:1344, north:1662, mongKok:1934, west:2140, harbour:2850,
  ramp:3215, deck:3426, pier:4460, finish:5190
};
function capture(){
  window.gallery29=(args)=>{
    const [name,mark]=args;
    const d=name==="fifeArc"?station29("fife",-8):name==="plate"?station29("mongKok",46):name==="fife"?station29("fife",-14):name==="fifeExit"?station29("fife",16):name==="fishPost"?station29("northMarket",3):name==="fishApproach"?station29("northMarket",-2):
      name==="goldfish"||name==="bags"?station29("northMarket",4):mark;
    hl();bn=true;bi=1;
    ei=d;cn=Qi.filter(t=>t<d).length;
    const p=Pt(d,-2.24);
    Rr=p.leg;
    Gm(p);
    $t=name==='map';
    j0(1/60);rn.updateMatrixWorld(true);
    // Low detail shot. The planar mirror needs the same aim as the eye.
    const views={
      plate:[57.5,2.22,-353.96,55.23,2.68,-354.4,38],
      sneakersPost:[176.65,1.72,-178.45,173.52,2.73,-175.95,49],
      fishPost:[117.46,1.72,-305.93,114.01,2.74,-308.46,51],
      ladiesPost:[116.24,1.72,-159.2,113,2.73,-156.6,51],
      corner:[63,1.7,-186,74,8,-176,78],
      tower:[49,1.7,-194,85,56,-160,99],
      distantLP:[-91,1.65,-195,86,77,-163,69],
      skylineLP:[-94,58,-199,85,94,-158,72],
      nathanLP:[0,1.65,-192,88,61,-157,86]
    };
    if(views[name]){
      const [x,y,z,a,b,c,fov]=views[name];
      rn.position.set(x,y,z);Os.set(a,b,c);rn.fov=fov;
      rn.updateProjectionMatrix();rn.lookAt(Os);rn.updateMatrixWorld(true)
    }
    if(name==='wet'){
      rn.position.set(-3.4,.39,-166);
      Os.set(-8,1.02,-191);
      rn.lookAt(Os);rn.updateMatrixWorld(true)
    }
    if(name==='wide'||name==='bags'){
      if(name==='wide'){
        rn.position.set(43,5,-198);Os.set(86,18,-180)
      }else{
        rn.position.set(125,1.55,-330);Os.set(128,1.75,-331.4)
      }
      rn.lookAt(Os);rn.updateMatrixWorld(true)
    }
    if(name==='arterial'){
      rn.position.set(50,3.7,-192);Os.set(126,1.65,-191);rn.fov=31;
      rn.updateProjectionMatrix();rn.lookAt(Os);rn.updateMatrixWorld(true)
    }
    if(name==='canopy'){
      rn.position.set(125.35,1.23,-52.25);Os.set(127.44,2.42,-51.36);
      rn.lookAt(Os);rn.updateMatrixWorld(true)
    }
    if(name==='goods'||name==='crowd'){
      if(name==='goods'){
        rn.position.set(123.11,1.44,-53.9);Os.set(127.4,1.81,-50.66)
      }else{
        rn.position.set(115.37,1.54,-48.7);Os.set(113.23,1.67,-39)
      }
      rn.lookAt(Os);rn.updateMatrixWorld(true)
    }
    if(!$t)Q0();
    em();Wm();
    const canvas=$t?V.canvas:Mi.domElement;
    const jpeg=canvas.toDataURL('image/jpeg',.94);
    return {jpeg,calls:Xh,triangles:qh,width:canvas.width,height:canvas.height,
      eye:rn.position.toArray(),street:kf[Rr],gl:Mi.getContext().getError()}
  }
}
(async()=>{
  const [out,...names]=process.argv.slice(2);
  fs.mkdirSync(out,{recursive:true});
  const source=fs.readFileSync(process.env.SOURCE||'index.html','utf8');
  const token='requestAnimationFrame(ld);})();';
  assert.equal(source.split(token).length,2);
  const html=source.replace(token,()=> '('+capture+')();})();');
  const report={build:source.match(/name="harbour-rush-build" content="([^"]+)"/)[1]};
  const errors=[];
  const browser=await chromium.launch({executablePath:process.env.CHROMIUM||'/usr/bin/chromium',
    args:['--no-sandbox','--enable-unsafe-swiftshader','--use-angle=swiftshader','--disable-dev-shm-usage']});
  try{
    const mobile=!!process.env.PHONE;
    const p=await browser.newPage(mobile?{isMobile:true,hasTouch:true,deviceScaleFactor:2,viewport:process.env.PORTRAIT?{width:390,height:844}:{width:844,height:390}}:
      {viewport:{width:+process.env.WIDTH||1152,height:+process.env.HEIGHT||720}});
    p.setDefaultTimeout(180000);
    p.on('pageerror',e=>{errors.push(e.message);console.error(e.message)});
    p.on('console',m=>{if(m.type()==='error'){errors.push(m.text().slice(0,512));console.error(errors.at(-1))}});
    await p.route('http://localhost:8713/**',r=>{
      const f=new URL(r.request().url()).pathname;
      if(f==='/')return r.fulfill({contentType:'text/html',body:html});
      if(/^\/assets\/[a-zA-Z0-9_.+-]+$/.test(f))return r.fulfill({path:'.'+f});
      return r.fulfill({status:204});
    });
    await p.goto('http://localhost:8713/');
    await p.waitForFunction(()=>!!window.gallery29);
    for(const name of names.length?names:Object.keys(marks)){
      assert(Object.hasOwn(marks,name));
      const {jpeg,...info}=await p.evaluate(a=>gallery29(a),[name,marks[name]]);
      assert.equal(info.gl,0);
      fs.writeFileSync(path.join(out,name+'.jpg'),Buffer.from(jpeg.split(',')[1],'base64'));
      report[name]=info;
      console.log(name,info.street,info.calls,info.triangles);
      fs.writeFileSync(path.join(out,'gallery.json'),JSON.stringify(report,null,2)+'\n')
    }
    assert.deepEqual(errors,[])
  }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
