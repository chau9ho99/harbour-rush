// A given lamp may lose power before the opposite lamp does. The lens,
// additive halo and road throw consume the same two live voltages.
let ignition25=-10;
function filament25(side,time){
 const severity=damage25[0],x=centre25[0];
 if(severity<.415)return 1;
 const exposed=severity*(1-.57*ramp25(.58,1.14,Math.abs(x-.56*side)));
 const shorted=severity>=.94||exposed>=.67;
 if(!shorted&&exposed<.408)return 1;
 const t=Math.max(0,time-ignition25);
 if(shorted&&t>.87)return 0;
 if(!shorted&&t>1.44)return Math.max(.18,1-.99*exposed);
 const dt=t+(side===1?.072:0);
 const step=Math.floor(dt*29)%22;
 const off=step===2||step===5||step===6||step===10||step===12||step===13||step===17||step>18;
 return off?.027:(shorted?1-.78*ramp25(.12,.86,t):.96)
}
function strain25(){
 // Each light originally contributes one quad to the existing glow mesh.
 const m=QS.material=dd.clone(),geo=QS.geometry,p=geo.attributes.position;
 const channels=new Float32Array(p.count);
 for(let k=0;k<p.count;k+=4){
    if(Math.abs(p.getZ(k))>2){
       const side=p.getX(k)+p.getX(k+1)>0?1:-1;
       channels.fill(p.getZ(k)>0?side*2:side,k,k+4);
    }
 }
 geo.setAttribute('beacon25',new je(channels,1));
 const tails25={value:new ye(1,1)};
 m.uniforms={...dd.uniforms,beams25:Yo.beams25,tails25};
 m.vertexShader='uniform vec2 beams25,tails25;attribute float beacon25;\n'+fd.replace('ink=paint;st=uv;','ink=paint;ink.rgb*=beacon25==0.?1.:beacon25==2.?tails25.y:beacon25==-2.?tails25.x:beacon25>0.?beams25.y:beams25.x;st=uv;');
 const max=rm?9:16;
 const smoke=new qr(vl.clone(),new tn({transparent:true,depthWrite:false,side:Nn,forceSinglePass:true,
  vertexShader:`
  attribute vec4 puff25;
  varying vec2 uv25;varying vec4 air25;
  void main(){
    vec4 c=viewMatrix*instanceMatrix*vec4(0.,0.,0.,1.);
    vec2 plane=position.xy*puff25.x;
    c.xy+=plane;
    uv25=uv;air25=puff25;gl_Position=projectionMatrix*c;
  }`,
  fragmentShader:`
  varying vec2 uv25;varying vec4 air25;
  void main(){
    vec2 q=(uv25-.5)*2.;
    float a=air25.z;
    vec2 d=q-.19*vec2(sin(3.1*q.y+a),cos(3.8*q.x+a));
    float edge=1.-smoothstep(.037,.873,dot(d,d));
    float curl=.74+.17*sin(5.*d.x-3.7*d.y+a)+.07*cos(9.*q.y+6.*d.x-a);
    float f=edge*curl*(1.-smoothstep(.41,1.,dot(q,q)));
    vec3 col=mix(vec3(.46,.45,.48),vec3(.78,.83,.87),air25.w);
    gl_FragColor=vec4(col+vec3(.119,.051,.031)*(1.-air25.w),air25.y*f);
  }`
 }),max);
 const puff=new vs(new Float32Array(max*4),4);
 smoke.geometry.setAttribute('puff25',puff);
 smoke.frustumCulled=false;smoke.visible=false;smoke.renderOrder=9;smoke.layers.set(1);
 di.add(smoke);
 return ()=>{
    Yo.beams25.value.set(filament25(-1,sn),filament25(1,sn));
    const tail=ramp25(.505,.737,damage25[1]);
    tails25.value.set(1-tail*(1-ramp25(.492,1.079,Math.abs(centre25[1]+.56))),1-tail*(1-ramp25(.492,1.079,Math.abs(centre25[1]-.56))));
    const flame=ramp25(.635,.918,damage25[0]);
    smoke.visible=flame>0&&Zf.visible;
    if(!smoke.visible)return;
    const count=smoke.count=rm||zi<.72?9:16;
    const C=fe(I.h),S=ne(I.h),offset=centre25[0];
    for(let i=0;i<count;i++){
       const u=(i/count+sn*.638)%1,a=i*2.39996+sn*1.23;
       const lon=-1.941+.232*u+.17*Math.sin(a)+ze(I.v*.058,-.51,2.56)*u;
       const lateral=offset*.697+(.057+.212*u)*Math.cos(a)+.186*u*u;
       const y=1.007+u*(1.173+.42*flame)+.061*Math.sin(a);
       Zn.makeTranslation(I.x+lateral*C-lon*S,y,I.z+lon*C+lateral*S);
       smoke.setMatrixAt(i,Zn);
       const fade=ramp25(0,.095,u)*(1-ramp25(.48,1,u));
       puff.setXYZW(i,.385+u*1.084,flame*fade*(count>10?.304:.493),a+u*4.,u);
    }
    puff.needsUpdate=true;smoke.instanceMatrix.needsUpdate=true
 }
}
function spark25(n,e,t,force){
 const limit=rm?25:44;
 const count=Math.round(9+Math.min(1,force/18)*(limit-9));
 if(jo.length+count>limit)jo.splice(0,jo.length+count-limit);
 const dx=n-I.x,dz=e-I.z,h=Math.max(.01,Math.hypot(dx,dz)),nx=dx/h,nz=dz/h;
 for(let k=0;k<count;k++){
    const a=Pe()*2-1,d=1.3+Pe()*et(9,force*.44),along=Pe()*.54+.29;
    const axial=d*(.12+.69*Pe()),side=a*d;
    jo.push({x:n+nx*.093,z:e+nz*.093,y:.184+.338*Pe(),
     vx:axial*nx-side*nz+along*I.v*ne(I.h),vz:axial*nz+side*nx-along*I.v*fe(I.h),
     vy:.12+Pe()*4.34,t:sn,life:.214+.391*Pe()})
 }
}
