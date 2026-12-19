const fs=require('fs'),vm=require('vm'),assert=require('assert');
const elements=new Map(),store=new Map();function el(id){if(!elements.has(id)){const e={innerHTML:'',textContent:'',value:'',dataset:{},open:false,style:{setProperty(){}},classList:{add(){},remove(){},toggle(){},contains(){return false}},querySelector(){return el(id+' child')},querySelectorAll(){return[]},insertAdjacentHTML(){},appendChild(){},after(){},remove(){},setAttribute(){},addEventListener(){},showModal(){this.open=true},close(){this.open=false},clientWidth:390,clientHeight:430,firstChild:{style:{}},getBoundingClientRect(){return{left:0,top:0}},setPointerCapture(){}};elements.set(id,e)}return elements.get(id)}
const ctx={console,Blob,Response,CompressionStream,DecompressionStream,Uint8Array,btoa,atob,escape,unescape,performance:{now:()=>10},document:{getElementById:el,querySelector:el,querySelectorAll:()=>[],createElement:()=>el('new'),body:el('body'),addEventListener(){}},localStorage:{getItem:k=>store.get(k)||null,setItem:(k,v)=>store.set(k,v),removeItem:k=>store.delete(k)},location:{hash:''},navigator:{},addEventListener(){},setInterval(){},setTimeout:fn=>{fn();return 1},requestAnimationFrame:()=>1,cancelAnimationFrame(){}};ctx.window=ctx;vm.createContext(ctx);const run=s=>vm.runInContext(s,ctx);run(require('./runtime.js'));const test=(name,fn)=>{fn();console.log('PASS',name)};

run("var before=JSON.stringify({G,E,M,SKL,FL,RM})");

// Check the same characters and poses on the atlas used by the current game.
const portraits=new Set()
for(const id of ['Cu','Ag','Au','Pt']){
 for(const state of ['n','a','h','k','j','f']){
  const tag=run("chr('"+id+"','"+state+"')")
  assert(tag.includes('data-beast="'+id+'"'))
  assert(tag.includes('pose-'+state+' '))
  const image=tag.match(/--small:url\(\.\/assets\/([\w-]+\.webp)\)/)[1]
  assert(fs.existsSync(__dirname+'/../assets/'+image))
  assert.equal(image[0],({a:'p',f:'p',k:'k',j:'j'})[state]||'a')
  assert(!/NaN|undefined|\sid=/.test(tag))
  if(state==='n')portraits.add(image+tag.match(/--pos:[^"]+/)[0])
 }
}
assert.equal(portraits.size,4)
assert.equal(run('JSON.stringify({G,E,M,SKL,FL,RM})'),run('before'))
for(const id of run('Object.keys(M)')){
 assert.equal(run("chr('"+id+"')"),run("studio.sprite('"+id+"','n')"))
}
const css=fs.readFileSync(__dirname+'/../studio.css','utf8')
assert(css.includes('@media(prefers-reduced-motion:reduce){.beast,.spriteArt,.spark,.castArt{animation:none!important'))
for(const state of ['a','h','j','f'])assert(css.includes('.beast.pose-'+state+' .spriteArt'))
console.log('PASS Cu, Ag, Au and Pt have distinct illustrated frames for all six states, preserve game data and respect reduced motion')
