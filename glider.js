// A flying squirrel, a kangaroo and an otter. The forearms and the object
// they carry are on the same shoulder axis so palms stay against the cube.
import {Skin,joint,tau,PI,sat,smooth,mix,tint,sin,cos,abs,max} from './sculpt.js?v=500'
import {gem} from './meadow.js?v=500'
import {longEar} from './hakumo.js?v=500'
import {two,cream,white,steel,amber,red,stance,plant,flexor,haunch,mask,pinna,plume,jewel,toes,footShadow,fade} from './plumage.js?v=500'
function flameTail(parent,B){
 const tail=joint(parent,0,-.175,-.328),tufts=[]
 const stem=new Skin()
 stem.stroke([[0,0,0,.072],[0,.023,-.292,.126],[0,.26,-.641,.157],[0,.74,-.842,.058]],0x862737,0,[1,0,0],12)
 stem.put(tail,B.paint,B.fine)
 for(let row=0;row<3;row++){
  const r=joint(tail,0,.042,-.08),s=new Skin()
  tufts.push(r)
  for(let j=-2;j<=2;j++){
   const k=abs(j),x=j*.121,side=j<0?-1:1
   const h=1.517-row*.328-.095*k,z=1.14-row*.092+.066*k
   const f=[0x791831,0xb82539,0xec4930][row]
   plume(s,[[0,0,0,.062,.041],[.54*x,h*.157,-z*.51,.151,.096],
    [x,h*.447,-z*.794,.204,.139],[x*1.09,h*.769,-z*.867,.19,.121],
    [x*1.04,h*.933,-z*.873,.147,.123],[x*.91,h*.949,-z*1.076,.083,.069],
    [x*.806+.021*side,h*(.828+.132*sin(3*j+row)),-z*1.241,.0001,.001]],f,k===2?0xff8741:0xee323d,[side,0,0],0,k===2)
  }
  for(const side of two)for(let n=0;n<3;n++){
   const y=1.22-row*.254-n*.255,off=.895-n*.13
   const x=side*(.304-n*.021)
   plume(s,[[x*.5,y-.457,-off+.228,.024,.021],[x*.88,y-.25,-off+.091,.131,.054],[x,y-.026,-off,.133,.057],[x*1.06,y+.136,-off-.16,.085,.042],[x*1.14,y+.162,-off-.317,.001,.001]],0x911734,0xff7345,[side,0,0],0,true)
  }
  s.put(r,B.paint,B.fine)
 }
 return (t,p,v,turn,joy,wind,back)=>{
  // Sweep to the side under the chase camera. Keep the tip clear of
  // the ground even at the bottom of the hop.
  tail.rotation.set(-.026+.068*sin(t*2.16)+.12*v*sin(tau*(p-.13))+.117*joy-.155*back,-.038-turn*.27+.089*sin(2.07*t)-.676*back,-.068+.056*sin(t*2.23)-.216*back)
  tufts.forEach((r,i)=>{r.rotation.x=i*.024+wind*.044*sin(t*3.37-.54*i)+.108*i*joy;r.rotation.z=(i-1)*.115*wind*cos(t*3.2-.5*i)})
 }
}
function grainTail(parent,B,guard){
 const tail=joint(parent,0,-.083,-.303),s=new Skin(),rice=joint(tail,0,.253,-1.43)
 s.stroke([[0,.128,.141,.126],[0,.014,-.17,.158],[0,-.14,-.59,.127],[0,-.189,-.989,.106],[0,-.058,-1.283,.072],[0,.278,-1.455,.044]],fade(0x9f86bd,0xffda95),0,[1,0,0],16,4)
 s.put(tail,B.paint,B.fine)
 const R=new Skin()
 for(let j=0;j<(guard?6:4);j++){
  const x=(j-2)*.113,l=.827+j*.066
  function stem(v){return [x*v,l*v*(1.47-.53*v)-j*.044*v,-.937*v+1.125*v*v+j*.119*v]}
  R.line([stem(0),stem(.25),stem(.5),stem(.75),stem(1)],.014,amber,0,6,[1,0,0])
  for(let i=0;i<9;i++){
   const v=.28+i*.076,d=i%2?1:-1,a=stem(v),b=stem(v+.13)
   R.stroke([[...a,.009],[(a[0]+b[0])*.5+d*.019,(a[1]+b[1])*.5,(a[2]+b[2])*.5+d*.027,.046],[b[0],b[1]+.027,b[2]+d*.045,.001]],fade(0xcb701b,0xffeb86),0,[1,0,0],8,3)
  }
 }
 R.put(rice,B.paint,B.fine)
 return (t,p,v,turn,joy,wind)=>{
  // Balance the body on the padded bend of the tail. Solve the height of
  // that point after the spine tilts. The golden grains stay off the ground.
  const balance=smooth(.02,.68,joy)*(1-v)
  const yaw=-.38+turn*.4+.087*sin(t*2)-.253*balance
  const bend=parent.rotation.x
  let angle=-.193-.077*v*cos(tau*p)
  const rest=angle
  for(let i=0;i<3;i++){
   const y=-.189*cos(angle)+.989*sin(angle)
   const z=-.189*sin(angle)-.989*cos(angle)
   const base=parent.position.y+(y-.083)*cos(bend)-sin(bend)*(z*cos(yaw)-.303)
   angle+=.105-base
  }
  tail.rotation.set(mix(rest,angle,balance),yaw,0,'YXZ')
  rice.rotation.x=.37+.086*sin(2*t);rice.rotation.z=.19*wind*sin(t*3.13-.42)
 }
}
function waveTail(parent,B){
 const tail=joint(parent,0,-.134,-.27),s=new Skin()
 for(let i=0;i<5;i++){
  const x=(i-2)*.077,y=.071*i+.068*sin(3*i)
  const wave=[[0,0,0,.078,.042],[x*.7,-.21,-.4,.143,.079],[x,-.252,-.845,.186,.077],[x,.012,-1.274,.174,.071],[x,.375+y,-1.352,.131,.068],[x,.623+y,-1.16,.087,.062],[x,.609+y,-.959,.041,.036],[x,.52+y,-.899,.001,.001]]
  plume(s,wave,0x135bcc,0x34eaff,[1,0,0],10)
 }
 s.put(tail,B.paint,B.fine)
 let spray=joint(tail),b=new Skin()
 for(let i=0;i<7;i++){
   const r=.037+.027*sin(i*7),x=.31*sin(i*5),y=.874+.034*i,z=-1.002+.375*cos(i*6.9)
   b.oval(x,y,z,r,r*1.23,r,0x46bfff,10)
   b.oval(x-r*.29,y+r*.42,z+r*.8,r*.34,r*.41,r*.31,white,2)
 }
 b.put(spray,B.paint)
 return (t,p,v,turn,joy)=>{
  tail.rotation.set(.123+.116*sin(t*2.32)+.17*v*sin(tau*p)+.21*joy,-.43+turn*.37+.22*sin(t*2.84),-.24-.098*sin(3*t))
  spray.position.y=.214*sin(t*3.3)+.47*joy;spray.rotation.y=.067*cos(t*3.3)
 }
}
export function upright(B,id,guardian=false){
 const li=id==='Li',k=id==='K',otter=id==='H2O',base=li?steel:k?0xc0a4d3:0x388fe2
 const y=k?.738:.538,root=joint(),spine=joint(root,0,y,0),neck=joint(spine,0,k?.604:.471,k?.328:.239)
 const shadow=footShadow(root,.675,k?1.038:.66)
 const eyes=mask(neck,B,id,base,cream),head=new Skin(),body=new Skin(),feet=[],ears=[]
 const hands=joint(spine,0,.086,.277),paws=new Skin()
 const tail=(li?flameTail:k?grainTail:waveTail)(spine,B,guardian)
 body.profile([[-.403,.004,.007,-.056],[-.354,.214,.323,-.056],[-.219,.332,.378,-.086],[-.056,.325,.372,-.014],[.148,.277,.286,.098],[.313,.211,.21,.161],[.395,.141,.128,.228],[.407,.001,.001,.231]],(v,a)=>tint(base,cream,smooth(.43,.64,cos(a)-.066*sin(v*21))),0,32,3)
 if(!li)haunch(body,.325,.328,.385,base,otter?0x95e8ff:cream,k?'down':'silk')
 if(k)body.oval(0,.238,.156,.244,.357,.214,(v,a)=>cos(a)>.45?cream:base,0,20,14,0,.48)
 if(li){
   head.cube(0,.233,.317,.102,.102,.038,0xffbd74,1,0,-.537,.785)
   head.cube(0,.226,.351,.087,.087,.027,0xaa142d,0,0,-.537,.785)
   head.stroke([[0,.145,.427,.001],[-.052,.237,.387,.009],[.009,.296,.348,.001]],0xff8d82,2)
 }
 if(li){
  for(let d of two)for(let m=0;m<3;m++){
    const u=.053+m*.046
    head.stroke([[d*u,.29,.039,.08,.062],[d*(u+.059),.37,.046,.075,.049],[d*(u+.124),.46-m*.041,.081,.001,.001]],fade(steel,white))
  }
 }
 if(otter)for(let i=-1;i<=1;i++){
   const d=i*.123
   plume(head,[[d*.44,.342,.064,.053,.042],[d,.544,-.034,.11,.089],[d,.708,-.203,.082,.066],[d,.56,-.34,.001,.001]],0x9a2133,red)
 }
 if(k&&guardian){
  jewel(head,0,.263,.32,.098,0xb646d9,-.46)
  for(const d of two)head.stroke([[.021*d,.176,.404,.023],[.105*d,.285,.328,.026],[.2*d,.37,.24,.001]],amber,1)
 }
 for(const d of two){
  ears.push(otter?longEar(neck,d,B):pinna(neck,B,d,id,base,li?0xff534b:0xffcabd))
  const leg=joint(root,.246*d,k?.489:.29,-.089),foot=joint(root,d*(k?.286:.305),.102,0)

  const L=new Skin(),P=new Skin()
  L.oval(0,.016,-.067,k?.201:.156,k?.352:.208,k?.307:.207,base,0,22,15,0,.144)
  L.stroke([[0,.061,.022,.117],[.031*d,-.084,.096,.124],[.038*d,k?-.259:-.15,k?-.086:-.012,.09],[.049*d,k?-.38:-.219,k?-.145:-.027,.068]],fade(base,cream))
  if(k){
   P.stroke([[0,-.006,-.23,.05],[0,.002,-.143,.093],[0,-.016,.131,.085],[0,-.018,.384,.118],[0,-.035,.543,.008]],cream,0,[0,1,0],13,3)
   for(let j=-1;j<=1;j++)P.oval(j*.068,-.024,.416,.064,.068,.146,0x665176,0,10,7)
   for(let m=0;m<3;m++)L.stroke([[d*.176,.165-.063*m,-.074,.002],[d*.192,.14-.059*m,.026,.02],[d*.16,.183-.044*m,.085,.001]],0xffd981)
  }else toes(P,0,0,.021,.126,otter?0x276cc7:cream,li?0x9f4641:0)
  P.put(foot,B.paint,B.fine)
  const flex=flexor(L.put(leg,B.paint,B.fine),k?.38:.219,true,k?1:.636)
  feet.push({d,leg,foot,flex})
  if(li){
    // Curled pale flying membrane, both surfaces have a raised edge.
    const edge=[]
    body.grid(10,13,(u,v,i)=>{
      const x=d*(.21+u*.267*sin(PI*v)),h=-.229+.398*v+.146*u*sin(PI*v),z=-.246+.498*v-.336*u*sin(PI*v)
      body.point(x,h,z,tint(0xe7b599,white,u*.69+.082*cos(v*28)))
      if(i===9)edge.push([x,h,z])
    })
    body.line(edge,.022,white)
  }
  const x=d*(li?.159:.256)
  paws.stroke([[.212*d,0,-.066,.092],[.307*d,-.043,.104,.108],[.269*d,-.057,.264,.102],[x,-.038,.414,.076]],fade(base,li?0xffeedc:base),0,[0,1,0],13,4)
  paws.oval(x,-.034,.436,.087,.071,.096,k?0x674c77:li?cream:0x2a63bf)
  for(let i=-1;i<=1;i++)paws.oval(x+i*.039,-.024,.508-abs(i)*.011,.028,.034,.061,k?0x61446b:li?0x8f4037:0x1657af)
  if(otter)for(let j=0;j<3;j++)head.stroke([[d*.148,-.132,.478,.004],[d*.35,-.139+j*.037,.443,.004],[d*.543,-.22+j*.082,.374,.001]],0x916856,2)
 }
 body.put(spine,B.paint,B.fine);head.put(neck,B.paint,B.fine);paws.put(hands,B.paint,B.fine)
 const stone=li?gem(hands,B,.147):null
 if(stone){stone.position.set(0,.141,.522);stone.rotation.set(.136,.568,-.097)}
 function animate({time:t,phase:p=0,run:v=0,joy:j=0,notice:n=0,turn=0,look=0,wind=1,calm=false,offer=0,rest=0,back=0,strideLength=0}){
   const jump=sin(PI*sat((p-.127)/.658))*v,rate=calm?.23:1,hop=(k?.432:otter?.184:.246)*jump*rate
   const up=k?j*(.267+.045*rate*cos(t*4)):0
   const land=v*smooth(.73,.804,p)*smooth(.97,.804,p)
   const lift=hop-.048*land+up*.35+.014*sin(t*4.7)+.048*j-.038*v*cos(tau*p)-rest*.126
   spine.position.y=y+lift;spine.rotation.set(.052+v*(k?.31:.174)-jump*.224+.062*n-.104*j+rest*.27,turn*.085,-.076*turn)
   neck.rotation.set(.083+n*.226-.236*j-.187*v+.047*sin(t*2.71)-.085*offer+rest*.35,.56*look+.037*sin(t*2.13),.046*sin(2.02*t)+.067*j+rest*.227)
   hands.rotation.x=(li?.587-.518*offer-.112*j:k?1.07-.8*j:1.221-1.15*j)+.118*v*sin(tau*p)+.037*sin(3*t)
   // One anchor for the crystal and both palms. Reach forward before
   // lifting, then rock the shoulders back so the muzzle stays visible.
   if(li){
    hands.position.z=.277+.236*offer
    hands.position.y=.086+.007*offer
    neck.rotation.x-=.102*offer
   }
   hands.rotation.z=turn*.083+.133*jump*sin(tau*p-.42)+.061*land
   hands.rotation.x+=.219*land-.121*jump
   if(stone){
    stone.visible=v<.48||offer>.3
    stone.rotation.y=.568+.133*offer+.044*rate*sin(2.9*t)
    stone.rotation.z=-.097+.047*rate*sin(2.41*t)
   }
   tail(t,p,v,turn,j,wind,back)
   eyes(t,j,rest,v,p,turn,rate,n)
   for(let i=0;i<ears.length;i++){
    const d=i*2-1,r=ears[i],e=r.s||r
    e.rotation.z=d*(.058*sin(t*3.02+i)+.245*n-.156*v+.153*jump+.094*wind*cos(4.2*t+i)-rest*.57)
    e.rotation.x=-v*.37+.17*v*sin(tau*p-.87-.27*i)-.063*sin(t*2.9+i*.55)-.128*rate*max(0,cos(2.26*t+i*2))**18
    if(r.s)r.bend(.31*sin(tau*p-1.3)*v+.11*sin(t*3))
   }
   for(const {d,leg,foot,flex} of feet){
    const contact=stance(strideLength,.225,.307),q=(p+.163+(otter?.061:.008)*d+1)%1
    const swing=sat((q-contact)/(1-contact)),z=v*plant(q,contact,.225,strideLength)
    const rise=.082*sin(PI*swing)*v+hop*.89+up
    foot.position.set(d*(k?.286:.305),.102+rise,(k?-.052:-.017)+z+.181*up)
    foot.rotation.x=v*sin(PI*swing)*(.21+.47*cos(PI*swing))-up*.9
    flex(.073+.692*jump+.19*rest+.285*up)
    leg.position.y=(k?.489:.29)+lift*.72+up*.59
    leg.rotation.x=-z*(k?1.66:2.99)-up*.8
    leg.scale.y=max(.63,1+(lift*.72-hop*.89-.041*sin(PI*swing)*v)/(k?.44:.265))
   }
   shadow.material.uniforms.alpha.value=.48-hop*.5
 }
 animate({time:0})
 return {root,animate,neck,stone}
}
