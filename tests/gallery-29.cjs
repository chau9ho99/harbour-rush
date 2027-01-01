// Reproducible driver-view comparisons, including the full map. These camera
// bookmarks are for screenshots only. verify-17.cjs drives with real inputs.
const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const { chromium } = require('playwright-core');
const marks = {
  map:0, start:0, neon:5320, wet:10, skyline:3350, argyle:113, faYuen:236, nelson:318, market:404,
  soy:585, east:784, yimPoFong:856, waterloo:942, dundas:1065,
  choi:1344, north:1662, mongKok:1934, west:2140, harbour:2850,
  ramp:3215, deck:3426, pier:4460, finish:5190
};
function capture(){
  window.gallery29=(args)=>{
    const [name,d]=args;
    hl();bn=true;bi=1;
    ei=d;cn=Qi.filter(t=>t<d).length;
    const p=Pt(d,-2.24);
    Rr=p.leg;
    Gm(p);
    $t=name==='map';
    j0(1/60);rn.updateMatrixWorld(true);
    // Low detail shot. The planar mirror needs the same aim as the eye.
    if(name==='wet'){
      rn.position.set(-3.4,.39,-166);
      Os.set(-8,1.02,-191);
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
    const p=await browser.newPage(mobile?{isMobile:true,hasTouch:true,deviceScaleFactor:2,viewport:{width:844,height:390}}:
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
