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
// Project the actual mesh vertices through the study camera before rasterizing.
// Production modules are read unmodified except for the last draw call in this page.
;(async()=>{
 await new Promise(ok=>server.listen(0,'127.0.0.1',ok));server.unref()
 const b=await chromium.launch({executablePath:process.env.CHROMIUM_PATH,args:['--enable-unsafe-swiftshader']})
 try{
 const p=await b.newPage({serviceWorkers:'block'})
 p.on('console',m=>{if(m.type()!=='warning')console.log(m.text().slice(0,500))})
 await p.route('**/hill.js?*',async route=>{
  const res=await route.fetch()
  await route.fulfill({response:res,body:(await res.text()).replace('renderer.render(model.root,cam)','window.measure(model,scene,cam)').replace('renderer.render(scene,cam)','window.measure(model,scene,cam)')})
 })
 await p.goto('http://127.0.0.1:'+server.address().port+'/atom-monsters/')
 const data=await p.evaluate(async low=>{
 await prepareShapes(['Be'])
 const {T,Skin}=await import('./sculpt.js?v=521'),{portrait}=await import('./hill.js?v=521')
 const c=document.createElement('canvas');c.style='height:300px;width:263px';document.body.append(c)
 let img=new Image();img.src='./assets/dawn.webp';await img.decode()
 const gl=c.getContext('webgl2')
 const out=[]
 const original=Skin.prototype.point
 Skin.prototype.point=function(...q){if(!q.slice(0,3).every(Number.isFinite)||q[3]===undefined||(Array.isArray(q[3])&&!q[3].every(Number.isFinite)))throw Error('NaN '+q.join());return original.apply(this,q)}
 const study=portrait(c,gl,img,low)
 let range=[],step=0,filmCount=0
 const mv=new T.Matrix4(),mvp=new T.Matrix4()
 window.measure=(model,scene,cam)=>{
  model.root.updateMatrixWorld(true)
  mv.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse)
  model.root.traverseVisible(obj=>{
   if(!obj.matrixWorld.elements.every(Number.isFinite))throw Error('matrix '+model.id)
   if(!obj.isMesh||obj.renderOrder===-1)return
   if(obj.userData.membrane){
    const mat=obj.material,alpha=mat.uniforms.opacity.value
    if(!mat.transparent||mat.depthWrite||!(alpha>0&&alpha<1))throw Error('invalid wing film')
    filmCount++
   }
   const x=obj.geometry.attributes.position.array
   const m=mvp.multiplyMatrices(mv,obj.matrixWorld).elements
   for(let i=0;i<x.length;i+=3){
    const a=x[i],b=x[i+1],c=x[i+2],w=m[3]*a+m[7]*b+m[11]*c+m[15]
    const px=(m[0]*a+m[4]*b+m[8]*c+m[12])/w,py=(m[1]*a+m[5]*b+m[9]*c+m[13])/w
    if(!Number.isFinite(px)||!Number.isFinite(py)||w<=0)throw Error("invalid projection "+model.id)
    range[4]=Math.min(range[4],py);range[5]=Math.max(range[5],py)
    if(Math.abs(px)>range[0]){range[0]=Math.abs(px);range[2]=step}
    if(Math.abs(py)>range[1]){range[1]=Math.abs(py);range[3]=step}
   }
  })
 }
 let t=performance.now()
 const cast=[...fieldCast.map(id=>[id,false]),...Array.from(guardians,id=>[id,true])]
 for(const [id,guard] of cast){
  filmCount=0
  range=[0,0,0,0,0,0]
  for(const width of [263,450,335,273]){for(const offset of [0,.649,1.337]){
   c.style.width=width+'px'
   for(let i=0;i<37;i++){
    step=i
    const action=i<6?'idle':i<12?'walk':i<15?'idle':i<31?'greet':'rest'
    study.frame(t+=102,{id,guard,action,compare:width===273,angle:Math.PI*2*(i/12)+offset,calm:false})
   }
  }
  }
  if(['P','PH3','Al','SO2','LiF','Pt','Kr','Mt','Fr','Fl','ZnSO4','AlCl3','AlF3','Li2S','Rn','Eu'].includes(id)&&!filmCount)throw Error('missing membrane '+id)
  out.push([id+(guard?"*":""),+range[0].toFixed(3),+range[1].toFixed(3),range[2],range[3],+range[4].toFixed(3),+range[5].toFixed(3)])
 }
 return out
 },!process.env.FINE)
 if(process.env.RANGES)fs.writeFileSync(process.env.RANGES,JSON.stringify(data))
 assert.equal(data.length,224)
 assert.deepEqual(data.filter(x=>x[1]>=1||x[2]>=1),[],'cropped models')
 console.log('208 actors and 16 guardian forms, 4 viewports including comparison, 3 starting angles and 37 phases, no invalid vertices or clipping')
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
