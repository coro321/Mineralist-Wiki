
let currentLang = 'ja'; // 現在の言語 ('ja' または 'en')

// UIやデータ値の翻訳辞書
const i18n = {
  ja: {
    title: '鉱物・岩石データベース',
    searchPlaceholder: '鉱物名・別名・特徴で検索...',
    reset: 'リセット',
    all: 'すべて',
    undecided: '未定',
    noResults: '該当する鉱物・岩石がありません。検索語や絞り込み条件を変えてみてください。',
    count: (m, t) => `${m}件 / 全 ${t} 件`,
    labels: { dimension: 'ディメンション', biome: 'バイオーム', placement: '生成場所', height: '高度(Y)' },
    values: {} // 日本語は元の値をそのまま使う
  },
  en: {
    title: 'Mineral & Rock Database',
    searchPlaceholder: 'Search by name, alias, or feature...',
    reset: 'Reset',
    all: 'All',
    undecided: 'TBD',
    noResults: 'No matching minerals or rocks found. Try different keywords or filters.',
    count: (m, t) => `${m} / ${t} items`,
    labels: { dimension: 'Dimension', biome: 'Biome', placement: 'Placement', height: 'Height (Y)' },
    values: {
      'オーバーワールド': 'Overworld',
      'ネザー': 'Nether',
      'エンド': 'End',
      '玄武岩デルタ': 'Basalt Deltas',
      '床': 'Floor',
      '壁': 'Wall',
      '天井': 'Ceiling',
      '地中': 'Underground',
      '試作済み': 'Prototyped',
      '候補': 'Candidate',
      '分布案': 'Planned'
    }
  }
};

// 値を現在の言語に翻訳する補助関数
const tVal = (val) => {
  if (val == null || val === '' || val === '未定') {
    return i18n[currentLang].undecided;
  }
  return i18n[currentLang].values[val] ?? val;
};







const form = document.querySelector('#filters');
const results = document.querySelector('#results');
const count = document.querySelector('#count');
const params = new URLSearchParams(location.search);
const normalize = value => value.normalize('NFKC').toLowerCase().replace(/[ァ-ヶ]/g, letter =>
  String.fromCharCode(letter.charCodeAt(0) - 0x60));
const filterOptions = {
  dimension: ['オーバーワールド', 'ネザー', 'エンド'],
  placement: ['床', '壁', '天井', '地中'],
};

for (const [field, defaults] of Object.entries(filterOptions)) {
  const values = new Set([...defaults, ...minerals.map(mineral => mineral[field]).filter(Boolean), '未定']);
  const select = form.elements[field];
  select.append(new Option('すべて', ''), ...[...values].map(value => new Option(value)));
  if (values.has(params.get(field))) select.value = params.get(field);
}
form.elements.q.value = params.get('q') ?? '';


function findMinerals(query, dimension, placement) {
  const words = normalize(query)
    .trim()
    .split(/\s+/)
    .filter(Boolean);

  return minerals.filter(mineral => {
    const searchText = normalize([
      mineral.name,
      mineral.en,
      mineral.alias,
      mineral.status,
      mineral.dimension ?? '未定',
      mineral.biome ?? '未定',
      mineral.placement ?? '未定',
      mineral.height ?? '未定',

      // 英語の翻訳値も検索対象にする
      ...[
        mineral.status,
        mineral.dimension,
        mineral.biome,
        mineral.placement
      ].map(value =>
        i18n.en.values[value] ?? value ?? 'TBD'
      )

    ].join(' '));

    // 検索条件に一致する鉱物を返す
    return words.every(word => searchText.includes(word))
      && (!dimension ||
        (mineral.dimension ?? '未定') === dimension)
      && (!placement ||
        (mineral.placement ?? '未定') === placement);
  });
}

function element(tag, content, className) {
  const node = document.createElement(tag);
  node.textContent = content;
  if (className) node.className = className;
  return node;
}


function render() {
  const lang = i18n[currentLang];

  const { q, dimension, placement } =
    Object.fromEntries(new FormData(form));

  const matches = findMinerals(q, dimension, placement);

  // 検索件数の表示
  count.textContent = lang.count(
    matches.length,
    minerals.length
  );

  results.replaceChildren();

  // 検索結果がない場合
  if (!matches.length) {
    results.append(element('p', lang.noResults));
  }

  // 鉱物カードの生成
  for (const mineral of matches) {
    const card = document.createElement('article');
    card.style.setProperty('--mineral', mineral.color);

// ▼ ここから画像表示の処理を追加 ▼
  if (mineral.image) {
    const img = document.createElement('img');
   img.src = 'images/' + mineral.image;
    img.alt = `${mineral.name}の実物画像`;
    img.className = 'mineral-img';
    img.loading = 'lazy';   // 画面外の画像を遅延読み込みして高速化
    img.decoding = 'async'; // 画像の展開を非同期にして描画のカクつきを防止
    
img.addEventListener('click', () => {
    const overlay = document.createElement('div');
    overlay.className = 'image-overlay';

    const enlarged = document.createElement('img');
    enlarged.src = img.src;
    enlarged.alt = img.alt;

    overlay.append(enlarged);
    document.body.append(overlay);

    overlay.addEventListener('click', () => {
        overlay.remove();
    });
});


    card.append(img);
  }
  // ▲ ここまで ▲

    const details = document.createElement('dl');

    // 生成条件の翻訳
    for (const [label, value] of [
      [lang.labels.dimension, mineral.dimension],
      [lang.labels.biome, mineral.biome],
      [lang.labels.placement, mineral.placement],
      [lang.labels.height, mineral.height],
    ]) {
      details.append(
        element('dt', label),
        element('dd', tVal(value))
      );
    }

    // 鉱物名とステータスの表示
    card.append(
      element('span', tVal(mineral.status), 'status'),

      element('h2',
        currentLang === 'en'
          ? mineral.en
          : mineral.name
      ),

      element('p',
        currentLang === 'en'
          ? mineral.name
          : mineral.en,
        'en'
      ),

      details
    );

    // 補足説明
const note = currentLang === 'en'
  ? (mineral.note_en || mineral.note)
  : mineral.note;

if (note) {
  card.append(element('p', note, 'note'));
}

// 関連資料の表示
if (mineral.links?.length) {

  const references = document.createElement('div');
  references.className = 'references';

  const title = element(
    'p',
    currentLang === 'en'
      ? 'Further Reading'
      : '関連資料',
    'references-title'
  );

  references.append(title);

  const list = document.createElement('div');
  list.className = 'references-list';

  for (const link of mineral.links) {

    const a = document.createElement('a');

    a.href = currentLang === 'en'
      ? (link.url_en || link.url)
      : link.url;

    a.textContent = link.name + ' ↗';
    a.target = '_blank';
    a.rel = 'noopener noreferrer';

    list.append(a);
  }

  references.append(list);
  card.append(references);
}

// 解説や関連資料がなくても必ず表示
results.append(card);
  }

  // URLの更新
  if (location.protocol === 'file:') return;

  const url = new URL(location.href);

  for (const [key, value] of Object.entries({
    q, dimension, placement
  })) {
    if (value) url.searchParams.set(key, value);
    else url.searchParams.delete(key);
  }

  if (url.href !== location.href) {
    history.replaceState(null, '', url);
  }
}

form.addEventListener('input', render);
form.addEventListener('submit', event => event.preventDefault());
form.addEventListener('reset', () => queueMicrotask(render));
render();

//プルダウンの選択肢を現在の言語で作り直す関数

function updateSelectOptions() {
  for (const [field, defaults] of Object.entries(filterOptions)) {
    const select = form.elements[field];
    const currentValue = select.value; // 現在選択中の値を記憶
    const values = new Set([...defaults, ...minerals.map(m => m[field]).filter(Boolean), '未定']);

    select.replaceChildren(
      new Option(i18n[currentLang].all, ''),
      ...[...values].map(value => new Option(tVal(value), value))
    );
    select.value = currentValue; // 選択状態を復元
  }
}

// 言語切り替えタブがクリックされたときの処理
document.querySelectorAll('.lang-tab').forEach(tab => {
  tab.addEventListener('click', () => {
    currentLang = tab.dataset.lang;

    // 1. タブの見た目（activeクラス）を切り替え
    document.querySelectorAll('.lang-tab').forEach(t => {
      t.classList.toggle('active', t === tab);
    });

    // 2. HTML内の固定テキストを書き換え
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.dataset.i18n;
      if (i18n[currentLang][key]) el.textContent = i18n[currentLang][key];
    });

    // 3. 検索窓のプレースホルダーを書き換え
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
      const key = el.dataset.i18nPlaceholder;
      if (i18n[currentLang][key]) el.placeholder = i18n[currentLang][key];
    });

    // 4. プルダウンの選択肢と鉱物カードを再描画
    updateSelectOptions();
    render();
  });
});