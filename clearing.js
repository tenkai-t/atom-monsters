import {human} from './humans.js?v=490'
// Rendering adapter. All gameplay, collisions, party and survey state remain in engine.js.
import {T,V,PI,detail,tau,mix,sat,ease,smooth,abs,sin,cos,atan2,max,min,angle,seeded,plane,contact,Skin,joint,brushes,release,releaseInk} from './sculpt.js?v=490'
import {world,X,Z,elevation,spot,path,unit} from './meadow.js?v=490'
import {animal,scaleFor,flying} from './creatures.js?v=490'
import {wildlife} from './wildlife.js?v=490'
import {mio} from './mio.js?v=490'
import {nemu} from './nemu.js?v=490'

export function sky(root,B,img){
 const tex=new T.Texture(img);tex.needsUpdate=true
 const u={...B.u,sky:{value:tex},skyWash:{value:V(1,1,1)},horizon:{value:.7},aspect:{value:1},yaw:{value:0}}
 const m=plane(root,2,2,u,`varying vec2 st;
 uniform vec3 skyWash;uniform sampler2D sky;uniform float horizon,aspect,yaw,mood;
 void main(){
  vec2 p=vec2(.496+(st.x-.5)*aspect*.574-yaw*.092,.26+1.27*(st.y-horizon));
  vec3 c=texture2D(sky,clamp(p,.001,.999)).rgb;
  gl_FragColor=vec4(mix(c*skyWash,vec3(.38,.49,.63),mood*.36),1.);
 }`,'varying vec2 st;void main(){st=uv;gl_Position=vec4(position.xy,.99999,1.);}',false)
 m.frustumCulled=false;m.renderOrder=90;m.material.depthWrite=false
 return u
}
export function fireflies(root,B,light){
 const s=new Skin(),rand=seeded(291)
 for(let i=0;i<(light?135:435);i++){
  const x=rand()*32-7,z=rand()*38-27,y=elevation(x,z)+rand()*2.67+.19,h=.012+rand()*.023
  s.grid(2,1,(u,v)=>s.point(x,y,z,0xfff593,0,u,v,h))
 }
 const m=s.put(root,new T.ShaderMaterial({uniforms:B.u,transparent:true,depthWrite:false,side:T.DoubleSide,
 vertexShader:`attribute vec2 fx;varying vec2 st;varying float amount; uniform float clock;void main(){
 float t=clock*.66+position.x*10.+position.z;
 vec4 p=modelViewMatrix*vec4(position,1.);
 amount=pow(max(0.,cos(t*2.8)),2.);
 p.y+=sin(t)*.211;p.x+=cos(t)*.333;p.xy+=(uv-.5)*fx.y*4.;
 st=uv;gl_Position=projectionMatrix*p;}`,
 fragmentShader:`varying vec2 st;varying float amount;void main(){
 float f=length(st-.5);gl_FragColor=vec4(1.,.964,.646,amount*(1.-smoothstep(.0,.46,f)));}`}))
 m.frustumCulled=false
 return m
}
export function glint(parent,x,y,z,width){
 const dot=plane(parent,width,width,{op:{value:1}},`varying vec2 st;uniform float op;void main(){
  vec2 p=abs(st*2.-1.);float a=length(p);
  float b=1.-smoothstep(.04,.18,sqrt(p.x*p.y)+.12*a);
  gl_FragColor=vec4(1.,.979,.787,op*(b+.623*exp(-a*a*8.))*(1.-smoothstep(.74,.99,a)));
 }`)
 dot.position.set(x,y,z);dot.renderOrder=3;return dot
}
function boxes(B,root){
 const S=new Skin(),C=new Skin()
 S.cube(0,.222,0,.378,.223,.23,0x8a382d)
 C.cube(0,.056,0,.395,.08,.249,0xa54433)
 for(let d of [-1,1]){
   S.cube(.312*d,.224,0,.04,.23,.255,gold,1)
   C.cube(.312*d,.083,0,.04,.081,.265,gold,1)
 }
 C.cube(0,.011,.249,.072,.072,.024,gold,1)
 const box=joint(root),lid=joint(box,0,.436,0)
 S.put(box,B.paint);C.put(lid,B.paint);return {box,lid}
}
const gold=0xffbc5e
export function create(canvas,gl,img,light,zone=null,rg=0){
 const points=RESEARCH_REGIONS[rg].points,first=points[0],rule=REGG[rg]
 const sx=X(first.x),sz=Z(first.y),sy=elevation(sx,sz)
 const renderer=new T.WebGLRenderer({canvas,context:gl,antialias:!light,alpha:false,powerPreference:'high-performance'})
 renderer.setClearColor(0x98c3f9)
 detail(light?.521:.752)
 const scene=new T.Scene(),camera=new T.PerspectiveCamera(51,1,.043,105)
 const B=brushes(),u=B.u,atmos=sky(scene,B,img)
 B.faceSize=light?384:640
 let hero,leader
 zone?.atmosphere(atmos,rg)
 const guide=human(rg,zone?zone.guide(B,rg):mio(B),B.u),bot=nemu(B),wild=wildlife(scene,B,light)
 scene.add(guide.root,bot.root)
 detail(light?.51:.67)
 const land=world(scene,B,CT,light,zone,rg)
 const fire=fireflies(scene,B,light)
 const sparks=rg?[]:[[.187,1.128,.104,.893],[-.452,.771,.146,.592],[.651,.586,.281,.456],[-.42,.357,.446,.361]].map(p=>glint(scene,...p))
 const beam=new Skin()
 beam.hoop(0,0,0,.563,.563,.012,0x6bffec,2,56,5)
 const halo=beam.put(scene,B.paint);halo.rotation.x=1.39
 const list=[]
 const gateAction=document.createElement('button')
 gateAction.className='gateAction'
 gateAction.dataset.a='lab:gate'
 gateAction.hidden=true
 function gateDisplay(){
   const needed=rule.v,open=gateOpen(),team=party()
   if(rule.t==='has'){
    gateAction.innerHTML='<span class="gateEquation">'+M[rule.id][1]+'　'+BESTIARY[rule.id].name+'</span><b>'+(open?'開通！':'編成する　›')+'</b>'
    return
   }
   const chips=team.map(m=>'<span><small>'+M[m.id][1]+'</small>'+zof(m.id)+'</span>').join('<i>＋</i>')
   gateAction.innerHTML='<span class="gateEquation">'+chips+'<i>＝</i><strong>'+zsum()+'</strong></span><b>'+(open?'開通！':'あと '+(needed-zsum()))+'<small>編成を確認　›</small></b>'
 }
 const marks=document.createElement('div');marks.className='trailMarkers'
 const grade=new T.Quaternion(),surface=V(),up=V(0,1,0),towards=V(0,0,1)
 const guideLines=[],heroLines=[]
 for(const g of [guide.root,bot.root])g.traverse(m=>{if(m.material===B.fine||m.material===B.pen)guideLines.push(m)})
 const vec=V(),pt=V(),look=V(),facing=V(),dest=V(),aim=V(),last=V(),tip=V(),turnTo=V()
 // Use measured intervals rather than guessing the GPU from the device name.
 // Thin distant foliage and motes first. Never reduce the main character's
 // mesh, expression textures or the resolution of a research close-up.
 let pressure=light?1:0,slow=0,fast=0,ratio=0
 function sample(elapsed){
  if(!prev||elapsed<=0||elapsed>1200||active||inspect>.05)return
  // Accumulate the cost of stalls, not just their count. At 10 fps
  // waiting 24 frames would leave the first steps sluggish for 2.4 s.
  slow=elapsed>(pressure<2?38:44)?slow+min(3,(elapsed-27)/12):max(0,slow-1)
  fast=elapsed<(pressure>2?31:25)?fast+1:0
  if(slow>=6&&pressure<3){pressure++;slow=fast=0}
  if(fast>=90&&pressure){pressure--;fast=slow=0}
 }
 let lensX=0,lensZ=0,run=0,brake=0,phase=0,idle=0,heading=0,passed=false
 let frame=0,stageTime=0,prev=0,width=0,height=0,inspect=0,kneel=0,surveyTime=0,smile=0,active=false
 let yaw=0,baseYaw=.96,host=null,stamps=[],lost=false
 const orient=(x,z,found)=>found?0:rg?atan2(x-sx,z-sz)*.938:baseYaw*smooth(-6.,2.,z)*smooth(13.9,8.93,x)
 function reset(fv,id){
   if(id!==leader){
     if(hero){scene.remove(hero.root);release(hero.root,B)}
     detail(light?.516:.755)
     leader=id;hero=animal(B,id);scene.add(hero.root)
     heroLines.length=0
     hero.root.traverse(m=>{
      if(m.material===B.fine&&m.geometry.attributes.position.count<650)heroLines.push(m)
     })
   }
   wild.reset()
   const exact=host&&Math.hypot(last.x-X(G.px),last.z-Z(G.py))<.12
   prev=0;host=fv;fv.prepend(canvas);fv.append(marks,gateAction);gateDisplay()
   last.set(X(G.px),0,Z(G.py));lensX=last.x;lensZ=last.z
   if(!exact)yaw=orient(last.x,last.z,researchState().found[first.id])
   if(!exact){facing.set(0,0,0);turnTo.set(0,0,0);heading=atan2(sx-lensX,sz-lensZ);inspect=kneel=smile=0}
   idle=.51;u.trail.value.copy(last);phase=run=brake=0
   active=false;canvas.style.filter=''
   marks.replaceChildren();stamps=[]
   for(let i=0;i<G.chs.length;i++)if(!list[i])list[i]=boxes(B,scene)
   for(let i=0;i<list.length;i++)list[i].box.visible=i<G.chs.length
   const make=(k,content)=>{
    const node=document.createElement('div');node.className='trailPin '+k
    node.innerHTML=content;marks.append(node);stamps.push(node)
   }
   for(let e of E)make('wild','<b>'+BESTIARY[e.id].name+'</b>')
   for(let n of ['m','b'])make('guard','<b>★ '+BESTIARY[BOSS[rg][n==='m'?0:1]].name+'</b>')
   for(let n of rg?points.map(p=>p.n):['白い結晶','観測装置','資料庫'])make('landmark','<b>◇ '+n+'</b>')
   make('landmark','<b>研究所</b>')
   make('landmark','<b></b>')
 }
 function start(){active=true;surveyTime=0}
 function stop(){active=false}
 function label(i,x,z,h,visible,limit){
   const el=stamps[i]
   if(!el)return
   if(!visible){if(!el.hidden)el.hidden=true;return}
   vec.set(x,elevation(x,z)+h,z)
   const d=vec.distanceTo(camera.position)
   vec.project(camera)
   const ok=visible&&d<limit&&abs(vec.x)<1.09&&abs(vec.y)<1.1&&abs(vec.z)<1
   if(el.hidden===ok)el.hidden=!ok
   if(ok){
    const x=(vec.x*.5+.5)*width,y=(.5-vec.y*.5)*height
    el.style.transform='translate3d('+x.toFixed(1)+'px,'+y.toFixed(1)+'px,0) translate(-50%,-100%) scale('+min(1.095,max(.64,6.8/d)).toFixed(2)+')'
    el.style.zIndex=String(50-floorD(d))
   }
 }
 function floorD(x){return Math.floor(x)}
 function signs(){
  if(E.length+7!==stamps.length)return
  let i=E.length+2
  for(const p of regionResearch().points){
   const marker=p===first?land.mine:p===points[2]?land.archive:land.objects[1].g
   label(i++,X(p.x),Z(p.y),p===first?1.452:p===points[2]?3.56:2.248,marker.visible&&Math.hypot(G.px-p.x,G.py-p.y)>76,16.6)
  }
  label(i++,X(360),Z(890),3.876,land.lab.visible&&G.py>847,17)
  label(i,X(360),Z(430),3.13,land.gate.visible&&gateAction.hidden,15.9)
  const text=(gateOpen()?'開通　':'ゲート　')+(rule.t==='has'?M[rule.id][1]:zsum()+' / '+rule.v)
  if(stamps[i].firstChild.textContent!==text)stamps[i].firstChild.textContent=text
 }
 function frameAt(t,audio){
  if(lost||!canvas.isConnected||!host)return
  const w=host.clientWidth,h=host.clientHeight;if(w<2||h<2)return
  const calm=music.reduce,found=!!researchState().found[first.id]
  sample(t-prev)
  const reduce=pressure>=2&&!active&&inspect<.05
  // Cap the offscreen pixels on sustained slow frames. Restore the
  // full budget immediately when the camera moves in for a close-up.
  const budget=reduce?(pressure===3?(light?168000:348000):light?190000:452000):(light?382000:1160000)
  const pixelRatio=min(window.devicePixelRatio||1,light?1.16:2,Math.sqrt(budget/(w*h)))
  if(w!==width||h!==height||ratio!==pixelRatio){
    width=w;height=h;camera.aspect=w/h
    renderer.setDrawingBufferSize(w,h,ratio=pixelRatio);camera.updateProjectionMatrix()
  }
  const dt=prev?min(.105,(t-prev)/1000):.017
  prev=t
  if(dt<0)return
  stageTime+=dt;frame++
  const time=stageTime,wind=calm?.15:G.wx==='wind'?1.64:.81
  u.clock.value=time;u.wind.value=wind;u.mood.value=G.wx==='rain'?.69:0
  if(active)surveyTime+=dt
  const st=surveyTime

  inspect=active?(calm?1:smooth(.0,.874,st)):ease(inspect,0,calm?100:5.6,dt)
  kneel=active?(calm?1:smooth(.231,1.47,st)):ease(kneel,0,4.63,dt)
  smile=active?(calm?1:smooth(1.54,2.21,st)):ease(smile,0,4.6,dt)
  if(active&&st-dt<1.84&&st>=1.84)audio('bell')
  gateAction.hidden=!!active||G.py<409||Math.hypot(G.px-360,G.py-430)>143
  if(!gateAction.hidden)gateAction.style.bottom=(22+($('fabDock10')?.offsetHeight||0))+'px'
  const x=X(G.px),z=Z(G.py),d=Math.hypot(x-sx,z-sz),dx=x-last.x,dz=z-last.z,travel=Math.hypot(dx,dz)
  last.set(x,0,z)
  const stride=(G.fast?2.93:2.06)*(leader==='K'?1.18:leader==='Fe'?1.21:1)
  const moving=travel>.00005&&travel<1.48&&!active
  if(moving){
   idle=0;const before=phase
   phase=(phase+travel/stride)%1
   if(!flying(leader)&&(before<.748&&phase>=.748||phase<before&&before<.748)){
    const wet=CT.pd.some(p=>((G.px-p.x)/p.rx)**2+((G.py-p.y)/p.ry)**2<1)
    audio(wet?'water':land.road(x,z)>.62?'grass':'step')
   }
   turnTo.set(dx,0,dz).normalize()
  }else idle+=dt
  const hop=leader==='H'||leader==='H2'
  if(hop){
    // Finish the current leap when the finger lifts. Visual settling
    // never integrates additional travel into the player's coordinates.
    if(!moving&&run>.015&&phase>.147&&phase<.81)phase=min(.81,phase+dt*3.86)
    const settle=!moving&&phase>=.72&&phase<=.995
    brake=ease(brake,settle&&!calm?run:0,settle?24:11,dt)
    run=ease(run,moving?1:0,moving?17:phase>.147&&phase<.74?6.6:18,dt)
    if(!moving&&run<.012){phase=0;run=0}
  }else{
    // Complete the airborne fraction without cycling through another step.
    if(!moving&&run>.025)phase=(phase+min(.124,dt*1.83)*run)%1
    run=ease(run,moving?1:0,moving?17:14,dt)
    if(!moving&&run<.012){run=0;phase=0}
  }
  let desired=idle<.22?atan2(turnTo.x,turnTo.z):d<3.36?atan2(sx-x,sz-z):idle>1.53?yaw-.42:heading
  if(active)desired=leader==='H2'?-.564:atan2(-1,.79)
  const delta=angle(heading,desired)
  heading+=delta*(1-Math.exp(-dt*(idle<.22?13.6:5.8)))
  const faceTime=active||inspect>.07
  if(!faceTime&&idle>.12&&!calm){
    // Keep the specimen beside the ears while the party stops to inspect it.
    const near=smooth(4.46,2.86,d)*smooth(0,1.42,x)
    const base=orient(x,z,found)
    const target=mix(base,found?.34:.391,near)
    yaw+=angle(yaw,target)*(1-Math.exp(-dt*(near?3.42:1.22)))
  }

  const a=sin(yaw),b=cos(yaw)
  // Travel follows the original planar coordinates. For the close-up the
  // party arranges itself around the specimen without changing the save.
  pt.copy(spot(x,z))
  const safe=active?smooth(.01,.77,st):inspect
  const blend=calm?inspect:safe
  if(d<1.226)pt.addScaledVector(surface.set(x-sx||.001,0,z-sz).normalize(),1.226-d)
  pt.lerp(dest.set(sx+(rg?leader==='H2'?1.336:1.44:leader==='H'?1.116:1.297),sy,sz+(leader==='H2'?.422:.033)),blend)
  if(active&&!calm&&blend<1)pt.y+=.135*sin(blend*PI)
  hero.root.position.copy(pt);hero.root.rotation.y=heading
  const lean=smooth(4.25,1.5,d)
  const hscale=(.826+.102*inspect)*.967*scaleFor(leader)*(1-(leader==='H'?0:leader==='Au'||leader==='O2'?.238:leader==='H2'?.137:.083)*inspect)
  hero.root.scale.setScalar(hscale)
  hero.animate({time,phase,run,wind,calm,brake,strideLength:stride/hscale,study:rg?0:smile,back:smooth(.04,-.92,cos(heading-yaw)),offer:smile,turn:max(-1,min(1,delta))*.36,notice:lean*(1-smile*.7),look:active?-.16:min(.47,max(-.47,delta)),joy:max(smile,idle>1.68&&d>4?.69:0)})
  // Personal shadows are oriented along the grade at the point of contact.
  const normal=surface.set(elevation(pt.x-.21,pt.z)-elevation(pt.x+.21,pt.z),.42,elevation(pt.x,pt.z-.21)-elevation(pt.x,pt.z+.21)).normalize()
  if(!flying(leader)){
   hero.root.rotation.set(0,heading,0)
   hero.root.quaternion.premultiply(grade.setFromUnitVectors(up,normal))
  }else{
   const shadow=hero.root.children.find(v=>v.isMesh)
   if(shadow)shadow.quaternion.setFromUnitVectors(towards,normal.applyAxisAngle(up,-heading))
  }
  u.foot.value.copy(pt);u.trail.value.lerp(pt,1-Math.exp(-dt*7))
  guide.root.position.set(sx-(rg?1.322:1.24),sy,sz+(rg?.073:-.317))
  guide.root.rotation.y=rg?.863-.213*inspect:1.03-.16*inspect
  guide.root.visible=d<18&&(active||Math.hypot(x-sx+1.24,z-sz+.32)>.56)
  bot.root.visible=d<19
  if(guide.root.visible)guide.animate({time,stage:active?st:-1,wind,calm,lean:kneel,notice:active?smooth(.12,1.7,st):.24*lean,joy:smile})
  bot.root.position.set(sx-1.914+.048*sin(time*2)+(rg?1.629:.469)*kneel,sy+3.99+(rg&&[1,4,6,7].includes(rg)?.839:0)-.216*kneel+.031*wind*sin(time*2.14),sz+.201+.026*kneel)
  bot.root.scale.setScalar(1.045-.174*inspect)
  bot.root.rotation.y=.751-.091*smile
  if(bot.root.visible)bot.animate({time,notice:lean,calm,joy:smile})
  land.update({time,dt,calm,found,stage:active?st:-1})
  land.lab.visible=Math.hypot(x-X(360),z-Z(910))>3.6&&!(z<Z(910)&&Math.hypot(x-X(360),z-Z(910))<10.6)
  list.forEach(({box,lid},j)=>{
    const c=G.chs[j];if(!c)return
    box.position.copy(spot(X(c.x),Z(c.y)));box.visible=!(inspect>.08&&Math.hypot(box.position.x,box.position.z)<6);box.rotation.y=-.12;lid.rotation.x=c.open?-1.412:0
  })
  lensX=ease(lensX,x,calm?55:12,dt);lensZ=ease(lensZ,z,calm?55:12,dt)
  const W=width/height,k=max(0,.7-W)
  const arm=6.54+k*2.31,camY=3.36+k+(.125*run)
  facing.lerp(turnTo,1-Math.exp(-dt*6))
  const slide=.984*smooth(5.44,2.52,d)*smooth(.47,2.07,x)
  const ox=lensX+.4*run*facing.x-b*slide,oz=lensZ+.4*run*facing.z+a*slide
  const base=elevation(lensX,lensZ)
  dest.set(ox+a*arm,base+camY,oz+b*arm)
  aim.set(ox-.63*a,base+1.49,oz-.63*b)
  const toward=min(.106,st*.041)*(calm?0:1)
  dest.lerp(tip.set(sx+.19-.47*toward,sy+(rg?2.26:1.65)-toward,sz+.38+max(rg?6.827:5.01,(rg?5.07:4.83)/W)-toward*3.386),inspect)
  aim.lerp(look.set(sx-.166,sy+(rg?1.71:1.294)-.467*max(0,.9-W),sz),inspect)
  camera.position.copy(dest);camera.lookAt(aim);camera.updateMatrixWorld()
  const pitch=atan2(dest.y-aim.y,Math.hypot(dest.x-aim.x,dest.z-aim.z))
  atmos.horizon.value=.5+Math.tan(pitch)/(2*Math.tan(camera.fov*PI/360))
  atmos.aspect.value=W;atmos.yaw.value=yaw*(1-inspect)
  halo.visible=!rg&&active&&st>1.19&&st<2.89
  halo.position.set(0,.453+.678*smooth(1.235,2.68,st),0)
  halo.scale.setScalar(.94-.88*smooth(2.19,2.89,st))
  sparks.forEach((m,i)=>{
   m.quaternion.copy(camera.quaternion)
   m.material.uniforms.op.value=calm?.6:max(0,.88*cos(time*3+i*1.62),active?1.17-abs(st-2.12)*2:0)
  })
  // Only hide scenery between the camera and the actual player. The
  // original terrain and collision checks are unchanged.
  const behind=(fx,fz,r)=>{
    const qx=fx-x,qz=fz-z,reach=qx*a+qz*b
    return reach>-.07&&reach<arm+1.61&&abs(qx*b-qz*a)<r
  }
  land.archive.visible=!behind(X(points[2].x),Z(points[2].y),1.39)
  if(!faceTime){
    if(behind(sx-1.24,sz-.317,.86))guide.root.visible=false
    if(behind(sx-1.914,sz+.201,.54))bot.root.visible=false
    land.gate.visible=!(z<Z(430)&&Z(430)-z<arm+.554)
    land.mine.visible=!behind(sx,sz,rg===1?1.264:.694)||(!rg&&d>4.28)
  }else{land.mine.visible=true;land.gate.visible=true}
  land.objects[1].g.visible=!behind(X(points[1].x),Z(points[1].y),1.17)
  for(const {mesh,x:tx,z:tz,r} of land.occluders)mesh.visible=!behind(tx,tz,r)&&!(rg&&Math.hypot(tx-dest.x,tz-dest.z)<r+2.182)
  wild.update(camera,x,z,time,dt,wind,calm,inspect>.05,label,faceTime?0:pressure)
  if(inspect<.06){marks.hidden=false;signs()}else marks.hidden=true
  land.prune(camera,faceTime?0:pressure,dt)
  fire.visible=faceTime||(!calm&&pressure<2)
  // One less pass over fine seams while the guide is far away.
  // Preserve the main silhouette and bring every line back for research.
  for(const line of guideLines)line.visible=faceTime||pressure<2||d<3
  for(const line of heroLines)line.visible=faceTime||pressure<3
  renderer.render(scene,camera)
 }
 return {start,stop,reset,frameAt,canvas,get yaw(){return yaw},get active(){return active},
  get stats(){return {area:rg,pressure,lit:!!land.area?.lampRoot.visible,leader,wild:wild.count,calls:renderer.info.render.calls,triangles:renderer.info.render.triangles,frame,time:stageTime,width:canvas.width,height:canvas.height}},
  destroy(){lost=true;marks.remove();gateAction.remove();release(scene);releaseInk(B);renderer.dispose();if(!gl.isContextLost())renderer.forceContextLoss();canvas.remove()}
 }
}
