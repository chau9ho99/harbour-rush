// One texture and one visible batch for the enamel flags, notice cases,
// shelter headers and LED displays. Positions for moving displays are
// transformed from the same root as the deck, including turns into bays.
const signs26=(()=>{
 const im=new Image(),atlas=new vo(im);
 im.onload=()=>atlas.needsUpdate=true;atlas.anisotropy=4;
 im.src='data:image/webp;base64,@BOARDS@';
 const geo=new kt(),capacity=80;
 const pos=new je(new Float32Array(capacity*12),3),uv=new je(new Float32Array(capacity*8),2);
 pos.setUsage(af);uv.setUsage(af);geo.setAttribute('position',pos);geo.setAttribute('uv',uv);
 const ids=[];
 for(let i=0;i<capacity*4;i+=4)ids.push(i,i+1,i+2,i,i+2,i+3);
 geo.setIndex(ids);
 const ink=new tn({uniforms:{page:{value:atlas}},
  vertexShader:`varying vec2 st;varying float depth;
   void main(){
    vec4 p=viewMatrix*vec4(position,1.);depth=-p.z;
    st=uv;gl_Position=projectionMatrix*p;
   }`,
  fragmentShader:`uniform sampler2D page;varying vec2 st;varying float depth;
   void main(){
    vec4 a=texture2D(page,st);
    if(a.a<.5)discard;
    vec3 rgb=pow(a.rgb,vec3(1.82));
    float display=step(.605,st.x)*step(.321,st.y)*step(st.y,.685);
    rgb*=mix(1.04,2.57,display);
    gl_FragColor=vec4(mix(rgb,vec3(.04,.06,.092),smoothstep(19.,130.,depth)*.88),1.);
   }`});
 const mesh=new Kt(geo,ink);mesh.layers.set(1);mesh.frustumCulled=false;di.add(mesh);
 const fixed=[];
 let count=0;
 function stamp(x,y,z,yaw,w,h,rect){
   const [l,t,a,b]=rect,u=(l+.8)/1536,v=1-(t+b-.8)/1024,um=(l+a-.8)/1536,vm=1-(t+.8)/1024;
   const dx=Math.cos(yaw)*w*.5,dz=-Math.sin(yaw)*w*.5,dy=h*.5;
   const k=count++*4;
   pos.setXYZ(k,x-dx,y-dy,z-dz);pos.setXYZ(k+1,x+dx,y-dy,z+dz);
   pos.setXYZ(k+2,x+dx,y+dy,z+dz);pos.setXYZ(k+3,x-dx,y+dy,z-dz);
   uv.setXY(k,u,v);uv.setXY(k+1,um,v);uv.setXY(k+2,um,vm);uv.setXY(k+3,u,vm)
 }
 function screen(root,j){
    if(!root.visible)return;
    const {x,z}=root.position;
    if((rn.position.x-x)**2+(rn.position.z-z)**2>3600)return;
    const yaw=root.rotation.y,s=ne(yaw),c=fe(yaw);
    const led=[934,326+120*j,592,114];
    stamp(x-5.421*s,2.567,z-5.421*c,yaw+le,2.063,.409,led);
    stamp(x+5.489*s,3.542,z+5.489*c,yaw,1.881,.371,led);
    stamp(x-3.091*s-1.285*c,1.994,z-3.091*c+1.285*s,yaw-le*.5,1.327,.269,led)
 }
 return {im,add(...f){fixed.push(f)},show(){
    count=0;
    for(const f of fixed)if((rn.position.x-f[0])**2+(rn.position.z-f[2])**2<13000)stamp(...f);
    for(const bus of zn)if(bus.stop26)screen(bus.car,bus.dir>0?0:1);
    for(const p of stands14)screen(p.rig.root,2);
    geo.setDrawRange(0,count*6);mesh.visible=count>0;
    if(count){stream17(pos,count*4);stream17(uv,count*4)}
 }}
})();
