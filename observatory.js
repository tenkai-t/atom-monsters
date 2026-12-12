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
    lab.dialog('ボンド成立！',`<div class="signal large happy">${chr(id,'j')}</div><center>${unitName(m)} が仲間になった！</center>${btn('site.'+site,'調査を続ける','major labwide')}${btn('close','戻る','labwide')}`)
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
const legacySprite=chr;
chr=function(id,x='n'){
  const entry=observatory.species[id];if(!entry)return legacySprite(id,x);
  const {z,period,group}=elements[id],f=entry.shape,coat=atomColors[id],accent=observatory.sites[entry.site][3],uid='sky'+(++spriteSeq);
  const bodies=['M18 57Q15 30 37 29L49 15 62 30Q92 35 81 66Q70 93 35 83Q18 79 18 57Z','M26 43Q22 22 45 23Q63 14 73 38Q93 42 83 63Q80 80 64 78Q50 93 35 80Q13 86 12 61Q9 43 26 43Z','M50 12Q50 32 75 42C99 68 70 88 50 86C21 86 3 65 28 38Z','M19 44L30 23 70 23 81 44 76 75 61 86 39 86 24 75Z','M23 47L16 19 42 33 66 16 68 31 84 24 78 65Q76 89 42 86Q12 81 23 47Z','M16 54L29 32 50 14 71 32 84 54 70 79 50 88 30 79Z','M50 12L64 35 90 40 73 60 76 85 50 75 24 85 27 60 10 40 36 35Z'];
  const ears=['M29 45Q-3 14 9 47L26 62Z','M32 45Q14 2 26 8Q47 13 42 41Z','M25 48L5 42 14 55 5 57 22 67Z','M23 38L5 31 12 47 5 68 25 63Z','M35 32Q7 -1 14 22Q17 44 35 44Z','M30 35L13 17 11 42 23 57Z'][z%6];
  const jewels=Array.from({length:1+z%4},(_,i)=>`<circle cx="${50+(i-z%4/2)*8}" cy="${31+Math.abs(i-z%4/2)*2}" r="3.2" fill="${accent}"/>`).join('');
  const eye=x==='k'?'m-4 -4 8 8m0 -8-8 8':x==='j'?'M-5 1Q0 -8 5 1':x==='h'?'M-4 -3L3 1 -4 3':z%3?'M0 -3V3':'M-2 -3L1 3';
  return `<svg class="ch newAtom" role="img" aria-label="${short(id)}" viewBox="0 0 100 106" style="width:100%;display:block"><defs><linearGradient id="${uid}" x2=".25" y2="1"><stop stop-color="white"/><stop offset=".63" stop-color="${coat}"/><stop offset="1" stop-color="${accent}"/></linearGradient></defs><ellipse cx="50" cy="96" rx="25" ry="4" fill="#081c2b66"/><g stroke="#163341" stroke-width="2" stroke-linejoin="round" fill="${accent}"><path d="${ears}"/><path transform="translate(100) scale(-1 1)" d="${ears}"/><path d="${bodies[f]}" fill="url(#${uid})"/></g><path d="M33 41Q49 31 66 41" fill="none" stroke="#ffffffaa" stroke-width="4" stroke-linecap="round"/>${jewels}<g class="ey" stroke="#143047" stroke-linecap="round" stroke-width="5"><path transform="translate(${42-period/2} 54)" d="${eye}"/><path transform="translate(${58+period/2} 54)" d="${eye}"/></g><path d="M45 65q5 ${x==='h'||x==='k'?-6:6} 10 0" fill="none" stroke="#163341" stroke-width="2"/><rect x="34" y="80" width="32" height="17" rx="7" fill="#123347"/><text x="50" y="93" fill="#fff" font-size="13" font-weight="700" text-anchor="middle">${id}</text></svg>`
};
