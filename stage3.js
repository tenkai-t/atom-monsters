'use strict'
// The state of a shot never enters a save. The engine supplies every actor,
// target, outcome and registered child. It also owns the only action queue.
window.arenaView=(()=>{
 const supported=fieldIds
 let panorama=null,current=null,delivery=null
 const mode=()=>window.trailView?.mode||'high'
 function picture(){
  if(!panorama){
    const img=new Image();img.src='./assets/dawn.webp'
    panorama=img.decode().then(()=>img).catch(err=>{panorama=null;throw err})
  }
  return panorama
 }
 function screen(cls,label){
  const canvas=document.createElement('canvas')
  canvas.className=cls;canvas.setAttribute('aria-label',label);canvas.setAttribute('role','img')
  return canvas
 }
 function context(canvas,low){
  const gl=canvas.getContext('webgl2',{alpha:false,antialias:!low,powerPreference:low?'low-power':'high-performance'})
  if(!gl)throw Error('WebGL 2')
  return gl
 }
 function endCue(s){
  const c=s?.cue
  if(!c)return
  clearTimeout(c.timer);s.cue=null
  s.caption.hidden=s.damage.hidden=true
  c.done(true)
 }
 function exit(s=current){
  if(!s||s!==current)return
  current=null
  cancelAnimationFrame(s.raf);endCue(s)
  s.holder.remove()
  document.body.classList.remove('inArena')
  document.querySelector('.bf.ring')?.classList.remove('ring')
  s.view?.destroy()
 }
 function fail(s,error){
  if(s!==current)return
  console.warn('戦闘はイラストで続けます。',error?.message)
  disabled.add(s.b);exit(s)
 }
 const disabled=new WeakSet()
 function decorate(s){
  const {b,holder}=s,box=document.querySelector('.bf')
  if(!box||B3!==b||S!=='b3')return exit(s)
  document.body.classList.add('inArena')
  box.classList.add('ring')
  const rows=box.querySelectorAll('.row3')
  rows[0].after(holder)
  s.targets.clear()
  holder.querySelectorAll('.aimAt').forEach(e=>e.remove())
  s.buttons=[]
  for(const [j,team] of [b.Ep,b.P].entries()){
   rows[j].style.setProperty('--n',team.length)
   for(let i=0;i<team.length;i++){
    const m=team[i],slot=EL(m)
    if(!slot)continue
    if(!slot.querySelector('.shortName')){
     const name=document.createElement('b')
     name.className='shortName'
     const who=document.createElement('span'),formula=document.createElement('span')
     who.textContent=(m.boss?'★ ':m.shiny?'✦ ':'')+(m.nick||BESTIARY[m.id].name)
     formula.className='unitFormula'
     formula.textContent=M[m.id][1]
     name.append(who,' ',formula)
     const level=document.createElement('span')
     level.className='rankOf'
     level.textContent='Lv'+m.lv+(m.e?'':'　#'+String(m.u).padStart(3,'0'))
     slot.prepend(name,level)
    }
    if(slot.dataset.a){
     const button=document.createElement('button')
     button.type='button';button.className='aimAt'
     button.dataset.a=slot.dataset.a
     button.setAttribute('aria-label',(m.nick||BESTIARY[m.id].name)+'を選ぶ '+(i+1))
     holder.append(button);s.buttons.push([button,m]);s.targets.add(m)
    }
   }
  }
  if(b.ph!=='tac'||b.turn>1)s.opening=1
 }
 function put(el,x,y){
  el.style.left=x.toFixed(1)+'px';el.style.top=y.toFixed(1)+'px'
 }
 function update(s,t){
  const d=Math.min(.127,Math.max(0,(t-s.last)/1000))
  s.time+=d;s.last=t
  const calm=music.reduce
  s.opening=calm||G.fastFx?1:Math.min(1,s.opening+d*(G.battleSpeed||1)/1.76)
  const c=s.cue
  if(c)c.p=G.fastFx?1:Math.min(1,c.p+d*1000*(G.battleSpeed||1)/c.duration)
  s.view.render(s.b,s.time,d,c,s.opening,calm,s.targets)
  for(const [btn,m] of s.buttons){
   const point=s.view.project(m);if(point)put(btn,...point)
  }
  if(!c)return
  const p=c.p
  if(c.kind==='impact'||c.kind==='dodge'){
   const at=s.view.project(c.to)
   if(at){
    const h=s.canvas.clientHeight,w=s.canvas.clientWidth
    const shift=c.to.boss?.135:0
    const x=at[0]+shift*w
    put(s.damage,Math.max(40,Math.min(w-40,x)),Math.max(29,at[1]-h*(c.to.boss?.159:.141)-(calm?0:18*p)))
    s.damage.style.opacity=String(Math.min(1,(1-p)*5))
   }
  }
  if(c.kind==='water'){
   if(p>.12&&c.beat<1){sfx(669,.18,'sine');c.beat=1}
   if(p>.35&&c.beat<2){sfx(995,.21,'sine');sfx(333,.39,'triangle',.024);c.beat=2}
   if(p>.65&&c.beat<3){tsfx('water');c.beat=3}
  }else if(c.kind==='bond'){
   const n=c.steps.length-1,x=Math.min(n,p/.54*n),i=Math.min(n-1,Math.floor(x))
   const a=c.steps[i],b=c.steps[i+1]
   const value=Math.round(100*(a.c+(b.c-a.c)*(x-i)))
   if(i>c.beat){c.beat=i;sfx(b.crit?1220:500+80*i,.126,'sine')}
   if(p>=.626&&c.beat<n){c.beat=n;sfx(c.ok?880:233,.31,'sine')}
   s.caption.textContent=p<.54?b.n+(b.crit?'の会心！':'のボンド　')+value+'%':p<.626?'判定中…　'+value+'%':c.ok?'ボンド成功！　'+BESTIARY[c.to.id].name:'ボンド失敗…'
  }
  if(p>=1)endCue(s)
 }
 function loop(s,t){
  if(current!==s)return
  if(B3!==s.b||S!=='b3'||!s.canvas.isConnected)return exit(s)
  try{
   if(!document.hidden)update(s,t)
   else s.last=t
   s.raf=requestAnimationFrame(function arenaTick(now){loop(s,now)})
  }catch(err){fail(s,err)}
 }
 async function open(s){
  try{
   const rg=s.b.ref?.origin??region()
   const [mod,img,zone]=await Promise.all([import('./arena.js?v=460'),picture(),rg?import('./zones.js?v=460'):null,prepareShapes([...s.b.P,...s.b.Ep].map(m=>m.id))])
   if(current!==s||B3!==s.b||S!=='b3')return exit(s)
   const low=mode()==='low'
   const gl=context(s.canvas,low)
   s.canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();fail(s,new Error('context lost'))})
   s.view=mod.arena(s.canvas,gl,img,low,zone,rg)
   decorate(s);s.last=performance.now()
   loop(s,s.last)
  }catch(err){fail(s,err)}
 }
 function show(b){
  if(current?.b!==b)exit()
  if(mode()==='flat'||disabled.has(b)||b.Ep.length>3||b.P.length>3||
    [...b.Ep,...b.P].some(m=>!supported.has(m.id)||m.boss&&!guardians.has(m.id)))return exit()
  if(current){
    if(current.view)try{decorate(current)}catch(e){fail(current,e)}
    return
  }
  const canvas=screen('battleSun','奥に相手、手前にあなたの仲間')
  const holder=document.createElement('div'),caption=document.createElement('b'),damage=document.createElement('b')
  holder.className='clash';caption.className='clashTitle';damage.className='impactPoints'
  caption.hidden=damage.hidden=true
  caption.setAttribute('role','status')
  holder.append(canvas,caption,damage)
  const s=current={b,holder,canvas,caption,damage,buttons:[],targets:new Set(),time:0,opening:0}
  open(s)
 }
 function play(kind,duration,data={}){
  const s=current
  if(!s?.view||s.b!==B3||G.fastFx||document.hidden)return false
  endCue(s);s.opening=1
  return new Promise(done=>{
    const c=s.cue={...data,kind,p:0,duration,done,beat:-1}
    s.last=performance.now()
    if(data.label){
      s.caption.textContent=data.label;s.caption.hidden=false
    }
    if(kind==='impact'||kind==='dodge'){
      s.damage.textContent=kind==='dodge'?'回避':(data.strong?'✦ ':'')+data.value
      s.damage.hidden=false;s.damage.style.opacity='0'
    }
    // A suspended GPU must not stall the battle when the tab wakes.
    c.timer=setTimeout(function finishShot(){if(s.cue===c)endCue(s)},duration*2+1800)
  })
 }
 function clearBirth(s=delivery){
  if(!s||delivery!==s)return
  delivery=null;cancelAnimationFrame(s.raf)
  s.view?.destroy();s.container.classList.remove('born');s.host.remove()
 }
 async function birth(parents,kids,preview=false){
  clearBirth()
  if(mode()==='flat'||(!preview&&G.quickFx)||![...parents,...kids].every(m=>supported.has(m.id)))return
  const d=$('labdlg'),container=d?.querySelector('.fusionShow')
  if(!container||!d.open)return
  const water=kids.length===2&&kids.every(m=>m.id==='H2O')&&parents.length===3&&parents.filter(m=>m.id==='H2').length===2&&parents.some(m=>m.id==='O2')
  const host=document.createElement('section')
  host.className='spring'
  const canvas=screen('birthSky',kids.map(m=>BESTIARY[m.id].name+(m.u?' #'+m.u:'')).join('、')+'の誕生')
  const note=document.createElement('p'),skip=document.createElement('button')
  note.className='springNote';skip.className='springSkip';skip.textContent='結果へ　›'
  const labels=document.createElement('div');labels.className='atomLights'
  host.append(canvas,labels,note,skip)
  const s=delivery={container,host}
  const valid=()=>delivery===s&&d.open&&container.isConnected
  try{
   const [mod,img]=await Promise.all([import('./birth.js?v=460'),picture(),prepareShapes([...parents,...kids].map(m=>m.id))])
   if(!valid())return clearBirth(s)
   const low=mode()==='low',gl=context(canvas,low)
   canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();clearBirth(s)})
   s.view=mod.nursery(canvas,gl,img,low,parents,kids,water,labels)
   container.before(host);container.classList.add('born')
   let t=0,prev=performance.now()
   function restart(){
    t=music.reduce||t<s.view.length?s.view.length:0
    prev=performance.now()
   }
   skip.onclick=restart
   function tick(now){
    if(!valid())return clearBirth(s)
    try{
     if(!document.hidden){
      t+=Math.min(.126,(now-prev)*.001)
      if(music.reduce)t=Math.max(t,s.view.length)
      const line=s.view.render(t,music.reduce)
      if(note.textContent!==line)note.textContent=line
      const label=t<s.view.length?'結果へ　›':'もう一度'
      if(skip.textContent!==label)skip.textContent=label
      skip.hidden=music.reduce
     }
     prev=now;s.raf=requestAnimationFrame(tick)
    }catch(err){console.warn(err);clearBirth(s)}
   }
   tick(prev)
  }catch(err){console.warn('配合結果はイラストで表示します。',err.message);clearBirth(s)}
 }
 lab.after.push(s=>{if(s!=='b3')exit()})
 window.addEventListener('hashchange',()=>{if(location.hash==='#sheet'){exit();clearBirth()}})
 document.addEventListener('visibilitychange',()=>{if(document.hidden)endCue(current)})
 document.addEventListener('close',e=>{if(e.target.id==='labdlg'&&delivery&&(!e.target.open||!delivery.container.isConnected))clearBirth()},true)
 return {show,play,birth,skip(){endCue(current)},get on(){return !!current?.view},
  get stats(){return current?.view?{...current.view.stats(),cue:current.cue?.kind,p:current.cue?.p,opening:current.opening}:null}}
})()

// This read-only deep link shares the real sequence without entering an adventure.
function visitSpring(){
 if(location.hash==='#water'&&S==='title'){
  forge.sample()
  lab.onClose=()=>{if(location.hash==='#water')history.replaceState(null,'',location.pathname+location.search)}
 }
}
window.addEventListener('hashchange',visitSpring)
if(location.hash==='#water')window.addEventListener('load',visitSpring,{once:true})
