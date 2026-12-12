'use strict';
// An original pocket observatory panorama, drawn in layers to keep it sharp at any size.
const launch={
  existing:false,
  sky(){
    const seed=sr(31415);
    const stars=Array.from({length:83},(_,i)=>`<circle cx="${Math.floor(seed()*480)}" cy="${Math.floor(seed()*315)}" r="${.4+seed()*1.3}" fill="${i%4?'#d5fbff':'#ffde91'}" opacity="${.3+.65*seed()}"/>`).join('');
    const pines=Array.from({length:33},(_,i)=>`<g transform="translate(${i*16-15},${343-Math.cos(i*.4)*7+(i>10&&i<21?32:0)}) scale(${.55+seed()})"><path fill="#102f40" d="M0 0v-16h-10l6-11h-4l5-11h-3l7-15 7 15H5l5 11H7l6 11H3V0Z"/></g>`).join('');
    return `<svg class="skyline" viewBox="0 0 480 458" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <defs><linearGradient id="dawn" x2="0" y2="1"><stop stop-color="#08182f"/><stop offset=".42" stop-color="#165169"/><stop offset=".62" stop-color="#5bb8b1"/><stop offset=".77" stop-color="#ffd497"/><stop offset="1" stop-color="#102034"/></linearGradient>
    <linearGradient id="waterway" x2="0" y2="1"><stop stop-color="#ffe7b1"/><stop offset="1" stop-color="#37b4bd"/></linearGradient>
    <linearGradient id="mist" x2="0" y2="1"><stop stop-color="#0a1e30" stop-opacity="0"/><stop offset=".94" stop-color="#0a1e30"/></linearGradient></defs>
    <rect width="480" height="458" fill="url(#dawn)"/>${stars}
    <g fill="none" stroke="#dcfffa" stroke-opacity=".23"><ellipse cx="240" cy="202" rx="238" ry="80" transform="rotate(-19 240 202)"/><ellipse cx="240" cy="163" rx="241" ry="85" transform="rotate(19 240 163)"/></g>
    <g fill="#ffe99f"><path d="M397 40q0 11 9 11-9 0-9 13 0-13-9-13 9 0 9-11M80 188q0 10 9 10-9 0-9 12 0-12-9-12 9 0 9-10"/><circle cx="52" cy="156" r="4"/><circle cx="440" cy="183" r="3"/></g>
    <path fill="#d3f9f3" opacity=".35" d="M-12 256q15-14 38-7 18-20 57 0l48 8zm361-22q46-16 63-8 18-24 46-5l34 12z"/>
    <circle cx="218" cy="338" r="65" fill="#fff0bd"/>
    <path fill="#52969b" d="M0 263l67 19 54-27 72 48 41-13 53 20 77-45 116 25v144H0"/>
    <path fill="#347784" d="M0 272l115 28 53 10 64 13 74-15 69-16 105-50v142H0"/>
    <path fill="#184559" d="M0 292Q91 310 161 334L237 348 333 320Q420 295 480 278V460H0Z"/>
    <g transform="translate(325 240)"><path stroke="#184052" stroke-width="3" d="M38 24V-8"/><circle cx="38" cy="-9" r="3" fill="#ffbd75"/>
    <path fill="#265365" d="M0 76V23C5-10 65-10 70 23V76Z"/><path fill="#acdaca" d="M4 26C4-6 54-6 63 26Z"/><path fill="#63939a" d="M26 2Q42 5 42 29H22Q32 13 26 2"/>
    <path fill="#173748" d="M-6 25H75V32H-6ZM-16 57H90V85H-16Z"/>
    <path fill="#ffdb90" d="M6 36H17V47H6ZM23 36H34V47H23ZM40 36H51V47H40ZM57 36H64V47H57ZM-8 65H14V73H-8ZM51 65H82V73H51Z"/>
    <g transform="rotate(-27 40 15)"><rect x="38" y="9" width="57" height="15" fill="#245067"/><rect x="80" y="4" width="16" height="25" rx="3" fill="#b0d6d4"/><path stroke="#f6d075" stroke-width="3" d="M77 8V25"/></g></g>
    <path fill="url(#waterway)" d="M197 339Q260 343 302 339L249 350Q155 362 225 371 384 382 342 405L272 448H0Q110 400 208 399T162 379Q100 365 219 348Z"/>
    ${pines}<path d="M0 321Q104 335 188 423L268 451Q354 321 480 310V470H0" fill="#0c293a"/>
    <g fill="#ffdb84">${Array.from({length:25},(_,i)=>`<circle cx="${i%2?seed()*144:480-seed()*134}" cy="${318+seed()*82}" r="${1.5+seed()}"/>`).join('')}</g>
    <rect y="355" width="480" height="104" fill="url(#mist)"/></svg>`
  },
  render(){
    const first=!this.existing,lead=party().find(m=>m.u===G.av)||party()[0];
    $('app').innerHTML=`<section id="titlePage"><div class="cover">${this.sky()}
      <div class="logo"><div>✦　 A T O M　 L A B　 ✦</div><h1>アトム<span>モンスターズ</span></h1><small>元素とめぐる、発見の冒険</small></div>
      ${[lead.id,'O','Au'].map((id,i)=>`<div class="titleSpirit t${i}">${chr(id,i===1?'j':'n')}</div>`).join('')}</div>
      <div class="startMenu">
      ${saveQuarantined?btn('slots','記録を復元する　 ›','startPlay'):first?btn('begin','はじめから　 ›','startPlay'):btn('continue',`<span>つづきから　 ›</span><small>${B3?'バトル中 ・ ターン '+(B3.turn||1):REG[region()][0]+'　 Lv'+topLv()+'　 図鑑 '+Object.keys(G.got).length+'種'}</small>`,'startPlay')}
      <div class="labgrid">${first?'':btn('newAsk','はじめから')}${saveQuarantined?btn('help','あそびかた'):btn('slots','セーブを選ぶ',first?'span2':'')}${saveQuarantined?'':btn('help','あそびかた')}${btn('settings','設定',saveQuarantined?'span2':'')}</div>
      <small>${saveQuarantined?'自動保存を読み込めません。スロットかコードで復元できます。':'進み具合は、このブラウザに自動保存します。'}</small></div>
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
    lab.dialog('設定',`<p>音の大きさ</p>${[['bg','BGM'],['se','効果音']].map(([k,n])=>`<label>${n}　<span id="lvl${k}">${music[k]}</span>％<input type="range" id="vol${k}" min="0" max="100" value="${music[k]}"></label>`).join('')}${btn('master',snd?'サウンド ON':'サウンド OFF','labwide')}<p>演出</p>${btn('motion',music.reduce?'動きを抑える ON':'動きを抑える OFF','labwide')}${S==='title'?'':btn('homeTitle','タイトル画面へ','labwide')}<small>この端末の設定です。オフラインでも遊べるよう、初回は通信できる場所で開いてください。</small>`);
    for(const k of ['bg','se'])$('vol'+k).oninput=e=>{music[k]=+e.target.value;$('lvl'+k).textContent=music[k];music.write();if(k==='se')sfx(620,.15,'sine')}
  }
};
const music={
  bg:25,se:65,reduce:matchMedia('(prefers-reduced-motion: reduce)').matches,bar:0,last:'',timer:0,
  write(){try{localStorage.setItem('am_audio',JSON.stringify({bg:this.bg,se:this.se,reduce:this.reduce,snd}))}catch{}document.body.classList.toggle('motionOff',this.reduce)},
  init(){
    try{const v=JSON.parse(localStorage.getItem('am_audio'));if(v){for(const k of ['bg','se'])if(Number.isInteger(v[k])&&v[k]>=0&&v[k]<=100)this[k]=v[k];this.reduce=!!v.reduce;snd=v.snd===0?0:1}}catch{}
    this.write();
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
    o.connect(gain);gain.connect(ac.destination);o.start();o.stop(a+d+.03)
  },
  beat(){
    const id=S==='title'?10:B3?B3.ref?.boss?9:8:region(),fast=id===8||id===9;
    if(this.last!==id){this.last=id;this.bar=0}
    if(snd&&this.bg&&ac.state==='running'&&!document.hidden){
      const tick=this.bar++%32,root=[196,174.61,220,146.83,246.94,164.81,207.65,196,174.61,146.83,220][id],base=root*2**([0,-5,-3,-5][Math.floor(tick/8)]/12);
      if(tick%4===0)this.tone(base/2,1.45,this.bg*.00065,'triangle');
      if(fast||tick%8!==7)this.tone(base*2**(this.patterns[id][tick%8]/12),fast?.38:.95,this.bg*.0007);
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
  settings:()=>launch.settings(),master:()=>{snd=+!snd;music.write();launch.settings()},motion:()=>{music.reduce=!music.reduce;music.write();launch.settings()},
  help:()=>lab.dialog('ネムのあそびかた',`<div class="guide">${nemu}画面を指でなぞって出発！</div>${journey.tasks.map(([t,h])=>block(t,h)).join('')}<p>研究所は安全地帯。その他から図鑑・研究所・設定を開けます。</p>`)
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
