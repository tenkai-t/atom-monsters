const $=id=>document.getElementById(id),rnd=(a,b)=>a+Math.floor(battleRandom()*(b-a+1));
const SK={fire:['点火','燃焼'],water:['溶解','水和'],oxid:['酸化','酸化'],none:['強打',''],acid:['酸の霧','中和'],base:['アルカリ液','中和']};
// [名前,式,レア度,HP,攻,守,速,タグ,技,豆知識,番号/質量]
const M={
H:['水素（すいそ）','H',1,30,12,8,14,['flam'],'fire','最も軽く、宇宙で最も多い元素。',1],
He:['ヘリウム','He',2,28,10,30,30,[],'none','反応しない貴ガス。すぐ逃げる。',2],
C:['炭素（たんそ）','C',1,40,16,14,8,['flam'],'fire','ダイヤも黒鉛も同じ炭素。',6],
N:['窒素（ちっそ）','N',1,36,13,12,11,[],'none','空気の約78%は窒素。',7],
O:['酸素（さんそ）','O',1,34,14,10,10,[],'oxid','ものを燃やし、金属を錆びさせる。',8],
Na:['ナトリウム','Na',1,38,20,9,15,['react'],'fire','水に触れると激しく反応する金属。',11],
Cl:['塩素（えんそ）','Cl',1,36,15,11,12,[],'none','Naと出会うと食塩になる。',17],
Fe:['鉄（てつ）','Fe',1,55,18,20,6,['metal'],'oxid','アンモニア合成の触媒にもなる鉄。',26],
H2:['水素分子（すいそぶんし）','H₂',2,60,22,14,18,['flam'],'fire','燃えると水になるクリーンな燃料。',2],
O2:['酸素分子（さんそぶんし）','O₂',2,62,20,18,14,[],'oxid','私たちが呼吸する酸素分子。',32],
H2O:['水（みず）','H₂O',2,90,24,22,16,[],'water','4℃で密度が最大になる。',18],
CO2:['二酸化炭素','CO₂',2,85,26,24,12,[],'none','炭素が完全燃焼するとできる気体。',44],
NaCl:['塩化ナトリウム','NaCl',2,100,28,30,10,['ionic'],'none','水に溶けるイオン結晶。',58],
NH3:['アンモニア','NH₃',3,95,32,22,18,['base'],'base','窒素と水素から作る肥料の原料。',17],
CH4:['メタン','CH₄',3,100,36,20,16,['flam'],'fire','天然ガスの主成分。',16],
Fe2O3:['酸化鉄（III）','Fe₂O₃',3,130,34,40,8,[],'none','鉄が錆びてできる酸化鉄。',160],
NaOH:['水酸化ナトリウム','NaOH',2,95,26,20,12,['base'],'base','水に溶けて強いアルカリ性になる。',40],
C2H4:['エチレン','C₂H₄',3,90,30,18,17,['flam'],'fire','果物を熟させる植物ホルモン。',28],
C2H5OH:['エタノール','C₂H₅OH',3,110,34,24,14,['flam'],'fire','お酒に含まれるアルコール。',46],
DME:['ジメチルエーテル','CH₃OCH₃',3,110,34,24,14,['flam'],'fire','エタノールの異性体。同じ原子で別の物質！',46],
Mg:['マグネシウム','Mg',1,42,17,15,11,['flam'],'fire','白く眩しく燃える軽い金属。',12],
Si:['ケイ素（けいそ）','Si',1,45,15,22,7,[],'none','岩石や砂、半導体の主役。',14],
S:['硫黄（いおう）','S',1,38,16,12,10,['flam'],'acid','黄色い固体。火山で見つかる。',16],
K:['カリウム','K',1,38,21,9,15,['react'],'fire','ナトリウムの仲間。水と激しく反応する。',19],
Ca:['カルシウム','Ca',1,50,18,17,9,['react'],'base','骨や貝殻を作る金属。',20],
Cu:['銅（どう）','Cu',2,24,20,40,24,['metal'],'oxid','電気をよく通す赤い金属。逃げ足の速い希少種。',29],
Au:['金（きん）','Au',4,16,24,70,34,[],'none','錆びない貴金属。まばゆく輝き、すぐ逃げる。',79],
Ne:['ネオン','Ne',2,30,12,28,28,[],'none','赤く光る貴ガス。ネオンサインの光。',10],
MgO:['酸化マグネシウム','MgO',2,100,28,28,9,['base'],'base','燃えたマグネシウムの白い灰。',40],
SiO2:['二酸化ケイ素','SiO₂',2,105,26,34,7,[],'none','石英やガラスの主成分。',60],
H2S:['硫化水素（りゅうかすいそ）','H₂S',2,80,28,15,14,['acid','flam'],'acid','温泉の卵のようなにおいの気体。',34],
SO2:['二酸化硫黄（にさんかいおう）','SO₂',2,85,27,17,13,['acid'],'acid','火山ガス。酸性雨の原因にもなる。',64],
CaO:['酸化カルシウム','CaO',2,100,30,26,10,['base'],'base','生石灰。水と反応して熱を出す。',56],
KCl:['塩化カリウム','KCl',2,100,28,28,10,['ionic'],'none','カリウム肥料に使われる塩。',75],
CuO:['酸化銅（さんかどう）','CuO',2,110,30,32,8,['metal'],'oxid','黒い酸化銅。',80],
Ag:['銀（ぎん）','Ag',3,20,23,55,28,[],'none','白く輝く貴金属。電気を最もよく通す。',47],
Pt:['白金（はっきん）','Pt',5,12,26,90,42,[],'none','最も希少な貴金属。プラチナの名で知られる。',78],
N2:['窒素分子（ちっそぶんし）','N₂',2,66,21,17,14,[],'none','空気の約78%を占める安定な気体。',28],
Cl2:['塩素分子（えんそぶんし）','Cl₂',2,70,24,15,14,['acid'],'acid','黄緑色の有毒な気体。消毒に使われる。',71],
CuCl2:['塩化銅（II）','CuCl₂',2,105,30,28,9,['ionic','metal'],'water','水に溶けると青緑色になる。',135],
CO:['一酸化炭素','CO',2,75,26,16,13,['flam'],'oxid','不完全燃焼でできる有毒な気体。',28],
CH3OH:['メタノール','CH₃OH',3,100,32,22,13,['flam'],'fire','最も単純なアルコール。',32],
Li:['リチウム','Li',1,36,17,10,13,['react'],'fire','最も軽い金属。電池に使われる。',3],
F:['フッ素（ふっそ）','F',1,34,19,9,16,['acid'],'oxid','最も反応しやすい元素。',9],
Al:['アルミニウム','Al',1,48,17,19,10,['metal'],'oxid','軽くて丈夫、さびにくい金属。',13],
P:['リン','P',1,40,16,12,10,['flam'],'fire','マッチの先にも使われる。',15],
Zn:['亜鉛（あえん）','Zn',1,50,17,18,9,['metal'],'water','乾電池やトタンに使われる。',30],
F2:['フッ素分子（ふっそぶんし）','F₂',2,68,26,14,16,['acid'],'acid','淡黄色の猛毒の気体。',38],
LiF:['フッ化リチウム','LiF',2,95,26,28,10,['ionic'],'none','光学材料に使われる塩。',26],
Al2O3:['酸化アルミニウム','Al₂O₃',3,120,32,40,7,[],'none','ルビーやサファイアの主成分。',102],
ZnO:['酸化亜鉛（あえんか）','ZnO',2,100,28,30,9,['base'],'base','白色の粉。日焼け止めにも使われる。',81],
PH3:['ホスフィン','PH₃',2,78,28,14,14,['flam'],'fire','腐った魚のにおいがする猛毒の気体。',34],
HF:['フッ化水素','HF',2,72,27,15,14,['acid'],'acid','ガラスを溶かす強い酸。',20],
ZnCl2:['塩化亜鉛','ZnCl₂',2,100,28,28,9,['ionic'],'acid','水によく溶ける塩。',136],
H2CO3:['炭酸（たんさん）','H₂CO₃',2,85,24,16,13,['acid'],'acid','炭酸水に含まれる弱い酸。',62],
SO3:['三酸化硫黄','SO₃',2,88,29,17,12,['acid'],'acid','水と反応して硫酸になる。',80],
H2SO4:['硫酸（りゅうさん）','H₂SO₄',3,110,34,24,11,['acid'],'acid','強い酸。電池や肥料に使われる。',98],
NO:['一酸化窒素','NO',2,72,24,15,15,[],'oxid','空気中で酸素と反応して赤褐色に。',30],
NO2:['二酸化窒素','NO₂',2,80,26,16,13,['acid'],'acid','赤褐色の気体。',46],
H2O2:['過酸化水素','H₂O₂',2,82,27,15,13,[],'oxid','消毒やオキシドールに使われる。',34],
O3:['オゾン','O₃',2,76,28,14,16,[],'oxid','強い酸化力を持つ青白い気体。',48],
HCl:['塩化水素','HCl',2,70,25,16,15,['acid'],'acid','胃液にも含まれる強い酸。',36]};
const TR={He:'hard',Fe:'hard',Fe2O3:'hard',NaCl:'hard',H2O:'regen',NH3:'regen',N:'regen',CO2:'regen',H:'fiery',H2:'fiery',CH4:'fiery',C2H4:'fiery',C2H5OH:'fiery',DME:'fiery',C:'fiery',Na:'volt',Cl:'volt',O:'volt',O2:'volt',NaOH:'volt',HCl:'volt',Mg:'fiery',Si:'hard',S:'volt',K:'volt',Ca:'regen',Cu:'wardC',Au:'wardG',Ne:'regen',MgO:'hard',SiO2:'hard',H2S:'volt',SO2:'volt',CaO:'fiery',KCl:'regen',CuO:'hard',Ag:'wardA',Pt:'wardP',N2:'regen',Cl2:'volt',CuCl2:'hard',CO:'volt',CH3OH:'fiery',Li:'volt',F:'volt',Al:'hard',P:'fiery',Zn:'hard',F2:'volt',LiF:'regen',Al2O3:'hard',ZnO:'regen',PH3:'fiery',HF:'volt',ZnCl2:'hard',H2CO3:'regen',SO3:'volt',H2SO4:'fiery',NO:'volt',NO2:'volt',H2O2:'volt',O3:'volt'};
const TN={hard:'堅牢（被ダメ-20%）',regen:'再生（毎ターンHP6%回復）',fiery:'高エネルギー（技+20%）',volt:'反応性（6%で会心）',wardC:'貴金属の輝き（属性技半減）',wardA:'銀の鏡面（属性技無効）',wardG:'黄金の加護（属性技・状態変化無効）',wardP:'白金の輝き（属性技無効・物理半減・状態変化無効）'};
const REG=[['アルカリ平原',['Na','K','H','H','O','Li'],1],['有機の森',['C','C','H','N','O','S','P'],3],['ハロゲン海岸',['Cl','Cl','Na','H','Ca','F'],5],['金属鉱山',['Fe','Fe','Mg','Si','O','He','Al','Zn'],7],['気体の谷',['H2','O2','N','H','He','Ne','H2S','N2','CO','NO','O3','F2'],9],['化合物の湖',['H2O','CO2','NaCl','HCl','KCl','SO2','CaO','Cl2','H2CO3','H2O2','HF'],11],['有機の都',['CH4','NH3','C2H4','NaOH','MgO','CuO','SiO2','CH3OH','CuCl2','ZnO','ZnCl2','NO2','SO3'],13],['貴ガスの空域',['He','He','Fe2O3','C2H5OH','DME','Ne','Al2O3','H2SO4','LiF','PH3'],15]];
function sheet(){studio.gallery()}
addEventListener('hashchange',()=>draw());
const NC={H:'#4cc9f0',He:'#ffd60a',C:'#8e9aaf',N:'#9d4edd',O:'#ff4d6d',Na:'#ff9f1c',Cl:'#80ed99',Fe:'#a8b5d1',H2:'#3a86ff',O2:'#ff0054',H2O:'#00b4d8',CO2:'#adb5bd',NaCl:'#e0fbfc',NH3:'#b388eb',CH4:'#ff7b00',Fe2O3:'#e5383b',HCl:'#caff4a',NaOH:'#ff70a6',C2H4:'#52e07a',C2H5OH:'#ffb347',DME:'#7bdff2',Mg:'#e8f0ff',Si:'#7d8fa6',S:'#ffe14a',K:'#c77dff',Ca:'#f1faee',Cu:'#e07a4a',Au:'#ffd700',Ne:'#ff6bd6',MgO:'#cdd9ff',SiO2:'#9ad1ff',H2S:'#d4e95a',SO2:'#ffd166',CaO:'#f4e9d0',KCl:'#d0b3ff',CuO:'#3d4f5c',N2:'#9d6bff',Cl2:'#b8e65a',CuCl2:'#3fb8a0',CO:'#8d99ae',CH3OH:'#ffb4d0',Li:'#ff8fa3',F:'#d0f5a5',Al:'#cfd8e3',P:'#ff6b6b',Zn:'#9db4c0',F2:'#e9ff7a',LiF:'#ffd6e0',Al2O3:'#ff4d6d',ZnO:'#f5f5f5',PH3:'#c3ff7a',HF:'#a3f0ff',ZnCl2:'#b5c9d6',H2CO3:'#9be7ff',SO3:'#ffe066',H2SO4:'#ffb703',NO:'#ff9a76',NO2:'#d9822b',H2O2:'#bde0fe',O3:'#7fd8ff'};
const RARE={Cu:1,Ag:1,Au:1,Pt:1};let chr;
let G,B=null,S='field',F={a:0,b:0,c:0},msg='',E=[];
const gr=m=>1+.1*(m.lv-1),tt=(m,j)=>1+.1*((m.t||[])[j]||0)+sb(m,j),mx=m=>Math.floor(M[m.id][3]*gr(m)*tt(m,2)*(m.iv?m.iv[0]:1)*(m.bh||1)),stt=(m,k)=>Math.floor(M[m.id][k]*gr(m)*(k==4?tt(m,0):k==5?tt(m,1):k==6?tt(m,3):1)*(m.iv?m.iv[k-3]:1)*(m.friend>=100&&k<6?1.03:1)*(k==4?(m.ba||1):k==5?(m.bd||1):1));
const party=()=>G.r.filter(m=>m.p),topLv=()=>Math.max(...party().map(m=>m.lv)),act=()=>G.r.find(m=>m.u==B.pu);
function add(id,lv,p){lv=Math.max(1,Math.min(99,lv));const m={u:G.nu++,id,lv,xp:0,p:p?1:0,s:3,iv:rollIV(),hue:rnd(-14,14)};partners.register(m);m.hp=mx(m);G.r.push(m);G.got[id]=1;return m}
function newG(){G={r:[],x:3,y:6,seen:{H:1,O:1},got:{},rc:{},nu:1,g:0,it:{h:1,l:1,e:1},cl:0};['H','H','O'].forEach(i=>add(i,1,1));E=[];while(E.length<5)spawn()}
function hit(a,d,tag,pow,roll=battleRandom,crit=battleRandom){if(tag!='none'&&['wardA','wardG','wardP'].includes(TR[d.id]))return {v:0,k:0,w:1};const r=hit0(a,d,tag,pow,roll),A=TR[a.id],D=TR[d.id];r.v=Math.max(1,Math.round(r.v*({s:.77,g:1.43}[d.st]||1)));if(D=='wardC'&&tag!='none')r.v=Math.max(1,Math.round(r.v*.5));if((D=='wardA'||D=='wardG'||D=='wardP')&&tag!='none'){r.v=0;r.k=0;r.w=1}if(D=='wardP'&&tag=='none')r.v=Math.max(1,Math.round(r.v*.5));{const ev=(B3&&B3.env)||'',w=G.wx;let mu=1;if(tag=='fire'){if(ev=='magma')mu*=1.3;if(ev=='ice')mu*=.8;if(w=='sun')mu*=1.25}if(tag=='water'){if(ev=='magma')mu*=.7;if(ev=='ice')mu*=1.2;if(w=='rain')mu*=1.3;if(w=='sun')mu*=.85}if(mu!=1)r.v=Math.max(1,Math.round(r.v*mu))}if(D=='hard')r.v=Math.max(1,Math.round(r.v*.8));if(A=='fiery'&&tag!='none')r.v=Math.round(r.v*1.2);if(A=='volt'&&crit()<.06){r.v*=2;r.c=1}return r}
function hit0(a,d,tag,pow,roll=battleRandom){const t=M[d.id][7];let k=1;if(tag=='fire'&&t.includes('flam')||tag=='water'&&(t.includes('react')||t.includes('ionic'))||tag=='oxid'&&t.includes('metal')||tag=='acid'&&t.includes('base')||tag=='base'&&t.includes('acid'))k=2;
return{v:Math.max(1,Math.round((stt(a,4)*pow-stt(d,5)*.5)*(.9+roll()*.2)*k)),k}}
function fight(e){HEALDISMISS11=null;for(const k in K)delete K[k];const P=party().filter(m=>m.hp>0);if(!P.length){G.inv=Date.now()+2200;msg='生存している仲間を編成するか、蘇生薬・蘇生技で復活させてください。';return draw()}
const pool=REG[G.rg||0][1],Ep=[{id:e.id,lv:e.lv}];if(e.boss){const bz=e.boss=='b';Ep[0].bh=bz?3:2;Ep[0].ba=bz?1.6:1.3;Ep[0].bd=bz?1.3:1.15;Ep[0].boss=e.boss;Ep[0].nobond=bz;for(let k=2;k>0;k--)Ep.push({id:pool[rnd(0,pool.length-1)],lv:Math.max(1,e.lv-2)});Ep.splice(1,0,Ep.shift())}for(let k=e.boss||e.quest?0:rnd(0,2);k>0;k--)Ep.push({id:pool[rnd(0,pool.length-1)],lv:Math.max(1,e.lv+rnd(-1,0))});
let rare='';G.bc=(G.bc||0)+1;if(!e.boss&&!e.quest&&Math.random()<.05){const q=Math.random(),rg=G.rg||0;rare=rg>=5&&q<.04?'Pt':rg>=3&&q<.16?'Au':q<.45?'Ag':'Cu';G.rn=(G.rn||0)+1;const rr={id:rare,lv:e.lv+1};if(Ep.length<3)Ep.push(rr);else Ep[2]=rr}
Ep.forEach((x,enemyIndex)=>{if(e.arena)x.nobond=1;x.lv=Math.min(99,x.lv);x.e=1;x.iv=rollIV();x.hue=rnd(-14,14);if(!e.boss&&!e.arena&&battleRandom()<.012){x.shiny=true;x.hue+=140}x.hp=mx(x);x.u='e'+enemyIndex;x.st=BS[x.id]||'l';G.seen[x.id]=1});P.forEach(m=>m.st=BS[m.id]||'l');
B3={P,Ep,ref:e,ph:'tac',ci:0,cmds:[],gg:0,sp:{},mp:{},pend:null,msg:`${Ep.map(x=>M[x.id][0]).join('、')}が現れた！ 作戦を選ぼう。`};initBattleRecord(B3);if(e.boss)B3.msg=`${e.rematch?'【強化版】':''}${e.boss=='b'?'【ボス】':'【中ボス】'}${M[e.id][0]}が立ちはだかる！`;if(rare)lab.chime('rare');if(rare)B3.msg=`✨まばゆい光とともに${M[rare][0]}が現れた！ 逃げられる前にボンドしよう！`;envInit();S='b3';draw3()}
function claim(){const n=Object.keys(G.got).length,d=Math.floor(n/4)-G.cl;if(d>0){G.cl+=d;G.g+=100*d;save()}draw()}
function trv(i){if(topLv()<REG[i][2])return;$('researchDialog')?.close();G.rg=i;CT=terrain(i);E=[];G.px=360;G.py=800;while(E.length<6)spawn();S='field';msg=`${REG[i][0]}に到着！`;save();draw()}
let B3=null,ac,snd=1;
const sleep=ms=>new Promise(r=>setTimeout(r,B3?(G.fastFx?Math.min(80,ms/6):ms)/(G.battleSpeed||1):ms)),al=a=>a.filter(m=>m.hp>0),EL=u=>$('u'+(u.e?'e'+B3.Ep.indexOf(u):'p'+B3.P.indexOf(u))),FC={fire:'#ff8a3d',water:'#4cc9f0',oxid:'#ff5d5d',acid:'#b6e84a',base:'#f2b8d8',none:'#ffffff'};
function sfx(f,d=.12,t='square',v=.05){if(!snd||!music.se||document.hidden)return;try{ac=ac||new(window.AudioContext||window.webkitAudioContext)();const o=ac.createOscillator(),g=ac.createGain();o.type=t;o.frequency.value=f;g.gain.setValueAtTime(.0001,ac.currentTime);g.gain.linearRampToValueAtTime(Math.max(.0001,v),ac.currentTime+.004);g.gain.exponentialRampToValueAtTime(.0001,ac.currentTime+d);o.connect(g);g.connect(music.bus('se'));o.start();o.stop(ac.currentTime+d)}catch(e){}}
async function say(t){B3.msg=t;const w=$('mw');if(!w)return;if(G.fastFx){w.textContent=t;return sleep(320)}for(let i=1;i<=t.length;i++){w.textContent=t.slice(0,i);await sleep(14)}await sleep(260)}
function flash(c){if(B3&&G.fastFx)return;const f=$('fl');if(!f)return;f.style.setProperty('--c',c);f.classList.remove('on');void f.offsetWidth;f.classList.add('on')}
function pop(e,v,w){if(!e)return;const d=document.createElement('div');d.className='dmg'+(w?' w':'');d.textContent=v;e.appendChild(d);setTimeout(()=>d.remove(),800)}
async function anim(e,c,ms){if(B3&&G.fastFx)return;if(!e)return;e.classList.add(c);await sleep(ms);e.classList.remove(c)}
function ex(u,x){if(window.arenaView?.on)return;const e=EL(u);if(e?.querySelector('.spr'))e.querySelector('.spr').innerHTML=studio.sprite(u.id,x,u.boss)}
function upd(){B3.P.forEach((m,i)=>updateBattleUnit(m,'p',i));B3.Ep.forEach((m,i)=>updateBattleUnit(m,'e',i));const g=$('gg');if(g)g.firstChild.style.width=B3.gg+'%'}
async function hitFx(u,t,tag,pow,wave=false){const pu=!u.e;if(t.st=='g'&&pow<2&&battleRandom()<(G.wx=='wind'?.4:.25)){await window.arenaView?.play('dodge',400,{from:u,to:t,tag});await say(`${M[t.id][0]}は気体のようにすり抜けた！`);return}const r=hit(u,t,tag,pow);if(r.w&&r.v===0){await window.arenaView?.play('impact',340,{from:u,to:t,tag,value:0});pop(EL(t),0,0);fx('none',EL(t));await say(`${M[t.id][0]}は属性技を無効にした！ ダメージ0。`);return;}let v=r.v;if(t.df){v=Math.max(1,Math.round(v*(t.df==='iron'?.25:.5)));if(t.df!=='brace'&&t.df!=='iron')t.df=0}if(battleRandom()<.03){v=Math.round(v*1.8);r.c=1}
const strong=r.k>1||r.c,shot={from:u,to:t,tag,wave,strong,value:v}
ex(u,'a');sfx(240,.08,'sawtooth')
if(!wave&&!(await window.arenaView?.play('strike',353,shot))){
 anim(EL(u),pu?'lp':'le',350);await sleep(200)
}
ex(u,'n')
t.hp=Math.max(0,t.hp-v)
tsfx(tag);ex(t,'h');sfx(r.k>1?560:150,.15)
B3.gg=Math.min(100,B3.gg+(pu?8+(r.k>1?8:0):4));upd()
if(!(await window.arenaView?.play('impact',wave?278:412,shot))){
 flash(FC[tag]||'#fff');fx(tag,EL(t))
 if(strong)anim(document.querySelector('.bf'),'shk',400)
 anim(EL(t),'hit',350);pop(EL(t),v,strong);await sleep(300)
}
ex(t,t.hp>0?'n':'k');
if(r.w)await say('輝きにはじかれて、技がほとんど効かない！');if(r.c)await say('会心の一撃！');if(r.k>1)await say((tag=='acid'||tag=='base')?'中和反応！ まばゆい光があふれた！':`効果は抜群！（${SK[tag][1]}）`);await say(`${M[t.id][0]}に${v}のダメージ！`);if(t.hp>0&&!phaseImmune(t)&&(tag=='fire'||tag=='water')){const o=['s','l','g'],i=o.indexOf(t.st),ni=Math.max(0,Math.min(2,i+(tag=='fire'?1:-1)));if(ni!=i){t.st=o[ni];upd();flash(tag=='fire'?'#ff8a3d':'#9be7ff');await say(`${M[t.id][0]}は${tag=='fire'?'加熱':'冷却'}されて${ST[t.st]}体になった！`)}}
if(t.hp<=0)await say(`${M[t.id][0]}は倒れた！`)}
async function exec(a){const u=a.u;if(u.hp<=0||(!u.e&&!B3.P.includes(u)))return;const pu=!u.e,foe=pu?B3.Ep:B3.P,nm=M[u.id][0];let c=a.c,t=a.t;if(phaseImmune(u)){u.sta=0;u.st=BS[u.id]||'s';}if(u.sta=='f'){u.sta=0;upd();return say(`${nm}は凍りついて動けない！`)}
if(c=='fl'){await window.arenaView?.play('back',466,{from:u});u.hp=0;u.fled=1;sfx(700,.15,'triangle');setTimeout(()=>sfx(400,.2,'triangle'),120);upd();return say(`${nm}は風のように逃げ去った！`)}
if(c=='df'){u.df=1;upd();return say(`${nm}は身を守っている。（次の1撃を50％軽減）`)}
if(c=='lu'){if(G.it.l<1)return say('誘引剤がない！');G.it.l--;B3.lure=1;return say('誘引剤をまいた！ ボンドの計算値が1.4倍！（重複なし）')}
if(c=='hl'||c=='hhl'){const key=c=='hl'?'h':'hh',item=HEAL_ITEMS[key],target=a.t||u;if(!(G.it[key]>0))return say(`${item.n}がない！`);if(target.hp<=0)return say('倒れた仲間には蘇生が必要！');if(target.hp>=mx(target))return say('その仲間のHPは満タン！');G.it[key]--;const before=target.hp;target.hp=Math.min(mx(target),target.hp+item.amount);sfx(700,.25,'sine');upd();return say(`${nm}は${item.n}を使った！ ${M[target.id][0]}のHPが${target.hp-before}回復！`)}
if(c=='mpa'||c=='mpb'){const k=c=='mpa'?'a':'b';if(!(G.it[k]>0))return say('MP回復剤がない！');G.it[k]--;const tg=a.t&&a.t.hp>0?a.t:u,mxp=mpmax(tg),cur=B3.mp[tg.u]??mxp;B3.mp[tg.u]=Math.min(mxp,cur+(c=='mpb'?50:20));sfx(700,.25,'sine');flash('#9be7ff');upd();return say(`${nm}は${M[tg.id][0]}のMPを回復した！`)}
if(c=='riv'){const tg=a.t&&a.t.hp<=0?a.t:B3.P.find(x=>x.hp<=0);if(!tg)return say('復活させる仲間がいない…');if(!(G.it.r>0))return say('蘇生薬がない！');G.it.r--;tg.hp=Math.max(1,Math.round(mx(tg)*.5));tg.sta=0;flash('#ffe27a');ex(tg,'j');upd();await sleep(400);ex(tg,'n');return say(`${nm}は蘇生薬を使った！ ${M[tg.id][0]}が復活した！`)}
if(c=='sw'){const nw=G.r.find(r=>r.u==a.i),ix=B3.P.indexOf(u);if(!nw||ix<0||nw.hp<=0||B3.P.includes(nw))return;B3.P[ix]=nw;B3.mp[nw.u]??=nw.mp??mpmax(nw);B3.participants??=B3.P.filter(m=>m!==nw).map(m=>m.u);if(!B3.participants.includes(nw.u))B3.participants.push(nw.u);nw.st=phaseImmune(nw)?(BS[nw.id]||'s'):B3.env=='ice'?'s':B3.env=='magma'?{s:'l',l:'g',g:'g'}[BS[nw.id]||'l']:(BS[nw.id]||'l');nw.sta=0;nw.df=0;draw3();sfx(600,.2,'triangle');return say(`${nm}に代わって${M[nw.id][0]}が出てきた！`)}
if(c=='run'){if(B3.Ep.some(x=>x.boss&&x.hp>0))return say('ボスからは逃げられない！');if(battleRandom()<.6){B3.ended=1;return say('うまく逃げ切った！')}return say('逃げられなかった！')}
if(!t||t.hp<=0){const f=al(foe);t=f[rnd(0,f.length-1)]}if(!t)return;
if(c=='mv'){const mv=movesOf(u)[a.i];if(!mv)return;if((B3.mp[u.u]??mpmax(u))<mv.mp)return say('MPが足りない！');if(mv.k==='heal'&&!al(B3.P).some(x=>x.hp<mx(x)))return say('生存している仲間のHPは満タンです。');if(mv.k==='rev'&&!B3.P.some(x=>x.hp<=0))return say('復活させる仲間がいない…');B3.mp[u.u]=(B3.mp[u.u]??mpmax(u))-mv.mp;upd();await say(`${nm}の${mv.n}！`);
if(mv.k=='rev'){const tg=a.t&&a.t.hp<=0?a.t:B3.P.find(x=>x.hp<=0);if(!tg)return say('復活させる仲間がいない…');sfx(900,.3,'sine');if(battleRandom()>=mv.ok){flash('#9be7ff');return say(`${M[tg.id][0]}の復活に失敗した…`)}tg.hp=Math.max(1,Math.round(mx(tg)*mv.p));tg.sta=0;flash('#ffe27a');ex(tg,'j');upd();await sleep(500);ex(tg,'n');return say(`${M[tg.id][0]}が復活した！`)}
if(mv.k=='heal'){for(const x of al(B3.P)){const h=Math.round(mx(x)*mv.p);x.hp=Math.min(mx(x),x.hp+h);pop(EL(x),'+'+h,0)}flash('#80ed99');sfx(700,.3,'sine');upd();return}
if(['df','brace','iron'].includes(mv.k)){u.df=mv.k==='iron'?'iron':'brace';upd();return say(`${nm}は${mv.k==='iron'?'鉄壁':'身構え'}！ このターンの全攻撃を${mv.k==='iron'?75:50}％軽減する。`)}
if(mv.k=='heat'||mv.k=='cool'){if(phaseImmune(t)){t.sta=0;t.st=BS[t.id]||'s';upd();return say(`${M[t.id][0]}は状態変化を無効にした！`)}const o=['s','l','g'],i=o.indexOf(t.st),ni=Math.max(0,Math.min(2,i+(mv.k=='heat'?1:-1)));flash(mv.k=='heat'?'#ff8a3d':'#9be7ff');fx(mv.k=='heat'?'fire':'water',EL(t));if(ni==i)return say('もう変化しない！');t.st=o[ni];upd();return say(`${M[t.id][0]}は${ST[t.st]}体になった！`)}
if(mv.k=='el'){c='el';a.free=1}else{const L=mv.all?al(foe):[t];if(G.wx=='rain'&&mv.e&&!mv.all){al(foe).forEach(x=>{if(x!=t)L.push(x)});if(L.length>1)await say('雨で電気が全体に波及した！')}for(const x of L)for(let strike=0;strike<(mv.hits||1)&&x.hp>0;strike++){if(mv.hits)await say(`${mv.n} ${strike+1}/${mv.hits}！`);await hitFx(u,x,mv.t,(x==t||mv.all)?mv.p:mv.p*.6);}return}}
if(c=='el'){if(!a.free){if(!(G.it.e>0))return say('電極がない！');G.it.e--}await say(`${nm}は電極を差し込んだ！`);flash('#ffe14a');tsfx('oxid');fx('sc',EL(t));const d=DEC[t.id];if(!d)return say('電流を流したが、何も起きなかった…');if(t.st!='l')return say('電流が通らない！ 液体にすると通りやすいようだ。');
const old=M[t.id][0],ra=t.hp/mx(t);t.id=d[0];t.hp=Math.max(1,Math.round(mx(t)*ra*.8));t.st=BS[d[0]]||'l';G.seen[d[0]]=1;const p2={id:d[1],lv:t.lv,e:1,u:nextEnemyUID(),st:BS[d[1]]||'l'};p2.hp=Math.max(1,Math.round(mx(p2)*ra*.8));G.seen[d[1]]=1;const di=B3.Ep.findIndex(x=>x.hp<=0);if(di>=0)B3.Ep[di]=p2;else if(B3.Ep.length<3)B3.Ep.push(p2);else{draw3();return say(`${old}が${M[d[0]][0]}に分解された！`)}
draw3();return say(`${old}が${M[d[0]][0]}と${M[d[1]][0]}に分解された！`)}
if(c=='sc'){if(B3.bonded)return say('この戦闘ではもう仲間にできない！');if(t.nobond)return say(`${M[t.id][0]}は警戒していて、ボンドできない！`);await say(`パーティ全員で${M[t.id][0]}にボンドを試みた！`);const steps=bondSteps(t),ch=steps[steps.length-1].c,ok=battleRandom()<ch;if(!(await window.arenaView?.play('bond',2860,{steps,ok,to:t,from:u,label:'ボンド'})))await bondfx(steps,ok,t);G.misses??={};G.misses[t.id]=ok?0:Math.min((G.misses[t.id]||0)+1,5);if(ok){G.bondDone=true;const m=add(t.id,t.lv,party().length<3);if(t.iv){m.iv=t.iv;m.hue=t.hue;if(t.shiny){m.shiny=true;G.variants??={};G.variants[t.id]=1}m.hp=mx(m)}t.hp=0;t.sc=1;B3.bonded=1;fx('sc',EL(t));sfx(880,.3,'sine');flash('#ffe27a');upd();return say(`${M[m.id][0]}が仲間になった！${m.p?'':'（牧場へ）'}`)}return say('ボンドに失敗…！ '+(battleRandom()<.35?(t.nobond=1,M[t.id][0]+'は警戒して、もうボンドを受けつけない！'):''))}
if(c==='bossCast'&&u.boss){const v=tactics.bossInfo(u);if(!(await window.arenaView?.play('charge',965,{from:u,label:v.name,tag:v.tag})))cutin(v.name);await say(v.name+'！');for(const x of al(B3.P))await hitFx(u,x,v.tag,v.pow);return}if(c==='ult'&&tactics.combo(B3))return tactics.comboCast(u);if(c=='ult'){const cb=al(B3.P).some(m=>m.id=='H2')&&al(B3.P).some(m=>m.id=='O2');B3.gg=0;cutin(cb?'ウォーターバースト':'必殺');await sleep(800);await say(cb?'H₂とO₂が合体！ ウォーターバースト！':`${nm}の必殺技！`);for(const x of al(B3.Ep))await hitFx(u,x,cb?'water':M[u.id][8],cb?2.4:2.2);return}
const tag=c=='sk'?M[u.id][8]:'none';if(c=='sk'&&pu)B3.sp[u.u]=(B3.sp[u.u]??5)-1;await say(`${nm}の${c=='sk'?SK[tag][0]:'攻撃'}！`);await hitFx(u,t,tag,c=='sk'?lab.movePower(u.id):1)}
function eai(e){if(e.boss&&tactics.bossInfo(e).due)return{c:'bossCast',u:e,t:al(B3.P)[0]};const f=al(B3.P),t=f[rnd(0,f.length-1)],k=M[e.id][8];if(FL[e.id]&&!e.boss&&!(RARE[e.id]&&(B3.turn||1)===1)&&battleRandom()<FL[e.id])return{u:e,c:'fl'};return{u:e,c:k!='none'&&battleRandom()<.35?'sk':'atk',t}}
function pai(u,k){if(k==='plain'||k==='conserve')return{u,c:k==='conserve'&&(B3.sp[u.u]??5)>0?'sk':'atk',t:al(B3.Ep)[0]};const f=al(B3.Ep),lo=f.slice().sort((a,b)=>a.hp-b.hp)[0],rn=f[rnd(0,f.length-1)],sp=(B3.sp[u.u]??5)>0,bi=movesOf(u).map((v,i)=>[v,i]).filter(([v])=>v.k=='dmg'&&(B3.mp[u.u]??mpmax(u))>=v.mp).sort((a,b)=>b[0].p*(b[0].hits||1)*(b[0].all?2:1)-a[0].p*(a[0].hits||1)*(a[0].all?2:1))[0];if(k=='g'&&bi)return{u,c:'mv',i:bi[1],t:lo};if(k=='i'){const dd=B3.P.find(x=>x.hp<=0),rv=movesOf(u).map((v,i)=>[v,i]).filter(([v])=>v.k=='rev'&&(B3.mp[u.u]??mpmax(u))>=v.mp)[0];if(dd&&rv)return{u,c:'mv',i:rv[1],t:dd}}if(k=='i'){const missing=mx(u)-u.hp,c=missing>50&&G.it.hh>0?'hhl':G.it.h>0?'hl':G.it.hh>0?'hhl':'';return u.hp<mx(u)*.5&&c?{u,c}:{u,c:'df'};}if(k=='g')return{u,c:sp?'sk':'atk',t:lo};return{u,c:sp&&battleRandom()<.5?'sk':'atk',t:rn}}
async function run(){
 const b=B3;if(!b||battleBusy)return;
 b.ph='run';draw3();
 let acts;
 if(b.replayActions){acts=b.replayActions;}
 else{acts=[...b.cmds,...al(b.Ep).map(eai)];acts.sort((a,c)=>Number(guardAction(c))-Number(guardAction(a))||spd(c.u)-spd(a.u));b.replayActions=acts;}
 // The snapshot includes selected enemy actions and the random state after choosing them.
 b.ph='resume';battleCheckpoint=JSON.stringify(saveEnvelope());b.ph='run';battleBusy=true;save();
 try{
  for(const a of acts){await exec(a);if(b.ended)return end3('うまく逃げ切った。');if(b.bonded||!al(b.Ep).length)return await win3();if(!al(b.P).length)return await lose3();}
  for(const m of [...b.P,...b.Ep]){if(m.hp>0&&TR[m.id]=='regen')m.hp=Math.min(mx(m),m.hp+Math.ceil(mx(m)*.06));m.df=0;if(phaseImmune(m)){m.sta=0;m.st=BS[m.id]||'s';}if(m.hp>0){if(m.sta=='b'){const d=Math.max(1,Math.ceil(mx(m)*.05));m.hp=Math.max(1,m.hp-d);pop(EL(m),d,0)}if(!phaseImmune(m)&&!m.sta&&b.env=='magma'&&TR[m.id]!='fiery'&&battleRandom()<.2){m.sta='b';upd();await say(`${M[m.id][0]}はやけどを負った！`)}if(!phaseImmune(m)&&!m.sta&&b.env=='ice'&&TR[m.id]!='regen'&&battleRandom()<.18){m.sta='f';upd();await say(`${M[m.id][0]}は凍りついた！`)}}}
  if(b.autoMode&&al(b.Ep).some(m=>!G.got[m.id]||RM[m.id]||m.shiny))tactics.stop(b);b.turn=(b.turn||1)+1;b.ph='tac';b.cmds=[];b.pend=null;delete b.replayActions;b.msg='次の作戦を選ぼう。';battleBusy=false;battleCheckpoint=null;upd();draw3();
 }catch(error){battleBusy=false;const raw=battleCheckpoint;battleCheckpoint=null;if(raw){installSave(normalizeSave(JSON.parse(raw)));save();draw3();}storageAlert('行動処理を中断しました。保存したターンから再開できます。');console.error('Battle action interrupted:',error?.name||'Error');}
}
async function win3(){
 const b=B3,L=b.Ep.filter(e=>!e.fled&&!e.sc&&e.hp<=0);let x=0,gd=0;
 L.forEach(e=>{const bm=e.boss=='b'?6:e.boss=='m'?3:1;x+=(6+e.lv*5)*(RX[e.id]||1)*bm;gd+=Math.round((5+e.lv*4)*(RX[e.id]?RX[e.id]/2:1)*bm)});
 G.g+=gd;sfx(880,.4,'sine');await window.arenaView?.play('won',722,{label:b.bonded?'ボンド成立！':L.length?'勝利！':'戦闘終了'});b.P.forEach(m=>{if(m.hp>0)ex(m,'j')});await say(b.bonded?`ボンド成立で戦闘終了！ 経験値${x}、${gd}G獲得！`:!L.length?'敵は全員逃げ去った…':`勝利！ 経験値${x}、${gd}G獲得！`);if(L.length){const dr=dropItem();if(dr)await say(dr)}
 const eligible=new Set(b.eligible||G.r.map(m=>m.u)),joined=new Set(b.participants||b.P.map(m=>m.u));
 for(const m of G.r.filter(m=>eligible.has(m.u))){if(m.hp<=0)continue;if(m.lv>=99){m.xp=0;continue;}m.xp+=joined.has(m.u)?x:Math.ceil(x/2);while(m.lv<99&&m.xp>=xn(m)){m.xp-=xn(m);m.lv++;m.s=(m.s||0)+(m.lv%5===0?3:0);if(m.hp>0)m.hp=Math.min(mx(m),m.hp+Math.ceil(mx(m)*.3));flash('#ffe27a');lab.chime('level');await say(`${M[m.id][0]}がLv${m.lv}${m.lv===99?' MAX':''}になった！`)}if(m.lv>=99)m.xp=0;}
 end3((b.bonded?'ボンド成立！':!L.length?'敵は全員逃げ去った。':'戦闘に勝利した！')+` 経験値${x}・${gd}G獲得。`,1);
}
function end3(t,rm){
 const b=B3;if(!b)return;
 partners.battle(b,!!rm);lab.battleResult?.(b,!!rm);
 if(b.ref?.arena)t+=b.trialWin?' 挑戦達成！ ＋300G':G.chain?' 連勝 '+G.chain.step+'/3。マイ研究所で次の試合へ。':' 挑戦終了。';else if(rm){if(b.ref?.boss){if(b.Ep.some(x=>x.boss&&x.hp<=0)){G.bk=G.bk||{};const bk=(G.rg||0)+':'+b.ref.boss,first=!G.bk[bk];G.bk[bk]=1;if(b.ref.boss==='b'&&first){party().forEach(m=>m.s=(m.s||0)+3);t+=' ボスを撃破！ 全員のSPが3増えた！'}else t+=b.ref.rematch?' 強化版を撃破！':b.ref.boss==='b'?' ボスを撃破！':' 中ボスを撃破！'}}else if(!b.ref?.quest){E=E.filter(x=>x!==b.ref);spawn()}}
 G.r.forEach(m=>{if(Object.hasOwn(b.mp,m.u))m.mp=Math.max(0,Math.min(mpmax(m),b.mp[m.u]));m.df=0;m.sta=0;m.st=BS[m.id]||'l';});
 B3=null;battleBusy=false;battleCheckpoint=null;S='field';G.inv=Date.now()+2200;msg=t;save();draw();
}
async function lose3(){G.r.forEach(m=>{m.hp=Math.max(1,m.hp)});G.px=360;G.py=840;await say('全滅…目の前が真っ暗になった。');end3('研究所で目を覚ました。');}

function tac(k){const b=B3;if(!b||b.ph!='tac')return;if(k=='c'){tactics.stop(b);b.ph='cmd';b.ci=0;b.cmds=[];while(b.P[b.ci]&&b.P[b.ci].hp<=0)b.ci++;b.msg=`${battleName(b.P[b.ci])}はどうする？`;return draw3()}if(k=='r'){b.cmds=[{u:al(b.P)[0],c:'run'}];return run()}b.cmds=al(b.P).map(u=>k==='i'?{u,c:'care'}:pai(u,k));run()}
function cm(c){const b=B3,u=b.P[b.ci];if(!b||b.ph!='cmd'||b.pend)return;if(c=='ult'&&(b.gg<100||b.cmds.some(a=>a.c==='ult')))return;if(c=='sc'&&b.bonded){b.msg='この戦闘ではもう仲間にできない！';return draw3()}if(c=='sk'&&(b.sp[u.u]??5)<=0){b.msg='技の回数が尽きた…';return draw3()}if((c=='hl'&&G.it.h<1)||(c=='lu'&&G.it.l<1)||(c=='el'&&!(G.it.e>0))){b.msg='持っていない！';return draw3()}
if(c=='atk'||c=='sk'||c=='sc'||c=='el'){let f=al(b.Ep);if(c=='sc'){f=f.filter(e=>!e.nobond);if(!f.length){b.msg='警戒していて、ボンドできる敵がいない！';return draw3()}}if(f.length>1){b.pend=c;b.msg='ターゲットをタップ！';return draw3()}push(c,f[0])}else push(c)}
function tgt(i){const b=B3;if(!b||b.ph!='cmd'||!b.pend||b.pend=='rv'||b.pend=='al'||b.Ep[+i].hp<=0)return;if(b.pend=='sc'&&b.Ep[+i].nobond){b.msg='その敵は警戒していて、ボンドできない！別の敵を選ぼう。';return draw3()}push(b.pend,b.Ep[+i],b.pi)}
function draw3(){const b=B3;if(!b)return;const un=battleUnit;
let c='';const u=b.P[b.ci];
if(b.ph==='resume')c=`<button data-a='resume:' style='grid-column:1/3'>保存したターンを再開する</button>`;
if(b.ph=='tac')c=`<button data-a='tac:g'>ガンガンいこうぜ</button><button data-a='tac:m'>みんながんばれ</button><button data-a='tac:i'>いのちだいじに</button><button data-a='tac:c'>めいれいさせろ</button><button data-a='tac:r'>逃げる</button><button data-a='snd:'>音 ${snd?'ON':'OFF'}</button>`;
else if(b.ph=='it')c=ITH(b);else if(b.ph=='swp')c=SWH(b);else if(b.ph=='mv')c=MVH(b,u);else if(b.ph=='cmd')c=`<button data-a='cm:atk'>攻撃</button><button data-a='cm:sk'>${SK[M[u.id][8]][0]}（${b.sp[u.u]??5}）</button><button data-a='cm:sc' ${b.bonded||!al(b.Ep).some(e=>!e.nobond)?'disabled':''}>ボンド${b.bonded?'済':''}</button><button data-a='cm:df'>防御</button><button data-a='it:menu'>アイテム</button><button data-a='sw:menu'>入れ替え</button><button data-a='mv:menu'>特技</button>${b.gg>=100?`<button data-a='cm:ult' style='grid-column:1/3;background:var(--hot);color:#fff'>必殺！</button>`:''}`;
$('app').innerHTML=`<p class='sub'>ターン ${b.turn||1}${(b.turn||1)===1&&b.Ep.some(m=>RARE[m.id])?'<span class=rareRule> ・ 貴金属はこのターン逃走しません</span>':''}</p><div class='bf'><div class='row3'>${b.Ep.map((m,i)=>un(m,'e',i)).join('')}</div><div class='row3'>${b.P.map((m,i)=>un(m,'p',i)).join('')}</div><small>大技ゲージ</small><div class='gg' id='gg'><u style='width:${b.gg}%'></u></div></div><div class='mw' id='mw' style='margin-top:8px'>${b.msg||''}</div><div class='cmd' style='margin-top:8px'>${c}</div><div class='fl' id='fl'></div>`}
const HD={tac,cm,tgt,snd:()=>{snd=+!snd;music.write();draw3()}};document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b)return;const[f,x]=b.dataset.a.split(':');if(HD[f])HD[f](x)});
const ZT={H2:2,O2:16,H2O:10,CO2:22,NaCl:28,NH3:10,CH4:10,Fe2O3:76,HCl:18,NaOH:20,C2H4:16,C2H5OH:26,DME:26,MgO:20,SiO2:30,H2S:18,SO2:32,CaO:28,KCl:36,CuO:37,N2:14,Cl2:34,CuCl2:63,CO:14,CH3OH:18,F2:18,LiF:12,Al2O3:50,ZnO:38,PH3:18,HF:10,ZnCl2:64,H2CO3:32,SO3:40,H2SO4:50,NO:15,NO2:23,H2O2:18,O3:24};
const PF={fire:['#ff8a3d',14,1],water:['#4cc9f0',12,0],oxid:['#ff4d6d',12,0],acid:['#caff4a',12,1],base:['#ff70a6',12,1],none:['#ffffff',8,0],sc:['#ffe27a',18,1]},SF={fire:[[180,.25,'sawtooth'],[120,.3,'sawtooth']],water:[[700,.1,'sine'],[900,.12,'sine'],[500,.15,'sine']],oxid:[[200,.15,'square'],[150,.2,'square']],acid:[[900,.08,'square'],[600,.1,'square'],[300,.15,'square']],base:[[400,.1,'triangle'],[600,.1,'triangle'],[800,.14,'triangle']],none:[[240,.08,'sawtooth']]};
function fx(tag,e){if(B3&&G.fastFx)return;if(!e)return;const[c,n,up]=PF[tag]||PF.none;for(let i=0;i<n;i++){const d=document.createElement('div'),a=Math.random()*6.28,r=18+Math.random()*34;d.className='pt';d.style.cssText=`--c:${c};--s:${5+Math.random()*8}px;--x:${Math.cos(a)*r}px;--y:${up?-Math.abs(Math.sin(a))*r-10:Math.sin(a)*r}px;animation-delay:${Math.random()*.12}s;${tag=='oxid'?'border-radius:2px':''}`;e.appendChild(d);setTimeout(()=>d.remove(),900)}}
function tsfx(tag){(SF[tag]||SF.none).forEach((s,i)=>setTimeout(()=>sfx(s[0],s[1],s[2]),i*70))}
function cutin(t){if(B3&&G.fastFx)return;const d=document.createElement('div');d.className='cut';d.textContent=t;document.body.appendChild(d);sfx(300,.5,'sawtooth',.06);setTimeout(()=>d.remove(),1200)}
const BS={H:'g',He:'g',C:'s',N:'g',O:'g',Na:'s',Cl:'g',Fe:'s',H2:'g',O2:'g',H2O:'l',CO2:'g',NaCl:'s',NH3:'g',CH4:'g',Fe2O3:'s',HCl:'g',NaOH:'s',C2H4:'g',C2H5OH:'l',DME:'g',Mg:'s',Si:'s',S:'s',K:'s',Ca:'s',Cu:'s',Au:'s',Ne:'g',MgO:'s',SiO2:'s',H2S:'g',SO2:'g',CaO:'s',KCl:'s',CuO:'s',Ag:'s',Pt:'s',N2:'g',Cl2:'g',CuCl2:'s',CO:'g',CH3OH:'l',Li:'s',F:'g',Al:'s',P:'s',Zn:'s',F2:'g',LiF:'s',Al2O3:'s',ZnO:'s',PH3:'g',HF:'l',ZnCl2:'s',H2CO3:'l',SO3:'l',H2SO4:'l',NO:'g',NO2:'g',H2O2:'l',O3:'g'},ST={s:'固',l:'液',g:'気'},SL=ST,DEC={H2O:['H2','O2'],NaCl:['Na','Cl2'],HCl:['H2','Cl2'],CO2:['C','O2'],NH3:['N','H2'],NaOH:['Na','H2O'],CH4:['C','H2'],Fe2O3:['Fe','O2'],C2H5OH:['C2H4','H2O'],KCl:['K','Cl2'],MgO:['Mg','O'],CaO:['Ca','O'],H2S:['H2','S'],SO2:['S','O2'],CuO:['Cu','O'],SiO2:['Si','O2'],CuCl2:['Cu','Cl2'],LiF:['Li','F2'],HF:['H2','F2'],ZnCl2:['Zn','Cl2']},spd=u=>stt(u,6)*({s:.7,g:1.3}[u.st]||1);
const WW=720,WH=960,K={};let raf=0,lt0=0;
function mv(){}
function spawn(){const pool=REG[G.rg||0][1];let x,y,t=0;do{x=rnd(40,WW-40);y=rnd(470,WH-140)}while(t++<40&&(Math.hypot(x-(G.px||360),y-(G.py||820))<180||blk(x,y,18)||Math.hypot(x-360,y-860)<120));E.push({x,y,id:pickE(pool),lv:rnd(1,3)+Math.floor(topLv()/3)+(G.rg||0),a:Math.random()*6.28,t:0})}
function navH(){return `<div class='nav'>${[['field','移動'],['map','地図'],['fuse','配合'],['party','編成'],['train','育成'],['shop','ショップ'],['zukan','図鑑'],['save','セーブ']].map(([k,t])=>`<button class='${S==k?'on':''}' data-a='nv:${k}'>${t}</button>`).join('')}</div>`}
function fieldUI(){for(const k in K)delete K[k];if(E.some(e=>e.a===undefined))E=[];CT=terrain(G.rg||0);E.forEach(e=>{if(blk(e.x,e.y,18)){e.x=360;e.y=530}});if(G.px!==undefined&&blk(G.px,G.py,16)){G.px=360;G.py=820;}if(G.px===undefined){G.px=360;G.py=820}while(E.length<6)spawn();wxTick();CT=terrain(G.rg||0);if(G.chr!==(G.rg||0)||!G.chs||Date.now()-(G.cht||0)>600000){G.chr=G.rg||0;G.cht=Date.now();G.chs=genChests()}G.chs.forEach(c=>{if(!c.open&&blk(c.x,c.y,20)){for(let y=500;y<800;y+=50){if(!blk(c.x,y,20)){c.y=y;break}}}});const lead=party().find(m=>m.u==G.av)||party()[0],pool=REG[G.rg||0][1],hue=((G.rg||0)*45+210)%360;
$('app').innerHTML=`<h1><span class='lg'>Am</span>アトムモンスターズ</h1><p class='sub'>${REG[G.rg||0][0]} ・ 所持金 ${G.g}G</p><div class='fv' id='fv'><div class='fw' id='fw' data-biome='${regionResearch().theme}' style='background-color:hsl(${hue} 55% 12%)'>${Array.from({length:16},(_,i)=>`<span class='dc' style='left:${(i*97)%660}px;top:${(i*173)%880}px'>${M[pool[i%pool.length]][1]}</span>`).join('')}${fieldBackdrop()}${terHTML()}${researchMarkers()}${reactionFacilitiesHTML()}<div class='lab' style='left:314px;top:814px'>研究所</div>${E.map((e,i)=>`<div class='en' id='en${i}'>${chr(e.id)}<small>${M[e.id][1]}</small></div>`).join('')}${bossHTML()}<div class='pl' id='pl'><div class='${glc(lead).trim()}' style='filter:hue-rotate(${lead.hue||0}deg)'>${chr(lead.id)}</div></div></div><div class='wxo ${G.wx}' id='wxo'></div><div class='wxl' id='wxl'>天気：${WXN[G.wx]}</div>${mmHTML()}<div class='stk' id='stk'><i id='kn'></i></div></div><div class='msg' id='fm'>${msg||'画面をドラッグ、または矢印・WASDキーで移動。'}</div>${researchSummary()}${rematchPanel()}${reactionFacilityPanel()}${healUI2()}`+navH();
const v=$('fv'),s=$('stk'),kn=$('kn');let o=null;
const releaseStick=e=>{
 if(!o||e&&e.pointerId!==o[2])return;
 o=null;K.jx=K.jy=0;delete K.releaseStick;s.style.display='none';kn.style.transform=''
};
v.onpointerdown=e=>{
 if(o||e.button!==0||e.target.closest('button,.mm'))return;
 o=[e.clientX,e.clientY,e.pointerId];K.releaseStick=releaseStick;const r=v.getBoundingClientRect();s.style.cssText=`display:block;left:${e.clientX-r.left-40}px;top:${e.clientY-r.top-40}px`;K.jx=0;K.jy=0;v.setPointerCapture(e.pointerId)};v.onpointermove=e=>{if(!o||e.pointerId!==o[2])return;if(K.releaseStick!==releaseStick)return releaseStick();let dx=e.clientX-o[0],dy=e.clientY-o[1];const d=Math.hypot(dx,dy);if(d>40){dx*=40/d;dy*=40/d}kn.style.transform=`translate(${dx}px,${dy}px)`;K.jx=dx/40;K.jy=dy/40};v.onpointerup=v.onpointercancel=v.onlostpointercapture=releaseStick;
researchTick();lt0=performance.now();cancelAnimationFrame(raf);raf=requestAnimationFrame(loop)}
function loop(t){if(S!='field')return;if(document.hidden||document.querySelector('dialog[open]')){window.trailView?.tick(t);lt0=t;raf=requestAnimationFrame(loop);return;}const dt=Math.max(0,Math.min(.05,(t-lt0)/1000));lt0=t;let ix=(K.arrowright||K.d?1:0)-(K.arrowleft||K.a?1:0)+(K.jx||0),iy=(K.arrowdown||K.s?1:0)-(K.arrowup||K.w?1:0)+(K.jy||0);if(window.trailView?.on)[ix,iy]=window.trailView.rotate(ix,iy);const n=Math.hypot(ix,iy);if(n>1){ix/=n;iy/=n}if(zoneAt(G.px,G.py)=='ice'){ix=K.lx=(K.lx||0)*.94+ix*.06;iy=K.ly=(K.ly||0)*.94+iy*.06}else{K.lx=0;K.ly=0}
const inW=CT.pd.some(p=>((G.px-p.x)/p.rx)**2+((G.py-p.y)/p.ry)**2<1),inG=CT.gr.some(g=>((G.px-g.x)/g.rx)**2+((G.py-g.y)/g.ry)**2<1),spd0=(G.fast?236:150)*(inW?.5:1),nx0=Math.max(24,Math.min(WW-24,G.px+ix*spd0*dt)),ny0=Math.max(24,Math.min(WH-24,G.py+iy*spd0*dt));if(!blk(nx0,G.py,16))G.px=nx0;if(!blk(G.px,ny0,16))G.py=ny0;const inv=Date.now()<(G.inv||0);let hitE=null;
E.forEach((e,i)=>{const dx=G.px-e.x,dy=G.py-e.y,d=Math.hypot(dx,dy)||1;let vx,vy;if((d<(inG?75:150)||Date.now()<(e.lu||0))&&!inv&&e.id!='He'){vx=dx/d*60;vy=dy/d*60}else{e.t-=dt;if(e.t<=0){e.a=Math.random()*6.28;e.t=1+Math.random()*2}vx=Math.cos(e.a)*22;vy=Math.sin(e.a)*22}{const nx=Math.max(24,Math.min(WW-24,e.x+vx*dt)),ny=Math.max(24,Math.min(WH-100,e.y+vy*dt));if(blk(nx,ny,14)||Math.hypot(nx-360,ny-860)<100)e.a+=3.14;else{e.x=nx;e.y=ny}}const el=$('en'+i);if(el)el.style.transform=`translate(${e.x-28}px,${e.y-28}px)`;if(d<34&&!inv&&!hitE)hitE=e});
const pl=$('pl'),fw=$('fw'),fv=$('fv');if(!pl||!fw)return;pl.style.transform=`translate(${G.px-28}px,${G.py-28}px)`;const vw=fv.clientWidth,vh=fv.clientHeight,cx=Math.max(0,Math.min(WW-vw,G.px-vw/2)),cy=Math.max(0,Math.min(WH-vh,G.py-vh/2));fw.style.transform=`translate(${-cx}px,${-cy}px)`;
G.chs.forEach((c,i)=>{if(!c.open&&Math.hypot(G.px-c.x,G.py-c.y)<30){c.open=1;const el=$('cx'+i),mc=$('mc'+i);if(el)el.classList.add('op');if(mc)mc.style.display='none';$('fm').textContent=chestReward(c.rich);sfx(900,.2,'sine');setTimeout(()=>sfx(1200,.25,'sine'),120)}});
const mq=(id,x,y)=>{const q=$(id);if(q)q.style.transform=`translate(${x*.1-2}px,${y*.1-2}px)`};mq('mmp',G.px,G.py);E.forEach((e,i)=>mq('me'+i,e.x,e.y));
if(wxTick()){$('wxo').className='wxo '+G.wx;$('wxl').textContent='天気：'+WXN[G.wx];$('fm').textContent='天気が'+WXN[G.wx]+'に変わった！'}
const fmE=$('fm'),zz=zoneAt(G.px,G.py)||'';if(zz!==K.zz){K.zz=zz;if(zz)fmE.textContent=zz=='magma'?'マグマ地帯：HPが減り続ける（炎の特性なら平気）。ここでの戦闘は炎が有利！':'極寒の氷原：地面が滑る。ここでの戦闘は全員が固体になる！'}
if(zz=='magma'){K.mg=(K.mg||0)+dt;if(K.mg>1.2){K.mg=0;party().forEach(m=>{if(m.hp>0&&!phaseImmune(m)&&TR[m.id]!='fiery')m.hp=Math.max(1,m.hp-Math.max(1,Math.ceil(mx(m)*.02)))});fmE.textContent='マグマの熱でHPがじわじわ減っている…'}}
CT.bg.forEach(p=>{const ins=Math.hypot(G.px-p.x,G.py-p.y)<p.r+8;if(ins&&!p.in&&Math.random()<.4)react(p.x,p.y);p.in=ins});
['m','b'].forEach(k=>{if((G.bk||{})[(G.rg||0)+':'+k]||hitE)return;const[bx,by]=BOSSP[k];if(Math.hypot(G.px-bx,G.py-by)<52&&!inv)hitE={boss:k,id:BOSS[G.rg||0][k=='m'?0:1],lv:REG[G.rg||0][2]+(k=='b'?5:3)}});
K.rg=(K.rg||0)+dt;if(K.rg>12){K.rg=0;G._rn=(G._rn||0)+1;G.r.forEach(m=>{if(G._rn%2==0){const x0=m.mp??mpmax(m);if(x0<mpmax(m))m.mp=x0+1}if(m.hp>0&&m.hp<mx(m))m.hp++})}K.pt=(K.pt||0)+dt;if(K.pt>.5){K.pt=0;researchTick();const ps=$('pst');if(ps)ps.innerHTML=pstHTML()}
const go=gateOpen(),gk=(G.rg||0)+':'+go;if(G._gk!==gk){if(go&&G._gk==(G.rg||0)+':false'){fmE.textContent='周期表ゲートが開いた！ 奥の宝箱に行ける。';sfx(880,.3,'sine')}G._gk=gk}const gd=$('gd');if(gd)gd.classList.toggle('open',go);
if(!go&&Math.abs(G.py-430)<70&&fmE.textContent.indexOf('周期表ゲート：')<0)fmE.textContent='周期表ゲート：'+ggl(1);
if(Math.hypot(G.px-360,G.py-860)<56&&!(G.heal>Date.now())){G.heal=Date.now()+4000;$('fm').textContent='研究所は安全地帯です。探索中にHP・MPが自然回復します。回復薬や回復スキルも利用できます。';sfx(660,.2,'sine')}
if(ix||iy){K.friendTime=(K.friendTime||0)+dt;if(K.friendTime>=30){party().forEach(m=>partners.boost(m,1));K.friendTime=0}}journey.tick(dt,ix,iy);window.trailView?.tick(t);if(hitE){save();if(hitE.boss)return journey.warn(hitE);return fight(hitE)}raf=requestAnimationFrame(loop)}
addEventListener('keydown',e=>{if(S==='field'&&!document.querySelector('dialog[open]')&&!['INPUT','TEXTAREA','SELECT'].includes(e.target?.tagName)){if(e.key.startsWith('Arrow')&&!e.altKey&&!e.metaKey&&!e.ctrlKey)e.preventDefault();K[e.key.toLowerCase()]=1}});addEventListener('keyup',e=>{delete K[e.key.toLowerCase()]});setInterval(()=>{if(S=='field')save()},3000);HD.nv=nv;
const mk=(n,t,p,m,x)=>[{at:3,n:n[0],t,p:p[0],mp:m[0],k:'dmg'},{at:6,n:n[1],t,p:p[1],mp:m[1],k:'dmg'},{at:10,n:n[2],t,p:p[2],mp:m[2],k:'dmg',all:1}];
const SKL={comb:{n:'燃焼の心得',st:0,mv:mk(['着火','燃焼','大燃焼'],'fire',[1.3,1.9,1.3],[3,6,11])},oxid:{n:'酸化の心得',st:0,mv:mk(['さび付け','酸化','酸化爆発'],'oxid',[1.3,1.9,1.3],[3,6,11])},hydr:{n:'水和の心得',st:2,mv:mk(['水しぶき','溶解','大水流'],'water',[1.3,1.9,1.3],[3,6,11])},acid:{n:'酸の心得',st:0,mv:mk(['酸の霧','強酸','王水'],'acid',[1.3,1.9,1.3],[3,6,11])},base:{n:'塩基の心得',st:1,mv:mk(['アルカリ液','中和反応','強アルカリ'],'base',[1.3,1.9,1.3],[3,6,11])},
def:{n:'堅牢の心得',st:1,mv:[{at:3,n:'身構え',k:'brace',mp:2},{at:8,n:'鉄壁',k:'iron',mp:4}]},heal:{n:'回復の心得',st:2,mv:[{at:3,n:'再結晶',k:'heal',p:.25,mp:5},{at:7,n:'大再結晶',k:'heal',p:.5,mp:10}]},elec:{n:'電気の心得',st:0,mv:[{at:3,n:'放電',t:'none',p:1.4,mp:4,k:'dmg',e:1},{at:6,n:'電気分解',k:'el',mp:8},{at:10,n:'雷撃',t:'none',p:1.6,mp:12,k:'dmg',all:1}]},phase:{n:'状態変化の心得',st:3,mv:[{at:3,n:'加熱',k:'heat',mp:3},{at:5,n:'冷却',k:'cool',mp:3},{at:9,n:'超臨界',t:'fire',p:1.6,mp:8,k:'dmg'}]},speed:{n:'疾風の心得',st:3,mv:[{at:4,n:'ダッシュ攻撃',t:'none',p:1.4,mp:3,k:'dmg'},{at:8,n:'連続攻撃',t:'none',p:.8,hits:2,mp:7,k:'dmg'}]},vit:{n:'生命の心得',st:2,mv:[{at:5,n:'活力の波',k:'heal',p:.3,mp:6}]},revive:{n:'蘇生の心得',st:2,mv:[{at:4,n:'再点火',k:'rev',p:.5,ok:.5,mp:8},{at:8,n:'再結合',k:'rev',p:1,ok:1,mp:16}]},
blaze:{n:'業火の極意',st:0,mv:[{at:3,n:'業火',t:'fire',p:2.2,mp:9,k:'dmg'},{at:8,n:'大業火',t:'fire',p:1.8,mp:16,k:'dmg',all:1}]},tide:{n:'大海の極意',st:2,mv:[{at:3,n:'大海嘯',t:'water',p:2.2,mp:9,k:'dmg'},{at:8,n:'津波',t:'water',p:1.8,mp:16,k:'dmg',all:1}]},thun:{n:'雷神の極意',st:0,mv:[{at:3,n:'雷光',t:'none',p:2.2,mp:9,k:'dmg',e:1},{at:8,n:'天雷',t:'none',p:1.8,mp:16,k:'dmg',all:1}]}},EVO={comb:'blaze',hydr:'tide',elec:'thun'};
const mpmax=m=>10+m.lv*3;
function nat(id){const tg=M[id][8],r=[{fire:'comb',water:'hydr',oxid:'oxid',acid:'acid',base:'base',none:'vit'}[tg]||'vit'],bs=BS[id];[{hard:'def',regen:'heal',fiery:'comb',volt:'elec'}[TR[id]],bs=='l'?'revive':bs=='g'?'speed':'def','vit','def','speed','phase'].forEach(s=>{if(s&&!r.includes(s)&&r.length<3)r.push(s)});return r}
function gsk(m){if(!m.sk)m.sk=nat(m.id);if(!m.pt)m.pt={};return m}
function sb(m,j){if(!m.sk)return 0;let s=0;m.sk.forEach(k=>{if(SKL[k]&&SKL[k].st==j)s+=.03*((m.pt||{})[k]||0)});return s}
function movesOf(m){gsk(m);const r=[];m.sk.forEach(s=>SKL[s].mv.forEach(v=>{if((m.pt[s]||0)>=v.at)r.push(v)}));return r}
function skUI(m){gsk(m);return `<div style='margin-top:8px'>${m.sk.map((s,i)=>{const p=m.pt[s]||0,S1=SKL[s],nx=S1.mv.find(v=>v.at>p);return `<div class='sl'><button class='skill-open' data-a='sd:${m.u}.${s}' aria-label='${S1.n}の習得内容と効果を見る'><b>${S1.n}</b><small>${p}/10 SP${nx?` ・ 次：${nx.n}(${nx.at}SP)`:' ・ 極意'}</small><div class='bar'><u style='width:${p*10}%'></u></div><span class='skill-tap'>タップで習得技・効果を見る ›</span></button><button class='skill-point' data-a='sp:${m.u}.${i}' aria-label='${S1.n}に1SP振り分ける'>+1</button><button class='skill-crystal' data-a='cr:${m.u}.${i}'>結晶</button></div>`}).join('')}<small>習得：${movesOf(m).map(v=>v.n).join('、')||'なし'}</small>${CSEL>=0&&(G.cry||[])[CSEL]?`<button data-a='cu:${m.u}' style='width:100%;margin-top:6px'>選んだ結晶を使う</button>`:''}</div>`}
function inh(c,a,b,k){gsk(a);gsk(b);const pt={};[a,b].forEach(p=>p.sk.forEach(s=>{pt[s]=(pt[s]||0)+Math.floor((p.pt[s]||0)/2)}));let ev=0;a.sk.forEach(s=>{if(b.sk.includes(s)&&EVO[s]&&(a.pt[s]||0)+(b.pt[s]||0)>=10){delete pt[s];pt[EVO[s]]=3;ev=1}});
let bs=null;if(k){gsk(k);bs=k.sk.slice().sort((x,y)=>(k.pt[y]||0)-(k.pt[x]||0))[0];pt[bs]=(pt[bs]||0)+Math.floor((k.pt[bs]||0)/4)}const ls=Object.keys(pt).sort((x,y)=>pt[y]-pt[x]).slice(0,3);if(bs&&!ls.includes(bs)){if(ls.length<3)ls.push(bs);else ls[2]=bs}nat(c.id).forEach(s=>{if(ls.length<3&&!ls.includes(s))ls.push(s)});c.sk=ls;c.pt={};ls.forEach(s=>{if(pt[s])c.pt[s]=Math.min(10,pt[s])});c.s=3+Math.floor((a.s||0)/2)+Math.floor((b.s||0)/2);c.evo=ev}
function MVH(b,u){const L=movesOf(u),mp=b.mp[u.u]??mpmax(u);return `<div style='grid-column:1/3'><small>MP ${mp}/${mpmax(u)}</small></div>`+(L.map((v,i)=>`<button data-a='mv:${i}'>${v.n}（MP${v.mp}）${v.hits?'・0.8倍×2':''}</button>`).join('')||`<div style='grid-column:1/3'><small>覚えた特技がありません。育成画面でSPを振ろう。</small></div>`)+`<button data-a='mv:back' style='grid-column:1/3'>戻る</button>`}
function mvc(x){const b=B3;if(!b)return;if(x=='menu'){if(b.ph=='cmd'){b.ph='mv';draw3()}return}if(x=='back'){b.ph='cmd';return draw3()}if(b.ph!='mv')return;const u=b.P[b.ci],mv=movesOf(u)[+x];if(!mv)return;if((b.mp[u.u]??mpmax(u))<mv.mp){b.msg='MPが足りない！';return draw3()}b.ph='cmd';if(mv.k=='rev'){const d=b.P.filter(y=>y.hp<=0);if(!d.length){b.msg='倒れている仲間がいない！';return draw3()}if(d.length==1)return push('mv',d[0],+x);b.pend='rv';b.pi=+x;b.msg='復活させる仲間をタップ！';return draw3()}const f=al(b.Ep),one=(mv.k=='dmg'&&!mv.all)||mv.k=='el'||mv.k=='heat'||mv.k=='cool';if(one&&f.length>1){b.pend='mv';b.pi=+x;b.msg='ターゲットをタップ！';return draw3()}push('mv',one?f[0]:null,+x)}
HD.mv=mvc;HD.sp=x=>{const[u,i]=x.split('.'),m=G.r.find(r=>r.u==+u);gsk(m);const s=m.sk[+i];if(!(m.s>0))msg='スキルポイントがありません。Lv5・10・15…95に到達すると3SP手に入ります。';else if((m.pt[s]||0)>=10)msg='このスキルは最大です。';else{m.s--;m.pt[s]=(m.pt[s]||0)+1;const nm=SKL[s].mv.find(v=>v.at==m.pt[s]);msg=nm?`${M[m.id][0]}は特技「${nm.n}」を覚えた！`:'';save()}draw()};
const xn=m=>25+m.lv*m.lv*8;
const RM={Cu:.35,Ag:.25,Au:.15,Pt:.08},RX={Cu:4,Ag:7,Au:12,Pt:25},FL={He:.3,Cu:.20,Ag:.30,Au:.40,Pt:.45};
const sr=s=>()=>{s=(s*16807)%2147483647;return s/2147483647},TH=[['plant','#2f8f5b'],['plant','#3aa86a'],['plant','#2d9a8a'],['rock','#8e9aaf'],['rock','#b08968'],['cry','#4cc9f0'],['cry','#b388eb'],['cry','#ff70a6']],TC={};let CT={o:[],pd:[],gr:[]};
const blk=(x,y,r)=>CT.o.some(o=>Math.hypot(x-o.x,y-o.y)<o.r+r)||(CT.w||[]).some(w=>(!w.door||!gateOpen())&&x>w.x-r&&x<w.x+w.w+r&&y>w.y-r&&y<w.y+w.h+r);
function terrain(rg){const T=terrain0(rg);if(!T.zn){const R=sr(rg*131+5);T.o=T.o.filter(o=>Math.abs(o.y-430)>o.r+30);T.zn=[];T.bg=[];(ZR[rg]||[]).forEach(t=>{for(let i=0;i<2;i++)T.zn.push({t,x:100+R()*520,y:480+R()*220,rx:60+R()*30,ry:42+R()*22})});T.w=[{x:0,y:420,w:310,h:16},{x:410,y:420,w:310,h:16},{x:310,y:420,w:100,h:16,door:1}]}return T}
function terrain0(rg){if(TC[rg])return TC[rg];return TC[rg]=regionalTerrain(rg)}
function genChests(){const R=sr((Date.now()>>>5)%2147483000+7),out=[];let t=0;while(out.length<5&&t++<80){const x=50+R()*620,y=60+R()*740;if(!blk(x,y,26)&&y>480)out.push({x,y,open:0})}for(let i=0;i<2;i++){const x=120+R()*480,y=80+R()*280;if(!blk(x,y,26))out.push({x,y,open:0,rich:1})}return out}
function chestReward(rich){const r=Math.random();let k;if(r<.45){const g=(rnd(30,90)+(G.rg||0)*20)*(rich?2:1);G.g+=g;return `宝箱から${g}Gを手に入れた！`}if(rich){k=r<.65?'e':r<.85?'a':r<.95?'b':'r'}else{k=r<.7?'h':r<.85?'l':r<.95?'e':'a'}G.it[k]=(G.it[k]||0)+1;return `宝箱から${{h:'回復薬',l:'誘引剤',e:'電極',a:'MP回復剤',b:'大MP回復剤',r:'蘇生薬'}[k]}を手に入れた！`}
function terHTML(){const T=CT,th=TH[G.rg||0];return zHTML()+T.pd.map(p=>`<div class='pond' style='left:${p.x-p.rx}px;top:${p.y-p.ry}px;width:${p.rx*2}px;height:${p.ry*2}px'></div>`).join('')+T.gr.map(g=>`<div class='grs' style='left:${g.x-g.rx}px;top:${g.y-g.ry}px;width:${g.rx*2}px;height:${g.ry*2}px;--c:${th[1]}'></div>`).join('')+T.o.map(o=>`<div class='ob ${th[0]}' style='left:${o.x-o.r}px;top:${o.y-o.r}px;width:${o.r*2}px;height:${o.r*2}px;--c:${th[1]}'></div>`).join('')+G.chs.map((c,i)=>`<div class='ch2${c.open?' op':''}${c.rich?' rich':''}' id='cx${i}' style='left:${c.x-14}px;top:${c.y-12}px'></div>`).join('')}
function mmHTML(){return `<div class='mm'><i class='d lb' style='transform:translate(34px,84px)'></i>${G.chs.map((c,i)=>`<i class='d cb' id='mc${i}' style='transform:translate(${c.x*.1-2}px,${c.y*.1-2}px);${c.open?'display:none':''}'></i>`).join('')}${E.map((e,i)=>`<i class='d en2' id='me${i}'></i>`).join('')}<i class='d pp' id='mmp'></i>${researchMapDots()}${reactionFacilityMiniMap()}</div>`}
let SCODE='',CDEL=0;
function sinfo(n){try{return JSON.parse(localStorage.getItem('am_s'+n))}catch(e){return null}}
function fixG(){G.g=G.g||0;G.it=G.it||{h:1,l:1,e:0};G.it.e=G.it.e||0;G.cl=G.cl||0;G.r.forEach(m=>{if(!m.iv){m.iv=rollIV();m.hue=rnd(-14,14);m.hp=Math.min(m.hp,mx(m))}});noUp()}
function dstr(t){const d=new Date(t);return `${d.getMonth()+1}/${d.getDate()} ${String(d.getHours()).padStart(2,'0')}:${String(d.getMinutes()).padStart(2,'0')}`}
function avPick(){const a=G.av;return `<div class='msg'><b>操作キャラクター</b> <small>（パーティの中から選べます）</small><div class='avs'>${party().map(m=>`<button class='av${(a?m.u==a:m==party()[0])?' on':''}' data-a='av:${m.u}'>${chr(m.id)}<small>${M[m.id][1]}</small></button>`).join('')}</div></div>`}
function saveUI(){const sl=[1,2,3].map(n=>{const s=sinfo(n);return `<div class='msg'><b>スロット${n}</b> <small>${s?`${dstr(s.t)} ・ ${REG[s.rg||0][0]} ・ 最高Lv${s.lv} ・ 仲間${s.n}体`:'空き'}</small><div class='cmd' style='margin-top:6px'><button data-a='sv:s${n}'>セーブ</button><button data-a='sv:l${n}' ${s?'':'disabled'}>ロード</button></div></div>`}).join('');
$('app').innerHTML=`<h1>セーブ・ロード</h1><p class='sub'>自動セーブは常に働いています。スロットに手動でも残せます。</p>${sl}<div class='msg'><b>セーブコード</b> <small>（ほかの端末への引き継ぎやバックアップ用）</small><textarea id='sc' rows='4' style='width:100%;margin-top:6px;border-radius:10px;border:1px solid var(--ln);background:var(--pan);color:var(--ink);font-size:11px'>${SCODE}</textarea><div class='cmd' style='margin-top:6px'><button data-a='sv:exp'>書き出す</button><button data-a='sv:imp'>読み込む</button><button data-a='sv:cp' style='grid-column:1/3'>コピー</button></div></div><div class='msg'>${msg||'データはこの端末のブラウザに保存されます。'}</div><div class='msg' style='border-left-color:var(--hot)'><button data-a='sv:del'>${CDEL?'本当に消す（もう一度押す）':'データを消してはじめから'}</button></div>`+navH()}
HD.av=x=>{G.av=+x;save();draw()};
HD.sv=x=>{const t=x[0],n=+x.slice(1);msg='';
if(x=='cp'){const a=$('sc');a.select();try{navigator.clipboard.writeText(a.value)}catch(e){try{document.execCommand('copy')}catch(e2){}}return}
if(x=='exp'){try{SCODE=btoa(unescape(encodeURIComponent(JSON.stringify({G,E}))));msg='コードを書き出しました。コピーして保管してください。'}catch(e){msg='書き出しに失敗しました。'}return draw()}
if(x=='imp'){try{const o=JSON.parse(decodeURIComponent(escape(atob($('sc').value.trim()))));if(!o.G||!o.G.r)throw 0;G=o.G;E=o.E||[];fixG();SCODE='';S='field';msg='セーブコードを読み込みました。';save();return draw()}catch(e){msg='コードが正しくありません。';return draw()}}
if(x=='del'){if(!CDEL){CDEL=1;msg='消すと元に戻せません。';return draw()}CDEL=0;try{localStorage.removeItem('am1');[1,2,3].forEach(i=>localStorage.removeItem('am_s'+i))}catch(e){}newG();S='field';msg='はじめからスタートしました。';return draw()}
if(t=='s'){try{localStorage.setItem('am_s'+n,JSON.stringify({t:Date.now(),G,E,rg:G.rg||0,lv:topLv(),n:G.r.length}));msg=`スロット${n}にセーブしました。`}catch(e){msg='セーブに失敗しました。コードで書き出してください。'}save();return draw()}
if(t=='l'){const s=sinfo(n);if(!s){msg='データがありません。';return draw()}G=s.G;E=s.E||[];fixG();S='field';msg=`スロット${n}をロードしました。`;save();return draw()}};
let CSEL=-1,CCF='';
function cryUI(){const c=G.cry||[];return `<div class='msg'><b>スキル結晶</b> <small>（${c.length}個）</small>${c.length?`<div class='avs' style='grid-template-columns:repeat(2,1fr)'>${c.map((x,i)=>`<button class='av${i==CSEL?' on':''}' data-a='cs:${i}'>${SKL[x.s].n}<small>${x.p}pt</small></button>`).join('')}</div><small>結晶を選び、仲間の詳細で「選んだ結晶を使う」を押します。</small>`:`<br><small>仲間の詳細にある「仲間の管理」から、仲間を手放して結晶にできます。</small>`}</div>`}
HD.cs=x=>{CSEL=CSEL==+x?-1:+x;CCF='';draw()};
HD.cr=x=>{const[u,i]=x.split('.'),m=G.r.find(r=>r.u==+u);gsk(m);if(m.lock){msg='ロック中の仲間は結晶にできません。';return draw()}const s=m.sk[+i],p=Math.floor((m.pt[s]||0)/2);
if(G.r.length<2||(m.p&&party().length<2)){msg='最後のパーティの仲間は手放せません。';return draw()}
if(CCF!=x){CCF=x;msg=`「${SKL[s].n}」(${p}pt)の結晶にして${M[m.id][0]}を手放します。もう一度「結晶」を押すと確定します。`;return draw()}
CCF='';G.r=G.r.filter(r=>r!=m);if(G.av==m.u)G.av=0;(G.cry=G.cry||[]).push({s,p});msg=`${M[m.id][0]}は「${SKL[s].n}」の結晶になった！`;CSEL=G.cry.length-1;save();draw()};
HD.cu=x=>{const m=G.r.find(r=>r.u==+x),c=(G.cry||[])[CSEL];if(!m||!c)return;gsk(m);
if(m.sk.includes(c.s)){m.pt[c.s]=Math.min(10,(m.pt[c.s]||0)+c.p)}else if(m.sk.length<3){m.sk.push(c.s);m.pt[c.s]=c.p}else{const lo=m.sk.slice().sort((a,b)=>(m.pt[a]||0)-(m.pt[b]||0))[0];if(CCF!='u'+x){CCF='u'+x;msg=`空きがないため「${SKL[lo].n}」(${m.pt[lo]||0}pt)と入れ替わります。もう一度押すと確定します。`;return draw()}m.sk[m.sk.indexOf(lo)]=c.s;delete m.pt[lo];m.pt[c.s]=c.p}
CCF='';G.cry.splice(CSEL,1);CSEL=-1;msg=`${M[m.id][0]}に「${SKL[c.s].n}」を渡した！`;save();draw()};
const WXN={sun:'晴れ',rain:'雨',wind:'強風'},ZR=[[],['ice'],['ice'],['magma'],['magma','ice'],['ice'],['magma'],['magma','ice']],REGG=[{t:'z',v:12},{t:'has',id:'C'},{t:'z',v:30},{t:'has',id:'Fe'},{t:'has',id:'H2O'},{t:'z',v:60},{t:'has',id:'NaCl'},{t:'z',v:90}];
const zof=id=>ZT[id]||M[id][10],zsum=()=>party().reduce((s,m)=>s+zof(m.id),0);
function gateOpen(){const g=REGG[G.rg||0];return g.t=='z'?zsum()>=g.v:party().some(m=>m.id==g.id)}
function ggl(f){const g=REGG[G.rg||0];return g.t=='z'?(f?`パーティの原子番号の合計が${g.v}以上で開く（現在${zsum()}）`:`原子番号の合計 ${zsum()} / ${g.v}`):(f?`パーティに「${M[g.id][0]}」がいると開く`:`必要：${M[g.id][0]}（${M[g.id][1]}）`)}
function zoneAt(x,y){const z=(CT.zn||[]).find(z=>((x-z.x)/z.rx)**2+((y-z.y)/z.ry)**2<1);return z?z.t:null}
function zHTML(){const T=CT;return T.zn.map(z=>`<div class='zn ${z.t}' style='left:${z.x-z.rx}px;top:${z.y-z.ry}px;width:${z.rx*2}px;height:${z.ry*2}px'>${z.t=='magma'?'マグマ地帯':'極寒の氷原'}</div>`).join('')+T.bg.map(p=>`<div class='bgp' style='left:${p.x-p.r}px;top:${p.y-p.r}px;width:${p.r*2}px;height:${p.r*2}px'></div>`).join('')+`<div class='gw' style='left:0;top:420px;width:310px'></div><div class='gw' style='left:410px;top:420px;width:310px'></div><div class='gd' id='gd' style='left:310px;top:420px'>周期表ゲート</div><div class='gl' style='left:200px;top:394px;width:320px'>${ggl()}</div>`}
function wxTick(){if(!G.wx||Date.now()>(G.wt||0)){const o=['sun','rain','wind'].filter(w=>w!=G.wx);G.wx=o[rnd(0,o.length-1)];G.wt=Date.now()+rnd(300,600)*1000;return 1}return 0}
function pickE(pool){const fn={sun:id=>M[id][7].includes('flam'),rain:id=>BS[id]=='l'||M[id][7].some(t=>t=='react'||t=='ionic'),wind:id=>BS[id]=='g'}[G.wx||'sun'],f=pool.filter(fn);return Math.random()<.5&&f.length?f[rnd(0,f.length-1)]:pool[rnd(0,pool.length-1)]}
function dropItem(){if(battleRandom()>.2)return '';const w={h:1,l:1,e:1};w[{sun:'h',rain:'e',wind:'l'}[G.wx||'sun']]=3;let r=battleRandom()*5,k0='h';for(const k in w){r-=w[k];if(r<=0){k0=k;break}}G.it[k0]=(G.it[k0]||0)+1;return `${{h:'回復薬',l:'誘引剤',e:'電極'}[k0]}を拾った！`}
function envInit(){const b=B3,z=zoneAt(G.px,G.py),o=['s','l','g'];b.env=z;b.P.forEach(m=>{b.mp[m.u]=m.mp??mpmax(m)});[...b.P,...b.Ep].forEach(m=>{m.sta=0;m.df=0;if(phaseImmune(m)){m.st=BS[m.id]||'s';return;}if(z=='ice')m.st='s';else if(z=='magma')m.st=o[Math.min(2,o.indexOf(m.st)+1)]});if(z)b.msg+=z=='magma'?' マグマ地帯の熱気！（炎の技が強化、水の技が弱体化。やけどに注意）':' 極寒の冷気！（全員が固体に、水の技が強化、炎の技が弱体化。凍結に注意）';b.msg+=` 天気：${WXN[G.wx||'sun']}`}
function react(px,py){const r=Math.random(),f=$('fm');let t;if(r<.4){party().filter(m=>m.hp>0).forEach(m=>{m.hp=Math.max(1,m.hp-Math.max(1,Math.ceil(mx(m)*.05)))});E.forEach(e=>{if(Math.hypot(e.x-px,e.y-py)<300)e.lu=Date.now()+5000});t='不安定な化合物が小爆発！ HPが少し減り、周囲の敵が集まってくる！';anim($('fv'),'shk',400);sfx(120,.3,'sawtooth')}else if(r<.75){party().filter(m=>m.hp>0).forEach(m=>m.hp=Math.min(mx(m),m.hp+Math.ceil(mx(m)*.06)));t='泡立つガスを浴びて、HPが少し回復した！';sfx(700,.2,'sine')}else{E.forEach(e=>{if(Math.hypot(e.x-px,e.y-py)<260){const a=Math.atan2(e.y-py,e.x-px);e.x=Math.max(24,Math.min(WW-24,e.x+Math.cos(a)*160));e.y=Math.max(24,Math.min(WH-100,e.y+Math.sin(a)*160));e.a=a;e.t=3}});t='ガスが噴き出して、周囲の敵が遠ざかった！';sfx(300,.2,'triangle')}f.textContent=t}
const rollIV=()=>[0,0,0,0].map(()=>+(.92+battleRandom()*.16).toFixed(2));
function ivs(m){const p=j=>{const v=Math.round(((m.iv||[1,1,1,1])[j]-1)*100);return (v>=0?'+':'')+v+'%'};return `HP${p(0)} 攻${p(1)} 防${p(2)} 速${p(3)}`}
const efac=t=>(.6+.8*(1-t.hp/mx(t)))*Math.max(.3,1-.08*(M[t.id][2]-1))*(B3.lure?1.4:1);
function bondSteps2(t,roll=battleRandom){const out=[{n:'',c:0}];let s=0;const f=efac(t),rm=RM[t.id]||1,mn=RM[t.id]?.02:.05;al(B3.P).forEach(x=>{const crit=roll()<.03,v=bondContribution(stt(x,4))*f*(crit?3:1);s+=v;out.push({n:M[x.id][0],c:Math.min(.9,Math.max(0,s*rm)),crit})});const l=out[out.length-1];l.c=Math.min(.9,Math.max(mn,s*rm+Math.min(5,G.misses?.[t.id]||0)*.04));return out}
function bondSteps(t){return bondSteps2(t)}
async function bondfx(st,ok,t){if(G.fastFx){flash(ok?'#81edbf':'#f87584');return sleep(480)}const d=document.createElement('div');d.className='sco';d.innerHTML=`<div class='sc-box'><div class='sc-n'>${M[t.id][0]}</div><svg viewBox='0 0 100 100'><circle cx='50' cy='50' r='42' class='sc-bg'/><circle cx='50' cy='50' r='42' class='sc-fg' id='scf' style='stroke-dasharray:0 264'/></svg><div class='sc-p' id='scp'>0%</div><div class='sc-t' id='sct'>ボンド開始</div></div>`;document.body.appendChild(d);
const set=async(c,ms)=>{const p=Math.round(c*100),p0=parseInt($('scp').textContent)||0,n=Math.max(1,Math.abs(p-p0));$('scf').style.strokeDasharray=`${264*c} 264`;for(let i=1;i<=n;i++){$('scp').textContent=Math.round(p0+(p-p0)*i/n)+'%';await sleep(Math.max(8,ms/n))}};
sfx(500,.1,'sine');await sleep(80);$('sct').textContent='ボンド開始';await sleep(400);
for(let i=1;i<st.length;i++){const s=st[i];$('sct').textContent=s.crit?`${s.n}の会心の一撃！`:`${s.n}がボンド！`;if(s.crit){d.classList.add('crit');sfx(1200,.15,'square');flash('#ffe14a')}else sfx(500+i*80,.1,'sine');await set(s.c,s.crit?900:500);await sleep(s.crit?500:300);d.classList.remove('crit')}
await sleep(300);$('sct').textContent='判定…';await sleep(600);$('sct').textContent=ok?'成功！':'失敗…';d.classList.add(ok?'ok':'ng');sfx(ok?880:180,.35,ok?'sine':'sawtooth');await sleep(1000);d.remove()}
const P=s=>Object.fromEntries(s.split('+').map(t=>{const m=t.match(/^(\d*)(.+)$/);return[m[2],+m[1]||1]})),RR=[['2H','H2'],['2O','O2'],['2N','N2'],['2Cl','Cl2'],['2H2+O2','2H2O'],['N2+3H2','2NH3','Fe'],['C+2H2','CH4'],['C+O2','CO2'],['2C+O2','2CO'],['CO+2H2','CH3OH'],['2CH3OH','DME+H2O'],['2CH4','C2H4+2H2'],['C2H4+H2O','C2H5OH'],['4Fe+3O2','2Fe2O3'],['2Na+Cl2','2NaCl'],['2K+Cl2','2KCl'],['2Na+2H2O','2NaOH+H2'],['HCl+NaOH','NaCl+H2O'],['H2+Cl2','2HCl'],['2Mg+O2','2MgO'],['Si+O2','SiO2'],['H2+S','H2S'],['S+O2','SO2'],['2Ca+O2','2CaO'],['2Cu+O2','2CuO'],['Cu+Cl2','CuCl2'],['2F','F2'],['2Li+F2','2LiF'],['4Al+3O2','2Al2O3'],['2Zn+O2','2ZnO'],['2P+3H2','2PH3'],['H2+F2','2HF'],['Zn+2HCl','ZnCl2+H2'],['CO2+H2O','H2CO3'],['2SO2+O2','2SO3'],['SO3+H2O','H2SO4'],['N2+O2','2NO'],['2NO+O2','2NO2'],['H2+O2','H2O2'],['3O2','2O3']].map(([i,o,c])=>({i:P(i),o:P(o),c}));
const sub=s=>s.replace(/[₀-₉]/g,c=>'₀₁₂₃₄₅₆₇₈₉'.indexOf(c)),atoms=id=>{const o={};sub(M[id][1]).replace(/([A-Z][a-z]?)(\d*)/g,(_,e,n)=>{o[e]=(o[e]||0)+(+n||1)});return o},sumA=s=>{const t={};for(const id in s){const a=atoms(id);for(const e in a)t[e]=(t[e]||0)+a[e]*s[id]}return t},bal=r=>{const L=sumA(r.i),Q=sumA(r.o);return Object.keys({...L,...Q}).every(e=>L[e]==Q[e])},BADR=RR.filter(r=>!bal(r));if(BADR.length)console.warn('unbalanced',BADR);
const sameMS=(a,b)=>{const k=Object.keys(a);return k.length==Object.keys(b).length&&k.every(x=>a[x]==b[x])},fstr=c=>Object.keys(c).map(id=>`${c[id]>1?c[id]:''}${M[id][1]}`).join(' + '),eq=r=>`${r.model?'組成模型　':''}${fstr(r.i)} ${r.model?'⇢':'→'} ${fstr(r.o)}${r.c?`（触媒 ${M[r.c][1]}）`:''}`;
function pick(u){if(F.cm){F.c=F.c==u?0:u;F.s=(F.s||[]).filter(x=>x!=u)}else{F.s=F.s||[];if(F.c==u)F.c=0;const i=F.s.indexOf(u);if(i>=0)F.s.splice(i,1);else F.s.push(u)}draw()}
HD.fc=()=>{F.cm=!F.cm;draw()};
function fuse(){const sel=(F.s||[]).map(u=>G.r.find(m=>m.u==u)).filter(Boolean),c=G.r.find(m=>m.u==F.c);if(sel.some(m=>m.lock))return;if(!sel.length){msg='素材を選んでください。';return draw()}const cnt={};sel.forEach(m=>cnt[m.id]=(cnt[m.id]||0)+1);
const hit=RR.map((r,i)=>({r,i})).filter(({r})=>sameMS(r.i,cnt));if(!hit.length){msg=`${fstr(cnt)} は反応しなかった…（下の「作れるもの」を確認）`;return draw()}
const f=hit.find(({r})=>r.c&&c&&c.id==r.c)||hit.find(({r})=>!r.c);if(!f){msg=`この反応には触媒 ${M[hit[0].r.c][1]} が必要です。`;return draw()}
const check=reactionCheck(f.r,c);if(!check.ok){msg='配合条件が足りません：'+check.missing.join(' ／ ');return draw()}const{r,i}=f,lv=Math.max(1,Math.floor(sel.reduce((s,m)=>s+m.lv,0)/sel.length)),p=sel.some(m=>m.p)?1:0,top=sel.slice().sort((a,b)=>b.lv-a.lv);const consumed=new Set(sel);G.r=G.r.filter(m=>!consumed.has(m));const outs=[];let first=1;for(const id in r.o)for(let k=0;k<r.o[id];k++){outs.push(add(id,lv,first?p:0));first=0}
inh(outs[0],top[0],top[1]||top[0]);let g=0;const TG={Cu:1,Ag:2,Au:3,Pt:4};sel.forEach(m=>{g=Math.max(g,TG[m.id]||0,m.gl||0)});if(g)outs.forEach(o=>{o.gl=g;G.variants??={};G.variants[o.id]=1});const by=fstr(cnt)+(c&&r.c?`（触媒${M[c.id][1]}）`:'');outs.forEach(o=>o.by=by);LASTF={m:sel.map(m=>`${M[m.id][0]} Lv${m.lv}`).join('、'),c:c&&r.c?M[c.id][0]:'',e:eq(r),o:outs.map(m=>`${M[m.id][0]} Lv${m.lv}`).join('、')+(g?'（希少金属の輝き付き）':'')};G.rd=G.rd||{};G.rd[i]=1;if(r.conditionKey){G.labLog=G.labLog||{};const prev=G.labLog[r.conditionKey];G.labLog[r.conditionKey]={count:(prev?.count||0)+1,region:G.rg||0,facility:check.facility.id};}outs.forEach(m=>G.seen[m.id]=1);F={a:0,b:0,c:0};msg=`${eq(r)} 成立！ ${outs.map(m=>M[m.id][0]).join('・')}が生まれた！`+(outs[0].evo?' 【スキル進化！】':'')+(g?' 【希少金属の輝きが宿った！】':'')+` 引き継ぎ：${outs[0].sk.map(s=>SKL[s].n+(outs[0].pt[s]||'')).join('・')}`;save();draw()}
const glc=m=>m.gl?` glt g${m.gl}`:'';let LASTF=null;
function lastHTML(){if(!LASTF)return '';const l=LASTF;return `<div class='msg' style='border-left-color:var(--ok)'><b>前回の配合</b><div><small>素材：${l.m}${l.c?` ／触媒：${l.c}`:''}</small></div><div><small>配合：${l.e}</small></div><div><small>結果：${l.o}</small></div></div>`}
const BOSS=[['K','Na'],['CH4','C2H5OH'],['Cl2','F2'],['Al','Fe2O3'],['NO2','O3'],['H2O2','H2CO3'],['ZnCl2','H2SO4'],['PH3','Al2O3']],BOSSP={m:[360,620],b:[360,170]};
function bossHTML(){return ['m','b'].filter(k=>!(G.bk||{})[(G.rg||0)+':'+k]).map(k=>{const id=BOSS[G.rg||0][k=='m'?0:1],[x,y]=BOSSP[k];return `<div class='bs ${k}' id='bs${k}' style='left:${x-46}px;top:${y-46}px'>${studio.sprite(id,'n',true)}<small>${k=='b'?'ボス':'中ボス'}・${M[id][0]}</small></div>`}).join('')}
function healMoves(m){if(m.hp<=0)return [];return movesOf(m).map((v,i)=>({v,i})).filter(o=>o.v.k=='heal')}
function castHeal(m,v){if(m.hp<=0||v.k!=='heal'||(m.mp??mpmax(m))<v.mp||healGain(v)<=0)return false;m.mp=(m.mp??mpmax(m))-v.mp;party().filter(x=>x.hp>0).forEach(x=>{x.hp=Math.min(mx(x),x.hp+Math.round(mx(x)*v.p))});return true;}
function healGain(v){return party().filter(x=>x.hp>0).reduce((s,x)=>s+Math.min(mx(x)-x.hp,Math.round(mx(x)*v.p)),0)}
function pstHTML(){return party().map(m=>{const mp=m.mp??mpmax(m);return `<div class='ps'><b>${M[m.id][0]}</b> <small>Lv${m.lv} HP ${m.hp}/${mx(m)} ・ MP ${mp}/${mpmax(m)}</small><div class='bar'><u style='width:${100*m.hp/mx(m)}%'></u></div></div>`}).join('')}
HD.fh=x=>{if(x=='auto'){let n=0,sp=0;for(let g=0;g<60;g++){let best=null;G.r.forEach(m=>{healMoves(m).forEach(o=>{if((m.mp??mpmax(m))>=o.v.mp){const gain=healGain(o.v);if(gain>0){const sc=gain/o.v.mp;if(!best||sc>best.sc)best={m,v:o.v,sc}}}})});if(!best)break;castHeal(best.m,best.v);n++;sp+=best.v.mp}msg=n?`回復スキルを${n}回使い、MPを${sp}消費した。`:(G.r.some(m=>healMoves(m).length)?'HPは満タン、またはMPが足りません。':'回復スキルを覚えた仲間がいません。育成画面で「回復の心得」「生命の心得」にSPを振ろう。');save();return draw()}
const[u,i]=x.split('.'),m=G.r.find(r=>r.u==+u),v=m&&movesOf(m)[+i];if(!v||v.k!=='heal'||m.hp<=0)return;if((m.mp??mpmax(m))<v.mp){msg='MPが足りません。';return draw()}if(healGain(v)<=0){msg='全員のHPは満タンです。';return draw()}castHeal(m,v);msg=`${M[m.id][0]}の${v.n}！ HPが回復した。`;save();draw()};
function ITH(b){const it=[['hl','回復薬',G.it.h],['hhl','大回復薬',G.it.hh||0],['mpa','MP回復剤',G.it.a||0],['mpb','大MP回復剤',G.it.b||0],['riv','蘇生薬',G.it.r||0],['lu','誘引剤',G.it.l],['el','電極',G.it.e||0]];return it.map(([k,n,c])=>`<button data-a='it:${k}' ${c>0?'':'disabled'}>${n}×${c}</button>`).join('')+`<button data-a='it:back' style='grid-column:1/3'>戻る</button>`}
function SWH(b){const l=G.r.filter(m=>!b.P.includes(m)&&m.hp>0).sort((p,q)=>(q.p?1:0)-(p.p?1:0));return (l.map(m=>`<button data-a='sw:${m.u}'>${M[m.id][0]} Lv${m.lv}<small> HP${m.hp}/${mx(m)}</small></button>`).join('')||`<div style='grid-column:1/3'><small>入れ替えられる仲間がいません。</small></div>`)+`<button data-a='sw:back' style='grid-column:1/3'>戻る</button>`}
HD.it=x=>{const b=B3;if(!b)return;if(x=='menu'){if(b.ph=='cmd'){b.ph='it';draw3()}return}if(x=='back'){b.ph='cmd';return draw3()}if(b.ph!='it')return;b.ph='cmd';if(x=='mpa'||x=='mpb')return push(x);if(x=='riv'){const d=b.P.filter(y=>y.hp<=0);if(!d.length){b.msg='倒れている仲間がいない！';return draw3()}if(d.length==1)return push('riv',d[0]);b.pend='rv';b.pi=-2;b.msg='復活させる仲間をタップ！';return draw3()}cm(x)};
HD.sw=x=>{const b=B3;if(!b)return;if(x=='menu'){if(b.ph=='cmd'){b.ph='swp';draw3()}return}if(x=='back'){b.ph='cmd';return draw3()}if(b.ph!='swp')return;b.ph='cmd';push('sw',null,+x)};
HD.tgp=x=>{const b=B3;if(!b||b.pend!='rv'||b.P[+x].hp>0)return;push(b.pi==-2?'riv':'mv',b.P[+x],b.pi)};
function buy(k,c){if(G.g<c)msg='ゴールドが足りません。';else{G.g-=c;G.it[k]=(G.it[k]||0)+1;msg='購入した！';save()}draw()}
function healUI(){const hs=G.r.flatMap(m=>healMoves(m).map(o=>({m,o}))),dead=party().filter(m=>m.hp<=0),rs=G.r.filter(m=>m.hp>0).flatMap(m=>movesOf(m).map((v,i)=>({m,v,i})).filter(o=>o.v.k=='rev'));return `<div class='msg'><div id='pst'>${pstHTML()}</div><button data-a='fh:auto' style='width:100%;margin-top:6px'>回復スキルで自動全回復</button>${hs.length?`<div class='avs' style='grid-template-columns:repeat(2,1fr)'>${hs.map(({m,o})=>`<button class='av' data-a='fh:${m.u}.${o.i}'>${M[m.id][0]}の${o.v.n}<small>MP${o.v.mp} ・ 全体${Math.round(o.v.p*100)}%</small></button>`).join('')}</div>`:''}${dead.map(d=>`<div style='margin-top:6px'><small>${M[d.id][0]}が倒れています：</small><div class='avs' style='grid-template-columns:repeat(2,1fr)'>${rs.map(({m,v,i})=>`<button class='av' data-a='fh:r.${m.u}.${i}.${d.u}'>${M[m.id][0]}の${v.n}<small>MP${v.mp} ・ 成功${Math.round(v.ok*100)}%</small></button>`).join('')}${G.it.r>0?`<button class='av' data-a='fh:ri.${d.u}'>蘇生薬<small>×${G.it.r}</small></button>`:''}</div></div>`).join('')}<div class='cmd' style='margin-top:6px'><button data-a='fh:mpa'>MP回復剤×${G.it.a||0}</button><button data-a='fh:mpb'>大MP回復剤×${G.it.b||0}</button></div></div>`}
const fh0=HD.fh;HD.fh=x=>{if(x.startsWith('r.')){const[,u,i,d]=x.split('.'),m=G.r.find(r=>r.u==+u),v=m&&movesOf(m)[+i],t=G.r.find(r=>r.u==+d);if(!v||v.k!=='rev'||!t||t.hp>0||m.hp<=0)return;if((m.mp??mpmax(m))<v.mp){msg='MPが足りません。';return draw()}m.mp=(m.mp??mpmax(m))-v.mp;if(Math.random()<v.ok){t.hp=Math.max(1,Math.round(mx(t)*v.p));msg=`${M[m.id][0]}の${v.n}！ ${M[t.id][0]}が復活した！`}else msg=`${M[m.id][0]}の${v.n}…復活に失敗した。`;save();return draw()}
if(x.startsWith('ri.')){const t=G.r.find(r=>r.u==+x.slice(3));if(!t||t.hp>0||!(G.it.r>0))return;G.it.r--;t.hp=Math.max(1,Math.round(mx(t)*.5));msg=`蘇生薬で${M[t.id][0]}が復活した！`;save();return draw()}
if(x=='mpa'||x=='mpb'){const k=x=='mpa'?'a':'b';if(!(G.it[k]>0)){msg='持っていません。';return draw()}const c=party().filter(m=>(m.mp??mpmax(m))<mpmax(m)).sort((p,q)=>(p.mp??mpmax(p))/mpmax(p)-(q.mp??mpmax(q))/mpmax(q))[0];if(!c){msg='全員のMPは満タンです。';return draw()}G.it[k]--;c.mp=k=='b'?mpmax(c):Math.min(mpmax(c),(c.mp??mpmax(c))+20);msg=`${M[c.id][0]}のMPが回復した。`;save();return draw()}
return fh0(x)};
async function zip(s){const st=new Blob([s]).stream().pipeThrough(new CompressionStream('deflate-raw'));return new Uint8Array(await new Response(st).arrayBuffer())}
async function unzip(u){const st=new Blob([u]).stream().pipeThrough(new DecompressionStream('deflate-raw'));return await new Response(st).text()}
const b64=u=>{let s='';for(let i=0;i<u.length;i++)s+=String.fromCharCode(u[i]);return btoa(s).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'')},ub64=s=>{s=s.replace(/-/g,'+').replace(/_/g,'/');while(s.length%4)s+='=';return Uint8Array.from(atob(s),c=>c.charCodeAt(0))};
function slimG(){const g=JSON.parse(JSON.stringify(G));delete g._gk;delete g.chs;g.ivq=1;g.r.forEach(m=>{for(const k of['_sc','_fl','sta','st','df'])delete m[k];if(m.iv)m.iv=m.iv.map(v=>Math.round((v-.92)*100))});return g}
async function codeOut(){let t;try{t='AM2.'+b64(await zip(JSON.stringify(slimG())))}catch(e){t=btoa(unescape(encodeURIComponent(JSON.stringify({G:slimG(),E:[]}))))}SCODE=t;msg='コードを書き出しました。コピーして保管してください。';draw()}
async function codeIn(){const s=($('sc').value||'').trim();try{let g;if(s.startsWith('AM2.'))g=JSON.parse(await unzip(ub64(s.slice(4))));else{const o=JSON.parse(decodeURIComponent(escape(atob(s))));g=o.G}if(!g||!g.r)throw 0;if(g.ivq){g.r.forEach(m=>{if(m.iv)m.iv=m.iv.map(v=>+(.92+v/100).toFixed(2))});delete g.ivq}G=g;E=[];fixG();SCODE='';S='field';msg='セーブコードを読み込みました。';save();draw()}catch(e){msg='コードが正しくありません。';draw()}}
const sv0=HD.sv;HD.sv=x=>{if(x=='exp')return codeOut();if(x=='imp')return codeIn();return sv0(x)};
function noUp(){let r=0;G.r.forEach(m=>{if(m.up){for(let k=1;k<=m.up;k++)r+=40*k;m.up=0;m.hp=Math.min(m.hp,mx(m))}});if(r){G.g+=r;msg=`強化機能を廃止したため、強化に使っていた${r}Gを返しました。`}}
let FSEL='';
function healUI2(){const h=healUI(),ch=FSEL?`<div style='margin-top:6px'><small>${FSEL=='a'?'MP回復剤':'大MP回復剤'}を使う仲間を選んでください</small><div class='avs' style='grid-template-columns:repeat(2,1fr)'>${party().map(m=>`<button class='av' data-a='fh:u${FSEL}.${m.u}'>${M[m.id][0]}<small>MP ${m.mp??mpmax(m)}/${mpmax(m)}</small></button>`).join('')}<button class='av' data-a='fh:cx'>やめる</button></div></div>`:'';return h.slice(0,-6)+ch+'</div>'}
const fh1=HD.fh;HD.fh=x=>{if(x=='mpa'||x=='mpb'){if(!(G.it[x=='mpa'?'a':'b']>0)){msg='持っていません。';return draw()}FSEL=x=='mpa'?'a':'b';return draw()}if(x=='cx'){FSEL='';return draw()}
if(/^u[ab]\./.test(x)){const k=x[1],m=G.r.find(r=>r.u==+x.slice(3));if(!m||!(G.it[k]>0)){FSEL='';return draw()}if((m.mp??mpmax(m))>=mpmax(m)){msg='そのMPは満タンです。';return draw()}G.it[k]--;m.mp=Math.min(mpmax(m),(m.mp??mpmax(m))+(k=='b'?50:20));FSEL='';msg=`${M[m.id][0]}のMPが回復した。`;save();return draw()}return fh1(x)};
HD.tgp=x=>{const b=B3;if(!b)return;const m=b.P[+x];if(b.pend=='rv'&&m.hp<=0)push(b.pi==-2?'riv':'mv',m,b.pi);else if(b.pend=='al'&&m.hp>0)push(b.pi,m)};
const it1=HD.it;HD.it=x=>{const b=B3;if(b&&b.ph=='it'&&(x=='mpa'||x=='mpb')){if(!(G.it[x=='mpa'?'a':'b']>0)){b.ph='cmd';b.msg='持っていない！';return draw3()}b.ph='cmd';const l=al(b.P);if(l.length==1)return push(x,l[0]);b.pend='al';b.pi=x;b.msg='MPを回復する仲間をタップ！';return draw3()}return it1(x)};
function nv(s){if(s!=='fuse')FUSEQ9='';if(s!=='save')CDEL=0;window.scrollTo(0,0);if(s!='fuse')LASTF=null;S=s;msg='';F={a:0,b:0,c:0};draw()}
const item=(m,c,f)=>`<button class="it ${c||''}" onclick="${f}(${m.u})"><span class="${glc(m)}" style="width:44px;flex:none">${chr(m.id)}</span><span class="t">${M[m.id][0]} Lv${m.lv}<br><small>HP ${m.hp}/${mx(m)}${m.p?' ・パーティ':''} ・${TN[TR[m.id]].split('（')[0]}</small></span></button>`;
function draw(){if(location.hash=='#sheet')return sheet();if(S=='b3'&&B3)return draw3();if(S=='field')return fieldUI();if(S=='save')return saveUI();let h='';
if(S=='fuse'){h=`<h1>配合所</h1>${reactionBenchContext()}<p class="sub">下の仲間をタップして素材を選択。「触媒を選ぶ」をONにして触媒を選びます。</p>${recipeHint()}<div class="cmd fusion-actions"><button onclick="F={a:0,b:0,c:0};draw()">選び直す</button><button data-a="fc:">触媒を選ぶ：${F.cm?'ON':'OFF'}</button><button onclick="fuse()" style="grid-column:1/3;background:var(--ink);color:var(--pan)">配合する</button></div>${msg?`<div class="msg" role="status">${msg}</div>`:''}<div class="list">${''}</div>`}
if(S=='map'){h=`<h1>地域マップ</h1><p class="sub">パーティ最高Lv${topLv()}。レベルが上がると新しい地域へ行けます。</p><div class="list">${REG.map((r,i)=>`<button class="it ${i==(G.rg||0)?'sel':''}" ${topLv()<r[2]?'disabled':''} onclick="trv(${i})"><span class="t">${r[0]}（必要Lv${r[2]}）<br><span class='map-survey'>調査 ${regionalProgress(i).count}/3 ${regionalProgress(i).claimed?'✓ 報告済み':''}${({3:' ／ 地熱式高圧装置',4:' ／ 放電設備',6:' ／ 研究プラント',7:' ／ 放電設備'})[i]||''}</span><br><small>${r[1].filter((v,j,a)=>a.indexOf(v)==j).map(id=>M[id][1]).join(' ')}</small></span></button>`).join('')}</div>`}
if(S=='shop'){h=`<h1>ショップ</h1><p class="sub">所持金 ${G.g}G</p><div class="list"><button class="it" onclick="buy('h',20)"><span class="t">回復薬 20G<br><small>HPを50回復（戦闘中・戦闘外で使用可）（所持${G.it.h}）</small></span></button><button class="it" onclick="buy('hh',50)"><span class="t">大回復薬 50G<br><small>HPを150回復（戦闘中・戦闘外で使用可／所持${G.it.hh||0}）</small></span></button><button class="it" onclick="buy('l',30)"><span class="t">誘引剤 30G<br><small>ボンドの計算値を1.4倍（上限90％・重複なし）（所持${G.it.l}）</small></span></button><button class="it" onclick="buy('e',50)"><span class="t">電極 50G<br><small>液体の化合物を電気分解して2つに分ける（所持${G.it.e||0}）</small></span></button><button class="it" onclick="buy('a',40)"><span class="t">MP回復剤 40G<br><small>MPを20回復（所持${G.it.a||0}）</small></span></button><button class="it" onclick="buy('b',120)"><span class="t">大MP回復剤 120G<br><small>MPを50回復（所持${G.it.b||0}）</small></span></button><button class="it" onclick="buy('r',500)"><span class="t">蘇生薬 500G<br><small>倒れた仲間をHP半分で復活（所持${G.it.r||0}）</small></span></button></div><div class="msg">${msg||'戦闘に勝つとゴールドが手に入ります。'}</div>`}
h+=navH();
$('app').innerHTML=h}
addEventListener('keydown',e=>{if(S!=='field'||['INPUT','TEXTAREA','SELECT'].includes(e.target?.tagName))return;const k={ArrowUp:[0,-1],ArrowDown:[0,1],ArrowLeft:[-1,0],ArrowRight:[1,0]}[e.key];if(k){e.preventDefault();mv(...k)}});
// ATOM LAB presentation layer. Existing game identifiers and save keys are retained.

const atomColors={H:'#d7edf3',He:'#ebd9a2',C:'#7e96a7',N:'#9dafe5',O:'#eea097',Na:'#e7bf7c',Cl:'#a7d299',Fe:'#b2c5cf',Cu:'#d8a081',Au:'#e3c579',Ag:'#dce5e9',Pt:'#cad8df',S:'#e4d58a',P:'#dba694',F:'#bedb99',K:'#c4ade0',Li:'#e6b7c2',Al:'#cbd9df',Si:'#a7bfce',Zn:'#b0c3cf',Ca:'#dce4c6',Mg:'#d4e0dd',Ne:'#d6b9de'};
const metalIDs=['Fe','Cu','Ag','Au','Pt','Al','Zn','Mg','Ca','Na','K','Li'];
const crystalIDs=['NaCl','KCl','LiF','ZnCl2','CuCl2','SiO2','Al2O3','ZnO','MgO','CaO','Fe2O3','CuO','Si'];
const liquidIDs=['H2O','H2O2','H2CO3','H2SO4','CH3OH','C2H5OH'];
function atomParts(id){return [...(id==='DME'?'C2H6O':id).matchAll(/([A-Z][a-z]?)(\d*)/g)].flatMap(m=>Array(Number(m[2]||1)).fill(m[1]));}
const icons=['M3 12l9-9 9 9-9 9z M12 3v18M3 12h18','M3 5l6-2 6 2 6-2v16l-6 2-6-2-6 2zM9 3v16M15 5v16','M8 3h8M10 3v7L4 20h16l-6-10V3M7 15h10','M8 10a3 3 0 1 0 0-6 3 3 0 0 0 0 6M16 12a3 3 0 1 0 0-6 3 3 0 0 0 0 6M2 21v-3a6 6 0 0 1 12 0v3M14 15q7-2 8 6','M4 20h16M7 17v-5M12 17V8M17 17V3','M3 7h18l-2 13H5zM8 7V5a4 4 0 0 1 8 0v2','M3 4h7l2 2 2-2h7v16h-7l-2 1-2-1H3zM12 6v15','M4 3h13l3 3v15H4zM8 3v7h8V3M8 21v-7h8v7'];
function navDecorate(){document.querySelectorAll('.nav button').forEach((b,i)=>{if(b.querySelector('svg'))return;b.insertAdjacentHTML('afterbegin',`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="${icons[i%8]}"/></svg>`);if(b.classList.contains('on'))b.setAttribute('aria-current','page');});}
let recipeHint=function(){const sel=(F.s||[]).map(u=>G.r.find(m=>m.u===u)).filter(Boolean),cnt={};sel.forEach(m=>cnt[m.id]=(cnt[m.id]||0)+1);const r=RR.find(r=>sel.length&&sameMS(r.i,cnt)),c=G.r.find(m=>m.u===F.c);return `<div class="reaction"><div class="reaction-label">REACTION BENCH ／ 配合プレビュー</div>${sel.length?sel.map(m=>`<div class="reagent">${chr(m.id)}<b>${M[m.id][1]}</b></div>`).join('<span>＋</span>'):'<small>仲間を選んで、反応を組み立てよう。</small>'}${r?`<span>→</span><b>${eq(r)}</b><strong class="fusion-verdict">${reactionCheck(r,c).ok?'✓ 配合できます':'◇ 素材一致・触媒と反応条件を確認してください'}</strong>${reactionRequirements(r)}`:''}${c?`<small>触媒：${M[c.id][1]}（素材とは別枠）</small>`:''}</div>`+reactionRecipeSuggestions(sel)};
function decorate(){navDecorate();}
for(const name of ['draw','fieldUI','saveUI','draw3']){const fn=window[name];window[name]=function(...args){const out=fn.apply(this,args);decorate();return out;};}
function storageAlert(message){let el=$('storageAlert');if(!el){el=document.createElement('div');el.id='storageAlert';el.className='lab-alert';el.setAttribute('role','alert');document.querySelector('.brandbar').after(el);}el.textContent=message;}
let saveFailed=false,save,load;
// Correct educational wording while retaining the game's numerical balance.
M.HF[9]='水溶液は弱酸ですが、ガラスを侵し、非常に危険です。';M.HCl[9]='水に溶けると塩酸になり、胃液にも含まれます。';M.PH3[9]='純粋なものは無臭の有毒な気体。不純物でにおうことがあります。';
const codeHandler=HD.sv;HD.sv=function(x){if(x==='cp'){const a=$('sc');if(!a.value){msg='先に「書き出す」を押してください。';return draw();}a.select();if(navigator.clipboard&&window.isSecureContext){navigator.clipboard.writeText(a.value).then(()=>{msg='コピーしました。';draw();}).catch(()=>{msg='コピーできませんでした。コードを選択して手動でコピーしてください。';draw();});}else{let ok=false;try{ok=document.execCommand('copy')}catch(e){}msg=ok?'コピーしました。':'コードを選択して手動でコピーしてください。';draw();}return;}return codeHandler(x);};


function alkaliBackdrop(){if((G.rg||0)!==0)return '';return `<svg class="field-art" viewBox="0 0 720 960" aria-hidden="true"><defs><pattern id="grassMarks" width="62" height="58" patternUnits="userSpaceOnUse"><path d="M12 40l-3-7m4 7 3-5" stroke="#527c68" stroke-width="1.3" opacity=".3"/></pattern></defs><rect width="720" height="960" fill="#153932"/><rect width="720" height="960" fill="url(#grassMarks)"/><path d="M360 860Q320 800 300 760L145 710M300 760Q400 680 575 590M300 760L360 620 360 435 360 350Q230 340 155 265M360 350L360 170" fill="none" stroke="#486957" stroke-width="54" stroke-linecap="round" stroke-linejoin="round"/><path d="M360 860Q320 800 300 760L145 710M300 760Q400 680 575 590M300 760L360 620 360 435 360 350Q230 340 155 265M360 350L360 170" fill="none" stroke="#b3bb9070" stroke-width="34" stroke-linecap="round" stroke-linejoin="round"/><path d="M455 0Q405 100 475 235T510 430Q530 510 720 490" fill="none" stroke="#4a879466" stroke-width="40"/><path d="M455 0Q405 100 475 235T510 430Q530 510 720 490" fill="none" stroke="#96c8cb55" stroke-width="2" stroke-dasharray="10 15"/><path d="M550 485l24 32M562 476l24 32M572 490l-20 17" stroke="#c0b998" stroke-width="7"/><g fill="#d9e6d5" stroke="#729491" stroke-width="1.5"><path d="M100 690l9-32 14 28-10 20z"/><path d="M119 677l13-48 18 43-15 28z"/><path d="M151 693l9-33 14 25-8 23z"/></g><g fill="#172f37" stroke="#84b8a7" stroke-width="2"><rect x="547" y="546" width="55" height="42" rx="8"/><path d="M553 565h13l8-10 9 20 8-10h8" fill="none"/><rect x="105" y="206" width="96" height="56" rx="9"/><path d="M96 208l57-32 57 32z" fill="#426461"/></g><text x="42" y="900" fill="#b4d2b6" opacity=".6" font-size="13" letter-spacing="3">ALKALI MEADOW</text></svg>`;}
// Each region keeps its own immutable task IDs and persistent first-clear flag.
const RESEARCH_REGIONS=[
 {key:'alkaliV1',title:'結晶と電気の調査',en:'ALKALI MEADOW',theme:'meadow',colors:['#153932','#486957','#b3bb90'],points:[
 {id:'mineral',n:'白い結晶の鉱床',x:145,y:710,icon:'◇',species:'NaCl',hint:'南西の白い鉱床を観察する',text:'食塩の結晶は立方体の形が特徴です。ナトリウムという元素と、食塩という化合物は異なる物質です。'},
 {id:'circuit',n:'導電性の観測装置',x:575,y:590,icon:'ϟ',species:'Cu',hint:'東の装置で電気を通す素材を調べる',text:'金属は電気を通す性質を持ちます。観測用の部品で装置の回路をつなぎました。',question:'電気を通す部品はどれ？',answers:['銅線','乾いた木片','ガラス棒'],correct:0,helpers:metalIDs},
 {id:'archive',n:'北の観測資料庫',x:155,y:265,icon:'▤',species:'NaCl',hint:'ゲートの北西にある資料庫を読む',text:'ナトリウムは金属、塩化ナトリウムはナトリウムと塩素からなる化合物です。配合所では「2Na＋Cl₂ → 2NaCl」を発見できます。'}]},
 {key:'forestV1',title:'炭素と生命の調査',en:'CARBON FOREST',theme:'forest',colors:['#102f2c','#355749','#a1af77'],points:[
 {id:'carbon',n:'炭素の巨木',x:145,y:715,icon:'♧',species:'C',hint:'南西の巨木で炭素の記録を読む',text:'木に含まれるセルロースなどの有機物には炭素が含まれます。同じ炭素から、黒鉛やダイヤモンドもできます。木そのものが純粋な炭素という意味ではありません。'},
 {id:'model',n:'分子模型の樹液小屋',x:565,y:565,icon:'⬡',species:'CH4',hint:'東の小屋でメタンの模型を組み立てる',question:'メタンCH₄の模型に必要な水素原子はいくつ？',answers:['2個','4個','6個'],correct:1,helpers:['CH4'],text:'メタンは炭素原子1個と水素原子4個からなる分子です。模型が完成し、小屋に明かりがともりました。'},
 {id:'roots',n:'根道の研究記録',x:165,y:245,icon:'▤',species:'CO2',hint:'ゲートの北西、根道の奥で記録を読む',text:'植物は光合成で二酸化炭素と水を材料に有機物をつくります。光のエネルギーを利用し、酸素も放出します。森林の物質のつながりを記録しました。'}]},
 {key:'coastV1',title:'潮だまりと結晶の調査',en:'HALOGEN COAST',theme:'coast',colors:['#12343e','#527479','#c7c8a6'],points:[
 {id:'salt',n:'塩の結晶洞窟',x:150,y:730,icon:'◇',species:'NaCl',hint:'南西の岩陰で塩の結晶を観察する',text:'海水から水が蒸発すると、溶けていた塩類が残ります。食塩の結晶にはナトリウムイオンと塩化物イオンが規則正しく並んでいます。'},
 {id:'tide',n:'潮だまりの観測台',x:565,y:590,icon:'≈',species:'H2O',hint:'東の観測台で蒸発の行方を考える',question:'水が蒸発したとき、水はどうなる？',answers:['水素と酸素に分かれる','塩に変わる','水の分子のまま気体になる'],correct:2,text:'蒸発は液体から気体への状態変化です。水分子が別の物質に変わる反応ではありません。観測台の蒸発模型が動き始めました。'},
 {id:'ions',n:'海水研究の灯台',x:565,y:250,icon:'▤',species:'Cl',hint:'ゲートの北東、灯台の記録を読む',text:'海水にはさまざまなイオンが溶けています。食塩中の塩化物イオンと、塩素の気体Cl₂は性質が違います。身近な塩でも、物質の形を区別することが大切です。'}]},
 {key:'mineV1',title:'鉱石と導電性の調査',en:'METAL MINE',theme:'mine',colors:['#282c34','#4f4d4d','#b29e77'],points:[
 {id:'ore',n:'赤い鉱石の露頭',x:155,y:700,icon:'◇',species:'Fe2O3',hint:'南西の露頭で酸化鉄を観察する',text:'酸化鉄は鉄と酸素からできた物質です。元素の鉄と、その酸化物では性質が異なります。鉱石の色だけで物質を確定できるわけではありません。'},
 {id:'switch',n:'運搬レールの制御盤',x:550,y:600,icon:'ϟ',species:'Cu',hint:'東の制御盤の導線を選んで電源を入れる',question:'レールの信号回路に使う、電気を通しやすい素材は？',answers:['銅','乾いた木','ガラス'],correct:0,helpers:metalIDs,text:'銅は導電性が高く、電線にも使われます。観測用回路を接続すると坑道の灯りとレールの信号がつきました。'},
 {id:'rust',n:'北坑道の保存庫',x:150,y:240,icon:'▤',species:'Fe',hint:'ゲートの北西、坑道の保存庫を調べる',text:'鉄のさびは、酸素や水が関わってできるさまざまな物質を含みます。乾燥や塗装などは、鉄をさびから守る工夫です。'}]},
 {key:'valleyV1',title:'気体と風の調査',en:'GAS VALLEY',theme:'valley',colors:['#243445','#4a6275','#b1c9cd'],points:[
 {id:'air',n:'空気の観測棚',x:160,y:710,icon:'≋',species:'N2',hint:'南西の観測棚で空気の成分を調べる',text:'空気の約78％は窒素、約21％は酸素です。身近な空気は1種類の物質ではなく、いくつもの気体が混ざっています。'},
 {id:'lift',n:'上昇気流の観測塔',x:560,y:570,icon:'↑',species:'He',hint:'東の塔で浮く気体の模型を選ぶ',question:'同じ温度・圧力で、空気より軽い気体は？',answers:['二酸化炭素','ヘリウム','酸素'],correct:1,helpers:['He','H','H2'],text:'ヘリウムは空気より密度が小さい気体です。模型の浮遊標識が上がりました。水素も軽いですが燃えやすく、実際の取り扱いは別の注意が必要です。'},
 {id:'molecule',n:'北壁の分子観測所',x:570,y:250,icon:'▤',species:'O2',hint:'ゲートの北東、風穴の観測所へ向かう',text:'酸素分子O₂は酸素原子2個、窒素分子N₂は窒素原子2個からできています。気体でも、単原子のヘリウムとは粒子の形が違います。'}]},
 {key:'lakeV1',title:'水と分解の調査',en:'COMPOUND LAKE',theme:'lake',colors:['#14394a','#326576','#b3d4cc'],points:[
 {id:'water',n:'結晶の岸辺',x:155,y:720,icon:'◈',species:'H2O',hint:'南西の岸辺で水と氷の模型を比べる',text:'水も氷もH₂Oです。固体と液体で粒子の並び方や動き方が違います。氷は水より密度が小さいため、水に浮きます。'},
 {id:'electrolysis',n:'湖畔の分解観測室',x:570,y:585,icon:'ϟ',species:'H2O',hint:'東の観測室で水の分解図を完成させる',question:'水の電気分解で生じる水素：酸素の体積比は、同じ温度・圧力なら？',answers:['1：2','1：1','2：1'],correct:2,helpers:['H2O'],text:'水の分解は「2H₂O → 2H₂＋O₂」で表せます。同じ温度・圧力なら水素と酸素の体積比は2：1です。ここでは図を組み立てる観測シミュレーションです。'},
 {id:'carbonate',n:'湖上の炭酸資料庫',x:170,y:245,icon:'▤',species:'H2CO3',hint:'ゲートの北西、湖上の資料庫を読む',text:'二酸化炭素の一部は、水と反応して炭酸になります。炭酸水では溶けた二酸化炭素と炭酸などが関係し合っています。単に水が別の名前になるわけではありません。'}]},
 {key:'cityV1',title:'蒸留と分子構造の調査',en:'ORGANIC CITY',theme:'city',colors:['#253543','#46606b','#c4c7ab'],points:[
 {id:'pipes',n:'配管街の分子展示',x:155,y:715,icon:'⬡',species:'C2H5OH',hint:'南西の展示でエタノールの組成を調べる',text:'エタノールC₂H₅OHは、炭素2個、水素6個、酸素1個を含む分子です。式の末尾のOHにも水素が1個あることに注目しましょう。'},
 {id:'tower',n:'蒸留塔の制御室',x:565,y:580,icon:'♜',species:'H2O',hint:'東の蒸留塔で分離の仕組みを選ぶ',question:'蒸留で混合物を分けるときに利用する違いは？',answers:['沸点の違い','名前の長さの違い','元素記号の文字数の違い'],correct:0,text:'蒸留では成分の気化しやすさの違いを利用します。実際には混合物の性質にも左右されます。温度の表示模型と冷却配管が動き始めました。'},
 {id:'isomer',n:'研究市場の構造資料館',x:565,y:240,icon:'▤',species:'DME',hint:'ゲートの北東、構造資料館を訪ねる',text:'エタノールとジメチルエーテルは、どちらも分子式C₂H₆Oです。しかし原子のつながり方が違うため、性質が異なります。このような関係を異性体と呼びます。'}]},
 {key:'skyV1',title:'発光と貴ガスの調査',en:'NOBLE GAS RUINS',theme:'sky',colors:['#192b45','#485b82','#c1c7df'],points:[
 {id:'neon',n:'浮遊観測所の放電灯',x:155,y:715,icon:'✧',species:'Ne',hint:'南西の観測所で発光記録を読む',text:'ネオンを入れた放電管では、特徴的な赤橙色の光が見られます。気体の種類によって、放電で見られる光の特徴が変わります。'},
 {id:'beacon',n:'古代遺跡の光学盤',x:565,y:580,icon:'☼',species:'Ne',hint:'東の光学盤でネオンの記録を照合する',question:'展示記録の「ネオンだけを入れた放電管」に合う発光色は？',answers:['緑だけ','赤橙色','黒'],correct:1,helpers:['Ne'],text:'赤橙色の記録が一致し、遺跡の光学盤が点灯しました。「ネオン看板」と呼ばれていても、別の色には他の気体や材料が使われる場合があります。'},
 {id:'noble',n:'空中遺跡の元素資料庫',x:160,y:245,icon:'▤',species:'He',hint:'ゲートの北西、浮遊遺跡の資料庫を読む',text:'ヘリウムやネオンなどの貴ガスは、通常の条件では反応しにくい元素です。貴ガスと、金・銀・白金などの貴金属は別の分類です。'}]}
];
const FIELD_VERSION='expedition-2';
function regionResearch(){return RESEARCH_REGIONS[G.rg||0];}
function researchPoints(){return [...regionResearch().points,{id:'base',n:'研究所・調査報告',x:360,y:850,icon:'⚗'}];}
function researchState(rg=G.rg||0){G.explore=G.explore||{};const key=RESEARCH_REGIONS[rg].key;return G.explore[key]||(G.explore[key]={found:{},claimed:false});}
function researchCount(rg=G.rg||0){const r=researchState(rg);return RESEARCH_REGIONS[rg].points.filter(p=>r.found[p.id]).length;}
function nearPoint(){return researchPoints().find(p=>Math.hypot(G.px-p.x,G.py-p.y)<78)||null;}
function researchSummary(){const r=regionResearch();return `<div class="exp-summary"><div><small>FIELD RESEARCH / ${REG[G.rg||0][0]}</small><b>${r.title} <span>${researchCount()}/3</span></b></div><button data-a="survey:journal">調査ノート</button></div><div id="researchNear"></div>`;}
function researchMarkers(){const st=researchState();return regionResearch().points.map(p=>`<div class="research-pin ${st.found[p.id]?'complete':''}" style="left:${p.x-50}px;top:${p.y-48}px"><span>${st.found[p.id]?'✓':p.icon}</span><small>${p.n}</small></div>`).join('');}
function researchTick(){reactionFacilityTick();const el=$('researchNear'),p=nearPoint();if(!el)return;const key=(G.rg||0)+':'+(p?p.id:'none');if(el.dataset.point===key)return;el.dataset.point=key;el.innerHTML=p?`<button class="research-interact" data-a="survey:inspect">${p.icon} ${p.n}<small>調べる · PCはEキー</small></button>`:`<p class="explore-hint">目印の場所へ寄り道しよう。3件目の調査はゲートの先にあります。</p>`;}
function closeResearch(){const d=$('researchDialog');if(d)d.close();if(S==='field')draw();}
function showResearch(title,body){for(const k in K)delete K[k];let d=$('researchDialog');if(!d){d=document.createElement('dialog');d.id='researchDialog';d.className='research-dialog';document.body.appendChild(d);d.addEventListener('close',()=>{for(const k in K)delete K[k];});}d.innerHTML=`<div class="dialog-heading"><small>ATOM LAB / ${REG[G.rg||0][0]}</small><h2>${title}</h2></div>${body}<button class="dialog-close" data-a="survey:close">${S==='fuse'?'配合へ戻る':'探索へ戻る'}</button>`;if(!d.open)d.showModal();}
function researchJournal(){const r=regionResearch(),s=researchState();showResearch(r.title,`<p>道と案内をたどり、3か所の調査を記録しよう。${researchCount()===3?'研究所で報告できます。':'北側の調査地点には周期表ゲートを通って向かいます。'}</p><div class="research-tasks">${r.points.map(p=>`<div><b>${s.found[p.id]?'✓':'○'} ${p.n}</b><small>${p.hint}</small></div>`).join('')}</div><div class="research-reward">この地域の初回報酬：200G・大回復薬×2<br><small>${s.claimed?'受取済み。個体や編成を変えても再受取はできません。':'3件の調査を記録し、研究所で報告してください。'}</small></div><details class="research-atlas"><summary>全地域の調査記録</summary>${RESEARCH_REGIONS.map((z,i)=>`<p>${REG[i][0]}：${G.explore?.[z.key]?researchCount(i):0}/3 ${G.explore?.[z.key]?.claimed?'✓報告済み':''}</p>`).join('')}</details>`);}
function recordResearch(id){if(!regionResearch().points.some(p=>p.id===id))return;const s=researchState();if(!s.found[id]){s.found[id]=true;save();}}
function displayResearchSuccess(p,helper){showResearch(p.n,`<div class="specimen-large">${chr(p.species,'j')}</div>${studio.reaction(region())}${helper?`<p class="research-helper">${M[helper.id][0]}の仲間と記録を照合しました。</p>`:''}<p>${p.text}</p><p class="research-reward">✓ 調査を記録しました（${researchCount()}/3）</p><small>模型・装置はゲーム内の観測演出です。実験手順や、すべての物質の正確な立体構造を示すものではありません。</small>`);}
function inspectResearch(){if(S!=='field')return;const p=nearPoint();if(!p)return;const s=researchState();if(p.id==='base'){showResearch('研究所・調査報告',`<p>${regionResearch().title} ${researchCount()}/3。${s.claimed?'初回報酬は受取済みです。':researchCount()===3?'すべての記録がそろいました！':'各調査地点を訪ね、記録を集めよう。'}</p>${!s.claimed&&researchCount()===3?'<button class="research-claim" data-a="survey:claim">初回報酬：200G・大回復薬×2を受け取る</button>':''}<button data-a="survey:journal">調査ノートを見る</button><p><small>${LAB_GUIDE}</small></p>`);return;}const helper=p.helpers&&party().find(m=>m.hp>0&&p.helpers.includes(m.id));if(s.found[p.id]||!p.question||helper){recordResearch(p.id);return displayResearchSuccess(p,helper);}showResearch(p.n,`<p>${p.hint}。${p.helpers?'関係する仲間がいなくても、展示の問いに答えると記録できます。':''}</p><div class="specimen-large">${chr(p.species)}</div><p><b>${p.question}</b></p><div class="survey-choices">${p.answers.map((a,i)=>`<button data-a="survey:answer.${i}">${a}</button>`).join('')}</div><p id="researchAnswer" role="status"></p><small>何度でも挑戦できます。アイテムやSPの消費はありません。</small>`);}
HD.survey=x=>{if(x==='close')return closeResearch();if(S!=='field')return;if(x==='journal')return researchJournal();if(x==='inspect')return inspectResearch();if(x==='wrong'){const el=$('researchAnswer');if(el)el.textContent='もう一度考えてみよう。展示や図鑑が手掛かりです。';return;}if(x==='copper'){if((G.rg||0)!==0||nearPoint()?.id!=='circuit')return;recordResearch('circuit');return inspectResearch();}if(x.startsWith('answer.')){const p=nearPoint();if(!p?.question||!$('researchDialog')?.open)return;const choice=Number(x.slice(7));if(choice!==p.correct){const el=$('researchAnswer');if(el)el.textContent='まだ記録と一致しません。もう一度考えてみよう。';return;}recordResearch(p.id);return displayResearchSuccess(p);}if(x==='claim'){const s=researchState();if(nearPoint()?.id!=='base'||researchCount()!==3||s.claimed)return;s.claimed=true;G.g+=200;G.it.hh=(G.it.hh||0)+2;save();showResearch('調査完了！',`<p>${REG[G.rg||0][0]}の「${regionResearch().title}」を終えました。200Gと大回復薬2個を受け取りました。</p><p class="research-reward">✓ この地域の初回報酬を受け取りました</p>`);}};
addEventListener('keydown',e=>{if(!document.querySelector('dialog[open]')&&e.key.toLowerCase()==='e'&&!e.repeat&&!['INPUT','TEXTAREA','BUTTON'].includes(e.target.tagName)&&!$('researchDialog')?.open)inspectResearch();});
function regionalRoute(rg){const pts=RESEARCH_REGIONS[rg].points;return [[{x:360,y:860},{x:360,y:760},pts[0]],[{x:360,y:760},{x:465,y:685},pts[1]],[{x:360,y:860},{x:360,y:350},{x:360,y:170}],[{x:360,y:350},pts[2]]];}
function pathDistance(x,y,a,b){const dx=b.x-a.x,dy=b.y-a.y,t=Math.max(0,Math.min(1,((x-a.x)*dx+(y-a.y)*dy)/(dx*dx+dy*dy||1)));return Math.hypot(x-a.x-t*dx,y-a.y-t*dy);}
function regionalTerrain(rg){if(rg===0)return expeditionTerrain();const random=sr(773+rg*1877),routes=regionalRoute(rg),o=[];for(let i=0;i<70&&o.length<14;i++){const item={x:45+random()*630,y:70+random()*735,r:18+random()*15};if(Math.abs(item.y-430)<item.r+36||researchPointsFor(rg).some(p=>Math.hypot(p.x-item.x,p.y-item.y)<item.r+88)||routes.some(route=>route.some((b,j)=>j&&pathDistance(item.x,item.y,route[j-1],b)<item.r+40)))continue;o.push(item);}const pd=rg===2?[{x:60,y:545,rx:90,ry:230},{x:655,y:260,rx:90,ry:175}]:rg===5?[{x:115,y:525,rx:145,ry:120},{x:630,y:325,rx:150,ry:100},{x:610,y:720,rx:100,ry:65}]:rg===1?[{x:570,y:185,rx:80,ry:45}]:[];const gr=rg===1?[{x:120,y:540,rx:80,ry:65},{x:570,y:735,rx:65,ry:55}]:[];return {o,pd,gr};}
function researchPointsFor(rg){return [...RESEARCH_REGIONS[rg].points,{x:360,y:850}];}
function sceneryTree(x,y,s=1){return `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-10 38L-8-10H8L12 38" fill="#655644"/><circle cx="-18" cy="-15" r="29" fill="#275947"/><circle cx="19" cy="-15" r="32" fill="#306b50"/><circle cy="-39" r="32" fill="#467c53"/><path d="M-14 0q14-15 29-8" fill="none" stroke="#90b280" opacity=".3" stroke-width="3"/></g>`;}
function sceneryCrystal(x,y,color='#c2e8de'){return `<g transform="translate(${x} ${y})" fill="${color}" stroke="#537f89" stroke-width="1.5"><path d="M-30 16l12-44 15 39-13 20z"/><path d="M-7 12L8-52 28 8 13 31z"/><path d="M21 22l13-35 12 35-14 14z"/><path d="M8-52L13 31" fill="none" stroke="#fff" opacity=".5"/></g>`;}
function sceneryBuilding(x,y,w=80,h=70,color='#406878'){return `<g transform="translate(${x} ${y})"><rect x="${-w/2}" y="${-h}" width="${w}" height="${h}" rx="8" fill="${color}" stroke="#90adb6" stroke-width="2"/><path d="M${-w/2-6} ${-h}L0 ${-h-24} ${w/2+6} ${-h}Z" fill="#263f4f" stroke="#7999a4"/><path d="M-18 ${-h+20}h12m12 0h12M-18 ${-h+40}h12m12 0h12" stroke="#aad6c3" stroke-width="7"/><rect x="-9" y="-25" width="18" height="25" rx="3" fill="#132d3a"/></g>`;}
function fieldBackdrop(){const rg=G.rg||0;if(rg===0)return alkaliBackdrop();const r=regionResearch(),[bg,edge,road]=r.colors,done=researchState().found[r.points[1].id],routes=regionalRoute(rg),routeD=routes.map(route=>'M'+route.map(p=>p.x+' '+p.y).join(' L')).join(' ');let scenery='';
if(r.theme==='forest'){scenery=[[65,660,1.2],[230,550,1],[640,730,1.4],[75,155,1.1],[590,340,1.3],[290,185,.85]].map(p=>sceneryTree(...p)).join('')+sceneryTree(145,690,1.8)+`<path d="M125 720q-45 20-55 63m85-58q45 20 63 65" fill="none" stroke="#716a4b" stroke-width="9"/>`+sceneryBuilding(565,550,76,58,done?'#547b53':'#344d42')+`<g stroke="#879f68" opacity=".45" fill="none"><path d="M165 255q-75 30-85 110m100-100q75 40 60 120" stroke-width="8"/></g>`;}
if(r.theme==='coast'){scenery=`<path d="M0 0H135Q60 160 130 300T75 600T135 960H0Z" fill="#467e91"/><path d="M0 0H110Q40 160 105 300T50 600T110 960" fill="none" stroke="#b7e0dc" stroke-width="9" opacity=".45"/><path d="M720 0H620Q680 190 620 355T690 650V960H720Z" fill="#285a73"/><g fill="none" stroke="#b9dcd1" opacity=".45"><path d="M20 160q35 18 60 0m-45 105q30 16 55 0M650 190q25 14 50 0M640 370q28 16 65 0"/></g>`+sceneryCrystal(150,705)+`<g transform="translate(565 575)"><ellipse rx="50" ry="20" fill="#628c9d" stroke="#aacdc6"/><path d="M-30-18v-32h60v32" fill="#315f6d" stroke="#aacdc6"/><path d="M-18-27q18 ${done?-15:0} 36 0" fill="none" stroke="#d3ece4" stroke-width="3"/></g><g transform="translate(565 245)"><path d="M-20 0l7-80h26L20 0z" fill="#d1d3b6" stroke="#4f7077"/><rect x="-22" y="-94" width="44" height="20" fill="#b9dfd7" stroke="#4f7077"/><path d="M-25-94L0-117 25-94Z" fill="#57878c"/><path d="M0-83L-125-145v110z" fill="#d4ecd5" opacity=".1"/></g>`;}
if(r.theme==='mine'){scenery=`<path d="M0 0H720V115L615 65 530 140 430 70 310 130 175 60 55 135 0 95Z" fill="#171f29"/><path d="M410 925L410 680 520 595 610 515" fill="none" stroke="#26232a" stroke-width="40"/><path d="M398 925L398 680 508 595 598 515M422 925L422 680 532 595 622 515" fill="none" stroke="#a0a3a0" stroke-width="3"/><path d="M393 880h34m-34-50h34m-34-50h34m-34-50h34" stroke="#787267" stroke-width="7"/>`+sceneryCrystal(155,680,'#bf8d77')+sceneryBuilding(550,580,68,45,'#4e565c')+`<g stroke="#d6c17b" fill="${done?'#f6d992':'#47525b'}"><circle cx="450" cy="665" r="8"/><circle cx="515" cy="520" r="8"/><circle cx="320" cy="320" r="8"/></g><path d="M100 245v-60a50 50 0 0 1 100 0v60" fill="#101b25" stroke="#716f6c" stroke-width="14"/>`;}
if(r.theme==='valley'){scenery=`<path d="M0 0H100L125 170 75 320 130 490 80 660 125 850 90 960H0Z" fill="#142333" stroke="#5a7187" stroke-width="4"/><path d="M720 0H635L600 180 660 340 610 530 665 710 610 960H720Z" fill="#18283a" stroke="#566d83" stroke-width="4"/><g fill="none" stroke="#a5cad1" opacity=".22" stroke-width="3"><path d="M150 165q100-40 200 0t200 0M95 460q140-45 290 0t235 0M120 770q120-35 240 0t210 0"/></g>`+sceneryBuilding(160,690,70,45)+`<g transform="translate(560 550)"><path d="M-20 18l6-90h28L20 18" fill="#435d70" stroke="#a2bbc4"/><ellipse cy="-75" rx="36" ry="12" fill="#688ca0"/><path d="M0-75v-40" stroke="#cee7df"/><ellipse cy="${done?-135:-112}" rx="18" ry="23" fill="${done?'#c9e9df':'#859ba7'}"/><path d="M-45 12v-55m0 0-7 10m7-10 7 10" fill="none" stroke="#bdddd7" stroke-width="3"/></g>`+sceneryBuilding(570,230,88,58,'#4a687c');}
if(r.theme==='lake'){scenery=`<path d="M0 220Q160 140 320 260T720 180V690Q550 750 390 670T0 780Z" fill="#1d586c"/><path d="M20 360q100-30 200 0t200 0 240 0M60 540q100-28 220 0t220 0 190 0" fill="none" stroke="#9cd4d3" opacity=".2" stroke-width="3"/><path d="${routeD}" fill="none" stroke="#789b9d" stroke-width="48" stroke-linejoin="round"/><g fill="#3a777c" stroke="#7fa8a4" stroke-width="2"><ellipse cx="155" cy="720" rx="75" ry="55"/><ellipse cx="570" cy="585" rx="65" ry="60"/><ellipse cx="170" cy="245" rx="75" ry="60"/></g>`+sceneryCrystal(155,700,'#c5e9ef')+sceneryBuilding(170,225,78,60,'#38616e')+`<g transform="translate(570 565)" stroke="#aedbd8"><rect x="-35" y="-42" width="70" height="50" rx="8" fill="#244c61"/><path d="M-15-32v28m30-28v28" stroke-width="4"/>${done?'<g fill="#bce6e1"><circle cx="-15" cy="-22" r="4"/><circle cx="-15" cy="-35" r="3"/><circle cx="15" cy="-17" r="4"/></g>':''}</g>`;}
if(r.theme==='city'){scenery=`<g fill="none" stroke="#819eaa" opacity=".3" stroke-width="8"><path d="M30 150H285V335H680M65 900V500H240M640 900V680H450V510"/></g>`+[[70,560],[235,570],[650,720],[75,180],[430,100],[640,350]].map(([x,y],i)=>sceneryBuilding(x,y,60+i%2*20,45+i%3*15,'#344c5b')).join('')+`<g transform="translate(565 555)" stroke="#a6b7b7" stroke-width="2"><rect x="-25" y="-110" width="50" height="120" rx="20" fill="#4b6b76"/><path d="M25-80h35v90H25M-30-50h60m-60 25h60" fill="none"/><rect x="-12" y="-70" width="24" height="35" rx="4" fill="${done?'#a6dcc4':'#344d5b'}"/><path d="M-48 10h100" stroke-width="5"/></g>`+sceneryBuilding(565,220,100,70,'#506b76')+`<g transform="translate(155 675)" fill="#c2ded8" stroke="#506b76"><circle cx="0" cy="0" r="12"/><circle cx="28" cy="-15" r="9"/><circle cx="-27" cy="-13" r="9"/><path d="M-20-9L0 0 22-10" fill="none" stroke-width="4"/></g>`;}
if(r.theme==='sky'){scenery=`<g fill="#8bafd5" opacity=".09"><ellipse cx="110" cy="490" rx="170" ry="55"/><ellipse cx="620" cy="750" rx="190" ry="60"/><ellipse cx="490" cy="160" rx="200" ry="50"/></g><g fill="#586c91" stroke="#9bb0c7" stroke-width="2">${researchPoints().map(p=>`<ellipse cx="${p.x}" cy="${p.y}" rx="86" ry="46"/><path d="M${p.x-65} ${p.y+22}l65 75 65-75" fill="#334968"/>`).join('')}</g><g transform="translate(565 545)" stroke="#c5d8e5" stroke-width="2"><path d="M-35 30V-45h70v75" fill="#334c6b"/><path d="M-20 0v-25h40V0Z" fill="${done?'#eea486':'#607998'}"/><path d="M-45-45L0-80 45-45Z" fill="#536a8c"/></g>`+sceneryBuilding(160,225,95,62,'#536985')+`<g transform="translate(155 685)" stroke="#edb09c" fill="none" stroke-width="5"><path d="M-24 22V-35a24 24 0 0 1 48 0v57"/><path d="M-30 27h60" stroke="#b2c9d9"/></g>`;}
return `<svg class="field-art field-art-${r.theme}" viewBox="0 0 720 960" aria-hidden="true"><defs><pattern id="regionDots${rg}" width="48" height="48" patternUnits="userSpaceOnUse"><circle cx="8" cy="8" r="1" fill="${road}" opacity=".13"/></pattern></defs><rect width="720" height="960" fill="${bg}"/><rect width="720" height="960" fill="url(#regionDots${rg})"/>${scenery}<path d="${routeD}" fill="none" stroke="${edge}" stroke-width="46" stroke-linejoin="round" stroke-linecap="round"/><path d="${routeD}" fill="none" stroke="${road}" stroke-opacity=".55" stroke-width="28" stroke-linejoin="round" stroke-linecap="round"/><g stroke="${road}" fill="none" opacity=".5"><path d="M335 790h50m-50-10h50M335 500h50m-50-10h50"/></g><text x="36" y="915" fill="${road}" opacity=".7" font-size="13" letter-spacing="3">${r.en}</text></svg>`;}
function regionalProgress(rg){const r=G.explore?.[RESEARCH_REGIONS[rg].key];return {count:r?RESEARCH_REGIONS[rg].points.filter(p=>r.found[p.id]).length:0,claimed:!!r?.claimed};}
function researchMapDots(){return regionResearch().points.map(p=>`<i class="d research-dot" style="transform:translate(${p.x*.1-2}px,${p.y*.1-2}px);${researchState().found[p.id]?'opacity:.3':''}"></i>`).join('');}

function guardAction(a){if(a.c==='df')return true;if(a.c!=='mv')return false;return ['df','brace','iron'].includes(movesOf(a.u)[a.i]?.k);}
function guardLabel(m){return m.df==='iron'?'鉄壁：全攻撃75％軽減':m.df==='brace'?'身構え：全攻撃50％軽減':m.df?'防御：次の1撃50％軽減':'';}
function battleUnit(m,side,i){const retired=m.fled||m.sc,enemy=side==='e',target=!retired&&m.hp>0&&enemy&&B3.pend&&!['rv','al'].includes(B3.pend)&&!(B3.pend==='sc'&&m.nobond),allyTarget=!enemy&&((B3.pend==='rv'&&m.hp<=0)||(B3.pend==='al'&&m.hp>0));return `<div class="u${retired?' retired':m.hp<=0?' dead':''}${target||allyTarget?' tg':''}" id="u${side}${i}"${target?` data-a="tgt:${i}"`:allyTarget?` data-a="tgp:${i}"`:''}><div class="nm">${m.boss==='b'?'【ボス】':m.boss==='m'?'【中ボス】':''}${htmlText(m.nick||BESTIARY[m.id]?.name||short(m.id))} ${M[m.id][1]} Lv${m.lv}</div>${retired?`<div class="retired-slot"><span>${m.fled?'↗':'✓'}</span><b>${m.fled?'逃走':'仲間になった'}</b></div>`:`<div class="spr${m.boss?' glt g3':glc(m)}" style="filter:hue-rotate(${m.hue||0}deg)">${studio.sprite(m.id,m.hp<=0?'k':'n',m.boss)}</div><span class="stt">${SL[m.st]||''}${m.sta==='b'?'・熱':m.sta==='f'?'・凍':''}${m.nobond?'・警戒':''}</span><div class="hb"><u style="width:${Math.max(0,100*m.hp/mx(m))}%"></u></div><small class="lab-values">HP ${Math.ceil(m.hp)}/${mx(m)}${enemy?'':`<br><span class="reserveMp">MP ${B3.mp[m.u]??m.mp??mpmax(m)}/${mpmax(m)}</span>`}</small><small class="guard-status">${guardLabel(m)}</small>`}</div>`;}
function updateBattleUnit(m,side,i){const el=$('u'+side+i);if(!el)return;if(m.fled||m.sc){if(!el.classList.contains('retired')){const ghost=m.fled?chr(m.id,'f'):'';el.outerHTML=battleUnit(m,side,i);const slot=$('u'+side+i);if(ghost&&slot){slot.insertAdjacentHTML('beforeend',`<div class="retreat-ghost" aria-hidden="true">${ghost}</div>`);setTimeout(()=>slot.querySelector('.retreat-ghost')?.remove(),900);}}return;}el.classList.toggle('dead',m.hp<=0);const bar=el.querySelector('.hb u');if(bar)bar.style.width=Math.max(0,100*m.hp/mx(m))+'%';const st=el.querySelector('.stt');if(st)st.textContent=(SL[m.st]||'')+(m.sta==='b'?'・熱':m.sta==='f'?'・凍':'')+(m.nobond?'・警戒':'');const v=el.querySelector('.lab-values');if(v)v.innerHTML=`HP ${Math.ceil(m.hp)}/${mx(m)}${side==='e'?'':`<br><span class="reserveMp">MP ${B3.mp[m.u]??m.mp??mpmax(m)}/${mpmax(m)}</span>`}`;const guard=el.querySelector('.guard-status');if(guard)guard.textContent=guardLabel(m);}
function expeditionTerrain(){return {o:[{x:65,y:565,r:28},{x:100,y:810,r:25},{x:235,y:635,r:30},{x:450,y:740,r:28},{x:635,y:695,r:25},{x:290,y:215,r:27},{x:650,y:310,r:30},{x:75,y:350,r:25},{x:530,y:125,r:27}],pd:[{x:580,y:285,rx:85,ry:48},{x:475,y:95,rx:58,ry:35}],gr:[]};}

// These are selected game routes, not claims that a product has only one synthesis route.
const REACTION_RULES={
 ammonia:{name:'アンモニア合成',cap:'pressure',route:'ハーバー・ボッシュ法',condition:'高温・高圧の反応装置 ＋ Fe触媒',catalyst:'鉄系触媒（ゲームでは触媒枠にFeの仲間を選択）',text:'工業的には鉄系触媒を使い、高温・高圧で窒素と水素を反応させます。マグマの熱だけでは高圧条件は得られません。ゲームでは装置が温度と圧力を制御します。反応は可逆で、実際の工場では分離や未反応ガスの循環も行います。',dest:'金属鉱山の地熱式高圧装置、または有機の都の研究プラント',source:'https://www.topsoe.com/knowledge-and-insights/expert-articles/getting-from-gas-to-grain-how-are-ammonia-based-fertilizers-made',label:'Topsoe：アンモニア製造',test:r=>r.i.N2===1&&r.i.H2===3&&r.o.NH3===2},
 methanol:{name:'メタノール合成',cap:'pressure',route:'合成ガスからの接触合成',condition:'温度・圧力制御 ＋ 銅系触媒付き設備',catalyst:'設備に固定した銅系触媒（Cuの仲間の所持は不要）',text:'一酸化炭素と水素などを原料にする工業的なメタノール合成では、温度・圧力の制御と触媒が重要です。ゲームでは高圧装置に固定した触媒を使い、配合ごとに適した設定へ自動調整します。',dest:'金属鉱山の地熱式高圧装置、または有機の都の研究プラント',source:'https://www.wika.com/en-en/methanol.WIKA',label:'WIKA：メタノールプラント',source2:'https://www.topsoe.com/knowledge-and-insights/expert-articles/mk-181-prime-catalyst-from-scientific-research-to-customer-value',label2:'Topsoe：銅・酸化亜鉛系メタノール触媒',test:r=>r.i.CO===1&&r.i.H2===2&&r.o.CH3OH===1},
 ethanol:{name:'エタノール合成',cap:'hydration',route:'エチレンの接触水和',condition:'加熱・加圧 ＋ リン酸系触媒付き設備',catalyst:'設備に固定したリン酸系触媒（HClは使いません）',text:'エチレンと水蒸気からエタノールをつくる工業的な経路では、加熱・加圧し、担体に保持したリン酸触媒を使います。発酵など、別の製造経路もあります。このゲームのレシピは接触水和の経路を表します。',dest:'有機の都の研究プラント',source:'https://essentialchemicalindustry.org/chemicals/ethanol.html',label:'The Essential Chemical Industry：エタノール',test:r=>r.i.C2H4===1&&r.i.H2O===1&&r.o.C2H5OH===1},
 dme:{name:'ジメチルエーテル合成',cap:'dehydration',route:'メタノールの接触脱水',condition:'加熱 ＋ 固体酸触媒付き設備',catalyst:'設備に固定したアルミナ系の固体酸触媒（HClは使いません）',text:'メタノールの脱水からジメチルエーテルをつくる経路では、アルミナなどの酸触媒が使われます。ゲームでは触媒を備えた加熱装置を使います。分離や反応の細部は簡略化しています。',dest:'有機の都の研究プラント',source:'https://doi.org/10.1002/cctc.202301159',label:'Agbabaほか：アルミナ触媒によるメタノール脱水',test:r=>r.i.CH3OH===2&&r.o.DME===1},
 ozone:{name:'オゾン生成',cap:'discharge',route:'酸素の放電反応',condition:'酸素を扱う放電装置',catalyst:'仲間の触媒は不要。装置が電気エネルギーを供給',text:'オゾンは酸素に電気エネルギーなどを与えて生成できます。ここでは放電を利用する経路を採用しています。マグマなどで強く加熱することが、オゾン生成の条件というわけではありません。',dest:'気体の谷の放電観測塔、有機の都の研究プラント、貴ガスの空域の放電設備',source:'https://www.epa.gov/sites/default/files/2016-12/documents/mcchristian-ozone.pdf',label:'EPA掲載資料：オゾン生成',test:r=>r.i.O2===3&&r.o.O3===2}
};
for(const[key,rule]of Object.entries(REACTION_RULES)){const r=RR.find(rule.test);if(r)r.conditionKey=key;}
function reactionFacilitySites(rg=G.rg||0){const t=terrain(rg),out=[];if(rg===3){const z=t.zn.find(z=>z.t==='magma');if(z){let pos=null;for(const [dx,dy]of[[0,0],[24,0],[-24,0],[0,24],[0,-24],[36,20],[-36,-20]]){const x=z.x+dx,y=z.y+dy;if(!t.o.some(o=>Math.hypot(x-o.x,y-o.y)<o.r+22)&&((x-z.x)/z.rx)**2+((y-z.y)/z.ry)**2<1){pos={x,y};break;}}if(pos)out.push({id:'geothermal',n:'地熱式高圧装置',...pos,icon:'⚙',caps:['pressure'],heat:'マグマ熱を熱交換して温度・圧力を制御'});}}if(rg===6){const preferred=[[450,720],[360,755],[420,740]].find(([x,y])=>!t.o.some(o=>Math.hypot(x-o.x,y-o.y)<o.r+22));const[x,y]=preferred||[360,755];out.push({id:'pilot',n:'研究都市の反応プラント',x,y,icon:'⚙',caps:['pressure','hydration','dehydration','discharge'],heat:'電気加熱・圧縮機・触媒・放電ユニット'});}if(rg===4)out.push({id:'valley-discharge',n:'気体の谷の放電観測塔',x:465,y:685,icon:'ϟ',caps:['discharge'],heat:'酸素に電気エネルギーを与える'});if(rg===7)out.push({id:'sky-discharge',n:'遺跡の放電設備',x:465,y:685,icon:'ϟ',caps:['discharge'],heat:'光学盤に併設した放電ユニット'});return out;}
function currentReactionFacility(){if(!Number.isFinite(G.px)||!Number.isFinite(G.py))return null;return reactionFacilitySites().find(f=>Math.hypot(G.px-f.x,G.py-f.y)<66)||null;}
function reactionCheck(r,c=G.r.find(m=>m.u==F.c)){const missing=[];if(r.c&&(!c||c.id!==r.c))missing.push(`触媒枠に${M[r.c][1]}の仲間を選ぶ（消費なし）`);const rule=REACTION_RULES[r.conditionKey],facility=currentReactionFacility();if(rule&&(!facility||!facility.caps.includes(rule.cap)))missing.push(`${rule.dest}の近くで配合する`);return {ok:missing.length===0,missing,rule,facility};}
function reactionRequirements(r){const state=reactionCheck(r),rule=state.rule;if(!rule&&!r.c)return '<small class="simple-reaction">ゲーム内の簡略配合。温度・圧力などは未設定。</small>';return `<div class="reaction-conditions ${state.ok?'ready':'missing'}"><b>${state.ok?'✓ 条件を満たしています':'◇ 必要な反応条件'}</b><small>${rule?rule.condition:`触媒：${M[r.c][1]}`}</small>${state.missing.map(m=>`<small>・${m}</small>`).join('')}${rule?`<button data-a="react:note.${r.conditionKey}">反応のしくみ</button>`:''}</div>`;}
function reactionFacilitiesHTML(){return reactionFacilitySites().map(f=>`<div class="facility-pin" style="left:${f.x-50}px;top:${f.y-60}px"><span>${f.icon}</span><small>${f.n}</small></div>`).join('');}
function reactionFacilityMiniMap(){return reactionFacilitySites().map(f=>`<i class="d facility-dot" style="transform:translate(${f.x*.1-2}px,${f.y*.1-2}px)"></i>`).join('');}
function reactionFacilityPanel(){return '<div id="reactionFacilityNear"></div>';}
function reactionFacilityTick(){const el=$('reactionFacilityNear');if(!el)return;const f=currentReactionFacility(),key=f?f.id:'none';if(el.dataset.facility===key)return;el.dataset.facility=key;el.innerHTML=f?`<div class="facility-panel"><b>${f.icon} ${f.n}</b><small>${f.heat}</small><button data-a="react:use">この装置で配合する</button></div>`:'';}
function reactionBenchContext(){const f=currentReactionFacility();return `<div class="reaction-context"><small>REACTION ENVIRONMENT ／ 現在地の設備</small><b>${f?f.n:'通常の配合台'}</b><p>${f?f.heat:'特殊条件が必要なレシピは、フィールドの専用装置に近づいて配合します。'}</p><button data-a="react:all">反応条件ノートを見る</button></div>`;}
function reactionNote(key){const rule=REACTION_RULES[key];if(!rule)return;const r=RR.find(r=>r.conditionKey===key);showResearch(rule.name,`<div class="reaction-formula">${eq(r)}</div><p><b>${rule.route}</b></p><p>${rule.text}</p><div class="research-reward">ゲーム内の条件：${rule.condition}<br><small>場所：${rule.dest}</small></div><p>${rule.catalyst}</p><small>代表的な経路をゲーム化した条件であり、唯一の製法や現実の実験手順を示すものではありません。</small><p><a href="${rule.source}" target="_blank" rel="noopener noreferrer">出典：${rule.label}</a></p>${rule.source2?`<p><a href="${rule.source2}" target="_blank" rel="noopener noreferrer">${rule.label2}</a></p>`:''}`);}
function reactionNotebook(){showResearch('反応条件ノート',`<p>素材だけでなく、温度・圧力・触媒・エネルギーも反応に関わります。まず5つのレシピに専用設備の条件を設定しました。</p><div class="research-tasks">${Object.entries(REACTION_RULES).map(([k,r])=>`<div><b>${r.name}</b><small>${r.condition}</small><small>${r.dest}</small><button data-a="react:note.${k}">しくみを見る</button></div>`).join('')}</div><p>マグマは熱源として使います。高圧は装置の圧縮機でつくります。現在の配合では実際の収率・平衡・分離工程を簡略化しています。</p><small>他のレシピにも、現実には追加条件が必要なものや、原子数だけを合わせたゲーム用の簡略表現があります。「条件未設定」は常温・常圧で反応するという意味ではありません。</small>`);}
HD.react=x=>{if(x==='all')return reactionNotebook();if(x.startsWith('note.'))return reactionNote(x.slice(5));if(x==='use'&&S==='field'&&currentReactionFacility())return nv('fuse');};
function reactionRecipeSuggestions(sel){if(!sel.length)return lastHTML();const ids=new Set(sel.map(m=>m.id)),rows=RR.map((r,i)=>({r,i})).filter(({r})=>Object.keys(r.i).some(id=>ids.has(id)));return lastHTML()+`<details class="reaction-suggestions"><summary>この素材を使うレシピ（${rows.length}件）</summary>${rows.map(({r,i})=>`<div class="msg"><b>${eq(r)}</b><small>${G.rd?.[i]?'✓ 発見済み':''}</small>${reactionRequirements(r)}</div>`).join('')}</details>`;}

// UI wording changes deliberately retain existing individual-variation save keys.
const HEAL_ITEMS={h:{n:'回復薬',amount:50,price:20,action:'hl'},hh:{n:'大回復薬',amount:150,price:50,action:'hhl'}};
const phaseImmune=m=>m.id==='Au'||m.id==='Pt';
const LAB_GUIDE='研究所周辺は安全地帯です。探索を続けると、生存している仲間のHPは約12秒ごとに1、MPは約24秒ごとに1自然回復します。アプリを閉じている間も同じペースで自然回復し、再開時にまとめて反映されます。回復薬・回復スキルも使えます。';
let HPSEL='';
function hpItemUI(){return `<section class="msg hp-items"><b>HP回復アイテム</b><small class="hp-item-help">戦闘外でも、所持している仲間を選んで使えます。</small><div class="cmd">${Object.entries(HEAL_ITEMS).map(([key,item])=>`<button data-a="hp:pick.${key}" ${(G.it[key]||0)>0?'':'disabled'}>${item.n} ×${G.it[key]||0}<small>HP＋${item.amount}</small></button>`).join('')}</div>${HPSEL?`<p>${HEAL_ITEMS[HPSEL].n}を使う仲間を選んでください。</p><div class="list">${G.r.map(m=>`<button class="it" data-a="hp:use.${HPSEL}.${m.u}" ${m.hp<=0||m.hp>=mx(m)?'disabled':''}><span class="t">${M[m.id][0]} Lv${m.lv}<br><small>HP ${m.hp}/${mx(m)}${m.hp<=0?' ・蘇生が必要':m.hp>=mx(m)?' ・満タン':''}</small></span></button>`).join('')}</div><button data-a="hp:cancel">やめる</button>`:''}</section>`;}
HD.hp=x=>{if(S==='b3'||S==='battle')return;const [action,key,uid]=x.split('.');if(action==='cancel'){HPSEL='';return draw();}const item=HEAL_ITEMS[key];if(!item)return;if(action==='pick'){if(!(G.it[key]>0)){msg='回復アイテムを持っていません。';return draw();}HPSEL=key;return draw();}if(action==='use'){const target=G.r.find(m=>m.u===Number(uid));if(!target||!(G.it[key]>0)){HPSEL='';msg='回復アイテムを使えませんでした。';return draw();}if(target.hp<=0){msg='倒れた仲間には蘇生薬や蘇生スキルが必要です。';return draw();}if(target.hp>=mx(target)){msg='その仲間のHPは満タンです。';return draw();}const before=target.hp;target.hp=Math.min(mx(target),target.hp+item.amount);G.it[key]--;HPSEL='';msg=`${item.n}を使い、${M[target.id][0]}のHPが${target.hp-before}回復しました。`;save();draw();}};
const hpBaseHealUI=healUI2;healUI2=function(){return hpBaseHealUI()+hpItemUI();};
const hpBaseDecorate=decorate;decorate=function(){hpBaseDecorate();if((S==='party'||S==='train')&&!document.querySelector('#app .hp-items')){const nav=document.querySelector('#app .nav');if(nav)nav.insertAdjacentHTML('beforebegin',hpItemUI());}};
const hpBaseItemHandler=HD.it;HD.it=x=>{if(x==='hl'||x==='hhl'){const b=B3;if(!b||b.ph!=='it')return;const key=x==='hl'?'h':'hh';if(!(G.it[key]>0)){b.ph='cmd';b.msg='回復アイテムがない！';return draw3();}const list=al(b.P).filter(m=>m.hp<mx(m));b.ph='cmd';if(!list.length){b.msg='生存している仲間のHPは満タンです。';return draw3();}if(list.length===1)return push(x,list[0]);b.pend='al';b.pi=x;b.msg='HPを回復する仲間をタップ！';return draw3();}return hpBaseItemHandler(x);};

// Skill reference reads the live skill definitions; viewing never spends SP.
function skillMoveEffect(v){
 const pct=n=>Math.round(n*100)+'％';
 if(v.k==='dmg'){
  const type={fire:'炎',water:'水',oxid:'酸化',acid:'酸',base:'塩基',none:'物理扱い'}[v.t]||'物理扱い';
  let text=`${v.all?'敵全体':'敵1体'}に${type}の攻撃。攻撃側の倍率は${v.p}倍${v.hits?`で${v.hits}回攻撃（命中・会心は毎回判定。途中で倒すと終了）`:'。'}`;
  if(v.t==='fire'||v.t==='water')text+=` ダメージを受けて生き残った敵を${v.t==='fire'?'加熱':'冷却'}し、物質の状態を1段階変える。状態変化無効の敵には効かない。`;
  if(v.e)text+=' 電気の演出だが、ダメージ計算は物理扱い。雨では他の敵にも0.6倍の倍率で波及する。';
  else if(v.t==='none'&&['雷撃','天雷'].includes(v.n))text+=' 電気の演出だが、ダメージ計算は物理扱い。';
  return text;
 }
 if(['brace','iron','df'].includes(v.k))return `自分を守り、このターンに受ける全攻撃のダメージを${v.k==='iron'?'75':'50'}％軽減。攻撃より先に発動し、連続攻撃にも有効。`;
 if(v.k==='heal')return `戦闘中は生存している味方全員のHPを、それぞれの最大HPの${pct(v.p)}回復（四捨五入・最大HPまで）。戦闘外の回復メニューでも使用可。`;
 if(v.k==='rev')return `倒れた味方1体を${pct(v.ok)}の確率で蘇生し、最大HPの${pct(v.p)}まで回復。失敗してもMPは消費する。`;
 if(v.k==='heat'||v.k==='cool')return `敵1体を${v.k==='heat'?'加熱して「固体→液体→気体」':'冷却して「気体→液体→固体」'}へ1段階変える。直接ダメージはなし。端の状態は変化せず、金・プラチナには無効。`;
 if(v.k==='el')return '液体状態で、分解先が登録された敵1体を電気分解する。電極アイテムは不要。分解対象外や液体以外では変化しないがMPは消費する。敵枠が空いていれば2体に分かれる。';
 return '効果の説明は未登録です。';
}
function skillDetailHTML(m,key){const s=SKL[key],p=m.pt?.[key]||0,stat=['攻撃','防御','HP','素早さ'][s.st];return `<header class="skill-detail-head"><div><small>ATOM LAB / SKILL NOTES</small><h2 id="skillDetailTitle">${s.n}</h2></div><button data-a="sd:close" aria-label="スキル詳細を閉じる">×</button></header><p>${M[m.id][0]} Lv${m.lv} ・ この系統 ${p}/10 SP</p><div class="skill-passive"><b>ポイントによる常時効果</b><p>${stat}の成長補正に、1SPにつき＋3％分（現在＋${p*3}％分）。組成差なども最終的な能力に反映されます。</p></div><p class="skill-hint">必要SPはこの系統に振り分けた合計です。技ごとに追加で消費する値ではありません。</p><ol class="skill-move-list">${s.mv.map(v=>`<li class="${p>=v.at?'learned':'locked'}"><div class="skill-move-heading"><h3>${v.n}</h3><span>${p>=v.at?'✓ 習得済み':`あと${v.at-p}SP`}</span></div><div class="skill-meta">習得 ${v.at} SP ・ 消費MP ${v.mp}</div><p>${skillMoveEffect(v)}</p></li>`).join('')}</ol><p class="skill-hint">攻撃の倍率は、ダメージ計算で攻撃力に掛ける値です。最終ダメージは敵の防御・特性・天候などでも変わります。</p><button class="skill-detail-back" data-a="sd:close">育成へ戻る</button>`;}
HD.sd=x=>{if(x==='close'){const d=$('skillDetailDialog');if(d?.open)d.close();return;}if(!['train','party'].includes(S))return;const [uid,key]=x.split('.'),m=G.r.find(r=>r.u===Number(uid));if(!m||!SKL[key]||!m.sk?.includes(key))return;let d=$('skillDetailDialog');if(!d){d=document.createElement('dialog');d.id='skillDetailDialog';d.className='skill-detail-dialog';d.setAttribute('aria-labelledby','skillDetailTitle');document.body.appendChild(d);}d.innerHTML=skillDetailHTML(m,key);if(!d.open)d.showModal();};

// Save and battle infrastructure. The legacy am1 / am_sN / AM2 identifiers stay valid.
let battleBusy=false,battleCheckpoint=null,lastGoodSave=null,saveQuarantined=false;
function battleRandom(){if(!B3?.rngState)return Math.random();let x=B3.rngState>>>0;x^=x<<13;x^=x>>>17;x^=x<<5;B3.rngState=x>>>0;return B3.rngState/4294967296;}
function initBattleRecord(b){b.participants=b.P.map(m=>m.u);b.eligible=G.r.map(m=>m.u);b.turn=1;b.rngState=((Date.now()^Math.floor(Math.random()*4294967296))>>>0)||1;}
function nextEnemyUID(){const taken=new Set(B3.Ep.map(m=>m.u));let i=B3.enemySerial||0;while(taken.has('e'+i))i++;B3.enemySerial=i+1;return 'e'+i;}
function bondContribution(attack){const a=Math.max(0,attack);return a<=50?a*.006:.3+.15*(1-Math.exp(-(a-50)/120));}
function careAction(u){
 const b=B3,alive=al(b.P),dead=b.P.filter(m=>m.hp<=0),mp=b.mp[u.u]??mpmax(u),moves=movesOf(u).map((v,i)=>({v,i})).filter(o=>o.v.mp<=mp),weak=alive.slice().sort((a,c)=>a.hp/mx(a)-c.hp/mx(c))[0];
 const urgent=weak&&(weak.hp/mx(weak)<=.25||(alive.length===1&&weak.hp/mx(weak)<.5));
 const rev=moves.filter(o=>o.v.k==='rev').sort((a,c)=>c.v.ok-a.v.ok||c.v.p-a.v.p||a.v.mp-c.v.mp)[0];
 if(dead.length&&!urgent){const t=dead.slice().sort((a,c)=>mx(c)-mx(a))[0];if(rev&&(rev.v.ok===1||!(G.it.r>0)))return {u,c:'mv',i:rev.i,t};if(G.it.r>0)return {u,c:'riv',t};if(rev)return {u,c:'mv',i:rev.i,t};}
 const need=alive.some(m=>m.hp/mx(m)<=.65),heals=moves.filter(o=>o.v.k==='heal').map(o=>({...o,gain:alive.reduce((sum,m)=>sum+Math.min(mx(m)-m.hp,Math.round(mx(m)*o.v.p)),0)})).filter(o=>o.gain>0).sort((a,c)=>c.gain/c.v.mp-a.gain/a.v.mp||a.v.mp-c.v.mp);
 if(need&&heals.length)return {u,c:'mv',i:heals[0].i};
 if(need&&weak){const missing=mx(weak)-weak.hp;if(missing<=50&&G.it.h>0)return {u,c:'hl',t:weak};if(G.it.hh>0)return {u,c:'hhl',t:weak};if(G.it.h>0)return {u,c:'hl',t:weak};}
 if(dead.length&&rev)return {u,c:'mv',i:rev.i,t:dead[0]};
 if(u.hp/mx(u)<.35)return {u,c:'df'};
 const target=al(b.Ep).slice().sort((a,c)=>a.hp-c.hp)[0];return target?{u,c:'atk',t:target}:{u,c:'df'};
}
const expeditionGuard=guardAction;guardAction=function(a){return a.c==='care'?careAction(a.u).c==='df':expeditionGuard(a);};
const expeditionExec=exec;exec=async function(a){return expeditionExec(a.c==='care'?careAction(a.u):a);};
const expeditionPai=pai;pai=function(u,k){return k==='i'?{u,c:'care'}:expeditionPai(u,k);};
const expeditionBattleDraw=draw3;draw3=function(){const out=expeditionBattleDraw();if(B3&&!battleBusy&&B3.ph!=='run')save();return out;};
HD.resume=()=>{if(B3?.ph==='resume'&&!battleBusy)return run();};
const expeditionFieldHandler=HD.fh;HD.fh=function(x){if(B3)return;return expeditionFieldHandler(x);};
// Decompress with a bound before parsing. Invalid imports never touch live G.
async function unzipBounded(bytes){const reader=new Blob([bytes]).stream().pipeThrough(new DecompressionStream('deflate-raw')).getReader();const chunks=[];let size=0;try{for(;;){const {done,value}=await reader.read();if(done)break;size+=value.byteLength;if(size>8*1024*1024)throw Error('size');chunks.push(value);}}finally{reader.cancel().catch(()=>{});}return await new Blob(chunks).text();}

function saveAssert(ok){if(!ok)throw Error('invalid-save');}
const record=v=>v!==null&&typeof v==='object'&&!Array.isArray(v);
const finite=v=>typeof v==='number'&&Number.isFinite(v);
const nonnegative=v=>Number.isSafeInteger(v)&&v>=0;
function checkTree(v,depth=0,budget={n:0}){saveAssert(depth<25&&++budget.n<300000);if(v===null||typeof v==='boolean')return;if(typeof v==='number'){saveAssert(finite(v));return;}if(typeof v==='string'){saveAssert(v.length<=12000&&!/[<>]/.test(v));return;}saveAssert(typeof v==='object');if(Array.isArray(v)){saveAssert(v.length<=20000);v.forEach(x=>checkTree(x,depth+1,budget));}else for(const [k,x] of Object.entries(v)){saveAssert(!['__proto__','prototype','constructor'].includes(k)&&k.length<100);checkTree(x,depth+1,budget);}}
function normalizeSave(input){
 saveAssert(record(input)&&record(input.G));checkTree(input);
 const copy=JSON.parse(JSON.stringify(input)),g=copy.G;saveAssert(Array.isArray(g.r)&&g.r.length>0);const ids=new Set();
 saveAssert([undefined,0,1,false,true].includes(g.ivq));g.r.forEach(m=>{saveAssert(record(m)&&typeof m.id==='string'&&Object.hasOwn(M,m.id)&&Number.isSafeInteger(m.u)&&m.u>0&&!ids.has(m.u));ids.add(m.u);saveAssert(Number.isSafeInteger(m.lv)&&m.lv>=1&&Number.isSafeInteger(25+m.lv*m.lv*8));
  if(m.nick!==undefined)saveAssert(typeof m.nick==='string'&&m.nick.length<=20&&!/[<>\u0000-\u001f]/.test(m.nick));if(m.fav!==undefined)saveAssert(typeof m.fav==='boolean');m.xp??=0;m.s??=0;m.p=m.p===true?1:m.p===false?0:m.p??0;saveAssert(nonnegative(m.xp)&&m.xp<xn(m)&&nonnegative(m.s)&&[0,1].includes(m.p));
  if(m.sk!==undefined)saveAssert(Array.isArray(m.sk)&&m.sk.length<=Object.keys(SKL).length&&new Set(m.sk).size===m.sk.length&&m.sk.every(k=>typeof k==='string'&&Object.hasOwn(SKL,k)));
  if(m.pt!==undefined){saveAssert(record(m.pt));for(const [k,v] of Object.entries(m.pt))saveAssert(Object.hasOwn(SKL,k)&&nonnegative(v)&&v<=10);}
  if(m.t!==undefined)saveAssert(Array.isArray(m.t)&&m.t.length<=4&&m.t.every(v=>nonnegative(v)&&v<=5));
  if(m.iv!==undefined){saveAssert(Array.isArray(m.iv)&&m.iv.length===4);if(g.ivq){saveAssert(m.iv.every(v=>nonnegative(v)&&v<=16));m.iv=m.iv.map(v=>+(.92+v/100).toFixed(2));}saveAssert(m.iv.every(v=>finite(v)&&v>=.92-1e-9&&v<=1.08+1e-9));}else m.iv=[1,1,1,1];
  if(m.by!==undefined)saveAssert(typeof m.by==='string');for(const k of ['up','gl','hue'])if(m[k]!==undefined)saveAssert(finite(m[k]));
  saveAssert(m.up===undefined||(nonnegative(m.up)&&m.up<=5));saveAssert(m.gl===undefined||(nonnegative(m.gl)&&m.gl<=4));
  saveAssert(finite(m.hp)&&m.hp>=0&&Number.isSafeInteger(mx(m)));m.hp=Math.min(mx(m),m.hp);if(m.mp!==undefined)saveAssert(finite(m.mp)&&m.mp>=0&&m.mp<=mpmax(m));
  if(m.st!==undefined)saveAssert(['s','l','g'].includes(m.st));if(m.sta!==undefined)saveAssert([0,'b','f',null].includes(m.sta));if(m.df!==undefined)saveAssert([0,1,'brace','iron',null].includes(m.df));delete m.e;
 });delete g.ivq;saveAssert(g.r.filter(m=>m.p).length>=1&&g.r.filter(m=>m.p).length<=3);
 g.g??=0;g.cl??=0;g.rg??=0;saveAssert(nonnegative(g.g)&&nonnegative(g.cl)&&Number.isInteger(g.rg)&&g.rg>=0&&g.rg<REG.length);
 g.nu??=Math.max(...ids)+1;saveAssert(Number.isSafeInteger(g.nu)&&g.nu>Math.max(...ids));
 g.it??={h:1,l:1,e:0};saveAssert(record(g.it));for(const [k,v] of Object.entries(g.it))saveAssert(['h','hh','l','e','a','b','r'].includes(k)&&nonnegative(v));for(const k of ['h','l','e'])g.it[k]??=0;
 for(const k of ['seen','got','rc','rd','bk','explore','labLog','metalStudy']){if(['seen','got','rc'].includes(k))g[k]??={};saveAssert(g[k]===undefined||record(g[k]));}
 for(const k of ['seen','got'])for(const [id,v] of Object.entries(g[k]))saveAssert(Object.hasOwn(M,id)&&[0,1,false,true].includes(v));
 for(const k of ['rc','rd'])for(const [id,v] of Object.entries(g[k]||{}))saveAssert(/^\d+$/.test(id)&&[0,1,false,true].includes(v));
 for(const [key,v] of Object.entries(g.bk||{}))saveAssert(/^[0-7]:[mb]$/.test(key)&&[0,1,false,true].includes(v));
 for(const [key,v] of Object.entries(g.explore||{})){const region=RESEARCH_REGIONS.find(r=>r.key===key);saveAssert(region&&record(v)&&record(v.found)&&[undefined,false,true].includes(v.claimed));for(const [id,flag] of Object.entries(v.found))saveAssert(region.points.some(p=>p.id===id)&&[0,1,true,false].includes(flag));}
 for(const [key,v] of Object.entries(g.labLog||{}))saveAssert(Object.hasOwn(REACTION_RULES,key)&&record(v)&&nonnegative(v.count)&&Number.isInteger(v.region)&&v.region>=0&&v.region<REG.length&&typeof v.facility==='string');
 for(const [id,v] of Object.entries(g.metalStudy||{}))saveAssert(['Ag','Au','Pt'].includes(id)&&[true,false,0,1].includes(v));
 if(g.ptResearch!==undefined)saveAssert(['ready','used'].includes(g.ptResearch));
 saveAssert(g.cry===undefined||(Array.isArray(g.cry)&&g.cry.every(c=>record(c)&&typeof c.s==='string'&&Object.hasOwn(SKL,c.s)&&nonnegative(c.p)&&c.p<=10)));
 if(g.wx!==undefined)saveAssert(['sun','rain','wind'].includes(g.wx));for(const k of ['bc','rn','_rn','cht','wt','inv','heal'])if(g[k]!==undefined)saveAssert(finite(g[k])&&g[k]>=0);
 for(const k of ['px','py','x','y'])if(g[k]!==undefined)saveAssert(finite(g[k])&&g[k]>=0&&g[k]<=2000);
 for(const key of ['extras','misses','medals','medalMap','variants','teams'])if(g[key]!==undefined)saveAssert(record(g[key]));
 for(const x of Object.values(g.extras||{}))saveAssert(record(x));
 if(g.battleSpeed!==undefined)saveAssert([1,2,3].includes(g.battleSpeed));
 if(g.interior!==undefined)saveAssert([0,1,2,3].includes(g.interior));
 for(const m of g.r){
   if(m.site!==undefined)saveAssert(nonnegative(m.site)&&m.site<6);
   for(const k of ['battles','victories'])if(m[k]!==undefined)saveAssert(nonnegative(m[k]));
 }
 if(g.av!==undefined){saveAssert(nonnegative(g.av));if(g.av!==0&&!ids.has(g.av))g.av=0;}
 if(g.chs!==undefined)saveAssert(Array.isArray(g.chs)&&g.chs.every(c=>record(c)&&finite(c.x)&&finite(c.y)&&[0,1,true,false,undefined].includes(c.open)));
 const enemies=copy.E??[];saveAssert(Array.isArray(enemies)&&enemies.length<=100);enemies.forEach(e=>{saveAssert(record(e)&&typeof e.id==='string'&&Object.hasOwn(M,e.id)&&Number.isSafeInteger(e.lv)&&e.lv>=1&&finite(e.x)&&finite(e.y));if(e.boss!==undefined)saveAssert(['m','b'].includes(e.boss));for(const k of ['a','t','lu'])if(e[k]!==undefined)saveAssert(finite(e[k]));});copy.E=enemies;
 for(const fn of lab.validate)fn(g);if(copy.battle)validateBattle(copy.battle,g,enemies);else delete copy.battle;
 return copy;
}
function refKey(m){return m?`${m.e?'e':'p'}:${m.u}`:null;}
function packAction(a){return {u:refKey(a.u),c:a.c,t:refKey(a.t),...(a.i===undefined?{}:{i:a.i})};}
function packBattle(b){return {P:b.P.map(m=>m.u),Ep:b.Ep,ref:b.ref||null,refIndex:E.indexOf(b.ref),ph:b.ph,ci:b.ci||0,cmds:(b.cmds||[]).map(packAction),replayActions:b.replayActions?.map(packAction),gg:b.gg||0,sp:b.sp||{},mp:b.mp||{},pend:b.pend??null,pi:b.pi??null,lure:b.lure||0,bonded:b.bonded||0,ended:b.ended||0,env:b.env||null,msg:b.msg||'',turn:b.turn||1,participants:b.participants||b.P.map(m=>m.u),eligible:b.eligible||G.r.map(m=>m.u),rngState:b.rngState||1,enemySerial:b.enemySerial||0};}
function saveEnvelope(){return {v:3,G,E,...(B3?{battle:packBattle(B3)}:{})};}
function validateBattle(b,g,enemies){
 const owned=new Map(g.r.map(m=>[m.u,m]));saveAssert(record(b)&&Array.isArray(b.P)&&b.P.length>0&&b.P.length<=3&&new Set(b.P).size===b.P.length&&b.P.every(u=>owned.has(u)));
 saveAssert(Array.isArray(b.Ep)&&b.Ep.length>0&&b.Ep.length<=3);const enemyIds=new Set();b.Ep.forEach(m=>{saveAssert(record(m)&&typeof m.id==='string'&&Object.hasOwn(M,m.id)&&typeof m.u==='string'&&/^e\d+$/.test(m.u)&&!enemyIds.has(m.u));enemyIds.add(m.u);saveAssert(Number.isSafeInteger(m.lv)&&m.lv>=1&&finite(m.hp)&&m.hp>=0&&['s','l','g'].includes(m.st));for(const k of ['bh','ba','bd'])if(m[k]!==undefined)saveAssert(finite(m[k])&&m[k]>0&&m[k]<=10);if(m.iv!==undefined)saveAssert(Array.isArray(m.iv)&&m.iv.length===4&&m.iv.every(v=>finite(v)&&v>=.92-1e-9&&v<=1.08+1e-9));if(m.sta!==undefined)saveAssert([0,'b','f',null].includes(m.sta));if(m.df!==undefined)saveAssert([0,1,'brace','iron',null].includes(m.df));if(m.boss!==undefined)saveAssert(['m','b'].includes(m.boss));for(const key of ['fled','sc','nobond'])if(m[key]!==undefined)saveAssert([0,1,false,true].includes(m[key]));saveAssert(m.hp<=mx(m));});
 saveAssert(['tac','cmd','it','mv','swp','resume','review'].includes(b.ph)&&Number.isInteger(b.ci)&&b.ci>=0&&b.ci<=3&&finite(b.gg)&&b.gg>=0&&b.gg<=100);
 if(['cmd','it','mv','swp'].includes(b.ph))saveAssert(b.ci<b.P.length&&owned.get(b.P[b.ci]).hp>0);saveAssert(b.pi===null||nonnegative(b.pi)||b.pi===-2||['hl','hhl','mpa','mpb'].includes(b.pi));
 for(const key of ['participants','eligible'])saveAssert(Array.isArray(b[key])&&new Set(b[key]).size===b[key].length&&b[key].every(u=>owned.has(u)));saveAssert(b.P.every(u=>b.participants.includes(u)));
 saveAssert(nonnegative(b.rngState)&&b.rngState>0&&b.rngState<=4294967295&&nonnegative(b.turn)&&b.turn>=1&&nonnegative(b.enemySerial));
 for(const key of ['lure','bonded','ended'])saveAssert([0,1,false,true].includes(b[key]));saveAssert([null,'magma','ice'].includes(b.env)&&typeof b.msg==='string'&&[null,'atk','sk','sc','el','mv','al','rv'].includes(b.pend));
 const refs=new Set([...g.r.map(m=>'p:'+m.u),...b.Ep.map(m=>'e:'+m.u)]),commands=new Set(['atk','sk','sc','el','mv','hl','hhl','lu','mpa','mpb','riv','sw','run','df','ult','fl','care','bossCast']);
 const actions=a=>{saveAssert(Array.isArray(a)&&a.length<=6);a.forEach(x=>{saveAssert(record(x)&&refs.has(x.u)&&commands.has(x.c)&&(x.t==null||refs.has(x.t)));if(x.i!==undefined)saveAssert(nonnegative(x.i));});};actions(b.cmds);if(b.replayActions!==undefined)actions(b.replayActions);if(b.ph==='resume')saveAssert(Array.isArray(b.replayActions));
 for(const k of ['mp','sp']){saveAssert(record(b[k]));for(const [uid,v] of Object.entries(b[k])){const m=owned.get(+uid);saveAssert(m&&nonnegative(v)&&v<=(k==='mp'?mpmax(m):5));}}
 if(b.ref!==null){saveAssert(record(b.ref)&&typeof b.ref.id==='string'&&Object.hasOwn(M,b.ref.id)&&Number.isSafeInteger(b.ref.lv)&&b.ref.lv>=1);if(b.ref.origin!==undefined)saveAssert(nonnegative(b.ref.origin)&&b.ref.origin<8);if(b.ref.arena!==undefined)saveAssert(nonnegative(b.ref.arena)&&b.ref.arena>=1&&b.ref.arena<=4);if(b.ref.boss!==undefined)saveAssert(['m','b'].includes(b.ref.boss));}
 saveAssert(Number.isInteger(b.refIndex)&&b.refIndex>=-1&&b.refIndex<enemies.length);
}
function unpackBattle(b){const members=new Map(G.r.map(m=>['p:'+m.u,m]));b.Ep.forEach(m=>{m.e=1;members.set('e:'+m.u,m);});const unpack=a=>({...a,u:members.get(a.u),t:a.t?members.get(a.t):undefined});return {...b,P:b.P.map(u=>members.get('p:'+u)),ref:b.refIndex>=0?E[b.refIndex]:b.ref,cmds:b.cmds.map(unpack),replayActions:b.replayActions?.map(unpack)};}
function installSave(data){FUSEQ9='';CDEL=0;SCODE='';stage8Welcome='';HEALDISMISS11=null;G=data.G;E=data.E;B=null;B3=data.battle?unpackBattle(data.battle):null;S=B3?'b3':'field';battleBusy=false;battleCheckpoint=null;saveQuarantined=false;F={a:0,b:0,c:0};FSEL='';HPSEL='';CSEL=-1;CCF='';LASTF=null;noUp();if(!B3)G.r.forEach(m=>{if(m.sta!==undefined)m.sta=0;if(m.df!==undefined)m.df=0;if(m.st!==undefined)m.st=BS[m.id]||'l';});if(!B3&&G.r.every(m=>m.hp<=0)){G.r.forEach(m=>m.hp=1);G.px=360;G.py=840;msg='全員が倒れていたため、研究所で目を覚ましました。';}CT=terrain(G.rg||0);}
function persistRaw(raw){try{if(lastGoodSave&&lastGoodSave!==raw){try{localStorage.setItem('am1.backup',lastGoodSave)}catch(_){}}localStorage.setItem('am1',raw);lastGoodSave=raw;saveFailed=false;$('storageAlert')?.remove();return true;}catch(_){saveFailed=true;storageAlert('保存できませんでした。空き容量やブラウザ設定を確認し、探索へ戻ったらセーブコードを保管してください。');return false;}}
save=function(){if(saveQuarantined||S==='title')return false;const raw=battleBusy&&battleCheckpoint?battleCheckpoint:JSON.stringify(saveEnvelope());return raw===lastGoodSave||persistRaw(raw);};
load=function(){let raw=null;try{raw=localStorage.getItem('am1');if(raw){saveAssert(raw.length<=8*1024*1024);const data=normalizeSave(JSON.parse(raw));installSave(data);lastGoodSave=raw;if(B3)B3.msg=B3.ph==='resume'?'戦闘を復元しました。行動途中だったターンは開始時点から同じ抽選で再開します。':'戦闘を復元しました。続きの操作を選んでください。';return;}}catch(_){try{const backup=localStorage.getItem('am1.backup');if(backup){const data=normalizeSave(JSON.parse(backup));installSave(data);lastGoodSave=backup;storageAlert('直近の保存を読み込めなかったため、予備の保存から復元しました。');return;}}catch(_){}newG();if(!raw){storageAlert('ブラウザの保存機能が使えません。遊び終わる前にセーブコードを控えてください。');return}saveQuarantined=true;storageAlert('保存データを読み込めませんでした。元の保存は上書きしていません。セーブコードや手動スロットから復元してください。');return;}newG();};
codeIn=async function(){if(B3){msg='戦闘を終えて探索へ戻ってから読み込んでください。';return;}const text=($('sc').value||'').trim();try{saveAssert(text.length>0&&text.length<=2*1024*1024);let input;if(text.startsWith('AM2.'))input={G:JSON.parse(await unzipBounded(ub64(text.slice(4)))),E:[]};else input=JSON.parse(decodeURIComponent(escape(atob(text))));const data=normalizeSave(input);delete data.battle;installSave(data);SCODE='';msg='セーブコードを読み込みました。';save();draw();}catch(_){msg='コードが正しくありません。現在の進行データは変更していません。';draw();}};
const expeditionCodeOut=codeOut;codeOut=async function(){if(B3){msg='戦闘を終えて探索へ戻ってからコードを書き出してください。';return;}return expeditionCodeOut();};
sinfo=function(n){try{const raw=localStorage.getItem('am_s'+n);if(!raw)return null;const s=JSON.parse(raw),d=normalizeSave(s);saveAssert(!d.battle&&finite(s.t)&&s.t>=0);return {...s,...d,rg:d.G.rg||0,lv:Math.max(...d.G.r.filter(m=>m.p).map(m=>m.lv)),n:d.G.r.length};}catch(_){return null;}};
const expeditionSaveHandler=HD.sv;HD.sv=function(x){if(B3)return;if(x==='imp')return codeIn();if(x==='exp')return codeOut();if(/^l[123]$/.test(x)){const n=+x[1],d=sinfo(n);if(!d){msg='このスロットは空か、データが正しくありません。現在の進行は変更していません。';return draw();}installSave(d);msg=`スロット${n}をロードしました。`;save();return draw();}if(x==='del'&&CDEL){try{localStorage.removeItem('am1.backup')}catch(_){}lastGoodSave=null;saveQuarantined=false;}return expeditionSaveHandler(x);};

// Non-consuming metal studies and one research encounter; no recipe chemistry is invented.
function platinumResearchReady(){return (G.rg||0)>=5&&topLv()>=REG[5][2]&&G.explore?.[RESEARCH_REGIONS[5].key]?.claimed===true&&G.ptResearch!=='used';}
function metalLabHTML(){return `<section class="msg"><b>貴金属の比較研究</b><p><small>仲間を所持したまま研究を報告できます。仲間は消費しません。各研究の初回報酬は100Gです。</small></p>${['Ag','Au','Pt'].map(id=>`<div class="row"><span>${M[id][1]} ${M[id][0]}</span><button data-a="metal:${id}" ${G.metalStudy?.[id]||!G.r.some(m=>m.id===id)?'disabled':''}>${G.metalStudy?.[id]?'✓ 報告済み':'研究を報告する'}</button></div>`).join('')}<p><b>プラチナ観測依頼</b><br><small>化合物の湖の3件の調査を報告すると、化合物の湖以降の研究所でプラチナと1回確定遭遇できます。ボンドの成功は保証されません。</small></p><button data-a="metal:encounter" ${platinumResearchReady()?'':'disabled'}>${G.ptResearch==='used'?'✓ 観測依頼は実施済み':'プラチナの観測へ出発する'}</button><p><small>貴金属は遭遇した最初のターンには逃走しません。2ターン目以降の逃走行動率：銅20％・銀30％・金40％・プラチナ45％。通常の出現率と属性・状態変化の無効特性は維持しています。攻撃力50を超えてもボンド計算への寄与が緩やかに伸びるようになりました。</small></p></section>`;}
const expeditionInspect=inspectResearch;inspectResearch=function(){const out=expeditionInspect();if(S==='field'&&nearPoint()?.id==='base'){const close=$('researchDialog')?.querySelector('.dialog-close');if(close)close.insertAdjacentHTML('beforebegin',metalLabHTML());}return out;};
HD.metal=x=>{if(S!=='field'||nearPoint()?.id!=='base')return;if(x==='encounter'){if(!platinumResearchReady())return;G.ptResearch='used';closeResearch();return fight({id:'Pt',lv:rnd(1,3)+Math.floor(topLv()/3)+(G.rg||0)+1,quest:'platinum'});}if(!['Ag','Au','Pt'].includes(x)||G.metalStudy?.[x]||!G.r.some(m=>m.id===x))return;G.metalStudy=G.metalStudy||{};G.metalStudy[x]=true;G.g+=100;save();inspectResearch();};
const expeditionJournal=researchJournal;researchJournal=function(){const out=expeditionJournal();const close=$('researchDialog')?.querySelector('.dialog-close');if(close)close.insertAdjacentHTML('beforebegin',`<section class="msg"><b>研究所の追加依頼</b><p><small>銀・金・プラチナの比較研究を報告できます。化合物の湖の調査報告後は、プラチナとの初回確定遭遇も利用できます。研究所で案内を確認してください。</small></p></section>`);return out;};
const expeditionSaveUI=saveUI;saveUI=function(){const out=expeditionSaveUI();const sub=document.querySelector('#app .sub');if(sub)sub.textContent='戦闘も自動保存します。行動途中の再読み込みでは、同じ抽選でそのターンを開始時点から再開します。端末間のコード引き継ぎは探索中に行ってください。';return out;};

// Stage 1: individual identity and reversible battle commands.
function htmlText(value){return String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
function unitName(m){const n=htmlText(m.nick||BESTIARY[m.id]?.name||M[m.id][0]);return m.e?`敵${B3?B3.Ep.indexOf(m)+1:''} ${n}`:`${n} #${String(m.u).padStart(3,'0')}`;}
function battleName(m){const i=B3?.P.indexOf(m)??-1;return `${i>=0?['①','②','③'][i]+' ':''}${unitName(m)}`;}
function actionName(a){return ({atk:'攻撃',sk:lab.moveName(a.u.id),df:'防御',sc:'全員でボンド',hl:'回復薬',hhl:'大回復薬',lu:'誘引剤',mpa:'MP回復剤',mpb:'大MP回復剤',riv:'蘇生薬',sw:'入れ替え',ult:'必殺',run:'逃げる',care:'回復優先'})[a.c]||(a.c==='mv'?movesOf(a.u)[a.i]?.n:'行動')||'技';}
const identityBattleUnit=battleUnit;
battleUnit=function(m,side,i){let out=identityBattleUnit(m,side,i);const acting=B3?.acting===m,choosing=side==='p'&&B3?.ph==='cmd'&&B3.ci===i;out=out.replace('class="u','class="u'+(acting?' acting-unit':choosing?' choosing-unit':''));out=out.replace(`${M[m.id][0]} Lv${m.lv}`,`${side==='p'?['①','②','③'][i]+' ':`敵${i+1} `}${htmlText(m.nick||BESTIARY[m.id]?.name||M[m.id][0])} Lv${m.lv}`);return out.replace('</div>',`</div><small class="unit-identity">${side==='p'?'#'+String(m.u).padStart(3,'0'):''} ${acting?'▶ 行動中':choosing?'▼ 指示中':''}</small>`);};
push=function(c,t,i){const b=B3;if(!b||b.ph!=='cmd'||battleBusy)return;if(c==='sc'){b.cmds=[{u:al(b.P)[0],c,t}];b.pend=null;b.ph='review';b.ci=b.P.length;b.msg='全員でボンドします。個別の指示は使いません。';return draw3();}const u=b.P[b.ci];if(!u||u.hp<=0)return;b.cmds.push({u,c,t,i});b.pend=null;b.pi=null;do b.ci++;while(b.P[b.ci]&&b.P[b.ci].hp<=0);if(b.ci>=b.P.length){b.ph='review';b.msg='指示を確認して「行動開始」を押してください。';}else b.msg=`${battleName(b.P[b.ci])}はどうする？`;draw3();};
HD.bback=()=>{const b=B3;if(!b||battleBusy||!['cmd','review','it','mv','swp'].includes(b.ph))return;if(b.pend){b.pend=null;b.pi=null;b.ph='cmd';}else if(['it','mv','swp'].includes(b.ph))b.ph='cmd';else if(b.cmds.length){const a=b.cmds.pop();b.ci=b.P.indexOf(a.u);b.ph='cmd';}else{b.ph='tac';b.ci=0;}b.msg=b.ph==='cmd'?`${battleName(b.P[b.ci])}はどうする？`:'作戦を選ぼう。';draw3();};
HD.bstart=()=>{if(B3?.ph==='review'&&!battleBusy)return run();};
HD.bond=()=>{const b=B3;if(!b||b.ph!=='tac'||b.bonded||!al(b.Ep).some(e=>!e.nobond))return;b.ph='cmd';b.ci=b.P.findIndex(m=>m.hp>0);b.cmds=[];cm('sc');};
const unifiedMoves=MVH;
MVH=function(b,u){return `<div class="skill-menu-label">固有技（MP消費なし）</div><button data-a="bskill:" ${(b.sp[u.u]??5)>0?'':'disabled'}>${lab.moveName(u.id)}<small>残り${b.sp[u.u]??5}回</small></button><div class="skill-menu-label">習得した特技（MPを消費）</div>`+unifiedMoves(b,u);};
HD.bskill=()=>{if(B3?.ph==='mv'){B3.ph='cmd';cm('sk');}};
const identityExec=exec;exec=async function(a){if(!B3)return;B3.acting=a.u;draw3();try{return await identityExec(a);}finally{if(B3){delete B3.acting;draw3();}}};
const identitySay=say;say=async function(t){if(B3?.acting)t=`【${battleName(B3.acting)}】 ${t}`;return identitySay(t);};
const accessibleDraw3=draw3;draw3=function(){accessibleDraw3();const b=B3;if(!b)return;const turnLabel=document.querySelector('#app > .sub');if(turnLabel)turnLabel.insertAdjacentHTML('beforeend',`<button class="battle-sound" data-a="snd:" aria-label="音を切り替える">音 ${snd?'ON':'OFF'}</button>`);const panel=document.querySelector('#app > .cmd');if(!panel)return;panel.classList.add('battle-controls');const header=document.createElement('div');header.className='command-owner';header.textContent=b.ph==='run'?(b.acting?`▶ ${battleName(b.acting)} 行動中`:'行動中'):b.ph==='review'?'指示の確認':b.ph==='tac'?'パーティの作戦':`▼ ${b.P[b.ci]?battleName(b.P[b.ci]):''} 指示中`;panel.prepend(header);
 if(b.ph==='tac'){panel.innerHTML=header.outerHTML+`<button data-a="tac:c">指示を選ぶ</button><button data-a="bond:" ${b.bonded||!al(b.Ep).some(e=>!e.nobond)?'disabled':''}>全員でボンド</button><button data-a="tac:g">ガンガンいこうぜ</button><button data-a="tac:m">みんながんばれ</button><button data-a="tac:i">いのちだいじに</button><button data-a="tac:r" ${b.ref?.boss?'disabled':''}>逃げる</button>`;}
 if(b.ph==='cmd'){panel.innerHTML=header.outerHTML+(b.pend?`<p class="target-help">${['rv','al'].includes(b.pend)?'味方':'敵'}を選んでください。光っている枠をタップ。</p>`:`<button data-a="cm:atk">攻撃</button><button data-a="mv:menu">技</button><button data-a="cm:df">防御</button><button data-a="it:menu">アイテム</button><button data-a="sw:menu" ${b.ref?.arena?"disabled":""}>入れ替え</button>${b.gg>=100?'<button data-a="cm:ult">必殺！</button>':''}`);}
 if(b.ph==='review')panel.innerHTML=header.outerHTML+`<button class="primary-action" data-a="bstart:">行動開始</button>`;
 if(['cmd','review','it','mv','swp'].includes(b.ph))panel.insertAdjacentHTML('beforeend','<button data-a="bback:">戻る・指示を直す</button>');
 if(b.cmds?.length&&b.ph!=='run')panel.insertAdjacentHTML('beforeend',`<div class="command-plan"><small>選択した指示（実際の行動順は防御・素早さなどで決まります）</small>${b.cmds.map(a=>`<div>${battleName(a.u)}：${actionName(a)}${a.t?' → '+battleName(a.t):a.c==='sw'?' → '+unitName(G.r.find(m=>m.u===a.i)):''}</div>`).join('')}</div>`);
 tactics.render();
};
SWH=function(b){const all=G.r.filter(m=>!b.P.includes(m)&&m.hp>0),page=Math.max(0,Math.min(b.swapPage||0,Math.ceil(all.length/12)-1)),rows=all.slice(page*12,page*12+12);return rows.map(m=>`<button data-a="sw:${m.u}">${unitName(m)} Lv${m.lv}<small>HP ${m.hp}/${mx(m)}・MP ${b.mp[m.u]??m.mp??mpmax(m)}/${mpmax(m)}</small></button>`).join('')+(all.length>12?`<button data-a="swpage:${page-1}" ${page?'':'disabled'}>前へ</button><button data-a="swpage:${page+1}" ${(page+1)*12<all.length?'':'disabled'}>次へ</button>`:'')+(!all.length?'<p>入れ替えられる仲間がいません。</p>':'');};
HD.swpage=x=>{if(B3?.ph==='swp'){B3.swapPage=Math.max(0,+x);draw3();}};

// Stage 2: a bounded roster, individual details, and consistent navigation.
const ROSTER={q:'',filter:'all',sort:'recent',skill:'',page:0,selected:0,scroll:0};
function rosterRows(){const q=ROSTER.q.trim().toLocaleLowerCase();let rows=G.r.filter(m=>(!q||`${M[m.id][0]} ${M[m.id][1]} ${m.id} ${BESTIARY[m.id]?.name||''} ${m.nick||''} #${String(m.u).padStart(3,'0')}`.toLocaleLowerCase().includes(q))&&({all:true,party:!!m.p,reserve:!m.p,sp:(m.s||0)>0,fav:!!m.fav})[ROSTER.filter]);if(ROSTER.skill)rows=rows.filter(m=>{gsk(m);return m.sk.includes(ROSTER.skill)});return rows.sort((a,b)=>ROSTER.sort==='level'?b.lv-a.lv||a.u-b.u:ROSTER.sort==='sp'?(b.s||0)-(a.s||0)||a.u-b.u:ROSTER.sort==='type'?a.id.localeCompare(b.id)||a.u-b.u:b.u-a.u);}
function rosterButton(m){return `<button class="roster-row${m.u===ROSTER.selected?' selected':''}" data-a="roster:open.${m.u}" aria-pressed="${m.u===ROSTER.selected}"><span class="roster-portrait ${glc(m)}" style="filter:hue-rotate(${m.hue||0}deg)">${chr(m.id)}</span><span><b>${htmlText(m.nick||BESTIARY[m.id]?.name||M[m.id][0])}${m.fav?' ★':''}${m.shiny?' ✦色違い':''}</b><small>${M[m.id][1]} ${short(m.id)} #${String(m.u).padStart(3,'0')} ・ Lv${m.lv}${m.p?' ・編成中':''}</small><small>HP ${Math.ceil(m.hp)}/${mx(m)} ・ SP ${m.s||0}</small></span><span aria-hidden="true">›</span></button>`;}
function rosterDetail(m){gsk(m);const choices=rosterRows(),pos=choices.indexOf(m),spHint=typeof nextSPHint==='function'?nextSPHint(m):'レベルアップでSPを獲得します。';return `<section class="roster-detail" data-uid="${m.u}" aria-label="仲間の詳細"><header class="detail-top"><button data-a="roster:close">一覧へ戻る</button><button data-a="roster:prev" ${pos>0?'':'disabled'}>前の仲間</button><button data-a="roster:next" ${pos>=0&&pos<choices.length-1?'':'disabled'}>次の仲間</button></header><div class="detail-face ${glc(m)} ${m.shiny?'prismatic':''}" style="filter:hue-rotate(${m.hue||0}deg)">${chr(m.id)}</div><h2>${unitName(m)}</h2><p>${M[m.id][0]} ${M[m.id][1]} ・ Lv${m.lv}${m.p?' ・編成中':''}</p><p>HP ${Math.ceil(m.hp)}/${mx(m)} ・ MP ${m.mp??mpmax(m)}/${mpmax(m)}<br>攻撃 ${stt(m,4)} ・ 防御 ${stt(m,5)} ・ 素早さ ${stt(m,6)}</p><small>${TN[TR[m.id]]}<br>組成差 ${ivs(m)}${m.by?'<br>配合：'+htmlText(m.by):''}</small><div class="detail-actions"><button data-a="roster:party.${m.u}" ${(m.p&&party().length<=1)||(!m.p&&party().length>=3)?'disabled':''}>${m.p?'控えへ戻す':'パーティに入れる'}</button><button data-a="roster:fav.${m.u}" aria-pressed="${!!m.fav}">${m.fav?'★ お気に入り':'☆ お気に入りにする'}</button></div><label class="nickname-label">ニックネーム（20文字まで）<input id="rosterNickname" maxlength="20" value="${htmlText(m.nick||'')}" placeholder="省略すると元の名前を表示"></label><button data-a="roster:name.${m.u}">名前を保存</button><p class="sp-summary"><b>未使用SP ${m.s||0}</b><small>${spHint}</small></p>${skUI(m)}<section class="detail-medicine"><b>この仲間に回復薬を使う</b><div class="detail-actions">${Object.entries(HEAL_ITEMS).map(([k,v])=>`<button data-a="hp:use.${k}.${m.u}" ${G.it[k]>0&&m.hp>0&&m.hp<mx(m)?'':'disabled'}>${v.n} ×${G.it[k]||0}<small>HP＋${v.amount}</small></button>`).join('')}</div></section><details class="danger-management" ${CCF.startsWith(m.u+'.')?'open':''}><summary>仲間の管理：手放して結晶にする</summary><p>この仲間はいなくなります。引き継ぐスキルを1つ選んでください。確認後、もう一度押すと確定します。</p>${m.sk.map((s,i)=>`<button data-a="cr:${m.u}.${i}">${CCF===m.u+'.'+i?'確定：この仲間を手放す':'手放して「'+SKL[s].n+'」の結晶にする'}（${Math.floor((m.pt[s]||0)/2)}pt）</button>`).join('')}</details></section>`;}
function rosterScreen(){const m=G.r.find(m=>m.u===ROSTER.selected),rows=rosterRows(),pages=Math.max(1,Math.ceil(rows.length/20));ROSTER.page=Math.min(ROSTER.page,pages-1);$('app').innerHTML=`<h1>仲間・育成</h1><p class="sub">所持 ${G.r.length}体 ／ パーティ ${party().length}/3体。詳細から編成・育成できます。</p><section class="party-strip" aria-label="現在のパーティ">${party().map((m,i)=>`<button data-a="roster:open.${m.u}" class="${m.u===ROSTER.selected?'on':''}"><span>${chr(m.id)}</span><b>${['①','②','③'][i]} ${htmlText(m.nick||BESTIARY[m.id]?.name||M[m.id][0])}</b><small>#${String(m.u).padStart(3,'0')} ・ Lv${m.lv}</small></button>`).join('')}</section>${msg?`<div class="msg" role="status">${htmlText(msg)}</div>`:''}<div class="roster-layout${m?' has-detail':''}"><section class="roster-index"><form class="roster-tools" onsubmit="event.preventDefault();HD.roster('search')"><label>名前・元素記号で探す<input id="rosterSearch" value="${htmlText(ROSTER.q)}" placeholder="例：水素・H・#012"><button type="submit">検索</button></label><div><label>絞り込み<select onchange="rosterOption('filter',this.value)">${[['all','全員'],['party','編成中'],['reserve','控え'],['sp','SPあり'],['fav','お気に入り']].map(([v,n])=>`<option value="${v}" ${ROSTER.filter===v?'selected':''}>${n}</option>`).join('')}</select></label><label>並べ替え<select onchange="rosterOption('sort',this.value)">${[['recent','仲間になった順'],['level','レベル順'],['sp','未使用SP順'],['type','種類順']].map(([v,n])=>`<option value="${v}" ${ROSTER.sort===v?'selected':''}>${n}</option>`).join('')}</select></label></div><label>スキル系統<select onchange="rosterOption('skill',this.value)"><option value="">すべての系統</option>${Object.entries(SKL).map(([k,v])=>`<option value="${k}" ${ROSTER.skill===k?'selected':''}>${v.n}</option>`).join('')}</select></label><button type="button" data-a="roster:reset">検索条件をリセット</button></form><p class="sub">該当 ${rows.length}体 ・ ${ROSTER.page+1}/${pages}ページ</p>${pages>1?`<div class="detail-actions"><button data-a="roster:page.${ROSTER.page-1}" ${ROSTER.page>0?'':'disabled'}>前の20体</button><button data-a="roster:page.${ROSTER.page+1}" ${ROSTER.page+1<pages?'':'disabled'}>次の20体</button></div>`:''}<div class="roster-list">${rows.slice(ROSTER.page*20,ROSTER.page*20+20).map(rosterButton).join('')||'<p>条件に合う仲間がいません。</p>'}</div><div class="detail-actions"><button data-a="roster:page.${ROSTER.page-1}" ${ROSTER.page>0?'':'disabled'}>前の20体</button><button data-a="roster:page.${ROSTER.page+1}" ${ROSTER.page+1<pages?'':'disabled'}>次の20体</button></div><details class="roster-crystals"><summary>スキル結晶を選ぶ（${(G.cry||[]).length}個）</summary>${cryUI()}</details><details><summary>探索の操作キャラクターを選ぶ</summary>${avPick()}</details><p class="sub">戦闘に参加して生き残った仲間は経験値100％、未参加の控え・牧場の仲間は50％（生き残っている場合のみ）。倒れたまま戦闘が終わった仲間は経験値を獲得できません。</p></section>${m?rosterDetail(m):'<section class="roster-detail empty-detail"><p>仲間を選ぶと、能力とスキルを確認できます。</p></section>'}</div>${navH()}`;navDecorate();}
function rosterOption(k,v){if(!['filter','sort','skill'].includes(k))return;ROSTER[k]=v;ROSTER.page=0;ROSTER.selected=0;draw();}
HD.roster=x=>{const [a,id]=x.split('.'),m=G.r.find(m=>m.u===Number(id));if(a==='open'&&m){ROSTER.scroll=window.scrollY||0;ROSTER.selected=m.u;draw();if(innerWidth<720)window.scrollTo?.({top:0,behavior:'instant'});return;}if(a==='close'){ROSTER.selected=0;CCF='';draw();window.scrollTo?.({top:ROSTER.scroll,behavior:'instant'});return;}if(a==='prev'||a==='next'){const rows=rosterRows(),i=rows.findIndex(m=>m.u===ROSTER.selected),next=rows[i+(a==='prev'?-1:1)];if(next){ROSTER.selected=next.u;CCF='';draw();}return;}if(a==='search'){ROSTER.q=$('rosterSearch').value;ROSTER.page=0;ROSTER.selected=0;return draw();}if(a==='reset'){Object.assign(ROSTER,{q:'',filter:'all',sort:'recent',skill:'',page:0,selected:0});return draw();}if(a==='page'){ROSTER.page=Math.max(0,+id);draw();document.querySelector('.roster-tools')?.scrollIntoView?.({block:'start',behavior:'instant'});return;}if(!m)return;if(a==='party'){if(m.p&&party().length>1)m.p=0;else if(!m.p&&party().length<3)m.p=1;}else if(a==='fav')m.fav=!m.fav;else if(a==='name'){const n=$('rosterNickname').value.trim();if(n.length>20||/[<>\u0000-\u001f]/.test(n)){msg='名前は20文字以内で入力してください。';return draw();}m.nick=n;msg='名前を保存しました。';}else return;save();draw();};
const safeSkillUI=skUI;skUI=function(m){return safeSkillUI(m).replace(/<button class='skill-crystal'[\s\S]*?<\/button>/g,'');};
avPick=function(){return `<div class="msg"><b>探索の操作キャラクター</b><div class="avs">${party().map((m,i)=>`<button class="av${(G.av?m.u===G.av:m===party()[0])?' on':''}" data-a="av:${m.u}">${chr(m.id)}<small>${['①','②','③'][i]} ${unitName(m)}</small></button>`).join('')}</div></div>`;};
navH=function(){return `<nav class="nav main-nav" aria-label="メインメニュー">${[['field','探索',0],['train','仲間',3],['fuse','配合',2],['more','その他',7]].map(([k,n,i])=>`<button ${k==='more'?'data-a="more:open"':`data-a="nv:${k}"`} class="${S===k||(k==='train'&&S==='party')?'on':''}" ${S===k||(k==='train'&&S==='party')?'aria-current="page"':''}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="${icons[i]}"/></svg>${n}</button>`).join('')}</nav>`;};
HD.more=x=>{let d=$('moreMenu');if(x==='close'){d?.close();return;}if(x==='sound'){snd=+!snd;music.write();return HD.more('open');}if(x.startsWith('go.')){d?.close();return nv(x.slice(3));}if(!d){d=document.createElement('dialog');d.id='moreMenu';d.className='research-dialog';document.body.appendChild(d);}d.innerHTML=`<h2>研究所メニュー</h2><div class="cmd">${[['map','地域マップ'],['party','編成・育成'],['shop','ショップ'],['zukan','図鑑'],['save','セーブ・ロード']].map(([k,n])=>`<button data-a="more:go.${k}">${n}</button>`).join('')}<button data-a="more:sound">音 ${snd?'ON':'OFF'}</button></div><button class="dialog-close" data-a="more:close">閉じる</button>`;d.querySelector('.cmd').insertAdjacentHTML('beforeend',lab.menu.join(''));if(!d.open)d.showModal();};
const rosterDraw=draw;draw=function(){if((S==='party'||S==='train')&&location.hash!=='#sheet'){const y=window.scrollY||0,oldPanel=document.querySelector('.roster-detail'),panelY=oldPanel?.scrollTop||0,uid=oldPanel?.dataset.uid;rosterScreen();const newPanel=document.querySelector('.roster-detail');if(uid&&newPanel?.dataset.uid===uid)newPanel.scrollTop=panelY;window.scrollTo?.({top:y,behavior:'instant'});return;}return rosterDraw();};
const rosterInstall=installSave;installSave=function(d){rosterInstall(d);Object.assign(ROSTER,{selected:0,page:0,q:'',filter:'all',skill:''});};
// Keep field item targeting bounded too.
let medicinePage=0;
hpItemUI=function(){const rows=G.r.slice(medicinePage*12,medicinePage*12+12);return `<section class="msg hp-items"><b>HP回復アイテム</b><div class="cmd">${Object.entries(HEAL_ITEMS).map(([k,v])=>`<button data-a="hp:pick.${k}" ${G.it[k]>0?'':'disabled'}>${v.n} ×${G.it[k]||0}<small>HP＋${v.amount}</small></button>`).join('')}</div>${HPSEL?`<p>使う仲間を選んでください</p>${rows.map(m=>`<button class="medicine-target" data-a="hp:use.${HPSEL}.${m.u}" ${m.hp>0&&m.hp<mx(m)?'':'disabled'}>${unitName(m)}<small>HP ${Math.ceil(m.hp)}/${mx(m)}</small></button>`).join('')}<div class="cmd"><button data-a="medpage:${medicinePage-1}" ${medicinePage?'':'disabled'}>前へ</button><button data-a="medpage:${medicinePage+1}" ${(medicinePage+1)*12<G.r.length?'':'disabled'}>次へ</button><button data-a="hp:cancel">やめる</button></div>`:''}</section>`;};
HD.medpage=x=>{medicinePage=Math.max(0,+x);draw();};

// Stage 3: milestone SP applies prospectively; existing points are never recalculated.
function nextSPHint(m){const next=(Math.floor(m.lv/5)+1)*5;return `次のSP：Lv${next}で＋3（あと${next-m.lv}Lv）`;}
const milestoneSkillUI=skUI;skUI=function(m){let html=milestoneSkillUI(m);gsk(m);m.sk.forEach((s,i)=>{const p=m.pt[s]||0;if(!(m.s>0)||p>=10)html=html.replace(`class='skill-point' data-a='sp:${m.u}.${i}'`,`class='skill-point' disabled data-a='sp:${m.u}.${i}'`);});return html;};
const milestoneRoster=rosterScreen;rosterScreen=function(){milestoneRoster();const heading=document.querySelector('#app > .sub');if(heading)heading.insertAdjacentHTML('afterend','<details class="sp-policy"><summary>SPの獲得ルール</summary><p>仲間になった時のSPは3。Lv5・10・15…95に到達すると3SP増えます。レベル上限は99で、Lv1から育てたレベル分の累計SPは60です。主要ボスの初回撃破ではパーティ全員に3SP、地域調査の初回報酬は200Gと大回復薬2個です。</p><p>変更前に獲得したSP・振り分けたポイント・習得技はそのままです。高いレベルで仲間になった場合も過去のレベル分は追加されません。配合によるSP・スキルの引き継ぎは従来通りです。</p></details>');};

// Stage 4: level 99 cap, including legacy saves and every acquisition path.
const LEVEL_CAP=99;
nextSPHint=function(m){if(m.lv>=LEVEL_CAP)return 'Lv99 MAX：レベルによる追加SPはありません。';const next=(Math.floor(m.lv/5)+1)*5;return next>LEVEL_CAP?'レベルによるSP獲得はLv95までです。':`次のSP：Lv${next}で＋3（あと${next-m.lv}Lv）`;};
const cappedNormalize=normalizeSave;
normalizeSave=function(input){const data=cappedNormalize(input);for(const m of data.G.r){if(m.levelArchive!==undefined){const a=m.levelArchive;saveAssert(record(a)&&Number.isSafeInteger(a.lv)&&a.lv>LEVEL_CAP&&Number.isSafeInteger(25+a.lv*a.lv*8)&&nonnegative(a.xp)&&a.xp<25+a.lv*a.lv*8);}if(m.lv>LEVEL_CAP){m.levelArchive??={lv:m.lv,xp:m.xp};m.lv=LEVEL_CAP;}if(m.lv===LEVEL_CAP)m.xp=0;m.hp=Math.min(m.hp,mx(m));if(m.mp!==undefined)m.mp=Math.min(m.mp,mpmax(m));}data.E.forEach(e=>e.lv=Math.min(LEVEL_CAP,e.lv));if(data.battle){const b=data.battle;b.Ep.forEach(e=>{e.lv=Math.min(LEVEL_CAP,e.lv);e.hp=Math.min(e.hp,mx(e));});if(b.ref)b.ref.lv=Math.min(LEVEL_CAP,b.ref.lv);for(const m of data.G.r)if(Object.hasOwn(b.mp,m.u))b.mp[m.u]=Math.min(b.mp[m.u],mpmax(m));}return data;};
const cappedDetail=rosterDetail;rosterDetail=function(m){const xp=m.lv>=LEVEL_CAP?'レベル上限99に到達しました。':`次のレベルまで経験値 ${xn(m)-m.xp}（${m.xp}/${xn(m)}）`;return cappedDetail(m).replace('<p class="sp-summary">',`<p class="level-progress">${m.lv>=LEVEL_CAP?'<b>Lv99 MAX</b><br>':''}${xp}${m.levelArchive?`<br><small>旧データのLv${m.levelArchive.lv}・経験値${m.levelArchive.xp}は移行記録として保持しています。現在の能力はLv99基準です。SPと習得技は維持しています。</small>`:''}</p><p class="sp-summary">`);};
const cappedRosterRow=rosterButton;rosterButton=function(m){return cappedRosterRow(m).replace(`Lv${m.lv}`,`Lv${m.lv}${m.lv>=LEVEL_CAP?' MAX':''}`);};
const cappedFight=fight;fight=function(e){e.lv=Math.min(LEVEL_CAP,e.lv);return cappedFight(e);};

// Optional repeat battles; existing per-region first-clear flags remain authoritative.
function rematchLevel(k,tier){return Math.min(99,REG[G.rg||0][2]+(k==='b'?5:3)+[10,30,60][tier]);}
function rematchPanel(){
 const cleared=['m','b'].filter(k=>G.bk?.[(G.rg||0)+':'+k]);
 if(!cleared.length)return '';
 return `<details class="msg"><summary>討伐済みの強敵と再戦</summary><p>強化版に何度でも挑戦できます。経験値・ゴールドを獲得できますが、初回撃破のSP報酬はありません。</p>${cleared.map(k=>`<p><b>${k==='b'?'ボス':'中ボス'}：${M[BOSS[G.rg||0][k==='m'?0:1]][0]}</b></p><div class="cmd">${['強化','上級','極級'].map((n,i)=>`<button data-a="rematch:ask.${k}.${i}">${n} Lv${rematchLevel(k,i)}</button>`).join('')}</div>`).join('')}</details>`;
}
HD.rematch=function(value){
 let d=$('rematchDialog');
 if(value==='close'){d?.close();return;}
 const [action,k,raw]=value.split('.'),tier=Number(raw);
 if(S!=='field'||B3||!['ask','start'].includes(action)||!['m','b'].includes(k)||!Number.isInteger(tier)||tier<0||tier>2||!G.bk?.[(G.rg||0)+':'+k])return;
 const id=BOSS[G.rg||0][k==='m'?0:1],lv=rematchLevel(k,tier);
 if(action==='start'){
  d?.close();
  fight({id,lv,boss:k,rematch:true});
  return;
 }
 for(const key in K)delete K[key];
 if(!d){d=document.createElement('dialog');d.id='rematchDialog';d.className='research-dialog';document.body.appendChild(d);}
 d.innerHTML=`<h2>強化版と再戦</h2><p>${k==='b'?'ボス':'中ボス'}：${M[id][0]} Lv${lv}</p><p>お供2体（Lv${Math.max(1,lv-2)}）も出現します。現在のHP・MPで挑戦し、戦闘中は逃げられません。</p><p>倒した敵に応じて経験値・ゴールドを獲得します。初回撃破のSP報酬は再獲得できません。</p><div class="cmd"><button data-a="rematch:start.${k}.${tier}">この強さで挑戦</button><button data-a="rematch:close">やめる</button></div>`;
 if(!d.open)d.showModal();
};

// Stage 5: designated reserves (bench) and the fallen-EXP rule in the UI. (A no-skill tactic added here was removed again in Stage 6 at the user's request.)
// Reserves live on the monster as rsv (0/1): at most 3, never overlapping the battle party (p).
// A reserve does not start a battle; in the swap menu reserves are listed first with a 控え label.
// EXP itself is handled in win3/win above: allies still fallen (hp<=0) when the battle ends gain nothing.
const RESERVE_MAX=3;
const reserveMembers=()=>G.r.filter(m=>m.rsv&&!m.p);
const stage5Normalize=normalizeSave;
normalizeSave=function(input){const data=stage5Normalize(input);let kept=0;for(const m of data.G.r){m.rsv=m.rsv===true||m.rsv===1?1:0;if(m.p||!m.rsv||kept>=RESERVE_MAX)m.rsv=0;else kept++;}return data;};
const stage5RosterRows=rosterRows;
rosterRows=function(){const rows=stage5RosterRows();return ROSTER.filter==='reserve'?rows.filter(m=>m.rsv&&!m.p):rows;};
const stage5RosterButton=rosterButton;
rosterButton=function(m){const html=stage5RosterButton(m);return m.rsv&&!m.p?html.replace('</small>',' ・控え</small>'):html;};
const stage5RosterDetail=rosterDetail;
rosterDetail=function(m){let html=stage5RosterDetail(m);html=html.replace('控えへ戻す','パーティから外す');if(m.rsv&&!m.p)html=html.replace(` ・ Lv${m.lv}`,` ・ Lv${m.lv} ・控え`);const full=reserveMembers().length>=RESERVE_MAX,disabled=!m.rsv&&((m.p&&party().length<=1)||(!m.p&&full))?'disabled':'';const btn=`<button data-a="roster:reserve.${m.u}" ${disabled}>${m.rsv?'控えから外す':'控えに入れる'}</button>`;return html.replace(`<button data-a="roster:fav.${m.u}"`,btn+`<button data-a="roster:fav.${m.u}"`);};
const stage5RosterHandler=HD.roster;
HD.roster=function(x){const [a,id]=String(x).split('.'),m=G.r.find(v=>v.u===Number(id));
 if(a==='reserve'&&m){if(m.rsv)m.rsv=0;else if(m.p&&party().length<=1){msg='パーティが1体だけなので、控えへは移せません。';return draw();}else if(!m.p&&reserveMembers().length>=RESERVE_MAX){msg='控えは最大3体までです。';return draw();}else{m.rsv=1;m.p=0;msg=`${M[m.id][0]}を控えに入れました。`;}save();return draw();}
 if(a==='party'&&m){if(m.p&&party().length>1)m.p=0;else if(!m.p&&party().length<3){m.p=1;m.rsv=0;}save();return draw();}
 return stage5RosterHandler(x);};
const stage5RosterScreen=rosterScreen;
rosterScreen=function(){stage5RosterScreen();const heading=document.querySelector('#app > .sub');if(heading)heading.textContent=`所持 ${G.r.length}体 ／ パーティ ${party().length}/3体 ／ 控え ${reserveMembers().length}/3体。詳細から編成・育成できます。`;const strip=document.querySelector('.party-strip');if(strip){const res=reserveMembers(),marks=['①','②','③'];const slots=res.map((m,i)=>`<button data-a="roster:open.${m.u}" class="${m.u===ROSTER.selected?'on':''}"><span>${chr(m.id)}</span><b>控${marks[i]} ${htmlText(m.nick||BESTIARY[m.id]?.name||M[m.id][0])}</b><small>#${String(m.u).padStart(3,'0')} ・ Lv${m.lv}</small></button>`).join('')+Array.from({length:RESERVE_MAX-res.length},(_,i)=>`<button disabled><span>－</span><b>控${marks[res.length+i]} 空き</b><small>詳細から控えに入れられます</small></button>`).join('');strip.insertAdjacentHTML('afterend',`<section class="party-strip reserve-strip" aria-label="控えメンバー">${slots}</section>`);}document.querySelectorAll('#app p.sub').forEach(p=>{if(p.textContent.includes('経験値'))p.textContent='戦闘に参加して生き残った仲間は経験値100％、未参加の控え・牧場の仲間は50％（生き残っている場合のみ）。倒れたまま戦闘が終わった仲間は経験値を獲得できません。';});};
// Battle swap menu: reserves first, labelled 控え. Other ranch members remain available after them.
SWH=function(b){const all=G.r.filter(m=>!b.P.includes(m)&&m.hp>0).sort((a,c)=>(c.rsv?1:0)-(a.rsv?1:0)||a.u-c.u),page=Math.max(0,Math.min(b.swapPage||0,Math.ceil(all.length/12)-1)),rows=all.slice(page*12,page*12+12);return rows.map(m=>`<button data-a="sw:${m.u}">${m.rsv?'控え・':''}${unitName(m)} Lv${m.lv}<small>HP ${m.hp}/${mx(m)}・MP ${b.mp[m.u]??m.mp??mpmax(m)}/${mpmax(m)}</small></button>`).join('')+(all.length>12?`<button data-a="swpage:${page-1}" ${page?'':'disabled'}>前へ</button><button data-a="swpage:${page+1}" ${(page+1)*12<all.length?'':'disabled'}>次へ</button>`:'')+(!all.length?'<p>入れ替えられる仲間がいません。</p>':'');};

// Stage 7: a condition badge and a plain-language learning note for every fusion recipe.
// Keyed by the equation body (reactants→products, without the catalyst suffix).
// The five facility recipes keep their detailed REACTION_RULES display; this layer gives
// all 40 recipes the same at-a-glance treatment, with honest "simplified" flags where
// real chemistry works differently. No save-data changes.
const RECIPE_INFO={
'2H→H2':{cat:'結合',cond:'原子が近づくと自然に結びつく',text:'水素原子は1個では不安定で、2個が結びついて水素分子になると安定する。身のまわりの水素は、この分子の形で存在している。'},
'2O→O2':{cat:'結合',cond:'原子が近づくと自然に結びつく',text:'酸素も原子1個ではいられず、2個結びついた酸素分子が通常の姿。私たちが呼吸で取り入れる酸素はこの形。'},
'2N→N2':{cat:'結合',cond:'原子が近づくと自然に結びつく',text:'窒素原子2個は三重結合という非常に強い結びつきで窒素分子になる。その安定さゆえに、窒素は他の物質となかなか反応しない。'},
'2Cl→Cl2':{cat:'結合',cond:'原子が近づくと自然に結びつく',text:'塩素原子2個が結びついて塩素分子になる。塩素分子は反応性が高く、水道水の消毒などに使われる。'},
'2H2 + O2→2H2O':{cat:'点火',cond:'点火（火花や熱）で燃焼が始まる',text:'水素と酸素の混合気体に火をつけると、爆発的に燃えて水ができる。水素が「燃える」とは、この反応のこと。'},
'N2 + 3H2→2NH3':{cat:'高圧・触媒',cond:'高温（約400〜500℃）・高圧＋Fe触媒',text:'工業的なアンモニア合成（ハーバー・ボッシュ法）。肥料の原料を作り、人類の食料生産を支える反応。詳しくは専用設備の「反応のしくみ」へ。'},
'C + 2H2→CH4':{cat:'加熱・触媒',cond:'高温＋触媒（ニッケルなど）',text:'炭素と水素はそのまま混ぜてもほとんど反応しない。高温で触媒を使うとメタンができる（メタネーション）。メタンは天然ガスの主成分。'},
'C + O2→CO2':{cat:'燃焼',cond:'点火・加熱で燃える',text:'炭（炭素）が空気中で燃える反応そのもの。木炭や石炭が燃えると二酸化炭素が出る。'},
'2C + O2→2CO':{cat:'燃焼',cond:'酸素が不足した状態で燃える',text:'酸素が足りないと炭素が燃えきらず、毒性の強い一酸化炭素になる。「不完全燃焼」が危険なのはこのため。'},
'CO + 2H2→CH3OH':{cat:'高圧・触媒',cond:'温度・圧力制御＋銅系触媒（設備）',text:'工業的なメタノール合成。詳しくは専用設備の「反応のしくみ」へ。'},
'2CH3OH→CH3OCH3 + H2O':{cat:'触媒・加熱',cond:'固体酸触媒＋加熱（脱水反応）',text:'メタノール2分子から水1分子が取れて、ジメチルエーテルになる。分子から水が取れる反応を「脱水」という。詳しくは専用設備の「反応のしくみ」へ。'},
'2CH4→C2H4 + 2H2':{cat:'高温',cond:'非常に高い温度（約800℃以上）',text:'メタン同士を高温で反応させてエチレンを取り出す考え方を示した式。現実の工業工程は触媒や酸素を組み合わせた、もっと複雑なものになる（簡略化した表現）。'},
'C2H4 + H2O→C2H5OH':{cat:'触媒・加圧',cond:'加熱・加圧＋リン酸系触媒（設備）',text:'エチレンに水蒸気を反応させる工業的なエタノール合成。詳しくは専用設備の「反応のしくみ」へ。'},
'4Fe + 3O2→2Fe2O3':{cat:'常温',cond:'常温でもゆっくり進む（水や塩分で加速）',text:'鉄の「さび」の正体。水や塩分があると速く進み、加熱しても速くなる。'},
'2Na + Cl2→2NaCl':{cat:'点火',cond:'加熱・点火で激しく反応',text:'ナトリウムを塩素の中で加熱すると、光と熱を出して反応し、食塩（塩化ナトリウム）ができる。'},
'2K + Cl2→2KCl':{cat:'常温',cond:'触れるだけでも激しく反応することがある',text:'カリウムはナトリウムよりさらに反応性が高く、塩素と強く結びついて塩化カリウムになる。'},
'2Na + 2H2O→2NaOH + H2':{cat:'常温',cond:'常温で水と激しく反応（発熱）',text:'ナトリウムは水に入れた瞬間に反応し、水素を出しながら水酸化ナトリウムになる。出た熱で水素に引火することもある、危険な反応の代表例。'},
'HCl + NaOH→NaCl + H2O':{cat:'中和',cond:'常温で混ぜるだけ',text:'酸とアルカリが打ち消し合う「中和」。塩と水ができ、熱が出る（中和熱）。胃薬や水の処理でも使う基本反応。'},
'H2 + Cl2→2HCl':{cat:'光・点火',cond:'光を当てる、または点火する',text:'水素と塩素の混合気体は、光が当たると爆発的に反応する（光化学反応）。暗い場所ではほとんど進まない。'},
'2Mg + O2→2MgO':{cat:'燃焼',cond:'点火すると強く燃える',text:'マグネシウムは点火するとまぶしい白い光で燃える。昔のカメラのフラッシュや照明弾にも使われた。'},
'Si + O2→SiO2':{cat:'高温',cond:'高温で酸化が進む',text:'ケイ素は高温で酸素と結びつき、二酸化ケイ素（石英やガラスの主成分）になる。常温では表面に薄い膜ができるだけ。'},
'H2 + S→H2S':{cat:'加熱',cond:'硫黄を溶かして水素と加熱する',text:'温泉地の「硫黄のにおい」の正体、硫化水素ができる反応。有毒な気体なので、現実では扱いに注意が必要。'},
'S + O2→SO2':{cat:'燃焼',cond:'点火で燃える',text:'硫黄が燃えると、刺激臭のある二酸化硫黄が出る。火山ガスや酸性雨の原因物質のひとつ。'},
'2Ca + O2→2CaO':{cat:'燃焼',cond:'空気中で加熱すると燃える',text:'カルシウムが燃えて酸化カルシウム（生石灰）になる。生石灰は乾燥剤や、運動場の白線引きにも使われる。'},
'2Cu + O2→2CuO':{cat:'加熱',cond:'空気中で強く加熱する',text:'銅を加熱し続けると、表面が黒い酸化銅（II）に変わる。常温ではごくゆっくりとしか進まない。'},
'Cu + Cl2→CuCl2':{cat:'加熱',cond:'塩素の中で加熱する',text:'銅は塩素の中で加熱すると反応して塩化銅（II）になる。塩素は金属を酸化させる力が強い。'},
'2F→F2':{cat:'結合',cond:'原子が結びつく（ただし超危険）',text:'フッ素原子が結びついたフッ素分子は、あらゆる物質と反応する最強クラスの酸化剤。現実では特殊な設備でしか扱えない。'},
'2Li + F2→2LiF':{cat:'常温',cond:'常温でも激しく反応する',text:'反応性の高いリチウムと、最強クラスのフッ素が出会うと、強く結びついて安定なフッ化リチウムになる。'},
'4Al + 3O2→2Al2O3':{cat:'常温',cond:'常温でも表面だけ進む',text:'アルミニウムは空気に触れると表面に酸化アルミニウムの薄い膜ができ、内側をさびから守る。アルミがさびに強い理由はこれ。粉末にすると燃焼する。'},
'2Zn + O2→2ZnO':{cat:'加熱',cond:'加熱すると燃えて進む',text:'亜鉛を強く加熱すると燃えて、白い酸化亜鉛になる。酸化亜鉛は白色顔料や軟膏にも使われる身近な物質。'},
'2P + 3H2→2PH3':{cat:'簡略',cond:'【ゲーム用の簡略配合】現実の条件とは異なる',text:'現実では、リンと水素は直接ほとんど反応しない。ホスフィンは、リン化カルシウムなどのリン化物に水や酸を加える方法で作るのが実際。この式は原子数を合わせたゲーム表現。'},
'H2 + F2→2HF':{cat:'常温',cond:'常温・暗所でも爆発的に反応する',text:'フッ素の反応性は別格で、水素とは光がなくても爆発的に結びつく。できるフッ化水素は、ガラスを溶かすほど危険な物質。'},
'Zn + 2HCl→ZnCl2 + H2':{cat:'常温',cond:'常温で反応する（金属＋酸）',text:'金属に酸をかけると水素を出して溶ける、教科書の基本反応。亜鉛が塩酸に溶けて塩化亜鉛になる。'},
'CO2 + H2O→H2CO3':{cat:'常温',cond:'常温で、水に溶けると一部が変わる',text:'二酸化炭素が水に溶けると、その一部が炭酸になる。炭酸飲料のシュワシュワや、雨水が少し酸性になる理由。逆向きの反応も同時に起きている（平衡）。'},
'2SO2 + O2→2SO3':{cat:'触媒',cond:'約400〜500℃＋V₂O₅触媒',text:'硫酸工業の心臓部「接触法」の反応。触媒がないとほとんど進まない反応が、触媒と適した温度で実用的な速さになる好例。'},
'SO3 + H2O→H2SO4':{cat:'常温',cond:'常温で激しく反応する（強い発熱）',text:'三酸化硫黄は水と会うと激しく反応して硫酸になる。工業では発熱と霧の発生を避けるため、直接水ではなく濃硫酸に吸収させて作る。'},
'N2 + O2→2NO':{cat:'高温',cond:'約2000℃級の高温、または放電',text:'普段は反応しない窒素と酸素も、雷の放電やエンジン内部の高温では結びつく。排ガス中の窒素酸化物（NOx）の始まりはこれ。'},
'2NO + O2→2NO2':{cat:'常温',cond:'常温で自然に進む',text:'一酸化窒素は空気に触れると、そのまま酸化されて赤褐色の二酸化窒素になる。大気汚染や光化学スモッグに関わる反応。'},
'H2 + O2→H2O2':{cat:'簡略',cond:'【ゲーム用の簡略配合に近い】現実の製法は別工程',text:'過酸化水素（消毒液オキシドールの成分）の実際の工業製法は、水素と酸素を直接混ぜるのではなく「アントラキノン法」という循環工程。直接合成は触媒の研究が続いている。'},
'3O2→2O3':{cat:'放電・光',cond:'放電、または強い紫外線',text:'酸素に放電や紫外線のエネルギーを与えるとオゾンになる。成層圏のオゾン層も、太陽の紫外線で同じように作られている。詳しくは「反応のしくみ」へ。'}
};
const recipeKey=r=>{const norm=s=>s.replace(/[₀-₉]/g,c=>'₀₁₂₃₄₅₆₇₈₉'.indexOf(c));return norm(fstr(r.i))+'→'+norm(fstr(r.o));};
const recipeInfo=r=>RECIPE_INFO[recipeKey(r)];
const recipeBadge=(r,withButton)=>{const info=recipeInfo(r);if(!info)return '';return `<div class="recipe-info"><span class="recipe-badge">${info.cat}</span><small><b>条件：</b>${info.cond}</small><small>${info.text}</small>${withButton?`<button data-a="react:info.${RR.indexOf(r)}">反応のしくみを見る</button>`:''}</div>`;};
const stage7Style=document.createElement('style');
stage7Style.textContent='.recipe-info{margin:7px 0;padding:8px 10px;border:1px solid #3f6f66;border-radius:10px;background:#0d2f33}.recipe-info small{display:block;font-size:12px;color:#cfe4dc;margin-top:3px}.recipe-badge{display:inline-block;background:#287e74;color:#fff;border-radius:999px;padding:1px 9px;font-size:11px;font-weight:700}.recipe-info button{font-size:12px;margin-top:7px;min-height:40px}.all-recipes{margin-top:14px}';
document.head.appendChild(stage7Style);
const stage7Requirements=reactionRequirements;
reactionRequirements=function(r){const base=stage7Requirements(r);if(!recipeInfo(r)||r.conditionKey)return base;return recipeBadge(r,1);};
const stage7LastHTML=lastHTML;
lastHTML=function(){const html=stage7LastHTML();if(!LASTF||!html)return html;const r=RR.find(x=>eq(x)===LASTF.e),info=r&&recipeInfo(r);if(!info)return html;const line=`<div><small><span class="recipe-badge">${info.cat}</span> <b>条件：</b>${info.cond} ― ${info.text}</small></div>`;return html.endsWith('</div>')?html.slice(0,-6)+line+'</div>':html+line;};
function recipeNoteAll(i){const r=RR[i],info=r&&recipeInfo(r);if(!r||!info)return;
 if(r.model)return showResearch('組成模型の見方',`<div class="reaction-formula">${eq(r)}</div><p>${info.text}</p><p>左のピースの数と、右の化学式が表す原子の数を比べてみよう。小さな数字がないところは1だよ。</p>`);
 const rule=REACTION_RULES[r.conditionKey];showResearch('反応のしくみ',`<div class="reaction-formula">${eq(r)}</div><p><span class="recipe-badge">${info.cat}</span></p><p><b>反応が起こる条件：</b>${info.cond}</p><p>${info.text}</p>${r.c?`<p>触媒：${M[r.c][1]}（反応を速くするだけで、それ自身は消費されません）</p>`:''}${rule?`<div class="research-reward">ゲーム内の条件：${rule.condition}<br><small>場所：${rule.dest}</small></div><button data-a="react:note.${r.conditionKey}">専用設備の詳しいしくみを見る</button>`:'<small>代表的な条件を簡略化して表示しています。実際の実験条件や、唯一の製法を示すものではありません。</small>'}`);}
const stage7React=HD.react;
HD.react=x=>{if(x.startsWith('info.'))return recipeNoteAll(+x.slice(5));return stage7React(x);};
const stage7Notebook=reactionNotebook;
reactionNotebook=function(){stage7Notebook();const d=$('researchDialog');if(!d)return;d.querySelectorAll('p').forEach(p=>{if(p.textContent.includes('まず5つのレシピに'))p.innerHTML=p.innerHTML.replace('まず5つのレシピに専用設備の条件を設定しました。','5つのレシピには専用設備の条件があり、他のレシピにも条件バッジと解説を付けました（下の一覧）。');});d.querySelectorAll('small').forEach(s=>{if(s.textContent.includes('条件未設定'))s.textContent='レシピごとの条件は、代表的なものを簡略化して表示しています。現実には追加条件が必要なものや、原子数だけを合わせたゲーム用の簡略表現（「簡略」バッジ）もあります。';});const close=d.querySelector('.dialog-close');if(!close||d.querySelector('.all-recipes'))return;close.insertAdjacentHTML('beforebegin',`<details class="all-recipes"><summary>すべての配合レシピの条件（${RR.length}件）</summary><div class="research-tasks">${RR.map((r,i)=>{const info=recipeInfo(r);return `<div><b>${eq(r)}</b>${info?`<small><span class="recipe-badge">${info.cat}</span> ${info.cond}</small>`:'<small>条件データなし</small>'}<button data-a="react:info.${i}">しくみを見る</button></div>`;}).join('')}</div></details>`);};

// Stage 8: offline natural recovery. The field loop already heals every ally
// (HP +1 per ~12s tick, MP +1 every other tick, living allies only) but only
// while the field loop runs. G.regenAt stamps the last settled moment on every
// non-battle save; on load (and on returning from the background) the elapsed
// wall-clock time is converted into the same ticks and applied at once.
// Battles are excluded: a save containing a battle never accrues, so a battle
// in progress always resumes exactly as it was saved.
function applyOfflineRegen(){if(!G||B3)return 0;const now=Date.now(),last=G.regenAt;if(!Number.isFinite(last)||last<=0){G.regenAt=now;return 0;}const elapsed=now-last;if(elapsed<0){G.regenAt=now;return 0;}if(elapsed<12000)return 0;const ticks=Math.floor(elapsed/12000),mpTicks=Math.floor(((G._rn||0)+ticks)/2)-Math.floor((G._rn||0)/2);let healed=0;G.r.forEach(m=>{if(m.hp>0&&m.hp<mx(m)){const add=Math.min(mx(m)-m.hp,ticks);m.hp+=add;healed+=add;}if(mpTicks>0){const cur=m.mp??mpmax(m);if(cur<mpmax(m))m.mp=Math.min(mpmax(m),cur+mpTicks);}});G._rn=(G._rn||0)+ticks;G.regenAt=last+ticks*12000;return healed;}
const stage8Install=installSave;
let stage8Welcome='',stage8WelcomeAt=0;
function stage8SetWelcome(w){stage8Welcome=w;stage8WelcomeAt=Date.now();setTimeout(()=>{if(Date.now()-stage8WelcomeAt>=2500)stage8Welcome='';},3000);}
installSave=function(data){stage8Install(data);if(!data.battle){const healed=applyOfflineRegen();if(healed>0&&!B3)stage8SetWelcome(`おかえりなさい。アプリを閉じている間に、仲間のHPが合計${healed}回復しました（自然回復）。`);}};
const stage8Draw=draw;
draw=function(){stage8Draw();if(stage8Welcome){msg=stage8Welcome;const fm=$('fm');if(fm)fm.textContent=stage8Welcome;if(Date.now()-stage8WelcomeAt>2500)stage8Welcome='';}};
const stage8Save=save;
save=function(){if(!B3&&S!=='title'&&typeof G!=='undefined'&&G)G.regenAt=Date.now();return stage8Save();};
const stage8NewG=newG;
newG=function(){stage8NewG();if(G)G.regenAt=Date.now();};
addEventListener('pagehide',()=>{if(G)save()});
document.addEventListener('visibilitychange',()=>{if(typeof G==='undefined'||!G||S==='title')return;if(document.hidden){save();}else{const healed=applyOfflineRegen();if(healed>0){stage8SetWelcome(`おかえりなさい。アプリを閉じている間に、仲間のHPが合計${healed}回復しました（自然回復）。`);save();draw();}}});

// Stage 9: usability pass (8 fixes requested by the user). DOM/CSS level only:
// no game rules, no save-format changes.
//  1) Field: compact party HP/MP bar above the map (was below the fold)
//  2) Field: compressed title + taller map
//  3) Fusion: material search box (the roster screen already had one)
//  4) Fusion: catalyst as a labelled slot instead of an ON/OFF mode toggle
//  5) Roster: live search (debounced, focus restored) + collapsible filters
//  6) Field: shop shortcut button (shop was two taps away in the menu)
//  7) All small buttons raised to at least 44px tall
//  8) Fusion: the fuse button looks disabled until 2+ materials are picked
const stage9Style=document.createElement('style');
stage9Style.textContent=`
.party-mini{display:flex;gap:8px;align-items:flex-start;margin:0 0 8px}
.pm-list{display:flex;gap:6px;flex:1;min-width:0}
.pm-m{flex:1;display:flex;flex-direction:column;gap:3px;background:var(--pan);border:1px solid var(--ln);border-radius:12px;padding:6px 8px;min-width:0}
.pm-head{display:flex;gap:5px;align-items:center;min-width:0}
.pm-ic{width:20px;flex:none}
.pm-ic svg{width:20px;height:20px}
.pm-head b{font-size:12px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.pm-m small{font-size:10px;color:var(--mut);line-height:1.3;white-space:nowrap}
.pm-bar{display:block;height:5px;background:#12303c;border-radius:3px;overflow:hidden}
.pm-bar u{display:block;height:100%;background:linear-gradient(90deg,#2fe6a8,#7cf2c0)}
.pm-m.dead{opacity:.55}.pm-m.dead b{color:#ff9a9a}
.pm-shop{flex:none;min-height:44px;padding:0 14px;font-weight:700}
#app:has(>.fv)>h1{font-size:19px;margin:0 0 2px}
#app:has(>.fv)>.sub{font-size:12px;margin:0 0 6px}
#app:has(>.fv)>.fv{height:min(63vh,540px)}
body:has(#app>.fv) .brandbar{padding-top:6px;padding-bottom:6px}
.fuse-search{display:flex;gap:8px;align-items:center;margin:10px 0 6px}
.fuse-search input{flex:1;min-height:44px;font-size:16px;border-radius:12px;border:1px solid var(--ln);background:var(--pan);color:var(--ink);padding:8px 12px;min-width:0}
.fuse-count{font-size:12px;color:var(--mut);white-space:nowrap}
.fusion-actions button.cat-armed{outline:2px solid var(--acc);outline-offset:-2px;background:#14424a}
.fusion-actions button small{display:block;font-size:11px;font-weight:400;opacity:.85}
.fusion-actions button.fuse-not-ready{background:#3a4a52!important;color:#9fb4ba!important}
.filt-toggle9{width:100%;min-height:44px;margin-top:8px}
.battle-sound{min-height:44px;min-width:44px}
.sl button{min-height:44px}
.roster-tools button{min-height:44px}
.recipe-info button{min-height:44px}
.reaction-suggestions summary{min-height:44px;display:flex;align-items:center}
`;
document.head.appendChild(stage9Style);
let FUSEQ9='',RFILTERS9=null,LIVE9=false,liveTimer9=null;
function partyMiniHTML9(){return party().map(m=>{const mp=m.mp??mpmax(m);return `<div class="pm-m${m.hp<=0?' dead':''}"><span class="pm-head"><span class="pm-ic">${chr(m.id)}</span><b>${htmlText(m.nick||BESTIARY[m.id]?.name||M[m.id][0].split('（')[0])}</b></span><span class="pm-bar"><u style="width:${Math.max(0,100*m.hp/mx(m))}%"></u></span><small>HP ${m.hp}/${mx(m)}</small><small>MP ${mp}/${mpmax(m)}</small></div>`;}).join('');}
function stage9Field(){if(S!=='field')return;const app=$('app');if(!app||$('partyMini9'))return;const fv=app.querySelector('.fv');if(!fv)return;const bar=document.createElement('div');bar.id='partyMini9';bar.className='party-mini';bar.innerHTML=`<div class="pm-list">${partyMiniHTML9()}</div><button type="button" class="pm-shop" data-a="nv:shop">ショップ</button>`;fv.parentNode.insertBefore(bar,fv);}
function refreshPartyBar(){
  const el=$('partyMini9');if(!el||S!=='field'||B3)return;
  const state=party().map(m=>[m.u,m.hp,m.mp].join('/')).join(',');
  if(el.dataset.signature!==state){el.dataset.signature=state;el.querySelector('.pm-list').innerHTML=partyMiniHTML9()}
}
function stage9FuseFilter(){return forge.rows(0)}
function stage9Fuse(){if(S!=='fuse')return;const app=$('app');if(!app)return;const sub=app.querySelector('p.sub');if(sub)sub.textContent='下の仲間をタップして素材を選択。触媒は「触媒スロット」をタップしてから選びます。';const cat=app.querySelector('button[data-a="fc:"]');if(cat){const cm=G.r.find(m=>m.u===F.c);cat.classList.toggle('cat-armed',!!F.cm);cat.innerHTML=F.cm?'触媒にする仲間を選んでください<small>もう一度タップで中止</small>':cm?`触媒スロット：${M[cm.id][0]}<small>タップで変更</small>`:'触媒スロット：なし<small>タップで選ぶ</small>';}const go=[...app.querySelectorAll('.fusion-actions button')].find(b=>(b.getAttribute('onclick')||'').startsWith('fuse()'));if(go)go.classList.toggle('fuse-not-ready',(F.s||[]).length<2);const list=app.querySelector('.list');if(list&&!$('fuseSearch9')){const wrap=document.createElement('div');wrap.className='fuse-search';wrap.innerHTML=`<input id="fuseSearch9" type="search" placeholder="素材を名前・元素記号で探す" autocomplete="off"><span class="fuse-count" id="fuseCount9"></span>`;list.parentNode.insertBefore(wrap,list);const inp=wrap.querySelector('input');inp.value=FUSEQ9;inp.addEventListener('input',()=>{FUSEQ9=inp.value;stage9FuseFilter();});}}
function stage9FiltersActive(){return ROSTER.filter!=='all'||ROSTER.sort!=='recent'||ROSTER.skill!=='';}
function stage9Roster(){const form=document.querySelector('form.roster-tools');if(!form)return;if(!form.querySelector('.filt-toggle9')){const kids=[...form.children].slice(1);if(kids.length){const body=document.createElement('div');body.className='filt-body9';kids.forEach(k=>body.appendChild(k));form.appendChild(body);const tg=document.createElement('button');tg.type='button';tg.className='filt-toggle9';form.insertBefore(tg,body);const upd=()=>{const open=RFILTERS9===null?stage9FiltersActive():RFILTERS9;body.style.display=open?'':'none';tg.textContent=open?'絞り込み・並べ替えを閉じる ▲':'絞り込み・並べ替え ▼';};tg.addEventListener('click',()=>{RFILTERS9=body.style.display==='none';upd();});upd();}}if(LIVE9){const inp=$('rosterSearch');if(inp){inp.focus();try{inp.setSelectionRange(inp.value.length,inp.value.length);}catch(e){}}LIVE9=false;}}
document.addEventListener('input',e=>{if(e.target&&e.target.id==='rosterSearch'){clearTimeout(liveTimer9);liveTimer9=setTimeout(()=>{if($('rosterSearch')){LIVE9=true;HD.roster('search');}},320);}});
const stage9Pick=pick;
pick=function(u){const wasCm=F.cm;stage9Pick(u);if(wasCm){F.cm=0;draw();}};
const stage9Draw=draw;
draw=function(){stage9Draw();try{stage9Field();stage9Fuse();stage9Roster();}catch(e){}};

// Stage 10: the contextual action buttons on the field screen (research
// "inspect" and the reaction-facility "use" button) used to render in panels
// below the map, so on a phone they sat below the fold and needed a scroll
// exactly when they became relevant. They are now moved into a floating dock
// at the bottom of the map view whenever they appear: same buttons, same
// delegated handlers, just relocated while present and removed when the
// player walks away. No rule or save changes.
const stage10Style=document.createElement('style');
stage10Style.textContent=`
.fab-dock{position:absolute;left:12px;right:12px;bottom:12px;z-index:6;display:none;flex-direction:column;gap:8px}
.fab-dock.on{display:flex}
.fab-dock button{width:100%;min-height:52px;font-size:16px;font-weight:800;border-radius:14px;box-shadow:0 12px 26px -10px #000;cursor:pointer}
.fab-dock button.research-interact{background:#8ff5cf;color:#06251d;border:0}
.fab-dock button.fab-facility{background:var(--pan);color:var(--ink);border:1px solid var(--acc,#35e0ae)}
`;
document.head.appendChild(stage10Style);
function stage10Dock(){if(S!=='field')return;const fv=$('fv');if(!fv)return;let dock=$('fabDock10');if(!dock){dock=document.createElement('div');dock.id='fabDock10';dock.className='fab-dock';dock.addEventListener('pointerdown',e=>e.stopPropagation());fv.appendChild(dock);}const move=(srcId,btnSel,active,cls)=>{const src=$(srcId),btn=src?src.querySelector(btnSel):null,cur=dock.querySelector(btnSel);if(btn&&btn!==cur){if(cur)cur.remove();if(cls)btn.classList.add(cls);dock.appendChild(btn);}else if(!btn&&cur&&!active)cur.remove();};move('reactionFacilityNear','.facility-panel button',!!currentReactionFacility(),'fab-facility');move('researchNear','button.research-interact',!!nearPoint(),'');dock.classList.toggle('on',!!dock.querySelector('button'));}

// Stage 11: four more usability fixes from the follow-up audit. DOM/CSS level
// only; no game rules, EXP, or save-format changes.
//  A) Fusion: the action row (reselect / catalyst / fuse) sticks to the top
//     of the viewport while scrolling the material list.
//  B) Field: while any ally is injured and a healing item is in stock, the
//     existing heal-item panel is moved into the map's floating dock.
//  C) Roster: a second "back to list" button at the bottom of the detail
//     panel (mobile hides the list while the detail is open).
//  D) Field: important one-line notices (weather, gates, chests, events)
//     also appear as a temporary toast on the map instead of only in the
//     small line under it that gets overwritten within seconds.
const stage11Style=document.createElement('style');
stage11Style.textContent=`
.fusion-actions{position:sticky;top:8px;z-index:30;background:var(--pan);border:1px solid var(--ln);border-radius:16px;padding:10px;box-shadow:0 14px 30px -14px #000}
.fab-dock{max-height:calc(100% - 20px);overflow-y:auto}
.fab-dock .hp-items{margin:0;width:100%}
.hp-close11{width:100%;min-height:44px;margin-top:8px;font-weight:700}
.detail-back-bottom11{width:100%;min-height:48px;margin-top:12px;font-weight:700}
.fm-toast{position:absolute;top:10px;left:50%;transform:translate(-50%,-8px);max-width:86%;background:rgba(6,32,28,.93);color:#eafff5;border:1px solid #35e0ae;border-radius:16px;padding:9px 16px;font-size:13px;font-weight:700;line-height:1.45;text-align:center;opacity:0;pointer-events:none;transition:opacity .25s,transform .25s;z-index:7}
.fm-toast.show{opacity:1;transform:translate(-50%,0)}
`;
document.head.appendChild(stage11Style);
function stage11RosterDetail(){const sec=document.querySelector('#app .roster-detail');if(!sec||!sec.dataset.uid||sec.querySelector('.detail-back-bottom11'))return;const b=document.createElement('button');b.type='button';b.className='detail-back-bottom11';b.setAttribute('data-a','roster:close');b.textContent='一覧へ戻る';sec.appendChild(b);}
const stage11Draw=draw;
draw=function(){if(location.hash==='#sheet')return sheet();if(!lab.pages[S])stage11Draw();else lab.pages[S]();stage11RosterDetail();lab.render();refreshFieldControls();};
let fmLast11='',fmTimer11=null,HEALDISMISS11=null;
function healSnapshot11(){const s={};G.r.forEach(m=>{if(m.hp>0&&m.hp<mx(m))s[m.u]=m.hp;});return s;}
function healNeeded11(){if(!HEALDISMISS11)return G.r.some(m=>m.hp>0&&m.hp<mx(m));return G.r.some(m=>m.hp>0&&m.hp<mx(m)&&(HEALDISMISS11[m.u]===undefined||m.hp<HEALDISMISS11[m.u]));}
function stage11Tick(){if(S!=='field')return;if(B3){HEALDISMISS11=null;return;}const fv=$('fv');if(!fv)return;let dock=$('fabDock10');if(!dock){dock=document.createElement('div');dock.id='fabDock10';dock.className='fab-dock';dock.addEventListener('pointerdown',e=>e.stopPropagation());fv.appendChild(dock);}
 const pill=dock.querySelector('.healthPill');
 const needs=(G.it.h||G.it.hh)&&healNeeded11();
 if(!needs)pill?.remove();
 if(needs&&!pill)dock.insertAdjacentHTML('beforeend','<div class="healthPill"><button data-a="lab:meds">＋ HP回復</button><button data-a="lab:hidePill" aria-label="回復の案内を閉じる">×</button></div>');
 dock.classList.toggle('on',!!dock.children.length);
 // D: toast mirror of the field message line (repetitive guide lines excluded)
 let toast=$('fmToast11');if(!toast){toast=document.createElement('div');toast.id='fmToast11';toast.className='fm-toast';fv.appendChild(toast);}
 const fm=$('fm');if(fm){const txt=(fm.textContent||'').trim();if(txt&&txt!==fmLast11){fmLast11=txt;if(!/^(研究所は安全地帯です|画面をドラッグ)/.test(txt)){toast.textContent=txt;toast.classList.add('show');clearTimeout(fmTimer11);fmTimer11=setTimeout(()=>toast.classList.remove('show'),3600);}}}
}
function refreshFieldControls(){if(S==='field'&&!B3&&!document.hidden){stage10Dock();stage11Tick();refreshPartyBar()}}
setInterval(refreshFieldControls,300);

