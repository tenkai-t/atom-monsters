// Anatomy of the long-bodied dragons and the sixteen guardian forms.
// Accessories use the same joints and palette as their host. No image planes.
import {Skin,joint,spline,tint,smooth,PI,tau,cos,sin,min,max,abs} from './sculpt.js?v=530'
import {plume,jewel,white,cream,amber,two,fade} from './plumage.js?v=530'

const gold=0xffc44d,brass=0x995327,ruby=0xe83a40,ice=0xb7edf8,blue=0x368ae8,inky=0x342d59
function sculpt(B,j,draw,edge=true){
 const s=new Skin()
 draw(s)
 if(s.count)s.put(j,B.paint,edge?B.fine:null)
}
function barb(s,x,y,z,dx,dy,dz,w,a,b,kind=0,curl=.06){
 plume(s,[[x,y,z,w*.4,w*.33],[x+.29*dx,y+.34*dy+curl,z+.21*dz,w,.53*w],
  [x+.68*dx,y+.72*dy+curl,z+.57*dz,w*.74,w*.41],[x+dx,y+dy,z+dz,.001,.001]],a,b,[0,0,1],kind)
}
function shard(s,x,y,z,h,dx,dz,r,c){
 const steps=[0,.26,.74,1],rad=[.24,1,.78,.002]
 s.grid(6,3,(u,v,i,j)=>{
  const a=u*tau,t=steps[j]
  s.point(x+dx*t+r*rad[j]*sin(a),y+h*t,z+dz*t+r*rad[j]*cos(a),tint(c,white,.12+.34*t+.17*cos(3*a)),11)
 },true)
}
function circlet(s,color,h=.29){
 for(let j=-2;j<=2;j++){
  const x=.138*j,y=h-abs(j)*.025,z=.363-.036*j*j
  const tall=.34-.076*abs(j)
  shard(s,x,y,z,tall,.043*j,-.11,.071,color)
  s.stroke([[x-.086,y-.019,z-.026,.007],[x,y+.038,z+.023,.033],[x+.091,y-.017,z-.024,.005]],gold,1)
 }
 jewel(s,0,h+.022,.383,.071,color)
}
// The snout and lower jaw turn with the head. The hinge is below the eye,
// with a dark palate and two rows of short tapered teeth.
function dragonJaw(B,neck,sun){
 const jaw=joint(neck,0,-.174,.347)
 sculpt(B,neck,s=>{
  s.stroke([[0,-.077,.269,.205,.123],[0,-.066,.451,.167,.091],[0,-.054,.623,.116,.082],[0,-.041,.722,.142,.095],[0,-.033,.786,.068,.043],[0,-.037,.797,.001,.001]],fade(cream,white),0,[0,1,0],18,4)
  s.oval(0,-.151,.549,.134,.037,.194,0x762d3a)
  for(const d of two){
   s.oval(.066*d,-.004,.78,.032,.017,.014,brass,0,10,7,d*.27)
   for(let j=0;j<3;j++){
    const x=d*(.146-.021*j),z=.483+.108*j
    s.stroke([[x,-.106,z,.036],[x,-.164,z,.028],[x,-.19-.026*j,z-.021,.001]],white)
   }
   s.stroke([[.105*d,-.105,.676,.016],[.3*d,-.206,.626,.014],[.503*d,-.365,.247,.011],[.703*d,-.386,-.219,.007],[.866*d,-.205,-.489,.001]],fade(white,cream))
   for(let j=0;j<5;j++){
    const y=-.01-j*.052
    plume(s,[[d*.187,y,.356,.041],[d*.38,y-.033,.248,.094],[d*.515,y-.049,.007,.085],[d*.61,y+.061,-.24,.032],[d*.657,y+.131,-.493,.001]],cream,j%2?white:sun?amber:gold,[d,0,.3])
   }
   plume(s,[[d*.211,.207,.13,.072],[d*.292,.422,-.17,.089],[d*.376,.574,-.473,.06],[d*.433,.57,-.827,.036],[d*.511,.743,-1.117,.001]],sun?amber:brass,cream,[d,0,1],1)
  }
 })
 sculpt(B,jaw,s=>{
  s.stroke([[0,-.039,-.033,.161,.098],[0,-.061,.149,.145,.058],[0,-.062,.303,.115,.057],[0,-.033,.39,.062,.047],[0,-.026,.413,.001,.001]],cream,0,[0,1,0],16,4)
  s.oval(0,.018,.16,.119,.042,.181,0x8c293a)
  s.oval(0,.042,.243,.089,.026,.105,0xf7706d)
  for(const d of two)s.stroke([[d*.095,-.039,.316,.029],[d*.091,.009,.314,.021],[d*.084,.051,.299,.001]],white)
 })
 return (phase,j,r,plate)=>{jaw.rotation.x=(1-r)*((plate?.463:.197)+.11*sin(phase)+.311*j)}
}
// The two turns cross at different depths. A single continuous skin replaces
// stacked cylinders. The underside and the dorsal scales follow its tangent.
export function dragonSpine(B,body,neck,id,guard){
 const sun=id==='H2SO4',horse=id==='H2CO3'
 const jaw=horse?null:dragonJaw(B,neck,sun)
 const base=sun?0xf9bc37:horse?0x322847:0xaa531e
 const path=sun?[
  [0,.51,.181,.099],[-.18,.35,.149,.131],[-.256,.098,.124,.151],[-.122,-.111,.192,.192],
  [.148,-.33,.279,.192],[.256,-.621,.296,.178],[.054,-.865,.259,.164],[-.33,-.917,.131,.151],
  [-.621,-.77,-.053,.132],[-.583,-.53,-.24,.114],[-.301,-.391,-.344,.113],[.144,-.364,-.271,.107],
  [.511,-.481,-.064,.096],[.694,-.783,.061,.064],[.62,-.965,.129,.007]
 ]:horse?[
  [0,.394,.21,.13],[-.061,.156,.118,.17],[-.06,-.091,.094,.24],[.049,-.37,.041,.255],
  [.091,-.609,.01,.173],[-.04,-.855,.082,.128],[-.317,-.887,.12,.11],[-.489,-.721,.099,.093],
  [-.362,-.533,.076,.072],[-.206,-.602,.071,.043],[-.257,-.701,.088,.001]
 ]:[
  [0,.41,.185,.141],[-.119,.193,.087,.184],[-.078,-.144,-.03,.229],[.219,-.301,-.052,.246],
  [.546,-.225,-.139,.208],[.835,-.327,-.261,.176],[1.017,-.583,-.291,.148],[1.31,-.614,-.25,.132],
  [1.479,-.308,-.16,.118],[1.424,.004,-.023,.105],[1.228,.249,.081,.08],[.989,.292,.103,.004]
 ]
 const s=new Skin(),last=path.length-1
 s.stroke(path,(t,u)=>{
  const stripe=cos(tau*u-.39*sin(7*t))
  const belly=smooth(.668,.922,stripe)
  return tint(tint(base,gold,horse?.07:.17+.11*cos(t*54)),horse?0xffd6af:cream,belly*.93)
 },0,[0,0,1],24,5)
 // A narrow warm boundary runs along each side of the ventral plates.
 for(const d of two){
  const ribbon=[]
  for(let i=0;i<=last*3;i++){
   const t=i/3,[x,y,z,r]=spline(path,t)
   const a=spline(path,max(0,t-.05)),b=spline(path,min(last,t+.05))
   const dx=b[0]-a[0],dy=b[1]-a[1],len=Math.hypot(dx,dy)||1
   ribbon.push([x+d*r*.827*dy/len,y-d*r*.827*dx/len,z+r*.567,.013*(1-.91*t/last)])
   if(i%2===0&&i>0&&i<last*3-2&&!horse){
    const h=r*(guard?1.21:.79)
    barb(s,x+d*dy*r*.79/len,y-d*dx*r*.79/len,z-.015,(dx+d*dy)*h/len,(dy-d*dx)*h/len,-.052,r*.371,sun?amber:brass,sun?white:gold,0,.013)
   }
  }
  s.stroke(ribbon,gold,1,[0,0,1],6,1)
 }
 const [x,y,z]=path[last]
 if(!horse)for(let i=-3;i<=3;i++){
  const a=i*.197,dx=sun?sin(a)*.364-.131:-.386*cos(a)
  barb(s,x,y+.052,z,dx,sun?-.341*cos(a):.684*sin(a)+.186,i*.043,sun?.077:.129,sun?gold:i>0?cream:ruby,i%2?cream:sun?amber:0xfe987f,0,.035)
 }
 if(horse){
  jewel(s,-.058,-.076,.337,.141,inky)
  for(let k=0;k<2;k++)for(let j=0;j<6;j++){
   const a=.967-j*.331-k*.42
   barb(s,.051,-.065-k*.304,-.121,(k?.56:.746)*cos(a),.586*sin(a),-.228-j*.033,.132,0xfa785c,0xbb2551)
  }
 }
 if(!sun&&!horse)for(let i of [3,4,5,6,7,8]){
  const [x,y,z,r]=path[i],d=i>6?1:i===6?.86:0
  s.oval(x,y+r*.712,z,r*1.012,r*.554,r*.883,0x493349,1,14,9,-d)
  s.hoop(x,y+r*.527,z+r*.556,r*.846,r*.536,r*.097,gold,1,20,6)
 }
 if(!sun&&!horse)for(let k=0;k<2;k++)for(const d of two){
  const [x,y,z]=path[2+3*k],dx=k?.264:-.234
  s.stroke([[x,y,z,.113],[x+dx,y-.093,z+.25*d,.098],[x+dx*.7,y-.328,z+.31*d,.059],[x+dx*1.4,y-.327,z+.381*d,.082]],fade(brass,gold))
  for(let j=-1;j<=1;j++)barb(s,x+dx*1.39,y-.347,z+.389*d,dx*.31+j*.061,-.135,.065,.037,gold,white,1,.008)
 }
 // Bend with a travelling wave; the tangent derivative rotates the normals.
 const geo=s.put(body,B.paint,B.fine,true).geometry
 const pos=geo.attributes.position,norm=geo.attributes.normal,P=pos.array.slice(),N=norm.array.slice()
 const weights=new Float32Array(pos.count)
 for(let i=0;i<weights.length;i++)weights[i]=smooth(.31,-.865,P[3*i+1])
 sculpt(B,neck,h=>{
  for(const d of two){
   for(let i=0;i<5;i++){
    const a=.062*i
    barb(h,.238*d,.172-a,.047,d*(.296-a*.35),.24-a*1.31,-.793+.051*i,.102,horse?ruby:gold,i%2?cream:horse?roseTint:brass)
   }
   h.stroke([[.165*d,.19,.046,.071],[.239*d,.371,-.149,.06],[.263*d,.403,-.44,.037],[.314*d,.561,-.692,.002]],fade(gold,white),1)
  }
  if(guard)circlet(h,horse?0x9241bc:0xf76b2f)
 })
 return (phase,v,turn,calm,j,r,plate)=>{
  jaw?.(phase,j,r,plate)
  const gain=calm?.023:.093+.073*v
  for(let i=0,k=0;i<weights.length;i++,k+=3){
   const w=weights[i],a=phase+w*3.71
   const dx=gain*sin(a),dz=gain*cos(a)+.16*turn
   pos.array[k]=P[k]+dx*w
   pos.array[k+2]=P[k+2]+dz*w
   const u=min(1,max(0,(.31-P[k+1])/1.175)),slope=-6*u*(1-u)/1.175
   norm.array[k+1]=N[k+1]-slope*((dx+w*3.71*gain*cos(a))*N[k]+(dz-w*3.71*dx)*N[k+2])
  }
  pos.needsUpdate=norm.needsUpdate=true
 }
}
const roseTint=0xffcaca

// Curved, tapered lamellae, with the metal binding following the edge.
export function pauldrons(s,d,rust,guard){
 const scale=guard?1.13:1
 for(let j=0;j<3;j++){
  const metal=rust?[0x83313a,0xb33227,0xc65629][j]:[0x313553,0x46577e,0x7688a8][j]
  const point=(u,v)=>{
   const a=(u-.5)*PI*1.08
   const w=(.264+.117*sin(PI*v))*(1-.83*v**4)
   return [d*(.419+.073*j+scale*(.293*v+.131*cos(a))),.462-.128*j-.376*v-.163*abs(sin(a)),.255+.442*sin(a)*(w/.35)+.097*v]
  }
  s.grid(15,7,(u,v)=>s.point(...point(u,v),tint(metal,cream,.086+.14*(1-v)+.047*cos(18*u)),1),false,d>0)
  for(const side of [0,1])s.line(Array.from({length:8},(_,i)=>point(side,i/7)),.019,gold,1)
  s.line(Array.from({length:15},(_,i)=>point(i/14,1)),.023,gold,1)
  if(j===0){
   shard(s,d*.546,.283,.127,.445,d*.198,-.13,.17,rust?ruby:inky)
   jewel(s,d*.619,.242,.627,.113,rust?ruby:ice)
  }
 }
}

export function regalia(B,id,g,d){
 sculpt(B,g,s=>{
  if(id==='F2'){
   circlet(s,amber)
   for(let i=0;i<4;i++)barb(s,.21*d,.238-.107*i,.072,d*(.56-.059*i),.492-.192*i,-.246,.146,cream,i%2?amber:white)
  }
  if(id==='Fe2O3'||id==='ZnCl2'){
   const rust=id==='Fe2O3'
   for(const side of two){
    for(let i=0;i<6;i++){
     const a=i*.321,x=.305*cos(a),y=.103-.277*sin(a)
     barb(s,side*x,y,.116,side*(.391-.036*i),.305-.162*i,-.115,.141,rust?0xc45b2e:inky,rust?cream:ice)
    }
    barb(s,.106*side,.195,.31,side*.473,.331,-.551,.136,gold,rust?ruby:ice,1)
   }
   if(rust)for(let j=-2;j<=2;j++)barb(s,j*.074,-.169,.223,j*.125,-.49+.074*abs(j),.194,.127,cream,white)
   else shard(s,0,.109,.366,.44,0,-.446,.118,ice)
  }
  if(id==='Al'||id==='Al2O3'||id==='CH4'||id==='H2O2')circlet(s,({Al:0xc27eef,Al2O3:blue,CH4:amber,H2O2:ice})[id])
  if(id==='Al2O3')for(const side of two)for(let i=0;i<4;i++)barb(s,side*.134,.23-i*.107,.017,side*.386,.43-i*.167,-.574,.144,white,i%2?gold:ice)
  if(id==='H2O2')for(let i=-4;i<=4;i++){
   const a=i*.13
   barb(s,.23*sin(a),.238,.078,.621*sin(a),.667*cos(a)-.136,-.717,.129,i%2?ruby:0xff9762,white)
  }
 })
}
function skyRings(s,x,y,z,r,c){
 for(const k of [1,.92]){
  s.hoop(x,y,z,r*k,r*k,.014,k===1?gold:c,1,48,5)
 }
 for(let i=0;i<12;i++){
  const a=i*PI/6
  jewel(s,x+r*sin(a),y+r*cos(a),z,.046,i%3?gold:c)
 }
}
function billow(s,x,y,z,r,c){
 for(let j=0;j<5;j++){
  const a=j*2.4
  s.oval(x+.46*r*cos(a),y+.39*r*sin(a),z-.05*j,r*.76,r*.64,r*.719,fade(c,cream),0,12,9)
 }
 const curl=Array.from({length:21},(_,i)=>{
  const a=i*.413,w=r*(.69-i*.029)
  return [x+w*cos(a),y+w*sin(a),z+r*.583,r*(.164-.006*i)]
 })
 s.stroke(curl,fade(gold,white),1,[0,0,1],7,2)
}
function wave(s,d,x,y,z,r,c){
 const p=Array.from({length:22},(_,i)=>{
  const t=i/21,a=PI*1.78*t,w=r*(1-.844*t)
  return [x+d*w*sin(a),y-w*cos(a),z+.07*t,r*(.219-.17*t)]
 })
 s.stroke(p,fade(c,white),11,[0,0,1],12,3)
 for(let i=0;i<7;i++){
  const a=i*.619
  s.oval(x+d*r*sin(a),y-r*cos(a),z,.052,.059,.052,i%2?white:ice,12)
 }
}

// All ornaments follow the character. Static groups are merged per anchor,
// and the small floating accents use one extra joint, not per-spark meshes.
export function awaken(B,id,actor){
 const {root,body,neck}=actor
 const air=joint(root)
 air.name='guardian-'+id
 if(neck)sculpt(B,neck,s=>{
  if(id==='Na'||id==='K'||id==='NO2'||id==='O3'||id==='PH3')circlet(s,id==='K'?0xbd71f4:id==='O3'?blue:ruby)
  if(id==='NO2'||id==='O3')for(const d of two){
   for(let j=0;j<5;j++){
    const x=.149+j*.042
    barb(s,d*x,.142-j*.068,.163,d*(.61-j*.072),.518-.198*j,-.366,.152,id==='NO2'?brass:0x5740b7,j%2?amber:cream)
   }
  }
  if(id==='Na')for(const d of two)for(let i=0;i<8;i++){
   const y=.568-.151*i,phase=i*1.117+d*.277,reach=1.86+.302*cos(phase)-.045*i
   const locks=Array.from({length:11},(_,j)=>{
    const u=j*.1,h=sin(PI*u),wave=sin(8.1*u+phase)
    const width=(.061*(1-u)+.106*h)*(1-.38*u)
    return [d*(.348+.459*sin(2.12*u)+.09*h*wave),y*(.692+.571*u)+.153*h+.155*wave*sin(u*2.25)-.1*u,.103-u*reach,width+.001,.73*width+.001]
   })
   plume(s,locks,i%2?0xcb6821:0xffa627,i%3?0xffda78:cream,[d,0,0])
   for(const side of two){
    const line=locks.map(([x,y,z,w],j)=>[x+d*w*.578,y+w*side*.62+.038*sin(phase+j*.985),z-.086*j/10,.177*w+.001])
    s.stroke(line,fade(i%2?amber:0xffda67,cream),1,[d,0,0],6,2)
   }
  }
 })
 if(body)sculpt(B,body,s=>{
  if(id==='PH3'){
   for(let i=-1;i<=1;i++){
    const x=i*.68,y=-.82+.029*abs(i)
    s.stroke([[i*.111,-.116,.126,.061],[x*.61,y*.505,.093,.194],[x*.831,y*.756,.098,.167],[x,y+.037,.109,.021]],fade(ruby,0xffdf5b),2)
    for(let j=-1;j<=1;j++)barb(s,x*.664,y*.452,.16,.172*j+x*.275,-.379,.079,.119,0xff7b26,0xffef80,2)
    for(let j=0;j<3;j++){
     const a=.173+.026*j
     s.oval(x,y-.087*j,.136,a,.09,a,fade(0xbd6b22,amber),1,12,6)
    }
    s.hoop(x,y-.15,.307,.13,.155,.019,brass,1,14,5)
    s.oval(x,y-.146,.308,.105,.128,.026,0xffefad,2)
   }
  }
  if(id==='O3'||id==='NO2'){
   const fire=id==='NO2'
   for(const d of two)for(let i=0;i<5;i++)barb(s,d*.078,-.043,.323,d*(.382-.068*i),-.313-.071*i,.102,.119,i%2?cream:gold,fire?0xa8522a:0xa698fa)
   jewel(s,0,-.166,.477,.144,fire?amber:blue)
  }
  if(id==='Al2O3')for(const d of two){
   for(let i=0;i<7;i++){
    const a=.478*i
    barb(s,.324*d*cos(a),.211*sin(a),.533,d*.207,-.452-.086*cos(a),.179,.117,cream,i%2?white:gold)
   }
  }
  if(id==='CH4'){
   for(const d of two){
    s.hoop(.171*d,.037,.814,.175,.131,.041,gold,1)
    barb(s,d*.035,.061,.828,d*.177,-.361,.112,.086,amber,cream,1)
   }
   jewel(s,0,.042,.843,.089,0xe77c33)
  }
  if(id==='H2O2'){
   for(const d of two)for(let j=0;j<5;j++){
    const x=.056+.034*j
    plume(s,[[d*.09,.094,-.236,.063],[d*x,.239,-.714,.163],[d*x*1.66,.517,-1.314,.127],[d*x*1.72,.696,-1.167,.112],[d*x*1.65,.744,-.967,.056],[d*x*1.62,.629,-.796,.003]],j%2?blue:ice,white,[d,0,1],11)
   }
  }
  if(id==='F2'){
   for(const d of two)for(let i=0;i<4;i++){
    const x=d*(.373+.173*i),y=1.452-.233*i,back=-1.39+.183*i
    const fan=[[0,.02,-.356,.086],[x*.62,.116,back*.817,.159],[x*1.18,.371*y,back-.111,.191],
     [x*1.41,.741*y,back,.166],[x*1.27,y,back+.244,.112],[x*.857,y+.079,back+.343,.054],[x*.426,y-.063,back+.341,.001]]
    plume(s,fan,i%2?0xd97133:0xffbd45,i%2?0xffdd88:white,[d,0,1])
    for(const side of two){
     const wisp=fan.map(([x,y,z,w],j)=>[x+d*w*.74,y+w*.63*side+.05*sin(j+i),z+.79*w,.26*w])
     plume(s,wisp,0xffdc83,white,[d,0,1])
    }
   }
  }
  if(id==='ZnCl2')for(const d of two){
   s.stroke([[.38*d,.061,.323,.18],[.696*d,-.041,.533,.217],[.681*d,-.157,.82,.204],[.562*d,-.217,1.031,.154]],fade(inky,brass),1)
   for(let i=-1;i<=1;i++){
    const x=d*(.56+.126*i)
    s.stroke([[x,-.177,.902,.086],[x,-.15,1.086,.099],[x-d*.086,-.237,1.211,.068],[x-d*.201,-.388,1.202,.002]],fade(0x5fb850,0xddf97a),11)
   }
  }
 })
 sculpt(B,air,s=>{
  if(id==='H2SO4'||id==='Al2O3'){
   skyRings(s,0,1.421,-.802,.924,0xffe731)
   if(id==='Al2O3')for(let i=-1;i<=1;i++)shard(s,i*.16,1.956,-.791,.439-.089*abs(i),.151*i,0,.111,i?blue:ruby)
  }
  if(id==='H2O2'){
   // Water ribbon passes behind the ears, then cuts back below the feet.
   const stream=[]
   for(let i=0;i<=56;i++){
    const a=tau*i/56,x=.639*cos(a)+.148*sin(a),y=1.039+.952*cos(a),z=1.274*sin(2*a)-.184
    stream.push([x,y,z,.015+.023*sin(3*a)**2])
    if(i%2===0){
     const r=.031+.045*cos(11*a)**2
     s.oval(x,y,z,r,r,r,fade(blue,ice),11,12,8)
     s.oval(x-.6*r,y+.458*r,z+.531*r,r*.23,r*.23,r*.23,white,2)
    }
   }
   s.stroke(stream,fade(blue,ice),11,[1,0,0],9,2)
  }
  if(id==='H2CO3'){
   const y=1.028
   for(const d of two){
    wave(s,d,d*.636,y,-.238,.531,0xb087f3)
    for(let i=0;i<6;i++){
     const a=i*.347
     const r=.036+.054*sin(i*6.72)**2
     s.oval(1.091*d*cos(a),y+.994*sin(a),-.154+.146*cos(3*a),r,r,r,ice,12)
    }
   }
  }
  if(id==='Al'){
   for(const d of two)for(let i=0;i<7;i++){
    const x=.211+.151*i
    shard(s,d*x,.074,-.323+.148*cos(i*2),.156+.42*sin(i*4)**2,d*(.044+.156*sin(i)**2),-.121,.114,i%2?0x974bd4:ice)
   }
  }
  if(id==='Cl2'||id==='CH4'){
   for(const d of two){
    if(id==='CH4')billow(s,.711*d,.213,.156,.303,0xdeacda)
    for(let i=0;i<9;i++){
     const a=-.528+.297*i,x=d*(1.025*cos(a)),y=.834+.917*sin(a)
     const dx=.237*d*cos(a+1.12),dy=.282*sin(a+1.12)
     barb(s,x,y,-.218,dx,dy,-.072,.071,i%2?0x648748:0x428042,0xdaf77e,0,.016)
     s.line([[x,y,-.209],[x+dx*.5,y+dy*.5+.026,-.207],[x+dx,y+dy,-.279]],.009,0xd7ef6a,1)
     if(id==='Cl2'&&i<5)shard(s,x,.074,-.07,.237+.081*i,.191*d,-.062,.105,brass)
    }
   }
  }
  if(id==='K')for(const d of two)for(let i=0;i<9;i++){
   const x=.064+i*.091
   barb(s,d*x,.068,-.257,d*(.187+.117*sin(i)),.043+.314*x*x,-.066,.054,0x85519e,0xf2ceff)
  }
  if(id==='PH3')for(let i=-1;i<=1;i++){
   const x=i*.68
   for(let d of two){
    s.stroke([[x+.161*d,.053,.296,.038],[x+.137*d,.252,.296,.038],[x,.337,.296,.041]],fade(brass,gold),1)
    for(let j=0;j<4;j++)s.oval(x+.159*d,j*.057+.078,.304,.046,.037,.048,gold,1)
   }
  }
  if(id==='NO2')for(const d of two)billow(s,d*.761,.363,-.263,.331,0xa85038)
  if(id==='C2H5OH'){
   s.stroke([[-.977,.079,.16,.149],[-.444,.303,.236,.131],[.087,.596,.121,.128],[.916,.684,.229,.082],[1.38,.94,.137,.004]],fade(0x5c3721,brass))
   for(let i=0;i<8;i++)barb(s,-.745+.261*i,.243+i*.076,.148,.28*sin(2*i),.25*cos(3*i),.074,.091,0x42773a,0x9fc343)
  }
  if(['Fe2O3','ZnCl2','Na','O3','F2'].includes(id)){
   const blueFire=id==='O3'
   for(const d of two){
    const path=Array.from({length:34},(_,i)=>{
     const a=d*PI*i/23,w=1.29-.31*i/33
     return [w*sin(a),.123+.023*i+.121*cos(a),w*cos(a),.003+.019*sin(PI*i/33)]
    })
    s.stroke(path,fade(blueFire?0x8d78ff:gold,cream),2,[0,1,0],6,2)
   }
  }
 },false)
 const move=actor.animate
 actor.animate=o=>{
  move(o)
  const t=o.time||0,soft=o.calm?.12:1
  air.rotation.y=.051*sin(1.87*t)*soft
  air.position.y=.042*sin(t*2.41)*soft+.121*(o.joy||0)
  if(id==='K'){
   const leap=(1-(o.rest||0))*(1-(o.run||0))
   body.rotation.x+=.296*leap
   neck.rotation.x-=.234*leap
  }
  if(id==='Cl2'){
   actor.belt.rotation.z=PI
   actor.belt.position.y+=.326
   actor.pair.forEach((a,i)=>{
    const d=two[i]
    a.root.position.y+=.651+.078*soft*sin(3*t+i)
    a.root.rotation.z=-d*.31
    a.root.rotation.y-=.26*d
   })
  }
 }
 actor.animate({time:0})
}
