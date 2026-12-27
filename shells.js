import {putFilm} from './sculpt.js?v=540'
import {PI,tau,sin,cos,sat,smooth,joint,max,min,abs,tint,Skin,part,cream,white,fade,two,star,quill,visage,velvet,gem,whorl,gold,rose,coal,ink,frost,sky,leaf,fan,bead,fork,saturn,petalCrown} from './ornaments.js?v=540'
export function invertebrate(o){
 const {id,rig,c,q,air,body,pivot,add,on}=o
 const has=(...ids)=>ids.includes(id),wing=rig==='butterfly'||rig==='moth',bug=rig==='beetle'
 const slug=rig==='slug'||rig==='snail',claw=rig==='crab'||id==='Sn',flat=rig==='trilobite',clam=id==='Mc',skater=id==='Fl',cocoon=id==='Hf'
 const dart=id==='Fr',night=id==='Kr'
 const height=dart?1.208:air?.982:skater?.519:flat?.312:clam?.456:slug?.223:.409
 const neck=dart?.262:slug?.452:id==='Sn'?.038:clam?.039:flat?-.019:.141,z=dart?.169:slug?.51:wing?.213:clam?.236:.467
 const head=joint(body,0,neck,z)
 head.scale.setScalar(dart?.674:wing?.684:skater?.641:flat?.731:claw?.899:.829)
 on(visage(o,head,claw||clam?'wide':wing||cocoon?'round':'fish',dart?0xffbdd2:id==='Kr'||id==='Mt'?cream:c,cream))
 add(body,0,0,0,s=>{
  if(dart){
   s.oval(0,0,0,.162,.222,.195,fade(cream,c))
   s.hoop(0,-.052,.044,.156,.139,.027,gold,1)
   for(const d of two)for(let i=0;i<2;i++){
    s.stroke([[d*.074,.128,.024,.044],[d*.188,.014,.126,.036],[d*(.298-.148*i),-.197-i*.112,.219,.028],[d*(.282-.15*i),-.282-i*.11,.274,.007]],fade(c,0xa84757))
   }
   return
  }
  const w=flat||clam?.652:wing?.209:skater?.137:.372,l=wing?.342:skater?.483:.682
  s.oval(0,0,0,w,slug?.164:flat||clam?.228:wing?.353:.28,l,fade(tint(c,cream,.719),c),flat||bug?1:0)
  if(slug)s.stroke([[0,0,-.235,.176],[0,.061,.234,.225],[0,.304,.448,.237],[0,neck,.508,.264]],fade(c,cream))
  if(wing||id==='Fm')for(let j=0;j<6;j++){
   const r=wing?.164-.012*j:.173
   s.oval(0,wing?-.057*j:.071,-.172-.141*j,r,r,.144,j%3?c:q,1)
  }
  if(flat){
   s.oval(0,.049,0,.682,.29,.693,c,1)
   for(let j=-5;j<=5;j++)quill(s,.359*sin(j*.336),.115,-.316*cos(j*.336),.417*sin(j*.336),-.038,-.431*cos(j*.336),.144,c,q,1,[0,1,0],true)
   if(id==='Cu2O')for(let d of two)whorl(s,d*.319,.161,.436,.166,d,gold,.037)
   else quill(s,0,.031,-.581,0,.288,-.838,.079,gold,q)
  }
  if(id==='ZnS')for(let i=0;i<6;i++){
   const r=.483-.02*abs(i-2)
   s.stroke(Array.from({length:13},(_,j)=>[r*sin(.257*j-1.541),r*cos(.257*j-1.541),.403-.186*i,.146,.049]),fade(q,c),1)
  }
  if(wing||cocoon)velvet(s,0,.147,.119,.249,.082,cream,white,10,.177)
  if(id==='Cr'||bug||id==='Fm'){
   s.oval(0,.133,-.147,.426,.353,.531,id==='Bh'?0x2e2662:c,1)
   for(const d of two)quill(s,0,.451,.069,.273*d,-.317,-.785,.239,c,q,1,[0,1,0],true)
   s.hoop(0,.135,-.161,.431,.348,.023,gold,1)
  }
  if(id==='Fm'){
   for(let j=0;j<3;j++){
    s.cube(0,-.116+j*.077,.831,.227,.012,.019,gold,1)
    for(let i=0;i<=j;i++)gem(s,-.139+.064*i,-.116+.077*j,.855,.031,cream)
   }
  }
 })
 if(dart||night)add(body,0,-.073,0,s=>{
  const length=dart?1.051:.552
  const p=Array.from({length:10},(_,i)=>{
   const u=i/9
   return [(dart?.472:.28)*u+.05*sin(PI*u),-length*u,-.273*u,.099+.033*cos(3*PI*u)-.057*u]
  })
  s.stroke(p,(v,u)=>tint(dart?c:cream,dart?0xffe3b0:gold,.22+.32*cos(v*13)+.22*cos(u*tau)),0,[0,0,1],15,4)
  if(dart)for(const i of [1,3,5,6,7,8]){
   const [x,y,z,r]=p[i]
   s.oval(x,y,z,r*1.09,i<4?.034:.013,r*1.09,i<4?gold:0xa14c53,1)
  }
 },(p,{t,v,g,soft})=>p.rotation.set(.38*v+.2*g,0,.12*sin(t*4)*soft-.41*g))
 if(rig==='butterfly')for(const d of two)add(head,.129*d,.226,.023,s=>{
  s.stroke([[0,0,0,.024],[.065*d,.344,-.03,.021],[.171*d,.497,-.082,.014],[.284*d,.484,-.09,.013],[.264*d,.407,-.076,.026]],gold,1)
 },(p,{g,t})=>p.rotation.z=-d*(.096+.18*g+.026*sin(3*t)))
 if(!clam&&!flat&&!cocoon&&rig!=='butterfly')for(const d of two)add(head,.194*d,.243,-.019,s=>{
  if(dart){
   s.stroke([[0,0,0,.03],[d*.062,.242,-.04,.027],[d*.225,.42,-.051,.024],[d*.487,.432,-.075,.016],[d*.55,.393,-.074,.009]],fade(0x70314b,rose))
   s.oval(d*.541,.397,-.071,.029,.033,.027,rose,1)
  }else if(id==='Cr'){
   s.stroke([[0,0,0,.097],[.231*d,.188,.126,.114],[.338*d,.393,.257,.134],[.247*d,.616,.391,.082],[.026*d,.763,.483,.004]],fade(q,white),1)
   quill(s,.293*d,.416,.259,-.237*d,.088,.046,.078,q,white,1)
  }else if(id==='CaCO3')fork(s,d,.533,.416,0xd44f47,q)
  else if(id==='Ag2CO3')fork(s,d,.519,.206,0xe1d4ff,q,false)
  else if(claw){
   s.oval(.031*d,.12,.047,.091,.114,.084,c)
   gem(s,.03*d,.172,.048,.08,q)
  }else{
   const sprig=id==='Pr'||id==='Tb'||id==='W'
   s.stroke([[0,0,0,.032],[d*.066,.291,.027,.022],[d*(dart?.114:.187),.441,-.035,.018],[d*(dart?.13:.297),dart?.513:.452,-.094,dart?.021:.009]],fade(c,q),1)
   if(sprig)quill(s,.036*d,.131,0,.411*d,.409,-.132,.117,q,white,1,[0,0,1],true)
   else if(id!=='Fr')gem(s,d*.297,.452,-.093,id==='Fm'?.086:.046,gold)
  }
 },(p,{t,a,v,g,soft})=>p.rotation.set(.105*sin(t*3+d)*soft+.122*v*sin(a),d*(.252-.625*g),d*.124*sin(t*4.526+d)*soft))
 if(!air&&!slug&&!clam)for(const d of two)for(let j=0;j<(claw||flat?4:3);j++){
  const reach=skater?.983:claw?.521:.441,h=height-.055,m=skater?.026:.076
  add(body,d*(skater?.084:flat?.352:.19),-.011,.294-.264*j,s=>{
   s.stroke([[0,0,0,m],[d*reach*.317,.045,0,m],[d*reach*.618,.113,.046,m*1.071],[d*reach*.819,-.059,.133,m*.827],[d*reach,-h,.152,.007]],fade(c,q),1)
   if(skater)gem(s,d*reach,-h,.152,.042,cream,.036,2)
   else s.oval(d*reach*.612,.113,.043,.076,.074,.078,q,1)
  },(p,{a,v,g,r})=>{
   const stride=a+(claw||flat?j*1.57:PI*j),step=sin(stride)*d
   p.rotation.y=d*(j-1)*.412+step*v*.36
   p.position.y=-.011+v*.107*max(0,cos(stride)*d)+r*.087
   if(id==='ZnS')p.rotation.z=d*.932*g
  })
 }
 if(claw)for(const d of two)add(body,d*.292,.021,.294,s=>{
  s.stroke([[0,0,0,.069],[d*.327,.059,.166,.122],[d*.412,.297,.321,.112]],fade(c,q),1)
  for(const i of two)s.stroke([[d*.427,.286,.306,.142],[d*(.425+i*.115),.395,.369,.135],[d*(.416+i*.154),.502,.428,.085],[d*(.427+.068*i),.627,.487,.005]],fade(c,id==='Cu2S'?gold:cream),1)
  if(id==='Cu2S')whorl(s,d*.406,.351,.514,.155,d,0xfca456,.031)
 },(p,{t,a,v,g})=>p.rotation.set(.074*sin(a)*v,.08*d,d*(-.297+.288*g*sin(t*5+d))))
 if(id==='Rf'||id==='Tb'||id==='W'||id==='Ag2CO3')add(body,0,0,0,s=>{
  if(id==='Ag2CO3')bead(s,0,0,0,.163,0xffdea3)
  else{
   s.oval(0,0,0,.208,.218,.21,q,2)
   for(let i=0;i<8;i++)s.hoop(.048*cos(i),.049*sin(2*i),.143*sin(i*3),.189,.203,.015,i%2?cream:gold,1)
   if(id==='Tb')gem(s,0,-.232,0,.076,gold)
  }
 },(p,{g,t})=>{
  p.position.set(0,id==='Ag2CO3'?1.011:id==='Rf'?.019:-.32,id==='Ag2CO3'?.522:.693)
  p.scale.setScalar(.772+g*(.364+.189*sin(t*3)))
 })
 if(has('Bh','Cn'))for(let i=0;i<3;i++)add(body,0,.353,-.118,s=>saturn(s,.494+.069*i,gold,1),(p,{g,t})=>{
  p.rotation.set(-1.19+.291*i,.738*i*(1-g),t*(.431+i*.18))
 })
 if(slug||id==='Sn')add(body,0,id==='Sn'?.453:.401,id==='Sn'?-.097:-.264,s=>{
  s.oval(0,0,0,.445,.478,.489,id==='Bi'?0xab8bf1:id==='Sn'?q:tint(c,q,.33),11)
  if(id==='Bi')for(let j=0;j<6;j++){
   const w=.512-j*.067
   s.cube(0,-.114+j*.143,0,w,.071,w,[0xf479c5,0xb273f5,0x6cb1ec,0x78efd4,0xffe146,0xfc929b][j],11,.61)
  }
  for(let d of two)for(let i=0;i<27;i++){
   const a=i*.495,r=.378*(i+1)/27
   s.oval(d*((id==='Sn'?.566:.446)-r*.296),r*cos(a),r*sin(a),.064,.069,.066,gold,1)
  }
  if(id==='CaCO3'||id==='Ag2CO3')for(let i=0;i<11;i++)bead(s,sin(i)*.44,-.144,cos(i)*.51,.091)
  if(id==='Sn'){
   s.oval(0,0,.024,.561,.498,.586,q,0,24,15)
   s.hoop(0,-.129,.488,.484,.318,.048,gold,1)
   // Tapering whorls, with a raised brass lip around the opening.
   for(let i=0;i<4;i++){
    const r=.481-.121*i
    s.oval(0,.114+.153*i,-.197-.133*i,r,.236-.031*i,r,q,0,20,14,0,-.37)
    s.line(Array.from({length:29},(_,k)=>[r*sin(k*tau/28),.072+.151*i+.257*r*cos(k*tau/28),-.197-.133*i+r*cos(k*tau/28)]),.021,gold,1,8,[0,1,0])
   }
   s.hoop(0,-.162,.376,.454,.336,.041,gold,1)
  }
 },(p,{t,v,g,a})=>p.rotation.set(.112*v*sin(a),.097*sin(t*2)+.308*g,.177*g*cos(t*7)))
 if(cocoon||clam)for(const d of two)add(body,0,0,-.126,s=>{
  if(clam){
   for(let i=-5;i<=5;i++){
    const a=i*.278
    quill(s,0,0,0,.916*sin(a),.149*d,.841*cos(a),.191,c,tint(c,white,.713),11,[0,1,0],true)
    s.oval(.79*sin(a),.139*d,.763*cos(a),.125,.043,.138,gold,1)
   }
   if(d>0)for(let i=-2;i<=2;i++){
    s.oval(i*.216,.151,.023,.144,.221-.046*abs(i),.161,cream,11)
    gem(s,i*.216,.383-.044*abs(i),.031,.046,gold)
   }
  }else{
   for(let i=0;i<6;i++)quill(s,0,-.677,.036,sin(i*1.047)*.687,.863,cos(i*1.047)*.734,.269,q,frost,11,[0,1,0],true)
   if(d>0)for(let a of two)quill(s,.173*a,.412,.067,.271*a,.264,-.116,.089,c,cream)
  }
 },(p,{t,g})=>{
  if(clam){p.rotation.x=-d*(.367+.236*g+.042*sin(2*t));p.position.y=d*.118}
  else{p.position.y=d*.062+.319*g;p.rotation.y=.627*d+.141*sin(t*2)}
 })
 if(wing||has('Fr','Pr','Fl','AlCl3','ZnSO4'))for(const d of two){
  for(let l=0;l<2;l++)add(body,d*.122,wing?.132:.172,.12-l*.18,(s,g)=>{
   const film=new Skin()
   if(dart){
    const span=l?1.183:1.261,rise=l?-.252:.669
    const surface=(u,v)=>{
     const w=(l?.246:.309)*Math.pow(max(0,sin(PI*u)),.58)*(.64+.51*u)*(2*v-1)
     return [d*(span*u-w*rise*.63),rise*u+w+.086*sin(PI*u),-.233*u+.047*sin(v*PI)]
    }
    film.grid(31,16,(u,v)=>{
     const cell=.5+.22*cos(v*16+u*18)+.17*cos(32*u-6*v)
     film.point(...surface(u,v),tint(0xf980b4,0xaf9bf7,cell),12,u,v)
    },false,d<0)
    putFilm(film,g,o.B,.47,true)
    for(const v of [0,.27,.512,.76,1])s.line(Array.from({length:22},(_,i)=>surface(i/21,v)),v===0||v===1?.009:.005,v===0||v===1?0xb07986:0xffe6b0,0,6,[0,0,1],1)
    for(let i=1;i<=7;i++){
     const u=i/9
     s.line([surface(u+.084,0),surface(u,.52),surface(u+.123,1)],.006,0xfff4d1,2,5)
     star(s,...surface(u,.37+.18*sin(i*4)),i%2?.025:.038,white,2)
    }
    return
   }
   const dragon=id==='Fl',r=dragon?1.202:wing?(l?1.035:1.18):.711
   const dir=rig==='butterfly'?(l?-.623:1.073):wing?(l?-.797:.857):l?-.551:.682
   const clear=id==='Kr'||id==='ZnSO4'
   const fill=id==='Mt'?0x323e97:clear?tint(q,frost,.352):q
   film.stroke([[0,0,0,.077,.038],[r*.447*d,.34*dir,-.117,dragon?.177:wing?.332:.234,.053],[r*.793*d,.71*dir,-.194,dragon?.189:wing?.437:.319,.041],[r*d,dir,-.283,.008,.008]],(v,u)=>{
    if(id==='Kr'||id==='Mt'){
     const vein=.08*cos(7*tau*u+v*4)
     const pigment=id==='Kr'?tint(cream,0xc3bcf3,.32+.21*cos(u*tau*3)+vein):tint(c,0x929dfc,.05+.21*cos(u*tau*3)+vein)
     return tint(pigment,id==='Kr'?c:gold,max(smooth(.77,.94,abs(sin(tau*u))),smooth(.592,.799,v)))
    }
    return tint(fill,white,smooth(.477,.976,v))
   },12,[0,0,1],20,7)
   putFilm(film,g,o.B,clear?.34:wing?.62:.46)
   if(id==='Kr'||id==='Mt'){
    const border=id==='Kr'?0x29234d:gold
    if(id==='Kr'){
     for(let i=0;i<9;i++){
      const a=tau*i/9,x=.808+.155*cos(a),y=.772+.16*sin(a)
      if(i===0)s.oval(d*r*.808,dir*.772,-.141,.239,.238,.044,border)
      star(s,d*r*x,dir*y,-.041,i%3?.021:.029,i%2?cream:gold,2)
     }
    }
    for(const sign of two){
     const a=Math.hypot(dir,r),dx=-dir*d*sign/a,dy=r*sign/a
     s.stroke([[0,0,0,.016],[r*.447*d+.322*dx,.34*dir+.322*dy,-.117,.031],[r*.793*d+.431*dx,.71*dir+.431*dy,-.194,.049],[r*d,dir,-.283,.027]],border,0,[0,0,1],9,7)
    }
   }
   if(night){
    // Blue-black cells support the translucent lobes and the gold markings.
    for(const side of two)for(let j=0;j<5;j++){
     const u=.272+.098*j,w=.113+.218*sin(PI*u*.91)
     const x=r*u-side*dir*w*.57,y=dir*u+side*r*w*.61
     s.stroke([[d*r*.143,.128*dir,.018,.005],[d*x*.76,y*.73,-.024,.007],[d*x,y,-.079,.011]],0x3a3261,0)
     star(s,d*x,y,-.041,.027+.01*cos(j*2),j%2?cream:gold,2)
    }
   }
   if(!wing)for(const offset of [-1,0,1]){
    s.line([[0,0,0],[.42*r*d,.34*dir+offset*.06,-.058],[.76*r*d,.72*dir+offset*(dragon?.08:.18),-.151],[r*d,dir,-.28]],offset?.007:.012,offset?frost:gold,1)
   }
   if(id==='Kr'||id==='Mt'){
    const edge=id==='Kr'?0x302558:0xe6a330
    // Inlaid iridescent lobes and stars travel with each articulated wing.
    const light=id==='Kr'?[0xc9eaff,0xffe1ea,0xb1c9fa]:[0x8673dd,0x7293e8,0x435298]
    for(let i=-1;i<=1;i++){
     const a=.489+i*.102,b=.474-i*.147
     const x=d*r*a,y=dir*b
     s.stroke([[0,0,.041,.011,.006],[x*.54,y*.57,.009,.082,.017],[x,y,-.048,.104,.022],[x*1.263,y*1.28,-.091,.005,.004]],fade(light[i+1],id==='Kr'?cream:0xc7b2ed),0,[0,0,1],12,4)
     star(s,d*r*(.824+i*.114),dir*(.796-i*.139),-.022,i?.036:.096,id==='Kr'?gold:cream,2)
    }
    if(l)s.stroke([[d*r*.862,dir*.729,-.221,.064],[d*r*.987,dir*.924,-.258,.073],[d*r*1.038,dir*1.164,-.289,.021],[d*r*1.134,dir*1.262,-.255,.001]],edge)
   }
   // A curved leading spar and a forked network inside the membrane.
   for(const side of two){
    const vein=(x,y,z)=>[d*r*x,dir*x*.86+y*side,z]
    const w=dragon?.081:wing?.263:.179
    s.stroke([[0,0,.031,.012],[...vein(.398,w*.68,-.061),.018],[...vein(.727,w,-.144),.014],[d*r*.965,dir*.949,-.248,.002]],fade(c,cream),1,[0,0,1],7,3)
    for(let i=0;i<3;i++){
     const x=.27+i*.165
     s.line([vein(x,0,-.034-i*.026),vein(x+.089,w*.416,-.056-i*.031),vein(x+.16,w*.927,-.074-i*.034)],.007,tint(fill,white,.5),1,5)
    }
   }
   if(!dragon&&id!=='Kr'&&id!=='Mt')for(let j=-2;j<=2;j++){
    const y=dir*(.725+.162*j)
    s.line([[0,0,.024],[r*d*.417,.395*y,-.056],[r*d*.774,y,-.142]],.011,id==='Mt'?gold:c,1)
    if(wing){
     const x=r*d*(.763-.034*abs(j))
     star(s,x,y,-.085,j%2?.061:.085,id==='Kr'?gold:cream)
     if(id==='Kr'||id==='Mt'){
      star(s,x*.786,y*.82,-.058,.036,white,2)
      s.oval(x*.615,y*.617,-.044,.049,.057,.014,j%2?sky:0xf7a9d2,11)
     }
    }
   }
  },(p,{v,t,g,soft,turn})=>{
   const phase=t*(id==='Fr'?19:wing?5.13:8.241)-l*.576
   const beat=sin(phase-.224*cos(phase))
   p.rotation.set((wing?-.048:-.187)-l*.13,d*((rig==='butterfly'?.077:.367)+(.342+.192*v)*beat*soft+(.842-.247*beat)*g),d*((wing?.035:.183)+.085*beat)+.18*turn)
   if(!wing)p.rotation.x=skater||id==='Fr'||id==='ZnSO4'?-.19:-.7
   if(dart){
    p.rotation.y=d*(.089+.357*beat*soft+.43*g)
    p.rotation.z=d*(.061+.092*beat*soft)
   }
   p.rotation.x+=.209*soft*cos(phase-.355)*(.771+.25*v)-.23*g
  },!dart&&!night)
 }
 if(id==='AlCl3')add(body,0,.728,0,s=>{
  for(let j=0;j<3;j++){
   const a=j*tau/3
   s.cube(.57*sin(a),0,.57*cos(a),.133,.044,.218,q,1,a)
   s.line([[0,0,0],[.602*sin(a),.067,.602*cos(a)]],.021,gold,1)
  }
 },(p,{t,g})=>p.rotation.y=t*2.267+g*.56)
 return ({a,v,t,g,span,turn,look,j,n,r,soft,sway})=>{
  if(id==='ZnS'){pivot.rotation.x=tau*span;pivot.position.y=(1-cos(tau*span))*.419+.268*g}
  body.position.y=height+(air?.084:slug?.014:.021)*soft*sway+.046*j-(air?.202:.082)*r+(air?.094:.027)*v*sin(a*2)
  body.scale.z=slug?1+.102*v*sin(a):1
  body.rotation.set(air?.142*v:.033*sway*soft,.052*v*sin(a),(dart?.096:0)+.143*turn+.035*soft*sway)
  head.rotation.set(-.114+.128*n-.107*j+.119*r,.619*look+.059*sin(t*2.4)*soft,.119*n+.055*sway*soft)
  head.position.z=z+(clam?.21*g:0)
 }
}
