// Common anatomical details. Separate surface profiles for the two cheeks,
// the backs of ears and the plate of the iris, with variable coat markings.
import {Skin,PI,tau,joint,sin,cos,abs,max,min,sat,tint,smooth,contact,density} from './sculpt.js?v=540'
import {face} from './portraits.js?v=540'
import {lids} from './hakumo.js?v=540'
export const cream=0xfff2df,white=0xfff9f2,steel=0xb5a7b7,amber=0xffba31,red=0xe3403b,umber=0x4a2433
export const two=[-1,1]
export const fade=(a,b)=>v=>tint(a,b,v)
export function mask(root,B,id,base,cheek=cream){
 const bird=['O','Au','N','NO','O3','NO2','NH3','DME','CO2'].includes(id),cat=['lion','Na','NaCl'].includes(id)
 const faceShape=[[-.37,.005,.005,.098],[-.331,.197,.216,.116],[-.262,.361,.352,.087],[-.14,.45,.423,.051],[.022,.459,.428,.005],[.18,.404,.383,-.024],[.31,.301,.307,-.045],[.396,.129,.137,-.04],[.41,.001,.001,-.04]]
 const set=face(root,B,faceShape,id==='CO2'?'bill-O':id,.402,-.415,(a,y,v)=>{
   const middle=abs(a)
   let w=smooth(1.82,1.26,middle+.42*y)
   if(id==='C'||id==='CH3OH'){
    const mask=Math.hypot((middle-.565)*.41,y-.014)
    return tint(y<-.121?cream:base,0x433244,smooth(.214,.137,mask))
   }
   if(id==='CH4')return tint(0x44303d,0xffecce,smooth(.17,.226,Math.hypot((middle-.538)*.441,y+.008)))
   if(['N','NO2','CO2','NH3'].includes(id)){
    const disk=Math.hypot((middle-.511)*.382,y-.026)
    return tint(base,cheek,max(smooth(.289,.211,disk),smooth(.014,-.124,y)*w))
   }
   if(bird||id==='Cl'||id==='H2O')w*=smooth(.04,-.032,y+.046*cos(a*5)+(bird?.079:.018))
   if(id==='H2O')w=max(w,smooth(1.47,1.11,middle)*smooth(.143,-.03,y+.084*cos(4*a)))
   if(id==='Li')w*=smooth(.32,.194,y+.095*cos(6*a))
   if(id==='NaCl')w=1
   if(cat)w*=smooth(.15,-.15,y+.028*cos(a*5))
   return tint(base,cheek,w)
 },48)
 const s=new Skin()
 for(const d of two){
  const f=bird?2:3
  for(let i=0;i<f;i++){
   const y=.076-.126*i,r=(cat?.593:bird?.543:.597)-.022*i
   s.stroke([[d*.275,y,-.06,.113,.194],[d*.403,y-.031,-.002,.104,.18],[d*r,y+.088-i*.062,-.091,.001,.002]],i===f-1&&!bird?cheek:fade(base,tint(base,white,.42)),0,[0,0,1],11,4)
  }
 }
 if(!bird){
  s.stroke([[0,-.093,.48,.008,.005],[0,-.079,.489,cat?.057:.04,.02],[0,-.101,.502,cat?.042:.024,.017],[0,-.125,.496,.002,.004]],0x562737,0,[0,0,1],13,3)
  s.oval(-.008,-.083,.513,.014,.005,.004,0xffbc9d,2)
 }
 s.put(root,B.paint,B.fine)
 const move=fringe(root,B,id,base,cheek)
 return (t,j,b=0,v,p,turn,soft,n)=>{
  move(t,j,b,v,p,turn,soft,n)
  const watch=(soft??1)*(1-(v||0))*.46*Math.tanh(4*sin(t*1.437+.31))
  set(max(b,lids(t,.72)),b<.38&&(j>.42||(!['Na','lion','CO','Ag','Pt'].includes(id)&&sin(t*1.62)>-.62)),watch+(turn||0),.451*j-.715*(n||0))
 }
}
// A shaped rim curves forward. Pink pinnae are recessed along the midline.
export function pinna(parent,B,d,id,coat,inner,length=1){
 const ear=joint(parent,.287*d,.212,-.067),flap=new Skin()
 const round=id==='Na'||id==='Cl',tall=id==='K',tip=id==='NaCl'
 const h=length*(round?.388:tall?.748:.526),span=round?.173:tall?.164:.188
 const quality=density()
 flap.grid(quality>.65?26:quality>.44?20:14,quality>.65?18:quality>.44?14:9,(u,v)=>{
  const q=sin(tau*u),z=cos(tau*u),a=v*PI
  const w=span*(round?Math.pow(max(0,sin(a*.81+.59)),.48):sin(a*.75+.78)*(.93+.08*sin(4*a)))
  const x=v*(round?.14:tall?.214:.373)
  const inside=z>.52&&v<.881&&v>.126
  const color=inside?tint(0x86404c,inner,sat(.21+.97*v+.14*q)):
   tip&&v>.62?amber:tint(coat,white,.15+v*.54)
  flap.point(d*(x+q*w),v*h-.58*q*w,z*w*.514-.063*v-(inside?.039*(z-.25):0),color)
 },true,d<0)
 // curl the leading edge back around the recessed ear
 if(quality>.44){
  const lip=[]
  for(let j=0;j<7;j++){
   const v=.135+j*.122,a=v*PI,w=span*(round?Math.pow(max(0,sin(a*.81+.59)),.48):sin(a*.75+.78)*(.93+.08*sin(4*a)))
   const x=v*(round?.14:tall?.214:.373)
   lip.push([d*(x-.719*w),h*v+.417*w,w*.351-.063*v,.006+.019*sin(PI*j/6)])
  }
  flap.stroke(lip,fade(tint(coat,inner,.26),cream),0,[0,0,1],7,2)
 }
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
   const rib=p.map(([x,y,z,w,h=w],i)=>[x+front[0]*h,y+front[1]*h,z+front[2]*h, i===p.length-1?.0001:.006])
   s.stroke(rib,0xffc16c,0,front,5,3)
 }
}
// Splayed guard hairs go into the same skin as their parent lock.
// The ridge and the two tips differ in length and bend with the coat.
export function tuft(s,p,c,q,front=[0,0,1]){
 const [a,b,d,e]=p
 s.stroke(p,fade(c,q),0,front,11,4)
 if(density()<.47)return
 const dx=e[0]-a[0],dy=e[1]-a[1],dz=e[2]-a[2]
 let x=dy*front[2]-dz*front[1],y=dz*front[0]-dx*front[2],z=dx*front[1]-dy*front[0]
 const h=Math.hypot(x,y,z)
 if(h<.001)return
 x/=h;y/=h;z/=h
 for(const side of two){
  const point=(v,n,w,len,r)=>{
   const u=side*n*b[3],f=w*(v[4]??v[3])
   return [v[0]+x*u+dx*len+front[0]*f,v[1]+y*u+dy*len+front[1]*f,v[2]+z*u+dz*len+front[2]*f,max(.0003,b[3]*r)]
  }
  const tip=side>0?-.085:.045
  s.stroke([point(a,.12,.21,0,.053),point(b,.547,.683,0,.196),point(d,.524,.731,tip,.142),point(e,.451,0,tip,.002)],fade(tint(c,q,.27),side===1?q:tint(white,q,.46)),0,front,6,3)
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

// A pair of lobes under the eye line. The pivot sits inside the jaw so
// opening the fan never pulls the roots out of the skull.
const forms={
 feather:'O Au N NH3 O3 P PH3 NO NO2 swift penguin crane rail finch peacock puffin crow owl hummer falcon toucan dove rooster',
 fin:'H2O H2CO3 H2SO4 C2H5OH manatee whale angel dolphin eel marlin seal seahorse fish dragon sunfish ray rover octopus',
 shield:'Fe stag hermit crab beetle trilobite ant pill turtle scales saurian gecko',
 feeler:'He SO3 butterfly moth snail slug strider bagworm leaf dragonfly clam',
 whisker:'Li K Cl Cl2 C CH3OH CH4 CaO mouse hamster squirrel jerboa bunny coati otter ferret mole glider panda',
 mane:'Na NaCl lion lynx fox wolf horse goat bison sheep lamb Mg MgO'
}
const types=new Map(Object.entries(forms).flatMap(([type,keys])=>keys.split(' ').map(k=>[k,type])))
export function fringe(head,B,id,c,accent,defaultType='ruff',width=1){
 const type=types.get(id)||defaultType,near=density()>=.47
 // At distance these details would be smaller than a pixel.
 if(!near)return ()=>{}
 const s=new Skin(),pivot=joint(head,0,-.128,.154)
 pivot.name='fringe/'+type
 const snow=tint(c,white,.8),rim=tint(accent,white,.32),shadow=tint(c,0x532341,.17)
 const shell=type==='shield',aquatic=type==='fin',avian=type==='feather',soft=type==='whisker'
 const long=type==='mane',sensitive=type==='feeler'
 const broad=long||id==='wolf'||id==='lynx'
 const sleek=['H2O','seal','manatee','whale','dolphin','otter'].includes(id)
 const spread=width*(shell?.982:avian?.916:sleek?.935:soft?.956:1)
 for(const d of two){
  const stroke=(p,start,end,kind=0,segments=8)=>s.stroke(p.map(([x,...pt])=>[d*x,...pt]),fade(start,end),kind,[d*.36,0,1],segments,3)
  if(sensitive){
   // Curled labial palps carry light dots at their tips.
   for(let i=0;i<2;i++){
    const x=.54-i*.095,y=-.035-i*.126
    stroke([[.245,-.054,.108,.037],[.379,-.087,.185,.037],[x,y,.114,.014],[x+.025,y+.071,.082,.008]],shadow,rim,1)
    s.oval(d*(x+.022),y+.071,.082,.035,.046,.036,i?rim:snow,1,9,6)
   }
  }else if(shell){
   for(let i=0;i<3;i++){
    const x=.533-.036*i,y=.093-i*.102,z=.026-.025*i
    stroke([[.289,y,.073,.046,.031],[.402,y-.02,.098,.084,.088],[x,y+.035,z,.049,.05],[x+.029,y+.073,z-.136,.001,.002]],shadow,i===1?accent:c,1,7)
    stroke([[.366,y-.074,.142,.012],[.449,y-.051,.135,.018],[x,y+.015,z+.05,.002]],rim,snow,1,6)
   }
  }else if(aquatic||avian){
   const count=avian?4:3
   for(let i=0;i<count;i++){
    const y=(avian?.028:.038)-i*.064,x=(avian?.607:sleek?.594:.644)-i*.032,lift=(avian?.153:sleek?.131:.243)-i*(avian?.067:sleek?.111:.182)
    stroke([[.287,y,.081,.035,.032],[.433,y-.024,.099,.065,.054],[x-.052,y+lift*.44,.015,.047,.031],[x,y+lift,-.171,.001,.001]],i?c:shadow,i===1?accent:snow,avian?0:11)
    if(!avian||!i)stroke([[.391,y-.018,.137,.008],[.472,y+lift*.14,.094,.011],[x-.016,y+lift*.72,-.057,.002]],rim,white,1,5)
   }
  }else{
   const n=long?4:3
   for(let i=0;i<n;i++){
    const y=(broad?-.014:.018)-i*.064,x=(long?.628:soft?.558:.56)-i*.031,v=.082-.091*i
    if(density()>=.47)for(const j of [-1,1]){
     const curl=.033*j+.012*sin(5*i+d)
     stroke([[.326,y,.112,.028],[.403,y-.023+curl,.149,.033],[x-.06,y+v*.41+curl,.094,.017],[x+.024*j,y+v+curl,-.043,.001]],i?c:shadow,j>0?snow:rim,0,6)
    }
    stroke([[.276,y,.068,.061,.058],[.384,y-.034,.108,.087,.064],[x-.076,y+v*.33,.028,.056,.046],[x,y+v,-.053,.001,.001]],i===0?shadow:i===1?c:snow,i===0?rim:white)
   }
   if(soft)for(let i=0;i<2;i++){
    const y=-.065-.04*i
    stroke([[.199,y,.289,.006],[.359,y+.019,.244,.008],[.498,y+.036-i*.063,.17,.006],[.607-i*.046,y+.084-i*.151,.08,.001]],tint(c,0x724752,.33),cream,0,5)
   }
   if(long)for(let i=0;i<3;i++){
    const x=.051+.109*i
    stroke([[x,-.106,.086,.059,.039],[x*1.19,-.197,.131,.097,.086],[x*1.53,-.291,.073,.073,.049],[x*1.77,-.46+i*.062,.011,.002,.002]],rim,i===1?c:snow)
   }
  }
 }
 s.put(pivot,B.paint)
 const rate=aquatic?4.3:sensitive?5.6:avian?3.6:2.7
 return (t,j,r,v=0,p=0,turn=0,softness=1,n=0)=>{
  const beat=sin(rate*t-.37)*softness,lag=sin(tau*p-.76)*v,alert=(.15*n+.24*j-.14*r)
  const flex=shell?.33:aquatic?1.36:sensitive?1.17:1
  pivot.rotation.set(flex*(.075*beat+.146*lag-.169*v+alert),-.072*turn*flex,.024*beat*flex)
  pivot.scale.set(spread*(1+flex*(.016*beat+.032*lag+.38*alert)),1+.08*j-.061*r,1)
 }
}

// Linear contact in world space and an eased return in the air. Keep the
// contact interval inside each animal's range instead of stretching a leg.
export function stance(distance,reach,limit=.46){
 return distance>0?min(limit,2*reach/distance):limit
}
export function plant(q,contact,reach,distance){
 const span=distance>0?distance*contact:2*reach
 return span*(q<contact?.5-q/contact:smooth(contact,1,q)-.5)
}


// Local arcs for the stifle and the elbow. Apply these only to a nearby
// animal's soft limb, never to armour or the separate pad on the floor.
// Precompute the arc and slope in bind space. Reuse the vertex buffers,
// with inverse-transpose normals for the shear along Z.
export function flexor(mesh,length,rear,extent=1){
 if(density()<.47||!extent)return ()=>{}
 const {position:p,normal:n}=mesh.geometry.attributes
 const xyz=p.array,ns=n.array,rows=[],scale=n.normalized?32767:1
 const bend=length*(rear?.315:-.259)*extent
 for(let k=0;k<xyz.length;k+=3){
  const q=-xyz[k+1]/length
  if(q<=0||q>=1)continue
  const a=PI*q,h=sin(a),bias=1+.5*cos(a)
  const delta=bend*h*h*bias,slope=-PI*bend*h*(2*cos(a)*bias-.5*h*h)/length
  rows.push(k,xyz[k+2],delta,slope,ns[k]/scale,ns[k+1]/scale,ns[k+2]/scale)
 }
 const data=new Float32Array(rows)
 let last=-1
 return lift=>{
  if(abs(last-lift)<.002)return
  last=lift
  for(let i=0;i<data.length;i+=7){
   const k=data[i],x=data[i+4],z=data[i+6],y=data[i+5]-z*data[i+3]*lift
   const f=scale/Math.sqrt(x*x+y*y+z*z||1)
   xyz[k+2]=data[i+1]+data[i+2]*lift
   ns[k]=Math.round(f*x);ns[k+1]=Math.round(f*y);ns[k+2]=Math.round(f*z)
  }
  p.needsUpdate=n.needsUpdate=true
 }
}

// Lock roots lie just below the torso. The light catches the narrow
// raised tips, with the longest locks swept towards the rump.
export function haunch(s,w,h,l,c,tip,style){
 if(density()<.47)return
 const hoof=style==='hoof',light=style==='silk',down=style==='down',plate=style==='plate'
 const count=plate?3:hoof?2:down?5:4
 for(const d of two)for(let i=0;i<count;i++){
  const v=i/(count-1),y=h*(.55-.81*v),z=l*(.21-.24*v),span=1.033-.34*(y/h)**2
  const curl=light?.34:down?.23:hoof?.172:.268
  const pt=(X,Y,Z,R,D)=>[d*X*w,y+Y*h,z+Z*l,R*h,D*w]
  const path=[pt(.728,.044,.157,.116,.054),pt(span,-.076,-.117,.19,.106),
   pt(span+curl*.264,-.137,-.394,.132,.088),pt(span+curl*.42,plate?-.083:-.295+.115*cos(2*i),-.634-.128*v,.002,.001)]
  const base=tint(c,tip,.137+.17*v)
  s.stroke(path,fade(base,tint(c,tip,plate&&i===1?.85:light?.624:.382)),plate?1:0,[d,0,0],8,3)
  if(plate||hoof||down&&i%2===0){
   s.stroke([pt(.911,-.037,-.039,.014,.014),pt(span+.112,-.084,-.176,.026,.018),
    pt(span+.17,-.134,-.42,.012,.011),pt(span+.135,-.144,-.55,.001,.001)],fade(tip,cream),plate?1:0,[d,0,0],6,2)
  }
 }
}
