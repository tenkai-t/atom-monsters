// Ink and iris layers are painted directly in a curved face's parameter space.
// The three eyelid states share the same skin and markings.
import {T,PI,tau,sin,cos,abs,max,min,sat,cloth,Skin} from './sculpt.js?v=540'
function irisArt(style,closed,mouth,size=768){
 const gentle=style.startsWith('gentle-')
 if(gentle)style=style.slice(7)
 const bill=style.startsWith('bill-'),smoothFace=style.startsWith('fin-')
 if(smoothFace)style=style.slice(4)
 if(bill)style=style.slice(5)
 const bun=!style.startsWith('mio'),cat=style==='Na'||style==='NaCl'||style==='lion',fierce=!gentle&&!smoothFace&&(style==='lion'||style==='Au'||['Fe','Fe2O3','ZnCl2','Ag','Pt','H2SO4','C2H5OH','NO2'].includes(style)),bird=['O','Au','N','O3','NO','NO2','DME','NH3'].includes(style)
 const palettes={
  NO2:['#1e1323','#974d23','#e79532','#fff5ac'],O3:['#181746','#283d97','#5682f9','#cbf7ff'],NH3:['#162253','#27529b','#45afe7','#c6fffb'],
  mio1:['#251525','#6c4136','#be8b45','#ffe0a0'],mio2:['#181535','#344982','#549ddb','#c1f6ff'],
  mio3:['#221420','#602320','#c25b24','#ffc461'],mio4:['#36231b','#64402b','#c47931','#fff0b5'],
  mio5:['#1f1736','#4c4f92','#7388e3','#c5fdff'],mio6:['#221734','#473d5a','#9e7cc5','#d2beea'],mio7:['#281433','#653779','#a667f5','#ffe0ff'],
  C:['#17213a','#2a5079','#5cc2df','#ddfffb'],CH4:['#321225','#843331','#e27936','#fff5a1'],CH3OH:['#3a132a','#9c2838','#ed6944','#ffe996'],Si:['#40192c','#85452c','#ce8445','#fff2ae'],Cu:['#341726','#89312d','#e97937','#ffe3ab'],NaCl:['#24351a','#327049','#78ca53','#e8ff99'],Mg:['#193423','#47773b','#73c84e','#ecffcd'],S:['#372331','#623e24','#da8836','#fff1ad'],Al:['#23162e','#572f78','#9b54cd','#ffe1ff'],Ag:['#0e2446','#205694','#59c8fb','#ddffff'],F:['#203121','#427044','#96e44e','#fff7a6'],F2:['#203121','#427044','#96e44e','#fff7a6'],He:['#461b19','#ab4531','#fc8e35','#fffda2'],Ne:['#381523','#af1929','#ff6336','#ffef51'],N:['#311526','#b66d27','#ffba21','#ffffae'],Pt:['#411b3f','#9749ba','#d59bff','#fcf7ff'],
  Li:['#260e20','#822738','#e84549','#ffbb6d'],O:['#291125','#701a2b','#ce3a39','#ffe19d'],
  K:['#201435','#57247a','#bb63ed','#ffe4ff'],H2O:['#0a183a','#125489','#21c5cc','#b9fff7'],
  Na:['#281432','#864220','#ffa428','#fff59b'],Cl:['#183227','#2c682e','#89be3a','#f7ff9f'],
  Fe:['#0d1b38','#1a5674','#0ca8f2','#d1fbff'],Au:['#2a1325','#924025','#ff9814','#ffff98'],
  lion:['#693116','#d96010','#ffd226','#ffffc8']
 }
 const c=document.createElement('canvas')
 c.width=c.height=size
 const g=c.getContext('2d');g.scale(size/1024,size/1024);g.lineJoin='round';g.lineCap='round'
 const fill=(p,c)=>{g.fillStyle=c;g.fill(new Path2D(p))}
 const pen=(p,c,w)=>{g.strokeStyle=c;g.lineWidth=w;g.stroke(new Path2D(p))}
 function oval(x,y,w,h,c,t=0){g.fillStyle=c;g.beginPath();g.ellipse(x,y,w,h,t,0,tau);g.fill()}
 function bloom(x,y,w,h,c){
  const r=g.createRadialGradient(x,y,0,x,y,w);r.addColorStop(0,c);r.addColorStop(1,c.slice(0,7)+'00')
  oval(x,y,w,h,r)
 }
 const line=bun?'#291c28':'#48212a'
 for(let side of [-1,1]){
  g.save();g.translate(512,0);g.scale(side,1)
  if(style==='Na'||style==='lion'){
   for(let j=0;j<2;j++){g.save();g.translate(0,j*48);fill('M210 649 L455 559 L404 614 L213 678Z','#ffbe24');pen('M232 656 L420 589','#fff788',9);g.restore()}
  }
  if(!fierce&&!cat)bloom(bun?257:255,bun?651:639,121,52,bun?'#ff757ca6':'#f4807282')
  for(let j=0;j<4;j++)pen('M'+(227+j*16)+' '+(bun?644:627)+'l-9 16','#eb806888',4)
  if(fierce)fill('M73 434 Q197 304 335 324 L225 369 L180 365 L72 466Z','#321d2a')
  else if(bun){if(closed!==2)pen('M130 310 Q177 253 215 286','#563541',8)}
  else if(style==='mio3')fill('M47 366 Q202 295 300 252 L268 304 Q186 321 47 366','#45292b')
  else if(style==='mio1')pen('M77 343 Q175 274 262 295','#ad9589',24)
  else fill('M67 355 Q161 257 305 302 Q174 294 81 369Z','#653126')
  g.translate(bun?168:183,bun?465:486)
  const large=style==='H'||style==='Cl'||style==='H2O'
  g.scale(bun?(bird?.809:large?.765:.729):style==='mio3'?.951:1.03,bun?(bird?1:large?1.064:.99):style==='mio3'?.675:style==='mio6'?.76:.92)
  g.rotate(fierce?-.348:bun?.032:-.052)
  if(fierce)g.scale(1.118,.739)
  if(closed===2){
   pen(bun?'M-97 46 Q-9 -87 104 19 L122 8':'M-91 34 Q-7 -37 107 20 L123 10',line,bun?31:16)
   g.restore();continue
  }
  if(closed===1){g.translate(0,36);g.scale(1,.44)}
  let shape=bun?'M-101 -20 Q-91 -136 0 -146 Q111 -143 109 4 C108 72 69 119 -8 121 C-83 120 -102 62 -101 -20':'M-102 27 C-94 -114 11 -122 113 -90 C121 23 87 106 -6 106 C-73 104 -93 77 -102 27'
  const white=g.createLinearGradient(0,-122,0,32)
  white.addColorStop(0,'#c2aabb');white.addColorStop(.66,'#fffbef');white.addColorStop(1,'#fffdfa')
  fill(shape,white)
  g.save();g.clip(new Path2D(shape))
  const cv=g.createLinearGradient(0,-98,0,117)
  for(let [t,col] of (palettes[style]?.map((x,i)=>[[0,.35,.75,1][i],x])|| (bun?[[0,'#162437'],[.38,'#145461'],[.72,'#4cc5a0'],[1,'#e5ff96']]:[[0,'#290f20'],[.37,'#6c2b26'],[.78,'#d67a25'],[1,'#ffe480']])))cv.addColorStop(t,col)
  let cx=bun?-11:-12,cy=bun?-2:-6
  oval(cx,cy,bun?88:76,bun?144:125,'#261729')
  oval(cx,cy+3,bun?80:70,bun?139:118,cv)
  const animal=bun&&style!=='H'
  oval(cx,cy+5,animal?(fierce||cat?30:smoothFace?42:37):38,animal&&smoothFace?72:bun?79:75,palettes[style]?'#221527':bun?'#052539':'#361626')
  for(let i=0;i<=10;i++){
   let a=i*.25+.35;oval(cx+cos(a)*58,cy+sin(a)*94,3,12,palettes[style]?'#fff1ba70':bun?'#b8ffdc6b':'#ffdc766c',PI/2-a)
  }
  oval(cx,cy+82,30,22,palettes[style]?'#ffecc775':bun?'#aeffd09f':'#ffed9b99')
  if(animal){
   // An iris rim, upper reflected sky and a warm lower caustic.
   pen('M-75 -4 Q-61 106 -9 113 Q40 110 58 35','#fff7c37d',7)
   fill('M-91 -90 Q-27 -140 68 -104 L61 -62 Q-14 -89 -85 -34 Z','#888aec4d')
   oval(cx-side*48,-41,27,10,'#d1f9ff80',-.31*side)
   oval(cx+side*37,67,6,9,'#fff8c6',.38)
  }
  if(bun){
   pen('M-72 37 Q-52 103 1 100 Q44 96 61 57','#fff2a862',6)
   oval(cx+side*22,71,8,6,'#fff6ba')
   oval(cx-side*56,-16,6,4,'#e4fffc')
  }
  oval(cx-side*33,-62,bun?28:24,bun?32:26,'#fffefb');oval(cx+side*39,26,8,9,'white')
  oval(cx+46,-43,11,16,'#fff5df8a');oval(cx+17,89,11,7,'#fffdea')
  g.restore()
  fill(bun?'M-110 5 C-105 -148 -16 -207 78 -147 Q105 -126 147 -153 Q137 -126 104 -112 Q133 -101 159 -116 Q139 -86 112 -87 Q129 -43 109 -9 C96 -164 -64 -180 -110 5':'M-108 47 Q-84 -119 36 -133 Q95 -139 149 -139 L122 -110 L149 -113 L121 -86 Q123 -30 97 2 L100 -77 C22 -119 -71 -84 -108 47',line)
  if(bun&&style==='H')fill('M51 -147 L80 -192 L77 -132Z',line)
  else{fill('M75 -123 L104 -166 L99 -112Z M52 -120 L69 -163 L71 -122Z',line);pen('M-69 -104 Q-12 -153 107 -151','#8b564c',4)}
  pen(bun?'M64 105 Q98 83 108 49':'M44 97 Q76 92 91 69',line,5)
  g.restore()
 }
 if(smoothFace){
  if(mouth){
   fill('M398 622 Q502 668 626 622 Q591 825 512 818 Q428 818 398 622','#76303d')
   fill('M438 750 Q492 676 586 750 Q510 882 438 750','#fe8a85')
  }
  pen('M405 622 Q505 699 619 622','#5c3443',10)
  return c
 }
 if(bill||bird||style==='Fe'||style==='H2SO4'||style==='C2H5OH')return c
 if(bun){
  fill('M488 604 Q512 593 536 604 Q518 642 507 629 Z','#683337');oval(508,606,12,4,'#ffb1a2')
  if(mouth&&!fierce){
   g.save();g.translate(512,644);g.scale(1.53,1.19);g.translate(-512,-644)
   fill('M451 658 Q490 645 511 644 Q545 659 573 656 Q565 805 512 803 Q458 796 451 658','#63303a')
   fill('M467 739 Q504 691 557 739 Q512 838 467 739','#ff958b')
   g.restore()
  }
  pen('M432 646 Q470 680 512 638 Q557 681 589 646','#533035',8)
 }else{
  pen('M510 620 l-8 24 13 6','#be6c57',5);oval(514,620,7,6,'#ffe0ab')
  if(mouth===2){oval(512,756,35,46,'#842e35');oval(511,777,22,11,'#fa8385')}
  else if(mouth===3)pen('M468 740 Q512 727 557 739','#8b3c3c',8)
  else if(mouth){
   fill('M435 728 Q497 741 589 720 Q558 811 510 807 Q463 810 435 728','#782d37')
   fill('M450 731 Q512 740 575 726 L559 744 Q509 754 455 744','#fff8eb')
   fill('M471 784 Q507 751 551 782 Q510 830 471 784','#ff9792')
  }else pen('M447 734 Q506 770 576 729','#8b3c3c',7)
 }
 return c
}
export function face(parent,B,shape,id,top,bottom,col,n=56){
 const S=new Skin(),wrap=id.startsWith('mio')?1.68:1.59
 const bank=B.ink||(B.ink=new Map())
 if(!bank.has(id))bank.set(id,[])
 const stack=bank.get(id)
 // Twins and simultaneous wild encounters can share one set of eyes.
 // Dropping a preview must never detach a canvas that another actor uses.
 stack.users=(stack.users||0)+1
 S.profile(shape,col,3,n,4,(s,x,y,z,a,v)=>{
   const theta=a>PI?a-tau:a
   // Leave the seam at the back unpainted.
   const front=abs(theta)<2.73
   s.point(x,y,z,typeof col==='function'?col(theta,y,v):col,3,.5+theta/(wrap*2),front?(y-bottom)/(top-bottom):2)
 })
 const mat=cloth(B.u)
 mat.addEventListener('dispose',function free(){
   mat.removeEventListener('dispose',free)
   if(--stack.users||bank.get(id)!==stack)return
   bank.delete(id)
   stack.forEach(tex=>{
     tex.dispose()
     tex.image.width=tex.image.height=1
   })
   stack.length=0
 })
 S.put(parent,mat,B.fine)
 let prev=-1
 function set(blink,smile,side=0,up=0){
   const awake=blink>.16?0:1
   mat.uniforms.gaze.value.set(.011*awake*max(-1,min(1,side)),.013*awake*max(-1,min(1,up)))
   const key=(blink>0.75?2:blink>.16?1:0)+(Number(smile)||0)*3
   if(key===prev)return
   prev=key
   if(!stack[key]){
     stack[key]=new T.CanvasTexture(irisArt(id,key%3,smile,B.faceSize))
     stack[key].userData.faceLayer=true
   }
   mat.uniforms.decal.value=stack[key]
 }
 set(0,false);return set
}
