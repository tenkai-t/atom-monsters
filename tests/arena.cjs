// Disposable saves. Compare real command queues with a stepped presentation clock.
const {chromium}=require('playwright')
const assert=require('node:assert/strict')
const path=require('node:path'),fs=require('node:fs'),http=require('node:http')
const server=http.createServer((req,res)=>{
 const key=new URL(req.url,'http://localhost/').pathname.replace(/\/$/,'/index.html')
 if(!/^\/atom-monsters\/(assets\/)?[\w.-]+$/.test(key)){res.writeHead(404);res.end();return}
 fs.readFile(path.join(__dirname,'..',key.slice(15)),(err,data)=>{
  if(err){res.writeHead(404);res.end();return}
  const type=({html:'text/html;charset=utf-8',js:'text/javascript',css:'text/css',webp:'image/webp',png:'image/png',webmanifest:'application/manifest+json'})[key.split('.').pop()]
  res.writeHead(200,{'Content-Type':type||'application/octet-stream'})
  res.end(data)
 })
})
;(async()=>{
 await new Promise(ok=>server.listen(0,'127.0.0.1',ok));server.unref()
 const url='http://127.0.0.1:'+server.address().port+'/atom-monsters/'
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH,args:['--enable-unsafe-swiftshader','--use-angle=swiftshader']})
 try{
  const page=await browser.newPage({viewport:{width:390,height:844},hasTouch:true,isMobile:true,serviceWorkers:'block'})
  const faults=[]
  page.on('pageerror',err=>faults.push(String(err)))
  page.on('console',m=>{if(m.type()==='error')faults.push(m.text().slice(0,240))})
  page.setDefaultTimeout(60000)
  await page.addInitScript(()=>{
   let seed=9359
   Math.random=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296)
   localStorage.setItem('atom.field.v1','flat')
   const raf=requestAnimationFrame.bind(window),later=setTimeout.bind(window)
   window.elapsed=750
   performance.now=()=>elapsed
   window.requestAnimationFrame=f=>{
    if(f.name==='loop')return 0
    if(f.name==='arenaTick'){window.stepArena=f;return 0}
    if(f.name==='tick'){window.stepSpring=f;return 0}
    return raf(f)
   }
   window.setTimeout=(f,t,...a)=>{
    if(f.name==='finishShot')return 0
    if(typeof B3!=='undefined'&&B3&&battleBusy&&t<=1200&&typeof f==='function'){
     queueMicrotask(()=>f(...a));return 0
    }
    return later(f,t,...a)
   }
  })
  const read=f=>page.evaluate(f)
  await page.goto(url)
  await read(()=>{
   lab.buttons.begin();lab.buttons.skip()
   window.snapshots={}
   window.startCase=(kind,speed,low)=>{
    const data=normalizeSave(JSON.parse(snapshots[kind]))
    installSave(data)
    if(trailView.mode!==(low?'low':'flat')){lab.buttons.view(low?'low':'flat');lab.close()}
    G.fastFx=!speed;G.battleSpeed=speed||1
    draw3()
   }
   for(const kind of ['na','water','strike','loss','join','miss']){
    B3=null;newG()
    if(kind==='loss')for(const m of G.r.slice(1))m.p=0
    fight(kind==='na'?{id:'Na',boss:'b',lv:6}:{id:'Li',lv:kind==='loss'?55:1,quest:true})
    B3.rngState=kind==='join'?3350:kind==='miss'?24:4628569
    if(kind==='loss')for(const m of B3.P)m.hp=1
    if(kind==='na'||kind==='water')B3.gg=100
    if(['water','strike'].includes(kind))B3.Ep[0].hp=1
    snapshots[kind]=JSON.stringify(saveEnvelope())
   }
  })
  async function run(kind,speed,low){
   await page.evaluate(([k,n,lo])=>startCase(k,n,lo),[kind,speed,low])
   if(low)await page.waitForFunction(()=>arenaView.on)
   const result=await page.evaluate(async kind=>{
    const shots=new Set(),b=B3
    if(['join','miss'].includes(kind))HD.bond()
    else{
     tac('c');cm(b.gg===100?'ult':'atk')
     while(b.ph==='cmd')cm('df')
    }
    if(b.ph!=='review')throw Error('no review '+kind)
    const pending=HD.bstart();HD.bstart()
    let frames=0,delay=0
    for(;battleBusy&&delay<8000;delay++){
     if(arenaView.stats?.cue){
      shots.add(arenaView.stats.cue)
      stepArena(elapsed+=125)
      frames++
     }
     await Promise.resolve()
    }
    if(battleBusy)throw Error('stuck '+kind)
    await pending
    const game={state:S,turn:B3?.turn,gg:b.gg,rng:b.rngState,gold:G.g,it:G.it,misses:G.misses,
     player:G.r.map(m=>[m.u,m.id,m.lv,m.hp,m.mp,m.xp,m.friend,m.method,m.iv]),
     opponent:b.Ep.map(m=>[m.id,m.hp,m.st,!!m.sc]),sp:b.sp,mp:b.mp,bond:!!b.bonded}
    return {game,frames,shots:[...shots]}
   },kind)
   return result
  }
  for(const kind of ['join','miss','strike','water','loss','na']){
   const base=await run(kind,0,false)
   if(kind==='join')assert.equal(base.game.bond,true)
   if(kind==='miss')assert.equal(base.game.bond,false)
   if(kind==='loss'){
    assert.equal(base.game.state,'field')
    assert.ok(base.game.opponent[0][1]>0)
    assert.equal(base.game.gold,0)
   }
   if(['strike','water'].includes(kind))assert.ok(base.game.gold>0)
   const frames=[]
   for(const speed of [1,2,3,0]){
    const result=await run(kind,speed,['water','join','strike'].includes(kind))
    assert.deepEqual(result.game,base.game)
    if(result.frames&&speed)assert.ok(result.shots.includes(({water:'water',join:'bond',strike:'strike'})[kind]))
    frames.push(result.frames)
   }
   if(['water','join','strike'].includes(kind))assert.ok(frames[0]>frames[1]&&frames[1]>frames[2]&&frames[2]>0&&!frames[3])
   console.log(kind,frames,base.game.gold,base.game.bond,base.game.opponent)
  }
  await read(()=>startCase('na',1,true))
  await page.waitForFunction(()=>arenaView.on)
  await read(()=>{
   B3.Ep[0].id='Au';B3.Ep[0].hp=mx(B3.Ep[0])
   tac('c');cm('atk')
  })
  for(const [width,height] of [[320,640],[375,812],[390,844],[430,932],[1280,850]]){
   await page.setViewportSize({width,height})
   assert.deepEqual(await read(()=>{
    stepArena(elapsed+=100)
    const buttons=[...document.querySelectorAll('.aimAt')]
    const hit=buttons.map(e=>{const r=e.getBoundingClientRect();return document.elementFromPoint(r.x+r.width/2,r.y+r.height/2)===e})
    const bar=[...document.querySelectorAll('.combatBar button')]
    const fits=bar.length===3&&bar.every(b=>b.getBoundingClientRect().right<=innerWidth)
    return [!!document.querySelector('.rareRule')&&fits&&document.documentElement.scrollWidth<=innerWidth,...hit,document.querySelectorAll('.ring .lab-values').length]
   }),[true,true,true,true,6])
   // Exercise the widest monster names and chemical formulae in a live enemy
   // slot. Swap text only and restore it before the battle proceeds.
   assert.deepEqual(await read(()=>{
    const row=document.querySelector('.ring .row3 .u')
    const label=row.querySelector('.shortName'),text=label.firstElementChild
    const formula=label.querySelector('.unitFormula'),hp=row.querySelector('.hb'),values=row.querySelector('.lab-values')
    const old=[text.textContent,formula.textContent],errors=[]
    for(const id of fieldCast){
     text.textContent=(guardians.has(id)?'★ ':'')+BESTIARY[id].name
     formula.textContent=M[id][1]
     const r=row.getBoundingClientRect(),z=hp.getBoundingClientRect()
     const ok=[text,formula].every(el=>{
      const b=el.getBoundingClientRect()
      return el.scrollWidth<=el.clientWidth+1&&b.left>=r.left&&b.right<=r.right&&b.bottom<=z.top+.1
     })
     const aligned=!CSS.supports('grid-template-rows:subgrid')||[...row.parentNode.querySelectorAll('.hb')].every(bar=>Math.abs(bar.getBoundingClientRect().top-z.top)<1)
     if(!ok||!aligned||z.bottom>values.getBoundingClientRect().top||label.scrollHeight>label.clientHeight+1)errors.push(id)
    }
    text.textContent=old[0];formula.textContent=old[1]
    return errors
   }),[],'names, formulae and HP at '+width)
  }
  await read(()=>document.querySelector('.aimAt[data-a="tgt:1"]').click())
  assert.equal(await read(()=>B3.cmds[0].t.id),'Na')
  const before=await read(()=>JSON.stringify(packBattle(B3)))
  await read(()=>document.querySelector('.battleSun').getContext('webgl2').getExtension('WEBGL_lose_context').loseContext())
  await page.waitForFunction(()=>!arenaView.on)
  assert.equal(await read(()=>JSON.stringify(packBattle(B3))),before)
  assert.equal(await read(()=>document.querySelectorAll('.bf:not(.ring) .u').length),6)
  console.log('5 viewports, all 208 names, formulae and HP labels, 3D taps, context loss and unchanged state OK')
  await read(()=>{startCase('na',1,true);B3.Ep[0].id='Be';B3.Ep[0].boss='m';draw3()})
  assert.equal(await read(()=>arenaView.on),false)
  await read(()=>{B3=null;newG();nv('fuse');F.s=['O2','H2','H2'].map(id=>add(id,3,0).u);forge.review();lab.buttons.confirmFuse();lab.buttons.confirmFuse()})
  await page.waitForSelector('.birthSky')
  const numbers=await read(()=>{
   const kids=G.r.filter(m=>m.id==='H2O')
   if(!kids.every(m=>m.parents.map(a=>a[0]).join()==='O2,H2,H2'))throw Error('wrong parents')
   document.querySelector('.springSkip').click();stepSpring(elapsed+=60)
   document.querySelector('.springSkip').click();stepSpring(elapsed+=60)
   return kids.map(m=>unitName(m))
  })
  assert.equal(numbers.length,2)
  await page.locator('.bornEntry').first().click()
  for(const n of numbers)assert.ok((await page.locator('#labdlg').innerText()).includes(n))
  assert.equal(await read(()=>G.r.filter(m=>m.id==='H2O').length),2)
  const saved=await read(()=>{lab.buttons.homeTitle();return localStorage.am1})
  await page.goto(url+'?check=1#water')
  // The init script selects 2D on reload. The sample is still read-only.
  await page.waitForSelector('.waterBirth')
  assert.equal(await read(()=>localStorage.am1),saved)
  assert.deepEqual(faults,[])
  console.log('invalid guardian, two UIDs, parents, skipped and replayed animation, no sample rewards OK')
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
