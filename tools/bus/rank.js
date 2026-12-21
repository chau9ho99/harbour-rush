// Idle cabs use the existing traffic taxi mesh and wet-road reflection
// batch. Their actual poses also determine collision boxes, lamps and AO.
for(const cab of taxis26){
 const {x,z,h}=cab,u=x-rn.position.x,v=z-rn.position.z,d=u*u+v*v;
 if(u*L.x+v*L.z< -4||d>(rm?74:103)**2)continue;
 if(Xs.taxi.count<Xs.taxi.instanceMatrix.count){
    Xs.taxi.setColorAt(Xs.taxi.count,Me);K0(Xs.taxi,x,.003,z,h)
 }
 if(d<(rm?39:61)**2&&$.count<$.instanceMatrix.count){
    $.setColorAt($.count,Me);K0($,x,.003,z,h)
 }
 if(rl.count<72&&d<2350){
    Zn.makeRotationY(-h).multiply(Pm.makeRotationX(-le*.5)).scale(Ie(2.41,5.43,1)).setPosition(x,.026,z);
    rl.setMatrixAt(rl.count++,Zn)
 }
}
