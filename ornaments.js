// Small curved surfaces shared by the observational models. The silhouette is
// made with actual geometry. Only the iris, mouth and eyelids use face decals.
import {density,PI,tau,cos,sin,sat,smooth,min,max,abs,tint,Skin,joint} from './sculpt.js?v=540'
import {white,cream,plume,fade,two,fringe,tuft} from './plumage.js?v=540'
import {face} from './portraits.js?v=540'
import {lids} from './hakumo.js?v=540'
export {PI,tau,cos,sin,sat,smooth,min,max,abs,tint,Skin,joint,white,cream,plume,fade,two,fringe,tuft}
export const gold=0xffc44f,ink=0x392331,sky=0x70ddfa,rose=0xff8d9b,frost=0xd4e5ff,leaf=0x84c942,coal=0x393452
export function part(B,parent,x,y,z,draw,edge=true){
 const g=joint(parent,x,y,z),s=new Skin()
 draw(s,g)
 if(s.count)s.put(g,B.paint,edge?B.fine:null)
 return g
}
export function quill(s,x,y,z,dx,dy,dz,r,c,b=white,k=0,dir=[0,0,1],vein=false){
 plume(s,[[x,y,z,r*.29,r*.2],[x+.35*dx,y+.42*dy+.28*r,z+.31*dz,r,r*.51],[x+.72*dx,y+.77*dy,z+.66*dz,r*.72,r*.35],[x+dx,y+dy,z+dz,.002,.001]],c,b,dir,k,vein)
}
export function gem(s,x,y,z,r,c,h=r,k=1){
 s.grid(6,4,(u,v,i,j)=>{
  const a=u*tau,w=[0,.85,1,.72,.002][j]*r
  s.point(x+sin(a)*w,y+(2*v-1)*h,z+cos(a)*w,tint(c,white,.12+.35*v+.13*cos(3*a)),k,u,v)
 },true)
}
export function star(s,x,y,z,r,c=gold,k=1){
 for(let i=0;i<5;i++){
  const a=tau*i/5
  s.stroke([[x,y,z,.37*r,.21*r],[x+r*.39*sin(a),y+r*.39*cos(a),z,.288*r,.16*r],[x+r*sin(a),y+r*cos(a),z,.002,.002]],fade(c,cream),k,[0,0,1],6,2)
 }
 gem(s,x,y,z+.04*r,r*.361,c)
}
export function bead(s,x,y,z,r,c=sky){
 s.oval(x,y,z,r,r,r,tint(c,white,.103),12,12,8)
 s.oval(x-.345*r,y+.485*r,z+.749*r,r*.197,r*.113,r*.164,white,2,7,5,.72)
}
export function whorl(s,x,y,z,r,d,c,w=.023){
 const p=[]
 for(let i=0;i<=27;i++){
  const a=i*.491,b=r*(.075+.925*i/27)
  p.push([x+sin(a)*b*d,y+cos(a)*b,z])
 }
 s.line(p,w,c,1,7,[0,0,1],1)
}
export function fan(s,d,w,h,c,q,n=7,k=1,a0=-.58,a1=.87){
 for(let i=0;i<n;i++){
  const a=a0+(a1-a0)*i/(n-1)
  quill(s,0,0,-.019*i,d*w*cos(a),h*sin(a),-.04*i,.138*w,c,Array.isArray(q)?q[i%q.length]:q,k,[0,0,1],true)
 }
}
export function velvet(s,x,y,z,rx,ry,c,b,n=11,len=.22){
 for(let i=0;i<n;i++){
  const a=tau*i/n,X=rx*sin(a),Y=ry*cos(a)
  const drop=len*(1+.164*sin(i*4))
  tuft(s,[[x+X*.62,y+Y*.72,z,.047],[x+X*.901,y+Y*.913-drop*.32,z+.027,.116,.066],
   [x+X*1.174,y+Y-drop*.724,z+.019,.084,.045],[x+X*1.29+.043*cos(a),y+Y*1.095-drop,z-.087,.001]],c,b)
  if(density()>=.47){
   const h=len*(.84+.21*cos(5*i))
   s.stroke([[x+X*.71,y+Y*.72,z,.038],[x+X,y+Y-h*.41,z+.053,.044],[x+X*1.32+.041*cos(a),y+Y*1.24-h,z-.018,.001]],fade(tint(c,b,.32),white),0,[0,0,1],6,3)
  }
 }
}
export function petalCrown(s,r,c,q,n=5){
 for(let i=0;i<n;i++){
  const a=i*tau/n
  quill(s,0,0,0,sin(a)*r,.11,cos(a)*r,r*.365,c,q,0,[0,1,0],true)
 }
 gem(s,0,.135,0,r*.12,gold)
}
export function saturn(s,r,c,n=2){
 for(let i=0;i<n;i++)s.hoop(0,0,0,r-i*.049,r-i*.049,i?.009:.024,i?white:c,i?2:1,48,6)
 for(let i=0;i<7;i++){
  const a=tau*i/7
  s.oval(sin(a)*r,cos(a)*r,0,i?.035:.075,i?.035:.075,i?.035:.075,i?white:c,1)
 }
}
// The manatee has two textured whisker pads. The turtles have a short
// rounded beak. Both open independently of the neck and the eye surface.
function lowerLip(parent,B,rig,c,patch){
 const sea=rig==='manatee'
 const lip=part(B,parent,0,-.215,.226,s=>{
  if(sea){
   for(const d of two){
    s.oval(.128*d,.089,.233,.146,.127,.128,tint(c,cream,.31),0,16,10)
    s.oval(.073*d,.153,.344,.022,.026,.018,ink)
    for(let j=0;j<4;j++){
     const x=d*(.117+.026*j)
     s.stroke([[x,.021,.306,.006],[x*1.73,-.019-.008*j,.338,.005],[x*2.01,-.086-.012*j,.333,.001]],cream,0,[0,0,1],6,3)
    }
   }
  }else{
   s.stroke([[0,-.065,.009,.146,.063],[0,-.049,.153,.131,.036],[0,.005,.231,.069,.038],[0,.029,.246,.003,.002]],fade(patch,cream),0,[0,1,0],16,4)
  }
 },false)
 lip.name=sea?'fringe/muzzle':'fringe/beak'
 return (t,j,r,v,p,turn,soft,n)=>{
  lip.rotation.x=(1-r)*(.093+.088*sin(t*3.17)*soft+.27*j+.068*v*sin(tau*p)+.11*n)
 }
}
export function visage(ctx,g,form='fur',shade=ctx.c,patch=cream){
 const {id,B,eye,rig,c,q}=ctx
 const avian=form==='beak',soft=form==='round',wide=form==='wide',fish=form==='fish'
 const hx=id==='CuS'?.948:wide?1.143:soft?1.066:avian?.978:1,hy=id==='CuS'?1.046:wide?.865:fish?.924:1
 const rows=[[-.402,.005,.006,.038],[-.363,.194,.217,.073],[-.283,.342,.341,.092],[-.169,.45,.426,.058],[-.022,.479,.464,.026],[.121,.458,.443,-.013],[.254,.392,.376,-.043],[.353,.273,.288,-.06],[.428,.135,.126,-.047],[.447,.002,.003,-.044]]
 const badge=rig==='panda'||rig==='coati'||rig==='squirrel',stripe=rig==='lynx'||rig==='wolf',beak=avian?'bill-'+eye:fish||wide||['butterfly','moth','bagworm','slug','leaf','clam','dragonfly'].includes(rig)?'fin-'+eye:eye==='Pt'?'gentle-'+eye:eye
 const set=face(g,B,rows.map(([y,x,z,b])=>[y*hy,x*hx,z,b]),beak,.425*hy,-.44*hy,(a,y,v)=>{
  a=abs(a)
  const spot=badge?.096*cos(5*a):stripe?.055*cos(7*a):0
  const edge=(soft||avian?.195:.073)+(soft?.135:0)-.108*cos(a*4)+spot
  let w=smooth(1.77,1.27,a)*smooth(edge+.052,edge-.043,y)
  if(id==='CuS')w=smooth(.248,.094,y+.054*cos(3*a))
  else if(rig==='turtle')w=smooth(1.73,1.38,a)*smooth(.342,.204,y-.069*cos(3*a))
  if(rig==='owl'||id==='Tc')w=max(w,smooth(1.31,.99,a)*smooth(.31,.19,y+.09*cos(a*6)))
  if(rig==='tapir'&&id==='Og')w=smooth(1.89,1.48,a)
  if(soft&&rig!=='panda')w*=.941
  if(rig==='penguin')w*=smooth(1.11,.806,a)*smooth(.163,.057,y+.053*cos(a*7))
  if(id==='Tl'||id==='Md')w=smooth(1.64,1.33,a)
  if(fish)w*=smooth(.0,-.194,y)
  let base=tint(shade,patch,w)
  if(stripe&&a>.98&&y>-.19&&y<.16&&sin(37*y+a*2.6)>.51)base=tint(shade,ink,.48)
  if(['Co','Ra','Es','Se','Li2O','Re','Ho','Tm'].includes(id)){
   const band=sin(26*a-9*y)
   if(a<1.28&&y>.163+.064*band&&y<.223+.053*band)base=tint(base,id==='Co'||id==='Ra'?gold:q,.72)
  }
  return base
 },44)
 const s=new Skin()
 if(!fish&&!wide&&!avian&&!['Ar','Hg','Pd','Ga','CuS','Te','As','Sb'].includes(id))for(const d of two)for(let j=0;j<(soft?2:3);j++){
  quill(s,d*.35,.005-j*.098,-.045,d*(.174+.062*sin(1.23*j)),.115-.072*j,-.077,.109,j===2?patch:shade,j?patch:tint(shade,white,.67))
 }
 if(!fish&&!avian&&!wide&&!['tapir','elephant','anteater','gecko','boar','hippo','frog'].includes(rig)){
  s.oval(0,-.095,.49,soft?.043:.052,.029,.027,id==='Be'||id==='Pd'?rose:ink,0,12,8)
  s.oval(-.014,-.088,.514,.011,.006,.005,white,2)
 }
 if(s.count)s.put(g,B.paint,B.fine)
 const move=rig==='turtle'||rig==='manatee'?lowerLip(g,B,rig,shade,patch):fringe(g,B,rig,shade,q,wide?'shield':'ruff',hx)
 return ({t,j,r,pace,g:show,v,p,turn,soft,n,look})=>{
  move(t*pace,max(j,.7*show),r,v,p,turn,soft,n)
  const watch=soft*(1-v)*.46*Math.tanh(4*sin(t*pace*1.684+.71))
  set(max(r,lids(t*pace,.21+pace*.694)),r<.35&&(j>.32||show>.63||(!['tapir','anteater','elephant','mole','wolf','owl','lynx','boar'].includes(rig)&&sin(t*1.58)>-.46)),watch+turn+look,.413*j-.71*n+.18*soft*sin(3*t))
 }
}
export function fork(s,d,h,w,c,q,split=true){
 const k=[[0,0,0,.078],[d*w*.35,.21*h,0,.066],[d*w*.894,h*.47,-.068,.051],[d*w,h*.753,-.085,.035],[d*w*.85,h,-.043,.004]]
 s.stroke(k,fade(c,q),1)
 if(split)for(let i=1;i<4;i++){
  const [x,y,z]=k[i]
  s.stroke([[x,y,z,.047],[x+d*w*(i===1?-.11:.34),y+.124,z-.08,.028],[x+d*w*(i===1?-.19:.43),y+.215,z+.015,.003]],fade(c,q),1)
 }
}
