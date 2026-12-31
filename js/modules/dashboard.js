// Dashboard Module: 4-Skill Progress Rings, Daily Goal, GitHub-Style Activity Heatmap & SRS Review
window.NihongoApp = window.NihongoApp || {};

(function () {
  let srsSession = null;

  function renderHeatmap(activity) {
    // 16 weeks (112 days) GitHub-style contribution grid
    const totalDays = 112;
    const today = new Date();
    const cells = [];

    for (let i = totalDays - 1; i >= 0; i--) {
      const d = new Date(today);
      d.setDate(today.getDate() - i);
      const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
      const rec = activity[key];
      const xp = rec ? rec.xp : 0;
      let level = 0;
      if (xp >= 80) level = 4;
      else if (xp >= 50) level = 3;
      else if (xp >= 25) level = 2;
      else if (xp > 0) level = 1;
      cells.push(`<div class="heat-cell lvl-${level}" title="${key}：${xp} XP" data-date="${key}"></div>`);
    }

    return `
      <div class="heatmap-wrap">
        <div class="heatmap-grid">${cells.join('')}</div>
        <div class="heatmap-legend">
          <span>過去 16 星期學習紀錄</span>
          <div class="legend-scale">
            <span>少</span>
            <i class="heat-cell lvl-0"></i>
            <i class="heat-cell lvl-1"></i>
            <i class="heat-cell lvl-2"></i>
            <i class="heat-cell lvl-3"></i>
            <i class="heat-cell lvl-4"></i>
            <span>多</span>
          </div>
        </div>
      </div>
    `;
  }

  function renderRing(pct, colorVar, label, sublabel, route) {
    const r = 38;
    const c = 2 * Math.PI * r;
    const offset = c - (pct / 100) * c;
    return `
      <button class="skill-card" data-nav="${route}">
        <div class="ring-wrap">
          <svg viewBox="0 0 96 96" class="progress-ring">
            <circle cx="48" cy="48" r="${r}" class="ring-bg"></circle>
            <circle cx="48" cy="48" r="${r}" class="ring-fg" style="stroke:${colorVar};stroke-dasharray:${c};stroke-dashoffset:${offset};"></circle>
          </svg>
          <span class="ring-pct">${pct}%</span>
        </div>
        <div class="skill-card-info">
          <h3>${label}</h3>
          <p>${sublabel}</p>
          <span class="skill-cta">繼續練習 →</span>
        </div>
      </button>
    `;
  }

  function renderSrsBox(dueCards) {
    if (!srsSession) {
      return `
        <div class="card srs-banner">
          <div>
            <div class="badge-row">
              <span class="pill pill-accent">SRS 間隔重複系統</span>
              <span class="pill">${dueCards.length} 張待溫習</span>
            </div>
            <h3>今日智慧溫習隊列</h3>
            <p class="muted">系統會根據你嘅記憶曲線自動安排需要溫習嘅詞彙同廣東話音讀橋樑，每日溫 5 分鐘最有效！</p>
          </div>
          <button class="btn btn-primary" id="start-srs-btn" ${dueCards.length === 0 ? 'disabled' : ''}>
            ${dueCards.length > 0 ? `開始溫習 (${Math.min(10, dueCards.length)} 張)` : '今日已全部溫完 🎉'}
          </button>
        </div>
      `;
    }

    const card = srsSession.cards[srsSession.index];
    if (!card) {
      return `
        <div class="card srs-runner done-box">
          <h3>🎉 本輪 SRS 溫習完成！</h3>
          <p class="muted">你啱啱溫習咗 ${srsSession.reviewed} 張詞彙卡，下次複習時間已經自動排期。</p>
          <button class="btn btn-primary" id="close-srs-btn">返回總覽</button>
        </div>
      `;
    }

    return `
      <div class="card srs-runner">
        <div class="srs-header">
          <span class="pill">${card.unit}</span>
          <span class="muted">第 ${srsSession.index + 1} / ${srsSession.cards.length} 張</span>
          <button class="btn btn-ghost btn-sm" id="close-srs-btn">結束</button>
        </div>
        <div class="srs-flashcard ${srsSession.flipped ? 'flipped' : ''}">
          <div class="srs-front">
            <div class="jp-huge">${card.front}</div>
            ${card.kana !== card.front ? `<div class="jp-sub">${card.kana}</div>` : ''}
            <button class="btn btn-secondary btn-sm" id="srs-speak-btn">🔊 聽發音</button>
          </div>
          ${srsSession.flipped ? `
            <div class="srs-back">
              <div class="srs-meaning">${card.back}</div>
              <div class="romaji-tag">${card.romaji}</div>
              <div class="hk-tip-box">🇭🇰 ${card.note}</div>
            </div>
          ` : `
            <div class="srs-reveal-wrap">
              <button class="btn btn-primary" id="srs-flip-btn">顯示意思與港人貼士</button>
            </div>
          `}
        </div>
        ${srsSession.flipped ? `
          <div class="srs-rate-row">
            <button class="btn rate-btn rate-1" data-q="1">唔記得<small>15分鐘後</small></button>
            <button class="btn rate-btn rate-3" data-q="3">有啲難<small>1日後</small></button>
            <button class="btn rate-btn rate-4" data-q="4">記得<small>3日後</small></button>
            <button class="btn rate-btn rate-5" data-q="5">超熟<small>加深記憶</small></button>
          </div>
        ` : ''}
      </div>
    `;
  }

  function render(container) {
    const Store = window.NihongoApp.Store;
    const state = Store.getState();
    const lvl = Store.getLevelInfo();
    const pcts = Store.getSkillPercentages();
    const todayXp = Store.getTodayXP();
    const goalPct = Math.min(100, Math.round((todayXp / state.dailyGoalXp) * 100));
    const dueCards = Store.getDueSrsCards();
    const masteredKanaCount = Object.keys(state.masteredKana || {}).length;
    const practicedCharsCount = Object.keys(state.skills.writing.practicedChars || {}).length;

    container.innerHTML = `
      <section class="hero-card">
        <div class="hero-left">
          <div class="hero-kicker">香港繁體中文背景專用・JLPT N5 全方位入門</div>
          <h2>歡迎返到日語入門道場 <span class="jp-accent">日本語道場</span></h2>
          <p class="hero-desc">結合傳統漢字字源、廣東話音讀橋樑與聽說讀寫互動訓練，一步一步掌握日本日常會話。</p>
          <div class="hero-level-bar">
            <div class="level-meta">
              <strong>Lv.${lvl.level} ${lvl.title}</strong>
              <span>${lvl.xp} / ${lvl.nextXp} XP</span>
            </div>
            <div class="bar-track"><div class="bar-fill" style="width:${lvl.progressPct}%"></div></div>
          </div>
        </div>
        <div class="hero-stats">
          <div class="stat-tile">
            <span class="stat-icon">🔥</span>
            <div class="stat-val">${state.streak} 天</div>
            <div class="stat-lbl">連續學習</div>
          </div>
          <div class="stat-tile">
            <span class="stat-icon">🎯</span>
            <div class="stat-val">${todayXp}/${state.dailyGoalXp}</div>
            <div class="stat-lbl">今日 XP (${goalPct}%)</div>
          </div>
          <div class="stat-tile">
            <span class="stat-icon">あ</span>
            <div class="stat-val">${masteredKanaCount}/92</div>
            <div class="stat-lbl">已掌握假名</div>
          </div>
          <div class="stat-tile">
            <span class="stat-icon">🏆</span>
            <div class="stat-val">${pcts.overall}%</div>
            <div class="stat-lbl">N5 綜合進度</div>
          </div>
        </div>
      </section>

      <section class="section-block">
        <div class="section-head">
          <h3>聽・說・讀・寫 四大核心進度</h3>
          <span class="muted">點擊任何卡片即時進入練習</span>
        </div>
        <div class="skills-grid">
          ${renderRing(pcts.reading, 'var(--accent-vermilion)', '📖 閱讀 Reading', `${Object.keys(state.skills.reading.completedPassages || {}).length}/4 短文・漢字陷阱`, 'reading')}
          ${renderRing(pcts.writing, 'var(--accent-indigo)', '✍️ 書寫 Writing', `已練 ${practicedCharsCount} 字・手寫臨摹與打字`, 'writing')}
          ${renderRing(pcts.listening, 'var(--accent-matcha)', '🎧 聆聽 Listening', `假名辨音・長短音・情景對話`, 'listening')}
          ${renderRing(pcts.oral, 'var(--accent-ochre)', '🗣️ 口說 Oral', `跟讀評分・日本情景角色扮演`, 'oral')}
        </div>
      </section>

      <section class="section-block" id="dashboard-srs-section">
        ${renderSrsBox(dueCards)}
      </section>

      <section class="section-block two-col">
        <div class="card">
          <div class="card-head">
            <h3>📅 學習熱力圖 (GitHub 風格)</h3>
            <span class="pill pill-matcha">總計 ${state.xp} XP</span>
          </div>
          ${renderHeatmap(state.activity || {})}
        </div>
        <div class="card">
          <div class="card-head">
            <h3>⚡ 每日目標與港人貼士</h3>
          </div>
          <div class="goal-control">
            <label for="daily-goal-select">每日目標 XP：</label>
            <select id="daily-goal-select" class="input-select">
              <option value="30" ${state.dailyGoalXp === 30 ? 'selected' : ''}>輕鬆 30 XP (約 5 分鐘)</option>
              <option value="60" ${state.dailyGoalXp === 60 ? 'selected' : ''}>標準 60 XP (約 10 分鐘)</option>
              <option value="120" ${state.dailyGoalXp === 120 ? 'selected' : ''}>衝刺 120 XP (約 20 分鐘)</option>
            </select>
          </div>
          <div class="hk-advantage-list">
            <div class="adv-item"><strong>1. 繁體字源優勢：</strong>平假名同片假名都係由繁體草書／偏旁演變，先去「五十音」睇字源記快 3 倍！</div>
            <div class="adv-item"><strong>2. 廣東話音讀橋樑：</strong>時間 (jikan)、電話 (denwa)、準備 (junbi) 同粵語超似，好容易聽得明！</div>
            <div class="adv-item"><strong>3. GitHub 跨裝置同步：</strong>點擊右上角「GitHub 同步」可用私人 Gist 隨時備份進度。</div>
          </div>
        </div>
      </section>
    `;

    // Bind navigation cards
    container.querySelectorAll('[data-nav]').forEach((el) => {
      el.addEventListener('click', () => {
        window.NihongoApp.navigate(el.getAttribute('data-nav'));
      });
    });

    // Bind daily goal selector
    const goalSel = container.querySelector('#daily-goal-select');
    if (goalSel) {
      goalSel.addEventListener('change', () => {
        Store.updateDailyGoal(Number(goalSel.value));
        window.NihongoApp.showToast(`每日目標已更新為 ${goalSel.value} XP`, 'info');
      });
    }

    // Bind SRS buttons
    const startSrsBtn = container.querySelector('#start-srs-btn');
    if (startSrsBtn) {
      startSrsBtn.addEventListener('click', () => {
        const cards = Store.getDueSrsCards().slice(0, 10);
        if (cards.length > 0) {
          srsSession = { cards, index: 0, flipped: false, reviewed: 0 };
          render(container);
        }
      });
    }

    const closeSrsBtn = container.querySelector('#close-srs-btn');
    if (closeSrsBtn) {
      closeSrsBtn.addEventListener('click', () => {
        srsSession = null;
        render(container);
      });
    }

    const speakBtn = container.querySelector('#srs-speak-btn');
    if (speakBtn && srsSession) {
      speakBtn.addEventListener('click', () => {
        const c = srsSession.cards[srsSession.index];
        if (c) window.NihongoApp.Speech.speak(c.kana || c.front);
      });
    }

    const flipBtn = container.querySelector('#srs-flip-btn');
    if (flipBtn && srsSession) {
      flipBtn.addEventListener('click', () => {
        srsSession.flipped = true;
        render(container);
      });
    }

    container.querySelectorAll('.rate-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (!srsSession) return;
        const q = Number(btn.getAttribute('data-q'));
        const c = srsSession.cards[srsSession.index];
        if (c) {
          Store.reviewSrsCard(c.id, q);
          Store.addXP('reading', q >= 4 ? 8 : 4, `SRS 溫習「${c.front}」`);
          srsSession.reviewed += 1;
          srsSession.index += 1;
          srsSession.flipped = false;
          render(container);
        }
      });
    });
  }

  window.NihongoApp.DashboardModule = { render };
})();
