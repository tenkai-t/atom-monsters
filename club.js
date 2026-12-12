'use strict';
const club={
  modes:['連戦ラボ','ボスラッシュ','元素限定戦','低レベル挑戦'],
  quests(){
    const now=new Date(),day=Math.floor(Date.UTC(now.getFullYear(),now.getMonth(),now.getDate())/86400000),wk=Math.floor((day+3)/7);
    G.reports??={};
    return [['day',day,2,80,'本日の依頼'],['week',wk,10,350,'今週の依頼']].map(([key,id,count,gold,label])=>{
      if(!G.reports[key]||G.reports[key].id!==id)G.reports[key]={id,total:0};
      return {key,id,count,gold,label,r:G.reports[key]};
    })
  },
  badges(){
    const n=Object.keys(G.got).length;
    return [['新米研究員',true],['配合のたまご',!!Object.keys(G.rd||{}).length],['旅の研究者',n>=15],['結晶博士',Object.keys(G.rd||{}).length>=25],['地域の調査員',REG.every((_,i)=>regionalProgress(i).claimed)],['百の出会い',n>=100],['元素マスター',Object.keys(elements).every(k=>G.got[k])],['名誉館長',n===Object.keys(M).length]]
  },
  hub(){
    const titles=this.badges(),n=Object.keys(G.got).length;
    $('app').innerHTML=`<h1>マイ研究所</h1><small>研究ランク ${1+Math.floor((n+Object.keys(G.rd||{}).length+REG.filter((_,i)=>regionalProgress(i).claimed).length*3)/8)}　・　${titles.filter(t=>t[1]).at(-1)[0]}</small>${this.room()}<div class="labtools">${btn('exhibit','展示と内装を変更')}${btn('puzzle','配合パズル')}</div>${block('研究依頼',this.quests().map(({key,r,count,gold,label})=>`<div class="labline"><span>${label}<small>勝利 ${Math.min(r.total,count)} / ${count}　報酬 ${gold}G</small></span>${btn('pay.'+key,r.paid?'受領済':'受け取る','',r.paid||r.total<count?'disabled':'')}</div>`).join('')+'<small>連続ログインは不要。勝利数だけが日・週ごとにリセットされます。</small>')}${block('挑戦フロア',`<small>全3戦。途中で通常の探索に戻れます。ボンド・交代なし。敗北・撤退で連勝がリセットされます。</small>${this.modes.map((m,i)=>btn('trial.'+i,`${m}　${G.chain?.mode===i?G.chain.step:0}/3　›<small>${['現在の地域の相手','討伐済みボス3地域以上','H・O・Liだけで参加','パーティ全員 Lv5以下'][i]}　達成 ${G.medals?.[i]||0}回</small>`,'labwide')).join('')}`)}${block('称号と調査メダル',titles.map(([t,ok])=>`<span class="labtag ${ok?'mint':''}">${ok?'✓':'○'} ${t}</span>`).join('')+REG.map(([name,pool],i)=>{
      const ids=[...new Set(pool)],got=ids.filter(id=>G.got[id]).length;
      return btn('regional.'+i,`${name}　${got}/${ids.length}　${G.medalMap?.[i]?'✓':'＋100G'}`,'labwide',got<ids.length||G.medalMap?.[i]?'disabled':'')
    }).join(''))}${navH()}`;
  },
  room(){
    const display=G.displays?.map(byUID).filter(Boolean)||party(),lights=REG.filter((r,i)=>regionalProgress(i).claimed).length;
    return `<div class="displayRoom room${G.interior||0}"><div class="lights">${'✦ '.repeat(lights)}${'· '.repeat(8-lights)}</div><div class="scope">⚛</div>${display.map((m,i)=>`<button class="roamer ${m.id==='Ne'?'glower':''}" data-a="lab:entry.${m.id}" style="left:${10+i%3*29}%;top:${i<3?21:52}%;animation-delay:-${i*3.7}s;animation-duration:${6+i*.9}s"><div style="filter:hue-rotate(${m.hue||0}deg)">${chr(m.id,i%2?'n':'j')}</div></button>`).join('')}<small>展示室　・　地域の調査報告 ${lights} / 8</small></div>`
  },
  exhibit(){
    lab.dialog('展示と内装',`<p>仲間を最大6体まで選べます。</p><select id="roomTint">${['海底ラボ','夕暮れラボ','樹上ラボ','星雲ラボ'].map((t,i)=>`<option value="${i}" ${i===(G.interior||0)?'selected':''}>${t}</option>`).join('')}</select>${Array.from({length:6},(_,i)=>`<label>展示 ${i+1}<select id="unit${i}"><option value="0">空き</option>${G.r.map(m=>`<option value="${m.u}" ${(G.displays||party().map(a=>a.u))[i]===m.u?'selected':''}>${unitName(m)}</option>`).join('')}</select></label>`).join('')}${btn('roomSave','展示する','major labwide')}`)
  },
  trial(mode,enter=false){
    const bosses=REG.map((r,i)=>i).filter(i=>G.bk?.[i+':b']),step=G.chain?.mode===mode?G.chain.step:0;
    const error=mode===1&&bosses.length<3?'3地域のボスを倒そう。':mode===2&&party().some(m=>!['H','O','Li'].includes(m.id))?'水素・酸素・リチウムだけで編成しよう。':mode===3&&topLv()>5?'Lv5以下の仲間を編成しよう。':!al(party()).length?'生きている仲間が必要です。':'';
    const rg=mode===1?bosses[step]??0:region(),lv=mode===3?step+2:mode===1?REG[rg][2]+step*2+6:REG[rg][2]+step+1,id=mode===1?BOSS[rg][1]:REG[rg][1][step%REG[rg][1].length];
    if(error||!enter)return lab.dialog(this.modes[mode],`<p>${error||'第'+(step+1)+'戦　'+short(id)+' Lv'+lv+' ／ 3勝で300G'}</p>${G.chain&&G.chain.mode!==mode?'別の挑戦を始めると今の連勝はリセットされます。':''}${btn('startTrial.'+mode,'挑戦開始','labwide major',error?'disabled':'')}`);
    lab.close();G.chain={mode,step};fight({id,lv,arena:mode+1,quest:1,...mode===1?{boss:'b',origin:rg}:{}});
  },
  puzzle(){
    const i=rnd(0,RR.length-1),r=RR[i],choices=[i];this.quiz=i;
    while(choices.length<3){const k=rnd(0,RR.length-1);if(!choices.some(n=>fstr(RR[n].o)===fstr(RR[k].o)))choices.splice(rnd(0,choices.length),0,k)}
    lab.dialog('配合パズル',`<small>模型のピースを並べ替えよう。原子の数が左右で同じになるのは？</small><h2>${fstr(r.i)} → ？</h2>${choices.map(k=>btn('guess.'+k,fstr(RR[k].o),'labwide')).join('')}<b id="quizHint"></b>`)
  }
};
lab.battleResult=(b,rm)=>{
  const win=rm&&b.Ep.some(m=>!m.fled&&!m.sc&&m.hp<=0)&&!b.bonded&&!b.Ep.some(m=>m.boss&&m.hp>0);
  if(win)for(const q of club.quests())q.r.total++;
  if(!b.ref?.arena)return;
  const mode=b.ref.arena-1;
  if(!win||!G.chain)G.chain=null;
  else if(++G.chain.step>=3){G.medals??={};G.medals[mode]=(G.medals[mode]||0)+1;G.g+=300;G.chain=null;b.trialWin=true}
};
lab.pages.club=()=>club.hub();
lab.menu.push(btn('dest.club','マイ研究所','major'));
Object.assign(lab.buttons,{
  pay:key=>{const q=club.quests().find(x=>x.key===key);if(q.r.paid||q.r.total<q.count)return;q.r.paid=true;G.g+=q.gold;save();draw()},
  regional:i=>{if(G.medalMap?.[i]||REG[i][1].some(id=>!G.got[id]))return;G.medalMap??={};G.medalMap[i]=1;G.g+=100;save();draw()},
  exhibit:()=>club.exhibit(),roomSave:()=>{G.interior=+$('roomTint').value;G.displays=[...new Set(Array.from({length:6},(_,i)=>+$('unit'+i).value).filter(Boolean))];save();lab.close();draw()},
  trial:i=>club.trial(+i),startTrial:i=>club.trial(+i,true),puzzle:()=>club.puzzle(),
  guess:i=>{const r=RR[club.quiz];if(!r)return;if(!sameMS(sumA(r.i),sumA(RR[i].o)))return $('quizHint').textContent='左の原子を数えよう。'+Object.entries(sumA(r.i)).map(([id,n])=>id+' × '+n).join('、');club.quiz=null;G.quizCount=(G.quizCount||0)+1;save();lab.dialog('正解！',eq(r)+'<p>正解数 '+G.quizCount+'</p>'+btn('puzzle','次の問題','major labwide'))}
});
lab.validate.push(g=>{
 if(g.displays)saveAssert(Array.isArray(g.displays)&&g.displays.length<=6&&g.displays.every(nonnegative));
 if(g.chain)saveAssert(record(g.chain)&&nonnegative(g.chain.step)&&g.chain.step<3&&nonnegative(g.chain.mode)&&g.chain.mode<4);
 if(g.reports)saveAssert(record(g.reports)&&Object.values(g.reports).every(r=>record(r)&&nonnegative(r.total)&&nonnegative(r.id)))
});
