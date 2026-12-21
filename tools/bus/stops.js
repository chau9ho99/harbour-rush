 function stop(d,z,j){
   const forward=m=>z+m*d, face=-d*half, warm=j?0xf9f4df:0xffedbf;
   const fascia=j?0xc32730:0xa71839, frame=0x314858;
   // The queue sits between the recessed bench and the kerb. A clear
   // walking lane continues behind the stop along the shop windows.
   const x=12.06*d, back=13.08*d, mid=forward(2.64);
   for(const k of [-3.62,0,3.62]){
     const p=mid+k*d;
     post(back,p,2.627,.113,steel);
     E(x,2.831,p,2.384,.096,.119,steel,mat);
     Kn(Ie(back,2.12,p),Ie(11.992*d,2.782,p),.088,.088,steel,mat)
   }
   E(x,2.967,mid,2.67,.201,7.651,frame,mat);
   E(x,3.079,mid,2.705,.074,7.675,0xb7bbc1,mat);
   E(x,2.861,mid,2.46,.047,7.445,0x879797);
   for(let u of [-1,1]){
     E(12.062*d,2.944,mid+u*3.828,2.67,.296,.059,fascia,mat);
     E(x,2.821,mid+u*3.833,2.688,.049,.07,j?0xede7ce:0xf2b42b,100)
   }
   E(d*10.695,2.931,mid,.123,.408,7.68,fascia);
   E(d*10.688,2.729,mid,.14,.044,7.718,j?0xfff2df:0xffb821,100);
   signs26.add(d*10.626,2.936,mid+1.59*d,face,2.093,.35,[934,4+104*j,592,100]);
   signs26.add(d*10.627,2.936,mid-1.39*d,face,2.112,.334,[934,700+104*j,592,95]);
   for(let k of [-1,0,1]){
     E(11.451*d,2.802,mid+k*2.415,.202,.068,2.071,warm,100);
     E(12.715*d,2.792,mid+k*2.415,.094,.044,1.865,warm,100)
   }
   for(let y of [.545,1.106,2.537])E(back,y,mid,.092,.079,7.267,steel,mat);
   const paper=[4+308*j,618,300,392];
   const notice=mid-2.738*d;
   E(12.98*d,1.613,notice,.136,1.785,1.397,frame,mat);
   E(12.936*d,2.52,notice,.226,.067,1.392,warm,100);
   signs26.add(12.903*d,1.632,notice,face,1.277,1.67,paper);
   // Perforated metal bench, seat dividers and stainless foot rails.
   for(const off of [-.18,0,.18])E((12.623+off)*d,.594,mid+.368*d,.156,.091,3.52,0x889aa3,mat);
   for(const off of [-1.301,-.2,.918,2.028]){
      E(12.634*d,.404,mid+off*d,.401,.51,.077,frame,mat);
      E(12.672*d,.751,mid+off*d,.44,.051,.071,steel,mat)
   }
   // Project each two-sided flag towards the pavement, beyond the
   // leading edge of the canopy. Keep its lower edge above head height.
   const px=11.045*d, pz=forward(7.422),fx=11.628*d;
   cyl(px,2.203,pz,.106,4.129,0x9ea6a7);cyl(px,.312,pz,.171,.342,iron);
   for(let y of [2.57,3.891]){
     cyl(px,y,pz,.157,.081,steel);
     E(11.202*d,y,pz,.329,.063,.051,steel,mat)
   }
   const flag=[4+j*308,4,300,600];
   for(let sign of [-1,1]){
     signs26.add(fx,3.295,pz+sign*.032,sign>0?0:le,.982,1.963,flag);
     E(px,1.349,pz+sign*.126,.484,1.161,.067,fascia,mat);
     signs26.add(px,1.412,pz+sign*.166,sign>0?0:le,.446,.59,paper)
   }
   E(px,1.383,pz,.488,1.2,.226,fascia);
   for(let y of [.769,1.986])E(px,y,pz,.525,.072,.358,steel,mat);
   signs26.add(10.796*d,1.432,pz,face,.27,.422,paper);
   const fl=forward(5.79);
   E(11.825*d,.153,fl,.836,.012,.081,0xffb52a);
   E(11.36*d,.152,fl-1.368*d,.063,.011,2.698,0xffbb34)
   furniture16.push([back,mid,.139,3.737],[12.62*d,mid+.37*d,.345,1.803],[px,pz,.29,.219])
 }
