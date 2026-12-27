import {human} from './humans.js?v=540'
// The overlook is staged independently from the playable map. No discovery,
// encounter or party state is touched when opening the illustrated cover.
import {T,V,PI,tau,joint,Skin,seeded,contact,plane,detail,brushes,sat,smooth,tint,sin,cos,abs,max,min,mix,ease,release,releaseInk} from './sculpt.js?v=540'
import {sky,glint} from './clearing.js?v=540'
import {mio} from './mio.js?v=540'
import {nemu} from './nemu.js?v=540'
import {animal,scaleFor} from './creatures.js?v=540'
import {stones,tower,flower,groundFS} from './meadow.js?v=540'
const rise=(x,z)=>Math.exp(-x*x-z*z)
function summit(x,z){
 const height=2.47*rise((x-3.95)/3.91,(z+7.42)/3.73)+2.93*rise((x+5.47)/3.53,(z+8.42)/4.51)
 const noise=.132*sin(x*3.9+z*1.3)*cos(z*3.07)+.24*sin(z*2.37+x*1.11)
 return smooth(2.35,4.83,Math.hypot(x,z))*(height+noise*.46-.196)
}
export function glade(root,B,low){
 const close=new Skin(),ground=new Skin(),R=seeded(521495),rocks=new Skin(),s=new Skin()
 const road=(x,z)=>abs(x-3.34-.721*sin(z*2.27)-.062*z)
 ground.grid(low?83:141,low?72:124,(u,v)=>{
   const x=-12+24*u,z=6-21*v,y=summit(x,z)
   const f=.51+.215*cos(1.464*x-z)+.204*sin(2.41*z-.61*x)+.14*sin(2*x+3*z)
   let c=tint(0x145754,0x9bbc3d,sat(f))
   c=tint(c,0xffd48e,(1-smooth(.149,.323,road(x,z)))*smooth(0,-3,z))
   ground.point(x,y-.008,z,c)
 })
 const mat=B.paint.clone();mat.uniforms=B.paint.uniforms;mat.fragmentShader=groundFS
 ground.put(root,mat)
 const watch=tower(root,B,-6.326,-8.16,.347);watch.position.y=summit(-6.326,-8.16)+.389
 for(let j=0;j<(low?3450:8010);j++){
  const x=R()*14-7,z=R()*14-10,y=summit(x,z)
  if(z<-.13&&road(x,z)<.25)continue
  const near=z>-1.4&&abs(x)<3.5,space=Math.hypot(x,z)
  if((near&&space<.927)||(!near&&z>2.78))continue
  const h=near?R()*.138+.059:.148+R()*.186
  let q=R(),l=sin(x*4+z*2.1)+sin(x*1.35-z*3.423)
  if(q<(near?.317:.152)&&l>-.98&&!(x>-.2&&x<1.86&&z<1.03&&z>-.48)){
    const color=l>1.09?0xffca32:l>.443?0xcaabff:q>.065?0xfff9e6:0xff94ae
    flower(s,x,y,z,h*1.34,color,near?.597+R()*.832:.521+R()*.37)
  }
  const green=tint(0x179881,0xf4e345,sat(.34+.137*l+R()*.468))
  for(let i=0;i<3;i++){
    const u=R()*tau,w=.022+R()*.021,m=cos(u),n=sin(u),index=s.count
    s.point(x+m*w,y-.01,z+n*w,0x256243,7)
    s.point(x-m*w,y-.01,z-n*w,0x237157,7)
    s.point(x+.082*n,y+h,z-.118*m,green,7,0,0,h*3.5)
    s.ind.push(index,index+1,index+2)
  }
 }
 for(let j=0;j<112;j++){
  const x=R()*12-6,z=-2-R()*9,y=summit(x,z)
  if(road(x,z)<.23||Math.hypot(x-3,z+7)<1.971)continue
  const r=.087+.384*R()
  stones(rocks,x,y-.06,z,r,.68*r)
  if(j%3===0)rocks.cube(x,y+.8*r,z,.27*r,.616*r,.297*r,0xfbe7fc,5,R(),.46*R(),.432*R())
 }
 // Framing crystals sit at different depths, in front of the cast.
 for(const [x,z,r] of [[-2.88,.4,.39],[-.846,1.64,.178],[.134,1.673,.228],[2.523,.443,.34],[2.209,1.285,.213],[-2.478,-.702,.267],[2.733,-1.22,.496]]){
  const y=summit(x,z)
  stones(close,x,y,z,r*1.644,r*.684,1)
  for(let j=-1;j<=1;j++){
    const w=(.403+.224*R())*r*(1-.29*abs(j))
    close.cube(x+.875*r*j,y+w*1.52,z+R()*.206,w,w*1.133,w,0xfff8f5,5,.416+R()*.36,R()*.41,-j*.36+.191)
  }
 }
 // Small drifts of buttercups and lilac flowers along the near bank.
 for(let j=0;j<39;j++){
  const x=R()*6-3,z=1.62+R()*.88
  const colour=[0xffcb45,0xc495f3,0xfff6de,0xff987c][j%4]
  for(let i=0;i<4;i++)flower(close,x+.24*R(),0,z+.16*R(),.094+R()*.15,colour,.54+R()*.65)
 }
 // Soft shrubs break up the skyline without filling the valley.
 for(let i=0;i<38;i++){
  const d=i%2?1:-1,x=d*(1.7+R()*5.4),z=-6.7-4.7*R()
  if((d>0&&z>-8.4)||(d<0&&z>-8&&x< -3))continue
  const y=summit(x,z),r=.18+R()*.37
  for(let j=0;j<3;j++)rocks.oval(x+.23*j,y+.074,z+.22*sin(j*4),r,r*(.69+.16*j),r,0x397660,9,10,6)
 }
 s.put(root,B.paint);rocks.put(root,B.paint)
 const perch=joint(root,0,0,0),slab=new Skin()
 // Taper the grassy bank into the surrounding meadow. The centre supports
 // all four paws, with the small flowers kept below the silhouette.
 const bank=(r,a)=>.414*(1-smooth(.47,1.13+.074*sin(4*a),r))-.009
 slab.grid(39,9,(u,v)=>{
  const r=1.21*(1-v)+.001,a=u*tau
  slab.point(sin(a)*r,bank(r,a),cos(a)*r*.88,tint(0x2a7056,0xc1ce55,.49+.28*sin(3*a+v*7)+v*.2),7)
 },true)
 for(let j=0;j<178;j++){
  const a=R()*tau,r=.52+.61*R(),x=sin(a)*r,z=cos(a)*r*.88,y=bank(r,a)
  if(j%5===0)flower(slab,x,y,z,.05+.098*R(),[0xffefb0,0xffca52,0xfff4ef,0xe1b3ff][j%4],.46+.4*R())
  const q=slab.count
  slab.point(x-.025,y-.032,z,0x297256,7)
  slab.point(x+.025,y-.032,z,0x568639,7)
  slab.point(x+.067,y+.062+.071*R(),z+.035,0xe2dc67,7,0,0,.39)
  slab.ind.push(q,q+1,q+2)
 }
 slab.put(perch,B.paint)
 return {perch,front:close.put(root,B.paint),watch}
}
export function portrait(canvas,gl,img,low){
 const renderer=new T.WebGLRenderer({canvas,context:gl,antialias:!low,alpha:false})
 const scene=new T.Scene(),cam=new T.PerspectiveCamera(33,1,.056,68),B=brushes(),u=B.u,atmos=sky(scene,B,img)
 detail(low?.49:.78)
 B.faceSize=low?384:640
 const stage=joint(scene),land=glade(scene,B,low),team=joint(stage),solo=joint(stage)
 // A direct link to a species does not need the five cover rigs.
 let m,n,h,l,g
 function prepareCover(){
  if(m)return
  detail(low?.49:.78)
  m=human(0,mio(B),B.u,B);n=nemu(B);h=animal(B,'H');l=animal(B,'Li');g=animal(B,'Na',true)
  team.add(m.root,n.root,h.root,l.root,g.root)
 }
 const twinkle=glint(team,0,0,0,.68)
 u.foot.value.set(-800,0,100);u.trail.value.copy(u.foot.value)
 const ring=joint(solo),circle=new Skin()
 for(const r of [1.184,1.238])circle.hoop(0,0,0,r,r,.008,0xf4df85,2,86,5)
 for(let i=0;i<24;i++){
  let a=i*tau/24,v=i%6===0?.058:.018
  circle.cube(sin(a)*1.21,cos(a)*1.21,0,v,v,.013,0xfff0a9,2,0,0,.785-a)
 }
 circle.put(ring,B.paint);ring.rotation.x=PI*.5;ring.position.y=.027
 // Fit both the curled-up and the outstretched silhouettes on the plate.
 // Use the posed silhouette. Transformed bounding-box corners add empty space
 // above diagonal ears, tails and wing tips. Only the comparison view needs this.
 const box=new T.Box3(),view=new T.Matrix4(),matrix=new T.Matrix4()
 let fitKey='',zoom=1,cx=0,cy=0
 function fitPlate(subject,key,dt){
  view.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse)
  subject.updateMatrixWorld(true)
  box.makeEmpty()
  subject.traverseVisible(m=>{
   if(!m.isMesh||m.renderOrder===-1||(m.material.transparent&&!m.userData.membrane))return
   const points=m.geometry.attributes.position.array
   const e=matrix.multiplyMatrices(view,m.matrixWorld).elements
   const lo=box.min,hi=box.max
   for(let i=0;i<points.length;i+=3){
    const x=points[i],y=points[i+1],z=points[i+2]
    const w=1/(x*e[3]+y*e[7]+z*e[11]+e[15])
    const u=(x*e[0]+y*e[4]+z*e[8]+e[12])*w
    const v=(x*e[1]+y*e[5]+z*e[9]+e[13])*w
    lo.x=min(lo.x,u);hi.x=max(hi.x,u)
    lo.y=min(lo.y,v);hi.y=max(hi.y,v)
   }
   lo.z=hi.z=0
  })
  if(box.isEmpty())return
  const a=box.min,b=box.max
  const scale=min(2.6,1.76/max(.01,b.x-a.x),1.68/max(.01,b.y-a.y))
  const snap=fitKey!==key||dt===0
  fitKey=key
  zoom=snap?scale:min(scale,ease(zoom,scale,4,dt))
  const centre=(last,p,q,limit)=>{
   const mid=(p+q)*.5
   return snap?mid:min(p+limit/zoom,max(q-limit/zoom,ease(last,mid,8,dt)))
  }
  cx=centre(cx,a.x,b.x,.941);cy=centre(cy,a.y,b.y,.877)
  const e=cam.projectionMatrix.elements
  e[0]*=zoom;e[5]*=zoom;e[8]+=cx*zoom;e[9]+=cy*zoom
  cam.projectionMatrixInverse.copy(cam.projectionMatrix).invert()
 }
 let frozen=''
 let w=0,b=0,comparison=false,model=null,lastKey='',last=0,elapsed=0,prevMode='',speed=0,settle=0,clock=0
 function frame(t,state){
   const dt=last?min(.106,(t-last)*.001):.016;last=t
   const calm=!!state.calm,wind=calm?.173:.86
   if(!state.pause)elapsed+=dt
   const width=canvas.clientWidth,height=canvas.clientHeight
   if(width<1||height<1)return
   // Orbit and changes of subject, pose, size and motion preference
   // must still repaint a paused frame. No WebGL submissions at rest.
   const key=state.pause?[width,height,state.id,state.guard,state.angle,state.action,state.compare,calm].join('|'):''
   if(key&&key===frozen)return
   frozen=key
   if(w!==width||b!==height||comparison!==!!state.compare){
    comparison=!!state.compare
    w=width;b=height
    renderer.setDrawingBufferSize(w,b,min(max(devicePixelRatio||1,low?1:1.65),low?(comparison?1.72:1.23):2.3,Math.sqrt((low?475000:1540000)/(w*b))))
   }
   const W=w/b,k=smooth(1.42,.702,W),id=state.id
   land.watch.visible=!id
   land.watch.position.x=-5.935+2.07*k
   land.watch.position.y=summit(land.watch.position.x,-8.16)+.106
   land.watch.scale.setScalar(.39+.086*k)
   if(prevMode!==state.action){prevMode=state.action;elapsed=0}
   const time=elapsed,o={time,calm,wind}
   u.clock.value=time;u.wind.value=wind
   cam.aspect=W
   team.visible=!id;land.perch.visible=land.front.visible=!id;solo.visible=!!id
   let distance=0,targetY=0,eyeY=0,slide=0
   if(!id){
    prepareCover()
    cam.fov=33
    distance=max(7.79,11.067/W-.969*k)
    const speed=calm?0:1
    const rhythm=(time+1.366)%8.9
    const offer=calm?1:.25+.75*smooth(.211,1.432,rhythm)*(1-smooth(6.636,8.118,rhythm))
    const notice=calm?.72:smooth(.231,1.496,rhythm)*(1-smooth(6.382,8,rhythm))
    const raise=calm?.7:smooth(2.287,3.876,rhythm)*(1-smooth(5.231,7.218,rhythm))
    slide=.181*speed*sin(time*.581)+state.angle*.53
    targetY=1.601+.101*k;eyeY=2.729+k*.38
    m.root.position.set(-2.12+.36*k,0,-.15-.55*k)
    m.root.rotation.y=.91-.106*k
    m.root.scale.setScalar(1.114-.073*k)
    m.animate({...o,stage:rhythm,lean:1,study:.552+.448*notice,notice:.691+.201*notice,joy:.681+.207*notice})
    n.root.position.set(-2.796+1.534*k,2.291+1.036*k+.039*wind*sin(time*3),-.51-.528*k)
    n.root.rotation.y=.676;n.root.scale.setScalar(.538+.111*k)
    n.animate({...o,notice:.706,joy:.844})
    h.root.position.set(-.024,.414,-.185-.056*k)
    h.root.rotation.y=.493+.11*notice
    h.root.scale.setScalar(.893-.022*k)
    h.animate({...o,notice:.541+.179*notice,joy:.77,look:.09+.452*raise,study:.48*raise})
    l.root.position.set(1.603-.338*k,0,.342+.516*k)
    l.root.rotation.y=-1.177+.033*offer
    l.root.scale.setScalar(.948-.064*k)
    l.animate({...o,notice:.114,joy:.61+.22*raise,offer,look:-.11+.119*offer})
    let x=3.19-1.337*k,z=-7.133
    g.root.position.set(x,summit(x,z)-.047,z);g.root.rotation.z=-.219-.089*k
    g.root.rotation.y=-1.31
    g.root.scale.setScalar(1.065-.059*k)
    g.animate({...o,wind:wind*(1.02+raise*.9),notice:.253*(1-raise),joy:raise*.416,look:.092})
    g.neck.rotation.x-=.313+.104*raise
    l.stone.getWorldPosition(twinkle.position)
    twinkle.position.z+=.226;twinkle.position.x+=.059;twinkle.position.y+=.118
    twinkle.material.uniforms.op.value=calm?.27:.21+.69*max(0,cos(3.33*time))**4
   }else{
    const key=id+String(state.guard)+String(comparison)
    if(key!==lastKey){
      if(model){solo.remove(model.root);release(model.root,B)}
      speed=state.action==='walk'?1:0;settle=state.action==='rest'?1:0;clock=0
      detail(comparison?(low?.72:.94):(low?.58:.81))
      lastKey=key;model=animal(B,id,state.guard);solo.add(model.root)
      model.shadows=[]
      model.root.traverse(m=>{if(m.material?.uniforms?.alpha)model.shadows.push(m)})
    }
    const a=state.action,gesture=a==='greet'?time%3.22:-1
    const jump=(id==='H'||id==='H2')&&gesture>=0?sat((gesture-.372)/.904):0
    const fresh=newShapes.has(id)
    if(!state.pause){
     speed=ease(speed,Number(a==='walk'),13,dt)
     settle=ease(settle,Number(a==='rest'),9,dt)
     clock+=dt
    }
    const run=speed,joy=a==='greet'?.635+.34*sin(time*4):0,rest=settle
    if(state.spin&&!state.pause)state.angle+=dt*.806
    const angle=state.angle
    model.root.rotation.y=angle
    const scale=scaleFor(id)*(state.guard?.906:1)
    model.root.scale.setScalar(scale)
    const phase=(clock*({Na:1.64,Fe:1.36,Cl:2.451,Li:2.27,K:1.53}[id]||specimenBook?.sheets.get(id)?.rate||1.992))%1
    model.animate({...o,plate:!!state.compare&&a==='idle',time:clock,phase:jump||phase,run:jump>0&&jump<1?smooth(0,.12,jump)*smooth(1,.86,jump):run,joy,rest,gesture,offer:state.compare&&id==='Li'&&a==='idle'?.646:joy,notice:joy*.32})
    // The static guide shows the leap at its apex. Keep ground contacts
    // untouched when running and return to the rig for gestures and rest.
    for(const m of model.shadows)m.visible=!state.compare
    model.root.rotation.x=0
    model.root.rotation.z=0
    if(state.compare&&a==='idle'&&!state.guard){
     const airborne=id==='H'||id==='H2O'||id==='O'||id==='Al'||id==='LiF'||id==='SO2'
     if(airborne){
      model.root.rotation.order='YXZ'
      model.root.rotation.x=id==='H'?.031:id==='H2O'?.058:.048
      model.root.rotation.z=id==='H'?-.042:id==='H2O'?-.197:id==='Al'?.21:id==='SO2'?-.153:id==='LiF'?.098:0
     }
    }
    cam.fov=32
    const broad=(fresh&&specimenBook.glides(id))||['O','Au','O2','Al','Pt','O3','H2SO4','Al2O3','CO2','LiF','C2H5OH','N2','Cl2','F2'].includes(id)
    const cat=id==='Na'||id==='NaCl'
    const wide=['Tm','Sc','Re','No','Rh','Ho','Kr','Mt','Ir','Np','Er','Li2S','Rn','Al2S3','Rg','ZnSO4','CuF2','Fl','Fr','AlCl3'].includes(id)
    const span=fresh?(wide?3.32:broad?2.839:['U','Lr','Ac','Ti','Sr','Po','Nb','MgCl2','CaCl2','CaF2','K2SO4','Na2O'].includes(id)?2.87:2.48):broad?3.918:id==='H2'?2.857:state.guard?3.917:cat?3.595:id==='Li'||id==='K'||id==='Cl'||id==='H2O'?3.342:2.921
    // Keep the camera fixed during a gesture. Long noses and tail plumes
    // need a different centre of rotation to keep the full pose in view.
    const rig=fresh?specimenBook.sheets.get(id).rig:''
    const forward=['elephant','anteater','tapir','hippo','toucan','crab','gecko','saurian','turtle','boar','scales','calf','bison','clam','wombat'].includes(rig)
    const long=['ferret','wolf','fox','lynx','mouse','coati','squirrel'].includes(rig)
    const tumble=['Na2S','Li2CO3','Cf','ZnS'].includes(id)
    const reach=forward?(rig==='tapir'?3.52:2.94):['Nh','Er'].includes(id)?3.55:long||tumble?max(span,2.947):['Ni','As','Sb','Cn'].includes(id)?2.72:span
    const room=tumble||['Rb','Th','Sr','K2SO4'].includes(id)?5.87:broad||wide?5.61:span>2.8?5.416:4.814
    distance=fresh?max(room,reach*2.035/W):max(state.guard?6.66:5.356,span*1.984/W)
    targetY=(['He','Pt','Ca','KCl','C2H5OH','H2SO4','Al2O3'].includes(id)?1.136:['Ne','S','Cu','Si','CuO','CuCl2','Zn','H2S','Cl2','N2'].includes(id)?.691:id==='K'?1.207:id==='Fe'?.679:id==='O2'||id==='H2'?.786:.968)+.141*run
    if(!fresh){
     // Frame the full stride and the high point of each greeting. These
     // envelopes stay fixed on rotation so the floor never pumps in and out.
     const tall=['Na','NaCl','K','CH4','Au'].includes(id)
     const airborne=['P','PH3','Au'].includes(id)
     const wideStep=['HF','Ne','H2O2','HCl','Fe','C2H4','Ag'].includes(id)
     const lowStride=['H','Cl','He','C','Ca','Fe2O3','C2H5OH','SiO2','CaO','KCl','CH3OH','Al2O3','ZnO','ZnCl2','H2O2','Pt','NaCl'].includes(id)
     targetY-=.086*run
     if(airborne)targetY+=id==='Au'?.149:.102
     else if(lowStride)targetY-=.117
     else if(id!=='CH4')targetY-=.046
     if(!state.guard){
      const height=id==='CH4'?6.84:id==='K'?6.45:tall?6.12:airborne?5.898:lowStride?5.662:5.493
      distance=max(height,span*(wideStep?2.266:2.053)/W)
     }
    }
    if(fresh)targetY=(broad?1.036:['Ti','Ac','CaCl2','CaF2','Th','MgCl2','Rh','Sr','Po','Tm','K2SO4','Nb'].includes(id)?1.061:['CuS','Ge','ZnCO3','FeCl3','B','V','Os','Br','Mc','K2S'].includes(id)?.693:.857)+.075*run-.042*rest
    if(fresh&&broad)targetY-=.087
    if(fresh&&id==='Rb')targetY+=.117
    // Leave clearance for splayed outer feathers and the curled tail during rolls.
    if(['B','V','FeCl3','Tc','Cd','In','W','Ts','Li2CO3','Li','K','Ce'].includes(id))distance*=id==='Li2CO3'?1.113:1.072
    if(['H2SO4','C2H5OH','H2CO3'].includes(id)){
     distance*=id==='H2CO3'?1.14:1.23
     targetY+=id==='H2CO3'?.117:-.072
    }
    if(['Al','LiF','SO2'].includes(id)){distance*=1.154;targetY+=.059}
    // A long lens keeps the close paw from dwarfing the far one on the plate.
    if(state.compare){
     distance*=1.65
     cam.fov=2*Math.atan(Math.tan(16*PI/180)/1.65)*180/PI
    }
    eyeY=targetY+distance*(state.compare?(id==='CuCl2'?.539:['Cu','CuO','Si','Zn','S','H2S'].includes(id)?.228:.048):fresh?.156:.212)
    model.root.position.x=sin(angle)*(fresh?(forward?rig==='tapir'?-.372:-.142:long?.274:id==='Nh'?.278:id==='Er'?.185:.047):!['H','O','Li','K','Na','NaCl','H2O','Cl','H2','O2','Fe','Au'].includes(id)?.149:state.guard&&id==="Na"?.499:cat?.47:id==='Cl'?.282:id==='Li'||id==='K'||id==='H2O'?.365:0)
   }
   cam.position.set(slide,eyeY,distance);cam.lookAt(0,targetY,0);cam.updateProjectionMatrix();cam.updateMatrixWorld()
   atmos.horizon.value=.5+(eyeY-targetY)/(distance*2*Math.tan(cam.fov*PI/360))
   atmos.aspect.value=W;atmos.yaw.value=slide*.2
   if(state.compare&&id){
    fitPlate(model.root,lastKey+'|'+width+'|'+height,state.pause?0:dt)
    renderer.setClearColor(0xf4ead9)
    renderer.render(model.root,cam)
   }else{
    fitKey=''
    renderer.render(scene,cam)
   }
 }
 return {frame,destroy(){release(scene);releaseInk(B);renderer.dispose()}}
}
