// Felines, the leaf weasel and the iron rhino have four separately planted
// feet. Front and rear anchors and the stride follow the different builds.
import {density,Skin,joint,spline,tau,PI,sat,smooth,tint,sin,cos,abs,max,min,atan2} from './sculpt.js?v=540'
import {face} from './portraits.js?v=540'
import {lids} from './hakumo.js?v=540'
import {two,cream,white,steel,amber,mask,stance,plant,fringe,tuft,flexor,haunch,pinna,plume,jewel,toes,footShadow,fade,bib} from './plumage.js?v=540'
const honey=0xffbf37,tip=0xffeda3,copper=0xad5620,silver=0xc4bac8,night=0x4a4559
function mane(parent,B,guardian){
 const layers=[]
 // Locks spring out of the nape on three nested arcs. Their tips sweep
 // sideways on the cub and trail past the shoulder on the guardian.
 for(let k=0;k<3;k++){
  const axis=joint(parent,0,0,-.098),s=new Skin()
  layers.push(axis)
  const n=k===0?14:k===1?11:9
  for(let i=0;i<n;i++){
   const a=(i+.47*k)*tau/n,x=sin(a),y=cos(a),phase=i*2.378+k*.761
   if(k>0&&y<-.68)continue
   const lean=(x<0?-1:1)*(.158+.114*cos(phase))
   const span=guardian?1.463+.249*k+.31*sin(phase)+.178*y:.545+.103*k+.094*sin(phase)
   const locks=Array.from({length:10},(_,j)=>{
    const u=j/9,flow=sin(PI*u),curve=sin((guardian?8.8:6.1)*u+phase)
    const r=.303+.353*sin(u*1.99)+.138*u+.044*k+.063*curve*flow
    const sweep=lean*sin(PI*u*1.28)+.093*curve*u
    const lift=(guardian?.164:.114)*sin(u*6.087+.5*phase)*u-(guardian?.13:.068)*u
    const w=(.143*(1-u)+.123*flow)*(.926+.112*cos(phase))
    return [x*r+y*sweep,y*r-x*sweep+lift,.133-u*span,w+.001,.635*w+.001]
   })
   const color=[0xaa5319,0xc4681e,0xdb7621][k],shine=i%3===0?0xffebb1:i%3===1?0xffb026:0xffd672
   const front=[x,y,.1]
   s.stroke(locks,(t,u)=>tint(color,shine,.146+.53*t+.26*sin(t*PI)+.115*cos(u*tau)),0,front,12,3)
   if(density()>=.47)for(const d of two){
    const strand=locks.map(([X,Y,Z,w],j)=>{
     const f=j/9,z=w*(.593+.076*sin(phase+j*.614)),lat=d*(.36*w+.057*f*f)
     return [X+x*z+y*lat,Y+y*z-x*lat,Z-.062*f, .143*w+.001]
    })
    s.stroke(strand,fade(honey,d>0?tip:cream),0,front,6,2)
   }
  }
  s.put(axis,B.paint)
 }
 const chest=new Skin()
 for(let j=-2;j<=2;j++){
   const a=j*.294,d=sin(a),z=cos(a),x=.447*d
   plume(chest,[[x*.74,-.115,.051,.072,.062],[x,-.288,.172*z,.138,.094],[1.2*x,-.473,.328*z,.139,.078],[1.08*x,-.65+.069*abs(j),.286*z,.095,.064],[x*1.11+.047,-.713+.05*abs(j),.261,.045,.031],[x*1.21,-.81+.07*abs(j),.195,.001,.001]],cream,j%2?tip:white,[d,0,z])
 }
 for(let j=-2;j<=2;j++){
  let x=.113*j,k=.099*sin(2*j)
  plume(chest,[[x*.7,.28,.239,.084,.053],[x,.48,.111,.136,.079],[x*1.31+.045,.619+k,-.102,.092,.068],[x*1.4+.082,.651+k,-.301,.061,.041],[x*1.437+.028,.561+k,-.512,.001,.001]],0xe28d19,tip,[0,1,0],0,true)
 }
 // Split forelock and curved cheek tufts sit in front of the deeper mane.
 for(const d of two)for(let i=0;i<4;i++){
  const y=.033-i*.117
  plume(chest,[[d*.293,y,.143,.051,.047],[d*.429,y-.016,.142,.105,.068],[d*.576,y-.061,.071,.093,.065],[d*.679,y-.045,-.087,.042,.047],[d*(.742+.038*sin(i)),y+.073-.04*i,-.245,.001,.001]],i%2?honey:0xd99145,tip,[0,0,1])
 }
 for(let j=-1;j<=1;j++)plume(chest,[[0,.245,.311,.041,.025],[j*.081,.393,.318,.076,.044],[j*.163,.586,.203,.081,.057],[j*.255+.029,.712,.01,.042,.035],[j*.326+.07,.739,-.207,.001,.001]],honey,tip)
 for(const d of two){
  for(let j=0;j<4;j++){
   const x=d*(.049+.074*j)
   tuft(chest,[[x,-.203,.111,.042],[x*1.36,-.37,.293,.121],[x*1.196,-.521,.327,.097],[x*1.42,-.742+.057*j,.165,.001]],cream,j%2?white:tip,[0,0,1])
  }
  // Pale inner whiskers contrast with the ochre outer tufts.
  for(let i=0;i<3;i++){
   const y=.087-.124*i
   tuft(chest,[[.307*d,y,.198,.053],[.447*d,y-.065,.208,.105],[.556*d,y-.026,.144,.074],[d*(.664-.048*i),y+.106-.101*i,.015,.001]],silver,white,[0,0,1])
  }
 }
 chest.put(parent,B.paint)
 return (t,v,wind,turn)=>layers.forEach((g,i)=>{
  g.rotation.set(.052*i+(.039+.016*i)*wind*sin(3.48*t-i*.47)+v*.113,.053*sin(2.79*t-i*.54)*wind-.133*turn,.022*sin(4.29*t-i*.68))
 })
}
function brush(parent,B,id,guardian){
 const tail=joint(parent,0,.103,guardian?-.831:-.567),S=new Skin(),leaf=id==='Cl',salt=id==='NaCl'
 if(leaf){
  // Two sides of a curled leaf, tangent to its winding midrib.
  const rib=[[0,-.082,.06],[.046,-.062,-.239],[.031,.029,-.521],[-.014,.289,-.821],
   [-.083,.579,-.987],[-.12,.894,-.951],[-.123,1.085,-.693],[-.076,1.093,-.373],[-.027,.944,-.169]]
  const mid=(t)=>spline(rib,t*8)
  const point=(t,u)=>{
   const [x,y,z]=mid(t),a=mid(max(t-.002,0)),b=mid(min(t+.002,1))
   const h=b[1]-a[1],l=b[2]-a[2],v=Math.hypot(h,l)||1
   const w=Math.pow(max(0,sin(PI*t)),.844)*(.178+.219*t),wedge=w*u
   return [x+.171*wedge-.276*abs(wedge),y-l*wedge/v,z+h*wedge/v]
  }
  S.grid(17,41,(u,t)=>{
   const f=u*2-1
   const light=.233+.245*t+.164*f+.132*sin(25*t-2*abs(f))+.077*cos(f*7)
   S.point(...point(t,f),tint(0x379273,0xedffaf,light),11,u,t)
  })
  for(const u of [-1,0,1])S.line(Array.from({length:34},(_,i)=>point(i/33,u)),u?.007:.013,u?0x409779:0xfff6bb,0,5,[1,0,0],1)
  for(const d of two)for(let i=2;i<9;i++){
   const t=i*.092
   S.line([point(t,0),point(t+.047,d*.58),point(t+.136,d*.943)],.007,0xe0f2ad,0,5,[1,0,0])
  }
  S.stroke([[0,.023,.163,.073],[0,-.073,-.005,.083],[.042,-.032,-.353,.034]],0x89b448)
 }else if(id==='Fe'){
  S.stroke([[0,.039,-.013,.072],[0,-.021,-.34,.053],[0,-.09,-.489,.029],[0,-.021,-.564,.073],[0,.031,-.608,.001]],night)
 }else{
  S.stroke([[0,.031,.094,.092],[0,.062,-.278,.054],[.077,-.102,-.663,.038],[.136,-.16,-1.072,.036],[.095,.072,-1.37,.038],[.051,.38,-1.367,.049],[0,.577,-1.184,.061]],salt?white:silver,0,[1,0,0],12,4)
  if(salt)jewel(S,0,.652,-1.15,.13,white,-.49)
  else for(let i=0;i<7;i++){
   const a=i*tau/7,x=sin(a),y=cos(a)
   plume(S,[[0,.46,-1.297,.051,.042],[.078*x,.596,-1.176+.07*y,.095,.074],[.098*x,.71,-1.09+.099*y,.083,.065],[.06*x,.852,-1.14+.08*y,.059,.043],[.034*x,.864+.079*y,-1.279,.001,.001]],copper,tip,[x,0,y])
  }
 }
 S.put(tail,B.paint,leaf?null:B.fine)
 if(id==='Na')tail.scale.z=.865
 return (t,p,v,turn,j,wind)=>{
  tail.rotation.set((leaf?.061:0)+.091*sin(t*2.15)+.23*v*sin(p*tau-.52)+.312*j,(leaf?.051:-.169)+.19*sin(t*2.7)-turn*.449,wind*.171*cos(3.2*t))
 }
}
function rhino(neck,B){
 const eyes=face(neck,B,[[-.356,0,.015,.084],[-.266,.294,.313,.113],[-.15,.396,.426,.061],[.06,.405,.423,.031],[.245,.341,.303,-.021],[.321,.168,.133,0],[.382,.001,.001,0]],'Fe',.329,-.389,0xc8bdc6,32)
 const S=new Skin()
 S.profile([[-.377,.013,.021,.396],[-.338,.175,.214,.448],[-.167,.241,.288,.482],[-.088,.224,.222,.513],[.023,.14,.142,.473],[.052,.023,.035,.415]],v=>v<.278?night:0x9d93a1,0,16,3)
 S.profile([[-.037,.146,.156,.563],[.042,.14,.141,.56],[.211,.097,.102,.578],[.496,.041,.046,.614],[.596,.001,.001,.617]],(v,a)=>v<.26?amber:cos(a)>.29?0xffeaca:0xcbac90,1,18,3)
 for(const d of two){
  S.stroke([[d*.116,.093,.445,.052],[d*.31,.161,.347,.063],[d*.433,.221,.109,.041],[d*.451,.298,.013,.002]],white,1,[0,0,1],7,2)
  S.stroke([[.18*d,.206,.036,.054],[.272*d,.368,.032,.134],[.27*d,.576,-.067,.003]],night,0,[0,0,1],8,2)
  S.oval(d*.154,-.148,.704,.03,.061,.022,night,0,10,6,-d*.4)
  S.line([[.009*d,-.312,.706],[.176*d,-.261,.623],[.228*d,-.246,.477]],.012,night)
 }
 S.put(neck,B.paint,B.fine)
 const move=fringe(neck,B,'Fe',steel,amber,'shield',.906)
 return (t,j,r,...motion)=>{move(t,j,r,...motion);eyes(max(r,lids(t)),false)}
}
function armor(s,x,y,z,w,h,l){
 // Tapered back and shoulder plates with a brass inlay along the hem.
 const rad=[1,1.043,1,.859,.556,.015],lift=[0,.071,.154,.633,.868,1]
 const shell=w>.4
 for(let i=0;i<12;i++)for(let j=0;j<5;j++){
  s.grid(2,1,(u,v)=>{
   let a=tau*(i+u)/12,r=rad[j+v],p=j===0||j===3
   const arch=shell?.198*abs(cos(a))+.083*sin(a*5):.121*cos(2*a)
   const height=lift[j+v]+arch*(1-lift[j+v])
   s.point(x+sin(a)*w*r,y+h*height,z+cos(a)*l*r,p?0xefbd62:i%3===0?0xb0a7b5:i%3===1?0x8d8299:0x766f86,p?1:0)
  })
 }
 if(shell)for(const d of two)for(let j=0;j<2;j++){
  const at=(z,a,h)=>[x+d*w*a,y+.09+h,z+.273-.433*j]
  s.stroke([[...at(.12,.44,.357),.122],[...at(.06,.684,.292),.236],[...at(-.034,.885,.117),.172],[...at(-.134,1.08,-.063),.013]],fade(steel,0xe6d7c1),1,[d,0,0],9,3)
  s.line([at(.27,.775,.189),at(.169,.994,.102),at(-.136,1.103,-.061)],.017,honey,1)
 }
}
export function walker(B,id,guardian=false){
 const lion=id==='Na',salt=id==='NaCl',leaf=id==='Cl',iron=id==='Fe',base=leaf?0xc1d76f:iron?0x766e81:salt?0xfffaec:silver
 const y=iron?.68:leaf?.621:guardian?.92:lion?.891:.677,z=iron?.754:guardian?.689:leaf?.601:.512
 const root=joint(),body=joint(root,0,y),neck=joint(body,0,iron?.157:leaf?.603:guardian?.526:lion?.594:.493,z)
 const shadow=footShadow(root,iron?.98:.71,1.193),feet=[],ears=[],coat=new Skin(),head=new Skin()
 if(lion&&!guardian)neck.scale.setScalar(.946)
 if(leaf)neck.scale.setScalar(.845)
 const eyes=iron?rhino(neck,B):mask(neck,B,guardian?'lion':id,base,white)
 const wave=lion?mane(neck,B,guardian):()=>{}
 const tail=brush(body,B,id,guardian)
 const cubes=[],collar=leaf?joint(body,0,.203,.539):null
 if(salt)for(let i=-1;i<=1;i++){
   const prop=joint(root),c=new Skin()
   c.cube(0,0,0,.11,.11,.11,0xfffded,5)
   c.put(prop,B.paint);cubes.push(prop)
 }
 const r=iron?.477:leaf?.246:guardian?.42:.331
 coat.stroke([[0,0,guardian?-1.09:-.77,.001,.001],[0,.014,guardian?-.846:-.587,r*.961,r*.827],[0,.02,guardian?-.487:-.289,r,r],[0,-.033,.038,r*.894,r*.968],[0,.041,.364,r*1.107,r*1.17],[0,.084,.56,r*.731,r*.751],[0,.121,.645,.002,.002]],(v,u)=>tint(base,white,.26*max(0,-cos(u*tau))),0,[0,1,0],24,4)
 if(iron){
  armor(coat,0,.046,.037,.581,.664,.786)
  for(let d of two){
   for(let i=-1;i<=1;i++)coat.oval(.532*d,.268,i*.271,.035,.036,.046,0xffbc68,1)
  }
 }
 else{
  coat.stroke([[0,0,.293,r],[0,.134,.395,r*1.15],[0,.364,z,.268],[0,.531,z,.196]],base,0,[0,0,1],22,4)
  if(leaf||salt)bib(coat,.136,.43,.265,cream)
  for(const d of two)ears.push(pinna(neck,B,d,guardian?'lion':id,base,0xf3ae9b,guardian?.71:salt?.728:1))
  const trim=new Skin()
  if(leaf||salt)for(let j=0;j<8;j++){
   const a=j*tau/8,x=sin(a),c=cos(a)
   if(leaf){
    trim.cube(x*.353,0,c*.358,.139,.128,.062,honey,1,a)
    trim.cube(x*.411,0,c*.411,.086,.079,.021,0xa8ec70,11,a,0,.785)
   }else{
    plume(coat,[[x*.172,.39,.408+c*.16,.052,.076],[x*.313,.232,.411+c*.293,.169,.074],[x*.44,.126,.398+c*.38,.114,.063],[x*.513,.064,.452+c*.411,.001,.001]],0x3f8440,0xb3d545,[x,0,c])
   }
  }
  if(leaf)trim.put(collar,B.paint,B.fine)
  if(salt){
   for(let j=0;j<10;j++){
    const a=j*tau/10
    head.cube(sin(a)*.509,cos(a)*.485,-.141,.131,.153,.128,0xeae7ff,5,.496,.24,-a+.3)
   }
   jewel(head,0,.336,.285,.163,white,-.47);jewel(coat,0,.087,.923,.121,white,-.218)
  }
  if(guardian){
   for(let d of two){
    for(let i=0;i<3;i++){
     const h=d*(.318+i*.031)
     coat.stroke([[h*.71,.097,.609,.001],[h,.162,.408,.042],[h*1.20,.177+i*.093,.107,.002]],0xfcb32b)
    }
   }
   head.oval(0,-.128,.382,.222,.114,.223,cream)
   head.oval(0,-.087,.599,.074,.037,.03,0x42323c)
   head.oval(0,-.263,.443,.151,.137,.093,0x6b2531)
   head.oval(0,-.331,.514,.089,.037,.071,0xee8586)
   head.oval(0,-.395,.402,.166,.059,.176,cream)
   for(const d of two)head.stroke([[.127*d,-.154,.526,.046],[.107*d,-.233,.527,.028],[.093*d,-.278,.514,.002]],white)
   for(let d of two){
    head.stroke([[0,-.168,.598,.005],[d*.132,-.177,.551,.01],[d*.196,-.173,.432,.003]],0x57343a)
    for(let i=0;i<2;i++)head.stroke([[d*.256,-.081-i*.048,.374,.007],[d*.41,-.056-i*.042,.238,.025],[d*.549,-.023-i*.05,.083,.002]],0xffd548,2)
   }
  }
 }
 if(head.count)head.put(neck,B.paint,B.fine)
 if(!iron)haunch(coat,r,r,.64,base,lion?honey:cream,leaf?'down':'silk')
 coat.put(body,B.paint,B.fine)
 for(const d of two)for(const rear of [false,true]){
  const x=d*(iron?.321:leaf?.161:guardian?.338:.238),f=rear?(guardian?-.63:-.42):.373,leg=joint(root,x,y,f),foot=joint(root,x,.112,f+.053)
  const s=new Skin(),paw=new Skin(),w=iron?.19:leaf?.101:guardian?.163:.134,h=y-.089
  s.stroke([[0,.12,0,.08],[0,.015,0,w*1.11],[0,-h*.29,rear?.059:-.023,w*1.22],[0,-h*.59,rear?-.069:-.017,w*.79],[0,-h*.964,0,w*.668],[0,-h,0,w*.462]],fade(base,iron?night:cream),0,[0,0,1],13,4)
  if(iron){
   armor(s,0,-.27,0,.251,.434,.302)
   armor(paw,0,-.112,.029,.219,.218,.259)
   for(let j=-1;j<=1;j++)paw.stroke([[j*.081,-.083,.118,.065],[j*.096,-.087,.191,.065],[j*.103,-.111,.276,.002]],night,1,[0,1,0],6,1)
  }else{
   toes(paw,0,0,0,w,white)
   if(salt)jewel(s,d*w*.98,-.164,.042,.082,white,.164)
   if(lion)for(let j=0;j<2;j++)s.stroke([[d*.067,-.275-j*.056,.089,.001],[d*w*1.12,-.14-j*.076,.005,.032],[d*w*1.01,-.039-j*.06,-.072,.001]],honey)
  }
  const flex=flexor(s.put(leg,B.paint,B.fine),h,rear,iron?0:.91)
  paw.put(foot,B.paint,B.fine)
  feet.push({d,rear,leg,foot,f,w,flex})
 }
 function animate({time:t,phase:p=0,run:v=0,joy:j=0,notice:n=0,turn=0,look=0,wind=1,calm=false,rest=0,strideLength=0,gesture=-1}){
  const bop=sin(tau*p*2),stride=iron?.167:guardian?.294:.217
  const dy=.016*sin(3.43*t)-(calm?.014:iron?.033:.05)*v*bop+.043*j-rest*y*.483
  body.position.y=y+dy
  body.rotation.set(.043*v*cos(tau*p*2)-.063*j+.076*n,leaf?.141*v*sin(tau*p):0,-turn*.123+.028*v*bop)
  neck.rotation.set((leaf?-.249:guardian?-.24:-.106)+.22*n-.156*j-.1*guardian+.037*sin(2.26*t)+.084*v*bop+.29*rest,(leaf?-.416:lion?(guardian?.142:.454):iron?.315:0)*(1-v)+.58*look+.064*sin(t*1.973),.059*sin(1.731*t)+turn*.12)
  if(guardian)neck.scale.set(.902,.945,1.009)
  const peek=smooth(0,.59,gesture)*smooth(2.87,1.92,gesture)
  if(leaf){
   collar.rotation.x=-peek*.269
   collar.scale.setScalar(.887+peek*.14)
   neck.position.y=.613+peek*.083
   neck.rotation.y+=peek*.383*sin(t*3.07)
  }
  for(let i=0;i<cubes.length;i++){
   const c=cubes[i],d=i-1,q=smooth(.45+.42*i,1+.42*i,gesture)
   c.visible=gesture>=0
   c.position.set(d*(.41-.176*q),.119,.755+(1-q)*(.116+.061*d))
   c.rotation.y=(1-q)*(.29+.62*d)
   c.scale.setScalar(smooth(0,.226,gesture)*smooth(3.21,2.78,gesture))
  }
  if(salt)neck.rotation.x+=peek*.281
  eyes(t,j,rest,v,p,turn,calm?.16:1,n);wave(t,v,wind,turn);tail(t,p,v,turn,j,wind)
  for(let i=0;i<ears.length;i++)ears[i].rotation.z=two[i]*(.182*n-.148*v+.061*sin(3*t+i)+.094*v*sin(tau*p-.56*i)+.18*max(0,sin(2.53*t+i*2))**15*(calm?0:1))
  for(const {d,rear,leg,foot,f,w,flex} of feet){
   const q=(p+(rear?.473:0)+(d>0?.5:0))%1,contact=stance(strideLength,stride,.441),rise=sat((q-contact)/(1-contact))
   const z=v*plant(q,contact,stride,strideLength)
   const align=gesture-(d<0?.35:1.15)
   const reach=salt&&!rear?.217*smooth(0,.32,align)*smooth(.977,.637,align):0
   const stamp=iron&&d<0&&!rear?.241*smooth(.13,.662,gesture)*smooth(.846,.699,gesture):0
   const up=.142*v*sin(PI*rise)+stamp
   flex(.07+.75*v*sin(PI*rise)+.29*rest+.466*reach)
   foot.position.set(leg.position.x+d*reach*.305,(iron?.112:w*.75)+up+reach*.33,f+.053+z+stamp*.54+reach+(rear?-.059:.196)*rest)
   foot.rotation.x=v*sin(PI*rise)*(.17+.295*cos(PI*rise))-.413*stamp
   leg.position.y=body.position.y
   const dh=leg.position.y-foot.position.y,dz=foot.position.z-f-.041
   leg.rotation.x=-atan2(dz,dh)
   leg.scale.y=max(.44,Math.hypot(dh,dz)/(y-.097))
  }
 }
 animate({time:0})
 return {root,animate,neck,body}
}
