// The nursery takes the actual result of forge.commit. It can't award units.
import {T,Skin,tau,PI,sin,cos,sat,abs,min,max,mix,smooth} from './sculpt.js?v=490'
import {frame,meadow,spray,ripple} from './river.js?v=490'
const pulse=(t,a,b)=>sin(PI*sat((t-a)/(b-a)))
function lake(view){
 const s=new Skin()
 s.grid(3,2,(u,v)=>s.point(13.56*(u-.5),-.018,10.9*(.5-v),0xffffff,0,u,v))
 const m=new T.ShaderMaterial({side:T.DoubleSide,uniforms:{clock:view.u.clock},
  vertexShader:`varying vec2 world;
   void main(){world=position.xz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
  fragmentShader:`varying vec2 world;uniform float clock;
   void main(){
    vec2 p=world;float t=clock;
    float bend=.034*sin(9.*p.x+t*2.2)+.08*cos(3.9*p.x+1.74*t+3.*p.y)+.074*sin(2.57*p.x-3.62*p.y);
    p.y+=bend;
    float shore=length(p*vec2(.72,.83));
    float h=clamp(.52-.145*p.y,0.,1.);
    vec3 water=mix(vec3(.043,.36,.55),vec3(.33,.89,.90),h);
    water=mix(water,vec3(.75,1.,.91),.61*smoothstep(2.97,4.24,shore));
    float sparkle=sin(27.*p.y+t*1.35+sin(4.*p.x))+cos(13.*p.x-8.*p.y+.7*t)+sin(4.*p.x+15.*p.y-1.26*t);
    float ripple=smoothstep(1.66,2.79,sparkle);
    water+=.46*ripple+.067*sin(12.*p.y+2.6*p.x+.82*t);
    float sky=exp(-pow(abs(p.x+1.64*bend+.47*sin(p.y)),2.)*1.55);
    water=mix(water,vec3(1.,.96,.78),(.12+.24*ripple)*sky*h);
    gl_FragColor=vec4(water,1.);
   }`})
 s.put(view.scene,m)
}

export function nursery(canvas,gl,img,low,parents,kids,water,labels){
 const view=frame(canvas,gl,img,low)
 meadow(view,true);lake(view)
 const sprayFX=spray(view,low?84:175)
 const old=parents.map((m,i)=>({model:view.actor(m.id),ring:ripple(view),n:i-(parents.length-1)/2}))
 const young=kids.map((m,i)=>({model:view.actor(m.id,false,true),ring:ripple(view),wake:ripple(view),n:i-(kids.length-1)/2}))
 // Sort only the paths of the six lights. The two inherited parent records
 // remain in the order in which the player chose the three materials.
 const lights=[]
 if(water){
  let pair=0
  for(const [i,m] of parents.entries()){
   const oxygen=m.id==='O2',side=pair*2-1
   for(const d of [-1,1]){
    const el=document.createElement('b')
    el.textContent=oxygen?'O':'H';el.className=oxygen?'oxygen':'hydrogen'
    labels.append(el)
    const dir=oxygen?d:side
    lights.push({el,oxygen,d,from:(i-1)*2.19+.414*d,to:dir*1.483+(oxygen?0:.615*d),dir})
   }
   if(!oxygen)pair++
  }
 }
 const lines=lights.filter(f=>!f.oxygen).map(f=>{
  const el=document.createElement('i')
  labels.prepend(el)
  return {from:lights.indexOf(f),to:lights.findIndex(g=>g.oxygen&&g.dir===f.dir),el}
 })
 const length=water?7.83:4.85
 function render(time,calm){
  const W=view.size()
  if(!W)return ''
  const t=calm?length:time,sky=water?4.34:1.52
  const rise=sky+.24,move=smooth(1.25,2.17,t)
  const close=smooth(sky-.4,sky+1.51,t)
  const span=mix(max(4.12,(water?7.16:max(5.33,2.55*parents.length))/W),max(3.63,(water?5.36:max(3.74,2.539*kids.length))/W),close)
  const focus=water?pulse(t,5.69,7.69):0
  const turn=.53*pulse(t,sky-.46,sky+2.72)
  const angle=water?-.063*pulse(t,5.87,6.72)+.056*pulse(t,6.72,7.67):0
  for(const [i,{model,n,ring}] of old.entries()){
   const {root}=model
   const a=smooth(1.41,2.28,t)
   const x=n*(water?2.19:2.48),z=-.35+.42*abs(n)
   root.visible=a<1
   root.position.set(x,-.085-2.34*a,z)
   root.rotation.y=-.299*n
   root.scale.setScalar(water?.865:old.length>2?.822:.952)
   if(root.visible)model.animate({time:t+.26*i,joy:.59*pulse(t,.18,1.73),phase:i*.11,look:-.32*n,wind:.35,notice:move})
   ring(x,.019,z,.93+move*.23+.054*sin(t*5+i),.86*(1-a),t,0xe0fff4)
   if(!water&&t<2.3)for(let j=0;j<26;j++){
    const a=j*2.38+t*4.24,p=smooth(.43,2.28,t),r=.722*(1-p)
    sprayFX.put(x*(1-p)+r*sin(a),.62+(j/16+.241*cos(a))*sin(PI*p),r*cos(a),.146*sin(PI*p),j%3?0xffdf67:0xfffdff)
   }
  }
  const out=smooth(sky-.04,sky+.48,t)
  const lightPositions=[]
  for(const [i,f] of lights.entries()){
   const up=smooth(.64+.059*i,1.67+.039*i,t)
   const k=smooth(1.86+i*.047,3.26+i*.071,t)
   const arc=sin(k*PI)
   const x=mix(f.from,f.to,k)+f.d*.229*arc
   const y=mix(.83,2.31,up)+(f.oxygen?.288:-.21)*k
      +(f.oxygen?.673:-.36)*arc+.043*sin(t*3+i)-out*3.19
   const z=.24+arc*(f.oxygen?-.61:.39)
   const a=up*(1-out)
   lightPositions.push([x,y,z,a])
   if(a>.02)for(let j=0;j<(low?4:8);j++){
    const b=t*3.42+j*2.399,r=.165+.122*sin(5*t-j*.82)
    sprayFX.put(x+sin(b)*r,y+cos(b)*r,z+.18*sin(b*2),a*(.074+.039*cos(j+7*t)),f.oxygen?0xffb28a:0x8cffe2)
   }
  }
  for(const [i,{model,n,ring,wake}] of young.entries()){
   const {root}=model,age=t-rise-i*.548
   const show=smooth(0,.656,age)
   const jump=pulse(age,.217,1.07)
   const flip=pulse(age,.184,1.142)
   const x=n*2.276,z=.116+.216*jump
   root.visible=age>0
   root.scale.setScalar(water?1.017:young.length>1?.914:1.15)
   root.position.set(x,-.113-3.084*(1-show)+.324*jump,z)
   root.rotation.set(-.168*jump,-.657*n-(i?.574:-.166)*flip+.041*sin(2.4*t+i),.075*jump)
   if(root.visible)model.animate({time:t+.34*i,phase:sat(age/.97),run:.406*jump,wind:.29,joy:jump*.884+.38*pulse(age,1.28,1.89),
    notice:.39*pulse(age,1.06,1.66),turn:i?-.98*flip:.36*flip,look:-n*.25,calm})
   const r=sat((age+.082)/1.249)
   ring(x,.012,.12,.069+1.45*r,.891*sin(PI*r),t,0xfffdd7)
   wake(x,.009,.112,.761+.071*sin(t*3.838+i),.8*show,t,0xacffff)
   if(age>.18&&age<1.56)for(let j=0;j<(low?21:44);j++){
    const q=sat((age-.181-j%6*.03)/(.74+.367*sin(j*5.31))),a=j*2.399
    const range=(.221+q*(.588+.57*(j%4)/3))
    const h=4*q*(1-q)*(.42+1.417*abs(cos(a)))
    sprayFX.put(x+range*sin(a)+(i?.405*q:0),h,z+range*cos(a),.116*sin(PI*q),j%3?0xb7fff7:0xffffff)
   }
   if(water){
    const shine=pulse(t,i?6.73:5.96,i?7.57:6.82)
    if(i===0)for(const d of [-1,1])sprayFX.put(x+d*.58,1.529,.371,.215*shine,0xcaffec)
    else sprayFX.put(x,1.82,.32,.281*shine,0xffcd75)
   }
  }
  if(!low&&!calm)for(let j=0;j<24;j++){
   const f=(t*.15+j*.618)%1
   sprayFX.put(3.67*sin(j*2.49+.25*f),f*3.67,-.87+1.81*cos(j),.063*sin(PI*f),0xfff1ad)
  }
  sprayFX.finish()
  view.shoot(time,W,span-.17*focus,turn+angle,3.16-.61*close,9.79,angle,1.347+.388*pulse(t,1.21,4.98)-.381*close,0,.554,.694)
  for(const [i,{el}] of lights.entries()){
   const [x,y,z,a]=lightPositions[i]
   el.hidden=a<.018
   if(el.hidden)continue
   const [px,py]=view.project(x,y,z)
   el.style.transform='translate('+px.toFixed(2)+'px,'+py.toFixed(2)+'px) translate(-50%,-50%) scale('+a.toFixed(3)+')'
  }
  for(const {from,to,el} of lines){
   const alpha=smooth(3.46,3.68,t)*(1-out)
   el.hidden=alpha<.01
   if(el.hidden)continue
   const at=i=>view.project(...lightPositions[i])
   const [x,y]=at(from),[u,v]=at(to)
   el.style.transform='translate('+x+'px,'+y+'px) rotate('+Math.atan2(v-y,u-x)+'rad)'
   el.style.width=Math.hypot(v-y,u-x)+'px'
   el.style.opacity=alpha
  }
  if(!water)return t<2.14?'ふたつの光が 重なっていく…':'新しい仲間が 生まれたよ！'
  if(t<1.359)return 'ハクモペア 2組 と オキュリオ 1組'
  if(t<3.47)return t<2.19?'H が4つ、O が2つ':'光の組み合わせが 変わるよ'
  if(t<4.66)return 'H・O・H が 2組 できた！'
  if(t<5.38)return '水面から 顔を出したのは…'
  if(t<6.04)return 'もう1体、しっぽで水をはじいた！'
  if(t<6.814)return 'ハクモゆずりの ミント色の耳先'
  if(t<7.64)return 'オキュゆずりの 赤い冠羽'
  return 'ミナモが 2体、生まれたよ！'
 }
 return {length,render,destroy:view.destroy}
}
