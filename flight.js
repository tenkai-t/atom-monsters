import {PI,tau,sin,cos,sat,smooth,joint,max,min,abs,tint,Skin,part,cream,white,fade,two,star,quill,visage,velvet,gem,whorl,gold,rose,coal,ink,frost,sky,leaf,fan,bead,fork,saturn,petalCrown} from './ornaments.js?v=530'
const rainbow=[0xff4935,0xff991d,0xf4ef69,0x8dc679,0x70ddf8,0x8b80d2,0xf9a3ef]
export function avian(o){
 const {id,rig,body,pivot,c,q,add,on,air}=o
 const crane=rig==='crane',owl=rig==='owl',penguin=id==='Co',peacock=id==='Rh',hummer=id==='Ho'
 const tall=crane||id==='Nh',round=owl||penguin
 const high=crane?.908:air?.968:tall?.66:round?.599:.625
 const rise=peacock?.568:crane?.671:round?.493:.418,reach=crane?.504:round?.182:.351
 const head=joint(body,0,rise,reach),foot=crane||id==='Y'?0xe06c54:gold
 head.scale.setScalar(crane?.752:owl?1.106:hummer?.806:.96)
 on(visage(o,head,'beak',c,id==='Y'||id==='I'?tint(c,ink,.4):cream))
 add(body,0,0,0,s=>{
  const w=round?.48:crane?.382:.411,h=penguin?.554:crane?.336:owl?.47:.423,l=round?.411:.583
  s.oval(0,0,0,w,h,l,(v,u)=>tint(c,id==='Y'?coal:cream,smooth(.51,.82,cos(u))*.964+smooth(.372,.15,v)*.069),0,23,15)
  if(crane)s.stroke([[0,.012,.111,.204],[.041,.214,.428,.177],[-.009,.463,.286,.117],[0,.656,.46,.139]],fade(c,id==='Po'?cream:q),0,[1,0,0],18,5)
  else velvet(s,0,.278,.126,.334,.168,id==='I'?c:cream,id==='Re'||id==='Ho'?q:cream,12,.204)
  if(penguin){
   // Brush strokes lie flush with the white breast. The ends split and
   // taper individually so the stripes remain legible even at field size.
   for(let i=0;i<8;i++)s.grid(19,3,(u,v)=>{
    const a=(u-.48)*(1.871+.224*cos(3*i))
    const y=-.239+i*.041+.229*a-.041*sin(a*3+i*.439)+(.027+.025*(i%2))*(v-.5)*sin(PI*u)
    const r=Math.sqrt(max(.005,1-(y/h)**2))
    s.point((w+.011)*r*sin(a),y,(l+.012)*r*cos(a),i===1||i===6?gold:i%2?0x406aca:c,0,u,v)
   })
  }
  if(id==='Y')for(let i=0;i<5;i++){
   const y=-.287+.076*i
   s.stroke(Array.from({length:14},(_,j)=>{
    const a=j*.163-1.05,b=y-.086*cos(a*2.1)
    const r=Math.sqrt(max(.016,1-(b/h)**2))
    return [w*r*sin(a),b,(l+.011)*r*cos(a),.001+(.008+.022*(i%2))*sin(j*PI/13)]
   }),cream,1)
  }
  if(id==='No'||id==='Tc'||peacock){
   s.hoop(0,.053,.58,.118,.118,.024,gold,1)
   if(peacock)whorl(s,0,.053,.612,.125,1,0xe55b84,.039)
   else gem(s,0,.051,.591,.086,id==='No'?gold:sky)
  }
  if(id==='Md'){
   s.cube(.212,-.124,.478,.183,.145,.074,0x905430,1,0,0,-.274)
   s.cube(.201,-.073,.521,.181,.068,.049,0xa86834,1,0,0,-.274)
   gem(s,.221,-.104,.591,.043,gold)
  }
 })
 const long=crane||hummer||id==='Am'||id==='In'||id==='Y',r=id==='Am'?.185:id==='In'?.156:hummer?.036:crane?.075:.092
 const length=id==='Am'?.666:hummer?.81:long?.482:.198,tone=id==='Tm'?sky:id==='Po'||id==='Y'?0xf34b2e:id==='I'?coal:gold
 add(head,0,-.063,.405,s=>{
  const hook=id==='Sr'||id==='I'||id==='Am'||id==='Re'
  s.stroke([[0,0,-.026,r*.764],[0,.024,length*.163,r],[0,.021,length*.548,r*.809],[0,hook?-.057:0,length*.839,r*.428],[0,hook?-.148:-.04,length,.003]],(v,u)=>tint(tone,['Sr','Am','Re','I'].includes(id)?ink:id==='In'?frost:0xe67723,smooth(.51,.791,v)),id==='In'||id==='Tm'?11:0,[0,1,0],18,4)
  s.stroke([[0,-r*.526,0,r*.771],[0,-r*.859,length*.27,r*.551],[0,-r*.821,length*.821,.004]],fade(0xe45138,0xf6976a))
  if(id==='In')for(let i=0;i<3;i++)s.hoop(0,.011,.106+.042*i,.154-.004*i,.168-.005*i,.024,[white,0xeb9ed2,sky][i],11)
 },(p,{g,t})=>p.rotation.x=id==='Ts'?.216*sin(t*11)*g:-.107*g)
 add(head,0,.261,.011,s=>{
  if(penguin){
   for(let i=-2;i<=2;i++)quill(s,i*.049,.042,.321,-.349+i*.036,.247-.034*i,-.381,.105,i%2?gold:c,i%2?cream:q,1)
  }else if(id==='Md'){
   s.cube(0,.175,0,.452,.041,.421,0x4e3586,0,.63,.173,-.154)
   s.cube(0,.143,0,.458,.008,.427,gold,1,.63,.173,-.154)
   s.line([[0,.222,0],[.518,.142,.093],[.533,-.118,.126]],.019,gold)
   s.oval(.537,-.127,.12,.048,.089,.047,gold)
  }else if(id==='La'){
   for(let i=0;i<9;i++)quill(s,0,.244,0,sin(i*.698)*.53,-.283,cos(i*.698)*.531,.211,white,cream,0,[0,1,0])
   for(const d of two){
    s.line([[0,.236,0],[d*.281,.446,0],[d*.578,.311,0],[d*.62,.113,0]],.021,leaf)
    s.oval(.621*d,.039,0,.124,.142,.129,cream)
    gem(s,.621*d,-.097,0,.041,gold)
   }
  }else if(id==='Ts'){
   s.line([[0,.021,-.067],[.091,.216,-.229],[.063,.459,-.315],[.286,.374,-.318]],.041,c)
   s.oval(0,.167,.123,.106,.082,.061,gold,1)
  }else if(id==='Tc'){
   s.line([[.247,.024,0],[.489,.406,0]],.019,gold,1)
   gem(s,.489,.406,0,.065,gold)
  }else if(id==='No'){
   for(const d of two)for(let i=0;i<5;i++)quill(s,d*.397*cos(.242*i),-.054+.082*i,.15,d*.085-.171*d*sin(i*.26),.17,.04,.071,gold,cream,1)
  }else if(id==='Nh')for(let j=0;j<5;j++)s.oval(0,.142,.29-j*.136,.109,.184+.05*sin(j),.136,0xe43c23)
  else for(let i=-2;i<=2;i++){
   const h=id==='Y'||peacock?.515:.247
   if(id==='Y'&&Math.abs(i)!==2)continue
   quill(s,.076*i,0,.068,.061*i+(id==='Co'?-.214:.086),h-.029*abs(i),-.434,.083,c,id==='Y'||penguin?gold:q,1)
   if(peacock||id==='Y')gem(s,.137*i+.086,h-.029*abs(i),-.434,.068,q)
  }
  if(id==='Tc'||id==='Md')for(const d of id==='Tc'?[1]:two){
   s.hoop(d*.211,-.236,.399,.186,.174,.031,gold,1)
   s.hoop(d*.211,-.236,.416,.161,.151,.017,id==='Tc'?q:coal,1)
   if(id==='Tc')gem(s,.219,-.237,.423,.128,q,.129,11)
  }
 },(p,{t,g,v,a})=>p.rotation.z=(id==='Y'?.27:.065)*g*sin(t*4)+.028*v*sin(a))
 for(const d of two){
  const spread=air||id==='Tm'||id==='No'||id==='Po'
  const shoulder=add(body,d*.302,.126,.031,s=>{
   if(penguin){
    s.stroke([[0,0,0,.122,.084],[.238*d,-.063,0,.153,.082],[.525*d,-.129,-.038,.109,.061],[.789*d,-.113,-.113,.003,.003]],fade(c,0x3869cc),0)
    quill(s,.142*d,-.113,.056,.54*d,-.159,-.027,.05,cream,white)
   }else{
    const w=spread?1.115:.832
    fan(s,d,w,.738,c,hummer?rainbow:id==='Po'?coal:id==='Am'?0xf25338:q,8,id==='Tm'?11:0,-.86,.436)
    for(let i=0;i<6;i++){
     const a=i*.228-.863
     quill(s,0,0,.091,d*.64*w*cos(a),.579*sin(a),-.096*i,.117,id==='Re'?0x7d1c21:c,id==='Am'?leaf:cream,0)
     if(id==='Sr')star(s,d*.608*cos(a),.551*sin(a),-.087*i+.047,.084)
     if(id==='Md')s.line([[d*.107,0,.196],[d*.317,.286*sin(a),.141],[d*.599,.568*sin(a),-.068*i]],.009,gold)
    }
   }
  },(wing,{t,v,a,g,turn,sway,r,j,soft})=>{
   const flap=sin(t*(hummer?22:6.69)+.28*d+v*sin(a))
   const f=air?.32*(1-v)+(.568+.188*v)*flap*soft+.133*j:-.536+.054*sway+.11*v*cos(a)*d+g*(penguin?1.508+.543*sin(t*6+d):.996+.318*flap)
   wing.rotation.set(.166+.196*g,.271*d+(air?.203*v:.871*(1-.89*g))*d,d*(f-.405*r)+.145*turn)
  })
  // The primaries fold towards the body on recovery. The leading
  // edge moves first, then the flexible distal fan catches up.
  const length=penguin?.42:spread?.619:.468
  add(shoulder,d*length,penguin?-.092:.045,-.073,s=>{
   const count=penguin?3:5
   for(let i=0;i<count;i++){
    const u=i/(count-1),size=penguin?.354:spread?.579:.407
    const y=penguin?.027-u*.121:.223-u*.474
    const x=d*size*(1-.246*u),z=-.082-u*.246
    s.stroke([[0,0,0,.035,.038],[x*.328,y*.162,z*.48,.097,.049],[x*.8,y*.663,z,.063,.036],[x,y,z-.127,.001,.001]],fade(c,i===0||i===3?white:q),0,[0,0,1],8,3)
    if(!penguin)s.line([[x*.28,.146*y,z*.41+.053],[x*.6,y*.432,z*.87+.044],[x*.79,y*.65,z+.036]],.008,cream,0,5)
   }
  },(tip,{t,a,v,j,g,r,turn,soft})=>{
   const cycle=t*(hummer?22:6.69)+.28*d+v*sin(a)-.58,stroke=soft*(air?.79+.19*v:.15+.21*v+.55*g)
   const fold=stroke*max(0,cos(cycle))
   tip.rotation.set(.33*fold-.125*j,d*(.15+.66*fold+.19*r),d*(.31*stroke*sin(cycle)-.116*r)+.16*turn)
  })
  if(!air)add(body,d*.144,-.186,0,s=>{
   const h=high-.228
   s.stroke([[0,0,0,.057],[0,-.477*h,-.057,.034],[0,-h,.059,.028]],fade(foot,foot))
   s.oval(0,-h,.047,penguin?.129:.104,.045,penguin?.174:.117,foot)
   for(let i=-1;i<=1;i++)quill(s,0,-h,.066,.096*i,.003,.214-.024*abs(i),.054,foot,gold,0,[0,1,0])
  },(p,{v,a,g,r})=>{
   p.rotation.x=d*.641*sin(a)*v+(id==='Sr'&&d===1?1.369*g:0)
   p.position.y=-.186+.098*r+.077*v*max(0,cos(a)*d)
  })
 }
 if(peacock){
  add(body,0,.103,.568,s=>{
   for(let j=-2;j<=2;j++){
    const x=j*.153,y=.044*j*j,z=-.031*j*j
    for(let i=0;i<6;i++){
     const a=i*tau/6
     s.oval(x+.063*sin(a),y+.063*cos(a),z+.048,.064,.091,.034,fade(0xd76b85,0xffc2c4),0,11,7,-a)
    }
    s.oval(x,y,z+.085,.044,.051,.042,gold,1)
   }
  })
 }
 if(peacock)add(head,.238,.273,.273,s=>{
  for(let i=0;i<7;i++)s.oval(.091*sin(i*.898),.087*cos(i*.898),0,.061,.094,.049,fade(0xc8547b,0xffd3d5),0,10,7,-i*.898)
  whorl(s,0,0,.056,.081,1,0xc34b6b,.021)
 })
 const n=peacock?10:id==='Cd'?3:id==='Sc'?2:7
 for(let i=0;i<n;i++){
  const ix=i/(n-1)*2-1,rooster=id==='Nh'
  add(body,0,.073,-.316,s=>{
   if(peacock){
    quill(s,0,0,0,0,1.457,-.144,.201,q,cream,11,[0,0,1],true)
    s.hoop(0,1.149,-.077,.158,.277,.019,gold,1)
    s.oval(0,1.149,-.085,.153,.261,.074,ix<0?0xccadf5:0xaecbff,12)
    s.hoop(0,1.149,.006,.101,.206,.013,gold,1)
    star(s,0,1.179,.009,.055,white,2)
   }else if(rooster){
    s.stroke([[0,0,0,.108,.055],[.014,.46,-.417,.158,.065],[.051,.673,-.921,.174,.061],[.087,.51,-1.261,.124,.052],[.08,.276,-1.239,.003,.002]],fade(q,i%2?cream:sky),1)
   }else if(id==='Cd'){
    s.line([[0,0,0],[0,.099,-.636]],.038,gold,1)
    quill(s,0,.075,-.539,0,.271,-.516,.153,white,[sky,rose,0x9974e8][i])
   }else quill(s,0,0,0,0,.26+ix*.058,id==='Sc'?-1.331:-.62+.134*abs(ix),id==='Sc'?.081:.122,c,q)
  },(p,{t,g,v,a,soft})=>{
   p.rotation.z=peacock?ix*(1.315+.084*g)+.05*sin(t*2)*soft:rooster?ix*.724:0
   p.rotation.y=peacock?.492:ix*(.528+.181*g)+.129*v*sin(a)
   p.rotation.x=peacock?-.278+.184*g:.101*sin(t*3+i)*soft-.146*v+.239*g
  })
 }
 return ({t,a,v,j,g,span,look,turn,n,r,sway,soft})=>{
  if(id==='Sr')pivot.rotation.y=tau*span
  const hover=air?.123*soft*sin(t*3.47)-.352*r:abs(cos(a))*.059*v-.098*r
  body.position.y=high+hover+.025*sway*soft+.064*j+(id==='Po'?.361*g:id==='Y'?-.213*g:0)
  body.rotation.set((air?.27:.085)*v+.047*sway*soft+.087*n-.115*j,turn*.34,.056*sway*soft+.114*v*sin(a))
  head.rotation.set(-.145-.156*j+.182*r+.042*cos(t*3)*soft,look*.733+.096*sin(t*1.669)*soft,.135*n+.072*sin(t*3.474)*soft+(id==='Tc'?.451*g:0))
 }
}
