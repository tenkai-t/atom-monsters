const {chromium}=require('playwright'),fs=require('fs'),path=require('path'),assert=require('assert/strict');
if(!process.argv[2])throw Error('Provide the directory of v2.10 as the first argument');
let dir=path.resolve(process.argv[2]);
const http=require('http').createServer((q,r)=>{
 let file=path.join(dir,q.url.split('?')[0].replace(/\/$/,'/index.html'));
 if(!file.startsWith(dir+path.sep))return r.end();
 fs.readFile(file,(err,out)=>{r.writeHead(err?404:200,{'Content-Type':({js:'text/javascript',webp:'image/webp',css:'text/css',html:'text/html',png:'image/png',svg:'image/svg+xml'})[file.split('.').pop()]||'application/json'});r.end(out)})
});
http.listen(0,'127.0.0.1');http.unref();
(async()=>{const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH});try{
const p=await browser.newPage({viewport:{width:+process.env.W||390,height:+process.env.H||844},isMobile:true,hasTouch:true,serviceWorkers:"block"}),err=[];
p.on('pageerror',e=>err.push(e.message));p.setDefaultTimeout(4000);
const e=s=>p.evaluate(s),b=name=>p.locator('[data-a="lab:'+name+'"]').first().click();
const url='http://127.0.0.1:'+http.address().port+'/';
await p.goto(url);await b('begin');await b('skip');
const fixtures=await p.evaluate(async()=>{
  nv('save');
  let m=G.r[0];Object.assign(m,{nick:'つきみ',fav:true,lock:true,shiny:true,hue:149,gl:2,friend:80,parents:[['H',12],['O',13]]});
  save();for(const n of [1,2,3])HD.sv('s'+n);
  await codeOut();
  const code=SCODE,auto=localStorage.am1;
  nv('field');fight({id:'Na',lv:3,boss:'b'});save();
  const battle=localStorage.am1;
  localStorage.am1=auto;
  return {code,auto,battle}
});
assert.ok(fixtures.code.startsWith('AM2.'));
dir=path.resolve(__dirname,'..');
const check=async k=>{
 const info=await p.evaluate(()=>[G.r[0].nick,G.r[0].id,G.r[0].u,G.r[0].fav,G.r[0].lock,G.r[0].shiny,G.r[0].gl,G.r[0].friend,G.r[0].parents,G.r.filter(m=>m.p).length,!!G.got.H,!!G.got.O]);
 assert.deepEqual(info,['つきみ','H',1,true,true,true,2,80,[['H',12],['O',13]],3,true,true],k+' '+JSON.stringify(info)); console.log(k,'OK')
};
await p.goto(url+'?phase=next');await b('continue');await check('auto');
for(let n=1;n<=3;n++){
 await p.evaluate(i=>{G.r[0].nick='test';HD.sv('l'+i)},n); await check('slot '+n)
}
await p.evaluate(async c=>{G.r[0].nick='test';nv('save');$('sc').value=c;await codeIn()},fixtures.code);await check('AM2');
await p.evaluate(v=>{localStorage.am1=v;load();S='title';draw()},fixtures.battle);
await b('continue');await check('battle');assert.equal(await e("S==='b3'&&B3.Ep.some(m=>m.id==='Na'&&m.boss==='b')"),true);
console.log('resumed',await p.locator('#ue1').innerText());
assert.deepEqual(err,[]);
}finally{await browser.close()}})().catch(e=>{console.error(e);process.exitCode=1});
