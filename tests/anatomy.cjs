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
   const {brushes,detail,release,releaseInk,Skin}=await import('./sculpt.js?v='+version)
   const {animal}=await import('./creatures.js?v='+version)
   const {plant,stance}=await import('./plumage.js?v='+version)
   const {portrait}=await import('./hill.js?v='+version)
   const check=(ok,msg)=>{if(!ok)throw Error(msg)}
   let drift=0
   for(const length of [.56,1.31,2.58,3.67,5.17])for(const reach of [.117,.169,.217,.235,.294]){
    const contact=stance(length,reach),z=plant(0,contact,reach,length)
    for(let i=0;i<=100;i++){
     const q=i/100*contact
     drift=Math.max(drift,Math.abs(q*length+plant(q,contact,reach,length)-z))
    }
    check(Math.abs(plant(1,contact,reach,length)-z)<1e-8,'wrap')
   }
   // Wind and wrapped atlas coordinates must not be quantised.
   const skin=new Skin()
   skin.point(1,2,3,0x4a146d,7,-.2,2,.314)
   const attrs=skin.geometry().attributes
   check(attrs.uv.getY(0)===2&&Math.abs(attrs.fx.getY(0)-.314)<1e-5,'attribute range')
   detail(.516)
   const B=brushes(),cast=[...fieldCast.map(id=>[id,false]),...Array.from(guardians,id=>[id,true])]
   B.faceSize=128
   let packed=0,floats=0,indices=0,changed=0,flexed=0
   const counts={}
   for(const [id,guard] of cast){
    const model=animal(B,id,guard)
    const meshes=new Set(),pivots=[]
    model.root.traverse(obj=>{
     if(obj.isMesh)meshes.add(obj.geometry)
     if(obj.name.startsWith('fringe/'))pivots.push(obj)
    })
    if(id!=='H'&&id!=='H2')check(pivots.length>0,'no extra joint '+id)
    if(!guard)for(const node of pivots)counts[node.name]=(counts[node.name]||0)+1
    model.animate({time:0})
    const start=pivots.map(j=>j.rotation.x)
    for(let tick=0;tick<16;tick++){
     const phase=tick/16
     model.animate({time:.73+phase,phase,run:1,turn:.28,strideLength:3.67,notice:.17})
     model.root.updateMatrixWorld(true)
     for(const node of pivots)check(node.matrixWorld.elements.every(Number.isFinite),'joint '+id)
    }
    if(pivots.length&&pivots.some((j,i)=>Math.abs(j.rotation.x-start[i])>.00001))changed++
    if(Array.from(meshes).some(m=>m.attributes.position.version>3))flexed++
    for(const mesh of meshes){
     for(const field of Object.values(mesh.attributes)){
      check(field.array.every(Number.isFinite),'invalid vertex '+id)
      packed+=field.array.byteLength
      floats+=field.array.length*4
     }
     indices+=mesh.index?.array.byteLength||0
    }
    release(model.root,B)
    check(B.ink.size===0,'leak '+id)
   }
   releaseInk(B)
   const canvas=document.createElement('canvas')
   canvas.style='width:300px;height:240px'
   document.body.append(canvas)
   const img=new Image();img.src='./assets/dawn.webp';await img.decode()
   const view=portrait(canvas,canvas.getContext('webgl2'),img,true)
   // Count submissions via the WebGL context, also catch a frozen orbit.
   const gl=canvas.getContext('webgl2'),draw=gl.drawElements.bind(gl)
   let draws=0
   gl.drawElements=(...a)=>{draws++;return draw(...a)}
   const state={id:'Li',action:'idle',angle:.5,pause:true}
   view.frame(10,state)
   const initial=draws
   for(let k=1;k<=30;k++)view.frame(10+k*16,state)
   check(draws===initial&&initial>0,'paused draws')
   state.angle=.72;view.frame(525,state)
   check(draws>initial,'orbit')
   const orbit=draws
   state.pause=false;view.frame(541,state)
   check(draws>orbit,'resume')
   view.destroy()
   return {models:cast.length,changed,flexed,packed,floats,indices,counts,drift,initial}
  })
  console.log('Motion and vertex storage',result)
  assert.equal(result.models,224)
  assert.ok(result.changed>=222)
  assert.ok(result.flexed>=100)
  assert.ok(result.packed/result.floats<.68)
  assert.ok(result.drift<1e-7)
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
