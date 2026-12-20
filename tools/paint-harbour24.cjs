// Original wire-light designs. Bake once with node paint-harbour24.cjs [file].
// One black-backed 4 x 3 emissive atlas for every bank, including the mirror.
const fs=require('node:fs'), {chromium}=require('playwright-core');
function draw24(){
 const tile=384,a=document.createElement('canvas');
 a.width=tile*4;a.height=tile*3;
 const g=a.getContext('2d');g.fillStyle='#000';g.fillRect(0,0,a.width,a.height);
 const gold='#ffae17',ivory='#ffedac',red='#ff161f',green='#00ed73',mint='#48ffe3',aqua='#21c5ff',ice='#b3edff',rose='#ff4c9e',pink='#ff91cc',lilac='#a066ff';
 let state=42710;
 const rand=()=>((state=Math.imul(state,1664525)+1013904223>>>0)/4294967296);
 const choose=a=>a[Math.floor(a.length*rand())];
 const circle=(x,y,r)=>{const p=new Path2D();p.arc(x,y,r,0,Math.PI*2);return p};
 const path=(s)=>typeof s==='string'?new Path2D(s):s;
 function tie(p,c,w=3.4,spacing=6.2,power=1){
   g.save();g.globalCompositeOperation='lighter';g.lineCap='round';g.lineJoin='round';const q=path(p);
   for(const [t,opacity] of [[4.7,.057],[2.31,.155],[1,.624]]){
     g.strokeStyle=c;g.lineWidth=w*t;g.globalAlpha=opacity*power;g.stroke(q)
   }
   g.setLineDash([.34,spacing]);g.lineWidth=w*1.19;g.strokeStyle=c;g.globalAlpha=.87*power;g.stroke(q);
   g.strokeStyle='#fffbd4';g.lineWidth=w*.51;g.globalAlpha=.85*power;g.stroke(q);
   g.restore()
 }
 function dot(x,y,r,c,hot=1){
   g.save();g.globalCompositeOperation='lighter';
   const v=g.createRadialGradient(x,y,0,x,y,r*4.2);
   v.addColorStop(0,'#ffffff');v.addColorStop(.14,c);v.addColorStop(.27,c+'84');v.addColorStop(.55,c+'23');v.addColorStop(1,c+'00');
   g.globalAlpha=hot;g.fillStyle=v;g.fillRect(x-r*4.2,y-r*4.2,r*8.4,r*8.4);g.restore()
 }
 function star(x,y,r,c=gold,n=5,k=.461,skew=0,w=3){
   const p=new Path2D();
   for(let i=0;i<2*n;i++){
      const t=(i/n-.5)*Math.PI+skew,R=i%2?k*r:r;
      p.lineTo(x+Math.cos(t)*R,y+Math.sin(t)*R)
   }
   p.closePath();tie(p,c,w,5);dot(x,y,Math.min(7,.19*r),c)
 }
 function flake(x,y,r,c=ice,b=aqua){
   g.save();g.translate(x,y);let scale=r/90;g.scale(scale,scale);
   for(let i=0;i<6;i++){
      tie('M0 -8L0 -89M-20 -65L0 -44L20 -65M-14 -78L0 -64L14 -78',c,3.94);
      tie('M0 -43L-17 -29L0 -21L17 -29Z',b,2.5);dot(0,-89,3.9,ice);
      g.rotate(Math.PI/3)
   }
   star(0,0,22,ivory,6,.56,0,2.8);g.restore()
 }
 function snow(n){
    for(let i=0;i<n;i++)dot(24+rand()*336,22+rand()*338,1+rand()*2.18,choose([ivory,aqua,mint,ice]),.62+rand()*.34)
 }
 function tree(c1=green,c2=mint){
   // Branches, baubles, curling incandescent festoons and the star.
   tie('M176 294L176 341L209 341L209 294',gold,5);
   for(let i=3;i>=0;i--){
     const y=70+i*41,L=58+24*i,t=i?72:51;
     const p=new Path2D();p.moveTo(192,y-12);
     p.quadraticCurveTo(192-L*.58,y+32,192-L,y+t+18);
     p.quadraticCurveTo(192,y+t+53,192+L,y+t+18);
     p.quadraticCurveTo(192+L*.56,y+34,192,y-12);
     g.fillStyle='#00221b';g.fill(p);tie(p,i%2?c1:c2,5.8);
     for(let j=0;j<3;j++){
       const py=y+t-4-j*13;
       const a=L*(.92-j*.126);
       const z=new Path2D();z.moveTo(192-a,py-2);z.quadraticCurveTo(192,py+38,192+a,py-10);
       tie(z,j===0?ivory:c1,j===0?3.6:2.36,6.52,j===0?1:.58)
     }
     for(let j=0;j<4+i*2;j++){
       const f=(j+.5)/(4+i*2)*2-1;
       const x=192+f*L*.84,py=y+t-19+17*(1-f*f)-5*f;
       dot(x,py,6.67,choose([rose,red,gold,aqua,ivory]))
     }
   }
   star(192,54,40,gold,5,.48,0,5.1);
   for(const [x,y]of [[62,90],[47,195],[293,61],[315,182]])star(x,y,12,ivory,4,.29,0,2);
   tie('M50 349Q192 365 334 349',gold,2.33)
 }
 function deer(){
   // Leaping stag with forked antlers and a scarf.
   tie('M56 184 Q99 142 166 164 Q213 171 232 114 L237 88 Q261 68 280 99 L331 124 Q342 136 316 149 L271 150 Q254 226 210 217 L156 218 Q123 215 98 235 L56 233 85 207 Q55 204 41 165 L66 175',ivory,5);
   tie('M235 103 Q210 103 204 74 L245 84 M249 83 Q220 45 231 26 M235 63 Q198 58 181 37 M218 55 L205 26 M261 85 C249 59 307 60 296 23 M277 60 L266 29 M296 47 L326 37',gold,4);
   tie('M212 206 L276 187 L319 205 L343 236 L312 221 L271 211 L228 240 L193 221 M196 217 L254 237 L277 294 L259 287 L239 258 L188 230',gold,5.48);
   tie('M115 198 L68 240 L38 296 L50 309 L88 259 L149 218 M93 246 L135 256 L178 327 L163 325 L115 273 L77 265',ivory,4.24);
   tie('M224 140 Q235 162 263 170 M217 150 Q235 175 258 181 M219 149 C143 75 123 140 81 110 Q141 140 163 113 L205 153',red,5.64);
   dot(272,115,4,ice);dot(330,130,9,red);
   for(const x of [96,128,160])dot(x,188,4.27,gold);
   tie('M37 349Q196 357 334 274',aqua,2.7);star(83,63,29,gold);star(307,305,27,ice,4,.28)
 }
 function gifts(){
   for(let [x,y,w,h,c,d]of [[174,122,156,192,red,ivory],[46,201,125,119,aqua,gold],[200,253,135,84,green,gold]]){
     g.fillStyle='#080918';g.fillRect(x,y,w,h);
     let p=new Path2D();p.rect(x,y,w,h);p.moveTo(x,y+21);p.lineTo(x+w,y+21);tie(p,c,6);
     for(let i=1;i<7;i++)tie('M'+(x+i*w/7)+' '+(y+29)+'v'+(h-31),c,2.7,6.2,.63);
     tie('M'+(x+w*.49)+' '+y+'v'+h+'M'+(x+w*.56)+' '+y+'v'+h,d,5);
     g.save();g.translate(x+w*.52,y);tie('M0 0C-24 -84 -98 -25 0 0C22 -78 99 -33 0 0',d,4.6);g.restore();
   }
   star(91,71,48,ivory,5,.39,.269,4.38);star(137,126,20,pink)
 }
 function lamps(){
   for(let i=0;i<5;i++){
      let x=50+i*71,y=[97,223,153,262,106][i];
      tie('M'+x+' 19V'+y,gold,2.9);
      const r=i%2?49:31;
      if(i===1||i===4){star(x,y,r,gold,5,.49,.076,4.2);continue}
      tie(circle(x,y,r),i===2?red:aqua,5.86);
      tie('M'+(x-9)+' '+(y-r-6)+'h18',gold,5);
      g.save();g.translate(x,y);tie('M-29 -6 Q0 28 29 -6M-26 8 Q0 34 26 8',ivory,2.83);g.restore();dot(x-12,y-16,5,ice)
   }
   tie('M21 332Q130 293 190 338T365 309',rose,4)
 }
 function bells(){
   for(let i of [-1,1]){
     g.save();g.translate(192+i*60,170);g.rotate(-i*.28);
     tie('M0 -66C-83 -55 -24 30 -76 64 Q-80 87 0 87 Q80 87 76 64 C22 21 86 -60 0 -66Z',gold,6);
     tie('M-69 59Q0 79 69 59M-47 24Q0 41 47 24',ivory,4);
     dot(4,96,10,gold);star(0,-13,21,ivory);g.restore()
   }
   tie('M186 106C31 -13 208 -3 190 102C237 -20 344 20 198 112L273 65M185 108L125 68',red,6.8);
   tie('M36 284Q192 373 348 284',green,4.88);
   for(let x=46;x<362;x+=25)dot(x,334-.002*(x-192)**2,5.3,choose([gold,rose,ice]))
 }
 for(let i=0;i<12;i++){
   g.save();g.translate(i%4*tile,Math.floor(i/4)*tile);g.beginPath();g.rect(3,3,378,378);g.clip();
   if(i<10)snow(i===2?71:34);
   switch(i){
     case 0:tree();break;
     case 1:deer();break;
     case 2:flake(192,179,137);star(64,313,29,ice);star(320,279,22,rose);star(87,48,20,aqua);break;
     case 3:star(192,186,146,gold,5,.469,.0,6.42);star(192,186,108,rose,5,.469,.0,4);star(192,186,57,ivory,5,.469,0,5);for(let k=0;k<15;k++)dot(192+159*Math.cos(k*.419),186+159*Math.sin(k*.419),5,ivory);break;
     case 4:gifts();break;
     case 5:tree(aqua,lilac);break;
     case 6:lamps();break;
     case 7:bells();break;
     case 8:flake(156,146,123,ice,lilac);flake(282,277,66,rose,ivory);flake(64,314,42);star(320,75,34,gold);break;
     case 9:for(let k=0;k<5;k++){let x=51+71*k,y=54+[0,76,132,29,54][k];tie('M'+x+' 19V'+(y-13),gold,2.6);star(x,y,k%2?27:32,k%2?ivory:gold)}tie('M12 245 Q149 348 365 212',green,4);tie('M10 274 Q149 377 365 241',red,5);break;
     case 10:for(let k=0;k<2;k++){g.save();g.translate(74+k*204,184);g.rotate(-.56+k*1.09);tie('M0 169V-70C0 -192 116 -128 73 -41',ivory,24);tie('M0 169V-70C0 -192 116 -128 73 -41',red,17);for(let j=-61;j<173;j+=33)tie('M-9 '+j+'l18 -10',ice,7);g.restore()}star(186,55,34,gold);break;
     case 11:for(let k=0;k<43;k++){let t=k/43*Math.PI*2;dot(192+rand()*29-13+116*Math.cos(t),192+116*Math.sin(t),14,k%4?green:gold)}tie(circle(192,192,114),green,10);star(192,54,43,red,5,.46,0,7);star(192,192,50,gold);break
   }
   g.restore()
 }
 return a.toDataURL('image/webp',.927)
}
(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROMIUM||'/usr/bin/chromium',args:['--no-sandbox']});
 try{
   const p=await b.newPage(), u=await p.evaluate(draw24);
   fs.writeFileSync(process.argv[2]||'harbour24.webp',Buffer.from(u.split(',')[1],'base64'));
 }finally{await b.close()}
})()
