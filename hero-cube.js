// Only owns the Hero artwork. Other page interactions remain in motion.js.
async function mountDigitalCube({stage,reduced,fine,isVisible}, {THREE, GLTFLoader, RoomEnvironment, modelBytes}) {
 const canvas=stage.querySelector('canvas');
 let renderer;
 try {renderer=new THREE.WebGLRenderer({canvas,alpha:true,antialias:true,powerPreference:'low-power'});} catch {throw new Error('WebGL unavailable');}
 renderer.setPixelRatio(Math.min(devicePixelRatio,1.5));
 renderer.setClearColor(0x081a34,0);
 renderer.outputColorSpace=THREE.SRGBColorSpace;
 renderer.toneMapping=THREE.ACESFilmicToneMapping;
 renderer.toneMappingExposure=1.0;
 const scene=new THREE.Scene();
 // The stage backdrop is visible through the alpha canvas.
 scene.background=null;
 const camera=new THREE.OrthographicCamera(-3.9,3.9,3.9,-3.9,.1,100);
 camera.position.set(8,7.3,10);camera.lookAt(0,0,0);
 let environment;
 function createEnvironment(){
  const pmrem=new THREE.PMREMGenerator(renderer),room=new RoomEnvironment();
  environment?.dispose();environment=pmrem.fromScene(room,.04);
  scene.environment=environment.texture;scene.environmentIntensity=.55;
  room.dispose();pmrem.dispose();
 }
 createEnvironment();
 scene.add(new THREE.HemisphereLight(0xe5f7ff,0x91aabf,1.15));
 const key=new THREE.DirectionalLight(0xffffff,2.6);key.position.set(-4,8,6);scene.add(key);
 const fill=new THREE.DirectionalLight(0xb9eaff,.85);fill.position.set(5,4,-3);scene.add(fill);
 const parts=[];
 const detailLayers=[];
 const cycleSeconds=14;
 const voxelOpening={value:0};
 const voxelSeconds={value:0};
 function ramp(start,end,t){
  const x=THREE.MathUtils.clamp((t-start)/(end-start),0,1);
  return x*x*x*(x*(x*6-15)+10);
 }
 function pose(seconds){
  const t=seconds%cycleSeconds;
  voxelOpening.value=ramp(1.35,6,t)*(1-ramp(8.5,13.2,t));
  voxelSeconds.value=t;
  for(const part of parts){
   const local=t-part.delay;
   const opening=ramp(.8,4.5,local)*(1-ramp(8.1,12.2,local));
   part.node.position.copy(part.origin).addScaledVector(part.travel,opening);
   part.node.rotation.y=part.angle+opening*part.twist;
  }
  // The source batches etching and micro-edges across all panes. Fade those
  // stationary details before separation; the parented outlines travel with each pane.
  const separated=ramp(.6,1.8,t)*(1-ramp(12.2,13.7,t));
  for(const layer of detailLayers)layer.material.opacity=layer.opacity*(1-separated);
 }
 let over=false;
 let model,raf=0,last=0,elapsed=0,lost=false,disposed=false,hover=0;
 const target={x:0,y:0},position={x:0,y:0};
 function resize(){
  if(disposed||lost)return;
  const r=stage.getBoundingClientRect(),aspect=r.width/r.height,half=4.45;
  camera.left=-half*Math.max(1,aspect);camera.right=-camera.left;
  camera.top=half/Math.min(1,aspect);camera.bottom=-camera.top;
  camera.updateProjectionMatrix();renderer.setSize(r.width,r.height,false);
  if(model)renderer.render(scene,camera);
 }
 const observer=new ResizeObserver(resize);observer.observe(stage);resize();
 function draw(now){
  raf=0;if(lost||disposed||!model)return;
  const active=!reduced.matches&&!document.hidden&&isVisible();
  if(active){
   // Time-based motion across display refresh rates.
   
   const dt=last?Math.min((now-last)/1000,.5):1/30;last=now;elapsed+=dt;
   const ease=1-Math.exp(-dt*4);
   position.x+=(target.x-position.x)*ease;position.y+=(target.y-position.y)*ease;
   hover+=((over?1:0)-hover)*ease;
   model.rotation.y=position.x*.14+elapsed*Math.PI/36;
   model.scale.setScalar(1+hover*.045);
   pose(elapsed);
   model.rotation.x=-position.y*.07;
   model.position.y=Math.sin(elapsed*.65)*.045;
   scene.environmentIntensity=.55+hover*.07;
  } else {last=0;if(reduced.matches){model.rotation.set(0,0,0);model.position.y=0;model.scale.setScalar(1);pose(0);}}
  renderer.render(scene,camera);
  if(active)raf=requestAnimationFrame(draw);
 }
 function resume(){if(!raf&&!lost&&!disposed&&model)raf=requestAnimationFrame(draw);}
 const move=e=>{if(!fine.matches||reduced.matches||e.pointerType==="touch")return;over=true;const r=stage.getBoundingClientRect();target.x=(e.clientX-r.left)/r.width-.5;target.y=(e.clientY-r.top)/r.height-.5;resume();};
 const leave=()=>{over=false;target.x=0;target.y=0;};
 stage.addEventListener('pointermove',move);stage.addEventListener('pointerleave',leave);
 addEventListener('studio-motion-change',resume);document.addEventListener('visibilitychange',resume);
 canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();lost=true;cancelAnimationFrame(raf);raf=0;stage.classList.remove('webgl-ready');stage.dataset.cubeState='unavailable';});
 canvas.addEventListener('webglcontextrestored',()=>{lost=false;createEnvironment();resize();if(model){renderer.render(scene,camera);stage.classList.add('webgl-ready');delete stage.dataset.cubeState;resume();}});
 try {
  const loader=new GLTFLoader();
  let buffer=modelBytes;
  const packed=document.documentElement.dataset.packedModel;
  if(!buffer && packed && location.protocol!=='file:' && 'DecompressionStream' in window){
   try {
    const response=await fetch(packed);
    if(!response.ok)throw new Error('Model download failed');
    buffer=await new Response(response.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();
   } catch { /* Use the original GLB on hosts without binary gzip support. */ }
  }
  const gltf=buffer ? await loader.parseAsync(buffer, '') : await loader.loadAsync('./assets/models/dmt-digital-cube/dmt-digital-cube-motion.glb');
  if(disposed)return;
  model=gltf.scene;
  model.traverse(o=>{
   if(!o.isMesh)return;
   const m=o.material;
   if(m.name.startsWith('Glass_Optical_Slices')){
    m.color.setHex(0x5299dc);m.roughness=.08;m.transmission=0;
    m.opacity=.095;m.transparent=true;m.depthWrite=false;m.side=THREE.FrontSide;
   }
   if(m.name.startsWith('Glass_Micro_Striation')){m.transmission=0;m.roughness=.12;m.opacity=.13;m.transparent=true;m.depthWrite=false;}
   // Screen-space glass cannot recursively see transmissive voxels.
   // Keep their coated crystal surfaces in the opaque pass; no optical caustics claim.
   if(m.name.startsWith('Voxel_')){m.transmission=0;m.thickness=.126;m.ior=1.45;m.clearcoat=.3;m.clearcoatRoughness=.06;}
  });
  const slices=model.children.filter(o=>o.name.startsWith('Glass_'));
  const voxels=model.children.filter(o=>o.name.startsWith('Voxels_'));
  const core=new THREE.Group();
  model.add(core);
  core.add(...voxels);
  parts.push({node:core,origin:core.position.clone(),angle:0,
   travel:new THREE.Vector3(0,.10,0),twist:.22,delay:1.05});
  for(const node of slices){
   const box=new THREE.Box3().setFromObject(node);
   const size=box.getSize(new THREE.Vector3()),center=box.getCenter(new THREE.Vector3());
   // The smallest dimension is the actual normal of this pane in the imported asset.
   const axis=size.x<size.y && size.x<size.z?'x':size.y<size.z?'y':'z';
   const travel=new THREE.Vector3();
   travel[axis]=Math.sign(center[axis])*.79;
   parts.push({node,origin:node.position.clone(),angle:node.rotation.y,travel,twist:0,
    delay:THREE.MathUtils.clamp((2.2-center.y)*.21,0,.95)});
  }
  voxels.forEach(node=>{
   // Each beveled cube belongs to one cell of the source model's 0.174 lattice.
   // Translate its vertices together, retaining the six original material batches.
   node.material.onBeforeCompile=shader=>{
    shader.uniforms.voxelOpening=voxelOpening;
    shader.uniforms.voxelSeconds=voxelSeconds;
    shader.vertexShader='uniform float voxelOpening, voxelSeconds;\n'+shader.vertexShader.replace(
     '#include <begin_vertex>', `#include <begin_vertex>
     vec3 cell = floor(position / 0.174 + 0.5);
     vec3 center = cell * 0.174;
     float p = voxelOpening;
     float row = center.y * 1.7 + center.z * 1.3;
     // The crown leads the opening wave. Depth offsets the next row's beat.
     float lag = 0.28 * (2.0 - center.y);
     float beat = voxelSeconds - lag;
     float spread = smoothstep(1.2, 5.5, beat) * (1.0 - smoothstep(8.4, 12.5, beat));
     float rowBeat = beat - 0.17 * (center.z + 2.0);
     float reach = smoothstep(1.2, 5.5, rowBeat) * (1.0 - smoothstep(8.4, 12.0, rowBeat));
     float sweep = sin(3.14159265 * reach);
     float returning = smoothstep(7.4, 8.5, voxelSeconds);
     // Ordered layers separate on Y, rows within a layer on Z, and cells
     // within a row on X. The lateral sweeps cannot close those separations.
     transformed.y += 0.19 * center.y * p;
     transformed.z += 0.14 * center.z * spread
       + 0.20 * spread * sin(0.76 * beat + center.y * 1.6);
     transformed.x += 0.17 * center.x * reach
       + 0.29 * sweep * sin(row + returning * 1.35)
       + 0.09 * reach * sin(row - 0.85 * rowBeat);
     transformed += 0.009 * reach * sin(cell.yzx * 2.2 + cell.zxy + cell.xyz + 0.9 * rowBeat);
     `);
   };
   // Source bounds omit shader displacement during the open pose.
   node.frustumCulled=false;
  });
  for(const name of ['Edge_Merged','Striation_Merged']){
   const detail=model.getObjectByName(name);
   if(!detail)continue;
   detail.material.transparent=true;
   detail.material.depthWrite=false;
   detailLayers.push({material:detail.material,opacity:detail.material.opacity});
  }
  // Trace the bounding planes of the existing optical slices for a readable glass silhouette.
  for (const slice of slices) {
   if (!slice.isMesh || !slice.material.name.startsWith('Glass_Optical_Slices')) continue;
   slice.geometry.computeBoundingBox();
   const box = slice.geometry.boundingBox;
   const size = box.getSize(new THREE.Vector3());
   const shell = new THREE.BoxGeometry(size.x, size.y, size.z);
   const edge = new THREE.LineSegments(new THREE.EdgesGeometry(shell),
     new THREE.LineBasicMaterial({color: 0x9acfff, transparent: true, opacity: .5, depthWrite: false}));
   shell.dispose();
   box.getCenter(edge.position);
   slice.add(edge);
  }
  scene.add(model);
  if(!lost){resize();renderer.render(scene,camera);stage.classList.add('webgl-ready');delete stage.dataset.cubeState;resume();}
 }catch{
  // The same Blender model's static render is already beneath the canvas.
  stage.classList.remove('webgl-ready');observer.disconnect();renderer.dispose();
  disposed=true;throw new Error('Cube model could not be loaded');
 }
 addEventListener('pageshow',resume);
 addEventListener('pagehide',e=>{
  if(e.persisted){cancelAnimationFrame(raf);raf=0;last=0;return;}
  disposed=true;cancelAnimationFrame(raf);observer.disconnect();
  stage.removeEventListener('pointermove',move);stage.removeEventListener('pointerleave',leave);
  removeEventListener('studio-motion-change',resume);document.removeEventListener('visibilitychange',resume);
  scene.traverse(o=>{if(o.isMesh || o.isLineSegments){o.geometry.dispose();for(const m of [].concat(o.material))m.dispose();}});
  environment.dispose();renderer.dispose();
 });
}

