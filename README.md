# 日語入門道場 Nihongo HK 🇯🇵 × 🇭🇰

專為**香港繁體中文及廣東話背景初學者**設計嘅互動日語學習網站（JLPT N5 入門級），純靜態前端零編譯架構，直接放上 **GitHub Pages** 即可免費託管使用！

An interactive Japanese beginner learning web app tailored for Hong Kong Traditional Chinese learners, covering **Reading, Writing, Listening, and Speaking**, complete with progress tracking, SRS flashcards, and optional **GitHub Gist** cross-device sync.

---

## ✨ 主要功能 Features

1. **📊 學習總覽與進度追蹤 (Progress Dashboard)**
   - **聽・說・讀・寫**四大技能獨立圓環進度條 + N5 綜合完成度
   - 每日 XP 目標、等級系統與連續學習日數 (Streak)
   - **GitHub 風格學習熱力圖**（追蹤過去 16 星期每日學習紀錄）
   - **SRS 間隔重複溫習系統**（SM-2 記憶曲線演算法）

2. **あ 五十音與港人詞彙庫 (Kana & Vocabulary)**
   - 完整 46 平假名 + 46 片假名 + 濁音/半濁音互動表，點擊即時播放日語發音
   - **繁體漢字字源聯想**（例如：あ←安、か←加、世←せ）+ 香港廣東話發音貼士
   - **廣東話音讀橋樑詞彙**（時間 jikan、電話 denwa、圖書館 toshokan 等）
   - **⚠️ 香港人最易中伏嘅「日文漢字陷阱」卡**（手紙、勉強、大丈夫、娘、湯、階段等）

3. **📖 互動閱讀教室 (Reading)**
   - 4 篇由淺入深實景短文（自我介紹、東京拉麵店點餐、新宿車站問路、便利店購物）
   - 自由開關 **振り仮名 (Furigana)**、**Romaji**、**香港繁體中文翻譯**
   - 點擊句子內任何詞彙即可即時朗讀並睇逐詞文法解析，附閱讀理解小測驗

4. **✍️ 書寫道場 (Writing)**
   - HTML5 觸控/滑鼠手寫畫板（支援平假名、片假名、18 個必學 N5 漢字）
   - 提供日本田字格、描紅底字開關、復原一筆、自動筆畫覆蓋評分系統
   - 附設 **Romaji 羅馬字打字練習**（訓練日本輸入法）

5. **🎧 聆聽實驗室 (Listening)**
   - 採用瀏覽器原生 `ja-JP` 語音合成，支援 `0.7x` 慢速至 `1.2x` 進階語速
   - 四大訓練模式：聽音辨假名、港人必練長短音／促音易混詞、聽句子砌字磚、日本實景對話精聽

6. **🗣️ 口說會話室 (Oral / Speaking)**
   - **跟讀發音評測**：整合 Web Speech API (`ja-JP`) 即時語音識別與準確度打分 + 廣東話發音提示
   - **錄音自評模式**：所有瀏覽器通用，錄低自己把聲同原生發音對比
   - **日本情景角色扮演**：模擬日本便利店結帳、居酒屋點餐埋單（支援語音或文字回覆）

7. **☁️ GitHub 跨裝置同步 (GitHub Gist Sync)**
   - 所有學習進度自動儲存在瀏覽器 `localStorage`
   - 可隨時匯出 / 匯入 `.json` 備份檔，或填寫私人 GitHub Token (`gist` scope) 透過私人 Gist 喺手機與電腦之間同步進度

---

## 🚀 2 分鐘免費部署到 GitHub Pages

### 方法 A：直接喺 GitHub 網頁版上傳（唔使裝 Git！）
1. 登入 [GitHub](https://github.com)，按右上角 `+` → **New repository**，輸入儲存庫名稱（例如 `nihongo-hk`），設為 Public（或 Pro 帳號用 Private），按 **Create repository**。
2. 喺新 repo 頁面按 **uploading an existing file**，將整個 `japanese-learning-app` 資料夾入面嘅所有檔案與資料夾（`index.html`, `css/`, `js/`, `.github/`, `README.md`）拖入去，按 **Commit changes**。
3. 進入 repo 嘅 **Settings** → 左邊揀 **Pages**：
   - **Source** 揀 **GitHub Actions**（本專案已內置 `.github/workflows/deploy-pages.yml`），或者揀 **Deploy from a branch** → `main` → `/ (root)`。
4. 等大約 1 分鐘，你嘅個人日語學習網站就會喺 `https://<你嘅GitHub用戶名>.github.io/nihongo-hk/` 上線！

### 方法 B：本地即時預覽
- 直接雙擊 `index.html` 即可喺 Chrome / Edge / Safari 打開使用；
- 或者喺本資料夾執行：`python -m http.server 8000`，再瀏覽 `http://localhost:8000`。

---

## 🛠️ 技術架構
- 純靜態原生 HTML5 + CSS3 + Vanilla JavaScript（零外部依賴、無需 Build、離線可用）
- Web Speech API (`speechSynthesis` + `SpeechRecognition`) 與 `MediaRecorder` API
- HTML5 Canvas 2D 手寫辨識評分引擎
- GitHub Pages Actions Workflow + GitHub Gist REST API 進度同步
