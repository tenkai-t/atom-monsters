import {human} from './humans.js?v=490'
import {Skin,joint,seeded,PI,tau,tint,sin,cos,abs,min,max,smooth,contact} from './sculpt.js?v=490'
import {X,Z,unit,elevation,stones} from './meadow.js?v=490'
import {oak,balloon,instrument} from './moments.js?v=490'
import {guide} from './guides.js?v=490'
export {guide,instrument}
const cream=0xfff1c9,gold=0xffbe49,navy=0x223652,lamp=0x8ffdf1
// Shade, sun, trail, petal and sky. Keep the original sky's luminance.
export const palette=[null,
 [0x0c4547,0x79aa41,0xd9b57a,0xffbc6f,[.67,1.01,.97]],
 [0x46b4ba,0xdde9be,0xffe2a3,0xffa796,[.774,1.09,1.12]],
 [0x553749,0xbb7651,0xe7b965,0xffaa36,[1.127,.783,.614]],
 [0x426f74,0x97d997,0xf6d9ae,0xffc69b,[.878,1.033,1.089]],
 [0x387dad,0xb6e8f5,0xf8feff,0xb7b4ff,[.739,.954,1.214]],
 [0x1e626b,0x719990,0xca965c,0xff9c65,[1.027,.784,.814]],
 [0x262855,0x6766a6,0xbbb0e7,0x8cfbff,[.374,.359,.727]]]
export function atmosphere(atmos,rg){atmos.skyWash.value.set(...palette[rg][4])}
export function route(rg){
 const lines=regionalRoute(rg).flatMap(rs=>rs.slice(1).map((b,i)=>[rs[i],b]))
 return (x,z)=>{
  let d=1e3
  for(const [a,b] of lines)d=min(d,pathDistance(145+x*unit,710+z*unit,a,b))
  return d/unit+.067*sin(x*3-z*2)
 }
}
function style(s,id,far){
 if(id===1){oak(s);return}
 if(id===2){
  s.profile([[-.35,.817,.817],[.161,.796,.796],[.22,.711,.711],[2.738,.496,.496],[3.18,.547,.547],[3.29,.514,.514]],v=>Math.floor(v*16)%2?cream:0xc14739,0,15,3)
  s.oval(0,3.268,0,.853,.127,.853,navy)
  s.oval(0,3.686,0,.471,.526,.471,0xffe790,2)
  for(let i=0;i<10;i++){
   const a=tau*i/10
   s.cube(.544*sin(a),3.683,.544*cos(a),.036,.393,.036,navy)
   if(i%2===0)s.oval(.651*sin(a),1.7,.651*cos(a),.109,.152,.116,navy)
  }
  s.profile([[4.028,.716,.716],[4.12,.659,.659],[4.4,.374,.374],[4.594,.01,.01]],0xb74936,1)
  s.oval(0,4.621,0,.091,.114,.091,gold,1)
 }else if(id===3||id===6){
  for(let i=-1;i<=1;i++){
   const x=.722*i,h=(i?2.617:4.032)+i*.47,r=i?.333:.497
   s.stroke([[x,-.082,0,r],[x,h-.27,0,r],[x,h,0,r*.511]],i?0x315563:0xb36038,1,[0,0,1],12,2)
   for(let j=0;j<5;j++)s.oval(x,.63+j*h*.172,0,r*1.106,.041,r*1.106,j%2?gold:navy,1)
   s.oval(x,h,0,r*.521,.111,r*.521,id===3?0xff6e30:lamp,2)
   for(let j=0;j<4;j++)s.cube(x,.412+.574*j,r,.051,.118,.026,cream,2)
  }
  for(let d of [-1,1])s.stroke([[0,2.422,.469,.088],[d*.428,2.496,.552,.09],[d*.896,2.095,.569,.09],[d*.937,.123,.39,.096]],gold,1)
  if(id===3)for(let d of [-1,1])s.line([[-.85,1.3+d*.603,.685],[.868,1.3-d*.603,.685]],.071,navy)
 }else if(id===4){
  balloon(s,0xc95540)
 }else if(id===5){
  for(let i=-3;i<=3;i++){
   const h=3.621-.751*abs(i)+.235*sin(i*3.7)
   s.stroke([[.185*i,-.197,0,.353],[i*.25,1.1,-.147,.431],[.36*i,h-.468,-.671,.317],[.407*i,h,-.822,.001]],v=>tint(0x497ab7,i%2?0xd1ffff:0xf0e9ff,v),11,[0,0,1],6,2)
  }
 }else{
  for(let i=0;i<5;i++){
   const a=tau*i/5,x=1.47*sin(a),z=1.46*cos(a),h=1.911+.974*sin(7*a)
   s.cube(x,.5*h,z,.211,h*.58,.212,0x695789,1,a)
   s.cube(x,h+.137,z,.261,.088,.263,gold,1,a)
   s.cube(x,h+.624,z,.182,.193,.193,lamp,5,a,.4,.586)
  }
  for(let i=0;i<3;i++)s.hoop(0,2.837,0,.876+.184*i,.876+.184*i,.031,i%2?lamp:gold,2,39)
  s.oval(0,2.837,0,.514,.514,.514,0xe1befd,11)
 }
}
export function spire(B,parent,id){
 const s=new Skin();style(s,id,true);s.put(parent,B.paint)
 return parent
}
export function district(root,B,data,low,rg,mine,archive){
 const rng=seeded(9517+rg),occluders=[],cliffs=new Skin(),lights=[],[dark,sun,road,petal]=palette[rg]
 const update=instrument(B,mine,rg)
 for(let i=0;i<26;i++){
  const a=i*tau/26,x=9+20.6*sin(a),z=-9+25*cos(a),y=elevation(x,z),h=2+rng()*4.67
  if(rg===2&&x<1)continue
  cliffs.oval(x,y-h*.44,z,3.42+rng()*3,h,3.715,v=>tint(dark,sun,v),9,11,7)
  if(i%4===2){
   const g=joint(root,x,y+h*.49+(rg===4?3.62:0),z)
   g.rotation.y=.77*sin(a)
   g.scale.setScalar(1.162+.34*rng())
   spire(B,g,rg)
  }
 }
 for(const [i,item] of data.o.entries()){
  const x=X(item.x),z=Z(item.y),y=elevation(x,z),r=item.r/unit
  const g=joint(root,x,y,z),patch=new Skin()
  if(rg===1)oak(patch)
  else if(rg===6||rg===7||rg===5&&i%2===0)style(patch,rg)
  else {
   for(let j=0;j<11;j++){
    const a=tau*j/11,h=.33+rng()*.773
    patch.oval(.579*sin(a),.04,.575*cos(a),.536,h,.523,v=>tint(dark,sun,v),9,8,6)
   }
   if(rg===2)for(let j=0;j<7;j++)patch.cube(.59*sin(j),.879,.626*cos(j),.144,.174,.129,cream,5,j,.411,.343)
   if(rg===3)for(let j=0;j<6;j++)patch.stroke([[0,.059,0,.31],[.631*sin(j),.972,.562*cos(j),.228],[.771*sin(j),1.827+.416*cos(3*j),.712*cos(j),.004]],j%2?0xf87738:0xffc875,11,[0,0,1],6,2)
   if(rg===4)for(let d of [-1,1]){
    patch.line([[0,.114,0],[0,2.198,0]],.048,navy)
    patch.line([[0,2.09,0],[1.011*d,2.261,0]],.056,cream)
    patch.line([[0,2.071,0],[.708*d,1.956,0]],.084,petal)
   }
  }
  patch.put(g,B.paint)
  g.scale.setScalar(r*(rg===7?.695:1));g.rotation.y=i*1.333
  occluders.push({mesh:g,x,z,r:r*(rg===1?2.25:1.68)})
 }
 if(rg===3){
  for(let j=0;j<69;j++){
   const x=1+j*.306,z=-.826-1.265*sin(j*.052),y=elevation(x,z)
   cliffs.cube(x,y+.034,z,.061,.031,.37,0x583431,0,0,0,.021)
   for(const d of [-1,1])cliffs.cube(x,y+.063,z+d*.252,.177,.032,.028,0x6f7587,1)
  }
 }
 if(rg===7||rg===4)for(let j=0;j<(rg===4?7:116);j++){
  const x=31*rng()-8,z=-26*rng(),y=5.13+rng()*6.259
  if(rg===4){const g=spire(B,joint(root,x,y,z),rg);lights.push({g,y})}
  else{cliffs.oval(x,y,z,.047,.047,.047,cream,2,7,5);if(j%3===0)cliffs.oval(x,y,z,.022,.132,.021,cream,2)}
 }
 cliffs.put(root,B.paint)
 for(const z of data.zn||[]){
  const pool=new Skin(),m=z.t==='magma'
  pool.grid(45,15,(u,v)=>{
   const x=X(z.x+sin(u*tau)*v*z.rx),q=Z(z.y+cos(u*tau)*v*z.ry)
   const w=sin(3*x+q*6)+.6*sin(6*x-4*q)
   pool.point(x,elevation(x,q)+.061,q,tint(m?0xb32e17:0x4ac2dd,m?0xffe767:0xe1ffff,v>.948?1:.48+.34*w),m?2:11)
  },true)
  pool.put(root,B.paint)
 }
 const lampRoot=joint(archive,0,rg===4?1.753:4.861,0),s=new Skin()
 s.oval(0,0,0,.172,.216,.172,lamp,2)
 for(let j=0;j<3;j++)s.hoop(0,0,j*.077,.42+j*.18,.42+j*.18,.023,j%2?lamp:gold,2)
 s.put(lampRoot,B.paint)
 return {occluders,lampRoot,advance(t,st,done,calm){
  update(t,st,done,calm)
  for(let [i,{g,y}] of lights.entries())g.position.y=y+.382*sin(t*1.08+i)
  lampRoot.visible=!!(researchState().claimed&&G.bk?.[rg+':b'])
  lampRoot.rotation.y=calm?0:t*1.47
 }}
}

import {frame,meadow,bank} from './river.js?v=490'
import {detail,release} from './sculpt.js?v=490'
import {nemu} from './nemu.js?v=490'
import {scaleFor} from './creatures.js?v=490'
// A single context for the whole album. Never instantiate a player, field,
// encounter or quest. Dismantle the previous group before switching pages.
export function tour(canvas,gl,img,low){
 const view=frame(canvas,gl,img,low),{B,scene,atmos}=view
 const stage=joint(scene)
 function mount(rg,id){
  release(stage,B);stage.clear()
  detail(low?.473:.71)
  meadow({...view,scene:stage},false,{palette,atmosphere,spire},rg)
  const host=human(rg,guide(B,rg),B.u),robot=nemu(B),actor=view.actor(id,false,true)
  stage.add(host.root,robot.root,actor.root)
  const play=instrument(B,joint(stage,0,bank(0),0),rg)
  host.root.position.set(-1.417,.026,.103)
  robot.root.scale.setScalar(.731)
  actor.root.position.set(1.462,.023,.392)
  actor.root.scale.setScalar(.817*scaleFor(id))
  return (t,calm)=>{
   const W=view.size()
   if(!W)return
   const enter=calm?1:smooth(0,1.42,t),joy=smooth(1.76,2.618,t),wind=calm?.144:.841
   const quiet=[2,3,5].includes(rg)
   host.root.rotation.y=.78-.253*joy
   host.animate({time:t,wind,calm,stage:t,notice:enter,lean:enter,joy})
   robot.root.position.set(-.186+.086*sin(t*2.43),3.99-(quiet?.813:.142)*enter+.075*sin(t*2.25),.143)
   robot.root.rotation.y=.753
   robot.animate({time:t,notice:enter,calm,joy})
   actor.root.rotation.y=-.912+.41*joy
   actor.animate({time:t,notice:enter*(1-joy*.61),joy:joy*.69,wind,calm})
   play(t,t,false,calm)
   const focus=quiet?1.693:2.013,span=max(quiet?4.56:5.025,5.782/W)
   view.shoot(t,W,span+.37*(1-enter),.19-.48*enter,2.623,10,-.076,focus+.228*(1-enter),0,wind,.711)
  }
 }
 return {mount,destroy:view.destroy}
}
