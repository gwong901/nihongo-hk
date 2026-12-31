// Listening Lab Module: Kana Ear Training, Minimal Pairs (長音/促音/つす),
// Sentence Tile Dictation & Multi-line Scenario Dialogues
window.NihongoApp = window.NihongoApp || {};

(function () {
  let activeMode = 'kana'; // kana | pairs | dictation | dialogue

  // Kana quiz state
  let kanaQ = null;
  let kanaAnswered = null;

  // Minimal pairs state
  let pairIdx = 0;
  let pairOptions = [];
  let pairAnswered = null;

  // Dictation state
  let dictIdx = 0;
  let dictBank = [];
  let dictSelected = [];
  let dictResult = null;

  // Dialogue state
  let dlgIdx = 0;
  let dlgActiveLine = -1;
  let dlgShowScript = false;
  let dlgPicked = null;
  let dlgSubmitted = false;

  function shuffle(arr) {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function nextKanaQuestion() {
    const pool = window.NihongoApp.KANA_DATA.hiragana.filter((k) => !k.empty);
    const shuffled = shuffle(pool);
    const target = shuffled[0];
    const choices = shuffle([target, shuffled[1], shuffled[2], shuffled[3]]);
    kanaQ = { target, choices };
    kanaAnswered = null;
  }

  function setupPairQuestion(idx) {
    const list = window.NihongoApp.LESSONS_DATA.listening.minimalPairs;
    pairIdx = idx % list.length;
    const item = list[pairIdx];
    pairOptions = shuffle([item.target, ...item.distractors]);
    pairAnswered = null;
  }

  function setupDictation(idx) {
    const list = window.NihongoApp.LESSONS_DATA.listening.dictation;
    dictIdx = idx % list.length;
    const item = list[dictIdx];
    dictBank = shuffle([...item.tiles, ...item.extraTiles]).map((text, i) => ({ id: i, text, used: false }));
    dictSelected = [];
    dictResult = null;
  }

  function renderKanaMode() {
    if (!kanaQ) nextKanaQuestion();
    const lStats = window.NihongoApp.Store.getState().skills.listening;
    return `
      <div class="card listen-card">
        <div class="card-head">
          <div>
            <h3>🎵 聽音辨假名 (Gojūon Ear Training)</h3>
            <p class="muted small">撳播放掣聽發音，然後揀出正確嘅平假名！</p>
          </div>
          <span class="pill pill-matcha">累計答啱 ${lStats.kanaCorrect} / ${lStats.kanaTotal}</span>
        </div>

        <div class="audio-hero">
          <button class="btn btn-primary btn-lg" id="play-kana-normal">🔊 播放發音</button>
          <button class="btn btn-secondary" id="play-kana-slow">🐢 慢速播放 (0.65x)</button>
        </div>

        <div class="listen-choices-grid">
          ${kanaQ.choices.map((c) => {
            let cls = 'listen-choice';
            if (kanaAnswered) {
              if (c.char === kanaQ.target.char) cls += ' correct';
              else if (c.char === kanaAnswered) cls += ' wrong';
            }
            return `
              <button class="${cls}" data-kchoice="${c.char}" ${kanaAnswered ? 'disabled' : ''}>
                <span class="lc-char">${c.char}</span>
                ${kanaAnswered ? `<span class="lc-romaji">${c.romaji}（字源：${c.origin}）</span>` : ''}
              </button>
            `;
          }).join('')}
        </div>

        ${kanaAnswered ? `
          <div class="feedback-banner ${kanaAnswered === kanaQ.target.char ? 'ok' : 'err'}">
            ${kanaAnswered === kanaQ.target.char
              ? `✅ 答啱咗！係「${kanaQ.target.char}」(${kanaQ.target.romaji}) — ${kanaQ.target.hkTip}`
              : `❌ 正確答案係「${kanaQ.target.char}」(${kanaQ.target.romaji}) — ${kanaQ.target.hkTip}`
            }
          </div>
          <div style="text-align:right;margin-top:12px;">
            <button class="btn btn-primary" id="next-kana-q">下一題 →</button>
          </div>
        ` : ''}
      </div>
    `;
  }

  function renderPairsMode() {
    const list = window.NihongoApp.LESSONS_DATA.listening.minimalPairs;
    if (pairOptions.length === 0) setupPairQuestion(0);
    const item = list[pairIdx];

    return `
      <div class="card listen-card">
        <div class="card-head">
          <div>
            <h3>👂 港人必練：長短音・促音易混詞</h3>
            <p class="muted small">日文長音、促音差一拍意思就完全唔同（例如：大廈 ビル vs 啤酒 ビール）！</p>
          </div>
          <span class="pill">第 ${pairIdx + 1} / ${list.length} 題</span>
        </div>

        <div class="audio-hero">
          <button class="btn btn-primary btn-lg" id="play-pair-normal">🔊 播放詞彙</button>
          <button class="btn btn-secondary" id="play-pair-slow">🐢 慢速細聽 (0.65x)</button>
        </div>

        <div class="listen-choices-grid">
          ${pairOptions.map((opt) => {
            let cls = 'listen-choice text-choice';
            if (pairAnswered) {
              if (opt === item.target) cls += ' correct';
              else if (opt === pairAnswered) cls += ' wrong';
            }
            return `<button class="${cls}" data-pchoice="${opt}" ${pairAnswered ? 'disabled' : ''}>${opt}</button>`;
          }).join('')}
        </div>

        ${pairAnswered ? `
          <div class="feedback-banner ${pairAnswered === item.target ? 'ok' : 'err'}">
            <strong>${pairAnswered === item.target ? '✅ 耳仔好靈！' : '❌ 差少少！'}</strong>
            答案係「${item.target}」(${item.romaji}) = ${item.meaning}<br>
            💡 ${item.tip}
          </div>
          <div style="text-align:right;margin-top:12px;">
            <button class="btn btn-primary" id="next-pair-q">下一題 →</button>
          </div>
        ` : ''}
      </div>
    `;
  }

  function renderDictationMode() {
    const list = window.NihongoApp.LESSONS_DATA.listening.dictation;
    if (dictBank.length === 0) setupDictation(0);
    const item = list[dictIdx];
    const doneMap = window.NihongoApp.Store.getState().skills.listening.dictationCompleted || {};

    return `
      <div class="card listen-card">
        <div class="card-head">
          <div>
            <h3>🧩 聽句子・砌字磚 (Sentence Dictation)</h3>
            <p class="muted small">聽完日文句子，順序點擊下方字磚砌出完整句子！</p>
          </div>
          <span class="pill">第 ${dictIdx + 1} / ${list.length} 句 ${doneMap[item.id] ? '✓' : ''}</span>
        </div>

        <div class="audio-hero">
          <button class="btn btn-primary btn-lg" id="play-dict-normal">🔊 聽句子</button>
          <button class="btn btn-secondary" id="play-dict-slow">🐢 慢速播放</button>
          <span class="pill">中文提示：${item.hk}</span>
        </div>

        <div class="dictation-dropzone" id="dict-dropzone">
          ${dictSelected.length === 0
            ? '<span class="muted">點擊下面嘅日文字磚，按聽見嘅順序砌成句子...</span>'
            : dictSelected.map((t, pos) => `<button class="word-tile placed" data-remove-tile="${pos}">${t.text}</button>`).join('')
          }
        </div>

        <div class="dictation-bank">
          ${dictBank.map((t) => `
            <button class="word-tile ${t.used ? 'used' : ''}" data-add-tile="${t.id}" ${t.used ? 'disabled' : ''}>${t.text}</button>
          `).join('')}
        </div>

        <div class="dictation-actions">
          <button class="btn btn-outline btn-sm" id="reset-dict-btn">清除重砌</button>
          <button class="btn btn-primary" id="check-dict-btn">核對句子</button>
          <button class="btn btn-secondary btn-sm" id="next-dict-btn">下一句 →</button>
        </div>

        ${dictResult ? `
          <div class="feedback-banner ${dictResult.ok ? 'ok' : 'err'}" style="margin-top:14px;">
            ${dictResult.msg}
          </div>
        ` : ''}
      </div>
    `;
  }

  function renderDialogueMode() {
    const list = window.NihongoApp.LESSONS_DATA.listening.dialogues;
    const dlg = list[dlgIdx % list.length];
    const doneMap = window.NihongoApp.Store.getState().skills.listening.dialoguesCompleted || {};

    return `
      <div class="unit-tabs">
        ${list.map((d, i) => `
          <button class="unit-tab ${i === dlgIdx ? 'active' : ''}" data-dlg-idx="${i}">
            <span>${d.title} ${doneMap[d.id] ? '✓' : ''}</span>
            <small>${d.subtitle}</small>
          </button>
        `).join('')}
      </div>

      <div class="card listen-card">
        <div class="card-head">
          <div>
            <h3>${dlg.title}</h3>
            <p class="muted small">建議先唔睇字幕聽一次完整對話，再答下面問題，最後打開文字稿核對！</p>
          </div>
          <div class="btn-row">
            <button class="btn btn-primary" id="play-dlg-all">▶️ 播放完整對話</button>
            <button class="btn btn-outline btn-sm" id="toggle-dlg-script">${dlgShowScript ? '🙈 隱藏字幕' : '👀 顯示日文與翻譯字幕'}</button>
          </div>
        </div>

        <div class="dialogue-lines ${dlgShowScript ? '' : 'script-hidden'}">
          ${dlg.lines.map((line, i) => `
            <div class="dlg-line ${dlgActiveLine === i ? 'speaking' : ''}">
              <span class="dlg-speaker">${line.speaker}</span>
              <div class="dlg-body">
                ${dlgShowScript ? `
                  <div class="dlg-jp">${line.jp}</div>
                  <div class="muted small">${line.romaji}</div>
                  <div class="dlg-hk">🇭🇰 ${line.hk}</div>
                ` : `
                  <div class="muted italic">（字幕已隱藏 — 專注用耳仔聽！點擊右邊 🔊 可重聽此句）</div>
                `}
              </div>
              <button class="icon-speak-btn" data-dlg-line="${i}">🔊</button>
            </div>
          `).join('')}
        </div>

        <div class="quiz-box">
          <h4>🎧 聽力理解問題</h4>
          <div class="q-text">${dlg.question}</div>
          <div class="q-options">
            ${dlg.options.map((opt, oIdx) => {
              let cls = 'q-opt';
              if (dlgPicked === oIdx) cls += ' picked';
              if (dlgSubmitted) {
                if (oIdx === dlg.answer) cls += ' correct';
                else if (dlgPicked === oIdx && oIdx !== dlg.answer) cls += ' wrong';
              }
              return `<button class="${cls}" data-dlg-opt="${oIdx}" ${dlgSubmitted ? 'disabled' : ''}>${opt}</button>`;
            }).join('')}
          </div>
          ${dlgSubmitted ? `<div class="q-explain">💡 ${dlg.explain}</div>` : ''}
          <div class="quiz-actions">
            ${!dlgSubmitted
              ? `<button class="btn btn-primary" id="submit-dlg-q">核對答案</button>`
              : `<button class="btn btn-secondary" id="reset-dlg-q">重做一次</button>`
            }
          </div>
        </div>
      </div>
    `;
  }

  function render(container) {
    let body = '';
    if (activeMode === 'kana') body = renderKanaMode();
    else if (activeMode === 'pairs') body = renderPairsMode();
    else if (activeMode === 'dictation') body = renderDictationMode();
    else if (activeMode === 'dialogue') body = renderDialogueMode();

    container.innerHTML = `
      <div class="page-head">
        <div>
          <h2>互動聆聽實驗室 <span class="jp-accent">聴解</span></h2>
          <p class="muted">採用日語原生語音合成，支援慢速模式，由假名辨音、長短音陷阱一直練到日本實景對話。</p>
        </div>
      </div>
      <div class="subtabs">
        <button class="subtab ${activeMode === 'kana' ? 'active' : ''}" data-lmode="kana">🎵 聽音辨假名</button>
        <button class="subtab ${activeMode === 'pairs' ? 'active' : ''}" data-lmode="pairs">👂 長短音・促音</button>
        <button class="subtab ${activeMode === 'dictation' ? 'active' : ''}" data-lmode="dictation">🧩 聽寫砌句</button>
        <button class="subtab ${activeMode === 'dialogue' ? 'active' : ''}" data-lmode="dialogue">💬 情景對話</button>
      </div>
      ${body}
    `;

    container.querySelectorAll('[data-lmode]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeMode = btn.getAttribute('data-lmode');
        window.NihongoApp.Speech.stopSpeaking();
        render(container);
      });
    });

    if (activeMode === 'kana') {
      container.querySelector('#play-kana-normal')?.addEventListener('click', () => window.NihongoApp.Speech.speak(kanaQ.target.char, { rate: 0.9 }));
      container.querySelector('#play-kana-slow')?.addEventListener('click', () => window.NihongoApp.Speech.speak(kanaQ.target.char, { rate: 0.6 }));
      container.querySelectorAll('[data-kchoice]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const picked = btn.getAttribute('data-kchoice');
          kanaAnswered = picked;
          window.NihongoApp.Store.recordListeningResult('kana', picked === kanaQ.target.char);
          render(container);
        });
      });
      container.querySelector('#next-kana-q')?.addEventListener('click', () => {
        nextKanaQuestion();
        render(container);
        window.NihongoApp.Speech.speak(kanaQ.target.char, { rate: 0.9 });
      });
    } else if (activeMode === 'pairs') {
      const item = window.NihongoApp.LESSONS_DATA.listening.minimalPairs[pairIdx];
      container.querySelector('#play-pair-normal')?.addEventListener('click', () => window.NihongoApp.Speech.speak(item.target, { rate: 0.9 }));
      container.querySelector('#play-pair-slow')?.addEventListener('click', () => window.NihongoApp.Speech.speak(item.target, { rate: 0.65 }));
      container.querySelectorAll('[data-pchoice]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const picked = btn.getAttribute('data-pchoice');
          pairAnswered = picked;
          window.NihongoApp.Store.recordListeningResult('pairs', picked === item.target);
          render(container);
        });
      });
      container.querySelector('#next-pair-q')?.addEventListener('click', () => {
        setupPairQuestion(pairIdx + 1);
        render(container);
        const nextItem = window.NihongoApp.LESSONS_DATA.listening.minimalPairs[pairIdx];
        window.NihongoApp.Speech.speak(nextItem.target, { rate: 0.9 });
      });
    } else if (activeMode === 'dictation') {
      const item = window.NihongoApp.LESSONS_DATA.listening.dictation[dictIdx];
      container.querySelector('#play-dict-normal')?.addEventListener('click', () => window.NihongoApp.Speech.speak(item.audio, { rate: 0.9 }));
      container.querySelector('#play-dict-slow')?.addEventListener('click', () => window.NihongoApp.Speech.speak(item.audio, { rate: 0.65 }));

      container.querySelectorAll('[data-add-tile]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const id = Number(btn.getAttribute('data-add-tile'));
          const tile = dictBank.find((t) => t.id === id);
          if (tile && !tile.used) {
            tile.used = true;
            dictSelected.push(tile);
            render(container);
          }
        });
      });

      container.querySelectorAll('[data-remove-tile]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const pos = Number(btn.getAttribute('data-remove-tile'));
          const [removed] = dictSelected.splice(pos, 1);
          if (removed) {
            const tile = dictBank.find((t) => t.id === removed.id);
            if (tile) tile.used = false;
          }
          render(container);
        });
      });

      container.querySelector('#reset-dict-btn')?.addEventListener('click', () => {
        setupDictation(dictIdx);
        render(container);
      });

      container.querySelector('#check-dict-btn')?.addEventListener('click', () => {
        const answer = dictSelected.map((t) => t.text).join('');
        const expected = item.tiles.join('');
        if (answer === expected) {
          dictResult = { ok: true, msg: `✅ 完全正確！「${item.display}」(${item.romaji}) = ${item.hk}` };
          window.NihongoApp.Store.recordListeningResult('dictation', true, item.id);
        } else {
          dictResult = { ok: false, msg: `❌ 語序未完全啱喎～再聽多一次提示：日文動詞通常擺句尾！` };
        }
        render(container);
      });

      container.querySelector('#next-dict-btn')?.addEventListener('click', () => {
        setupDictation(dictIdx + 1);
        render(container);
      });
    } else if (activeMode === 'dialogue') {
      const list = window.NihongoApp.LESSONS_DATA.listening.dialogues;
      const dlg = list[dlgIdx % list.length];

      container.querySelectorAll('[data-dlg-idx]').forEach((btn) => {
        btn.addEventListener('click', () => {
          dlgIdx = Number(btn.getAttribute('data-dlg-idx'));
          dlgActiveLine = -1;
          dlgPicked = null;
          dlgSubmitted = false;
          window.NihongoApp.Speech.stopSpeaking();
          render(container);
        });
      });

      container.querySelector('#toggle-dlg-script')?.addEventListener('click', () => {
        dlgShowScript = !dlgShowScript;
        render(container);
      });

      container.querySelectorAll('[data-dlg-line]').forEach((btn) => {
        btn.addEventListener('click', async () => {
          const i = Number(btn.getAttribute('data-dlg-line'));
          dlgActiveLine = i;
          render(container);
          await window.NihongoApp.Speech.speak(dlg.lines[i].jp, { rate: 0.9 });
          dlgActiveLine = -1;
          render(container);
        });
      });

      container.querySelector('#play-dlg-all')?.addEventListener('click', async () => {
        for (let i = 0; i < dlg.lines.length; i++) {
          dlgActiveLine = i;
          render(container);
          await window.NihongoApp.Speech.speak(dlg.lines[i].jp, { rate: 0.9, pitch: i % 2 === 0 ? 1.05 : 0.95 });
        }
        dlgActiveLine = -1;
        render(container);
      });

      container.querySelectorAll('[data-dlg-opt]').forEach((btn) => {
        btn.addEventListener('click', () => {
          dlgPicked = Number(btn.getAttribute('data-dlg-opt'));
          render(container);
        });
      });

      container.querySelector('#submit-dlg-q')?.addEventListener('click', () => {
        if (dlgPicked === null) {
          window.NihongoApp.showToast('請先揀一個答案！', 'warn');
          return;
        }
        dlgSubmitted = true;
        if (dlgPicked === dlg.answer) {
          window.NihongoApp.Store.recordListeningResult('dialogue', true, dlg.id);
        }
        render(container);
      });

      container.querySelector('#reset-dlg-q')?.addEventListener('click', () => {
        dlgPicked = null;
        dlgSubmitted = false;
        render(container);
      });
    }
  }

  window.NihongoApp.ListeningModule = { render };
})();
