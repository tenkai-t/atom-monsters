const {chromium}=require('playwright')
const assert=require('node:assert/strict')
const path=require('node:path'),fs=require('node:fs'),http=require('node:http')
const server=http.createServer((req,res)=>{
 const key=new URL(req.url,'http://localhost/').pathname.replace(/\/$/,'/index.html')
 if(!/^\/atom-monsters\/(assets\/|docs\/|docs\/compare470\/)?[\w.-]+$/.test(key)){res.writeHead(404);res.end();return}
 fs.readFile(path.join(__dirname,'..',key.slice(15)),(err,data)=>{
  if(err){res.writeHead(404);res.end();return}
  const type=({html:'text/html;charset=utf-8',js:'text/javascript',css:'text/css',webp:'image/webp',csv:'text/csv;charset=utf-8',png:'image/png',webmanifest:'application/manifest+json'})[key.split('.').pop()]
  res.writeHead(200,{'Content-Type':type||'application/octet-stream'})
  res.end(data)
 })
})
// Check the optional online comparison independently of the game cache.
;(async()=>{
 await new Promise(ok=>server.listen(0,'127.0.0.1',ok));server.unref()
 const base='http://127.0.0.1:'+server.address().port+'/atom-monsters/'
 const b=await chromium.launch({executablePath:process.env.CHROMIUM_PATH,args:['--enable-unsafe-swiftshader']})
 try{
  const p=await b.newPage({viewport:{width:390,height:844},hasTouch:true,isMobile:true})
  const errs=[];p.on('pageerror',e=>errs.push(String(e)))
  p.on('console',m=>{if(m.type()==='error')errs.push(m.text().slice(0,180))})
  await p.addInitScript(()=>{
    let req=requestAnimationFrame.bind(window)
    window.count=0
    window.requestAnimationFrame=f=>f.name==='loop'?0:req(t=>{if(f.name==='draw')count++;f(t)})
    localStorage.setItem('atom.field.v1','low')
  })
  const read=(fn,arg)=>p.evaluate(fn,arg)
  p.setDefaultTimeout(75000)
  await p.goto(base);await p.waitForFunction(()=>navigator.serviceWorker.controller!==null)
  const old=await read(()=>localStorage.am1)
  await p.goto(base+'docs/companions.html#Li')
  const expectImage=()=>read(async()=>{
    const b=getComputedStyle(document.querySelector('.photo')).backgroundImage
    const i=new Image();i.src=b.slice(5,-2);await i.decode();return [i.naturalWidth,i.naturalHeight]
  })
  await p.waitForSelector('article:visible')
  assert.deepEqual(await expectImage(),[1280,1200])
  await p.locator('#zoom').tap();assert.ok(await p.locator('.pair').evaluate(el=>el.classList.contains('zoom')))
  assert.equal(await p.locator('#list option').count(),208)
  assert.equal(await read(async()=>{
   let images=0
   for(let k=0;k<26;k++){
    const i=new Image()
    i.src='./compare470/'+String(k).padStart(2,'0')+'.webp'
    await i.decode()
    if(i.naturalWidth===1280&&i.naturalHeight===1200)images++
   }
   return images
  }),26)
  for(const [query,id] of [['ミナモ','H2O'],['くりぷる','Kr'],['Co','Co'],['CO','CO'],['C₂H₅OH','C2H5OH'],['H','H']]){
   await p.fill('#query',query);await p.locator('form button').tap()
   assert.equal(await p.locator('#list').inputValue(),id)
  }
  await p.locator('#prev').tap();assert.equal(await p.locator('#list').inputValue(),'Ag2SO4')
  await p.locator('#next').tap();assert.equal(await p.locator('#list').inputValue(),'H')
  for(const w of [320,390,780,1280]){
   await p.setViewportSize({width:w,height:844})
   for(const mode of ['both','before','after']){
    await p.locator('[data-view="'+mode+'"]').tap()
    assert.equal(await p.locator('figure:visible').count(),mode==='both'?2:1)
    assert.ok(await read(()=>document.documentElement.scrollWidth<=innerWidth))
   }
  }
  await p.setViewportSize({width:390,height:844})
  await p.selectOption('#list','Co');await expectImage()
  await p.locator('a.play').tap()
  await p.waitForFunction(()=>document.querySelector('.hillDialog[open] [role=status]')?.hidden&&document.querySelector('.hillDialog[open] canvas')?.width>280)
  assert.equal(await p.locator('.hillRail [aria-pressed=true]').getAttribute('data-hill'),'see-Co')
  await p.locator('[data-hill=pause]').tap();await p.waitForTimeout(550)
  const n=await read(()=>count)
  await p.waitForTimeout(400)
  assert.equal(await read(()=>count),n)
  await p.locator('.hillDialog canvas').press('ArrowRight')
  await p.waitForFunction(n=>count>n,n)
  await p.waitForTimeout(300)
  await p.locator('[data-hill=pause]').tap()
  await p.waitForFunction(n=>count>n+3,n)
  await p.locator('[data-hill=exit]').tap()
  assert.equal(old,await read(()=>localStorage.am1))
  assert.deepEqual(errs,[])
  console.log('comparison 208, links and search, pause/resume, no save, online with service worker OK')
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
