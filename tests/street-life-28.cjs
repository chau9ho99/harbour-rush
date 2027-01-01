// node tests/street-life-28.cjs [capture-directory]
// Exercise the same code and roster as the game, independent of the draw rate.
const { chromium } = require('playwright-core');
const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');

function inspect() {
  function census() {
    const commuters = Um.filter(a => a.walk28);
    const report = {
      routes: walks28.length, walkers: commuters.length,
      browsers: commuters.filter(a => a.walk28.delay).length,
      friends: Um.filter(a => a.friend28!=null).length,
      umbrellas: commuters.filter(a => a.umbrella).length,
      bags: commuters.filter(a => a.carry).length,
      queues: stands16.map((_, i) => Um.filter(a => a.queue28 === i).length),
      bowls: bowls28.length, samples: 0, minGap: Infinity, maxSpeed: 0,
      minCanopyGap: Infinity, minWindowGap: Infinity
    };
    report.south = {routes:walks29.length, walkers:0, minKerb:Infinity, minClearance:Infinity};
    for (const route of walks29) {
      const {x,z,c,s,len}=route.path, group=commuters.filter(p=>p.walk28.route===route);
      report.south.walkers+=group.length;
      const {period}=group[0].walk28;
      for(let t=0;t<period;t+=.25){
        const pos=group.map(a=>walk28(a,t,{}));
        for(const [i,p] of pos.entries()){
          const u=(p.x-x)*c-(p.z-z)*s,kerb=-(p.x-x)*s-(p.z-z)*c;
          if(!(Math.abs(u)<len/2-5&&kerb>1.37&&kerb<2.96))throw Error('Left footpath '+JSON.stringify(p));
          report.south.minKerb=Math.min(report.south.minKerb,kerb);
          for(const b of pos.slice(i+1))report.south.minClearance=Math.min(report.south.minClearance,Math.hypot(p.x-b.x,p.z-b.z));
        }
      }
    }
    for(const [i] of stands16.entries()){
      const group=Um.filter(a=>a.queue28===i);
      if(new Set(group.map(a=>a.c)).size!==group.length)throw Error('Duplicate outfit at stop '+i);
      for(const a of group){
        const {r,g,b}=a.col15;
        if(!(r<0&&Math.min(-r,g,b)>.06&&Math.max(-r,g,b)<.83))throw Error('Missing commuter colour at stop '+i);
      }
    }
    for (const route of walks28) {
      const group = commuters.filter(a => a.walk28.route === route);
      const {period} = group[0].walk28;
      const friends = Um.filter(a => a.friend28!=null && Math.abs(a.x-route.edge)<4 &&
        a.z>route.lo && a.z<route.hi);
      for (const a of friends) {
        if (nearFixture16(a.x,a.z) || market.obstructed(a)) throw Error('Window group obstructed');
      }
      const prev = group.map(a => walk28(a, 0, {}));
      const points = group.map(() => ({}));
      const dt = period / Math.ceil(period * 10);
      const blocked = p => nearFixture16(p.x, p.z) || market.obstructed(p) ||
        curbCut15(p.x, p.z, .35) || across.some(([z, width]) => Math.abs(p.z-z) < width+.5);
      for (let frame = 1; frame <= Math.round(period/dt); frame++) {
        for (let i = 0; i < group.length; i++) {
          const a = group[i], p = walk28(a, frame*dt, points[i]), last = prev[i];
          const v = Math.hypot(p.x-last.x,p.z-last.z)/dt;
          const yaw = Math.abs(wi(p.h-last.h))/dt;
          if (!(v < 1.8 && yaw < 3.5 && (p.x-route.edge)*route.side > .7 && !blocked(p))) {
            throw Error(JSON.stringify({route,frame,i,p,v,yaw}));
          }
          for (const b of friends) {
            report.minWindowGap = Math.min(report.minWindowGap,Math.hypot(p.x-b.x,p.z-b.z));
          }
          if (a.umbrella) {
            // In world space the dome follows the head, independent of the body width.
            p.cx = p.x-.014*Math.cos(p.h)+.055*Math.sin(p.h);
            p.cz = p.z-.014*Math.sin(p.h)-.055*Math.cos(p.h);
          }
          for (let j = 0; j < i; j++) {
            const b = points[j];
            if (a.umbrella && group[j].umbrella) {
              report.minCanopyGap = Math.min(report.minCanopyGap,Math.hypot(p.cx-b.cx,p.cz-b.cz)-1.06);
            }
            report.minGap = Math.min(report.minGap, Math.hypot(p.x-b.x,p.z-b.z));
          }
          report.maxSpeed = Math.max(report.maxSpeed,v);
          report.samples++;
          Object.assign(last,p);
        }
      }
      for (const a of group) {
        const {offset,stop,delay} = a.walk28;
        const home = walk28(a,0,{}), end = walk28(a,period,{});
        if (Math.hypot(home.x-end.x,home.z-end.z) > 1e-6) throw Error('Open path');
        const turns = end.phase-home.phase;
        if (Math.abs(turns-Math.round(turns))>1e-6 || Math.abs(wi(end.h-home.h))>1e-6)
          throw Error('Discontinuous gait or turn');
        if (delay) {
          const look = walk28(a,stop-offset+delay*.5,{});
          if (look.pace !== 0 || Math.sin(look.h)*route.side < .95) throw Error('Missed shop');
        }
      }
    }
    // Observe all three services at their actual stopping points. The front
    // of the queue should react first and relax again when the bus leaves.
    hl(false);
    const groups = stands16.map((_,i) => Um.filter(a => a.queue28===i));
    const finished = groups.map(() => false);
    report.reactions = groups.map(() => 0);
    for (let tick = 1; tick <= 100*120 && !finished.every(Boolean); tick++) {
      Ny(1/120);
      watchStops28();
      groups.forEach((queue,i) => {
        const first=queueTurn28(queue[0]), last=queueTurn28(queue.at(-1));
        if (!report.reactions[i] && first>.65 && last<.1) report.reactions[i]=tick/120;
        if (report.reactions[i] && !dwell28[i]) {
          if (first!==0 || last!==0) throw Error('Queue still facing departed bus');
          finished[i]=true;
        }
      });
    }
    if (!finished.every(Boolean)) throw Error('Missed bus response '+report.reactions);
    hl(true);
    return report;
  }
  function view({eye, target, time, capture}) {
    tt = false;
    sn = time;
    j0(1/60);
    rn.position.set(...eye);
    Os.set(...target);
    rn.fov = 56;
    rn.updateProjectionMatrix();
    rn.lookAt(Os);
    rn.updateMatrixWorld(true);
    Q0();
    const actors = [...walkers15,farPeople15];
    for (const batch of actors) {
      const m = batch.geometry.attributes.motion28;
      if (!m.array.subarray(0,3*batch.count).every(Number.isFinite)) throw Error('Invalid stride');
    }
    return {
      clock:shopClock28.value, people:actors.reduce((n,b) => n+b.count,0),
      umbrellas:cover8.count, calls:Xh, triangles:qh,
      gl:Mi.getContext().getError(),
      shot:capture ? Mi.domElement.toDataURL('image/jpeg',.94) : null
    };
  }
  window.street28 = {census,view,clock(){market.tick();return shopClock28.value}};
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
    const p = await browser.newPage({viewport:{width:out?960:480,height:out?600:300}});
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
    await p.waitForFunction(()=>!!window.street28);
    const stats = await p.evaluate(()=>street28.census());
    console.log(stats);
    assert(stats.south.routes>=15 && stats.south.walkers>60 && stats.south.minClearance>1);
    assert(stats.routes>=25 && stats.walkers>=250 && stats.minGap>1);
    assert(Number.isFinite(stats.minCanopyGap) && stats.minCanopyGap>0);
    assert(Number.isFinite(stats.minWindowGap) && stats.minWindowGap>.67);
    assert(stats.browsers>0 && stats.friends>0 && stats.umbrellas>0 && stats.bags>0);
    assert(stats.bowls>0 && stats.queues.every(n=>n>=5));
    await p.emulateMedia({reducedMotion:'reduce'});
    assert.equal(await p.evaluate(()=>street28.clock()),-1);
    await p.emulateMedia({reducedMotion:'no-preference'});
    const scenes = [
      ['nathan',[-8.9,1.68,-149],[-13.49,1.33,-161],4],
      ['nathan-later',[-8.9,1.68,-149],[-13.49,1.33,-161],7],
      ['shoppers',[61.31,1.54,-137],[67.32,1.33,-144],5],
      ['kitchen',[-63.1,1.63,-116.32],[-58.56,1.723,-118.35],3.26],
      ['shelter',[-7.95,1.64,-130.44],[-12.12,1.47,-124.86],2]
    ];
    for (const [name,eye,target,time] of scenes.slice(0,out?scenes.length:2)) {
      const {shot,...info} = await p.evaluate(args=>street28.view(args),{eye,target,time,capture:!!out});
      console.log(name,info);
      assert.equal(info.gl,0);
      assert.equal(info.clock,time);
      if (name.startsWith('nathan')) assert(info.people>0 && info.umbrellas>0);
      if (out) fs.writeFileSync(path.join(out,name+'.jpg'),Buffer.from(shot.split(',')[1],'base64'));
    }
    assert.deepEqual(errors,[]);
  } finally {await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
