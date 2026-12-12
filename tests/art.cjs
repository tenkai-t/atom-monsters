// Run with Node and Playwright. Everything uses a temporary, isolated browser profile.
const {chromium} = require('playwright');
const assert = require('node:assert/strict');
const http = require('node:http');
const fs = require('node:fs/promises');
const path = require('node:path');
const types = {'.js':'text/javascript','.css':'text/css','.html':'text/html','.webp':'image/webp','.svg':'image/svg+xml','.png':'image/png','.webmanifest':'application/manifest+json'};
let disconnected=false;
const server = http.createServer(async (req,res) => {
  if(disconnected){res.writeHead(503).end();return}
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
    const click = command => page.locator('[data-a="lab:'+command+'"]:visible').first().click();
    const url='http://127.0.0.1:'+server.address().port+'/atom-monsters/';
    page.setDefaultTimeout(30000);
    await page.goto(url+'#sheet');
    await page.waitForSelector('.portraitGrid button');
    const meta=await page.evaluate(async()=>{
      const ids=Object.keys(BESTIARY),actors=Object.keys(CAST);
      const check=(pass,...msg)=>{if(!pass)throw Error(msg.join(' '))};
      check(ids.length===new Set(ids.map(id=>BESTIARY[id].sheet+'-'+BESTIARY[id].i)).size,'duplicate sprite');
      const decoded={}, canvas=document.createElement('canvas'),ctx=canvas.getContext('2d',{willReadFrequently:true});
      async function validate(src,i,nx,ny){
        if(!decoded[src]){
          const image=new Image();image.src='./assets/'+src+'.webp';await image.decode();
          decoded[src]=image;
        }
        let img=decoded[src], w=img.width/nx,h=img.height/ny;
        for(const size of [32,48,96]){
          canvas.width=size;canvas.height=size;
          ctx.drawImage(img,i%nx*w,Math.floor(i/nx)*h,w,h,0,0,size,size);
          const rgba=ctx.getImageData(0,0,size,size).data;
          let n=0;
          for(let px=3;px<rgba.length;px+=4)if(rgba[px]>80)n++;
          check(n>size*size*.055&&n<size*size*.96,'empty or opaque',src,i,n);
        }
      }
      for(const id of ids){
        const {i,sheet,name,move,look}=BESTIARY[id];
        check(M[id]&&name&&move&&look,'design',id);
        for(const state of 'njahkf')check(chr(id,state).includes('data-beast="'+id+'"')&&chr(id,state).includes('pose-'+state),'pose',id,state);
        for(const [pose,prefix] of Object.entries({n:'a',j:'j',a:'p',k:'k'})){
          const key=prefix+sheet.slice(1);
          await validate(key,i,4,3);
          await validate(key+'-mini',i,4,3);
          const markup=chr(id,pose);
          check(markup.includes('--fine:url(./assets/'+key+'.webp)')&&markup.includes('--small:url(./assets/'+key+'-mini.webp)'),pose,id);
        }
        check(!chr(id).includes('sentinel'),'unwanted boss',id);
      }
      check(studio.leaders.length===16,'boss count');
      for(const [index,id] of studio.leaders.entries()){
        const key='b'+(1+Math.floor(index/8));
        await validate(key,index%8,4,2);
        await validate(key+'-mini',index%8,4,2);
        check(BESTIARY[id].entry&&studio.sprite(id,'n',true).includes('/'+key+'.webp'),'boss',id);
      }
      for(const a of actors){
        let r=CAST[a];
        for(let i=0;i<6;i++)await validate(r.src,6*r.row+i,6,2);
      }
      return [ids.length,actors.length,Object.keys(decoded).length]
    });
    assert.deepEqual(meta,[208,9,161]);
    assert.deepEqual(await page.evaluate(()=>['A','B','C'].map(k=>Object.values(BESTIARY).filter(d=>d.kind===k).length)),[149,40,19]);
    console.log('Sprites, speakers, sheets',meta);
    assert.equal(await page.locator('.portraitGrid button').count(),meta[0]);
    assert.equal(await page.locator('.contact .castArt').count(),meta[1]*6);
    for(const id of ['C','Co','CO','N','N2','H2O','H2O2','DME','Ag2SO4']){
      await page.locator('#galleryQ').fill(id);
      const results=await page.locator('.portraitGrid button:visible .beast').evaluateAll(els=>els.map(el=>el.dataset.beast));
      assert.deepEqual(results,[id]);
    }
    await page.locator('#galleryQ').fill('');
    await page.locator('#galleryKind').selectOption('C');
    assert.equal(await page.locator('.portraitGrid button:visible').count(),19);
    await page.locator('#galleryKind').selectOption('');
    await click('original');
    await page.locator('.sceneRef').evaluate(el=>el.decode());
    await click('guard.Na');
    assert.equal(await page.locator('.guardPair .sentinel').count(),1);
    await click('close');
    for(const width of [320,375,390,430,1024]){
      await page.setViewportSize({width,height:780});
      const sizes=await page.evaluate(()=>{
        const x=[];
        for(const state of ['n','tiny','black','a','j','k','f','h']){
          studio.gallery(state);
          const grid=document.querySelector('.portraitGrid');
          if(![...grid.querySelectorAll('.spriteArt')].every(item=>getComputedStyle(item).backgroundImage.includes('-mini.webp')))x.push('source '+state);
          if(document.documentElement.scrollWidth>innerWidth)x.push(state)
        }
        return x;
      });
      assert.deepEqual(sizes,[],'gallery at '+width+' '+sizes);
    }
    await click('poses.tiny');
    assert.equal(await page.locator('.portraitGrid.tiny .beast').first().evaluate(el=>el.offsetWidth),48);
    await click('entry.H');
    await click('pet.H');
    assert.equal(await page.locator('.artWindow .pose-j').count(),1);
    for(const [pose,src] of [['a','p1'],['k','k1'],['n','a1'],['j','j1']]){
      await click('petPose.H.'+pose);
      const image=await page.locator('.pet .pose-'+pose+':not(.preview) .spriteArt').evaluate(el=>getComputedStyle(el).backgroundImage);
      assert.ok(image.includes('/'+src+'.webp'),image);
    }
    await click('close');
    await page.goto(url+'?test=1');
    await click('settings');await click('artLite');await click('motion');await click('close');
    await page.reload();
    assert.ok(await page.evaluate(()=>document.body.matches('.motionOff.lowArt')));
    await page.goto(url+'?lite#sheet');
    await click('entry.H');
    await click('petPose.H.a');
    assert.ok(await page.locator('.pet .spriteArt').evaluate(el=>getComputedStyle(el).backgroundImage.includes('p1-mini.webp')));
    await page.goto(url+'?test=2');
    await click('settings');await click('artLite');await click('motion');await click('close');
    await click('begin');await click('skip');
    const actors=await page.evaluate(()=>{
      let found=[];
      for(let i=0;i<8;i++){
        if(!CAST[i])continue;
        G.rg=i;stories.open();
        found.push(document.querySelector('.conversation .castArt')?.dataset.actor);
        lab.close();
      }
      G.rg=0;return found
    });
    assert.deepEqual(actors,Array.from({length:meta[1]-1},(_,i)=>String(i)));
    for(const width of [320,375,390,430,1024]){
      await page.setViewportSize({width,height:780});
      const invalid=await page.evaluate(()=>{
        const failures=[];
        function check(test){if(document.documentElement.scrollWidth>innerWidth||[...document.querySelectorAll('dialog[open]')].some(d=>d.scrollWidth>d.clientWidth+2))failures.push(test)}
        for(const i of Object.keys(CAST)){studio.people(+i);check('cast '+i);lab.close()}
        for(const id of ['H','H2O','Au','NaCl','C2H5OH','Al2O3','Og','Ag2SO4'])if(BESTIARY[id]){
          catalog.entry(id);check('dex '+id);lab.close()
        }
        return failures;
      });
      assert.deepEqual(invalid,[],'layout at '+width+' '+invalid);
    }
    const remote=await page.evaluate(()=>{
      const ids=Object.keys(observatory.species),assert=(v,id)=>{if(!v)throw Error('remote '+id)};
      const snap=normalizeSave(saveEnvelope());
      try{
        for(let i=0;i<observatory.sites.length;i++){
          const group=observatory.ids(i),lv=observatory.sites[i][1];
          G.r[0].lv=lv-1;
          assert(!observatory.ready(group[0]),'locked '+i);
          G.r[0].lv=lv;
          observatory.site(i);
          assert(document.querySelectorAll('#labdlg .signal .beast').length===group.length,'portraits '+i);
          for(const id of group){
            assert(observatory.ready(id),id);
            observatory.signal(id);
            assert(document.querySelector('.signal.large .beast')?.dataset.beast===id,id);
          }
          const k=group[0],n=G.r.length;
          observatory.signal(k);
          observatory.match('H');
          assert(G.r.length===n,'incorrect match');
          observatory.match(k);
          assert(G.r.length===n+1&&G.r.at(-1).id===k&&!observatory.ready(k),'bond '+k);
          observatory.match(k);
          assert(G.r.length===n+1,'duplicate '+k);
          lab.close()
        }
        return ids.length
      }finally{installSave(snap);save();draw()}
    });
    assert.equal(remote,95);
    const battles=await page.evaluate(()=>{
      let n=0;
      const snapshot=normalizeSave(saveEnvelope());
      try{
        for(const [level,pair] of BOSS.entries()){
          G.rg=level;
          for(let k=0;k<2;k++){
            const id=pair[k],e={id,boss:k?'b':'m',lv:3};
            S='field';journey.warn(e);
            if(document.querySelector('#labdlg .sentinel')?.dataset.beast!==id)throw Error('boss warning '+id);
            lab.onClose=null;lab.close();journey.boss=null;
            fight(e);
            const boss=B3.Ep.find(m=>m.boss);
            if(!boss||boss.id!==id)throw Error('missing boss '+id);
            for(const v of 'nahkn'){
              ex(boss,v);
              if(EL(boss).querySelector('.sentinel.pose-'+v)?.dataset.beast!==id)throw Error('battle sprite '+id+' '+v);
            }
            B3=null;n++;
          }
        }
        return n;
      }finally{installSave(snapshot);save();draw()}
    });
    assert.equal(battles,16);
    // Hold a large frame back, then check that the small version switches in place.
    const slow=await browser.newContext({serviceWorkers:'block'});
    const card=await slow.newPage();
    let resume;
    const gate=new Promise(resolve=>{resume=resolve});
    await card.route('**/assets/p19.webp',async route=>{await gate;await route.continue()});
    await card.goto(url+'#sheet');
    await card.locator('#galleryQ').fill('ハクギン');
    await card.locator('.portraitGrid button:visible').click();
    await card.locator('[data-a="lab:petPose.Ag2SO4.a"]').click();
    const preview=card.locator('.pet .pose-a.preview .spriteArt');
    assert.ok(await preview.evaluate(el=>getComputedStyle(el).backgroundImage.includes('/p19-mini.webp')));
    resume();
    await card.locator('.pet .pose-a:not(.preview)').waitFor({timeout:5000});
    assert.ok(await card.locator('.pet .spriteArt').evaluate(el=>getComputedStyle(el).backgroundImage.includes('/p19.webp')));
    await slow.close();
    // A new player has only seen the title when the connection is lost.
    const fresh=await browser.newContext({viewport:{width:390,height:844},isMobile:true});
    const offline=await fresh.newPage();
    offline.on('pageerror',err=>errors.push(err.message));
    await offline.goto(url);
    await offline.waitForFunction(()=>!!navigator.serviceWorker.controller);
    disconnected=true;
    await fresh.setOffline(true);
    await offline.goto(url+'?offline#sheet');
    await offline.waitForSelector('.portraitGrid button');
    const count=await offline.evaluate(async()=>{
      const groups=Array.from(new Set(Object.values(BESTIARY).map(d=>d.sheet.slice(1))));
      const packs=[...groups.flatMap(i=>['a','j','p','k'].map(k=>k+i)),'b1','b2'];
      for(const key of packs){
        const pic=new Image();pic.src='./assets/'+key+'.webp';await pic.decode();
        if(pic.naturalWidth!==4*('ab'.includes(key[0])?112:88))throw Error('offline '+key+' '+pic.naturalWidth);
      }
      return packs.length
    });
    assert.equal(count,78);
    await fresh.close();
    assert.deepEqual(errors,[]);
    console.log('OK: all registered species, portraits, expressions, scenes, sizes and offline art',count);
  } finally {await browser.close()}
}
main().catch(e=>{console.error(e);process.exitCode=1}).finally(()=>server.close());
