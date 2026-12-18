import {V,Skin,joint,tau,PI,sat,smooth,mix,sin,cos,abs,min,max,ease,release} from './sculpt.js?v=440'
import {frame,meadow,spray,ripple,surge,bank} from './river.js?v=440'
import {scaleFor,flying} from './creatures.js?v=440'

const colors={none:0xffdc6c,water:0x50eaff,fire:0xff782e,oxid:0xff648b,acid:0xb4ec44,base:0xee90ff}
const pulse=(t,a,b)=>sin(PI*sat((t-a)/(b-a)))
const scale=id=>({Al2O3:.898,O3:.876,Pt:.827,N2:.977,Cl2:.923,H2SO4:.794,K:.91,H2:1.02,O2:1.05,Au:.87,Fe:1.06,H2O:.96}[id]||1)*scaleFor(id)
export function arena(canvas,gl,img,low,zone=null,rg=0){
 const view=frame(canvas,gl,img,low)
 const {scene,B,u,project}=view
 meadow(view,false,zone,rg)
 const mist=spray(view,low?82:169),wave=surge(view),wake=[ripple(view),ripple(view),ripple(view)]
 const company=[],slots=[]
 let stamp='',first=true
 function sync(b){
  const key=[...b.Ep,...b.P].map(m=>[m.u,m.id,m.boss].join('.')).join('/')+'|'+b.Ep.length
  if(stamp===key)return
  stamp=key
  for(const a of company){scene.remove(a.model.root);release(a.model.root,B)}
  company.length=0
  for(const [row,enemy] of [[b.Ep,true],[b.P,false]]){
   for(const [i,m] of row.entries()){
    const model=view.actor(m.id,!!m.boss,!!m.boss)
    const idx=company.length
    slots[idx]??=ripple(view)
    company.push({m,i,model,enemy,side:enemy?1:-1,n:row.length,ring:slots[idx],home:V(),dir:0,look:0})
   }
  }
 }
 function place(a,W){
  const {m,i,enemy,n,home}=a,center=i-(n-1)*.5
  const z=enemy?-2.088-.302*abs(center):1.447-.214*abs(center)
  const range=max(1,W/1.15)
  home.set(center*(enemy?2.276:1.754)*range,bank(z),z)
  // Show the ally's face in three-quarter profile while waiting. Turn to
  // track the actual opponent on the approach, without mirroring the model.
  a.restDir=m.id==='K'&&m.boss?-.529:enemy?-.398*center-.105:center>0?-1.025:.89
  if(first)a.dir=a.restDir
  a.factor=scale(m.id)*(enemy?1.014:.899)*(m.boss?(m.id==='K'?1.072:1.185):1)
 }
 function burst(x,y,z,p,color,r=1,n=23){
  for(let i=0;i<n;i++){
   const a=tau*i/n+sin(i*12)*.366,b=p*(.42+.73*((i*47)%37)/37)*r
   mist.put(x+cos(a)*b,y+sin(a)*b-.244*p*p,z+.54*b*cos(9*a),
    (.075+.09*abs(cos(i)))*(1-p),i%3?color:0xfffbea)
  }
 }
 function strand(from,to,p,col,offset=0){
  for(let i=0;i<19;i++){
   const q=p-i*.021
   if(q<0||q>1)continue
   const arc=sin(PI*q)
   mist.put(mix(from.x,to.x,q)+arc*offset,mix(from.y,to.y,q)+.61+.471*arc,
    mix(from.z,to.z,q)+.11*cos(q*9.2)*arc,.196*(1-i/19),i%4?col:0xffffdd)
  }
 }
 function render(b,t,dt,cue,opening,calm,targets){
  const W=view.size()
  if(!W)return
  sync(b)
  const {kind='',p=0,tag='none',from,to,ok,steps}=cue||{}
  const dash=kind==='strike',recoil=kind==='impact',miss=kind==='dodge'
  const ocean=kind==='water',link=kind==='bond',charge=kind==='charge',victory=kind==='won'
  const call=kind==='back',color=colors[tag]||colors.none
  const find=m=>company.find(a=>a.m===m)
  company.forEach(a=>place(a,W))
  const src=find(from),dest=find(to),party=company.filter(a=>!a.enemy&&a.m.hp>0)
  const jump=party.find(a=>['H','H2'].includes(a.m.id)),wing=party.find(a=>['O','O2'].includes(a.m.id))
  const guardian=company.find(a=>a.m.boss)
  const surgeAt=sat((p-.342)/.618),hush=calm?.16:1
  const gust=guardian&&opening<1?pulse(opening,.016,.749):0
  const leap=ocean?pulse(p,.061,.578):0,flap=ocean?pulse(p,.21,.917):0
  const step=link?smooth(.62,.917,p):0
  const push=(dash?smooth(.33,.99,p):recoil?smooth(.946,.04,p):0)*hush
  const fromPt=src?.home,toPt=dest?.home
  const buddy=src||find(b.acting)

  for(const a of company){
   const {m,enemy,model,home,side,ring,factor}=a
   const root=model.root,same=a===src,receives=a===dest
   const leaving=call&&same,fallen=m.hp<=0,retreat=m.fled||m.sc
   root.visible=!retreat
   let run=0,joy=victory&&!enemy&&!fallen?.94:0,notice=m.df?.88:0,rest=fallen?1:0
   let facing=a.restDir,look=0,phase=(t*2.01)%1,roll=0,lean=0,gesture=-1
   const stagger=receives&&recoil?pulse(p,0,.926):0
   const flight=flying(m.id)
   const moving=same&&(dash||recoil)&&dest&&!cue.wave
   root.position.copy(home)
   if(buddy&&buddy!==a&&buddy.enemy===enemy&&b.ph==='run')look=Math.sign(buddy.home.x-home.x)*.633
   if(m.boss&&!fallen){
    const raise=smooth(.302,.847,opening)
    if(m.id==='Na'){
     rest=.94*(1-raise)
     notice=.57*pulse(opening,.26,.76)
     joy+=.567*pulse(opening,.42,1)
    }else joy+=.982*smooth(.075,.394,opening)*smooth(.96,.703,opening)
   }
   if(pressure(m,b))notice=.81
   if(moving){
    const theta=Math.atan2(toPt.x-home.x,toPt.z-home.z)
    const focus=dash?smooth(0,.413,p):smooth(.973,.349,p)
    facing+=Math.atan2(sin(theta-facing),cos(theta-facing))*focus
    const weight=m.id==='Fe'?.19:m.id==='K'?.55:.39
    const back=dash?pulse(p,0,.46):0
    root.position.lerp(toPt,(push-.095*back*hush)*(tag==='none'?weight:.226))
    root.position.y=bank(root.position.z)
    phase=dash?.044+.429*p:.473+.524*p
    run=(dash?smooth(.13,.598,p):smooth(.986,.46,p))*hush
    notice=back;lean=.157*back-.135*push
    if(flight)joy=focus
   }
   if(receives&&recoil){
    root.position.z-=side*.205*stagger*hush
    roll=-.156*stagger*hush;lean=-.224*stagger*hush
    notice=.91*stagger
    if(fallen)rest=smooth(.224,.858,p)
   }
   if(receives&&miss){
    const hop=sin(PI*p)*hush
    root.position.x+=.297*hop*(a.i===2?-1:1);run=hop;phase=p;roll=.28*hop
   }
   if(ocean){
    if(a===jump){
     run=leap;phase=sat((p-.048)/.578);joy=leap
     root.position.z-=.739*leap*hush;facing*=1-.59*leap
    }else if(a===wing){joy=flap;run=flap;root.position.z-=.474*flap*hush}
    else if(enemy){notice=pulse(p,.55,.95);lean=-.124*notice}
    else look=flap*.513
   }
   if(charge&&same){joy=pulse(p,0,.95);notice=1-p;lean=.143*notice}
   if(link){
    if(receives){
     const r=sat((p-.615)/.329)
     run=sin(PI*r)*hush;phase=r
     root.position.z+=(ok?1.194:-.245)*step
     root.position.y=bank(root.position.z)
     root.position.x*=1-step*.461
     facing*=1-step
     notice=(ok?.45:.94)*(1-step*.61)
     joy=ok?smooth(.576,.86,p):0
    }else if(!enemy&&!fallen){
     const i=party.indexOf(a)
     joy=pulse(p,i*.54/party.length,(i+1.45)*.54/party.length)+step*(ok?.59:0)
     look=dest?Math.sign(toPt.x-home.x)*.448:0
    }
   }
   if(leaving){
    run=sin(PI*p);phase=p*2%1;root.position.x+=p*p*6*(a.i===0?-1:1)
   }
   a.look=ease(a.look,look,10,dt)
   a.dir+=Math.atan2(sin(facing-a.dir),cos(facing-a.dir))*(1-Math.exp(-dt*17))
   if(!cue&&b.ph!=='run')a.dir=a.restDir
   root.rotation.set(lean*hush,a.dir,roll)
   root.scale.setScalar(factor)
   const localTime=t+.174*a.i+(enemy?.67:0)
   model.animate({time:localTime,phase,run,joy:min(1,joy),wind:calm?.22:.67+gust*1.97+flap,rest,look:a.look,notice,calm,offer:0,gesture,entry:m.boss&&!calm?opening:0})
   if(stagger&&model.neck)model.neck.rotation.x-=.21*stagger
   const target=targets.has(m),active=b.acting===m||!enemy&&b.ph==='cmd'&&a.i===b.ci
   const locked=b.cmds?.some(c=>c.t===m)&&b.ph==='review'
   const halo=target||locked?0xffc55c:active?0x83fff7:0xffe78b
   ring(home.x,home.y+.032,home.z,(m.boss?1.04:.818)*(1+.027*hush*sin(t*5)),retreat?0:target||active||locked?.93:m.df?.603:m.shiny||m.gl?.496:0,t,halo)
   if(!retreat&&(m.shiny||m.gl))for(let k=0;k<5;k++){
    const s=(t*.54+k/5)%1
    mist.put(home.x+.58*cos(k*4.86),home.y+s*1.6,home.z+.47*sin(k*3),.098*sin(PI*s),0xffef8c)
   }
  }
  if(guardian&&!calm&&opening<1)reveal(mist,guardian,opening)
  first=false
  wave(surgeAt,max(3.37,W*3.04),t,ocean&&!calm?smooth(.02,.24,surgeAt)*smooth(1,.884,surgeAt):0)
  for(let i=0;i<3;i++){
   const p0=ocean?sat((p-.644-i*.034)/.291):0,v=company[i]
   const q=v?.enemy?p0:0
   wake[i](v?.home.x||0,.478,v?.home.z||-2,.13+1.32*q,q>0?1-q:0,t,0xabffff)
  }
  if(src&&dest){
   if(dash)strand(src.model.root.position,toPt,smooth(.317,.987,p),color)
   if(recoil)burst(toPt.x,toPt.y+.72,toPt.z,p,color,cue.strong?1.51:.94)
  }
  if(charge&&src)burst(fromPt.x,fromPt.y+.59,fromPt.z,1-p,color,1.3)
  if(ocean&&jump&&wing){
   const q=smooth(.04,.534,p),l=jump.model.root.position
   for(let i=0;i<(low?31:63);i++){
    const a=i*2.399+t*3,r=(1-q)*(1.48+(i%7)*.19),v=pulse(p,0,.62)
    mist.put(l.x+r*sin(a),l.y+.51+q*.84+cos(a*4)*r*.46,l.z+cos(a)*r,.113*v,0x50fcff)
   }
   strand(l,wing.model.root.position,sat((p-.202)*4)*1.46,0x58ffff)
   if(surgeAt>0&&surgeAt<1)for(let i=0;i<(low?39:89);i++){
    const x=(i*.618034%1)*2-1,a=sin(PI*surgeAt),h=(i*.27+t*1.68)%1
    mist.put(x*3.431,.48+a*(.61+.733*sin(PI*h))*(1-.28*abs(x)),1.33-4.8*surgeAt+x*x+.45*cos(i*2),.118*a,0xabffff)
   }
  }
  if(link&&dest){
   for(const [i,a] of party.entries()){
    const r=sat((p*party.length/.54-i)/1.37)
    if(r>0&&r<1)strand(a.home,dest.model.root.position,1.316*r,0xffea85,.38*Math.sign(a.home.x))
   }
   const c=dest.model.root.position
   for(let i=0;i<32;i++){
    const f=i*tau/32+t*2.26,r=.65+.19*sin(i*5.2+t)
    mist.put(c.x+r*sin(f),c.y+.46+.48*cos(f*2)+i*.017,c.z+r*cos(f),.084*pulse(p,0,.926),ok&&p>.65?0xffdf70:0x8effeb)
   }
   if(ok&&p>.621)burst(c.x,c.y+.74,c.z,sat((p-.621)/.379),0xffdf6b,1.29,39)
  }
  mist.finish()
  const bossBeat=guardian?pulse(opening,0,.979):0
  const focus=calm?0:link?pulse(p,.135,1)*.175:ocean?sin(p*PI)*.067:bossBeat*(guardian?.m.id==='K'?.092:.052)
  const pan=calm?0:link?focus*(toPt?.x||0)*2.31:ocean?-.499*leap:.31*bossBeat
  const aim=link?-.56*focus*5:guardian?-bossBeat*.671*hush:0
  const span=max(5.84,5.88/W)
  u.mood.value=G.wx==='rain'?.57:0
  view.shoot(t,W,span*(1-focus),pan,5.38-.64*focus,12.4,pan*.61,1.40+focus*.79+bossBeat*.076*hush,aim,.83+gust*2.67*hush+flap*.84,.743)
  for(const a of company){
   const {x,y,z}=a.model.root.position
   a.point=project(x,y+.81*a.factor,z)
  }
 }
 function pressure(m,b){return m.boss&&b.turn%((m.boss==='b')?3:4)===0}
 return {render,project:m=>company.find(a=>a.m===m)?.point,stats:view.stats,destroy:view.destroy}
}
// Each sign lives at the guardian's world position. It cannot update the
// battle clock, advance its RNG or affect a target.
function reveal(mist,who,p){
 const {x,y,z}=who.home,id=who.m.id
 const a=sin(PI*p),light=0x96fffc,gold=0xffbd57,flame=0xff6236
 function put(dx,dy,dz,r,c){mist.put(x+dx,y+dy,z+dz,r*a,c)}
 for(let i=0;i<36;i++){
  const f=i/36,d=i%2?1:-1,t=tau*f,k=i%3,u=(f+p)%1,s=.103+.048*sin(i*2.63),r=.552+a*.69
  switch(id){
   case 'K':put(1.47*sin(t),.083+.389*sin(PI*u),.873*cos(t),s,0xe7a6ff);break
   case 'Na':put(r*cos(t),1.251+r*sin(t),-.654+f*.28,s*1.36,gold);break
   case 'CH4':put((i%4>=2?-1:1)*.76+.294*sin(t),.139+.27*u,d*.61+.197*cos(t),.173,0xfff8e5);break
   case 'C2H5OH':put(.926+.175*sin(t)*u,2.285*(1-p*p)+.176*sin(t),.41+.1*cos(t),.118,light);break
   case 'Cl2':put(d*1.236*(1-abs(2*f-1)),.097+2.323*f,-.41,s,0xccff68);break
   case 'F2':put(d*(.432+u*.987),1.328+u*sin(f*PI)+.193*cos(t*2),-.393,s,gold);break
   case 'Al':put(d*u*1.837,.267+1.316*u*a,-.378+.146*cos(t),s,0xe3efff);break
   case 'Fe2O3':put((k-1)*.812+.073*cos(t),.28+u*1.862,-.471,.168*max(0,sin((p-.136*k)*PI*1.644)),flame);break
   case 'NO2':put(d*(.172+r*f),.513+f*.993+.454*sin(2*t),.14*cos(t),s*1.73,0xe88852);break
   case 'O3':put((k-1)*.763+.28*sin(t),2.141+.334*cos(t)-.198*abs(k-1),-.152,.164*max(0,cos(7*p-k*1.5-1.552)),0xc6afff);break
   case 'H2O2':put(d*(1.868*u-.927),.312+1.917*u,.238*sin(t),s,light);break
   case 'H2CO3':put(r*sin(t),1.084+r*cos(t),.19*cos(3*t),s,light);break
   case 'ZnCl2':put(d*.709,.056,3*u-1.43,s,0x8af077);break
   case 'H2SO4':put(1.658*sin(t),2.029+.383*cos(t*4)+.194*a,cos(t)*.711,s,flame);break
   case 'PH3':put((k-1)*.891+.239*cos(t),1.846+.316*sin(t),-.478,.175*(.542+.403*sin(12*p-k*2.05)),gold);break
   case 'Al2O3':put(d*1.632*cos(f*PI*.5),.059+2.541*sin(f*PI*.5),-.68,.138,d<0?0xff7684:0x71d6ff);break
  }
 }
}
