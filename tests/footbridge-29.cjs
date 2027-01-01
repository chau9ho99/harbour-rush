// Reproducible driver-view comparisons, including the full map. These camera
// bookmarks are for screenshots only. verify-17.cjs drives with real inputs.
const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const { chromium } = require('playwright-core');
const marks = {map:0,approach:2036,under:2058,queue:0};
function capture(){
  window.gallery29=([name,d])=>{
    hl(true);bn=true;bi=name==='under'?0:1;
    const queue=name==='queue',cross=crossings282[1],line=Sn+cross.d;
    if(queue)d=line-40;
    ei=d;cn=Qi.filter(t=>t<d).length;
    const p=Pt(d,-2.24);
    Rr=p.leg;
    Gm(p);
    $t=name==='map';
    let info={};
    if(queue){
      // Set up a red and two stationary taxis. Only normal AI moves the F1.
      ts=false;ni=10;
      const cars=zn.filter(c=>c.kind==='taxi'&&c.dir===1).slice(0,2);
      if(cars.length!==2)throw Error('taxi roster');
      zn.splice(0,zn.length,...cars);
      cross.t=cross.green+5;
      cars.forEach((c,j)=>Object.assign(c,{offset:-2.24,lane:-2.24,goal:-2.24,
        speed:0,target:0,d:line-5.8-j*7}));
      Object.assign(ae,{d:line-95,v:31,o:-2.24,goal:-2.24,lat:0,think:0});
      let minimum=ae.v,clearance=Infinity,step=0,jpeg;
      for(let i=0;i<600&&ae.d<line+8;i++){
        const before=ae.o;
        ni+=1/120;Ny(1/120);Oy(1/120);
        step=Math.max(step,Math.abs(before-ae.o));
        minimum=Math.min(minimum,ae.v);
        for(const c of cars)if(Math.abs(c.d-ae.d)<c.l+2.8)
          clearance=Math.min(clearance,Math.abs(c.offset-ae.o)-c.w-1);
        if(!jpeg&&ae.d>=line-12.8){
          j0(1/60);Zf.visible=false;Yo.car.value.set(1000,0,1000);
          rn.position.set(-2.7,3.35,48);Os.set(-2.2,1.55,24);rn.fov=56;
          rn.updateProjectionMatrix();rn.lookAt(Os);rn.updateMatrixWorld(true);Q0();
          jpeg=Mi.domElement.toDataURL('image/jpeg',.94);
          info={speed:ae.v,offset:ae.o,phase:phase282(cross),taxis:cars.map(c=>c.speed)}
        }
      }
      if(!(ae.d>line&&minimum>0&&clearance>0&&clearance<Infinity&&step<=5.35/120+1e-8&&
        info.taxis.every(v=>Math.abs(v)<.1)&&phase282(cross)==='walk'))throw Error(JSON.stringify({info,minimum,clearance,step,d:ae.d-line}));
      return {jpeg,street:kf[Rr],calls:Xh,triangles:qh,...info,minimum,clearance,step,gl:Mi.getContext().getError()}
    }
    j0(1/60);rn.updateMatrixWorld(true);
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
