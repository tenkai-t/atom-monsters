// Disposable chapter fixtures. Keep the production field, saves, survey and battle renderer.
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
  const faults=[],folder=process.env.ATLAS
  if(folder)fs.mkdirSync(folder,{recursive:true})
  const pic=async name=>{if(folder)await page.screenshot({type:'jpeg',quality:93,path:path.join(folder,name+'.jpg')})}
  page.on('pageerror',err=>faults.push(String(err)))
  page.on('console',msg=>{if(msg.type()==='error'||msg.text().includes('見学を原画')||msg.text().includes('2D地図で表示します'))faults.push(msg.text().slice(0,300))})
  await page.addInitScript(()=>{
   localStorage.setItem('atom.field.v1','low')
   const raf=requestAnimationFrame.bind(window)
   window.requestAnimationFrame=f=>{
    if(f.name==='loop')return 0
    if(f.name==='arenaTick'){window.battleFrame=f;return 0}
    if(f.name==='turn'){window.bookFrame=f;return 0}
    return raf(f)
   }
   let seed=394
   Math.random=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296)
  })
  const read=(fn,data)=>page.evaluate(fn,data)
  const ready=i=>page.waitForFunction(i=>trailView.stats?.area===i,i,{timeout:35000})
  await page.goto(url+'#journey')
  await page.waitForFunction(()=>window.bookFrame||document.querySelector('.journeyBook canvas')?.hidden)
  assert.ok(await read(()=>!!window.bookFrame),'3D tour failed '+faults)
  const old=await read(()=>localStorage.am1)
  for(const [i,[width,height]] of [[320,640],[375,812],[390,844],[430,932],[1280,850],[375,667],[390,844]].entries()){
   await page.setViewportSize({width,height})
   assert.equal(await read(i=>{
    const d=document.querySelector('.journeyBook')
    d.querySelector('[data-book="'+i+'"]').click()
    for(let j=1;j<=3;j++)bookFrame(j*107)
    return !d.querySelector('canvas').hidden&&d.scrollWidth<=d.clientWidth+1&&d.querySelector('#journeyTitle').textContent.includes(REG[i][0])
   },i+1),true,'tour '+(i+1))
   await pic('tour'+(i+1))
  }
  await page.click('[data-book="exit"]')
  assert.equal(await read(()=>localStorage.am1),old)
  console.log('Read-only tour OK')
  await read(()=>{lab.buttons.begin();lab.buttons.skip();party()[0].lv=24;G.wx='sun';G.battleSpeed=1;G.fastFx=false
   window.at=(x,y)=>{G.px=x;G.py=y;draw();refreshFieldControls();trailView.tick(performance.now()+111)}
   window.step=n=>{let t=performance.now();for(let j=0;j<n;j++)trailView.tick(t+=104)}
  })
  await ready(0)
  for(let i=0;i<8;i++){
   await read(i=>{trv(i);G.inv=Date.now()+600000},i)
   await ready(i)
   assert.equal(await read(()=>{K.d=1;loop(lt0+50);delete K.d;return G.px>360&&!trailView.stats.lit}),true)
   console.log('region',i+1,await read(()=>REG[region()][0]))
   assert.deepEqual(await read(()=>{
    const rule=REGG[region()],team=party(),old=team.map(m=>m.id)
    at(360,489)
    const s=document.querySelector('.gateAction'),dock=$('fabDock10')
    const ok=!s.hidden&&(!dock?.offsetHeight||s.getBoundingClientRect().bottom<=dock.getBoundingClientRect().top+1)
    const before=gateOpen()
    if(rule.t==='has')team[0].id=rule.id
    else team.forEach(m=>m.id='Au')
    draw();step(1)
    const after=gateOpen()&&document.querySelector('.gateAction').textContent.includes('開通')
    team.forEach((m,j)=>m.id=old[j])
    return [before,after,ok]
   }),[false,true,true],'gate '+i)
   for(let j=0;j<3;j++){
    assert.equal(await read(j=>{
     const p=regionResearch().points[j]
     at(p.x+49,p.y+12)
     HD.survey('inspect')
     if(j===0&&!document.querySelector('.fieldTalk'))return 'missing '+p.n
     if(j===0)lab.buttons.result()
     if(p.question&&!researchState().found[p.id])HD.survey('answer.'+p.correct)
     if(!researchState().found[p.id])return 'wrong '+p.n
     closeResearch()
     return researchCount()
    },j),j+1)
   }
   assert.deepEqual(await read(()=>{
    const p=regionResearch().points[0]
    at(p.x+52,p.y);HD.survey('inspect');lab.buttons.look()
    const replay=!!document.querySelector('.fieldTalk');lab.buttons.result();closeResearch()
    at(360,850);const g=G.g,med=G.it.hh||0
    HD.survey('inspect');HD.survey('claim');HD.survey('claim');closeResearch();step(2)
    return [replay,researchCount(),G.g-g,G.it.hh-med,trailView.stats.lit]
   }),[true,3,200,2,false])
   for(const k of ['m','b']){
    await read(k=>{window.battleFrame=null;fight({id:BOSS[region()][+(k==='b')],boss:k,lv:6})},k)
    await page.waitForFunction(()=>window.battleFrame&&arenaView.on,null,{timeout:30000})
    const signature=await read(()=>JSON.stringify(packBattle(B3)))
    await read(()=>{window.cursorAt=performance.now();for(let j=0;j<7;j++)battleFrame(cursorAt+=123)})
    await pic(i+'-'+k)
    assert.equal(await read(()=>{for(let j=0;j<8;j++)battleFrame(cursorAt+=123);return arenaView.stats.opening}),1)
    assert.equal(await read(()=>JSON.stringify(packBattle(B3))),signature)
    // Force only the enemy outcome, then use the normal result handler,
    // save and field mount. This is a flag test, not a difficulty test.
    await read(()=>{B3.Ep.forEach(m=>m.hp=0);end3('OK',1)})
    await ready(i)
    assert.deepEqual(await read(k=>{step(2);const stamp=region()+':'+k;return [!!G.bk[stamp],!!normalizeSave(saveEnvelope()).G.bk[stamp],trailView.stats.lit]},k),[true,true,k==='b'&&i>0])
   }
   console.log('Observed 3 sites, one report, two guardian entrances and clear state')
  }
  await read(()=>trv(0));await ready(0)
  assert.deepEqual(faults,[])
  console.log('All 8 regions and 16 entrances OK')
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
