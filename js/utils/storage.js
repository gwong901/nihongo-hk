// Persistent Progress Tracking, SM-2 SRS Engine, Activity Heatmap & GitHub Gist Sync
window.NihongoApp = window.NihongoApp || {};

(function () {
  const STORAGE_KEY = 'nihongo_hk_progress_v1';
  const GIST_CONFIG_KEY = 'nihongo_hk_gist_config_v1';

  function todayKey() {
    const d = new Date();
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
  }

  function defaultState() {
    return {
      version: 1,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      xp: 0,
      dailyGoalXp: 60,
      streak: 0,
      lastStudyDate: null,
      settings: {
        theme: 'light',
        speechRate: 0.9,
        showFurigana: true,
        showRomaji: true,
        showHkTranslation: true
      },
      // Daily activity counts (date -> { xp, actions }) for GitHub-style heatmap
      activity: {},
      // Skill-specific mastery tracking
      skills: {
        reading: {
          xp: 0,
          completedPassages: {}, // passageId -> bestScore (0-100)
          falseFriendsReviewed: {} // jp -> true
        },
        writing: {
          xp: 0,
          practicedChars: {}, // char -> { count, bestScore }
          typingCompleted: {} // romaji -> count
        },
        listening: {
          xp: 0,
          kanaCorrect: 0,
          kanaTotal: 0,
          pairsCorrect: 0,
          pairsTotal: 0,
          dictationCompleted: {}, // id -> true
          dialoguesCompleted: {} // id -> true
        },
        oral: {
          xp: 0,
          shadowingCompleted: {}, // id -> bestScore
          roleplaysCompleted: {} // id -> true
        }
      },
      // Mastered Kana map
      masteredKana: {}, // char -> true
      // SM-2 Spaced Repetition cards (cardId -> { interval, ease, reps, nextReview })
      srs: {}
    };
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultState();
      const parsed = JSON.parse(raw);
      const base = defaultState();
      return {
        ...base,
        ...parsed,
        settings: { ...base.settings, ...(parsed.settings || {}) },
        skills: {
          reading: { ...base.skills.reading, ...(parsed.skills?.reading || {}) },
          writing: { ...base.skills.writing, ...(parsed.skills?.writing || {}) },
          listening: { ...base.skills.listening, ...(parsed.skills?.listening || {}) },
          oral: { ...base.skills.oral, ...(parsed.skills?.oral || {}) }
        }
      };
    } catch (e) {
      console.warn('Failed to parse saved progress, using defaults.', e);
      return defaultState();
    }
  }

  let state = loadState();
  const listeners = new Set();

  function notify() {
    listeners.forEach((fn) => {
      try { fn(state); } catch (e) { console.error(e); }
    });
  }

  function saveState() {
    state.updatedAt = new Date().toISOString();
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      console.warn('localStorage save failed:', e);
    }
    notify();
  }

  function calculateStreak() {
    const activity = state.activity || {};
    const today = todayKey();
    const d = new Date();
    let streak = 0;

    // If studied today, start from today; otherwise check yesterday
    if (activity[today] && activity[today].xp > 0) {
      while (true) {
        const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
        if (activity[key] && activity[key].xp > 0) {
          streak++;
          d.setDate(d.getDate() - 1);
        } else {
          break;
        }
      }
    } else {
      d.setDate(d.getDate() - 1);
      while (true) {
        const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
        if (activity[key] && activity[key].xp > 0) {
          streak++;
          d.setDate(d.getDate() - 1);
        } else {
          break;
        }
      }
    }
    state.streak = streak;
    return streak;
  }

  function addXP(skill, amount, reason) {
    const t = todayKey();
    state.xp = (state.xp || 0) + amount;
    if (skill && state.skills[skill]) {
      state.skills[skill].xp = (state.skills[skill].xp || 0) + amount;
    }
    if (!state.activity[t]) {
      state.activity[t] = { xp: 0, actions: 0 };
    }
    state.activity[t].xp += amount;
    state.activity[t].actions += 1;
    state.lastStudyDate = t;
    calculateStreak();
    saveState();

    if (window.NihongoApp.showToast && reason) {
      window.NihongoApp.showToast(`+${amount} XP ・ ${reason}`, 'success');
    }
  }

  function getTodayXP() {
    const t = todayKey();
    return state.activity[t]?.xp || 0;
  }

  function getLevelInfo() {
    const xp = state.xp || 0;
    const levels = [
      { level: 1, title: '入門新手 (見習生)', minXp: 0 },
      { level: 2, title: '五十音行者', minXp: 100 },
      { level: 3, title: '遊日初探者', minXp: 250 },
      { level: 4, title: '東京自由行達人', minXp: 500 },
      { level: 5, title: 'JLPT N5 預備軍', minXp: 850 },
      { level: 6, title: '和風語言師', minXp: 1300 },
      { level: 7, title: '日語精通者', minXp: 2000 }
    ];
    let current = levels[0];
    let next = levels[1];
    for (let i = 0; i < levels.length; i++) {
      if (xp >= levels[i].minXp) {
        current = levels[i];
        next = levels[i + 1] || null;
      }
    }
    const progressPct = next
      ? Math.min(100, Math.round(((xp - current.minXp) / (next.minXp - current.minXp)) * 100))
      : 100;
    return { ...current, xp, nextXp: next ? next.minXp : xp, progressPct };
  }

  function getSkillPercentages() {
    const data = window.NihongoApp.LESSONS_DATA;
    const kanaData = window.NihongoApp.KANA_DATA;

    // Reading: passages (60%) + false friends (20%) + mastered kana (20%)
    const totalPassages = data ? data.readingPassages.length : 4;
    const donePassages = Object.keys(state.skills.reading.completedPassages || {}).length;
    const totalFF = data ? data.kanjiFalseFriends.length : 10;
    const doneFF = Object.keys(state.skills.reading.falseFriendsReviewed || {}).length;
    const totalKana = kanaData ? 92 : 92;
    const doneKana = Object.keys(state.masteredKana || {}).length;
    const readingPct = Math.min(
      100,
      Math.round((donePassages / totalPassages) * 60 + (doneFF / totalFF) * 20 + (doneKana / totalKana) * 20)
    );

    // Writing: practiced characters (target 30 chars for 70%) + typing drills (30%)
    const practicedCount = Object.keys(state.skills.writing.practicedChars || {}).length;
    const typingTotal = data ? data.typingDrills.length : 12;
    const typingDone = Object.keys(state.skills.writing.typingCompleted || {}).length;
    const writingPct = Math.min(
      100,
      Math.round(Math.min(1, practicedCount / 25) * 70 + (typingDone / typingTotal) * 30)
    );

    // Listening: kana/pairs accuracy & count (40%) + dictation (35%) + dialogues (25%)
    const l = state.skills.listening;
    const earProgress = Math.min(1, ((l.kanaCorrect || 0) + (l.pairsCorrect || 0)) / 15);
    const dictTotal = data ? data.listening.dictation.length : 6;
    const dictDone = Object.keys(l.dictationCompleted || {}).length;
    const dlgTotal = data ? data.listening.dialogues.length : 2;
    const dlgDone = Object.keys(l.dialoguesCompleted || {}).length;
    const listeningPct = Math.min(
      100,
      Math.round(earProgress * 40 + (dictDone / dictTotal) * 35 + (dlgDone / dlgTotal) * 25)
    );

    // Oral: shadowing (60%) + roleplays (40%)
    const o = state.skills.oral;
    const shadTotal = data ? data.oral.shadowing.length : 8;
    const shadDone = Object.keys(o.shadowingCompleted || {}).length;
    const rpTotal = data ? data.oral.roleplays.length : 2;
    const rpDone = Object.keys(o.roleplaysCompleted || {}).length;
    const oralPct = Math.min(
      100,
      Math.round((shadDone / shadTotal) * 60 + (rpDone / rpTotal) * 40)
    );

    const overallPct = Math.round((readingPct + writingPct + listeningPct + oralPct) / 4);
    return { reading: readingPct, writing: writingPct, listening: listeningPct, oral: oralPct, overall: overallPct };
  }

  // SM-2 Spaced Repetition System
  // quality: 1 (Again/唔識), 3 (Hard/有啲難), 4 (Good/記得), 5 (Easy/好熟)
  function reviewSrsCard(cardId, quality) {
    const now = Date.now();
    const card = state.srs[cardId] || { interval: 0, ease: 2.5, reps: 0, nextReview: now };

    if (quality < 3) {
      card.reps = 0;
      card.interval = 0.01; // ~15 minutes
    } else {
      if (card.reps === 0) card.interval = 1;
      else if (card.reps === 1) card.interval = 3;
      else card.interval = Math.round(card.interval * card.ease);
      card.reps += 1;
    }

    card.ease = Math.max(1.3, +(card.ease + (0.1 - (5 - quality) * (0.08 + (5 - quality) * 0.02))).toFixed(2));
    card.nextReview = now + card.interval * 24 * 60 * 60 * 1000;
    card.lastQuality = quality;
    state.srs[cardId] = card;
    saveState();
    return card;
  }

  function getAllSrsDeck() {
    const deck = [];
    const data = window.NihongoApp.LESSONS_DATA;
    if (!data) return deck;
    data.vocabUnits.forEach((unit) => {
      unit.items.forEach((item) => {
        deck.push({
          id: `vocab_${item.id}`,
          type: '詞彙',
          unit: unit.title,
          front: item.jp,
          kana: item.kana,
          romaji: item.romaji,
          back: item.hk,
          note: item.bridge
        });
      });
    });
    return deck;
  }

  function getDueSrsCards() {
    const now = Date.now();
    const all = getAllSrsDeck();
    return all.filter((c) => {
      const rec = state.srs[c.id];
      return !rec || rec.nextReview <= now;
    });
  }

  // GitHub Gist Sync Helpers
  function getGistConfig() {
    try {
      const raw = localStorage.getItem(GIST_CONFIG_KEY);
      return raw ? JSON.parse(raw) : { token: '', gistId: '', lastSync: null };
    } catch {
      return { token: '', gistId: '', lastSync: null };
    }
  }

  function saveGistConfig(cfg) {
    localStorage.setItem(GIST_CONFIG_KEY, JSON.stringify(cfg));
  }

  async function pushToGitHubGist(token, existingGistId) {
    if (!token) throw new Error('請輸入 GitHub Personal Access Token (需要 gist 權限)');
    const filename = 'nihongo-hk-progress.json';
    const payload = {
      description: '日語入門道場 (HK) 學習進度同步檔',
      public: false,
      files: {
        [filename]: {
          content: JSON.stringify(state, null, 2)
        }
      }
    };

    const url = existingGistId
      ? `https://api.github.com/gists/${existingGistId.trim()}`
      : 'https://api.github.com/gists';
    const method = existingGistId ? 'PATCH' : 'POST';

    const res = await fetch(url, {
      method,
      headers: {
        Authorization: `Bearer ${token.trim()}`,
        Accept: 'application/vnd.github+json',
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(payload)
    });

    if (!res.ok) {
      const errData = await res.json().catch(() => ({}));
      throw new Error(errData.message || `GitHub API 錯誤 (${res.status})`);
    }
    const data = await res.json();
    const cfg = { token: token.trim(), gistId: data.id, lastSync: new Date().toISOString() };
    saveGistConfig(cfg);
    return cfg;
  }

  async function pullFromGitHubGist(token, gistId) {
    if (!token || !gistId) throw new Error('請提供 GitHub Token 同 Gist ID');
    const res = await fetch(`https://api.github.com/gists/${gistId.trim()}`, {
      headers: {
        Authorization: `Bearer ${token.trim()}`,
        Accept: 'application/vnd.github+json'
      }
    });
    if (!res.ok) {
      const errData = await res.json().catch(() => ({}));
      throw new Error(errData.message || `無法讀取 Gist (${res.status})`);
    }
    const data = await res.json();
    const file = data.files['nihongo-hk-progress.json'] || Object.values(data.files)[0];
    if (!file || !file.content) throw new Error('Gist 入面搵唔到學習進度 JSON 檔案');

    const imported = JSON.parse(file.content);
    importJSON(imported);
    const cfg = { token: token.trim(), gistId: gistId.trim(), lastSync: new Date().toISOString() };
    saveGistConfig(cfg);
    return cfg;
  }

  function exportJSON() {
    return JSON.stringify(state, null, 2);
  }

  function importJSON(obj) {
    const parsed = typeof obj === 'string' ? JSON.parse(obj) : obj;
    if (!parsed || typeof parsed !== 'object' || !parsed.skills) {
      throw new Error('無效嘅進度備份檔案格式');
    }
    const base = defaultState();
    state = {
      ...base,
      ...parsed,
      settings: { ...base.settings, ...(parsed.settings || {}) },
      skills: {
        reading: { ...base.skills.reading, ...(parsed.skills.reading || {}) },
        writing: { ...base.skills.writing, ...(parsed.skills.writing || {}) },
        listening: { ...base.skills.listening, ...(parsed.skills.listening || {}) },
        oral: { ...base.skills.oral, ...(parsed.skills.oral || {}) }
      }
    };
    calculateStreak();
    saveState();
  }

  function resetAll() {
    state = defaultState();
    saveState();
  }

  // Initialize streak on load
  calculateStreak();

  window.NihongoApp.Store = {
    getState: () => state,
    subscribe: (fn) => {
      listeners.add(fn);
      return () => listeners.delete(fn);
    },
    save: saveState,
    addXP,
    getTodayXP,
    getLevelInfo,
    getSkillPercentages,
    todayKey,
    toggleMasteredKana: (char) => {
      if (state.masteredKana[char]) {
        delete state.masteredKana[char];
        saveState();
        return false;
      } else {
        state.masteredKana[char] = true;
        addXP('reading', 5, `掌握假名「${char}」`);
        return true;
      }
    },
    recordPassageScore: (passageId, scorePct) => {
      const prev = state.skills.reading.completedPassages[passageId] || 0;
      state.skills.reading.completedPassages[passageId] = Math.max(prev, scorePct);
      addXP('reading', scorePct >= 80 ? 25 : 10, `完成閱讀測驗 (${scorePct}%)`);
    },
    recordFalseFriend: (jp) => {
      if (!state.skills.reading.falseFriendsReviewed[jp]) {
        state.skills.reading.falseFriendsReviewed[jp] = true;
        addXP('reading', 5, `睇穿漢字陷阱「${jp}」`);
      } else {
        saveState();
      }
    },
    recordWritingPractice: (char, scorePct) => {
      const rec = state.skills.writing.practicedChars[char] || { count: 0, bestScore: 0 };
      rec.count += 1;
      rec.bestScore = Math.max(rec.bestScore, scorePct);
      state.skills.writing.practicedChars[char] = rec;
      addXP('writing', scorePct >= 65 ? 15 : 8, `書寫練習「${char}」(${scorePct}分)`);
    },
    recordTypingComplete: (romaji) => {
      state.skills.writing.typingCompleted[romaji] = (state.skills.writing.typingCompleted[romaji] || 0) + 1;
      addXP('writing', 10, `完成打字練習`);
    },
    recordListeningResult: (mode, isCorrect, itemId) => {
      const l = state.skills.listening;
      if (mode === 'kana') {
        l.kanaTotal += 1;
        if (isCorrect) {
          l.kanaCorrect += 1;
          addXP('listening', 8, '聽音辨假名答啱！');
        } else saveState();
      } else if (mode === 'pairs') {
        l.pairsTotal += 1;
        if (isCorrect) {
          l.pairsCorrect += 1;
          addXP('listening', 12, '分辨易混音答啱！');
        } else saveState();
      } else if (mode === 'dictation' && isCorrect && itemId) {
        l.dictationCompleted[itemId] = true;
        addXP('listening', 18, '完成句子聽寫！');
      } else if (mode === 'dialogue' && isCorrect && itemId) {
        l.dialoguesCompleted[itemId] = true;
        addXP('listening', 25, '完成情景對話理解！');
      }
    },
    recordOralShadowing: (id, scorePct) => {
      const prev = state.skills.oral.shadowingCompleted[id] || 0;
      state.skills.oral.shadowingCompleted[id] = Math.max(prev, scorePct);
      addXP('oral', scorePct >= 70 ? 20 : 10, `口說跟讀練習 (${scorePct}%)`);
    },
    recordRoleplayComplete: (id) => {
      state.skills.oral.roleplaysCompleted[id] = true;
      addXP('oral', 35, '完成日本情景角色扮演！');
    },
    updateSetting: (key, val) => {
      state.settings[key] = val;
      saveState();
    },
    updateDailyGoal: (xp) => {
      state.dailyGoalXp = Math.max(20, Math.min(300, Number(xp) || 60));
      saveState();
    },
    reviewSrsCard,
    getAllSrsDeck,
    getDueSrsCards,
    getGistConfig,
    saveGistConfig,
    pushToGitHubGist,
    pullFromGitHubGist,
    exportJSON,
    importJSON,
    resetAll
  };
})();
