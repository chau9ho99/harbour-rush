import assert from 'node:assert/strict';
import fs from 'node:fs';
import * as T from '../../prototype/three.module.min.js';
import {fleet} from '../../prototype/fleet.js';
const data=JSON.parse(fs.readFileSync('prototype/district.json'));
const f=fleet(new T.Scene(),data,{box(){},quad(){},begin(){},end(){return new T.Mesh()}});
for(const player of [{x:1.58,z:-113},{x:-2.6,z:15}]){
 f.reset();
 let gap=Infinity;
 const served=new Set();
 for(let j=0;j<120*120;j++){
   f.step(player,{...player});
   for(const [i,c] of f.cars.entries()){
     const next=f.cars[12*c.n+(i+c.dir+12)%12];
     gap=Math.min(gap,((next.z-c.z)*c.dir+480)%480-c.length-next.length);
     assert(!(Math.abs(c.x-player.x)<c.width+.98&&Math.abs(c.z-player.z)<c.length+2.2));
     if(c.served){
       assert(c.wait>=4);
       served.add(i)
     }
   }
 }
 console.log({player,gap,served});
 assert(gap>1.5);
 if(player.x>0)assert.equal(served.size,4)
}
