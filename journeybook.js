'use strict'
// No gameplay mutations. Navigation is local to this dialog.
;(()=>{
 const companions=['','C','F','Fe','He','H2O','CH4','Ne']
 const dialog=document.createElement('dialog')
 dialog.className='journeyBook'
 dialog.setAttribute('aria-labelledby','journeyTitle')
 document.body.append(dialog)
 const find=q=>dialog.querySelector(q)
 const button=(id,text,aria='')=>'<button type="button" data-book="'+id+'" '+(aria?'aria-label="'+aria+'"':'')+'>'+text+'</button>'
 let index=1,book,play,raf,key=0,last=0,time=0,paused=false,flat=false
 const valid=k=>key===k&&dialog.open
 function drop(){
  ++key;cancelAnimationFrame(raf);play=null;book?.destroy();book=null
 }
 function showCard(){
  const i=index,c=CAST[i]
  find('#journeyTitle').textContent='第'+(i+1)+'章　'+REG[i][0]
  find('.journeyNote').innerHTML=studio.face(i,2)+'<div><small>'+c.role+'　'+c.name+'</small><b>'+chapters[i][1]+'</b><p>'+c.line+'</p></div>'
  for(const b of dialog.querySelectorAll('nav button'))b.setAttribute('aria-pressed',+b.dataset.book===i)
  find('.itinerary').innerHTML=button('see',BESTIARY[companions[i]].name+'を観察　›')+button('next',i===7?'森へ戻る　›':'次の地域　›')
  find('.stopWatch').innerHTML=button('again','もう一度')+button('pause','一時停止')
  time=music.reduce?3.24:0;paused=false;last=0
  if(flat){
   find('.journeyStill').innerHTML=studio.face(i,0)+studio.sprite(companions[i])+'<small>3Dが使えないため、原画を表示中です。</small>'
  }else if(book){
   play=book.mount(i,companions[i])
   play(time,music.reduce)
  }
 }
 function fallback(){
  flat=true;drop();find('canvas').hidden=true
  find('.stopWatch').hidden=true;find('.journeyStill').hidden=false;showCard()
 }
 function turn(now){
  if(!dialog.open||!play)return
  if(!paused&&!document.hidden){
   if(last)time+=Math.min(.115,Math.max(0,now-last)*.001)
   try{play(time,music.reduce)}catch{return fallback()}
  }
  last=now
  raf=requestAnimationFrame(turn)
 }
 async function show(){
  if(dialog.open)return
  index=1;flat=false
  dialog.innerHTML='<header><div><small>調査の旅　／　見学モード</small><h2 id="journeyTitle"></h2></div>'+button('exit','閉じる')+'</header><nav aria-label="見学する章">'+companions.slice(1).map((_,j)=>button(j+1,'0'+(j+2),REG[j+1][0])).join('')+'</nav><div class="journeyShot"><canvas aria-label="案内役と仲間の調査風景"></canvas><div class="journeyStill">景色を読み込んでいます…</div><div class="stopWatch" hidden></div></div><div class="journeyNote"></div><div class="itinerary"></div><small>見学では冒険の記録は変わりません。</small>'
  dialog.showModal()
  showCard()
  const k=++key,img=new Image()
  img.src='./assets/dawn.webp'
  try{
   const [mod]=await Promise.all([import('./zones.js?v=431'),img.decode()])
   if(!valid(k))return
   const canvas=find('canvas'),low=trailView.mode==='low'
   const gl=canvas.getContext('webgl2',{antialias:!low,alpha:false})
   if(!gl)return fallback()
   canvas.addEventListener('webglcontextlost',e=>{if(valid(k)){e.preventDefault();fallback()}})
   book=mod.tour(canvas,gl,img,low)
   showCard();find('.stopWatch').hidden=false;find('.journeyStill').hidden=true
   raf=requestAnimationFrame(turn)
  }catch(e){if(valid(k)){console.warn('見学を原画に切り替えます。',e.stack);fallback()}}
 }
 dialog.addEventListener('click',e=>{
  const b=e.target.closest('[data-book]');if(!b)return
  const action=b.dataset.book
  if(action==='exit'||action==='see'){
   dialog.close()
   if(action==='see')lab.buttons.grove(companions[index])
   return
  }
  if(action==='pause'){
   paused=!paused;b.textContent=paused?'再生':'一時停止';return
  }
  if(action==='next')index=index%7+1
  else if(action!=='again')index=Number(action)
  try{showCard()}catch{fallback()}
 })
 dialog.addEventListener('close',()=>{
  drop();dialog.replaceChildren()
  if(location.hash==='#journey')history.replaceState(null,'',location.pathname+location.search)
 })
 lab.buttons.tour=show
 window.addEventListener('hashchange',()=>{if(location.hash==='#journey')show();else if(dialog.open)dialog.close()})
 if(location.hash==='#journey')window.addEventListener('load',show,{once:true})
})()
