// Ink and iris layers are painted directly in a curved face's parameter space.
// The three eyelid states share the same skin and markings.
import {T,PI,tau,sin,cos,abs,max,min,sat,cloth,Skin} from './sculpt.js?v=401'
function irisArt(style,closed,mouth){
 const bun=style==='H',c=document.createElement('canvas')
 c.width=c.height=768
 const g=c.getContext('2d');g.scale(.75,.75);g.lineJoin='round';g.lineCap='round'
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
  bloom(bun?257:255,bun?651:639,121,52,bun?'#ff757ca6':'#f4807282')
  for(let j=0;j<4;j++)pen('M'+(227+j*16)+' '+(bun?644:627)+'l-9 16','#eb806888',4)
  if(bun)pen('M130 310 Q177 253 215 286','#563541',8)
  else fill('M67 355 Q161 257 305 302 Q174 294 81 369Z','#653126')
  g.translate(bun?177:183,bun?497:486);g.scale(bun?.78:1.03,bun?1:.92);g.rotate(bun?.055:-.052)
  if(closed===2){
   pen('M-91 34 Q-7 -37 107 20 L123 10',line,16)
   g.restore();continue
  }
  if(closed===1){g.translate(0,36);g.scale(1,.44)}
  let shape=bun?'M-101 -20 Q-91 -136 0 -146 Q111 -143 109 4 C108 72 69 119 -8 121 C-83 120 -102 62 -101 -20':'M-102 27 C-94 -114 11 -122 113 -90 C121 23 87 106 -6 106 C-73 104 -93 77 -102 27'
  const white=g.createLinearGradient(0,-122,0,32)
  white.addColorStop(0,'#c2aabb');white.addColorStop(.66,'#fffbef');white.addColorStop(1,'#fffdfa')
  fill(shape,white)
  g.save();g.clip(new Path2D(shape))
  const cv=g.createLinearGradient(0,-98,0,117)
  for(let [t,col] of (bun?[[0,'#162437'],[.38,'#145461'],[.72,'#4cc5a0'],[1,'#e5ff96']]:[[0,'#290f20'],[.37,'#6c2b26'],[.78,'#d67a25'],[1,'#ffe480']]))cv.addColorStop(t,col)
  let cx=bun?-11:-12,cy=bun?-2:-6
  oval(cx,cy,bun?88:76,bun?144:125,'#261729')
  oval(cx,cy+3,bun?80:70,bun?139:118,cv)
  oval(cx,cy+5,38,bun?79:75,bun?'#052539':'#361626')
  for(let i=0;i<=10;i++){
   let a=i*.25+.35;oval(cx+cos(a)*58,cy+sin(a)*94,3,12,bun?'#b8ffdc6b':'#ffdc766c',PI/2-a)
  }
  oval(cx,cy+82,30,22,bun?'#aeffd09f':'#ffed9b99')
  oval(cx-side*33,-62,24,26,'#fffefb');oval(cx+side*39,26,8,9,'white')
  oval(cx+46,-43,11,16,'#fff5df8a');oval(cx+17,89,11,7,'#fffdea')
  g.restore()
  fill(bun?'M-110 5 C-105 -148 -16 -207 78 -147 Q105 -126 147 -153 Q137 -126 104 -112 Q133 -101 159 -116 Q139 -86 112 -87 Q129 -43 109 -9 C96 -164 -64 -180 -110 5':'M-108 47 Q-84 -119 36 -133 Q95 -139 149 -139 L122 -110 L149 -113 L121 -86 Q123 -30 97 2 L100 -77 C22 -119 -71 -84 -108 47',line)
  if(bun)fill('M51 -147 L80 -192 L77 -132Z',line)
  else{fill('M75 -123 L104 -166 L99 -112Z M52 -120 L69 -163 L71 -122Z',line);pen('M-69 -104 Q-12 -153 107 -151','#8b564c',4)}
  pen(bun?'M64 105 Q98 83 108 49':'M44 97 Q76 92 91 69',line,5)
  g.restore()
 }
 if(bun){
  fill('M488 604 Q512 593 536 604 Q518 642 507 629 Z','#683337');oval(508,606,12,4,'#ffb1a2')
  if(mouth){
   fill('M451 658 Q490 645 511 644 Q545 659 573 656 Q565 805 512 803 Q458 796 451 658','#63303a')
   fill('M467 739 Q504 691 557 739 Q512 838 467 739','#ff958b')
  }
  pen('M432 646 Q470 680 512 638 Q557 681 589 646','#533035',8)
 }else{
  pen('M510 620 l-8 24 13 6','#be6c57',5);oval(514,620,7,6,'#ffe0ab')
  if(mouth){
   fill('M435 728 Q497 741 589 720 Q558 811 510 807 Q463 810 435 728','#782d37')
   fill('M450 731 Q512 740 575 726 L559 744 Q509 754 455 744','#fff8eb')
   fill('M471 784 Q507 751 551 782 Q510 830 471 784','#ff9792')
  }else pen('M447 734 Q506 770 576 729','#8b3c3c',7)
 }
 return c
}
export function face(parent,B,shape,id,top,bottom,col,n=56){
 const S=new Skin(),stack=[],wrap=id==='H'?1.59:1.68
 S.profile(shape,col,3,n,4,(s,x,y,z,a,v)=>{
   const theta=a>PI?a-tau:a
   // Leave the seam at the back unpainted.
   const front=abs(theta)<2.73
   s.point(x,y,z,col,3,.5+theta/(wrap*2),front?(y-bottom)/(top-bottom):2)
 })
 const c=document.createElement('canvas');c.width=c.height=768
 const ctx=c.getContext('2d'),tex=new T.CanvasTexture(c),mat=cloth(B.u,tex)
 S.put(parent,mat,B.fine)
 let prev=-1
 function set(blink,smile){
   const key=(blink>0.75?2:blink>.16?1:0)+(smile?3:0)
   if(key===prev)return
   prev=key
   if(!stack[key])stack[key]=irisArt(id,key%3,smile)
   ctx.clearRect(0,0,768,768);ctx.drawImage(stack[key],0,0);tex.needsUpdate=true
 }
 set(0,false);return set
}
