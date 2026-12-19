import {T,V,PI,tau,joint,contact,Skin,sin,cos,abs,max,min,sqrt,tint,mix,sat,smooth} from './sculpt.js?v=450'
import {face} from './portraits.js?v=450'
import {lids} from './hakumo.js?v=450'
const skin=0xffd5b3,ear=0xe09a7a,hair=0x64352c,deep=0x3e2130,rust=0x834130,gold=0xedaf51,brass=0xae692b
const wine=0x822838,red=0xd13e3e,boots=0x603331,leather=0x72362b,welt=0x381f28,linen=0xffebbc,coat=0xe8c194
const teal=0x0a797a,pond=0x155565,night=0x273249,pants=0x454050
function hairstyle(B,head,c){
 const id=c?.id||0,hair=c?.hair||0x64352c,rust=c?.tip||0x834130,deep=c?.deep||0x3e2130
 const shape=[[-.485,.015,.019,.19],[-.446,.135,.146,.152],[-.362,.259,.248,.11],[-.238,.354,.338,.061],[-.084,.404,.403,.02],[.11,.427,.421,.002],[.269,.386,.369,-.012],[.413,.29,.29,-.021],[.49,.107,.135,0],[.507,0,0,0]]
 const eyes=face(head,B,shape,id?'mio'+id:'mio',.432,-.572,skin)
 const h=new Skin()
 h.oval(0,.108,-.055,.47,.471,.451,hair,8,32,20)
 // The back of the bob follows the nape. Separate strands frame the cheeks.
 for(let i=0;i<20;i++){
   const a=1.106+i*(tau-2.212)/19,x=sin(a),z=cos(a),u=sin(3.12*i+.6),k=.028*u
   const lock=(r,y,w,bend=0,t=.1)=>[x*r+z*bend,id===3&&y<.237?.209+(y-.209)*.576:y,z*r-x*bend-.034,w,t]
   h.stroke([lock(.014,.563,.048,0,.036),lock(.282,.483,.107,-.036),lock(.416,.278,.121,.012),lock(.439+k,.038,.132,.046),lock(.429+k,-.194+k,.111,.008),lock(.376+k,-.333+u*.05,.077,-.044,.066),lock(.412+.093*u,-.446+k*2,0,-.113,.001)],id?(i%3===1?rust:i%3===2?deep:hair):i%3===1?0x77402e:i%3===2?0x6b342b:hair,8,[x,0,z],12,3)
   if(i%3===0)h.stroke([lock(.466,.24,.002),lock(.543,.057,.008,.062,.007),lock(.544,-.162,.015,.094,.012),lock(.553,-.301,.007,.012,.004),lock(.471,-.372,.001,-.136,.001)],rust,8,[x,0,z],7,3)
 }
 for(let d of [-1,1]){
  h.oval(.387*d,-.137,.026,.072,.123,.057,skin)
  h.oval(.423*d,-.145,.074,.024,.072,.014,ear)
  h.oval(.415*d,-.239,.08,.023,.031,.02,gold,1)
  // Flyaway in front of the ear.
  if(id===3)continue
  h.stroke([[.31*d,.289,.14,.12],[.387*d,.098,.216,.096],[.397*d,-.112,.216,.059],[.376*d,-.249,.239,.035],[.388*d,-.35,.232,.013],[.409*d,-.354,.22,.001]],hair,8)
  h.stroke([[.389*d,.148,.217,.032],[.402*d,.04,.269,.028],[.361*d,-.13,.288,.011],[.399*d,-.237,.293,.001]],rust,8)
 }
 // Swept, asymmetric bangs with lifted ends, tips cut clear of the eye line.
 const fringe=[
 [[-.09,.51,.11,.074],[-.265,.379,.197,.136],[-.361,.21,.248,.11],[-.398,.06,.248,.064],[-.409,-.052,.245,0]],
 [[.069,.543,.177,.09],[-.113,.398,.299,.181],[-.264,.237,.33,.131],[-.367,.138,.277,.082],[-.442,.091,.224,.001]],
 [[.099,.523,.184,.047],[-.015,.412,.334,.149],[-.146,.239,.394,.134],[-.286,.137,.366,.064],[-.385,.066,.324,0]],
 [[.046,.555,.108,.05],[.11,.42,.323,.159],[.074,.262,.426,.123],[-.029,.134,.447,.066],[-.133,.063,.439,.001]],
 [[.183,.489,.233,.084],[.222,.357,.352,.116],[.192,.211,.394,.094],[.114,.132,.428,.039],[.066,.102,.44,.001]],
 [[.188,.485,.22,.079],[.305,.359,.281,.099],[.345,.198,.313,.091],[.344,.088,.294,.054],[.302,.016,.307,.001]]
 ]
 fringe.forEach((r,i)=>h.stroke(r.map(a=>[...a,a[3]*.53]),id?(i%2?hair:rust):i%2?0x70392c:0x7b422e,8,[0,0,1],12,4))
 h.stroke([[.05,.52,.05,.031],[-.116,.625,.097,.027],[-.225,.613,.114,.016],[-.282,.569,.142,.001]],hair,8)
 if(id)h.stroke([[0,-.121,.431,.004],[0,-.164,.438,.019],[0,-.197,.422,.027],[0,-.21,.415,.001]],skin)
 else{
  // A small tapered bridge follows the face in profile.
  h.stroke([[0,-.13,.411,.002],[0,-.164,.425,.008],[0,-.185,.428,.008],[0,-.199,.411,.003]],0xdd8f78,2)
  for(const d of [-1,1]){
   h.stroke([[.21*d,.434,.201,.041],[.344*d,.261,.315,.052],[.386*d,.144,.29,.033],[.373*d,.032,.311,.018],[.345*d,-.042,.324,.001]],hair,8)
   h.stroke([[.352*d,.125,.299,.012],[.387*d,-.02,.268,.016],[.387*d,-.119,.294,.006],[.367*d,-.172,.315,.001]],rust,8)
   h.stroke([[.388*d,.01,.243,.018],[.41*d,-.123,.184,.025],[.409*d,-.286,.196,.014],[.361*d,-.368,.233,.001]],hair,8)
  }
 }
 if(!id||id===3||id===4){
 const glasses=joint(head,0,.39,.376);glasses.rotation.x=-.57
 if(!id){glasses.position.set(0,.449,.329);glasses.scale.setScalar(.885);glasses.rotation.x=-.742}
 const g=new Skin()
 g.cube(0,0,0,.074,.022,.032,brass,1)
 for(let d of [-1,1]){
  h.line([[d*.286,.373,.341],[d*.432,.3,.188],[d*.487,.256,-.035],[d*.4,.227,-.29],[d*.18,.235,-.47],[0,.227,-.5]],.053,boots,0,9,[0,1,0],4)
  h.cube(d*.427,.29,.216,.044,.063,.069,gold,1,-.37*d,-.23,0)
  const l=joint(glasses,d*.185,-.016,0);l.rotation.y=d*.326
  const ring=new Skin()
  ring.oval(0,0,0,.187,.179,.091,welt)
  ring.hoop(0,0,.057,.149,.149,.033,brass,1,32)
  ring.oval(0,0,.063,.146,.146,.061,0x76a4bb,4,24,16)
  ring.hoop(0,0,.085,.142,.142,.016,gold,1,32)
  ring.stroke([[-.112,.047,.104,.001],[-.073,.098,.104,.011],[-.017,.119,.103,.001]],linen,2)
  ring.put(l,B.paint,B.fine)
 }
 g.put(glasses,B.paint,B.fine)
 }
 if(!id)
 for(let i=0;i<2;i++){
  let x=-.462-.031*i,y=.166-.096*i,z=.277-.064*i
  h.cube(x,y,z,.046,.046,.046,0x4c77d7,5,-.76,.47,.13+i*.6)
 }
 h.put(head,B.paint,B.fine)
 const hairMotion=c?.head(B,head)
 // The short outer layers follow the wind a little later than the cape.
 const layers=[]
 if(id!==3)for(const d of [-1,1]){
   const hinge=joint(head,.344*d,.16,-.156),locks=new Skin()
   for(let i=0;i<5;i++){
     const a=i/4,k=sin(i*3.93),w=(id?.026:.043)+.018*(i%2)
     const y=.121-a*.52,z=-.445-.139*sin(a*PI)-.055*k-(id?0:.059)
     const lock=[[.014*d,y*.39,.145,w*.34,w*.21],[.118*d,y*.59,.035,w,w*.51],
       [(.161+.021*k)*d,y*.79-.052,z*.32,w*1.31,w*.56],[(.107+.041*k)*d,y-.009,z*.74,w*.66,w*.32],
       [(.052+.072*k)*d,y+.089+.046*k,z,.001,.001]]
     locks.stroke(lock,i%2?rust:hair,8,[0,1,0],9,4)
   }
   if(!id){
    for(let i=0;i<4;i++){
     const y=-.159-.098*i,z=-.598+.099*cos(i*1.94),x=d*(.152+.026*sin(2*i))
     locks.stroke([[.025*d,.183,.151,.014,.008],[x,.139-.066*i,.012,.052,.036],
      [x*1.28,y-.086,z*.411,.073,.04],[x*.974,y-.091,z*.831,.044,.022],
      [x*.51,y+.016,z,.011,.006],[x*.43,y-.014,z-.026,.0001,.0001]],i%2?hair:rust,8,[0,1,0],9,4)
    }
   }
   locks.put(hinge,B.paint,B.fine);layers.push(hinge)
 }
 return (t,wind,joy,n,stage)=>{
   if(!id)eyes(lids(t,1.26),joy>.23)
   else{
    const thought=stage>.3&&stage<1.12,surprise=stage>=1.12&&stage<1.82,relief=stage>3.56&&stage<4.32
    eyes(relief?1:thought?.37:lids(t,1.26),surprise?2:thought?3:relief?0:joy>.23?1:0)
    hairMotion?.(t,wind,n)
   }
   layers.forEach((r,i)=>{
     r.rotation.x=(id?-.056:-.587)+.12*wind*sin(t*2.936-.91-i*.53)
     r.rotation.y=(i?1:-1)*(.086+.128*wind*cos(t*2.766-i*.48))
   })
 }
}
function clothes(B,body,c){
 const teal=c?.coat||0x0a797a,pond=c?.shade||0x155565,linen=c?.shirt||0xffebbc,red=c?.tie||0xd13e3e
 const tunic=new Skin(),cape=joint(body,0,1.077,-.11),C=new Skin()
 tunic.profile([[-.144,.392,.269,0],[-.099,.388,.274,0],[.265,.274,.213,0],[.482,.286,.219,.018],[.753,.368,.278,.025],[.972,.393,.223,.002],[1.101,.166,.147,0]],(v)=>v<.29?pants:linen)
 tunic.profile([[1,.161,.148,0],[1.13,.141,.133,0],[1.372,.14,.133,.025]],skin)
 tunic.profile([[.072,.35,.251,0],[.095,.352,.252,0],[.221,.332,.234,0],[.237,.33,.231,0]],boots)
 tunic.cube(0,.144,.253,.092,.063,.021,gold,1)
 tunic.cube(0,.144,.27,.059,.033,.012,leather)
 tunic.line([[0,.233,.244],[0,.506,.249],[0,.759,.305],[0,.87,.281]],.009,coat)
 for(let i=0;i<4;i++)tunic.oval(.036,.327+.142*i,.241+.022*i,.026,.028,.017,gold,1)
 for(let d of [-1,1]){
  tunic.stroke([[d*.136,1.087,.072,.073],[d*.156,1.001,.176,.129],[d*.172,.841,.266,.001]],0xffebc9)
  tunic.stroke([[d*.31,.965,.122,.087,.038],[d*.262,.775,.245,.056,.023],[d*.209,.493,.18,.031,.02],[d*.176,.204,.188,.036,.015]],teal)
 }
 // Half-circle cape and a double row of braid along the scalloped hem.
 C.grid(58,33,(u,v)=>{
   let a=.491+u*(tau-.982),f=cos(a),r=.228+(.47+.045*sin(a*8))*v
   const y=.12-.165*v-(.687-.35*f)*v*v,w=.04+.05*v
   C.point(sin(a)*r,y+.045*cos(a*7)*v,.12+f*(r-.041)-.225*v*v,v>.958||abs(v-.837)<.016?gold:tint(pond,teal,.48+.4*sin(a*8)),0,0,0,w)
 },false,true)
 C.put(cape,B.paint,B.fine)
 for(let i=0;i<3;i++)tunic.oval(0,1.045-i*.081,-.227-i*.085,.45+.05*i,.113,.154,teal)
 tunic.stroke([[-.328,.912,.153,.09],[-.22,.98,.228,.093],[-.082,.934,.298,.091],[.021,.886,.32,.061]],red)
 tunic.stroke([[.311,.932,.153,.075],[.169,.966,.217,.094],[.054,.88,.312,.078]],wine)
 tunic.oval(.012,.918,.335,.085,.085,.076,red)
 for(let d of [-1,1])tunic.stroke([[.036,.881,.346,.048,.034],[.118*d,.821,.375,.068,.031],[.18*d,.713,.392,.066,.024],[.172*d,.592-d*.064,.379,.001,.001]],d===1?red:wine)
 tunic.line([[.34,1,.171],[.303,.769,.212],[.081,.543,.261],[-.232,.393,.228],[-.452,.308,.137]],.041,boots)
 tunic.cube(-.124,.455,.247,.068,.054,.021,gold,1,0,0,.52)
 tunic.put(body,B.paint,B.fine)
 const bag=joint(body,-.446,.115,-.018);bag.rotation.y=-.771
 const A=new Skin()
 A.cube(0,0,0,.247,.211,.119,leather)
 A.cube(0,.056,.124,.243,.134,.017,wine)
 A.cube(0,-.067,.149,.248,.012,.009,brass,1)
 for(let d of [-1,1]){
  A.cube(.176*d,.003,.146,.03,.212,.017,boots)
  A.cube(.176*d,-.032,.166,.046,.052,.013,gold,1)
  A.cube(.176*d,-.033,.177,.025,.031,.006,boots)
 }
 A.oval(0,.021,.155,.047,.047,.014,gold,1)
 A.cube(0,.021,.175,.019,.019,.011,0x77ffde,2,0,0,.785)
 A.line([[-.225,.2,0],[-.199,.273,.01],[.117,.254,.031],[.186,.114,.075]],.018,welt)
 A.put(bag,B.paint,B.fine)
 return {cape,bag}
}

// Two-link chains with an explicit pole keep elbows, knees and boot soles stable.
const down=V(0,-1,0),tmp=V()
function span(g,a,b,len){
 tmp.subVectors(b,a);g.position.copy(a);g.scale.y=tmp.length()/len
 g.quaternion.setFromUnitVectors(down,tmp.normalize())
}
function chain(p,q,target,pole,l,r,scratch){
 let delta=target.clone().sub(p),d=max(.01,delta.length())
 delta.normalize()
 const along=min(l,max(.01,(l*l+d*d-r*r)/(2*d))),h=sqrt(max(0,l*l-along*along))
 pole.addScaledVector(delta,-pole.dot(delta)).normalize()
 scratch.copy(p).addScaledVector(delta,d>l+r?l*d/(l+r):along).addScaledVector(pole,h)
 span(q.a,p,scratch,l);span(q.b,scratch,target,r)
 q.end.position.copy(target)
}
function leg(B,root,d){
 const a=joint(root),b=joint(root),end=joint(root)
 const thigh=new Skin(),boot=new Skin(),shoe=new Skin()
 thigh.profile([[-.948,.092,.11,.016],[-.883,.151,.148,.01],[-.786,.168,.168,0],[-.685,.15,.16,.012],[-.54,.181,.179,0],[-.184,.211,.219,0],[.026,.178,.177,0],[.111,.093,.091,0]],pants,0,16,2)
 thigh.put(a,B.paint,B.fine)
 boot.profile([[-.963,.142,.123,0],[-.704,.137,.139,0],[-.441,.174,.159,0],[-.393,.179,.173,0]],boots,0,15)
 boot.profile([[-.51,.174,.174,0],[-.425,.181,.18,0],[-.394,.185,.178,0]],brass,1,16,1)
 boot.profile([[-.429,.17,.163,0],[-.361,.183,.169,0],[-.313,.165,.165,0],[-.277,.18,.165,0],[-.231,.171,.163,0],[-.131,.144,.131,0],[-.036,.151,.141,0],[.04,.136,.137,0]],pants,0,16)
 for(let j=0;j<4;j++)for(let e of [-1,1]){
   const y=-.554-j*.094
   boot.line([[.066*e,y,.147],[-.066*e,y-.084,.142]],.0095,coat,0,5)
   boot.oval(.066*e,y,.15,.016,.016,.012,gold,1,8,5)
 }
 boot.put(b,B.paint,B.fine)
 shoe.profile([[-.208,.137,.266,.111],[-.181,.164,.282,.119],[-.125,.165,.287,.12],[-.042,.16,.254,.09],[.028,.145,.151,-.002],[.115,.132,.13,0]],(v)=>v<.335?welt:boots,0,18)
 shoe.oval(0,-.075,.282,.157,.094,.128,leather)
 shoe.cube(d*.15,.011,-.011,.023,.041,.064,gold,1)
 shoe.put(end,B.paint,B.fine)
 return {a,b,end,d,mid:V(),shade:contact(root,0,.021,0,.26,.45,.51)}
}
function arm(B,root,d,c){
 const teal=c?.coat||0x0a797a,linen=c?.shirt||0xffebbc
 const a=joint(root),b=joint(root),end=joint(root)
 const A=new Skin(),C=new Skin(),F=new Skin()
 A.profile([[-.68,.118,.122,0],[-.622,.153,.141,0],[-.565,.143,.127,.017],[-.49,.146,.151,0],[-.45,.138,.136,.018],[-.325,.17,.154,0],[-.184,.17,.159,0],[.026,.078,.088,0]],linen,0,16,2)
 A.profile([[-.335,.212,.205,0],[-.288,.218,.21,0],[-.044,.196,.204,0],[.096,.161,.164,0],[.123,.018,.041,0]],(v)=>v<.23?gold:teal,0,18)
 A.cube(0,-.202,.211,.053,.057,.014,gold,1,0,0,.785)
 A.cube(0,-.202,.225,.034,.037,.009,teal,0,0,0,.785)
 C.profile([[-.653,.061,.064,0],[-.603,.069,.071,0],[-.365,.092,.094,0],[-.134,.111,.102,0],[.02,.123,.112,0],[.087,.07,.079,0]],skin,0,14)
 C.profile([[-.212,.15,.151,0],[-.18,.165,.163,0],[-.128,.15,.148,0],[-.103,.161,.154,0],[.012,.141,.14,0],[.044,.121,.127,0]],linen,0,14)
 if(d>0)C.profile([[-.601,.076,.078,0],[-.578,.079,.081,0],[-.54,.081,.081,0]],brass,1,14,1)
 A.put(a,B.paint,B.fine);C.put(b,B.paint,B.fine)
 if(d<0){
  F.oval(-.045,-.064,-.013,.084,.137,.081,skin)
  // Grip and fingers wrap around the wooden handle.
  F.stroke([[0,-.347,0,.026],[0,-.313,0,.041],[0,.026,0,.034],[0,.1,0,.028]],leather)
  for(let y of [-.33,.057,.089])F.oval(0,y,0,.045,.024,.045,gold,1)
  for(let i=0;i<4;i++){
    let y=-.018-.047*i
    F.stroke([[-.09,y-.021,.037,.029],[-.041,y,.061,.029],[.024,y,.052,.028],[.045,y,.019,.023],[.044,y,-.002,.009]],skin,0,[0,0,1],8,3)
  }
  F.stroke([[-.094,.043,-.035,.037],[-.018,.02,-.061,.036],[.034,-.026,-.042,.031],[.048,-.043,-.024,.012]],skin)
  if(!c||c.id===2){
  F.hoop(0,.35,0,.247,.247,.031,brass,1,40)
  F.hoop(0,.35,.021,.251,.251,.012,gold,1,40)
  F.hoop(0,.35,0,.223,.223,.009,welt,0,40)
  F.oval(0,.35,0,.219,.219,.035,0x7abac8,4,28,16)
  F.stroke([[-.161,.41,.029,.001],[-.12,.48,.033,.015],[-.048,.53,.032,.002]],0xfffae6,2)
  }else c.tool(F)
 }else{
  F.oval(0,-.084,.018,.079,.111,.044,skin)
  for(let i=0;i<4;i++){
    let x=(i-1.5)*.037
    F.stroke([[x,-.126,.014,.024],[x*1.2,-.202,.032,.021],[x*1.35,-.257+.021*abs(i-1),.041,.012]],skin,0,[0,0,1],8)
  }
  F.stroke([[-.058,-.036,.014,.028],[-.095,-.092,.038,.027],[-.112,-.141,.071,.017]],skin)
 }
 F.put(end,B.paint,B.fine)
 return {a,b,end,d,mid:V()}
}
export function mio(B,c=null){
 const root=joint(),body=joint(root),neck=joint(body,0,1.457,.032)
 const eyes=hairstyle(B,neck,c),{cape,bag}=clothes(B,body,c)
 const clothMotion=c?.clothes(B,body,bag,cape)
 const legs=[leg(B,root,-1),leg(B,root,1)],arms=[arm(B,root,-1,c),arm(B,root,1,c)]
 contact(root,0,.018,.025,1.16,.961,.46)
 const armTarget=V(),footTarget=V()
 function animate({time:t,notice:n=0,joy=0,lean=n,wind=1,calm=false,study=0,stage=-1}){
   const breath=.016*sin(3.21*t),fall=smooth(0,1,lean)*(c?.kneel??1)
   body.position.set(-.082*fall,1.971-1.074*fall+breath+.078*study,-.15*fall)
   body.rotation.set(.038+.429*fall+.012*sin(2*t)+.211*study,-.029+.147*fall,-.067*fall)
   cape.rotation.x=-.092-.22*fall+wind*.073*sin(t*2.936)
   cape.rotation.z=wind*.086*sin(t*2.936-.93)
   bag.rotation.x=-fall*.432+.032*sin(t*2.6);bag.rotation.z=.18*fall
   neck.rotation.set(.037-.227*fall+.093*n-.129*joy+.035*sin(t*2.8),.054+.13*joy-.183*n+.026*sin(1.87*t),.063+.082*joy-.116*n)
   neck.rotation.z-=.125*study
   if(!c){
    neck.rotation.x-=.078*study
    neck.rotation.y+=.138*study
    neck.rotation.z+=.091*study
   }
   eyes(t,wind,joy,n,stage)
   clothMotion?.(t,wind,joy)
   if(c)neck.rotation.y-=.166+.151*joy
   for(const q of legs){
     let d=q.d
     footTarget.set(d*(.247+.124*fall),.209+(d<0?.177*fall:0),(d>0?.021:-.096)+(d>0?.85-.219*study:-.664)*fall)
     chain(V(.193*d,0,0).applyQuaternion(body.quaternion).add(body.position),q,footTarget,V(d*.195,0,1),.889,.916,q.mid)
     q.end.rotation.set(d<0?1.243*fall:0,d*.201,0)
     q.shade.position.set(footTarget.x,.021,footTarget.z+.116)
   }
   for(const q of arms){
    const d=q.d,shoulder=V(d*.391,.949,0).applyQuaternion(body.quaternion).add(body.position)
    if(d<0){
     armTarget.set(-.385+.105*fall+.087*n,2.222-.907*fall+breath+.065*n-.158*study,.664+.63*fall)
     q.end.rotation.set(.054-.174*fall+.138*sin(t*3)*n,-.371-.17*fall,-.568-.316*fall+.035*joy)
     armTarget.x-=.096*study;armTarget.y-=.019*study;armTarget.z+=.163*study
     q.end.rotation.y+=1.008*study;q.end.rotation.z-=.251*study
     q.end.rotation.x+=.602*study
    }else{
     armTarget.set(.572+.222*fall,1.738-1.576*fall,.105+.519*fall)
     if(!c){armTarget.x-=.191*fall;armTarget.y-=.074*fall;armTarget.z+=.365*fall}
     q.end.rotation.set(-.25-(c?.876:1.052)*fall,.533,.072)
    }
    c?.pose(t,q,armTarget,stage,fall,joy)
    chain(shoulder,q,armTarget,V(d,-.71+.39*study,-.245-.34*study),.636,.632,q.mid)
   }
 }
 animate({time:0})
 return {root,body,neck,animate}
}
