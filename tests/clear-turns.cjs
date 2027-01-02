// Run from the repository root. Measure cross sections of the built scene,
// then drive the production player with ordinary keys at 120 Hz.
const {chromium}=require('playwright-core');
const fs=require('node:fs'),assert=require('node:assert/strict');
function audit(){
  hl(true);bn=true;
  const grid=new Map(),unit=8,cell=n=>Math.floor(n/unit);
  function put(x,z,a,b,c,d,tag){
    for(let i=cell(Math.min(x,a,c));i<=cell(Math.max(x,a,c));i++)
      for(let j=cell(Math.min(z,b,d));j<=cell(Math.max(z,b,d));j++){
        const k=i*1000+j;
        if(!grid.has(k))grid.set(k,[]);
        grid.get(k).push([x,z,a,b,c,d,tag])
      }
  }
  function mesh(g,tag,m=null,k=0){
    const p=g.attributes.position.array,idx=g.index?.array;
    const v=[];
    for(let i=0;i<p.length;i+=3){
      const a=p[i],b=p[i+1],c=p[i+2];
      const row=j=>m[k+j]*a+m[k+j+4]*b+m[k+j+8]*c+m[k+j+12];
      const x=m?row(0):a,z=m?row(2):c;
      v.push([x,z,(m?row(1):b)-rise29(x,z)])
    }
    for(let i=0;i<(idx?idx.length:v.length);i+=3){
      const [x,z,h]=v[idx?idx[i]:i],[a,b,y]=v[idx?idx[i+1]:i+1],[c,d,t]=v[idx?idx[i+2]:i+2];
      if(Math.max(h,y,t)<.18||Math.min(h,y,t)>2.05)continue;
      put(x,z,a,b,c,d,tag)
    }
  }
  for(const batch of Nh)for(const item of batch.items){
    const m=batch.matrices,j=item.j;
    if(Math.abs(m[j+13]-rise29(item.x,item.z)-1.1)>item.r+1.4)continue;
    mesh(batch.m.geometry,'prop '+batch.paint[item.i+3]+' '+[item.x,item.z].map(Math.round),m,j)
  }
  for(const m of di.children)if(m.isMesh&&!m.isInstancedMesh&&
    (m.material?.uniforms?.goods293||m.geometry.attributes.paint))
    mesh(m.geometry,m.name||'merged');
  function vehicle(x,z,h,w,l,add){
    const corner=(s,t)=>[x+s*w*Math.cos(h)+t*l*Math.sin(h),z+s*w*Math.sin(h)-t*l*Math.cos(h)];
    const a=corner(-1,1),b=corner(1,1),c=corner(1,-1),d=corner(-1,-1);
    add(...a,...b,...c);add(...c,...d,...a)
  }
  const park=(x,z,h,w,l)=>vehicle(x,z,h,w,l,(...tri)=>put(...tri,'parked '+[x,z].map(Math.round)));
  for(const [x,z,h,type] of market.parking)park(x,z,h,type<0?1.14:1,type<0?3.56:type===4?2.56:2.37);
  for(const {x,z,h} of taxis26)park(x,z,h,.9,2.3);
  for(const {x,side,mini} of stops294)park(x,-191+side*9.74,le/2,mini?1.04:1.275,mini?3.47:5.5);
  for(const [x,,z,h] of scooters15)park(x,z,h,.37,1);
  const turns=Object.entries(route29).map(([key,j])=>{
    const b=fn[j-1],start=b.s-Hs;
    return {key,from:start-15,end:start+b.l+6,min:Infinity,live:Infinity}
  });
  const gates=Qi.map((d,i)=>({key:'CP'+(i+1),from:d-15,end:d+3,min:Infinity,live:Infinity}));
  const checks=turns.concat(gates);
  const fife=fn[route29.fife-1];
  const right=guidance297({b:fife,t:5,s:fife.s-Hs+5});
  if(!right.now||right.dir!==1||nextBend16(station29("fife",1)).dir!==-1)
    throw Error("Fife must show right through the apex, then left");
  function section(d,live){
    const p=Pt(d),s=Math.sin(p.h),c=Math.cos(p.h),b=fn[p.leg];
    const width=edge16(b,Bn(d+Hs,Sn)-b.s);
    const bars=[];
    // Intersect the transverse line with each triangle's ground projection.
    function cut(x,z,a,b,e,f,tag){
      const u=(x-p.x)*s-(z-p.z)*c,v=(a-p.x)*s-(b-p.z)*c,w=(e-p.x)*s-(f-p.z)*c;
      if(Math.min(u,v,w)>0||Math.max(u,v,w)<0)return;
      const A=(x-p.x)*c+(z-p.z)*s,B=(a-p.x)*c+(b-p.z)*s,C=(e-p.x)*c+(f-p.z)*s;
      let lo=Infinity,hi=-Infinity;
      function edge(t,q,l,r){
        if(t*q>0)return;
        const k=t===q?l:l+(r-l)*t/(t-q);
        lo=Math.min(lo,k);hi=Math.max(hi,k)
      }
      edge(u,v,A,B);edge(v,w,B,C);edge(w,u,C,A);
      if(!live&&tag.startsWith("parked")&&Math.min(width,hi)-Math.max(-width,lo)>.08)
        throw Error(tag+" projects into the road at "+d);
      if(hi>=-width&&lo<=width)bars.push([lo,hi,tag])
    }
    for(let i=cell(p.x-width);i<=cell(p.x+width);i++)
      for(let j=cell(p.z-width);j<=cell(p.z+width);j++)
        for(const tri of grid.get(i*1000+j)||[])cut(...tri);
    if(live)for(const car of zn)if(Math.abs(car.speed)<.5){
      const q=Pt(car.d,car.offset);
      if(Math.hypot(q.x-p.x,q.z-p.z)<width+car.l+2)
        vehicle(q.x,q.z,q.h,car.w,car.l,(...tri)=>cut(...tri,'stopped '+car.idx))
    }
    bars.sort((a,b)=>a[0]-b[0]);
    const open=[];
    let last=-width,best=0,left='edge',info;
    for(const [a,b,tag] of bars.concat([[width,width,'edge']])){
      if(a-last>=4)open.push([last+2,a-2]);
      if(a-last>best){best=a-last;info=[left,tag]}
      if(b>last){last=b;left=tag}
    }
    return [best,[p.x,p.z].map(Math.round),info,open]
  }
  // A wide gap on alternating sides of a median is not a route. Propagate
  // reachable centres for a 4 m corridor, limiting sideways travel to
  // 12.5 cm per 25 cm forward, including the approaches and exits.
  for(const row of checks){
    let reachable=[[-Infinity,Infinity]];
    for(let d=row.from;d<=row.end;d+=.25){
      const [w,at,hit,open]=section(d,false);
      reachable=open.flatMap(([a,b])=>reachable.map(([l,r])=>
        [Math.max(a,l-.125),Math.min(b,r+.125)]).filter(([l,r])=>l<=r));
      if(!reachable.length)throw Error('No continuous corridor on '+row.key+' at '+at);
      if(w<row.min)Object.assign(row,{min:w,at,hit})
    }
  }
  // Test the F1 independently against the actual scenery. Transform each
  // candidate triangle into the car frame and separate on the two body
  // axes and all three triangle edge normals.
  function checkCar(p){
    const c=Math.cos(p.h),s=Math.sin(p.h);
    for(let i=cell(p.x-3);i<=cell(p.x+3);i++)
      for(let j=cell(p.z-3);j<=cell(p.z+3);j++)
        for(const tri of grid.get(i*1000+j)||[]){
          const v=[];
          for(let k=0;k<6;k+=2){
            const x=tri[k]-p.x,z=tri[k+1]-p.z;
            v.push([x*c+z*s,x*s-z*c])
          }
          function separated(a,b){
            const r=Math.abs(a)+2.8*Math.abs(b);
            if(!r)return false;
            const q=v.map(([x,z])=>a*x+b*z);
            return Math.min(...q)>=r||Math.max(...q)<=-r
          }
          if(separated(1,0)||separated(0,1))continue;
          if(!v.some(([x,z],k)=>separated(z-v[(k+1)%3][1],v[(k+1)%3][0]-x)))
            throw Error('F1 overlaps '+tri[6]+' at '+ae.d)
        }
  }
  let next=0,impacts=[];
  for(let tick=0;tick<120*225&&!$e;tick++){
    const bend=nextBend16(ei),road=Pt(ei),radius=Math.abs(road.radius||bend.r);
    const turn=radius<30?Math.sqrt(12.6*radius):32;
    const speed=Math.min(52,road.bend?turn:Math.sqrt(turn**2+21*Math.max(0,bend.d-6)));
    const d=ei+Math.max(4.3,Math.abs(I.v)*.36+1.25),h=Pt(d);
    const q=Pt(d,h.leg===0||h.leg===route29.home?-2.3:h.leg===route29.mongKok&&Math.abs(h.x)<12?-1.4:-1);
    const angle=wi(Math.atan2(q.x-I.x,I.z-q.z)-I.h);
    Object.assign(nn,{KeyW:I.v<speed-.2,KeyS:I.v>speed+.6,KeyA:angle<-.046,KeyD:angle>.046});
    const old=rs;
    Zy(1/120);
    if(rs&&!old)impacts.push([ei,I.x,I.z].map(Math.round));
    if(ei>=next){
      next=ei+.24;
      for(const row of checks)if(ei>=row.from&&ei<=row.end){
        const [w,at,hit]=section(ei,true);
        if(w<row.live)Object.assign(row,{live:w,where:at,obstacles:hit})
      }
    }
  }
  const result={checks,impacts,progress:ei,cn,finish:qn[final16]};
  hl(true);bn=true;
  for(let tick=0;tick<120*210&&ae.d<Sn;tick++){
    ni+=1/120;Ny(1/120);Oy(1/120);
    if(checks.some(r=>ae.d>=r.from&&ae.d<=r.end))checkCar(Pt(ae.d,ae.o))
  }
  if(ae.d<Sn)throw Error('F1 failed to finish');
  return result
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
    await p.goto('http://localhost:8713/',{timeout:150000});
    await p.waitForFunction(()=>!!window.audit29,null,{timeout:150000});
    const result=await p.evaluate(()=>audit29());
    console.log(JSON.stringify(result));
    assert.equal(result.cn,16);
    assert(result.finish>0&&result.finish<225);
    assert.equal(result.checks.length,33);
    for(const r of result.checks)assert(r.min>=6&&r.live>=4,r.key)
  }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
