import {putFilm} from './sculpt.js?v=540'
import {PI,tau,sin,cos,sat,smooth,joint,max,min,abs,tint,Skin,part,cream,white,fade,two,star,quill,visage,velvet,gem,whorl,gold,rose,coal,ink,frost,sky,leaf,fan,bead,fork,saturn,petalCrown} from './ornaments.js?v=540'
const spectrum=[0xff6a50,0xffc038,0xffdf57,0x79e694,0x77c8ff,0x9078eb,0xf08adc]
export function swimmer(o){
 const {id,rig,body,pivot,add,on,c,q}=o
 const is=(...ids)=>ids.includes(id)
 const upright=is('At','Eu','Br'),flat=id==='Rg',long=is('Er','Np'),seal=is('Ar','Hg','Gd'),whale=id==='Xe'
 const head=joint(body,0,id==='Ar'?.247:upright?.349:long?(id==='Np'?.493:.236):.08,upright?.103:long?.707:.513)
 head.scale.setScalar(id==='Ar'?.966:long?.826:flat?.751:whale?1.129:1)
 on(visage(o,head,seal?'round':flat?'wide':'fish',c,is('Ar','Br')?tint(c,cream,.46):cream))
 const w=whale?.536:flat?.612:long?.239:upright?.292:.414
 const h=flat?.164:id==='Ar'?.47:id==='Sg'?.582:long?.28:whale?.553:.408
 const l=upright?.337:long?.654:id==='Sg'?.457:.738
 add(body,0,.007,0,s=>{
  s.oval(0,0,0,w,h,l,(v,u)=>tint(c,cream,smooth(.484+.062*sin(15*u),.366,v)),is('Hg','Eu','At','Gd','Al2S3')?11:0,24,16)
  if(id==='Np')s.stroke([[0,.075,.391,.216],[0,.282,.587,.212],[0,.473,.67,.204]],fade(0xcbd8ff,cream),0,[1,0,0])
  if(long)s.stroke([[0,.003,.183,.253],[0,-.031,.422,.235],[0,.083,.594,.215],[0,.218,.693,.221]],fade(c,cream),0,[1,0,0])
  if(id==='Gd')s.hoop(0,.03,.083,.435,.429,.021,gold,1)
  if(id!=='Gd'&&(seal||whale||id==='FeCO3'))for(let j=0;j<11;j++){
   const a=tau*j/11
   if(id==='FeCO3')bead(s,.429*cos(a),.417*sin(a),.316,.096,sky)
   else s.oval(.291*cos(a),h*.77,.523*sin(a),.062,.062,.081,cream,11)
  }
  if(whale){
   for(let i=-3;i<=3;i++)s.line([[i*.079,-.461,.347],[i*.119,-.408,.024],[i*.114,-.211,-.521]],.022,cream)
   s.oval(0,-.264,.632,.279,.238,.097,gold,1)
   star(s,0,-.273,.749,.214,white,2)
  }
  if(id==='Ar')for(let i=0;i<23;i++){
   const a=i*2.4,r=Math.sqrt((i+.5)/23)
   const x=.552*r*cos(a),y=.692-.432*r*r,z=-.169+.618*r*sin(a),size=.161+.077*(.5+.5*cos(i))
   bead(s,x,y,z,size,i%2?0xe1c8f7:0xc2dcff)
   s.oval(x-.036,y+.081,z+size*.871,.032,.041,.017,white,2)
  }
  if(id==='Sg')for(let d of two)for(let j=0;j<6;j++)
   quill(s,0,.235*d,0,.023,d*(.824-.091*j),-.271-.135*j,.185,c,q,1,[1,0,0],true)
  if(id==='Ir'||id==='Np'||id==='Er'){
   for(let i=0;i<9;i++)quill(s,0,h*.797,.456-i*.111,0,(id==='Ir'?.568:.331)*sin((i+1)*.306),-.466,.145,c,id==='Ir'?spectrum[i%7]:q,11,[1,0,0],true)
  }
  if(id==='Li2S'||id==='Al2S3')for(let i=0;i<3;i++)gem(s,0,.37,.336-i*.361,.182,gold,.249,1)
 })
 add(head,0,0,0,s=>{
  if(is('At','Np','Eu','Br','Rg','Er')){
   for(const d of two){
    if(id==='Er'){
     for(let i=0;i<3;i++)s.stroke([[.079*d,.271,0,.032],[.169*d,.622-i*.061,-.424,.029],[d*.313,.694,-1.074-i*.05,.018],[.317*d,.502-.061*i,-1.569,.002]],fade(q,gold))
    }else if(id==='Br'){
     s.oval(0,.107,-.176,.55,.514,.494,c)
     s.cube(d*.27,.398,.181,.065,.062,.016,gold,1,0,0,.75)
    }else quill(s,.231*d,.19,-.101,.227*d,.473,-.175,.141,c,id==='Eu'?(d<0?rose:sky):q,11)
   }
  }
  if(id==='Ir'||id==='Np')s.stroke([[0,.155,.339,.084],[0,.191,.661,.057],[0,.232,id==='Ir'?1.107:.872,.003]],fade(gold,white),1)
  if(id==='At')s.stroke([[0,-.039,.361,.144],[0,-.088,.529,.096],[0,-.083,.685,.086]],fade(c,q),11)
  if(seal||id==='FeCO3')for(const d of two){
   for(let i=0;i<3;i++)s.line([[.19*d,-.166,.414],[.344*d,-.127-.038*i,.361],[.609*d,-.092-.11*i,.262]],.007,white)
  }
  if(id==='Gd'||id==='Al2S3')for(const d of two){
   s.oval(.451*d,0,-.144,.081,.187,.2,gold,1)
   s.oval(.498*d,0,-.144,.057,.143,.156,sky,11)
  }
  if(id==='Np'){
   for(const d of two){
    s.stroke([[d*.174,.216,.118,.112],[d*.312,.411,-.078,.078],[d*.284,.551,-.248,.046],[d*.384,.648,-.328,.002]],fade(gold,white),1)
    for(let i=0;i<4;i++)quill(s,d*.239,-.151,.112,d*.304,-.136*i,-.151,.118,c,cream,11)
   }
   gem(s,0,.291,.342,.061,sky,.094,12)
  }
  if(id==='Np'||id==='At'||id==='Rn')for(const d of two)fan(s,d,.646,.633,c,q,5,11,.016,1.322)
 })
 if(is('Gd','Rg','Eu'))add(body,0,.701,.297,s=>{
  if(id==='Gd')saturn(s,.478,gold)
  if(id==='Rg'){
   s.cube(0,0,0,.44,.146,.031,0x9abaff,11)
   for(const d of two){s.cube(d*.436,0,0,.017,.156,.044,gold,1);star(s,.212*d,0,.036,.107)}
   s.hoop(0,0,.043,.12,.124,.014,white)
  }
  if(id==='Eu')gem(s,0,0,0,.106,rose,.168,11)
 },(p,{t,g})=>{
  if(id==='Gd'){p.rotation.x=-1.372;p.rotation.z=t*.562;p.position.y=.751+.073*g}
  if(id==='Rg')p.rotation.y=.297*sin(t*2)
  if(id==='Eu'){p.position.y=.066;p.position.z=.473;p.scale.setScalar(.84+.429*g)}
 })
 if(id==='Br'){
  for(let i=0;i<8;i++){
   const a=(i+.5)*tau/8,reach=i===2||i===5
   add(body,.161*sin(a),.033,.162*cos(a),s=>{
    const chain=reach?[[0,0,0,.142],[0,-.16,.509,.105],[0,.241,.893,.083],[0,.796,.922,.064],[0,.877,.651,.045],[0,.728,.55,.009]]:[[0,0,0,.163],[0,-.309,.251,.124],[0,-.398,.59,.084],[0,-.278,.731,.058],[0,-.21,.625,.027],[0,-.266,.566,.009]]
    s.stroke(chain,fade(c,q),0,[1,0,0],13,6)
    if(reach){gem(s,0,.39,.902,.091,gold,.189);star(s,0,.386,1,.068)}
    else for(let j=0;j<4;j++)s.oval(0,-.354-.036*j,.202+.101*j,.062,.04,.057,q)
   },(p,{t,v,g,sway,soft})=>p.rotation.set(.143*sin(t*3+i)*soft-.282*g+.092*v,a+.102*sway+.361*g*sin(i+t*3),.264*g*cos(i+t*4)))
  }
 }else{
  for(const d of two){
   add(body,d*w*.679,-.039,.208,(s,group)=>{
    if(id==='Eu'||id==='Li2S'||id==='Rn'){
     const fish=id==='Li2S',fairy=id==='Eu',color=fish?0xf1332f:fairy?(d>0?0x429afc:0xff689f):0xbac6fa
     const film=new Skin(),edge=fish?gold:cream
     if(fish){
      const surface=(u,v)=>[d*(1.01-.23*(1-v))*u,(v-.34+.081*abs(sin(4*PI*v)))*u+.155*sin(PI*u),-.22*u+.048*sin(4*PI*v)*u]
      film.grid(14,25,(u,v)=>film.point(...surface(u,v),tint(color,0xffb555,.62*(1-u)),12),false,d<0)
      for(let j=0;j<=4;j++)s.line(Array.from({length:9},(_,i)=>surface(i/8,j/4)),j===4?.024:.011,edge,1)
     }else for(const sign of two){
      const end=fairy?(sign>0?.66:-.88):sign*.48,reach=fairy?.821:1.036
      film.stroke([[0,0,0,.033,.027],[d*.39,end*.37,-.079,.222,.061],[d*reach*.8,end*.83,-.174,.187,.041],[d*reach,end,-.198,.002,.002]],v=>tint(color,white,.23+.54*v),12,[0,0,1],16,6)
      s.line([[0,0,.016],[d*.39,end*.37,.003],[d*reach*.8,end*.83,-.124],[d*reach,end,-.198]],.011,edge,1)
      for(let i=1;i<=3;i++)star(s,d*(.227+.124*i),end*(.31+.169*i),-.009,.028,white,2)
     }
     putFilm(film,group,o.B,fish?.76:.52,fish)
     return
    }
    if(seal||whale){
     s.stroke([[0,0,0,.133,.105],[.226*d,-.154,-.057,.208,.095],[.453*d,-.212,-.202,.176,.072],[.606*d,-.19,-.391,.004,.003]],fade(c,id==='Hg'?frost:cream),id==='Hg'?12:0)
    }else{
     const wing=flat?1.033:id==='Eu'?.758:id==='Li2S'||id==='Rn'||id==='Al2S3'?.973:.645
     const tip=id==='Eu'?(d>0?sky:rose):id==='Ir'?spectrum:id==='Li2S'?0xf45443:id==='Al2S3'?white:q
     fan(s,d,wing,flat?.469:.656,id==='Li2S'?gold:c,tip,id==='Eu'?4:7,11,-.732,.466)
     if(id==='Rg')for(let i=1;i<5;i++)star(s,.197*i*d,.056,-.089*i,.07,white,2)
    }
   },(p,{t,a,v,g,turn,soft})=>{
    p.rotation.x=id==='Li2S'||id==='Eu'||id==='Rn'?-.11:seal?-.463:id==='Eu'?-.199:-.761
    p.rotation.y=d*((is('Li2S','Rn','Eu')?.126:.512)+.128*v-.371*g)
    p.rotation.z=d*((id==='Li2S'?.46:0)+.314*sin(t*3.872)*soft+.346*sin(a)*v+g*(id==='Eu'?-1.13:.537))+.284*turn
   })
  }
  // An articulated tail: the wave travels from the pelvis towards the flukes.
  const count=long?6:3,distance=long?.202:.194,dorsal=seal||whale||id==='Eu'
  let parent=body
  const split=!['At','Np','Rg','Sg'].includes(id)
  for(let i=0;i<count;i++){
   const base=(long?.232:id==='Rg'?.043:.266)*(1-.71*i/count)
   parent=add(parent,0,i===0&&upright?-.223:0,i? -distance:upright?-.082:-.429,s=>{
    s.stroke([[0,0,.08,base],[0,0,-.086,base*.957],[0,.012,-distance-.053,base*.779]],fade(c,tint(c,q,i/count*.75)),11,[0,1,0])
    if(id==='Er')quill(s,0,base*.65,0,0,.171,-.361,.146,rose,cream,11,[1,0,0])
    if(i===count-1){
     if(id==='At')whorl(s,0,0,-.16,.336,1,q,.052)
     else if(id==='Np')for(let j=-1;j<=1;j++)quill(s,0,0,-.186,.321*j,.397,-.385+.201*abs(j),.126,c,q,11)
     else if(split)s.oval(0,0,-.129,.082,.071,.118,q,11)
    }
   },(p,{a,v,t,g,r,turn,soft})=>{
    const wave=(.137*sin(3.667*t-.674*i)*soft+v*.19*sin(a-.53*i)+.163*g*sin(5*t-.656*i))
    p.rotation.x=upright?(i?-.002:-1.152)+.133*wave:id==='Ar'?-.127+wave:dorsal?.153+wave:.036+.033*cos(t*2+i)
    p.rotation.y=dorsal?.07*turn:wave+.11*turn
    if(id==='At')p.scale.setScalar(1-.173*g)
   })
  }
  if(split)add(parent,0,0,-.135,s=>{
   const tip=id==='Ir'?0xcf9cee:id==='FeCO3'||id==='Li2S'?gold:q
   if(id==='Ar'){
    s.oval(0,0,-.196,.33,.135,.334,tint(c,cream,.153),0,26,18)
    for(const d of two){
     s.stroke([[0,0,0,.089],[d*.149,0,-.19,.182],[d*.184,0,-.339,.149],[d*.127,0,-.465,.028]],fade(c,q))
    }
    return
   }
   const front=dorsal?[0,1,0]:[1,0,0]
   for(const d of two){
    const pt=(x,y,z,...rest)=>dorsal?[d*x,y,z,...rest]:[y,d*x,z,...rest]
    s.stroke([pt(.012,0,0,.072,.051),pt(.173,.021,-.135,.138,.046),pt(.358,.071,-.232,.096,.023),pt(.496,.16,-.459,.003,.003)],fade(c,tip),11,front,13,4)
    for(let i=-1;i<=1;i++)s.stroke([pt(.025,.045,-.034,.011),pt(.164+i*.042,.069,-.141+i*.04,.012),pt(.325+i*.037,.091,-.24+i*.037,.009),pt(.461,.139,-.402,.001)],fade(tip,cream),1,front,6,2)
   }
  },(fin,{t,a,v,turn,g,soft})=>{
   const lag=.307*soft*sin(3.667*t-.674*count)+.426*v*sin(a-.53*count)+.227*g*sin(t*5-.656*count)
   fin.rotation.set(dorsal?lag:0,dorsal?.141*turn:lag,.142*turn+(id==='Ar'?.818:0))
   fin.scale.setScalar(1+.107*g-.096*abs(lag))
  })
 }
 return ({t,a,v,g,j,n,r,span,turn,look,sway,soft})=>{
  body.position.y=(upright?1.082:id==='Sg'?1.219:.968)+.084*sway*soft-.229*r+.075*j+.091*v*sin(a)+(id==='Li2S'?.364*abs(sin(span*tau)):0)
  body.rotation.set(.073*sway*soft-.239*g+.068*v*cos(a),.121*sin(a)*v+turn*.306,.093*sway*soft+(id==='Ar'?-.871*r:0))
  head.rotation.set(-.134+.067*n-.144*j+.063*r,look*.666+turn*.175+(seal?.215:0),.092*soft*sin(t*2.566))
 }
}
