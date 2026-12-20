// Loaded only for an expedition, composition model, or individual preview.
// Limbs and secondary joints are local to an individual, even for identical IDs.
import {sheets,birds,tide,small,airborne} from './specimens.js?v=470'
import {joint,two,PI,tau,sin,cos,smooth,max,min,part} from './ornaments.js?v=470'
import {footShadow} from './plumage.js?v=470'
import {landAnimal} from './paws.js?v=470'
import {avian} from './flight.js?v=470'
import {swimmer} from './lagoon.js?v=470'
import {invertebrate} from './shells.js?v=470'
export {sheets}
export const glides=id=>airborne.has(sheets.get(id)?.rig)||['Pu','AlCl3','ZnSO4','CuF2'].includes(id)
export function creature(B,id){
 const sheet=sheets.get(id)
 if(!sheet)throw Error('Missing illustration '+id)
 const {rig,rate}=sheet
 const root=joint(),pivot=joint(root),body=joint(pivot),hooks=[],air=glides(id)
 footShadow(root,air?.56:.68,air?.71:.79)
 const ctx={...sheet,B,root,pivot,body,air,
  on(fn){hooks.push(fn)},
  add(parent,x,y,z,draw,animate,edge=true){
   const g=part(B,parent,x,y,z,draw,edge)
   if(animate)hooks.push(m=>animate(g,m))
   return g
  }}
 const step=(birds.includes(rig)?avian:tide.includes(rig)?swimmer:small.includes(rig)?invertebrate:landAnimal)(ctx)
 const quiet=.42+rate*.293
 function animate(o){
  const {time:t,phase:p=0,run:v=0,turn=0,look=0,joy:j=0,notice:n=0,rest:r=0,gesture=-1,calm=false}=o
  const g=calm?0:smooth(.09,.85,gesture)*smooth(3.08,2.27,gesture)
  const span=calm?0:smooth(.568,2.466,gesture)
  const sway=sin(t*rate*1.74+.273*rate),a=tau*p,h=sin(a),b=cos(a),soft=calm?.16:1
  const m={t,p,v,j,n,r,g,span,turn,look,pace:quiet,sway,soft,a,h,b,o}
  pivot.rotation.set(0,0,-.119*turn)
  pivot.position.y=0
  step(m)
  for(const fn of hooks)fn(m)
 }
 animate({time:0})
 return {root,animate,rig,id}
}
