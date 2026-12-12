'use strict';
// Shared UI hooks. All data belonging to an adventure lives in G.
const lab={
  pages:{},menu:[],after:[],frames:[],buttons:{},validate:[],onNew:[],
  render(){if(location.hash==='#sheet')return;for(const fn of this.after)fn(S)},
  dialog(title,body,keep=false){
    $('moreMenu')?.close();
    for(const k in K)delete K[k];
    let d=$('labdlg');
    if(!d){
      d=document.createElement('dialog');d.id='labdlg';d.className='research-dialog labdlg';
      d.setAttribute('aria-labelledby','labTitle');document.body.append(d);
      d.addEventListener('cancel',e=>{e.preventDefault();lab.close()});
    }
    const y=keep?d.scrollTop:0;
    d.innerHTML=`<header><h2 id="labTitle">${title}</h2>${btn('close','×','','aria-label="閉じる"')}</header>${body}`;
    if(!d.open)d.showModal();d.scrollTop=y;
  },
  close(){if($('labdlg')?.open)$('labdlg').close();for(const k in K)delete K[k];this.onClose?.();this.onClose=null},
  go(page){this.close();$('moreMenu')?.close();nv(page)}
};
const btn=(cmd,label,cls='',attr='')=>`<button class="${cls}" data-a="lab:${cmd}" ${attr}>${label}</button>`;
const block=(title,body)=>`<section class="labbox">${title?`<h3>${title}</h3>`:''}${body}</section>`;
const byUID=id=>G.r.find(m=>m.u===+id),region=()=>G.rg||0,short=id=>M[id][0].split('（')[0];
const nemu=`<svg class="nemu" viewBox="0 0 64 64" aria-hidden="true"><path fill="none" stroke="#8de0bf" stroke-width="3" d="M32 18V9M9 35H4M55 35H60"/><circle fill="#fecd76" cx="32" cy="7" r="5"/><rect x="7" y="15" width="50" height="40" rx="18" fill="#a0f4da"/><rect x="12" y="21" width="40" height="25" rx="12" fill="#103144"/><path stroke="#dcfff9" stroke-width="4" stroke-linecap="round" d="M23 30v6m18-6v6"/><path fill="#e89d57" d="M24 49h16l-8 11z"/></svg>`;
HD.lab=cmd=>{const [name,...args]=cmd.split('.');lab.buttons[name]?.(...args)};
const journey={
  tasks:[
    ['地図の上を歩こう','画面を進みたい方向へドラッグ。指を離すと止まるよ。パソコンでは矢印キーでも動けるよ。','field'],
    ['初めてのバトル','マップを歩く小さな仲間に近づこう。「指示を選ぶ」で行動を決められるよ。','field'],
    ['ボンドで仲間を増やそう','相手のHPを少し減らしたら「全員でボンド」。味方の人数も大切だよ。','field'],
    ['仲間を入れ替えよう','「仲間」で1体を外し、新しい仲間をパーティへ。ゲートの画面からも試せるよ。','gate'],
    ['スキルを育てよう','「仲間」で1体選び「＋1」でSPを割り振ろう。同じ系統に3点使うと最初の技を覚えるよ。','train'],
    ['配合で新しい仲間を発見','水素の仲間2体で水素分子ができるよ。素材は消えるので、予備の仲間を集めてからでも大丈夫。','fuse'],
    ['周期表ゲートを開こう','最初の目標は合計12。水素の1体をリチウムに替えると 1＋3＋8＝12。ほかの組み合わせも試そう。','gate']
  ],
  done(){return [G.walked,!!G.bc,G.bondDone||G.r.some(m=>m.u>3&&!m.by),G.teamDone||party().some(m=>m.u>3),G.r.some(m=>Object.values(m.pt||{}).some(v=>v>0)),Object.keys(G.rd||{}).length>0,G.gateDone||gateOpen()]},
  goal(){
    if(!G.skipIntro&&region()===0){
      const i=this.done().findIndex(x=>!x);if(i>=0)return this.tasks[i];
    }
    const r=researchState(),p=regionResearch().points.find(v=>!r.found[v.id]);
    if(p&&p.y<430&&!gateOpen())return ['ゲートを開こう',ggl(1),'gate',360,430];
    if(p)return [p.n,p.hint,'atlas',p.x,p.y];
    if(!r.claimed)return ['研究所で調査を報告','研究所に戻って報酬を受け取ろう。','home',360,860];
    for(const k of ['m','b'])if(!G.bk?.[region()+':'+k])return [(k==='m'?'中ボス':'ボス')+'に挑戦',short(BOSS[region()][k==='m'?0:1])+'に会いに行こう。','atlas',...BOSSP[k]];
    return ['次の冒険へ','別の地域で調査を続けよう。','map'];
  },
  guide(){
    const goal=this.goal(),done=this.done();
    lab.dialog('ネムの探検ガイド',`<div class="guide">${nemu}<div><small>案内ロボ・ネム　${done.filter(Boolean).length} / 7</small><b class="mint">${goal[0]}</b></div></div><p>${goal[1]}</p>${btn('dest.'+goal[2],{field:'探索へ',train:'仲間を選ぶ',fuse:'配合所へ',gate:'編成を試す',atlas:'地図で見る',home:'研究所へ戻る',map:'地域を選ぶ'}[goal[2]],'major labwide')}${this.tasks.map(([t,h,k],i)=>`<details class="labbox"><summary>${done[i]?'✓':i+1+'．'} ${t}</summary>${h}${btn('dest.'+k,'やってみる','labwide')}</details>`).join('')}${btn('skip',G.skipIntro?'ガイドを再開':'ガイドをスキップ','labwide')}<small>「その他」から何度でも見直せます。</small>`);
  },
  gate(){
    const team=party(),rule=REGG[region()],isZ=rule.t==='z';
    const label=m=>M[m.id][1]+(isZ?' ('+zof(m.id)+')':'');
    const opts=list=>list.map(m=>`<option value="${m.u}">${unitName(m)}・${label(m)}</option>`).join('');
    const others=G.r.filter(m=>!m.p);
    lab.dialog('周期表ゲート',`<small>${REG[region()][0]}　${gateOpen()?'開通':'未開通'}</small>${block(ggl(1),team.map(label).join(' ＋ ')+(isZ?' ＝ '+zsum():'')+'<small>分子や化合物には、式に含まれる原子の原子番号を足したゲーム内の値を使うよ。</small>')}${others.length?`<label>外す仲間<select id="swapOut">${team.length<3?'<option value="0">空き枠に追加</option>':''}${opts(team)}</select></label><label>入れる仲間<select id="swapIn">${opts(others)}</select></label><p class="mint" id="swapResult"></p>${btn('swap','この編成に決定','labwide major')}`:'<p>ボンドで仲間を増やすと、ここで入れ替えを試せます。</p>'}${btn('atlas','地図を開く','labwide')}`);
    if(!others.length)return;
    const check=()=>{
      const t=team.filter(m=>m.u!==+$('swapOut').value).concat(byUID($('swapIn').value));
      const sum=t.reduce((a,m)=>a+zof(m.id),0),ok=isZ?sum>=rule.v:t.some(m=>m.id===rule.id);
      $('swapResult').textContent=t.map(label).join(' ＋ ')+(isZ?' ＝ '+sum:'')+'　'+(ok?'✓ 開通':'条件不足');
    };
    $('swapIn').onchange=$('swapOut').onchange=check;check();
  },
  map(){
    const goal=this.goal(),pts=[...researchPoints(),...reactionFacilitySites()];
    for(const k of ['m','b'])if(!G.bk?.[region()+':'+k])pts.push({x:BOSSP[k][0],y:BOSSP[k][1],n:k=='m'?'中ボス':'ボス',boss:1});
    const dot=(x,y,t,c)=>`<circle cx="${x}" cy="${y}" r="32" fill="${c}"/><text x="${x}" y="${y+14}" font-size="44" text-anchor="middle" font-weight="bold" fill="#092530">${t}</text>`;
    lab.dialog(REG[region()][0],`<small>◎ 現在地　／　金の輪は目的地　／　▲ 北</small><svg class="bigmap" viewBox="0 0 720 960"><path stroke="#21485a" stroke-width="45" fill="none" d="M360 860L360 250H145M360 250H575M145 710L360 655L575 590"/><path stroke="${gateOpen()?'#92efd5':'#f5b075'}" stroke-dasharray="22 12" stroke-width="9" d="M0 430H720"/><text x="360" y="404" fill="#fff" text-anchor="middle" font-size="32">ゲート ${gateOpen()?'開通':'未開通'}</text>${G.chs.map(c=>c.open?'':`<rect x="${c.x}" y="${c.y}" width="18" height="18" fill="#ffd68c"/>`).join('')}${pts.map((p,i)=>dot(p.x,p.y,i+1,p.boss?'#fa9c8a':'#8bc1f2')).join('')}${goal[3]?`<circle cx="${goal[3]}" cy="${goal[4]}" r="49" stroke-width="8" stroke="#ffdc78" fill="none"/>`:''}${dot(G.px,G.py,'◎','#79ffcd')}</svg><div class="labgrid">${pts.map((p,i)=>`<small>${i+1}　${p.n}</small>`).join('')}</div><div class="labtools">${btn('gate','ゲート条件')}${btn('home','研究所に帰る')}</div>${btn('dest.map','地域を移動','labwide')}`);
  },
  elapsed:0,
  tick(dt,ix,iy){
    if(ix||iy)G.walked=true;
    this.elapsed+=dt;if(this.elapsed<.24)return;this.elapsed=0;
    if(gateOpen()&&!region())G.gateDone=true;
    const goal=this.goal(),el=$('nextLabel');if(!el)return;
    if(el.textContent!==goal[0])el.textContent=goal[0];
    const a=$('needle');a.hidden=!goal[3]||Math.hypot(goal[3]-G.px,goal[4]-G.py)<60;
    if(!a.hidden)a.style.transform=`translateX(-50%) rotate(${Math.atan2(goal[4]-G.py,goal[3]-G.px)+Math.PI/2}rad)`;
    for(const fn of lab.frames)fn(dt,ix,iy);
  },
  warn(e){
    this.boss=e;
    lab.onClose=()=>{this.boss=null;G.inv=Date.now()+3500;draw()};
    lab.dialog(e.boss==='m'?'中ボスが近くにいる！':'ボスが近くにいる！',`<div class="guide"><div style="width:78px">${chr(e.id)}</div><b>${short(e.id)}　Lv${e.lv}</b></div><p>${chapters[region()][0]}「${e.boss==='m'?'道をふさぐ強敵だ！':'最後の試練だよ！'}」<br>お供2体と登場。戦闘中は逃げられません。</p>${btn('challenge','挑戦する','major labwide')}${btn('close','今は離れる','labwide')}`);
  }
};
Object.assign(lab.buttons,{
  close:()=>lab.close(),guide:()=>journey.guide(),atlas:()=>journey.map(),gate:()=>journey.gate(),
  dest:k=>{if(['gate','atlas','home'].includes(k))lab.buttons[k]();else lab.go(k)},
  home:()=>{lab.close();G.px=360;G.py=856;G.inv=Date.now()+2300;save();nv('field')},
  sprint:()=>{G.fast=!G.fast;save();$('sprint').textContent=G.fast?'走行中':'歩行中'},
  skip:()=>{G.skipIntro=!G.skipIntro;save();lab.go('field')},
  swap:()=>{
    const a=byUID($('swapOut').value),b=byUID($('swapIn').value);if(!b||b.p)return;
    if(a)a.p=0;b.p=1;b.rsv=0;G.teamDone=true;save();lab.go('field')
  },
  challenge:()=>{const e=journey.boss;if(!e)return;journey.boss=null;lab.onClose=null;lab.close();fight(e)}
});
lab.menu.push(btn('guide','遊び方・目標'),btn('gate','ゲート計算'));
lab.after.push(s=>{
  if(s!=='field'||!$('fv'))return;
  const v=$('fv'),mm=v.querySelector('.mm');
  v.insertAdjacentHTML('beforebegin',`<div class="fieldbar">${btn('guide',nemu+`<span id="nextLabel">${journey.goal()[0]}</span>›`,'','id="nextStep"')}${btn('sprint',G.fast?'走行中':'歩行中','','id="sprint"')}${btn('atlas','地図')}</div>`);
  v.insertAdjacentHTML('beforeend','<div id="needle" hidden>↑</div>');
  mm.setAttribute('data-a','lab:atlas');mm.setAttribute('aria-label','地図を拡大');
  v.insertAdjacentHTML('afterend',`<div class="labtools">${btn('gate','ゲート '+(gateOpen()?'✓':REGG[region()].t==='z'?zsum()+'/'+REGG[region()].v:REGG[region()].id))}${btn('home','研究所へ')}${btn('meds','回復')}</div>`);
});
lab.buttons.meds=()=>document.querySelector('#pst')?.scrollIntoView({block:'start'});
window.addEventListener('blur',()=>{for(const k in K)delete K[k]});
lab.buttons.hidePill=()=>{HEALDISMISS11=healSnapshot11();stage11Tick()};
