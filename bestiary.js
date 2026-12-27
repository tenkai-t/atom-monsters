// Field species 13–62. Local rest lengths are measured from a planted foot.
// Each mount is a poseable piece of the skeleton, not a projected portrait.
import {dome,shingle,digits,lowTail,waterline,geckos} from './carapace.js?v=540'
import {dragonSpine,regalia,pauldrons} from './heralds.js?v=540'
import {putFilm,Skin,PI,tau,joint,sin,cos,abs,max,min,sat,tint,smooth,atan2} from './sculpt.js?v=540'
import {two,fade,white,cream,amber,red,mask,pinna,plant,stance,fringe,flexor,haunch,plume,toes,jewel,footShadow} from './plumage.js?v=540'
import {face} from './portraits.js?v=540'
import {lids} from './hakumo.js?v=540'
const navy=0x353453,jet=0x302939,sky=0x8fd5f5,leaf=0x94ce4a,rose=0xff7769,ice=0xd9f6ff,honey=0xf1a42e,pearl=0xfffaf2,steel=0x536589
// Coat, markings, shoulder height, half-width, nose root, length, cranial scale, paw width.
const forms={
 C:[0x484359,0xa2a1b2,.672,.468,.542,.697,1.06,.15],
 F:[0xffdc75,cream,.61,.311,.518,.56,.933,.106],
 Ne:[0x392d50,0xffcfab,.472,.282,.661,.73,1.014,.082],
 Mg:[0xd6dfed,white,.77,.381,.487,.598,.89,.105],
 Al:[0xaca8be,white,.574,.35,.513,.572,.942,.103],
 Si:[0xd99850,cream,.497,.381,.687,.691,.907,.135],
 S:[0xffc148,0xffe8af,.432,.31,.661,.701,1.026,.097],
 Ca:[0xffecd8,0xfffbfa,.885,.335,.546,.64,.849,.091],
 Cu:[0xce643e,0xffcf97,.441,.451,.788,.622,.904,.146],
 Zn:[0x67779c,cream,.495,.414,.711,.664,.91,.124],
 CH4:[0x463747,0xc49363,.621,.494,.487,.673,1.074,.17],
 Fe2O3:[0x914539,0xed8254,.697,.55,.687,.802,.937,.178],
 NaOH:[white,cream,.697,.347,.526,.576,.941,.111],
 C2H4:[0xed8859,cream,.592,.346,.435,.506,.945,.111],
 MgO:[0xe6e5f2,white,.733,.356,.512,.555,.855,.094],
 SiO2:[0xe3beac,pearl,.477,.434,.524,.683,.825,.121],
 H2S:[0xf2ad34,0xffe1a8,.436,.31,.611,.697,.99,.096],
 SO2:[0xffca3a,pearl,.557,.315,.459,.57,.95,.109],
 CaO:[0xe4dad4,white,.597,.493,.649,.725,.91,.153],
 KCl:[0xcebce9,white,.825,.311,.448,.5,.852,.129],
 CuO:[0x343246,0xc78358,.394,.466,.769,.619,.896,.125],
 CuCl2:[0x3caaa1,0xffe4bd,.451,.44,.751,.629,.881,.144],
 CO:[0x343042,0x8d8090,.633,.351,.55,.567,.921,.121],
 CH3OH:[0x44394b,0xa9969c,.695,.423,.538,.668,1.01,.145],
 F2:[0xfadc72,white,.653,.362,.516,.638,.746,.123],
 LiF:[0xffedb9,pearl,.519,.31,.51,.586,.943,.096],
 Al2O3:[0xd0e6ff,pearl,.736,.369,.581,.698,.916,.117],
 ZnO:[0xf7ccb8,pearl,.486,.416,.698,.659,.919,.134],
 HF:[white,cream,.513,.305,.456,.534,.896,.109],
 ZnCl2:[0x475674,0x7786a2,.53,.473,.604,.743,.797,.141],
 H2O2:[0xe4f2ff,white,.488,.278,.637,.774,.824,.102],
 Cl2:[0xa4d943,0xf3ffd4,.469,.275,.588,.656,.948,.105],
 HCl:[0xecffcb,white,.564,.304,.659,.709,.88,.101],
 Ag:[0x99b9e2,white,.779,.366,.625,.704,.928,.124],
 Pt:[0xdbd5df,white,.764,.359,.64,.74,.866,.111]
}
function spray(s,x,y,z,X,Y,Z,r,a,b,k=0,dir=[0,0,1]){
 plume(s,[[x,y,z,r*.3,r*.24],[x+X*.32,y+Y*.42,z+Z*.29,r*.93,r*.47],[x+X*.767,y+Y*.74,z+Z*.61,r*.745,r*.39],[x+X,y+Y,z+Z,.001,.001]],a,b,dir,k,true)
}
function prism(s,x,y,z,r,h,c,dx=0,dz=0){
 const shape=[[0,.012],[.14,.92],[.64,1],[.731,.77],[1,.002]]
 s.grid(6,4,(u,v,i,j)=>{
  const [f,q]=shape[j],a=tau*u
  s.point(x+dx*f+sin(a)*r*q,y+f*h,z+dz*f+cos(a)*r*q,tint(c,white,.06+.46*f+.21*sin(a*2)),11)
 },true)
}
function spiral(s,x,y,z,r,d,c,end){
 const p=Array.from({length:27},(_,i)=>{const a=i*.29,m=r*(1-.031*i);return [x+d*m*cos(a),y+m*sin(a),z+i*.002,r*.157*(1-.031*i)]})
 s.stroke(p,fade(c,end),1,[0,0,1],7,2)
}
function attach(B,parent,x,y,z,make){
 const g=joint(parent,x,y,z),s=new Skin()
 make(s);if(s.count)s.put(g,B.paint,B.fine)
 return g
}
function glidingWings(B,body,id,guard){
 const redWing=id==='SO2',crystal=id==='LiF'
 const edge=redWing?0xffbc52:crystal?0xf1c374:0xba96a5
 const color=redWing?0xc12f34:crystal?0x87cce6:0xac98ce
 const handles=[]
 for(const d of two){
  const bone=joint(body,d*.218,.133,.154),foil=new Skin(),lace=new Skin()
  const span=guard?1.23:1
  const tips=[[.062,-.373,-.281],[.429,-.608,-.196],[.859,-.484,-.116],[1.156,-.121,-.035],[1.032,.264,.024]]
  function at(u,v){
   const t=v*4,i=min(3,Math.floor(t)),f=t-i,p=smooth(0,1,f),a=tips[i],b=tips[i+1]
   const notch=.117*sin(PI*f),fold=sin(PI*u)
   const x=a[0]*(1-f)+b[0]*f-notch*v
   const y=a[1]*(1-f)+b[1]*f+notch*(1-v)
   const z=a[2]*(1-p)+b[2]*p-.112*sin(PI*f)
   return [d*span*(1.032+(x-1.032)*u),span*(.264+(y-.264)*u+.064*fold),z*u-.095*fold]
  }
  // The inner triangle connects to the shoulder, without a gap on the upstroke.
  foil.grid(19,12,(u,v)=>{
   const [x,y,z]=at(u,0)
   foil.point(x*v,y*v,z*v-.05*sin(PI*v),tint(color,cream,.376+.183*u),11,u,v)
  },false,d>0)
  foil.grid(19,48,(u,v)=>{
   const rib=Math.cos(8*PI*v)
   foil.point(...at(u,v),tint(color,white,(redWing?.048:.152)+.184*(1-u)+.094*rib),11,u,v)
  },false,d>0)
  putFilm(foil,bone,B,redWing?.845:crystal?.502:.647,true)
  for(let j=0;j<5;j++){
   const points=Array.from({length:10},(_,k)=>[...at(k/9,j/4),.024-.017*k/9])
   lace.stroke(points,fade(edge,cream),0,[0,0,1],7,2)
  }
  lace.line(Array.from({length:49},(_,k)=>at(1,k/48)),.012,edge,1,6,[0,0,1],1)
  if(redWing)for(let j=0;j<3;j++){
   const band=Array.from({length:12},(_,k)=>{
    const t=k/11,[x,y,z]=at(.959-.253*sin(PI*t),.25*(j+.052+.892*t))
    return [x,y,z+.014,.026*sin(PI*t)+.002]
   })
   lace.stroke(band,0xffcd64,2)
  }
  if(crystal)for(let j=0;j<4;j++)jewel(lace,...at(.786,.119+.25*j),.038,white)
  lace.put(bone,B.paint)
  handles.push({bone,d,wrist:joint(bone,...at(0,0))})
 }
 function beat(t,v,j,n,r,turn,e){
  for(const {bone,d} of handles){
   const phase=8.564*t+d*.056
   bone.rotation.set(.093*cos(phase),d*(.152+.351*v+.13*cos(phase)+r*.694),d*(.159+.211*sin(phase)+.228*j-.217*r)-.15*turn)
  }
 }
 beat.hand=(d,out,parent)=>{
  const wrist=handles[d===-1?0:1].wrist
  wrist.getWorldPosition(out)
  return parent.worldToLocal(out)
 }
 return beat
}
function wings(B,body,id,base,guard){
 if(['Al','SO2','LiF'].includes(id))return glidingWings(B,body,id,guard)
 const dragon=['Pt','Al2O3'].includes(id),four=id==='H2SO4',motes=[]
 for(const d of two)for(let row=0;row<=(four?1:0);row++){
  const c=id==='H2SO4'?0xffd680:id==='Pt'?0xffeca9:id==='Al2O3'&&d===1?0x2e85ed:0xef3939
  const jointWing=joint(body,.263*d,row?-.043:.147,row?-.32:.095)
  const wing=joint(jointWing,d*.263,0,-.056),w=(row?.67:1)*(dragon?1.272:1.019)*(guard?1.156:1)
  const span=new Skin()
  span.oval(.14*d,.017,0,.227,.13,.203,base)
  span.put(jointWing,B.paint,B.fine)
  const s=new Skin()
  if(id==='Pt'){
   const sail=new Skin(),rib=amber
   // The curved trailing edge meets each finger at a scallop tip.
   const surface=(u,v)=>{
    const pocket=abs(sin(PI*5*v)),arc=sin(PI*u)
    const span=.38+.74*sin(PI*v*.87)+.25*v-.122*pocket
    return [d*w*span*u,(-.61+1.32*v+.121*pocket)*u+.246*arc,-.12*u-.36*u*(1-v)-.11*pocket*arc]
   }
   sail.grid(18,40,(u,v)=>{
    sail.point(...surface(u,v),tint(c,white,.11+.49*v+.16*sin(PI*u)),11)
   },false,d<0)
   putFilm(sail,wing,B,.57,true)
   for(let j=0;j<=5;j++){
    const path=Array.from({length:9},(_,i)=>[...surface(i/8,j/5),(j===5?.064:.024)*(1-.78*i/8)])
    s.stroke(path,fade(rib,j===5?cream:c),1,[0,0,1],8,2)
   }
   s.line(Array.from({length:41},(_,i)=>surface(1,i/40)),.011,rib,1,6,[0,0,1],1)
  }
  for(let i=0;i<8;i++){
   const a=four?(row?-.078:.944)-.117*i:.81-i*.201,h=w*(1-.053*i)
   for(let l=0;l<2;l++){
    const width=l?.603:1,y=sin(a)*h*width
    spray(s,0,.06,.115*l,d*h*cos(a)*width,y+.137,-.109-.066*i,.131,four?(l?0xffce71:cream):id==='Al2O3'?c:l?base:c,four?white:l?c:tint(c,white,.58),dragon&&id!=='Al2O3'?11:0)
   }
  }
  s.put(wing,B.paint,B.fine)
  motes.push({d,row,jointWing,wing})
 }
 return (t,v,j,n,r,turn,entry)=>{
  const air=max(v,j,n*.48,guard?.853:dragon?.463:.67,entry),beat=t*(dragon?5.33:8.564)
  for(const {d,row,jointWing:g,wing:w} of motes){
   g.rotation.set(.17*cos(beat)+.34*row,d*(four?.12:.58)*(1-air),d*(four?.126*sin(beat-row*.74):.518*air-.381+.42*air*sin(beat-row*.74)-row*.417)-turn*.26)
   w.rotation.set(.177*sin(beat+.22),d*((four?.11:.992)*(1-air)+.07),d*((four?.092:.23)*air*sin(beat-.62)-.18*r))
  }
 }
}
function pelt(B,body,id,c,q,l,guard){
 const shell=['Si','SiO2','Zn','ZnO','ZnCl2','Fe2O3','Cu','CuO','CuCl2','CaO'].includes(id)
 const terrapin=['Cu','CuO','CuCl2'].includes(id),rust=id==='Fe2O3'
 const mantle=joint(body,0,.182,-.122),moving=[],s=new Skin()
 if(terrapin){
  dome(s,id)
 }else if(shell){
  const scales=['Zn','ZnO','Si'].includes(id),spikes=id==='SiO2',n=rust||id==='CaO'?3:5
  for(let i=0;i<n;i++){
   const f=i/(n-1),y=.164+.117*sin(PI*f),z=.409-.933*f
   const tier=attach(B,mantle,0,y,z,g=>{
    if(spikes||rust){
     for(let k=rust?0:-3;k<=(rust?0:3);k++){
      const a=k*.437,rr=rust?.235:.124,len=(rust?.429:.477)+.223*sin(f*PI)-.039*abs(k)
      prism(g,sin(a)*.355,cos(a)*.23-.124,z*.039,rr,len*cos(a),rust?0xf88c48:k%2?ice:0xa29cef,len*sin(a),-.25*f-.072)
     }
    }
    if(scales){
     const edge=id==='ZnO'?0xda7f7f:id==='Si'?0xf7ce8a:0xf9bb67
     const base=id==='Si'?0x76657a:id==='ZnO'?0xffcecf:0x384d77
     for(let k=-3;k<=3;k++)shingle(g,k*.497+.074*(i%2),-.289,.474-.066*f,base,edge,.39-.057*f,white)
    }else if(!spikes)for(let k=-2;k<=2;k++){
     const a=k*.64,x=sin(a)*(rust?.59:.48)
     const plate=id==='Si'?0xd3cfcd:id==='ZnO'?pearl:rust?0xab5035:c
     g.oval(x,cos(a)*.446-.31,0,.232,.123,.246,tint(plate,white,.056*(i%3)),1,8,6,-a,-.24)
     g.line([[x-.126*cos(a),cos(a)*.48-.195+.126*sin(a),0],[x,cos(a)*.48-.188,-.117],[x+.126*cos(a),cos(a)*.48-.195-.126*sin(a),0]],.014,id==='ZnO'?rose:id==='Si'?sky:0xffd48e,1)
    }
   })
   moving.push(tier)
  }
  if(rust||id==='ZnCl2')for(const d of two){
   s.oval(d*.489,.065,.426,.26,.29,.294,rust?0x6e3534:steel,1,8,6)
   pauldrons(s,d,rust,guard)
  }
 }
 if(id==='ZnO'){
  s.stroke([[0,.29,-.179,.04],[0,1.176,-.21,.034],[0,1.223,-.2,.046]],honey)
  for(let i=0;i<10;i++){
   const a=tau*i/10
   s.stroke([[0,1.226,-.22,.035,.029],[sin(a)*.36,1.177,cos(a)*.36-.22,.178,.081],[sin(a)*.67,1.032,cos(a)*.67-.22,.243,.063],[sin(a)*.751,.941,cos(a)*.751-.22,.168,.039]],fade(white,0xffbbca),0,[0,1,0])
  }
  jewel(s,0,1.264,-.21,.115,rose)
 }
 if(id==='C')prism(s,0,.234,-.314,.237,.771,sky,.095,-.228)
 if(id==='H2S')for(const d of two){
  s.stroke([[d*.103,.129,.06,.037],[d*.163,.34,-.053,.049],[d*.091,.573,-.096,.049],[d*.143,.686,-.113,.023],[d*.177,.624,-.113,.001]],fade(cream,white),0)
 }
 if(id==='S')for(let i=0;i<5;i++){
  prism(s,0,.021,.38-i*.214,.149,.202+.235*sin(i*.879),honey,0,-.078)
  for(const d of two)prism(s,d*.156,-.01,.336-i*.192,.087,.174+.085*sin(i*.802),cream,d*.055,-.048)
 }
 if(id==='C2H4')for(const d of two)spray(s,0,.244,.046,d*.435,.54,-.181,.173,0x39804b,leaf)
 if(id==='HCl'||id==='KCl'||id==='Cl2')for(let i=0;i<11;i++){
  const a=tau*i/11
  spray(s,0,.268,.344,sin(a)*.65,cos(a)*.537-.223,-.55,.194,leaf,i%2?cream:0xc0ff89)
 }
 if(['Ag','Al2O3','Pt'].includes(id))for(let i=0;i<6;i++){
  for(let d=-1;d<=1;d++)spray(s,d*.161,.281,.31-.146*i,d*.184,.395-.091*abs(d),-.325,.125,c,id==='Pt'?0xffecab:ice,11)
 }
 if(s.count)s.put(mantle,B.paint,B.fine)
 return (t,j,n,r,entry)=>{
  mantle.rotation.x=.017*sin(t*3.2)+.124*j-.17*n
  if(id==='ZnO')mantle.rotation.z=.17*sin(t*1.65)+.319*j
  moving.forEach((m,i)=>{
   const q=entry>0?smooth(.06+.111*i,.32+.122*i,entry):j*(.54+.46*cos(t*6-.91*i))
   m.rotation.x=-.392*q-.176*r
   m.scale.y=1+.362*q
  })
 }
}
function crown(B,neck,id,base,second,side){
 const ears=[],s=new Skin(),low=['Ne','H2S','S','Si','Cu','CuO','CuCl2','ZnO','Zn','ZnCl2'].includes(id)
 const round=['C','CH3OH','CH4','CaO','Cl2'].includes(id),goat=['Mg','MgO'].includes(id)
 const pet=id==='Zn'||id==='ZnO',lizard=geckos.has(id),turtle=waterline.has(id)&&!lizard
 const collar=low?fringe(neck,B,id,base,second,'shield',lizard||turtle?.525:.814):null
 const style=id==='Ne'||id==='S'||id==='H2S'?'fin-Na':id==='Cu'||id==='CuO'?'fin-O':id==='CuCl2'?'fin-H2O':id==='Si'?'fin-K':id==='ZnO'?'O':id==='Zn'?'H2O':id
 const eyes=low?face(neck,B,[[-.367,.003,.006,.051],[-.307,.265,.254,.069],[-.211,.409,.381,.089],[-.075,.487,.461,.073],[.051,.478,.452,.032],[.194,.429,.407,-.019],[.321,.292,.282,-.024],[.395,.104,.119,-.036],[.414,.003,.004,-.032]],style,.414,-.372,(a,y)=>{
  const edge=(pet?.183:-.047)-.064*cos(a*3)
  return tint(base,second,smooth(edge+.045,edge-.032,y)*smooth(2.55,1.47,abs(a)))
 }):mask(neck,B,id,base,second)
 if(pet)for(const d of two){
  s.oval(.342*d,.269,-.107,.164,.242,.119,base,0,20,14,-.405*d)
  s.oval(.348*d,.283,-.016,.112,.164,.051,0xf69a8d,0,16,11,-.405*d)
 }
 if(id==='Ne')for(const d of two){
  s.stroke([[.043*d,.252,.32,.004],[.26*d,.246,.257,.018],[.385*d,.16,.164,.015],[.428*d,-.004,-.08,.006]],fade(cream,red),2)
 }
 if(id==='CH4'||id==='C2H4'){
  for(const d of two){
   spray(s,0,.327,.121,d*.253,.243,-.105,.114,0x678536,leaf)
  }
 }
 if(id==='SiO2')for(const d of two)prism(s,.398*d,.061,.114,.101,.26,red,.062*d)
 if(id==='C'||id==='CH3OH'||id==='CH4'||id==='Ag'){
  for(let i=-6;i<=6;i++){
   const a=i*.235
   spray(s,.31*sin(a),-.227,.274*cos(a),.237*sin(a),-.271+.042*cos(i*3),.169*cos(a),.089,second,id==='CH4'?0xe4bd7f:white)
  }
 }
 if(id==='CaO'){
  s.stroke([[0,-.063,.431,.141],[0,.012,.524,.11],[0,.204,.542,.085],[0,.383,.516,.026],[0,.467,.456,.001]],fade(0xf8a99b,white))
  for(let j=0;j<3;j++)s.hoop(0,.064+j*.072,.528,.098-j*.018,.091-j*.012,.013,j===1?red:cream,1,24,6)
 }
 if(id==='Fe2O3'||id==='ZnCl2')for(let j=0;j<3;j++){
  s.oval(0,.297,.054-j*.118,.429-j*.012,.16,.333,steel,1,9,6)
  s.cube(0,.211,.38,.129,.111,.046,honey,1,0,0,.78)
 }
 if(id==='CO'||id==='MgO')spray(s,0,.287,.095,.09,.501,-.318,.162,0xc1282c,rose)
 if(id==='NaOH'||id==='CO'||id==='Ag')for(let j=-2;j<=2;j++)spray(s,0,.247,0,j*.126,.298-.053*abs(j),-.366,.126,base,white)
 if(id==='Ca'||id==='Mg'||id==='MgO')for(let j=-1;j<=1;j++)s.oval(j*.106,.379,.015,.137,.106,.19,white)
 for(const d of two){
  if(!low&&id!=='H2O2'&&id!=='SiO2'&&id!=='Fe2O3'&&!(id==='HF'&&d<0)){
   const long=['KCl','HCl','HF'].includes(id),bat=['Al','SO2','LiF'].includes(id),f=id==='F'||id==='F2'
   const ear=pinna(neck,B,d,round?'Cl':long?'K':'Li',id==='NaOH'?amber:id==='SiO2'?red:base,0xffad91,long?1.192:goat?.639:f?1.418:id==='Al2O3'?.71:1)
   ear.scale.x=f?1.615:bat?1.4:goat?1.31:round?1.48:1.11
   if(round){ear.scale.y=1.032;ear.position.x=d*.301}
   if(goat){ear.position.y=.128;ear.position.x=d*.363}
   if(f)ear.scale.y=id==='F'?1.56:1.31
   if(bat)ear.scale.y=1.403
   if(long)ear.scale.z=1.38
   ears.push([ear,d])
  }
  if(goat){
   const horn=joint(neck,d*.372,.351,-.123),a=new Skin()
   a.stroke(Array.from({length:27},(_,i)=>{const p=.124+i*.269,w=.286-i*.008;return [d*(.17-w*cos(p)),.052+w*sin(p),.074+i*.003,.116-.00397*i]}),fade(id==='Mg'?0x344f50:0xa6938a,cream),1)
   for(let j=0;j<3;j++)spray(a,.32*d,.13-j*.072,.105,d*.221,.121,-.055,.068,0x559d65,id==='Mg'?leaf:0xffdd7c)
   a.put(horn,B.paint,B.fine)
  }
  if(id==='Ca'){
   for(let j=0;j<4;j++){
    const x=d*(.318+j*.044),h=.982-.064*j
    s.stroke([[d*.201,.239,-.052,.063],[d*.319,.555,-.14,.052],[x,h*.773,-.139,.04],[d*(j*.156+.175),h,-.177,.076],[d*(j*.163+.158),h+.083,-.211,.001]],fade(0xc89d71,pearl),1)
   }
  }
  if(id==='H2S'){
   for(let i=0;i<6;i++){
    const a=i*tau/6
    s.oval(d*(.437+.029*cos(2*a)),-.132+.105*sin(a),.183+.093*cos(a),.117,.128,.117,cream)
   }
  }
  if(id==='NaOH'||id==='HF'){
   for(let j=0;j<3;j++){
    spray(s,d*.337,-.052-j*.054,.105,d*(.386-.056*j),.163-j*.094,-.08,.106,white,id==='NaOH'&&j!==2?red:white)
    if(id==='NaOH')s.line([[d*.194,-.186,.436],[d*.567,-.154-.054*j,.359],[d*.84,-.069-.146*j,.422]],.007,amber)
   }
  }
  if(id==='H2O2'){
   plume(s,[[d*.105,.287,.089,.053],[d*.145,.479,.025,.116],[d*.182,.626,-.181,.092],[d*.204,.721,-.468,.001]],red,0xe22e3a,[d,0,1],0,true)
   for(let j=-2;j<=2;j++){
    const x=d*(.54+.057*j)
    plume(s,[[d*.217,.237,.092,.097],[d*.388,.281,-.14,.148],[x,.202,-.343,.144],[x*1.13,-.074,-.469+.091*j,.107],[x*1.06,-.324+.044*j,-.434+.124*j,.001]],white,j%2?0xd9daff:cream,[d,0,1])
   }
  }
  if(id==='Al2O3'||id==='Pt')s.stroke([[d*.205,.273,0,.088],[d*.297,.606,-.17,.071],[d*.413,.811,-.34,.016],[d*.482,.874,-.401,.001]],fade(amber,white),1)
 }
 if(id==='Al2O3'||id==='Pt')for(let j=-1;j<=1;j++)prism(s,j*.156,.342,.094,.101,.391-abs(j)*.093,id==='Pt'||!j?amber:j<0?red:sky,j*.076,-.066)
 if(s.count)s.put(neck,B.paint,B.fine)
 return (t,v,j,n,look,r,entry,p,turn,soft)=>{
  if(low){
   eyes(max(r,lids(t,.317)),r<.35&&(j>.537||sin(t*1.5)>-.59))
   collar(t,j,r,v,p,turn,soft,n)
  }else eyes(t,j,r,v,p,turn,soft,n)
  neck.rotation.set((lizard?-.196:turtle?-.164:-.116)+.041*sin(2.1*t)+.235*n-.222*j+.285*r,.69*look+.077*sin(t*1.68)-(id==='H2O2'?.203:0)+(lizard?.419:turtle?.349:id==='ZnO'?-.272:id==='Zn'?.279:0)+side*(.19+.686*entry),.064*cos(t*1.97)+side*.053)
  for(const [ear,d] of ears)ear.rotation.z=d*((goat?-1.41:id==='F'||id==='F2'?-.097:0)+.107*n-.116*v+.069*sin(3.3*t+d)-.381*r+(id==='F'?.294*j*sin(t*4+d*1.57):id==='F2'?.342*entry:0))
 }
}
function brush(B,body,id,base,l){
 const plumed=['F','F2','Ag','HCl','H2O2','LiF','Al','SO2','HF','C2H4','CH4','NaOH'].includes(id)
 const bat=['LiF','SO2','Al'].includes(id)
 const long=['Ne','S','H2S','H2O2','Ag','Pt','Al2O3','LiF','C2H4'].includes(id)
 const s=new Skin(),stem=joint(body,0,.033,-l*.79)
 if(id==='Cl2')return ()=>{}
 if(geckos.has(id)||id==='Si'){
  lowTail(s,id)
 }else if(id==='H2O2'){
  for(let j=-2;j<=2;j++){
   const x=.068*j
   plume(s,[[0,0,0,.078],[x,.081,-.316,.109],[x,.318,-.647,.134],[x*.91,.638,-.661,.126],[x*.78,.767,-.396,.086],[x*.596,.648+.087*j,-.166,.001]],j%2?0x348cfd:0x58b6ff,ice,[1,0,0],11,true)
  }
 }else if(bat){
  const color=id==='LiF'?red:id==='Al'?0xb39cbd:0xe5a763
  for(let i=-3;i<=3;i++){
   const x=i*.078,r=i?.156:.259
   s.stroke([[0,0,0,.071],[x*.73,-.159,-.379,r*.83],[x,-.225,-.663,r],[x*.88,-.153,-.983,r*.66],[x+.05,.018+i*.037,-1.213+.047*abs(i),.002]],v=>tint(i%2?color:base,id==='LiF'?red:cream,smooth(.31,.91,v)),0,[1,0,0],10,4)
  }
 }else if(plumed||long){
  const up=id==='HF'||id==='C2H4',h=up?1.42:plumed?.853:.708
  const wide=id==='F'||id==='F2'||id==='C2H4'?.397:plumed?.299:.14,c=id==='LiF'?red:id==='HF'?amber:base
  const draw=(x,z,w=wide)=>[[x,0,0,.089],[x,.009,-.428,w*.65],[x,.262*h,-.803,w],[x,.756*h,-.954,w*.953],[x,h,-.873,w*.602],[x*.881,h*1.036,-.52,w*.19],[x*.737,h*.921,-.399,.003]]
  s.stroke(draw(0),v=>tint(c,id==='Ne'?rose:id==='S'||id==='H2S'?amber:white,smooth(.46,.734,v)),0,[1,0,0],18,4)
  if(plumed)for(let j=-3;j<=3;j++){
   const side=j*.048
   spray(s,side,.128,-.54,side*1.7,h*.57-.048*abs(j),-.53,.137,c,id==='LiF'?rose:pearl,0,[1,0,0])
   spray(s,side,.44*h,-.81,side*.82,h*.525,-.293+.022*abs(j),.09,c,id==='LiF'?rose:pearl,0,[1,0,0])
  }
  if(id==='C2H4'||id==='HF'){
   const r=id==='HF'?.462:.507
   const curl=Array.from({length:31},(_,i)=>{
    const a=i*.221,R=r*(1-i*.022)
    return [0,.87+R*sin(a),-.613-R*cos(a),.17-i*.004]
   })
   s.stroke(curl,fade(c,cream),0,[1,0,0],14,2)
  }
  if(id==='CH4')for(let i=0;i<3;i++)s.oval(0,.16+i*.166,-.694-.102*i,.314,.103,.296,jet,0,13,9,0,-.428)
 }else{
  for(let j=-1;j<=1;j++)spray(s,0,0,0,j*.122,.224,-.407,.136,base,id==='CuO'||id==='CH3OH'&&j===0?red:id==='CO'?navy:white)
 }
 s.put(stem,B.paint,B.fine)
 return (t,p,v,j,turn,r,back)=>{
  if(geckos.has(id)||id==='Si'){
   stem.rotation.set((id==='H2S'?.841:0)+.049*sin(2.66*t)+.103*v+.187*j,.108*sin(2*t+.46)+.127*v*cos(tau*p)-turn*.45,.04*sin(3.4*t))
   return
  }
  if(bat){
   stem.rotation.set(-.823+.082*sin(t*3.3),id==='SO2'?1.34:-1.34+.14*sin(t*2.04)-.25*turn,-.183,'YXZ')
   return
  }
  stem.rotation.set(.063*sin(t*2.9)+.108*v*cos(tau*p)+.226*j-.221*r,-.58-.41*back+sin(t*2.04)*.173-.43*turn,-.27+.102*cos(t*2.3)+.273*r)
 }
}
function walker(B,id,guard){
 const [base,q,h,w,z,l,a,paw]=forms[id],slim=['Ne','S','H2S','H2O2'].includes(id),flat=h<.51
 const root=joint(),flip=id==='CH4'?joint(root,0,h):null,mount=flip?joint(flip,0,-h):root
 const body=joint(mount,0,h),headY=id==='H2O2'?.652:geckos.has(id)?id==='Ne'?.52:.413:waterline.has(id)?.365:flat?.278:id==='Fe2O3'?.191:id==='Ca'?.619:.417,rib=new Skin(),legs=[],heads=[],f2=id==='F2'
 const membrane=['SO2','Al','LiF','Al2O3','Pt'].includes(id)
 const cape=membrane?wings(B,body,id,base,guard):null
 footShadow(root,w+.279,l+.347)
 const plush=['CH4','F2','Al','H2O2','NH3'].includes(id)
 rib.oval(0,0,0,plush?w*1.11:w,plush?w*1.135:flat?w*.784:w*1.065,l,(v,u)=>tint(base,q,smooth(.478,.264,v+.038*cos(4*u))),0,29,19)
 if(id==='H2O2')for(const d of two){
  for(let j=0;j<7;j++){
   const u=j/6,y=.433-.313*sin(u*PI*.743),z=.564-u*1.13
   plume(rib,[[d*.149,y+.08,z,.021],[d*.248,y+.049,z-.04,.071],[d*.274,y+.078,z-.132,.063],[d*.211,y+.171,z-.241,.001]],0x328cef,0x91d6ff,[d,0,0],11)
  }
 }
 if(id==='C2H4')for(let d of two)spray(rib,0,.304,.052,d*.58,.617,-.053,.191,0x358654,leaf)
 if(geckos.has(id))for(const d of two){
  if(id==='Ne'){
   const spine=[[d*.096,.322,.596],[d*.169,.182,.342],[d*.144,.182,.116],[d*.141,.165,-.263],[d*.117,.081,-.622]]
   rib.line(spine,.055,0xd13e34,0)
   rib.line(spine.map(([x,y,z])=>[x+d*.021,y+.039,z]),.021,0xffc56b,2)
  }else for(let j=0;j<14;j++){
   const z=.454-.071*j,y=.084+.069*cos(j*2.33)
   const x=w*Math.sqrt(max(.006,1-(z/l)**2-(y/(w*.784))**2))
   rib.oval(d*x,y,z,.034,.041,.053,j%2?0xc87226:0x954426)
  }
 }
 if(!flat)for(let i=0;i<13;i++){
  const b=tau*i/13,x=sin(b),f=cos(b)
  spray(rib,x*.267,.264,.242+f*.206,x*.143,-.351+.081*cos(5*b),f*.138,.113,base,id==='CO'?0x958d99:q,0,[x,0,f])
 }
 if(id==='CH4'){rib.hoop(0,.131,.569,.104,.104,.026,amber,1);jewel(rib,0,.037,.604,.063,amber)}
 for(const d of f2?two:[0]){
  const g=joint(body,d*.407,headY,z)
  rib.stroke([[d*.197,0,.09,.226],[d*.221,headY*.55,z*.7,.273],[d*.407,headY,z,.241]],waterline.has(id)?fade(base,q):base)
  g.scale.setScalar(a);if(guard)regalia(B,id,g,d);heads.push(crown(B,g,id,base,q,d))
 }
 if(!membrane&&!waterline.has(id))haunch(rib,w,w*(flat?.784:1.065),l,base,q,flat?'plate':slim?'silk':'down')
 rib.put(body,B.paint,B.fine)
 const fur=pelt(B,body,id,base,q,l,guard),tail=brush(B,body,id,base,l)
 for(const d of two)for(const hind of [0,1]){
  const x=w*d*(slim?1.152:.687),f=l*(hind?-.546:.536),leg=joint(mount,x,h,f),foot=joint(mount,x,.09,f+.066)
  const s=new Skin(),b=new Skin(),c=['CH3OH','CH4','H2O2','C2H4','KCl'].includes(id)?white:q
  s.stroke([[0,.113,0,paw*.461],[0,0,0,paw*1.286],[d*(flat?.087:0),-.32*h,hind?.06:-.046,paw*1.149],[d*(flat?.133:0),-.553*h,hind?-.061:0,paw*.787],[0,-h+paw*.736,.012,paw*.693]],fade(base,c),0,[0,0,1],13,4)
  if(waterline.has(id)||id==='Si'){
   digits(b,id,d,hind,id==='CuCl2'||geckos.has(id)?base:tint(base,q,.286))
  }else if(id==='ZnCl2'&&!hind){
   for(const j of two)b.stroke([[0,.032,0,.115],[j*.135,.084,.146,.081],[j*.118,.057,.324,.053],[j*.063,.034,.351,.021]],leaf,1,[0,1,0],6,1)
  }else if(['Mg','MgO','Ca'].includes(id)){
   for(const j of two)b.oval(.047*j,0,.017,.068,.088,.128,0x654339,1,9,6)
  }else{
   toes(b,0,0,0,paw,c,id==='Fe2O3'||id==='Si'?cream:0)
   if(slim)for(let j=-2;j<=2;j++)b.oval(.055*j,0,.125-.01*j*j,.035,.037,.053,id==='Ne'?rose:cream)
   if(id==='CH4')for(let j=0;j<6;j++)b.oval(cos(j)*.126,.108,sin(j)*.119,.106,.103,.103,white)
  }
  if(cape?.hand&&!hind){
   b.oval(0,-.082,.015,.057,.021,.059,rose)
   for(let i=-1;i<=1;i++)b.oval(i*.044,-.081,.113-.014*abs(i),.023,.015,.026,rose)
  }
  b.put(foot,B.paint,B.fine)
  const flex=flexor(s.put(leg,B.paint,B.fine),h-paw*.736,hind,flat?.492:.836)
  legs.push({d,hind,x,f,leg,foot,flex})
 }
 const beat=2.217+z*1.763+w,pace=slim?.181:guard?.281:.232
 function animate({time:t,phase:p=0,run:v=0,turn=0,look=0,joy:j=0,notice:n=0,rest:r=0,gesture=-1,entry=0,back=0,calm=false,strideLength=0}){
  const rhythm=sin(tau*2*p),g=smooth(.06,.67,gesture)*smooth(3.1,2.17,gesture),e=calm?0:sin(PI*entry),lift=['Al','SO2','LiF'].includes(id)?(.494+.071*sin(t*4.282))*(1-r)+.19*v:membrane?.284*v:0
  const glide=['Al','SO2','LiF'].includes(id)?(1-r)*(1-.32*v):0
  const bound=id==='H2O2'&&guard?(1-r)*(1-v)*(.969+.031*sin(t*3.6)):0
  const hop=.273*bound+(id==='CH4'?.472*max(g,e):id==='KCl'?.18*v*max(0,rhythm):0)
  // The paws and torso somersault together around the airborne center. Keep the shadow on the ground.
  if(flip){
   flip.position.y=h+hop
   mount.position.y=-h-hop
   flip.rotation.x=tau*smooth(.669,2.09,gesture)
  }
  body.position.y=h+.017*sin(t*beat)-.035*v*rhythm+.055*j-.39*h*r+lift+hop
  body.rotation.set(.041*v*cos(tau*2*p)-.079*j+.099*n-.146*bound,slim?.233*v*sin(tau*p):0,-turn*.142+.023*rhythm*v)
  heads.forEach((fn,i)=>fn(t+.17*i,v,j,n+(id==='CaO'?.911*g:0),look,r,e,p,turn,calm?.16:1))
  fur(t,j,n,r,entry);tail(t,p,v,j,turn,r,back);cape?.(t,v,j,n,r,turn,e)
  for(const {d,hind,x,f,leg,foot,flex} of legs){
   const q=(p+(hind?.468:0)+(d>0?.5:0))%1,contact=stance(strideLength,pace),air=sat((q-contact)/(1-contact))
   const reach=!hind&&d===1&&['C','Mg','NaOH'].includes(id)?g:0
   if(glide&&!hind){
    // The wrist follows the membrane through the whole wing beat.
    cape.hand(d,foot.position,mount)
    const dx=foot.position.x-x,dy=foot.position.y-body.position.y,dz=foot.position.z-f
    leg.position.y=body.position.y
    leg.rotation.set(-atan2(dz,-dy),0,atan2(dx,Math.hypot(dy,dz)))
    leg.scale.y=Math.hypot(dx,dy,dz)/(h-paw*.736)
    foot.rotation.set(-1.312,d*.072,d*.633)
    flex(.047)
    continue
   }
   const dx=(geckos.has(id)?.163*d:0)+reach*.141*sin(3.36*t)+v*slim*.089*sin(q*tau)+d*(id==='CH4'?e*.184:0)
   const up=bound*(hind?.008:.248+.096*d)+.139*glide+.126*v*sin(PI*air)+lift+hop+(id==='C'?.014*reach:reach*.231)
   const dz=bound*(hind?-.393:.28-.121*d)-.158*glide+v*plant(q,contact,pace,strideLength)+reach*(.198+.135*cos(t*3.36))+(hind?-.053:.173)*r
   foot.position.set(x+dx,paw*.767+up,f+.052+dz)
   flex(.066+.716*v*sin(PI*air)+.17*reach+.213*r)
   foot.rotation.set((.18+.288*cos(PI*air))*v*sin(PI*air),d*(slim?.53:.04),id==='CuCl2'?d*.315:0)
   const dh=max(.03,body.position.y-foot.position.y)
   leg.position.y=body.position.y
   leg.rotation.set(-atan2(dz,dh),0,atan2(dx,dh))
   leg.scale.y=max(.317,Math.hypot(dh,dz,dx)/(h-paw*.774))
  }
 }
 animate({time:0});return {root,animate,body}
}
export function companion(B,id,guard){
 if(id==='Cl2'||id==='N2')return twins(B,id,guard)
 if(forms[id])return walker(B,id,guard)
 if(['He','H2CO3','H2SO4','C2H5OH','SO3'].includes(id))return swimmer(B,id,guard)
 return flier(B,id,guard)
}
function flier(B,id,guard){
 const insect=id==='P'||id==='PH3',orb=id==='DME',royal=id==='O3',owl=id==='N'||id==='NO2'||id==='CO2'
 const c={N:0x393063,CO2:0x302838,NH3:0x393669,DME:red,NO:0x242856,NO2:0x865143,O3:0x4746a8,P:0xdc4629,PH3:0xe0392c}[id]
 if(!c)throw Error('Unsupported bird '+id)
 const root=joint(),body=joint(root),neck=joint(body,0,insect?.214:.403,insect?.381:.197),s=new Skin(),tabs=[],feathers=[],crown=[]
 const eyes=mask(neck,B,id,c,id==='NO2'?0xffddae:cream)
 if(owl){
  for(const d of two)for(let j=0;j<4;j++)for(let i=0;i<3;i++){
   const x=d*(.059+.131*i+.062*(j%2)),y=.186-j*.116-.049*i
   const shade=id==='CO2'?0x6e5261:id==='NO2'?0x9e5738:0x645897
   const tip=j===0||i===0?cream:id==='CO2'?0xd5ad7b:id==='NO2'?0xd89c72:0xd3c0fc
   plume(s,[[x*.73,y+.078,.305,.045],[x,y-.012,.402-.012*i,.114,.069],
    [x*1.21,y-.109,.449-.021*i,.091,.054],[x*1.292,y-.237,.442-.031*i,.002,.001]],shade,tip)
  }
 }
 const shadow=footShadow(root,.73,.62)
 neck.scale.setScalar(insect?.812:owl?1.11:.951)
 s.oval(0,.029,-.061,owl?.49:.425,owl?.517:.469,.504,(v,a)=>tint(c,cream,smooth(.49,.135,v+.091*cos(a*5))),0,24,16)
 for(let i=0;i<15;i++){
  const a=i*tau/15,x=sin(a),z=cos(a)
  spray(s,x*.258,.212,.137+z*.215,x*.224,-.29-.11*cos(a*7),z*.237,.113,i%2?c:white,i%2?cream:0xffe397,0,[x,0,z])
 }
 if(!insect)for(const d of two){
  const y=owl?-.605:-.498
  s.stroke([[d*.16,-.276,0,.078],[d*.186,y+.071,.084,.052],[d*.21,y,.189,.078]],fade(0xbd7636,amber))
  for(let i=-1;i<=1;i++){
   s.stroke([[d*.21,y+.03,.146,.044],[d*.244+i*.083,y+.036,.231,.041],[d*.247+i*.096,y-.009,.299,.031],[d*.241+i*.097,y-.037,.316,.004]],fade(amber,0x5a3529))
  }
  for(let j=0;j<3;j++)spray(s,0,0,-.173,d*.121*(j+1),j*.154-.15,-1.018+j*.089,.126,c,royal?0xe898ff:ice,0,[0,1,0])
 }
 s.put(body,B.paint,B.fine)
 const h=new Skin()
 if(!insect)h.stroke([[0,-.077,.407,.066],[0,-.105,.497,.084],[0,-.149,.571,.041],[0,-.206,.601,.001]],fade(amber,0xf18537))
 for(const d of two){
  if(id==='NH3'){
   for(let j=0;j<5;j++){
    const x=d*(.58+.063*j)
    plume(h,[[d*.141,.212,.038,.069],[d*.36,.387,-.033,.163],[x,.303,-.097,.146],[x*1.16,.164-.047*j,-.179,.053],[x*1.17,.018-.047*j,-.221,.002]],white,0xe6d1db)
   }
  }
  if(insect){
   h.stroke([[d*.143,.318,0,.039],[d*.21,.636,.032,.024],[d*.412,.726,.09,.018]],fade(c,id==='P'?amber:white))
   h.oval(d*.412,.726,.09,.067,.077,.063,id==='P'?amber:white,2)
  }
  if(owl){
   const brow=attach(B,neck,d*.03,.142,.343,s=>{
    s.stroke([[0,.061,0,.031],[d*.137,.068,.045,.064],[d*.359,.123,-.111,.097],[d*.604,.397,-.368,.017],[d*.682,.482,-.452,.001]],fade(id==='N'?0xffd94c:id==='CO2'?0x3d324e:0xff6d32,id==='N'?cream:id==='CO2'?0x665283:red))
    spray(s,d*.239,.048,-.185,d*.306,.42,-.291,.149,c,c)
   })
   crown.push({g:brow,d,i:0})
  }
 }
 if(h.count)h.put(neck,B.paint,B.fine)
 if(royal||id==='DME'||id==='NH3'||id==='NO')for(let i=0;i<(id==='NO'||id==='NH3'?1:3);i++){
  const d=id==='NO'||id==='NH3'?0:i-1
  const g=attach(B,neck,.168*d,.293,0,s=>{
   const y=.618-.136*abs(d)
   for(let k=-1;k<=1;k++)spray(s,k*.032,0,0,.362*d+.094*k,y,-.579+.06*k,.129,id==='NH3'?white:0xb81227,id==='NH3'?cream:rose)
   if(id==='NH3'||royal||id==='DME'){
    const x=d*.581+(royal?.423:id==='NH3'?-.247:0)
    plume(s,[[0,0,0,.056,.047],[x*.218,.291,-.119,.116,.079],[x*.541,y,-.361,.149,.105],[x*.86,y*.883,-.521,.103,.066],[x,y*.523,-.664,.001,.001]],id==='NH3'?white:red,id==='NH3'?pearl:rose,[0,0,1])
   }
  })
  crown.push({g,d,i})
 }
 const lamp=joint(body,0,.029,-.486)
 if(insect){
  attach(B,lamp,0,0,0,s=>{
   for(let i=0;i<6;i++){
    const r=.096+.19*sin(PI*i/6)
    s.oval(0,-.036*i,-i*.142,r,r,.135,i%2?amber:0xff682e,2)
    s.hoop(0,-.036*i,-i*.142+.07,r+.006,r+.006,.015,0xffdb64,1)
   }
  })
  if(id==='PH3')for(let i=-1;i<=1;i++)tabs.push(attach(B,body,i*.273,-.171,.038,s=>{
   for(let j=-1;j<=1;j++)spray(s,0,0,0,j*.138,-.534,-.175,.098,red,cream)
   s.oval(0,-.471,-.141,.111,.153,.128,amber,2)
  }))
 }
 for(const d of two){
  const g=joint(body,d*.282,.143,0),tip=joint(g,d*.286,.038,0)
  if(id==='CO2'){
   const fan=new Skin()
   for(let i=0;i<12;i++){
    const u=i/11,a=2.181-u*3.266,r=.707+.051*sin(12*u),x=d*r*cos(a),y=r*sin(a)
    plume(fan,[[0,0,0,.029,.022],[x*.36,y*.37,-.047,.077,.034],[x*.812,y*.837,-.093,.136,.048],[x,y,-.097,.092,.027],[x*1.037,y*1.04,-.1,.004,.002]],0x762637,i%2?0xed6245:0xb93734)
    fan.line([[0,0,.037],[x*.51,y*.5,.012],[x*.98,y*.98,-.073]],.008,honey,1)
   }
   for(let i=0;i<6;i++)fan.oval(.094*sin(i*PI/3),.094*cos(i*PI/3),.07,.051,.054,.062,amber,1)
   fan.oval(0,0,.085,.094,.094,.072,honey,1)
   fan.hoop(0,0,.138,.081,.083,.009,cream,1)
   fan.stroke([[0,0,.035,.031],[.036*d,-.272,.102,.023],[.019*d,-.467,.09,.063],[.061*d,-.605,.061,.009]],fade(amber,red))
   fan.put(tip,B.paint,B.fine)
   feathers.push({g,d,tip})
   continue
  }
  for(let row=0;row<2;row++){
   if(guard&&insect){
    // Two lobes per wing. The gold leading edge and the branching veins
    // share the same curved membrane as the translucent amber cells.
    const foil=new Skin(),veins=new Skin(),l=row?1.01:.843
    function point(u,v){
     const w=(.29+.037*row)*Math.pow(max(.00001,sin(u*PI)),.636)
     return [d*l*u,.046+u*(row?.718:-.397)+w*(2*v-1),-.417*u+.129*sin(u*PI)*sin(v*PI)]
    }
    foil.grid(18,12,(u,v)=>foil.point(...point(u,v),tint(0xe74a17,0xffda7a,.39+.34*u+.2*v),11),false,d<0)
    for(const a of [0,.49,1])veins.line(Array.from({length:16},(_,k)=>point(k/15,a)),a===1?.019:.011,amber,1,6,[0,0,1])
    for(let k=0;k<4;k++)for(const side of two){
     const u=.11+k*.18
     veins.line([point(u,.49),point(u+.117,.49+.167*side),point(u+.261,.5+.5*side)],.009,0xffd76f,1,5)
    }
    veins.put(row?tip:g,B.paint)
    putFilm(foil,row?tip:g,B,.672,true)
    continue
   }
   const v=new Skin(),count=insect?3:7
   for(let i=0;i<count;i++){
    const a=.723-1.469*(i/(count-1)),r=(royal?1.237:insect?.751:guard?1.114:.816)*(row?1:.731)*(1-i*.062)
    spray(v,0,.038,.041*row,r*cos(a)*d,.079+r*sin(a),-.236-i*.04,.145,insect?0xffb284:guard&&row?(royal?0x5b37b9:0x703f30):row?c:cream,insect?white:i%3===0?white:royal?0x9f90ff:tint(c,white,.49),insect?11:0)
   }
   if(guard&&!insect&&row)for(let i=0;i<8;i++){
    const a=1.203-i*.198,z=-.114-i*.043,x=d*(1.139-i*.056)
    plume(v,[[0,0,0,.078,.032],[x*.371,.212,.019,.143,.057],[x*.759*cos(a),.148+.544*sin(a),z,.114,.049],[x*cos(a),.203+.969*sin(a),z-.17,.001,.001]],royal?0x7e49c6:0x713928,i%2?cream:royal?0xff9fed:amber,[0,0,1],0,true)
   }
   if(orb&&row)for(let i=0;i<10;i++)v.oval(d*(.425+.157*sin(i*2.399)),.152*cos(i*2.399),.026+.091*sin(i),.177,.161,.186,0x403349)
   if(insect){
    const lines=new Skin()
    for(let i=0;i<count;i++){
     const a=.723-1.469*(i/(count-1)),r=.751*(row?1:.731)*(1-i*.062)
     lines.stroke([[0,.038,.041*row,.018],[r*cos(a)*d*.49,.087+.49*r*sin(a),-.073,.012],[r*cos(a)*d,.079+r*sin(a),-.236-i*.04,.002]],fade(amber,cream),1)
    }
    lines.put(row?tip:g,B.paint)
    putFilm(v,row?tip:g,B,.42)
   }
   else v.put(row?tip:g,B.paint,B.fine)
  }
  feathers.push({g,d,tip})
 }
 const pace=insect?18.18:royal?5.523:owl?7.19:8.761
 function animate({time:t,phase:p=0,run:v=0,turn=0,look=0,joy:j=0,notice:n=0,rest:r=0,entry=0,calm=false,plate=false}){
  const cycle=t*pace,e=sin(PI*entry),f=max(v,j,e)*(calm?.23:1),spread=max(f,guard?.889:insect?.71:royal?.84:owl?.31:.653)
  body.position.y=(guard?(insect?1.221:1.072):insect?.972:id==='CO2'?.719:owl?.603:.539)+.018*cos(3.54*t)+.098*(insect?sin(t*2.44):0)+f*(.427+.066*cos(cycle))-.116*r
  body.rotation.set(.163*v-.078*j+.068*n,0,.038*sin(2.87*t)-turn*.344)
  neck.rotation.set(-.16+.212*n+.044*sin(t*3.246)+.282*r-.192*j,.744*look+.126*sin(t*1.51)+.416*r,.116*cos(2.233*t)+turn*.14)
  eyes(t,j,max(r,id==='N'?.79*j:0),v,p,turn,calm?.16:1,n)
  for(const {g,d,tip} of feathers){
   const beat=cycle+(orb?d*.9:0),amplitude=guard?(plate?.26:.67):1
   if(id==='CO2'){
    g.rotation.set(0,d*(.233+.131*cos(beat)),d*(.083+.296*j+.149*sin(beat)))
    tip.rotation.set(.19*cos(beat),-.114*d,d*(.158+.247*sin(beat-.42)))
    continue
   }
   if(!guard&&!insect&&(owl||id==='NH3'||royal||id==='NO')){
    const fan=royal||id==='NO'
    const rest=fan?.053:-.476
    g.rotation.set(.054*cos(beat),d*(fan?.27:.917)*(1-f*.77),d*(rest+.092*sin(beat)+f*(.501+.52*sin(beat))))
    tip.rotation.set(0,d*(fan?.071:.319)*(1-f),d*(.141+.101*sin(beat-.75)))
    continue
   }
   g.rotation.set(.173*cos(beat),d*(1.213*(1-spread)+(guard?.023:.119)),d*(.484*spread-.386+(guard&&!insect?.149:0)+(.063+.476*spread)*amplitude*sin(beat)))
   const fold=spread*max(0,cos(beat-.38))*(calm?.16:1)
   tip.rotation.set(.031+fold*.257,d*(guard?.045+.173*fold:.147+.516*fold),d*(.344*spread*amplitude*sin(beat-.79)+.472*e))
  }
  for(const {g,d,i} of crown){
   g.rotation.set(.124*windAt(t)-.213*j+.329*v,d*.084,d*(.104*cos(3*t-i)-.353*j-.318*e))
   g.scale.setScalar(1+e*.22*max(0,cos(9*entry-i*1.97)))
  }
  lamp.scale.setScalar(.949+.192*max(0,sin(t*9.425)))
  tabs.forEach((g,i)=>g.rotation.x=.429+.719*max(0,cos(t*5.18-i*2.094)))
  shadow.scale.x=.754+.179*spread
 }
 animate({time:0});return {root,animate,neck,body}
}
const windAt=t=>sin(t*3.112)
function swimmer(B,id,guard){
 const isHe=id==='He',star=id==='SO3',horse=id==='H2CO3',vine=id==='C2H5OH',sun=id==='H2SO4'
 const serpent=vine||sun||horse
 const ink=horse?0x24223c:vine?0xf9921d:isHe?0xffb43c:0xffc127
 const root=joint(),body=joint(root),neck=joint(body,0,isHe?0:star?0:.384,star?.344:.212),s=new Skin(),tendrils=[],bubbles=[]
 footShadow(root,.751,.616)
 if(sun){
  neck.scale.setScalar(.779)
  neck.position.y=.492
  const mane=new Skin()
  for(const d of two)for(let i=0;i<6;i++){
   const y=.32-i*.091
   mane.stroke([[d*.16,y,.06,.047],[d*.336,y+.051,.031,.098],[d*(.461+.036*sin(i*3)),y+.085,-.196,.074],[d*.491,y+.19,-.46,.035],[d*.469,y+.221+.032*sin(i),-.729,.001]],fade(i%2?0xffde81:cream,white),0,[d,0,1],9,4)
  }
  for(let i=-2;i<=2;i++)mane.stroke([[i*.072,.261,.153,.042],[i*.102,.396,.035,.087],[i*.137,.55,-.189,.071],[i*.154,.611,-.454,.002]],fade(honey,cream),1)
  mane.put(neck,B.paint,B.fine)
 }
 const frill=fringe(neck,B,id,ink,cream)
 const eyes=face(neck,B,[[-.365,.001,.001,.051],[-.312,.312,.29,.061],[-.126,.444,.417,.061],[.011,.446,.421,.023],[.226,.385,.371,-.051],[.33,.239,.223,-.053],[.387,.001,.001,-.067]],id,.391,-.398,(a,y)=>tint(ink,cream,smooth(sun||horse?.276:.064,-.096,y+.038*cos(5*a))))
 if(star){
  for(let j=0;j<5;j++){
   const a=j*tau/5
   spray(s,0,0,0,sin(a)*.919,cos(a)*.899,-.063,.288,amber,0xffeda4)
  }
  for(let i=0;i<3;i++){
   const a=i*tau/3
   spray(s,0,0,-.067,.894*sin(a),.954*cos(a),-.221,.255,red,rose)
  }
 }else if(isHe){
  s.profile([[.207,.336,.314,.142],[.284,.596,.529,.129],[.467,.552,.493,.121],[.693,.353,.314,.122],[.786,.001,.001,.118]],v=>tint(honey,0xffebac,v),11,30,4)
  for(let i=0;i<12;i++){
   const a=tau*i/12,x=sin(a),z=cos(a)
   s.oval(x*.512,.249,.154+z*.462,.156,.146,.159,i%2?cream:0xffdb85,12)
   s.oval(x*.397,-.289,.174+z*.35,.142,.112,.153,cream)
   s.oval(x*.374,.572,.171+z*.336,.082,.067,.07,white,12)
   if(z>.532)continue
   const g=attach(B,body,x*.389,-.018,.17+z*.361,s=>{
    const h=.692+.173*cos(5*a)
    s.stroke([[0,0,0,.051],[x*.083,-.28,-.074,.042],[x*.168,-h*.683,.039,.033],[x*.183,-h,.068,.055]],fade(honey,cream))
    for(let k=-2;k<=2;k++)s.oval(x*.179+k*.061,-h+.024*abs(k),.061+.071*cos(k*3),.095,.116,.104,white)
   })
   tendrils.push(g)
  }
 }else{
  for(const d of two){
   if(!sun)spray(s,d*.192,.657,.173,d*.344,.418,-.357,.141,ink,white)
   spray(s,d*.135,.024,0,d*.426,.124,-.244,.119,ink,horse?rose:cream)
  }
  if(vine){
   for(let i=-2;i<=2;i++)spray(s,i*.062,.657,.097,i*.153,.36-.04*abs(i),-.519,.119,honey,amber)
   for(let d of two){
    s.stroke([[d*.212,.564,.008,.064],[d*.312,.84,-.31,.051],[d*.256,1.074,-.52,.019],[d*.32,1.18,-.619,.001]],fade(amber,cream),1)
    for(let k=0;k<3;k++)spray(s,d*.244,.354-k*.09,.16,d*.327,.164,-.302,.104,ink,cream)
   }
  }
  if(horse)for(let k=-1;k<=1;k++)spray(s,.121*k,.628,.113,.316*k,.491-.067*abs(k),-.183,.145,red,rose)
  if(horse)for(let i=0;i<11;i++)bubbles.push(attach(B,body,0,0,0,s=>{
   const r=.043+.044*cos(i)**2
   s.hoop(0,0,0,r,r,.014,ice,11,14,5);s.oval(-.48*r,.698*r,.013,.024,.023,.018,white,2)
  }))
 }
 s.put(body,B.paint,B.fine)
 const sway=serpent?dragonSpine(B,body,neck,id,guard):null
 const arcs=sun?wings(B,body,id,ink,guard):null
 function animate({time:t,phase:p=0,run:v=0,turn=0,look=0,joy:j=0,notice:n=0,rest:r=0,entry=0,calm=false,plate=false}){
  const e=calm?0:sin(PI*entry),flow=t*(isHe?3.73:2.474)+v*sin(p*tau)
  body.position.y=(isHe?1.145:star?1.03:serpent?1.391:.956)+.081*sin(flow)-.198*r+.213*j+.167*v
  body.rotation.set(.127*v+.104*n-.115*j,look*.519,.106*cos(flow*.67)-.247*turn)
  if(isHe)body.scale.set(1+.067*sin(flow+.89)+.11*j,1-.044*sin(flow),1+.051*sin(flow+.89))
  if(star)body.rotation.z+=.166*sin(t*2)+j*1.34
  neck.rotation.set(-.153+.111*n+.192*r-(plate&&serpent?.077:0),look*.287+(plate?(sun?.674:vine?-.376:horse?-.336:0):0),.082*sin(t*2.43))
  eyes(max(r,lids(t,.184)),r<.35&&(j>.421||sin(t*1.5)>-.45))
  frill(t,j,r,v,p,turn,calm?.16:1,n)
  tendrils.forEach((g,i)=>g.rotation.set(-v*.927-.186*cos(flow-i*.281),0,.213*sin(flow-i*.342)))
  sway?.(flow,v,turn,calm,j,r,plate)
  bubbles.forEach((g,i)=>{const a=i*tau/11+t*.737;g.position.set(.878*sin(a),.089+.84*cos(a),-.116+.378*sin(2*a));g.scale.setScalar(1+e*.83+j*.411)})
  arcs?.(t,v,j,n,r,turn,e)
 }
 animate({time:0});return {root,animate,neck,body}
}
function twins(B,id,guard){
 const owl=id==='N2',root=joint(),pair=two.map(()=>owl?flier(B,'N',false):walker(B,'Cl2',false))
 root.add(...pair.map(m=>m.root))
 const belt=attach(B,root,0,owl?.138:.723,owl?.17:-.24,s=>{
  if(owl){
   s.line([[-.814,0,0],[0,-.041,0],[.814,0,0]],.062,0xac5f32)
   for(let j=-1;j<=1;j++){
    s.line([[j*.183,0,0],[j*.182,-.179,.015]],.021,amber)
    s.oval(.182*j,-.174,0,.056,.068,.052,red)
   }
  }else for(const d of two){
   s.stroke([[d*.47,-.426,0,.086],[d*.769,.149,0,.134],[d*.461,.681,0,.173],[0,.998,0,.044],[-d*.153,1.074,0,.001]],fade(0x559746,leaf))
   s.line([[d*.71,.126,.129],[d*.403,.688,.151],[0,.988,.062]],.016,cream)
  }
 })
 function animate(o){
  const {time:t,run:v=0,phase:p=0,entry=0,joy:j=0}=o
  const turn=smooth(.28,2.486,o.gesture??-1)*tau
  pair.forEach((m,i)=>{
   const d=two[i],a=owl?0:turn
   m.root.scale.setScalar(owl?.689:.638)
   m.root.position.set(d*(owl?.461:.472+.482*sin(PI*entry))*cos(a),owl?.193:.012,.106+d*.42*sin(a))
   m.root.rotation.y=-d*(.16+.38*j)*(1-v)-a
   m.animate({...o,strideLength:o.strideLength/m.root.scale.x,time:t+i*.271,phase:(p+i*.314)%1,look:-d*.298,rest:owl&&j>.64&&i===1?1:o.rest})
  })
  belt.rotation.y=-turn;belt.position.y=(owl?.138:.723)+.049*sin(t*2.353)+v*.138
 }
 animate({time:0});return {root,animate,pair,belt}
}
