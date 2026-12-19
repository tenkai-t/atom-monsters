// The original VM tests provide fake storage and elements. Keep game logic in
// the actual scripts, in document order. Browser tests exercise the 3D modules.
const fs=require('node:fs'),dir=__dirname+'/../'
const scripts=Array.from(fs.readFileSync(dir+'index.html','utf8').matchAll(/<script src="\.\/(\w+\.js)\?/g),m=>m[1])
const setup=`
const scrollY=0,matchMedia=()=>({matches:false}),innerWidth=390,innerHeight=844
window.scrollTo=()=>{}
window.clearTimeout=()=>{}
const select=document.querySelector,lookup=document.getElementById
document.getElementById=id=>{const el=lookup(id);el.children??=[];return el}
document.querySelector=q=>{
 if(q==='dialog[open]')return ['researchDialog','labdlg','rematchDialog','moreMenu'].map(lookup).find(d=>d.open)||null
 if(q.includes('roster-detail'))return null
 return select(q)
}
document.head={appendChild(){}}
document.documentElement={dataset:{},classList:{add(){},remove(){},toggle(){}}}
`
module.exports=setup+';\n'+scripts.slice(0,scripts.indexOf('trail.js')).map(f=>fs.readFileSync(dir+f,'utf8')).join(';\n')+';\nload();'
