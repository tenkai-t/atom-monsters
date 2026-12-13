'use strict';
const catalog={
  mode:'table',scale:1,q:'',filter:'',advanced:false,
  status(id){
    const held=G.r.some(m=>m.id===id),made=speciesRecipes(id).some(i=>G.rd?.[i]);
    return [G.got[id]?'仲間にした':G.seen[id]?'遭遇済み':'未遭遇',held?'所持中':'',made?'配合済み':'',(G.variants||{})[id]||G.r.some(m=>m.id===id&&(m.gl||m.shiny))?'特殊個体':''].filter(Boolean)
  },
  render(){
    const n=Object.keys(G.got).length,total=Object.keys(M).length;
    $('app').innerHTML=`<h1>発見図鑑</h1><p class="sub">仲間にした数　${n} / ${total}　（${Math.floor(n/total*100)}%）</p><div class="labtools">${btn('claim','報酬を受け取る '+Math.max(0,Math.floor(n/4)-G.cl)*100+'G','',Math.floor(n/4)<=G.cl?'disabled':'')}${btn('level',this.advanced?'くわしい説明':'やさしい説明')}</div><div class="labtools">${[['table','周期表'],['elements','元素一覧'],['other','分子・化合物']].map(([k,n])=>btn('mode.'+k,n,this.mode===k?'major':'')).join('')}</div><input class="labinput" id="catQuery" type="search" value="${htmlText(this.q)}" placeholder="図鑑を検索　ハクモ・H2O・gold"><div class="labtools"><select id="catFilter" class="labinput" aria-label="発見状況">${['','未遭遇','遭遇済み','仲間にした','所持中','配合済み','特殊個体'].map(x=>`<option value="${x}" ${this.filter===x?'selected':''}>${x||'すべての記録'}</option>`).join('')}</select></div>${btn('meet.-1','旅の仲間　ネムと各地の案内人　›','labwide')}<div id="atlasRows"></div><small>参考資料　<a href="https://periodic-table.rsc.org/" target="_blank" rel="noopener">英国王立化学会</a> ／ <a href="https://www.mext.go.jp/stw/series.html" target="_blank" rel="noopener">文部科学省</a></small>${navH()}`;
    $('catQuery').oninput=e=>{this.q=e.target.value;this.list()};$('catFilter').onchange=e=>{this.filter=e.target.value;this.list()};this.list()
  },
  list(){
    const table=this.mode==='table',ids=this.mode==='other'?Object.keys(M).filter(id=>!elements[id]):Object.keys(elements);
    const exact=sub(this.q.trim()),query=exact.toLowerCase(),matches=ids.filter(id=>{
      if(Object.hasOwn(M,exact))return id===exact&&(!this.filter||this.status(id).includes(this.filter));
      const el=elements[id];
      return (!this.filter||this.status(id).includes(this.filter))&&sub([BESTIARY[id]?.name,M[id]?.[0],M[id]?.[1],el?.name,el?.en,el?.read,el?.kind,el?.z,id].join(' ').toLowerCase()).includes(query)
    });
    const label=`<small>${matches.length}件　・　ミント色は仲間にした種類</small>`;
    const cell=id=>{
      const el=elements[id],e=el&&el.series,row=e?el.period+2:el?.period,col=e?el.z-(row===8?54:86):el?.group;
      const name=el?.name||short(id),symbol=el?.id||M[id][1];
      return btn('entry.'+id,table?`<small>${el.z}</small>${id}`:`${chr(id)}<b>${BESTIARY[id]?.name||name}</b><small>${symbol}　${name}</small><small>${this.status(id).join('・')}</small>`,(table?'atomCell ':'')+(G.got[id]?'collected':G.seen[id]?'met':''),table?`aria-label="${name}" style="grid-row:${row};grid-column:${col}"`:'');
    };
    $('atlasRows').innerHTML=label+(table?`<div class="labtools">${btn('zoom.down','－ 縮小')}${btn('zoom.up','＋ 拡大')}</div><small>横にスワイプできます。元素をタップして発見カードへ。</small><div class="atlasScroll"><div class="atomGrid" style="--tile:${Math.round(50*this.scale)}px">${matches.map(cell).join('')}<small style="grid-area:6/3">57–71</small><small style="grid-area:7/3">89–103</small></div></div>`:`<div class="labgrid album">${matches.map(cell).join('')}</div>`);
  },
  entry(id){
    const el=elements[id],meta=M[id],advanced=this.advanced;
    const recipes=RR.map((r,i)=>r.o[id]||r.i[id]||r.c===id?btn('tree.'+i,eq(r),'labwide'):'').join('');
    const title=el?el.name:short(id),note=el?.note||meta[9];
    const detail=el?`<b>原子番号 ${el.z}　${el.id} ／ ${el.en}</b><p>${el.read}</p><p>${note}</p>${advanced?`<p>第${el.period}周期　${el.group?el.group+'族':el.series}　${el.series?'':el.kind}<br>常温付近の単体　${el.state}</p><small>原子核に陽子が${el.z}個あります。${el.rx?'放射性元素。ゲームでは観測記録を読みます。':''}</small>`:''}`:`<b>${meta[1]}</b><p>${note}</p>${advanced?block('式の中の原子',Object.entries(atoms(id)).map(([a,n])=>btn('entry.'+a,short(a)+' '+n+'個')).join('')+'<small>結晶などでは、原子の数の比を表します。</small>'):''}`;
    const family=G.r.filter(m=>m.id===id&&m.parents?.length);
    const record=family.length?block('配合で生まれた仲間',family.map(m=>`<p><b>${unitName(m)}</b>　Lv${m.lv}<small>親　${m.parents.map(([k,u])=>htmlText(BESTIARY[k]?.name||k)+' #'+String(u).padStart(3,'0')).join(' ・ ')}</small></p>`).join('')):'';
    const sample=id==='H2O'?btn('water','ミナモの誕生を見る　›','labwide'):'';
    if(location.hash==='#sheet')return lab.dialog(title,studio.card(id)+sample+block('科学メモ',detail)+(BESTIARY[id].entry?btn('guard.'+id,'守り手の姿も見る','labwide'):''));
    lab.dialog(title,`${studio.card(id)}${sample}${record}<h3 class="science">科学メモ</h3><div class="guide"><div>${detail}</div></div>${btn('level.'+id,advanced?'やさしく見る':'もっとくわしく','labwide')}${meta?block(this.status(id).join(' ・ '),`<p>入手　${sourceOf(id)}</p><small>ゲームの特性　${TN[TR[id]]}<br>固有技　${lab.moveName?.(id)||SK[meta[8]][0]}</small>${lab.observeButton?.(id)||''}`):''}${recipes?`<details class="labbox"><summary>関連する配合と組成模型</summary>${recipes}</details>`:''}`)
  }
};
lab.pages.zukan=()=>catalog.render();
Object.assign(lab.buttons,{
  claim:()=>claim(),mode:k=>{catalog.mode=k;draw()},entry:id=>catalog.entry(id),
  level:id=>{catalog.advanced=!catalog.advanced;if(id)catalog.entry(id);else draw()},
  zoom:k=>{catalog.scale=Math.max(.92,Math.min(1.8,catalog.scale+(k==='up'?.22:-.22)));const el=document.querySelector('.atomGrid');el.style.setProperty('--tile',Math.round(50*catalog.scale)+'px')}
});
