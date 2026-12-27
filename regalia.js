import {Skin,putFilm} from './sculpt.js?v=530'
import {PI,tau,sin,cos,smooth,max,min,tint,cream,white,fade,two,star,quill,velvet,gem,whorl,gold,rose,coal,ink,frost,sky,leaf,fan,bead,fork,saturn,petalCrown} from './ornaments.js?v=530'
const rainbow=[0xf26761,0xffb837,0xffda49,0x6bda83,0x38cbd4,0x7070d1,0xca82db]
export function accents(o){
 const {add,id,body,head,is,c,q,w,h,l,dy}=o
 const side=fn=>two.forEach(fn)
 const crown=(fn,move)=>add(head,0,.326,0,fn,move)
 const back=(fn,move)=>add(body,0,w*.657,-.128,fn,move)
 const chest=(fn,move)=>add(body,0,-.031,l+.106,fn,move)
 if(is('horse','deer','goat','bison','calf','sheep','lamb')){
  if(id==='Ti')add(head,0,.251,.239,s=>{
   s.stroke([[0,0,0,.111],[0,.197,.144,.091],[0,.533,.377,.003]],fade(gold,frost),1)
   for(let i=0;i<7;i++)s.hoop(0,i*.051,i*.041,.101-.009*i,.089-.009*i,.012,gold,1)
  })
  side(d=>{
   add(head,.269*d,.224,-.093,s=>{
    if(id==='Ti'){
     for(let i=0;i<6;i++)quill(s,0,.164,-.07*i,.082*d,-.433,-.488,.112,i%2?white:c,frost)
    }else if(id==='Lv'){
     for(let i=0;i<4;i++)quill(s,0,.224,0,.28*sin(i*PI/2),.28*cos(i*PI/2),0,.105,i%2?cream:q,c,1)
     gem(s,0,.22,.043,.081,gold)
    }else if(id==='MgS'){
     const curve=Array.from({length:29},(_,i)=>{
      const a=i*.348-.27,r=.304-.0091*i
      return [d*(.143-r*cos(a)),.083+r*sin(a),.034+.009*i,.16-.0046*i]
     })
     s.stroke(curve,fade(0xffbf36,0xffeba2),0,[0,0,1],16,3)
    }else if(is('deer','lamb')){
     const large=id==='Ac'
     fork(s,d,.688,large?.654:.399,id==='CaF2'?frost:gold,cream)
     if(large)fork(s,d,.597,.788,gold,q)
     if(id==='CaCl2')s.cube(d*.341,.677,-.037,.109,.105,.105,q,1,.61,.274,.14)
     if(id==='CaF2'){
      gem(s,d*.338,.663,0,.142,q,.21,5)
      gem(s,d*.497,.213,.039,.079,q,.148,5)
     }
     if(id==='CaS')for(let i=0;i<5;i++)s.oval(.352*d,.56+.071*i,.009,.137-.022*i,.062,.122-.016*i,rose)
    }else if(is('bison','calf')){
     const k=id==='FeF2'?1.186:id==='Nd'?.927:.766
     s.stroke([[0,0,0,.122],[d*.258,-.022,.01,.157],[d*.538*k,.112,.091,.119],[d*.638*k,.332,.166,.072],[d*.551*k,.59,.211,.003]],fade(id==='Nd'?(d>0?0xdf3d26:0x2462ed):gold,id==='Nd'?(d>0?gold:sky):cream),1)
    }else{
     const path=[]
     for(let i=0;i<21;i++){
      const a=i*.336,r=.381-.0117*i
      path.push([d*(.359-.92*r*cos(a)),.125+r*sin(a),i*.012,.137-.00489*i])
     }
     s.stroke(path,fade(id==='MgF2'||id==='MgSO4'?sky:id==='MgCO3'?white:gold,white),['MgF2','MgSO4'].includes(id)?5:1,[0,0,1],14,3)
     for(let i=1;i<17;i+=2){
      const [x,y,z,b]=path[i];s.oval(x,y,z,b*1.048,b*1.071,b*1.048,id==='MgCO3'?white:q,1)
     }
    }
   },(p,{t,v,g,a})=>{
    p.rotation.y=d*.118*g
    p.rotation.z=id==='Lv'?t*(1.5+v*5):-d*g*.132+.062*v*sin(a)
    if(id==='CaS')p.scale.setScalar(1-.77*g)
   })
  })
 }
 if(['Be','Ag2O','FeCl2','ZnF2','MgCl2','MgF2','FeSO4','Ti'].includes(id))side(d=>{
  const high=['Be','ZnF2'].includes(id)
  add(body,d*w,.132,high?-.251:.213,s=>{
   if(id==='MgCl2'){s.cube(0,.011,0,.162,.169,.165,leaf,1,.12);s.cube(0,.011,0,.147,.151,.179,0xbfec72,1)}
   else if(id==='Ag2O'){s.hoop(0,0,0,.254,.254,.039,frost,1);s.oval(.023,.064,0,.182,.218,.027,q,1)}
   else if(id==='FeSO4'||id==='MgF2'){
    for(let i=0;i<4;i++)quill(s,0,0,0,.308*sin(i*PI/2),.32*cos(i*PI/2),.091,.125,q,id==='MgF2'?cream:leaf,1,[0,0,1],true)
    gem(s,0,0,.086,.071,gold)
   }else{
    const b=id==='Be'?.46:id==='ZnF2'?.328:.231
    s.hoop(0,0,0,b,b,.039,gold,1,id==="Be"?6:8,6)
    s.oval(0,0,0,b,b,.067,id==='Ti'?frost:q,id==='Be'?12:1,id==='Be'?6:9,7)
    if(id==='Be')for(let a of two){
     star(s,0,.031,.077*a,.134,cream,2)
     for(let j=0;j<3;j++)s.line([[-.216+j*.045,.142,.063*a],[-.094+j*.045,.262,.059*a]],.007,white,2)
    }
    else gem(s,0,0,.074,b*.553,id==='FeCl2'?leaf:gold)
   }
  },(p,{g,t,a,v,span})=>{
   p.rotation.y=d*((high?.826:1.151)-.498*g)
   p.rotation.x=-.245+.057*sin(t*3)+.115*v*sin(a)
   p.rotation.z=d*(high?-.107:.268)*g
   if(id==='Be'){p.position.y=.508+.079*g;p.position.x=d*(w+.018)}
   if(id==='ZnF2'){p.position.z=-.15+g*1.187;p.position.y=.202+.095*g;p.position.x=d*(w-.18*g)}
   if(id==='FeCl2')p.position.z=.174+.351*g
   if(id==='FeSO4'||id==='MgF2')p.rotation.z+=.823*d*g
  })
 })
 if(is('hedgehog','scales','saurian','turtle','wombat','boar','lamb')){
  const turtle=is('turtle')||id==='CaS'
  if(id==='CuSO4'){
   const copper=0xc97832
   add(head,0,0,0,s=>{
    s.line([[-.458,.076,.185],[-.36,.197,.316],[0,.267,.349],[.36,.197,.316],[.458,.076,.185]],.016,copper,1)
    gem(s,0,.281,.343,.061,sky,.073,12)
    for(const d of two){
     for(let i=0;i<3;i++)quill(s,d*.393,-.123,.129,d*(.228-.026*i),.071-.081*i,-.172,.066,0xb694d6,0xb9f7ff,12)
     s.oval(d*.062,-.049,.49,.012,.009,.011,ink)
    }
   })
   add(body,0,.208,.595,s=>{
    for(let i=0;i<4;i++)s.oval(0,i*.046,.02*i,.246,.087,.252,i%2?0xede3f4:0xefe6da)
   })
  }
  back(s=>{
   s.oval(0,-.097,0,w*1.172,.359,l*.94,turtle?c:tint(c,white,.186),turtle?1:0)
   if(id==='CuS'||id==='Te'){
    s.oval(0,.006,0,.602,.471,.683,c,0,24,14)
    for(let i=0;i<3;i++){
     const band=Array.from({length:49},(_,j)=>{
      const a=tau*j/48,b=.095+i*.513+.115*cos(8*a)
      return [.609*sin(a)*cos(b),.48*sin(b),.694*cos(a)*cos(b)]
     })
     s.line(band,i?.023:.042,id==='Te'?q:gold,1,8,[0,1,0])
    }
   }else if(turtle){
    for(let i=0;i<8;i++){
     const a=i*PI/4
     s.oval(.367*sin(a),.032,.411*cos(a),.213,.165,.196,id==='CuSO4'?0x8588cd:tint(c,cream,i%2?.155:.309),id==='CuSO4'?12:1)
    }
    for(let j=0;j<4;j++){
     const r=.554-.084*j
     s.line(Array.from({length:23},(_,i)=>[sin(i*tau/22)*r,.028+j*.069+.056*sin(i*1.72),cos(i*tau/22)*r*l*1.37]),.026,id==='CuSO4'?0xd48046:id==='Te'?q:gold,1,8,[0,1,0])
    }
    if(id==='CuF2')whorl(s,0,.345,-.164,.211,1,0xd3742f,.043)
   }
  })
  if(!turtle)for(let k=0;k<4;k++){
   const spike=is('hedgehog')
   add(body,0,.209,.276-k*.237,s=>{
    if(is('boar','wombat')){s.cube(0,.202,0,.374,.058,.149,q,1,0,.167);s.cube(0,.139,0,.388,.023,.125,gold,1);return}
    for(let j=-3;j<=3;j++){
     const a=j*.396,b=sin(a),u=cos(a),r=spike?.938:.569
     const x=.319*b,y=.213*u
     if(id==='Ds'&&j%2===0){
      s.cube(.577*b,.437*u,-.125,.088,.146,.11,c,1,0,-.27,-a)
      s.cube(.583*b,.439*u,-.235,.026,.066,.019,gold,2,0,0,-a)
      gem(s,.64*b,.64*u,-.14,.115,q,.159,1)
     }
     if(id==='As'||id==='Sb'){
      // Three ridges catch the light independently along each tapered quill.
      const tip=id==='As'?0xffdfbe:0xe7baff
      s.grid(6,4,(v,f)=>{
       const t=tau*v,R=.221*sin(PI*f),D=(.631-.031*k)*f
       s.point(x+D*b+u*R*cos(t),y+D*u-b*R*cos(t),-.378*f+R*sin(t),tint(c,tip,.036+.62*f+.302*cos(3*t)),0)
      },true)
      s.line([[x,y,0],[x+.29*b,y+.29*u,.028],[x+(.631-.031*k)*b,y+(.631-.031*k)*u,-.378]],.008,tip,1,5)
      continue
     }
     quill(s,x,y,0,(r-.274)*b,(r-.163)*u,-(spike?.531:.412),spike?.191:.132,spike?tint(c,cream,.17):c,id==='Ds'?coal:id==='ZnCO3'?frost:id==='Sb'?0xb586fc:is('hedgehog')?q:0xbcbac6,spike&&id!=='Ds'?11:1,[0,0,1],true)
    }
   },(p,{t,g,v,a})=>p.rotation.x=((id==='As'||id==='Sb')?.251-.331*k:spike?-.237*k:-.085*k)-.6*g*(.51+.471*sin(4*t-k))+.062*sin(a-k)*v)
  }
 }
 if(is('gecko')||id==='NaF'||id==='Sm'||id==='AgF'||id==='Ag2SO4'||id==='Na2SO4'||id==='Zr'||id==='AgCl'){
  for(const d of two){
   const box=id==='AgCl'
   add(head,d*(box?.298:.287),box?.264:id==='NaF'?.057:-.158,-.243,s=>{
    if(box){
     s.cube(0,.064,0,.187,.196,.157,q,1,0,0,-.516*d)
     s.cube(0,.064,.016,.17,.177,.168,white,0,0,0,-.516*d)
    }else if(id==='FeCl3'){
     for(let j=0;j<3;j++)s.cube(.144*d,-.146*j,0,.193,.097,.174,gold,1,.46,.19,.551*d)
    }else if(id==='Zr')for(let j=0;j<5;j++)gem(s,.085*d*j,-.174,.263+.073*j,.102,q,.146,5)
    else fan(s,d,is('gecko')?.745:id==='NaF'?.477:.42,.631,id==='V'?0xef644b:c,id==='V'?rainbow:q,id.endsWith('SO4')?2:id==='Sm'?5:7,id==='B'||id==='Ag2SO4'?5:1,-.646,is('gecko')?1.334:.929)
   },(p,{t,look,g,n,v,a})=>{
    p.rotation.y=-d*(.074+.458*(1-g)+.243*v)+look*.331
    p.rotation.z=d*(.064*sin(2*t)+.094*n+(id==='NaF'?.57*sin(t*8):.369)*g)
    p.scale.y=1-.187*v+.103*g
   })
  }
 }

 // Distinct hand-held props, horns and ornaments. The anchors follow the
 // moving skull and spine, so an animal can nod or roll with its equipment.
 const has=(...keys)=>keys.includes(id)
 if(id==='Mn')add(body,0,.06,.267,s=>{
  for(let i=-3;i<=3;i++){
   const a=i*.451,x=.53*sin(a),z=.51*cos(a)
   s.cube(x,.028,z,.094,.094,.037,gold,1,a,0,.785)
   s.cube(x+.041*sin(a),.028,z+.041*cos(a),.067,.067,.026,q,12,a,0,.785)
  }
 })
 if(has('Ge','Tl'))add(head,0,.038,.376,s=>{
  if(id==='Ge'){
   s.hoop(0,0,0,.485,.209,.038,gold,1,38)
   s.hoop(0,0,.021,.447,.194,.018,sky,11)
   for(const d of two){
    s.line([[d*.449,0,0],[d*.501,.01,-.119],[d*.462,.015,-.408]],.056,0xb47625)
    s.oval(d*.493,0,-.182,.061,.13,.129,gold,1)
    s.oval(d*.53,0,-.182,.048,.096,.096,q,11)
    s.line([[d*.288,.135,.075],[d*.314,.113,.075],[d*.361,.054,.075]],.014,white,2)
   }
   gem(s,0,.217,-.019,.067,q)
  }else for(const d of two){
   s.hoop(.212*d,0,.035,.195,.204,.028,coal)
   s.hoop(.212*d,0,.052,.175,.181,.011,q,2)
  }
 },(p,{g,t})=>{p.position.z=.386+g*.062;p.rotation.x=-.147*g;p.scale.y=.978+.038*cos(t*3)})
 if(has('Mn','Ta','Lu','Se','Ra','Hs','Sm','Db','Og'))add(head,0,0,0,s=>{
  if(id==='Mn'){
   s.line([[-.362,.19,.211],[-.228,.301,.241],[0,.331,.247],[.23,.301,.241],[.362,.19,.211]],.021,gold,1)
   gem(s,0,.302,.327,.074,0xd49bf9,.102,12)
  }
  if(id==='Mn')side(d=>{
   for(let i=0;i<5;i++)s.oval(d*(.08+i*.067),.184+.048*sin(.77*i),.397-.035*i,.054,.048,.053,i%2?0x764956:0xb68577,1)
  })
  else if(id==='Lu'||id==='Og'||id==='Se'||id==='Ra'){
   star(s,0,.247,.353,id==='Se'?.069:.107,id==='Lu'?0xbb8aff:gold)
   if(id!=='Se')side(d=>{for(let i=0;i<4;i++)star(s,d*(.204+.063*i),.31-.085*i,.316-.035*i,.038,white,2)})
  }else if(id==='Sm'){
   s.line(Array.from({length:20},(_,i)=>[.45*sin(i*.21-2),-.387+.18*(1-cos(i*.21-2)),.308*cos(i*.21-2)]),.05,gold,1)
  }else side(d=>{for(let i=0;i<3;i++)s.oval(d*(.31+.046*i),-.154+.045*i,.352-.05*i,.03,.065,.023,id==='Hs'?cream:id==='Db'?sky:gold,1,10,6,.625*d)})
 })
 if(id==='Pd')side(d=>add(head,d*.427,-.184,.306,s=>{
  s.oval(0,0,0,.27,.251,.253,fade(0xf6d7c6,cream),0,22,14)
  s.oval(d*.058,.012,.239,.086,.039,.017,0xffc4c2)
 },(p,{g,t})=>p.scale.setScalar(.978+g*(.291+.236*sin(t*6)*d))))
 if(has('Na2S','Bk'))side(d=>add(head,d*.315,.242,-.103,s=>{
  if(id==='Bk'){
   for(let j=-1;j<2;j++)s.cube(d*.173,.203,j*.044,.237,.296,.025,j?0x844022:cream,1)
   for(let i of two){
    s.cube(d*.173,.208+.252*i,.073,.188,.011,.016,gold,1)
    s.cube(d*.173+.196*i,.208,.073,.009,.252,.013,gold,1)
   }
   star(s,d*.173,.21,.075,.122,gold)
  }else{
   s.oval(0,.078,.081,.204,.213,.074,gold,1)
   whorl(s,0,.078,.162,.163,d,0xbf6020)
  }
 },(p,{g,v,a})=>{p.rotation.y=-d*(.22+.642*g);p.rotation.z=d*(-.427+.147*sin(a)*v)}))
 if(has('Ga','Mo','Ce','Pm','Yb','KF','Ta','ZnCO3','LiCl','Cs','Sm','Cm','Pu'))chest(s=>{
  if(has('Ga','Ce','ZnCO3'))bead(s,0,0,0,id==='ZnCO3'?.273:.194,id==='Ga'?frost:sky)
  if(id==='Pm'){
   s.hoop(0,.156,0,.086,.11,.022,gold,1)
   s.oval(0,0,0,.177,.182,.171,0xff9226,2)
   for(const d of two)s.oval(0,.159*d,0,.129,.036,.129,gold,1)
   star(s,0,0,.171,.136,0xffffa7,2)
  }
  if(has('Mo','Cs','Yb')){
   s.oval(0,0,0,.285,.247,.069,id==='Mo'?q:cream,1)
   s.hoop(0,0,.061,.257,.223,.026,gold,1)
   for(let i=0;i<12;i++)gem(s,.235*sin(i*PI/6),.204*cos(i*PI/6),.067,.023,id==='Cs'?coal:gold)
   if(id==='Yb')for(let i=-2;i<=2;i++){
    s.cube(.059*i,0,.075,.008,.161,.011,c,1)
    s.cube(0,.059*i,.075,.16,.008,.011,c,1)
   }
   if(id==='Cs')s.line([[0,.144,.087],[0,0,.088],[.095,.041,.088]],.019,coal)
   if(id==='Mo')s.oval(0,.077,.09,.153,.08,.119,0x645667)
  }
  if(has('Ta','LiCl','KF')){
   if(id==='LiCl')s.cube(0,-.067,0,.215,.177,.134,q,1,.064)
   else s.oval(0,-.081,0,.266,.206,.146,id==='Ta'?c:q)
   for(let i=0;i<(id==='Ta'?5:2);i++)s.cube(0,.042-.057*i,.13,.21,.013,.016,gold,1)
   if(id==='KF')fan(s,1,.434,.439,q,cream,5,1,.16,1.364)
   if(id==='LiCl')gem(s,0,-.031,.16,.083,gold)
  }
  if(id==='Cm')side(d=>star(s,d*.173,.069,0,.17))
  if(id==='Sm'){s.oval(0,0,0,.082,.089,.085,gold,1);s.hoop(0,.096,0,.041,.044,.014,coal)}
  if(id==='Pu')side(d=>s.oval(.056*d,0,0,.084,.147,.052,white,0,13,9,-d*.549))
 },(p,{g,t,j})=>{
  p.position.z=l+.047+(is('ferret','fox','scales','frog')?.236:.14)+(has('Ce','Cm','Mo','Pm','Ga')?.159*g:0)
  p.position.y=(id==='Sm'?.097:id==='ZnCO3'?.008:-.053)+(id==='Cm'||id==='Ce'?.342*g:.035*j)
  p.position.x=id==='Ga'?.162*g*sin(t*4):0
  p.rotation.z=id==='Cs'?-.526*Math.floor(t)%tau:id==='Pm'?.236*sin(t*2):0
  if(id==='Yb')p.scale.setScalar(.779+.201*g*sin(t*7))
 })
 if(has('U','Ra','Og','Lr','Nb','Na2O','Pu','Li2CO3','Na2CO3')){
  const pair=has('Nb','Lr','Na2O')
  for(const d of pair?two:[1])back(s=>{
   if(id==='Li2CO3'||id==='Na2CO3'){
    const r=id==='Li2CO3'?.836:.733
    for(let i=0;i<18;i++)bead(s,r*sin(i*tau/18),r*cos(i*tau/18),0,.095+.036*sin(i*4),frost)
   }else if(id==='Nb'||id==='Pu'){
    const r=id==='Nb'?.458:.262
    s.stroke(Array.from({length:21},(_,i)=>[r*sin(i*.284-2.84),r*cos(i*.284-2.84),0,.004+.08*sin(i*PI/20)]),gold,1)
    star(s,0,0,.032,.085)
   }else saturn(s,id==='Lr'?.823+.067*d:id==='Og'||id==='Na2O'?.437:1.061,id==='Lr'||id==='Na2O'?gold:id==='Ra'?white:sky)
  },(p,{t,v,g,span,j})=>{
   p.rotation.set(id==='U'||id==='Ra'?-1.22:-.049,id==='Lr'?1.025:0,id==='U'||id==='Ra'?t*.532:d*(id==='Lr'?t*(1.63+v):.512+.16*sin(t*2)))
   if(id==='Ra'||id==='U')p.rotation.y=.38*sin(t*1.38)+.36*g
   if(id==='Og'){p.position.z=-1.045;p.position.y=.661}
   if(id==='Lr')p.position.y=.412
   if(id==='Nb'||id==='Na2O'){p.position.x=d*(.56-.521*g);p.position.y=.623+.177*g}
   if(id==='Pu'){p.position.x=.369+.331*g;p.position.y=.923+.286*g}
   if(id==='Na2CO3'){p.position.z=.426;p.scale.setScalar(1+.241*g)}
   if(id==='Li2CO3')p.rotation.y=.255*sin(t)
  })
 }
 if(has('Te','Ba','CaCl2','MgCl2','Nd','Es','Ac','Rb','Lu','MgS','Th','MgCO3','Ru','Cf','K2SO4')){
  const canopy=has('Cf','K2SO4')
  back(s=>{
   if(canopy){
    s.stroke([[0,0,0,.029],[.304,.736,0,.021],[.216,1.037,0,.031]],gold,1)
    const n=id==='Cf'?7:4
    for(let i=0;i<n;i++){
     const a=i*tau/n
     quill(s,.216,1.033,0,.848*sin(a),-.347,.863*cos(a),id==='Cf'?.317:.425,id==='Cf'?0xff701e:0xcd97ec,id==='Cf'?gold:cream,0,[0,1,0],true)
    }
    gem(s,.216,1.137,0,.104,gold)
   }else if(id==='Te'||id==='Ba'){
    s.line([[0,.12,0],[.043,.482,0],[0,.681,0]],.037,leaf)
    for(const d of two)quill(s,0,.589,0,.363*d,.309,-.025,.146,0x5b9d34,0xa2ef44,0,[0,0,1],true)
   }else if(has('MgS','Th','Ru','MgCl2','MgCO3')){
    for(let i=0;i<10;i++){
     const x=.325*sin(i*2.41),y=.268+.085*sin(i*4),z=.396*cos(i*2.41)
     s.oval(x,y,z,.242,.217,.243,id==='MgS'?gold:id==='Th'?0x8982a2:white)
     if(id==='MgS'||id==='Th')whorl(s,x,y,z+.206,.152,1,cream)
    }
   }else for(let i=0;i<9;i++){
    const x=.683*sin(i*3.864),y=.687+.316*sin(i*2),z=.438*cos(i*3.764)
    if(id==='Nd')gem(s,x,y,z,.113,i%2?coal:frost)
    else if(id==='CaCl2')bead(s,x,y,z,.074)
    else star(s,x,y,z,.081,i%2?gold:white,2)
   }
  },(p,{t,v,a,g,span})=>{
   p.rotation.z=.084*sin(t*2)+.1*v*sin(a)
   if(canopy){p.scale.x=p.scale.z=1-(id==='Cf'?.86:.238)*g;p.position.y=.057+.122*g}
   if(id==='Te'||id==='Ba')p.scale.setScalar(.681+.417*g)
   if(id==='MgCl2'){p.position.y=.831;p.position.x=.353*sin(3*t)*g;p.scale.setScalar(.632)}
   if(id==='Ru'){p.position.z=.873+g*.701;p.position.y=.209;p.scale.setScalar(.104+.531*g)}
   if(has('Nd','CaCl2','Rb','Es','Ac','Lu')){p.rotation.y=t*.847+g*1.776;p.position.z=-.204+.614*g;p.scale.setScalar(.672+.377*g)}
  })
 }
 if(has('CuSO4','CuF2','LiCl','AlF3','Li2CO3','Li2SO4','CaSO4','FeF3','Ag2S','K2O','Ag2O','FeO','FeS','K2S','MgSO4','Li2O')){
  const sail=is('glider')||id==='CuF2',ribbon=id==='Li2SO4',ear=id==='CaSO4'
  for(const d of two){
   add(ear||ribbon?head:body,d*(ear?.286:w*.677),ear?.22:ribbon?-.26:.116,sail?.184:-.182,(s,group)=>{
    if(id==='AlF3'){
     const skin=new Skin()
     const position=(u,v)=>[d*(.25+.97*v)*u,(.91*v-.43+.142*Math.abs(sin(4*v*PI)))*u+.33*sin(u*PI),-.23*u-.08*sin(v*PI)]
     skin.grid(13,25,(u,v)=>skin.point(...position(u,v),tint(0x9681a1,cream,v*.73+.19),12),false,d<0)
     putFilm(skin,group,o.B,.63,true)
     for(let j=0;j<=4;j++)s.line(Array.from({length:8},(_,i)=>position(i/7,j/4)),j===4?.042:.016,j===4?cream:0x796582,0)
    }
    else if(id==='K2O')fan(s,d,.92,.93,0xbd253b,0xff947e,6,0,.12,1.12)
    else if(sail)fan(s,d,id==='CuF2'?1.061:.793,.859,id==='LiCl'?0xcd4240:id==='CuF2'?gold:cream,id==='LiCl'?leaf:white,8,0,-.446,.73)
    else if(id==='CuSO4')for(let i=0;i<2;i++){
     const z=.301-i*.551,h=.684+i*.178,x=d*(.746-.233*i),bronze=0xc26e2e
     const fanPoint=(u,v)=>[x*v+d*(u-.5)*.364*sin(PI*v),.071+h*v+.153*cos(u*PI)*sin(PI*v),z-.123*v+.117*sin(PI*v)]
     s.grid(10,12,(u,v)=>s.point(...fanPoint(u,v),tint(tint(0x1871e2,0xb16bde,u),0xc3efff,v*.632),12,u,v))
     for(let j=0;j<3;j++)s.line(Array.from({length:13},(_,k)=>fanPoint(j/2,k/12)),j===1?.008:.015,j===1?cream:bronze,1)
     gem(s,x,h+.051,z-.11,.045,bronze,.073)
     star(s,x,h+.06,z-.085,.068,cream)
     gem(s,d*.21,.291,z+.093,.101,0x7393ee,.166,12)
    }
    else if(id==='MgSO4')for(let i=0;i<2;i++)quill(s,.101*d*i,.124,.719,.066*d,-.587,.243,.127,cream,white)
    else if(ear||ribbon)fan(s,d,ear?.588:.479,.639,ear?cream:gold,white,2,0,ear?.466:-.636,ear?1.1:.148)
    else if(has('Ag2O','FeO','Li2O'))quill(s,0,.239,.085,d*.306,.411,-.193,.133,0xbb2439,0xfc8074)
    else for(let i=0;i<3;i++)quill(s,-d*.076,.061,.283-i*.291,.351*d,.582,-.082,.216,id==='FeF3'?0x658792:0xfdaf1a,gold,1)
   },(p,{t,v,a,g,j})=>{
    p.rotation.y=d*(.291+.167*v+(ribbon?.611*g:0))
    p.rotation.z=d*(sail?.237*sin(5*t+d*.513)-.306*g:ear?.476*g:.153*g+.05*sin(t*3))
    if(sail)p.rotation.x=-.209+.218*g
    if(id==='CuF2')p.rotation.z+=d*.481
    if(id==='CuSO4'){p.rotation.z=d*(.193-.385*g+.065*sin(3*t));p.rotation.y=d*(.363+.295*g)}
   })
  }
  if(has('AlF3','Li2O','Ag2O','FeS'))crown(s=>quill(s,0,0,.159,.051,.408,-.237,.181,id==='AlF3'?white:id==='FeS'?gold:0xde3235,cream,1))
 }
}
