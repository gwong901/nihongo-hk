// Writing Studio Module: Interactive Calligraphy Canvas (Hiragana, Katakana, N5 Kanji)
// with Trace Watermark, Japanese Genkouyoushi Grid, Undo, Automated Shape Scoring & Romaji Typing Drill
window.NihongoApp = window.NihongoApp || {};

(function () {
  let mode = 'canvas'; // canvas | typing
  let category = 'hiragana'; // hiragana | katakana | kanji
  let selectedChar = 'あ';
  let showTrace = true;
  let showGrid = true;
  let strokesHistory = []; // Array of stroke point arrays for undo
  let lastScoreResult = null;

  // Typing drill state
  let typingIdx = 0;
  let typingFeedback = null;

  function getCharPool(cat) {
    if (cat === 'hiragana') return window.NihongoApp.KANA_DATA.hiragana.filter((k) => !k.empty);
    if (cat === 'katakana') return window.NihongoApp.KANA_DATA.katakana.filter((k) => !k.empty);
    return window.NihongoApp.LESSONS_DATA.n5Kanji;
  }

  function findCharInfo(cat, ch) {
    const pool = getCharPool(cat);
    return pool.find((item) => item.char === ch) || pool[0];
  }

  function openChar(ch, cat) {
    mode = 'canvas';
    if (cat) category = cat;
    selectedChar = ch;
    strokesHistory = [];
    lastScoreResult = null;
  }

  // Evaluate user's drawn canvas against reference glyph bitmap
  function evaluateDrawing(userCanvas, targetChar) {
    const size = 240;
    const refCanvas = document.createElement('canvas');
    refCanvas.width = size;
    refCanvas.height = size;
    const rCtx = refCanvas.getContext('2d');
    rCtx.fillStyle = '#000000';
    rCtx.textAlign = 'center';
    rCtx.textBaseline = 'middle';
    rCtx.font = '500 175px "Noto Serif JP", "Noto Sans JP", "Hiragino Mincho ProN", serif';
    rCtx.fillText(targetChar, size / 2, size / 2 + 8);

    // Downsample user canvas onto same size
    const uCanvas = document.createElement('canvas');
    uCanvas.width = size;
    uCanvas.height = size;
    const uCtx = uCanvas.getContext('2d');
    uCtx.drawImage(userCanvas, 0, 0, size, size);

    const refData = rCtx.getImageData(0, 0, size, size).data;
    const userData = uCtx.getImageData(0, 0, size, size).data;

    // Build dilated mask of reference (tolerance ~12px radius using coarse 8x8 cells)
    const grid = 30; // 30x30 cells (8px each)
    const cell = size / grid;
    const refMask = new Uint8Array(grid * grid);
    const userMask = new Uint8Array(grid * grid);

    for (let gy = 0; gy < grid; gy++) {
      for (let gx = 0; gx < grid; gx++) {
        let rHits = 0;
        let uHits = 0;
        for (let dy = 0; dy < cell; dy++) {
          for (let dx = 0; dx < cell; dx++) {
            const idx = ((gy * cell + dy) * size + (gx * cell + dx)) * 4 + 3;
            if (refData[idx] > 40) rHits++;
            if (userData[idx] > 40) uHits++;
          }
        }
        if (rHits > 3) refMask[gy * grid + gx] = 1;
        if (uHits > 3) userMask[gy * grid + gx] = 1;
      }
    }

    let refTotal = 0;
    let userTotal = 0;
    let coveredRef = 0;
    let accurateUser = 0;

    for (let gy = 0; gy < grid; gy++) {
      for (let gx = 0; gx < grid; gx++) {
        const i = gy * grid + gx;
        if (refMask[i]) {
          refTotal++;
          // Check 3x3 neighborhood in userMask for natural handwriting tolerance
          let found = false;
          for (let ny = Math.max(0, gy - 1); ny <= Math.min(grid - 1, gy + 1) && !found; ny++) {
            for (let nx = Math.max(0, gx - 1); nx <= Math.min(grid - 1, gx + 1); nx++) {
              if (userMask[ny * grid + nx]) { found = true; break; }
            }
          }
          if (found) coveredRef++;
        }
        if (userMask[i]) {
          userTotal++;
          let nearRef = false;
          for (let ny = Math.max(0, gy - 1); ny <= Math.min(grid - 1, gy + 1) && !nearRef; ny++) {
            for (let nx = Math.max(0, gx - 1); nx <= Math.min(grid - 1, gx + 1); nx++) {
              if (refMask[ny * grid + nx]) { nearRef = true; break; }
            }
          }
          if (nearRef) accurateUser++;
        }
      }
    }

    if (userTotal < 6) {
      return { score: 0, comment: '畫板仲好空喎！試下先跟住淡字臨摹寫晒成個字。' };
    }

    const recall = refTotal > 0 ? coveredRef / refTotal : 0;
    const precision = userTotal > 0 ? accurateUser / userTotal : 0;
    const f1 = (recall + precision) > 0 ? (2 * recall * precision) / (recall + precision) : 0;
    // Scale gently for encouraging beginner UX
    const score = Math.min(100, Math.round(f1 * 112));

    let comment = '繼續加油！可以打開「描紅底字」跟住比例多寫兩次。';
    if (score >= 88) comment = '超靚！！筆畫位置同比例都好工整，似書法家！🌟';
    else if (score >= 72) comment = '寫得好好！字形好清楚，可以試下關咗底字默寫一次！👏';
    else if (score >= 55) comment = '唔錯喎！整體結構已經掌握到，微調下筆畫長短就更靚。';

    return { score, comment };
  }

  function setupCanvas(container, info) {
    const canvas = container.querySelector('#writing-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const W = canvas.width;
    const H = canvas.height;
    let drawing = false;
    let currentStroke = [];

    function redraw() {
      ctx.clearRect(0, 0, W, H);
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.strokeStyle = document.documentElement.getAttribute('data-theme') === 'dark' ? '#F3EFE6' : '#1E2433';
      ctx.lineWidth = 11;

      strokesHistory.forEach((stroke) => {
        if (stroke.length < 2) {
          if (stroke.length === 1) {
            ctx.beginPath();
            ctx.arc(stroke[0].x, stroke[0].y, 5.5, 0, Math.PI * 2);
            ctx.fillStyle = ctx.strokeStyle;
            ctx.fill();
          }
          return;
        }
        ctx.beginPath();
        ctx.moveTo(stroke[0].x, stroke[0].y);
        for (let i = 1; i < stroke.length; i++) {
          ctx.lineTo(stroke[i].x, stroke[i].y);
        }
        ctx.stroke();
      });
    }

    function getPos(e) {
      const rect = canvas.getBoundingClientRect();
      const clientX = e.touches ? e.touches[0].clientX : e.clientX;
      const clientY = e.touches ? e.touches[0].clientY : e.clientY;
      return {
        x: ((clientX - rect.left) / rect.width) * W,
        y: ((clientY - rect.top) / rect.height) * H
      };
    }

    function startDraw(e) {
      e.preventDefault();
      drawing = true;
      currentStroke = [getPos(e)];
      strokesHistory.push(currentStroke);
      redraw();
    }

    function moveDraw(e) {
      if (!drawing) return;
      e.preventDefault();
      currentStroke.push(getPos(e));
      redraw();
    }

    function endDraw() {
      drawing = false;
      currentStroke = [];
    }

    canvas.addEventListener('pointerdown', startDraw);
    canvas.addEventListener('pointermove', moveDraw);
    window.addEventListener('pointerup', endDraw, { once: false });
    canvas.addEventListener('pointercancel', endDraw);

    redraw();

    container.querySelector('#btn-undo-stroke')?.addEventListener('click', () => {
      strokesHistory.pop();
      redraw();
    });

    container.querySelector('#btn-clear-canvas')?.addEventListener('click', () => {
      strokesHistory = [];
      lastScoreResult = null;
      redraw();
      const box = container.querySelector('#writing-score-box');
      if (box) box.innerHTML = '';
    });

    container.querySelector('#btn-check-writing')?.addEventListener('click', () => {
      const res = evaluateDrawing(canvas, info.char);
      lastScoreResult = res;
      if (res.score > 0) {
        window.NihongoApp.Store.recordWritingPractice(info.char, res.score);
      }
      render(container);
    });
  }

  function renderTyping(container) {
    const drills = window.NihongoApp.LESSONS_DATA.typingDrills;
    const item = drills[typingIdx % drills.length];
    const completed = window.NihongoApp.Store.getState().skills.writing.typingCompleted || {};

    return `
      <div class="card typing-card">
        <div class="card-head">
          <div>
            <h3>⌨️ 日文羅馬字打字練習 (Romaji IME Drill)</h3>
            <p class="muted small">香港人用電腦或手機打日文最常用羅馬字輸入法！睇提示輸入對應 Romaji（或直接打假名）。</p>
          </div>
          <span class="pill">已完成 ${Object.keys(completed).length} / ${drills.length} 詞</span>
        </div>

        <div class="typing-prompt">
          <div class="typing-hk">${item.hk}</div>
          <div class="typing-jp">${item.kanji} <span class="muted">（${item.kana}）</span></div>
          <button class="btn btn-secondary btn-sm" id="typing-speak-btn">🔊 聽讀音提示</button>
        </div>

        <form id="typing-form" class="typing-form">
          <input
            type="text"
            id="typing-input"
            class="typing-input"
            placeholder="輸入 Romaji（例如：${item.romaji.slice(0, 2)}...）或平假名"
            autocomplete="off"
            autocapitalize="off"
            spellcheck="false"
          />
          <button type="submit" class="btn btn-primary">核對答案</button>
        </form>

        ${typingFeedback ? `
          <div class="feedback-banner ${typingFeedback.ok ? 'ok' : 'err'}">
            ${typingFeedback.msg}
          </div>
        ` : ''}

        <div class="typing-nav">
          <button class="btn btn-outline btn-sm" id="typing-hint-btn">顯示 Romaji 提示</button>
          <button class="btn btn-secondary btn-sm" id="typing-next-btn">下一題 →</button>
        </div>
      </div>
    `;
  }

  function render(container) {
    const Store = window.NihongoApp.Store;
    const practicedMap = Store.getState().skills.writing.practicedChars || {};
    const pool = getCharPool(category);
    const info = findCharInfo(category, selectedChar);
    selectedChar = info.char;

    container.innerHTML = `
      <div class="page-head">
        <div>
          <h2>互動書寫道場 <span class="jp-accent">書道・入力</span></h2>
          <p class="muted">用滑鼠、觸控筆或手指喺田字格臨摹假名同 N5 漢字，系統會即時評分並追蹤進度！</p>
        </div>
        <div class="subtabs compact">
          <button class="subtab ${mode === 'canvas' ? 'active' : ''}" data-wmode="canvas">✍️ 手寫畫板</button>
          <button class="subtab ${mode === 'typing' ? 'active' : ''}" data-wmode="typing">⌨️ 羅馬字打字</button>
        </div>
      </div>

      ${mode === 'typing' ? renderTyping(container) : `
        <div class="subtabs">
          <button class="subtab ${category === 'hiragana' ? 'active' : ''}" data-wcat="hiragana">平假名 (46字)</button>
          <button class="subtab ${category === 'katakana' ? 'active' : ''}" data-wcat="katakana">片假名 (46字)</button>
          <button class="subtab ${category === 'kanji' ? 'active' : ''}" data-wcat="kanji">N5 常用漢字 (${window.NihongoApp.LESSONS_DATA.n5Kanji.length}字)</button>
        </div>

        <div class="writing-layout">
          <div class="card writing-stage">
            <div class="stage-top">
              <div>
                <span class="pill pill-accent">${info.romaji}</span>
                <span class="muted">共 ${info.strokes} 筆</span>
                ${info.origin ? `<span class="pill">繁體字源：「${info.origin}」</span>` : ''}
                ${info.hk ? `<span class="pill">${info.hk}</span>` : ''}
              </div>
              <button class="btn btn-secondary btn-sm" id="write-speak-btn">🔊 讀出</button>
            </div>

            <div class="canvas-frame ${showGrid ? 'with-grid' : ''}">
              ${showTrace ? `<div class="canvas-watermark" aria-hidden="true">${info.char}</div>` : ''}
              <canvas id="writing-canvas" width="320" height="320"></canvas>
            </div>

            <div class="canvas-controls">
              <label class="toggle-chip">
                <input type="checkbox" id="toggle-trace" ${showTrace ? 'checked' : ''} /> 描紅底字
              </label>
              <label class="toggle-chip">
                <input type="checkbox" id="toggle-grid" ${showGrid ? 'checked' : ''} /> 田字格
              </label>
              <button class="btn btn-outline btn-sm" id="btn-undo-stroke">↩ 復原一筆</button>
              <button class="btn btn-outline btn-sm" id="btn-clear-canvas">🗑 清除重寫</button>
              <button class="btn btn-primary" id="btn-check-writing">✨ 評分並記錄</button>
            </div>

            <div id="writing-score-box">
              ${lastScoreResult ? `
                <div class="score-result-card ${lastScoreResult.score >= 70 ? 'good' : 'try'}">
                  <div class="score-num">${lastScoreResult.score}<span>分</span></div>
                  <div>
                    <strong>${lastScoreResult.score >= 70 ? '過關成功！已記錄進度' : '可以再試一次！'}</strong>
                    <p class="muted small">${lastScoreResult.comment}</p>
                  </div>
                </div>
              ` : ''}
            </div>

            <div class="hk-tip-box" style="margin-top:14px;">
              🇭🇰 ${info.hkTip || info.hkNote || ''}
              ${info.onyomi ? `<br><small class="muted">音讀：${info.onyomi} ｜ 訓讀：${info.kunyomi}</small>` : ''}
            </div>
          </div>

          <div class="card char-picker-card">
            <h4>選擇練習字元</h4>
            <p class="muted small">綠色勾號代表已經練習過並成功記錄。</p>
            <div class="char-picker-grid">
              ${pool.map((item) => {
                const rec = practicedMap[item.char];
                const isSel = item.char === info.char;
                return `
                  <button class="char-pick-btn ${isSel ? 'selected' : ''} ${rec ? 'practiced' : ''}" data-pick="${item.char}">
                    <span class="cp-char">${item.char}</span>
                    <span class="cp-sub">${item.romaji.split('/')[0].trim()}</span>
                    ${rec ? `<span class="cp-badge">✓</span>` : ''}
                  </button>
                `;
              }).join('')}
            </div>
          </div>
        </div>
      `}
    `;

    // Mode toggle
    container.querySelectorAll('[data-wmode]').forEach((btn) => {
      btn.addEventListener('click', () => {
        mode = btn.getAttribute('data-wmode');
        typingFeedback = null;
        render(container);
      });
    });

    if (mode === 'canvas') {
      container.querySelectorAll('[data-wcat]').forEach((btn) => {
        btn.addEventListener('click', () => {
          category = btn.getAttribute('data-wcat');
          const newPool = getCharPool(category);
          selectedChar = newPool[0].char;
          strokesHistory = [];
          lastScoreResult = null;
          render(container);
        });
      });

      container.querySelectorAll('[data-pick]').forEach((btn) => {
        btn.addEventListener('click', () => {
          selectedChar = btn.getAttribute('data-pick');
          strokesHistory = [];
          lastScoreResult = null;
          window.NihongoApp.Speech.speak(selectedChar);
          render(container);
        });
      });

      container.querySelector('#toggle-trace')?.addEventListener('change', (e) => {
        showTrace = e.target.checked;
        render(container);
      });

      container.querySelector('#toggle-grid')?.addEventListener('change', (e) => {
        showGrid = e.target.checked;
        render(container);
      });

      container.querySelector('#write-speak-btn')?.addEventListener('click', () => {
        window.NihongoApp.Speech.speak(info.char);
      });

      setupCanvas(container, info);
    } else {
      const drills = window.NihongoApp.LESSONS_DATA.typingDrills;
      const item = drills[typingIdx % drills.length];

      container.querySelector('#typing-speak-btn')?.addEventListener('click', () => {
        window.NihongoApp.Speech.speak(item.kana);
      });

      container.querySelector('#typing-hint-btn')?.addEventListener('click', () => {
        typingFeedback = { ok: true, msg: `💡 提示：羅馬字係「${item.romaji}」` };
        render(container);
      });

      container.querySelector('#typing-next-btn')?.addEventListener('click', () => {
        typingIdx = (typingIdx + 1) % drills.length;
        typingFeedback = null;
        render(container);
      });

      container.querySelector('#typing-form')?.addEventListener('submit', (e) => {
        e.preventDefault();
        const val = (container.querySelector('#typing-input')?.value || '').trim().toLowerCase();
        if (val === item.romaji.toLowerCase() || val === item.kana || val === item.kanji) {
          window.NihongoApp.Store.recordTypingComplete(item.romaji);
          window.NihongoApp.Speech.speak(item.kana);
          typingFeedback = { ok: true, msg: `✅ 完全正確！${item.kanji}（${item.romaji}）= ${item.hk}` };
          typingIdx = (typingIdx + 1) % drills.length;
        } else {
          typingFeedback = { ok: false, msg: `❌ 未啱喎～你輸入咗「${val || '空白'}」，試多一次或者撳提示！` };
        }
        render(container);
      });

      setTimeout(() => container.querySelector('#typing-input')?.focus(), 50);
    }
  }

  window.NihongoApp.WritingModule = { render, openChar };
})();
