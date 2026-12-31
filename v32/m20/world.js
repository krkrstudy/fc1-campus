/* Student kit for Fengcheng No. 1. Local -Z is forward, +Y is up. Units are metres.
 * Geometry is cut from curved cross sections. Limb meshes are attached to a tree
 * of joint pivots, with two-link inverse kinematics for each leg. No network assets.
 */
;(()=>{
 'use strict'
 const kits=new Map(),PI=Math.PI,tau=PI*2,{sin,cos,abs,max,min,acos,atan2,hypot}=Math
 const hip=.923,thigh=.436,shin=.406,ankle=hip-thigh-shin,shoulder=1.377,neck=1.487
 const clamp=(x,a,b)=>min(b,max(a,x)),ease=t=>(t=clamp(t,0,1),t*t*(3-2*t))
// CMU Graphics Lab 35_01, 35_17, 114_07. Local trajectory channels,
// aligned on heel contact; no fetch, callbacks or per-frame pose objects.
const library28=(()=>{
 const {size,stride,scale,data}={"size":48,"stride":21,"scale":[0.000356602,0.000263795,0.000795555,0.001402396,0.00034523,0.000223024,0.00018215,0.002611547,0.001016228,0.015446436,0.003199631,0.00210033,0.01105986,0.000671467,0.002676368,0.001127714,0.015947982,0.003096678,0.002001162,0.011631879,0.000634888],"data":"58Q81axxd9i1HnAAKSwoWyWyDfDW49A71K5lb9eyHWz/JCMpWSSrEuvf5N4307BLYtexHGX+HBwpVSSkGePr5+8x0bErTNmxG179FBUnTyOfIdj37AEo0LMJNNuyGlb9DRAlRyOcKssC8BEg0LfsHd20Gk7+CQghPyKbM74M9SId0rzaBt+4GkX+Bf8cNiKdO7YU/DIc1sPQ7OG+Gjz/A/UXLiGiQ64aBkIY3M3I0eTHGjP/AesUJiGqSqUeEE0Q49nAvunSGisAAOQRHSCzT6EfF1QJ6uW5s+3dGiIAAN8PEyC9UaQfG1cF8PG0sfPoGhoA/9wMCB/IUKseHFkC9/2ysfj1GxIB/9kJ/R7US7QeGlz//gq0rf0BHAoB/tcF8x7hRL8eFl78BRa6pgEOHQIB/tUB6x7vO8sgEmD2DCLFoAUcHvoB/dP84x7+MdYjDWDuEi3WmgkpIPIC/dL43B4NJ+EnCWDnFzXtlg41IeoC/dHy1R8eHewrBV7iHD0GkxJAIuIC/NHtzx8vFPUxAlvgIEMgkBZKI9sD/NHpyR9ADP83/1jcJEg4ixtRJNMD+9LkxB9RBwk8+lTVJ0xNhR9WJMsE+tLhwB9gBBQ/9E/MKFBggSNaJcMG+NTevB9rAx4/7UfGKlJugyZbJbsI9djbuR5yAyQ65zzEK1RxiShbJbMM8d/Zth5zASUx4zDFLFJlkShaJawQ6+fZsx1vACEl5CLJLVBLnilXJaUX4/HZshxo/hob5xHPL08rtChSJKAe2PzbsRth/hMT7P/YME0JzCZKI50nyQbeshpZ/gwM8O/gMEns4yNBIp0vuQ/hsxlR/gcE9d7jLkTa+h43IqA4qhbitxlI/gX7/M7kKj3QFBouIaU/nxvkvBk//wPxBr7oJDPILxgkIaxGlx3mxBk1/wHnELPwHSfAQhYbILVLlxzqzxksAADgF6z3Fhu5TRQQH75NnRnu2hkjAADaG6n7EA+0TxEGHslLpRfz5hobAf/XHKf+CQOyTw37HtVHsBX58hoSAf7UGqQBAva0UwjyHeE/vBX9ABsKAf7SFqIE++q6WgPqHe82yRYBDhwCAv3PEqAK9N7FYP7jHv4s1hgFHB76Av3MDaAS7tPWZvjcHg4i4hoJKR/yAvzKCaAZ6cvtavLVHx4Y7R0NNiHqA/zJBaIe5MMGbezPHy8Q9iISQSLiA/vJAqUg4L0gcOfJH0EJACcWSyPaA/vI/6gk3Lg4dePDH1EFCiwbUyPSBPrI+qwr2bRNe+C/H2ADFjEgVyTKBfnJ9LE02LBgf9y7H2sCIjMkWiTBB/fK7bk61q5ufdq4HnABKTInWyS6CvTOVtK+gsq+UYWEenkJGN1oWXmaa4g8QtKqgcCvVoyBenIFE85jWneccoRIJ9OWgbadWZeCeWkBD8FdWnWfd4FSCNaGhK2QWqOGeV3+DbRWWXOje4FZ59uBiqSUWLGMeFD8DKdOVnGpfoJfyOOGkpqwTMGTd0P7CplGU2+yf4Vmq+6RnJDaNdOddzX6CI07T228foltlPeep4gFI+Wodij7BoQuTGzIe45yhvqtsoMqIPe0dhv7BIEfSWvVd5V0gfq7wYFKJQe+dg79AoEPSGvhcZ1zhPvF0oJlJhbHdwH/AIP/SGzvaqdwj/3K5od3JSLQefME+4XwSG37YbFspP/N+5F/JS3aeuYK9YriRW8IWLxmwAHUEJ99JTbjfNoR7JLUPnAVTshg4QTeJK5sIz7ufc8Z4p3HMXEiRNNYBAXwNb1MJEX7fsUh1ay7IHEwOt9OJQUIRswmK0sJfr0oxr6wDXI+MOpEQgUhVd0EMVAXf7Uvt9Ol+XNMKPQ4WQgyYe/rLlUlf682quic5HRaIfwsag87awLbHVgyf6k+oPuT0HVmHAQgcxY7cRHXBFs9f6RImQyLu3ZyGAoUdR40dRzY6F5Ffp9RlRyFqHd6FRAFbyQveCPVzl5JfpxbkSqBmHh/ExT1ZSozeyzLu15MfZtkjjaBi3l/EBXlVi5Cfja+r15Ne5tsiUGEhHl7DBPVQi5Wf0CvqlxPeZxzhUmLgXl1BxDHJy1qf0qdp1hPeKB5gk6UgnlsAg27CCp6fFOQplJPdqR9gVOfhnhg/gyu5yV/dlyUqE1OdKt/glasjHhS+wyhyB16bmawtEdLcrN/g1u7lHdE+guUqxJvZHDayz5IcL59h2DNnnc3+QmJlAliWXgF3TJGb8p5jGTgqnYp+geDhgZTTn0q4CNEb9Zzk2b0tnYc+gWBgQZFP39K2xRFb+NsnGQGwHYP/AOBhAU7Ln5l2gVHb/BkpmIWx3cB//+CjwM2Gnl32/hKcPxbsV4kz3nzA/uFpAEzBW9/2+tLcglRvVow13rmCvWIwP8s8GF9295JcxZHyVQ64nzZEe2P4fwi3FJs3dJCdCM81k1D733OGeOYBPsQy0NM3MU2dDAy4kVL/n7EIdekJfv4ujQm1bkmdT4p7jxSD3+8Kcm1QvvfqyMEz60Tdkwh+TJZIX+1MLvHWfjOnxHr0qL9dlobAihfMn+vN67bavHFlf7b45fld2YWCx9kQn+pP6Ptc+rFj+/X/I3NeHETEhRoTn6kSJz+deLMi+TYGIa0eXoRGAhrVX2gUZYQb9zRiN3VMoKfen8OHPxsWXycWpEgZdbNhdTLRYGOen8MHO1qWnqbY4wv0bMm8dnFv+PmK04xBRQrHjLF+frly8Mk7tHdxeTnKkgsAgwjGjG++ffuyNce6sz5zefmKUIoAAMZGDC4+/P5yu0W5M4W1OvkKTsl//sNFy+zAOwG0wMR39gs2fDhKDQi//MCFi6wBuMW4BoS3eY52vXeKC0g/+v5FC2vD9gl7i8V3vJA2vreKCYd/+PyEiyyGcwy/UEW4vlF2/3jKSAb/97rDSu2JsI5ClAV5/pJ2wDtKxsZ/9nnByu8Nrs8FlsU7vZK2wT6LRYWANbj/ivER7c7IGQS9vFH3AgHLxAUANTh9CvNWbY5KGsP/+0+4A0TMQsSAdPg6ivZZ7k3L3ANBu4v5RMbMgYQAdLg4yvlcsA0MnQMDPMd7RohMwENAdHg3izzeckxMnYLEvkK9yAlNPwLAdDg3CwBetQuL3cKFf/4BSYpNfcJANDg2ywQeN8rKXcHGATlFSssNvIHANDh3CwgcuonIHYCGQfUJTAuNu0FANHi3SwvavUkFXP8GgnFMzMwN+gD/9Li3iw+Yf8hCHD2GQy7PzYwN+MB/9Pj3yxKWAcg+23wFxCzRjgwNt7//tXj4SxUUAsg7mjrFBSvSTguNtj9/dfj4ytZSQwh42LkERmuSDYqNdP8/Nvj5itZQgsg2VneDx+2RTImNM36++Dj6CpWOwgc0U3aDyfFQSwhM8f5+efk6SlRNAUVyz3cEi/dOyQdMsD69+/l6SlLLgIMyCniFjT5MxoaMbr88vno6ShEKgAEyhPqHDIWLA4ZMbUA6wbs5yc9J//70/3vISgsJwIYL7IG4hXw5Cc2JP/y4ObuIxo5JvkXLrIO1SP24iYvIv/q7tHrIg5AJvEULbQYyS/64ScoH//i/b/qHgdFJesPLLglvzb95ighHP/cCrDrGQZJJeYILL40uDkA7ykcGv/XFqXsEgpKJeL+LMZEszgE+ysWFwDUIJzuCg9HJODzLM9UsjYIBy0RFQDSKJXxARM+IN/oLNpitjQNES8MEwHQL5Dz+hIvG9/fLeZtvTETGDEHEAHPMoz09A0dE9/aLfNzxi8ZHjIBDgHOMor17gcKCd/YLQF10iwfIjP8DAHOL4n26wH4++DXLRBy3SklJTT3CgDNKYn56Pzl6+DYLR9t6SUqJzTxCADNIIr+5/nU2+HZLS5l9SIuKTXsBQDOFY0E5vfFzeLaLTxd/x8yKzXnA//PCJAK5/S7weLbLUhUBx41KzXiAf/Q+5MQ6fCzuuLdLVFNDB42KzXc//7S7pgV7Oyvt+LgLVZGDR82KTTX/f3V454c7+euuOLjLFc/Cx41JjTR+/3Z2aci8eG2u+LlK1Q4CBoxIjPL+vveyFIv/9Kg8QncLBL6A+EGAjLQQ9Uax2MvANK54QzcLA/7A9oE/DHVTMskzG8sAdHU1Q3dLQ38AtUC+TDbVcUq1HcoAtHqzg7hLgr+AdIA+C/hW8Qt3XsmBNP9yg7nLwf/AM/99i/oX8Uv6H4mB9YPxw3uMQQBAMz69S/vYMkw838nCdkhxwv1MgEC/8v49C/4Xs4w/X4pDN0yyAn+NP4E/8r38y8AWdMxB30sDuNBywcINvsG/8r28S8JUtoyEHouEOhPzQUSN/gHAMr07y8SSuE0GXYvEe5azwMcOPUJAMv07TAcQeg4InEsEvVd0AImOfELAczz6zAlN+87K2snE/tY0AEuOu4MAc7z6jAtLfU+MmQfEgFPzgE2OuoOAtDz6DA0JftANVwYEQdEywE8O+cQAtLz6DA4Hv8/NFIPDw4zxwJAO+QSAtXz6DE6GAE7LkcHDRQawwNCOuAUAdnz6DE5EwE1JTn+Chz+wgRBOtwW/97z6DE2DgEsGSn2ByThxQY9OtkZ/OT16TAyCv8iCxfvBSvGzAc2OdUd+ev36DAsBv0Y+gPpAzCu1AgsONIh9fL56C8nAvsN6e/kAjKb3QghN88n7/n95i4h//wC29rcAjGP6ggVNs4u6AIB5C0b/P/2z8PVAS+Q+wcKNc823g0F4iwX+gLqyK7RAS6gDwYCNNJA0hkJ4CsT+gPgx53RAC65HwX8M9ZJyCIL3ysQ+gPYzJHU/y/UKwL5MtxRwigN4SsN/ALT1InY/i/qMgD3MeJXwCsN5CwK/gHP3YXa/C39Nv31MelawiwN6S4H/wDM6ILa+SoPOfr0MPBbxi0M7y8EAQDJ84HZ9ychOfjzMPhZyy4L9jEBAwDI/YLX9CMyOPfxMQBV0S4J/jP+BP/HB4PU8h1BNfXvMQlP2C8HBzT7Bv/HEIbS8BhPM/TtMRJH3zEFEDb4CADHGYrR7xJaMfPrMRs+5zUDGjf0CQDIIo/U7gtdMPPpMSQ07jgCIjjxCwHJK5XZ7QVYMPPnMSwr9TsBKjjtDQHLMpzh7v9PMvPmMjIj+zwBMDnqDwLNNaTo7/lENfPlMjcc/zwBNjnmEALQNK7x8fIzOfLlMjgXATgCOjnjEwLTLrn58+waPfPlMjcSATIDOzjfFQHXJccC9uT+PvPmMjQNASkEOzjbGP/cGdcK+dzhO/TmMjAJ/yAGNzjXG/zjC+kR+9XGNPbmMSsG/RcHMTfUHvnq+v0X/dCuLPnlMCYC+w0IKDbQI/Xx6REc/s6bI/3kLyD//AIIHjXOKfD52yYk/s+PFgHhLhr8//YIEzTMMOkCzz0r/9GQBQXfLRb6AusHCTPNOd8O"}
 const bytes=atob(data),samples=new Float32Array(bytes.length),len=size*stride
 for(let i=0;i<samples.length;i++)samples[i]=(bytes.charCodeAt(i)<<24>>24)*scale[i%stride]
 return function sample28(o,phase){
  const f=phase*size,i=Math.floor(f),u=f-i,j=i*stride,k=(j+stride)%len
  const h=o.v,step=o.stair,offset=step>0?2*len:3*len,m=abs(step),run=o.run
  const prev=(j+len-stride)%len,next=(k+stride)%len
  const r=.5*u*(1-u),left=-r*(1-u),right=-r*u
  const from=(1-u)+r*(2-3*u),to=u+r*(3*u-1)
  for(let t=0;t<stride;t++){
   const x=j+t,y=k+t,l=prev+t,d=next+t
   const a=samples[l]*left+samples[x]*from+samples[y]*to+samples[d]*right
   const b=samples[l+len]*left+samples[x+len]*from+samples[y+len]*to+samples[d+len]*right
   const c=a+(b-a)*run
   h[t]=m>0?c+(samples[l+offset]*left+samples[x+offset]*from+samples[y+offset]*to+samples[d+offset]*right-c)*m:c
  }
 }
})()
 window.gaitSchool31=library28
 let cloth
 function tailor(T,id,hero,look){
  const polo=look?.uniform===0,padded=look?.uniform===2
  const ink16=padded?0x10274b:0x214276
  const panel16=polo?0xe9ebeb:padded?0x134788:0x1466a8
  const white16=padded?0xd8e5ea:0xe8eaeb
  const tone16=look?.skin??id
  const V=(x,y,z)=>new T.Vector3(x,y,z)
  const ink=0x14243f,blue=0x223974,
   paper=0xfffdf6,white=0xf6f6f0,cool=0xd8dfe1,steel=0x94a1ac,sole=0xe5e4df,
   metal=0xccd0cf,wine=0xa32939,brass=0xe9b86f,umber=0x593a2a,
   skin=[0xf2ba90,0xffd0ad,0xecb58d,0xf5c4a4,0xf1b48b,0xffceaa][tone16],
   hair=[0x282529,0x322829,0x282324,0x231f23,0x382826,0x26252a][id]

  const phone27=!!mobile||!!window.FCStart20?.safe||look?.rival27
  const low27=phone27&&(window.low4||window.FCStart20?.safe||look?.rival27)
  const lod27=(a,b,c)=>low27?a:phone27?b:c
  const small28=hero&&!!window.FCStart20?.safe
  const n=small28?12:hero?lod27(16,24,42):10,n2=small28?8:hero?lod27(10,14,24):7,step=hero?lod27(4,6,9):4

  let bind27
  function ringKnit27(rows,pivot,upper,part,side,clothColor){
   const bare=part===2,leg=part===0
   const seam=leg?.080:bare?.0484:.073
   const depth=leg?.081:bare?.0487:.075
   const anchor=upper?-pivot:0
   const length=leg?.154:bare?.089:.13
   const weights=[],steps=bare?n2:small28?6:Math.max(10,n2-2),start=xyz.length/3
   const angles=[]
   // Both strips of the outseam are part of the cloth, including the bend.
   // Shared vertices prevent the white stripe hovering over the knee.
   if(!bare)angles.push(-.218,-.173,-.086,-.044,.044,.086,.173,.218)
   for(let i=0;i<steps;i++)angles.push(bare?tau*i/steps:.218+(tau-.436)*(i+1)/(steps+1))
   const count=angles.length
   const cut=leg?.16:bare?.05:.112
   const profile=rows.filter(row=>upper?row[0]>anchor+cut:row[0]<-cut)
   const band=(bare?[0,.012,.03,.047]:leg?[0,.016,.033,.049,.066,.084,.105,.131,.156]:[0,.016,.033,.049,.066,.084,.105]).map((y,i)=>{
    const d=upper?y:-y
    const gather=bare?0:[0,.0013,-.0008,.0021,-.001,.0006,0,0,0][i]*(upper?.71:1)
    const slope=leg?(upper?.028:-.064):(upper?.014:-.047)
    const taper=leg?(upper?.056:-.056):(upper?.071:-.078)
    return [anchor+d,seam+gather+slope*y,depth+gather+taper*y,0,leg?.011*ease(-d/.155):0]
   })
   const cuts=small28&&!bare?band.filter((r,i)=>i===0||i===2||i===4||i===6||i===8):band
   const sorted=upper?cuts.concat(profile):profile.concat(cuts.reverse())
   for(let k=0;k<sorted.length;k++){
    const [y,w,d,x=0,z=0]=sorted[k],delta=y-anchor,h=abs(delta)
    const exposure=bare?0:ease((.152-h)/.11)
    if(h<length)weights.push([start+k*count,.5*(1-ease(h/length)),h<.0001])
    for(let j=0;j<count;j++){
     const a=angles[j],u=cos(a)*side,v=sin(a)*side
     const diagonal=delta*86+u*2.61+v*1.74
     const fold=sin(diagonal)+.42*sin(diagonal*1.77+side)+.34*cos(diagonal*.57-a)
     const stretch=1+(bare?.004:.016)*cos(5*a+delta*8.451)+.019*fold*exposure
     const hem=!bare&&((leg&&!upper&&y<-.286)||(!leg&&!upper&&y<-.163))
     const pad28=padded&&part===1?(.079-.039*cos(76.6*delta+1.6*v))*(upper?ease((.031-y)/.087):ease((y+.23)/.088)):0
     const twist28=!bare?.024*sin(5*a+21*delta+side*1.34)*ease(h/.19):0
     const r=stretch+(hem?.027*sin(122*y+u*4.21):0)+twist28+pad28
     const shade=.977+.049*u*side+(bare?.012:.016)*v+.035*exposure*fold
     const tape=!bare&&j<8&&(j===1||j===2||j===5||j===6)
     const tone=tape&&w>.034?0xf1f5fb:clothColor
     vertex(x+w*u*r,y,z+d*v*r,tone,shade)
     if(k)ring(start+(k-1)*count,j,count)
    }
   }
   bind27={weights,count,upper,anchor}
  }
  function storeSkin27(g){
   if(!bind27)return
   const b=g.drape27=bind27
   bind27=null
   const {position:p,normal:n}=g.attributes
   b.first=b.weights[0][0]*3
   b.last=(b.weights[b.weights.length-1][0]+b.count)*3
   // Identical seam normals on both halves, in the rest frame.
   for(const [base,w,seam] of b.weights)if(seam)for(let k=base;k<base+b.count;k++){
    const x=p.getX(k),z=p.getZ(k),len=hypot(x,z)||1
    n.setXYZ(k,x/len,0,z/len)
   }
   b.V=p.array.slice(b.first,b.last)
   b.N=n.array.slice(b.first,b.last)
   g.boundingSphere.radius+=.054
  }

  function jersey27(rows,c){
   const out=[],steps=padded?lod27(.02,.012,.009):lod27(.039,.021,.014)
   for(let j=0;j<rows.length-1;j++){
    const a=rows[j],b=rows[j+1],N=Math.ceil((b[0]-a[0])/steps)
    for(let k=0;k<N;k++)out.push(a.map((t,i)=>t+(b[i]-t)*k/N))
   }
   out.push(rows[rows.length-1])
   const base=xyz.length/3
   for(let h=0;h<out.length;h++)for(let j=0;j<n;j++){
    const [y,w,d]=out[h],a=tau*j/n,u=cos(a),v=sin(a)
    const placket=ease((abs(u)-.027)/.31)
    const zone=ease((1.344-y)/.184)*ease((y-.876)/.093)
    const tension=placket*zone
    const fold=sin(y*53+abs(u)*4.61+v+u*.587)+.61*cos(92*y-2.65*u+abs(v))+.23*sin(22*y+7*a)
    // V28 side tension curves and soft diagonal folds at the pockets.
    const side=ease((abs(u)-.59)/.33),bias=sin(43*y+u*2.4-v*1.73)
    const welt=.5-.5*cos(77.57*(y-.88)+.43*u*u-.21*v)
    const loft=padded?(.038+.058*welt)*ease((y-.86)/.044)*ease((1.372-y)/.071):0
    const fullness=1+.014*cos(4*a-y*16)+tension*(.028*fold+.029*side*bias)+loft
    const light=.989+.024*cos(3*a+2.8*y)+.035*fold*tension-.13*ease((y-1.279)/.071)
    
    const edge=side*ease((1.36-y)/.059)*ease((y-.89)/.037)
    const x=w*Math.sign(u)*abs(u)**.86*fullness,z=d*Math.sign(v)*abs(v)**.87*fullness
    const shade28=light*(1-.129*edge-.068*ease((.936-y)/.042))*(padded?.904+.105*welt:1)
    vertex(x,y,z,padded&&abs(u)>.91?0x2a578d:c,shade28)
    if(h)ring(base+(h-1)*n,j,n)
   }
  }

  let xyz=[],rgb=[],idx=[]
  const fibres20=new WeakMap()
  function tangent20(x,y,z,spec){
   if(!look)return
   if(!fibres20.has(xyz))fibres20.set(xyz,[])
   let buf=fibres20.get(xyz),n=(xyz.length/3-1)*4
   buf[n]=x;buf[n+1]=y;buf[n+2]=z;buf[n+3]=spec
  }
  function vertex(x,y,z,c,k=1){
   xyz.push(x,y,z)
   rgb.push((c>>16&255)*k/255,(c>>8&255)*k/255,(c&255)*k/255)
  }
  function finish(y=0){
   if(look)for(let i=0;i<xyz.length;i+=3){
    const x=xyz[i],h=xyz[i+1],z=xyz[i+2],r=rgb[i],g=rgb[i+1],b=rgb[i+2]
    if(r>.3||b<r*1.3||b<.32)continue
    const u=.973+.042*sin(h*42+x*31-z*32)+.027*cos(h*79-z*35+x*59)
    rgb[i]*=u;rgb[i+1]*=u;rgb[i+2]*=u
   }
   if(y)for(let i=1;i<xyz.length;i+=3)xyz[i]-=y
   const g=new T.BufferGeometry()
   g.addAttribute('position',new T.Float32BufferAttribute(xyz,3))
   g.addAttribute('color',new T.Float32BufferAttribute(rgb,3))
   if(look){
    const buf=new Float32Array(xyz.length/3*4),extra=fibres20.get(xyz)
    if(extra)for(let i=0;i<extra.length;i++)buf[i]=extra[i]||0
    g.addAttribute('strand20',new T.BufferAttribute(buf,4))
   }
   g.setIndex(idx);g.computeVertexNormals();g.computeBoundingSphere();storeSkin27(g)
   xyz=[];rgb=[];idx=[];return g
  }
  function ring(base,j,N){
   let a=base+j,b=base+(j+1)%N
   idx.push(a,a+N,b,b,a+N,b+N)
  }
  // height, radii, centre x/z, optional vertex shade. Smooth planar cloth panels.
  function shape(rows,c,N=n,power=1,ripple=0){
   let base=xyz.length/3
   const powerOf=t=>Math.sign(t)*abs(t)**power
   rows.forEach(([y,w,d,x=0,z=0,k=1],i)=>{
    for(let j=0;j<N;j++){
     const a=tau*j/N,f=sin(4*a+y*7)*.52+cos(7*a-y*4)*.48,r=1+ripple*f
     vertex(x+powerOf(cos(a))*w*r,y,z+powerOf(sin(a))*d*r,c,k*(1+ripple*f*2.1))
     if(i)ring(base+(i-1)*N,j,N)
    }
   })
  }
  function oval(x,y,z,w,h,d,c,N=hero?10:6,s=hero?6:4){
   let rows=[]
   if(phone27){N=min(N,small28?6:low27?7:12);s=min(s,small28?3:low27?4:7)}
   for(let j=0;j<=s;j++){
    const t=PI*(j/s-.5)
    rows.push([y+h*sin(t),w*cos(t),d*cos(t),x,z,.93+.07*sin(t)])
   }
   shape(rows,c,N)
  }
  function patch(x,y,z,w,h,d,r,c,N=hero?20:8){
   let rows=[]
   if(small28&&min(w,h)<.06||low27&&min(w,h)<.023){
    const k=xyz.length/3
    for(let t of [-1,1])for(let [u,v] of [[1,1],[-1,1],[-1,-1],[1,-1]])
     vertex(x+w*u,y+h*t,z+d*v,c,.94+.06*t)
    for(let j=0;j<4;j++)ring(k,j,4)
    idx.push(k,k+1,k+2,k+2,k+3,k,k+4,k+6,k+5,k+6,k+4,k+7)
    return
   }
   N=min(N,lod27(8,12,32))
   for(let [t,m] of [[-h,0],[-h,.001],[-h+r*.27,.7],[-h+r,1],[h-r,1],[h-r*.27,.7],[h,.001],[h,0]])
    rows.push([y+t,m===0?0:w-r*(1-m),m===0?0:d*(.49+.51*m),x,z,.96+t*.06/h])
   shape(rows,c,N,.36)
  }
  // Tubes retain a continuous normal frame along their centreline, including bends.
  function line(points,rad,c,N=step){
   N=min(N,small28&&rad<.009?3:lod27(4,6,14))
   const base=xyz.length/3,P=points.map(a=>V(...a))
   let u=V(0,0,1)
   for(let j=0;j<P.length;j++){
    const a=P[j],axis=P[min(j+1,P.length-1)].clone().sub(P[max(j-1,0)]).normalize()
    if(abs(u.dot(axis))>.993)u.set(1,0,0)
    if(abs(u.dot(axis))>.993)u.set(0,1,0)
    u.addScaledVector(axis,-u.dot(axis)).normalize()
    const v=V().crossVectors(u,axis),r=points[j][3]??rad
    for(let i=0;i<N;i++){
     let t=i*tau/N,dx=cos(t)*r,dy=sin(t)*r
     vertex(a.x+u.x*dx+v.x*dy,a.y+u.y*dx+v.y*dy,a.z+u.z*dx+v.z*dy,c,points[j][4]??1)
     if(j)ring(base+(j-1)*N,i,N)
    }
   }
  }
  function crest(x,y,z,r,side=1){
   const d=(u,v,s)=>[x+u*r,y+v*r,z+side*s*r]
   oval(x,y,z,r,r,r*.15,ink,16)
   oval(...d(0,.06,.077),r*.94,r*.89,r*.143,wine,16)
   oval(...d(0,0,.155),r*.78,r*.72,r*.108,white,16)
   oval(...d(0,-.32,.23),r*.86,r*.32,r*.09,blue,16)
   if(hero){
    for(let j of [-1,0,1]){
     let h=j===0?.19:.10
     line([d(.42*j,-.11,.28),d(.42*j,h,.28)],r*.072,ink,6)
     line([d(.42*j-.2,h,.28),d(.42*j+.2,h,.28)],r*.05,ink,6)
    }
    oval(...d(0,.44,.258),r*.1,r*.1,r*.059,wine,8)
    line([d(-.47,-.33,.32),d(.47,-.33,.32)],.0014,white,4)
   }
  }
  // School warm-up jacket. Side gussets, ribbed collar, hem and zip.
  jersey27([[.821,0,0],[.826,.162,.104],[.871,.184,.116],[.89,.203,.132],[.902,.204,.129],[.923,.201,.129],[.96,.194,.122],[.985,.19,.12],[1.06,.17,.114],[1.16,.172,.116],[1.288,.194,.127],[1.35,.213,.121],[1.393,.194,.099],[1.436,.092,.078],[1.445,.057,.057]],look?white16:white)
  shape([[.821,.172,.109],[.831,.181,.114],[.877,.198,.127],[.888,.2,.129]],polo?paper:ink,n,.83,.016)
  for(let y of [.835,.855])shape([[y,.186+(y-.835)*.4,.119+(y-.835)*.31],[y+.007,.189+(y-.835)*.4,.122+(y-.835)*.31]],paper,n,.83,.016)
  // Each half of the turn-down collar is a two-sided graded cloth patch with a
  // rolled edge. Even at low camera angles there is fabric under the fold.
  shape([[1.336,.221,.123],[1.362,.224,.124],[1.384,.214,.119],[1.403,.186,.107],[1.42,.142,.097],[1.433,.102,.085],[1.44,.063,.067],[1.437,0,0]],look?panel16:blue,n,.855)
  shape([[1.392,.071,.066,0,.004,.886],[1.442,.063,.058,0,.003,.827],[1.479,.054,.054,0,.004,.789],[1.521,.056,.059,0,.007,.749],[1.535,.054,.058,0,.009]],skin,n2)
  const band20=polo?0x233856:0x154680
  shape([[1.41,.08,.083],[1.421,.085,.084],[1.443,.075,.073],[1.454,.066,.065],[1.455,.065,.064],[1.453,.059,.058],[1.447,.056,.054]],band20,n,.95)
  if(!polo){
   shape([[1.432,.082,.079],[1.435,.081,.078]],0xe2e7ee,n,.95)
   shape([[1.439,.079,.076],[1.446,.076,.073]],white,n,.95)
   shape([[1.447,.073,.073],[1.451,.071,.07]],0x306199,n,.95)
  }
  for(let side of [-1,1]){
   const P=polo?[
    [[.005,1.424,-.093],[.001,1.39,-.127],[.004,1.355,-.135]],
    [[.026,1.44,-.077],[.041,1.397,-.119],[.054,1.348,-.134]],
    [[.053,1.452,-.046],[.073,1.42,-.096],[.103,1.383,-.111]],
    [[.066,1.455,-.009],[.091,1.436,-.033],[.124,1.41,-.055]],
    [[.054,1.454,.041],[.081,1.432,.054],[.106,1.413,.073]],
    [[.027,1.454,.061],[.039,1.433,.081],[.056,1.415,.103]],
    [[0,1.454,.065],[0,1.432,.083],[0,1.417,.103]]
   ]:[
    [[.004,1.423,-.096],[.002,1.393,-.126],[.005,1.352,-.134]],
    [[.027,1.445,-.078],[.035,1.406,-.115],[.046,1.373,-.13]],
    [[.058,1.456,-.041],[.076,1.428,-.084],[.094,1.401,-.102]],
    [[.067,1.457,-.013],[.078,1.44,-.037],[.115,1.419,-.054]],
    [[.058,1.455,.038],[.068,1.44,.05],[.096,1.419,.074]],
    [[0,1.455,.065],[0,1.438,.078],[0,1.423,.096]]
   ]
   const tracks=[0,1,2].map(j=>new T.CatmullRomCurve3(P.map(row=>V(side*row[j][0],row[j][1],row[j][2]))))
   function at(t,u){
    const [a,b,c]=tracks.map(o=>o.getPoint(t))
    return a.multiplyScalar((1-u)**2).addScaledVector(b,2*(1-u)*u).addScaledVector(c,u*u)
   }
   const bands=polo?[[0,.52,paper],[.52,.583,ink],[.583,.706,white],[.706,.834,ink],[.834,1,paper]]:[[0,.375,0x113968],[.375,.426,cool],[.426,.786,ink16],[.786,.891,paper],[.891,1,0x1765a9]]
   const n20=small28?(polo?8:6):lod27(8,16,32)
   for(const [lo,hi,col] of bands)for(const rev of [false,true]){
    const start=xyz.length/3
    for(let i=0;i<=n20;i++)for(let j=0;j<3;j++){
     const t=i/n20,u=lo+(hi-lo)*j*.5,p=at(t,u)
     vertex(p.x,p.y,p.z,col,rev?.756:.896+.14*u)
     const k=start+3*i+j
     if(i&&j){
      if((side>0)===rev)idx.push(k-4,k-1,k-3,k-3,k-1,k)
      else idx.push(k-4,k-3,k-1,k-3,k,k-1)
     }
    }
   }
   for(let u of [0,1]){
    let path=[]
    for(let j=0;j<=n20;j++)path.push(at(j/n20,u).toArray())
    line(path,u?.0015:.0019,polo?(u?cool:paper):ink16,6)
   }
  }
  if(polo){
   patch(0,1.329,-.133,.0168,.052,.003,.002,white,20)
   for(let i=0;i<3;i++){
    const y=1.349-.03*i
    oval(0,y,-.138,.0056,.0056,.0021,cool,16,7)
    for(let s of [-1,1])oval(.0017*s,y,-.14,.0008,.0008,.0006,ink,6,4)
   }
  }

  for(let s of [-1,1]){
   if(!look)line([[s*.171,.878,0,.051],[s*.17,.932,0,.05],[s*.144,1.057,0,.048],[s*.159,1.25,.002,.053],[s*.173,1.338,0,.059]],.042,look?panel16:blue,n2)
   line([[s*.153,1.034,-.075],[s*.14,.971,-.102],[s*.105,.911,-.123]],.0045,steel)
   if(hero){
    line([[s*.087,.954,-.119,.0003],[s*.145,.943,-.101,.005],[s*.182,.916,-.079,.0003]],.005,cool)
    line([[s*.195,1.355,.046],[s*.148,1.39,.098],[s*.071,1.421,.081]],.0057,white)
    line([[s*.141,.963,-.111],[s*.134,.946,-.12]],.005,metal)
   }
  }
  if(!polo&&!(small28&&padded))line([[0,.821,-.119],[0,.92,-.136],[0,1.04,-.116],[0,1.16,-.118],[0,1.29,-.132],[0,1.398,-.104]],.004,steel)
  if(!polo&&!(small28&&padded))oval(0,1.318,-.137,.009,.02,.006,metal)
  if(!look)crest(-.081,1.284,-.122,.035,-1)
  if(padded){
   // Quilted hood folds back into a shaded navy channel. The raised front
   // collar leaves the neck and cheek free of the padded shell.
   shape([[1.322,.131,.065,0,.065,.75],[1.344,.154,.088,0,.061,.84],
    [1.396,.184,.106,0,.062],[1.445,.16,.102,0,.061],[1.477,.116,.09,0,.057],
    [1.482,.089,.078,0,.052,.85],[1.456,.079,.069,0,.041,.64],[1.397,0,0,0,.041,.55]],0x1b4a85,n,.84,.026)
   for(let s of [-1,1]){
    line([[s*.028,1.39,-.112,.012],[s*.096,1.431,-.057,.017],[s*.126,1.458,.02,.019],
      [s*.099,1.476,.084,.018],[0,1.481,.12,.014]],.013,0x193864)
    line([[s*.04,1.398,-.121],[s*.054,1.372,-.133],[s*.046,1.335,-.136]],.0024,paper,6)
    oval(s*.046,1.334,-.136,.0047,.008,.0041,ink,8,4)
    line([[s*.146,1.047,-.096],[s*.13,.986,-.114],[s*.099,.923,-.132]],.007,ink16)
   }
   line([[0,.848,-.132],[0,.92,-.147],[0,1.049,-.129],[0,1.162,-.132],[0,1.294,-.143],[0,1.39,-.125]],.009,ink16)
   line([[0,.848,-.14],[0,.92,-.155],[0,1.049,-.137],[0,1.162,-.14],[0,1.294,-.151],[0,1.39,-.133]],.0027,steel,5)
   patch(0,1.304,-.154,.007,.018,.003,.003,steel,8)
  }
  // Binding keeps the waist closed while the hips twist beneath the jacket.
  shape([[.808,0,0],[.809,.166,.089],[.835,.179,.104],[.84,.176,.098]],blue,n,.83)
  if(look){
   for(let s of [-1,1]){
    // Shoulder seams, double cuff topstitching, piping and side tabs.
    line([[s*.125,1.423,.029,.0009],[s*.158,1.407,.059,.0013],[s*.18,1.385,.082,.0017],[s*.185,1.343,.09,.001]],.0016,polo?cool:ink16,6)
    line([[s*.086,1.423,-.049,.001],[s*.128,1.408,-.075,.0026],[s*.178,1.381,-.087,.0021],[s*.21,1.353,-.091,.001]],.0024,polo?cool:white)
    if(!look)line([[s*.056,1.427,-.082,.001],[s*.087,1.399,-.095,.004],[s*.093,1.379,-.109,.001]],.002,ink16)
    line([[s*.185,.908,-.068,.001],[s*.158,.937,-.101,.003],[s*.149,.953,-.108,.001]],.002,metal)
   }
   if(!polo&&!(small28&&padded)){
    line([[0,.838,-.124],[0,.92,-.142],[0,1.04,-.124],[0,1.17,-.126],[0,1.29,-.136],[0,1.4,-.111]],.0043,metal)
    if(!low27)for(let k=0;k<32;k++){
     let y=.946+k*.01,z=-.122-.014*Math.abs(y-1.08)/.19
     line([[-.005,y,z],[.005,y+.002,z]],.00113,steel,5)
    }
    patch(0,1.298,-.144,.0058,.014,.002,.003,ink,10)
   }
  }
  if(look){
   for(let side of [-1,1]){
    const c=side
    if(!low27)for(let j=0;j<7;j++){
     const t=j/7
     line([[c*(.117+.036*t),.91+t*.094,-.119+t*.028],[c*(.12+.036*t),.917+t*.094,-.118+t*.028]],.00091,0x596979,6)
    }
    if(!polo){
     if(!low27)for(let i=0;i<16;i++){
      const u=i/16
      line([[c*.008,1.035+.256*u,-.121-.013*u],[c*.008,1.043+.256*u,-.121-.013*u]],.00092,0x959dac,5)
     }
     line([[c*.178,1.33,-.086],[c*.161,1.348,-.101],[c*.108,1.372,-.112],[c*.091,1.402,-.085]],.0029,white,8)
     line([[c*.171,1.301,-.075,.0001],[c*.153,1.283,-.086,.0029],[c*.127,1.212,-.099,.0031],[c*.091,1.201,-.111,.0001]],.002,0xdde3e2,6)
    }
   }
   if(!polo&&!(small28&&padded)){
    line([[-.007,1.306,-.142],[-.007,1.286,-.149],[.007,1.286,-.149],[.007,1.306,-.142]],.0024,0x5c666c,7)
    patch(0,1.277,-.149,.0078,.012,.003,.001,ink,8)
    for(let k=-8;k<=8;k++){
     const x=.011*k
     line([[x,.834,-.116+.028*abs(k)/8],[x,.87,-.127+.018*abs(k)/8]],.0008,0x48647b,5)
    }
   }
  }

  const body=finish(hip)
  if(look){
   const P=body.attributes.position,B=body.hem27=[]
   for(let j=0;j<P.count;j++){
    const x=P.getX(j),y=P.getY(j),z=P.getZ(j)
    if(y>=.088)continue
    const w=ease((.088-y)/.167)*.875
    B.push([j,x,y,z,w,ease((x+.052)/.104)])
   }
  }
  const girl17=look?.gender===1
  let tail19,eye19,iris19,lips20,brows20,fringe20
  function separated19(fn,y,z){
   const hold=[xyz,rgb,idx]
   xyz=[];rgb=[];idx=[];fn()
   const result=finish(y);result.translate(0,0,-z)
   ;[xyz,rgb,idx]=hold
   return result
  }
  // One continuous surface from the oval of the cheek through the bridge and chin.
  const jaw=(girl17?.94:.989)*(look?.face===2?1.023:look?.face===0?.969:1),fw=look?.face===2?1.022:look?.face===0?.972:1
  const rows20=[
   [1.488,.0012,.0022,-.078],[1.491,.022,.026,-.067],[1.502,.041*jaw,.054,-.049],
   [1.516,.057*jaw,.069,-.04],[1.531,.069*jaw,.083,-.03],[1.55,.08*fw,.096,-.019],
   [1.569,.0885,.105,-.012],[1.59,.0925,.11,-.006],[1.612,.0945,.111,-.004],
   [1.644,.098,.116,.001],[1.679,.096,.109,.006],[1.706,.084,.097,.009],
   [1.728,.061,.076,.009],[1.742,.031,.039,.01],[1.747,.0001,.0001,.01]]
  function profile20(y){
   let i=0;while(i<rows20.length-2&&y>rows20[i+1][0])i++
   const a=rows20[i],b=rows20[i+1],c=rows20[max(0,i-1)],d=rows20[min(i+2,rows20.length-1)],h=b[0]-a[0]
   const u=clamp((y-a[0])/h,0,1)
   return [1,2,3].map(k=>(1-u*u*(3-2*u))*a[k]+u*u*(3-2*u)*b[k]+
    u*(1-u)*h*((1-u)*(b[k]-c[k])/(b[0]-c[0])-u*(d[k]-a[k])/(d[0]-a[0])))
  }
  const bell20=(x,y,a,b,w,d)=>Math.exp(-(((x-a)/w)**2+((y-b)/d)**2))
  function relief20(x,y){
   const u=abs(x)
   return .0038*bell20(u,y,.041,1.595,.029,.015)-.0025*bell20(u,y,.038,1.616,.03,.011)
    -.0035*bell20(u,y,.046,1.57,.026,.023)-.0028*bell20(x,y,0,1.534,.024,.012)
    +.00123*bell20(u,y,.025,1.537,.008,.009)-.00169*bell20(u,y,.007,1.547,.006,.008)
    -.0081*bell20(x,y,0,1.584,.0103,.034)-.0103*bell20(x,y,0,1.566,.0106,.0094)
    -.0036*bell20(u,y,.009,1.563,.005,.0044)+.0012*bell20(x,y,0,1.552,.002,.004)
  }
  const faceZ20=(x,y)=>{
   const [w,d,z]=profile20(y)
   return z-d*max(0,1-abs(x/w)**2.38)**.46+relief20(x,y)
  }
  const N20=small28?30:hero?lod27(40,60,108):32,H20=small28?26:hero?lod27(40,58,100):34
  for(let l=0;l<=H20;l++){
   const y=small28?(l<=20?1.488+.138*l/20:1.626+.121*(l-20)/6):1.488+.259*l/H20,[w,d,z]=profile20(y)
   for(let i=0;i<N20;i++){
    const angle=i*tau/N20,a=angle-.473*sin(angle),s=sin(a),co=cos(a)
    const x=w*Math.sign(s)*abs(s)**(co>0?.84:1)*(1-.017*bell20(abs(s),y,.84,1.548,.4,.032))
    let depth=co>0?z-d*co**.92+relief20(x,y):z-d*co
    const flush=co<0?0:bell20(abs(x),y,.051,1.568,.021,.015)
    const shade=co<0?0:bell20(abs(x),y,.04,1.602,.024,.007)
    const shade2=co<0?0:bell20(x,y,0,1.558,.011,.0032)+.5*bell20(x,y,0,1.527,.017,.004)
    vertex(x,y,depth,skin,(.92+.08*ease((y-1.49)/.071))*(.976+.028*co))
    const k=rgb.length-3
    const lip29=co>0?bell20(x,y,0,1.538,.022,.006):0
    rgb[k+1]*=1-.075*lip29;rgb[k+2]*=1-.043*lip29
    rgb[k]*=1+.031*flush-.092*shade-.08*shade2
    rgb[k+1]*=1-.054*flush-.146*shade-.149*shade2
    rgb[k+2]*=1-.026*flush-.141*shade-.171*shade2
    if(l)ring((l-1)*N20,i,N20)
   }
  }
  for(let j=1;j<N20-1;j++)idx.push(0,j,j+1)
  for(let s of [-1,1]){
   oval(s*.095,1.578,-.0008,.0155,.03,.017,skin,20,12)
   oval(s*.104,1.577,-.014,.0065,.015,.003,0xd68f76,16,8)
   line([[s*.094,1.59,-.01,.001],[s*.102,1.596,-.015,.0021],[s*.109,1.587,-.014,.0022],[s*.109,1.576,-.014,.0019],[s*.103,1.569,-.015,.0013]],.0017,skin)
   oval(s*.0069,1.5615,faceZ20(s*.0069,1.5615)-.0006,.0024,.00065,.0007,0xa66754,12,6)
  }
  const lipsFn=()=>{
   for(const [h,rad,color] of [[-.0024,.00152,girl17?0xd78879:0xd59783],[.0013,.00117,girl17?0xc87971:0xbd8269],[0,.00094,0x824a42]]){
    const path=[]
    const lipN=small28?10:lod27(14,22,30)
    for(let j=0;j<=lipN;j++){
     let t=j*2/lipN-1, x=(girl17?.0198:.0213)*t,y=1.5374+.00262*t*t+h*(1-t*t)-.00029*cos(t*9.52)+.00028*t
     path.push([x,y,faceZ20(x,y)-.00183-(h===0?.00081:0),rad*(.021+(1-t*t)**.6)])
    }
    line(path,rad,color,7)
   }
  }
  lips20=separated19(lipsFn,neck,0)
  brows20=separated19(()=>{
   for(let s of [-1,1]){
    let pts=[],b=look?.brow===1
    for(let i=0;i<=21;i++){
     const t=i/21,x=s*(.0193+.0491*t),y=1.6169+.0042*sin(t*2.92)+.00046*s-(b?.003:.00035)*cos(3.7*t)-.0018*t
     pts.push([x,y,faceZ20(x,y)-.0014,max(.00008,(girl17?.00224:.00287)*(1-.69*t*t)*(.43+.57*ease(t/.23))*(1-ease((t-.76)/.24)))])
    }
    line(pts,.0023,b?0x382932:0x463435,8)
    if(!small28)for(let k=1;k<16;k+=2){
     const [x,y,z,r]=pts[k]
     line([[x-s*.001,y-r,z,.0003],[x+s*.004,y+r*.76,z-.0004,.00009]],.00035,0x5f443a,5)
    }
   }
  },neck,0)
  if(look?.face===2)oval(.052,1.575,faceZ20(.052,1.575)-.0008,.00137,.00134,.0007,0x875c46)
  const eyeW=girl17?.0172:.0164,eyeH=girl17?.00753:.00658
  // The white, lash line and iris share a common curved front to avoid floating eyes.
  const ey20=(x,t)=>1.5942+.0013*x+t*eyeH*max(0,1-x*x)**.72
  const glassZ20=(x,t)=>faceZ20(x,1.595)-.0021-.0029*(1-t*t)
  eye19=separated19(()=>{
   for(let s of [-1,1]){
    const start=xyz.length/3,upper=[],lower=[],crease=[]
    const nx=small28?10:lod27(14,22,32),ny=lod27(4,6,8)
    for(let j=0;j<=ny;j++)for(let i=0;i<=nx;i++){
     const t=(i*2/nx-1)*s,u=j*2/ny-1,x=s*(.0368+eyeW*t),y=ey20(t,u),z=glassZ20(x,t)
     vertex(x,y,z,0xf5ede4,.982-.158*max(0,u))
     const k=start+(1+nx)*j+i
     if(i&&j)idx.push(k-nx-2,k-1,k-nx-1,k-nx-1,k-1,k)
     const f=(1-t*t)**.65
     if(j===ny){
      upper.push([x,y,z-.0017,.00032+(girl17?.00142:.00104)*f*(1+.51*t)])
      crease.push([x,y+.0035*f+.0012,faceZ20(x,y+.004)-.0006,.00008+.00038*f])
     }
     if(!j)lower.push([x,y,z-.00121,.00016+.00048*f])
    }
    line(upper,.0017,0x35262b,8);line(crease,.00052,0xb27c67,7)
    line(lower,.00074,0x985f50,7)

    for(let i=0;i<(girl17?4:1);i++){
     let t=1-i*.095,x=s*(.0368+eyeW*t),y=ey20(t,1)
     line([[x,y,glassZ20(x,t)-.0016,.00094],[x+s*.0024,y+.0011,glassZ20(x,t)-.0002,.00061],[x+s*.0046,y+.0029,glassZ20(x,t)+.001,.00009]],.0009,0x3a2a2a,6)
    }
   }
  },1.595,0)
  // V28 one curved iris surface. Radial colour rings keep the dark limbus
  // and the amber fibres visible without overlapping stacks of ellipsoids.
  iris19=separated19(()=>{
   const N=small28?10:lod27(14,20,32)
   for(let s of [-1,1]){
    let X=s*.0363,Y=1.59495
    const zAt=(x,y)=>glassZ20(x,(abs(x)-.0368)/eyeW)-.00117-.00063*max(0,1-((x-X)**2+(y-Y)**2)/.000054)
    const iris=[[0,0x1c1720],[.48,0x211b21],[.56,0x432d28],[.76,0x855131],[.89,0x65402d],[.96,0x32242a],[1,0x251d24]]
    for(const [r,col] of iris)for(let j=0;j<N;j++){
     const a=tau*j/N,u=cos(a),v=-sin(a),x=X+u*r*.00685,y=Y+v*r*.00698
     const gain=.849-.271*v+.089*cos(11*a)+.043*sin(7*a+r)
     vertex(x,y,zAt(x,y),col,gain)
     if(r)ring(xyz.length/3-1-j-N,j,N)
    }
    for(const [dx,dy,r] of [[-.0024,.00263,.00152],[.0034,-.0028,.00064]]){
     const x=X+dx,y=Y+dy,z=zAt(x,y)-.00036,at=xyz.length/3
     vertex(x,y,z-.00012,0xfffefd)
     for(let k=0;k<10;k++){
      const a=tau*k/10
      vertex(x+r*cos(a),y-r*sin(a),z+s*r*cos(a)*.37,0xfff7e5,.96)
      idx.push(at,at+1+k,at+1+(k+1)%10)
     }
    }
   }
  },1.595,0)
  if(look?.glasses){
   const segments28=small28?18:lod27(26,34,48)
   for(let s of [-1,1]){
    const frame=[],line2=[]
    for(let i=0;i<=segments28;i++){
     const a=tau*i/segments28,dx=.0349*Math.sign(cos(a))*abs(cos(a))**.8,x=s*(.043+dx)
     const y=1.595+.0247*Math.sign(sin(a))*abs(sin(a))**.85+.036*dx
     frame.push([x,y,-.131+.244*dx,.00146+.00052*sin(a)])
     if(i/segments28>=.061&&i/segments28<.291)line2.push([x,y-.003,-.132+.244*dx,.00041])
    }
    line(frame,.0019,0x3a3332);line(line2,.0004,0xcadadd,5)
    oval(s*.078,1.6004,-.123,.0025,.002,.0021,0xb59469)
    line([[s*.077,1.599,-.123],[s*.086,1.599,-.114],[s*.097,1.598,-.066],[s*.102,1.598,.001],[s*.101,1.588,.021]],.00195,0x453a3c)
    oval(s*.0116,1.59,-.123,.0025,.0049,.0026,0xd5bda2)
   }
   line([[-.009,1.598,-.137],[0,1.601,-.135],[.009,1.598,-.137]],.00168,0x7e6e5a)
  }

  // Hair grows over a closed crown. The edge drops behind the ears to the nape.
  const style20=look?.hair||0,clip20=style20===1,tied20=style20===2||style20===4||style20===6||style20===8,mid20=style20===3
  const crop20=style20===0||style20===5||style20===7
  const [satin20,strand20,glint20]=[[0x2b262d,0x352d32,0x544444],[0x222128,0x2c2a32,0x4c4750],[0x423332,0x503e39,0x745749]][look?.tint20||0]
  function scalp20(a,k,offset=0){
   const front=cos(a),side=sin(a)
   const phi=k*((clip20?1.875:1.98)-(clip20?.555:.735)*front+.026*cos(2*a)+.137*abs(side)**3+(clip20?.008*sin(a*13)-.022*cos(a*4)-.136*abs(side)**6:0))
   const comb=ease(k/.31)*(.0036*sin(7*a+1.6*k)+.0012*cos(16*a-.71*k)+.0014*sin(27*a+k*4)+.0056*sin(3*a+k*1.14)*(crop20?.92:.51))-.009*ease((k-.75)/.25)*ease(-front)
   const depth=offset+(clip20?-.0114+comb*.59:comb*.61)
   return [(.115+depth)*side*sin(phi)-.008*(1-k),1.622+(.163+depth+(style20===5?.009:0))*cos(phi),.011-(.148+depth)*front*sin(phi)]
  }
  // Convex tapered locks with gently changing normals. The hairline follows each strand.
  function lock20(P,r,c,normal=[0,0,-1],detail=13,spec=0){
   const curve=new T.CatmullRomCurve3(P.map(q=>V(...q))),base=xyz.length/3
   
   if(phone27&&r<(low27?.00179:.00081))return
   detail=small28?max(4,Math.round(detail*.316)):phone27?max(5,Math.round(detail*(low27?.39:.69))):detail
   const N=lod27(4,6,8);let prev=null
   for(let i=0;i<=detail;i++){
    let t=i/detail,p=curve.getPoint(t),tangent=curve.getTangent(t)
    const hint=typeof normal==='function'?normal(p,t):normal
    const U=V(...hint)
    U.addScaledVector(tangent,-U.dot(tangent)).normalize()
    const V2=V().crossVectors(U,tangent).normalize()
    if(prev&&prev.dot(V2)<0){V2.negate();U.negate()}
    prev=V2
    const j=min(P.length-2,Math.floor(t*(P.length-1)))
    const width=r*((P[j][3]??1)+((P[j+1][3]??1)-(P[j][3]??1))*(t*(P.length-1)-j))
    for(let b=0;b<N;b++){
     let a=tau*b/N,v=p.clone().addScaledVector(V2,width*sin(a)).addScaledVector(U,width*cos(a)*.489)
     let shine=.917+.109*cos(a)+spec*.25*max(0,cos(a+.33))*Math.exp(-(((t-.43)/.106)**2))
     vertex(v.x,v.y,v.z,c,shine)
     tangent20(tangent.x,tangent.y,tangent.z,.64+spec*.33)
     if(i)ring(base+(i-1)*N,b,N)
    }
   }
  }
  const capStart=xyz.length/3,capN=small28?24:lod27(32,48,80),capRows27=small28?9:lod27(12,19,28)
  for(let i=0;i<=capRows27;i++)for(let j=0;j<capN;j++){
   const a=tau*j/capN,t=1-i/capRows27
   vertex(...scalp20(a,t),satin20,.943+.08*cos(19*a+2*t)+.113*(1-t)+.058*sin(9*a+3*t))
   let v0=scalp20(a,t+.004),v1=scalp20(a,t-.004)
   tangent20(v0[0]-v1[0],v0[1]-v1[1],v0[2]-v1[2],.61)
   if(i)ring(capStart+(i-1)*capN,j,capN)
  }
  const lifted=style20===2
  const radial20=(v,t)=>[v.x,v.y-1.627,v.z-.011]
  if(!phone27)for(let j=0;j<64;j++){
   const a=tau*j/64,points=[]
   for(let k=0;k<=9;k++){
    let t=.086+.094*k+.063*sin(5.25*j)*(1-k/9),b=a+.123*(1-t)*sin(a*2)+(crop20?.23:.092)*sin(pi*t)
    points.push([...scalp20(b,t,(clip20?.00063:.00098)*(1+sin(13*j)*.25)),.14+.86*sin(pi*k/9)])
   }
   lock20(points,clip20?.00049:(j%4?.00096:.00172)*(.79+.21*sin(3.761*j)),j%5?satin20:strand20,radial20,12,1)
  }
  if(clip20){
   // Short fibres fan away from the whorl. The line of the temples is scooped,
   // with a soft fade into the skin instead of a continuous hemispherical rim.
   for(let j=0;j<137;j++){
    if(small28&&j%6)continue
    if(low27&&j%3!==0||phone27&&j%3===1)continue
    let a=tau*j/137,r=.0029+.0011*sin(j*4.21),n=.17*sin(3.71*j)
    let p=[]
    for(let k=0;k<=5;k++){
     const t=.41+.105*k+.014*sin(k*1.7+j)
     let v=a+.077*sin(3.2*t)+.03*n*(1-t*t)
     p.push([...scalp20(v,t,.0014+.0022*sin(PI*(t-.3)/.7)),.37+.79*sin(k*PI/6)])
    }
    p.push([...scalp20(a-.016,1+.014*sin(j*2.17),-.0012),.041])
    lock20(p,r,j%4?satin20:strand20,radial20,9,.62)
   }
   for(let j=0;j<143;j++){
    if(small28&&j%6)continue
    if(low27&&j%3!==0||phone27&&j%3===1)continue
    const u=j/142,a=(u-.5)*2.84,h=.624+.1*sin(13*j),f=.95+.062*cos(j*3.74)
    const len=.0084+.0031*sin(19*j)
    let strand=[]
    for(let k=0;k<=4;k++){
     const t=k*.25,offset=-.0007*t+len*sin(PI*t),v=h+(f-h)*t
     let P=scalp20(a+.049*(1-t)+.012*sin(j*8.9)*t,v,offset)
     P[1]+=.0027*cos(1.236*j)+.003*sin(t*PI)
     strand.push([...P,[.13,.932,1,.64,.062][k]])
    }
    lock20(strand,.00234+.00096*sin(9.11*j),j%5===1?strand20:satin20,radial20,9,.702)
   }
  }

  if(!clip20){
   for(let s of [-1,1]){
    // Fine sideburns angle toward the ear rather than sticking through the cheek.
    if(mid20)continue
    const sideTail=tied20?1.545:1.594
    for(let j=0;j<10;j++){
     if(small28&&j%2===1)continue
     const u=j/9,dx=.008*cos(u*6.1),z0=-.066+.043*u
     let end=sideTail+.058*u+.012*sin(4.9*j)
     let P=[[s*(.029+.028*u),1.765-.012*u,-.055+.043*u,.3],
       [s*(.089+.009*u),1.713,-.079+.052*u,1.19],[s*(.102+.01*u),1.657,-.067+.051*u,1.3],
       [s*(.099+.009*u),1.603,-.055+.038*u,.89],[s*(.09+.014*u+dx),end,z0,.025]]
     if(mid20)P.splice(4,0,[s*(.101+.011*u),1.493,-.06+.037*u,1.07])
     lock20(P,small28?.012:mid20?.0121:tied20?.0081:.0094,j%3?satin20:strand20,[s,0,-.51],16,.93)
    }
   }
   // Divide the fringe at the part. A broad underlayer and narrow, curved wisps
   // bend toward the temples, with denser strands across the brushed side.
   const seam=[.023,0,-.013,.022,.029,-.038,-.004,.01,-.015][style20]||0
   fringe20=separated19(()=>{
    const ringCurve20=(x,y,loft=0)=>{
     const q=Math.max(.019,1-(x/.119)**2-((y-1.622)/.165)**2)
     return .011-.149*Math.sqrt(q)-loft
    }
    const organic=seed=>.55*sin(seed*3.4781)+.26*cos(seed*1.72)+.19*sin(seed*11.15)
    for(const side of [-1,1]){
     const broad=side*seam<0,count=small28?(broad?10:7):broad?lod27(16,20,23):lod27(11,13,15)
     for(let j=0;j<count;j++){
      const t=(j+.5)/count,noise=organic(j+7.14*side),f=organic(9.56*side+t*14)
      const A=side*.1-seam,wave=organic(t*23.47)
      let x=seam+A*t,y=1.64,curve=.01,line=.0096,angle=0,loft=.008
      switch(style20){
       case 0:
        y=1.631+.023*(1-t)**3+.0061*sin(15*t+.37*side)+.013*t*t
        x+=.009*sin(3.14*t)-.003
        curve=.012+.002*sin(t*17);loft=.011+.003*f
        angle=side>0?-.017:-.002
        break
       case 2:
        x=seam+A*(.006+.99*t**.84)
        y=1.675-.046*t-.007*sin(t*PI)+.009*cos(t*5.02)
        curve=.0066;line=.0087;loft=.0069
        angle=.019
        break
       case 3:
        y=1.648+.012*cos(t*4.24)+.009*cos(9*t)-.014*t*t
        x+=.005*sin(t*3.62)-.005
        curve=.0079;angle=.0041
        break
       case 4:
        x=seam+A*t**.84
        y=1.652+.021*cos(t*3.76)-.011*sin(t*PI)
        curve=.012;angle=.023;loft=.0096
        break
       case 5:
        y=1.657+.019*cos(t*4)+.004*sin(t*9)+.016*t*t
        x=seam+A*t**.82
        curve=.008;loft=(broad?.015:.0064)+.003*noise
        angle=.019
        break
       case 6:
        y=1.632+.004*cos(2.4*PI*t)+.013*t*t
        x=seam+A*t+.008*sin(3.2*t)
        line=.00835;angle=.0036
        break
       case 7:
        y=1.628+.026*cos(t*3.61)+.017*t*t
        angle=-.018;curve=.027;loft=.016
        line=.0126
        break
       case 8:
        y=1.678-.049*t+.004*cos(t*5.43)
        curve=.013;line=.0076;angle=.029;loft=.004
        break
      }
      // A few loose ends are longer than their neighbours; most of the weight
      // stays in a few broad locks, rather than a row of identical triangular ends.
      y+=.0023*f+.0027*noise+.0008*wave-(j%5===2?.004:0)
      x=clamp(x+.0028*noise,-.099,.099)
      let a=clamp(seam+A*t*.48,-.055,.055),b=seam+A*t*.815-side*curve*.652+.0024*f
      let h=1.701-.034*t+.011*sin(PI*t)+.004*noise+.28*(y-1.645)
      let x1=x+(b-x)*.328-side*angle*(1-t)*.351+.0019*side*f
      const shoulder=x*.716+x1*.284+.0011*noise
      const high=Math.max(y+.016,h),bounce=loft+.008*(1-t)+.0031*f
      let path=[
       [a*.65,1.753,-.037,.06],
       [a,1.755-.021*t+.007*f,ringCurve20(a,1.755-.021*t+.007*f,-.002),.845],
       [b,high,ringCurve20(b,high,bounce),1.11],
       [x1,y+(high-y)*.48,ringCurve20(x1,y+(high-y)*.48,bounce*.9),1.023],
       [shoulder,y+(high-y)*.174,ringCurve20(shoulder,y+(high-y)*.174,loft),.492],
       [x,y,ringCurve20(x,y,.003),.04]]
      if(style20===7){
       path[3][0]+=.0047*side;path[4][0]+=.006*side
       path[3][2]-=.007;path[2][2]-=.006
      }
      // Vary the split tips by tuft while keeping the hairline close to the scalp.
      path[5][1]+=.0043*organic(3.17*j+side*1.9)
      path[4][0]+=.0035*f;path[5][0]+=.0046*noise
      const width=line*(.874+.19*f+(broad?.16:0))*(small28?1.53:lod27(1.17,1.09,1))
      const tone=j%5===2?strand20:satin20
      // Shape the clumps with a thinning fan of wisps, and a few strands along each ridge.
      const rad=(p,t)=>[p.x*.93,(p.y-1.622)*.54,p.z-.011]
      lock20(path,width,tone,rad,21,.97)
      if(j%3===1){
       const fly=path.slice(1).map(([x,y,z,w],i)=>[x+.0038*side*i,y+.006*sin(pi*i/4)-.003*i,z-.003*sin(i),w*.84])
       lock20(fly,.00121,strand20,rad,12,.74)
      }
      for(let n=0;n<2;n++){
       let r=width*(n?.435:-.26),m=path.map(([x,y,z,R],i)=>{
        const thin=i===5
        return [x+r*R+(thin?noise*.0025:0),y+(thin?-.0037*(1+organic(j+n)):0),z-(thin?.0007:width*.509*R),R]
       })
       lock20(m,n?.00087:.00056,j%5===0||n?strand20:glint20,rad,17,.85)
      }
     }
    }
   },1.721,-.087)

  }
  if(mid20){
   // Shoulder-length layered bob. Locks on one side sweep behind the ear.
   // Use an elliptical arc only over the back of the head; the neck remains open.
   tail19=separated19(()=>{
    const grain=k=>sin(k*5.13)*.51+sin(k*2.73)*.28+cos(k*11.8)*.21
    const fan=(a,y,t,k,r)=>{
     const f=grain(k),front=max(0,-sin(a)),occ=abs(cos(a))
     const behind=clamp(t*1.91-.195,0,1)
     const sweep=.106*sin(t*3.53+k*.17)+.082*grain(k+7)
     const theta=a+behind*(sweep*.3+.067*cos(a)*sin(t*3.05))
     const flank=.006*sin(2.83*t+f*3.17)+.004*f-.009*ease((t-.71)/.29)
     const rx=.099+.019*ease(t/.35)+flank+r
     const rz=.128+.018*ease(t/.35)-.023*ease((t-.57)/.43)+r
     const bend=.006*sin(k*.42+t)+.005*grain(k+.2)
     const depth=.012+rz*sin(theta)+bend*behind+.01*behind*front
     const start=behind*occ
     const x=(rx+.004*start)*cos(theta)-.009*front*behind
     return [x,y,depth]
    }
    for(let j=0;j<(small28?28:64);j++){
     const a=-.84+(pi+1.556)*j/(small28?27:63),g=grain(j*1.49),w=grain(j+.174),v=grain(j-4.316)
     const sweep=cos(a),front=max(0,-sin(a)),side=abs(sweep)
     const end=1.422+.017*g+.007*w+.018*front-.017*side+.007*sweep
     const nr=.0039*w
     const P=[[sweep*.048,1.767,.011+.069*sin(a),.47]]
     for(let [t,h,r] of [[0,1.702,.904],[.185,1.666,1.23],[.362,1.608,1.37],[.563,1.556,1.28],[.716,1.505,1.262],[.862,end+.044,.932],[.963,end+.012,.541],[1,end,.026]]){
      const u=fan(a,h,t,j,nr)
      // Tuck around the helix, forming a gap at the temple on one side.
      if(sweep<-.72&&u[2]<.063){
       const arc=ease((1.659-h)/.087)*ease((h-1.504)/.047)
       const tuck=ease((u[2]+.069)/.061)
       u[0]+=.009*arc*tuck
       u[2]+=.027*arc*tuck
      }
      u[0]+=.0087*v*t*t
      u[2]+=.0094*sin(j*.636+1.8)*t*t-.0176*side*front*t
      P.push([...u,r])
     }
     const normal=(p,t)=>[p.x*.992,.029*(1-t),p.z-.018]
     const col=j%6===1?strand20:satin20
     const width=(small28?.0156:.00904)+.00172*w
     lock20(P,width,col,normal,24,.82)
     if(j%2===0){
      const drift=width*.339
      const fibre=P.map(([x,y,z,r],n)=>[x+drift*r*cos(a)+.002*w,y-.005*n/8,z+drift*r*sin(a),r])
      lock20(fibre,j%4===0?.00084:.0006,j%6===0?glint20:strand20,normal,22,.72)
     }
    }
    for(let s of [-1,1]){
     for(let j=0;j<9;j+=small28?2:1){
      const t=j/8,f=grain(j+16*s),w=grain(j+4*s)
      const end=1.425+.035*t+.019*w
      const P=[[s*.055,1.751,-.025,.26],[s*.091,1.7,-.064+.01*t,1.1],[s*(.105+.007*t),1.644,-.077+.029*t,1.05],
       [s*(.109+.006*t),1.566,-.079+.037*t,.972],[s*(.106+.01*t),1.491,-.089+.045*t+.003*f,.931],
       [s*(.099+.011*t),end+.023,-.102+.057*t+.016*f,.494],[s*(.09+.017*t+.005*w),end,-.109+.064*t+.012*f,.023]]
      lock20(P,.0051+.0015*f,j%3?strand20:satin20,[s,0,-.67],18,.931)
      if(j===1||j===3)lock20(P.map(([x,y,z,w])=>[x+s*.0022,y,z-.002,w]),.00066,glint20,[s,0,-.666],21,.73)
     }
    }
   },1.66,.016)
  }


  if(!clip20&&!mid20)for(let k=0;k<=36;k+=small28?2:1){
   const t=k/36,a=t*PI,c=cos(a),s=sin(a),P=[[c*.061,1.754,.008+s*.068,.43],
     [c*.105,1.693,.008+s*.127,1.16],[c*.112,1.633,.012+s*.142,1]]
   if(mid20)P.push([c*.115,1.522,.017+s*.134,1.1],[.113*c,1.418,.022+.117*s,1.13],[.103*c+.004,1.357+.021*c*c+.011*sin(2.2*k),.027+.095*s,.02])
   else if(style20===6)P.push([c*.089,1.581,.054+.068*s,1],[Math.sign(c)*.09,1.54,.063,.48])
   else if(style20===8)P.push([c*.076,1.683,.092+.042*s,1],[c*.041,1.738,.086,.55])
   else if(tied20)P.push([c*.081,1.578+.063*s,.061+.094*s,1],[c*.039,lifted?1.668:1.538,lifted?.16:.132,.5])
   else P.push([c*.094,1.587,.019+s*.119,1.07],[c*.084+.005*sin(3.14*t),1.571-.058*s+.008*cos(1.67*k),.032+s*.052,.01])
   lock20(P,small28?.0156:mid20?.011:.0105,k%4?satin20:strand20,[c,0,s+.14],16,.94)
  }
  if(style20===6){
   for(let side of [-1,1]){
    const x0=side*.092
    oval(x0,1.542,.062,.027,.026,.026,satin20,20,10)
    oval(x0,1.529,.07,.026,.011,.031,0x7d3545,24,10)
    oval(side*.115,1.53,.063,.005,.006,.005,brass,10,7)
   }
   tail19=separated19(()=>{
    for(let d of [-1,1])for(let j=0;j<19;j+=small28?2:1){
     const t=j/18,a=t*tau,v=cos(a),w=sin(a)
     const thick=.034+.003*cos(14.42*j)
     const P=[[d*(.092+.016*v),1.542,.062+.016*w,.66],
       [d*(.096+.0174*v),1.517,.069+.0178*w,.941],
       [d*(.104+thick*v),1.46,.11+.031*w,1.52],
       [d*(.136+thick*.86*v),1.408,.145+.032*w,1.4],
       [d*(.173+.028*v),1.344,.172+.03*w,1.21],
       [d*(.173+.017*v),1.287+.008*v,.198+.024*w,.874],
       [d*(.174+.021*v),1.239+.014*w+.023*sin(3.34*j),.183+.021*w,.017]]
     const norm=[d*v,0,w]
     lock20(P,small28?.0188:.0132,j%5===3?strand20:satin20,norm,22,.94)
     if(j%3===0)lock20(P.map(([x,y,z,r])=>[x+.0063*d*v*r,y,z+.0061*w*r,r]),.00068,glint20,norm,21,.76)
    }
   },1.538,.065)
  }
  if(style20===8){
   const Y=1.759,Z=.095
   oval(0,Y,Z,.058,.055,.063,satin20,30,20)
   for(let j=0;j<36;j+=small28?2:1){
    const a=tau*j/36,P=[]
    for(let i=0;i<=12;i++){
     const t=i/12,u=a+t*3.057,r=.044+.021*sin(PI*t)+.003*cos(a*7),angle=t*3.356
     const x=r*cos(u),q=r*sin(u)
     const h=-(.053+.009*sin(angle*3.56))*cos(angle)
     P.push([x,Y+h*.81-q*.59,Z+h*.59+q*.81,1.25-.34*cos(angle*1.42)])
    }
    lock20(P,.0097,j%4?satin20:strand20,(p,t)=>[p.x,p.y-Y,p.z-Z],17,.79)
   }
   // An enamel flower clip anchors the bun at one side.
   for(let j=0;j<5;j++){
    let t=j*tau/5
    oval(.064,1.748+.009*cos(t),.115+.009*sin(t),.0049,.0076,.0076,0xb64947,12,9)
   }
   oval(.069,1.748,.115,.0035,.005,.005,0xf4ce70,12,9)
  }

  if(style20===2||style20===4){
   const Y=lifted?1.681:1.545,Z=lifted?.172:.126
   oval(0,Y-.003,Z-.025,.049,.049,.067,satin20,20,12)
   oval(0,Y,Z,.041,.039,.023,0x823e4a,22,12)
   for(let k=-2;k<=2;k++)oval(.033,Y+k*.0058,Z+.009,.0064,.0055,.0062,k===0?brass:wine,10,6)
   tail19=separated19(()=>{
    if(lifted)for(let j=-12;j<=12;j+=small28?2:1){
     const t=j/12,d=sin(j*3.42)*.017
     const P=[[.024*t,1.681,.176,.76],[.041*t,1.693+d,.226,1.39],[.056*t+.007,1.616,.254+d,1.56],
      [.052*t+.018,1.492,.226+d,1.37],[.038*t+.028,1.39+.011*sin(j),.189+d,1.01],[.028*t+.009,1.332+.051*cos(2.32*j),.17+d,.012]]
     lock20(P,small28?.0185:.0139,j%5?satin20:strand20,[t,0,1],21,1)
     if(j%3===1||j%3===-1)lock20(P.map(([x,y,z,r])=>[x-.0009,y,z+.0078,r]),.00123,glint20,[t,0,1],19,.8)
    }
    else{
     for(let j=0;j<3;j++){
      const P=[]
      for(let i=0;i<=20;i++){
       let t=i/20,q=t*21+j*tau/3,u=1-.38*t
       P.push([.024*u*cos(q)-.104*t,Y-.307*t,Z+.147*sin(t*1.49)+.014*sin(q*2),.96*u])
      }
      lock20(P,.026,[satin20,strand20,satin20][j],[0,0,1],44,.86)
     }
     oval(-.104,Y-.305,Z+.149,.027,.009,.021,0x773748,18,8)
     for(let j=-4;j<=4;j++)lock20([[-.104+j*.004,Y-.306,Z+.149,.62],[-.105+j*.006,Y-.33,Z+.164,1.1],[-.096+j*.004,Y-.374+.009*cos(j),Z+.158,.024]],.0078,satin20)
    }
   },Y,Z)
  }

  const head=finish(neck)
  // Sample the hairline in thin columns, then spread the occlusion inwards.
  // This gives soft shadows under the bangs even at low shadow-map resolution.
  if(look){
   const N=82,line=new Float32Array(N+1).fill(1.711)
   const record=(mesh,h,z,scalp)=>{
    if(!mesh)return
    const p=mesh.attributes.position,s=mesh.attributes.strand20
    for(let n=0;n<p.count;n++){
     if(scalp&&s.getW(n)<.4)continue
     let x=p.getX(n),y=p.getY(n)+h,d=p.getZ(n)+z
     if(abs(x)>.099||y<1.595||d>-.088+.042*(x/.097)**2)continue
     const j=Math.round((.5+5*x)*N)
     line[j]=Math.min(line[j],y+.14*max(0,-d-.126))
    }
   }
   record(head,neck,0,true)
   record(fringe20,1.721,-.087,false)
   const edge=line.map((v,i)=>{
    let t=0,w=0
    for(let n=-8;n<=8;n++){
     const k=Math.exp(-n*n/19)
     t+=line[clamp(i+n,0,N)]*k;w+=k
    }
    return t/w
   })
   const {strand20:S,position:P,color:C}=head.attributes
   for(let k=0;k<P.count;k++){
    if(S.getW(k)>.1)continue
    const x=P.getX(k),y=P.getY(k)+neck,z=P.getZ(k)
    S.setW(k,-1)
    if(k>=(H20+1)*N20)continue
    const j=clamp((.5+5*x)*N,0,N-.001),hair=edge[j|0]+(edge[(j|0)+1]-edge[j|0])*(j%1)
    const f=ease((-z-.011)/.077),h=ease((y-hair+.054)/.065)*ease((y-1.577)/.054)
    const jaw20=ease((1.549-y)/.051)
    const hollow=bell20(abs(x),y,.039,1.595,.027,.014),nose=bell20(x,y,0,1.561,.013,.0056)
    const ao=(.241*h+.061*hollow+.054*nose)*f+.108*jaw20
    C.setXYZ(k,C.getX(k)*(1-.85*ao),C.getY(k)*(1-1.042*ao),C.getZ(k)*(1-1.071*ao))
   }
   for(let v of [eye19,iris19,lips20,brows20]){
    const f=v.attributes.strand20
    for(let j=0;j<f.count;j++)f.setW(j,v===iris19?-3:-2)
   }
  }

  if(look){
   const N=head.attributes.normal,P=head.attributes.position
   for(let k=0;k<(H20+1)*N20;k++){
    const x=P.getX(k),y=P.getY(k)+neck,z=P.getZ(k)
    const nose=bell20(x,y,0,1.569,.019,.02)
    let ref=V(x/.099,(y-1.61)/.163,z/.11).normalize()
    let old=V(N.getX(k),N.getY(k),N.getZ(k))
    old.lerp(ref,clamp(.24+.125*nose+.19*ease((1.561-y)/.06),0,.86)).normalize()
    N.setXYZ(k,old.x,old.y,old.z)
   }
  }
  const limbs=[]
  for(let s of [-1,1]){
   // Joggers with double outseam tape and soft folds at the cuff.
   const upper=[[ -.496,0,0 ],[-.484,.057,.049],[-.454,.081,.077],[-.414,.083,.085],[-.386,.081,.089],[-.353,.084,.088],[-.17,.089,.097],[-.062,.09,.098],[-.028,.085,.08],[.005,.073,.073],[.031,.048,.055],[.032,0,0]]
   const lower=[[-.383,.064,.061],[-.369,.073,.074],[-.349,.076,.078],[-.337,.066,.066],[-.321,.074,.077],[-.29,.069,.073,0,.007],[-.19,.069,.074,0,.012],[-.091,.08,.084,0,.012],[-.058,.079,.074],[-.035,.084,.081],[.001,.08,.075],[.052,.049,.048],[.066,0,0]]

   ringKnit27(upper,thigh,true,0,s,look?ink16:blue)
   const upperLeg=finish()
   ringKnit27(lower,thigh,false,0,s,look?ink16:blue)
   const lowerLeg=finish()
   // Trainers, articulated at the ankle. Rubber tread, toe rocker, laces and heel tab.
   let foot=[[-.081,0,0,0,-.051],[-.081,.055,.124,0,-.05],[-.075,.062,.135,0,-.052],[-.061,.065,.14,0,-.053]]
   shape(foot,0x737e87,n2,.72)
   shape([[-.063,.065,.14,0,-.053],[-.048,.067,.14,0,-.053],[-.039,.064,.137,0,-.053],[-.037,0,0,0,-.053]],sole,n2,.72)
   shape([[-.041,.061,.135,0,-.052],[-.027,.062,.132,0,-.052],[-.014,.058,.121,0,-.045],[.012,.056,.086,0,-.014],[.038,.055,.072,0,.005],[.05,.052,.063],[.053,0,0]],look?.shoe?0x283749:paper,n2,.8)
   line([[s*.055,-.025,-.075],[s*.061,-.009,-.034],[s*.055,.017,.025]],.007,steel)
   if(hero){
    line([[s*.054,-.033,-.049],[s*.061,-.018,-.016],[s*.054,.011,.042]],.004,blue)
    const tint=look?.shoe?0x566471:0xe5e7e5
    for(let k=0;k<4;k++)for(let d of [-1,1]){
     const y=.027-k*.011,z=-.056-k*.017
     if(!low27)oval(d*.026,y,z,.0042,.0022,.004,0x6f7985,8,5)
     line([[d*.026,y,z],[d*.015,y+.006,z-.005],[-d*.009,y+.004,z-.012],[-d*.026,y-.009,z-.016]],.00265,tint,7)
    }
    for(let d of [-1,1])line([[0,.036,-.051],[d*.016,.043,-.048],[d*.032,.042,-.05],[d*.028,.037,-.061],[0,.035,-.056],[d*.021,.024,-.082]],.00248,tint,7)
    if(!phone27)for(let k=0;k<4;k++)for(let row=0;row<2;row++){
     const x=(k-1.5)*.014,z=-.143-row*.012
     oval(x,-.005-row*.005,z,.0018,.0019,.0023,0x90999e,6,4)
    }
    if(!low27)for(let k=0;k<8;k++){
     const z=-.131+.023*k
     line([[s*.066,-.066,z],[s*.066,-.052,z+.003]],.0011,steel,5)
    }
    if(!phone27)for(let j=0;j<7;j++){
     let z=-.149+j*.032,r=j===0||j===6?.031:.044
     line([[-r,-.080,z+.009],[0,-.080,z],[r,-.080,z+.009]],.0031,j===0||j===6?umber:0x4c5b69,5)
    }
    patch(0,.003,.073,.032,.02,.009,.008,blue)
    patch(0,.012,.083,.009,.03,.003,.002,brass)
    line([[-.025,-.028,.08],[0,-.028,.084],[.025,-.028,.08]],.003,steel)
   }
   const shoe=finish()
   let sock20
   if(hero){
    const knit=look?.shoe?0xaebac2:0xe9e8e0
    shape([[-.061,0,0,0,-.043],[-.059,.043,.108,0,-.049],[-.043,.055,.124,0,-.054],[-.026,.054,.118,0,-.047],[-.009,.052,.09,0,-.025],[.016,.046,.062],[.045,.042,.05],[.104,.049,.052],[.105,0,0]],knit,n2,.88)
    for(let k=0;k<2;k++)shape([[.047+.016*k,.046,.052],[.054+.016*k,.047,.054]],blue,n2,.88)
    line([[-.041,-.033,-.119],[0,-.017,-.133],[.044,-.033,-.119]],.0027,0xaeb5b6,8)
    sock20=finish()
   }
   // Shoulder slope, elbow and wrists. Double piping follows each sleeve seam.
   let sleeve1=[[-.354,0,0],[-.341,.052,.046],[-.311,.072,.076],[-.283,.073,.078],[-.239,.074,.081],[-.124,.076,.089],[-.065,.078,.091],[-.029,.075,.089,-s*.002],[-.008,.068,.084,-s*.006],[.007,.055,.072,-s*.014],[.019,.042,.054,-s*.026],[.03,.021,.032,-s*.035],[.032,0,0,-s*.039]]
   let sleeve2=[[-.27,.044,.04],[-.239,.048,.046],[-.214,.054,.053],[-.204,.063,.058],[-.183,.063,.055],[-.169,.062,.059],[-.113,.067,.067],[-.079,.069,.067],[-.049,.07,.073],[-.029,.073,.075],[0,.07,.071],[.038,.05,.055],[.046,0,0]]

   if(polo){
    ringKnit27([[-.249,.05,.049],[-.231,.053,.054],[-.19,.057,.059],[-.115,.049,.054]],.304,true,2,s,skin)
    shape([[-.19,.075,.082],[-.178,.081,.089],[-.129,.081,.09],[-.064,.081,.091],[-.028,.079,.09],[.007,.07,.083,-s*.002],[.019,.057,.068,-s*.012],[.03,.038,.044,-s*.024],[.037,0,0,-s*.044]],white,n,.96,.023)
    for(let j=0;j<2;j++)shape([[-.184+j*.014,.084,.093],[-.179+j*.014,.085,.094]],ink,low27?n:n2)
    shape([[-.191,.052,.054],[-.19,.082,.091],[-.185,.083,.092]],cool,low27?n:n2)

   }else ringKnit27(sleeve1,.304,true,1,s,look?panel16:blue)
   const arm=finish()
   if(!polo){ringKnit27(sleeve2,.304,false,1,s,look?panel16:blue)
   shape([[-.274,.046,.043],[-.216,.056,.053]],ink,small28?12:n2)
   for(let j=0;j<2;j++)shape([[-.262+j*.019,.05+j*.004,.047+j*.004],[-.255+j*.019,.052+j*.004,.049+j*.004]],paper,small28?12:n2)
   }else ringKnit27([[-.28,.031,.032],[-.226,.034,.036],[-.116,.051,.048],[-.069,.052,.052]],.304,false,2,s,skin)
   if(s<0&&look?.watch){
    let r=polo?.04:.063
    shape([[-.258,r,r],[-.232,r,r]],0x292932,n2)
    oval(-r,-.244,0,.013,.026,.024,0x354565)
    oval(-r-.008,-.244,0,.009,.021,.020,0xc2d9de,22,14)
    if(!phone27)for(let k=0;k<12;k++)oval(-r-.016,-.244+.015*sin(k*PI/6),.015*cos(k*PI/6),.0012,.0012,.0012,ink,6,4)
    line([[-r-.018,-.234,-.004],[-r-.018,-.244,0],[-r-.018,-.247,.012]],.0011,0x243047,6)
    oval(-r-.019,-.244,0,.0013,.0022,.0022,wine,9,5)
    for(let k=0;k<11;k++){
     let z=r*.97*cos(k*.3),x=r*.97*sin(k*.3)
     line([[x,-.258,z],[x,-.233,z]],.0022,0x414955,5)
    }
   }
   const firstHand=xyz.length/3
   // A shallow hollow along the palm, a raised thumb pad, four dorsal knuckles.
   shape([[-.354,.004,.014,-s*.001,.001,.7],[-.341,.017,.036],[-.329,.021,.0415],[-.314,.021,.0408],[-.301,.022,.038],[-.286,.0243,.034],[-.272,.026,.032],[-.259,.029,.0321],[-.245,.029,.0314]],skin,n2)
   oval(-s*.0117,-.304,-.019,.015,.0284,.0174,skin,15,12)
   const digits20=[],nails20=[]
   const start19=xyz.length/3
   digits20.push(start19)
   const nailTone20=(((skin>>>16)&255)*.35+158|0)<<16|(((skin>>>8)&255)*.48+96|0)<<8|((skin&255)*.44+103|0)
   line([[0,-.284,-.018,.015],[-s*.011,-.302,-.032,.014],[-s*.017,-.311,-.037,.013],[-s*.023,-.32,-.042,.0119],[-s*.026,-.326,-.044,.0105],[-s*.029,-.334,-.045,.0111],[-s*.031,-.342,-.045,.0104],[-s*.033,-.346,-.044,.009],[-s*.034,-.349,-.043,.0066],[-s*.034,-.3506,-.042,.0036],[-s*.0341,-.351,-.042,.0001]],.014,skin,14)
   nails20.push(xyz.length/3)
   oval(-s*.03,-.339,-.0552,.006,.0078,.00165,nailTone20,12,7)
   for(let j=0;j<4;j++){
    digits20.push(xyz.length/3)
    const z=(j-1.5)*.019,L=[.071,.078,.0718,.057][j],u=(j-1.5)*.0033,r=[.00985,.00999,.00932,.00844][j]
    const line20=[]
    for(const [f,w,ao] of [[-.215,1.25,.92],[-.083,1.097,.97],[.018,1.02,.96],[.083,.995,.99],[.231,.95,1],[.365,.942,.976],[.414,.992,.99],[.455,1.01,1],[.506,.954,.968],[.574,.904,1],[.667,.903,.97],[.697,.914,1],[.737,.9,.985],[.78,.885,.972],[.854,.864,1],[.911,.827,1],[.952,.688,.984],[.984,.44,.987],[1,.229,1],[1.006,.0001,1]])line20.push([-s*.002*f,-.338-L*f,z+u*f,r*w,ao])
    line(low27?line20.filter((_,i)=>i%2===0||i===19):line20,r,skin,14)
    nails20.push(xyz.length/3)
    oval(s*(r*.735-.0014),-.338-L*.862,z+u*.88,.00154,.0072,r*.61,nailTone20,14,7)
   }
   digits20.push(xyz.length/3)

   const forearm=finish()
   let fist
   if(s===1){
    // Curl the hand for the oath. Share identical arm geometry across a class.
    fist=forearm.clone()
    let points=fist.attributes.position
    for(let k=firstHand;k<points.count;k++){
     const reach=-points.getY(k)-.281
     if(reach<=0)continue
     const grip=ease(reach/.05),x=points.getX(k),z=points.getZ(k)
     points.setXYZ(k,x*(1+.4*grip),-.281-reach*.68,z*(1+.05*grip))
    }
    fist.computeVertexNormals();fist.computeBoundingSphere()
   }
   const originals19=forearm.attributes.position.array.slice(start19*3)
   limbs.push({upperLeg,lowerLeg,shoe,sock20,arm,forearm,fist,firstHand,palm20:forearm.attributes.position.array.slice(firstHand*3,start19*3),dorsal20:forearm.attributes.normal.array.slice(firstHand*3,start19*3),start19,originals19,digits20,nails20,restNormal20:forearm.attributes.normal.array.slice(start19*3)})
  }
  let pack,tag
  if(hero){
   // Two-tone waxed canvas backpack, webbing, double zip and a dangling wish tag.
   const caramel=[0xc47b42,0x204266,0x404347,0x773a50][look?.bagColor||0],honey=[0xe6a05c,0x315674,0x54585f,0x93475c][look?.bagColor||0],base=0x26374b,piping=[0xb07642,0x60839b,0x697480,0xab7683][look?.bagColor||0],sand=0xffce83
   for(let s of [-1,1]){
    let strap=[[s*.168,.969,.135,.018],[s*.182,1.034,-.035,.018],[s*.164,1.149,-.094,.021],[s*.148,1.31,-.117,.023],[s*.138,1.38,-.102,.024],[s*.135,1.401,-.077,.023],[s*.133,1.423,-.015,.023],[s*.126,1.394,.088,.025],[s*.117,1.334,.154,.022]]

    // A webbing strap is broad on the shoulder and thin in profile. Roll its
    // padded edges and sew a second line along the binding.
    const edge=[[],[]],baseVertex=xyz.length/3,N=low27?8:14
    for(let [i,pt] of strap.entries()){
     if(i===2||i===3)pt[2]-=padded?.025:.014
     if(i===4||i===5)pt[2]-=padded?.018:.012
     if(i===5||i===6)pt[1]+=.007
     if(i===7)pt[2]+=.018
    }
    for(let h=0;h<strap.length;h++){
     const [x,y,z,w]=strap[h],a=strap[max(0,h-1)],b=strap[min(h+1,strap.length-1)]
     const dy=b[1]-a[1],dz=b[2]-a[2],l=hypot(dy,dz)||1
     const v=dz/l,u=-dy/l,thick=h<2?.007:.013
     const W=w*1.24
     for(let j=0;j<N;j++){
      const a=-tau*j/N,k=Math.sign(sin(a))*abs(sin(a))**.56
      vertex(x+W*Math.sign(cos(a))*abs(cos(a))**.72,y+thick*k*v,z+thick*k*u,base,.876+.127*k-.095*abs(cos(a)))
      if(h)ring(baseVertex+(h-1)*N,j,N)
     }
     for(let j=0;j<2;j++)edge[j].push([x+(2*j-1)*W*.769,y+(thick+.0008)*v,z+(thick+.0008)*u])
    }
    for(let k of edge)line(k,.00154,piping,5)
    patch(s*.162,1.174,-.127,.023,.019,.007,.003,steel)
    patch(s*.162,1.174,-.135,.016,.012,.003,.002,base)
   }
   const edge27=xyz.length
   line([[-.052,1.352,.171],[-.046,1.413,.169],[0,1.424,.168],[.046,1.413,.169],[.052,1.352,.171]],.011,base)
   shape([[.872,0,0,0,.19],[.873,.119,.062,0,.19],[.886,.164,.087,0,.194],[.936,.178,.093,0,.195],[1.146,.171,.092,0,.193],[1.246,.157,.081,0,.183],[1.311,.135,.073,0,.18],[1.35,.098,.055,0,.18],[1.366,.041,.02,0,.18],[1.369,0,0,0,.18]],caramel,lod27(12,18,32),.54,.011)
   shape([[.866,0,0,0,.197],[.868,.131,.071,0,.197],[.879,.17,.081,0,.201],[.923,.18,.092,0,.198],[.935,.18,.092,0,.198]],base,lod27(12,18,32),.49)
   patch(0,1.081,.264,.149,.168,.033,.067,honey,32)
   patch(0,1.011,.301,.134,.076,.032,.022,caramel,32)
   patch(0,1.012,.306,.129,.068,.031,.023,honey,32)
   patch(0,.948,.305,.135,.013,.033,.005,base,32)
   patch(0,1.073,.32,.115,.005,.009,.004,umber)
   patch(-.069,1.066,.339,.009,.014,.006,.003,metal)
   line([[-.069,1.061,.341],[-.081,1.022,.348]],.006,base)
   // FC1 varsity stitching and a miniature school crest.
   crest(0,1.181,.297,.042)
   for(let s of [-1,1]){
    for(let j=0;j<8;j++){
     let x=s*(.012+j*.013)
     line([[x,1.05,.337],[x+s*.007,1.05,.337]],.00095,sand,4)
    }
    line([[s*.055,1.166,.299],[s*.081,1.166,.298]],.0021,sand)
    line([[s*.142,1.008,.29],[s*.147,1.127,.287],[s*.14,1.185,.285],[s*.119,1.224,.278],[s*.081,1.244,.274],[0,1.246,.275]],.004,piping)
    line([[s*.172,.948,.243],[s*.169,1.121,.239],[s*.158,1.223,.228],[s*.132,1.302,.213],[s*.091,1.341,.209],[0,1.361,.201]],.005,umber)
    patch(s*.173,1.009,.19,.021,.058,.061,.015,base)
    patch(s*.173,1.056,.19,.022,.005,.061,.003,steel)
    patch(s*.157,1.129,.244,.025,.017,.008,.006,ink)
    patch(s*.158,1.127,.254,.014,.011,.003,.003,steel)
   }
   const strokes=[[-2,1,-3.2,1],[-3.2,1,-3.2,-1],[-3.2,0,-2.25,0],[-.07,1,-1.23,1],[-1.23,1,-1.23,-1],[-1.23,-1,-.07,-1],[.73,.64,1.31,1],[1.31,1,1.31,-1],[.74,-1,1.9,-1]]
   for(let [x,y,b,a] of strokes)line([[.008+x*.011,1.006+y*.012,.338],[.008+b*.011,1.006+a*.012,.338]],.0023,base,6)
   // Front zip, pull tabs, webbing keepers, mesh pocket and metal fastener.
   for(let s of [-1,1]){
    if(!low27)for(let i=0;i<23;i++){
     const y=.963+i*.0109
     line([[s*(.157-.018*(y-1)),y,.283],[s*(.157-.018*(y-1)),y+.003,.283]],.00135,0xffce8e,5)
    }
    for(let i=-4;i<=4;i+=small28?2:1)line([[s*.194,.952,.19+.011*i],[s*.195,1.053,.19+.011*i]],.0012,0x4b5967,5)
    for(let j=0;j<6;j+=small28?2:1)line([[s*.195,.962+j*.015,.142],[s*.197,.962+j*.015,.239]],.0011,0x546074,5)
    patch(s*.127,1.114,.303,.009,.018,.005,.002,steel,10)
    line([[s*.127,1.12,.303],[s*.123,1.101,.313],[s*.131,1.087,.313],[s*.127,1.114,.304]],.0025,base,7)
   }

   // Insulated flask and elastic retainer on the left pocket.
   const flask=look?.bagColor===0?0x40717b:look?.gender?0xebc9aa:0x759aaf
   const firstFlask30=idx.length
   const cup27=(a,c)=>shape(a.map(([y,w])=>[y,w,w,-.182,.194]),c,low27?9:16)
   cup27([[1.034,.023],[1.051,.032],[1.144,.032],[1.153,.03],[1.159,.024],[1.161,.024]],flask)
   cup27([[1.15,.031],[1.158,.03],[1.159,.024]],metal)
   cup27([[1.159,.026],[1.173,.026],[1.177,.022],[1.177,0]],base)
   cup27([[1.067,.033],[1.081,.033]],base)
   cup27([[1.089,.0324],[1.092,.0324]],paper)
   line([[-.164,1.171,.194],[-.173,1.186,.194],[-.199,1.183,.194],[-.2,1.171,.194]],.003,ink,6)
   const flaskFaces30=idx.splice(firstFlask30)
   // The curved zipper follows the lid. A narrow reflector sits above the tag.
   line([[-.123,1.211,.286],[-.089,1.237,.295],[0,1.247,.295],
         [.089,1.237,.295],[.123,1.211,.286]],.0024,metal,6)
   const zipStart30=xyz.length
   patch(.08,1.246,.298,.006,.009,.003,.002,steel,8)
   line([[.08,1.247,.301],[.086,1.222,.307],[.094,1.223,.307],[.082,1.245,.302]],.0023,base,6)
   const zipEnd30=xyz.length
   for(let s of [-1,1])patch(.086*s,.95,.339,.027,.004,.0017,.001,0xb9c9cf,8)
   for(let s of [-1,1]){
    line([[s*.12,.963,.326],[s*.127,.992,.327],[s*.126,1.037,.327],[s*.116,1.062,.328],[s*.087,1.077,.325],[0,1.078,.323]],.0032,piping,6)
    line([[s*.148,.932,.252],[s*.152,1.015,.252],[s*.152,1.117,.259],[s*.132,1.214,.254],[s*.08,1.252,.248],[0,1.264,.238]],.0031,base,5)
   }
   line([[-.096,.987,.339],[-.087,.991,.34],[-.067,.991,.34]],.0027,0xb9cbd4,5)
   patch(.079,1.001,.341,.023,.012,.002,.003,ink,8)
   for(let k=0;k<3;k++)line([[.063+.009*k,.994,.344],[.072+.009*k,1.008,.344]],.0019,0xdce1dd,5)
   const first30=idx.length
   for(const i of flaskFaces30)idx.push(i)
   pack=finish(hip)
   if(look)pack.pocket30={end:first30,first:zipStart30,slider:pack.attributes.position.array.slice(zipStart30,zipEnd30),amount:0}
   pack.web27=pack.attributes.position.array.slice(0,edge27)
   pack.pin27=Float32Array.from({length:edge27/3},(_,j)=>1-ease((pack.web27[j*3+2]-.044)/.104))
   line([[0,0,0],[.015,-.022,.013],[.009,-.051,.014]],.003,wine)
   oval(.009,-.049,.014,.008,.008,.007,brass)
   patch(.009,-.078,.016,.015,.025,.004,.005,wine)
   patch(.009,-.076,.021,.01,.017,.001,.002,brass)
   line([[.009,-.097,.016,.004],[.009,-.13,.02,.01]],.008,wine)
   tag=finish()
  }
  if(look&&phone27){
   for(let m of [head,body,pack,tag,iris19,tail19,lips20,brows20,fringe20,
     ...limbs.flatMap(l=>[l.upperLeg,l.lowerLeg,l.arm,l.forearm,l.fist,l.shoe,l.sock20])]){
    if(!m)continue
    const a=m.attributes.color.array,bytes=new Uint8Array(a.length)
    for(let i=0;i<a.length;i++)bytes[i]=clamp(Math.round(255*a[i]),0,255)
    m.addAttribute('color',new T.BufferAttribute(bytes,3,true))
   }
  }
  return {body,head,limbs,pack,tag,still:[],eye19,iris19,tail19,lips20,brows20,fringe20}
 }
 // Crowd optimisation. Visitors who stand or salute share one baked mesh per pose.
 function bindStill(T,root){
  root.updateMatrixWorld(true)
  const p=[],n=[],c=[],idx=[],v=new T.Vector3(),nm=new T.Matrix3()
  root.traverseVisible(o=>{
   if(!o.isMesh||!o.geometry.index||o.material!==cloth)return
   let g=o.geometry,base=p.length/3
   nm.getNormalMatrix(o.matrixWorld)
   for(let i=0;i<g.attributes.position.count;i++){
    v.fromBufferAttribute(g.attributes.position,i).applyMatrix4(o.matrixWorld)
    p.push(v.x,v.y-hip,v.z)
    v.fromBufferAttribute(g.attributes.normal,i).applyMatrix3(nm).normalize()
    n.push(v.x,v.y,v.z)
    v.fromBufferAttribute(g.attributes.color,i);c.push(v.x,v.y,v.z)
   }
   for(let i of g.index.array)idx.push(base+i)
  })
  const g=new T.BufferGeometry()
  for(let [key,a] of [['position',p],['normal',n],['color',c]])g.addAttribute(key,new T.Float32BufferAttribute(a,3))
  g.setIndex(idx);g.computeBoundingSphere();return g
 }
 window.studentModel=function(T,variant=0,hero=false,look=null){
  const id=abs(variant|0)%6,key=id+(hero?10:0)
  if(!look&&!kits.has(key))kits.set(key,tailor(T,id,hero))
  if(!cloth)cloth=new T.MeshLambertMaterial({vertexColors:T.VertexColors})
  const data=look?tailor(T,id,hero,look):kits.get(key),person=new T.Group()
  function piece(name,geometry,parent=person){
   const m=new T.Mesh(geometry,cloth)
   m.name=name;m.receiveShadow=true;parent.add(m);return m
  }
  const body=piece('Jacket',data.body),head=piece('Head',data.head,body),joints=[]
  head.position.y=neck-hip
  const eyes=look?piece('眼睑',data.eye19,head):null
  const iris=look?piece('虹膜',data.iris19,eyes):null
  const tail=data.tail19?piece('发束',data.tail19,head):null
  const lips=look?piece('唇线',data.lips20,head):null
  const brows=look?piece('眉峰',data.brows20,head):null
  const fringe=data.fringe20?piece('额发',data.fringe20,head):null
  if(fringe)fringe.position.set(0,1.721-neck,-.087)
  if(eyes)eyes.position.y=1.595-neck
  if(tail)tail.position.set(0,(look?.hair===4?1.545:look?.hair===6?1.538:look?.hair===3?1.66:1.681)-neck,look?.hair===4?.126:look?.hair===6?.065:look?.hair===3?.016:.172)
  const pack=hero?piece('Satchel',data.pack,body):null,tag=hero?piece('WishTag',data.tag,pack):null
  if(tag)tag.position.set(.168,1.153-hip,.248)
  for(let j=0;j<2;j++){
   const d=data.limbs[j],s=j?'R':'L',leg=piece('Hip.'+s,d.upperLeg),calf=piece('Knee.'+s,d.lowerLeg,leg),foot=piece('Ankle.'+s,d.shoe,calf)
   const arm=piece('Shoulder.'+s,d.arm),elbow=piece('Elbow.'+s,d.forearm,arm)
   calf.position.y=-thigh;foot.position.y=-shin;elbow.position.y=-.304
   joints.push({leg,calf,foot,arm,elbow})
  }
  // The top-level order is also used for contact shadows, kicks and shots.
  let raised=false,lastTime=-1,phase=0,speed=0
  const mo28={v:new Float32Array(21),run:0,stair:0,grade:0,tread:0,period:0}
  
  function rig(t,speed,carry){
   const run=mo28.run,power=ease(speed/.87),breath=sin(2.61*t+id)*.003
   const clip=mo28.v,stair=abs(mo28.stair),sprint=ease((speed-3.8)/3.3)
   if(power)library28(mo28,phase)
   const wave=sin(phase*tau),inStep=sin(phase*tau*2)
   const rest=1-power,shift=rest*(.007*sin(t*1.373+id)+.003*sin(.587*t))
   const bodyPhase=phase*tau*2+.208*run
   const bob=power*(-.01-.052*run-.054*stair+.927*clip[0])-.005*rest
   const weight=shift+power*(.91*clip[1]+.0035*sin(phase*tau-.174)*(1-run))
   const lift=hip+bob,turn=-power*clip[3]*.94
   const lean=power*(.044+.102*run+.079*sprint+.091*max(0,mo28.stair)+.83*clip[5])
   const roll=clip[4]*power*.69-clip[6]*power*.30-.0042*rest*cos(1.373*t+id)
   body.position.set(weight,lift+breath,0)
   body.rotation.set(-lean,-turn,roll+.004*sin(t*1.6+id)-shift*.87,'YXZ')
   head.rotation.set(lean*.74+breath-.008*sin(bodyPhase+.46)*power+.057*stair,turn*.79+.038*sin(t*1.34+id),-.7*roll+.59*shift)
   if(pack){
    pack.position.y=(.007+.007*run)*power*cos(bodyPhase+.79)+.004+breath*.43
    pack.rotation.z=.019*wave*power
    tag.rotation.set(-.18-.22*sin(phase*tau*2-.7)*power,.18*sin(4.3*t),.13+.29*sin(phase*tau-.37)*power+.08*cos(3*t))
   }
   for(let j=0;j<2;j++){
    const {leg,calf,foot,arm,elbow}=joints[j],s=j*2-1,cycle=(phase+(j?0:.5))%1
    // Heel strike, flat support, toe off, airborne return. Keep the sole above ground.
    const contact=.481-run*.205,stride=min(.439+run*.055,speed*contact/(2*cadence(speed)))
    let z,y=0,pitch=0
    if(cycle<contact){
     let u=cycle/contact
     z=stride*(2*u-1)
     pitch=power*(.17*(1-ease(4*u))-(.46+.18*run)*ease((u-.72)/.28))
    }else{
     let u=(cycle-contact)/(1-contact)
     z=stride*cos(PI*u)
     y=power*(.139+.219*run)*sin(PI*u)**1.65*(1+.25*cos(PI*u))
     pitch=power*((.63+.18*run)*ease((u-.2)/.62)-(.46+.18*run))
    }
    const b28=j?7:14
    const swing=-s*clip[2]*.093*power
    // NPCs use the same recorded ankle paths with a cheaper local solve.
    if(!look&&power){
     z+=(-clip[b28+3]*power-z)*.72
     y+=(max(0,clip[b28+4]+min(0,clip[b28+5])*.104)*power-y)*.71
     pitch+=(clip[b28+5]*power*.51-pitch)*.67
    }
    z-=swing
    const h=lift-ankle-y-max(.075*sin(pitch),-.17*sin(pitch))
    const reach=clamp(hypot(h,z),.2,thigh+shin-.0003)
    const hipAngle=atan2(-z,h)+acos(clamp((thigh*thigh+reach*reach-shin*shin)/(2*thigh*reach),-1,1))
    const bend=-acos(clamp((reach*reach-thigh*thigh-shin*shin)/(2*thigh*shin),-1,1))
    leg.position.set(s*.094+weight,lift,swing)
    leg.rotation.set(hipAngle,0,s*(.018+.015*(1-power))-shift/.842)
    calf.rotation.x=bend
    foot.rotation.set(pitch-hipAngle-bend,-s*.06,-leg.rotation.z)
    // The upper arm swings against the thigh. Raising the hand overrides gait.
    const screen=s>0&&carry,vow=s>0&&raised
    arm.position.set(weight+s*.206,shoulder+bob+breath+s*.196*roll,-.455*lean+s*.196*turn)
    const ax28=-.116+power*(-.07-.212*run+(2.38-.951*run)*clip[b28]-.045*sprint)
     +rest*(.014*sin(2.61*t+id+s*.384)+.008*s)
    const az28=clamp(.109+power*(.036+clip[b28+1]*.59)+s*rest*.008*sin(t*.837),.079,.29)
    arm.rotation.set(vow?.88:screen?.23:ax28,vow?.24:screen?0:s*power*(.041+.156*run)*(1+ax28*.35),vow?.31:screen?.32:s*az28,'YXZ')
    elbow.geometry=vow?data.limbs[j].fist:data.limbs[j].forearm
    elbow.rotation.set(vow?1.91:screen?.95:.287+power*(clamp(clip[b28+2]*(.95-.14*run),.235,1.68)-.287),0,vow?-.26:-s*.084)
   }
  }
  function cadence(v){
   const u=v/clamp(person.scale.y,.83,1.13)
   const hz=min(2.09,.703+.248*min(u,2.15)+.116*max(0,u-2.15)+.055*ease((u-2.1)/1.7))
   const flight=mo28.tread?clamp(v/(2*mo28.tread),.65,2.05):hz
   return hz+(flight-hz)*abs(mo28.stair)
  }
  if(!hero&&!data.still.length){
   rig(0,0,false);data.still[0]=bindStill(T,person)
   raised=true;rig(0,0,false);data.still[1]=bindStill(T,person);raised=false
  }
  person.animate=function(t=0,walking=false,holding=false,velocity=1.38){
   const dt=lastTime<0?0:clamp(t-lastTime,0,.09)
   const target=walking?clamp(velocity,0,12):0
   speed=dt===0?target:speed+(target-speed)*(1-Math.exp(-dt*17))
   if(speed<.014)speed=0
   const goal=mo28.grade,blend=dt?1-Math.exp(-dt*13):1
   mo28.stair+=(goal-mo28.stair)*blend
   if(!goal&&abs(mo28.stair)<.008){mo28.stair=0;mo28.tread=0}
   mo28.run=ease((speed-1.93)/1.46)
   const cycle28=cadence(speed)
   mo28.period=1/cycle28
   phase=(phase+dt*cycle28*ease(speed/.46))%1
   lastTime=t
   if(!hero){
    const still=!speed&&!holding
    head.visible=!still
    for(const {leg,arm} of joints)leg.visible=arm.visible=!still
    if(still){
     body.geometry=data.still[+raised]
     body.position.set(0,hip+.002*sin(2.4*t+id),0);body.rotation.set(0,.009*sin(1.41*t+id),0)
     return
    }
    body.geometry=data.body
   }
   rig(t,speed,holding)
  }
  if(look)person.rig16={head,body,pack,joints,data,eyes,iris,tail,lips,brows,fringe,motion28:mo28,phase19:()=>phase,cadence20:()=>cadence(speed),speed20:()=>speed}
  person.salute=function(up=true){raised=up;person.animate(0);return person}
  person.animate();return person
 }
})()

;
'use strict'
// A deterministic drawing of bud, twig, grass and bloom textures.
// Each cell has its own margin. All model coordinates are in metres.
const nursery43=[]
function shrub43(x,y,z,w,h,d,kind=0,blossoms=0){nursery43.push({x,y,z,w,h,d,kind,blossoms})}
function bed43(x,y,z,w,d,kind=0){nursery43.push({x,y,z,w,d,kind,bed:true})}
function fcLeaf20(k,a,d){
 if(k!=='normal'&&k!=='color')return new T.Float32BufferAttribute(a,d)
 const n=k==='normal',b=n?new Int8Array(a.length):new Uint8Array(a.length)
 for(let i=0;i<a.length;i++)b[i]=n?Math.round(clamp(a[i],-1,1)*127):Math.round(clamp(a[i],0,1)*255)
 return new T.BufferAttribute(b,d,true)
}
function floraAtlas43(){
 const c=document.createElement('canvas');c.width=c.height=1024
 const g=c.getContext('2d'),r=seeded4(804219);g.scale(.5,.5)
 g.lineCap=g.lineJoin='round'
 const grey=v=>'rgb('+[v,v,v].map(x=>Math.round(Math.min(255,Math.max(x,0)))).join(',')+')'
 function line(x,y,u,v,w,col,dx=0){
  g.beginPath();g.moveTo(x,y);g.quadraticCurveTo((x+u)/2+dx,(y+v)/2,u,v)
  g.lineWidth=w;g.strokeStyle=col;g.stroke()
 }
 function leaflet(x,y,a,l,w,v,slim=false){
  g.save();g.translate(x,y);g.rotate(a);g.scale(l,w)
  const bow=.25*(r()-.5),tip=slim?.12:.03,mid=.47+.16*r()
  g.beginPath();g.moveTo(0,0)
  g.bezierCurveTo(.11,-.36,mid,-.67,1,bow-tip)
  g.quadraticCurveTo(.56,.74+bow,.19,.26);g.quadraticCurveTo(.015,.077,0,0)
  const grad=g.createLinearGradient(.41,-.44,.55,.43)
  for(let [t,q] of [[0,.69],[.27,.91],[.51,.81],[.53,.65],[.93,.87],[1,.97]])grad.addColorStop(t,grey(v*q))
  g.fillStyle=grad;g.fill();g.clip()
  const seed=r()
  g.globalAlpha=.28;line(.04,0,.96,bow-.03,.03,grey(v*1.17))
  g.globalAlpha=.17
  if(!slim)for(let s of [-1,1])for(let i=0;i<5;i++){
   let u=.18+.119*i, y0=u*(bow-.03)
   line(u,y0,u+.171,y0+s*.31,.013,grey(v*1.11),.06)
  }
  g.globalAlpha=.17
  for(let i=0;i<10;i++)g.fillStyle=i%2?'#fff':'#232323',g.fillRect(r(),r()-.47,.012,.012)
  g.restore()
 }
 function shoot(x,y,ang,len,breadth,v,fine=0){
  let n=fine?11:4+Math.floor(r()*3)
  g.save();g.translate(x,y);g.rotate(ang)
  const bend=(r()-.5)*len*.27
  line(0,0,0,-len,fine?2.8:5,grey(.67*v),bend)
  line(1,0,1,-len,1.6,grey(.86*v),bend)
  for(let j=0;j<n;j++)for(let s of [-1,1]){
   let u=(j+.06+.37*r())/n,t=2*bend*u*(1-u),z=-len*u
   let L=breadth*(.53+.64*Math.sin((u+.06)*2.9))*(.85+r()*.26)
   leaflet(t,z,-pi/2+s*(.51+.76*(1-u)+.34*r()),L,L*(fine?.245:.50+.28*r()),v*(.84+.28*r()+.077*u),fine)
  }
  leaflet(0,-len,-pi/2-.22+r()*.44,breadth*.79,breadth*(fine?.15:.46),v*1.08)
  g.restore()
 }
 function blossom(x,y,radius,species){
  g.save();g.translate(x,y);g.rotate(r()*tau)
  const cnt=[9,13,6,17][species],tint=['#ffebec','#fff9ed','#ffe3dd','#fff8dd'][species]
  for(let j=0;j<cnt;j++){
    let a=j*2.399963,rad=.075*radius*Math.sqrt((j+1)/cnt)
    const len=radius*(.80+.19*r()),width=len*(species===2?.89:species===0?.67:.35)
    g.save();g.rotate(tau*j/cnt+.085*r());g.translate(rad,-.023*radius);g.scale(width,len)
    g.beginPath();g.moveTo(0,-.05);g.bezierCurveTo(-.25,-.22,-.68,-.66,-.31,-.918)
    g.quadraticCurveTo(-.16,-1.027,-.036,-.92);g.quadraticCurveTo(.197,-1.06,.346,-.913)
    g.bezierCurveTo(.61,-.71,.29,-.238,0,-.05)
    let grad=g.createLinearGradient(0,0,.16,-1)
    grad.addColorStop(0,'#8b5133');grad.addColorStop(.22,species%2?'#ede2b3':'#d68583')
    grad.addColorStop(.78,tint);grad.addColorStop(1,'#fffefa')
    g.fillStyle=grad;g.fill();g.clip()
    g.globalAlpha=.185
    for(let y=-3;y<=3;y++)line(0,-.042,y*.117,-.95,.019,y%2?'#946c4e':'#fff',y*.025)
    g.restore()
  }
  let mid=radius*(species===3?.211:.175)
  g.beginPath();g.arc(0,0,mid,0,tau);g.fillStyle='#89541b';g.fill()
  for(let i=0;i<59;i++){
   let a=i*2.4,rr=mid*Math.sqrt(i/53)
   g.beginPath();g.arc(cos(a)*rr,sin(a)*rr,.169*mid,0,tau)
   g.fillStyle=['#ffe380','#ffba22','#fff4ae','#e9962c'][i%4];g.fill()
  }
  g.restore()
 }
 for(let cell=0;cell<16;cell++){
  g.save();g.translate((cell%4)*512,(cell>>2)*512)
  g.beginPath();g.rect(9,9,494,494);g.clip()
  if(cell<6){
   const fine=cell===4||cell===5
   const count=[5,6,4,6,5,7][cell]
   for(let j=0;j<count;j++){
     const spread=(j/(count-1)-.5)*1.58
     shoot(256+(r()-.5)*51,482-r()*39,spread+r()*.118-.064,(.92+.15*r())*(329-158*Math.abs(spread)),fine?73:70+12*r(),217+32*r(),fine)
   }
   shoot(255,490,.17*(r()-.5),355,76,235,fine)
  }else if(cell<10){
   const n=[72,48,92,35][cell-6]
   for(let i=0;i<n;i++){
    let x=236+(r()-.5)*325,l=(.23+.73*r())*448,t=x+(x-241)*.29+(r()-.5)*112
    let w=(cell===9?12:4)+r()*9,dx=(r()-.5)*73
    let shade=135+113*r(),grad=g.createLinearGradient(x,492,t,492-l)
    grad.addColorStop(0,grey(.39*shade));grad.addColorStop(.43,grey(.8*shade));grad.addColorStop(1,grey(shade*1.19))
    g.beginPath();g.moveTo(x-w/2,503);g.quadraticCurveTo(x+dx-w*.76,492-l*.687,t,493-l)
    g.quadraticCurveTo(x+dx+w*.7,492-l*.681,x+w/2,503)
    g.fillStyle=grad;g.fill()
   }
  }else if(cell<12){
   for(let j=0;j<6;j++){
    let x=100+j*61+r()*36, y=53+155*r()
    let a=Math.atan2(x-252,485-y),L=Math.hypot(x-252,485-y)
    line(252,482,x,y,5,'#aabe79')
    for(let k=0;k<9;k++){
     let u=.066+.77*r()
     leaflet(252+(x-252)*u,482+(y-482)*u,a-pi/2+(k%2?1:-1)*(.6+.79*r()),.181*L,.092*L,152+r()*86)
    }
   }
  }else blossom(256,256,244,cell-12)
  g.restore()
 }
 const tex=new T.CanvasTexture(c);tex.anisotropy=2
 return tex
}
// Local patches are batched by area for frustum culling. The high-frequency
// stems and cupped flower petals have their own near layer.

const orchard27=(()=>{
 const groups=[],v=new THREE.Vector3(),last=new THREE.Vector3(999,999,999),eye=new THREE.Vector3()
 let previous=-1,facing=-1,zoom=-1,season=-1
 function add(list,target,mat,name,depth,kind){
  // Tile membership is stable. Split for the unsigned-short index limit.
  let pending=[],points=0
  function pack(){
   if(!points)return
   const geo=new T.BufferGeometry(),rows=[]
   for(const [key,n,Type,normalized,field] of [
    ['position',3,Float32Array,false,'p'],['normal',3,Int8Array,true,'n'],
    ['color',3,Uint8Array,true,'c'],['uv',2,kind===0?Float32Array:Uint16Array,kind!==0,'uv'],
    ['bend43',1,Float32Array,false,'bend']
   ]){
    if(field==='bend'&&kind!==2)continue
    const a=new Type(n*points)
    let offset=0
    for(const item of pending){
     const arr=item.buf[field]
     if(!normalized)a.set(arr,offset)
     else if(Type===Int8Array)for(let j=0;j<arr.length;j++)a[offset+j]=Math.round(clamp(arr[j],-1,1)*127)
     else {
      const s=Type===Uint8Array?255:65535
      for(let j=0;j<arr.length;j++)a[offset+j]=Math.round(clamp(arr[j],0,1)*s)
     }
     offset+=arr.length
    }
    geo.addAttribute(key,new T.BufferAttribute(a,n,normalized))
   }
   let base=0,cap=0
   for(const {buf,x,y,z,r,mask,nearOnly} of pending){
    const shift=src=>{
     const ids=new Uint16Array(src.length)
     for(let i=0;i<src.length;i++)ids[i]=src[i]+base
     return ids
    }
    const high=shift(buf.ix)
    const mid=buf.mid?shift(buf.mid):high
    const far=buf.far?shift(buf.far):mid
    rows.push({x,y,z,r,mask,nearOnly,high,mid,far,active:null,level:0})
    base+=buf.p.length/3
    cap+=Math.max(high.length,mid.length,far.length)
   }
   const index=new T.BufferAttribute(new Uint16Array(cap),1).setDynamic(true)
   geo.setIndex(index);geo.computeBoundingSphere()
   const mesh=new T.Mesh(geo,mat)
   mesh.name=name;mesh.userData.garden27=true;mesh.renderOrder=kind?2:0
   mesh.receiveShadow=true;mesh.castShadow=true
   if(depth)mesh.customDepthMaterial=depth
   target.add(mesh)
   const record={rows,index,geo,mesh,kind}
   groups.push(record)
   for(const row of rows)if(row.mask!==2)row.active=row.high
   upload(record)
   points=0;pending=[]
  }
  for(const item of list){
   if(!item.buf.ix.length)continue
   const n=item.buf.p.length/3
   if(n+points>65532)pack()
   if(n>65532)throw Error('树木单元超过索引上限')
   pending.push(item);points+=n
  }
  pack()
 }
 function upload({rows,index,geo,mesh}){
  let count=0
  for(const {active} of rows)if(active){
   index.array.set(active,count)
   count+=active.length
  }
  geo.setDrawRange(0,count);mesh.visible=count>0
  if(count){
   index.updateRange.offset=0;index.updateRange.count=count
   index.needsUpdate=true
  }
 }
 function focus(){
  // Conservative cone, including space behind the eye for cast shadows.
  // Distant card reduction is unrelated to the count of wish ribbons.
  const w=winter.visible?2:1,a=cam.position,quality=window.FCStart20?.safe?-1:mode13
  const focal=clamp(1.0/Math.tan(cam.fov*.0087266463)*.532,.8,3.25)
  const angle=Math.atan(Math.sqrt(1+cam.aspect*cam.aspect)*Math.tan(cam.fov*.0087266463))
  cam.getWorldDirection(v)
  if(quality===previous&&season===w&&Math.abs(zoom-focal)<.04&&Math.abs(facing-angle)<.016&&last.distanceToSquared(a)<.48&&eye.dot(v)>.9987)return
  last.copy(a);eye.copy(v);zoom=focal;facing=angle;season=w;previous=quality
  const cone=Math.cos(angle+.224)
  const close=(quality<0?13:mobile?19+quality*3:31+quality*7)*focal
  const mid=close*2.28,cast=quality>0?29:12
  for(const group of groups){
   let dirty=false
   const botany=group.kind===2
   for(const row of group.rows){
    const dx=row.x-a.x,dz=row.z-a.z,dy=row.y-a.y
    const dist=Math.sqrt(dx*dx+dy*dy+dz*dz)
    const gap=dist-row.r
    let level=0
    if((row.mask&w)!==0&&(gap<cast||dx*v.x+dy*v.y+dz*v.z>=cone*dist-row.r)){
     // 1.6m hysteresis prevents a repeated LOD change while standing at a boundary.
     if(gap<(botany?close*.88:close)+(row.level===3?1.6:0))level=3
     else if(!row.nearOnly&&gap<mid+(row.level===2?1.6:0))level=2
     else if(!row.nearOnly&&(!botany||gap<mid*1.85))level=1
    }
    row.level=level
    const use=level===3?row.high:level===2||(w===2&&level===1&&group.kind===0)?row.mid:level===1?row.far:null
    if(row.active!==use){row.active=use;dirty=true}
   }
   if(dirty)upload(group)
  }
 }
 function full(){
  lilies27.update(true)
  previous=-99
  for(const group of groups){
   for(const row of group.rows)row.active=(row.mask&1)?row.high:null
   upload(group)
  }
 }
 return {add,focus,full}
})()
// A 2D crown-density field in map coordinates. Ground shading follows the
// light vector instead of freezing a mid-afternoon projected tree in the bake.
function groveShadow27(){
 if(groveShadow27.tex)return groveShadow27.tex
 const c=document.createElement('canvas'),safe=window.FCStart20?.safe
 c.width=safe?256:512;c.height=c.width
 campusResources.noteCanvas('树荫与建筑投影27',c.width,c.height,c)
 const a=c.getContext('2d'),r=seeded4(492718)
 a.fillStyle='#000';a.fillRect(0,0,c.width,c.height)
 a.scale(c.width/136,c.height/68);a.translate(77,101)
 for(const [x,z,h,k] of trees){
  if(z> -28||z< -103||x< -84||x>66)continue
  const radius=k==='votive'?2.42:h*(k==='tall'?.184:.324)
  const phases=14+Math.round(radius*7)
  for(let i=0;i<phases;i++){
   const u=i*2.39996,span=radius*Math.sqrt(r())*.9
   const px=x+Math.cos(u)*span,pz=z+Math.sin(u)*span,sz=radius*(.17+.24*r())
   a.fillStyle='rgba(255,0,0,'+(.21+.39*r())+')'
   a.beginPath();a.ellipse(px,pz,sz,sz*(.46+.66*r()),u,0,Math.PI*2);a.fill()
  }
 }
 const t=new T.CanvasTexture(c)
 t.flipY=false;t.name='庭荫 · 树冠密度'
 return groveShadow27.tex=t
}

const lilies27=(()=>{
 const base=[],pool={};let installed,extra=[],prior=-1
 function lower(o,mid,far){
  const g=o.geometry,a=g.index
  if(!a||a.array.length<=mid.length||far.length>mid.length)return
  const hi=a.array.slice(),med=new Uint16Array(mid),lo=new Uint16Array(far)
  a.setDynamic(true)
  o.userData.garden27=true
  let active=hi
  return level=>{
   const selected=level===2?hi:level===1?med:lo
   if(active===selected)return
   a.array.set(selected);a.updateRange.offset=0;a.updateRange.count=selected.length;a.needsUpdate=true
   g.setDrawRange(0,selected.length);active=selected
  }
 }
 function tile(dst,start,row,step,us,vs,wrap){
  for(let i=1;i<us.length;i++)for(let j=1;j<vs.length;j++){
   const a=us[i-1],b=wrap?us[i]%row:us[i],u=start+vs[j-1]*step,v=start+vs[j]*step
   dst.push(u+a,u+b,v+b,u+a,v+b,v+a)
  }
 }
 function sections(n,stride){
  const a=[]
  for(let i=0;i<n;i+=stride)a.push(i)
  a.push(n);return a
 }
 function register(o,id,slices){
  const mid=[],far=[]
  if(id===1){
   let start=0
   for(const d of slices){
    tile(mid,start,d,d,sections(d,2),[0,2,3,4],true)
    tile(far,start,d,d,sections(d,3),[0,2,4],true)
    start+=5*d
   }
  }else if(id===0){
   for(let i=0;i<o.geometry.attributes.position.count;i+=30){
    tile(mid,i,4,5,[0,2,4],[0,1,3,5])
    tile(far,i,4,5,[0,2,4],[0,2,5])
   }
  }
  base.push({o,id,select:mid.length?lower(o,mid,far):null})
  prior=-1
 }
 function releaseLater(){
  campusResources.keep(pool,'pond27',()=>{
   for(const {o} of base){
    o.parent?.remove(o);o.geometry.dispose();o.material.map?.dispose();o.material.dispose()
   }
   base.length=0;prior=-1;fcFetching20=false;lake4.dirty=true
  })
 }
 function wetLeaf(o){
  const g=o.geometry,uv=g.attributes.uv
  const safe=window.FCStart20?.safe,n=safe?88:187,sides=safe?24:40
  const expected=n*6*(sides+1)+53*3*17+3*9*4*3*5
  if(uv.count!==expected)return
  const mid=[],far=[]
  let start=0
  for(let i=0;i<n+53;i++){
   const d=i<n?sides:16,k=i<n?5:2
   for(let v=0;v<=k;v++)for(let u=0;u<=d;u++){
    const a=tau*u/d
    uv.setXY(start+v*(d+1)+u,v/k*Math.cos(a),v/k*Math.sin(a))
   }
   tile(mid,start,d,d+1,sections(d,2),k===5?[0,2,4,5]:[0,1,2])
   tile(far,start,d,d+1,sections(d,k===5?(safe?2:4):2),k===5?[0,2,5]:[0,2])
   start+=(k+1)*(d+1)
  }
  const tail=g.index.array.subarray(n*sides*30+53*16*12)
  mid.push(...tail);far.push(...tail)
  uv.needsUpdate=true
  o.material.onBeforeCompile=s=>{
   s.uniforms.reedTime27=wind4;s.uniforms.reedSky27=climate15.air15;s.uniforms.reedSeason27=climate15.season15
   s.vertexShader='uniform float reedTime27;uniform vec4 reedSky27;varying vec2 veins27;\n'+s.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
    veins27=uv;
    float wave27=sin(1.48*reedTime27+position.x*2.39+position.z*.87);
    transformed.y+=wave27*dot(uv,uv)*(.011+.012*reedSky27.y)*smoothstep(.36,.89,position.y);
   `)
   s.fragmentShader='uniform float reedSeason27;varying vec2 veins27;\n'+s.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
    float rho27=length(veins27);
    float theta27=atan(veins27.y,veins27.x+.00001);
    float vein27=abs(sin(theta27*9.+rho27*.53+.17*sin(theta27*3.)));
    float blade27=1.-smoothstep(.009,.081,vein27*rho27);
    diffuseColor.rgb*=.97+.11*blade27+.032*cos(112.*rho27-3.*vein27);
    if(reedSeason27<.5)diffuseColor.rgb*=vec3(1.15,1.16,.95);
    if(reedSeason27>1.5)diffuseColor.rgb*=vec3(1.36,.961,.728);
   `)
  }
  o.material.needsUpdate=true
  return lower(o,mid,far)
 }
 function update(all=false){
  const root=V21.detail.find(e=>e[3]===lotus21)?.mesh
  if(root!==installed){
   extra=[];prior=-1;installed=root
   if(root)for(const o of root.children)if(o.name==='夏荷 · 盾状卷边立叶'){
    const select=wetLeaf(o)
    if(select)extra.push(select)
   }
  }
  if(!base.length&&!extra.length)return
  const d=Math.hypot(cam.position.x+32,cam.position.z+58.45,cam.position.y-.6)
  if(base.length&&mobile&&!wintertime&&(d<56||Math.hypot(p.x+32,p.z+58.45)<52))campusResources.touch(pool)
  const lens=clamp(.532/Math.tan(cam.fov*.0087266463),.92,3.4)
  const near=(window.FCStart20?.safe?6.8:mobile?9.2+mode13*1.87:20)*lens
  const level=all||d<near+(prior===2?.82:0)?2:d<near*2.36+(prior===1?1.2:0)?1:0
  if(level===prior)return
  prior=level
  for(const {o,id,select} of base){
   if(id===4)o.visible=level===2
   if(select)select(level)
  }
  for(const select of extra)select(level)
  lake4.dirty=true
 }
 return {register,releaseLater,update}
})()
// One shared mesh above the beds and the pond. Flight position and the angle
// of each hinged wing vary in the vertex stage. Summer evenings switch to
// a few slow, independently pulsing lights near the water.
const flightGarden31=(()=>{
 let mesh
 const sites=[[27.26,.916,-58.25],[27.17,.954,-51.95],[27.16,1.25,-66.31],[21.86,.89,-61.36],[17.93,1.31,-54.7],[30.93,.93,-59.5],[14.48,1.18,-51.77],[11.7,.81,-62.62],[-11.6,.94,-58.94],[-20.3,.79,-63.7],[-25.5,.93,-68.22],[-32.61,.72,-55.03],[-29.13,1.05,-52.31],[-39.2,.96,-57.2],[-43.21,.77,-63.71],[-46.83,1.025,-58.96]]
 function create(){
  const geometry=new T.BufferGeometry(),centers=[],wings=[],indices=[]
  const shape=[[.00,.40],[.54,.81],[1.04,.89],[.99,.37],[.83,.05],[.68,-.11],[.81,-.4],[.72,-.71],[.33,-.61],[.03,-.31]]
  for(let i=0;i<sites.length;i++)for(let s of [-1,1]){
   const begin=centers.length/3
   const append=(x,y,b)=>{centers.push(...sites[i]);wings.push(s*x,y,b,i)}
   append(.31,.0,.015)
   for(let j=0;j<shape.length;j++){
    append(...shape[j],1.)
    indices.push(begin,begin+1+j,begin+(j+1)%shape.length+1)
   }
  }
  geometry.addAttribute('position',new T.Float32BufferAttribute(centers,3))
  geometry.addAttribute('wing31',new T.Float32BufferAttribute(wings,4))
  geometry.setIndex(indices)
  const mat=new T.ShaderMaterial({side:T.DoubleSide,transparent:true,depthWrite:false,uniforms:{phase31:climate15.elapsed15,glow31:u15(0),amount31:u15(1),vane31:climate15.wind31},
   vertexShader:`attribute vec4 wing31;
    uniform float phase31,glow31,amount31;
    uniform vec4 vane31;
    varying vec4 hue31;
    varying float rim31;
    void main(){
     float n=wing31.w;
     float t=phase31*(.82+.19*sin(n*5.43))+.05+n*1.88;
     vec3 point=position+vec3(.374*sin(t*1.51)+.283*sin(t*.43),.125*sin(t*2.78)+.12*sin(t*.63),.426*cos(t*1.78)+.609*sin(t*.86));
     point.xz+=.13*vane31.xy;
     float d=distance(cameraPosition,point);
     float value=amount31*(1.-smoothstep(8.,15.5,d))*smoothstep(.127,.371,d);
     vec4 v=viewMatrix*vec4(point,1.);
     rim31=wing31.z;
     if(glow31>.5){
      float spark=pow(.5+.5*sin(t*2.72+.87*sin(t*.99)),3.);
      v.xy+=wing31.xy*max(.026,.005*d);
      hue31=vec4(1.,.967,.497,value*(.108+.822*spark));
     }else{
      float yaw=atan(.566*cos(t*1.51)+.12*cos(t*.43),-.759*sin(t*1.78)+.52*cos(t*.86));
      float flap=.417+.73*sin(41.*t+2.16*cos(7.2*t));
      float lengthWing=.042+.005*sin(n*2.57);
      vec2 wing=vec2(wing31.x*cos(flap),wing31.y);
      vec2 offset=mat2(cos(yaw),-sin(yaw),sin(yaw),cos(yaw))*wing;
      vec3 spread=vec3(offset.x,abs(wing31.x)*sin(flap)+.15*wing31.y,offset.y);
      v+=viewMatrix*vec4(spread*lengthWing,0.);
      vec3 col=mix(vec3(.984,.632,.157),vec3(1.,.99,.825),step(.58,fract(n*.42)));
      if(mod(n,5.)>3.5)col=vec3(.486,.796,1.);
      col*=.93+.08*cos(flap)+.08*wing31.y;
      if(abs(wing31.x)<.04)col*=.12;
      hue31=vec4(col,value);
     }
     gl_Position=projectionMatrix*v;
    }`,
   fragmentShader:`uniform float glow31;
    varying vec4 hue31;varying float rim31;
    void main(){
     vec4 c=hue31;
     if(glow31>.5)c.a*=1.-smoothstep(.015,.91,rim31);
     else c.rgb*=1.-.84*smoothstep(.735,.97,rim31);
     if(c.a<.011)discard;
     gl_FragColor=c;
    }`})
  mesh=new T.Mesh(geometry,mat);mesh.name='花径 · 春蝶与流萤'
  mesh.renderOrder=3;mesh.frustumCulled=false;summer.add(mesh)
 }
 return ()=>{
  const env=E15,dark=climate15.night15.value,pos=cam.position
  const glow=dark>.48,season=env.season
  const weight=(1.-1.64*env.rain-.59*env.fog)*clamp(glow?(dark-.48)*4.2:(.48-dark)*4.2,0,1)
  if(season>1||glow&&season!==1||window.FCStart20?.safe||inside5||weight<.01||
   pos.y>16.8||pos.z<-84||pos.z>-36||pos.x<-63||pos.x>47||
   !sites.some(s=>Math.hypot(pos.x-s[0],pos.z-s[2],pos.y-s[1])<16.9)){
   if(mesh)mesh.visible=false
   return
  }
  if(!mesh)create()
  mesh.visible=true;mesh.material.uniforms.glow31.value=glow?1:0;mesh.material.uniforms.amount31.value=weight
 }
})()

function gardenWind43(){
 flightGarden31()
 orchard27.focus();lilies27.update()
}
function plantGardens43(){
 const atlas=floraAtlas43(),rand=seeded4(633242)
 const V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z),up=V(0,1,0),C=h=>new T.Color(h),J=v=>(rand()*2-1)*v
 const leaves=new T.MeshLambertMaterial({vertexColors:T.VertexColors,map:atlas,side:T.DoubleSide,alphaTest:.39})
 leaves.spray31=true
 leaves.onBeforeCompile=s=>{
  s.uniforms.bedNight31=climate15.night15
  s.uniforms.walker31=climate15.walker31;s.uniforms.plantWind31=climate15.water31;s.uniforms.grassWind43=wind4;s.uniforms.bedSeason27=climate15.season15
  s.vertexShader='uniform vec3 walker31;uniform vec4 plantWind31;attribute float bend43;uniform float grassWind43;\n'+s.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
   float gust43=sin(1.654*grassWind43+.64*position.x-.573*position.z);
   float flicker43=cos(2.97*grassWind43+.96*position.z+1.338*position.x);
   vec2 brush31=position.xz-walker31.xy;
   float brushStrength31=walker31.z*(1.-smoothstep(.079,.54,length(brush31)))*bend43;
   transformed.xz+=brushStrength31*brush31*.694;
   transformed.y-=brushStrength31*.086+plantWind31.x*.009*bend43;
   transformed.xz+=bend43*vec2(.031*gust43+.012*flicker43,.019*flicker43)*(.42+.65*plantWind31.z);
   transformed.y-=bend43*.005*abs(gust43);
  `).replace('#include <lights_lambert_vertex>','#include <lights_lambert_vertex>\n#ifdef DOUBLE_SIDED\nvLightBack=vLightFront;\n#endif')
  s.fragmentShader='uniform float bedNight31,bedSeason27;\n'+s.fragmentShader.replace('#include <map_fragment>',T.ShaderChunk.map_fragment.replace('map, vUv )','map, vUv, -0.57 )')).replace('#include <alphatest_fragment>',`#include <alphatest_fragment>
     diffuseColor.rgb /= mix(1.,max(.38,diffuseColor.a),.69);
     if(vUv.y>.25){
       if(bedSeason27<.5)diffuseColor.rgb*=vec3(1.17,1.17,.99);
       if(bedSeason27>1.5)diffuseColor.rgb*=vec3(1.34,.923,.78);
     }
     diffuseColor.rgb+=vec3(.021,.032,.015)*texelColor.g;
     float fresh31=(1.-bedNight31)*smoothstep(.18,.85,diffuseColor.g);
     totalEmissiveRadiance+=diffuseColor.rgb*(vUv.y<.25?.231:.154)*fresh31;
  `).replace(' * getShadowMask();',' * mix(.28,1.,getShadowMask());')
 }
 const depth=new T.MeshDepthMaterial({depthPacking:T.RGBADepthPacking,map:atlas,alphaTest:.52,side:T.DoubleSide})
 const patch=()=>({pos:[],n:[],uv:[],tint:[],bend:[],ix:[]})
 const regions=new Map()
 let main,near
 function region(x,z){
  let id=Math.floor((x+4)/14)+':'+Math.floor((z+17)/14)
  if(!regions.has(id))regions.set(id,[patch(),patch()])
  ;[main,near]=regions.get(id)
 }
 function pt(b,p,n,c,g,k,u,v,w){
  b.pos.push(p.x,p.y,p.z);b.n.push(n.x,n.y,n.z)
  b.tint.push(c.r*g,c.g*g,c.b*g)
  b.uv.push(((k%4)+.012+.976*u)*.25,(3-(k>>2)+.012+.976*v)*.25)
  b.bend.push(w)
 }
 function blade(b,k,o,offset,lateral,n,tone,shade,wind){
  const h=lateral.clone().multiplyScalar(.5),top=o.clone().add(offset),i=b.bend.length
  const lo=n.clone().addScaledVector(up,-.23).normalize()
  pt(b,o.clone().sub(h),lo,tone,shade,k,0,0,.016*wind)
  pt(b,o.clone().add(h),lo,tone,shade,k,1,0,.016*wind)
  pt(b,top.clone().add(h),n,tone,1,k,1,1,wind)
  pt(b,top.clone().sub(h),n,tone,1.063,k,0,1,wind)
  b.ix.push(i,i+1,i+2,i,i+2,i+3)
 }
 function cluster(pos,vel,width,a,n,k,tint,occlusion,wind){
  const d=vel.clone().normalize()
  const w=V().crossVectors(d,Math.abs(d.y)>.915?V(0,0,1):up).normalize().applyAxisAngle(d,a).multiplyScalar(width)
  blade(main,k,pos,vel,w,n,tint,occlusion,wind)
 }
 const shadows=patch()
 function cast(x,y,z,rx,rz,intensity){
  let o=shadows.pos.length/3
  for(let [i,j] of [[-1,-1],[-1,1],[1,1],[1,-1]]){
    shadows.pos.push(x+i*rx,y+.006+rand()*.0009,z+j*rz);shadows.uv.push(.5+i*.5,.5+j*.5);shadows.tint.push(intensity,intensity,intensity)
  }
  shadows.ix.push(o,o+1,o+2,o,o+2,o+3)
 }
 const pinks=[0xe75260,0xfd8587,0xffb2ad,0xffe0d9],yellow=[0xffce43,0xffad33,0xffed94,0xffe699],cream=[0xfff3dd,0xffe5bf,0xfffffd,0xffd5cd]
 function daisy(x,y,z,h,rad,hue,petals,a){
  // Curved stems meet funnel-shaped flower heads. Head and top of stem share wind weight.
  let axis=V(cos(a),0,sin(a)),side=V(-sin(a),0,cos(a)),lean=.19+.65*rand()
  const base=V(x,y,z),ctr=base.clone().addScaledVector(up,h).addScaledVector(axis,h*.113)
  const n=up.clone().addScaledVector(axis,lean).normalize(),fold=V().crossVectors(n,side).normalize()
  const c=C(hue).multiplyScalar(1.12+J(.08)),w=.78*h
  const stem=V().subVectors(ctr,base)
  const g=C(0x87aa55)
  for(let e of [side,axis]){
    const v=e.clone().multiplyScalar(.0028)
    let i=near.bend.length
    for(let t of [0,.5,1])for(let s of [-1,1]){
     const q=base.clone().addScaledVector(stem,t).addScaledVector(axis,.012*sin(pi*t)).addScaledVector(v,s*(1-t*.42))
     pt(near,q,up,g,.51+.51*t,12,.50+s*.006,.50+.014*t,w*t)
    }
    near.ix.push(i,i+1,i+2,i+1,i+3,i+2,i+2,i+3,i+4,i+3,i+5,i+4)
  }
  const id=near.bend.length
  pt(near,ctr,n,c,.94,petals,.5,.5,w)
  for(let j=0;j<9;j++){
    let dir=tau*j/8,dx=cos(dir),dz=sin(dir)
    let tangent=side.clone().multiplyScalar(dx).addScaledVector(fold,dz)
    const v=ctr.clone().addScaledVector(tangent,rad*1.04).addScaledVector(n,rad*(.32+.163*sin(a+3*dir)))
    pt(near,v,n.clone().addScaledVector(tangent,.56).normalize(),c,1.05+J(.13),petals,.5+dx*.497,.5+dz*.497,w)
    if(j)near.ix.push(id,id+j,id+j+1)
  }
 }
 // Keep UVs within a cell. The corners of the octagon exactly cover the petal tips.
 const shrubs=[0x4f8133,0x638f34,0x82a741,0x608842,0x527d39,0x729948,0x89ad45]
 function bush(x,y,z,rx,h,rz,type,count){
  const o=V(x,y,z),f=(type===4),shade=shrubs[Math.floor(rand()*shrubs.length)]
  const base=C(shade)
  if(type===5)base.set(0x537948)
  const branches=Math.round((FCStart20.safe?10:22)*Math.pow(rx*rz*h,.53))+10
  for(let i=0;i<branches;i++){
   let a=tau*(i*.381966+J(.042)),u=(i+.5)/branches,t=Math.sqrt(1-u*u)
   const outward=V(cos(a)*t,u,sin(a)*t)
   const dir=outward.clone().addScaledVector(up,.13+.26*rand()).normalize()
   let b=V(rx*outward.x,h*outward.y,rz*outward.z)
   const width=(.56+.48*rand())*Math.min(.76,.13+Math.sqrt(rx*rz))
   const d=dir.clone().multiplyScalar(width*(.78+.32*rand()))
   const p=o.clone().addScaledVector(up,.073*h).addScaledVector(b,.84+J(.162)).addScaledVector(d,-.563)
   if(p.y<y-.01)p.y=y-.01
   const col=base.clone().lerp(C(shrubs[i%7]),.38).multiplyScalar(.777+.45*u+J(.174))
   if(type===2)col.multiplyScalar(1.09)
   const k=f?4+i%2:i%4
   cluster(p,d,width,a*2.551,dir,k,col,.52,.18+.14*u)
  }
  if(count){
   const tint=type===1?cream:type===2?yellow:pinks
   for(let k=0;k<count;k++){
    const a=2.4*k+x,r=.73*Math.sqrt(rand()),b=Math.sqrt(1-r*r)
    const ht=h*(b*.84+.28+J(.157))
    daisy(x+rx*r*cos(a),y,z+rz*r*sin(a),ht,.041+rand()*.031,tint[k%4],12+(type%4),a)
   }
  }
  cast(x,y,z,rx*1.38,rz*1.381,.82)
 }
 function grass(x,y,z,h,b,t,shade){
  let dir=rand()*tau
  const top=V(x,y-.01,z),offset=V(h*J(.26),h,h*J(.12))
  const colour=C([0x84a540,0x729643,0x9bb34d,0x729d42,0x82a14a,0x6a8933][Math.floor(rand()*6)]).multiplyScalar(shade)
  const strips=mobile?2:3
  for(let j=0;j<strips;j++){
    let a=dir+pi*j/strips,k=6+(j+t)%4
    blade(main,k,top,offset,V(cos(a)*b,0,sin(a)*b),V(J(.33),1,J(.33)).normalize(),colour,.61,.6+h*.52)
  }
 }
 function plantBed(x,y,z,w,d,type){
  const area=w*d, trimmed=type===1
  const count=Math.floor(area*(trimmed?1.8:1.3)*(FCStart20.safe?.45:1))
  for(let j=0;j<count;j++){
   let u=x+J((w-.12)*.5),v=z+J((d-.12)*.5)
   region(u,v)
   const wave=sin(u*2.86+sin(v*1.34)*1.4)*cos(v*1.971)
   grass(u,y,v,.133+.133*rand()+.062*wave+.11*trimmed,.46+rand()*.41,j,1.013+wave*.139)
  }
  const wide=w>d,span=wide?w:d,cross=wide?d:w
  const rows=trimmed?Math.max(1,Math.floor(cross/.66)):1
  const clusters=Math.max(2,Math.ceil(span/(trimmed?.614:1.86)))
  for(let i=0;i<clusters;i++)for(let row=0;row<rows;row++){
   let l=span*((i+.5+J(.19))/clusters-.5),a=trimmed?cross*((row+.5+J(.14))/rows-.5):J(cross*.254)
   let u=x+(wide?l:a),v=z+(wide?a:l)
   region(u,v)
   const tone=(Math.floor(i/3)+row+Math.floor(Math.abs(x*.7)))%3
   const r=(trimmed?.342:.39)+J(.062)
   bush(u,y,v,r,.288+rand()*.16,r,trimmed?tone:4,trimmed?5:0)
   if(!trimmed){
    const col=tone===2?cream:tone?yellow:pinks
    for(let j=0;j<(mobile?2:8);j++){
     const b=rand()*tau,d=.48*rand(),h=.392+rand()*.277
     const xx=u+cos(b)*d,zz=v+sin(b)*d
     cluster(V(xx,y,zz),V(.063*cos(b),h*.887,.068*sin(b)),.335,b,up,j%2+10,C(0x729d40),.51,.346)
     daisy(xx,y,zz,h,.041+rand()*.035,col[j%4],12+tone,b)
    }
   }
  }
 }
 for(const {x,y,z,w,h,d,kind,blossoms,bed} of nursery43){
  region(x,z)
  if(bed)plantBed(x,y,z,w,d,kind)
  else bush(x,y,z,w,h,d,kind,blossoms)
 }

 {
  const r=seeded4(15928),ref=()=>r()-.5
  for(const [x,z,w,d] of lawns18){
   const count=Math.round(w*d*(window.FCStart20?.safe?.28:.91))
   for(let i=0;i<count;i++){
    const u=x+ref()*(w-.3),v=z+ref()*(d-.3),a=r()*tau,s=.024+r()*.048
    region(u,v)
    const p=V(u,.116,v),axis=V(cos(a),0,sin(a)),lat=V(-sin(a),0,cos(a))
    const tint=C([0xb59045,0xc19b69,0x9e893b,0xe0b655,0xac8a4a][i%5])
    const id=near.bend.length
    for(const [j,k,h,b] of [[-1,0,.12,.77],[-.14,.43,0,.71],[1,0,.23,1],[-.14,-.43,.07,.92],[0,0,.15,1]]){
     const q=p.clone().addScaledVector(axis,j*s).addScaledVector(lat,k*s).addScaledVector(up,h*s)
     pt(near,q,up,tint,b,12,.5+j*.008,.5+k*.008,.013)
    }
    near.ix.push(id,id+1,id+4,id+1,id+2,id+4,id+2,id+3,id+4,id+3,id,id+4)
   }
  }
 }
 // Low rosettes at the edge of the beds. Folded leaves use continuous vertex
 // colour across the ridge. Everything shares the existing near-only indices.
 if(!window.FCStart20?.safe){
  const r31=seeded4(228412),tones31=[0x88b152,0x61973a,0x80a53f,0x86b269,0x99b652]
  const iris31=(x,z,radius,h,spin,variant)=>{
   region(x,z)
   const count=mobile?4:6
   for(let j=0;j<count;j++){
    const a=spin+2.39996*j,axis=V(cos(a),0,sin(a)),lateral=V(-sin(a),0,cos(a))
    const len=radius*(.57+r31()*.54),span=len*(.088+.153*r31())
    const rise=h*(.57+.42*r31()),tone=C(tones31[(j+variant)%tones31.length])
    const base=V(x,.111,z),id=near.bend.length
    const nod=(f,v,g,b,s)=>{
     const point=base.clone().addScaledVector(axis,f*len).addScaledVector(lateral,v*span).addScaledVector(up,rise*g)
     const normal=up.clone().addScaledVector(lateral,v*.69).addScaledVector(axis,(f-.47)*1.15).normalize()
     pt(near,point,normal,tone,b,13,.501+.004*v,.502+.002*f,s)
    }
    nod(0,0,0,.31,.008)
    nod(.47,-1,.82,.74,.153)
    nod(.47,0,.897,1.20,.155)
    nod(.47,1,.81,.88,.153)
    nod(1,.14,.69+r31()*.4,1.25,.321)
    near.ix.push(id,id+1,id+2,id,id+2,id+3,id+2,id+1,id+4,id+3,id+2,id+4)
   }
  }
  for(const [x,z,w,d] of lawns18){
   const span=Math.max(w,d),side=w>d?d:w,row=w>d
   const count=Math.ceil(span/(mobile?2.53:1.68))
   for(let i=0;i<count;i++){
    const b=((i+.19+.64*r31())/count-.5)*(span-.56),edge=r31()<.5?-1:1
    const offset=(side*.5-.24)*edge
    const u=x+(row?b:offset),v=z+(row?offset:b)
    iris31(u,v,.119+.126*r31(),.144+.17*r31(),r31()*tau,i)
    const a=r31()*tau
    if(i%3===1){
     const h=.232+.186*r31()
     daisy(u,.115,v,h,.033+r31()*.027,[0xfffbf0,0xffeeab,0xfff1c7,0xffe9ee][i%4],13,a)
     daisy(u+.057*cos(a),.115,v+.063*sin(a),h*.79,.034,0xffefd9,13,a+.42)
    }
   }
  }
  // Pockets, not a continuous border. The tallest flowers rise through the hedge.
  for(const [x,z,angle] of [[27.2,-51.95,.2],[27.19,-54.07,.28],[27.17,-58.23,.02],[27.09,-61.41,.19],[27.12,-66.24,-.55],[27.08,-70.5,.3],[30.92,-59.53,2.7],[15.02,-51.43,.78],[9.92,-61.,2.39],[-11.52,-57,-.6],[-23.73,-70.3,1.55],[-46.89,-59.,.17]]){
   region(x,z)
   const k=Math.floor(r31()*3)
   for(let b=0;b<(mobile?5:9);b++){
    const a=b*2.39996+angle,r=.042+.142*r31()
    const u=x+r*cos(a),v=z+1.86*r*sin(a),h=.525+.181*r31()
    const tint=[0xffb3bd,0xffd0d4,0xffecdb,0xffeff0,0xff99ae][(k+b)%5]
    const q=angle+sin(b*1.53)*1.036
    daisy(u,.11,v,h,.041+r31()*.029,tint,b%3===1?13:12,q)
    if(b%2===0)blade(near,11,V(u,.115,v),V(-.054*sin(a),h*.86,.097*cos(a)),V(.29*sin(a),.0,.26*cos(a)),up,C(0x92b85b),.61,h*.63)
   }
  }
 }

 const petals27=[]
 for(const [a,b] of regions.values())for(const buf of [a,b]){
  if(!buf.ix.length)continue
  let xmin=1e5,xmax=-1e5,zmin=1e5,zmax=-1e5
  for(let i=0;i<buf.pos.length;i+=3){
   xmin=Math.min(xmin,buf.pos[i]);xmax=Math.max(xmax,buf.pos[i]);zmin=Math.min(zmin,buf.pos[i+2]);zmax=Math.max(zmax,buf.pos[i+2])
  }
  if(buf===a){
   buf.mid=[];buf.far=[]
   for(let j=0;j<buf.ix.length;j+=6){
    const first=buf.ix[j],grass=buf.bend[first+2]>.5
    if(!grass||j%12===0)for(let t=0;t<6;t++)buf.mid.push(buf.ix[j+t])
    if(!grass&&j%12===0)for(let t=0;t<6;t++)buf.far.push(buf.ix[j+t])
   }
  }
  buf.p=buf.pos;buf.c=buf.tint
  petals27.push({buf,x:(xmax+xmin)*.5,y:.45,z:(zmax+zmin)*.5,r:Math.hypot(xmax-xmin,zmax-zmin)*.51,mask:1,nearOnly:buf===b})
 }
 orchard27.add(petals27,summer,leaves,'花圃 · 四季花叶与草木',depth,2)
 const sh=new T.BufferGeometry()
 sh.addAttribute('position',new T.Float32BufferAttribute(shadows.pos,3));sh.addAttribute('uv',new T.Float32BufferAttribute(shadows.uv,2));sh.setIndex(shadows.ix)
 const shade=genTex4(128,(g,n)=>{
  const grad=g.createRadialGradient(n/2,n/2,0,n/2,n/2,n/2)
  grad.addColorStop(0,'rgba(27,22,11,.75)');grad.addColorStop(.57,'rgba(22,28,13,.44)');grad.addColorStop(1,'rgba(7,22,10,0)')
  g.fillStyle=grad;g.fillRect(0,0,n,n)
 })
 const ao=new T.Mesh(sh,new T.MeshBasicMaterial({map:shade,transparent:true,depthWrite:false,opacity:.83}))
 ao.name='花圃 · 枝叶下的阴影';ao.renderOrder=-1;summer.add(ao)
}

;
'use strict';
const T=THREE,$=s=>document.getElementById(s),pi=Math.PI,tau=pi*2,cos=Math.cos,sin=Math.sin,clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),vec=(...v)=>new T.Vector3(...v)
let seed=1877;function rnd(){seed=(Math.imul(1664525,seed)+1013904223)>>>0;return seed/4294967296}
const canvas=$('world'),scene=new T.Scene(),cam=new T.PerspectiveCamera(56,1,.16,780)
let renderer
renderer=new T.WebGLRenderer({canvas,antialias:false,alpha:false,powerPreference:'default'})
renderer.shadowMap.enabled=false;renderer.shadowMap.type=T.PCFSoftShadowMap;renderer.shadowMap.autoUpdate=false
const mobile=true
let autoScale15=1,mode13=0;window.low4=true
try{
 const last=Number(localStorage.getItem('fc1.preview25.quality-mobile-v20'))
 if(!FCStart20.safe&&[1,2,3].includes(last)){mode13=last;window.low4=false}
}catch{}
function resize(){
 if(FCStart20.preview)return
 const w=Math.max(innerWidth,1),h=Math.max(innerHeight,1)
 const cap=FCStart20.safe?480000:[1150000,1350000,1690000,2070000][mode13]
 const px=Math.min(devicePixelRatio||1,FCStart20.safe?1:[1.88,2,2.22,2.45][mode13],Math.sqrt(cap/(w*h)),renderer.capabilities.maxTextureSize/Math.max(w,h))
 const ratio=autoScale15*px*(FCStart20.safe?.78:1)
 // r94 setPixelRatio also resizes the canvas. Allocate just once per change.
 if(renderer.setDrawingBufferSize){
  const size=renderer.getSize()
  if(size.width!==w||size.height!==h||Math.abs(ratio-renderer.getPixelRatio())>.0001)
   renderer.setDrawingBufferSize(w,h,ratio)
 }else{renderer.setPixelRatio(ratio);renderer.setSize(w,h,false)}
 cam.aspect=w/h;cam.updateProjectionMatrix()
}
resize();addEventListener('resize',resize)
// Three r94 multiplies hemispheric and directional light by the same shadow mask.
// The indirect ambient term survives even in a fully occluded room.
const sun=new T.DirectionalLight(0xfff0d8,.47),hemisphere=new T.HemisphereLight(0xf3faff,0xffe6d2,.225)
const ambient=new T.AmbientLight(0xfffbf6,.47),bounce=new T.DirectionalLight(0xffeed9,.07)
bounce.position.set(4,2,-3)
let roomGain=1
try{roomGain=clamp(Number(localStorage.getItem('fc1.preview25.roomgain'))||1,.85,1.08)}catch{}
sun.target.position.set(0,0,-32);scene.add(sun.target);sun.position.set(-73,88,27);sun.castShadow=true;const mapSize4=Math.min(mobile?2048:4096,renderer.capabilities?.maxTextureSize||4096);sun.shadow.mapSize.set(mapSize4,mapSize4)
Object.assign(sun.shadow.camera,{left:-151,right:151,top:127,bottom:-127,near:.5,far:346});sun.shadow.camera.updateProjectionMatrix();sun.shadow.bias=-.000185*(4096/mapSize4);renderer.shadowMap.needsUpdate=true
scene.add(sun,ambient,hemisphere,bounce);scene.fog=new T.FogExp2(0xc7e7f2,.0045)
let campus=new T.Group(),indoor=new T.Group(),summer=new T.Group(),winter=new T.Group(),dest=campus,room='',wintertime=false,sunset=0
scene.add(campus,indoor);campus.add(summer,winter);winter.visible=false
// Full-screen sky rays retain the same view through the mirror camera.
const sky=new T.Mesh(new T.PlaneBufferGeometry(2,2),new T.ShaderMaterial({
 depthWrite:false,depthTest:false,uniforms:{dusk:{value:0}}
}));sky.renderOrder=-20;sky.frustumCulled=false;scene.add(sky)
// Merge repeated geometry into small static batches, separating seasonal objects.
const unitBox=new T.BoxBufferGeometry(),balls=[new T.IcosahedronBufferGeometry(1,0),new T.IcosahedronBufferGeometry(1,1)],cache={},M=new T.Matrix4(),N=new T.Matrix3(),Q=new T.Quaternion(),V=vec(),C=new T.Color(),E=new T.Euler()
// Keep complete architectural pieces together. Sort only the unindexed,
// static exterior batches once, then truncate their draw ranges at distance.
// No duplicate vertex buffers or second draw per batch.
const field23={building:false,parts:[],batches:[],last:vec(1e4,0,0),zoom:0}
function tag23(start,w,h,d){
 const a=Math.abs(w),b=Math.abs(h),c=Math.abs(d)
 const longest=Math.max(a,b,c),middle=Math.max(Math.min(a,b),Math.min(b,c),Math.min(a,c))
 // Keep long rails, walls, decking and large sheets at every distance.
 const detail=longest<3.1&&(middle<.079||longest<.178)
 const list=field23.parts
 if(!list.length||Boolean((list.length-1)%2)!==detail){
  if(!list.length&&detail)list.push(0)
  list.push(start)
 }
}
function compact23(mesh,plain){
 const list=field23.parts,geo=mesh.geometry
 if(plain&&list.length>1&&!geo.index&&fcCount20>4800){
  list.push(fcCount20)
  let retained=0
  for(let i=0;i+1<list.length;i+=2)retained+=list[i+1]-list[i]
  if(retained>0&&retained<.954*fcCount20){
   for(const [key,src] of [['position',pos],['normal',norm],['color',cols]]){
    let offset=0
    const dst=geo.attributes[key].array
    for(let k=0;k<=1;k++)for(let j=k;j+1<list.length;j+=2){
     dst.set(src.subarray(list[j],list[j+1]),offset)
     offset+=list[j+1]-list[j]
    }
   }
   field23.batches.push({mesh,count:retained/3,far:false})
  }
 }
 list.length=0
}
function distance23(){
 const f=field23,eye=cam.position
 const zoom=E15.photo||E15.play?0:cam.projectionMatrix.elements[5]
 if(eye.distanceToSquared(f.last)<2.25&&f.zoom===zoom)return
 f.zoom=zoom;f.last.copy(eye)
 for(const q of f.batches){
  const g=q.mesh.geometry
  if(!q.bounds){
   if(!g.boundingBox)g.computeBoundingBox()
   q.bounds=g.boundingBox.clone().applyMatrix4(q.mesh.matrixWorld)
  }
  const far=zoom>0&&q.bounds.distanceToPoint(eye)>(q.far?49:56)*Math.max(.83,zoom/1.81)
  if(far!==q.far){
   q.far=far
   g.setDrawRange(0,far?q.count:Infinity)
  }
 }
}
let fcCount20=0,pos=new Float32Array(440000),norm=new Int8Array(440000),cols=new Uint8Array(440000),walls=[],campusWalls=walls,stamp=[],windows=[],chunks=0
function flush(material,shadow=true){
 if(!fcCount20)return
 const geo=new T.BufferGeometry()
 geo.addAttribute('position',new T.BufferAttribute(pos.slice(0,fcCount20),3))
 geo.addAttribute('normal',new T.BufferAttribute(norm.slice(0,fcCount20),3,true))
 geo.addAttribute('color',new T.BufferAttribute(cols.slice(0,fcCount20),3,true))
 trim7(geo);let mesh=new T.Mesh(geo,material||new T.MeshLambertMaterial({vertexColors:T.VertexColors}));mesh.castShadow=shadow&&!room;mesh.receiveShadow=!room;dest.add(mesh);if(field23.building)compact23(mesh,!material);chunks++;fcCount20=0;return mesh
}
function add(g,x,y,z,w,h,d,c,ry=0,rx=0,rz=0){
 if(field23.building)tag23(fcCount20,w,h,d)
 M.compose(V.set(x,y,z),Q.setFromEuler(E.set(rx,ry,rz,'YXZ')),vec(w,h,d));N.getNormalMatrix(M)
 let p=g.attributes.position,n=g.attributes.normal,ix=g.index,r=ix?ix.count:p.count;C.set(c)
 if(fcCount20+r*3>pos.length){
  const size=Math.max(pos.length*2,fcCount20+r*3)
  const expand=ar=>{const out=new ar.constructor(size);out.set(ar);return out}
  pos=expand(pos);norm=expand(norm);cols=expand(cols)
 }
 const R=Math.round(clamp(C.r,0,1)*255),G=Math.round(clamp(C.g,0,1)*255),B=Math.round(clamp(C.b,0,1)*255)
 for(let f=0;f<r;f++){
  const i=ix?ix.array[f]:f,j=fcCount20
  V.fromBufferAttribute(p,i).applyMatrix4(M);pos[j]=V.x;pos[j+1]=V.y;pos[j+2]=V.z
  V.fromBufferAttribute(n,i).applyMatrix3(N).normalize()
  norm[j]=Math.round(127*V.x);norm[j+1]=Math.round(127*V.y);norm[j+2]=Math.round(127*V.z)
  cols[j]=R;cols[j+1]=G;cols[j+2]=B;fcCount20+=3
 }
 if(fcCount20>420000)flush()
}
function box(x,y,z,w,h,d,c,rot=0,rx=0,rz=0){let g=unitBox
 if((panels5||room&&room!=='gym'&&room!=='ceremony'&&room!=='class')&&Math.max(w,h,d)>1.77){
   let a=Math.ceil(w/1.31),b=Math.ceil(h/1.39),r=Math.ceil(d/1.31),k='panel'+a+'-'+b+'-'+r
   g=cache[k]||(cache[k]=new T.BoxBufferGeometry(1,1,1,a,b,r))
 }
 add(g,x,y,z,w,h,d,c,rot,rx,rz)}
function ball(x,y,z,w,h,d,c,detail=0){add(balls[detail],x,y,z,w,h,d,c,rnd()*tau)}
function cyl(x,y,z,t,b,h,c,n=12){let k=t/b+'-'+n;add(cache[k]||(cache[k]=new T.CylinderBufferGeometry(t/b,1,1,n)),x,y,z,b,h,b,c)}
function wall(x,z,w,d,h){let e=[x-w/2,z-d/2,x+w/2,z+d/2];if(Number.isFinite(h))e.height=h;walls.push(e);return e}
function sign(x,y,z,w,h,text,color,bg,rot=0){
 const page=document.createElement('canvas');page.width=w<1.5?128:w<4?256:512;page.height=Math.min(1024,Math.max(64,Math.round(page.width*h/w)));const a=page.getContext('2d')
 if(bg){a.fillStyle=bg;a.fillRect(0,0,page.width,page.height)}
 a.fillStyle=color;a.font='bold '+Math.min(page.height*.75,page.width*.94/Math.max(text.length*.85,1))+'px "Songti SC","STKaiti",serif';a.textAlign='center';a.textBaseline='middle';a.fillText(text,page.width*.5,page.height*.52,page.width*.96)
 let tex=new T.CanvasTexture(page);tex.anisotropy=4; tex.minFilter=T.LinearFilter;tex.generateMipmaps=false
 let s=new T.Mesh(new T.PlaneBufferGeometry(w,h),new T.MeshBasicMaterial({map:tex,transparent:true,side:T.DoubleSide,alphaTest:.08}));s.position.set(x,y,z);s.rotation.y=rot;dest.add(s);return s
}
function arc(x,z,r,start,end,width,c,y=.08,n=40){
 for(let i=0;i<n;i++){let a=start+(end-start)*(i+.5)/n;box(x+r*cos(a),y,z+r*sin(a),width,.017,r*(end-start)/n*1.04,c,-a)}
}
const white=0xfff9e9,stone=0xded9c9,slate=0x435264,red=0xb33525,gold=0xffc159,blue=0x315471,jade=0x29756d
function hoop(x,z,dir){
 box(x,1.73,z,.15,3.46,.19,0x195246);box(x+dir*.49,3.45,z,1.1,.12,.13,0x215247)
 x+=dir;box(x,3.53,z,.1,1.18,1.86,white);box(x+dir*.06,3.4,z,.028,.54,.79,red);box(x+dir*.08,3.4,z,.025,.44,.68,white)
 arc(x+dir*.36,z,.26,0,tau,.065,0xe35326,3.08,20)
 for(let i=0;i<10;i++)box(x+dir*.36+.195*cos(i*.628),2.89,z+.195*sin(i*.628),.02,.35,.02,white)
}
// P9. The short arm of the L terminates on the boarding-house lane.
const tableCourt43={x:75,z:-53.6,w:10.36,d:25.64,cols:[72.45,77.55],rows:[-43.4,-48.5,-53.6,-58.7,-63.8]}
// Beyond the school walls. Each building gets a different floor count and
// a pattern of recessed windows. All four elevations share one GPU draw.
function blocks20(){
 const pos20=[],data=[],col=[],attrs=[],ix=[]
 const rnd20=seeded4(602349)
 function add(i,x,z,H){
  const n=Math.max(3,Math.round(H/3.12)),h=3.042*n+.361
  const tint=[0xd9d2c3,0xc4b5a7,0xe4dbc7,0xdbb49f,0xb4b6b8,0xcaa28d,0xd6b39f][Math.floor(rnd20()*7)]
  const color=new T.Color(tint)
  box(x,h/2-.344,z,15.992,h+.661,13.991,tint)
  box(x,h,z,16.62,.406,14.57,0xbfb6ac)
  box(x,h+.194,z,16,.214,13.96,0x827974)
  const sign=i%2?1:-1
  box(x+sign*3.27,h+.865,z,4.6,1.258,4.07,0xadb0ae)
  box(x+sign*3.27,h+1.532,z,4.84,.134,4.247,0xd6cdbd)
  for(let u=0;u<3;u++)box(x-4.18*sign,h+.412,z+u*2.91-2.722,.723,.536,1.238,0xa7aaa8)
  if(i%5===4)box(x+3,h+1.519,z+.714,.06,2.89,.06,0x86817a)
  for(let j=0;j<4;j++){
   const a=j*pi*.5,m=cos(a),s=sin(a),depth=j%2?8.07:7.07,wide=j%2?7:8
   const ax=x+s*depth,az=z+m*depth,b=pos20.length/3
   const columns=j%2?5:6
   for(let [u,v] of [[0,0],[1,0],[1,1],[0,1]]){
    pos20.push(ax+(2*u-1)*wide*m,.093+v*(h-.23),az-(2*u-1)*wide*s)
    data.push(u*columns,v*n,i*7+j)
    col.push(color.r,color.g,color.b)
    attrs.push(s,0,m)
   }
   ix.push(b,b+1,b+2,b,b+2,b+3)
  }
 }
 function finish(){
  const g=new T.BufferGeometry()
  for(let [k,v] of [['position',pos20],['facade20',data],['normal',attrs],['tint20',col]])g.addAttribute(k,new T.Float32BufferAttribute(v,3))
  g.setIndex(ix)
  const mat=new T.ShaderMaterial({
   uniforms:{...climate15,dusk20:sky.material.uniforms.dusk},
   vertexShader:`attribute vec3 tint20,facade20;varying vec3 tint,uv0,n;varying float dist;
    void main(){
     vec4 v=modelViewMatrix*vec4(position,1.);
     tint=tint20;n=normal;dist=length(v.xyz);uv0=facade20;
     gl_Position=projectionMatrix*v;
    }`,
   fragmentShader:`varying vec3 tint,uv0,n;varying float dist;
    uniform float dusk20,night15;
    uniform vec3 sol15;
    uniform vec4 air15;
    float inside(vec2 d,vec2 s){return 1.-smoothstep(.0,.041,max(d.x-s.x,d.y-s.y));}
    void main(){
     vec2 cell=floor(uv0.xy),p=fract(uv0.xy);
     float z=fract(sin(dot(vec3(cell,uv0.z),vec3(13.72,7.93,4.12)))*731.18);
     vec2 d=abs(p-vec2(.49,.524));
     float l=max(dot(n,sol15),0.);
     float stair=step(.49,fract((cell.x+.137+floor(uv0.z*.867))*.25))*step(.44,fract(-cell.x*.25+.67));
     float w=.338-stair*.132;
     vec3 wall=tint*(.681+.4*l*(1.-.5*dusk20))*(.924+.081*z);
     wall*=.869+.131*smoothstep(.025,.08,p.y);
     wall*=mix(1.,.745,inside(d,vec2(w+.044,.301)));
     vec3 pane=mix(vec3(.208,.283,.346),vec3(.539,.622,.671),z);
     pane+=.202*step(.741,fract(z*4.384))*smoothstep(.345,.46,p.x);
     float on=smoothstep(.714,1.,z+.15*night15+.087*stair);
     pane=mix(pane,vec3(1.6,1.19,.699),on*(.703*dusk20+.213*night15));
     wall=mix(wall,mix(pane,wall*1.24,1.-smoothstep(.009,.027,min(d.x,abs(d.y-.137)))),inside(d,vec2(w,.264)));
     wall=mix(wall,tint*.97,inside(abs(p-vec2(.49,.216)),vec2(w+.053,.016)));
     vec3 haze=mix(vec3(.764,.815,.861),vec3(.904,.626,.527),dusk20);
     float density=.00329+.00118*dusk20+.005*air15.x+.02*air15.w;
     wall=mix(wall,haze,clamp(1.-exp(-dist*dist*density*density),0.,1.));
     gl_FragColor=vec4(wall,1.);
    }`
  })
  const o=new T.Mesh(g,mat)
  o.name='校外 · 远处的窗灯';campus.add(o)
 }
 return {add,finish}
}
// Haze catches sunset light along the ridges. Fade with the same overcast
// and fog parameters used for nearby trees, including in water reflections.
function ridgeMaterial20(band){
 return new T.ShaderMaterial({
  side:T.DoubleSide,
  uniforms:{...climate15,dusk20:sky.material.uniforms.dusk,band20:{value:band}},
  vertexShader:`attribute vec3 color;varying vec3 base,delta;varying float alt;
   void main(){base=color;delta=position-cameraPosition;alt=position.y;
    gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
   }`,
  fragmentShader:`varying vec3 base,delta;varying float alt;
   uniform float band20,dusk20,night15,season15;uniform vec4 air15;uniform vec3 sol15;
   void main(){
    vec3 d=normalize(delta);
    float facing=pow(max(0.,dot(d,sol15)),5.);
    float light=dot(base,vec3(.21,.72,.07));
    float lower=1.-smoothstep(6.,43.+band20*6.,alt);
    vec3 col=mix(base,vec3(.813,.837,.849),(.057+.065*band20)*lower);
    vec3 warm=mix(vec3(.304,.25,.327),vec3(.672,.511,.578),light*1.32-.2+band20*.027);
    warm+=vec3(.175,.085,.032)*(.055+.87*facing)*(.51+.31*band20);
    warm+=vec3(.137,.084,.034)*lower;
    col=mix(col,warm,dusk20*.916);
    col=mix(col,vec3(.423,.498,.626)*(.81+.28*light),.68*night15);
    col=mix(col,vec3(.756,.797,.831)*(.965-.331*night15),min(1.,.702*air15.x+air15.w));
    gl_FragColor=vec4(col,1.);
   }`
 })
}

// Local ball impact fields are shared by all net strands. The vertex stage
// retains the rim anchors and damps the impulse towards the frame.
const cordPulse20={now:{value:0},nets:[]}
function knit20(name,draw,kind,slot){
 const position=[],normal=[],rate=[],idx=[]
 const pulse={value:new T.Vector4(-100,0,0,0)}
 function strand(a,b,thick,lo,hi){
  const u=b.clone().sub(a).normalize(),n=vec().crossVectors(u,Math.abs(u.y)<.92?vec(0,1,0):vec(0,0,1)).normalize(),q=vec().crossVectors(u,n)
  const offset=position.length/3,rad=5
  for(let k=0;k<2;k++){
   const p=k?b:a
   for(let f=0;f<rad;f++){
    const t=tau*f/rad,w=n.clone().multiplyScalar(cos(t)).addScaledVector(q,sin(t))
    normal.push(w.x,w.y,w.z);rate.push(k?hi:lo)
    position.push(p.x+thick*w.x,p.y+thick*w.y,p.z+thick*w.z)
    if(k===0){
     const x=offset+f,y=offset+(f+1)%rad
     idx.push(x,y,x+rad,x+rad,y,y+rad)
    }
   }
  }
 }
 draw(strand)
 const g=new T.BufferGeometry()
 for(let [k,v] of [['position',position],['normal',normal],['cord20',rate]])g.addAttribute(k,new T.Float32BufferAttribute(v,k==='cord20'?1:3))
 g.setIndex(idx);g.computeBoundingSphere();g.boundingSphere.radius+=.72
 const mat=new T.MeshLambertMaterial({color:0xe1dfd2,emissive:kind?0x38352c:0x2b302a,side:T.DoubleSide})
 mat.onBeforeCompile=sh=>{
  sh.uniforms.age20=cordPulse20.now;sh.uniforms.pulse20=pulse
  sh.vertexShader='attribute float cord20;uniform float age20;uniform vec4 pulse20;\n'+sh.vertexShader.replace('#include <begin_vertex>',`
   #include <begin_vertex>
   float elapsed20=age20-pulse20.x;
   if(elapsed20>0. && elapsed20<1.78){
    float weight20=cord20*pulse20.w;
    float envelope20=sin(elapsed20*14.-cord20*.489)*exp(-elapsed20*3.86)*smoothstep(.0,.064,elapsed20);
    ${kind?`
     float drop20=sin(3.14*clamp(elapsed20*3.48,0.,1.))*weight20;
     transformed.xz+=position.xz*.392*drop20+vec2(.032,.017)*envelope20*weight20;
     transformed.y-=.117*drop20+.047*weight20*envelope20;
    `:`
     float dist20=distance(position.yz,pulse20.yz);
     float amp20=sin(18.*elapsed20-dist20*2.823)*exp(-1.24*dist20-3.9*elapsed20);
     transformed.x+=weight20*.51*amp20*smoothstep(.0,.053,elapsed20);
    `}
   }`)
 }
 mat.onBeforeCompile.toString=()=>'FC1net20.'+kind
 const o=new T.Mesh(g,mat)
 o.name=name;dest.add(o)
 cordPulse20.nets[slot]=pulse
 return o
}
function netBasket20(s,x,z){
 const slot=(s<0?0:2)+(z<0?0:1)
 const net=knit20('体育馆 · 篮网',strand=>{
  function point(k,j){
   const u=(k+.5*(j%2))*tau/12,r=[.242,.209,.168,.153,.152][j]
   return vec(cos(u)*r,-j*.103,sin(u)*r)
  }
  for(let k=0;k<12;k++){
   for(let j=0;j<4;j++)for(let d of [0,1]){
    strand(point(k,j),point(k+(j%2?d:-d),j+1),.0068,j/4,(j+1)/4)
   }
   strand(point(k,4),point(k+1,4),.0054,1,1)
  }
 },true,slot)
 net.position.set(x,3.076,z)
}
function netFoot20(side){
 const net=knit20('操场 · 球门网',strand=>{
  const point=(j,k)=>vec(side*(1.282+.411*cos(j*pi/28)),.079+j*.176,k*.1875)
  const w=(j,k)=>Math.max(0,sin(pi*j/14)*cos(k*pi/40))
  for(let k=-20;k<=20;k++)for(let j=0;j<=14;j++){
   const p=point(j,k)
   if(j<14)strand(p,point(j+1,k),.0091,w(j,k),w(j+1,k))
   if(k<20)strand(p,point(j,k+1),.0097,w(j,k),w(j,k+1))
  }
  for(let h of [-20,20]){
   for(let j=0;j<=14;j++){
    const p=point(j,h),q=vec(0,p.y,p.z)
    strand(p,q,j%14?.0091:.027,0,0)
    if(j<14)for(let v=1;v<8;v++){
     const n=point(j+1,h)
     strand(p.clone().lerp(q,v/8),n.clone().lerp(vec(0,n.y,n.z),v/8),.0093,0,0)
    }
   }
  }
  for(let k=-20;k<=20;k++)strand(point(14,k),vec(0,2.55,k*.1875),.009,0,0)
  for(let j=1;j<=6;j++)strand(vec(side*j*1.282/6,2.543,-3.75),vec(side*j*1.282/6,2.543,3.75),.009,0,0)
 },false,side<0?4:5)
 net.position.set(side*48,0,7)
}

async function grounds(){
 box(0,-.802,0,650,.36,610,0x8cba77)
 for(let [lo,hi] of [[-104,-18.54],[22.427,54],[66,115]]){
  let n=Math.ceil((hi-lo)/3.71),w=(hi-lo)/n
  box((lo+hi)*.5,.555,66,hi-lo,1.11,.45,0x827a6a)
  box((lo+hi)*.5,1.156,66,hi-lo,.105,.545,stone);wall((lo+hi)*.5,66,hi-lo,.45)
  for(let i=0;i<n;i++){
    let x=lo+w*i
    box(x,1.21,66,.408,2.42,.45,0x7b766a);box(x,2.447,66,.512,.098,.57,stone)
    for(let y of [1.32,2.25])box(x+w/2,y,66,w,.057,.064,0x233935)
    for(let j=1;j<20;j++)box(x+w*j/20,1.768,66,.025,1.278,.029,0x213c35)
  }
 }
 for(let [x,z,w,d] of [[-104,-36,.55,204],[115,-87.25,.55,101.5],[115,31,.55,70],[134,-20.25,.55,32.5],[124.5,-4,19.3,.55],[124.5,-36.5,19.3,.55]]){
   box(x,1,z,w,2.2,d,0xc4c5b6);box(x,2.127,z,w+.087,.124,d+.087,0x65675f)
 }
 box(5.5,1,-137,219,2,.6,slate)
 hills4()
 const outside20=blocks20()
 for(let i=0;i<75*4;i++)rnd()
 for(let i=0;i<42;i++){
 let x=-144+(i%14)*22,z=-178-rnd()*35,h=7+17*rnd()
 if(i>=14){z=-118+(i%14)*17;x=(i<28?1:-1)*(162+32*rnd())}
 outside20.add(i,x,z,h)
 }
 outside20.finish()
 flush(undefined,false)
 await buildStep25('跑道和球场',25)
 // Stadium, inset courts and a striped football pitch
 ringRoad();const track=0xc45e50


 for(let k of [-1,1]){
 box(0,.082,7+31*k,96,.016,.18,white);box(48*k,.082,7,.18,.016,62,white)
 box(34*k,.082,7,.18,.016,33,white);for(let a of [-1,1])box(41*k,.082,7+a*16.5,14,.016,.18,white)
 for(let a of [-1,1])box(48*k,1.31,7+a*3.75,.16,2.55,.16,white)
 box(48*k,2.55,7,.16,.16,7.64,white)
  netFoot20(k)
 }
 courts5()
 arc(0,7,9,0,tau,.16,white,.082,60);box(0,.082,7,.18,.016,62,white)
 for(let j=0;j<6;j++)box(-26+j*.45,.065,46,.15,.015,8.7,white)
 const tc=tableCourt43
 box(tc.x,.017,tc.z,tc.w,.019,tc.d,0xb77d6e)
 for(let x of tc.cols)for(let z of tc.rows){
 turnTable7(x,z,()=>{
 for(let j of [-1,1]){box(x+2.48*j,.031,z,.055,.009,5,0xf9f5da);box(x,.031,z+2.48*j,5,.009,.055,0xf9f5da)}
 box(x,.83,z,2.75,.11,1.53,0x21659b);box(x,.984,z,.035,.21,1.7,white);box(x,.9,z,2.76,.015,.03,white)
 for(let k of [-1,1]){box(x,.9,z+k*.74,2.74,.013,.03,white);box(x+k*.98,.42,z,.09,.84,1.32,slate)}
  })
  wall(x,z,1.55,2.8,.89)}
 flush()
}
function flag4(){
 cyl(21.91,7,-24,.075,.14,14,stone);cloth4()
 flagBase211()
 flush()
}
const trees=[]
function tree(x,z,h,kind){
 if(x>106&&x<110&&z>-30&&z< -17&&kind==='elm'){trees.push([x,z,h,kind]);return}
 if(z>57&&z<66&&Math.abs(x-60)<7.1)return
 if(x>109&&z>-36.5&&z< -10.6&&x<114)return
 if(x>20&&x<44&&z< -100&&z> -116)return
 if(Math.abs(x+53)<2.55&&z>-113&&z< -81)return
 if(Math.abs(z+110)<1.85&&x>=-55&&x<1)return
 if(x>41&&x<46.4&&z> -104&&z<-58)return
 trees.push([x,z,h,kind])
 if(z< -42||Math.abs(x)>99||z>58)wall(x,z,.42,.42)
}
async function green(){
 for(let k of [-1,1]){
 for(let i=0;i<17;i++)tree(k*((k>0?112:101)+rnd()*1.7),-31+i*5,6+rnd()*6)
 for(let i=0;i<14;i++)tree(k*(15+6*i),61+rnd()*2,6+rnd()*5)
 for(let i=0;i<11;i++)if(k<0||i<6)tree(k*(15+i*8),-132,9+rnd()*3)
 for(let i=0;i<7;i++){
 let x=k*(6+12*i);for(let z of [-36.45,56.9]){
 if(z>0&&x===18)z=61.79
 if(z>0&&x===6)z=63.26
 if(z<0&&Math.abs(x)<12)continue
 if(z<0&&Math.abs(x)>=54){if(x>0||Math.abs(x)===78)continue;z=Math.abs(x)===66?-43.35:-31.3}
 cyl(x,2.57,z,.075,.112,5.1,slate,7);cyl(x,5.2,z,.31,.16,.34,slate);ball(x,5.67,z,.38,.44,.38,0xfff2bc,1);cyl(x,6,z,.01,.5,.28,slate)
 }}
 }
 for(let [x,z,h,kind] of [
 [21,-68,3.62,"votive"],[-58,-52,8],[-59,-59,10,'tall'],[-58,-66,8,'red'],[-58,-76,11],[-53,-77,8],[-42,-77,9],[-30,-77,7,'red'],
 [-48.5,-52,9,'elm'],[-43.6,-57,7,'willow'],[-41.3,-72,8],[-26,-72,6],[-21,-71,8],[-14,-73.3,8,'red'],
 [-20.4,-57,8,'willow'],[-51,-64,10],[-46.11,-47.94,7.1],[-16.24,-48.1,8.7],[-12.92,-60.85,14.6,'tall'],[-9.4,-63,8.3],[-9.4,-69,7.9],
 [12.28,-61.78,13.95,'tall'],[9,-64,7.4],[9,-69,9.1],[15.97,-48.1,8.9],[25.02,-47.98,8.5],[14,-72.3,9],[25,-72.6,8,'red'],[31.51,-66,7],[29,-78,8],[32,-54,9],
  [-97,-60,9],[-97,-72,8],[-97,-79,8]
 ])tree(x,z,h,kind)
 for(let x of [-51,-32,-15,15,32,57])for(let z of [-115,-106])if(x!==-51||z!==-106)tree(x===57&&z===-106?81:x,x===57?-121.45:x===-15&&z===-115?-125:z,5+rnd()*4)

 for(let k of [-1,1])for(let i=0;i<6;i++){
 let x=k*(10+i*8),z=x>0&&x<28?60.91:59
 box(x,.57,z,3,.13,.7,0xa77040);for(let j of [-1,1])box(x+j,.27,z,.15,.54,.48,slate)
 box(x,1,z+.36,3,.56,.1,0xb37f48)
 }
 for(let s of [-1,1])for(let k=0;k<22;k++)trees.push([s<0?-112:k>=10&&k<=14?138:123,-132+k*9.16,6+(k%4)*1.53,k%3?"elm":"tall"])
 for(let n=0;n<8;n++)trees.push([136.4,-35+n*4,8+n%3*1.7,'elm'])
 tree(74.81,-134.54,18.66,'elm')
 exteriorBeds4();flush();await buildStep25('树木和枝叶',35);await grove4(trees.concat(Array.from({length:19},(_,i)=>[-101,-41-i*3.5,i%2?10:13,"elm"])));pavement4();dest=summer
 for(let k of [-1,1])for(let j=0;j<90;j++){
  const x=k*(14+j*.92)
  if(Math.abs(x-60)>6.97)shrub43(x,.041,63,.80,1.038+.228*rnd(),.713,5,j%6?0:5)
 }
 flush();dest=winter
 box(0,.095,7,100,.019,65,0xe6f2fd)
 for(let k of [-1,1]){box(0,.101,7+31*k,96,.02,.18,0x9ebdce);box(k*48,.101,7,.18,.02,62,0x9ebdce)}
 arc(0,7,9,0,tau,.2,0x93b5c7,.11,48)
 box(0,.105,7,.18,.015,62,0x96b1c5)
 for(let i=0;i<134;i++){
 let x=-102+rnd()*204,z=rnd()*178-104
 if(Math.abs(x)<104&&z<57&&z> -84)continue
 ball(x,.01,z,1+rnd()*2,.18+rnd()*.25,1+rnd()*2,0xf3f7ff)}

 box(0,.005,-31,208,.008,216,0xe5ebf2)
 for(let k of [-1,1])for(let i=0;i<32;i++)ball(k*(8+i*2.6),.11,51,2,.39,1.4,0xf3f8ff)
 flush();dest=campus
}
function buildStep25(name,value){return (window.CampusBoot||window.FCStart20).step(name,value)}
async function makeScene(){
 installSky4()
 await buildStep25('校园地形',23)
 await grounds()
 await buildStep25('运动场',26)
 gamesField4()
 await buildStep25('启凤楼外墙',28)
 envelope5(Q5,qiFeng4,0)
 await buildStep25('致远楼和连廊',29)
 envelope5(Z5,zhiyuan42,61,45/29.64,1.23)
 await buildStep25('体育馆外墙',30)
 envelope5(A5,gym4,-79)
 await buildStep25('棂星门和魁星楼',32)
 front4(66);monuments27.lod(0,ling4)
 await buildStep25('魁星楼和花园',33)
 kuixingCourt();garden4();flag4()
 await buildStep25('荷花池和花坛',34)
 gym18();east18();planters21();await green();shop4(0,-122,24,10,4.2,'一中小卖部')
 await buildStep25('校园绿地',36)
 monuments27.lod(2,()=>teacherStone42(20.8,-60.32));stonePath27(20.8,-60.32);flush();parks18();flowerBeds4()
 await buildStep25('道路和附楼',39)
 site5();paths7();annex7();rear7();district7()
 await buildStep25('校园细节',41)
 build21();campusExtras211()
 await buildStep25('花园和树木',43)
 plantGardens43()
 renderer.shadowMap.needsUpdate=true
}
const particles=new T.BufferGeometry(),snowArray=new Float32Array(1750*3)
for(let i=0;i<snowArray.length;i+=3){snowArray[i]=rnd()*108-54;snowArray[i+1]=rnd()*36;snowArray[i+2]=rnd()*108-54}
particles.addAttribute('position',new T.BufferAttribute(snowArray,3))
let snow=new T.Points(particles,new T.PointsMaterial({color:0xffffff,size:.135,transparent:true,opacity:.84}));winter.add(snow)
function weather(s){
 let k=room?0:s
 sky.material.uniforms.dusk.value=k
 scene.fog.color.set(wintertime?0xe6eff9:0xc7d3df).lerp(C.set(0xdb9880),k)
 if(room){
  const big=room==='gym'||room==='ceremony'
  ambient.intensity=(big?.655:.625)*roomGain;ambient.color.set(0xfffcf8)
  hemisphere.intensity=.192*roomGain;hemisphere.color.set(0xf4fbff);hemisphere.groundColor.set(0xffdfc2)
  sun.intensity=(big?.21:.232)*roomGain;sun.color.set(0xfff5e6)
  bounce.intensity=.123*roomGain;bounce.color.set(0xe2f3ff)
  scene.fog.density=.0001
 }else{
  ambient.intensity=.372-.039*k;ambient.color.set(0xf4f7ff).lerp(C.set(0xe1dbfa),k)
  hemisphere.intensity=.235-.053*k;hemisphere.color.set(0xe5f4ff).lerp(C.set(0xabb7ed),k);hemisphere.groundColor.set(0xffe6c9)
  sun.intensity=.642-.305*k;sun.color.set(0xffe2bc).lerp(C.set(0xff905e),k)
  bounce.intensity=.068-.018*k;bounce.color.set(0xfff6e5)
  scene.fog.density=.00319+.00166*k
 }
 for(let [j,m] of windows)m.visible=k>(.12+.125*j)
}
function interior(t,label){
 indoor.traverse(m=>{if(m.geometry){m.geometry.dispose();if(m.material.map)m.material.map.dispose();m.material.dispose()}})
 scene.remove(indoor);indoor=new T.Group();scene.add(indoor)
 // Switching both flags changes the shadow count and refreshes shared clothing/ball shaders.
 sun.castShadow=renderer.shadowMap.enabled=!t&&!!mode13&&!FCStart20.safe
 room=t;campus.visible=!room;dest=room?indoor:campus;walls=room?[]:campusWalls
 if(room){if(t==='class')classroom4(label);else if(t==='gym'||t==='ceremony')auditorium4(t,label);else if(t==='corridor')passage4(label);else if(t==='canteen'||t==='studentFood')window.canteen({box,cyl,sign,wall,ball},t==='studentFood');else window.buildRoom(t,label,{box,cyl,sign,wall,hoop})
  if(!['class','gym','ceremony'].includes(t)){extras4(t);flush();finishRoom4(t)}else flush()
 }
 if(room)softContacts()
 weather(sunset);renderer.shadowMap.needsUpdate=!room
}

// A translucent occlusion map gives beds, desks, furniture and skirting soft contact
// without casting the ceiling onto objects below it. Empty areas stay clear.
function softContacts(){
 const gym=room==='gym'||room==='ceremony',corr=room==='corridor'
 let X=gym?18:corr?12.4:6,Z=gym?21.2:corr?4.3:7.5
 let sheet=document.createElement('canvas');sheet.width=sheet.height=mobile?512:1024
 let a=sheet.getContext('2d'),sx=sheet.width/(2*X),sz=sheet.height/(2*Z)
 function blur(x,y,w,h,power){
   for(let j=0;j<=6;j++){
     let d=.08+j*.074
     a.fillStyle='rgba(19,29,46,'+(power*(7-j)/28)+')'
     a.beginPath()
     if(a.roundRect)a.roundRect((x-d+X)*sx,(y-d+Z)*sz,(w+2*d)*sx,(h+2*d)*sz,d*sx)
     else a.rect((x-d+X)*sx,(y-d+Z)*sz,(w+2*d)*sx,(h+2*d)*sz)
     a.fill()
   }
 }
 for(let [x,y,r,b] of walls){
   let w=r-x,h=b-y,perimeter=w>X*1.8||h>Z*1.8
   if(perimeter)blur(x,y,w,h,.15)
   else blur(x+.10,y+.09,Math.max(.02,w-.2),Math.max(.02,h-.18),.162)
 }
 let t=new T.CanvasTexture(sheet),plane=new T.Mesh(new T.PlaneBufferGeometry(X*2,Z*2),new T.MeshBasicMaterial({map:t,transparent:true,depthWrite:false,opacity:.98}))
 plane.name='softContacts';plane.rotation.x=-pi/2;plane.position.y=gym?.067:corr?.021:.012;plane.renderOrder=-2;indoor.add(plane)
}


;
function ringRoad(){fence7()}

;
/* The cafeteria and wishes garden use the same batches as the rest of campus. */
;window.canteen=function({box,cyl,sign,wall,ball},studentBool=false){
 const cream=0xfff5dc,green=studentBool?0x255b83:0x1d7060,wood=studentBool?0xe7c590:0xe9b16e,steel=0x919ea1,snow=0xfffff8,dark=0x335054,red=0xa23026
 const both=[-1,1],pi=Math.PI
 box(0,-.12,0,12.3,.24,15.3,0xd2ccbb)
 box(0,5.063,0,12.24,.126,15.14,0xfff9e7)
 for(let i=-5;i<=5;i++)box(i,4.993,0,.016,.02,15,0xc8c1ad)
 for(let x=-5;x<6;x++)box(x,.004,0,.014,.007,15,0xb4ad99)
 for(let z=-7;z<=7;z++)box(0,.004,z,12,.007,.014,0xb4ad99)
 box(0,2.5,-7.5,12,5,.2,cream)
 for(let s of both){
  wall(6*s,0,.24,15.3);wall(0,7.5*s,12.25,.2)
  box(s*6,.6,0,.22,1.2,15,studentBool?0x8bb3c8:0x84b1a0);box(s*6,1.22,0,.24,.08,15,green)
  box(s*6,4.51,0,.24,.98,15,cream)
  box(s*3.62,.59,7.5,4.76,1.18,.19,0x8db5a5)
  for(let k=0;k<=6;k++){
   let z=-7.5+k*2.5
   box(s*6,2.6,z,.26,3.05,.26,cream)
   if(k===6)continue
   box(s*6,2.6,z+1.25,.055,2.75,2.25,0xb9deea)
   box(s*6,3.28,z+1.25,.14,.065,2.26,snow)
   box(s*6,2.6,z+1.25,.13,2.75,.073,snow)
   box(s*5.83,1.23,z+1.25,.42,.09,2.43,cream)
  }
  for(let z of [-2.1,.7,3.5]){
   let x=s*3.27
   wall(x,z,3.64,.93,.85);for(let v of [-1,1])wall(x,z+v*.827,3.5,.39,.511)
   box(x,.78,z,3.6,.095,.93,wood)
   for(let a of both){
    box(x+a*1.35,.38,z,.15,.77,.69,steel)
    box(x,.46,z+a*.827,3.49,.088,.39,green)
    for(let b of both)box(x+b*1.34,.24,z+a*.827,.096,.47,.29,steel)
   }
   for(let i=0;i<3;i++){
    let xx=x-1.18+i*1.18,zz=z+(i%2?.152:-.152)
    box(xx,.84,zz,.49,.03,.31,0xd5dcd6)
    box(xx-.10,.861,zz,.23,.022,.22,0xb5bfc1)
    ball(xx-.1,.89,zz,.102,.061,.096,cream)
    cyl(xx+.12,.889,zz,.093,.066,.088,snow)
    cyl(xx+.12,.935,zz,.079,.08,.01,[0xf39141,0x68a551,0xb25824][i],8)
    for(let a of both)box(xx-.01,.867,zz+.168+a*.014,.34,.018,.013,0x673e29)
   }
   cyl(x+.58,.955,z,.105,.091,.26,0x9a3720)
   for(let i=0;i<5;i++)box(x+.55+i*.015,1.131,z,.014,.255,.015,0x80442d,0,0,(2-i)*.086)
  }
 }
 // counter, hot dishes and trays
 wall(0,-5.85,11.85,3.16)
 box(0,.49,-4.93,11.85,.98,1.04,studentBool?0x336e99:0x377b67)
 box(0,1.036,-4.93,11.93,.114,1.22,0xe7e5d7)
 box(0,.19,-4.398,11.84,.114,.043,0xe7be72)
 box(0,2.97,-5.02,11.8,.86,.83,green)
 box(0,3.422,-5.02,11.9,.066,.92,0xf2bc73)
 for(let i=0;i<4;i++){
  let x=-4.39+i*2.925
  box(x-1.412,1.82,-4.87,.076,1.45,.081,steel)
  sign(x,2.99,-4.575,2.57,.52,['一　面点','二　家常菜','三　热汤','四　水果'][i],'#fff4ca',null)
  box(x,.655,-4.387,2.56,.32,.064,cream)
  sign(x,.66,-4.339,2.34,.231,['花卷　馒头','土豆丝　炒鸡蛋','番茄蛋汤','苹果　橙子'][i],'#1c5f4c',null)
  for(let k=0;k<3;k++){
   let u=x-.87+.75*k
   box(u,1.14,-4.91,.682,.12,.71,steel)
   box(u,1.213,-4.91,.59,.036,.62,[0xffedc6,0xf0c238,0xe1a847,0xb64524][i])
   for(let j=0;j<6;j++)ball(u-.184+(j%3)*.184,1.237,-5.047+Math.floor(j/3)*.266,.095,.091,.109,[0xfff5dc,j%2?0x709850:0xffba54,0xe5703c,j%2?0xd35028:0xf09e19][i])
  }
  for(let j=0;j<6;j++)cyl(x+1.08,1.147+j*.044,-4.91,.19,.142,.048,j%2?cream:snow)
  box(x,1.901,-4.8,2.88,.063,.38,steel)
 }
 box(5.81,1.82,-4.87,.076,1.45,.081,steel)
 box(0,4.10,-7.356,4.80,1.05,.11,0x90442a)
 sign(0,4.11,-7.28,4.57,.85,studentBool?'学 生 食 堂':'教 室 食 堂','#ffe2a3','#8f291f')
 for(let s of both){
  box(s*4.07,4.1,-7.36,2.66,.80,.122,0xa33b26)
  sign(s*4.07,4.1,-7.274,2.46,.62,s===-1?'珍惜粮食':'光盘行动','#fff1da',null)
 }
 for(let z of [-2.85,0,3.7,6.76]){
  box(0,4.83,z,12,.27,.355,cream)
  for(let x of [-3.3,3.3]){
   cyl(x,4.39,z,.018,.018,.79,dark)
   cyl(x,4.008,z,.068,.326,.274,green)
   cyl(x,3.874,z,.303,.278,.068,0xfff9c5)
   ball(x,3.849,z,.152,.094,.152,0xfffdec)
  }
 }
}
;window.aspirationGarden=function({box,cyl,sign,wall,ball}){
 const X=21,Z=-68,gold=0xe9b24d,bark=0x62432f,red=0xc62521,brown=0x653117
 const S=Math.sin,C=Math.cos,pi=Math.PI
 let seed=1877
 const random=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
 function beam(x,y,z,X,Y,Z,w,c,d=w){
  let a=X-x,b=Y-y,h=Z-z
  box((x+X)/2,(y+Y)/2,(z+Z)/2,w,Math.hypot(a,b,h),d,c,Math.atan2(a,h),Math.atan2(Math.hypot(a,h),b))
 }
 wall(X,Z,2.09,2.09);walls[walls.length-1].court=true
 cyl(X,.117,Z,2.88,2.89,.234,0x918675,36)
 cyl(X,.235,Z,2.78,2.77,.069,0xb4b3a1,36)
 cyl(X,.267,Z,2.51,2.51,.026,0x7e9e4f,36)
 // The matching elm, roots and branches are meshed with the grove.
 for(let i=0;i<12;i++){
  const a=i*2*pi/12,h=4.76+.28*(i%3)
  random()
  for(let k=0;k<3;k++){
   let r=3.42+k*.882,angle=a+.047*(k-1)
   let tx=X+r*C(angle),tz=Z+r*S(angle),top=h+(r-2.58)*.247
   let y=top-.94-random()*1.4
   if(tz>Z+1.5&&Math.abs(tx-X)<2.4)y=Math.max(y,4)
   beam(tx,y,tz,X+r*C(a),top,Z+r*S(a),.026,red)
   box(tx,y,tz,.28,.48,.062,i%3===1?0x9d1e21:0xda4023)
   box(tx,y+.17,tz+.034,.23,.024,.014,gold)
   for(let j=0;j<3;j++)box(tx,y+.096-j*.088,tz+.036,.093+.058*random(),.03,.018,gold)
   ball(tx,y-.271,tz,.045,.058,.043,gold)
   for(let j of [-1,1])beam(tx,y-.279,tz,tx+.092*j,y-.48-random()*.261,tz+j*.036,.036,red,.026)
  }
 }
 for(let s of [-1,1]){
  const x=X+1.59*s
  beam(x,2.94,Z+1.321,X+.22*s,4.67,Z+.66,.055,red)
  beam(x+s*.08,2.94,Z+1.32,X+.22*s,4.68,Z+.66,.036,0xf0473b)
  ball(x,2.97,Z+1.34,.09,.08,.058,gold)
  for(let j=0;j<6;j++)box(X+s*1.99,1.64+j*.23,Z+1.32,.137,.156,.13,brown)
 }
 // The game draws the editable text immediately in front of this inset.
 box(X,2.20,Z+1.32,3.99,1.55,.17,0x5e2616)
 box(X,2.20,Z+1.416,3.79,1.371,.032,gold)
 box(X,2.20,Z+1.433,3.69,1.277,.014,0x783821)
 for(let s of [-1,1]){
  for(let d of [-1,1]){
   box(X+s*1.714,2.20+d*.55,Z+1.437,.227,.032,.013,gold)
   box(X+s*1.815,2.20+d*.456,Z+1.437,.032,.226,.013,gold)
  }
  let x=X+s*1.79
  cyl(x,1.205,Z+1.32,.023,.023,.57,red)
  ball(x,1.119,Z+1.32,.114,.125,.099,gold)
  cyl(x,.87,Z+1.32,.055,.086,.389,red)
  let b=X+s*6.48
  wall(b,Z+3.8,3.39,.68,.574);wall(b,Z+3.5,3.39,.08,1.14)
  for(let k=0;k<4;k++)box(b,.52,Z+3.56+.158*k,3.36,.099,.145,0xb47849)
  for(let k=0;k<3;k++)box(b,.721+k*.184,Z+3.50,3.36,.152,.073,0xab653e)
  for(let k of [-1,1]){
   box(b+k*1.24,.26,Z+3.82,.109,.52,.56,0x34534b)
   box(b+k*1.24,.823,Z+3.425,.096,.64,.087,0x34534b)
  }
 }
 for(let i=0;i<85;i++){
  let a=.59+5.1*i/84,r=8.72+.44*random()
  let x=X+r*S(a)*(S(a)>0?.67:.89),z=Z+r*C(a)
  shrub43(x,.043,z,.489,.48+.26*random(),.496,i%7===2?1:0,i%3===1?7:3)
 }
}

// The two iron leaves now face the street in the recessed southern exit.
const courtX=60,courtZ=60,towerZ7=-23.5,courtLeaf=[]
let courtOpening=0,courtTarget=0
function setCourtyard(amount){
 courtOpening=clamp(amount,0,1)
 const rad=courtOpening*pi*.5
 for(const {panel,side,block} of courtLeaf){
  panel.rotation.y=-side*rad
  const hinge=panel.position.x,tip=hinge-side*3*cos(rad)
  block[0]=60+Math.min(hinge,tip)-.077;block[2]=60+Math.max(hinge,tip)+.077
  block[1]=60-3*sin(rad)-.083;block[3]=60+.083
 }
 renderer.shadowMap.needsUpdate=true
}
function southExit8(){
 const o=group5(campus,60,0,60);o.name='南侧校门 · 绿漆钢丝网'
 const green=0x164235,fine=0x235343,cream=0xdddeda,gray=0x919492,ivory=0xd1d1cb
 const steel=genTex4(512,(a,W)=>{
  a.fillStyle='#133e33'
  for(let i=0;i<8;i++){a.fillRect(i*64,0,5,W);a.fillRect(0,i*64,W,4)}
 })
 steel.name='南门 · 焊接钢丝'
 const net=new T.MeshLambertMaterial({map:steel,alphaTest:.32,side:T.DoubleSide})
 function screen(parent,x,z,w,rot,door){
  const h=door?3.69:3.29,Y=door?1.982:2.038
  const q=face5(parent,x,Y,z,w,h,net,rot)
  let g=q.geometry=new T.PlaneBufferGeometry(1,1),u=g.attributes.uv
  for(let i=0;i<4;i++)u.setXY(i,u.getX(i)*2.93*w,u.getY(i)*1.62*h)
  const B=(t,y,W,H,d,c)=>box(x+cos(rot)*t,y,z-sin(rot)*t,W,H,d,c,rot)
  for(let y of [door?.15:.4,.54,1.41,1.65,2.29,3.67])B(0,y,w,.054,.066,green)
  for(let j=0;j<=Math.round(w/.126);j++)B((j/Math.round(w/.126)-.5)*w,1.048,.028,door?1.78:1.33,.036,green)
  for(let s of wings5)B(s*w*.5,1.936,.085,3.614,.083,green)
  if(door){
   for(let k=0;k<22;k++){
    let t=w*((k+.5)/22-.5),y=2.49+.14*cos(2*pi*t/w)
    B(t,y/2+.091,.033,y-.146,.044,green);B(t,y,w/22+.01,.05,.075,green)
   }
   B(0,.27,w,.15,.099,fine)
   B(0,1.54,.43,.42,.091,0x224465)
  }
 }

 batch5(o,()=>{
   for(const s of wings5){
    let x=3.23*s
    box(x,1.919,0,.436,3.85,.47,cream);box(x,3.87,0,.505,.117,.537,gray)
    box(x,3.34,.321,.241,.168,.195,0x363b3d);wall(60+x,60,.436,.47)
    screen(o,4.716*s,0,2.59,0,false)
    box(s*4.716,.2,0,2.592,.4,.21,gray);wall(60+s*4.716,60,2.592,.21)
    for(let j=0;j<2;j++)screen(o,6*s,1.5+3*j,3,pi/2,false)
    box(s*6,.2,3,.225,.4,6.2,gray);wall(60+s*6,63,.225,6.2)
   }
   box(0,.013,3,11.98,.026,10,0x4c5053)
   for(let i=-8;i<=8;i++)box(.343*i,.072,.71,.34,.072,.272,Math.abs(i)%5<2?0x232426:0xe0b54a)
 },true)
 for(let s of wings5){
  const panel=group5(o,s*3,0,0);panel.name='南侧校门 · 绿漆铁门'
  batch5(panel,()=>screen(panel,-s*1.5,0,2.975,0,true),true)
  const block=[0,0,0,0];walls.push(block);courtLeaf.push({panel,side:s,block})
 }
 setCourtyard(.82)
}
function kuixingCourt(){
 flush();southExit8();flush()
 const marker=walls.length,o=group5(campus,103,0,towerZ7,-pi/2)
 o.name='魁星楼 · 灰砖木门'
 const H=2.46,ivory=0xa09d94,tile=0x43484a
 function sill(x,len,z){
  box(x,.142,z,len,.277,.346,0xa6a6a0)
  box(x,.296,z,len,.047,.369,0x828688)
  box(x,H-.07,z,len,.11,.405,0xc2bfb6)
  box(x,H+.026,z,len,.113,.553,tile)
  for(let s of wings5){
   box(x,H+.13,z+s*.149,len,.043,.343,0x596065,0,s*.32)
   for(let i=0;i<Math.round(len/.164);i++){
    let xx=x-len*.5+(i+.5)*len/Math.round(len/.164)
    rod5(xx,H+.214,z,xx,H+.109,z+s*.33,.03,0x40484a,7)
   }
  }
  box(x,H+.24,z,len,.084,.119,0x4b5152)
 }
 function opening(x,z){screen21(o,x,z,H,ivory)}
 batch5(o,()=>{
  for(let s of wings5){
   const u=s*4.88
   for(let [a,b] of [[1.99,4.134],[5.626,7.48]])box(s*(a+b)/2,H/2,14,b-a,H,.3,ivory)
   opening(u,14);sill(s*4.735,5.49,14)
   wall(s*4.735,14,5.49,.36)
   box(s*2.077,1.292,14,.336,2.583,.462,ivory)
   box(s*2.077,2.627,14,.442,.133,.569,tile)
   box(s*7.36,H/2,3.06,.31,H,21.88,ivory)
   box(s*7.36,.157,3.06,.378,.313,21.88,0x949794)
   box(s*7.36,H+.093,3.06,.535,.192,22.14,tile);wall(s*7.36,3.06,.36,21.88)
   let v=s===1?-5.75:7.77
   if(s>0)continue
   box(s*5.39,.232,v,2.92,.451,2.93,0x675344);box(s*5.39,.445,v,2.976,.085,2.977,0x946c51)
   box(s*5.39,.492,v,2.46,.033,2.46,0x50422f)
   if(s<0){tree(103-v,towerZ7+5.39*s,9.6,'elm');wall(s*5.39,v,2.95,2.95,.47)}
  }
  box(0,H*.5,-7.85,14.72,H,.3,ivory);sill(0,14.72,-7.85);wall(0,-7.85,14.72,.3)
  box(0,.031,3.06,14.72,.038,21.84,0xcbc5b7)
  for(let j=0;j<11;j++)for(let i=-2;i<=2;i++)box(i*.695,.043,6.481+.816*j,.686,.015,.803,(j+i)%2?0xbab8ae:0xb3b1a8)
  courtGate211(o)
  monuments27.lod(1,()=>pagoda4(0,0))
 },true)
 for(let w of walls.slice(marker)){
  let [a,b,c,d]=w;w[0]=103-d;w[2]=103-b;w[1]=towerZ7+a;w[3]=towerZ7+c
 }
}

;
'use strict'
// Hand-traced centre-line gestures and outer contours. Coordinates are in the
// tracing grid of the user's entrance reference. No typeface or raster letters.
function calligraphy41(y,z){
 const glyphs=[
 [
 // Left glyph, dot, folded upper stroke, diagonal and lower return.
 'M188 42 Q193 35 211 40 C231 41 242 49 246 62 Q242 67 230 68 L204 74 Q198 74 202 70 L213 62 Q190 55 188 42',
 'M152 97 Q161 85 179 89 Q216 83 239 78 Q254 77 262 93 Q266 101 254 105 C242 115 235 132 223 144 Q199 157 178 152 L190 133 Q217 125 223 104 Q194 110 182 117 Q155 122 152 97',
 'M185 115 Q195 104 201 112 Q206 120 201 127 C189 145 178 170 164 193 Q154 208 143 201 Q135 190 148 177 Q162 151 185 115',
 'M174 160 C187 167 206 146 224 141 Q241 135 245 147 Q249 164 232 180 C216 205 199 218 183 217 Q161 213 153 197 L165 174 Q172 166 174 160 M179 186 Q177 199 191 193 Q206 187 214 171 Q193 181 179 186',
 'M313 24 Q324 33 313 41 Q302 48 300 62 C292 82 281 98 267 109 Q264 114 263 106 C275 85 287 57 295 35 Q304 18 313 24',
 'M273 112 L297 103 Q308 100 317 111 Q327 124 314 147 Q300 187 272 198 Q253 207 240 194 Q233 185 241 181 Q257 191 271 180 C290 165 300 141 298 122 L273 132 Q259 135 256 124 Q257 114 273 112',
 'M244 148 Q243 137 255 137 C271 145 282 151 302 155 Q337 171 337 198 Q337 214 325 210 C298 192 283 166 249 160 Q241 157 244 148'
 ],[
 // Centre glyph. Retain the long, thin left sweep and open wing.
 'M573 96 C589 79 620 77 659 59 L686 51 Q700 47 708 62 L705 95 Q700 129 702 174 Q705 206 717 206 L739 201 L711 174 Q729 176 753 197 Q766 210 746 215 Q728 224 703 217 Q686 213 686 185 L686 70 L625 92 Q606 98 599 103 Q584 105 573 96',
 'M582 111 Q591 108 594 125 C593 157 582 204 561 218 Q546 226 541 217 Q560 206 573 166 Q582 141 582 111',
 'M604 106 Q614 91 636 94 Q645 100 635 106 Q623 116 607 124 Q602 125 604 118 L612 112 Z',
 'M599 126 C615 120 630 108 639 117 Q649 125 642 132 L624 150 Q640 140 653 150 Q667 163 651 174 Q627 190 599 179 Q579 170 596 154 Q609 144 619 131 Q606 140 598 132 Z M604 164 Q614 166 633 158 Q614 157 604 164',
 'M615 189 Q646 191 656 185 Q679 182 681 200 C682 212 676 228 664 231 Q641 239 622 237 Q608 235 601 224 Q615 230 637 220 L652 204 Q627 216 612 207 Q604 199 615 189'
 ],[
 // Right glyph. Long vertical hook, tightly joined diagonal strokes.
 'M923 146 Q948 144 975 117 L1009 105 Q1020 113 1006 127 Q986 145 948 159 Q930 159 923 146',
 'M984 62 Q1002 59 1006 92 L990 148 Q986 171 988 206 L988 226 Q983 235 970 221 Q962 213 966 195 L971 158 L980 103 Q972 82 984 62',
 'M969 136 Q977 123 989 129 L1019 163 Q1025 181 1011 181 Q1003 174 991 163 L952 211 Q942 217 937 208 Q929 195 942 180 Z',
 'M1023 94 Q1048 70 1055 62 Q1065 56 1075 75 Q1083 84 1075 95 Q1046 123 1027 147 Q1013 159 1009 151 Q1016 131 1045 96 Q1025 105 1023 94',
 'M1070 92 C1088 104 1095 123 1082 133 L1042 166 Q1024 182 1017 162 L1052 132 L1078 113 Z',
 'M1028 171 Q1034 158 1044 165 Q1046 180 1039 190 Q1066 157 1075 167 Q1087 178 1072 201 Q1047 226 1028 224 Q1007 223 1018 195 Z',
 'M1073 194 Q1087 205 1095 222 Q1098 233 1084 234 Q1062 244 1031 243 Q1020 241 1030 237 Q1057 231 1077 216 Z'
 ]]
 const scale=.00517
 const base=new T.Group();base.name='启凤楼 · 青绿行书立体字';base.position.set(0,y,z);dest.add(base)
 const metal=new T.MeshPhongMaterial({color:0x137f77,specular:0x93cabc,shininess:25,emissive:0x02211c})
 const side=new T.MeshPhongMaterial({color:0x095451,emissive:0x021914,specular:0x99dace,shininess:23})
 const shade=new T.MeshBasicMaterial({color:0x22343a,transparent:true,opacity:.60,depthWrite:false})
 // One solid per glyph, with separate bevel/return and a projected contact shadow.
 for(let i=0;i<3;i++){
  let shapes=[]
  for(const str of glyphs[i]){
   const p=str.match(/[MLCQZ]|-?[0-9.]+/g)
   const xx=()=>(+p.shift()-[237,651,1015][i])*scale
   const yy=()=>([123,143,153][i]-p.shift())*scale
   let path,shape
   while(p.length){
    switch(p.shift()){
     case 'M':if(!shape){shape=new T.Shape();path=shape;shapes.push(shape)}else{path=new T.Path();shape.holes.push(path)}
      path.moveTo(xx(),yy());break
     case 'L':path.lineTo(xx(),yy());break
     case 'Q':path.quadraticCurveTo(xx(),yy(),xx(),yy());break
     case 'C':path.bezierCurveTo(xx(),yy(),xx(),yy(),xx(),yy());break
     case 'Z':path.closePath();break
    }
   }
  }
  const geo=new T.ExtrudeBufferGeometry(shapes,{depth:.070,bevelEnabled:true,bevelSegments:2,steps:1,bevelSize:.009,bevelThickness:.010,curveSegments:5})
  const mesh=new T.Mesh(geo,[metal,side])
  mesh.name=['启','凤','楼'][i]+' · 金属字'
  mesh.position.set([-2.045,.047,2.018][i],[.016,-.043,-.013][i],.032)
  base.add(mesh)
  let sh=new T.Mesh(new T.ShapeBufferGeometry(shapes,5),shade)
  sh.position.set(mesh.position.x+.050,mesh.position.y-.069,.010);base.add(sh)
 }
 return base
}

;
'use strict'
// Qifeng north block. Datum: court = .028, landing = 1.068, door plane = -81.40.
// Measurements inferred from the regular courses and the entrance photograph.
const qfDoors41=[]
function slideQF41(){
 if(room)return
 const t=p.y>3.55?0:clamp((3.81-Math.hypot(p.x,p.z+81.13))/2.12,0,1)
 for(const leaf of qfDoors41){
   leaf.matrixAutoUpdate=true
   const gate=leaf.userData.rear19
   if(gate){
    let k=p.y>2.79?0:clamp((3-Math.hypot(p.x-gate.x,p.z+100))/1.685,0,1)
    leaf.position.x=gate.s*gate.w*(.5+k*k*(3-2*k))
    continue
   }
   const f=leaf.userData.rear?clamp((3.67-Math.hypot(p.x,p.z+100.24))/1.93,0,1):t
   leaf.position.x=leaf.userData.side*.827*f*f*(3-2*f)
 }
}
function school41({face,finish,surface,gradient,classroom,batch,quad,emit}){
 flush()
 let seed=211041
 const r=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296)
 const ivory=0xfff3eb,gry=0xbbb9b5,shadow=0x5a5554,al=0x34373d,alu=0x5d6266
 const panel=batch(),shades=batch(),lit=Array.from({length:7},batch)
 const material=surface(1024,1024,(g,N)=>{
  const n=128
  g.fillStyle='#8b8481';g.fillRect(0,0,N,N)
  for(let j=0;j<8;j++)for(let k=0;k<8;k++){
   const x=k*n,y=j*n,lum=238+Math.floor(14*r())
   g.fillStyle='rgb('+[lum,lum-1,lum-2]+')';g.fillRect(x+1.4,y+1.4,n-1.6,n-1.6)
   g.fillStyle='#ffffffbb';g.fillRect(x+2,y+2,n-3,1.4);g.fillRect(x+2,y+2,1,n-3)
   for(let a=0;a<24;a++){
    let x1=x+3+r()*105,y1=y+3+r()*95
    g.fillStyle=gradient(g,x1,y1,x1+12,y1,'#91826d00','#968a7511','#b19c8300')
    g.fillRect(x1,y1,12,r()*23+2)
   }
   if(r()<.52){
    let v=x+3+115*r()
    g.fillStyle=gradient(g,v,y,v,y+80,'#72655724','#4f473700')
    g.fillRect(v,y,1+r()*5,80)
   }
   g.fillStyle=gradient(g,x,y,x,y+13,'#716f601b','#80786500');g.fillRect(x,y,n,13)
  }
  let data=g.getImageData(0,0,N,N)
  for(let j=0;j<data.data.length;j+=4){
   const q=12*(r()+r()-1)-(r()<.012?25:0)
   for(let k=0;k<3;k++)data.data[j+k]+=q
  }
  g.putImageData(data,0,0)
 },true)
 const stoneMat=new T.MeshLambertMaterial({map:material,vertexColors:T.VertexColors,emissive:0x141618})
 // High-resolution, continuous ambient occlusion for the shallow stone returns.
 // Keep the lettering field smooth even on low-resolution shadow maps.
 stoneMat.onBeforeCompile=function(s){
  s.uniforms.normal27=finish27.U.normal27;
  s.vertexShader='varying vec3 qStone;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nqStone=position;')
  s.fragmentShader='uniform sampler2D normal27;varying vec3 qStone;\n'+s.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
  vec3 v=qStone;
  float ax=abs(v.x);
  float occ=1.;
  if(v.z>-78.2 && v.y>6.25 && v.y<8.32) {
    occ-=.145*exp(-abs(8.30-v.y)*8.7);
    occ-=.08*exp(-abs(7.52-ax)*9.);
  } else if(v.z< -81.25 && ax<8.5 && v.y<6.42) {
    occ-=.28+.19*smoothstep(3.1,6.35,v.y);
    occ-=.16*exp(-abs(6.27-ax)*4.);
  } else if(v.z< -81.4 && v.z> -82. && v.y>8.4 && ax<3.9) {
    occ-=.21*smoothstep(2.95,3.85,ax);
  } else if(v.z< -83.7 && v.y>3.68){
    occ-=.16*exp(-abs(7.72-ax)*.82);
    occ-=.04*exp(-abs(24.15-v.y)*2.);
  }
  float seam6=abs(fract(v.x/3.234)-.5);
  occ-=.047*exp(-abs(fract((v.y-1.05)/3.29)-.223)*27.)*(1.-smoothstep(.36,.48,seam6));
  occ-=.099*exp(-max(v.y,0.)*1.04);
  vec2 stone27=v.xy+vec2(.36*v.z,0.);
  vec3 relief27=texture2D(normal27,stone27*vec2(.43,.115)).rgb;
  float range27=1.-smoothstep(25.,72.,distance(cameraPosition,v));
  float leak27=smoothstep(.54,.715,relief27.b)*exp(-abs(mod(v.y-1.02,3.29)-.58)*1.86);
  float cap27=exp(-max(0.,v.y-1.)*.75);
  float score27=abs(fract(v.y/.541)-.5);
  occ*=(1.+.13*(relief27.r-.5)*range27-.064*(1.-smoothstep(.0,.017,score27))*range27);
  diffuseColor.rgb*=occ*(1.-vec3(.094,.101,.13)*(leak27+.76*cap27)*range27);`)
 }
 // The pieces have five stone backing faces. Their sixth face is the
 // cladding itself, never a second almost coincident plane. Divide the wide
 // wings into bays for stable perspective depth on mobile and software GL.
 const core=new T.BoxBufferGeometry()
 const idx=Array.from(core.index.array).filter(i=>core.attributes.normal.getZ(i)<.5)
 core.setIndex(idx)
 const stone=(x,y,z,w,h,c=ivory,cols=w/.655,rows=h/1.08)=>{
  const nx=Math.ceil(w/1.794),ny=Math.ceil(h/1.59)
  for(let i=0;i<nx;i++)for(let j=0;j<ny;j++){
   const u=(i+.5)/nx,v=(j+.5)/ny
   quad(panel,x+w*(u-.5),y+h*(v-.5),z,w/nx,h/ny,0,1,cols*u/8,rows*v/8,cols/(8*nx),rows/(8*ny),c)
  }
 }
 const block=(x,y,z,w,h,d,c=ivory,n,m)=>{
  add(core,x,y,z,w,h,d,c)
  stone(x,y,z+d/2,w,h,c,n,m)
 }
 const joint=(x,y,z,w,h=.042,d=.043,c=shadow)=>box(x,y,z,w,h,d,c)
 // Atlas of drawn curtains and screened hopper panes. One draw per elevation,
 // with a second, warm pass switched per floor at dusk.
 function panes(warm){
  return surface(1024,1024,(g)=>{
   for(let n=0;n<16;n++){
    g.save();g.translate(n%4*256,Math.floor(n/4)*256);g.beginPath();g.rect(0,0,256,256);g.clip()
    g.fillStyle=warm?gradient(g,0,0,0,256,'#ad7a4a','#f5c482','#f6ddac','#c5996e'):gradient(g,0,0,0,256,'#383a47','#575d68','#596473','#717f8b')
    g.fillRect(0,0,256,256)
    if(n<12)for(let s of [0,1]){
     if(s){g.scale(-1,1);g.translate(-256,0)}
     const w=n<4?133:n<8?(s?105:50):18
     for(let x=-3;x<w;x+=10+r()*12){
      const l=10+r()*16,e=r()*16
      g.fillStyle=gradient(g,x,0,x+l,0,...(warm?['#96603eb0','#ffe9bcdb','#ffca84bb']:['#78848bd4','#e8e4e0df','#aab1b8db']))
      g.beginPath();g.moveTo(x,8);g.lineTo(x+l,8);g.lineTo(x+l+e,252);g.lineTo(x+e,252);g.fill()
     }
    }
    g.fillStyle=gradient(g,0,0,0,256,'#11131bbe','#13182346','#dfeaf510','#bbcce121','#3b394417')
    g.fillRect(0,0,256,256)
    g.fillStyle=gradient(g,0,0,256,0,'#16162490','#2b304509','#3e404500','#21212c42');g.fillRect(0,0,256,256)
    if(warm){g.fillStyle='#fffad8be';g.fillRect(46,44,157,6)}
    g.restore()
   }
  })
 }
 const winMat=new T.MeshBasicMaterial({map:panes(false),vertexColors:T.VertexColors})
 if(window.skyMap4)winMat.onBeforeCompile=function(s){
  s.uniforms.qSky={value:window.skyMap4}
  s.uniforms.qDark=sky.material.uniforms.dusk
  s.vertexShader='varying vec3 qV;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nqV=(modelViewMatrix*vec4(position,1.)).xyz*mat3(viewMatrix);')
  s.fragmentShader='varying vec3 qV; uniform sampler2D qSky;uniform float qDark;\n'+s.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
  vec3 I=normalize(qV);
  vec3 R=reflect(I,vec3(0.,0.,1.));
  vec3 skyC=texture2D(qSky,vec2(.5+atan(R.z,R.x)*.159155,.5+asin(clamp(R.y,-1.,1.))*.31831)).rgb;
  diffuseColor.rgb=mix(diffuseColor.rgb,skyC*vec3(.72,.79,.87),.116+.28*smoothstep(.024,.62,R.y)+.326*pow(1.-abs(I.z),2.))*(1.-.57*qDark);`)
 }
 const glow=new T.MeshBasicMaterial({map:panes(true),vertexColors:T.VertexColors,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-2})
 function glass(x,y,z,w,h,f,id,brightness=0xffffff){
  const u=((id%4)+.5)/4,v=1-(Math.floor(id/4)+.5)/4
  quad(shades,x,y,z,w,h,0,1,u,v,.247,.247,brightness)
  if(f>=0)quad(lit[f],x,y,z,w,h,0,1,u,v,.247,.247,0xffffff)
 }
 // Long recessed openings are divided into banks. The dark vent blades, deep
 // jambs and railing are modelled in relief and stay visible from the side.
 function vent(x,y,z,w,h,n){
  box(x,y,z,w,h,.026,0x25282e)
  for(let i=0;i<n;i++)box(x,y-h*.5+h*(i+.46)/n,z+.026,w*.98,h/n*.59,.047,0x5d6266,0,-.18)
  for(let s of [-1,1])box(x+s*w*.49,y,z+.026,.03,h,.055,al)
 }
 function window41(x,y,z,w,h,f,wide=false,attic=false){
  const y0=y-h/2,y1=y+h/2,t=wide?.40:.46
  box(x,y,z+.026,w+.086,h+.086,.094,0x363238)
  box(x,y1+.047,z+.072,w+.108,.087,.199,0x746f6c)
  box(x,y0-.027,z+.081,w+.102,.058,.196,0xb3a8a1)
  for(let e of [-1,1])box(x+e*(w*.5+.031),y,z+.089,.052,h,.165,0xaea8a1)
  const n=wide?6:1,bright=r()>.34
  for(let j=0;j<n;j++){
   let u=x+w*((j+.5)/n-.5),v=wide?(attic?Math.floor(r()*3):Math.floor(16*r())):r()<.20?Math.floor(r()*11):12+Math.floor(r()*4)
   glass(u,y,z+.082,w/n-.026,h-.047,bright?f:-1,v,wide?0xf2faff:0xdfdfe5)
   if(j)box(u-w/(2*n),y,z+.119,.053,h,.066,al)
  }
  for(let s of [-1,1]){
   box(x+s*(w*.5-.023),y,z+.125,.056,h,.072,al)
   box(x,y+s*(h*.5-.023),z+.123,w,.056,.077,al)
  }
  box(x,y1-t,z+.125,w,.052,.088,al)
  let slots=wide?[-w*.5+.282,-.256,.256,w*.5-.282]:[-w*.5+.268]
  for(let dx of slots)vent(x+dx,y-t/2,z+.11,wide?.438:.376,h-t-.077,wide?13:10)
  if(wide){
   for(let k=-1;k<=1;k++){
    let xx=x+k*w*.319
    box(xx,y0+.50,z+.372,w*.309,.039,.054,0x9fa2a1)
    box(xx,y0+.103,z+.372,w*.309,.03,.051,0x878889)
    for(let v=-8;v<=8;v++)box(xx+v*w*.0185,y0+.299,z+.37,.023,.419,.031,0x8e9495)
   }
  }
 }
 // Side wings and rear of the original seven-storey block.
 wall(0,-92,87,16)
 for(let side of wings5)add(core,side*23.65,12.06,-92,39.7,24.12,16,0xbebbb6)
 add(core,0,14.327,-92,7.6,19.586,16,0xbebbb6)
 stone(0,12.06,-84,15.05,24.12,ivory,23,23)
 let rear=face(0,-100,pi)
 for(let t of wings5)rear.stonePanel(t*23.35,12.052,.015,40.3,24.1,ivory)
 rear.stonePanel(0,13.92,.015,6.4,20.38,ivory)
 for(let f=0;f<7;f++)for(let i=0;i<26;i++)if(f||Math.abs(i-12.5)>1)classroom(rear,(i-12.5)*3.294,2.053+3.356*f,.06,2.395,f,false,false)
 for(let s of [-1,1]){
  const flank=face(s*43.5,-92,s*pi/2)
  flank.stonePanel(0,12.06,.02,16,24.12,ivory)
  for(let f=0;f<7;f++)for(let i=0;i<4;i++)classroom(flank,(i-1.5)*3.296,2.053+3.356*f,.055,2.24,f,false,false)
  stone(25.5*s,12.06,-84,36,24.12,ivory,53,23)
  block(25.5*s,1.862,-83.92,36,3.72,.179,0xc7c1b8,52,4)
  box(25.5*s,3.74,-83.812,36,.145,.367,0xb2a9a3)
  box(25.5*s,.16,-83.784,36,.31,.462,0x8f8c8b)
  for(let j=0;j<13;j++){
   const x=s*(8.867+j*2.73)
   for(let f=0;f<7;f++){
    window41(x,2.146+3.38*f,f? -83.981:-83.81,1.73,f?1.777:1.988,f)
   }
   if(j%4===2){
    let v=x+s*1.34
    box(v,12,-83.91,.214,23.99,.22,0xb4aca4)
    cyl(v,12.02,-83.727,.077,.077,24.02,0xc5c0b9,10)
    for(let f=0;f<10;f++)box(v,.443+2.48*f,-83.72,.189,.09,.199,0x96918e)
    box(v,24.037,-83.74,.41,.181,.503,0x908e89)
   }
  }
 }
 box(0,24.191,-92,87.4,.174,16.494,0xb6ada9)
 // Projecting centre: two stone piers with punched side lights, four bands
 // of dark joinery and a high library light under the open crown.
 const zz=-81.838
 block(0,15.555,-82.972,15.69,15.99,2.27,ivory,23,16)
 block(0,4.141,-82.79,15.83,8.282,2.434,0xbab7b2,24,8)
 wall(0,-82.794,15.83,2.426)
 for(let s of [-1,1]){
  const x=s*5.757
  block(x,15.138,-81.45,3.978,14.746,1.03,ivory,6,16)
  joint(x,22.566,-81.332,4.116,.154,1.192,0xa29d97)
  for(let f=0;f<4;f++)window41(x,11.153+2.868*f,-80.918,1.753,1.974,2+f)
 }
 for(let f=0;f<4;f++){
  let y=11.17+2.824*f
  window41(0,y,zz+.018,7.283,2.037,2+f,true)
 }
 // Roof monitor with a raised, open concrete ring. No second school sign.
 block(0,24.682,-88.043,20.94,2.27,12.291,ivory,31,2)
 window41(0,22.99,-81.805,7.38,1.901,6,true,true)
 for(let s of [-1,1]){
  window41(s*5.808,23.635,-81.789,3.11,1.254,6,false,true)
  cyl(s*7.551,24.147,-81.635,.076,.076,2.886,0x8d8682,10)
  box(s*7.551,25.646,-81.65,.325,.22,.361,0x68655f)
 }
 box(0,25.834,-88.054,21.14,.104,12.55,0x837f7b)
 block(0,26.493,-87.44,14.44,1.365,10.98,0x514d4a,22,1)
 for(let s of [-1,1]){
  box(s*10.126,26.473,-86.328,.825,1.31,9.18,0xbeb6b2)
  box(s*9.741,26.99,-85.545,.643,.363,7.28,0xb9aea4)
 }
 add(core,0,27.14,-81.63,21.471,.486,.431,0xccc5bc)
 box(0,27.143,-84.70,14.542,.481,5.726,0xccc5bc)
 box(0,27.143,-90.48,21.47,.481,5.836,0xccc5bc)
 stone(0,27.14,-81.414,21.45,.481,0xd9d0c5,28,1)
 for(let j=0;j<220;j++){
  let h=.045+r()**3*.281
  box((r()-.5)*21.41,27.382-h/2,-81.405,.021+.085*r(),h,.009,[0xaaa095,0xb8afa7,0xbeb5aa][Math.floor(r()*3)])
 }
 // Portico roof, ash-grey facing panels and corner pilasters.
 const ft=-77.9,plinth=1.056
 box(0,6.351,-79.873,17.256,.314,3.92,0x97948f)
 box(0,7.31,-80.068,17.403,2.052,4.167,0x797878)
 block(0,7.276,ft-.066,15.075,2.022,.136,0xc4c4bf,26,2)
 box(0,8.35,ft-.082,17.553,.124,.402,0x777474)
 block(0,8.526,-79.88,17.843,.261,4.409,0xc0bab5,27,1)
 joint(0,8.679,-79.86,17.91,.083,4.532,0xaaa5a0)
 joint(0,6.234,-77.965,15.326,.089,.224,0x7d7b73)
 for(let s of [-1,1]){
  let x=s*8.082
  block(x,3.677,-78.654,1.076,5.36,1.268,0xb1b0ac,2,7)
  block(x,1.318,-78.653,1.281,.537,1.442,0x8b8885,2,1)
  joint(x,1.545,-78.659,1.364,.085,1.494,0x969189)
  block(x,5.869,-78.634,1.24,.558,1.481,gry,2,1)
  joint(x,5.57,-78.663,1.289,.077,1.5,0x827b75)
  block(x,7.24,-78.521,1.346,2.145,1.613,0xbeb7b0,1,1)
  box(x,7.195,-77.684,.875,1.525,.116,0xd3cfc8)
  box(x,7.198,-77.637,.765,1.42,.121,0xbab7b2)
  joint(x,6.159,-78.55,1.423,.084,1.739,0x817b75)
  wall(x,-78.653,1.221,1.392)
 }
 // Tiled soffit and recessed luminaires.
 for(let k=-12;k<=12;k++)box(k*.587,6.19,-79.695,.022,.018,3.239,0x4b4c4b)
 for(let k=0;k<5;k++)box(0,6.19,-78.17-k*.76,14.711,.018,.023,0x4b4c4b)
 for(let x of [-5.67,-2.46,2.46,5.67]){
   box(x,6.158,-79.589,.389,.051,.396,0x666562)
   box(x,6.128,-79.589,.329,.022,.343,0xe9e8d6)
 }
 calligraphy41(7.25,ft+.011)
 buildLobby()
 buildSteps()
 flush()
 emit(panel,stoneMat,'启凤楼 · 石材干挂分格',false)
 emit(shades,winMat,'启凤楼 · 深灰窗框与帘幕')
 for(let f=0;f<7;f++){
  const light=emit(lit[f],glow,'启凤楼 · 暮色 '+(f+1)+' 楼')
  if(light){light.visible=false;light.renderOrder=1;windows.push([f,light])}
 }
 finish('启凤楼')
 const prev=dest;dest=winter
 for(let s of [-1,1])box(s*26.91,24.373,-92,33.5,.193,16.49,0xeaf2ff)
 box(0,27.484,-81.63,21.49,.211,.456,0xeff6ff)
 box(0,27.484,-84.69,14.61,.211,5.744,0xeff6ff)
 box(0,27.484,-90.48,21.47,.211,5.836,0xeff6ff)
 box(0,8.804,-79.86,17.9,.171,4.46,0xeff6ff)
 flush();dest=prev
 function buildLobby(){
  // Reflective dark glass wall, continuous reflection across the mullions.
  const opening=surface(2048,1024,(g,W,H)=>{
   g.fillStyle=gradient(g,0,0,0,H,'#181a22','#26303e','#687789','#606d7b','#363844','#1e232c')
   g.fillRect(0,0,W,H)
   for(let i=0;i<16;i++){
    let x=W/16*i
    g.fillStyle=gradient(g,x,0,x+128,0,'#01051342','#11172708','#1b1e2605','#00081240')
    g.fillRect(x,0,128,H)
    g.fillStyle='#09142332';g.fillRect(x,0,3,H)
    if(i%3===0){g.fillStyle='#b7cdde25';g.fillRect(x+60,238,5,319)}
   }
   for(let i=0;i<26;i++){
    const x=r()*W,h=56+r()*94
    g.fillStyle='rgba(23,30,40,'+(.22+r()*.31)+')'
    g.fillRect(x,623-h,r()*124+96,h)
   }
   for(let x of [103,240,412,1045,1272,1535,1621,1745,1958]){
    const h=232+r()*224
    g.fillStyle='#0e1822a0';g.fillRect(x,653-h,8,h)
    for(let i=0;i<710;i++){
     let y=r(),p=x+(r()-.5)*(.5+.98*y)*h*.44
     g.fillStyle='rgba('+(r()>.6?'30,40,43':'15,25,31')+','+(.066+r()*.22)+')'
     g.beginPath();g.arc(p,629-h+y*h,3+r()*16,0,tau);g.fill()
    }
   }
   g.fillStyle=gradient(g,0,0,0,H,'#10121de8','#11172422','#060a1448','#111118ac')
   g.fillRect(0,0,W,H)
   for(let x of [333,1480]){
    g.fillStyle='#10131caa';g.fillRect(x,570,177,447)
    g.fillStyle='#adb5ac61';g.fillRect(x+20,684,108,323)
    for(let k=0;k<5;k++){g.fillStyle='#10161a93';g.fillRect(x+15,689+65*k,129,8)}
   }
  })
  let arch=batch()
  let curtain=(x,y,w,h)=>quad(arch,x,y,-81.476,w,h,0,1,.5+x/12.46,(y-1.037)/5.229,w/12.46,h/5.229,0xffffff)
  curtain(0,4.738,12.46,3.06)
  for(let s of [-1,1])curtain(s*4.556,2.125,3.349,2.166)
  const mirrorMat=new T.MeshBasicMaterial({map:opening,vertexColors:T.VertexColors})
  mirrorMat.onBeforeCompile=function(s){
   s.uniforms.qShade=sky.material.uniforms.dusk
   s.vertexShader='varying vec3 qEye;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nqEye=(modelViewMatrix*vec4(position,1.)).xyz*mat3(viewMatrix);')
   s.fragmentShader='varying vec3 qEye;uniform float qShade;\n'+s.fragmentShader.replace('#include <map_fragment>',`
    vec2 uvQ=clamp(vUv+vec2(qEye.x*.006,-qEye.y*.010)*min(1.,19./max(1.,abs(qEye.z))),vec2(.001),vec2(.999));
    vec3 qRef=texture2D(map,uvQ).rgb;
    diffuseColor.rgb=qRef*(1.-.47*qShade)+qShade*vec3(.18,.116,.048)*(.3+.7*smoothstep(.32,.82,vUv.y));`)
  }
  emit(arch,mirrorMat,'启凤楼 · 入口整面玻璃')
  flush()
  for(let j=-7;j<=7;j++){
   let x=j*.887
   box(x,4.719,-81.432,.053,3.117,.08,0x21232a)
   if(Math.abs(j)>3)box(x,2.143,-81.411,.054,2.254,.105,0x202329)
  }
  for(let y of [3.242,4.264,5.145,6.238])box(0,y,-81.427,12.5,.061,.10,0x24252c)
  for(let s of [-1,1]){
   box(s*4.59,2.203,-81.437,3.313,.041,.077,0x1a1e23)
   box(s*4.59,1.1,-81.433,3.317,.077,.079,0x1a1e23)
   box(s*6.258,3.651,-81.422,.092,5.281,.14,al)
   box(s*6.89,2.856,-81.536,.246,.162,.043,0xcebfb5)
   box(s*6.89,2.856,-81.512,.173,.078,.025,0xfdf3e1)
   box(s*2.653,2.157,-81.318,.329,2.221,.381,0xa9a6a5)
   box(s*2.49,2.128,-81.187,.109,2.139,.219,0xf3f3ee)
   box(s*2.797,2.126,-81.129,.052,2.151,.075,alu)
   // Recessed metal handles
   for(let t of [-1,1]){
    cyl(s*2.324,2.049,-81.082+t*.075,.021,.021,.586,0xccd3d4)
    for(let u of [-1,1])box(s*2.324,2.049+u*.283,-81.113,.049,.048,.24,0x8b9399)
   }
  }
  box(0,3.229,-81.311,5.742,.296,.433,0x949495)
  box(0,3.135,-81.153,5.037,.131,.201,0xd8d8d6)
  box(0,1.071,-81.331,5.031,.062,.337,0xd3d4cb)
  // The openings between leaves look into a softly illuminated vestibule.
  const beyond=surface(1024,512,(g,w,h)=>{
   g.fillStyle=gradient(g,0,0,0,h,'#202228','#42444a','#605f5d','#454448');g.fillRect(0,0,w,h)
   function poly(c,x,y,x2,y2,x3,y3,x4,y4){
    g.beginPath();g.moveTo(x,y);g.lineTo(x2,y2);g.lineTo(x3,y3);g.lineTo(x4,y4);g.closePath();g.fillStyle=c;g.fill()
   }
   poly('#37383c',0,0,w,0,629,203,395,203)
   poly('#595759',0,h,398,303,626,303,w,h)
   for(let j=0;j<7;j++){
    let t=j/7,l=224/(1+4*t)
    g.fillStyle='#b2afa0';g.fillRect(512-l/2,19+218*(1-1/(1+5*t)),l,12/(1+t*6))
    g.fillStyle='#333336';g.fillRect(0,312+200*t*t,w,2)
   }
   for(let x of [12,218,771,981]){g.fillStyle='#302d31';g.fillRect(x,90,39,333)}
   g.fillStyle='#868f8b';g.fillRect(415,214,194,84)
   for(let j=0;j<=5;j++){g.fillStyle='#34383c';g.fillRect(415+j*38,213,5,87)}
   g.fillStyle='#12132173';g.fillRect(0,0,w,h)
  })
  // Fixed side panes only. Keep a completely unobstructed central passage.
  const sideGlass=new T.MeshBasicMaterial({map:beyond,color:0x9babc1,side:T.DoubleSide})
  for(let [x,w] of [[-1.231,.826],[1.656,1.674]]){
   const wing=new T.Mesh(new T.PlaneBufferGeometry(w,2.069),sideGlass)
   wing.position.set(x,2.09,-81.435);dest.add(wing)
  }
  box(1.655,2.093,-81.377,.043,2.041,.056,0x42494d)
  for(let s of [-1,1]){
   const x=s<0?-1.657:2.399
   box(x,2.087,-81.027,.059,1.995,.152,0xefefea)
   box(x-.081,2.087,-81.037,.05,1.995,.13,0xe1dfd9)
   for(let y of [1.35,2.013,2.807])box(x-.035,y,-80.968,.174,.089,.04,0x9c9991)
  }
  const trim41=flush(new T.MeshLambertMaterial({vertexColors:T.VertexColors,emissive:0x080809}),false);trim41.receiveShadow=false
  for(let j of [-3,-1,0]){
   const moving=j===-1||j===0,s=j<0?-1:1

   const x=(j+.5)*.824,z=moving?-81.127:-81.264
   const old=dest;flush();
   if(moving){
    const leaf=new T.Group();leaf.name='启凤楼 · 中央玻璃门扇';leaf.userData.side=s;dest.add(leaf);dest=leaf;qfDoors41.push(leaf)
   }
   face5(dest,x,2.091,z,.791,1.964,glass5)

   for(let side of [-1,1]){
    box(x+side*.382,2.092,z+.035,.078,1.989,.077,0xf4f4ef)
    box(x,2.092+side*.946,z+.047,.791,.115,.109,0xe9e8e4)
   }
   box(x,2.035,z+.049,.79,.237,.085,0xeeeeea)
   box(x,2.035,z+.096,.689,.16,.022,0x3f695a)
   sign(x,2.031,z+.112,.631,.132,'小 心 玻 璃','#f8fff2',null)
   if(moving){
    cyl(x-s*.303,2.082,z+.152,.014,.014,.471,0xcdd0cd)
    for(let v of [-1,1])box(x-s*.303,2.082+v*.209,z+.113,.027,.027,.091,0xe8e8de)
   }
   const qleaf=flush(new T.MeshLambertMaterial({vertexColors:T.VertexColors,emissive:0x101113}),false)
   qleaf.receiveShadow=false;dest=old
  }
 }
 function buildSteps(){
  // Eight granite courses on a full-width landing. Side parapets stop
  // lateral clipping, while the centre stays unobstructed up to the trigger.
  box(0,.523,-80.753,17.2,1.066,6.362,0xb7b3ad)
  for(let j=0;j<8;j++){
   const h=.146+j*.13,zz=-74.85-j*.34
   box(0,h*.5,zz-.171,16.99,h,.342,j%2?0xb2aca5:0xb5b1aa)
   box(0,h-.019,zz-.160,17,.041,.369,0xcac4bd)
   joint(0,h-.052,zz+.005,16.99,.012,.024,0x908e88)
   for(let n=-6;n<7;n++){
    let x=n*1.292+(j%2?-.035:.58)
    if(Math.abs(x)>8.4)continue
    box(x,h-.065,zz-.151,.015,.134,.361,0x86837e)
   }
  }
  for(let j=-7;j<=7;j++)box(j*1.169,1.056,-79.536,.012,.005,3.939,0x9f9a95)
  for(let j=0;j<7;j++)box(0,1.056,-77.577-j*.56,16.98,.006,.011,0x94928f)
  flush(undefined,false)
  for(let s of [-1,1]){
   wall(8.96*s,-78.469,.916,7.159)
   block(9.45*s,.554,-78.517,1.949,1.108,7.227,0xb6b3b1,3,2)
   box(9.457*s,1.131,-78.522,2.043,.099,7.327,0xd5d0c7)
   box(9.55*s,1.19,-78.097,1.44,.09,5.306,0x514537)
   for(let k=0;k<6;k++){
    let x=(9.4+r()*.26)*s,z=-75.987-.887*k
    cyl(x,1.526,z,.071,.096,.677,0x4b3829)
    shrub43(x,1.222,z,.593,.818,.573,5,0)
   }
   const x=9.142*s,z=-74.264
   cyl(x,.142,z,.453,.504,.276,0x98918a,24)
   cyl(x,.51,z,.426,.294,.47,0x503d32,24)
   cyl(x,.749,z,.463,.444,.074,0x715341,24)
   cyl(x,.782,z,.391,.39,.027,0x372c29,24)
   wall(x,z,.877,.828,.77)
   shrub43(x,.797,z,.409,.344,.371,2,5)
  }
 }
}


;
'use strict'
// The façades use metres. Each façade frame has a local right axis U, a
// vertical axis Y and an outward offset D. Glass is batched separately from
// stone so the reflection pass never needs to render an extra campus.
let fcArchitect4
function qiFeng4(){ (fcArchitect4||(fcArchitect4=fcArchStudio4())).school() }
function gym4(){ (fcArchitect4||(fcArchitect4=fcArchStudio4())).arena() }
function fcArchStudio4(){
 let randState=178301
 const r=()=>((randState=Math.imul(1664525,randState)+1013904223>>>0)/4294967296)
 const shell=0xf6f1e7,light=0xfffef8,trim=0xd4d6d2,grey=0xa6b0b2,
       graphite=0x435265,metal=0x708294,ink=0x22384d,shadow=0x6c7477,
       brass=0xc8a267,bronze=0x816044,cedar=0x805439,stoneGray=0x858984
 function surface(w,h,paint,repeat=false){
  const c=document.createElement('canvas');c.width=w;c.height=h
  const g=c.getContext('2d')
  paint(g,w,h)
  const t=new T.CanvasTexture(fcStatic20(c))
  if(repeat)t.wrapS=t.wrapT=T.RepeatWrapping
  t.anisotropy=mobile?2:4
  return t
 }
 function gradient(g,x,y,x1,y1,...stops){
  let v=g.createLinearGradient(x,y,x1,y1)
  for(let i=0;i<stops.length;i++)v.addColorStop(i/(stops.length-1),stops[i])
  return v
 }
 // Dressed stone with 1.2 x .6 m courses, mineral inclusions, hairline grout.
 const cutStone=surface(512,512,(g,w,h)=>{
  g.fillStyle='#b1b0ab';g.fillRect(0,0,w,h)
  for(let y=0;y<h;y+=64)for(let x=0;x<w;x+=128){
   let v=253-Math.floor(r()*9)
   g.fillStyle='rgb('+v+','+v+','+(v-1)+')';g.fillRect(x+1,y+1,127,63)
   g.fillStyle=gradient(g,x,y,x,y+5,'#45483625','#91846a00');g.fillRect(x,y,128,6)
   g.fillStyle='#ffffffab';g.fillRect(x+1,y+63,127,1)
   for(let k=0;k<9;k++){
    g.fillStyle='rgba(107,98,82,'+(r()*.028)+')'
    g.fillRect(x+r()*95,y+4+r()*57,8+r()*22,r()*2)
   }
  }
  let pixels=g.getImageData(0,0,w,h)
  for(let j=0;j<pixels.data.length;j+=4){
   const d=8*(r()+r()-1)-(r()<.013?16:0)
   for(let m=0;m<3;m++)pixels.data[j+m]+=d
  }
  g.putImageData(pixels,0,0)
 },true)
 // Each 256px tile represents an individual window, including its own
 // curtains, recesses, blinds, frame occlusion and fluorescent ceiling strips.
 function glassSheet(lit){
  return surface(1024,1024,g=>{
   const W=256
   for(let i=0;i<16;i++){
    g.save();g.translate((i%4)*W,Math.floor(i/4)*W)
    g.beginPath();g.rect(0,0,W,W);g.clip()
    const deep=i>=12,clinic=i%3===0
    const cls=lit?['#f1b35d','#ffdf9b','#ffe6af','#e49d4f']:deep?['#19374d','#255575','#3b748f','#173746']:['#1e3d51','#456f86','#578093','#254152']
    g.fillStyle=gradient(g,0,0,0,W,...cls);g.fillRect(0,0,W,W)
    g.fillStyle=lit?'#76462146':'#09222d56';g.fillRect(0,0,256,69)
    for(let j=0;j<4;j++){
     g.fillStyle=lit?'#95654147':'#001b2e4a'
     g.fillRect(28+j*72,45,4,188)
     g.fillRect(j*76,194+r()*13,74,54)
    }
    g.fillStyle=lit?'#fffae7':'#d2ecf348'
    for(let j=0;j<2;j++){
     const x=20+137*j
     g.fillRect(x,44,72,4);g.fillRect(x+18,58,44,2)
    }
    if(!deep && i!==4){
     for(let side=0;side<2;side++){
      const cw=(i===2?118:7+r()*58)+r()*13
      g.save();if(side){g.translate(W,0);g.scale(-1,1)}
      for(let j=0;j<cw;j+=9){
       g.fillStyle=lit?gradient(g,j,0,j+10,0,'#ac652b95','#ffd68994','#fff5cdcc'):gradient(g,j,0,j+10,0,'#60655b55','#b2b5a477','#d6d3ba77')
       g.beginPath();g.moveTo(j,2);g.lineTo(j+9,2);g.lineTo(j+13,234+r()*5);g.lineTo(j,236);g.closePath();g.fill()
      }
      g.restore()
     }
    }
    if(clinic){
     for(let j=0;j<(i*13%14)+7;j++){
      g.fillStyle=lit?'#6e48212b':'#132d4244';g.fillRect(0,j*7,256,2)
      g.fillStyle=lit?'#fff0c24a':'#aac7cd3e';g.fillRect(0,j*7+2,256,5)
     }
    }
    g.fillStyle=gradient(g,0,0,0,W,'#0a1b2aa1','#0a17240b','#00000000','#10243514','#0913225c')
    g.fillRect(0,0,W,W)
    g.fillStyle=gradient(g,0,0,W,0,'#07182775','#05111b00','#00000000','#00000000','#020e1d32')
    g.fillRect(0,0,W,W)
    g.restore()
   }
  })
 }
 const rockMat=new T.MeshLambertMaterial({map:cutStone,vertexColors:T.VertexColors})
 const glassMat=new T.MeshBasicMaterial({map:glassSheet(false),vertexColors:T.VertexColors})
 const litMat=new T.MeshBasicMaterial({map:glassSheet(true),vertexColors:T.VertexColors,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-2})
 // Three r94 sends viewMatrix but not cameraPosition to MeshBasicMaterial.
 // Invert the camera's rigid rotation with a row vector for both real and
 // reflected cameras, keeping the sky registered when the viewer turns.
 if(window.skyMap4)glassMat.onBeforeCompile=function(shader){
  shader.uniforms.fcSkyMap={value:window.skyMap4}
  shader.uniforms.fcDusk=sky.material.uniforms.dusk
  shader.vertexShader='varying vec3 fcWindowP; varying vec3 fcWindowN;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nfcWindowP=(modelViewMatrix*vec4(position,1.)).xyz*mat3(viewMatrix); fcWindowN=mat3(modelMatrix)*normal;')
  shader.fragmentShader='varying vec3 fcWindowP; varying vec3 fcWindowN; uniform sampler2D fcSkyMap; uniform float fcDusk;\n'+shader.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
   vec3 fcI=normalize(fcWindowP);
   vec3 fcN=normalize(fcWindowN);
   vec3 fcRay=reflect(fcI,fcN);
   float fcSkyU=0.5+atan(fcRay.z,fcRay.x)*0.15915494;
   float fcSkyV=0.5+asin(clamp(fcRay.y,-1.0,1.0))*0.31830989;
   vec3 fcSkyC=texture2D(fcSkyMap,vec2(fcSkyU,clamp(fcSkyV,0.018,0.99))).rgb;
   float fcFacing=1.-abs(dot(fcI,fcN));
   float fcFresnel=clamp(0.21+0.23*smoothstep(-.03,.56,fcRay.y)+0.52*fcFacing*fcFacing,.19,.83);
   vec3 fcTint=vec3(.50,.77,.93)*mix(vec3(1.0),vec3(1.21,.82,.82),fcDusk);
   diffuseColor.rgb=mix(diffuseColor.rgb,fcTint*fcSkyC,fcFresnel)*(1.-.49*fcDusk);
  `)
 }
 function batch(){return {p:[],n:[],u:[],c:[]}}
 let panels=batch(),glass=batch(),lightRows=[]
 const corner=[0,1,2,0,2,3],signU=[-1,1,1,-1],signV=[-1,-1,1,1]
 const tint=new T.Color()
 function quad(set,x,y,z,w,h,nx,nz,u,v,du,dv,col){
  tint.set(col)
  for(let i of corner){
   const a=signU[i],b=signV[i]
   set.p.push(x+a*w*nz*.5,y+b*h*.5,z-a*w*nx*.5)
   set.n.push(nx,0,nz)
   set.u.push(u+a*du*.5,v+b*dv*.5)
   set.c.push(tint.r,tint.g,tint.b)
  }
 }
 function emit(set,mat,tag,shade=false){
  if(!set||set.p.length===0)return
  const geo=new T.BufferGeometry()
  for(const [key,data,size] of [['position',set.p,3],['normal',set.n,3],['uv',set.u,2],['color',set.c,3]])geo.addAttribute(key,new T.Float32BufferAttribute(data,size))
  let m=new T.Mesh(geo,mat);m.name=tag;m.receiveShadow=shade;dest.add(m)
  return m
 }
 function finish(tag){
  flush()
  emit(panels,rockMat,tag+' · 石材饰面',true)
  emit(glass,glassMat,tag+' · 天光玻璃')
  for(let f=0;f<lightRows.length;f++){
   let lit=emit(lightRows[f],litMat,tag+' · '+(f+1)+' 层晚自习')
   if(lit){lit.visible=false;lit.renderOrder=1;windows.push([f,lit])}
  }
  panels=batch();glass=batch();lightRows=[]
 }
 function face(cx,cz,rotation=0){
  const nx=Math.round(Math.sin(rotation)),nz=Math.round(Math.cos(rotation))
  function band(u,y,d,w,h,t,c){box(cx+nz*u+nx*d,y,cz-nx*u+nz*d,w,h,t,c,rotation)}
  function stonePanel(u,y,d,w,h,c=shell){
   quad(panels,cx+nz*u+nx*d,y,cz-nx*u+nz*d,w,h,nx,nz,u/4.8,y/4.8,w/4.8,h/4.8,c)
  }
  function pane(u,y,d,w,h,id,f=-1,col=0xffffff){
   const s=((id%4)+.5)/4,t=1-(Math.floor(id/4)+.5)/4
   let x=cx+nz*u+nx*d,z=cz-nx*u+nz*d
   quad(glass,x,y,z,w,h,nx,nz,s,t,.246,.246,col)
   if(f>=0){
    if(!lightRows[f])lightRows[f]=batch()
    quad(lightRows[f],x,y,z,w,h,nx,nz,s,t,.246,.246,[0xfffdf1,0xffefe8,0xecd7c1,0xfffae9][Math.floor(r()*4)])
   }
  }
  return {band,stonePanel,pane}
 }
 // Shadow gap, dressed reveals, top hopper, sill and metal mullions.
 function classroom(a,u,y,d,w,f,full,edge){
  const {band,pane}=a,hh=2.12
  const v=Math.floor(r()*12),bright=r()>(full?.22:.40)
  band(u,y,d-.06,w+.145,hh+.13,.15,shadow)
  pane(u,y,d+.028,w,hh,v,bright?f:-1,edge?0xf6fffe:0xf5f6f8)
  band(u,y+.537,d+.065,w+.02,.052,.07,trim)
  for(let s of [-1,1]){
   band(u+s*w*.49,y,d+.08,.061,hh+.02,.15,light)
   band(u+s*w*.166,y-.258,d+.073,.055,hh-.52,.082,trim)
  }
  if(full){
   band(u,y+hh*.5+.07,d+.088,w+.26,.133,.235,light)
   band(u,y+hh*.5-.08,d+.058,w,.075,.075,graphite)
   band(u,y+.792,d+.068,.053,.49,.09,trim)
  }
  band(u,y-hh*.5-.067,d+.10,w+.25,.123,.352,full?light:trim)
 }
 function letters(x,y,z,w,h,s,ink,panel,spacing=1){
  const tex=surface(1024,Math.max(64,Math.pow(2,Math.round(Math.log2(1024*h/w)))),(g,W,H)=>{
   if(panel){
    g.fillStyle=gradient(g,0,0,0,H,'#402217','#613326','#4d271d','#371f18')
    g.fillRect(0,0,W,H)
    for(let n=0;n<H*.58;n++){
     g.fillStyle='rgba(231,156,91,'+(r()*.09)+')'
     g.fillRect(r()*W,r()*H,r()*450,.5+r())
    }
    for(let b of [.036,.063]){
     g.lineWidth=b<.05?Math.max(1,H*.017):Math.max(.8,H*.0075)
     g.strokeStyle='#e4be77';g.strokeRect(b*H,b*H,W-2*b*H,H-2*b*H)
    }
   }
   const stride=(W-Math.min(H*.42,W*.175))/s.length*spacing
   const ratio=H*w/(W*h)
   const font=Math.floor(Math.min((panel?.81:.85)*H,stride*ratio*.92))
   g.font='bold '+font+'px "STKaiti", "Kaiti SC", "KaiTi", "Songti SC", "Noto Serif CJK SC", serif'
   g.textBaseline='middle';g.textAlign='center'
   for(let i=0;i<s.length;i++){
    let u=W*.5+(i-(s.length-1)*.5)*stride,v=H*.515
    g.save();g.translate(u,v);g.scale(1/ratio,1)
    g.fillStyle='#26140ba1';g.shadowColor='#351608aa';g.shadowBlur=font*.042;g.shadowOffsetX=-font*.028;g.shadowOffsetY=font*.055
    g.fillText(s[i],-font*.011,font*.018)
    g.shadowBlur=0;g.shadowColor='transparent'
    g.fillStyle=ink==='gold'?gradient(g,0,-font/2,0,font/2,'#fff5bc','#ffd581','#e8ae54','#ffde95'):gradient(g,0,-font/2,0,font/2,'#da4a32','#af251e','#942019')
    g.fillText(s[i],0,0);g.restore()
   }
  })
  const m=new T.Mesh(new T.PlaneBufferGeometry(w,h),new T.MeshBasicMaterial({map:tex,transparent:!panel,alphaTest:.07}))
  m.position.set(x,y,z);m.name=s;dest.add(m)
 }
 function vestibule(x,z){
  const a=face(x,z),d=.34
  const {band,pane,stonePanel}=a
  band(0,1.64,d-.22,10.82,3.28,.46,ink)
  for(let i=-4;i<=4;i++){
   pane(i*1.165,1.47,d+.037,1.15,2.84,12+Math.abs(i)%4,0,0xd5dee2)
   band(i*1.165,1.04,d+.095,1.16,.072,.033,0xb7dad7)
   band(i*1.165,1.153,d+.09,1.16,.023,.034,0xede4d7)
   band(i*1.165+.58,1.48,d+.092,.078,2.94,.16,metal)
  }
  for(let h of [.12,2.58,2.93,3.22])band(0,h,d+.101,10.58,.10,.158,grey)
  // Centre pair parted, warm light beyond the thresholds.
  band(0,1.33,d+.136,2.85,2.52,.033,0x172b36)
  // Recessed threshold. A softly lit corridor beyond the open glass leaves.
  const lobby=surface(512,512,(g,W,H)=>{
   function poly(c,...args){
    g.fillStyle=c;g.beginPath();g.moveTo(args[0],args[1])
    for(let n=2;n<args.length;n+=2)g.lineTo(args[n],args[n+1])
    g.closePath();g.fill()
   }
   g.fillStyle=gradient(g,0,0,0,H,'#534c42','#c9c4af','#534e44');g.fillRect(0,0,W,H)
   poly(gradient(g,0,0,0,181,'#675f54','#968b77'),0,0,W,0,326,162,186,162)
   poly(gradient(g,0,321,0,H,'#c2baa4','#8d9089','#676967'),0,512,186,315,326,315,512,512)
   for(let n=-3;n<=3;n++)poly('#3c3d3b55',256+n*31,315,257+n*31,315,258+n*122,512,255+n*122,512)
   for(let n=0;n<8;n++){g.fillStyle='#173a3633';g.fillRect(0,313+192*(n/8)**2,W,1+n*.14)}
   for(let i=0;i<4;i++){let y=25+196*i/(1+i*1.15),l=124/(1+i*.5);g.fillStyle='#f5f1da';g.fillRect(256-.5*l,y,l,16/(i+1))}
   g.fillStyle='#e1ddca';g.fillRect(186,162,140,153)
   g.fillStyle='#a4c5ca';g.fillRect(196,180,120,101)
   g.fillStyle='#718c70';g.fillRect(196,235,120,46)
   for(let n=0;n<4;n++){g.fillStyle='#465557';g.fillRect(196+n*39,178,4,110)}
   for(let q of [-1,1]){
    g.save()
    if(q===1){g.translate(512,0);g.scale(-1,1)}
    poly('#777768',0,266,186,258,186,315,0,512)
    poly('#414544',0,480,186,304,186,316,0,512)
    for(let [a,b] of [[6,87],[111,146],[159,177]]){
     const ytop=i=>44+i*.683, floor=i=>502-i
     poly('#415758',a,ytop(a),b,ytop(b),b,floor(b),a,floor(a))
     poly('#698887',a+6,ytop(a)+13,b-5,ytop(b)+11,b-5,217,a+6,218)
     poly('#2d2a24',b-5,ytop(b)+1,b+2,ytop(b),b+2,floor(b),b-5,floor(b)+1)
    }
    g.restore()
   }
   g.fillStyle='#14263566';g.fillRect(0,0,W,H)
  })
  const opening=new T.Mesh(new T.PlaneBufferGeometry(2.636,2.456),new T.MeshBasicMaterial({map:lobby}))
  opening.position.set(x,1.29,z+d+.176);opening.name='门廊'
  for(let side of [-1,1])band(side*1.342,1.298,d+.217,.081,2.48,.16,grey)
  for(let s of [-1,1]){
   let az=s*.89,cX=x+s*1.77,cZ=z+d+.64
   const panel=(u,y,w,h,t,col)=>box(cX+u*cos(az),y,cZ-u*sin(az),w,h,t,col,az)
   panel(0,1.33,1.04,2.44,.09,0x4b717c)
   panel(0,1.08,1.07,.084,.126,0xe0e1d9)
   for(let n of [-1,1]){
    panel(n*.54,1.33,.09,2.52,.157,grey);panel(0,1.33+n*1.214,1.08,.092,.146,grey)
   }
   panel(-s*.37,1.16,.041,.62,.266,brass)
   band(s*5.73,1.65,d+.63,.53,3.31,.72,stoneGray)
   stonePanel(s*5.73,1.66,d+1.002,.52,3.27,trim)
   band(s*5.73,.28,d+.63,.66,.56,.85,graphite)
   band(s*5.73,3.19,d+.63,.68,.14,.88,grey)
   wall(x+s*5.73,z+d+.63,.56,.75)
   for(let k=0;k<8;k++)band(s*(3.96+k*.195),3.24,d+1.21,.075,.086,3.2,0x856e54)
  }
  band(0,.024,d+.64,10.96,.045,2.13,stoneGray)
  band(0,.052,d+.95,3.77,.016,1.89,0x87382d)
  for(let s of [-1,1])band(s*1.795,.061,d+.95,.046,.005,1.88,0xbf935b)
  const lip=2.74
  band(0,3.38,d+.85,14.35,.32,2*lip-1.70,0xa4977b)
  band(0,3.74,d+lip-.24,14.45,.89,.47,0xddd3bd)
  band(0,4.24,d+lip-1.48,14.83,.19,3.41,light)
  band(0,3.32,d+lip,14.61,.075,.24,bronze)
  band(0,4.12,d+lip,14.59,.072,.22,bronze)
  for(let j=-3;j<=3;j++){
   for(let s of [-1,1])band(s*3.7+j*.96,3.18,d+1.6,.32,.037,.31,0xfbf4dc)
  }
  {
   band(0,3.73,d+lip+.117,11.42,.906,.267,0x224453)
   const table=surface(1024,128,(g,W,H)=>{
    g.fillStyle='#213e48';g.fillRect(0,0,W,H)
    g.fillStyle='#e4b86a';g.fillRect(446,28,2,72)
    g.textBaseline='middle';g.textAlign='left';g.font='bold 84px "Songti SC", "STKaiti", "Noto Serif CJK SC", serif'
    for(const [px,lbl,caption,size] of [[33,'1F','学生食堂',260],[483,'2F','大礼堂及篮球场',389]]){
     g.fillStyle='#f6d590';g.fillText(lbl,px,69,74)
     g.fillStyle='#fff7e2';g.fillText(caption,px+101,69,size)
    }
   })
   const mat=new T.MeshBasicMaterial({map:table})
   const plate=new T.Mesh(new T.PlaneBufferGeometry(11.311,.874),mat)
   plate.position.set(x,3.73,z+d+lip+.265);plate.name='体育馆楼层指引';dest.add(plate)
  }
 }
 function school(){
  school41({face,finish,surface,gradient,classroom,batch,quad,emit})
 }
 function arena(){
  flush()
  const x=-79,z=-70,w=33,d=46,f=z+d/2,clad=0xdfe3e1,belt=0x426274,roof=0xe4f1f1
  wall(x,z,w,d)
  box(x,13.82,z,w,.3,d,0xc5c9c8)
  // Long sides flank the pond. The separate lower dining and taller upper
  // sports-hall glazing follow the two playable floors.
  for(let s of [-1,1]){
   const a=face(x+s*16.5,z,s*pi/2)
   a.stonePanel(0,6.98,.022,d,13.92,clad)
   a.band(0,.389,.06,d,.778,.169,stoneGray)
   a.band(0,3.99,.145,46.31,.546,.305,belt)
   a.band(0,4.325,.184,46.41,.133,.432,light)
   a.band(0,13.551,.197,46.39,.732,.412,belt)
   a.band(0,13.914,.338,46.63,.161,.518,shell)
   for(let j=-5;j<=5;j++){
    let u=4*j
    classroom(a,u,2.13,.063,3.115,0,false,false)
    a.band(u,8.79,.094,2.993,7.477,.167,graphite)
    const lit=r()>.12
    for(let m=-1;m<=1;m++){
     a.pane(u+m*.943,8.789,.204,.935,7.261,12+(j+6)%4,lit?1:-1,0xe2f5f9)
     if(m<1)a.band(u+(m+.5)*.943,8.79,.241,.069,7.273,.113,metal)
    }
    for(let n=-1;n<=1;n++)a.band(u,8.79+n*1.821,.256,2.92,.073,.12,metal)
    for(let e of [-1,1]){
     a.band(u+e*1.51,8.79,.219,.138,7.752,.38,light)
     a.band(u,8.79+e*3.737,.204,3.131,.191,.512,light)
    }
    if(j%3===0){
     a.band(u,12.975,.187,2.688,.271,.132,graphite)
     for(let n=0;n<3;n++)a.band(u,12.876+n*.093,.27,2.715,.026,.054,grey)
    }
   }
   for(let j=-6;j<=5;j++){
    const u=2+j*4
    a.band(u,6.976,.307,.413,13.952,.631,shell)
    a.band(u,.486,.345,.544,.972,.71,stoneGray)
    a.band(u,13.714,.458,.513,.472,.809,light)
    a.band(u,8.795,.632,.157,9.222,.062,trim)
    if(j%2===0){
     const xx=x+s*16.813,zz=z-s*(u+.351)
     cyl(xx,6.801,zz,.083,.083,13.562,metal,10)
     for(let i=0;i<4;i++)a.band(u+.351,1.2+i*3.3,.303,.196,.08,.21,grey)
    }
   }
   wall(x+s*16.68,z,.49,45.46)
  }
  for(let s of [-1,1]){
   if(s===1)continue
   const a=face(x,z+s*d/2,s===1?0:pi)
   a.stonePanel(0,6.98,.022,w,13.95,clad)
   a.band(0,.396,.093,w,.792,.197,stoneGray)
   a.band(0,3.892,.191,33.56,.394,.429,belt)
   a.band(0,4.221,.236,33.59,.267,.531,light)
   for(let side of [-1,1]){
    a.band(side*15.67,7.04,.27,1.712,14.08,.598,shell)
    a.stonePanel(side*15.67,7.04,.584,1.709,14.074,light)
    a.band(side*15.67,.5,.39,1.852,1.01,.557,stoneGray)
    a.band(side*14.492,7.028,.226,.243,14.059,.48,belt)
    for(let k=0;k<2;k++){
     const u=side*(8.978+k*3.398)
     classroom(a,u,2.113,.073,2.913,0,false,false)
     a.band(u,8.321,.068,2.796,6.885,.125,graphite)
     a.pane(u,8.33,.157,2.634,6.74,13+k,1,0xe2f4fd)
     for(let i of [-1,1])a.band(u+i*.43,8.325,.21,.071,6.734,.107,metal)
     for(let i=-1;i<=1;i++)a.band(u,8.322+i*1.693,.212,2.739,.081,.125,grey)
     a.band(u,4.829,.155,3.013,.189,.458,light)
    }
    a.band(side*7.091,7.137,.36,.509,14.27,.766,light)
    a.band(side*7.091,8.314,.763,.179,7.315,.057,brass)
   }
   a.band(0,8.211,.227,13.822,7.711,.426,ink)
   for(let j=-5;j<=5;j++){
    const u=j*1.217
    a.pane(u,8.236,.46,1.211,7.261,12+(j+5)%4,1,0xd7eeff)
    a.band(u+.603,8.236,.488,.091,7.38,.226,metal)
   }
   for(let j=-2;j<=2;j++)a.band(0,8.251+j*1.473,.491,13.578,.086,.179,metal)
   a.band(0,12.914,.355,29.039,2.073,.739,belt)
   for(let j=-14;j<=14;j++)a.band(j,12.924,.738,.028,2.051,.036,0x2e4b5b)
   for(let j of [-1,1])a.band(0,12.925+j*.979,.525,29.386,.099,.609,shell)
   if(s===1){
    letters(x,12.942,f+.77,11.37,1.888,'体育馆','gold',false,.71)
   }else{
    for(let j=-1;j<=1;j++)classroom(a,3.383*j,2.12,.076,2.892,0,false,false)
   }
  }
  // Segmental metal vault with two exposed curved fasciae and standing seams.
  const n=48,span=35.65
  const roofY=u=>15.25-.00327*u*u
  const snowPanels=[]
  for(let i=0;i<n;i++){
   const a=span*(i/n-.5),b=span*((i+1)/n-.5),m=(a+b)*.5
   const h=(roofY(a)+roofY(b))*.5,phi=Math.atan2(roofY(b)-roofY(a),b-a)
   const width=Math.hypot(b-a,roofY(b)-roofY(a))+.017
   box(x+m,h,z,width,.252,46.26,i%3?roof:0xe0eded,0,0,phi)
   box(x+a,roofY(a)+.152,z,.055,.074,46.28,shell,0,0,phi)
   for(let s of [-1,1]){
    box(x+m,(h+13.689)*.5,z+s*22.865,width,h-13.688,.33,clad)
    box(x+m,h-.279,z+s*22.85,width,.373,.681,graphite,0,0,phi)
    box(x+m,h-.029,z+s*22.94,width,.233,.159,light,0,0,phi)
    if(i%4===0)box(x+m,h-.469,z+s*22.18,.106,.143,2.396,light)
   }
   snowPanels.push([x+m,h+.235,z,width,.227,46.31,0xecf5fa,0,0,phi])
  }
  for(let s of [-1,1]){
   box(x+s*17.831,14.122,z,.249,.357,46.32,light)
   for(let j=-5;j<=5;j++)box(x+s*17.141,13.972,z+j*4,1.296,.164,.194,grey,0,0,s*.183)
  }

  finish('体育馆')
  const old=dest;dest=winter
  for(let spec of snowPanels)box(...spec)

  flush();dest=old
 }
 return {school,arena,face,finish,letters,vestibule,classroom,surface,gradient}
}

;
'use strict'
// 校友照片里「致远楼」每字高度约十像素。按可见的行楷重心、留白和字距，
// 以粗细变化的曲线补写小图无法分辨的笔锋，再将字形挤出为深色金属字。
function zhiyuanType42(x,y,z,w,h){
 const font=[
  [// 致
   [5,22,1,15,23,7,34,16,8,47,14,3],
   [29,22,6,18,38,7,10,43,10,38,36,3],
   [33,29,1,41,33,7,44,42,5],
   [11,58,2,24,56,6,40,51,5],
   [22,44,3,27,45,8,25,68,6],
   [4,77,2,10,80,10,30,69,8,46,58,1],
   [67,3,4,69,10,10,55,30,7,43,43,.7],
   [55,33,4,68,31,8,86,23,6,92,25,2],
   [75,30,4,74,40,9,65,58,7,50,77,5,32,89,.4],
   [49,41,2,58,53,6,69,68,8,85,80,12,97,87,1]
  ],[// 远
   [47,20,1,54,19,7,73,12,7,82,12,2],
   [34,40,2,44,42,7,71,32,8,88,30,7,93,33,1],
   [52,43,3,53,49,9,45,66,5,35,73,.5],
   [68,38,3,66,48,8,62,63,7,70,67,9,85,63,8,83,52,1],
   [12,13,1,21,16,9,26,23,7,16,25,.6],
   [2,47,1,9,49,7,25,41,8,25,48,7,18,58,5,24,65,7,19,73,2],
   [5,85,.5,15,75,6,27,73,6,54,81,8,83,85,12,98,87,.5]
  ],[// 楼
   [5,37,2,12,38,7,35,29,7,40,30,1],
   [20,7,1,26,11,8,23,56,7,22,88,8,19,92,2],
   [20,41,5,10,58,6,1,66,1],
   [24,42,1,34,46,7,37,50,4],
   [43,16,1,50,19,7,53,25,4],
   [83,7,3,84,12,9,71,24,1],
   [61,4,2,65,9,8,61,44,7,59,48,1],
   [39,32,2,47,33,6,72,27,6,90,26,4],
   [58,33,4,46,44,6,35,51,.7],
   [65,29,2,80,37,6,92,43,7,99,43,1],
   [32,60,1,41,61,6,70,54,7,91,53,6,98,55,1],
   [61,46,5,56,57,7,45,71,7,58,73,6,80,82,9,89,90,3],
   [79,55,4,72,67,7,61,79,6,46,88,5,29,93,.4]
  ]
 ]
 const group=new T.Group();group.name='致远楼 · 三字手书';group.position.set(x,y,z+.011);dest.add(group)
 const body=new T.MeshPhongMaterial({color:0x1c242e,shininess:15,specular:0x737277,emissive:0x06070a})
 const shadow=new T.MeshBasicMaterial({color:0x464244,opacity:.44,transparent:true,depthWrite:false})
 const d=Math.min(h*.00968,w*.002385)
 for(let j=0;j<3;j++){
  const shapes=[]
  for(let path of font[j]){
   let points=[]
   for(let k=0;k<path.length;k+=3)points.push(vec((path[k]-50)*d,(50-path[k+1])*d,path[k+2]*d*.53))
   let curve=new T.CatmullRomCurve3(points),samples=curve.getPoints((points.length-1)*6),bl=[],br=[]
   for(let i=0;i<samples.length;i++){
    let a=samples[i],v=samples[Math.min(i+1,samples.length-1)].clone().sub(samples[Math.max(0,i-1)])
    v.z=0;v.normalize();const r=Math.max(a.z,d*.3)
    bl.push(new T.Vector2(a.x-v.y*r,a.y+v.x*r))
    br.push(new T.Vector2(a.x+v.y*r,a.y-v.x*r))
   }
   let sh=new T.Shape(bl.concat(br.reverse()));sh.closePath();shapes.push(sh)
  }
  const g=new T.ExtrudeBufferGeometry(shapes,{depth:.031,steps:1,bevelEnabled:true,bevelSegments:1,bevelSize:.0023,bevelThickness:.003})
  g.clearGroups()
  const mesh=new T.Mesh(g,body)
  mesh.name='致远楼'[j]+' · 行楷';mesh.position.set((j-1)*w*.335,[0,.002,-.005][j],.009);group.add(mesh)
  const drop=new T.Mesh(new T.ShapeBufferGeometry(shapes),shadow)
  drop.position.set(mesh.position.x+.018,mesh.position.y-.025,.002);group.add(drop)
 }
}

;
'use strict'
// 致远楼. The reference shows six rows of windows, a short return to the
// courtyard, a screen above the stairs and a swept open crown on the centre.
function zhiyuan42(){
 const {face:datum,finish,surface,gradient}=fcArchitect4
 // Short limestone bays avoid nearly coplanar full-facade triangles.
 function face(cx,cz,a=0){
  const f=datum(cx,cz,a),quad=f.stonePanel
  f.stonePanel=(x,y,z,w,h,col)=>{
   const nx=Math.ceil(w/1.48),ny=Math.ceil(h/1.372)
   for(let j=0;j<nx;j++)for(let k=0;k<ny;k++)
    quad(x+w*((j+.5)/nx-.5),y+h*((k+.5)/ny-.5),z,w/nx,h/ny,col)
  }
  return f
 }
 const X=61,F=-84,B=-100,H=15.92,axis=face(X,F),roof=[],S=[-1,1],r=seeded4(417868)
 const shell=0xe6e7e3,upper=0xf8faf8,edge=0xcdcfcc,shade=0xa8acab,liner=0x696f76,glass=0x242c39,frame=0x424d58
 const cornice=0xc7cace,footing=0x949696
 const b=(x,y,z,w,h,d,c,a=0,rx=0,rz=0)=>box(X+x,y,z,w,h,d,c,a,rx,rz)
 flush()
 // The outer ends stay inside the two existing campus footpaths. Splayed
 // side courts suggest the long east and west elevations in the reference.
 wall(X,-92,29.64,16)
 b(0,H/2,-92,29.32,H,15.7,0xb7bdbe)
 flush()
 function windowBay(A,u,y,w,h,f,kind=0){
  const {band,pane}=A,t=.028
  const curtain=r(),id=curtain<.43?12+Math.floor(4*r()):Math.floor(r()*11)
  const light=r()>.29?f:-1
  const cols=kind===2?1:w>1.67?3:2
  band(u,y,t,w+.062,h+.067,.084,glass)
  pane(u,y,t+.054,w-.049,h-.047,id,light,kind===2?0x9997b0:(curtain>.7?0xbac1d4:0x9e9cbb))
  for(let s of S){
   band(u+s*(w*.5+.042),y,.083,.057,h+.15,.15,s<0?edge:shade)
   band(u+s*(w*.5-.019),y,.105,.038,h+.03,.059,frame)
  }
  band(u,y+h*.5+.036,.096,w+.155,.072,.205,shade)
  band(u,y+h*.5-.055,.113,w-.036,.097,.064,0x292d38)
  band(u,y-h*.5-.043,.094,w+.161,.084,.223,edge)
  band(u,y-h*.5+.011,.104,w+.02,.029,.059,liner)
  if(kind!==2){
   band(u,y+h*.5-.271,.122,w,.03,.038,frame)
   for(let j=1;j<cols;j++)band(u+(j/cols-.5)*w,y,.123,.039,h-.024,.045,frame)
   if(w>1.74)for(let s of S)band(u+s*(w*.45),y-.18,.127,.017,h-.37,.032,0x77808c)
  }
 }
 // Square-cut limestone and the continuous ventilated parapet panels.
 function screen(A,width,offset,count){
  const {band}=A
  band(0,H-.091,offset,width+.034,.174,.135,edge)
  band(0,H+.393,offset-.057,width+.034,.286,.289,0xd5d8d7)
  band(0,H+.559,offset-.062,width+.115,.055,.314,cornice)
  for(let k=0;k<=count;k++)band((k/count-.5)*(width-.229),H+.145,offset-.054,.22,.281,.255,0xe0e1dc)
 }
 for(let side of S){
  const west=side<0
  const length=1.16,thickness=west?.922:1.054,outerX=14.82*side,innerX=outerX-side*thickness
  const start=(west?4.505:4.39),end=Math.abs(innerX)
  const mid=(start+end)*.5*side,span=end-start
  const front=face(X+mid,F)
  const {stonePanel,band}=front
  stonePanel(0,H/2,.013,span+.033,H,shell)
  band(0,.339,.047,span,.678,.12,footing)
  band(0,.722,.058,span,.087,.134,edge)
  const intervals=[0,.275,.55,.825,1]
  for(let i=0;i<4;i++){
   const u=side*span*(-.5+(intervals[i]+intervals[i+1])/2),w=span*(intervals[i+1]-intervals[i])*(i===3?.68:.727)
   for(let f=0;f<6;f++)windowBay(front,u,1.673+2.624*f,w,1.306,f)
   if(i<3){
    const v=side*span*(intervals[i+1]-.5)
    band(v,H*.5,.103,.165,H,.222,0xc2c5c0)
    stonePanel(v,H*.5,.223,.165,H,upper)
   }
  }
  band(-side*span*.5,H*.5,.137,.331,H,.267,upper)
  screen(front,span+.059,.034,6)
  const centreX=side*(14.82-thickness*.5),centreZ=F+length*.5
  b(centreX,H*.5,centreZ,thickness-.29,H,length-.25,0xc6c9c7)
  wall(X+centreX,centreZ,thickness,length)
  const inward=face(X+innerX,centreZ,-side*pi*.5)
  inward.stonePanel(0,H*.5,.014,length,H,shell)
  inward.band(0,.36,.05,length,.724,.111,footing)
  const n=1
  for(let j=0;j<n;j++){
   let x=((j+.5)/n-.5)*length
   for(let f=0;f<6;f++)windowBay(inward,x,1.669+f*2.624,length/n*.725,1.302,f)
  }
  screen(inward,length,.032,n)
  const returnFront=face(X+centreX,F+length)
  returnFront.stonePanel(0,H*.5,.011,thickness,H,shell)
  returnFront.band(0,.354,.069,thickness,.72,.157,footing)
  for(let f=0;f<6;f++)windowBay(returnFront,0,1.669+f*2.624,thickness*.512,1.333,f)
  screen(returnFront,thickness,-.036,1)
  const lateral=face(X+outerX,(B+F+length)/2,side*pi/2)
  const run=F+length-B
  lateral.stonePanel(0,H/2,.017,run,H,shell)
  lateral.band(0,.34,.053,run,.674,.159,footing)
  for(let j=0;j<7;j++){
   const u=run*((j+.5)/7-.5)
   for(let f=0;f<6;f++)windowBay(lateral,u,1.674+f*2.624,1.93,1.308,f)
  }
  screen(lateral,run,-.055,8)
  for(let x of [outerX,innerX]){
   cyl(X+x-side*.092,H*.5,F+length+.135,.051,.051,H,0xa1a6a4,8)
   for(let f=0;f<7;f++)b(x-side*.092,.313+f*2.433,F+length+.138,.143,.059,.133,liner)
  }
  b(centreX,H-.021,centreZ,thickness,.123,length,edge)
  roof.push([X+centreX,H+.042,centreZ,thickness,length])
 }
 const back=face(X,B,pi)
 back.stonePanel(0,H*.5,.017,29.64,H,shell)
 back.band(0,.349,.029,29.64,.69,.159,footing)
 for(let f=0;f<6;f++)for(let j=-5;j<=5;j++)windowBay(back,j*2.644,1.67+f*2.624,1.902,1.307,f)
 screen(back,29.64,-.076,12)
 b(0,H-.026,-92,29.64,.101,16,shade)
 roof.push([X,H+.025,-92,29.64,16])
 // Four slender slit windows in two projecting stair piers. Each dark strip
 // alternates clear glass and cool metal infill separated by a transom.
 const lobbyZ=-82.552,lobby=face(X,lobbyZ),pierZ=-82.118
 b(0,8.58,-83.575,8.928,17.16,1.701,0xbec4c4)
 lobby.stonePanel(0,8.58,.012,8.932,17.16,0xe9e9e6)
 wall(X,-83.25,8.923,1.543)
 for(let s of S){
  const x=s*3.283,pier=face(X+x,pierZ)
  b(x,8.732,-83.417,2.226,17.466,2.325,0xc4c7c4)
  wall(x+X,-82.432,2.227,.628)
  pier.stonePanel(0,8.733,.023,2.227,17.466,upper)
  pier.band(0,.301,.083,2.25,.602,.149,0xa3a5a2)
  for(let k of S){
   const u=k*.489
   pier.band(u,8.64,.071,.37,15.953,.104,0x39434d)
   for(let f=0;f<6;f++){
    const y=1.73+2.651*f
    pier.pane(u,y,.143,.314,1.205,12+f%4,f%2===0?f:-1,0x807b95)
    if(f<5)pier.band(u,y+1.37,.136,.309,1.367,.042,0xadb4bc)
    for(let v of [-.617,.418,.641])pier.band(u,y+v,.164,.327,.043,.052,v===.418?frame:liner)
   }
   for(let e of S)pier.band(u+e*.197,8.637,.115,.05,15.978,.227,edge)
  }
  pier.band(0,17.473,.039,2.314,.092,.272,upper)
  for(let z of [-83.925,-82.609]){
   b(s*4.455,8.638,z,.125,17.279,.224,upper)
  }
 }
 for(let j=-1;j<=1;j++){
  for(let f=1;f<6;f++)windowBay(lobby,j*1.378,1.593+f*2.526,1.005,1.244,f)
 }
 for(let u of [-.69,.69])lobby.band(u,10.22,.083,.142,8.032,.186,upper)
 // The spreading top is a sequence of curved metal rings and rails, set well
 // above the wall, with daylight visible through both end slots.
 const span=4.76,base=17.147
 const point=(s,t,lift)=>vec(X+s*span*t,base+lift+1.316*t*t,-82.177-.354*t*t)
 function spar(a,d,h,w,c){
   const v=d.clone().sub(a),len=v.length(),u=v.clone().normalize()
   const tmp=Math.abs(u.y)>.99?vec(0,0,1):vec(0,1,0)
   const normal=vec().crossVectors(u,tmp).normalize(),vertical=vec().crossVectors(normal,u)
   const e=new T.Euler().setFromRotationMatrix(new T.Matrix4().makeBasis(u,vertical,normal),'YXZ')
   const v0=a.clone().lerp(d,.5)
   box(v0.x,v0.y,v0.z,len+.014,h,w,c,e.y,e.x,e.z)
 }
 for(let s of S){
  for(let t=0;t<16;t++){
   let u=t/16,v=(t+1)/16
   for(let [lift,h,d,col] of [[.072,.255,.195,edge],[.847,.324,.218,shell],[1.029,.052,.245,0xf9faf4]])
     spar(point(s,u,lift),point(s,v,lift),h,d,col)
  }
  for(let q of [.052,.421,.764,.953]){
   const a=point(s,q,.104),d=point(s,q+.037,.829)
   spar(a,d,.181,.17,edge)
  }
  let corner=point(s,.986,.582)
  // Open lattice returns, seen as four parallel ribbons on the west side.
  for(let j=0;j<5;j++){
   let top=corner.y+.26-j*.394
   b(s*(span*.982),top,-84.021,.132,.168,2.894,edge)
  }
  b(s*(span*.982),corner.y-.49,-85.453,.154,1.89,.158,edge)
  b(s*4.34,17.308,-82.386,.171,1.413,.144,edge)
 }
 // Raised metallic motif and finial over the library-height windows.
 for(let k=-2;k<=2;k++){
  const y=16.37+k*.266
  lobby.band(0,y,.36,2.134-Math.abs(k)*.147,.066,.267,0x989e9f)
  lobby.band(0,y+.046,.386,2.134-Math.abs(k)*.147,.032,.257,upper)
 }
 for(let s of [-1,0,1]){
  const h=s===0?5.078:2.605
  cyl(X+s*.32,15.639+h/2,-81.886,.026,.046,h,0xa5a7aa,10)
  cyl(X+s*.32,16.252,-81.89,.071,.071,1.331,0x90999b,10)
  cyl(X+s*.32,15.613+h,-81.886,.061,.061,.074,0xe8e9e4,8)
 }
 // Shallow white canopy with a three-character dark calligraphic inscription.
 entrance4(X,lobbyZ,.195,4.063,0xb4b8b9,0xe9edee)
 lobby.band(0,3.643,.075,4.105,1.525,.104,glass)
 for(let i=-2;i<=2;i++){
   lobby.pane(i*.793,3.591,.15,.763,1.304,i+13,0,0x9baab7)
   lobby.band(i*.793+.396,3.604,.192,.046,1.4,.067,liner)
 }
 lobby.band(0,4.294,.16,4.146,.154,.161,edge)
 b(0,5.482,-81.035,5.964,.249,3.002,0xbbbeb9)
 b(0,5.866,-80.144,5.994,.793,1.061,0xf1f1eb)
 b(0,5.958,-79.638,5.998,.843,.128,0xf6f7f3)
 b(0,6.413,-79.656,6.01,.055,.229,0xd8dadb)
 b(0,6.501,-81.048,6.062,.147,3.094,upper)
 b(0,5.467,-79.574,6.026,.069,.11,edge)
 for(let s of S){
  let xx=s*2.394
  wall(X+xx,-80.316,.472,.488)
  // The granite columns now start on the raised landing.
  b(xx,5.186,-80.312,.577,.351,.608,edge)
  b(s*2.315,5.923,-79.56,.017,.78,.034,0xd1d4d1)
  b(s*1.069,5.329,-80.653,.55,.058,.317,0xf6efe0)
 }
 for(let i=-4;i<=4;i++)b(i*.664,5.35,-81.024,.013,.016,2.635,shade)
 zhiyuanType42(X,5.958,-79.574,1.85,.552)
 roof.push([X,6.574,-81.048,6.062,3.094],[X,17.193,-83.31,8.962,1.592])
 // Keep fine sills out of the campus-scale depth map. They have their
 // own dark reveals and small fillets, without finger-like shadow aliasing.
 flush(undefined,false)
 finish('致远楼')
 const facing=campus.getObjectByName('致远楼 · 石材饰面')
 const glazed=campus.getObjectByName('致远楼 · 天光玻璃')
 if(facing){
  facing.receiveShadow=false
  const mat=facing.material.clone()
  mat.emissive.set(0x08090a)
  mat.onBeforeCompile=function(shader){
   shader.vertexShader='varying vec3 wallP42;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nwallP42=position;')
   shader.fragmentShader='varying vec3 wallP42;\n'+shader.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
   float xv=abs(wallP42.x-61.);
   float f=.965+.045*smoothstep(.8,9.,wallP42.y);
   f*=1.-.192*exp(-abs(xv-4.41)*2.25);
   if(xv<2.282&&wallP42.z>-82.7)f*=.72+.28*smoothstep(5.43,6.47,wallP42.y);
   diffuseColor.rgb*=f;`)
  }
  facing.material=mat
 }
 if(glazed){
  const old=glazed.material.onBeforeCompile
  const gl=glazed.material.clone()
  gl.onBeforeCompile=function(shader){
   if(old)old(shader)
   shader.fragmentShader=shader.fragmentShader.replace('#include <fog_fragment>',`
    float luminance=dot(gl_FragColor.rgb,vec3(.257,.679,.064));
    gl_FragColor.rgb=mix(gl_FragColor.rgb,vec3(luminance)*vec3(1.00,1.01,1.08),.67)*.84;
    #include <fog_fragment>`)
  }
  glazed.material=gl
 }
 secondarySnow4(roof)
 // courtyard replanted against the surveyed path in site5
 function garden(){
  // Low grass, clover and clipped topiary in the open courts. Instancing
  // material is shared for close and distant sprays. Use a deterministic
  // stream here to avoid perturbing seasonal tree placement elsewhere.
  const foliage=surface(1024,512,(g,W,H)=>{
   function leaf(x,y,angle,w,h,k){
    g.save();g.translate(x,y);g.rotate(angle)
    g.beginPath();g.moveTo(-w*.5,0)
    g.bezierCurveTo(-w*.25,-h*.6,w*.32,-h*.56,w*.53,0)
    g.bezierCurveTo(w*.26,h*.68,-w*.31,h*.47,-w*.5,0)
    g.fillStyle='rgb('+k+','+k+','+Math.round(k*.95)+')';g.fill()
    g.fillStyle='rgba(34,40,28,.22)'
    g.beginPath();g.moveTo(-w*.46,0);g.lineTo(w*.52,0);g.bezierCurveTo(w*.26,h*.58,-w*.31,h*.42,-w*.46,0);g.fill()
    g.strokeStyle='#faf8ddaa';g.lineWidth=1.09;g.beginPath();g.moveTo(-w*.46,0);g.lineTo(w*.48,0);g.stroke()
    g.restore()
   }
   // radial sprays of leaves
   g.save();g.beginPath();g.rect(1,1,510,510);g.clip()
   for(let j=0;j<76;j++){
    let a=j*2.39996,rho=197*Math.sqrt(r()),x=256+cos(a)*rho,y=255+sin(a)*rho
    g.strokeStyle='#6b6859';g.lineWidth=2.3
    g.beginPath();g.moveTo(256,442);g.quadraticCurveTo(x+20-r()*40,(447+y)*.5,x,y);g.stroke()
    for(let k=0;k<8;k++){
     let phi=r()*tau,dist=r()*41
     leaf(x+dist*cos(phi),y+dist*sin(phi),phi,24+34*r(),15+r()*13,Math.round(143+111*r()))
    }
   }
   g.restore()
   // grass blades in the front bed
   g.save();g.translate(512,0);g.beginPath();g.rect(2,2,508,508);g.clip()
   for(let i=0;i<68;i++){
    let x=50+410*r(),y=17+276*r(),dx=140*(r()-.5)
    const t=Math.round(r()*80+165)
    g.fillStyle=gradient(g,0,y,0,507,'rgb('+[t,t,t]+')','#bebeba','#454948')
    let w=4+r()*14
    g.beginPath();g.moveTo(x,509);g.quadraticCurveTo(x+w,224+y*.49,x+dx,y);g.quadraticCurveTo(x-w*1.7,224+y*.49,x-w,510);g.fill()
   }
   g.restore()
  })
  const pos=[],uv=[],nrm=[],colour=[]
  function spray(which,x,y,z,w,h,a,tilt,hue,brightness){
   const right=vec(cos(a),0,sin(a)),up=vec(sin(tilt)*sin(a),cos(tilt),-sin(tilt)*cos(a))
   const n=vec(-sin(a),1.4,cos(a)).normalize(),col=new T.Color(hue)
   for(let j of [0,1,2,0,2,3]){
    const side=j===1||j===2,high=j>=2
    const dx=side?.5*w:-.5*w,dy=high?h:0
    pos.push(x+right.x*dx+up.x*dy,y+up.y*dy,z+right.z*dx+up.z*dy)
    nrm.push(n.x,n.y,n.z)
    const cv=brightness*(high?1:.66)
    colour.push(col.r*cv,col.g*cv,col.b*cv)
    uv.push(which*.5+(side?.498:.002),high?.995:.005)
   }
  }
  const beds=[[56,-70.30,6.41,10.71],[68.27,-72.735,11.03,7.842],[55.34,-78.71,8.382,2.675],[68.33,-78.71,10.983,2.675]]
  for(let [x,z,w,d] of beds){
   box(x,.037,z,w,.068,d,0x6b9041)
   for(let s of S){
    box(x+s*w*.5,.043,z,.074,.079,d+.076,0xb0ad9e)
    box(x,.043,z+s*d*.5,w+.081,.079,.074,0xb0ad9e)
   }
  }
  // Timber slats and curved cast-iron side rails.
  for(let [x,z] of [[57.8,-72.67],[64.94,-77.18]]){
   for(let s of S){
    box(x+.755*s,.337,z,.089,.55,.492,0x3f4240)
    box(x+.755*s,.796,z-.231,.073,.725,.096,0x4e4b44,0,-.137)
    box(x+.772*s,.714,z,.111,.066,.665,0x765345)
   }
   for(let k=0;k<5;k++)box(x,.566,z-.281+k*.126,1.763,.067,.113,k%2?0x68462f:0x855f48)
   for(let k=0;k<3;k++)box(x,.839+k*.125,z-.296-k*.018,1.764,.114,.091,0x7e6048,0,-.137)
   wall(x,z,1.78,.659,.602);wall(x,z-.31,1.78,.108,1.18)
  }
  flush()
  const old=dest;dest=summer
  const pebble=new T.IcosahedronBufferGeometry(1,2)
  function shrub(x,z,rx,ry,rz){
   const y=ry+.348
   cyl(x,.785,z,.078,.105,1.56,0x5f513a,7)
   wall(x,z,.933*rx,1.07*rz)
   add(pebble,x,y,z,rx*.886,ry*.885,rz*.882,0x3d642c)
   let total=Math.round(177*rx*ry)
   for(let n=0;n<total;n++){
    let a=n*2.39996,v=2*r()-1,k=Math.sqrt(1-v*v),dx=cos(a)*k,dz=sin(a)*k
    spray(0,x+rx*.965*dx,y+ry*.961*v-.303,z+rz*.967*dz,.728+r()*.332,.689+r()*.299,a+pi*.5+(r()-.5)*1.57,.24*v+.11,
      [0x7b9b44,0x668f41,0x50762b,0x769540,0x668430,0x598239][n%6],1.033+.343*v+.25*r())
   }
  }
  const bushes=[[55.76,-73.75,1.816,1.793,1.63],[53.36,-71.45,1.355,1.267,1.158],[54.69,-78.662,1.225,1.211,1.195],[58.123,-78.643,.834,.811,.814],[65.483,-75.4,1.556,1.231,1.51],[68.67,-73.02,2.06,1.635,1.71],[69.04,-78.77,1.219,1.104,1.052],[63.83,-78.565,.947,.89,.879]]
  for(let b of bushes)shrub(...b)
  // A low juniper with spreading fronds behind the bench, clear of the door path.
  for(let [x,z] of [[58.62,-74.681],[65.01,-74.413]]){
   cyl(x,.91,z,.074,.1,1.7,0x4f4931,8)
   for(let j=0;j<85;j++){
    let a=j*2.398,len=.126+r()*1.018
    spray(0,x+len*cos(a),.285+r()*1.26,z+len*sin(a),.663+r()*.644,.951+r()*.977,a+pi*.5+(r()-.5)*1.32,.774*len,[0x446d38,0x548336,0x6c9b44][j%3],.886+r()*.321)
   }
  }
  for(let [x,z,w,d] of beds){
   for(let j=0;j<w*d*5.9;j++){
    let u=x+w*(r()-.5),v=z+d*(r()-.5)
    spray(1,u,.064,v,.395+r()*.426,.216+r()*.194,tau*r(),.41*r()-.2,[0x7ec639,0x6cac32,0x9cdf56,0x84cb49][j%4],.84+r()*.426)
   }
  }
  for(let k=0;k<174;k++){
   const x=56.553+r()*2.638,z=-66.25-r()*2.941
   spray(1,x,.061,z,.192+r()*.246,.196+r()*.169,r()*.46-.22,.37*r()-.185,[0x96c630,0x94dc41,0x79bb37][k%3],.978+r()*.227)
  }
  // Low creeping leaves below the large white clover. Rounded
  // leaflets are lit progressively from stem to tip.
  const herbPos=[],herbCol=[]
  const perimeter=[[0,0],[.22,.25],[.57,.349],[.83,.303],[1,.172],[.937,0],[1,-.172],[.83,-.303],[.57,-.349],[.22,-.25],[0,0]]
  for(let n=0;n<495;n++){
   let x=56.67+r()*2.26,z=-66.29-r()*1.48,y=.162+r()*.166
   for(let j=0;j<3;j++){
    let a=2.094*j+z*23+n,L=.031+.054*r(),dx=L*cos(a),dz=L*sin(a),lift=L*(.26+r()*.71)
    const tint=new T.Color([0x69a72b,0x98c331,0x78bc34,0x5fac2f,0x8dcb2c][n%5])
    for(let q=0;q<10;q++)for(let [u,v] of [[.51,0],perimeter[q],perimeter[q+1]]){
     const b=.623+.46*u-.23*v+.124*r()
     herbPos.push(x+dx*u-dz*v,y+lift*(u+Math.abs(v)*.485),z+dz*u+dx*v)
     herbCol.push(tint.r*b,tint.g*b,tint.b*b)
    }
   }
  }
  let herb=new T.BufferGeometry()
  herb.addAttribute('position',new T.Float32BufferAttribute(herbPos,3))
  herb.addAttribute('color',new T.Float32BufferAttribute(herbCol,3))
  let herbMesh=new T.Mesh(herb,new T.MeshBasicMaterial({vertexColors:T.VertexColors,side:T.DoubleSide}))
  herbMesh.name='致远楼 · 三叶草';summer.add(herbMesh)
  flush(undefined,false)
  const geo=new T.BufferGeometry()
  for(let [k,v,n] of [['position',pos,3],['normal',nrm,3],['uv',uv,2],['color',colour,3]])geo.addAttribute(k,new T.Float32BufferAttribute(v,n))
  const mat=new T.MeshLambertMaterial({map:foliage,vertexColors:T.VertexColors,side:T.DoubleSide,alphaTest:.39})
  mat.onBeforeCompile=function(s){
   s.vertexShader=s.vertexShader.replace('#include <lights_lambert_vertex>','#include <lights_lambert_vertex>\n#ifdef DOUBLE_SIDED\nvLightBack=vLightFront;\n#endif')
  }
  const bush=new T.Mesh(geo,mat);bush.name='致远楼 · 修剪灌木与草坪';summer.add(bush)
  function clover(x,z,h,radius){
   const large=radius>.061
   const c=[0x8bc141,0x61972a,0x7aa42d,0x699c36][Math.floor(r()*4)]
   cyl(x,.067+h*.5,z,.0034,.0054,h,0x6a9322,5)
   for(let k=0;k<3;k++){
    let a=tau*k/3+z
    add(balls[large?1:0],x+.057*cos(a),.065+h*.56,z+.057*sin(a),.051,.009,.059,c,pi*.5-a,.457)
   }
   for(let k=0;k<(large?51:8);k++){
    let a=k*2.39996,h1=large?1-2*(k+.5)/51:r()-.4,v=Math.sqrt(1-h1*h1)
    const w=large?.285:.565
    add(balls[large?1:0],x+v*cos(a)*radius*.8,.073+h+radius*h1*.8,z+v*sin(a)*radius*.8,radius*w,radius*w*1.24,radius*w,h1<-.24?0xdfdfac:k%3===0?0xfffbdf:0xfbf8ec,a)
   }
  }
  for(let n=0;n<48;n++)clover(55.183+r()*3.901,-67.9-r()*3.5,.24+r()*.178,.023+r()*.017)
  clover(58.511,-67.221,.615,.091)
  clover(57.298,-66.775,.571,.012)
  clover(57.982,-67.573,.384,.028)
  flush(undefined,false);dest=winter
  for(let [x,z,w,d] of beds)box(x,.083,z,w,.046,d,0xf2f7fb)
  for(let [x,z,rx,ry,rz] of bushes){
   cyl(x,.79,z,.081,.103,1.58,0x503f2c,8)
   add(pebble,x,ry+.347,z,rx,ry,rz,0x344e41)
   add(pebble,x,ry*1.363+.41,z,rx*.957,ry*.757,rz*.958,0xe2ecf4)
  }
  flush();dest=old
 }
}

;
'use strict'
// 孔子像 · points in metres relative to the pedestal centre. The two sleeves,
// crossed hands, face, beard and stone ornaments are sculpted on all sides.
function teacherStone42(X,Z){
 flush()
 const base=0xe3e3e1,light=0xeeeeeb,mid=0xc9c4ba,dark=0xaca79e,cut=0x77746d
 const root=new T.Group();root.name='孔子像 · 拱手问礼';root.position.set(X,0,Z);dest.add(root)
 let seed=51427
 const rand=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296)
 const V=(...p)=>new T.Vector3(...p)
 const exp=Math.exp,sq=x=>x*x,S=Math.sin,C=Math.cos
 const stone=new T.MeshLambertMaterial({vertexColors:T.VertexColors,emissive:0x081017})
 // Fine mineral flecks fixed in statue space. Diffuse stone keeps its detail
 // under oblique light, without small features flickering in the campus shadow map.
 stone.onBeforeCompile=s=>{
  s.vertexShader='varying vec3 stoneP;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nstoneP=position;')
  s.fragmentShader='varying vec3 stoneP;\n'+s.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
    vec3 chips=fract(floor(stoneP*432.)*vec3(.3113,.2519,.1438));
    chips+=dot(chips,chips.yzx+31.32);
    float vein=sin(19.2*stoneP.y+3.5*sin(stoneP.x*6.1+stoneP.z*4.)+1.24*sin(9.5*stoneP.z+stoneP.y*7.));
    vec3 ivory=mix(vec3(.951,.955,.941),vec3(1.,.99,.972),smoothstep(-.99,-.71,vein));
    diffuseColor.rgb*=ivory*(.93+.049*fract((chips.x+chips.y)*chips.z));`)
 }
 let pos=[],colors=[],uv=[],faces=[],tint=new T.Color()
 function grid(n,m,fn,c=base,closed=false,flip=false){
  const scale=n>42?.78:n>14?.67:n>9?.65:.72
  n=Math.max(4,Math.round(n*scale));m=Math.max(2,Math.round(m*(m>20?.68:.63)))
  const start=pos.length/3,k=closed?n:n+1;tint.set(c)
  for(let j=0;j<=m;j++)for(let i=0;i<k;i++){
   const u=i/n,v=j/m,[x,y,z,l=1,a=u,b=v]=fn(u,v)
   pos.push(x,y,z);uv.push(a,b);colors.push(tint.r*l,tint.g*l,tint.b*l)
   if(j&&i<n){
    let p=start+(j-1)*k+i,q=start+(j-1)*k+(i+1)%k
    if(flip)faces.push(p,p+k,q,q,p+k,q+k)
    else faces.push(p,q,p+k,q,q+k,p+k)
   }
  }
 }
 function commit(name,mat=stone,shade=true){
  let g=new T.BufferGeometry()
  for(let [id,data,n] of [['position',pos,3],['uv',uv,2],['color',colors,3]])g.addAttribute(id,new T.Float32BufferAttribute(data,n))
  g.setIndex(faces);g.computeVertexNormals();let mesh=new T.Mesh(g,mat)
  mesh.name=name;mesh.castShadow=shade;mesh.receiveShadow=false;root.add(mesh)
  pos=[];colors=[];uv=[];faces=[]
 }
 // Uniform Catmull-Rom per control ring preserves the location of sharp bends.
 function spline(rows,t){
  let f=Math.max(0,Math.min(1,t))*(rows.length-1),i=Math.min(Math.floor(f),rows.length-2),v=f-i
  let a=rows[Math.max(0,i-1)],b=rows[i],c=rows[i+1],d=rows[Math.min(rows.length-1,i+2)]
  return b.map((x,k)=>x+.5*v*(c[k]-a[k]+v*(2*a[k]-5*x+4*c[k]-d[k]+v*(3*(x-c[k])+d[k]-a[k]))))
 }
 function oval(x,y,z,rx,ry,rz,col=base,tilt=0,n=16,m=9,rot=0){
  const a=C(tilt),b=S(tilt),q=C(rot),f=S(rot)
  grid(n,m,(u,v)=>{
   let k=S(pi*v),p=k*S(tau*u)*rx,h=-ry*C(pi*v),d=k*C(tau*u)*rz
   return [x+p*a-h*b,y+(h*a+p*b)*q-d*f,z+d*q+(h*a+p*b)*f,.88+.12*v]
  },col,true)
 }
 function sweep(path,width,col=base,n=7,m=0){
  path=path.map(([x,y,z,w=1])=>[x,y,z,w]);const steps=m||((path.length-1)*3)
  let left,up
  grid(n,steps,(u,v)=>{
   const p=spline(path,v)
   if(!u){
    let dir=V(...spline(path,v+.0001)).sub(V(...spline(path,v-.0001))).normalize()
    left=(left||V(0,0,1))
    if(Math.abs(left.dot(dir))>.92)left=V(1,0,0)
    up=V().crossVectors(dir,left).normalize();left=V().crossVectors(up,dir).normalize()
   }
   let w=width*(p[3]??1)
   return V(...p).addScaledVector(left,C(u*tau)*w).addScaledVector(up,S(u*tau)*w).toArray()
  },col,true)
 }
 // Each ring contains height, centre, radii, flute amplitude and patina.
 function loft(rows,col,n=38,folds=0,m=0){
  grid(n,m||(rows.length-1)*3,(u,v)=>{
   const [y,x,z,a,b,depth=0,l=1]=spline(rows,v)
   let t=tau*u,pleat=C(t*folds+1.12*v)+.28*S(t*(folds-1)-.23*v)
   return [x+(a+depth*pleat)*S(t),y,z+(b+depth*pleat)*C(t),l*(1+depth*4*pleat)]
  },col,true)
 }
 // Robe silhouette, belt and folded hanging sleeves.
 loft([[1.23,0,0,.63,.421,.014,.79],[1.275,0,0,.719,.494,.019,.88],[1.422,0,0,.655,.453,.018,1],
 [1.988,0,0,.586,.384,.022,.92],[2.4,0,0,.54,.343,.021,.81],[2.98,0,0,.461,.347,.016,.84],
 [3.37,0,0,.432,.337,.008,.90],[3.68,0,0,.492,.323,.012,.98],[3.983,0,0,.531,.285,.011,1],
 [4.095,0,0,.439,.241,.012,1],[4.158,0,0,.224,.193,.005,.89],[4.246,0,0,.157,.14,0,.84]],base,64,18)
 loft([[3.247,0,0,.444,.359],[3.262,0,0,.463,.369],[3.448,0,0,.455,.353],[3.47,0,0,.454,.342]],base)
 for(let s of [-1,1]){
  oval(s*.39,1.344,.384,.19,.125,.232,mid,0,20,9)
  oval(s*.398,1.396,.47,.181,.134,.18,light)
  for(let j=-2;j<=2;j++)sweep([[s*.401+j*.064,1.355,.645-.015*j*j],[s*.401+j*.058,1.46,.618-.012*j*j],[s*.394+j*.053,1.517,.533-.012*j*j]],.010,j===0?base:mid,5,4)
  loft([[2.094,.437*s,.341,.023,.03,0,.73],[2.144,.443*s,.297,.178,.166,.002,.92],[2.251,.461*s,.23,.223,.275,.004,1],
  [2.489,.458*s,.185,.218,.354,.009,.98],[2.865,.409*s,.19,.183,.415,.011,.95],[3.203,.45*s,.19,.183,.444,.013,.96],
  [3.477,.471*s,.222,.229,.437,.014,1],[3.65,.44*s,.222,.253,.441,.012,1],[3.816,.41*s,.178,.22,.398,.012,1],
  [4.03,.396*s,.04,.145,.231,.004,1],[4.103,.357*s,.019,.085,.144,0,.98],[4.11,.335*s,.015,.01,.05,0,.94]],base,52,8)
  // Sleeve linings. The turned-back inner cuff curves continuously to the
  // elbow and is thick enough to read in profile.
  const path=[[2.174,.388,.461,.031,.055],[2.244,.414,.518,.156,.132],[2.423,.419,.575,.174,.142],
  [2.659,.347,.586,.152,.135],[2.954,.299,.582,.119,.142],[3.327,.306,.565,.124,.143],
  [3.657,.339,.546,.16,.168],[3.812,.315,.578,.158,.177],[3.901,.277,.606,.109,.137],[3.937,.251,.633,.042,.071]]
  loft(path.map(([y,x,z,a,b])=>[y,x*s,z,a,b]),light,32,0,25)
  const rim=[[s*.144,3.845,.741],[s*.179,3.661,.728],[s*.193,3.262,.663],[s*.194,2.945,.658],[s*.213,2.734,.662],[s*.268,2.472,.646],[s*.281,2.316,.568],[s*.352,2.177,.523],[s*.563,2.192,.485]]
  sweep(rim,.023,mid,7,29)
  sweep([[s*.232,4.082,.101],[s*.345,4.067,.163],[s*.456,4.022,.295],[s*.485,3.931,.364],[s*.583,3.8,.417]],.03,light,7,13)
  sweep([[s*.687,3.56,.346,.15],[s*.63,3.391,.436],[s*.561,3.187,.499],[s*.516,3.167,.538,.1]],.018,mid,6,13)
  sweep([[s*.504,3.028,.477,.06],[s*.52,2.978,.473],[s*.547,2.89,.442],[s*.576,2.763,.323,.1]],.016,mid,6)
  // Long lapels flanking the braided belt.
  sweep([[s*.128,4.186,.089],[s*.206,4.031,.215],[s*.185,3.809,.341],[s*.039,3.545,.35]],.049,light,8)
  sweep([[s*.405,1.51,.269],[s*.461,1.912,.308],[s*.417,2.081,.34],[s*.37,2.26,.365]],.049,light,7)
 }
 // Hair, crown, tucked ear lobes, upward-tilted face and the long beard.
 oval(0,4.22,0,.192,.23,.187,base)
 oval(0,4.426,-.075,.211,.251,.201,mid,0,25,16)
 oval(0,4.713,-.141,.125,.129,.123,mid)
 oval(0,4.724,-.147,.123,.035,.119,light)
 for(let k=-3;k<=3;k++)sweep([[.027*k,4.742,-.068],[.023*k,4.83-.004*k*k,-.13],[.022*k,4.757,-.219]],.012,base,5,6)
 // A displacement field sculpts the cheekbones, temples, eye sockets and brow
 // directly on the front of the head, avoiding seams between facial features.
 grid(72,51,(u,v)=>{
  let t=pi*(v-.5),a=tau*u,x=.219*S(a)*C(t),y=.269*S(t)
  let k=exp(-sq((Math.abs(x)-.093)/.055)-sq((y-.039)/.030))
  let cheek=exp(-sq((Math.abs(x)-.129)/.052)-sq((y+.035)/.036))
  let brow=exp(-sq((Math.abs(x)-.084)/.085)-sq((y-.083)/.029))
  let z=.206*C(a)*C(t)
  if(z>0)z+=.030*cheek-.030*k+.022*brow+.021*exp(-sq(x/.092)-sq((y+.084)/.04))
  return [x,4.431+y*.985+z*.157,.042+z*.985-y*.157,.96-(z>0?.24*k-.048*brow:0)]
 },light,true)
 for(let s of [-1,1]){
  oval(s*.212,4.391,.036,.042,.088,.055,base,-s*.16)
  oval(s*.226,4.395,.075,.024,.059,.022,dark)
  sweep([[s*.212,4.327,.089,.25],[s*.242,4.395,.09],[s*.227,4.457,.076],[s*.205,4.44,.067,.4]],.012,light,7)
  const pair=(a,r,col)=>sweep(a.map(([x,y,z,w=1])=>[s*x,y,z,w]),r,col,7)
  pair([[.019,4.538,.247,.3],[.062,4.558,.238,1.15],[.107,4.554,.21],[.146,4.532,.177],[.166,4.504,.144,.27]],.022,base)
  pair([[.028,4.514,.229,.3],[.069,4.531,.223],[.096,4.526,.204],[.138,4.505,.18,.15]],.009,dark)
  pair([[.045,4.489,.226,.25],[.081,4.504,.214],[.114,4.5,.2],[.139,4.491,.182,.14]],.009,cut)
  pair([[.039,4.479,.228,.14],[.077,4.485,.223],[.115,4.485,.21],[.141,4.478,.193,.1]],.012,light)
  pair([[.065,4.461,.236,.12],[.099,4.458,.227],[.135,4.452,.208,.1]],.005,dark)
  pair([[.071,4.398,.27,.18],[.098,4.374,.249],[.117,4.338,.219],[.128,4.304,.215,.24]],.007,dark)
  oval(s*.038,4.42,.263,.037,.024,.032,base)
  oval(s*.039,4.407,.284,.015,.007,.011,cut,0,10,6)
  for(let j=0;j<4;j++)pair([[.155,4.621-j*.025,.11,.1],[.191,4.589-j*.023,.071],[.203,4.536-j*.018,.006],[.194,4.482-j*.019,-.077,.34]],.008,mid)
 }
 for(let j=0;j<2;j++)sweep([[-.114,4.598+.026*j,.149-.027*j,.12],[-.065,4.594+.026*j,.186-.02*j],[0,4.591+.026*j,.203-.02*j],[.065,4.594+.026*j,.186-.02*j],[.114,4.598+.026*j,.149-.027*j,.1]],.0045,mid,5)
 oval(0,4.466,.247,.034,.089,.037,light,0,17,10,-.43)
 oval(0,4.428,.287,.038,.029,.036,light)
 loft([[3.525,0,.345,.014,.013,0,.7],[3.575,0,.381,.094,.053,.008,.82],[3.8,0,.409,.179,.106,.006,.85],
 [4.048,0,.346,.193,.159,.009,.92],[4.211,0,.249,.203,.134,.008,.96],[4.313,0,.174,.176,.138,.005,.95],
 [4.354,0,.158,.151,.116,.004,.93],[4.37,0,.157,.082,.116,0,.98]],base,64,17,25)
 for(let s of [-1,1]){
  sweep([[s*.004,4.388,.278,.37],[s*.061,4.384,.287],[s*.109,4.351,.276],[s*.146,4.283,.284,.93],[s*.161,4.158,.317,.28]],.027,light,9,16)
  sweep([[s*.177,4.419,.155,.15],[s*.189,4.325,.159,1.2],[s*.198,4.189,.193],[s*.181,4.033,.339],[s*.148,3.9,.435,.2]],.021,base,8,15)
  for(let j=0;j<4;j++)sweep([[s*(.031+.032*j),4.304,.31-.014*j,.32],[s*(.024+.038*j),4.197,.395-.019*j],[s*(.019+.036*j),4.075,.49-.021*j],[s*(.022+.033*j),3.936,.498-.011*j],[s*(.011+.024*j),3.693,.475-.012*j,.25]],.008,mid,5,14)
 }
 sweep([[-.09,4.363,.284,.1],[-.052,4.347,.302],[0,4.34,.312],[.052,4.347,.302],[.09,4.363,.284,.1]],.008,cut,6)
 oval(0,4.325,.305,.061,.018,.016,light)
 // The right fist is clasped in the open left hand; the fingers rest on the
 // opposite knuckles rather than meeting at four disconnected fingertips.
 oval(-.142,3.882,.657,.142,.085,.092,base,.75)
 oval(-.044,3.966,.652,.112,.112,.107,base)
 oval(.129,3.889,.701,.098,.156,.09,light,.78)
 oval(.039,3.969,.726,.115,.112,.075,light,.305)
 for(let j=0;j<4;j++){
  let y=4.037-j*.035,x=-.120+j*.017,z=.752+j*.011
  sweep([[.124,y-.106,z-.013,.45],[.064,y-.04,z+.029],[.014,y+.006,z+.034],[x*.59,y+.039,z+.023],[x,y+.054,z-.012,.72],[x-.003,y+.049,z-.021,.18]],.022,light,8,14)
  sweep([[-.086+j*.038,4.027,.594,.3],[-.061+j*.038,4.069,.652],[-.026+j*.036,4.1,.686],[.005+j*.036,4.076,.706,.27]],.025,base,7)
 }
 sweep([[.138,3.966,.664,.31],[.125,4.039,.653],[.104,4.073,.667],[.064,4.062,.696,.23]],.031,light,8)
 // Robe creases, hairline tooling and the tucked edge of the collar.
 for(let s of [-1,1]){
  for(let j=0;j<4;j++){
   const x=s*(.194+.062*j)
   sweep([[x*1.22,1.391,.472-.031*j,.11],[x*1.169,1.61,.423-.025*j,.53],[x*1.07,1.889,.389-.028*j,.78],[x,2.15,.353-.031*j,.18]],.016,j%2?mid:light,6,14)
  }
  sweep([[.096*s,4.164,.151,.16],[.192*s,4.095,.235],[.225*s,3.906,.312],[.143*s,3.718,.354,.63],[.04*s,3.559,.376,.08]],.016,mid,6,12)
 }
 commit('孔子 · 衣褶、拱手与须眉')
 // The bronze-age fret border and solar motif follow the curvature of the
 // gown. Each strip has a raised lip and its own recessed decorative field.
 function relief(label,w,h,draw){
  const c=document.createElement('canvas');c.width=w;c.height=h
  const g=c.getContext('2d');g.fillStyle='#e8e9e9';g.fillRect(0,0,w,h);draw(g,w,h)
  const tex=new T.CanvasTexture(fcStatic20(c));tex.anisotropy=4
  commit(label,new T.MeshLambertMaterial({map:tex,vertexColors:T.VertexColors,emissive:0x0d0c0b}),false)
 }
 function fret(g,z){
  g.strokeStyle='#a7a7a3';g.lineWidth=z*.107;g.beginPath()
  for(let j=0;j<18;j++){
   let y=j*z;g.moveTo(.2*z,y);g.lineTo(.2*z,y+.78*z);g.lineTo(.79*z,y+.78*z);g.lineTo(.79*z,y+.25*z)
   g.lineTo(.447*z,y+.25*z);g.lineTo(.447*z,y+.55*z);g.moveTo(.05*z,y);g.lineTo(.974*z,y)
  }
  g.stroke()
 }
 for(let s of [-1,1])grid(12,59,(u,v)=>{
  const [x,y,z,w]=spline([[.526,2.203,.60,.068],[.459,2.284,.727,.111],[.414,2.467,.733,.109],
  [.299,2.71,.731,.104],[.253,2.976,.735,.094],[.245,3.295,.717,.081],[.243,3.625,.744,.077],[.257,3.827,.774,.066]],v)
  let f=(u-.5)*w
  return [x*s+f,y,z-.011*sq(f/w*2)+.005*C(u*4*pi),.96+.04*S(u*6*pi)]
 })
 relief('云雷纹 · 袖缘',128,2048,(g,w,h)=>{
  g.fillStyle='#d2d2cf';g.fillRect(0,0,w,h)
  g.fillStyle='#9e988e';for(let x of [1,w-8])g.fillRect(x,0,7,h)
  g.fillStyle='#f9f5ec';for(let x of [9,w-13])g.fillRect(x,0,4,h)
  fret(g,w)
 })
 grid(14,45,(u,v)=>{
  const [y,w,z]=spline([[1.596,.173,.553],[1.635,.236,.546],[1.925,.229,.475],[2.366,.218,.424],[2.891,.174,.402],[3.296,.181,.388]],v)
  return [w*(u*2-1),y+.027*sq(u*2-1),z-.029*sq(u*2-1)+.013*S(v*pi),.94+.047*S(pi*u)]
 },light)
 relief('礼服 · 蔽膝纹样',512,2048,(g,w,h)=>{
  g.strokeStyle='#b6afa4';g.lineWidth=19
  for(let x of [9,503]){g.beginPath();g.moveTo(x,0);g.lineTo(x,h);g.stroke()}
  for(let y of [51,122,183])g.fillRect(0,y,w,8)
  for(let s of [-1,1]){
   g.save();g.translate(256,539);g.scale(s,1);g.strokeStyle='#aba499';g.lineWidth=16
   for(let j=0;j<3;j++){
    g.beginPath();g.moveTo(12,-305+j*22);g.quadraticCurveTo(35,-179+j*36,144,17+j*12);g.lineTo(199,75+j*14);g.stroke()
   }
   g.beginPath();g.moveTo(16,9);g.lineTo(107,125);g.lineTo(201,23);g.lineTo(115,-98);g.lineTo(58,-13);g.lineTo(102,52);g.lineTo(137,18);g.stroke()
   g.lineWidth=35;g.strokeStyle='#8e877d';g.beginPath();g.moveTo(127,222);g.lineTo(51,222);g.lineTo(51,302);g.lineTo(125,302);g.lineTo(125,405);g.lineTo(43,405);g.stroke()
   g.restore()
  }
  g.save();g.translate(256,1200);g.fillStyle='#978e84';g.beginPath();g.arc(0,0,101,0,tau);g.fill()
  for(let j=0;j<12;j++){
   g.beginPath();g.moveTo(-22,-89);g.bezierCurveTo(-69,-138,1,-142,-42,-201);g.bezierCurveTo(21,-192,-4,-131,18,-97);g.fill()
   g.rotate(tau/12)
  }
  g.restore()
  for(let k=0;k<3;k++){g.beginPath();g.moveTo(0,1381+k*43);g.lineTo(256,1520+k*43);g.lineTo(512,1381+k*43);g.stroke()}
  g.lineWidth=13
  for(let k=0;k<=5;k++)for(let i=0;i<4;i++)for(let j=0;j<4;j++){
   g.beginPath();g.arc(i*167+(k%2)*82,1734+k*72,22*j+12,pi,tau);g.stroke()
  }
 })
 grid(18,3,(u,v)=>[(u-.5)*.54,3.422-.129*(1-v),.391-.054*sq(2*u-1),.94])
 relief('腰封',512,128,(g,w,h)=>{g.translate(512,0);g.rotate(pi/2);fret(g,128)})
 // Two approach steps, a granite block and the chamfered stone cap.
 function slab(x,y,z,w,h,d,c){box(X+x,y,Z+z,w,h,d,c)}
 for(let [y,w,d,depth,count] of [[.112,3.64,2.84,.156,6],[.269,3.34,2.48,.162,5]]){
  for(let i=0;i<count;i++)slab((i+.5-count/2)*w/count,y,.18,w/count-.006,depth,d,i%2?0xbbb9b4:0xc2c0ba)
  wall(X,Z+.18,w,d,y+depth/2)
 }
 slab(0,.684,0,1.92,.665,1.55,0xbcaea5)
 slab(0,.711,.781,1.46,.526,.026,0xa39994)
 slab(0,1.017,0,1.807,.031,1.502,0x857d74)
 slab(0,1.116,0,1.851,.181,1.506,0xc7bbb4)
 slab(0,1.215,0,1.816,.051,1.473,0xd3cac3)
 sign(X,.918,Z+.802,.68,.116,'孔　子','#f4d790',null)
 wall(X,Z,1.96,1.64).court=true
 wall(X,Z+1.074,2.369,.473,1.016)
 const pedestal=flush()
 pedestal.receiveShadow=false
 pedestal.name='孔子像 · 石台与铭牌'
 // Tied bouquets. Pleated paper cones, scalloped edges and individual blooms.
 const paper=[0xf9904f,0xbcd875,0xffc8b5,0xf4b2a1,0x9dd9f5,0x74bdaa,0xd8dfb7]
 for(let j=0;j<7;j++){
  const x=(j-3)*.337,z=1.017+.063*rand(),H=.373+rand()*.042,col=paper[j]
  grid(17,11,(u,v)=>{
   let a=u*tau,t=(v<.19?.118-v*.247:.066+.173*(v-.19))*(1+.09*cos(a*7))
   return [x+t*sin(a)+.023*v*sin(j*2),.359+v*H+(.031*sin(a*5+j)-.067*cos(a))*v*v,z+t*cos(a),.75+.21*v+.106*cos(a*7)]
  },col,true)
  for(let s of [-1,1])sweep([[x,.455,z+.085,.32],[x+s*.072,.48,z+.123],[x+s*.062,.444,z+.133],[x,.453,z+.109],[x+s*.042,.374,z+.129,.24]],.012,col,5,9)
  for(let i=0;i<10;i++){
   let a=i*2.4,r=.116*Math.sqrt(i/10),cx=x+r*sin(a),cy=.314+H+.032*rand()-.079*cos(a)*r/.122,cz=z+r*cos(a)
   oval(cx,cy-.021,cz,.046,.043,.028,0x748042,a,6,3)
   const flower=[0xffdf57,0xfffcf3,0xffcd3e,0xfff4e4,0xe67a5d][(i+j)%5]
   grid(10,4,(u,v)=>{
    const A=tau*u,k=(1+.246*cos(A*6))*.043*S(pi*v)
    return [cx+k*sin(A),cy-.033*cos(pi*v)-.32*k*cos(A),cz+.74*k*cos(A)-.016*cos(pi*v),.73+.35*v]
   },flower,true)
  }
 }
 for(let s of [-1,1])oval(s*.193,1.284,.68,.049,.045,.051,0xff9624,0,12,7)
 for(let j=0;j<24;j++){
  let a=j*2.399,r=.203*Math.sqrt(j/24)
  oval(.736+cos(a)*r,1.292+.16*(1-r/.216),.442+sin(a)*r,.048,.055,.045,[0xffd86c,0xf4a858,0xfff8ee,0x556f3b][j%4],0,7,5)
 }
 commit('献花 · 纸束与花朵',new T.MeshLambertMaterial({vertexColors:T.VertexColors,side:T.DoubleSide,emissive:0x10100d}))
 flush()
}
function stonePath27(X,Z){
 // Low planting edges and a stone walk between the trees
 box(20,.014,-62.8,15.4,.012,12.48,0x95af67)
 box(20.12,.024,-59.33,12,.014,7.57,0xdacfb8)
 box(21,.027,-64.2,5.43,.014,2.57,0xddd3c2)
 for(let k=0;k<6;k++)box(20.12,.032,-56.72-k,11.97,.008,.023,0xb9b09c)
 for(let k=0;k<9;k++)box(14.45+1.41*k,.032,-59.33,.022,.008,7.54,0xb9b09c)
 for(let s of [-1,1])for(let j=0;j<7;j++){
  let x=X+s*(1.7+.44*j)
  if(x<12.94)continue
  shrub43(x,.035,Z-.91,.321,.353+.026*cos(j),.377,j%3,6)
 }
}

;
// Summer canopy. All texture atlases and branching patterns are original and seeded.
// Each terminal shoot is anchored to a bough. The normals follow the crown envelope,
// independent of the sides of the leaf cards. Only a small number of batches per grove.
async function grove4(trees){
 const V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z),up=V(0,1,0),turn=Math.PI*2,cos=Math.cos,sin=Math.sin
 let seed=1565897
 function random(){seed=(Math.imul(1664525,seed)+1013904223)>>>0;return seed/4294967296}
 const jitter=n=>(random()-.5)*2*n
 function canvas(w,h){const c=document.createElement('canvas');c.width=w;c.height=h;return c.getContext('2d')}
 function texture(c){const tex=new T.CanvasTexture(fcStatic20(c.canvas));tex.anisotropy=2;return tex}
 function twig(a,x0,y0,x1,y1,w,color){
  a.lineWidth=w;a.strokeStyle=color;a.beginPath();a.moveTo(x0,y0)
  a.quadraticCurveTo((x0+x1)*.5+jitter(4),(y0+y1)*.5+jitter(4),x1,y1);a.stroke()
 }
 // Generate a sprig atlas once at load. Side shoots grow from a parent stem;
 // shaded and sunlit halves meet along the midrib. The transparent border keeps
 // neighbouring sprites apart in the lower mip levels.
 function leaf(a,x,y,angle,length,width,v,tip){
  const l=Math.round(Math.max(65,Math.min(253,v))),w=width,rib=.11*w
  a.save();a.translate(x,y);a.rotate(angle)
  const mid=length*(.49+jitter(.07))
  a.fillStyle='rgb('+l+','+l+','+Math.round(.93*l)+')'
  a.beginPath();a.moveTo(0,0);a.bezierCurveTo(mid*.48,-w*.97,mid*1.15,-w,length,tip)
  a.bezierCurveTo(mid*1.16,w*.89,mid*.29,w*.83,0,0);a.fill()
  a.fillStyle=v>196?'rgba(19,29,40,.20)':'rgba(28,29,34,.28)'
  a.beginPath();a.moveTo(0,0)
  a.quadraticCurveTo(mid,-rib,length,tip);a.bezierCurveTo(mid*1.16,w*.89,mid*.29,w*.83,0,0);a.fill()
  if(w>4){
   a.strokeStyle='rgba(255,239,192,.40)';a.lineWidth=length>35?1.13:.64
   a.beginPath();a.moveTo(0,0);a.quadraticCurveTo(mid,-rib,length*.91,tip*.82);a.stroke()
   if(w>10){
    a.strokeStyle='rgba(235,244,218,.22)';a.lineWidth=.56
    a.beginPath()
    for(let i=1;i<4;i++)for(let s of [-1,1]){
     let t=i*.163
     a.moveTo(length*t,tip*t*t);a.quadraticCurveTo(length*t+w*.39,tip*t*t+w*s*.18,length*t+w*.58,tip*t*t+w*s*.52)
    }
    a.stroke()
   }
  }
  a.restore()
 }
 async function sprayAtlas(){
  const ratio=FCStart20.safe?.5:1
  const a=canvas(2048*ratio,1024*ratio);a.scale(ratio,ratio);a.lineCap='round'
  for(let key=0;key<8;key++){
   if(key)await buildStep25('校园树叶 · '+(key+1)+' / 8',35)
   a.save();a.translate(key%4*512,key>3?512:0);a.beginPath();a.rect(5,5,502,502);a.clip()
   if(key===2){
    for(let i=0;i<11;i++){
     let x=256+jitter(42),y=12,t=1-i/5,dx=t*176,dy=262+random()*179
     for(let j=1;j<=19;j++){
      let q=j/19,xx=256+dx*(1-Math.pow(1-q,2.2))+sin(i+j*.3)*14,yy=12+dy*q
      twig(a,x,y,xx,yy,2.5-1.6*q,'#928775')
      for(let s of [-1,1])leaf(a,xx,yy,1.57+s*(.29+.5*random())+jitter(.17),31+random()*34,4.7+random()*4.2,117+random()*134,jitter(7))
      x=xx;y=yy
     }
    }
   }else{
    const pine=key===4,shrub=key===3||key===7,bare=key===6
    const count=pine?14:bare?11:shrub?12:13,teams=[]
    let px=256,py=493
    for(let i=0;i<count;i++){
     let t=(i+.52)/count,side=i%2?-1:1,x=256+25*sin(t*6+key)+jitter(9),y=442-t*337
     twig(a,px,py,x,y,bare?6.7-5*t:5.2-4*t,bare?'#a59b8a':'#877960')
     const h=Math.sqrt(1-(t-.5)*(t-.5)*3.45)
     let dx=side*(156*h+jitter(19)),dy=-(30+t*34+jitter(24)),w=73,edge=v=>Math.max(w,Math.min(512-w,v))
     let elbow=[edge(x+dx*.55),y+dy*.39+jitter(12)],tip=[edge(x+dx),Math.max(62,y+dy)]
     twig(a,x,y,...elbow,3.7-2*t,'#857258');twig(a,...elbow,...tip,2.3-1*t,'#ab9c85')
     const b=pine?10:shrub?5:6
     for(let j=0;j<b;j++){
      const t1=(j+.32)/b,base=[x+(tip[0]-x)*t1,y+dy*t1],branch=Math.atan2(dy,dx)+(j%2?-1:1)*(.78+jitter(.45))
      const fwd=38+random()*32
      const ex=edge(base[0]+cos(branch)*fwd),ey=edge(base[1]+sin(branch)*fwd)
      twig(a,...base,ex,ey,bare?1.5:1.75,'#a39572')
      if(!bare)teams.push([...base,ex,ey,128+57*t+random()*58+jitter(23)])
      else for(let r=0;r<3;r++){
       const q=.36+r*.27,b=branch+(r%2?-1:1)*(.54+jitter(.24))
       twig(a,base[0]+(ex-base[0])*q,base[1]+(ey-base[1])*q,ex+cos(b)*28,ey+sin(b)*34,1.24,'#a39a8b')
      }
     }
     px=x;py=y
    }
    if(pine)teams.push([px,py,px+jitter(13),41,216])
    for(const [sx,sy,ex,ey,c] of teams){
     let angle=Math.atan2(ey-sy,ex-sx),n=pine?26:shrub?8:key===5?6:9
     for(let j=0;j<=n;j++){
      let q=j/n,x=sx+(ex-sx)*q,y=sy+(ey-sy)*q
      let len=(pine?15:shrub?25:key===5?15:key===1?19:21)+random()*(shrub?27:pine?23:21)
      let w=len*(pine?.124:shrub?.365:key===1?.246:.326)*(.64+random()*.71)
      let b=(j===n?0:(j%2?1:-1)*(pine?.47+jitter(.29):.91+jitter(.51)))
      leaf(a,x,y,angle+b+jitter(.28),len,w,c+jitter(49)+q*20,jitter(w*.41))
     }
    }
   }
   a.restore()
  }
  return texture(a)
 }
 // Long fissures bend around uneven patches of cambium. Light from one side
 // of every crack is baked into the repeating bark so it stays visible at dusk.
 function barkAtlas(){
  const a=canvas(256,512),p=a.createImageData(256,512),d=p.data,n=new Float32Array(128*128)
  for(let i=0;i<n.length;i++)n[i]=jitter(1)
  function noise(x,y,w,h){
   x*=w;y*=h;let i=Math.floor(x),j=Math.floor(y),u=x-i,v=y-j
   u=u*u*(3-2*u);v=v*v*(3-2*v)
   let k=(i+1)&(w-1),q=((j+1)&(h-1))*128
   i&=w-1;j=(j&(h-1))*128
   return (n[i+j]*(1-u)+n[k+j]*u)*(1-v)+(n[i+q]*(1-u)+n[k+q]*u)*v
  }
  for(let j=0;j<512;j++)for(let i=0;i<256;i++){
   let x=i/256,y=j/512,v=noise(x,y,16,8),u=x+.019*v+.011*noise(x,y,32,32)
   let h=noise(u,y,64,16)+noise(u,y,32,8)*.47+.23*noise(u,y,128,128)
   let value=179+36*v+34*h+16*noise(x,y,64,64)+jitter(17)-(h<-.42?47:h<-.16?-18:0)
   let b=(j*256+i)*4;d[b]=value*1.042;d[b+1]=value;d[b+2]=value*.966+7*v;d[b+3]=255
  }
  a.putImageData(p,0,0)
  let b=texture(a);b.wrapS=b.wrapT=T.RepeatWrapping;return b
 }
 function batch(){return {p:[],n:[],c:[],uv:[],ix:[]}}
 function vertex(buf,p,n,c,u,v){
  buf.p.push(p.x,p.y,p.z);buf.n.push(n.x,n.y,n.z);buf.c.push(c.r,c.g,c.b);buf.uv.push(u,v)
 }
 const atlas=await sprayAtlas()
 await buildStep25('树干纹理',35)
 const woodMaterial=new T.MeshLambertMaterial({map:barkAtlas(),vertexColors:T.VertexColors})
 const leafMaterial=new T.MeshLambertMaterial({map:atlas,vertexColors:T.VertexColors,side:T.DoubleSide,alphaTest:.408})
 // One pass per grove. Vertex normals follow each crown and then bend around
 // the individual sprays. Tips flutter independently; their attachment points
 // follow the parent branch in the lower-frequency gusts.
 leafMaterial.spray31=true
 leafMaterial.onBeforeCompile=function(shader){
  shader.uniforms.dew31=shader.uniforms.plantWind31=climate15.water31;shader.uniforms.foliage15=climate15.season15;shader.uniforms.breeze=wind4
  shader.uniforms.gardenSun27=climate15.sol15;shader.uniforms.gardenDark27=climate15.night15;shader.uniforms.gardenAir27=climate15.air15
  shader.uniforms.frost={get value(){return winter.visible?1:0}}
  shader.vertexShader='uniform vec4 plantWind31;uniform float breeze,gardenDark27;uniform vec4 gardenAir27;uniform vec3 gardenSun27;varying vec3 vSpray;\n'+shader.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>

    float falloff=smoothstep(.48,6.,position.y);
    float tip=fract(uv.y*2.);
    if (uv.y>.5 && uv.x>.5 && uv.x<.75) tip=1.-tip;
    vec3 ray27=(-viewMatrix[3].xyz*mat3(viewMatrix))-position;
    float close27=1.-smoothstep(14.,66.,length(ray27));
    float gust=sin(.381*position.x+.286*position.z+breeze*1.23);
    float wave=sin(position.x*.96-position.z*.73+breeze*1.74+.28*position.y);
    float lift=sin(3.12*breeze+1.72*position.z+2.83*position.x);
    float movement27=close27*(.32+.713*plantWind31.z);
    vec3 wind=vec3(.047*gust+.023*wave,0.,.022*wave);
    transformed+=movement27*(falloff*(.29+.71*tip)*wind+tip*lift*(.28+.72*falloff)*vec3(.026,.018,.008));
    vec3 toEye=normalize(ray27);
    float xmit=max(0.,dot(-toEye,gardenSun27));
    vSpray.x=xmit*xmit*(.263+tip*.427)*(1.-gardenDark27)*(1.-gardenAir27.x*.79);
    vSpray.y=normal.y*.5+.5;
    vSpray.z=dot(position,vec3(1.98,3.75,2.65));
  `).replace('#include <lights_lambert_vertex>','#include <lights_lambert_vertex>\n#ifdef DOUBLE_SIDED\nvLightBack=vLightFront;\n#endif')
  shader.fragmentShader='uniform vec4 dew31;uniform float frost,foliage15;varying vec3 vSpray;\n'+shader.fragmentShader.replace('#include <map_fragment>',T.ShaderChunk.map_fragment.replace('map, vUv )','map, vUv, -0.49 )')).replace('#include <alphatest_fragment>',`#include <alphatest_fragment>
    diffuseColor.rgb/=mix(1.,max(.39,diffuseColor.a),.89);
    diffuseColor.rgb*=vec3(1.37,1.18,.542)*vSpray.x+vec3(.866,.903,.935)
      +vec3(.21,.186,.097)*vSpray.y;
    diffuseColor.rgb*=1.+.102*sin(vSpray.z*.68)+.069*sin(vSpray.z*.204);
    if(dew31.x>.006){
     float dewy31=smoothstep(.52,.83,texelColor.g+.26*cos(vSpray.z*.89));
     diffuseColor.rgb*=1.-dew31.x*.139;
     diffuseColor.rgb+=vec3(.135,.155,.178)*dew31.x*dewy31*(.2+.77*vSpray.y);
    }
    bool pine27=vUv.y<.5&&vUv.x<.25;
    if(foliage15<.5&&!pine27)diffuseColor.rgb*=vec3(1.14,1.15,.94);
    if(foliage15>1.5&&foliage15<2.5&&!pine27){
      float v15=.61+.17*sin(vSpray.z*.09)+.18*sin(vSpray.z*.68);
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(1.25,.51+.42*v15,.085)*dot(diffuseColor.rgb,vec3(.6,1.34,.23)),v15);
    }
    if(frost>.5){
      float ice=smoothstep(.62,.95,vSpray.y+.137*sin(vSpray.z)+.226*(texelColor.g-.53));
      if(vUv.y<.5 && vUv.x>.5 && vUv.x<.75)ice*=.27;
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.94,.973,1.)*(.77+.30*texelColor.g),ice);
    }`).replace(' * getShadowMask();',' * mix(0.21,1.0,getShadowMask());')
 }
 const cutoutDepth=new T.MeshDepthMaterial({depthPacking:T.RGBADepthPacking,map:atlas,alphaTest:.42,side:T.DoubleSide})

 const timber27=[],sprays27=[]
 function group27(x,z,h){
  const record={x,y:h*.48,z,r:h*.72}
  const bark=batch(),leaves=batch(),needles=batch(),bare=batch()
  timber27.push({...record,mask:3,buf:bark})
  sprays27.push({...record,mask:1,buf:leaves},{...record,mask:2,buf:bare},{...record,mask:3,buf:needles})
  return {bark,leaves,needles,bare}
 }
 function tube(buf,pts,radii,steps,tint,uSpan=.66,irregular=.06){
  let prev=V(0,0,1),v=0,offset=random(),r0=buf.p.length/3,phase=random()*turn
  for(let j=0;j<pts.length;j++){
   let dir=pts[Math.min(pts.length-1,j+1)].clone().sub(pts[Math.max(0,j-1)]).normalize()
   const px=V().crossVectors(dir,Math.abs(dir.dot(prev))>.97?V(1,0,0):prev).normalize()
   const py=V().crossVectors(dir,px);prev=py.clone().negate()
   if(j)v+=pts[j-1].distanceTo(pts[j])*.54
   const color=Array.isArray(tint)?tint[j]:tint
   for(let k=0;k<=steps;k++){
    const ang=k*turn/steps,n=px.clone().multiplyScalar(cos(ang)).addScaledVector(py,sin(ang))
    const p=pts[j].clone().addScaledVector(n,radii[j]*(1+sin(ang*3+phase+j*.26)*irregular))
    vertex(buf,p,n,color,uSpan*k/steps,offset+v)
    if(j&&k){
     const i=r0+j*(steps+1)+k
     buf.ix.push(i-steps-2,i-steps-1,i-1,i-steps-1,i,i-1)
    }
   }
  }
 }
 function earthRing(buf,x,z,low,high,r1,r2,color,sides=14){
  const o=buf.p.length/3,t=new T.Color(color)
  for(let k=0;k<=sides;k++){
   const a=k/sides*turn,c=cos(a),s=sin(a),n=V(c*(high-low),r1-r2,s*(high-low)).normalize()
   vertex(buf,V(x+r1*c,low,z+r1*s),n,t,k/sides,.1)
   vertex(buf,V(x+r2*c,high,z+r2*s),n,t,k/sides,.2)
   if(k){const i=o+k*2;buf.ix.push(i-2,i-1,i,i-1,i+1,i)}
  }
 }
 function card(buf,key,start,d,len,w,roll,color,normal,dark=.63){
  // Sideways roll avoids a uniform orientation during a walk or an aerial view.
  const i=buf.p.length/3,v=start.clone().addScaledVector(d,len)
  const across=V().crossVectors(d,Math.abs(d.y)>.90?V(0,0,1):up).normalize().applyAxisAngle(d,roll).multiplyScalar(.5*w)
  const u0=(key%4)*.25+.002,u1=u0+.246,v0=key>3?.005:.505,v1=v0+.49
  let base=color.clone().multiplyScalar(dark),n0=normal.clone().addScaledVector(d,-.23).normalize()
  for(let k=0;k<4;k++){
   const tip=k>1,side=k===1||k===2
   const p=(tip?v:start).clone().addScaledVector(across,side?1:-1)
   const bend=(tip?normal:n0).clone().addScaledVector(across,(side?1:-1)*.61/w).normalize()
   vertex(buf,p,bend,tip?color:base,side?u1:u0,key===2?(tip?v0:v1):(tip?v1:v0))
  }

  const flat=[i,i+1,i+2,i+2,i+3,i]
  const fold=key!==6&&w>.54&&len>.39&&!window.FCStart20?.safe
  if(fold){
   const nrm=V().crossVectors(across,d).normalize()
   const apex=start.clone().lerp(v,.55).addScaledVector(nrm,.132*w)
   vertex(buf,apex,normal,color.clone().multiplyScalar(.89),u0+.123,(v0+v1)*.5)
   buf.ix.push(i,i+1,i+4,i+1,i+2,i+4,i+2,i+3,i+4,i+3,i,i+4)
  }else buf.ix.push(...flat)
  ;(buf.mid??=[]).push(...flat)
  const phase27=(buf.mid.length/6)%6
  buf.far??=[]
  if((phase27%3)!==0||key===2||key===6)buf.far.push(...flat)

 }
 const soft=new T.Color(0x9c8d7c),base=new T.Color(0x65574c),bough=new T.Color(0x88755e)
 const lime=new T.Color(0xfff6e1),pale=new T.Color(0xe7dfc8)
 const byPond=trees.filter(([x,z])=>x< -15&&Math.hypot(x+32,z+58.45)<18).sort((a,b)=>Math.abs(a[1]+60)-Math.abs(b[1]+60))
 const willows=[byPond.find(t=>t[0]<-32),byPond.find(t=>t[0]>-32)]
 const palettes=[0x679554,0x79a747,0x90b653,0x66913b,0x55804e,0x649153,0x7e9d4a]
 const detailed=typeof mobile==='undefined'||!mobile
 let lastSlice25=performance.now()
 for(let t of trees){
  if(performance.now()-lastSlice25>16){await buildStep25('树木和枝叶',35);lastSlice25=performance.now()}
  seed=(1565897^Math.round(t[0]*127*9107)^Math.round(t[1]*110411))>>>0
  const [x,z,h,k]=t,focus=(z<=-38&&z>=-89||z< -90&&Math.abs(x)<95||z>57&&Math.abs(x)<49)
  const {bark,leaves,needles,bare}=group27(x,z,h),near=focus&&detailed,phase=random()*turn
  const species=k||(willows.includes(t)?'willow':random()<.094?'red':random()<.21?'tall':'elm')
  const red=species==='red',willow=species==='willow',tall=species==='tall'
  const tint=new T.Color(k==='ginkgo'?0x9dbc50:k==='votive'?0x91c643:red?0xba5f39:willow?0x96b958:tall?0x497649:palettes[Math.floor(random()*palettes.length)])
  const wh=h*(k==='votive'?.635:k==='ginkgo'?.335:tall?.171:willow?.365:.315)*(1+jitter(.10)),girth=Math.min(.23,(.015+jitter(.002))*h)
  const lean27=k==='votive'?1:1.85+.56*cos(phase),trunkBaseX=jitter(.014)*lean27,trunkBaseZ=jitter(.015)*lean27
  function trunk(y){return V(x+h*(y*trunkBaseX+y*y*.045*sin(y*6+phase)),y*h,z+h*(trunkBaseZ*y+y*y*.04*cos(y*6+phase)))}
  const wash=focus&&h>5.5&&random()<.52
  const ht=Math.min(1.05/h,.2)
  const dry=[0,.055,.23,.39,.54,.73,.88],wet=[0,.053,ht-.002,ht,.23,.39,.54,.73,.88]
  const rad=wash?[1.68,1.08,1,1,.94,.75,.53,.33,.06]:[1.68,1.08,.94,.75,.53,.33,.06]
  const shades=wash?[pale,lime,lime,soft,soft,soft,soft,base,base]:[base,soft,soft,soft,soft,base,base]

  const growth27=seeded4((seed^0x4af37281)>>>0)
  const canopyTree27=k!=='votive'
  // Aged whitewash is prevalent along both inner alleys, less so by the pond.
  const street27=focus&&!willow&&!tall&&canopyTree27&&h>5.6&&growth27()>.21
  const painted27=wash||street27
  const line27=clamp((.805+growth27()*.435)/h,.069,.203)
  const levels27=painted27?[0,.029,.045,line27-.014,line27-.004,line27,.231,.39,.54,.73,.88]:dry
  const size27=painted27?[1.68,1.28,1.11,1.016,1,1,.94,.75,.53,.33,.06]:rad
  const hue27=painted27?[base,pale,lime,lime,pale,soft,soft,soft,soft,base,base]:shades
  const sides27=near?11:focus?8:6
  tube(bark,levels27.map(trunk),size27.map(n=>n*girth),sides27,hue27,1,.122)
  if(painted27){
   for(let j=1;j<=5;j++)for(let t0=0;t0<=sides27;t0++){
    const v=(j*(sides27+1)+t0)*3
    const phi=t0*tau/sides27
    if(j>=3)bark.p[v+1]+=.023*sin(phi*3+phase)+.013*cos(phi*5-.275)+.011*cos(phi+phase)
    const fade=j===4?.882+.118*sin(phi*5):.936+.064*cos(phase-phi*4)
    for(let l=0;l<3;l++)bark.c[v+l]*=fade
   }
  }
  bark.mid=bark.ix.slice()
  const ring=.43+Math.min(.22,girth)
  if(focus){

   const lawn27=lawns18.some(([a,b,w,d])=>Math.abs(x-a)<w*.5&&Math.abs(z-b)<d*.5)
   const floor27=lawn27?.113:0
   const lip27=ring-.042
   earthRing(bark,x,z,floor27+.005,floor27+.082,ring+.038,ring+.035,0x807d73)
   earthRing(bark,x,z,floor27+.082,floor27+.09,ring+.035,lip27,0xd7d2c2)
   earthRing(bark,x,z,floor27+.09,floor27+.038,lip27,lip27-.013,0xaba18d)
   earthRing(bark,x,z,floor27+.038,floor27+.036,lip27-.013,.001,0x684e34)
   for(let n=bark.mid.length;n<bark.ix.length;n++)bark.mid.push(bark.ix[n])
   const random27=growth27
   for(let u=0;u<7;u++){
    const a=phase+u*turn/7+.265*sin(phase+u),dist=ring*(.616+.208*random27())
    const root=V(x+cos(a)*dist,floor27+.039,z+sin(a)*dist)
    tube(bark,[trunk(.046),trunk(.035).lerp(root,.56),root],[girth*.49,girth*.21,.009],4,base)
   }
   // Fieldstones, fragments of ochre leaf litter and chips in the exposed soil.
   for(let u=0;u<(window.FCStart20?.safe?3:13);u++){
    const a=u*2.39996+phase,d0=.42*ring+.32*ring*random27(),r0=.011+.022*random27()
    const o=V(x+d0*cos(a),floor27+.037,z+d0*sin(a)),ix=bark.p.length/3
    const col=new T.Color([0xcabb9e,0x847362,0xdfa451,0xada28b,0xe5bf77][u%5])
    vertex(bark,o.clone().addScaledVector(up,r0*(u%3?.58:.28)),up,col,.11,.1)
    for(let j=0;j<4;j++){
     const n=V(cos(a+j*1.571),.34,sin(a+j*1.571)).normalize()
     vertex(bark,o.clone().add(V(n.x*r0*1.46,0,n.z*r0)),n,col,.11+n.x*.025,.1+n.z*.025)
     bark.ix.push(ix,ix+1+(j+1)%4,ix+j+1)
    }
   }
   // Triangular bamboo supports on younger trees beside the path.
   if(h<7.5&&!willow&&random()<.67){
    let y=Math.min(h*.26,1.68),cap=trunk(y/h)
    for(let k=0;k<3;k++){
     let a=phase+k*turn/3,s=V(x+.69*cos(a),.02,z+.69*sin(a)),e=cap.clone().add(V(girth*cos(a),.06,girth*sin(a)))
     tube(bark,[s,e],[.034,.031],5,new T.Color(0xf5d7a3))
     for(let j of [.14,.89])tube(bark,[s.clone().lerp(e,j),s.clone().lerp(e,j+.024)],[.038,.038],5,new T.Color(0x514836))
    }
    tube(bark,[cap.clone().addScaledVector(up,-.11),cap.clone().addScaledVector(up,.034)],[girth+.034,girth+.034],10,base)
   }
  }
  // A whorled cedar narrows towards the terminal shoot; deciduous trees
  // fork asymmetrically. Keep the planting positions independent of atlas order.
  const main=k==='votive'?26:focus?(FCStart20.safe?5:9):(FCStart20.safe?3:5)
  const low=k==='votive'?.257:tall?.207:willow?.445:.292,branchSpread=red?.91:1
  const batchLeaves=tall?needles:leaves
  for(let i=0;i<main;i++){
   const step=i/(main-1),a=phase+2.399963*i+jitter(.31)
   const foot=trunk(low+((tall?.857:.822)-low)*step)
   const taper=tall?.12+.91*Math.pow(1-step,.75):.25+.75*Math.pow(Math.max(0,1-step*step),.52)
   const radial=wh*(tall?.87+jitter(.10):.687+jitter(.18))*taper*branchSpread
   const yaw=a+.24*sin(a*2)
   const rise=tall?.044+jitter(.023):willow?.121+jitter(.028):.122+.055*(1-step)+jitter(.056)
   const elbow=foot.clone().add(V(radial*cos(yaw)*.381,h*(rise*.599+jitter(.014)),radial*sin(yaw)*.381))
   const end=foot.clone().add(V(radial*cos(a),h*rise,radial*sin(a)))
   const begin27=bark.ix.length
   if(near){
    const bend=elbow.clone().lerp(end,.52).add(V(.094*sin(a),-.071,.104*cos(a)))
    tube(bark,[foot,elbow,bend,end],[girth*.49,girth*.305,girth*.163,.012],5,bough,.35)
   }else tube(bark,[foot,elbow,end],[girth*.48,girth*.237,.011],3,bough,.35)
   for(let j=begin27;j<bark.ix.length;j++)bark.mid.push(bark.ix[j])
   if(k==='votive')for(let t of [.45,.73,.98]){
    let hanger=elbow.clone().lerp(end,t)
    amulets5.push([hanger.x,hanger.y,hanger.z,a])
   }

   if(k!=='votive'||i%2===1){
    const sprays=tall?3:willow?2:mobile?(window.FCStart20?.safe?2:4):3
    const spread=tall?.18:willow?.132:.18
    for(let q=0;q<sprays;q++){
     const f=(q+.5)/sprays
     const roll=a+q*2.3999+growth27()*.64
     const pivot=foot.clone().lerp(end,.215+.69*f)
     const dir=V(.412*cos(a)+cos(roll)*.684,tall?.11+step*.73:willow?-.42+.72*f:.41+.68*growth27(),.412*sin(a)+sin(roll)*.684).normalize()
     const scale=h*spread*(.82+.45*growth27())*(tall?.32+.75*taper:1)
     const normal=V(.71*cos(a)+.36*dir.x,.14+.72*step,.71*sin(a)+.36*dir.z).normalize()
     const col=tint.clone().multiplyScalar(.63+.22*f+.19*step)
     const core=tall?4:willow?1:red?5:q%2?1:0
     card(batchLeaves,core,pivot,dir,scale,scale*(tall?.73:1.23),roll,col,normal,.65)
    }
   }
   const forks=2
   for(let m=0;m<forks;m++){
    const angle=a+(m/(forks-1)-.5)*2.22+jitter(.31)
    const r=wh*(.167+jitter(.075))*(tall?taper:1)
    const j=end.clone().lerp(elbow,m===0?.032:.168+random()*.5)
    const tip=j.clone().add(V(cos(angle)*r,h*(.029+jitter(.041)),sin(angle)*r))
    tube(bark,[j,tip],[.024,.005],3,soft,.18)
    let reach=Math.hypot(tip.x-x,tip.z-z)/wh,alt=tip.y/h
    const n=V((tip.x-x)/wh,.19+(alt-.54)*1.61,(tip.z-z)/wh).normalize()
    const scale=near?.147:focus?.183:.254
    const light=.69+.26*reach+.254*alt+jitter(.12)
    let hue=tint.clone().multiplyScalar(light)
    hue.r*=1+jitter(.095)
    if(!tall&&m===0){
     const dir=tip.clone().sub(j).normalize(),len=Math.min(1.53,h*.141)
     card(bare,6,tip,dir,len,len*1.16,random()*turn,new T.Color(0x746553),n,.76)
    }
    for(let k=0;k<2;k++){
     let az=angle+(k-1)*1.82+jitter(.58)
     let d=V(cos(az),tall?.15+step*1.85+jitter(.25):.22+jitter(.91),sin(az)).normalize()
     let len=h*scale*(.96+jitter(.29)),w=h*scale*(1.05+jitter(.29))
     if(tall){len*=.93;w*=.56+.27*taper}
     const origin=tip.clone().addScaledVector(d,-.093*len)
     let f=tall?4:willow?1:red?(k%2?5:0):[0,1,0,5,1][(k+2*m+i)%5]
     const normal=n.clone().addScaledVector(d,.65).normalize()
     card(batchLeaves,f,origin,d,len,w,random()*turn,hue,normal,.682)
    }
    if(willow&&step<.95){
     const d=V(.099*cos(angle)+jitter(.168),-1,.12*sin(angle)+jitter(.11)).normalize()
     const h0=Math.min(4.34,tip.y-1.69),extent=h0*(.51+random()*.47)
     card(leaves,2,tip,d,extent,.26+.21*extent,angle+jitter(.85),hue,n,.748)
    }
   }
  }

  // Detached coarse trunk is never drawn with its full resolution counterpart.
  // For the middle range retain the main curves but skip roots, ties and twigs.
  const high=bark.ix
  bark.ix=[]
  tube(bark,[trunk(.002),trunk(.35),trunk(.824)],[girth*1.19,girth*.79,girth*.21],4,[base,soft,base],1)
  bark.far=bark.ix
  bark.ix=high
  if(k==='votive')bark.mid=high
 }
 // A dark, irregular lattice of sprigs inside each clipped crown replaces
 // an opaque core. Outer leaves receive full sky light near their tips.
 const hedge=batch()
 function clipping(centre,radii,density,palette,cone){
  const count=Math.round(density*(FCStart20.safe?.16:.36))
  for(let i=0;i<count;i++){
   const a=i*2.39996,t=i*2/count-1,m=Math.sqrt(1-t*t),n=V(m*cos(a),t,m*sin(a))
   const core=i%3===1
   const b=n.clone().multiply(radii),span=cone?.33+.67*(1-t*.46):1
   b.x*=span;b.z*=span
   const outward=n.clone().add(V(jitter(.31),.32+jitter(.26),jitter(.32))).normalize()
   const start=centre.clone().addScaledVector(b,core?.08+random()*.27:.60+jitter(.08))
   const tint=new T.Color(palette[i%palette.length]).multiplyScalar((core?.67:.94)+.314*t+jitter(.118))
   const len=(core?.82:.514)*radii.y*(1+jitter(.116))
   card(hedge,cone&&i%3===0?4:i%2?3:7,start,outward,len,len*(core?1.17:1.016),random()*turn,tint,n,.58)
  }
 }
 for(let s of [-1,1]){
  clipping(V(s*11.6,2.029,-46.934),V(1.22,1.261,1.24),608,[0x426834,0x517845,0x58793b,0x739542,0x537a37],false)
  for(let k=0;k<6;k++){
   clipping(V(s*9.49,1.826+jitter(.054),-75.987-.887*k),V(.741,.79+jitter(.08),.69),169,[0x658454,0x768f38,0x447043,0x527235],true)
  }
 }

 // Long rows of clipped evergreens are shared across seasons.
 sprays27.push({x:0,y:1,z:-63,r:23,mask:3,buf:hedge})
 orchard27.add(timber27,campus,woodMaterial,'树池与枝干 · 白灰与冬季树形',null,0)
 orchard27.add(sprays27,campus,leafMaterial,'树冠 · 针叶、春梢和冬枝',cutoutDepth,1)

}


;
'use strict'
// Doors are real hinged panels. They open away from approach on either side.
// The swept collision line follows each leaf around its own hinge.
// L27 · begin
// Hold the near meshes once; two inexpensive silhouettes for each distant landmark.
// Animated pivots keep their original identity, hit shape and angular convention.
const monuments27=(()=>{
 const records=[],names=['棂星门','魁星楼','孔子像'],alt=[vec(0,4,-54),vec(103,6,-23.5),vec(20.8,2.45,-60.32)]
 const caps={}
 function skin(s,faces,...args){
  // Closed joints only expose a subset of the six surfaces. z points out at each eave.
  const key=s+'_'+faces
  let geo=caps[key]
  if(!geo){
   const indices=[]
   for(let token of faces){
    let i=token==='z'?(s>0?4:5):Number(token)
    indices.push(...unitBox.index.array.subarray(i*6,i*6+6))
   }
   geo=caps[key]=new T.BufferGeometry()
   geo.addAttribute('position',unitBox.attributes.position);geo.addAttribute('normal',unitBox.attributes.normal)
   geo.setIndex(indices)
  }
  add(geo,...args)
 }
 const AO=['IRMSE0ElIjIjNGMkIiFCMgAAABAzEwIQEgEBQjUTRCQXdCQVNFBVRWLW3e3tjjrJ3c3djo3bvezu3by8vsuKqO7ru1zbvO3uEgkIBhQCAwc6BjoEAAEAAAAAAAAAQEKpmRdAIGC0xcVQggAAAOq3AJCNCQAAAAAADAgDAo1OSJPtKhFQkGCVAyJxoHMAABIgAAAAAAAAAAAAmRVjmTFNBAURQwRLBQHY6QCAmg4AAAwAAwoMUwm+PJTtFwoYEiUJdQs6BQIBAAAAAAAAAAAAAAAAlKqaJQE2CStcXAsSAgAAAAAAALAAAAAAAKDQgFCQ0MUyddo7ExQRBWZrlhMjcAAABQEAAAAAAAAAqaBpUgnDM6AzIhFgRBAAAAAAAADAAACwgFCgsHAj0JhklDyQkYFgESBQoLNQpgAAAAAAAAAAAAAAAFBSqaoZUCEgs9XEoJQAAAAAAFCgwJAAAAAAAAANIEMNDEfJTEcRMEFhdgMykmYLABBQAAAAAAAAAKBpQqkKMVwFFRE0AyoDAQAACAYKDAAAAQALAAAsAwirPIWmBQkYEhQEOgU6BgMBAAIAAAAAAAAAMJaaWRFQk0DF1bVQIQAAAAAAADCgsADY6QBwmg1geQ4Mgr08g3AQMFF1oIMgIQMJAAIBAgAAAAAAAAAAmXkUlTBtBUoTAwE2AwEAAAgDAKx+C5CNCABNCALtvkPZAAAQEANXWEVUmptFU6mpIlVTNVM1QwUCBAYFAAUDNiMyVjZDNlMlUgYBAQBwhSWwuVlTlYpKJVUVUjVCNUM2AgYFAwEFAAVDRhUzUzZTNVIVAgEBAHCFNaC6WUOUi0o0VSVSNlUzVDNgUDAQUABgMFVUMjNVM1UzVSIAEBAQA1hYNUSrm1RTqakiVSNlM1UyVCAwYGAAUCBQMyJTVSNUI2UhZQeSkAwAAAWWaQAAAJmWIGCcIAIAADAFAIELACowzASpy55XzJFBCZTa/Ru5nJXLwWA4XRDiqdcMcANDUJGaSWAlCAKSNpiJM4NIWJgGCYZjVCNiZVdxBUNAgJppUSUIAoJag5lYM4iVhWmQYXlkVCNiRFdwBzAUBKmYFlaCMDCoI5eJNoJIWIgGCJYnRiMiRXUFhwBjcBo5AAMDAZNrkzo2Q1lRkwcwUJoFcBNAgBBhmiAgACE0pZeYvNwHlgLJqhBqEAACAABAAAAHY0SwbOSJyssMgJQwv42jq3pLhsJMWeB5vB0AUwNgZQZTqykAKFhTg1iDmIaEVzRoQ0NoBwB1E1BkFlW7OQAnmEZGiDSIeUiYSENoY0NYBgB4MABFRmC1mgJgcihBgyeDiIZ0eTODIzWEdgBwBgIyBiSAAwAUdjYjYiQ0RCCFVjGIVAAIAABGCEEhAQEAAAASRAABABAQQlQRAgA4o3CUqau2zRC5CwC4GbAAAAAAAQIEQGAAAAZgAAEIgAEAAAAICZCAAQAAAAcHkHAAAAAQBgZwcAAQEEBAAAUEIAhwS98Nhe7QgQtA3P0RZnHYH3Jmth9U+0ElqN34QDWp/TGV2x9C2R5Eku3bkkEk2b0sGZepvSwJEEWF2xFDdt0WAufacgI0OR4LACRwmUmAfTEJeoYwWqd1hYVWeIWnhaaFpnWmdaZlh2WHVUcwAHRkAAMHqoX9DQTs/n/CArf+UqIn+BKndk+R9RTXktlPcS35I9eRP3Hdkv8E1y0p2f8U1y0p2f8Xey042f8AFVn3DyRJdfw/QXBx1/9CsEsIEPAPBiCrdwYn44CHd3dnh4eHhoZ2ZgZQNDl3t4l3Bgea3wr9fEO0tq3s341d6c7M7P7fiL1V1cteQDAwQGVQAzMgJFMjGBG3dJ1kkaMhcYZbIiWlIAAwEAiwAgNpMViTSYNpSDY2ACRQUwBREwAAIAN0JAB0NAEAAZQ3MGeZRGEZBiMCM2CheymAWnJAoka6KFKKsrZdCYbFpXI3OYLMlXCLpTiRlXs5k4RgeXuFF2JponQAp5YmV6eFNJJHBoUHQ1Cxq3lgNQkDk3qku1lDqpW1a7Bgq3WFRXbMl3CrWKk3V7mpVwdaCrd7lppXlmmXAHBqmXZ2emlldwZJcAlAAwa7mwhlgzAKoja6mzekaYa6pqBgTGhnlMV9CnpqpIp1lZuLdQqlkKdXmIlVmXcKAKeFaVaXmGdnl1AAeAdDQGCqaWG3k0CSIqd6E5ll3GtgW4qSJjJ5yMincCpiiiVjmpqWB6aWN2J5JJeXqAB1YWk0hpdXRnkGRQYjQGAaSQADAjCTNahjNJMVNXkAAXYkNgEUcAAwNkYhQEYBAAYCQAAQEVgyQHIUAAEDpgNIlVMCQRJQQZYAABEAACBChamoKMrHMpsl16phuRIAAAQANCAFtjggNXeXQWdDaCdAAwAGNREAAAEQBBNxJiGVNjBQGjWQJGeUFiAgACInUENFJSBBNxJGJmZXJlklV0gihYhkkFBydSVieFkjlmqEVUB5VyI1pWsEWXhigmc2YElpBHUBECMGJzMTABJjNjZDRVQnFnNWhJZ0ZGcUAEaXh3Vkh5h2hCgyBUmApXlXRlenmoWGViiGdiWYeReABgEQUgcSMwIwMDE1NkVVVUVxUlR2dXR0eAMIQGN0hIWJZ5SFOpJFkAeTZ5R1abaahYVlKHh1NoaZBwB1AiAkAyZDNQEVJnJDJVRlJ2UnVUeCZIcmBnCFGIN0dzeTlTl4U6BoJmJ0JatpYGRiCVaDNZk5Z2AkACJmMAIpAHCDNTRxIyQ5IXgkQ1hDAAcAEHQAUAQiI1BjAAAhAAQQcRUBFFIEggiDBxSYJBBVNwCQBgAAAAAAAAAAABEQAAADEyERVDCRioiqKwLUK5bEApKcNatEVXOoVVOEmE1Kiy0TMyVEhgkAAQEAAAYGYFAAAAiAAAACAQoKcIAAAAmgAQEAAAoIkJAAAAiAAAABAAQFUEAAIJAAee9AsEBCF9AYBSeCCWEnhczzcCPZ/2FowR5nkuvZgnAmiZ4tGGeS7S1xJ4n9H2eS2f9xI9r/cSPscSOIni0aRoHo3pJhKNneITYlhvwfVDLYHwQAKFCR2ACQIADuarEwYNiwGodygSh4gRd4gRiGcYEXeIEXeIEoFgkLpQgCAIlz7AoE604wcQrYJFCpImBiy0X9F8Ut92+R5C0W4y0YyH4x3oKC7AfTLbKeMNyC/xnDLfh/Udzyf2HecVDegYLsBtYtKMh+gdxxwn5hxhz1X1G8Mj8BChBIgI2QACDGOO6wMLuA15pmh4ZoaGhoaIhmiHZ4d2iGhoaHhmiGaIZ4aKcLhnl7ent7cKD6vdB/MApZu8P9/bWGeM3b3m6oiIXbmgcH3w+9cDCataT7/V9qmMzn79tuqNiLhSAAUBCYoDKQF3Iqmjeppll4lgkwAwWpmQJVc0AJkzWYiSKEKHWIhYBgSic1IWJkCHAGM1CQmmlQJQiTIFmEiVgziFWHaAkIh3NVEzZFhwBYQAMEqZkGVoIwIEmTmmgziFWHaYBgSVc1YVN1BWfLBI7LiQR1hBDI/NudCKOLU6lpgMHM8jlRYHoDwRsgIXlmSZS6DGAatr2qkQYCAHAAUwViaQAmNnaGQZeESFYAUjdAtYsCCThoQ3JYgohHaFhyhDYjhGcBAHUGMGYEZbspkICSNTaINZiIhIZFR3hjQ4gHAFBnAGNUYLabA4CCIzaIRIhIaEiDhDU1hIYAULcMg/s5xpwEwNy/MKgbmUtmyz2I7FlQORUQzBEBQiICEEBEIRASVKAzkKlkuJDLELp9qZwCDQABEQAEBTBgAAAAAAYGYGAAAQEABwiAcAAAAQAJCZCQAAAJcAAAB3ABAAUEQDAAUQCUtXm3gCmSE90jQSaI3hBUdt0FQb0WF4QVub2cQSW57SwYU5Lb3pIilNveGUST2h9EktofRLj9YXX7InWG/HJgjPECGMr+ADbQ3zzQ7ggDNXc3QEBXdYZ1lnWndahlqGWnZah1WIaFdXVKCkqnCgMAdjaXC+ciOgFz/fAxgbhi9x9QaFz2D2Bs929CcSwp2f8U15KC2v8Ux5KS2v8T2JKS2v8E2JNPgS35BMmWf6H2YqJ3fyFAcx8H3PqgCPPdWe/AQP9ABmZnZ3h4eHh4d3eHcHl8k3N3iQMCBQRTAnUDI0IwVCIRt2RG2YEjIWdqJJI1pnpw8P3Q2nJEu9bL/d3Ypc3u/M79j9lcVs7cAAAKq8M6neILAQDHZ0xcS3tQVWx3AFVVBVBVVQBVVQVgVlUAYGBhYVECABYWFgYVAGBRUVBRAgAVBRUFFQBQQFFAUQEAFBQUFCUAMDExQVEDABQUAxBDAAMSEQUgYAADQjIBASEAdwYCCqzUSpzjCwDGdkxdDGBVxWVWVVVVVVRVVWZmZWFhYVFQUGFhUFBRUFBRUGFSUVFQQVFRUEBBQEBQMUAyUUFCQjEBATEhEUEBADYAEyMQAHFnIAAAYMN/wJ/zOPwQ0ACxxhdsLFsAAMu1tnx7uwDBVWUAwGZXAAAsFSYQUgIAwGFRABw1ABAcFhbAYQIAEGxhENE2AADBFRUgXAAAXQVbANBmwAUA0GBgARwlAAAcFhXAYQIAAF1RAsEWAADRFQUHbAIAEFxRUhEnAMF2ZgDBFiYAML3AwzssvAC2d6yMa7UA38//DGDDfsGf8zj8AACwxhZtDXCwbXvLxwQLXFUUbGUFHBYVAFAAHBUGwFEADRYWwGAAwRYWEGwRwRUFEFwBXBVMwGbBBRwlFdBQABwGJcBREMEGJRFsAdIlJRdsAsEVFSVQElx3FWxhMLywwzsLDLZ3rHwMBd/P/wwAADBzIzhhAAIwAEABFBQAJAIwMTEUBVYAACQUFAQ0AFBRUUFQAwAFBQUFJgBQUFFRYAIAFSYVFiYAUGFRYGECAAYWBhUmAFBRUVBRAlBVVQBVVQVQVWUAZ1QCQMMjCKC3urq5UAvA3NwwcyMnYBACAEABFBMQIDAyMBMFREBCQUBAQFFQUVBQUFFQUFBhUVFhYlFhYWFRYVFhYFFgUVFgUVBRUlFRVVVVVVVVVndUADM8cHqrrJsLBcy9Dtra/v4AAAAA2tr+/khIbHwAAAAAAICEBABcfERnAAAARABXh5wAh7qqWu4AAACq6n4AUEAAAAAAAAAAIAAgAAAAAAAAKIEYhm6ZsKFAAK7cDFAAAHAQEIBgEGAQCQkLCgAA8MvOAAAAAAUBAQYHAQeRkLCgAAAAruwLAAAAYAAQcGAQYBAJCQsKAADwzM4AAAAABgEACAcBB5GQsKAAAAC/7AwAMABQEABQYBBwABUGBwfweO4IoKDHsAAA4ODQAAAA4NAAAODAAAAA4LAAAAAHAF0AANknFznmeAkMCAoCvts8AAAAYBBgEGAQEIAJDAkKAADwy84AAAAABwEHAQUAAYfAkKAAAAC+6wwAAABgEGAQUAAQcAoMCQoAAPDbzgAAAAAHAQcBBgABl8CQoAAAAL/sDAAAAmAAYBAwACBgd2BQAfDofgAK2bCwBuDg4AAAAA4NAAAA0NAAANDQAAAAcNAAUAAAuzAAAEAAVAAAAAAAAQIAAAAAAAI5BQV45osJCwDeywAwABCAYAAQcBBgCwgJDADvzAAAABBwUAAQcBBwCwgJDADuuwAAABBwYAAQYBBgCwgKDADv3AAAABCAYAAQcABwCwgJDADvzAAAABBwMAAAYABgBgBxjuiQBdC4t2DgAODgAAAADgAA0AAAAADQAAAAdQAAvvsFBjgDboYLCrcA3rxQAAAQYBBgAIBgEAwKBwwA78wAAAAQcBBwAGBQEAsKBwwA77wAAAAQYBBgEHBQAAwKBwwA78wAAAAQcBBwEHBgEAsKBwwA78wAAAAQYBBgAEBQEAcBB4+O0AcJqLYI4OAA4AAAAA4AAAANAADAAAAAUHEAAN/pNwcbS3WluK7KDu43wHXASSdLTHa6zus6W6WMtAWAO0DCsDBSAUBaSS8PvFAA8KAw8KBAAPCgMPCgQACAoEDQoEAAsJBAAIBwIGACAGBTsfXvuxAA/gsA/goA4L8A0K8A4OAKANCtANCwCACgaACAAKoNUF5fmcVXWXqzlqO4VXpaaljlVXujpwQPDiDg3e797t/e7/7u7f79DgzM/A8PD1sMBym6ZnauzQruW4C0gExLNjq6dd6uTDlbDVs3fMCwUDFQQpG0VQAJC4Yg0KAwAICgQADwoEDwoEAA8KAw8KBAAPCwMPDjUACQAQBAo0SDe4AAkK0AsPAKANCvANDwCgDgrwDgrwDg8AsA/cwBDsoKAFBOeqPIVeWEpqVYWnukhbSnVXlbWVoPD94gAO3+/e7u/u7f3t/+7g3MzPAPDw9AUBAgMzISIRAgCgoSMSQkECBAUBIhM0IJChAQJDQSIVNiU2FgUFBQUFBgUBAQAAAAABAQAAAFVBUAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA=','QFBAQEBQQECACw0NDQ0NDQy03N3d3d3dvUwAAJYAAAAAaQCDAAApAAAAAAAAAACpoQCpoamhB1ABFRUDrBCsEBCsEKwQCpEauqmhqaF7FRUVKqwQrBCsEKwQqaEAqaGpoQdQARUVE6wQrBAQrBCsEAqRGrqpkamhexUVFSusEKwQrBCsEKmhAKmhqaEHUBEVFQOsEKwQEKwQrBAKkBq6qaGpoXoVFRUqnBCsEKwQrBCpoQCpoamhABVRUQGsEKwAEKwQrAAQsQAAwAAAAAAAAAAAAAAAAAAACwuuoPDf0I0O/woI7dDKDQICAgICAgICKGFiYmJiYkGBo6qqag4AAAAAAAAAQA8FBQYFBgYGRnBgcHBgcHBwQCAQECAgICAgDBICECIAIgAjMwAzAEMAAAADAQAAhiAjhNfuZDPuyCIyZOzc3t7Ozm3M3s3NOAs3JwIUBDoAqpU2MkYJRqVsVTkVAUeUNRNiAAAAAAAAAAAAAwAAAw0AADAKAwAA0A0k240cE8fc3NgDgbzNjDxQcK28rQ0Dgr3NzQAAhYWWlpeVhQMAABSWdYaWhnZ1NQAANcy7u8vLgzIA4Ge2SVNUh6h1WUZtSDU5R7Y3OkoXKopDQkfWhTVG1k0udOWVSyN155VbdHfe46J30jWDYnYaWnKWZmVbo3JWrTVIdiiDqAQJJVeLZDJUDREiBAMRISIgEzEAIjFEV1CIoA7/kJf7b0IQIQAABgBwAAAAAAIAAAIAkEAKUN0NBgrK3bgQcLx9DABgzHwcUiysrAwBsT6PLhAAIAAAAAAAIAAAIAAANjcjIiMFFQEAATOENSFCIkV1VgQAaU5qRSAedgCDIw4AWUauAJBTUn4KYK6gY0S+QEZuCoMVrgBpZTCuAFBmHmUAcRDmlMwxIdgXIzMREQIjEAMxEiMDBAAAQO2QvgD5DwHiFyWImGaqqnq3vIB4d2NiRGdVJ4B2dXhGBkRAA1BSB0Z3BGZwkGBwdQWGCGBgAGoAZgM3QAgEQGA0MwMEMzMwAmMAJAaAQmQQMFYBOADbJALZ5+gIEACgCkLdRN4kIzM4uOzs7e3t7Ns37ezb3bw3Czg7BRcUCACqpYpkhQRmVWqlnAsYMkWGFzEAAAAAAAADAACQtgDdoADD3chBx9zc2QNyrL2NPVBwvbysDQSSvc3dAACFhpaWhgQAAIWXloaVlZY1AAAAzNu7usu7y5SijpVkY1iHa4NJxyh6k4iELrc3mkh3FnjDqVTtoySI6NJkbpbkmEx6ltcouZRqd9eCPW56R+6jZGhm0TdY6SZro7bVKGmUmCg9iEqVgGDWhThZbDNyAAMiMxASAiEzUwAgEUN2U0OngA7/oHo/gxEBMgBgAAAAAAABAAABzAAAAIAQ0NsNIJDczcgAYbyMDABgzHscUqxszA0CkXxfLwAAAAAAAAAAAgAANSY0IyMGFgAAMFEnMyIkQlMXidLVZuAAAJQjuAkApmgKYDtUpwCCoyBaZKNgegqUFY6mAGAICQB35QAEwgBRLmgcFNN9ECNDExFRI0EAFAEEADUD6NCeAPsPAj4jTEQ2MVO0sra77O98cJCIqJm5uqrZu9vM7A7gjmdycjhEU4VgAIBAAIBQgGBgUACgioCABIgJAIgAGSiQlAcEAwQAAwQEAwVEBFAlMiIjQkAwSDQEY3MEAgEAAIYgI4TH3lQz/sgiMlTs3N7e3s5dzd7dzQU7OAs3CRUWAFeqWopkBWYFWKVsVTkVEZY1EwAAAAAAAAAAAAMAAAMMAAAwCgMAANANFNudHQTX3NvYA3G9vYw9QHC8rK0NBJLNzd0AAHaWlpaWhoUDAAAUlHaWlZWFdjUAADXMy7u6zIMyAOB3pkljVIiodUlGbTk2OUe2NjpKBxqKU0JX1ZU1VuVNPpTmlUoTdeeVSnR33uOid+I1g3JmGkpzhmdla6NyV6wzOXYog6gFCSVXi2QjVA0RAgEAEhESICEDADIyREdTiKAO/5CH+x8mBBACAAYAcAAAAAACAAACAJAwCUDcDQUK2t24EHC9jAwAYMx7HFItrJwMArE+fy8QACAAAAAAACAAACAAADUmIyIkBhQBAAEzdDYhQiE1dFYEAGlOajUgHnYAgyMOAElHrgCQY0N+CnCukHNFvkBHfgqDFa4AaWUwrgBQZh5lAHEQ5pPMMUHYFxMCIjEVNCMEMBIgAEQAAADtkK4A+Q8B4nGDEyc3gRR5Zvz/77//F4moqauqzOu87uB+d3NzR1hUR3B2BYhGMINAIGJiMFh3NHh4gGDAhQWWCWBQQGoAaABHMAgDQGAzMwMENDNAAmMAJAaAMmQQMFYBNwALEACgCkLORN0kIzM4uOzs7e3t7Nw37Ozb3cwkCDcLODsFFwCGpFqqSAZlNlVqtZwLFzJkeBEAAAAAAAADAACAtgDtkADD3chB19zryQNxvM2MPUBgvbysDQSCzc7dAAB1hpaWdQQAAIaWlZaWhpY1AAAAus27u8q9zJXTjqVlVFqHa3RZ2SiJk4jULrc3alh3FnjCpXXtokSJ1tJkbpfkmEualucouJR6edeCPU56h+2iY3hv0TZY2SZro6XFGGqDlyg9iEqlgHDmhCdZXDNyEDAhAxASISMAMzAgIgN3U0CngA7/oHoPMxkBIAJgAAAAAAABAAAB3AAAAIAQ0MsNIJDL3bkAYbx9DABgzHscUqxs3Q0BknxfLgAAAAAAAAAAAwAAJiYkIzMGFQAAMFEmIzEkQkQXd9HiduAAAJQjuAgApmgKcDk0pwCio0BLVKNwegqUFY+mAHAICQB35QAEwgBRHmgcFNN8IDMDMzIAIkIhMlAAAQUD6NCeAPsPAj4jSzQ2MVO0srW7xv3v3n9xkIiombmqqsm7273sDeCOd3JyOERTdWAAgEAAgEBwYGBQAKCKgIAEiAkAiAAZKJCUBgQDBAATBAQDBUQEUCZCIyNDQDBINARjcwQCAQAAhiAjdNjuZDTuyCIyZOzd3t7Ozl3M3t3MFRYFOjgLNwkAZleqWooEZjUVAVilbFU5IZZFAAAAAAAAAAAAAwAAAw0AADAKAwAA0A0k240cA8fc28gDgb3NjTxAYK28rA0Egs293QAAdYWGloaGdgQAAAOFlZaGlZaFNQAANMu7yszMhDIQ0He2SINEiKhlSlZdSTQ5SbY3OkpWGopDYlfnlTVZ5k0+l+aVSiN415VLhXfe5KJ35zWDkmcaWnOWZnVro5JXrDRJdiiGqAUJJVeLZDJUDRAgAwMSARIgMVEAMjFAV1CIoA7/kIf7D2FCABACBgBwAAAAAAIAAAIAkEAKUN0NBgrazbgQcLx9DABgzHscUSysrAwCsT6PLxAAIAAAAAAAIAAAIAAAJSUjIyMGFgEAATN1NSFDIUV1VgQAaU1qRSAedgCTIw4AWUiuAJBzU34Kga6Qg0S+QEh+CpMVrgBpZTCeAFBmHmUAcRDWlMxCQtgXA1MBEhQjIBMwEiQAAwAAQOyQvgD6DwHicXMTJjdxFHn2/9//f5GImsmqybzd6w3ueCc2h1RWdUJoZ4ZoVEAYVAAGdoCFJ4AGBwkFWGpgiQAHBaAGgAdgA3NQAAU2MzNAQDMDNDAGQGIAKEMWAWMFgAOwAAEAqiDUTdRMMzODg7vO3t7e3s59w86+3c1bYFGRcLOAowOAZHWkWqpQZnAhY6VWyrkRQ4YHAAAAAAAwAAAAaQvQDQow3I4cdMy9nTwQ19vb2AMExtrK2jAg2dzcDQBQaGhpaDgAAGBYWWlpaWhoAwAAsLy8vLu8zEsp71hJR5V0uDeYlIySN4lI6nJro4dkZoEnnEjXLkqCmS1N5mdZjrmkeHmOgkuphncu2OOkd9c+SojXFm2ClW6xNlpajaE2mInShKhUCghmTmiExDYTBwEgMgAhESMRMgAAMjF0N1V1CujwD6r3EUGDAAAyBgAAAAAQAAAQwAwAAAAIAc3dAALJ3Z0MEMbLyAAAxrzHIcbKxtwgEMr39QIAAAAAAAAAIAAAUGIyMjJTUAEAABNkMhJDIkR1cRhNbiYOAFA5go4AYIumAKZCcwowOgqiVDYKtqdQWdFoCgB2kABwVw5AIAwQ5XHGQ0LNBzEiAiITIxIUIAMjIGADgA7tCbD/IOAzskRjEzNFLFu83E78fn9hkIiombmqusrL283sDeB+Z3JyOERThWAAgEAAgECAUFBAAKCKgYAEiAkAiAAJKZCUBwQDBAADBAQDBUQEYCUyIiNCQDBINARjgwQCAQAAhyAjdMfuZDT+2CIyVOzc3t7Ozm3N3s3NNwkVFgU6OAsAimSFpKoFZVY5FgFIpWxFE2JZAAAAAAAAAAAAAwAAAw0AADAKAwAA0A0U250MFNfby8gDcb29jTxAYL29rA0Eks3N3gAAhYaHloeGhQQAAASFlpWGlpSGNQAANcu7u8vMgjMA4He2SGNVh6h1SUZtSDQ5R7YnOUoHGnlTQkfVhTVW5U0+lOaVSyN115VbdHfe5KJn0jWDYnYqaoKGVlVronJHrDU4dieEqAUJJVd7ZTJTDREDA0MiAiMgITEwIiJAR1CIoA7/kJf7TxAmAAAhBgBwAAAAAAIAAAIAkDAKUM0MBQrK3cgQcLx9DABgzHscUiysnAwCsT6PLhAAIAAAAAAAMAAAIAAANSYjIyMFFgEAATOENSFCITWFVgQAaU5qRSAeZgCTIw4AWUeuAJBjQn4KcK6QY0S+QEd+CoMVrgBpZTCuAFBmHmUAcRDmk8wxMdgnAzMxFAIzNAQwJBADNAAAAOyQvgD6DwHicXMTJjdxFHk3+f/P+G+ReJrIqsmczesO7mYnN3d0RXREV1ZzWAQjCDUiJgaQdUeDhwgIBVpYYJkABgZQBoAGcAOEYAAERzMzQEAzAzRABkBiAChEBwFjFYADsAABAKog5EzUTTIyg4PLzt7ezs7OfcPOvdzMi6NDUEGRcLMAoHlTdaRaYGTKuXARU6RWiBFDBgAAAAAAMAAAAGkL0A0KMNyeHHTNvZ09EMfb29gDBcfKy9pAINnc3A0AYGdoaVg3AABgWGlpWVhZaAMAALDMu6q7u8xMOepYSTeWdLg3mIWNokeJV+Zye6OGZGSBJzxK5S5KlIguPeZ1Wo25pFl5jYJLqZZ3LtjkhHfWLjp29xZdgoRuojVqWYySNomJooOoVQoIZl5olMQ2IwcBEzJAIQEyMRIwAyJSYDc1dQro8A+q9xkRMwIAIAYAAAAAEAAAEMAMAAAACAHN3AACyd2dDCC228gAAMbMxyHGycbcIBDK9+UCAAAAAAAAACAAAFBjIiIyYlABAAATZUMjQiI0dJEnTW4HDgBQOIKOAGCKpwCGQ3MKEDoKkkQ2CoanQFjhaAoAd5AAcEcOQCAMIOVxxjFCzUcyIiMTAzAiEzIDBRBQMIAO7Qmw/yDgM8JEYxMzRSxbvOz//77+n2JQgpQFAIDV7eif6p7qn/qfqpqaOgUAkGakqpqZIiGRAvDonf/pn/7umpk5AABzpKqJKRJhaWlpaWlpaQlctmJbtWFbtmJbtWEL5wgADtDmBeAGjeDgB+AAbV4AbtDg/t3v7v7/77+wDgAAAAAAAAAAAFBQcDAAAAAAAAAAAFAAcFAwAAAAAAAAAABwAFBQQAAAAAAAAAAAUFAAYEAAAAAAAAAAAFBwAFAwAAAAAAAAAABwUFAAMAAAAAAAAAAAUFBwADAAAAAAAAAAAABgUFBA','AAEAAAAAARAAAAACABAAABAAARAAABABEgAAABEhEiIhIiIRESIREgEAElgHAAAwl6p6eWmZl5aZhphpmKqqmTYAAFcpk8zMzMsbuqsDAJK7zMzNzN3d3dzN3Nzc3b28AwCzHERHNtLe7d7u3e7u7u7e7t3e7d3dMVZHAzJ1Rqbe/u7/7u/+7/7e/u7+3c2+NjclASE0ABARxe3u7+7v7u7v/t3uzRQRADAUAQEgARARAQDu7v7v/e/u7QcAEAAQARAAIBERAREA0P/u7/7f3wAQERARMRAQACARISEBAPvu/u7/7rwAEREhMQEAADAAAQAAMNru7u7v7bwDAAABEAMAAAAAAAAAIAcAgYAAACYAAAAAAABERQMRERIAyf7v////7w0BIBEAIUQxIBIRAREAAFD+/////+8sAAAQEAERIjABEAARAQAA/v//7//uGQoQEREBASAAIAIBAAAAAAD///////4NAAAAEAEhAgAAgFcJiqu4WPju7+7vfr2qq6oKcwcAACGIeJunuebe7u3e7u3uupCKW6gLEhBRJCQyct2H3X4SIiVUIQAhyMzc3d3MzAsBAAA0IgJUAwIwAgAAAAAAIhERgLS7SwgRESEQEcwQEQH2/08AATMCAACl/My/KQAAIKMKAAAAAABCISMCRARkZEcTqUNAgZklDAAAAHgzAAABAAAHAABgnQCgjO9K6nlnamSKaHZ3RFZQZgKUq2ZohcrNzaxFmJp4Vqjc7t4ihIWZeFbc7v//SwAAVHOImWckx/7///+vAQBHYXd3RSTb/v///48AAHQlZVZnRcP////////vBgAARUNWVTVV1P/////////vBgUAIEVEVFVEhP7/7/7+/2jvnwAgNFVFNdX//////////44AADBUZVWU/v////////bzXgAQVUVENPv//////5/2//8GEEBDRjSz////////9v//AQABQ0U0NEPE//////////8oAAAgMzQyMjP7/////////////xEBEUEiIjH//////////18IIQIhESISIjL//////6/6iM56BREREiEy//////+JxgoRIhH//n0R8b7lVQDehKDdjmgDEOC+NtR/eBIR0P9csN6HFMH//yVuSBEQgf/PGAuHNRER4/9hYUkh4r80RyERjwRmJREiEfgqYyQREREA6u84dRQRIRDgflQ3EQAB8EkDNRIAAP//3wcQJAMA5///lsreOZjc/5jtvCep4bSgCaZguWDAg1AACgAAANAAUS3bEgcSgtIXACERAhEQBgAkEkETBBEAAGBUNEAqQMltgM1lbQIAAAAAAABCIRAyEgMUUTB1NUUAADqGiUEAADFzCAAAAAAHAABgmAUAyI+4OeqJiUaGd2ZWQDRmZpIEy82KZmi23e3dvFh2iZlYyiyk///uvVWHmVhXAqL/////ziJkd4h4NBMAAPj////vzkN0d3YmdAAA5v///////z5UdldEU0YAAOb/////////vkNUVVU0VABQ74/+///+/980RFU1NCMAAPn//////////89GVVU0RAIA//P2////////vlRFVEQkAACQ/v+v+f//////31tVVRUEAGH//2///////99CVUQ0FBBgj/////b/////761CREM1QhAAAPP//////////88ZIkM0NDQCEACA+P/////////fISIjIRIQERGIr/n///////8dISEiEhASIuGJ//////8dISISEUG5dv3//+8REQG6HwFdANWugNQ9tf4AAGOJPtb/DiExhvcN5v/PEZXVvsL/fxIBQmiO/y4BEVN4sBHvIkJncPohEoQz+BchEiF0BaXvCREiACF0Iv4AEREQZSToDxERIHJGlv//AQAgUwHw//9+ADBCBCDtrGn77pxY5a1nkGUbTgubBmmRagA9GLQAAAAAAA4QFb3RcRIuABgEIRHSAQQBQCIUBCQBEAEUQQCBRazsCMVWLAYQIDMyMzMCAhEBABADADACAAAAAAAAAAAAAAAAAAAlyu7erVIAACDl/+9eAgAQbf//79UBAABk9v//b0YAAOD57+7+nw4AbJ0KAJptDAMAAwAAAADszjiFjthYM4NIhDg0NzcCAAAAAADA0AAAAAAAAAAAAFBVBAQwEUEBAABAYUQmMyDcuHYAcKbYLDcIOAdlDQAAAG1V7lT+BTcAAHNQNHgAcDiEs5o72YkIAAAAeImYiR/xrAD6+/+////uzHcATepwCOCUDgegi1YCUAUgZTQkAVAQQWNFAFRDSDczREQkc2M0RjsiQ0QzIUpW1dI7I7osXVbINUPLWFS1PMKcRamkDdBLOlVV6QAAnQWwAM6rWwCQBycAAAAAAAAAAAAM4MwKxgAHAAAAAAAAICUzBQASUA4SAW9JBoY0M4AAYAJRTQAxUhNEGUADEHQz8jLHYBMBAAQrcAz5FlAz7Kba12VrfXhdaa3KhLm5plMWamFjRQBVp3BVMwBhKZZ6BIaSGwAHALBTpmEGZERAZXpRNQQQlWGoRlAouhBwAADu7u7+//////////7///////7v/+///v/+/u//7//v///v//7u/+7v7u7/7v/u/u7+/u7u7u7///7////v////7///7+/+/u/v//7//u/v7+/v/+7u7+7v/+7v7u/u7u7u7u5rqWl65/3////v///v//////7u/+7u///u7u/+7u3u/+7u7v7u3d3t7e7N3e3tvLrdzbyZyszNipjLvJx3qLyreZi6q3eYqopmh6mJZpeqV3apiWaIqWd2mXhWh4iJV3aHmXc1dHhEYjJUZniHViMxdoeHZ0UCQ3WHd0Y0h0dTqLs6VlOYqjlTMneZhFcQhJeZWABzmamkBEGnqaslQTm6qxSlrLunNodlUhAAQHI0QZFgAmFWEnAYBQZAoWRoVQJChSYhMnQ1ZwEhZDdTECBjhRYAIWM3WAEhIoJZBAAylmsDADHAWQYQlFkmVQEwYgAkYWYodggiMAUTBCJQAQAAUxJxdSUBIoZmJxEBNFMREDGDVwEQAXSJBQARdIoDAQCAmxMQQciJcQGSJUREQiACQTYEAHcBAoUQEwBhBQNGADBGkFs3IhFzRSYRIUclERGVVwEQEHVYERAAhSoGAQCgZQEAUboKAhEqJSQQAkFGUBUHJwYQAGIxQAFwBYcAFIeFNhEhYkVXAhFiVAERUnklAQBRSAUQEZEJEACVOQARIISqIwAAG0VCAjFQNQBQUWB3cTEBESAQFRE3BECBZ3lFExFXVyMiNFUiEYNoNAIRllkzEQGESRUkAJCJMQKqSzcCMrVkMlRCBAEEWDMBYAACYRVRCFBlQwNmggZBVZGId7uaNmNGqUgiR5g4EZaJeCYSdUqZeBNgOaSJA1bKy6sTkLtsOoIbpUKoAwMAdEgAEgNFBGAhiQcXZxKAYThQVSEQwzelKAPAS3QWJJBIdUDVCBFRBSCRWxFCZQFyqkARjBAjRwbEEDIUNVpCAZgHICAUgRadEkGYBiFRJNl3AQAwAgpmuBAjx6oQIEFQys39/8/Nzc3Nzc3N/f+/seHgs6GhobHB4eDS5OflZHMCBQUF5e8OAPA=']
 const S=[-1,1],K=.763
 function lod(i,build){
  flush()
  const prev=dest,field=typeof field23==='undefined'?{}:field23,was=field.building
  field.building=false
  const near=new T.Group(),begin=prev.children.length
  build()
  flush()
  for(const child of prev.children.slice(begin)){
   if(i===0&&bays42.some(q=>q.leaves.some(f=>f.node===child)))continue
   near.add(child)
  }
  const roots=[near,new T.Group(),new T.Group()]
  for(let j=0;j<=2;j++){
   const group=roots[j];group.name=names[i]+' · '+['近景','中景','远景'][j]
   prev.add(group)
   if(!j)continue
   dest=group
   if(i===0){
    gate(j===1)
    const mark=near.getObjectByName('棂星门 · 依匾临写的金字')
    if(mark){
     const foil=new T.Group()
     foil.position.set(0,mark.position.y,-54+2.947)
     for(const face of mark.children)if(face.name.includes('题字'))foil.add(face.clone())
     group.add(foil)
    }
   }
   else if(i===1)tower(j===1)
   else sage(j===1)
   flush()
   group.visible=false
  }
  const panels=[]
  if(i===0)for(const q of bays42)for(const f of q.leaves){
   const node=f.node,orig=node.children.slice(),Y=(1.077+(q.x?4.518:4.946))/2,x=-f.side*q.width*.5
   dest=node
   box(x,Y,0,q.width-.004,(Y-1.077)*2,.161,0x542f2a)
   for(let s of S)box(-f.side*(q.width-.262),Y+.14,s*.119,.243,.339,.108,0xab8542)
   const flat=flush(null,false)
   flat.visible=false
   panels.push({flat,orig})
  }
  const r={roots,panels,i,tier:0}
  records.push(r)
  const flag=o=>{
   const mat=o.material
   if(!mat?.isMeshLambertMaterial||mat.transparent)return
   mat.defines={...mat.defines,FC_L27_LAYER:1}
   mat.monument27=o.name.includes('筒瓦')?-4:i===2?-3:-2
  }
  near.traverse(flag)
  for(const q of panels)for(const m of q.orig)flag(m)
  ao(i,near)
  cull(i,near)
  field.building=was;dest=prev
  return r
 }
 // Face visibility was compiled from two-sided exterior and interior camera sweeps.
 // The bitset contains no visibility data for hinges or silhouettes with changing topology.
 function cull(i,root){
  if(i>1)return
  const encoded=['////////////////zw////////////P////z////8//8/////M////////////////////////8P/P/////////P////z////8//z////8///P//////////////////////DwD/////////D/D//w8A8P8PAPD8/P//zA//z/////////////////////8A8P////////8A////AAD//wAAz8///8/88P/8////////////////////DwD/////////D/D//w8A8P8PADD88P/8zz////////////////////////8A8P////////8A////AAD//wAAww//z//88///////////////////////Dz//////////z////8/////P/z//8///z/////////////////////////8D///////////z////8/////P/8z/////8////////////////////////z//8z//////////////////////8///8z//8///8////////////////////z//8z//////////////////////8///8z//8///8/////////////////////M///M///P/zPP/////////////////////////////////////////////////////////8/////////////M///P///////////8///M///M//P8/z////////////////////////////////////////////////////////z////////////8///8/z/P///M///8///////////////P////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////8///8//P/////////////////8///////////////P////////P////////////////////P//////////////z/////////88/P8/PMPzD//w///////////////8////////////8///////////////////////////8///////////////////////////8///////////////////////////8//////////////////////////////////////////8//////////////8//P//////////////////z8P//8MP/PzMz/z/////////////z////////////z///////////////////////////z///////////////////////////z///////////////////////////z//////////////////////////////////////////z///////////////zPP8/////8P///////////////////////////////////////////zM//zP//zP/z/P/z/P//8z/8w/88/8M//MP/P////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////P//8//////////////////z/////////////////z////////P/////////////////8/////////////////8/////////M///M///M/8z///P////////////////////////////////////////////////////////////////////M///P///////////8///M///M//zP/88////////////////////////////////////////////////////////////////////8//zP///M///8///P///////////////P/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////P///P////////////////////P//////////////z////////z/8//////////////////z//////////////8////////////////////////////////8//////////////////////////z//Mzz/P//D8//zP/z/P//D////P/z/////////////////PP//////////8//////////w/////////wPw/////////8D//P///////w8AAP/////PDwAA/8///P///P////////////////////z8/////////8//////////zP////////8PwP////////8A//P///////8/AAD8P//8Pz8AAPw///P//////////A/8/P//w8///z/8////w////z/8/////////////////8z///////////z/////////8P////////8D8P////////8w//P///////8PAAD/////zw8AAP8/D/////z///////////////////88///////////z/////////8z/////////D8D/////////zPzP////////PwAA/P/88z8/AAD8/zz8////////////////z//8/////P//////P//z////8/////////8/////D///w///8P///88P//PD///w////////z////z/8/w///8P////zP/z8D///w/////////////8/AAAAwP///////M///M///P///////////////M/////////////////////////////////////////////////w////////z//8/////P//////P//z////8/////////D/D/z/A///////8P8//P8P///8///////////D//Pw/zz8/////8P///D/P/w///////////////////8/AAAAwP///////M///P///////////////M///M///////////////////////////////////////////////z/88z//////8z//////8////z//wz/88z/8wz/D/z//8z//8z//8/8///P/8z//8z//8z///8///AM=','//////////////////M///////////8/A/wz///////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////z/////////////////////////////////wD///////////////////8A////////8zMD////////////////////////////////////////////////////8z////////////////////P/8//z//P///////////////////////////////////////////////////////////////////////////////////////////8///M/P/D///D/P/P/P/DP//w///P////z//////88/wAMMPz88P/8zw/DP8P/////zP////////////P//z8PAPD/////////////////P////////////////////////////////////////////8//////Pz/zPz/w/z/w/z/wzz/wDz/wP//z////888A//////////zP///////zP//////////////////////////////////////////////88P/z///PD/8//////PP//8//zz/////8//8//P//////////////////////////////////////////////////z//8/////////////////8//z//P/8///////////////////////////////////////////////////////////////////////////////////////////////M///MD//8P//8z//8A///P//M/////P///////zzw8AwMPzw//zPz8M/wz/////M////////////8////88AMD///////////////////z//////////////////////////////////////////z////////zM//zA///A///AP//AP/zA//zP////zz8D/P//////////////////////////////////////////////8z///////8///P////////////////////////////////////////////PD/8///z8//P/8///zz///P/8///z///MP////////////////////////////////////////////////////8z////////////////////P/8//z//P///////////////////////////////////////////////////////////////////////////////////////////8///M/P/D///D/P/P/P/DP//w///P////z///////zzA8A8PD88P/8zw/DP8P/////zP////////////P//z8PAPD/////////////////P////////////////////////////////////////////8//////Pz/zPz/w/z/w/z/wzz/wDz/wP//z////888A/////////////////////////////////////////////////M////////M///////////////////////////////////////////////zw//P//88P/z/////88///z//PP/////zD/////////////////////////////////////////////////////M////////////////////z//P/8//z////////////////////////////////////////////////////////////////////////////////////////////P//zPD/z/P/z/z/z/D/zzP//P//z////8///////www8A8Dw//D//88Pwz/D///8/8/////////////z//88DAPz/////////////////z/////////////////////////////////////////////P/////z8/8zw/8/w/8/w/88w/8ww/8z//8/////DPA//////////////////////////////////////////////8///P///////zP////////////////////////////////////////////Pz/8//z///PD/8///z///P//8//zz///P//w//////////////////////////////////////////////////8///P/////////////////P/8//z//P//////////////////////////////////////////////////////////////////////////////////////////////zP//zA///D///M///A//8z//zP////z////////w/wA8APM8P/8///DD8M/z////P/P//////////P/////MAAP//////////////////8/////////////////////////////////////////////z/////8zP/8wP//wP//wP//AP/8AP/8z////8//wzw///////////////////////////////////////////////P//z/////P//z////////////////////////////////////////////zw//P/////zw//P//88//////P/88///zz/8///////////////////////////////////////////////////P//z/////////////////z//P/8//z//////////////////////////////////////////////////////////////////////////////////////////////8z//8wP//w///zP//wD//8//8z////8//////P/88wA8A/PPD//M/Pwz/DP////8z////////////z////zwAwP///////////////////P//////////////////////////////////////////P////////Mz//MD//8D//8A//8A//MD//M/////PPwP8///////////////////////////////////////////////zP///////z//8////////////////////////////////////////////88P/z///Pz/8//z///PP//8//z///P//8w/////////////////////////////////////////////////////zP///////////////////8//z//P/8////////////////////////////////////////////////////////////////////////////////////////////z//8z8/8P//8P8/8/8/8M///D//8/////P/////P88PwA8A//zw//zPD8M/w//////M////////////8///Pw8A8P////////////////8/////////////////////////////////////////////z/////8/P/M/P/D/P/D/P/DPP/APP/A///P////zzwD////////////////////////////////////////////////8z///////8z///////////////////////////////////////////////PD/8///zw//P/////zz///P/88//////MP////////////////////////////////////////////////////8z////////////////////P/8//z//P///////////////////////////////////////////////////////////////////////////////////////////8///M8P/P8//P/P/P8P/PM//8///P////z/////zz8PwAMMPz/8P//zw/DP8P///z/z/////////////P//zwMA/P/////////////////P////////////////////////////////////////////8//////Pz/zPD/z/D/z/D/zzD/zDD/zP//z////8M8D/////////////////////////////////////////////////////////////////////////PwAAAMD/////////////////////////////////////PwAAAMD////////M//////////////P/P///8/8////z/z////P/P///8/8////z/z////P/P/////////////8DwP//PwDw//////MDwP//PwDM////P/8DwP//PwDM//////8DwP//PwA8//////8DwP//PwD8/P////8AwP//PwD88////88DwP//PwD88/////8DwP//PwD8Dw=='][i]
  if(!encoded||encoded[0]==='%')return
  const mask=atob(encoded),pieces=[]
  let n=0,hidden=0
  root.traverse(o=>{
   const g=o.geometry
   if(!o.isMesh||g.index||!o.material.vertexColors||!g.attributes.color)return
   pieces.push(g);n+=g.attributes.position.count/3
  })
  if(n!==[20578,26838][i]||mask.length!==Math.ceil(n/8))return
  let k=0
  for(const g of pieces){
   const a=[]
   for(let j=0;j<g.attributes.position.count;j+=3,k++){
    if(mask.charCodeAt(k>>3)&1<<(k&7))a.push(j,j+1,j+2)
    else hidden++
   }
   if(a.length&&a.length<g.attributes.position.count)g.setIndex(a)
  }
  root.userData.internal=hidden
 }
 function ao(i,root,save){
  const encoded=AO[i],bytes=encoded[0]==='%'?'':atob(encoded)
  let index=0
  root.traverse(o=>{
   if(!o.isMesh)return
   const at=o.geometry.attributes,c=at.color,p=at.position
   if(!c||!p||!o.material.vertexColors)return
   const bins=new Map(),arr=save?[]:null
   const k=[4.8,6.5,17][i]
   for(let j=0;j<p.count;j++){
    const a=j*3,P=p.array
    const key=Math.round(P[a]*k)*1048576+Math.round(P[a+1]*k)*1024+Math.round(P[a+2]*k)
    let id=bins.get(key)
    if(id==null){id=index++;bins.set(key,id)}
    if(arr)arr.push(id)
    const q=bytes.charCodeAt(id>>1)
    if(!Number.isFinite(q))continue
    const b=q>>((id%2)*4)&15,decay=(1-(b/15)**.64)*(i===2?.83:.68)
    c.array[a]*=1-.38*decay
    c.array[a+1]*=1-.41*decay
    c.array[a+2]*=1-.395*decay
   }
   if(arr)o.userData.samples=arr
  })
  root.userData.probes=index
  root.userData.baked=bytes.length===Math.ceil(index/2)
 }
 function update(){
  if(!records.length)return
  const eye=cam.position,preview=E15.photo||E15.play,lite=window.FCStart20?.safe
  const size=preview?1.52:lite?.78:mobile?.96:1.24
  for(const r of records){
   const d=eye.distanceTo(alt[r.i])/size
   const a=[25,31,12.7][r.i],b=[59,65,31][r.i]
   const tier=d<a*(r.tier===0?1.075:.94)?0:d<b*(r.tier===2?.94:1.075)?1:2
   if(tier===r.tier)continue
   r.roots[r.tier].visible=false;r.roots[tier].visible=true
   for(const q of r.panels){
    q.flat.visible=tier!==0
    for(const m of q.orig)m.visible=tier===0
   }
   r.tier=tier
   if(renderer.shadowMap.enabled)renderer.shadowMap.needsUpdate=true
  }
 }
 const cut=new T.IcosahedronBufferGeometry(1,0),round=new T.SphereBufferGeometry(1,6,4)
 function gate(mid){
  const z=-54,vermilion=0x742b22,jade=0x184b46,ochre=0xd5a65b,slate=0x414857
  box(0,.53,z,24.17,1.06,7.36,0x968e84)
  box(0,1.006,z,24.21,.119,7.39,0xb9b5ac)
  for(let s of S){
   if(mid)for(let j=0;j<5;j++){
    const y=.181*(j+1);box(0,y/2,z+s*(5.943-j*.5),4.81,y,.536,j%2?0xb5b2ad:0xa39e96)
   }
   else box(0,.416,z+s*4.923,4.82,.25,2.86,0xb5b2ad,0,s*.355)
   for(let a of S){
    box(a*7.34,1.371,z+s*3.46,9.54,.57,.251,0xdedcd3)
    box(a*7.34,1.686,z+s*3.46,9.56,.125,.281,0xf6f4e7)
    box(a*2.52,.797,z+s*4.96,.364,.473,2.84,0xe3e1d6,0,s*.34)
    if(mid)for(let j=0;j<=5;j++){
     box(a*(2.58+j*1.875),1.53,z+s*3.46,.254,.91,.245,0xefede2)
     add(cut,a*(2.58+j*1.875),2.04,z+s*3.46,.16,.17,.16,0xe2e2d6)
    }
   }
   const u=s*9.457
   box(u,2.915,z,4.589,3.645,.625,0x6b6b6c)
   box(u,2.763,z,3.585,2.774,.747,0xf9f7ea)
   box(u,4.804,z,4.913,.424,1.181,0x494f57)
   if(mid){
    box(u,5.002,z,4.95,.169,.386,0x373e47)
    cyl(s*11.6,.447,-46.934,.735,.601,.899,0xab9480,8)
    box(s*11.6,1.39,-46.934,.149,1.105,.149,0x4f3832)
   }
  }
  for(let x of [-8.9,-3.3,3.3,8.9]){
   box(x*K,3.12,z,x*x>30?.73:.811,4.16,.41,0x3c2624)
   for(let s of S){
    if(mid){
     cyl(x*K,3.22,z+1.73*s,.245,.272,3.88,vermilion,8)
     box(x*K,1.302,z+1.73*s,.644,.41,.8,0xaaa99f)
     box(x*K,4.903,z+1.73*s,.614,.175,.771,jade)
     for(let j of S)box(x*K+j*.39,4.865,z+1.73*s,.863,.142,.392,jade,0,0,j*.598)
    }else box(x*K,3.092,z+1.73*s,.53,4.1,.661,vermilion)
   }
  }
  for(let s of S)for(let b of S)box(s*(6.1+b*2.2)*K,3.061,z,.184,4.022,3.513,0x5b2924)
  box(0,4.99,z,13.88,.401,.66,0x422421)
  if(mid)for(let a of S)box(a*4.655,4.63,z,3.6,.371,.36,0x452520)
  for(let part of [-1,0,1]){
   const x=part*6.1*K,w=part?5.6:6.6,Y=part?7.06:8.26,rise=part?1.77:1.985,d=part?3.18:3.62,H=part?3:6
   const size=K*(part?6.85:8.10)
   box(x,5.46,z,K*w,.858,4.16,0x174440)
   const depth=part?1.12:2.203
   box(x,5.873+depth*.5,z,K*(w+.225),depth,4.61,0x1d4043)
   box(x,Y+rise+.157,z,size+.136,.317,.402,slate)
   for(let s of S){
    box(x,5.883,z+s*2.143,K*w,.19,.27,0x7f2c25)
    box(x,5.413,z+s*2.151,K*w,.395,.096,0x32625a)
    const m=mid?10:4,n=mid?4:2
    curved(x,Y,z,s,m,n,size,d,rise,0)
    if(mid){
     box(x,5.146,z+s*2.154,K*w,.058,.089,ochre)
     for(let j=0;j<H;j++){
      const p=z+s*(2.084+j*.168)
      box(x,6.042+j*.333,p,K*(w+.434),.106,.178,j%2?jade:0xad7140)
      for(let k=0;k<7;k++)box(x+K*w*(k/6-.5),6.115+j*.333,p,.225,.18,.519,j%2?0x205c55:0x76342b)
     }
     for(let a of S)add(cut,x+size*.5*a,Y+rise+.483,z,.213,.364,.222,0x3f4751)
    }
   }
  }
  box(0,5.652,z+2.695,3.673,1.539,.365,0x1e3453)
  for(let s of S){
   box(0,5.655+s*.685,z+2.902,3.61,.091,.057,0x64422e)

   box(s*1.285,6.143,z+2.96,2.163,.152,.088,0xbb1b11,0,0,-s*.052)
  }
  add(cut,0,6.124,z+3.031,.469,.341,.21,0xc71512)
 }
 // Continuous ridges follow the concave roof profile and flared corners.
 function curved(x,Y,z,s,m,n,w,d,rise,R){
  const pos=[],col=[],ids=[],p=new T.Color(),g=new T.BufferGeometry(),isTower=!!R
  const top=R<4,A=s*pi/4,ca=cos(A),sa=sin(A)
  for(let j=0;j<=n;j++)for(let k=0;k<=m;k++){
   const u=k/m*2-1,v=j/n,a=pos.length/3,q=Math.abs(u)
   let B,Z
   if(isTower){
    const D=R+((top?.182:1.574)-R)*v,U=D*.41421356*u
    const h=Y+rise*(.245*v+.755*v*v)+(top?.529:.513)*q**(2.18+q*.7)*(1-v)**2
    pos.push(x+ca*U+sa*D,h,z-sa*U+ca*D)
   }else pos.push(x+u*w*.5,Y+rise*(1-v)*(1-v*.71)+q**7*(.2+.57*v*v),z+s*v*d)
   p.set(isTower?(k%2?0xd68b47:0xf2b06a):(k%2?0x444b55:0x383d46))
   col.push(p.r,p.g,p.b)
   if(k&&j){
    if(!isTower&&s===1)ids.push(a-m-2,a-1,a-m-1,a-m-1,a-1,a)
    else ids.push(a-m-2,a-m-1,a-1,a-1,a-m-1,a)
   }
  }
  for(let q=0;q<m;q++){
   const k=isTower?q:q+n*(m+1),j=pos.length/3
   for(let a of [k,k+1]){pos.push(pos[3*a],pos[3*a+1]-.245,pos[3*a+2]);col.push(...(isTower?[.46,.26,.14]:[.11,.25,.24]))}
   ids.push(k,j,k+1,j,j+1,k+1)
  }
  g.addAttribute('position',new T.Float32BufferAttribute(pos,3));g.addAttribute('color',new T.Float32BufferAttribute(col,3))
  g.setIndex(ids);g.computeVertexNormals()
  const list=dest.userData.l27||(dest.userData.l27={p:[],c:[],n:[],i:[]}),o=list.p.length/3
  list.p.push(...pos);list.c.push(...col);list.i.push(...ids.map(x=>x+o));list.n.push(...g.attributes.normal.array)
  const last=isTower&&s===7&&top||!isTower&&x>0&&s===1
  if(last){
   const geo=new T.BufferGeometry()
   for(const [k,v] of [['position',list.p],['normal',list.n],['color',list.c]])geo.addAttribute(k,new T.Float32BufferAttribute(v,3))
   geo.setIndex(list.i)
   const mesh=new T.Mesh(geo,new T.MeshLambertMaterial({side:T.DoubleSide,vertexColors:T.VertexColors}))
   mesh.castShadow=mesh.receiveShadow=true;dest.add(mesh);delete dest.userData.l27
  }
 }
 function tower(mid){
  const a=pi/8,b=cos(a),shape=new T.CylinderBufferGeometry(1,1,1,8)
  for(const [Y,R,H,col] of [[.451,5.602,.898,0x8a8072],[3.228,2.82/b,4.731,0x804437],[1.559,2.86/b,1.32,0x49352e],[5.49,3.84,1.231,0x35251e],[8.528,1.571/b,2.62,0x4b3733],[9.731,2.31,.583,0x31241d]])add(shape,0,Y,0,R,H,R,col,a)
  for(let t=0;t<8;t++){
   const u=t*pi/4,C=cos(u),S=sin(u),B=(y,d,w,h,l,c,v=0,roll=0)=>box(S*d+C*v,y,C*d-S*v,w,h,l,c,u,0,roll)
   for(let top of [false,true]){
    const R=top?2.95:5.05,r=top?1.983:3.746,H=top?1.924:3.852,Y=top?9.334:5.073
    curved(0,top?10.14:6.22,0,t,mid?9:4,mid?5:2,0,0,top?1.60:1.423,R)
    const X=sin(u+a),Z=cos(u+a)
    if(mid){
     cyl(r*X,Y-H*.5,r*Z,top?.103:.162,top?.103:.162,H,0x382c2a,7)
     B(Y+.325,r*b+.214,r*b*.842,.099,.113,0xad8a4e)
     for(let k=0;k<3;k++)box(X*(r+.16*k),Y+.163+k*.212,Z*(r+.16*k),.417,.167,.97+.221*k,0x543a2c,u+a)
    }else box(X*r,Y-H*.5,Z*r,top?.183:.296,H,top?.183:.31,0x352b2a,u+a)
   }
   if(mid){
    if(t){
     B(3.264,2.851,1.023,.967,.095,0x604c38)
     for(let k=0;k<8;k++){
      const p=k*pi/4
      B(3.264+.63*cos(p),2.957,.587,.214,.131,0x194842,.63*sin(p),-p)
      B(3.264+.311*cos(p),2.975,.078,.482,.082,0x2b241e,.311*sin(p),-p)
     }
     B(4.496,3.587,.143,.71,.08,0xcb1c19)
     add(cut,3.62*S,4.88,3.62*C,.274,.228,.253,0xd80e1f)
    }else B(2.536,3.072,2.266,3.211,.234,0x38281d)
    B(8.629,1.655,1.06,.865,.166,0x626765)
    for(let j=-2;j<=2;j++)B(8.629,1.751,.054,.881,.059,0x2d2121,j*.181)
   }
  }
  cyl(0,12.079,0,.307,.407,.706,0x9e7d49,8)
  add(round,0,12.225,0,.356,.239,.356,0x268786)
  add(round,0,12.691,0,.29,.446,.29,0xe3b56e)
  box(0,.45,5.916,3.364,.11,1.88,0xaba195,0,.452)
 }
 function sage(mid){
  const X=20.8,Z=-60.32
  box(X,.185,Z+.18,3.56,.351,2.683,0xbdb9b5)
  box(X,.766,Z,1.923,.868,1.55,0xaea69e)
  box(X,1.149,Z,1.902,.184,1.54,0xc0b9b4)
  const n=mid?14:7,stone=0xdddcd5,light=0xefeee9
  for(const [y,h,w,r,z,c] of [[2.328,2.165,.419,.707,0,stone],[3.649,.775,.532,.43,0,stone],[3.978,.343,.191,.533,0,stone]])add(new T.CylinderBufferGeometry(w,r,h,n),X,y,Z+z,1,1,.719,c)
  const blob=mid?new T.SphereBufferGeometry(1,10,7):round
  for(const [x,y,z,w,h,d,c] of [[0,4.44,0,.223,.34,.227,light],[0,4.748,-.127,.145,.138,.137,stone],[0,3.934,.337,.187,.445,.158,0xb5b4af],[0,3.923,.681,.219,.162,.145,light]])add(blob,X+x,y,Z+z,w,h,d,c)
  for(let s of S){
   add(blob,X+s*.432,3.085,Z+.194,.237,.981,.407,light,0,0,.068*s)
   add(blob,X+s*.332,3.231,Z+.477,.201,.85,.264,stone,0,0,.192*s)
   if(mid){
    for(let i=0;i<3;i++)box(X+s*(.299+i*.08),2.366,Z+.334,.017,2.041,.07,0xbcb8b8,0,-.071,s*.081)
    box(X+s*.292,3.071,Z+.729,.083,1.526,.066,0xcfc9bd,0,.091,.065*s)
    add(round,X+s*.088,4.523,Z+.196,.052,.016,.031,0x7d7468)
   }
  }
  for(let i=0;i<7;i++){
   const x=X+(i-3)*.337
   add(cut,x,.532,Z+1.052,.165,.237,.206,[0xf49468,0x83bea7,0xe98286,0xffbda9][i%4])
   if(mid)for(let j=-1;j<=1;j++)add(cut,x+j*.087,.721,Z+1.085,.079,.072,.086,j%2?0xf8e69b:0xef7261)
  }
 }
 return {lod,records,update,ao,skin}
})()
// L27 · end

const bays42=[]
function lingFloor42(x,z){
 const u=Math.abs(x),v=Math.abs(z+54)
 if(u<=12.13&&v<=3.68)return 1.084
 if(u<2.524&&v<6.18)return .028+.176*clamp(Math.ceil((6.18-v)*2),0,5)
 return 0
}
function moveLing42(q,t){
 q.a=clamp(t,0,1)
 const alpha=q.a*q.a*(3-2*q.a)*Math.PI*.491
 for(let f of q.leaves){
  f.node.rotation.y=-q.sign*f.side*alpha
  f.hinge=f.node.position.x
  f.vx=-f.side*cos(alpha);f.vz=-q.sign*sin(alpha)
 }
}
function lingHit42(x,z,radius=.334){
 if(Math.abs(z+54)>2.9||Math.abs(x)>7.2)return false
 for(let q of bays42)for(let f of q.leaves){
  const dx=x-f.hinge,dz=z+54,t=clamp(dx*f.vx+dz*f.vz,0,q.width)
  if((dx-t*f.vx)**2+(dz-t*f.vz)**2<radius**2)return true
 }
 return false
}
function updateLing42(dt){
 if(room||mode!=='play')return
 for(let q of bays42){
  const dist=Math.abs(p.z+54),side=Math.abs(p.x-q.x)
  const nearby=side<q.width+.62&&dist<4.44
  if(q.hold&&clock>=q.hold)q.hold=0
  if(!q.hold){
   if(nearby)q.target=1
   else if(side>q.width+.86||dist>5.16)q.target=0
  }
  if(q.a===q.target)continue
  if(q.a===0)q.sign=p.z< -54?-1:1
  if(!q.target&&side<q.width+.4&&dist<q.width+.42)continue
  const saved=q.a
  moveLing42(q,q.target?Math.min(1,q.a+dt*1.52):Math.max(0,q.a-dt*1.18))
  if(lingHit42(p.x,p.z,.312)&&q.a<saved)moveLing42(q,saved)
 }
}
function toggleLing42(){
 const q=bays42.reduce((a,b)=>Math.abs(p.x-a.x)<Math.abs(p.x-b.x)?a:b)
 if(q.target&&Math.abs(p.z+54)<=q.width+.5)return toast('先退到门扇外，再合上门')
 q.target=1-q.target;q.hold=clock+3
 toast(q.target?'门开了，往前走就是启凤楼':'木门合上了')
}
// Grain follows the boards through the whole swing. The same shader serves
// both sides of all six leaves, with the brass fittings excluded from the stain.
function paintedDoor42(){
 if(paintedDoor42.finish)return paintedDoor42.finish
 const mat=new T.MeshLambertMaterial({vertexColors:T.VertexColors})
 mat.onBeforeCompile=shader=>{
  shader.vertexShader='varying vec3 doorLocal;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\ndoorLocal=position;')
  shader.fragmentShader='varying vec3 doorLocal;\n'+shader.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
    vec2 uvBoard=doorLocal.xy;
    float seam=abs(doorLocal.z);
    if(seam<.112){
      float wx=uvBoard.x+.0026*sin(uvBoard.y*3.2+3.12*uvBoard.x)+.003*sin(uvBoard.x*18.0+uvBoard.y*4.6);
      float t=sin(wx*112.0+.8*sin(wx*32.0+uvBoard.y))*.050 + sin(wx*319.0+uvBoard.y*2.8)*.036 + sin(wx*611.3+uvBoard.y)*.018;
      float rain=sin(uvBoard.x*71.3+3.*sin(uvBoard.x*16.82))*.021;
      float fade=1.-smoothstep(1.1,1.7,uvBoard.y+rain*6.);
      diffuseColor.rgb*=vec3(1.31,1.42,1.38)*(1.+t+rain);
      diffuseColor.rgb+=fade*vec3(.039,.027,.023);
    }else{
      diffuseColor.rgb*=1.12+.06*sin(uvBoard.x*184.2)*cos(uvBoard.y*151.2);
    }
  `)
 }
 return paintedDoor42.finish=mat
}
function doorBay42(x,w,middle){
 const q={x,a:0,target:0,sign:1,width:w/2,leaves:[],hold:0}
 bays42.push(q)
 const bottom=1.077,top=middle?4.946:4.518,h=top-bottom
 const old=dest,post=0x332326,mount=0x433736
 flush()
 for(let s of [-1,1]){
  let pivot=x+s*q.width
  box(pivot+s*.114,(top+bottom)/2,-54,.238,h+.011,.354,post)
  wall(pivot+s*.133,-54,.262,.36)
  for(let a of [-1,1])box(pivot+s*.088,(top+bottom)/2,-54+a*.19,.066,h+.028,.064,0x44342e)
 }
 box(x,top+.128,-54,w+.308,.271,.431,post)
 if(!middle)box(x,top+.443,-54,w+.227,.398,.246,0x4b231d)
 box(x,bottom+.025,-54,w,.096,.251,0x594239)
 flush()
 const disk=cache.lingG||(cache.lingG=new T.CylinderBufferGeometry(1,1,1,8,1,true))
 const hoop=cache.lingR||(cache.lingR=new T.TorusBufferGeometry(.123,.023,3,9))
 const boss=cache.lingB||(cache.lingB=new T.OctahedronBufferGeometry(1,0))
 for(let s of [-1,1]){
  const node=new T.Group()
  node.name='棂星门 · '+(x<0?'西':x?'东':'中')+'门'+(s<0?'左扇':'右扇')
  node.position.set(x+s*q.width,0,-54);campus.add(node);dest=node
  const d=-s*q.width*.5,yc=(bottom+top)*.5
  box(d,yc,0,q.width-.006,h-.026,.114,0x321e1c)
  for(let j=0;j<9;j++){
   let width=(q.width-.057)/9,u=-s*(.029+(j+.5)*width)
   monuments27.skin(1,'45',u,yc,0,width-.005,h-.035,.138,[0x482a26,0x452624,0x422424,0x462824][j%4])
  }
  for(let a of [-1,1]){
   for(let k of [-1,1]){
    monuments27.skin(a,'01z',d+k*(q.width/2-.068),yc,a*.077,.097,h-.01,.043,0x392021)
    monuments27.skin(a,'23z',d,yc+k*(h*.5-.088),a*.083,q.width-.053,.142,.049,0x3d2421)
   }
   for(let yy of [bottom+.29,top-.261,yc]){
    monuments27.skin(a,'z',-s*.169,yy,a*.101,.318,.082,.037,0x252126)
    for(let i=1;i<2;i++)add(boss,-s*(.076+.083*i),yy,a*.121,.019,.019,.011,0xa58346)
   }
   let cx=-s*(q.width-.262),cy=yc+.151
   add(disk,cx,cy,a*.095,.216,.048,.216,0x7a512d,pi/8,pi/2)
   add(disk,cx,cy,a*.129,.194,.034,.194,0xb08c4d,pi/8,pi/2)
   add(boss,cx,cy,a*.173,.125,.137,.094,0xbc9048)
   for(let j=0;j<8;j++){
    let t=j*tau/8
    add(boss,cx+.145*cos(t),cy+.147*sin(t),a*.167,.048,.049,.033,j%2?0xa07b34:0xc4944a)
   }
   for(let v of [-1,1]){
    add(boss,cx+v*.054,cy+.024,.247*a,.031,.027,.018,0x503013)
    monuments27.skin(a,'z',cx+v*.062,cy+.067,a*.244,.097,.021,.02,0xf4cf75,0,0,v*.39)
   }
   add(boss,cx,cy-.034,a*.264,.059,.044,.049,0xeac274)
   add(hoop,cx,cy-.17,a*.267,1,1,1,0xe1b35c)
   add(boss,cx,cy-.297,a*.269,.041,.035,.029,0xf8ce7a)
  }
  // Three stud courses per panel. Hammered heads use the same worn brass as the escutcheon.
  const stud=cache.stud27||(cache.stud27=new T.OctahedronBufferGeometry(1,0))
  for(const t of [-1,1])for(let r of [-1,0,1])for(let k=0;k<3;k++){
   const px=-s*q.width*(.226+.207*k),yy=yc+r*(h*.383)
   add(stud,px,yy,.082*t,.037,.04,.026,0xbc934c)
  }
  const mesh=flush(paintedDoor42(),false);mesh.receiveShadow=true;dest=old
  q.leaves.push({node,side:s})
 }
 moveLing42(q,0)
}

// 棂星门 · 中高两翼低，高坛前后各五级踏步。牌匾按老照片从右向左读。
function ling4(){
 const z=-54,S=[-1,1],teal=0x15443f,vermilion=0x62251f,red=0x812720,navy=0x133a58,
   leaf=0x66977c,bright=0xbf974c,dark=0x242936,ridge=0x444951,cream=0xf3f2e9,grey=0xccccbd
 let rs=12312
 function R(){rs=(Math.imul(1664525,rs)+1013904223)>>>0;return rs/4294967296}
 function tile(w,h,bg){
  const c=document.createElement('canvas');c.width=w;c.height=h
  const a=c.getContext('2d');a.fillStyle=bg;a.fillRect(0,0,w,h);return a
 }
 function patina(a,n,streak){
  const {width:w,height:h}=a.canvas
  for(let i=0;i<n;i++){
   a.fillStyle=R()>.4?'rgba(22,17,9,.14)':'rgba(255,244,206,.13)'
   a.fillRect(R()*w,R()*h,1+R()*streak,1+R()*1.5)
  }
 }
 function ring(a,x,y,r,fill,line,w=2){
  a.beginPath();a.arc(x,y,r,0,tau);a.fillStyle=fill;a.fill()
  if(line){a.lineWidth=w;a.strokeStyle=line;a.stroke()}
 }
 function bloom(a,x,y,r){
  a.save();a.translate(x,y);a.scale(r/50,r/50)
  ring(a,0,0,48,'#0e5147','#efc56d',2.8)
  for(let i=0;i<12;i++){
   a.rotate(pi/6);a.beginPath();a.moveTo(0,0);a.bezierCurveTo(-13,-23,-10,-35,0,-43)
   a.bezierCurveTo(10,-35,13,-23,0,0);a.fillStyle=i%2?'#bb392e':'#1c4975';a.fill()
   a.lineWidth=1.8;a.strokeStyle='#f8da95';a.stroke()
   ring(a,0,-28,2.5,'#bde0c7')
  }
  ring(a,0,0,15,'#cf512f','#f9dc82');ring(a,0,0,8,'#f6c661')
  a.restore()
 }
 function frame(a,inset,color,weight){
  a.strokeStyle=color;a.lineWidth=weight;a.strokeRect(inset,inset,a.canvas.width-2*inset,(a.canvas.width===1024?384:a.canvas.height)-2*inset)
 }
 // Traced on the 590 x 423 gate photograph. The left glyph appears narrow
 // and leans sharply right. The right one has the broad traditional hand.
 // Retain its joined strokes, lifted tips and uneven baseline at this scale.
 function goldScript43(group,y,zFront){
  const strokes=[
   [ // 星 — tapering folded 日, linked to the long base of 生.
    'M221.2 128.3 Q221.1 126.1 223.8 128.2 C226.6 130.8 226.3 135.3 230.5 139.9 Q230.4 142.4 228.8 142.3 C225.3 140.3 222.6 133.1 221.2 128.3',
    'M224.1 133.6 C230.5 130.9 235.6 124.4 241.6 123.3 Q246.5 122.4 247.2 125.7 C243.1 130.6 241.4 134.5 237.4 141.3 L234.1 145.5 Q232.4 146.2 232.5 144.7 C234.5 139.3 238.6 133.6 240.9 127.7 Q235.3 129.1 230.1 132.9 Q226.6 135.3 224.1 133.6',
    'M225.5 138.3 C230.3 137.9 232.1 133.5 236.6 133.3 Q238.1 133.0 238.2 134.7 Q233.9 138.7 227.2 139.7',
    'M227.6 142.4 Q233.9 139.3 238.9 139.3 C241.1 140.3 240.4 142.3 237.3 142.5 L229.2 144.7',
    'M226.2 142.2 C227.4 146.3 222.4 150.0 214.1 151.8 Q215.3 149.9 219.1 147.9 C222.4 145.9 223.6 142.3 226.2 142.2',
    'M220.9 150.6 Q227.7 149.1 233.7 146.2 C238.3 144.9 241.2 145.2 242.8 148.3 Q243.0 149.8 240.1 149.8 C233.6 149.8 224.4 154.0 220.9 150.6',
    'M227.5 154.6 C231.1 152.7 235.1 151.8 239.8 152.4 Q242.6 154.3 239.5 155.8 C235.1 156.8 233.7 157.4 228.7 158.1 Q225.0 157.0 227.5 154.6',
    'M233.8 144.8 C237.8 145.9 237.4 149.9 236.8 154.7 Q235.5 160.5 233.7 166.4 L230.0 167.2 C231.4 160.3 233.2 153.7 232.5 151.3 Q231.6 145.6 233.8 144.8',
    'M213.8 168.4 C215.6 166.7 216.1 167.6 220.4 167.0 C232.4 165.3 242.8 162.9 249.7 163.5 C254 164.1 256.6 166.8 254.8 169.7 Q253.9 171.0 249.9 169.5 C242.8 166.9 230.4 166.7 222.8 171.0 Q217.4 173.2 213.8 168.4'
   ],[ // 棂 — long upright 木 and the dense traditional right-hand component.
    'M290.7 142.4 C297.5 142.5 307.6 136.4 315.3 134.6 C319.2 133.3 322.8 132.3 324.5 134.1 Q324.8 136.3 319.2 137.8 C309.7 140.2 304.6 142.3 296.7 145.9 Q293.1 147.4 290.7 142.4',
    'M308.6 122.6 Q315.6 123.4 312.8 131.7 C312.1 144.4 314.4 157.3 312.7 168.6 C312.7 172.1 309.5 174.9 308.0 171.1 Q306.6 168.8 307.2 164.9 C309.1 155.1 309.5 141.8 308.6 132.7 C308.6 127.5 306.5 124.2 308.6 122.6',
    'M306.5 140.1 C306.3 145.3 293.4 151.5 290.8 157.9 C298.1 154.2 309.5 150.1 312.8 142.2 Q311.6 138.1 306.5 140.1',
    'M311.2 144.9 Q315.6 145.5 317.8 149 C317.3 154.7 312.5 151.6 310.2 146.2',
    'M327.1 125.8 C329.7 124.1 332.3 121.8 335.6 120.8 Q341.6 121.8 337.3 124.8 Q331.6 127.0 327.1 125.8',
    'M323.7 130.1 Q326.1 129.8 325.8 134.1 C324.9 138.8 318.4 139.0 318.9 136.7 Q322.1 134.3 323.7 130.1',
    'M323.2 132.9 C330.8 130.4 339.2 127.7 345.6 126.6 Q351.1 127.2 350.4 131.1 C348.0 132.2 345.1 132.9 341.1 134.1 L344.6 129.7 Q334.1 131.2 324.2 135.7',
    'M334.8 130 Q338.2 128.8 338.1 134.1 L336.1 146.3 Q333.9 150.5 332.0 146.9 Q333.5 137.9 333.2 132.4',
    'M324 138 Q328.6 134.6 330.3 135.9 Q332.8 138.9 327.5 139.5',
    'M340.0 136.5 Q343.4 133.9 346.2 135.6 Q348.7 138.6 343.6 138.3',
    'M320.6 143.6 Q323.8 142.0 327.2 143.2 L330.0 142.5 Q331.8 143.6 330.6 147.9 Q326.3 151.3 322.0 148.5 M324.7 145.1 L325.5 147.6 L328.0 147.0 L327.9 145',
    'M339.4 142.7 L345.5 141.4 Q349.2 139.9 348.2 144.7 Q346 149.4 340.2 147.5 M342.4 144.0 L343.0 146.1 L345.6 145.3 L345.7 143.0',
    'M322.6 152.4 Q330.1 152.8 339.0 148.0 C343.0 147.1 344.8 148.3 345.2 150.0 Q338.9 151.1 329.6 155.0 Q325.3 156.3 322.6 152.4',
    'M329.7 153.7 Q333.2 155.2 329.0 158.4 L320.6 162.9 C322.9 159.0 325.2 155.6 329.7 153.7',
    'M338.8 152.9 C341.0 151.6 344.3 152.5 346.5 156.4 Q347.9 160.4 344.6 159.3 Q341.2 157.6 338.8 152.9',
    'M333.4 150.7 Q337.3 149.6 336.9 154.5 L336.4 166.3 L332.0 167.2 Q332.9 160.3 333.4 150.7',
    'M317.4 169.3 C326.1 168.5 338.5 163.8 346.0 163.1 Q351.3 163.1 351.1 166.3 C347.6 168.2 344.1 166.5 337.7 167.0 C331.9 167.2 324.8 170.7 319.5 171.2'
   ]
  ]
  const relief=new T.Group()
  relief.name='棂星门 · 依匾临写的金字'
  relief.position.set(0,y,zFront)
  relief.scale.x=1/group.scale.x
  group.add(relief)
  const gold=new T.MeshPhongMaterial({color:0xf9cd79,emissive:0x3e331c,shininess:31,specular:0xffefc1})
  const depth=new T.MeshPhongMaterial({color:0xb07639,emissive:0x302517,shininess:27,specular:0xedd6ae})
  const shade=new T.MeshBasicMaterial({color:0x050504,transparent:true,opacity:.67,depthWrite:false})
  for(let i=0;i<2;i++){
   const shapes=[]
   for(let data of strokes[i]){
    const tok=data.match(/[MLQC]|[0-9.]+/g)
    const x=()=>(Number(tok.shift())-282.4)*.01535
    const y=()=> (146.4-Number(tok.shift()))*.01524
    let sh,pen
    while(tok.length){
     switch(tok.shift()){
      case 'M':
       if(!sh){sh=pen=new T.Shape();shapes.push(sh)}
       else{pen.closePath();pen=new T.Path();sh.holes.push(pen)}
       pen.moveTo(x(),y());break
      case 'L':pen.lineTo(x(),y());break
      case 'Q':pen.quadraticCurveTo(x(),y(),x(),y());break
      case 'C':pen.bezierCurveTo(x(),y(),x(),y(),x(),y());break
     }
    }
    pen.closePath()
   }
   const g=new T.ShapeBufferGeometry(shapes,4)
   g.clearGroups()
   const letter=new T.Mesh(g,gold);letter.name=['星','棂'][i]+' · 题字'
   letter.position.z=.014;relief.add(letter)
   const ink=new T.Mesh(g,shade)
   ink.position.set(.022,-.032,.005);relief.add(ink)
  }
  // Folded silk rosette and two lengths of pleated fabric hung from the beam.
  const coords=[],colours=[],indices=[]
  function cloth(n,m,fn){
   const first=coords.length/3
   for(let j=0;j<=m;j++)for(let i=0;i<=n;i++){
    let [a,b,c,v]=fn(i/n,j/m);coords.push(a,b,c)
    colours.push(.86*v,.063*v+.005,.048*v+.014)
    if(i*j){
     const k=first+j*(n+1)+i
     indices.push(k-n-2,k-n-1,k,k-n-2,k,k-1)
    }
   }
  }
  for(let k=0;k<6;k++)cloth(32,2,(a,b)=>{
   const t=a*tau,r=(.023+.060*k+.091*b)*(1+.104*cos(10*t+1.5*b+k)+.091*sin(4*t+k))
   const fold=.5+.5*sin(t*10+1.7*b+k)
   return [-.036+r*cos(t),.496+.61*r*sin(t),.258-.028*k+fold*.07+.041*b,.46+.39*b+.17*fold]
  })
  for(let s of [-1,1]){
   cloth(12,4,(u,v)=>{
    const fold=sin(v*14.8+u*3)
    return [s*(.17+2.3*u),.609-.125*sin(u*pi)-.044*u+.13*(v-.5),.115-.024*u+.021*fold,.64+.206*fold]
   })
   for(let j=0;j<2;j++)cloth(8,4,(u,v)=>{
    const fold=sin(15*v+.63+u*4.5+j)
    return [s*(2.37+.23*u*(j?1:-1)+.105*sin(u*7)+.19*(v-.5)),.53-u*(.78+.19*j+.093*sin(v*4)),.084+.037*fold+.06*sin(u*8+j),.72+.26*fold]
   })
  }
  const g=new T.BufferGeometry()
  g.addAttribute('position',new T.Float32BufferAttribute(coords,3))
  g.addAttribute('color',new T.Float32BufferAttribute(colours,3));g.setIndex(indices);g.computeVertexNormals()
  const silk=new T.Mesh(g,new T.MeshPhongMaterial({vertexColors:T.VertexColors,side:T.DoubleSide,emissive:0x2c0304,shininess:12,specular:0x51180c}))
  silk.name='棂星门 · 绸花与飘带';relief.add(silk)
 }
 function ebony43(){
  const a=tile(1024,512,'#18151c')
  const grain=a.createLinearGradient(0,0,0,512)
  for(let [u,c] of [[0,'#112039'],[.51,'#204476'],[.91,'#152e54'],[1,'#111b32']])grain.addColorStop(u,c)
  a.fillStyle=grain;a.fillRect(0,0,1024,512)
  for(let i=0;i<1100;i++){
   a.fillStyle=R()<.5?'rgba(12,8,3,.078)':'rgba(135,88,42,.026)'
   a.fillRect(-100+R()*1100,R()*512,18+R()*305,1+R()*1.55)
  }
  for(let s of S)for(let t of S){
   a.save();a.translate(s===1?0:1024,t===1?0:512);a.scale(s,t)
   a.strokeStyle='#563b27';a.lineWidth=3
   a.beginPath();a.moveTo(19,70);a.lineTo(19,18);a.lineTo(89,18);a.lineTo(89,36)
   a.lineTo(42,36);a.lineTo(42,62);a.lineTo(67,62);a.lineTo(67,35);a.stroke()
   ring(a,28,27,4,'#7d573c');a.restore()
  }
  patina(a,4900,25)
  return a
 }

 function lacquer(){
  const a=tile(1024,512,'#112749');a.scale(1,512/384)
  let g=a.createLinearGradient(0,0,0,384)
  g.addColorStop(0,'#0c162e');g.addColorStop(.55,'#142d59');g.addColorStop(1,'#101f32');a.fillStyle=g;a.fillRect(0,0,1024,384)
  frame(a,6,'#7a532c',12);frame(a,20,'#efc880',5);frame(a,29,'#8b6736',3)
  for(let x of [50,974])for(let y of [50,334])bloom(a,x,y,29)
  for(let x of [50,974])for(let y=91;y<315;y+=26)ring(a,x,y,4,'#e4bd70')
  for(let i=0;i<2;i++){
   const ch='凤启'[i],x=512+(i-.5)*384
   a.textBaseline='middle';a.textAlign='center';a.font='bold 262px "STKaiti","Kaiti SC","KaiTi","Songti SC",serif'
   a.fillStyle='#744324';a.fillText(ch,x+4,205)
   let t=a.createLinearGradient(0,50,0,310)
   t.addColorStop(0,'#de9b40');t.addColorStop(.3,'#ffdf8d');t.addColorStop(.67,'#edb54c');t.addColorStop(1,'#bd8032')
   a.fillStyle=t;a.fillText(ch,x,199)
  }
  patina(a,3500,16);return a
 }
 function painting(){
  const a=tile(1024,128,'#173952')
  for(const s of [-1,1]){
   a.save();a.translate(512,64);a.scale(s,1)
   for(const t of [-1,1]){
    a.save();a.scale(1,t)
    a.fillStyle='#205447';a.fillRect(0,-64,512,14);a.fillStyle='#f8dca0';a.fillRect(0,-54,512,3)
    for(let i=0;i<9;i++){a.fillStyle=i%2?'#b64431':'#90c1a4';a.fillRect(40*i,-63,34,5)}
    a.lineWidth=3;a.strokeStyle='#efc572';a.beginPath();a.moveTo(33,-27)
    for(let i=0;i<4;i++)a.bezierCurveTo(106*i+61,-66,106*i+92,15,106*i+139,-29)
    a.stroke()
    a.restore()
   }
   a.restore()
  }
  for(let i=-4;i<=4;i++){
   bloom(a,512+i*106,64,i%2?31:48)
   for(let dy of [-1,1])ring(a,512+i*106-53,64+dy*32,5,'#e1b25c')
  }
  patina(a,2500,12);return a
 }
 const panels=[]
 const work=new T.Group();work.name='棂星门 · 三间门楼与彩绘斗拱';work.scale.x=.763;campus.add(work)
 let late=true
 function face(a,lit=true){
  const tex=new T.CanvasTexture(fcStatic20(a.canvas));tex.anisotropy=4
  const mat=lit?new T.MeshLambertMaterial({map:tex,emissive:0x12110a}):new T.MeshBasicMaterial({map:tex})
  const target=late?work:campus
  const p=[],uv=[],n=[],ix=[];panels.push(()=>{
   let g=new T.BufferGeometry()
   for(let [k,arr,d] of [['position',p,3],['uv',uv,2],['normal',n,3]])g.addAttribute(k,new T.Float32BufferAttribute(arr,d))
   g.setIndex(ix);const mesh=new T.Mesh(g,mat);mesh.receiveShadow=lit;target.add(mesh)
  })
  return function(x,y,d,w,h,s=1,top=false){
   const i=p.length/3
   for(let [u,v] of [[0,0],[1,0],[1,1],[0,1]]){
    p.push(x+s*w*(u-.5),top?y:y+h*(v-.5),top?d+h*(.5-v):d);n.push(0,top?1:0,top?0:s);uv.push(u,v)
   }
   ix.push(i,i+1,i+2,i+2,i+3,i)
  }
 }
 const paint=face(painting())
 const medallion=tile(128,128,'#1c4f46');bloom(medallion,64,64,60);const rosette=face(medallion)
 late=false
 const carved=tile(512,256,'#dddcd5')
 frame(carved,9,'#b8b8af',8);frame(carved,18,'#f6f5ed',6);frame(carved,24,'#c7c9c3',5)
 for(let i=0;i<16;i++){
  carved.save();carved.translate(256,128);carved.rotate(pi*i/8);carved.beginPath()
  carved.moveTo(0,0);carved.bezierCurveTo(-22,-43,-10,-82,0,-92)
  carved.bezierCurveTo(10,-82,22,-43,0,0)
  carved.lineWidth=8;carved.strokeStyle='#c2c2b7';carved.stroke()
  carved.translate(-2,-1);carved.lineWidth=3;carved.strokeStyle='#efefe8';carved.stroke();carved.restore()
 }
 for(let x of [96,416])for(let i=0;i<3;i++)ring(carved,x,128,56-12*i,'#deded7','#bfc0b8',3)
 patina(carved,3500,3);const relief=face(carved)
 const granite=tile(512,256,'#b6b4ad');patina(granite,25000,2)
 for(let y of [220,228,236]){granite.fillStyle='#989890';granite.fillRect(0,y,512,3)}
 const step=face(granite)
 flush()
 // One paved altar, with five granite risers on its north and south sides.
 const height=1.084,platform=12.1,halfDepth=3.68,stair=2.36
 const previous=dest
 const bushGeo=new T.OctahedronBufferGeometry(1,0)
 const brick=tile(1024,1024,'#a98277')
 for(let j=0;j<36;j++)for(let k=-1;k<18;k++){
  let x=(k+(j%2)*.5)*1024/18,y=j*1024/36
  brick.fillStyle=['#c09589','#c39e8d','#bb8e85','#ba9288','#bc9487','#be9a8d'][Math.floor(6*R())]
  brick.fillRect(x+1,y+.8,55.8,27.8)
  brick.fillStyle='#d8b2a35e';brick.fillRect(x+2,y+1,54,.94)
 }
 patina(brick,75000,2)
 const tiles=new T.CanvasTexture(fcStatic20(brick.canvas));tiles.wrapS=tiles.wrapT=T.RepeatWrapping;tiles.repeat.set(4,1.11);tiles.anisotropy=4
 const square=new T.Mesh(new T.PlaneBufferGeometry(25.72,7.48,28,12),new T.MeshLambertMaterial({map:tiles}))
 square.rotation.x=-pi/2;square.position.set(0,.026,-46.86);square.receiveShadow=true;campus.add(square)
 // The stone riser courses have staggered vertical seams and a pronounced coping.
 for(let j=0;j<5;j++){
  const h=[.233,.31,.204,.103,.218][j],y=[.116,.388,.645,.7985,.959][j]
  const w=platform*2+[0,-.26,-.26,-.08,.064][j],d=2*halfDepth+[.012,-.153,-.153,-.06,.025][j]
  const n=5
  for(let k=0;k<n;k++){
   box((k-(n-1)/2)*w/n,y,z,w/n-.009,h-.006,d, [0x777575,0x858482,0x8e8a87,0x6d6b67,0xa29e99][j])
  }
 }
 for(let k=0;k<16;k++)for(let j=0;j<6;j++){
  const dx=(k-7.5)*1.509,dz=z+(j-2.5)*1.221
  step(dx,1.067,dz,1.501,1.216,1,true)
 }
 function post(x,d){
  monuments27.skin(1,'0145',x,1.492,d,.227,.86,.226,cream);monuments27.skin(1,'01245',x,1.146,d,.283,.156,.29,grey)
  box(x,1.878,d,.274,.073,.274,0xd6d5ca)
  add(bushGeo,x,2.039,d,.152,.168,.152,cream)
 }
 for(let s of S){
  for(let j=0;j<5;j++){
   let d=z+s*(5.93-.5*j),y=.028+.176*(j+1)-.014
   box(0,y*.5,d,stair*2,y,.502,0x84827f)
   box(0,y-.039,d+.012*s,stair*2,.075,.537,0xadaaa5)
   for(let k=-1;k<=1;k++)step(k*1.571,y+.001,d+.012*s,1.565,.527,1,true)
   box(0,y-.092,d+.258*s,stair*2,.017,.018,0x655f59)
  }
  for(let a of S){
   const x=a*2.52
   wall(a*7.32,z+s*3.509,9.704,.333)
   wall(x,z+s*4.89,.32,2.816)
   const halfX=7.345,d=z+s*3.46
   box(a*halfX,1.155,d,9.54,.19,.34,grey)
   box(a*halfX,1.688,d,9.54,.121,.24,cream)
   for(let i=0;i<=5;i++){
    post(a*(2.58+1.875*i),d)
    if(i===5)continue
    const xx=a*(3.518+1.875*i)
    monuments27.skin(s,'23z',xx,1.361,d,1.684,.307,.164,cream)
    relief(xx,1.373,d+s*.087,1.506,.251,s)
    for(let u of [-1,0,1])monuments27.skin(s,'0145',xx+u*.58,1.581,d,.083,.204,.136,cream)
   }
   // Sloped balustrade carved from solid stone, not a tall hand rail.
   box(x,.646,z+s*4.932,.374,.467,2.804,0xbfbdb6,0,s*.34)
   box(x,.94,z+s*4.931,.319,.173,2.928,cream,0,s*.34)
   box(x,.512,z+s*4.932,.38,.123,2.845,0x9c9a95,0,s*.34)
   for(let j=0;j<9;j+=2){
    const y=.145+.106*j,v=z+s*(6.158-j*.303)
    box(x,y/2,v,.369,y,.511,0xaaa8a5)
    add(new T.IcosahedronBufferGeometry(1,0),x,.543+.106*j,v,.088,.055,.157,j%2?grey:cream,0,s*.34)
   }
   box(x,.272,z+s*6.288,.433,.517,.263,0xc4c2ba)
  }
 }
 for(let s of S){
  // A freestanding screen wall with white lime render and a capped tile ridge.
  const x=s*9.457
  wall(s*11.955,z,.291,7.38)
  for(let k of [-1,1]){
   for(let i=0;i<2;i++)post(s*11.955,z+k*(1.59+1.78*i))
   box(s*11.955,1.309,z+k*2.046,.207,.47,2.69,cream)
   box(s*11.955,1.686,z+k*2.046,.223,.121,2.69,cream)
  }
  box(x,2.896,z,4.589,3.648,.626,0x3b414c)
  wall(x,z,4.589,.624)
  for(let k of S){
   monuments27.skin(k,'0123z',x,2.759,z+k*.325,3.602,2.76,.062,0xe2e2da)
   monuments27.skin(k,'z',x,2.759,z+k*.36,3.465,2.653,.032,0xfaf9ef)
   box(x,1.251,z+k*.23,4.69,.356,.364,0x545358)
   for(let i=0;i<9;i++){
    let xx=x+(i-4)*.536
    monuments27.skin(k,'23z',xx,4.536,z+k*.353,.537,.146,.903,0x494f59,0,k*.545)
    add(cache.lingTile||(cache.lingTile=new T.CylinderBufferGeometry(1,1,1,4)),xx,4.604,z+k*.353,.073,.902,.073,0x65676c,0,pi/2+k*.545)
   }
  }
  box(x,4.854,z,4.89,.224,.36,0x323946)
  box(x,5.006,z,4.97,.095,.385,0x595d63)
  // Broad fluted planters, under topiary trimmed into balls.
  const xx=s*11.6,d=-46.934
  cyl(xx,.451,d,.734,.596,.836,0x968472,32)
  for(let j=0;j<28;j+=2)box(xx+.654*sin(j*pi/14),.433,d+.654*cos(j*pi/14),.064,.782,.052,0xb6a089,j*pi/14,.147)
  cyl(xx,.882,d,.761,.753,.121,0xb5a08f,32)
  cyl(xx,.951,d,.688,.69,.032,0x443125,32)
  cyl(xx,1.421,d,.081,.145,1.024,0x4a392c,10)
  wall(xx,d,1.374,1.318)
 }
 flush()
 late=true;dest=work
 for(let x of [-8.9,-3.3,3.3,8.9])for(let s of S){
  const d=z+1.73*s
  wall(x*.763,d,.63,.82);box(x,1.077,d,.86,.274,.86,0xb1b3af)
  cyl(x,1.286,d,.476,.519,.155,0x888e91,8);cyl(x,1.42,d,.423,.469,.14,0xc1c0ba,8)
  cyl(x,3.289,d,.317,.355,3.63,vermilion,12)
  cyl(x,1.603,d,.36,.36,.245,0x203032,8)
  for(let i of [0,1,2])cyl(x,4.64+i*.136,d,.333,.333,.147,[teal,bright,navy][i],8)
  for(let k of S){
   box(x+k*.553,4.867,d,.994,.138,.31,teal,0,0,k*.61)
   box(x+k*.553,4.96,d,.994,.071,.39,bright,0,0,k*.61)
   box(x+k*.43,4.934,d,.19,.44,.43,navy)
  }
  box(x,5.13,d,.91,.32,.89,teal);box(x,5.27,d,1.06,.12,1.02,red)
 }
 for(let a of S)for(let b of S){
  let x=a*(6.1+b*2.20)
  wall(x*.763,z,.167,3.29);box(x,3.043,z,.184,4.19,3.51,0x43241e)
  for(let h of [1.33,2.55,4.46])box(x,h,z,.212,.16,3.44,0x602622)
  for(let j=-5;j<=5;j++)box(x,3.19,z+j*.287,.203,3.54,.042,0x773327)
 }
 for(let x of [-8.9,-3.3,3.3,8.9]){
  box(x,5.49,z,.53,.652,4.21,teal);box(x,5.862,z,.56,.1,4.32,red)
 }
 // Continuously curved tiled roofs with a row of tubular caps and flaring corners.
 const p=[],normals=[],tints=[],ids=[]
 function vertex(x,y,d,n,col,b){
  const c=new T.Color(col);p.push(x,y,d);normals.push(n.x,n.y,n.z);tints.push(c.r*b,c.g*b,c.b*b)
 }
 function roof(x,level,width,length,mast,center){
  const height=(u,t)=>level+mast*(1-t)*(1-t*.71)+Math.pow(Math.abs(u),7)*(.20+.57*t*t)
  const count=center?21:17
  for(let s of S){
   // Painted timber rafters beneath the sweep of the tiles
   for(let j=0;j<count;j++){
    let u=2*(j+.5)/count-1
    for(let k=0;k<2;k++){
     let f=k/2,t=(k+1)/2,a=height(u,f),b=height(u,t),q=x+width*.5*u
     monuments27.skin(s,j===0||j===count-1?'013':'3',q,(a+b)/2-.154,z+s*length*(f+t)/2,width/count*1.02,.202,Math.hypot(length/2,b-a)+.02,0x40322f,0,s*Math.atan2(a-b,length/2))
    }
    const xx=x+width*.5*u,eave=height(u,1)
    monuments27.skin(s,'013z',xx,eave-.212,z+s*(length-.18),width/count*.77,.161,.51,j%3?teal:navy)
    monuments27.skin(s,'z',xx,eave-.227,z+s*(length+.089),.116,.105,.055,leaf)
   }
   for(let j=0;j<=count;j++){
    const u=2*j/count-1,q=x+width*.5*u,gloss=.85+.27*R()
    for(let k=0;k<=5;k++){
     let t=k/5,y=height(u,t),d=z+s*t*length
     const slope=(mast*(1.71-1.42*t)-1.14*t*Math.pow(Math.abs(u),7))/length
     if(j<count){
      const u2=u+2/count,n=vec(0,1,s*slope).normalize()
      vertex(q,y,d,n,dark,gloss);vertex(q+width/count,height(u2,t),d,n,dark,gloss)
     }
     const start=p.length/3
     for(let a=0;a<=2;a++){
      const ang=pi*a/2,ca=cos(ang),sa=sin(ang),n=vec(ca,sa,s*sa*slope).normalize()
      vertex(q+.071*ca,y+.083*sa-.004,d,n,0x464b52,gloss*(k%2?.93:1))
     }
     if(k){
      const prev=start-(j<count?5:3)
      if(j<count){
       if(s===1)ids.push(prev-2,start-2,prev-1,prev-1,start-2,start-1)
       else ids.push(prev-2,prev-1,start-2,prev-1,start-1,start-2)
      }
      for(let l=0;l<2;l++){
       if(s===1)ids.push(prev+l,prev+l+1,start+l,prev+l+1,start+l+1,start+l)
       else ids.push(prev+l,start+l,prev+l+1,prev+l+1,start+l,start+l+1)
      }
     }
    }
    const d=z+s*length
    add(bushGeo,q,height(u,1)-.025,d,.10,.101,.068,ridge)
    add(bushGeo,q,height(u,1)-.025,d+s*.055,.078,.078,.033,0x292e37)
   }
  }
  box(x,level+mast+.098,z,width+.21,.286,.39,dark)
  box(x,level+mast+.202,z,width+.26,.079,.46,ridge)
  for(let s of S){
   let a=x+s*width*.5,b=level+mast+.212
   box(a,b+.145,z,.26,.49,.38,ridge,0,0,-s*.295)
   box(a+s*.048,b+.35,z,.33,.15,.46,dark)
   add(bushGeo,a+s*.112,b+.494,z,.147,.207,.191,ridge)
   add(bushGeo,a-s*.108,b+.325,z,.184,.194,.161,ridge)
   for(let j=0;j<4;j++)add(bushGeo,a-s*(.22+j*.107),b+.345-j*.063,z,.126,.127,.116,dark)
   for(let f of S){
    box(a,level+.913,z+f*length,.138,.44,.148,dark,f*pi/7,-f*.49)
    add(bushGeo,a,level+1.126,z+f*(length+.089),.092,.092,.113,ridge)
    // Hanging bronze chime and clapper under the return of the eave.
    add(bushGeo,a-s*.092,level-.174,z+f*(length-.11),.041,.062,.041,0xc29e5b)
    box(a-s*.092,level-.311,z+f*(length-.11),.068,.181,.017,0x518476,.37*f,.05,s*.09)
    box(a-s*.092,level+.255,z+f*(length-.11),.018,.604,.018,0x5e5037)
    cyl(a-s*.092,level-.043,z+f*(length-.11),.057,.129,.16,0x92784b)
   }
  }
 }
 for(let part of [-1,0,1]){
  const x=part*6.1,w=part?5.6:6.6,level=part?7.06:8.26,steps=part?3:6,d=part?3.18:3.62
  const span=part?6.85:8.10
  for(let s of S){
   const f=z+1.73*s
   box(x,5.41,f,w,.654,.60,teal)
   box(x,5.123,f,w,.104,.68,0x1c593f)
   box(x,5.87,f,w,.212,.79,red)
   for(let yy of [5.16,5.713])box(x,yy,f+.34*s,w,.045,.066,bright)
   paint(x,5.443,f+.366*s,w-.15,.489,s)
   for(let a of S){
    const col=x+a*(w/2-.14)
    box(col,5.44,f+.38*s,.414,.51,.104,teal)
    rosette(col,5.44,f+.44*s,.408,.421,s)
   }
   const subdivisions=part?4:5
   for(let j=0;j<=subdivisions;j++){
    const col=x+(j/subdivisions-.5)*(w+.26)
    for(let k=0;k<steps;k++){
     const y=6.023+.333*k,depth=f+s*(k*.165+.262),w0=k%2?.63:.49
     monuments27.skin(s,'013z',col,y,depth-s*.31,w0,.147,.68,k%2?navy:teal)
     monuments27.skin(s,'013z',col,y+.133,depth-s*.26,.227,.142,.92,k%2?red:teal)
     monuments27.skin(s,'3z',col,y+.195,depth+.205*s,.29,.043,.131,bright)
     rosette(col,y+.125,depth+.204*s,.177,.139,s)
     for(let b of S)monuments27.skin(s,'3z',col+b*.202,y+.127,depth-s*.041,.334,.099,.184,k%2?teal:red,0,0,b*.43)
    }
   }
   const p0=6.023+.333*(steps-1)
   for(let h=0;h<steps;h++){
    const yy=6.08+h*.333
    box(x,yy,f+s*(.165*h-.023),w+.43,.072,.149,h%2?leaf:0xd09f5c)
    if(s===1)for(let a of S)box(x+a*(w*.5-.032),yy,z,.36,.138,3.52+.33*h,h%2?teal:vermilion)
   }
   box(x,p0+.255,z+s*(d-.77),w+.61,.134,.43,red)
   box(x,p0+.365,z+s*(d-.663),w+.695,.125,.451,teal)
   for(let a of S){
    const b=x+a*w*.49
    box(b,p0+.43,z+s*(d-.372),.235,.527,.719,teal,0,s*.22)
    box(b,p0+.399,z+s*(d-.08),.275,.131,.397,red)
    rosette(b,p0+.40,z+s*(d+.127),.132,.129,s)
   }
   if(!part&&s>0){
    const q=z+2.67
    for(let a of S)box(a*1.3,6.67,z+2.64,.162,.91,.44,0x603328)
    if(s>0){
     const cy=5.655
     box(0,cy,q,4.806,1.536,.249,0x251819)
     box(0,cy,q+.132,4.72,1.458,.071,0x352225)
     box(0,cy,q+.168,4.622,1.391,.039,0x18141a)
     // Patinated double reveal catches light around the old blue plaque.
     for(let sgn of S){
      box(0,cy+sgn*.669,q+.204,4.56,.017,.019,0xb79550)
      box(sgn*2.257,cy,q+.205,.021,1.346,.019,0xb79550)
     }
     for(let t of S){
      box(0,cy+t*.709,q+.194,4.76,.047,.062,0x432d26)
      box(t*2.321,cy,q+.194,.063,1.42,.064,0x432d26)
     }
     face(ebony43(),false)(0,cy,q+.191,4.595,1.38)
     goldScript43(work,cy-.049,q+.192)
    }
   }
  }
  box(x,6.024,z,w,.183,3.19,0x78372c)
  for(let j=-3;j<=3;j++){
   monuments27.skin(1,'013',x+j*w/7,5.929,z,.119,.111,3.24,0xc25233)
   for(let k of S)monuments27.skin(k,'3z',x+j*w/7,5.876,z+k*1.15,.145,.081,.43,teal)
  }
  roof(x,level,span,d,part?1.77:1.985,!part)
 }
 flush()
 const g=new T.BufferGeometry()
 for(let [name,data] of [['position',p],['normal',normals],['color',tints]])g.addAttribute(name,new T.Float32BufferAttribute(data,3))
 g.setIndex(ids)
 const m=new T.Mesh(g,new T.MeshLambertMaterial({vertexColors:T.VertexColors,side:T.DoubleSide}))
 m.castShadow=m.receiveShadow=true;m.name='棂星门 · 筒瓦';work.add(m)
 dest=previous
 for(let init of panels)init()
 // The painted jambs continue from the door plane to the front and rear columns.
 for(let s of S){
  for(let u of [2.488,6.796]){
   const span=u<4?.82:.775
   wall(s*u,z,span,.344)
   box(s*u,3.156,z,span,4.192,.474,0x412425)
   box(s*u,3.094,z,span*.24,3.957,.491,0x362326)
  }
 }
 box(0,5.084,z,4.34,.35,.81,0x372626)
 for(let x of [-4.655,4.655])box(x,5.088,z,3.98,.35,.81,0x3d2723)
 flush()
 doorBay42(0,4.126,true)
 for(let s of S)doorBay42(s*4.655,3.352,false)
}

;
'use strict'
const lake4={surface:null,dirty:true,last:-1,level:.315,eye:vec(),face:new T.Quaternion(),mirror:new T.PerspectiveCamera(),texture:new T.Matrix4()}
function pondWater4(){
 const l=lake4;
 const aoLotus=genTex4(mobile?512:1024,(a,n)=>{
  a.fillStyle='white';a.fillRect(0,0,n,n);
  const scale=n/20;
  for(const [dx,dy,r,h] of [[0.4161, -8.2902, 0.3116, 0.3218], [-1.8224, -8.4259, 0.1825, 0.0184], [-0.0565, -8.1183, 0.3883, 0.1034], [-1.5374, -6.7512, 0.2586, 0.0814], [-0.4088, -8.8469, 0.2004, 0.0275], [0.3439, -6.5299, 0.3784, 0.142], [-0.2356, -7.0514, 0.2326, 0.1426], [0.4274, -7.2445, 0.2019, 0.1177], [-0.5377, -8.3226, 0.2665, 0.2247], [-1.14, -9.0096, 0.3762, 0.0607], [-1.8344, -7.7541, 0.2208, 0.0284], [-0.1689, -7.3476, 0.1873, 0.4403], [-0.624, -6.2949, 0.3685, 0.0964], [-1.1793, -7.886, 0.3835, 0.0429], [1.2062, -7.8041, 0.3718, 0.0067], [-0.7619, -7.0407, 0.2901, 0.0309], [0.7439, -6.9388, 0.3018, 0.1329], [-0.9315, -6.644, 0.2541, 0.0254], [0.5804, -7.8764, 0.1756, 0.0431], [-1.4553, -6.4417, 0.1994, 0.0427], [0.6852, -8.8083, 0.2559, 0.049], [0.1788, -8.6591, 0.2717, 0.0856], [-4.4387, -5.8343, 0.1837, 0.2483], [-4.9748, -3.9347, 0.3149, 0.0517], [-5.996, -3.8757, 0.31, 0.309], [-6.2531, -4.4958, 0.3038, 0.4058], [-5.0704, -5.9645, 0.3476, 0.1529], [-6.4247, -5.1303, 0.3383, 0.3372], [-4.2576, -3.2345, 0.3751, 0.0484], [-5.4855, -6.5432, 0.2202, 0.0924], [-5.4916, -4.5096, 0.274, 0.1413], [-6.5922, -5.879, 0.3074, 0.2514], [-5.3016, -3.2354, 0.2749, 0.1219], [-4.3376, -6.6461, 0.2264, 0.1276], [-3.7047, -5.6153, 0.2122, 0.4202], [-6.1146, -6.0872, 0.4038, 0.2053], [-5.124, -6.8468, 0.3516, 0.2608], [-4.0434, -4.754, 0.1821, 0.0638], [-5.135, -6.3488, 0.193, 0.0378], [-6.082, -3.0612, 0.3007, 0.0626], [-4.0107, -5.4853, 0.2608, 0.018], [-4.3033, -3.8545, 0.2128, 0.1465], [-3.3845, -5.1303, 0.2285, 0.2927], [-3.7486, -3.9204, 0.231, 0.2642], [-5.7897, -6.9916, 0.2241, 0.41], [-4.676, -4.786, 0.2968, 0.0228], [-6.874, -3.9124, 0.4045, 0.0259], [-7.3562, -5.0169, 0.4041, 0.1352], [-5.7122, -5.071, 0.2276, 0.2538], [-4.4845, -4.3316, 0.1969, 0.0393], [-7.225, -5.4421, 0.2291, 0.4543], [-6.3893, -3.9914, 0.2521, 0.1207], [-4.8755, -3.128, 0.2623, 0.3013], [-5.471, -5.8359, 0.1824, 0.0188], [-6.9621, -4.6274, 0.374, 0.0964], [-4.5742, -6.1297, 0.2276, 0.2346], [-5.4847, -4.0352, 0.3758, 0.1398], [-4.8141, -5.2795, 0.3107, 0.0291], [-5.4318, -5.1224, 0.1763, 0.0452], [-5.1512, -4.6067, 0.1845, 0.0926], [-5.5121, -2.8575, 0.3472, 0.2553], [-7.5601, -4.4903, 0.3909, 0.3964], [-5.6335, -5.4098, 0.2257, 0.3348], [-3.9512, -6.1163, 0.3691, 0.0182], [-6.9042, 1.4095, 0.1853, 0.0263], [-5.0878, -0.9079, 0.2278, 0.036], [-7.9206, 0.2495, 0.3559, 0.206], [-5.3614, 0.8023, 0.3185, 0.1285], [-6.311, -0.6044, 0.2067, 0.0391], [-6.8966, -0.9488, 0.3461, 0.0219], [-5.4309, 0.4135, 0.2075, 0.1093], [-7.9637, 1.4767, 0.3767, 0.0189], [-5.1011, 0.1631, 0.2956, 0.371], [-6.1503, 0.931, 0.2067, 0.0425], [-6.0464, 1.376, 0.2755, 0.422], [-5.2219, -0.4294, 0.1945, 0.2688], [-5.4601, -1.4751, 0.3403, 0.0304], [-5.8292, 0.3457, 0.2295, 0.2057], [-8.042, -0.8469, 0.1913, 0.4272], [-7.5836, 1.6892, 0.2462, 0.4269], [-5.7767, 0.9965, 0.2162, 0.058], [-6.3425, 0.0211, 0.356, 0.1321], [-6.1719, -1.3828, 0.2975, 0.018], [-6.6229, -1.8655, 0.2713, 0.1312], [-6.9342, -0.2818, 0.2586, 0.4087], [-7.5531, 0.717, 0.2825, 0.1368], [-7.1718, 0.5318, 0.3116, 0.0864], [-6.5207, 1.399, 0.1958, 0.2455], [-8.4675, -0.4186, 0.2392, 0.0356], [-5.7079, 1.8281, 0.3925, 0.0493], [-8.1164, -1.7006, 0.2383, 0.1594], [-7.1863, -0.5674, 0.2849, 0.2762], [-6.3307, 1.8661, 0.229, 0.4668], [-5.6923, -0.7277, 0.36, 0.0865], [-7.2625, -1.3156, 0.1794, 0.19], [-6.7866, 0.5556, 0.2411, 0.4577], [-8.5728, 0.5168, 0.3808, 0.1116], [-7.1004, 2.0063, 0.1798, 0.2013], [-8.1501, -0.2106, 0.3039, 0.0278], [-5.4837, 1.1635, 0.2064, 0.0277], [-8.9305, -0.0365, 0.3975, 0.4218], [-7.2545, -0.0471, 0.2333, 0.1095], [6.8658, -2.649, 0.3441, 0.2151], [8.3387, -2.0844, 0.2289, 0.1169], [7.4546, -2.3728, 0.2391, 0.0276], [6.9399, -3.7789, 0.2323, 0.4397], [6.2513, -3.2886, 0.2629, 0.028], [6.8472, -2.0559, 0.3567, 0.0849], [7.5851, -1.2206, 0.3162, 0.3582], [8.1672, -3.9132, 0.3438, 0.0216], [7.931, -4.3024, 0.2721, 0.4077], [6.4407, -1.7447, 0.2581, 0.048], [7.104, -1.708, 0.2506, 0.0182], [6.7297, -4.287, 0.3603, 0.0183], [6.2783, -4.4128, 0.2214, 0.018], [7.4618, -3.1582, 0.1933, 0.0819], [5.7901, -1.8591, 0.232, 0.0298], [7.7676, -3.5604, 0.1855, 0.0198], [5.992, -2.4661, 0.3939, 0.022], [6.7555, -3.1107, 0.3208, 0.0219], [7.2017, -2.964, 0.1982, 0.1388], [6.2303, -4.0347, 0.1867, 0.018], [8.0974, -2.7506, 0.3041, 0.1022], [5.4882, -3.7631, 0.2395, 0.2785], [7.6136, -3.9756, 0.3029, 0.2321], [8.445, -3.3207, 0.2489, 0.2405], [6.5888, -3.5416, 0.3137, 0.0231], [5.7043, -3.395, 0.3106, 0.0646], [7.8029, -1.6821, 0.3497, 0.0779], [5.238, -3.2079, 0.3375, 0.2288], [5.8775, -1.4398, 0.347, 0.3775], [6.4835, -1.0314, 0.3346, 0.0575], [5.6403, -2.8971, 0.3435, 0.4537], [7.3919, -3.7006, 0.203, 0.0284], [7.7781, -3.2697, 0.1809, 0.0265], [6.6959, -1.4367, 0.179, 0.3722], [4.7948, 3.6643, 0.4041, 0.0352], [6.0228, 6.0646, 0.2962, 0.0181], [6.9889, 5.7893, 0.362, 0.1934], [5.2318, 4.0443, 0.2066, 0.4307], [7.0157, 5.1193, 0.3996, 0.06], [3.6532, 4.201, 0.298, 0.0777], [4.8578, 6.205, 0.3545, 0.0294], [6.6169, 4.7737, 0.179, 0.1218], [4.8529, 7.0192, 0.3004, 0.1385], [5.6199, 4.9569, 0.3536, 0.0387], [3.312, 4.5164, 0.2941, 0.018], [5.6517, 6.9954, 0.3227, 0.0181], [4.9627, 4.7368, 0.2978, 0.2982], [3.506, 6.3768, 0.1919, 0.051], [6.5698, 4.3629, 0.3599, 0.2574], [4.0297, 3.5606, 0.2884, 0.0188], [4.3942, 5.8157, 0.3513, 0.0193], [6.4568, 5.2612, 0.3541, 0.088], [5.5422, 6.1489, 0.3433, 0.1538], [4.3595, 3.8127, 0.2149, 0.3038], [4.1106, 6.0788, 0.1816, 0.0266], [5.2549, 7.4676, 0.3628, 0.0183], [4.2107, 5.2425, 0.3227, 0.2595], [4.6984, 7.6023, 0.3802, 0.1159], [2.9228, 6.0553, 0.312, 0.0643], [3.7247, 6.01, 0.2591, 0.0686], [6.1946, 5.6335, 0.2334, 0.026], [3.8076, 5.1969, 0.2421, 0.1241], [6.396, 6.1698, 0.2077, 0.1377], [5.9152, 5.3145, 0.2068, 0.3269], [4.409, 6.5607, 0.3738, 0.0187], [4.2697, 7.4516, 0.2533, 0.237], [5.9673, 6.6149, 0.3859, 0.1496], [4.5174, 4.8348, 0.22, 0.1692], [3.4747, 7.0375, 0.2924, 0.0395], [3.0376, 5.53, 0.3796, 0.3444], [4.0873, 4.1296, 0.2263, 0.0291], [5.2563, 6.5911, 0.2088, 0.2208], [3.991, 4.8093, 0.2259, 0.0355], [5.8419, 4.4626, 0.2512, 0.2321], [-1.4012, 5.3624, 0.2083, 0.3136], [-2.24, 6.1628, 0.3106, 0.0821], [-2.0471, 4.7562, 0.323, 0.3113], [-3.3831, 5.9438, 0.3935, 0.3253], [-1.7566, 5.2897, 0.1763, 0.0205], [-2.3804, 5.556, 0.3433, 0.0744], [-5.0214, 5.4661, 0.3322, 0.0449], [-1.484, 7.7335, 0.2056, 0.0273], [-1.5243, 4.9918, 0.3371, 0.0677], [-0.7908, 6.9978, 0.395, 0.1437], [-2.7737, 8.2486, 0.1909, 0.3651], [-4.6756, 7.623, 0.2813, 0.1569], [-3.0685, 8.3768, 0.2341, 0.3754], [-3.0802, 6.5537, 0.3248, 0.0704], [-2.5215, 6.9603, 0.1837, 0.018], [-2.3357, 8.2626, 0.2966, 0.1433], [-4.5776, 6.1802, 0.3101, 0.0711], [-4.188, 7.7724, 0.3004, 0.3951], [-3.3191, 7.221, 0.3637, 0.1782], [-3.3241, 4.3605, 0.2323, 0.0193], [-2.611, 4.3547, 0.4052, 0.2238], [-1.9064, 7.9617, 0.229, 0.3658], [-1.1171, 5.8453, 0.304, 0.0601], [-4.9571, 6.9457, 0.3443, 0.1886], [-4.1578, 7.3833, 0.2039, 0.0606], [-3.32, 5.1509, 0.2228, 0.3457], [-3.7869, 5.7169, 0.2414, 0.022], [-1.6598, 7.4059, 0.3104, 0.0268], [-5.3501, 6.8555, 0.2226, 0.1085], [-4.3587, 5.0959, 0.3776, 0.0221], [-4.9734, 6.0259, 0.231, 0.0226], [-4.0794, 4.6952, 0.2342, 0.4055], [-1.1558, 6.6832, 0.2491, 0.0199], [-2.8001, 6.1664, 0.2165, 0.184], [-2.5542, 6.5467, 0.3174, 0.0663], [-3.1025, 5.4537, 0.2887, 0.1925], [-3.6951, 6.5122, 0.3088, 0.2818], [-0.8473, 6.3756, 0.2499, 0.1078], [-1.9803, 5.8918, 0.2288, 0.0547], [-2.0624, 6.6834, 0.3884, 0.2946], [-1.8357, 6.2192, 0.2611, 0.0421], [-2.567, 8.7735, 0.3073, 0.3111], [-1.0129, 7.7297, 0.2519, 0.217], [-0.256, 0.9103, 0.2067, 0.0362], [-1.6101, 0.3265, 0.293, 0.0653], [-0.0063, 0.284, 0.3807, 0.0498], [-1.1832, 0.617, 0.3146, 0.0189], [-1.1349, -0.3232, 0.3008, 0.1148], [-0.5102, 0.4728, 0.2614, 0.0685], [-0.4313, -0.3597, 0.3517, 0.2164], [0.3969, 0.6816, 0.1787, 0.0335], [0.2636, 1.0544, 0.3904, 0.0244], [-0.7324, 1.1287, 0.3642, 0.4489], [-1.5827, 0.8146, 0.2316, 0.2739], [-1.3249, 1.102, 0.2782, 0.3271], [-0.6681, 1.7257, 0.199, 0.3258], [3.1923, -6.0783, 0.3625, 0.0225], [1.873, -5.0577, 0.2155, 0.0181], [2.4907, -6.3079, 0.2617, 0.1623], [2.5774, -4.8379, 0.3669, 0.0238], [3.0707, -5.097, 0.2704, 0.4587], [2.877, -5.6837, 0.2878, 0.105], [1.0126, -5.6856, 0.2679, 0.1532], [3.7114, -5.9636, 0.3963, 0.4124], [2.3065, -5.9203, 0.3208, 0.118], [1.8371, -6.9515, 0.341, 0.0886], [1.8151, -5.7128, 0.3781, 0.4575], [1.1215, -6.253, 0.3611, 0.0184], [1.2355, -5.2024, 0.3568, 0.4013], [2.1865, -5.3644, 0.2206, 0.4355], [3.3051, -4.7248, 0.313, 0.0556], [2.9008, -4.3208, 0.214, 0.0236], [1.5322, -6.5487, 0.3311, 0.1422], [2.0568, -6.3248, 0.3291, 0.2919], [2.2583, -4.269, 0.2461, 0.4405], [1.4473, -4.6365, 0.187, 0.0265], [2.3253, -6.9611, 0.2697, 0.1622], [3.65, -5.2167, 0.298, 0.0183], [6.5439, 2.2395, 0.2846, 0.0242], [8.0084, 0.8654, 0.2631, 0.0801], [6.3142, 1.4224, 0.1942, 0.1295], [7.7376, 1.807, 0.3879, 0.21], [7.1759, 1.7087, 0.3919, 0.0264], [7.0965, 0.8631, 0.2886, 0.1753], [8.427, 2.2085, 0.3969, 0.0534], [6.7303, 1.0921, 0.327, 0.0306], [7.4884, 0.2967, 0.3174, 0.0263], [8.491, 1.3356, 0.1866, 0.2163], [7.2355, 2.2318, 0.3655, 0.2102], [6.3601, 1.8906, 0.254, 0.1324], [8.328, 0.9593, 0.1941, 0.0365], [7.7275, 1.2473, 0.2031, 0.2044], [7.9656, 2.2663, 0.2214, 0.2529], [7.0976, 0.44, 0.2706, 0.0583], [6.2713, 0.9778, 0.2794, 0.0184], [7.6626, 2.4648, 0.2593, 0.0182], [7.696, 0.9003, 0.1798, 0.2867], [7.3962, 2.8992, 0.3536, 0.2355], [-0.9227, 4.8616, 0.3792, 0.1953], [-2.0097, 5.4124, 0.2071, 0.3129], [-0.5301, 5.4159, 0.2904, 0.1908], [-1.3437, 4.1882, 0.2473, 0.2506], [-1.2472, 6.1813, 0.1822, 0.3553], [-0.4327, 4.8798, 0.2487, 0.0183], [-1.7144, 4.258, 0.2339, 0.2162], [-0.9881, 5.4601, 0.2429, 0.4075], [-6.5586, 3.9723, 0.1851, 0.018], [-5.0665, 4.9499, 0.2024, 0.0378], [-6.9498, 3.3995, 0.2051, 0.4175], [-5.5766, 3.1818, 0.4034, 0.2041], [-6.3291, 5.1504, 0.3552, 0.254], [-6.2562, 3.075, 0.303, 0.2048], [-5.9084, 4.605, 0.3374, 0.0965], [-6.8314, 5.6083, 0.2278, 0.0245], [-6.3486, 5.6661, 0.2388, 0.0214], [-7.0103, 4.9459, 0.3839, 0.276], [-7.6055, 4.898, 0.2605, 0.2248], [-4.8323, 3.9319, 0.3632, 0.1942], [-7.3408, 5.2789, 0.2227, 0.0832], [-6.0102, 3.4635, 0.1797, 0.1549], [-5.8202, 5.228, 0.3194, 0.0374], [-5.7632, 5.8453, 0.3854, 0.2704], [-5.42, 4.6966, 0.3161, 0.0548], [-6.1422, 6.0754, 0.1976, 0.1544], [-5.8589, 3.9113, 0.301, 0.018], [-6.5726, 3.6362, 0.2963, 0.115], [-7.1566, 4.007, 0.3833, 0.1713], [-6.4384, 4.273, 0.2638, 0.0181], [-6.7722, 4.5108, 0.2261, 0.1101]]){
   const x=(10+dx+h*.55)*scale,y=(10-dy-h*.26)*scale,rad=(r*1.45+h*.25)*scale;
   const shade=a.createRadialGradient(x,y,0,x,y,rad);
   shade.addColorStop(0,'rgba(8,21,12,'+(.48-h*.52)+')');shade.addColorStop(.56,'rgba(8,21,12,'+(.34-h*.46)+')');shade.addColorStop(1,'rgba(8,21,12,0)');
   a.fillStyle=shade;a.fillRect(x-rad,y-rad,2*rad,2*rad);
  }
 })


 const w=mobile?512:1536;
 l.size=w;l.rt=null;l.dirty=true;
 // Tileable waves. Independent swell and capillary components, each at a different bearing.
 const waves=genTex4(256,(a,size)=>{
   const data=a.createImageData(size,size),phases=[],rand=seeded4(801);
   for(let j=0;j<29;j++){
    let ang=rand()*6.283185, rad=2+rand()**2*23;
    let kx=Math.round(Math.cos(ang)*rad),ky=Math.round(Math.sin(ang)*rad*1.85);
    phases.push([kx,ky,rand()*6.283185,Math.pow(rad/7,-.29)/Math.hypot(kx,ky)]);
   }
   for(let y=0;y<size;y++)for(let x=0;x<size;x++){
    let u=0,v=0;
    for(const p of phases){
     const a=Math.sin(6.28318530718*(p[0]*x+p[1]*y)/size+p[2])*p[3];
     u+=p[0]*a;v+=p[1]*a
    }
    const i=(y*size+x)*4;data.data[i]=127.5+u*18;data.data[i+1]=127.5+v*14;
    data.data[i+2]=130;data.data[i+3]=255
   }
   a.putImageData(data,0,0);
 });
 const material=new T.ShaderMaterial({
  uniforms:{sunPond27:climate15.sol15,airPond27:climate15.air15,nightPond27:climate15.night15,koi20:{value:null},koiFull20:{value:0},wave20:{value:new T.Vector3(0,0,40)},sampleMap:{value:null},pondReady:{value:0},flowMap:{value:waves},lotusMask:{value:aoLotus},reflectVP:{value:l.texture},now:{value:0},shine:sky.material.uniforms.dusk},
  vertexShader:`varying vec3 locationP;
   void main(){
    vec4 p=modelMatrix*vec4(position,1.0);
    locationP=p.xyz;
    gl_Position=projectionMatrix*viewMatrix*p;
   }`,
  fragmentShader:`
   ${drops31GLSL}
   varying vec3 locationP;
   uniform sampler2D flowMap,lotusMask,sampleMap;
   uniform sampler2D koi20;
   uniform float koiFull20,pondReady;
   uniform vec3 wave20;
   uniform mat4 reflectVP;
   uniform float now,shine,nightPond27;uniform vec3 sunPond27;uniform vec4 airPond27;
   void main(){
    vec2 s=(locationP.xz+vec2(32.,58.45))/vec2(1.01,.70);
    vec2 r=texture2D(flowMap,s*.143+vec2(.011,-.014)*now).xy-.5;
    r+=.69*(texture2D(flowMap,s.yx*vec2(.22,.128)+vec2(-.009,.007)*now).yx-.5);
    vec2 fine=texture2D(flowMap,s*.416-.027*r+vec2(.006,-.013)*now).xy-.5;
    vec2 slope=r+.29*fine;
    vec3 rain31=vec3(.0);
    if(airPond27.y>.01){
      float fade31=1.-smoothstep(14.,34.,distance(cameraPosition,locationP));
      rain31=ripple31(locationP.xz*1.57,now,airPond27.y)*fade31;
      if(airPond27.y>.62)rain31+=ripple31(locationP.zx*1.19+5.,now*1.16,airPond27.y).yxz*.67*fade31;
      slope+=rain31.xy*.84;
    }
    vec2 dist20=locationP.xz-wave20.xy;
    float len20=length(dist20);
    float t20=max(0.,now-wave20.z);
    float f20=len20-.78*t20;
    float ring20=smoothstep(-1.18,-.08,f20)*(1.-smoothstep(0.,.137,f20))*smoothstep(.0,.06,len20)*(1.-smoothstep(.4,3.78,t20));
    slope+=dist20/max(.008,len20)*ring20*(.74*sin(39.*f20+.7)+.23*sin(67.*f20));
    vec3 eye=normalize(cameraPosition-locationP);
    vec3 norm=normalize(vec3(.147*slope.x,1.,.147*slope.y));
    float facing=clamp(dot(norm,eye),0.,1.);
    vec4 q=reflectVP*vec4(locationP,1.);
    vec2 uv=.5+.5*q.xy/max(.001,q.w);
    uv+=vec2(.014,.021)*slope*(.48+facing)*smoothstep(0.,.043,min(min(uv.x,uv.y),min(1.-uv.x,1.-uv.y)));

    vec2 border27=min(uv,1.-uv);
    float blend27=pondReady*smoothstep(.0,.046,min(border27.x,border27.y))*step(.001,q.w);
    vec3 sky27=mix(vec3(.43,.589,.677),vec3(.665,.507,.406),shine);
    sky27=mix(sky27,vec3(.4,.489,.527),airPond27.x);
    sky27=mix(sky27,vec3(.091,.126,.168),nightPond27);
    vec3 reflection=mix(sky27,texture2D(sampleMap,clamp(uv,.003,.997)).rgb,blend27);
    float dist=length(s);
    float rim=smoothstep(7.7,9.54,dist);
    float shade=texture2D(lotusMask,vec2(.5)+s*vec2(.05,-.05)).r;
    float fresnel=.344+.632*pow(1.-facing,2.27);
    vec3 depth=mix(vec3(.077,.256,.23),vec3(.347,.441,.367),rim);
    depth+=vec3(.012,.018,.015)*(slope.y+slope.x);
    vec2 koiUV20=.5+(locationP.xz-vec2(-31.13,-54.204)-.101*eye.xz/(.71+.38*facing)+.051*slope)/vec2(6.,-6.);
    if(koiFull20>.0&&all(lessThan(abs(koiUV20-.5),vec2(.499)))){
     vec4 fish20=texture2D(koi20,koiUV20);
     vec3 through20=fish20.rgb*vec3(1.081,1.024,.992)+vec3(.018,.054,.046);
     depth=mix(depth,through20,fish20.a*koiFull20*(.724+.253*facing));
     depth+=vec3(.104,.224,.213)*ring20*pow(.5+.5*sin(39.*f20+.7),5.);
    }
    vec3 light=normalize(sunPond27);
    float glint=clamp(dot(reflect(-eye,norm),light),0.,1.);
    vec3 c=mix(depth*(1.-.62*shine),reflection*vec3(.907,.99,.974),fresnel);
    c+=vec3(.19,.253,.286)*rain31.z*(1.-nightPond27*.69);
    c+=vec3(1.,.954,.79)*(pow(glint,410.)*.75+pow(glint,57.)*.128)*(1.-.83*shine)*(1.-.91*airPond27.x)*(1.-nightPond27);
    c+=vec3(.08,.163,.11)*pow(clamp(dot(norm,eye),0.,1.),4.)*(.58+.33*fine.y);c*=mix(.32,1.,shade)*(1.-.38*smoothstep(9.03,9.6,dist));
    gl_FragColor=vec4(c,1.);
   }`
 });
 const surface=l.surface=new T.Mesh(panel18(pond18.edge),material);
 surface.rotation.x=-Math.PI/2;surface.position.set(pond18.x,l.level,pond18.z);
 summer.add(surface);surface.updateMatrixWorld(true);
}

function reflect4(now){
 const l=lake4;if(!l.surface||room||wintertime)return
 l.surface.material.uniforms.now.value=clock
 if(cam.position.y<l.level+.026||cam.position.y<9&&Math.hypot(p.x+32,p.z+58.45)>48)return
 cam.updateMatrixWorld()
 if(!new T.Frustum().setFromMatrix(new T.Matrix4().multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse)).intersectsObject(l.surface))return
 if(!l.dirty&&now-l.last<[146,99,74,48][mode13]*(autoScale15<.83?1.74:1))return
 if(!l.dirty&&now-l.last<750&&cam.position.distanceToSquared(l.eye)<.00001&&Math.abs(cam.quaternion.dot(l.face))>.9999998&&sunset===targetLight)return
 let dir=cam.getWorldDirection(vec())
 if(dir.dot(vec().subVectors(l.surface.position,cam.position)) < -9)return
 if(!l.rt){
  const rt=l.rt=campusResources.target(l.size,l.size,{minFilter:T.LinearFilter,magFilter:T.LinearFilter,format:T.RGBAFormat,stencilBuffer:false})
  rt.texture.generateMipmaps=false
  const u=l.surface.material.uniforms
  u.sampleMap.value=rt.texture;u.pondReady.value=1
  campusResources.keep(rt,'target',()=>{
   u.sampleMap.value=null;u.pondReady.value=0;l.rt=null;l.dirty=true;rt.dispose()
  })
 }else campusResources.touch(l.rt)
 l.last=now;l.dirty=false;l.eye.copy(cam.position);l.face.copy(cam.quaternion)
 const eye=l.mirror
 eye.position.copy(cam.position);eye.position.y=2*l.level-cam.position.y
 dir.y*=-1;eye.up.set(0,-1,0);eye.lookAt(dir.add(eye.position));eye.updateMatrixWorld()
 eye.projectionMatrix.copy(cam.projectionMatrix)
 // Move the near clipping plane to just above the water and exclude everything underneath.
 let plane=new T.Plane(vec(0,1,0),-l.level-.008).applyMatrix4(eye.matrixWorldInverse)
 const c=new T.Vector4(plane.normal.x,plane.normal.y,plane.normal.z,plane.constant)
 const a=eye.projectionMatrix.elements
 let q=new T.Vector4((Math.sign(c.x)+a[8])/a[0],(Math.sign(c.y)+a[9])/a[5],-1,(1+a[10])/a[14])
 c.multiplyScalar(2/c.dot(q))
 a[2]=c.x;a[6]=c.y;a[10]=c.z+1;a[14]=c.w
 l.texture.multiplyMatrices(eye.projectionMatrix,eye.matrixWorldInverse)
 l.surface.visible=false
 sky.position.copy(eye.position)
 try{renderer.render(scene,eye,l.rt,true)}finally{l.surface.visible=true;sky.position.copy(cam.position);renderer.setRenderTarget(null)}
}
function lotus4(pieces){ if(!pieces)return;
 // FC1 / Four compact meshes, generated from the Blender layout, Y up.

 const partNames=["荷花与花苞","荷叶","花托与莲蓬","荷梗"];
 pieces.forEach(([n,buf],piece)=>{


  const q=new Int16Array(buf.buffer,0,3*n), v=new Float32Array(n*3), c=new Float32Array(n*3), a=new Uint16Array(buf.buffer.slice(9*n));
  for(let i=0;i<n*3;i++){
   v[i]=q[i]/3000*(i%3===0?1.01:i%3===2?.70:1)+(i%3===0?pond18.x:i%3===2?pond18.z:0);
   c[i]=buf[6*n+i]/255;
  }
  const g=new T.BufferGeometry();
  g.addAttribute("position",new T.BufferAttribute(v,3));
  g.addAttribute("color",new T.BufferAttribute(c,3));
  g.setIndex(new T.BufferAttribute(a,1));g.computeVertexNormals();g.computeBoundingSphere();
  if(piece===2){
   const pollen=[],color=[],random=seeded4(68);
   function mark(pt,rgb){pollen.push(pt.x,pt.y,pt.z);color.push(...rgb)}
   for(let v0=0;v0<n;v0+=27){
    const at=j=>new T.Vector3().fromArray(v,3*(v0+j));
    const center=j=>{const pt=new T.Vector3();for(let k=0;k<9;k++)pt.add(at(j+k));return pt.multiplyScalar(1/9)};
    const base=center(0),top=center(18);
    const axis=top.clone().sub(base).normalize(),dir=at(18).sub(top),r=dir.length(),u=dir.normalize(),w=new T.Vector3().crossVectors(axis,u).normalize();
    const fresh=r<.035;
    for(let k=0;k<12;k++){
     const a=k*2.39996,d=r*Math.sqrt((k+.1)/13)*.9;
     const q=top.clone().addScaledVector(u,Math.sin(a)*d).addScaledVector(w,Math.cos(a)*d).addScaledVector(axis,.0009);
     for(let j=0;j<5;j++){
      const t=1.256637*j,step=b=>q.clone().addScaledVector(u,Math.cos(b)*r*.104).addScaledVector(w,Math.sin(b)*r*.104);
      const hue=fresh?[.81,.467,.013]:[.241,.31,.098];
      mark(q,hue);mark(step(t),hue);mark(step(t+1.256637),hue)
     }
    }
    if(!fresh)continue;
    for(let k=0;k<39;k++){
     const a=k*2.39996,rad=u.clone().multiplyScalar(Math.cos(a)).addScaledVector(w,Math.sin(a));
     const cross=new T.Vector3().crossVectors(axis,rad),h=(random()-.64)*.026;
     const end=top.clone().addScaledVector(rad,.031+random()*.019).addScaledVector(axis,h);
     const start=base.clone().addScaledVector(rad,.013).addScaledVector(axis,.011);
     const amber=[.984,.548,.078],yellow=[1,.82,.25];
     for(let side of [cross,rad]){
      mark(start.clone().addScaledVector(side,-.0019),amber);mark(start.clone().addScaledVector(side,.0019),amber);mark(end,yellow);
      mark(end.clone().addScaledVector(side,-.0021),amber);mark(end.clone().addScaledVector(side,.0021),yellow);mark(end.clone().addScaledVector(axis,.0048),yellow);
     }
    }
   }
   const pg=new T.BufferGeometry();
   pg.addAttribute('position',new T.Float32BufferAttribute(pollen,3));pg.addAttribute('color',new T.Float32BufferAttribute(color,3));pg.computeVertexNormals();
   const flowers=new T.Mesh(pg,new T.MeshLambertMaterial({vertexColors:T.VertexColors,side:T.DoubleSide,emissive:0x200b00}));
   flowers.name='莲子与花蕊';summer.add(flowers);lilies27.register(flowers,4)
  }
  let film=null;const slice27=[];
  if(piece===1 || piece===0){
   const uv=new Float32Array(2*n);
   if(piece===1){
    let start=0;
    for(const steps of [20, 18, 18, 17, 19, 20, 22, 18, 18, 22, 21, 16, 21, 20, 16, 17, 21, 17, 16, 18, 21, 17, 18, 22, 21, 21, 21, 20, 22, 16, 17, 20, 18, 16, 20, 18, 17, 17, 17, 19, 18, 20, 21, 18, 17, 21, 20, 18, 18, 22, 19, 20, 21, 20, 18, 20, 21, 22, 18, 22, 20, 21, 17, 20, 22, 22, 20, 21, 21, 17, 18, 19, 16, 16, 21, 17, 21, 18, 18, 22, 18, 22, 17, 20, 18, 17, 19, 19, 20, 17, 22, 16, 17, 21, 20, 17, 19, 17, 21, 22, 20, 19, 19, 18, 17, 22, 18, 21, 17, 20, 18, 17, 18, 21, 16, 16, 22, 21, 20, 21, 22, 17, 16, 18, 22, 18, 21, 22, 18, 17, 17, 20, 19, 22, 22, 21, 21, 19, 21, 21, 17, 19, 19, 20, 16, 21, 17, 18, 16, 21, 21, 22, 18, 20, 21, 17, 20, 19, 21, 20, 18, 20, 21, 21, 20, 19, 22, 19, 21, 20, 21, 21, 17, 16, 18, 19, 22, 16, 16, 22, 17, 19, 19, 20, 21, 20, 16, 22, 16, 20, 17, 18, 20, 21, 19, 16, 21, 17, 18, 21, 16, 20, 22, 20, 21, 16, 22, 18, 22, 22, 18, 21, 16, 17, 22, 18, 19, 19, 22, 16, 16, 16, 17, 20, 20, 18, 22, 21, 22, 20, 19, 20, 16, 18, 21, 18, 16, 17, 19, 19, 22, 22, 21, 19, 20, 20, 21, 16, 16, 17, 19, 16, 21, 16, 21, 21, 21, 20, 19, 20, 19, 21, 17, 18, 22, 19, 21, 21, 21, 19, 22, 18, 20, 22, 22, 17, 16, 20, 18, 16, 21, 21, 21, 17, 21, 16, 20, 17, 16, 19, 20, 22, 20, 19, 17, 16, 22, 21, 21, 22, 16, 20, 17, 19, 20]){
     slice27.push(steps);for(let row=0;row<=4;row++)for(let j=0;j<steps;j++){
      let rad=row*.118,t=Math.PI*2*j/steps;
      uv[start++]=.5+rad*Math.cos(t);uv[start++]=.5+rad*Math.sin(t);
     }
    }
    if(start!==2*n)throw new Error('荷叶坐标不一致');
   }else{
    for(let j=0;j<n;j++){uv[2*j]=.02+.96*(j%5)/4;uv[2*j+1]=.02+.96*Math.floor((j%30)/5)/5}
   }
   g.addAttribute('uv',new T.BufferAttribute(uv,2));
   film=genTex4(piece===1?512:256,(ctx,w)=>{
    const rd=seeded4(244),p=ctx.createImageData(w,w);
    for(let j=0;j<w;j++)for(let i=0;i<w;i++){
     const u=(i+.5)/w-.5,t=1-(j+.5)/w,x=4*(j*w+i);
     if(piece===1){
      let radial=Math.hypot(u,t-.5),angle=Math.atan2(t-.5,u);
      let vein=angle*19+Math.sin(9*radial+angle*3)*.13+Math.sin(3*angle)*.22;
      let light=Math.abs(Math.sin(vein*.5));
      let strip=Math.exp(-light*light*14050*radial*radial)*Math.max(0,1-radial*1.96);
      let between=Math.cos(148*radial-4*light+Math.sin(11*angle));
      let brightness=208+11*Math.cos(vein)+6*between+4*Math.sin(angle*43+radial*87)+rd()*11;
      p.data[x]=brightness+strip*98;p.data[x+1]=brightness+strip*70;p.data[x+2]=brightness+strip*4;
     }else{
      let striation=Math.cos(138*u+.83*Math.sin(t*8+3*u))*6+5*Math.cos(u*231+2*t)+rd()*6;
      p.data[x]=246+striation;p.data[x+1]=234+striation*1.37;p.data[x+2]=236+striation;
     }
     p.data[x+3]=255;
    }
    ctx.putImageData(p,0,0);
   });
   if(piece===1)for(let j=0;j<c.length;j++)c[j]*=1.11;
  }
  const m=new T.Mesh(g,new T.MeshLambertMaterial({map:film,vertexColors:T.VertexColors,side:T.DoubleSide,emissive:piece===0?0x160909:0x050906}));
  lilies27.register(m,piece,slice27);m.name=partNames[piece];m.castShadow=m.receiveShadow=true;summer.add(m);
 });
 flush()
}

// V20 • metres, map north = -Z. The same polygon drives glassy water,
// winter ice, block work, the map inset and the walkable limit.
const pond18={x:-32,z:-58.45,edge:[[-10.35,-3.14],[-7.51,-6.73],[-3.65,-6.73],[-3.45,-7.36],[3.33,-7.36],[3.55,-6.73],[7.88,-6.73],[10.14,-3.28],[10.14,1.71],[7.57,5.38],[3.73,6.94],[-3.66,6.94],[-7.75,5.32],[-10.35,1.96]]}
function panel18(poly){
 const sh=new T.Shape()
 for(let [i,[x,z]] of poly.entries())if(i)sh.lineTo(x,-z);else sh.moveTo(x,-z)
 sh.closePath()
 return new T.ShapeBufferGeometry(sh)
}
function slab18(parent,poly,h,color,name){
 const o=new T.Mesh(panel18(poly),new T.MeshLambertMaterial({color,side:T.DoubleSide}))
 o.rotation.x=-pi/2;o.position.y=h;o.receiveShadow=true;o.name=name;parent.add(o);return o
}
function pondEdge18(X,Z){
 let x=X-pond18.x,z=Z-pond18.z
 if(Math.abs(x)>11.3||Math.abs(z)>8.3)return 50
 let inside=false,d=50,a=pond18.edge.at(-1)
 for(let b of pond18.edge){
  const dx=b[0]-a[0],dz=b[1]-a[1],u=x-a[0],v=z-a[1],t=clamp((u*dx+v*dz)/(dx*dx+dz*dz),0,1)
  if((b[1]>z)!==(a[1]>z)&&u<dx*v/dz)inside=!inside
  d=Math.min(d,Math.hypot(u-t*dx,v-t*dz));a=b
 }
 return inside?-d:d
}
const bench18=[]
function lintel18(x,z,X,Z,y,h,d,c){
 box((x+X)/2,y,(z+Z)/2,Math.hypot(X-x,Z-z)+.017,h,d,c,Math.atan2(z-Z,X-x))
}
function seat18(x,z,a,label){
 const X=(u,v)=>x+u*cos(a)+v*sin(a),Z=(u,v)=>z-u*sin(a)+v*cos(a)
 for(let s of [-1,1]){
  box(X(.89*s,0),.24,Z(.89*s,0),.171,.47,.61,0x787a78,a)
  box(X(.89*s,.246),.66,Z(.89*s,.246),.061,.52,.056,0x404338,a)
 }
 for(let i=-2;i<=2;i++)box(X(0,i*.107),.486,Z(0,i*.107),2.25,.08,.095,i%2?0x915436:0x995a37,a)
 for(let i=0;i<3;i++)box(X(0,.249),.622+i*.115,Z(0,.249),2.25,.097,.042,0xa76643,a)
 bench18.push([x,z,-a,1.233,label]);wall(x,z,2.18*Math.abs(cos(a))+.3,.54+1.85*Math.abs(sin(a)),.51)
}
function garden4(){
 const {x,z,edge}=pond18,rand=seeded4(7311)
 slab18(campus,edge.map(([u,v])=>[u+x,v+z]),.209,0x2f544e,'荷塘 · 石池底')
 for(let [i,[u,v]] of edge.entries()){
  const [U,V]=edge[(i+1)%edge.length],dx=U-u,dz=V-v
  let L=Math.hypot(dx,dz),n=Math.ceil(L/.72),a=Math.atan2(-dz,dx)
  for(let j=0;j<n;j++){
   let X=x+u+dx*(j+.5)/n,Z=z+v+dz*(j+.5)/n
   box(X,.211,Z,L/n+.028,.418,.416,0x898d82,a)
   box(X,.454,Z,L/n-.007,.122,.544,[0xcfc9b7,0xdad4c6,0xc8c2b2][j%3],a)
   box(X,.385,Z,L/n+.014,.026,.49,0x656759,a)
   if(i<6||i===8||i===12)for(let t=0;t<5;t++){
    let r=.35+rand()*.33
    box(X-r*dz/L,.61,Z+r*dx/L,.026,.19+rand()*.42,.043,rand()<.48?0x6e9943:0x809941,rand()*pi,rand()*.64)
   }
  }
 }
 flush();dest=summer;pondWater4();lotus4();flush()
 slab18(winter,edge.map(([u,v])=>[u+x,v+z]),.41,0xa4c9d7,'荷塘 · 冬冰')
 dest=campus
 // The arcade opens toward the water on the track side.
 const pos=(a,r)=>[x+r*sin(a),z-7.64+r*cos(a)],steps=12,d=1.915/steps
 for(let i=0;i<=steps;i++){
  const a=-.9575+i*d,b=a+d
  for(let r of [15.97,18.14]){
   const [X,Z]=pos(a,r)
   cyl(X,.17,Z,.315,.358,.344,0x9a998d,12);cyl(X,1.858,Z,.144,.186,3.05,0xe7e1d5,20)
   cyl(X,3.365,Z,.282,.214,.24,0xf3eedd,12);wall(X,Z,.344,.344)
   for(let k=0;k<12;k++){
    let a=k*pi/6
    rod5(X+.186*cos(a),.392,Z+.186*sin(a),X+.145*cos(a),3.267,Z+.145*sin(a),.013,0xcbc5b9,5)
   }
   cyl(X,3.202,Z,.192,.176,.084,0xd2cec4,16);cyl(X,.421,Z,.209,.248,.131,0xe6dfd3,16)
   if(i===steps)continue
   lintel18(X,Z,...pos(b,r),3.554,.298,.261,0xe6e0d6)
   lintel18(X,Z,...pos(b,r),3.692,.063,.361,0xf0eee4)
   lintel18(X,Z,...pos(b,r),3.44,.047,.327,0xbab5ae)
   lintel18(X,Z,...pos(b,r),3.391,.052,.277,0x91867b)
  }
  if(i===steps)continue
  for(let j=0;j<5;j++){
   let c=a+d*(j+.5)/5
   lintel18(...pos(c,15.49),...pos(c,18.49),3.794,.203,.128,0xf6efdc)
  }
  if(i%2===1)seat18(...pos(a+d*.5,17.62),a+d*.5,'荷花池长椅')
 }
 for(let i=0;i<6;i++){
  // Only the ends of the arcade have clearance behind the stands.
  if(i!==0&&i!==5)continue
  const [X,Z]=pos((i-2.5)*.24,19.36)
  shrub43(X,.087,Z,1.77,.61,1.02,4)
 }
 flush()
}
// North garden. The same four student posters are printed in the case and in the close-up view.
const classPrints26=[
 ['高一 · 三班','操场见！','秋季运动会  /  4 × 100 米','最后一棒冲过终点时，我们全班都跑到了跑道边。','#183e64','#d9573b','#ffd667'],
 ['高二 · 六班','课桌上的春天','自然笔记  /  窗台观察小组','周一，靠窗那排的薄荷长出了第一对新叶。两位同学商量好了，轮流给它浇水。','#14534d','#3e9275','#ffe18a'],
 ['高一 · 十二班','投进这一球','班级联赛  /  篮球社影集','放学铃一响，值日生把扫帚放回原处，拎上书包，跑去看最后一节球。','#833331','#c84b31','#ffc55d'],
 ['高三 · 十五班','晚自习的星空','观星手记  /  从北斗找北极星','晚自习下课，我们在操场找北斗七星。把勺口两颗星连起来，向外延长约五倍，就能找到北极星。','#192f56','#395d93','#ffe297']
]
const gardenSite26={board:[14.18,-73.58],pitch:2.09,walk:[28.82,-73.84,-47.45],stone:30.31,spots:[-71.7,-69.92,-66.15,-64.37,-60.53,-58.75,-54.61,-52.83,-49.53]}
function paintClass26(a,i){
 const [klass,title,sub,,ink,mid,accent]=classPrints26[i],paper='#fff5d9'
 const fill=(x,y,w,h,c)=>{a.fillStyle=c;a.fillRect(x,y,w,h)}
 const dot=(x,y,r,c)=>{a.fillStyle=c;a.beginPath();a.arc(x,y,r,0,tau);a.fill()}
 const curve=(x,y,X,Y,u,v,w,c)=>{
  a.beginPath();a.moveTo(x,y);a.quadraticCurveTo(X,Y,u,v);a.lineWidth=w;a.strokeStyle=c;a.stroke()
 }
 fill(0,0,512,256,paper);fill(7,7,498,242,ink);fill(12,12,488,232,i===3?ink:paper)
 a.save();a.beginPath();a.rect(12,12,488,232);a.clip()
 const fg=i===3?paper:ink
 if(i===0){
  dot(414,99,70,accent)
  for(let k=0;k<4;k++)curve(222,285+k*17,324,130+k*17,560,154+k*17,14,mid)
  for(let n=0;n<2;n++){
   a.save();a.translate(390+n*57,114-n*25);a.scale(1-n*.21,1-n*.21)
   dot(11,-28,9,ink);a.lineCap='round'
   for(let [x,y,X,Y,u,v,w] of [[6,-14,3,-4,-7,8,18],[-9,7,-32,34,-58,21,9],[-7,6,20,2,28,36,9],[6,-11,17,3,36,-16,8],[6,-16,-20,-28,-29,-5,8]])curve(x,y,X,Y,u,v,w,ink)
   a.restore()
  }
 }else if(i===1){
  dot(412,126,77,'#c4dbb1')
  for(let k=-2;k<=2;k++){
   a.save();a.translate(418,184);a.rotate(.36*k)
   curve(0,0,-9,-38,0,-98,2,ink)
   for(let j=0;j<4;j++){
    a.save();a.translate(0,-31-j*21);a.rotate(j%2?-.93:.87);a.fillStyle=(k+j)%2?mid:ink
    a.beginPath();a.ellipse(0,-18,9,22,0,0,tau);a.fill();a.restore()
   }
   dot(0,-105,6,accent);a.restore()
  }
  fill(386,171,70,50,'#b75336');fill(377,166,88,14,'#e67b45');fill(322,221,173,5,ink)
 }else if(i===2){
  dot(437,120,93,mid);dot(412,115,69,ink);dot(412,115,64,accent)
  a.save();a.translate(412,115);a.rotate(-.44)
  for(let n of [-1,1])curve(48*n,-44,2*n,0,48*n,44,5,ink)
  curve(-65,0,0,-6,65,0,5,ink);curve(0,-66,8,0,0,66,5,ink);a.restore()
  for(let n=0;n<7;n++)curve(313+n*26,170,335+n*19,203,313+n*24,235,2,paper)
  fill(311,168,174,9,ink)
 }else{
  const r=seeded4(367)
  for(let n=0;n<60;n++)dot(285+r()*215,22+r()*200,.6+r()*1.1,paper)
  const stars=[[315,147],[337,113],[363,111],[391,103],[401,135],[451,117],[436,75]]
  for(let k=1;k<stars.length;k++){
   let [x,y]=stars[k-1],[u,v]=stars[k];curve(x,y,(x+u)/2,(y+v)/2,u,v,1.8,paper)
  }
  curve(436,75,419,83,391,103,1.8,paper)
  for(let [x,y] of stars){dot(x,y,6,mid);dot(x,y,3,accent)}
  for(let n=0;n<14;n++)fill(300+n*16,222-r()*43,17,69,mid)
 }
 fill(30,32,213,34,i===3?mid:ink);ink5(a,'班级风采   /   '+klass,136,50,19,paper,195,undefined,700)
 ink5(a,title,167,121,title.length<5?58:46,fg,278,undefined,900)
 fill(33,166,44,5,i===3?accent:mid);ink5(a,sub,i===0?149:161,201,21,fg,i===0?239:258,undefined,600)
 a.restore()
}
function classGallery26(){
 const {board:[x,z],pitch}=gardenSite26,oak=0x46342c,trim=0x241f1c
 const w=4*pitch
 for(let j=0;j<=4;j++){
  const u=x+(j-2)*pitch
  box(u,1.136,z,.133,2.218,.158,oak)
  box(u,.187,z,.242,.316,.274,0x7a7772);box(u,.36,z,.199,.067,.207,trim)
  box(u,2.211,z,.196,.07,.232,trim)
  for(let s of [-1,1])for(let y of [.48,1.89])box(u,y,z+.082*s,.051,.052,.02,0xb79761)
 }
 for(let y of [.483,.691,1.803,2.067])box(x,y,z,w+.175,.089,.131,oak)
 for(let side of [-1,1]){
  box(x,2.223,z+side*.16,w+.497,.056,.362,0x403e3d,0,side*.195)
  box(x,2.181,z+side*.331,w+.483,.071,.039,0x252728)
  for(let j=0;j<26;j++)box(x+w*(j-12.5)/25,2.253,z+side*.158,.018,.018,.343,0x69625b,0,side*.195)
 }
 box(x,2.275,z,w+.509,.062,.082,0x373731)
 for(let i=0;i<4;i++){
  const u=x+(i-1.5)*pitch
  box(u,1.25,z,pitch-.093,1.082,.103,trim)
  const mat=tex5('班级风采26-'+i,512,256,a=>paintClass26(a,i))
  for(let side of [-1,1]){
   const ob=face5(campus,u,1.249,z+side*.056,pitch-.183,1.003,mat,side<0?pi:0)
   ob.name='班级风采 · '+classPrints26[i][0]
  }
 }
 wall(x,z,w+.19,.226)
 flush();dest=winter
 box(x,2.327,z,w+.536,.075,.704,0xe8eff4)
 flush();dest=campus
}

// The paving and the stone seat caps share one world-space grid.
function gardenLane26(){
 const {walk:[x,start,end],stone,spots}=gardenSite26
 const depth=end-start,z=(start+end)/2,r=seeded4(9743)
 const slab=genTex4(mobile?256:512,(g,n)=>{
  g.save();g.scale(n/512,n/512)
  g.fillStyle='#565652';g.fillRect(0,0,512,512)
  for(let row=0;row<8;row++)for(let col=0;col<6;col++){
   let u=col*512/6,v=row*64,w=512/6-1.7
   const t=Math.round(150+r()*13)
   g.fillStyle='rgb('+t+','+(t-2)+','+(t-5)+')'
   g.fillRect(u+.6,v+.7,w,62.8)
   g.fillStyle='#ffffff43';g.fillRect(u+1,v+.8,w,.98);g.fillRect(u+1,v+.8,.9,62)
   g.fillStyle='#302d283e';g.fillRect(u+w,v+1,1,61)
  }
  g.restore();grain5(g,n,n,r,16)
 })
 slab.name='东园 · 暖灰透水砖'
 let ob=path24(campus,x,.043,z,2.465,depth,slab),uv=ob.geometry.attributes.uv,v=ob.geometry.attributes.position
 for(let i=0;i<v.count;i++)uv.setXY(i,.5+v.getX(i)/2.465,(depth*.5-v.getY(i))/2.44)
 uv.needsUpdate=true;ob.name='小花园 · 东侧步道'
 const chips=tex5('花园碎瓣26',512,512,(g,w,h)=>{

  // The edge collects drifts of petals. Pair tiny shadows with ivory and
  // pale pink lobes, and leave a swept centre instead of a dotted grid.
  for(let j=0;j<369;j++){
   const a=r()>.5?-1:1,u=w*(.5+a*.493*(1-r()**2.4)),v=h*r()
   const length=1.36+r()*3.12
   g.save();g.translate(u,v);g.rotate(r()*pi*2)
   for(const shift of [1,0]){
    g.fillStyle=shift?'#291f2264':['#efd6c1ea','#f6d3ceef','#fffae2e3','#ffeedfc8'][j%4]
    g.beginPath();g.moveTo(shift-length,shift)
    g.bezierCurveTo(shift,shift-length,shift+length*1.47,shift-.62*length,shift+length,shift)
    g.bezierCurveTo(shift+length*1.25,shift+length*.63,shift+.22*length,shift+length*.79,shift-length,shift)
    g.fill()
   }
   g.restore()
  }
 },true)
 const geom=new T.PlaneBufferGeometry(2.42,depth)
 chips.onBeforeCompile=s=>{
  s.uniforms.seasonPetal27=climate15.season15;s.uniforms.darkPetal27=climate15.night15
  s.fragmentShader='uniform float seasonPetal27,darkPetal27;\n'+s.fragmentShader.replace('#include <map_fragment>',`#include <map_fragment>
   diffuseColor.rgb*=seasonPetal27>1.5?vec3(.76,.52,.23):vec3(.86,.83,.81);
   diffuseColor.rgb*=1.-.74*darkPetal27;
   diffuseColor.a*=seasonPetal27<.5?.98:.78;
  `)
 }
 chips.alphaTest=.002;chips.map.wrapT=T.RepeatWrapping;chips.map.repeat.y=depth/3.04
 const petals=new T.Mesh(geom,chips)
 petals.name='石板上的落花';petals.rotation.x=-pi/2;petals.position.set(x,.063,z);petals.renderOrder=2;summer.add(petals)
 const seatY=.497
 for(let j=0;j<22;j++){
  const d=depth/22,t=start+(j+.5)*d
  box(x-1.235,.085,t,.116,.162,d-.012,0xaaa99e)
  box(stone,.086,t,.585,.173,d-.012,j%2?0xb4b2a8:0xb9b7af)
 }
 wall(stone,z,.585,depth,.17)
 flush()
 for(const [j,t] of spots.entries()){
  for(const k of [-1,1])box(stone,.274,t+.672*k,.493,.237,.194,0x979893)
  box(stone,.39,t,.515,.043,1.697,0x95958e)
  box(stone,.445,t,.564,.092,1.759,j%2?0xb9bab4:0xb4b6b2)
  box(stone,.492,t,.546,.012,1.74,0xc8cac5)
  box(stone-.273,.422,t,.016,.026,1.71,0x9f9d98)
  wall(stone,t,.56,1.755,seatY)
  bench18.push([stone,t,-pi/2,1.203,'花岗岩石凳',true])
  shade5(campus,stone-.305,.054,t,1.25,2.411,.4)
 }
 const grain=genTex4(128,(g,n)=>{
  g.fillStyle='#f2f3ef';g.fillRect(0,0,n,n)
  for(let i=0;i<1400;i++){
   g.fillStyle=i%4?'#ffffffc5':'#43423a88'
   g.fillRect(r()*n,r()*n,r()*1.7+.5,r()*1.3+.6)
  }
 })
 const granite=flush(new T.MeshLambertMaterial({map:grain,vertexColors:T.VertexColors}))
 granite.name='小花园 · 整石条凳'
 const att=granite.geometry.attributes,coords=[]
 for(let i=0;i<att.position.count;i++){
  const v=att.position,side=Math.abs(att.normal.getX(i))>.5
  coords.push((side?v.getY(i):v.getX(i))*1.46,(Math.abs(att.normal.getZ(i))>.5?v.getY(i):v.getZ(i))*1.46)
 }
 granite.geometry.addAttribute('uv',new T.Float32BufferAttribute(coords,2))
 // Low foliage borders the west curb. The yellowed lawn on the other side is left open.
 for(let k=0;k<23;k++)shrub43(27.032,.13,start+.65+k*1.11,.566,.364+r()*.18,.96,5)
 dest=winter
 for(let t of spots)box(stone,.514,t,.557,.032,1.748,0xe9f2fc)
 flush();dest=campus
}

// The stadium's "flying saucer" is one luminaire, not twelve dynamic lights.
const disc26={x:23.16,z:-49.06,y:22.85}
function highMast26(){
 const {x,z,y}=disc26,steel=0xabb2b6,trim=0x565d61
 flush()
 wall(x,z,.73,.73)
 cyl(x,.31,z,.387,.39,.58,0x989a94,12)
 cyl(x,.615,z,.263,.284,.073,trim,12)
 cyl(x,(y+.65)/2,z,.089,.183,y-.65,steel,14)
 for(let k=0;k<6;k++){
  let t=tau*k/6
  cyl(x+.21*sin(t),.69,z+.21*cos(t),.027,.027,.095,0x6a7174,6)
 }
 for(let k of [.72,6.54,13.48,y-.68])cyl(x,k,z,.19-k*.004,.193-k*.004,.04,0x7b8287)
 cyl(x,y+.03,z,1.34,.76,.38,trim,32)
 cyl(x,y+.31,z,1.641,1.624,.154,steel,40)
 cyl(x,y+.501,z,.653,1.641,.238,0x92989a,40)
 cyl(x,y+.678,z,.435,.679,.12,steel,32)
 rod5(x,y+.677,z,x,y+1.586,z,.018,trim)
 for(let i=0;i<16;i++){
  const t=i*tau/16,c=cos(t),s=sin(t),X=x+1.3*s,Z=z+1.3*c
  rod5(x+.10*s,y-.697,z+.10*c,X,y+.063,Z,.036,trim)
  box(X,y+.117,Z,.451,.23,.642,0x475258,t,-.69)
  box(x+1.462*s,y+.256,z+1.462*c,.422,.053,.405,steel,t)
 }
 const head=flush();head.name='飞碟 · 环形高杆灯'
 for(let i=0;i<16;i++){
  const t=i*tau/16
  box(x+1.394*sin(t),y+.008,z+1.394*cos(t),.393,.036,.544,0xffffff,t,-.69)
 }
 const glass=disc26.glass=new T.MeshBasicMaterial({color:0x87939b})
 const bulbs=flush(glass,false);bulbs.name='飞碟 · 十六面投光灯'
 const halo=genTex4(128,(a,w)=>{
  const grad=a.createRadialGradient(w/2,w/2,0,w/2,w/2,w/2)
  for(const [stop,c] of [[0,'#ffffff'],[.102,'#fffffdda'],[.22,'#faffed76'],[.44,'#deebff24'],[1,'#bfdcff00']])grad.addColorStop(stop,c)
  a.fillStyle=grad;a.fillRect(0,0,w,w)
 })
 const glow=disc26.glow=new T.Sprite(new T.SpriteMaterial({map:halo,transparent:true,opacity:0,depthWrite:false,blending:T.AdditiveBlending,fog:false}))
 glow.name='飞碟 · 夜间辉光';glow.position.set(x,y-.487,z);glow.scale.set(10.9,10.9,1);campus.add(glow)
 const shine=disc26.shine=new T.Mesh(new T.PlaneBufferGeometry(20,20),new T.MeshBasicMaterial({map:halo,color:0xfff9df,transparent:true,blending:T.AdditiveBlending,depthWrite:false,opacity:0}))
 shine.name='飞碟 · 步道光斑';shine.rotation.x=-pi/2;shine.position.set(x,.107,z-1.9);campus.add(shine)
 nightMast26(0)
}
function nightMast26(t){
 const d=disc26
 if(!d.glass)return
 const value=lightRamp26(.05,.74,t)
 d.level=value
 d.glass.color.setRGB(.53+value*2.55,.58+value*2.48,.61+value*2.13)
 d.glow.material.opacity=value*.94
 d.shine.material.opacity=value*(wintertime?.21:.14)
 d.glow.visible=d.shine.visible=value>.001
}
// Outside the foyers, use the existing local light for the path, statue and pedestrians.
function gardenFill26(light){
 const {x,z,y,level}=disc26
 if(!level||room||light.intensity>0)return
 const strength=1-lightRamp26(18,28,Math.hypot(p.x-x,p.z-z))
 if(strength<=0)return
 light.position.set(x,y-.68,z)
 light.distance=46
 light.intensity=level*strength*1.67
}
function lightRamp26(a,b,x){
 const u=clamp((x-a)/(b-a),0,1)
 return u*u*(3-2*u)
}

function parks18(){
 classGallery26();gardenLane26();highMast26()
 // East parterre, north/south axial path and circular paving below Confucius.
 const X=20.8,Z=-60.32
 const path=(x,z,w,d)=>paving5(campus,x,.048,z,w,d,'path')
 for(let [x,z,w,d] of [[X,Z,3.13,31.45],[X,-74.76,26.8,2.05],[-32,-68.54,34.1,2.1],[-45.1,-63.4,2.39,26],[-18.68,-61.45,2.02,28],[-32,-75.29,29.1,1.84],[-35,-72.11,1.77,6.28],[-29.3,-72.14,1.71,6.32],[-42,-54.3,6.28,1.26]])path(x,z,w,d)
 cyl(X,.048,Z,5.93,5.93,.073,0xd0c3aa,96)
 for(let i=0;i<5;i++)arc(X,Z,1.3+1.105*i,0,tau,.041,0x907967,.095,96)
 for(let j=0;j<32;j++){
  let a=j*tau/32
  lintel18(X+cos(a),Z+sin(a),X+5.89*cos(a),Z+5.89*sin(a),.092,.014,.031,0x9e917e)
 }
 for(let sign of [-1,1]){
  for(let t=-13;t<=12;t++)for(let k=0;k<=6;k++){
   let dx=sign*(2.53+1.72*k),dz=t
   if((X+dx>26.55&&X+dx<31.08)||(X+dx<18.73&&dz===-13)||dx*dx+dz*dz<44||Math.hypot(X+dx-21,Z+dz+68)<3.47)continue
   if(k===0||k===6||t===-13||t===12||k===1&&Math.abs(t)>6&&t%2===0)shrub43(X+dx,.103,Z+dz,.997,.61,.74,5)
  }
  for(let t of [-10.65,10.65])for(let k=0;k<3;k++){
   let x=X+sign*(4.69+2.91*k),z=Z+t
   if(x>26.58&&x<31.08)continue
   if(x>31.08&&x<32.7)x=32.73
   shrub43(x,.086,z,1.7,1.24,1.54,(k+3)%6)
  }
 }
 seat18(X-5.54,Z-3.93,2.14,'花园长椅');seat18(X+5.54,Z-3.93,-2.14,'花园长椅')
 for(let k=0;k<10;k++){
  let x=-43.8+k*2.26
  shrub43(x,.125,-77.55,1.31,.695,.901,5);shrub43(x,.126,-66.82,1.32,.66,.78,3)
 }
 for(let side of [-1,1])for(let i=0;i<11;i++){
  let x=side*4.68,z=-51.38-2.46*i
  box(x,.033,z,.831,.019,.84,0x938b7d)
  box(x,.048,z,.671,.013,.684,0xb0a894)
 }
 flush()
}


const lawns18=[
 [-58.55,-63,4.36,28],[-50.64,-60.53,7.16,27.8],[-39.6,-72.09,6.79,4.38],[-32.1,-72.11,3.32,4.42],[-24.33,-72.16,7.36,4.31],
 [-14.21,-61.1,5.94,28.6],[-9.25,-62.2,2.77,28.72],[9.17,-60.53,2.81,27.43],[12.97,-60.53,4.51,26.8],
 [17.03,-50.68,3.72,7.77],[17.03,-70.05,3.72,6.93],[24.67,-50.68,3.72,7.77],[24.67,-70.05,3.72,6.93],
 [27.0975,-60.45,.885,26.8],[32.3025,-60.45,3.445,26.8],[36.24,-69.3,3.27,9.67],[36.17,-50.29,3.15,6.66]
].map(([x,z,w,d])=>{
 // The last riser ends at -47.14. Keep even the outer blades inside the garden.
 const trim=Math.max(0,z+d*.5+47.67)
 return [x,z-trim*.5,w,d-trim]
})
function half18(x,z,t,e){
 const steel=0x23614d
 for(let a of [-1,1]){
  box(x+a*.9,3.51,t+1.1*e,.047,1.17,.108,steel)
  box(x,3.51+a*.56,t+1.1*e,1.84,.047,.108,steel)
  box(x+a*.36,3.36,t+1.15*e,.04,.5,.037,red)
  box(x,3.36+a*.25,t+1.15*e,.765,.04,.037,red)
 }
 rod5(x,2.27,t,x,3.48,t+1.08*e,.079,steel)
 box(x,3.48,t+.53*e,.15,.12,1.08,steel)
 box(x,3.51,t+1.1*e,1.83,1.12,.09,0xe4eade)
 const zz=t+1.45*e
 arc(x,zz,.234,0,tau,.041,0xd64e2d,3.055,25)
 for(let n=0;n<14;n++){
  const a=n*tau/14
  rod5(x+.23*cos(a),3.053,zz+.23*sin(a),x+.147*cos(a+.25),2.716,zz+.147*sin(a+.25),.011,white,5)
 }
}
function gym18(){
 const cream=0xede7d3,pearl=0xe7efef
 const face=campusLayout.gymFront
 const front=group5(campus,face.x,0,face.z,face.angle)
 front.name='体育馆 · 斜向玻璃前厅'
 batch5(front,()=>gymFront7(0,0),true)
 const P=face.outline.map(([x,z])=>[face.x+x,face.z+z])
 slab18(campus,P,16.446,pearl,'体育馆 · 梯形顶')
 for(let [i,[x,z]] of P.entries()){
  const [X,Z]=P[(i+1)%P.length]
  lintel18(x,z,X,Z,16.382,.19,.133,0xd4dddb)
  if(i===0)lintel18(x,z,X,Z,15.187,2.32,.164,cream)
  else if(i!==2)lintel18(x,z,X,Z,8.117,16.28,.22,cream)
 }
 for(let i=0;i<=83;i++){
  let x=-95.35+.393*i
  const v=x<-94.52?-38.9:-46.17-.3345*(x+62.49)
  lintel18(x,-47.65,x,v,16.478,.064,.043,0xd7dfe1)
 }
 for(let i=0;i<4;i++)for(let j=0;j<3;j++){
  let y=1.96+i*3.46,z=-46+j*2.31
  box(-95.67,y,z,.134,1.98,1.92,0x485459)
  for(let k of wings5)box(-95.749,y,z+k*.458,.025,1.82,.847,0x557684)
 }
 for(let s of wings5)for(let i=0;i<21;i++){
  let x=-79+7.1*s,z=-91.42+2.11*i
  box(x,15.336,z,3.07,.124,.79,0xabbfca,0,0,-s*.046)
  for(let j=-1;j<=1;j++)box(x+j*.958,15.409-j*.044*s,z,.898,.068,.604,0x7c969e,0,0,-s*.046)
 }
 gymVest211(P)
 // The second-year residence has its own deep entrance canopy.
 const Z=F25.z,west31=F25.x-F25.d/2
 box(west31-2.47,4.214,Z,5.41,.205,8.78,0x48545b)
 for(let k=-5;k<=5;k++)box(west31-2.46,4.349,Z+.782*k,5.28,.078,.754,0x839fa4)
 for(let s of wings5){
  let z=Z+4.12*s
  box(west31-4.61,2.039,z,.44,4.18,.42,0xcdcfc9);wall(west31-4.61,z,.44,.45)
  box(west31-4.61,.346,z,.55,.69,.55,0x747874)
  box(west31-2.43,4.017,z,5.33,.279,.302,0xe1ded1)
  box(west31-2.45,4.358,Z+4.318*s,5.61,.21,.157,0xdddbd3)
 }
 box(west31-5.173,4.244,Z,.154,.384,8.83,0xdbdcd7)
 flush()
}
function east18(){
 station21()
 // One tiled surface for the circular border, the red fan and the light brick surround.
 const bricks=genTex4(mobile?1024:2048,(a,n)=>{
  const r=seeded4(61801)
  a.scale(n/32,n/32);a.translate(-102,36.32)
  function fill(base,spread=18){
   let t=(r()-.5)*spread
   a.fillStyle='rgb('+base.map(c=>Math.floor(c+t)).join(',')+')'
  }
  a.fillStyle='#9b907c';a.fillRect(102,-36.32,32,32)
  for(let i=0;i<128;i++)for(let j=-1;j<65;j++){
   let x=102+j*.5+(i%2)*.25,z=i*.25-36.32
   fill((i+j)%3===0?[192,163,135]:[214,203,179],21)
   a.fillRect(x+.012,z+.012,.478,.228)
  }
  a.translate(111.38,-22.01)
  for(let i=0;i<48;i++){
   let ri=i*.25,N=Math.ceil((ri+.15)*tau/.447)
   for(let j=0;j<N;j++){
    let s=(j+i%2*.5)*tau/N
    a.beginPath();a.arc(0,0,ri+.249,s,s+tau/N);a.arc(0,0,ri,s+tau/N,s,true);a.closePath()
    fill(i===47||i===43?[118,83,66]:i===45?[159,122,91]:i<43&&cos(s)>.68?[166,105,88]:[216,202,180])
    a.fill();a.strokeStyle='#82685598';a.lineWidth=.012;a.stroke()
   }
  }
  for(let i=-2;i<=2;i++){
   a.beginPath();a.moveTo(0,0);a.lineTo(10.72*cos(.41*i),10.72*sin(.41*i));a.lineWidth=.073;a.strokeStyle='#84594b';a.stroke()
  }
 })
 const floor=new T.Mesh(new T.PlaneBufferGeometry(32,32),new T.MeshLambertMaterial({map:bricks}))
 floor.rotation.x=-pi/2;floor.position.set(118,.031,-20.32);floor.receiveShadow=true;floor.name='魁星楼东 · 拼花砖';campus.add(floor)
 box(123.93,-.193,-20.24,20.31,.392,32.65,0x968676)
 for(let [x,z,h] of [[128.9,-31.4,9],[116.5,-33.65,7],[121.58,-28.47,6.4],[124.94,-22.78,7],[118.1,-15.12,5],[111.66,-13.74,5.78],[132,-10.16,8.8],[131,-24.71,10],[131.08,-18.92,8.1]]){
  tree(x,z,h,'elm')
  cyl(x,.17,z,.939,.914,.32,0xb7ac9d,8);cyl(x,.348,z,.967,.967,.093,0xd0c5b1,8);cyl(x,.393,z,.8,.801,.02,0x585338,8)
  wall(x,z,1.58,1.58,.403)
 }
 seat18(128.68,-26.63,1.57,'广场长椅');seat18(128.67,-20.68,1.57,'广场长椅')
 bins21()
 flush()
}


;
'use strict'
// Precomputed single-scattering cloud field, combined with the current sun direction.
function installSky4(){
 const src=window.pano4||'m20/sky1.jpg'
 let tex=new T.TextureLoader().load(src,()=>{renderer.shadowMap.needsUpdate=true;lake4.dirty=true})
 window.skyMap4=tex;tex.wrapS=T.RepeatWrapping;tex.anisotropy=2
 Object.assign(sky.material.uniforms,climate15);sky.material.uniforms.cloudAtlas={value:tex}
 sky.material.vertexShader=`varying vec3 v;void main(){
  vec2 l=(position.xy+vec2(projectionMatrix[2][0],projectionMatrix[2][1]))/vec2(projectionMatrix[0][0],projectionMatrix[1][1]);
  v=vec3(l,-1.)*mat3(viewMatrix);
  gl_Position=vec4(position.xy,0.99999,1.);
 }`
 sky.material.fragmentShader=`uniform vec4 air15;uniform vec3 sol15;uniform float night15,elapsed15;uniform float dusk;uniform sampler2D cloudAtlas;varying vec3 v;
  void main(){
   vec3 d=normalize(v);
   vec2 uv=vec2(.5+atan(d.z,d.x)*.15915494309,.5+asin(clamp(d.y,-1.,1.))*.31830988618);
   float drift20=elapsed15*.00058;
   vec3 a=texture2D(cloudAtlas,uv+vec2(drift20,0.)).rgb;
   if (d.x<-.81) {
    float u20=1.+atan(-d.z,-d.x)*.15915494309;
    a=texture2D(cloudAtlas,vec2(u20+drift20,uv.y)).rgb;
   }
   vec3 evening=mix(vec3(1.,.686,.475),vec3(.124,.197,.36),pow(clamp(d.y*1.6,0.,1.),.6));
   float clouds=smoothstep(.045,.52,a.r-.53*a.b);
   evening+=vec3(.48,.265,.195)*clouds;
   float sg=max(0.,dot(d,sol15));
   evening+=vec3(.62,.31,.125)*(pow(sg,15.)+pow(sg,68.))+vec3(1.,1.,.8)*smoothstep(.99970,.99992,sg);

   float glow=pow(max(0.,dot(d,normalize(vec3(-.99,.81,.74)))),7.);
   a=mix(a,vec3(.764,.809,.853),.19);
   a+=vec3(1.,.862,.642)*glow*.22;
   evening=mix(evening,vec3(.406,.219,.397),.16);
   evening+=vec3(.319,.042,.096)*clouds*smoothstep(.04,.3,d.y);
    float t=elapsed15;
 vec3 skyCol=mix(a,evening,dusk);
 float h=pow(max(0.,dot(d,sol15)),9.);
 skyCol+=vec3(1.,.86,.64)*(.23*h+.74*pow(h,130.)+.65*smoothstep(.993,.999,h))*(1.-dusk);
 vec3 moon=normalize(vec3(.38,.34,-.845));
 float m=max(dot(d,moon),0.);
 float stars=fract(sin(dot(floor(uv*vec2(1420.,710.)),vec2(12.9898,78.233)))*43758.545);
 vec3 nightColor=mix(vec3(.41,.461,.606),vec3(.064,.108,.242),smoothstep(-.12,.58,d.y));
 nightColor+=vec3(.76,.81,.97)*(.09*clouds+.23*pow(m,64.)+1.8*smoothstep(.99957,.99972,m)+1.41*smoothstep(.998,.9999,stars)*smoothstep(.06,.41,d.y));
 skyCol=mix(skyCol,nightColor,night15);
 vec3 cover=mix(vec3(.824,.858,.9),vec3(.386,.44,.505),smoothstep(.01,.65,d.y))*(.79+.27*clouds);
 cover*=1.-.51*night15-.21*air15.y;
 skyCol=mix(skyCol,cover,air15.x);
 skyCol=mix(skyCol,vec3(.82,.849,.864)*(1.-night15*.52),air15.w);
 gl_FragColor=vec4(skyCol,1.);

  }`
 sky.frustumCulled=false
}
function fcStatic20(page){
 const w=page.width,h=page.height,hi=Math.max(w,h)
 if(hi<512)return page
 const scale=hi>=2048&&Math.min(w,h)>=512||FCStart20.safe&&hi>=1024?.25:.5
 const small=document.createElement('canvas')
 small.width=Math.max(1,Math.round(w*scale));small.height=Math.max(1,Math.round(h*scale))
 const ctx=small.getContext('2d')
 if(!ctx)throw Error('绘图内存不足')
 ctx.drawImage(page,0,0,small.width,small.height)
 page.width=page.height=1
 return small
}
function genTex4(size,make){
 const page=document.createElement('canvas');page.width=page.height=size
 make(page.getContext('2d'),size)
 const t=new T.CanvasTexture(fcStatic20(page));t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=mobile?2:6;return t
}
function seeded4(i){return ()=>((i=(Math.imul(1664525,i)+1013904223)>>>0)/4294967296)}
function noise4(s,r){
 const a=new Float32Array(s*s);for(let i=0;i<a.length;i++)a[i]=r()-.5
 return (x,y)=>{let i=Math.floor(x),j=Math.floor(y),k=(i+1)&(s-1),l=((j+1)&(s-1))*s
 x-=i;y-=j;i&=s-1;j=(j&(s-1))*s;x=x*x*(3-2*x);y=y*y*(3-2*y)
 return (a[i+j]*(1-x)+a[k+j]*x)*(1-y)+(a[i+l]*(1-x)+a[k+l]*x)*y}
}
// One tile atlas shared by the plaza, the side paths and the front of Zhiyuan.
// All borders wrap. Surface wear does not change the walking surface.
function stone24(){
 if(stone24.map)return stone24.map
 const c=document.createElement('canvas'),a=c.getContext('2d')
 const lite=window.FCStart20?.safe,n=c.width=c.height=lite?512:1024
 const r=seeded4(142245),noise=noise4(64,r)
 a.scale(n/1024,n/1024)
 a.fillStyle='#625f56';a.fillRect(0,0,1024,1024)
 for(let j=0;j<16;j++){
  let off=(j%2?-64:0)+r()*23-12
  const cuts=[off]
  for(let i=1;i<8;i++)cuts.push(off+i*128+Math.round(24*r()-12))
  cuts.push(1024+off)
  for(let i=0;i<8;i++){
   const x=cuts[i],y=j*64,w=cuts[i+1]-x,tone=178+r()*23-(r()<.071?16:0)
   const chip=()=>r()<.083?2.4+9*r():.15+1.9*r()
   const tl=chip(),tr=chip(),bl=chip(),br=chip(),h=63.6-.9*r(),s=.3+r()*.78
   const loose=r()<.053,bias=loose?1+r()*3:r()*.41
   const rim=new Path2D()
   rim.moveTo(tl,bias);rim.lineTo(w-tr,bias*.28);rim.lineTo(w-s,tr*.85)
   rim.lineTo(w-s,h-br);rim.lineTo(w-1.45-br,h);rim.lineTo(s+bl,h-bias*.33)
   rim.lineTo(s,h-bl);rim.lineTo(s,tl+bias);rim.closePath()
   const warmth=Math.round(r()*6),t=Math.round(tone)
   const split=r()<.045,seed=1+Math.floor(r()*100000)
   for(const d of (x<0?[0,1024]:x+w>1024?[0,-1024]:[0])){
    const rr=seeded4(seed)
    a.save();a.translate(x+d,y);a.clip(rim)
    a.fillStyle='rgb('+[t+warmth,t+1,t-warmth]+')';a.fillRect(0,0,w,64)
    const g=a.createLinearGradient(0,0,w*.21,63)
    g.addColorStop(0,'#54443624');g.addColorStop(.45,'#fffbf408');g.addColorStop(1,'#68584118')
    a.fillStyle=g;a.fillRect(0,0,w,64)
    a.strokeStyle=loose?'#31291c64':'#4d453829';a.lineWidth=loose?5:2;a.stroke(rim)
    a.strokeStyle='#fff8de99';a.lineWidth=loose?1.8:1.12
    a.beginPath();a.moveTo(s+1,h-bl-2);a.lineTo(s+1,tl+bias+1);a.lineTo(tl+1,bias+1);a.lineTo(w-tr,bias*.3+1);a.stroke()
    if(split){
     let u=rr()*w*.82,v=0
     a.beginPath();a.moveTo(u,v)
     for(let step=0;step<14;step++){u+=rr()*13-4;v+=rr()*7;a.lineTo(u,v)}
     a.strokeStyle='#4d443797';a.lineWidth=.65+rr();a.stroke()
    }
    for(let k=0;k<38;k++){
     a.fillStyle=k%4?'#42372b65':'#fef5d967'
     a.fillRect(rr()*w,rr()<.5?h-rr()*4:rr()*4,rr()*2+.7,rr()*1.3+.4)
    }
    a.restore()
   }
  }
 }
 // Granite inclusions, ingrained dirt and pale wear underfoot.
 const image=a.getImageData(0,0,n,n),p=image.data
 for(let j=0,i=0;j<n;j++)for(let k=0;k<n;k++,i+=4){
  const x=k*64/n,y=j*64/n
  const l=noise(x,y)*14+noise(x*.25,y*.25)*22+noise(x*.125,y*.125)*11+(r()-.5)*26-(r()>.958?49:0)
  p[i]+=l;p[i+1]+=l;p[i+2]+=l*.97
 }
 a.putImageData(image,0,0)
 const m=new T.CanvasTexture(c)
 m.wrapS=m.wrapT=T.RepeatWrapping;m.name='灰石 · 错缝与缺角';m.anisotropy=mobile?2:6
 return stone24.map=m
}
function path24(o,x,y,z,w,d,map=stone24()){
 const g=new T.PlaneBufferGeometry(w,d,Math.ceil(w/1.7),Math.ceil(d/1.7))
 const a=g.attributes.uv,v=g.attributes.position
 for(let i=0;i<v.count;i++)a.setXY(i,(x+v.getX(i))/5.6,(z-v.getY(i))/5.6)
 const m=new T.Mesh(g,new T.MeshLambertMaterial({map,side:T.DoubleSide}))
 m.name=map===pavement4.road?'柏油侧道':'林荫石板路';m.receiveShadow=true;m.rotation.x=-pi/2;m.position.set(x,y,z);o.add(m)
 return m
}
function rubber24(a,n,r){
 const img=a.createImageData(n,n),p=img.data,noise=noise4(64,r)
 for(let j=0,i=0;j<n;j++)for(let k=0;k<n;k++,i+=4){
  const x=k*64/n,y=j*64/n
  const abrasion=noise(x*.125,y*.125)+.41*noise(x*.25,y*.25)
  const g=(r()-.5)*46+noise(x,y)*18+(r()<.053?(r()-.58)*107:0)
  p[i]=163+abrasion*24+g;p[i+1]=92+abrasion*30+g;p[i+2]=84+abrasion*23+g;p[i+3]=255
 }
 a.putImageData(img,0,0)
 a.save();a.scale(n/1024,n/1024)
 for(let i=0;i<126;i++){
  const x=r()*1024,y=r()*1024
  a.save();a.translate(x,y);a.rotate((r()-.5)*2.34)
  a.strokeStyle=i%3?'#562c244c':'#ffeccf46';a.lineWidth=.5+2*r()
  a.beginPath();a.moveTo(-5,0);a.quadraticCurveTo(0,1,2+35*r(),r()*6-3);a.stroke()
  a.restore()
 }
 a.restore()
}
function pavement4(){
 const r=seeded4(2142),noise=noise4(128,r),pavement=stone24()

 const turf=genTex4(512,(a,n)=>{
  // Seamless microatlas. Large patches use a second, uncorrelated repeat.
  const R=seeded4(51077),grain=noise4(16,R),image=a.createImageData(n,n),p=image.data
  for(let j=0;j<n;j++)for(let i=0;i<n;i++){
   const x=i*16/n,y=j*16/n,t=grain(x,y)+.47*grain(x*2,y*2)+.2*grain(x*8,y*8)
   const s=R()*21+t*28,spot=clamp(3.74*(-grain(x,y)-.21),0,1)
   const k=(j*n+i)*4
   p[k]=91+s+spot*32;p[k+1]=121+s-spot*20;p[k+2]=53+.61*s+spot*7;p[k+3]=255
  }
  a.putImageData(image,0,0)
  for(let i=0;i<25300;i++){
   const x=R()*n,y=R()*n,h=R()*7+1,tilt=2.54*grain(x*16/n,y*16/n)+R()*3-1.5
   a.strokeStyle=i%13===0?'#dec0899d':i%7===0?'#35401fd6':i%4===0?'#bed47895':'#7b974481'
   a.lineWidth=.6+R()*.91;a.beginPath();a.moveTo(x,y);a.lineTo(x+tilt,y-h);a.stroke()
  }
 })
 turf.name='东园 · 补植草皮与裸土'
 const meadow27={xyz:[],uv:[],normal:[],ix:[],shade:[]}
 function turfPatch27(x,z,w,d){
  const {xyz,uv,normal,ix,shade}=meadow27
  const countX=Math.max(1,Math.ceil(w/.84)),countZ=Math.max(1,Math.ceil(d/.84))
  for(let j=0;j<=countZ;j++)for(let i=0;i<=countX;i++){
   const u=x+(i/countX-.5)*w,v=z+(j/countZ-.5)*d,k=xyz.length/3
   xyz.push(u,.112,v);uv.push(u/3.7,v/3.7);normal.push(0,1,0)
   const patch=noise(u*.441,v*.492)*.29+noise(u*2.37,v*2.99)*.146
   const rim=(i===0||i===countX||j===0||j===countZ)?.16:0
   let occlusion=0
   for(const [a,b] of trees){
    const r2=(u-a)**2+(v-b)**2
    if(r2<9)occlusion=Math.max(occlusion,.47/(1+1.33*r2))
   }
   const s=1-rim-occlusion*.773
   shade.push((1.12+patch*.63)*s,(1.07+patch)*s,(1.08+patch*.64)*s)
   if(i&&j)ix.push(k-countX-2,k-1,k,k-countX-2,k,k-countX-1)
  }
 }
 function turfBake27(){
  const g=new T.BufferGeometry()
  for(const [key,v,n] of [['position',meadow27.xyz,3],['normal',meadow27.normal,3],['uv',meadow27.uv,2],['color',meadow27.shade,3]])
   g.addAttribute(key,new T.Float32BufferAttribute(v,n))
  g.setIndex(meadow27.ix);g.computeBoundingSphere()
  const mat=new T.MeshLambertMaterial({map:turf,vertexColors:T.VertexColors})
  mat.onBeforeCompile=s=>{
   s.uniforms.meadowSeason27=climate15.season15
   s.fragmentShader='uniform float meadowSeason27;\n'+s.fragmentShader.replace('#include <map_fragment>',`#include <map_fragment>
    float cut27=texture2D(map,vUv*.324+vec2(.26,.61)).g;
    diffuseColor.rgb*=.867+.29*cut27;
    if(meadowSeason27<.5)diffuseColor.rgb*=vec3(1.04,1.094,1.);
    else if(meadowSeason27>2.5)diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.91,.947,.97),smoothstep(.24,.46,cut27));
    else if(meadowSeason27>1.5)diffuseColor.rgb*=vec3(1.25,.91,.97);
   `)
  }
  const lawn=new T.Mesh(g,mat)
  lawn.name='东园 · 补植草皮与裸土';lawn.receiveShadow=true;lawn.userData.garden27=true;campus.add(lawn)
 }
 function plane(x,z,w,d,y,map,scale){
  const g=new T.PlaneBufferGeometry(w,d,Math.ceil(w/4),Math.ceil(d/4));g.rotateX(-pi/2)
  let uv=g.attributes.uv
  for(let i=0;i<uv.count;i++)uv.setXY(i,(x+g.attributes.position.getX(i))/scale,(z+g.attributes.position.getZ(i))/scale)
  const a=new T.Mesh(g,new T.MeshLambertMaterial({map}));a.position.set(x,y,z);a.receiveShadow=true;campus.add(a)
 }
 plane(5.5,-31,225,216,.003,pavement,5.6)
 plane(5.5,-31,225,216,-.10,pavement,8.3)
 const road=genTex4(512,(a,n)=>{
  let dat=a.createImageData(n,n)
  for(let j=0;j<n*n;j++){
   let v=89+noise((j%n)/32,(j>>9)/32)*11+(r()-.5)*34+(r()>.973?r()*41:0)
   dat.data[j*4]=v;dat.data[j*4+1]=v+3;dat.data[j*4+2]=v+5;dat.data[j*4+3]=255
  }
  a.putImageData(dat,0,0)
  patina24(a,n,n,0)
 })
 road.name='细粒柏油';pavement4.road=road
 plane(5.5,9.5,219,113,.016,road,5.7)
 inlay4(road,r)
 function bed(x,z,w,d){
  wall(x,z,w,d,.126)
  turfPatch27(x,z,w,d)
  for(let s of [-1,1]){
   box(x+s*w/2,.09,z,.16,.18,d+.16,0xc7c7bd)
   box(x,.09,z+s*d/2,w,.18,.16,0xc7c7bd)
  }
 }
 for(let q of lawns18)bed(...q)
 turfBake27()
 // Bands of darker flame-cut granite along both pedestrian approaches
 for(let side of [-1,1]){
  for(let w of [3.5,3.87,6.3])box(side*w,.011,-69,.135,.017,23,0x897d70)
  for(let w of [-55,-63.2])box(-16.2,.012,w,.15,.016,9,0x9b9182,pi/2)
  for(let j=0;j<6;j++){
   let x=side*5.12,z=-62-j*2.42
   box(x,.016,z,.42,.014,.42,0x908a84,.785);box(x,.03,z,.21,.016,.21,0xcbb290,.785)
  }
 }
 flush()
 // Meadows, grasses and patchy clusters of perennials.
 const pockets=lawns18.map(([x,z,w,d])=>[x,z,w-.42,d-.4])
 dest=summer
 for(let [x,z,w,d] of pockets)bed43(x===32.3025?32.66:x,.113,z,x===32.3025?2.21:w,d)
 flush();dest=campus
 // ambient contact beneath columns and street furniture, feathered independently of the sun
 const shadow=genTex4(512,(a,n)=>{
   a.scale(n/144,n/66);a.translate(108,95)
   function spot(x,z,w,h,power){
    a.save();a.translate(x,z);a.scale(w,h)
    let rad=a.createRadialGradient(0,0,0,0,0,1)
    rad.addColorStop(0,'rgba(19,23,25,'+power+')');rad.addColorStop(.55,'rgba(21,25,30,'+power*.45+')');rad.addColorStop(1,'rgba(19,28,35,0)')
    a.fillStyle=rad;a.fillRect(-1,-1,2,2);a.restore()
   }
   for(let [x,z,w,d] of pockets)spot(x,z,w*.78+1,d*.78+1,.27)
   for(let x=-43;x<44;x+=3)spot(x,-84,6,3.5,.25)
   for(let z=-91;z<-45;z+=4)spot(-62,z,3.5,6,.29)
   for(let x=-94;x<-62;x+=3)spot(x,-47,6,3.2,.27)
   spot(0,-54,17,6,.67);spot(-32,-58.45,13,10,.79)
   for(let [x,z] of trees)spot(x,z,2.7,2.4,.34)
  })
 let m=new T.Mesh(new T.PlaneBufferGeometry(144,66,48,22),new T.MeshBasicMaterial({map:shadow,transparent:true,depthWrite:false}))
 m.position.set(-36,.024,-62);m.rotation.x=-pi/2;m.renderOrder=-1;campus.add(m)
}
// A small projected silhouette updates independently from the static sun map.
function characterShadow4(){
 const layer=new T.Scene(),lightCam=new T.OrthographicCamera(-2.1,2.1,2.1,-2.1,.01,20)
 const target=campusResources.target(256,256,{minFilter:T.LinearFilter,magFilter:T.LinearFilter,stencilBuffer:false})
 target.texture.generateMipmaps=false
 const cutout=new T.MeshBasicMaterial({color:0xffffff,side:T.DoubleSide,depthTest:false,depthWrite:false})
 const clones=[]
 hero.traverse(part=>{
  if(!part.geometry||part.material.transparent)return
  const s=new T.Mesh(part.geometry,cutout);s.matrixAutoUpdate=false;s.frustumCulled=false
  clones.push([part,s]);layer.add(s)
 })
 const projected=new T.Mesh(new T.PlaneBufferGeometry(4.2,4.2),new T.ShaderMaterial({
  transparent:true,depthWrite:false,
  uniforms:{stamp:{value:target.texture},power:{value:.38}},
  vertexShader:`varying vec2 t;void main(){t=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
  fragmentShader:`uniform sampler2D stamp;uniform float power;varying vec2 t;
   void main(){vec2 f=vec2(.0044,0.);
    float s=texture2D(stamp,t).r*4.;
    s+=texture2D(stamp,t+f.xy).r+texture2D(stamp,t-f.xy).r+texture2D(stamp,t+f.yx).r+texture2D(stamp,t-f.yx).r;
    gl_FragColor=vec4(.051,.083,.15,power*s*.125);}`
 }))
 projected.rotation.x=-pi/2;projected.visible=false;campus.add(projected)
 const flatten=new T.Matrix4().set(1,68/110,0,0, 0,.001,0,0, 0,-52/110,1,0, 0,0,0,1)
 layer.background=new T.Color(0);lightCam.up.set(0,0,-1)
 lightCam.position.set(0,5,0);lightCam.lookAt(vec(0,0,0))
 let lastStamp=-1
 return function(now){
  projected.visible=!room&&hero.visible&&mode==='play'
  if(!projected.visible)return
  const step=Math.abs(p.x)<10&&Math.abs(p.z+54)<6.2
  const onLawn=Math.abs(p.z+65)<5.4&&Math.abs(Math.abs(p.x)-9)<1.56
  const h=feet4.floor
  projected.position.set(p.x+(p.y-feet4.floor)*.618,Math.max(.036,h+.017,onLawn?.125:0),p.z-(p.y-feet4.floor)*.473)
  projected.material.uniforms.power.value=(1.-sunset*.7)*(step?.21:.37)
  if(now-lastStamp<(mobile?50:22))return
  lastStamp=now;hero.updateMatrixWorld(true)
  const proj=flatten.clone().multiply(new T.Matrix4().makeTranslation(-p.x,-p.y,-p.z))
  for(let [part,s] of clones){s.matrix.multiplyMatrices(proj,part.matrixWorld);s.matrixWorldNeedsUpdate=true}
  let update=renderer.shadowMap.needsUpdate;renderer.shadowMap.needsUpdate=false
  renderer.render(layer,lightCam,target,true);renderer.setRenderTarget(null)
  renderer.shadowMap.needsUpdate=update
 }
}
// A distant tree line and ridge profile. The mountain silhouettes surround the
// campus and remain stable when looking across the pond in different directions.
function hills4(){
 const rng=seeded4(7882)
 for(let band=0;band<3;band++){
  let vs=[],cs=[],ix=[],n=1536,base=[0x476f68,0x70939a,0x8daec4][band],col=new T.Color(base)
  let shade=new T.Color(0xc9d7da)
  let noise=noise4(128,rng),radius=228+band*55
  for(let i=0;i<=n;i++){
   let a=i/n*tau,r=radius+4*sin(a*12),h=(band*10+16)+6*sin(a*9+band)+9*sin(a*5-band*3)+4*sin(a*19+2*band)+2*sin(a*36+3.1*band)+noise(35*cos(a),25*sin(a))*4+rng()*.49
   for(let j=0;j<4;j++){
    let b=r-17*(3-j),y=j===0?-6:h*(j*.333)+(j===3?0:rng()*1.61)
    vs.push(cos(a)*b,y,sin(a)*b-30)
    let c=col.clone().lerp(shade,[.86,.59,.44,.32][j]).multiplyScalar(.982+.009*rng()+.049*sin(11*a))
    cs.push(c.r,c.g,c.b)
    if(i&&j){let k=i*4+j;ix.push(k-5,k-1,k,k-5,k,k-4)}
   }
  }
  for(let i=0;i<12;i++){vs[n*12+i]=vs[i];cs[n*12+i]=cs[i]}
  let g=new T.BufferGeometry();g.addAttribute('position',new T.Float32BufferAttribute(vs,3));g.addAttribute('color',new T.Float32BufferAttribute(cs,3));g.setIndex(ix)
  let m=new T.Mesh(g,ridgeMaterial20(band));campus.add(m)
 }
}
function inlay4(road,r){
 const rv=seeded4(794),track=genTex4(1024,(a,n)=>rubber24(a,n,rv))
 for(let [tex,ra,rb,h] of [[track,31.85,43.48,.034]]){
  let p=[],u=[],idx=[]
  const pt=(x,z)=>{p.push(x,h,z);u.push(x*.184,z*.184);return p.length/3-1}
  // Subdivide both lanes and bends, including triangles crossing the near plane.
  for(let s of [-1,1])for(let j=0;j<8;j++){
   const inner=ra+(rb-ra)*j/8,outer=ra+(rb-ra)*(j+1)/8
   for(let i=0;i<=100;i++){
    let x=-50+i,A=pt(x,7+s*inner),B=pt(x,7+s*outer)
    if(i)idx.push(A-2,A-1,B,A-2,B,A)
   }
   for(let i=0;i<=144;i++){
    let a=i*pi/144-pi/2,A=pt(s*(50+inner*cos(a)),7+inner*sin(a)),B=pt(s*(50+outer*cos(a)),7+outer*sin(a))
    if(i)idx.push(A-2,A-1,B,A-2,B,A)
   }
  }
  const g=new T.BufferGeometry()
  g.addAttribute('position',new T.Float32BufferAttribute(p,3));g.addAttribute('uv',new T.Float32BufferAttribute(u,2));g.setIndex(idx)
  g.computeVertexNormals()
  for(let i=0;i<g.attributes.normal.count;i++)g.attributes.normal.setXYZ(i,0,1,0)
  tex.name='EPDM 塑胶';let m=new T.Mesh(g,new T.MeshLambertMaterial({map:tex,side:T.DoubleSide}));m.receiveShadow=true;m.name=tex.name;campus.add(m)
 }
}

;
'use strict'
// North and south elevations share the same weather, limestone and reflective
// glass atlas as Qifeng Hall. All local measurements are in metres.
function secondarySnow4(roofs){
 const prev=dest;dest=winter
 for(let [x,y,z,w,d] of roofs)box(x,y+.065,z,w,.13,d,0xeff6ff)
 flush();dest=prev
}
function entrance4(x,z,offset,doorWidth,metal,frame){
 const {face}=fcArchitect4,A=face(x,z),s=doorWidth/2
 A.band(0,1.46,offset-.06,doorWidth+.21,2.92,.19,0x23323b)
 for(let i of [-1,1]){
  let width=s-1.21
  A.pane(i*(s-width*.5),1.405,offset+.06,width,2.68,14,0,0xaabbc6)
  A.band(i*(s-width*.5),1.14,offset+.08,width,.09,.05,0xced6c5)
  for(let u of [s,s-width])A.band(i*u,1.435,offset+.119,.09,2.87,.21,metal)
  if(width>1.55)A.band(i*(s-width*.5),1.41,offset+.098,.056,2.8,.109,metal)
  const rot=i*1.09,b=(u,y,w,h,d,c)=>box(x+i*1.49+u*cos(rot),y,z+offset+.657-u*sin(rot),w,h,d,c,rot)
  b(0,1.274,1.18,2.51,.088,0x426270)
  for(let k of [-1,1]){b(k*.581,1.279,.067,2.5,.121,metal);b(0,1.279+1.21*k,1.17,.086,.155,frame)}
  b(0,1.005,1.19,.099,.11,0xe2dbbe);b(-i*.437,1.162,.038,.55,.234,0xe8c782)
 }
 A.band(0,1.287,offset+.04,2.38,2.49,.037,0x353e40)
 A.band(0,1.725,offset+.066,1.51,1.35,.02,0x57736e)
 for(let k=-2;k<=2;k++)A.band(.34*k,1.714,offset+.078,.041,1.422,.018,0x84958d)
 for(let k=0;k<3;k++)A.band(0,2.312+.06*k,offset+.088,.413+.238*k,.025,.015,0xe1dfc4)
 A.band(0,2.501,offset+.117,doorWidth,.086,.158,metal)
 A.band(0,2.855,offset+.12,doorWidth+.21,.086,.208,frame)
 A.band(0,.034,offset+.596,doorWidth+.33,.065,1.72,0x757978)
 A.band(0,.075,offset+.728,2.91,.022,1.38,0x843931)
 for(let k of [-1,1])A.band(k*1.377,.088,offset+.728,.045,.009,1.38,0xc0a270)
}
function facade4(x,z,w,d,n,label){
 const {face,finish,letters,classroom,surface}=fcArchitect4
 const name=label.replace(/\s/g,''),study=name==='致远楼',south=name==='女生宿舍'
 const stone=0xf3eddc,edge=0xfffbec,shadow=0x656966,sill=0xc1c8c6,bronze=0xad8f5c
 const trim=study?0xa75a3f:south?0x995a4f:0x4c6970,accent=study?0x924531:south?0xc27a63:0x617f88
 const sidewall=study?0xe5c9a4:south?0xe1c9b4:0xd6dad3
 const F=z+d/2,H=n*3.35+.48,Y=H/2,sides=[-1,1],front=face(x,F),roof=[]
 wall(x,z,w,d);flush()
 box(x,Y,z,w,H,d,sidewall)
 const dims=[[front,w],[face(x,z-d/2,pi),w],[face(x-w/2,z,-pi/2),d],[face(x+w/2,z,pi/2),d]]
 for(let j=0;j<4;j++){
  const [a,L]=dims[j],{band,stonePanel}=a
  stonePanel(0,Y,.017,L,H,sidewall)
  band(0,.368,.063,L+.14,.71,.16,0x6d7476);band(0,.805,.092,L+.179,.158,.232,sill)
  band(0,H-.24,.073,L+.23,.302,.167,stone)
  for(let i of sides){
   let u=i*(L*.5-.29)
   band(u,Y,.1,.76,H,.25,stone)
   band(u-i*.47,Y,.15,.1,H,.15,trim)
   band(u,.4,.133,.77,.794,.31,shadow)
   if(j===0||j===1){
    cyl(x+u*(j===0?1:-1),Y,z+(d/2+.32)*(j===0?1:-1),.063,.063,H,0x9b9d94,8)
    for(let k=0;k<n;k++)band(u,.43+k*3.35,.326,.163,.055,.166,shadow)
   }
  }
  // Floors are marked by a drip edge, set back glazing and a separate apron.
  for(let k=0;k<n;k++){
   const y=2.02+k*3.35
   band(0,y+1.331,.088,L+.29,.17,.283,edge)
   band(0,y+1.168,.102,L+.18,.083,.15,accent)
  }
  let count=j===0?Math.max(1,Math.round((L*.5-4.4)/3.07)):Math.max(2,Math.round((L-1.76)/3.16))
  let pitch=j===0?(L/2-4.36)/count:(L-1.7)/count,ww=Math.min(2.38,pitch-.61)
  for(let col=0;col<count;col++)for(let side of (j===0?sides:[1])){
   const u=j===0?side*(3.51+pitch*(col+.5)):(col-(count-1)/2)*pitch
   const projected=j===0?col===count-1:col%4===1&&L>14
   let depth=projected?.274:.065
   if(projected){
    band(u,Y,.11,pitch-.069,H,.236,accent)
    stonePanel(u,Y,.24,pitch-.14,H,accent)
    band(u,H-.06,.236,pitch+.13,.16,.378,stone)
   }
   if(j===0&&col>0)band(u-side*pitch/2,Y,.171,.21,H,.4,stone)
   for(let k=0;k<n;k++){
    const y=2.013+k*3.35
    classroom(a,u,y,depth,ww,k,j===0,projected)
    if(j===0&&!study&&k>0){
     // Short Juliette guards with lower privacy panel.
     band(u,y-.79,depth+.318,ww+.32,.335,.068,trim)
     band(u,y-.42,depth+.338,ww+.33,.053,.066,shadow)
     for(let p=-2;p<=2;p++)band(u+p*(ww+.28)*.24,y-.716,depth+.323,.047,.603,.062,shadow)
     band(u,y-1.115,depth+.215,ww+.42,.14,.5,sill)
    }
    if(j>=2&&k>0&&col%3===1&&k%2!==0){
      band(u+.36,y-1.403,depth+.284,.82,.478,.472,0xcdcfc7)
      for(let l=0;l<4;l++)band(u+.284,y-1.526+l*.084,depth+.532,.511,.034,.023,0x6c7e82)
    }
   }
  }
 }
 box(x,H+.12,z,w+.79,.25,d+.76,edge)
 box(x,H+.27,z,w+.88,.097,d+.86,0x727d7d)
 box(x,H+.372,z,w+.22,.163,d+.26,0xb7b5a9)
 roof.push([x,H+.465,z,w+.53,d+.56])
 // Central stairwell, thermally broken glazing with daylight transoms.
 const {band,stonePanel,pane}=front
 band(0,(H+1.06)/2,.69,6.83,H+1.06,1.42,trim);wall(x,F+.762,7.068,1.531)
 stonePanel(0,(H+1.06)/2,1.41,6.81,H+1.06,accent)
 for(let l of sides){
  band(3.24*l,(H+.76)/2,1.01,.66,H+.76,1.64,stone)
  stonePanel(3.24*l,(H+.76)/2,1.842,.633,H+.76,stone)
  band(3.24*l,Y,1.88,.125,H-.16,.093,accent)
  for(let h of [.42,H-.08])band(3.24*l,h,1.786,.851,.23,.43,edge)
 }
 for(let k=1;k<n;k++){
  let y=k*3.35+1.842
  for(let q=-2;q<=2;q++){
   pane(q*1.014,y,1.459,1.027,2.55,12+((k+q+4)%4),k,0xdedddd)
   band(q*1.014+.508,y,1.493,.065,2.606,.13,sill)
  }
  band(-2.535,y,1.493,.065,2.606,.125,sill)
  for(let h of [-1.265,.64,1.265])band(0,y+h,1.521,5.2,.073,.129,stone)
  band(0,y+1.39,1.524,5.53,.128,.34,edge)
 }
 band(0,H+.502,1.488,7.306,1.393,.854,stone)
 band(0,H+1.146,.965,7.803,.237,2.491,edge)
 band(0,H+1.328,.993,7.984,.162,2.567,trim)
 roof.push([x,H+1.424,F+.98,7.932,2.499])
 if(study){
  const clock=surface(512,512,(g,W,H)=>{
   g.translate(256,256);g.fillStyle='#fffae6';g.beginPath();g.arc(0,0,245,0,tau);g.fill()
   g.strokeStyle='#906440';g.lineWidth=22;g.stroke()
   for(let i=0;i<60;i++){g.fillStyle='#25343b';g.fillRect(i%5?-2:-6,-221,i%5?4:12,i%5?11:34);g.rotate(tau/60)}
   g.fillRect(-8,-191,16,221);g.rotate(3.937);g.fillRect(-13,-146,26,167)
   g.fillStyle='#ad3230';g.beginPath();g.arc(0,0,17,0,tau);g.fill()
  })
  let m=new T.Mesh(new T.PlaneBufferGeometry(1.74,1.74),new T.MeshBasicMaterial({map:clock,alphaTest:.2,transparent:true}));m.position.set(x,H+.466,F+1.976);m.name='致远楼 · 时钟';dest.add(m)
  for(let l of sides)for(let k=-1;k<=1;k++)band(2.215*l,H+.463+k*.159,1.934,2.21,.051,.06,bronze)
 }else letters(x,H+.434,F+1.937,5.72,1.337,name,'red',false,.924)
 for(let l of sides){
  box(x+l*w*.278,H+.837,z-2,3.912,.794,2.903,0xa6a9a6)
  for(let j=0;j<3;j++)box(x+l*w*.278,H+.602+j*.171,z-.537,3.47,.063,.087,shadow)
  box(x+l*w*.278,H+1.285,z-2,4.072,.132,3.192,sill)
  roof.push([x+l*w*.278,H+1.362,z-2,4.046,3.095])
 }
 entrance4(x,F,1.548,5.71,sill,edge)
 band(0,3.219,2.161,8.07,.35,4.38,trim)
 band(0,3.598,4.127,8.143,.862,.521,stone)
 band(0,4.084,2.204,8.334,.128,4.642,sill)
 band(0,4.189,2.241,8.502,.109,4.761,edge)
 roof.push([x,4.249,F+2.213,8.42,4.7])
 for(let l of sides){
  let u=l*3.425
  wall(x+u,F+3.66,.487,.58)
  band(u,1.573,3.66,.487,3.125,.58,stone)
  stonePanel(u,1.573,3.966,.474,3.125,stone)
  band(u,.298,3.66,.593,.588,.716,shadow)
  band(u,2.983,3.66,.688,.249,.753,sill)
  for(let i=0;i<3;i++)band(l*(2.69+i*.429),3.012,2.535,.117,.143,3.67,bronze)
 }
 band(0,3.591,4.423,4.619,1.145,.211,bronze)
 letters(x,3.591,F+4.546,4.529,1.063,name,'gold',true,.894)
 finish(name)
 secondarySnow4(roof)
}
// Recessed display shelves, striped cloth awnings and side return windows.
// P8. Keep the 2.472 m walk-in opening in sync with the existing door leaves.
// Painted light-grey masonry, thin red coping and a folded sheet-metal fascia.
// All window strips share the same glass atlas and seasonal lighting pass.
function shop4(x,z,w,d,h,label){
 const {face,finish}=fcArchitect4
 const F=z+d/2,sides=[-1,1],front=face(x,F),frame=0x889297,trim=0xc2c8ca,base=0x7c8589,wallColor=0xe2e4e5
 flush()
 for(let s of sides){
  box(x+s*(w/2-.071),h*.5,z,.142,h,d,wallColor)
  box(x+s*(w*.25+.618),h*.5,F-.089,w*.5-1.236,h,.178,wallColor)
 }
 box(x,h*.5,z-d*.5+.08,w,h,.16,wallColor)
 box(x,3.421,F-.088,2.59,1.551,.179,wallColor)
 box(x,h-.018,z,w+.142,.122,d+.142,trim)
 box(x,h+.078,z,w+.198,.078,d+.198,0xa75c4c)
 box(x,h+.124,z,w+.094,.021,d+.077,0xb78172)
 for(const [a,L,side] of [[front,w,0],[face(x,z-d/2,pi),w,1],[face(x-w/2,z,-pi/2),d,2],[face(x+w/2,z,pi/2),d,3]]){
  const {band,pane,stonePanel}=a
  function section(u,len){
   stonePanel(u,h*.5,.023,len,h,wallColor)
   band(u,.179,.046,len,.336,.089,base)
   band(u,.381,.064,len,.068,.097,trim)
  }
  if(!side)for(const s of sides)section(s*(w*.25+.618),w*.5-1.236)
  else section(0,L)
  // A shallow projection, not an advertising sign. Long, fine vertical seams.
  const lip=side===0?.68:side===2?.37:.22
  band(0,3.321,lip*.48,L+.21,.122,lip+.137,0x858d91)
  band(0,3.632,lip,L+.254,.571,.078,0xc5cace)
  band(0,3.952,lip*.47,L+.29,.092,lip+.171,0xd5d8d9)
  band(0,3.345,lip+.025,L+.246,.036,.082,frame)
  const n=Math.ceil(L/1.18)
  for(let j=0;j<=n;j++)band(L*(j/n-.5),3.624,lip+.047,.017,.547,.028,0xa0a8ad)
  for(let s of sides){
   band(s*(L*.5-.044),3.62,lip*.48,.121,.577,lip+.041,trim)
   band(s*(L*.5-.143),1.818,.09,.106,2.939,.16,trim)
  }
  if(side===2)continue
  const windowBay=(u,width,count)=>{
   const y=side?2.317:1.945,H=side?1.228:1.947
   band(u,y,.072,width+.182,H+.182,.119,0x3d484f)
   for(let j=0;j<count;j++){
    const U=u+width*((j+.5)/count-.5)
    pane(U,y,.143,width/count-.055,H,12+(j+side)%4,0,0x9faeb3)
    band(U,y+H*.204,.178,width/count,.048,.075,frame)
   }
   for(let j=0;j<=count;j++)band(u+width*(j/count-.5),y,.185,.063,H+.126,.082,frame)
   band(u,y-H/2-.061,.164,width+.206,.108,.336,trim)
   band(u,y+H/2+.036,.146,width+.156,.062,.116,frame)
  }
  if(side===1)for(let j=-3;j<=3;j++)windowBay(j*3.24,2.468,2)
  else if(side===3)for(let s of sides)windowBay(s*2.579,2.654,2)
  else for(let s of sides){
   windowBay(s*7.211,7.64,5)
   wall(x+s*7.211,F+.159,7.803,.338)
  }
 }
 const {band,pane}=front
 for(let s of sides){
  band(s*1.978,1.492,.113,1.481,2.823,.178,0x49585e)
  pane(s*1.994,1.436,.219,1.337,2.596,13,0,0xb8ccce)
  for(let u of [1.242,2.723])band(s*u,1.496,.252,.121,2.91,.142,frame)
  band(s*1.987,1.076,.256,1.457,.106,.096,trim)
  band(s*1.987,.236,.256,1.471,.274,.098,frame)
  band(s*1.131,.09,.65,.032,.004,1.488,trim)
  band(s*1.978,3.157,.471,1.163,.046,.17,0xfff2cd)
 }
 band(0,2.772,.178,5.53,.107,.341,trim)
 band(0,2.908,.178,5.553,.155,.419,frame)
 band(0,.035,.334,5.55,.069,1.602,0x888785)
 band(0,.079,.548,2.373,.019,1.704,0x776f6a)
 finish(label)
 secondarySnow4([[x,h+.136,z,w+.17,d+.15]])
 storeShelter26({x,z,w,d})
}
// West of the store. Long axis east-west, the open side faces the school.
function storeShelter26(shop){
 const width=13.08,back=-1.68,r=1.72,eave=2.19,rise=.74,bays=5
 const X=shop.x-shop.w/2-width/2-.26,Z=shop.z+shop.d/2-1.77
 const root=group5(campus,X,.043,Z)
 root.name='小卖部西侧 · 弧顶车棚'
 const steel=0x737e84,rail=0xabb8c1,coal=0x374148
 const ground=path24(root,0,-.006,2.86,width+.85,9.62)
 ground.material.color.set(0xf1f3f4)
 // A single translucent canopy follows the elliptical steel ribs.
 const profile=t=>[eave+rise*Math.sin(t),-r*Math.cos(t)]
 const verts=[],normals=[]
 const seg=16
 function vertex(x,t){
  const [y,z]=profile(t),ny=r*Math.sin(t),nz=-rise*Math.cos(t),len=Math.hypot(ny,nz)
  verts.push(x,y+.019,z);normals.push(0,ny/len,nz/len)
 }
 for(let i=0;i<seg;i++){
  const a=i*pi/seg,b=(i+1)*pi/seg,L=width/2+.084
  vertex(-L,a);vertex(-L,b);vertex(L,a)
  vertex(L,a);vertex(-L,b);vertex(L,b)
 }
 const skin=new T.BufferGeometry()
 skin.addAttribute('position',new T.Float32BufferAttribute(verts,3))
 skin.addAttribute('normal',new T.Float32BufferAttribute(normals,3))
 const cap=new T.Mesh(skin,new T.MeshLambertMaterial({side:T.DoubleSide,color:0xb2cfe0,transparent:true,opacity:.72,depthWrite:false}))
 cap.name='雾蓝采光板'
 root.add(cap)
 batch5(root,()=>{
  box(0,1.047,back,width,2.093,.13,0xbfc5c8)
  box(0,.148,back+.029,width,.298,.184,0x777d80)
  box(0,2.069,back,width+.048,.068,.204,rail)
  wall(X,Z+back,width,.14)
  for(let j=0;j<=bays*2;j++){
   const x=(j/bays/2-.5)*(width-.16)
   if(!(j%2)){
    for(let s of [-1,1]){
     const v=1.50*s
     box(x,1.09,v,.068,2.18,.068,steel)
     box(x,.114,v,.132,.228,.132,coal)
     box(x,.026,v,.204,.047,.204,rail)
     wall(X+x,Z+v,.085,.085)
     rod5(x,1.871,v,x,2.18,s*1.172,.026,steel,5)
     for(let k of [-1,1])if(j+k>=0&&j+k<=bays*2)rod5(x,1.867,v,x+k*.351,2.15,v,.021,steel,5)
    }
    box(x,eave-.02,0,.043,.052,r*2,steel)
   }
   for(let i=0;i<seg;i++){
    const [y,z]=profile(i*pi/seg),[Y,V]=profile((i+1)*pi/seg)
    rod5(x,y,z,x,Y,V,j%2?.016:.029,j%2?0x6b7f89:steel,5)
   }
  }
  for(let i=0;i<=8;i++){
   const [y,z]=profile(i*pi/8)
   box(0,y-.024,z,width+.186,i%8?.026:.102,i%8?.039:.079,i%8?rail:steel)
  }
  for(let z of [-1.49,1.49])box(0,eave-.052,z,width,.082,.075,0x5a656b)
  // Two-wheelers are angled slightly differently. Each pair leaves room for
  // another scooter. Collision follows the tyres, not the entire bay.
  const tyre=new T.TorusBufferGeometry(1,.083,5,18)
  const rim=new T.TorusBufferGeometry(1,.043,4,18)
  const rubber=0x242629,alloy=0xb9c4c9
  for(let bay=0;bay<bays;bay++)for(let i=0;i<2;i++){
   if(bay===2&&i===0)continue
   const id=bay*2+i,ebike=id%3===0||id===5
   const center=(bay+.5-bays/2)*(width-.16)/bays+(i?.511:-.511)
   const turn=.107+Math.sin(id*1.107)*.112
   const shift=-.127+.18*Math.cos(2.34*id)
   const color=[0x748c94,0x2b383f,0xa63c3b,0xe2dbcf,0x4d5355,0x37495b,0x74292c,0x3b7d82,0x525967,0xaab6ba][id]
   const size=ebike?.23:.309,cy=size*1.086
   function point(y,z,off=0){return [center+turn*z+off,y,z+shift]}
   function tube(y,z,h,v,t,c,off=0,b=off){rod5(...point(y,z,off),...point(h,v,b),t,c,5)}
   function body(y,z,w,h,d,c,tilt=0){box(...point(y,z),w,h,d,c,turn,tilt)}
   for(let side of [-1,1]){
    let z=.552*side
    add(tyre,...point(cy,z),size,size,ebike?.44:.30,rubber,pi/2+turn)
    add(rim,...point(cy,z),size*.878,size*.878,.202,alloy,pi/2+turn)
    for(let i=0;i<5;i++){
     const v=size*.886*sin(i*pi/5),w=size*.886*cos(i*pi/5)
     tube(cy+v,z+w,cy-v,z-w,ebike?.012:.004,alloy)
    }
    tube(cy,z,.29,0,.023,coal)
    tube(cy,z,side===1?.737:.79,side===1?.39:-.269,.023,color)
   }
   const bar=ebike?.984:1.063
   tube(.692,.389,bar,.312,.019,alloy)
   tube(bar,.312,bar,.312,.017,alloy,-.278,.278)
   for(const s of [-1,1])tube(bar,.312,bar,.271,.026,rubber,.17*s,.282*s)
   if(ebike){
    body(.29,.04,.363,.112,.729,coal)
    body(.478,-.263,.308,.298,.417,color)
    body(.687,-.318,.341,.112,.588,0x303135)
    body(.509,.354,.331,.482,.146,color,-.271)
    body(.834,.363,.264,.161,.146,color)
    body(.838,.442,.189,.106,.032,0xe9e4cc)
    body(.596,-.575,.159,.137,.042,0xb68242)
    body(.778,-.591,.298,.244,.106,coal)
    for(const s of [-1,1]){
     tube(.984,.321,1.172,.35,.01,steel,.174*s,.273*s)
     box(...point(1.18,.35,.274*s),.116,.079,.041,coal,turn)
    }
   }else{
    tube(.277,0,.892,-.175,.024,color)
    tube(.277,0,.796,.36,.028,color)
    tube(.628,-.124,.703,.391,.017,color)
    tube(.853,-.18,.915,-.18,.021,alloy)
    tube(.621,-.168,cy,-.552,.016,color)
    body(.927,-.201,.153,.069,.267,rubber)
    body(.723,-.531,.176,.029,.356,steel)
    body(.728,.578,.343,.033,.284,coal)
    for(let j=0;j<=3;j++){
     body(.759+j*.055,.713,.346,.013,.011,steel)
     for(let s of [-1,1])tube(.736,.704,.932,.691,.007,steel,s*.162)
    }
    for(let s of [-1,1]){
     tube(.73,.438,.927,.438,.009,steel,s*.165)
     tube(.93,.438,.93,.704,.009,steel,s*.165)
     tube(.298,0,.298+s*.129,0,.012,steel,.039*s,.086*s)
     box(...point(.298+s*.129,0,.132*s),.097,.021,.05,coal,turn)
    }
    body(.932,.569,.361,.015,.243,steel)
   }
   wall(X+center,Z+shift,ebike?.544:.378,1.698)
  }
 },true)
}
// Three walk-through bays at the south entrance. Posts on the original fence
// line stay outside the centre walk and the guard room's narrow approach.
// Paifang at the main entrance. Four stone pylons, three independent bays.
let track8,gateBlock8,rightGate23
function slideEntry8(x,z){
 let open=clamp((8.1-Math.hypot(x,z-66))/5,0,1)
 let span=6.084-5.35*open*open*(3-2*open)
 if(rightGate23){
  const {mesh,block}=rightGate23
  const k=clamp((5.47-Math.hypot(x-6.016,z-66))/3,0,1)
  const width=3.201-2.791*k*k*(3-2*k)
  if(mesh.scale.x!==width/3.201){
   mesh.scale.x=width/3.201;block[0]=7.752-width;sync13(mesh)
   renderer.shadowMap.needsUpdate=true
  }
 }
 if(track8.scale.x===span/6.084)return
 track8.scale.x=span/6.084;gateBlock8[0]=2.997-span
 renderer.shadowMap.needsUpdate=true
}
function front4(z){
 flush()
 const o=group5(campus);o.name='正门 · 白石牌坊'
 const white=0xf1ebdd,off=0xded9c9,band=0x39312d,bas=0x483f3a,top=0xc2aa7f,teal=0x21443f,face=0xefe5ce
 const rand=seeded4(721183)
 const slab=(x,y,v,w,h,d,c,ry=0,rx=0,rz=0)=>box(x,y,z+v,w,h,d,c,ry,rx,rz)
 function board(parent,x,y,v,w,h,paint,name,transparent=false){
   let m=tex5('V8_gate_'+name,2048,512,paint,transparent);m.name=name
   let q=face5(parent,x,y,z+v,w,h,m);q.name=name;return q
 }
 const script='"STKaiti","Kaiti SC","Songti SC",serif'
 batch5(o,()=>{
  for(let k of wings5)for(let i of [0,1]){
   const x=k*(i?8.54:3.72),H=i?11.235:13.427,L=i?.948:.906
   // Granite sock, red-brown stone transition and capped ivory shaft.
   slab(x,1.095,0,1.61,2.19,1.704,bas);wall(x,z,1.61,1.72)
   for(let side of wings5)for(let j=0;j<3;j++){
    slab(x,.318+j*.605,side*.859,1.591,.594,.026,j===1?0x413934:0x483c35)
    slab(x+side*.812,.318+j*.605,0,.022,.594,1.64,0x514341)
   }
   slab(x,2.031,0,1.629,.652,1.742,0x8b6e5a)
   slab(x,2.395,0,1.665,.076,1.77,0xa38269)
   slab(x,(H+2.398)/2,0,L,H-2.398,1.19,white)
   for(let j=0;j<7;j++)slab(x,2.584+j*1.044,.599,L-.009,.009,.008,off)
   slab(x,H-1.068,0,L+.023,2.136,1.204,top)
   for(let [h,m,c] of [[.033,.084,band],[.153,.056,off],[2.014,.052,band],[2.154,.091,band],[2.264,.056,0xae9978],[2.33,.079,white]])slab(x,H-h,0,L+.076,m,1.277,c)
   slab(x,H+.031,0,L+.131,.069,1.366,0x5b4e40)
  }
  for(let k of [-1,0,1]){
   const u=k*6.13,L=k?4.818:7.442,Y=k?7.355:9.55
   slab(u,Y-2.403,0,L-.713,1.358,.927,white)
   for(let side of wings5) {
    slab(u,Y-2.383,side*.472,L-1.172,.688,.046,face)
    for(let q of wings5)slab(u,Y-2.38+.351*q,side*.517,L-1.081,.043,.068,off)
    for(let q of wings5)for(let i=0;i<4;i++){
      let x=u+q*(L/2-.704-i*.221)
      if(!k&&Math.abs(x)<1.809)continue
      slab(x,Y-2.38+.087*sin(i*1.7),side*.514,.172,.125,.054,i%2?off:0xe6dbc6,0,0,.27*sin(i))
    }
   }
   slab(u,Y-1.748,0,L-.577,.15,1.193,0xede5d2)
   slab(u,Y-3.044,0,L-.617,.141,1.178,off)
   for(let s of wings5){
    for(let i=0;i<4;i++)slab(u+s*(L/2-.625-i*.086),Y-3.397+i*.088,0,.321+i*.183,.107,.929,0x8e7253)
    let e=u+s*(L*.5-.558)
    slab(e,Y-1.32,0,.18,1.71,1.051,white)
   }
   const n=k?2:4
   for(let i=0;i<n;i++){
    let x=u+(i-(n-1)/2)*(L-1.148)/n
    for(let s of wings5){
      let v=s*.389
      slab(x,Y-.835,v,.127,1.451,.127,0x49362b)
      for(let j=0;j<4;j++)slab(x,Y-1.515+j*.15,v,.361+j*.166,.148,.376,j%2?0x20372e:teal)
      for(let a of wings5){
       slab(x+a*.356,Y-.939,v,.885,.109,.136,0x422f27,0,0,.638*a)
       slab(x+a*.236,Y-1.159,v,.137,.341,.167,0x364435)
      }
    }
    slab(x,Y-1.031,0,1.212,.106,1.882,band)
    slab(x,Y-.965,0,.17,.148,2.495,0x584034)
   }
   slab(u,Y-.504,0,L-.366,.14,1.12,0x543d30)
   slab(u,Y-.192,0,L-.394,.505,2.14,white)
   const W=L-.424,N=Math.round((W-.325)/.162)
   for(let s of wings5){
    slab(u,Y-.113,1.127*s,W,.136,.389,off)
    slab(u,Y-.259,1.057*s,W-.083,.068,.277,0xb9aa91)
    for(let i=0;i<9;i++)slab(u+(i-4)*W*.099,Y-.345,1.083*s,.066,.129,.112,0x453e34)
    // Slope, staggered clay pan tiles, curved coping and eave caps
    slab(u,Y+.215,s*.571,W-.354,.116,1.234,0x89432e,0,s*.398)
    for(let j=0;j<N;j++){
     const X=u+(j+.5-N*.5)*(W-.327)/N
     for(let l=0;l<5;l++){
      const d=l*.217,level=Y+.531-.424*d
      rod5(X,level,z+s*d,X,level-.088,z+s*(d+.239),.058,[0xb45735,0x90412b,0x9b432e,0x803522][Math.floor(rand()*4)],9)
     }
     rod5(X,Y+.054,z+s*1.146,X,Y+.054,z+s*1.2,.062,0x7d3828,10)
    }
    for(let a of wings5){
      slab(u+a*(W*.5-.089),Y+.346,s*.567,.194,.305,1.323,white,0,s*.408)
      slab(u+a*(W*.5-.093),Y+.625,0,.228,.39,.412,white,0,0,a*.198)
    }
   }
   slab(u,Y+.645,0,W-.213,.233,.282,white)
   slab(u,Y+.789,0,W-.28,.057,.304,off)
  }
  slab(0,7.193,.667,3.423,.941,.326,0x86522a)
  for(let s of wings5){
   slab(1.657*s,7.193,.84,.049,.937,.091,0xf0b467)
   slab(0,7.193+.46*s,.84,3.409,.036,.091,0xf0b467)
   for(let j=0;j<2;j++)slab(s*1.206,6.652+j*1.025,.781,.092,.113,.116,band)
  }
  board(o,0,7.19,.846,3.252,.872,(g,W,H)=>{
   g.fillStyle='#b97a42';g.fillRect(0,0,W,H)
   for(let i=0;i<920;i++){g.fillStyle=rand()<.4?'#eaa85826':'#54312020';g.fillRect(rand()*W-220,rand()*H,110+rand()*971,rand()*3)}
   ;[...'凤城一中'].forEach((t,i)=>{for(let [c,x,y] of [['#ffd888',6,6],['#231609',0,0]])ink5(g,t,275+i*500+x,260+y,377,c,427,script,800)})
   grain5(g,W,H,rand,19)
  },'凤城一中 · 木匾')
  slab(0,6.126,0,6.533,.694,1.073,0x462720)
  board(o,0,6.126,.547,6.469,.624,(g,W,H)=>{
    g.fillStyle='#68221e';g.fillRect(0,0,W,H)
    g.fillStyle='#411c1d'
    for(let j=0;j<H;j+=6)g.fillRect(0,j,W,1.45)
    for(let i=0;i<W;i+=5)g.fillRect(i,0,1.18,H)
  },'正门 · 电子屏')
 },true)
 // Extend shafts vertically above the granite plinth. Keep stone bases at grade.
 for(let child of o.children){
   if(child.geometry===unit5){if(child.position.y>5)child.position.y+=1.05;continue}
   const p=child.geometry.attributes.position
   for(let j=0;j<p.count;j++)if(p.getY(j)>3.001)p.setY(j,p.getY(j)+1.05)
   p.needsUpdate=true;child.geometry.computeBoundingSphere()
 }
 const c=group5(campus);c.name='正门 · 题字影壁与警务室'
 batch5(c,()=>{
  slab(10.04,1.018,0,1.865,2.036,.798,0x746956);wall(10,66,1.884,.813)
  const u=16.59
  slab(u,1.68,.066,11.72,3.36,.696,0xb7a386);wall(u,66,11.72,.868)
  slab(u,3.382,0,11.96,.151,.974,0xbba991)
  for(let i=0;i<3;i++)slab(u,3.443+.054*i,0,11.906-.067*i,.052,.858-.085*i,0xaba18d)
  for(let s of wings5){
   slab(u,1.969+s*.945,.443,11.106,.07,.081,0xd1bc95)
   slab(u+s*5.527,1.965,.443,.074,1.96,.083,0xd1bc95)
  }
  board(c,u,2.026,.434,10.821,1.626,(g,W,H)=>{
   const R=seeded4(585)
   g.fillStyle='#c7b490';g.fillRect(0,0,W,H);grain5(g,W,H,R,25)
   g.save();g.scale(1,1.66)
   for(let [i,t] of [...'為中華之崛起而讀書'].entries())ink5(g,t,167+206*i,153+R()*15,148,'#37261e',174,script,600)
   g.restore()
  },'正门 · 为中华之崛起而读书')
  for(let i=0;i<6;i++)for(let j=0;j<26;j++){
    let x=9.504+.529*j+(i%2)*.24
    if((x<10.8||i<3||x>22.28)&&x<22.58)slab(x,.166+.324*i,.425,.518,.311,.128,[0x777364,0x827767,0x8b806c][i%3])
  }
  slab(u,.181,1.201,12.249,.362,1.272,0x9e957f);wall(u,67.14,12.25,1.24,.39)
  for(let j=0;j<8;j++)shrub43(u+(j-3.5)*1.417,.314,z+1.091,.642,.927,.554,j,1)
  for(let k=0;k<7;k++){
   let x=10.3+k*1.963
   cyl(x,.102,z+3.48,.187,.232,.204,0xaba191,18)
   add(balls[1],x,.41,z+3.48,.291,.291,.291,0xc9bda4)
   wall(x,z+3.48,.489,.489,.708)
  }
  const X=-14.31,Z=1.106
  slab(X,1.848,Z,8.681,3.666,5.351,0x1d2a35);wall(X,z+Z,8.681,5.351)
  slab(X,3.801,Z,9.21,.571,5.914,0x203249)
  slab(X,3.451,Z,9.257,.097,5.946,0x8b9aa1)
  slab(X,.326,Z,8.898,.652,5.553,0x474848)
  for(let s of wings5){
   for(let j=-3;j<=3;j++){
    slab(X+j*1.146,2.173,Z+2.698*s,1.108,2.153,.061,[0x3a525c,0x324a51,0x476068][(j+3)%3])
    slab(X+j*1.146,2.894,Z+2.747*s,1.12,.064,.044,0x202932)
   }
   for(let j=-1;j<=1;j++)slab(X+4.36*s,2.164,Z+j*1.46,.066,2.159,1.403,0x354649)
  }
  for(let j=-6;j<=6;j++)slab(X+j*.645,3.389,Z+2.833,.203,.071,.114,0xe4d6b3)
  text5(c,'公 安    POLICE',X,3.821,z+Z+2.969,3.984,.515,'#e2eff8','#203249')
  text5(c,'31',-10.456,1.883,z+Z+2.786,.467,.412,'#fff','#23416c')
  slab(-9.691,.696,.235,.747,1.39,.922,0x2b3332);wall(-9.63,z+.23,.814,.962)
  slab(-9.691,1.369,.741,.344,.098,.023,0xd93429)
  for(let j=0;j<4;j++){
    let x=-11.04-j*2.081
    add(balls[1],x,.311,z+4.731,.289,.281,.289,0x98948d);wall(x,z+4.731,.478,.478,.6)
  }
  for(let j=-2;j<=2;j++)slab(j*1.521,.04,9.8,.036,.004,16.9,0x9d8a58)
  for(let i=1;i<5;i++)slab(3.267,.04,4.321+i*2.481,1.127,.004,.047,0xa38c56)
  const tex=genTex4(512,(g,n)=>{
    g.fillStyle='#77797a';g.fillRect(0,0,n,n);grain5(g,n,n,seeded4(12),63)
  })
  tex.name='正门 · 花岗岩引道'
  const pad=face5(c,0,.028,79,234,26,new T.MeshLambertMaterial({map:tex}),0,-pi/2)
  pad.geometry=unit5.clone()
  for(let i=0;i<4;i++){const uv=pad.geometry.attributes.uv;uv.setXY(i,uv.getX(i)*79,uv.getY(i)*9)}
  pad.receiveShadow=true
  slab(0,-.08,30,244,.1,9.98,0x434648)

 },true)
 for(let [x,d,n] of [[3.002,6.084,14],[7.752,3.201,8]]){
  let g=group5(campus,x,0,z);g.name='正门 · 黑钢伸缩门'
  batch5(g,()=>{
   let m=d/n
   for(let i=0;i<=n;i++){
    let u=-i*m
    for(let s of wings5){
     box(u,.883,.181*s,.045,1.591,.051,0x292624)
     rod5(u,1.657,.179*s,u,1.803,0,.023,0x3b322d)
     if(i<n)for(let dir of wings5)for(let y of [.685,1.239])
       rod5(u,y+.28*dir,.184*s,u-m,y-.28*dir,.184*s,.023,0x443b39)
     if(!(i%2))box(u,.132,s*.178,.163,.156,.111,0x181b1d)
    }
    box(u,1.74,0,.052,.094,.148,0x988570)
   }
   box(-d,.779,0,.258,1.518,.487,0x3c3630)
  },true)
  let b=wall(x-d*.5,66,d,.493)
  if(x===3.002){track8=g;gateBlock8=b}else rightGate23={mesh:g,block:b}
 }
 slideEntry8(0,82)
}

;
/* The upper hall — a single room shared by the tournament and the two assembly layouts. */
window.auditorium4=function(type,label){
 'use strict'
 const both=[-1,1],X=18,Z=21.2,H=10.7,assembly=type==='ceremony',grad=String(label).includes('毕业')
 const steel=0x5e7473,iron=0x344b4f,cream=0xe4e0cf,inox=0xb8c4c0,red=0xad2629,brass=0xdfae58
 let seed=1841
 function r(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
 function paint(w,h,f){
  const c=document.createElement('canvas');c.width=w;c.height=h
  const a=c.getContext('2d');a.textAlign='center';a.textBaseline='middle';f(a,w,h)
  const map=new T.CanvasTexture(fcStatic20(c));map.anisotropy=4;return map
 }
 function sheet(name,x,y,z,w,h,mat,ry=0,rx=0,tiles=1){
  const o=new T.Mesh(new T.PlaneBufferGeometry(w,h,Math.max(tiles,Math.ceil(w/2.5)),Math.max(tiles,Math.ceil(h/2.5))),mat)
  o.position.set(x,y,z);o.rotation.set(rx,ry,0,'YXZ');o.name=name;indoor.add(o);return o
 }
 function ink(a,s,x,y,h,c,max=900,font='STKaiti, KaiTi, "Songti SC", serif'){
  a.font='bold '+h+'px '+font;a.fillStyle=c;a.fillText(s,x,y,max)
 }
 function tone(a,x,y,u,v,...cols){
  const g=a.createLinearGradient(x,y,u,v)
  cols.forEach((c,i)=>g.addColorStop(i/(cols.length-1),c))
  return g
 }
 function tube(x,y,z,xx,yy,zz,r,c,n=7){
  const v=vec(xx-x,yy-y,zz-z),l=v.length()
  const e=new T.Euler().setFromQuaternion(new T.Quaternion().setFromUnitVectors(vec(0,1,0),v.normalize()),'YXZ')
  const k='aud'+n
  add(cache[k]||(cache[k]=new T.CylinderBufferGeometry(1,1,1,n)),(x+xx)/2,(y+yy)/2,(z+zz)/2,r,l,r,c,e.y,e.x,e.z)
 }
 // Flush sports floor. Continuous beech grain, green lacquer, apron, FIBA court lines and class stations.
 const floor=paint(2048,2048,(a,w,h)=>{
  a.save();a.translate(w/2,h/2);a.scale(w/36,h/42.4)
  a.fillStyle='#936041';a.fillRect(-18,-21.2,36,42.4)
  for(let j=-128;j<128;j++){
   const z=j*.17
   for(let x=-18-r()*2;x<18;){
    const len=1.65+r()*1.6
    a.fillStyle='hsl('+(31+r()*5)+',48%,'+(69+r()*7)+'%)'
    a.fillRect(x,z,len-.006,.164)
    for(let k=0;k<6;k++){
     a.fillStyle=k%2?'#75451f1b':'#fff8c930'
     a.fillRect(x+len*r()*.33,z+r()*.14,len*(.23+r()*.41),r()*.02)
    }
    x+=len
   }
  }
  function strip(x,y,w,h,col){a.fillStyle=col;a.fillRect(x-w/2,y-h/2,w,h)}
  function line(p,c='#fbfbe2',bw=.068){a.lineWidth=bw;a.strokeStyle=c;a.beginPath();p(a);a.stroke()}
  function circle(x,y,r,start=0,end=tau){line(b=>b.arc(x,y,r,start,end))}
  for(let z of [-3.2,9]){
   a.save();a.translate(0,z);a.scale(1,.755)
   for(let s of both){
    line(b=>b.rect(s*11.1-2.9,-2.45,5.8,4.9));circle(s*8.2,0,1.8)
    let q=s===1?pi:0,U=Math.asin(6.6/6.75)
    circle(12.425*s,0,6.75,q-U,q+U)
    circle(12.425*s,0,1.25,q-pi/2,q+pi/2)
    for(let t of both){
     strip(12.51*s,t*6.60,3.06,.064,'#fefadf')
     for(let d of [1.75,2.67,3.58,4.5])strip(s*(14-d),2.57*t,.064,.23,'#fefadf')
    }
   }
   line(b=>b.rect(-14,-7.5,28,15));strip(0,0,.065,15,'#fffdec')
   circle(0,0,1.8)
   a.restore()
  }
  // One green doubles court, including the short and long service lines,
  // white singles sidelines, alleys and a flush net line.
  a.save();a.translate(0,-12.81)
  strip(0,0,15.58,6.19,'#28796a')
  const u=6.70/.899,v=3.05/1.061,c='#f3f4e8'
  for(let s of both){
   for(let x of [u,5.94/.899,1.98/.899])strip(x*s,0,.048,2*v,c)
   for(let y of [v,2.59/1.061])strip(0,y*s,2*u,.046,c)
   strip(s*4.34/.899,0,4.72/.899,.046,c)
  }
  strip(0,0,.038,2*v,c)
  a.restore()
  for(let s of both){
   for(let j=-5;j<=5;j++){
    const z=j*3.6
    a.save();a.translate(s*17.12,z);a.scale(8.33,1.6)
    let glow=a.createRadialGradient(0,0,0,0,0,1)
    glow.addColorStop(0,'#e6fffe61');glow.addColorStop(.61,'#eaffff14');glow.addColorStop(1,'#fffff100')
    a.fillStyle=glow;a.fillRect(-1,-1,2,2)
    a.restore()
    a.save();a.translate(s*17.96,z);a.transform(-s,.227,0,1,0,0)
    for(let k=0;k<4;k++){
     const x=.26+k*1.5
     for(let t of both){
      const y=t*.636
      a.fillStyle=tone(a,x,y,x+1.415,y,'#fffcdd3e','#fffdee29','#fffdee12')
      a.fillRect(x,y-.56,1.41,1.12)
     }
    }
    a.restore()
   }
   a.fillStyle=tone(a,18*s,0,13*s,0,'#1c282c66','#172f3508','#ffffff00')
   a.fillRect(s*18,-21.2,-s*5,42.4)
   a.fillStyle=tone(a,0,21.2*s,0,16*s,'#1a1c2788','#172f350c','#ffffff00')
   a.fillRect(-18,21.2*s,36,-s*5.2)
  }
  for(let s of both){
   for(let z of [-3.2,9]){
    a.save();a.translate(17.27*s,3.6*(Math.round(z/3.6-.5)+.5));a.scale(.642,.721)
    let g=a.createRadialGradient(0,0,.18,0,0,1);g.addColorStop(0,'#0d1b33bb');g.addColorStop(.5,'#071c3240');g.addColorStop(1,'#02123000')
    a.fillStyle=g;a.fillRect(-1,-1,2,2);a.restore()
   }
  }
  if(assembly)for(let i=0;i<6;i++)for(let s of both){
   let z=-14+1.43*i,L=mobile?7:10
   strip(s*(1.26+.395*(L-1)),z-.28,.79*L,.04,'#fffed7')
   a.fillStyle='#fbf4df';a.beginPath();a.arc(s*(1.26+.79*L),z-.28,.31,0,tau);a.fill()
   ink(a,(2*i+(s>0?2:1))+'班',s*(1.26+.79*L),z-.28,.217,'#2e4048',.52)
   for(let j=0;j<L;j++){
    const x=s*(1.26+j*.79)
    if(i===0){
     let t=x-s*.075
     strip(t,-14.64,.797,.03,'#fff4e1')
     a.fillStyle='#f9f7e7';a.beginPath();a.arc(t,-14.64,.207,0,tau);a.fill()
     ink(a,(j+1)+'',t,-14.65,.192,'#355051',.291)
    }
    const shadow=a.createRadialGradient(x,z+.24,.01,x,z+.24,.62)
    shadow.addColorStop(0,'#00112266');shadow.addColorStop(1,'#07181b00')
    strip(x,z+.24,1.24,1.24,shadow)
   }
  }
  a.restore()
 })
 const wood=new T.MeshLambertMaterial({map:floor})
 // Screen-space-independent reflections of the banks of windows and ceiling lights.
 wood.onBeforeCompile=function(shader){
  shader.vertexShader='varying vec3 gymPoint;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n gymPoint=(modelMatrix*vec4(position,1.)).xyz;')
  shader.fragmentShader='varying vec3 gymPoint;\n'+shader.fragmentShader.replace('#include <tonemapping_fragment>',`
   vec3 gp5=gymPoint-vec3(-79.,4.25,-70.); gl_FragColor.rgb*=vec3(.927,.92,.94);
   if(gp5.x>11.35 && gp5.x<15.07 && gp5.z>15.39 && gp5.z<20.91)discard;
   vec3 v=gymPoint-cameraPosition;
   float a=max(.0001,abs(v.x));
   float t=(16.1-sign(v.x)*gp5.x)/a;
   vec2 seam27=gp5.zx*vec2(7.61,.93);
   float flank27=fract(seam27.x);
   float edge27=min(flank27,1.-flank27);
   vec2 cell27=floor(vec2(seam27.x,fract(floor(seam27.x)*.41)+seam27.y*.27));
   float wax27=fract(sin(dot(cell27,vec2(.324,25.18)))*3191.2);
   float scar27=(1.-smoothstep(.003,.032,edge27))*(1.-smoothstep(3.,12.,length(v)));
   gl_FragColor.rgb*=vec3(.976,.939,.912)*(.98+.053*wax27-.079*scar27);
   vec2 wallPoint=vec2(gp5.z+v.z*t,-v.y*t);
   vec2 cell=abs(fract(wallPoint/vec2(3.82,1.46)+.5)-.5);
   float bright=(1.-smoothstep(.29,.46,cell.x))*(1.-smoothstep(.36,.52,cell.y));
   bright*=smoothstep(0.,1.5,wallPoint.y)*(1.-smoothstep(5.4,8.,wallPoint.y))*(1.-smoothstep(18.,21.3,abs(wallPoint.x)));
   vec2 skyCell=abs(fract((gp5.xz+v.xz*7.55/max(.001,-v.y))/vec2(6.5,3.6)+.5)-.5);
   float beam=1.-smoothstep(0.,.163,length(skyCell));
   gl_FragColor.rgb=mix(gl_FragColor.rgb,vec3(.87,.96,1.),.254*bright+.118*beam);
   vec2 pen=vec2(gp5.x+16.09,gp5.z);
   float glass=abs(fract((pen.y-.366*pen.x)/3.82+.5)-.5);
   float splash=smoothstep(1.6,2.3,pen.x)*(1.-smoothstep(12.,13.,pen.x))*(1.-smoothstep(.285,.367,glass));
   gl_FragColor.rgb+=vec3(.159,.131,.066)*splash*(.26+.74*smoothstep(.013,.032,glass));
   #include <tonemapping_fragment>`)
 }
 sheet('实木运动地板',0,.055,0,36,42.4,wood,0,-pi/2,72)
 // Diffuse daylight beyond the steel window frames. Branches are built in layers at different depths.
 function outside(j){
  return new T.MeshBasicMaterial({map:paint(256,512,(a,w,h)=>{
   a.fillStyle=tone(a,0,0,0,h,'#b9daea','#eff9f9','#fffee6','#bee3cf');a.fillRect(0,0,w,h)
   for(let k=0;k<7;k++){let x=r()*w,y=288+r()*80;a.fillStyle='#dae2dc';a.fillRect(x,y,120,300)}
   function sprig(x,y,d,size,n){
    let xx=x+size*sin(d),yy=y-size*cos(d)
    a.strokeStyle='#4e575488';a.lineWidth=Math.max(1,n*n*.5);a.beginPath();a.moveTo(x,y);a.lineTo(xx,yy);a.stroke()
    if(n>0)for(let k of both)sprig(xx,yy,d+k*(.23+r()*.56),size*(.63+r()*.21),n-1)
    if(n<3)for(let m=0;m<12;m++){
     a.fillStyle=['#59846d80','#81b07480','#48847489','#bada94a0','#f0fbea96'][m%5]
     a.beginPath();a.arc(xx+(r()-.5)*50,yy+(r()-.5)*49,r()*11+1,0,tau);a.fill()
    }
   }
   for(let i=0;i<4;i++)sprig(240*r(),572,(r()-.5)*.7,65+r()*67+(j===1?30:0),5)
   a.fillStyle=tone(a,0,0,w,h,'#fcffffd6','#fbffff7d','#ffffff30');a.fillRect(0,0,w,h)
  })})
 }
 const panes=Array(5).fill(athleticsGlass22())
 const cladding=new T.MeshLambertMaterial({map:paint(1024,512,(a,w,h)=>{
  a.fillStyle=tone(a,0,0,0,h,'#455356','#939990','#cbc4b9','#dedbce','#ded9ce','#b6b6ae');a.fillRect(0,0,w,h)
  for(let k=0;k<124;k++){let u=k*w/124;a.fillStyle='#3a474750';a.fillRect(u,0,.86,h);a.fillStyle='#fff6e773';a.fillRect(u+1,0,.84,h)}
 })})
 function banner(i,z,msg){
  const mat=new T.MeshBasicMaterial({map:paint(128,1024,(a,w,h)=>{
   a.fillStyle=tone(a,0,0,w,0,'#ad2f27','#d74534','#ba342d','#c5382a','#ac2d25');a.fillRect(0,0,w,h)
   a.strokeStyle='#ffc069';a.lineWidth=1.8;a.strokeRect(5,5,w-10,h-10)
   let step=965/msg.length
   ;[...msg].forEach((c,j)=>ink(a,c,64,31+step*(j+.5),Math.min(86,step*.95),'#fff4d4',105))
  })})
  sheet('誓师条幅',17.32*i,5.22,z,.83,7.09,mat,-i*pi/2)
  for(let s of both)box(17.326*i,5.22+3.55*s,z,.053,.053,.96,brass)
 }
 const lines=['十年磨剑我一定能行百日苦战必定成功','三年立志凌绝顶百日竞舸破浪行','惜时笃志坚韧博学','心有所向未来可期','今日我以一中为荣明日一中以我为荣','百日冲刺金榜题名','书山有路勤为径学海无涯苦作舟','少年自有凌云志','只争朝夕不负韶华','志存高远脚踏实地']
 for(let i of both){
  wall(i*X,0,.24,42.4);wall(0,i*Z,36,.24)
  gymSide7(i,X,H,cladding,sheet)
  sheet('吸音板',0,H/2,i*Z,36,H,i<0?cladding:new T.MeshBasicMaterial({color:0xf1e8d9}),i<0?0:pi)
  box(i*17.9,.57,0,.13,1.14,42.4,0x758b82)
  box(i*17.83,.16,0,.13,.32,42.4,0x42575a)
  box(i*17.81,1.1,0,.22,.09,42.4,cream)
  box(0,.53,i*21.1,36,1.05,.12,0x80988e)
  for(let j=0;j<=11;j++){
   let z=(j-5.5)*3.6
   box(i*17.67,5.3,z,.39,10.6,.31,0x9ba9a3)
   for(let x of [17.439,17.86])box(i*x,5.3,z,.087,10.6,.43,0xc0c5b6)
   box(i*17.52,.87,z,.52,1.74,.6,0x456260)
   box(i*16.68,8.39,z,3.06,.21,.255,0x81928d,0,0,-i*.765)
   if(j>0&&j<11)banner(i,z+((j===5||j===8)?1.093:0),lines[(j+(i<0?2:6))%lines.length])
   if(j===11)continue
   z+=1.8
   sheet('透明高窗',i*17.93,4.18,z,2.48,6.13,panes[(j+(i<0?3:0))%5],-i*pi/2)
   for(let h=0;h<=4;h++)box(i*17.851,1.17+h*1.51,z,.122,.069,2.55,iron)
   for(let k=-1;k<=1;k++)box(i*17.85,4.18,z+k*1.23,.116,6.13,.07,steel)
   box(i*17.8,7.28,z,.19,.12,2.68,cream)
   for(let k of both)box(i*17.73,4.17,z+k*1.28,.32,6.17,.09,0xc9c6b9)
   if(j%2===0){
    box(i*17.81,8.17,z,.11,.59,1.36,iron)
    for(let l=-2;l<3;l++)box(i*17.71,8.15+.103*l,z,.12,.053,1.33,inox)
   }
  }
  if(i<0)for(let x=-16;x<17;x+=4){
   box(x,5.32,i*21.05,.35,10.6,.28,0x9aa8a3)
   if(x===16)continue
   sheet('高窗',x+2,7.14,i*21.03,3.215,2.82,panes[(x+16)/4%5],i<0?0:pi)
   for(let j of [-1,0,1])box(x+2,7.14+1.39*j,i*20.975,3.34,.074,.11,steel)
   for(let j=-2;j<=2;j++)box(x+2+.811*j,7.14,i*20.975,.06,2.84,.11,steel)
  }
 }
 gymRig22(indoor,lines)
 // Steel roof. Deep green I-beams, corrugated deck, separate clerestories, galvanized ducts and service runs.
 sheet('钢承板',0,H,0,36,42.4,cladding,0,pi/2)
 const glow=new T.MeshBasicMaterial({map:paint(128,128,(a,w,h)=>{
  let g=a.createRadialGradient(64,64,0,64,64,63)
  g.addColorStop(0,'#f8ffffed');g.addColorStop(.27,'#e5ffff75');g.addColorStop(.51,'#e4fcff23');g.addColorStop(1,'#c9edff00')
  a.fillStyle=g;a.fillRect(0,0,w,h)
 }),transparent:true,blending:T.AdditiveBlending,opacity:.77,depthWrite:false,side:T.DoubleSide})
 const skylight=new T.MeshBasicMaterial({map:paint(128,256,(a,w,h)=>{
  a.fillStyle=tone(a,0,0,w,h,'#c5e7ed','#f9fffd','#a6c4ca');a.fillRect(0,0,w,h)
  for(let k=0;k<24;k++){a.fillStyle='#98b8b999';a.fillRect(k*5.333,0,1.16,h)}
 })})
 for(let i=-8;i<=8;i++)box(i*2.19,10.421,0,.15,.39,42.4,0x314f4c)
 for(let j=-5;j<=5;j++){
  let z=j*3.6
  if(j<5){
   const b=z+1.8
   box(0,9.35,b,35.46,.39,.134,0x71827c)
   box(0,9.155,b,35.46,.086,.367,0x5b6d66)
   box(0,10.28,b,35.46,.195,.21,steel)
   for(let k=-11;k<11;k++)box((k+.5)*1.6,9.833,b,1.79,.073,.071,steel,0,0,(k%2?.481:-.481))
   for(let i=-3;i<=3;i++){
    const x=2.18+i*4.38
    sheet('采光天窗',x-1.07,10.47,b-1.8,1.61,2.32,skylight,0,pi/2)
    for(let s of both)box(x-1.07,10.38,b-1.8+s*1.2,1.86,.13,.121,0x7c8882)
   }
  }
  if(j%2)continue
  for(let i=-2;i<=2;i++){
   let x=i*6.5
   cyl(x,9.383,z,.023,.023,2.019,iron,6)
   cyl(x,8.426,z,.135,.137,.43,steel)
   cyl(x,8.129,z,.15,.39,.216,steel)
   cyl(x,8.02,z,.398,.4,.073,inox,18)
   cyl(x,7.965,z,.36,.316,.066,0xffffff,18)
   for(let k=0;k<2;k++)sheet('顶灯',x,7.968,z,2.05,1.365,glow,k*pi/2)
  }
 }
 for(let s of both){
  for(let i of [4.1,12.1]){
   const x=s*i
   box(x,8.93,0,.75,.437,42.4,0x879c93)
   box(x,8.727,0,.78,.053,42.4,0x6a8280)
   for(let j=-5;j<=5;j++){
    const z=j*3.6
    box(x,8.91,z,.815,.495,.075,0xaabcaf)
    if((j+1)%2){box(x,8.69,z+1.76,.59,.042,.85,iron);for(let k=-3;k<=3;k++)box(x,8.661,z+1.76+.111*k,.56,.042,.038,inox)}
   }
  }
  tube(s*14.66,8.94,-21.2,s*14.66,8.94,21.2,.095,0x8d4940)
  tube(s*15.04,8.94,-21.2,s*15.04,8.94,21.2,.076,inox)
  for(let i=-5;i<=5;i++)box(s*14.85,8.834,3.6*i,.82,.055,.08,steel)
 }
 // The rim and board stay on the original scoring coordinates. Each cantilever
 // goes back to a structural pier, not to the glass between two piers.
 flush()
 const glass=new T.MeshBasicMaterial({color:0xc5e6df,transparent:true,opacity:.163,depthWrite:false,side:T.DoubleSide})
 for(let side of both)for(let z of [-3.2,9]){
  const x=side*12.65,xx=side*12.29
  const column=3.6*(Math.round(z/3.6-.5)+.5),pier=side*17.39,tip=x+side*.102
  const green=0x83945d,edge=0x455137,guy=0x36402f,pad=0x462b2c
  wall(side*17.29,column,.48,.61)
  box(pier,3.56,column,.223,4.48,.54,green)
  box(side*17.24,1.07,column,.253,2.14,.604,pad)
  box(side*17.103,1.06,column,.027,2.039,.531,0x583635)
  for(const t of both)box(side*17.097,1.066,column+t*.267,.018,2.06,.018,pad)
  // Folded sheet-steel boom with a dark underside, hub and cable stays.
  const mount=side*17.23,arm=side*12.89
  const angle=Math.atan2(column-z,arm-mount),length=Math.hypot(arm-mount,z-column)
  box((mount+arm)/2,3.294,(z+column)/2,length,.219,.264,green,angle)
  box((mount+arm)/2,3.179,(z+column)/2,length,.027,.272,edge,angle)
  box((mount+arm)/2,3.401,(z+column)/2,length,.017,.263,0xabb185,angle)
  box(mount,3.28,column,.156,.497,.461,edge)
  box(arm,3.342,z,.243,.319,.372,edge)
  for(const t of both){
   for(const dy of [-.191,.191])box(side*17.141,3.28+dy,column+t*.169,.033,.044,.044,0xb9b79a)
   const vz=z+t*.628
   // Outboard anchors are through-bolted into the upper window beam.
   const anchor=column+1.78*t
   box(side*17.665,6.314,anchor,.21,.317,.187,edge)
   tube(side*17.57,6.314,anchor,tip,4.021,vz,.019,guy)
   tube(side*17.57,6.314,anchor,side*17.288,6.15,anchor+(vz-anchor)*.059,.037,green)
   tube(side*15.35,3.41,(column+z)/2,tip,4.021,vz,.046,edge)
   tube(arm,3.283,z,tip,3.281,vz,.044,green)
   box(tip,3.643,vz,.075,.894,.063,0x6e7c4c)
   // Clear backboard with a pale perimeter and red target inside.
   box(x,3.535,z+t*.905,.085,1.18,.055,0xbfc3af)
   box(x,3.535+t*.566,z,.085,.056,1.82,0xc3c8b6)
   box(x-side*.041,3.364,z+t*.306,.02,.474,.034,0xa72f1c)
   box(x-side*.041,3.364+t*.227,z,.02,.034,.646,0xab321e)
   box(x,3.011,z+t*.911,.142,.27,.073,0x273237)
   tube(x-side*.037,3.696,z+t*.135,x-side*.037,3.903,z,.018,0xb83125)
   tube(x-side*.037,3.696,z+t*.135,x-side*.037,3.696,z,.018,0xb83125)
  }
  box(x,2.937,z,.149,.104,1.881,0x232f31)
  sheet('钢化玻璃篮板',x,3.54,z,1.79,1.1,glass,-pi/2*side)
  box(x-.122*side,3.076,z,.247,.074,.148,0xc64d24)
  for(let k=0;k<24;k++){
   let a=k*pi/12,b=a+pi/12
   tube(xx+cos(a)*.258,3.08,z+sin(a)*.258,xx+cos(b)*.258,3.08,z+sin(b)*.258,.023,0xf3571b)
  }
  netBasket20(side,xx,z)
 }
 flush()
 const motto22=new T.MeshBasicMaterial({map:paint(2048,512,(a,w,h)=>{
  a.scale(1,4/3)
  for(const [j,line] of ['快乐工作四十年','健康生活一辈子'].entries())for(let k=0;k<7;k++){
    ink(a,line[k],(k+.5)*w/7,98+j*181,122,'#933e39',146,'"STKaiti","Songti SC",serif')
  }
 }),transparent:true,depthWrite:false})
 sheet('体育馆 · 山墙标语',0,5.67,20.766,19.88,3.59,motto22,pi)
 // Front stage. Footlights, pleated valances and the red carpet stay in place between events.
 const curtainTex=paint(1024,512,(a,w,h)=>{
  a.fillStyle=tone(a,0,0,0,h,'#571727','#b52c33','#c63137','#93202a','#681423');a.fillRect(0,0,w,h)
  for(let i=0;i<48;i++){
   const x=i*w/48
   a.fillStyle=tone(a,x,0,x+w/48,0,'#47091ecf','#6a061854','#ec633a55','#ba291627','#620c15c9');a.fillRect(x,0,w/48+.2,h)
  }
 })
 const curtain=new T.MeshBasicMaterial({map:curtainTex})
 sheet('舞台丝绒幕',0,4.78,-20.61,19.25,7.13,curtain)
 box(0,.51,-19.42,19.2,1.02,3.47,0x7d3e30)
 for(let i=-42;i<=42;i++)box(i*.225,.531,-17.663,.181,.928,.076,0x935338)
 box(0,1.051,-19.43,19.3,.092,3.68,0xb92327)
 const carpet=new T.MeshLambertMaterial({map:paint(1024,256,(a,w,h)=>{
  a.fillStyle=tone(a,0,0,0,h,'#7a141a','#a82220','#b32523','#c52720')
  a.fillRect(0,0,w,h)
  for(let j=0;j<24576;j++){
   a.fillStyle=j%2?'#32031229':'#ff7a5121'
   a.fillRect(w*r(),h*r(),1+r(),1+r())
  }
  for(let i of both){
   let x=512+i*435
   let t=a.createRadialGradient(x,92,24,x,92,167);t.addColorStop(0,'#38051be3');t.addColorStop(1,'#43101c00')
   a.fillStyle=t;a.fillRect(x-168,0,336,h)
  }
  let t=a.createRadialGradient(732,156,28,732,156,110);t.addColorStop(0,'#200313d9');t.addColorStop(1,'#4d021b00')
  a.fillStyle=t;a.fillRect(621,45,222,222)
 })})
 sheet('红毡',0,1.118,-19.43,19.3,3.68,carpet,0,-pi/2)
 box(0,1.093,-17.598,19.31,.06,.048,0xba2a21)
 box(0,1.001,-17.593,19.27,.041,.048,brass)
 wall(0,-19.42,19.25,3.62,1.116);wall(0,-20.34,13.31,.55)
 for(let k=0;k<5;k++){
  const z=-17.475+.254*k,h=(5-k)*.185
  box(0,h/2,z,3.84,h,.26,red);box(0,h-.017,z+.127,3.85,.034,.046,brass)
  wall(0,z,3.84,.25,h)
 }
 for(let s of both){
  for(let j=0;j<14;j++){
   const x=s*(6.85+j*.187)
   cyl(x,4.56,-19.834+sin(j*1.72)*.05,.151,.149,6.935,j%2?0xa12125:0xc63331,9)
   cyl(x,3.37,-19.834+sin(j*1.72)*.05,.155,.155,.087,brass,9)
  }
  box(s*8.22,4.47,-20.075,2.61,6.6,.23,0x8a2327)
  wall(s*8.14,-19.92,2.64,.435)
  box(s*10.14,.67,-18.96,.746,1.24,.815,0x202b33);wall(s*10.14,-18.96,.74,.814)
  for(let j=0;j<2;j++)for(let d of [.25,.17,.076])tube(s*10.14,.399+j*.566,-18.591,s*10.14,.399+j*.566,-18.479+d*.217,d,d===.17?0x28343d:0x48525a,20)
  for(let x of [12.44,15.68]){
   box(s*x,1.575,-20.928,2.69,3.15,.21,iron)
   for(let i of both){
    box(s*x+i*.648,1.55,-20.771,1.254,3.024,.137,0x7b978b)
    box(s*x+i*.648,2.121,-20.686,1.087,1.348,.059,0xb7d5d1)
    box(s*x+i*.648,1.14,-20.63,1.225,.058,.091,inox)
   }
   sign(s*x,3.523,-20.72,1.37,.36,'安全出口','#ffffff','#0c7558')
  }
  for(let z of [-15,-3,3,15]){
   box(s*16.15,.532,z,.625,.092,3.6,0xc8975a)
   for(let k of both){
    box(s*16.15,.263,z+k*1.4,.508,.5,.146,0x306e65)
    box(s*16.15,.04,z+k*1.4,.62,.075,.32,0x23504d)
   }
   wall(s*16.15,z,.64,3.68,.575)
  }
 }
 for(let i=-4;i<=4;i++){
  const x=2.13*i
  for(let j=-10;j<=10;j++){
   const v=j/10,z=-18.27+Math.cos(v*pi)*.082,h=.63+.466*Math.cos(v*pi*.5)
   box(x+.1045*j,8.24-h/2,z,.129,h,.166,j%2?red:0xc22d2c)
   box(x+.1045*j,8.24-h,z,.128,.054,.173,brass)
  }
 }
 const heading=assembly?(grad?'毕业典礼':'高考百日誓师大会'):'凤城市第一中学'
 box(0,4.455,-20.19,13.24,4.635,.254,0x312a2c)
 const led=new T.MeshBasicMaterial({map:paint(2048,512,(a,w,h)=>{
  a.fillStyle=tone(a,0,0,w,h,'#bf1c21','#e43d24','#9b0f23','#b21827');a.fillRect(0,0,w,h)
  for(let i=0;i<360;i++){
   const u=r()*w,v=(1-r()**3)*h
   a.beginPath();a.fillStyle=['#fff1a322','#f9e29f55','#f4905155'][i%3];a.arc(u,v,r()*3.09,0,tau);a.fill()
  }
  for(let j=0;j<5;j++){
   a.fillStyle=['#9e101fee','#f2c67a88','#db3319','#f4a13299','#ad1723'][j]
   a.beginPath();a.moveTo(0,h);a.lineTo(0,h*(.62+j*.05));a.bezierCurveTo(w*.39,h*(1.42-j*.052),w*.74,h*(.43+j*.12),w,h*(.8-.046*j));a.lineTo(w,h);a.fill()
  }
  const title=assembly?('凤 城 市 第 一 中 学    ·    '+String(label).split('·')[0]):'体 育 馆    ·    二 层 大 礼 堂'
  ink(a,title,1024,88,47,'#ffe0a2',1640)
  let words=[...heading].join(' ')
  a.shadowColor='#75101f';a.shadowBlur=8;a.shadowOffsetY=6
  ink(a,words,1024,261,175,'#fff7cd',1780)
  a.shadowBlur=0;a.shadowOffsetY=0
  ink(a,'惜 时 笃 志      坚 韧 博 学',1024,396,43,'#ffdf9f',1450)
 })})
 sheet('主席台主屏',0,4.46,-20.05,12.99,4.42,led)
 // Lectern, paired goose-neck mics and open reading notes. Keep the middle of the stage walkable.
 const L=4.145,F=-18.376
 box(L,1.74,F,1.19,1.23,.69,0x753326);box(L,1.76,F+.342,.975,1.075,.036,0xa14d32)
 box(L,1.204,F,1.41,.169,.81,0x542621);box(L,2.4,F,1.433,.143,.792,0xa45232)
 box(L,2.498,F,.611,.021,.355,0xfff5e1)
 sign(L,1.891,F+.376,.91,.181,'凤城一中','#ffdf93',null)
 for(let i of both){
  tube(L+i*.46,2.47,F+.13,L+i*.32,2.748,F+.094,.016,iron)
  tube(L+i*.32,2.748,F+.094,L+i*.21,2.756,F-.12,.019,iron)
  tube(L+i*.21,2.756,F-.12,L+i*.165,2.765,F-.204,.035,0x23252b)
 }
 wall(L,F-.22,1.401,1.36)
 // Rear wall doors and the scoreboard set to pre-game time.
 for(let x of [-12,-6,0,6,12]){
  box(x,1.565,20.888,3.19,3.13,.19,steel)
  for(let s of both){
   box(x+s*.761,1.472,20.743,1.434,2.89,.11,0x426a6b)
   box(x+s*.761,2.02,20.676,1.228,1.316,.077,0xafccd1)
   box(x+s*.761,1.212,20.61,1.276,.066,.07,cream)
  }
  sign(x,3.53,20.865,1.652,.401,'安全出口','#f9fff4','#086b52',pi)
 }
 const score=new T.MeshBasicMaterial({map:paint(512,128,(a,w,h)=>{
  a.fillStyle='#1e2933';a.fillRect(0,0,w,h);a.strokeStyle='#d3d9cb';a.lineWidth=3;a.strokeRect(5,5,w-10,h-10)
  for(let i of both){
   ink(a,i<0?'主 队':'客 队',256+171*i,31,25,'#fff2d7',122)
   ink(a,'00',256+171*i,84,55,'#ff9452',122,'monospace')
  }
  ink(a,'10:00',256,54,46,'#ff5142',152,'monospace');ink(a,'第 1 节',256,94,20,'#ffe9ab')
 })})
 sheet('计分牌',13.58,5.25,20.62,4.97,1.24,score,pi)
 if(assembly)for(let s of both)for(let i=0;i<6;i++){
  const N=mobile?7:10,z=-14+1.43*i
  wall(s*(1.26+.395*(N-1)),z+.167,.79*N,1.01)
  for(let j=0;j<N;j++){
   const x=s*(1.26+j*.79)
   cyl(x,.426,z+.434,.221,.211,.076,0x9b2323,10)
   cyl(x,.438,z+.434,.214,.217,.073,0xdc4636,10)
   for(let k of both)for(let t of both)tube(x+k*.156,.016,z+.434+t*.144,x+k*.116,.39,z+.434+t*.106,.024,0xe1e3d6,5)
  }
 }
 flush()
}


;
'use strict'
// 魁星楼。Each local frame's Z points towards the centre of an octagonal face.
// The south door is on the dormitory path. The pair of photographed windows
// faces east and southeast, on either side of the nearer red column.
function pagoda4(x,z){
 const {surface,gradient}=fcArchitect4
 const r=seeded4(617),a=pi/8,b=cos(a),t=Math.tan(a),both=[-1,1]
 const paint=0x884334,red=0x392f2f,mahogany=0x382c2c,walnut=0x332d2c,
  umber=0x302a28,jade=0x17514e,gilt=0xcdac74,brass=0xa38355,black=0x251d1a,
  granite=0x958b7b,trim=0xb3a899
 const shape=new T.CylinderBufferGeometry(1,1,1,8)
 const blob=new T.IcosahedronBufferGeometry(1,0)
 // Exposed half of each eaves cap. The back sits inside its tile course.
 const endCap=new T.OctahedronBufferGeometry(1,0)
 const pillars=[]
 // Retain skylight underneath both projecting eaves. The extra reflected
 // component is masked by the shadow map and fades towards sunset.
 const wood=new T.MeshLambertMaterial({vertexColors:T.VertexColors})
 wood.onBeforeCompile=function(s){
  s.uniforms.kuixingDusk=sky.material.uniforms.dusk
  s.fragmentShader='uniform float kuixingDusk;\n'+s.fragmentShader.replace('#include <envmap_fragment>',`
  outgoingLight+=diffuseColor.rgb*vec3(.313,.265,.242)*(1.-.65*getShadowMask())*(1.-.61*kuixingDusk);
  #include <envmap_fragment>`)
 }
 const part=()=>{
  const m=flush(wood)
  if(m)m.name='魁星楼 · 乌木立柱与飞檐'
 }

 const slab=(Y,R,H,col)=>add(shape,x,Y,z,R,H,R,col,a)
 function frame(A){
  const si=sin(A),co=cos(A),X=(u,d)=>x+co*u+si*d,Z=(u,d)=>z-si*u+co*d
  const B=(u,y,d,w,h,l,c,tilt=0,roll=0)=>{
   // Outward relief surfaces with covered rear faces. Preserve deep supporting beams.
   const exposed=l<=.06?'4':l<=.135&&h<=.15?'234':l<=.135?'01234':l>.8&&w<.1?'0134':'012345'
   monuments27.skin(1,exposed,X(u,d),y,Z(u,d),w,h,l,c,A,tilt,roll)
  }
  const P=(u,y,d,R,H,C,n=12)=>cyl(X(u,d),y,Z(u,d),R,R,H,C,n)
  const S=(u,y,d,w,h,l,col,k=0)=>add(blob,X(u,d),y,Z(u,d),w,h,l,col,A,0,k)
  return {X,Z,P,B,S,A}
 }
 // Four little atlases: weathered fieldstone, glazed tile, faded gold fascia,
 // and diffuse daylight in the centre of the wooden wheel windows.
 const rock=surface(512,256,(g,w,h)=>{
  g.fillStyle='#887e6f';g.fillRect(0,0,w,h)
  for(let j=0;j<3300;j++){
   const q=2+r()**3*19,c=r()>.5?'#3d342d15':'#ddd1b514'
   g.fillStyle=c;g.fillRect(w*r(),h*r(),q,q*.7)
  }
  const p=g.getImageData(0,0,w,h)
  for(let i=0;i<p.data.length;i+=4){
   let k=86*(r()-.5)+55*(r()-.5)
   for(let j=0;j<3;j++)p.data[i+j]+=k
  }
  g.putImageData(p,0,0)
  g.fillStyle=gradient(g,0,0,0,h,'#190c0979','#251e1200','#ffffff0e','#36282166')
  g.fillRect(0,0,w,h)
 },true)
 const tiles=surface(512,512,(g,w,h)=>{
  for(let i=0;i<8;i++){
   const u=i*64
   g.fillStyle=gradient(g,u,0,u+64,0,'#a85b32','#db8d49','#f8bc75','#e49655','#bd7434','#955027','#e6914c','#ffd394','#e59753','#a76433')
   g.fillRect(u,0,64,h)
   for(let j=0;j<6;j++){
    const v=j*h/6
    g.fillStyle='#190d0cac';g.fillRect(u,v,64,5);g.fillStyle='#d1af8d80';g.fillRect(u,v+5,62,2)
   }
  }
  for(let i=0;i<13000;i++){g.fillStyle=i%2?'#bc876941':'#00091846';g.fillRect(r()*w,r()*h,.7+r(),.8+3*r())}
 },true)
 const fascia=surface(1024,128,(g,w,h)=>{
  g.fillStyle=gradient(g,0,0,0,h,'#37251a','#715033','#443220','#251a19');g.fillRect(0,0,w,h)
  for(let y of [1,8,19,108,119,126]){g.fillStyle='#c2a475';g.fillRect(0,y,w,2)}
  for(let j=0;j<16;j++){
   g.save();g.translate(j*64+32,64);g.strokeStyle='#d1a877';g.lineWidth=2
   for(let i=0;i<8;i++){
    g.rotate(pi/4)
    g.beginPath();g.moveTo(0,-4);g.bezierCurveTo(0,-11,-19,-22,0,-36)
    g.bezierCurveTo(20,-23,7,-9,0,-10);g.stroke()
   }
   g.fillStyle='#ba9163';g.beginPath();g.arc(0,0,6,0,tau);g.fill()
   g.restore()
  }
  for(let j=0;j<4600;j++){
   g.fillStyle=r()<.45?'#10070176':'#ffca8344'
   g.fillRect(w*r(),h*r(),4*r()+1,1+3*r())
  }
 })
 const paper=surface(128,128,(g,w,h)=>{
  g.fillStyle=gradient(g,0,0,w,h,'#302828','#73635d','#c0ae93','#8f7c65','#262321')
  g.fillRect(0,0,w,h)
  let q=g.createRadialGradient(64,64,9,64,64,66)
  q.addColorStop(0,'#ffffed3a');q.addColorStop(1,'#170e0bbd')
  g.fillStyle=q;g.fillRect(0,0,w,h)
 })
 const textures=[rock,tiles,fascia,paper]
 const batches=textures.map(()=>({p:[],uv:[],i:[]}))
 function patch(id,F,u,y,d,W,H,ru=1,rv=1,off=0){
  const M=batches[id],n=M.p.length/3
  for(let [i,j] of [[0,0],[1,0],[1,1],[0,1]]){
   const xx=u+W*(i-.5)
   M.p.push(F.X(xx,d),y+H*(j-.5),F.Z(xx,d));M.uv.push(i*ru+off,j*rv)
  }
  M.i.push(n,n+1,n+2,n,n+2,n+3)
 }
 function emit(){
  const tags=['花岗岩台基','赭金筒瓦','描金梁枋','花窗窗芯']
  batches.forEach((M,k)=>{
   const geo=new T.BufferGeometry()
   geo.addAttribute('position',new T.Float32BufferAttribute(M.p,3))
   geo.addAttribute('uv',new T.Float32BufferAttribute(M.uv,2))
   geo.setIndex(M.i);geo.computeVertexNormals()
   const mesh=new T.Mesh(geo,new T.MeshLambertMaterial({map:textures[k],side:T.DoubleSide,emissive:[0x16130f,0x281808,0x231a0c,0x3b3029][k]}))
   mesh.name='魁星楼 · '+tags[k];mesh.castShadow=k===1;dest.add(mesh)
  })
 }
 function roof(A,top){
  const F=frame(A),K=frame(A+a)
  const R=top?2.95:5.05,D=top?.182:1.574,lip=R*t,base=top?10.14:6.22,rise=top?1.60:1.423
  const curl=top?.529:.513,facets=top?12:16,N=6,M=batches[1],n=M.p.length/3
  const Y=(u,v)=>base+rise*(.245*v+.755*v*v)+curl*Math.pow(Math.abs(u),2.18+Math.abs(u)*.7)*(1-v)**2
  // These strips follow the section of a concave roof. A triangular hip ridge
  // separates adjacent facets and the outer ends sweep up above the eaves.
  for(let j=0;j<=N;j++){
   let v=j/N,d=R+(D-R)*v
   for(let i=0;i<=facets;i++){
    let u=2*i/facets-1,p=d*t*u,id=n+j*(facets+1)+i
    M.p.push(F.X(p,d),Y(u,v),F.Z(p,d));M.uv.push((i+.26)/8,v*1.83)
    if(i<facets&&j<N)M.i.push(id,id+1,id+facets+1,id+1,id+facets+2,id+facets+1)
   }
  }
  for(let i=0;i<facets;i++){
   let u=2*(i+.5)/facets-1,h=Y(u,0)
   const roll=Math.atan((Y(u+1/facets,0)-Y(u-1/facets,0))*facets/(2*lip)),w=2*lip/facets/cos(roll)
   F.B(u*lip,h-.11,R-.046,w+.012,.185,.124,0xb36d42,0,roll)
   
   F.B(u*lip,h-.146,R+.03,w+.011,.019,.026,0xf3b976,0,roll)
   // End tiles, alternating exposed rafter tips and the joists behind them.
   let d=u*lip
   add(endCap,F.X(d,R+.012),h-.049,F.Z(d,R+.012),.087,.076,.061,i%2?0xd58b56:0xba7040,A)
   
   const arm=frame(A+Math.atan(t*u)),s=Math.hypot(R,d)
   for(let [l,h1,color] of [[.99,.261,0x543730]]){
    const ratio=l/s,rx=Math.atan((Y(u,(R/(R-D))*ratio)-h)/l)
    arm.B(0,h-h1+Math.sin(rx)*l*.48,s-l*.5-.036,.088,.109,l+.095,color,rx)
   }
   arm.B(0,h-.259,s-.037,.074,.088,.032,0xb69b84)
   
  }
  for(let j=0;j<N;j++){
   let v=(j+.5)/N,d=(R+(D-R)*v)/b,len=(R-D)/b/N
   let angle=Math.atan((Y(1,v+.5/N)-Y(1,v-.5/N))/len)
   K.B(0,Y(1,v)+.018,d,.188,.244,len/cos(angle)+.032,0xcd8243,angle)
   K.B(0,Y(1,v)+.142,d,.12,.067,len/cos(angle)+.043,0xeab279,angle)
  }
  const tip=R/b,crest=Y(1,0)
  K.B(0,crest+.085,tip+.088,.127,.145,.332,0x452c28,-.60)
  K.B(0,crest+.215,tip+.189,.093,.093,.201,0x3b2b25,-.922)
  K.S(0,crest+.274,tip+.253,.069,.068,.079,0x4b3328)
  // Phoenix-coloured flashing and the pierced drop pendant under each hip.
  K.B(0,crest+.133,tip+.199,.044,.019,.213,0xe3ae6e,-.755)
  K.B(0,crest-.31,tip-.142,.013,.432,.013,0xa1764d)
  K.S(0,crest-.517,tip-.142,.088,.104,.088,0x94804f)
  K.B(0,crest-.66,tip-.142,.06,.178,.017,0x357369,.032,.19)
 }
 // Compound brackets, painted beams and stone-seated lacquer columns.
 function beams(A,top){
  const F=frame(A),K=frame(A+a),C=top?1.983:3.746,d=C*b,span=d*t*2,Y=top?9.334:5.073
  if(!top){
   K.P(0,1.131,C,.244,.426,granite,8)
   K.P(0,1.029,C,.281,.208,0x807363,8)
   K.P(0,1.361,C,.209,.077,trim,8)
  }
  const foot=top?7.328:1.359
  pillars.push([K,0,(foot+Y+.17)/2,C,top?.109:.162,Y+.17-foot,red,12])
  for(let [dy,rad,h,c] of [[-.242,.17,.061,brass],[.003,.174,.046,gilt]])
   K.P(0,Y+dy,C,top?rad*.665:rad,h,c,8)
  for(let [dy,w,h,c] of [[.038,.215,.14,walnut],[.104,.302,.027,gilt],[.282,.25,.311,black],[.488,.31,.12,walnut],[.839,.446,.174,mahogany]]){
   F.B(0,Y+dy,d,span+.084,h,w,c)
  }
  for(let dy of [.03,.517]){
   let h=dy===.03?.131:.209
   patch(2,F,0,Y+dy,d+.167,span,h)
   for(let s of both)F.B(0,Y+dy+s*h*.53,d+.177,span+.027,.023,.038,brass)
  }
  for(let s of both){
   // Narrow triangular spandrels, inset gold cloud scrolls.
   let corner=span*.5
   F.B(s*(corner-.281),Y-.068,d+.016,.551,.107,.166,walnut)
   F.B(s*(corner-.264),Y-.181,d+.021,.495,.067,.157,walnut,0,-s*.406)
   for(let i=0;i<4;i++){
    let dx=corner-.185-i*.093
    F.B(s*dx,Y-.113-i*.013,d+.108,.086,.025,.024,gilt,0,-s*.58)
    F.B(s*dx,Y-.141,d+.111,.018,.061,.025,gilt)
   }
  }
  // Timber blocks at the corners and ceiling purlins visible from below.
  for(let j=0;j<4;j++){
   K.B(0,Y+.142+.217*j,C+.074+.12*j,.297+.111*j,.162,.55+.293*j,[walnut,0x49382d,umber,0x5a362c][j])
   K.B(0,Y+.142+.217*j,C+.351+.264*j,.158,.132,.047,j%2?0x806344:0x635042)
   K.B(0,Y+.142+.217*j,C+.383+.264*j,.099,.073,.026,0xb49969)
  }
  for(let j=-1;j<=1;j++){
   let d1=d+.47+j*.336
   F.B(0,Y+.835,d1,2*d1*t+.04,.23,.228,0x38231f)
   F.B(0,Y+.718,d1,2*d1*t+.04,.021,.104,0x6a4533)
   for(let q=-4;q<=4;q+=2)F.B(q*d1*t*.18,Y+.723,d1+.12,.051,.067,.048,q%2?0x916849:0x594336)
  }
 }
 function bow(F,u,Y,D){
  const deep=0xb40817,bright=0xf61a24
  for(let i=0;i<10;i++){
   let q=tau*i/10
   F.S(u+.139*cos(q),Y+.121*sin(q),D,.103,.076,.089,i%3?0xdb1121:0xb90915,q)
  }
  F.S(u,Y,D+.074,.137,.136,.117,bright)
  for(let s of both)for(let i=0;i<3;i++){
   const L=.85+r()*.202,k=.068+s*(.06+.024*i),w=.048+r()*.047
   F.B(u+.054*s+.48*k,Y-L/2-.05,D+i*.018,w+.036,L,.026,[deep,0xdf091d,bright][i],-.038*i,k)
  }
 }
 function window8(F,d){
  const h=3.266
  // Polygonal frame with a raised reveal, a gilt fillet and an eight-leaf lattice.
  const ring=(r,depth,width,l,c,angle=0)=>{
   for(let i=0;i<8;i++){
    let k=i*pi/4+angle
    F.B(r*sin(k),h+r*cos(k),d+depth,2*r*t+width*t,width,l,c,0,-k)
   }
  }
  F.B(0,h,d+.02,1.129,1.129,.067,0x191311)
  patch(3,F,0,h,d+.067,.903,.903)
  for(let args of [[.718,.073,.111,.153,0x174748],[.644,.162,.081,.07,jade],
   [.563,.187,.014,.054,0x9d8260],[.526,.133,.063,.109,black],
   [.437,.124,.051,.093,0x492e25],[.198,.138,.056,.078,0x251816],
   [.157,.137,.021,.081,brass]])ring(...args)
  for(let j=0;j<8;j++){
   const k=j*pi/4
   for(let s of both){
    const phi=k+.224*s
    F.B(.314*sin(phi),h+.314*cos(phi),d+.139,.053,.233,.074,0x281b17,0,-k+.134*s)
   }
   F.B(.452*sin(k),h+.452*cos(k),d+.143,.086,.149,.072,0x291b18,0,pi/4-k)
  }
 }
 function firebox(F,d){
  const w=.892,u=-.652,Y=1.689
  F.B(u,Y,d+.293,w,1.53,.547,0x961721)
  for(let k of both){
   let U=u+k*.203
   F.B(U,Y,d+.572,.361,1.376,.052,0x481916)
   F.B(U,Y,d+.607,.331,1.34,.026,0x2c1e18)
   const word=k===1?'微型消防站':'火警119'
   const label=surface(128,512,(g,W,H)=>{
    g.fillStyle='#491c1a';g.fillRect(0,0,W,H)
    g.textAlign='center';g.textBaseline='middle'
    g.fillStyle=k===1?'#efba5e':'#e7ddd3'
    g.font='bold 85px "Songti SC", "Noto Serif CJK SC", serif'
    if(k>0){for(let i=0;i<5;i++)g.fillText(word[i],64,54+99*i,112)}
    else{g.fillText('火',64,121,112);g.fillText('警',64,243,112);g.fillText('119',64,374,118)}
   })
   const m=new T.Mesh(new T.PlaneBufferGeometry(.298,1.266),new T.MeshBasicMaterial({map:label}))
   m.name='魁星楼 · '+word
   m.position.set(F.X(U,d+.627),Y,F.Z(U,d+.627));m.rotation.y=F.A;dest.add(m)
  }
 }
 flush()
 wall(x,z,8,8)
 slab(.451,5.535,.829,0x645a4e)
 slab(.821,5.587,.174,granite)
 slab(.078,5.62,.102,granite)
 for(let i=0;i<8;i++){
  let F=frame(i*pi/4)
  for(let j=0;j<3;j++){
   const d=j===2?5.17:5.13,y=j*.301+.158,n=j===2?5:4
   for(let q=0;q<n;q++){
    let w=d*t*2/n,u=w*(q-(n-1)/2)
    F.B(u,y,d-.027,w-.008,.291,.102,0x817768)
    patch(0,F,u,y,d+.032,w-.012,.285,1.084,1,r())
   }
  }
 }
 for(let j=0;j<5;j++){
  let h=.176*(j+1)+.026,D=z+6.476-j*.348
  box(x,h*.5,D,3.276,h,.366,j%2?0xaaa396:0xc4bcaf)
  box(x,h-.018,D+.153,3.313,.039,.099,trim)
 }
 for(let s of both){
  box(x+s*1.788,.584,z+5.734,.283,.35,2.179,trim,0,.445)
  box(x+s*1.788,.817,z+5.734,.228,.133,2.163,granite,0,.445)
  wall(x+s*1.788,z+5.744,.186,1.926)
 }
 const d=2.814,upper=1.561
 slab(3.212,d/b,4.622,paint)
 slab(1.586,(d+.034)/b,1.313,walnut)
 slab(2.256,(d+.066)/b,.078,umber)
 slab(5.928,3.794,1.22,black)
 slab(6.542,3.979,.223,walnut)
 slab(8.49,upper/b,2.441,0x433837)
 slab(9.991,2.358,.348,walnut)
 part()
 for(let i=0;i<8;i++){
  const A=i*pi/4,F=frame(A)
  for(let j=0;j<7;j++){
   let Y=.991+.19*j
   F.B(0,Y,d+.04,2*d*t,.181,.042,[0x493632,0x4b3530,0x46352f][j%3])
   for(let k=0;k<=0;k++)F.B(k*.72+(j%2?.192:-.193),Y,d+.063,.006,.181,.008,0x231a18)
  }
  if(i)window8(F,d)
  if(i===1)firebox(F,d)
  F.B(0,7.601,upper+.056,1.31,.184,.122,0x21625e)
  for(const s of both){
   F.B(s*.293,7.999,upper+.071,.53,.385,.124,0x2a2526)
   F.B(s*.293,7.999,upper+.149,.431,.295,.044,0x463b3b)
  }
  const h=8.612
  F.B(0,h,upper+.008,1.092,.889,.111,0x382f30)
  for(let s of both){
   F.B(.263*s,h,upper+.091,.479,.788,.069,0x687371)
   for(let k=-2;k<=2;k++)F.B(s*.263+k*.081,h,upper+.144,.029,.798,.031,0x282225)
   for(let k=-3;k<=3;k++)F.B(s*.263,h+k*.111,upper+.149,.473,.031,.029,0x322b2d)
  }
  for(let k of [false,true]){beams(A,k);roof(A,k)}
  if(i)bow(F,0,4.876,3.558)
  if(i%2===1)part()
 }
 // South doorway aligns with the existing indoor transition.
 const F=frame(0)
 F.B(0,2.628,3.006,2.317,3.397,.249,0x381e15)
 for(let side of both){
  let u=side*.512
  F.B(u,2.597,3.133,1.012,3.179,.128,mahogany)
  F.B(u,3.116,3.213,.851,1.718,.049,0x1f211c)
  for(let j=-2;j<=2;j++){
   F.B(u+j*.167,3.123,3.258,.039,1.774,.056,0x503c34)
   F.B(u,3.121+j*.32,3.262,.883,.046,.064,0x503c34)
  }
  F.B(u,1.628,3.193,.844,.719,.089,0x573c31)
  F.B(.176*side,2.098,3.232,.206,.206,.093,brass,0,pi/4)
  add(new T.TorusBufferGeometry(.106,.018,6,16),x+.176*side,2.003,z+3.312,1,1,1,0xd3a568)
 }
 cyl(x,11.827,z,.395,.44,.475,0xcf874b,8)
 cyl(x,12.128,z,.326,.411,.21,0x227e81,16)
 for(let j=0;j<14;j++){
  const q=j*tau/14
  add(blob,x+.311*sin(q),12.221,z+.311*cos(q),.094,.196,.099,j%2?0x3caaa6:0x258988,q,.43)
 }
 add(blob,x,12.537,z,.319,.371,.319,0xe2a85e)
 add(blob,x,12.937,z,.168,.181,.168,0xf1bd76)
 part();emit()
 // The curved lacquer catches a soft vertical reflection of the courtyard.
 const lacquer=new T.MeshPhongMaterial({vertexColors:T.VertexColors,specular:0x44271e,shininess:20})
 lacquer.onBeforeCompile=function(s){
  s.uniforms.kuixingDusk=sky.material.uniforms.dusk
  s.fragmentShader='uniform float kuixingDusk;\n'+s.fragmentShader.replace('#include <envmap_fragment>',`
   float softKey=clamp(dot(normal,normalize(vec3(-.56,.13,.85))),0.,1.);
   float strip=pow(softKey,34.);
   float tint=1.-.62*kuixingDusk;
   outgoingLight+=tint*(vec3(.133,.115,.094)*strip+diffuseColor.rgb*(.154+.27*softKey));
   #include <envmap_fragment>`)
 }
 for(let [F,...args] of pillars)F.P(...args)
 flush(lacquer).name='魁星楼 · 乌木檐柱'
 for(let j=0;j<3;j++)rnd()
}

;
function exteriorBeds4(){
 for(const [x,z,h] of [[51.62,-78.08,5.65],[51.42,-51.72,5.41],[51.48,-46.89,5.77],[51.49,-42.87,5.52],[74.68,-76.28,6.1],[78.28,-76.82,6.76],[82.67,-76.38,5.92]])tree(x,z,h,'elm')

 for(let pair of [[25,-101.6],[-26,-102.4],[-8.8,-113.4],[9.3,-113.6],[-30.1,-121.6],[19,-119],[50,-120.84],[39,-120.84]])tree(...pair,7.18+.24*(Math.abs(pair[0])%9),Math.abs(pair[0])%5<1?'red':'elm')
 // The former dining yard is now a shaded route from the garden to the classrooms.
 for(let [x,z,h] of [[32.2,-49.7,7.6],[31.88,-56.76,8.42],[32.3,-64.78,9.26],[33.5,-71.9,10.4],[42.96,-66.63,7.92]])tree(x,z,h,'elm')
 for(let j=0;j<7;j++)tree(48.05+6.35*j,-37.66,6.8+(j%3)*.58,"ginkgo")
 for(let i=0;i<13;i++)tree(112,-41-i*6.86,8.45+(i%3)*1.74,'tall')
}
function surfaceStrip4(x,y,z,w,d,t,scale=0){
 const g=new T.PlaneBufferGeometry(w,d,Math.ceil(w/3),Math.ceil(d/3))
 if(scale){
  const uv=g.attributes.uv
  for(let k=0;k<uv.count;k++)uv.setXY(k,uv.getX(k)*w/scale,uv.getY(k)*d/scale)
 }
 const m=new T.Mesh(g,new T.MeshLambertMaterial({map:t}));m.position.set(x,y,z);m.rotation.x=-pi/2;campus.add(m);m.receiveShadow=true;return m
}
function gamesField4(){
 const r=seeded4(4426),S=[-1,1]
 const paint=genTex4(512,(a,n)=>rubber24(a,n,seeded4(651)))
 paint.name='半圆塑胶缓冲区'
 const pitch=genTex4(1024,(a,n)=>{
  let pixels=a.createImageData(n,n)
  const noise=noise4(128,r)
  for(let i=0;i<n;i++)for(let j=0;j<n;j++){
   let d=(r()-.5)*38+noise(j/8,i/8)*18+noise(j/32,i/32)*14+noise(j/256,i/256)*16
   pixels.data.set(r()<.059?[20+d*.29,26+d*.33,24+d*.31,255]:[57+d,131+d,82+d*.7,255],4*(n*i+j))
  }
  a.putImageData(pixels,0,0)
  for(let k=0;k<90000;k++){
   let xx=r()*n,yy=r()*n,l=1+r()*7
   a.fillStyle=k%2?'#bbeb8877':'#18472e8c';a.fillRect(xx,yy,l*.21,l)
   if(k%3===0){a.fillStyle='#191e20c5';a.fillRect(xx+.5,yy,1.4,1.5)}
  }
 })
 pitch.name='人造草丝与橡胶颗粒'
 for(let side of [-1,1]){
  const g=new T.CircleBufferGeometry(33.8,112),v=g.attributes.position,U=g.attributes.uv
  for(let i=0;i<v.count;i++)U.setXY(i,v.getX(i)/2.9,v.getY(i)/2.9)
  const q=new T.Mesh(g,new T.MeshLambertMaterial({map:paint}));q.rotation.x=-pi/2;q.position.set(side*50,.025,7);q.receiveShadow=true;campus.add(q)
 }
 for(let i=0;i<12;i++){
  let m=surfaceStrip4(-50+(i+.5)*100/12,.0745,7,100/12,65,pitch,2.9)
  m.material.color.set(i%2?0xfffee6:0xacccba)
 }
 for(let s of S){
  for(let b of S){
   for(let k=0;k<7;k++)box(s*(48.1+.247*k),1.148,7+b*3.75,.018,2.281,.016,0xfffbe8)
   for(let k=0;k<13;k++)box(s*48.864,(k+.51)*.188,7+b*3.75,1.616,.011,.012,0xf1f3e5)
  }
  for(let x of [-47.71,47.71]){
   let z=7+30.74*s
   cyl(x,.608,z,.027,.038,1.14,0xf6e7cd,9)
   box(x+Math.sign(x)*.212,1.07,z,.43,.25,.017,0xe2b343)
  }
 }
 for(let k=0;k<6;k++){
  let z=7+34.73+k*1.45
  let number=sign(-20.93,.067,z,1.26,1.29,String(k+1),'#fffbea',null)
  number.rotation.set(-pi/2,0,-pi/2)
  for(let i=0;i<5;i++)box(-48+i*20,.066,z,.104,.011,.293,i?0xf0dca9:0xfaf2e5)
 }
 box(-22,.065,45.23,.142,.012,8.71,0xfffaee)
 for(let x of tableCourt43.cols)for(let z of tableCourt43.rows){
 turnTable7(x,z,()=>{
  for(let s of S){
   box(x+s*.98,.425,z,.134,.122,1.415,0x235c7a)
   box(x+s*1.34,.91,z,.029,.011,1.48,0xffffff)
   box(x,.799,z+s*.758,2.747,.123,.047,0x1a4869)
   box(x,.901,z+s*.739,2.75,.018,.025,0xffffff)
   for(let q of S)cyl(x+s*.98,.119,z+q*.59,.102,.102,.19,0x293c4c)
   cyl(x,1.003,z+s*.846,.034,.036,.246,0x243c4b)
   for(let j=0;j<25;j++)box(x+.02,1.004,z+s*j*.033,.012,.155,.01,0xbccdd1)
  }
  box(x,1.108,z,.049,.027,1.76,0xf8f4e7)
  for(let i=0;i<6;i++)box(x+.021,.94+.026*i,z,.014,.008,1.648,0x234256)
  if(z===tableCourt43.rows[0]){
   const t=x<tableCourt43.x?0xb33b29:0x293b43
   cyl(x-1.05,.92,z+.16,.123,.12,.021,t,14);box(x-1.201,.918,z+.21,.177,.035,.055,0xcf965d,.311)
   ball(x+.445,.95,z+.15,.044,.044,.044,0xfffaee,1)
  }
  })

 }
 flush()
}
function flowerBeds4(){
 const r=seeded4(442)
 for(let [x,z,w,d] of [[-30.4,-121,4.83,4.68],[19.4,-118.4,4.83,4.68],[-8.78,-113.312,6.445,1.83],[9.14,-113.43,6.66,1.853]]){
  box(x,.126,z,w,.244,d,0xacaa9b);box(x,.245,z,w+.092,.092,d+.12,0xe1dccb)
  box(x,.306,z,w-.339,.073,d-.333,0x5c583a);wall(x,z,w,d,.319)
  bed43(x,.346,z,w-.37,d-.36,1)
  flush();dest=winter;box(x,.347,z,w-.162,.061,d-.145,0xebf1f9);flush();dest=campus
 }
}
// Cloth is pinned at the pole. Folds travel toward the free edge.
const wind4={value:0}
function cloth4(){
 const tex=genTex4(512,(a,n)=>{
  a.scale(n/30,n/20);a.fillStyle='#d9241b';a.fillRect(0,0,30,20);a.fillStyle='#ffdf37'
  function star(x,y,r,turn){
   a.beginPath()
   for(let n=0;n<10;n++){let q=turn+pi*n/5,d=r*(n%2?.381966:1);a.lineTo(x+d*cos(q),y+d*sin(q))}
   a.closePath();a.fill()
  }
  star(5,5,3,-pi/2)
  for(let [x,y] of [[10,2],[12,4],[12,7],[10,9]])star(x,y,1,Math.atan2(5-y,5-x))
 })
 const cloth=new T.MeshLambertMaterial({map:tex,side:T.DoubleSide})
 cloth.onBeforeCompile=s=>{
  s.uniforms.flagwind=wind4;s.uniforms.plantWind31=climate15.water31
  s.vertexShader='uniform vec4 plantWind31;uniform float flagwind;\n'+s.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
    float u=position.x/3.6;
    float gust=clamp(.14+.47*plantWind31.z+.17*sin(flagwind*.42),.08,1.);
    float a=gust*.935;
    float drop=sqrt(1.-a*a);
    float fold=sin(19.*u+position.y*3.2-flagwind*(.13+gust*2.));
    transformed.x=.023+u*(.196+3.36*a)+.040*u*fold;
    transformed.y=position.y-u*(3.15*drop+.095)+.071*u*gust*fold;
    transformed.z=u*(.075+.105*drop)*fold+.173*gust*u*sin(7.6*u-flagwind*2.4);
`)
 }
 let g=new T.PlaneBufferGeometry(3.6,2.4,40,10);g.translate(1.8,-1.20,0)
 let m=new T.Mesh(g,cloth);m.position.set(21.99,13.87,-24);campus.add(m)
 ball(21.91,14.08,-24,.121,.142,.121,0xd8b35e,1)
}


;
'use strict'
// Fixed substeps keep take-off, ledge clearance and landing independent of frame rate.
// Collider top is a world height. An unspecified height denotes a full wall.
const feet4={vy:0,floor:.028,ground:true,grace:0,queue:0,land:0,moving:false,jumpAt:0}
function ground4(x,z){
 if(room)return room==='gym'||room==='ceremony'?.068:room==='corridor'?.024:.018
 const altar=lingFloor42(x,z);if(altar)return altar
 if(Math.hypot(x-103,z-towerZ7)<5.25)return .912
 if(Math.abs(z-towerZ7)<1.71&&x>=96.34&&x<98.2)return clamp((x-96.34)*.55,0,.88)+.04
 if(Math.abs(x)<3.92&&z<-99.8&&z>-105.9)return .028+.13*clamp(1+Math.floor((z+105.9)/.34),0,8)
 if(Math.hypot(x-21,z+68)<.62)return .12
 if(Math.abs(x)<8.6&&z<=-74.85&&z>-84)return .028+.13*Math.min(8,1+Math.floor((-74.85-z)/.34))
 if(Math.abs(x+79)<5.52&&z< -44.9&&z> -47)return .079
 const d=Math.hypot(Math.max(0,Math.abs(x)-50),z-7)
 return d<33?wintertime?.124:.088:d<43.5?.058:.028
}
function height4(x,z){
 if(!room){const y=outdoor211(x,z)??floor211(x,z);if(y!=null)return y}
 if(!room){const y=height5(x,z);if(y!=null)return y}
 if(!room&&(x>(z> -36.2&&z< -4.6?133:114)||x< -103||z>89||z< -135))return Infinity
 if(!room&&x<-49.88&&Math.abs(Math.hypot(x+50,z-7)-44.68)<.281)return Infinity
 if(!room&&lingHit42(x,z))return Infinity
 let top=ground4(x,z)
 if(!room&&pondEdge18(x,z)<.41)return Infinity
 for(let i=0;i<walls.length;i++){
  let w=walls[i],finite=w.height!=null,b=finite?.157:.305
  if(x>w[0]-b&&x<w[2]+b&&z>w[1]-b&&z<w[3]+b){
   if(!finite)return Infinity
   top=Math.max(top,w.height+.012)
  }
 }
 return top
}
function resetJump4(){
 let floor=height4(p.x,p.z);if(!Number.isFinite(floor))floor=ground4(p.x,p.z)
 Object.assign(feet4,{vy:0,floor,ground:true,grace:.085,queue:0,land:0,moving:false,jumpAt:0})
 p.y=floor
}
function leap4(){
 if(mode!=='play')return
 feet4.queue=.115
}
function easeDoor19(dt,vx,vz){
 const b=geom5(p.x,p.z)?.b
 if(!b||!b.rooms.length||!feet4.ground)return
 const [x,z]=b.local(p.x,p.z),v=vx*b.s+vz*b.c,u=vx*b.c-vz*b.s
 if(Math.abs(v)<.43||Math.abs(u)>Math.abs(v)*.64)return
 for(let m of b.rooms[Math.round((feet4.floor-b.base)/b.H)]||[]){
  const dz=m.face*threshold19(m)-z,dx=m.x+m.face*m.u-x
  if(dz*v<0||Math.abs(dz)>.87||Math.abs(dx)>m.door*.5+.063||!m.effects13?.open)continue
  const step=clamp(dx,-dt*1.89,dt*1.89)
  if(Math.abs(dx)>.065&&Number.isFinite(height4(p.x+b.c*step,p.z-b.s*step))){
   p.x+=b.c*step;p.z-=b.s*step
  }
  return
 }
}
function stride4(dt,vx,vz){
 const f=feet4,n=Math.max(1,Math.ceil(dt*120)),h=dt/n
 for(let i=0;i<n;i++){
  if(f.queue>0&&(f.ground||f.grace>0)){
   f.vy=6.83;f.ground=false;f.queue=f.grace=0;f.land=0;f.jumpAt=clock;f.moving=(Math.abs(vx)+Math.abs(vz))>1
  }
  f.grace-=h;f.queue=Math.max(0,f.queue-h);f.land=Math.max(0,f.land-h)
  const was=f.ground,tol=was?.301:.002
  if(!was){
   p.y+=h*(f.vy-9.95*h);f.vy-=19.9*h
   let cap=inside5?f.floor+1.03:room?(hallRoom()?6:room==='corridor'?2.14:2.34):Infinity
   if(p.y>cap){p.y=cap;f.vy=Math.min(f.vy,0)}
  }
  if(vx && height4(p.x+h*vx,p.z)<=p.y+tol)p.x+=h*vx
  if(vz && height4(p.x,p.z+h*vz)<=p.y+tol)p.z+=h*vz
  const top=height4(p.x,p.z)
  if(Number.isFinite(top))f.floor=top
  if((was&&p.y-f.floor<.307)||(!was&&f.vy<=0&&p.y<=f.floor)){
   if(!was&&f.vy< -2){f.land=.224;f.impact24=clamp(-f.vy/6.83,.35,1)}
   f.ground=true;p.y=f.floor;f.vy=0;f.grace=.078
  }else f.ground=false
 }
}
// Compress quickly on contact, let the knees and pack settle more slowly.
function land24(f){
 if(f.land<=0)return 0
 const t=.224-f.land,x=clamp(t<.076?t/.076:(.224-t)/.148,0,1)
 return x*x*(3-2*x)*(f.impact24??1)
}
function jumpPose4(){
 const f=feet4,shade=hero.children[5],dy=Math.max(0,p.y-f.floor)
 shade.position.y=.018-dy;shade.material.opacity=.62/(1+dy*2.2)
 const bend=f.ground?land24(f):0
 if(f.ground&&!bend)return
 const power=f.ground?0:clamp((clock-f.jumpAt)*8+.12,0,1)*clamp(dy*4+.1,0,1)
 const body=hero.children[0]
 body.position.y-=.074*bend;body.rotation.x-=.172*power+.14*bend
 for(let j=0;j<2;j++){
  const limb=hero.children[1+j*2],shin=limb.children[0],arm=hero.children[2+j*2],s=j?1:-1
  const a=power*(f.moving?.61+s*.38:.58),b=power*(f.moving?1.12+s*.26:1.12)
  limb.position.y-=.074*bend;arm.position.y-=.074*bend
  limb.rotation.x=limb.rotation.x*(1-power)+a+.42*bend
  shin.rotation.x=shin.rotation.x*(1-power)-b-.84*bend
  shin.children[0].rotation.x=(1-power)*shin.children[0].rotation.x+.15*power+.42*bend
  if(!ballGame.isHolding()){arm.rotation.x=arm.rotation.x*(1-power)+power*(.15-s*.81);arm.rotation.z+=s*.39*power;arm.children[0].rotation.x+=.36*power}
 }
}

;
'use strict'
// Lightmap charts follow the order of the two non-indexed triangles of a flat quad.
// Map coordinates depend only on the surface geometry, never the camera or season.
const charts6=new Map()
function uvChart6(key,objects){
 if(charts6.has(key)&&objects[0].children.some(o=>o.geometry?.attributes.lightUV))return charts6.get(key)
 const charts=[], buffers=[], size=key[0]==='q'||key[0]==='z'?3072:1536
 for(let root of objects)root.traverse(obj=>{
  if(!obj.isMesh)return
  if(obj.geometry.bedChart){
   const g=obj.geometry,U=new Float32Array(g.attributes.position.count*2)
   g.addAttribute('lightUV',new T.BufferAttribute(U,2))
   for(let [k,n,l] of g.bedChart){
    const P=g.attributes.position
    const at=i=>vec().fromBufferAttribute(P,i)
    const a=at(k),w=at(k+n).distanceTo(a),h=at(k+l*(n+1)).distanceTo(a)
    charts.push({U,k:k*2,l:w,r:h,cloth:[n,l]})
   }
   return
  }
  if(obj.material!==vcol5)return
  let geo=obj.geometry,P=geo.attributes.position.array,N=geo.attributes.normal.array,U=new Float32Array(P.length/3*2)
  geo.addAttribute('lightUV',new T.BufferAttribute(U,2));buffers.push(geo)
  const sub=(a,b)=>[P[a]-P[b],P[a+1]-P[b+1],P[a+2]-P[b+2]]
  for(let i=0;i<P.length-17;i+=9){
   if(Math.hypot(...sub(i+3,i+9))>.0001||Math.hypot(...sub(i+6,i+15))>.0001)continue
   const a=sub(i+3,i),b=sub(i+6,i),l=Math.hypot(...a),r=Math.hypot(...b)
   if(l<.0006||r<.0006||Math.abs(a[0]*b[0]+a[1]*b[1]+a[2]*b[2])>.001*l*r)continue
   if(Math.hypot(...sub(i+12,i).map((v,k)=>v-a[k]-b[k]))>.001)continue
   charts.push({U,k:i*2/3,l,r,data:[...P.slice(i,i+3),...a,...b,...N.slice(i,i+3)]})
   i+=9
  }
 })
 let density=158
 function layout(){
  for(let t of charts){
   t.w=Math.max(2,Math.round(t.l*density))+2;t.h=Math.max(2,Math.round(t.r*density))+2
  }
  charts.sort((a,b)=>b.h-a.h||b.w-a.w)
  let x=0,y=0,row=0
  for(let t of charts){
   if(x+t.w>size){y+=row;row=0;x=0}
   t.x=x;t.y=y;row=Math.max(row,t.h);x+=t.w
  }
  return y+row<=size
 }
 while(!layout()){density-=2;if(density<=2)throw Error('light atlas overflow')}
 for(let {U,k,x,y,w,h,cloth} of charts){
  const x0=(x+1.41)/size,y0=(y+1.41)/size,x1=(x+w-1.41)/size,y1=(y+h-1.41)/size
  if(cloth){
   const [n,l]=cloth
   for(let j=0;j<=l;j++)for(let i=0;i<=n;i++){
    const a=k+2*(i+j*(n+1));U[a]=x0+(x1-x0)*i/n;U[a+1]=y0+(y1-y0)*j/l
   }
   continue
  }
  U.set([x0,y0,x1,y0,x0,y1,x1,y0,x1,y1,x0,y1],k)
 }
 const data={size,density,count:charts.length}
 if(window.exportSix)window.exportSix(key,data,objects)
 charts6.set(key,data)
 return data
}
function roomPair6(m,wall,model){
 let key=m.kind==='class'?m.b.id:m.b===F35?'m':m.b.id
 let data=uvChart6(key,[wall,model])
 if(window.exportSix)return
 const material=surface6(key,m,data)
 // A subdivided backing below the single large floor quad avoids clipping gaps at grazing angles.
 const backing=face5(model,0,.005,m.d*.5,m.w,m.d,cache.base6||(cache.base6=new T.MeshBasicMaterial({color:0x92908a})),0,-pi/2)
 backing.geometry=cache.floorgrid6||(cache.floorgrid6=new T.PlaneBufferGeometry(1,1,14,14))
 for(let o of [wall,model])o.traverse(q=>{if(q.material===vcol5){

  q.material=material
 }})
}

// Subdivide the cloth boxes after charting. UVs follow the six original patches;
// structural parts stay untouched, and all rooms of a type share the result.
const stitched6=new WeakMap()
function linen6(original){
 if(stitched6.has(original))return stitched6.get(original)
 const src=original.attributes,P=src.position.array,C=src.color.array,N=src.normal.array,U=src.lightUV.array
 const out={position:[],normal:[],lightUV:[],color:[]}
 const rgb=i=>Math.round(C[i]*255)*65536+Math.round(C[i+1]*255)*256+Math.round(C[i+2]*255)
 const keep=(i,j)=>{
  for(let k in out){
   let a=src[k],n=a.itemSize
   for(let h=i/3*n;h<j/3*n;h++)out[k].push(a.array[h])
  }
 }
 let begin=0
 for(let i=0;i<=P.length-108;i+=9){
  let tint=rgb(i)
  if(![0xf6f1de,0x79a4c3,0x72968f].includes(tint)||rgb(i+105)!==tint)continue
  let low=[Infinity,Infinity,Infinity],high=[-Infinity,-Infinity,-Infinity]
  for(let j=i;j<i+108;j++) {let d=(j-i)%3;low[d]=Math.min(low[d],P[j]);high[d]=Math.max(high[d],P[j])}
  let span=high.map((a,k)=>a-low[k]),mid=high.map((a,k)=>(a+low[k])/2)
  if(span[1]>.17||span[1]<.099)continue
  keep(begin,i)
  let cushion=tint===0xf6f1de
  let rad=cushion?.051:.035
  for(let j=i;j<i+108;j+=18){
   let t=2*j/3
   function point(u,v){
    let n=[],a=[],l=0
    for(let k=0;k<3;k++){
     let x=P[j+k]+u*(P[j+3+k]-P[j+k])+v*(P[j+6+k]-P[j+k])
     let m=clamp(x,low[k]+rad,high[k]-rad)
     n.push(x-m);a.push(m);l+=(x-m)*(x-m)
    }
    let len=Math.sqrt(l)||1
    for(let k=0;k<3;k++){n[k]/=len;a[k]+=rad*n[k]}
    let x=(a[0]-mid[0])*2/span[0],z=(a[2]-mid[2])*2/span[2],y=(a[1]-mid[1])*2/span[1]
    const puff=Math.max(0,(1.-x*x)*(1.-z*z))
    const waves=sin(17*x+z*3.5+mid[0])*sin(z*8.+2*y)
    let loft=cushion?.058:.018
    a[1]+=Math.max(y,0)*(loft*puff+.006*waves)
    a[0]+=x*(.004*waves-(cushion?.012:.019)*Math.exp(-23*y*y))
    a[2]+=z*(.005*waves-(cushion?.01:.015)*Math.exp(-26*y*y))
    n[0]+=.42*loft*x*Math.max(y,0)/span[0]+.041*waves
    n[2]+=2.34*loft*z*Math.max(y,0)/span[2]+.043*waves
    let fold=1.+.019*waves-.174*Math.exp(-46*y*y)
    if(!cushion&&z>.66)fold+=.181
    for(let k=0;k<3;k++){
     out.position.push(a[k]);out.normal.push(n[k]);out.color.push(C[j+k]*fold)
     if(k<2)out.lightUV.push(U[t+k]+u*(U[t+k+2]-U[t+k])+v*(U[t+k+4]-U[t+k]))
    }
   }
   let sx=Math.abs(P[j+4]-P[j+1])>.04?4:8,sy=Math.abs(P[j+7]-P[j+1])>.04?4:8
   const curve=(a,n)=>.5-.5*cos(pi*a/n)
   for(let h=0;h<sx;h++)for(let k=0;k<sy;k++){
    let u=curve(h,sx),a=curve(h+1,sx),v=curve(k,sy),b=curve(k+1,sy)
    point(u,v);point(a,v);point(u,b);point(a,v);point(a,b);point(u,b)
   }
  }
  begin=i+108;i+=99
 }
 keep(begin,P.length)
 const geo=new T.BufferGeometry()
 for(let k in out)geo.addAttribute(k,new T.Float32BufferAttribute(out[k],src[k].itemSize))
 stitched6.set(original,geo)
 return geo
}


;
'use strict'
// Controls are shared between buildings. Keep the nonlinear response limited to the
// lighting model since the existing swatches and signage are authored in display RGB.
// Ask the image decoder to prepare lightmaps off the rendering path. The
// regular TextureLoader readiness flag stays authoritative on every browser.
function decodeBake20(t){
 const img=t?.image
 if(!mobile&&img?.decode&&window.createImageBitmap&&!t.flipY)
  createImageBitmap(img,{premultiplyAlpha:'none',colorSpaceConversion:'none'}).then(bitmap=>{
   if(!renderer.properties.get(t).__webglInit)t.image=bitmap
   else bitmap.close()
  }).catch(()=>{})
}

const atlas15={},u15=value=>({value})
const E15={photo:false,play:false,season:1,wx:0,time:15.16,wind:1,last:-50,cover:0,rain:0,flakes:0,fog:0,wet:0,init:false,elapsed:0}
const climate15={air15:u15(new T.Vector4()),season15:u15(1),night15:u15(0),elapsed15:u15(0),sol15:u15(vec(-1,.69,.75).normalize()),film15:u15(new T.Vector4(0,4,0,0)),tone15:u15(new T.Vector4(0,0,0,0)),wetReady15:u15(0),mirror15:u15(null),wetVP15:u15(new T.Matrix4())}
for(const [key,url] of Object.entries({"q": "m20/ambient1.png", "qi": "m20/ambient2.png", "z": "m20/ambient3.png", "zi": "m20/ambient4.png", "m": "m20/ambient5.png", "mi": "m20/ambient6.png", "f1": "m20/ambient7.png", "f1i": "m20/ambient8.png", "f2": "m20/ambient9.png", "f2i": "m20/ambient10.png"})){
 const t=atlas15[key]=new T.TextureLoader().load(url,decodeBake20)
 t.flipY=false;t.generateMipmaps=false;t.minFilter=t.magFilter=T.LinearFilter
}
const allRooms15=()=>[...classrooms23,...dorms5]
// Approximate outdoor horizons at each actual window with the exterior height atlas.
function probe15(){
 const img=E15.roof?.image
 if(!img?.width)return
 const sheet=document.createElement('canvas');sheet.width=sheet.height=512
 const a=sheet.getContext('2d');a.drawImage(img,0,0)
 const H=a.getImageData(0,0,512,512).data
 for(const m of allRooms15()){
  const b=m.b,[x,z]=b.world(m.x,m.face*(m.front19?20.25:b.d/2+.25)),y=b.base+(m.f-1)*b.H+1.86
  let sky=0;m.horizons=[]
  for(let j=-8;j<=8;j++){
   let dir=j*.176,dx=m.face*(b.s*cos(dir)+b.c*sin(dir)),dz=m.face*(b.c*cos(dir)-b.s*sin(dir)),h=0
   for(let l=(b===Q5&&m.face===1&&Math.abs(m.x)<13?3.1:b.kind==="dorm"?1.89:1.55)/cos(dir);l<57;l=l*1.1+.17){
    let ix=(122+x+l*dx)*2|0,iz=(145+z+l*dz)*2|0
    if(ix<0||ix>=512||iz<0||iz>=512)break
    h=Math.max(h,(H[(iz*512+ix)*4+2]*32/255-y)/l)
   }
   m.horizons.push(h);sky+=1/(1+h*h)
  }
  m.sky15=.17+.72*sky/17+.11*m.f/b.n
 }
 sheet.width=sheet.height=1;E15.probed=true
}
function lamps15(){
 const mat=E15.glow=new T.SpriteMaterial({map:genTex4(128,(g,w)=>{
  let c=g.createRadialGradient(64,64,0,64,64,64);c.addColorStop(0,'#ffffff');c.addColorStop(.068,'#fffbe8');c.addColorStop(.16,'#ffdc8699');c.addColorStop(.46,'#ffc46e24');c.addColorStop(1,'#ffb23500');g.fillStyle=c;g.fillRect(0,0,w,w)
 }),depthWrite:false,transparent:true,blending:T.AdditiveBlending})
 const glow=(x,y,z,w)=>{let s=new T.Sprite(mat);s.position.set(x,y,z);s.scale.set(w,w,1);campus.add(s)}
 const col=new T.MeshLambertMaterial({color:0x344344}),bulb=E15.lamp=new T.MeshBasicMaterial({color:0xffebbf})
 for(let [x,z] of [[-8.2,57],[8.2,57],...[-14,14,27.04,42].map(x=>[x,-55.4])]){
  for(let [y,r1,r2,h,mat] of [[1.95,.044,.086,3.9,col],[.16,.127,.162,.32,col],[3.72,.263,.113,.13,col],[4.06,.16,.3,.126,col],[3.895,.165,.12,.29,bulb]]){
   let q=new T.Mesh(new T.CylinderBufferGeometry(r1,r2,h,12),mat);q.position.set(x,y,z);campus.add(q)
  }
  glow(x,3.918,z,3.1)
 }
 finish27.lamps(col,bulb)
 for(const [X,Z] of lampsEast31)for(let k=-1;k<=1;k++)glow(X+k*.416,4.176-.273*Math.abs(k),Z,2.5)
}
// Local wetness remembers a downpour. The sky and sound continue to use the
// original instantaneous weather mix; moisture and its puddles dry separately.
const nature31=(()=>{
 const u=climate15
 const water=u.water31=u15(new T.Vector4(0,0,1,0)),frame=u.stampFrame31=u15(new T.Vector4())
 const map=u.stampMap31=u15(null)
 const sweep=u.sweep31=u15([vec(),vec(),vec()])
 const fresh=u.heel31=u15(new T.Vector4(0,0,-100,0)),previous=u.toe31=u15(new T.Vector4(0,0,-100,0))
 const walker=u.walker31=u15(vec(0,0,0))
 const wind=u.wind31=u15(new T.Vector4(.9,.04,0,0))
 let t=-1,age=-1,season=-1,lastSky=-1,filmDepth=0,footTime=-2
 let trace=[],context=null,n=0,baseX=0,baseZ=0,marked=-60,lastDay=-1
 const touching=[false,false]
 function sync(){
  const e=E15
  const dt=clamp(clock-t,0,1),winter=e.season===3,s=water.value
  if(t<0||clock<t||winter!==(season===3)){
   trace.length=0;frame.value.z=0;touching.fill(false)
   fresh.value.z=previous.value.z=-100;footTime=-2
   s.x=s.y=filmDepth=0
   s.w=winter?.57:0
  }
  season=e.season;t=clock
  if(lastSky!==e.wx){lastSky=e.wx;age=0}
  else age+=dt
  const rain=clamp(e.rain,0,1),snow=winter?e.flakes:0
  const breeze=sin(.69*clock+.51*sin(.243*clock))*.55+sin(1.18*clock)*.19+.25*sin(.224*clock)
  e.wind=s.z=clamp(.84+.39*breeze+.79*rain+.39*snow+.218*e.cover,.36,2.31)
  const w=wind.value
  w.x=.81+.19*sin(clock*.113)
  w.y=.151+.42*sin(clock*.247+sin(clock*.093))
  // Integrate direction changes so rain and leaves never snap on a weather switch.
  w.z+=dt*w.x*(s.z-.85);w.w+=dt*w.y*s.z
  const day=1-u.night15.value,evap=(.39+.61*day)*(1-.45*e.cover)*(.82+.22*s.z)
  const after=e.wx===5?Math.exp(-Math.max(0,age-12)*.021*evap):1
  const wet=winter?0:e.wet*after
  const lerp=(x,y,rate)=>x+(y-x)*(1-Math.exp(-rate*dt))
  s.x=Math.max(wet,lerp(s.x,wet,.099*evap))
  if(s.x<.008)s.x=0
  const reservoir=e.wx===5?wet*after:Math.max(.035*wet,wet*(.48+.52*rain))
  if(winter)filmDepth=0
  else if(reservoir>filmDepth)filmDepth=Math.max(lerp(filmDepth,reservoir,1.72),reservoir*.63)
  else filmDepth=lerp(filmDepth,reservoir,.16*evap)
  s.y=Math.min(s.x,filmDepth)
  if(!u.wetReady15.value&&window.skyMap4)u.mirror15.value=window.skyMap4
  s.w=winter?lerp(s.w,.37+.59*snow,(snow>.1?.91:.051)):0
  if(trace.length&&clock-marked>(winter?1.21:.34))paint(false)
 }
 function paint(center){
  const light=!!window.FCStart20?.safe
  if(!context){
   const sheet=document.createElement('canvas')
   n=light?256:mobile?384:640
   sheet.width=sheet.height=n
   context=sheet.getContext('2d',{alpha:false})
   const tex=map.value=new T.CanvasTexture(sheet)
   tex.name='天气 · 踏痕局部图'
   tex.flipY=false;tex.minFilter=tex.magFilter=T.LinearFilter;tex.generateMipmaps=false
  }
  const g=context,size=n===256?6:8
  if(center||Math.max(Math.abs(p.x-baseX),Math.abs(p.z-baseZ))>size*.35){
   // Keep most of the moving tile behind the walker. A recenter occurs at
   // a half-metre boundary, so old steps keep exact texture alignment.
   const last=trace[trace.length-1],look=last?.angle||0
   baseX=Math.round((p.x-size*.228*sin(look))*2)*.5
   baseZ=Math.round((p.z+size*.228*cos(look))*2)*.5
  }
  const x0=baseX-size/2,z0=baseZ-size/2
  const life=season===3?38-24*E15.flakes:4.8
  trace=trace.filter(q=>clock-q.t<life)
  marked=clock
  if(!trace.length){frame.value.z=0;return}
  g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.fillStyle='#000';g.fillRect(0,0,n,n)
  // Layer an offset berm, a shallow sole, the tread and two grip bands.
  for(const q of trace){
   if(Math.max(Math.abs(q.x-baseX),Math.abs(q.z-baseZ))>size*.5+.25)continue
   const fade=clamp((1-(clock-q.t)/life)*1.56,0,1)
   g.save()
   const scale=n/size
   g.setTransform(scale,0,0,scale,(q.x-x0)*scale,(q.z-z0)*scale)
   g.rotate(q.angle);g.scale(q.side*q.d,q.d)
   g.globalAlpha=fade*.88
   const oval=(x,y,w,h,s,c)=>{
    g.beginPath();g.ellipse(x,y,w,h,s,0,tau);g.fillStyle=c;g.fill()
   }
   oval(.005,-.024,.064,.113,-.04,'#107d00')
   oval(.006,.088,.054,.072,.084,'#0b7700')
   oval(0,-.026,.056,.106,-.067,'#f20600')
   oval(.001,.091,.045,.058,.086,'#da1200')
   if(n>300){
    g.lineWidth=.009;g.strokeStyle='#593d00'
    for(let k=0;k<5;k++){
     const y=-.092+k*.03
     g.beginPath();g.moveTo(-.035,y);g.lineTo(0,y+.011);g.lineTo(.043,y-.005);g.stroke()
    }
    g.fillStyle='#764100';g.fillRect(-.034,.09,.072,.014)
   }
   g.restore()
  }
  frame.value.set(x0,z0,1/size,life)
  map.value.needsUpdate=true
 }
 function step(a,day){
  const rig=a.model?.rig16,feet=rig?.feet20,wet=water.value.x
  if(lastDay!==day){
   lastDay=day;trace.length=0;frame.value.z=0;touching.fill(false)
  }
  const ok=feet4.ground&&!inside5&&!fly5&&!E15.play&&!a.back&&!a.editor&&p.y<.34&&p.y>-.25
  walker.value.set(p.x,p.z,ok&&rig?Math.min(1,rig.speed20()*.77):0)
  if(!ok||!feet||!(season===3||wet>.14)){
   touching.fill(false);return
  }
  for(let i=0;i<2;i++){
   let f=feet[i],enter=f.contact&&!touching[i]
   touching[i]=!!f.contact
   if(!enter||rig.speed20()<.35||clock-footTime<.096||!Number.isFinite(f.x+f.z))continue
   const angle=f.yaw??a.yaw,s=i===0?-1:1
   const x=f.x+.044*sin(angle),z=f.z-.044*cos(angle)
   if(Math.hypot(p.x-x,p.z-z)>.84)continue
   previous.value.copy(fresh.value)
   fresh.value.set(x,z,clock,clamp(.31+rig.speed20()*.18,.43,1))
   trace.push({x,z,t:clock,d:a.model.scale.y,angle:angle+s*.051,side:s})
   if(trace.length>30)trace.shift()
   paint(clock-footTime>3||trace.length===1)
   footTime=clock
  }
 }
 return {sync,step,water,frame,sweep,get count(){return trace.length}}
})()

// Distinct centres, phases and growth rates for each cell. Edge fade keeps
// rings continuous across cell boundaries. Returns slope XZ plus glint.
const drops31GLSL=`
 vec3 ripple31(vec2 at,float now,float rain){
  vec2 cell=floor(at);
  vec3 h=fract(vec3(cell.xyx)*vec3(.1031,.11369,.13787));
  h+=dot(h,h.yzx+19.19);
  vec3 seed=fract((h.xxy+h.yzz)*h.zyx);
  vec2 delta=fract(at)-.5+(seed.xy-.5)*.35;
  float age=fract(now*(.96+.61*seed.x)+seed.z);
  float r=max(.001,length(delta));
  float wave=r-age*.319;
  float a=rain*(1.-age)*smoothstep(.0,.095,age)*(1.-smoothstep(.036,.087,abs(wave+.024)));
  float crest=sin(114.*wave);
  return a*vec3(crest*delta/r,pow(max(0.,crest),4.));
 }
`

function particles15(){
 const rng=seeded4(1789),vis=[]
 let volumes=buildings5.map(b=>new T.Vector4(b.x,b.z,(b.c?b.w:b.d)/2+.23,(b.c?b.d:b.w)/2+.25))
 for(let k=0;k<3;k++){
  const geo=new T.BufferGeometry(),data=[],len=k===2?165:6600
  for(let i=0;i<len;i++){
   const x=rng(),y=rng(),z=rng()
   data.push(x,y,z)
   if(!k)data.push(x+.000001,y,z)
  }
  geo.addAttribute('position',new T.Float32BufferAttribute(data,3))
  if(!k)geo.addAttribute('end15',new T.Float32BufferAttribute(Array.from({length:len*2},(_,i)=>i%2),1))
  const mat=new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{...climate15,vol15:u15(volumes),height15:u15(buildings5.map(b=>b.base+b.n*b.H+1)),px15:u15(1),tint15:u15(vec())},
   vertexShader:`uniform vec4 wind31,water31,vol15[9];uniform float height15[9],px15,elapsed15;varying float alpha; ${k?'':'attribute float end15;'}
    void main(){
     float t=elapsed15;vec3 pt=position*vec3(48.,28.,48.);
     pt.y-=t*(${[16.4,1.33,.89][k]}+position.x*${k?.54:2.8});
     pt.x+=t*${k?.47:1.6}+sin(position.z*100.+1.8*t)*${k?.73:.035};
     pt.xz+=wind31.zw*${k?.69:2.42};
     ${!k?'pt+=vec3(-.031,.36,0.)*end15;pt.xz-=wind31.xy*water31.z*.036*end15;':
        'pt.z+=sin(position.y*32.+1.42*t)*.38;'}
     pt=mod(pt-cameraPosition+vec3(24.,4.,24.),vec3(48.,28.,48.))+cameraPosition-vec3(24.,4.,24.);
     float d=distance(pt,cameraPosition);
     alpha=(1.-smoothstep(16.,23.,d))*smoothstep(.3,1.34,d)*step(.12,pt.y);
     for(int i=0;i<9;i++){
      vec2 h=abs(pt.xz-vol15[i].xy);
      if(h.x<vol15[i].z&&h.y<vol15[i].w&&pt.y<height15[i])alpha=0.;
     }
     gl_Position=projectionMatrix*viewMatrix*vec4(pt,1.);
     gl_PointSize=clamp(px15*${k===2?"106":"32"}./max(1.,d),1.,22.);
    }`,fragmentShader:`varying float alpha;uniform vec3 tint15;uniform float strength;
    void main(){
     float a=alpha*strength;
     ${k?'a*=1.-smoothstep(.11,.48,length((gl_PointCoord-.5)*vec2(1.,'+(k===2?1.87:1)+')));':''}
     if(a<.013)discard;gl_FragColor=vec4(tint15,a);
    }`})
  mat.uniforms.strength=u15(0)
  const ob=k?new T.Points(geo,mat):new T.LineSegments(geo,mat)
  ob.frustumCulled=false;ob.renderOrder=8;scene.add(ob);vis.push([ob,len])
 }
 return vis
}
function setup15(){
 E15.vis=particles15();lamps15()
 E15.wetCam=new T.PerspectiveCamera()
 E15.rt=null
 E15.init=true
}
function puddles15(now){
 const e=E15,r=climate15
 if(nature31.water.value.y<.14||inside5||!mode13||window.FCStart20?.safe||cam.position.y>12){
  r.wetReady15.value=0;r.mirror15.value=window.skyMap4;return
 }
 if(now>=e.last&&now-e.last<(mode13>1?(mobile?.108:.072):.185)&&r.wetReady15.value)return
 if(!e.rt){
  const rt=e.rt=campusResources.target(mobile?(mode13>1?512:384):768,mobile?(mode13>1?320:256):512,{minFilter:T.LinearFilter,magFilter:T.LinearFilter,stencilBuffer:false})
  rt.texture.generateMipmaps=false
  campusResources.keep(rt,'target',()=>{
   r.mirror15.value=null;r.wetReady15.value=0;e.rt=null;rt.dispose()
  })
 }else campusResources.touch(e.rt)
 e.last=now;cam.updateMatrixWorld()
 const eye=e.wetCam
 eye.position.copy(cam.position);eye.position.y=.08-cam.position.y
 let d=cam.getWorldDirection(vec());d.y*=-1;eye.up.set(0,-1,0);eye.lookAt(d.add(eye.position));eye.updateMatrixWorld()
 eye.projectionMatrix.copy(cam.projectionMatrix)
 const plane=new T.Plane(vec(0,1,0),-.16).applyMatrix4(eye.matrixWorldInverse)
 const c=new T.Vector4(plane.normal.x,plane.normal.y,plane.normal.z,plane.constant)
 let a=eye.projectionMatrix.elements,q=new T.Vector4(Math.sign(c.x)/a[0],Math.sign(c.y)/a[5],-1,(1+a[10])/a[14])
 c.multiplyScalar(2/c.dot(q));a[2]=c.x;a[6]=c.y;a[10]=c.z+1;a[14]=c.w
 r.wetVP15.value.multiplyMatrices(eye.projectionMatrix,eye.matrixWorldInverse)
 r.mirror15.value=window.skyMap4;r.wetReady15.value=0
 try{renderer.render(scene,eye,e.rt,true)}finally{renderer.setRenderTarget(null)}
 r.mirror15.value=e.rt.texture;r.wetReady15.value=1
}
function tickWorld15(){
 const e=E15,u=climate15
 if(!e.init)return
 if(!e.probed)probe15()
 const night=ambientNight13.value,h=e.time,cloud=e.cover,angle=(h-12.15)*.219
 const sol=u.sol15.value.set(-sin(angle),Math.max(.085,cos(angle)*(e.season===3?.61:.99)),.627+.092*cos(angle)).normalize()
 sun.position.copy(sol).multiplyScalar(219).add(sun.target.position)
 const step=Math.round(h*15)+e.season*401
 if(step!==e.sunStep){renderer.shadowMap.needsUpdate=true;e.sunStep=step;lake4.dirty=true}
 weather(sunset);sun.intensity*=(1-cloud*.92)*(1-night*.91)
 ambient.intensity+=.052*cloud+.022*night
 if(e.fog>.001||cloud>.008){
  scene.fog.color.lerp(C.set(0xc5d0d8),Math.min(1,cloud+.32))
  scene.fog.density+=.005*cloud+.024*e.fog
 }
 u.elapsed15.value=clock;u.night15.value=night;u.air15.value.set(cloud,e.rain,e.wet,e.fog)
 u.season15.value=e.season;nature31.sync()
 nightMast26(night)
 e.glow.opacity=Math.min(1,night*1.82);e.lamp.color.set(night>.35?0xfff9d6:0xecdcb1)
 for(let b of buildings5)if(b.root.visible)for(let r of b.rooms)for(let m of r)if(m.sun15){
  let dx=(sol.x*b.c-sol.z*b.s)*m.face,dz=(sol.z*b.c+sol.x*b.s)*m.face
  const a=Math.atan2(dx,dz),idx=clamp(Math.round(8+a/.176),0,16)
  const slope=sol.y/Math.hypot(dx,dz),hor=m.horizons?.[idx]||0
  const intensity=clamp((dz+.012)*2.9,0,1)*clamp((slope-hor+.26)*2.84,.11,1)*(1-.94*cloud)
  m.sun15.value.set(clamp(dx/Math.max(dz,.1),-2.8,2.8),clamp(sol.y/Math.max(dz,.1)*.64,.14,1.66),intensity,m.sky15||.81)
 }
 let warm=-1
 if(!mobile&&mode13>1&&(e.prep??0)<4){
  warm=e.prep??0;e.prep=warm+1
 }
 let amp=[e.rain,e.flakes,e.season===2||!e.season?1:0]
 for(let [k,[o,n]] of e.vis.entries()){
  if(k===warm&&amp[k]<=.01){
   o.visible=true;o.geometry.setDrawRange(0,k?1:2)
   o.material.uniforms.strength.value=0
   continue
  }
  o.visible=amp[k]>.01
  if(!o.visible)continue
  o.geometry.setDrawRange(0,Math.floor(n*amp[k]*[.27,.52,.82,1][mode13])*(k?1:2))
  const m=o.material.uniforms
  m.strength.value=k?.93:.49;m.px15.value=canvas.height/1080
  m.tint15.value.copy(k===0?vec(.76,.86,.92):k===1?vec(1,1,.98):e.season===2?vec(.898,.454,.106):vec(1,.796,.809))
 }
 snow.visible=false
 puddles15(clock)
}

const ambience6={phase:{value:0},ice:{value:0},windTime:{value:0},full:{value:1}}
const loaded6=[],paints6=new Map()
function loadBakes6(){
 for(let [key,src] of Object.entries({'q': 'm20/facade1.png', 'z': 'm20/facade2.png', 'm': 'm20/facade3.png', 'f1': 'm20/facade4.png', 'f2': 'm20/facade5.png'})){
  const map=new T.TextureLoader().load(src,()=>{mapReady6(key)},undefined,()=>console.warn('光照贴图暂不可用',key))
  map.generateMipmaps=false;map.flipY=false;map.minFilter=T.LinearFilter;map.magFilter=T.LinearFilter
  paints6.set('map'+key,map)
 }
}
function mapReady6(k){
 decodeBake20(paints6.get('map'+k));loaded6.push(k);const mat=paints6.get(k);if(mat)mat.uniforms.ready.value=1}
function fibres6(){
 if(paints6.has('fibres'))return paints6.get('fibres')
 let r=seeded4(603854),noise=noise4(128,r),N=512
 let t=genTex4(N,(g,S)=>{
  let im=g.createImageData(S,S),p=im.data
  for(let j=0,i=0;j<S;j++)for(let k=0;k<S;k++,i+=4){
   let x=k/S,y=j/S,b=noise(x*8,y*8),l=noise(128*x,128*y)
   let h=x*90+.58*noise(x*16,y*8)+.225*b
   let wave=sin(h*tau)*.61+sin(h*tau*3)*.18+sin(2*h*tau)*.21
   p[i]=127+noise(x*32,y*32)*34+b*46+l*20+61*(r()-.5)
   p[i+1]=142+wave*61+noise(x*128,y*16)*75+b*46+r()*15
   p[i+2]=r()*215+20;p[i+3]=255
  }
  g.putImageData(im,0,0)
 })
 paints6.set('fibres',t);return t
}
const shared6=`
uniform float phase,ice,windTime,full;
uniform sampler2D fibres;
float band6(float x,float d,float f){return 1.-smoothstep(d,d+f,abs(x));}
float border6(vec2 p){vec2 t=abs(fract(p)-.5);return .5-max(t.x,t.y);}
float lum6(vec3 a){return dot(a,vec3(.21,.72,.07));}
vec2 plane6(vec3 p,vec3 n){vec3 a=abs(n);return a.y>.6?p.xz:a.z>.65?p.xy:p.zy;}
vec3 finish6(vec3 c){
 vec3 high=max(c-.755,vec3(0.));
 c=min(c,vec3(.755))+high/(1.+high*3.72);
 return clamp(c,vec3(.018),vec3(1.));
}
vec3 glaze6(vec3 base,vec2 uv,vec3 grain){
 float grout=border6(uv/.61);
 vec2 cell=floor(uv/.61);
 float variation=texture2D(fibres,(cell+.5)*.162).b;
 vec3 c=base*(.961+(grain.r-.5)*.139+(grain.b-.5)*.083+.052*variation);
 c*=.90+.1*smoothstep(.0,.0065,grout);
 c+=.023*band6(grout-.0065,.0012,.003);
 // Uneven grey grout, faint polishing in traffic lanes, and shoe streaks.
 vec2 wear24=texture2D(fibres,uv*.076).rb;
 float dirt24=1.-smoothstep(.0,.024,grout);
 float scuff24=smoothstep(.72,.94,grain.b+.35*wear24.x-.19);
 c*=1.+.105*(wear24.r-.5)-.092*scuff24-.22*dirt24*wear24.g;

 return c;
}
`
const roomVS6=`
attribute vec2 lightUV;
varying vec3 P,N,A,V;
varying vec2 st;
void main(){
 P=position;N=normal;A=color;st=lightUV;
 V=(cameraPosition-(modelMatrix*vec4(position,1.)).xyz)*mat3(modelMatrix);
 gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
}`
const roomFS6=shared6+`uniform sampler2D sunA15,sunB15;uniform vec4 lobe15,air15;uniform sampler2D atlas;
uniform vec4 rail20;uniform float ready,shade13,lit13,night13;uniform vec3 area20;
uniform vec4 dims;
#ifdef CLOTH
uniform sampler2D print13;
varying vec2 fabric13;
#endif
varying vec3 P,N,A,V;
varying vec2 st;
void main(){
 vec3 n=normalize(N),v=normalize(V);
 if(!gl_FrontFacing)n=-n;
 vec3 b=A;
 if(area20.z>.5&&P.y>.78671&&P.y<1.096&&abs(P.x-area20.x)<.248&&abs(P.z-area20.y)<.331)discard;
 vec2 uv=plane6(P,n);
 vec3 g=texture2D(fibres,uv*vec2(.72,.89)).rgb;
 float fabric=0.;
 #ifdef CLOTH
 b=texture2D(print13,fabric13).rgb;fabric=1.;
 #endif
 float f=max(0.,dot(n,v)),y=clamp(P.y/dims.z,0.,1.);
 float mask=step(.00001,st.x)*ready;
 vec3 baked=mix(vec3(.87,.17,0.),texture2D(atlas,st).rgb,mask);
 float ao=clamp(baked.r,.0,1.);
 float glass=clamp(P.z/dims.y,0.,1.);
 float clearPane=1.-shade13*.82;
 float sky=baked.g*baked.g;
 float floorMask=step(P.y,.02)*step(.87,n.y);
 float steel=(1.-fabric)*(1.-floorMask)*(1.-smoothstep(.035,.115,abs(b.r-b.g)))*step(.19,b.g)*step(b.g,.66);
 if(dims.w<.5)steel=max(steel,(1.-fabric)*step(.81,b.g)*step(.37,P.y)*step(P.y,2.353)*step(1.,P.z)*step(abs(P.x),dims.x-.12));
 float wood=(1.-fabric)*step(.106,b.r-b.g)*step(.065,b.g-b.b)*step(.257,b.g)*step(b.g,.785);
 float page=step(.8,b.r)*step(.7,b.g)*step(.078,b.r-b.b)*step(.54,P.y)*step(P.y,1.18)*(1.-fabric);
 b*=1.+(g.r-.53)*.063+(g.b-.46)*(.044+.082*fabric);
 if(wood>.01){
   vec2 grain=uv;
   grain.x+=.015*sin(uv.y*7.)+.016*g.r;
   float rings=texture2D(fibres,grain*vec2(.66,.33)).g;
   b*=vec3(.985,.957,.93)*(.947+.243*(rings-.42)+.062*g.b);
 }
 if(floorMask>.5){
   #ifdef QUIET_HALL
    vec2 tile=uv/.609;
    vec2 center=floor(tile);
    float variation=fract(.093*center.x+.563*center.y);
    float stone=texture2D(fibres,uv*1.8).r;
    float flecks=smoothstep(.58,.71,stone)-smoothstep(.46,.6,1.-stone);
    b=vec3(.413,.391,.385)*(.942+variation*.097+flecks*.38+(g.g-.46)*.227);
    b*=.6+.4*smoothstep(.0,.007,border6(tile));
    b*=.61+.39*smoothstep(.52,.78,dims.x-abs(P.x));
   #else
   b=.677*glaze6(mix(b,vec3(.762,.729,.681),.58),uv,g);
   b*=.915+.085*smoothstep(.0,.003,border6(uv/.61));
   #endif
 }
 if(page>.5&&abs(n.y)<.65)b*=.905+.066*sin(P.y*1390.);
 float lampUp=lit13*(.155+.046*phase+.073*night13);
 float edge=abs(n.y);
 vec2 lamp=vec2(P.x/(dims.x*.628),(P.z-1.09)/2.032);
 float halo=exp(-7.*dot(fract(lamp+.5)-.5,fract(lamp+.5)-.5));
 float indirect=.31+.145*glass+.056*glass*glass+.065*(1.-edge)+.115*max(0.,n.y)+.051*y;
 float warmth=mix(.55,1.,glass);
 vec3 dayColor=mix(vec3(.99,.961,.929),vec3(1.03,.782,.658),phase);
 vec3 skyColor=mix(vec3(.773,.867,1.),vec3(1.,.722,.58),phase);
 vec3 day=dayColor*indirect*(1.-.46*shade13)+skyColor*(.72*sky+.174*sqrt(sky))*clearPane;
 day+=vec3(.093,.054,.022)*warmth*(.35+.65*max(0.,-n.y))*clearPane;
 day=mix(day,vec3(.106,.129,.207)*(.78+.45*glass),night13);
 vec3 lampColor=vec3(1.0,.989,.944)*lampUp*(.81+.49*y+.47*max(0.,n.y)+.63*y*y*halo);
 vec3 L=normalize(vec3(lobe15.xy,1.));
 vec3 sunColor=mix(vec3(1.09,.875,.63),vec3(1.26,.56,.247),phase);
 sunColor=mix(sunColor,vec3(.943,.949,1.),ice*.52);
 vec3 beam=texture2D(sunA15,st).rgb, ret=texture2D(sunB15,st).rgb;
 float slope=lobe15.x;
 float a=mix(beam.r,baked.b,smoothstep(-1.33,-.694,slope));
 a=mix(a,beam.g,smoothstep(-.694,-.26,slope));
 a=mix(a,beam.b,smoothstep(-.26,.83,slope));
 a=mix(a,ret.r,smoothstep(.83,1.52,slope));
 vec3 I=P+L*max(0.,dims.y-P.z);
 float windowX=dims.x-mix(.17,.50,dims.w);
 float inPane=band6(I.x,windowX,.08)*band6(I.y-1.79,mix(.72,.93,dims.w),.10);
 inPane*=mix(1.,smoothstep(.45,.58,abs(I.x)),dims.w);
 float bars=smoothstep(.012,.055,abs(fract(I.x/windowX*2.+.5)-.5))*smoothstep(.019,.058,abs(I.y-2.23));
 float shutter20=1.-shade13;
 if(rail20.w>.5){
  // The actual pair of sliding frames, the masonry pier and the curtain
  // opening all project into the patch of sun. Indirect light uses the
  // independent precomputed visibility atlas, including desk shadows.
  float edge20=abs(I.x);
  float span20=(dims.x-.51-rail20.y)*.5;
  float glass20=(edge20-rail20.y);
  float mullion20=abs(glass20-span20);
  float slider20=abs(glass20-span20*(1.+rail20.x));
  float cross20=abs(I.y-2.276);
  float below20=1.-smoothstep(2.21,2.28,I.y);
  float bevel20=smoothstep(.018,.062,min(min(mullion20,cross20),mix(10.,slider20,below20)));
  float flap20=.034*sin(windTime*1.76+rail20.z+I.y*2.)*rail20.x;
  float width20=max(.0,mix(dims.x-.831,-.08,shade13));
  shutter20=(1.-smoothstep(-.027,.074,edge20-width20+flap20));
  shutter20*=smoothstep(-.035,.054,glass20);
  bars=bevel20;
  inPane*=.934+.066*below20*smoothstep(.0,.063,span20*rail20.x-glass20);
 }
 float visibility=(.7*a+.3*inPane*ao*ao)*mix(.21,1.,bars)*mask*lobe15.z*(1.-night13)*shutter20;

 day*=mix(.70,1.08,lobe15.w)*(1.-.19*air15.x);
 day+=mask*(1.-night13)*clearPane*(vec3(.182,.145,.097)*ret.g+.034*skyColor*ret.b)*lobe15.w;
 ao*=mix(1.,.68+.32*ret.b,mask);
 float thread=sin(uv.x*730.)*sin(uv.y*616.);
 b*=1.+fabric*(.039*thread+.021*(g.b-.5))+.029*wood*sin(uv.x*250.+1.9*g.g);
 if(wood>.1)b+=vec3(.037)*smoothstep(.94,.997,g.b)*smoothstep(.3,.59,g.g);
 if(floorMask>.1)b*=.95+.05*ret.b;

 float nl=max(0.,dot(L,n));
 float diffuse=visibility*sqrt(nl);
 // Fade a warm, broad penumbra onto the reveal even when the sun disk is occluded.
 vec2 pane27=P.xy+L.xy*(dims.y-P.z);
 float spill27=(1.-smoothstep(dims.x-.64,dims.x+.19,abs(pane27.x)))*(1.-smoothstep(.58,1.46,abs(pane27.y-1.79)));
 day+=sunColor*spill27*lobe15.z*(1.-night13)*clearPane*.142*glass*glass;
 if(floorMask>.5){
   float lint27=exp(-pow((P.y-.012)*13.,2.));
   float swept27=texture2D(fibres,uv*vec2(.19,1.1)).r;
   b*=1.+.079*(swept27-.5)*lint27;
 }
 // Satin varnish, chalk dust, and directional chair scuffs share existing noise.
 float near31=1.-smoothstep(2.4,7.5,length(V));
 float satin31=0.;
 if(near31>.002){
  float floor31=step(.5,floorMask);
  float wood31=wood*(1.-floor31)*(1.-page);
  if(floor31+wood31>.1){
   vec2 q31=P.xz+vec2(.13*P.z,-.24*P.x);
   float sc31=texture2D(fibres,q31*vec2(1.92,.122)+.12*g.bb).r;
   float streak31=smoothstep(.59,.75,sc31)*smoothstep(.34,.63,g.b);
   float scratches31=smoothstep(.67,.775,sc31)*near31;
   b*=1.-near31*.123*floor31*streak31;
   b+=vec3(.104,.077,.053)*wood31*scratches31;
   satin31=near31*(1.-.72*streak31)*(.48*floor31+.69*wood31);
  }
  if(abs(n.y)<.18){
   float margin31=min(min(P.z,dims.y-P.z),dims.x-abs(P.x));
   float plaster31=1.-smoothstep(.02,.165,margin31);
   b*=1.-.112*plaster31*near31*(1.-smoothstep(.08,.61,P.y))*(.49+.8*g.g);
   if(b.g-b.r>.048&&b.g<.48&&P.y>.99&&dims.w>.5){
    float dust31=texture2D(fibres,P.xy*vec2(.21,1.11)).g;
    b+=vec3(.049,.047,.039)*near31*smoothstep(.44,.72,dust31);
   }
  }
 }
 float ambientOcc=.205+.795*pow(ao,1.31);
 float gradient27=smoothstep(.0,1.,glass);
 day*=mix(1.,.885+.29*gradient27,(1.-night13)*clearPane);
 day+=skyColor*(.102*sky+.023*glass*glass)*(1.-night13)*clearPane;
 lampColor*=.954+.076*halo;
 if(dims.w>.5 && P.y>.785 && P.y<1.06 && abs(P.x)<dims.x-.55){
   ambientOcc=max(ambientOcc,.71);
   day=max(day,vec3(.54,.53,.49)*(1.-night13)*(.95-.37*shade13));
 }
 float slip17=fabric*smoothstep(.72,.9,min(b.r,min(b.g,b.b)));
 if(fabric>.1){
  b*=1.026+.073*sin(P.y*101.+g.r)*sin(P.z*48.+g.g);
  day+=vec3(.054,.061,.082)*glass*(1.-night13)*clearPane;
 }
 ambientOcc=mix(ambientOcc,max(.77,ambientOcc),slip17*.86);
 float haze31=(1.-night13)*clearPane;
 float rim31=max(.0,n.z)*haze31;
 day*=mix(vec3(1.),mix(vec3(.922,.943,.984),vec3(1.034,1.039,1.055),glass),haze31);
 day+=vec3(.095,.063,.033)*(1.-smoothstep(.15,1.82,P.y))*(.42+.58*max(-n.y,0.))*haze31;
 day+=mix(vec3(.016,.035,.058),vec3(.113,.051,.015),phase)*rim31*glass;
 vec3 c=b*(day+lampColor)*ambientOcc;
 if(dims.w>.5){
  float window22=(1.-night13)*clearPane;
  float side22=clamp(P.z/dims.y,0.,1.);
  vec3 daylight22=mix(vec3(.91,.98,1.06),vec3(1.09,.91,.73),phase);
  float tile22=(1.-smoothstep(.95,1.2,P.y))*(1.-smoothstep(.1,.24,P.z));
  float wash22=.053+.117*side22*side22+.116*(1.-smoothstep(.08,.33,P.z));
  c+=b*ambientOcc*(daylight22*window22*wash22+lit13*vec3(.036,.032,.023));
  c+=tile22*window22*vec3(.084,.088,.091)*smoothstep(.32,.81,abs(sin(P.x*1.71)));
 }
 c+=b*sunColor*diffuse*(1.09+.13*fabric);
 vec3 r=reflect(-v,n);
 float shine=pow(max(dot(r,L),0.),mix(37.,128.,steel));
 c+=sunColor*shine*visibility*(.15+wood*.22+steel*.57);
 float rim=pow(1.-clamp(f,0.,1.),3.);
 if(r.z>.005){
  vec3 hit=P+r*(dims.y-P.z)/r.z;
  float pane=band6(hit.y-1.81,.78,.44)*band6(hit.x,dims.x-.53,.31);
  pane*=mix(1.,smoothstep(.47,.59,abs(hit.x)),dims.w);
  pane*=.58+.42*smoothstep(.0,.064,abs(fract(hit.x/(dims.x-.5)*2.+.5)-.5));
  vec3 shineCol=mix(vec3(.87,.931,1.),vec3(1.,.72,.45),phase);
  if(rail20.w>.5)pane*=1.-smoothstep(.01,.29,abs(hit.x)-mix(dims.x-.72,0.,shade13)+.243);
  c+=shineCol*clearPane*pane*(.022+.113*wood+.235*steel+.182*floorMask+.03*page)*(.48+.52*rim)*ambientOcc*(1.-night13);
 }
 if(r.y>.015&&lit13>.5&&dims.w>.5){
   vec3 hit=P+r*(dims.z-.39-P.y)/r.y;
   vec2 a=vec2(hit.x/(dims.x*.628),(hit.z-1.09)/2.032);
   float spot=length(max(abs(fract(a+.5)-.5)-vec2(.26,.02),vec2(.0)));
   c+=vec3(.99,.98,.91)*exp(-spot*spot*93.)*(.11*floorMask+.073*wood+.14*steel)*ambientOcc;
 }
 float graz31=pow(max(0.,1.-abs(dot(n,v))),2.);
 c+=ambientOcc*(haze31*skyColor*glass+lit13*vec3(.5,.47,.41))*graz31*satin31*.142;
 c+=steel*near31*ambientOcc*vec3(.062,.067,.073)*(.36+.64*g.r)*(.5+.5*rim)*(lit13+haze31);
 c+=(steel*.079+fabric*.053)*vec3(.96,.95,.91)*rim*ao;
 c+=vec3(.01)*(g.b-.5);
 gl_FragColor=vec4(finish6(c),1.);
}
`
function surface6(key,m,data){
 if(!paints6.has(key)){
  const mat=new T.ShaderMaterial({uniforms:{...ambience6,fibres:{value:fibres6()},atlas:{value:paints6.get('map'+key)},ready:{value:loaded6.includes(key)?1:0},dims:{value:new T.Vector4(m.w/2,m.d,m.b.H,m.kind==='class'?1:0)}},vertexColors:T.VertexColors,vertexShader:roomVS6,fragmentShader:roomFS6})
  mat.name='实景日光 · '+key;paints6.set(key,mat)
 }
 return paints6.get(key)
}
function window6(){return glass5}
// Spatial material coordinates are relative to each building, including the rotated dormitories.
function joinery6(b,ground){
 const key=b.id+'_'+ground
 if(paints6.has(key))return paints6.get(key)
 const m=new T.ShaderMaterial({
  vertexColors:ground?T.NoColors:T.VertexColors,side:T.DoubleSide,
  defines:ground?{TILE6:1}:{},
  uniforms:{...finish27.U,...ambience6,fibres:{value:fibres6()},origin:{value:new T.Vector4(b.x,b.base,b.z,b.H)},sides:{value:new T.Vector4(b.w/2,b.d/2,b.c,b.s)},data6:{value:new T.Vector4(b.cH,b.mid||0,b.step||3.52,b.kind==='gym'||b.kind==='staff'?1:0)}},
  vertexShader:`
   varying vec3 P,N,A,V;
   void main(){
    P=(modelMatrix*vec4(position,1.)).xyz;V=cameraPosition-P;
    N=normalize(normalMatrix*normal)*mat3(viewMatrix);
    #ifdef TILE6
      A=vec3(.703,.7,.683);
    #else
      A=color;
    #endif
    gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
   }`,
  fragmentShader:shared6+finish27.header+`
   varying vec3 P,N,A,V;uniform vec4 origin,sides,data6;
   vec3 local6(vec3 p){return vec3(p.x*sides.z-p.z*sides.w,p.y,p.x*sides.w+p.z*sides.z);}
   void main(){
    vec3 p=local6(P-origin.xyz);p.y=mod(p.y+.04,origin.w)-.04;
    vec3 n=normalize(local6(N)),v=normalize(local6(V)),R=reflect(-v,n);
    vec2 uv=plane6(p,n);vec3 g=texture2D(fibres,uv*.86).rgb;
    float distEnd=sides.x-abs(p.x),elev=clamp(p.y/origin.w,0.,1.);
    float edge=min(p.y+.02,origin.w-p.y);
    float warm=phase;
    vec3 base=A;
    float metal=step(.246,A.g)*step(A.g,.69)*(1.-smoothstep(.015,.115,abs(A.g-A.r)));
    float strip=abs(fract(p.x/3.094+.5)-.5);
    float occl=1.-.24*exp(-abs(edge)*8.)-.13*exp(-max(.0,distEnd)*3.);
    float glaze=0.,sunBeam=0.,shine=0.;
    vec3 light=vec3(.791,.762,.727);
    float gap=max(0.,abs(p.z)-data6.x);
    float lobby=(1.-smoothstep(data6.y-.22,data6.y+.06,abs(p.x)))*smoothstep(.15,1.72,p.z);
    if(data6.w<.5){
     float cove=exp(-abs(data6.x-abs(p.z))*4.);
     float bounce=exp(-max(.0,distEnd)*.28);
     float lamp=exp(-strip*strip*11.-p.z*p.z*.46);
     float cell=fract((abs(p.x)-data6.y)/data6.z);
     float fen=band6(cell-.626,.237,.09)*step(data6.y,abs(p.x));
     float through=fen*exp(-abs(abs(p.z)-data6.x)*.714);
     float spill=band6(fract((abs(p.x)+p.z*.4)/data6.z)-.536,.178,.146);
     light=vec3(.843,.841,.826)+vec3(.14,.176,.218)*bounce+vec3(.139,.163,.172)*through;
     light+=.092*lamp*(.5+elev);
     light+=vec3(.082,.068,.04)*spill;
     light+=.072*max(0.,n.y);
     light-=.058*max(0.,-n.y);
     occl-=.23*cove*(.62+.38*elev);
     if(gap>.12&&lobby<.5){
      float depth=clamp(gap/(sides.y-data6.x),0.,1.);
      light+=vec3(.043,.061,.084)*depth;
      occl-=.21*exp(-abs(sides.y-abs(p.z))*5.);
     }
     float dx=p.x+(origin.w-p.y)*R.x/max(.05,R.y);
     float dz=p.z+(origin.w-p.y)*R.z/max(.05,R.y);
     float shine1=band6(fract(dx/3.094+.5)-.5,.129,.147)*band6(dz,.056,.76)*step(.01,R.y);
     float along=abs(n.y)>.7?1.:0.;
     shine=.236*shine1+.21*bounce*along+.15*through;
     float beamX=abs(p.x)-1.286*p.z-2.04*p.y;
     sunBeam=band6(beamX-sides.x+4.03,.89,.18)*band6(p.z,1.21,.26)*step(0.,n.y);
     light+=lobby*vec3(.094,.076,.052);
     if(lobby>.165)occl-=.17*exp(-abs(abs(p.x)-data6.y)*4.);
    }else{
     float x=sides.x-p.x;
     float frame=abs(fract((p.z+sides.y-2.33)/3.73+.5)-.5);
     float sunZ=p.z+sides.y-2.33-x*.40;
     float band=abs(fract(sunZ/3.73+.5)-.5);
     float hit=p.y+x*.507;
     float roll=band6(hit-2.22,.935,.24);
     sunBeam=roll*band6(band,.333,.062)*(.18+.82*smoothstep(.005,.035,band))*.97;
     sunBeam*=.36+.64*smoothstep(.023,.14,abs(hit-2.7));
     light=vec3(.764,.809,.84)+vec3(.161,.17,.19)*exp(-x*.15)+.096*max(0.,n.y);
     light+=.081*exp(-pow(abs(frame-.12)*3.,2.));
     float zr=p.z+R.z*x/max(R.x,.01);
     float yr=p.y+R.y*x/max(R.x,.01);
     float pane=band6(yr-2.32,1.,1.25)*band6(fract((zr+sides.y-2.33)/3.73+.5)-.5,.26,.175);
     shine=.31*pane+.108*exp(-x*.17);
     float zc=p.z+sides.y-2.9;
     float post=length(vec2(min(abs(p.x+8.),abs(p.x+1.61)),(fract(zc/4.93+.5)-.5)*4.93));
     occl-=.5*exp(-max(0.,post-.21)*2.5)*exp(-abs(p.y)*4.);
     occl-=.22*exp(-abs(x)*3.);
     metal+=.38*step(.69,A.g)*step(.68,A.r);
     if(abs(origin.w-4.16)<.01){
      vec2 lamp22=p.xz+R.xz*(origin.w-.28-p.y)/max(.01,R.y);
      float spot22=length(fract((lamp22+vec2(0.,19.175))/vec2(4.,4.93)+.5)-.5);
      shine+=.245*exp(-spot22*spot22*56.)*step(.05,R.y);
      light*=vec3(1.087,1.017,.949);
     }
    }
    vec3 color;
    #ifdef TILE6
     glaze=.78;
     if(abs(origin.w-4.16)<.01)base=vec3(.741,.687,.626);
     base=.638*glaze6(base,p.xz,g);base*=mix(.78+.22*smoothstep(.0,.009,border6(p.xz/.61)),1.,smoothstep(3.,10.,length(V)));
     base+=vec3(.005,.004,.006)*(texture2D(fibres,p.zx*.16).r-.4)*12.;
     occl-=.2*exp(-abs(abs(p.z)-data6.x)*8.)*(1.-lobby)*(1.-data6.w);
    #else
     base*=.983+.064*(g.r-.4);
     if(A.r>A.g+.08&&A.g>A.b+.023){base*=.91+(.283*g.g-.074);glaze=.38;}
     glaze+=.27*metal;
    #endif
    light=mix(light,light*vec3(.94,.864,.798)+vec3(.069,.061,.04)*elev,warm);
    float hot=max(.08,dot(n,normalize(vec3(.8,.56,-.37))));
    color=base*light*vec3(.959,.938,.912)*clamp(occl,.355,1.04);
    vec3 sunColor=mix(vec3(1.,.82,.61),vec3(1.,.421,.14),phase);
    color+=base*sunBeam*hot*sunColor*1.28*(1.-.65*phase);
    color+=shine*glaze*(.48+.452*(1.-abs(dot(n,v))))*vec3(.857,.917,1.);
    color+=.038*metal*pow(1.-abs(dot(n,v)),3.);
    float depth=length(V);
    vec3 micro27=texture2D(normal27,uv*.69).rgb;
    vec3 h27=normalize(n+.18*(micro27-.5));
    float cap27=pow(1.-abs(dot(h27,v)),3.);
    float dk27=1.-dark27;
    color=illum27(P,N,V,color);
    color*=.976+.047*micro27.b;
    color+=glaze*vec3(.122,.142,.158)*cap27*(.33+.67*dk27);
    color-=base*vec3(.087,.076,.063)*smoothstep(.58,.81,micro27.b)*exp(-7.*abs(p.y));
    color*=1.-dark27*(.23+.15*max(0.,n.y));
    color=mix(color,vec3(.804,.852,.884),smoothstep(6.,65.,depth)*.19);
    gl_FragColor=vec4(finish6(color),1.);
   }`})
 paints6.set(key,m);return m
}
async function interiors6(){
 let n=0
 for(let b of buildings5){
  if(n%2===0)await buildStep25(b.name+'内饰',83+Math.floor(n*5/buildings5.length))
  n++
  b.root.traverse(o=>{
   if(!o.isMesh)return
   if(o.material===vcol5)o.material=joinery6(b,false)
   if(o.userData.floorTile6)o.material=joinery6(b,true)
  })
 }
}



;
'use strict'
// All room coordinates are surveyed on the local corridor axis. +z is towards the entrance.
const wings5=[-1,1], buildings5=[], classes5=[], dorms5=[], sections5=[], staircases5=[]
function base5(id,name,x,z,w,d,n,base,H,angle=0,kind='school',portal=0,opening=1.08){
 let a=angle*pi/2,c=Math.round(cos(a)),s=Math.round(sin(a)),root=new T.Group()
 root.name=name;root.position.set(x,base,z);root.rotation.y=a;scene.add(root)
 let b={id,name,x,z,w,d,n,base,H,a,c,s,kind,root,portal,opening,levels:[],stairs:[],rooms:[],barriers:[],cH:kind==='dorm'?1.28:1.58,
   local:(u,v)=>[c*(u-x)-s*(v-z),s*(u-x)+c*(v-z)],
   world:(u,v)=>[x+c*u+s*v,z-s*u+c*v]}
 buildings5.push(b);return b
}
function buildingFromLayout(id){
 const a=campusLayout.buildings[id]
 return base5(id,a.name,a.x,a.z,a.w,a.d,a.n,a.base,a.H,a.angle,a.kind,a.portal,a.opening)
}
const Q5=buildingFromLayout('q')
const Z5=buildingFromLayout('z')
const M5=buildingFromLayout('m')
const F35=buildingFromLayout('f3')
const F25=buildingFromLayout('f2')
const F15=buildingFromLayout('f1')
const T5=buildingFromLayout('staff')
const A5=buildingFromLayout('gym')
const K20=buildingFromLayout('store')
function cn5(n){return n<10?'〇一二三四五六七八九'[n]:(n>=20?'二':'')+'十'+(n%10?cn5(n%10):'')}
const majors5=n=>n<=15?'物化生':'历政地'
function schedule5(b){
 const dorm=b.kind==='dorm',high=b===Z5
 const {stairs:sw,mid}=campusLayout.buildings[b.id]
 b.sw=sw;b.mid=mid
 const N=dorm?5:high?3:5,span=b.w*.5-sw-mid,step=span/N;b.step=step
 b.stairs=[-(b.w-sw)/2,(b.w-sw)/2];if(!dorm)b.stairs.push(0)
 for(let f=1;f<=b.n;f++){
  let list=[]
  // Two full-width reading rooms per wing. Allow for the reading stools and all three stacks.
  const bays=high&&f===6?2:N
  if(b===F15&&f===1){b.rooms.push(list);continue}
  for(let s of wings5)for(let face of [1,-1])for(let j=0;j<bays;j++){
   let x=s*(mid+(span/bays)*(j+.5)),grade=high?3:s<0?1:2
   const k=s<0?N-1-j:N+j
   let m={b,x,face,w:step,f,j,grade,kind:'office',num:0,sub:'',label:'',d:b.d/2-b.cH-.14}
   if(dorm){
    m.num=f*100+1+k+(face===1?0:10);m.kind='bed';m.label=String(m.num);dorms5.push(m)
   }else{
    let counts=high?[4,4,4,4,4,0]:[6,4,4,3,3,0,0],cnt=counts[f-1],before=counts.slice(0,f-1).reduce((a,v)=>a+v,0)
    let i=high?(face===1?(s<0?j:3+j):6+(s<0?j:3+j)):face===1?j:5+j
    if(high&&face===1&&s>0&&j===0)i=2
    if(high&&face===1&&s<0&&j===2)i=4
    if(high&&face===1&&s>0&&j===1)i=3
    if(i<cnt){
     m.kind='class';m.num=before+i+1;m.sub=majors5(m.num)
     m.label=cn5(grade)+'年'+cn5(m.num)+'班';classes5.push(m)
    }else{
     const sub=f<=2?['语文','英语','政治','历史','地理']:['数学','物理','化学','生物']
     m.label=j===0&&face<0?'主任办公室':sub[(j+f+(s>0?2:0)+(face>0?2:0))%sub.length]+'办公室'
     if(f===6){m.label=j===0?'会议室':j%2?'教师办公室':'备课室';m.kind=j===0?'meeting':'office'}
     if(high&&f===6){m.w=span/bays;m.kind='library';m.label=face>0?'图书馆':'阅览室'}
    }
   }
   m.u=-m.w/2+(dorm?m.w/2:.94);m.door=dorm?.89:1.075
   list.push(m)
  }
  b.rooms.push(list)
 }
}
for(let b of buildings5)if(['school','dorm'].includes(b.kind))schedule5(b)
// A single schedule drives signs, collision, lighting, wayfinding and save keys.
for(let f=0;f<5;f++)for(const s of wings5){
 const half=Z5.rooms[f].filter(m=>m.x*s>0)
 const classrooms=half.filter(m=>m.kind==='class')
 const offices=half.filter(m=>m.kind!=='class').sort((a,b)=>a.face-b.face||a.j-b.j)
 if(classrooms.length!==2||offices.length!==4)throw Error('致远楼房间表')
 for(let bay of [classrooms,offices])for(const [j,m] of bay.entries()){
  const w=(Z5.w*.5-Z5.sw-Z5.mid)/bay.length
  m.studyID19=[m.b.id,m.f,m.face>0?'s':'n',m.x<0?'l':'r',m.j].join('.');m.w=w;m.x=s*(Z5.mid+w*(j+.5))
  m.face=bay===classrooms?1:-1;m.u=-w/2+.94
 }
}
const deskBank20=m=>Math.max(1.329,m.w*.265)
// One layout for furniture, books, seating, steering and collision.
const deskFront212=1.754,deskPair212=1.866
const deskAcross212=col=>(Math.floor(col/2)-1)*deskPair212+(col%2?.302:-.302)
const rowGap20=w=>(w-deskFront212-1.292)/6
const threshold19=m=>m.front19||m.b.cH
const inRoom19=(m,x,z)=>Math.abs(x-m.x)<m.w*.5&&m.face*z>=threshold19(m)-.05&&m.face*z<threshold19(m)+m.d+.208
const rooms19=[],pass19=Q5.mid+3.5*Q5.step
const wingLeft19=32.4-Q5.step*1.5,wingRight19=32.4+Q5.step*1.5
const oldIds19=classes5.filter(m=>m.grade===2).sort((a,b)=>a.num-b.num).map(m=>[m.b.id,m.f,m.face>0?'s':'n',m.x<0?'l':'r',m.j].join('.'))
const staff19=['教导主任室','学生发展处','教务主任处','政教处','年级办公室','教师办公室','教研室']
function assign19(){
 let n=0
 function study(m){
  m.studyID19=oldIds19[n];m.kind='class';m.grade=2;m.num=++n
  m.label='二年'+cn5(n)+'班';m.sub=majors5(n)
 }
 for(let [i,list] of Q5.rooms.entries()){
  const main=list.filter(m=>m.grade===2&&m.kind==='class').sort((a,b)=>a.num-b.num)
  for(const [k,m] of main.entries()){
   if(k<[4,3,2,2,2,0,0][i])study(m)
   else Object.assign(m,{kind:'office',label:['语文组','英语组','数学组','理综组','文综组'][i]+'办公室',num:0,sub:'',service19:true})
  }
  list.splice(list.findIndex(m=>m.face<0&&m.x>0&&m.j===3),1)
  for(let k=0;k<3;k++){
   const w=Q5.step
   let m={b:Q5,x:32.4+(k-1)*w,face:-1,w,f:i+1,j:10+k,grade:2,kind:k?'office':'water',num:0,sub:'',label:k?staff19[i]:'水房',d:6.28,u:-w/2+.94,door:1.075,front19:13.58,service19:k===2}
   if(k===1)study(m)
   list.push(m);rooms19.push(m)
  }
 }
 // Preserve the old study key of class 20. The annex no longer has a playable seventh floor.
 const sixth=Q5.rooms[5]
 study(sixth.find(m=>m.face>0&&m.x>0&&m.j===1))
 Object.assign(sixth.find(m=>m.face<0&&m.x<0&&m.j===2),{label:'教研室',service19:true})
 for(let [i,list] of Z5.rooms.entries()){
  if(i===5)continue
  let m=list.find(m=>m.face<0&&m.x>0&&m.j===0)
  if(m){m.label=[...staff19.slice(0,4),'高三年级组','教师办公室'][i];m.kind='office';m.service19=true}
 }
 classes5.splice(0,classes5.length,...[Q5,Z5].flatMap(b=>b.rooms.flat().filter(m=>m.kind==='class')).sort((a,b)=>a.grade-b.grade||a.num-b.num))
 if(n!==20||classes5.length!==60)throw Error('班序错误')
}
assign19()
// Shared study rooms use the same baked shell, desk and door as regular classes.
// Keep the class register stable for old saves and classroom assignments.
const study23=[]
for(const b of [Q5,Z5]){
 b.center23=[]
 for(let f=3;f<=(b===Q5?6:5);f++){
  const w=b.step
  const m={b,x:0,face:1,w,f,j:23,grade:b===Z5?3:f<5?1:2,kind:'class',
   num:20+f,sub:'自习',label:'自习教室',studyID19:b.id+'.study.'+f,
   d:b.d/2-b.cH-.14,u:-w/2+.94,door:1.075}
  b.rooms[f-1].push(m);study23.push(m);b.center23[f-1]=m
 }
}
const classrooms23=classes5.concat(study23)
// A two-leaf landing and an independent travelling cabin. Bay axes face the corridor.
const lift20={x:5.25,z:Q5.z-Q5.cH,land:[],screens:[],buttons:[],floor:1,stop:1,pos:1,open:0,phase:'idle',lock:false}
for(const list of Q5.rooms){
 const bay=j=>list.find(m=>!m.front19&&m.x>0&&m.face<0&&m.j===j)
 const m=bay(0),q=bay(1)
 if(!m||m.kind==='class')throw Error('启凤楼客梯与班级位置冲突')
 if(m.service19){
  if(q?.kind!=='office'||q.service19)throw Error('启凤楼办公室位置冲突')
  q.label=m.label;q.service19=true
 }
 Object.assign(m,{label:'候梯阅览区',kind:'lift',service19:false})
}
function brushed20(shade='steel'){
 return tex5('拉丝'+shade,512,512,(a,W,H)=>{
  const tint=shade==='gold'?['#735941','#b5a387','#8e7356','#d6c1a6','#8c7050']:
   shade==='dark'?['#263334','#535e61','#374244','#858784','#3d4544']:
   ['#82898b','#c8cdcb','#969b9a','#c5c9c5','#878c8c']
  const gr=a.createLinearGradient(0,0,W,H*.28),R=seeded4(448)
  for(let i=0;i<5;i++)gr.addColorStop(i/4,tint[i])
  a.fillStyle=gr;a.fillRect(0,0,W,H)
  for(let i=0;i<W;i++){a.fillStyle=i%2?'rgba(255,255,246,'+R()*.105+')':'rgba(0,12,17,'+R()*.081+')';a.fillRect(i,0,1,H)}
  grain5(a,W,H,R,5)
 })
}
function liftSign20(g,x,y,z,w,h,angle=0){
 const obj=face5(g,x,y,z,w,h,levelPlate20(1,''),angle)
 lift20.screens.push(obj);obj.name='客梯 · 运行方向与层数';return obj
}
function levelPlate20(n,direction){
 return tex5('层显'+n+direction,256,128,(a,W,H)=>{
  a.fillStyle='#121c20';a.fillRect(0,0,W,H)
  a.shadowColor='#ffa83c';a.shadowBlur=8
  const col='#ffd783'
  ink5(a,direction||'—',64,64,53,col,86);ink5(a,''+n,156,64,94,col,76,'monospace',600)
  a.shadowBlur=0;ink5(a,'F',217,80,35,'#f2af64')
  a.fillStyle='#14181944';for(let i=0;i<H;i+=4)a.fillRect(0,i,W,1)
 })
}
function directorySkin20(){
 return tex5('楼层导视 · 启凤',512,1024,(a,w,h)=>{
  a.fillStyle='#ede9de';a.fillRect(0,0,w,h);a.fillStyle='#204f53';a.fillRect(0,0,w,152)
  ink5(a,'启 凤 楼',246,66,56,'#fff',389,'serif',600)
  ink5(a,'Q I F E N G    /    0 1 – 0 7',254,119,21,'#d6c892')
  for(const [i,row] of ['暂不开放','会议室　教研室　西窗','教学区　年级办公室','教学区　政教处','教学区　教务主任处','教学区　学生发展处','大厅　印刷室　教导主任室'].entries()){
   const y=210+i*110
   a.fillStyle='#b6b8ad';a.fillRect(27,y+55,457,2)
   ink5(a,(7-i)+'F',75,y,47,'#875b3c',83,'serif',700)
   ink5(a,row,300,y,30,'#21434c',350)
  }
  ink5(a,'东翼每层均有水房    ·    洗手间在走廊两端',256,969,24,'#65706e',473)
 })
}
function landingWall20(o,m){
 const {b,d,w,u}=m,H=b.H-.12,W=w/2,k=m.x-lift20.x
 const col=0xe4e1d9,trim=0x707676
 // Do not run a slab, moulding or painted wall through the lift well.
 for(const [x,z,A,B] of [[(-W+.65)/2,d/2,W+.65,d],[.65+(W-.65)/2,(2.73+d)/2,W-.65,d-2.73]]){
  box(x,H+.045,z,A,.145,B,col);box(x,-.052,z,A,.104,B,0x595d5d)
 }
 for(const s of wings5){
  box(s*(W-.046),H/2,d/2,.091,H,d,col)
  box(s*(W-.102),.492,d*.5,.041,.984,d,0xb1a89b)
  box(s*(W-.13),.087,d*.5,.055,.174,d,trim)
  box(s*(W-.13),1.012,d*.5,.033,.042,d,trim)
 }
 for(let i=-2;i<=2;i++)box(i*(w-.94)*.25,1.78,d-.058,.057,1.878,.096,0xd1d7d4)
 box(0,2.21,d-.06,w-.91,.041,.091,col)
 face5(o,0,1.832,d-.013,w-1,1.882,window5(),pi)
 box(0,.873,d-.038,w-.66,.067,.32,0xc8bdaa)
 box(.623,H/2,1.385,.122,H,2.77,0xd7d1c5)
 box(2.076,H/2,2.75,2.96,H,.12,0xd7d1c5)
 const R=u+m.door/2,L=u-m.door/2
 for(let [a,b] of [[-W,L],[R,k-.677],[k+.677,W]]){
  box((a+b)/2,H*.5,0,b-a,H,.141,col)
  box((a+b)*.5,.56,-.078,b-a,1.12,.023,0xada899)
  for(let y of [.083,1.12])box((a+b)/2,y,-.09,b-a,y<1?.166:.03,.041,0x535656)
 }
 box(u,(H+2.12)/2,0,m.door,H-2.12,.142,col)
 for(let x of [L,R])box(x,1.066,0,.092,2.132,.213,walnut5)
 box(u,2.142,0,m.door+.092,.096,.208,walnut5)
 box(k,(H+2.254)/2,0,1.355,H-2.254,.13,col)
 for(let s of wings5){
  let x=k+s*.822
  box(x,1.161,-.083,.292,2.31,.16,0x87847c)
  face5(o,x,1.165,-.166,.283,2.308,brushed20('dark'),pi)
  box(k+s*.69,1.136,-.062,.046,2.258,.228,0xabafb0)
  box(k+s*.953,1.162,-.171,.014,2.318,.013,0xcab487)
 }
 box(k,2.385,-.093,1.938,.286,.126,0x474c4d)
 face5(o,k,2.386,-.161,1.944,.284,brushed20('dark'),pi)
 box(k,2.247,-.052,1.393,.035,.22,0xd7d3c7)
 box(k,.012,-.012,1.393,.021,.38,0xb8b9ad)
 for(let a of [-.11,-.066,.026,.098,.135])box(k,.024,a,1.394,.007,.01,0x4b514e)
 const right=k-1.144
 box(right,1.178,-.115,.208,.518,.051,0x828884)
 face5(o,right,1.178,-.142,.204,.522,brushed20(),pi)
 for(let y of [1.092,1.235]){
  box(right,y,-.159,.118,.122,.032,0x152529)
  const sign=y>1.18?1:-1
  for(const s of wings5)rod5(right+s*.032,y-.013*sign,-.178,right,y+.015*sign,-.178,.007,0xffcc79,6)
 }
 text5(o,'客 梯',right,1.369,-.168,.161,.067,'#152931',null,pi)
 box(-.275,1.504,-.138,.781,1.285,.059,0x6f6857)
 face5(o,-.275,1.502,-.174,.723,1.232,directorySkin20(),pi)
}
function readingLanding20(g,m){
 // A shared book bench in the unused part of the landing.
 paving5(g,-1.467,.011,3.143,4.21,6.284,'room')
 paving5(g,2.101,.011,4.544,2.975,3.474,'room')
 ceiling5(g,-1.48,2.52,1.45,m.b.H-.244);ceiling5(g,1.75,4.37,1.38,m.b.H-.244)
 for(let s of wings5){
  let x=s*3.133
  const z=s<0?3.472:4.48,len=s<0?3.426:2.36
  for(let d of [-1,1]){
   box(x-d*.21,.217,z,.051,.431,len,0x2c4044)
   box(x,.421,z+d*(len/2-.081),.686,.077,.067,0x2c4044)
  }
  for(let j=0;j<7;j++){
   box(x+.077*(j-3),.459,z,.073,.06,len,j%2?0x98633b:0xae7645)
   box(x+.26*s,.538+.076*j,z,.056,.068,len,0x98673d)
  }
  contact19(g,x,z,.828,len+.2)
 }
 box(-.873,.722,5.056,1.907,.094,1.108,0x9e744b)
 for(const x of [-1.69,-.071])for(let v of [4.62,5.499])box(x,.337,v,.078,.674,.078,0x4f5c5c)
 for(let j=0;j<7;j++)box(-1.515+j*.208,.803+j%3*.009,4.878+j%4*.079,.196,.056+j%3*.018,.273,[0xd8bd86,0x4b8681,0x637499][j%3])
 text5(g,'候梯阅览区  ·  请轻声细语',2.02,1.772,2.823,2.27,.337,'#fffbdd','#275b5c')
}
function landingDoors20(parent,z,gap,inside){
 const doors=[]
 for(const s of wings5){
  const q=group5(parent,s*.335,0,z),front=-.033
  q.name=inside?'轿厢 · 滑动门':'层门 · 联动门'
  batch5(q,()=>{
   box(0,1.145,0,.665,2.252,.059,0x626c6e)
   face5(q,0,1.145,front,.657,2.242,brushed20(),pi)
   for(let i of [-1,1])box(i*.323,1.142,front-.002,.009,2.244,.006,0xb2b4ad)
   if(!inside)for(let y of [.535,.576])box(0,y,-.04,.66,.012,.012,0xa0906c)
  })
  doors.push(q)
 }
 return doors
}
function attachLanding20(m,g){
 const X=m.x-lift20.x
 const node=group5(g,X,0,0)
 lift20.land.push(landingDoors20(node,.014,.664,false))
 liftSign20(node,0,2.386,-.17,.454,.206,pi)
 text5(node,m.f+' F',1.18,1.747,-.111,.309,.148,'#31454d',null,pi)
 if(m.f===1)cabin20()
}
function cabin20(){
 const L=lift20,g=group5(Q5.root,L.x,0,-Q5.cH)
 L.car=g;g.name='启凤楼 · 客梯轿厢'
 batch5(g,()=>{
  box(0,-.061,-1.292,2.52,.134,2.574,0x85867e)
  box(0,2.594,-1.311,2.558,.117,2.51,0xa6a7a0)
  box(0,1.278,-2.536,2.55,2.57,.117,0x787d7b)
  for(let s of wings5){
   box(1.242*s,1.26,-1.293,.118,2.518,2.49,0x878985)
   for(let j=0;j<3;j++)face5(g,1.178*s,1.273,-.574-.756*j,.748,2.487,brushed20(),-s*pi/2)
   face5(g,.587*s,1.272,-2.472,1.167,2.481,brushed20())
   box(.938*s,1.15,-.127,.551,2.28,.144,0x767b7a)
   face5(g,.938*s,1.17,-.204,.545,2.328,brushed20(),pi)
   for(let x of [.72,1.174])box(x*s,1.162,-.216,.016,2.323,.021,0xbba780)
   box(1.161*s,.137,-1.312,.051,.213,2.397,0x444b48)
   box(1.13*s,1.01,-1.438,.049,.062,1.841,0x535955)
   for(let z of [-.608,-2.268])box(1.157*s,1.014,z,.089,.041,.043,0x373f3e)
   face5(g,.48*s,2.518,-1.287,.416,1.92,daylight5,0,pi*.5)
  }
  box(0,2.394,-.125,2.42,.292,.144,0x727675)
  face5(g,0,2.394,-.204,2.41,.282,brushed20('dark'),pi)
  box(0,.982,-2.401,2.21,.061,.06,0x535955)
  box(0,1.752,-2.458,1.207,.647,.03,0x735c47)
  text5(g,'启 凤 楼',0,1.814,-2.435,1.157,.483,'#f5eacf','#245455')
  text5(g,'凤城市第一中学',0,1.57,-2.434,1.157,.178,'#decc9d','#245455')
  face5(g,.934,1.456,-.22,.346,.815,directorySkin20(),pi)
  box(-.929,1.307,-.218,.359,1.065,.032,0x303938)
  text5(g,'选 层',-.929,1.707,-.238,.277,.093,'#d6cec2',null,pi)
  for(let i=0;i<Q5.n;i++){
   const x=-.852-.147*(i%2),y=1.042+.151*Math.floor(i/2)
   box(x,y,-.252,.121,.125,.035,0x7b8381)
   L.buttons.push(face5(g,x,y,-.272,.099,.103,tex5('楼键'+i,128,128,(a,w,h)=>{
    a.fillStyle='#222e33';a.fillRect(0,0,w,h);ink5(a,String(i+1),64,64,88,'#fff6d2')
   }),pi))
  }
  text5(g,'开门',-.928,.902,-.249,.168,.081,'#fdfbdf','#337370',pi)
  box(0,.011,-1.297,2.053,.009,1.956,0xc0b9a9)
  for(let s of wings5){
   box(1.034*s,.016,-1.298,.024,.009,1.984,0x3b4747)
   box(0,.016,-1.298+.978*s,2.076,.009,.024,0x3b4747)
  }
 })
 L.cab=landingDoors20(g,-.119,.661,true)
 liftSign20(g,0,2.385,-.211,.446,.212,pi)
}
function sillHeight20(u,v){
 const L=lift20,r=-v-Q5.cH,dx=Math.abs(u-L.x)
 const h=Q5.base+(L.pos-1)*Q5.H
 if(Math.abs((feet4?.floor??Q5.base)-h)>.32||r>2.236||dx> .911||r<.423&&dx>L.open*.665-.204)return Infinity
 if(!L.lock&&L.phase==='travel')return Infinity
 return h
}


function tile19(o,x,z,w,angle){
 const tex=tex5('dados19'+Math.round(w*10),1024,256,(g,W,H)=>{
  const n=Math.round(w/.602)
  g.fillStyle='#867d73';g.fillRect(0,0,W,H)
  for(let j=0;j<4;j++)for(let i=0;i<n;i++){
   const a=g.createLinearGradient(0,j*64,0,j*64+64)
   a.addColorStop(0,'#b3ada4');a.addColorStop(1,'#a49e93')
   g.fillStyle=a;g.fillRect(i*W/n+1,j*64+1,W/n-2,62)
   g.fillStyle='#fff3';g.fillRect(i*W/n+2,j*64+1,W/n-4,1)
  }
  grain5(g,W,H,seeded4(672),5)
 })
 face5(o,x,.634,z,w,.928,tex,angle)
}
function wing19(o,f){
 const H=Q5.H,x=pass19,w=Q5.step
 for(const [cx,z,W,D] of [[x,-4.79,w,6.42],[32.4,-10.79,3*w,5.58]]){
  box(cx,-.067,z,W,.134,D,0x999491)
  paving5(o,cx,.012,z,W,D,'foyer')
  box(cx,H-.071,z,W,.142,D,0xe9e7e2)
 }
 const wall19=(x,z,w,d)=>{
  box(x,H*.5,z,w,H,d,pottery5)
  box(x,.552,z,w+.021,1.104,d+.021,0xb3aca0)
  box(x,1.112,z,w+.03,.048,d+.03,0x4c4c49)
  box(x,.086,z,w+.04,.172,d+.04,0x514e4b)
 }
 const a=wingLeft19,c=wingRight19
 for(const s of wings5){
  wall19(x+s*1.52,-4.79,.123,6.42)
  tile19(o,x+s*1.442,-4.79,6.42,-s*pi/2)
  const A=s>0?x+1.52:a,B=s>0?c:x-1.52
  wall19((A+B)/2,-7.944,B-A,.147)
  tile19(o,(A+B)/2,-8.033,B-A,pi)
  const X=s<0?a:c
  box(X,.461,-10.79,.141,.922,5.58,0xbeb7af)
  box(X,H-.268,-10.79,.141,.536,5.58,pottery5)
  face5(o,X,1.847,-10.79,5.58,1.851,window5(),-s*pi/2)
  for(let k=-2;k<=2;k++)box(X,1.851,-10.79+1.354*k,.17,1.862,.065,0xd2d4d1)
  box(X,2.332,-10.79,.176,.062,5.58,0xd2d4d1)
  for(const z of [-3.64,-6.81]){
   const A=x+s*1.43
   box(A,1.817,z,.079,1.145,1.857,0x78624e)
   text5(o,z<-5?'知行合一':'慎思明辨',A-s*.052,1.817,z,1.803,1.063,'#3f4336','#eee6d1',-s*pi*.5)
  }
 }
 for(let j=-3;j<=3;j++)ceiling5(o,32.4+j*3.06,-10.73,1.58,H-.197)
 for(let z of [-3.01,-6.27])ceiling5(o,x,z,1.43,H-.197)
 box(x,H-.41,-1.649,3.08,.82,.181,0xddd9ce)
 const cls=rooms19.find(m=>m.f===f&&m.kind==='class')
 text5(o,'东翼   ·   水房    '+cls.label+'    '+staff19[f-1]+'    ↑',x,H-.61,-1.527,2.853,.365,'#f5eedb','#23505a')
 text5(o,'主楼    ↑',x,H-.54,-1.754,1.452,.335,'#fff','#23505a',pi)
 box(x,H-.432,-8,3.02,.513,.163,0x29555a)
 text5(o,'←   水房      |      教室   ·   办公室   →',x,H-.433,-7.909,2.946,.459,'#fff','#225457')
}
function washroom19(g,m){
 const steel=0xadb9ba,trim=0x546065,ivory=0xe8eeea
 for(let k=0;k<22;k++)for(let s of wings5)box(s*(m.w*.5-.129),.831,.16+k*.284,.039,1.632,.279,[0xacc1bc,0xb3c6c1,0xb8ccc6][k%3])
 for(let x of [-1.42,1.42]){
  contact19(g,x,5.624,2.396,1.207);contact19(g,Math.sign(x)*2.931,2.951,1.328,4.194)
  box(x,.561,5.612,1.932,1.1,.72,steel)
  box(x,1.795,5.773,1.935,.451,.395,trim)
  box(x,1.412,5.927,1.924,.359,.101,0x899592)
  for(let s of wings5){
   box(x+s*.924,1.334,5.758,.066,.484,.437,steel)
   box(x+s*.429,1.825,5.565,.104,.129,.063,0xb23b2b)
   rod5(x+s*.43,1.583,5.749,x+s*.43,1.583,5.461,.029,0x777f81)
   cyl(x+s*.43,1.525,5.461,.031,.028,.163,0x687878,14)
   for(let k=0;k<4;k++)box(x+s*.43,.18+k*.03,5.245,.581,.013,.04,trim)
  }
  for(let k=0;k<23;k++)box(x+(k-11)*.078,1.114,5.598,.039,.012,.456,0x5e6768)
  text5(g,'热水    98°C',x,1.787,5.562,.596,.164,'#ffd8ad','#203033',pi)
  cyl(x-.733,1.206,5.652,.064,.063,.168,0xc9e0dd,16)
 }
 for(let s of wings5){
  const x=s*3.002
  box(x,.419,2.956,.753,.82,3.413,0x6e8582)
  box(x,.869,2.956,.875,.095,3.419,ivory)
  box(x+s*.367,1.61,2.956,.065,1.129,3.372,trim)
  box(x+s*.327,1.61,2.956,.035,1.064,3.308,0x94b4b8)
  for(let z of [1.84,2.951,4.062]){
   cyl(x,.928,z,.365,.286,.042,ivory,32)
   cyl(x,.951,z,.272,.257,.008,0x9fb5b6,32)
   cyl(x,.958,z,.037,.037,.013,trim,12)
   rod5(x+s*.291,.91,z,x+s*.291,1.222,z,.027,trim)
   rod5(x+s*.291,1.221,z,x-s*.163,1.221,z,.028,steel)
   cyl(x-s*.163,1.198,z,.029,.025,.077,trim,12)
   box(x+s*.301,1.221,z+.053,.037,.045,.166,steel)
  }
 }
 box(0,.089,2.328,.298,.011,.274,trim)
 for(let i=-4;i<=4;i++)box(i*.029,.097,2.328,.013,.01,.247,steel)
 text5(g,'请节约用水    ·    小心烫伤',0,2.461,6.045,2.146,.337,'#fff','#23595a',pi)
}


const printRoom19=Q5.rooms[0].find(m=>m.x<0&&m.face<0&&m.j===1)
Object.assign(printRoom19,{label:'印刷室',kind:'press',service19:true})
const phrases19=['博学而笃志，切问而近思','书山有路勤为径','千里之行，始于足下','学而不思则罔，思而不学则殆','读万卷书，行万里路','静心求知，踏实前行','天道酬勤，日积月累','越拼搏越精彩，越努力越幸运']
function decor19(m,o){
 const x=m.u,w=m.w/2,l=x-m.door/2,r=x+m.door/2
 const tile=tex5('porcelain'+m.b.id,1024,256,(a,W,H)=>{
  const N=Math.round((w-r)/.62),rnd=seeded4(44)
  a.fillStyle='#7e776f';a.fillRect(0,0,W,H)
  for(let j=0;j<4;j++)for(let i=0;i<N;i++){
   const X=i*W/N,y=j*64,t=169+Math.round(rnd()*6)
   let g=a.createLinearGradient(0,y,0,y+64)
   g.addColorStop(0,'rgb('+(t+8)+','+(t+4)+','+(t-7)+')');g.addColorStop(1,'rgb('+t+','+(t-4)+','+(t-14)+')')
   a.fillStyle=g;a.fillRect(X+1.2,y+1,W/N-2.3,62)
   a.fillStyle='#ffffff4a';a.fillRect(X+2,y+1,W/N-3,1.5)
  }
  grain5(a,W,H,rnd,5)
 })
 for(let [a,b] of [[-w,l-.05],[r+.05,w]]){
  if(b<=a)continue
  face5(o,(a+b)*.5,.647,-.078,b-a,1.006,tile,pi)
  box((a+b)*.5,1.157,-.09,b-a,.044,.057,0x635f56)
  box((a+b)*.5,.072,-.093,b-a,.14,.057,0x504f4e)
 }
 if(m.b.kind==='school'){
  let A=r+(m.kind==='class'?2.046:1.163),B=w-.388
  const t=phrases19[(m.f+m.j+(m.face>0?3:0)+(m.x<0?2:0))%phrases19.length]
  const L=Math.min(B-A-.143,t.length*.255+.45)
  if(m.kind==="class"&&(m.num+m.grade)%3){major211(o,(A+B)/2,m.num+m.grade*2);return}
  box((A+B)/2,1.542,-.092,L+.053,.387,.038,0x937e59)
  text5(o,t,(A+B)*.5,1.541,-.115,L,.349,'#883323','#f7efd9',pi)
 }
}
function contact19(g,x,z,w,d){
 const mat=tex5('contact19',128,128,(a,W,H)=>{
  for(let k=0;k<16;k++){
   a.fillStyle='rgba(33,24,18,.026)'
   a.fillRect(1+k*1.52,1+k*1.52,126-k*3.04,126-k*3.04)
  }
 },true)
 mat.alphaTest=.002;mat.depthWrite=false
 face5(g,x,.017,z,w,d,mat,0,-pi/2)
}
// Shared canvases. The tiny printing, wood grain and fabric weave are local to each desk.
function cubicleSkin20(){
 return tex5('cubicle20',512,256,(c,W,H)=>{
  const r=seeded4(128),g=c.createLinearGradient(0,0,11,H)
  g.addColorStop(0,'#34688b');g.addColorStop(.09,'#4489b1');g.addColorStop(.78,'#366890');g.addColorStop(1,'#214361')
  c.fillStyle=g;c.fillRect(0,0,W,H)
  for(let i=0;i<W;i+=3){c.fillStyle='rgba(2,25,50,.1)';c.fillRect(i,0,1,H)}
  for(let y=0;y<H;y+=3){c.fillStyle='rgba(255,255,238,.073)';c.fillRect(0,y,W,.77)}
  for(let j of [0,1]){
   const a=c.createLinearGradient(W*j,0,W*j+(j?-1:1)*117,0)
   a.addColorStop(0,'#102a4b7f');a.addColorStop(1,'#37557500')
   c.fillStyle=a;c.fillRect(0,0,W,H)
  }
  grain5(c,W,H,r,19)
 })
}
function deskVeneer20(j){
 return tex5('deskOak20.'+j,512,512,(c,W,H)=>{
  const r=seeded4(26+j)
  c.fillStyle=['#e7dbbf','#efdfbd','#d9ccad'][j];c.fillRect(0,0,W,H)
  for(let k=0;k<183;k++){
   c.fillStyle='rgba(146,85,26,'+(.042+.021*r())+')'
   c.fillRect(-263+r()*W,r()*H,203+r()*W,.44+1.7*r())
  }
  for(const [x,y,a,b] of [[256,189,115,59],[246,401,164,51],[70,116,126,113],[420,146,121,115],[413,417,62,63],[92,390,61,76],[293,19,646,56],[28,129,63,582],[506,129,63,582]]){
   c.save();c.translate(x,y);c.scale(a,b)
   const gr=c.createRadialGradient(0,0,.317,0,0,1)
   gr.addColorStop(0,'#321c116e');gr.addColorStop(1,'#271b1200')
   c.fillStyle=gr;c.fillRect(-1,-1,2,2);c.restore()
  }
  grain5(c,W,H,r,7)
 })
}
function memoSlip20(j){
 return tex5('officeSlip20.'+j,256,256,(c,W,H)=>{
  c.fillStyle=['#fffced','#d5edf2','#ffefba','#fbe9e3','#e6efda','#fff4e5'][j];c.fillRect(0,0,W,H)
  const tint=['#325364','#0f6676','#86582a','#884536','#37583c','#704944'][j]
  ink5(c,['早读安排','教研记录','待办清单','午间值班','校本课程','本周作业'][j],125,43,28,tint,211,'serif',700)
  c.fillStyle=tint;c.fillRect(24,64,208,2)
  let list=[['周一　　语文','周二　　英语','周三　　语文','周四　　英语'],['备课　14:00','听课　高二','讨论　课后','板书　修改'],['整理作业','装订讲义','归还图书','浇花'],['午休前开窗','检查电源','擦黑板','锁好门窗'],['操场的弧线','荷塘观察','古诗小组','晚霞摄影'],['课文摘录','大题订正','周记一篇','下周交']][j]
  for(let k=0;k<4;k++){
   c.fillStyle=tint;c.font='500 20px "Kaiti SC",serif';c.textAlign='left';c.fillText(list[k],32,94+k*38,188)
   c.fillStyle='#10375029';c.fillRect(28,109+k*38,198,2)
  }
 },false)
}
function officeKeys20(){
 return tex5('officeKeys20',512,256,(a,w,h)=>{
  a.fillStyle='#1d232c';a.fillRect(0,0,w,h)
  ;['~1234567890-+',' QWERTYUIOP[]',' ASDFGHJKL：↵',' ZXCVBNM，。/▲','⌘ ○       ◀▼▶'].forEach((line,i)=>{
   for(let j=0;j<13;j++){
    let x=j*39+5,y=48*i+8,k=line[j]||''
    if(i===4&&j>=4&&j<=8)continue
    a.fillStyle='#3d444c';a.fillRect(x,y,i===4&&j===3?228:34,41)
    a.fillStyle='#515866';a.fillRect(x,y,i===4&&j===3?228:34,2)
    ink5(a,k,x+16,y+19,16,'#fffcea',29)
   }
  })
 })
}
function pcSkin19(on){
 return tex5('desktop20.'+on,768,480,(a,w,h)=>{
  let gr=a.createLinearGradient(186,0,531,480)
  gr.addColorStop(0,on?'#275473':'#121924');gr.addColorStop(1,on?'#6eaba5':'#29303b')
  a.fillStyle=gr;a.fillRect(0,0,w,h)
  if(!on){ink5(a,'按下电源',384,238,26,'#5f707e');return}
  let R=seeded4(170)
  for(let i=0;i<3;i++){
   a.fillStyle=['#bed7ce47','#2d748d82','#19466567'][i];a.beginPath();a.moveTo(0,h)
   for(let j=0;j<121;j++)a.lineTo(w*j/120,218+i*55+48*sin(j/(19-i*5)+i*2.714)+7*R())
   a.lineTo(w,h);a.fill()
  }
  a.fillStyle='#f5eee0';a.beginPath();a.arc(627,97,35,0,tau);a.fill()
  ink5(a,'凤城一中',137,62,42,'#fffbee',202,'"Songti SC",serif',700)
  ink5(a,'教 师 工 作 台',128,115,21,'#d9edea',203)
  for(let [j,v] of ['课本','组卷','课表','班级','笔记','批改'].entries()){
   const X=88+j*118
   a.fillStyle='#112c394f';a.fillRect(X-45,275,96,121)
   a.fillStyle='#e9efe9';a.fillRect(X-46,271,92,119)
   a.fillStyle=['#c99557','#238981','#e79768','#5d82a2','#a890b1','#c45147'][j]
   a.fillRect(X-19,287,38,43)
   a.fillStyle='#ffffffbc';a.fillRect(X-10,297,22,6);a.fillRect(X-10,308,15,4)
   ink5(a,v,X,359,25,'#153348',72)
  }
  a.fillStyle='#153043';a.fillRect(0,430,w,50)
  ink5(a,'教学服务     /     校内工作站',184,453,23,'#e4e8de',331)
  ink5(a,'●　本机自习',660,453,19,'#abcfc9',141)
 })
}
function officeCover20(hue){
 return tex5('planner20'+hue,256,384,(a,W,H)=>{
  const c=['#81443c','#345e6e','#49645c'][hue]
  a.fillStyle=c;a.fillRect(0,0,W,H);a.fillStyle='#37232445';a.fillRect(0,0,12,H)
  a.strokeStyle='#ecd6a5';a.lineWidth=1.5;a.strokeRect(27,21,W-47,H-43)
  ink5(a,['教　案','听课笔记','工作手册'][hue],131,119,35,'#f2dfb6',174,'serif',800)
  ink5(a,'凤城一中',133,319,15,'#f0dfb7',157)
 })
}
// Fixed desk parts share one room mesh per building. Dynamic parts attach only to the active room.
function pad20(x,y,z,w,h,d,color,fillet=.024,rot=0,rx=0,rz=0){
 const key='soft'+[w,h,d,fillet]
 if(!cache[key]){
  const shape=new T.BoxBufferGeometry(w,h,d,4,4,4),v=shape.attributes.position,n=shape.attributes.normal
  const r=Math.min(w/2,h/2,d/2,fillet),p=vec(),o=vec()
  for(let i=0;i<v.count;i++){
   p.fromBufferAttribute(v,i)
   const edge=(x,width)=>clamp(x,-width/2+r,width/2-r)
   o.set(edge(p.x,w),edge(p.y,h),edge(p.z,d))
   let delta=p.sub(o).normalize();n.setXYZ(i,delta.x,delta.y,delta.z)
   o.addScaledVector(delta,r);v.setXYZ(i,o.x,o.y,o.z)
  }
  cache[key]=shape
 }
 add(cache[key],x,y,z,1,1,1,color,rot,rx,rz)
}
function staffPlant20(x,y,z,size,j=0){
 const R=seeded4(431+j)
 const sage=[0x3c7656,0x447f4e,0x76a655,0x699960,0x5e8f50]
 cyl(x,y+size*.574,z,.702*size,.533*size,1.134*size,[0x95a99b,0xc2a681,0xe6dfca][j%3],16)
 cyl(x,y+1.1*size,z,.764*size,.743*size,.128*size,0xf1ecdc,16)
 cyl(x,y+1.171*size,z,.664*size,.664*size,.029*size,0x514336,16)
 for(let k=0;k<13;k++){
  const t=k*2.4,l=size*(.45+R()*.726),a=size*(1.627+R()*1.057)
  const X=x+cos(t)*l,Y=y+a,Z=z+sin(t)*l
  rod5(x,y+size*1.1,z,X,Y,Z,size*.026,sage[k%5],5)
  add(balls[1],X,Y,Z,size*.214,size*.071,size*(.41+R()*.334),sage[(j+k)%5],pi/2-t,-.062+R()*.597)
 }
}
function deskRow20(j){return 1.918+1.59*j}
function chair20(g,x,z,s){
 const X=x-s*.842,seat=0x24364b,trim=0x394d60
 const b=X-s*.244
 pad20(X,.457,z,.514,.116,.501,seat,.053)
 pad20(X,.502,z,.457,.051,.45,trim,.025)
 pad20(b,.838,z,.088,.571,.478,seat,.042,0,0,s*.107)
 pad20(b+s*.035,.886,z,.057,.434,.426,trim,.027,0,0,s*.107)
 for(let i of wings5){
  rod5(X-.124*s,.476,z+i*.236,X-.104*s,.686,z+i*.256,.017,0x485460,7)
  rod5(X+.091*s,.444,z+i*.234,X+.113*s,.646,z+i*.254,.015,0x29343f,7)
  pad20(X-s*.027,.666,z+i*.253,.297,.05,.056,0x202936,.024)
  box(b-s*.048,.782,z+i*.16,.019,.269,.029,0x445264,0,0,.115*s)
 }
 for(let j=0;j<10;j++)box(b-s*(.026+.0046*j),.776+.024*j,z,.014,.005,.294,0x182732,0,0,.088*s)
 box(X,.381,z,.29,.051,.213,0x273241)
 cyl(X,.302,z,.032,.031,.158,0xb2bec6,12)
 cyl(X,.186,z,.052,.058,.153,0x29303c,12)
 rod5(X,.362,z,X+.064*s,.356,z-.183,.008,0x1d242c)
 box(X+.066*s,.35,z-.199,.077,.023,.036,0x2e343e)
 for(let k=0;k<5;k++){
  const u=tau*(k+.12*s)/5,U=X+.296*cos(u),V=z+.296*sin(u)
  rod5(X,.158,z,U,.114,V,.023,0x384554,7)
  cyl(U,.089,V,.016,.016,.044,0x8594a2,8)
  rod5(U-.026,.058,V,U+.025,.058,V,.041,0x1e252d,10)
  rod5(U-.028,.058,V,U+.027,.058,V,.018,0x657786,8)
 }
}
function officeFittings19(g,m){
 const W=deskBank20(m),blue=0x346994,rail=0xc1cacf,edge=0x919d9d,mid=0x202832
 const paper=0xf4eedc,binder=[0x355771,0x387e9c,0x517d7c,0xa55145,0xba8d49,0x465163]
 for(let s of wings5)for(let j=0;j<3;j++){
  const x=W*s,z=deskRow20(j),a=-s*pi/2,i=j+(s>0?3:0),X=u=>x+s*u,Z=v=>z+s*v
  contact19(g,x,z,1.975,2.013);contact19(g,X(-.87),z,.986,.967)
  box(x,.766,z,1.162,.065,1.543,0xc2af91)
  face5(g,x,.799,z,1.53,1.126,deskVeneer20(j),a,-pi/2)
  box(X(-.572),.783,z,.027,.027,1.536,0xdfcfad)
  box(X(-.541),.71,z,.053,.054,1.514,edge)
  for(let t of wings5)box(X(-.514),.385,z+t*.729,.049,.73,.048,edge)
  box(X(.574),.759,z,.04,1.433,1.592,blue)
  face5(g,X(.549),1.139,z,1.536,.666,cubicleSkin20(),a)
  box(X(.574),1.486,z,.064,.036,1.587,rail);box(X(.574),.769,z,.063,.039,1.57,rail)
  for(let k of wings5){
   if(!(k===-1&&j>0)){
    box(x,.764,z+k*.795,1.178,1.409,.046,blue)
    box(x,1.484,z+k*.795,1.218,.041,.066,rail)
    box(x,.756,z+k*.794,1.159,.026,.064,rail)
    for(let b of [-.567,.565]){
     box(x+b,.759,z+k*.796,.053,1.484,.074,rail)
     box(x+b,1.496,z+k*.795,.053,.025,.071,edge)
    }
   }
   const C=z+k*.767
   face5(g,x,1.141,C,1.077,.633,cubicleSkin20(),k===1?pi:0)
   if(k===s||j!==2){
    const px=X(j===1?.137:-.048),H=1.228-.062*((i+(k>0))%3)
    face5(g,px,H,z+k*.756,.247,.259,memoSlip20((i+(k>0?2:0))%6),k===1?pi:0)
    add(balls[1],px,H+.112,z+k*.749,.011,.011,.009,k===1?0xd4643d:0xffc445)
   }
  }
  // The two bottom drawers are fixed. The pen tray above them slides independently.
  box(X(.017),.274,Z(.498),.936,.482,.466,0xb9c3c2)
  box(X(-.45),.287,Z(.498),.016,.44,.442,0x414e5d)
  for(let t of wings5)box(X(.017),.616,Z(.498+t*.225),.936,.224,.016,0xc5cfcd)
  box(X(.128),.619,Z(.498),.468,.22,.428,0x68777b)
  for(let k=0;k<2;k++){
   box(X(-.468),.181+.218*k,Z(.498),.032,.211,.445,0xd4dcd7)
   box(X(-.488),.209+.218*k,Z(.498),.023,.046,.154,edge)
   box(X(-.505),.215+.218*k,Z(.498),.018,.017,.166,0x41505c)
  }
  // Display, wired mouse and slim keyboard with actual legends.
  box(X(.208),.957,z,.056,.346,.041,mid)
  pad20(X(.159),.812,z,.245,.022,.333,mid,.009)
  pad20(X(.116),1.158,z,.058,.404,.616,0x141d25,.017)
  box(X(.085),.971,z,.008,.007,.051,0x949c9b)
  box(X(.085),.973,Z(.277),.007,.006,.013,0x81d5b5)
  pad20(X(-.338),.815,Z(-.039),.192,.025,.461,mid,.011)
  face5(g,X(-.338),.8289,Z(-.039),.429,.172,officeKeys20(),a,-pi/2)
  pad20(X(-.351),.802,Z(.346),.287,.004,.234,0x506371,.002)
  add(balls[1],X(-.348),.821,Z(.346),.054,.025,.039,mid)
  box(X(-.326),.846,Z(.346),.018,.007,.006,0xc0cdc8)
  for(let k=0;k<9;k++){
   const pt=t=>[X(-.3+.60*t),.811,Z(.342-.158*t+.028*sin(t*tau))]
   rod5(...pt(k/9),...pt((k+1)/9),.0029,0x222c35,5)
  }
  // Indexed binders by the screen, with tab labels and thumb holes.
  box(X(.388),.815,Z(-.512),.302,.024,.436,0x596c75)
  for(let k=0;k<6;k++){
   const t=-.687+k*.063,H=.253+.023*((i+3*k)%5)
   box(X(.388),.823+H*.5,Z(t),.247,H,.058,binder[(k+i)%6])
   box(X(.263),.786+H,Z(t),.009,.054,.038,paper)
   box(X(.263),.90,Z(t),.009,.066,.039,0xf0e9d0)
   add(balls[0],X(.259),.845,Z(t),.006,.011,.011,0x334356)
   box(X(.379),.824+H,Z(t),.21,.004,.05,0xe3ddcb)
  }
  const N=2+(i+1)%3
  for(let h=0;h<N;h++){
   const l=.025+h*.045
   box(X(.176),.799+l,Z(.529),.31,.043,.226,0xf3e7cd)
   box(X(.176),.818+l,Z(.529),.321,.006,.231,binder[(i+2*h)%6])
   box(X(.176),.801+l,Z(.421),.316,.041,.017,binder[(i+2*h)%6])
  }
  face5(g,X(.176),.802+.045*N,Z(.529),.226,.315,officeCover20(j),a,-pi/2)
  if(i===2||i===3||i===5)staffPlant20(X(-.022),.8,Z(-.608),.083,i)
  else{
   cyl(X(-.017),.899,Z(-.591),.057,.054,.195,[0x699b9f,0x9c8c74,0xc1bdaa][j],16)
   for(let Y of [.815,.984,1.005])cyl(X(-.017),Y,Z(-.591),.058,.056,.012,Y>1?0x545f5e:0xc6c9be,20)
  }
  // Marking notebook and a handful of pens, kept clear of the keyboard and mouse.
  box(X(-.354),.812,Z(-.525),.259,.022,.208,binder[(j+2)%6],.052)
  face5(g,X(-.354),.824,Z(-.525),.194,.244,memoSlip20((i+2)%6),a+.052,-pi/2)
  rod5(X(-.417),.835,Z(-.607),X(-.289),.835,Z(-.553),.008,0xad352a)
  cyl(X(-.268),.853,Z(.615),.056,.047,.107,0xe9e4cc,13)
  cyl(X(-.268),.907,Z(.615),.052,.047,.003,0x595951,13)
  for(let k=0;k<7;k++){
   const R=tau*k/7
   rod5(X(-.268+.023*cos(R)),.865,Z(.615+.024*sin(R)),X(-.264+.053*cos(R)),.972+.03*sin(k*22.1),Z(.615+.061*sin(R)),.0059,binder[(k+3)%6],6)
  }
  chair20(g,x,z,s)
 }
 // Low bookcase on the window wall. A few irregularly spaced folders and a trailing plant.
 const C=m.d-.537,scale=m.w>6?1:.759
 box(0,.064,C,1.964*scale,.086,.397,0x616c75)
 box(0,.445,C+.19,1.972*scale,.704,.042,0x4b616b)
 for(let y of [.119,.436,.777])box(0,y,C,1.974*scale,.036,.421,0xbd9870)
 for(let x of [-.959,0,.959])box(x*scale,.446,C,.044,.681,.405,0xb99266)
 for(let j=0;j<2;j++)for(let k=0;k<24;k++){
  let x=(-.874+k*.074+(k>11?.049:0))*scale,H=.239+.013*((k+j)%4)
  if(k===11||k===23||k===8&&j===0)continue
  box(x,j*.317+.133+H*.5,C,.062*scale,H,.278,binder[((k/3|0)+j*2)%6])
  box(x,j*.317+.344,C-.14,.047,.055,.005,0xe3e6d8)
 }
 contact19(g,0,C,2.338,.725)
 staffPlant20(-.704*scale,.795,C,.213,0);staffPlant20(.769*scale,.795,C-.005,.161,1)
 for(let i=0;i<5;i++)box(-.142+i*.0082,.816+i*.035,C-.039,.371,.034,.257,i%2?binder[i]:paper,i*.043)
}

function press19(g,m){
 const shell=0xc0cccd,black=0x253840
 for(let s of wings5){
  const x=s*1.64
  contact19(g,x,4.472,2.323,1.985)
  contact19(g,s*3.011,2.626,1.038,2.404)
  box(x,.556,4.487,1.812,1.1,1.303,shell)
  box(x,.133,4.45,1.84,.203,1.301,black)
  for(let j=0;j<3;j++){
   box(x,.331+j*.217,3.811,1.685,.196,.06,0xd6dcdc)
   box(x,.351+j*.217,3.775,.563,.051,.061,black)
  }
  box(x,.981,3.816,1.49,.204,.056,black)
  box(x,.899,3.624,1.441,.036,.459,0x738490)
  box(x,1.216,4.385,1.857,.294,1.241,0xe4e7da)
  box(x,1.422,4.485,1.62,.112,.974,black)
  box(x,1.544,4.443,1.528,.149,.872,0xd7dddd)
  box(x,1.652,4.682,.953,.083,.547,0xedefe5)
  text5(g,s<0?'01    速印':'02    速印',x,1.221,3.755,.691,.204,'#a9ffd9','#183e4c',pi)
  box(x+s*.572,1.216,3.754,.097,.096,.052,0x589447)
  box(s*3.014,.981,2.62,.661,1.914,2.012,0x8f7b62)
  for(let j=0;j<4;j++)for(let k=0;k<3;k++){
   box(s*2.95,.285+.449*j,2.014+k*.594,.626,.397,.536,0xd8d6c4)
   box(s*2.623,.281+.449*j,2.014+k*.594,.043,.137,.522,j%2?0x2d5a8a:0x33705c)
  }
 }
}


const shell5=new T.Group(),world5=new T.Group()
const vcol5=new T.MeshLambertMaterial({vertexColors:T.VertexColors,emissive:0x191816})
const proto5=new Map(), material5=new Map()
function group5(parent,x=0,y=0,z=0,a=0){
 const o=new T.Group();o.position.set(x,y,z);o.rotation.y=a;parent.add(o);return o
}
let panels5=false
function batch5(o,fn,ext=false){
 flush();let prev=dest;dest=o;let n=o.children.length
 const before=panels5;panels5=!ext;fn();panels5=before;flush(ext?undefined:vcol5,ext)
 if(!ext)for(let q of o.children.slice(n)){
  if(q.isMesh){q.castShadow=q.receiveShadow=false;if(q.material.vertexColors===T.VertexColors&&!q.material.map)q.material=vcol5}
 }
 dest=prev
}
function prefab5(key,fn){
 if(!proto5.has(key)){let g=new T.Group();batch5(g,()=>fn(g));proto5.set(key,g)}
 return proto5.get(key).clone()
}
function fix5(parent,o,x,y,z,a=0){o.position.set(x,y,z);o.rotation.y=a;parent.add(o);return o}
function ink5(a,t,x,y,h,col='#fff',max=5000,font='"Heiti TC","PingFang SC","Microsoft YaHei",sans-serif',weight=500){
 a.fillStyle=col;a.font=weight+' '+h+'px '+font;a.textAlign='center';a.textBaseline='middle';a.fillText(t,x,y,max)
}
function tex5(key,w,h,fn,alpha=false){
 if(!material5.has(key)){
  const page=document.createElement('canvas'),factor=campusResources.scale(key,w,h)
  page.width=Math.max(1,Math.round(w*factor));page.height=Math.max(1,Math.round(h*factor))
  const ctx=page.getContext('2d')
  if(!ctx)throw Error('绘图内存不足')
  ctx.scale(page.width/w,page.height/h)
  fn(ctx,w,h)
  const t=new T.CanvasTexture(page)
  t.anisotropy=mobile?1:4
  if((page.width&(page.width-1))||(page.height&(page.height-1))){t.generateMipmaps=false;t.minFilter=T.LinearFilter}
  const mat=new T.MeshBasicMaterial({map:t,side:T.DoubleSide,transparent:alpha,alphaTest:alpha?.05:0,depthWrite:!alpha})
  material5.set(key,mat)
  campusResources.noteCanvas(key,w,h,page)
 }
 return material5.get(key)
}
const unit5=new T.PlaneBufferGeometry(1,1)
function face5(o,x,y,z,w,h,m,ang=0,tilt=0){
 const item=new T.Mesh(unit5,m);item.position.set(x,y,z);item.scale.set(w,h,1);item.rotation.set(tilt,ang,0,'YXZ');o.add(item);return item
}
function text5(o,t,x,y,z,w,h,fg,bg,ang=0){
 const m=tex5('tx'+t+fg+bg,512,128,(g,W,H)=>{if(bg){g.fillStyle=bg;g.fillRect(0,0,W,H)}ink5(g,t,W/2,H*.52,89,fg,W*.936)},!bg)
 return face5(o,x,y,z,w,h,m,ang)
}
function rod5(x,y,z,X,Y,Z,r,col,n=8){
 let v=vec(X-x,Y-y,Z-z),h=v.length(),g=cache['rod'+n]||(cache['rod'+n]=new T.CylinderBufferGeometry(1,1,1,n))
 const e=new T.Euler().setFromQuaternion(new T.Quaternion().setFromUnitVectors(vec(0,1,0),v.normalize()),'YXZ')
 add(g,(x+X)/2,(y+Y)/2,(z+Z)/2,r,h,r,col,e.y,e.x,e.z)
}
function grain5(g,w,h,r,amp=18){w=g.canvas.width;h=g.canvas.height;
 let im=g.getImageData(0,0,w,h),d=im.data
 for(let i=0;i<d.length;i+=4){let s=(r()-.5)*amp;for(let j=0;j<3;j++)d[i+j]+=s}g.save();g.setTransform(1,0,0,1,0,0);g.putImageData(im,0,0);g.restore()
}
function paving5(o,x,y,z,w,d,type='hall'){
 if(type==='path')return path24(o,x,y,z,w,d)
 if(type==='foyer')return granite21(o,x,y,z,w,d)
 if(type==='asphalt')return path24(o,x,y,z,w,d,pavement4.road)
 const m=daylight5
 let ob=face5(o,x,y,z,w,d,m,0,-pi/2)
 ob.userData.floorTile6=true
 const nx=Math.ceil(w/1.734),nz=Math.ceil(d/1.734),gridKey='tiles'+nx+'x'+nz
 ob.geometry=cache[gridKey]||(cache[gridKey]=new T.PlaneBufferGeometry(1,1,nx,nz))
 return ob
}
function shade5(o,x,y,z,w,d,k=.55){
 const mat=tex5('shade'+k,128,128,(a,n)=>{
  let g=a.createRadialGradient(64,64,2,64,64,64);g.addColorStop(0,'rgba(39,28,17,'+k+')');g.addColorStop(.62,'rgba(36,24,14,'+k*.4+')');g.addColorStop(1,'rgba(31,18,12,0)');a.fillStyle=g;a.fillRect(0,0,n,n)
 },true)
 face5(o,x,y,z,w,d,mat,0,-pi/2)
}
// Preserve the hand-modelled stone facades. Trim a real opening through every layer
// behind the door. Static vertices in these three facades are authored in world units.
function envelope5(b,fn,x0,sx=1,sy=1){
 flush()
 const start=campusWalls.length
 const parents=[campus,winter,summer],sizes=parents.map(o=>o.children.length)
 fn();flush()
 for(let k=0;k<parents.length;k++){
  let part=parents[k],objects=part.children.slice(sizes[k])
  let g=group5(part,b.x-x0*sx,b===Z5?b.base-.087:0,b===Z5?b.z+92:0);g.scale.set(sx,sy,1);g.name=b.name+" · 外立面";if(!k)b.shell7=g
  for(const ob of objects)g.add(ob)
  portals211(g,b,x0,!k)
 }
 for(let wall of campusWalls.slice(start))for(let i of [0,2]){
  wall[i]=b.x+(wall[i]-x0)*sx
  if(b===Z5)wall[i+1]+=b.z+92
 }
}




;
'use strict'
const amulets5=[]
// Paint across the entire court, so worn lines and rubber share the same
// patches. Two batched skins replace hundreds of raised box and arc segments.
function acrylic24(half){
 const c=document.createElement('canvas'),a=c.getContext('2d')
 const size=window.FCStart20?.safe?512:1024
 const n=c.width=half?size:size/2,m=c.height=size
 const w=half?12.88:13.95,d=half?12.59:25.75
 const r=seeded4(half?7381:2199),noise=noise4(128,r)
 a.save();a.translate(n/2,m/2);a.scale(n/w,m/d)
 a.fillStyle=half?'#ae6357':'#657865';a.fillRect(-w/2,-d/2,w,d)
 const stripe='#e7ddc7'
 a.strokeStyle=stripe;a.lineWidth=.081
 function circle(y,radius,from=0,to=tau,fill=false){
  a.beginPath();a.arc(0,y,radius,from,to)
  if(fill)a.fill()
  a.stroke()
 }
 if(!half){
  a.fillStyle='#74816c';a.fillRect(-6.4,-12.15,12.8,24.3)
  a.fillStyle='#a95949';circle(0,1.71,0,tau,true)
  a.fillStyle=stripe;a.fillRect(-6.4,-.043,12.8,.086)
 }
 for(const side of half?[1]:[1,-1]){
  a.save();a.scale(1,side)
  const end=half?6.235:12.15,free=end-4.86,rim=end-1.31
  a.lineWidth=.073
  if(!half){a.fillStyle='#ad5b4e';a.fillRect(-2.07,free,4.14,4.86)}
  a.strokeRect(-2.07,free,4.14,4.86)
  circle(free,1.7)
  circle(rim,5.88,pi,tau)
  for(const s of [-1,1]){a.fillStyle=stripe;a.fillRect(s*5.88-.036,rim,.072,1.31)}
  a.restore()
 }
 a.strokeRect(-6.4,half?-6.235:-12.15,12.8,half?12.47:24.3)
 a.restore()
 // Sole scuffs follow turns at the key and free throw line.
 a.save();a.scale(n/w,m/d)
 for(let i=0;i<264;i++){
  a.save();a.translate(w*(.5+(r()-.5)*(.41+r()*.68)),r()*d);a.rotate(r()*tau)
  a.strokeStyle=i%4?'#48363047':'#eadfc64d';a.lineWidth=.011+.036*r()
  a.beginPath();a.arc(0,0,.06+.17*r(),0,.43+1.16*r());a.stroke()
  a.restore()
 }
 a.restore()
 const frame=a.getImageData(0,0,n,m),p=frame.data
 for(let j=0,i=0;j<m;j++)for(let k=0;k<n;k++,i+=4){
  const x=k*w/n,y=j*d/m
  const v=noise(x*.66,y*.66),b=noise(x*3,y*3),line=p[i+1]>157
  const wear=clamp(.18+v*.51+b*.34+noise(x*19,y*19)*.22,0,.78)
  const fade=line?(r()<wear*.63?.77:wear*.56):wear
  const t=11*v+14*b+(r()-.5)*28+(r()<.013?-44:0)
  p[i]+=(126-p[i])*fade+t;p[i+1]+=(111-p[i+1])*fade+t;p[i+2]+=(98-p[i+2])*fade+t
 }
 a.putImageData(frame,0,0)
 const tex=new T.CanvasTexture(c);tex.anisotropy=mobile?2:5;tex.name='塑胶 · 磨损场线'
 const patch=patch21(campus,half?'半场 · 旧漆':'篮球场 · 旧漆',new T.MeshLambertMaterial({map:tex}))
 for(const s of wings5)for(const X of half?[s*57.85]:[s*57.85,s*72.12]){
  for(const e of half?[-1,1]:[0])patch.plane(9,half?9:17,(u,v,i,j,out)=>{
   out(X+w*(u-.5),half?.084:.089,7+e*19.27+d*(.5-v),0xffffff,1,s>0?u:1-u,e>0?v:1-v)
  })
 }
 patch.end().receiveShadow=true
}
function courts5(){
 acrylic24(false);acrylic24(true)
 for(let s of wings5)for(let x of [57.85*s,72.12*s]){
  let z=7
  for(let e of wings5){
   let t=z+12.36*e
   if(Math.abs(x)<61)half18(x,z,t,e)
   box(x,1.76,t,.23,3.47,.22,0x165449);wall(x,t,.28,.26)
   box(x,.74,t,.38,1.48,.4,0x23566a)
   rod5(x,2.27,t,x,3.48,t-1.08*e,.079,0x267163)
   box(x,3.48,t-.53*e,.15,.12,1.08,0x246859)
   box(x,3.51,t-1.1*e,1.83,1.12,.09,0xeaf4e9)
   for(let k of wings5){
    box(x+k*.9,3.51,t-1.1*e,.047,1.17,.108,0x206550)
    box(x,3.51+k*.56,t-1.1*e,1.84,.047,.108,0x206550)
    box(x+k*.36,3.36,t-1.15*e,.04,.5,.037,red);box(x,3.36+k*.25,t-1.15*e,.765,.04,.037,red)
   }
   let zz=t-1.45*e
   arc(x,zz,.234,0,tau,.041,0xe04c26,3.055,25)
   for(let n=0;n<14;n++){
    let a=n*tau/14;rod5(x+.23*cos(a),3.053,zz+.23*sin(a),x+.147*cos(a+.25),2.716,zz+.147*sin(a+.25),.011,white,5)
   }
  }
 }
}
function outside5(b){
 const o=group5(campus,b.x,0,b.z,b.a),D=b.d/2,W=b.w/2,H=b.base+b.n*b.H,s5=b===T5
 const tint=b===M5?0xd2d3c7:b===F15?0xecdfc9:0xe4ded1
 const facade=tex5('marble',1024,512,(a,w,h)=>{
  const r=seeded4(700)
  for(let j=0;j<5;j++)for(let i=0;i<10;i++){
   let v=194+r()*9
   a.fillStyle='rgb('+[v+5,v+3,v]+')';a.fillRect(i*w/10,j*h/5,w/10,h/5)
   a.strokeStyle='#aaa69d';a.lineWidth=1.23;a.strokeRect(i*w/10,j*h/5,w/10,h/5)
  }grain5(a,w,h,r,10)
 })
 const panes=[0x47677c,0x608192,0x6f8b9b,0x48616c,0x8ca0a9,0x526d82]
 batch5(o,()=>{
  const R=seeded4(81+b.w*79)
  for(let side of wings5){
   let z=side*D
   for(let f=0;f<b.n;f++){
    let y=b.base+b.H*f
    if(f||side===-1)box(0,y+b.H*.5,z-.059*side,b.w,b.H,.127,tint)
    else{
     for(let e of wings5)box(e*(W+b.opening)*.5,y+b.H*.5,z-.06,W-b.opening,b.H,.12,tint)
     box(0,y+(b.H+2.42)*.5,z,2*b.opening,b.H-2.42,.132,tint)
    }
    box(0,y+.011,z,b.w+.18,.1,.253,0xc4c2b9)
    if(s5)continue
    if(!f&&b===F15)for(let s of wings5)for(let i=0;i<4;i++)pane(s*(3.35+4.12*i),y+1.646,z,side,2.769,1.823)
    for(let m of b.rooms[f].filter(a=>a.face===side)){
     let x=m.x
     pane(x,y+1.633,z,side,m.w-.449,1.789)
     if(b===F15)continue
     box(x,y+.452,z+side*.043,.84,.78,.127,0xeeeae0)
     for(let k of wings5)box(x+k*.408,y+1.249,z+side*.155,.057,2.486,.042,0xe9e8e3)
     box(x,y+2.084,z+.16*side,.882,.073,.055,0xf5f3ef)
    }
   }
   if(!s5)for(let q of wings5){
    const x=q*(W-b.sw*.55)
    cyl(x,H/2,z+.193*side,.061,.061,H,0x9c9e99)
    for(let f=0;f<b.n;f++)box(x,1.1+b.H*f,z+.146*side,.149,.066,.211,0x878b88)
   }
   box(W*side-.06*side,H/2,0,.12,H,b.d,tint)
   if(!s5)for(let j=-1;j<=1;j++)for(let f=0;f<b.n;f++){
    let y=b.base+b.H*f+1.78
    box(side*W,y,j*3.38,.079,1.74,2.51,0x414f59)
    for(let k of [-1,0,1])box(side*(W+.049),y,j*3.38+k*.8,.044,1.58,.739,panes[(j+f+k+6)%6])
    box(side*(W+.13),y-.897,j*3.38,.29,.091,2.7,0xc0bdb4)
   }
  }
  function pane(x,y,z,s,w,h){
   box(x,y,z+s*.045,w+.148,h+.124,.126,0x48545b)
   for(let i of [-1,1]){
    box(x+i*w*.25,y,z+s*.117,w*.5-.059,h-.063,.018,panes[Math.floor(6*R())])
    if(R()<.51)for(let k=0;k<4;k++)box(x+i*(w*.47-k*.053),y-.184,z+s*.14,.044,h-.435,.021,k%2?0xc5c6c0:0xa9b1b3)
   }
   box(x,y+.5,z+s*.148,w,.045,.033,0x344756)
   box(x,y-h*.5-.126,z+s*.117,w+.344,.113,.34,0xcacac1)
   box(x,y-h*.5-.217,z+s*.06,w+.23,.054,.145,0xa6a09c)
  }
  box(0,s5?.052:.231,0,b.w,s5?.102:.451,b.d,0xa09d93)
  box(0,H+.081,0,b.w+.37,.194,b.d+.397,0xa7aaa6)
  for(let s of wings5){
   box(0,H+.381,D*s,b.w+.17,.585,.226,tint)
   box(0,H+.718,D*s,b.w+.352,.093,.379,0xc5c8be)
   box(W*s,H+.373,0,.19,.601,b.d,tint)
   if(!s5)for(let j=0;j<4;j++)box(W*s*.573,H+.33,-3+2*j,2.37,.37,1.75,0x8c908d)
  }
  if(!s5){
   // High blue-glass light well, pale granite frame and a projecting entrance.
   for(let i=-1;i<=1;i++){
    const x=i*.769
    for(let j=0;j<8;j++){
     const h=(H-4.1)/8
     box(x,4.1+(j+.5)*h,D+.245,.86,h,.077,panes[(j+i+6)%5])
     box(x,4.1+(j+1)*h,D+.309,.878,.052,.111,0xa6b4be)
    }
    box(x+.423,2.1+H*.5,D+.34,.052,H-4.1,.19,0xbec6c9)
   }
   for(let s of wings5){
    box(s*1.228,H/2,D+.224,.204,H,.83,0xd9d9d0)
    face5(o,s*1.228,H/2,D+.642,.193,H,facade)
    box(s*1.508,1.727,D+1.879,.412,3.89,.57,0x90948e)
    box(s*1.508,.37,D+1.879,.499,.742,.757,0x676e70)
    box(s*1.508,3.475,D+1.879,.479,.159,.9,0xb5babc)
   }
   box(0,3.623,D+1.957,4.122,.923,1.299,0xc8c9c0)
   face5(o,0,3.623,D+2.622,4.112,.899,facade)
   box(0,4.125,D+1.946,4.369,.107,1.37,0x9a9e98)
   box(0,3.164,D+2.559,4.102,.048,.131,0x817e73)
   box(0,H+.551,D+.307,2.702,.612,1.066,0xe0ddd1)
   for(let i=0;i<4;i++)box(0,(i+1)*.064,D+1.825-i*.359,6.12,(i+1)*.128,3.65-i*.716,0xc1bdb6)
   for(let s of wings5)box(s*3.185,.291,D+1.873,.32,.592,3.75,0xada79e)
  }else{
   for(let s of wings5){
    for(let j=0;j<6;j++){
     let v=(j-2.5)*(b.d-.38)/6
     box(W*s,2.23,v,.164,2.235,3.07,0x4d6164)
     for(let k=-1;k<=1;k++)box((W+.097)*s,2.23,v+1.003*k,.048,2.12,.948,0x7290a2)
     box((W+.127)*s,2.824,v,.066,.06,3,0x37434d)
    }
    box((W+.153)*s,3.685,0,.315,.37,b.d+.414,0x814839)
   }
   box(0,3.17,D+.48,7.94,.244,1.28,0x90543f)
   box(0,3.692,D+.211,7.863,.836,.233,0xe0dacb)
  }
  for(let e of wings5){
   if(s5){box(2.008*e,1.85,D+.059,1.838,2.58,.095,0x385568)
   for(let j=0;j<=2;j++)box(e*(1.108+j*.938),1.85,D+.126,.066,2.65,.106,0xbfc4c6)
   box(1.96*e,1.411,D+.134,1.84,.082,.09,0xb9c4c4)}
   box(e*1.128,1.667,D+.54,.095,2.303,1.066,0xaabdc0)
   box(e*1.122,1.724,D+.54,.109,2.078,.946,0x59788b)
   rod5(1.028*e,1.254,D+.89,1.028*e,1.83,D+.89,.024,0xe3d5ad)
  }
  box(0,2.99,D+.128,s5?5.99:2.67,.237,.12,0x819198)
  const z=D+(s5?.34:2.65),y=s5?3.696:3.625
  const plate=tex5('bronze'+b.name,1024,256,(g,W,H)=>{
   const t=[...b.name]
   for(let i=0;i<t.length;i++){
    let x=W/2+(i-(t.length-1)/2)*W/t.length
    g.save();g.translate(x,0);g.transform(1,0,-.131,1,19,0)
    g.shadowColor='#2e3638';g.shadowBlur=5;g.shadowOffsetX=7;g.shadowOffsetY=10
    ink5(g,t[i],0,130,192,'#095957',219,'"STKaiti","Kaiti SC","Songti SC",serif',900)
    g.restore()
   }
  },true)
  face5(o,0,y,z,s5?3.5:3.03,s5?.774:.882,plate)
 },true)
 b.shell7=o;o.name=b.name+" · 外立面";cladding6(o,b);if(!s5)balcony7(b)
 if(b===F25)blueCorner22(o,H,D,W)
}
// Stairs and collision use the same first tread, bounds and count.
function entrances22(){
 const a=campusLayout.zhiyuanSteps
 return [[Z5.z+Z5.d/2+Z5.portal,1,a.frontHalf,a.frontLanding],[Z5.z-Z5.d/2,-1,a.backHalf,a.backLanding]]
}
const entries22=entrances22()
function entryHeight22(x,z){
 const a=campusLayout.zhiyuanSteps,w=a.west,b=a.bell,dx=Math.abs(x-Z5.x)
 if(feet4.floor<2.5)for(const [edge,s,half,flat] of entries22){
  const v=(z-edge)*s
  if(v<.12||v>flat+a.count*a.tread||dx>half+.14)continue
  if(dx>half-.15||s===1&&Math.abs(dx-a.postX)<a.postClear&&Math.abs(v-a.postDepth-.002)<a.postReach)return Infinity
  return Z5.base-(Z5.base-a.ground)*clamp(Math.ceil((v-flat)/a.tread),0,a.count)/a.count
 }
 if(Math.abs(x-w.postX)<w.postHalfX&&Math.abs(Math.abs(z-w.z)-w.postZ)<w.postHalfZ)return Infinity
 if(Math.hypot(x-b.x,z-b.z)<b.r)return Infinity
 if(x>w.x-w.depth&&x<w.x&&Math.abs(z-w.z)<w.half)return a.ground+w.rise*clamp(Math.ceil((w.x-x)/w.tread),0,w.steps)
 return null
}
// Repeating offset granite courses with narrow scored treads on the entrance apron.
function slabs22(g,areas,tread=false){
 const stone=!tread?{map:stone24()}:tex5('防滑条石22',1024,1024,(a,W,H)=>{
  const r=seeded4(992)
  a.fillStyle='#736e67';a.fillRect(0,0,W,H)
  for(let j=0;j<8;j++)for(let i=-1;i<4;i++){
   const x=(i+(j%2)*.5)*256,y=j*128,col=179+Math.floor(r()*25)
   a.fillStyle='rgb('+[col+2,col+1,col+1]+')';a.fillRect(x+1,y+1,254,126)
   a.fillStyle='#eeeae0be';a.fillRect(x+2,y+2,251,2);a.fillRect(x+2,y+2,2,122)
   if(tread)for(let v=8;v<124;v+=7){
    a.fillStyle='#524b483e';a.fillRect(x+8,y+v,240,2)
   }
  }
  grain5(a,W,H,r,39)
  patina24(a,W,H,2)
 })
 stone.map.wrapS=stone.map.wrapT=T.RepeatWrapping
 const mat=new T.MeshLambertMaterial({map:stone.map,side:T.DoubleSide})
 const surf=patch21(g,tread?'致远楼 · 拉槽条石':'致远楼 · 错缝花岗岩路面',mat)
 for(const [x,y,z,w,d] of areas)surf.plane(Math.ceil(w/1.6),Math.ceil(d/1.6),(u,v,i,j,out)=>{
  const X=x+(u-.5)*w,Z=z-(v-.5)*d
  out(X,y,Z,0xffffff,1,X/(tread?3.2:5.6),tread?-Z/2.56:Z/5.6)
 })
 surf.end().receiveShadow=true
}
function drain22(g){
 const x=Z5.x+6.84,z=Z5.z+17.15,r=.37
 cyl(x,.057,z,r,r,.017,0x605b52,32)
 cyl(x,.067,z,r-.028,r-.028,.009,0x80796e,32)
 for(let j=-5;j<=5;j++){
  let h=Math.sqrt(.31*.31-(j*.055)**2)
  box(x,.073,z+j*.055,h*2,.006,.014,0x504d44)
 }
}
// Low-detail silhouettes taken from the aerial view. Kept together so there
// are no additional materials or per-floor lights on mobile.
function roofsEast31(){
 const g=group5(campus);g.name='东区 · 楼梯间与屋面收边'
 const snow=[],rng=seeded4(51452)
 batch5(g,()=>{
  for(const b of [Z5,F25,M5,F35,T5]){
   const x=b.x,z=b.z,W=(b.s?b.d:b.w)/2,D=(b.s?b.w:b.d)/2
   const y=b===Z5?b.base-.087+15.98*1.23:b.base+b.H*b.n+.19
   // A cool grey membrane, transverse joints, parapets and galvanized caps.
   box(x,y,z,2*W-.24,.056,2*D-.27,b===T5?0x929793:0x80878b)
   for(let i=-W+3.45;i<W-1;i+=3.44)
    box(x+i,y+.03,z,.037,.01,2*D-.3,0x707677)
   for(let i=-D+3.72;i<D-1;i+=3.7)
    box(x,y+.03,z+i,2*W-.32,.009,.032,0x73797b)
   for(let s of wings5){
    box(x+s*(W-.09),y+.21,z,.162,.412,2*D,0xbec2c0)
    box(x+s*(W-.09),y+.46,z,.245,.104,2*D+.12,0xe8e6de)
    box(x,y+.205,z+s*(D-.09),2*W,.415,.16,0xbfc2c1)
    box(x,y+.46,z+s*(D-.09),2*W+.12,.103,.26,0xebe7df)
   }
   for(let s of wings5)for(let i=0;i<(b===T5?1:3);i++){
    const t=x+s*(W-1.5),v=z+(rng()-.5)*(D-1)*1.72
    cyl(t,y+.08,v,.39,.47,.104,0x656967,8)
    cyl(t,y+.36,v,.117,.162,.53,0x949999,8)
    cyl(t,y+.64,v,.221,.18,.107,0xbcc2c1,8)
   }
   if(b===Z5){
    // Faceted glazed crown just behind the existing curved entrance.
    const v=z+4.05
    cyl(x,y+1.07,v,4.13,4.13,2.14,0x465b67,8)
    for(let i=0;i<8;i++){
     const a=i*pi/4
     box(x+4.1*sin(a),y+1.21,v+4.1*cos(a),.227,2.41,.237,0xe0e4e0,a)
    }
    for(let i=0;i<4;i++)cyl(x,y+.43+.568*i,v,4.31,4.31,.081,0xd3d8d9,8)
    cyl(x,y+2.24,v,4.42,4.37,.188,0xd1d6d4,8)
    cyl(x,y+2.37,v,4.16,4.16,.102,0x8f9799,8)
   }
   if(b===F25){
    const t=z-D+4.58
    box(x,y+1.12,t,2*W-.53,2.243,8.1,0xddded8)
    box(x,y+2.321,t,2*W-.27,.184,8.46,0xacb5b5)
    for(let s of wings5){
     box(x+s*(W-.15),y+2.5,t,.19,.32,8.52,0xe1e0d7)
     box(x,y+2.5,t+s*4.13,2*W-.21,.32,.19,0xeae9df)
    }
    for(let i=0;i<4;i++){
     box(x+2.1+i*.86,y+2.86,t-1.82,.823,.861,1.21,0xe1e2e1)
     cyl(x+2.1+i*.86,y+3.309,t-1.82,.312,.312,.054,0x666f74,10)
    }
    const front=z+D
    box(x,6.58,front+.14,2.99,13.02,.29,0xe4e1da)
    box(x,6.83,front+.31,1.55,11.8,.09,0x30576a)
    for(let j=0;j<8;j++)box(x,1.12+1.552*j,front+.367,1.55,.076,.052,0x90a3ac)
    box(x,6.83,front+.367,.068,11.77,.062,0x99acb5)
    snow.push([x,y+2.416,t,2*W-.43,8.2])
   }
   if(b!==Z5)snow.push([x,y+.035,z,2*W-.31,2*D-.31])
  }
 },true)
 secondarySnow4(snow)
}
// These positions are also used by the navigation, seating and night pass.
const lampsEast31=[[49.1,-96.15],[88.87,-96.15],[51.13,-81.98],[87.98,-81.98],[49.16,-69.78],[86.12,-43.63]]
const benchesEast31=[[58.6,-96.03],[81.3,-96.03]]
function eastJoint31(){
 // Short, set-back infill on the upper storeys. The pass beneath remains open.
 const west=Z5.x+Z5.w/2,east=M5.x-M5.d/2,span=east-west
 const back=Z5.z-Z5.d/2,front=M5.z-M5.w/2+M5.sw-.074,depth=front-back
 const g=group5(campus,(east+west)/2,0,(front+back)/2)
 g.name='致远楼与思齐楼 · 东侧过街楼'
 batch5(g,()=>{
  const h=M5.base+M5.H*M5.n
  box(0,(4.22+h)/2,0,span+.06,h-4.22,depth,0xe3dfd4)
  box(0,4.19,0,span+.05,.18,depth+.14,0xa09f99)
  box(0,h+.083,0,span+.11,.177,depth+.25,0xa3a5a4)
  for(const side of wings5){
   const z=side*depth/2
   box(0,h+.215,z,span+.11,.33,.168,0xd7d4ca)
   box(0,4.26,z,span,.33,.141,0xcbc9bf)
   for(let f=1;f<M5.n;f++){
    const y=M5.base+f*M5.H+1.68
    box(0,y,z,span*.63,1.82,.058,0x3c555d)
    for(let k=-1;k<=1;k++)box(k*span*.202,y,z+.043*side,span*.186,1.72,.048,0x657d86)
    box(0,y-.928,z,span*.69,.074,.24,0xd4d1c8)
    box(0,y+.342,z,span*.63,.055,.18,0x394e58)
   }
  }
  ceiling5(g,0,0,1.33,4.062)
 },true)
 for(let t of [-1,1])shade5(campus,(west+east)/2,.041,(front+back)/2+t*depth*.23,span*1.8,depth*.92,.39)
}
function forecourt22(){
 const a=campusLayout.zhiyuanSteps
 const g=group5(campus)
 g.name='致远楼 · 门廊、花坛与校园钟'
 const landings=[]
 batch5(g,()=>{
  for(const s of wings5){
   const x=Z5.x+s*a.postX
   cyl(x,Z5.base+3.15,entries22[0][0]+a.postDepth,.361,.368,6.31,0xbdbeb9,36)
   for(let j=0;j<7;j++)cyl(x,Z5.base+.18+j*.967,entries22[0][0]+a.postDepth,.368,.37,.016,0x9d9d95,36)
   cyl(x,Z5.base+.069,entries22[0][0]+a.postDepth,.391,.406,.138,0xa5a29b,36)
  }
  drain22(g)
  box(Z5.x,.54,Z5.z,Z5.w-.03,1.089,Z5.d-.002,0x999c9b)
  for(let side of wings5){
   box(Z5.x,.933,Z5.z+side*(Z5.d/2+.017),Z5.w-.04,.097,.07,0xcacbc7)
   box(Z5.x,.261,Z5.z+side*(Z5.d/2+.021),Z5.w-.02,.145,.07,0x777976)
  }
  for(const [edge,s,w,flat] of entries22){
   const back=s>0?Z5.portal:.01
   box(Z5.x,Z5.base/2,edge+s*(flat-back)*.5,w*2,Z5.base,flat+back,0xbcbcb9)
   landings.push([Z5.x,Z5.base+.005,edge+s*(flat+.04)*.5,2*w-.143,flat-.04])
   for(let j=0;j<a.count;j++){
    const y=Z5.base-(Z5.base-a.ground)*j/a.count,z=edge+s*(flat+a.tread*(j-.5))
    box(Z5.x,y/2,z,2*w,y,a.tread,0x898889)
    box(Z5.x,y-.017,z,2*w+.03,.039,a.tread+.011,0xd0cfca)
    landings.push([Z5.x,y+.005,z,2*w-.15,a.tread])
    for(let off of [.113,.133])box(Z5.x,y+.008,z+s*off,2*w-.07,.005,.009,0x777674)
    for(let side of wings5)box(Z5.x+side*(w-.064),y/2+.093,z,.148,y+.18,a.tread+.005,0xe6e5df)
   }
  }
 },true)
 // Keep a paved strip on both sides of each bed, and a clear sight line to the front door.
 function border(x,z,w,d,rows,n){
  box(x,.077,z,w,.124,d,0x77914f)
  for(const s of wings5){
   box(x+w*.5*s,.093,z,.096,.161,d+.083,0xc6c6be)
   box(x,.093,z+d*.5*s,w,.161,.093,0xd6d3c9)
   for(let j=1;j<d;j++)box(x+w*.5*s,.175,z-d/2+j,.096,.004,.013,0x828479)
  }
  bed43(x,.142,z,w-.16,d-.16)
  const R=seeded4(Math.round(x*166))
  for(let j=0;j<rows;j++)for(let i=0;i<n;i++){
   const r=.34+R()*.22,u=x+(i-(n-1)/2)*(w-1.32)/Math.max(1,n-1),v=z+(j-(rows-1)/2)*(d-1.51)/Math.max(1,rows-1)
   add(balls[1],u,.145+r*.78,v,r*.883,r*.776,r*.845,[0x466337,0x405d2f,0x557437][(i+j)%3])
   shrub43(u,.145,v,r,r*1.79,r,5)
   shade5(campus,u,.153,v,2.8*r,2.8*r,.43)
  }
  for(let i=0;i<Math.floor(w/.53);i++)shrub43(x-w/2+.32+i*.53,.159,z+d/2-.344,.28,.288,.237,2,5)
 }
 // One contiguous forecourt. Stop the paving at the actual walls, leaving
 // a wide cross-campus walk between the dormitory and the top of the stairs.
 const north=Z5.z+Z5.d/2,south=F25.z-F25.w/2,x0=43.5,x1=M5.x-M5.d/2
 const edge=F25.x+F25.d/2,wing=T5.z-T5.w/2
 slabs22(g,landings,true)
 slabs22(g,[
  [(x0+x1)/2,.047,(north+south)/2,x1-x0,south-north],
  [(edge+88.88)/2,.047,(south+wing)/2,88.88-edge,wing-south],
  [(x0+F25.x-F25.d/2)/2,.047,south+2.29,F25.x-F25.d/2-x0,4.58]
 ])
 // Planting is confined to the edges. Walkers keep a clear view across
 // the middle and can reach the stairwell on the east face of Huiran.
 for(const [x,z,w,d,n] of [[54.12,-98.13,12.71,1.38,13],[83.44,-98.13,13.67,1.38,14],
   [51.62,-78.17,1.86,4.01,2],[51.46,-47.86,1.68,12.87,1],[78.78,-76.53,11.45,2.73,10]]){
  border(x,z,w,d,d>9?12:1,n);wall(x,z,w,d)
 }
 batch5(g,()=>{
  for(const [x,z] of benchesEast31){
   for(let s of wings5){
    box(x+.76*s,.32,z,.086,.55,.49,0x39464a)
    box(x+.76*s,.786,z-.235,.071,.721,.092,0x46504c,0,-.137)
    box(x+.76*s,.704,z,.111,.066,.665,0x765345)
   }
   for(let k=0;k<5;k++)box(x,.566,z-.281+k*.126,1.763,.067,.113,k%2?0x68462f:0x855f48)
   for(let k=0;k<3;k++)box(x,.839+k*.125,z-.296-k*.018,1.764,.114,.091,0x7e6048,0,-.137)
   wall(x,z,1.78,.659,.602);wall(x,z-.31,1.78,.108,1.18)
  }
  for(let j=0;j<4;j++){
   const x=56+j*8.5
   box(x,.0485,(north+south)/2,.023,.002,south-north,0x958f82)
  }
  for(const z of [-94.2,-86.4])box(69.9,.0485,z,47.9,.002,.026,0x999589)
  for(const x of [49.25,87.05]){
   box(x,.051,-84.25,1.33,.009,.27,0x606564)
   for(let i=0;i<24;i++)box(x-.615+i*.053,.057,-84.25,.027,.005,.237,0x919493)
  }
 },true)
 for(const [x,z] of benchesEast31)shade5(campus,x,.053,z,2.64,1.07,.45)
 stoneBell22()
}
function blueCorner22(o,H,D,W){
 const a=campusLayout.zhiyuanSteps.west
 const g=group5(o,-W+a.offset,0,-D-a.extension,pi)
 g.name='惠然堂 · 钴蓝玻璃楼梯间'
 const mirror=tex5('tx-蓝色楼梯玻璃22',256,1024,(a,w,h)=>{
  const grad=a.createLinearGradient(0,0,w*.55,h)
  for(const [k,c] of [[0,'#4575ae'],[.16,'#112852'],[.38,'#1b4891'],[.6,'#132d67'],[1,'#091b42']])grad.addColorStop(k,c)
  a.fillStyle=grad;a.fillRect(0,0,w,h)
  a.fillStyle='#c5efff30';a.fillRect(8,0,7,h);a.fillRect(227,0,12,h)
  for(let i=0;i<13;i++){a.fillStyle=i%3?'#06102d53':'#bacde51c';a.fillRect(0,i*86,w,41)}
  a.fillStyle='#92c1e42c';a.beginPath();a.moveTo(0,0);a.lineTo(156,0);a.lineTo(106,h);a.lineTo(0,h);a.fill()
 })
 batch5(g,()=>{
  const h=H-.366
  box(0,h/2+.47,-.187,1.736,h,.387,0x213b62)
  const panes=patch21(g,'惠然堂 · 蓝玻璃分格',mirror)
  panes.plane(3,24,(u,v,i,j,out)=>out((u-.5)*1.462,.47+h*v,.039,0xffffff,1,u,v))
  panes.end()
  box(0,3.641,1.391,3.68,.38,2.899,0xe7e7e3)
  box(0,3.84,1.39,3.766,.053,2.991,0xc3c5c0)
  for(let s of wings5){
   box(s*a.postZ,1.873,a.postRun,.311,3.76,.317,0x464948)
   box(s*a.postZ,3.883,a.postRun+.004,.315,.926,.322,0x464948)
   for(let z of [.798,2.13])cyl(s*.911,3.443,z,.099,.09,.019,0xf8f8ea,12)
  }
  for(const s of wings5){
   box(s*.832,h/2+.472,.012,.189,h+.274,.401,0xe7e7df)
   box(s*.721,h/2+.47,.062,.043,h,.067,0x7b91a8)
  }
  for(let j=0;j<=8;j++)box(0,.47+j*h/8,.066,1.468,.043,.072,0x8cacc9)
  box(0,h+.551,.032,1.912,.163,.53,0xeeefeb)
  box(0,.265,-.04,2.093,.527,.551,0xa9a8a2)
  for(let i=0;i<a.steps;i++){
   let y=F25.base-i*a.rise
   box(0,y*.5,.124+i*a.tread,2.413,y,a.tread+.001,0xb3b2b2)
   box(0,y-.019,.124+i*a.tread,2.44,.043,a.tread+.006,0xe3ded8)
  }
 },true)
}
function stoneBell22(){
 const bellSite=campusLayout.zhiyuanSteps.bell
 const g=group5(campus,bellSite.x,bellSite.base,bellSite.z,.43)
 g.name='致远楼前 · 莲瓣座校园钟'
 const body=tex5('石钟回纹22',1024,512,(a,w,h)=>{
  a.fillStyle='#a16553';a.fillRect(0,0,w,h);grain5(a,w,h,seeded4(325),31)
  for(let i=0;i<8;i++){
   const x=i*128
   for(const [v,c] of [[2,'#f2bca1'],[0,'#703f35']]){
    a.strokeStyle=c;a.lineWidth=2.3;a.strokeRect(x+5+v,106+v,118,226);a.strokeRect(x+16+v,132+v,96,175)
    for(let j=0;j<4;j++){const u=x+32*j+v;a.beginPath();a.moveTo(u,65);a.lineTo(u+29,65);a.lineTo(u+29,89);a.lineTo(u+8,89);a.lineTo(u+8,72);a.lineTo(u+20,72);a.lineTo(u+20,81);a.stroke()}
    for(let j=0;j<4;j++){a.beginPath();a.moveTo(x+v,350+21*j);a.lineTo(x+64+v,385+21*j);a.lineTo(x+128+v,350+21*j);a.stroke()}
    ink5(a,'凤城一中'[i%4],x+64+v,218+v,64,c,90,'"Songti SC",serif')
   }
  }
 })
 const surf=patch21(g,'石钟 · 阴刻纹带',body)
 surf.plane(64,12,(u,v,i,j,out)=>{
  const t=u*tau,R=.51+.074*(1-v)**2
  out(R*sin(t),.343+v*.789,R*cos(t),0xffffff,1,u,v)
 });surf.end()
 batch5(g,()=>{
  cyl(0,.097,0,.849,.9,.194,0xbeb5a9,36)
  cyl(0,.267,0,.612,.619,.137,0x7b4335,36)
  for(let i=0;i<22;i++){
   const a=tau*i/22
   add(balls[1],.589*sin(a),.283,.589*cos(a),.088,.089,.105,0x975c4c,a,.23)
  }
  for(const [r,y] of [[.614,.351],[.581,.418],[.517,1.119],[.497,1.171]])cyl(0,y,0,r,r+.005,.031,0x854b3f,48)
  cyl(0,1.209,0,.394,.513,.163,0xaa705d,48)
  cyl(0,1.314,0,.185,.392,.048,0xb9806b,48)
  cyl(0,1.34,.226,.103,.101,.009,0x452925,20)
  for(const s of wings5)rod5(s*.136,1.333,0,s*.087,1.534,0,.047,0x754233)
  rod5(-.093,1.54,0,.093,1.54,0,.047,0x804839)
 },true)
 shade5(campus,bellSite.x,bellSite.base,bellSite.z,2.55,2.55,.5)
}

function site5(){
 for(let b of [M5,F15,F25,F35,T5])outside5(b)
 eastJoint31();roofsEast31()
 paving5(campus,91.96,.034,-63.38,6.16,49.88,'asphalt')
 paving5(campus,93.95,.035,-108.46,4.72,27.1,'asphalt')
 paving5(campus,39.76,.034,-62.8,5.87,34.2,'path')
 paving5(campus,48.26,.035,-62.77,11.26,35.72,'path')
 for(let side of wings5){
  box(91.96+3.08*side,.063,-57.75,.112,.073,37.77,0xbdbbb2)
  box(39.76+2.91*side,.071,-62.8,.12,.118,34.2,0xc8c4b4)
 }
 for(let i=0;i<7;i++){
  let x=48.05+6.35*i
  box(x,.106,-37.66,2.35,.136,1.32,0x79714b)
  for(let s of wings5){
   box(x,.16,-37.66+s*.691,2.54,.213,.09,0xb2afa4);box(x+1.212*s,.16,-37.66,.094,.21,1.411,0xafaa9f)
  }
  bed43(x,.178,-37.66,2.11,1.16)
  let r=seeded4(i+133)
  for(let t=0;t<45;t++)box(x+2.11*(r()-.5),.055,-36.93+r()*.92,.123,.009,.091,t%2?0xeaae30:0xffcc42,r()*pi)
 }
 forecourt22()
 for(const [X,Z] of lampsEast31){
   wall(X,Z,.17,.17)
   cyl(X,1.954,Z,.067,.117,3.92,0x384047)
   for(let k of [-1,0,1]){
    rod5(X,3.41,Z,X+.416*k,3.903-.273*Math.abs(k),Z,.05,0x4f4841)
    cyl(X+.416*k,3.91-.273*Math.abs(k),Z,.106,.221,.214,0x827152)
    ball(X+.416*k,4.176-.273*Math.abs(k),Z,.227,.279,.227,0xffefc7,1)
   }
 }
 box(21,.056,-68,1.31,.137,1.31,0x66533b)
 for(let s of wings5){box(21+.68*s,.081,-68,.074,.172,1.41,stone);box(21,.081,-68+.68*s,1.41,.172,.073,stone)}
 let r=seeded4(911)
 for(let [x,y,z,a] of amulets5){
  let L=.082+r()*.225,S=.87+r()*.25,Y=y-L-.103*S,rot=a+r()*1.44
  rod5(x,y,z,x,Y+.097*S,z,.0049,0xc52317,5)
  box(x,Y,z,.11*S,.195*S,.014,0xdc151f,rot)
  box(x,Y+.097*S,z,.073*S,.018,.014,0xde2024,rot)
  let dx=.009*sin(rot),dz=.009*cos(rot)
  for(let j=-1;j<=1;j++)box(x+dx,Y+j*.043,z+dz,.022,.024,.004,0xf6a139,rot,0,.78)
  rod5(x,Y-.09,z,x,Y-.207,z,.0067,0xc32919,5);cyl(x,Y-.204,z,.009,.016,.06,0xcb2f18,5)
 }
 flush()
}


function cladding6(o,b){
 // World-space reflection, building-space masonry, window and soffit shading.
 const s=new T.MeshLambertMaterial({vertexColors:T.VertexColors})
 s.onBeforeCompile=function(sh){
  sh.uniforms.normal27=finish27.U.normal27;sh.uniforms.nightClad15=climate15.night15;sh.uniforms.cSky={value:window.skyMap4}
  sh.uniforms.surfaceNoise={value:fibres6()}
  sh.uniforms.cEvening=ambience6.phase
  sh.uniforms.geometry6={value:new T.Vector4(b.base,b.H,b.w,b.d)}
  sh.vertexShader='varying vec3 local6,world6,norm6;\n'+sh.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
  world6=(modelMatrix*vec4(position,1.)).xyz;norm6=mat3(modelMatrix)*normal;local6=position;`)
  sh.fragmentShader='varying vec3 local6,world6,norm6;uniform sampler2D normal27,cSky,surfaceNoise;uniform float cEvening,nightClad15;uniform vec4 geometry6;\n'+sh.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
   vec3 N6=normalize(norm6),I6=normalize(world6-(-viewMatrix[3].xyz*mat3(viewMatrix)));
   vec3 paint=diffuseColor.rgb;
   vec2 D6=abs(N6.y)>.5?local6.xz:(abs(local6.x)*2.>=geometry6.z-.1?local6.zy:local6.xy);
   vec3 grain6=texture2D(surfaceNoise,D6*vec2(.62,.21)).rgb;
   float view6=length(world6-(-viewMatrix[3].xyz*mat3(viewMatrix))),row6=mod(local6.y-geometry6.x,geometry6.y);
   float axis6=(geometry6.z-.37)/12.;
   float u6=abs(fract(local6.x/axis6)-.5);
   float bay6=1.-smoothstep(.377,.423,u6);
   float porch6=(1.-smoothstep(3.15,4.,abs(local6.x)))*step(geometry6.w*.5-.22,local6.z);
   float frame6=1.-smoothstep(.013,.092,abs(local6.z-geometry6.w*.5));
   if(paint.b>paint.r+.086&&paint.b>paint.g+.023){
     vec3 ray6=reflect(I6,N6);
     vec2 sky6=vec2(.5+atan(ray6.z,ray6.x)*.159155,.5+asin(clamp(ray6.y,-1.,1.))*.31831);
     vec3 day6=texture2D(cSky,sky6).rgb;
     float crown6=smoothstep(-.085,.17,ray6.y-.093*texture2D(surfaceNoise,sky6*vec2(24.,5.)).r);
     day6=mix(vec3(.14,.207,.193)+grain6.r*.076,day6,crown6);
     float fres6=pow(1.-abs(dot(N6,I6)),3.);
     float vertical6=pow(abs(sin(D6.x*46.+.39*grain6.b)),2.)*smoothstep(.36,.5,paint.g);
     vec3 curtain6=paint*.79+vertical6*.146*(1.-smoothstep(12.,48.,view6));
     paint=mix(curtain6,day6*vec3(.698,.769,.854),.409+.415*fres6);
     paint*=.711+.289*smoothstep(.0,.3,abs(row6-2.675));
     float lit6=smoothstep(.12+.12*floor(local6.y/geometry6.y),.23+.12*floor(local6.y/geometry6.y),cEvening);
     float litBay=fract(sin(dot(floor(vec2(D6.x/2.4,local6.y/geometry6.y)),vec2(127.1,311.7)))*43758.5);
     lit6*=mix(1.,step(.34,litBay),nightClad15);
     paint=mix(paint,vec3(1.38,1.056,.65)*(.64+paint.g*.85),lit6*step(.355,paint.g)*.75);
   }else if(paint.g>.54&&abs(N6.y)<.62){
     float close6=1.-smoothstep(26.,62.,view6);
     vec2 lattice6=abs(fract(D6/vec2(.804,.79)+.5)-.5);
     float joint6=1.-smoothstep(.002,.011+view6*.00039,min(lattice6.x,lattice6.y));
     float block6=texture2D(surfaceNoise,floor(D6/vec2(.804,.79))*.0548).r;
     float drip6=texture2D(surfaceNoise,D6*vec2(.536,.061)).r;
     vec3 mineral27=texture2D(normal27,D6*vec2(.53,.19)).rgb;
     float weep27=smoothstep(.48,.68,drip6*.53+.47*mineral27.b);
     float rain27=weep27*exp(-abs(row6-.76)*1.91)+.38*smoothstep(.6,.79,mineral27.b);
     paint*=1.+.175*(mineral27.r-.5)*close6-joint6*.13*close6;
     paint-=vec3(.103,.114,.117)*rain27*close6;
     paint*=1.-.18*exp(-max(.0,local6.y)*2.)*(.52+weep27);
     paint*=1.+(grain6.r-.5)*.108+(block6-.5)*.077-joint6*.181*close6;
     paint-=smoothstep(.48,.9,drip6)*.096*exp(-abs(row6-.816)*1.95);
     paint*=1.-.154*exp(-abs(row6-.887)*12.)*bay6-.072*exp(-abs(row6-.085)*6.);
     paint*=1.-.183*exp(-max(.0,local6.y)*1.541);
     paint*=1.-.196*porch6*frame6*(1.-smoothstep(3.27,4.11,local6.y));
   }
   diffuseColor.rgb=paint;`)
 }
 o.traverse(q=>{
  if(!q.isMesh)return
  if(q.material.isMeshLambertMaterial&&!q.material.map&&q.material.vertexColors===T.VertexColors)q.material=s
  else if(q.material.map&&!q.material.transparent&&q.material.isMeshBasicMaterial){
   q.material=new T.MeshLambertMaterial({map:q.material.map,side:T.DoubleSide})
   q.receiveShadow=true
  }
 })
 for(let e of wings5){
  for(let j=0;j<5;j++)shade5(o,(j-2)*b.w/5,.047,e*b.d/2,b.w*.51,4.4,.27)
  shade5(o,e*b.w/2,.049,0,3.75,b.d*1.5,.34)
 }
 shade5(o,0,.052,b.d/2+1.05,12.1,7.9,.51)
}


;
'use strict'
const pottery5=0xf6f5ee, dado5=0xcebda6,walnut5=0x47231d,iron5=0x778281
const daylight5=new T.MeshBasicMaterial({color:0xfaffff})
function window5(){return window6()}
function ceiling5(o,x,z,l,h=2.991){
 box(x,h+.027,z,l,.073,.254,0xbbc2be)
 for(const j of [-1,0,1]){
  const bulb=new T.Mesh(cache['tube13'+l]||(cache['tube13'+l]=new T.CylinderBufferGeometry(.019,.019,l-.082,10)),daylight5)
  bulb.position.set(x,h-.044,z+.077*j);bulb.rotation.z=pi/2;o.add(bulb)
 }
 for(let j of [-1,0,1])box(x,h-.024,z+j*.081,l-.041,.025,.012,0xe7e5d7)
}
function medallion5(o,x,y,z,w,h,angle,label){
 const m=tex5('placard-'+label,128,512,(a,W,H)=>{
  let g=a.createLinearGradient(0,0,W,H);g.addColorStop(0,'#183070');g.addColorStop(1,'#071b44');a.fillStyle=g;a.fillRect(0,0,W,H)
  a.strokeStyle='#adafbd';a.lineWidth=4;a.strokeRect(1,1,126,510)
  ;[...label].forEach((c,j)=>ink5(a,c,64,23+(j+.5)*462/label.length,Math.min(89,410/label.length),'#fffdf4',102,'"Songti SC","STSong",serif',800))
 })
 face5(o,x,y,z,w,h,m,angle)
}
function flag5(){
 return tex5('flag',384,512,(g,W,H)=>{
  function tri(p,c){
   g.beginPath();g.moveTo(22+p,24+p);g.lineTo(W-22-p,24+p);g.lineTo(W/2,H-30-2.6*p);g.closePath();g.fillStyle=c;g.fill()
  }
  tri(0,'#e89922');tri(10,'#ffcd51');tri(15,'#99091a')
  let gr=g.createLinearGradient(0,0,W,0);gr.addColorStop(0,'#820717');gr.addColorStop(.55,'#bd1926');gr.addColorStop(1,'#930912');tri(19,gr)
  for(let i=0;i<102;i++){
   g.fillStyle=i%2?'#ffc54b':'#e7a029';g.fillRect(24+3.29*i,26,2,26+(i%4)*3)
   for(let s of wings5)g.fillRect(W/2+s*(169-1.655*i),33+4.44*i,3,15+i%7)
  }
  ink5(g,'优     秀',192,98,48,'#ffcf5c',227)
  ;[...'标准化教室'].forEach((t,i)=>ink5(g,t,192,153+48*i,46,'#ffe583',56,'"Songti SC", serif',800))
 },true)
}
function classScreen5(m){
 return tex5('smart'+(m.studyID19||m.label),512,320,()=>{})
}
// Door leaf pivots on its left stile when viewed from the corridor.
// The narrow light and the fixed transom remain independent panes.
function doorLeaf23(L,glass){
 const leaf=prefab5('枣红漆 · 四格竖窗门',g=>{
  const slot=.159,x=-.689,red=0x983f36
  box(-L/2,.403,0,L,.774,.061,red)
  box(-L/2,1.963,0,L,.266,.061,red)
  for(const s of wings5){
   const end=s>0?0:-L,e=x+s*slot/2
   box((end+e)/2,1.31,0,Math.abs(end-e),1.04,.061,red)
   for(const [u,y,w,h] of [[-.31,1.72,.244,.268],[-.31,1.152,.244,.582],[-.31,.418,.244,.46],[x,.418,.212,.46],[x,1.31,slot+.047,1.084]]){
    for(const k of wings5){
     const color=k*s>0?0xbf6251:0x6d2725
     box(u+k*w/2,y,s*.037,.027,h+.024,.026,color)
     box(u,y+k*h/2,s*.037,w-.016,.027,.025,k>0?0xc27260:0x762827)
     box(u+k*(w/2+.021),y,s*.032,.012,h+.046,.013,0x732323)
     box(u,y+k*(h/2+.021),s*.032,w+.054,.012,.013,0x732323)
    }
   }
   rod5(-L+.114,.809,.031*s,-L+.114,.809,.058*s,.035,0xd7c5ad,14)
   box(-L+.114,.806,.06*s,.006,.022,.004,0x53352e)
  }
  face5(g,x,1.31,0,slot,1.04,glass).name='教室门 · 竖窗'
  for(const y of [.38,1.05,1.795])cyl(.006,y,0,.018,.018,.19,0xb77054,8)
 })
 leaf.name='枣红漆 · 四格竖窗门'
 leaf.traverse(q=>{if(q.material===vcol5)q.material=cache.red23??=new T.MeshPhongMaterial({vertexColors:T.VertexColors,emissive:0x32100c,specular:0x71413b,shininess:41})})
 return leaf
}
function pull23(){
 const pull=prefab5('银色弧形拉手',()=>{
  for(const s of wings5){
   rod5(0,-.038,.108*s,0,.269,.108*s,.016,0xe0e1df,10)
   for(let k of wings5){
    let y=k>0?.269:-.038
    for(let i=0;i<4;i++){
     let a=pi*i/8,b=pi*(i+1)/8
     rod5(0,y+k*.059*sin(a),s*(.049+.059*cos(a)),0,y+k*.059*sin(b),s*(.049+.059*cos(b)),.0165,0xd2d4d0,8)
    }
    rod5(0,y+k*.059,.028*s,0,y+k*.059,.054*s,.025,0x9f9d92,10)
   }
  }
 })
 pull.traverse(q=>{if(q.material===vcol5)q.material=cache.chrome23??=new T.MeshPhongMaterial({vertexColors:T.VertexColors,specular:0xffffff,shininess:55,emissive:0x393939})})
 return pull
}
function honors23(o,m){
 const x=m.u-.947,wood=0x762e29
 for(const s of wings5){
  box(m.u+s*.553,1.319,-.123,.092,2.638,.054,wood)
  box(m.u+s*.578,1.328,-.151,.023,2.656,.018,0xb35a45)
  box(m.u,2.38+s*.232,-.121,1.203,.089,.058,wood)
 }
 const mat=tex5('状元风采23',512,1024,(a,w,h)=>{
  const gold='#ffd381',font=undefined
  const grad=a.createLinearGradient(0,0,w,0)
  for(const [t,c] of [[0,'#af3727'],[.12,'#eb7b30'],[.5,'#b53d24'],[.85,'#f39543'],[1,'#b8341c']])grad.addColorStop(t,c)
  function shield(k,dy,c){
   a.fillStyle=c;a.beginPath();a.moveTo(k,0);a.lineTo(w-k,0);a.lineTo(w-k,dy-161)
   a.bezierCurveTo(w-k,dy-36,319,dy-110,256,dy)
   a.bezierCurveTo(192,dy-110,k,dy-36,k,dy-161);a.fill()
  }
  shield(5,1022,grad);shield(5,954,'#87211e');shield(20,944,gold);shield(26,930,'#942820')
  const text=(t,x,y,n,m)=>ink5(a,t,x,y,n,gold,m,font,800)
  text('厚积薄发的一家人',256,79,46,419)
  text('状 元 风 采',256,354,62,331)
  text('拼在平时　赢在高考',256,834,33,351)
  ;['日新月异是金','名列前茅是银'].forEach((t,j)=>[...t].forEach((v,i)=>text(v,58+j*396,310+59*i,32,43)))
  // Tiny illustrated school portraits, shared by all classrooms.
  function portrait(x,y,r,i){
   a.save();a.translate(x,y);a.scale(r,r)
   a.fillStyle='#53191a';a.fillRect(-45,-46,94,101)
   a.fillStyle='#fff2cd';a.fillRect(-45,-48,90,97)
   a.fillStyle=i%3?'#abbec2':'#c9b4a4';a.fillRect(-41,-44,82,89)
   const oval=(u,v,b,c,col)=>{a.fillStyle=col;a.beginPath();a.ellipse(u,v,b,c,0,0,tau);a.fill()}
   oval(0,-10,23,i%2?29:25,'#38232a')
   oval(0,-5,18,21,'#ebbd97');oval(-5,-22,16,7,'#38232a')
   for(const s of wings5)oval(s*7,-5,1.6,1.3,'#543430')
   a.fillStyle=i%3?'#244565':'#415b79';a.beginPath();a.moveTo(-37,45);a.quadraticCurveTo(0,-14,37,45);a.fill()
   a.fillStyle='#f7efe4';a.beginPath();a.moveTo(-13,18);a.lineTo(0,39);a.lineTo(13,18);a.fill();a.restore()
  }
  portrait(256,212,1.68,0)
  for(let j=1;j<=4;j++)for(let i=0;i<j;i++)portrait(256+(i-(j-1)*.5)*102,350+100*j,.89,i+j)
 },true)
 face5(o,x,1.562,-.172,.667,1.379,mat,pi).name='状元风采'
 rod5(x-.366,2.267,-.165,x+.366,2.267,-.165,.022,0xe6a34a,10)
 for(const s of wings5)ball(x+s*.37,2.267,-.165,.033,.033,.033,0xe8b557)
}
function badge5(m,o){
 let u=m.u,w=m.door,b=m.b
 if(m.kind==='bed'){
  box(u,2.361,-.106,.587,.248,.057,0xa29276)
  text5(o,m.label,u,2.359,-.137,.55,.206,'#fff9ec','#173d66',pi)
  return
 }
 let x=u+w*.5+.19
 o.userData.label7=m.label;prism7(o,x,2.244)
 if(m.kind!=='class')return
 honors23(o,m)
 let xp=u-w*.5-.203
 box(xp,2.461,-.097,.195,.325,.08,0x313847)
 medallion5(o,xp,2.461,-.141,.183,.303,pi,m.sub)
 const screen20=x+1.355,xf=(u+w*.5+1.143+m.w*.5-.363)/2
 banner211(o,u+w*.5+1.541)
 box(screen20,1.425,-.126,.629,.443,.089,0x202125);box(screen20,1.656,-.133,.123,.052,.072,0x222629)
 m.display20=face5(o,screen20,1.424,-.176,.568,.355,classScreen5(m),pi)
}
function divider5(o,m){
 if(m.kind==='lift')return landingWall20(o,m)
 const {w,d,u,door,b}=m,h=b.H-.13,H=h*.5,bed=m.kind==='bed',xl=-w*.5,xr=w*.5,L=u-door/2,R=u+door/2
 const part=(a,k,y1,y2,c)=>{if(k>a+.001)box((a+k)*.5,(y2+y1)*.5,0,k-a,y2-y1,.145,c)}
 box(0,h+.044,d/2,w,.115,d+.134,0xf4f3ef)
 box(xl+.04,H,d/2,.098,h,d,0xf2efea)
 box(xr-.04,H,d/2,.098,h,d,0xebe8e2)
 if(!bed)omit7(()=>box(0,H,d,w,h,.142,0xe5e2d9))
 for(let s of wings5){
  box(s*(w/2-.092),.582,d/2,.019,1.16,d,dado5)
  box(s*(w/2-.097),1.166,d/2,.024,.041,d,iron5)
  box(s*(w/2-.103),.074,d/2,.034,.144,d,0x787776)
 }
 for(let [a,k] of [[xl,L],[R,xr]]){
  part(a,k,0,1.17,pottery5);box((a+k)/2,.58,.074,k-a,1.16,.024,dado5)
  box((a+k)/2,.082,0,k-a,.16,.173,0x8b8987);box((a+k)/2,1.17,.087,k-a,.036,.021,iron5)
 }
 part(L,R,2.61,h,pottery5)
 part(xl,L,1.17,h,pottery5)
 if(bed){part(R,xr,1.17,h,pottery5)}
 else{
  let A=R+1.143,K=xr-.363
  part(R,A,1.17,h,pottery5);part(A,K,1.17,1.87,pottery5);part(K,xr,1.17,h,pottery5);part(A,K,2.641,h,pottery5)
  for(let q of [1.87,2.63]){
   box((A+K)/2,q,0,K-A+.104,.093,.213,0xbec6c9)
   box((A+K)/2,q+.017,-.117,K-A+.12,.083,.029,0xf8f8f4)
  }
  const J=(A+K)*.5,G=Math.min(.88,(K-A)*.28),V=(K-A-G)/2
  box(J,2.25,0,G,.78,.145,pottery5)
  for(let s of wings5){
   const x=J+s*(V+G)*.5
   for(let t of [-1,0,1])box(x+V*.5*t,2.25,0,.052,.76,.145,0xf3f4f2)
   face5(o,x,2.25,0,V,.76,glass5)
  }
  box((A+K)*.5,2.633,0,K-A,.04,.097,0xf7f4ea)

 }
 for(let x of [L,R]){
  box(x,1.298,0,.084,2.606,.215,walnut5);box(x,1.298,-.111,.041,2.606,.036,0x56332b)
 }
 for(let y of [2.144,2.615])box(u,y,0,door+.084,.089,.224,walnut5)
 face5(o,u,2.366,0,door-.066,.367,glass5)
 // Open leaf, fully recessed on the hinge side.
 omit7(()=>{
  box(L+.047,1.061,door/2+.048,.061,2.1,door-.041,walnut5)
  box(L+.081,1.558,door/2+.048,.02,.784,door-.181,0x647279)
  for(let y of [.326,.806])box(L+.079,y,door*.5+.048,.022,.383,door-.181,0x77432f)
  box(L+.128,1.01,door-.068,.144,.042,.185,0xd1ad67)
  for(let y of [.267,1.223,1.92])cyl(L+.046,y,.084,.017,.017,.096,0xe6c483)
 })
 if(!bed){
  const W=w-1.02,G=m.kind==='class'?(b===Q5?1.16:.943):.33,V=(W-G)/2
  box(0,1.84,d-.021,G,1.965,.233,0xe3e0d6)
  box(0,1.026,d-.148,G,.298,.044,dado5)
  box(0,1.165,d-.171,G,.044,.038,iron5)
  for(let s of wings5){
   let x=s*(G+V)/2
   face5(o,x,1.842,d-.095,V,1.899,window5(),pi).name=s>0?'paneR19':'paneL19'
   for(let j of (m.kind==="class"?[-1,1]:[-1,0,1]))box(x+j*V*.5,1.846,d-.129,.062,1.934,.11,0xe8ebec)
   for(let y of [.874,2.287,2.804])box(x,y,d-.127,V+.073,.067,.121,0xf5f5f4)
   box(x,.816,d-.143,V+.144,.101,.298,0xc6c4bc)
  }
  box(0,2.91,d-.304,w-.13,.069,.091,0xada69b)
 }else{
  wallDorm7(o,m)
 }
}
const glass5=new T.MeshBasicMaterial({color:0xeaf5fa,transparent:true,opacity:.043,side:T.DoubleSide,depthWrite:false})

glass5.name='无色透明玻璃'
function map5(){
 return tex5('map',768,384,(a,w,h)=>{
  a.fillStyle='#d8f1f5';a.fillRect(0,0,w,h);let r=seeded4(88)
  for(let j=0;j<25;j++){
   let x=r()*636,y=r()*298
   a.fillStyle=['#c4d79f','#e8c2a6','#cdbcd7','#f8db85'][j%4]
   a.beginPath()
   for(let i=0;i<12;i++)a.lineTo(x+cos(i*.524)*(28+68*r()),y+sin(i*.524)*(35+72*r()))
   a.fill()
  }
  for(let j=0;j<12;j++){a.fillStyle='#5c759144';a.fillRect(j*66,0,1,h);a.fillRect(0,j*33,w,1)}
  ink5(a,'地 理 园 地',648,341,25,'#406385')
 })
}
function class5(g,m){
 const w=m.w,d=m.d,h=m.b.H,r=seeded4(1211),X=-w/2,Z=d/2
 box(0,-.033,Z,w,.096,d,0xabaaa7)
 const half=2.28
 // Triple green sliding board, dais and chalk rail.
 box(X+.162,1.496,Z,.145,1.454,4.72,0x3f4141)
 for(let s of wings5){
  box(X+.245,1.492,Z+s*1.615,.071,1.337,1.334,0x1d4338)
  box(X+.25,1.49,Z+s*2.445,.13,1.412,.064,0xc4c1b5)
  box(X+.224,2.148,Z+s*2.57,.208,.392,.348,0x292d31)
  for(let i=0;i<5;i++)box(X+.329,2.046+.049*i,Z+s*2.57,.024,.018,.248,0x494d4f)
  box(X+.242,1.493+.699*s,Z,.151,.042,4.74,0xc8c9bf)
 }
 box(X+.31,.785,Z,.23,.042,4.739,0xbcbeb7)
 for(let j=0;j<4;j++)box(X+.353,.818,Z-1.98+j*.126,.027,.023,.084,j%2?0xffe68d:0xf7fbfa)
 omit7(()=>box(X+.244,1.531,Z,.1,1.314,1.938,0x24252d))
 for(let i=0;i<8;i++){
  let z=Z-(i-3.5)*.459+(i<4?.194:-.194)
  omit7(()=>box(X+.141,2.568,z,.082,.56,.398,0xb11818))
 }
 box(X+.82,.077,Z,1.38,.151,2.07,0xa99075)
 box(X+.82,.152,Z,1.397,.048,2.09,0xddc8a9)
 omit7(()=>{
 box(X+1.14,.594,Z,.474,.844,1.151,0xcccbc5)
 box(X+1.381,.64,Z,.021,.688,.639,0xd9d7cb)
 box(X+1.14,1.05,Z,.555,.098,1.24,0xe0e1d7)
 box(X+1.094,1.125,Z,.281,.067,.46,0x424441)
 box(X+1.23,1.253,Z,.039,.279,.438,0x4b5058,0,0,-.25)
 for(let i=0;i<7;i++)box(X+1.086,1.121+i*.012,Z-.479,.222,.01,.173,i%3?0xfffce3:0x359087)
 })
 box(-X-.13,1.689,Z,.078,1.307,3.81,0x4e433d)
 box(-X-.174,1.69,Z,.024,1.236,3.716,0x274b3d)
 paperLife6(g,m,X,Z,seeded4(641))
 for(let u of [-1,1]){
  box(u*.236*w,h-.244,Z,.038,.053,d-.3,0x818288)
  box(u*.263*w,h-.12,Z,.16,.153,d,0xdbdad4)
 }
 for(let j=0;j<3;j++)for(let v of [1.09,3.12,5.154]){
  let x=(j-1)*w*.314
  ceiling5(g,x,v,1.44,h-.39)
  for(let q of wings5)rod5(x+.483*q,h-.17,v,x+.483*q,h-.347,v,.009,0x717476)
 }
 for(let k of [-1,0,1]){
  box(k*2.1,h-.157,.584,.992,.083,.38,0xc7c9c4)
  for(let i=0;i<6;i++)box(k*2.1,h-.201,.476+.044*i,.903,.017,.021,0x484e52)
 }
 // Paired birch desks. Separate edges, undershelves, steel legs, stacked
 // textbooks and open exercise books are merged once per school.
 let space=rowGap20(w)
 for(let row=0;row<7;row++)for(let col=0;col<6;col++){
  let x=X+deskFront212+row*space,z=Z+deskAcross212(col)
  const width=.624
  let drift=(r()-.5)*.046;z+=drift;x+=(r()-.5)*.027
  omit7(()=>{
  box(x,.761,z,.428,.043,width-.005,0xb8824e)
  box(x,.783,z,.418,.007,width-.015,[0xd6a26e,0xc69365,0xe3ab73,0xdab485][(row*7+col)%4])
  for(let k of wings5){
   box(x+k*.213,.778,z,.008,.007,width-.009,0xdbac79,0,0,-k*.76)
   box(x-.029,.547,z+k*.212,.309,.025,.121,0xeee6d3,0)
  }
  box(x-.207,.581,z,.033,.321,width-.015,0xba8453)
  box(x,.5,z,.397,.036,.586,0xbd925f)
  let wobble=(r()-.5)*.08
  box(x+.32,.437,z,.305,.041,.452,0xa8794b,wobble)
  box(x+.445,.739,z,.034,.242,.447,0xb78d5e,0,0,-.085)
  for(let k of wings5){
   box(x-.131,.367,z+k*.272,.035,.709,.036,0x484d50)
   box(x+.131,.367,z+k*.272,.035,.709,.036,0x505454)
   box(x,.057,z+k*.272,.412,.057,.046,0x343838)
   box(x+.432,.429,z+k*.179,.032,.82,.028,0x40464b)
   box(x+.193,.22,z+k*.179,.029,.435,.029,0x515758)
  }
  })
  let tone=[0x94afba,0x618b9e,0xc86759,0xeaba57,0x719478,0xc4bc9c]
  const pattern=(row*17+col*11+row*col*3)%13
  if(pattern===1||pattern===8||row===6&&col===2)snacks18(x,z,row,col)
  else omit7(()=>snacks18(x,z,row,col))
  let top=.789,side=col%2?1:-1
  for(let j=0,n=1+Math.floor(r()*7),show=Math.min(n,[0,1,2,0,4,2,0,1,2,1,3,0,5][pattern]);j<n;j++){
   if(row===6&&col===2)break
   let a=r()*.26-.13,u=x-.064+.018*r(),v=z+side*.189+r()*.02
   const slab=()=>{box(u,top+.014,v,.274,.029,.202,0xebe3cf,a)
   box(u,top+.031,v,.279,.006,.209,tone[(j+row+col)%6],a)}
   if(j<show)slab();else omit7(slab)
   top+=.034
   if(j===show-1)book7(g,u,top+.0034,v,a,row+col*3)
  }
  box(x+.031,.801,z-side*.076,.268,.019,.32,0xf3f0da,r()*.123)
  for(let t=0;t<5;t++)box(x-.043+t*.027,.812,z-side*.153,.002,.002,.11,0xa6a7aa)
  box(x+.023,.824,z+.021,.164,.012,.011,col%3?0x284673:0xaa3931,.26)
  box(x+.084,.825,z+.005,.043,.013,.012,0x35383e,.26)
  if(r()>.49)omit7(()=>box(x+.294,.687,z+.041,.19,.422,.331,tone[(col+row)%6],0,0,.124))

 }
}
const shelfFont20='"Kaiti SC","STKaiti","KaiTi","Songti SC","FangSong",serif'
const stackTitle20=[
 ['语文','古诗研读','散文选读','汉字寻根','阅读笔记','书信集','山水行记'],
 ['数学','解析几何','数列拾趣','不等式','概率初步','函数图象','向量与圆'],
 ['英语','英语阅读','校园英语','英文写作','词根手册','短篇选读','晨读文选'],
 ['物理','光与色','力学入门','电路实践','宇宙剪影','运动研究','光学实验'],
 ['化学','化学实验','元素周期','晶体结构','离子反应','实验手记','有机材料'],
 ['生物','细胞世界','植物图鉴','鸟类观察','种子日记','生态系统','生命科学'],
 ['政治','经济生活','公共参与','思维方法','社会调查','文化漫步','实践笔记'],
 ['历史','地方志','史料研读','文明对话','近代风云','城镇记忆','东北旧事'],
 ['地理','等高线','风与云','地理考察','河流地貌','地球地图','自然地理']
]
function spineAtlas20(){
 return tex5('六层 · 九科馆藏书脊',2048,1024,(a,w,h)=>{
  const palette=['#1c5455','#994b32','#e1c689','#26466c','#743b36','#5e734f','#7d5a38','#d2c9a3','#aac0ba','#394044','#bd792e','#e8c99f']
  const r=seeded4(72)
  for(let j=0;j<128;j++){
   const x=j%32*64,y=Math.floor(j/32)*256
   a.save();a.translate(x,y)
   const id=j%9,s=(j*7+Math.floor(j/9)*8)%12,txt=stackTitle20[id][Math.floor(j/9)%7],light=[2,7,8,11].includes(s)
   const W=light?'#263c44':'#f8e8b7',K=palette[s]
   a.fillStyle=K;a.fillRect(0,0,64,256)
   a.fillStyle='#1d1a2377';a.fillRect(0,0,6,256);a.fillRect(60,0,4,256)
   a.fillStyle='#fff9ec26';a.fillRect(7,1,6,253)
   if(j%4===2){a.fillStyle=W;a.fillRect(13,24,38,132)}
   for(let n=0;n<txt.length;n++)ink5(a,txt[n],32,44+n*25,22,j%4===2?K:W,34,shelfFont20,600)
   a.fillStyle=W
   for(const y of [13,18,176,237])a.fillRect(11,y,42,j%2?2:3)
   a.fillStyle='#e7ddbc';a.fillRect(10,189,44,33)
   ink5(a,'F-'+(55+j),32,200,13,'#2e3438',36,'serif')
   a.fillStyle='#393b3b'
   for(let i=14;i<50;i+=1+Math.floor(r()*4))a.fillRect(i,208,1+r(),9)
   a.restore()
  }
  grain5(a,w,h,r,16)
 })
}
function libraryRoom20(g,m){
 const R=seeded4(88131),wood=0x885236,edge=0xbc8553,dark=0x492c20,bronze=0xaf8e54
 const positions=[],uv=[],tri=[]
 function spine(x,y,z,w,h,depth,id,side){
  const U=id%32,V=Math.floor(id/32),front=x+side*(depth+.002)
  const base=positions.length/3
  for(const [t,k] of [[0,0],[1,0],[1,1],[0,1]]){
   positions.push(front,y+h*k,z+side*(.5-t)*w)
   uv.push((U+.016+t*.968)/32,1-(V+.015+(1-k)*.97)/4)
  }
  tri.push(base,base+1,base+2,base,base+2,base+3)
 }
 for(let j=0;j<3;j++){
  const x=-1.33+j*1.76
  box(x,.132,3.635,.462,.206,3.91,dark)
  for(let i=0;i<=6;i++){
   const y=.259+.355*i
   box(x,y,3.63,.532,.046,3.986,wood)
   for(let s of wings5)box(x+.265*s,y+.003,3.631,.018,.021,3.992,edge)
  }
  box(x,2.435,3.631,.546,.088,4.002,dark)
  for(let n=0;n<4;n++)box(x,1.289,1.65+1.32*n,.535,2.347,.054,wood)
  for(let bay=0;bay<3;bay++){
   const k=j*3+bay,center=2.31+bay*1.32
   const label=tex5('藏书索引'+k,512,64,(a,W,H)=>{
    a.fillStyle='#23514b';a.fillRect(0,0,W,H)
    ink5(a,'0'+(k+1)+'   /   '+[...stackTitle20[k][0]].join(' ')+'      '+disciplines20[k][1],256,32,34,'#fff2ce',408,shelfFont20,600)
   })
   for(let s of wings5)face5(g,x+s*.275,2.439,center,.88,.093,label,s*pi*.5)
   for(let row=0;row<6;row++){
    let low=.283+row*.355,z=center-.612
    const tint=[0x59543e,0x795637,0x2a5146,0x423932,0x15313a,0x923332]
    while(z<center+.493){
     const width=Math.min(.123,center+.607-z,.058+R()*.042),height=.226+R()*.078,depth=.19+R()*.042
     const offset=z+width/2,id=k+9*Math.floor(R()*14)
     box(x,low+height/2,offset,depth*2-.006,height,width-.003,tint[row])
     box(x,low+height-.007,offset,depth*2-.013,.015,width-.011,0xe5d3b2)
     for(let s of wings5)spine(x,low,offset,width-.0005,height,depth,id,s)
     z+=width+.0006
    }
   }
  }
  for(let t=0;t<4;t++)box(x-.011+t*.006,.82+.048*t,1.473,.306,.039,.213,[0x814630,0xd6b97a,0x3b6451,0x503f34][t])
  box(x,.786,1.537,.462,.031,.214,wood)
  const index=tex5('柜头导览'+j,256,384,a=>{
   a.fillStyle='#294541';a.fillRect(0,0,256,384)
   a.strokeStyle='#cac284';a.lineWidth=3;a.strokeRect(11,11,234,362)
   ink5(a,'NO.  0'+(j+1),128,61,38,'#f5dd9c',188,'serif',500)
   for(let n=0;n<3;n++)ink5(a,'0'+(3*j+n+1)+'   '+stackTitle20[j*3+n][0],128,131+n*74,38,'#f7ebd3',185,shelfFont20)
  })
  box(x,1.575,1.578,.451,.673,.104,dark)
  face5(g,x,1.575,1.521,.431,.649,index,pi)
 }
 const geo=new T.BufferGeometry()
 geo.addAttribute('position',new T.Float32BufferAttribute(positions,3));geo.addAttribute('uv',new T.Float32BufferAttribute(uv,2))
 geo.setIndex(tri);geo.computeBoundingSphere()
 const mesh=new T.Mesh(geo,spineAtlas20());mesh.name='九科书脊与索书号';g.add(mesh)
 // A long reading desk against the west wall leaves a continuous centre aisle.
 const x=-3.175
 box(x,.754,3.454,.717,.068,3.477,wood)
 box(x,.789,3.454,.703,.009,3.471,edge)
 for(let v of [1.752,3.006,4.087,5.125]){
  box(x,.402,v,.653,.71,.068,dark)
  box(x+.018,.132,v,.661,.038,.097,bronze)
 }
 const globe=new T.SphereBufferGeometry(1,14,9)
 for(let j=0;j<3;j++){
  const z=[2.224,3.461,4.68][j]
  for(let s of wings5)for(let v of wings5)box(-2.488+s*.185,.23,z+v*.172,.044,.456,.048,dark,0,.021*v,-.067*s)
  box(-2.501,.452,z,.468,.073,.476,wood);box(-2.51,.494,z,.444,.021,.448,0x3d5c47)
  for(let s of wings5)box(-2.294,.663,z+s*.197,.044,.52,.048,dark)
  for(let k=0;k<3;k++)box(-2.293,.746+k*.084,z,.056,.067,.419,wood)
  const X=x-.183,Z=z-.332
  cyl(X,.811,Z,.087,.103,.034,0x564337,22);cyl(X,.942,Z,.012,.016,.266,bronze,12)
  add(globe,X,1.087,Z,.023,.023,.023,0xd8a653)
  box(X+.077,1.082,Z,.179,.017,.019,bronze,0,0,-.158)
  add(globe,X+.169,1.075,Z,.104,.081,.176,0x1d6754)
  add(globe,X+.169,1.04,Z,.097,.064,.161,0xfce0a9)
  for(let n=0;n<5;n++)box(x-.073,.81+.035*n,z+.366,.266,.031,.186,[0xddd2a1,0x435137,0xcb864a,0x734133,0x293d4e][n])
  box(x,.806,z,.254,.024,.387,0xece1cf);box(x,.821,z,.253,.007,.011,0xad8d67)
  for(let s of wings5)for(let v=0;v<12;v++)box(x-.095+v*.017,.819,z+s*.094,.004,.002,v%3?.155:.12,0x88857c)
 }
 const art=tex5('阅览格言20',1024,160,(a,w,h)=>{
  a.fillStyle='#f2e0b7';a.fillRect(0,0,w,h)
  ink5(a,'开 卷 有 益    ·    静 心 致 远',512,80,68,'#253d37',943,shelfFont20)
 })
 box(-m.w/2+.167,1.848,3.436,.074,.406,2.437,wood)
 face5(g,-m.w/2+.214,1.848,3.436,2.363,.364,art,pi*.5)
}

function furniture5(g,m){
 let w=m.w,d=m.d,X=w/2
 if(m.kind==='lift')return readingLanding20(g,m)
 if(m.kind==='bed')return dorm7(g,m)
 paving5(g,0,.012,d/2,w,d,'room')
 ceiling5(g,0,d*.5,1.34,m.b.H-.196)
 if(m.kind==='water')return washroom19(g,m)
 if(m.kind==='press')return press19(g,m)
 if(m.kind==='office')return officeFittings19(g,m)
 if(m.kind==='library'){
  libraryRoom20(g,m)
 }else{
  for(let s of wings5)for(let j=0;j<3;j++){
   let x=s*(m.kind==='meeting'?.556:X*.53),z=1.734+j*1.59
   box(x,.762,z,1.11,.073,1.354,0x905e41);box(x,.381,z,.821,.713,1.106,0xa58868)
   const sense=m.kind==='meeting'?-s:s
   box(x-sense*.733,.447,z,.464,.092,.489,0x313d48);box(x-sense*.943,.737,z,.064,.59,.462,0x465563)
   for(let dx of [-.16,.16])for(let dz of [-.169,.169])box(x-sense*.733+dx,.212,z+dz,.031,.424,.031,0x4e585e)
   if(m.kind==='office'){
    box(x,.995,z,.09,.385,.636,0x24353a);box(x-.052*s,.998,z,.01,.327,.558,0x729daa)
    box(x,.867,z+.481,.316,.124,.213,0xf3ebce)
   }
  }
 }
}


function paperLife6(g,m,X,Z,r){
 // A set of handled exercise sheets, paper covers and handwritten marks.
 const ink=tex5('sheets6',1024,1024,(a,W,H)=>{
  a.fillStyle='#f8f5e6';a.fillRect(0,0,W,H)
  for(let c of [0,1]){
   a.fillStyle='#464447';a.font='bold 28px "Songti SC",serif';a.fillText(c?'课堂笔记   函数与图像':'数学  ·  课时练习',60+512*c,81)
   for(let j=0;j<22;j++){
    a.fillStyle='#c7c0a8';a.fillRect(35+512*c,110+39*j,437,1.7)
    if(c&&j>9&&j<19)continue
    a.fillStyle=c?'#2e4765':'#56585b';a.font='18px "Kaiti SC","STKaiti",serif'
    const work=['求二次函数的图象与对称轴','令 y = 0，得两个零点','顶点坐标为 (1, −4)','在区间 (−∞, 1) 上单调递减','在区间 (1, +∞) 上单调递增','将图象向右平移一个单位','记录定义域与值域','复习笔记   /   图象的变换']
    a.fillText(work[(j+c*2)%8],42+512*c,137+j*39,414)
   }
  }
  a.strokeStyle='#33436a';a.lineWidth=3;a.beginPath();a.moveTo(586,654);a.lineTo(943,654);a.moveTo(755,514);a.lineTo(755,842);a.stroke()
  a.beginPath();for(let j=-140;j<142;j++)a.lineTo(755+j,768-.011*j*j);a.stroke()
  a.fillStyle='#cfc9b7';a.fillRect(507,0,5,H);grain5(a,W,H,r,12)
 })
 let geo=new T.PlaneBufferGeometry(.311,.251,32,4)
 const V=geo.attributes.position
 for(let i=0;i<V.count;i++){
  const x=Math.abs(V.getX(i))
  V.setZ(i,.002+.016*Math.sin(Math.pow(x/.156,.64)*pi)+.0012*sin(x*91+V.getY(i)*14))
 }
 geo.computeVertexNormals()
 for(let row=0;row<7;row++)for(let col=0;col<6;col++){
  let x=X+deskFront212+row*rowGap20(m.w),z=Z+deskAcross212(col)
  if((row+col)%3!==1){
   let paper=new T.Mesh(geo,ink);paper.name='练习册20.'+(row*6+col);paper.position.set(x+.031,.8156,z-(col%2?1:-1)*.076);paper.rotation.set(-pi/2,pi/2+r()*.122-.061,0,'YXZ');g.add(paper)
  }
 }
 // Unique rear board added after lightmap allocation.
}

;
'use strict'
function chalk5(o,s,b){
 let w=b===Q5?4.65:3.87, a=s>0?-pi/2:pi/2, x=s*(b.mid-.17),z=4.83
 box(x,1.568,z,.13,1.751,w+.075,0x786656)
 box(x-s*.125,.708,z,.261,.045,w+.115,0xbbb5a3)
 let mat=tex5('notice'+s,1024,384,(g,W,H)=>{
  let r=seeded4(243)
  g.fillStyle='#203d38';g.fillRect(0,0,W,H);grain5(g,W,H,r,16)
  ink5(g,s<0?'班 级 量 化 公 示 栏':'校园通知',512,60,45,'#fff3ac')
  g.fillStyle='#e8e9ce';g.fillRect(39,105,946,2)
  if(s<0){
   for(let i=0;i<=5;i++)g.fillRect(57+182*i,124,2,228)
   for(let i=0;i<=4;i++)g.fillRect(57,124+57*i,912,2)
   ;['学年','班级','卫生','纪律','合计','高一','三班','− 1','0','− 1','高二','六班','0','− 1','− 1','高一','七班','0','0','0'].forEach((t,i)=>ink5(g,t,148+182*(i%5),154+57*Math.floor(i/5),29,i<5?'#c7e8f3':'#fcf6ea'))
  }else{
   ;['周一升旗，请各班提前五分钟到操场集合。','图书馆开放时间   12:20 — 13:10','放学前请关闭教室电源，关好门窗。'].forEach((s,i)=>ink5(g,s,503,165+i*67,32,'#e7ebdf'))
  }
 })
 ;(b.boards14??={})[s]=face5(o,x-s*.069,1.559,z,w,1.642,mat,a)
}
function countdown5(o,z){
 const mat=tex5('hundred',2048,768,(a,W,H)=>{
  let q=seeded4(45)
  let bg=a.createLinearGradient(0,0,128,H);bg.addColorStop(0,'#b48268');bg.addColorStop(.14,'#d7b497');bg.addColorStop(.23,'#ecd2ad');bg.addColorStop(.7,'#c49a79');bg.addColorStop(1,'#b39270')
  a.fillStyle=bg;a.fillRect(0,0,W,H)
  for(let i=0;i<3500;i++){a.fillStyle=i%2?'#90381113':'#ffefda16';a.fillRect(q()*W,q()*H,q()*406,1+q())}
  for(let j=0;j<3;j++){
   a.strokeStyle=j===2?'#f9d75f':'#fff0cf';a.lineWidth=8
   for(let k=0;k<3;k++)for(let r=25;r<92;r+=16){
    a.beginPath();a.arc([58,1570,391][j]+k*153,j===2?93:765,r,pi,tau);a.stroke()
   }
  }
  a.fillStyle='#f1dbc7';a.fillRect(0,95,W,101)
  a.shadowColor='#47200c';a.shadowOffsetX=4;a.shadowOffsetY=8;a.shadowBlur=4
  ink5(a,'Beyond every moment of excellence',1219,146,54,'#211d1a',1270,'Arial',700)
  ink5(a,'超越每刻',382,379,119,'#ffd464',635,'"Heiti TC",sans-serif',800)
  ink5(a,'卓越一生',1677,379,119,'#ffd464',636,'"Heiti TC",sans-serif',800)
  a.fillStyle='#fbd16c';a.fillRect(1293,488,693,16)
 })
 face5(o,0,2.913,z,5.12,1.929,mat)
 box(0,2.706,z+.098,1.576,1.117,.181,0x3f2523)
 const led=tex5('led100',768,512,(a,W,H)=>{
  a.fillStyle='#340a0c';a.fillRect(0,0,W,H)
  a.shadowColor='#ff2211';a.shadowBlur=25
  for(let j=0;j<3;j++){
   ink5(a,'距离高考',384,134,121,'#fff6b1',676)
   ink5(a,'100天',384,373,134,'#fffac3',654)
  }
  a.fillStyle='#5e1b194d'
  for(let i=0;i<H;i+=7)a.fillRect(0,i,W,1.5)
  for(let i=0;i<W;i+=7)a.fillRect(i,0,1.5,H)
 })
 Z5.timer17=face5(o,0,2.706,z+.191,1.5,1.035,led);Z5.timer17.name='高考日期 · 可交互'
 for(let j=-5;j<=5;j++)rod5(j*.432,1.619,z+.359,j*.432,2.076,z+.359,.021,0x969392)
 for(let i of [1.79,2.07])rod5(-2.28,i,z+.359,2.28,i,z+.359,.03,0xaeada4)
}
function core19(b){return b===Q5?4.32:3.24}
function passage19(b){return (core19(b)/2+b.mid)/2}
function routes19(o,b,f){
 const w=b.mid-core19(b)/2,H=b.H,d=b.d*.5,C=b.cH
 for(const s of wings5){
  const x=s*passage19(b),Z=-(C+d)/2
  box(x,-.066,Z,w,.14,d-C,0x99978e)
  paving5(o,x,.016,Z,w,d-C,'foyer')
  box(x,H-.068,Z,w,.136,d-C,pottery5)
  for(let t of wings5){
   let X=x+t*(w*.5-.054)
   box(X,1.543,Z,.088,3.13,d-C,0xe2dfd7)
   box(X-t*.049,.555,Z,.025,1.103,d-C,0xaaa69d)
   tile19(o,X-t*.064,Z,d-C,-t*pi/2)
   for(let y of [.105,1.11])box(X-t*.063,y,Z,.042,y<1?.21:.037,d-C,0x494944)
  }
  for(let z of [-3.16,-6.22])ceiling5(o,x,z,.922,H-.201)
  box(x,H-.438,-C,w,.856,.153,0xe1e0da)
  text5(o,f===1?(b===Q5?'小卖部  ↑':'北门  ↑'):'休息区',x,H-.631,-C+.102,Math.min(w-.22,1.116),.301,'#fff','#205854')
  box(x,2.844,-d,w,.791,.187,pottery5)
  if(f>1){
   box(x,.477,-d,w,.954,.19,0xc4c1b9)
   box(x,.961,-d+.045,w,.085,.27,0xaaa9a7)
   face5(o,x,1.702,-d+.017,w,1.51,window5())
   for(let u of [-.45,0,.45])box(x+u*w,1.694,-d+.039,.052,1.518,.12,0xc9c9c3)
  }
 }
}
// Top floor stair cores remain open on the downward side.
function stairGate22(g,u,span,H){
 const W=span-.048,h=2.29
 for(const s of wings5){
  box(u+s*span*.5,1.17,-.04,.078,2.34,.146,0x34494d)
  const x=u+s*W*.25
  box(x,1.144,-.076,W*.5-.011,h,.073,0x456260)
  box(x,1.617,-.031,W*.5-.116,.787,.017,0x263c42)
  for(let j=-2;j<=2;j++)box(x+j*W*.078,1.617,-.014,.012,.788,.014,0x93aaad)
  for(let j=0;j<5;j++)box(x,.223+j*.167,-.03,W*.5-.142,.124,.014,0x506f6e)
  rod5(u+.082*s,.935,.018,u+.082*s,1.265,.018,.016,0xd3d6cd)
 }
 box(u,h+.042,-.041,span,.089,.13,0x354044)
 box(u,(h+H)*.5,-.09,span,H-h,.09,0xe3dfd5)
 box(u,1.498,.008,1.05,.358,.04,0xeee5cf)
 text5(g,'七楼暂不开放',u,1.498,.034,1.013,.327,'#972b20','#fff7df')
 box(u,1.041,.052,.276,.047,.065,0x9c9b91)
 box(u,1.003,.086,.073,.082,.047,0xb28341)
}
function endBay22(o,b,s){
 const x=s*(b.w-b.sw)/2
 batch5(o,()=>{
  box(x,b.H/2,b.cH,b.sw,b.H,.163,0xeeeae1)
  box(x,.584,b.cH-.096,b.sw,1.128,.032,0xbdb5ab)
  box(x,1.167,b.cH-.11,b.sw,.031,.029,0x716c62)
  box(x,.059,b.cH-.122,b.sw,.107,.037,0x504d49)
  const sign=b.bath20?.length===5&&o===b.levels[5]?'图书馆  ·  请保持安静':'←  洗手间在东侧'
  text5(o,sign,x,1.765,b.cH-.108,1.818,.38,'#fff9e9','#255259',pi)
 })
}

function flight5(b,x,sw,start,depth){
 const spec=campusLayout.stairs
 let r={b,x,sw,start,depth,run:Math.min(depth-spec.landing,spec.maxRun),count:b===A5?spec.gymCount:spec.count}
 r.split=b.kind==='school'&&x===0
 staircases5.push(r)
 let half=sw/2,H=b.H,d=r.run,nt=r.count
 for(let j=0;j<b.n-1;j++){
  const parent=group5(b.root,x,j*H,-start)
  sections5.push({b,o:parent,f:j+1,stair:true})
  let basic=prefab5('flight'+b.kind+sw+H+depth+(r.split?'.split':''),g=>{
   if(b.kind==='school')return landing21(g,sw,H,depth,d,nt,r.split)
   for(let s of wings5){
    box(s*(half-.051),H*.5,-depth/2,.102,H,depth,0xe9e8df)
    for(let k=0;k<nt;k++){
     let y=(s===-1?k+1:2*nt-k)*H/(nt*2),z=-d*(k+.5)/nt
     box(s*half*.5,y-.116,z,half-.046,.217,d/nt+.007,0x84888b)
     box(s*half*.5,y-.022,z+.002,half-.04,.046,d/nt+.02,0xa9adb0)
     marble7(g,s*half*.5,y+.002,z,half-.045,d/nt+.012,s===1?k:nt-k)
     box(s*half*.5,y,z+d/(nt*2)-.029,half-.064,.008,.024,0x52565a)
     if(k%2===0)rod5(s*.079,y-.06,z,s*.079,y+.852+s*.021,z,.021,0x7d8586)
    }
    let lo=s<0?0:H
    let y0=lo+.903,ym=.5*H+.903
    rod5(s*.079,y0,0,s*.079,ym,-d,.043,0x705043,10)
    rod5(s*(half-.149),y0,0,s*(half-.149),ym,-d,.033,0x946951,9)
    rod5(s*.079,y0-.46,0,s*.079,ym-.46,-d,.016,0x817e78)
    let angle=Math.atan2(-s*.5*H,d)
    box(s*half*.5,(lo+.5*H)*.5-.182,-d*.5,half-.032,.138,Math.hypot(d,H*.5),0xcdcbc4,0,angle)
   }
   box(0,H/2-.093,-(depth+d)/2,sw-.022,.182,depth-d+.05,0x898d8f)
   box(0,(H/2+.879)*.5,-depth+.058,sw,H/2+.879,.133,0xf0efea)
   box(0,H/2+2.79,-depth+.058,sw,.54,.132,0xf0efea)
   for(let j of wings5)box((sw*.5-.145)*j,H/2+1.701,-depth+.058,.31,1.67,.13,0xf0efea)
   for(let v of wings5){
    for(let y of [.24,1.11,2.01]){
     let yy=y+(v>0?H/2:0)
     box(v*(half-.107),yy,-depth/2,.014,.019,depth,0x515657)
    }
    box(v*(half-.109),H*.5+.14,-(depth+d)*.5,.02,.28,depth-d,0x373d41)
   }
   text5(g,'安全出口  →',0,H/2+.43,-depth+.14,Math.min(1.1,sw-.28),.234,'#ffffff','#1b5748')
   face5(g,0,H/2+1.704,-depth+.15,sw-.61,1.637,window5())
   for(let i of wings5)box(i*(sw-.62)*.5,H/2+1.692,-depth+.166,.051,1.681,.098,0xc6c5c0)
   box(0,H/2+1.691,-depth+.167,.044,1.682,.081,0xced1ce)
   box(0,H/2+1.938,-depth+.176,sw-.62,.044,.083,0xb2b7b9)
   box(0,H/2+.882,-depth+.193,sw-.543,.059,.247,0xb0b1aa)
   ceiling5(g,0,-depth+.72,1.21,H*1.31)
  })
  parent.add(basic)
  if(b.kind==='school'&&x===0&&!(b===Z5&&j===0))stairMotto22(parent,sw,H*.5,depth,j+2)
  // Close only the low spaces under the two return flights.
  if(r.split&&j===0)batch5(parent,()=>{
   for(const side of wings5){
    const u=side*sw*.345,w=sw*.31-.035
    box(u,1.14,-.195,w,2.28,.105,0xe3dfd6)
    box(u,.548,-.124,w,1.096,.038,0xbba89d)
    box(u,.072,-.101,w,.144,.039,0x514f49)
    box(u,1.105,-.101,w,.035,.039,0x71554a)
    box(u,1.658,-.118,w*.71,.443,.059,0x836a41)
    text5(parent,side<0?'静以修身':'俭以养德',u,1.658,-.071,w*.66,.385,'#3a443e','#f6eedc')
   }
  })
  if(b===Z5&&j===0&&x===0){
    const sign19=group5(parent,0,.746,0);sign19.scale.set(.55,.758,1)
    batch5(sign19,()=>countdown5(sign19,-depth+.692))
  }
 }
 if(b!==A5){
  let top=group5(b.root,x,(b.n-1)*H,-start)
  sections5.push({b,o:top,f:b.n})
  batch5(top,()=>{
   box(0,H-.084,-depth/2,sw,.14,depth,pottery5)
   for(let s of wings5){
    box(s*(half-.045),H*.5,-depth/2,.09,H,depth,pottery5)
    box(0,H*.5,-depth+.046,sw,H,.092,pottery5)
   }
   const span=r.split?sw*.38:half,u=r.split?0:-half*.5
   if(b===Q5)return stairGate22(top,u,span,H)
   for(let i=0;i<=7;i++)box(u+span*(i/7-.5),.47,-.035,.041,.94,.049,iron5)
   box(u,.955,-.035,span,.072,.075,walnut5)
  })
 }
}
// South-facing atrium between the first two floors of Zhiyuan.
// The six monthly papers are synthetic. The personal record is read only in
// the local panel and never painted on the shared wall.
const reportNames18=['第一次月考','第二次月考','期中考试','第三次月考','第四次月考','期末考试']
function report18(s,i){
 const r=seeded4(7113+i*139+(s<0?101:653)),arts=i%2===1&&s>0
 const subjects=['语文','数学','英语',...(arts?['历史','政治','地理']:['物理','化学','生物'])]
 const rows=Array.from({length:16},(_,k)=>{
  const scores=subjects.map((_,j)=>Math.floor((j<3?150:100)*(.64+.345*r())))
  return {tag:String(k+1).padStart(2,'0')+' 号',scores,total:scores.reduce((a,b)=>a+b,0)}
 }).sort((a,b)=>b.total-a.total)
 return {title:(s<0?'高一':'高二')+' · '+reportNames18[i],subjects,rows}
}
function ring18(o,H,C,d,mid){
 const w=2.221,L=1.681,R=6.281
 function pad(x,z,W,D){
  box(x,-.116,z,W,.223,D,0xd4cfc3);paving5(o,x,.012,z,W,D,'foyer')
 }
 pad(0,(R+d)/2,2*mid,d-R);pad(0,(L+C)/2,2*mid,L-C)
 for(let s of wings5)pad(s*(w+mid)/2,(L+R)/2,mid-w,R-L)
 function rail(x,z,u,v){
  const n=Math.ceil(Math.hypot(u-x,v-z)/.114)
  for(let i=0;i<=n;i++){
   let t=i/n,a=x+t*(u-x),b=z+t*(v-z),k=i%6===0||i===n?.04:.018
   box(a,.527,b,k,1.043,k,0x989d99)
  }
  for(let y of [.087,.844,1.026])rod5(x,y,z,u,y,v,y>1?.052:.021,y>1?0x633d2b:0x696f71)
  for(let [y,h,c] of [[-.132,.278,0xe5e0d3],[-.295,.036,0x75675a]])box((x+u)*.5,y,(z+v)*.5,Math.abs(x-u)+.084,h,Math.abs(z-v)+.084,c)
 }
 for(let s of wings5){
  rail(w*s,L,w*s,R);rail(-w,s<0?L:R,w,s<0?L:R)
  for(let z of [2.512,5.336])ceiling5(o,s*2.75,z,1.245,H-.287)
  for(let x of [1.87,3.04]){
   const u=s*x,v=6.938
   cyl(u,.082,v,.24,.253,.108,0x694e39,24)
   cyl(u,.293,v,.256,.193,.421,0xaa563a,24)
   cyl(u,.489,v,.277,.271,.072,0xc37b59,24)
   cyl(u,.531,v,.239,.242,.027,0x3c3631,24)
   for(let k=0;k<19;k++){
    let a=k*2.39996,t=(k+.5)/19,h=1.24-.49*t,r=.11+.308*t,c=[0x325e40,0x537c38,0x608445,0x4b7536][k%4]
    rod5(u,.52,v,u+r*.5*cos(a),h-.05,v+r*.5*sin(a),.009,0x5d813c,5)
    for(let j=0;j<4;j++){
     const f=(j+.5)/4,g=h+.07*sin(f*pi)-f*f*.185
     box(u+r*(.43+.69*f)*cos(a),g,v+r*(.43+.69*f)*sin(a),r*.19,.032,.095*sin(f*pi),c,-a,0,.61-1.53*f)
    }
   }
  }
  const u=s*(mid-.119)
  box(u,1.696,4.599,.091,1.734,5.943,0x632d24)
  for(let k of wings5)box(u-s*.054,1.696+.838*k,4.599,.049,.043,5.953,0xc49556)
  for(let i=0;i<6;i++){
   let v=2.196+i*.961
   const {title,subjects,rows}=report18(s,i)
   const m=tex5('rank18_'+s+'_'+i,512,768,(a,W,H)=>{
    a.fillStyle='#fff3d8';a.fillRect(0,0,W,H);a.fillStyle='#a02721';a.fillRect(0,0,W,119)
    ink5(a,'龙 虎 榜',256,45,54,'#ffe4a5',442,'"STKaiti",serif',800)
    ink5(a,title,256,94,26,'#fff5cf')
    const line=(items,y,c)=>items.forEach((t,n)=>ink5(a,t,38+n*62,y,21,c,56))
    line(['序号',...subjects,'总分'],148,'#993425')
    for(let [k,q] of rows.entries()){
     if(k%2===0){a.fillStyle='#f6e2bd';a.fillRect(8,165+34*k,496,34)}
     line([k+1,...q.scores,q.total],182+k*34,k<3?'#922b23':'#433631')
    }
    ink5(a,'模拟成绩　·　点击查看',256,739,24,'#904525')
   })
   face5(o,u-s*.06,1.715,v,.876,1.417,m,-s*pi/2).name='龙虎榜 · '+title
  }
  text5(o,'龙　虎　榜',u-s*.059,2.819,4.593,1.851,.377,'#ffe9b8','#8b241b',-s*pi/2)
 }
}

function opening17(o,f,H,C,d,mid){
 const limestone=0xf1eae0,steel=0xb2b7b5,oak=0x512f27,edge=0x57565a
 const L=1.66,R=7.224,w=1.693
 if(f===1){
  paving5(o,0,.017,(C+d+Z5.portal)*.5,2*mid,d-C+Z5.portal,'foyer')
  for(let s of wings5){
   for(let i=0;i<9;i++){
    let z=C+(i+.5)*.69
    box(s*2.56,.022,z,.061,.011,.687,edge)
    box(s*2.39,.021,z,.017,.011,.688,0x917c54)
   }
   for(let z of [1.84,5.976,7.435]){
    box(s*2.57,H,z,.29,H*2,.264,0xe7e5df)
    box(s*2.566,.179,z,.323,.338,.309,edge)
    for(let y of [1.35,2.8,4.41,5.81])box(s*2.565,y,z,.31,.019,.28,edge)
   }
  }
  return
 }
 function pad(x,z,W,D){
  box(x,-.115,z,W,.225,D,limestone)
  paving5(o,x,.015,z,W,D,'foyer')
 }
 pad(0,(R+d)*.5,mid*2,d-R)
 for(let s of wings5)pad(s*(w+mid)*.5,(R+L)/2,mid-w,R-L)
 function rail(x,z,X,Z){
  let W=Math.hypot(X-x,Z-z),n=Math.ceil(W/.105)
  for(let j=0;j<=n;j++){
   let t=j/n,u=x+(X-x)*t,v=z+(Z-z)*t,thick=j%6===0||j===n
   box(u,.496,v,thick?.043:.021,.989,thick?.043:.021,thick?edge:steel)
  }
  for(let y of [.091,.783,.968,1.021])rod5(x,y,z,X,y,Z,y>1?.051:.018,y>1?oak:edge)
  const dx=Math.abs(X-x)+.078,dz=Math.abs(Z-z)+.078
  box((x+X)/2,-.088,(z+Z)/2,dx,.253,dz,limestone)
  box((x+X)/2,-.235,(z+Z)/2,dx+.013,.033,dz+.013,edge)
 }
 rail(-w,R,w,R)
 for(let s of wings5)rail(s*w,L,s*w,R)
 // Solid fascia below the open balustrade faces the entering student.
 box(0,-.149,L-.04,5.44,.484,.193,limestone)
 for(let y of [-.382,-.347,.083])box(0,y,L+.06,5.44,.019,.023,edge)
 rail(-w,L,w,L)
 const ink=tex5('motto17',2048,256,(a,W,H)=>{
  a.shadowBlur=4;a.shadowColor='#73655a77';a.shadowOffsetY=5
  ink5(a,'越拼搏越精彩，越努力越幸运',W/2,H*.496,155,'#26201d',W*.96,'"Kaiti SC","STKaiti","Songti SC",serif',800)
 },true)
 face5(o,0,-.139,L+.074,3.218,.358,ink)
 for(let s of wings5)for(let i=0;i<2;i++){
  box(s*2.13,H-.19,2.62+2.69*i,.307,.021,1.24,0xfff8e2)
  box(s*2.13,H-.16,2.62+2.69*i,.399,.051,1.315,steel)
 }
 const z=3.91,x=0,brass=0xb09870
 cyl(x,H-.233,z,.214,.214,.135,brass,32)
 cyl(x,H-.512,z,.024,.026,.49,brass,12)
 let y=H-.498
 cyl(x,y,z,.77,.796,.082,brass,48)
 const gem=new T.OctahedronBufferGeometry(1,0)
 for(let [k,count] of [46,39,31,24,16,9,1].entries()){
  const r=.75-.121*k,h=y-.232-.095*k
  for(let j=0;j<count;j++){
   let a=tau*(j+.5*(k%2))/count,X=x+r*cos(a),Z=z+r*sin(a),Y=h+.048*sin(7*a)
   rod5(X,y-.031,Z,X,Y,Z,.0061,0xe7d4c5,5)
   for(let u=0;u<2;u++)add(gem,X,Y+.096*u,Z,.05,.087,.05,[0xfff4e9,0xe2cdd1,0xc5d7ce,0xffe2ca,0xf8f5df][(k+j+u)%5],a)
   ball(X,Y-.104,Z,.031,.043,.031,j%4?0xe5e5dd:0xb5dccc,1)
  }
 }
 for(let i=0;i<8;i++)ball(.56*cos(i*pi/4),y-.096,z+.56*sin(i*pi/4),.074,.091,.074,0xfff3c6,1)
}


// End bays: corridor > wash area > privacy return > three separate stalls.
function bathAt20(b,i,u,v){
 const m=b?.bath20?.[i]?.[Number(u>0)]
 return m&&Math.abs(u-m.x)<m.w/2&&v>=threshold19(m)-.043&&v<=threshold19(m)+m.d+.016?m:null
}
const bathList20=[],bathC20=[0x28736f,0x426783],bathTint20=['#285956','#2d506b']
function bathTile20(side,floor=false){
 return tex5('洁净瓷砖20'+side+floor,1024,1024,(a,w,h)=>{
  const c=seeded4(766+side*10)
  a.fillStyle=floor?'#574f46':'#8c9996';a.fillRect(0,0,w,h)
  const nx=floor?7:11,ny=floor?12:9
  for(let i=0;i<nx;i++)for(let j=0;j<ny;j++){
   const x=i*w/nx,y=j*h/ny,W=w/nx,H=h/ny
   const t=(floor?119:213)+Math.floor(c()*(floor?13:9))
   const tint=k=>'rgb('+(t+k)+','+(t+k+(floor?2:5))+','+(t+k+(floor?0:1))+')'
   const gr=a.createLinearGradient(x,y,x+W*.4,y+H)
   gr.addColorStop(0,tint(9));gr.addColorStop(1,tint(-3))
   a.fillStyle=!floor&&j===5?bathTint20[side]:gr
   a.fillRect(x+1,y+1,W-2,H-2)
   a.fillStyle='#ffffff57';a.fillRect(x+2,y+1,W-4,1.4);a.fillRect(x+2,y+2,1,H-5)
  }
  if(floor){
   for(const [x,z,M,N] of [[.29,.28,.31,.52],[.72,.25,.48,.34],[.48,.64,.45,.47]]){
    a.save();a.translate(x*w,z*h);a.scale(M*w,N*h)
    let g=a.createRadialGradient(0,0,.04,0,0,1)
    g.addColorStop(0,'#ecffff3d');g.addColorStop(1,'#ffffff00');a.fillStyle=g;a.fillRect(-1,-1,2,2);a.restore()
   }
  }
  grain5(a,w,h,c,floor?9:5)
 })
}
function bathWay20(g,x,y,z,s){
 const col=bathTint20[s]
 const logo=tex5('卫生标识'+s,256,256,(a,W,H)=>{
  a.fillStyle=col;a.fillRect(0,0,W,H)
  a.fillStyle='#f7faf8';a.beginPath();a.arc(128,52,24,0,tau);a.fill()
  a.lineWidth=17;a.lineCap='round';a.strokeStyle='#f7faf8'
  for(const k of wings5){
   a.beginPath();a.moveTo(128+k*39,151);a.lineTo(128+k*24,96);a.lineTo(128,92);a.stroke()
   a.beginPath();a.moveTo(128+k*14,129);a.lineTo(128+k*14,213);a.stroke()
  }
  if(!s)a.fillRect(105,87,46,75)
  else {a.beginPath();a.moveTo(128,46);a.lineTo(88,179);a.lineTo(168,179);a.fill()}
 })
 box(x,y,z,.389,.389,.048,0xd6dad5)
 face5(g,x,y,z-.031,.351,.351,logo,pi)
}
function basin20(g,x,z){
 const steel=0xb8c5c5
 box(x,.782,z,.56,.151,.684,0xe7ede3)
 box(x,.859,z,.401,.014,.587,0xbecac9)
 for(let k of wings5){
  box(x+k*.241,.878,z,.081,.061,.682,0xedf2ef)
  box(x,.877,z+k*.318,.428,.06,.052,0xf1f3ef)
  rod5(x+.223,.94,z+k*.194,x+.219,.978,z+k*.194,.038,steel)
  box(x+.222,.992,z+k*.194,.11,.027,.034,k>0?0x908474:0x728996)
 }
 cyl(x,.867,z,.039,.046,.013,0x586869,16)
 for(let i=0;i<6;i++)cyl(x+.023*cos(tau*i/6),.876,z+.023*sin(tau*i/6),.006,.006,.005,0x233437,7)
 cyl(x+.221,.994,z,.034,.036,.172,steel,16)
 box(x+.126,1.066,z,.242,.046,.059,0x9ea9a7)
 box(x+.123,1.088,z,.231,.009,.06,0xe4ebe8)
 cyl(x+.013,1.025,z,.026,.026,.056,0x879696,14)
 cyl(x,.413,z,.047,.049,.571,steel,10)
 rod5(x,.176,z,x+.492,.176,z,.038,0x9aa4a3)
}
function stall20(g,x,j,m){
 const w=m.w/3,teal=bathC20[m.s],frame=0xb8c0bc
 for(let k of wings5){
  const X=x+k*(w/2+.423)/2
  box(X,1.057,4.46,w*.5-.423,1.911,.046,teal)
  box(x+k*.427,1.058,4.453,.029,1.92,.047,frame)
  cyl(X,.084,4.46,.022,.032,.164,0x667878)
 }
 if(j>0){
  box(x-w/2,1.05,5.327,.046,1.903,1.788,0x799997)
  box(x-w/2,2.012,5.34,.062,.049,1.783,frame)
 }
 box(x+.313,1.018,6.072,.226,.644,.221,0xb1bdba)
 box(x,.935,6.019,.464,.46,.281,0xe8ece4)
 box(x,1.177,6.019,.509,.036,.316,0xf3f3ea)
 cyl(x,1.199,5.994,.051,.051,.019,0x869593)
 cyl(x,.476,6.056,.038,.038,.503,0x989f9d)
 box(x,.054,5.665,.471,.084,.74,0xd9e3de)
 box(x,.098,5.665,.231,.017,.529,0x768b88)
 for(let k of wings5)for(let a=-4;a<=4;a++)box(x+k*.181,.102,5.665+.067*a,.074,.014,.019,0xbabfba)
 box(x+w/2-.113,1.17,5.522,.184,.311,.296,0xe3e7dd)
 box(x+w/2-.121,1.019,5.524,.129,.04,.188,0x525e60)
 box(x+w/2-.152,.949,5.526,.023,.149,.12,0xf9f7ea)
 text5(g,'按键冲水',x,1.597,6.128,.431,.125,'#235955','#f8fcf4',pi)
}
function bathShell20(g,m){
 const W=m.w/2,h=m.b.H-.115,d=m.d,s=m.s,tile=bathTile20(s),tint=bathC20[s]
 const porcelain=0xe4e8e2
 box(0,-.073,d*.5,m.w,.145,d+.1,0x797974)
 box(0,h+.05,d*.5,m.w,.116,d+.1,porcelain)
 face5(g,0,.009,d*.5,m.w,d,bathTile20(s,true),0,-pi*.5)
 for(const t of wings5){
  box(t*(W-.045),h/2,d*.5,.09,h,d,porcelain)
  face5(g,t*(W-.096),h*.5,d*.5,d,h,tile,-pi*t/2)
  box(t*(W-.109),.08,d*.5,.041,.156,d,0x5b6665)
  const x=t*(W+.612)*.5
  box(x,h*.5,0,W-.612,h,.15,0xe5e1d9)
  box(x,.604,-.089,W-.612,1.166,.033,0xb1ab9d)
  for(let y of [.069,1.176])box(x,y,-.115,W-.612,y<1?.138:.044,.036,0x504f4d)
  box(t*.608,1.141,-.011,.087,2.282,.233,0x557470)
  box(t*.621,1.141,-.132,.061,2.282,.031,0xc5cdc1)
 }
 box(0,(h+2.22)/2,0,1.25,h-2.22,.166,porcelain)
 box(0,2.254,0,1.325,.082,.239,0x577069)
 box(0,2.551,-.127,1.396,.374,.066,tint)
 text5(g,m.label,0,2.554,-.168,1.361,.336,'#f8ffff',bathTint20[s],pi)
 bathWay20(g,-.926,1.706,-.122,s)
 medallion5(g,.903,1.891,-.142,.256,.699,pi,m.label)
 box(0,1.123,d,m.w,2.246,.121,porcelain)
 face5(g,0,1.117,d-.068,m.w,2.207,tile,pi)
 box(0,(h+2.82)/2,d,m.w,h-2.82,.128,porcelain)
 face5(g,0,2.529,d,m.w-.126,.589,tex5('磨砂窗20',256,128,(a,w,h)=>{
  const grad=a.createLinearGradient(0,0,0,h);grad.addColorStop(0,'#ddeceb');grad.addColorStop(1,'#a5b6b6')
  a.fillStyle=grad;a.fillRect(0,0,w,h);grain5(a,w,h,seeded4(92),14)
 }),pi)
 for(let i=-2;i<=2;i++)box(i*(W-.076)/2,2.519,d-.071,.054,.612,.113,0xb1b8ac)
 for(let y of [2.223,2.827])box(0,y,d-.052,m.w,.059,.18,0xc1c5b6)
 for(let z of [1.465,3.533,5.45])ceiling5(g,0,z,1.021,h-.091)
 // Offset screen and slip-resistant floor markings keep the stalls private.
 const a=-W+1.265,B=W-.111,X=(a+B)/2
 box(X,1.023,3.067,B-a,2.038,.118,0x8a9998)
 face5(g,X,1.021,3.003,B-a,2.023,tile,pi)
 face5(g,X,1.021,3.132,B-a,2.023,tile)
 box(X,2.059,3.065,B-a+.075,.061,.168,0x496663)
 box(a,1.017,3.066,.055,2.042,.15,0x496663)
 text5(g,'关紧龙头   ·   节约用水',X,1.625,2.991,1.458,.31,'#f4f6ef',bathTint20[s],pi)
 text5(g,'出口  →',X,1.681,3.147,.732,.194,'#fff','#255447')
 box(W-.438,.714,1.669,.672,.171,2.199,0xb7b6ab)
 box(W-.438,.801,1.669,.679,.028,2.215,0xd3d5c9)
 for(let z of [1.109,2.207])basin20(g,W-.456,z)
 box(W-.133,1.659,1.66,.079,1.092,2.178,0x465656)
 box(W-.184,2.253,1.66,.174,.086,2.133,0xd9e2dc)
 face5(g,W-.274,2.246,1.66,2.067,.062,daylight5,-pi/2)
 box(W-.47,.972,1.663,.141,.29,.145,0x5fa99d)
 cyl(W-.47,1.136,1.662,.033,.034,.059,0xdfe8de,12)
 box(W-.508,1.174,1.663,.14,.026,.041,0xeaf2ef)
 text5(g,'洗手液',W-.545,.966,1.663,.135,.077,'#225d59','#faf6df',-pi/2)
 box(-W+.218,1.264,1.774,.226,.463,.383,porcelain)
 box(-W+.274,1.299,1.774,.162,.307,.388,0xdce3dc)
 box(-W+.26,1.042,1.774,.138,.03,.271,0x394143)
 text5(g,'烘手',-W+.359,1.309,1.774,.142,.072,'#295958',null,pi/2)
 box(-W+.301,.279,.963,.389,.549,.371,0x657b70)
 box(-W+.303,.558,.963,.401,.031,.385,0x304944)
 box(-W+.338,.572,.963,.232,.015,.253,0x142622)
 box(-W+.45,.02,2.5,.245,.016,.245,0x4b5556)
 for(let z=-4;z<=4;z++)box(-W+.45,.031,2.5+z*.025,.219,.011,.017,0x9aa39d)
 for(let j=0;j<3;j++)stall20(g,(j-1)*m.w/3,j,m)
 box(0,2.014,4.46,m.w-.189,.058,.072,0xb7bab3)
}

function installBath20(b,o,f,k){
 if(!b.bath20)b.bath20=[]
 const x=k*(b.w-b.sw)*.5,s=b===Z5?Number(f!==1&&f!==3):Number(k>0),W=b.sw*.5
 const m={b,f,x,w:b.sw,d:b.d/2-b.cH-.129,kind:'bath',label:(s?'女':'男')+'卫生间',s,face:1,effects13:{lamp:true},locks:[],id13:'wash.'+b.id+'.'+f+'.'+k}
 ;(b.bath20[f-1]??=[])[Number(k>0)]=m
 if(b===Z5)m.front19=.68
 const frame=m.frame13=group5(o,x,0,threshold19(m))
 frame.name=m.label+' · '+f+' 楼'
 frame.add(prefab5('洗手间'+b.id+s,g=>bathShell20(g,m)))
 m.mirror=face5(frame,W-.205,1.651,1.66,2.097,1.043,tex5('银镜20',128,64,(a,w,h)=>{
  const g=a.createLinearGradient(0,0,w,h);g.addColorStop(0,'#9caeb3');g.addColorStop(.46,'#dbe6e4');g.addColorStop(.61,'#e0efeb');g.addColorStop(1,'#aab8bc')
  a.fillStyle=g;a.fillRect(0,0,w,h)
 }),-pi/2)
 m.mirror.name='洗手台 · 银镜'
 m.baseMirror=m.mirror.material
 for(let j=0;j<3;j++){
  const cx=(j-1)*m.w/3
  const leaf=group5(frame,cx+.404,0,4.491)
  leaf.name='隔间门 '+(j+1)
  leaf.add(prefab5('隔间门20'+s,g=>{
   box(-.403,1.059,0,.801,1.819,.039,bathC20[s])
   for(let i of [-1,1]){
    box(-.698,1.127,i*.028,.127,.21,.015,0xbfc6c6)
    box(-.706,1.043,i*.054,.162,.028,.026,0x6b7f77)
    for(let y of [.359,1.051,1.731])cyl(0,y,i*.022,.013,.013,.096,0xc9d3cc)
   }
  }))
  const lamp=group5(leaf,-.696,1.177,-.039)
  const chip=text5(lamp,'空闲',0,0,-.002,.116,.052,'#fff','#206f5e',pi)
  const bolt=group5(leaf,-.753,1.132,.044)
  batch5(bolt,()=>box(0,0,0,.151,.042,.029,0x515657))
  m.locks.push({m,leaf,j,x:cx,chip,free:chip.material,bolt,t:0,to:0,locked:false})
 }
 const tap=m.tap=group5(frame,W-.444,.931,1.109)
 batch5(tap,()=>{
  cyl(0,0,0,.009,.012,.138,0x9dd5e1,10)
  cyl(-.009,-.001,.002,.002,.004,.139,0xe5f5fb,7)
  for(let i=0;i<11;i++)ball(.039*cos(i*2.39),-.063+.011*sin(i*3.1),.054*sin(i*2.39),.009,.012,.011,0xe5f7fa)
 })
 tap.visible=false
 bathList20.push(m)
}
function bathHeight20(b,u,v,i,normal){
 const m=b.bath20[i]?.[Number(u>0)]
 if(!m)return Infinity
 const x=u-m.x,r=v-threshold19(m),W=m.w/2
 if(Math.abs(x)>W-.276||r<.315&&Math.abs(x)>.378||r>5.771)return Infinity
 if(r>.358&&r<2.973&&x>W-.962||r>.472&&r<2.161&&x< -W+.631)return Infinity
 if(x> -W+1.068&&r>2.803&&r<3.333)return Infinity
 if(r<4.207)return normal
 const l=m.locks[clamp(Math.round(x*3/m.w)+1,0,2)]
 const A=x-l.x
 if(Math.abs(A)>m.w/6-.188||r<4.745&&(Math.abs(A)>.245||l.t<.79)||r>5.569)return Infinity
 if(r>4.646&&l.t>.09&&A>.191&&r<5.42)return Infinity
 return normal
}
// Mirror camera with its near clipping plane exactly at the silvered glass.
// Only the current wash area requests a single small off-axis render.
let mirror20=null
function reflection20(){
 if(!window.life14||!inside5?.bath20||fly5)return
 const m=here13()
 if(!m||m.kind!=='bath')return
 const e=cam.position,x=m.b.x+m.x+m.w/2-.205,z=m.b.z+threshold19(m)+1.66,y=m.b.base+(m.f-1)*m.b.H+1.651,D=x-e.x
 if(D<.18||e.z>z+1.346||e.z<z-1.807||cam.getWorldDirection(vec()).x<-.45)return
 if(!mirror20){
  const rt=campusResources.target(mobile?512:768,mobile?256:384,{minFilter:T.LinearFilter,magFilter:T.LinearFilter,depthBuffer:true,stencilBuffer:false})
  rt.texture.generateMipmaps=false;rt.texture.repeat.x=-1;rt.texture.offset.x=1
  const mat=new T.MeshBasicMaterial({map:rt.texture,color:0xe2eeed,side:T.DoubleSide})
  mirror20={rt,mat,eye:new T.PerspectiveCamera(),last:null,t:-5}
 }
 const M=mirror20
 if(!campusResources.touch(M.rt))campusResources.keep(M.rt,'target',()=>{
  if(M.last?.mirror.material===M.mat)M.last.mirror.material=M.last.baseMirror
  M.mat.dispose();M.rt.dispose()
  if(mirror20===M)mirror20=null
 })
 if(M.last===m&&clock<M.t+(window.low4?.087:mobile?.046:.021)&&!E15.photo)return
 M.t=clock
 if(M.last&&M.last!==m)M.last.mirror.material=M.last.baseMirror
 M.last=m
 const c=M.eye
 c.position.set(x+D,e.y,e.z);c.rotation.set(0,pi*.5,0)
 c.near=D+.045;c.far=D+9
 const u=e.z-z,v=y-e.y,f=c.near/D
 c.projectionMatrix.makePerspective((u-1.0485)*f,(u+1.0485)*f,(v+.5215)*f,(v-.5215)*f,c.near,c.far)
 c.updateMatrixWorld(true)
 mirrorPass21(m,M,c)
}

// A small point-and-shoot on the seventh-floor sill. Keep the corridor clear.
function westSill20(o){
 const x=-43.092,y=.819
 box(x,y-.025,.004,.49,.072,2.681,0xb1a897)
 box(x+.23,y-.061,.014,.027,.036,2.681,0x8f7c6e)
 for(let j=0;j<3;j++){
  const L=x+j*.029+.006,v=-.847-j*.061,H=y+.025+j*.042
  box(L,H,v,.271,.027,.419,0xf1e3c6)
  box(L,H+.018,v,.286,.011,.428,[0xb6723d,0x266969,0x896750][j])
  box(L+.138,H,v,.01,.031,.428,[0xb6723d,0x266969,0x896750][j])
 }
 // Rangefinder, leather case, silver hood, and knurled dials.
 const u=x+.006,z=.756
 box(u,y+.014,z,.168,.015,.337,0x5e3329)
 box(u,y+.074,z,.082,.109,.201,0x282c30)
 for(let i of [-1,1])box(u,y+.074+i*.051,z,.089,.017,.208,0xa8a9a1)
 box(u-.042,y+.118,z-.068,.014,.026,.043,0x31515b)
 for(let i=0;i<3;i++)rod5(u-.039-i*.023,y+.073,z+.028,u-.062-i*.023,y+.073,z+.028,.046-i*.004,[0x393a3b,0xb8bbc1,0x1a2331][i],20)
 for(let i of [-1,1])cyl(u,y+.139,z+i*.071,.019,.019,.018,0x48444a,12)
 box(u+.044,y+.081,z+.009,.011,.063,.105,0x494845)
 face5(o,u+.051,y+.082,z+.009,.092,.056,tex5('落日相机屏',128,96,(a,w,h)=>{
  const sky=a.createLinearGradient(0,0,0,h);sky.addColorStop(0,'#944759');sky.addColorStop(1,'#f7c86a');a.fillStyle=sky;a.fillRect(0,0,w,h)
  a.fillStyle='#ffffdb';a.beginPath();a.arc(49,48,14,0,tau);a.fill()
  a.fillStyle='#484454'
  a.beginPath();for(let i=0;i<129;i+=4)a.lineTo(i,76+8*sin(i*.091)+5*cos(i*.104));a.lineTo(132,h);a.lineTo(0,h);a.fill()
 }),pi/2)
 // Painted direction panel, before the west stair.
 box(-37.89,2.744,0,.062,.327,1.182,0x273239)
 text5(o,'西窗  ·  落日观景处',-37.851,2.746,0,1.153,.311,'#fff3c6','#683f45',pi/2)
 for(let j of [-1,1])box(-37.894,3.036,j*.445,.026,.306,.027,0x9a927e)
 const plate=group5(o,x+.089,y+.089,-.493,pi*.5)
 text5(plate,'六楼以西',0,.026,.032,.372,.123,'#782b1c','#ffe4ab')
 box(x+.092,y+.087,-.493,.055,.178,.401,0x554444)
 for(let i=0;i<3;i++)box(-43.118,.833,.179+i*.085,.146,.007,.078,[0xcdb391,0x9ebeca,0xc09690][i])
}

function floor5(b,f){
 const o=group5(b.root,0,(f-1)*b.H,0)
 const d=b.d*.5,C=b.cH,H=b.H,w=b.w,school=b.kind==='school',mid=b.mid
 b.levels.push(o)
 if(b===F15&&f===1)return dutyFloor212(o,b)
 batch5(o,()=>{
  box(0,-.055,0,w,.111,2*C,0xc6c6bf)
  if(school)granite21(o,0,.012,0,w,2*C);else paving5(o,0,.012,0,w,2*C)
  box(0,H-.045,0,w,.09,2*C,0xeae9e4)
  for(let s of wings5){
   for(let t of wings5)box((w/2-.11)*s,1.749,t*(C-.12),.191,1.969,.24,pottery5)
   if(corridorEnd211(b,f,s))doorFrame211(o,b,f,s)
   else{
   box((w/2-.11)*s,.395,0,.191,.79,2*C,pottery5);box((w/2-.11)*s,(H+2.71)/2,0,.191,H-2.71,2*C,pottery5)
   face5(o,(w/2-.215)*s,1.764,0,2*C-.49,1.913,window5(),-s*pi*.5)
   box((w/2-.25)*s,1.78,0,.044,1.923,.055,0xd1cec7)
   box((w/2-.245)*s,2.291,0,.049,.06,2*C-.462,0xd1cec7)
   box((w/2-.278)*s,.77,0,.19,.082,2*C-.393,0xbfc1b8)
   }
   box(0,H-.137,s*(C-.174),w,.245,.353,0xe0ddd7)
   box(0,H-.175,s*(C-.386),w,.036,.063,0xa39e96)
   if(!school){
    box(s*(w-b.sw)*.5,H*.5,(C+d)/2,b.sw,H,d-C,0xf1eee5)
    for(let j=0;j<2;j++)box(s*(w-b.sw)*.5,1.2+j*.743,C-.045,1.3,.025,.145,0xb3b2aa)
   }else{
    let x=s*(w-b.sw)/2
    // The washrooms have real entrances and use their own tile meshes.
   }
  }
  for(let j=-Math.floor(w/6.34);j<=Math.floor(w/6.34);j++){
   ceiling5(o,j*3.094,0,1.335,H-.188)
   if(j%2===0)box(j*3.094,H-.13,0,.22,.136,2*C,0xdbd9d2)
  }
  for(let x of b.stairs){
   let width=x===0?core19(b):b.sw
   box(x,H-.249,-C,width,.487,.218,0xddd8cf);box(x,H-.349,-C+.24,width-.065,.357,.267,0xddd8cf)
   text5(o,f+' F',x,H-.381,-C+.381,.679,.267,'#fff','#17466e')
   if(!x){
    if(f<b.n)text5(o,'↑ 上楼',0,H-.374,-C+.387,.856,.256,'#215566','#e8e8df')
    if(f>1)for(const s of wings5)text5(o,'↓ 下楼',s*width*.342,H-.374,-C+.381,.795,.239,'#215566','#e8e8df')
   }else{
   if(f<b.n)text5(o,'上楼 ↑',x-width*.272,H-.374,-C+.381,.873,.248,'#215566','#e8e8df')
   if(f>1)text5(o,'↓ 下楼',x+width*.277,H-.374,-C+.381,.873,.248,'#215566','#e8e8df')
   }
  }
  if(b===Q5&&f===Q5.n)westSill20(o)
  if(school)routes19(o,b,f)
  if(b===Q5)wing19(o,f)
  if(!school){
   box(0,H*.5,-C,mid*2,H,.174,pottery5)
   text5(o,b.name+'   '+f+' 楼',0,1.689,-C+.11,1.641,.477,'#fdf9ea','#174063')
   face5(o,0,.873,-C+.099,1.62,.809,map5())
  }
  // The upper landings open into the corridor opposite a real classroom.
  const center=b.center23?.[f-1]
  if(center){
   const gap=mid-center.w/2
   for(const s of wings5){
    const x=s*(mid-gap/2)
    box(x,H/2,(d+C)/2,gap,H,d-C,pottery5)
    box(x,H/2,C-.038,gap+.003,H,.074,pottery5)
    box(x,.582,C-.058,gap+.003,1.161,.039,0xc6b8a3)
    box(x,.078,C-.069,gap+.003,.146,.045,0x504f4e)
   }
   return
  }
  // Central lobby joins the two wings without a separate level or camera switch.
  let ext=f===1?b.portal:0
  if(school&&f===2)for(let s of wings5){
   const z=(C+d)/2,x=s*(mid-.214)
   box(x,H-.243,z,.211,.151,d-C-.27,0x99856f)
   face5(o,x,H-.327,z,.177,d-C-.328,daylight5,0,pi/2)
  }
  if(b===Q5&&f===2)ring18(o,H,C,d,mid)
  else if(b===Z5&&f<=2)opening17(o,f,H,C,d,mid)
  else paving5(o,0,.017,(C+d+ext)*.5,2*mid,d-C+ext,'foyer')
  if((b!==Z5&&b!==Q5)||f!==1)box(0,H-.107,(C+d)/2,2*mid,.177,d-C,pottery5)
  for(let s of wings5){
   box(s*(mid-.036),H*.5,(C+d)/2,.072,H,d-C,pottery5)
   if(school&&f===1)chalk5(o,s,b)
   let e=f===1?b.opening:0
   if(f===1&&school){
    if(b===Q5&&s>0)text5(o,'客梯  1–6 F  →',3.43,H-.451,.365,1.246,.285,'#fff9ec','#1c5555')
    continue
   }
   if(f===1)box(s*(e+mid)*.5,H*.5,d-.192,mid-e,H,.227,0xeae7db)
   else{
    box(s*mid*.94,H*.5,d-.192,mid*.12,H,.227,0xeae7db)
    box(s*mid*.44,.376,d-.192,mid*.88,.752,.227,0xeae7db)
    box(s*mid*.44,(H+2.67)/2,d-.192,mid*.88,H-2.67,.227,0xeae7db)
   }
   if(f===1){
    box(s*(e+.062),1.256,d+ext/2,.111,2.5,ext+.325,0xc9c7bd)
    box(s*(e+mid)*.5,1.546,d-.321,mid-e-.162,2.251,.042,0x66808a)
    for(let i=0;i<4;i++)box(s*(e+(mid-e)*(i+.5)/4),1.546,d-.362,.043,2.296,.066,0xb5b5ae)
   }
   if(b===Q5&&s>0){
    box(3.43,H-.456,.316,1.336,.32,.077,0x18393c)
    text5(o,'客梯  1–6 F  →',3.43,H-.451,.365,1.246,.285,'#fff9ec','#1c5555')
    for(let u of [2.92,3.94])box(u,H-.177,.311,.031,.343,.032,0x484e4d)
   }
  }
  if(f===1&&school)foyer211(o,b,ext)
  else if(f===1)box(0,H-.494,d+ext*.5,b.opening*2,H>3?1:.879,ext+(b===Q5?.27:.791),0xcec9bb)
  else face5(o,0,1.71,d-.325,mid*1.76,1.932,window5(),pi)
  if((b!==Z5&&b!==Q5)||f>2)for(let z of [3.75,6])ceiling5(o,0,z,1.2,H-.332)
 })
 if(school)for(let s of wings5){
  if(b!==Z5||s===1&&f<=5)installBath20(b,o,f,s)
  else endBay22(o,b,s)
 }
 for(let m of b.rooms[f-1]){
  let frame=group5(o,m.x,0,m.face*threshold19(m),m.face===1?0:pi)
  frame.name=m.label
  if(m.kind==='lift')attachLanding20(m,frame)
  if(m.service19){
   const plate=text5(frame,m.label,m.u,2.373,-.121,.915,.246,'#fff','#2a5257',pi)
   plate.material.side=T.FrontSide
  }
  if(m.kind==='office'){
   m.monitors19=[]
   for(let s of wings5)for(let j=0;j<3;j++){
    const q=face5(frame,s*(deskBank20(m)+.084),1.158,deskRow20(j),.566,.349,pcSkin19(true),-s*pi/2)
    q.name='教学工作台';m.monitors19.push(q)
   }
  }
  if(m.kind==='press'){
   m.trays19=[]
   for(let s of wings5){
    const part=new T.Mesh(unitBox,cache.paper19||(cache.paper19=new T.MeshLambertMaterial({color:0xfdf9ef})))
    part.position.set(s*1.64,.964,3.626);part.scale.set(1.13,.088,.415)
    part.visible=false;frame.add(part);m.trays19.push(part)
   }
  }
  if(m.kind==='bed')makeGate7(m,frame);else frame.add(prefab5('窗洞'+b.id+m.w,g=>reveals7(g,m)))
  const wallPart=prefab5('wall'+b.id+m.w+(m.kind==='class'?'class':m.kind==='lift'?'lift':''),g=>divider5(g,m));frame.add(wallPart)
  let plaque=group5(frame)
  batch5(plaque,()=>{badge5(m,plaque);if(m.kind!=='lift')decor19(m,plaque)})
  const furniture=prefab5(m.kind+b.id+m.w,g=>m.kind==='class'?class5(g,m):furniture5(g,m))

  if(m.kind==='class'){
   const detail=prefab5('教室配套'+b.id,g=>classDetail7(g,m));detail.name='板书 · 钟表 · 书包文具'
   furniture.add(detail)
  }
  if(m.kind==='bed')furniture.name='八人寝 · 白漆铁床与储物柜'
  if(m.kind==='class'||m.kind==='bed')roomPair6(m,wallPart,furniture)
  if(m.kind==='class')schoolKit211(m,furniture)
  m.wall13=wallPart;m.frame13=frame
  frame.add(furniture);m.model=furniture;m.panel=plaque
 }
}
async function schools5(){
 const levels=buildings5.reduce((a,b)=>a+(b.rooms.length?b.n:0),0)
 let count=0
 for(let b of buildings5)if(b.rooms.length){
  for(let f=1;f<=b.n;f++){
  await buildStep25(b.name+' · '+f+' 楼',45+Math.round(30*count/levels))
  floor5(b,f);count++
 }
  for(let x of b.stairs)flight5(b,x,x===0?core19(b):b.sw,b.cH,b.d*.5-b.cH-.11)
 }
}




;
'use strict'
function meal5(o){
 const r=seeded4(8844)
 for(let [rad,y,h,col] of [[.19,.009,.018,0x738085],[.182,.021,.007,0xd6e1e3],[.162,.027,.013,0x918b7e]])cyl(0,y,0,rad,rad*.978,h,col,18)
 for(let i=0;i<13;i++){
  let a=i*2.406,u=.097*Math.sqrt(r())
  ball(u*cos(a),.046+r()*.027,u*sin(a),.046,.028,.035,[0x9a4723,0xd7902b,0x70973f,0xefc16b,0xcb592d,0xfff4cf][i%6])
 }
 for(let s of wings5)box(.077,.103,s*.012,.353,.008,.007,0x91734a,.212)
}
// Diffusing glass still shows the campus. Each group of light lenses and reflections uses one draw.
function athleticsGlass22(){
 const mat=tex5('乳白高窗22',256,512,(a,W,H)=>{
  const g=a.createLinearGradient(0,0,W*.33,H)
  for(const [t,c] of [[0,'#d5e8ffec'],[.23,'#f6ffffdd'],[.76,'#dae9f5b1'],[1,'#c5dbe787']])g.addColorStop(t,c)
  a.fillStyle=g;a.fillRect(0,0,W,H)
  for(let i=0;i<96;i++){a.fillStyle=i%3?'#fcffff0c':'#b8cbf51c';a.fillRect(W*i/96,0,1.5,H)}
 },true)
 return mat
}
function gymRig22(g,lines){
 const led=tex5('高棚灯透镜22',128,128,(a,w,h)=>{
  let r=a.createRadialGradient(64,64,3,64,64,62)
  for(let [t,c] of [[0,'#ffffff'],[.65,'#fbffff'],[.92,'#d5ffff'],[1,'#aacfde00']])r.addColorStop(t,c)
  a.fillStyle=r;a.fillRect(0,0,w,h)
 },true)
 const lenses=patch21(g,'体育馆 · 圆形工矿灯',led)
 for(let j=-4;j<=4;j+=2)for(let i=-2;i<=2;i++){
  const x=i*6.5,z=j*3.6
  lenses.plane(1,1,(u,v,k,l,out)=>out(x+.73*(u-.5),7.929,z+.73*(v-.5),0xffffff,1,u,v))
  for(let k=0;k<4;k++)cyl(x,8.321+.068*k,z,.18,.18,.025,0x4c5555,10)
 }
 lenses.end()
 // Vertical fins between the full-height lights, duct branches, suspended speaker cabinets.
 for(const side of wings5){
  for(let i=-5;i<=5;i++){
   const z=i*3.6
   for(let s of wings5)box(side*17.803,4.19,z+s*.616,.071,6.09,.031,0xbcc5bf)
   if(i%3===0){
    box(side*17.15,6.86,z+1.16,.68,.847,.48,0x252824)
    box(side*16.788,6.859,z+1.16,.044,.789,.431,0x181c1f)
    for(let l=-2;l<=2;l++)box(side*16.76,6.857+l*.137,z+1.16,.029,.012,.38,0x484949)
   }
  }
  for(let j=-2;j<3;j++){
   const z=7.2*j+1.8
   box(side*8.09,8.93,z,7.35,.33,.51,0x9aa39d)
   for(let i=0;i<4;i++){
    let x=side*(5.12+i*1.94)
    box(x,8.921,z,.048,.364,.56,0x626f6c)
    box(x,9.471,z,.028,1.064,.025,0x434c4c)
   }
  }
 }
 box(0,8.53,20.616,23.46,.081,.096,0x3f5955)
 for(let i=0;i<8;i++){
  const x=(i-3.5)*2.84
  const mat=tex5('誓师绸带22'+i,128,1024,(a,w,h)=>{
   const grad=a.createLinearGradient(0,0,w,0)
   for(let [t,c] of [[0,'#b32c2c'],[.38,'#d54938'],[.79,'#bf302a'],[1,'#9f2723']])grad.addColorStop(t,c)
   a.fillStyle=grad;a.fillRect(0,0,w,h)
   const msg=lines[i]
   Array.from(msg).forEach((c,j)=>ink5(a,c,w*.5,40+(j+.5)*913/msg.length,Math.min(86,865/msg.length),'#ffeaca',108,'"STKaiti","Songti SC",serif',700))
  })
  const ribbon=patch21(g,'体育馆 · 悬挂红幅',mat)
  ribbon.plane(4,10,(u,v,k,l,out)=>out(x+(u-.5)*.69*(.81+.19*v)+.093*(1-v)*sin(i*4),1.19+v*7.28,20.49+.048*sin(u*7+v*4+i),0xffffff,1,1-u,v))
  ribbon.end()
 }
}
function dining22(o,H){
 const lit=patch21(o,'食堂 · 三管格栅灯盘',daylight5)
 const cover=tex5('食堂矿棉顶22',512,512,(a,W,h)=>{
  a.fillStyle='#e4e1da';a.fillRect(0,0,W,h)
  for(let i=0;i<4;i++){
   a.fillStyle='#c0bbb4';a.fillRect(0,i*128,W,2.5);a.fillRect(i*128,0,2.5,h)
  }
  grain5(a,W,h,seeded4(22),9)
 })
 cover.map.wrapS=cover.map.wrapT=T.RepeatWrapping
 const grid=patch21(o,'食堂 · 吊顶方板',cover)
 for(let [x,z,w,d] of [[-2.61,0,27.78,45.94],[13.89,-3.845,5.22,38.31],[13.89,21.955,5.22,2.09]]){
  grid.plane(5,8,(u,v,i,j,out)=>out(x+(u-.5)*w,H-.182,z+(v-.5)*d,0xffffff,1,u*w/2.4,v*d/2.4))
 }
 grid.end()
 for(let x of [-10.14,-2.06,5.99,13.85]){
  const D=x>11?37.4:45.72,z=x>11?-4.16:0
  box(x,H-.489,z,.837,.405,D,0xbdb9af)
  box(x,H-.686,z,.858,.036,D,0xe4e3db)
  for(let k=0;k<13;k++){
   let v=-21.3+k*3.59
   if(v>15&&x>11)continue
   box(x,H-.505,v,.878,.447,.057,0x8d8b84)
   for(let s of wings5)box(x+s*.45,H-.444,v,.014,.537,.022,0x393d38)
   if(k%2===0){
    box(x,H-.712,v+.51,.445,.029,.619,0x575954)
    for(let n=0;n<6;n++)box(x,H-.732,v+.3+n*.086,.455,.019,.034,0xb8bab5)
   }
  }
 }
 for(let z=-19.175;z<22;z+=4.93){
  for(let x=-12;x<=12;x+=4){
   if(z>14&&x>10)continue
   box(x,H-.231,z,.663,.088,.66,0xaaa9a4)
   for(let k=-1;k<=1;k++)lit.plane(1,1,(u,v,i,j,out)=>out(x+.161*k+.081*(u-.5),H-.281,z+.535*(v-.5),0xffffff,1,u,v))
  }
  box(-3.35,H-.423,z+.986,24.14,.315,.462,0xd4d0c6)
  for(let x of [-8,-1.61]){
   box(x,H-.438,z-.925,.758,.175,.745,0xe2ddd3)
   box(x,H-.622,z-.925,.565,.256,.565,0xd8d4cb)
   box(x,1.15,z-.925,.524,.033,.529,0xada89d)
  }
 }
 lit.end()
}
function cafeRow5(o,b,x,z){
 const table=prefab5('fourleg',g=>{
  box(0,.786,0,.963,.068,2.4,0xeeeae1)
  box(0,.822,0,.97,.016,2.399,0xf9f6eb)
  for(const s of wings5){
   box(s*.484,.793,0,.013,.069,2.407,0x247362)
   box(0,.793,s*1.197,.961,.069,.016,0x247362)
  }
  box(0,.703,0,.885,.069,2.328,0xc2c7c1)
  for(let s of wings5){
   rod5(0,.064,.82*s,0,.761,.82*s,.056,0x3e4a48)
   for(let k of wings5){
    rod5(.743*k,.067,s*.82,0,.069,s*.82,.051,0x394845)
    rod5(k*.691,.076,s*.82,k*.053,.601,s*.82,.038,0x344441)
   }
   for(let j=-1;j<=1;j++){
    let v=j*.795
    const u=.812*s,tone=0x222f2d
    rod5(u,.063,v,u,.445,v,.032,tone)
    rod5(u,.102,v,s*.622,.102,v,.037,tone)
    rod5(s*.622,.102,v,s*.562,.082,v,.037,tone)
    rod5(s*.562,.082,v,s*.484,.039,v,.036,tone)
    rod5(s*.484,.039,v,0,.039,v,.036,tone)
    if(j===0)rod5(0,.04,-.82,0,.04,.82,.035,tone)
    cyl(u,.421,v,.114,.041,.044,0x1c453e,12)
    cyl(u,.449,v,.188,.179,.053,0x175548,16)
    cyl(u,.477,v,.181,.188,.021,0x2d8170,16)
    cyl(u,.488,v,.164,.167,.006,0x368c78,16)
   }
  }
  shade5(g,0,.024,0,2.63,3.682,.45)
 })
 fix5(o,table,x,0,z);(b.tables14??=[]).push([x,z])
 b.barriers.push([x-1.056,z-1.317,x+1.056,z+1.317,0])
 const little=prefab5('餐桌调料20',()=>{
  box(0,.023,0,.11,.046,.175,0x2c584c)
  box(0,.049,0,.108,.009,.17,0xd4b070)
  box(0,.072,.023,.106,.042,.114,0x437269)
  box(0,.095,.014,.075,.004,.021,0x152f2d)
  box(0,.105,.014,.057,.029,.002,0xfdfbf6,.026,-.191)
  for(let i of [-1,1]){
   cyl(i*.026,.087,-.055,.016,.018,.067,i>0?0x7e3821:0x4c3021)
   cyl(i*.026,.126,-.055,.017,.021,.016,i>0?0xb33a2b:0xd5d1bd)
   cyl(i*.026,.086,-.055,.019,.019,.022,0xece2bd)
  }
 })
 if(b!==A5||b.tables14.length%5===2)fix5(o,little,0,.831,.398)
}
function canteen5(b){
 const gym=b===A5,D=b.d/2,W=b.w/2,H=b.H
 const o=group5(b.root);b.levels.push(o)
 batch5(o,()=>{
  box(0,-.054,0,b.w,.108,b.d,0xb3b3af)
  paving5(o,0,.015,0,b.w-.36,b.d-.42,'cafe')
  const ceiling=(x,w,z,d)=>box(x,H-.101,z,w,.134,d,0xeeeeda)
  if(gym){
   ceiling(-2.61,27.78,0,b.d)
   ceiling(13.89,5.22,-3.845,38.31)
   ceiling(13.89,5.22,21.955,2.09)
  }else ceiling(0,b.w,0,b.d)
  for(let s of wings5){
   if(s<0)box(s*(W-.169),H/2,0,.177,H,b.d,0xf0f3f2)
   else {
    box(W-.169,.63,0,.177,1.26,b.d,0xf0f3f2)
    box(W-.169,(H+3.19)/2,0,.177,H-3.19,b.d,0xf0f3f2)
    for(let z=-D+2.33;z<D-1.43;z+=3.73)box(W-.169,2.22,z-1.865,.177,1.994,.974,0xf0f3f2)
    box(W-.169,2.22,D-.47,.177,1.994,.94,0xf0f3f2)
   }
   box(s*(W-.274),.556,0,.046,1.123,b.d,0xcbdbd8)
   box(s*(W-.318),.085,0,.07,.168,b.d,0x576667)
   if(s>0){
    for(let z=-D+2.33;z<D-1.43;z+=3.73){
     face5(o,W-.31,2.229,z,2.76,1.965,window5(),-pi/2)
     for(let j=-1;j<2;j++)box(W-.359,2.23,z+j*1.395,.098,2.02,.073,0xdee2e1)
     box(W-.367,2.734,z,.111,.06,2.916,0xe5eae5)
     box(W-.442,1.203,z,.309,.109,2.913,0xe1e3dc)
    }
   }
   box(s*(W+b.opening)/2,H/2,D-.202,W-b.opening,H,.169,0xd5ddd9)
  }
  box(0,H-.593,D-.201,2*b.opening,gym?1.33:1.652,.156,0xe6e9e7)
  if(gym){
   for(const s of wings5)box(s*(W+1.417)/2,H/2,-D+.107,W-1.417,H,.208,0xebeae2)
   box(0,(H+2.49)/2,-D+.107,2.834,H-2.49,.208,0xebeae2)
  }else box(0,H/2,-D+.107,b.w,H,.208,0xebeae2)
  const R=gym?11:6,X=gym?-12.804:-2.41,spacing=(b.d-5.78)/R
  for(let j=0;j<R;j++){
   const z=-D+2.86+spacing*(j+.5)
   const station=prefab5(b.id+(j!==R-1?'serve':'drink'),g=>{
    box(-.864,1.721,0,.108,3.462,spacing,0x626863)
    box(0,.421,0,.426,.842,spacing,0xc7d2d1)
    for(let i=0;i<5;i++)box(.213,.091+i*.179,0,.012,.008,spacing,0x919fa0)
    box(.056,.911,0,1.181,.126,spacing,0x879292)
    box(.029,.994,0,1.283,.042,spacing,0xd0d8d7)
    box(.63,.945,0,.069,.098,spacing,0x636b6b)
    for(let k of wings5){
     box(-.031,1.809,k*(spacing*.5-.045),.123,3.625,.106,0xc3c7be)
     box(.074,2.645,k*(spacing*.5-.059),.074,2.224,.081,0x83908f)
    }
    box(-.201,2.953,0,.648,1.335,spacing,0xe1e9e6)
    box(.125,2.296,0,.347,.17,spacing,0x738183)
    box(.049,2.181,0,.049,.103,spacing,0xeff0e7)
    face5(g,.097,2.14,0,spacing-.216,.044,daylight5,pi/2)
    box(-.403,1.375,0,.279,.044,spacing-.15,0x919d98)
    if(j===R-1){
     for(let k=0;k<14;k++)for(let l=0;l<2;l++){
      let zz=(k-6.5)*Math.min(.196,(spacing-.22)/13),y=1.037+l*.373
      cyl(-.363,y+.164,zz,.068,.075,.26,[0xf3b532,0xb23921,0x6792a4,0x93bb7b][(k+l)%4],9)
      cyl(-.363,y+.304,zz,.039,.049,.047,0xf2f5e8,8)
     }
    }else for(let n=0;n<5;n++){
     const traySpace=Math.min(1,(spacing-.095)/3);let v=(n-2)*.595*traySpace
     box(.173,1.032,v,.699,.061,.539*traySpace,0x657477)
     box(.173,1.081,v,.589,.057,.455*traySpace,[0xc9a467,0x799348,0xb3572a,0xe4dac2,0xa5622b][n])
     for(let k=0;k<9;k++)ball(.18+.217*sin(k*1.5),1.126,v+.146*cos(k*2.8),.061,.038,.058,[0xe2d495,0x506d36,0xe87c4c,0xf4eacf,0x863e1d][n])
     for(let s of wings5){
      box(.173+s*.342,1.093,v,.035,.054,.57*traySpace,0xd5dddb)
      box(.173,1.093,v+.268*traySpace*s,.679,.054,.027,0xadbcc0)
     }
     rod5(-.02,1.132,v,.439,1.255,v-.118,.015,0xeff4f3)
    }
    shade5(g,.03,.024,0,2.48,spacing*1.57)
   })
   fix5(o,station,X,0,z)
  }
  b.barriers.push([-W,-D+2,X+.827,D-2,0])
  for(let z=-D+4.287;z<D-2.56;z+=3.636){
   for(let x of gym?[2.33,5.57,8.81,12.13]:[1.55]){
    if(gym&&z>13&&x>10)continue
    cafeRow5(o,b,x,z)
   }
  }
  for(let j=-D+2.9;j<D-1;j+=4.93){
   box(0,H-.262,j,b.w-.37,.288,.278,0xe2e0d9)
   for(let x of gym?[-12,-8,-4,0,4,8,12]:[0]){
    if(gym&&x===12&&j>13)continue
    if(!gym)ceiling5(o,x,j+.925,1.49,H-.395)
   }
   if(gym)for(let x of [-8,-1.61]){
    box(x,H*.5,j,.475,H,.464,0xf6f5ef);box(x,.564,j,.52,1.13,.52,gym?0xe2dbd3:0xa4b8b1)
    b.barriers.push([x-.451,j-.444,x+.451,j+.444,0])
   }
  }
  if(gym){
   dining22(o,H)
   sodaWindow211(o)
   text5(o,'二楼  ·  大礼堂    ↑',13.19,3.58,20.8,2.392,.423,'#ffffff','#164669')
   b.barriers.push([11.095,15.38,11.48,20.776,0],[15.064,15.38,15.36,20.776,0])
  }
 })
}
async function foodAndHall5(){
 canteen5(T5)
 await buildStep25('学生食堂',79);canteen5(A5)
 await buildStep25('大礼堂',81)
 const b=A5
 const old=dest,former=indoor,previous=walls
 flush()
 indoor=dest=group5(b.root,0,b.H-.054,0)
 walls=[];auditorium4('gym','大礼堂');flush()
 for(let m of walls){
  if(m[2]-m[0]>32||m[3]-m[1]>39)continue
  b.barriers.push([m[0]*.899-.19,m[1]*1.061-.19,m[2]*.899+.19,m[3]*1.061+.19,1])
 }
 indoor.scale.set(.899,.91,1.061)
 indoor.traverse(o=>{if(o.isMesh){o.castShadow=o.receiveShadow=false;if(o.material.emissive)o.material.emissive.set(0x16171a)}})
 b.levels.push(indoor);indoor=former;dest=old;walls=previous
 const a=campusLayout.stairs.gym,end=-a.start-a.depth
 flight5(b,a.x,a.w,a.start,a.depth)
 batch5(b.root,()=>{
  for(let s of wings5){
   for(let i=0;i<=11;i++)box(a.x+s*a.w/2,4.727,-a.start-.01-i*(a.depth-.108)/11,.048,.984,.05,iron5)
   box(a.x+s*a.w/2,5.218,-a.start-a.depth/2+.007,.067,.068,a.depth+.014,0x664338)
   b.barriers.push([a.x+s*a.w/2-.19,end-.11,a.x+s*a.w/2+.19,-a.start+.03,1])
  }
  box(a.x,4.719,end-.02,a.w+.035,.98,.114,0xa7a7a6)
  box(a.x,5.242,end-.02,a.w+.07,.073,.139,0x6c4f3c)
  b.barriers.push([a.x-a.w/2-.08,end-.2,a.x+a.w/2+.11,end+.18,1])
 })
}


;
'use strict'
let inside5=null
function outdoorRoom7(b,u,v){
 const D=b.d/2,X=Math.abs(u)
 if(b===F15||b.kind!=='dorm'||X<b.mid||X>b.w/2-b.sw||Math.abs(v)<D-.561||Math.abs(v)>D+1.25)return
 const h=(feet4.floor-b.base)/b.H,k=clamp(Math.round(h),0,b.n-1)
 let m=b.rooms[k].find(m=>Math.abs(u-m.x)<m.w*.5+.0001&&m.face*v>0)
 if(m)return {m,k,d:(u-m.x)*m.face,r:Math.abs(v)-D}
}
function geom5(x,z){
 for(let b of buildings5){
  let [u,v]=b.local(x,z)
  if(b===Q5&&u>=wingLeft19&&u<=wingRight19&&v< -7.98&&v>=-20)return {b,u,v}
  if(outdoorRoom7(b,u,v))return {b,u,v}
  if(Math.abs(u)<b.w/2+.16 && v>-b.d/2-.15&& v<b.d/2+.17+b.portal)return {b,u,v}
 }
}
// Reuse the same floor rectangles for collision and route smoothing. Sampling
// a long segment at fixed intervals misses short intersections at desk corners.
function classroomSolids20(m){
 if(m.solids20)return m.solids20
 const step=rowGap20(m.w)
 const a=[
  ...[-1,1].map(side=>[.582,m.d/2+side*1.61-.385,1.289,m.d/2+side*1.61+.385]),
  [m.w-.493,m.d-1.057,m.w+1,m.d+1],
  [m.w-.481,-1,m.w+1,.77],
  [-1,-1,.518,m.d+1],
  [-1,2.411,1.61,3.88]
 ]
 // Keep the rear cross aisle continuous around the plant stand.
 for(let i=-1;i<=1;i++){
  const z=m.d*.5+i*deskPair212
  a.push([deskFront212-.281,z-.663,m.w-1.292+.602,z+.663])
 }
 m.solids20=a
 return a
}
function clearClassLine20(m,a,b){
 const [x0,z0]=m.b.local(a.x,a.z),[x1,z1]=m.b.local(b.x,b.z)
 const x=(x0-m.x)*m.face+m.w*.5,z=z0*m.face-threshold19(m)
 const dx=(x1-x0)*m.face,dz=(z1-z0)*m.face
 for(const [l,t,r,h] of classroomSolids20(m)){
  let low=0,high=1
  if(Math.abs(dx)<1.e-7){if(x<=l||x>=r)continue}
  else{
   const ax=(l-x)/dx,bx=(r-x)/dx
   low=Math.max(0,Math.min(ax,bx));high=Math.min(1,Math.max(ax,bx))
   if(low>=high)continue
  }
  if(Math.abs(dz)<1.e-7){if(z<=t||z>=h)continue}
  else{
   const az=(t-z)/dz,bz=(h-z)/dz
   low=Math.max(low,Math.min(az,bz));high=Math.min(high,Math.max(az,bz))
  }
  if(low<high)return false
 }
 return true
}


function roomHeight19(m,u,r,normal){
  const b=m.b,dx=(u-m.x)*m.face
  if(Math.abs(dx)>m.w/2-.225)return Infinity
  if(m.kind==='class'&&m.effects13?.open===false&&r>-.26&&r<.342)return Infinity
  if(r<.302&&Math.abs(dx-m.u)>m.door*.5-.197)return Infinity
  if(m.kind!=='class'&&r<.385&&dx>m.u+m.door*.5-.12&&dx<m.u+1.5*m.door+.2)return Infinity
  if(m.kind==='lift'&&(dx>.474&&r<3.01||dx>2.614&&r>3.09||dx< -2.62&&r>1.47||r>5.69||dx<.115&&dx> -1.879&&r>4.21))return Infinity
  if(m.kind==='press'&&((r>3.171&&Math.abs(dx)>.454)||(r>1.113&&Math.abs(dx)>2.334)))return Infinity
  if(m.kind==='water'&&(r>4.98||r>1.026&&r<4.94&&Math.abs(dx)>2.315))return Infinity
  if(m.kind==='class'){
   let bX=dx+m.w*.5
   const rects=classroomSolids20(m)
   for(let j=0;j<rects.length;j++){
    const a=rects[j]
    if(bX>a[0]&&bX<a[2]&&r>a[1]&&r<a[3])return Infinity
   }
   if(bX<1.68&&Math.abs(r-m.d/2)<1.071)return normal+.184
  }else if(m.kind==='bed'){
   const {W,X:bx}=lodgings7(b,m)
   if(b===F15&&r<1.071&&(dx>.229||dx<-.364))return Infinity
   if(r>.156&&r<=1.057&&Math.abs(dx)>m.w*.5-.76)return Infinity
   if(r>.917&&Math.abs(dx)>Math.max(.154,bx-W*.5-.152))return Infinity
  }else if(m.kind==='office'){
   const u=Math.abs(dx),W=deskBank20(m)
   if(r>deskRow20(0)-.985&&r<deskRow20(2)+.982&&u>W-.765)return Infinity
   if(r>m.d-.932&&u<(m.w>6?1.187:.941))return Infinity
   if(u>W-1.273&&Math.abs(r-deskRow20(clamp(Math.round((r-1.918)/1.59),0,2)))<.469)return Infinity
  }else if(m.kind==='meeting'){
   if(r>1.01&&r<5.79&&Math.abs(dx)<1.65)return Infinity
  }else if(m.kind==='library'){
   if(r>1.448&&r<5.452&&dx< -2.669)return Infinity
   if(dx< -2.126&&dx> -2.935&&[2.224,3.461,4.68].some(z=>Math.abs(r-z)<.45))return Infinity
   if(r>1.36&&r<5.86&&[-1.33,.43,2.19].some(a=>Math.abs(dx-a)<.427))return Infinity
  }
  return normal
}
function doorLeaf20(b,u,v){
 const C=b===Q5&&v< -8.2?13.58:b.cH
 if(Math.abs(v)>C+.19||Math.abs(v)<C-1.446)return false
 const floor=clamp(Math.round(((feet4?.floor??b.base)-b.base)/b.H),0,b.n-1)
 for(const m of b.rooms[floor]){
  if(m.kind!=='class'||!m.door13||threshold19(m)!==C||m.face*v<0||Math.abs(u-m.x)>m.w*.51)continue
  const a=m.door13.rotation.y,r=m.face*v-C+.183,x=(u-m.x)*m.face-m.u-m.door*.5
  if(x>1.31||x< -1.31)continue
  const t=clamp(-x*cos(a)+r*sin(a),0,m.door-.043)
  return Math.hypot(x+t*cos(a),r-t*sin(a))<.222
 }
 return false
}

function height5(x,z){
 // Treads are drawn individually. The continuous incline follows their tops to
 // keep a walking camera level between successive 16 cm risers.
 for(let b of buildings5){
  const [u,v]=b.local(x,z),D=b.d/2,C=b.cH,X=Math.abs(u),W=b.w*.5
  if(b.kind==='school'&&X<W&&doorLeaf20(b,u,v))return Infinity
  if(b===Q5&&u>=Q5.mid&&u<=lift20.x+1.554&&v< -C+.368&&v> -C-2.97)return sillHeight20(u,v)
  const gate=outdoorRoom7(b,u,v)
  if(gate){
    const {m,k,d,r}=gate
    if(r>.984||Math.abs(d)>m.w*.5-.261)return Infinity
    if(r<.161&&Math.abs(d)>.257||r>=.161&&Math.abs(d-.437)<.159&&r<.862)return Infinity
    return b.base+b.H*k
  }
  if(b===Q5&&u>wingLeft19-.19&&u<wingRight19+.19&&v< -C+.283&&v> -20.19){
   const floor19=clamp(Math.round(((feet4.floor??b.base)-b.base)/b.H),0,b.n-1)
   const y19=b.base+floor19*b.H,conn=Math.abs(u-pass19)
   if(conn<1.27&&v>=-8.31)return y19
   if(v<=-7.61){
    if(v> -8.264||u<wingLeft19+.261||u>wingRight19-.261||v< -19.604)return Infinity
    if(v> -13.32)return y19
    const m=b.rooms[floor19].find(m=>m.front19&&Math.abs(u-m.x)<=m.w*.5)
    return m?roomHeight19(m,u,-v-m.front19,y19):Infinity
   }
  }
  if(X>W+.185||v< -D-(b.kind==='school'?.43:.185))continue
  if(v>D+.185){
   if(b.kind==='dorm'&&v<D+3.72&&X<3.37){
    if(X>2.97)return Infinity
    return b.base-.128*clamp(Math.floor((v-D-2.57)/.359)+1,0,3)
   }
   if(b.kind==='school'&&v<D+b.portal+.16&&X<b.mid+.15){
    if(feet4.floor>b.base+2.4||X>b.mid-.232)return Infinity
    return v>D+b.portal-.63&&X>b.opening-.173?Infinity:b.base
   }
   if(v>D+b.portal+.29||X>b.opening+.35)continue
  }
  if(b.kind==='school'&&v< -C+.24&&X>core19(b)*.5&&X<b.mid){
    let i=clamp(Math.round(((feet4.floor??0)-b.base)/b.H),0,b.n-1)
    if(v< -C+.04&&(X<core19(b)*.5+.232||X>b.mid-.222))return Infinity
    if(v< -D+.35&&(i||Math.abs(X-passage19(b))>(b.mid-core19(b)/2)*.5-.23))return Infinity
    return b.base+i*b.H
  }
  if(X>W-.266||v< -D+.344)return Infinity
  const floor=feet4?.floor??b.base,hi=Math.max(0,Math.round((floor-b.base)/b.H)),level=clamp(hi,0,b.n-1)
  if(v>D-.541){
   if(level>0||X>(b.kind==='school'?b.mid-.26:b.opening-.189))return Infinity
   return b.base
  }
  let normal=b.base+b.H*level
  for(let r of staircases5)if(r.b===b){
   let dx=u-r.x,L=-v-r.start,A=Math.abs(dx)
   if(L<=-.012||L>r.depth+.225||A>r.sw/2+.031)continue
   if(b.kind==='school'&&!r.split&&Math.hypot(A-r.sw/2+.421,L-r.depth+.574)<.351)return Infinity
   const seam=r.split?Math.abs(A-r.sw*.19):A
   if(A>r.sw/2-.203||L>r.depth-.233||L<r.run+.349&&seam<.174)return Infinity
   let frac=clamp(L/r.run,0,1)*.5
   if(r.split?A>r.sw*.19:dx>0)frac=1-frac
   const base=Math.round((floor-b.base)/b.H-frac)
   if(base<0||base>=b.n-1)return Infinity
   return b.base+(base+frac)*b.H
  }
  if(b===F15&&!level)return dutyHeight212(u,v)
  if(b===A5&&level===1&&campus211.netMode&&X<.212&&Math.abs(v+13.591)<3.475)return Infinity
  if(b.kind==='staff'||b===A5||b===K20){
   for(let bBox of b.barriers)if(level===bBox[4]&&u>bBox[0]&&u<bBox[2]&&v>bBox[1]&&v<bBox[3])return Infinity
   if(b===A5&&level===1&&v< -17.2&&X<8.65)return normal+clamp((-17.2-v)*.76,0,1.05)
   return normal
  }
  if(b===Q5&&level===1&&(X<2.412&&v>1.486&&v<6.491||Math.abs(v-6.94)<.482&&(Math.abs(X-1.87)<.462||Math.abs(X-3.04)<.462)))return Infinity
  if(b===Z5&&level===1&&X<1.88&&v>1.446&&v<7.426)return Infinity
  let az=Math.abs(v)
  if(b===Z5&&u>W-b.sw&&level<5&&v>.442)return bathHeight20(b,u,v,level,normal)
  if(az<C-.259)return normal
  if(v>0&&X<b.mid&&b.center23?.[level])return roomHeight19(b.center23[level],u,az-C,normal)
  if(X<b.mid-.255){
   if(v>0)return normal
   if(b.kind==='school'&&az<C+.03)return normal
   return Infinity
  }
  if(b.kind==='school'&&X>W-b.sw&&v>0)return bathHeight20(b,u,v,level,normal)
  if(X>W-b.sw){
   if(v<0&&az<C+.01)return normal
   return Infinity
  }
  if(az>D-.396)return Infinity
  let m=b.rooms[level].find(o=>o.face*v>0&&!o.front19&&Math.abs(o.x-u)<=o.w*.5)
  if(!m)return Infinity
  return roomHeight19(m,u,az-C,normal)
 }
 return null
}
function visibility5(){
 let hit=geom5(cam.position.x,cam.position.z)
 if(hit && cam.position.y>hit.b.base+hit.b.H*hit.b.n+.03)hit=null
 inside5=hit?.b||null
 for(let b of buildings5){
  let [x,z]=b.local(cam.position.x,cam.position.z)
  let eyeY=cam.position.y-b.base-1.58
  const y=Math.max(0,Math.round(eyeY/b.H))
  const approach=b===A5&&Math.abs(x)<5&&z< -22&&z> -30&&eyeY<2.66||Math.abs(x)<18&&z>b.d/2-1&&z<b.d/2+24&&eyeY<8
  let back19=b.kind==='school'&&Math.abs(x)<b.mid+2&&z< -6&&z> -12&&eyeY<2
  let interior=b.kind==='school'&&Math.abs(Math.abs(x)-b.w/2)<8&&Math.abs(z)<6||hit?.b===b||approach||back19||b===Q5&&Math.abs(x)<11&&z< -7&&z> -24
  if(b.shell7)b.shell7.visible=!back19&&!(hit?.b===b&&(b===Z5&&Math.abs(x)<b.mid||b===Q5&&Math.abs(z)<7.88||b===A5||b===T5||Math.abs(z)>b.cH-.23&&Math.abs(x)>b.mid||Math.abs(x)>b.w*.5-4.7||z< -b.cH+.1||eyeY>1.5))
  if(b.annex19)b.annex19.visible=!(hit?.b===b&&x>15.4)
  b.root.visible=interior
  if(!interior)continue
  let stair=staircases5.some(t=>t.b===b&&Math.abs(t.x-x)<t.sw/2+1.5&&-z>t.start-2.63)
  for(let [i,o] of b.levels.entries()){
   o.visible=(b===Z5||b===Q5)&&i<2&&y<=1&&Math.abs(x)<9||i===y||stair&&Math.abs(i-y)===1||approach&&i===0
   if(!o.visible)continue
   for(let m of b.rooms[i]||[]){
    const dx=Math.abs(x-m.x)
    m.model.visible=dx<(b.kind==="dorm"?b.step*1.69:mobile?8:13.2)&&Math.abs(z+(m.front19||0))<9&&i===y
    m.panel.visible=dx<27&&i===y
    if(mobile&&m.hardware20)m.hardware20.plate.visible=m.hardware20.cord.visible=m.model.visible
   }
  }
 }
 for(let sec of sections5)sec.o.visible=sec.b.root.visible&&Math.abs((sec.f-1)*sec.b.H+sec.b.base-cam.position.y+1.6)<sec.b.H*1.7
 // At the entrance the exterior and interior share the depth buffer. Cull the
 // campus only after the door and the full vestibule are behind the camera.
 const deep=hit&&hit.v<hit.b.d/2-.95
 campus.visible=true
 students.visible=false
 sky.visible=true
 snow.visible=!deep
}

;
'use strict'
// Full-resolution contact shading, luma-edge AA, highlight spread and restrained film response.
// WebGL1: never allocate a depth texture unless hardware and target support it.
let lens6=null
function prepareLens6(){
 const gl=renderer.getContext?.()
 if(!gl||!gl.getExtension('WEBGL_depth_texture')||!gl.checkFramebufferStatus)return false
 const size=new T.Vector2(1,1),world=new T.Scene(),camera=new T.Camera()
 const material=new T.ShaderMaterial({
  uniforms:{...climate15,sceneRGB:{value:null},zBuffer:{value:null},px:{value:size},planes:{value:new T.Vector3()},night13:{value:0},light13:{value:1},indoor:{value:0},phase:ambience6.phase},
  depthTest:false,depthWrite:false,
  vertexShader:`varying vec2 st;
   void main(){st=uv;gl_Position=vec4(position.xy,0.,1.);}`,
  fragmentShader:`
   varying vec2 st;uniform vec4 film15;uniform vec4 tone15;uniform sampler2D sceneRGB,zBuffer;uniform vec2 px;
   uniform vec3 planes;uniform float indoor,phase,night13,light13;
   float zAt(vec2 p){
    float z=texture2D(zBuffer,p).r;
    return planes.x*planes.y/(planes.y-z*(planes.y-planes.x));
   }
   float pairAt(vec2 off,float z,float range){
    float a=zAt(st+off),b=zAt(st-off);
    // Projective depth is affine across a plane. Measure departures from that plane.
    vec2 dz=z-vec2(a,b);
    vec2 each=dz/(range+vec2(.001));
    float cv=clamp((dz.x/max(.02,a)+dz.y/max(.02,b))*z/range,0.,1.);
    vec2 m=smoothstep(vec2(.021),vec2(.26),each)*(1.-smoothstep(vec2(.55),vec2(1.58),each));
    return (m.x+m.y)*smoothstep(.021,.37,cv);
   }
   float luma6(vec3 c){return dot(c,vec3(.25,.629,.121));}
   vec3 rgb6(vec2 p){return texture2D(sceneRGB,p).rgb;}
   void main(){
    vec3 rgb=rgb6(st);float l=luma6(rgb);
    vec3 a=rgb6(st+px*vec2(-.68,.68)),b=rgb6(st+px*.68);
    vec3 c=rgb6(st-px*.68),d=rgb6(st+px*vec2(.68,-.68));
    vec4 g=vec4(luma6(a),luma6(b),luma6(c),luma6(d));
    float hi=max(l,max(max(g.x,g.y),max(g.z,g.w))),lo=min(l,min(min(g.x,g.y),min(g.z,g.w)));
    vec2 along=vec2(g.z+g.w-g.x-g.y,g.x+g.z-g.y-g.w);
    along=px*clamp(along/(min(abs(along.x),abs(along.y))+.052),vec2(-2.36),vec2(2.36));
    vec3 sm=(rgb6(st+.36*along)+rgb6(st-.36*along))*.5;
    rgb=mix(rgb,sm,.69*smoothstep(.04,.295,hi-lo));
    vec3 avg=(a+b+c+d)*.25;
    rgb+=clamp((rgb-avg)*.14,vec3(-.014),vec3(.014));
    float z=zAt(st);
    if(z<136.){
     float reach=mix(.5,.26,indoor)+z*.013;
     float radius=clamp(planes.z*reach/z,1.6,23.);
     float jitter=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.00584))));
     vec2 r=px*radius*(.732+.538*jitter);
     float ao=pairAt(r*vec2(.208,.087),z,reach*.44)
       +pairAt(r*vec2(-.091,.235),z,reach*.47)
       +pairAt(r*vec2(.357,.357),z,reach*.69)
       +pairAt(r*vec2(-.412,.384),z,reach*.71)
       +pairAt(r*vec2(.838,-.127),z,reach)
       +pairAt(r*vec2(.137,.883),z,reach);
     rgb*=1.-min(.232,.056*ao)*(1.-smoothstep(64.,136.,z));
    }
    vec3 light=(rgb6(st+px*vec2(3.,2.))+rgb6(st+px*vec2(-2.,3.))+rgb6(st-px*vec2(3.,2.))+rgb6(st-px*vec2(-2.,3.)))*.25;
    rgb+=max(light-.762,vec3(.0))*.094;

    vec3 fog13=rgb6(st+px*vec2(10.,5.))+rgb6(st-px*vec2(9.,6.))+rgb6(st+px*vec2(-5.,11.))+rgb6(st+px*vec2(6.,-10.));
    rgb+=vec3(1.,.88,.67)*pow(max(0.,luma6(fog13)*.25-.68),2.)*.32;
    float lum13=luma6(rgb);
    rgb*=mix(vec3(.98,.988,1.016),vec3(1.027,.999,.955),smoothstep(.12,.88,lum13));
    rgb*=mix(vec3(1.),vec3(1.,.979,.936),indoor*.52);
    float Y=luma6(rgb);
    rgb=mix(vec3(Y),rgb,1.032-.02*indoor);
    rgb+=rgb*(1.-rgb)*(rgb-.422)*.34;
    rgb=rgb*vec3(1.009,1.001,.99)+vec3(.007,.011,.018)*pow(max(.0,1.-Y),2.);
    rgb-=max(rgb-.889,vec3(0.))*.278;

    float glow13=smoothstep(.73,.94,max(rgb.r,rgb.g))*(1.-smoothstep(.0,.12,rgb.b-rgb.r));
    float outside13=max(1.-indoor,smoothstep(9.,15.,z));
    vec3 dark13=mix(vec3(.57,.64,.83),vec3(.165,.223,.396),outside13);
    vec3 nightCol13=rgb*dark13+vec3(.009,.015,.038);
    nightCol13+=vec3(.54,.417,.232)*glow13*(1.-smoothstep(128.,215.,z))*(.29+.71*light13);
    nightCol13+=vec3(.11,.108,.13)*indoor*light13*(1.-outside13);
    rgb=mix(rgb,nightCol13,night13);
    rgb*=1.-.21*(1.-light13)*indoor*(1.-outside13);
    vec2 corner=st*2.-1.;rgb*=1.-.044*dot(corner,corner);
    if(film15.z>.01){
      float blur15=clamp(abs(1.-film15.y/max(z,.05)),0.,1.)*film15.z;
      if(blur15>.21){
       vec3 sum15=vec3(.0);float wt15=.0;
       for(int i=0;i<18;i++){
        float q15=float(i)+.5,k15=q15*2.39996;
        vec2 v15=st+vec2(cos(k15),sin(k15))*px*blur15*sqrt(q15/18.);
        float w15=.16+.84*smoothstep(.38,.96,zAt(v15)/max(.1,z));
        sum15+=rgb6(v15)*w15;wt15+=w15;
       }
       rgb=mix(rgb,sum15/wt15,smoothstep(.21,1.91,blur15)*.91);
      }
    }
    rgb*=exp2(film15.x+tone15.x);
    // Soft shoulder for bright walls, modest toe lift and warm sun / cool shade.
    float gray27=dot(rgb,vec3(.2126,.7152,.0722));
    vec3 grade27=mix(vec3(-.006,.0,.012),vec3(.026,.009,-.013),smoothstep(.25,.86,gray27));
    rgb+=grade27*(1.-night13);
    rgb=mix(vec3(gray27),rgb,1.043);
    rgb-=.223*max(vec3(.0),rgb-.886);
    vec3 col15=rgb;
    if(film15.w>.5&&film15.w<1.5)col15=rgb*vec3(1.082,1.007,.907)+vec3(.022,.003,.0);
    else if(film15.w>1.5&&film15.w<2.5)col15=rgb*vec3(.914,1.008,1.081);
    else if(film15.w>2.5&&film15.w<3.5)col15=mix(rgb,vec3(.81,1.,.983),.09)*vec3(1.036,1.06,1.023);
    else if(film15.w>3.5)col15=.05+pow(max(.0*rgb,rgb),vec3(.97,1.,1.08))*.94+vec3(.028,.003,.0)+.044*(fract(sin(dot(st,vec2(53.,92.)))*7358.)-.5);
    gl_FragColor=vec4(col15,1.);

   }`
 })
 const tri=new T.Mesh(new T.PlaneBufferGeometry(2,2),material)
 tri.frustumCulled=false;world.add(tri)
 return {world,camera,u:material.uniforms,gl,size}
}
// A room-divider rectangle and the eye define a five-sided shadow volume.
// Only skip a draw when all eight corners of its expanded world bounds are
// behind the divider, inside the four edge planes. Windows, door gaps, blinds,
// movable furnishings, foliage and the roof are never used as occluders.
const views20={off:false,box:new T.Box3(),cache:new WeakMap(),depth:[],n:0}
function addShield20(ax,d,u,v,b,t){
 const V=views20,E=ax?V.z:V.x,A=ax?V.x:V.z,R=Math.abs(d-E)
 // Never let a near-clipped wall hide the next room.
 if(R<Math.max(.45,cam.near*4)||R>47)return
 const s=d>E?1:-1
 const k=V.n++,out=V.depth[k]??=(new Float64Array(7))
 out[0]=ax;out[1]=s;out[2]=R+.027
 out[3]=(u+.024-A)/R;out[4]=(v-.024-A)/R
 out[5]=(b+.022-V.y)/R;out[6]=(t-.022-V.y)/R
}
function sight20(){
 const V=views20
 V.n=0;cam.campusTest20=null
 if(V.off)return
 const E=cam.position
 // The two teaching buildings share orientation. On this map only one
 // group of classroom partitions can be between the observer and a target.
 let b=inside5
 if(!b||!b.rooms.length)b=buildings5.find(q=>q.rooms.length&&q.root.visible)
 if(!b||!b.root.visible)return
 V.x=b.c*(E.x-b.x)-b.s*(E.z-b.z)
 V.z=b.s*(E.x-b.x)+b.c*(E.z-b.z)
 V.y=E.y-b.base;V.b=b
 const C=b.cH,d=b.d/2,mid=b.mid
 for(const [i,o] of b.levels.entries()){
  if(!o.visible)continue
  let y=b.H*i,h=y+b.H-.139
  for(let s of wings5){
   addShield20(0,s*(mid-.036),C,d,y,h)
   if(i===0&&b.kind==='school')continue
   const gap=i===0?b.opening:.88*mid
   addShield20(1,d-.192,s<0?-mid:gap,s<0?-gap:mid,y,h)
  }
  for(const m of b.rooms[i]){
   if(!m.wall13?.visible||!m.frame13.visible||m.kind==='lift')continue
   const a=m.x-m.w*.5,r=m.x+m.w*.5,q=m.face*threshold19(m),l=q+m.face*m.d
   const m0=Math.min(q,l),m1=Math.max(q,l)
   for(const e of [a+.04,r-.04]){
    // Only the nearer of the two walls can occlude things beyond this bay.
    if(e===r-.04&&V.x<a||e===a+.04&&V.x>r)continue
    addShield20(0,e,m0,m1,y,h)
   }
   const g=m.x+m.u*m.face
   const D=m.door/2
   // Corridor clerestories begin at 1.87m. Dormitory entries do not have them.
   if(m.face*V.z<threshold19(m)+12){
    const ey=m.kind==='bed'?h:y+1.862
    addShield20(1,q,a,g-D,y,ey)
    addShield20(1,q,g+D,r,y,ey)
   }
  }
 }
 if(V.n)cam.campusTest20=through20
}
function through20(o,frustum){
 const g=o.geometry
 // Leave skinned, displaced, deformable and streamed geometry untouched.
 if(!o.isMesh||o.isSkinnedMesh||!g.isBufferGeometry||g.isInstancedBufferGeometry||g.attributes.position?.version||g.morphAttributes?.position)return true
 const mat=o.material
 if(!mat||Array.isArray(mat)||mat.isRawShaderMaterial||mat.displacementMap)return true
 if(mat.isShaderMaterial&&mat.name!=='无色玻璃 · 菲涅耳反射'&&!mat.name.startsWith('窗光 · ')&&!mat.name.startsWith('窗边日光 · ')&&!mat.campusBound20)return true
 if(!mat.campusBound20&&mat.onBeforeCompile!==T.Material.prototype.onBeforeCompile&&!mat.f27)return true
 const V=views20,b=V.b,k=o.matrixWorld.elements
 let geom=V.cache.get(g)
 if(!geom){
  if(!g.boundingBox)g.computeBoundingBox()
  const box=g.boundingBox
  if(!box||box.isEmpty())return true
  const c=box.getCenter(vec()),h=box.getSize(vec()).multiplyScalar(.5)
  geom={c,h};V.cache.set(g,geom)
 }
 const {c,h}=geom,abs=Math.abs
 const X=k[0]*c.x+k[4]*c.y+k[8]*c.z+k[12],Y=k[1]*c.x+k[5]*c.y+k[9]*c.z+k[13],Z=k[2]*c.x+k[6]*c.y+k[10]*c.z+k[14]
 const A=abs(k[0])*h.x+abs(k[4])*h.y+abs(k[8])*h.z+.018
 const B=abs(k[1])*h.x+abs(k[5])*h.y+abs(k[9])*h.z+.018
 const C=abs(k[2])*h.x+abs(k[6])*h.y+abs(k[10])*h.z+.018
 const box=V.box
 box.min.set(X-A,Y-B,Z-C);box.max.set(X+A,Y+B,Z+C)
 if(!frustum.intersectsBox(box))return false
 const e=cam.position,x=b.c*(X-e.x)-b.s*(Z-e.z),z=b.s*(X-e.x)+b.c*(Z-e.z),y=Y-e.y
 const w=b.c?A:C,d=b.c?C:A
 for(let i=0;i<V.n;i++){
  const f=V.depth[i],ax=f[0],depth=f[1]*(ax?z:x),extent=ax?d:w,lo=depth-extent
  if(lo<f[2])continue
  const hi=depth+extent,u=ax?x:z,r=ax?w:d
  if(u-r<=f[3]*(f[3]>0?hi:lo)||u+r>=f[4]*(f[4]>0?lo:hi))continue
  if(y-B<=f[5]*(f[5]>0?hi:lo)||y+B>=f[6]*(f[6]>0?lo:hi))continue
  return false
 }
 return true
}

function frame6(){
 finish27.step()
 monuments27.update()
 distance23()
 frame21()
 window.life14?.waterPass20()
 window.life14?.prepareRoom20()
 reflection20()
 sight20()
 if(window.low4&&!E15.photo){if(lens6?.rt){lens6.rt.dispose();lens6.rt=null}return renderer.render(scene,cam)}
 if(lens6===null)lens6=prepareLens6()
 if(!lens6)return renderer.render(scene,cam)
 const {gl,u,size,world,camera}=lens6
 const w=canvas.width,h=canvas.height
 if(!w||!h)return
 if(!lens6.rt||lens6.rt.width!==w||lens6.rt.height!==h){
  if(lens6.rt)lens6.rt.dispose()
  const rt=campusResources.target(w,h,{minFilter:T.LinearFilter,magFilter:T.LinearFilter,stencilBuffer:false,depthBuffer:true})
  rt.texture.generateMipmaps=false;rt.depthTexture=new T.DepthTexture(w,h,T.UnsignedIntType)
  renderer.setRenderTarget(rt)
  const ok=gl.checkFramebufferStatus(gl.FRAMEBUFFER)===gl.FRAMEBUFFER_COMPLETE
  renderer.setRenderTarget(null)
  if(!ok){rt.dispose();lens6=false;return renderer.render(scene,cam)}
  lens6.rt=rt;size.set(1/w,1/h)
  u.sceneRGB.value=rt.texture;u.zBuffer.value=rt.depthTexture
 }
 u.planes.value.set(cam.near,cam.far,.5*h*cam.projectionMatrix.elements[5])
 u.indoor.value=inside5?1:0
 renderer.render(scene,cam,lens6.rt,true)
 lens6.calls27=renderer.info.render.calls;lens6.faces27=renderer.info.render.triangles
 renderer.render(world,camera,null,true)
}


;
// FC1 · V8 | +x east, -z towards the rear gate, distances in metres
function turnTable7(x,z,make){
 const p0=fcCount20
 if(p0>390000){flush();return turnTable7(x,z,make)}
 make()
 for(let i=p0;i<fcCount20;i+=3){
   const a=pos[i]-x,b=pos[i+2]-z;pos[i]=x+b;pos[i+2]=z-a
   const n=norm[i];norm[i]=norm[i+2];norm[i+2]=-n
 }
}
function fence7(){
 flush()
 const root=group5(campus);root.name='操场 · 西弯绿漆铁网'
 const paint=0x187452, rim=0x155241,rad=44.68,n=56
 const net=tex5('wire7',512,512,(a,w)=>{
  a.lineWidth=3;a.strokeStyle='#0d553f'
  for(let i=-1;i<=1;i++)for(let s of [-1,1]){
   a.beginPath();a.moveTo(0,w*i);a.lineTo(w,w*(i+s));a.stroke()
  }
  a.strokeStyle='#398267';a.lineWidth=1.5
  for(let i=0;i<=2;i++)for(let s of [-1,1]){
   a.beginPath();a.moveTo(0,w*i*.5);a.lineTo(w,w*(i*.5+s));a.stroke()
  }
 },true)
 // Two diagonal wire families on a continuous set of bent panels.
 const tex=genTex4(512,(a,W)=>{
  for(let i=-8;i<=16;i++)for(let s of [-1,1]){
   a.beginPath();a.moveTo(0,i*64);a.lineTo(512,i*64+s*512)
   a.strokeStyle='#114a37';a.lineWidth=5.4;a.stroke()
   a.strokeStyle='#258057';a.lineWidth=3.6;a.stroke()
  }
 })
 tex.name='菱形铁丝';const mat=new T.MeshLambertMaterial({map:tex,transparent:true,depthWrite:false,alphaTest:.01,side:T.DoubleSide})
 const step=pi/n,W=2*rad*sin(step/2),mesh=new T.PlaneBufferGeometry(W,2.36)
 for(let i=0;i<4;i++){const u=mesh.attributes.uv;u.setXY(i,u.getX(i)*6,u.getY(i)*5.65)}
 batch5(root,()=>{
  for(let i=0;i<=n;i++){
   const a=pi*.5+i*step,X=-50+cos(a)*rad,Z=7+sin(a)*rad
   cyl(X,1.31,Z,.047,.047,2.61,paint);cyl(X,.134,Z,.078,.08,.24,rim)
   cyl(X,2.63,Z,.041,.055,.045,rim)
   if(i===n)break
   const t=a+step/2,r=rad*cos(step/2),x=-50+cos(t)*r,z=7+sin(t)*r
   for(let h of [.13,1.27,2.49])box(x,h,z,.056,.048,W+.018,paint,-t)
   const f=new T.Mesh(mesh,mat);f.position.set(x,1.31,z);f.rotation.y=pi/2-t;root.add(f)
  }
 },true)
}
function paths7(){
 const o=group5(campus);o.name='通向小卖部 · 青石板路'
 // Both the narrow passage and the central landing merge here.
 for(let [x,z,w,d] of [[-53,-95,3.4,33],[-26.5,-110,53,3.1],[47.94,-88.83,2.67,15.51],[46.45,-96.46,5.32,1.96],[45.11,-105.7,2.16,18.52],[33.3,-114.94,24.98,2.12],[21,-112.38,2.24,7.2],[11,-110.08,20,2.86],[0,-110.65,4.65,13.45]]){
   let q=paving5(o,x,.043+o.children.length*.0006,z,w,d,'path')
   q.name='石板路';q.material.color.set(0xeeeeeb)
 }
}
function annex7(){
 const root=Q5.annex19=group5(campus,32.4,0,-106);root.name='启凤楼 · 东侧连体附楼'
 const P=0xeae9e3,G=0xbfc1bd,K=0x505965,S=0x899091,W=10.9,D=6,H=24.15
 wall(32.4,-106,21.8,12)
 const rand=seeded4(63878)
 batch5(root,()=>{
  box(0,H/2,0,W*2,H,2*D,P)
  for(let side of wings5){
   for(let edge of [false,true]){
    const n=edge?4:7,L=edge?D:W
    function B(u,y,v,w,h,d,c){box(edge?side*(W+v):u,y,edge?u:side*(D+v),edge?d:w,h,edge?w:d,c)}
    B(0,1.94,.051,L*2,3.88,.11,0xc5c5bf)
    B(0,3.94,.118,L*2,.14,.28,S)
    for(let j=0;j<n;j++){
     const u=(j-(n-1)*.5)*(L*2-.54)/n
     for(let f=0;f<7;f++){
       const y=2.66+3.29*f,base=.11
       B(u,y,base,2.15,1.95,.138,K)
       for(let k of wings5)B(u+k*.499,y,base+.078,.953,1.76,.02,[0x415967,0x374d59,0x607582,0x526975][Math.floor(rand()*4)])
       B(u,y+.45,.24,2.04,.052,.085,0x9babb1)
       B(u,y-1.02,.21,2.32,.088,.39,G)
       if((j+f*3)%11===2){
        B(u+.46,y-1.28,.344,.78,.41,.39,0xdddcd7)
        for(let l=-2;l<=2;l++)B(u+.46,y-1.28+.051*l,.546,.424,.024,.019,0x727577)
       }
     }
    }
    for(let i=-1;i<=1;i++) B(i*(L-.29),H/2,.139,.136,H,.21,G)
    B(0,H+.43,.003,2*L,.86,.23,P);B(0,H+.89,.02,2*L+.18,.104,.352,0x808583)
   }
  }
  box(0,H+.017,0,2*W,.11,2*D,0x969999)
  box(2,H+.124,.8,8.6,.16,5.83,0x9a9a96)
  for(let n=0;n<3;n++){box(n*2.3-6,H+.35,-3,1.94,.48,1.11,G);cyl(n*2.3-6,H+.63,-3,.39,.42,.079,K,24)}
 },true)
}
function rear7(){
 for(const b of [Q5,Z5]){
  const o=group5(campus,b.x,0,-100,pi),q=b===Q5,a=passage19(b),h=b.base
  o.name=b.name+' · 双侧后门'
  batch5(o,()=>{
   for(let s of wings5){
    box(s*(b.mid-.06),h+1.28,.06,.183,2.56,.21,0xd4d1c7)
    if(q){
     box(s*3.87,.839,1.55,.18,1.678,3.1,0xbbbbba)
     box(s*3.81,2.396,2.816,.201,3.122,.201,0xb3b7b6)
    }
   }
   box(0,h+2.791,.897,b.mid*2+.39,.474,1.928,0x999d9b)
   box(0,h+3.046,.897,b.mid*2+.55,.072,1.998,0xd6d7d0)
   text5(o,b.name.split('').join(' '),0,h+2.789,1.871,1.655,.381,'#84352a',null)
   if(q){
    box(0,.531,1.602,7.73,1.07,3.21,0xafafb0)
    for(let j=0;j<8;j++){
     let y=1.066-j*.13,z=3.35+.34*j
     box(0,y/2,z,7.677,y,.34,0x85888b)
     box(0,y-.012,z,7.68,.031,.348,0xb9b9b6)
     box(0,y+.004,z+.122,7.67,.005,.025,0x686b6d)
    }
   }
  },true)
  for(let s of wings5)for(let t of wings5){
   const w=(b.mid-core19(b)/2)*.496,r=group5(o,s*a,h,.116),leaf=group5(r,t*w*.5)
   leaf.userData.rear19={x:b.x-s*a,s:t,w}
   leaf.name='后门 · 感应移门';qfDoors41.push(leaf)
   batch5(leaf,()=>{
    for(let side of wings5)box(side*(w/2-.024),1.245,0,.048,2.49,.065,0x717775)
    for(let y of [.074,1.027,2.434])box(0,y,0,w,.124,.065,0x939897)
    face5(leaf,0,1.234,0,w-.047,2.342,window5())
   },true)
  }
 }
}
// Cream ribbed metal fascia, six high windows, a tall recessed glazed wall and a bronze portal.
// Distances from the slanted glass wall, in metres. The side flights and
// the main entrance meet on a single raised apron with an inside return.
const gym23=campusLayout.gymFront
function frontSteps23(){
 const {rise,landing,tread,wide,count,ground,insideRise,insideTread,returnHalf,threshold}=gym23
 for(let j=0;j<count;j++){
  const v=landing+j*tread,y=ground+(count-j)*rise,w=2*(wide+j*tread)
  box(0,y/2,v/2,w,y,v,0x898987)
  box(0,y-.024,v/2,w+.014,.048,v+.014,0xcac6bc)
  for(const s of wings5){
   box(s*(w/2-.06),y+.002,v/2,.036,.004,v-.093,0x5c5b5b)
   box(s*(w/2-.155),y-.071,v,.235,.089,.036,0x5c5653)
  }
  for(let d of [.057,.097])box(0,y+.002,v-d,w-.17,.004,.013,0x555353)
  for(let i=-10;i<=10;i++)box(i*1.132,y+.002,v-(j?.195:.89),.009,.005,j?.39:1.78,0x777973)
 }
 box(0,.225,-.405,2*returnHalf+.006,.45,.82,0xccc8bd)
 for(let i=0;i<count;i++){
  const h=A5.base+(count-1-i)*insideRise
  box(0,h/2,-threshold-(i+.5)*insideTread,2*returnHalf+.006,h,insideTread,0xaaa9a5)
  box(0,h-.018,-threshold-(i+.5)*insideTread,2*returnHalf+.006,.036,insideTread+.001,0xe0dcce)
  box(0,h+.002,-threshold-(i+1)*insideTread+.05,2*returnHalf-.003,.004,.029,0x6e655f)
 }
}
function frontFloor23(x,z){
 const g=gym23,c=cos(g.angle),s=sin(g.angle),X=x-g.x,Z=z-g.z
 const t=Math.abs(X*c-Z*s),v=X*s+Z*c
 if(v>-g.backGap&&v<g.frontGap&&t>=g.doorway&&t<g.post)return Infinity
 if(v>=0){
  const i=Math.max(0,Math.ceil(Math.max(v-g.landing,t-g.wide)/g.tread))
  if(i<g.count)return g.ground+(g.count-i)*g.rise
 }else if(t<g.returnHalf&&v>-g.returnDepth){
  if(v>-g.threshold)return g.ground+g.count*g.rise
  return A5.base+g.insideRise*clamp(g.count-1-Math.floor((-v-g.threshold)/g.insideTread),0,g.count-1)
 }
 return null
}
function gymFront7(x,z){
 const cream=0xede7d3,metal=0xb4bfc2,low=0x355361,bronze=0x75483a
 const B=(u,y,v,w,h,d,c)=>box(x+u,y,z+v,w,h,d,c)
 const rand=seeded4(9471)
 B(0,12.93,.27,33,6.69,.75,cream)
 B(0,16.343,.27,33.19,.164,.91,0xb0ada1)
 B(0,9.58,.375,24.17,.21,.83,0xa3a091)
 for(let i=-89;i<=89;i++)B(i*.183,12.96,.66,.03,6.62,.041,0xd8d4c5)
 for(let j=0;j<6;j++){
  const u=(j-2.5)*4.1
  B(u,12.966,.679,1.974,2.985,.169,0x444b4a)
  B(u,12.951,.773,1.84,2.86,.033,0x385764)
  B(u,12.96,.808,.043,2.86,.052,0x899695)
  B(u,11.414,.775,2.069,.078,.362,metal)
 }
 for(let s of wings5){
  B(s*14.323,4.802,.276,4.354,9.605,.744,cream)
  for(let i=0;i<23;i++)B(s*(12.242+i*.183),4.799,.661,.03,9.61,.044,0xd8d4c5)
  B(s*14.323,.307,.316,4.36,.614,.85,0xa7a79c)
  B(s*4.53,3.62,.76,1.18,7.24,1.28,bronze)
  B(s*3.92,3.484,1.336,.165,6.96,.16,0x56382f)
  B(s*4.533,.426,.76,1.201,.842,1.302,0x674336)
 }
 B(0,7.408,.76,10.24,1.02,1.28,bronze)
 B(0,6.852,1.33,8.15,.151,.182,0x55392f)
 for(let i=-9;i<=9;i++){
  let xx=i*1.277
  for(let j=0;j<4;j++){
   if(j===0&&Math.abs(xx)<3.92)continue
   if(j===1||j===2){
    face5(dest,xx,1.182+2.374*j,.029,1.279,2.391,glass5)
    B(xx+.631,1.182+2.374*j,.082,.035,2.381,.082,metal)
    continue
   }
   B(xx,1.182+2.374*j,.029,1.272,2.39,.098,[0x284451,0x264651,0x315461,0x365765][Math.floor(rand()*4)])
  }
  if(Math.abs(i)>3)B(xx+.63,4.76,.14,.048,9.52,.16,0x617576)
  else B(xx+.63,6.14,.14,.069,6.72,.15,metal)
 }
 for(let j=1;j<=4;j++)B(0,2.374*j+(j===1?.371:0),.119,24.19,.062,.16,0x839192)
 for(let s of wings5){
  B(s*2.598,1.183,.054,2.79,2.37,.13,low)
  for(let j=0;j<=2;j++)B(s*(1.24+1.32*j),1.192,.151,.087,2.388,.195,metal)
  B(s*2.594,1.09,.156,2.718,.082,.193,metal)
  const leaf=group5(dest,0,.371,.267)
  leaf.name='体育馆 · 前厅感应门'
  batch5(leaf,()=>{
   face5(leaf,s*.608,1.204,0,1.161,2.281,glass5)
   for(let u of [.033,1.192])box(s*u,1.199,0,.056,2.312,.077,metal)
   for(let h of [.072,1.065,2.321])box(s*.61,h,0,1.213,.084,.077,metal)
   cyl(s*.154,1.146,.098,.023,.023,.55,0xe6dfd0)
   text5(leaf,'小 心 玻 璃',s*.617,1.068,.048,.658,.111,'#fafafa','#224e56')
  },true)
  campus211.doors.push({o:leaf,t:s,gym:true})
 }
 B(0,2.791,.37,7.77,.112,.598,0xd2d4cf)
 frontSteps23()
}
function gymSide7(i,X,H,cladding,sheet){
 const part=(z,y,w,h)=>sheet('体育馆 · 吸音墙板',i*X,y,z,w,h,cladding,-i*pi/2)
 part(0,.571,42.5,1.142);part(0,(H+7.277)/2,42.5,H-7.277)
 for(let j=0;j<12;j++)part((j-5.5)*3.6,4.21,j===0||j===11?1.12:1.08,6.14)
}
function district7(){
 const r=seeded4(73019),root=group5(campus);root.name='校外 · 街区远景'
 const colors=[0xc89e88,0xd8b29a,0xc5b099,0xb8957d,0xd9d4c9,0xc99989,0xb3b7b6,0xbbb8af]
 const front=tex5('apartments7',1024,1024,(a,w,h)=>{
  let rnd=seeded4(87)
  a.fillStyle='#d9c6b5';a.fillRect(0,0,w,h)
  for(let j=0;j<5;j++){
   let Y=j*204.8
   a.fillStyle='#c0ad9e';a.fillRect(0,Y,1024,4)
   for(let i=0;i<6;i++){
    const x=23+i*169
    a.fillStyle='#bca491';a.fillRect(x,Y+20,133,161)
    a.fillStyle='#584d44';a.fillRect(x+3,Y+26,127,147)
    for(let t=0;t<3;t++){
     a.fillStyle=['#728594','#495765','#86969b','#4e606a','#a5b0b0'][Math.floor(rnd()*5)]
     a.fillRect(x+11+t*39,Y+33,35,126)
     if(rnd()<.51){a.fillStyle='#e8ded4a1';a.fillRect(x+13+t*39,Y+34,17,121)}
    }
    a.fillStyle='#c4bfad';a.fillRect(x+8,Y+66,115,5)
    a.fillStyle='#ede4db';a.fillRect(x-5,Y+173,142,7)
   }
  }
  grain5(a,w,h,rnd,14)
 })
 const mt=new T.MeshLambertMaterial({map:front.map,side:T.DoubleSide})
 for(let [X,Z,n,rot] of [[0,-157,9,0],[0,106,10,pi],[-132,-30,7,pi/2],[149,-27,8,-pi/2]]){
  for(let i=0;i<n;i++){
   const u=(i-(n-1)/2)*35.7,v=r()*6.2
   const x=X+cos(rot)*u-sin(rot)*v,z=Z-sin(rot)*u-cos(rot)*v
   let N=4+Math.floor(r()*4),H=3.11*N,W=23+r()*8
   let a=group5(root,x,0,z,rot)
   batch5(a,()=>{
    let tint=colors[Math.floor(r()*colors.length)]
    box(0,H/2-.1,0,W,H+.3,11.5,tint);box(0,H+.28,0,W+.32,.34,11.95,0x8d9292)
    for(let s of wings5){
     face5(a,0,H/2,s*5.78,W-.55,H-.74,mt,s===1?0:pi)
     for(let j=-1;j<=1;j++){
      box(9.35*j,H*.5,s*6.07,3.25,H,1.18,tint)
      for(let f=0;f<N;f++){
       box(9.35*j,1.63+3.11*f,s*6.693,2.782,1.852,.087,0x687884)
       for(let q of [-1,1])box(9.35*j+.498*q,1.63+3.11*f,s*6.74,.092,1.859,.104,0xd6d3c7)
       box(9.35*j,.54+3.11*f,s*6.41,3.375,.227,.96,0xe4ddcc)
      }
     }
     box(s*W/2,H/2,.3,.23,H,.212,0xb3ada9)
     for(let f=0;f<N;f++)for(let j of [-1,1])box(s*W/2,1.68+3.11*f,2.289*j,.106,1.56,1.41,0x596875)
     box(W*s*.301,H+.967,-2,3.6,1.42,4.6,0xb6b0aa)
    }
   },true)
  }
 }
}
// Keep V6 lighting chart coordinates for the unchanged desks and joinery.
// Omitted faces are excluded from both web rendering and Blender transfer.
let cuts7=[]
function omit7(fn){
 let a=fcCount20/3;fn();cuts7.push([a,fcCount20/3])
}
function trim7(geo){
 if(!cuts7.length)return
 let ind=[],a=0
 for(let [x,y] of cuts7){for(;a<x;a++)ind.push(a);a=y}
 for(;a<fcCount20/3;a++)ind.push(a)
 geo.setIndex(ind);cuts7=[]
}
function marble7(g,x,y,z,w,d,k){
 let m=tex5('云灰大理石'+k%4,512,128,(a,W,H)=>{
   const r=seeded4(912+k%4),N=noise4(128,r)
   W=a.canvas.width;H=a.canvas.height
   let im=a.createImageData(W,H)
   for(let i=0;i<W;i++)for(let j=0;j<H;j++){
    let u=i*512/(W*62),v=j*128/(H*48),t=N(u,v)+.29*N(u*3,v*3)+.08*N(u*15,v*15)
    let c=137+t*28-27*Math.exp(-74*Math.abs(t-.146))+(r()-.5)*15
    im.data.set([c,c+3,c+5,255],(j*W+i)*4)
   }a.putImageData(im,0,0)
 })
 m.name='云灰大理石'
 face5(g,x,y,z,w,d,m,0,-pi/2)
}
function prism7(o,x,y){
 const r=.175,z=-.075-r*.5
 const mat=cache.enamel7||(cache.enamel7=new T.MeshLambertMaterial({color:0x122749,emissive:0x08142a}))
 const geo=cache.prism7||(cache.prism7=new T.CylinderBufferGeometry(r,r,.702,3,1,false))
 const q=new T.Mesh(geo,mat);q.position.set(x,y,z);q.rotation.y=pi;q.name='班牌 · 封闭三棱柱';o.add(q)
 for(let s of [-1,1]){
  let a=s*2*pi/3
  medallion5(o,x+(r*.5+.0017)*sin(a),y,z+(r*.5+.0017)*cos(a),.291,.68,a,o.userData.label7)
  o.children[o.children.length-1].name='班牌 · 走廊字面'
 }
}
function reveals7(g,m){
 const {b,d,w}=m,bed=m.kind==='bed',h=b.H-.13
 const L=m.door-.043,u=m.u+m.door*.5+L/2+.055
  const W=bed?w-.34:w-1.02,low=bed?.958:.874,hi=bed?2.58:2.804
 for(let k of wings5){
  box(k*(w+W)/4,(hi+low)/2,d,(w-W)/2,hi-low,.142,0xe9e6df)
  if(bed)box(k*W/2,1.769,d-.1,.051,1.643,.068,0xe3e6e3)
 }
 box(0,low/2,d,w,low,.142,0xe9e6df)
 box(0,(h+hi)/2,d,w,h-hi,.142,0xefece4)
 box(0,low/2,d-.077,w,low,.018,0xcab9a5)
 box(0,.062,d-.084,w,.124,.042,0x686867)
}
// Group the new items along the far edge to leave room for the letter and paper.
function snacks18(x,z,row,col){
 const red=0xc54731,ivory=0xece3cf,green=0x91b943
 const u=x-.151,h=.788,sign=col%2===0?-1:1
 function tumbler(v){
  const c=[0xd5afa0,0x96a8ad,0xe2d1bd,0xdedfd7][(row+col)%4]
  cyl(u,h+.114,v,.048,.046,.225,c,20)
  cyl(u,h+.214,v,.049,.049,.009,0xa39a83,18)
  cyl(u,h+.235,v,.049,.05,.032,ivory,20)
  box(u+.004,h+.256,v,.029,.011,.068,0xc7b49f)
  rod5(u,h+.224,v+sign*.042,u+.033,h+.074,v+sign*.071,.006,0xbbaf98)
  rod5(u+.033,h+.074,v+sign*.071,u-.007,h+.182,v+sign*.046,.005,0xd6c7af)
  for(let j=0;j<5;j++)ball(u+.045,h+.141+.012*cos(tau*j/5),v+.012*sin(tau*j/5),.004,.009,.009,0xc78678,1)
 }
 function tea(v){
  cyl(u,h+.074,v,.041,.045,.144,0xe99968,20)
  cyl(u,h+.086,v,.046,.046,.105,0xf9e1b5,20)
  cyl(u,h+.15,v,.039,.046,.032,0xd1df7d,20)
  cyl(u,h+.182,v,.019,.039,.033,0xb8ce62,20)
  cyl(u,h+.211,v,.02,.02,.029,green,16)
  for(let i=0;i<3;i++)box(u+.046,h+.119-i*.013,v,.003,.005,.026+i*.003,0x395338,0,.14-i*.11)
  ball(u+.045,h+.061,v,.004,.019,.017,0xea826b,1)
 }
 function tin(v){
  cyl(u,h+.088,v,.046,.046,.174,red,20)
  for(let y of [.009,.173])cyl(u,h+y,v,.048,.048,y>.15?.014:.005,0xf8bb45,20)
  ball(u+.045,h+.107,v,.003,.033,.028,0xfff1c5,1)
  for(let j=0;j<3;j++)box(u+.045,h+.028+.006*j,v,.004,.003,.034,0xf9d675)
 }
 function pens(v){
  cyl(u,h+.056,v,.039,.035,.108,ivory,16)
  cyl(u,h+.108,v,.034,.034,.009,0x68493c,16)
  for(let j=0;j<5;j++){
   let a=j*tau/5
   rod5(u+.017*cos(a),h+.108,v+.017*sin(a),u+.032*cos(a),h+.178+.018*sin(j*3.96),v+.034*sin(a),.005,[0x526890,0x302d26,0xee9d34,red,0x839b9d][j],7)
  }
 }
 if(row===6&&col===2){
  tumbler(z-.208);pens(z-.086);tea(z+.027);tin(z+.166)
  ball(x+.092,h+.038,z-.242,.043,.041,.043,0xe99142,1)
  rod5(x+.092,h+.069,z-.24,x+.103,h+.081,z-.24,.004,0x655033)
 }else{
  if((row+col)%4===1&&row<6)tin(z-sign*.144)
  if((row*3+col)%5===1&&row<6)tea(z-sign*.247)
  else if((row+col*2)%3===0)tumbler(z-sign*.218)
  if((2*row+col)%6===3){
   box(x+.14,.798,z+sign*.185,.088,.019,.124,0xcd5636,.17)
   box(x+.14,.809,z+sign*.185,.059,.004,.077,0xffd684,.17)
  }
 }
}
function posters18(o,m){
 const x=-m.w/2+.949,d=m.d
 const kraft=tex5('sailing18',512,1024,(a,W,H)=>{
  const navy='#28495b',brush='"STKaiti","Kaiti SC",serif'
  a.fillStyle='#ebeadf';a.fillRect(0,0,W,H)
  function shape(color,...points){
   a.beginPath();for(let q of points)a.lineTo(...q);a.closePath();a.fillStyle=color;a.fill()
  }
  for(let j=0;j<8;j++)for(let i=0;i<3;i++){
   const z=555+25*j+i*6
   shape(['#83b9bf','#abbfbc','#6992a5'][i],[28,z],[107,z-18],[138,z],[211,z-22],[338,z],[258,z+17],[144,z+6])
  }
  for(let [u,t] of [[103,222],[210,116],[293,252]]){
   a.fillStyle=navy;a.fillRect(u,t,5,551-t)
   shape('#b6543f',[u+4,t],[u+49,t+14],[u+4,t+25])
   for(let j=0;j<3;j++){
    let y=t+46+j*(458-t)/3
    shape(j===1?'#749aab':'#c1d6d6',[u-38,y],[u+25,y],[u+39,y+87],[u-55,y+95],[u-46,y+53])
    a.fillStyle=navy;a.fillRect(u-45,y,81,4)
   }
  }
  shape(navy,[49,492],[331,518],[268,600],[109,553])
  shape('#ab6645',[62,511],[310,534],[280,551],[88,532])
  for(let j=0;j<4;j++)ink5(a,'今天也要'[j],423,125+j*128,88,navy,92,brush,800)
  for(let j=0;j<3;j++)ink5(a,'加油鸭'[j],358-j*57,665+j*116,89,navy,98,brush,900)
  a.strokeStyle=navy;a.lineWidth=3
  for(let j=0;j<6;j++){a.beginPath();a.moveTo(21+j*38,48+22*(j%3));a.lineTo(33+j*38,57+22*(j%3));a.lineTo(43+j*38,46+22*(j%3));a.stroke()}
  grain5(a,W,H,seeded4(60),14)
 })
 // A return panel immediately before the rear corner, clear of the moving curtain.
 box(x-.351,1.97,d-.27,.714,1.61,.107,0xf0ede3)
 face5(o,x-.351,1.984,d-.337,.653,1.395,kraft,pi).name='今天也要加油鸭'
 const stamp=tex5('wave18',1024,256,(a,W,H)=>{
  for(let [i,t] of ['年少有为','乘风破浪'].entries()){
   let x=512,y=i?195:61
   if(!i){a.fillStyle='#963f36';a.fillRect(x-209,y-50,418,100)}
   ink5(a,t,x,y,84,i?'#893629':'#fff5df',411,'"STKaiti","Songti SC",serif',800)
  }
  for(let s of wings5){
   let X=512+s*369
   function dot(x,y,r,c){a.fillStyle=c;a.beginPath();a.arc(x,y,r,0,tau);a.fill()}
   a.fillStyle='#375467';a.fillRect(X-52,188,41,55);a.fillRect(X+8,188,41,55)
   a.fillStyle=s>0?'#d86c4a':'#48889a';a.fillRect(X-62,118,124,96)
   dot(X,76,76,'#463a39');dot(X,95,61,'#fadabb')
   for(let k of wings5){dot(X+k*22,90,5,'#3b322d');dot(X+k*33,111,7,'#e6a794')}
   a.strokeStyle='#924631';a.lineWidth=4;a.beginPath();a.arc(X,108,12,.3,2.8);a.stroke()
  }
 },true)
 face5(o,-.284,1.507,.135,1.623,.486,stamp).name='年少有为 · 乘风破浪'
 face5(o,2.717,1.511,.118,.718,.396,map5())
}

function classDetail7(o,m){
 const X=-m.w*.5,Z=m.d*.5,R=seeded4(556),serif='"Kaiti SC","STKaiti","Songti SC",serif'
 function layer(name,w,h,draw,alpha=false){
   const mat=tex5('V8'+name,w,h,draw,alpha);mat.name=name;return mat
 }
 let black=layer('粉笔 · 函数图象',2048,512,(a,W,H)=>{
  const r=seeded4(218)
  let grd=a.createLinearGradient(0,0,W,H)
  for(let [t,c] of [[0,'#2e534a'],[.33,'#43675d'],[.62,'#34594f'],[1,'#27463e']])grd.addColorStop(t,c)
  a.fillStyle=grd;a.fillRect(0,0,W,H)
  for(let n=0;n<380;n++){
   a.strokeStyle=n%2?'#c8d3bf08':'#edebd309';a.lineWidth=1+r()*37
   a.beginPath();let x=r()*W,y=r()*H;a.moveTo(x,y);a.bezierCurveTo(x+89,y-25,x+126,y+34,x+216,y-17);a.stroke()
  }
  function chalk(t,x,y,h,c='#f6f6e1d9'){
   if(x<200)x+=70
   a.font=h+'px '+serif;a.fillStyle=c
   for(let word of t){
    a.save();a.translate(x,y+3*r());a.rotate((r()-.5)*.075);a.fillText(word,0,0);a.restore()
    x+=a.measureText(word).width+2*r()
   }
  }
  chalk('函数的图象与性质',152,91,42,'#f5e3a6')
  chalk('已知  f (x) = x² − 2x − 3',156,181,35)
  chalk('①  求对称轴和顶点坐标',152,249,33)
  chalk('②  写出函数的单调区间',155,311,33)
  chalk('③  当  f (x) < 0  时，求 x 的取值范围',153,371,32)
  chalk('y = (x − 1)² − 4',1328,84,36)
  function stroke(x,y,u,v,c='#f0f2d6c9'){
   a.strokeStyle=c;a.lineWidth=2.75;a.beginPath();a.moveTo(x,y)
   for(let j=1;j<=45;j++)a.lineTo(x+(u-x)*j/45+r(),y+(v-y)*j/45+r());a.stroke()
  }
  stroke(1285,237,1801,237);stroke(1460,414,1460,110)
  stroke(1789,230,1801,237);stroke(1789,244,1801,237)
  stroke(1453,121,1460,110);stroke(1467,121,1460,110)
  chalk('y',1431,128,27);chalk('x',1810,248,26);chalk('O',1428,268,27)
  chalk('−1',1369,226,25);chalk('3',1662,226,25);chalk('(1, −4)',1550,393,25,'#f7ddab')
  for(let n=0;n<7;n++)stroke(1528,240+18*n,1528,248+18*n)
  a.lineWidth=3.9;a.strokeStyle='#ffedb0d9';a.beginPath()
  for(let i=-184;i<=184;i++)a.lineTo(1528+i,369-132*(i/136)**2+r()*1.9)
  a.stroke();grain5(a,W,H,r,25)
 },false)
 box(X+.265,1.62,Z,.097,1.43,4.83,0x4e5852)
 face5(o,X+.326,1.62,Z,4.745,1.375,black,pi/2)
 for(let t of wings5){
  box(X+.322,1.622+t*.716,Z,.075,.044,4.885,0xb9b5a6)
  box(X+.321,1.628,Z+t*2.4,.059,1.442,.042,0xbebfb4)
 }
 box(X+.335,1.624,Z-.431,.041,1.407,.027,0x989b90)
 box(X+.34,.891,Z,.192,.038,4.899,0xb6b8ae)
 for(let j=0;j<7;j++)box(X+.362,.922,Z+.96+j*.153,.019,.017,.105,j%4?0xf4efdb:0xf3ba81,.25*R())
 box(X+.35,.944,Z-1.76,.103,.073,.171,0x8e6a4d)
 const motto=layer('惜时笃志 · 坚韧博学',2048,256,(a,w,h)=>{
  const chars=[...'惜时笃志坚韧博学']
  for(let i=0;i<8;i++){
    const x=1024+(i-3.5)*205+(i<4?-125:125)
    ink5(a,chars[i],x,134,172,'#a7221c',196,serif,900)
  }
 },true)
 box(X+.103,2.686,Z,.027,.642,4.742,0xf1eee6)
 face5(o,X+.122,2.59,Z,4.65,.435,motto,pi/2)
 const clockface=layer('圆形挂钟',512,512,(a,W,H)=>{
  for(let [r,c] of [[255,'#686f70'],[246,'#d3d4c9'],[231,'#fcfcf4']]){
   a.fillStyle=c;a.beginPath();a.arc(256,256,r,0,tau);a.fill()
  }
  for(let j=0;j<60;j++){
   const t=j*pi/30
   a.save();a.translate(256,256);a.rotate(t);a.fillStyle='#34454a';a.fillRect(-2,207,4,j%5?9:19);a.restore()
   if(j%5===0)ink5(a,String(j/5||12),256+171*sin(t),256-171*cos(t),43,'#2c3031',60)
  }
 },true)
 face5(o,X+.194,2.597,Z,.398,.398,clockface,pi/2)
 // A plaque on solid plaster, between the two high corridor windows.
 box(1.014,2.08,.045,.918,1.248,.091,0xf3efe6)
 const field=layer('流动红旗',512,896,(a,W,H)=>{
  function line(m,c){
   a.beginPath();a.moveTo(m,15+m);a.lineTo(W-m,15+m);a.lineTo(W-m,791-m);a.quadraticCurveTo(273,824-m,256,889-m);a.quadraticCurveTo(172,812-m,m,798-m);a.fillStyle=c;a.fill()
  }
  line(0,'#e9ae43');line(22,'#9e201c');line(29,'#d4a34c');line(34,'#b12923')
  ink5(a,'班 级 荣 誉',256,128,60,'#ffe1a3',392,serif,700)
  for(let j=0;j<3;j++)for(let k=-j;k<=j;k+=2){let x=256+k*67,y=256+j*152;a.fillStyle='#f2d096';a.fillRect(x-45,y-45,90,105);a.fillStyle='#ec9b89';a.fillRect(x-39,y-39,78,93);ink5(a,'奖',x,y,41,'#ad341b')}
  ink5(a,'凤城市第一中学',256,722,36,'#fce295',354,serif,600)
 },true)
 face5(o,1.014,2.012,.109,.785,1.301,field)
 box(1.014,2.687,.138,.91,.034,.035,0x9b6940)
 posters18(o,m)
 const note=layer('教室 · 窗边标语',256,768,(a,w,h)=>{
  for(let [t,x] of [['今天要',172],['加油鸭',70]])[...t].forEach((c,i)=>ink5(a,c,x,154+181*i,88,'#424f50',105,serif))
 },true)
 face5(o,X+.116,1.981,5.777,.34,1.075,note,pi/2)
 // Bring the back row to life with handled bags, pencil cups, capped water flasks and covers.
 const covers=[0x3c5367,0x46566b,0x936753,0x667575,0xa47979,0x384751]
 for(let row=0;row<7;row++)for(let col=0;col<6;col++){
  let x=X+deskFront212+row*rowGap20(m.w),z=Z+deskAcross212(col)
  let side=col%2?1:-1
  if((row*5+col)%3!==1){
   const a=x+.432,b=z+side*.08,c=covers[(row+col*3)%covers.length]
   box(a,.58,b,.161,.305,.303,c,0,0,-.063)
   add(balls[1],a,.724,b,.081,.123,.154,c)
   box(a+.079,.569,b,.057,.182,.246,c);box(a+.109,.624,b,.011,.012,.237,0x292d30)
   box(a+.113,.577,b,.01,.041,.084,0xcdbca3)
   for(let k of wings5)rod5(a-.02,.733,b+k*.097,a-.113,.419,b+k*.115,.013,0x343d47,5)
  }
  if((col+row*3)%5===1&&!(row===6&&col===2)){
   let u=x+.135,v=z+side*.202
   cyl(u,.852,v,.035,.032,.13,[0xe2ccaa,0x7f9e9e,0xd0b6ae][col%3],14)
   for(let j=0;j<6;j++)rod5(u,.861,v,u+.031*cos(j),.976+.033*R(),v+.033*sin(j),.005,[0x363635,0xc55a3f,0xb9883d,0x36545d][j%4],6)
  }

 }
}
// Campus editions. Text, illustrations and linework are original vector drawings.
const disciplines20=[
 ['语文','CHINESE','#923d33','#e4c393','#3b6b61','书山访古'],
 ['数学','MATHEMATICS','#164b80','#76b7cf','#173f65','雪峰之上'],
 ['英语','ENGLISH','#3f7352','#c2cf89','#377775','Across the Hills'],
 ['物理','PHYSICS','#263b72','#85acca','#252c5d','星轨与摆线'],
 ['化学','CHEMISTRY','#006879','#7ccdd4','#035684','晶格'],
 ['生物','BIOLOGY','#51713a','#91b775','#285d54','荷塘微光'],
 ['政治','POLITICS','#a4312c','#f5b076','#a63c37','校门晨曦'],
 ['历史','HISTORY','#81432a','#cda066','#883c25','旧城的回声'],
 ['地理','GEOGRAPHY','#146076','#e2c480','#177988','河流与山谷']
]
function cover20(i){
 const [name,en,color,light,dark,title]=disciplines20[i]
 return tex5('凤一校本教材20'+i,512,1024,(a,W,H)=>{
  const r=seeded4(i*689+1231)
  a.scale(W/600,H/820);a.lineCap=a.lineJoin='round'
  function grd(x,y,X,Y,colors){
   const g=a.createLinearGradient(x,y,X,Y);for(const [i,c] of colors.entries())g.addColorStop(i/(colors.length-1),c);return g
  }
  function poly(c,path,stroke=null,t=2){
   const p=new Path2D(path)
   if(c){a.fillStyle=c;a.fill(p)}
   if(stroke){a.strokeStyle=stroke;a.lineWidth=t;a.stroke(p)}
  }
  function disc(x,y,R,c){
   a.beginPath();a.arc(x,y,R,0,tau);a.fillStyle=c;a.fill()
  }
  function ring(x,y,A,B,angle,c,t=2){
   a.beginPath();a.ellipse(x,y,A,B,angle,0,tau);a.strokeStyle=c;a.lineWidth=t;a.stroke()
  }
  function ridge(y,height,shade,scale=1,snow=false){
   const off=r()*tau
   let line='M-10 850',points=[]
   for(let x=-10;x<=630;x+=7){
    const n=(sin(x*.016*scale+off)+.35*cos(x*.038*scale+off*.5)+.29*sin(x*.061*scale+off)+.086*cos(x*.213))*.458+.083*r()
    let Y=y+height*n
    line+='L'+x+' '+Y;points.push([x,Y])
   }
   poly(shade,line+'V850Z')
   if(snow)for(let [x,v] of points)if(v<y+height*.19){
    const h=Math.max(0,(y-v)+height*.26)*(.3+r())
    poly(r()>.42?'#f1f8f5dc':'#bad3e3da','M'+x+' '+v+'l19 '+(h*.13)+'l'+(r()*33-49)+' '+h+'l'+(-r()*8)+' -15Z')
   }
  }
  function pine(x,y,h,c){
   poly(null,'M'+x+' '+y+'v-'+h,c,h*.035)
   for(let i=0;i<6;i++){
    const w=h*(.055+i*.023)
    poly(c,'M'+x+' '+(y-h+h*.108*i)+'l'+w+' '+(h*.247)+'l-'+2*w+' 0Z')
   }
  }
  function lotus(x,y,s,angle){
   a.save();a.translate(x,y);a.scale(s,s);a.rotate(angle)
   poly(null,'M0 0Q-9 55 4 159','#244d3c',5)
   for(let i=-4;i<=4;i++){
    a.save();a.rotate(i*.331)
    const h=91-5*Math.abs(i)
    poly(grd(0,-h,0,-1,['#ab3157','#e598a9','#ffeae2']),'M0 0Q-35 -28 0 -'+h+'Q36 -31 0 0Z','#fff6ec9a',1)
    poly(null,'M0 -3Q-7 -35 0 -'+(h-4),'#fef8f478',1.3)
    a.restore()
   }
   for(let t=0;t<18;t++)disc((r()-.5)*34,-r()*14,2+r()*3,'#f8d169')
   a.restore()
  }
  function pagoda(x,y,f){
   a.save();a.translate(x,y);a.scale(f,f)
   poly('#683a2b','M-34 0V-125H34V0Z')
   for(let j=0;j<2;j++){
    const y=-47-j*70,R=j?58:75
    for(let z=-2;z<=2;z++){a.fillStyle='#ac5831';a.fillRect(z*14-5,y+3,6,39)}
    poly('#372e2c','M-'+R+' '+y+'q21 7 '+R+' -42q'+(R-17)+' 51 '+R+' 42q-14 13 -'+R+' 11q-'+(R-14)+' 0 -'+R+' -11Z')
   }
   disc(0,-165,7,'#513f31');a.restore()
  }
  a.fillStyle=grd(0,0,0,820,['#fffef7','#ececdd','#f3ede1']);a.fillRect(0,0,600,820)
  a.save();a.beginPath();a.rect(0,252,600,570);a.clip()
  a.fillStyle=grd(0,240,0,773,['#faf7e9',light,dark]);a.fillRect(0,246,600,580)
  if(i===0||i===1||i===2||i===6||i===7||i===8){
   const snow=i===1
   a.fillStyle=grd(0,245,0,548,[snow?'#5190bb':i===2?'#b6ded6':i===8?'#86bec5':'#f1ddbf',snow?'#c8dbeb':'#f9efd5']);a.fillRect(0,239,600,396)
   if(i!==1)disc(i===2?172:434,i===6?456:375,i===6?114:54,i===0?'#bc493b':i===7?'#c5673c':'#fff5d8')
   for(let j=0;j<25;j++){
    a.fillStyle='#fffef430'
    a.beginPath();a.ellipse(r()*600,265+r()*245,34+r()*124,1+r()*5,0,0,tau);a.fill()
   }
   const tones=[
    ['#abb3a0','#859485','#536f69'],['#86a8c2','#4f7fa8','#305581'],['#76a3a6','#498589','#2c676c'],0,0,0,
    ['#e7b782','#c67353','#a64831'],['#d1a473','#b6825b','#885a3f'],['#c7b889','#9e9c77','#647a64']
   ][i]
   for(let j=0;j<3;j++)ridge(433+j*74,snow?166:133,tones[j],.78+.223*j,snow)
   if(i===0||i===7||i===8){
    const water=i===8?'#348894':'#6a8b7d'
    poly(grd(0,571,0,791,[i===7?'#e4c79c':'#d0dfc8',water]),'M-30 611Q166 587 225 585Q454 572 633 604V810H-30Z')
    for(let j=0;j<98;j++){
     a.fillStyle=j%3?'#fcf5df64':'#21504133'
     a.fillRect(r()*590,589+r()*184,r()*41+12,r()*1.6+.52)
    }
    if(i===0){
     poly('#385648','M30 573L168 521L352 567L310 598L120 603Z')
     pagoda(205,568,.866)
     for(let j=0;j<13;j++)pine(40+r()*119,555+r()*43,r()*92+50,'#304a3c')
     poly('#49392b','M339 664l111 2l-15 12h-73Z M381 666v-48l43 43Z')
    }else if(i===7){
     poly('#85472b','M-7 599Q306 398 622 559V655H495Q403 503 310 656H232Q165 545 85 656H-7Z')
     poly(null,'M-5 599Q306 398 622 559','#edce91',7)
     for(let x=24;x<=599;x+=32){
      const t=x/606,y=598-396*t+354*t*t
      poly(null,'M'+x+' '+y+'v-27','#7f432a',6)
     }
     pagoda(438,486,.694)
    }else{
     poly('#626b4f','M-24 577Q440 548 412 640Q400 662 140 680Q74 696 305 747L-24 803Z')
     poly('#315844','M623 547Q489 586 452 668Q418 697 248 706Q461 698 623 794Z')
     for(let j=0;j<7;j++)ring(170+j*5,612+j*4,76+j*19,21+5*j,.117,'#e4deb47d',2)
    }
   }else if(i===1){
    for(let q=0;q<5;q++){
     a.save();a.translate(307,564);a.rotate(q*.266)
     poly(null,'M0 -185L160 91H-160Z','#fffef4a3',2.1);a.restore()
    }
    for(let x=60;x<551;x+=49)for(let y=329;y<751;y+=49)disc(x,y,1.86,'#f6f9ffae')
   }else if(i===2){
    ridge(628,91,'#9cba6a',.517);ridge(705,76,'#508253',.865)
    for(let j=0;j<29;j++){const x=44+r()*225;pine(x,595+r()*66,46+r()*89,'#26574c')}
    poly('#ead8a5','M493 576Q253 601 441 636Q680 710 182 812H347Q722 670 481 634Q316 602 493 576Z')
    for(let j=0;j<12;j++)poly(null,'M'+(174+r()*283)+' '+(287+r()*107)+'q8 -3 16 6q8 -10 17 -9','#315454',2)
   }else{
    const c='#f8ead2'
    for(let [x,h] of [[65,217],[205,291],[409,291],[544,217]]){
     a.fillStyle=c;a.fillRect(x-16,699-h,32,h)
     a.fillStyle='#482f30';a.fillRect(x-21,656,42,56);a.fillRect(x-16,704-h,32,8)
    }
    for(let [x,y,w] of [[66,501,140],[200,436,216],[407,501,140]]){
     poly('#87352a','M'+x+' '+y+'l21 -17h'+(w-42)+'l21 17Z')
     a.fillStyle=c;a.fillRect(x,y,w,9);a.fillRect(x,y+42,w,29)
    }
    ink5(a,'凤 城 一 中',308,493,18,'#73342b',166,'serif',600)
    poly('#7e3832','M-20 708H610V800H-20Z')
   }
  }else if(i===5){
   for(let j=0;j<21;j++){
    const x=r()*682-32,y=r()*365+372,v=45+r()*113,t=(r()-.5)*.89
    a.save();a.translate(x,y);a.rotate(t);a.scale(1,.537)
    a.beginPath();a.moveTo(0,0);a.arc(0,0,v,.156,6.08);a.closePath()
    a.fillStyle=grd(-v,-v,v,v,j%3?['#b5be65','#548954','#2b6652']:['#9eb576','#366956','#29544d']);a.fill()
    for(let t=.156;t<6;t+=.358)poly(null,'M0 0L'+(v*.962*cos(t))+' '+(v*.962*sin(t)),'#d4e5b75e',2)
    a.restore()
   }
   lotus(468,596,1.473,.33);lotus(176,523,1.058,-.14);lotus(298,686,.685,-.44)
  }else if(i===3){
   a.fillStyle=grd(0,252,110,714,['#203866','#214777','#1b2444']);a.fillRect(0,246,600,575)
   for(let j=0;j<836;j++)disc(r()*600,241+r()*557,.27+r()*1.49,'#f4fcff'+(j%2?'a3':'48'))
   disc(291,517,71,grd(244,466,335,576,['#fffad6','#e8b579','#954f48']))
   for(let j=0;j<6;j++){
    const u=112+32*j
    ring(291,517,u,u*.44,-.544,'#d6e3ebc1',2)
    a.save();a.translate(291,517);a.rotate(-.544)
    disc(u*cos(j*2.832),u*.44*sin(j*2.832),j*.8+5,'#fffdde')
    a.restore()
   }
  }else{
   for(let y=2;y<9;y++)for(let x=-1;x<7;x++){
    const px=x*114+24,py=y*76+118+57*(x%2)
    ring(px,py,48,48,0,'#e4faf245')
   }
   const atoms=[[34,596,53],[138,417,32],[307,557,65],[488,472,53],[560,322,24],[537,684,39],[257,721,25]]
   for(const [u,v] of [[0,1],[1,2],[2,3],[3,4],[3,5],[2,6]]){
    poly(null,'M'+atoms[u].slice(0,2).join(' ')+'L'+atoms[v].slice(0,2).join(' '),'#cdeee7',14)
   }
   for(let [i,[x,y,s]] of atoms.entries()){
    const g=a.createRadialGradient(x-s*.3,y-s*.42,s*.12,x,y,s)
    for(let [j,c] of (i%3?['#dffbff','#4488a6','#003852']:['#fffef7','#f9dcaf','#bd794d']).entries())g.addColorStop(j*.5,c)
    disc(x,y,s,g)
   }
  }
  a.restore()
  a.fillStyle=color;a.fillRect(0,0,26,820)
  a.fillStyle='#ffffff4f';a.fillRect(35,0,2,820)
  const serif='"Songti SC","STSong","Noto Serif CJK SC",serif'
  ink5(a,'凤 城 一 中    /    高 中 学 习 手 册',241,54,20,color,405,serif,600)
  a.fillStyle=color;a.fillRect(65,78,469,2)
  ink5(a,name.split('').join(' '),189,153,94,color,305,serif,800)
  ink5(a,en,199,218,21,color,331,'Georgia,serif',600)
  ink5(a,'校 本 选 读',457,150,24,color,146,serif,600)
  ink5(a,'第 一 册',457,196,23,color,126,serif,600)
  a.fillStyle=color;a.fillRect(26,252,574,8)
  a.fillStyle='#fffef1ed';a.fillRect(26,749,574,71)
  ink5(a,'凤城一中    ·    课堂笔记',192,785,21,'#304347',287,serif,600)
  ink5(a,'0'+(i+1)+'   /   '+title,448,786,19,color,211,'Georgia,serif',600)
  a.fillStyle=grd(23,0,59,0,['#2a241f47','#433a3018','#00000000']);a.fillRect(23,0,36,820)
  grain5(a,W,H,r,14)
 })
}
function materialBook20(subject){return cover20(Math.max(0,disciplines20.findIndex(v=>v[0]===subject)))}
function book7(g,x,y,z,a,j){
 const art=face5(g,x,y,z,.201,.267,cover20(j%9),pi/2+a,-pi/2)
 art.name='讲义封面20'
}

// V8 · The same physical kit is fitted to each of the four historic floor plans.
const dormGates7=[]
function lodgings7(b,m){
 const W=0.76,X=m.w*.5-.098-W/2
 return {W,X,L:(m.d-1.12)*.5}
}
function wallDorm7(o,m){
 const H=m.b.H-.13,w=m.w,d=m.d,paint=0xf5f5f0,rail=0xd7d8d5
 if(m.b===F15){
  box(0,.425,d,w,.85,.17,0xe8e4da)
  box(0,H-.232,d,w,.464,.174,paint)
  for(let s of wings5)box(s*(w*.5-.157),1.68,d,.314,1.82,.17,paint)
  box(0,.863,d-.062,w-.49,.073,.32,0xc3c2b9)
  face5(o,0,1.712,d,w-.55,1.74,glass5)
  for(let i=-2;i<=2;i++)box(i*(w-.61)/4,1.72,d-.022,.044,1.74,.093,paint)
  for(let y of [.91,2.087,H-.49])box(0,y,d-.032,w-.568,.05,.112,paint)
  return
 }

 // White door, sidelights and an opening tall enough for a standing adult.
 for(let s of wings5){
  box(s*(w/2-.094),1.24,d,.188,2.48,.15,paint)
  box(s*(w/4+.177),.356,d,(w-.354)*.5-.41,.712,.152,paint)
  box(s*(w/2-.201),1.245,d-.018,.061,2.478,.107,rail)
  box(s*.424,1.265,d+.018,.053,2.544,.085,paint)
  let edge=w/2-.206
  face5(o,s*(edge+.425)/2,1.606,d,.01+edge-.425,1.756,glass5)
  for(let y of [.717,2.056])box(s*(edge+.42)/2,y,d,edge-.396,.048,.089,paint)
 }
 box(0,2.075,d,w-.34,.077,.128,paint)
 box(0,2.494,d,w-.32,.093,.144,paint)
 box(0,(H+2.55)*.5,d,w,H-2.55,.167,0xf3f1ed)
 box(0,.027,d,w-.18,.043,.218,rail)
 face5(o,0,2.28,d,.865,.36,glass5)
 // Inward bedroom doors rest against the door reveal, leaving the lockers accessible.
 for(let s of wings5)box(s*(w*.5-.108),.057,d*.5,.044,.104,d,0x787776)
}
function makeGate7(m,parent){
 if(m.b===F15)return
 const t=group5(parent,.435,0,m.d+.12)
 t.name='阳台 · 白色玻璃平开门'
 const leaf=prefab5('dorm-glass7',o=>{
  for(let side of wings5)box(side*.405,1.068,0,.061,2.048,.055,0xf6f6f2)
  box(0,.203,0,.82,.318,.057,0xf4f4f0)
  for(let y of [.061,.39,2.044])box(0,y,0,.844,.067,.064,0xfbfbf9)
  box(0,.211,-.032,.681,.203,.017,0xe1e1dc)
  face5(o,0,1.219,0,.766,1.62,glass5)
  for(let y of [.967,1.22])box(-.361,y,-.059,.036,.038,.069,0x767870)
  rod5(-.361,.966,-.093,-.361,1.22,-.093,.013,0x868986,10)
 })
 leaf.position.x=-.435;t.add(leaf);m.slider=t;dormGates7.push(m)
}
// Entrance furniture for 静姝阁. The additions live outside the immutable
// baked-light charts. Bed and locker origins stay shared with the other dorms.
function quietHallDoor26(m,glass){
 const door=m.entry26=group5(m.frame13,m.u+m.door*.5-.038,0,.059)
 door.name='静姝阁 · 木门'
 const w=m.door-.076
 const leaf=prefab5('静姝阁 · 方窗木门',o=>{
  const center=-w/2,oak=0xd09559,trim=0x99542c,lever=0x493c32
  box(center, .682,0,w,1.33,.053,oak)
  box(center,1.901,0,w,.388,.053,oak)
  for(const s of wings5){
   box(center+s*(w+.42)/4,1.527,0,(w-.42)/2,.36,.053,oak)
   box(center+s*.219,1.528,0,.025,.396,.069,trim)
   box(center,1.528+s*.176,0,.425,.021,.069,trim)
   box(center+s*(w*.5-.014),1.056,0,.023,2.073,.058,0xb9773e)
   box(-w+.083,.949,s*.036,.063,.206,.029,lever)
   rod5(-w+.083,.999,s*.035,-w+.083,.999,s*.095,.021,0x635043)
   box(-w+.144,.999,s*.096,.152,.025,.03,lever)
   box(-w+.083,.914,s*.053,.009,.028,.005,0x1b1716)
  }
  // Vertical varnish streaks, hinges and a pinned duty rota under the glass.
  const rng=seeded4(304)
  for(let k=0;k<29;k++){
    const x=-w+.027+(w-.054)*rng()
    box(x,.71,.027,.002+.004*rng(),.39+.73*rng(),.001,rng()>.5?0xc88b52:0xd99e65)
  }
  for(const y of [.214,1.064,1.982])cyl(.004,y,.03,.014,.014,.092,0x67472d,8)
  box(center,1.158,.031,.194,.273,.006,0xfdf2d9)
  box(center,1.302,.036,.063,.023,.003,0xe2ddbf)
  box(center,1.251,.036,.13,.012,.003,0xb96a57)
  for(let k=0;k<9;k++)box(center,1.213-k*.019,.036,.162,.004,.003,0x908c82)
  face5(o,center,1.527,0,.422,.361,glass).name='木门小窗'
 })
 door.add(leaf)
 const props=prefab5('静姝阁 · 梳洗与卫生角',o=>{
  const chair=0x6c5a4a,steel=0x74797b
  // Double transom and inner oak jambs.
  for(let s of wings5)box(m.u+s*m.door*.5,1.313,.118,.089,2.619,.037,0xba763f)
  for(let y of [2.144,2.615])box(m.u,y,.118,m.door+.09,.089,.036,0xbc7c44)
  box(m.u,2.38,.034,.023,.409,.071,0x986039)
  // Mirror with a pale band of window reflection and a small wall rack.
  const x=-.768
  box(x,1.512,.111,.438,.617,.025,0x817972)
  box(x,1.514,.125,.404,.594,.012,0xb3c6ca)
  box(x-.123,1.521,.133,.098,.571,.004,0xf4f5e9)
  box(x+.081,1.518,.133,.021,.583,.004,0x8a979c)
  box(x,1.515,.135,.407,.009,.006,0xadb8b7)
  box(x,1.205,.16,.44,.034,.121,0xc9c7bc)
  for(let s of wings5){
    cyl(x+s*.143,1.295,.173,.034,.031,.146,s<0?0x85a69d:0xe4c5ba,10)
    cyl(x+s*.143,1.375,.173,.019,.018,.025,0xeeeeeb,9)
    for(let j of wings5)box(x+s*.156,.233,.396+j*.15,.029,.447,.03,chair)
    box(x+s*.156,.649,.25,.033,.484,.031,chair)
    box(x+s*.146,.177,.396,.019,.027,.311,steel)
  }
  box(x,.453,.395,.359,.045,.344,0x82664a)
  box(x,.824,.247,.357,.077,.029,chair)
  box(x,.238,.525,.318,.027,.032,chair)
  // Blue towel over the near bunk end, a cream canvas tote underneath.
  for(let j=0;j<7;j++)box(.943+.039*j,1.436+.013*sin(j),1.008+.012*cos(j*3),.044,.456,.043,j%2?0x587fa5:0x638fae)
  box(1.059,1.241,.984,.271,.018,.012,0xd2e0e7)
  for(const s of wings5){
   rod5(1.231+s*.092,.947,.988,1.23,1.228,.989,.012,0x715849)
   box(1.225+s*.09,.829,.983,.037,.26,.073,0x9c855e)
  }
  box(1.224,.84,.98,.174,.286,.067,0xcdb68b)
  // Plastic pail with a folded handle, red dustpan and straw broom.
  cyl(.722,.161,.469,.12,.094,.286,0x73818f,14)
  cyl(.722,.304,.469,.128,.126,.027,0x9cacb7,14)
  cyl(.722,.32,.469,.11,.118,.007,0x354253,14)
  for(let k=0;k<9;k++){
   const a=k*pi/9,b=(k+1)*pi/9
   rod5(.722+.123*cos(a),.274-.099*sin(a),.469+.1*sin(a),.722+.123*cos(b),.274-.099*sin(b),.469+.1*sin(b),.006,steel)
  }
  box(.928,.049,.347,.238,.041,.287,0x943530)
  box(.928,.104,.208,.241,.123,.027,0xb8493e)
  rod5(.928,.126,.211,.866,1.143,.119,.013,0x73564a)
  for(let s of wings5)box(.928+s*.11,.084,.336,.021,.087,.231,0xbd5144)
  rod5(.936,.18,.707,.981,1.334,.149,.015,0xac7747)
  box(.936,.173,.7,.201,.061,.069,0x993a2b)
  for(let k=-6;k<=6;k++)rod5(.936+k*.014,.157,.706,.936+k*.02,.033,.759,.012,k%2?0x71422e:0x996543,5)
  // Dark skirting against the off-white walls.
  for(let s of wings5)box(s*(m.w*.5-.118),.079,m.d/2,.034,.146,m.d,0x4a4341)
 })
 m.model.add(props)
 for(const root of [leaf,props])root.traverse(item=>{
  if(item.isMesh&&item.material===vcol5)furnitureLight22(m,item)
 })
}
function slideQuietHall26(){
 const b=F15,[x,z]=b.local(p.x,p.z)
 const f=clamp(Math.round((feet4.floor-b.base)/b.H),0,b.n-1)
 for(const m of b.rooms[f]){
  const inside=z*m.face-b.cH
  const d=Math.hypot((x-m.x)*1.43,Math.max(0,inside-.384,-inside))
  const t=clamp((1.774-d)/.748,0,1)
  const a=pi*.496*t*t*(3-2*t)
  if(m.entry26.rotation.y===a)continue
  m.entry26.rotation.y=a;sync13(m.entry26)
 }
}
function slideDorm7(){
 if(inside5===F15)return slideQuietHall26()
 if(!inside5||inside5.kind!=='dorm')return
 let b=inside5,[x,z]=b.local(cam.position.x,cam.position.z)
 const f=clamp(Math.round((cam.position.y-b.base-1.6)/b.H),0,b.n-1)
 for(let m of b.rooms[f]){
   const u=(x-m.x)*m.face,v=z*m.face-b.cH
   const amt=clamp((1.78-Math.hypot(u*.52,v-m.d))/.925,0,1)
   const t=m.slider,k=pi*.49*amt*amt*(3-2*amt)
   if(t.rotation.y===k)continue
   t.rotation.y=k;t.updateMatrix();t.updateMatrixWorld(true)
 }
}
function balcony7(b){
 if(b===F15)return
 const o=group5(campus,b.x,b.base,b.z,b.a);o.name=b.name+' · 封闭阳台'
 const D=b.d/2,C=0x68777a,P=0xe3e0d7,H=b.H
 // Merge the windows per side into strips rather than drawing 280 glass objects.
 batch5(o,()=>{
  for(let list of b.rooms)for(let m of list){
   const x=m.x,y=(m.f-1)*H,s=m.face,z=s*(D+.55),front=s*(D+1.16),w=m.w
   box(x,y-.062,z,w,.154,1.32,P)
   box(x,y+.436,front,w,.87,.124,0xe2e0d7)
   box(x,y+.876,front,w,.058,.196,C)
   box(x,y+H-.207,front,w,.422,.135,P)
   for(let j=-2;j<=2;j++)box(x+j*w*.246,y+1.817,front,.051,1.884,.102,P)
   for(let h of [.942,2.28,H-.455])box(x,y+h,front,w,.043,.093,P)
   for(let a of wings5)box(x+a*(w/2-.036),y+H/2,z,.071,H,1.265,P)
   if(m.f===b.n)box(x,y+H-.035,z,w+.044,.117,1.394,0xc2c3be)
  }
 },true)
 for(let k=0;k<b.n;k++)for(let s of wings5)for(let t of wings5)
  face5(o,t*(b.mid+b.w/2-b.sw)*.5,k*H+1.815,s*(D+1.16),b.w/2-b.sw-b.mid,1.867,glass5,s<0?pi:0)
}

// Continuous rounded cloth edges. All instances of the same room width share four textile buffers.
function textile7(o,m,items){
 const set=[[],[],[],[]].map(()=>({v:[],u:[],i:[],charts:[]}))
 function patch(k,n,l,point){
  const a=set[k],base=a.v.length/3;a.charts.push([base,n,l])
  for(let j=0;j<=l;j++)for(let i=0;i<=n;i++){
   let [x,y,z,u,v]=point(i/n,j/l)
   a.v.push(x,y,z);a.u.push(u,v)
   let b=base+j*(n+1)+i
   if(j&&i)a.i.push(b-n-2,b-1,b,b-n-2,b,b-n-1)
  }
 }
 function soft(k,x,y,z,w,h,L,r,seed){
  const edges=[w/2,h/2,L/2],N=k===0?17:11
  for(let axis=0;axis<3;axis++)for(let sign of wings5){
   const l=(axis+1)%3,t=(axis+2)%3
   const warp=a=>.5-.5*cos(pi*a)
   patch(k,axis===1?N+2:6,axis===1?N+1:5,(u,v)=>{
    const raw=[0,0,0],core=[0,0,0]
    raw[axis]=sign*edges[axis];raw[l]=sign*(warp(u)*2-1)*edges[l];raw[t]=(warp(v)*2-1)*edges[t]
    let r2=0
    for(let i=0;i<3;i++){
     core[i]=clamp(raw[i],r-edges[i],edges[i]-r)
     r2+=(raw[i]-core[i])**2
    }
    for(let i=0;i<3;i++)raw[i]=core[i]+(raw[i]-core[i])*r/Math.sqrt(r2)
    let [a,b,c]=raw,px=a/edges[0],pz=c/edges[2]
    const wave=sin(47*a+seed+sin(11*c))*sin(17*c+seed)+.43*cos(78*c+9*a)
    let V=y+b+.0057*wave+.0016*sin(91*a+21*c+seed)+(k===1?.014:.008)*(1-px*px)*(1-pz*pz)
    let U=x+a+.0021*wave,B=z+c+.0038*sin(38*a+seed+9*c)
    return [U,V,B,(a+(axis===0?sign*(h*.5-b):0))/.367,(c+(axis===2?sign*(h*.5-b):0))/.367]
   })
  }
 }
 for(let [x,y,z,w,L,sgn,id] of items){
  soft(0,x,y+.063,z,w,.117,L,.034,id*.72)
  let qz=z+sgn*(L*.5-.315),qw=w*.874
  for(let n=0;n<3;n++){
   soft(1,x+.008*sin(id+n),y+.176+n*.1,qz-.008*sgn*(n%2),qw+.013*cos(n),.101,.518+.012*(n%2),.044,id+n)
  }
  // The top cloth turns down the short, door-facing edge of the quilt.
  patch(2,34,27,(u,v)=>{
   const r=.026,t=clamp((v-.645)/.079,0,1)*pi/2
   const dz=v<.645?.267-.528*v/.645:-.261-r*sin(t)
   const drop=r*(1-cos(t))+.218*clamp((v-.724)/.276,0,1)
   const ripple=.0034*sin(u*32+id)+.0022*sin(43*u+v*7)+.0021*cos(8*v+id)
   const lip=.0037*Math.pow(2*u-1,8)
   return [x+(u-.5)*(qw+.029),y+.45-drop+ripple*cos(t)-lip,qz+dz-ripple*sin(t),u,v]
  })
  soft(3,x,y+.171,z-sgn*(L*.5-.198),w*.747,.096,.321,.047,id)
 }
 const colors=['#d3dceb','#657052','#fffdfa','#f1efe8']
 for(let [k,s] of set.entries()){
  const navy=m.b===F15&&k===0
  let mat=tex5(navy?'靛蓝大格棉布26':'weave7'+k,512,512,(a,W,H)=>{
   const R=seeded4(312+k)
   a.fillStyle=navy?'#e7e5de':colors[k];a.fillRect(0,0,W,H)
   if(!k)for(let i=0;i<2;i++){
    a.save()
    if(i){a.translate(512,0);a.rotate(pi*.5)}
    for(let n=0;n<3;n++){
     let X=n*512/3
     if(navy){
      for(const [u,w,c] of [[0,77,'#181935be'],[13,5,'#575675cc'],[90,9,'#303652d4'],[119,3,'#53566c95'],[151,6,'#282f4e99']]){
       a.fillStyle=c;a.fillRect(X+u,0,w,512)
      }
      continue
     }
     for(let [u,w,c] of [[1,67,'#264889aa'],[15,25,'#122b6d6e'],[73,5,'#2c3b70cd'],[109,19,'#768fb486'],[148,7,'#1b316eab'],[54,3,'#fafbffcc'],[161,3,'#284884c6']]){
      a.fillStyle=c;a.fillRect(X+u,0,w,512)
     }
    }
    a.restore()
   }
   for(let i=0;i<512;i+=3){
    a.fillStyle='#29283816';a.fillRect(i,0,1,H)
    a.fillStyle='#fffbfd1c';a.fillRect(0,i,W,1)
   }
   grain5(a,W,H,R,k===1?26:15)
   if(k===2){
    a.strokeStyle='#acb8c2';a.lineWidth=1.5;a.strokeRect(7,7,498,498)
    ink5(a,'凤 城 一 中',256,449,18,'#ab6865',161)
   }
  })
  let geo=new T.BufferGeometry()
  geo.addAttribute('position',new T.Float32BufferAttribute(s.v,3));geo.addAttribute('uv',new T.Float32BufferAttribute(s.u,2));geo.setIndex(s.i);geo.bedChart=s.charts;geo.computeVertexNormals()
  mat.map.wrapS=mat.map.wrapT=T.RepeatWrapping
  const fabricKey=navy?'juniorCheck26':'fabric7'+k
  let shader=cache[fabricKey]
  if(!shader){
   shader=cache[fabricKey]=new T.MeshLambertMaterial({map:mat.map,side:T.DoubleSide,emissive:k===1?0x11120b:0x202021})
   shader.name=['蓝白格棉布','军绿折被','白色被盖','白棉枕套'][k]
   shader.onBeforeCompile=sh=>{
    sh.vertexShader='varying vec3 clothV;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nclothV=position;')
    sh.fragmentShader='varying vec3 clothV;\n'+sh.fragmentShader.replace('#include <output_fragment>', '#include <output_fragment>').replace('#include <tonemapping_fragment>',`
    float A=smoothstep(.9,2.17,clothV.y);
    gl_FragColor.rgb*=.83+.068*A+.109*smoothstep(1.,5.,clothV.z);
    #include <tonemapping_fragment>`)
   }
  }
  let item=new T.Mesh(geo,shader);item.name=shader.name;o.add(item)
 }
}
function dorm7(o,m){
 let {W,X,L}=lodgings7(m.b,m)
 const {w,d}=m,A=0xeeeae0,B=0xd3d2c8,C=0x899091,ivory=0xeae9df,parts=[]

 box(0,-.05,d*.5,w,.119,d,0xaca99e)
 ceiling5(o,0,d*.47,1.18,2.824)
 for(let s of wings5){
  const fx=s*(w/2-.501)
  omit7(()=>box(fx+.173*s,1.086,.568,.433,2.133,.832,0xc8c7bd))
  for(let j=0;j<2;j++)for(let k=0;k<2;k++){
   const y=.589+.997*k,z=.371+.407*j,number=1+j+k*2+(s<0?4:0)
   omit7(()=>{
    box(fx-.057*s,y,z,.036,.987,.397,ivory)
    box(fx-.078*s,y,z,.007,.909,.343,0xecebe3)
    for(let k=0;k<4;k++)box(fx-.085*s,y+.303-k*.016,z,.013,.006,.157,C)
    box(fx-.09*s,y+.052,z+.111,.019,.092,.022,0x797971)
    box(fx-.096*s,y-.034,z+.111,.032,.028,.026,0x6d685f)
   })
   for(let a of wings5)box(fx-.078*s,y+.31*a,z-.19,.034,.088,.019,0xaaa79d)
  }
  box(fx+.144*s,2.165,.569,.526,.046,.865,0xf4f2eb)
  for(let j=0;j<2;j++){
   const z=1.007+L*.5+j*(L+.038),edge=X-W/2+.012
   for(let a of wings5)for(let t of wings5){
    const x=s*X+a*(W*.5-.015)
    box(x,1.154,z+t*(L*.5-.019),.041,2.29,.041,A)
    box(x,.057,z+t*(L*.5-.019),.048,.089,.049,0x4e504e)
    box(x,2.295,z+t*(L*.5-.019),.045,.026,.045,C)
   }
   for(let level of [0,1]){
    let y=.423+level*1.267
    parts.push([s*X,y,z,W-.046,L-.05,-1,parts.length])
    box(s*X,y-.042,z,W,.08,L,0xccc5ac)
    for(let a of wings5){
     box(X*s+a*(W*.5-.014),y-.028,z,.038,.083,L,A)
     box(X*s,y+.177,z+a*(L*.5-.012),W,.037,.037,A)
     box(X*s,y+.403,z+a*(L*.5-.012),W,.037,.036,A)
     for(let t of wings5)box(X*s+t*W*.239,y+.277,z+a*(L*.5-.012),.023,.214,.024,B)
     box(s*edge,y-.018,z+a*(L*.5-.112),.034,.018,.023,C)
     for(let z1 of [z+a*(L*.5-.109),z+a*(L*.5-.174)]){
       const q=s*(edge-.031)
       rod5(q,y-.028,z1,q+s*.018,y-.028,z1,.011,0x626568,10)
       rod5(q-s*.001,y-.028,z1,q+s*.003,y-.028,z1,.0065,0xcdcfcb,8)
     }
    }
   }
   const h=2.126,dir=j===0?-1:1
   const a=z+dir*(L/2-.052),b=a-dir*.472
   for(let t of [a,b])box(s*(edge-.034),1.11,t,.033,2.021,.031,A)
   for(let i=0;i<6;i++)box(s*(edge-.04),.247+i*.267,(a+b)*.5,.035,.036,.462,A)
   const c=z-dir*(L/2-.053)
   for(let t of [.33,.65,1])box(s*edge,1.909,b+(c-b)*t,.025,.439,.026,A)
   for(let y of [1.818,h])box(s*edge,y,(b+c)/2,.033,.038,Math.abs(c-b),A)
   for(let k=0;k<6;k++){
    const alpha=k*pi/12,theta=(k+1)*pi/12
    rod5(s*(edge-.013),h-.093+.093*sin(alpha),b-dir*.093*(1-cos(alpha)),s*(edge-.013),h-.093+.093*sin(theta),b-dir*.093*(1-cos(theta)),.018,A,7)
   }
  }
 }
 textile7(o,m,parts)
}

'use strict'
const p=vec(),students=new T.Group(),mode='play',keys5=new Set()
let clock=0,targetLight=0,yaw5=0,pitch5=0,fly5=false,bookmark5=null,prev5=0,hud5=true
let grip5=null,pad5=null,running5=false,joyX5=0,joyY5=0,eye5=1.6,blur5=0
// Equipment remains addressable even though geometry and lightmaps are shared.
const interior13=new Map(), cloth13=new Map(), fixture13=new Map()
const ambientNight13={value:0}
function roomKey13(m){return m.studyID19||[m.b.id,m.f,m.face>0?'s':'n',m.x<0?'l':'r',m.j].join('.')}
function base13(m){return m.b===F35?'m':m.b.id}
function seats13(m){
 const a=[]
 for(let row=0;row<7;row++)for(let col=0;col<6;col++){
  const x=-m.w*.5+deskFront212+row*rowGap20(m.w),z=m.d*.5+deskAcross212(col)
  a.push({x,z,i:a.length,row,col,side:col%2?1:-1})
 }
 for(let side of wings5)a.push({x:-m.w/2+.703,z:m.d/2+side*1.61,row:-1,col:side<0?0:5,side,special:true,i:a.length})
 return a
}
function field20(m){
 return m.light20??={
  lit13:{value:Number(m.effects13.lamp)},shade13:{value:Number(m.effects13.drape??0)},
  rail20:{value:new T.Vector4(Number(m.effects13.vent??0),(m.b===Q5?.58:.4715),((m.x+43)*.353+m.f*.759)%6.28,m.kind==='class'?1:0)}
 }
}
function actualShade20(m){
 if(!m.shade13)return
 const l=field20(m)
 l.shade13.value=clamp((m.shade13.children[0].scale.x-.696)/(m.w*.5-.764),0,1)
 l.rail20.value.x=m.panes19?.[0]?.shift20??+m.effects13.vent
}

function shader13(m,print){
 const k=base13(m),state=m.effects13
 const id=[k,print?.uuid||'solid',m.id13].join('/')
 if(!interior13.has(id)){
  const std=paints6.get(k),cloth=!!print
  const sh=new T.ShaderMaterial({
   uniforms:{...std.uniforms,...climate15,area20:(m.area20??={value:vec(0,0,0)}),lobe15:(m.sun15??={value:new T.Vector4()}),sunA15:{value:atlas15[k]},sunB15:{value:atlas15[k+'i']},night13:ambientNight13,...field20(m),print13:{value:print||null}},
   vertexShader:cloth?'varying vec2 fabric13;\n'+roomVS6.replace('A=color;','A=vec3(1.);fabric13=uv;'):roomVS6,
   fragmentShader:roomFS6,
   defines:m.b===F15&&!cloth?{QUIET_HALL:1}:cloth?{CLOTH:1}:{},side:cloth?T.DoubleSide:T.FrontSide,vertexColors:cloth?T.NoColors:T.VertexColors})
  sh.name='窗光 · '+id;interior13.set(id,sh)
 }
 return interior13.get(id)
}
function glass13(){
 const g=new T.ShaderMaterial({transparent:true,depthWrite:false,side:T.DoubleSide,uniforms:{...climate15,pan:{value:window.skyMap4},phase:ambience6.phase,night13:ambientNight13},
 vertexShader:`varying vec3 r13,w15;varying float f13;
 void main(){
  vec4 w=modelMatrix*vec4(position,1.);
  vec3 n=normalize(mat3(modelMatrix)*normal),v=normalize(w.xyz-cameraPosition);
  w15=w.xyz;r13=reflect(v,n);f13=abs(dot(n,v));
  gl_Position=projectionMatrix*viewMatrix*w;
 }`,
 fragmentShader:`uniform vec4 air15;uniform float elapsed15;uniform sampler2D pan;uniform float phase,night13;varying vec3 r13,w15;varying float f13;
 void main(){
  vec3 r=normalize(r13);vec2 uv=vec2(.5+atan(r.z,r.x)*.15915494,.5+asin(clamp(r.y,-1.,1.))*.3183098);
  vec3 c=mix(texture2D(pan,uv).rgb,vec3(.57,.648,.64),.23);
  c=mix(c,vec3(.99,.68,.48),phase*.39);
  c=mix(c,vec3(.31,.43,.63),night13);
  float rain=0.;
  float dust27=smoothstep(.78,.998,fract(sin(dot(floor(w15.xy*147.+w15.zy*71.),vec2(3.43,1.18)))*875.31));
  c=mix(c,vec3(.72,.649,.51),dust27*.13);
  if(air15.y>.001){
   vec2 coords=vec2(w15.x+w15.z,w15.y)*vec2(41.,18.);
   for(int i=0;i<2;i++){
    float t=fract(sin(floor(coords.x)*31.78)*4821.);
    vec2 local=coords+vec2(.13*sin(coords.y*.71),t*112.+elapsed15*(.61+1.8*t));
    vec2 f=fract(local)-.5;
    float spot=fract(sin(dot(floor(local),vec2(41.41,215.83)))*19702.);
    float s=length(f*vec2(1.,1.18))+spot*.087;
    rain+=step(.62,spot)*(1.-smoothstep(.093,.198,s))*(.39+.39*smoothstep(-.05,.04,f.y));
    coords*=1.721;
   }
   rain*=air15.y*(1.-smoothstep(1.,7.,distance(w15,cameraPosition)));
   c=mix(c,vec3(.93,.97,1.),rain);
  }
  gl_FragColor=vec4(c,.039+.027*dust27+.482*pow(1.-clamp(f13,.0,1.),3.)+.051*air15.x+rain*.76);

 }`})
 g.name='无色玻璃 · 菲涅耳反射';return g
}
function curtains13(m){
 const root=new T.Group()
 for(const s of [-1,1]){
  let g=new T.PlaneBufferGeometry(1,1,104,28),p=g.attributes.position
  for(let j=0;j<p.count;j++){
   const u=p.getX(j)+.5,v=.5-p.getY(j),a=u*47.124+.43*sin(v*5.+u*9.)
   p.setXYZ(j,-s*u*(1.-.005*sin(v*pi))+.008*sin(v*6),2.89-v*2.29+.012*sin(a)*v,.043*sin(a)+.016*sin(a*2)+.01*sin(v*4))
  }
  g.computeVertexNormals()
  const a=new T.Mesh(g,new T.ShaderMaterial({
   side:T.DoubleSide,uniforms:{...field20(m),air15:climate15.air15,phase:ambience6.phase,night13:ambientNight13,t:ambience6.windTime,grain:{value:fibres6()},side20:{value:s}},
   vertexShader:`varying vec2 u;varying float dance;uniform float t,side20,shade13;
   uniform vec4 rail20,air15;
   void main(){
    u=uv;
    vec3 q=position;
    float v=1.-u.y,wr=rail20.z*side20+side20*.5;
    float push=rail20.x*(.78+.15*air15.x+.07*air15.y);
    // Fixed heading tape. A little more amplitude at the free edge. The
    // ripple travels down the fabric with individual phase per room.
    float front=t*1.76+wr+u.x*4.08-v*2.26;
    float wave=.46*sin(front)+.31*sin(2.17*front+v*4.86)+.23*sin(1.54*front+u.x*7.);
    float pulse=.748+.252*sin(t*.85+wr);
    dance=wave*pulse*push*v;
    q.z-=push*v*(.49+.51*u.x)*(.071+.081*wave)*pulse+.003*v*sin(front);
    q.y+=push*v*v*(.012+.031*wave)+.004*v*sin(u.x*23.23-v*4.);
    q.x+=side20*dance*(.086-.077*shade13);
    gl_Position=projectionMatrix*modelViewMatrix*vec4(q,1.);
   }`,
   fragmentShader:`varying vec2 u;varying float dance;
   uniform sampler2D grain;
   uniform float phase,night13,shade13,lit13,side20;
   uniform vec4 air15;
   void main(){
    float v=1.-u.y;
    float fold=u.x*47.124+.43*sin(v*5.+u.x*9.)+.61*dance;
    float n=sin(fold)+.373*sin(fold*2.+.82)+.164*cos(fold*3.);
    float folds=.874+(.142-.057*shade13)*n;
    float d=smoothstep(.035,.271,v)*(1.-smoothstep(.833,.98,v));
    float selvedge=max(1.-smoothstep(.0,.006,min(u.x,1.-u.x)),smoothstep(.968,.973,v));
    float thread=texture2D(grain,u*vec2(1.1+shade13*2.6,4.46)).g-.5;
    float seam=(1.-smoothstep(.0008,.0021,abs(v-.965)))+(1.-smoothstep(.001,.0024,abs(v-.989)));
    float heading=1.-smoothstep(.025,.032,v);
    float bias=lit13*.133+.714*(1.-night13)*(1.-.17*air15.x)+.157;
    float base=(.923+d*.138)*(1.-.152*selvedge-.096*seam-.176*heading);
    vec3 color=mix(vec3(.978,.928,.831),vec3(1.,.753,.493),phase*.678);
    color=mix(color,vec3(.672,.735,.846),night13*(1.-lit13*.72));
    color*=bias+lit13*night13*.373;
    color*=(folds+.094*thread+.027*dance)*base;
    color+=vec3(.065,.068,.065)*shade13*d*(1.-night13);
    gl_FragColor=vec4(color,1.);
   }`
  }))

  a.position.set(s*(m.w/2-.162),0,m.d-.366);root.add(a)
 }
 return root
}
async function equip13(){
 let units25=0
 const glass=glass13()
 scene.traverse(o=>{if(o.material===glass5)o.material=glass})
 for(const b of buildings5)for(const list of b.rooms)for(const m of list){
  if(units25++%12===0)await buildStep25(b.name+'门窗与陈设',89+Math.min(2,Math.floor(units25/80)))
  m.id13=(m.kind==='office'||m.kind==='press'?'staff.':m.kind==='lift'?'lift.':'')+roomKey13(m);m.effects13={lamp:true,drape:false,open:true,vent:false}
  const isClass=m.kind==='class',bed=m.kind==='bed'
  const f=m.frame13
  if(b===F15&&bed)quietHallDoor26(m,glass)
  if(!bed){
   const L=m.door-.043
   const door=m.door13=group5(f,m.u+m.door*.5,.0,isClass?-.183:.145)
   const leaf=isClass?doorLeaf23(L,glass):prefab5('胡桃木窄窗门19',g=>{
    const u=-L/2,slot=.173,xc=u-.149,wood=0x54291f
    box(u,.511,0,L,1.022,.059,wood)
    box(u,1.995,0,L,.187,.059,wood)
    for(let s of wings5){
     const edge=s>0?0:-L,k=xc+s*slot/2
     box((edge+k)/2,1.462,0,Math.abs(edge-k),.88,.059,wood)
     box(xc+s*.101,1.46,0,.03,.906,.075,0x351919)
     box(xc,1.461+s*.442,0,.23,.029,.075,0x351919)
     for(let y of [.34,.799]){
      box(u,y,s*.034,L-.144,.393,.018,0x653529)
      box(u,y,s*.046,L-.208,.33,.014,0x542c23)
     }
     cyl(-L+.114,.938,s*.065,.021,.021,.201,0xab9272,10)
     box(-L+.114,.921,s*.047,.023,.035,.006,0x714d32)
     box(-L+.114,.928,s*.052,.008,.012,.006,0x281a17)
     for(let y of [.837,1.048])for(let u of [-.027,.027])box(-L+.12+u,y,s*.051,.006,.006,.007,0xd3af7f)
     box(-L+.114,1.014,s*.068,.048,.048,.047,0xaf884c)
     box(-L+.121,.937,s*.04,.086,.265,.013,0x90724a)
    }
    face5(g,xc,1.462,0,slot,.861,glass).name='教室门 · 竖窗'
    for(const y of [.233,1.034,1.931]){
     cyl(.002,y,0,.014,.014,.121,0xb79a6a,10)
     for(let k of wings5)box(-.042,y,k*.032,.076,.098,.011,0x816547)
    }
   })
   if(!isClass)leaf.traverse(o=>{if(o.material===vcol5)o.material=cache.wood13||(cache.wood13=new T.MeshBasicMaterial({vertexColors:T.VertexColors,color:0xc4b4a7}))})
   door.add(leaf);door.rotation.y=isClass?-pi:pi
   const lever=m.lever20=isClass?pull23():prefab5('门内外 · 压把20',g=>{
    for(const s of wings5){
     box(.06,0,s*.09,.179,.026,.033,0xa78154)
     box(.069,.006,s*.093,.16,.019,.035,0xdcbc87)
     box(.06,.011,s*.104,.169,.003,.012,0xfce6ae)
     box(.154,.002,s*.089,.017,.021,.028,0xb98a58)
     box(.161,.004,s*.09,.009,.016,.018,0xe9bf84)
    }
   });fix5(door,lever,-L+.114,1.014,0)
  }
  if(!isClass&&!bed)continue
  m.draw13=[];m.lamps13=[]
  for(const q of [m.wall13,m.model])q.traverse(o=>{
   if(!o.isMesh)return
   if(isClass&&o.parent.name==='课堂陈设22')furnitureLight22(m,o)
   if(o.geometry.bedChart)m.draw13.push([o,o.material.map])
   else if(o.material===paints6.get(base13(m)))m.draw13.push([o,null])
   if(o.material===daylight5)m.lamps13.push(o)
   if(o.name==='paneL19'||o.name==='paneR19'){
    const side=o.name==='paneL19'?-1:1
    ;(m.panes19??=[]).push({o,side,x:o.position.x,w:o.scale.x})
    if(side===1)m.pane13=o
   }
  })
  if(isClass){
   m.shade13=curtains13(m);f.add(m.shade13)
   m.seats13=seats13(m)
   const g=prefab5('细节13'+b.id,r=>{
    for(const d of m.seats13){
     const {x,z,side,i}=d
     if(i%7===3){
      for(const s of wings5)for(let j=0;j<12;j++){
       const U=x+.171,V=z+side*.182+s*.03,t=j*tau/12
       rod5(U+.019*cos(t),.798,V+.024*sin(t),U+.019*cos(t+tau/12),.798,V+.024*sin(t+tau/12),.0019,0x292322,5)
      }
     }
    }
   })
   g.traverse(o=>{if(o.material===vcol5)o.material=cache.detail13||(cache.detail13=new T.MeshBasicMaterial({vertexColors:T.VertexColors,color:0xb0a99e}))})
   m.model.add(g)
  }
  apply13(m)
 }
}
function sync13(o){o.updateMatrix();o.updateMatrixWorld(true)}
function apply13(m){
 if(m.hardware20)window.life14?.syncFittings20(m)
 const st=m.effects13
 for(const [q,t] of m.draw13)q.material=shader13(m,t)
 const u20=field20(m)
 u20.shade13.value=+st.drape
 u20.lit13.value=+st.lamp
 u20.rail20.value.x=+st.vent
 for(const q of m.lamps13)q.material=st.lamp?daylight5:(cache.off13||(cache.off13=new T.MeshBasicMaterial({color:0x656569})))
 if(m.door13){m.door13.rotation.y=st.open?(m.kind==='class'?-pi:pi):0;sync13(m.door13)}
 if(m.shade13)for(const a of m.shade13.children){a.scale.x=st.drape?m.w*.5-.068:.696;sync13(a)}
 for(const t of m.panes19||[]){
  if(t.sash20){window.life14?.shiftSash20(m,t,st.vent?1:0);continue}
  t.o.scale.x=t.w*(st.vent?.5:1)
  t.o.position.x=t.x+(st.vent?t.side*t.w*.25:0);sync13(t.o)
 }

}
function here13(){
 if(!inside5||fly5)return
 const b=inside5,[x,z]=b.local(p.x,p.z),i=Math.round((feet4.floor-b.base)/b.H)
 return bathAt20(b,i,x,z)||b.rooms[i]?.find(m=>inRoom19(m,x,z))
}


function detailSite13(){
 const t=new T.TextureLoader().load('m20/sitel.webp')
 t.flipY=false;t.anisotropy=4;t.generateMipmaps=false;t.minFilter=T.LinearFilter;E15.roof=t
 const checked=new Set()
 campus.traverse(o=>{
  let m=o.material
  if(!m||m.spray31||checked.has(m)||!m.isMeshLambertMaterial)return
  checked.add(m)
  const tag=m.map?.name||'',old=m.onBeforeCompile
  const dapple27=/灰石|暖灰透水砖|补植草皮|六角砖|柏油|塑胶|草丝/.test(tag)
  const spec=m.monument27?m.monument27:tag.includes('灰石')||tag.includes('六角砖')?-1:tag.includes('草丝')?1:tag.includes('塑胶')?2:tag.includes('柏油')?3:o.name==='荷叶'?4:o.name==='荷花与花苞'?5:0
  if(m.map&&m.map.generateMipmaps)m.map.anisotropy=Math.min(2,renderer.capabilities.getMaxAnisotropy())
  if(m.transparent||!o.geometry.attributes.normal)return
  m.onBeforeCompile=function(shader,ctx){
   old.call(this,shader,ctx)
   Object.assign(shader.uniforms,climate15);shader.uniforms.site13={value:t}
   shader.uniforms.siteRelief27=finish27.U.normal27;shader.uniforms.grain13={value:fibres6()}
   shader.uniforms.eve13=ambience6.phase
   shader.uniforms.type13={value:spec}
   if(dapple27){
    shader.uniforms.orchardDensity27={value:groveShadow27()}
    shader.fragmentShader='#define DAPPLE_27\nuniform sampler2D orchardDensity27;\n'+shader.fragmentShader
   }
   shader.vertexShader='varying vec3 w13,n13;\n'+shader.vertexShader.replace('#include <project_vertex>',`
    w13=(modelMatrix*vec4(transformed,1.)).xyz;n13=mat3(modelMatrix)*normal;
    #include <project_vertex>`)
   shader.fragmentShader=drops31GLSL+'uniform sampler2D stampMap31;uniform vec3 sweep31[3];uniform vec4 heel31,toe31,stampFrame31,water31;varying vec3 w13,n13;uniform mat4 wetVP15;uniform sampler2D mirror15;uniform float elapsed15,season15,night15,wetReady15;uniform vec4 air15;uniform vec3 sol15;uniform float eve13,type13;uniform sampler2D siteRelief27,site13,grain13;\n'+shader.fragmentShader.replace('#include <tonemapping_fragment>',`
    vec3 ray13=w13-(-viewMatrix[3].xyz*mat3(viewMatrix));float d13=length(ray13);
    vec3 n=normalize(n13);
    vec3 bake=texture2D(site13,(w13.xz+vec2(122.,145.))/256.).rgb;
    vec3 final13=gl_FragColor.rgb;
    float a13=mix(.36+.39*bake.r+.25*bake.g,1.,smoothstep(.14,4.12,w13.y));
    if(n.y>.70&&d13<39.&&w13.y<1.4){
     vec3 mineral27=texture2D(siteRelief27,w13.xz*.63).rgb;
     vec3 fine27=normalize(n+vec3(mineral27.r-.5,0.,mineral27.g-.5)*.66);
     float bounce27=dot(fine27,sol15)-dot(n,sol15);
     float fade27=(1.-smoothstep(12.,39.,d13));
     float scuff27=smoothstep(.69,.88,mineral27.b);
     float sheen27=pow(max(.0,dot(reflect(normalize(ray13),fine27),sol15)),25.);
     final13*=1.+fade27*(.35*bounce27-.128*scuff27+.12*(mineral27.b-.46));
     final13+=vec3(.98,.87,.77)*(1.-night15)*fade27*sheen27*(.045+.105*air15.z);
    }
    final13*=mix(vec3(.98,1.,1.04),vec3(1.),a13)*a13;
    float close13=1.-smoothstep(10.,47.,d13);
    // Sheltered lacquer, pale granite and glazed tile weather at different rates.
    #ifdef FC_L27_LAYER
    if(close13>.0){
     vec2 lp27=abs(n.y)>.58?w13.xz:abs(n.x)>.57?w13.zy:w13.xy;
     vec3 pores27=texture2D(grain13,lp27*1.52).rgb;
     vec3 streak27=texture2D(grain13,lp27*vec2(.522,.062)).rgb;
     vec3 patches27=texture2D(grain13,lp27*.091).rgb;
     vec3 look27=normalize(ray13);
     float cover27=1.-air15.x*.57;
     float gl27=(1.-night15)*cover27;
     float sil27=pow(max(0.,1.-abs(dot(n,look27))),3.);
     float specL27=max(0.,dot(reflect(look27,normalize(n+.14*(pores27-.5))),normalize(vec3(-.58,.79,.36))));
     vec3 warm27=vec3(1.,.842,.604);
     if(type13< -3.5){
      // Lapped ceramic shingles. Vertical strips reflect sky at grazing angles.
      float glint27=.075*pow(specL27,23.)+.055*sil27;
      final13+=gl27*close13*glint27*(.46+pores27.g)*mix(vec3(.68,.846,1.),warm27,specL27);
      final13*=1.+close13*(.11*(pores27.b-.5)+.14*(patches27.r-.5));
     }else if(type13< -2.5){
      float chips27=smoothstep(.62,.815,pores27.g+.12*patches27.b);
      float cut27=clamp(1.-.36*abs(n.y),.0,1.);
      final13*=1.+close13*cut27*(.097*(pores27.b-.5)+.16*(patches27.b-.5)-.067*chips27);
      final13+=vec3(.04,.039,.034)*close13*sil27*gl27;
     }else{
      float height27=smoothstep(.09,1.86,w13.y);
      float damp27=(1.-height27)*(.42+.55*streak27.r);
      float flake27=smoothstep(.67,.815,.32*pores27.b+.4*patches27.r+.28*streak27.r);
      float wood27=smoothstep(.019,.174,final13.r-final13.b);
      float floor27=smoothstep(.55,.81,n.y)*step(w13.y,1.135);
      float smudge27=.24*(patches27.b-.5)+.17*(streak27.b-.5)+.142*(pores27.g-.5);
      final13*=1.+close13*(smudge27-.135*damp27);
      final13=mix(final13,vec3(.37,.238,.14)*(.39+.61*gl27),close13*flake27*.4*wood27);
      final13+=close13*gl27*((.034+.083*air15.z)*pow(specL27,18.)+.019*sil27)*warm27*(.31+.69*wood27);
      final13*=1.-.078*floor27*(.67+streak27.b)*close13;
     }
    }
    #endif

    if(type13>0.&&type13<3.5){
     vec3 r13=texture2D(grain13,w13.xz*.67).rgb;
     vec3 micro13=texture2D(grain13,w13.xz*2.03).rgb;
     float roll13=texture2D(grain13,w13.xz*.036).r;
     final13*=.976+.058*roll13+close13*((r13.b-.5)*.22+(micro13.b-.5)*.186);
     if(type13<1.5){
      final13*=vec3(1.04,1.023,.901)*(.97+.066*r13.g);
      final13*=1.-.45*smoothstep(.884,.94,micro13.b)*close13;
     }else{
      float gloss13=max(0.,dot(reflect(normalize(ray13),n),normalize(vec3(-.81,.68,.6))));
      final13+=vec3(1.,.84,.72)*pow(gloss13,18.)*(.011+.035*micro13.g);
     }
    }else if(type13>3.5){
      float white13=pow(clamp(1.-abs(dot(n,normalize(ray13))),0.,1.),2.);
      float hot13=max(0.,dot(reflect(normalize(ray13),n),normalize(vec3(-.85,.76,.66))));
      final13+=vec3(1.,.89,.61)*pow(hot13,57.)*.29;
      final13+=white13*(type13>4.5?vec3(.238,.129,.086):vec3(.076,.11,.033));
    }else if(close13>.0){
     vec2 uv13=abs(n.y)>.61?w13.xz:abs(n.x)>.62?w13.zy:w13.xy;
     vec3 fine13=texture2D(grain13,uv13*.853).rgb;
     final13*=1.+((fine13.r-.48)*.087+(fine13.b-.5)*.087)*close13;
    }

    #ifdef DAPPLE_27
     if(w13.y<1.1&&n.y>.58&&d13<97.){
      float silhouette27=texture2D(orchardDensity27,(w13.xz+vec2(122.,145.))/256.).g;
      float temper27=(1.-night15)*(1.-.94*air15.x)*(1.-smoothstep(62.,97.,d13));
      #ifdef USE_SHADOWMAP
       temper27*=.34;
      #endif
      final13*=mix(vec3(1.),vec3(.678,.746,.842),temper27*silhouette27);
     }
     if(w13.y<.22&&n.y>.68&&season15<2.5&&d13<57.&&w13.z<-28.&&w13.z>-98.){
      vec2 shadeUv27=w13.xz+sol15.xz*(4.48/max(.52,sol15.y));
      float shadow27=texture2D(orchardDensity27,(shadeUv27+vec2(77.,101.))/vec2(136.,68.)).r;
      vec2 flutter27=vec2(.028*sin(elapsed15*1.77+.906*shadeUv27.y),.034*sin(elapsed15+.85*shadeUv27.x));
      vec3 grain27=texture2D(grain13,(shadeUv27+flutter27)*.141).rgb;
      float leaf27=.31+.69*smoothstep(.35,.583,grain27.r+.58*(grain27.g-.48)+.25*(shadow27-.51));
      float light27=(1.-air15.x*.91)*(1.-night15)*(1.-smoothstep(28.,57.,d13));
      light27*=season15<.5?.68:(season15>1.5?.77:1.);
      #ifdef USE_SHADOWMAP
       light27*=.49;
      #endif
      final13*=mix(vec3(1.),vec3(.69,.739,.796),shadow27*light27*leaf27);
     }
    #endif
    if(w13.y<.29&&n.y>.64&&type13<3.5){
     vec2 at=w13.xz;
     vec2 wash=texture2D(grain13,at*.026).rg;
     // Physical footprints on the rectangular courts and the two semicircles.
     vec2 local24=vec2(max(abs(at.x)-50.,0.),at.y-7.);
     float radius24=length(local24);
     bool lane24=type13==2.&&abs(w13.y-.034)<.003&&radius24>31.84&&radius24<43.5;
     if(lane24){
      float ring24=clamp(floor((radius24-34.)/1.45+.5),0.,6.);
      float delta24=abs(radius24-(34.+ring24*1.45));
      float aa24=.006+.124*smoothstep(4.,42.,d13);
      float stripe24=(1.-smoothstep(.055-aa24,.055+aa24,delta24))*min(1.,.072/aa24);
      vec2 chalk24=texture2D(grain13,at*1.34).rb;
      float ink24=.77-.33*smoothstep(.52,.83,chalk24.y)-.11*chalk24.x;
      final13=mix(final13,vec3(.935,.868,.768)*(.72+.4*wash.x),ink24*stripe24);
     }
     bool court24=abs(at.x)>50.69&&abs(at.x)<79.2&&abs(at.y-7.)<25.69&&w13.y>.066&&w13.y<.106;
     bool stone24=type13<-.5;
     if(stone24&&at.y>51.7&&at.y<61.1&&at.x>9.4&&at.x<27.8){
      // Contact shade under each exercise post. Does not require a shadow map.
      float idx24=clamp(floor((at.x-10.97)/2.07+.5),0.,3.);
      vec2 bar24=at-vec2(10.97+idx24*2.07,54.897);
      vec2 pair24=abs(at-vec2(at.x<21.28?19.68:22.887,56.52))-vec2(.719,.403);
      float post24=min(dot(bar24,bar24),dot(pair24,pair24));
      final13*=1.-.37*exp(-post24*44.)-.12*exp(-post24*4.6);
     }
     if((lane24||court24||stone24||type13==3.)&&d13<68.){
      float k24=1.-smoothstep(30.,68.,d13);
      vec3 grit24=texture2D(grain13,at*.91).rgb;
      float t24=texture2D(grain13,at*.081).r;
      float bloom24=(wash.r-.5)*1.67+(t24-.5)*.9;
      if(stone24){
       final13*=1.+k24*(bloom24*.52+(grit24.b-.5)*.1);
       // Soft mottled shade along the planted approach, fading under cloud.
       float edge24=min(abs(at.x-39.76)*.26,abs(at.y+71.12)*.42+step(at.x,47.));
       float shade24=(1.-smoothstep(.25,1.7,edge24))*smoothstep(-86.,-78.,at.y)*(1.-smoothstep(-51.,-43.,at.y));
       final13*=1.-(.07+.235*smoothstep(.4,.57,t24+.21*(grit24.r-.5)))*shade24*(1.-air15.x*.63)*k24;
      }else if(court24||lane24){
       float paint24=smoothstep(.66,.86,max(final13.g,final13.b));
       float grind24=smoothstep(.22,.76,.65*grit24.b+1.25*(t24-.42)+.54*bloom24);
       vec3 under24=lane24?vec3(.63,.375,.35):vec3(.485,.404,.332);
       vec3 slab24=mix(final13,under24,(1.-paint24)*(.15+.32*grind24));
       if(paint24>.0)slab24=mix(slab24,under24,paint24*(.12+.73*grind24));
       float step24=court24?length(vec2((abs(at.x)-57.8)*.73,abs(at.y-7.)-10.3)):abs(radius24-34.61);
       float scuff24=(1.-smoothstep(.18,3.4,step24))*(.63+grit24.r*.55);
       slab24=mix(slab24,vec3(.539,.468,.42),scuff24*.38);
       final13=mix(final13,slab24*(1.+.41*bloom24+.115*(grit24.b-.5)),k24);
      }else final13*=1.+bloom24*.54*k24;
     }

     vec2 track31=vec2(0.);
     if(stampFrame31.z>.0&&d13<14.){
      vec2 footUV31=(at-stampFrame31.xy)*stampFrame31.z;
      vec2 edge31=min(footUV31,1.-footUV31);
      if(min(edge31.x,edge31.y)>.0)
       track31=texture2D(stampMap31,footUV31).rg*smoothstep(.0,.074,min(edge31.x,edge31.y));
     }
     if(water31.w>.01){
      vec3 frost31=texture2D(grain13,at*.106).rgb;
      vec3 crystals31=texture2D(grain13,at*1.13).rgb;
      float ridges31=.57*(wash.r-.5)+.68*(frost31.r-.53)+.13*(crystals31.b-.5);
      float thin31=smoothstep(.21,.74,water31.w+ridges31);
      float lum31=clamp(dot(final13,vec3(.24,.625,.135)),.0,1.);
      vec3 ice31=mix(vec3(.711,.819,.899),vec3(.912,.95,.99),lum31);
      ice31*=mix(1.,.295,night15)*(.79+.28*a13+.084*(crystals31.b-.5));
      float snow31=type13==3.?.79:lane24||court24?.55:.82;
      if(abs(at.x)<3.&&abs(at.y+71.2)<2.){
       // Clear one patch per shovel action and leave a few rake marks.
       // Keep a compressed snowy rim on the side away from the user.
       for(int i31=0;i31<3;i31++){
        vec3 swept31=sweep31[i31];
        vec2 local31=at-swept31.xy;
        local31.x+=.13*local31.y*swept31.x;
        float trackX31=local31.x+.032*sin(4.31*local31.y+swept31.x);
        float scrape31=texture2D(grain13,vec2(trackX31*1.82,at.y*.088)).r;
        float scoring31=smoothstep(.58,.76,scrape31+.082*sin(123.*trackX31));
        float ragged31=.138*(crystals31.r-.49)+.19*(scrape31-.49)+.061*cos(14.*trackX31);
        vec2 extent31=abs(local31)-vec2(.688,.519);
        float reach31=length(max(extent31,0.))+.39*max(extent31.x,extent31.y)+ragged31;
        float edge31=1.-smoothstep(.042,.19,reach31);
        float progress31=smoothstep(.02,.32,swept31.z*1.84+local31.y-.863+ragged31)*smoothstep(.0,.11,swept31.z);
        thin31*=1.-(.79-.31*scoring31-.23*(crystals31.b-.51))*progress31*edge31;
        ice31+=.086*progress31*edge31*smoothstep(.012,.11,reach31);
       }
      }
      final13=mix(final13,ice31,thin31*snow31);
      final13*=1.+.274*track31.g;
      final13=mix(final13,final13*vec3(.355,.502,.653),track31.x*(.56+.41*thin31));
     }
     if(water31.x>.004&&water31.w<.01){
      float patch15=.0;
      vec2 hollow24=vec2(at.x+.3,at.y-44.45);
      float bank24=texture2D(grain13,at*.037+vec2(.28,.56)).r-.5;
      vec3 silt31=texture2D(grain13,at*.18).rgb-.5;
      float breakup24=bank24*1.42+silt31.x*.54+(wash.r-.5)*1.16;
      float dent24=max(1.-length(hollow24*vec2(.33,2.45)),1.-length((hollow24-vec2(3.21,1.16))*vec2(.68,3.7)));
      float drains31=1.-smoothstep(.08,.52,abs(abs(at.x)-6.87)+abs(at.y+56.18)*.078);
      float depress24=max(breakup24-.218,dent24+breakup24*.76)+.31*drains31;
      float porous31=type13==1.?1.:lane24?.21:stone24?.16:.0;
      float cover31=depress24+.279*(water31.y-.715)-porous31*.43;
      patch15=smoothstep(.013,.131,cover31)*(1.-porous31);
      float wet15=water31.x*(.075*(1.-porous31)+.925*patch15);
      float detail31=1.-smoothstep(7.,21.,d13);
      vec3 ring31=vec3(0.);
      if(detail31>.01&&patch15>.016){
       if(air15.y>.008){
        ring31=ripple31(at*1.337,elapsed15,air15.y);
        if(air15.y>.65&&d13<9.)ring31+=ripple31(at.yx*1.931+11.45,elapsed15*.913,air15.y).yxz*.64;
       }
       for(int step31=0;step31<2;step31++){
        vec4 stepData31=step31==0?heel31:toe31;
        float time31=elapsed15-stepData31.z;
        if(time31>=.0&&time31<1.12){
         vec2 delta31=at-stepData31.xy;
         float radius31=max(.004,length(delta31));
         float front31=radius31-time31*.598;
         float shape31=(1.-smoothstep(.0,.142,abs(front31)))*(1.-smoothstep(.09,1.12,time31))*stepData31.w;
         float edge31=sin(front31*77.);
         ring31+=vec3(delta31/radius31*edge31,max(.0,edge31))*shape31*1.54;
        }
       }
       ring31*=detail31;
      }
      vec3 rr=reflect(normalize(ray13),normalize(n+vec3(ring31.x,0.,ring31.y)*.083));
      vec4 coord15=wetVP15*vec4(w13,1.);
      vec2 lookup15=.5+.5*coord15.xy/max(.001,coord15.w);
      lookup15+=.0068*ring31.xy+.0036*vec2(wash.y-.5,silt31.y)*(.54+.29*water31.z);
      vec2 border31=min(lookup15,1.-lookup15);
      float in15=step(.001,coord15.w)*smoothstep(.008,.093,min(border31.x,border31.y))*wetReady15;
      float sky24=smoothstep(.081,.4,rr.y+wash.r*.37+.139*silt31.x-.18);
      vec3 soft24=mix(vec3(.174,.213,.191),vec3(.53,.646,.771),sky24);
      if(wetReady15<.01&&patch15>.01){
       // Mobile reflection uses the actual drifting sky, through the same
       // sampler slot as planar reflections on high settings.
       vec2 skyUV31=vec2(.5+atan(rr.z,rr.x)*.15915494+elapsed15*.00058,
                        .5+asin(clamp(rr.y,-1.,1.))*.31830989);
       vec3 skyColor31=texture2D(mirror15,skyUV31).rgb;
       soft24=mix(soft24,skyColor31,.89*smoothstep(.04,.23,rr.y));
      }
      soft24=mix(soft24,vec3(.623,.679,.722),air15.x*.72);
      soft24=mix(soft24,vec3(.78,.514,.311),.45*eve13);
      soft24*=1.-night15*.781;
      vec3 reflection15=soft24;
      if(in15>.01)reflection15=mix(soft24,texture2D(mirror15,clamp(lookup15,.001,.999)).rgb,in15);
      float fres15=.22+.704*pow(1.-min(1.,abs(dot(normalize(ray13),n))),2.);
      float flash31=pow(max(.0,dot(rr,sol15)),118.)*(1.-air15.x)*(1.-night15);
      final13*=1.-(.13+.07*porous31+.091*track31.x)*water31.x;
      final13=mix(final13*(1.-wet15*.214),reflection15,wet15*fres15)
       +vec3(.136,.157,.167)*ring31.z*wet15*(1.-.57*night15)
       +vec3(1.,.89,.73)*flash31*wet15*.52;
     }
     for(int side=0;side<2;side++){
      float sx=side==0?-1.:1.;
      vec2 diff15=vec2(at.x-8.2*sx,at.y-57.);
      vec2 pool15=vec2(mod(at.x+7.,14.)-7.,at.y+55.4);
      final13+=vec3(.97,.61,.21)*night15*(.41*exp(-.11*dot(diff15,diff15))+.18*exp(-.138*dot(pool15,pool15))*step(abs(at.x),48.)*step(-20.,at.x)*step(7.,abs(at.x)));
     }
    }
    if(n.y>.68&&w13.y>2.3&&season15>2.5)final13=mix(final13,vec3(.91,.946,.98),.71);

    gl_FragColor.rgb=final13;
    #include <tonemapping_fragment>`)
  }
  m.onBeforeCompile.toString=()=>old.toString()+'__out13'+(dapple27?'__dapple27':'')
 })
 // Short filament clusters, instanced by tile. Avoid covering painted field lines.
 let buf=[],cols=[],rng=seeded4(79439)
 for(let i=0;i<10200;i++){
  let x=rng()*4,z=rng()*4,w=.003+rng()*.006,h=.008+.011*rng(),dx=.015*rng()-.004,dz=(rng()-.5)*.023
  buf.push(x,.0746,z,x+w,.0746,z+w*.37,x+dx,.0746+h,z+dz)
  let k=.53+rng()*.47
  for(let u of [.39,.52,1.])cols.push(k*.476*u,k*.76*u,k*.39*u)
 }
 const geo=new T.BufferGeometry()
 geo.addAttribute('position',new T.Float32BufferAttribute(buf,3));geo.addAttribute('color',new T.Float32BufferAttribute(cols,3));geo.computeVertexNormals()
 const mat=new T.MeshLambertMaterial({vertexColors:T.VertexColors,side:T.DoubleSide})
 mat.onBeforeCompile=s=>{
  s.vertexShader=s.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
  vec3 pw13=(modelMatrix*vec4(position,1.)).xyz;
  float rad13=distance((-viewMatrix[3].xyz*mat3(viewMatrix)),pw13);
  transformed.y-=smoothstep(3.,6.8,rad13)*.023;`)
 }
 for(let i=0;i<16;i++){
  let a=new T.Mesh(geo,mat);a.receiveShadow=true;summer.add(a);plots13.push(a)
 }
}
const plots13=[]
let step13=-1,prior13=-1
function update13(){
 const m=here13()
 let night=ambientNight13.value
 tickWorld15();let sunStep=0
 if(step13!==sunStep||prior13!==mode13){
  step13=sunStep;prior13=mode13
  sun.shadow.camera.near=.35
  const l=sun.shadow
  let span=172
  Object.assign(l.camera,{left:-span,right:span,top:165,bottom:-165,far:475})
  l.camera.updateProjectionMatrix()
  renderer.shadowMap.needsUpdate=true;lake4.dirty=true
 }
 const onGrass=!wintertime&&mode13>0&&cam.position.y<5.6&&Math.abs(p.x)<54&&Math.abs(p.z-7)<37
 for(let [i,a] of plots13.entries()){
  const x=Math.round(p.x/4)*4-8+4*(i%4),z=Math.round((p.z-7)/4)*4-1+4*Math.floor(i/4)
  a.visible=onGrass&&x>=-48&&x<=44&&z>=-25&&z<=35
  if(a.visible)a.position.set(x,0,z)
 }
 const filter=(!mode13||lens6===false)&&night>.005?'brightness('+(1-(inside5?.46:.68)*night)+') saturate(.78)':''
 if(canvas.style.filter!==filter)canvas.style.filter=filter
 if(lens6){lens6.u.night13.value=night;lens6.u.light13.value=m?.effects13.lamp===false?0:1}
 if(!inside5&&mode13>0&&clock>lastSh13+(mode13>=3?.24:.67)){
   if(!fly5&&(Math.abs(p.z+61)<26||p.z>47))renderer.shadowMap.needsUpdate=true
   lastSh13=clock
 }
 if(inside5){
  for(let b of buildings5)if(b===inside5){
   const [x,z]=b.local(p.x,p.z)
   for(const f of b.levels.keys())if(b.levels[f].visible)for(const q of b.rooms[f]||[]){
    if(!q.model.visible)continue
    if(Math.abs(x-q.x)>q.w*.51&&Math.abs(z)>b.cH+.34||Math.abs(z)>b.cH+.8&&q.face*z<0)q.model.visible=false
    if(mobile&&!q.model.visible&&q.hardware20)q.hardware20.plate.visible=q.hardware20.cord.visible=false
   }
  }
 }
}
let lastSh13=-1
function quality13(v){autoScale15=1;
 mode13=v;window.low4=!v||FCStart20.safe;sun.castShadow=renderer.shadowMap.enabled=!!v&&!FCStart20.safe&&!room
 try{if(!FCStart20.safe)localStorage.setItem('fc1.preview25.quality-mobile-v20',String(v))}catch{}
 $('quality').textContent=['流畅','均衡','高清','极致'][v]
 resize()
 let s=Math.min([512,768,1024,1536][v],renderer.capabilities.maxTextureSize,renderer.getContext().getParameter(renderer.getContext().MAX_RENDERBUFFER_SIZE))
 if(sun.shadow.mapSize.x!==s){
  sun.shadow.mapSize.set(s,s)
  if(sun.shadow.map){sun.shadow.map.dispose();sun.shadow.map=null}
  sun.shadow.bias=-.000147*4096/s;renderer.shadowMap.needsUpdate=true
 }
 let w=FCStart20.safe?192:[288,384,448,512][v]
 if(lake4.rt&&lake4.rt.width!==w)campusResources.release(lake4.rt)
 lake4.size=w;lake4.dirty=true
}
// V27 · streamed Cycles transfer. Sun and weather remain live. RGB floor encoding
// stores local visibility, sqrt diffuse sky energy and a duplicate luma channel.
const finish27=(()=>{
 const urls={"f1h":"m20/light27/f1h.webp","f1l":"m20/light27/f1l.webp","f2h":"m20/light27/f2h.webp","f2l":"m20/light27/f2l.webp","f3h":"m20/light27/f3h.webp","f3l":"m20/light27/f3l.webp","grainh":"m20/light27/grainh.webp","grainl":"m20/light27/grainl.webp","gymh":"m20/light27/gymh.webp","gyml":"m20/light27/gyml.webp","mh":"m20/light27/mh.webp","ml":"m20/light27/ml.webp","qh":"m20/light27/qh.webp","ql":"m20/light27/ql.webp","siteh":"m20/light27/siteh.webp","staffh":"m20/light27/staffh.webp","staffl":"m20/light27/staffl.webp","storeh":"m20/light27/storeh.webp","storel":"m20/light27/storel.webp","zh":"m20/light27/zh.webp","zl":"m20/light27/zl.webp","sitel":"m20/sitel.webp"},bounds={"q": [87.2, 28.7, -6.25, 6, 2048], "z": [45.2, 16.2, 0, 6, 2048], "m": [42.0, 13.399999999999999, 0, 5, 1024], "f3": [42.0, 13.399999999999999, 0, 5, 1024], "f2": [42.0, 13.6, 0, 4, 1024], "f1": [42.0, 13.0, 0, 4, 1024], "staff": [8.0, 29.8, 0, 1, 1024], "gym": [33.2, 54.2, 4.0, 2, 2048], "store": [24.2, 10.2, 0, 1, 1024]},safe=!!window.FCStart20?.safe
 const initTex=(rgb)=>{
  const t=new T.DataTexture(new Uint8Array([...rgb,255]),1,1,T.RGBAFormat)
  t.needsUpdate=true;return t
 }
 const base=initTex([255,100,255]),flat=initTex([128,128,128]),light={value:base},relief={value:flat},valid={value:0}
 const U={baked27:light,normal27:relief,valid27:valid,axis27:{value:new T.Vector4()},span27:{value:new T.Vector4()},level27:{value:new T.Vector4()},dark27:ambientNight13,phase27:ambience6.phase,wet27:climate15.air15}
 const asset={},active={},count={drop:0,loaded:0,merged:0}
 function stream(token,name,target,onSwap){
  const slot=asset[token]??={};if(slot.name===name)return
  slot.name=name
  if(!name){if(active[token]){active[token].dispose();count.drop++;delete active[token]}target.value=base;onSwap?.();return}
  const ticket=slot.run=(slot.run||0)+1,img=new Image()
  img.decoding='async';img.onload=()=>{
   if(slot.name!==name||ticket!==slot.run)return
   const h=new T.Texture(img);h.flipY=false
   if(token==='grain'){
    h.wrapT=h.wrapS=T.RepeatWrapping;h.anisotropy=mobile?1:4
   }else{h.generateMipmaps=false;h.minFilter=h.magFilter=T.LinearFilter}
   h.needsUpdate=true;h.name='V27 · '+name
   if(active[token]){active[token].dispose();count.drop++}
   target.value=h;active[token]=h;count.loaded++;onSwap?.()
  }
  img.onerror=()=>{if(slot.run===ticket&&slot.name===name){
    console.warn('使用基础光照',name)
    if(mobile&&name.endsWith('h')&&urls[name.slice(0,-1)+'l'])stream(token,name.slice(0,-1)+'l',target,onSwap)
  }}
  img.src=urls[name]
 }
 let prior='',last=null,level=null,throttle=-10
 function step(){
  if(groveShadow27.tex)castBuildings()
  let t=mobile?(safe||mode13===0||navigator.connection?.saveData?'l':'h'):'d'
  if(prior!==t){stream('grain','grain'+t,relief);prior=t}
  const eye=cam.position
  let b=inside5
  if(!b||!bounds[b.id]){
   let near=6
   for(const k of buildings5){
    const [x,z]=k.local(eye.x,eye.z),[w,d,off]=bounds[k.id]
    const dist=Math.hypot(Math.max(0,Math.abs(x)-w/2),Math.max(0,Math.abs(z-off)-d/2))
    if(dist<near&&eye.y<k.base+k.H*k.n+5){b=k;near=dist}
   }
  }
  if(b&&bounds[b.id]){
   throttle=clock
   if(level!==b.id+t){
    const [w,d,off,n]=bounds[b.id]
    valid.value=0;level=b.id+t
    stream('floor',level,light,()=>{
     U.axis27.value.set(b.x,b.z,b.c,b.s);U.span27.value.set(w,d,off,n);U.level27.value.set(b.base,b.H,b===A5?1:0,0);valid.value=1
    })
   }
  }else if(level&&clock-throttle>2.2){stream('floor',null,light);level=null;valid.value=0}
  if(mobile&&E15.roof&&clock>1.8&&(t!=='l'||active.site||asset.site))stream('site','site'+t,{},()=>{
    const tex=E15.roof;tex.dispose();tex.image=active.site.image;tex.needsUpdate=true
  })
 }
 // Red holds the canopy. Keep a green footprint channel in the same texture,
 // updated only as the sun advances. No additional sampler on WebGL 1.
 let angle=-99
 function castBuildings(){
  const sun=climate15.sol15.value,now=sun.x/Math.max(.28,sun.y)+E15.season*10
  if(Math.abs(angle-now)<.008||ambientNight13.value>.99)return
  angle=now
  const t=groveShadow27.tex,c=t.image,a=c.getContext('2d')
  a.save();a.setTransform(1,0,0,1,0,0)
  a.globalCompositeOperation='darken';a.fillStyle='#f00';a.fillRect(0,0,c.width,c.height)
  a.globalCompositeOperation='lighter';a.fillStyle='#0f0'
  a.scale(c.width/256,c.height/256);a.translate(122,145)
  const u=-sun.x/Math.max(.265,sun.y),v=-sun.z/Math.max(.265,sun.y)
  function outline(corners,lo,hi){
   const path=(i,h)=>a.lineTo(corners[i][0]+h*u,corners[i][1]+h*v)
   a.beginPath()
   for(let i=0;i<corners.length;i++)path(i,hi)
   a.closePath();a.fill()
   for(let i=0;i<corners.length;i++){
    const j=(i+1)%corners.length;a.beginPath();path(i,lo);path(j,lo);path(j,hi);path(i,hi);a.closePath();a.fill()
   }
  }
  function roof(x,z,w,d,h,l=0){
   w*=.5;d*=.5;outline([[x-w,z-d],[x+w,z-d],[x+w,z+d],[x-w,z+d]],l,h)
  }
  for(const b of buildings5)roof(b.x,b.z,b.c?b.w:b.d,b.c?b.d:b.w,b===A5?15.2:b.base+b.n*b.H+.35)
  roof(32.4,-106,21.8,12,24.15)
  roof(0,-54,15.5,4.85,5.96,3.24);roof(0,-54,6.8,5.4,7.84,5.6)
  for(const s of [-1,1]){
   roof(6.47*s,-54,1.58,2.88,4.1)
   roof(8.54*s,66,1.13,1.24,11.2);roof(3.72*s,66,1.16,1.29,13.42)
   roof(6.1*s,66,5.67,1.63,9.1,5.2)
  }
  roof(0,66,8.4,1.95,11.3,7.4)
  roof(20.8,-60.32,1.64,1.38,2.4);roof(20.8,-60.32,.89,.85,4.61,2.3)
  for(const [size,lo,hi] of [[2.65,.1,5.4],[4.13,4.6,6.13],[2.2,5.8,9.4],[3.25,9.2,10.6],[.94,10.2,12.3]])
   outline(Array.from({length:8},(_,i)=>[103+size*Math.cos(i*.7854),-23.5+size*Math.sin(i*.7854)]),lo,hi)
  a.restore();t.needsUpdate=true
 }
 const header=`
 uniform sampler2D baked27,normal27;
 uniform vec4 axis27,span27,level27,wet27;
 uniform float valid27,dark27,phase27;
 vec3 illum27(vec3 world27,vec3 N27,vec3 V27,vec3 c27){
  if(valid27<.5)return c27;
  vec2 r=world27.xz-axis27.xy;
  float k=clamp(floor((world27.y-level27.x+.08)/level27.y),0.,span27.w-1.);
  vec2 q=vec2(r.x*axis27.z-r.y*axis27.w,r.y*axis27.z+r.x*axis27.w);
  vec2 uv=(q-vec2(0.,span27.z))/span27.xy+.5;
  if(min(uv.x,uv.y)<.0||max(uv.x,uv.y)>1.)return c27;
  float height27=abs(world27.y-level27.x-k*level27.y);
  float floor27=1.-smoothstep(.075,.85,height27);
  vec2 a=texture2D(baked27,vec2(.002+.996*uv.x,(k+.012+.976*uv.y)/span27.w)).rg;
  float direct27=(1.-dark27)*(1.-.4*wet27.x);
  float b=smoothstep(.02,.56,a.g);
  vec3 glow= mix(vec3(.90,.97,1.06),vec3(1.18,.87,.62),phase27);
  float contact27=mix(.55,1.02,sqrt(a.r));
  vec3 gain27=vec3(mix(.94,contact27,floor27))+glow*direct27*(.25*b-.052)*(.32+.68*floor27);
  return c27*gain27;
 }
`
 function coat(m,stone){
  if(m.f27)return
  m.f27=true;let old=m.onBeforeCompile
  m.onBeforeCompile=function(s,r){
   old.call(this,s,r);Object.assign(s.uniforms,U)
   s.vertexShader='varying vec3 pav27;\n'+s.vertexShader.replace('#include <project_vertex>', 'pav27=(modelMatrix*vec4(transformed,1.)).xyz;\n#include <project_vertex>')
   s.fragmentShader=header+'varying vec3 pav27;\n'+s.fragmentShader.replace('#include <tonemapping_fragment>',`
    vec3 Vp=normalize((-viewMatrix[3].xyz*mat3(viewMatrix))-pav27);
    vec3 Fn=texture2D(normal27,pav27.xz*.64).rgb;
    vec3 Dp=normalize(vec3(.25*(Fn.r-.5),1.,.25*(Fn.g-.5)));
    float Fp=pow(1.-abs(dot(Dp,Vp)),3.);
    vec3 rp=reflect(-Vp,Dp);
    vec3 lit=illum27(pav27,Dp,Vp,gl_FragColor.rgb);
    float beam27=pow(max(0.,dot(rp,normalize(vec3(.62,.54,-.44)))),36.);
    ${stone?`
     float f=fract((pav27.y-level27.x+.03)/max(.01,level27.y));
     float land=1.-smoothstep(.03,.11,min(f,1.-f));
     float motion=fract(pav27.x*.923+pav27.z*.846);
     float wear=.87+.14*Fn.b+.05*smoothstep(.43,.48,motion);
     float transverse=abs(dot(pav27.xz-axis27.xy,axis27.wz));
     float center=1.-smoothstep(.35,1.7,transverse);
     vec3 spot=pav27+rp*(3.06/max(.1,rp.y));
     vec2 beam=abs(fract(vec2(spot.x/3.094,spot.z*.23)+.5)-.5);
     float streak=exp(-98.*beam.x*beam.x-19.*beam.y*beam.y);
     lit*=wear*(.965+.044*center);
     lit+=vec3(.996,.96,.86)*(.19*streak+.088*beam27+.063*Fp)*(.58+.42*land);
     lit*=1.-.23*dark27;
    `:`
     float hall=1.-dark27;
     vec2 lines=abs(fract((pav27.xz+rp.xz*7.4/max(.18,rp.y))/vec2(5.844,3.82)+.5)-.5);
     float sheen=exp(-48.*lines.x*lines.x-62.*lines.y*lines.y);
     lit*=.94+.10*Fn.b;lit=mix(lit,vec3(.97,.95,.87),(.075+.084*Fp)*sheen+.10*Fp*hall);
     lit+=vec3(.993,.83,.58)*.12*beam27*hall;lit*=1.-.36*dark27;
    `}
    gl_FragColor.rgb=lit;
    #include <tonemapping_fragment>`)
  };m.onBeforeCompile.toString=()=>old.toString()+'_campus27_'+stone;m.needsUpdate=true
 }
 // Join only rigid siblings. Moving doors retain their own local hinges, and
 // visibility/LOD changes on the original parent remain authoritative.
 function combine(group,list){
  if(list.length<2)return
  const p=[],n=[],uv=[],c=[],ii=[],first=list[0]
  const v=new T.Vector3(),norm=new T.Matrix3()
  for(const m of list){
   m.updateMatrix();norm.getNormalMatrix(m.matrix)
   let g=m.geometry,A=g.attributes,start=p.length/3
   for(let j=0;j<A.position.count;j++){
    v.fromBufferAttribute(A.position,j).applyMatrix4(m.matrix);p.push(v.x,v.y,v.z)
    if(A.normal){v.fromBufferAttribute(A.normal,j).applyMatrix3(norm).normalize();n.push(v.x,v.y,v.z)}
    if(A.uv)uv.push(A.uv.getX(j),A.uv.getY(j))
    if(A.color){const z=A.color.normalized?1/255:1;c.push(A.color.getX(j)*z,A.color.getY(j)*z,A.color.getZ(j)*z)}
   }
   if(g.index){for(let i of g.index.array)ii.push(start+i)}
   else for(let i=0;i<A.position.count;i++)ii.push(start+i)
  }
  const g=new T.BufferGeometry()
  for(let [k,a,m] of [['position',p,3],['normal',n,3],['uv',uv,2],['color',c,3]])if(a.length)g.addAttribute(k,new T.Float32BufferAttribute(a,m))
  g.setIndex(ii);g.computeBoundingSphere()
  const q=new T.Mesh(g,first.material);q.castShadow=first.castShadow;q.receiveShadow=first.receiveShadow;q.renderOrder=first.renderOrder
  q.name=(first.name||group.name)+' · 合批'
  for(let m of list)group.remove(m)
  group.add(q);count.merged+=list.length-1
 }
 function optimize(){
  const arr=[],tiles=new Map(),paving=new Map()
  let district
  function addTile(m,sector){
   const g=m.geometry;if(!g?.attributes||!m.parent||m.children.length)return
   const id=[m.parent.id,m.material.id,m.name,sector,m.castShadow,m.receiveShadow,m.renderOrder,Object.keys(g.attributes)].join('_')
   if(!tiles.has(id))tiles.set(id,[])
   tiles.get(id).push(m)
  }
  campus.traverse(o=>{
   if(o.name==='校外 · 街区远景')district=o
   if(o.parent===campus&&o.isMesh&&o.visible&&!o.children.length){
    if(o.name==='林荫石板路'||o.name==='柏油侧道'){
     const id=o.material.map.id
     if(!paving.has(id))paving.set(id,o.material)
     o.material=paving.get(id);addTile(o,Math.floor((o.position.x+45)/72))
    }
    if(!o.name&&o.material.isMeshBasicMaterial&&o.material.transparent&&o.geometry===unit5&&Math.abs(o.rotation.x+pi/2)<.0001&&o.position.y<.21)
     addTile(o,Math.floor(o.position.x/39))
   }
   if(o.name==='实木运动地板')coat(o.material,false)
   if(o.name.endsWith(' · 金属字')&&o.geometry?.groups.length>2){
    let g=o.geometry,a=[],b=[]
    for(let {materialIndex:i,start,count:n} of g.groups)
     for(let k=start;k<start+n;k++)(i?b:a).push(g.index?g.index.getX(k):k)
    g.clearGroups();g.setIndex(a.concat(b));g.addGroup(0,a.length,0);g.addGroup(a.length,b.length,1)
   }
   if(o.children.length>1&&/斜向玻璃前厅|斜面前厅|封闭阳台|灰砖木门|魁星楼 · 木门|西弯绿漆铁网| · 外立面|街区远景|青绿行书立体字/.test(o.name))arr.push(o)
  })
  if(district)for(const [i,shell] of [...district.children].entries()){
   if(!shell.isGroup)continue
   shell.updateMatrix()
   for(const m of [...shell.children]){
    if(!m.isMesh||!m.visible||m.children.length)continue
    m.updateMatrix();m.applyMatrix(shell.matrix);district.add(m)
    addTile(m,[shell.rotation.y,Math.floor(i/3)])
   }
  }
  for(const parent of arr){
   if(parent===district)continue
   const msets={}
   for(const m of parent.children){
    const g=m.geometry,a=g?.attributes
    if(!m.visible||!m.isMesh||m.children.length||!a?.position||Array.isArray(m.material)||m.userData.garden27||g.index?.dynamic||a.position.count>1450||g.drawRange.count!==Infinity||Object.keys(a).some(k=>!['position','normal','color','uv'].includes(k)))continue
    const region=parent.name.includes('铁网')?Math.floor((Math.atan2(m.position.z-7,50+m.position.x)+4)*2):0
    const k=[region,m.material.id,m.renderOrder,m.castShadow,m.receiveShadow,Object.keys(a)].join('_')
    ;(msets[k]??=[]).push(m)
   }
   for(const s of Object.values(msets))combine(parent,s)
  }
  for(const b of buildings5)b.root.traverse(o=>{
   if(o.name==='实木运动地板')coat(o.material,false)
   if(o.material?.stone27){coat(o.material,true);addTile(o,0)}
   if(b===A5&&o.isMesh&&/^(?:采光天窗|顶灯|体育馆 · 吸音墙板|透明高窗)$/.test(o.name))
    addTile(o,[o.position.x>0,Math.floor(o.position.z/13)])
  })
  for(const objects of tiles.values())combine(objects[0].parent,objects)
  campus.updateMatrixWorld(true)
 }
 window.debug27=()=>({...count,level,ready:valid.value,tier:prior})
 function lamps(col,bulb){
  for(const mat of [col,bulb])for(const side of [-1,1])
   combine(campus,campus.children.filter(m=>m.isMesh&&m.material===mat&&m.position.z*side>0))
 }
 return {step,U,header,optimize,coat,lamps}
})()

async function configure13(){
 await equip13()
 await buildStep25('室外设施和光影',92)
 finish27.optimize();detailSite13();quality13(mode13)
 $('quality').onclick=()=>quality13((mode13+1)%4)
}



;
let fcFetching20=false,fcRetryLotus20=0
function fcLotus20(){
 if(fcFetching20||wintertime||Math.hypot(p.x-pond18.x,p.z-pond18.z)>50||performance.now()<fcRetryLotus20)return;
 fcFetching20=true
 fetch('m20/lotus.bin').then(r=>{if(!r.ok)throw Error('lotus');return r.arrayBuffer()}).then(buf=>{
  const data=new DataView(buf),pieces=[]
  for(let i=0;i<buf.byteLength;){
   const n=data.getUint32(i,true),len=data.getUint32(i+4,true);i+=8
   if(len<9*n||i+len>buf.byteLength)throw Error('lotus mesh')
   pieces.push([n,new Uint8Array(buf.slice(i,i+len))]);i+=len
  }
  if(pieces.length!==4)throw Error('lotus mesh count')
  lotus4(pieces);lilies27.releaseLater();lake4.dirty=true
 }).catch(()=>{fcRetryLotus20=performance.now()+15000;fcFetching20=false})
}
async function loadCampus20(){
 if(typeof V21==="undefined")await FCStart20.script("shared21.js")
 const step=FCStart20.step
 await step('天空和操场',22)
 loadBakes6()
 field23.building=true
 await makeScene()
 flush();field23.building=false
 campus.updateMatrixWorld(true)
 await schools5()
 await step('食堂和大礼堂',77);await foodAndHall5()
 await step('教室和宿舍',83);await interiors6()
 await step('光照',88);weather(0);await configure13()
 await step('人物和存档',93);await FCStart20.script('play.js')
}
