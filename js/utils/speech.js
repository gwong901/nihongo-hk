// Web Speech API Utilities: Native Japanese TTS, Live Japanese Speech Recognition,
// MediaRecorder Fallback & Japanese Text Similarity Scorer
window.NihongoApp = window.NihongoApp || {};

(function () {
  let japaneseVoices = [];
  let selectedVoiceURI = null;

  function loadVoices() {
    if (!('speechSynthesis' in window)) return [];
    const all = window.speechSynthesis.getVoices() || [];
    japaneseVoices = all.filter((v) => v.lang && v.lang.toLowerCase().startsWith('ja'));
    if (japaneseVoices.length > 0 && !selectedVoiceURI) {
      // Prefer Google 日本語 or Microsoft Nanami/Ayumi/Haruka or Kyoko
      const preferred = japaneseVoices.find((v) => /nanami|kyoko|google|haruka|o-ren/i.test(v.name));
      selectedVoiceURI = (preferred || japaneseVoices[0]).voiceURI;
    }
    return japaneseVoices;
  }

  if ('speechSynthesis' in window) {
    loadVoices();
    window.speechSynthesis.onvoiceschanged = loadVoices;
  }

  function speak(text, options = {}) {
    return new Promise((resolve) => {
      if (!('speechSynthesis' in window)) {
        if (window.NihongoApp.showToast) {
          window.NihongoApp.showToast('此瀏覽器唔支援語音朗讀 (SpeechSynthesis)', 'warn');
        }
        resolve(false);
        return;
      }
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(text);
      utter.lang = 'ja-JP';
      const defaultRate = window.NihongoApp.Store ? window.NihongoApp.Store.getState().settings.speechRate : 0.9;
      utter.rate = options.rate || defaultRate || 0.9;
      utter.pitch = options.pitch || 1.0;

      const voices = loadVoices();
      if (voices.length > 0) {
        const chosen = voices.find((v) => v.voiceURI === selectedVoiceURI) || voices[0];
        utter.voice = chosen;
      }

      utter.onend = () => resolve(true);
      utter.onerror = () => resolve(false);
      window.speechSynthesis.speak(utter);
    });
  }

  function stopSpeaking() {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
  }

  // Speech Recognition (Chrome, Edge, Safari)
  const SpeechRecognitionClass = window.SpeechRecognition || window.webkitSpeechRecognition || null;

  function isRecognitionSupported() {
    return Boolean(SpeechRecognitionClass);
  }

  function startRecognition({ onInterim, onResult, onError, onEnd }) {
    if (!SpeechRecognitionClass) {
      if (onError) onError('此瀏覽器未支援即時語音識別，可使用下方「錄音自評模式」或轉用 Chrome / Edge！');
      return null;
    }
    const rec = new SpeechRecognitionClass();
    rec.lang = 'ja-JP';
    rec.interimResults = true;
    rec.maxAlternatives = 3;
    rec.continuous = false;

    rec.onresult = (event) => {
      let interim = '';
      let finalAlts = [];
      for (let i = event.resultIndex; i < event.results.length; i++) {
        const res = event.results[i];
        if (res.isFinal) {
          for (let a = 0; a < res.length; a++) {
            finalAlts.push(res[a].transcript);
          }
        } else {
          interim += res[0].transcript;
        }
      }
      if (interim && onInterim) onInterim(interim);
      if (finalAlts.length > 0 && onResult) onResult(finalAlts[0], finalAlts);
    };

    rec.onerror = (event) => {
      let msg = '語音識別出錯，請再試一次。';
      if (event.error === 'not-allowed') msg = '未獲得咪高峰權限，請喺瀏覽器網址列允許使用麥克風。';
      else if (event.error === 'no-speech') msg = '聽唔到聲音，請行近啲咪高峰再講一次！';
      else if (event.error === 'network') msg = '語音識別需要網絡連線，你亦可以使用離線「錄音自評模式」。';
      if (onError) onError(msg, event.error);
    };

    rec.onend = () => {
      if (onEnd) onEnd();
    };

    try {
      rec.start();
    } catch (e) {
      if (onError) onError('無法啟動語音識別：' + e.message);
      return null;
    }
    return rec;
  }

  // Normalize Japanese text for fair similarity scoring
  function normalizeJp(str) {
    return (str || '')
      .replace(/[\s、。！？!?.,・「」『』（）()\u3000]/g, '')
      .replace(/[ァ-ン]/g, (ch) => String.fromCharCode(ch.charCodeAt(0) - 0x60)) // Katakana -> Hiragana
      .toLowerCase();
  }

  function levenshtein(a, b) {
    const m = a.length;
    const n = b.length;
    const dp = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
    for (let i = 0; i <= m; i++) dp[i][0] = i;
    for (let j = 0; j <= n; j++) dp[0][j] = j;
    for (let i = 1; i <= m; i++) {
      for (let j = 1; j <= n; j++) {
        const cost = a[i - 1] === b[j - 1] ? 0 : 1;
        dp[i][j] = Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + cost);
      }
    }
    return dp[m][n];
  }

  // Score spoken transcript against target Japanese (both Kanji form and Kana form)
  function scoreSpeech(alternatives, targetJp, targetKana) {
    const alts = Array.isArray(alternatives) ? alternatives : [alternatives];
    const t1 = normalizeJp(targetJp);
    const t2 = normalizeJp(targetKana || targetJp);
    let best = 0;

    alts.forEach((alt) => {
      const s = normalizeJp(alt);
      if (!s) return;
      [t1, t2].forEach((t) => {
        if (!t) return;
        const dist = levenshtein(s, t);
        const maxLen = Math.max(s.length, t.length);
        const score = maxLen === 0 ? 100 : Math.max(0, Math.round((1 - dist / maxLen) * 100));
        if (score > best) best = score;
      });
    });
    return best;
  }

  window.NihongoApp.Speech = {
    speak,
    stopSpeaking,
    getJapaneseVoices: loadVoices,
    setVoiceURI: (uri) => { selectedVoiceURI = uri; },
    getSelectedVoiceURI: () => selectedVoiceURI,
    isRecognitionSupported,
    startRecognition,
    scoreSpeech,
    normalizeJp
  };
})();
