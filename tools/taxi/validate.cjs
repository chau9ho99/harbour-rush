// Run with gltf-validator 2.0.0-dev.3.10 and Three.js available to Node.
// node tools/taxi/validate.cjs >docs/taxi-renders/mesh-check.json
const v=require('gltf-validator'),fs=require('node:fs'),path=require('node:path');
const assert=require('node:assert/strict'), {createHash}=require('node:crypto');
(async()=>{
 const {GLTFLoader}=await import('three/examples/jsm/loaders/GLTFLoader.js');
 const {Box3,Vector3}=await import('three');
 const model=fs.readFileSync(path.join(__dirname,'comfort.glb'));
 const glb=model.buffer.slice(model.byteOffset,model.byteOffset+model.byteLength);
 const report=await v.validateBytes(new Uint8Array(glb));
 assert.equal(report.issues.numErrors,0);
 assert.equal(report.issues.numWarnings,0);
 const {scene}=await new GLTFLoader().parseAsync(glb,'');
 scene.updateMatrixWorld(true);
 let tris=0;
 const parts=[],unique=new Set();
 scene.traverse(o=>{
   if(!o.isMesh)return;
   const g=o.geometry;
   tris+=g.index.count/3;unique.add(g);
   assert(g.attributes.color && g.attributes._part);
   if(o.name.toLowerCase().includes('glass'))assert(o.material.transparent);
   parts.push({part:o.name,position:o.position.toArray(),triangles:g.index.count/3});
 });
 assert.equal(tris,18840);
 assert.equal(parts.length,6);
 assert.equal(unique.size,3);
 const dimensions=new Box3().setFromObject(scene,true).getSize(new Vector3()).toArray();
 const sha256=createHash('sha256').update(model).digest('hex');
 console.log(JSON.stringify({sha256,bytes:model.length,parts,assembledTriangles:tris,dimensions,report},null,2))
})().catch(e=>{console.error(e);process.exitCode=1})
