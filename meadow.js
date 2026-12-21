import {T,V,PI,tau,sin,cos,mix,max,min,floor,sat,abs,smooth,tint,seeded,plane,contact,Skin,joint,rgb} from './sculpt.js?v=500'
export const unit=24
const R=seeded(42246),gold=0xffc856,navy=0x294060
export const X=x=>(x-145)/unit,Z=y=>(y-710)/unit
const gauss=(x,z,w)=>Math.exp(-(x*x+z*z)/(w*w))
export function elevation(x,z){
 const wave=.25*sin(x*.513+.72)*cos(z*.43)+.48*sin(.31*z-.146*x)+.14*cos(x*.217+z*.52)
 return smooth(2.7,7.2,Math.hypot(x,z))*wave+.59*gauss(x-6,z+11,4)+2.2*gauss(x-9,z+24,6)+.39*gauss(x+6,z-1,2)
}
export function spot(x,z,y=0){return V(x,elevation(x,z)+y,z)}
const routes=[[360,865,293,775],[293,775,145,710],[145,710,193,665],[193,665,359,575],[293,775,360,627],[360,627,360,437],[360,627,575,590],[360,420,320,283],[320,283,155,265],[320,283,360,170]]
const lines=routes.map(([x,z,a,b])=>[X(x),Z(z),(a-x)/unit,(b-z)/unit,((a-x)**2+(b-z)**2)/(unit*unit)])
export function path(x,z){
 let m=999
 for(const [a,b,l,h,w] of lines){
  const k=sat(((x-a)*l+(z-b)*h)/w),d=x-a-l*k,e=z-b-h*k
  m=min(m,d*d+e*e)
 }
 return Math.sqrt(m)+.061*sin(x*4+z*3)+.083*sin(x*3-z*2)
}
export const groundFS=`varying vec3 tint,world,ray;
 uniform float haze,mood;
 uniform vec3 skyWash;
 #ifdef FIELD_GRAIN
 uniform sampler2D grains;
 #else
 float hash(vec2 p){
 vec3 p3=fract(vec3(p.xyx)*.1031);
 p3+=dot(p3,p3.yzx+33.33);
 return fract((p3.x+p3.y)*p3.z);
 }
 float noise(vec2 p){
 vec2 f=fract(p),i=floor(p);f=f*f*(3.-2.*f);
 return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);}
 #endif
 void main(){
 vec2 p=world.xz*vec2(1.,1.36);
 #ifdef FIELD_GRAIN
 float g=texture2D(grains,fract(p/8.)*.99609375+.001953125).r*1.76;
 #else
 float g=noise(p*2.)+.56*noise(p*7.)+.2*noise(p*26.);
 #endif
 float pool=.5+.5*sin(p.x*1.81+.85*p.y+sin(2.1*p.y));
 vec3 col=tint*(.77+g*.154+.162*pool)+vec3(.081,.061,.023)*smoothstep(.81,1.08,g);
 col=mix(col,col*vec3(.67,.85,.96)+vec3(.018,.037,.087),.49*(1.-pool));
 col*=mix(vec3(1.),skyWash,.42);
 col=mix(col,col*vec3(.77,.88,.94),mood);
 gl_FragColor=vec4(mix(col,vec3(.71,.8,.88),haze*smoothstep(8.,41.,length(ray))),1.);
 }`
// A fixed set of vertices keeps normals continuous at tile edges. Only upload
// indices again when the camera crosses a tile boundary. The collision map
// and the plants' deterministic positions never depend on the drawing budget.
function tiles(mesh,span,padding=0){
 const g=mesh.geometry,index=g.index,p=g.attributes.position.array,src=index.array
 const map=new Map(),v=V(),ids=new Uint16Array(src.length/3)
 for(let k=0;k<src.length;k+=3){
  const a=3*src[k],cell=floor(p[a]/span)*1024+floor(p[a+2]/span)
  let tile=map.get(cell)
  if(!tile){
   tile={id:map.size,bounds:new T.Box3(),size:0,cursor:0,visible:null}
   map.set(cell,tile)
  }
  ids[k/3]=tile.id;tile.size+=3
  for(let j=k;j<k+3;j++){
   tile.bounds.expandByPoint(v.fromArray(p,src[j]*3))
  }
 }
 const parts=Array.from(map.values())
 for(const part of parts){
  part.bounds.expandByScalar(padding)
  part.indices=new src.constructor(part.size)
 }
 for(let i=0,k=0;i<ids.length;i++){
  const part=parts[ids[i]],out=part.indices
  out[part.cursor++]=src[k++];out[part.cursor++]=src[k++];out[part.cursor++]=src[k++]
 }
 mesh.frustumCulled=false
 return (frustum,eye,reach)=>{
  let changed=false
  for(const part of parts){
   const visible=frustum.intersectsBox(part.bounds)&&(!padding||part.bounds.distanceToPoint(eye)<reach)
   if(visible!==part.visible){part.visible=visible;changed=true}
  }
  if(!changed)return
  let n=0
  for(const part of parts)if(part.visible){src.set(part.indices,n);n+=part.indices.length}
  mesh.visible=n!==0
  g.setDrawRange(0,n)
  if(n){
   index.clearUpdateRanges()
   index.addUpdateRange(0,n)
   index.needsUpdate=true
  }
 }
}
function floorPaint(root,B,light,path,pal){
 let s=new Skin()
 s.grid(light?69:109,light?89:139,(u,v)=>{
   const x=-12+40*u,z=16-49*v,d=path(x,z),y=elevation(x,z)
   const sun=.53+.19*cos(1.64*x-.8*z)+.21*sin(1.1*z+.21*x)+.12*sin(2*x+3*z)
   let grass=tint(pal?.[0]??0x24625b,pal?.[1]??0x91b442,sat(sun))
   grass=tint(grass,0x284c47,smooth(.9,.0,d-.49)*.31)
   let sand=tint(pal?.[2]??0xae8057,pal?0xffefbb:0xffdf9a,.29+.56*R())
   s.point(x,y-.009,z,tint(sand,grass,smooth(.535,.85,d+.15*R())))
 })
 // Bake the three grain scales once. Keep the same modulation range
 // and the same scale in world space irrespective of camera resolution.
 const samples=new Uint8Array(256*256),random=seeded(728536)
 for(let i=0;i<samples.length;i++)samples[i]=random()*256
 function grain(x,y,period){
  x*=period/255;y*=period/255
  const i=floor(x)%period,j=floor(y)%period,a=(i+1)%period,b=(j+1)%period
  const u=smooth(0,1,x-floor(x)),v=smooth(0,1,y-floor(y))
  return mix(mix(samples[j*256+i],samples[j*256+a],u),mix(samples[b*256+i],samples[b*256+a],u),v)
 }
 const tile=document.createElement('canvas')
 tile.width=tile.height=256
 const ctx=tile.getContext('2d'),data=ctx.createImageData(256,256)
 for(let y=0,i=0;y<256;y++)for(let x=0;x<256;x++,i+=4){
  data.data[i]=(grain(x,y,16)+.56*grain(x,y,56)+.2*grain(x,y,208))/1.76
  data.data[i+3]=255
 }
 ctx.putImageData(data,0,0)
 const tex=new T.CanvasTexture(tile)
 tex.flipY=tex.generateMipmaps=false
 tex.magFilter=tex.minFilter=T.LinearFilter
 const mat=B.paint.clone()
 mat.uniforms={...B.paint.uniforms,grains:{value:tex}}
 mat.defines={FIELD_GRAIN:1};mat.fragmentShader=groundFS
 return tiles(s.put(root,mat),4)
}
export function flower(s,x,y,z,h,shade,w=1){
 const r=.062*w,X=x+R()*.136-.068,Z=z+.088*R(),Y=y+h
 let a=R()*tau
 let j=s.count
 s.point(x-.008,y,z,0x426633,7)
 s.point(x+.009,y,z,0x86b94c,7)
 s.point(X,Y,Z,shade,7,0,0,h*2)
 s.ind.push(j,j+1,j+2)
 const f=h*2,roll=.38+.71*R(),petals=R()>.43?6:5
 for(let i=0;i<petals;i++){
  a+=tau/petals
  const tx=sin(a)*r,tz=cos(a)*r,cr=cos(roll),sr=sin(roll)
  j=s.count
  s.point(X,Y,Z,0xffce50,7,0,0,f)
  for(let [u,v] of [[.66,-.363],[1.065,-.18],[1.036,.21],[.61,.334]]){
   const b=tz*u-tx*v
   s.point(X+tx*u+tz*v,Y+.029*u-b*sr,Z+b*cr,u>1?tint(shade,0xfff9d7,.23):shade,7,0,0,f)
  }
  s.ind.push(j,j+1,j+2,j,j+2,j+3,j,j+3,j+4)
 }
 j=s.count
 for(let i=0;i<6;i++)s.point(X+cos(i*tau/6)*r*.291,Y+.021+sin(i*tau/6)*r*.266,Z+.015,0xffbd32,7,0,0,f)
 s.ind.push(j,j+1,j+2,j,j+2,j+3,j,j+3,j+4,j,j+4,j+5)
}
// One RGB and one wind weight per vertex, packed into four bytes.
// The curved ground is unchanged. Each plant keeps its old random seed,
// tip position and response to the player walking through it.
function foliage(capacity){
 let xyz=new Float32Array(3*capacity),rgba=new Uint8Array(4*capacity)
 let faces=new Uint32Array(2*capacity),n=0,f=0
 function grow(a){const b=new a.constructor(2*a.length);b.set(a);return b}
 return {
  get count(){return n},
  point(x,y,z,colour,mode,u,v,w=0){
   if(n*3===xyz.length){xyz=grow(xyz);rgba=grow(rgba)}
   const c=rgb(colour),i=n*3,k=n*4
   xyz[i]=x;xyz[i+1]=y;xyz[i+2]=z
   rgba[k]=c[0]*255+.5;rgba[k+1]=c[1]*255+.5;rgba[k+2]=c[2]*255+.5
   rgba[k+3]=min(255,w*127.5+.5);n++
  },
  ind:{push(...args){
   if(f+args.length>faces.length)faces=grow(faces)
   for(let i=0;i<args.length;i++)faces[f++]=args[i]
  }},
  put(root,mat){
   const g=new T.BufferGeometry()
   g.setAttribute('position',new T.BufferAttribute(xyz.subarray(0,3*n),3))
   g.setAttribute('leaf',new T.BufferAttribute(rgba.subarray(0,4*n),4,true))
   const order=faces.subarray(0,f)
   g.setIndex(new T.BufferAttribute(n<65535?new Uint16Array(order):order.slice(),1))
   const mesh=new T.Mesh(g,mat);root.add(mesh);return mesh
  }
 }
}
function plots(root,B,light,path,pal){
 const rnd=seeded(3279),blades=foliage(light?80000:220000),flowers=foliage(light?32000:88000)
 const mat=new T.ShaderMaterial({uniforms:{...B.u,reach:{value:32}},side:T.DoubleSide,
 vertexShader:`
 attribute vec4 leaf;
 uniform float clock,wind,haze,mood,reach;
 uniform vec3 foot,trail,skyWash;
 varying vec3 paint;
 void main(){
  vec3 p=position;
  float weight=2.*leaf.a;
  float wave=sin(dot(p.xz,vec2(1.3,.8))-clock*2.1)+.5*sin(dot(p.xz,vec2(3.8,-2.4))-clock*3.3);
  p.xz+=vec2(.065,.02)*weight*wind*(.7+wave);
  vec2 r=p.xz-foot.xz,h=trail.xz-foot.xz;
  vec2 j=r-h*clamp(dot(r,h)/max(.0001,dot(h,h)),0.,1.);
  float press=(1.-smoothstep(0.,.84,length(j)))*weight;
  p.xz+=j*1.5*press;
  p.y-=press*.12;
  float dist=distance(cameraPosition,p);
  p.y-=.84*smoothstep(reach-6.,reach-1.5,dist);
  float sunPatch=.5+.5*sin(p.x*2.47+p.z*1.22+.66*sin(p.z*3.8)-clock*.56);
  vec3 c=leaf.rgb*(.848+.041*min(1.,weight)+.14*sunPatch)+vec3(.047,.032,.009)*max(0.,wave)*weight;
  c*=mix(vec3(1.),skyWash,.42);
  paint=mix(mix(c,c*vec3(.8,.89,.98),mood),vec3(.73,.78,.88),smoothstep(9.,47.,dist)*haze);
  gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
 }`,
 fragmentShader:`varying vec3 paint;
 void main(){gl_FragColor=vec4(paint,1.);}`})
 for(let cx=-2;cx<=3;cx++)for(let cz=-5;cz<=1;cz++){
   const s=blades
   const byMine=Math.abs(cx+.5)<1.6&&Math.abs(cz+.5)<1.6
   for(let j=0;j<(light?(byMine?485:211):(byMine?963:440));j++){
    const x=(cx+rnd())*6,z=(cz+rnd())*6,d=path(x,z),p=smooth(.47,1,d)
    if(p<rnd()||Math.hypot(x,z)<1.41)continue
    const y=elevation(x,z)
    const h=(.1+rnd()*.271)*p*(.92+.31*sin(x*2.1+z*1.3))
    const a=rnd()*tau
    const col=tint(pal?.[0]??0x3e9480,pal?.[1]??0xd4de40,sat(.43+.22*sin(x*1.6-z)+.15*sin(z*4)+rnd()*.34))
    for(let k=0;k<(light?2:3);k++){
      const n=a+k*2.87,w=.019+rnd()*.035,m=cos(n),q=sin(n),i=s.count
      const b=tint(0x164741,col,rnd()*.48)
      s.point(x+m*w,y-.031,z+q*w,b,7)
      s.point(x-m*w,y-.031,z-q*w,b,7)
      s.point(x+.048+q*.118,y+h*(1-k*.106),z-m*.095,k===0?tint(col,0xffec89,.36):col,7,0,0,h*3.5)
      s.ind.push(i,i+1,i+2)
    }
    const c=sin(x*2+z)*cos(z*4.45-x*.76)
    if(c>.18&&rnd()<(light?.09:.172))flower(flowers,x,y,z,h+.123,pal?.[3]??(c>.72?0xffe748:c>.44?0xfff8fd:0xc3a3ff),.7+rnd()*.63)
   }
 }
 const s=flowers
 for(let j=0;j<340;j++){
   let a=R()*tau,r=1.36+3.86*R()
   let x=sin(a)*r,z=cos(a)*r
   if(path(x,z)<.8||Math.hypot(x+.99,z+.32)<.88)continue
   flower(s,x,elevation(x,z),z,.18+.34*R(),[0xfff5da,0xffedff,0xc4a2ff,0xffcc36][j%4],.8+R()*.82)
 }
 const bladesInView=tiles(blades.put(root,mat),2.4,.82)
 const bloomsInView=tiles(flowers.put(root,mat),2.4,.82)
 return (frustum,eye,reach)=>{
  mat.uniforms.reach.value=reach
  bladesInView(frustum,eye,reach);bloomsInView(frustum,eye,reach)
 }
}
export function stones(s,x,y,z,r,h,mode=0){
 const c=mode===2?0xebd1a0:mode===1?0x878796:0x868389
 const sides=6
 let rings=Array.from({length:sides},()=>.83+R()*.33)
 s.grid(sides,3,(u,v,i,j)=>{
   const a=u*tau,w=rings[i]*[1,1.03,.72,.01][j],f=sin(a)
   s.point(x+f*r*w,y+h*[-.26,.34,.83+.144*f,1][j],z+.89*cos(a)*r*w,mode===2?tint(c,0xa07d5e,(1-v)*.66):j<2?tint(c,0x313457,1-v):mode===1?tint(c,0xc2b5b8,u):tint(0x6c8541,0xb3be56,u))
 },true)
}
function trees(root,B,data,cull){
 const bushes=new Skin(),rocks=new Skin(),R=seeded(9725),occluders=[]
 for(let i=0;i<710;i++){
   const x=R()*31-7,z=R()*41-30,d=path(x,z)
   if(d<.82)stones(rocks,x,elevation(x,z)-.008,z,R()*.079+.026,.014+R()*.027,2)
 }
 for(let i=0;i<21;i++){
   let x=R()*40-10,z=R()*48-32
   if(x>-6&&x<24&&z>-29&&z<11)continue
   stones(rocks,x,elevation(x,z)-.72,z,R()*1.71+1.4,.84+R()*1.08)
 }
 for(const item of data.o){
    const x=X(item.x),z=Z(item.y),r=item.r/unit,y=elevation(x,z)
    stones(rocks,x,y,z,r*.85,r*1.17)
    for(let i=0;i<8;i++){
     const u=i*tau/8
     stones(rocks,x+sin(u)*.79*r,y,z+cos(u)*.8*r,r*(.22+.17*R()),r*(.27+.42*R()),i%2)
    }
    if(item.x===235||item.y===810||item.x===450||item.y===565||item.x===75)continue
    const canopy=new Skin();trunk(canopy,x,y,z,r)
    occluders.push({mesh:canopy.put(root,B.paint),x,z,r:1.96*r})
 }
 for(let j=0;j<26;j++){
   const a=R()*tau,r=18.8+R()*5.9,x=9+sin(a)*r,z=-9+cos(a)*r
   if((x>-6&&x<12&&z<-17)||(x>-7&&x<24&&z>-30&&z<12)||x<-.92&&z<3.53&&z>-22)continue
   trunk(bushes,x,elevation(x,z),z,.52+.96*R())
 }
 cull.push(tiles(rocks.put(root,B.paint),3.6),tiles(bushes.put(root,B.paint),6))
 return occluders
}
function trunk(s,x,y,z,r){
 s.stroke([[x,y-.3,z,.363*r],[x+.09*r,y+1.2*r,z,.19*r],[x-.18*r,y+2.54*r,z,.146*r],[x-.24*r,y+3.3*r,z,.015]],0x5a4346,0,[0,0,1],7,2)
 for(let i=0;i<9;i++){
  const a=i*2.4,t=R()*1.064,b=r*(.71+.48*R()),c=tint(0x176260,0x93b540,R())
  s.oval(x+sin(a)*t*r,y+r*(3.96-t*1.218),z+cos(a)*t*r,b,b*.77,b,(v)=>tint(0x0c4854,c,v),9,8,6)
 }
}
export function gem(parent,B,r=1){
 const a=new Skin()
 a.cube(0,0,0,r,r,r,(i,s,u,v)=>[0xafabd5,0xeee2f4,0x9ed4ec,0xffcbe7,0x91b6ff,0xbedaed][(i+u+2*v+(s+1))%6],5)
 for(let i=0;i<3;i++)for(let d of [-1,1])for(let q of [-1,1]){
   let v=[],w=[];v[i]=-r;w[i]=r;v[(i+1)%3]=w[(i+1)%3]=d*r;v[(i+2)%3]=w[(i+2)%3]=q*r
   a.line([v,w],.014*r,0xfff6da,2,5,i===2?[0,1,0]:[0,0,1],1)
 }
 return a.put(parent,B.paint)
}
export function tower(parent,B,x,z,scale=1){
 const S=new Skin(),g=joint(parent,x,elevation(x,z),z)
 g.scale.setScalar(scale)
 const stone=0xc28b63,porcelain=0xffe6bd,copper=0xb55032
 const band=(y,r,h,color,k=1)=>S.profile([[y-h,r-.036,r-.036],[y-h*.63,r,r],[y+h*.54,r,r],[y+h,r-.036,r-.036]],color,k,42,1)
 S.profile([[-.56,1.3,1.3],[.218,1.32,1.32],[.361,1.173,1.173],[1.97,1.14,1.14],[2.11,1.247,1.247]],v=>tint(stone,porcelain,smooth(.12,.56,v)),0,48,2)
 band(.32,1.31,.065,navy,0);band(.43,1.22,.023,brass)
 band(1.77,1.24,.083,navy,0);band(1.85,1.32,.039,gold)
 band(2.137,1.26,.068,navy,0);band(2.197,1.27,.028,brass)
 // Radial arches cut into a warm stucco drum, ringed by a viewing gallery.
 for(let i=0;i<12;i++){
  const a=tau*i/12,d=cos(a),f=sin(a)
  const at=(r,y,t=0)=>[d*r-f*t,y,f*r+d*t]
  const panel=(r,y,w,h,color,mode=0)=>S.cube(...at(r,y),w,h,.032,color,mode,PI/2-a)
  const door=i===3
  panel(1.151,door?.81:1.028,door?.285:.165,door?.675:.314,navy)
  S.oval(...at(1.151,1.34),door?.283:.17,door?.254:.18,door?.283:.17,navy,0,12,7)
  panel(1.171,door?.804:1.032,door?.226:.113,door?.624:.289,door?0x68382c:0xffc164,door?0:2)
  if(!door){
   panel(1.204,1.036,.014,.304,brass)
   panel(1.205,1.156,.139,.018,navy)
   panel(1.196,.708,.211,.044,stone)
  }else{
   panel(1.224,.768,.012,.578,gold,1)
   S.cube(...at(1.237,1.16),.071,.071,.029,0xffeca6,2,PI/2-a,0,PI*.25)
   for(let j=0;j<3;j++)S.cube(0,.24-j*.092,1.294+j*.133,.47+.087*j,.066,.137,j===2?stone:porcelain)
  }
  S.line([at(1.13,.495,.309),at(1.11,1.72,.301)],.044,stone,0,6)
  S.line([at(1.29,1.85),at(1.29,2.084)],.022,navy)
  S.oval(...at(1.29,2.091),.04,.043,.04,gold,1,8,5)
  const arc=Array.from({length:7},(_,j)=>at(1.22*cos(j*PI/12),2.18+1.069*sin(j*PI/12)))
  S.line(arc,.024,brass,1,6,[0,1,0])
 }
 band(2.062,1.32,.018,brass)
 S.oval(0,2.162,0,1.217,1.083,1.217,(v,a)=>tint(copper,0xe8924a,.34+.2*cos(a*12)+.12*sin(v*22)),1,46,24)
 S.oval(0,3.24,0,.34,.175,.34,navy)
 S.stroke([[0,3.31,0,.076],[0,3.94,0,.018]],gold,1)
 S.oval(0,3.92,0,.089,.089,.089,gold,1)
 // Brass telescope with a sliding inner barrel and dark blue objective.
 const barrel=(a,b,r,c)=>S.stroke([[a,2.512+a*.508,0,r],[b,2.512+b*.508,0,r]],c,1,[0,0,1],20)
 barrel(.6,1.39,.239,navy);barrel(1.27,2.442,.196,brass)
 for(const t of [1.12,1.33,1.96,2.32])barrel(t,t+.075,.268,gold)
 barrel(2.375,2.53,.279,navy);barrel(2.51,2.57,.296,gold)
 S.oval(2.567,3.816,0,.084,.253,.255,0x345473,4,20,12,.47)
 S.put(g,B.paint)
 return g
}
const brass=0xd7943a
export function world(root,B,data,light,zone,rg=0){
 const road=zone?zone.route(rg):path,pal=zone?.palette[rg],points=RESEARCH_REGIONS[rg].points
 const px=i=>X(points[i].x),pz=i=>Z(points[i].y)
 const ground=floorPaint(root,B,light,road,pal),plants=plots(root,B,light,road,pal)
 const clip=new T.Frustum(),matrix=new T.Matrix4()
 const terrainBatches=[]
 let range=light?19:29
 function prune(camera,pressure,dt){
  const target=(light?19:29)-pressure*(light?2.2:5.5)
  range+=max(-dt*6,min(dt*6,target-range))
  clip.setFromProjectionMatrix(matrix.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse))
  ground(clip,camera.position,range)
  for(const clipTile of terrainBatches)clipTile(clip,camera.position,range)
  plants(clip,camera.position,range)
 }
 if(!rg){
 const peak=tower(root,B,-20.6,-10.6,1.046)
 peak.position.y=2.06
 const ridge=new Skin()
 ridge.oval(-20.6,-3.12,-10.6,9.7,5.39,8.1,0x489b4c,9,26,18)
 for(let i=0;i<31;i++){
   let a=R()*tau,b=1.5+R()*1.5
   ridge.oval(-20.6+cos(a)*6,-.39+b*.16,-10.6+sin(a)*4,b*1.46,b*.59,b*1.75,0x719749,9,10,7)
 }
 ridge.put(root,B.paint)
 }
 const archive=zone?zone.spire(B,joint(root,px(2),elevation(px(2),pz(2))+(rg===4?1.62:0),pz(2)),rg):tower(root,B,X(155),Z(265),.71)
 const lab=tower(root,B,X(360),Z(910),1.04)
 const objects=[]
 function feature(x,z,r,h,slot){
  const g=joint(root,x,elevation(x,z),z);objects.push({g,r,h,slot});return g
 }
 const mine=feature(px(0),pz(0),1.28,1.31,points[0].id),S=new Skin()
 const area=zone?.district(root,B,data,light,rg,mine,archive)
 const occluders=area?.occluders||trees(root,B,data,terrainBatches)
 let crystal
 if(!rg){
 contact(mine,0,.025,0,1.371,1.257,.5)
 stones(S,0,0,0,.82,.38)
 crystal=gem(mine,B,.339)
 crystal.position.set(0,.756,0);crystal.rotation.set(.186,.641,-.157)
 for(let i=0;i<14;i++){
   const a=i*2.4,r=.48+.6*R(),x=sin(a)*r,z=cos(a)*r
   stones(S,x,0,z,.29*R()+.126,.1+.288*R(),1)
   if(i<8){
    let k=.128+.081*R()
    S.cube(x,.28,z,k,k,k,0xb5b9f2,5,R(),R()*.623,R()*.637)
   }
 }
 S.put(mine,B.paint)
 }
 const g=feature(px(1),pz(1),.89,1.98,points[1].id),A=new Skin()
 A.cube(0,.51,0,.744,.513,.443,navy)
 A.cube(0,.68,0,.664,.276,.466,gold,1)
 for(let d of [-1,1]){
   A.stroke([[d*.48,.946,0,.112],[d*.48,1.638,0,.112]],gold,1)
   A.oval(d*.48,1.638,0,.162,.162,.162,0xb3fffa,2)
 }
 for(let i=0;i<3;i++){
  const tx=(i-1)*.38
  A.hoop(tx,.716,.49,.141,.141,.021,gold,1,21,7)
  A.oval(tx,.716,.482,.126,.126,.022,0x13344e,4,14,9)
  A.line([[tx,.673,.509],[tx+(i-1)*.061,.801,.51]],.011,0x9afffc,2)
  A.cube(tx,.296,.448,.093,.046,.024,0x5ddcc9,2)
 }
 for(const d of [-1,1]){
  A.stroke([[d*.478,1.649,0,.018],[d*.339,1.929,0,.022],[d*.178,1.979,0,.018],[0,1.988,0,.016]],gold,1)
  for(let i=0;i<3;i++)A.oval(d*.48,1.2+i*.11,0,.156,.034,.156,0x4a647b,1)
 }
 A.put(g,B.paint)
 const flash=joint(g),pulse=new Skin()
 pulse.stroke([[-.48,1.634,0,.017],[-.217,1.554,0,.032],[.029,1.762,0,.017],[.28,1.546,0,.029],[.48,1.626,0,.017]],0x8bfff7,2)
 pulse.put(flash,B.paint)
 const gate=joint(root,X(360),0,Z(430)),post=new Skin()
 for(let d of [-1,1]){
  const y=elevation(X(360)+2.12*d,Z(430))
  post.cube(2.12*d,y+1.225,0,.338,1.405,.356,navy)
  for(const k of [.32,1.98,2.611])post.cube(d*2.12,y+k,0,.402,.091,.414,gold,1)
  post.cube(2.12*d,y+3.07,0,.228,.228,.228,0x93ffff,5,.301,.41,.68)
  for(let j=0;j<12;j++){
   let u=(2.87+j*1.087)*d,b=elevation(u+X(360),Z(430))
   post.cube(u,b+.117,0,.554,.282,.252,0x8d836c)
   post.oval(u,b+.391,0,.955,.13+.32*R(),.536,0x83aa39,9,10,6)
  }
 }
 post.put(gate,B.paint)
 let door=joint(gate,0,elevation(X(360),Z(430)),0),bars=new Skin()
 const lamps=[]
 for(let i=0;i<12;i++){
   const u=(i-5.5)*.302
   bars.cube(u,.881,0,.054,1.023,.068,0x70e6d9,2)
   const lamp=joint(gate,u,door.position.y+2.388,0),f=new Skin()
   f.cube(0,0,0,.094,.094,.094,0xffe288,2,.35,.071,.781)
   f.put(lamp,B.paint);lamps.push(lamp)
 }
 bars.put(door,B.paint)
 const beam=new Skin()
 beam.stroke([[-2.1,2.416,0,.038],[0,2.39,0,.027],[2.1,2.416,0,.038]],0x83ffee,2)
 const link=beam.put(gate,B.paint);link.position.y=door.position.y
 const waymarks=[]
 if(!rg)for(const [px,py] of [[186,668],[236,633],[284,616],[338,568],[372,506],[375,464]]){
  const x=X(px),z=Z(py),a=new Skin(),mark=joint(root,x,elevation(x,z),z)
  a.cube(0,.189,0,.093,.113,.093,0xbaffe2,5,.46,.45,.782)
  a.cube(.134,.076,0,.048,.077,.05,0xc7edff,5,.16,.14,.29)
  a.put(mark,B.paint);waymarks.push(mark)
 }
 // Follow the terrain mesh so the water is visible at both shallow edges.
 for(const item of data.pd){
   const x=X(item.x),z=Z(item.y),pond=new Skin()
   pond.grid(38,11,(u,v)=>{
     const px=x+sin(u*tau)*item.rx*v/unit,pz=z+cos(u*tau)*item.ry*v/unit
     pond.point(px,elevation(px,pz)+.037,pz,tint(0x1e92ae,0x8bf1df,v),10,u,v)
   },true)
   pond.put(root,B.paint)
 }
 let opened=null,progress=0
 function update({time,dt,calm,found,stage}){
   const open=gateOpen(),rule=REGG[rg],sum=rule.t==='z'?zsum()*12/rule.v:open?12:0
   area?.advance(time,stage,found,calm)
   flash.visible=!!researchState().found[points[1].id];flash.rotation.x=calm?0:.029*sin(5*time)
   if(opened===null)progress=open?1:0
   opened=open
   progress=calm?+open:Math.min(1,Math.max(0,progress+(open?1:-1)*dt*1.78))
   door.visible=progress<.999
   door.scale.y=1-.996*progress
   link.visible=open
   for(let i=0;i<lamps.length;i++){
     const n=lamps[i];n.visible=i<sum;n.rotation.y=calm?.39:time*.759+i*.18
   }
   waymarks.forEach((node,i)=>{node.visible=!!found;node.rotation.y=calm?0:time*.735+i})
 }
 return {prune,area,road,gate,door,mine,crystal,lab,archive,objects,occluders,update}
}
