// node tests/circuit-29.cjs
// Real game geometry and projection. The adversarial test deliberately
// places the car off route. The input-only laps live in verify-17.cjs.
const {chromium}=require('playwright-core');
const fs=require('node:fs'), assert=require('node:assert/strict');
function audit(){
  const check=(condition,msg)=>{if(!condition)throw Error(msg)};
  hl(true);bn=true;
  const labels=['Nathan Road','Argyle Street','Fa Yuen Street','Nelson Street','Tung Choi Street',
    'Soy Street','Yim Po Fong Street','Waterloo Road','Dundas Street','Sai Yeung Choi St South',
    'Fife Street','Tung Choi Street','Mong Kok Road','West Kowloon','Victoria Harbour','Harbour Bridge','South Pier','Nathan Road'];
  const points=[[0,-191],[179,-191],[179,-85],[120,-85],[120,119],[403,119],[415,197],
    [354,257],[60,257],[60,-297],[120,-297],[120,-363],[-224,-363],[-224,-622],[720,-622],[720,280],[0,280]];
  check(track16===labels.length*2-1,'route legs');
  for(let j=0;j<track16;j++){
    const b=fn[j],tail=Ht(b,b.l),next=fn[(j+1)%track16];
    check(b.l>0&&Math.hypot(tail.x-next.x,tail.z-next.z)<1e-7&&Math.abs(wi(tail.h-next.h))<1e-7,'join '+j);
    if(j%2){
      const [x,z]=points[(j-1)/2];
      check(Math.hypot(b.cx-x,b.cz-z)<1e-7,'corner '+j)
    }else check(kf[j]===labels[j/2],'street '+j)
  }
  const gateLegs=[2,4,6,8,10,12,14,16,18,20,24,26,28,30,32,0];
  const crossing=Pt(Qi[10]);
  check(Math.abs(crossing.x-12.914)<.001&&Math.abs(crossing.z+363)<.001&&rise29(crossing.x,crossing.z)===0,'underpass gate');
  check(Qi.length===gateLegs.length&&Qi.at(-1)===Sn,'finish');
  Qi.forEach((d,i)=>{
    check(Pt(d).leg===gateLegs[i]&&d>(Qi[i-1]||0),'gate '+i);
    check(trace16.some(p=>Math.abs(p[2]-d)<33),'missing map leg '+i)
  });
  let maxGrade=0,samples=0,previous=0,spatial=0;
  // Quarter-metre continuity and drivable surface across the entire map.
  for(let d=0;d<=Sn;d+=.25){
    ei=d;
    const p=Pt(d),hit=Bs(p.x,p.z,true),width=Bs(p.x,p.z),y=rise29(p.x,p.z);
    const dh=y-previous;
    maxGrade=Math.max(maxGrade,Math.abs(dh)*4);
    if(d>0)spatial+=Math.hypot(.25,dh);
    previous=y;samples++;
    check(Math.abs(qs(hit.s-d))<1e-5,'race projection '+d);
    check(width.d<=width.b.width+1e-5,'gap in free roam '+d);
    check(d>=station29('harbour',0)||y===0,'early ramp '+d);
  }
  check(maxGrade<.067&&maxGrade>.066&&rise29(720,0)===11.2&&rise29(0,-154)===0,'deck profile');
  // At the exact same world point neither road may snap to the other.
  for(const [d] of junction16){
    ei=d;
    check(Math.abs(qs(Bs(60,-191,true).s-d))<1e-6,'wrong branch')
  }
  for(const d of [Qi[4],Qi[9],Qi[12],Qi[14]]){
    hl();bn=true;
    Gm(Pt(d,-2.24));
    for(let j=0;j<10;j++)zy();
    check(cn===0&&Math.abs(ei)<.01,'shortcut from the start to '+d);
    qy();
    check(cn===0&&Math.abs(ei)<.02&&Math.abs(I.z+Hs)<.1,'repair shortcut to '+d)
  }
  return {metres:Sn,spatial:spatial+Sn%0.25,checkpoints:Qi.length,joins:track16,samples,maxGrade,shortcutsRejected:4}
}
(async()=>{
  const token='requestAnimationFrame(ld);})();',src=fs.readFileSync('index.html','utf8');
  assert.equal(src.split(token).length,2);
  const browser=await chromium.launch({executablePath:process.env.CHROMIUM||'/usr/bin/chromium',
    args:['--no-sandbox','--enable-unsafe-swiftshader','--use-angle=swiftshader','--disable-dev-shm-usage']});
  try{
    const p=await browser.newPage({viewport:{width:360,height:600}});
    const html=src.replace(token,()=> 'window.audit29='+audit+';})();');
    await p.route('http://localhost:8713/**',r=>{
      const f=new URL(r.request().url()).pathname;
      if(f==='/')return r.fulfill({contentType:'text/html',body:html});
      if(/^\/assets\/[a-zA-Z0-9_.+-]+$/.test(f))return r.fulfill({path:'.'+f});
      return r.fulfill({status:204});
    });
    p.on('pageerror',console.error);
    await p.goto('http://localhost:8713/');
    await p.waitForFunction(()=>!!window.audit29,null,{timeout:150000});
    const result=await p.evaluate(()=>audit29());
    console.log(result);
    assert(Math.abs(result.metres-5405.3748)<.001)
  }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
