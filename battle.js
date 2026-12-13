'use strict';
const tactics={
  combos:[
    ['H H2','O O2','ウォーターバースト','water','敵全体に水の波'],
    ['Na','Cl Cl2','結晶の守護','none','全員の防御とHP回復'],
    ['Fe','O O2','ラストブレイク','oxid','金属に強い全体技'],
    ['C','O O2','カーボンストーム','fire','炎で全体攻撃'],
    ['Au','Ag','黄金の共鳴','none','全体攻撃とMP回復']
  ],
  specials:[['火花の円舞','fire'],['森の息吹','water'],['潮のカーテン','acid'],['磁鉄の鼓動','oxid'],['雷雲の渦','oxid'],['湖面のうねり','water'],['蒸留塔の残光','fire'],['天空の結晶','none']],
  combo(b){return this.combos.find(([a,c])=>[a,c].every(set=>al(b.P).some(m=>set.split(' ').includes(m.id))))},
  bossInfo(m){
    const [name,tag]=this.specials[B3.ref?.origin]||this.specials[region()],rage=m.hp<=mx(m)/2,cycle=m.boss==='m'?4:3;
    return {name,tag,rage,due:(B3.turn||1)%cycle===0||rage&&(B3.turn||1)%cycle===cycle-1,pow:rage?1.22:.92};
  },
  async comboCast(u){
    const b=B3,v=this.combo(b);
    if(!v)return;
    b.gg=0;
    const water=v[2]==='ウォーターバースト';
    await say('連携！ '+v[2]);
    const played=await window.arenaView?.play(water?'water':'charge',water?1940:857,{from:u,tag:v[3],label:'連携　'+v[2]});
    if(!played){cutin(v[2]);flash(FC[v[3]]);await sleep(590)}
    if(v[2]==='結晶の守護'){
      for(const m of al(b.P)){m.df='iron';m.hp=Math.min(mx(m),m.hp+Math.ceil(mx(m)*.25));fx('water',EL(m))}upd();return;
    }
    if(v[2]==='黄金の共鳴')for(const m of al(b.P))b.mp[m.u]=Math.min(mpmax(m),(b.mp[m.u]??m.mp??mpmax(m))+8);
    for(const x of al(b.Ep))await hitFx(u,x,v[3],2.45,!!played&&water);
  },
  predict(u,mv,t){
    if(mv.k!=='dmg')return skillMoveEffect(mv);
    const low=hit(u,t,mv.t,mv.p,()=>0,()=>1),high=hit(u,t,mv.t,mv.p,()=>1,()=>1);
    const reduce=x=>!x?0:t.df?Math.max(1,Math.round(x*(t.df==='iron'?.25:.5))):x;
    const effect=mv.t==='fire'?'加熱':mv.t==='water'?'冷却':'';
    return (low.w?'無効':(low.k>1?'相性◎ ':'')+reduce(low.v)+'〜'+reduce(high.v)+(mv.hits?' ×'+mv.hits:'')+(effect&&!phaseImmune(t)?'・'+effect:'')+(t.st==='g'&&mv.p<2?'・回避あり':''));
  },
  bondChance(t){
    // Expectation over independent 3% critical contributions with caps applied per outcome.
    const allies=al(B3.P);let sum=0;
    for(let bits=0;bits<(1<<allies.length);bits++){
      let p=1,i=0;
      const steps=bondSteps2(t,()=>{const crit=bits&(1<<i++);p*=crit?.03:.97;return crit?0:1});
      sum+=p*steps.at(-1).c;
    }return Math.round(sum*100);
  },
  stop(b){b.autoMode='';clearTimeout(this.timer)},
  render(){
    const b=B3;if(!b)return;
    window.trailView?.leave();
    window.arenaView?.show(b);
    const bar=document.querySelector('.battle-controls');if(!bar)return;
    clearTimeout(this.timer);
    const danger=al(b.Ep).find(m=>m.boss);
    if(danger){
      const x=this.bossInfo(danger);
      bar.insertAdjacentHTML('afterbegin',`<div class="boss-tip ${x.due?'danger':''}">${x.rage?'本気モード ｜ ':''}${x.due?'⚠ 今ターンは「'+x.name+'」！ 全員を防御しよう':'予兆を見たら防御。HP半分以下で大技が増えるよ'}</div>`);
      if(x.due)this.stop(b)
    }
    const warnings=[];
    b.Ep.forEach((m,i)=>{
      if(!m.hp)return;
      const first=!G.got[m.id],rare=!!RM[m.id]||m.shiny;
      if(first||rare){
        document.querySelector('#ue'+i+' .nm')?.insertAdjacentHTML('beforebegin',`<small class="gold">${rare?'✦ 希少 ':''}${first?'未登録':''}</small>`);
        warnings.push(short(m.id));
      }
    });
    const speed=G.battleSpeed||1,combo=this.combo(b);
    const toolbar=`<div class="combatBar">${btn('speed',speed+'倍速')}${btn('fx',G.fastFx?'演出 省略':'演出 通常')}${btn('auto',b.autoMode?'自動停止':'自動戦闘',b.autoMode?'major':'',!b.autoMode&&b.ph!=='tac'?'disabled':'')}</div>`;
    $('app').querySelector('.bf').insertAdjacentHTML('beforebegin',toolbar);
    if(b.ph==='run'||b.ph==='resume')return;
    if(b.ph==='tac'){
      const odds=al(b.Ep).filter(m=>!m.nobond).map(m=>short(m.id)+' '+this.bondChance(m)+'%');
      const bond=bar.querySelector('[data-a="bond:"]');
      if(bond&&odds.length)bond.insertAdjacentHTML('beforeend',`<small>${odds.join(' ／ ')}</small>`);
      bar.insertAdjacentHTML('beforeend',btn('tactic.conserve','MPを温存')+btn('tactic.plain','通常攻撃のみ')+`<details class="battleNote"><summary>成功率と連携のヒント</summary>相手のHPを減らす・誘引剤を使う・味方を増やすと成功しやすくなります。失敗のたび次回＋4ポイント、最大＋20。上限90%。表示は行動前の予測です。${this.combos.map(c=>`<p>${c[0].replace(' ',' / ')} ＋ ${c[1].replace(' ',' / ')}<br>${c[2]} ・ ${c[4]}</p>`).join('')}</details>`);
      if(b.autoMode&&!document.hidden)this.timer=setTimeout(()=>{if(b===B3&&b.ph==='tac'&&b.autoMode&&!document.hidden&&!document.querySelector('dialog[open]'))tac(b.autoMode)},550);
    }
    if(b.ph==='cmd'&&!b.pend){
      const ult=bar.querySelector('[data-a="cm:ult"]');
      if(ult){ult.disabled=b.cmds.some(x=>x.c==='ult');if(combo)ult.textContent=combo[2]}
    }
    if(b.ph==='mv'){
      const u=b.P[b.ci];
      const moves=[{k:'dmg',t:M[u.id][8],p:lab.movePower(u.id),mp:0},...movesOf(u)];
      moves.forEach((v,j)=>{
        const el=bar.querySelector(j?'[data-a="mv:'+(j-1)+'"]':'[data-a="bskill:"]');if(!el)return;
        const damage=v.k==='dmg';
        el.insertAdjacentHTML('beforeend',`<small>${damage?(v.all?'全体':'単体')+' ×'+v.p+'<br>'+al(b.Ep).map(t=>short(t.id)+' '+this.predict(u,v,t)).join('<br>'):skillMoveEffect(v)}${v.e&&G.wx==='rain'?'・雨で全体に波及':''}</small>`);
      });
      bar.insertAdjacentHTML('afterbegin',`<small class="battleNote">${WXN[G.wx]} ／ ${b.env==='ice'?'氷原':b.env==='magma'?'マグマ':'通常地形'}の補正込み。会心・回避・行動中の変化を除く目安。</small>`);
    }
    if(b.ph==='review'&&b.cmds[0]?.c==='sc'){
      const t=b.cmds[0].t;bar.insertAdjacentHTML('afterbegin',`<b class="battleNote mint">${short(t.id)}　予想 ${this.bondChance(t)}％</b>`);
    }
    if(b.ph==="tac"&&scrollY>80)scrollTo(0,0);const text=document.querySelector('.bf>small');
    if(text)text.textContent=(combo?'連携 '+combo[2]:'大技ゲージ')+'　'+b.gg+'/100';
  }
};
Object.assign(lab.buttons,{
  speed:()=>{G.battleSpeed=(G.battleSpeed||1)%3+1;if(!battleBusy)draw3();else document.querySelector('.combatBar button').textContent=G.battleSpeed+'倍速'},
  fx:()=>{G.fastFx=!G.fastFx;if(G.fastFx)window.arenaView?.skip();if(!battleBusy)draw3();else document.querySelector('.combatBar button:nth-child(2)').textContent=G.fastFx?'演出 省略':'演出 通常'},
  tactic:k=>{if(B3?.ph==='tac')tac(k)},
  auto:()=>{
    if(!B3)return;
    if(B3.autoMode){tactics.stop(B3);if(!battleBusy)draw3();else document.querySelector('[data-a="lab:auto"]').textContent='自動戦闘';return}
    if(B3.ph!=='tac')return;
    lab.dialog('自動戦闘',`<p>この戦闘だけ自動で進めます。未登録・希少な相手や大技の予告で停止します。</p>${[['g','積極的に技を使う'],['conserve','MPを温存'],['plain','通常攻撃のみ']].map(([k,v])=>btn('play.'+k,v,'labwide')).join('')}`)
  },
  play:k=>{
    lab.close();const b=B3;if(!b||b.ph!=='tac')return;
    if(al(b.Ep).some(m=>!G.got[m.id]||RM[m.id]||m.shiny)){b.msg='未登録・希少な仲間がいるため手動で進めます。';return draw3()}
    b.autoMode=k;draw3()
  }
});
window.addEventListener('visibilitychange',()=>{if(B3&&document.hidden){tactics.stop(B3);if(!battleBusy)draw3()}});
