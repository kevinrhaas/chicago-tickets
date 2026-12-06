import {chromium} from 'playwright';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const [url, expected, viewport, boot, out] = process.argv.slice(2);

const mobile=viewport==='mobile';
const result={source:expected,url,viewport,boot,frames:{},errors:[]};
const browser=await chromium.launch({executablePath:'/usr/bin/chromium',args:['--no-sandbox','--enable-unsafe-swiftshader']});
const write=()=>fs.writeFileSync(out,JSON.stringify(result,null,2));
try{
 const ctx=await browser.newContext({viewport:mobile?{width:390,height:780}:{width:1280,height:800},deviceScaleFactor:1,isMobile:mobile,hasTouch:mobile,reducedMotion:'reduce'});
 const source=fs.readFileSync('/workspace/chicago/chicago/4d/tools/measure_memory.mjs','utf8');
 const meter=source.slice(source.indexOf('function installGlMeter()'),source.indexOf('/** The page side of a reading'));
 await ctx.addInitScript({content:'('+meter.trim()+')()'});
 const page=await ctx.newPage(), cdp=await ctx.newCDPSession(page);
 page.on('pageerror',e=>result.errors.push(String(e)));
 await ctx.addInitScript(t=>localStorage.setItem('chicago4d.settings',JSON.stringify({detail:t})),boot);
 result.stamp=await(await ctx.request.get(url+'/build.json')).json();
 assert.ok(expected.startsWith(result.stamp.version));
 await page.route('**/buildings.js*',async route=>{
  const res=await route.fetch(), src=await res.text(), marker='drawFarColourAsTwins(batch, state);';
  assert.equal(src.split(marker).length,2);
  await route.fulfill({response:res,body:src.replace(marker,marker+' batch.userData.__observedColourState=state;')});
 });
 await page.goto(url+'/1871/?detail='+boot+'&seed=3654&look=drag',{waitUntil:'domcontentloaded'});
 await page.waitForFunction(()=>{const a=window.__chicago4d;if(a?.ready){a.renderer.setAnimationLoop(null);a.setAnimationHold(true);return true;}if(a?.error)throw Error(a.error);return false;},null,{timeout:540000,polling:1000});
 await page.waitForFunction(()=>['world','welcome'].includes(window.__chicago4d?.welcome?.state),null,{timeout:240000,polling:1000});
 await page.evaluate(()=>{const a=window.__chicago4d;if(a.welcome.state==='welcome')a.welcome.enter('spawn');document.exitPointerLock?.();document.querySelector('#control-help-gotit')?.click();a.navigator.dock();a.setTravelMode('instantly');a.step();});
 assert.equal(await page.evaluate(()=>window.__chicago4d.detail),boot);
 await page.evaluate(()=>{const a=window.__chicago4d;if(!a.goTo('whole_city'))throw Error('overview unavailable');a.step();a.step();});
 for (const [label,east,yaw] of [['overview',0,0],['east80',80,0],['yaw10',0,10]]) {
 const frame=await page.evaluate(async ({east,yaw})=>{
  const a=window.__chicago4d,r=a.renderer,cam=a.camera,T=await import('three'),rows=[],batches=[],old=r.renderBufferDirect;
  const pos=cam.position.clone(),qu=cam.quaternion.clone();cam.position.x+=east;cam.rotateOnWorldAxis(new T.Vector3(0,1,0),yaw*Math.PI/180);cam.updateMatrixWorld(true);
  const dim=r.getDrawingBufferSize(new T.Vector2()), pixels=dim.y*cam.projectionMatrix.elements[5]/2;
  r.renderBufferDirect=function(c,sc,g,m,b,group){
   const before=r.info.render.triangles, ret=old.call(this,c,sc,g,m,b,group), actual=r.info.render.triangles-before;
   if(!b.userData.batchIndex||c!==cam||!actual)return ret;
   const s=b.userData.__observedColourState,pairs=new Map(),bin=batches.length;
   for(const p of s?.pairs||[]){pairs.set(p.piece,[p,'original']);if(p.twin!==null)pairs.set(p.twin,[p,'fine']);if(p.coarse)pairs.set(p.coarse.twin,[p,'coarse']);}
   const pieces=[];for(let i=0;i<b.userData.batchIndex.length;i++){if(!b.userData.batchIndex[i])continue;const z=b._geometryInfo[b.getGeometryIdAt(i)];pieces.push([z.start,z.count,i]);}
   pieces.sort((a,b)=>a[0]-b[0]);
   let counted=0;
   for(let k=0;k<b._multiDrawCount;k++){let start=b._multiDrawStarts[k]/g.index.array.BYTES_PER_ELEMENT,end=start+b._multiDrawCounts[k];
    for(const [si,n,id] of pieces){if(si>=end)break;if(si+n<=start)continue;
     const tri=(Math.min(end,si+n)-Math.max(start,si))/3; if(!tri)continue;
     const [pair,kind]=pairs.get(id)||[null,'noColourPair'],base=pair?.piece??id;
     const world=b.getMatrixAt(base,new T.Matrix4()).premultiply(b.matrixWorld);
     const sp=b.getBoundingSphereAt(b.getGeometryIdAt(base),new T.Sphere()).applyMatrix4(world);sp.center.applyMatrix4(cam.matrixWorldInverse);const near=-sp.center.z-sp.radius;
     const projection=(reach)=>near>0?reach*pixels/near:null;
     const candidates=[];for(const [v,ix,reach] of [['fine',pair?.twin,pair?.reachM],['coarse',pair?.coarse?.twin,pair?.coarse?.reachM]])if(ix!=null)candidates.push([v,b._geometryInfo[b.getGeometryIdAt(ix)].count/3,projection(reach)]);
     const center=sp.center.clone().applyMatrix4(cam.projectionMatrix);
     rows.push([bin,id,b.userData.batchIndex[id],kind,si,n,tri,near,projection(2*sp.radius),center.x,center.y,candidates,s?.on??false,s?.maxPixels??null]);
     counted+=tri;
    }
   }
   batches.push({actual,counted,name:b.name});return ret;
  };
  try{r.render(a.scene3d,cam);return {rows,batches,view:cam.matrixWorld.toArray(),projection:cam.projectionMatrix.toArray(),buffer:dim.toArray(),tier:a.detail};}
  finally{r.renderBufferDirect=old;cam.position.copy(pos);cam.quaternion.copy(qu);cam.updateMatrixWorld(true);}
 },{east,yaw});result.frames[label]=frame;write();console.log(label,frame.batches.reduce((n,b)=>n+b.actual,0),frame.batches.reduce((n,b)=>n+b.counted,0));
 }
 result.completed=true;
}finally{await browser.close();write();}
