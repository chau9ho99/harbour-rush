// Real browser input and fixed physics clocks. Replaces only the initial RAF.
// From the repository run node tests/menu-23.cjs [capture-folder] [device ...]
// Set STREET_VIEWS=1 for matched first-person Nathan Road and side-street captures.
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const {chromium}=require('playwright-core');
const out=process.argv[2]||'menu-verification';
const chosen=process.argv.slice(3),errors=[];
fs.mkdirSync(out,{recursive:true});
const src=fs.readFileSync('index.html','utf8');
function inspection(){
  const state=()=>({title:arrival22(),visible:!menu23.hidden,waiting:!bn,el:ni,clock:Rn,
    player:[I.x,I.z],rival:ae.d,won:$e,mode:tt?'race':'free',mobile:ui,gas:nn.KeyW,turn:nn.KeyD,
    fingers:Ha.size,eye:rn.position.toArray(),car:Zf.position.toArray(),triangles:qh,calls:Xh,
    h:innerHeight,w:innerWidth,controls:!tm.hidden&&!on('driving').hidden,
    gl:Mi.getContext().getError(),pressed:document.querySelectorAll('.down').length});
  function clock(n){for(let i=0;i<n;i++)Zy(1/120);return state()}
  function paint(phase=0){
    orbit23=phase;j0(1/60);Q0();Wm();em();scans13.first();return state()
  }
  function sample(n){orbit23+=n;j0(1/60);em();return state()}
  function driver(sideStreet){
    bi=1;
    if(sideStreet){
      Rr=route29.saiYeungChoi;
      ei=fn[Rr].s-Hs+fn[Rr].z+122;
      cn=Qi.filter(d=>d<=ei).length;
      Gm(Pt(ei,-2.24));
    }
  }
  window.game23={driver,paint,clock,sample,state};
}
const token='requestAnimationFrame(ld);})();';
assert.equal(src.split(token).length,2);
const html=src.replace(token,()=> '('+inspection+')();})();');
const report={version:src.match(/name="harbour-rush-build" content="([^"]+)"/)[1],sha256:require('crypto').createHash('sha256').update(src).digest('hex')};
const formats={phone:[390,844,true],small:[320,568,true],touch:[844,390,true],desktop:[1280,800,false],tablet:[768,1024,true]};
async function check(b,mode){
 const [width,height,mob]=formats[mode],p=await b.newPage({viewport:{width,height},hasTouch:mob,isMobile:mob,deviceScaleFactor:mob?2:1});
 p.setDefaultTimeout(150000);
 p.on('pageerror',e=>{errors.push(e.message);console.error(e.message)});
 p.on('console',m=>{if(m.type()==='error'){errors.push(m.text().slice(0,600));console.error(errors.at(-1))}});
 await p.route('http://127.0.0.1:8787/**',r=>{
  const u=new URL(r.request().url()).pathname;
  if(u==='/')return r.fulfill({body:html,contentType:'text/html'});
  if(/^\/assets\/[a-zA-Z0-9_.+-]+$/.test(u))return r.fulfill({path:path.resolve(u.slice(1))});
  return r.fulfill({status:204});
 });
 const cdp=await p.context().newCDPSession(p);
 if(mob)await cdp.send('Emulation.setSafeAreaInsetsOverride',{insets:width>height?{left:47,right:47,bottom:21,top:0}:{left:0,right:0,bottom:34,top:47}});
 await p.goto('http://127.0.0.1:8787/');await p.waitForFunction(()=>window.game23);
 const read=()=>p.evaluate(()=>game23.state()),tick=n=>p.evaluate(n=>game23.clock(n),n);
 const sample=n=>p.evaluate(n=>game23.sample(n),n);
 const press=id=>mob?p.locator(id).tap():p.locator(id).click();
 async function capture(id,phase=0){
   const data=await p.evaluate(phase=>game23.paint(phase),phase);assert.equal(data.gl,0);
   await p.screenshot({path:path.join(out,mode+'-'+id+'.png'),scale:'css',timeout:160000});
   return data
 }
 const initial=await sample(0),idle=await tick(2400),moving=await sample(6);
 assert(initial.title&&initial.visible&&idle.waiting&&moving.el===0&&moving.clock===0&&!initial.controls);
 assert.deepEqual(initial.player,moving.player);assert.deepEqual(initial.car,moving.car);assert.notDeepEqual(initial.eye,moving.eye);
 const title=await p.locator('#splash23').innerText();
 assert(title.includes('by Ronald Au Yeung')&&title.includes('Made by Astra 6.3')&&title.includes('開始比賽')&&title.includes('Free Roam'));
 await press('#free23');const free=await sample(0);
 assert(free.mode==='free'&&free.clock===0&&!free.title&&!free.visible);
 if(mob){assert(free.controls);await press('#roam')}else await p.keyboard.press('f');
 const back=await sample(0);assert(back.title&&back.visible&&back.mode==='race');
 await press('#start23');const start=await read();
 assert(!start.visible&&!start.title&&start.clock===3&&start.el===0);
 await tick(120);const countdown=await sample(0);
 assert(countdown.el===0&&Math.abs(countdown.clock-2)<.0001);
 await tick(241);const go=await sample(0);
 assert(go.el<=.01&&go.clock===0&&!go.waiting);
 let motion;
 if(mob){
   const points=await p.evaluate(()=>['KeyW','KeyD'].map((id,i)=>{
     const r=document.querySelector('[data-hold="'+id+'"]').getBoundingClientRect();
     return {x:r.x+r.width/2,y:r.y+r.height/2,id:i+1}
   }));
   const touch=(type,touchPoints)=>cdp.send('Input.dispatchTouchEvent',{type,touchPoints});
   await touch('touchStart',points.slice(0,1));await tick(122);
   await touch('touchStart',points);motion=await tick(15);
   assert(motion.fingers===2&&motion.gas&&motion.turn&&motion.player[1]<initial.player[1]);
   await touch('touchEnd',[]);
   const release=await read();assert(!release.turn&&!release.gas&&release.fingers===0)
 }else{
   await p.keyboard.down('w');motion=await tick(143);await p.keyboard.up('w');
   assert(motion.player[1]<initial.player[1]);
 }
 let shot;
 if(!process.env.NO_SHOTS)shot=await capture('driving');
 if(process.env.STREET_VIEWS){
   for(const side of [false,true]){
     await p.evaluate(side=>game23.driver(side),side);
     await capture(side?'sai-yeung-choi':'nathan');
   }
 }
 report[mode]={initial,idle,moving,free,back,start,countdown,go,motion,shot};
 console.log(mode,'PASS',motion.player,shot?.calls,shot?.triangles);await p.close()
}
(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROMIUM||'/usr/bin/chromium',args:['--no-sandbox','--enable-unsafe-swiftshader','--use-angle=swiftshader','--disable-dev-shm-usage']});
 try{
  for(const mode of chosen.length?chosen:['desktop','touch','phone'])await check(b,mode);
  assert.deepEqual(errors,[]);fs.writeFileSync(path.join(out,'menu.json'),JSON.stringify(report,null,2))
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
