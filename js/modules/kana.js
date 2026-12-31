// Kana & Vocabulary Module: Interactive Hiragana/Katakana Chart with HK Traditional Chinese Etymology,
// Dakuten, N5 Vocabulary Units & HK Kanji False Friends Cards
window.NihongoApp = window.NihongoApp || {};

(function () {
  let activeTab = 'hiragana'; // hiragana | katakana | dakuten | vocab | false-friends
  let selectedKana = null;
  let activeVocabUnit = 'greetings';

  function renderKanaGrid(list, masteredMap) {
    const headers = ['a 段', 'i 段', 'u 段', 'e 段', 'o 段'];
    const headerRow = headers.map((h) => `<div class="kana-col-head">${h}</div>`).join('');

    const cells = list.map((item, idx) => {
      if (item.empty) return `<div class="kana-cell empty"></div>`;
      const isMastered = Boolean(masteredMap[item.char]);
      const isSelected = selectedKana && selectedKana.char === item.char;
      return `
        <button class="kana-cell ${isMastered ? 'mastered' : ''} ${isSelected ? 'selected' : ''}" data-kana-idx="${idx}">
          <span class="kana-origin-mini">${item.origin}</span>
          <span class="kana-char">${item.char}</span>
          <span class="kana-romaji">${item.romaji}</span>
          ${isMastered ? '<span class="kana-check">✓</span>' : ''}
        </button>
      `;
    }).join('');

    return `
      <div class="kana-layout">
        <div class="card kana-chart-card">
          <div class="kana-grid-header">${headerRow}</div>
          <div class="kana-grid">${cells}</div>
        </div>
        <div class="card kana-detail-card" id="kana-detail-panel">
          ${renderKanaDetail(selectedKana || list[0], masteredMap)}
        </div>
      </div>
    `;
  }

  function renderKanaDetail(item, masteredMap) {
    if (!item || item.empty) return '<p class="muted">點擊左邊任何一個假名，即時聽發音同睇繁體字源！</p>';
    const isMastered = Boolean(masteredMap[item.char]);
    return `
      <div class="detail-top">
        <div class="detail-big-char">${item.char}</div>
        <div class="detail-meta">
          <div class="detail-romaji">${item.romaji}</div>
          <div class="pill pill-accent">繁體字源：「${item.origin}」</div>
          <div class="muted">${item.row} ・ ${item.strokes} 筆</div>
        </div>
      </div>
      <div class="detail-actions">
        <button class="btn btn-primary" id="kana-speak-btn">🔊 聽標準發音</button>
        <button class="btn btn-secondary" id="kana-practice-write-btn">✍️ 去手寫板練習</button>
        <button class="btn ${isMastered ? 'btn-matcha' : 'btn-outline'}" id="kana-master-btn">
          ${isMastered ? '✓ 已掌握' : '標記為已掌握'}
        </button>
      </div>
      <div class="hk-tip-box">
        <strong>🇭🇰 香港人記憶法：</strong><br>${item.hkTip}
      </div>
      ${item.example ? `
        <div class="example-card">
          <div class="example-label">例詞示範</div>
          <div class="example-row">
            <div>
              <span class="jp-med">${item.example.jp}</span>
              ${item.example.kanji ? `<span class="muted">（${item.example.kanji}）</span>` : ''}
              <span class="example-meaning">— ${item.example.meaning}</span>
            </div>
            <button class="btn btn-ghost btn-sm" id="kana-example-speak-btn">🔊 讀例詞</button>
          </div>
        </div>
      ` : ''}
    `;
  }

  function renderDakuten() {
    const list = window.NihongoApp.KANA_DATA.dakuten;
    return `
      <div class="card">
        <div class="card-head">
          <h3>濁音 (゛) 與半濁音 (゜)</h3>
          <span class="muted">點擊任何卡片收聽發音</span>
        </div>
        <p class="muted" style="margin-bottom:14px;">濁音由清音右上角加兩點「゛」組成（k→g, s→z, t→d, h→b）；半濁音由 は行 加個圓圈「゜」變成 p 音。</p>
        <div class="dakuten-grid">
          ${list.map((d) => `
            <button class="dakuten-card" data-speak="${d.char}">
              <span class="pill-mini">${d.type}</span>
              <div class="dakuten-chars">${d.char} <span class="muted">/ ${d.kata}</span></div>
              <div class="kana-romaji">${d.romaji}</div>
              <div class="muted small">原字：${d.base}</div>
            </button>
          `).join('')}
        </div>
      </div>
    `;
  }

  function renderVocab() {
    const units = window.NihongoApp.LESSONS_DATA.vocabUnits;
    const current = units.find((u) => u.id === activeVocabUnit) || units[0];
    return `
      <div class="unit-tabs">
        ${units.map((u) => `
          <button class="unit-tab ${u.id === current.id ? 'active' : ''}" data-unit="${u.id}">
            <span>${u.title}</span>
            <small>${u.level}</small>
          </button>
        `).join('')}
      </div>
      <div class="vocab-grid">
        ${current.items.map((item) => `
          <div class="card vocab-card">
            <div class="vocab-top">
              <div>
                <div class="vocab-jp">${item.jp}</div>
                ${item.kana !== item.jp ? `<div class="vocab-kana">${item.kana}</div>` : ''}
                <div class="romaji-tag">${item.romaji}</div>
              </div>
              <button class="icon-speak-btn" data-speak="${item.kana || item.jp}" title="播放發音">🔊</button>
            </div>
            <div class="vocab-hk">${item.hk}</div>
            <div class="hk-tip-mini">💡 ${item.bridge}</div>
          </div>
        `).join('')}
      </div>
    `;
  }

  function renderFalseFriends(reviewedMap) {
    const list = window.NihongoApp.LESSONS_DATA.kanjiFalseFriends;
    return `
      <div class="card intro-banner">
        <h3>⚠️ 香港人最易中伏嘅「日文漢字陷阱」</h3>
        <p class="muted">香港人學日文雖然睇得明大半漢字，但有啲詞彙意思同廣東話完全相反！點擊「記低咗」即可記錄閱讀進度並賺取 XP。</p>
      </div>
      <div class="ff-grid">
        ${list.map((ff) => {
          const seen = Boolean(reviewedMap[ff.jp]);
          return `
            <div class="card ff-card ${seen ? 'reviewed' : ''}">
              <div class="ff-head">
                <div>
                  <span class="ff-kanji">${ff.jp}</span>
                  <span class="muted">（${ff.kana} / ${ff.romaji}）</span>
                </div>
                <button class="icon-speak-btn" data-speak="${ff.kana}">🔊</button>
              </div>
              <div class="ff-trap">❌ ${ff.hkTrap}</div>
              <div class="ff-real">✅ 真實意思：<strong>${ff.jpMeaning}</strong></div>
              <p class="muted small">${ff.detail}</p>
              <button class="btn btn-sm ${seen ? 'btn-matcha' : 'btn-outline'} ff-mark-btn" data-ff="${ff.jp}">
                ${seen ? '✓ 已記低唔會中伏' : '記低咗！(+5 XP)'}
              </button>
            </div>
          `;
        }).join('')}
      </div>
    `;
  }

  function render(container) {
    const Store = window.NihongoApp.Store;
    const state = Store.getState();
    const kanaData = window.NihongoApp.KANA_DATA;

    let bodyHtml = '';
    if (activeTab === 'hiragana') {
      if (!selectedKana || !kanaData.hiragana.some((k) => k.char === selectedKana.char)) {
        selectedKana = kanaData.hiragana[0];
      }
      bodyHtml = renderKanaGrid(kanaData.hiragana, state.masteredKana || {});
    } else if (activeTab === 'katakana') {
      if (!selectedKana || !kanaData.katakana.some((k) => k.char === selectedKana.char)) {
        selectedKana = kanaData.katakana[0];
      }
      bodyHtml = renderKanaGrid(kanaData.katakana, state.masteredKana || {});
    } else if (activeTab === 'dakuten') {
      bodyHtml = renderDakuten();
    } else if (activeTab === 'vocab') {
      bodyHtml = renderVocab();
    } else if (activeTab === 'false-friends') {
      bodyHtml = renderFalseFriends(state.skills.reading.falseFriendsReviewed || {});
    }

    container.innerHTML = `
      <div class="page-head">
        <div>
          <h2>五十音與港人詞彙庫 <span class="jp-accent">かな・語彙</span></h2>
          <p class="muted">點擊任何假名即時發聲，對照繁體漢字字源同廣東話音讀，加速入門記憶。</p>
        </div>
      </div>
      <div class="subtabs">
        <button class="subtab ${activeTab === 'hiragana' ? 'active' : ''}" data-tab="hiragana">平假名 (あ〜ん)</button>
        <button class="subtab ${activeTab === 'katakana' ? 'active' : ''}" data-tab="katakana">片假名 (ア〜ン)</button>
        <button class="subtab ${activeTab === 'dakuten' ? 'active' : ''}" data-tab="dakuten">濁音・半濁音</button>
        <button class="subtab ${activeTab === 'vocab' ? 'active' : ''}" data-tab="vocab">N5 實用詞彙</button>
        <button class="subtab ${activeTab === 'false-friends' ? 'active' : ''}" data-tab="false-friends">⚠️ 漢字陷阱</button>
      </div>
      <div id="kana-body">${bodyHtml}</div>
    `;

    // Tab switching
    container.querySelectorAll('.subtab').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeTab = btn.getAttribute('data-tab');
        render(container);
      });
    });

    // Kana cell selection
    if (activeTab === 'hiragana' || activeTab === 'katakana') {
      const list = activeTab === 'hiragana' ? kanaData.hiragana : kanaData.katakana;
      container.querySelectorAll('[data-kana-idx]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const item = list[Number(btn.getAttribute('data-kana-idx'))];
          if (!item || item.empty) return;
          selectedKana = item;
          window.NihongoApp.Speech.speak(item.char);
          render(container);
        });
      });

      const speakBtn = container.querySelector('#kana-speak-btn');
      if (speakBtn && selectedKana) {
        speakBtn.addEventListener('click', () => window.NihongoApp.Speech.speak(selectedKana.char));
      }
      const exBtn = container.querySelector('#kana-example-speak-btn');
      if (exBtn && selectedKana && selectedKana.example) {
        exBtn.addEventListener('click', () => window.NihongoApp.Speech.speak(selectedKana.example.jp));
      }
      const masterBtn = container.querySelector('#kana-master-btn');
      if (masterBtn && selectedKana) {
        masterBtn.addEventListener('click', () => {
          Store.toggleMasteredKana(selectedKana.char);
          render(container);
        });
      }
      const writeBtn = container.querySelector('#kana-practice-write-btn');
      if (writeBtn && selectedKana) {
        writeBtn.addEventListener('click', () => {
          window.NihongoApp.WritingModule.openChar(selectedKana.char, activeTab);
          window.NihongoApp.navigate('writing');
        });
      }
    }

    // Vocab unit tabs
    container.querySelectorAll('[data-unit]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeVocabUnit = btn.getAttribute('data-unit');
        render(container);
      });
    });

    // Generic speak buttons
    container.querySelectorAll('[data-speak]').forEach((btn) => {
      btn.addEventListener('click', () => {
        window.NihongoApp.Speech.speak(btn.getAttribute('data-speak'));
      });
    });

    // False friends review button
    container.querySelectorAll('.ff-mark-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        Store.recordFalseFriend(btn.getAttribute('data-ff'));
        render(container);
      });
    });
  }

  window.NihongoApp.KanaModule = { render };
})();
