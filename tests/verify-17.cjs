// Scripted browser checks for the production HTML. Requires Node 20+, playwright-core
// and Chromium. Run from the repo root with node tests/verify-17.cjs [output-dir].
// The test replaces only the animation-loop entry point in the browser response.
// It never writes a player position, race progress, rival position, or checkpoint.
const { chromium } = require('playwright-core');
const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const out = path.resolve(process.argv[2] || 'verify-output');
const original = fs.readFileSync('index.html','utf8');
const tag = 'requestAnimationFrame(ld);})();';
assert.equal(original.split(tag).length, 2);
fs.mkdirSync(out,{recursive:true});
function instrumentation(){
  const rounded = (n,d=4) => +n.toFixed(d);
  const state = () => ({
    progress:rounded(ei), metres:rounded(Sn), countdown:rounded(Rn), elapsed:rounded(ni),
    speedKmh:rounded(I.v*3.6), heading:rounded(I.h,6), steer:rounded(I.steer,6),
    pressed:[...Ha.values()].map(v=>v.key), keys:Object.keys(nn).filter(k=>nn[k]),
    checkpoint:cn, race:tt, started:bn, result:$e, rivalMetres:rounded(ae.d),
    mobile:ui, fx:quality12, audio:ft?.state, score:ki(qn[final16]??ni),
    splits:qn.map(a=>rounded(a)), saved:(JSON.parse(localStorage.getItem(Bm)||'[]')).map(a=>rounded(a))
  });
  const tick = n => {for(let i=0;i<n;i++)Zy(1/120);return state()};
  const render = () => {
    j0(1/60);Q0();em();Wm();scans13.first();
    return {triangles:qh,calls:Xh,buffer:[Mi.domElement.width,Mi.domElement.height],gl:Mi.getContext().getError()}
  };
  const throughStart=()=>{for(let n=0;n<=362&&Rn>0;n++)Zy(1/120);return state()};
  const pilot=(()=>{
    let rivalContacts=0,impacts=0,longestStep=0,maxSpeed=0,cp=[],steps=0,contact=0;
    // The long mobile run uses synthetic touch PointerEvents on the visible
    // controls. The separate two-finger check below uses browser touch input.
    let eventCount=0,twoTicks=0,maxFingers=0;
    const finger=[null,null],points=new Map();
    const pad=(which,key)=>{
      if(finger[which]===key)return;
      const send=(code,down)=>{
        const button=document.querySelector('[data-hold="'+code+'"]');
        if(!points.has(code)){
          const r=button.getBoundingClientRect();
          points.set(code,{clientX:r.left+r.width/2,clientY:r.top+r.height/2})
        }
        const point=points.get(code);
        if(document.elementFromPoint(point.clientX,point.clientY)!==button)throw Error('Covered control '+code);
        button.dispatchEvent(new PointerEvent(down?'pointerdown':'pointerup',{
          pointerId:100+which,pointerType:'touch',isPrimary:which===0,
          button:0,buttons:+down,pressure:down?.55:0,...point,cancelable:true,bubbles:true
        }));
        eventCount++
      };
      if(finger[which])send(finger[which],false);
      if(key)send(key,true);
      finger[which]=key
    };
    return (mobileLap=false) => {
      const set=(code,down)=>{
        if(!!nn[code]===down)return;
        window.dispatchEvent(new KeyboardEvent(down?'keydown':'keyup',{code,cancelable:true,bubbles:true}));
      };
      const next=cn+1;
      while(steps<120*225&&!$e&&cn<next){
        // Follow the centreline using ordinary digital input. Slow down
        // for short-radius turns and tuck in on the two Nathan Road legs.
        const bend=nextBend16(ei),road=Pt(ei),tight=Math.abs(road.radius||bend.r)<30;
        const corner=tight?Math.sqrt(10.9*Math.abs(road.radius||bend.r)):29,look=Math.max(4.3,Math.abs(I.v)*.36+1.25);
        const target=Math.min(49,road.bend?corner:Math.sqrt(corner**2+21*Math.max(0,bend.d-6)));
        const d=ei+look,h=Pt(d);
        let offset=h.leg===0||h.leg===route29.home?-2.3:-1;
        if(h.leg===route29.mongKok&&Math.abs(h.x)<12)offset=-1.4;
        const p=Pt(d,offset),angle=wi(Math.atan2(p.x-I.x,I.z-p.z)-I.h);
        if(mobileLap){
          pad(0,I.v<target-.2?'KeyW':I.v>target+.6?'KeyS':null);
          pad(1,angle<-.046?'KeyA':angle>.046?'KeyD':null);
          maxFingers=Math.max(maxFingers,Ha.size);
          if(Ha.size===2)twoTicks++;
        }else{
          set('KeyW',I.v<target-.2);set('KeyS',I.v>target+.6);
          set('KeyA',angle<-.046);set('KeyD',angle>.046);
        }
        const prev=ei,gate=cn;
        Zy(1/120);steps++;
        const scale=Pt(ae.d).scale;
        for(const c of zn){
          if(Math.abs(qs(c.d-ae.d))<c.l+2.8&&Math.abs(c.offset-ae.o)*scale<c.w+1)rivalContacts++;
        }
        if(!(steps%2))j0(1/60);
        if(rs>0&&!contact)impacts++;
        contact=rs;
        longestStep=Math.max(longestStep,Math.abs(ei-prev));
        maxSpeed=Math.max(maxSpeed,I.v*3.6);
        if(gate!==cn)cp.push([cn,splits16[gate][1],rounded(ei,2),rounded(qn[gate],4)]);
      }
      if($e){
        if(mobileLap){pad(0,null);pad(1,null)}
        else for(const key of ['KeyW','KeyS','KeyA','KeyD'])set(key,false);
      }
      return {finish:state(),course:cp,timedTicks:steps,traffic:zn.length,impacts,rivalContacts,
        touch:mobileLap?{eventCount,twoTicks,maxFingers}:undefined,
        maxSpeedKmh:rounded(maxSpeed,2),longestStep:rounded(longestStep),splitTime:ki(qn[final16]||0)}
    }
  })();
  const bench = count=>{
    const gl=Mi.getContext(),a=new Uint8Array(4);
    const one=()=>{tick(1);const metric=render();gl.readPixels(0,0,1,1,gl.RGBA,gl.UNSIGNED_BYTE,a);return metric};
    one();const start=performance.now();
    let last;for(let i=0;i<count;i++)last=one();
    const duration=performance.now()-start;
    const ext=gl.getExtension('WEBGL_debug_renderer_info');
    return {frames:count,milliseconds:rounded(duration,1),synchronizedFps:rounded(1000*count/duration,3),
      device:ext?gl.getParameter(ext.UNMASKED_RENDERER_WEBGL):gl.getParameter(gl.RENDERER),last}
  };
  window.run17={state,tick,throughStart,pilot,render,bench,scanned:()=>Object.keys(scans13.loaded)};
}
const html=original.replace(tag,()=> '('+instrumentation.toString()+')();})();');
const errors=[],report={sha256:require('node:crypto').createHash('sha256').update(original).digest('hex'),version:original.match(/name="harbour-rush-build" content="([^"]+)"/)?.[1]};
async function open(b,mobile){
  const p=await b.newPage(mobile?{isMobile:true,hasTouch:true,deviceScaleFactor:3,viewport:{width:844,height:390}}:{viewport:{width:1280,height:800}});
  p.setDefaultTimeout(120000);
  p.on('pageerror',e=>{errors.push(e.message);console.error(e.message)});
  p.on('console',m=>{if(m.type()==='error')errors.push(m.text().slice(0,256))});
  await p.route('http://127.0.0.1:3265/**',r=>{
    const uri=new URL(r.request().url()).pathname;
    if(uri==='/index.html')return r.fulfill({contentType:'text/html',body:html});
    if(/^\/assets\/[a-zA-Z0-9_.+-]+$/.test(uri))return r.fulfill({path:path.join(process.cwd(),uri.slice(1))});
    return r.fulfill({status:204})
  });
  const cdp=await p.context().newCDPSession(p);
  if(mobile)await cdp.send('Emulation.setSafeAreaInsetsOverride',{insets:{left:47,right:47,top:0,bottom:21}});
  await p.goto('http://127.0.0.1:3265/index.html');
  await p.waitForFunction(()=>!!window.run17);
  const first=await p.evaluate(()=>run17.render());
  assert.equal(first.gl,0);
  await p.waitForFunction(()=>run17.scanned().length===7);
  return {p,cdp}
}
async function shot(p,name){
  // Let the newly composited overlay and the WebGL surface reach the
  // same browser frame even when the CPU renderer trails by several seconds.
  const frame=await p.evaluate(async()=>{
    const frame=run17.render(),gl=document.querySelector('canvas:not(#hud)').getContext('webgl2');
    gl.readPixels(0,0,1,1,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array(4));
    await new Promise(done=>requestAnimationFrame(()=>requestAnimationFrame(()=>done())));
    return frame
  });
  assert.equal(frame.gl,0);
  await p.screenshot({path:path.join(out,name+'.png'),scale:'css',timeout:120000});
  return frame
}
async function desktop(b){
  const {p}=await open(b,false);
  const initial=await p.evaluate(()=>run17.state());
  assert.equal(initial.started,false);assert.equal(initial.race,true);
  await p.keyboard.down('w');
  const start=await p.evaluate(()=>run17.tick(1));
  assert.ok(start.countdown>2.98&&start.elapsed===0);
  const countdownFrame=await shot(p,'countdown');
  const go=await p.evaluate(()=>run17.throughStart());
  assert.equal(go.elapsed,0);assert.equal(go.countdown,0);
  let result;
  const frames=[];
  for(let checkpoint=1;checkpoint<=16;checkpoint++){
    result=await p.evaluate(()=>run17.pilot());
    assert.equal(result.finish.checkpoint,checkpoint);
    console.log('Split',checkpoint,result.course.at(-1));
    if(checkpoint<16)frames.push(await shot(p,'gate-'+checkpoint));
  }
  await p.keyboard.up('w');
  console.log('RACE',JSON.stringify(result));
  const finishFrame=await shot(p,'finish');
  assert.equal(result.finish.result,'VICTORY');
  assert.equal(result.rivalContacts,0);
  assert(result.finish.rivalMetres>result.finish.metres*.8,'Rival stranded in traffic');
  assert.deepEqual(result.course.map(i=>i[0]),Array.from({length:16},(_,i)=>i+1));
  assert.equal(result.splitTime,result.finish.score);
  assert.deepEqual(result.finish.splits,result.finish.saved);
  assert.ok(result.longestStep<1.1);
  await p.keyboard.press('Enter');
  const restart=await p.evaluate(()=>run17.state());
  assert.equal(restart.countdown,3);assert.equal(restart.checkpoint,0);
  assert.deepEqual(restart.saved,result.finish.saved);
  const restartFrame=await shot(p,'restart');
  report.desktop={initial,start,go,countdownFrame,...result,frames,finishFrame,restart,restartFrame};
  if(process.env.BENCH)report.desktop.benchmark=await p.evaluate(n=>run17.bench(n),+process.env.BENCH);
  await p.close()
}

async function mobile(b){
  const {p,cdp}=await open(b,true);
  const initial=await p.evaluate(()=>run17.state());
  assert.equal(initial.mobile,true);
  await p.locator('#start23').tap();
  const start=await p.evaluate(()=>run17.state());
  assert.ok(start.started&&start.countdown>0);
  const go=await p.evaluate(()=>run17.throughStart());
  const points=await p.evaluate(()=>['KeyW','KeyD'].map((k,i)=>{
    const r=document.querySelector('[data-hold="'+k+'"]').getBoundingClientRect();
    return {id:i+1,x:r.x+.5*r.width,y:r.y+.5*r.height}
  }));
  const touch=(type,touchPoints)=>cdp.send('Input.dispatchTouchEvent',{type,touchPoints});
  await touch('touchStart',points.slice(0,1));
  const straight=await p.evaluate(()=>run17.tick(216));
  await touch('touchStart',points);
  const turn=await p.evaluate(()=>run17.tick(44));
  const highlighted=await p.locator('button[data-hold].down').evaluateAll(a=>a.map(b=>b.dataset.hold).sort());
  const turnFrame=await shot(p,'two-finger');
  await touch('touchEnd',[]);
  const release=await p.evaluate(()=>run17.tick(50));
  console.log('TOUCH',JSON.stringify({initial,points,go,straight,turn,release}));
  assert.deepEqual(highlighted,['KeyD','KeyW']);
  assert.equal(await p.locator('button[data-hold].down').count(),0);
  assert.deepEqual(straight.pressed,['KeyW']);
  assert.deepEqual(turn.pressed.sort(),['KeyD','KeyW']);
  assert.deepEqual(turn.keys.sort(),['KeyD','KeyW']);
  assert.ok(straight.speedKmh>10&&turn.speedKmh>straight.speedKmh&&turn.heading-straight.heading>.04);
  assert.deepEqual(release.pressed,[]);assert.deepEqual(release.keys,[]);
  assert.ok(Math.abs(release.steer)<Math.abs(turn.steer));
  assert.equal(turn.audio,'running');
  await touch('touchStart',points);
  await touch('touchCancel',[]);
  const cancel=await p.evaluate(()=>run17.state());
  assert.deepEqual(cancel.keys,[]);assert.deepEqual(cancel.pressed,[]);
  report.mobile={initial,points,start,go,straight,turn,highlighted,turnFrame,release,cancel};
  if(process.env.BENCH)report.mobile.benchmark=await p.evaluate(n=>run17.bench(n),+process.env.BENCH);
  await p.locator('#driving button[data-do="KeyP"]').tap();
  await p.locator('#again').tap();
  const countdown=await p.evaluate(()=>run17.state());
  assert.equal(countdown.countdown,3);
  await p.evaluate(()=>{run17.throughStart();run17.render()});
  const frames=[];
  let result;
  for(let checkpoint=1;checkpoint<=16;checkpoint++){
    result=await p.evaluate(()=>run17.pilot(true));
    console.log('Touch lap',checkpoint,result.course.at(-1));
    assert.equal(result.finish.checkpoint,checkpoint);
    if(checkpoint===4||checkpoint===7)frames.push(await shot(p,'touch-gate-'+checkpoint));
  }
  assert.equal(result.finish.result,'VICTORY');
  assert.equal(result.rivalContacts,0);
  assert(result.finish.rivalMetres>result.finish.metres*.8,'Rival stranded in traffic');
  assert.equal(result.touch.maxFingers,2);
  assert.ok(result.touch.twoTicks>100);
  assert.deepEqual(result.finish.splits,result.finish.saved);
  if(report.desktop)assert.deepEqual(result.course,report.desktop.course);
  // Leave the finish overlay up for several ordinary drawing frames.
  // No further physics steps are taken once the lap has finished.
  const overlay=await p.evaluate(async()=>{
    for(let n=0;n<4;n++){
      await new Promise(done=>requestAnimationFrame(()=>done()));
      run17.render()
    }
    const hud=document.querySelector('#hud');
    const pixels=hud.getContext('2d').getImageData(0,0,hud.width,hud.height).data;
    return {painted:pixels.some((v,i)=>i%4===3&&v>0),status:run17.state().score}
  });
  console.log('Finish overlay',overlay);
  const frame=await shot(p,'m-finish');
  assert.equal(await p.locator('#title').textContent(),'VICTORY');
  assert.ok((await p.locator('#sub').textContent()).includes(result.splitTime));
  await p.locator('#continue').tap();
  const restart=await p.evaluate(()=>run17.state());
  assert.equal(restart.countdown,3);
  assert.equal(restart.checkpoint,0);
  assert.deepEqual(restart.keys,[]);
  report.mobileLap={countdown,...result,frames,frame,restart};
  await p.close()
}
(async()=>{
  const b=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||'/usr/bin/chromium',
    args:['--no-sandbox','--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-dev-shm-usage']});
  report.browser=b.version();
  try{
    if(!process.env.TOUCH_ONLY)await desktop(b);
    await mobile(b);
    assert.deepEqual(errors,[]);
    report.passed=true
  }finally{
    report.errors=errors;
    fs.writeFileSync(path.join(out,'verification.json'),JSON.stringify(report,null,2)+'\n');
    await b.close()
  }
  console.log('PASS',report.version)
})().catch(e=>{console.error(e);process.exitCode=1});
