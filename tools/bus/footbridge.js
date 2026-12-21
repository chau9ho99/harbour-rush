// Mong Kok Road over Nathan. The deck, street canopy, stair flights and
// pedestrians share the same vertical datum and landing heights.
const over26={
 z:-349.5,top:6.26,ground:.155,
 flights:[
   {x:0,w:2.28,deck:.212,edge:-347.43,first:-343.66,n:7.20,level:2.46,porch:2.54},
   {x:-12.81,w:2.924,deck:.155,edge:-347.43,first:-345.15,n:6.19,level:2.09,porch:2.12},
   {x:12.914,w:2.958,deck:.155,edge:-347.43,first:-345.16,n:6.084,level:0,porch:2.311,escalator:true}
 ]
};
function tread26(f,z){
 const x=z-f.first;
 const descent=ze(x/f.n,0,1)+ze((x-f.n-f.level)/f.n,0,1);
 return over26.top-(over26.top-f.deck)*.5*descent
}
const taxis26=[
 [-2.697,-348.73,.006],[-2.734,-342.678,-.012],[-2.63,-336.941,.022],
 [-2.792,-331.266,-.028],[-2.639,-324.436,.012]
].map(([x,z,h])=>({x,z,h}));
function makeOverpass26(){
 const {z,top,flights}=over26;
 const mint=0x82b9b0,dull=0x49797a,dark=0x263f47,silver=0xc7cfcc,grey=0x838c91,
    trim=0xdbe4dd,oak=0xe5be54,light=0xfff2d9,metal=912;
 const glass=[],indices=[],corners=[],normals=[];
 function pane(a,b,h,n){
   const k=glass.length/3;
   glass.push(...a,...b,b[0],b[1]+h,b[2],a[0],a[1]+h,a[2]);
   for(let j=0;j<4;j++)normals.push(...n);
   corners.push(0,0,1,0,1,1,0,1);indices.push(k,k+1,k+2,k,k+2,k+3)
 }
 function bar(a,b,w,col){Kn(Ie(...a),Ie(...b),w,w,col,metal)}
 function flight(x,y,z0,y1,z1,w,h,col,tag=metal){
    const q=new An().setFromAxisAngle(Ie(1,0,0),Math.atan2(y-y1,z1-z0));
    E(x,(y+y1)*.5,(z0+z1)*.5,w,h,Math.hypot(y1-y,z1-z0),col,tag,q)
 }
 // The broad steel box girder stays above the 4.34 m double-deck roof.
 E(0,top-.29,z,30.97,.54,4.242,0x879993,metal);
 E(0,top-.025,z,31.08,.05,4.237,0xa7a898,62);
 E(0,top-.622,z,30.76,.148,3.903,0x536364,metal);
 for(let s of [-1,1]){
   const rim=z+s*2.05;
   E(0,top-.432,rim,31.1,.165,.221,0x617878,metal);
   E(0,top-.21,rim+s*.119,31.13,.32,.079,silver,metal);
   E(0,top-.063,rim+s*.177,31.14,.039,.036,trim,100);
   // Pitched standing-seam roof, with a rolled fascia and a gutter.
   flight(0,top+3.051-s*.118,z+s*1.166-1.191,top+3.051+s*.118,z+s*1.166+1.191,31.49,.179,0x8da099);
   E(0,top+3.117,z+s*2.383,31.54,.267,.122,silver,metal);
   E(0,top+2.948,z+s*2.347,31.526,.077,.171,dull,metal);
   E(0,top+2.784,rim,31.11,.216,.176,mint,metal);
   E(0,top+2.593,rim,31.09,.089,.114,dull,metal);
   for(let j=0;j<6;j++){
      const x=-15.36+j*5.12;
      // The openings at the south rail are the landings, not windows.
      if(s>0&&(j===0||j===5||j===2||j===3))continue;
      wall(x,x+5.12)
   }
   function wall(a,b){
     const cx=(a+b)*.5,d=b-a;
     E(cx,top+.156,rim,d,.312,.139,silver,metal);
     E(cx,top+1.177,rim,d,.095,.119,trim,metal);
     E(cx,top+1.038,rim,d,.045,.107,mint,metal);
     let count=Math.ceil(d/1.52);
     for(let i=0;i<count;i++){
       const u=a+d*i/count,v=a+d*(i+1)/count;
       E(u,top+.694,rim,.069,1.02,.102,dull,metal);
       pane([u,top+.295,rim],[v,top+.295,rim],.852,[0,0,s])
     }
   }
   if(s>0){
     wall(-5.12,-1.128);wall(1.128,5.12);
     wall(-15.36,-14.26);wall(-11.337,-10.24);
     wall(10.24,11.424);wall(14.39,15.36)
   }
   for(let j=-6;j<=6;j++){
      if(s>0&&(Math.abs(j)===5||j===0))continue;
      const x=j*2.56;
      E(x,top+1.47,rim,.105,2.935,.131,mint,metal);
      E(x,top+.245,rim,.146,.49,.167,dull,metal);
      bar([x,top+2.238,rim],[x+.489,top+2.771,rim],.067,mint)
   }
   // Paired under-deck girders and small inspection lamps.
   for(let i=-2;i<=2;i++){
      E(5.33*i,top-.711,z+s*1.137,1.542,.044,.188,0xd3f3ed,100)
   }
   for(let x of [-7.07,7.07]){
      E(x,top-.225,rim+s*.211,1.972,.524,.084,0x242d32);
      Ti(x,top-.225,rim+s*.264,1.899,.495,855,s<0?le:0)
   }
 }
 for(let i=-6;i<=6;i++){
   E(i*2.56,top+2.82,z,.125,.191,4.705,dull,metal);
   E(i*2.56,top+2.688,z,1.622,.057,.219,light,100);
   E(i*2.56,top-.721,z,.176,.111,3.948,grey,metal)
 }
 for(let s of [-1,1]){
   E(14.834*s,2.824,z,.759,5.587,3.186,0xb3ada2,62);
   E(14.834*s,5.378,z,1.371,.522,3.988,0x989f9d);
   E(15.29*s,.569,z,1.29,.891,3.505,grey);
   E(15.36*s,top+.51,z,.125,1.022,4.097,silver,metal);
   E(15.36*s,top+1.15,z,.131,.092,4.15,mint,metal)
 }
 // Two stepped approaches and a glazed escalator. The inner stair sits
 // on a protected refuge, alongside the near-side taxi queue.
 E(0,.107,-336.724,2.407,.211,29.953,0xb4ae99,62);
 for(let s of [-1,1]){
    E(1.192*s,.157,-336.706,.063,.092,29.861,0xf7d577,100);
    E(s*.968,.612,-322.299,.133,.933,.153,0xffc528,100);
    E(s*.968,.73,-322.297,.138,.19,.159,0x242a32)
 }
 E(0,2.887,z,1.44,5.557,2.412,0xa8a89e,62);
 E(0,5.37,z,2.22,.465,3.46,grey);
 for(let f of flights){
   const {x,w,edge,first,n,level,porch,escalator,deck}=f;
   const bottom=first+2*n+level,mid=(top+deck)/2,h=top-deck;
   const rail=w*.5-.078;
   let path=[edge,first,first+n,first+n+level,bottom,bottom+porch];
   if(!level)path.splice(2,2);
   for(let j=1;j<path.length;j++){
     const s=path[j-1],e=path[j],a=tread26(f,s),b=tread26(f,e),flat=Math.abs(a-b)<.001;
     const zc=(s+e)*.5,d=e-s,ha=(a+b)*.5;
     if(s!==bottom)flight(x,a-.258,s,b-.258,e,w,.441,grey,62);
     if(flat&&s!==bottom)E(x,a-.047,zc,w,.094,d,0x989989,62);
     if(!flat&&!escalator){
       // Exposed risers, pale nosings and gold tactile warning strips.
       for(let k=0;k<18;k++){
         const rise=h/36,t=d/18,zc=s+(k+.5)*t,y=a-(k+.5)*rise;
         E(x,y-.125,zc,w-.186,.25,t+.001,k%2?0x99a19c:0x929894);
         E(x,y+.002,zc+t*.422,w-.231,.019,.058,k===0||k===17?oak:0xc1c8b3,metal)
       }
     }
     if(!flat&&escalator)flight(x,a-.066,s,b-.066,e,w-.17,.096,0x151b23);
     if(flat)E(x,ha+.006,s+.265,w-.35,.012,.317,oak,metal);
     // Folded seam roof. Side sheets continue into the flat landings.
     flight(x,a+2.827,s,b+2.827,e,w+.262,.163,0xaebeb8);
     const panels=Math.ceil(d/2.523);
     for(let k=0;k<panels;k++){
       const q=s+d*k/panels,r=s+d*(k+1)/panels;
       const u=tread26(f,q),v=tread26(f,r);
       E(x,u+2.712,q,w+.295,.122,.12,mint,metal);
       E(x,u+2.943,q,w+.196,.054,.066,silver,metal);
       flight(x,u+2.566+.15*(v-u),q+.15*(r-q),v+2.566-.15*(v-u),r-.15*(r-q),.159,.065,light,100)
     }
     for(const side of [-1,1]){
       const xx=x+side*rail;
       flight(xx,a+.036,s,b+.036,e,.196,.917,silver);
       flight(xx,a-.278,s,b-.278,e,.211,.196,dull);
       flight(xx,a+.479,s,b+.479,e,.219,.086,trim,metal);
       flight(xx,a+1.163,s,b+1.163,e,.136,.085,escalator?0x152026:mint,metal);
       flight(xx+side*.167,a+2.805,s,b+2.805,e,.091,.268,silver,metal);
       flight(xx+side*.15,a+2.659,s,b+2.659,e,.108,.061,dull,metal);
       for(let k=0;k<panels;k++){
         const q=s+d*k/panels,r=s+d*(k+1)/panels,u=tread26(f,q),v=tread26(f,r);
         E(xx,u+1.42,q,.119,2.817,.126,mint,metal);
         E(xx,u+.166,q,.223,.577,.069,grey,metal);
         pane([xx,u+.47,q],[xx,v+.47,r],.667,[side,0,0]);
         pane([xx,u+1.213,q],[xx,v+1.213,r],1.333,[side,0,0]);
         if(!flat)E(xx,u+1.894,q,.126,1.474,.059,0xb9d5ce,metal)
       }
       if(s===bottom){
         E(xx,deck+1.392,e,.14,2.785,.148,mint,metal);
         E(xx,deck+.563,e,.236,1.091,.277,silver,metal)
       }
     }
   }
   // The open canopy is braced back to piers instead of floating.
   for(const q of [first-.747,first+n+level*.5,bottom-2.74]){
     const high=tread26(f,q)-.332;
     if(high<.48)continue;
     E(x,(high+.142)/2,q,w-.433,high-.142,.584,0x899892,62);
     E(x,high-.097,q,w-.177,.212,.845,dull,metal)
   }
   E(x,deck+2.724,bottom+porch,w+.317,.345,.153,silver,metal);
   E(x,deck+2.511,bottom+porch-.052,w+.076,.05,.187,0xe3fff1,100);
   E(x,deck+2.593,bottom+porch+.092,1.385,.397,.062,0x1d2c30);
   Ti(x,deck+2.593,bottom+porch+.131,1.327,.36,851);
   if(x!==0){
     E(x,top-2.952,z,w-.201,5.748,1.663,grey);
     E(x,top-.726,z,w+.201,.472,2.705,dull,metal)
   }
 }
 // One sorted-last transparent draw, tinted by the game's reflection map.
 const geo=new kt();
 for(let [name,attr,size] of [['position',glass,3],['uv',corners,2],['normal',normals,3]])geo.setAttribute(name,new je(attr,size));
 geo.setIndex(indices);geo.computeBoundingSphere();
 const glassMat=new tn({uniforms:{city:zf.uniforms.cityLight},transparent:true,depthWrite:false,side:Nn,
   vertexShader:`varying vec2 st;varying vec3 N,P;
     void main(){P=position;N=normal;st=uv;gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);}`,
   fragmentShader:`varying vec2 st;varying vec3 N,P;uniform sampler2D city;
     void main(){
       vec3 V=normalize(cameraPosition-P),R=reflect(-V,N);
       vec3 a=texture2D(city,vec2(.5+atan(R.x,R.z)*.159155,.54+R.y*.42)).rgb;
       float edge=1.-smoothstep(.004,.024,min(min(st.x,1.-st.x),min(st.y,1.-st.y)));
       float f=pow(1.-abs(dot(V,N)),3.);
       float flare=1.-smoothstep(.03,.24,abs(st.x-.17*st.y-.145));
       vec3 c=mix(vec3(.095,.233,.264),a,.43+.34*f)+.075*flare+.156*edge;
       gl_FragColor=vec4(c,.212+.25*f+.19*edge+.069*flare);
     }`});
 glassMat.forceSinglePass=true;
 const mesh=new Kt(geo,glassMat);mesh.layers.set(1);di.add(mesh);
 // On the east escalator the horizontal treads circulate between two
 // fixed comb plates. Clip them within the end landings.
 const ef=flights[2],parts=36;
 flight(ef.x,top+.342,ef.first,ef.deck+.342,ef.first+2*ef.n,.155,.94,grey);
 const te=ef.first+2*ef.n;
 flight(ef.x,top+.929,ef.first,ef.deck+.929,te,.179,.128,0x102022);
 const steps=Pr(new pn,()=>{
   for(let k=0;k<parts;k++){
      const w=ef.w-.252,z=ef.first+(k+.5)*ef.n/18,y=tread26(ef,z);
      for(let side of [-1,1]){
         const x=ef.x+side*w*.25;
         E(x,y-.094,z,w*.5-.067,.188,ef.n/18,.0);
         E(x,y+.001,z+.132,w*.5-.098,.009,.027,0xffffff)
      }
   }
 },new tn({uniforms:{ticks:hd},vertexShader:`
     uniform float ticks; attribute vec4 paint;varying float mark;varying vec3 P;
     void main(){P=position;float t=fract(ticks*1.33*(position.x>12.914?-1.:1.))-.5;
       P+=vec3(0.,t*.16958333,-t*.338);
       mark=paint.r;gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);
     }`,fragmentShader:`varying float mark;varying vec3 P;
     void main(){
       if(P.z< -345.152||P.z> -333.001)discard;
       float ridges=.039*step(.5,fract(P.x*32.));
       gl_FragColor=vec4(mix(vec3(.055,.073,.094)+ridges,vec3(.951,.618,.08),mark),1.);
     }`}));
 steps.layers.set(1);di.add(steps)
}
