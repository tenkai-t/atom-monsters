'use strict';
// The full clearing illustration is shared by the title and the comparison view.
const launch={
  existing:false,
  render(){
    const first=!this.existing;
    $('app').innerHTML=`<section id="titlePage"><div class="cover">
      <div class="logo"><div>✦　 A T O M　 L A B　 ✦</div><h1>アトム<span>モンスターズ</span></h1><small>元素とめぐる、発見の冒険</small></div>
      <div class="meadow"><img src="./assets/crystal-clearing.webp" alt="結晶を調べるミオとネム、ハクモ、リチル。丘の上にはナトレオ" fetchpriority="high"></div>
      </div>
      <div class="startMenu">
      ${saveQuarantined?btn('slots','記録を復元する　 ›','startPlay'):first?btn('begin','はじめから　 ›','startPlay'):btn('continue',`<span>つづきから　 ›</span><small>${B3?'バトル中 ・ ターン '+(B3.turn||1):REG[region()][0]+'　 Lv'+topLv()+'　 図鑑 '+Object.keys(G.got).length+'種'}</small>`,'startPlay')}
      <div class="labgrid">${first?'':btn('newAsk','はじめから')}${saveQuarantined?btn('help','あそびかた'):btn('slots','セーブを選ぶ',first?'span2':'')}${saveQuarantined?'':btn('help','あそびかた')}${btn('settings','設定',saveQuarantined?'span2':'')}</div>
      <small>${saveQuarantined?'自動保存を読み込めません。スロットかコードで復元できます。':'進み具合は、このブラウザに自動保存します。'}</small>${btn('humans','旅の仲間　8人の動きを見る　›','link3d')}${btn('tour','第2〜8章を見学する　›','link3d')}${btn('grove','3Dで見る　草原と仲間208種　›','link3d')}${btn('water','ミナモの誕生を見る　›','link3d lakeLink')}<a class="openGallery"  href="#sheet">仲間のアトリエ　›</a></div>
    </section>`;
  },
  start(reset=false){
    lab.close();
    if(reset){
      if(this.existing){
        try{
          if(saveQuarantined)localStorage.setItem('am1.unreadable',localStorage.getItem('am1'));
          else localStorage.setItem('am1.beforeNew',JSON.stringify(saveEnvelope()))
        }
        catch{storageAlert('元の記録を保管できないため、新規開始を中止しました。');return}
      }
      B3=null;battleBusy=false;battleCheckpoint=null;newG();installSave({G,E});ROSTER.selected=0;G.inv=Date.now()+1800;
      G.skipIntro=false;msg='ネムのマークをタップすると次の目標を確認できます。';
    }
    S=B3?'b3':'field';this.existing=true;save();draw();scrollTo(0,0);
    if(reset)journey.guide()
  },
  slots(){
    const html=[1,2,3].map(i=>{
      const s=sinfo(i);
      return btn('restore.'+i,`スロット ${i}<small>${s?dstr(s.t)+' ／ '+REG[s.rg][0]+' Lv'+s.lv+' ／ '+s.n+'体':'空き'}</small>`,'labwide',s?'':'disabled')
    }).join('');
    let previous=false;try{previous=!!localStorage.getItem('am1.beforeNew')}catch{}
    lab.dialog('セーブを選ぶ',html+(previous?btn('restore.old','前の冒険を復元','labwide'):'')+(B3?'':btn('dest.save','セーブコード・引き継ぎ','labwide')))
  },
  settings(){
    lab.dialog('設定',`<p>音の大きさ</p>${[['bg','BGM'],['se','効果音']].map(([k,n])=>`<label>${n}　<span id="lvl${k}">${music[k]}</span>％<input type="range" id="vol${k}" min="0" max="100" value="${music[k]}"></label>`).join('')}${btn('master',snd?'サウンド ON':'サウンド OFF','labwide')}<p>演出</p>${btn('motion',music.reduce?'動きを抑える ON':'動きを抑える OFF','labwide')}${btn('artLite',music.lite?'軽量イラスト ON':'軽量イラスト OFF','labwide')}${S==='title'?'':btn('homeTitle','タイトル画面へ','labwide')}<small>この端末の設定です。オフラインでも遊べるよう、初回は通信できる場所で開いてください。</small>`);
    for(const k of ['bg','se'])$('vol'+k).oninput=e=>{music[k]=+e.target.value;$('lvl'+k).textContent=music[k];music.write();if(k==='se')sfx(620,.15,'sine')}
  }
};
const music={
  bg:25,se:65,lite:false,reduce:matchMedia('(prefers-reduced-motion: reduce)').matches,bar:0,last:'',timer:0,
  // All sustained notes, footfalls and wind pass through the same two faders.
  // Move them even when a modal pauses the field or a note is still ringing.
  channels:{},
  bus(k){
    if(!this.channels[k]||this.channels[k].context!==ac){
      const out=ac.createGain()
      out.gain.value=this.level(k)
      out.connect(ac.destination)
      this.channels[k]=out
    }
    return this.channels[k]
  },
  level(k){return snd&&!document.hidden?this[k]/100:0},
  mix(){
    for(const [k,out] of Object.entries(this.channels)){
      const t=out.context.currentTime
      out.gain.cancelScheduledValues(t)
      out.gain.setTargetAtTime(this.level(k),t,.012)
    }
  },
  write(){this.mix();try{localStorage.setItem('am_audio',JSON.stringify({bg:this.bg,se:this.se,reduce:this.reduce,lite:this.lite,snd}))}catch{}document.body.classList.toggle('motionOff',this.reduce);document.body.classList.toggle('lowArt',this.lite)},
  init(){
    try{const v=JSON.parse(localStorage.getItem('am_audio'));if(v){for(const k of ['bg','se'])if(Number.isInteger(v[k])&&v[k]>=0&&v[k]<=100)this[k]=v[k];this.reduce=!!v.reduce;this.lite=!!v.lite;snd=v.snd===0?0:1}}catch{}
    this.write()
    document.addEventListener('visibilitychange',()=>this.mix())
    const prime=()=>{try{ac??=new (window.AudioContext||window.webkitAudioContext)();if(ac.state==='suspended')ac.resume();if(!this.timer)this.beat()}catch{}};
    document.addEventListener('pointerdown',prime);document.addEventListener('keydown',prime)
  },
  patterns:[
    [0,4,7,11,9,7,4,2],[0,3,7,12,10,7,5,3],[7,9,12,14,12,9,4,2],[0,7,3,7,5,8,7,3],
    [0,5,9,12,14,9,12,7],[12,7,5,4,2,5,7,9],[0,4,9,7,11,9,4,7],[12,16,14,11,7,9,11,14],
    [0,7,3,5,0,8,7,5],[0,1,7,8,3,1,7,10],[0,4,7,12,14,12,11,7]
  ],
  tone(hz,d,v,kind='sine'){
    if(!ac||!snd||!v||document.hidden)return;
    const a=ac.currentTime,o=ac.createOscillator(),gain=ac.createGain();o.type=kind;o.frequency.value=hz;
    gain.gain.setValueAtTime(.0001,a);gain.gain.exponentialRampToValueAtTime(Math.max(.0002,v),a+.045);gain.gain.exponentialRampToValueAtTime(.0001,a+d);
    o.connect(gain);gain.connect(this.bus('bg'));o.start();o.stop(a+d+.03)
  },
  beat(){
    const id=S==='title'?10:B3?B3.ref?.boss?9:8:region(),fast=id===8||id===9;
    if(this.last!==id){this.last=id;this.bar=0}
    if(snd&&this.bg&&ac.state==='running'&&!document.hidden){
      const tick=this.bar++%32,root=[196,174.61,220,146.83,246.94,164.81,207.65,196,174.61,146.83,220][id],base=root*2**([0,-5,-3,-5][Math.floor(tick/8)]/12);
      if(tick%4===0)this.tone(base/2,1.45, .065,'triangle');
      if(fast||tick%8!==7)this.tone(base*2**(this.patterns[id][tick%8]/12),fast?.38:.95, .07);
    }
    this.timer=setTimeout(()=>this.beat(),fast?id===9?195:240:425);
  }
};
lab.chime=kind=>{const notes=kind==='fusion'?[392,523,659,784]:kind==='rare'?[880,1108,1320]:[523,659,784];notes.forEach((n,i)=>setTimeout(()=>sfx(n,.28,'sine',.05),120*i))};
Object.assign(lab.buttons,{
  begin:()=>launch.start(true),continue:()=>launch.start(),slots:()=>launch.slots(),
  restore:i=>{
    if(launch.existing&&!confirm('現在の自動保存を選んだ記録に切り替えますか？'))return;
    try{const data=i==='old'?normalizeSave(JSON.parse(localStorage.getItem('am1.beforeNew'))):sinfo(i);if(!data)return;
    installSave(data);launch.start()}catch{storageAlert('記録を読み込めませんでした。')}
  },
  newAsk:()=>lab.dialog('新しい冒険を始めますか？',`<p>自動保存を新しい冒険に切り替えます。${saveQuarantined?'読み取れない記録は別に保管しますが、ゲーム内では復元できません。':'直前の冒険は「セーブを選ぶ」から復元できます。'}手動スロットは残ります。</p>${btn('begin','新しく始める','major labwide')}${btn('close','やめる','labwide')}`),
  homeTitle:()=>{if(B3)return;lab.close();save();launch.existing=true;nv('title')},
  settings:()=>launch.settings(),artLite:()=>{music.lite=!music.lite;music.write();launch.settings()},master:()=>{snd=+!snd;music.write();launch.settings()},motion:()=>{music.reduce=!music.reduce;music.write();launch.settings()},
  help:()=>lab.dialog('ネムのあそびかた',`<div class="guide">${studio.face(-1,2)}画面を指でなぞって出発！</div>${journey.tasks.map(([t,h])=>block(t,h)).join('')}<p>研究所は安全地帯。その他から図鑑・研究所・設定を開けます。</p>`)
});
lab.pages.title=()=>launch.render();
lab.menu.push(btn('settings','設定・タイトル'));
lab.after.push(s=>{
  if(s!=='field')return;
  $('fv').dataset.sky=G.wx;
  $('fw').insertAdjacentHTML('beforeend','<div class="fieldWater"></div><div class="fieldWater rightRain"></div>');
});
lab.frames.push((dt,x,y)=>{const f=$('fv');f.dataset.sky=G.wx;f.classList.toggle('walking',!!(x||y))});
function boot(){
  try{launch.existing=!!localStorage.getItem('am1')}catch{}
  music.init();load();S='title';draw()
}
