// Run against a temporary loopback origin. Pass an unpacked earlier release as
// the optional argument to include an update from the previous worker.
const {chromium}=require('playwright')
const assert=require('node:assert/strict')
const path=require('node:path'),fs=require('node:fs'),http=require('node:http')
const live=path.resolve(__dirname,'..')
let root=process.argv[2]?path.resolve(process.argv[2]):live
const server=http.createServer((req,res)=>{
 const key=new URL(req.url,'http://localhost/').pathname.replace(/\/$/,'/index.html')
 if(!/^\/atom-monsters\/(assets\/)?[\w.-]+$/.test(key)){res.writeHead(404);res.end();return}
 fs.readFile(path.join(root,key.slice(15)),(err,data)=>{
  if(err){res.writeHead(404);res.end();return}
  const type=({html:'text/html;charset=utf-8',js:'text/javascript',css:'text/css',webp:'image/webp',png:'image/png',webmanifest:'application/manifest+json'})[key.split('.').pop()]
  res.writeHead(200,{'Content-Type':type||'application/octet-stream','cache-control':'no-cache'})
  res.end(data)
 })
})
;(async()=>{
 await new Promise(ok=>server.listen(0,'127.0.0.1',ok));server.unref()
 const url='http://127.0.0.1:'+server.address().port+'/atom-monsters/'
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH,args:['--enable-unsafe-swiftshader','--use-angle=swiftshader']})
 try{
  const page=await browser.newPage({viewport:{width:390,height:844},hasTouch:true})
  const faults=[]
  page.on('pageerror',err=>faults.push(String(err)))
  page.on('console',msg=>{if(msg.type()==='error')faults.push(msg.text().slice(0,350))})
  await page.addInitScript(()=>{
   const real=window.requestAnimationFrame.bind(window)
   window.requestAnimationFrame=f=>{
    if(f.name==='loop')return 0
    if(f.name==='draw'){window.previewStep=f;return 0}
    return real(f)
   }
   localStorage.setItem('atom.field.v1','low')
   let seed=901
   Math.random=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296)
  })
  const read=f=>page.evaluate(f),click=cmd=>page.evaluate(cmd=>document.querySelector('[data-a="lab:'+cmd+'"]').click(),cmd)
  const on=()=>page.waitForFunction(()=>trailView.on)
  const hill=s=>page.evaluate(s=>{
    document.querySelector('[data-hill="'+s+'"]').click()
    if(s!=='exit')previewStep(performance.now())
  },s)
  await page.goto(url)
  await page.waitForFunction(()=>!!navigator.serviceWorker.controller)
  if(root!==live){
   await click('begin');await click('skip');await on()
   await read(()=>{G.r[0].nick='わた雲';save()})
   const oldCache=(await read(()=>caches.keys())).find(k=>k.startsWith('atom-monsters-shell-'))
   assert.ok(oldCache&&oldCache!=='atom-monsters-shell-520')
   root=live
   await read(async()=>{
     const reg=await navigator.serviceWorker.ready
     const activated=new Promise(ok=>navigator.serviceWorker.addEventListener('controllerchange',()=>ok(true),{once:true}))
     await reg.update()
     return activated
   })
   await page.waitForFunction(async key=>!(await caches.keys()).includes(key),oldCache)
   await page.reload()
   assert.equal(await read(()=>document.querySelector('.app-version').textContent),'LAB 5.2.0')
   assert.equal(await read(()=>G.r[0].nick),'わた雲')
   console.log(oldCache,'retired, save survived')
  }
  const old=await read(()=>localStorage.am1)
  await click('grove')
  await page.waitForFunction(()=>!!window.previewStep)
  await hill('art')
  assert.equal(await read(()=>document.querySelector('.hillImage').hidden),false)
  await hill('solo')
  const ids=await read(()=>[...document.querySelectorAll('.hillRail button')].map(b=>b.dataset.hill.slice(4)))
  assert.equal(new Set(ids).size,208)
  assert.deepEqual(ids,await read(()=>fieldCast))
  for(const id of ids){
    await hill('see-'+id)
    if(id==='Be')await read(()=>prepareShapes(['Be']))
    if(await read(()=>guardians.has(document.querySelector('.hillRail [aria-pressed=true]').dataset.hill.slice(4))))await hill('guard')
    assert.ok(await read(()=>document.querySelector('.hillDialog canvas')?.width>265&&!document.querySelector('.hillModes').hidden))
  }
  await hill('compare')
  await hill('see-Na')
  await hill('guard')
  assert.equal(await read(()=>document.querySelector('.hillStage.compare .sentinel')?.dataset.beast),'Na')
  await hill('next')
  assert.equal(await read(()=>document.querySelector('.hillStage.compare .beast')?.dataset.beast),'Cl')
  assert.ok(await read(()=>document.querySelector('.hillStage canvas').clientWidth>120&&!document.querySelector('.hillPaper').hidden))
  await hill('solo')
  assert.equal(await read(()=>document.querySelector('.hillPaper').hidden),true)
  await hill('see-Cl2')
  assert.equal(await read(()=>document.querySelector('#hillTitle span').textContent),await read(()=>M.Cl2[0]))
  await hill('walk');await hill('pause');await hill('rest');await hill('spin')
  for(const [width,height] of [[320,640],[375,812],[430,932],[1280,850],[390,844]]){
    await page.setViewportSize({width,height})
    assert.equal(await read(()=>{previewStep(performance.now());const e=document.querySelector('.hillDialog');return e.scrollWidth<=e.clientWidth+1}),true,'width '+width)
  }
  await hill('exit')
  assert.equal(await read(()=>localStorage.am1),old)
  console.log('208 models, guardian forms, original, pause, turn, mobile layout and no unlocks')
  if(old)await click('continue')
  else {await click('begin');await click('skip')}
  await on()
  assert.deepEqual(await read(()=>[S,party().map(m=>m.id),G.px,G.py]),['field',['H','H','O'],360,820])
  await read(()=>{
   window.step=(n=1)=>{for(let i=0;i<n;i++)loop(lt0+50);refreshFieldControls()}
   window.jump=(x,y)=>{G.px=x;G.py=y;draw();step(2)}
   window.initial=normalizeSave(saveEnvelope())
   for(const e of E){e.x=621;e.y=762}
   G.inv=Date.now()+100000
   G.bk={'0:m':1}
   researchState().found.mineral=true
   jump(360,493)
  })
  assert.deepEqual(await read(()=>[zsum(),gateOpen(),document.querySelector('.gateAction b').textContent.startsWith('あと 2')]),[10,false,true])
  await page.keyboard.down('w');await read(()=>step(8));await page.keyboard.up('w')
  assert.ok(await read(()=>G.py>=452&&G.py<460))
  await read(()=>{window.li=add('Li',3,0);document.querySelector('.gateAction').click();$('swapIn').value=li.u;$('swapOut').value=party()[1].u;$('swapIn').onchange()})
  assert.match(await read(()=>$('swapResult').textContent),/12.*開通/)
  await click('swap')
  assert.deepEqual(await read(()=>[zsum(),gateOpen(),party().length]),[12,true,3])
  await page.keyboard.down('ArrowUp');await read(()=>step(12));await page.keyboard.up('ArrowUp')
  assert.ok(await read(()=>G.py<410))
  await read(()=>jump(360,271))
  assert.deepEqual(await read(()=>{
    const el=document.querySelectorAll('.trailPin.guard')[1],box=el.getBoundingClientRect()
    return [el.hidden,el.getAnimations().length,Math.abs(box.x+box.width/2-innerWidth/2)<3]
  }),[false,0,true])
  console.log('Gate blocked at 10, preview and swap to 12, walked through')
  for(const id of ids){
   const state=await page.evaluate(id=>{
    const spare=party()[2];spare.id=id;G.av=spare.u
    // Renew per switch. Software WebGL may take over 100s for 208 leaders.
    G.inv=Date.now()+10000
    jump(382,744)
    K.a=1;step(2);delete K.a;step(2)
    return [trailView.stats?.leader,G.px<382,S]
   },id)
   assert.deepEqual(state,[id,true,'field'])
  }
  console.log('All 208 selectable and mobile on original coordinates')
  await read(()=>{installSave(initial);G.av=party()[2].u;G.inv=Date.now()+50000;save();draw();step()})
  await page.waitForFunction(async()=>{
    const keys=await caches.keys(),a=await caches.open(keys.find(k=>k.includes('shell-520')))
    return (await a.keys()).some(k=>k.url.includes('/hill.js?'))&&(await a.keys()).some(k=>k.url.includes('/wildlife.js?'))
  })
  await page.context().setOffline(true);await page.reload()
  await click('continue');await on()
  assert.equal(await read(()=>trailView.stats.leader),'O')
  // No 3D data loaded into this JS context yet. The first observation after
  // going offline must use the geometry saved under the new worker.
  await read(async()=>{
   await prepareShapes(['Co'])
   if(!specimenBook.sheets.has('Co')||specimenBook.sheets.has('CO'))throw Error('Co vs CO')
   const unit=party()[2],before=unit.id
   for(const id of ['Co','CuSO4',before]){
    unit.id=id;draw();loop(lt0+50)
    if(trailView.stats?.leader!==id)throw Error('offline leader '+id)
   }
  })
  await read(()=>{
   G.inv=0;Object.assign(E[0],{id:'Li',x:G.px,y:G.py-20})
   // Pin an ordinary encounter for the offline assertion.
   const roll=Math.random
   try{Math.random=()=>.57;loop(lt0+40)}finally{Math.random=roll}
  })
  assert.deepEqual(await read(()=>[S,B3?.Ep.some(m=>m.id==='Li'),trailView.on,document.body.classList.contains('onTrail')]),['b3',true,false,false])
  await page.waitForFunction(()=>arenaView.on)
  assert.equal(await read(()=>document.querySelectorAll('.clash canvas').length),1)
  console.log('Cached offline resume and wild encounter to the 3D battle')
  assert.deepEqual(faults,[])
 }finally{await browser.close()}
})().catch(err=>{console.error(err);process.exitCode=1})
