import {joint,Skin,PI,tau,sin,cos,min,max} from './sculpt.js?v=420'
import {hakumo} from './hakumo.js?v=420'
import {upright} from './glider.js?v=420'
import {walker} from './pride.js?v=420'
import {bird} from './wings.js?v=420'

function pair(B,rabbits){
 const root=joint(),a=rabbits?hakumo(B):bird(B,'O'),b=rabbits?hakumo(B):bird(B,'O')
 const ring=joint(root,0,1.364,.057)
 if(rabbits){
  const s=new Skin();s.hoop(0,0,0,.251,.251,.023,0xffde64,1,32,7)
  s.put(ring,B.paint);ring.rotation.x=1.328
 }
 root.add(a.root,b.root)
 const animate=o=>{
  const {time:t,run:v=0,phase:p=0,joy:j=0,rest=0}=o
  for(let i=0;i<2;i++){
   const d=i*2-1,m=i===0?a:b
   m.root.scale.setScalar(rabbits?.688:.664)
   m.root.position.set(d*(rabbits?.495:.469),i*.057*(rabbits?0:v),d*(.08+.096*v*sin(tau*p)))
   m.root.rotation.y=-d*((rabbits?.19:.44)*(1-v)+.216*j+.213*rest)
   m.animate({...o,pairSide:d,time:t+i*(rabbits?.146:.243),phase:(p+i*(rabbits?.027:.361))%1,look:-d*.226*(1-v),notice:j*.214+(o.notice||0)})
   m.neck.rotation.z+=d*.125*(1-v)
  }
  ring.position.y=1.33+.041*sin(t*3)+.195*v*max(0,sin((p-.14)*PI/.62))
 }
 animate({time:0})
 return {root,animate}
}
export function animal(B,id,guardian=false){
 switch(id){
 case 'H':return hakumo(B)
 case 'H2':case 'O2':return pair(B,id==='H2')
 case 'O':case 'Au':return bird(B,id)
 case 'Li':case 'H2O':case 'K':return upright(B,id,guardian)
 case 'Na':case 'NaCl':case 'Fe':case 'Cl':return walker(B,id,guardian)
 default:throw Error('Missing field character '+id)
 }
}
export const scaleFor=(id,guard=false)=>guard?(id==='K'?1.183:1.441):({H:1,O:.949,Li:.96,Na:1.03,Cl:.949,K:.96,H2:.985,O2:1,Fe:1.062,Au:.934,H2O:.944,NaCl:1.012})[id]
export const flying=id=>['O','O2','Au'].includes(id)
