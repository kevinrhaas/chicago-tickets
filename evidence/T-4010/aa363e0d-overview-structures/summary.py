from pathlib import Path
import json,collections,math
d=Path(__file__).resolve().parent;result={}
for device in ['desktop','mobile']:
 data=json.loads((d/f'{device}.json').read_text());assert data['completed'] and not data['errors']
 prior=json.loads((d/'prior-frame.json').read_text())[device]
 for name,f in data['frames'].items():
  assert all(b['actual']==b['counted'] for b in f['batches'])
  total=sum(b['actual'] for b in f['batches'])
  if name=='overview':assert total==prior['groupTotals']['structures'][0] and f['view']==prior['view'] and f['projection']==prior['projection']
  extents={}; limits=set(); owners=collections.Counter();types=collections.Counter();safe=0;miss=0;unmapped=0
  for b,i,id,kind,start,count,n,near,diam,x,y,candidates,on,limit in f['rows']:
   assert id and n==int(n);owners[id]+=int(n);types[kind]+=int(n)
   if on:limits.add(limit)
   if diam is not None:
    w,h=f['buffer'];proj=f['projection']; rad=diam*near/(h*proj[5]);depth=near+rad
    def tangent(ndc,scale,offset):
     axis=(ndc+offset)*depth/scale; delta=rad*math.sqrt(axis*axis+depth*depth-rad*rad); denom=depth*depth-rad*rad
     return [scale*(axis*depth+sign*delta)/denom-offset for sign in [-1,1]]
    left,right=tangent(x,proj[0],proj[8]);bottom,top=tangent(y,proj[5],proj[9])
    extents.setdefault(id,[]).append([(left+1)*w/2,(1-top)*h/2,(right+1)*w/2,(1-bottom)*h/2])
   if not candidates:continue
   smaller=[alt for variant,alt,pixels in candidates if on and pixels is not None and pixels<=limit and alt<n]
   if smaller:safe+=int(n-min(smaller));miss+=1
  result[f'{device}/{name}']=dict(triangles=total,registryIDs=len(owners),selectedRanges=len(f['rows']),variants=types,eligibleFurtherReductionTriangles=safe,eligibleRanges=miss,largest=owners.most_common(8),activePixelLimits=sorted(limits),largestOwnerSphereEnvelopePx={id:[round(fn(v[j] for v in extents[id]),2) for j,fn in enumerate([min,min,max,max])] for id,n in owners.most_common(8) if id in extents},buffer=f['buffer'],worldCamera=f['view'])
(d/'summary.json').write_text(json.dumps(result,indent=2)+'\n')
