import {T,joint,contact,brushes,release,releaseInk,smooth,detail,V} from './sculpt.js?v=490'

// Chapter order, matched by costume. Load one GLB at a time.
const files=['explorer','elder','captain','mechanic','pilot','wave','researcher','astrologer']
const heights=[3.24,3.46,3.28,3.59,3.22,3.25,3.52,3.39]
const motions={
 '待機':['Idle_9','Idle'],'手を振る':['Wave_One_Hand','Big_Wave_Hello'],
 '調べる':['Female_Bend_Over_Pick_Up_Inspect','Squat_Stance'],
 '歩く':['Walking_Woman','Walking'],'走る':['Running'],'全力疾走':['RunFast'],
 'お辞儀':['Formal_Bow'],'喜ぶ':['Cheer_with_Both_Hands'],'ガッツポーズ':['Victory_Fist_Pump'],
 '見回す':['Long_Breathe_and_Look_Around'],'考える':['Confused_Scratch'],
 'ジャンプ':['Regular_Jump','Happy_jump_f'],'勝利':['victory']
}
// Eye centres in the bind pose (millimetres), half-width and height.
// Each model has a single painted surface, including glasses and bangs.
const eyes=[
 [15,45,1692,26,20],[18,38,1716,20,12],[0,43,1673,24,19],
 [0,32,1730,17,10],[0,42,1700,24,20],[0,42,1717,24,17],
 [0,39,1734,20,11],[1,45,1715,23,20]
]
function sunlight(material,id,u,motion){
 const [cx,dx,cy,w,h]=eyes[id]
 material.onBeforeCompile=s=>{
  Object.assign(s.uniforms,{breeze:motion.wind,expression:motion.face,skySun:u.sun,skyMood:u.mood,skyHaze:u.haze})
  s.vertexShader='varying vec3 bindPoint,vGuideNormal; uniform vec3 breeze;\n'+s.vertexShader
   .replace('#include <defaultnormal_vertex>',`
    #include <defaultnormal_vertex>
    vGuideNormal=transformedNormal;bindPoint=position;`)
   .replace('#include <begin_vertex>',`
    #include <begin_vertex>
    // Pin the crown, shoulders, face and boots. Move the free ends before skinning.
    float rear=1.-smoothstep(-.095,.02,position.z);
    float strand=smoothstep(1.45,1.58,position.y)*(1.-smoothstep(1.59,1.79,position.y))
       *max(rear,smoothstep(.09,.15,abs(position.x)))*(1.-smoothstep(.16,.22,abs(position.x)));
    float fabric=rear*smoothstep(.105,.17,length(position.xz))
       *smoothstep(.36,.68,position.y)*(1.-smoothstep(1.,1.49,position.y))
       *(1.-smoothstep(.28,.35,abs(position.x)));
    float flap=sin(position.x*15.+position.y*7.+breeze.z);
    transformed.x+=breeze.x*strand+breeze.y*fabric*(.78+.22*flap);
    transformed.z-=abs(breeze.y)*fabric*(.68+.32*flap)+.42*strand*abs(breeze.x);`)
  s.fragmentShader='varying vec3 bindPoint,vGuideNormal; uniform vec3 expression,skySun; uniform float skyMood,skyHaze;\n'+s.fragmentShader
   .replace('#include <colorspace_fragment>','')
   .replace('#include <opaque_fragment>',`
    vec3 n=normalize(vGuideNormal)*(gl_FrontFacing?1.:-1.);
    vec3 light=normalize(mat3(viewMatrix)*skySun);
    float L=dot(n,light),edge=1.-abs(n.z);
    vec3 c=linearToOutputTexel(vec4(outgoingLight,1.)).rgb;
    float f=.22+.34*smoothstep(-.44,-.28,L)+.24*smoothstep(-.06,.09,L)+.18*smoothstep(.52,.78,L)+L*.09;
    vec2 p=bindPoint.xy*1000.;
    vec2 eye=vec2((abs(p.x-${cx}.0)-${dx}.0)/${w}.0,(p.y-${cy}.0)/${h}.0);
    float face=smoothstep(.025,.058,bindPoint.z)*(1.-smoothstep(.085,.137,abs(bindPoint.x-${cx}.0*.001)))*smoothstep(1.57,1.66,bindPoint.y);
    float cheeks=exp(-dot(eye+vec2(-.32,1.56),eye+vec2(-.32,1.56))*.93)*face;
    c=mix(c,vec3(1.,.49,.41),cheeks*(.075+.19*expression.y));
    if(expression.x>.001&&face>0.){
     float mask=(1.-smoothstep(.84,1.15,length(eye)))*face;
     float line=abs(eye.y+.15-(.26-.49*expression.y)*eye.x*eye.x);
     float lash=(1.-smoothstep(.065,.19,line))*(1.-smoothstep(.74,1.06,abs(eye.x)));
     vec3 lid=mix(vec3(1.,.848,.746),vec3(.22,.106,.103),lash);
     c=mix(c,lid,mask*expression.x);
    }
    float skin=smoothstep(.025,.085,c.r-c.b)*smoothstep(.53,.8,c.r)*smoothstep(1.5,1.62,bindPoint.y);
    f=max(f,.78*max(face,skin));
    c+=vec3(.048,.015,-.018)*skin;
    c=mix(vec3(dot(c,vec3(.299,.587,.114))),c,1.12);
    c=mix(c*vec3(.74,.65,.74)+vec3(.031,.042,.078),c*vec3(1.057,1.016,1.)+vec3(.019,.007,0.),f);
    float rim=smoothstep(.46,.93,edge)*smoothstep(-.59,.59,L);
    c+=vec3(1.,.74,.39)*(.46*rim+.31*smoothstep(.83,.92,edge)*smoothstep(-.26,.8,L));
    c=mix(c,c*vec3(.8,.89,.98),skyMood);
    outgoingLight=mix(c,vec3(.73,.78,.88),smoothstep(9.,47.,gl_FragCoord.w>0.?1./gl_FragCoord.w:0.)*skyHaze);
    #include <opaque_fragment>`)
 }
 material.customProgramCacheKey=()=> 'guide-'+id
}
function free(scene){
 scene.traverse(o=>{
  if(!o.isMesh)return
  o.skeleton?.dispose()
  o.geometry.dispose()
  o.material.map?.source.data?.close?.()
  o.material.map?.dispose()
  o.material.dispose()
 })
}
export async function loadHuman(id,signal,u){
 const motion={wind:{value:V()},face:{value:V()}}
 const url=new URL('./assets/atom-'+files[id]+'.glb',import.meta.url)
 const res=await fetch(url,{signal})
 if(!res.ok)throw Error('GLB '+res.status)
 const {scene,animations}=await new T.GLTFLoader().parseAsync(await res.arrayBuffer(),'')
 scene.traverse(o=>{
  if(!o.isMesh)return
  const m=o.material
  for(const tex of new Set([m.normalMap,m.metalnessMap,m.roughnessMap])){
   tex?.source.data?.close?.();tex?.dispose()
  }
  // Keep the painted colours. A soft two-step light follows the skinned normals.
  o.material=new T.MeshBasicMaterial({map:m.map,side:T.DoubleSide})
  sunlight(o.material,id,u,motion)
  m.dispose();o.frustumCulled=false
 })
 if(signal.aborted){free(scene);signal.throwIfAborted()}
 const clips=new Map(animations.map(a=>[a.name,a]))
 const byName=new Map()
 for(const [key,names] of Object.entries(motions)){
  const found=names.find(n=>clips.has(n))
  if(found)byName.set(key,clips.get(found))
 }
 const breathe=!byName.has('待機')
 if(breathe)byName.set('待機',byName.get('お辞儀').clone())
 const chest=scene.getObjectByName('mixamorigSpine2')
 const mixer=new T.AnimationMixer(scene)
 const head=scene.getObjectByName('mixamorigHead')
 const baseHead=head.quaternion.clone(),baseChest=chest?.quaternion.clone()
 let current,name,clock=0,energy=0,smile=0
 function play(next){
  const clip=byName.get(next)
  if(!clip)return
  const action=mixer.clipAction(clip)
  action.reset().setEffectiveWeight(1).play()
  action.paused=breathe&&next==='待機'
  if(current&&current!==action)current.crossFadeTo(action,.23,false)
  current=action;name=next
 }
 function tick(dt,wind=1,focus=0,joy=0,stage=-1){
  // Pause just before the deep bow would cover the little companion.
  const studying=stage>=0&&name==='調べる'&&current.getClip().name.includes('Inspect')
  if(studying){
   current.paused=true
   current.time=1.045*smooth(0,1.36,stage)*(1-smooth(2.34,3.65,stage))
  }
  head.quaternion.copy(baseHead)
  if(chest)chest.quaternion.copy(baseChest)
  clock+=dt;mixer.update(dt)
  baseHead.copy(head.quaternion)
  if(chest)baseChest.copy(chest.quaternion)
  const step=1-Math.exp(-dt*6)
  energy+=step*((name==='全力疾走'?1:name==='走る'?.83:name==='歩く'?.45:.06)-energy)
  smile+=step*(Math.max(joy,['喜ぶ','勝利','ガッツポーズ','手を振る'].includes(name)?1:0)-smile)
  const t=clock+id*.67,b=(t+1.32)%4.38
  const blink=smooth(0,.086,b)*(1-smooth(.111,.211,b))
  motion.face.value.set(blink,smile,0)
  const gust=(.67*Math.sin(t*2.01)+.33*Math.sin(t*4.7))*.014*wind
  motion.wind.value.set(gust+.017*energy*Math.sin(t*10.4),gust*1.41+.032*energy*Math.sin(t*8.1-.73),t*3.4)
  const size=[1.14,1.09,1.13,1.085,1.13,1.13,1.105,1.13][id]
  head.scale.set(size,1+(size-1)*.8,size)
  head.rotateX(focus*.21-.035*smile-(studying?.50*current.time:0))
  if(studying)head.rotateY(-.17*current.time)
  head.rotateZ(focus*.07+.025*smile*Math.sin(t*3))
  if(breathe&&name==='待機'&&chest)chest.rotation.x+=.012*Math.sin(clock*2.5)
 }
 play('待機');tick(0)
 const box=new T.Box3().setFromObject(scene,true),scale=heights[id]/(box.max.y-box.min.y)
 const root=joint();root.add(scene);scene.scale.setScalar(scale)
 scene.position.y=-box.min.y*scale+.012
 contact(root,0,.016,0,.84,.55,.46)
 return {root,play,tick,height:heights[id],choices:Object.keys(motions).filter(k=>byName.has(k)),
  dispose(){mixer.stopAllAction();mixer.uncacheRoot(scene);free(root)}}
}

// Keep the original rig available offline and while the model is in transit.
export function human(id,fallback,u){
 const root=joint(),controller=new AbortController()
 root.add(fallback.root)
 let rig,last,mode='',start=0
 loadHuman(id,controller.signal,u).then(model=>{
  if(controller.signal.aborted)return model.dispose()
  rig=model;root.add(rig.root);fallback.root.visible=false
 }).catch(e=>{if(!controller.signal.aborted)console.warn('案内役は軽量表示です',e)})
 root.userData.dropHuman=()=>{
  controller.abort()
  if(rig){root.remove(rig.root);rig.dispose();rig=null}
 }
 return {root,animate(o){
  if(!rig)return fallback.animate(o)
  const t=o.time,dt=Math.min(.1,Math.max(0,t-(last??t)))
  last=t
  const stage=o.stage??-1
  const next=o.calm?'待機':stage>=0&&stage<3.65?'調べる':
   stage>=3.65&&stage<5.1?'ガッツポーズ':stage<0&&o.notice>.12&&o.notice<.5?'手を振る':'待機'
  if(next!==mode||t<start){rig.play(next);mode=next;start=t}
  rig.tick(o.calm?0:dt,o.wind,o.calm?0:stage<0?o.notice||0:smooth(2.8,3.86,stage)*(1-smooth(5,6,stage)),o.joy,stage)
 }}
}

export function viewer(dialog,index,cast,reduced,{img,glade,sky,creatures}){
 const q=s=>dialog.querySelector(s),canvas=q('canvas'),message=q('output')
 const people=[...dialog.querySelectorAll('nav button')]
 const [front,zoom,pause]=dialog.querySelectorAll('.humanTools button')
 const renderer=new T.WebGLRenderer({canvas,alpha:true,antialias:true})
 const scene=new T.Scene(),camera=new T.PerspectiveCamera(30,1,.1,60)
 const B=brushes(),atmos=sky(scene,B,img),duet=q('.duet')
 B.u.foot.value.set(-500,0,0);B.u.trail.value.set(-500,0,0)
 detail(.53)
 const land=glade(scene,B,true)
 land.perch.visible=land.front.visible=false
 const species=['H','C','F','Fe','He','H2O','CH4','Ne']
 let friend,elapsed=0,bond=0,action='',chapter=0
 function solo(){
  bond=0;action='';angle=0
  duet.setAttribute('aria-pressed','false')
  if(friend){scene.remove(friend.root);release(friend.root,B);friend=null}
 }
 duet.onclick=()=>{
  if(!rig)return
  if(friend){solo();q('.humanMoves button').click();return}
  const id=species[chapter]
  friend=creatures.animal(B,id);scene.add(friend.root)
  friend.root.scale.setScalar(.83*creatures.scaleFor(id))
  move='交流';close=false;zoom.textContent='拡大';angle=bond=0;setPause(false)
  duet.setAttribute('aria-pressed','true')
  q('.humanMoves [aria-pressed=true]')?.setAttribute('aria-pressed',false)
 }
 let rig,controller,raf,last=0,angle=0,close=false,paused=reduced,drag=null,move='待機'
 function drop(){
  solo();duet.hidden=true
  controller?.abort()
  if(rig){scene.remove(rig.root);rig.dispose();rig=null}
 }
 function setPause(v){paused=v;pause.textContent=v?'再生':'一時停止'}
 setPause(paused)
 pause.onclick=()=>setPause(!paused)
 front.onclick=()=>{angle=0}
 zoom.onclick=()=>{close=!close;zoom.textContent=close?'全身':'拡大'}
 canvas.onpointerdown=e=>{canvas.setPointerCapture(e.pointerId);drag=e.clientX}
 canvas.onpointermove=e=>{
  if(drag===null)return
  angle+=(e.clientX-drag)*.015;drag=e.clientX
 }
 canvas.onlostpointercapture=()=>{drag=null}
 async function select(id){
  drop();chapter=id;close=false;zoom.textContent='拡大';angle=0;move='待機'
  controller=new AbortController()
  const {signal}=controller
  q('h2').textContent=cast[id].role+'・'+cast[id].name
  people.forEach((b,i)=>b.setAttribute('aria-pressed',i===id))
  q('.humanMoves').replaceChildren()
  message.hidden=false;message.textContent='読み込み中…'
  try{
   const model=await loadHuman(id,signal,B.u)
   if(signal.aborted){model.dispose();return}
   rig=model;scene.add(model.root);message.hidden=true
   duet.hidden=false;duet.textContent=BESTIARY[species[id]].name+'と交流'
   for(const key of rig.choices){
    const b=document.createElement('button')
    b.textContent=key;b.setAttribute('aria-pressed',key===move)
    b.onclick=()=>{
     if(friend)solo()
     move=key;rig.play(key);setPause(false)
     q('.humanMoves [aria-pressed=true]')?.setAttribute('aria-pressed',false)
     b.setAttribute('aria-pressed',true)
    }
    q('.humanMoves').append(b)
   }
  }catch(e){if(!signal.aborted)message.textContent='モデルを読み込めません。上の名前を押すと再試行できます。'}
 }
 people.forEach((b,i)=>b.onclick=()=>select(i))
 select(index)
 let view=1
 function draw(now){
  const dt=Math.min(.08,(now-last)/1000);last=now
  const w=canvas.clientWidth,h=canvas.clientHeight
  if(w&&h){
   const ratio=Math.min(2,devicePixelRatio,Math.sqrt(690000/(w*h)))
   if(canvas.width!==Math.floor(w*ratio)||canvas.height!==Math.floor(h*ratio)){
    renderer.setDrawingBufferSize(w,h,ratio);camera.aspect=w/h;camera.updateProjectionMatrix()
   }
   if(rig){
    const step=paused?0:dt
    elapsed+=step;B.u.clock.value=elapsed;B.u.wind.value=reduced?.16:.81
    let focus=0,joy=0,push=0
    if(friend){
     bond=(bond+step)%9.2
     const next=bond<3.64?'調べる':bond<5.11?'ガッツポーズ':bond<8.32?'手を振る':'待機'
     if(action!==next){rig.play(next);action=next}
     focus=smooth(.05,1.24,bond)*(1-smooth(3.19,4.12,bond))
     joy=smooth(2.55,3.76,bond)*(1-smooth(5.2,6.81,bond))
     push=reduced?0:focus
     const approach=smooth(.28,1.68,bond)*(1-smooth(6.32,8.66,bond))
     const hop=smooth(3.06,3.4,bond)*(1-smooth(3.4,3.83,bond))
     friend.root.position.set(1.25-.12*approach,.015+(reduced?0:.18*hop),.16)
     friend.root.rotation.y=-.79-.32*approach+.36*joy
     friend.animate({time:elapsed,wind:B.u.wind.value,notice:approach,look:-.26*approach,joy,gesture:bond-3.07,offer:joy,calm:reduced})
    }
    if(step)rig.tick(step,B.u.wind.value,friend?.72+.18*focus:0,joy,friend?bond:-1)
    rig.root.rotation.y=angle+(friend?.66+.22*focus:0)
    rig.root.position.x=friend?-1.01:0
    const span=friend?Math.max(1.29-.18*push,1.19/camera.aspect):move==='ジャンプ'?1.42:['喜ぶ','手を振る','ガッツポーズ'].includes(move)?1.24:1
    const target=close?(friend?span*.81:.49):span
    view+=(target-view)*(1-Math.exp(-dt*10))
    const height=rig.height
    const aim=height*(friend?.53-.115*push:view<1?1.05-.55*view:view*.5)
    const z=height*2.17*view*(friend?1:Math.max(1,.79/camera.aspect))
    const lift=.105*z
    camera.position.set(-.32*push,aim+lift,z)
    camera.lookAt(.08*push,aim,0)
    atmos.aspect.value=camera.aspect;atmos.horizon.value=.695;atmos.yaw.value=-.12*push
   }
   renderer.render(scene,camera)
  }
  raf=requestAnimationFrame(draw)
 }
 raf=requestAnimationFrame(draw)
 return ()=>{cancelAnimationFrame(raf);drop();release(scene);releaseInk(B);renderer.dispose();renderer.forceContextLoss()}
}
