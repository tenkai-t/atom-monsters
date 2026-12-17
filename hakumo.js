import {Skin,T,PI,tau,V,joint,spline,mix,tint,sat,smooth,abs,sin,cos,min,max,contact} from './sculpt.js?v=431'
import {face} from './portraits.js?v=431'
const pearl=0xfff4e5,ivory=0xfff8ed,shade=0xe7cabe,tuft=0xfffaf0
export function lids(t,shift=0){
 const p=(t+shift)%4.9
 return max(1-abs(p-1.65)/.107,1-abs(p-4.42)/.095,1-abs(p-4.73)/.088,0)
}
// One continuous ear surface. The pinna turns outwards at the top,
// pink cartilage folds back under a downy patch with a mint tip.
export function longEar(root,side,B){
 const s=joint(root,.225*side,.275,-.012),e=new Skin()
 const spine=[[0,0,0,.079,.065],[.068,.19,-.023,.112,.085],[.222,.341,-.048,.146,.089],[.424,.407,-.04,.172,.109],[.602,.337,.004,.185,.132],[.693,.166,.05,.196,.145],[.676,-.014,.076,.177,.13],[.605,-.136,.096,.117,.079],[.55,-.25,.114,.001,.001]]
 let r,tx,ty
 e.grid(40,64,(u,v,i,j)=>{
  let t=v*8
  if(!i){
   r=spline(spine,t)
   let a=spline(spine,max(0,t-.01)),b=spline(spine,min(8,t+.01)),d=Math.hypot(b[0]-a[0],b[1]-a[1])
   tx=(b[0]-a[0])/d;ty=(b[1]-a[1])/d
  }
  const q=sin(u*tau),z=cos(u*tau),w=r[3]*q,inside=v<.445&&v>.045&&z>.58+.13*sin(v*17)-.2*q
  let f=v+.058*cos(u*tau*6)+.025*sin(u*tau*3)
  const c=inside?tint(0xc96b67,0xffb9a8,.6*z+.12):f<.579?ivory:tint(0x91ecc9,0x3db5a4,sat((v-.51)*1.63))
  e.point(side*(r[0]+ty*w),r[1]-tx*w,r[2]+r[4]*z-(inside?.024:0),c)
 },true,side<0)
 // Sculpted overlapping tips keep the saw-tooth outline intact in silhouette.
 for(let j=0;j<4;j++){
  const x=.55+j*.079, y=.11+.038*Math.sin(2*j), z=.09+.047*Math.sin(j)
  e.stroke([[side*x,y+.094,z,.076,.052],[side*x,y-.042,z+.021,.096,.07],[side*(x-.041),y-.195,z+.041,.058,.049],[side*(x-.056-j*.006),y-.34+j*.021,z+.074,.001,.001]],(v)=>tint(0x93e9c5,0x47b69f,v),0,[0,0,1],10,4)
 }
 const mesh=e.put(s,B.paint,B.fine),geo=mesh.geometry,pt=geo.attributes.position,base=pt.array.slice()
 const skin=new Float32Array(pt.count)
 for(let i=0;i<pt.count;i++)skin[i]=smooth(.35,.66,abs(pt.getX(i)))*(.38+.62*smooth(.36,-.15,pt.getY(i)))
 // Two-bone tip deformation. Rest coordinates stay immutable across loops.
 function bend(a){
  const c=cos(a),sn=sin(a)
  for(let i=0;i<pt.count;i++){
    const w=skin[i]; if(w===0)continue
    const y=base[i*3+1]-.34,z=base[i*3+2]
    pt.setY(i,.34+mix(y,c*y-sn*z,w));pt.setZ(i,mix(z,c*z+sn*y,w))
  }
  pt.needsUpdate=true
 }
 return {s,bend}
}
export function hakumo(B){
 const root=joint(),spine=joint(root,0,.485,0),neck=joint(spine,0,.439,.266),tail=joint(spine,0,.072,-.451)
 const feet=[],ears=[],shadow=contact(root,0,.015,0,.83,.85,.43)
 const eyes=face(neck,B,[
 [-.377,.005,.006,.142],[-.345,.228,.205,.112],[-.28,.383,.335,.083],[-.149,.496,.412,.041],[.027,.489,.449,.005],[.198,.424,.398,-.015],[.323,.294,.31,-.035],[.39,.129,.162,-.029],[.411,.001,.001,-.033]
 ],'H',.389,-.421,ivory)
 const fur=new Skin(),body=new Skin(),fluff=new Skin()
 body.oval(0,-.025,-.064,.37,.335,.51,pearl,0,22,16,0,.12)
 body.oval(0,.051,.191,.366,.31,.33,pearl)
 for(let j=0;j<11;j++){
   let a=j/11*tau,d=sin(a),z=cos(a),y=.13-.115*z,q=j%2?.03:0
   body.stroke([[.19*d,y+.18,.156+.213*z,.072],[.31*d,y+.017,.156+.257*z,.149],[.342*d,y-.072,.156+.286*z,.117],[.341*d+.045,y-.216+q,.168+.31*z,.001]],(v)=>tint(tuft,0xf9ddcc,v*.52),0,[d,0,z],10,3)
 }
 body.put(spine,B.paint,B.fine)
 fluff.oval(0,.05,-.087,.202,.186,.208,tuft,0,18,13)
 for(let i=0;i<7;i++){
  const a=tau*i/7,q=sin(a),h=cos(a)
  fluff.stroke([[q*.074,h*.074+.05,-.075,.097],[q*.124,h*.125+.05,-.17,.1],[q*.11+.077,h*.171+.148,-.257,.001]],pearl,0,[q,h,-.15],9,3)
 }
 fluff.put(tail,B.paint,B.fine)
 for(let d of [-1,1]){
   for(let j=0;j<3;j++){
    let y=.125-j*.147,z=.016+j*.04
    fur.stroke([[d*.31,y,z,.095,.19],[d*.438,y-.051,z+.02,.125,.15],[d*(.53-.014*j),y-.04,z+.014,.08,.117],[d*(.656-.033*j),y+.054-j*.065,z-.025,.0001,.001]],j===1?tuft:pearl,0,[0,0,1],12,4)
   }
   ears.push(longEar(neck,d,B))
   for(let rear of [false,true]){
    const leg=joint(root,d*(rear?.24:.178),.361,rear?-.256:.269), paw=joint(root,d*(rear?.274:.18),.11,rear?-.23:.335)
    const pad=new Skin(),limb=new Skin()
    if(rear){
     limb.oval(0,.034,-.048,.173,.245,.219,pearl,0,17,13,0,.34)
     limb.stroke([[0,.087,-.11,.118],[0,-.085,-.111,.136],[0,-.221,-.033,.09]],pearl)
    }else limb.stroke([[0,.094,-.007,.138],[0,-.082,-.009,.117],[0,-.212,.041,.104]],ivory)
    limb.put(leg,B.paint,B.fine)
    pad.oval(0,.008,0,rear?.146:.122,.111,rear?.205:.144,ivory)
    for(let a=-1;a<=1;a++)pad.oval(.063*a,-.017,(rear?.141:.085)-abs(a)*.014,rear?.065:.054,.078,.069,pearl,0,10,7)
    pad.oval(0,-.091,.019,.078,.014,.087,0xedb2aa)
    pad.put(paw,B.paint,B.fine)
    feet.push({d,rear,leg,paw})
   }
 }
 // A rolled forelock and fine outer flyaway, visible from the rear as well.
 fur.stroke([[-.05,.319,.1,.094,.131],[-.045,.452,.09,.064,.068],[.067,.589,.108,.093,.08],[.095,.722,.119,.081,.059],[.018,.793,.14,.047,.036],[-.064,.754,.16,.026,.025],[-.102,.669,.18,.001,.001]],tuft,0,[0,0,1],14,5)
 fur.stroke([[-.012,.339,.123,.079],[-.058,.421,.104,.037],[-.111,.461,.082,.001]],pearl)
 for(let d of [-1,1])for(let j=0;j<4;j++){
   let a=d*(.155+j*.32),x=sin(a),z=-cos(a)
   fur.stroke([[x*.263,.154,z*.24,.14,.125],[x*.365,.052,z*.35,.147,.1],[x*.426,-.072,z*.399,.117,.089],[x*.53,-.102,z*.471,.001,.001]],ivory,0,[x,.13,z],9,3)
 }
 fur.put(neck,B.paint,B.fine)
 // All travel comes from the game. The gait runs on actual travel distance.
 function animate({time:t,phase:p=0,run=0,turn=0,look=0,notice=0,joy=0,calm=false,tilt=0,rest=0,wind=1}){
   const bounce=calm?.28:1,air=sin(PI*sat((p-.14)/.62)),lift=.315*air*run*bounce
   const breath=.012*sin(t*3.9)
   const crouch=smooth(.03,.1,p)*(1-smooth(.105,.28,p))+.72*smooth(.685,.81,p)*(1-smooth(.81,1,p))
   const y=lift+breath-.068*crouch*run
   spine.position.y=.485+y-.136*rest
   spine.rotation.set(-.11*run*sin(tau*p)-.086*air*run+.016*sin(3.9*t)+tilt,0,-turn*.1)
   neck.position.y=.439+breath*.65-.061*notice+.036*joy-.128*rest
   neck.rotation.set(.075+notice*.255-joy*.22-.135*run*sin(tau*(p-.09))+.018*sin(t*2.8),look*.64+turn*.16,.035*sin(t*1.6)+.125*joy)
   tail.rotation.x=-.12+.124*sin(t*3.6)+run*.38*sin(tau*(p-.12))
   tail.rotation.z=.18*sin(t*2.3)-turn*.24
   eyes(max(rest,lids(t)),joy>.46)
   for(let i=0;i<2;i++){
    const d=i*2-1,{s,bend}=ears[i]
    const perk=(i===0?.54:.14)*max(notice,.87*smooth(.64,.97,cos(1.44*t)))
    const lag=sin(tau*(p-.21-i*.016))*run*bounce
    s.rotation.z=d*(.026*wind*sin(t*3+i)-.076+perk+.309*lag-.14*run-.565*rest)
    s.rotation.y=d*(.1+.24*run+.062*sin(t*2.2+i))
    s.rotation.x=-.12-.29*run+.15*lag
    bend(-.34*run+.43*lag+.096*wind*sin(t*3.2+i))
   }
   for(const {paw,leg,d,rear} of feet){
    const q=(p+(rear?.105:.307)+.01*d+1)%1
    const stride=.24,sweep=sat((q-stride)/(1-stride))
    const z=run*(q<stride?.19-.38*q/stride:-.19+.38*smooth(0,1,sweep))
    const rise=run*sin(PI*sweep)
    paw.position.set((rear?.274:.18)*d,.109+.14*rise+lift*.84,(rear?-.23:.335)+z)
    paw.rotation.x=rise*(rear?.67:.28)-z*.85*rise
    leg.position.y=.361+y-.109*rest
    const dz=paw.position.z-leg.position.z-(rear?.026:.066),dy=leg.position.y-paw.position.y
    leg.rotation.x=-atan(dz,dy)
    leg.scale.y=max(.67,Math.hypot(dy,dz)/.26)
   }
   shadow.material.uniforms.alpha.value=.48-.58*lift
   shadow.scale.setScalar(1+.32*lift)
 }
 const atan=(a,b)=>Math.atan2(a,max(.1,b))
 animate({time:0})
 return {root,animate,neck}
}
