import {Skin,joint,tau,PI,sin,cos,abs,tint,seeded,smooth,sat,max} from './sculpt.js?v=480'
import {plume,white,cream,amber,red,fade} from './plumage.js?v=480'
const blue=0x70f7ff,gold=0xffcb58,night=0x243251,brass=0xb77033
function part(B,root,x,y,z,fn){
 const g=joint(root,x,y,z),s=new Skin()
 fn(s);s.put(g,B.paint);return g
}
export function oak(s,tall=false){
 const rng=seeded(286),top=tall?5.68:3.89,wood=0x734335
 s.stroke([[0,-.38,0,.834],[0,.684,-.036,.556],[.108,1.448,-.138,.381],[-.114,top*.622,-.19,.264],[.136,top,-.186,.061]],fade(wood,0xa58954),0,[0,0,1],14)
 for(let j=0;j<9;j++){
  const a=j*tau/9,d=sin(a),f=cos(a)
  s.stroke([[d*.23,1.687,-.09+f*.174,.07],[.416*d,.641,.413*f,.172],[.684*d,.196,.646*f,.157],[d*1.28,-.047,f*.918,.012]],j%2?0x7e5734:0x62412f,0,[d,0,f],8)
  const h=top-.164+.468*sin(6.08*j)+.759*rng(),w=.95+rng()*.81
  s.stroke([[0,top*.474,-.155,.154],[.324*d,top*.669,-.241+.13*f,.131],[w*d*.783,h-.81,.531*f-.356,.093],[w*d,h,f-.533,.024]],wood)
  for(let k=0;k<7;k++){
   const r=.527+rng()*.71
   s.oval(d*w+.586*sin(k),h+.639*rng(),f-.381+cos(k)*.669,r,r*.741,r,v=>tint(k%2?0x12463d:0x215042,k%3?0x8eae48:0xd0d841,v),9,11,7)
  }
  // Bark seams continue from root to fork.
  if(tall)for(let k=0;k<3;k++){
   const u=a+k*.088
   s.stroke([[.726*sin(u),.104,.694*cos(u),.044],[.514*sin(u),.881,.511*cos(u)-.062,.024],[.12+.385*sin(u),1.366,.372*cos(u)-.131,.029],[-.038+.316*sin(u),2.83,.306*cos(u)-.176,.017],[-.093+.269*sin(u),3.386,.274*cos(u)-.19,.001]],k===1?0xc58c47:0x58312b)
  }
  if(tall)for(let k=0;k<11;k++){
   const y=h+.35+rng(),x=d*w*1.44+.41*sin(k),z=f*1.177+.47*cos(k)
   plume(s,[[x,y,z,.021,.023],[x+.16,y-.08,z+.17,.165,.066],[x+.26,y-.34,z+.303,.001,.001]],0x71a334,0xcae771)
  }
 }
}
export function balloon(s,c){
 s.profile([[0,.134,.132],[.16,.246,.232],[.533,.517,.517],[.826,.582,.582],[1.108,.461,.462],[1.233,.261,.261],[1.289,.014,.013]],(v,a)=>v<.122?brass:abs(sin(5*a))<.122?gold:sin(5*a)>0?cream:c,0,50,4)
 for(let d of [-1,1])for(let e of [-1,1])s.line([[d*.203,-.41,e*.11],[d*.247,.199,e*.137]],.011,woodBrown)
 s.cube(0,-.464,0,.211,.137,.163,woodBrown)
 s.cube(0,-.38,0,.224,.025,.178,amber,1)
}
const woodBrown=0x784435
// Ethanol C-C-O and dimethyl ether C-O-C. Count attached H independently.
function isomer(s,ether){
 const atoms=[[-.31,.025,0],[0,.213,-.036],[.31,.025,0]]
 atoms.forEach(([x,y,z],i)=>{
  const oxygen=i===(ether?1:2)
  if(i)s.line([atoms[i-1],atoms[i]],.039,0xc3d4e3,1)
  s.oval(x,y,z,.128,.128,.128,oxygen?0xea3e32:0x252134,1)
  const ends=i===1?[[0,.2,.21],[0,.184,-.229]]:[[(i-1)*.255,.102,0],[0,-.197,.22],[0,-.197,-.22]]
  for(const [dx,dy,dz] of ends.slice(0,oxygen?i===1?0:1:3)){
   s.line([[x,y,z],[x+dx,y+dy,z+dz]],.023,0xf4df98,1)
   s.oval(x+dx,y+dy,z+dz,.075,.075,.075,white)
  }
 })
}
export function instrument(B,root,id){
 let arrive=()=>{}
 const markers=[],s=new Skin(),rng=seeded(id*39+4)
 const dot=(x,y,z,c=blue,r=.06)=>markers.push(part(B,root,x,y,z,a=>{
  a.oval(0,0,0,r,r,r,c,2,9,6)
  for(let j=0;j<2;j++)a.oval(0,0,.012,r*.287,r*2,r*.238,cream,2,7,5,j*PI/2)
 }))
 if(id===1){
  const bark=joint(root,0,0,-.65),tree=new Skin()
  oak(tree,true);tree.put(bark,B.paint)
  for(let i=0;i<19;i++){
   const a=i*.308,x=(1-i/24)*.409*sin(a),y=.226+.184*i,z=-.71+.713/(1+.144*i)
   dot(x,y,z,0xbdfd7d)
   if(i>0)s.line([[x,y,z],markers[i-1].position.toArray()],.013,0x96d64a)
  }
  for(let j=0;j<25;j++){
   const x=.746*sin(j*2.396),y=.29+rng()*.54,z=-.41+.546*cos(j*2.396)
   plume(s,[[x,.087,z,.031,.041],[x+.16,y*.47,z,.111,.028],[x-.029,y,z+.034,.001,.001]],0x1c6750,0xa4d74c)
  }
 }else if(id===2){
  s.oval(0,.044,0,1.157,.093,.941,0x58d7ce,10,32,10)
  for(let j=0;j<15;j++){
   const a=j*tau/15,y=.193+.35*rng()-cos(a)*.156
   s.oval(sin(a),.013,.821*cos(a),.34,y,.312,j%2?0x986a5b:0xba8f81,0,8,5)
   if(j<10){
    const r=.135+.132*rng(),x=.592*sin(a*1.5),z=.463*cos(a*1.5)
    s.cube(x,r,z,r,r,r,0xceffff,5,a*.751,.425,.274)
    dot(x,r*2+.06,z,white,.082)
   }
  }
  const waves=part(B,root,0,.157,0,s=>s.hoop(0,0,0,1,1,.012,white,2,47,5))
  waves.rotation.x=PI/2
  arrive=(t,p)=>waves.scale.setScalar(.172+((t*.47)%1)*.61+p*.083)
 }else if(id===3){
  for(let d of [-1,1])s.cube(0,.072,.281*d,1.62,.044,.037,night,1)
  for(let i=-6;i<=6;i++)s.cube(i*.246,.027,0,.084,.035,.387,woodBrown)
  const train=part(B,root,0,.338,0,s=>{
   s.cube(0,.129,0,.701,.092,.349,0x293552,1)
   s.cube(-.389,.471,0,.287,.318,.298,0xbe4a34)
   s.cube(-.389,.821,0,.354,.052,.356,night)
   s.cube(-.389,.559,.309,.178,.178,.011,blue,4)
   s.stroke([[-.161,.391,0,.271],[.47,.391,0,.266],[.65,.391,0,.195]],fade(0x386675,night),1,[0,1,0])
   s.oval(.616,.485,.031,.079,.091,.091,gold,2)
   s.stroke([[.354,.511,0,.091],[.354,.748,0,.072],[.354,.862,0,.121]],night)
   for(let j=0;j<3;j++)s.oval(.074+j*.167,.391,0,.022,.261,.274,brass,1)
  })
  const wheels=[]
  for(let d of [-1,1])for(let j=-1;j<=1;j++)wheels.push(part(B,train,.461*j,-.025,d*.311,s=>{
   s.hoop(0,0,0,.173,.173,.035,0xaf3825,1)
   s.oval(0,0,0,.052,.052,.054,gold,1)
   for(let j=0;j<4;j++)s.cube(0,0,0,.166,.017,.017,0xe79055,1,0,0,j*PI/4)
  }))
  s.cube(.772,.743,-.447,.051,.687,.049,night)
  s.cube(.772,1.39,-.447,.151,.26,.085,0x372c31)
  dot(.772,1.478,-.332,0x91ff8a,.086)
  arrive=(t,p)=>{train.position.x=-.447+.997*p;for(const w of wheels)w.rotation.z=-5.02*p}
 }else if(id===4){
  const g=part(B,root,0,.71,0,s=>balloon(s,0xee6048))
  for(let i=0;i<9;i++)dot(sin(i)*.664,.187+i*.236,cos(i)*.452,cream,.029)
  arrive=(t,p)=>{g.position.y=.63+.92*p+.081*sin(2.13*t);g.rotation.z=.117*sin(2.231*t)}
 }else if(id===5){
  s.oval(0,.037,0,1.132,.121,.801,0x498ac9,10)
  for(let i=-3;i<=3;i++)s.cube(i*.246,.124,-.121-.053*i*i,.235,.262+.068*(i+3),.256,0x92d4ff,11,.241*i,.108,.194*i)
  const letter=part(B,root,0,.409,.37,s=>{
   s.cube(0,0,0,.482,.389,.023,0xffefc2)
   s.line([[-.443,.348,.032],[0,0,.035],[.443,.348,.033]],.015,brass)
   s.oval(0,-.021,.048,.098,.098,.028,red)
   for(let i=0;i<3;i++)s.cube(0,-.186-.049*i,.029,.231+i*.026,.009,.006,0x587ba7)
  })
  for(let i=0;i<7;i++)dot(-.771+i*.239,.18+.54*rng(),.427,white,.039)
  arrive=(t,p)=>{letter.position.y=.382+.311*p;letter.rotation.x=-1.357+p*1.175}
 }else if(id===6){
  s.cube(0,.532,-.072,.684,.072,.412,woodBrown)
  s.cube(0,.348,-.072,.481,.295,.293,0x184455)
  const pair=[false,true].map((ether,i)=>part(B,root,0,.994+i*.804,0,s=>isomer(s,ether)))
  arrive=(t,p)=>pair.forEach((m,i)=>{m.rotation.y=(i?1:-1)*.914*(1-p)+.44*sin(t*1.819);m.position.y=.914+i*.774+.089*sin(2.49*t)})
 }else{
  s.oval(0,.113,0,.758,.226,.675,night,1)
  s.oval(0,.238,0,.668,.087,.612,gold,1)
  const dial=part(B,root,0,1.303,-.148,s=>{
   s.oval(0,0,-.082,.909,.909,.045,0x222450,1,39,12)
   for(let r of [.504,.931,1])s.hoop(0,0,0,r,r,.021,gold,1,40)
   for(let i=0;i<48;i++){const a=i*tau/48;s.cube(.867*sin(a),.867*cos(a),0,.01,i%4?.022:.058,.014,cream,2,0,0,-a)}
  })
  const line=[],links=[]
  for(let j=0;j<8;j++){
   const a=tau*j/8,r=j%3?.69:.425,x=r*sin(a),y=1.303+r*cos(a)
   line.push([x,y,.018]);dot(x,y,.064,j%2?blue:gold,.071)
   if(j)links.push(part(B,root,0,0,0,s=>s.line(line.slice(-2),.016,0x96fdff,2)))
  }
  arrive=(t,p)=>{dial.rotation.z=p*1.603+.044*sin(t);links.forEach((g,j)=>g.visible=p>(j+1)/8)}
 }
 if(s.count)s.put(root,B.paint)
 return (t,stage,done=false,calm=false)=>{
  const p=calm&&stage>=0?1:stage>=0?smooth(.421,3.098,stage):done?1:0
  arrive(t,p)
  markers.forEach((g,j)=>{
   const bit=smooth(0,.136,p-j*.869/markers.length)
   g.scale.setScalar((.053+bit)*(.97+.265*sin(t*4-j*1.127)))
  })
 }
}
