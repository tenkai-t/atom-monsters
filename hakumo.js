import {Skin,T,PI,tau,V,joint,spline,mix,tint,sat,smooth,abs,sin,cos,min,max,contact,density} from './sculpt.js?v=540'
import {face} from './portraits.js?v=540'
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
 // Concentrate the rings along the curved rim. Keep eight sections
 // of the original spline at every distance, including small wild pairs.
 const quality=density(),far=quality<.44
 e.grid(far?12:quality<.6?18:26,far?16:quality<.6?24:40,(u,v,i,j)=>{
  let t=v*8
  if(!i){
   r=spline(spine,t)
   let a=spline(spine,max(0,t-.01)),b=spline(spine,min(8,t+.01)),d=Math.hypot(b[0]-a[0],b[1]-a[1])
   tx=(b[0]-a[0])/d;ty=(b[1]-a[1])/d
  }
  const q=sin(u*tau),z=cos(u*tau),w=r[3]*q,inside=v<.308&&v>.045&&z>.69+.13*sin(v*17)-.2*q
  let f=v+.058*cos(u*tau*6)+.025*sin(u*tau*3)
  const c=inside?tint(0xc96b67,0xffb9a8,.6*z+.12):f<.525?ivory:tint(0xb9f7db,0x45b7a2,sat((v-.51)*1.63))
  e.point(side*(r[0]+ty*w),r[1]-tx*w,r[2]+r[4]*z-(inside?.024:0),c)
 },true,side<0)
 // Sculpted overlapping tips keep the saw-tooth outline intact in silhouette.
 for(let j=0;j<4;j++){
  const x=.55+j*.079, y=.121+.027*sin(2*j), z=.09+.047*sin(j)
  const drop=[.235,.36,.274,.184][j],flick=[-.089,-.057,.004,.038][j]
  e.stroke([[side*x,y+.102,z,.062,.049],[side*x,y-.051,z+.021,.083,.066],[side*(x+.52*flick),y-drop*.76,z+.047,.047,.049],[side*(x+flick),y-drop,z+.061,.001,.001]],v=>tint(0x9cf8dd,0x319f8e,v),0,[0,0,1],10,4)
 }
 if(!far){
  for(let j=0;j<8;j++){
   const x=.514+j*.043,y=.127+.032*cos(2*j),drop=.196+.126*sin(PI*j/8)+.038*cos(4*j)
   e.stroke([[side*x,y+.067,.137,.011],[side*x,y-.036,.168,.02],[side*(x-.015),y-.132,.183,.016],[side*(x+.04*sin(5*j)),y-drop,.162,.001]],v=>tint(0xc3f9df,0x51bba0,v),0,[0,0,1],6,3)
  }
  // Narrow tufts at the transition to mint, with ivory guard hairs.
  for(let j=0;j<3;j++){
   const x=.591+.113*j,y=.317-.044*j,z=.114-.014*abs(j-1)
   e.stroke([[side*(x-.063),y+.062,z-.047,.009],[side*x,y,z,.041,.023],[side*(x+.017),y-.081,z+.041,.029,.016],[side*(x-.03),y-.158+.012*j,z+.074,.001]],j===1?pearl:ivory,0,[0,0,1],8,3)
  }
 }
 if(!far)for(let i=0;i<3;i++){
  const x=.54+.082*i,y=.175+.03*sin(i*3)
  e.stroke([[side*x,y,.137,.002],[side*(x+.015),y-.09,.176,.015],[side*(x-.013),y-.167,.172,.01],[side*(x-.046),y-.226,.141,.0002]],v=>tint(0xc0ffe6,0x55b1a3,v),0,[0,0,1],7,2)
 }
 const mesh=e.put(s,B.paint,B.fine,true),geo=mesh.geometry,pt=geo.attributes.position,base=pt.array.slice()
 const normal=geo.attributes.normal,restNormal=normal.array.slice()
 const skin=new Float32Array(pt.count)
 for(let i=0;i<pt.count;i++)skin[i]=smooth(.35,.66,abs(pt.getX(i)))*(.38+.62*smooth(.36,-.15,pt.getY(i)))
 // Two-bone tip deformation. Rest coordinates stay immutable across loops.
 let lastBend=NaN
 function bend(a){
  if(abs(a-lastBend)<(far?.019:.002))return
  lastBend=a
  const c=cos(a),sn=sin(a)
  for(let i=0;i<pt.count;i++){
    const w=skin[i]; if(w===0)continue
    const y=base[i*3+1]-.34,z=base[i*3+2]
    pt.setY(i,.34+mix(y,c*y-sn*z,w));pt.setZ(i,mix(z,c*z+sn*y,w))
    const ny=restNormal[i*3+1],nz=restNormal[i*3+2]
    normal.setY(i,mix(ny,c*ny-sn*nz,w));normal.setZ(i,mix(nz,c*nz+sn*ny,w))
  }
  pt.needsUpdate=normal.needsUpdate=true
 }
 return {s,bend}
}
export function hakumo(B,mint=false){
 const root=joint(),spine=joint(root,0,.485,0),neck=joint(spine,0,.439,.266),tail=joint(spine,0,.072,-.451)
 const feet=[],ears=[],shadow=contact(root,0,.015,0,.83,.85,.43)
 const eyes=face(neck,B,[
 [-.377,.005,.006,.142],[-.345,.228,.205,.112],[-.28,.383,.335,.083],[-.149,.496,.412,.041],[.027,.489,.449,.005],[.198,.424,.398,-.015],[.323,.294,.31,-.035],[.39,.129,.162,-.029],[.411,.001,.001,-.033]
 ],'H',.389,-.421,ivory)
 const fur=new Skin(),body=new Skin(),fluff=new Skin(),near=density()>=.44
 const collar=joint(spine,0,.053,.243),ruff=new Skin()
 body.oval(0,-.025,-.064,.37,.335,.51,mint?0xb2e2c3:pearl,0,22,16,0,.12)
 body.oval(0,.051,.191,.366,.31,.33,pearl)
 // The ruff fans from the throat to the shoulder. Long locks curl
 // outward between shorter scallops, leaving the forepaws clear.
 for(let j=-5;j<=5;j++){
   const a=j*.569,d=sin(a),z=cos(a),q=sin(j*4.68+.221)
   const x=.341*d,h=.084-.064*z+.025*q,w=.3*z,tip=.082-.028*q
   ruff.stroke([[.22*d,h+.154,w*.63,.046,.042],[x*.87,h+.04,w*.88,.127,.119],[x,h-.039,w,.141,.143],
    [x*1.066,h-.136,w*1.12,.095,.086],[x+tip*d+.046*q,h-.206+.012*q,w*1.19,.031,.043],
    [x+d*.099+.061*q,h-.22+.022*q,w*1.275,.001,.001]],v=>tint(tuft,0xf4cabb,.31*v),0,[d,0,z],11,3)
 }
 for(const d of [-1,1]){
   ruff.stroke([[.013*d,.156,.181,.054],[.069*d,.037,.314,.122,.089],[.158*d,-.055,.358,.097,.064],[.205*d,-.12,.319,.055,.035],[.25*d,-.167,.352,.001]],v=>tint(0xfffcf2,0xffe8d1,v),0,[0,0,1],11,3)
   if(near){
    ruff.stroke([[.161*d,.122,.195,.024],[.215*d,.062,.275,.099,.074],[.301*d,-.006,.265,.089,.068],[.355*d,-.069,.236,.04],[.428*d,-.065,.241,.001]],ivory,0,[0,0,1],10,3)
    ruff.stroke([[.277*d,.165,-.003,.023],[.342*d,.101,-.015,.107],[.411*d,.008,.015,.098],[.432*d,-.053,.023,.046],[.487*d,-.088,.083,.001]],pearl,0,[d,0,.31],10,3)
   }
 }
 ruff.put(collar,B.paint,B.fine)
 body.put(spine,B.paint,B.fine)
 fluff.oval(0,.05,-.087,.202,.186,.208,tuft,0,18,13)
 for(let i=0;i<7;i++){
  const a=tau*i/7,q=sin(a),h=cos(a)
  fluff.stroke([[q*.074,h*.074+.05,-.075,.097],[q*.152,h*.142+.052,-.16,.088],[q*.143+.032,h*.143+.095,-.231,.059],[q*.105+.111,h*.154+.131+.039*sin(a*3),-.245,.001]],i%2?pearl:tuft,0,[q,h,-.15],10,3)
 }
 // Mint-tipped brush arcs back towards the rump.
 fluff.stroke([[0,.04,-.088,.128],[0,.165,-.271,.213],[0,.18,-.485,.19],[0,.079,-.649,.126],[0,-.096,-.71,.001]],v=>tint(pearl,0x63cba6,smooth(.38,.89,v)),0,[1,0,0],17,4)
 for(let d of [-1,1])fluff.stroke([[.08*d,.11,-.197,.088],[.139*d,.146,-.401,.103],[.118*d,.061,-.562,.093],[d*.072,-.038,-.671,.001]],v=>tint(ivory,0x80cfad,smooth(.25,.81,v)),0,[1,0,0])
 fluff.put(tail,B.paint,B.fine)
 for(let d of [-1,1]){
   for(let j=0;j<3;j++){
    const y=.125-j*.131,z=.016+j*.04,len=[.664,.598,.558][j],end=[.077,-.059,-.16][j]
    fur.stroke([[d*.31,y,z,.093,.16],[d*.425,y-.061,z+.025,.114,.157],[d*(.522-.012*j),y-.068,z+.02,.066,.115],
     [d*(len-.048),y+end*.52-.028,z,.031,.064],[d*len,y+end,z-.044,.001,.001]],j===1?tuft:pearl,0,[0,0,1],12,4)
   }
   if(near){
    fur.stroke([[d*.403,.057,.115,.021],[d*.46,-.016,.137,.069,.076],[d*.5,-.081,.156,.047,.046],[d*.562,-.086,.149,.001]],ivory)
    fur.stroke([[d*.395,-.127,.188,.028],[d*.444,-.185,.164,.052,.059],[d*.472,-.242,.199,.03],[d*.504,-.286,.171,.001]],tuft)
   }
   ears.push(longEar(neck,d,B))
   for(let rear of [false,true]){
    const leg=joint(root,d*(rear?.24:.178),.361,rear?-.256:.269), paw=joint(root,d*(rear?.274:.18),.11,rear?-.23:.335)
    const pad=new Skin(),limb=new Skin()
    if(rear){
     limb.oval(0,.034,-.048,.173,.245,.219,mint?0xb2e2c3:pearl,0,17,13,0,.34)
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
 function animate({time:t,phase:p=0,run=0,turn=0,look=0,notice=0,joy=0,calm=false,tilt=0,rest=0,wind=1,strideLength=2.06,brake=0,study=0,pairSide=0,plate=false}){
   const tap=calm||pairSide?0:(plate?.17:1)*(1-run)*(1-rest)*(1-notice)*smooth(.54,.97,cos(t*1.436))
   const sniff=calm?0:notice*(1-rest)*(.5-.5*cos(t*10.7))
   const land=run*smooth(.665,.793,p)*(1-smooth(.794,.968,p))+brake
   const recoil=calm?0:land
   const bounce=calm?.28:1,air=sin(PI*sat((p-.14)/.579)),lift=.315*air*run*bounce
   const breath=.012*sin(t*3.9)
   const crouch=smooth(.03,.1,p)*(1-smooth(.105,.28,p))+.72*smooth(.685,.81,p)*(1-smooth(.81,1,p))
   const y=lift+breath-.058*crouch*run-.051*brake
   collar.rotation.set(.055*sin(t*3.9-.56)+.172*run*sin(tau*(p-.14))-.11*recoil,turn*.136,.048*wind*sin(t*3.18))
   collar.position.y=.053+.44*breath+.019*sniff
   spine.position.y=.485+y-.136*rest
   spine.rotation.set(-.11*run*sin(tau*p)-.086*air*run+.016*sin(3.9*t)+tilt,0,-turn*.1)
   neck.position.y=.468+breath*.66-.057*notice+.028*joy-.164*rest-.017*sniff-.026*recoil
   neck.rotation.set(-.067+notice*.255-joy*.22-.135*run*sin(tau*(p-.09))+.018*sin(t*2.8),look*.64+turn*.16,.035*sin(t*1.6)+.125*joy)
   tail.rotation.x=-.12+.124*sin(t*3.6)+run*.38*sin(tau*(p-.12))
   tail.rotation.y=.682*(1-run)
   tail.rotation.z=.18*sin(t*2.3)-turn*.24
   tail.rotation.x+=.127*recoil+.17*joy*sin(t*8.6)
   neck.rotation.x+=.065*sniff+.064*recoil-.098*study
   neck.rotation.z-=(pairSide?0:plate?.022:.079)+.126*tap+.117*study
   if(plate&&!pairSide){
    neck.rotation.x-=.125
    neck.rotation.y-=.179
    neck.rotation.z-=.018
    tail.rotation.y=.792+.061*sin(t*3.6)
   }
   neck.rotation.y+=.074*tap-.123*study
   eyes(max(pairSide&&run<.1&&joy<.32?1:0,rest,lids(t)),rest<.35&&(joy>.46||sin(t*1.6)>-.64))
   for(let i=0;i<2;i++){
    const d=i*2-1,{s,bend}=ears[i]
    const flick=calm?0:tap*sin(11.88*t-i*.92)
    const perk=(i===0?.655:.081)*max(notice,.906*tap)+.085*flick-.113*recoil+.11*study*sin(4.13*t-i*.74)
    const lag=sin(tau*(p-.21-i*.016))*run*bounce
    const baseAngle=pairSide?(pairSide===-d?1.028:-.689):plate?-.315-.225*d:-.351-.133*d
    s.rotation.z=d*(baseAngle+.026*wind*sin(t*3+i)+perk+.309*lag-.14*run-.565*rest)
    s.rotation.y=d*((pairSide?.012:d<0?.119:-.236)+.24*run+.062*sin(t*2.2+i))
    s.scale.set(pairSide===-d?.865:1.016,pairSide?.931:1.056,1)
    s.rotation.x=(pairSide===-d?-.076:-.12)-.29*run+.15*lag
    bend(-.34*run+.43*lag+.096*wind*sin(t*3.2+i)+.135*recoil+.126*flick)
   }
   for(const {paw,leg,d,rear} of feet){
    // Contact travels back at ground speed. Hind feet load after the
    // front paws, and fold under the body on the airborne return.
    const q=(p+(rear?.084:.266)+.009*d+1)%1
    const contactTime=(rear?.415:.379)/strideLength,sweep=sat((q-contactTime)/(1-contactTime))
    const reach=.5*contactTime*strideLength
    const z=run*(q<contactTime?reach-strideLength*q:reach*(2*smooth(0,1,sweep)-1))
    const rise=run*sin(PI*sweep)*bounce
    const leap=plate&&!pairSide?(rear?-.041:.311-.033*d):0
    paw.position.set((rear?.274:.18)*d,.109+(rear?.135:.158)*rise+leap+lift*.866*min(1,sweep*7),(rear?-.23:.335)+z+(plate&&!pairSide?(rear?-.113:.187):0))
    paw.rotation.x=rise*(rear?.67:.28)-z*.85*rise
    leg.position.y=.361+.58*leap+y-.109*rest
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
