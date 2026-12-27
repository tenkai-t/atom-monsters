// Sculpted shell plates, flippers and soft bellies for the low-bodied species.
import {PI,tau,sin,cos,max,min,abs,smooth,tint,density} from './sculpt.js?v=540'
import {two,cream,white,fade,plume} from './plumage.js?v=540'

const honey=0xffc454,ink=0x463446
export const waterline=new Set(['Ne','S','H2S','Cu','CuO','CuCl2'])
export const geckos=new Set(['Ne','S','H2S'])
export function dome(s,id){
 const azure=id==='CuCl2',coal=id==='CuO'
 const base=azure?0x267d84:coal?0x343040:0xa82f28
 const edge=azure?0xf5bf72:coal?0xf8984a:0xffc64e
 const h=coal?.485:azure?.538:.557
 const position=(a,t,k=0)=>{
  const r=azure?Math.pow(max(.002,cos(t)),.68):cos(t)
  return [(.603*r+k)*sin(a),.023+h*sin(t)+k*sin(t),(.744*r+k)*cos(a)]
 }
 const curve=(points,r,c)=>s.line(points,r,c,1,7,[0,1,0],1)
 s.grid(density()<.45?24:48,16,(u,v)=>{
  const a=u*tau,t=-.168+1.736*v
  const tinting=.058+.084*cos(6*a+.4)+.065*sin(4*a+v*9)
  s.point(...position(a,t),tint(base,azure?0x73eceb:coal?0x9ba2bf:0xff884b,tinting+.13*v),1)
 },true)
 for(const t of [-.128,.159,1.109])curve(Array.from({length:41},(_,i)=>position(i*tau/40,t,.007)),t<0?.033:.018,edge)
 for(let i=0;i<16;i++){
  const a=i*PI/8
  curve([position(a,-.115,.01),position(a+.005,.018,.012),position(a,.166,.012)],.009,tint(edge,cream,.38))
 }
 // The spiral is drawn on the curved scute itself so it stays flush during a turn.
 for(const d of two){
  const side=PI*.5*d
  const onShell=(u,v)=>position(side+d*u,.629+v,.014)
  if(!coal){
   const points=Array.from({length:azure?33:55},(_,i)=>{
    const v=i/(azure?32:54),a=v*9.93-.48,r=.055+.516*v
    const x=cos(a),y=sin(a),scale=azure?1/max(abs(x),abs(y)):1
    return onShell(-.099+x*r*1.32*scale,y*r*.882*scale)
   })
   curve(points,azure?.029:.037,edge)
   if(density()>.51)curve(points.map(([x,y,z])=>[x+.018*d,y+.018,z]),.009,cream)
  }
  for(const a of [0,.723,2.384,PI]){
   if(d<0&&(a===0||a===PI))continue
   curve(Array.from({length:10},(_,j)=>position(d*(a+.12*sin(j*PI/9)*sin(2*a)),.135+.109*j,.008)),.017,edge)
  }
 }
 if(coal)for(let j=-2;j<=2;j++){
  const x=j*.086
  plume(s,[[x,.093,-.56,.058],[x*1.57,.292,-.848,.15],[x*1.98,.566-.056*abs(j),-.916,.109],[x*2.2,.704-.091*abs(j),-.802,.001]],0xaf2f39,0xf35542,[0,0,1])
 }
}
// Each scale has a convex ridge, a free tip over the next row, and one gilded rim.
export function shingle(s,a,y,r,c,edge,depth,tip){
 const point=(u,v)=>{
  const f=(u-.5)*2
  const w=(.197+.027*sin(PI*v))*(1-.978*v**3)
  const h=r+.013+.062*sin(PI*v)+.12*v-.048*f*f
  return [sin(a)*h+cos(a)*w*f,cos(a)*h-sin(a)*w*f+y,.123-v*depth-.036*cos(f*PI)*sin(v*PI)]
 }
 s.grid(density()>.5?10:6,7,(u,v)=>{
  const col=tint(c,tip,.136+.266*sin(u*PI)+.238*sin(v*PI))
  s.point(...point(u,v),col,1)
 },false,false)
 for(const side of [0,1]){
  s.line(Array.from({length:7},(_,j)=>point(side,.245+j*.125)),.013,edge,1,5,[sin(a),cos(a),0],1)
 }
 if(density()>.5)s.line([point(.506,.114),point(.509,.42),point(.5,.902)],.007,tip,0,5)
}
export function lowTail(s,id){
 const hot=id==='Ne',scale=id==='Si'
 const path=hot?[[0,.006,.11,.166],[0,.018,-.309,.142],[.034,.106,-.62,.155],[.06,.373,-.793,.128],[.037,.733,-.658,.103],[-.01,.854,-.373,.067],[-.047,.687,-.244,.003]]:scale?
 [[0,0,.061,.223],[.168,-.062,-.27,.203],[.334,-.179,-.366,.167],[.576,-.294,-.335,.104],[.74,-.336,-.197,.002]]:
 [[0,0,.085,.162],[.187,-.064,-.394,.188],[.563,-.167,-.574,.164],[.883,-.23,-.396,.132],[1.037,-.262,-.062,.096],[1.163,-.271,.267,.062],[1.341,-.279,.483,.003]]
 s.stroke(path,(v,u)=>{
  const side=abs(cos(u*tau)),stripe=sin(v*26)+sin(u*20)
  return hot?tint(tint(0x352948,0xff4743,smooth(.61,.85,side)),0xffdb60,smooth(.924,.994,side)):
   scale?tint(0x767284,0xffefb4,v):tint(tint(0xffb72b,cream,.27+.211*sin(4*u)),0x934427,smooth(1.38,1.94,stripe)*.71)
 },0,[1,0,0],24,5)
 if(scale)for(let i=0;i<3;i++){
  const [x,y,z,r]=path[i+1]
  plume(s,[[x-.19,y+.066,z,r*.68],[x,y+r,z,r],[x+.207,y+r*.91,z+.014,.002]],0x776e7e,white,[0,1,0],1)
 }
}
export function digits(s,id,d,hind,coat){
 if(id==='CuCl2'){
  const direction=hind?-.42:.57
  const at=(u,v)=>{
   const f=(u-.5)*2,w=.186*(1-.68*v*v)
   return [d*(.65*v-.051*f),.17*(1-v)+.039*sin(v*PI),v*direction+f*w]
  }
  s.grid(12,7,(u,v)=>s.point(...at(u,v),tint(0x218585,0x7cedd5,.21+.33*v),1),false,d>0)
  for(const u of [0,.5,1])s.line([at(u,0),at(u,.327),at(u,.633),at(u,1)],.017,0xffc983,1)
  for(const v of [.12,.671,1])s.line([at(0,v),at(.5,v),at(1,v)],.017,0xffc983,1)
 }else if(geckos.has(id)){
  const color=id==='Ne'?0x483044:0xfbb43b
  s.oval(0,.014,0,.107,.078,.119,coat)
  for(let n=-2;n<3;n++){
   const a=.556*n+(hind?.762:.309),x=d*.203*sin(a),z=.232*cos(a)
   s.stroke([[0,.025,.006,.038],[x*.46,.058,z*.48,.041],[x,-.017,z,.024]],fade(color,coat))
   s.oval(x,-.022,z,.041,.032,.044,id==='Ne'?0xd66950:0xffd474)
  }
 }else{
  s.oval(0,.046,0,.157,.13,.199,coat)
  for(let k=-1;k<=1;k++){
   const x=.089*k
   s.stroke([[x,.093,.079,.067],[x,.086,.172,.056],[x,-.006,.241-.016*abs(k),.006]],fade(id==='Si'?ink:honey,id==='Si'?0x695062:white))
  }
 }
}
