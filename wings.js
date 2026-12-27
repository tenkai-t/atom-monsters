// Distinct primary and secondary feathers. The outer primaries follow the
// shoulder a fraction of a beat late, folding backwards on landing.
import {joint,Skin,tau,PI,sin,cos,max,min,sat,tint} from './sculpt.js?v=530'
import {plume,two,haunch,mask,amber,cream,white,footShadow,fade} from './plumage.js?v=530'
const coral=0xf55347,scarlet=0xa92132,gold=0xf5aa23,navy=0x253157
function fan(body,B,d,eagle){
 const wing=joint(body,.286*d,.112,.012),tip=joint(wing,d*.34,.119,.039)
 for(const outer of [true,false]){
  const feathers=new Skin(),count=outer?8:7
  for(let i=0;i<count;i++){
   const q=i/(count-1),a=.72-1.38*q
   const spread=(eagle?1.226:.881)*(1-.38*q)*(outer?1:.887)
   const x=spread*cos(a)*d,y=spread*sin(a),z=-q*.326+(outer?-.059:.136)
   const h=outer?.126:.117,l=outer?(eagle?gold:0xffae91):(eagle?0xffda5a:coral)
   const primary=outer?i%3===0?0xfffbea:eagle?0xffdf70:0xffcab0:i%2===0?l:eagle?0xe99116:0xff6c4b
   plume(feathers,[[0,0,0,.038,.047],[x*.31,y*.374+.038,z*.39,h,.079],[x*.647,y*.626,z*.81,h,.064],
    [x*.931,y*.917+.073,z,.067,.042],[x*1.044,y+.167,z-.024,.001,.001]],outer?l:eagle?0x905028:scarlet,primary,[0,0,1],eagle?1:0,outer&&i<4)
   if(outer){
    // Split the primary tip while keeping the barb attached to its shaft.
    for(const side of [-1,1])feathers.stroke([[x*.52,y*.49,z*.72,.018],[x*.746,y*.693+.068*side,z+.039,.037],[x*.951,y*.92+.057+side*.062,z+.014,.02],[x*1.07,y+.147+side*.047,z-.02,.001]],primary,0,[0,0,1],6,3)
   }
  }
  if(!outer){
   for(let j=0;j<5;j++){
    const h=.207-j*.071
    plume(feathers,[[0,.051,.013,.052,.044],[.231*d,h*.44,.163,.077,.071],[.394*d,h,.17,.061,.067],[.544*d,h+.061,.138,.001,.001]],eagle?navy:scarlet,eagle?gold:0xff9c60)
   }
  }
  feathers.put(outer?tip:wing,B.paint,B.fine)
 }
 return (cycle,spread,flap,turn)=>{
  wing.rotation.set(.062+.174*cos(cycle),d*(1.196*(1-spread)+.056),d*(-.346+spread*.385+flap*sin(cycle))-.161*turn)
  const fold=flap*max(0,cos(cycle-.31))
  tip.rotation.set(.43*fold,d*(.11*(1-spread)+.747*fold),d*(.227*spread+.327*flap*sin(cycle-.71)))
 }
}
export function bird(B,id){
 const eagle=id==='Au',base=eagle?navy:coral,root=joint(),body=joint(root),neck=joint(body,0,eagle?.521:.455,.202)
 const shadow=footShadow(root,.796,.66),eyes=mask(neck,B,id,eagle?white:coral,cream)
 const upper=new Skin(),beak=joint(neck,0,-.063,.444),lower=joint(beak),lo=new Skin(),h=new Skin(),s=new Skin(),feet=[]
 upper.stroke([[0,-.013,-.096,.092,.061],[0,.026,.011,.114,.061],[0,.011,.126,.083,.044],[0,eagle?-.04:-.026,.211,.034,.031],[0,eagle?-.133:-.057,.213,.001,.001]],fade(0xffec62,0xf98e1f),0,[0,1,0],14,4)
 lo.stroke([[0,-.038,-.016,.098,.037],[0,-.043,.075,.081,.031],[0,-.029,.181,.003,.003]],0xc0632a,0,[0,1,0],14)
 lo.oval(0,-.012,.07,.061,.018,.092,0xd56156)
 if(!eagle){
  upper.oval(0,-.089,.022,.094,.108,.042,0x662638)
  upper.oval(0,-.143,.052,.07,.046,.021,0xfe9a90)
 }
 upper.put(beak,B.paint,B.fine);lo.put(lower,B.paint,B.fine)
 s.oval(0,-.038,-.067,eagle?.441:.422,eagle?.548:.438,.494,(v,a)=>tint(base,eagle?0x475482:cream,sat((cos(a)-.35)*2)),0,27,18,0,.236)
 for(let i=0;i<13;i++){
  const a=i*tau/13,x=sin(a),z=cos(a),k=.24-.085*z
  plume(s,[[x*.207,k+.056,.113+z*.211,.083,.045],[x*.297,k-.023,.092+z*.326,.143,.091],[x*.371,k-.141,.104+z*.366,.113,.074],[x*.424,k-.296+.029*sin(7*i),.124+z*.374,.001,.001]],eagle?white:coral,eagle?0xffcd51:i%3===0?cream:0xf5806b,[x,0,z])
 }
 const crest=joint(neck,0,.28,-.031),c=new Skin()
 for(let i=-2;i<=2;i++){
  const k=i*.105,l=.562-.083*Math.abs(i)+.091*i
  if(eagle){
   plume(c,[[k*.5,.011,.093,.067,.056],[k,.117,-.206,.122,.077],[k*1.286,.147,-.411,.092,.067],[k*1.72,.042,-.772,.001,.001]],white,i%2?gold:0xffe2b1)
  }else{
   plume(c,[[k*.417,.016,.044,.044,.044],[k*.559-.08,l*.49,-.059,.118,.065],[k-.189,l*1.033,-.318,.092,.066],[k*1.212-.286,l*1.077,-.572,.071,.045],[k*1.454-.429,l*(.652+.066*i),-.923+.129*i,.001,.001]],scarlet,0xff6750,[1,0,0],0,true)
  }
 }
 c.put(crest,B.paint,B.fine)
 if(eagle){
  for(const d of two){
   for(let i=0;i<4;i++){
    plume(h,[[d*.193,.188-i*.089,.061,.073,.089],[d*.398,.109-i*.079,.038,.112,.087],[d*.439,.069-i*.117,-.214,.067,.071],[d*.478,.128-i*.153,-.471,.001,.001]],white,0xffdf9b,[d,0,0])
   }
   h.stroke([[d*.05,.058,.441,.004],[d*.234,.14,.391,.034],[d*.411,.215,.12,.001]],0x99582a)
  }
  h.put(neck,B.paint,B.fine)
 }
 const rudder=joint(body,0,-.106,-.371),f=new Skin()
 for(let j=-3;j<=3;j++){
  const x=j*.112,l=(eagle?1.066:.788)-.057*Math.abs(j)
  plume(f,[[0,0,0,.061,.044],[x*.534,.071,-.247,.114,.077],[x,.028,-.588*l,.121,.068],[1.527*x,.057,-l,.001,.002]],eagle?navy:scarlet,eagle?gold:coral,[0,1,0])
 }
 f.put(rudder,B.paint,B.fine)
 const wings=two.map(d=>fan(body,B,d,eagle))
 for(const d of two){
   const claw=new Skin(),leg=joint(body,.177*d,eagle?-.36:-.286,-.008)
   claw.stroke([[0,.06,.011,.069],[0,-.146,-.058,.044],[0,-.274,.022,.051]],amber)
   for(let j=-1;j<=1;j++){
    const x=.079*j,l=.197-.041*Math.abs(j)
    claw.stroke([[0,-.244,.022,.032],[x*.7,-.26,l*.58,.043],[x,-.279,l,.026],[x,-.306,l+.032,.001]],fade(amber,eagle?0x422d36:0xa45826),0,[0,1,0],8,3)
   }
   claw.put(leg,B.paint,B.fine);feet.push(leg)
 }
 haunch(s,.354,.406,.414,base,eagle?gold:cream,'down')
 s.put(body,B.paint,B.fine)
 const flakes=[]
 if(eagle)for(let i=0;i<12;i++){
  const flake=joint(root),leaf=new Skin()
  leaf.cube(0,0,0,.022,.043,.004,i%3?0xffdb47:0xfff9d9,1)
  leaf.put(flake,B.paint);flakes.push(flake)
 }
 function animate({time:t,pairSide=0,run:v=0,phase:p=0,turn=0,look=0,joy:j=0,notice:n=0,calm=false,rest=0,wind=1,gesture=-1,plate=false}){
  const cycle=t*(eagle?6.2:10.17),air=max(v,j*.794),spread=max(.056,air,eagle?.97:pairSide?.11:.92)-rest*.096
  const lift=(calm?.38:1)*air*((eagle?.443:.34)+.076*sin(cycle+1.36))
  body.position.y=(eagle?.669:.586)+.012*sin(4*t)+lift+air*.064-.218*rest
  body.rotation.set(.236*v-.086*j,0,-turn*.344+.029*sin(t*2.9))
  neck.rotation.set(-.123+.217*n-.17*j-.173*v+.043*sin(4*t)+.32*rest,look*.831+rest*.636,.148*sin(t*2.17)+turn*.067)
  neck.rotation.x-=eagle?.136:.033
  lower.rotation.x=(eagle?.096:.872)+.481*j+.09*max(0,sin(t*3))
  crest.rotation.z=.031+.068*sin(t*2)
  crest.rotation.x=(eagle?-.051:.263)-.16*v+.056*wind*sin(3.73*t-.27)
  rudder.rotation.set(-.22+.253*v+.081*sin(t*3.41)+.118*air*cos(cycle-.66),-.48*turn,.17*turn)
  rudder.scale.x=1+.173*j+.106*air*(1+cos(cycle-.56))
  flakes.forEach((flake,i)=>{
    const q=(gesture-.067*i)/2.19,d=two[i%2]
    flake.visible=!calm&&q>0&&q<1
    if(!flake.visible)return
    flake.position.set(d*(.68+.161*(i%4)+.34*q+.116*sin(t*3+i)),1.168+.63*sin(PI*q)-q*.863,-.12+.4*cos(t*3+i))
    flake.rotation.set(q*11+i,q*13,q*7+i)
    flake.scale.setScalar(sin(q*PI))
  })
  eyes(t,j,pairSide&&v<.1&&j<.32?1:rest,v,p,turn,calm?.16:1,n)
  wings.forEach((fn,i)=>{
   const inside=pairSide===-two[i]
   fn(cycle+i*.079,inside?.012:spread,(calm?.21:1)*(.068+air*(inside?.05:.673)),turn)
   feet[i].rotation.x=(plate&&i===1?-.82:0)+1.13*air+.317*j*two[i]+rest*.95
  })
  shadow.material.uniforms.alpha.value=.46-.462*lift
 }
 animate({time:0})
 return {root,animate,neck}
}
