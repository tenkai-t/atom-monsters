'use strict';
// Explicit preview, kept out of the save and the game's movement loop.
;(()=>{
 const list=fieldCast
 const root=document.createElement('dialog')
 root.className='hillDialog';root.setAttribute('aria-labelledby','hillTitle')
 document.body.append(root)
 let request=0,scene=null,raf=0,state=null
 function finish(){
   ++request;cancelAnimationFrame(raf);scene?.destroy();scene=null
   root.replaceChildren()
   if(location.hash==='#grove')history.replaceState(null,'',location.pathname+location.search)
 }
 root.addEventListener('close',finish)
 function choice(a,text,extra=''){return '<button type="button" data-hill="'+a+'" '+extra+'>'+text+'</button>'}
 function renderControls(){
  const {id,guard,action,spin,pause,art}=state
  const q=x=>root.querySelector(x),i=list.indexOf(id)
  const title=q('#hillTitle')
  title.textContent=id?BESTIARY[id].name:'結晶の草原'
  if(id){
    const substance=document.createElement('span')
    substance.textContent=M[id][0]
    title.append('　',substance)
  }
  q('.hillNumber').textContent=i<0?'第1章　アルカリ平原':(i+1)+' / '+list.length+'　'+(guard?'守り手':M[id][1])
  q('.hillModes').innerHTML=choice('group','みんな','aria-pressed="'+(!art&&!id)+'"')+choice('solo','1体ずつ','aria-pressed="'+!!id+'"')+choice('art','原画','aria-pressed="'+!!art+'"')
  const rail=q('.hillRail')
  q('.hillTip').textContent=id?(guard?BESTIARY[id].entry.replace(/。$/,''):BESTIARY[id].move)+'。横になぞって回してみよう。':art?'ミオとネム、ハクモ、リチル、丘の上のナトレオ。':'リチルが結晶を差し出すと、丘の上に風が吹くよ。'
  q('.hillArrows').hidden=rail.hidden=!id
  q('.hillActions').hidden=!!art
  q('.hillActions').innerHTML=(id?['idle','walk','greet','rest'].map((a,j)=>choice(a,['待機','移動','しぐさ','休息'][j],'aria-pressed="'+(action===a)+'"')).join('')+
   choice('spin','回転','aria-pressed="'+spin+'"')+(guardians.has(id)?choice('guard',guard?'いつもの姿':'守り手'): ''):'')+choice('pause',pause?'▶ 再生':'Ⅱ 停止')
  if(id){
   if(!rail.childNodes.length)rail.innerHTML=list.map(v=>choice('see-'+v,studio.sprite(v)+'<span>'+BESTIARY[v].name+'</span>')).join('')
   for(const item of rail.children)item.setAttribute('aria-pressed',item.dataset.hill==='see-'+id)
   const current=rail.children[i]
   rail.scrollLeft=current.offsetLeft-rail.offsetLeft+current.offsetWidth*.5-rail.clientWidth*.5
  }
  q('.hillImage').hidden=!art
  q('canvas').hidden=!!art
  q('canvas').setAttribute('aria-label',id?BESTIARY[id].name+'の3Dモデル':'結晶を差し出すリチルと仲間たち')
  q('.hillStage').classList.toggle('solo',!!id)
 }
 async function show(id=''){
  if(root.open)return
  const ticket=++request
  state={id:list.includes(id)?id:'',angle:id?-.406:0,guard:false,action:'idle',spin:false,pause:false,art:false,calm:music.reduce}
  root.innerHTML='<header><div><span class="hillNumber"></span><h2 id="hillTitle"></h2></div>'+choice('exit','×','aria-label="閉じる"')+'</header>'+
    '<div class="hillModes"></div><div class="hillStage"><canvas tabindex="0"></canvas><img hidden alt="結晶の草原の原画" class="hillImage" src="./assets/crystal-clearing.webp"><div class="hillArrows">'+choice('prev','‹','aria-label="前の仲間"')+choice('next','›','aria-label="次の仲間"')+'</div><p role="status">草原を読み込んでいます…</p></div>'+
    '<div class="hillActions"></div><div class="hillRail"></div><p class="hillTip"></p>'
  root.showModal();renderControls()
  const canvas=root.querySelector('canvas'),status=root.querySelector('[role=status]')
  const valid=()=>ticket===request&&root.open
  const fail=()=>{
   if(!valid())return
   cancelAnimationFrame(raf);scene?.destroy();scene=null
   state.art=true;state.id='';renderControls();root.querySelector('.hillModes').hidden=true
   status.remove()
   root.querySelector('.hillTip').textContent='3Dを表示できないため原画を開きました。冒険は2D地図でも続けられます。'
  }
  let drag=null,still=''
  canvas.onpointerdown=e=>{
    drag=[e.clientX,state.angle];canvas.setPointerCapture(e.pointerId)
    if(state.spin){state.spin=false;renderControls()}
  }
  canvas.onpointerup=canvas.onpointercancel=canvas.onlostpointercapture=()=>drag=null
  canvas.onpointermove=e=>{
   if(!drag)return
   const a=drag[1]+(e.clientX-drag[0])*(state.id?6.283:1.74)/canvas.clientWidth
   state.angle=state.id?a:Math.max(-.82,Math.min(.82,a))
  }
  canvas.onkeydown=e=>{
   if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();state.spin=false;state.angle+=(e.key==='ArrowLeft'?-1:1)*.32;if(!state.id)state.angle=Math.max(-.82,Math.min(.82,state.angle));renderControls()}
  }
  canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();fail()})
  function draw(t){
   if(!valid())return
   const key=state.pause?[state.id,state.action,state.angle,state.guard,state.art,canvas.clientWidth,canvas.clientHeight].join(':'):''
   if(!state.art&&!document.hidden&&(!key||key!==still)){
    try{scene.frame(t,state)}catch(e){console.warn(e);fail();return}
   }
   still=key
   status.hidden=true
   raf=requestAnimationFrame(draw)
  }
  try{
    const low=localStorage.getItem('atom.field.v1')==='low'
    const image=new Image();image.src='./assets/dawn.webp'
    const [mod]=await Promise.all([import('./hill.js?v=431'),image.decode()])
    if(!valid())return
    const gl=canvas.getContext('webgl2',{alpha:false,antialias:!low})
    if(!gl)return fail()
    scene=mod.portrait(canvas,gl,image,low);draw(performance.now())
  }catch(e){console.warn(e);fail()}
 }
 root.onclick=e=>{
   const cmd=e.target.closest('[data-hill]')?.dataset.hill
   if(!cmd)return
   if(cmd==='exit')return root.close()
   const i=list.indexOf(state.id)
   if(cmd==='group'||cmd==='art'||cmd==='solo'||cmd==='prev'||cmd==='next'||cmd.startsWith('see-')){
    let id=cmd==='solo'?state.id||'H':cmd==='prev'?list[(i+list.length-1)%list.length]:cmd==='next'?list[(i+1)%list.length]:cmd.startsWith('see-')?cmd.slice(4):''
    Object.assign(state,{id,angle:id?-.417:0,guard:false,art:cmd==='art',action:id?state.action:'idle',spin:!!id&&state.spin})
   }else if(['pause','spin','guard'].includes(cmd)){
    state[cmd]=!state[cmd];if(cmd==='spin')state.pause=false
   }else{state.action=cmd;state.pause=false}
   renderControls()
   root.querySelector('[data-hill="'+cmd+'"]')?.focus({preventScroll:true})
 }
 lab.buttons.grove=id=>{lab.close();show(id)}
 window.addEventListener('hashchange',()=>{if(location.hash==='#grove')show();else if(root.open)root.close()})
 if(location.hash==='#grove')window.addEventListener('load',()=>show(),{once:true})
})()
