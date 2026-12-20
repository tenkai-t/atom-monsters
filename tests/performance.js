// Optional local comparison, deliberately separate from pass/fail tests.
// Serve the two checkouts from the same loopback server with a fresh profile.
const {chromium}=require('playwright')
const url=new URL(process.argv[2]||'http://127.0.0.1:8127/atom-monsters/')
if(!['localhost','127.0.0.1'].includes(url.hostname))throw Error('Use a local copy for timing')
;(async()=>{
 const dpr=Number(process.env.PIXEL_RATIO||1)
 const b=await chromium.launch({executablePath:process.env.CHROMIUM_PATH,
  args:['--enable-unsafe-swiftshader','--enable-precise-memory-info']})
 try{
  for(const mode of ['high','low']){
   const p=await b.newPage({viewport:{width:390,height:844},deviceScaleFactor:dpr,serviceWorkers:'block',isMobile:true,hasTouch:true})
   p.on('pageerror',e=>console.error(e.message))
   await p.addInitScript(m=>{
    let seed=309
    Math.random=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296)
    localStorage.setItem('atom.field.v1',m)
   },mode)
   await p.goto(url.href)
   await p.waitForSelector('[data-a="lab:begin"]')
   const result=await p.evaluate(async mode=>{
    const control=performance.now(),first=performance.getEntriesByType('paint')[0]?.startTime
    lab.buttons.begin();lab.buttons.skip()
    G.inv=Date.now()+120000;G.wx='sun'
    const start=performance.now(),raf=()=>new Promise(r=>requestAnimationFrame(r))
    while(!trailView.on&&performance.now()-start<25000)await raf()
    if(!trailView.on)throw Error('No 3D field')
    const ready=performance.now(),pre=performance.memory.usedJSHeapSize,stamps=[]
    K.d=1
    for(let i=0;i<51;i++)stamps.push(await raf())
    K.d=0
    const aa=!!document.querySelector('.grassWindow')?.getContext('webgl2')?.getContextAttributes().antialias
    return {mode,dpr:devicePixelRatio,aa,first,position:[G.px,G.py],control,start,ready,field:ready-start,
     bytes:performance.getEntriesByType('resource').reduce((s,e)=>s+e.transferSize,0),
     fps:50000/(stamps.at(-1)-stamps[0]),p95:stamps.slice(1).map((q,i)=>q-stamps[i]).sort((a,b)=>b-a)[2],
     pre,end:performance.memory.usedJSHeapSize,stats:trailView.stats}
   },mode)
   console.log(JSON.stringify(result))
   await p.close()
  }
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
