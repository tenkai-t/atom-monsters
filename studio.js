'use strict';
// The species registry is read-only presentation data. No artwork field is saved into a player.
const studio={
  types:{A:'動物',B:'幻獣',C:'メカ'},
  moods:['全身','いつもの姿','笑顔','驚き','思案','安堵'],
  leaders:BOSS.flat(),
  sprite(id,state='n',boss=false){
    const d=BESTIARY[id];
    if(!d)return '';
    const leader=boss?this.leaders.indexOf(id):-1;
    const special=leader>=0;
    const num=special?leader%8:d.i;
    const pack=special?'b'+(1+Math.floor(leader/8)):d.sheet;
    const x=num%4*100/3,y=Math.floor(num/4)*(special?100:50);
    const hi=!special&&state==='j'?'j'+pack.slice(1):pack;
    const alt=d.name+'　'+M[id][0]+' '+M[id][1];
    const label={n:'',j:'喜び',h:'ダメージ',k:'おやすみ',a:'行動',f:'離脱'}[state]||'';
    return `<span class="ch beast pose-${state} kind-${d.kind}${special?' sentinel':''}" data-beast="${id}" role="img" aria-label="${alt} ${special?'守り手 ':''}${label}" style="--small:url(./assets/${pack}-mini.webp);--fine:url(./assets/${hi}.webp);--pos:${x}% ${y}%"><i class="spriteArt"></i><i class="spark" aria-hidden="true"></i></span>`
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
    lab.dialog('旅の仲間',`<div class="artWindow actorWindow">${this.face(i,pose)}<span>${c.role}　${c.name}</span></div><div class="moodStrip">${this.moods.map((m,n)=>btn('meet.'+i+'.'+n,m,n===pose?'major':'')).join('')}</div><p class="voice">${c.line}</p><small>${c.move}</small><div class="labtools">${btn('meet.'+next(-1),'‹ '+CAST[next(-1)].name)}${btn('meet.'+next(1),CAST[next(1)].name+' ›')}</div>`,true);
  },
  card(id){
    const d=BESTIARY[id];if(!d)return '';
    return `<div class="artWindow" data-portrait="${id}"><button type="button" class="pet" data-a="lab:pet.${id}" aria-label="${d.name}に声をかける">${chr(id)}</button><span>${d.name}　<small>${M[id][1]}</small></span></div><div class="lookNote"><b>姿のひみつ</b><p>${d.look}。</p><small id="moveNote">${d.move}。絵をタップしてみよう。</small></div>`
  },
  greet(id){
    const p=document.querySelector('.pet');if(!p||p.closest('.artWindow')?.dataset.portrait!==id)return;
    clearTimeout(this.back);p.innerHTML=chr(id,'j');lab.chime?.('hello');
    $('moveNote').textContent=BESTIARY[id].name+'がうれしそう！';
    this.back=setTimeout(()=>{if(p.isConnected){p.innerHTML=chr(id);$('moveNote').textContent=BESTIARY[id].move+'。'}},1600)
  },
  salute(uid){
    const m=byUID(uid);if(!m)return;
    const nick=htmlText(m.nick||BESTIARY[m.id].name);
    const response=m.friend>=100?'きみの合図で、息がぴったり！':m.friend>=60?'名前を聞いて、まっすぐ駆け寄ってきた！':m.friend>=25?'こちらを向いて、にっこり。':'そっと近づいてきた。';
    lab.dialog(nick,`<div class="artWindow"><div class="salute ${glc(m)} ${m.shiny?'prismatic':''}" style="filter:hue-rotate(${m.hue||0}deg)">${chr(m.id,m.friend>=25?'j':'n')}</div><span>${m.shiny?'✧ 色違い　':''}${partners.title(m)}</span></div><p>${response}</p><small>${BESTIARY[m.id].move}。${m.shiny?'光が走ると、特別な色の輪が浮かぶ。':''}</small>`)
  },
  original(){
    lab.dialog('結晶の草原',`<img src="./assets/crystal-clearing.webp" class="sceneRef" alt="金色の光に包まれる結晶の草原"><div class="originRow">${this.face(0,0)}${this.face(-1,0)}${chr('H')}${chr('Li')}${this.sprite('Na','n',true)}</div><p>ミオの二つの髪留め、ネムの斜めの輪、ハクモのミント色の耳。リチルが差し出す結晶の向こうには、丘の守り手ナトレオがいるよ。</p>${btn('guard.Na','ナトレオの二つの姿','labwide')}`)
  },
  guard(id){
    const d=BESTIARY[id];if(!d?.entry)return;
    lab.dialog(d.name,`<div class="lineup guardPair"><div>${chr(id)}<small>いつもの姿</small></div><div>${this.sprite(id,'n',true)}<small>守り手の姿</small></div></div><p>${d.entry}</p>${btn('entry.'+id,'発見カードを見る','labwide')}`)
  },
  gallery(state='n'){
    const ids=Object.keys(BESTIARY);
    $('app').innerHTML=`<div class="proof"><div class="galleryHead"><h1>仲間のアトリエ</h1><a href="./">タイトルへ</a></div><p>モンスター ${ids.length} / ${Object.keys(M).length}　・　案内役 ${Object.keys(CAST).length}</p><div class="galleryJump">${btn('castJump','旅の仲間の表情へ　↓')+btn('original','原画と見比べる')}</div><details class="labbox"><summary>8章の中ボスとボス　全16体</summary><div class="sentinelList">${this.leaders.map((id,i)=>btn('guard.'+id,this.sprite(id,'n',true)+'<small>第'+((i>>1)+1)+'章 '+(i%2?'ボス':'中ボス')+'</small><b>'+BESTIARY[id].name+'</b>')).join('')}</div></details><details class="labbox"><summary>似ている仲間を見比べる</summary>${[['H','Li'],['Na','Au'],['CO','CO2'],['H2O','H2O2'],['CuO','Cu2O'],['FeCl2','FeCl3'],['C2H5OH','DME']].filter(g=>g.every(id=>BESTIARY[id])).map(g=>this.compare(g)).join('')}</details><div class="moodStrip">${['通常','喜び','行動','ダメージ','休息','離脱','影絵','48px'].map((n,i)=>btn('poses.'+['n','j','a','h','k','f','black','tiny'][i],n,['n','j','a','h','k','f','black','tiny'][i]===state?'major':'')).join('')}</div><div class="portraitGrid ${state}">${ids.map(id=>btn('entry.'+id,chr(id,['black','tiny'].includes(state)?'n':state)+'<b>'+BESTIARY[id].name+'</b><small>'+M[id][1]+'・'+M[id][0]+'</small>')).join('')}</div>${Object.keys(CAST).map(Number).sort((a,b)=>a-b).map(i=>`<h3 class="castHeading">${btn('meet.'+i,CAST[i].role+'　'+CAST[i].name+'　›')}</h3><div class="contact">${this.moods.map((m,n)=>btn('meet.'+i+'.'+n,this.face(+i,n)+'<small>'+m+'</small>')).join('')}</div>`).join('')}<a href="./">タイトルへ</a></div>`
  }
};
chr=(id,state)=>studio.sprite(id,state);

$('specimenArt').innerHTML=chr('H');
Object.assign(lab.buttons,{castJump:()=>document.querySelector('.castHeading')?.scrollIntoView({block:'start'}),original:()=>studio.original(),guard:id=>studio.guard(id),salute:u=>studio.salute(u),meet:(i,n)=>studio.people(+i,n||0),pet:id=>studio.greet(id),poses:k=>studio.gallery(k)});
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
