import {awaken} from './heralds.js?v=540'
import {companion} from './bestiary.js?v=540'
import {paintCreature,joint,Skin,PI,tau,sin,cos,min,max} from './sculpt.js?v=540'
import {hakumo} from './hakumo.js?v=540'
import {upright} from './glider.js?v=540'
import {walker} from './pride.js?v=540'
import {bird} from './wings.js?v=540'

function pair(B,rabbits){
 const root=joint(),a=rabbits?hakumo(B):bird(B,'O'),b=rabbits?hakumo(B,true):bird(B,'O')
 const ring=joint(root,0,1.364,.303)
 if(rabbits){
  const s=new Skin();s.hoop(0,0,0,.251,.251,.023,0xffde64,1,32,7)
  for(const d of [-1,1]){
   s.stroke([[d*.245,0,0,.008],[d*.251,.065,.006,.025],[d*.205,.138,.012,.012],[d*.132,.211,.002,.001]],0xfff1b0,1)
   s.oval(d*.25,0,0,.049,.067,.041,0xfff4ce,1,12,9)
  }
  s.put(ring,B.paint);ring.rotation.x=1.328
 }
 root.add(a.root,b.root)
 const animate=o=>{
  const {time:t,run:v=0,phase:p=0,joy:j=0,rest=0}=o
  const size=rabbits?.688:.664,planted=rabbits&&o.strideLength>0
  // In the field the partners cover the same distance as the leader.
  // Use each body's scale and keep their stagger fixed during contact.
  const strideLength=planted?o.strideLength/size:o.strideLength
  for(let i=0;i<2;i++){
   const d=i*2-1,m=i===0?a:b
   m.root.scale.setScalar(size)
   m.root.position.set(d*(rabbits?.372:.373),i*.057*(rabbits?0:v),d*(planted?.08:.08+.096*v*sin(tau*p)))
   m.root.rotation.y=-d*((rabbits?.192:.683)*(1-v)+.216*j+.213*rest)
   m.animate({...o,strideLength,pairSide:d,time:t+i*(rabbits?.146:.243),phase:(p+i*(rabbits?.027:.361))%1,look:-d*.226*(1-v),notice:j*.214+(o.notice||0)})
   m.neck.rotation.z+=d*(.125+.123*j+.061*sin(t*2.367+d*.8)*(o.calm?0:1))*(1-v)
  }
  ring.rotation.z=o.calm?0:t*.743+.44*j
  ring.rotation.x=1.328+.12*j+.095*v*sin(p*tau-.8)
  ring.position.y=1.259+.041*sin(t*3)+.195*v*max(0,sin((p-.14)*PI/.62))
 }
 animate({time:0})
 return {root,animate}
}
export function animal(B,id,guardian=false){
 return paintCreature(()=>{
  const actor=build(B,id,guardian)
  if(guardian)awaken(B,id,actor)
  return actor
 })
}
function build(B,id,guardian){
 if(newShapes.has(id))return specimenBook.creature(B,id)
 switch(id){
 case 'H':return hakumo(B)
 case 'H2':case 'O2':return pair(B,id==='H2')
 case 'O':case 'Au':return bird(B,id)
 case 'Li':case 'H2O':case 'K':return upright(B,id,guardian)
 case 'Na':case 'NaCl':case 'Fe':case 'Cl':return walker(B,id,guardian)
 default:return companion(B,id,guardian)
 }
}
export const scaleFor=(id,guard=false)=>specimenBook?.sheets.get(id)?.scale??(guard?(id==='K'?1.183:id==='Na'?1.441:['H2SO4','Al2O3','O3','C2H5OH','F2','Cl2'].includes(id)?1.068:1.263):({H:1,O:.949,Li:.96,Na:1.03,Cl:.949,K:.96,H2:.985,O2:1,Fe:1.062,Au:.934,H2O:.944,NaCl:1.012 ,Pt:.878,Ag:.921,Al2O3:.875,Fe2O3:.929,F2:.925,Ca:.876,H2SO4:.906,C2H5OH:.888,O3:.856})[id]||.963)
export const flying=id=>specimenBook?.glides(id)||['O','O2','Au','N','N2','P','PH3','O3','NH3','NO','NO2','DME','H2SO4','C2H5OH','H2CO3','SO3','He','Al','LiF','SO2','CO2','Pt','Al2O3'].includes(id)
