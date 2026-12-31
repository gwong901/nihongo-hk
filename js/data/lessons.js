// Curated JLPT N5 Beginner Curriculum tailored for Hong Kong Traditional Chinese learners
window.NihongoApp = window.NihongoApp || {};

window.NihongoApp.LESSONS_DATA = {
  // 1. Vocabulary units with Cantonese / Traditional Chinese bridges
  vocabUnits: [
    {
      id: 'greetings',
      title: '日常問候與禮貌',
      subtitle: 'Greetings & Polite Expressions',
      level: 'N5 入門',
      items: [
        { id: 'v1', jp: 'おはようございます', kana: 'おはようございます', romaji: 'ohayou gozaimasu', hk: '早晨（禮貌）', bridge: '熟人之間可簡稱「おはよう」；對長輩、店員用全句。' },
        { id: 'v2', jp: 'こんにちは', kana: 'こんにちは', romaji: 'konnichiwa', hk: '你好（日間）', bridge: '注意尾字寫「は」但讀「wa」！大約上午10點到黃昏使用。' },
        { id: 'v3', jp: 'こんばんは', kana: 'こんばんは', romaji: 'konbanwa', hk: '晚上好', bridge: '漢字係「今晩は」，夜晚見到店員或鄰居講就啱晒。' },
        { id: 'v4', jp: 'ありがとうございます', kana: 'ありがとうございます', romaji: 'arigatou gozaimasu', hk: '多謝晒（禮貌）', bridge: '過去已經幫咗你嘅事可以講「ありがとうございました」。' },
        { id: 'v5', jp: 'すみません', kana: 'すみません', romaji: 'sumimasen', hk: '唔好意思／借問聲', bridge: '日本旅行萬用神句！叫店員、借過、輕微道歉都用佢。' },
        { id: 'v6', jp: 'お願いします', kana: 'おねがいします', romaji: 'onegaishimasu', hk: '唔該你／拜託了', bridge: '點餐、結帳、遞卡畀人時加一句「お願いします」即刻好有禮貌。' },
        { id: 'v7', jp: 'いただきます', kana: 'いただきます', romaji: 'itadakimasu', hk: '開動啦（飯前）', bridge: '開餐前合掌講，意思係「感恩領受呢餐食物」。' },
        { id: 'v8', jp: 'ごちそうさまでした', kana: 'ごちそうさまでした', romaji: 'gochisousama deshita', hk: '多謝款待（飯後）', bridge: '離開拉麵店或居酒屋時同廚師講，對方會好開心！' }
      ]
    },
    {
      id: 'cantonese-sound-bridge',
      title: '廣東話音讀捷徑詞',
      subtitle: 'Cantonese On\'yomi Sound Bridges',
      level: '港人專屬',
      items: [
        { id: 'v9', jp: '時間', kana: 'じかん', romaji: 'jikan', hk: '時間', bridge: '廣東話橋樑：si4 gaan3 → ji-kan！超似廣東話發音。' },
        { id: 'v10', jp: '電話', kana: 'でんわ', romaji: 'denwa', hk: '電話', bridge: '廣東話橋樑：din6 waa2 → den-wa！幾乎一聽就估到。' },
        { id: 'v11', jp: '図書館', kana: 'としょかん', romaji: 'toshokan', hk: '圖書館', bridge: '廣東話橋樑：tou4 syu1 gun2 → to-sho-kan！留意「図」=「圖」。' },
        { id: 'v12', jp: '準備', kana: 'じゅんび', romaji: 'junbi', hk: '準備', bridge: '廣東話橋樑：zeon2 bei6 → jun-bi！音讀同中古漢語同源。' },
        { id: 'v13', jp: '約束', kana: 'やくそく', romaji: 'yakusoku', hk: '約定', bridge: '廣東話橋樑：joek3 cuk1 → yaku-soku！保留咗入聲嘅韻尾結構。' },
        { id: 'v14', jp: '安心', kana: 'あんしん', romaji: 'anshin', hk: '安心／放心', bridge: '廣東話橋樑：on1 sam1 → an-shin！意思完全一樣。' },
        { id: 'v15', jp: '簡単', kana: 'かんたん', romaji: 'kantan', hk: '簡單', bridge: '廣東話橋樑：gaan2 daan1 → kan-tan！留意「単」=「單」。' },
        { id: 'v16', jp: '香港', kana: 'ホンコン', romaji: 'honkon', hk: '香港', bridge: '日文用片假名「ホンコン」讀，因為取自廣東話 Hong Kong 發音！' }
      ]
    },
    {
      id: 'travel-dining',
      title: '遊日必備：點餐與購物',
      subtitle: 'Dining & Shopping in Japan',
      level: 'N5 實用',
      items: [
        { id: 'v17', jp: 'これをください', kana: 'これをください', romaji: 'kore o kudasai', hk: '唔該我要呢個', bridge: '指住餐牌或貨品講就得！多過一件可加數量詞（ひとつ、ふたつ）。' },
        { id: 'v18', jp: 'いくらですか', kana: 'いくらですか', romaji: 'ikura desu ka', hk: '幾多錢呀？', bridge: '「これ、いくらですか？」= 呢個幾錢？' },
        { id: 'v19', jp: 'お会計', kana: 'おかいけい', romaji: 'okaikei', hk: '埋單／結帳', bridge: '舉手同店員講「お会計お願いします！」就係「唔該埋單」。' },
        { id: 'v20', jp: 'おすすめ', kana: 'おすすめ', romaji: 'osusume', hk: '推介／招牌菜', bridge: '問「おすすめは何ですか？」= 有咩推介呀？' },
        { id: 'v21', jp: '袋', kana: 'ふくろ', romaji: 'fukuro', hk: '膠袋', bridge: '便利店店員一定會問「袋はいりますか？」（要唔要膠袋？）。' },
        { id: 'v22', jp: '大丈夫です', kana: 'だいじょうぶです', romaji: 'daijoubu desu', hk: '唔緊要／唔使啦', bridge: '委婉拒絕膠袋或加熱時可以微笑講「大丈夫です」。' },
        { id: 'v23', jp: '美味しい', kana: 'おいしい', romaji: 'oishii', hk: '好好味', bridge: 'い形容詞，口語極常用！禮貌體係「美味しいです」。' },
        { id: 'v24', jp: 'クレジットカード', kana: 'くれじっとかーど', romaji: 'kurejitto kaado', hk: '信用卡', bridge: '外來語片假名：Credit Card。「カードでお願いします」= 唔該碌卡。' }
      ]
    },
    {
      id: 'transport',
      title: '交通、問路與數字',
      subtitle: 'Trains, Directions & Numbers',
      level: 'N5 實用',
      items: [
        { id: 'v25', jp: '駅', kana: 'えき', romaji: 'eki', hk: '車站（鐵路站）', bridge: '繁體字源係「驛」，日本所有地鐵/JR站都寫「駅」。' },
        { id: 'v26', jp: '電車', kana: 'でんしゃ', romaji: 'densha', hk: '列車／地鐵／火車', bridge: '唔好以為只係香港叮叮電車！日本 JR 同地鐵統稱「電車」。' },
        { id: 'v27', jp: '出口', kana: 'でぐち', romaji: 'deguchi', hk: '出口', bridge: '相反詞係「入口 (いりぐち)」。' },
        { id: 'v28', jp: 'まっすぐ', kana: 'まっすぐ', romaji: 'massugu', hk: '直行', bridge: '問路必聽：「まっすぐ行ってください」(請一直行)。' },
        { id: 'v29', jp: '右・左', kana: 'みぎ・ひだり', romaji: 'migi / hidari', hk: '右・左', bridge: '記法：右邊係「みぎ」(migi)，左邊係「ひだり」(hidari)。' },
        { id: 'v30', jp: '切符', kana: 'きっぷ', romaji: 'kippu', hk: '車飛／門票', bridge: '注意中間有促音「っ」，停頓半拍再爆出 pu！' },
        { id: 'v31', jp: '一・二・三・四・五', kana: 'いち・に・さん・よん・ご', romaji: 'ichi, ni, san, yon, go', hk: '1・2・3・4・5', bridge: '4 可以讀「よん」或「し」，日常多用「よん」避開同「死」同音。' },
        { id: 'v32', jp: 'どこですか', kana: 'どこですか', romaji: 'doko desu ka', hk: '喺邊度呀？', bridge: '「トイレはどこですか？」= 洗手間喺邊度呀？' }
      ]
    }
  ],

  // 2. HK Kanji False Friends (漢字陷阱 — 香港人最容易誤解嘅日文漢字!)
  kanjiFalseFriends: [
    { jp: '手紙', kana: 'てがみ', romaji: 'tegami', jpMeaning: '信件 (Letter)', hkTrap: '唔係「廁紙」！', detail: '廁紙日文係「トイレットペーパー」。寄信係「手紙を出す」。' },
    { jp: '勉強', kana: 'べんきょう', romaji: 'benkyou', jpMeaning: '學習／溫書 (Study)', hkTrap: '唔係「迫人／勉強」！', detail: '「日本語を勉強します」= 我學緊日文，絕對唔係唔情願！' },
    { jp: '大丈夫', kana: 'だいじょうぶ', romaji: 'daijoubu', jpMeaning: '冇問題／唔緊要 (It\'s OK)', hkTrap: '唔係「大丈夫／男子漢」！', detail: '跌親人哋問你「大丈夫ですか？」即係問你「有冇事呀？」。' },
    { jp: '娘', kana: 'むすめ', romaji: 'musume', jpMeaning: '女兒／囡囡 (Daughter)', hkTrap: '唔係「阿媽／娘親」！', detail: '阿媽係「お母さん (おかあさん)」，千萬唔好叫錯輩分！' },
    { jp: '湯', kana: 'ゆ', romaji: 'yu', jpMeaning: '熱水／澡堂浴池 (Hot water)', hkTrap: '唔係「廣東老火湯」！', detail: '飲嘅湯係「スープ」或者「味噌汁」。溫泉大浴場先會寫「男湯・女湯」。' },
    { jp: '無料', kana: 'むりょう', romaji: 'muryou', jpMeaning: '免費 (Free of charge)', hkTrap: '唔係「冇料到」！', detail: '相反係「有料 (ゆうりょう)」= 收費。香港人睇慣日文廣告應該好熟！' },
    { jp: '階段', kana: 'かいだん', romaji: 'kaidan', jpMeaning: '樓梯 (Stairs)', hkTrap: '唔係「某個階段」！', detail: '地鐵站見到「階段」箭咀，代表行樓梯（唔係扶手電梯）。' },
    { jp: '我慢', kana: 'がまん', romaji: 'gaman', jpMeaning: '忍耐／頂硬上 (Patience)', hkTrap: '唔係「我好慢」！', detail: '「ちょっと我慢して」= 忍一忍啦！' },
    { jp: '愛人', kana: 'あいじん', romaji: 'aijin', jpMeaning: '情婦／第三者 (Mistress)', hkTrap: '唔係「配偶／愛人」！', detail: '超級大陷阱！介紹自己伴侶要用「恋人 (こいびと)」或「妻・夫」。' },
    { jp: '邪魔', kana: 'じゃま', romaji: 'jama', jpMeaning: '打擾／阻住晒 (Bother / In the way)', hkTrap: '唔係「邪惡妖魔」！', detail: '去日本朋友屋企拜訪入屋時會講「お邪魔します」(打擾晒！)。' }
  ],

  // 3. Essential N5 Kanji for Writing Practice (with Traditional Chinese comparison)
  n5Kanji: [
    { char: '日', romaji: 'nichi / hi', onyomi: 'ニチ・ジツ', kunyomi: 'ひ・か', hk: '日／太陽／日子', strokes: 4, hkNote: '同繁體完全一樣！例：日本 (にほん)、日曜日 (にちようび)。' },
    { char: '月', romaji: 'getsu / tsuki', onyomi: 'ゲツ・ガツ', kunyomi: 'つき', hk: '月／月份', strokes: 4, hkNote: '同繁體一樣！例：一月 (いちがつ)、月曜日 (げつようび)。' },
    { char: '火', romaji: 'ka / hi', onyomi: 'カ', kunyomi: 'ひ', hk: '火', strokes: 4, hkNote: '例：火曜日 (かようび，星期二)、花火 (はなび，煙花)。' },
    { char: '水', romaji: 'sui / mizu', onyomi: 'スイ', kunyomi: 'みず', hk: '水', strokes: 4, hkNote: '餐廳叫凍水：「お水をください」(o-mizu o kudasai)。' },
    { char: '木', romaji: 'moku / ki', onyomi: 'モク・ボク', kunyomi: 'き', hk: '木／樹', strokes: 4, hkNote: '例：木曜日 (もくようび，星期四)。' },
    { char: '金', romaji: 'kin / kane', onyomi: 'キン', kunyomi: 'かね', hk: '金／錢', strokes: 8, hkNote: '例：お金 (おかね，錢)、金曜日 (きんようび，星期五)。' },
    { char: '土', romaji: 'do / tsuchi', onyomi: 'ド・ト', kunyomi: 'つち', hk: '土／泥土', strokes: 3, hkNote: '例：土曜日 (どようび，星期六)、お土産 (おみやげ，手信！)。' },
    { char: '人', romaji: 'jin / hito', onyomi: 'ジン・ニン', kunyomi: 'ひと', hk: '人', strokes: 2, hkNote: '香港人 = 香港人 (ホンコンじん)；一個人 = 一人 (ひとり)。' },
    { char: '山', romaji: 'san / yama', onyomi: 'サン', kunyomi: 'やま', hk: '山', strokes: 3, hkNote: '例：富士山 (ふじさん)、山手線 (やまのてせん)。' },
    { char: '川', romaji: 'sen / kawa', onyomi: 'セン', kunyomi: 'かわ', hk: '河流', strokes: 3, hkNote: '例：川 (かわ)。亦係片假名「ツ」和平假名「つ」嘅字源！' },
    { char: '口', romaji: 'kou / kuchi', onyomi: 'コウ', kunyomi: 'くち', hk: '口／出入口', strokes: 3, hkNote: '例：出口 (でぐち)、入口 (いりぐち)、北口 (きたぐち)。' },
    { char: '大', romaji: 'dai / oo', onyomi: 'ダイ・タイ', kunyomi: 'おお(きい)', hk: '大', strokes: 3, hkNote: '例：大きい (おおきい，大嘅)、大学 (だいがく)。' },
    { char: '小', romaji: 'shou / chii', onyomi: 'ショウ', kunyomi: 'ちい(さい)', hk: '小', strokes: 3, hkNote: '例：小さい (ちいさい，細嘅)、小学校 (しょうがっこう)。' },
    { char: '円', romaji: 'en', onyomi: 'エン', kunyomi: 'まる(い)', hk: '日圓／圓形', strokes: 4, hkNote: '對應繁體「圓」！日本價錢牌周圍都係，例：千円 (せんえん)。' },
    { char: '駅', romaji: 'eki', onyomi: 'エキ', kunyomi: '-', hk: '車站（繁體：驛）', strokes: 14, hkNote: '右邊簡化成「尺」，香港人最易認嘅日本新字體之一！' },
    { char: '食', romaji: 'shoku / ta', onyomi: 'ショク', kunyomi: 'た(べる)', hk: '食／飲食', strokes: 9, hkNote: '例：食べる (たべる，食)、食事 (しょくじ，用餐)。' },
    { char: '行', romaji: 'kou / i', onyomi: 'コウ・ギョウ', kunyomi: 'い(く)', hk: '去／行', strokes: 6, hkNote: '例：行く (いく，去)、銀行 (ぎんこう)、旅行 (りょこう)。' },
    { char: '見', romaji: 'ken / mi', onyomi: 'ケン', kunyomi: 'み(る)', hk: '睇／見', strokes: 7, hkNote: '例：見る (みる，睇)、意見 (いけん)。' }
  ],

  // 4. Graded Reading Passages (閱讀理解 — 附振り仮名、羅馬拼音、香港繁體翻譯及逐詞解析)
  readingPassages: [
    {
      id: 'read-1',
      title: '自我介紹：我係香港人',
      subtitle: 'Self-Introduction (N5 Unit 1)',
      level: '入門 ★☆☆',
      topic: '日常社交',
      sentences: [
        {
          jp: 'はじめまして。わたしは ホンコンじん です。',
          romaji: 'Hajimemashite. Watashi wa Honkon-jin desu.',
          hk: '初次見面。我係香港人。',
          tokens: [
            { text: 'はじめまして', furi: '', romaji: 'hajimemashite', hk: '初次見面', note: '首次見面必講開場白。' },
            { text: '。' },
            { text: '私', furi: 'わたし', romaji: 'watashi', hk: '我', note: '禮貌通用的「我」。' },
            { text: 'は', furi: '', romaji: 'wa', hk: '（主題助詞）', note: '標示句子主題，寫「は」讀「wa」。' },
            { text: '香港人', furi: 'ホンコンじん', romaji: 'Honkon-jin', hk: '香港人', note: '地方名 + 人 (じん) = 某地人。' },
            { text: 'です', furi: '', romaji: 'desu', hk: '係（禮貌句尾）', note: '相當於英文 is/am/are 嘅禮貌體。' },
            { text: '。' }
          ]
        },
        {
          jp: 'まいにち 日本語を べんきょう します。',
          romaji: 'Mainichi Nihongo o benkyou shimasu.',
          hk: '我每日都學習日文。',
          tokens: [
            { text: '毎日', furi: 'まいにち', romaji: 'mainichi', hk: '每日', note: '漢字同繁體一樣！' },
            { text: '日本語', furi: 'にほんご', romaji: 'Nihongo', hk: '日文／日本語', note: '國名 + 語 (ご) = 語言。' },
            { text: 'を', furi: '', romaji: 'o', hk: '（賓語助詞）', note: '連接動作對象，日文語序係「賓語 + 動詞」(SOV)。' },
            { text: '勉強', furi: 'べんきょう', romaji: 'benkyou', hk: '學習／溫書', note: '漢字陷阱：唔係勉強，係學習！' },
            { text: 'します', furi: '', romaji: 'shimasu', hk: '做（動詞禮貌體）', note: '名詞 + します 變動詞。' },
            { text: '。' }
          ]
        },
        {
          jp: 'にほんの ラーメンと すしが すき です。よろしく おねがいします。',
          romaji: 'Nihon no raamen to sushi ga suki desu. Yoroshiku onegaishimasu.',
          hk: '我鍾意日本嘅拉麵同壽司。請多多指教。',
          tokens: [
            { text: '日本', furi: 'にほん', romaji: 'Nihon', hk: '日本', note: '亦可讀 Nippon。' },
            { text: 'の', furi: '', romaji: 'no', hk: '嘅', note: '同廣東話「嘅」用法幾乎一樣！' },
            { text: 'ラーメン', furi: '', romaji: 'raamen', hk: '拉麵', note: '片假名外來語，長音「ー」要拉長一拍。' },
            { text: 'と', furi: '', romaji: 'to', hk: '同埋 (and)', note: '列舉名詞用助詞「と」。' },
            { text: '寿司', furi: 'すし', romaji: 'sushi', hk: '壽司', note: '亦常見平假名寫「すし」。' },
            { text: 'が', furi: '', romaji: 'ga', hk: '（對象助詞）', note: '「好き」(鍾意) 前面固定用助詞「が」。' },
            { text: '好き', furi: 'すき', romaji: 'suki', hk: '鍾意', note: 'な形容詞，好常用！' },
            { text: 'です', furi: '', romaji: 'desu', hk: '係', note: '禮貌句尾。' },
            { text: '。' },
            { text: 'よろしく お願いします', furi: 'よろしく おねがいします', romaji: 'yoroshiku onegaishimasu', hk: '請多多指教', note: '自我介紹結尾必備金句。' },
            { text: '。' }
          ]
        }
      ],
      questions: [
        {
          q: '呢位講者來自邊度？',
          options: ['東京', '香港', '大阪', '台北'],
          answer: 1,
          explain: '文中寫「私は香港人です」(我係香港人)。'
        },
        {
          q: '佢每日做緊咩事？',
          options: ['煮拉麵', '學日文', '去旅行', '睇戲'],
          answer: 1,
          explain: '「毎日日本語を勉強します」= 每日學日文。'
        },
        {
          q: '文中提到佢鍾意咩食物？',
          options: ['烏冬同天婦羅', '咖喱飯', '拉麵同壽司', '抹茶雪糕'],
          answer: 2,
          explain: '「ラーメンと寿司が好きです」= 鍾意拉麵同壽司。'
        }
      ]
    },
    {
      id: 'read-2',
      title: '東京拉麵店點餐',
      subtitle: 'Ordering at a Tokyo Ramen Shop',
      level: '初級 ★★☆',
      topic: '遊日飲食',
      sentences: [
        {
          jp: '店員：いらっしゃいませ！なんめいさま ですか。',
          romaji: 'Ten\'in: Irasshaimase! Nan-mei-sama desu ka.',
          hk: '店員：歡迎光臨！請問幾多位呀？',
          tokens: [
            { text: 'いらっしゃいませ', furi: '', romaji: 'irasshaimase', hk: '歡迎光臨', note: '入鋪頭一定聽到，客人唔使回覆。' },
            { text: '！' },
            { text: '何名様', furi: 'なんめいさま', romaji: 'nan-mei-sama', hk: '請問幾多位（敬語）', note: '「名様」係人數尊稱。' },
            { text: 'ですか', furi: '', romaji: 'desu ka', hk: '係嗎？', note: '句尾加「か」變疑問句。' },
            { text: '。' }
          ]
        },
        {
          jp: '客：ふたり です。すみません、おすすめは なん ですか。',
          romaji: 'Kyaku: Futari desu. Sumimasen, osusume wa nan desu ka.',
          hk: '客人：兩位。唔好意思，請問有咩推介呀？',
          tokens: [
            { text: '二人', furi: 'ふたり', romaji: 'futari', hk: '兩個人', note: '特別讀法：一人(ひとり)、二人(ふたり)、三人(さんにん)。' },
            { text: 'です', furi: '', romaji: 'desu', hk: '係', note: '禮貌句尾。' },
            { text: '。' },
            { text: 'すみません', furi: '', romaji: 'sumimasen', hk: '唔好意思', note: '向店員發問前加一句好有禮貌。' },
            { text: '、' },
            { text: 'おすすめ', furi: '', romaji: 'osusume', hk: '推介', note: '餐廳點餐極實用！' },
            { text: 'は', furi: '', romaji: 'wa', hk: '（主題助詞）', note: '讀 wa。' },
            { text: '何', furi: 'なん', romaji: 'nan', hk: '咩／什麼', note: '「何ですか」= 係咩呀？' },
            { text: 'ですか', furi: '', romaji: 'desu ka', hk: '嗎？', note: '疑問句尾。' },
            { text: '。' }
          ]
        },
        {
          jp: '店員：しおラーメンが とても おいしい ですよ。',
          romaji: 'Ten\'in: Shio raamen ga totemo oishii desu yo.',
          hk: '店員：鹽味拉麵好好味㗎！',
          tokens: [
            { text: '塩', furi: 'しお', romaji: 'shio', hk: '鹽味', note: '常見拉麵湯底：醤油(しょうゆ)、味噌(みそ)、塩(しお)、豚骨(とんこつ)。' },
            { text: 'ラーメン', furi: '', romaji: 'raamen', hk: '拉麵', note: '' },
            { text: 'が', furi: '', romaji: 'ga', hk: '（主語助詞）', note: '強調「鹽味拉麵」係主角。' },
            { text: 'とても', furi: '', romaji: 'totemo', hk: '非常／好', note: '程度副詞。' },
            { text: '美味しい', furi: 'おいしい', romaji: 'oishii', hk: '好味', note: 'い形容詞。' },
            { text: 'ですよ', furi: '', romaji: 'desu yo', hk: '㗎（告知語氣）', note: '「よ」表示同對方分享佢未知道嘅資訊。' },
            { text: '。' }
          ]
        },
        {
          jp: '客：じゃあ、しおラーメンを ふたつと おみずを ください。',
          romaji: 'Kyaku: Jaa, shio raamen o futatsu to omizu o kudasai.',
          hk: '客人：咁唔該要兩碗鹽味拉麵，同埋要水。',
          tokens: [
            { text: 'じゃあ', furi: '', romaji: 'jaa', hk: '咁／好啦', note: '口語連接詞。' },
            { text: '、' },
            { text: '塩ラーメン', furi: 'しおらーめん', romaji: 'shio raamen', hk: '鹽味拉麵', note: '' },
            { text: 'を', furi: '', romaji: 'o', hk: '（賓語助詞）', note: '' },
            { text: '二つ', furi: 'ふたつ', romaji: 'futatsu', hk: '兩個／兩份', note: '萬用點餐量詞：ひとつ(1)、ふたつ(2)、みっつ(3)。' },
            { text: 'と', furi: '', romaji: 'to', hk: '同埋', note: '' },
            { text: 'お水', furi: 'おみず', romaji: 'omizu', hk: '水（禮貌加お）', note: '日本餐廳通常供應免費冰水。' },
            { text: 'を', furi: '', romaji: 'o', hk: '（賓語助詞）', note: '' },
            { text: 'ください', furi: '', romaji: 'kudasai', hk: '請畀我', note: '點餐購物神句！' },
            { text: '。' }
          ]
        }
      ],
      questions: [
        {
          q: '客人有幾多位？',
          options: ['一位', '兩位', '三位', '四位'],
          answer: 1,
          explain: '客人答「二人 (ふたり) です」= 兩位。'
        },
        {
          q: '店員推介咗咩拉麵？',
          options: ['味噌拉麵', '醬油拉麵', '鹽味拉麵', '豚骨拉麵'],
          answer: 2,
          explain: '店員話「塩ラーメンがとても美味しいですよ」(鹽味拉麵好好味)。'
        },
        {
          q: '除咗拉麵，客人仲叫咗咩？',
          options: ['綠茶', '啤酒', '凍水', '餃子'],
          answer: 2,
          explain: '「お水をください」= 唔該畀水我。'
        }
      ]
    },
    {
      id: 'read-3',
      title: '新宿車站問路記',
      subtitle: 'Asking Directions at Shinjuku Station',
      level: '初級 ★★☆',
      topic: '交通出行',
      sentences: [
        {
          jp: 'すみません、しんじゅくえきの ひがしぐちは どこ ですか。',
          romaji: 'Sumimasen, Shinjuku-eki no Higashi-guchi wa doko desu ka.',
          hk: '唔好意思，請問新宿站東口喺邊度呀？',
          tokens: [
            { text: 'すみません', furi: '', romaji: 'sumimasen', hk: '唔好意思', note: '' },
            { text: '、' },
            { text: '新宿駅', furi: 'しんじゅくえき', romaji: 'Shinjuku-eki', hk: '新宿站', note: '東京最大型迷宮車站！' },
            { text: 'の', furi: '', romaji: 'no', hk: '嘅', note: '' },
            { text: '東口', furi: 'ひがしぐち', romaji: 'Higashi-guchi', hk: '東口', note: '東(ひがし)、西(にし)、南(みなみ)、北(きた)。' },
            { text: 'は', furi: '', romaji: 'wa', hk: '（主題助詞）', note: '' },
            { text: 'どこ', furi: '', romaji: 'doko', hk: '邊度', note: '地點疑問詞。' },
            { text: 'ですか', furi: '', romaji: 'desu ka', hk: '係嗎？', note: '' },
            { text: '。' }
          ]
        },
        {
          jp: 'この みちを まっすぐ いって、みぎに まがって ください。',
          romaji: 'Kono michi o massugu itte, migi ni magatte kudasai.',
          hk: '沿住呢條路一直行，然後轉右就係啦。',
          tokens: [
            { text: 'この', furi: '', romaji: 'kono', hk: '呢個／呢條', note: '後面接名詞：この道 = 呢條路。' },
            { text: '道', furi: 'みち', romaji: 'michi', hk: '路', note: '' },
            { text: 'を', furi: '', romaji: 'o', hk: '（經由助詞）', note: '移動動詞配「を」表示經過某路段。' },
            { text: 'まっすぐ', furi: '', romaji: 'massugu', hk: '一直／直行', note: '' },
            { text: '行って', furi: 'いって', romaji: 'itte', hk: '行（て形連接）', note: '「行く」嘅て形，用嚟連接下一個動作。' },
            { text: '、' },
            { text: '右', furi: 'みぎ', romaji: 'migi', hk: '右邊', note: '' },
            { text: 'に', furi: '', romaji: 'ni', hk: '向（方向助詞）', note: '' },
            { text: '曲がって', furi: 'まがって', romaji: 'magatte', hk: '轉彎', note: '「曲がる」嘅て形。' },
            { text: 'ください', furi: '', romaji: 'kudasai', hk: '請', note: 'て形 + ください = 請做某動作。' },
            { text: '。' }
          ]
        },
        {
          jp: 'かいだんの となり に おおきい エレベーターが あります。',
          romaji: 'Kaidan no tonari ni ookii erebeetaa ga arimasu.',
          hk: '樓梯隔離有一部大升降機。',
          tokens: [
            { text: '階段', furi: 'かいだん', romaji: 'kaidan', hk: '樓梯', note: '漢字陷阱：唔係階段，係樓梯！' },
            { text: 'の', furi: '', romaji: 'no', hk: '嘅', note: '' },
            { text: '隣', furi: 'となり', romaji: 'tonari', hk: '隔離／旁邊', note: '' },
            { text: 'に', furi: '', romaji: 'ni', hk: '喺（存在地點）', note: '地點 + に + あります = 某處有某物。' },
            { text: '大きい', furi: 'おおきい', romaji: 'ookii', hk: '大嘅', note: '' },
            { text: 'エレベーター', furi: '', romaji: 'erebeetaa', hk: '升降機 (Lift)', note: '扶手電梯係「エスカレーター」。' },
            { text: 'が', furi: '', romaji: 'ga', hk: '（主語助詞）', note: '' },
            { text: 'あります', furi: '', romaji: 'arimasu', hk: '有（無生命物件）', note: '人或動物要用「います」。' },
            { text: '。' }
          ]
        }
      ],
      questions: [
        {
          q: '提問者想搵新宿站嘅邊個出口？',
          options: ['西口', '南口', '東口', '北口'],
          answer: 2,
          explain: '「新宿駅の東口 (ひがしぐち) はどこですか」= 新宿站東口喺邊？'
        },
        {
          q: '直行之後要轉邊邊？',
          options: ['轉左', '轉右', '調頭', '落樓梯'],
          answer: 1,
          explain: '「右に曲がってください」= 請轉右。'
        },
        {
          q: '「階段の隣」即係咩嘅隔離？',
          options: ['廁所隔離', '樓梯隔離', '售票機隔離', '出口隔離'],
          answer: 1,
          explain: '日文「階段 (かいだん)」係指「樓梯」！'
        }
      ]
    },
    {
      id: 'read-4',
      title: '日本便利店夜宵購物',
      subtitle: 'Convenience Store Checkout',
      level: '進階初級 ★★★',
      topic: '日常購物',
      sentences: [
        {
          jp: 'よる じゅうじに コンビニへ いきました。',
          romaji: 'Yoru juuji ni konbini e ikimashita.',
          hk: '夜晚十點我去咗便利店。',
          tokens: [
            { text: '夜', furi: 'よる', romaji: 'yoru', hk: '夜晚', note: '' },
            { text: '十時', furi: 'じゅうじ', romaji: 'juuji', hk: '十點', note: '具體時間點後面加助詞「に」。' },
            { text: 'に', furi: '', romaji: 'ni', hk: '喺（時間點）', note: '' },
            { text: 'コンビニ', furi: '', romaji: 'konbini', hk: '便利店', note: 'Convenience store 嘅日式簡稱。' },
            { text: 'へ', furi: '', romaji: 'e', hk: '往／去（方向助詞）', note: '寫「へ」讀「e」！' },
            { text: '行きました', furi: 'いきました', romaji: 'ikimashita', hk: '去咗（過去式）', note: '〜ました 表示過去完成。' },
            { text: '。' }
          ]
        },
        {
          jp: 'おにぎりと あったかい おちゃを かいました。',
          romaji: 'Onigiri to attakai ocha o kaimashita.',
          hk: '買咗飯糰同暖笠笠嘅茶。',
          tokens: [
            { text: 'おにぎり', furi: '', romaji: 'onigiri', hk: '飯糰', note: '便利店必買！' },
            { text: 'と', furi: '', romaji: 'to', hk: '同埋', note: '' },
            { text: '温かい', furi: 'あったかい', romaji: 'attakai', hk: '暖嘅（口語音）', note: '標準書面音係 あたたかい，口語常講 あったかい。' },
            { text: 'お茶', furi: 'おちゃ', romaji: 'ocha', hk: '茶', note: '' },
            { text: 'を', furi: '', romaji: 'o', hk: '（賓語助詞）', note: '' },
            { text: '買いました', furi: 'かいました', romaji: 'kaimashita', hk: '買咗', note: '原形「買う (かう)」。' },
            { text: '。' }
          ]
        },
        {
          jp: 'ぜんぶで ごひゃくえん でした。カードで はらいました。',
          romaji: 'Zenbu de gohyaku-en deshita. Kaado de haraimashita.',
          hk: '夾埋一共 500 円。我用信用卡畀咗錢。',
          tokens: [
            { text: '全部で', furi: 'ぜんぶで', romaji: 'zenbu de', hk: '全部夾埋', note: '' },
            { text: '五百円', furi: 'ごひゃくえん', romaji: 'gohyaku-en', hk: '五百日圓', note: '百 = ひゃく；五百 = ごひゃく。' },
            { text: 'でした', furi: '', romaji: 'deshita', hk: '係（過去禮貌體）', note: 'です 嘅過去式。' },
            { text: '。' },
            { text: 'カード', furi: '', romaji: 'kaado', hk: '卡（信用卡/IC卡）', note: '' },
            { text: 'で', furi: '', romaji: 'de', hk: '用（工具／方式助詞）', note: '「現金で」= 用現金；「カードで」= 用卡。' },
            { text: '払いました', furi: 'はらいました', romaji: 'haraimashita', hk: '畀咗錢／支付了', note: '原形「払う (はらう)」。' },
            { text: '。' }
          ]
        }
      ],
      questions: [
        {
          q: '作者幾點去便利店？',
          options: ['朝早八點', '中午十二點', '夜晚十點', '凌晨兩點'],
          answer: 2,
          explain: '「夜十時にコンビニへ行きました」= 夜晚十點去咗便利店。'
        },
        {
          q: '一共用咗幾多日圓？',
          options: ['300 円', '500 円', '800 円', '1000 円'],
          answer: 1,
          explain: '「全部で五百円 (ごひゃくえん) でした」= 一共 500 円。'
        },
        {
          q: '佢用咩方法付款？',
          options: ['現金', '用卡 (Card)', '免錢', '八達通'],
          answer: 1,
          explain: '「カードで払いました」= 用卡畀咗錢。'
        }
      ]
    }
  ],

  // 5. Listening Exercises (聆聽訓練)
  listening: {
    // Minimal pairs & pronunciation distinctions tricky for Cantonese learners
    minimalPairs: [
      { id: 'mp1', target: 'おばさん', romaji: 'obasan', meaning: '阿姨／伯母（短音）', distractors: ['おばあさん', 'おじさん', 'おにいさん'], tip: '短音「ば」得一拍；「おばあさん」(婆婆) 有長音「ばあ」兩拍！' },
      { id: 'mp2', target: 'おばあさん', romaji: 'obaasan', meaning: '婆婆／祖母（長音）', distractors: ['おばさん', 'おかあさん', 'おねえさん'], tip: '聽清楚中間「ばあ」拖長一拍，千祈唔好叫錯人做婆婆！' },
      { id: 'mp3', target: 'きって', romaji: 'kitte', meaning: '郵票（有促音 っ）', distractors: ['きて', 'きいて', 'かって'], tip: '促音「っ」係停頓一拍嘅無聲空位：ki-(停)-te。' },
      { id: 'mp4', target: 'きて', romaji: 'kite', meaning: '過嚟／著衫（無促音）', distractors: ['きって', 'きいて', 'みせて'], tip: '直接連讀 ki-te，中間冇停頓。' },
      { id: 'mp5', target: 'つき', romaji: 'tsuki', meaning: '月亮 (tsu-ki)', distractors: ['すき', 'ちき', 'くき'], tip: '分辨「つ (tsu)」同「す (su)」：つ 起音有舌尖爆破感！' },
      { id: 'mp6', target: 'すき', romaji: 'suki', meaning: '鍾意 (su-ki)', distractors: ['つき', 'ゆき', 'えき'], tip: '「す」係順滑擦音，唔似「つ」咁有塞擦感。' },
      { id: 'mp7', target: 'びょういん', romaji: 'byouin', meaning: '醫院 (byou-in)', distractors: ['びよういん', 'びょうき', 'びじん'], tip: '經典長短音陷阱：病院 (byouin 4拍) vs 美容院 (biyouin 5拍)！' },
      { id: 'mp8', target: 'びよういん', romaji: 'biyouin', meaning: '髮型屋／美容院 (bi-you-in)', distractors: ['びょういん', 'よういん', 'びょうき'], tip: '前面「び」同「よ」係分開清晰讀出嚟嘅！' },
      { id: 'mp9', target: 'いぬ', romaji: 'inu', meaning: '狗 (i-nu)', distractors: ['いめ', 'いね', 'いる'], tip: '聽音同時記字形：「ぬ」同「め」好易睇錯。' },
      { id: 'mp10', target: 'ビル', romaji: 'biru', meaning: '大廈 (building)', distractors: ['ビール', 'バル', 'ベル'], tip: '短音「ビル」= 大廈；長音「ビール」= 啤酒！' },
      { id: 'mp11', target: 'ビール', romaji: 'biiru', meaning: '啤酒 (beer)', distractors: ['ビル', 'ボール', 'プール'], tip: '居酒屋必點！拉長「ビー」先係啤酒呀！' },
      { id: 'mp12', target: 'ちず', romaji: 'chizu', meaning: '地圖 (chi-zu)', distractors: ['チーズ', 'ちす', 'しず'], tip: '短音「ちず」= 地圖；長音「チーズ」= 芝士！' }
    ],

    // Sentence Tile Dictation (聽句子砌字磚)
    dictation: [
      {
        id: 'd1',
        audio: 'わたしは ホンコンじん です',
        display: '私は 香港人 です',
        romaji: 'Watashi wa Honkon-jin desu',
        hk: '我係香港人。',
        tiles: ['私は', '香港人', 'です'],
        extraTiles: ['日本', 'ます']
      },
      {
        id: 'd2',
        audio: 'これを ふたつ ください',
        display: 'これを 二つ ください',
        romaji: 'Kore o futatsu kudasai',
        hk: '唔該我要兩個呢個。',
        tiles: ['これを', '二つ', 'ください'],
        extraTiles: ['どこ', '三つ']
      },
      {
        id: 'd3',
        audio: 'トイレは どこ ですか',
        display: 'トイレは どこ ですか',
        romaji: 'Toire wa doko desu ka',
        hk: '洗手間喺邊度呀？',
        tiles: ['トイレは', 'どこ', 'ですか'],
        extraTiles: ['いくら', 'です']
      },
      {
        id: 'd4',
        audio: 'まいにち にほんごを べんきょう します',
        display: '毎日 日本語を 勉強 します',
        romaji: 'Mainichi Nihongo o benkyou shimasu',
        hk: '我每日學習日文。',
        tiles: ['毎日', '日本語を', '勉強', 'します'],
        extraTiles: ['食べます', '昨日']
      },
      {
        id: 'd5',
        audio: 'おかいけい おねがいします',
        display: 'お会計 お願いします',
        romaji: 'Okaikei onegaishimasu',
        hk: '唔該埋單！',
        tiles: ['お会計', 'お願いします'],
        extraTiles: ['すみません', 'ください']
      },
      {
        id: 'd6',
        audio: 'あした でんしゃで きょうとへ いきます',
        display: '明日 電車で 京都へ 行きます',
        romaji: 'Ashita densha de Kyouto e ikimasu',
        hk: '聽日我會搭火車去京都。',
        tiles: ['明日', '電車で', '京都へ', '行きます'],
        extraTiles: ['東京に', '食べます']
      }
    ],

    // Scenario Listening Dialogues
    dialogues: [
      {
        id: 'dlg1',
        title: '情景 1：咖啡店外賣',
        subtitle: 'At a Tokyo Café',
        lines: [
          { speaker: '店員', jp: 'いらっしゃいませ。ご注文はお決まりですか。', romaji: 'Irasshaimase. Go-chuumon wa okimari desu ka.', hk: '歡迎光臨。請問決定好點咩未呀？' },
          { speaker: '客人', jp: 'アイスコーヒーをひとつください。', romaji: 'Aisu koohii o hitotsu kudasai.', hk: '唔該要一杯凍咖啡。' },
          { speaker: '店員', jp: '店内でお召し上がりですか、お持ち帰りですか。', romaji: 'Tennai de omeshiagari desu ka, omochikaeri desu ka.', hk: '請問堂食定外賣呀？' },
          { speaker: '客人', jp: 'お持ち帰りでお願いします。', romaji: 'Omochikaeri de onegaishimasu.', hk: '唔該外賣。' },
          { speaker: '店員', jp: 'かしこまりました。450円になります。', romaji: 'Kashikomarimashita. Yonhyaku-gojuu-en ni narimasu.', hk: '明白。一共係 450 円。' }
        ],
        question: '客人叫咗咩飲品，同埋堂食定外賣？',
        options: [
          '熱咖啡・堂食',
          '凍咖啡・外賣',
          '熱抹茶・外賣',
          '凍紅茶・堂食'
        ],
        answer: 1,
        explain: '「アイスコーヒー」(凍咖啡) + 「お持ち帰り」(外賣)！日本咖啡店一定會問堂食 (店内) 定外賣 (持ち帰り)。'
      },
      {
        id: 'dlg2',
        title: '情景 2：酒店 Check-in',
        subtitle: 'Hotel Front Desk',
        lines: [
          { speaker: '職員', jp: 'こんばんは。チェックインですか。', romaji: 'Konbanwa. Chekkuin desu ka.', hk: '晚上好。請問係辦理入住嗎？' },
          { speaker: '客人', jp: 'はい、予約したウォンです。', romaji: 'Hai, yoyaku shita Won desu.', hk: '係呀，我係預約咗嘅黃先生／小姐。' },
          { speaker: '職員', jp: 'パスポートをお願いします。', romaji: 'Pasupooto o onegaishimasu.', hk: '請出示護照。' },
          { speaker: '客人', jp: 'はい、どうぞ。朝ごはんは何時からですか。', romaji: 'Hai, douzo. Asagohan wa nanji kara desu ka.', hk: '好，請。請問早餐由幾點開始呀？' },
          { speaker: '職員', jp: '朝7時から9時半までです。', romaji: 'Asa shichiji kara kujihan made desu.', hk: '朝早 7 點到 9 點半。' }
        ],
        question: '酒店早餐係幾點到幾點？',
        options: [
          '6:30 至 9:00',
          '7:00 至 9:30',
          '7:30 至 10:00',
          '8:00 至 10:30'
        ],
        answer: 1,
        explain: '「朝7時から9時半まで」= 朝早 7 點到 9 點半。'
      }
    ]
  },

  // 6. Oral / Speaking Studio (口說發音與情景角色扮演)
  oral: {
    shadowing: [
      {
        id: 's1',
        jp: 'おはようございます',
        kana: 'おはようございます',
        romaji: 'o-ha-yo-u go-za-i-ma-su',
        hk: '早晨！',
        accent: 'お [はようございま] す',
        hkPronunciationTip: '「う」唔係獨立讀 u，係將「よ」拉長變長音 yo-o；最後嘅「す」輕輕帶過似 s。'
      },
      {
        id: 's2',
        jp: 'すみません、これをください',
        kana: 'すみません、これをください',
        romaji: 'su-mi-ma-sen, ko-re o ku-da-sa-i',
        hk: '唔好意思，唔該我要呢個。',
        accent: 'すみま [せ] ん、こ [れをくださ] い',
        hkPronunciationTip: '「れ (re)」舌尖輕彈一下上顎，唔好讀成廣東話「咧」或捲舌 R。'
      },
      {
        id: 's3',
        jp: 'ありがとうございます',
        kana: 'ありがとうございます',
        romaji: 'a-ri-ga-to-u go-za-i-ma-su',
        hk: '多謝晒！',
        accent: 'あ [りが] とう ございま す',
        hkPronunciationTip: '音調喺「りが」升起再喺「とう」降落，自然有禮貌！'
      },
      {
        id: 's4',
        jp: 'トイレはどこですか',
        kana: 'といれはどこですか',
        romaji: 'to-i-re wa do-ko de-su ka',
        hk: '請問洗手間喺邊度？',
        accent: '[ト] イレは [ど] こですか',
        hkPronunciationTip: '疑問句尾「か」微微上揚；「ど」係清晰濁音 d，唔送氣。'
      },
      {
        id: 's5',
        jp: 'お会計お願いします',
        kana: 'おかいけいおねがいします',
        romaji: 'o-ka-i-ke-i o-ne-ga-i-shi-ma-su',
        hk: '唔該埋單！',
        accent: 'お [かいけい] お [ねがいしま] す',
        hkPronunciationTip: '留意「けい」讀成長音 ke-e；連貫自然讀出嚟就似本地人！'
      },
      {
        id: 's6',
        jp: '私は香港から来ました',
        kana: 'わたしはほんこんからきました',
        romaji: 'wa-ta-shi wa hon-kon ka-ra ki-ma-shi-ta',
        hk: '我係由香港過嚟嘅。',
        accent: 'わ [たしは ホ] ンコンから き [ま] した',
        hkPronunciationTip: '「来ました (kimashita)」中間嘅「し」會輕聲清化，聽起嚟似 ki-ma-sh-ta。'
      },
      {
        id: 's7',
        jp: '袋は大丈夫です',
        kana: 'ふくろはだいじょうぶです',
        romaji: 'fu-ku-ro wa da-i-jo-u-bu de-su',
        hk: '唔使膠袋啦，多謝。',
        accent: 'ふ [くろ] は だ [いじょ] うぶです',
        hkPronunciationTip: '「ふ (fu)」唔好咬下唇，雙唇微微張開輕輕吹氣就最純正！'
      },
      {
        id: 's8',
        jp: 'とても美味しいです',
        kana: 'とてもおいしいです',
        romaji: 'to-te-mo o-i-shi-i de-su',
        hk: '真係好好味！',
        accent: 'と [ても] お [いし] いです',
        hkPronunciationTip: '「おいしい」尾音兩個 i 要清楚拉長，讚美廚師必用！'
      }
    ],

    roleplays: [
      {
        id: 'rp-konbini',
        title: '角色扮演 1：日本便利店結帳',
        subtitle: 'Convenience Store Checkout',
        npcRole: '便利店店員',
        npcAvatar: '🏪',
        steps: [
          {
            npcJp: 'いらっしゃいませ！お弁当、温めますか？',
            npcRomaji: 'Irasshaimase! Obentou, atatamemasu ka?',
            npcHk: '歡迎光臨！請問個便當要唔要叮熱呀？',
            promptHk: '回覆店員：「係呀，唔該晒！」',
            expectedJp: 'はい、お願いします',
            expectedKana: 'はい、おねがいします',
            expectedRomaji: 'Hai, onegaishimasu',
            acceptedKeywords: ['はい', 'お願い', 'おねがい']
          },
          {
            npcJp: 'かしこまりました。レジ袋はご利用ですか？',
            npcRomaji: 'Kashikomarimashita. Reji-bukuro wa goriyou desu ka?',
            npcHk: '明白。請問需唔需要膠袋呀？',
            promptHk: '婉拒膠袋：「唔使啦，冇問題！」',
            expectedJp: '大丈夫です',
            expectedKana: 'だいじょうぶです',
            expectedRomaji: 'Daijoubu desu',
            acceptedKeywords: ['大丈夫', 'だいじょうぶ', 'いいえ', 'いりません']
          },
          {
            npcJp: '680円になります。お支払い方法はどうなさいますか？',
            npcRomaji: 'Roppyaku-hachijuu-en ni narimasu. Oshiharai houhou wa dou nasaimasu ka?',
            npcHk: '一共 680 円。請問想用咩方式付款？',
            promptHk: '話畀店員知：「唔該用卡（信用卡）！」',
            expectedJp: 'カードでお願いします',
            expectedKana: 'かーどでおねがいします',
            expectedRomaji: 'Kaado de onegaishimasu',
            acceptedKeywords: ['カード', 'かーど', 'お願い', 'おねがい', '現金']
          }
        ]
      },
      {
        id: 'rp-ramen',
        title: '角色扮演 2：居酒屋與餐廳點餐',
        subtitle: 'Ordering Food & Paying',
        npcRole: '餐廳店員',
        npcAvatar: '🍜',
        steps: [
          {
            npcJp: 'いらっしゃいませ！何名様ですか？',
            npcRomaji: 'Irasshaimase! Nan-mei-sama desu ka?',
            npcHk: '歡迎光臨！請問幾多位？',
            promptHk: '話畀店員知：「兩位！」（或一位 ひとりです）',
            expectedJp: '二人です',
            expectedKana: 'ふたりです',
            expectedRomaji: 'Futari desu',
            acceptedKeywords: ['二人', 'ふたり', '一人', 'ひとり', '2人', '1人']
          },
          {
            npcJp: 'お席へどうぞ。ご注文はお決まりですか？',
            npcRomaji: 'Oseki e douzo. Go-chuumon wa okimari desu ka?',
            npcHk: '請入座。請問決定好點咩未？',
            promptHk: '指住餐牌講：「唔該我要呢個！」',
            expectedJp: 'これをください',
            expectedKana: 'これをください',
            expectedRomaji: 'Kore o kudasai',
            acceptedKeywords: ['これ', 'ください', 'お願い', 'おねがい', 'ラーメン']
          },
          {
            npcJp: 'ごゆっくりどうぞ！（食完之後準備埋單...）',
            npcRomaji: 'Goyukkuri douzo!',
            npcHk: '請慢用！（而家食飽想叫店員埋單！）',
            promptHk: '叫店員：「唔好意思，唔該埋單！」',
            expectedJp: 'すみません、お会計お願いします',
            expectedKana: 'すみません、おかいけいおねがいします',
            expectedRomaji: 'Sumimasen, okaikei onegaishimasu',
            acceptedKeywords: ['会計', 'かいけい', 'チェック', 'お願い', 'おねがい', 'すみません']
          }
        ]
      }
    ]
  },

  // 7. Typing / Romaji IME Drills
  typingDrills: [
    { romaji: 'arigatou', kana: 'ありがとう', kanji: 'ありがとう', hk: '多謝' },
    { romaji: 'ohayou', kana: 'おはよう', kanji: 'おはよう', hk: '早晨' },
    { romaji: 'sumimasen', kana: 'すみません', kanji: 'すみません', hk: '唔好意思' },
    { romaji: 'nihongo', kana: 'にほんご', kanji: '日本語', hk: '日文' },
    { romaji: 'benkyou', kana: 'べんきょう', kanji: '勉強', hk: '學習／溫書' },
    { romaji: 'oishii', kana: 'おいしい', kanji: '美味しい', hk: '好好味' },
    { romaji: 'daijoubu', kana: 'だいじょうぶ', kanji: '大丈夫', hk: '冇問題／唔緊要' },
    { romaji: 'densha', kana: 'でんしゃ', kanji: '電車', hk: '鐵路／列車' },
    { romaji: 'kippu', kana: 'きっぷ', kanji: '切符', hk: '車飛（注意促音雙打 pp!）' },
    { romaji: 'kudasai', kana: 'ください', kanji: 'ください', hk: '請畀我' },
    { romaji: 'okaikei', kana: 'おかいけい', kanji: 'お会計', hk: '埋單' },
    { romaji: 'tegami', kana: 'てがみ', kanji: '手紙', hk: '信件（唔係廁紙！）' }
  ]
};
