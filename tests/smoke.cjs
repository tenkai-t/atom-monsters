// Run with Node and Playwright. Everything uses a temporary, isolated browser profile.
const {chromium} = require('playwright');
const assert = require('node:assert/strict');
const http = require('node:http');
const fs = require('node:fs/promises');
const path = require('node:path');
const types = {'.js':'text/javascript','.css':'text/css','.html':'text/html','.webp':'image/webp','.svg':'image/svg+xml','.png':'image/png','.webmanifest':'application/manifest+json'};
const server = http.createServer(async (req,res) => {
  const url = new URL(req.url,'http://localhost');
  const file = url.pathname.replace(/\/$/,'/index.html');
  if (!/^\/atom-monsters\/(assets\/)?[\w.-]+$/.test(file) || !types[path.extname(file)]) {
    res.writeHead(404).end();
    return;
  }
  try {
    const body = await fs.readFile(path.join(__dirname,'..',file.slice('/atom-monsters/'.length)));
    res.writeHead(200,{'Content-Type':types[path.extname(file)]});
    res.end(body);
  } catch { res.writeHead(404).end(); }
});

async function main(){
  const errors=[];
  await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
  const browser = await chromium.launch({executablePath:process.env.CHROMIUM_PATH});
  try {
    const page = await browser.newPage({viewport:{width:375,height:812},isMobile:true,hasTouch:true});
    page.on('pageerror',err=>errors.push(err.message));
    page.on('dialog',dialog=>dialog.accept());
    const click = command => page.locator('[data-a="lab:'+command+'"]').first().click();
    await page.goto('http://127.0.0.1:'+server.address().port+'/atom-monsters/');
    await click('begin');
    await click('skip');
    await page.evaluate(()=>nv('zukan'));
    assert.equal(await page.locator('.atomCell').count(),118);
    assert.equal(await page.evaluate(()=>Object.keys(M).length),208);
    await click('entry.Og');
    await click('close');
    await page.evaluate(()=>nv('fuse'));
    await click('recipes');
    await click('tree.0');
    await click('reveal.0');
    await click('fill.0');
    const review = page.locator('.fusion-actions button[onclick="fuse()"]');
    await review.click();
    await click('close');
    assert.equal(await page.evaluate(()=>G.r.length),3);
    await review.click();
    await click('confirmFuse');
    await click('close');
    assert.equal(await page.evaluate(()=>G.r.length),2);
    // Exercise every recipe in a test inventory. Only suppress rendering of intermediate lists.
    const total = await page.evaluate(()=>{
      const render=draw, snapshot=normalizeSave(saveEnvelope());
      draw=()=>{};
      try{
        for(const silent of [false,true])for(const [i,r] of RR.entries()){
          const fail=reason=>{throw Error('Recipe '+i+' '+eq(r)+' '+reason)};
          newG();
          E=[];G.rg=6;S='fuse';G.quickFx=silent;
          const site=reactionFacilitySites()[0];
          G.px=site.x;G.py=site.y;
          F={s:[],c:0};
          for(const [id,q] of Object.entries(r.i)){
            for(let n=0;n<q;n++)F.s.push(add(id,3,0).u);
          }
          if(r.c)F.c=add(r.c,4,0).u;
          const start=G.nu, materials=F.s, catalyst=F.c;
          if(!bal(r)||!recipeInfo(r)||forge.plan()?.r!==r)fail('plan');
          forge.pending=forge.plan();
          forge.complete();
          const out=[...document.querySelectorAll('.births .beast')].map(el=>el.dataset.beast).sort();
          const wanted=Object.entries(r.o).flatMap(([k,n])=>Array(n).fill(k)).sort();
          if(silent&&document.querySelector('.fusionShow')?.closest('dialog[open]'))fail('skip');
          if(!silent&&out.join()!==wanted.join())fail('art '+out);
          if(!silent&&r.i.H2===2&&r.o.H2O===2&&document.querySelectorAll('.waterBirth .births .beast').length!==2)fail('water');
          lab.close();
          const data=normalizeSave(JSON.parse(localStorage.am1)).G;
          if(!data.rd[i]||materials.some(u=>data.r.some(m=>m.u===u)))fail('inputs');
          if(catalyst&&!data.r.some(m=>m.u===catalyst))fail('catalyst');
          const kids=data.r.filter(m=>m.u>=start);
          for(const [id,q] of Object.entries(r.o)){
            if(!data.got[id]||kids.filter(m=>m.id===id&&m.lv===3&&m.parents?.length===materials.length).length!==q)fail('outputs');
          }
        }
      }finally{
        draw=render;installSave(snapshot);save();draw();
      }
      return RR.length;
    });
    assert.equal(total,102);
    await page.waitForFunction(()=>!!navigator.serviceWorker.controller);
    await page.context().setOffline(true);
    await page.reload();
    await click('continue');
    assert.ok(await page.evaluate(()=>G.got.H2&&G.rd[0]&&G.r.length===2));
    for(const width of [320,375,390,430,1024]){
      await page.setViewportSize({width,height:width===320?568:812});
      for(const screen of ['field','fuse','train','zukan','club','shop','map','save']){
        const w=await page.evaluate(s=>{nv(s);return document.documentElement.scrollWidth},screen);
        assert.equal(w,width,screen+' at '+width+'px');
      }
    }
    assert.deepEqual(errors,[]);
    console.log('OK: title, guide, catalog, fusion, '+total+' recipes with and without the result sequence, offline continue, layout');
  } finally { await browser.close(); }
}
main().catch(e=>{console.error(e);process.exitCode=1}).finally(()=>server.close());
