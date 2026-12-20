// Original unwrapped material for the upper-storey details. No camera image or logos.
// Run with Chromium and playwright-core to bake one embedded texture.
const {chromium}=require('playwright-core'),fs=require('fs');
function paint(){
 let seed=122039;
 const R=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
 const pick=list=>list[Math.floor(R()*list.length)];
 const a=document.createElement('canvas');a.width=1024;a.height=512;
 const g=a.getContext('2d',{willReadFrequently:true});
 const rect=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(x,y,w,h)};
 const line=(x,y,u,v,w,c)=>{g.beginPath();g.moveTo(x,y);g.lineTo(u,v);g.strokeStyle=c;g.lineWidth=w;g.stroke()};
 const poly=(points,col)=>{g.fillStyle=col;g.beginPath();for(let [x,y] of points)g.lineTo(x,y);g.closePath();g.fill()};
 const grad=(x,y,w,h,cols,side=0)=>{
   let m=g.createLinearGradient(x,y,x+(side?w:0),y+(side?0:h));cols.forEach((c,k)=>m.addColorStop(k/(cols.length-1),c));rect(x,y,w,h,m)
 };
 function text(t,x,y,w,h,c,f='700 64px "Noto Serif CJK HK",serif',spacing=0){
   g.save();g.translate(x,y);g.textAlign='center';g.textBaseline='middle';g.font=f;g.letterSpacing=spacing+'px';
   let m=g.measureText(t);g.scale(w/Math.max(m.width,1),h/Math.max(m.actualBoundingBoxAscent+m.actualBoundingBoxDescent,1));g.fillStyle=c;g.fillText(t,0,(m.actualBoundingBoxAscent-m.actualBoundingBoxDescent)*.5);g.restore()
 }
 function light(x,y,r,col){
   const m=g.createRadialGradient(x,y,0,x,y,r);m.addColorStop(0,col);m.addColorStop(1,col.slice(0,7)+'00');rect(x-r,y-r,2*r,2*r,m)
 }
 for(let cell=0;cell<16;cell++){
  g.save();g.translate(cell%4*256,Math.floor(cell/4)*128);
  g.beginPath();g.rect(0,0,256,128);g.clip();
  if(cell<2){
   grad(0,0,256,128,['#b6b5a5','#ebe6d2','#808888']);
   for(let r=54;r>=0;r-=3){
     g.beginPath();g.ellipse(88,64,r*1.23,r,0,0,6.284);g.fillStyle=r%2?'#747774':'#2c363c';g.fill()
   }
   for(let i=0;i<11;i++){let f=i*.571;line(88,64,88+65*Math.cos(f),64+55*Math.sin(f),2,'#838b89')}
   rect(175,14,60,24,['#32566a','#816230'][cell]);
   for(let k=0;k<12;k++)rect(181,60+k*4,49,2,'#555e5e');
   for(let n=0;n<39;n++)rect(R()*256,108+R()*19,2+6*R(),4*R(),'#884a2899');
   for(let x of [4,250])for(let y of [6,120])rect(x,y,4,4,'#48423f')
  }else if(cell<6){
   const c=cell%2?'#553e29':'#6b7874';
   if(cell>3){
     for(let i=0;i<5;i++){
       let x=i*44+R()*27,w=34+R()*28,y=32+R()*53;
       grad(x,9,w,y,['#78787b','#a19590','#b7bbb2','#7a6a6c'],1);
       rect(x,9,w,y,(['#5c81c199','#94403dc7','#334359cc','#d8cbacda','#bfc9c2ab'])[(cell+i)%5]);
       line(x+2,y+4,x+w-2,y+4,2,'#1a203078')
     }
   }
   for(let i=0;i<17;i++)rect(i*15.75,5,2.7,126,c);
   for(let y of [6,25,118])grad(0,y,256,5,['#ffffff','#869699','#534943']);
   for(let i=0;i<3;i++)rect(i*125,3,6,127,c);
  }else if(cell<8){
    rect(0,0,256,128,'#413632');
    for(let i=0;i<3;i++){
      const x=2+84*i;
      grad(x,5,80,117,cell===6?['#676c6f','#3d4351','#151b29']:['#fad786','#e5b26d','#8d5947']);
      for(let n=16;n<125;n+=7)rect(x,n,80,2,'#051a1a6b');
      rect(x,6,2,119,'#968478');rect(x,28,79,4,'#5b534e');
      rect(x+5,9,62,2,cell===6?'#848890':'#ffe6cb')
    }
  }else if(cell===8){
    rect(0,0,256,128,'#9d9d93');for(let i=0;i<12;i++)grad(2,5+i*10,252,9,['#272b2b','#545855','#9a9988']);
    for(let x of [2,128,250])rect(x,0,4,128,'#7f7c77')
  }else if(cell===9){
    for(let i=0;i<90;i++){
     let x=R()*256;
     grad(x,-3,1+7*R(),R()*128,['#251d10ac','#6d36134e','#31160500'])
    }
  }else{
    const [txt,en,bg,fg]=[
      ['樓上舖出租','SHOP TO LET','#d4ccb2','#90211c'],
      ['寫字樓招租','OFFICES • 8/F','#963125','#ffebc0'],
      ['辦公室入口','LOBBY  ↑  2/F','#2f4e4d','#cec9a2'],
      ['全層出租','ENTIRE FLOOR','#e9d7ad','#2a3442'],
      ['住宅入口','RESIDENTS','#305978','#f6edda'],
      ['招租','TO LET','#9a2d23','#e6e2d0']
    ][cell-10];
    rect(0,0,256,128,bg);rect(6,6,244,116,fg);rect(8,8,240,112,bg);
    text(txt,128,47,cell===15?146:216,58,fg);
    text(en,128,97,179,19,fg,'bold 31px Arial');
    for(let i=0;i<680;i++)rect(256*R(),128*R(),R()*2,3,'#3d35292c')
  }
  g.restore();
 }
 return a.toDataURL('image/webp',.93)
}
(async()=>{const b=await chromium.launch({executablePath:process.env.CHROMIUM||'/usr/bin/chromium',args:['--no-sandbox']});try{
 const t=await b.newPage();const data=await t.evaluate(paint);fs.writeFileSync(process.argv[2]||'services23.webp',Buffer.from(data.split(',')[1],'base64'));
}finally{await b.close()}})()
