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
              biome: 'taiga snowy_tiaga old_growth_pine_taiga old_growth_spruce_taiga  ',
              placement: null,
              height: '0~40 ',
              image: null,
           
note: `クロコアイトは、1797年のクロムの発見につながった歴史的な鉱物です。その名前は、鮮やかな橙色にちなんでギリシャ語のサフランに由来しています。

鉛に富む鉱床とクロムに富む岩石に由来する地下水が出会うことで形成されることがあり、自然界では比較的珍しい鉱物です。特にオーストラリアのタスマニア島では美しい針状結晶が産出し、タスマニア州を象徴する鉱物にも指定されています。`,

note_en: `Crocoite is a historically significant mineral that led to the discovery of chromium in 1797. Its name comes from the Greek word for saffron, referring to its vivid orange color.

It is a relatively rare mineral that can form when groundwater from lead-rich ore deposits encounters groundwater from chromium-rich rocks. Tasmania, Australia, is particularly famous for its beautiful needle-like crystals, and crocoite is recognized as the state's mineral emblem.`,

links: [
    {
        name: 'Mindat.org',
        url: 'https://www.mindat.org/min-1157.html'
    },
    {
        name: 'Australian Museum',
        url: 'https://australian.museum/learn/minerals/mineral-factsheets/crocoite-limonite/'
    }]},
       // ...他の鉱物も同様に note_en を追加
     
       { id: 'serpentinite', name: '蛇紋岩', en: 'Serpentinite', alias: 'じゃもんがん', color: '#a8b98a', status: '実装', dimension: null, biome: null, placement: null, height: null, image: null, 
              
note: `蛇紋岩は、蛇の皮に似た模様や光沢にちなんで名付けられた岩石です。主に地球のマントルを構成するかんらん岩が、水と反応することで形成されます。

この反応は蛇紋岩化と呼ばれ、その過程で水素が発生することがあります。深海で生じるこのような化学反応は、太陽光に依存しない生態系を支えており、地球最初の生命の誕生にも関与した可能性があると考えられています。

また、蛇紋岩はクロムやニッケルなどの鉱物資源とも深い関係を持っています。`,

note_en: `Serpentinite is a rock named after its snakeskin-like patterns and luster. It forms primarily when peridotite, a major component of Earth's mantle, reacts with water.

This process, known as serpentinization, can produce hydrogen gas. Such chemical reactions in the deep ocean support ecosystems that do not depend on sunlight and may have contributed to the emergence of the earliest life on Earth.

Serpentinite is also closely associated with mineral resources such as chromium and nickel.`,

links: [
    {
        name: 'Wikipedia',
        url: 'https://ja.wikipedia.org/wiki/蛇紋岩',
        url_en: 'https://en.wikipedia.org/wiki/Serpentinite'
    },
    {
        name: 'California Geological Survey',
        url: 'https://www.conservation.ca.gov/cgs/Documents/Publications/CGS-Notes/CGS-Note-57-Serpentinite-and-Serpentine-a11y.pdf'
    }]},
      
    { id: 'fluorite', name: '蛍石', en: 'Fluorite', alias: 'ほたるいし けいせき フローライト フルオライト', color: '#c3a0ec', status: '実装', dimension: null, biome: 'dripstone_cavespetersite 0~112 windswept_savanna savanna_plateau eroded_badlands ', placement: null, height: '-32~96 ', image: null, 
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
   
    { id: 'pyrite', name: '黄鉄鉱', en: 'Pyrite', alias: 'おうてっこう パイライト', color: '#e5be68', status: '実装', dimension: 'オーバーワールド', biome: 'Stony_peaks Desert Badlands', placement: 床, height: ' -32~128 ', image: 'pyrite_img.png', 
    note: 'パイライトは非常に産出環境が幅広く、熱水鉱床から堆積岩、石炭層までさまざまな環境で形成されます。石炭層や黒色頁岩にも産出することが知られています。',
    note_en: 'Pyrite forms in a wide range of geological environments, from hydrothermal deposits to sedimentary rocks and coal seams. It is also known to occur in black shale and coal seams.'},
   
    { id: 'labradorite', name: 'ラブラドライト', en: 'Labradorite', alias: '曹灰長石', color: '#83c6d0', status: '実装', dimension: 'オーバーワールド', biome: null, placement: null, height: ' 20 ~ -10 ', image: null, 
             
note: `ラブラドライトは、カナダのラブラドル地方にちなんで名付けられた斜長石の一種です。見る角度によって青色や緑色、金色などの輝きを放つことがあり、この現象はラブラドレッセンスと呼ばれています。

この美しい色彩は色素によるものではなく、岩石がゆっくりと冷却される過程で形成された、結晶内部のナノメートル規模の層状構造による光の干渉で生じます。

特に鮮やかな虹色を示すフィンランド産のものはスペクトロライトとして知られ、第二次世界大戦中の防衛施設の建設作業で発見されました。

また、ラブラドライトは玄武岩や斑糲岩、ノーライト、斜長岩などを構成する鉱物でもあります。`,

note_en: `Labradorite is a variety of plagioclase feldspar named after the Labrador region of Canada. Depending on the viewing angle, it can display brilliant flashes of blue, green, and gold, an optical phenomenon known as labradorescence.

These beautiful colors are not caused by pigments, but by light interference within nanoscale layers that develop inside the crystal as the host rock cools slowly.

Finnish labradorite displaying exceptionally vivid rainbow colors is known as spectrolite. It was discovered during the construction of defensive fortifications in World War II.

Labradorite is also a rock-forming mineral found in basalt, gabbro, norite, and anorthosite.`,

links: [
    {
        name: 'Wikipedia',
        url: 'https://ja.wikipedia.org/wiki/曹灰長石',
        url_en: 'https://en.wikipedia.org/wiki/Labradorite'
    },
    {
        name: 'Mindat.org',
        url: 'https://www.mindat.org/min-2308.html'
    },
    {
        name: 'Geology.com',
        url: 'https://geology.com/gemstones/labradorite/'
    }]},
     
    { id: 'prehnite', name: 'ぶどう石', en: 'Prehnite', alias: 'プレーナイト ', color: '#83c6d0', status: '実装', dimension: 'オーバーワールド',  biome:  ' lush_caves stony_shore deep_ocean ',　height: '-32~64 ', image: null, 
              
note: `ぶどう石は、1788年にオランダの軍人ヘンドリック・フォン・プレーンにちなんで命名された鉱物で、人名に由来する名前を与えられた最初の鉱物とされています。日本では、結晶の集合体がぶどうの房に似ていることから、ぶどう石と呼ばれています。

玄武岩などの火山岩に残された気泡の跡や亀裂に、比較的低温の熱水から結晶が成長することがあります。淡い黄緑色が一般的ですが、橙色や淡青色などの珍しい色彩を持つものも存在します。

また、ぶどう石は岩石が受けた変成作用の程度を推定する手掛かりにもなり、地質学では「ぶどう石・パンペリー石相」という分類にもその名前が使われています。`,

note_en: `Prehnite was named in 1788 in honor of the Dutch military officer Hendrik von Prehn and is widely regarded as the first mineral to be named after a person. Its Japanese name means "grape stone," referring to its grape-like crystal aggregates.

Prehnite can crystallize from relatively low-temperature hydrothermal fluids within fractures and former gas cavities in volcanic rocks such as basalt. Although pale yellowish-green is its typical color, rare orange and pale blue specimens also exist.

Prehnite is also an important geological indicator of low-grade metamorphism, lending its name to the prehnite-pumpellyite facies.`,

links: [
    {
        name: 'Wikipedia',
        url: 'https://ja.wikipedia.org/wiki/葡萄石',
        url_en: 'https://en.wikipedia.org/wiki/Prehnite'
    },
    {
        name: 'Mindat.org',
        url: 'https://www.mindat.org/min-3277.html'
    },
    {
        name: 'Museum Wales',
        url: 'https://museum.wales/mineralogy-of-wales/database/?mineral=394&name=Prehnite'
    }
]
 },
      
             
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
   
note: `ピーターサイトは、1962年にナミビアで鉱物商のシド・ピーターズによって発見された、比較的新しい宝石です。青色や金色の光沢が複雑に入り乱れる様子が嵐や稲妻を思わせることから、「嵐の石」とも呼ばれています。

タイガーアイと同様に、内部の繊維状鉱物によってシャトヤンシーと呼ばれる光学現象を示します。しかし、タイガーアイとは異なり、繊維が不規則な方向を向いているため、見る角度によって石の各部分が異なる輝きを放ちます。

代表的な産地はナミビアと中国の河南省で、ナミビア産は青灰色、中国産は赤褐色や金色を主体とする傾向があります。

興味深いことに、最初に発見されたピーターサイトは、一見すると地味な苦灰岩の礫の内部に隠れていました。`,

note_en: `Pietersite is a relatively recently discovered gemstone, first identified in Namibia in 1962 by mineral dealer Sid Pieters. Its swirling blue and golden reflections resemble storm clouds and lightning, earning it the nickname "Tempest Stone."

Like tiger's eye, pietersite exhibits an optical phenomenon known as chatoyancy, caused by fibrous minerals within the stone. Unlike tiger's eye, however, its fibers are oriented in irregular directions, causing different areas of the stone to shine as the viewing angle changes.

Its principal sources are Namibia and Henan Province in China. Namibian specimens tend to be bluish-gray, while Chinese specimens often display reddish-brown and golden colors.

Interestingly, the first discovered pietersite was hidden inside seemingly ordinary dolostone cobbles.`,

links: [
    {
        name: 'Wikipedia',
        url: 'https://en.wikipedia.org/wiki/Pietersite'
    },
    {
        name: 'Gemdat.org',
        url: 'https://www.gemdat.org/gem-27262.html'
    },
    {
        name: 'GIA - Gemological Institute of America',
        url: 'https://www.gia.edu/gems-gemology/winter-2010-pietersite-namibia-hu'
    }]},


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
    }]},
       
 { id: 'sunstone', name: 'サンストーン', en: 'Sunstone', alias: '', color: '#d0dc70', status: '実装', dimension: 'nether', biome: 'nether_wastes ', placement: 床, height:  '60~90 ', image: null, 
                
note: `サンストーンは、太陽の光を閉じ込めたような輝きを持つ長石類の宝石です。結晶内部に含まれる赤鉄鉱や自然銅などの微細な板状結晶が光を反射することで、アベンチュレッセンスと呼ばれる独特の光学現象を示すことがあります。

特にアメリカのオレゴン州では、自然銅を内包した珍しいサンストーンが玄武岩質の溶岩から産出します。一般的な赤橙色だけでなく、緑色や青緑色、さらには一つの結晶に複数の色彩を持つものも存在します。

多くの宝石では内包物が透明度を損なう原因となりますが、サンストーンでは内包物そのものが美しさの源となっています。`,

note_en: `Sunstone is a feldspar gemstone with a brilliance reminiscent of sunlight trapped within a crystal. Tiny plate-like inclusions of minerals such as hematite or native copper reflect light, sometimes producing a distinctive optical phenomenon known as aventurescence.

Oregon, USA, is particularly famous for its unusual copper-bearing sunstones found in basaltic lava flows. In addition to the common reddish-orange colors, rare green and bluish-green specimens exist, as well as crystals displaying multiple colors.

While inclusions often reduce the clarity of gemstones, they are the very source of sunstone's distinctive beauty.`,

links: [
    {
        name: 'Wikipedia',
        url: 'https://en.wikipedia.org/wiki/Sunstone'
    },
    {
        name: 'Geology.com',
        url: 'https://geology.com/gemstones/sunstone/'
    },
    {
        name: 'GIA - Gemological Institute of America',
        url: 'https://www.gia.edu/sunstone-description'
    }
]
},


{ id: 'staurolite', name: '十字石', en: 'Staurolite', alias: '', color: '#d0dc70', status: '実装', dimension: '', biome:  'windswept_hills windswept_gravelly jagged_peaks windswept_forest ', placement: null, height:  '16~160 ' , image: null, 
                
note: `十字石は、2つの結晶が互いに貫入して十字架のような形状を形成することがある鉱物です。この現象は貫入双晶と呼ばれ、約60度または90度の角度で交差します。特に90度で交差する結晶は比較的珍しく、鉱物収集家に好まれています。

欧米では「妖精の十字架」とも呼ばれ、古くからお守りや宗教的な装飾品として利用されてきました。アメリカのバージニア州には、キリストの死を悲しんだ妖精の涙が十字石になったという伝承も残されています。

また、十字石は片岩や片麻岩などの変成岩に産出し、岩石が過去に受けた温度や圧力を推定するための重要な手掛かりにもなります。`,

note_en: `Staurolite is a mineral that can form cross-shaped structures when two crystals interpenetrate. This phenomenon, known as penetration twinning, produces crystals intersecting at approximately 60 or 90 degrees. Right-angled twins are relatively uncommon and are highly prized by mineral collectors.

Also known as "Fairy Crosses," these crystals have long been used as good luck charms and religious ornaments. A legend from Virginia, USA, tells of fairies whose tears turned into staurolite crystals upon hearing of the death of Christ.

Staurolite occurs in metamorphic rocks such as schist and gneiss and serves as an important geological indicator of the temperature and pressure conditions experienced by rocks in the past.`,

links: [
    {
        name: 'Wikipedia',
        url: 'https://ja.wikipedia.org/wiki/十字石',
        url_en: 'https://en.wikipedia.org/wiki/Staurolite'
    },
    {
        name: 'Geology.com',
        url: 'https://geology.com/minerals/staurolite.shtml'
    },
    {
        name: 'Mindat.org',
        url: 'https://www.mindat.org/a/best_staurolite'
    },
    {
        name: 'International Gem Society',
        url: 'https://www.gemsociety.org/article/staurolite-jewelry-and-gemstone-information/'
    }
]
},


{ id: 'tourmaline', name: 'トルマリン', en: 'Tourmaline', alias: '電気石', color: '#d0dc70', status: '実装', dimension: '', biome: '', placement: null, height: null, image: null, 
                
note: `トルマリンは、温度変化や圧力によって結晶表面に電荷が生じるという特殊な性質を持っています。日本ではこの性質にちなんで電気石と呼ばれています。

トルマリンは単一の鉱物種ではなく、共通した結晶構造を持つ鉱物のグループです。含まれる元素によって非常に豊富な色彩を示し、かつてはエメラルドなどの別の宝石と混同されることもありました。

結晶の成長中に周囲の化学組成が変化すると、一つの結晶に複数の色彩が現れることがあります。中心部が桃色で外側が緑色のものは、スイカの断面に似ていることからウォーターメロントルマリンと呼ばれています。

また、1980年代後半にブラジルで発見されたパライバトルマリンは、銅に由来する鮮烈な青色や青緑色で知られています。`,

note_en: `Tourmaline possesses the remarkable ability to develop electrical charges on its crystal surfaces in response to changes in temperature or applied pressure. Its Japanese name, meaning "electric stone," reflects these properties.

Tourmaline is not a single mineral species but a group of minerals sharing a common crystal structure. Variations in chemical composition produce an extraordinary range of colors, and it was historically mistaken for other gemstones such as emerald.

Changes in the surrounding chemical environment during crystal growth can produce multiple colors within a single crystal. Specimens with a pink center and green exterior are known as watermelon tourmaline because of their resemblance to a sliced watermelon.

Paraiba tourmaline, first discovered in Brazil in the late 1980s, is renowned for its vivid copper-related blue and bluish-green colors.`,

links: [
    {
        name: 'Wikipedia',
        url: 'https://ja.wikipedia.org/wiki/電気石',
        url_en: 'https://en.wikipedia.org/wiki/Tourmaline'
    },
    {
        name: 'Geology.com',
        url: 'https://geology.com/minerals/tourmaline.shtml'
    },
    {
        name: 'GIA - Gemological Institute of America',
        url: 'https://www.gia.edu/tourmaline-description'
    }
]
},



{ id: 'neptunite', name: '海王石', en: 'Neptunite', alias: 'ネプチュナイト　ネプテューヌ　ネプトゥヌス', color: '#d0dc70', status: '実装', dimension: '', biome: 'old_growth_pine_taiga old_growth_spruce_taiga taiga ', placement: null, height: '-32~160 ', image: null, 
               
note: `海王石は、1893年にグリーンランドで発見された鉱物として記載され、ローマ神話の海神ネプトゥヌスにちなんで名付けられました。発見地では、北欧神話の海神エーギルに由来する名前を持つ錐輝石と共存していたため、別の海神の名前が与えられたという興味深い経緯があります。

一見すると漆黒の結晶ですが、薄い部分に光を透過させると暗赤色や赤褐色を示すことがあります。

アメリカのカリフォルニア州では、青色のベニトアイトや白色のソーダ沸石と共存する美しい標本が産出します。黒、青、白の鮮やかな対比から、鉱物収集家に好まれています。

1907年にカリフォルニアで発見された海王石は、当初カルロサイトという別の鉱物と考えられていましたが、その後、既知の海王石と同じ鉱物であることが判明しました。`,

note_en: `Neptunite was first described in 1893 from Greenland and named after Neptune, the Roman god of the sea. At its original discovery site, it occurred alongside aegirine, a mineral named after Aegir, the Norse sea god. This association inspired its mythological name.

Although neptunite appears jet-black at first glance, thin portions of its crystals can reveal dark red or reddish-brown colors when light passes through them.

California, USA, is famous for beautiful specimens in which neptunite occurs alongside blue benitoite and white natrolite. The striking contrast between black, blue, and white makes these specimens particularly attractive to mineral collectors.

Neptunite discovered in California in 1907 was initially considered a separate mineral called carlosite, but was subsequently identified as the already known mineral neptunite.`,

links: [
    {
        name: 'Wikipedia',
        url: 'https://en.wikipedia.org/wiki/Neptunite'
    },
    {
        name: 'Mindat.org',
        url: 'https://www.mindat.org/min-2883.html'
    },
    {
        name: 'Handbook of Mineralogy',
        url: 'https://www.handbookofmineralogy.org/pdfs/neptunite.pdf'
    },
    {
        name: 'GIA - Gemological Institute of America',
        url: 'https://www.gia.edu/gems-gemology/summer-2013-labnotes-rare-faceted-neptunite'
    }
]
},


{ id: 'labradorite', name: '', en: '', alias: '', color: '#d0dc70', status: '実装', dimension: '', biome: 'basalt_deltas frozen_ocean deep_frozen_ocean frozen_peaks ', placement: null, height:  '-10~20 ', image: null, 
                note: '',
                note_en: '',
                links: [ {
        name: '',
        url: '' }]},

{ id: 'turmalin', name: '', en: '', alias: '', color: '#d0dc70', status: '実装', dimension: '', biome: ' jungle sparse_jungle bamboo_jungle ', placement: null, height: '-16~128 ' , image: null, 
                note: '',
                note_en: '',
                links: [ {
        name: '',
        url: '' }]},

        { id: 'mossagate', name: '', en: '', alias: '', color: '#d0dc70', status: '実装', dimension: '', biome: ' jungle sparse_jungle bamboo_jungle ', placement: null, height: '-30~60 ', image: null, 
                note: '',
                note_en: '',
                links: [ {
        name: '',
        url: '' }]},

        { id: 'commonopal', name: '', en: '', alias: '', color: '#d0dc70', status: '実装', dimension: '', biome:  'desert', placement: null, height: '0~40 ' , image: null, 
                note: '',
                note_en: '',
                links: [ {
        name: '',
        url: '' }]},

        { id: 'jamborite', name: '', en: '', alias: '', color: '#d0dc70', status: '実装', dimension: '', biome: '', placement: 'serpentinite_top', height:  '-16~96', image: null, 
                note: '',
                note_en: '',
                links: [ {
        name: '',
        url: '' }]},

        { id: 'azrite', name: '', en: '', alias: '', color: '#d0dc70', status: '実装', dimension: '', biome: 'badlands wooded_badlands eroded_badlands ', placement: null, height:  '16~96 ', image: null, 
                note: '',
                note_en: '',
                links: [ {
        name: '',
        url: '' }]},



];
/* 追記用メモ




*/
