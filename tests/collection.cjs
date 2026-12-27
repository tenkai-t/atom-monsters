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
// Isolated player only. ATOM_URL may be set to the published Pages root.
;(async()=>{
 const remote=process.env.ATOM_URL,folder=process.env.ATLAS
 if(!remote){await new Promise(ok=>server.listen(0,'127.0.0.1',ok));server.unref()}
 const base=remote||'http://127.0.0.1:'+server.address().port+'/atom-monsters/'
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH,args:['--enable-unsafe-swiftshader','--use-angle=swiftshader'],...remote&&process.env.HTTPS_PROXY?{proxy:{server:process.env.HTTPS_PROXY}}:{}})
 try{
  const p=await browser.newPage({isMobile:true,hasTouch:true,viewport:{width:390,height:844},serviceWorkers:'block',ignoreHTTPSErrors:!!process.env.PREVIEW_PROXY})
  p.setDefaultTimeout(65000)
  const errors=[]
  p.on('pageerror',e=>errors.push(String(e)))
  p.on('console',m=>{if(m.type()==='error'||m.text().includes('で表示します。'))errors.push(m.text().slice(0,230))})
  if(folder)fs.mkdirSync(folder,{recursive:true})
  const read=(fn,arg)=>p.evaluate(fn,arg)
  const pic=async name=>{if(folder)await p.screenshot({type:'jpeg',quality:93,path:path.join(folder,name+'.jpg')})}
  const hill=a=>p.locator('[data-hill="'+a+'"]').first().click()
  const search=async text=>{
   await p.fill('.hillSearch input',text)
   await p.click('.hillSearch button')
   await p.waitForTimeout(130)
   return read(()=>document.querySelector('.hillRail [aria-pressed="true"]').dataset.hill.slice(4))
  }
  const ready=()=>p.waitForFunction(()=>document.querySelector('.hillDialog [role="status"]')?.hidden&&!document.querySelector('.hillModes').hidden)
  await p.addInitScript(()=>{localStorage.setItem('atom.field.v1','low')})
  await p.goto(base+'#survey',{waitUntil:'domcontentloaded'})
  await ready()
  const save=await read(()=>localStorage.am1)
  assert.equal(await p.locator('.app-version').textContent(),'LAB 5.4.0')
  assert.equal(await p.locator('.hillRail button').count(),95)
  const rows=await read(()=>[...observatory.sites.map((x,i)=>observatory.ids(i)),fieldCast.slice(157)])
  assert.equal(new Set(rows.flat()).size,146)
  for(let i=0;i<6;i++){
   await p.selectOption('.hillSearch select','site'+i)
   assert.deepEqual(await read(()=>[...document.querySelectorAll('.hillRail button')].map(b=>b.dataset.hill.slice(4))),rows[i])
   await hill('next');await hill('prev')
  }
  for(const [key,wanted] of [['Co','Co'],['CO','CO'],['C₂H₅OH','C2H5OH'],['DME','DME'],['Co','Co']]){
   assert.equal(await search(key),wanted,key)
   await hill('art')
   assert.equal(await p.locator('.hillPaper .beast').getAttribute('data-beast'),wanted)
   await hill('solo')
   assert.ok(await p.locator('.hillStage canvas').isVisible())
  }
  await pic('Co')
  assert.equal(await search('zz-no-such-monster'),'Co')
  assert.ok(await p.locator('.hillResult').isVisible())
  await p.fill('.hillSearch input','')
  await read(()=>{location.hash='#grove/NO2/compare/guard'})
  await p.waitForSelector('.hillStage.compare .sentinel[data-beast="NO2"]')
  await hill('guard')
  await p.waitForSelector('.hillStage.compare .beast[data-beast="NO2"]:not(.sentinel)')
  await read(()=>{location.hash='#grove/Co/compare/guard'})
  await p.waitForSelector('.hillStage.compare .beast[data-beast="Co"]')
  assert.equal(await p.locator('.hillPaper .sentinel').count(),0)
  await read(()=>{location.hash='#compounds'})
  await p.waitForFunction(()=>document.querySelectorAll('.hillRail button').length===51)
  assert.equal(await search('CuSO4'),'CuSO4')
  await hill('walk');await hill('spin');await hill('greet')
  for(const [width,height] of [[320,640],[375,812],[430,932],[1280,850],[390,844]]){
   await p.setViewportSize({width,height})
   await p.waitForTimeout(160)
   assert.ok(await read(()=>{
    const root=document.querySelector('.hillDialog')
    return root.scrollWidth<=root.clientWidth+1&&[...root.querySelectorAll('.hillSearch input,.hillSearch select,.hillSearch button')].every(x=>x.getBoundingClientRect().right<=innerWidth)
   }),'layout '+width)
   if(width===320||width===390)await pic('CuSO4-'+width)
  }
  await hill('art');await pic('CuSO4-art');await hill('exit')
  assert.equal(await read(()=>localStorage.am1),save)
  console.log('6 sites',rows.map(x=>x.length),'case, formulas, art comparison, widths & read-only OK',base)
  await read(()=>{lab.buttons.begin();lab.buttons.skip();party()[0].lv=26;G.inv=Date.now()+600000;observatory.signal('Co')})
  await p.click('[data-a="lab:match.Co"]')
  await p.waitForSelector('[data-a="lab:grove.Co"]')
  await p.click('[data-a="lab:grove.Co"]');await ready();await hill('exit')
  await read(()=>{
   observatory.match('Co')
   const m=G.r.find(m=>m.id==='Co')
   party()[0].p=0;m.p=1
   G.av=m.u;draw()
  })
  await p.waitForFunction(()=>trailView.stats?.leader==='Co')
  await p.keyboard.down('w');await p.waitForFunction(()=>G.py<818);await p.keyboard.up('w')
  await pic('traveler')
  assert.equal(await read(()=>G.r.filter(m=>m.method==='遠隔調査'&&m.id==='Co').length),1)
  await read(()=>{fight({id:'Li',lv:2})})
  await p.waitForFunction(()=>arenaView.on)
  await pic('arena')
  console.log('Co recruited, 3D walk and wild battle OK')
  const count=await read(()=>RR.length)
  assert.equal(count,102)
  const sample=await read(()=>RR.findIndex(r=>r.o.CuSO4))
  for(const i of process.env.ALL_RECIPES?Array.from({length:count},(_,i)=>i):[sample]){
   const wanted=await read(index=>{
    lab.close()
    B3=null;newG();E=[];G.rg=6;G.quickFx=false
    const site=reactionFacilitySites()[0]
    G.px=site.x;G.py=site.y
    nv('fuse')
    const r=RR[index]
    F={s:[],c:0}
    for(const [id,q] of Object.entries(r.i))for(let n=0;n<q;n++)F.s.push(add(id,3,0).u)
    if(r.c)F.c=add(r.c,4,0).u
    const first=G.nu
    forge.review();lab.buttons.confirmFuse();lab.buttons.confirmFuse()
    const kids=G.r.filter(m=>m.u>=first)
    const expected=Object.entries(r.o).flatMap(([id,q])=>Array(q).fill(id))
    if(!G.rd[index]||kids.length!==expected.length||kids.some((m,j)=>m.id!==expected[j]||!G.got[m.id]))throw Error('record '+index)
    return kids.map(m=>BESTIARY[m.id].name+' #'+m.u).join('、')+'の誕生'
   },i)
   await p.waitForSelector('.birthSky')
   assert.equal(await p.locator('.birthSky').getAttribute('aria-label'),wanted,'ID '+i)
   await read(()=>document.querySelector('.springSkip').click())
   await p.waitForFunction(()=>document.querySelector('.springSkip')?.textContent==='もう一度')
   assert.ok(await read(()=>document.querySelector('.birthSky').width>250),'render '+i)
   if(i===sample)await pic('CuSO4-birth')
   if(folder&&process.env.ALL_RECIPES)await p.locator('.birthSky').screenshot({path:path.join(folder,'birth-'+i+'.jpg'),quality:88})
   if(i%10===9||i===sample||i===101)console.log('3D nursery',i+1,wanted)
  }
  assert.deepEqual(errors,[])
  console.log('3D birth and double confirmation OK')
 }finally{await browser.close()}
})().catch(err=>{console.error(err);process.exitCode=1})
