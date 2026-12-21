// The field owns encounters. The pool holds meshes only, indexed by each
// live spawn's position in E, plus two guardian slots.
import {T,V,angle,detail,sin,cos,abs,min,max,ease,smooth,release} from './sculpt.js?v=480'
import {X,Z,elevation} from './meadow.js?v=480'
import {animal,scaleFor} from './creatures.js?v=480'

export function wildlife(scene,B,low){
 const slots=[],vp=V(),v=V(),forward=V(0,1,0),grade=new T.Quaternion()
 const showRadius=low?13.8:18.2
 let count=0
 function reset(){
  for(const s of slots)if(s)s.model.root.visible=false
 }
 function update(camera,x,z,time,dt,wind,calm,cut,label,pressure=0){
  count=0
  const N=E.length
  // Evict one long-invisible rig per tick, including retired spawn slots.
  for(let i=0;i<slots.length;i++){
   const s=slots[i]
   if(s&&(i>=N+2||!s.model.root.visible&&time-s.seen>(low?4:8))){
    scene.remove(s.model.root);release(s.model.root,B);slots[i]=null
    break
   }
  }
  let budget=1
  for(let i=0;i<N+2;i++){
   const guard=i>=N,k=i===N?'m':'b',e=E[i]
   const id=guard?BOSS[region()][i-N]:e.id
   const px=X(guard?BOSSP[k][0]:e.x),pz=Z(guard?BOSSP[k][1]:e.y),py=elevation(px,pz)
   const d=Math.hypot(x-px,z-pz),dist=guard?28.5:showRadius-(pressure>=3?3.1:pressure>=2?1.4:0)
   v.set(px,py+.78,pz);vp.copy(v).project(camera)
   let s=slots[i]
   // Never let a guardian's back (or an enemy approaching from
   // behind) occupy the player's feet. The minimap and encounter stay live.
   const ax=camera.position.x-x,az=camera.position.z-z,len=Math.hypot(ax,az)||1
   const front=((px-x)*ax+(pz-z)*az)/len
   const across=abs((px-x)*az-(pz-z)*ax)/len
   const blocks=front>.31&&across<(guard?1.61:.784)&&front<len
   const visible=fieldIds.has(id)&&!blocks&&!cut&&d<dist&&(!guard||!G.bk?.[region()+':'+k])&&abs(vp.z)<1&&abs(vp.x)<1.32&&abs(vp.y)<1.4
   const h=guard?(k==='m'?2.916:3.245):id==='K'?1.87:id==='Na'?1.674:1.516
   label(i,px,pz,h,visible&&d<(guard?10.38:7.68)&&d>1.56,dist+7)
   if(!visible){
     if(s){s.model.root.visible=false;s.x=px;s.z=pz}
     continue
   }
   if(!s||s.id!==id||s.guard!==guard){
    if(s)s.model.root.visible=false
    if(!budget)continue
    budget--
    if(s){scene.remove(s.model.root);release(s.model.root,B)}
    detail(guard?(low?.39:.586):(low?.323:.419))
    const model=animal(B,id,guard)
    scene.add(model.root)
    model.root.scale.setScalar(scaleFor(id,guard)*(guard?1:.751))
    if(low||!guard)model.root.traverse(m=>{if(m.material===B.fine||m.material===B.pen)m.visible=false})
    s=slots[i]={id,model,x:px,z:pz,heading:guard?-.78:0,phase:i*.124,guard,run:0,approach:0}
   }
   s.seen=time
   const obj=s.model.root
   const dx=px-s.x,dz=pz-s.z,step=Math.hypot(dx,dz)
   s.x=px;s.z=pz
   const moving=step>1e-5&&step<.81,lookAtHero=Math.atan2(x-px,z-pz)
   const heading=guard?(k==='m'?.39:-.98):moving?Math.atan2(dx,dz):s.heading
   const attention=smooth(guard?12:6,guard?4:2,d)
   const target=guard?heading+angle(heading,lookAtHero)*attention:heading
   s.heading+=angle(s.heading,target)*(obj.visible?1-Math.exp(-dt*7.3):1)
   if(moving)s.phase=(s.phase+step/(id==='K'?1.441:1.091))%1
   s.run=ease(s.run,moving?1:0,13,dt)
   obj.visible=true;count++
   obj.position.set(px,py,pz)
   obj.rotation.set(0,s.heading,0)
   {
    v.set(elevation(px-.23,pz)-elevation(px+.23,pz),.46,elevation(px,pz-.23)-elevation(px,pz+.23)).normalize()
    v.lerp(forward,guard?.48:.13).normalize()
    obj.quaternion.premultiply(grade.setFromUnitVectors(forward,v))
   }
   // The breeze reaches the guardian before the animal lifts its head.
   s.approach=ease(s.approach,attention,guard?2.61:5.48,dt)
   const respond=guard?smooth(.34,.88,s.approach):0
   if(!guard&&d>8&&i%2===0&&Math.floor(time*24)%2===1&&obj.userData.posed)continue
   obj.userData.posed=true
   s.model.animate({time:time+.713*i,phase:s.phase,strideLength:(id==='K'?1.441:1.091)/obj.scale.x,run:s.run,wind:wind*(1+attention*.772),calm,
    turn:angle(s.heading,target)*.255,look:min(.55,max(-.55,angle(s.heading,lookAtHero)))*attention,
    notice:guard?.44*(1-respond):attention*.493,joy:respond,rest:guard&&k==='b'?.72*(1-respond):0})
  }
 }
 return {update,reset,get count(){return count}}
}
