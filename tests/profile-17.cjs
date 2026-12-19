// Compare actual submitted WebGL work. Run from the repository root.
// node tests/profile-17.cjs [--landmarks]
// Use a full clone containing 49e0d16. No dependencies are added to the game.
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const {execFileSync}=require('node:child_process');
const {chromium}=require('playwright-core');
const hash=html=>require('node:crypto').createHash('sha256').update(html).digest('hex');
const out=path.resolve(process.env.CAPTURE||'profile-output');
const old=execFileSync('git',['show','49e0d16:index.html'],{encoding:'utf8',maxBuffer:8*1024*1024});
const builds={previous:old,final:fs.readFileSync('index.html','utf8')};
const landmarks=[
 // name, output resolution, camera, target, vertical field of view
 ['langham',806,1075,-130.64,1.435,-168.24,-117.91,8.27,-159.88,88],
 ['argyle',806,1075,42.4,1.52,-195.82,43.32,3.02,-202.2,54],
 ['sincere',1203,902,144.96,1.64,-197.28,152.07,2.87,-203.12,49],
 ['ctma',1121,1075,5.33,1.56,191.17,23.51,5.94,205.68,43],
 ['fish',1203,800,113.36,1.53,-398.97,110.74,1.38,-402.26,51],
 ['shoes',1203,708,175.22,1.69,-26.67,178.61,4.14,-62.18,40]
];
function meter(){
  const stats=()=>({triangles:qh,calls:Xh,width:Mi.domElement.width,height:Mi.domElement.height});
  const grid=()=>{
    hl();bi=0;Zf.visible=true;nn.KeyW=true;
    for(let n=0;n<617;n++)Zy(1/120);
    nn.KeyW=false;
    j0(1/60);Q0();em();scans13.first();return stats()
  };
  // Only these architectural views set a camera or hide the player's car.
  const facade=([x,y,z,a,b,c,fov])=>{
    hl(false);Wo=Rr=0;sn=6;bi=0;
    Object.assign(I,{x,z,h:0,v:0});j0(1/60);
    Zf.visible=false;Yo.car.value.set(1000,0,1000);
    rn.position.set(x,y,z);Os.set(a,b,c);rn.fov=fov;
    rn.updateProjectionMatrix();rn.lookAt(Os);
    Q0();Na.style.visibility='hidden';return stats()
  };
  const sample=()=>{
    const gl=Mi.getContext(),original=gl.bufferSubData;
    let bytes=0,updates=0;
    const pixel=new Uint8Array(4);
    const finish=()=>{
      gl.readPixels(0,0,1,1,gl.RGBA,gl.UNSIGNED_BYTE,pixel);
      if(gl.getError()!==gl.NO_ERROR)throw Error('WebGL error during profile')
    };
    const initial=grid();finish();
    gl.bufferSubData=function(target,offset,src,start=0,length){
      updates++;
      bytes+=length?length*src.BYTES_PER_ELEMENT:src.byteLength-start*src.BYTES_PER_ELEMENT;
      return original.apply(this,arguments)
    };
    const log=[];
    try {
      nn.KeyW=true;
      for(let i=-1;i<8;i++){
        updates=bytes=0;
        if(i>=0){Zy(1/120);Zy(1/120);j0(1/60)}
        Q0();em();finish();
        log.push({...stats(),bytes,updates})
      }
    }finally{gl.bufferSubData=original;nn.KeyW=false}
    const moving=log.slice(1),meanBytes=moving.reduce((s,a)=>s+a.bytes,0)/moving.length;
    return {initial,held:log[0],moving,meanBytes}
  };
  window.profile={grid,facade,sample,ready:()=>Object.keys(scans13.loaded).length===7}
}
async function capture(browser,label,src){
  const tag='requestAnimationFrame(ld);})();';
  assert.equal(src.split(tag).length,2);
  const body=src.replace(tag,()=> '('+meter.toString()+')();})();');
  const p=await browser.newPage({viewport:{width:640,height:400}});
  p.setDefaultTimeout(120000);
  const errors=[];
  p.on('pageerror',e=>errors.push(e.message));
  p.on('console',m=>{if(m.type()==='error')errors.push(m.text().slice(0,256))});
  await p.route('http://127.0.0.1:3265/**',r=>{
    const uri=new URL(r.request().url()).pathname;
    if(uri==='/index.html')return r.fulfill({contentType:'text/html',body});
    if(/^\/assets\/[\w.+-]+$/.test(uri))return r.fulfill({path:path.resolve(uri.slice(1))});
    return r.fulfill({status:204})
  });
  await p.goto('http://127.0.0.1:3265/index.html');
  await p.waitForFunction(()=>!!window.profile);
  await p.evaluate(()=>profile.grid());
  await p.waitForFunction(()=>profile.ready());
  const result={sha256:hash(src),...await p.evaluate(()=>profile.sample())};
  console.log(label,result.initial,result.held.bytes,result.meanBytes);
  if(process.argv.includes('--landmarks')){
    result.views={};
    for(const [name,width,height,...view] of landmarks){
      await p.setViewportSize({width,height});
      await p.waitForFunction(([w,h])=>[...document.querySelectorAll('canvas')].some(el=>el.id!=='hud'&&el.width===w&&el.height===h),[width,height]);
      result.views[name]=await p.evaluate(v=>profile.facade(v),view);
      await p.screenshot({path:path.join(out,label+'-'+name+'.png')});
      console.log(label,name,result.views[name])
    }
  }
  await p.close();
  assert.deepEqual(errors,[]);
  return result
}
(async()=>{
  fs.mkdirSync(out,{recursive:true});
  const b=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||'/usr/bin/chromium',
    args:['--no-sandbox','--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-dev-shm-usage']});
  try{
    const result={browser:b.version()};
    for(const [label,src] of Object.entries(builds))result[label]=await capture(b,label,src);
    fs.writeFileSync(path.join(out,'profile.json'),JSON.stringify(result,null,2)+'\n')
  }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});

