// Offline original canvas faces. Read merchants22.txt in catalogue order.
// Chromium with Noto Sans and Noto Serif CJK HK. No photos or external logos.
const {chromium}=require('playwright-core'),fs=require('fs'),path=require('path');
let tile=0;
const data=fs.readFileSync(path.join(__dirname,'merchants22.txt'),'utf8').split(/\r?\n/).flatMap(line=>{
 if(!line||line[0]==='#')return [];
 if(line[0]==='['){tile=line==='[vertical]'?-1:Number(line.slice(1,-1));return []}
 const [name,en,p]=line.split('|');return [[name,tile,en,p]]
});
function paint(data){
 const a=document.createElement('canvas');a.width=3072;a.height=2048;
 const g=a.getContext('2d');
 const ink={
   wine:'790f20 fff0ce e49b49',red:'c31324 fff4dc f3b73c',pink:'d61669 fff7f9 ffb884',
   orange:'e65211 fffcec ffc329',yellow:'ffcb21 261b1a b01723',green:'035140 fff6d7 e8a840',
   aqua:'007d92 fdfdf7 9ceadd',lime:'63ad22 fdfaf2 f6cb20',navy:'102751 fffbe5 bfb992',
   blue:'124cb2 f8fbff 44d1ff',indigo:'222a6c fffef0 eb5d77',purple:'76336d fff0e7 edb293',
   black:'111217 fff9f1 cbb49d',white:'eceadf 21212a bd0f1c',gold:'31191a ffd37e c89359',
   ochre:'95451e ffe5ac c8b997',charcoal:'343435 f7f4ef d69236'
 };
 const rect=(x,y,w,h,col)=>{g.fillStyle=col;g.fillRect(x,y,w,h)};
 const plate=(x,y,w,h,r,col,fill=true,l=1)=>{
  g.beginPath();g.roundRect(x,y,w,h,r);
  if(fill){g.fillStyle=col;g.fill()}else{g.strokeStyle=col;g.lineWidth=l;g.stroke()}
 };
 function face(str,x,y,w,h,font,col,trim=null,weight=3,gap=0,ital=0){
  g.save();g.translate(x,y);g.transform(1,0,ital,1,0,0);g.font=font;
  g.textAlign='center';g.textBaseline='alphabetic';g.letterSpacing=gap+'px';
  const m=g.measureText(str),sw=m.actualBoundingBoxLeft+m.actualBoundingBoxRight;
  g.scale(w/sw,h/(m.actualBoundingBoxAscent+m.actualBoundingBoxDescent));
  const px=(m.actualBoundingBoxLeft-m.actualBoundingBoxRight)*.5,py=(m.actualBoundingBoxAscent-m.actualBoundingBoxDescent)*.5;
  g.lineJoin='round';g.lineWidth=weight;g.strokeStyle=trim||col;
  if(trim)g.strokeText(str,px,py);
  g.fillStyle=col;g.fillText(str,px,py);g.restore()
 }
 const tc='900 68px "Noto Sans CJK HK"',ser='700 68px "Noto Serif CJK HK"',latin='900 70px "Liberation Sans"',rom='700 60px "Liberation Serif"';
 const zh=str=>/[\u3000-\u9fff]/.test(str);
 function shadow(c,b=0,y=0){g.shadowColor=c;g.shadowBlur=b;g.shadowOffsetY=y}
 function edge(w,h){
  let m=g.createLinearGradient(0,0,0,h);m.addColorStop(0,'#15050188');m.addColorStop(.15,'#00000008');m.addColorStop(.51,'#fff7ea08');m.addColorStop(.76,'#22030016');m.addColorStop(1,'#11091880');
  rect(0,0,w,h,m);rect(0,1,w,1,'#fefdeb4d')
 }
 data.forEach(([name,t,en,p],i)=>{
   g.save();
   let [bg,fg,trim]=ink[p].split(' ').map(h=>'#'+h);
   const up=t===-1,n=up?i-324:i,w=up?96:256,h=up?295:54;
   g.translate(up?n%32*96:n%12*256,up?1458+295*Math.floor(n/32):54*Math.floor(n/12));
   g.beginPath();g.rect(0,0,w,h);g.clip();
   if(up){
     const tube=i%3!==0,col={red:'#ff3819',orange:'#ffa308',aqua:'#0cddff',blue:'#208bff',green:'#18e8a5',gold:'#ffb228',wine:'#ff4066',black:'#edf4ea'}[p];
     rect(0,0,w,h,tube?'#131526':bg);
     if(tube){shadow(col,12);plate(6,5,84,h-10,2,col,false,2.4);plate(6,5,84,h-10,2,'#ffeade',false,.78)}
     else{rect(4,4,88,h-8,fg);rect(6,6,84,h-12,bg)}
     const k=name.length,pitch=Math.min(77,245/k);
     Array.from(name).forEach((c,j)=>{
       let x=48,y=131+(j-(k-1)/2)*pitch;
       if(tube){
        shadow(col,12);face(c,x,y,65,pitch*.84,i%2?ser:tc,col,col,3);
        shadow(col,5);face(c,x,y,65,pitch*.84,i%2?ser:tc,bg,'#fffbc9',2.3)
       }else face(c,x,y,65,pitch*.84,i%2?ser:tc,fg)
     });
     shadow('#0000');rect(13,258,70,1.5,tube?col:trim);
     face(en,48,272,Math.min(68,en.length*8),11,latin,fg);
     edge(w,h);g.restore();return
   }
   const sport=t===7,lux=t===13,classic=zh(name)&&[6,3,13,19,15].includes(t);
   const a=classic&&i%4!==1?ser:zh(name)?tc:lux||i%11===1&&!sport?rom:latin;
   const gap=classic?9:i%2?2:1,ital=sport&&i%3===1?-.18:0;
   const mark=zh(name)?name.slice(0,1):name.replace(/[^\w]/g,'').slice(0,1);
   rect(0,0,w,h,bg);
   if(lux){
    for(let j=-3;j<21;j++){
       g.save();g.globalAlpha=.087;g.translate(j*14,0);g.rotate(.44);rect(0,-25,.74,110,fg);g.restore()
    }
    rect(0,5,w,.9,trim);rect(0,48,w,.9,trim)
   }
   if(t===12||i%6===0&&!sport){
    // Enamel badge, vertical divider, two sizes of raised lettering.
    let dark=bg; if(p==='white')dark=trim;
    plate(15,9,36,36,t===12?18:4,fg);
    face(mark,33,27,21,22,zh(mark)?ser:latin,dark);
    rect(58,10,1,34,fg+'80');
    shadow('#15030e80',2,1);face(name,150,20.5,Math.min(162,name.length*(zh(name)?32:21)),22,a,fg,null,1,gap);
    shadow('#0000');face(en,150,40.5,Math.min(165,en.length*(zh(en)?12:8.5)),9,zh(en)?tc:latin,fg,null,2,5)
   }else if(sport||i%6===1||i%8===0){
    if(!sport)rect(0,46,256,4,trim);
    shadow('#080711cc',3,1.5);
    face(name,128,26.5,Math.min(220,name.length*(zh(name)?40:31)),Math.min(34,386/name.length),a,fg,null,1,gap,ital);
    if(sport&&i%2===1){rect(9,7,12,3,trim);rect(235,44,12,3,trim)}
   }else if(i%6===2&&zh(name)){
    rect(157,7,85,40,trim);
    face(name,81,27,Math.min(133,name.length*35),31,a,fg,null,2,5);
    if(en.split(' ').length>1){
     const first=en.split(' ')[0];face(first,199,19,Math.min(first.length*9,72),10,latin,bg);face(en.slice(first.length+1),199,34,Math.min(72,(en.length-1-first.length)*10),12,latin,bg)
    }else face(en,199,27,Math.min(71,en.length*11),15,latin,bg)
   }else{
    if(i%6===3){plate(5,4,246,46,1,trim,false,1.4);rect(15,22,14,9,trim);rect(227,22,14,9,trim)}
    if(i%6===4&&classic){rect(13,13,25,27,fg);face(mark,25.5,26.5,19,20,ser,bg)}
    shadow(p==='white'?'#18081240':'#250715ac',1.8,1.3);
    face(name,128,20.5,Math.min(i%6===3||classic?164:214,name.length*(zh(name)?35:22)),25,a,fg,null,2,gap);
    shadow('#0000');face(en,128,41,Math.min(189,en.length*(zh(en)?15:9)),9,zh(en)?tc:latin,i%6===4?trim:fg,null,1,9)
   }
   shadow('#0000');edge(w,h);g.restore()
 });
 return a.toDataURL('image/webp',.837)
}
(async()=>{
 if(data.length!==388||data[324][1]!==-1)throw Error('Unexpected catalogue size');
 const b=await chromium.launch({executablePath:process.env.CHROMIUM||'/usr/bin/chromium',args:['--no-sandbox']});
 try{const p=await b.newPage();const result=await p.evaluate(paint,data);fs.writeFileSync(process.argv[2]||'ledger22.webp',Buffer.from(result.split(',')[1],'base64'))}
 finally{await b.close()}
})()
