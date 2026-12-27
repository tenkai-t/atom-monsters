import {PI,tau,sin,cos,sat,smooth,joint,max,min,abs,tint,Skin,part,cream,white,fade,two,star,quill,visage,velvet,gem,whorl,gold,rose,coal,ink,frost,sky,leaf,fan,bead,fork,saturn,petalCrown} from './ornaments.js?v=530'
import {pinna,toes,plant,stance,flexor,haunch} from './plumage.js?v=530'
import {accents} from './regalia.js?v=530'
// Height at shoulder, breast width, rump length, head rise, reach, skull size and pad radius.
const frames={
 mouse:[.46,.41,.53,.367,.46,1.08,.122],hamster:[.498,.478,.43,.415,.296,1.076,.126],
 ferret:[.431,.298,.73,.376,.67,.991,.092],gecko:[.306,.314,.766,.27,.66,.92,.124],
 horse:[.89,.341,.661,.603,.675,.864,.13],deer:[.816,.306,.604,.528,.603,.883,.102],
 goat:[.687,.385,.629,.472,.552,.945,.14],sheep:[.534,.463,.607,.36,.56,.95,.126],
 bison:[.749,.516,.717,.298,.686,1.01,.172],calf:[.696,.463,.615,.369,.588,.941,.145],
 elephant:[.705,.514,.628,.387,.536,1.144,.179],hippo:[.571,.526,.774,.302,.652,1.152,.173],
 wombat:[.511,.492,.686,.294,.59,.994,.164],boar:[.551,.438,.709,.332,.641,1.01,.143],
 bear:[.693,.462,.634,.492,.597,1.112,.165],tapir:[.678,.453,.651,.353,.608,1.025,.144],
 frog:[.342,.456,.437,.307,.34,1.187,.149],lynx:[.613,.367,.673,.408,.58,1.013,.137],
 fox:[.579,.341,.618,.433,.524,.962,.119],wolf:[.68,.38,.666,.422,.587,.985,.145],
 lion:[.692,.411,.704,.424,.657,1.057,.154],lamb:[.434,.424,.542,.286,.486,.909,.138],
 hedgehog:[.436,.417,.636,.277,.555,.949,.123],scales:[.375,.415,.712,.18,.614,.874,.149],
 turtle:[.37,.496,.67,.269,.735,.879,.168],saurian:[.447,.45,.783,.237,.766,.847,.142],
 coati:[.512,.38,.608,.369,.566,.956,.121],anteater:[.596,.435,.718,.265,.653,.927,.166],
 beaver:[.499,.443,.535,.449,.402,1.033,.134],otter:[.518,.387,.47,.489,.302,1.026,.134],
 jerboa:[.556,.34,.463,.403,.32,1.008,.114],wallaby:[.593,.348,.521,.439,.331,1.016,.157],
 bunny:[.509,.385,.536,.367,.391,1.016,.123],squirrel:[.481,.37,.503,.406,.372,.99,.12],
 panda:[.54,.437,.492,.405,.325,1.053,.155],monkey:[.536,.368,.48,.461,.319,1.057,.126],
 mole:[.467,.464,.57,.373,.458,1.02,.156],tamarin:[.536,.361,.472,.435,.319,.974,.118],
 glider:[.547,.35,.419,.416,.294,.97,.119]
}
export function landAnimal(o){
 const {id,rig,B,c,q,add,on,body,pivot,air}=o
 const [h,w,l,dy,z,a,pad]=id==='Te'?[.432,.485,.707,.456,.774,.808,.174]:id==='CuS'?[.453,.518,.722,.946,.773,.645,.177]:frames[rig]
 const is=(...list)=>list.includes(rig),hop=is('frog','jerboa','wallaby','bunny')
 const hands=is('otter','hamster','beaver','panda','tamarin','monkey','squirrel','glider','jerboa','wallaby')||id==='ZnCO3'
 const hoof=is('goat','sheep','horse','deer','bison','lamb','calf','boar')
 const armor=is('saurian','elephant','hippo','wombat','tapir','scales','turtle')
 const round=is('mouse','hamster','beaver','panda','monkey','mole','coati','bear','squirrel')
 const short=is('gecko','frog','saurian','turtle','scales')
 const s=new Skin(),neck=joint(body,0,dy,z),head=joint(neck)
 Object.assign(o,{head,neck,h,w,l,is,hoof})
 head.scale.setScalar(id==='MgS'?.8:a)
 const r=hands?.507:short?w*.71:hoof?w*1.021:w*1.04
 s.oval(0,.015,hands?-.033:0,w*(round?1.124:1),r*(round?1.068:1),l,(v,u)=>tint(c,cream,.86*smooth(.444,.17,v+.048*cos(5*u))),0,25,16,0,hands?-.28:0)
 if(id==='CuS'){
  // Pale upright throat and curved indigo nape, seated below the shell rim.
  s.stroke([[0,0,.328,.237],[0,.039,.617,.218],[0,.214,.802,.169],[0,.502,.919,.142],[0,.767,.864,.144],[0,dy,z,.177]],(v,u)=>tint(0xffe7bd,c,smooth(.46,.74,-cos(u*tau))),0,[0,0,1],22,5)
 }else s.stroke([[0,0,l*.027,w*.804],[0,.026,z*.533,w*.903],[0,dy*.683,z*.868,w*.671],[0,dy,z,.232]],(v,u)=>tint(c,white,(hands?.79:.45)*smooth(.22,.97,cos(tau*u))),0,[0,1,0],20,4)
 if(id!=='MgS'&&is('lynx','wolf','fox','bear','lion','ferret','panda','tamarin','goat','bison','deer','mouse','bunny','horse','sheep','coati','glider','calf')){
  velvet(s,0,dy-.265,z-.083,.362,.125,cream,white,12,is('bison','goat','wolf')?.319:.177)
 }
 if(is('wolf','lion','lynx','sheep','fox','bison','goat','bear','tamarin','lamb','panda')){
  for(const d of two)for(let i=0;i<8;i++){
   const a=i*.36-.92,x=d*w*cos(a),y=r*sin(a),f=.06*sin(i*4)
   const color=tint(c,cream,.22+.17*cos(i*3))
   s.stroke([[x*.73,y*.73,.18,.069],[x*.96,y*.99,.061,.112],[x*1.07,y*1.02-.053,-.173+f,.067],[x*1.03,y*1.23-.052,-.373+f,.001]],fade(c,color),0,[d,0,0],8,3)
  }
 }
 if(id==='Ba'||id==='Ru'||id==='Dy'){
  for(let i=0;i<(id==='Ru'?3:1);i++)s.oval(0,.015,-.124+i*.222,w+.016,r+.011,id==='Ba'?.314:.085,cream,0,20,12,0,-.16)
 }
 if(is('deer','calf','lynx','horse','hippo'))for(const d of two)for(let i=0;i<9;i++){
  const f=-l*(.65-.175*(i%3)),y=r*(Math.floor(i/3)*.255-.078)
  s.oval(d*w*Math.sqrt(max(0,1-(f/l)**2-(y/r)**2)),.016+y,f,.023,.038,.052,id==='Se'?0x642033:cream)
 }
 if(!is('hedgehog','frog','turtle','elephant','hippo','boar','tapir','wombat')){
  haunch(s,w,r,l,c,hoof?q:cream,short?'plate':hoof?'hoof':is('fox','lynx','wolf','lion','bunny','panda')?'silk':'down')
 }
 s.put(body,B.paint,B.fine)
 on(visage(o,head,is('hippo','frog','gecko','saurian','turtle')?'wide':round||is('bunny','jerboa','tamarin','otter')?'round':'fur',c,is('elephant','bison','hippo','boar','saurian','wombat')?tint(c,cream,.235):cream))
 const plain=is('gecko','frog','saurian','turtle','scales')
 if(!plain&&id!=='Bk'&&id!=='AgCl')for(const d of two){
  if(is('elephant')){
   add(head,d*.326,.045,-.119,s=>{
    for(let j=0;j<2;j++)s.stroke([[0,0,.02*j,.087,.061],[d*.251,.102,j*.055,.318,.113],[d*(.478-.05*j),.107,j*.06,.36-j*.066,.083],[d*(.659-j*.094),.038,.071*j,.017,.009]],j?fade(0xb65277,0xffb6ab):fade(c,q),0,[0,0,1],22,5)
   },(p,{t,v,g})=>p.rotation.y=d*(.33+.187*sin(t*4)+v*.19-g*.411))
  }else{
   const tall=is('bunny','jerboa','wallaby')||id==='Db',broad=is('fox','lynx','tamarin')||id==='Lu'
   const ear=pinna(head,B,d,tall?'K':round||is('hippo','tapir','otter','ferret','wombat','lion','hedgehog')?'Cl':'Li',c,id==='Cs'?gold:0xffb4ae,tall?1.022:broad?1.038:hoof?.564:id==='Lu'?1.21:.819)
   if(is('mouse','hamster','beaver','panda','monkey','bear','squirrel')){
    ear.scale.set(1.52,1.32,1.27)
    ear.position.x=.348*d
   }
   if(is('jerboa','wallaby','bunny')||id==='Db')ear.scale.set(1.38,1.27,1.24)
   if(is('lynx')||id==='Ra'){
    const e=new Skin()
    for(let i=0;i<4;i++)quill(e,.302*d,.432,-.05,d*(.099+.018*i),.183+.063*i,-.103,.044,id==='Ra'?cream:ink,id==='Ra'?white:c)
    e.put(ear,B.paint)
   }
   if(tall){
    ear.scale.x=1.106
    if(id==='Cs'){
     const e=new Skin()
     e.hoop(.114*d,.367,.063,.146,.372,.021,gold,1)
     for(let i=0;i<5;i++)e.cube(d*.109,.153+i*.103,.077,.066,.009,.017,gold,1)
     e.put(ear,B.paint)
    }
   }
   on(({t,v,a,look,n,r,g,j,turn,soft})=>{
    const flick=soft*(1-r)*max(0,cos(2.063*t+d*1.044))**21
    ear.rotation.set(-.177-.383*v+.182*sin(a-.94+.33*d)*v-.163*flick-.108*n+r*.501+.041*sin(3*t+d),.181*d+look*.28+turn*.234,
      d*((hoof?-.441:tall?-.189:id==='Lu'?-.135:.113)-.608*r+(tall?.197: .106)*sin(3.58*t+d)*j+.222*n-.174*g)+d*flick*.162+(id==='Cs'?.096*(1-cos(t*PI))*soft:0))
   })
  }
 }
 tails(o)
 finishFace(o)
 accents(o)
 const joints=[]
 for(const d of two)for(const rear of [0,1]){
  const arm=hands&&!rear,x=d*w*(arm?.91:short?.836:.691),f=rear?-l*.53:l*.493,spread=hop&&rear
  const leg=joint(pivot,x,h,f),foot=joint(pivot,x,0,f),sw=arm?.127:spread?pad*1.265:pad
  const s=new Skin(),b=new Skin(),pale=is('wolf','lynx','fox','lion','ferret','mouse','panda','bunny','glider','goat')
  const length=h-pad*.718
  const tip=hoof?0x5e443e:pale?cream:id==='Ge'?0xefe0cf:id==='Ce'?0x4f291f:c
  s.stroke([[0,.095,0,.061],[0,0,0,sw*(rear?1.474:1.213)],[d*(short?.148:.021),-.327*length,rear?.084:-.047,sw*(spread?1.649:1.13)],[d*(short?.093:0),-.738*length,rear?-.069:.041,sw*.837],[0,-length,.01,sw*.76]],fade(c,tip),0,[0,0,1],15,4)
  if(id==='CuS'||id==='Te'){
   const band=Array.from({length:25},(_,i)=>{
    const a=i*tau/24
    return [d*.101+.183*sin(a),-.176+.052*cos(4*a),.181*cos(a)]
   })
   s.line(band,.023,id==='Te'?q:gold,1,7,[0,1,0])
   for(let i=0;i<3;i++)s.oval(.116*d,-.087-i*.067,.153,.091,.063,.051,tint(c,cream,.278-.046*i),0,9,7)
   for(let i=-1;i<=1;i++)b.stroke([[.089*i,-.013,.095,.063],[.102*i,-.046,.179,.055],[.12*i,-.086,.263,.001]],fade(cream,0xd49e63),0,[0,1,0],8,3)
  }
  if(hoof||armor){
   b.oval(0,0,0,pad*.982,pad*.842,pad*1.236,hoof?tip:c)
   for(let k=0;k<3;k++)b.oval((k-1)*pad*.56,-.022,pad*.84,.049,.064,.096,hoof?0x59403b:cream)
  }else if(id==='Ga'&&arm){
   b.oval(0,0,.056,.139,.192,.116,sky,5)
  }else if(id==='Yb'||id==='K2S'||is('gecko')){
   for(let i=-1;i<=1;i++){
    b.line([[0,.045,0],[.085*i,-.026,.143],[.146*i,-.058,.247]],.032,c)
    b.oval(.146*i,-.058,.247,.046,.044,.061,q)
   }
  }else{
   toes(b,0,0,0,sw,tip,is('mole','anteater')?white:0)
   if(arm)for(let i=-1;i<=1;i++)b.oval(.074*i,.024,.14,.03,.032,.049,rose)
  }
  if(id==='K2O'||id==='K2CO3'||id==='Ti'||id==='Mn'||id==='FeSO4'||id==='FeF2'){
   s.oval(0,-length*.736,0,sw*1.098,.047,sw*1.102,id==='K2O'||id==='Ti'?frost:gold,1)
   if(id==='K2CO3')for(let i=0;i<7;i++)bead(b,.141*sin(i),.081,.144*cos(i),.062)
  }
  if(id==='CuSO4'){
   s.oval(0,-length*.305,0,sw*1.239,.048,sw*1.216,0xca7836,1)
   gem(b,0,.126,.106,.079,sky,.095,12)
   for(let i=-1;i<=1;i++)gem(b,.099*i,-.03,.217-.041*abs(i),.048,gold,.056)
  }
  if(id==='Dy'&&!rear)for(const i of two)b.stroke([[i*.111,0,.051,.046],[i*.14,.103,.181,.05],[i*.081,.015,.284,.036]],i>0?0xd84343:frost,1)
  const flex=flexor(s.put(leg,B.paint),length,rear,armor?.32:arm?.59:spread?1.12:.822)
  b.put(foot,B.paint,B.fine)
  joints.push({leg,foot,x,f,d,rear,arm,length,sw,flex})
 }
 const bounding=hop||id==='Rb',flight=air?.31:0,front=is('horse','goat')||id==='Zr'
 return ({p,t,v,h:wave,b,a,j,r,g,span,n,look,turn,sway,soft,o:motion})=>{
  const beat=bounding?sin(PI*sat((p-.038)/.803)):0
  const leap=bounding?.26*beat*v:.024*v*cos(a*2)
  const rise=flight+leap+(air?.065*soft*sin(t*3):0)+(id==='Rb'||id==='Li2O'||id==='K2SO4'?.301*g:0)
  const lift=front?.174*g:0
  const roll=id==='Na2S'||id==='Li2CO3'||id==='Cf'
  if(roll){pivot.rotation.x=tau*span;pivot.position.y=(1-cos(tau*span))*(h+.143)+.097*g;pivot.position.z=-h*sin(tau*span)}
  const y=h+rise+.019*soft*sway+lift-r*h*(short?.19:.225)+.055*j-.044*n
  body.position.y=y
  body.rotation.set(.055*v*b-.29*g*Number(front)+.117*n-.093*j,(short?.151:.049)*wave*v-turn*.107,.035*wave*v-.026*soft*sway)
  neck.position.y=dy+(id==='CuSO4'?.113+.128*g:0)
  neck.rotation.set((id==='CuS'?-.214:-.134)+(id==='CuSO4'?-.212*g:0)-.142*j+.204*r+.047*sin(3*t)*soft-.09*n+(id==='Ge'?-.167*g:0),(id==='CuS'?(motion.plate?1.533:.818)*(1-v):id==='Te'?.514*(1-v):is('hedgehog')?.218*(1-v):0)+look*.694+turn*.181+.062*soft*sin(t*1.645)+(id==='Be'?-1.37*g:id==='Se'?.66*g:0),.128*n+.053*sin(t*rateOf(o))*soft-.089*v*wave+(id==='Th'?.29*g*sin(11*t):0))
  for(const {leg,foot,x,f,d,rear,arm,length,sw,flex} of joints){
   const reach=bounding?.195:hoof?.235:short?.117:.169,dist=motion.strideLength
   const phase=(p+(bounding?(rear?.092:.159):(rear?.472:0)+(d>0?.5:0)))%1
   const contact=stance(dist,reach,bounding?.129:.48),swing=sat((phase-contact)/(1-contact)),step=sin(PI*swing)
   let dz=plant(phase,contact,reach,dist)*v,dx=0,up=step*v*(hoof?.147:short?.079:.114)
   if(bounding){dz+=(rear?-.132:.132)*beat*v;up=beat*v*.307+.047*step*v}
   if(!rear&&front){up+=.392*g;dz+=.206*g}
   if(id==='CuS'||id==='Te'){
    dx=.081*d
    dz+=rear?-.142:.146
   }
   if(arm){
    up=y*.767+.061*j+g*(id==='Ce'||id==='Cm'?.411:.214)+.061*sin(3.7*t+d)*soft
    dz=.233+.095*wave*d*v+.126*g
    dx=d*(-.158+.051*sin(t*3)*j)
    if(id==='Pd'){dx=-.248*d;dz=.347;up+=.024}
    if(is('glider')){dx=d*(.431+.102*g);up=y+.151;dz=.095}
    if(id==='Pm')dx=-.186*d*g
   }else if(air)up+=rise
   if(r>.01)dz+=r*(rear?-.077:.197)
   flex(arm?.26+.31*g+.19*v*wave*d:min(1,.05+.85*v*step+.32*r+.17*g))
   const dh=y-pad*.732-up
   leg.position.y=y
   leg.rotation.set(-Math.atan2(dz,dh),0,Math.atan2(dx,Math.hypot(dz,dh)))
   leg.scale.y=max(.3,Math.hypot(dh,dz,dx)/length)
   foot.position.set(x+dx,pad*.746+up,f+dz)
   foot.rotation.x=arm?-.256:step*v*(.162+.317*cos(PI*swing))
  }
 }
}
const rateOf=o=>o.rate*1.25

function tails(o){
 const {id,is,body,l,c,q,add}=o
 if(is('hedgehog','turtle','frog','scales','lamb','hippo','sheep','mole'))return
 const curled=is('squirrel','coati','panda','monkey','gecko','tamarin'),high=is('mouse','squirrel','fox','wolf','glider','lynx','ferret')||id==='Pa'
 const fluffy=is('squirrel','fox','glider','wolf','mouse','lynx','tamarin','ferret','panda','coati','anteater','horse')
 const twin=['Li2O','Li2CO3','Ag2S','Ag2SO4','Db'].includes(id)
 const band=['Ra','Hs','Ce','Pa','Ta','Se'].includes(id)
 for(const d of twin?two:[1]){
  add(body,twin?.124*d:0,.016,-l*.776,s=>{
   const red=['LiCl','Li2O','Li2CO3'].includes(id),base=red?0xbd2829:id==='Db'?sky:c
   const tip=red?0xff9261:id==='Db'?sky:id==='Ag2S'?gold:white
   if(id==='Ni'){
    for(let i=0;i<6;i++){
     const y=.074+i*.142,z=-.226-i*.097
     s.oval(0,y,z,.243,.255,.065,i%2?gold:frost,1,20,10,0,-.44)
     s.hoop(0,y+.014,z-.061,.192,.179,.012,cream,1)
     star(s,0,y+.027,z-.076,.109)
    }
    return
   }
   if(is('bunny')){s.oval(0,.046,-.122,.192,.191,.195,cream);return}
   if(curled||id==='Rb'||id==='Og'){
    let p=[]
    const rad=id==='Pm'?.52:is('gecko')?.457:fluffy?.437:.324
    for(let i=0;i<=20;i++){
     let a=i*(id==='Pm'?.314:.418),r=rad*(1-.69*i/25)
     p.push([d*(.03+.016*i),rad+.12-r*cos(a),-.443-r*sin(a),max(.012,(fluffy?.225:is('gecko')?.118:.053)*(.972-.97*smooth(13,21,i)))])
    }
    p.unshift([0,0,0,.107])
    s.stroke(p,(v,u)=>tint(base,band?cream:id==='V'?gold:tip,band?smooth(.046,.37,cos(v*28)):.29*v),id==='Og'?11:0,[1,0,0],12,2)
    if(id==='Og'||id==='Rb')star(s,...p.at(-1).slice(0,3),.146)
    if(id==='Pa')for(const f of two)s.cube(f*.162,.74,-.389,.12,.043,.034,gold,1,0,0,-f*.47)
    return
   }
   const ribbon=id==='Db',height=high?.872:is('lion')?.519:.157
   const dx=d*(twin?.438:.234)
   const w=ribbon?.091:fluffy?.309:is('otter','jerboa','wallaby','saurian')?.137:.054
   const line=[[0,0,0,w*.52],[.61*dx,-.045,-.314,w*.748],[dx,.28*height,-.621,w],[dx*1.08,.824*height,-.739,w*.736],[dx*.789,height+.067,-.598,w*.387],[dx*.454,height+.083,-.458,.004]]
   s.stroke(line,(v,u)=>tint(base,tip,band?smooth(.076,.4,cos(v*20)):smooth(.512,1,v)),ribbon?5:0,[1,0,0],16,5)
   if(fluffy)for(let i=0;i<11;i++){
    const theta=i*2.4,X=.239*cos(theta),Z=.221*sin(theta)
    s.stroke([[dx*.71+X*.45,.12*height,-.537+Z*.42,.048],[dx+X,.35*height,-.635+Z,.085],[dx+X*1.11,.654*height,-.72+Z*.846,.059],[dx*.87+X,.93*height+.101*sin(i*3),-.68+Z,.001]],fade(base,tint(base,tip,.49)),0,[1,0,0],7,3)
   }
   if(fluffy)for(let i=0;i<7;i++){
    const a=i*2.4
    quill(s,dx+.147*cos(a),.291*height+.081*sin(a),-.65+.105*sin(a),-.072*d,.36+.082*sin(a),-.221+.147*cos(a),.127,base,tip,0,[1,0,0],true)
   }
   if(is('lion','deer','bison','calf'))for(let i=-2;i<=2;i++)quill(s,dx*.5,.788*height,-.611,.068*i,.225,.14,.082,base,id==='FeSO4'?leaf:cream)
   if(id==='Ag2S')s.hoop(dx,.44,-.937,.128,.126,.028,frost,1)
   if(id==='Pu')for(let i=0;i<2;i++)s.oval(.168*i,.23,-.328,.212,.143,.236,q,5)
  },(p,{t,a,v,r,j,g,turn,back,o})=>{
   p.rotation.set(.059+.071*sin(t*2.86)+.142*v*cos(a)+.167*j+.45*g*(id==='Pa'?1:.27)-r*.208,
    d*((twin?-.31:-.411)+.199*sin(t*2.54)+.183*sin(a)*v+.22*(o.back||0))+.473*turn+(id==='Ag2S'?-d*.681*g:0),
    id==='Ni'?1.13*g:high?d*(-.146+.14*sin(t*1.75)):.039*sin(t*2.4))
  })
 }
}
function finishFace(o){
 const {id,is,head,body,c,q,add}=o
 const trunk=is('tapir','elephant','anteater')
 if(trunk){
  add(head,0,-.094,.399,s=>{
   const long=is('elephant'),tip=id==='FeS'?0x9794ab:tint(c,cream,.176)
   const path=long?[[0,.021,-.064,.187],[0,-.193,.176,.147],[.077,-.378,.321,.107],[.206,-.242,.425,.088],[.188,-.072,.449,.093]]:[[0,.046,0,.16],[0,-.044,.144,.152],[0,-.209,.272,.109],[0,-.343,id==='Dy'?.584:.346,.074]]
   s.stroke(path,fade(id==='Og'?white:c,tip),id==='FeS'?1:0,[1,0,0],17,6)
   const [x,y,z]=path.at(-1)
   s.oval(x,y,z,.087,.051,.078,ink)
   for(let i=0;i<(long?5:2);i++)s.hoop(0,-.052-.033*i,.048+.038*i,.168-i*.009,.161-i*.011,.009,tint(c,white,.378),0)
  },(p,{t,v,g,r,n})=>p.rotation.set(.138*sin(t*2.2)+.073*v-.943*g+n*.22, .137*sin(t*3.017),.082*sin(t*4)-.378*g))
  add(head,.144,-.412,.872,s=>{
   if(id==='Og'){for(let i=0;i<12;i++)star(s,sin(i*3.8)*.478,.38+.236*cos(i*3),sin(i)*.25,.051,i%3?frost:gold,2)}
   else for(let i=0;i<5;i++)s.oval(0,i*.071,0,.15-.016*i,.068,.103,id==='Ru'?white:id==='Mn'?0xb8886c:frost)
  },(p,{g})=>{p.visible=g>.028;p.scale.setScalar(g);p.position.y=-.427+g*.452})
 }
 if(is('hippo','boar','horse','bison','calf','wombat','goat','deer')){
  const hip=is('hippo'),pig=id==='FeO',r=hip?.406:pig?.197:is('wombat')?.113:.159
  add(head,0,hip?-.201:-.146,.438,s=>{
   s.oval(0,0,0,r,hip?.189:r*.794,hip?.231:.148,pig?rose:is('wombat')?ink:is('hippo')?tint(c,cream,.32):cream)
   for(const d of two){
    s.oval(r*.437*d,.034,hip?.204:.133,hip?.035:.017,hip?.031:.021,.022,ink)
    if(hip||pig)s.stroke([[d*r*.687,-.162,.031,.052],[d*(r+.018),-.074,.056,.038],[d*(r+.083),.057,.023,.003]],cream)
   }
  })
 }
 if(id==='As'||id==='Sb')add(head,0,-.158,.018,s=>{
  s.oval(0,-.088,.188,.432,.252,.304,tint(c,cream,.878),0,19,14)
  for(let i=-7;i<=7;i++){
   const a=i*.211,x=sin(a),z=cos(a)
   quill(s,x*.309,.114,z*.286,x*.209,-.356-.078*cos(5*a),z*.251,.142,cream,tint(c,white,.687))
  }
 })
 if(id==='Pd')add(head,0,-.393,.454,s=>{
  for(let i=-3;i<=3;i++)s.oval(i*.069,.009*i*i,-.007*i*i,.044,.044,.047,cream,12)
  s.hoop(0,-.018,.051,.081,.081,.018,gold,1)
  s.oval(0,-.018,.05,.073,.073,.051,white,12)
 })
 if(id==='MgS')add(head,0,0,0,s=>{
  for(let i=-3;i<=3;i++){
   const a=i*.237
   s.oval(.424*sin(a),.411*cos(a),.098,.147,.14,.159,cream)
  }
  for(const d of two)s.oval(d*.532,.014,.016,.239,.097,.093,fade(rose,cream),0,16,9,.23*d)
 })
 if(id==='MgS')add(body,0,0,0,s=>{
  // Overlapping locks around the brisket, with inset golden curls.
  for(let i=-3;i<=3;i++){
   const a=i*.462,x=.584*sin(a),z=.116+.682*cos(a),y=-.122+.184*abs(sin(a))+.033*cos(i*5)
   s.oval(x,y,z,.259,.248,.241,fade(0xffd6b5,cream))
   for(let j=0;j<3;j++)s.oval(x+.112*sin(j*2.1),y+.139*cos(j*2.1),z+.08,.141,.137,.146,cream)
   if(i%2===0){
    const path=Array.from({length:22},(_,k)=>{
     const t=k*.404,R=.162-.006*k
     return [x+R*sin(t),y+R*cos(t),z+.22+k*.003,.069-.0025*k]
    })
    s.stroke(path,fade(0xffb638,0xffe68c),0,[0,0,1],12,2)
   }
  }
 })
 if(is('sheep','lamb'))add(body,0,0,0,s=>{
  for(let i=0;i<26;i++){
   const a=i*2.4,y=i/13-1,w=Math.sqrt(1-y*y)
   s.oval(.449*w*sin(a),.344*y,.494*w*cos(a),.193,.198,.194,i%3?cream:tint(c,cream,.63))
  }
 })
 if(is('frog'))for(const d of two){
  add(head,.284*d,.129,.173,s=>{
   s.oval(0,0,0,.217,.237,.21,c)
   s.oval(0,.014,.168,.151,.178,.069,q,1)
   s.oval(0,.015,.212,.107,.129,.067,ink)
   s.oval(-.041,.064,.274,.046,.05,.021,white,2)
  },(p,{r,t})=>p.scale.y=max(.09,1-.68*r-.07*sin(2*t)))
 }
 if(is('lynx','otter','beaver','ferret','mouse','wolf','fox','lion'))add(head,0,0,0,s=>{
  for(let d of two)for(let i=0;i<3;i++)s.stroke([[d*.198,-.166,.411,.006],[d*.38,-.114-i*.046,.393,.005],[d*.63,-.019-i*.13,.338,.001]],id==='Ra'?gold:is('otter')?ink:cream,0,[0,0,1],5,2)
  if(id==='Ni')s.cube(0,-.187,.488,.06,.066,.024,white)
 },null,false)
 if(is('lion','bison','fox','horse','tamarin','wolf','sheep','bear','panda','mouse')){
  add(head,0,0,0,s=>{
   const mane=is('lion','bison','tamarin'),big=id==='Na2O'||id==='Na2SO4'||id==='Es'
   const hair=id==='Na2O'?0xd32e29:id==='Na2CO3'?cream:id==='Ce'?0xe46012:id==='Es'?white:is('lion')?q:c
   if(mane||is('wolf'))for(let i=0;i<17;i++){
    const a=tau*i/17,X=sin(a),Y=cos(a),r=big?.812:.693
    s.stroke([[.318*X,.312*Y,-.091,.082,.065],[.46*X,.425*Y,-.053,.146,.115],[r*.83*X,r*.79*Y,-.126,.113,.071],[X*r+.085*Y,Y*r-.091*X,-.239,.074,.053],[X*(r+.103),Y*(r+.067)+.058*sin(i*3),-.372,.001,.001]],fade(hair,i%3?hair:q),0,[X,Y,0],9,3)
   }
   if(mane)for(let i=0;i<17;i++){
    const a=tau*i/17,x=sin(a),y=cos(a)
    quill(s,x*.29,y*.281,-.097,x*(big?.49:.355),y*(big?.452:.311),-.199,.168,hair,tint(hair,white,.43))
   }
   for(let i=-2;i<=2;i++){
    quill(s,i*.051,.293,.103,i*.083+.155,.252-.031*abs(i),-.259,.107,hair,id==='Li2O'?0xf33336:tint(hair,white,.589))
   }
  },(p,{t,j,g})=>p.rotation.z=.056*sin(t*2.2)+.134*j+.088*g)
 }
}
