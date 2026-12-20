// node tools/taxi/check25.cjs index.html. No test hooks ship with the build.
const {chromium}=require('playwright-core'),assert=require('node:assert/strict'),fs=require('node:fs');
function rows(){
  const shell=si.high.children[0].geometry,base=shell.attributes.factory25.array;
  const arr=shell.attributes.position.array;
  function movement(){
    const delta=[0,0,0,0];
    let err=0;
    for(let i=0;i<base.length;i+=3){
       const x=base[i],z=base[i+2],a=Math.abs(z)>1.6?(z<0?0:1):(x>0?2:3);
       const length=Math.hypot(arr[i]-x,arr[i+1]-base[i+1],arr[i+2]-z);
       delta[a]=Math.max(delta[a],length);
       if(!Number.isFinite(length+shell.attributes.normal.array[i]))err++;
    }
    if(err)throw Error('non-finite cab geometry');
    return delta
  }
  const trace=[];
  const log=(name)=>{updateCoat();trace.push({name,panel:[...damage25],peak:ks,travel:movement()})};
  hl(false);log('pristine');
  for(const [k,v,a] of [[0,.25,.914],[1,.50,1.774],[2,.25,-1.674],[3,.50,-2.626],[2,.50,.407],[0,.75,-.063]]){
     I.h=a;rs=0;
     const dx=k<2?0:k===2?1:-1,dz=k>=2?0:k===0?-1:1;
     // Rotate the contact outward from the car in its actual game convention.
     const wx=dx*fe(a)-dz*ne(a),wz=dx*ne(a)+dz*fe(a);
     J0(v/.019,k===3?-1:1,I.x+wx,I.z+wz,wx,wz);
     log('contact '+k);
  }
  Gm(Pt(0,-2.24));log('reset');
  // Run the game's contact resolver against a traffic vehicle from either end.
  const saved=zn.slice();zn.length=0;tt=false;Rr=0;
  for(const f of [1,-1]){
    const off=-2.24;Gm(Pt(0,off));I.v=f*15;
    const other={d:f*4.32,offset:off,l:2.35,w:.872,speed:0};
    zn.push(other);zy();log(f>0?'traffic front':'traffic rear');zn.length=0;
  }
  zn.push(...saved);
  return trace
}
(async()=>{
  const src=fs.readFileSync(process.argv[2]||'index.html','utf8');
  const html=src.replace('requestAnimationFrame(ld);})();',()=> 'window.zones25=('+rows+')();})();');
  const b=await chromium.launch({executablePath:process.env.CHROMIUM||'/usr/bin/chromium',args:['--no-sandbox','--enable-unsafe-swiftshader','--use-angle=swiftshader','--disable-dev-shm-usage']});
  try{
    const p=await b.newPage();p.setDefaultTimeout(150000);
    p.on('pageerror',e=>console.error(e.stack));
    await p.route('http://localhost:8822/',r=>r.fulfill({body:html,contentType:'text/html'}));
    await p.goto('http://localhost:8822/');
    await p.waitForFunction(()=>!!window.zones25);
    const t=await p.evaluate(()=>window.zones25);
    console.log(JSON.stringify(t,null,2));
    assert(t);
    const checks=[[0,0,0,0],[.25,0,0,0],[.25,.5,0,0],[.25,.5,.25,0],[.25,.5,.25,.5],[.25,.5,.75,.5],[1,.5,.75,.5],[0,0,0,0]];
    checks.forEach((q,i)=>{
      assert.deepEqual(t[i].panel,q); assert.equal(t[i].peak,Math.max(...q));
      for(let j=0;j<4;j++)if(q[j]===0)assert.equal(t[i].travel[j],0);
    });
    assert(t[8].panel[0]>.2&&t[8].panel.slice(1).every(v=>!v));
    assert(t[9].panel[1]>.2&&t[9].panel[0]===0&&t[9].panel[2]===0&&t[9].panel[3]===0);
  }finally{await b.close()}
})().catch(e=>{console.error(e);process.exit(1)})
