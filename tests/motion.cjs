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
// Exercise the actual rig and shared expression textures in a disposable page.
;(async()=>{
 await new Promise(ok=>server.listen(0,'127.0.0.1',ok));server.unref()
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH,args:['--enable-unsafe-swiftshader']})
 try{
  const p=await browser.newPage({serviceWorkers:'block'})
  await p.goto('http://127.0.0.1:'+server.address().port+'/atom-monsters/')
  const result=await p.evaluate(async()=>{
   await prepareShapes(['Be'])
   const version=document.querySelector('.app-version').textContent.replace(/\D/g,'')
   const {brushes,detail,release,releaseInk}=await import('./sculpt.js?v='+version)
   const {animal,scaleFor}=await import('./creatures.js?v='+version)
   const {mio}=await import('./mio.js?v='+version)
   detail(.516)
   const B=brushes();B.faceSize=384
   const check=(test,reason)=>{if(!test)throw Error(reason)}
   const layers=()=>[...B.ink.values()].reduce((n,stack)=>n+stack.filter(Boolean).length,0)
   const checkMesh=(node,vertices=false)=>{
    node.updateMatrixWorld(true)
    node.traverse(o=>{
     check(o.matrixWorld.elements.every(Number.isFinite),'rig transform')
     if(!vertices||!o.isMesh||o.renderOrder===-1)return
     for(const attr of ['position','normal']){
      const a=o.geometry.attributes[attr]?.array
      if(a)check(a.every(Number.isFinite),attr)
     }
    })
   }
   const population=fieldCast.slice(0,48)
   let peak=0
   for(const id of population){
    const m=animal(B,id)
    for(const time of [1,1.65,3])m.animate({time,phase:.22,run:.62,joy:time===3?1:0})
    checkMesh(m.root)
    peak=Math.max(peak,layers())
    release(m.root,B)
   }
   const retained=layers()
   check(!retained,'unused expressions '+retained)
   const pair=animal(B,'H2'),solo=animal(B,'H'),guide=mio(B)
   // Move at constant speed on level ground. Each planted paw should
   // stay fixed in world space, including the smaller pair in H2.
   let drift=0
   for(const [id,actor] of [['H',solo],['H2',pair]]){
    const bodies=id==='H'?[actor.root]:actor.root.children.filter(c=>c.children?.length>=4)
    const feet=bodies.flatMap(g=>g.children.filter(c=>c.isGroup&&c.position.y<.15))
    check(feet.length===(id==='H'?4:8),'paw count '+id)
    const scale=.826*.967*scaleFor(id)
    actor.root.scale.setScalar(scale)
    for(const stride of [2.06,2.93]){
     const tracks=feet.map(paw=>({paw,rear:paw.position.z<0,first:Infinity,ticks:0}))
     for(let frame=0;frame<=120;frame++){
      const phase=frame/120
      actor.root.position.z=phase*stride
      actor.animate({time:phase,run:1,phase,strideLength:stride/scale})
      actor.root.updateMatrixWorld(true)
      for(const track of tracks){
       const {paw}=track
       const z=paw.matrixWorld.elements[14],grounded=Math.abs(paw.position.y-.109)<1e-6
       if(grounded&&phase>.6)track.first=Math.min(track.first,phase)
       if(grounded&&track.last!=null){
        track.ticks++
        drift=Math.max(drift,Math.abs(z-track.last))
       }
       track.last=grounded?z:null
      }
     }
     for(const {first,rear,ticks} of tracks){
      check(ticks>=5,'short contact '+id)
      check(rear?first>.85&&first<.94:first>.68&&first<.76,'landing order '+id)
     }
    }
    actor.root.position.z=0
    actor.root.scale.setScalar(1)
    actor.animate({time:0})
   }
   check(drift<1e-6,'paw drift '+drift)
   const eye=B.ink.get('H')[0]
   release(pair.root,B)
   check(eye.image.width===384&&B.ink.get('H')[0]===eye,'shared eyes were discarded')
   let min=Infinity,max=-Infinity,furLo=Infinity,furHi=-Infinity
   const paws=solo.root.children.filter(o=>o.isGroup&&o.position.y<.15)
   check(paws.length===4,'locate four paws')
   for(let step=0;step<=180;step++){
    const phase=(step%60)/60,time=step/30
    solo.animate({time,phase,run:1,strideLength:2.575})
    guide.animate({time,lean:Math.min(1,time),notice:1,stage:time,joy:time>1.9?1:0})
    checkMesh(solo.root,step%15===0);checkMesh(guide.root,step===0)
    const floor=Math.min(...paws.map(p=>p.position.y))
    min=Math.min(min,floor);max=Math.max(max,floor)
    const collar=solo.neck.parent.children.find(g=>g.isGroup&&g.position.z===.243)
    furLo=Math.min(furLo,collar.rotation.x);furHi=Math.max(furHi,collar.rotation.x)
    if(phase>.745&&phase<.855)check(floor<.112,'front landing')
    if(phase>.94)check(floor<.112,'hind landing')
   }
   check(min>.105&&max>.36&&furHi-furLo>.25,'contact, suspension and secondary motion')
   release(solo.root,B)
   check(eye.image.width===1&&!B.ink.has('H'),'retired face still backed')
   release(guide.root,B)
   check(B.ink.size===0,'guide faces retained')
   releaseInk(B)
   return {count:population.length,peak,retained,min,max,drift}
  })
  console.log('Motion, shared face ownership and cleanup OK',result)
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
