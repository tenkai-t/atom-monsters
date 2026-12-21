// Real GLBs, one at a time, plus offline replay.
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
  const p=await browser.newPage({viewport:{width:390,height:844}})
  const errors=[]
  p.on('pageerror',e=>errors.push(e.message))
  p.on('console',m=>{if(m.text().includes('Shader Error'))errors.push(m.text())})
  await p.goto(url)
  await p.evaluate(()=>navigator.serviceWorker.ready.then(()=>true))
  await p.reload()
  await p.click('[data-a="lab:humans"]')
  const moves=p.locator('.humanMoves button')
  const choices=[]
  for(let i=0;i<8;i++){
   if(i)await p.locator('.humanView nav button').nth(i).click()
   await moves.first().waitFor()
   const names=await moves.allInnerTexts()
   for(const action of ['待機','調べる','走る','手を振る','喜ぶ'])assert.ok(names.includes(action))
   choices.push(names.length)
   await moves.nth(2).click()
   await p.click('.duet')
   assert.equal(await p.getAttribute('.duet','aria-pressed'),'true')
   await p.waitForTimeout(250)
   await moves.first().click()
   assert.equal(await p.getAttribute('.duet','aria-pressed'),'false')
   assert.ok(await p.evaluate(()=>document.querySelector('.humanView').scrollWidth<=document.querySelector('.humanView').clientWidth))
  }
  await p.click('.humanView header button')
  await p.waitForFunction(async()=> (await (await caches.open('atom-monsters-shell-490')).keys()).filter(r=>r.url.endsWith('.glb')).length===8)
  await p.context().setOffline(true)
  await p.goto(url+'?offline#humans')
  await moves.first().waitFor()
  await p.click('.humanTools button:last-child')
  assert.equal(await p.locator('.humanTools button:last-child').innerText(),'再生')
  assert.deepEqual(errors,[])
  console.log('Human gallery, action counts and offline replay OK',choices)
 }finally{await browser.close();server.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
