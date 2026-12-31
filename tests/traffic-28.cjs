// node tests/traffic-28.cjs [capture-directory]
// Exercise production controllers and shaders. Camera overrides and the fleet
// line-up below exist only in the instrumented response.
const { chromium } = require('playwright-core');
const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');

function inspect(){
  function run(){
    hl(true);
    const counts={},stopped=new Set(),released=new Set(),docked=new Set();
    const walkers=Um.filter(p=>p.crossing282);
    const visits=crossings282.map(()=>new Set());
    const report={counts,red:0,green:0,walking:0,signalStops:0,restarted:0,miniStops:0};
    for(const c of zn){
      counts[c.kind]=(counts[c.kind]||0)+1;
      if(c.kind==='mini')report[c.red282?'red':'green']++;
    }
    for(let k=0;k<120*120;k++){
      ni+=1/120;Ny(1/120);Oy(1/120);
      for(const c of zn){
        if(!c.speed&&c.brakeFor==='lights')stopped.add(c);
        if(stopped.has(c)&&Math.abs(c.speed)>3)released.add(c);
        if(c.kind==='mini'&&c.hold>0&&Math.abs(c.offset)>8.8&&Math.abs(c.speed)<.01)docked.add(c);
      }
      if(k%6)continue;
      crossings282.forEach((a,i)=>{
        const phase=phase282(a);
        visits[i].add(phase);
        if(phase==='walk'){
          const blocks=(d,l)=>Math.abs(qs(d-a.d))<l+1.55;
          if(blocks(ae.d,2.8)||zn.some(c=>blocks(c.d,c.l)))
            throw Error('Occupied walk phase at '+i+' after '+k/120);
        }
      });
      for(const p of walkers){
        const a=p.crossing282,at=cross282(p,{});
        if(Math.abs(at.x-a.x)<a.half){
          if(phase282(a)!=='walk')throw Error('Pedestrian crossed against signal');
          report.walking++;
        }
      }
    }
    report.signalStops=stopped.size;report.restarted=released.size;
    report.miniStops=docked.size;report.phases=visits.map(s=>s.size);
    return report
  }
  function frame(name){
    hl(false);sn=0;
    const delivery=name==='delivery',fleet=name==='fleet'||delivery,bay=name==='bay';
    const time=fleet?0:bay?10:name==='walk'?29:4;
    for(let i=0;i<time*120;i++)Zy(1/120);
    if(fleet){
      // Show both multi-pass bus materials together with the new meshes.
      for(const c of zn)c.d=1200+c.idx*20;
      for(const [type,x,z] of delivery?
        [['lorry',-8.72,-127.2],['van',-5.21,-124.2],['bike',-2.51,-130.6]]:
        [['red',-8.68,-136],['green',-5.24,-144],
        ['bike',-2.03,-136.4],['van',-2.1,-145],['lorry',-8.65,-151]]){
        const bus=type==='green'||type==='red';
        const c=zn.find(c=>c.dir===1&&(bus?c.kind==='mini'&&c.red282===(type==='red'):c.kind===type));
        c.d=-z-Hs;c.offset=x;
      }
    }
    j0(1/60);
    Zf.visible=false;Yo.car.value.set(1000,0,1000);
    const [eye,look]=delivery?[[-1.09,1.45,-136.8],[-5.86,1.45,-127.8]]:
      fleet?[[-1.51,1.53,-127.8],[-6.55,1.39,-138]]:
      bay?[[1.54,1.71,-39.3],[8.15,1.46,-50]]:
      [[-.62,3.49,-62.68],[0,1.35,-78.6]];
    rn.position.set(...eye);Os.set(...look);rn.fov=fleet?49:57;
    rn.updateProjectionMatrix();rn.lookAt(Os);rn.updateMatrixWorld(true);Q0();
    const shot=Mi.domElement.toDataURL('image/jpeg',.94);
    return {shot,phase:phase282(crossings282[0]),gl:Mi.getContext().getError(),calls:Xh,triangles:qh}
  }
  window.traffic282={run,frame};
}
(async () => {
  const out = process.argv[2];
  if (out) fs.mkdirSync(out,{recursive:true});
  const token = 'requestAnimationFrame(ld);})();';
  const source = fs.readFileSync('index.html','utf8');
  assert.equal(source.split(token).length,2);
  const html = source.replace(token, () => '('+inspect+')();})();');
  const browser = await chromium.launch({executablePath:process.env.CHROMIUM||'/usr/bin/chromium',
    args:['--no-sandbox','--enable-unsafe-swiftshader','--use-angle=swiftshader','--disable-dev-shm-usage']});
  try {
    const p = await browser.newPage({viewport:{width:out?1024:480,height:out?640:300}});
    p.setDefaultTimeout(180000);
    const errors = [];
    p.on('pageerror',e => {errors.push(e.message);console.error(e.message)});
    p.on('console',m => {if (m.type()==='error') {errors.push(m.text()); console.error(m.text().slice(0,800))}});
    await p.route('http://localhost:8713/**',r => {
      const file = new URL(r.request().url()).pathname;
      if (file==='/') return r.fulfill({body:html,contentType:'text/html'});
      if (/^\/assets\/[\w.-]+$/.test(file)) return r.fulfill({path:path.resolve(file.slice(1))});
      return r.fulfill({status:204});
    });
    await p.goto('http://localhost:8713/');
    await p.waitForFunction(()=>!!window.traffic282);
    const stats=await p.evaluate(()=>traffic282.run());
    console.log(stats);
    for(const type of ['lorry','van','bike'])assert(stats.counts[type]>0);
    assert(stats.red&&stats.green&&stats.miniStops&&stats.walking);
    assert(stats.signalStops&&stats.restarted&&stats.phases.every(n=>n===5));
    if(out)for(const name of ['walk','green','bay','fleet','delivery']){
      const {shot,...info}=await p.evaluate(n=>traffic282.frame(n),name);
      console.log(name,info);
      assert.equal(info.gl,0);
      if(name==='walk'||name==='green')assert.equal(info.phase,name);
      fs.writeFileSync(path.join(out,name+'.jpg'),Buffer.from(shot.split(',')[1],'base64'));
    }
    assert.deepEqual(errors,[]);
  } finally {await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
