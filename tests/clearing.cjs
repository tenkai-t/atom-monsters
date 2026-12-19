// Chromium GPU integration tests. Uses a disposable local origin and save.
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
  const page=await browser.newPage({viewport:{width:390,height:844},hasTouch:true,serviceWorkers:'block'})
  const faults=[]
  page.on('pageerror',err=>faults.push(String(err)))
  page.on('console',msg=>{if(msg.type()==='error')faults.push(msg.text().slice(0,280))})
  // Deterministic fixtures isolate the field from a random wild encounter.
  await page.addInitScript(()=>{
   const real=window.requestAnimationFrame.bind(window)
   window.requestAnimationFrame=f=>f.name==='loop'?0:real(f)
   let seed=171
   Math.random=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296)
  })
  await page.goto(url)
  const run=f=>page.evaluate(f)
  const on=()=>page.waitForFunction(()=>trailView.on,null,{timeout:30000})
  await run(()=>{document.querySelector('[data-a="lab:begin"]').click();document.querySelector('[data-a="lab:skip"]').click()})
  await on()
  await run(()=>{
   window.stepTest=(n=1)=>{
    for(let i=0;i<n;i++)loop(lt0+50)
    refreshFieldControls()
   }
   for(const e of E)e.y=260
  })
  assert.deepEqual(await run(()=>[S,party().map(a=>a.id),G.px,G.py]),['field',['H','H','O'],360,820])
  for(const [width,height] of [[320,640],[375,812],[430,932],[1280,850],[390,844]]){
   await page.setViewportSize({width,height})
   const info=await run(()=>{
    stepTest()
    const r=document.querySelector('.grassWindow').getBoundingClientRect()
    return [document.body.scrollWidth<=innerWidth+1,r.width>300,r.bottom<=innerHeight,.95<r.width/parseFloat(getComputedStyle($('fv')).width)]
   })
   assert.ok(info.every(Boolean),'layout '+width+' '+info)
  }
  console.log('3D field fits at 320, 375, 390, 430 and desktop')
  const pos=()=>run(()=>[G.px,G.py])
  await page.mouse.move(291,601);await page.mouse.down();await page.mouse.move(285,569)
  await run(()=>stepTest(30));await page.mouse.up()
  assert.ok(await run(()=>!K.jx&&!K.jy&&!K.releaseStick))
  // The ambient channel remains live while the world is paused in settings.
  await run(()=>{sfx(420,1.1,'sine');music.tone(330,1.1,.024);lab.buttons.settings()})
  await run(()=>{for(const k of ['se','bg']){const input=$('vol'+k);input.value=0;input.oninput({target:input})}})
  await page.waitForFunction(()=>['bg','se'].every(k=>music.channels[k]?.gain.value<.002))
  await run(()=>{for(const k of ['se','bg']){const input=$('vol'+k);input.value=k==='bg'?25:65;input.oninput({target:input})}})
  await page.waitForFunction(()=>Math.abs(music.channels.se.gain.value-.65)<.002&&Math.abs(music.channels.bg.gain.value-.25)<.002)
  await run(()=>{lab.buttons.master()})
  await page.waitForFunction(()=>['bg','se'].every(k=>music.channels[k].gain.value<.002))
  await run(()=>{lab.buttons.master();lab.close()})
  console.log('BGM, wind and effect gain controls including mute during a modal OK')
  const at=await pos()
  assert.ok(Math.hypot(at[0]-145,at[1]-710)<78,'arrive via drag '+at)
  await run(()=>stepTest(10))
  assert.deepEqual(await pos(),at,'no motion after release')
  await run(()=>document.querySelector('#fv .research-interact').click())
  assert.deepEqual(await run(()=>[$('researchDialog').classList.contains('sampleScene'),researchCount(),!!researchState().found.mineral]),[true,1,true])
  assert.ok(await run(()=>['.main-nav','.party-mini'].every(s=>getComputedStyle(document.querySelector(s)).visibility==='hidden')))
  await run(()=>{stepTest(11);document.querySelector('.fieldTalk button').click();$('researchDialog').querySelector('.dialog-close').click()})
  await on()
  assert.deepEqual(await pos(),at)
  await run(()=>{stepTest();inspectResearch()})
  assert.deepEqual(await run(()=>[document.querySelectorAll('.fieldTalk').length,researchCount()]),[0,1])
  await run(()=>{document.querySelector('[data-a="lab:look"]').click();stepTest();$('researchDialog').close()})
  await page.waitForFunction(()=>!document.querySelector('.observing'))
  assert.equal(await run(()=>researchCount()),1)
  assert.equal(await run(()=>getComputedStyle(document.querySelector('.main-nav')).visibility),'visible')
  await page.mouse.move(281,536);await page.mouse.down();await page.mouse.move(300,558)
  await run(()=>{lab.buttons.guide();lab.close()})
  await page.mouse.move(305,566)
  assert.ok(await run(()=>!K.jx&&!K.jy&&!K.releaseStick))
  await page.mouse.up()
  console.log('drag, release, inspection, record once, repeat, cancel and interrupted drag')
  await run(()=>{lab.buttons.view('flat');lab.close()})
  assert.equal(await run(()=>trailView.on),false)
  assert.deepEqual(await pos(),at)
  await run(()=>{lab.buttons.view('low');lab.close()});await on()
  assert.deepEqual(await pos(),at)
  await run(()=>{G.av=party()[2].u;draw()});await on()
  assert.equal(await run(()=>trailView.stats.leader),'O')
  assert.deepEqual(await pos(),at)
  await run(()=>{const m=party()[2];m.id='Be';draw()})
  assert.equal(await run(()=>trailView.on),false)
  assert.deepEqual(await pos(),at)
  await run(()=>{party()[2].id='O';G.av=party()[0].u;draw()});await on()
  await run(()=>{save();$('fv').querySelector('canvas.grassWindow').getContext('webgl2').getExtension('WEBGL_lose_context').loseContext()})
  await page.waitForFunction(()=>!trailView.on)
  assert.deepEqual(await pos(),at)
  assert.equal(await run(()=>researchCount()),1)
  await page.reload()
  await run(()=>{document.querySelector('[data-a="lab:continue"]').click()});await on()
  assert.deepEqual(await pos(),at)
  assert.equal(await run(()=>researchCount()),1)
  console.log('flat, low, other leader, context loss and reload OK')
  await page.addInitScript(()=>{
    const get=HTMLCanvasElement.prototype.getContext
    HTMLCanvasElement.prototype.getContext=function(id,...args){return id==='webgl2'?null:get.call(this,id,...args)}
  })
  await page.reload()
  await run(()=>document.querySelector('[data-a="lab:continue"]').click())
  await page.waitForFunction(()=>$('fm').textContent.includes('2D'))
  assert.deepEqual(await pos(),at)
  assert.equal(await run(()=>trailView.on),false)
  await page.keyboard.down('ArrowRight');await run(()=>{loop(lt0+50);loop(lt0+50)});await page.keyboard.up('ArrowRight')
  assert.ok((await pos())[0]>at[0])
  assert.deepEqual(faults,[])
  console.log('No WebGL 2: map and input survive. No page errors.')
 }finally{await browser.close()}
})().catch(err=>{console.error(err);process.exitCode=1})
