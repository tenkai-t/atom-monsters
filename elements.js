'use strict';
// Symbol, English name, Japanese name/reading, observation. Japanese names follow the modern Japanese periodic table.
const elementRows=`H Hydrogen 水素/すいそ 水の分子をつくる原子のひとつ。宇宙で最も多い元素。
He Helium ヘリウム 空気より軽い気体。気球にも使われる。
Li Lithium リチウム 軽い金属。充電池にはリチウムの化合物が使われる。
Be Beryllium ベリリウム 軽くてかたい。宇宙望遠鏡の鏡に使われた。
B Boron ホウ素/ほうそ 化合物が熱に強いガラスの材料になる。
C Carbon 炭素/たんそ 鉛筆の黒鉛もダイヤモンドも炭素からできている。
N Nitrogen 窒素/ちっそ 空気の約78％を占める窒素分子のもと。
O Oxygen 酸素/さんそ 呼吸で取り込む酸素分子は酸素原子2個の組。
F Fluorine フッ素/ふっそ フッ化物の一部は歯みがき粉に使われる。
Ne Neon ネオン 放電管の中で赤橙色の光を出す。
Na Sodium ナトリウム 食塩の中ではナトリウムイオンになっている。
Mg Magnesium マグネシウム 植物の葉緑素の中心にある。
Al Aluminium アルミニウム 軽く、表面の酸化物の膜で内部が守られる。飲料缶の材料。
Si Silicon ケイ素/けいそ 半導体の材料。酸素と結びついたものは石英に含まれる。
P Phosphorus リン DNAの骨組みに含まれる。リン酸塩は肥料にも使われる。
S Sulfur 硫黄/いおう 黄色い結晶ができる。ゴムの加工にも使われる。
Cl Chlorine 塩素/えんそ 海水にたくさん含まれるのは塩化物イオン。
Ar Argon アルゴン 空気中に約1％含まれる。電球の中にも使われる。
K Potassium カリウム バナナにも含まれる。植物の成長に必要な元素。
Ca Calcium カルシウム 骨や歯の中ではリン酸塩などの形で含まれる。
Sc Scandium スカンジウム アルミニウムに少量加えると強い合金になる。
Ti Titanium チタン 軽くてさびにくい。航空機や眼鏡のフレームに使われる。
V Vanadium バナジウム 鋼を強くする。大型の蓄電池にも使われる。
Cr Chromium クロム ステンレス鋼の表面を守る薄い膜をつくる。
Mn Manganese マンガン 酸化物が乾電池に使われる。
Fe Iron 鉄/てつ 磁石につく金属。赤血球のヘモグロビンにも含まれる。
Co Cobalt コバルト 化合物が青い顔料に、合金が磁石に使われる。
Ni Nickel ニッケル 50円玉の白銅に含まれる金属。
Cu Copper 銅/どう 電気をよく通す。電線や10円玉の材料。
Zn Zinc 亜鉛/あえん めっきで鉄をさびから守る。乾電池にも使われる。
Ga Gallium ガリウム 融点が約30℃。化合物は発光ダイオードの材料。
Ge Germanium ゲルマニウム 半導体の一種で、赤外線用レンズにも使われる。
As Arsenic ヒ素/ひそ ガリウムとの化合物は半導体の材料。毒性の強い化合物がある。
Se Selenium セレン 光で電気の通しやすさが変わる性質が利用されてきた。
Br Bromine 臭素/しゅうそ 常温で液体の非金属。臭化銀は写真フィルムに使われた。
Kr Krypton クリプトン 断熱性を高めるため複層ガラスの間に入れることがある。
Rb Rubidium ルビジウム 原子時計で時間を測る基準になる。
Sr Strontium ストロンチウム 化合物の中には赤い光を出すものがある。
Y Yttrium イットリウム レーザーに使う人工結晶の材料。
Zr Zirconium ジルコニウム 酸化物は白くて硬いセラミックスになる。
Nb Niobium ニオブ 合金は強い磁場をつくる超電導磁石に使われる。
Mo Molybdenum モリブデン 高温でも強い鋼をつくるのに役立つ。
Tc Technetium テクネチウム 安定な同位体がない。医療の画像検査で使われる同位体がある。
Ru Ruthenium ルテニウム 硬くて摩耗しにくい合金に使われる。
Rh Rhodium ロジウム 光をよく反射し、アクセサリーの表面加工にも使われる。
Pd Palladium パラジウム 水素を取り込める金属。排ガス浄化にも役立つ。
Ag Silver 銀/ぎん 電気をよく通す。鏡にも使われる。
Cd Cadmium カドミウム 充電池などに使われてきた金属。毒性がある。
In Indium インジウム 酸化物の薄い膜がタッチパネルの電極になる。
Sn Tin スズ 鉄に薄くめっきしたものがブリキ。
Sb Antimony アンチモン 鉛などに加えると硬い合金ができる。
Te Tellurium テルル 化合物の一部は熱を電気に変える材料になる。
I Iodine ヨウ素/ようそ 昆布などに含まれる。甲状腺のホルモンに必要。
Xe Xenon キセノン 強く光るランプや人工衛星のイオンエンジンに使われる。
Cs Caesium セシウム セシウム133の原子の性質が秒の定義に使われる。
Ba Barium バリウム 水に溶けにくい硫酸バリウムがエックス線検査に使われる。
La Lanthanum ランタン 酸化物は光学レンズ用のガラスに使われる。
Ce Cerium セリウム 酸化物はガラスを磨くのに使われる。
Pr Praseodymium プラセオジム ガラスを黄緑色にする化合物がある。
Nd Neodymium ネオジム 鉄やホウ素と一緒に強力な磁石になる。
Pm Promethium プロメチウム 安定な同位体がない。名前は神話のプロメテウスに由来。
Sm Samarium サマリウム コバルトとの合金は熱に強い磁石になる。
Eu Europium ユウロピウム 赤や青に光る蛍光体に使われる。
Gd Gadolinium ガドリニウム 一部の化合物がMRIの画像を見やすくする。
Tb Terbium テルビウム 緑色に光る蛍光体に使われる。
Dy Dysprosium ジスプロシウム 高温でも磁力を保つ磁石づくりに役立つ。
Ho Holmium ホルミウム 特定の光を吸収する性質が測定器の校正に役立つ。
Er Erbium エルビウム 光ファイバーの信号を強めるために使われる。
Tm Thulium ツリウム レーザー用の結晶に加えられる。
Yb Ytterbium イッテルビウム とても正確な光格子時計の研究に使われる。
Lu Lutetium ルテチウム 放射線を光に変える検出器の結晶に使われる。
Hf Hafnium ハフニウム 酸化物は小さな電子部品の絶縁膜になる。
Ta Tantalum タンタル 電気を蓄える小型コンデンサーに使われる。
W Tungsten タングステン 金属の中でも特に融点が高く、白熱電球に使われる。
Re Rhenium レニウム 高温に耐える合金の材料になる。
Os Osmium オスミウム 金属の中でも特に密度が大きい。
Ir Iridium イリジウム 熱や腐食に強く、点火プラグにも使われる。
Pt Platinum 白金/はっきん プラチナとも呼ばれる。触媒や装飾品に使われる。
Au Gold 金/きん 薄い箔に延ばせる。電子部品の接点にも使われる。
Hg Mercury 水銀/すいぎん 常温で液体の金属。かつて温度計にも使われた。有毒。
Tl Thallium タリウム 特殊な光学材料などに使われる。有毒。
Pb Lead 鉛/なまり 密度が大きく、エックス線を遮る板にも使われる。有毒。
Bi Bismuth ビスマス 表面の薄い膜で結晶が虹色に見えることがある。
Po Polonium ポロニウム ポーランドにちなんだ名前を持つ放射性元素。
At Astatine アスタチン 自然界にとてもわずかしか存在しない放射性元素。
Rn Radon ラドン 岩石や土の中で生じる放射性の気体。
Fr Francium フランシウム フランスにちなんだ名前。短時間で別の原子核に変わる。
Ra Radium ラジウム キュリー夫妻の研究で発見された放射性元素。
Ac Actinium アクチニウム アクチノイドの先頭にある放射性元素。
Th Thorium トリウム 北欧神話の雷神トールにちなんだ名前。
Pa Protactinium プロトアクチニウム 名前はアクチニウムの前に来るという意味。
U Uranium ウラン 天王星にちなんだ名前で、自然の鉱石にも含まれる。
Np Neptunium ネプツニウム 天王星の外側の惑星、海王星にちなんだ名前。
Pu Plutonium プルトニウム 冥王星にちなんだ名前。放射性元素の研究に登場する。
Am Americium アメリシウム アメリカ大陸にちなんだ名前。
Cm Curium キュリウム キュリー夫妻の業績にちなんで命名された。
Bk Berkelium バークリウム 米国の都市バークレーにちなんだ名前。
Cf Californium カリホルニウム 発見に関わった米国のカリフォルニア州に由来。
Es Einsteinium アインスタイニウム アインシュタインの名前に由来する。
Fm Fermium フェルミウム 物理学者フェルミの名前に由来する。
Md Mendelevium メンデレビウム 周期表の発展に貢献したメンデレーエフにちなむ。
No Nobelium ノーベリウム ノーベル賞のもとになったノーベルにちなむ。
Lr Lawrencium ローレンシウム 物理学者ローレンスの名前に由来する。
Rf Rutherfordium ラザホージウム 原子核の研究で有名なラザフォードにちなむ。
Db Dubnium ドブニウム ロシアの研究都市ドゥブナにちなむ。
Sg Seaborgium シーボーギウム 元素の研究者シーボーグにちなんだ名前。
Bh Bohrium ボーリウム 原子の模型を考えたボーアにちなむ。
Hs Hassium ハッシウム ドイツのヘッセン州のラテン語名に由来する。
Mt Meitnerium マイトネリウム 物理学者マイトナーの名前に由来する。
Ds Darmstadtium ダームスタチウム ドイツの都市ダルムシュタットにちなむ。
Rg Roentgenium レントゲニウム エックス線を発見したレントゲンの名にちなむ。
Cn Copernicium コペルニシウム 天文学者コペルニクスの名前に由来する。
Nh Nihonium ニホニウム 日本の研究チームが命名した。日本に由来する。
Fl Flerovium フレロビウム フリョロフ核反応研究所の名に由来する。
Mc Moscovium モスコビウム ロシアのモスクワ州にちなんだ名前。
Lv Livermorium リバモリウム 米国のリバモアにある研究所にちなむ。
Ts Tennessine テネシン 米国のテネシー州にちなむ名前。
Og Oganesson オガネソン 物理学者オガネシアンにちなむ。原子番号は118。`;
const elements={};
elementRows.split('\n').forEach((line,i)=>{
  const [id,en,ja,note]=line.split(' '),[name,read]=ja.split('/'),z=i+1;
  const period=[2,10,18,36,54,86,118].findIndex(n=>z<=n)+1;
  const series=z>=57&&z<=71?'ランタノイド':z>=89&&z<=103?'アクチノイド':'';
  const pos=z-[0,0,2,10,18,36,54,86][period];
  const group=series?null:pos<=2&&z!==2?pos:18+z-[2,10,18,36,54,86,118][period-1];
  const kind=series||(id==='H'?'非金属':group===1?'アルカリ金属':group===2?'アルカリ土類金属の仲間':group===17?'ハロゲン':group===18?'貴ガスの族':group<=12?'遷移金属など':('B Si Ge As Sb Te'.split(' ').includes(id)?'半金属':'C N O P S Se'.split(' ').includes(id)?'非金属':'金属の仲間'));
  const state='H N O F Cl He Ne Ar Kr Xe Rn'.split(' ').includes(id)?'気体':['Hg','Br'].includes(id)?'液体':z>=100||[85,87].includes(z)?'未確定・推定を含む':'固体';
  elements[id]={id,z,en,name,read:read||name,note,period,group,kind,state,series,rx:z>=84||z===43||z===61};
});
