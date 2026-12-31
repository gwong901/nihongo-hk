// Reading Module: Interactive Graded Passages with Furigana/Romaji/HK Translation Toggles,
// Click-to-Inspect Word Glosses + Audio & Comprehension Quizzes
window.NihongoApp = window.NihongoApp || {};

(function () {
  let activePassageId = 'read-1';
  let inspectedToken = null;
  let quizAnswers = {};
  let quizSubmitted = false;

  function renderToken(token, sIdx, tIdx) {
    if (!token.romaji && !token.hk) {
      return `<span class="punct">${token.text}</span>`;
    }
    const showFuri = window.NihongoApp.Store.getState().settings.showFurigana;
    const isInspected = inspectedToken && inspectedToken.sIdx === sIdx && inspectedToken.tIdx === tIdx;
    const content = token.furi && showFuri
      ? `<ruby>${token.text}<rt>${token.furi}</rt></ruby>`
      : token.text;

    return `<button class="word-token ${isInspected ? 'active' : ''}" data-s="${sIdx}" data-t="${tIdx}">${content}</button>`;
  }

  function render(container) {
    const Store = window.NihongoApp.Store;
    const state = Store.getState();
    const passages = window.NihongoApp.LESSONS_DATA.readingPassages;
    const passage = passages.find((p) => p.id === activePassageId) || passages[0];
    const completedMap = state.skills.reading.completedPassages || {};
    const { showFurigana, showRomaji, showHkTranslation } = state.settings;

    container.innerHTML = `
      <div class="page-head">
        <div>
          <h2>互動閱讀教室 <span class="jp-accent">読解</span></h2>
          <p class="muted">點擊短文入面任何一個日文詞彙，即刻聽發音同睇香港繁體中文解析，讀完仲有小測驗！</p>
        </div>
      </div>

      <div class="passage-selector">
        ${passages.map((p) => {
          const score = completedMap[p.id];
          return `
            <button class="passage-tab ${p.id === passage.id ? 'active' : ''}" data-pid="${p.id}">
              <div class="pt-top">
                <span class="pill-mini">${p.level}</span>
                ${score !== undefined ? `<span class="score-badge">✓ ${score}%</span>` : ''}
              </div>
              <div class="pt-title">${p.title}</div>
              <div class="pt-sub">${p.topic}</div>
            </button>
          `;
        }).join('')}
      </div>

      <div class="reading-layout">
        <div class="card reading-main">
          <div class="reading-toolbar">
            <div>
              <h3>${passage.title}</h3>
              <span class="muted small">${passage.subtitle}</span>
            </div>
            <div class="toggle-group">
              <label class="toggle-chip">
                <input type="checkbox" id="toggle-furi" ${showFurigana ? 'checked' : ''} /> 振り仮名
              </label>
              <label class="toggle-chip">
                <input type="checkbox" id="toggle-romaji" ${showRomaji ? 'checked' : ''} /> Romaji
              </label>
              <label class="toggle-chip">
                <input type="checkbox" id="toggle-hk" ${showHkTranslation ? 'checked' : ''} /> 繁中翻譯
              </label>
              <button class="btn btn-primary btn-sm" id="read-all-btn">🔊 朗讀全文</button>
            </div>
          </div>

          <div class="sentences-list">
            ${passage.sentences.map((s, sIdx) => `
              <div class="sentence-block">
                <div class="sentence-jp-row">
                  <div class="sentence-tokens">
                    ${s.tokens.map((tok, tIdx) => renderToken(tok, sIdx, tIdx)).join('')}
                  </div>
                  <button class="icon-speak-btn" data-speak-sentence="${sIdx}" title="朗讀此句">🔊</button>
                </div>
                ${showRomaji ? `<div class="sentence-romaji">${s.romaji}</div>` : ''}
                ${showHkTranslation ? `<div class="sentence-hk">🇭🇰 ${s.hk}</div>` : ''}
              </div>
            `).join('')}
          </div>

          <div class="quiz-box">
            <h4>📝 閱讀理解小測驗</h4>
            ${passage.questions.map((q, qIdx) => {
              const picked = quizAnswers[qIdx];
              return `
                <div class="quiz-question">
                  <div class="q-text">${qIdx + 1}. ${q.q}</div>
                  <div class="q-options">
                    ${q.options.map((opt, oIdx) => {
                      let cls = 'q-opt';
                      if (picked === oIdx) cls += ' picked';
                      if (quizSubmitted) {
                        if (oIdx === q.answer) cls += ' correct';
                        else if (picked === oIdx && oIdx !== q.answer) cls += ' wrong';
                      }
                      return `<button class="${cls}" data-q="${qIdx}" data-o="${oIdx}" ${quizSubmitted ? 'disabled' : ''}>${opt}</button>`;
                    }).join('')}
                  </div>
                  ${quizSubmitted ? `<div class="q-explain">💡 ${q.explain}</div>` : ''}
                </div>
              `;
            }).join('')}
            <div class="quiz-actions">
              ${!quizSubmitted
                ? `<button class="btn btn-primary" id="submit-reading-quiz">提交答案並記錄進度</button>`
                : `<button class="btn btn-secondary" id="retry-reading-quiz">再做一次</button>`
              }
            </div>
          </div>
        </div>

        <aside class="card word-inspector">
          <h4>🔎 詞彙即時解析</h4>
          ${inspectedToken ? `
            <div class="inspector-content">
              <div class="insp-word">${inspectedToken.token.text}</div>
              ${inspectedToken.token.furi ? `<div class="insp-furi">${inspectedToken.token.furi}</div>` : ''}
              <div class="romaji-tag">${inspectedToken.token.romaji}</div>
              <div class="insp-hk">${inspectedToken.token.hk}</div>
              ${inspectedToken.token.note ? `<div class="hk-tip-box">🇭🇰 ${inspectedToken.token.note}</div>` : ''}
              <button class="btn btn-primary btn-sm" id="insp-speak-btn" style="margin-top:12px;">🔊 讀出呢個詞</button>
            </div>
          ` : `
            <div class="inspector-empty">
              <div style="font-size:2rem;">👆</div>
              <p class="muted">點擊左邊短文入面任何一個詞彙，呢度就會顯示讀音、香港繁體中文意思同文法貼士！</p>
            </div>
          `}
        </aside>
      </div>
    `;

    // Passage switcher
    container.querySelectorAll('[data-pid]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activePassageId = btn.getAttribute('data-pid');
        inspectedToken = null;
        quizAnswers = {};
        quizSubmitted = false;
        render(container);
      });
    });

    // Toggles
    container.querySelector('#toggle-furi')?.addEventListener('change', (e) => {
      Store.updateSetting('showFurigana', e.target.checked);
      render(container);
    });
    container.querySelector('#toggle-romaji')?.addEventListener('change', (e) => {
      Store.updateSetting('showRomaji', e.target.checked);
      render(container);
    });
    container.querySelector('#toggle-hk')?.addEventListener('change', (e) => {
      Store.updateSetting('showHkTranslation', e.target.checked);
      render(container);
    });

    // Read full passage
    container.querySelector('#read-all-btn')?.addEventListener('click', async () => {
      for (const s of passage.sentences) {
        const clean = s.jp.replace(/^[^：]+：/, '');
        await window.NihongoApp.Speech.speak(clean);
      }
    });

    // Read individual sentence
    container.querySelectorAll('[data-speak-sentence]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const s = passage.sentences[Number(btn.getAttribute('data-speak-sentence'))];
        if (s) window.NihongoApp.Speech.speak(s.jp.replace(/^[^：]+：/, ''));
      });
    });

    // Click word token
    container.querySelectorAll('.word-token').forEach((btn) => {
      btn.addEventListener('click', () => {
        const sIdx = Number(btn.getAttribute('data-s'));
        const tIdx = Number(btn.getAttribute('data-t'));
        const token = passage.sentences[sIdx]?.tokens[tIdx];
        if (token) {
          inspectedToken = { sIdx, tIdx, token };
          window.NihongoApp.Speech.speak(token.furi || token.text);
          render(container);
        }
      });
    });

    container.querySelector('#insp-speak-btn')?.addEventListener('click', () => {
      if (inspectedToken) {
        window.NihongoApp.Speech.speak(inspectedToken.token.furi || inspectedToken.token.text);
      }
    });

    // Quiz option click
    container.querySelectorAll('.q-opt').forEach((btn) => {
      btn.addEventListener('click', () => {
        const qIdx = Number(btn.getAttribute('data-q'));
        const oIdx = Number(btn.getAttribute('data-o'));
        quizAnswers[qIdx] = oIdx;
        render(container);
      });
    });

    container.querySelector('#submit-reading-quiz')?.addEventListener('click', () => {
      const total = passage.questions.length;
      if (Object.keys(quizAnswers).length < total) {
        window.NihongoApp.showToast('請答晒全部問題先提交！', 'warn');
        return;
      }
      let correct = 0;
      passage.questions.forEach((q, idx) => {
        if (quizAnswers[idx] === q.answer) correct++;
      });
      const scorePct = Math.round((correct / total) * 100);
      quizSubmitted = true;
      Store.recordPassageScore(passage.id, scorePct);
      render(container);
    });

    container.querySelector('#retry-reading-quiz')?.addEventListener('click', () => {
      quizAnswers = {};
      quizSubmitted = false;
      render(container);
    });
  }

  window.NihongoApp.ReadingModule = { render };
})();
