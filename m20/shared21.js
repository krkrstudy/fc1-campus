// V21 • 共用场景。尺寸单位为米，地图上方为 -Z。
const V21={bins:[13,9,5,1],bx:99.6,drop:-10,detail:[],cool:-10}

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

function planters21(){
 for(const [x,z,h] of [[86.46,-29.01,4.36],[85.9,-32.4,4.8],[85.78,-35.83,4.06]]){
  wall(x,z,2.42,2.24,.59)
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
  wall(x,z,1.92,3.23)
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
function toss21(){
 V21.drop=clock
}
function frame21(){
 const u=(clock-V21.drop)/.975,a=V21.sack
 if(a){
  a.visible=u>=0&&u<1
  if(a.visible){
   a.position.set(103.43+1.56*u,1.34+3.19*u-3.62*u*u,-33.6+.05*sin(6*u))
   a.rotation.z=-u*1.75;a.scale.setScalar(clamp((1-u)*6,.01,1))
  }
 }
 if(clock<V21.cool)return
 V21.cool=clock+.18
 for(let tile of V21.detail){
  const [x,z,r,fn]=tile
  const near=Math.hypot(p.x-x,p.z-z)<r+(tile.mesh?.visible?6:0)
  if(near&&!tile.mesh){
   tile.mesh=group5(campus)
   fn(tile.mesh)
   tile.mesh.updateMatrixWorld(true)
   renderer.shadowMap.needsUpdate=true
  }
  if(tile.mesh)tile.mesh.visible=near&&(!tile.season||!wintertime)
 }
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
 for(const z of V21.bins)contact21(V21.bx,z,3.49,5.14)
 for(const [x,z] of [[86.46,-29.01],[85.9,-32.4],[85.78,-35.83]])contact21(x,z,4.08,3.79)
 contact21(71.3,-49.48,2.84,2.86)
 contact21(104.77,-33.6,4.16,4.35,.069)

 wall(71.3,-49.48,.55,.55)
 const lot=[-32,-58.45,36,lotus21];lot.season=true
 V21.detail.push(lot,[71.3,-49.48,61,peach21])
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
  cyl(71.3,.879,-49.48,.198,.292,1.749,0x534139,10)
  for(let i=0;i<9;i++){
   let a=i*2.4
   rod5(71.3+.512*cos(a),.037,-49.48+.512*sin(a),71.3,.518,-49.48,.087,0x594c3e,7)
   let h=1.36+i*.039
   limb(71.3,h,-49.48,a,.338+rnd()*.82,2.17+rnd()*.731,.117,3)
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
function granite21(o,x,y,z,w,d,step=0,vertical=false,k=0){
 const mat=tex5('stone21-'+step,512,512,(g,W,H)=>{
  const r=seeded4(228+step),canvas=g.canvas,n=canvas.width,m=canvas.height
  const rows=g.createImageData(n,m),data=rows.data,noise=noise4(128,r)
  const rgb=[[91,84,89],[138,129,128],[128,120,118]][step]
  for(let i=0;i<n;i++)for(let j=0;j<m;j++){
   const u=i/n,v=j/m,a=u*4,b=v*4,ix=4*(i+j*n)
   const vein=noise(5*a,5*b)+.356*noise(23*a,23*b)
   const grout=step?0:(a%1<.01||b%1<.01)?-19:(a%1<.021||b%1<.021)?8:0
   const t=grout+6*vein+8*noise(41*a,41*b)+(r()-.5)*19+(r()<.02?r()*76-38:0)+4*sin(2*pi*(a+b))
   for(let k=0;k<3;k++)data[ix+k]=rgb[k]+t
   data[ix+3]=255
  }
  g.putImageData(rows,0,0)
 })
 mat.map.wrapS=mat.map.wrapT=T.RepeatWrapping;mat.map.anisotropy=4
 const geo=new T.PlaneBufferGeometry(w,d),uv=geo.attributes.uv
 for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getX(i)*w/2.42,uv.getY(i)*d/2.42+k*.172)
 const m=new T.Mesh(geo,mat);m.position.set(x,y,z);m.rotation.x=vertical?0:-pi/2
 o.add(m)
}
function landing21(g,sw,H,depth,d,nt){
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
 for(const s of wings5){
  const lo=s<0?0:H,start=s<0?0:mid
  box(s*(w-.049),mid,-depth/2,.098,H,depth,0xf7f5f2)
  const pitch=Math.atan2(-s*mid,d)
  box(s*w/2,(lo+mid)*.5-.144,-d/2,w-.031,.154,Math.hypot(d,mid),0xc9c3bf,0,pitch)
  // Dado and skirting follow the pitch of each flight.
  for(const [h,t,color] of [[.56,1.03,0xc9b2a5],[1.087,.049,0x886d61],[.108,.161,0x25242a]]){
   box(s*(w-.112),(lo+mid)*.5+h,-d/2,.026,t,Math.hypot(d,mid),color,0,pitch)
  }
  box(s*(w-.102),mid+.52,-(depth+d)/2,.024,1.04,depth-d,0xbfa79c)
  box(s*(w-.121),mid+.071,-(depth+d)/2,.028,.143,depth-d,0x25252a)
  box(s*(w-.13),mid+1.059,-(depth+d)/2,.024,.039,depth-d,0x846c63)
  for(let k=0;k<nt;k++){
   const y=s<0?(k+1)*rise:H-k*rise,z=-(k+.5)*step
   box(s*w/2,y-.103,z,w-.041,.201,step+.003,0x817778)
   granite21(g,s*w/2,y,z,w-.044,step+.011,1,false,k)
   granite21(g,s*w/2,y-rise*.52,z-s*step*.502,w-.04,rise,2,true,k)
   box(s*w/2,y-.012,z-s*(step*.5-.008),w-.039,.027,.032,0x514b50)
   for(let off of [.034,.049])box(s*w/2,y+.002,z-s*(step*.5-off),w-.062,.004,.006,0x393234)
   for(const x of [s*.078,s*(w-.165)]){
    box(x,y-.042,z,.141,.098,step+.014,0x25232a)
    if(Math.abs(x)>w/2)box(x+s*.028,y+.049,z,.106,.131,step,0x26252b)
    for(let i of [.16,.66]){
     let t=(k+i)/nt
     pipe(x,y-.014,-d*t,lo+(mid-lo)*t+.935,-d*t,i===.16?.014:.0085)
    }
   }
  }
  for(let x of [s*.078,s*(w-.165)]){
   const y=lo+.96,q=mid+.96
   pipe(x,y,0,q,-d,.038);pipe(x,y,.243,y,0,.038)
   pipe(x,y,.243,lo,.243,.028);pipe(x,q,-d,q,-d-.202,.038);pipe(x,q,-d-.202,mid,-d-.202,.022)
   pipe(x,y-.245,0,q-.245,-d,.014);pipe(x,y-.697,0,q-.697,-d,.013)
  }
 }
 steel.end()
 box(0,mid-.097,-(depth+d)/2,sw-.021,.19,depth-d+.029,0x817a76)
 granite21(g,0,mid,-(depth+d)/2,sw-.032,depth-d+.016)
 box(0,(mid+.83)*.5,-depth+.056,sw,mid+.83,.126,0xbfa99b)
 box(0,mid+2.792,-depth+.056,sw,.552,.134,0xf4f0ec)
 face5(g,0,mid+1.69,-depth+.137,sw-.19,1.719,window5())
 for(let t of [-2,-1,0,1,2])box(t*(sw-.2)*.25,mid+1.69,-depth+.151,.045,1.74,.056,0xb8c2c6)
 for(let h of [.85,1.105,2.247,2.525])box(0,mid+h,-depth+.174,sw-.123,.044,.097,0xafb8bc)
 const board=tex5('stairPanel21',1024,384,(a,W,h)=>{
  a.fillStyle='#363738';a.fillRect(0,0,W,h);a.fillStyle='#eae1d6';a.fillRect(12,12,W-24,h-24)
  for(let i=0;i<4;i++){
   let u=39+238*i,v=54+(i%2)*42
   a.fillStyle='#574844';a.fillRect(u,v,212,216);a.fillStyle='#a1bccc';a.fillRect(u+5,v+5,202,206)
   for(let k=0;k<6;k++){
    a.fillStyle='#e7ddcc';a.fillRect(u+58+k*25,v+79,26,132)
    for(let j=0;j<4;j++){
     a.fillStyle='#586675';a.fillRect(u+63+k*25,v+88+27*j,15,15)
    }
   }
   a.fillStyle='#637455';a.fillRect(u+46,v+181,159,29)
   a.fillStyle='#922134';a.fillRect(u-2,v-21,65,256)
   Array.from(['惜时','笃志','坚韧','博学'][i]).forEach((t,j)=>ink5(a,t,u+31,v+69+j*66,41,'#fff1cf'))
  }
 })
 face5(g,0,mid+1.68,-depth+.536,Math.min(2.73,sw-.38),.98,board)
 text5(g,'安全出口   ➜',0,mid+.547,-depth+.136,1.055,.249,'#f5fff8','#18634a')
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
function mirrorPass21(m,M,c){
 const hero=window.life14.avatar20?.()
 if(!hero||!hero.rig16)return
 const rig=hero.rig16,old=[hero.visible,rig.head.visible,rig.body.visible]
 if(!M.stage){
  const stage=M.stage=new T.Scene()
  stage.background=new T.Color(0xcddddd);stage.autoUpdate=false
  stage.add(new T.HemisphereLight(0xfff9ee,0xd9e6ee,.98))
  const sky=new T.DirectionalLight(0xfff2df,.58)
  sky.position.set(4,5,-2);stage.add(sky);stage.updateMatrixWorld(true)
 }
 const scene=M.stage,n=scene.children.length,shadow=renderer.shadowMap.enabled
 m.mirror.visible=false
 try{
  renderer.shadowMap.enabled=false
  hero.visible=rig.head.visible=rig.body.visible=true
  hero.updateMatrixWorld(true)
  // Keep both parents and all world transforms untouched, even on a failed render.
  scene.children.push(m.frame13,hero)
  renderer.render(scene,c,M.rt,true)
  m.mirror.material=M.mat
 }finally{
  scene.children.length=n
  renderer.setRenderTarget(null);renderer.shadowMap.enabled=shadow
  ;[hero.visible,rig.head.visible,rig.body.visible]=old
  m.mirror.visible=true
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
 if(cache.pending||clock-cache.since<(key ? .87 : 4)||clock<1.65)return
 for(const [tex,state] of cache.held){
  if(state.key===key)continue
  tex.image=state.base;tex.needsUpdate=true;cache.held.delete(tex)
 }
 if(!key||autoScale15<.74)return
 const queue=[]
 if(m&&(m.kind==='class'||m.kind==='dorm'))queue.push([atlas15[key],'room'+key],[atlas15[key+'i'],'room'+key+'i'])
 if(!m)queue.push([paints6.get('map'+key),'front'+key])
 for(const [tex,name] of queue){
  if(!tex?.image?.width||cache.held.has(tex)||cache.failed.has(name))continue
  cache.pending=true
  const img=new Image()
  img.decoding='async';img.fetchPriority='low'
  img.onload=()=>{
   cache.pending=false
   if(cache.candidate!==key||img.width>renderer.capabilities.maxTextureSize)return
   cache.held.set(tex,{base:tex.image,key})
   tex.image=img;tex.needsUpdate=true
  }
  img.onerror=()=>{cache.pending=false;cache.failed.add(name)}
  img.src='m20/hd21/'+name+'.png'
  break
 }
}
