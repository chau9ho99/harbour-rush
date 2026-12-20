// Original unwrapped material for the Argyle corner. No camera image or logos.
// Run with Chromium and playwright-core to bake one embedded texture.
const {chromium}=require('playwright-core'),fs=require('fs');
function paint(){
 let seed=122039;
 const R=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
 const pick=list=>list[Math.floor(R()*list.length)];
 const a=document.createElement('canvas');a.width=a.height=2048;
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
 const bands=13,L=1320,C=215,D=513,P=1536/bands;
 function row(n,x,w,corner){
   const y=n*P,k=x/L;
   const faded=R()<.29||n===7&&x>L*.61;
   const mint=faded?'#44695c':'#275149';
   const face=pick(['#9c8e79','#a3937d','#a29480','#968674','#9e9280','#978a78']);
   rect(x,y,w,P+.1,face);
   const margin=corner?0:2+R()*5,wall=(R()<.1&&!corner)||corner&&n===2;
   const ty=y+19,wh=wall?0:(R()<.2&&!corner?66:53);
   if((n!==9||x<L*.59)&&(n!==3||x>420)){
    const count=corner?3:Math.max(1,Math.round(w/61));
    for(let j=0;j<count;j++){
     let s=(w-.7)/count,b=x+s*j;
     let top=ty+wh+2.5;
     let base=y+P-2.2;
     if(wall)top=y+61;
     poly([[b+1.5,top],[b+s*.58,top],[b+s*.42,base],[b+s*.19,base]],mint);
     poly([[b+s*.71,top+.7],[b+s*.89,top+.7],[b+s,base],[b+s*.53,base]],mint);
     line(b+.4,base,b+s,base,.65,'#d2cbb152')
    }
   }
   if(wall){rect(x+12,ty+7,w*.27,43,'#52483c');rect(x+14,ty+9,w*.27-4,39,'#25211e')}
   else{
    const x0=x+margin,x1=x+w-margin;
    const lip=R()<.48?'#7a776e':'#686159';
    rect(x0-1,ty-2,x1-x0+2,wh+5,'#514738');
    rect(x0,ty,x1-x0,wh,lip);
    let cnt=corner?8:Math.max(2,Math.round((x1-x0)/23));
    const era=R(),hood=R()<.22&&!corner;
    const open=R()<.19&&!corner;
    for(let q=0;q<cnt;q++){
      const v=(x1-x0-3)/cnt,xx=x0+2+q*v;
      const lit=R()<.035&&(!corner||n===0);
      let glass=lit?pick(['#72eaff','#6baac5','#ffe2a9','#84cfce','#67cbf3']):pick(['#1d1a1b','#2a2928','#24282a','#343233','#3f3936','#2a2b31','#282323','#363436']);
      rect(xx,ty+1,v-1.03,wh-2,glass);
      if(lit){
       grad(xx,ty+1,v-1,wh-2,[glass,'#ffffffc4',glass,'#425d6a']);light(xx+v*.5,ty+14,v*2.1,glass+'5a')
      }else if(era>.37&&!open){
        grad(xx,ty+2,v-1.5,wh-4,['#15192258','#19191500','#b3b0a324']);
        if(R()<.32)for(let t=0;t<4;t++)rect(xx+t*v*.222,ty+1,2.21,wh*.97,'#b9a28b23');
        if(R()<.19)rect(xx,ty+1,v-2,wh*.96,'#171410bb')
      }
      if(era<.51)rect(xx,ty+13,v,1.23,lip);
      if(era<.27)for(let j=2;j<wh-2;j+=6.1)rect(xx,ty+j,v,.86,'#93908b4b');
      if(open)rect(xx,ty+1,v-.6,wh-1,'#100f13bd');
      if(!lit&&q>0&&R()<.086){
        poly([[xx+1,ty+11],[xx+v-1,ty+12],[xx+v+1,ty+28],[xx-5,ty+28]],'#504c48');
        rect(xx-4,ty+27,v+5,1.5,'#94847a')
      }
    }
    grad(x0,ty-2,x1-x0,hood?21:9,['#110e0dd1','#15141600']);
    rect(x0,ty+wh,x1-x0,1.59,'#c6bfa68c');
    grad(x0,ty+wh+1.6,x1-x0,6,['#090811aa','#27191900']);
    if(hood){rect(x0-2,ty-2,w+2,3.6,'#393532');rect(x0-2,ty-3,w+2,.93,'#a69580')}
    if(open){
      rect(x0,ty+wh-18,x1-x0,1.4,'#605a54');
      for(let t=0;t<w-13;t+=8)rect(x0+t,ty+wh-18,1.1,18,'#3b3938')
    }
   }
   for(let j=0;j<11;j++){
     let xx=x+R()*w,len=4+R()**2*55;grad(xx,ty+wh+1,1+R()**3*6,len,['#392f2456','#34282300'])
   }
   if(n===9&&x>=1239&&x<=1535){
     rect(x+1,y+P-43,w-1,37,'#beaf9e');
     text(corner?'TOHOU HOTEL':'東寶酒店',x+w/2,y+P-(corner?29:25),w*.77,corner?14:21,corner?'#293040':'#73352c');
     if(corner)text('東  寶  酒  店',x+w/2,y+P-14,w*.5,8,'#77362b')
   }
   if(n===7&&(x>1117&&x<1631)){
    text(corner?'全  新  裝  修':'香 港 大 廈',x+w*.5,y+P-21,w*.91,21,'#261e14','900 48px "Noto Serif CJK HK"')
   }
   if(!corner&&R()<.76){
    let xx=x+R()*(w-29),yy=ty+wh-12+R()*19;
    grad(xx-2,yy,36,53,['#130c0cb3','#2d1c0d00']);
    rect(xx,yy,32,22,'#3b3531');rect(xx+1,yy+1,29,18,pick(['#887c6d','#5f534d','#766c65','#a69a89']));
    rect(xx-1,yy+19,35,1.82,'#252124');
    for(let j=0;j<3;j++){g.beginPath();g.arc(xx+11,yy+10,8-j*1.92,0,Math.PI*2);g.strokeStyle='#282629cd';g.lineWidth=1.31;g.stroke()}
    rect(xx+22,yy+2,7,2,'#312d29');
    line(xx+27,yy+20,xx+30,yy+26,1.64,'#3c3029');line(xx+30,yy+26,x+w,yy+31,1.64,'#423d38')
   }
 }
 // Full-height pattern continues around the curved bay, in the same UV domain.
 for(let n=0;n<bands;n++){
   for(let [x,w] of [[0,126],[126,130],[256,101],[357,150],[507,137],[644,105],[749,127],[876,140],[1016,102],[1118,121],[1239,81],[L,C],[L+C,95],[1630,126],[1756,144],[1900,148]])row(n,x,w,x===L);
   const y=n*P;
   grad(0,y,2048,12,['#372b2059','#25191000']);
   if(n===0||n===2||n===5||n===7||n===11||n===12){rect(0,y+1,2048,1.42,'#a49587');rect(0,y+2.5,2048,1.53,'#44362a90')}
 }
 for(let x of [113,250,448,504,748,751,1010,1109,1238,1317,1536,1633,1760,1899,1905,1980]){
   let y=R()<.52?0:Math.floor(1+R()*5)*P;
   grad(x-3,y,15,1536-y,['#2219130a','#22191383','#25191000'],1);
   rect(x,y,3.66,1536-y,'#4c4037');rect(x,y,1.4,1536-y,'#9f9383');
   for(let j=y;j<1536;j+=P*.5)rect(x-.24,j,5,2.3,'#40342c')
 }
 // Mineral runs, patchy repaint, concrete dirt and erosion at the edge of the lintels.
 for(let k=0;k<3180;k++){
   const x=R()*2048,y=R()*1536,r=R()**3;
   rect(x,y,1+R()*5,2+r*67,R()<.46?'#dbd3c30b':'#0f0e0b12')
 }
 for(let n=0;n<42;n++){
   let x=R()*2048,y=R()*1536;
   for(let j=0;j<250;j++){let u=x+(R()+R()-1)*66,v=y+(R()+R()-1)*98;rect(u,v,1+R()*5,1+R()*6,'#211a1673')}
 }
 grad(0,0,2048,1536,['#06081361','#2f22232c','#130d0d0e','#191f2200','#18151221']);
 grad(0,0,2048,1536,['#100e1659','#1513175b','#100d1524','#20141804','#1c121023'],1);
 grad(0,0,2048,19,['#14100eca','#15141200']);
 grad(0,1461,2048,75,['#22161800','#13100c56']);
 // Lower advertising strip and shop soffits
 rect(0,1536,2048,512,'#656363');
 for(let j=0;j<8;j++){
   let x=j*256;
   const blue=j%3===1;
   grad(x+1,1537,254,86,blue?['#dddde6','#929eab']:['#c6c1c4','#b6afb0']);
   if(j===4||j===6){
     poly([[x,1537],[x+98,1537],[x+174,1623],[x,1623]],'#554e5c');
     text('華僑銀行',x+54,1564,79,14,'#fcf9e2');
     text('OCBC',x+52,1589,63,14,'#fff','700 64px Arial');
     for(let k=0;k<2;k++){
       let xx=x+176+k*38,yy=1561+k*9;
       rect(xx-5,yy,10,17,'#be8d70');
       g.fillStyle='#28222a';g.beginPath();g.ellipse(xx,yy-8,12,13,0,0,Math.PI*2);g.fill();
       rect(xx-8,yy-10,17,14,'#be8971');
       poly([[xx-23,yy+18],[xx-6,yy+8],[xx+6,yy+9],[xx+20,yy+18],[xx+29,1623],[xx-26,1623]],k?'#e0d3c9':'#35353e')
     }
     text('OCBC',x+191,1547,61,13,'#a32b18','700 48px Arial');
   }else{
     if(j>=4){
      grad(x,1537,255,86,['#d5ccc4','#bdb7ac']);
      poly([[x+5,1543],[x+248,1595],[x+248,1618],[x+5,1569]],'#6d6d68');
      poly([[x+40,1555],[x+208,1588],[x+223,1613],[x+37,1564]],'#a3382c');
      text('細心聆聽',x+177,1560,104,15,'#623325');text('BANKING',x+57,1605,82,12,'#7a2c24','700 64px Arial');
     }else{
     text(['中西醫務所','樓上舖','眼科中心','旺角門診'][j],x+115,1564,146,24,blue?'#384851':'#752b30');
     text(['MEDICAL','2/F   3/F','OPTICAL','CLINIC'][j],x+101,1602,116,15,'#413632')
     }
   }
   let y=1626;grad(x,y,256,47,j>=4?['#e23122','#ff5631','#f4351a']:['#534249','#1e2530']);
   if(j>=4){
     g.shadowBlur=6;g.shadowColor='#fff7d6';text('OCBC',x+139,y+23,102,27,'#fffef5','700 44px Arial');
     g.beginPath();g.arc(x+68,y+24,12,0,2*Math.PI);g.strokeStyle='white';g.lineWidth=4;g.stroke();rect(x+55,y+19,26,3,'#fff');g.shadowBlur=0;
   }else text(['◆  2/F','G  ▸','Rₓ','24 h'][j],x+127,y+22,102,24,'#ffeecb');
   grad(x,1677,256,126,['#2a353b','#829da0','#444345']);
   for(let k=0;k<5;k++){
    const xx=x+k*51;
    rect(xx+1,1684,2,102,'#14191c');rect(xx+3,1687,47,3,'#eafffb');
    if(j<4||j===7)for(let n=0;n<10;n++)for(let v=0;v<6;v++)rect(xx+5+n*4.2,1713+v*12+R()*3,3.7,9,pick(['#d2bd98','#979d94','#7facb0','#d4e8d9','#c87047','#ffffcc','#365659']));
    else{
     rect(xx+6,1691,37,86,j===4?'#151d27':'#324646');
     if(k%3!==1){rect(xx+8,1702,33,24,'#ded4c6');rect(xx+8,1702,33,4,'#e33119')}
    }
    poly([[xx,1680],[xx+51,1680],[xx+22,1780],[xx,1780]],'#d9ffff20')
   }
   rect(x,1787,256,1,'#cce9ec')
 }
 // A real condenser with a recessed grille, and different entrance panel finishes.
 rect(0,1822,182,122,'#877c6c');rect(6,1828,170,109,'#736b60');
 for(let j=0;j<10;j++){g.strokeStyle=j%2?'#7d786a':'#272728';g.lineWidth=5;g.beginPath();g.arc(63,1883,51-5*j,0,Math.PI*2);g.stroke()}
 for(let x=14;x<118;x+=8)rect(x,1832,1.47,101,'#827965');
 rect(120,1835,44,11,'#464547');rect(123,1836,10,9,'#be897e');
 for(let y=1863;y<1914;y+=5)rect(131,y,30,2,'#45403c');
 // Aged neighbouring window banks on the podium. High-rise rows need no new material.
 for(let j=0;j<34;j++){
   let tx=248+j*52;
   for(let h=0;h<6;h++){
     let y=1816+h*36;
     let col=pick(['#171c22','#232426','#1a1b23','#171a1e','#1d262d','#27292c']);
     rect(tx,y,52,36,'#303336');rect(tx+1,y+2,49,29,col);
     if(R()<.077)rect(tx+2,y+2,46,19,pick(['#40525a','#23606e','#716757','#2d4551']));
     rect(tx+23,y+2,1,31,'#3f403e');rect(tx+2,y+24,49,1,'#2c2d31')
   }
 }
 // Screen-printed brushed steel cladding, wayfinding and concourse artwork.
 // Keep the blank margins for mip levels shared with the older window bank.
 grad(201,1820,332,221,['#959187','#716b60','#b8b0a5','#92897b','#796f62'],1);
 for(let i=0;i<270;i++){
   let x=215+R()*308;line(x,1821,x,2041,R()*.68,R()<.47?'#473f312a':'#eaf3ff22')
 }
 for(const x of [274,456]){
   rect(x,1820,1.8,204,'#4e493f');rect(x+1.8,1820,1,204,'#d5cdbdb0')
 }
 // Flush illuminated sign, only once per face.
 rect(213,1965,303,65,'#141a1b');grad(213,1968,303,57,['#20292b','#243639','#17252b']);
 text('旺角站',338,1987,89,24,'#edfeff','700 54px "Noto Sans CJK HK"');
 text('Mong Kok Station',337,2014,123,13,'#bae5f1','600 48px Arial');
 rect(423,1973,43,45,'#ffcb4d');text('E',444,1995,20,28,'#20292c','bold 52px Arial');
 g.beginPath();g.ellipse(365,1905,40,34,0,0,2*Math.PI);g.fillStyle='#651518';g.fill();
 g.beginPath();g.ellipse(364,1902,40,34,0,0,2*Math.PI);g.fillStyle='#951923';g.fill();
 line(364,1875,364,1929,6,'#f8f0e5');
 for(let y of [1875,1929]){g.beginPath();g.ellipse(364,y,25,22,0,y<1900?0:Math.PI,y<1900?Math.PI:2*Math.PI);g.strokeStyle='#f9f2e6';g.lineWidth=6;g.stroke()}
 // Lined green ceramic side cheeks and granite toe.
 grad(1280,1818,378,218,['#4a7250','#779863','#345535']);
 for(let x=1280;x<1658;x+=43){rect(x,1818,1.5,218,'#22392980');rect(x+1.5,1818,1.5,218,'#dfefc529')}
 for(let y=1819;y<2036;y+=31)rect(1280,y,378,1.21,'#2537286a');
 grad(1280,1991,378,45,['#8a8e84','#504c45','#44423e']);
 // Map, timetable, and an inward-facing stairwell.
 rect(1670,1816,142,222,'#141c22');rect(1676,1822,130,210,'#d7e0cc');
 rect(1676,1822,130,31,'#245153');text('街道圖',1736,1837,55,13,'#e7eedc','600 44px "Noto Sans CJK HK"');
 for(let i=0;i<31;i++){
   let x=1685+R()*99,y=1867+R()*123;rect(x,y,9+R()*16,6+R()*16,pick(['#89b8ab','#bfc6bb','#c9ae8a','#bcbda8']))
 }
 rect(1737,1854,13,162,'#fffef1');rect(1676,1921,130,9,'#fffef1');rect(1738,1922,14,9,'#d85336');
 for(let i=0;i<2;i++)rect(1680,2015+i*8,114,5,i?'#7d827d':'#a54638');
 grad(1825,1819,213,215,['#161d22','#242c35','#17252b','#111a21','#0e171c']);
 for(let x of [1847,1998])for(let k=0;k<4;k++){
    let xx=x+(x===1847?1:-1)*k*12;
    line(xx,1848+k*10,xx,1997-k*8,4,'#5f6868');
    rect(xx-1,1848+k*10,8,4,'#e2f2ec')
 }
 rect(1902,1876,55,6,'#e2e8d7');rect(1915,1884,29,17,'#203d44');
 for(let i=0;i<5;i++)rect(1892-6*i,1944+i*13,76+12*i,3,'#4c585d');
 let raw=g.getImageData(0,0,2048,2048);
 for(let i=0;i<raw.data.length;i+=4){const c=(R()+R()-1)*(i<2048*1536*4?11:6);for(let j=0;j<3;j++)raw.data[i+j]+=c}
 g.putImageData(raw,0,0);
 return a.toDataURL('image/webp',.797)
}
(async()=>{const b=await chromium.launch({executablePath:process.env.CHROMIUM||'/usr/bin/chromium',args:['--no-sandbox']});try{
 const t=await b.newPage();const data=await t.evaluate(paint);fs.writeFileSync(process.argv[2]||'front24.webp',Buffer.from(data.split(',')[1],'base64'));
}finally{await b.close()}})()
