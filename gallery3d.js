'use strict';
// Explicit preview, kept out of the save and the game's movement loop.
;(()=>{
 // The guide alternates left-facing profiles and front-facing pairs.
 const pose={
  H:0.72, O:0.508, H2O:0.48, Li:-0.843, Na:-0.869, Cl:0.89, K:-.842, Fe:-0.977, H2:0.0, O2:0.0, NaCl:-0.414, Au:0.56,
  He:0.09, C:-0.352, N:0.034, F:-0.57, Ne:-.935, Mg:-0.237, Al:0.072, Si:-0.899, P:-0.47, S:-.874, Ca:-0.547, Cu:-.828,
  Zn:-0.825, CO2:0.232, NH3:-0.096, CH4:-0.12, Fe2O3:-0.782, NaOH:-0.425, C2H4:-0.614, C2H5OH:-0.636, DME:0.44, MgO:-0.447, SiO2:-0.395, H2S:-0.953,
  SO2:0.034, CaO:-0.607, KCl:-0.719, CuO:-.843, N2:0.0, Cl2:0.0, CuCl2:-.754, CO:-0.444, CH3OH:-0.302, F2:-0.227, LiF:0.0, Al2O3:-0.383,
  ZnO:.793, PH3:0.0, HF:0.62, ZnCl2:-0.574, H2CO3:-0.77, SO3:0.152, H2SO4:0.21, NO:-0.166, NO2:0.064, H2O2:0.946, O3:-0.436, HCl:0.426,
  Ag:-0.66, Pt:-0.622, Be:-0.62, B:-0.997, Ar:-.648, Sc:-0.74, Ti:-0.698, V:-0.387, Cr:-0.665, Mn:0.523, Co:0.647, Ni:-0.182,
  Ga:-0.163, Ge:-0.543, As:-0.719, Se:-0.18, Br:-0.422, Kr:0.0, Rb:0.931, Sr:-1.081, Y:-0.756, Zr:-0.744, Nb:-0.64, Mo:0.078,
  Tc:-0.683, Ru:-0.994, Rh:-0.14, Pd:-0.03, Cd:-0.442, In:-0.887, Sn:-0.346, Sb:-0.414, Te:-0.911, I:-0.958, Xe:-0.855, Cs:-0.47,
  Ba:-1.012, La:-0.111, Ce:0.373, Pr:0.24, Nd:-0.12, Pm:0.532, Sm:0.382, Eu:0.13, Gd:-0.631, Tb:0.022, Dy:0.694, Ho:-0.92,
  Er:-0.908, Tm:-1.004, Yb:0.533, Lu:-0.319, Hf:-0.054, Ta:-0.566, W:-0.045, Re:-0.765, Os:-0.745, Ir:-0.988, Hg:-0.384, Tl:-0.119,
  Pb:-0.48, Bi:-0.637, Po:0.914, At:-0.528, Rn:-0.882, Fr:-0.186, Ra:-0.188, Ac:-0.578, Th:-0.476, Pa:-0.765, U:-0.274, Np:-0.57,
  Pu:-0.833, Am:-0.818, Cm:-0.387, Bk:-0.18, Cf:0.291, Es:0.027, Fm:-0.492, Md:-0.085, No:0.42, Lr:0.337, Rf:-0.711, Db:-0.31,
  Sg:-0.872, Bh:-0.393, Hs:0.17, Mt:0.0, Ds:0.099, Rg:-0.541, Cn:-0.56, Nh:-0.538, Fl:-0.316, Mc:-0.118, Lv:0.806, Ts:-0.764,
  Og:-0.689, LiCl:-0.334, MgCl2:-0.483, CaCl2:-0.358, AlCl3:-0.726, FeCl2:-0.755, FeCl3:-0.39, AgCl:-0.446, NaF:-0.757, KF:-0.298, MgF2:0.094, CaF2:-0.364,
  ZnF2:-0.668, CuF2:-0.492, AlF3:0.189, FeF2:-0.225, FeF3:-0.742, AgF:0.051, Li2O:-0.51, Na2O:-0.329, K2O:-0.899, Cu2O:-0.73, FeO:-0.72, Ag2O:-0.534,
  Li2S:-0.593, Na2S:0.27, K2S:-0.496, MgS:-0.52, CaS:-0.472, ZnS:-0.852, CuS:-0.933, Cu2S:-0.012, Al2S3:-0.713, FeS:-0.776, Ag2S:-0.693, Li2CO3:0.084,
  Na2CO3:-0.57, K2CO3:0.803, MgCO3:0.417, CaCO3:-0.628, ZnCO3:0.413, FeCO3:0.738, Ag2CO3:-0.596, Li2SO4:0.283, Na2SO4:-0.475, K2SO4:0.472, MgSO4:0.262, CaSO4:0.362,
  ZnSO4:-0.409, CuSO4:-0.712, FeSO4:0.416, Ag2SO4:-0.563
 }
 const guardianPose={K:-.961,Na:-.923,CH4:-.166,C2H5OH:-.435,Cl2:0,F2:-.195,Al:0,Fe2O3:-.64,NO2:0,O3:-.248,H2O2:1.255,H2CO3:-.261,ZnCl2:0,H2SO4:.238,PH3:0,Al2O3:-.177}
 const angleFor=(id,guard=false)=>id?((guard?guardianPose[id]:pose[id])??-.417):0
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
  q('.hillModes').innerHTML=choice('group','みんな','aria-pressed="'+(!art&&!id)+'"')+choice('solo','1体ずつ','aria-pressed="'+(!!id&&!art&&!state.compare)+'"')+choice('art','原画','aria-pressed="'+!!art+'"')+(id?choice('compare','見比べる','aria-pressed="'+!!state.compare+'"'):'')
  const rail=q('.hillRail')
  q('.hillTip').textContent=id?(guard?BESTIARY[id].entry.replace(/。$/,''):BESTIARY[id].move)+'。横になぞって回してみよう。':art?'ミオとネム、ハクモ、リチル、丘の上のナトレオ。':'リチルが結晶を差し出すと、丘の上に風が吹くよ。'
  q('.hillSearch').hidden=q('.hillArrows').hidden=rail.hidden=!id
  q('.hillSearch select').value=state.section
  const paper=q('.hillPaper')
  const compare=state.compare&&id&&!art
  q('.hillStage').classList.toggle('compare',!!compare)
  if(compare)q('.hillTip').textContent='左が原画、右が3D。右側を横になぞって回せるよ。'
  paper.hidden=!(art||compare)||!id
  paper.innerHTML=(art||compare)&&id?studio.sprite(id,({walk:'a',rest:'k',greet:'j'})[action],guard):''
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
 function change(section,id,guard=false){
  const rail=root.querySelector('.hillRail')
  list=collection(section)[2]
  state.section=section
  if(!list.includes(id))id=list[0]
  Object.assign(state,{id,guard,angle:angleFor(id,guard)})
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
 async function show(id='',section='all',compare=false,guard=false){
  if(root.open)return
  const ticket=++request
  list=collection(section)[2]
  state={section,compare,id:list.includes(id)?id:'',angle:angleFor(id,guard),guard,action:'idle',spin:false,pause:false,art:false,calm:music.reduce}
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
   state.compare=false;state.art=true;renderControls();root.querySelector('.hillModes').hidden=true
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
      state.compare=false;state.art=true;renderControls()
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
    const [mod]=await Promise.all([import('./hill.js?v=540'),image.decode(),prepareShapes([state.id])])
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
   if(cmd==='compare'){
    state.compare=!state.compare
    state.art=false
    if(state.compare){state.angle=angleFor(state.id,state.guard);state.spin=false}
   }else if(cmd==='group'||cmd==='art'||cmd==='solo'||cmd==='prev'||cmd==='next'||cmd.startsWith('see-')){
    if(['solo','group','art'].includes(cmd))state.compare=false
    let id=cmd==='art'?state.id:cmd==='solo'?state.id||list[0]:cmd==='prev'?list[(i+list.length-1)%list.length]:cmd==='next'?list[(i+1)%list.length]:cmd.startsWith('see-')?cmd.slice(4):''
    Object.assign(state,{id,angle:angleFor(id,id===state.id&&state.guard),guard:id===state.id&&state.guard,art:cmd==='art'||state.art&&!!id&&cmd!=='solo',action:id?state.action:'idle',spin:!!id&&state.spin})
   }else if(['pause','spin','guard'].includes(cmd)){
    state[cmd]=!state[cmd];if(cmd==='spin')state.pause=false
    if(cmd==='guard'&&state.compare&&!state.spin)state.angle=angleFor(state.id,state.guard)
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
  const compare=!!id&&location.hash.split('/')[2]==='compare'
  const guard=compare&&location.hash.split('/')[3]==='guard'&&guardians.has(id)
  if(!root.open)return show(id,section,compare,guard)
  state.compare=compare&&!state.fallback
  if(state.compare)state.art=false
  change(section,id,guard)
  if(!id){state.id='';renderControls()}
 }
 window.addEventListener('hashchange',route)
 if(routes[routeKey()])window.addEventListener('load',route,{once:true})
})()
