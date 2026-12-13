'use strict';
// Append-only recipe indices preserve older discovery logs. Models count pieces, not synthesis routes.
const formulaLabel=id=>id.replace(/\d/g,d=>'₀₁₂₃₄₅₆₇₈₉'[+d]);
const sourceOf=id=>REG.filter(r=>r[1].includes(id)).map(r=>r[0]).join('・')||(RM[id]?'希少な乱入・比較研究':lab.observation?.(id)||'配合で入手');
const speciesRecipes=id=>RR.map((r,i)=>r.o[id]?i:-1).filter(i=>i>=0);
const modelGroups=[
 ['塩化','LiCl NaCl KCl MgCl2 CaCl2 ZnCl2 CuCl2 AlCl3 FeCl2 FeCl3 AgCl'],
 ['フッ化','LiF NaF KF MgF2 CaF2 ZnF2 CuF2 AlF3 FeF2 FeF3 AgF'],
 ['酸化','Li2O Na2O K2O MgO CaO ZnO CuO Cu2O Al2O3 FeO Fe2O3 Ag2O'],
 ['硫化','Li2S Na2S K2S MgS CaS ZnS CuS Cu2S Al2S3 FeS Ag2S'],
 ['炭酸','Li2CO3 Na2CO3 K2CO3 MgCO3 CaCO3 ZnCO3 FeCO3 Ag2CO3'],
 ['硫酸','Li2SO4 Na2SO4 K2SO4 MgSO4 CaSO4 ZnSO4 CuSO4 FeSO4 Ag2SO4']
];
modelGroups.forEach(([group,ids],groupIdx)=>ids.split(' ').forEach((id,n)=>{
  const raw=Object.fromEntries([...id.matchAll(/([A-Z][a-z]?)(\d*)/g)].map(m=>[m[1],+(m[2]||1)]));
  const base=Object.keys(raw)[0],z=Object.entries(raw).reduce((sum,[a,q])=>sum+zof(a)*q,0);
  const note=Object.entries(raw).map(([a,q])=>short(a)+q+'個').join('、')+'の比を表す式だよ。';
  if(!M[id]){
    const suffix=base==='Fe'?(/(Cl3|F3|Fe2O3)/.test(id)?'（III）':'（II）'):base==='Cu'?(id.startsWith('Cu2')?'（I）':'（II）'):'';
    M[id]=[group+short(base)+suffix,formulaLabel(id),2,76+n*3,20+n%5,16+groupIdx,12+n%7,['ionic'],['water','oxid','none','acid','base','water'][groupIdx],note,z];
    TR[id]=['hard','volt','regen'][(n+groupIdx)%3];BS[id]='s';ZT[id]=z;crystalIDs.push(id);
    atomColors[id]=`hsl(${(groupIdx*66+n*14)%360} 52% 68%)`;
  }
  const r={i:raw,o:{[id]:1},model:true};
  if(RR.some(a=>sameMS(a.i,r.i))||!bal(r))throw Error('Invalid model '+id);
  RR.push(r);
  RECIPE_INFO[recipeKey(r)]={cat:'組成模型',cond:'模型ピースを数えるゲーム',text:note+' 実物の合成反応ではありません。'};
}));
const forge={
  stock(id){return G.r.filter(m=>!m.lock&&m.id===id)},
  state(r){
    const enough=Object.entries(r.i).every(([id,q])=>this.stock(id).length>=q);
    if(!enough)return '素材不足';
    const cond=reactionCheck(r,G.r.find(m=>m.id===r.c));
    return cond.ok?'作成可能':cond.missing[0].includes('触媒枠')?'触媒不足':'設備不足';
  },
  list(){
    lab.dialog('配合ツリー',`<small>発見 ${Object.keys(G.rd||{}).length} / ${RR.length}　・　組成模型は原子数のパズルです。</small><input type="search" id="forgeQuery" placeholder="作りたい仲間　例：水、H2O"><div class="labtools"><select id="forgeStatus" aria-label="条件"><option value="">すべてのレシピ</option>${['作成可能','素材不足','触媒不足','設備不足','未発見','発見済み','組成模型'].map(s=>`<option>${s}</option>`).join('')}</select></div><div id="forgeRows"></div>`);
    const states=RR.map(r=>this.state(r));
    const show=()=>{
      const q=sub($('forgeQuery').value.toLowerCase().trim()),k=$('forgeStatus').value;
      $('forgeRows').innerHTML=RR.map((r,i)=>{
        const known=!!G.rd?.[i],label=Object.keys(r.o).map(id=>short(id)+' '+M[id][1]+' '+(BESTIARY[id]?.name||'')).join(' ・ ');
        if(!sub(label.toLowerCase()).includes(q)||k&&![states[i],known?'発見済み':'未発見',r.model?'組成模型':''].includes(k))return '';
        return btn('tree.'+i,`<span class="${known?'mint':''}">${known?'✓':'◇'} ${label}</span><small>${r.model?'組成模型':'配合'}　／　${states[i]}　›</small>`,'labwide');
      }).join('')||'<p>一致するレシピがありません。</p>';
    };$('forgeQuery').oninput=$('forgeStatus').onchange=show;show();
  },
  branch(i,times=1,trail=[]){
    const r=RR[i];if(!r||trail.includes(i)||trail.length>5)return '';
    return Object.entries(r.i).map(([id,count])=>{
      const n=count*times,have=this.stock(id).length,need=Math.max(0,n-have);
      const subIndex=speciesRecipes(id).find(k=>!trail.includes(k)&&i!==k&&k!==10&&k!==11&&k!==16&&k!==17&&k!==32);
      const subRecipe=RR[subIndex];
      return `<div class="twig"><b class="${need?'gold':'mint'}">${short(id)} ${M[id][1]}　${have} / ${n}</b><small>${need?'あと'+need+'体':'✓ そろった'}　${sourceOf(id)}</small>${subRecipe?`<details ${need?'open':''}><summary>${eq(subRecipe)}</summary>${this.branch(subIndex,Math.ceil((need||n)/subRecipe.o[id]),[...trail,i])}${btn('tree.'+subIndex,'この配合を開く')}</details>`:''}</div>`;
    }).join('');
  },
  tree(i,reveal=false){
    i=+i;const r=RR[i],known=G.rd?.[i],info=recipeInfo(r),rule=REACTION_RULES[r.conditionKey];
    lab.dialog(r.model?'組成模型':'必要な素材',`<div class="guide"><div style="width:74px">${chr(Object.keys(r.o)[0])}</div><div><b>${fstr(r.o)}</b><small>${Object.keys(r.o).map(id=>BESTIARY[id].name).join('・')}</small><small>${known?'発見済み':'未発見'} ／ ${this.state(r)}</small></div></div>${!known&&!reveal?block('手がかり',`${Object.keys(r.i).map(id=>M[id][1]).join(' と ')} の仲間が必要だよ。${btn('reveal.'+i,'必要な数と入手先を見る','labwide major')}`):`${block(eq(r),`<small>${info?.text||''}</small>${rule?`<p>設備　${rule.dest}</p>`:''}${r.c?`<p>触媒　${short(r.c)}（消費なし）・${sourceOf(r.c)}</p>`:''}${this.branch(i)}<small>所持数から配合ロック中の仲間を除いています。</small>`)}${btn('fill.'+i,'手持ちの素材を選択','major labwide')}`}${btn('recipes','一覧へ戻る','labwide')}`);
  },
  fill(i){
    const r=RR[i];lab.go('fuse');FUSEQ9='';
    F.s=Object.entries(r.i).flatMap(([id,n])=>this.stock(id).sort((a,b)=>this.weight(a)-this.weight(b)).slice(0,n).map(m=>m.u));
    F.c=G.r.find(m=>m.id===r.c&&!F.s.includes(m.u))?.u||0;
    msg=this.state(r)+'　'+eq(r);draw();scrollTo(0,0);
  },
  weight:m=>m.lv+100*!!m.p+200*!!m.fav+150*!!m.rsv,
  plan(){
    const ms=(F.s||[]).map(byUID).filter(Boolean),ct=byUID(F.c),cnt={};
    ms.forEach(m=>cnt[m.id]=(cnt[m.id]||0)+1);
    const r=RR.find(r=>sameMS(r.i,cnt));if(!r||ms.some(m=>m.lock)||ms.includes(ct)||!reactionCheck(r,ct).ok)return null;
    const outs=Object.entries(r.o).flatMap(([id,q])=>Array(q).fill(id));
    const top=structuredClone(ms).sort((a,b)=>b.lv-a.lv),child={id:outs[0]};
    inh(child,top[0],top[1]||top[0]);
    const team=party().filter(m=>!ms.includes(m)).map(unitName);
    if(ms.some(m=>m.p))team.push(short(outs[0]));
    const level=Math.floor(ms.reduce((a,m)=>a+m.lv,0)/ms.length);
    return {r,ms,ct,outs,child,team,level};
  },
  review(){
    const p=this.plan();if(!p)return;
    const {r,ms,child,team,level}=p;
    const labels=m=>[m.p?'編成中':'',m.rsv?'控え':'',m.fav?'お気に入り':'',m.lv>1||Object.values(m.pt||{}).some(Boolean)?'育成済み':'',m.gl||m.shiny||RM[m.id]||M[m.id][2]>=3?'希少':''].filter(Boolean).join('・');
    lab.dialog('配合の最終確認',`<b class="mint">${eq(r)}</b>${block('誕生する仲間　Lv'+level,Object.entries(r.o).map(([id,q])=>`<div class="guide"><span style="width:48px">${chr(id)}</span>${short(id)} ×${q}</div>`).join('')+`<small>先頭の仲間の継承　${child.sk.map(s=>SKL[s].n+' '+(child.pt[s]||0)).join('・')} ${child.evo?'★進化あり':''}</small>`)}${block('素材は元に戻せません',ms.map(m=>`<div>${unitName(m)} Lv${m.lv} <b class="gold">${labels(m)}</b></div>`).join('')+(r.c?`<p>触媒の${short(r.c)}は残ります。</p>`:''))}<p>配合後の編成　${team.join('・')}</p>${btn('confirmFuse','この内容で配合する','major labwide')}${btn('close','やめる','labwide')}`);
    this.pending=p;
  },
  complete(){
    const p=this.pending;this.pending=null;
    const now=this.plan();if(!p||S!=='fuse'||!now||p.r!==now.r||!p.ms.every((m,i)=>now.ms[i]===m))return;
    lab.close();
    const fresh=!G.rd?.[RR.indexOf(p.r)],u=G.nu;
    this.commit();
    const kids=G.r.filter(m=>m.u>=u);if(!kids.length)return;
    for(const m of kids){m.parents=p.ms.map(x=>[x.id,x.u]);m.method='配合'}
    save();lab.chime?.('fusion');
    if(G.quickFx)return;
    this.reveal(p.ms,kids,fresh,p.r);
  },
  reveal(parents,kids,fresh,r,sample=false){
    const water=r.i.H2===2&&r.o.H2O===2;
    const birth=water?'ミナモが2体、誕生！':Object.entries(r.o).map(([id,n])=>BESTIARY[id].name+' × '+n).join(' ・ ');
    const rows=kids.map(m=>btn('entry.'+m.id,unitName(m)+'　Lv'+m.lv+'　›','bornEntry')).join('');
    const note=water?`<section class="countAtoms"><b>式の読み方</b><p>先頭の <em>2</em> は分子が2個という意味。<br>H₂O の小さな <strong>₂</strong> は、水分子1個に水素原子が2個あるという意味だよ。</p><p>式の左も右も、水素原子4個と酸素原子2個だね。</p></section>`:'';
    const formula=water?'<em>2</em>H<strong>₂</strong> ＋ O<strong>₂</strong> → <em>2</em>H<strong>₂</strong>O':eq(r);
    lab.dialog(sample?'ミナモの誕生　見本':fresh?'初発見！':'配合成功',`
      <div class="formula">${formula}</div>
      <div class="fusionShow${water?' waterBirth':''}"><div>${parents.map(m=>`<span>${chr(m.id)}</span>`).join('')}</div><div class="births">${kids.map(m=>`<span>${chr(m.id,'j')}</span>`).join('')}</div></div>
      <section class="birthRecord"><b>${birth}</b>${sample?'<small>見本のため、仲間やセーブデータは変わりません。</small>':`<div>${rows}</div><small>${kids[0].evo?'スキル進化！ ':''}${kids[0].gl?'希少な輝きを継承！ ':''}図鑑に記録しました</small>`}
      ${water?'<small>ゲームでは、耳先と冠羽に親の面影が残るよ。</small>':''}</section>
      ${note}${r.model?'<p class="modelHint">組成模型は、元素の数の比を合わせるパズルです。</p>':''}
      ${btn('close',sample?'閉じる':'配合所に戻る','major labwide')}${sample?'':btn('quickFx','次回から演出を省略','labwide')}`);
    window.arenaView?.birth(parents,kids,sample)
  },
  sample(){
    const r=RR.find(x=>x.i.H2===2&&x.o.H2O===2);
    const show=map=>Object.entries(map).flatMap(([id,n])=>Array.from({length:n},()=>({id})));
    this.reveal(show(r.i),show(r.o),false,r,true)
  },
  commit:fuse
};
fuse=()=>forge.review();
Object.assign(lab.buttons,{
 water:()=>forge.sample(),recipes:()=>forge.list(),tree:i=>forge.tree(i),reveal:i=>forge.tree(i,true),fill:i=>forge.fill(i),confirmFuse:()=>forge.complete(),
 quickFx:()=>{G.quickFx=!G.quickFx;save();lab.close();draw()},
 lock:u=>{const m=byUID(u);if(m){m.lock=!m.lock;save();draw()}}
});
lab.after.push(s=>{
  if(s==='fuse'){
    $('app').querySelector('h1').insertAdjacentHTML('afterend',`<div class="labtools">${btn('recipes','配合ツリー・逆引き','major')}${btn('quickFx',G.quickFx?'演出 OFF':'演出 ON')}</div>`);
    const go=document.querySelector('.fusion-actions [onclick^="fuse"]');go.disabled=!forge.plan();go.textContent='配合内容を確認';
    forge.rows(0);
  }
  const d=document.querySelector('.roster-detail[data-uid]');if(d){const m=byUID(d.dataset.uid);d.insertAdjacentHTML('afterbegin',btn('lock.'+m.u,m.lock?'🔒 配合ロックを解除':'配合から保護する','labwide'))}
});
// Build only the visible page of portraits, including while typing or after a selection.
forge.rows=function(offset=0){
  if(S!=='fuse')return;
  const list=document.querySelector('#app>.list');if(!list)return;
  const key=sub(FUSEQ9.trim().toLowerCase()),limit=24;
  const rows=key?G.r.filter(m=>sub((M[m.id][0]+' '+(BESTIARY[m.id]?.name||'')+' '+M[m.id][1]+' '+(m.nick||'')+' #'+String(m.u).padStart(3,'0')+' lv'+m.lv).toLowerCase()).includes(key)):G.r;
  if(this.lastKey!==key)this.offset=0;
  this.lastKey=key;
  const n=Math.max(0,Math.min(offset===0?this.offset||0:offset-1,Math.max(0,Math.floor((rows.length-1)/limit)*limit)));this.offset=n;
  const prev=btn('matPage.'+(n-limit+1),'前へ','',n?'':'disabled'),next=btn('matPage.'+(n+limit+1),'次へ','',n+limit<rows.length?'':'disabled');
  const pages=rows.length>limit?`<div class="labtools">${prev}${Math.floor(n/limit)+1} / ${Math.ceil(rows.length/limit)}${next}</div>`:'';
  const picked=new Set(F.s||[]);
  list.innerHTML=pages+rows.slice(n,n+limit).map(m=>{
    const chosen=picked.has(m.u)||F.c===m.u;
    return item(m,chosen?'sel':'','pick').replace('<button ',`<button ${m.lock&&!F.cm?'disabled':''} `).replace('</span></button>',`<small> #${m.u} ${htmlText(m.nick||'')} ${m.lock?'🔒配合保護':''}${m.fav?'★':''}${m.shiny?' ✦色違い':''}</small></span></button>`)
  }).join('')+pages;
  const count=$('fuseCount9');if(count)count.textContent=key?'該当 '+rows.length+'体':'';
};
lab.buttons.matPage=n=>{forge.rows(+n);$('fuseSearch9')?.scrollIntoView({block:'center'})};
