'use strict';
// Explicit preview, kept out of the save and the game's movement loop.
;(()=>{
 let list=fieldCast
 const sections=[
  ['all','すべて',fieldCast],['base','基本の仲間',fieldCast.slice(0,62)],
  ['survey','遠隔調査',fieldCast.slice(62,157)],
  ...observatory.sites.map(([name],i)=>['site'+i,name,observatory.ids(i)]),
  ['compounds','組成模型',fieldCast.slice(157)]
 ]
 const collection=key=>sections.find(a=>a[0]===key)||sections[0]
 const routes={'#grove':'all','#survey':'survey','#compounds':'compounds'}
 // Links from the comparison sheet can open a single species without
 // changing the save. Do not normalise the case of a chemical identifier.
 const routeKey=()=>location.hash.split('/')[0]
 const root=document.createElement('dialog')
 root.className='hillDialog';root.setAttribute('aria-labelledby','hillTitle')
 document.body.append(root)
 let request=0,scene=null,raf=0,state=null,redraw=null,observer=null
 function finish(){
   ++request;cancelAnimationFrame(raf);raf=0;scene?.destroy();scene=null
   observer?.disconnect();observer=redraw=null
   root.replaceChildren()
   if(routes[routeKey()])history.replaceState(null,'',location.pathname+location.search)
 }
 root.addEventListener('close',finish)
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)redraw?.()})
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
  q('.hillModes').innerHTML=choice('group','みんな','aria-pressed="'+(!art&&!id)+'"')+choice('solo','1体ずつ','aria-pressed="'+(!!id&&!art)+'"')+choice('art','原画','aria-pressed="'+!!art+'"')
  const rail=q('.hillRail')
  q('.hillTip').textContent=id?(guard?BESTIARY[id].entry.replace(/。$/,''):BESTIARY[id].move)+'。横になぞって回してみよう。':art?'ミオとネム、ハクモ、リチル、丘の上のナトレオ。':'リチルが結晶を差し出すと、丘の上に風が吹くよ。'
  q('.hillSearch').hidden=q('.hillArrows').hidden=rail.hidden=!id
  q('.hillSearch select').value=state.section
  const paper=q('.hillPaper')
  paper.hidden=!art||!id
  paper.innerHTML=art&&id?studio.sprite(id,({walk:'a',rest:'k',greet:'j'})[action],guard):''
  if(state.fallback)q('.hillTip').textContent='3Dを表示できないため原画を開きました。冒険は2D地図でも続けられます。'
  else if(art&&id)q('.hillTip').textContent='「1体ずつ」で、同じ仲間の3Dに戻れるよ。'
  q('.hillActions').hidden=!!art&&!id
  q('.hillActions').classList.toggle('paperActions',!!art)
  q('.hillActions').innerHTML=(id?['idle','walk','greet','rest'].map((a,j)=>choice(a,['待機','移動','しぐさ','休息'][j],'aria-pressed="'+(action===a)+'"')).join('')+
   choice('spin','回転','aria-pressed="'+spin+'"')+(guardians.has(id)?choice('guard',guard?'いつもの姿':'守り手'): ''):'')+choice('pause',pause?'▶ 再生':'Ⅱ 停止')
  if(id){
   if(!rail.childNodes.length)rail.innerHTML=list.map(v=>choice('see-'+v,studio.sprite(v)+'<span>'+BESTIARY[v].name+'</span>')).join('')
   for(const item of rail.children)item.setAttribute('aria-pressed',item.dataset.hill==='see-'+id)
   const current=rail.children[i]
   rail.scrollLeft=current.offsetLeft-rail.offsetLeft+current.offsetWidth*.5-rail.clientWidth*.5
  }
  q('.hillImage').hidden=!art||!!id
  q('canvas').hidden=!!art
  for(const v of q('.hillActions').children)v.disabled=art&&['pause','spin'].includes(v.dataset.hill)
  q('canvas').setAttribute('aria-label',id?BESTIARY[id].name+'の3Dモデル':'結晶を差し出すリチルと仲間たち')
  q('.hillStage').classList.toggle('solo',!!id)
  redraw?.()
 }
 function change(section,id){
  const rail=root.querySelector('.hillRail')
  list=collection(section)[2]
  state.section=section
  if(!list.includes(id))id=list[0]
  Object.assign(state,{id,guard:false,angle:-.417})
  rail.replaceChildren()
  renderControls()
 }
 function search(){
  const input=root.querySelector('input')
  const text=input.value.trim().normalize('NFKC')
  const label=root.querySelector('.hillResult')
  label.hidden=true
  if(!text)return
  // A complete formula has priority everywhere. A partial, folded formula
  // must be unambiguous before navigating, particularly for Co and CO.
  const norm=t=>t.normalize('NFKC').toLowerCase()
  const matches=fieldCast.filter(k=>[k,M[k][0],M[k][1],BESTIARY[k].name].some(v=>norm(v).includes(norm(text))))
  const hit=fieldCast.find(k=>k===text)||fieldCast.find(k=>M[k][0]===text||M[k][1]===text||BESTIARY[k].name===text)
  if(!hit&&matches.length!==1){
   label.hidden=false
   label.textContent=matches.length?matches.length+'件　'+matches.slice(0,5).join('・')+(matches.length>5?' …':''):'一致する仲間がいません'
   return
  }
  const id=hit||matches[0]
  change(list.includes(id)?state.section:'all',id)
  input.value=''
  input.blur()
 }
 async function show(id='',section='all'){
  if(root.open)return
  const ticket=++request
  list=collection(section)[2]
  state={section,id:list.includes(id)?id:'',angle:id?-.406:0,guard:false,action:'idle',spin:false,pause:false,art:false,calm:music.reduce}
  root.innerHTML='<header><div><span class="hillNumber"></span><h2 id="hillTitle"></h2></div>'+choice('exit','×','aria-label="閉じる"')+'</header>'+
    '<div class="hillModes"></div><form hidden class="hillSearch"><select aria-label="観測地と種類">'+sections.map(([key,label,entries])=>'<option value="'+key+'">'+label+'（'+entries.length+'）</option>').join('')+'</select><input aria-label="仲間を探す" placeholder="名前・記号・式" autocomplete="off" autocapitalize="off" spellcheck="false" type="search"><button type="submit">探す</button><output hidden class="hillResult"></output></form><div class="hillStage"><canvas tabindex="0"></canvas><img hidden alt="結晶の草原の原画" class="hillImage" src="./assets/crystal-clearing.webp"><div class="hillPaper" hidden></div><div class="hillArrows">'+choice('prev','‹','aria-label="前の仲間"')+choice('next','›','aria-label="次の仲間"')+'</div><p role="status">草原を読み込んでいます…</p></div>'+
    '<div class="hillActions"></div><div class="hillRail"></div><p class="hillTip"></p>'
  const form=root.querySelector('form')
  form.onsubmit=e=>{e.preventDefault();search()}
  form.oninput=()=>{form.querySelector('output').hidden=true}
  form.querySelector('select').onchange=e=>{
   form.querySelector('input').value=''
   change(e.target.value,state.id)
  }
  root.showModal();renderControls()
  const canvas=root.querySelector('canvas'),status=root.querySelector('[role=status]')
  const valid=()=>ticket===request&&root.open
  const fail=()=>{
   if(!valid())return
   cancelAnimationFrame(raf);scene?.destroy();scene=null
   state.art=true;renderControls();root.querySelector('.hillModes').hidden=true
   status.remove();state.fallback=true
   root.querySelector('.hillTip').textContent='3Dを表示できないため原画を開きました。冒険は2D地図でも続けられます。'
  }
  let drag=null,pending=false
  // When paused, closed, or looking at art, don't poll layout every
  // vsync. Coalesce drags and resize events into a single next draw.
  redraw=()=>{
   if(!raf&&!pending&&valid()&&scene&&!state.art&&!state.fallback&&!document.hidden)raf=requestAnimationFrame(draw)
  }
  observer=new ResizeObserver(redraw)
  observer.observe(canvas)
  canvas.onpointerdown=e=>{
    drag=[e.clientX,state.angle];canvas.setPointerCapture(e.pointerId)
    if(state.spin){state.spin=false;renderControls()}
  }
  canvas.onpointerup=canvas.onpointercancel=canvas.onlostpointercapture=()=>drag=null
  canvas.onpointermove=e=>{
   if(!drag)return
   const a=drag[1]+(e.clientX-drag[0])*(state.id?6.283:1.74)/canvas.clientWidth
   state.angle=state.id?a:Math.max(-.82,Math.min(.82,a))
   redraw()
  }
  canvas.onkeydown=e=>{
   if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();state.spin=false;state.angle+=(e.key==='ArrowLeft'?-1:1)*.32;if(!state.id)state.angle=Math.max(-.82,Math.min(.82,state.angle));renderControls()}
  }
  canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();fail()})
  function draw(t){
   if(!valid()||state.fallback)return
   raf=0
   if(!state.art&&newShapes.has(state.id)&&!specimenBook){
    status.textContent='仲間を読み込んでいます…'
    status.hidden=false
    pending=true
    prepareShapes([state.id]).then(()=>{pending=false;if(valid())draw(performance.now())},()=>{
     pending=false
     if(!valid())return
     if(newShapes.has(state.id)){
      state.art=true;renderControls()
      root.querySelector('.hillTip').textContent='3Dが未取得です。通信できるときに「1体ずつ」を選んでね。'
     }
     draw(performance.now())
    })
    return
   }
   if(!state.art&&!document.hidden){
    try{scene.frame(t,state)}catch(e){console.warn(e);fail();return}
   }
   status.hidden=true
   if(!state.pause)redraw()
  }
  try{
    const low=localStorage.getItem('atom.field.v1')==='low'
    const image=new Image();image.src='./assets/dawn.webp'
    const [mod]=await Promise.all([import('./hill.js?v=470'),image.decode(),prepareShapes([state.id])])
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
    let id=cmd==='art'?state.id:cmd==='solo'?state.id||list[0]:cmd==='prev'?list[(i+list.length-1)%list.length]:cmd==='next'?list[(i+1)%list.length]:cmd.startsWith('see-')?cmd.slice(4):''
    Object.assign(state,{id,angle:id?-.417:0,guard:id===state.id&&state.guard,art:cmd==='art'||state.art&&!!id&&cmd!=='solo',action:id?state.action:'idle',spin:!!id&&state.spin})
   }else if(['pause','spin','guard'].includes(cmd)){
    state[cmd]=!state[cmd];if(cmd==='spin')state.pause=false
   }else{state.action=cmd;state.pause=false}
   if(root.querySelector('.hillModes').hidden)state.art=true
   renderControls()
   root.querySelector('[data-hill="'+cmd+'"]')?.focus({preventScroll:true})
 }
 lab.buttons.grove=id=>{lab.close();show(id)}

 function route(){
  const section=routes[routeKey()]
  if(!section){if(root.open)root.close();return}
  const requested=location.hash.split('/')[1],ids=collection(section)[2]
  const id=ids.includes(requested)?requested:section==='all'?'':ids[0]
  if(!root.open)return show(id,section)
  change(section,id)
  if(!id){state.id='';renderControls()}
 }
 window.addEventListener('hashchange',route)
 if(routes[routeKey()])window.addEventListener('load',route,{once:true})
})()
