'use strict';
// Stories share the existing first-clear flags. The side requests never remove companions.
const chapters=[
 ['結晶の鑑定士・ミオ','白い結晶の正体','平原の白い結晶。金属のナトリウムと、同じものだと思う？','電気の観測記録がそろったね。北の資料庫で結晶の名前を確かめよう。','結晶は塩化ナトリウム。白い結晶の道しるべを立てたよ。','NaCl','晶洞の小道','食塩に含まれるのは？','ナトリウムイオン','ナトリウムの金属片','結晶灯','◇'],
 ['樹医・モク','光を忘れた巨木','大樹の葉が眠ったままだ。炭素の通り道をたどってくれない？','模型が光った！ 根元の記録に光合成の手がかりがあるぞ。','葉に光が戻ったよ。森の炭素が回り始めたんだ。','C','根っこの回廊','黒鉛とダイヤモンドに共通する元素は？','炭素','カルシウム','新芽','❧'],
 ['灯台守・ナミ','潮がひいたあと','消えた潮だまりに残った白い粒。水はどこに行ったのかな。','観測台が動いたよ。灯台にある記録と照らし合わせてね。','残った塩の記録をヒントに灯台のレンズを直せたよ。','Cl','ひみつの入江','水蒸気になっても変わらないのは？','水の分子の種類','水の体積','灯台の光','✧'],
 ['整備士・テツ','止まった鉱石列車','線路の信号がつかない。赤い鉱石と電線を調べてほしい。','電気が戻ったぞ。保存庫で線路を長持ちさせる工夫を探そう。','列車が再出発した！ 保護塗装のおかげで安心だ。','Fe','線路の下の坑道','鉄のさびを抑える工夫は？','塗装する','雨にさらす','坑道灯','▥'],
 ['飛行士・フウ','迷子の気球','気球が谷底に落ちたよ。空気と軽い気体の観測を手伝って。','浮力の標識を見つけたね。北の分子記録も確かめよう。','気球から見える雲の高さまで記録できたよ。','He','雲上の観測橋','空気の中でいちばん多い気体は？','窒素','酸素','浮遊気球','◯'],
 ['湖の案内人・スイ','こおりの手紙','氷に閉じこめられた記録を見つけたの。水との違いを調べよう。','分解の図は読めた？ 次は水に溶けたものが手がかりだよ。','水と氷は同じH₂O。手紙の秘密が解けて湖の道が光ったよ。','H2O','氷の下の庭','同じ重さの水が氷になると体積は？','増える','減る','水の波紋','≈'],
 ['技師・ユウ','ふたつの設計図','同じ数の原子が書かれた設計図が2枚。違うところを探して！','塔の動きが戻った。構造資料館にもう1枚の設計図があるよ。','原子のつながり方が違ったんだ。配管の街が動き始めたよ。','C2H5OH','塔の裏の工房','同じ分子式で構造が違う物質の関係は？','異性体','同位体','工房の明かり','⚙'],
 ['星の記録者・ルナ','遺跡にともる星','消えた空の星図を、ネオンの光の記録から復元しよう。','光学盤が応えているよ。遺跡の資料庫で最後の記録を！','星図が完成した。8つの地域をつなぐ光をずっと残していこう。','Ne','星図の小部屋','ネオンの放電管で特徴的な光は？','赤橙色','緑だけ','星座','✦']
];
const stories={
  open(){
    const i=region(),c=chapters[i],r=researchState(),n=researchCount(),s=G.extras?.[i]||{};
    const won=G.bk?.[i+':b'],done=r.claimed&&won;
    const tasks=regionResearch().points.map(p=>`<p>${r.found[p.id]?'✓':'○'} ${p.n}<small>${p.hint}</small></p>`).join('');
    lab.dialog('第'+(i+1)+'章　'+c[1],`${CAST[i]?studio.scene(i,c[done?4:n>=2?3:2],done?5:s.shown?2:n>=2?3:n?4:1):'<div class="guide">'+this.portrait(i)+c[0]+'<br>'+c[done?4:n>=2?3:2]+'</div>'}${block('物語の調査　'+n+'/3',tasks+`<p>${r.claimed?'✓':'○'} 研究所へ報告　${won?'✓':'○'} ボス撃破</p>${btn('dest.field','探索に戻る','labwide')}${btn('atlas','地図で場所を確認','labwide')}`)}${block('寄り道　'+short(c[5])+'を見せよう',`<small>仲間は残ります。お礼は誘引剤2個。<br>${sourceOf(c[5])}</small>${btn('showPartner',s.shown?'✓ 依頼完了':'仲間を見せる','labwide',s.shown||!G.r.some(m=>m.id===c[5])?'disabled':'')}`)}${block(c[6],`<small>3か所を報告すると入れる隠しエリア</small>${btn('trail',s.chest?'✓ 宝箱を発見済み':'秘密の道を進む','labwide',r.claimed?'':'disabled')}`)}`);
  },
  portrait(i){
    if(CAST[i])return studio.face(i);
    const hair=['#683f42','#424238','#425875','#704949','#93806c','#393c6d','#482d41','#8773bc'][i],color=['#f4d887','#83d8a4','#8fc8f1','#ed9c74','#a9aee9','#90efe5','#e998be','#e5cffe'][i];
    return `<svg viewBox="0 0 72 84" width="74" style="flex:none" aria-hidden="true"><circle cx="36" cy="43" r="35" fill="#133048"/><path fill="${color}" d="M7 80Q11 53 36 54T65 80Z"/><rect x="12" y="6" width="48" height="54" rx="20" fill="${hair}"/><rect x="16" y="18" width="40" height="40" rx="19" fill="#facbaa"/><path fill="${hair}" d="M14 34Q14 4 36 10T58 36L42 23 42 31 32 24Q23 34 14 34Z"/><path fill="none" stroke="#253347" stroke-width="3" stroke-linecap="round" d="M27 37v4m18-4v4M32 48q4 4 8 0"/><text font-size="18" text-anchor="middle" x="36" y="18" fill="${color}">${chapters[i][11]}</text><path fill="#f4fffa" d="M21 59l15 7 14-7-14 18z"/></svg>`
  },
  state(){G.extras??={};return G.extras[region()]??={}},
  trail(reset=true){
    const c=chapters[region()];if(!researchState().claimed)return;
    if(reset)this.x=20;
    const i=region(),walls=[[1,6,11,13,18,23],[5,7,8,13,15,16],[2,6,7,12,17,19],[1,3,6,8,11,13,18]][i%4];
    const inner=Array.from({length:25},(_,k)=>`<span style="background:${walls.includes(k)?'#355464':'#0a2432'}">${k===this.x?'◎':k===4?'▣':walls.includes(k)?c[11]:''}</span>`).join('');
    const directions=[-5,-1,5,1],labels=['↑','←','↓','→'];
    lab.dialog(c[6],`<small>◎ を動かして右上の宝箱 ▣ に進もう。</small><div class="trail">${inner}</div>${this.x===4?this.state().chest?'<p>この宝箱は開いています。</p>':`<b>${c[7]}</b><div class="labgrid">${[0,1].map(j=>btn('answer.'+(j^i%2),c[8+(j^i%2)])).join('')}</div><small id="trailHint"></small>`:`<div class="labtools">${directions.map((v,j)=>{const n=this.x+v;return btn('step.'+n,labels[j],'',n<0||n>=25||walls.includes(n)||Math.abs(n%5-this.x%5)>1?'disabled':'')}).join('')}</div>`}${btn('chapter','依頼に戻る','labwide')}`)
  }
};
lab.after.push(s=>{
  if(s!=='field')return;
  const i=region(),c=chapters[i],done=researchState().claimed&&G.bk?.[i+':b'];
  document.querySelector('.exp-summary').insertAdjacentHTML('beforebegin',btn('chapter',`<span class="guide">${stories.portrait(i)}<span><small>第${i+1}章　${c[0]}</small><br>${c[1]} ${done?'✓':'›'}</span></span>`,'labwide chapterBtn'));
  if(done)$('fw').insertAdjacentHTML('beforeend',Array.from({length:10},(_,n)=>`<span class="trailMark" style="top:${80+n*79}px;left:${n%2?220:470}px;animation-delay:-${n/2}s">${c[11]}</span>`).join(''));
});
lab.menu.push(btn('chapter','物語・依頼'));
Object.assign(lab.buttons,{
 chapter:()=>stories.open(),showPartner:()=>{const s=stories.state();if(s.shown||!G.r.some(m=>m.id===chapters[region()][5]))return;s.shown=true;G.it.l+=2;save();stories.open()},
 trail:()=>stories.trail(),step:k=>{stories.x=+k;stories.trail(false)},
 answer:k=>{
   if(+k)return $('trailHint').textContent='調査記録を思い出してみよう。もう一度選べるよ。';
   const s=stories.state();if(!s.chest&&researchState().claimed&&stories.x===4){s.chest=true;G.g+=150;G.it.hh=(G.it.hh||0)+1;save();sfx(920);lab.dialog('隠し宝箱を発見！','150G と 大回復薬を1個手に入れた。'+btn('chapter','依頼に戻る','labwide'))}
 }
});
