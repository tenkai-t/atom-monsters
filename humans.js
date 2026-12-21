import {T,joint,contact} from './sculpt.js?v=480'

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
export async function loadHuman(id,signal){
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
  o.material.onBeforeCompile=s=>{
   s.vertexShader='varying vec3 vGuideNormal;\n'+s.vertexShader.replace('#include <defaultnormal_vertex>',`
    #include <defaultnormal_vertex>
    vGuideNormal=transformedNormal;`)
   s.fragmentShader='varying vec3 vGuideNormal;\n'+s.fragmentShader.replace('#include <opaque_fragment>',`
    vec3 n=normalize(vGuideNormal)*(gl_FrontFacing?1.:-1.);
    float k=dot(n,normalize(vec3(-.46,.72,.59)));
    outgoingLight*=mix(vec3(.68,.72,.84),vec3(1.08,1.04,1.),smoothstep(-.16,.18,k));
    outgoingLight+=vec3(.12,.081,.034)*pow(1.-abs(n.z),3.)*max(0.,n.y);
    #include <opaque_fragment>`)
  }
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
 let current,name,clock=0
 function play(next){
  const clip=byName.get(next)
  if(!clip)return
  const action=mixer.clipAction(clip)
  action.reset().setEffectiveWeight(1).play()
  action.paused=breathe&&next==='待機'
  if(current&&current!==action)current.crossFadeTo(action,.23,false)
  current=action;name=next
 }
 function tick(dt){
  clock+=dt;mixer.update(dt)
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
export function human(id,fallback){
 const root=joint(),controller=new AbortController()
 root.add(fallback.root)
 let rig,last,mode='',start=0
 loadHuman(id,controller.signal).then(model=>{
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
  rig.tick(o.calm?0:dt)
 }}
}

export function viewer(dialog,index,cast,reduced){
 const q=s=>dialog.querySelector(s),canvas=q('canvas'),message=q('output')
 const people=[...dialog.querySelectorAll('nav button')]
 const [front,zoom,pause]=dialog.querySelectorAll('.humanTools button')
 const renderer=new T.WebGLRenderer({canvas,alpha:true,antialias:true})
 const scene=new T.Scene(),camera=new T.PerspectiveCamera(30,1,.1,60)
 let rig,controller,raf,last=0,angle=0,close=false,paused=reduced,drag=null,move='待機'
 function drop(){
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
  drop();angle=0;move='待機'
  controller=new AbortController()
  const {signal}=controller
  q('h2').textContent=cast[id].role+'・'+cast[id].name
  people.forEach((b,i)=>b.setAttribute('aria-pressed',i===id))
  q('.humanMoves').replaceChildren()
  message.hidden=false;message.textContent='読み込み中…'
  try{
   const model=await loadHuman(id,signal)
   if(signal.aborted){model.dispose();return}
   rig=model;scene.add(model.root);message.hidden=true
   for(const key of rig.choices){
    const b=document.createElement('button')
    b.textContent=key;b.setAttribute('aria-pressed',key===move)
    b.onclick=()=>{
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
   const ratio=Math.min(2,devicePixelRatio)
   if(canvas.width!==Math.floor(w*ratio)||canvas.height!==Math.floor(h*ratio)){
    renderer.setDrawingBufferSize(w,h,ratio);camera.aspect=w/h;camera.updateProjectionMatrix()
   }
   if(rig){
    if(!paused)rig.tick(dt)
    rig.root.rotation.y=angle
    const span=move==='ジャンプ'?1.42:move==='喜ぶ'||move==='手を振る'||move==='ガッツポーズ'?1.24:1
    view+=((close?.52:span)-view)*(1-Math.exp(-dt*12))
    const height=rig.height
    camera.position.set(0,height*(view<1?1.05-.55*view:view*.5),height*2.15*view*Math.max(1,.79/camera.aspect))
   }
   renderer.render(scene,camera)
  }
  raf=requestAnimationFrame(draw)
 }
 raf=requestAnimationFrame(draw)
 return ()=>{cancelAnimationFrame(raf);drop();renderer.dispose();renderer.forceContextLoss()}
}
