// Felines, the leaf weasel and the iron rhino have four separately planted
// feet. Front and rear anchors and the stride follow the different builds.
import {density,Skin,joint,tau,PI,sat,smooth,tint,sin,cos,abs,max,min,atan2} from './sculpt.js?v=530'
import {face} from './portraits.js?v=530'
import {lids} from './hakumo.js?v=530'
import {two,cream,white,steel,amber,mask,stance,plant,fringe,flexor,haunch,pinna,plume,jewel,toes,footShadow,fade,bib} from './plumage.js?v=530'
const honey=0xffbf37,tip=0xffeda3,copper=0xad5620,silver=0xc4bac8,night=0x4a4559
function mane(parent,B,guardian){
 const layers=[]
 for(let k=0;k<3;k++){
   const axis=joint(parent,0,.024,-.146),s=new Skin()
   layers.push(axis)
   const count=k===0?15:11
   for(let i=0;i<count;i++){
    const a=(i+k*.36)*tau/count,x=sin(a),y=cos(a),bias=sin(i*7+k*4)
    if(y<-.45&&k>0)continue
    if(k>0&&!guardian&&y<-.14)continue
    const reach=guardian?(1.43+.4*bias+.39*y+.29*k):(.706+.19*bias+.164*k)
    const r=.612+.064*k-.061*bias
    const lock=(r0,z,w,u,lift=0)=>[x*r0+y*u,y*r0-x*u+lift,z,w,w*.61]
    const front=[x,y,.14],start=k===1?0xb25a16:k===0?0xffd976:0xf69a17
    plume(s,[lock(.24,.121,.11,0),lock(.468,.031,.176,.022),lock(.562,-.178,.174,.033),
      lock(r,-reach*.446,.124,.112,-.05*k),
      lock(r*.976,-reach*.714,.077,.18,-.15+.084*bias),
      lock(r*1.006,-reach*.895,.044,.13,-.141+.078*bias),
      lock(r*1.123,-reach,.0001,.052,(guardian?-.11:-.021)+.108*bias)],start,i%3===0?tip:i%3===1?0xffa81d:0xffcf6a,front,0,k===0)
    if(density()>=.47)for(const d of [-1,1]){
     const flick=.074*d+.036*bias
     s.stroke([lock(.368,.055,.032,.057+d*.057),lock(.588,-.154,.049,.036+flick),
       lock(r+.046,-reach*.438,.041,.123+flick,-.041*k),
       lock(r+.061,-reach*.688,.025,.165+flick,-.144+.084*bias),
       lock(r*1.17,-reach*.932,.001,.054+flick,-.074+.141*bias)],fade(start,d===1?tip:cream),0,front,6,3)
    }
   }
   if(guardian&&k===1)for(let i=0;i<9;i++){
    const a=(i-4)*.423,x=sin(a),y=cos(a),r=.65+.065*cos(7*a)
    const curve=(u,w)=>[x*(r+.099*u)+.06*sin(6*u+i),y*r+.086*sin(5*u+i)-.071*u,-.12-u*(1.66+.52*y+.13*sin(i*5)),w]
    s.stroke([curve(0,.003),curve(.28,.031),curve(.65,.022),curve(.88,.013),curve(1,.0001)],fade(0xe88815,0xffed9c),1,[x,y,0],6,3)
   }
   s.put(axis,B.paint,k===0?B.fine:null)
 }
 const chest=new Skin()
 for(let j=-3;j<=3;j++){
   const a=j*.294,d=sin(a),z=cos(a),x=.447*d
   plume(chest,[[x*.74,-.115,.051,.072,.062],[x,-.288,.172*z,.138,.094],[1.2*x,-.518,.228*z,.169,.108],[1.019*x,-.775+.086*abs(j),.149*z,.111,.062],[x*1.13+.029,-.943+.073*abs(j),-.035,.049,.031],[x*1.32,-1.049+.064*abs(j),-.201,.001,.001]],j%3===0?0xfff1ce:honey,j%3===0?white:tip,[d,0,z],0,j%3!==0)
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
 chest.put(parent,B.paint,B.fine)
 return (t,v,wind,turn)=>layers.forEach((g,i)=>{
  g.rotation.set(.052*i+(.039+.016*i)*wind*sin(3.48*t-i*.47)+v*.113,.053*sin(2.79*t-i*.54)*wind-.133*turn,.022*sin(4.29*t-i*.68))
 })
}
function brush(parent,B,id,guardian){
 const tail=joint(parent,0,.103,guardian?-.831:-.567),S=new Skin(),leaf=id==='Cl',salt=id==='NaCl'
 if(leaf){
  for(let j=-1;j<=1;j++){
   const x=j*.052,b=j*.043
   const stem=(v,q)=>[x*sin(PI*v)+.067*sin(v*5.4)+q*.068*sin(v*PI),-.111+v*1.25+b*sin(v*PI)+q*.088*sin(v*PI),-.013-1.037*sin(v*2.59)-.19*sin(v*4.88)+q*.492*sin(v*PI)]
   S.grid(15,22,(u,v)=>{
    const [a,h,z]=stem(v,2*u-1)
    S.point(a,h+.115*sin(PI*u)*sin(PI*v),z,tint(0x439578,0xd9eb99,.21+.4*u+.25*v+.093*cos(40*v-abs(u-.5)*2)),11,u,v)
   })
   const vein=Array.from({length:10},(_,i)=>{let q=stem(i/9,0);q[1]+=.119*sin(PI*i/9);return q})
   S.line(vein,.009,0xfff6a2,2,5,[1,0,0])
   if(j===1)for(let i=1;i<8;i++)for(let d of two)S.line([vein[i],stem((i+.63)/9,d*.95)],.008,0xe2ffad,2,5)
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
 return (t,p,v,turn,j,wind)=>{
  tail.rotation.set((leaf?-.027:0)+.091*sin(t*2.15)+.23*v*sin(p*tau-.52)+.312*j,(leaf?-.42:-.36)+.19*sin(t*2.7)-turn*.449,wind*.171*cos(3.2*t))
 }
}
function rhino(neck,B){
 const eyes=face(neck,B,[[-.356,0,.015,.084],[-.266,.294,.313,.113],[-.15,.396,.426,.061],[.06,.405,.423,.031],[.245,.341,.303,-.021],[.321,.168,.133,0],[.382,.001,.001,0]],'Fe',.329,-.389,0xc8bdc6,32)
 const S=new Skin()
 S.profile([[-.377,.013,.021,.396],[-.338,.175,.214,.448],[-.167,.241,.288,.482],[-.088,.224,.222,.513],[.023,.14,.142,.473],[.052,.023,.035,.415]],v=>v<.278?night:0x9d93a1,0,9,1)
 S.profile([[-.037,.146,.156,.563],[.042,.14,.141,.56],[.211,.097,.102,.578],[.496,.041,.046,.614],[.596,.001,.001,.617]],(v,a)=>v<.26?amber:cos(a)>.29?0xffeaca:0xcbac90,1,9,1)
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
 const rad=[1,1.043,1,.878,.634,.05],lift=[0,.065,.15,.729,.878,1]
 for(let i=0;i<9;i++)for(let j=0;j<5;j++){
  s.grid(2,1,(u,v)=>{
   let a=tau*(i+u)/9,r=rad[j+v],p=(j===0||j===3)
   s.point(x+sin(a)*w*r,y+lift[j+v]*h,z+cos(a)*l*r,p?0xe6aa50:i%2?0xbcb5c3:0x948ea4,p?1:0)
  })
 }
}
export function walker(B,id,guardian=false){
 const lion=id==='Na',salt=id==='NaCl',leaf=id==='Cl',iron=id==='Fe',base=leaf?0xc1d76f:iron?0x766e81:salt?0xfffaec:silver
 const y=iron?.639:leaf?.517:guardian?.92:lion?.798:.677,z=iron?.632:guardian?.689:leaf?.619:.491
 const root=joint(),body=joint(root,0,y),neck=joint(body,0,iron?.082:leaf?.603:guardian?.526:lion?.576:.493,z)
 const shadow=footShadow(root,iron?.98:.71,1.193),feet=[],ears=[],coat=new Skin(),head=new Skin()
 if(lion&&!guardian)neck.scale.setScalar(.9)
 if(leaf)neck.scale.setScalar(.845)
 const eyes=iron?rhino(neck,B):mask(neck,B,guardian?'lion':id,base,white)
 const wave=lion?mane(neck,B,guardian):()=>{}
 const tail=brush(body,B,id,guardian)
 const cubes=[],collar=leaf?joint(body,0,.255,.539):null
 if(salt)for(let i=-1;i<=1;i++){
   const prop=joint(root),c=new Skin()
   c.cube(0,0,0,.11,.11,.11,0xfffded,5)
   c.put(prop,B.paint);cubes.push(prop)
 }
 const r=iron?.493:leaf?.246:guardian?.42:.304
 coat.stroke([[0,0,guardian?-1.09:-.77,.001,.001],[0,.014,guardian?-.846:-.587,r*.961,r*.827],[0,.02,guardian?-.487:-.289,r,r],[0,-.033,.038,r*.894,r*.968],[0,.041,.364,r*1.107,r*1.17],[0,.084,.56,r*.731,r*.751],[0,.121,.645,.002,.002]],(v,u)=>tint(base,white,.26*max(0,-cos(u*tau))),0,[0,1,0],24,4)
 if(iron){
  armor(coat,0,.087,.037,.598,.533,.836)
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
  const x=d*(iron?.321:leaf?.161:guardian?.303:.217),f=rear?(guardian?-.63:-.42):.373,leg=joint(root,x,y,f),foot=joint(root,x,.112,f+.053)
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
  neck.rotation.set((leaf?-.246:-.101)+.22*n-.156*j-.1*guardian+.037*sin(2.26*t)+.084*v*bop+.29*rest,(leaf?.354:lion?.16:0)*(1-v)+.58*look+.064*sin(t*1.973),.059*sin(1.731*t)+turn*.12)
  if(guardian)neck.scale.set(.902,.945,1.009)
  const peek=smooth(0,.59,gesture)*smooth(2.87,1.92,gesture)
  if(leaf){
   collar.rotation.x=-peek*.269
   collar.scale.setScalar(1+peek*.14)
   neck.position.y=.488+peek*.147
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
