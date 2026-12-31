// Gojūon (五十音) Data tailored for Hong Kong Traditional Chinese learners
// Includes Traditional Chinese origin (漢字字源), Cantonese hints, examples, and stroke info
window.NihongoApp = window.NihongoApp || {};

window.NihongoApp.KANA_DATA = {
  hiragana: [
    // a-row
    { char: 'あ', romaji: 'a', row: 'あ行', origin: '安', strokes: 3, hkTip: '字源係草書「安」，發音似廣東話「啊」(aa1)，嘴張大清晰。', example: { jp: 'あさ', kanji: '朝', meaning: '朝早' } },
    { char: 'い', romaji: 'i', row: 'あ行', origin: '以', strokes: 2, hkTip: '字源係「以」嘅左右兩筆，發音似廣東話「衣」(ji1)。', example: { jp: 'いぬ', kanji: '犬', meaning: '狗仔' } },
    { char: 'う', romaji: 'u', row: 'あ行', origin: '宇', strokes: 2, hkTip: '字源係「宇」寶蓋頭，注意日文 u 唔使嘟嘴，雙唇微微放鬆平放。', example: { jp: 'うみ', kanji: '海', meaning: '大海' } },
    { char: 'え', romaji: 'e', row: 'あ行', origin: '衣', strokes: 2, hkTip: '字源係「衣」，發音似廣東話「誒」(eh)，短促自然。', example: { jp: 'えき', kanji: '駅', meaning: '車站' } },
    { char: 'お', romaji: 'o', row: 'あ行', origin: '於', strokes: 3, hkTip: '字源係「於」，發音似廣東話「柯」(o1)，口型較圓。', example: { jp: 'おちゃ', kanji: 'お茶', meaning: '茶' } },
    // ka-row
    { char: 'か', romaji: 'ka', row: 'か行', origin: '加', strokes: 3, hkTip: '字源係「加」，右邊「口」變咗一點！音似「卡」。', example: { jp: 'かさ', kanji: '傘', meaning: '雨遮' } },
    { char: 'き', romaji: 'ki', row: 'か行', origin: '幾', strokes: 4, hkTip: '字源係「幾」，形狀似條鎖匙 (key)，音亦都係 ki！', example: { jp: 'きって', kanji: '切手', meaning: '郵票' } },
    { char: 'く', romaji: 'ku', row: 'か行', origin: '久', strokes: 1, hkTip: '字源係「久」，似張開嘅雀仔嘴，咕咕叫 (ku)。', example: { jp: 'くつ', kanji: '靴', meaning: '鞋' } },
    { char: 'け', romaji: 'ke', row: 'か行', origin: '計', strokes: 3, hkTip: '字源係「計」，左邊「言」變一豎，右邊似「十」。', example: { jp: 'けさ', kanji: '今朝', meaning: '今朝' } },
    { char: 'こ', romaji: 'ko', row: 'か行', origin: '己', strokes: 2, hkTip: '字源係「己」，簡化成上下兩條微彎橫線。', example: { jp: 'こども', kanji: '子供', meaning: '小朋友' } },
    // sa-row
    { char: 'さ', romaji: 'sa', row: 'さ行', origin: '左', strokes: 3, hkTip: '字源係「左」，同「き」相似但只有一橫。', example: { jp: 'さくら', kanji: '桜', meaning: '櫻花' } },
    { char: 'し', romaji: 'shi', row: 'さ行', origin: '之', strokes: 1, hkTip: '字源係「之」，似魚釣，發音似廣東話「詩」(si1) 再柔少少。', example: { jp: 'すし', kanji: '寿司', meaning: '壽司' } },
    { char: 'す', romaji: 'su', row: 'さ行', origin: '寸', strokes: 2, hkTip: '字源係「寸」，一橫落去打個圈，發音唔好嘟嘴，似輕輕讀「絲」。', example: { jp: 'すき', kanji: '好き', meaning: '鍾意' } },
    { char: 'せ', romaji: 'se', row: 'さ行', origin: '世', strokes: 3, hkTip: '字源係「世」，香港人一眼認出！廣東話「世」仲有少少似 se。', example: { jp: 'せんせい', kanji: '先生', meaning: '老師' } },
    { char: 'そ', romaji: 'so', row: 'さ行', origin: '曽', strokes: 1, hkTip: '字源係「曽」，一筆過寫 Z 再連個 C。', example: { jp: 'そら', kanji: '空', meaning: '天空' } },
    // ta-row
    { char: 'た', romaji: 'ta', row: 'た行', origin: '太', strokes: 4, hkTip: '字源係「太」，左邊「十」加右邊「こ」，睇落似英文 ta。', example: { jp: 'たべる', kanji: '食べる', meaning: '食嘢' } },
    { char: 'ち', romaji: 'chi', row: 'た行', origin: '知', strokes: 2, hkTip: '字源係「知」，似數字 5，發音似廣東話「黐」(ci1)。', example: { jp: 'ちず', kanji: '地図', meaning: '地圖' } },
    { char: 'つ', romaji: 'tsu', row: 'た行', origin: '川', strokes: 1, hkTip: '字源係「川」，港人易混淆發音：似廣東話「次」(ci3) 但唔好太送氣，舌尖頂上齒齦。', example: { jp: 'つき', kanji: '月', meaning: '月亮' } },
    { char: 'て', romaji: 'te', row: 'た行', origin: '天', strokes: 1, hkTip: '字源係「天」，一筆過寫出，似隻手 (te = 手)。', example: { jp: 'てがみ', kanji: '手紙', meaning: '信件 (唔係廁紙!)' } },
    { char: 'と', romaji: 'to', row: 'た行', origin: '止', strokes: 2, hkTip: '字源係「止」，兩筆交疊似腳趾公 (toe = to)。', example: { jp: 'ともだち', kanji: '友達', meaning: '朋友' } },
    // na-row
    { char: 'な', romaji: 'na', row: 'な行', origin: '奈', strokes: 4, hkTip: '字源係「奈」，左邊似「た」嘅左邊，右邊一點再打結。', example: { jp: 'なまえ', kanji: '名前', meaning: '名/姓名' } },
    { char: 'に', romaji: 'ni', row: 'な行', origin: '仁', strokes: 3, hkTip: '字源係「仁」，左邊企人邊加右邊「二」(日文二就讀 ni！)。', example: { jp: 'にほん', kanji: '日本', meaning: '日本' } },
    { char: 'ぬ', romaji: 'nu', row: 'な行', origin: '奴', strokes: 2, hkTip: '字源係「奴」，尾端有個細圈打結（同「め」分辨：ぬ有打結）。', example: { jp: 'いぬ', kanji: '犬', meaning: '狗' } },
    { char: 'ね', romaji: 'ne', row: 'な行', origin: '祢', strokes: 2, hkTip: '字源係「祢」，一豎再 Z 字打結，記得「ねこ」(貓) 就係佢！', example: { jp: 'ねこ', kanji: '猫', meaning: '貓咪' } },
    { char: 'の', romaji: 'no', row: 'な行', origin: '乃', strokes: 1, hkTip: '字源係「乃」，香港街頭最常見嘅日文字！意思等於廣東話「嘅」。', example: { jp: 'のむ', kanji: '飲む', meaning: '飲嘢' } },
    // ha-row
    { char: 'は', romaji: 'ha', row: 'は行', origin: '波', strokes: 3, hkTip: '字源係「波」，做助詞時會讀成「wa」！', example: { jp: 'はな', kanji: '花', meaning: '花' } },
    { char: 'ひ', romaji: 'hi', row: 'は行', origin: '比', strokes: 1, hkTip: '字源係「比」，一筆過似微笑嘴角「嘻嘻」(hi)。', example: { jp: 'ひと', kanji: '人', meaning: '人' } },
    { char: 'ふ', romaji: 'fu', row: 'は行', origin: '不', strokes: 4, hkTip: '字源係「不」，注意日文 fu 唔係咬下唇嘅英文 F，係雙唇輕輕吹氣似吹蠟燭。', example: { jp: 'ふゆ', kanji: '冬', meaning: '冬天' } },
    { char: 'へ', romaji: 'he', row: 'は行', origin: '部', strokes: 1, hkTip: '字源係「部」，一座小山丘，平假名片假名幾乎一樣！做助詞時讀 e。', example: { jp: 'へや', kanji: '部屋', meaning: '房間' } },
    { char: 'ほ', romaji: 'ho', row: 'は行', origin: '保', strokes: 4, hkTip: '字源係「保」，同「は」好似，但右邊係兩橫（戴咗頂帽）。', example: { jp: 'ほん', kanji: '本', meaning: '書' } },
    // ma-row
    { char: 'ま', romaji: 'ma', row: 'ま行', origin: '末', strokes: 3, hkTip: '字源係「末」，兩橫一豎再打結。', example: { jp: 'まち', kanji: '町', meaning: '小鎮/街道' } },
    { char: 'み', romaji: 'mi', row: 'ま行', origin: '美', strokes: 2, hkTip: '字源係「美」，似數字 21，廿一歲最美 (mi)。', example: { jp: 'みず', kanji: '水', meaning: '凍水' } },
    { char: 'む', romaji: 'mu', row: 'ま行', origin: '武', strokes: 3, hkTip: '字源係「武」，橫落打圈再向上勾，加多一點。', example: { jp: 'むずかしい', kanji: '難しい', meaning: '困難' } },
    { char: 'め', romaji: 'me', row: 'ま行', origin: '女', strokes: 2, hkTip: '字源係「女」，同「ぬ」好似但結尾無打結。', example: { jp: 'め', kanji: '目', meaning: '眼睛' } },
    { char: 'も', romaji: 'mo', row: 'ま行', origin: '毛', strokes: 3, hkTip: '字源係「毛」，仲保留晒「毛」字個形！香港人一秒記住。', example: { jp: 'もしもし', kanji: '', meaning: '喂（聽電話）' } },
    // ya-row
    { char: 'や', romaji: 'ya', row: 'や行', origin: '也', strokes: 3, hkTip: '字源係「也」，仲睇得出「也」字結構。', example: { jp: 'やま', kanji: '山', meaning: '山' } },
    { char: '', romaji: '', row: 'や行', empty: true },
    { char: 'ゆ', romaji: 'yu', row: 'や行', origin: '由', strokes: 2, hkTip: '字源係「由」，溫泉門口常見「ゆ」，代表熱水/浸浴！', example: { jp: 'ゆき', kanji: '雪', meaning: '雪' } },
    { char: '', romaji: '', row: 'や行', empty: true },
    { char: 'よ', romaji: 'yo', row: 'や行', origin: '与', strokes: 2, hkTip: '字源係「与」，一橫落豎打個結，句尾常加「よ」表語氣。', example: { jp: 'よる', kanji: '夜', meaning: '夜晚' } },
    // ra-row
    { char: 'ら', romaji: 'ra', row: 'ら行', origin: '良', strokes: 2, hkTip: '字源係「良」。注意日文 r 音唔係捲舌 R，係舌尖輕輕彈一下上顎（介乎 L 同 D 之間）。', example: { jp: 'らいねん', kanji: '来年', meaning: '出年' } },
    { char: 'り', romaji: 'ri', row: 'ら行', origin: '利', strokes: 2, hkTip: '字源係「利」嘅利刀旁，兩豎清晰易寫。', example: { jp: 'りんご', kanji: '林檎', meaning: '蘋果' } },
    { char: 'る', romaji: 'ru', row: 'ら行', origin: '留', strokes: 1, hkTip: '字源係「留」，似數字 3 尾端打個圈（同「ろ」分辨：る有圈留低）。', example: { jp: 'くるま', kanji: '車', meaning: '私家車' } },
    { char: 'れ', romaji: 're', row: 'ら行', origin: '礼', strokes: 2, hkTip: '字源係「礼」，一豎再 Z 字向右揚起（無打結，同「ね」分辨）。', example: { jp: 'れきし', kanji: '歴史', meaning: '歷史' } },
    { char: 'ろ', romaji: 'ro', row: 'ら行', origin: '呂', strokes: 1, hkTip: '字源係「呂」，似數字 3 但尾端冇打圈。', example: { jp: 'ろく', kanji: '六', meaning: '六' } },
    // wa-row
    { char: 'わ', romaji: 'wa', row: 'わ行', origin: '和', strokes: 2, hkTip: '字源係「和」，一豎加個大圓肚（同「れ」「ね」一齊對比記）。', example: { jp: 'わたし', kanji: '私', meaning: '我' } },
    { char: '', romaji: '', row: 'わ行', empty: true },
    { char: 'を', romaji: 'wo', row: 'わ行', origin: '遠', strokes: 3, hkTip: '字源係「遠」，現代幾乎只做賓語助詞，發音同「お」(o) 一樣。', example: { jp: 'みずをのむ', kanji: '水を飲む', meaning: '飲水' } },
    { char: '', romaji: '', row: 'わ行', empty: true },
    { char: 'ん', romaji: 'n', row: 'わ行', origin: '无', strokes: 1, hkTip: '字源係「无」，似英文手寫 h，係撥音鼻音，獨立佔一拍！', example: { jp: 'にほん', kanji: '日本', meaning: '日本' } }
  ],

  katakana: [
    // a-row
    { char: 'ア', romaji: 'a', row: 'ア行', origin: '阿', strokes: 2, hkTip: '取自「阿」嘅左偏旁「阝」，簡化兩筆。', example: { jp: 'アイス', kanji: '', meaning: '雪糕/冰 (ice)' } },
    { char: 'イ', romaji: 'i', row: 'ア行', origin: '伊', strokes: 2, hkTip: '取自「伊」嘅企人邊「亻」，一眼認得！', example: { jp: 'イングリッシュ', kanji: '', meaning: '英文' } },
    { char: 'ウ', romaji: 'u', row: 'ア行', origin: '宇', strokes: 3, hkTip: '取自「宇」嘅寶蓋頭「宀」。', example: { jp: 'ウール', kanji: '', meaning: '羊毛 (wool)' } },
    { char: 'エ', romaji: 'e', row: 'ア行', origin: '江', strokes: 3, hkTip: '取自「江」嘅右邊「工」。', example: { jp: 'エレベーター', kanji: '', meaning: '升降機 (elevator)' } },
    { char: 'オ', romaji: 'o', row: 'ア行', origin: '於', strokes: 3, hkTip: '取自「於」嘅左邊，似中文「才」字。', example: { jp: 'オレンジ', kanji: '', meaning: '橙 (orange)' } },
    // ka-row
    { char: 'カ', romaji: 'ka', row: 'カ行', origin: '加', strokes: 2, hkTip: '取自「加」嘅左邊「力」，同平假名「か」只係少咗一點！', example: { jp: 'カメラ', kanji: '', meaning: '相機 (camera)' } },
    { char: 'キ', romaji: 'ki', row: 'カ行', origin: '幾', strokes: 3, hkTip: '同平假名「き」上半部分一樣！', example: { jp: 'キッチン', kanji: '', meaning: '廚房 (kitchen)' } },
    { char: 'ク', romaji: 'ku', row: 'カ行', origin: '久', strokes: 2, hkTip: '取自「久」嘅上半部分。', example: { jp: 'クラス', kanji: '', meaning: '班級 (class)' } },
    { char: 'ケ', romaji: 'ke', row: 'カ行', origin: '介', strokes: 3, hkTip: '取自「介」字，似竹字頭一半。', example: { jp: 'ケーキ', kanji: '', meaning: '蛋糕 (cake)' } },
    { char: 'コ', romaji: 'ko', row: 'カ行', origin: '己', strokes: 2, hkTip: '取自「己」上面，似一個向右開口嘅方角 (corner)。', example: { jp: 'コーヒー', kanji: '', meaning: '咖啡 (coffee)' } },
    // sa-row
    { char: 'サ', romaji: 'sa', row: 'サ行', origin: '散', strokes: 3, hkTip: '取自「散」嘅草花頭「艹」。', example: { jp: 'サラダ', kanji: '', meaning: '沙律 (salad)' } },
    { char: 'シ', romaji: 'shi', row: 'サ行', origin: '之', strokes: 3, hkTip: '極易同「ツ」撈亂！記住：シ 兩點較橫、由下往上挑（似平假名 し 嘅方向）。', example: { jp: 'シャツ', kanji: '', meaning: '恤衫 (shirt)' } },
    { char: 'ス', romaji: 'su', row: 'サ行', origin: '須', strokes: 2, hkTip: '取自「須」嘅右下角。', example: { jp: 'スーパー', kanji: '', meaning: '超級市場' } },
    { char: 'セ', romaji: 'se', row: 'サ行', origin: '世', strokes: 2, hkTip: '取自「世」，同平假名「せ」一樣好認。', example: { jp: 'セーター', kanji: '', meaning: '冷衫 (sweater)' } },
    { char: 'ソ', romaji: 'so', row: 'サ行', origin: '曽', strokes: 2, hkTip: '極易同「ン」撈亂！記住：ソ 係一點加由上往下撇（似「曽」頂兩點）。', example: { jp: 'ソフト', kanji: '', meaning: '軟雪糕/軟件' } },
    // ta-row
    { char: 'タ', romaji: 'ta', row: 'タ行', origin: '多', strokes: 3, hkTip: '取自「多」字一半，即係「夕」字！', example: { jp: 'タクシー', kanji: '', meaning: '的士 (taxi)' } },
    { char: 'チ', romaji: 'chi', row: 'タ行', origin: '千', strokes: 3, hkTip: '取自「千」字，同繁體「千」幾乎一模一樣！', example: { jp: 'チーズ', kanji: '', meaning: '芝士 (cheese)' } },
    { char: 'ツ', romaji: 'tsu', row: 'タ行', origin: '川', strokes: 3, hkTip: '同「シ」對比：ツ 兩點偏企、第三筆由上往下撇（似「川」由上落）。', example: { jp: 'ツアー', kanji: '', meaning: '旅行團 (tour)' } },
    { char: 'テ', romaji: 'te', row: 'タ行', origin: '天', strokes: 3, hkTip: '取自「天」字變形，兩橫加一撇。', example: { jp: 'テスト', kanji: '', meaning: '測驗 (test)' } },
    { char: 'ト', romaji: 'to', row: 'タ行', origin: '止', strokes: 2, hkTip: '取自「止」字右邊，即係中文「卜」字！', example: { jp: 'トイレ', kanji: '', meaning: '洗手間 (toilet)' } },
    // na-row
    { char: 'ナ', romaji: 'na', row: 'ナ行', origin: '奈', strokes: 2, hkTip: '取自「奈」字上兩筆，似一把十字小刀。', example: { jp: 'ナイフ', kanji: '', meaning: '餐刀 (knife)' } },
    { char: 'ニ', romaji: 'ni', row: 'ナ行', origin: '仁', strokes: 2, hkTip: '取自「仁」右邊「二」，又係讀 ni！', example: { jp: 'ニュース', kanji: '', meaning: '新聞 (news)' } },
    { char: 'ヌ', romaji: 'nu', row: 'ナ行', origin: '奴', strokes: 2, hkTip: '取自「奴」嘅右邊「又」。', example: { jp: 'ヌードル', kanji: '', meaning: '麵條 (noodle)' } },
    { char: 'ネ', romaji: 'ne', row: 'ナ行', origin: '祢', strokes: 4, hkTip: '取自「祢」嘅示字旁「礻」。', example: { jp: 'ネクタイ', kanji: '', meaning: '領呔 (necktie)' } },
    { char: 'ノ', romaji: 'no', row: 'ナ行', origin: '乃', strokes: 1, hkTip: '取自「乃」嘅第一筆，簡潔一撇！', example: { jp: 'ノート', kanji: '', meaning: '筆記簿 (note)' } },
    // ha-row
    { char: 'ハ', romaji: 'ha', row: 'ハ行', origin: '八', strokes: 2, hkTip: '取自「八」字，簡直一模一樣！', example: { jp: 'ハンバーガー', kanji: '', meaning: '漢堡包' } },
    { char: 'ヒ', romaji: 'hi', row: 'ハ行', origin: '比', strokes: 2, hkTip: '取自「比」字一半「匕」。', example: { jp: 'ヒント', kanji: '', meaning: '提示 (hint)' } },
    { char: 'フ', romaji: 'fu', row: 'ハ行', origin: '不', strokes: 1, hkTip: '取自「不」嘅左上輪廓，一筆搞掂。', example: { jp: 'フルーツ', kanji: '', meaning: '生果 (fruits)' } },
    { char: 'ヘ', romaji: 'he', row: 'ハ行', origin: '部', strokes: 1, hkTip: '同平假名「へ」一樣，只係起筆角位尖少少。', example: { jp: 'ヘリコプター', kanji: '', meaning: '直升機' } },
    { char: 'ホ', romaji: 'ho', row: 'ハ行', origin: '保', strokes: 4, hkTip: '取自「保」右下嘅「木」。', example: { jp: 'ホテル', kanji: '', meaning: '酒店 (hotel)' } },
    // ma-row
    { char: 'マ', romaji: 'ma', row: 'マ行', origin: '末', strokes: 2, hkTip: '取自「末」草書演變。', example: { jp: 'マンゴー', kanji: '', meaning: '芒果 (mango)' } },
    { char: 'ミ', romaji: 'mi', row: 'マ行', origin: '三', strokes: 3, hkTip: '取自「三」，三條斜斜橫線！', example: { jp: 'ミルク', kanji: '', meaning: '牛奶 (milk)' } },
    { char: 'ム', romaji: 'mu', row: 'マ行', origin: '牟', strokes: 2, hkTip: '取自「牟」嘅上半「厶」。', example: { jp: 'ムード', kanji: '', meaning: '氣氛 (mood)' } },
    { char: 'メ', romaji: 'me', row: 'マ行', origin: '女', strokes: 2, hkTip: '取自「女」嘅交叉筆畫。', example: { jp: 'メニュー', kanji: '', meaning: '餐牌 (menu)' } },
    { char: 'モ', romaji: 'mo', row: 'マ行', origin: '毛', strokes: 3, hkTip: '同平假名「も」一樣源自「毛」，寫成直角版本。', example: { jp: 'モノレール', kanji: '', meaning: '單軌列車' } },
    // ya-row
    { char: 'ヤ', romaji: 'ya', row: 'ヤ行', origin: '也', strokes: 2, hkTip: '取自「也」，同平假名「や」好似但無果一點。', example: { jp: 'ヤクルト', kanji: '', meaning: '益力多' } },
    { char: '', romaji: '', row: 'ヤ行', empty: true },
    { char: 'ユ', romaji: 'yu', row: 'ヤ行', origin: '由', strokes: 2, hkTip: '取自「由」嘅輪廓，記住「ユニクロ」(UNIQLO)！', example: { jp: 'ユニクロ', kanji: '', meaning: 'UNIQLO' } },
    { char: '', romaji: '', row: 'ヤ行', empty: true },
    { char: 'ヨ', romaji: 'yo', row: 'ヤ行', origin: '與', strokes: 3, hkTip: '取自「與」嘅局部，似倒轉嘅 E。', example: { jp: 'ヨーグルト', kanji: '', meaning: '乳酪 (yogurt)' } },
    // ra-row
    { char: 'ラ', romaji: 'ra', row: 'ラ行', origin: '良', strokes: 2, hkTip: '記住港人最愛嘅「ラーメン」(拉麵) 第一個字！', example: { jp: 'ラーメン', kanji: '', meaning: '拉麵' } },
    { char: 'リ', romaji: 'ri', row: 'ラ行', origin: '利', strokes: 2, hkTip: '同平假名「り」一樣源自「利」嘅利刀旁。', example: { jp: 'リスト', kanji: '', meaning: '清單 (list)' } },
    { char: 'ル', romaji: 'ru', row: 'ラ行', origin: '流', strokes: 2, hkTip: '取自「流」右下角兩筆，左撇右勾。', example: { jp: 'ルール', kanji: '', meaning: '規則 (rule)' } },
    { char: 'レ', romaji: 're', row: 'ラ行', origin: '礼', strokes: 1, hkTip: '取自「礼」右邊一勾，似個剔號 ✓。', example: { jp: 'レストラン', kanji: '', meaning: '餐廳 (restaurant)' } },
    { char: 'ロ', romaji: 'ro', row: 'ラ行', origin: '呂', strokes: 3, hkTip: '取自「呂」嘅其中一個「口」字！', example: { jp: 'ロビー', kanji: '', meaning: '酒店大堂 (lobby)' } },
    // wa-row
    { char: 'ワ', romaji: 'wa', row: 'ワ行', origin: '和', strokes: 2, hkTip: '似「ウ」但頭頂冇點，記住「ワイン」(紅酒)。', example: { jp: 'ワイン', kanji: '', meaning: '葡萄酒 (wine)' } },
    { char: '', romaji: '', row: 'ワ行', empty: true },
    { char: 'ヲ', romaji: 'wo', row: 'ワ行', origin: '乎', strokes: 3, hkTip: '片假名版本嘅「を」，日常極少出現。', example: { jp: 'ヲタク', kanji: '', meaning: '御宅族 (舊寫法)' } },
    { char: '', romaji: '', row: 'ワ行', empty: true },
    { char: 'ン', romaji: 'n', row: 'ワ行', origin: '尓', strokes: 2, hkTip: '同「ソ」對比：ン 一點偏橫，第二筆由下往上挑（記住「ラーメン」尾字）！', example: { jp: 'パン', kanji: '', meaning: '麵包' } }
  ],

  dakuten: [
    { char: 'が', kata: 'ガ', romaji: 'ga', base: 'か', type: '濁音' },
    { char: 'ぎ', kata: 'ギ', romaji: 'gi', base: 'き', type: '濁音' },
    { char: 'ぐ', kata: 'グ', romaji: 'gu', base: 'く', type: '濁音' },
    { char: 'げ', kata: 'ゲ', romaji: 'ge', base: 'け', type: '濁音' },
    { char: 'ご', kata: 'ゴ', romaji: 'go', base: 'こ', type: '濁音' },
    { char: 'ざ', kata: 'ザ', romaji: 'za', base: 'さ', type: '濁音' },
    { char: 'じ', kata: 'ジ', romaji: 'ji', base: 'し', type: '濁音' },
    { char: 'ず', kata: 'ズ', romaji: 'zu', base: 'す', type: '濁音' },
    { char: 'ぜ', kata: 'ゼ', romaji: 'ze', base: 'せ', type: '濁音' },
    { char: 'ぞ', kata: 'ゾ', romaji: 'zo', base: 'そ', type: '濁音' },
    { char: 'だ', kata: 'ダ', romaji: 'da', base: 'た', type: '濁音' },
    { char: 'ぢ', kata: 'ヂ', romaji: 'ji', base: 'ち', type: '濁音' },
    { char: 'づ', kata: 'ヅ', romaji: 'zu', base: 'つ', type: '濁音' },
    { char: 'で', kata: 'デ', romaji: 'de', base: 'て', type: '濁音' },
    { char: 'ど', kata: 'ド', romaji: 'do', base: 'と', type: '濁音' },
    { char: 'ば', kata: 'バ', romaji: 'ba', base: 'は', type: '濁音' },
    { char: 'び', kata: 'ビ', romaji: 'bi', base: 'ひ', type: '濁音' },
    { char: 'ぶ', kata: 'ブ', romaji: 'bu', base: 'ふ', type: '濁音' },
    { char: 'べ', kata: 'ベ', romaji: 'be', base: 'へ', type: '濁音' },
    { char: 'ぼ', kata: 'ボ', romaji: 'bo', base: 'ほ', type: '濁音' },
    { char: 'ぱ', kata: 'パ', romaji: 'pa', base: 'は', type: '半濁音' },
    { char: 'ぴ', kata: 'ピ', romaji: 'pi', base: 'ひ', type: '半濁音' },
    { char: 'ぷ', kata: 'プ', romaji: 'pu', base: 'ふ', type: '半濁音' },
    { char: 'ぺ', kata: 'ペ', romaji: 'pe', base: 'へ', type: '半濁音' },
    { char: 'ぽ', kata: 'ポ', romaji: 'po', base: 'ほ', type: '半濁音' }
  ]
};
