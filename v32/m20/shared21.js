// V21 • 共用场景。尺寸单位为米，地图上方为 -Z。
const V21={bins:[13,9,5,1],bx:99.6,drop:-10,detail:[],cool:-10}
// Campus survey (metres). +X east, -Z north. Buildings are anchored at the
// centre of the ground floor; angle is in quarter-turns, H is the floor pitch.
// Derive the link, door planes and landings here before constructing meshes.
const campusLayout=(()=>{
 const q={name:'启凤楼',x:0,z:-92,w:87,d:16,n:6,base:1.068,H:3.29,stairs:3.82,mid:3.8,kind:'school',portal:2.88,opening:.82}
 const z={name:'致远楼',x:69,z:q.z-15,w:45,d:16,n:6,H:3.26,stairs:3.45,mid:2.75,kind:'school',portal:1.72,opening:1.24}
 const gym={name:'体育馆',x:-79,z:-70,w:33,d:46,n:2,base:.091,H:4.16,kind:'gym',portal:1.23,opening:2.76}
 const dorm={w:41.8,n:5,base:.52,H:3.16,stairs:3.03,mid:1.35,kind:'dorm',angle:-1}
 const buildings={
  q,z,gym,
  f3:{...dorm,name:'洲慎居',x:103,z:-57.92,d:13.2},
  m:{...dorm,name:'思齐楼',x:103,w:38.2,d:13.2},
  f2:{...dorm,name:'惠然堂',x:60.6,z:-59.75,d:13.4,n:4},
  f1:{...dorm,name:'静姝阁',x:-74.6,z:-105.2,d:12.8,n:4,angle:0},
  staff:{name:'教师食堂',x:78.74,z:-70.8,w:7.8,d:19.8,n:1,base:.12,H:3.94,angle:1,kind:'staff',opening:1.1},
  store:{name:'一中小卖部',x:0,z:-122,w:24,d:10,n:1,base:.087,H:4.113,kind:'store',portal:1.496,opening:.976}
 }
 // A continuous east range. Preserve the south end and the 5x2 bays on both sides.
 const {m:male,f3}=buildings
 male.x=f3.x;male.z=f3.z-(f3.w+male.w)/2
 // Keep the two second floors level. Overlapping XZ footprints have different
 // heights: collision uses the last supported level, never the jumping camera.
 const y=q.base+q.H
 z.base=y-z.H
 const left=q.x+q.w/2,right=z.x-z.w/2
 const bridge={x:(left+right)/2,z:q.z,y,w:right-left,front:1.35,rear:q.z-z.z+1.35,exit:z.z,
  minY:2.55,maxY:5.89,sideOverlap:.34,sideInset:.28,sideDepth:1.049,
  rearOverlap:.276,frontOverlap:.27,rearInset:.244,frontInset:.292}
 const storage={x:bridge.x,z:bridge.z-1.505,base:.04,w:bridge.w-.01,d:1.68,h:y-.318,
  west:.195,east:.185,north:.205,south:.265}
 const sideSteps={z:q.z,halfSpan:q.w/2,count:7,rise:.14857,tread:.291,w:2.796,
  pivot:.216,first:.212,edge:.07,inside:.37,outer:.347,lip:.008,
  doorEnd:.404,doorClear:.49,railEnd:1.918,railClear:1.137}
 const northDoor={x:gym.x,z:gym.z-gym.d/2,clearHalf:1.166,depthHalf:.68}
 const gymFront={x:gym.x,z:gym.z+gym.d/2+5.55,slope:.335,angle:.323,
  rise:.141,landing:1.805,tread:.39,wide:11.85,count:3,
  ground:.028,threshold:.813,insideTread:.376,insideRise:.12,returnHalf:3.867,returnDepth:1.928,
  doorway:.982,frontGap:.58,backGap:.331,post:16.481,
  apron:[-16.49,16.51,-5.55,7.65],hall:[-15.39,16.46,-5.38,6.65],
  outline:[[-16.5,-6.21],[16.51,-6.21],[16.51,-4.69],[-15.5,6.02],[-15.52,2.57],[-16.5,2.57]],
  lobbyWest:-15.05,lobbyEast:16.11,wallFront:.619,wallBack:.36,
  wallClear:.972,axisX:.9486,axisZ:.3174}
 // Local coordinates in the first-year residence. Furniture setbacks below
 // include the clearance around a walking student, not just the visible mesh.
 const duty={start:1.3,pitch:4.14,count:4,entryHalf:1.11,entryInset:.14,
  aisle:1.035,endPass:1.3,endInset:.27,roomInset:.279,frameHalf:.589,doorInset:.216,doorDepth:1.532,
  deskZ:5.374,rowPitch:.891,stackHalf:1.597,oneRowInset:.594,twoRowInset:.535,
  table:{x:-2.011,z:3.816,w:.866,d:2.14,west:.96,near:.166,far:.251},
  cabinet:{x:-4.821,z:4.62,w:.598,d:1.873,east:.279,near:.2665,far:.2225}}
 const arches={x:13.71,z:-52.895,halfDepth:4.865,w:2.716,base:.048,rise:.923,
  segments:28,railInset:.089,clearInset:.251,overlap:.051}
 const stands={start:15.35,pitch:10.55,count:4,eastCount:3,center:4.18,w:8.349,depth:3.63,
  z:-45.325,base:.038,rise:.145,tread:.36,steps:5,blockedDepth:.308,
  opening:1.881,sideInset:.2645,edgeInset:.041,tail:.011}
 // The blue stairwell is on 惠然堂's west-facing side. Its flight is
 // aligned with the same world axes used by the adjacent forecourt.
 const blue=buildings.f2
 const west={offset:1.63,extension:.339,steps:4,tread:.33,rise:.123,half:1.26,
  postZ:1.27,postRun:2.543,postHalfX:.364,postHalfZ:.366}
 west.origin=blue.x+blue.d/2+west.extension
 west.z=blue.z-blue.w/2+west.offset
 west.depth=west.steps*west.tread+.05
 west.x=west.origin+(west.steps-1)*west.tread+.001
 west.postX=west.origin+west.postRun-.001
 const zhiyuanSteps={ground:.028,count:8,tread:.32,frontHalf:3.93,backHalf:2.72,
  frontLanding:2.38,backLanding:.79,postX:3.635,postDepth:1.968,postClear:.55,postReach:.51,
  bell:{x:52.46,z:-85.04,base:.055,r:.964},
  west}
 const stairs={landing:1.394,maxRun:3.658,gymCount:13,count:10,
  gym:{x:13.21,w:3.72,start:-20.91,depth:5.52}}
 // Compute world boundaries once. Round derived distances to micrometres so
 // exact sill/step coordinates keep their inclusive or exclusive edge.
 const m=v=>Math.round(v*1e6)/1e6
 const b=bridge,w=storage,s=sideSteps,g=gymFront,a=stands,d=duty,t=d.table,c=d.cabinet
 const bounds={
  bridge:{left:m(left-b.sideOverlap),right:m(right+b.sideOverlap),
   insideL:m(left+b.sideInset),insideR:m(right-b.sideInset),
   back:m(b.z-b.rear-b.rearOverlap),front:m(b.z+b.front+b.frontOverlap),
   insideBack:m(b.z-b.rear+b.rearInset),insideFront:m(b.z+b.front-b.frontInset)},
  storage:{left:m(w.x-w.w/2-w.west),right:m(w.x+w.w/2+w.east),back:m(w.z-w.d-w.north),front:m(w.z+w.south)},
  side:{start:m(s.halfSpan-s.inside),end:m(s.halfSpan+s.tread*(s.count-1)+s.outer),
   half:m(s.w/2+s.lip),door:m(s.halfSpan+s.doorEnd),rail:m(s.halfSpan+s.railEnd),edge:m(s.halfSpan+s.edge)},
  apron:g.apron.map((v,i)=>m(v+(i<2?g.x:g.z))),
  hall:g.hall.map((v,i)=>m(v+(i<2?g.x:g.z))),
  arch:{back:m(arches.z-arches.halfDepth),front:m(arches.z+arches.halfDepth),
   half:m(arches.w/2+arches.overlap),clear:m(arches.w/2-arches.clearInset)},
  stands:{end:m(a.start+(a.count-1)*a.pitch+a.w+a.tail),back:m(a.z-a.depth/2),front:m(a.z+a.depth/2),
   edge:m(a.w-a.edgeInset),clear:m(a.w/2-a.sideInset)},
  duty:{entry:m(d.entryHalf-d.entryInset),end:m(d.start+d.pitch*d.count+d.endInset),
   room:m(d.pitch/2-d.roomInset),door:m(d.frameHalf-d.doorInset),
   table:m(t.x-t.w/2-t.west),tableNear:m(t.z-t.d/2-t.near),tableFar:m(t.z+t.d/2+t.far),
   cabinet:m(c.x+c.w/2+c.east),cabNear:m(c.z-c.d/2-c.near),cabFar:m(c.z+c.d/2+c.far),
   oneRow:m(d.deskZ-d.oneRowInset),twoRows:m(d.deskZ-d.rowPitch-d.twoRowInset)}
 }
 return {bounds,buildings,stairs,bridge,storage,sideSteps,northDoor,gymFront,duty,arches,stands,zhiyuanSteps}
})()

function screen21(o,x,z,H,ivory){
 const y=1.377,b=.746,r=.583,v=[],side=Math.sqrt(3)
 const frame=[[b,0],[b,b],[-b,b],[-b,0],[-b,-b],[b,-b],[b,0]]
 const pt=(i,k)=>[r*cos(i*pi/3),r*sin(i*pi/3),k]
 function quad(A,B,C,D){v.push(...A,...B,...C,...C,...D,...A)}
 for(let i=0;i<6;i++){
  quad(pt(i,-.15),pt(i,.15),pt(i+1,.15),pt(i+1,-.15))
  const a=(i+.5)*pi/3
  for(const sign of wings5){
   const k=sign*.15
   quad(pt(i,k),[...frame[i],k],[...frame[i+1],k],pt(i+1,k))
   for(const [R,w,c,d] of [[.659,.135,0x57534d,.01],[.586,.025,0x302e2c,.032],[.733,.015,0x777169,.028]]){
    box(x+R*.866*cos(a),y+R*.866*sin(a),z+k+sign*d,R+.008,w,.042,c,0,0,a+pi*.5)
   }
  }
 }
 let geo=new T.BufferGeometry()
 geo.addAttribute('position',new T.Float32BufferAttribute(v,3));geo.computeVertexNormals()
 const mesh=new T.Mesh(geo,new T.MeshLambertMaterial({color:ivory,side:T.DoubleSide}))
 mesh.name='魁星楼 · 六方透景漏窗';mesh.position.set(x,y,z);mesh.castShadow=mesh.receiveShadow=true;o.add(mesh)
 box(x,(y-b)/2,z,b*2,y-b,.30,ivory)
 box(x,(H+y+b)/2,z,b*2,H-y-b,.30,ivory)
 // 三组斜交棂条，中部留空，前后错榫。
 for(let i=0;i<3;i++)for(let j of [-2,-1,1,2]){
  const a=i*pi/3,h=.172*j,L=r-Math.abs(h)/side+.009
  box(x-sin(a)*h,y+cos(a)*h,z+(i-1)*.022,2*L,.037,.045,0x48403a,0,0,a)
  box(x-sin(a)*(h+.013),y+cos(a)*(h+.013),z+.035+(i-1)*.022,2*L,.006,.006,0x8c8271,0,0,a)
 }
}

const planters212=[[107.53,-27.82,4.5],[109.02,-23.5,5.12],[107.53,-19.18,4.48]]
function planters21(){
 for(const [x,z,h] of planters212){
  wall(x,z,2.42,2.24,.59)
  wall(x,z,.29,.29)
  cyl(x,.27,z,1.327,1.327,.49,0x44362b,6)
  for(let i=0;i<6;i++){
   let a=i*pi/3
   for(let j=0;j<6;j++){
    let bench=j===5,r=bench?1.01:1.161
    box(x+r*sin(a),.121+j*.088,z+r*cos(a),bench?1.175:1.38,bench?.073:.079,bench?.374:.094,[0x704235,0x67392b,0x714136,0x62392d][(j+i)%4],a)
    if(bench)for(let t of [-1,0,1]){
     const d=1.009+t*.117
     box(x+d*sin(a),.601,z+d*cos(a),1.158*d,.017,.112,t?0x754535:0x86523d,a)
    }
   }
  }
  tree(x,z,h,'elm')
 }
}

function bins21(){
 for(let z of V21.bins){
  let x=V21.bx
  wall(x,z,3.23,1.92)
  const g=group5(campus,x,0,z,pi*.5)
  batch5(g,()=>{
   const x=0,z=0
  box(x,.988,z,1.83,1.521,3.157,0xe8e8e2)
  box(x,.291,z,1.905,.144,3.234,0x989f9c)
  box(x,1.77,z,1.995,.111,3.319,0xf8f7ee)
  for(const s of wings5){
   box(x,1.874,z+s*.797,1.949,.124,1.56,0xf1f2ed,0,0,.03)
   box(x-.77,1.951,z+s*.797,.099,.062,.508,0x4d5151)
   box(x,1.19,z+s*1.617,.85,.157,.106,0x74797a)
   for(const t of wings5){
    box(x+t*.734,.175,z+s*1.32,.27,.28,.188,0x363635)
    box(x+t*.924,1.47,z+s*1.283,.03,.092,.384,0xe19842)
   }
   for(let i=-5;i<=5;i++)box(x+s*.925,1.006,z+.25*i,.054,1.151,.066,0xf7f6f0)
  }
  },true)
 }
}
function station21(){
 const X=102,Z=-33.6
 function solid(x,z,w,d){box(x,1.622,z,w,3.244,d,0xe1dfd6);box(x,.353,z,w+.018,.7,d+.018,0x808884);wall(x,z,w,d)}
 for(const s of wings5){
  solid(X,Z+s*1.96,8.85,.16);solid(97.666,Z+s*1.592,.182,.88)
  box(97.515,1.325,Z+s*1.524,.143,2.588,.752,0x435756)
  for(let i=0;i<16;i++)box(97.426,.154+i*.152,Z+s*1.524,.05,.126,.692,0x7c918c)
  box(97.621,1.32,Z+s*1.132,.274,2.64,.072,0x303e3a)
  box(102,3.169,Z+s*.817,4.68,.036,.125,0xfffff0)
  for(let j=0;j<5;j++)box(102,1.05+.4*j,Z+s*1.87,8.5,.012,.01,0xc9c7ba)
 }
 solid(106.335,Z,.18,4.08)
 box(X,.03,Z,8.81,.058,4.071,0x878985)
 box(X,3.337,Z,9.37,.239,4.56,0x4e5658)
 for(let i=-15;i<=15;i++)box(X+.3*i,3.472,Z,.046,.066,4.54,0x687074)
 box(97.571,2.955,Z,.299,.69,4.074,0x2c5047)
 sign(97.395,2.957,Z,2.37,.442,'垃圾站','#f0ebdc',null,-pi/2)
 for(let i=0;i<5;i++)box(97.63,2.578-.061*i,Z,.122,.057,2.22,0xb5bbb7)
 box(105.1,.6,Z,1.889,1.12,2.953,0x5a7870);wall(105.1,Z,1.925,3)
 box(105.1,1.172,Z,1.821,.041,2.858,0x222f32)
 for(const s of wings5){
  box(105.1,1.194,Z+s*1.45,2,.103,.087,0xc9d0ca)
  box(105.1+s*.932,1.194,Z,.083,.103,2.92,0xc9d0ca)
  for(let j=0;j<3;j++)box(104.146,.612,Z+s*(.24+j*.471),.046,.864,.085,0x76958d)
 }
 box(106.159,1.961,Z,.086,.71,2.814,0x314f4b)
 sign(106.108,1.961,Z,2.307,.473,'生活垃圾投放口','#ffffff',null,-pi/2)
 V21.sack=group5(campus,104,2,Z)
 batch5(V21.sack,()=>{
  ball(0,0,0,.249,.286,.253,0x3a444b,1)
  cyl(0,.233,0,.039,.149,.189,0x313b46,9);cyl(0,.342,0,.115,.032,.101,0x27333d,8)
  cyl(0,.291,0,.056,.056,.033,0xf9d780,9)
 },true)
 V21.sack.visible=false
}
function toss21(target=null){
 V21.binTarget=target
 V21.drop=clock
}
// Resource owners renew their leases only while in use. The game clock freezes when
// paused. Sweep in frame21, never in the middle of a shadow, reflection or photo pass.
const campusResources=window.campusResources=(()=>{
 const leases=new Map(),targets=new Set(),canvases=new Map()
 let released=0
 function tier(){return window.FCStart20?.safe?'safe':mobile?'mobile':'desktop'}
 function scale(key,w,h){
  // Canvas clients update these surfaces in their original pixel coordinates.
  const kind=tier(),size=Math.max(w,h)
  if(kind==='desktop'||/^(?:hundred|penCard20|键盘备忘20|desktop20)/.test(key))return 1
  const safe=kind==='safe'
  if(!safe&&/^(?:tx|stone21-|stairPanel21|noSmoking21|classPoster20|桃花21)/.test(key)&&!/白桦木纹|班级风采|课程表|黑板/.test(key)&&size>=256)
   return Math.min(320/size,Math.min(w,h)<140?.438:.375)
  // Timetables are promoted on entering the room. Keep 67 distant copies small.
  if(/^班级课程表20/.test(key))return .25
  if(/^(?:班级风采26-|花园碎瓣26)/.test(key))return safe?.5:1
  if(/^placard-/.test(key))return safe?.25:.5
  if(/^(?:六角地砖23|tx-白桦木纹211)/.test(key))return Math.min(1,(safe?256:512)/size)
  if(/^(?:惜时圆梦22|勤学23|核心价值观23|誓言红绸22|状元风采23|绿色菱形网23)/.test(key))
   return Math.min(safe?.25:1,(safe?512:1024)/size)
  if(!safe&&/^(?:tx|桃花21|stone21-|stairPanel21|noSmoking21|smart|classPoster20)/.test(key))
   return Math.min(512/size,/^(?:tx|smart)/.test(key)?.5:1)
  const small=/^(?:classPrint20|classStrip20|tile|洁净瓷砖|dados19|云灰大理石|porcelain|七层)/.test(key)
  return size>=512?Math.min(1024/size,small||safe?.25:.5):size>=256?.5:1
 }
 function noteCanvas(key,w,h,page){
  canvases.set(key,[w*h,page.width*page.height])
 }
 function timetable(key,tex,draw){
  if(tier()==='desktop'||touch(tex))return
  const base=tex.image,side=tier()==='safe'?256:512
  const page=document.createElement('canvas')
  page.width=side;page.height=side
  const ctx=page.getContext('2d')
  if(!ctx)return
  ctx.scale(side/512,side/512)
  draw(ctx,512,512)
  tex.image=page;tex.needsUpdate=true
  noteCanvas(key+'#near',0,0,page)
  keep(tex,'table',()=>{
   tex.dispose();tex.image=base;tex.needsUpdate=true
   canvases.delete(key+'#near')
  })
 }
 function target(w,h,options){
  const rt=new T.WebGLRenderTarget(w,h,options)
  targets.add(rt)
  rt.addEventListener('dispose',()=>targets.delete(rt))
  return rt
 }
 function keep(owner,kind,dispose){
  leases.set(owner,{kind,dispose,last:clock})
 }
 function touch(owner){
  const record=leases.get(owner)
  if(!record)return false
  record.last=clock
  return true
 }
 function release(owner){
  const record=leases.get(owner)
  if(!record||renderer.getRenderTarget?.()===owner)return
  leases.delete(owner)
  record.dispose()
  released++
 }
 function sweep(){
  const ttl=tier()==='safe'?3:mobile?6:12
  for(const [owner,record] of leases)if(clock-record.last>=ttl)release(owner)
 }
 // Only lotus21 / peach21 own all their merged geometry and patch materials.
 // Never recursively dispose a classroom or another prefab using shared resources.
 function block(tile){
  const root=tile.mesh
  keep(tile,'block',()=>{
   root.parent?.remove(root)
   const owned=new Set(),flowers=material5.get('桃花21')
   root.traverse(o=>{
    if(o===V21.petals)V21.petals=null
    for(const item of [o.geometry,o.material,o.customDepthMaterial])if(item)owned.add(item)
    if(flowers&&o.material?.map===flowers.map){
     owned.add(flowers);owned.add(flowers.map)
     material5.delete('桃花21');canvases.delete('桃花21')
    }
   })
   for(const item of owned)item.dispose()
   tile.mesh=null
   renderer.shadowMap.needsUpdate=true
  })
 }
 function stats(){
  let sourceBytes=0,canvasBytes=0,targetBytes=0,blocks=0,boards=0
  for(const [source,actual] of canvases.values()){sourceBytes+=source*4;canvasBytes+=actual*4}
  for(const rt of targets)targetBytes+=rt.width*rt.height*(rt.depthBuffer?8:4)
  for(const record of leases.values()){
   if(record.kind==='block')blocks++
   if(record.kind==='board')boards++
  }
  const info=renderer.info
  return {tier:tier(),canvases:canvases.size,sourceBytes,canvasBytes,targets:targets.size,targetBytes,
   blocks,boards,released,textures:info?.memory?.textures??0,geometries:info?.memory?.geometries??0,programs:info?.programs?.length??0}
 }
 return {scale,noteCanvas,timetable,target,keep,touch,release,sweep,block,stats}
})()

function frame21(){
 animate211()
 const u=(clock-V21.drop)/.975,a=V21.sack
 if(a){
  a.visible=u>=0&&u<1
  if(a.visible){
   a.position.set(103.43+1.56*u,1.34+3.19*u-3.62*u*u,-33.6+.05*sin(6*u))
   if(V21.binTarget){
    const t=V21.binTarget
    a.position.set(t.x+(V21.bx-t.x)*u,1.18+.77*u+3.8*u*(1-u),t.z+(t.Z-t.z)*u)
   }
   a.rotation.z=-u*1.75;a.scale.setScalar(clamp((1-u)*6,.01,1))
  }
 }
 if(clock<V21.cool)return
 V21.cool=clock+.18
 for(let tile of V21.detail){
  const [x,z,r,fn]=tile
  const near=(!tile.season||!wintertime)&&Math.hypot(p.x-x,p.z-z)<r+(tile.mesh?.visible?6:0)
  if(near&&!tile.mesh){
   tile.mesh=group5(campus)
   fn(tile.mesh)
   campusResources.block(tile)
   tile.mesh.updateMatrixWorld(true)
   renderer.shadowMap.needsUpdate=true
  }
  if(near)campusResources.touch(tile)
  if(tile.mesh)tile.mesh.visible=near
 }
 campusResources.sweep()
 if(V21.petals)V21.petals.visible=!wintertime
 if(window.FCStart20)detailMobile21()
}
function contact21(x,z,w,d,y=.052){
 const mat=tex5('contact21',128,128,(a,W,H)=>{
  const fill=a.createRadialGradient(64,64,19,64,64,64)
  fill.addColorStop(0,'rgba(26,19,23,.52)');fill.addColorStop(.63,'rgba(31,28,22,.30)');fill.addColorStop(1,'rgba(24,20,21,0)')
  a.fillStyle=fill;a.fillRect(0,0,W,H)
 },true)
 face5(campus,x,y,z,w,d,mat,0,-pi/2)
}
function build21(){
 for(const z of V21.bins)contact21(V21.bx,z,5.14,3.49)
 for(const [x,z] of planters212)contact21(x,z,4.08,3.79)
 contact21(87.84,-57.59,2.84,2.86)
 contact21(104.77,-33.6,4.16,4.35,.069)

 wall(87.84,-57.59,.55,.55)
 const lot=[-32,-58.45,36,lotus21];lot.season=true
 V21.detail.push(lot,[87.84,-57.59,61,peach21])
}


// Geometry shared between the two renderers. Indexed patches keep the detail pass to a few draws.
function patch21(parent,name,material){
 const xyz=[],rgb=[],indices=[],uv=[]
 function vertex(x,y,z,color,t=1,u=0,v=0){
  xyz.push(x,y,z);uv.push(u,v)
  rgb.push(((color>>16)&255)*t/255,((color>>8)&255)*t/255,(color&255)*t/255)
 }
 function plane(cols,rows,point){
  const start=xyz.length/3
  for(let j=0;j<=rows;j++)for(let i=0;i<=cols;i++){
   point(i/cols,j/rows,i,j,vertex)
   if(j&&i){
    let n=start+j*(cols+1)+i
    indices.push(n-cols-2,n-cols-1,n,n-cols-2,n,n-1)
   }
  }
 }
 function end(){
  const geo=new T.BufferGeometry()
  for(let [key,arr,size] of [['position',xyz,3],['color',rgb,3],['uv',uv,2]])geo.addAttribute(key,new T.Float32BufferAttribute(arr,size))
  geo.setIndex(indices);geo.computeVertexNormals();geo.computeBoundingSphere()
  const mat=material||new T.MeshLambertMaterial({side:T.DoubleSide,vertexColors:T.VertexColors})
  const m=new T.Mesh(geo,mat);m.name=name;parent.add(m);m.receiveShadow=!material
  return m
 }
 return {plane,end}
}
function peach21(root){
 root.name='球台旁 · 桃花'
 const rnd=seeded4(14367),safe=!!window.FCStart20?.safe
 const tpl=tex5('桃花21',256,256,(g,w,h)=>{
  const r=seeded4(16)
  for(let j=0;j<7;j++){
   let a=j*2.4,k=j?64+r()*22:0
   g.save();g.translate(128+k*cos(a),128+k*sin(a));g.rotate(r()*5)
   const size=.63+r()*.44;g.scale(size,size)
   const c=g.createRadialGradient(0,0,2,0,0,43)
   c.addColorStop(0,'#ce4f72');c.addColorStop(.42,'#f9b7c5');c.addColorStop(1,'#fff9f3')
   g.fillStyle=c
   for(let i=0;i<5;i++){
    g.rotate(tau/5);g.beginPath();g.moveTo(0,0)
    g.bezierCurveTo(-34,-21,-14,-46,0,-37)
    g.bezierCurveTo(15,-46,29,-22,0,0);g.fill()
   }
   for(let i=0;i<14;i++){
    g.rotate(tau/14)
    g.fillStyle='#fcdb80';g.fillRect(-1,-15,2.9,3.1)
    g.fillStyle='#c25153';g.fillRect(-.7,-12,1.4,9)
   }
   g.restore()
  }
 },true)
 const blossom=patch21(root,'桃花 · 花蕊与粉白花瓣',new T.MeshBasicMaterial({map:tpl.map,side:T.DoubleSide,vertexColors:T.VertexColors,alphaTest:.36}))
 const trunk=patch21(root,'桃树 · 老干与新枝')
 function knot(x,y,z,scale){
  let a=tau*rnd(),b=rnd()*2-1,c=Math.sqrt(1-b*b)
  const light=.936+.16*rnd()
  blossom.plane(1,1,(u,v,i,j,out)=>{
   const t=(u-.5)*scale,l=(v-.5)*scale
   out(x+t*cos(a)+l*sin(a)*b,y+l*c,z-t*sin(a)+l*cos(a)*b,0xfffcfa,light,u,v)
  })
 }
 function limb(x,y,z,a,e,len,width,depth){
  let ex=x,ey=y,ez=z
  for(let k=0;k<3;k++){
   let t=a+(rnd()-.5)*.43,h=e+(rnd()-.5)*.35
   let X=ex+cos(t)*cos(h)*len/3,Y=ey+sin(h)*len/3,Z=ez+sin(t)*cos(h)*len/3
   const dx=cos(t),dz=sin(t)
   trunk.plane(depth>1?8:4,1,(u,v,i,j,out)=>{
    let R=width*(1-(k+v)*.152)*(1+.062*sin(17*u))
    out(ex+(X-ex)*v-R*sin(tau*u)*dz-R*cos(tau*u)*dx*sin(h),ey+(Y-ey)*v+R*cos(tau*u)*cos(h),
      ez+(Z-ez)*v+R*sin(tau*u)*dx-R*cos(tau*u)*dz*sin(h),depth>1?0x55443d:0x6a4344,.86+.17*sin(19*u))
   })
   if(depth<=1){
    const n=(safe?1:3)+(depth?0:1)
    for(let j=0;j<n;j++){
     let q=rnd()
     knot(ex+(X-ex)*q+(rnd()-.5)*.16,ey+(Y-ey)*q+(rnd()-.5)*.132,ez+(Z-ez)*q+(rnd()-.5)*.16,.15+rnd()*.207)
    }
   }
   if(depth>0&&(k>0||depth===3||depth===2))limb(X,Y,Z,a+(k===2?-.7:.72)*(.65+rnd()),clamp(e+(rnd()-.39)*.85,-.32,1.4),len*(.528+.31*rnd()),width*(.44+.12*rnd()),depth-1)
   ex=X;ey=Y;ez=Z
  }
 }
 batch5(root,()=>{
  cyl(87.84,.879,-57.59,.198,.292,1.749,0x534139,10)
  for(let i=0;i<9;i++){
   let a=i*2.4
   rod5(87.84+.512*cos(a),.037,-57.59+.512*sin(a),87.84,.518,-57.59,.087,0x594c3e,7)
   let h=1.36+i*.039
   limb(87.84,h,-57.59,a,.338+rnd()*.82,2.17+rnd()*.731,.117,3)
  }
 },true)
 trunk.end().castShadow=true
 const crown=blossom.end()
 crown.customDepthMaterial=new T.MeshDepthMaterial({map:tpl.map,alphaTest:.4,depthPacking:T.RGBADepthPacking,side:T.DoubleSide})
 crown.castShadow=true;V21.petals=crown
}
function lotus21(root){
 const r=seeded4(2174),safe=!!window.FCStart20?.safe
 const leaves=patch21(root,'夏荷 · 盾状卷边立叶'),petals=patch21(root,'芙蕖 · 粉白重瓣与花苞')
 const stems=patch21(root,'荷塘 · 叶柄')
 function stem(x,z,y,w=.012){
  stems.plane(5,1,(u,v,i,j,out)=>out(x+w*cos(tau*u),.308+v*(y-.307),z+w*sin(tau*u),0x678143,.44+.59*v))
 }
 const count=safe?88:187
 for(let j=0;j<count+53;j++){
  const a=j*2.39996,t=Math.sqrt((j+.5)/count),pad=j>=count
  const x=-32+5.4*cos(a)*t+(r()-.5)*.49,z=-58.74+2.88*sin(a)*t+(r()-.5)*.37
  let y=pad?.347+r()*.034:.655+1.167*(1-t*t)+r()*.699,rad=pad?.108+.184*r():.392+r()*.298
  let tilt=pad?.024:.12+r()*.57,bend=pad?.017:.21+r()*.198
  const hue=[0x428660,0x518e67,0x67985a,0x397457,0x608751,0x447d64][j%6]
  if(!pad)stem(x,z,y)
  const sides=pad?16:safe?24:40
  leaves.plane(sides,pad?2:5,(u,v,i,k,out)=>{
   const angle=tau*u,g=angle+a
   const f=rad*v*(1+v*(.037*cos(7*angle)+.054*sin(4*g)))
   const ripple=(.082*sin(g*8)+.055*sin(angle*11))*v**3
   const Y=y+f*(bend*v+tilt*sin(angle-.68)+ripple)
   const level=(.7+.266*Math.min(1,y/1.36)+.126*v)*(i%2===0?1.072:.925)
   out(x+cos(g)*f,Y,z+sin(g)*f,k===0?0xbad997:hue,level)
  })
 }
 for(let j=0;j<(safe?8:19);j++){
  let a=2.4*j,t=Math.sqrt((j+.5)/19)
  const x=-32+4.96*cos(a)*t,z=-58.86+2.56*sin(a)*t
  const y=2.64-.69*t*t+.45*r(),bud=j%3!==0
  stem(x,z,y,.015)
  const n=bud?7:23
  for(let k=0;k<n;k++){
   const b=k*2.4,open=bud?.04:.279-.196*k/n,H=bud?.325:.124+.194*k/n
   petals.plane(4,5,(u,v,I,J,out)=>{
    let span=Math.pow(Math.max(0,sin(pi*v)),.71),w=(u-.5)*span*(bud?.144:.169)
    let R=.016+open*v+(bud?.073:.058)*span+.022*(2*u-1)**2
    out(x+cos(b)*R-sin(b)*w,y+v*H-.021*span*cos(pi*2*u),z+sin(b)*R+cos(b)*w,
     J<=1?0xffefd5:J===5?0xdb467c:J===4?0xf69cb8:0xffdbdf,.935+.05*sin(u*pi))
   })
  }
  if(!bud)petals.plane(13,2,(u,v,i,k,out)=>out(x+.059*v*cos(u*tau),y+.179-v*.032,z+.059*v*sin(u*tau),0xffc543))
 }
 batch5(root,()=>{
  for(let i=0;i<3;i++){
   const x=-35.24+i*.598,z=-51.52
   cyl(x,.697,z,.209,.152,.364,0x999a96,10);cyl(x,.858,z,.23,.221,.048,0xcacac4,12)
   cyl(x,.884,z,.191,.19,.019,0x463926,12)
   for(let j=0;j<9;j++){
    let a=2.4*j,X=x+.218*cos(a),Z=z+.217*sin(a),y=.983+r()*.441
    rod5(x,.854,z,X,y,Z,.007,0x658435,5)
    for(let k=0;k<4;k++){
     let ang=a+k*pi*.5
     leaves.plane(2,4,(u,v,I,J,out)=>{
      let w=.053*(2*u-1)*sin(pi*v)
      out(X+.183*v*cos(ang)-w*sin(ang),y+.089*sin(pi*v)-.048*v-.021*Math.abs(2*u-1),Z+.183*v*sin(ang)+w*cos(ang),k===1?0x9db850:0x649344)
     })
    }
   }
  }
 },true)
 stems.end();leaves.end();petals.end()
}


// Measured sRGB from the stair photo: shade #584f53, foreground #5b5459,
// steps #807876 to #8a8180. Don't bake the scene lighting a second time.
// Compact canvas pass reused on stairs and pavements. Finish is baked once,
// never a pile of scene decals. Density and contrast vary with the substrate.
function patina24(a,w,h,kind){
 const r=seeded4(2952+kind),rock=kind===0,hex=kind===1
 a.save();a.scale(w/512,h/512)
 for(let j=0;j<(rock?108:hex?36:56);j++){
  const x=512*r(),y=512*r(),size=rock?8+47*r():11+25*r()
  const warm=r()<.44,shade=warm?'218,198,168':'54,42,29'
  const g=a.createRadialGradient(x,y,0,x,y,size)
  g.addColorStop(0,'rgba('+shade+','+(rock?.092:.061)+')')
  g.addColorStop(1,'rgba('+shade+',0)')
  a.fillStyle=g;a.fillRect(x-size,y-size,size*2,size*2)
 }
 for(let j=0;j<(rock?6:hex?8:47);j++){
  a.save();a.translate(512*r(),512*r());a.rotate(tau*r())
  a.strokeStyle=rock?'#231e1957':hex?'#462b2157':'#37271724'
  a.lineWidth=rock?.77:.64
  a.beginPath();a.moveTo(0,0)
  let x=0,y=0
  for(let k=0;k<(rock?14:hex?7:4);k++){
   x+=r()*(rock?8:4);y+=(r()-.5)*(rock?11:hex?8:1)
   a.lineTo(x,y)
   if(rock&&k===6){a.lineTo(x+4,y+9);a.lineTo(x+11,y+13);a.moveTo(x,y)}
  }
  a.stroke();a.restore()
 }
 a.restore()
}
function granite21(o,x,y,z,w,d,step=0,vertical=false,k=0){
 const mat=tex5('stone21-'+step,512,512,(g,W,H)=>{
  const r=seeded4(228+step),canvas=g.canvas,n=canvas.width,m=canvas.height
  const rows=g.createImageData(n,m),data=rows.data,noise=noise4(128,r)
  const rgb=[[161,154,146],[173,166,158],[141,134,129]][step]
  for(let i=0;i<n;i++)for(let j=0;j<m;j++){
   const u=i/n,v=j/m,a=u*4,b=v*4,ix=4*(i+j*n)
   const vein=noise(5*a,5*b)+.356*noise(23*a,23*b)
   const grout=step?0:(a%1<.01||b%1<.01)?-19:(a%1<.021||b%1<.021)?8:0
   const t=grout+6*vein+12*noise(41*a,41*b)+(r()-.5)*41+(r()<.02?r()*76-38:0)+4*sin(2*pi*(a+b))
   for(let k=0;k<3;k++)data[ix+k]=rgb[k]+t
   data[ix+3]=255
  }
  g.putImageData(rows,0,0)
  patina24(g,n,m,2)
 })
 mat.stone27=true;mat.map.wrapS=mat.map.wrapT=T.RepeatWrapping;mat.map.anisotropy=4
 const geo=new T.PlaneBufferGeometry(w,d),uv=geo.attributes.uv
 for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getX(i)*w/2.42,uv.getY(i)*d/2.42+k*.172)
 const m=new T.Mesh(geo,mat);m.position.set(x,y,z);m.rotation.x=vertical?0:-pi/2
 o.add(m)
}
// Window, stone dado, and tubular rails belong to the shared flight. The floor emblem is per landing.
function landingWindow22(g,sw,mid,depth,steel){
 const w=sw*.5,Z=-depth+.16,frame=0xe9e5d9
 box(0,mid*.5+.16,Z-.088,sw,mid+.32,.14,0xd3c5af)
 box(0,mid+.077,Z,sw,.154,.07,0x171717)
 box(0,mid+.26,Z,sw,.203,.042,0xcdbfa9)
 const ww=sw*.557,cx=-sw*.072
 const sun=tex5('楼梯落地窗22',1024,384,(a,W,H)=>{
  let r=seeded4(110),gr=a.createLinearGradient(0,0,0,H)
  gr.addColorStop(0,'#f9fcfb');gr.addColorStop(.7,'#d9edf5');gr.addColorStop(1,'#bdd6dc')
  a.fillStyle=gr;a.fillRect(0,0,W,H)
  a.strokeStyle='#7d847a';a.lineWidth=18;a.beginPath();a.moveTo(0,402);a.quadraticCurveTo(366,126,845,-45);a.stroke()
  for(let j=0;j<9;j++){
   const u=r()*W,v=j<6?r()*74:265+r()*162
   for(let k=0;k<45;k++){
    a.save();a.translate(u+(r()-.5)*202,v+(r()-.5)*145);a.rotate(r()*pi)
    a.fillStyle=['#a9c45cb9','#d2e989bd','#75904693','#e7f5b7c4'][k%4]
    a.beginPath();a.ellipse(0,0,5+r()*14,3+r()*5,0,0,tau);a.fill();a.restore()
   }
  }
  a.fillStyle='#ffffff32';a.fillRect(0,0,W,H)
  for(let k=0;k<20;k++){a.fillStyle='#ffffff22';a.fillRect(r()*W,0,r()*10,H)}
 })
 face5(g,cx,mid+.761,Z+.013,ww,.86,sun)
 for(let side of wings5){
  let edge=cx+side*ww/2
  box((side*w+edge)/2,mid+.763,Z-.045,w-side*edge,.88,.132,0xd3c6b3)
  box(edge,mid+.765,Z+.032,.045,.89,.087,frame)
  box(cx,mid+.767+side*.424,Z+.042,ww+.082,.043,.11,frame)
  box(side*(w-.168),mid+.005,-(depth+3.64)/2,.165,.012,depth-3.64,0x252423)
 }
 box(cx-ww*.212,mid+.756,Z+.05,.047,.852,.096,frame)
 box(cx,mid+.354,Z+.066,ww+.155,.037,.162,0xe5dfce)
 box(0,mid+1.648,Z-.013,sw,.931,.126,0xd8c9b3)
 box(0,mid+2.599,Z-.037,sw,.976,.118,0xf9f6ef)
 box(0,mid+2.141,Z+.046,sw,.043,.03,0x887769)
 for(let k=-3;k<=3;k++)box(k*sw/7,mid+1.66,Z+.051,.004,.856,.006,0xaca08e)
 const length=w-.174
 for(let h of [.493,.889,1.034]){
  const R=h>1?.029:.014
  steel.plane(12,1,(u,v,i,j,out)=>out((v*2-1)*length,mid+h+R*cos(tau*u),Z+.168+R*sin(tau*u),0xffffff))
 }
 for(let k=-10;k<=10;k++){
  const post=k%5===0,r=post?.021:.009
  steel.plane(8,1,(u,v,i,j,out)=>out(length*k/10+r*sin(u*tau),mid+(post?.25+.783*v:.492+.403*v),Z+.168+r*cos(u*tau),0xffffff))
  if(post)cyl(length*k/10,mid+.272,Z+.17,.039,.047,.047,0xcdd0cd,10)
 }
 box(0,mid+.01,-depth+.183,sw-.229,.011,.178,0x171819)
 steel.end()
}
function stairMotto22(parent,sw,mid,depth,floor){
 const ink='#26202b',gold='#e7af47',K='"STKaiti","Kaiti SC","Songti SC","KaiTi",serif'
 const panel=tex5('惜时圆梦22',2048,768,(a,W,H)=>{
  a.shadowColor='#47302670';a.shadowOffsetX=3;a.shadowOffsetY=5;a.shadowBlur=4
  function ring(x,y,r,line,c){
   a.strokeStyle=c;a.lineWidth=line;a.beginPath();a.arc(x,y,r,0,tau);a.stroke()
  }
  ring(469,322,173,40,ink)
  for(let i=0;i<2;i++){
   let x=197+i*232,y=307+i*77
   a.save();a.translate(x,y);a.rotate(pi/4)
   for(let [b,c] of [[125,'#b7adb1'],[116,ink],[103,'#5d4944']]){
    a.fillStyle=c;a.fillRect(-b,-b,b*2,b*2)
   }
   a.restore();ink5(a,'惜时'[i],x,y,149,gold,179,K,900)
  }
  for(let j=0;j<2;j++){
   const t=j?'此刻学习你将圆梦':'此刻打盹你将做梦'
   for(let i=0;i<8;i++)ink5(a,t[i],747+i*133+(i>=4?67:0)+j*103,191+j*164,118,ink,128,K,900)
  }
  a.shadowBlur=0;a.shadowOffsetY=0;a.shadowOffsetX=0
  for(let j=0;j<4;j++)ring(265+j*69,71,19,20,gold)
  a.fillStyle=ink;a.fillRect(522,65,414,17);a.fillRect(78,622,529,21)
  a.fillRect(690,580,1030,20);a.fillRect(621,618,1106,75)
  for(let k=0;k<15;k++){
   let x=635+72*k
   a.strokeStyle=gold;a.lineWidth=6;a.strokeRect(x,636,56,39)
   a.beginPath();a.moveTo(x+33,675);a.lineTo(x+33,652);a.lineTo(x+17,652);a.lineTo(x+17,662);a.stroke()
  }
  for(let j=0;j<3;j++)ring(1810+j*56,651-j%2*22,32,7,ink)
 },true)
 face5(parent,0,mid+1.946,-depth+.228,sw-.236,1.487,panel)
 const plate=tex5('楼层回纹22'+floor,256,256,(a,W,H)=>{
  for(let [r,c] of [[125,ink],[121,gold],[116,ink],[103,'#efd04b']]){
   a.fillStyle=c;a.beginPath();a.arc(128,128,r,0,tau);a.fill()
  }
  for(let i=0;i<42;i++){
   a.save();a.translate(128,128);a.rotate(i*tau/42);a.fillStyle=gold;a.fillRect(-4,106,8,8);a.restore()
  }
  ink5(a,floor+'F',128,135,134,ink,184,'Georgia,serif',800)
 },true)
 face5(parent,sw*.343,mid+1.678,-depth+.25,.416,.416,plate).name=floor+'F · 楼梯转角'
}
function sideLanding23(g,sw,h,depth){
 const mat=tex5('勤学23',2048,512,(a,w,H)=>{
  const wine='#6a1826',ink='#3e141b',gilt='#dbad6b'
  const rect=(x,y,w,h,c)=>{a.fillStyle=c;a.fillRect(x,y,w,h)}
  function disc(x,y,r,color){
   a.fillStyle=color;a.beginPath();a.arc(x,y,r,0,tau);a.fill()
  }
  a.shadowColor='#39251166';a.shadowBlur=7;a.shadowOffsetY=6
  rect(25,446,608,9,'#80664f');rect(350,61,502,12,'#9b8068')
  for(let i=0;i<2;i++){
   a.strokeStyle=ink;a.lineWidth=14;a.beginPath();a.arc(1760,279,130+45*i,-1.51,pi*1.02);a.stroke()
  }
  disc(270,251,211,ink);ink5(a,'学',270,250,314,gilt,352,undefined,800)
  rect(783,71,251,245,wine);a.strokeStyle=gilt;a.lineWidth=5;a.strokeRect(796,83,219,221)
  ink5(a,'勤',874,163,142,'#fff3d8',143);ink5(a,'学',969,257,93,'#fff3d8',102)
  rect(1061,72,827,168,wine)
  ink5(a,'黑发不知勤学早　白首方悔读书迟',1471,143,49,'#fff2cd',759)
  for(let i=0;i<30;i++)rect(1103+24*i,202,15,4,gilt)
  ink5(a,'人生在勤　不索何获',1369,288,51,'#492f26',570)
  rect(623,341,678,117,'#735746')
  for(let i=0;i<10;i++){
   rect(639+i*66,350,2,98,gilt)
   ink5(a,'少壮不努力老大徒伤悲'[i],671+66*i,401,41,'#ffebc9',49)
  }
  for(let j=0;j<2;j++){
   const x=502+j*902
   rect(x,357,80,81,wine);ink5(a,'勤学'[j],x+40,396,58,gilt,66)
  }
 },true)
 face5(g,0,h+1.953,-depth+.241,sw-.21,.976,mat).name='侧梯 · 勤学'
 for(const side of wings5){
  const x=side*(sw/2-.421),z=.574-depth
  cyl(x,h+.052,z,.233,.201,.048,0xbfb7af,16)
  cyl(x,h+.277,z,.167,.147,.412,0x332929,16)
  for(let j=0;j<=6;j++)cyl(x,h+.112+j*.058,z,.157+j*.003,.16+j*.003,.018,0x524236,16)
  for(let k=0;k<8;k++){
   const a=k*2.4,dx=cos(a),dz=sin(a),dy=.44+.15*sin(2*a)
   const u=x+dx*.208,Y=h+.45+dy,Z=z+dz*.208
   rod5(x,h+.385,z,u,Y,Z,.011,0x4f6433,5)
   for(let j=0;j<5;j++){
    const q=.102*j,r=.132-.021*j
    for(const s of wings5){
     const X=u+dx*q+dz*r*s,y=Y+.091-.02*j*j,V=Z+dz*q-dx*r*s
     rod5(u+dx*q*.844,Y-.013*j*j,Z+dz*q*.844,X,y,V,.019,0x396039+j*0x030502,4)
    }
   }
  }
 }
}
function landing21(g,sw,H,depth,d,nt,split=false){
 const w=sw/2,mid=H/2,rise=mid/nt,step=d/nt
 const steel=patch21(g,'不锈钢 · 镜面圆管',new T.ShaderMaterial({
  vertexShader:'varying vec3 n,v;void main(){vec4 p=modelViewMatrix*vec4(position,1.);v=p.xyz;n=normalMatrix*normal;gl_Position=projectionMatrix*p;}',
  fragmentShader:'varying vec3 n,v;void main(){vec3 r=reflect(normalize(v),normalize(n));float a=.5+.5*r.y;float s=.22+.39*a+.17*sin(19.*a)+.4*pow(abs(cos(11.*a)),19.)+.25*pow(max(0.,r.z),8.);gl_FragColor=vec4(s*.94,s*.99,s*1.06,1.);}',
  side:T.DoubleSide
 }))
 function pipe(x,a,z,b,Z,r){
  const l=Math.hypot(b-a,Z-z),ny=(Z-z)/l,nz=(a-b)/l
  steel.plane(r>.02?14:7,1,(u,v,i,j,out)=>out(x+r*cos(u*tau),a+v*(b-a)+r*sin(u*tau)*ny,z+v*(Z-z)+r*sin(u*tau)*nz,0xffffff))
 }
 // The central stair rises in one flight and returns on both sides.
 const turns=split?[-1,0,1]:wings5
 for(const side of turns){
  const s=split?(side===0?-1:1):side
  const span=split?(side?sw*.31:sw*.38):w
  const u=side*(w-span*.5),lo=s<0?0:H
  const rail=[u-span*.5+.084,u+span*.5-.084]
  const pitch=Math.atan2(-s*mid,d)
  box(u,(lo+mid)*.5-.144,-d/2,span-.031,.154,Math.hypot(d,mid),0xc9c3bf,0,pitch)
  if(side){
   box(side*(w-.049),mid,-depth/2,.098,H,depth,0xf7f5f2)
   // Dado and skirting follow the pitch of each flight.
   for(const [h,t,color] of [[.56,1.03,0xd4c6b2],[1.087,.049,0x8a7567],[.108,.161,0x171818]]){
    box(side*(w-.112),(lo+mid)*.5+h,-d/2,.026,t,Math.hypot(d,mid),color,0,pitch)
   }
   box(side*(w-.102),mid+.52,-(depth+d)/2,.024,1.04,depth-d,0xd4c6b2)
   box(side*(w-.121),mid+.071,-(depth+d)/2,.028,.143,depth-d,0x25252a)
   box(side*(w-.13),mid+1.059,-(depth+d)/2,.024,.039,depth-d,0x846c63)
  }
  for(let k=0;k<nt;k++){
   const y=s<0?(k+1)*rise:H-k*rise,z=-(k+.5)*step
   box(u,y-.103,z,span-.041,.201,step+.003,0x817778)
   granite21(g,u,y,z,span-.044,step+.011,1,false,k)
   granite21(g,u,y-rise*.52,z-s*step*.502,span-.04,rise,2,true,k)
   box(u,y-.012,z-s*(step*.5-.008),span-.039,.027,.032,0x514b50)
   for(let off of [.034,.049])box(u,y+.002,z-s*(step*.5-off),span-.062,.004,.006,0x393234)
   for(const x of rail){
    box(x,y-.042,z,.141,.098,step+.014,0x25232a)
    if(Math.abs(x)>w-.174)box(x+side*.028,y+.049,z,.106,.131,step,0x26252b)
    for(let i of [.16,.66]){
     let t=(k+i)/nt
     pipe(x,y-.014,-d*t,lo+(mid-lo)*t+.935,-d*t,i===.16?.014:.0085)
    }
   }
  }
  for(let x of rail){
   const y=lo+.96,q=mid+.96
   pipe(x,y,0,q,-d,.038);pipe(x,y,.243,y,0,.038)
   pipe(x,y,.243,lo,.243,.028);pipe(x,q,-d,q,-d-.202,.038);pipe(x,q,-d-.202,mid,-d-.202,.022)
   pipe(x,y-.245,0,q-.245,-d,.014);pipe(x,y-.697,0,q-.697,-d,.013)
  }
 }
 box(0,mid-.097,-(depth+d)/2,sw-.021,.19,depth-d+.029,0x817a76)
 granite21(g,0,mid,-(depth+d)/2,sw-.032,depth-d+.016)
 landingWindow22(g,sw,mid,depth,steel)
 if(!split)sideLanding23(g,sw,mid,depth)
 const notice=tex5('noSmoking21',256,256,(a,W,h)=>{
  a.fillStyle='white';a.fillRect(0,0,W,h)
  a.lineWidth=14;a.strokeStyle='#bc2536';a.beginPath();a.arc(128,85,67,0,tau);a.stroke()
  a.fillStyle='#3f3636';a.fillRect(86,98,86,13);a.fillRect(78,98,5,13)
  a.beginPath();a.moveTo(80,36);a.lineTo(177,132);a.stroke()
  a.fillStyle='#be233a';a.fillRect(0,173,256,83);ink5(a,'禁止吸烟',128,215,51)
 })
 face5(g,w-.136,1.929,-.63,.449,.462,notice,-pi/2)
 text5(g,'文明上下楼',-w+.134,1.97,-1.074,.69,.35,'#ffffff','#42775b',pi/2)
 ceiling5(g,0,-depth+.693,1.17,H*1.31)
}


// Project only the bathroom and the real character into a virtual camera.
// Neither the outdoor sky/depth pass nor geometry behind the wall can mask the face.
// Layer 29 is reserved for the washroom pass. The normal camera stays on layer 0.
const mirrorLayer25=29
function mirrorPass21(m,M,c){
 const hero=window.life14?.avatar20?.()
 if(!hero?.rig16||!m?.frame13||!m.mirror)return
 const rig=hero.rig16,visible=new Map(),masks=new Map()
 const background=scene.background,fog=scene.fog,shadows=renderer.shadowMap.enabled
 const previous=renderer.getRenderTarget?.()||null,cameraMask=c.layers.mask
 if(!M.mirrorLights){
  const ambient=new T.HemisphereLight(0xfff9ee,0xd9e6ee,.98),sky=new T.DirectionalLight(0xfff2df,.58)
  sky.position.set(4,5,-2)
  M.mirrorLights=[ambient,sky]
  M.mirrorBackground=new T.Color(0xcddddd)
  for(const light of M.mirrorLights)light.layers.set(mirrorLayer25)
 }
 function show(object,value){
  if(!visible.has(object))visible.set(object,object.visible)
  object.visible=value
 }
 function include(root){
  // Three stops at invisible ancestors before testing layers.
  for(let ancestor=root;ancestor&&ancestor!==scene;ancestor=ancestor.parent)show(ancestor,true)
  root.traverse(object=>{
   if(object===m.mirror||object.isLight||masks.has(object))return
   masks.set(object,object.layers.mask)
   object.layers.enable(mirrorLayer25)
  })
 }
 try{
  c.layers.set(mirrorLayer25)
  include(m.frame13);include(hero)
  show(m.mirror,false);show(rig.head,true);show(rig.body,true)
  scene.background=M.mirrorBackground;scene.fog=null
  renderer.shadowMap.enabled=false
  for(const light of M.mirrorLights)scene.add(light)
  hero.updateMatrixWorld(true)
  renderer.render(scene,c,M.rt,true)
  m.mirror.material=M.mat
 }finally{
  for(const light of M.mirrorLights)scene.remove(light)
  for(const [object,mask] of masks)object.layers.mask=mask
  for(const [object,value] of visible)object.visible=value
  scene.background=background;scene.fog=fog
  renderer.shadowMap.enabled=shadows;c.layers.mask=cameraMask
  renderer.setRenderTarget(previous)
 }
}

// On demand upgrades only. Always begin with the existing V20 base textures.
// One building and one request at a time; revert before switching to another building.
function detailMobile21(){
 if(FCStart20.safe||document.hidden||navigator.connection?.saveData)return
 const cache=V21.hd??={held:new Map(),pending:false,candidate:null,since:0,failed:new Set()}
 const m=here13()
 let b=inside5,dist=20
 if(!b)for(const block of [Q5,Z5,M5,F15,F25,F35]){
  const [u,v]=block.local(p.x,p.z)
  const d=Math.hypot(Math.max(0,Math.abs(u)-block.w/2),Math.max(0,Math.abs(v)-block.d/2))
  if(d<dist){b=block;dist=d}
 }
 const id=b===F35?'m':b?.id
 const key=id&&atlas15[id]&&!(fly5&&p.y>30)?id:null
 if(key!==cache.candidate){
  cache.candidate=key;cache.since=clock
  return
 }
 if(clock-cache.since<(key ? .68 : 4)||clock<1.65)return
 for(const [tex,state] of cache.held){
  if(state.key===key)continue
  tex.dispose();tex.image=state.base;tex.needsUpdate=true;cache.held.delete(tex)
 }
 if(cache.pending||!key||autoScale15<.74)return
 const queue=[]
 if(m&&(m.kind==='class'||m.kind==='bed'))queue.push([atlas15[key],'room'+key],[atlas15[key+'i'],'room'+key+'i'])
 if(!m)queue.push([paints6.get('map'+key),'front'+key])
 for(const [tex,name] of queue){
  if(!tex?.image?.width||cache.held.has(tex)||cache.failed.has(name))continue
  cache.pending=true
  const img=new Image()
  img.decoding='async';img.fetchPriority='low'
  img.onload=()=>{
   cache.pending=false
   if(cache.candidate!==key||document.hidden||autoScale15<.74)return
   if(Math.max(img.width,img.height)>renderer.capabilities.maxTextureSize){cache.failed.add(name);return}
   cache.held.set(tex,{base:tex.image,key})
   tex.image=img;tex.needsUpdate=true
  }
  img.onerror=()=>{cache.pending=false;cache.failed.add(name)}
  img.src='m20/hd21/'+name+'.png'
  break
 }
}

// 静姝阁大厅与两边走道。与行走共用局部坐标，进入时朝 −Z。
const bays212=Array.from({length:campusLayout.duty.count},(_,k)=>campusLayout.duty.start+campusLayout.duty.pitch*(k+.5))
function dutyFloor212(o,b){
 const d=campusLayout.duty,tbl=d.table,cab=d.cabinet
 const C=b.cH,D=b.d/2,W=b.w/2,H=b.H,plaster=0xf2eddd,trim=0x987e62
 o.name='静姝阁 · 一层值班室和旧课桌库房'
 batch5(o,()=>{
  box(0,-.062,0,b.w,.125,b.d,0xbebbad)
  paving5(o,0,.009,0,b.w,b.d,'foyer')
  box(0,H-.069,0,b.w,.138,b.d,plaster)
  box(0,H/2,-D+.05,b.w,H,.1,plaster)
  for(let s of wings5){
   box(s*(W+d.entryHalf)/2,H/2,D-.06,W-d.entryHalf,H,.121,plaster)
   box(s*(W-.048),H/2,0,.096,H,b.d,plaster)
   box(s*(W-b.sw*.5),H/2,(D+C)*.5,b.sw,H,D-C,plaster)
   text5(o,'安全出口   ↑',s*(W-b.sw*.5),2.55,-C,1.07,.25,'#faf9ed','#1f7855')
  }
  box(0,2.764,D-.046,2*d.entryHalf,.718,.115,plaster)
  box(0,H/2,-C,2.66,H,.117,plaster)
  text5(o,'静 姝 阁　　1 F',0,1.72,-C+.079,1.79,.39,'#fff','#1e545d')
  for(let s of wings5)for(let t of wings5){
   const z=t*(C+D)*.5
   for(let k=0;k<=d.count;k++){
    const x=s*(d.start+d.pitch*k)
    if(s===-1&&t===1&&!k)continue
    box(x,H/2,z,.103,H,D-C,plaster)
    box(x,.074,z,.147,.146,D-C,0x3c3b37)
   }
   for(let [j,u] of bays212.entries()){
    const office=s<0&&t>0&&!j,X=u*s,Z=t*C
    for(let k of wings5)box(X+k*1.328,1.522,Z,1.469,3.044,.123,plaster)
    box(X,2.65,Z,1.205,.897,.125,plaster)
    for(let k of wings5)box(X+k*d.frameHalf,1.111,Z,.077,2.222,.179,trim)
    box(X,2.2,Z,1.246,.079,.172,trim)
    text5(o,office?'宿管室':'库 房',X,2.435,Z-.083*t,.792,.25,'#fafaf1',office?'#953c34':'#385567',t>0?pi:0)
    for(const k of wings5)box(X+k*1.329,.064,Z-.076*t,1.431,.127,.032,0x44433f)
    face5(o,X,1.671,t*(D-.138),2.813,1.687,window5(),t>0?pi:0)
    for(let k of [-1,0,1])box(X+k*1.383,1.671,t*(D-.149),.044,1.767,.054,0xd6d9d1)
    if(office)continue
    if(vacantDutyRoom(j,s,t))continue
    for(let k=0;k<(j===1?2:5);k++){
     const x=X+(k%3-1)*.91,z=t*(d.deskZ-d.rowPitch*Math.floor(k/3))
     const pile=prefab5('库房 · 倒扣椅与课桌',()=>{
      box(0,.746,0,.713,.053,.489,0xb28252)
      box(0,.585,0,.672,.253,.397,0x999e93)
      box(0,.809,0,.412,.036,.327,0xb27c43)
      for(let s of wings5){
       box(.279*s,.271,0,.034,.45,.044,0x7e8278)
       box(.279*s,.041,0,.046,.048,.397,0x666a66)
       for(let t of wings5)cyl(.163*s,1.007,.13*t,.014,.015,.377,0x8a978b)
       box(.165*s,1.202,0,.043,.035,.344,0x434744)
       box(.163*s,.638,.288,.027,.398,.023,0x788679)
      }
      box(0,.52,.297,.413,.149,.032,0xad7642)
     })
     fix5(o,pile,x,.024,z,.12*sin(k*4+j))
    }
   }
  }
  // An unobstructed large window between the landing and the supervisor.
  box(-d.start,.442,3.84,.135,.884,5.12,plaster)
  box(-d.start,2.821,3.84,.138,.663,5.12,plaster)
  for(let z of [1.435,3.015,4.62,6.231])box(-d.start,1.687,z,.147,1.667,.053,trim)
  for(let y of [.881,2.455])box(-d.start,y,3.84,.201,.075,4.857,trim)
  face5(o,-d.start-.002,1.677,3.84,4.81,1.537,glass5,pi/2)
  box(tbl.x,.755,tbl.z,tbl.w,.076,tbl.d,0xa46c42)
  box(tbl.x+.329,.386,tbl.z,.063,.732,2.053,0x7b4a32)
  for(let s of wings5)box(tbl.x-.009,.382,tbl.z+s*.953,.753,.735,.078,trim)
  box(tbl.x-.935,.472,tbl.z+.014,.445,.061,.434,trim)
  box(tbl.x-1.144,.71,tbl.z+.014,.041,.561,.442,trim)
  for(let s of wings5)for(let k of wings5)cyl(tbl.x-.939+s*.178,.251,tbl.z+.014+.177*k,.021,.023,.456,0x757671)
  box(tbl.x-.111,.812,tbl.z+.417,.41,.036,.309,0xf5edda)
  cyl(tbl.x+.193,.961,tbl.z-.758,.078,.081,.338,0x7d2c23,12)
  box(cab.x,.946,cab.z,cab.w,1.866,cab.d,0x8a978c)
  box(1.23,1.577,3.83,.094,1.902,4.354,trim)
  const board=tex5('静姝阁公告栏212',1536,640,(a,w,h)=>{
   a.fillStyle='#22453b';a.fillRect(0,0,w,h);grain5(a,w,h,seeded4(981),25)
   a.strokeStyle='#dddab1';a.lineWidth=3;a.strokeRect(28,28,w-56,h-56)
   ink5(a,'静姝阁   ·   寝室公约',768,121,79,'#f0dfae',1050,shelfFont20)
   for(const [i,t] of ['离开寝室，记得关灯、锁门。','晚自习后请轻声慢行，让室友早点休息。','晾在单杠上的被子，别忘了收！'].entries())
    ink5(a,t,768,261+i*122,52,i===2?'#e4ce8e':'#edf0dd',1240,shelfFont20)
  })
  // Keep near-plane clipping local when entering alongside the long board.
  const notice=face5(o,1.152,1.579,3.83,4.261,1.817,board,-pi/2)
  notice.geometry=new T.PlaneBufferGeometry(1,1,16,6)
  box(1.144,.633,3.829,.159,.05,4.328,trim)
  for(let i=-5;i<=5;i++)ceiling5(o,i*3.52,0,1.289,H-.206)
  for(let j of [-1,1])for(let x of [-15.79,-7.51,-3.37,3.37,7.51,15.79])ceiling5(o,x,3.849*j,1.041,H-.206)
  ceiling5(o,0,3.672,1.425,H-.217)
 })
}
function vacantDutyRoom(j,x,z){return j===2&&x>0||j===3&&z<0}
function dutyHeight212(x,z){
 const {duty:d,bounds:{duty:k}}=campusLayout
 const a=Math.abs(x),v=Math.abs(z),j=Math.floor((a-d.start)/d.pitch)
 if(v<d.aisle||z>0&&a<k.entry)return F15.base
 if(j<0||j>=d.count)return z<0&&a>k.end&&v<d.endPass?F15.base:Infinity
 const w=Math.abs(a-bays212[j])
 if(w>k.room||v<d.doorDepth&&w>k.door)return Infinity
 if(x<0&&z>0&&!j){
  if(x>k.table&&z>k.tableNear&&z<k.tableFar||
     x<k.cabinet&&z>k.cabNear&&z<k.cabFar)return Infinity
 }else if(!vacantDutyRoom(j,x,z)){
  const clear=j===1?k.oneRow:k.twoRows
  if(v>clear&&w<d.stackHalf)return Infinity
 }
 return F15.base
}

// V32.0 • 校园生活。米制坐标 +X 向东、−Z 向北。
const campus211={doors:[],phones:[],quilt:null,letter:true}
function oak211(){
 return tex5('tx-白桦木纹211',1024,512,(a,W,H)=>{
  const r=seeded4(957),bg=a.createLinearGradient(0,0,0,H)
  for(let [i,c] of [[0,'#bb7743'],[.18,'#da9961'],[.47,'#c88b56'],[.64,'#d9a36c'],[1,'#c08249']])bg.addColorStop(i,c)
  a.fillStyle=bg;a.fillRect(0,0,W,H)
  for(let j=0;j<760;j++){
   const y=r()*H,X=r()*W
   a.strokeStyle=j%3?'#66351124':'#ffe8ac43';a.lineWidth=.45+r()*2.16;a.beginPath()
   for(let x=X-260;x<X+310;x+=8)a.lineTo(x,y+3*sin(x*.012+y*.02)+12*sin(x*.003+y*.05)+r())
   a.stroke()
  }
  for(let i=0;i<4;i++)for(let j=1;j<=7;j++){
   a.beginPath();a.ellipse(127+258*i,77+(i*259)%340,j*7,j*1.26,.024,0,tau);a.stroke()
  }
  grain5(a,W,H,r,14)
 })
}
// Reserve the V21 light atlas rectangles without rendering the retired furniture.
// All shelf clutter stays inside a seat pair. One static batch per building, with no separate colliders.
function cubby22(d){
 const {x,z,i,side}=d,r=seeded4(8303+i*1331)
 const covers=[0x24454c,0x374454,0x7a3332,0xb49865,0x738f86,0xa95243]
 const book=()=>covers[Math.floor(r()*covers.length)]
 const oak=0x916240
 box(x,.528,z,.413,.021,.532,oak)
 box(x+.204,.528,z,.009,.021,.533,0xc69c64)
 box(x-.051,.296,z,.295,.022,.53,0x9b663b)
 box(x-.19,.412,z,.019,.247,.525,0x99958e)
 for(let s of wings5){
  box(x-.072,.408,z+s*.257,.253,.202,.014,0x969791)
  box(x+.026,.487,z+s*.265,.032,.032,.009,0x625e55)
 }
 for(let s of wings5){
  let y=.54
  const count=1+Math.floor(r()*4)
  for(let j=0;j<count;j++){
   const a=(r()-.5)*.145,u=x+.022+r()*.038,v=z+s*(.121+r()*.009),h=.011+r()*.025
   box(u,y+h*.5,v,.282,h,.21,j%2?0xf8f5ee:0xe6dfce,a)
   box(u,y+h+.002,v,.29,.004,.215,j%3===1?0xf6f4ef:book(),a)
   y+=h+.005
  }
  if(r()<.6)box(x+.062,y+.008,z+s*.122,.283,.012,.195,book(),.132*s)
 }
 const v=z+side*.153
 if(i%4!==3){
  const c=[0xe3abac,0x91a7aa,0xf2ebd4][i%3]
  cyl(x+.018,.398,v,.045,.042,.18,c,12)
  cyl(x+.018,.473,v,.049,.048,.028,0xdfd6c5,12)
  cyl(x+.018,.492,v,.042,.044,.012,c,12)
  box(x+.062,.406,v,.003,.035,.052,0xf5ead0)
  box(x+.065,.407,v,.003,.018,.022,book())
 }
 if(i%3===1){
  cyl(x,.373,z-.06*side,.063,.063,.133,0xfffaf0)
  cyl(x,.442,z-.06*side,.023,.023,.008,oak)
  for(let j=0;j<3;j++)box(x+.048,.359+.035*j,z-.146*side,.069,.045,.052,0xf8f4ed,j*.87,.56,.49)
 }else if(i%3===0){
  for(let j=0;j<4;j++)box(x-.021,.405,z-side*(.183-.031*j),.218,.201,.028,book(),0,.19)
 }else{
  for(let j=0;j<3;j++)box(x-.037,.324+.031*j,z-.095*side,.195,.029,.223,j===1?0xe7dccb:book(),.042*j)
 }
 if(i%5===1){
  const Z=z+side*.29
  for(let s of wings5)rod5(x+.1,.651,Z,x+.065+s*.063,.482,Z,.009,0xfff8e7,5)
  add(balls[1],x+.051,.374,Z,.104,.145,.04,i%2?0xe5c6ba:0xdfdbca)
  for(let j=0;j<3;j++)box(x+.058,.354+.024*j,Z+side*.04,.092-j*.011,.009,.005,0xab4935)
 }else if(i%7===4){
  rod5(x+.118,.197,z+side*.277,x+.053,.585,z+side*.277,.029,0x293649)
  rod5(x+.053,.585,z+side*.277,x+.049,.682,z+side*.277,.01,0x302d30)
  rod5(x+.049,.682,z+side*.277,x+.113,.682,z+side*.277,.01,0x302d30)
 }
 if(i%4===0||i%9===2){
  box(x+.315,.468,z,.287,.022,.395,[0x85abbf,0xa4acaf,0xa0b9c4][i%3])
  box(x+.317,.481,z,.279,.006,.383,0xc7d1d7)
 }
 if(i%6===3){
  const u=x-.126,t=z-.211*side
  cyl(u,.832,t,.016,.016,.086,0x769243,10);cyl(u,.881,t,.017,.018,.018,0xe4e2d5,10)
  box(u+.005,.804,t+.063*side,.068,.023,.038,0xf4a0ab,.27)
  cyl(u+.016,.817,t+.063*side,.011,.011,.005,0xffffff,10)
 }
}
function classFront22(g,X,Z){
 const red=tex5('誓言红绸22',2048,128,(a,w,h)=>{
  a.fillStyle='#ac221c';a.fillRect(0,0,w,h)
  for(let i=0;i<w;i+=6){a.fillStyle='rgba(255,208,124,'+(.054+.039*sin(i*.052)+.015*cos(i*.155))+')';a.fillRect(i,0,6,h)}
  for(let [i,c] of Array.from('超越自我砥砺前行').entries())ink5(a,c,246+193*i+(i>3?185:0),65,93,'#ffdb65',170,'STKaiti,"Songti SC",KaiTi,serif',800)
 })
 box(X+.143,2.969,Z,.033,.304,5.161,0x991f21)
 face5(g,X+.162,2.969,Z,5.15,.3,red,pi/2)
 // Magnetic notices along the sliding board's left edge.
 for(let j=0;j<5;j++){
  const z=Z+2.147+.034*sin(9*j),y=2.164-j*.245,a=.053*sin(j*7)
  box(X+.365,y,z,.008,.183,.322,0xf7f4dd,0,a)
  for(let i=0;i<3;i++)box(X+.372,y+.017-.034*i,z,.003,.008,.205-.018*i,i===0?0x8b3c35:0x636465,0,a)
  box(X+.38,y+.078,z,.016,.036,.044,[0xc63c34,0x31785d,0xe3c352][j%3])
 }
 for(let s of wings5){
  box(X+.128,1.49,Z+s*2.742,.062,1.76,.04,0xc9c5b4)
  box(X+.144,.692,Z+s*1.916,.046,.127,.165,0xe2deca)
  for(let k=0;k<2;k++)box(X+.171,.695,Z+s*1.916+.044*k,.015,.041,.011,0x4d4940)
  for(let j=0;j<12;j++){
   const y=t=>.874-.164*t-(s===1?.37:.28)*sin(pi*t),z=t=>Z+s*(1.36+t*.572)
   rod5(X+.178,y(j/12),z(j/12),X+.178,y((j+1)/12),z((j+1)/12),.009,0x272523,5)
  }
 }
}
function furnitureLight22(m,o){
 const wood=o.name.startsWith('清漆木纹')
 if(!wood&&!o.geometry.attributes.color)return
 const mat=new T.ShaderMaterial({
  uniforms:{bay27:{value:m.w*.5},sun27:(m.sun15??={value:new T.Vector4()}),normal27:finish27.U.normal27,...field20(m),night13:ambientNight13,phase:ambience6.phase,grain22:{value:o.material.map||null},
   depth22:{value:m.d},area20:(m.area20??={value:vec(0,0,0)})},
  defines:wood?{OAK22:1}:{},side:T.DoubleSide,vertexColors:T.VertexColors,
  vertexShader:`varying vec3 p,n,c,eye27;varying vec2 t;
   void main(){p=position;n=normal;c=color;eye27=(cameraPosition-(modelMatrix*vec4(p,1.)).xyz)*mat3(modelMatrix);
    #ifdef OAK22
    t=uv;
    #endif
    gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
  fragmentShader:`varying vec3 p,n,c,eye27;varying vec2 t;uniform vec3 area20;uniform sampler2D normal27;
   uniform sampler2D grain22;uniform float shade13,lit13,night13,phase,depth22,bay27;
   uniform vec4 sun27,rail20;
   void main(){
    if(area20.z>.5&&p.y>.79&&abs(p.x-area20.x)<.248&&abs(p.z-area20.y)<.331)discard;
    float w=clamp(p.z/depth22,0.,1.), sky=(1.-night13)*(1.-.64*shade13);
    vec3 N=normalize(n),albedo=c;
    #ifdef OAK22
     albedo=texture2D(grain22,t).rgb*vec3(.973,1.025,1.075);
     N=abs(N);
    #endif
    float up=max(N.y,0.), f=max(N.z,0.);
    float shelf=(1.-smoothstep(.71,.76,p.y))*smoothstep(.255,.365,p.y);
    float ao=(.78+.22*smoothstep(.0,.27,p.y))*(1.-.235*shelf);
    vec3 bounce=mix(vec3(.94,.99,1.055),vec3(1.18,.91,.68),phase);
    vec3 lux=vec3(.25,.249,.253)+lit13*vec3(.34,.324,.296)*(.7+.3*up);
    lux+=sky*bounce*(.215+.21*w+.18*w*w)*(.78+.28*up+.26*f);
    vec3 cam27=normalize(eye27);
    vec3 detail27=texture2D(normal27,p.xz*vec2(1.6,.51)+vec2(.0,p.y)).rgb;
    // Project the actual opening, half-height sash, masonry pier and drawn curtains.
    vec2 w27=p.xy+(depth22-p.z)*sun27.xy;
    float delta27=.021+.017*(depth22-p.z);
    float open27=mix(bay27-.56,0.,shade13);
    float ax27=abs(w27.x);
    float slit27=smoothstep(rail20.y,rail20.y+delta27,ax27)*(1.-smoothstep(open27,open27+delta27,ax27));
    float mid27=(bay27-.51-rail20.y)*.5;
    float mull27=min(abs(ax27-rail20.y-mid27),abs(ax27-rail20.y-mid27*(1.+rail20.x)));
    float win27=slit27*(1.-smoothstep(.78,.78+delta27,abs(w27.y-1.79)));
    float pen27=win27*sun27.z*(1.-night13)*(.28+.72*smoothstep(.008,.033+delta27,min(abs(w27.y-2.276),mull27)));
    vec3 warm27=mix(vec3(1.,.854,.62),vec3(1.12,.6,.36),phase);
    float cosine27=max(0.,dot(normalize(vec3(sun27.xy,1.)),N));
    lux*=.92+.147*w;
    lux+=warm27*pen27*sqrt(cosine27)*smoothstep(.21,.8,p.y)*.65;
    vec3 out27=albedo*lux*ao;
    #ifdef OAK22
     vec2 edge27=min(t,1.-t);
     vec2 curve27=(1.-smoothstep(vec2(.0),vec2(.021,.032),edge27))*sign(t-.5);
     float joint27=max(abs(curve27.x),abs(curve27.y));
     float used27=smoothstep(.49,.72,detail27.b)*joint27;
     vec3 nn27=normalize(N+vec3(curve27.y*.39,.0,curve27.x*.46)+.19*(detail27-.5));
     vec3 ray27=reflect(-cam27,nn27);
     float spec27=pow(max(.0,dot(ray27,normalize(vec3(.18,.51,.85)))),12.);
     float shade27=fract(sin(dot(floor(p.xz*vec2(1.15,.60)+.5),vec2(3.71,8.12)))*873.);
     float varnish27=pow(1.-abs(dot(nn27,cam27)),3.);
     out27*=vec3(1.024,1.,.953)*(.934+.105*shade27+.10*(detail27.b-.5));
     out27+=vec3(.195,.161,.085)*used27+.081*joint27*max(.0,nn27.z);
     out27+=bounce*(.24*spec27+.126*varnish27)*sky*(.25+.75*w)*(.65+detail27.r);
    #else
     float metal27=1.-smoothstep(.02,.123,abs(c.r-c.g)+abs(c.g-c.b));
     out27+=metal27*sky*vec3(.14,.163,.185)*pow(1.-abs(dot(N,cam27)),2.)*smoothstep(.1,.63,p.y);
    #endif
    out27-=max(out27-.878,vec3(0.))*.44;
    gl_FragColor=vec4(out27,1.);
   }`
 })
 mat.name='窗边日光 · '+(wood?'木纹':'桌斗')
 o.material=mat
}
function schoolKit211(m,model){
 model.add(prefab5('白桦桌椅211'+m.b.id,g=>{
  const z0=m.d/2,u=-m.w/2+1.025,steel=0x94a59d,cap=0x3d3939
  g.name='课堂陈设22'
  classFront22(g,-m.w/2,z0)
  const boards=patch21(g,'清漆木纹 · 桌面、座板和椅背',oak211())
  function panel(x,y,z,d,w,back=false){
   boards.plane(1,1,(a,b,i,j,out)=>out(back?x:x+(b-.5)*d,back?y+(b-.5)*d:y,z+(a-.5)*w,0xffffff,1,a,b))
  }
  box(u,.575,z0,.551,.81,1.25,0xaf6a3d)
  box(u,.994,z0,.652,.084,1.42,0xc77a38)
  box(u,.217,z0,.579,.073,1.28,0x71452b)
  panel(u,1.037,z0,.62,1.385)
  for(let side of wings5){
   const z=z0+side*.313
   panel(u+.277,.601,z,.664,.561,true)
   box(u+.286,.605,z0+side*.603,.048,.729,.052,0x98552c)
   box(u+.283,.811,z0+side*.066,.027,.029,.071,0xd0ae76)
  }
  for(let j=0;j<3;j++){
   const z=z0-.532+j*.184
   box(u+.179,1.051,z,.19,.028,.163,0xfff6dd)
   for(let s of wings5)box(u+.179,1.076,z+.077*s,.196,.062,.01,0xf5efe2)
   box(u+.276,1.076,z,.012,.061,.163,0xfaf1de)
   box(u+.283,1.075,z,.003,.034,.096,0xb82c26)
   for(let i=0;i<7;i++)rod5(u+.12,1.076,z+(i-3)*.018,u+.233,1.079,z+(i-3)*.018,.0085,[0xfff9e8,0xf8bdbe,0xffe698,0xbfe4b8][j?1+i%3:0])
  }
  for(let i=0;i<5;i++)rod5(u-.03,1.049,z0+.291+i*.022,u+.101,1.049,z0+.322+i*.022,.011,0xfffdf4)
  box(u-.119,1.064,z0+.538,.082,.046,.147,0x474441)
  box(u-.119,1.092,z0+.538,.086,.015,.152,0x935b38)
  for(let d of seats13(m)){
   const {x,z,i}=d
   box(x,.759,z,.380,.033,.554,0xa25f33)
   const tint27=(i*11)%9
   boards.plane(3,3,(a,b,u,v,out)=>{
    let h=[-.280,-.274,.274,.280][u],y=[-.194,-.187,.187,.194][v]
    const lip=u===0||u===3||v===0||v===3
    out(x+y,lip?.780:.78755,z+h,0xffffff,1,(h/.56+.5)*.93+tint27*.007,(y/.388+.5)*.93+(8-tint27)*.008)
   })
   for(let side of wings5){
    box(x+side*.191,.766,z,.006,.026,.551,0xaa653c)
    box(x,.767,z+side*.279,.376,.025,.005,0xa3603e)
   }
   // Open book cubby, folded steel cheeks and black rubber end caps.
   box(x-.197,.626,z,.024,.234,.549,0x9b978e)
   cubby22(d)
   for(const k of wings5){
    let a=z+k*.267,b=z+k*.17
    box(x,.626,a,.414,.226,.023,0xb4b5ac)
    rod5(x-.042,.06,a,x-.042,.506,a,.024,steel)
    rod5(x-.042,.096,a,x+.079,.256,a,.018,steel)
    for(let [X,W,h] of [[x,.196,a],[x+.325,.148,b]]){
     rod5(X-W,.039,h,X+W,.039,h,.021,steel)
     for(let q of wings5)box(X+q*W,.033,h,.061,.059,.054,cap)
    }
    rod5(x+.32,.056,b,x+.32,.42,b,.018,steel)
    rod5(x+.193,.407,b,x+.444,.407,b,.017,steel)
    rod5(x+.449,.407,b,x+.46,.843,b,.017,steel)
    rod5(x+.423,.751,b,x+.469,.751,b,.009,cap)
   }
   rod5(x-.047,.305,z-.264,x-.047,.305,z+.264,.015,steel)
   box(x+.316,.438,z,.295,.037,.405,0xab6239)
   panel(x+.316,.457,z,.284,.40)
   box(x+.437,.74,z,.026,.189,.406,0xaf693e)
   panel(x+.423,.74,z,.183,.4,true)
   panel(x+.451,.74,z,.183,.4,true)
   if(d.special)book7(g,x,.791,z,0,i%8)
  }
  boards.end()
 }))
}
function banner211(o,x){
 const satin=tex5('tx-标准化教室211',512,768,(a,W,H)=>{
  const g=a.createLinearGradient(0,0,W,H*.07)
  for(let [t,c] of [[0,'#74131e'],[.18,'#ab2029'],[.42,'#770d21'],[.7,'#9e1927'],[1,'#641220']])g.addColorStop(t,c)
  a.fillStyle=g;a.fillRect(0,0,W,H);grain5(a,W,H,seeded4(57),12)
  a.strokeStyle='#ffbc5a';a.lineWidth=11;a.beginPath();a.moveTo(11,19);a.lineTo(501,19);a.lineTo(256,750);a.closePath();a.stroke()
  ink5(a,'优    秀',256,116,78,'#ffce75',338,shelfFont20,700)
  Array.from('标准化教室').forEach((t,i)=>ink5(a,t,256,218+i*87,70,'#ffd27b',80,shelfFont20,700))
 })
 const point=(u,v)=>[x+(.5-u)*.71*(1-v),2.572-v*.859-.025*sin(u*pi)*(1-v),-.159-.023*sin(u*6*pi+.67*v)*(1-v)-.032*v]
 const cloth=patch21(o,'流动红旗 · 优秀标准化教室',satin)
 cloth.plane(24,12,(u,v,i,j,out)=>out(...point(u,v),0xffffff,1,.5+(u-.5)*(1-v),1-v))
 cloth.end()
 for(let i of [0,1]){
  let [X,y,z]=point(i,0)
  rod5(x,2.735,-.12,X,y,z,.004,0xd1aa61)
  for(let j=0;j<37;j++){
   let a=point(i,j/37),b=point(i,(j+1)/37)
   rod5(...a,...b,.009,0xd8992c,5)
   rod5(...a,a[0]+(i?-.01:.01),a[1]-.059-.012*sin(j),a[2]-.009,.005,0xffb42f,4)
  }
  cyl(X,y-.121,z,.012,.026,.226,0xe7a02d,9)
 }
 rod5(x-.37,2.576,-.152,x+.37,2.576,-.152,.011,0xd6a74a)
}
function major211(o,x,k){
 const [college,name,line,theme]=[
 ['北京大学','心理学','用实验研究记忆与决策','#853334'],['大连理工大学','船舶与海洋工程','为船体设计更稳定的结构','#225579'],
 ['东北大学','自动化','让机器感知环境、调节动作','#225f59'],['中国医科大学','临床医学','从症状与检查结果推断病因','#873e2c'],
 ['北京师范大学','教育学','研究课堂中的学习与发展','#455277'],['浙江大学','建筑学','用空间回应人的生活','#28635e']][k%6]
 const mat=tex5('tx-志愿211'+name,512,512,(a,W,H)=>{
  a.fillStyle='#f9f1dc';a.fillRect(0,0,W,H);a.fillStyle=theme;a.fillRect(0,0,W,122)
  ink5(a,college,256,67,49,'#fffbe5',451)
  ink5(a,'走  近  专  业     /     0'+(k%6+1),256,182,24,theme,400)
  ink5(a,name,256,274,61,theme,455,shelfFont20,700)
  ink5(a,line,256,397,32,'#524936',446)
  a.fillRect(47,451,417,3)
 })
 box(x,1.496,-.103,.65,.65,.05,0x77543b)
 face5(o,x,1.496,-.131,.613,.613,mat,pi)
}

// Both school floors and all the surfaces in the skybridge use one surveyed height.
function linkHeight211(){return campusLayout.bridge.y}
function bridge211(){
 const b=campusLayout.bridge,w=campusLayout.storage
 const y=linkHeight211(),al=0x82979e
 const g=group5(campus,b.x,y,b.z);g.name='启凤楼至致远楼 · 二楼玻璃连廊'
 batch5(g,()=>{
  const back=-b.rear,front=b.front,mid=(back+front)*.5,depth=front-back,half=b.w/2
  box(0,-.138,mid,b.w+.048,.252,depth+.18,0xb9bfbc)
  box(0,.001,mid,b.w+.02,.024,depth,0xcac8c0)
  box(0,2.712,mid,b.w+.14,.165,depth+.21,0xd9dedd)
  // Each long elevation terminates in a different doorway.
  function windowRun(x,z,L,angle){
   const dx=cos(angle),dz=-sin(angle)
   for(const h of [.10,1.01,2.13,2.65])box(x,h,z,L,h===1.01?.049:.095,.091,al,angle)
   const count=Math.ceil(L/1.36)
   for(let i=0;i<=count;i++){
    const u=(i/count-.5)*L
    box(x+dx*u,1.34,z+dz*u,.063,2.67,.083,0x677977,angle)
   }
   box(x,.24,z,L,.48,.121,0xd8d9d4,angle)
   face5(g,x,1.565,z,L-.03,2.16,glass5,angle)
   box(x,2.766,z,L+.045,.245,.149,0xf4f2ee,angle)
   box(x,-.101,z,L+.04,.274,.152,0xe8e5e1,angle)
   const n=sin(angle)*.098,m=cos(angle)*.098
   rod5(x-dx*L/2-n,1.012,z-dz*L/2-m,x+dx*L/2-n,1.012,z+dz*L/2-m,.028,0xe0e0e0)
  }
  windowRun(0,front,b.w,0);windowRun(0,back,b.w,pi)
  windowRun(-half,(back-b.front)/2,depth-2*b.front,-pi/2)
  windowRun(half,(back+2*b.front+front)/2,depth-2*b.front,pi/2)
  for(let i=0;i<4;i++)ceiling5(g,0,back+(i+.5)*depth/4,1.24,2.595)
  text5(g,'启凤楼  →',0,1.88,front-.079,1.6,.42,'#fff','#225450',pi)
  text5(g,'致远楼  →',0,1.88,back+.079,1.6,.42,'#fff','#225450')
 },true)
 // The storage bay takes the northern part, leaving the ground-level east steps clear.
 const store=group5(campus,w.x,w.base,w.z)
 store.name='连廊下仓库 · 压型钢板与双扇铁门'
 const screen=tex5('仓库菱形网22',512,192,(c,w,h)=>{
  c.fillStyle='#29272a';c.fillRect(0,0,w,h)
  for(let i=-h;i<w+h;i+=19)for(const k of [-1,1]){
   c.strokeStyle='#938a86';c.lineWidth=1.32;c.beginPath();c.moveTo(i,0);c.lineTo(i+k*h,h);c.stroke()
  }
 })
 batch5(store,()=>{
  box(0,w.h/2-.023,.013-w.d/2,w.w,w.h,w.d,0x615f68)
  for(let i=-26;i<=26;i++){
   const x=i*(w.w-.098)/52
   box(x,1.529,.034,.025,3.057,.046,i%4===0?0x484751:0x75727b)
   box(x+.012,1.529,.058,.006,3.055,.008,0x88838b)
  }
  for(const s of wings5){
   box((w.w/2+.011)*s,2.051,.049,.108,4.105,.184,0xe0d9cf)
   box(.413*s,1.039,.103,.809,2.061,.087,0x698783)
   box(.413*s,1.585,.152,.678,.696,.019,0x454c53)
   for(const k of [-1,1]){
    box(.413*s+.342*k,1.585,.175,.027,.742,.035,0xe1ded4)
    box(.413*s,1.585+.358*k,.174,.699,.024,.032,0xd8d7d1)
    box(.413*s+.115*k,1.581,.171,.011,.691,.016,0x707779)
    box(.413*s,1.581+.114*k,.171,.671,.012,.016,0x707779)
   }
   box(.062*s,1.113,.157,.067,.185,.023,0xd2cec7)
   rod5(.058*s,1.071,.193,.058*s,1.178,.193,.012,0xe2e0d4)
   for(const h of [.205,1.12,1.91])box(.808*s,h,.155,.031,.087,.041,0x9ba6a4)
  }
  for(let i=-1;i<=1;i++)face5(store,i*.806,3.528,.042,.795,.886,screen)
  for(let i=-1.5;i<2;i++)box(i*.807,3.528,.074,.034,.931,.071,0xb5b6b6)
  for(let h of [3.067,3.998])box(0,h,.078,2.46,.051,.082,0xe4e2da)
  box(0,.028,.118,1.758,.067,.217,0xb6afaa)
 },true)
}
function corridorEnd211(b,f,s){
 return b===Q5&&(f===1||f===2&&s===1)||b===Z5&&f===2&&s===-1
}
function doorFrame211(o,b,f,s){
 const x=s*(b.w*.5-.05)
 for(let k of wings5)box(x,1.334,k*1.323,.247,2.714,.121,0x819294)
 box(x,2.913,0,.216,.53,2.84,0xd0d0c7)
 const label=f===1?(s<0?'西 门':'东 门'):b===Q5?'致远楼   ↑':'启凤楼   ↑'
 text5(o,label,x-.126*s,2.825,0,1.396,.287,'#faf5d9','#215454',-s*pi/2)
}
function side211(s){
 const a=campusLayout.sideSteps
 const g=group5(campus,Q5.x+s*a.halfSpan,Q5.base,a.z,s*pi/2)
 g.name='启凤楼 · '+(s<0?'西门':'东门')
 batch5(g,()=>{
  box(0,2.666,.338,3.45,.18,1.271,0xc6c8c6)
  box(0,2.473,.195,3.04,.325,.327,0x3d4a50)
  text5(g,'启 凤 楼   ·   '+(s<0?'西 门':'东 门'),0,2.468,.367,1.846,.237,'#f5e5bc','#354148')
  for(let t of wings5){
   box(1.411*t,1.203,.121,.174,2.444,.346,0xdadada)
   const o=group5(g,0,0,a.pivot)
   batch5(o,()=>{
    for(let k of [.023,.66])box(t*k,1.15,0,.049,2.319,.067,0x48565c)
    for(let y of [.061,.899,2.25])box(t*.342,y,0,.656,.068,.067,0x424f57)
    cyl(t*.116,1.115,.064,.017,.017,.452,0xd7d6cd,10)
    face5(o,t*.34,1.147,0,.61,2.175,glass5)
   },true)
   campus211.doors.push({o,t,s})
   face5(g,t*1.029,1.165,.161,.657,2.26,glass5)
  }
  for(let j=0;j<a.count;j++){
   const y=-j*a.rise
   box(0,y-.086,a.first+j*a.tread,a.w,.172,a.tread+.012,0xbdbeb8)
   box(0,y+.003,a.first+.13+j*a.tread,a.w-.013,.015,.033,0x8d908d)
  }
 },true)
}
// Continue the facade to the actual door plane instead of a second vestibule.
function foyer211(o,b,ext){
 const e=b===Q5?2.59:1.68,d=b.d/2,mid=b.mid,h=b.H
 box(0,h-.116,d+ext*.5,mid*2,.214,ext+.055,0xeceae4)
 for(const s of wings5){
  box(s*(mid-.059),h*.5,d+ext*.5,.115,h,ext+.016,0xd0cbc2)
  box(s*(mid+e)*.5,h*.5,d+ext,mid-e,h,.116,0xcabfb1)
  box(s*(e+.018),1.216,d+ext-.069,.092,2.446,.184,0x737b77)
  box(s*(mid-.137),.321,d+ext*.5,.072,.64,ext,0x857870)
  ceiling5(o,s*1.271,d+ext*.53,.881,h-.256)
 }
 box(0,h-.375,d+ext,e*2,.752,.13,0xc9c5bb)
 if(b===Z5){
  for(let s of wings5){
   const o1=group5(o,0,0,d+ext)
   batch5(o1,()=>{
    face5(o1,s*.665,1.237,0,1.284,2.432,glass5)
    for(let t of [.018,1.307])box(s*t,1.22,0,.051,2.456,.082,0x576565)
    for(let y of [.046,2.41])box(s*.66,y,0,1.327,.078,.082,0x596968)
    cyl(s*.123,1.133,.067,.018,.018,.67,0xbdc7bf)
   })
   campus211.doors.push({o:o1,t:s,front:true})
  }
 }
}
// Facade cuts are in world metres: [minX,minY,minZ,maxX,maxY,maxZ].
// The cladding extends beyond each doorway. Keep separate reveals for the
// recessed ground floors, stair landings and the second floor crossing.
campusLayout.openings=(()=>{
 const {buildings:{q,z,gym},northDoor,bridge,gymFront,sideSteps}=campusLayout
 const front=b=>b.z+b.d/2+b.portal
 const centred=(x,r,y0,y1,z0,z1)=>[x-r,y0,z0,x+r,y1,z1]
 const crossing=(x0,x1,centre=q.z)=>[x0,bridge.y-.058,centre-1.31,x1,bridge.y+2.692,centre+1.31]
 const side=(x0,x1)=>[x0,q.base-.023,sideSteps.z-1.31,x1,q.base+2.432,sideSteps.z+1.31]
 const door=b=>centred(b.x,b.opening,b.base-.014,b.base+(b===q?2.008:2.35),b.z,front(b)+(b===z?1.92:.24))
 return {
  q:{door:door(q),shell:[
   side(-Infinity,q.x-q.w/2+2.8),side(q.x+q.w/2-2.8,Infinity),
   crossing(q.x+q.w/2-2.8,Infinity),
   centred(q.x,q.mid-.07,q.base-.023,bridge.y-.078,q.z,front(q)-.37),
   centred(q.x,2.27,bridge.y-.13,bridge.y+2.952,q.z+1.61,q.z+q.d/2-1.68)]},
  z:{door:door(z),shell:[
   crossing(-Infinity,z.x-z.w/2+2,z.z),
   centred(z.x,z.mid-.065,z.base-.028,bridge.y-.117,z.z,front(z)+.19),
   centred(z.x,1.71,bridge.y-.182,bridge.y+3.093,z.z+1.65,z.z+z.d/2-.7)]},
  gym:{door:door(gym),shell:[
   centred(northDoor.x,northDoor.clearHalf+.244,gym.base-.012,gym.base+2.529,-Infinity,northDoor.z+northDoor.depthHalf-.03),
   centred(gym.x,gym.opening-.02,gym.base-.011,gym.base+2.799,gym.z,front(gym)+.32),
   [-Infinity,gym.base-.011,gym.z+gym.d/2+.31,Infinity,gym.base+2*gym.H+.289,gymFront.z+6.45]]}
 }
})()

// Subtract an axis-aligned box from a convex polygon. Each vertex carries
// its barycentric weights in the source triangle as well as world XYZ.
// Emit only outside pieces; return the original polygon on a near miss.
function subtractOpening(poly,box,out){
 let part=poly
 const start=out.length
 for(let k=0;k<6;k++){
  const axis=k%3,face=box[k],sign=k<3?1:-1
  let lo=Infinity,hi=-Infinity
  for(const p of part){
   const d=(p[axis]-face)*sign
   if(d<lo)lo=d
   if(d>hi)hi=d
  }
  if(hi<=0){out.length=start;out.push(poly);return}
  if(lo>=0)continue
  const keep=[],outside=[]
  let a=part[part.length-1],da=(a[axis]-face)*sign
  for(const b of part){
   const db=(b[axis]-face)*sign
   if(da*db<0){
    const t=da/(da-db),p=[]
    for(let i=0;i<6;i++)p.push(a[i]+(b[i]-a[i])*t)
    p[axis]=face
    keep.push(p);outside.push(p)
   }
   if(db>=0)keep.push(b)
   if(db<=0)outside.push(b)
   a=b;da=db
  }
  out.push(outside);part=keep
 }
}

function cutFacade(mesh,boxes){
 const geo=mesh.geometry,pos=geo.attributes.position,index=geo.index&&geo.index.array
 const count=index?index.length:pos.count,changes=[]
 const a=new T.Vector3(),b=new T.Vector3(),c=new T.Vector3()
 let size=count
 for(let i=0;i<count;i+=3){
  a.fromBufferAttribute(pos,index?index[i]:i).applyMatrix4(mesh.matrixWorld)
  b.fromBufferAttribute(pos,index?index[i+1]:i+1).applyMatrix4(mesh.matrixWorld)
  c.fromBufferAttribute(pos,index?index[i+2]:i+2).applyMatrix4(mesh.matrixWorld)
  const x0=Math.min(a.x,b.x,c.x),y0=Math.min(a.y,b.y,c.y),z0=Math.min(a.z,b.z,c.z)
  const x1=Math.max(a.x,b.x,c.x),y1=Math.max(a.y,b.y,c.y),z1=Math.max(a.z,b.z,c.z)
  let original,parts
  for(const box of boxes){
   if(x1<=box[0]||y1<=box[1]||z1<=box[2]||x0>=box[3]||y0>=box[4]||z0>=box[5])continue
   if(!parts){
    original=[[a.x,a.y,a.z,1,0,0],[b.x,b.y,b.z,0,1,0],[c.x,c.y,c.z,0,0,1]]
    parts=[original]
   }
   const next=[]
   for(const polygon of parts)subtractOpening(polygon,box,next)
   parts=next
   if(!parts.length)break
  }
  if(!parts||parts.length===1&&parts[0]===original)continue
  const vertices=[]
  for(const polygon of parts)for(let j=2;j<polygon.length;j++){
   const u=polygon[0],v=polygon[j-1],w=polygon[j]
   const area=(v[3]-u[3])*(w[4]-u[4])-(v[4]-u[4])*(w[3]-u[3])
   if(area>1e-11)vertices.push(u,v,w)
  }
  changes.push({i,vertices});size+=vertices.length-3
 }
 if(!changes.length)return
 // Copy uncut spans in bulk. Interpolate local XYZ and every vertex attribute
 // (including packed normals, vertex colours and UVs) with identical weights.
 // Keep the original buffers intact: some panes share geometry.
 const result=new T.BufferGeometry()
 for(const key in geo.attributes){
  const attr=geo.attributes[key],src=attr.array,n=attr.itemSize
  const dst=new src.constructor(size*n),packed=attr.normalized
  let read=0,write=0
  function copyTo(end){
   if(index){
    for(;read<end;read++)for(let j=0;j<n;j++)dst[write++]=src[index[read]*n+j]
   }else{
    dst.set(src.subarray(read*n,end*n),write)
    write+=(end-read)*n;read=end
   }
  }
  for(const {i,vertices} of changes){
   copyTo(i)
   const u=(index?index[i]:i)*n,v=(index?index[i+1]:i+1)*n,w=(index?index[i+2]:i+2)*n
   for(const p of vertices)for(let j=0;j<n;j++){
    const value=p[3]*src[u+j]+p[4]*src[v+j]+p[5]*src[w+j]
    dst[write++]=packed?Math.round(value):value
   }
   read=i+3
  }
  copyTo(count)
  result.addAttribute(key,new T.BufferAttribute(dst,n,packed))
 }
 // The mobile distance pass draws a prefix of a consolidated batch.
 function remap(end){
  let mapped=end
  for(const {i,vertices} of changes){if(i>=end)break;mapped+=vertices.length-3}
  return mapped
 }
 for(const group of geo.groups){
  const start=remap(group.start)
  result.addGroup(start,remap(group.start+group.count)-start,group.materialIndex)
 }
 if(typeof field23!=='undefined'){
  const lod=field23.batches.find(entry=>entry.mesh===mesh)
  if(lod)lod.count=remap(lod.count)
 }
 mesh.geometry=result
 if(size){result.computeBoundingBox();result.computeBoundingSphere()}
 else mesh.visible=false
}

// Run once while assembling each facade, before its first upload. Movable
// doors use separate local pivots; only the static shell gets the door cut.
function portals211(group,b,x0,main){
 const {door,shell}=campusLayout.openings[b.id]
 group.updateMatrixWorld(true)
 group.traverse(mesh=>{
  if(!mesh.isMesh||!mesh.material||Array.isArray(mesh.material))return
  const geo=mesh.geometry
  if(!geo.boundingBox)geo.computeBoundingBox()
  const bounds=geo.boundingBox,world=bounds.clone().applyMatrix4(mesh.matrixWorld)
  const boxes=main?shell.slice():[]
  if(mesh.parent===group&&mesh.position.lengthSq()<=1&&bounds.max.x>=x0-2&&bounds.min.x<=x0+2&&bounds.min.y<=3.5&&world.max.z>=b.z&&world.min.z<=b.z+b.d/2+b.portal+.3)boxes.push(door)
  const active=boxes.filter(r=>world.max.x>r[0]&&world.max.y>r[1]&&world.max.z>r[2]&&world.min.x<r[3]&&world.min.y<r[4]&&world.min.z<r[5])
  if(active.length)cutFacade(mesh,active)
 })
}
function gymVest211(P){
 const front=campusLayout.gymFront,wallZ=A5.z+A5.d/2
 const g=group5(campus);g.name='体育馆 · 斜面前厅'
 slab18(g,P,A5.base,0xe5dbcd,'前厅地面').material.emissive.setHex(0x3c382e)
 slab18(g,P,8.725,0xf3f2ec,'通高前厅顶棚').material.emissive.setHex(0x48433d)
 for(let i=-4;i<=4;i++){
  const x=front.x+i*3.05
  const z=front.z-.14-front.slope*(x-front.x),l=z-wallZ
  if(l<1.01)continue
  box(x,8.591,z-l*.5,.22,.241,l,0xe9e2d3)
  face5(g,x,8.454,z-l*.5,.146,l-.25,daylight5,0,pi/2)
 }
 for(let i=-6;i<=6;i++){
  box(front.x+i*2.35,6.364,wallZ+.042,.104,4.778,.177,0xced4d2)
  if(i<6)face5(g,front.x+(i+.5)*2.35,6.347,wallZ+.006,2.24,4.548,glass5)
 }
 for(let h of [4.178,5.234,8.484])box(front.x,h,wallZ+.111,29.626,.166,.274,0xcacfcf)
 for(let s of wings5)for(let i=0;i<2;i++){
  const y=5.33+.64*i,x=front.x+s*(1.156+i*1.317)
  cyl(x,(8.57+y)/2,front.z-3.015,.012,.012,8.57-y,0x626968)
  cyl(x,y,front.z-3.015,.376,.396,.177,0xb4afa7,28)
  face5(g,x,y-.094,front.z-3.015,.495,.494,daylight5,0,pi/2)
 }
 for(let i=0;i<29;i++){
  const x=front.x-15.23+i*1.09,z=front.z-.15-front.slope*(x-front.x),len=z-wallZ
  if(len<.16)continue
  box(x,.094,z-len*.5,.012,.004,len,0x8e897e)
  if(i%3===1&&len>1){
   box(x,8.68,z-len*.5,.034,.035,len-.11,0xefe4d2)
   box(x,.095,z-len*.5,1.026,.005,.083,0xb9b1a3)
  }
 }
 for(let s of wings5){
  const X=front.x+9.55*s
  box(X,1.99,wallZ-.008,13.45,3.96,.154,0xe5e1d5)
  box(X,.434,wallZ+.089,13.45,.856,.043,0xada595)
  box(X,.13,wallZ+.12,13.45,.257,.026,0x615c55)
  if(s<0)text5(g,'学 生 食 堂    →',X,1.944,wallZ+.102,3.241,.543,'#f9efdb','#366259')
 }
 box(front.x,3.419,wallZ+.004,5.74,1.096,.216,0xe1dace)
 text5(g,'学 生 食 堂     ↑      大 礼 堂     ↗',front.x,3.194,wallZ+.153,4.31,.389,'#fff9e9','#205254')
}
// A number is the supported elevation, Infinity is blocked, null delegates to
// the existing terrain or building solver. Keep this order for overlapping floors.
function floor211(x,z){
 const {northDoor:n,bridge:b,sideSteps:s,gymFront:g,bounds}=campusLayout
 const h=feet4.floor,ground=h<b.minY,dz=z-b.z
 const {bridge:k,storage:w,side:r}=bounds
 if(ground&&Math.abs(z-n.z)<n.depthHalf&&Math.abs(x-n.x)<n.clearHalf)return A5.base
 if(h>b.minY&&h<b.maxY&&x>=k.left&&x<=k.right&&z>=k.back&&z<k.front){
  const clear=x<k.insideL?Math.abs(dz)<b.sideDepth:x>k.insideR?Math.abs(z-b.exit)<b.sideDepth:z>k.insideBack&&z<k.insideFront
  return clear?linkHeight211():Infinity
 }
 if(ground&&x>w.left&&x<w.right&&z>w.back&&z<w.front)return Infinity
 const stair=entryHeight22(x,z)
 if(stair!=null)return stair
 const u=Math.abs(x-Q5.x),a=Math.abs(z-s.z)
 if(ground&&u>r.start&&u<r.end&&a<r.half){
  if((a>s.doorClear&&u<r.door)||(a>s.railClear&&u<r.rail))return Infinity
  return Q5.base-s.rise*clamp(Math.floor((u-r.edge)/s.tread),0,s.count-1)
 }
 const X=x-g.x,Z=z-g.z
 const [west,east,north,south]=bounds.apron
 if(ground&&x>west&&x<east&&z>north&&z<south){
  const front=frontFloor23(x,z)
  if(front!=null)return front
 }
 const [l,right,back,front]=bounds.hall
 if(x>l&&x<right&&z>=back&&z<front){
  const v=Z+g.slope*X,t=Math.abs(X*g.axisX-Z*g.axisZ)
  if(v< -g.wallBack)return (X<g.lobbyWest||X>g.lobbyEast)?Infinity:A5.base
  if(v<g.wallFront)return t<g.wallClear?A5.base:Infinity
 }
 return null
}
function animate211(){
 northTick23()
 // One localized fill light. Its mounting position follows the closest foyer.
 const light=campus211.fill
 if(light){
  const [x,y,z,range]=p.x< -48?[-79,5.07,-44.26,12.42]:p.x>32?[Z5.x,Z5.base+4.72,Z5.z+4.77,8.17]:[0,5.84,-87.27,8.78]
  light.position.set(x,y,z);light.distance=range
  light.intensity=1.37*clamp((range+5-Math.hypot(x-p.x,z-p.z))/5,0,1)
  gardenFill26(light)
 }
 for(const d of campus211.doors){
  if(d.front||d.s||d.gym){
   const a=campusLayout.sideSteps,g=campusLayout.gymFront
   const delta=d.gym?Math.hypot(p.x-g.x-.09,p.z-g.z-.26):d.front?Math.hypot(p.x-Z5.x,p.z-entries22[0][0]):Math.hypot(p.x-Q5.x-d.s*(a.halfSpan+a.pivot),p.z-a.z)
   const f=p.y>(d.s?3.29:2.66)?0:clamp((3.67-delta)/1.969,0,1)
   const x=d.t*(d.gym?1.249:d.front?1.343:.694)*f*f*(3-2*f)
   if(d.o.position.x!==x){d.o.position.x=x;sync13(d.o)}
  }else{
   const v=clamp((5.3-Math.hypot(p.x-89,p.z-towerZ7))/2.73,0,1)
   d.o.rotation.y=-d.t*1.512*v*v*(3-2*v)
  }
 }
}

// 静姝阁和学生食堂之间的巷道。北门与食堂内部共用同一个门洞。
const north23={...campusLayout.northDoor,machineX:campusLayout.northDoor.x-4.17,machineZ:campusLayout.northDoor.z-2.11,leaves:[],tap:-5}
function diningDoor23(){
 const n=north23,root=group5(campus,n.x,A5.base,n.z)
 root.name='学生食堂 · 静姝阁侧门'
 batch5(root,()=>{
  for(const s of wings5){
   box(s*1.424,1.295,-.075,.138,2.59,.67,0x454e51)
   box(s*1.341,1.281,-.379,.034,2.562,.026,0xcfd4cb)
   const leaf=group5(root,0,0,-.272)
   leaf.name='食堂北门 · 自动门'
   batch5(leaf,()=>{
    const X=s*.678
    face5(leaf,X,1.257,0,1.291,2.379,glass5)
    for(const x of [.035,1.316])box(s*x,1.241,0,.069,2.477,.084,0x486169)
    for(const y of [.082,1.044,2.435])box(X,y,0,1.35,.134,.096,0x486169)
    text5(leaf,'自 动 门',X,1.045,-.058,.579,.126,'#fff','#16685b',pi)
    text5(leaf,'静 姝 阁  ↑',X,1.048,.058,.712,.123,'#fff','#16685b')
    cyl(s*.172,1.217,-.107,.027,.027,.604,0xc9c7ba)
   })
   n.leaves.push({leaf,s})
  }
  box(0,2.62,-.131,3.12,.287,.79,0x283f48)
  box(0,2.982,-.637,3.957,.172,1.75,0x224655)
  face5(root,0,2.884,-.812,1.912,.17,daylight5,0,pi/2)
  text5(root,'学 生 食 堂   ·   北 门',0,2.674,-.542,2.203,.34,'#fff9dc','#1b4841',pi)
  box(0,.004,-.338,2.744,.025,1.42,0xb8b2a3)
  for(let i=0;i<3;i++)box(0,.02,-.93+.041*i,2.723,.005,.018,0x6f736f)
 })
 const g=group5(campus,n.machineX,0,n.machineZ,pi)
 g.name='饭卡充值亭 · 蓝色彩钢瓦'
 batch5(g,()=>{
  const navy=0x14497a,blue=0x2273a7,white=0xe3e7df
  box(0,.123,-.973,3.62,.201,2.01,0x8d918b)
  box(0,2.619,-.846,3.862,.109,2.648,navy,0,.068)
  for(let j=-14;j<=14;j++)box(j*.134,2.7,-.846,.087,.069,2.631,blue,0,.068)
  for(const s of wings5){
   box(s*1.749,1.357,-.991,.099,2.492,1.965,white)
   for(let j=0;j<17;j++)box(s*1.809,1.353,-.055-.117*j,.034,2.454,.049,0xb2c5cc)
   box(s*1.753,1.336,.01,.121,2.583,.135,navy)
   box(s*.801,1.573,-.054,.071,1.116,.082,navy)
   face5(g,s*1.248,1.58,-.054,.819,1.063,glass5)
   box(s*1.249,1.575,-.81,.834,1.167,.033,0x59696e)
   box(s*1.233,1.467,-.048,.889,.048,.073,white)
  }
  box(0,.547,-.15,3.449,.876,.27,white)
  for(let j=-13;j<=13;j++)box(j*.127,.579,-.005,.037,.77,.059,0xc3d1d6)
  box(0,1.002,-.015,3.621,.089,.405,0x717d84)
  box(0,1.564,-.326,1.601,1.103,.074,0xb6ced4)
  box(0,2.339,-.011,3.568,.421,.213,navy)
  text5(g,'饭  卡  充  值  处',0,2.334,.105,2.14,.344,'#fff','#134775')
  box(0,1.441,-.01,.73,.825,.222,0xdddcd1)
  box(0,1.454,.118,.648,.724,.065,0x283c45)
  n.idle=text5(g,'请 刷 卡',0,1.662,.154,.528,.173,'#93ffc5','#142c35')
  n.paid=text5(g,'存 入 成 功',0,1.662,.154,.528,.173,'#e1ffdc','#16754e')
  n.paid.visible=false
  box(0,1.298,.168,.414,.235,.042,0x0f2128)
  text5(g,'感 应 区',0,1.296,.192,.311,.087,'#fff0ae','#214750')
  cyl(.218,1.479,.168,.024,.024,.026,0x7ffba4)
  text5(g,'刷卡存钱',.568,1.361,-.02,.361,.145,'#bc3d2a','#fff0cf')
  const card=n.card=group5(g)
  batch5(card,()=>{
   box(0,0,0,.101,.064,.003,0xffffff)
   text5(card,'饭 卡',0,.008,.002,.081,.024,'#24566b','#ffffff')
   box(0,-.017,.002,.095,.005,.001,0x25586c)
  })
  card.visible=false;card.name='白色饭卡'
 },true)
 wall(n.machineX,-94.083,3.619,2.23)
}
function northTick23(){
 const n=north23
 const f=p.y<2.52?clamp((3.82-Math.hypot(p.x-n.x,p.z-n.z))/1.848,0,1):0
 for(const {leaf,s} of n.leaves){
  const x=s*1.355*f*f*(3-2*f)
  if(x!==leaf.position.x){leaf.position.x=x;sync13(leaf)}
 }
 const t=(clock-n.tap)/1.39
 n.paid.visible=t>.323&&t<1.936;n.idle.visible=!n.paid.visible
 if(t>=0&&t<1){
  const f=clamp((t-.082)/.871,0,1),k=Math.pow(sin(pi*f),.51)
  n.card.visible=t>.082&&t<.953
  n.card.position.set(.159*(1-k),.924+.379*k,.212+.189*(1-k))
  n.card.rotation.set(-.71*(1-k),-.16,.15-.29*t)
  sync13(n.card)
 }else n.card.visible=false
}
// Match cut to the reader while the card crosses it. Stepping away,
// teleporting or entering photo mode immediately restores player control.
function tapView23(){
 const n=north23,t=clock-n.tap
 if(t<0||t>1.385||p.y>1.21||fly5||E15.photo||E15.play||Math.hypot(n.machineX-p.x,n.machineZ-p.z)>2.282)return
 const d=innerWidth<innerHeight?.938:.889
 const u=clamp(t/.62,0,1)
 cam.position.set(n.machineX-.126+.063*u,1.58-.046*u,n.machineZ-d+.041*u)
 cam.lookAt(vec(n.machineX,1.469,n.machineZ-.159))
}
// One tiling surface for the entire exercise court. Neighbouring hexagons
// share their vertices, including across the texture's repeat boundary.
function brickCourt23(g){
 V21.bars24=[]
 const mat=tex5('六角地砖23',1024,1024,(a,w,h)=>{
  const r=seeded4(623),R=w/12,H=h/7
  a.fillStyle='#674d46';a.fillRect(0,0,w,h)
  for(let j=-1;j<=7;j++)for(let i=0;i<=8;i++){
   const x=1.5*i*R,y=H*(j+(i%2)*.5),k=Math.floor(27*r())
   a.beginPath()
   for(let v=0;v<6;v++){
    const q=v*pi/3;a.lineTo(x+(R-3.5)*cos(q),y+(H-6)/Math.sqrt(3)*sin(q))
   }
   a.closePath()
   a.fillStyle='rgb('+(196+k)+','+(143+k)+','+(129+k)+')';a.fill()
   a.strokeStyle='#f9dac378';a.lineWidth=1.9;a.stroke()
  }
  grain5(a,w,h,r,49)
  patina24(a,w,h,1)
 })
 mat.map.wrapS=mat.map.wrapT=T.RepeatWrapping;mat.map.repeat.set(10,5);mat.map.anisotropy=4
 const pad=face5(g,18.58,.064,56.373,18.24,9.207,new T.MeshLambertMaterial({map:mat.map}),0,-pi/2)
 pad.receiveShadow=true;mat.map.name='六角砖 · 单杠'
 pad.name='浅红六角砖 · 单双杠区'
 for(const s of wings5)box(18.58,.045,56.373+4.619*s,18.27,.064,.056,0x997561)
 wall(18.58,56.373,18.24,9.207,.052)
 const blue=0x19618a,bronze=0xd89e52
 function post(x,z,h){
  cyl(x,h*.5,z,.062,.067,h,blue,12);cyl(x,.111,z,.096,.104,.104,0x284d57,12)
  cyl(x,h+.012,z,.048,.065,.033,bronze)
  wall(x,z,.107,.107)
 }
 for(let i=0;i<4;i++){
  const x=10.97+2.07*i,y=2.023+.186*i
  post(x,54.897,y)
  if(i){
   V21.bars24.push({x:x-1.035,y:y-.262,z:54.897})
   rod5(x-2.07,y-.262,54.897,x,y-.262,54.897,.024,bronze,10)
  }
 }
 for(let j=0;j<2;j++)for(const s of wings5){
  const x=19.68+j*3.207+s*.719,h=1.26+j*.168
  for(const t of wings5){
   const z=56.52+t*.403
   post(x,z,h);rod5(x,h,z,x+.068*s,h+.184,z,.027,blue)
  }
  rod5(x+.068*s,h+.184,55.81,x+.068*s,h+.184,57.23,.034,bronze,12)
  wall(x,56.52,.095,.848)
 }
}
function principles23(g){
 const sheet=tex5('核心价值观23',2048,512,(a,w,h)=>{
  const titles=['富强民主','文明和谐','自由平等','公正法治','爱国敬业','诚信友善']
  for(let j=0;j<6;j++){
   a.save();a.translate(w*(j+.5)/6,h*.5);a.scale(1,1.685)
   function hex(R){
    a.beginPath()
    for(let i=0;i<6;i++)a.lineTo(R*cos(i*pi/3),R*sin(i*pi/3))
    a.closePath()
   }
   const grad=a.createLinearGradient(-141,-111,112,138)
   grad.addColorStop(0,'#ff2821');grad.addColorStop(.56,'#d5070c');grad.addColorStop(1,'#96020b')
   a.lineJoin='round';a.strokeStyle='#c60b14';a.lineWidth=9;hex(166);a.stroke()
   a.fillStyle=grad;hex(138);a.fill()
   for(let k=0;k<6;k++){
    a.beginPath()
    for(let i=-4;i<=4;i++)a.lineTo(i*19.5,i%2?-115:-144)
    a.lineWidth=6;a.stroke();a.rotate(pi/3)
   }
   a.shadowColor='#670e0e';a.shadowOffsetX=2;a.shadowOffsetY=3
   for(const [i,t] of [...titles[j]].entries())ink5(a,t,i%2?45:-45,i>=2?46:-44,80,'#fffaf3',87,undefined,800)
   a.restore()
  }
 },true)
 sheet.alphaTest=.48;sheet.transparent=false;sheet.depthWrite=true;sheet.side=T.FrontSide
 const X=2.194,z=54.48
 face5(g,X,1.139,z+.053,11.64,1.686,sheet).name='社会主义核心价值观 · 六联镂空牌'
 face5(g,X,1.139,z-.053,11.64,1.686,sheet,pi)
 for(let i=0;i<6;i++){
  let x=X+(i-2.5)*1.94
  for(let s of wings5){
   box(x+s*.31,.323,z,.068,.483,.067,0xb71417)
   box(x+s*.31,.129,z,.176,.088,.339,0x952524)
  }
  for(let k=0;k<6;k++){
   const q=(k+.5)*pi/3
   box(x+.824*cos(q),1.139+.824*sin(q),z,.04,.977,.091,0xbd1015,0,0,q)
  }
 }
 box(X,.098,z,11.842,.121,.541,0x805046)
 wall(X,z,11.775,.517)
}
function entrance23(){
 const g=group5(campus);g.name='校门内 · 操场南侧'
 const paint=0x215447,trim=0x163d34
 const mesh=tex5('绿色菱形网23',512,256,(a,w,h)=>{
  for(let i=-16;i<=24;i++)for(let s of wings5){
   a.beginPath();a.moveTo(0,32*i);a.lineTo(w,32*i+s*w)
   a.strokeStyle='#0e3529';a.lineWidth=3.8;a.stroke()
   a.strokeStyle='#42755c';a.lineWidth=1.8;a.stroke()
  }
 },true)
 mesh.map.wrapS=T.RepeatWrapping
 function fence(x,z,len,turn=false){
  const n=Math.round(len/2.116),w=len/n
  const group=group5(g,x,0,z,turn?-pi/2:0)
  batch5(group,()=>{
   for(let j=0;j<=n;j++){
    const u=j*w
    box(u,.661,0,.092,1.275,.103,trim)
    box(u,1.312,0,.101,.026,.115,paint)
    box(u,.128,0,.149,.147,.167,trim)
   }
   for(const y of [.19,1.2,1.264])box(len/2,y,0,len,.052,.069,paint)
   box(len/2,.072,0,len,.122,.175,0x615f59)
   const plane=face5(group,len/2,.694,0,len,1.025,mesh)
   plane.geometry=unit5.clone()
   const uv=plane.geometry.attributes.uv
   for(let j=0;j<uv.count;j++)uv.setX(j,uv.getX(j)*n)
  },true)
  wall(x+(turn?0:len/2),z+(turn?len/2:0),turn?.111:len,turn?len:.111)
 }
 fence(-50,51.68,42.52);fence(-3.929,51.68,13.278);fence(9.349,51.68,4.77,true)
 batch5(g,()=>{
  brickCourt23(g);principles23(g)
  for(const [x,w] of [[2.677,12.776],[-12.77,9.67]]){
   box(x,.089,53.017,w,.112,2.089,0x658248)
   for(const s of wings5)box(x,.126,53.017+s*1.049,w,.174,.082,0x929182)
   for(let j=0;j<Math.floor(w/1.51);j++)
    shrub43(x-w*.5+.927+j*1.553,.129,52.918,.739,.914+.107*cos(j),.733,j%2?2:5)
   wall(x,53.017,w,2.096)
  }
 },true)
}
function campusExtras211(){
 entrance23()
 diningDoor23()
 flush()
 campus211.fill=new T.PointLight(0xfff6e6,0,9,1.38)
 scene.add(campus211.fill)
 bridge211();side211(-1);side211(1)
 track211();airing211();bikes211();fixtures211()
 flush()
}
function outdoor211(x,z){
 const {arches:b,stands:s,bounds:{arch:k,stands:r}}=campusLayout
 const a=Math.abs(x),bridgeOffset=Math.abs(a-b.x)
 if(z>=k.back&&z<=k.front&&bridgeOffset<k.half){
  if(bridgeOffset>k.clear)return Infinity
  return arch211(z)
 }
 const u=a-s.start,depth=r.front-z
 if(u>=0&&a<r.end-(x>0?(s.count-s.eastCount)*s.pitch:0)&&z>r.back&&z<r.front){
  const t=u%s.pitch,d=Math.abs(t-s.center)
  if(t>r.edge||d>r.clear||Math.abs(depth-s.depth/2)<s.blockedDepth&&d>s.opening)return Infinity
  return s.base+s.rise*clamp(Math.ceil(Math.min(depth,s.depth-depth)/s.tread),0,s.steps)
 }
 return null
}

function courtGate211(g){
 const mat=tex5('灰砖211',512,512,(a,W,H)=>{
  const r=seeded4(142);a.fillStyle='#cec7bb';a.fillRect(0,0,W,H)
  for(let j=0;j<17;j++)for(let i=-1;i<6;i++){
   const c=110+Math.floor(42*r())
   a.fillStyle='rgb('+c+','+(c-2)+','+(c-6)+')'
   a.fillRect((i+j%2*.5)*102,j*30,99,28)
  }
  grain5(a,W,H,r,24)
 })
 for(let t of wings5){
  for(let e of wings5){
   for(let [l,r] of [[1.99,4.134],[5.626,7.48]])face5(g,t*(l+r)*.5,1.372,14+e*.155,r-l,2.077,mat)
   for(let x of [-7.36,7.36])for(let i=0;i<5;i++)if(t===1)face5(g,x+e*.16,1.382,3.06+(i-2)*4.38,4.38,2.139,mat,pi/2)
   face5(g,t*2.077,1.292,14+e*.235,.348,2.553,mat)
  }
  const o=group5(g,t*1.908,0,14.106)
  o.name='魁星楼 · 木门'
  batch5(o,()=>{
   for(let i=0;i<11;i++){
    const X=-t*(i+.5)*.172
    box(X,1.248,0,.169,2.384,.104,0x835032)
    face5(o,X,1.248,.054,2.372,.164,oak211()).rotation.z=pi/2
   }
   for(let y of [.269,1.247,2.208])box(-t*.949,y,-.065,1.846,.116,.066,0x6a402a)
   let X=-1.67*t
   box(X,1.28,.081,.134,.196,.042,0x382c20)
   add(cache.ring211??=new T.TorusBufferGeometry(.076,.012,6,19),X,1.21,.127,1,1,1,0x473423)
   for(let k of [-1,0,1])rod5(X+.012*k,1.193,.149,X+.036*k,.753+.034*k,.162,.018,0xb81b1e)
  },true)
  campus211.doors.push({o,t})
  for(let [y,rad,h] of [[.212,.322,.39],[.485,.279,.17],[.606,.195,.09]])cyl(t*2.312,y,14.61,rad,rad,h,0xada79c,8)
  ball(t*2.312,.844,14.61,.219,.242,.219,0xbdb9ae,1)
 }
 box(0,2.505,14,4.232,.196,.536,0xb5ab99)
 for(let i=-15;i<=15;i++)rod5(i*.146,2.856,14,i*.146,2.633,14.576,.079,0x454444)
 box(0,2.756,13.85,4.566,.23,.696,0x555452)
}
function airing211(){
 const x=82.2
 for(let i=-3;i<=3;i++){
  const z=-23.5+2.306*i
  cyl(x,1.031,z,.041,.055,2.059,0xa83228,10)
  cyl(x,.084,z,.119,.149,.136,0x87857c,9)
  wall(x,z,.106,.106)
 }
 rod5(x,2.043,-30.48,x,2.043,-16.52,.045,0xbb3831,12)
 for(let i=0;i<6;i++){
  const z=-23.5+(i-2.5)*2.306
  const root=group5(campus,x,2.058,z)
  root.name='红单杠 · 晒被子'
  const fabric=patch21(root,'包边棉被',new T.MeshLambertMaterial({side:T.DoubleSide,vertexColors:T.VertexColors}))
  fabric.plane(40,48,(u,v,j,k,out)=>{
   let a=(v-.5)*pi,b=clamp(a*8,-pi*.5,pi*.5)
   const c=i%2?0x557e88:0x727b59
   out(.078*sin(b)+.038*sin(19*u+v)*Math.abs(a),.064*cos(b)-Math.max(0,Math.abs(a)-.196)*.81+.034*cos(22*u)*a*a,(u-.5)*1.82,
   j<3||j>37||k<3||k>45?0xf8eed9:c,.84+.074*sin(22*u+v)+.12*cos(b)+(j%6===0||k%7===0?.09:0))
  })
  fabric.end()
  if(i===2){campus211.quilt=root;root.visible=false}
  else root.visible=i===0||i===5
 }
}
function bikes211(){
 const root=group5(campus,-14.31,.035,60.48)
 root.name='门卫北侧 · 蓝色自行车棚'
 batch5(root,()=>{
  for(let k=-2;k<=2;k++){
   for(let s of wings5){
    cyl(2.32*k,1.187,1.42*s,.041,.056,2.396,0x7a8588,10)
    wall(-14.31+2.32*k,60.48+1.42*s,.097,.097)
   }
   for(let j=-6;j<=5;j++){
    const a=j/6*.76,b=a+.76/6
    rod5(2.32*k,2.09+cos(a)*.51,sin(a)*2.49,2.32*k,2.09+cos(b)*.51,sin(b)*2.49,.038,0xe6e9eb,6)
   }
  }
  for(let j=-9;j<9;j++){
   const a=(j+.5)*.086
   box(0,2.126+cos(a)*.51,2.49*sin(a),9.623,.053,.228*cos(a),j%2?0x25679e:0x2979b7,.212*Math.tan(a))
  }
  const tire=cache.bike211??=new T.TorusBufferGeometry(.314,.023,6,26)
  const rim=cache.rim211??=new T.TorusBufferGeometry(.285,.012,4,22)
  for(let i=-5;i<=5;i++){
   if(i===0||i===3)continue
   const x=i*.78,z=.17*sin(i*42),c=[0x497785,0x972f24,0x66696b,0xdbd4c2][(i+5)%4]
   for(let s of wings5){
    let Z=z+.533*s
    add(tire,x,.34,Z,1,1,1,0x252a2d,pi/2);add(rim,x,.34,Z,1,1,1,0xabb9bd,pi/2)
    for(let j=0;j<7;j++){
     let v=.282*cos(j*pi/7),w=.282*sin(j*pi/7)
     rod5(x,.34+v,Z+w,x,.34-v,Z-w,.003,0xbfc5c6,4)
    }
    rod5(x,.34,Z,x,.29,z,.017,c)
    rod5(x,.34,Z,x,.846,z+.34*s,.015,c)
   }
   rod5(x,.34,z+.533,x,.792,z+.171,.016,c)
   rod5(x,.893,z+.188,x,.29,z,.023,c)
   rod5(x,.31,z,x,.893,z-.357,.021,c)
   rod5(x,.758,z+.14,x,.756,z-.324,.021,c)
   rod5(x,.749,z-.317,x,1.075,z-.407,.016,0xc3c4c2)
   rod5(x-.247,1.075,z-.407,x+.247,1.075,z-.407,.022,0x333739)
   ball(x,.903,z+.196,.092,.046,.153,0x363436,1)
   box(x,.727,z+.517,.156,.023,.369,0x777e7c)
   wall(-14.31+x,60.48+z,.32,1.597)
  }
 },true)
}
function flagBase211(){
 const X=21.91,Z=-24
 for(let i=0;i<3;i++){
  const w=4.19-.413*i,d=3.46-.422*i,y=.04+i*.164
  box(X,y+.074,Z,w,.158,d,0x662e23);wall(X,Z,w,d,y+.158)
  for(let k=0;k<10;k++)for(let j of wings5){
   box(X+w*(k-4.5)/10,y+.076,Z+j*d*.5,w*.1-.008,.147,.02,k%3?0x813a2e:0x713526)
   box(X+j*w*.5,y+.076,Z+d*(k-4.5)/10,.02,.147,d*.1-.008,0x78342a)
  }
  box(X,y+.156,Z,w+.045,.018,d+.045,0x934b36)
 }
 box(X,.791,Z,.571,.538,.521,0xbdbfbe);wall(X,Z,.482,.5)
 const metal=0xcbd0d3
 for(let s of wings5){
  for(let i=0;i<6;i++){
   let x=X+1.55*s,z=Z+(i-2.5)*.46
   cyl(x,.913,z,.024,.029,.743,metal,10);ball(x,1.314,z,.052,.056,.052,metal,1)
   if(i<5)rod5(x,1.236,z,x,1.236,z+.46,.014,metal)
  }
  for(let j of wings5)for(let i=1;i<=2;i++){
   let x=X+s*(1.55-i*.494),z=Z+j*1.15
   cyl(x,.912,z,.023,.029,.745,metal);ball(x,1.314,z,.052,.056,.052,metal,1)
   rod5(x,1.236,z,x+s*.494,1.236,z,.014,metal)
  }
 }
}
function arch211(z){const b=campusLayout.arches;return b.base+b.rise*Math.max(0,1-((z-b.z)/b.halfDepth)**2)}
function track211(){
 const b=campusLayout.arches,a=campusLayout.stands,c=0xe8e4d9
 for(const s of wings5){
  const x=s*b.x
  for(let i=0;i<b.segments;i++){
   const z=b.z-b.halfDepth+2*b.halfDepth*i/b.segments,Z=z+2*b.halfDepth/b.segments,y=arch211(z),Y=arch211(Z)
   box(x,(y+Y)/2-.097,(z+Z)/2,b.w,.203,Math.hypot(Z-z,Y-y)+.008,c,0,-Math.atan2(Y-y,Z-z))
   for(let t of wings5){
    const X=x+t*(b.w/2-b.railInset)
    for(let h of [.125,.471,.733])rod5(X,y+h,z,X,Y+h,Z,h<.3?.083:.052,c)
    if(i%4===0){
     box(X,y+.412,z,.169,.827,.178,c);ball(X,y+.887,z,.111,.107,.111,c,1)
    }
   }
  }
  const count=s>0?a.eastCount:a.count
  for(let i=0;i<count;i++){
   const u=s*(a.start+i*a.pitch+a.center)
   for(let j=0;j<a.steps;j++){
    const len=a.depth-2*a.tread*j
    box(u,a.base+.068+a.rise*j,a.z,a.w,.146,len,0xbab9b0)
    box(u,a.base+.141+a.rise*j,a.z,a.w+.01,.025,len+.014,c)
   }

   for(let edge of [-1,1]){
    let X=u+(a.w/2-.0375)*edge
    for(let j=0;j<a.steps;j++)box(X,a.base+.224+a.rise*j,a.z,.183,.222,a.depth-2*a.tread*j,c)
   }
   for(let t of [-1,1]){
    const X=u+t*(a.w/2-1.0085)
    for(let j=-1;j<=1;j++)box(X+j*.918,1.086,a.z,.107,.676,.112,c)
    box(X,1.341,a.z,2.096,.113,.16,c)
    wall(X,a.z,2.016,.138)
   }
   // The box hedge occupies the gap, never the top tread or either bridge.
   if(i<count-1){
    const X=u+s*a.pitch/2
    box(X,.202,a.z,1.985,.391,3.523,0xbcb8ae)
    box(X,.405,a.z,1.872,.041,3.429,0x4d4130)
    box(X,.88,a.z,1.693,1.026,3.216,0x325132)
    for(let k=-1;k<=1;k++)for(let e of wings5)
     shrub43(X+e*.36,.41,a.z+k*1.08,.964,1.161,1.094,4)
   }
  }
 }
 flush()
}

function fixtures211(){
 for(const [x,z,place] of [[12.16,-122,'小卖部'],[T5.x+T5.d/2+.16,T5.z+2.38,'教师食堂']]){
  const shell=group5(campus,x,0,z,pi/2)
  shell.name=place+'东墙 · 亲情电话'
  batch5(shell,()=>{
   box(0,1.523,-.073,.76,1.131,.207,0x216680)
   box(0,2.108,.175,.887,.081,.757,0x236697)
   for(let s of wings5){
    box(s*.385,1.638,.214,.042,.972,.597,0x417e96)
    box(s*.391,1.628,.301,.05,.77,.33,0x92b2bc)
   }
   text5(shell,'亲 情 电 话',0,1.954,.041,.608,.137,'#fffceb','#216680')
   box(0,1.434,.091,.489,.728,.172,0x365454)
   box(.073,1.608,.182,.266,.107,.022,0xabc6a1)
   for(let i=0;i<12;i++)box(.077+(i%3-1)*.064,1.49-Math.floor(i/3)*.062,.193,.048,.041,.029,0xd4d0bc)
   box(.071,1.184,.182,.158,.029,.033,0x131e23)
  },true)
  const hand=prefab5('墨绿听筒211',()=>{
   cyl(0,0,0,.021,.019,.153,0x152d2b,12)
   for(let s of wings5){
    rod5(0,.072*s,0,-.028,.11*s,0,.023,0x192d2b)
    rod5(-.014,.102*s,0,-.058,.102*s,0,.039,0x1d3937,15)
    rod5(-.058,.102*s,0,-.066,.102*s,0,.04,0x374c4b,14)
   }
  })
  const cradle=fix5(shell,hand,-.154,1.456,.253,-pi/2)
  const wire=new T.BufferGeometry()
  wire.addAttribute('position',new T.BufferAttribute(new Float32Array(43*3),3))
  let cord=new T.Line(wire,new T.LineBasicMaterial({color:0x1e2829}));cord.frustumCulled=false;campus.add(cord)
  let phone={x,z,place,cradle,cord}
  campus211.phones.push(phone)
  cord211(phone,vec(x+.22,1.36,z+.154))
  wall(x+.083,z,.34,.768)
 }
}
function cord211(d,goal){
 let points=d.cord.geometry.attributes.position
 for(let i=0;i<43;i++){
  let t=i/42
  points.setXYZ(i,d.x+.193+(goal.x-d.x-.193)*t+.019*sin(69*t),1.141+(goal.y-1.141)*t-.443*sin(t*pi),d.z+.156+(goal.z-d.z-.156)*t+.013*cos(t*69))
 }
 points.needsUpdate=true
}
function sodaWindow211(parent){
 const kiosk=group5(parent,-5.95,0,22.299,pi)
 kiosk.name='学生食堂 · 汽水专窗'
 batch5(kiosk,()=>{
  box(0,1.263,0,3.329,2.516,.173,0x246662)
  box(0,1.42,.087,3.104,1.33,.065,0x274341)
  box(0,.471,.368,3.29,.927,.643,0xdfe0cc)
  box(0,.939,.401,3.412,.079,.917,0x9faaa2)
  text5(kiosk,'汽 水 窗 口',0,2.317,.099,2.129,.347,'#fff7cf','#246662')
  for(let j=-1;j<=1;j++){
   const x=j*1.012
   text5(kiosk,['橘子味汽水','苹果味汽水','花生露'][j+1],x,1.904,.165,.925,.17,'#fff8dc',['#a84719','#376237','#76432a'][j+1])
   for(let s of [0,1]){
    box(x,1.068+.375*s,.232,1.013,.023,.247,0xd8e2d6)
    for(let i=-3;i<=3;i++){
     let X=x+i*.126,y=1.212+s*.375
     cyl(X,y,.249,.048,.052,.221,[0xe9901f,0x87b044,0xe3c594][j+1],10)
     cyl(X,y+.119,.249,.021,.048,.049,0xe8dbbb,10)
     cyl(X,y+.162,.249,.022,.02,.052,0xf1f1db,10)
     cyl(X,y+.192,.249,.026,.026,.019,0x973a21,10)
     cyl(X,y-.03,.249,.054,.054,.079,0xf9e8c2,10)
    }
   }
  }
 })
 A5.barriers.push([-7.83,21.167,-4.076,22.998,0])
}
