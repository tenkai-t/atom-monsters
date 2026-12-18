'use strict';
// Remote observations have their own progression so old travel and boss keys remain stable.
const observatory={
  sites:[
    ['極低温の研究基地',2,'氷のレンズで気体や結晶の記録を読もう。','#83d9fb','❄'],
    ['遷移金属の工業都市',5,'時計塔の信号から金属を見つけよう。','#e9b07b','⚙'],
    ['希土類の結晶洞窟',7,'結晶に映る元素記号を集めよう。','#cba1fd','◇'],
    ['貴金属の地下神殿',10,'鏡の間に残された記号を読み取ろう。','#f7d881','♢'],
    ['星々の元素観測所',12,'夜空の光に重ねた研究記録を開こう。','#8be5ac','☆'],
    ['人工元素の未来研究所',15,'研究所で記録された原子のデータを照合しよう。','#f4a6cc','✧']
  ],
  species:{},
  place(e){return e.z>=93?5:e.rx?4:e.series||[21,39].includes(e.z)?2:[44,45,46,76,77].includes(e.z)?3:e.group>=3&&e.group<=12?1:e.group===18||e.period<=4?0:4},
  open(){
    lab.dialog('遠隔調査',`<small>研究所から6つの観測地を訪ねよう。記録を照合すると、元素の姿をした仲間が現れます。各種1体まで所持できます。現在の最高 Lv${topLv()}</small>${this.sites.map(([n,lv,d,c,icon],i)=>{
      const ids=this.ids(i);
      return btn('site.'+i,`<div class="siteBand" style="--lamp:${c}"><b>${icon}</b><span>${n}<small>Lv${lv}　発見 ${ids.filter(id=>G.got[id]).length}/${ids.length}　›</small></span></div>`,'labwide',topLv()>=lv?'':'disabled')
    }).join('')}`)
  },
  ids(i){return Object.keys(this.species).filter(id=>this.species[id].site===i)},
  site(i){
    const [n,lv,d,c,icon]=this.sites[i];if(topLv()<lv)return;
    lab.dialog(n,`<div class="siteBand" style="--lamp:${c}"><b>${icon}</b>${d}</div><div class="labgrid">${this.ids(i).map(id=>btn('signal.'+id,`<div class="signal" style="--lamp:${c}">${chr(id)}</div><b>${BESTIARY[id].name}</b><small>${M[id][0]}</small><small>${G.got[id]?'✓ 記録済み':'No. '+elements[id].z}　${'★'.repeat(M[id][2])}</small>`)).join('')}</div>${btn('remote','観測地を選ぶ','labwide')}`)
  },
  ready(id){const s=this.species[id];return s&&topLv()>=this.sites[s.site][1]&&!G.r.some(m=>m.id===id)},
  signal(id){
    const s=this.species[id],el=elements[id],where=this.sites[s.site];
    const pool=Object.keys(elements).filter(k=>k!==id&&elements[k].period===el.period);
    const choices=[id];while(choices.length<3&&pool.length)choices.splice(rnd(0,choices.length),0,pool.splice(rnd(0,pool.length-1),1)[0]);
    this.current=id;
    lab.dialog('観測番号 '+el.z,`<div class="signal large" style="--lamp:${where[3]}">${chr(id)}</div><center><b>${BESTIARY[id].name}</b>　${el.name}</center><p class="signalNote">${BESTIARY[id].move}。</p><p>${el.name}　・　${el.note}</p>${block(lab.moveName(id),TN[TR[id]]+'<small>ゲームでの特性・固有技です。</small>')}${this.ready(id)?`<b>この元素の記号はどれ？</b><div class="labtools">${choices.map(a=>btn('match.'+a,a)).join('')}</div><small id="matchHint"></small>`:`<p>${topLv()<where[1]?'最高Lv'+where[1]+'で解放':'すでに仲間にいます。'}</p>`}${btn('remote','観測地一覧','labwide')}`)
  },
  match(k){
    const id=this.current;if(!id||!this.ready(id))return;
    if(id!==k)return $('matchHint').textContent=k+'は'+elements[k].name+'。'+elements[id].en+' の記号を探そう。';
    this.current=null;
    const site=this.species[id].site,m=add(id,this.sites[site][1],0);
    m.method='遠隔調査';m.site=site;G.seen[id]=1;save();draw();sfx(740);
    lab.dialog('ボンド成立！',`<div class="signal large happy">${chr(id,'j')}</div><center>${unitName(m)} が仲間になった！</center>${btn('grove.'+id,'3Dでしぐさを見る','link3d')}${btn('site.'+site,'調査を続ける','major labwide')}${btn('close','戻る','labwide')}`)
  }
};
for(const e of Object.values(elements)){
  const {id,z,name,note,period,group}=e;if(M[id])continue;
  const site=observatory.place(e),g=group||((z-57)%15+1),metal=(g<=12||e.series)&&!e.rx;
  const tag=e.rx?'none':g===17?'acid':g===1?'fire':g===2?'base':g===18?'water':metal?'oxid':'none';
  const state=e.state==='気体'?'g':e.state==='液体'?'l':'s';
  const rank=Math.min(5,1+Math.floor(period/2)+(site===5||site===3?1:0));
  const power=1.35+(z%6)*.06;
  const theme=e.rx?'星図':e.series?'輝晶':g===18?'光環':g===17?'彩霧':g===1?'火花':g===2?'月輪':metal?'鋼翼':'結晶';
  observatory.species[id]={site,power,move:theme+'・'+id,shape:e.rx?6:e.series?5:g===18?1:g===17?2:metal?3:g===1?4:0};
  M[id]=[name,id,rank,42+g+period*3,14+z%9,11+(z*7)%12,11+(z*5)%13,metal?['metal']:[],tag,note,z];
  TR[id]=['hard','regen','volt','fiery'][(z+period)%4];BS[id]=state;ZT[id]=z;
  atomColors[id]=`hsl(${(g*29+period*8)%360} 65% 72%)`;
}
lab.observation=id=>{const site=observatory.species[id]?.site;return site!=null?'遠隔調査 ／ '+observatory.sites[site][0]+' Lv'+observatory.sites[site][1]:''};
lab.moveName=id=>observatory.species[id]?.move||SK[M[id][8]][0];
lab.movePower=id=>observatory.species[id]?.power||1.5;
lab.observeButton=id=>observatory.species[id]?btn('signal.'+id,'観測記録を読む','labwide'):'';
lab.menu.push(btn('remote','遠隔調査'));
Object.assign(lab.buttons,{remote:()=>observatory.open(),site:i=>observatory.site(+i),signal:id=>observatory.signal(id),match:k=>observatory.match(k)});
lab.after.push(s=>{if(s==='map')$('app').querySelector('h1').insertAdjacentHTML('afterend',btn('remote','遠隔調査 ・ 6つの観測地','labwide major'))});
