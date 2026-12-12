'use strict';
// The species registry is read-only presentation data. No artwork field is saved into a player.
const studio={
  types:{A:'動物',B:'幻獣',C:'メカ'},
  moods:['全身','いつもの姿','笑顔','驚き','思案','安堵'],
  legacy:chr,
  sprite(id,state='n'){
    const d=BESTIARY[id];
    if(!d)return this.legacy(id,state);
    const x=d.i%4*100/3,y=Math.floor(d.i/4)*50;
    const hi=state==='j'&&d.sheet==='a1'?'j1':d.sheet;
    const alt=d.name+'　'+M[id][0]+' '+M[id][1];
    const label={n:'',j:'喜び',h:'ダメージ',k:'おやすみ',a:'行動',f:'離脱'}[state]||'';
    return `<span class="ch beast pose-${state} kind-${d.kind}" data-beast="${id}" role="img" aria-label="${alt} ${label}" style="--small:url(./assets/${d.sheet}-mini.webp);--fine:url(./assets/${hi}.webp);--pos:${x}% ${y}%"><i class="spriteArt"></i><i class="spark" aria-hidden="true"></i></span>`
  },
  face(i,mood=1,style=''){
    const c=CAST[i];if(!c)return '';
    const x=mood*20,y=i===-1?86.36:c.row*100;
    return `<span class="castArt ${i===-1?'nemu':''} ${mood?'portrait':'standing'} ${style}" data-actor="${i}" data-pose="${mood}" role="img" aria-label="${c.name}・${this.moods[mood]}" style="--face:url(./assets/${c.src}.webp);--place:${x}% ${y}%"><i></i></span>`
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
  gallery(state='n'){
    const ids=Object.keys(BESTIARY);
    $('app').innerHTML=`<div class="proof"><div class="galleryHead"><h1>仲間のアトリエ</h1><a href="./">タイトルへ</a></div><p>モンスター ${ids.length} / ${Object.keys(M).length}　・　案内役 ${Object.keys(CAST).length}</p><details class="labbox"><summary>似ている仲間を見比べる</summary>${[['H','Li'],['Na','Au'],['CO','CO2'],['H2O','H2O2'],['CuO','Cu2O'],['FeCl2','FeCl3'],['C2H5OH','DME']].filter(g=>g.every(id=>BESTIARY[id])).map(g=>this.compare(g)).join('')}</details><div class="moodStrip">${['通常','喜び','行動','ダメージ','休息','離脱','影絵','48px'].map((n,i)=>btn('poses.'+['n','j','a','h','k','f','black','tiny'][i],n,['n','j','a','h','k','f','black','tiny'][i]===state?'major':'')).join('')}</div><div class="portraitGrid ${state}">${ids.map(id=>btn('entry.'+id,chr(id,['black','tiny'].includes(state)?'n':state)+'<b>'+BESTIARY[id].name+'</b><small>'+M[id][1]+'・'+M[id][0]+'</small>')).join('')}</div>${Object.keys(CAST).map(Number).sort((a,b)=>a-b).map(i=>`<h3>${CAST[i].name}</h3><div class="contact">${this.moods.map((m,n)=>this.face(+i,n)).join('')}</div>`).join('')}<a href="./">タイトルへ</a></div>`
  }
};
chr=(id,state)=>studio.sprite(id,state);
sheet=()=>studio.gallery();
$('specimenArt').innerHTML=chr('H');
Object.assign(lab.buttons,{meet:(i,n)=>studio.people(+i,n||0),pet:id=>studio.greet(id),poses:k=>studio.gallery(k)});
lab.after.push(s=>{
  if(s==='title'||s==='b3'||s==='zukan')return;
  const detail=document.querySelector('.roster-detail[data-uid]');
  if(detail){
    const m=byUID(detail.dataset.uid);
    if(m&&BESTIARY[m.id])detail.querySelector('.detail-face')?.insertAdjacentHTML('afterend',btn('entry.'+m.id,'姿のひみつ　›','labwide'));
  }
});
