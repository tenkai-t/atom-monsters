'use strict';
const partners={
  register(m){
    m.joinDay=new Date().toLocaleDateString('ja-JP');m.joinRegion=region();m.method=B3?'ボンド':'研究所';
    return m;
  },
  boost(m,n){m.friend=Math.min(100,(m.friend||0)+n)},
  battle(b,win){
    for(const u of b.participants||[]){
      const m=byUID(u);if(!m)continue;
      m.battles=(m.battles||0)+1;
      if(win)m.victories=(m.victories||0)+1;
      this.boost(m,win?3:1);
    }
  },
  title(m){return m.friend>=100?'心の相棒':m.friend>=60?'名コンビ':m.friend>=25?'おともだち':'研究仲間'},
  info(m){
    const iv=m.iv||[1,1,1,1],k=iv.indexOf(Math.max(...iv));
    const most=['体力','攻撃','防御','素早さ'][k],nature=['おおらか','勇敢','慎重','せっかち'][k];
    const recommend=m.sk.find(s=>SKL[s].st===[2,0,1,3][k]&&(m.pt[s]||0)<10)||m.sk.find(s=>(m.pt[s]||0)<10);
    return block('相棒ノート　・　'+this.title(m),`<div class="guide"><span style="width:70px" class="${m.friend>=60?'happy':''}">${chr(m.id,m.friend>=25?'j':'n')}</span><div>${nature} ／ 得意なのは${most}<small>特性　${TN[TR[m.id]]}<br>なかよし度　${m.friend||0} / 100</small></div></div><progress value="${m.friend||0}" max="100" style="width:100%;accent-color:#72e2bd"></progress><small>一緒に歩いたり戦ったりすると上昇。25で笑顔、60で光と動き、100で攻撃と防御が3％上昇。</small><p>${m.battles||0}戦　${m.victories||0}勝</p><small>${m.joinDay?htmlText(m.joinDay)+' ／ '+(m.site!=null?observatory.sites[m.site]?.[0]:REG[m.joinRegion]?.[0])+' ／ '+htmlText(m.method):'以前の記録・加入日不明'}${m.parents?'〈'+m.parents.map(([id,u])=>short(id)+' #'+u).join('・')+'〉':''}</small>${btn('compare.'+m.u,'同種の能力を比較','labwide')}`)+block('スキルツリー',`<small>${recommend?'おすすめ　'+SKL[recommend].n+' を伸ばそう':'全系統を習得済み'}</small>${m.sk.map(s=>`<p><b>${SKL[s].n}</b><br>${SKL[s].mv.map(v=>`<span class="labtag ${(m.pt[s]||0)>=v.at?'mint':''}">${(m.pt[s]||0)>=v.at?'✓ ':''}${v.at} ${v.n}</span>`).join(' › ')}${EVO[s]?`<small>継承元2体でこの系統を合計10点以上にすると、配合で「${SKL[EVO[s]].n}」へ進化</small>`:''}</p>`).join('')}${btn('refund.'+m.u,'SPを振り直す','labwide')}`)
  },
  teams(){
    lab.dialog('パーティを保存',`<small>今のパーティと控えをセットで保存します。登録済みの枠に保存するときは確認があります。</small>${Array.from({length:5},(_,i)=>{
      const p=G.teams?.[i],ok=p&&p.team.concat(p.reserve).every(byUID);
      return block('編成 '+(i+1),`<input id="team${i}" maxlength="16" aria-label="編成名${i+1}" value="${htmlText(p?.name||['探索','ボス戦','育成','ボンド','調査'][i])}"><small>${p?p.team.map(u=>byUID(u)?unitName(byUID(u)):'不在').join(' ／ '):'未登録'}${p&&!ok?'（不在の仲間あり）':''}</small><div class="labtools">${btn('teamSave.'+i,'今の編成を保存')}${btn('teamLoad.'+i,'呼び出す','major',ok?'':'disabled')}</div>`)
    }).join('')}`)
  }
};
Object.assign(lab.buttons,{
  teams:()=>partners.teams(),
  teamSave:i=>{
    const name=$('team'+i).value.replace(/[<>]/g,'').slice(0,16)||'パーティ';
    if(G.teams?.[i]&&!confirm('この枠の編成を更新しますか？'))return;
    G.teams??={};G.teams[i]={name,team:party().map(m=>m.u),reserve:reserveMembers().map(m=>m.u)};
    save();partners.teams()
  },
  teamLoad:i=>{
    const p=G.teams[i];if(!p||!p.team.concat(p.reserve).every(byUID))return;
    for(const m of G.r){m.p=+p.team.includes(m.u);m.rsv=+p.reserve.includes(m.u)}
    G.teamDone=true;G.av=p.team[0];save();lab.close();ROSTER.selected=0;draw();
  },
  refund:u=>{
    const m=byUID(u),n=m.sk.reduce((s,k)=>s+(m.pt[k]||0),0);
    lab.dialog('SPの振り直し',`<p>${unitName(m)} の ${n} SPを未使用に戻します。技と能力補正はいったん消えます。</p>${btn('resetSP.'+u,'振り直す','major labwide',n?'':'disabled')}`)
  },
  resetSP:u=>{
    const m=byUID(u);for(const s of m.sk){m.s+=m.pt[s]||0;m.pt[s]=0}
    m.hp=Math.min(m.hp,mx(m));lab.close();save();draw()
  },
  compare:u=>{
    const m=byUID(u);
    lab.dialog(short(m.id)+'の比較',`<small>現在のレベルとスキルによる補正込み</small>${G.r.filter(x=>x.id===m.id).map(x=>block(unitName(x)+' Lv'+x.lv,`HP ${mx(x)} ／ 攻撃 ${stt(x,4)} ／ 防御 ${stt(x,5)} ／ 素早さ ${stt(x,6)}<small>${ivs(x)}</small>`)).join('')}`)
  }
});
lab.after.push(s=>{
  if(s!=='party'&&s!=='train')return;
  const d=document.querySelector('.roster-detail[data-uid]');
  if(d)d.querySelector('.detail-back-bottom11').insertAdjacentHTML('beforebegin',partners.info(byUID(d.dataset.uid)));
  document.querySelector('.party-strip')?.insertAdjacentHTML('afterend',btn('teams','パーティ保存・呼び出し','labwide'));
});
lab.validate.push(g=>{
  for(const m of g.r){
    if(m.friend!=null)saveAssert(nonnegative(m.friend)&&m.friend<=100);
    if(m.joinDay!=null)saveAssert(typeof m.joinDay==='string'&&Number.isInteger(m.joinRegion)&&REG[m.joinRegion]&&typeof m.method==='string');
    if(m.parents!=null)saveAssert(Array.isArray(m.parents)&&m.parents.every(v=>Array.isArray(v)&&Object.hasOwn(M,v[0])&&nonnegative(v[1])));
  }
  if(g.teams)for(const v of Object.values(g.teams)){
    saveAssert(record(v)&&typeof v.name==='string'&&Array.isArray(v.team)&&v.team.length>0&&v.team.length<=3&&Array.isArray(v.reserve)&&v.reserve.length<=3);
    const ids=v.team.concat(v.reserve);saveAssert(ids.every(nonnegative)&&new Set(ids).size===ids.length)
  }
});
