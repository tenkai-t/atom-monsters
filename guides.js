import {mio} from './mio.js?v=430'
import {Skin,joint,sin,cos,PI,tau,tint,abs,smooth} from './sculpt.js?v=430'
import {plume,fade,white,cream,amber,red,two} from './plumage.js?v=430'
// Hair, highlights, lining, jacket, shirt, neckwear and depth of crouch.
const costumes=[null,
 [0xc6b6a8,0xf3ead9,0x36402d,0x6a8240,0xc1a26e,0xa34c34,.213],
 [0x252041,0x524464,0x97383a,0xd76344,0xffecd0,0x334b78,.884],
 [0x3f2126,0x724030,0x512c29,0x985039,0xcf6437,0x392e38,.869],
 [0x683a27,0x974927,0x1c4769,0x3675a0,0xbedcee,0xffa42b,.235],
 [0xaab1d9,0xe6e2f1,0x373b7a,0x6173b1,0xe6e3fe,0x9aaffc,.928],
 [0x624663,0x876687,0xb89fa6,0xf3eff2,0xffebd3,0x803549,.208],
 [0x30214d,0x633886,0x221c43,0x513779,0xf4ddec,0xffc34c,.169]]
const gold=0xffcb63,bronze=0xad6532,wood=0x77412c
function star(s,x,y,z,h){
 for(let i of [0,1])s.oval(x,y,z,h*.278,h,.011,gold,2,7,6,i*PI*.5)
}
function glasses(s,id){
 for(let d of two){
  s.hoop(.191*d,-.069,.439,.151,.143,.013,id===6?gold:wood,1,30)
  s.line([[.337*d,-.081,.437],[.424*d,-.044,.207],[.435*d,-.051,-.016]],.012,gold,1)
  s.line([[.082*d,-.018,.451],[.111*d,.013,.45],[.175*d,.045,.444]],.007,cream,2)
 }
 s.line([[-.043,-.062,.438],[0,-.04,.461],[.043,-.062,.438]],.011,bronze,1)
}
export function guide(B,id){
 const [hair,tip,shade,coat,shirt,tie,kneel]=costumes[id]
 function head(B,neck){
  const s=new Skin(),locks=joint(neck,0,.168,-.283),tails=new Skin()
  if(id===1||id===6)glasses(s,id)
  if(id===3){
   neck.scale.set(.991,.922,1.021)
  }
  if(id===1){
   for(let d of two){
    s.stroke([[d*.018,-.217,.436,.041],[d*.078,-.214,.436,.052],[d*.135,-.24,.411,.043],[d*.213,-.223,.369,.007]],tip)
    for(let i=0;i<9;i++){
     const x=d*(.021+i*.041)
     s.stroke([[x,-.319+.017*i,.311-i*.019,.061],[x,-.399+.018*i,.361-.028*i,.081],[x*.91,-.517+.026*i,.31-i*.028,.049],[x*.77,-.583+.031*i,.274-i*.031,.001]],fade(hair,tip))
    }
    for(let j=0;j<6;j++)s.oval(d*(.397+.046*sin(j)),.341-j*.089,-.081,.14,.117,.22,j%2?tip:hair,8)
   }
  }
  if(id===2||id===4){
   const pilot=id===4
   s.profile([[.236,.489,.447,-.057],[.329,.563,.581,-.047],[.519,.621,.568,-.072],[.668,.347,.341,-.154],[.704,.001,.001,-.208]],pilot?0xc38049:cream,0,27,3)
   if(!pilot){
    s.oval(0,.294,.346,.446,.061,.331,0x283252)
    s.oval(0,.282,.354,.458,.041,.335,gold,1)
    star(s,0,.46,.523,.104)
    for(let i=0;i<9;i++)tails.oval(-.16-.28*sin(.43*i),-.014-.134*i,-.134-.067*i,.15-i*.008,.137,.194,i%2?tip:hair,8)
    tails.oval(-.072,-1.192,-.69,.181,.073,.106,red)
   }else for(let d of two){
    s.oval(.473*d,-.08,-.02,.155,.245,.168,0xffebbf)
    s.oval(.539*d,-.08,-.02,.131,.194,.159,bronze,1)
   }
  }
  if(id===3){
   for(let i=0;i<16;i++){
    const a=tau*i/16
    s.stroke([[0,.294,-.068,.106],[sin(a)*.304,.438,cos(a)*.261-.12,.164],[sin(a)*.574,.527+.083*sin(i*2),cos(a)*.487-.199,.006]],fade(hair,tip),8)
   }
  }
  if(id===5||id===7){
   for(let i=0;i<15;i++){
    const q=i/14,x=(q-.5)*.964,h=(id===7?1.745:1.198)+.294*cos(i*3.22)
    plume(tails,[[x*.65,.155,.025,.094,.119],[x,-.231,-.138,.134,.104],[x*1.089+.124,-.673,-.275,.121,.107],[x*1.273-.077,-h*.889,-.46,.089,.088],[x+.209,-h,-.681,.001,.001]],hair,id===7?0x5777e3:tip,[0,0,1],8)
   }
   if(id===7){
    s.stroke([[.251,.483,.302,.003],[.394,.361,.326,.049],[.415,.187,.311,.056],[.323,.125,.344,.032],[.214,.149,.399,.001]],gold,1)
    star(s,.353,.364,.373,.054)
    for(let j=0;j<12;j++)star(tails,sin(j*2.4)*.428,-.21-j*.077,-.353,.027)
   }else for(let j=0;j<6;j++)s.oval(.414+.066*sin(tau*j/6),.104+.066*cos(tau*j/6),.249,.051,.061,.046,white,11)
  }
  if(s.count)s.put(neck,B.paint,B.fine)
  if(tails.count)tails.put(locks,B.paint,B.fine)
  return (t,wind,n)=>locks.rotation.set(.047+.104*wind*sin(t*2.316),.146*wind*cos(t*2.156),.174*wind*sin(t*1.964)-.087*n)
 }
 function clothes(B,body,bag,cape){
  const s=new Skin(),scarf=joint(body,-.064,1.076,-.129),cloth=new Skin()
  if([1,5,6,7].includes(id))for(const d of two){
   const panel=new Skin()
   panel.grid(23,18,(u,v)=>{
    const a=.431+u*2.774+.276*v,r=.391+.273*v+.024*sin(21*u)
    panel.point(d*sin(a)*r,.311-v*(id===6?1.492:1.071)+.14*v*sin(a*3),cos(a)*r*.774-.26*v,v>.911||u<.052?gold:tint(shade,coat,.546+.379*sin(19*u)))
   },false,d>0)
   panel.put(body,B.paint,B.fine)
  }
  if(id===4){
   s.oval(0,1.06,.021,.428,.118,.319,tie)
   for(let j=0;j<2;j++)cloth.stroke([[0,0,0,.049,.029],[-.36,.036,-.306,.145,.046],[-.754,.179-j*.14,-.562,.092,.034],[-1.034,.043-j*.168,-.733,.119,.024],[-1.42+j*.36,.162-j*.476,-.98,.024,.019]],j?tie:amber,0,[0,0,1])
  }
  if(id===1)for(let j=-1;j<=1;j++)plume(s,[[-.443,.239,.053,.034,.021],[-.535,.415,.082,.082,.031],[-.651+j*.148,.602,.065,.064,.031],[-.76+j*.161,.712,.012,.001,.001]],0x416433,0xa8d845)
  if(id===3||id===6){
   for(let i=0;i<4;i++){
    s.cube(.141+.061*i,.249,.258,.022,.134,.029,wood)
    s.oval(.141+.062*i,.39,.264,.029,.064,.024,i%2?bronze:0xc3cada,1)
   }
   cape.scale.set(.843,.45,.74)
   if(id===3)body.scale.set(1.064,1,1.056)
  }
  if(id===5||id===7)for(let i=0;i<14;i++){
   const a=i*.377+.526
   star(s,.552*sin(a),.497-.237*cos(a),.291*cos(a)-.253,.031)
  }
  if(s.count)s.put(body,B.paint,B.fine)
  if(cloth.count)cloth.put(scarf,B.paint,B.fine)
  return (t,w)=>{scarf.rotation.x=.118*w*sin(t*3.019);scarf.rotation.z=.289*w*sin(t*3.327-.53)}
 }
 function tool(s){
  if(id===1){
   s.stroke([[0,.063,0,.049],[0,.178,0,.059],[0,.216,.022,.142],[0,.302,.037,.158]],wood,0,[0,0,1],22,3)
   s.oval(0,.292,.048,.166,.043,.157,gold,1)
   s.line([[0,-.281,0],[.182,-.329,-.071],[.268,.118,-.18],[.319,.367,-.265]],.017,wood)
  }
  if(id===3){
   s.cube(0,.167,0,.046,.269,.026,0xacbdc5,1)
   for(let d of two)s.stroke([[0,.339,0,.078],[.118*d,.416,0,.051],[.093*d,.557,0,.022]],0xd4e8f1,1)
  }
  if(id===4){
   s.hoop(0,.264,0,.167,.167,.034,gold,1)
   s.oval(0,.264,0,.154,.154,.026,shade)
   s.line([[0,.189,.044],[.043,.304,.044],[0,.383,.044]],.023,red)
  }
  if(id===5||id===6){
   s.cube(0,.189,0,.224,.293,.016,id===5?cream:0x39628c)
   for(let i=0;i<5;i++)s.cube(0,.38-i*.071,.019,.131+.024*sin(i),.009,.006,id===5?0x93a9b6:cream)
  }
  if(id===7){
   for(let i=0;i<4;i++)s.hoop(0,.308,0,.333-.069*i,.333-.069*i,.015,gold,1)
   for(let i=0;i<12;i++)star(s,.278*sin(tau*i/12),.308+.278*cos(tau*i/12),0,.031)
  }
 }
 function pose(t,q,target,stage,fall,joy){
  const p=smooth(.069,1.308,stage)*smooth(4.43,3.011,stage),a=p*sin(2.137*stage)
  if(q.d<0){
   const [x,y,z,roll]=[null,[.115,2.061,1.171,-1.176],[-.127,1.47,1.097,-.49],[.177,1.087,1.263,-.86],[-.214,2.226,.797,-.364],[-.273,1.273,1.134,-.281],[.023,2.137,.887,-.431],[.048,2.202,.931,-.578]][id]
   target.lerp({x,y:y+.091*a,z},p)
   q.end.rotation.z+=p*(roll-q.end.rotation.z)+a*(id===7?.644:.153)
   q.end.rotation.x+=p*(id===1?.8:id===2?.328:0)
  }else if(id===7||id===6||id===4||id===3){
   target.lerp({x:.648,y:id===7?3.35:id===3?2.089:2.516,z:.743},p)
   q.end.rotation.x=-.223-p*(id===7?2.194:1.44)
  }
 }
 return mio(B,{id,hair,tip,deep:tint(hair,0x281532,.33),coat,shade,shirt,tie,kneel,head,clothes,tool,pose})
}
