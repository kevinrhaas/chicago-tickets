function liveOwner() {
  const api=window.__chicago4d, gl=api.renderer.getContext(), buffers=new Set(), cpu=new Set(), geometries=new Set();
  const out={meshes:0,geometryCount:0,rows:0,visible:0,actualGpuBytes:0,cpuBackingBytes:0,attributes:{},missingArrays:0};
  const old=gl.getParameter(gl.COPY_READ_BUFFER_BINDING);
  const counts={}; const unique=new Map();
  function account(key, arr) {
    let map=unique.get(key); if(!map)unique.set(key,map=new Map());
    const view=new Uint8Array(arr.buffer,arr.byteOffset,arr.byteLength);
    // Compare exact bytes. Values are compact row-local buffers; no digest collisions.
    let id='';for(const b of view)id+=String.fromCharCode(b);
    const a=counts[key]??={expanded:0,dictionary:0,rows:0,unique:0,uploadedExpanded:0};
    a.expanded+=view.byteLength; a.rows++;
    if(!map.has(id)){map.set(id,arr.slice());a.unique++;a.dictionary+=view.byteLength;}
    const canonical=map.get(id); const restored=new Uint8Array(canonical.buffer,canonical.byteOffset,canonical.byteLength);
    if(view.length!==restored.length || !view.every((v,i)=>v===restored[i])) throw Error('row dictionary parity: '+key);
    return canonical;
  }
  try {
   api.contextCity.group.traverse(mesh=>{
    if(!/^context:1871:tile:.*:far$/.test(mesh.name)||mesh.userData?.contextTier!=='far'||!mesh.geometry)return;
    out.meshes++;if(mesh.visible)out.visible++;
    const g=mesh.geometry;if(geometries.has(g))return;geometries.add(g);
    const attrs={...g.attributes,index:g.index}, uploaded={};
    for(const [key,attr] of Object.entries(attrs)){
      const a=attr.isInterleavedBufferAttribute?attr.data:attr;
      const s=out.attributes[key]??={cpuBytes:0,gpuBytes:0,uploaded:0,missingCpuArrays:0};
      if(a.array){if(!cpu.has(a.array.buffer)){cpu.add(a.array.buffer);s.cpuBytes+=a.array.buffer.byteLength;out.cpuBackingBytes+=a.array.buffer.byteLength;}}
      else{s.missingCpuArrays++;out.missingArrays++;}
      const gpu=this.get(a);
      if(gpu?.buffer && !buffers.has(gpu.buffer)){
       buffers.add(gpu.buffer);gl.bindBuffer(gl.COPY_READ_BUFFER,gpu.buffer);
       const actual=gl.getParameter(gl.COPY_READ_BUFFER_BINDING),sz=gl.getBufferParameter(gl.COPY_READ_BUFFER,gl.BUFFER_SIZE); if(actual!==gpu.buffer||sz!==gpu.size)throw Error('WebGL handle or allocated byte mismatch for '+key);
       s.gpuBytes+=sz;out.actualGpuBytes+=sz;s.uploaded++;uploaded[key]=true;
      }
    }
    const idx=g.index.array, ranges=mesh.userData.ranges;out.rows+=ranges.length;
    if(!idx)return;
    let nextVertex=0;
    for(const range of ranges){
     const lo=range.first*3,hi=lo+range.count*3; let min=Infinity,max=-1;
     for(let j=lo;j<hi;j++){min=Math.min(min,idx[j]);max=Math.max(max,idx[j]);}
     if(min!==nextVertex||max<min){(out.unaccounted??=[]).push(mesh.name+':'+lo);return;}
     nextVertex=max+1;
     for(const key of ['uv','_confidence']){
      const attr=g.attributes[key];if(!attr?.array)continue;const arr=attr.array.subarray(min*attr.itemSize,(max+1)*attr.itemSize);
      account(key,arr); if(uploaded[key])counts[key].uploadedExpanded+=arr.byteLength;
     }
     const rel=new Uint32Array(hi-lo);for(let j=lo;j<hi;j++)rel[j-lo]=idx[j]-min;
     const canonical=account('rowLocalIndices',rel);for(let j=lo;j<hi;j++)if(canonical[j-lo]+min!==idx[j])throw Error('index parity');if(uploaded.index)counts.rowLocalIndices.uploadedExpanded+=rel.byteLength;
    }
    if(nextVertex!==g.attributes.position.count)(out.unaccounted??=[]).push(mesh.name+':tail');
   });
  }finally{gl.bindBuffer(gl.COPY_READ_BUFFER,old);}
  out.geometryCount=geometries.size;out.exactRowLocalBlocks=counts;
  out.counterfactual={expandedBytes:Object.values(counts).reduce((n,r)=>n+r.expanded,0),dictionaryBytes:Object.values(counts).reduce((n,r)=>n+r.dictionary,0),rowLookupBytes:12*out.rows,dictionaryEntryOffsetsBytes:4*Object.values(counts).reduce((n,r)=>n+r.unique+1,0),rowRangesVerified:counts.rowLocalIndices?.rows??0};
  out.counterfactual.modeledCpuBytesSaved=out.counterfactual.expandedBytes-out.counterfactual.dictionaryBytes-out.counterfactual.rowLookupBytes-out.counterfactual.dictionaryEntryOffsetsBytes;
  return out;
}
