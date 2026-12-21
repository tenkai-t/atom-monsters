'use strict';
// The species registry is read-only presentation data. No artwork field is saved into a player.
const studio={
  types:{A:'動物',B:'幻獣',C:'メカ'},
  moods:['全身','いつもの姿','笑顔','驚き','思案','安堵'],
  leaders:BOSS.flat(),
  gesture(id){
    const d=BESTIARY[id];
    if(/結晶を両手|渡す|差し出|掲げ|持ち上げ/.test(d.move))return 'offer';
    if(/飛|羽ばた|翼|空を|浮|滑空|宙を/.test(d.move))return 'soar';
    if(/水|泳|潜|波紋|しぶき|うね|泡/.test(d.move))return 'dive';
    if(/跳|弾|駆|踏み|ジャンプ|後ろ足/.test(d.move))return 'spring';
    if(/光|照|反射|輝|明滅|映/.test(d.move)||d.kind==='C')return 'gleam';
    if(/尾|頭を|揺|傾|振|回|風/.test(d.move))return 'turn';
    return d.kind==='B'?'soar':'offer'
  },
  sprite(id,state='n',boss=false){
    const d=BESTIARY[id];
    if(!d)return '';
    const leader=boss?this.leaders.indexOf(id):-1;
    const special=leader>=0;
    const num=special?leader%8:d.i;
    const pack=special?'b'+(1+Math.floor(leader/8)):d.sheet;
    const x=num%4*100/3,y=Math.floor(num/4)*(special?100:50);
    const pose=({j:'j',k:'k',a:'p',f:'p'})[state];
    const hi=!special&&pose?pose+pack.slice(1):pack;
    const alt=d.name+'　'+M[id][0]+' '+M[id][1];
    const label={n:'',j:'喜び',h:'ダメージ',k:'おやすみ',a:'行動',f:'離脱'}[state]||'';
    return `<span class="ch beast pose-${state} kind-${d.kind}${special?' sentinel':''}" data-beast="${id}" role="img" aria-label="${alt} ${special?'守り手 ':''}${label}" style="--running:url(./assets/p${d.sheet.slice(1)}-mini.webp);--small:url(./assets/${hi}-mini.webp);--fine:url(./assets/${hi}.webp);--pos:${x}% ${y}%"><i class="spriteArt"></i><i class="spark" aria-hidden="true"></i></span>`
  },
  face(i,mood=1,style=''){
    const c=CAST[i];if(!c)return '';
    const x=mood*20,y=i===-1?86.36:c.row*100;
    return `<span class="castArt ${i===-1?'nemu':''} ${mood?'portrait':'standing'} ${style}" data-actor="${i}" data-pose="${mood}" role="img" aria-label="${c.name}・${this.moods[mood]}" style="--face:url(./assets/${c.src}.webp);--place:${x}% ${y}%"><i></i></span>`
  },
  reaction(i){
    const reactions=['見つけた！　ルーペで寄ってみよう。','おや、木の声が少し変わったよ。','この記録、灯台からも知らせておくね！','よし、次の点検はきみに任せた！','上から見たらどんな形かな？','よかった。大事な手がかりが読めたね。','この印を、もう一枚の図面と比べよう。','星図に、きみの発見を記すよ。'];
    return `<div class="reactLine">${this.face(i,2)}<p><b>${CAST[i].name}</b><br>${reactions[i]}</p></div>`
  },
  bossCard(e){
    const d=BESTIARY[e.id],i=this.leaders.indexOf(e.id);
    return `<div class="artWindow bossWindow"><div>${this.sprite(e.id,'n',true)}</div><span>${d.name}　<small>${short(e.id)} Lv${e.lv}</small></span></div><p>${d.entry}</p><div class="reactLine">${this.face(Math.max(0,i>>1),4)}<p><b>${CAST[Math.max(0,i>>1)].name}</b><br>${e.boss==='m'?'この先は強敵だよ。仲間の体力は十分？':'いよいよ最後の試練だよ！'}</p></div>`
  },
  compare(ids){
    return '<div class="lineup">'+ids.filter(id=>BESTIARY[id]).map(id=>btn('entry.'+id,chr(id)+'<b>'+BESTIARY[id].name+'</b><small>'+M[id][1]+'</small>')).join('')+'</div>'
  },
  scene(i,opening,mood){
    const c=CAST[i];
    return `<div class="conversation">${btn('meet.'+i,this.face(i,mood),'speaker','aria-label="'+c.name+'の紹介"')}<div><strong>${c.name}</strong><small>${c.role}</small><p>${opening}</p></div></div>${i===6?this.compare(['C2H5OH','DME'])+'<small>エトリスの尾の先と、エミルナの胸の左右に注目しよう。姿のしるしは、つながり方を思い出すヒントだよ。</small>':''}`;
  },
  people(i=-1,pose=0){
    i=Number(i);pose=Number(pose);const c=CAST[i];if(!c)return;
    const list=Object.keys(CAST).map(Number).sort((a,b)=>a-b),index=list.indexOf(i);
    const next=step=>list[(index+list.length+step)%list.length];
    lab.dialog('旅の仲間',`<div class="artWindow actorWindow">${this.face(i,pose)}<span>${c.role}　${c.name}</span></div>${i>=0?btn("humans."+i,"3Dで動きを見る　›","link3d"):""}<div class="moodStrip">${this.moods.map((m,n)=>btn('meet.'+i+'.'+n,m,n===pose?'major':'')).join('')}</div><p class="voice">${c.line}</p><small>${c.move}</small><div class="labtools">${btn('meet.'+next(-1),'‹ '+CAST[next(-1)].name)}${btn('meet.'+next(1),CAST[next(1)].name+' ›')}</div>`,true);
  },
  // Show the same frame from the offline pack until its large sheet is decoded.
  refine(root){
    if(music.lite)return;
    for(const node of root.querySelectorAll('.artWindow .beast,.lineup .beast,.originRow .beast,.fusionShow .beast,.signal.large .beast')){
      const url=node.style.getPropertyValue('--fine').match(/\.\/assets\/[ajbpk]\d+\.webp/);
      if(!url)continue;
      node.classList.add('preview');
      const image=new Image();
      image.src=url[0];
      image.decode().then(()=>node.classList.remove('preview')).catch(()=>{ /* Keep the cached small frame. */ });
    }
  },
  pose(id,state){
    const p=document.querySelector('.pet');
    if(!p||p.closest('.artWindow')?.dataset.portrait!==id)return;
    clearTimeout(this.back);
    p.innerHTML=chr(id,state);
    this.refine(p);
    document.querySelectorAll('.petStates button').forEach(b=>{
      let selected=b.dataset.a.endsWith('.'+state);
      b.setAttribute('aria-pressed',selected);b.classList.toggle('major',selected)
    });
    const d=BESTIARY[id];
    $('moveNote').textContent=({n:d.move+'。絵をタップしてみよう。',j:d.name+'がうれしそう！',a:d.move+'。',k:d.name+'はひとやすみ。'})[state];
  },
  card(id){
    const d=BESTIARY[id];if(!d)return '';
    return `<div class="artWindow" data-portrait="${id}" data-gesture="${this.gesture(id)}"><button type="button" class="pet" data-a="lab:pet.${id}" aria-label="${d.name}に声をかける">${chr(id)}</button><span>${d.name}　<small>${M[id][1]}</small></span></div><div class="petStates">${['いつも','喜び','しぐさ','休息'].map((t,i)=>btn('petPose.'+id+'.'+'njak'[i],t,i?'':'major','aria-pressed="'+(i===0)+'"')).join('')}</div>${fieldIds.has(id)?btn('grove.'+id,'3Dでしぐさを見る　›','link3d'):''}<div class="lookNote"><b>姿のひみつ</b><p>${d.look}。</p><small id="moveNote">${d.move}。絵をタップしてみよう。</small></div>`
  },
  greet(id){
    const p=document.querySelector('.pet');if(!p||p.closest('.artWindow')?.dataset.portrait!==id)return;
    this.pose(id,'j');lab.chime?.('hello');
    this.back=setTimeout(()=>{if(p.isConnected)this.pose(id,'n')},1900)
  },
  salute(uid){
    const m=byUID(uid);if(!m)return;
    const nick=htmlText(m.nick||BESTIARY[m.id].name);
    const response=m.friend>=100?'きみの合図で、息がぴったり！':m.friend>=60?'名前を聞いて、まっすぐ駆け寄ってきた！':m.friend>=25?'こちらを向いて、にっこり。':'そっと近づいてきた。';
    lab.dialog(nick,`<div class="artWindow"><div class="salute ${glc(m)} ${m.shiny?'prismatic':''}" style="filter:hue-rotate(${m.hue||0}deg)">${chr(m.id,m.friend>=25?'j':'n')}</div><span>${m.shiny?'✧ 色違い　':''}${partners.title(m)}</span></div><p>${response}</p><small>${BESTIARY[m.id].move}。${m.shiny?'光が走ると、特別な色の輪が浮かぶ。':''}</small>`)
  },
  original(){
    lab.dialog('結晶の草原',`<img src="./assets/crystal-clearing.webp" class="sceneRef" alt="金色の光に包まれる結晶の草原"><div class="originRow">${this.face(0,0)}${this.face(-1,0)}${chr('H')}${chr('Li')}${this.sprite('Na','n',true)}</div><p>ミオの二つの髪留め、ネムの斜めの輪、ハクモのミント色の耳。リチルが差し出す結晶の向こうには、丘の守り手ナトレオがいるよ。</p>${btn('grove','3Dで見比べる　›','link3d')}${btn('guard.Na','ナトレオの二つの姿','labwide')}`)
  },
  guard(id){
    const d=BESTIARY[id];if(!d?.entry)return;
    lab.dialog(d.name,`<div class="lineup guardPair"><div>${chr(id)}<small>いつもの姿</small></div><div>${this.sprite(id,'n',true)}<small>守り手の姿</small></div></div><p>${d.entry}</p>${btn('entry.'+id,'発見カードを見る','labwide')}`)
  },
  gallery(state='n'){
    const ids=Object.keys(BESTIARY);
    const labels={n:'通常',j:'喜び',a:'行動',h:'ダメージ',k:'休息',f:'離脱',black:'影絵',tiny:'48px'};
    const sizeMode=['tiny','black'].includes(state);
    const switches=Object.entries(labels).map(([k,t])=>btn('poses.'+k,t,k===state?'major':'','aria-pressed="'+(k===state)+'"')).join('');
    const grid=ids.map(id=>btn('entry.'+id,chr(id,sizeMode?'n':state)+'<b>'+BESTIARY[id].name+'</b><small>'+M[id][1]+'・'+M[id][0]+'</small>')).join('');
    if(document.querySelector('.proof')){
      const panel=document.querySelector('.portraitGrid');
      panel.className='portraitGrid '+state;panel.innerHTML=grid;
      document.querySelector('.proof .moodStrip').innerHTML=switches;
      this.filterGallery();return
    }
    $('app').innerHTML=`<div class="proof"><div class="galleryHead"><h1>仲間のアトリエ</h1><a href="./">タイトルへ</a></div><p>モンスター ${ids.length} / ${Object.keys(M).length}　・　案内役 ${Object.keys(CAST).length}</p>${btn('grove','3Dで見る　草原と仲間208種　›','link3d')}<div class="galleryJump">${btn('castJump','旅の仲間の表情へ　↓')+btn('original','原画と見比べる')}</div><details class="labbox"><summary>8章の中ボスとボス　全16体</summary><div class="sentinelList">${this.leaders.map((id,i)=>btn('guard.'+id,this.sprite(id,'n',true)+'<small>第'+((i>>1)+1)+'章 '+(i%2?'ボス':'中ボス')+'</small><b>'+BESTIARY[id].name+'</b>')).join('')}</div></details><details class="labbox"><summary>似ている仲間を見比べる</summary>${[['H','Li'],['Na','Au'],['CO','CO2'],['H2O','H2O2'],['CuO','Cu2O'],['FeCl2','FeCl3'],['C2H5OH','DME']].filter(g=>g.every(id=>BESTIARY[id])).map(g=>this.compare(g)).join('')}</details><div class="studioFind"><input id="galleryQ" type="search" autocomplete="off" aria-label="仲間を検索" placeholder="愛称・元素名・化学式を検索"><select aria-label="分類" id="galleryKind"><option value="">全種類</option><option value="A">動物</option><option value="B">幻獣</option><option value="C">メカ</option></select></div><small id="galleryCount"></small><div class="moodStrip">${switches}</div><div class="portraitGrid ${state}">${grid}</div>${Object.keys(CAST).map(Number).sort((a,b)=>a-b).map(i=>`<h3 class="castHeading">${btn('meet.'+i,CAST[i].role+'　'+CAST[i].name+'　›')}</h3><div class="contact">${this.moods.map((m,n)=>btn('meet.'+i+'.'+n,this.face(+i,n)+'<small>'+m+'</small>')).join('')}</div>`).join('')}<a href="./">タイトルへ</a></div>`;
    $('galleryQ').oninput=$('galleryKind').onchange=()=>this.filterGallery();
    this.filterGallery();
  },
  filterGallery(){
    const text=sub($('galleryQ').value.trim()),q=text.toLowerCase(),kind=$('galleryKind').value;
    let count=0;
    for(const row of document.querySelectorAll('.portraitGrid button')){
      const id=row.firstElementChild.dataset.beast,d=BESTIARY[id],e=elements[id];
      const data=[d.name,M[id][0],M[id][1],id,e?.read,e?.en].join(' ');
      const match=Object.hasOwn(M,text)?id===text:sub(data.toLowerCase()).includes(q);
      row.hidden=!match||!!kind&&d.kind!==kind;
      if(!row.hidden)count++
    }
    $('galleryCount').textContent=count?count+'種を表示中':'条件に合う仲間がいません';
  }
};
chr=(id,state)=>studio.sprite(id,state);

$('specimenArt').innerHTML=chr('H');
Object.assign(lab.buttons,{castJump:()=>document.querySelector('.castHeading')?.scrollIntoView({block:'start'}),original:()=>studio.original(),guard:id=>studio.guard(id),salute:u=>studio.salute(u),meet:(i,n)=>studio.people(+i,n||0),petPose:(id,state)=>studio.pose(id,state),pet:id=>studio.greet(id),poses:k=>studio.gallery(k)});
lab.after.push(s=>{
  if(s==='title'||s==='b3'||s==='zukan')return;
  const detail=document.querySelector('.roster-detail[data-uid]');
  if(detail){
    const m=byUID(detail.dataset.uid);
    if(m&&BESTIARY[m.id])detail.querySelector('.detail-face')?.insertAdjacentHTML('afterend',btn('salute.'+m.u,'名前を呼ぶ','labwide')+btn('entry.'+m.id,'姿のひみつ　›','labwide'));
  }
});

// An existing session can finish playing. Offer a reload only from the title or the gallery.
if('serviceWorker' in navigator&&navigator.serviceWorker.controller){
  navigator.serviceWorker.addEventListener('controllerchange',()=>{
    const parent=document.querySelector('.startMenu,.galleryHead');
    if(parent&&!document.getElementById('updateArt')){
      const button=document.createElement('button');
      button.id='updateArt';button.textContent='新しい版に更新する';
      button.addEventListener('click',()=>location.reload());
      parent.append(button);
    }
  });
}

;(()=>{
 const dlg=document.createElement('dialog')
 dlg.className='humanView'
 dlg.setAttribute('aria-labelledby','humanTitle')
 document.body.append(dlg)
 let cleanup,serial=0
 const stop=()=>{serial++;cleanup?.();cleanup=null}
 dlg.addEventListener('close',()=>{
  stop();dlg.replaceChildren()
  if(location.hash==='#humans')history.replaceState(null,'',location.pathname+location.search)
 })
 lab.buttons.humans=async(i=0)=>{
  if(dlg.open)return
  const key=++serial
  dlg.innerHTML=`<header><div><small>旅の仲間　／　動きの図鑑</small><h2 id="humanTitle"></h2></div><button aria-label="閉じる">×</button></header>
   <nav aria-label="人物を選ぶ">${Array.from({length:8},(_,k)=>'<button>'+CAST[k].name+'</button>').join('')}</nav>
   <div class="humanStage"><canvas aria-label="左右にドラッグして回転"></canvas><output>読み込み中…</output></div>
   <button class="duet" hidden></button><div class="humanTools"><button>正面</button><button>拡大</button><button>一時停止</button></div>
   <div class="humanMoves"></div>`
  dlg.querySelector('header button').onclick=()=>dlg.close()
  dlg.showModal()
  try{
   const img=new Image();img.src='./assets/dawn.webp'
   const [{viewer},{glade},{sky},creatures]=await Promise.all([import('./humans.js?v=490'),import('./hill.js?v=490'),import('./clearing.js?v=490'),import('./creatures.js?v=490'),img.decode()])
   if(key===serial&&dlg.open)cleanup=viewer(dlg,+i,CAST,music.reduce,{img,glade,sky,creatures})
  }catch(e){if(key!==serial)return;dlg.querySelector('output').textContent='3Dを開けません。通信環境とWebGLの設定をご確認ください。'}
 }
 if(location.hash==='#humans')lab.buttons.humans()
})()
