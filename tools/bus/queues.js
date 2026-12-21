 // Assemble loose single-file queues by the boarding end. Keep other
 // pedestrians walking in the clear lane along the back of the shelter.
 for(const [j,[d,z]] of stands16.entries()){
   for(let i=Um.length-1;i>=0;i--){
      const p=Um[i];
      if(Math.abs(p.z-z-d*3)<6.54&&p.x*d>10.575&&p.x*d<13.625){
        if(p.wait)Um.splice(i,1);else p.x=d*(13.82+.37*(i%3))
      }
   }
   const coats26=[0xf5c68c,0x355269,0x644050,0xd4e6f0,0x79402e,0x212234,0xe4ccad,0x26726f,0xaf4742,0x685486];
   const group=[[11.589,6.521,-.16],[11.72,5.71,-.85],[11.594,4.95,.08],[12.27,4.716,-.39],
                [11.414,3.974,-.512],[11.805,3.368,-1.08],[11.634,2.114,.19],[11.797,1.367,-.24],
                [12.245,-1.32,.12],[11.266,-.702,-1.18]];
   for(let k=0;k<10-j;k++){
     const [x,u,b]=group[k];
     const id=Um.length,idx=(k+j*3)%10;
     Um.push({x:d*(x+.057*ne(j*4+k)),z:z+d*(u+.073*fe(j*5+k)),id,party24:true,
       h:(d===1?le:0)+b,size:.876+(idx*7%11)*.019,c:coats26[idx],
       wait:true,pose:(idx*3)%4,phone:idx===2||idx===5,bag:false,carry:idx===1||idx===8,umbrella:k===9})
   }
 }
