// Chapter I with a clean save, field movement, CPU opponents and real rewards.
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
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH,args:['--enable-unsafe-swiftshader']})
 try{
  const page=await browser.newPage({viewport:{width:390,height:844},hasTouch:true,serviceWorkers:'block'})
  const faults=[]
  page.on('pageerror',err=>faults.push(String(err)))
  page.on('console',msg=>{if(msg.type()==='error')faults.push(msg.text().slice(0,180));if(msg.type()==='log')console.log(msg.text())})
  await page.addInitScript(seed=>{
   const raf=window.requestAnimationFrame.bind(window),later=window.setTimeout.bind(window)
   window.requestAnimationFrame=f=>f.name==='loop'?0:raf(f)
   // Move through the real game loop 50 ms at a time. Shorten only the text
   // delays in this test browser. The normal RNG and battle checks still run.
   localStorage.setItem('atom.field.v1','flat')
   window.setTimeout=(f,t,...args)=>t<=80&&typeof B3!=='undefined'&&B3&&G.fastFx?(queueMicrotask(()=>f(...args)),0):later(f,t,...args)
   window.clock=1796958500000
   Date.now=()=>window.clock
   Math.random=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296)
  },+(process.argv[2]||2026))
  await page.goto('http://127.0.0.1:'+server.address().port+'/atom-monsters/')
  const result=await page.evaluate(async()=>{
   const log=(...a)=>console.log(a.map(x=>typeof x==='object'?JSON.stringify(x):x).join(' '))
   lab.buttons.begin();lab.close()
   const roster=()=>party().map(m=>m.id+' Lv'+m.lv+' '+m.hp+'/'+mx(m)).join('  ')
   const state=()=>[S,Math.round(G.px),Math.round(G.py),roster(),G.g,journey.done(),G.bk]
   log('start',state())
   const train=()=>{
    nv('train')
    for(const m of party()){
     gsk(m)
     while(m.s>0){
      const idx=m.sk.findIndex(k=>(m.pt[k]||0)<10)
      if(idx<0)break
      HD.sp(m.u+'.'+idx)
     }
    }
    nv('field')
   }
   train()
   let battles=0,steps=0,turns=0,bonds=0
   const heal=()=>{
    for(const m of party()){
     if(!m.hp&&G.it.r)HD.fh('ri.'+m.u)
     if(m.hp>0&&m.hp<mx(m)*.7){
      if(!G.it.h&&!G.it.hh&&G.g>=20){nv('shop');buy('h',20);nv('field')}
      if(G.it.h||G.it.hh)HD.hp('use.'+(G.it.h?'h':'hh')+'.'+m.u)
     }
    }
   }
   async function fightToEnd(){
    const boss=B3.ref.boss
    if(!battles){lab.buttons.speed();lab.buttons.speed();lab.buttons.fx()}
    log('fight',++battles,boss||'-',B3.Ep.map(e=>e.id+' '+e.lv),roster())
    for(let i=0;B3&&i<24;i++){
     turns++
     const b=B3
     const seek=!boss&&!G.bondDone&&b.Ep.find(m=>m.hp>0&&zof(m.id)>=3&&!m.nobond)
     if(seek&&i<4&&al(b.P).length>=2){
      HD.bond()
      if(b.pend)tgt(b.Ep.indexOf(seek))
      await HD.bstart()
      if(G.bondDone){bonds++;log('joined',G.r.at(-1).id)}
     }else if(b.gg===100&&tactics.combo(b)){
      tac('c');cm('ult')
      while(b.ph==='cmd')cm('df')
      await HD.bstart()
     }else{
      const guard=b.Ep.some(m=>m.boss&&m.hp>0&&tactics.bossInfo(m).due)
      tac(guard?'i':'g')
      for(let i=0;battleBusy&&i<5000;i++)await Promise.resolve()
     }
     if(battleBusy)throw Error('turn did not settle')
    }
    if(S!=='field')throw Error('battle did not finish '+S)
    if(!G.teamDone&&G.bondDone){
     const incoming=G.r.find(m=>!m.p&&zof(m.id)>=3)
     if(incoming){
      nv('fuse')
      F.s=party().filter(m=>m.id==='H').map(m=>m.u)
      forge.review();lab.buttons.confirmFuse()
      log('fusion',G.r.map(m=>m.id),G.rd)
      lab.close();nv('field');journey.gate()
      $('swapOut').value=0;$('swapIn').value=incoming.u;$('swapIn').onchange();lab.buttons.swap()
      log('gate',zsum(),gateOpen())
     }
    }
    train();heal()
    if(boss)log('guardian',boss,state())
   }
   const step=async(x,y,challenge)=>{
    if(S!=='field')throw Error('unexpected view '+S)
    window.clock+=50;steps++
    K.jx=x;K.jy=y;loop(lt0+50);K.jx=K.jy=0
    if(journey.boss){
     if(challenge)lab.buttons.challenge()
     else lab.close()
    }
    if(B3)await fightToEnd()
   }
   // Search on a grid using the same collision predicate as a player. Replan
   // on diversions, including being sent home after a loss.
   function path(X,Y){
    const key=(x,y)=>x*1024+y
    const start=[Math.round(G.px/8)*8,Math.round(G.py/8)*8,null],q=[start],seen=new Set()
    for(let i=0;i<q.length;i++){
     const n=q[i],[x,y]=n
     if(Math.hypot(x-X,y-Y)<19){
      const out=[n]
      while(out[0][2])out.unshift(out[0][2])
      return out.slice(1)
     }
     for(const [a,b] of [[8,0],[-8,0],[0,8],[0,-8],[8,8],[-8,-8],[8,-8],[-8,8]]){
      const u=x+a,v=y+b,k=key(u,v)
      if(u<24||v<24||u>696||v>936||seen.has(k)||blk(u,v,21)||blk(u,y,17)||blk(x,v,17))continue
      seen.add(k);q.push([u,v,n])
     }
    }
    throw Error('no route '+[X,Y,state()])
   }
   async function walk(x,y,challenge=false,stopAtBattle=false){
    const last=battles
    for(let i=0;i<7&&Math.hypot(x-G.px,y-G.py)>22;i++){
     for(const [a,b] of path(x,y)){
      if(Math.hypot(a-G.px,b-G.py)>35)break
      for(let q=0;q<4&&Math.hypot(a-G.px,b-G.py)>2.7;q++){
       const last=battles
       await step((a-G.px)/7.5,(b-G.py)/7.5,challenge)
       if(last!==battles)break
      }
      if(stopAtBattle&&last!==battles)return
     }
    }
    if(!stopAtBattle&&Math.hypot(x-G.px,y-G.py)>28)throw Error('obstructed '+[x,y,state()])
   }
   const record=()=>{
    const p=nearPoint()
    if(!p)throw Error('not near a point')
    HD.survey('inspect')
    if(p.question)HD.survey('answer.'+p.correct)
    if(p.id==='base')HD.survey('claim')
    HD.survey('close');log('report',p.id,researchState())
   }
   const [p1,p2,p3]=regionResearch().points
   await walk(p1.x,p1.y);record()
   await walk(p2.x,p2.y);record()
   for(let i=0;i<58&&(!gateOpen()||topLv()<8);i++){
    const wild=E.slice().sort((a,b)=>Number(a.id==='H')-Number(b.id==='H')||a.lv-b.lv)[i%E.length]
    if(!wild)throw Error('no wild units')
    await walk(wild.x,wild.y,false,true)
    if(Math.hypot(G.px-wild.x,G.py-wild.y)<64){
     for(let k=0;k<55&&E.includes(wild);k++){
      await step((wild.x-G.px)/7.5,(wild.y-G.py)/7.5,false)
     }
    }
   }
   if(!gateOpen())throw Error('gate')
   await walk(360,437);await walk(320,283);await walk(p3.x,p3.y);record()
   lab.buttons.home();record()
   for(const k of ['m','b']){
    for(let tries=0;tries<3&&!G.bk?.['0:'+k];tries++){
     await walk(...BOSSP[k],true)
     for(let i=0;i<90&&Math.hypot(G.px-BOSSP[k][0],G.py-BOSSP[k][1])<52&&!G.bk?.['0:'+k];i++)await step(0,0,true)
    }
   }
   stories.open();save()
   log('finish',state(),{battles,steps,turns,bonds},journey.goal()[0])
   return [researchCount(),researchState().claimed,!!G.bk?.['0:m'],!!G.bk?.['0:b'],journey.done().every(Boolean)]
  })
  assert.deepEqual(result,[3,true,true,true,true])
  await page.reload()
  await page.evaluate(()=>{lab.buttons.continue();stories.open()})
  assert.equal(await page.evaluate(()=>researchState().claimed&&!!G.bk?.['0:b']),true)
  assert.deepEqual(faults,[])
  if(process.env.CHAPTER_SHOT)await page.screenshot({path:process.env.CHAPTER_SHOT,quality:93})
  console.log('Chapter I: new game through report, both guardians, all guide steps and reload OK')
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
