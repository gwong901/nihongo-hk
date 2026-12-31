// Main App Controller: Routing, Global Header, Theme Toggle, Speech Speed, Toasts & GitHub Sync Modal
window.NihongoApp = window.NihongoApp || {};

(function () {
  let currentRoute = 'dashboard';

  function showToast(message, type = 'info') {
    const stack = document.getElementById('toast-stack');
    if (!stack) return;
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.textContent = message;
    stack.appendChild(toast);
    requestAnimationFrame(() => toast.classList.add('show'));
    setTimeout(() => {
      toast.classList.remove('show');
      setTimeout(() => toast.remove(), 260);
    }, 2800);
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    const btn = document.getElementById('theme-toggle-btn');
    if (btn) btn.textContent = theme === 'dark' ? '☀️ 日間和紙' : '🌙 夜讀模式';
  }

  function updateSidebarStats() {
    const Store = window.NihongoApp.Store;
    const state = Store.getState();
    const lvl = Store.getLevelInfo();
    const xpEl = document.getElementById('header-xp-pill');
    const streakEl = document.getElementById('header-streak-pill');
    if (xpEl) xpEl.textContent = `Lv.${lvl.level} ・ ${state.xp} XP`;
    if (streakEl) streakEl.textContent = `🔥 ${state.streak} 天`;
  }

  function renderCurrentRoute() {
    const main = document.getElementById('app-view');
    if (!main) return;
    window.NihongoApp.Speech.stopSpeaking();

    document.querySelectorAll('.nav-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.getAttribute('data-route') === currentRoute);
    });

    if (currentRoute === 'dashboard') window.NihongoApp.DashboardModule.render(main);
    else if (currentRoute === 'kana') window.NihongoApp.KanaModule.render(main);
    else if (currentRoute === 'reading') window.NihongoApp.ReadingModule.render(main);
    else if (currentRoute === 'writing') window.NihongoApp.WritingModule.render(main);
    else if (currentRoute === 'listening') window.NihongoApp.ListeningModule.render(main);
    else if (currentRoute === 'oral') window.NihongoApp.OralModule.render(main);

    updateSidebarStats();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function navigate(route) {
    const valid = ['dashboard', 'kana', 'reading', 'writing', 'listening', 'oral'];
    if (!valid.includes(route)) route = 'dashboard';
    currentRoute = route;
    if (window.location.hash !== '#' + route) {
      window.history.replaceState(null, '', '#' + route);
    }
    renderCurrentRoute();
  }

  // GitHub Gist Sync & JSON Backup Modal
  function openSyncModal() {
    const modal = document.getElementById('sync-modal');
    if (!modal) return;
    const cfg = window.NihongoApp.Store.getGistConfig();
    document.getElementById('gist-token-input').value = cfg.token || '';
    document.getElementById('gist-id-input').value = cfg.gistId || '';
    const status = document.getElementById('gist-sync-status');
    status.textContent = cfg.lastSync
      ? `上次同步時間：${new Date(cfg.lastSync).toLocaleString('zh-HK')}`
      : '尚未設定 GitHub Gist 同步（所有進度已自動儲存於本機瀏覽器）。';
    modal.classList.add('open');
  }

  function closeSyncModal() {
    document.getElementById('sync-modal')?.classList.remove('open');
  }

  function wireSyncModal() {
    document.getElementById('open-sync-btn')?.addEventListener('click', openSyncModal);
    document.getElementById('close-sync-modal')?.addEventListener('click', closeSyncModal);
    document.getElementById('sync-modal')?.addEventListener('click', (e) => {
      if (e.target.id === 'sync-modal') closeSyncModal();
    });

    document.getElementById('btn-gist-push')?.addEventListener('click', async () => {
      const token = document.getElementById('gist-token-input').value;
      const gistId = document.getElementById('gist-id-input').value;
      const status = document.getElementById('gist-sync-status');
      status.textContent = '正在上傳至 GitHub 私人 Gist...';
      try {
        const cfg = await window.NihongoApp.Store.pushToGitHubGist(token, gistId);
        document.getElementById('gist-id-input').value = cfg.gistId;
        status.textContent = `✅ 上傳成功！Gist ID：${cfg.gistId}`;
        showToast('進度已同步到 GitHub Gist！', 'success');
      } catch (err) {
        status.textContent = `❌ 同步失敗：${err.message}`;
      }
    });

    document.getElementById('btn-gist-pull')?.addEventListener('click', async () => {
      const token = document.getElementById('gist-token-input').value;
      const gistId = document.getElementById('gist-id-input').value;
      const status = document.getElementById('gist-sync-status');
      status.textContent = '正在從 GitHub Gist 下載進度...';
      try {
        await window.NihongoApp.Store.pullFromGitHubGist(token, gistId);
        status.textContent = '✅ 已成功從 GitHub 還原學習進度！';
        showToast('已從 GitHub Gist 還原進度！', 'success');
        renderCurrentRoute();
      } catch (err) {
        status.textContent = `❌ 下載失敗：${err.message}`;
      }
    });

    document.getElementById('btn-export-json')?.addEventListener('click', () => {
      const data = window.NihongoApp.Store.exportJSON();
      const blob = new Blob([data], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `nihongo-hk-progress-${window.NihongoApp.Store.todayKey()}.json`;
      a.click();
      URL.revokeObjectURL(url);
      showToast('已匯出學習進度 JSON 檔案', 'success');
    });

    document.getElementById('input-import-json')?.addEventListener('change', (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          window.NihongoApp.Store.importJSON(reader.result);
          showToast('成功匯入學習進度！', 'success');
          closeSyncModal();
          renderCurrentRoute();
        } catch (err) {
          showToast(err.message, 'warn');
        }
      };
      reader.readAsText(file);
    });

    document.getElementById('btn-reset-progress')?.addEventListener('click', () => {
      if (confirm('確定要重設所有學習進度、XP 同連續日數嗎？（此操作無法復原）')) {
        window.NihongoApp.Store.resetAll();
        showToast('所有學習進度已重設', 'info');
        closeSyncModal();
        renderCurrentRoute();
      }
    });
  }

  function init() {
    const Store = window.NihongoApp.Store;
    const state = Store.getState();

    applyTheme(state.settings.theme || 'light');

    // Speed control
    const speedSel = document.getElementById('global-speed-select');
    if (speedSel) {
      speedSel.value = String(state.settings.speechRate || 0.9);
      speedSel.addEventListener('change', () => {
        Store.updateSetting('speechRate', Number(speedSel.value));
        showToast(`語速已調至 ${speedSel.value}x`, 'info');
      });
    }

    // Theme toggle
    document.getElementById('theme-toggle-btn')?.addEventListener('click', () => {
      const next = Store.getState().settings.theme === 'dark' ? 'light' : 'dark';
      Store.updateSetting('theme', next);
      applyTheme(next);
    });

    // Navigation clicks
    document.querySelectorAll('.nav-btn').forEach((btn) => {
      btn.addEventListener('click', () => navigate(btn.getAttribute('data-route')));
    });

    // Keep header stats reactive
    Store.subscribe(updateSidebarStats);

    wireSyncModal();

    // Initial route from hash
    const hashRoute = window.location.hash.replace('#', '');
    navigate(hashRoute || 'dashboard');
  }

  window.NihongoApp.navigate = navigate;
  window.NihongoApp.showToast = showToast;

  document.addEventListener('DOMContentLoaded', init);
})();
