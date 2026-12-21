'use strict';
// The field game loop owns time, movement and interactions. Only the visual
// adapter is lazy. Leaving the field while it loads never reinstalls it.
window.trailView=(()=>{
 let air=null,volume=-1
 let stage=null,view=null,ready=false,gen=0,retire=0,fail=false,mode='high',initial=null,lastTone=0
 const models=fieldIds
 const choices={high:'標準3D',low:'軽量3D',flat:'2D'}
 try{mode=localStorage.getItem('atom.field.v1')||mode}catch{}
 if(!Object.hasOwn(choices,mode))mode='high'
 const label=()=>Object.entries(choices).map(([id,name])=>btn('view.'+id,name,id===mode?'major':'','aria-pressed="'+(id===mode)+'"')).join('')
 const status=()=>(fail?'この端末では今、2Dで表示しています。':'')+'全8章で208種を操作できます。戦闘と配合は、登場する全員が対応しているときに3Dで表示します。'
 function stopShot(){
   stage?.stop()
   const dialog=$('researchDialog')
   if(dialog){
    dialog.classList.remove('sampleScene')
    dialog.querySelector('.fieldTalk')?.remove()
   }
   view?.classList.remove('observing')
 }
 function quiet(){
   if(!air)return
   air.src.stop();air.osc.stop();air.gain.disconnect();air=null;volume=-1
 }
 function breeze(){
   const next=snd&&music.se&&ac?.state==='running'&&!document.hidden?(G.wx==='wind'?.064:.035):0
   if(!next){quiet();return}
   if(!air){
     const src=ac.createBufferSource(),osc=ac.createOscillator(),gain=ac.createGain(),cut=ac.createBiquadFilter(),mod=ac.createGain()
     src.buffer=ac.createBuffer(1,ac.sampleRate*3,ac.sampleRate);src.loop=true
     const samples=src.buffer.getChannelData(0)
     for(let i=0,seed=722;i<samples.length;i++){
       seed=seed*16807%2147483647
       samples[i]=seed/1073741824-1
     }
     gain.gain.value=0;cut.type='lowpass';cut.frequency.value=621
     osc.frequency.value=.178;mod.gain.value=313
     osc.connect(mod);mod.connect(cut.frequency);src.connect(cut);cut.connect(gain);gain.connect(music.bus('se'))
     osc.start();src.start();air={gain,src,osc}
   }
   if(next!==volume){volume=next;air.gain.gain.setTargetAtTime(next,ac.currentTime,.24)}
 }
 document.addEventListener('visibilitychange',()=>{if(document.hidden)quiet()})
 function off(){
   quiet()
   ready=false;stopShot()
   view?.classList.remove('inGrass','observing')
   document.body.classList.remove('onTrail');stage?.canvas.remove()
   document.querySelectorAll('.trailMarkers,.trailBadge,.gateAction').forEach(x=>x.remove())
   view=null
 }
 function drop(){
   clearTimeout(retire)
   const old=stage;stage=null
   old?.destroy()
 }
 function fallback(error){
   if(error)console.warn('草原を2D地図で表示します。',error.message)
   const fv=view
   fail=true;off();drop()
   if(fv?.isConnected){$('fm').textContent='3Dを利用できないため2Dで続けます。設定から再度試せます。'}
 }
 function mount(s){
   const ticket=++gen
   clearTimeout(retire);off()
   if(stage)retire=setTimeout(()=>{if(!ready)drop()},30000)
   if(s!=='field'||mode==='flat'||fail||!$('fv'))return
   const lead=party().find(m=>m.u==G.av)||party()[0]
   if(!models.has(lead?.id))return
   const v=view=$('fv')
   const target=mode,rg=region()
   if(stage&&stage.stats.area!==rg)drop()
   const valid=()=>ticket===gen&&v.isConnected&&S==='field'&&rg===region()&&mode===target&&!fail
   function connect(){
    if(!valid())return
    clearTimeout(retire)
    stage.reset(v,lead.id)
    stage.canvas.setAttribute('aria-label',REG[rg][0]+'を進む'+BESTIARY[lead.id].name)
    v.classList.add('inGrass');document.body.classList.add('onTrail')
    v.insertAdjacentHTML('beforeend','<div class="trailBadge"><span>0'+(rg+1)+'</span>'+REG[rg][0]+'</div>')
    ready=true
    stage.frameAt(performance.now(),audio)
   }
   const modelsReady=prepareShapes([lead.id])
   if(stage){
    if(modelsReady)modelsReady.then(connect).catch(e=>{if(valid())fallback(e)})
    else try{connect()}catch(e){fallback(e)}
    return
   }
   if(!initial){
    const picture=new Image()
    picture.src='./assets/dawn.webp'
    initial=Promise.all([import('./clearing.js?v=500'),picture.decode().then(()=>picture)])
   }
   Promise.all([initial,rg?import('./zones.js?v=500'):null,modelsReady]).then(([[mod,picture],zone])=>{
    if(!valid())return
    const canvas=document.createElement('canvas')
    canvas.className='grassWindow';canvas.setAttribute('aria-label','結晶の草原を歩くハクモ')
    const light=mode==='low'
    // High-density phones already sample several pixels per CSS pixel.
    // Avoid a second multisample colour and depth buffer on small screens.
    const dense=window.devicePixelRatio>=1.75&&matchMedia('(pointer:coarse)').matches&&innerWidth<=600
    const gl=canvas.getContext('webgl2',{antialias:!light&&!dense,alpha:false,powerPreference:light?'low-power':'high-performance'})
    if(!gl)throw Error('WebGL 2 unavailable')
    canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();if(stage?.canvas===canvas)fallback(new Error('context lost'))})
    stage=mod.create(canvas,gl,picture,light,zone,rg);connect()
   }).catch(e=>{if(valid()){initial=null;fallback(e)}})
 }
 function audio(event){
   if(!snd||!music.se)return
   if(event==='bell'){lab.chime('rare');return}
   const now=performance.now()
   if(now-lastTone<133)return
   lastTone=now
   if(!ac||ac.state!=='running')return
   if(event==='water'){sfx(558,.076,'sine',.036);sfx(834,.119,'sine',.024);return}
   const ctx=ac,leaf=event==='grass',n=ctx.createBuffer(1,Math.ceil(ctx.sampleRate*(leaf?.11:.067)),ctx.sampleRate)
   const f=n.getChannelData(0)
   let seed=Math.round(now)%321456
   for(let i=0;i<f.length;i++){seed=seed*16807%2147483647;f[i]=(seed/1073741824-1)*Math.pow(1-i/f.length,2)}
   const src=ctx.createBufferSource(),cut=ctx.createBiquadFilter(),vol=ctx.createGain()
   src.buffer=n;cut.type='bandpass';cut.frequency.value=leaf?2264:594;cut.Q.value=leaf?.66:1.4;vol.gain.value=leaf?.095:.152
   src.connect(cut);cut.connect(vol);vol.connect(music.bus('se'));src.start()
   if(!leaf)sfx(136,.055,'sine',.031)
 }
 function tick(t){
   if(!ready)return
   if(!stage?.canvas.isConnected){off();drop();return}
   if(stage.active&&!$('researchDialog')?.open)stopShot()
   breeze()
   if(document.hidden||(!stage.active&&document.querySelector('dialog[open]')))return
   try{
    const needle=$('needle')
    if(needle)needle.style.rotate=stage.yaw+'rad'
    stage.frameAt(t,audio)
   }catch(e){fallback(e)}
 }
 function rotate(ix,iy){
   const a=stage.yaw,c=Math.cos(a),s=Math.sin(a)
   return [c*ix+s*iy,-s*ix+c*iy]
 }
 const inspect=inspectResearch
 inspectResearch=function(){
   const key=regionResearch().points[0].id
   const yes=ready&&S==='field'&&nearPoint()?.id===key&&!document.querySelector('dialog[open]')
   const seen=yes&&researchState().found[key]
   const out=inspect()
   if(yes&&$('researchDialog')?.open&&researchState().found[key]){
    const d=$('researchDialog')
    if(!seen)present(d)
    else d.querySelector('.dialog-close')?.insertAdjacentHTML('beforebegin',btn('look','もう一度'+CAST[region()].name+'と調べる','labwide'))
   }
   return out
 }
 function present(d){
   if(!ready||!d.open||stage.active)return
   const bar=document.querySelector('.fieldbar')
   if(bar)bar.dataset.chapter='第'+(region()+1)+'章　'+chapters[region()][1]
   view.classList.add('observing')
   d.classList.add('sampleScene')
   d.insertAdjacentHTML('beforeend','<section class="fieldTalk"><div><b>'+CAST[region()].role+'　'+CAST[region()].name+'</b><p>'+(region()?CAST[region()].line:'ほら、ここの角。どの粒も、同じ形をしているね。')+'</p></div>'+btn('result','調査記録へ　›')+'</section>')
   d.addEventListener('close',stopShot,{once:true})
   stage.start();d.querySelector('.fieldTalk button').focus({preventScroll:true})
 }
 lab.buttons.look=()=>present($('researchDialog'))
 lab.buttons.result=()=>{stopShot();$('researchDialog')?.querySelector('.dialog-close')?.focus({preventScroll:true})}
 lab.buttons.view=id=>{
   if(!Object.hasOwn(choices,id))return
   off();drop();mode=id;fail=false
   try{localStorage.setItem('atom.field.v1',id)}catch{}
   launch.settings();if(S==='field')mount(S)
 }
 const settings=launch.settings
 launch.settings=function(){
   settings.call(this)
   const el=$('labdlg')
   el.querySelector('header')?.insertAdjacentHTML('afterend','<section class="fieldPrefs"><b>探索・戦闘・配合の表示</b><div>'+label()+'</div><small>'+status()+'</small></section>')
 }
 lab.after.push(mount)
 window.addEventListener('hashchange',()=>{if(location.hash==='#sheet'){++gen;off();drop()}})
 // Encounters call draw3 directly and skip the normal lab.after hook.
 function leave(){if(view||ready)mount('b3')}
 return {tick,rotate,leave,get mode(){return mode},get on(){return ready},get stats(){return ready?stage.stats:null}}
})()
