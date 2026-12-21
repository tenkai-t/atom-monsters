// Chapter I (CAMPAIGN=1 for all eight chapters) with a clean save, field movement, CPU opponents and real rewards.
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
 if(!process.env.ATOM_URL){await new Promise(ok=>server.listen(0,'127.0.0.1',ok));server.unref()}
 const all=!!process.env.CAMPAIGN,url=process.env.ATOM_URL||'http://127.0.0.1:'+server.address().port+'/atom-monsters/'
 const browser=await chromium.launch({proxy:process.env.PREVIEW_PROXY?{server:process.env.HTTPS_PROXY}:undefined,executablePath:process.env.CHROMIUM_PATH,args:['--enable-unsafe-swiftshader']})
 try{
  const page=await browser.newPage({ignoreHTTPSErrors:!!process.env.PREVIEW_PROXY,viewport:{width:390,height:844},hasTouch:true,serviceWorkers:'block'})
  const faults=[]
  page.on('pageerror',err=>faults.push(String(err)))
  page.on('console',msg=>{if(msg.type()==='error')faults.push(msg.text().slice(0,180));if(msg.type()==='log')console.log(msg.text())})
  await page.addInitScript(seed=>{
   const chapter=Number(sessionStorage.chapter||0)
   seed+=chapter
   const raf=window.requestAnimationFrame.bind(window),later=window.setTimeout.bind(window)
   window.requestAnimationFrame=f=>f.name==='loop'?0:raf(f)
   // Move through the real game loop 50 ms at a time. Shorten only the text
   // delays in this test browser. The normal RNG and battle checks still run.
   localStorage.setItem('atom.field.v1','flat')
   window.setTimeout=(f,t,...args)=>t<=80&&typeof B3!=='undefined'&&B3&&G.fastFx?(queueMicrotask(()=>f(...args)),0):later(f,t,...args)
   window.clock=1796958500000+chapter*3600000
   Date.now=()=>window.clock
   Math.random=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296)
  },+(process.argv[2]||2026))
  await page.goto(url,{timeout:70000})
  await page.waitForFunction(()=>typeof starMap!=='undefined')
  assert.equal(await page.locator('.app-version').textContent(),'LAB 4.8.0')
  if(process.env.SHOTS)fs.mkdirSync(process.env.SHOTS,{recursive:true})
  for(let ch=0;ch<(all?8:1);ch++){
  const result=await page.evaluate(async({ch,all})=>{
   const log=(...a)=>console.log(a.map(x=>typeof x==='object'?JSON.stringify(x):x).join(' '))
   if(!ch)lab.buttons.begin()
   else {
    lab.buttons.continue()
    if(region()!==ch-1||!researchState().claimed||!G.bk[region()+':b'])throw Error('reload chapter '+ch)
    nv('map');trv(ch)
    if(region()!==ch)throw Error('locked '+ch)
   }
   lab.close();stories.open();lab.close()
   const start=localStorage.am1,stock=id=>G.r.filter(m=>m.id===id).length
   // Keep the trained H2 in the party and catch two more for the water recipe.
   const needs=[{}, {C:1}, {}, {Fe:1}, {H2:3,O2:1}, {NaCl:1}, {}, {}][ch]
   const needed=id=>stock(id)<(needs[id]||0)
   const equip=id=>{
    const next=G.r.find(m=>m.id===id)
    if(!next)throw Error('missing '+id)
    if(next.p)return
    const last=party().slice().sort((a,b)=>a.lv-b.lv)[0]
    journey.gate()
    $('swapOut').value=last.u;$('swapIn').value=next.u;$('swapIn').onchange();lab.buttons.swap()
    log('swapped',last.id,id,ggl())
   }
   const enlist=id=>{
    lab.buttons.signal(id);lab.buttons.match(id);lab.close();equip(id)
   }
   if(ch===1)enlist('Lu')
   if(ch===2&&!gateOpen())enlist('Kr')
   if(ch===5&&!gateOpen())enlist('Ir')
   if(ch===6)equip('NaCl')
   if(ch===7&&!gateOpen())enlist('U')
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
     if(ch&&!m.hp&&!G.it.r&&G.g>=500){nv('shop');buy('r',500);nv('field')}
     if(!m.hp&&G.it.r)HD.fh('ri.'+m.u)
     for(let i=0;i<(ch?5:1)&&m.hp>0&&m.hp<mx(m)*(ch?.88:.7);i++){
      if(!G.it.h&&!G.it.hh&&G.g>=20){nv('shop');buy('h',20);nv('field')}
      if(!G.it.h&&!G.it.hh)break
      HD.hp('use.'+(G.it.h?'h':'hh')+'.'+m.u)
     }
    }
   }
   if(ch)heal()
   function restoreMP(){
    for(const m of party()){
     while((m.mp??mpmax(m))<mpmax(m)-8){
      if(!G.it.a&&G.g>=40){nv('shop');buy('a',40);nv('field')}
      if(!G.it.a)break
      HD.fh('ua.'+m.u)
     }
    }
   }
   async function fightToEnd(){
    const boss=B3.ref.boss
    if(!ch&&!battles){lab.buttons.speed();lab.buttons.speed();lab.buttons.fx()}
    battles++
    if(!all||boss||battles%10===1)log('fight',battles,boss||'-',B3.Ep.map(e=>e.id+' '+e.lv),roster())
    for(let i=0;B3&&i<24;i++){
     turns++
     const b=B3
     const seek=!boss&&!b.bonded&&b.Ep.find(m=>m.hp>0&&(ch?needed(m.id):!G.bondDone&&zof(m.id)>=3)&&!m.nobond)
     if(seek&&i<4&&al(b.P).length>=2){
      HD.bond()
      if(b.pend)tgt(b.Ep.indexOf(seek))
      await HD.bstart()
      if(b.bonded){bonds++;log('joined',G.r.at(-1).id)}
     }else if(ch&&boss){
      tac('c')
      const weak=al(b.Ep).sort((a,b)=>a.hp-b.hp)[0]
      let special=b.gg>=100
      for(let j=0;j<3&&b.ph==='cmd';j++){
       const m=b.P[b.ci],mp=b.mp[m.u]??mpmax(m)
       const enemyCount=al(b.Ep).length
       const spell=movesOf(m).map((v,i)=>({v,i})).filter(({v})=>v.k==='dmg'&&v.mp<=mp)
        .sort((a,b)=>b.v.p*(b.v.all?enemyCount:1)-a.v.p*(a.v.all?enemyCount:1))[0]
       if(special){cm('ult');special=false}
       else if(spell){HD.mv('menu');HD.mv(spell.i)}
       else cm((b.sp[m.u]??5)>0?'sk':'atk')
       if(b.pend)tgt(b.Ep.indexOf(weak))
      }
      await HD.bstart()
     }else if(b.gg===100&&tactics.combo(b)){
      tac('c');cm('ult')
      while(b.ph==='cmd')cm('df')
      await HD.bstart()
     }else{
      const guard=b.Ep.some(m=>m.boss&&m.hp>0&&tactics.bossInfo(m).due)
      tac(guard&&(!ch||al(b.P).some(m=>m.hp<mx(m)*.38))?'i':'g')
      for(let i=0;battleBusy&&i<5000;i++)await Promise.resolve()
     }
     if(battleBusy)throw Error('turn did not settle')
    }
    if(S!=='field')throw Error('battle did not finish '+S)
    if(!ch&&!G.teamDone&&G.bondDone){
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
    if(ch&&boss)restoreMP()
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
   function path(X,Y,wild){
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
    if(wild)return [] // roaming units may be behind a closed gate
    if(ch&&Math.hypot(G.px-360,G.py-856)>1){lab.buttons.home();return path(X,Y,false)}
    throw Error('no route '+[X,Y,state()])
   }
   async function walk(x,y,challenge=false,stopAtBattle=false){
    const last=battles
    for(let i=0;i<(ch?14:7)&&Math.hypot(x-G.px,y-G.py)>22;i++){
     const route=path(x,y,stopAtBattle)
     if(!route.length)break
     for(const [a,b] of route){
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
   stories.open();lab.close()
   const more=()=>Object.keys(needs).some(needed)||topLv()<[8,14,16,18,20,22,24,26][ch]||!ch&&!gateOpen()
   for(let i=0;i<250&&more();i++){
    const wild=(ch&&E.find(e=>needed(e.id)))||E.slice().sort((a,b)=>Number(a.id==='H')-Number(b.id==='H')||a.lv-b.lv)[i%E.length]
    if(!wild)throw Error('no wild units')
    await walk(wild.x,wild.y,false,true)
    if(Math.hypot(G.px-wild.x,G.py-wild.y)<64){
     for(let k=0;k<55&&E.includes(wild);k++){
      await step((wild.x-G.px)/7.5,(wild.y-G.py)/7.5,false)
     }
    }
   }
   if(ch===4){
    forge.fill(4);forge.review();lab.buttons.confirmFuse();lab.close();nv('field')
    if(stock('H2O')!==2)throw Error('water '+JSON.stringify(G.r.map(m=>m.id)))
   }
   if(REGG[ch].id)equip(REGG[ch].id)
   if(!gateOpen())throw Error('gate '+ggl()+' '+roster())
   if(ch)lab.buttons.home()
   log('crossing',ggl(),roster())
   await walk(360,437);await walk(360,370);await walk(p3.x,p3.y);record()
   lab.buttons.home();record()
   for(const k of ['m','b']){
    if(ch)restoreMP()
    for(let tries=0;tries<3&&!G.bk?.[ch+':'+k];tries++){
     await walk(...BOSSP[k],true)
     for(let i=0;i<90&&Math.hypot(G.px-BOSSP[k][0],G.py-BOSSP[k][1])<52&&!G.bk?.[ch+':'+k];i++)await step(0,0,true)
    }
   }
   stories.open();lab.close()
   const kids=G.r.filter(m=>m.id==='H2O')
   if(ch>=4&&(kids.length!==2||kids.some(m=>m.parents?.map(p=>p[0]).sort().join()!=='H2,H2,O2')))
    throw Error('water lineage lost')
   lab.buttons.entry(ch>=4?'H2O':party()[0].id)
   if(ch>=4&&!$('labdlg').textContent.includes('配合で生まれた仲間'))throw Error('catalog missing parents')
   lab.close();save()
   log('finish',state(),{battles,steps,turns,bonds},journey.goal()[0])
   sessionStorage.chapter=String(ch+1)
   return {start,end:localStorage.am1,battles,steps,turns,bonds,
    ok:[researchCount(),researchState().claimed,!!G.bk?.[ch+':m'],!!G.bk?.[ch+':b'],journey.done().every(Boolean)]}
  },{ch,all})
  assert.deepEqual(result.ok,[3,true,true,true,true])
  if(process.env.SHOTS)fs.writeFileSync(path.join(process.env.SHOTS,'chapter-'+ch+'.json'),JSON.stringify(result))
  await page.reload({timeout:70000})
  const record=await page.evaluate(()=>{
   const before=localStorage.am1,state=JSON.stringify(G)
   document.querySelector('.startMenu [data-a="lab:stars"]').click()
   const count=document.querySelectorAll('.starNode.lit').length
   const finale=!!document.querySelector('.starTeam')
   for(const i of [0,1,2,3,4,5,6,7]){
    lab.buttons.stars(i)
    if(!$('labdlg').textContent.includes(REG[i][0]))throw Error('missing chapter '+i)
   }
   lab.close()
   return [count,finale,before===localStorage.am1&&state===JSON.stringify(G)]
  })
  assert.deepEqual(record,[ch+1,ch===7,true])
  }
  await page.evaluate(()=>{lab.buttons.continue();stories.open()})
  if(all)assert.equal(await page.evaluate(()=>journey.goal()[0]),'星図が完成！')
  assert.equal(await page.evaluate(n=>Array.from({length:n},(_,i)=>researchState(i).claimed&&!!G.bk?.[i+':m']&&!!G.bk?.[i+':b']).every(Boolean),all?8:1),true)
  assert.deepEqual(faults,[])
  if(process.env.CHAPTER_SHOT)await page.screenshot({path:process.env.CHAPTER_SHOT,quality:93})
  console.log(all?'Campaign through eight chapters and reload OK':'Chapter I through report, both guardians, guide and reload OK')
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
