// Common anatomical details. Separate surface profiles for the two cheeks,
// the backs of ears and the plate of the iris, with variable coat markings.
import {Skin,PI,tau,joint,sin,cos,abs,max,min,sat,tint,smooth,contact} from './sculpt.js?v=450'
import {face} from './portraits.js?v=450'
import {lids} from './hakumo.js?v=450'
export const cream=0xfff5de,white=0xfff9f2,steel=0xb5a7b7,amber=0xffba31,red=0xe3403b,umber=0x4a2433
export const two=[-1,1]
export const fade=(a,b)=>v=>tint(a,b,v)
export function mask(root,B,id,base,cheek=cream){
 const bird=id==='O'||id==='Au',cat=['lion','Na','NaCl'].includes(id)
 const faceShape=[[-.37,.005,.005,.098],[-.331,.197,.216,.116],[-.262,.361,.352,.087],[-.14,.45,.423,.051],[.022,.459,.428,.005],[.18,.404,.383,-.024],[.31,.301,.307,-.045],[.396,.129,.137,-.04],[.41,.001,.001,-.04]]
 const set=face(root,B,faceShape,id,.402,-.415,(a,y,v)=>{
   const middle=abs(a)
   let w=smooth(1.82,1.26,middle+.42*y)
   if(bird||id==='Cl'||id==='H2O')w*=smooth(.02,-.039,y+.071*cos(a*5)+.077)
   if(cat)w*=smooth(.15,-.15,y+.028*cos(a*5))
   return tint(base,cheek,w)
 },48)
 const s=new Skin()
 for(const d of two){
  const f=bird?2:3
  for(let i=0;i<f;i++){
   const y=.076-.126*i,r=(cat?.666:bird?.499:.574)-.022*i
   s.stroke([[d*.275,y,-.06,.113,.194],[d*.403,y-.031,-.002,.104,.18],[d*r,y+.029-i*.042,-.02,.001,.002]],i===f-1&&!bird?cheek:fade(base,tint(base,white,.42)),0,[0,0,1],11,4)
  }
 }
 if(!bird){
  s.stroke([[0,-.093,.48,.008,.005],[0,-.079,.489,cat?.057:.04,.02],[0,-.101,.502,cat?.042:.024,.017],[0,-.125,.496,.002,.004]],0x562737,0,[0,0,1],13,3)
  s.oval(-.008,-.083,.513,.014,.005,.004,0xffbc9d,2)
 }
 s.put(root,B.paint,B.fine)
 return (t,j,b=0)=>set(max(b,lids(t,.72)),j>.42)
}
// A shaped rim curves forward. Pink pinnae are recessed along the midline.
export function pinna(parent,B,d,id,coat,inner,length=1){
 const ear=joint(parent,.287*d,.212,-.067),flap=new Skin()
 const round=id==='Na'||id==='Cl',tall=id==='K',tip=id==='NaCl'
 const h=length*(round?.388:tall?.748:.526),span=round?.173:tall?.164:.188
 flap.grid(30,22,(u,v)=>{
  const q=sin(tau*u),z=cos(tau*u),a=v*PI
  const w=span*(round?Math.pow(max(0,sin(a*.81+.59)),.48):sin(a*.75+.78)*(.93+.08*sin(4*a)))
  const x=v*(round?.14:tall?.214:.373)
  const inside=z>.52&&v<.881&&v>.126
  const color=inside?tint(0x86404c,inner,sat(.21+.97*v+.14*q)):
   tip&&v>.62?amber:tint(coat,white,.15+v*.54)
  flap.point(d*(x+q*w),v*h-.58*q*w,z*w*.514-.063*v-(inside?.039*(z-.25):0),color)
 },true,d<0)
 for(let j=0;j<3;j++){
  const x=d*(.018+j*.042),y=.019+j*.025
  flap.stroke([[x,y,.036,.053],[x+d*.032,y+.072,.081,.044],[x+d*(.01+j*.022),y+.139,.099,.001]],white)
 }
 flap.put(ear,B.paint,B.fine)
 return ear
}
export function plume(s,p,a,b,front=[0,0,1],kind=0,vein=false){
 s.stroke(p,(v,u)=>tint(tint(a,b,v),0xfff7c5,.115*max(0,cos(u*tau))+.1*sin(PI*v)),kind,front,10,3)
 if(vein){
   const rib=p.map(([x,y,z,w,h],i)=>[x+front[0]*h,y+front[1]*h,z+front[2]*h, i===p.length-1?.0001:.006])
   s.stroke(rib,0xffc16c,0,front,5,3)
 }
}
export function toes(s,x,y,z,w,coat,claw=0){
 s.oval(x,y,z,w,w*.786,w*1.42,coat,0,13,9)
 for(let i=-1;i<=1;i++){
  const h=y-w*.16,t=z+w*(.879-abs(i)*.15)
  s.oval(x+i*w*.5,h,t,w*.449,w*.572,w*.712,coat,0,10,7)
  if(claw)s.stroke([[x+i*w*.5,h,t+w*.38,w*.21],[x+i*w*.5,h,t+w*.73,w*.185],[x+i*w*.49,h-w*.24,t+w*.94,.001]],claw,0,[0,1,0],6,2)
 }
}
export function jewel(s,x,y,z,r,c,tilt=-.34){
 s.cube(x,y,z,r,r,r*.42,c,5,0,tilt,.785)
}
export function bib(s,y,z,r,coat){
 for(let i=0;i<9;i++){
  const a=i*2.4,x=r*sin(a),b=r*cos(a),h=y-b*.35
  s.stroke([[x*.67,h+.169,z+b*.72,.068],[x,h+.037,z+b,.141],[x*1.11,h-.116,z+b*1.17,.084],[x*1.04,h-.235-.06*sin(i*5),z+b*1.28,.001]],fade(white,coat),0,[sin(a),0,cos(a)],9,3)
 }
}
export function footShadow(parent,w=.7,h=.65){return contact(parent,0,.013,0,w,h,.47)}
