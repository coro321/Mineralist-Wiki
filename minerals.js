/* MINECRAFT MOD
鉱物の分布ガイド
鉱物や岩石がどこで見つかるか、名前やバイオームから探せます。
開発中のWikiです。分布案や未定の項目を含みます。
鉱物・岩石を探す
ディメンション
生成場所
クリア 
Mineralist Wiki
*/

//Each entry is a Minecraft world-generation record.Use null for 	unknown fields.
const minerals = [
       {
              id: 'crocoite',
              name: 'クロコアイト',
              en: 'Crocoite',
              alias: '紅鉛鉱 こうえんこう',
              color: '#f89969',
              status: '試作済み',
              dimension: null,
              biome: null,
              placement: null,
              height: null,
              image: null,
              note: '母岩に赤橙色の結晶が付く形で試作。生成条件は未定。',
              note_en: 'Prototyped as red-orange crystals on host rock. Generation rules TBD.',
 links: [ {
        name: '',
        url: ''
    }]},
       // ...他の鉱物も同様に note_en を追加
     
       { id: 'serpentinite', name: '蛇紋岩', en: 'Serpentinite', alias: 'じゃもんがん', color: '#a8b98a', status: '実装', dimension: null, biome: null, placement: null, height: null, image: null, 
              note: '' ,
              links: [ {
        name: '',
        url: ''
    }]},
      
    { id: 'fluorite', name: '蛍石', en: 'Fluorite', alias: 'ほたるいし けいせき フローライト フルオライト', color: '#c3a0ec', status: '実装', dimension: null, biome: null, placement: null, height: ' 0 ~ -40 ', image: null, 
              note: '蛍石は熱水鉱床に産出する代表的な鉱物です。特に石灰岩の亀裂や空洞に、フッ素を含む熱水が流れ込むことで形成される例があります。',
              note_en:'',
               links: [ {
        name: '',
        url: ''
    }]},
      
    { id: 'peridot', name: 'ペリドット', en: 'Peridot', alias: 'かんらん石 橄欖石', color: '#d0dc70', status: '実装', dimension: 'ネザー', biome: '玄武岩デルタ', placement: null, height: null, image: null, 
                note: '',
                note_en: '',
                links: [ {
        name: '',
        url: ''
    }]},
   
    { id: 'pyrite', name: '黄鉄鉱', en: 'Pyrite', alias: 'おうてっこう パイライト', color: '#e5be68', status: '実装', dimension: 'オーバーワールド', biome: null, placement: null, height: ' 40 ~ 0 ', image: 'pyrite_img.png', 
    note: 'パイライトは非常に産出環境が幅広く、熱水鉱床から堆積岩、石炭層までさまざまな環境で形成されます。石炭層や黒色頁岩にも産出することが知られています。',
    note_en: 'Pyrite forms in a wide range of geological environments, from hydrothermal deposits to sedimentary rocks and coal seams. It is also known to occur in black shale and coal seams.'},
   
    { id: 'labradorite', name: 'ラブラドライト', en: 'Labradorite', alias: '曹灰長石', color: '#83c6d0', status: '実装', dimension: 'オーバーワールド', biome: null, placement: null, height: ' 20 ~ -10 ', image: null, 
             note: `ラブラドライトは斜長石の一種で、以下のような火成岩に含まれます。
                  - 玄武岩（Basalt）
                  - 斑糲岩（Gabbro）
                  - ノーライト（Norite）
                  - 斜長岩（Anorthosite）
                    特に斜長岩では、ラブラドライトが主要な構成鉱物となることもあります。`,
              note_en:'' ,links: [ {
        name: 'Geology.com',
        url: 'https://geology.com/gemstones/labradorite/?utm_source=chatgpt.com'
    }]},
     
    { id: 'prehnite', name: 'ぶどう石', en: 'Prehnite', alias: 'プレナイト ', color: '#83c6d0', status: '実装', dimension: 'オーバーワールド', height: ' 0 ~ 40 ', image: null, 
               note: ``,
              note_en:`` },
      
             
{
    id: 'pietersite',
    name: 'ピーターサイト',
    en: 'Pietersite',
    alias: '嵐の石',
    color: '#83c6d0',
    status: '実装',
    dimension: 'オーバーワールド',
    biome: null,
    placement: null,
    height: 'Y=0～112',
    image: null,
    note: `ピーターサイトは、ナミビアと中国に代表的な産地を持つ比較的珍しい宝石です。
青石綿（クロシドライト）に由来する繊維状の構造を持ち、石英による珪化などを経て形成されます。`,
    note_en: ``,
    links: []
},



       { id: 'azurite', name: 'アズライト', en: 'Azurite', alias: '', color: '#a8b98a', status: '実装', dimension: null, biome: null, placement: null, height: 'Y=16～96', image: null, url: 'https://geology.com/minerals/azurite.shtml?utm_source=chatgpt.com',
             note: 'アズライトは銅鉱床の風化によって生じる二次鉱物で、二酸化炭素を含んだ水が銅鉱石と反応し、岩盤の亀裂や空洞に析出します。アメリカのアリゾナ州やモロッコ、ナミビアなどにも著名な産地があります。',

             note_en: 'Azurite is a secondary mineral formed through the weathering of copper deposits. Water containing dissolved carbon dioxide reacts with copper-bearing minerals, causing azurite to crystallize in fractures and cavities within rocks. Notable localities include Arizona in the United States, Morocco, and Namibia.',
links: [
    {
        name: 'Wikipedia',
        //表示するサイト名
        url: 'https://ja.wikipedia.org/wiki/藍銅鉱',
        //日本語版・共通のURL
        url_en: 'https://en.wikipedia.org/wiki/Azurite'
        //英語版のURL（省略可能）
    },
    {
        name: 'Mindat.org',
        url: 'https://www.mindat.org/min-447.html'
    }
]
},
       





];
/* 追記用メモ
サンストーン sunstone 90 ~ 60 
ピーターサイト  pietersite
ぶどう石prehnite
十字石 staurolite
トルマリンtourmaline
モスアゲート mossagate
コモンオパール commonopal
ジャンボライト jamborite
海王石 neptunite
アズライト　azurite


*/
