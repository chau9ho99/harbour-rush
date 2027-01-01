const {chromium}=require('playwright-core'),fs=require('node:fs'),assert=require('node:assert/strict'),path=require('node:path');
const out=process.argv[2]||'/tmp/prototype';fs.mkdirSync(out,{recursive:true});
const code=fs.readFileSync('prototype/drive.js','utf8'),game=fs.readFileSync('index.html','utf8');
assert(fs.readFileSync('prototype/handling.js','utf8').includes(game.slice(game.indexOf('function By('),game.indexOf('function J0(',game.indexOf('function By(')))));
(async()=>{
 const browser=await chromium.launch({executablePath:'/usr/bin/chromium',args:['--no-sandbox','--enable-unsafe-swiftshader','--use-angle=swiftshader']});
 try{
 const errors=[];
 const p=await browser.newPage({viewport:{width:1152,height:720},hasTouch:true});
 p.on('pageerror',e=>{console.log(e);errors.push(e.message)});p.on('console',m=>{if(m.type()==='error'){console.log(m.text());errors.push(m.text())}});
 const test=code.trim().replace(/requestAnimationFrame\(frame\)$/,`window.test=n=>{
 for(let j=0;j<n;j++)step();draw();
 return {x:I.x,z:I.z,v:I.v,passed,calls:renderer.info.render.calls,tris:renderer.info.render.triangles,gl:renderer.getContext().getError()}
 }`);
 await p.route('http://localhost:8111/**',r=>{
   let file=new URL(r.request().url()).pathname.slice(1);
   if(file==='prototype/drive.js')return r.fulfill({body:test,contentType:'application/javascript'});
   if(file==='prototype.html'||/^prototype\/[a-z.]+$/.test(file))return r.fulfill({path:path.resolve(file)});
   return r.fulfill({status:204})
 });
 p.setDefaultTimeout(120000);await p.goto('http://localhost:8111/prototype.html');await p.waitForFunction(()=>window.test);
 async function snap(name,steps){
   const data=await p.evaluate(n=>test(n),steps);
   console.log(name,data);assert.equal(data.gl,0);
   await p.screenshot({path:path.join(out,name+'.png')});return data
 }
 await snap('opening',0);await p.keyboard.down('w');
 await snap('approach',602);
 await p.click('#look');const under=await snap('under',92);assert(Math.abs(under.z)<2);await p.click('#look');
 const drive=await snap('beyond',73);assert(drive.passed&&drive.v>30);
 await p.keyboard.up('w');await p.keyboard.press('r');await p.setViewportSize({width:1300,height:815});
 await p.click('#open');await p.screenshot({path:path.join(out,'plan.png')});await p.click('#back');
 await p.setViewportSize({width:390,height:844});await p.waitForFunction(()=>document.querySelector('#world').width===390);await snap('phone',0);
 const gas=await p.locator('#gas').boundingBox(),cdp=await p.context().newCDPSession(p);
 await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:gas.x+10,y:gas.y+10}]});
 await snap('mobile-approach',602);await p.click('#look');await snap('mobile-under',92);await p.click('#look');
 const end=await snap('mobile-beyond',73);
 await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
 assert(end.passed&&end.v>30);assert.equal(end.z,drive.z);
 await p.keyboard.down('s');const brake=await p.evaluate(()=>test(120));assert(brake.v<end.v);
 await p.keyboard.up('s');await p.keyboard.press('r');await p.keyboard.down('w');await p.keyboard.down('d');
 const turn=await p.evaluate(()=>test(120));assert(turn.x<1.58);assert.deepEqual(errors,[]);
 console.log("PASS • keyboard, touch, reset, brakes, steering, map and two bridge passes")
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
