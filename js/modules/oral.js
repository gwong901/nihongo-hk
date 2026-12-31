// Oral / Speaking Studio Module: Live Japanese Speech Recognition Pronunciation Scoring,
// Offline MediaRecorder Self-Comparison Fallback & Interactive Japan Roleplay Scenarios
window.NihongoApp = window.NihongoApp || {};

(function () {
  let activeMode = 'shadowing'; // shadowing | roleplay
  let shadowIdx = 0;
  let isListening = false;
  let activeRec = null;
  let interimText = '';
  let lastResult = null; // { transcript, score, error }

  // MediaRecorder fallback state
  let mediaRecorder = null;
  let isRecordingAudio = false;
  let recordedAudioUrl = null;

  // Roleplay state
  let rpIdx = 0;
  let rpStep = 0;
  let rpLog = [];
  let rpShowHint = false;
  let rpListening = false;
  let rpComplete = false;

  function stopMic() {
    if (activeRec) {
      try { activeRec.stop(); } catch {}
      activeRec = null;
    }
    isListening = false;
    rpListening = false;
  }

  function startRoleplay(idx) {
    const list = window.NihongoApp.LESSONS_DATA.oral.roleplays;
    rpIdx = idx % list.length;
    rpStep = 0;
    rpComplete = false;
    rpShowHint = false;
    const rp = list[rpIdx];
    rpLog = [{ who: 'npc', jp: rp.steps[0].npcJp, romaji: rp.steps[0].npcRomaji, hk: rp.steps[0].npcHk }];
  }

  function evaluateRoleplayReply(userText, container) {
    const rp = window.NihongoApp.LESSONS_DATA.oral.roleplays[rpIdx];
    const step = rp.steps[rpStep];
    const normUser = window.NihongoApp.Speech.normalizeJp(userText);

    const matchedKeyword = step.acceptedKeywords.some((kw) =>
      normUser.includes(window.NihongoApp.Speech.normalizeJp(kw))
    );
    const simScore = window.NihongoApp.Speech.scoreSpeech([userText], step.expectedJp, step.expectedKana);
    const passed = matchedKeyword || simScore >= 55;

    rpLog.push({
      who: 'user',
      jp: userText,
      passed,
      feedback: passed ? '✅ 店員聽得好明白！' : `💡 可以參考講：「${step.expectedJp}」`
    });

    if (passed) {
      rpStep += 1;
      rpShowHint = false;
      if (rpStep >= rp.steps.length) {
        rpComplete = true;
        rpLog.push({
          who: 'npc',
          jp: 'ありがとうございました！またお越しくださいませ！',
          romaji: 'Arigatou gozaimashita! Mata okoshi kudasaimase!',
          hk: '多謝惠顧！歡迎下次再嚟！'
        });
        window.NihongoApp.Store.recordRoleplayComplete(rp.id);
        window.NihongoApp.Speech.speak('ありがとうございました！またお越しくださいませ！');
      } else {
        const nextStep = rp.steps[rpStep];
        rpLog.push({ who: 'npc', jp: nextStep.npcJp, romaji: nextStep.npcRomaji, hk: nextStep.npcHk });
        window.NihongoApp.Speech.speak(nextStep.npcJp);
      }
    }
    render(container);
  }

  function renderShadowing(container) {
    const list = window.NihongoApp.LESSONS_DATA.oral.shadowing;
    const item = list[shadowIdx % list.length];
    const doneMap = window.NihongoApp.Store.getState().skills.oral.shadowingCompleted || {};
    const recSupported = window.NihongoApp.Speech.isRecognitionSupported();

    return `
      <div class="oral-layout">
        <div class="card oral-main">
          <div class="card-head">
            <div>
              <span class="pill pill-accent">跟讀發音評測 ・ 第 ${shadowIdx + 1}/${list.length} 句</span>
              ${doneMap[item.id] ? `<span class="score-badge">最高分 ${doneMap[item.id]}%</span>` : ''}
            </div>
            <div class="btn-row">
              <button class="btn btn-outline btn-sm" id="oral-prev-btn">← 上一句</button>
              <button class="btn btn-outline btn-sm" id="oral-next-btn">下一句 →</button>
            </div>
          </div>

          <div class="oral-phrase-box">
            <div class="oral-jp">${item.jp}</div>
            <div class="oral-kana">${item.kana}</div>
            <div class="romaji-tag">${item.romaji}</div>
            <div class="oral-hk">🇭🇰 ${item.hk}</div>
            <div class="pitch-pill">音調高低參考：<code>${item.accent}</code></div>
          </div>

          <div class="hk-tip-box">
            <strong>🇭🇰 廣東話背景發音貼士：</strong> ${item.hkPronunciationTip}
          </div>

          <div class="oral-controls">
            <button class="btn btn-secondary" id="oral-listen-normal">🔊 聽原生示範</button>
            <button class="btn btn-outline" id="oral-listen-slow">🐢 慢速跟讀</button>
            <button class="btn ${isListening ? 'btn-danger pulse' : 'btn-primary'}" id="oral-mic-btn">
              ${isListening ? '⏹ 正在聆聽... (講完會自動評分)' : '🎙️ 撳掣開始講日文 (即時評分)'}
            </button>
          </div>

          ${interimText ? `<div class="interim-box">即時識別中：<strong>${interimText}</strong></div>` : ''}

          ${lastResult ? (
            lastResult.error
              ? `<div class="feedback-banner err">${lastResult.error}</div>`
              : `
                <div class="score-result-card ${lastResult.score >= 70 ? 'good' : 'try'}" style="margin-top:14px;">
                  <div class="score-num">${lastResult.score}<span>%</span></div>
                  <div>
                    <strong>系統聽到你講：「${lastResult.transcript}」</strong>
                    <p class="muted small">${lastResult.score >= 85 ? '發音非常純正！好似日本當地人！🌟' : lastResult.score >= 65 ? '好清晰！已經順利溝通到，再練多一次就滿分！' : '繼續加油！先撳慢速示範再跟住讀一次。'}</p>
                  </div>
                </div>
              `
          ) : ''}

          <div class="recorder-fallback">
            <div class="rf-head">
              <strong>🎧 錄音自評模式（所有瀏覽器均支援）</strong>
              <span class="muted small">${recSupported ? '想聽返自己把聲對比原生發音？用呢個！' : '你嘅瀏覽器未開放語音識別，可用錄音對比自評並記錄進度！'}</span>
            </div>
            <div class="btn-row" style="margin-top:8px;">
              <button class="btn btn-outline btn-sm" id="btn-record-audio">
                ${isRecordingAudio ? '⏹ 停止錄音' : '⏺ 錄低自己發音'}
              </button>
              ${recordedAudioUrl ? `
                <audio controls src="${recordedAudioUrl}" class="mini-audio"></audio>
                <button class="btn btn-matcha btn-sm" id="btn-self-pass">✓ 我讀得唔錯！記錄進度</button>
              ` : ''}
            </div>
          </div>
        </div>

        <aside class="card oral-list-card">
          <h4>全部跟讀句庫</h4>
          <div class="oral-phrase-list">
            ${list.map((p, i) => `
              <button class="oral-list-item ${i === shadowIdx ? 'active' : ''}" data-sidx="${i}">
                <div>
                  <div class="oli-jp">${p.jp}</div>
                  <div class="muted small">${p.hk}</div>
                </div>
                ${doneMap[p.id] ? `<span class="score-badge">${doneMap[p.id]}%</span>` : '<span class="muted small">未練</span>'}
              </button>
            `).join('')}
          </div>
        </aside>
      </div>
    `;
  }

  function renderRoleplay() {
    const list = window.NihongoApp.LESSONS_DATA.oral.roleplays;
    if (rpLog.length === 0) startRoleplay(0);
    const rp = list[rpIdx];
    const currentStep = !rpComplete ? rp.steps[rpStep] : null;
    const doneMap = window.NihongoApp.Store.getState().skills.oral.roleplaysCompleted || {};

    return `
      <div class="unit-tabs">
        ${list.map((r, i) => `
          <button class="unit-tab ${i === rpIdx ? 'active' : ''}" data-rpidx="${i}">
            <span>${r.npcAvatar} ${r.title} ${doneMap[r.id] ? '✓' : ''}</span>
            <small>${r.subtitle}</small>
          </button>
        `).join('')}
      </div>

      <div class="card roleplay-card">
        <div class="card-head">
          <div>
            <h3>${rp.npcAvatar} ${rp.title}</h3>
            <p class="muted small">模擬去日本旅遊真實場景！先聽店員問咩，再用口講（或打字）回覆。</p>
          </div>
          <button class="btn btn-outline btn-sm" id="rp-restart-btn">↺ 重新開始情景</button>
        </div>

        <div class="chat-stream">
          ${rpLog.map((m) => `
            <div class="chat-bubble ${m.who}">
              <div class="chat-who">${m.who === 'npc' ? `${rp.npcAvatar} ${rp.npcRole}` : '🧑 你'}</div>
              <div class="chat-jp">${m.jp}</div>
              ${m.romaji ? `<div class="muted small">${m.romaji}</div>` : ''}
              ${m.hk ? `<div class="chat-hk">🇭🇰 ${m.hk}</div>` : ''}
              ${m.feedback ? `<div class="chat-fb">${m.feedback}</div>` : ''}
              ${m.who === 'npc' ? `<button class="btn btn-ghost btn-xs" data-speak-rp="${m.jp}">🔊 重聽店員講話</button>` : ''}
            </div>
          `).join('')}
        </div>

        ${currentStep ? `
          <div class="rp-mission-box">
            <div class="rp-mission-title">🎯 你嘅任務（第 ${rpStep + 1} / ${rp.steps.length} 步）：${currentStep.promptHk}</div>
            ${rpShowHint ? `
              <div class="hk-tip-box" style="margin:10px 0;">
                💡 參考講法：<strong>${currentStep.expectedJp}</strong>（${currentStep.expectedRomaji}）
                <button class="btn btn-ghost btn-xs" id="rp-speak-hint">🔊 聽示範</button>
              </div>
            ` : ''}
            <div class="rp-input-row">
              <button class="btn ${rpListening ? 'btn-danger pulse' : 'btn-primary'}" id="rp-mic-btn">
                ${rpListening ? '⏹ 聆聽中...' : '🎙️ 用口講出回覆'}
              </button>
              <button class="btn btn-outline btn-sm" id="rp-hint-btn">${rpShowHint ? '隱藏提示' : '👀 睇日文提示'}</button>
            </div>
            <form id="rp-text-form" class="rp-text-form">
              <input type="text" id="rp-text-input" class="typing-input" placeholder="或者直接輸入日文回覆（冇咪高峰都玩到！）" />
              <button type="submit" class="btn btn-secondary">送出</button>
            </form>
          </div>
        ` : `
          <div class="feedback-banner ok" style="margin-top:14px;">
            🎉 恭喜你順利完成「${rp.title}」！去日本實戰冇難度！
          </div>
        `}
      </div>
    `;
  }

  function render(container) {
    container.innerHTML = `
      <div class="page-head">
        <div>
          <h2>互動口說練習室 <span class="jp-accent">会話・発音</span></h2>
          <p class="muted">結合即時日語語音識別評分、錄音對比與真實日本旅遊情景角色扮演，大膽開口講日文！</p>
        </div>
      </div>
      <div class="subtabs">
        <button class="subtab ${activeMode === 'shadowing' ? 'active' : ''}" data-omode="shadowing">🎙️ 跟讀發音評測</button>
        <button class="subtab ${activeMode === 'roleplay' ? 'active' : ''}" data-omode="roleplay">🎭 日本情景角色扮演</button>
      </div>
      ${activeMode === 'shadowing' ? renderShadowing(container) : renderRoleplay()}
    `;

    container.querySelectorAll('[data-omode]').forEach((btn) => {
      btn.addEventListener('click', () => {
        stopMic();
        activeMode = btn.getAttribute('data-omode');
        render(container);
      });
    });

    if (activeMode === 'shadowing') {
      const list = window.NihongoApp.LESSONS_DATA.oral.shadowing;
      const item = list[shadowIdx % list.length];

      container.querySelector('#oral-prev-btn')?.addEventListener('click', () => {
        stopMic();
        shadowIdx = (shadowIdx - 1 + list.length) % list.length;
        lastResult = null; interimText = ''; recordedAudioUrl = null;
        render(container);
      });
      container.querySelector('#oral-next-btn')?.addEventListener('click', () => {
        stopMic();
        shadowIdx = (shadowIdx + 1) % list.length;
        lastResult = null; interimText = ''; recordedAudioUrl = null;
        render(container);
      });
      container.querySelectorAll('[data-sidx]').forEach((btn) => {
        btn.addEventListener('click', () => {
          stopMic();
          shadowIdx = Number(btn.getAttribute('data-sidx'));
          lastResult = null; interimText = ''; recordedAudioUrl = null;
          render(container);
        });
      });

      container.querySelector('#oral-listen-normal')?.addEventListener('click', () => window.NihongoApp.Speech.speak(item.jp, { rate: 0.9 }));
      container.querySelector('#oral-listen-slow')?.addEventListener('click', () => window.NihongoApp.Speech.speak(item.jp, { rate: 0.65 }));

      container.querySelector('#oral-mic-btn')?.addEventListener('click', () => {
        if (isListening) {
          stopMic();
          render(container);
          return;
        }
        lastResult = null;
        interimText = '';
        isListening = true;
        render(container);

        activeRec = window.NihongoApp.Speech.startRecognition({
          onInterim: (txt) => {
            interimText = txt;
            const box = container.querySelector('.interim-box');
            if (box) box.innerHTML = `即時識別中：<strong>${txt}</strong>`;
          },
          onResult: (best, alts) => {
            const score = window.NihongoApp.Speech.scoreSpeech(alts, item.jp, item.kana);
            lastResult = { transcript: best, score };
            isListening = false;
            interimText = '';
            window.NihongoApp.Store.recordOralShadowing(item.id, score);
            render(container);
          },
          onError: (msg) => {
            lastResult = { error: msg };
            isListening = false;
            interimText = '';
            render(container);
          },
          onEnd: () => {
            if (isListening) {
              isListening = false;
              render(container);
            }
          }
        });
      });

      // Audio Recorder fallback
      container.querySelector('#btn-record-audio')?.addEventListener('click', async () => {
        if (isRecordingAudio && mediaRecorder) {
          mediaRecorder.stop();
          isRecordingAudio = false;
          render(container);
          return;
        }
        if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
          window.NihongoApp.showToast('此環境未提供咪高峰錄音權限', 'warn');
          return;
        }
        try {
          const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
          const chunks = [];
          mediaRecorder = new MediaRecorder(stream);
          mediaRecorder.ondataavailable = (e) => chunks.push(e.data);
          mediaRecorder.onstop = () => {
            const blob = new Blob(chunks, { type: 'audio/webm' });
            recordedAudioUrl = URL.createObjectURL(blob);
            stream.getTracks().forEach((t) => t.stop());
            isRecordingAudio = false;
            render(container);
          };
          mediaRecorder.start();
          isRecordingAudio = true;
          render(container);
        } catch (err) {
          window.NihongoApp.showToast('無法開啟咪高峰：' + err.message, 'warn');
        }
      });

      container.querySelector('#btn-self-pass')?.addEventListener('click', () => {
        window.NihongoApp.Store.recordOralShadowing(item.id, 85);
        render(container);
      });
    } else {
      const rp = window.NihongoApp.LESSONS_DATA.oral.roleplays[rpIdx];
      const currentStep = !rpComplete ? rp.steps[rpStep] : null;

      container.querySelectorAll('[data-rpidx]').forEach((btn) => {
        btn.addEventListener('click', () => {
          stopMic();
          startRoleplay(Number(btn.getAttribute('data-rpidx')));
          render(container);
          window.NihongoApp.Speech.speak(window.NihongoApp.LESSONS_DATA.oral.roleplays[rpIdx].steps[0].npcJp);
        });
      });

      container.querySelector('#rp-restart-btn')?.addEventListener('click', () => {
        stopMic();
        startRoleplay(rpIdx);
        render(container);
        window.NihongoApp.Speech.speak(rp.steps[0].npcJp);
      });

      container.querySelectorAll('[data-speak-rp]').forEach((btn) => {
        btn.addEventListener('click', () => window.NihongoApp.Speech.speak(btn.getAttribute('data-speak-rp')));
      });

      container.querySelector('#rp-hint-btn')?.addEventListener('click', () => {
        rpShowHint = !rpShowHint;
        render(container);
      });

      container.querySelector('#rp-speak-hint')?.addEventListener('click', () => {
        if (currentStep) window.NihongoApp.Speech.speak(currentStep.expectedJp);
      });

      container.querySelector('#rp-text-form')?.addEventListener('submit', (e) => {
        e.preventDefault();
        const val = (container.querySelector('#rp-text-input')?.value || '').trim();
        if (!val) return;
        evaluateRoleplayReply(val, container);
      });

      container.querySelector('#rp-mic-btn')?.addEventListener('click', () => {
        if (rpListening) {
          stopMic();
          render(container);
          return;
        }
        rpListening = true;
        render(container);
        activeRec = window.NihongoApp.Speech.startRecognition({
          onResult: (best) => {
            rpListening = false;
            evaluateRoleplayReply(best, container);
          },
          onError: (msg) => {
            rpListening = false;
            window.NihongoApp.showToast(msg, 'warn');
            render(container);
          },
          onEnd: () => {
            if (rpListening) {
              rpListening = false;
              render(container);
            }
          }
        });
      });
    }
  }

  window.NihongoApp.OralModule = { render };
})();
