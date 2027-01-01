import * as T from './three.module.min.js';
import {By,I} from './handling.js';
import {city} from './city.js';
const $=id=>document.getElementById(id);
const inputs=new Set(),ptr=new Map();
const scene=new T.Scene(),cam=new T.PerspectiveCamera(65,1,.09,490);
scene.background=new T.Color(0xc9dce4);
const renderer=new T.WebGLRenderer({canvas:$('world'),antialias:true,alpha:false});
const data=await fetch(new URL('./district.json',import.meta.url)).then(r=>r.json());
const update=await city(scene,data);
const segments=[];
for(const [,name,,,points] of data.roads)for(let j=1;j<points.length;j++)
 segments.push([...points[j-1],...points[j],name]);
function street(){
 let best=Infinity,street;
 for(const [x,z,X,Z,name] of segments){
   const u=X-x,v=Z-z;
   const t=Math.max(0,Math.min(1,((I.x-x)*u+(I.z-z)*v)/(u*u+v*v)));
   const d=(I.x-x-u*t)**2+(I.z-z-v*t)**2;
   if(d<best){street=name;best=d}
 }
 return street
}
// Index the offline inset kerbs by Z so a step only visits nearby boundaries.
const bins=new Map();
for(const polygon of data.drive)for(const ring of polygon)ring.forEach(([x,z],i)=>{
 const [X,Z]=ring[(i+1)%ring.length];
 for(let j=Math.floor(Math.min(z,Z));j<=Math.floor(Math.max(z,Z));j++){
   if(!bins.has(j))bins.set(j,[]);
   bins.get(j).push([x,z,X,Z])
 }
});
function inside(x,z){
 let ok=false;
 for(const [a,b,c,d] of bins.get(Math.floor(z))||[])
   if((b>z)!==(d>z)&&x<a+(z-b)*(c-a)/(d-b))ok=!ok;
 return ok
}
let time=0,map=false,passed=false,tilt=0,looking=false;
function look(enable){
 looking=enable;$('look').setAttribute('aria-pressed',String(enable));
 $('look').textContent=enable?'Level':'Look up'
}
$('look').onclick=()=>look(!looking);
function reset(){
 Object.assign(I,{x:1.58,z:-113,h:Math.PI,v:0,slip:0,steer:0,yaw:0,roll:0,leanV:0,pitch:0,pitchV:0,spring:0,bounce:0});
 update.traffic.reset();
 passed=false;time=tilt=0;look(false)
}
reset();
const held=k=>inputs.has(k)||Array.from(ptr.values()).includes(k);
function step(){
 const x=I.x,z=I.z;
 By(1/120,held('KeyW')||held('ArrowUp'),held('KeyS')||held('ArrowDown'),held('Space'),
   +(held('KeyD')||held('ArrowRight'))-Number(held('KeyA')||held('ArrowLeft')));
 if(!inside(I.x,I.z)){
   if(inside(x,I.z))I.x=x;
   else if(inside(I.x,z))I.z=z;
   else {I.x=x;I.z=z}
   I.v*=.82
 }
 update.traffic.step(I,{x,z});
 if(z<0&&I.z>=0&&I.x>-16&&I.x<6)passed=true;
 tilt+=((looking?.56:0)-tilt)*.07;
 time+=1/120
}
function draw(){
 cam.position.set(I.x,1.41+I.bounce,I.z);
 cam.rotation.set(-.028+I.pitch+tilt,-I.h,-I.roll,'YXZ');
 update(cam,time,false);renderer.render(scene,cam);
 $('km').textContent=Math.round(Math.abs(I.v)*3.6);
 $('street').textContent=street();
 $('distance').textContent=Math.abs(I.z)>194||Math.abs(I.x)>169?'District edge · ↺ to restart':
   passed?'Footbridge passed  ·  旺角':Math.round(Math.hypot(Math.max(0,Math.abs(I.x+5)-11),I.z))+' m to footbridge';
 $('hint').style.visibility=time>2&&Math.abs(I.v)>1?'hidden':'visible'
}
function compare(){
 const canvas=$('comparison'),ctx=canvas.getContext('2d');
 const w=canvas.width=canvas.clientWidth*2,h=canvas.height=canvas.clientHeight*2;
 const tall=h>w,unit=Math.min((tall?w:w/2-26)/350,((tall?h/2:h)-70)/400);
 const width=350*unit,height=400*unit;
 const ortho=new T.OrthographicCamera(-175,175,200,-200,1,680);
 ortho.position.set(0,360,0);ortho.up.set(0,0,-1);ortho.lookAt(0,0,0);
 update(ortho,time,true);
 renderer.setSize(Math.round(width/renderer.getPixelRatio()),Math.round(height/renderer.getPixelRatio()),false);
 renderer.render(scene,ortho);
 for(let j=0;j<2;j++){
   ctx.save();ctx.translate(tall?w/2:w*(.25+.5*j),(tall?h*(.25+.5*j):h/2)+25);
   ctx.fillStyle='#ffffff';ctx.font='bold 28px system-ui';ctx.textAlign='center';
   ctx.fillText(j?'3D  /  PROTOTYPE':'OSM  /  SOURCE GEOMETRY',0,-height/2-16);
   ctx.scale(unit,unit);ctx.beginPath();ctx.rect(-175,-200,350,400);ctx.clip();
   if(!j){
     ctx.fillStyle='#e9e9de';ctx.fillRect(-175,-200,350,400);
     function line(points){for(const [i,p] of points.entries())i?ctx.lineTo(...p):ctx.moveTo(...p)}
     for(const [,,,rings] of data.buildings){
       ctx.beginPath();for(const r of rings){line(r);ctx.closePath()}
       ctx.fillStyle='#92a9b4';ctx.fill('evenodd');ctx.strokeStyle='#eef4ee';ctx.lineWidth=.35;ctx.stroke()
     }
     for(const [,,,width,p] of data.roads){
       ctx.beginPath();line(p);ctx.lineWidth=width;ctx.strokeStyle='white';ctx.stroke();
       ctx.strokeStyle='#475868';ctx.lineWidth=.6;ctx.stroke()
     }
     for(const [,,covered,p] of data.bridges){
       ctx.beginPath();line(p);ctx.lineWidth=covered?3.8:1;ctx.strokeStyle='#148775';ctx.stroke()
     }
   }else ctx.drawImage(renderer.domElement,-175,-200,350,400);
   ctx.strokeStyle='#00ae9b';ctx.lineWidth=2;ctx.beginPath();ctx.arc(0,0,10,0,7);ctx.stroke();
   ctx.translate(I.x,I.z);ctx.rotate(I.h);ctx.fillStyle='#fb4c27';ctx.beginPath();
   ctx.moveTo(0,-8);ctx.lineTo(-5,6);ctx.lineTo(5,6);ctx.closePath();ctx.fill();ctx.strokeStyle='white';ctx.lineWidth=1.2;ctx.stroke();ctx.restore()
 }
}
function resize(){
 renderer.setPixelRatio(Math.min(1.5,devicePixelRatio,Math.sqrt(1450000/(innerWidth*innerHeight))));
 renderer.setSize(innerWidth,innerHeight,false);
 cam.aspect=innerWidth/innerHeight;cam.fov=cam.aspect<1?82:65;cam.updateProjectionMatrix();
 if(map)compare();else draw()
}
function clear(){
 inputs.clear();ptr.clear();document.querySelectorAll('.on').forEach(b=>b.classList.remove('on'))
}
function toggle(){map=!map;clear();document.body.classList.toggle('map',map);resize()}
$('open').onclick=$('back').onclick=toggle;
$('reset').onclick=()=>{clear();reset();draw()};
addEventListener('resize',resize);addEventListener('blur',clear);
addEventListener('keydown',e=>{
 if(e.code==='Space'||e.code.startsWith('Arrow'))e.preventDefault();
 if(!e.repeat&&(e.code==='KeyM'||map&&e.code==='Escape'))toggle();
 if(!map&&!e.repeat&&e.code==='KeyL')look(!looking);
 if(!map&&e.code==='KeyR')reset();
 if(!map)inputs.add(e.code)
});
addEventListener('keyup',e=>inputs.delete(e.code));
for(const el of document.querySelectorAll('[data-key]')){
 el.onpointerdown=e=>{el.setPointerCapture(e.pointerId);ptr.set(e.pointerId,el.dataset.key);el.classList.add('on')};
 el.onlostpointercapture=el.onpointerup=el.onpointercancel=e=>{ptr.delete(e.pointerId);el.classList.remove('on')};
 el.oncontextmenu=e=>e.preventDefault()
}
let last=performance.now(),carry=0;
function frame(t){
 if(!map){
   carry+=Math.min(.1,(t-last)/1000);
   while(carry>=1/120){step();carry-=1/120}
   draw()
 }
 last=t;requestAnimationFrame(frame)
}
resize();
requestAnimationFrame(frame)
