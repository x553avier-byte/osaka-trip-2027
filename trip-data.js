// =============================================================================
// 🗺️ 2027 關西家族冒險手冊 — 獨立設定與行程資料檔 (trip-data.js)
// =============================================================================
// 💡 以後討論修改行程、增減天數、調整分組、改飯店或新增成員，
//    都只需要修改這個檔案，完全不會影響主程式 (index.html) 或酒館引擎 (tavern.js)！
// =============================================================================

window.TRIP_CONFIG = {
  // 1. 旅程基本資訊
  tripTitle: "2027 關西家族冒險手冊｜1/21 - 1/27",
  tripSubtitle: "2027/1/21 - 1/27",
  tripStartDate: "2027-01-21T00:00:00+08:00",
  tripYear: "2027",
  jpyToTwd: 0.215,
  criticalCheckIds: ["c1", "c2", "c3", "c5", "c6"],

  // 2. 🔥 跨裝置多人即時連線設定 (Firebase Realtime Database)
  firebaseConfig: {
    apiKey: "AIzaSyAuap2NHMM2cdFvezvcD7rjYusuomjMQCg",
    authDomain: "osaka-trip-2027-4279b.firebaseapp.com",
    databaseURL: "https://osaka-trip-2027-4279b-default-rtdb.asia-southeast1.firebasedatabase.app",
    projectId: "osaka-trip-2027-4279b",
    storageBucket: "osaka-trip-2027-4279b.firebasestorage.app",
    messagingSenderId: "914880571912",
    appId: "1:914880571912:web:668c775ac609fcf9fb7fbd",
    measurementId: "G-61RBNPM9C7"
  },

  // 3. 👥 13 位家族成員資料（7 位大阪遠征團 ＋ 6 位台灣本營應援團）
  //    💡 要新增成員：複製其中一筆並修改 id、name、avatar/sprite/sheet，再於下方 tavernSpots 補站位即可。
  members: [
    {
      id: "yenting",
      name: "劉晏廷",
      en: "LIU YENTING",
      role: "勇者領隊",
      isCaptain: true,
      inOsakaTrip: true,
      avatar: "avatars/yenting.jpg?v=19",
      sprite: "sprites/yenting.gif",
      sheet: "sheets/yenting_4x4.png",
      quote: "「指南針與地圖都校準完畢，全隊出發攻略關西冬日副本！」",
      flightGo: "1/21 華航 CI176 (15:25 高雄 ➔ 19:10 關西)",
      flightBack: "1/27 華航 CI157 (12:45 ➔ 桃園 T2｜可託運 2 件 23kg)",
      day4Group: "自由彈性支援組（12:15 梅田會合）",
      day5Group: "🎢 日本環球影城 USJ（快通 5：10:50 保證進瑪利歐＋咚奇剛礦車）",
      day6Group: "🏺 看土偶／埴輪專線（堺市博物館＆百舌鳥八幡宮）"
    },
    {
      id: "chinghua",
      name: "劉慶華",
      en: "LIU CHINGHUA",
      role: "達摩武士",
      isCaptain: false,
      inOsakaTrip: true,
      avatar: "avatars/chinghua.jpg?v=19",
      sprite: "sprites/chinghua.gif",
      sheet: "sheets/chinghua_4x4.png",
      quote: "「勝尾寺的滿滿達摩、京都嵐山三千院與岸和田城，就交給我這位武士來探路吧！」",
      flightGo: "1/21 華航 CI176 (15:25 高雄 ➔ 19:10 關西)",
      flightBack: "1/27 華航 CI167 (11:45 ➔ 高雄)",
      day4Group: "🔴 勝尾寺滿滿達摩不倒翁專線（08:15 難波搭紅線往箕面萱野）",
      day5Group: "⛩️ Klook 京都嵐山＆貴船神社＆三千院小團一日遊（08:00 7-ELEVEN 大阪日本橋站東店集合｜憑證 KLK4978515444）",
      day6Group: "🏯 岸和田城＆岸城神社散步（臨空城搭南海電鐵 11 分鐘直達）"
    },
    {
      id: "naichi",
      name: "郭乃綺",
      en: "LIUKUO NAICHI",
      role: "購物狂戰士",
      isCaptain: false,
      inOsakaTrip: true,
      avatar: "avatars/naichi.jpg?v=19",
      sprite: "sprites/naichi.gif",
      sheet: "sheets/naichi_4x4.png",
      quote: "「偵測到前方高能藥妝與 Outlet 戰利品，戰鬥鏡片已鎖定目標！」",
      flightGo: "1/21 華航 CI176 (15:25 高雄 ➔ 19:10 關西)",
      flightBack: "1/27 華航 CI167 (11:45 ➔ 高雄)",
      day4Group: "🟡 輕鬆早餐 ➔ 12:15 梅田百貨會合",
      day5Group: "🎢 日本環球影城 USJ（快通 5：10:50 保證進瑪利歐＋咚奇剛礦車）",
      day6Group: "🛍️ 臨空城 Outlet ＆ 藥妝採買組"
    },
    {
      id: "tingyin",
      name: "郭亭吟",
      en: "KUO TINGYIN",
      role: "美食獵人",
      isCaptain: false,
      inOsakaTrip: true,
      avatar: "avatars/tingyin.jpg?v=19",
      sprite: "sprites/tingyin.gif",
      sheet: "sheets/tingyin_4x4.png",
      quote: "「從黑門市場烤干貝到伏見鰻魚飯，關西美食通通收入冒險圖鑑！」",
      flightGo: "1/21 華航 CI176 (15:25 高雄 ➔ 19:10 關西)",
      flightBack: "1/27 華航 CI167 (11:45 ➔ 高雄)",
      day4Group: "🟡 輕鬆早餐 ➔ 12:15 梅田百貨會合",
      day5Group: "🎢 日本環球影城 USJ（快通 5：10:50 保證進瑪利歐＋咚奇剛礦車）",
      day6Group: "🛍️ 臨空城 Outlet ＆ 藥妝採買組"
    },
    {
      id: "qinyan",
      name: "郭芩言",
      en: "KUO QINYAN",
      role: "千手觀音",
      isCaptain: false,
      inOsakaTrip: true,
      avatar: "avatars/qinyan.jpg?v=19",
      sprite: "sprites/qinyan.gif",
      sheet: "sheets/qinyan_4x4.png",
      quote: "「箭袋已滿、步調從容，這趟關西之旅也要優雅地滿載而歸！」",
      flightGo: "1/21 華航 CI176 (15:25 高雄 ➔ 19:10 關西)",
      flightBack: "1/27 華航 CI167 (11:45 ➔ 高雄)",
      day4Group: "🟡 輕鬆早餐 ➔ 12:15 梅田百貨會合",
      day5Group: "🎢 日本環球影城 USJ（快通 5：10:50 保證進瑪利歐＋咚奇剛礦車）",
      day6Group: "🛍️ 臨空城 Outlet ＆ 藥妝採買組"
    },
    {
      id: "qianyi",
      name: "郭粁邑",
      en: "KUO QIANYI",
      role: "吉伊卡哇騎士",
      isCaptain: false,
      inOsakaTrip: true,
      avatar: "avatars/qianyi.jpg?v=19",
      sprite: "sprites/qianyi.gif",
      sheet: "sheets/qianyi_4x4.png",
      quote: "「戴上吉伊卡哇髮夾與幸運藥水，錦市場迷你蜂蜜蛋糕我來了！」",
      flightGo: "1/21 華航 CI176 (15:25 高雄 ➔ 19:10 關西)",
      flightBack: "1/27 華航 CI167 (11:45 ➔ 高雄)",
      day4Group: "🟡 京都錦市場「ちいかわベビーカステラ」迷你蜂蜜蛋糕（09:05 出發，全店無現金支付！）",
      day5Group: "🎢 日本環球影城 USJ（快通 5：10:50 保證進瑪利歐＋咚奇剛礦車）",
      day6Group: "🛍️ 臨空城 Outlet ／ 🏺 土偶專線自由選"
    },
    {
      id: "chanchi",
      name: "郭粁圻",
      en: "KUO CHANCHI",
      role: "三麗鷗戰士",
      isCaptain: false,
      inOsakaTrip: true,
      avatar: "avatars/chanchi.jpg?v=19",
      sprite: "sprites/chanchi.gif",
      sheet: "sheets/chanchi_4x4.png",
      quote: "「背好冒險背包與凱蒂貓髮夾，出發收集最可愛的大阪戰利品！」",
      flightGo: "1/21 華航 CI176 (15:25 高雄 ➔ 19:10 關西)",
      flightBack: "1/27 華航 CI167 (11:45 ➔ 高雄)",
      day4Group: "🟡 京都錦市場「ちいかわベビーカステラ」迷你蜂蜜蛋糕（09:05 出發，全店無現金支付！）",
      day5Group: "🎢 日本環球影城 USJ（快通 5：10:50 保證進瑪利歐＋咚奇剛礦車）",
      day6Group: "🛍️ 臨空城 Outlet ／ 🏺 土偶專線自由選"
    },
    // --- 台灣本營應援團（6 位：無大阪行，但可瀏覽全員行程、定位與戰利品＆登記代購願望！） ---
    {
      id: "yanyi",
      name: "劉晏伊",
      en: "LIU YANYI",
      role: "留守軍師",
      isCaptain: false,
      inOsakaTrip: false,
      avatar: "avatars/yanyi.jpg?v=19",
      sprite: "sprites/yanyi.gif",
      sheet: "sheets/yanyi_4x4.png",
      quote: "「在台灣本營幫大家遠端應援！大阪的行程、定位與戰利品我都會隨時關注喔～」",
      flightGo: "本次未隨行大阪（台灣本營遠端應援）",
      flightBack: "歡迎使用寶箱許願伴手禮清單！",
      day4Group: "",
      day6Group: ""
    },
    {
      id: "beichen",
      name: "郭倍辰",
      en: "KUO BEICHEN",
      role: "本營應援長",
      isCaptain: false,
      inOsakaTrip: false,
      avatar: "avatars/beichen.jpg?v=19",
      sprite: "sprites/beichen.gif",
      sheet: "sheets/beichen_4x4.png",
      quote: "「雖然這次沒去大阪，但在酒館隨時追蹤你們的冒險動態，記得多買伴手禮回來！」",
      flightGo: "本次未隨行大阪（台灣本營遠端應援）",
      flightBack: "歡迎使用寶箱許願伴手禮清單！",
      day4Group: "",
      day6Group: ""
    },
    {
      id: "hongzhong",
      name: "陳鴻忠",
      en: "CHEN HONGZHONG",
      role: "港灣領航員",
      isCaptain: false,
      inOsakaTrip: false,
      avatar: "avatars/hongzhong.jpg",
      sprite: "sprites/hongzhong.gif",
      sheet: "sheets/hongzhong_4x4.png",
      quote: "「在高雄港灣遠端守候大家！祝關西遠征隊一路順風、平安滿載而歸！」",
      flightGo: "本次未隨行大阪（台灣本營遠端應援）",
      flightBack: "歡迎使用寶箱許願伴手禮清單！",
      day4Group: "",
      day6Group: ""
    },
    {
      id: "anghsien",
      name: "郭昂憲",
      en: "KUO ANGHSIEN",
      role: "機甲工匠",
      isCaptain: false,
      inOsakaTrip: false,
      avatar: "avatars/anghsien.jpg",
      sprite: "sprites/anghsien.gif",
      sheet: "sheets/anghsien_4x4.png",
      quote: "「工坊裝備都檢修完畢！大家在大阪盡情玩樂，後勤支援就交給本營吧！」",
      flightGo: "本次未隨行大阪（台灣本營遠端應援）",
      flightBack: "歡迎使用寶箱許願伴手禮清單！",
      day4Group: "",
      day6Group: ""
    },
    {
      id: "yiping",
      name: "陳依萍",
      en: "CHEN YIPING",
      role: "花田守護者",
      isCaptain: false,
      inOsakaTrip: false,
      avatar: "avatars/yiping.jpg",
      sprite: "sprites/yiping.gif",
      sheet: "sheets/yiping_4x4.png",
      quote: "「一月關西很冷要記得多穿點保暖喔！每天都會來酒館看看大家的冒險動態～」",
      flightGo: "本次未隨行大阪（台灣本營遠端應援）",
      flightBack: "歡迎使用寶箱許願伴手禮清單！",
      day4Group: "",
      day6Group: ""
    },
    {
      id: "jiahao",
      name: "吳家豪",
      en: "WU JIAHAO",
      role: "夜市美食家",
      isCaptain: false,
      inOsakaTrip: false,
      avatar: "avatars/jiahao.jpg",
      sprite: "sprites/jiahao.gif",
      sheet: "sheets/jiahao_4x4.png",
      quote: "「道頓堀跟黑門市場記得多拍點美食照回來，我在酒館隨時幫大家加油打氣！」",
      flightGo: "本次未隨行大阪（台灣本營遠端應援）",
      flightBack: "歡迎使用寶箱許願伴手禮清單！",
      day4Group: "",
      day6Group: ""
    }
  ],

  // 4. 🍺 3D 公會大酒館內每位成員的初始站位
  tavernSpots: {
    yenting:   { x:   0.0, z:  0.8, dir: "down" },
    chinghua:  { x: -10.5, z: -2.4, dir: "right" },
    naichi:    { x:  -4.2, z: -1.8, dir: "down" },
    tingyin:   { x: -10.2, z:  2.0, dir: "right" },
    qinyan:    { x:   0.0, z:  8.4, dir: "up" },
    qianyi:    { x:   4.2, z: -1.6, dir: "down" },
    chanchi:   { x:  11.4, z: -5.2, dir: "left" },
    yanyi:     { x:  -2.4, z: -6.6, dir: "down" },
    beichen:   { x:  11.8, z:  3.8, dir: "left" },
    hongzhong: { x:   3.4, z: -6.8, dir: "down" },
    anghsien:  { x:  -4.6, z:  8.2, dir: "up" },
    yiping:    { x:   4.8, z:  8.0, dir: "up" },
    jiahao:    { x:  12.6, z: -0.6, dir: "left" }
  },

  // 5. 🎒 預設隨身行李檢查清單
  defaultChecklist: [
    { id: "c1", text: "🛂 有效護照（確認效期大於 6 個月）", done: false },
    { id: "c2", text: "📱 Visit Japan Web 入境＆退稅 QR Code 截圖", done: false },
    { id: "c3", text: "💳 退稅綁定信用卡 ＋ 海外高回饋實體卡", done: false },
    { id: "c4", text: "💴 日圓現鈔（神社御守、市場小吃、寄物櫃用）", done: false },
    { id: "c5", text: "📶 日本 eSIM / 實體網卡（已確認開通方式）", done: false },
    { id: "c6", text: "🔋 行動電源 ＋ 充電線（⚠️ 務必放隨身手提，禁託運！）", done: false },
    { id: "c7", text: "🧥 1月關西防風保暖外套、圍巾、暖暖包", done: false },
    { id: "c8", text: "👟 好走的運動鞋（每天平均走 1.5 萬步）", done: false },
    { id: "c9", text: "💊 個人常備藥、腸胃藥、OK繃", done: false },
    { id: "c10", text: "🛍️ 摺疊購物袋（日本塑膠袋要收費）", done: false }
  ],

  // 6. 📅 7 天每日冒險行程與必帶裝備（討論改行程直接編輯這裡！）
  itineraryDays: [
    {
      day: 1,
      date: "1/21 (四)",
      episodeTag: "EP1｜冒險者公會・大阪討伐令",
      title: "高雄出發 ➔ 關西機場 ➔ 入住日本橋",
      hotel: "日本橋 ASOBO 公寓（〒556-0005 日本橋 3-1-17）",
      items: ["🛂 護照", "📱 Visit Japan Web QR Code", "✈️ 華航 CI176 登機證", "💳 ICOCA / 西瓜卡"],
      photo: "avatars/day1_group.jpg?v=19",
      photoCaption: "🎬 《2027 大阪家族旅遊劇場版》7 位勇者標準定裝大合照！",
      events: [
        { time: "12:25 - 12:55", desc: "高雄小港機場 (KHH 國際航廈 I) 華航櫃檯報到託運（每人 1 件 23kg）" },
        { time: "15:25 ➔ 19:10", desc: "搭乘中華航空 CI176 直飛大阪關西機場 (KIX 第 1 航廈)" },
        { time: "20:05 / 20:35", desc: "搭南海電鐵（特急 Rapi:t 或空港急行）至「南海難波站」，南口步行 7 分鐘" },
        { time: "21:15 - 21:30", desc: "入住 ASOBO OSAKA Nipponbashi 公寓，附近超市買隔天早餐與草莓" }
      ]
    },
    {
      day: 2,
      date: "1/22 (五)",
      episodeTag: "EP2–EP3｜難波神社與道頓堀激戰",
      title: "八阪神社 ➔ 黑門市場 ➔ 魔物獵人 ➔ 寶可夢 DX",
      hotel: "日本橋 ASOBO 公寓",
      items: ["🛂 護照（滿 ¥5,500 退稅用）", "💴 日圓現金（黑門市場小吃）", "📱 魔物獵人餐廳訂位紀錄", "🛍️ 環保購物袋"],
      events: [
        { time: "10:00 - 11:00", desc: "難波八阪神社（巨型獅子殿拍照，步行約 13 分鐘）" },
        { time: "11:15 - 12:15", desc: "黑門市場散步嚐鮮（烤干貝、海膽、水果，留肚子給午餐）" },
        { time: "12:30 - 14:00", desc: "🍖 午餐：魔物獵人餐廳「モンハン酒場 WEST」（道頓堀 Pasela 4F，限時 90 分）" },
        { time: "14:15 - 16:45", desc: "道頓堀 ➔ 心齋橋筋 ➔ 大丸心齋橋 9F「寶可夢中心 DX」＆ Jump Shop" },
        { time: "17:15 - 20:00", desc: "🎮 日本橋動漫電器街（Animate、壽屋、駿河屋 20:00 打烊先逛！）" },
        { time: "20:00 - 22:30", desc: "晚餐 ＆ 日本橋夾娃娃（GiGO / Taito Station / Namco）" }
      ]
    },
    {
      day: 3,
      date: "1/23 (六)",
      episodeTag: "EP4｜京都奈良百鬼行・若草山燒山祭",
      title: "京都奈良包車一日遊・若草山燒山祭 🎆（09:00 出發｜已買妥 Klook 10人座包車）",
      hotel: "日本橋 ASOBO 公寓",
      items: ["🚐 Klook 包車憑證 KLK6832233516", "🍱 土井活鰻 11:30 訂位(4人+3人)", "💴 超時費現金 ¥10,000（¥5,000/h × 2h 付司機）", "🧥 最強保暖衣物＋暖暖包（晚上奈良極冷）", "🔋 行動電源"],
      events: [
        { time: "09:00", desc: "🚐 大阪日本橋 ASOBO 公寓門口專車出發（Klook 訂單 FGX082651｜10 人座京都＋奈良方案，已含過路費＆停車費）" },
        { time: "10:00 - 11:20", desc: "⛩️ 伏見稻荷大社（千本鳥居、參道旁有吉伊卡哇本舖伏見店）" },
        { time: "11:30 - 12:30", desc: "🍱 午餐：炭焼鰻 土井活鰻（✅ 7 人已訂妥！從神社步行 4 分鐘｜4名 PL797230739034037 ＋ 3名 PL797230859341037｜12:30 上車）" },
        { time: "12:55 - 14:35", desc: "🏯 清水寺（茶碗坂或高台寺下車減少爬坡）" },
        { time: "15:10 - 15:55", desc: "🌟 金閣寺（鹿苑寺）" },
        { time: "17:05 - 19:30", desc: "🎆 奈良若草山燒山祭（18:15 煙火、18:30 點火！交管需步行 25 分至春日野園地）" },
        { time: "19:30 - 20:45", desc: "🚗 專車返抵大阪日本橋 ASOBO 公寓門口（超過 10 小時部分以 ¥5,000/小時現金付給司機，預計 2 小時共 ¥10,000）" }
      ]
    },
    {
      day: 4,
      date: "1/24 (日)",
      episodeTag: "EP5｜勝尾寺達摩・錦市場與戰術整備",
      title: "早鳥分頭行動（勝尾寺達摩 ／ 京都吉伊卡哇蛋糕）➔ 12:15 梅田百貨會合",
      hotel: "日本橋 ASOBO 公寓",
      useBranch: "day4Group",
      items: ["💳 ICOCA（儲值至少 ¥2,000）", "💳 信用卡/Apple Pay（錦市場吉伊卡哇全店無現金！）", "🛂 護照（梅田百貨退稅）"],
      splitGroups: [
        {
          id: "d4-a",
          name: "🔴 A線｜勝尾寺祈勝達摩不倒翁專線",
          badge: "免換地鐵紅線直達",
          color: "#ff7b86",
          bg: "rgba(230, 57, 70, 0.14)",
          memberIds: ["chinghua"],
          summary: "08:15 難波搭紅線一班到底至「箕面萱野站」轉 30 號直達巴士，12:10 回梅田會合",
          steps: [
            { time: "08:15", desc: "「難波站」進站搭<b>紅色御堂筋線（往箕面萱野方向）</b>，一班車坐到底（33 分鐘，<b>完全免換線</b>），在終點站<b>「箕面萱野站」</b>下車" },
            { time: "09:00", desc: "出站到 1 樓巴士總站<b>「8 號乘車處」</b>（有往勝尾寺中文指標），搭<b>阪急巴士 30 號直達車</b>（21 分鐘直達門口，⚠️ <b>車上不收現金，上下車刷 ICOCA 或信用卡 ¥800</b>）" },
            { time: "09:30 - 11:10", desc: "⛩️ 參拜<b>勝尾寺 (Katsuo-ji)</b>：拍滿山滿谷達摩不倒翁、買達摩御守、蓋六處紀念章" },
            { time: "11:15 ➔ 12:10", desc: "搭巴士回「箕面萱野站」➔ 搭同一條<b>紅色御堂筋線</b>往南直達<b>「梅田站」</b>（24 分鐘免轉車）與家人會合！" }
          ]
        },
        {
          id: "d4-b",
          name: "🟡 B線｜京都錦市場《吉伊卡哇》迷你蜂蜜蛋糕二號店",
          badge: "⚠️ 全店無現金支付",
          color: "#ffd166",
          bg: "rgba(245, 196, 81, 0.14)",
          memberIds: ["qianyi", "chanchi"],
          summary: "09:05 日本橋出發 ➔ 10:30「ちいかわベビーカステラ 京都錦店」第一批進店 ➔ 12:13 阪急特急直達梅田",
          steps: [
            { time: "09:05 ➔ 10:08", desc: "公寓出門走至「日本橋站」搭 09:15 <b>地鐵堺筋線</b>至「淡路站」（16 分）➔ 同月台換乘<b>阪急京都線「特急」（往京都河原町）</b>，10:08 抵終點<b>「京都河原町站」</b>" },
            { time: "10:15 - 11:25", desc: "🥞 出站步行 3 分鐘至錦市場內<b>「ちいかわベビーカステラ 京都錦店」</b>（京都市中京區鍛冶屋町 205，10:30 開門，<b>僅收信用卡/ICOCA/電子支付</b>），可順逛四條河原町 Kiddy Land 3F 吉伊卡哇專賣店" },
            { time: "11:30 ➔ 12:13", desc: "從「京都河原町站」搭<b>阪急京都線「特急」（往大阪梅田）</b>，<b>0 轉車 43 分鐘直達終點「大阪梅田站」</b>與家人會合！" }
          ]
        },
        {
          id: "d4-c",
          name: "🟢 C線｜睡飽悠閒早餐 ＆ 自由支援組",
          badge: "11:30 搭紅線 9 分鐘抵梅田",
          color: "#6ee7b7",
          bg: "rgba(34, 197, 94, 0.14)",
          memberIds: ["yenting", "naichi", "tingyin", "qinyan"],
          summary: "10:00 睡飽起床吃早餐（或自由陪同 A/B 線），11:30 從難波搭紅線 4 站直達梅田會合",
          steps: [
            { time: "09:30 - 11:15", desc: "睡飽起床，在公寓或日本橋/難波周邊悠閒吃早餐（領隊劉晏廷可彈性支援 A 線或 B 線）" },
            { time: "11:30 ➔ 11:45", desc: "從「難波站」搭<b>紅色御堂筋線（往箕面萱野/新大阪方向）</b>坐 4 站（僅 9 分鐘）直達<b>「梅田站」</b>" },
            { time: "12:15", desc: "🤝 與勝尾寺組、京都吉伊卡哇組於梅田會合吃午餐！" }
          ]
        }
      ],
      events: [
        { time: "08:15 / 09:05", desc: "🔀 早鳥分三路出發（點擊上方「分頭路線模式」可一鍵對照 A/B/C 三組詳細搭車時間！）" },
        { time: "12:15 - 13:45", desc: "🤝 全員於「大阪梅田站」會合吃午餐（LUCUA / 大丸梅田 / 阪急百貨美食街）" },
        { time: "13:45 - 16:45", desc: "🛍️ 梅田百貨輕鬆逛：大丸梅田 13F（寶可夢中心＋Nintendo OSAKA 任天堂旗艦店＋航海王＋CAPCOM）、阪急 B1 伴手禮" }
      ]
    },
    {
      day: 5,
      date: "1/25 (一)",
      episodeTag: "EP6｜USJ 環球影城終極決戰 × 嵐山秘境",
      title: "分頭行動：A組 6 人日本環球影城 (USJ 快通 5) ／ B組 劉慶華京都嵐山＆貴船＆三千院小團！",
      hotel: "日本橋 ASOBO 公寓",
      useBranch: "day5Group",
      items: ["🎟️ A組：USJ 一日門票＋快通 5 QR Code (6人)", "⛩️ B組劉慶華：Klook 憑證 KLK4978515444＋三千院門票現金 ¥700", "🔋 滿電行動電源", "⏰ 11:45 / 12:45 華航線上報到提醒"],
      splitGroups: [
        {
          id: "d5-a",
          name: "🎢 A組｜日本環球影城 USJ 暢玩組（6 人・快速通關 5：礦車＆賽車）",
          badge: "10:50 保證進瑪利歐",
          color: "#5eeaff",
          bg: "rgba(56, 232, 255, 0.13)",
          memberIds: ["yenting", "naichi", "tingyin", "qinyan", "qianyi", "chanchi"],
          summary: "07:45 與劉慶華一起出門（免搭首班車！）➔ 08:40 哈利波特 ➔ 10:50 瑪利歐賽車 ➔ 11:20 咚奇剛礦車 ➔ 下午飛天翼龍/柯南 4-D",
          steps: [
            { time: "07:45 ➔ 08:15", desc: "「近鐵日本橋站」搭阪神難波線至「西九條站」（11 分）➔ 轉 JR 夢咲線抵「環球影城站」（5 分）" },
            { time: "08:40 - 10:40", desc: "🪄 <b>【快通・不限時段】</b>先去哈利波特魔法世界拍霍格華茲城堡、刷快通玩<b>「哈利波特禁忌之旅™」</b>" },
            { time: "⏰ 10:50 - 11:50", desc: "🏰 <b>【快通・保證入園】</b>準時從水管入口刷快通進入<b>「超級任天堂世界™」</b>" },
            { time: "⏰ 10:50 - 11:20", desc: "🏎️ <b>【快通・指定時段】瑪利歐賽車：庫巴的挑戰書™</b>" },
            { time: "⏰ 11:20 - 11:50", desc: "🦍 <b>【快通・指定時段】咚奇剛的瘋狂礦車™</b> ➔ 玩完在任天堂園區拍照＆吃午餐" },
            { time: "13:30 - 16:30", desc: "🦖 <b>【快通二選一 B】飛天翼龍 / 侏羅紀乘船遊</b> ＋ 🕵️ <b>【快通二選一 A】名偵探柯南 4-D 現場表演 / 太空幻想列車</b>" }
          ]
        },
        {
          id: "d5-b",
          name: "⛩️ B組｜京都嵐山 ＆ 貴船神社 ＆ 三千院小團一日遊（中文司兼導）",
          badge: "Klook HUJ524510 已出票",
          color: "#fdba74",
          bg: "rgba(249, 115, 22, 0.14)",
          memberIds: ["chinghua"],
          summary: "08:00 於「7-ELEVEN 大阪日本橋站東店」（公寓走 8~10 分）集合出發 ➔ 三千院、貴船神社、嵐山竹林渡月橋 ➔ 18:00 返回大阪日本橋",
          steps: [
            { time: "07:45 ➔ 08:00", desc: "📍 <b>集合報到</b>：從日本橋公寓沿堺筋往北步行 8~10 分鐘至<b>「7-ELEVEN 大阪日本橋站東店」</b>（〒542-0073 大阪市中央区日本橋 1-4-12），出示憑證 <code>KLK4978515444</code> 上 9 人座中文司導廂型車！" },
            { time: "上午第 1 站", desc: "🍁 <b>大原・三千院（停留約 1 小時）</b>：欣賞冬日古寺與地藏庭園（⚠️ <b>不含門票</b>，現場現金自付約 ¥700）" },
            { time: "上午第 2 站", desc: "🏮 <b>貴船神社（停留約 1 小時）</b>：免費入場，必拍紅燈籠石階參道與水占卜" },
            { time: "下午第 3 站", desc: "🎋 <b>嵐山・嵐山竹林小徑・渡月橋（停留約 2 小時）</b>：免費入場漫步竹林與渡月橋，並於嵐山老街自理午餐" },
            { time: "下午第 4 站", desc: "🚂 <b>嵯峨野觀光小火車區（停留約 50 分鐘）</b>：不含小火車票（⚠️ 1 月冬季小火車為年度保養運休期，依司導現場安排參觀）" },
            { time: "18:00 ➔ 18:15", desc: "🚐 返抵<b>「7-ELEVEN 大阪日本橋站東店」</b>下車（或與司機協調下車點），走 8~10 分鐘回日本橋公寓與 USJ 家人會合吃晚餐！" }
          ]
        }
      ],
      events: [
        { time: "07:45", desc: "🤝 全員一起從日本橋公寓出門！劉慶華往北走 8~10 分鐘到 7-ELEVEN 集合搭 08:00 小團；USJ 6 人進近鐵日本橋站搭車！" },
        { time: "08:00 - 17:00", desc: "🔀 兩路暢玩（詳細時程請看上方「分頭路線對照面板」：A組 USJ 快通 5 ／ B組 劉慶華京都嵐山三千院小團）" },
        { time: "11:45 / 12:45", desc: "📌 【重要】用手機辦理 1/27 華航回程線上網路報到（11:45 高雄組 CI167 ／ 12:45 桃園組 CI157）" },
        { time: "18:00 - 18:30", desc: "🤝 全員 7 人於日本橋公寓會合，晚上一起吃晚餐休息！" }
      ]
    },
    {
      day: 6,
      date: "1/26 (二)",
      episodeTag: "EP6 後日談｜臨空城海景溫泉與古墳探險",
      title: "退房早午餐 ➔ 臨空城飯店放行李 ➔ 三路分頭解散 ➔ 海景溫泉",
      hotel: "臨空城 海茵娜溫泉度假村（〒598-0048）",
      useBranch: "day6Group",
      items: ["🧳 全部大件行李（10:00 退房）", "💴 ¥800 零錢/ICOCA（南海難波站寄物櫃）", "🛂 護照（Outlet/藥妝退稅）", "♨️ 換洗衣物（晚上泡泉州溫泉）"],
      splitGroups: [
        {
          id: "d6-a",
          name: "🏺 A線｜看土偶／埴輪 (Haniwa) 專線：仁德天皇陵・堺市博物館・百舌鳥八幡宮",
          badge: "週二正常開館",
          color: "#ffd166",
          bg: "rgba(245, 196, 81, 0.14)",
          memberIds: ["yenting", "qianyi", "chanchi"],
          summary: "12:35 臨空城搭 JR 關空快速至百舌鳥站 ➔ 看古墳出土陶土偶、買土偶杯布丁、抽陶土偶御神籤",
          steps: [
            { time: "12:35 ➔ 13:10", desc: "於「臨空城站」進 JR 閘門，搭 <b>JR 關空快速（往天王寺/京橋方向）</b>直達「三國之丘站」（31 分鐘）➔ 同月台轉 JR 阪和線普通車 1 站（2 分鐘）至<b>「百舌鳥站 (Mozu)」</b>" },
            { time: "13:15 - 15:15", desc: "🏺 <b>堺市博物館 ＆ 百舌鳥古墳群遊客中心</b>：欣賞世界遺產仁德天皇陵出土的<b>陶土偶（埴輪 Haniwa）</b>，並在遊客中心買超萌伴手禮<b>「土偶杯布丁（はにわぷりん，陶器土偶杯可帶回家！）」</b>" },
            { time: "15:25 - 16:35", desc: "⛩️ 散步 10 分鐘至<b>「百舌鳥八幡宮」</b>：抽超人氣<b>「陶土偶御神籤（はにわみくじ）」</b>與土偶刺繡御朱印！（備案：或搭 JR 25 分鐘至「信太山站」逛大阪府立彌生文化博物館）" },
            { time: "16:45 ➔ 17:25", desc: "從「百舌鳥站」搭 1 站回「三國之丘站」，轉乘 <b>JR 關空快速</b>直達「臨空城站」回飯店會合！" }
          ]
        },
        {
          id: "d6-b",
          name: "🏯 B線｜免轉車古城與千年神社散步：岸城神社 ＆ 岸和田城",
          badge: "免轉車 3 站 11 分鐘",
          color: "#ff7b86",
          bg: "rgba(230, 57, 70, 0.14)",
          memberIds: ["chinghua"],
          summary: "12:35 臨空城站搭南海空港急行「完全不轉車 3 站（11 分鐘）」直達岸和田站，逛千年岸城神社與岸和田城",
          steps: [
            { time: "12:35 ➔ 12:46", desc: "從「臨空城站」搭<b>南海電鐵「空港急行」（往難波方向）</b>，<b>完全不用轉車，只坐 3 站（11 分鐘）</b>在<b>「岸和田站 (Kishiwada)」</b>下車" },
            { time: "13:00 - 16:15", desc: "🏯 出站沿平緩商店街散步 10 分鐘，參拜歷史悠久的<b>「岸城神社」</b>與壯麗的<b>「岸和田城（八陣之庭國指定名勝）」</b>，清幽好走！（或搭 2 站 8 分鐘至「貝塚站」逛感田神社）" },
            { time: "16:30 ➔ 16:41", desc: "從「岸和田站」搭<b>南海空港急行（往關西機場方向）</b>坐 3 站（11 分鐘）直達「臨空城站」回飯店！" }
          ]
        },
        {
          id: "d6-c",
          name: "🛍️ C線｜臨空城 Outlet ＆ 藥妝 ＆ 唐吉訶德大採買組",
          badge: "步行即達免搭車",
          color: "#5eeaff",
          bg: "rgba(56, 232, 255, 0.13)",
          memberIds: ["naichi", "tingyin", "qinyan"],
          summary: "飯店放完行李直接開逛臨空城 Outlet（含松本清）、SEACLE 商場（Cocokara Fine）、唐吉訶德與 TRIAL 24h 超市",
          steps: [
            { time: "12:40 - 16:00", desc: "🛍️ <b>臨空城プレミアム・アウトレット (Rinku Premium Outlets)</b>：超過 250 間品牌折扣，園區內亦有<b>松本清藥妝店</b>可免稅採買" },
            { time: "16:00 - 17:30", desc: "💊 <b>Rinku Pleasure Town SEACLE 商場</b>（與臨空城站連通）：逛 <b>Cocokara Fine 藥妝</b>、大創 DAISO、童裝與伴手禮" },
            { time: "17:30 後", desc: "回海茵娜度假村領房卡，晚餐後可步行 5 分鐘逛<b>唐吉訶德臨空店</b>（開到 01:00）與隔壁 <b>TRIAL 24h 超級大超市</b>" }
          ]
        }
      ],
      events: [
        { time: "09:50 - 10:00", desc: "ASOBO 日本橋公寓退房 ➔ 走 7 分鐘到南海難波站寄放行李" },
        { time: "10:10 - 11:25", desc: "☕ 全員難波早午餐（丸福珈琲店 / 星乃珈琲店 / Komeda's）" },
        { time: "11:35 - 12:35", desc: "搭南海電鐵直達「臨空城站」➔ 先去「海茵娜度假村」免費寄放行李" },
        { time: "12:35 - 17:30", desc: "🔀 三路分頭自由行動（見上方「分頭路線對照面板」A土偶線 ／ B岸和田城線 ／ C臨空城Outlet線）" },
        { time: "20:00 - 22:30", desc: "♨️ 免費泡「泉州溫泉」海景天然溫泉 ＋ 打包戰利品＆秤行李重量（退稅品不可拆封）" }
      ]
    },
    {
      day: 7,
      date: "1/27 (三)",
      episodeTag: "MISSION CLEAR!｜退稅通關・平安返台",
      title: "關西機場先刷 KIOSK 退稅機台 ➔ 平安返台",
      hotel: "溫暖的家 🇹🇼",
      items: ["🛂 護照", "📱 Visit Japan Web 退稅 QR Code", "🛍️ 所有未拆封退稅商品（先隨身推去刷機台）", "✈️ 華航電子登機證"],
      events: [
        { time: "08:30 ➔ 08:50", desc: "飯店退房 ➔ 臨空城站搭車 1 站（6 分鐘）抵達關西機場第 1 航廈" },
        { time: "08:55", desc: "🚨 【第一步】行李先別託運！先推去出境大廳「稅關 KIOSK 退稅機台」刷護照確認綠燈！" },
        { time: "11:45 起飛", desc: "✈️ 高雄組 6 人搭乘華航 CI167（14:25 抵達高雄小港機場）" },
        { time: "12:45 起飛", desc: "✈️ 桃園組 1 人（劉晏廷）搭乘華航 CI157（15:00 抵達桃園機場 T2）" }
      ]
    }
  ],

  // 7. 🧭 迷路求救頁一鍵導航據點（Google Maps 連結 ＋ 給司機看大字地址卡）
  sosPlaces: [
    {
      title: "🏠 Day 1~5 飯店：日本橋 ASOBO 公寓",
      badge: "1/21 - 1/26",
      badgeStyle: "background:rgba(245,196,81,0.22); border-color:var(--gold); color:#fef08a;",
      cardBorder: "var(--gold-deep)",
      desc: "📍 〒556-0005 大阪府大阪市浪速区日本橋 3-1-17<br/><span style=\"color:var(--ink-muted);\">ASOBO OSAKA Nipponbashi Apartment｜TEL: +81-6-6649-3888</span>",
      jpName: "ASOBO OSAKA 日本橋",
      jpAddr: "〒556-0005 大阪府大阪市浪速区日本橋 3-1-17",
      tel: "06-6649-3888",
      mapUrl: "https://www.google.com/maps/dir/?api=1&destination=3-1-17+Nipponbashi,+Naniwa+Ward,+Osaka&travelmode=walking",
      btnLabel: "🏠 Google Maps 帶我回日本橋公寓",
      btnClass: "sdv-btn-gold"
    },
    {
      title: "♨️ Day 6 飯店：臨空城海茵娜溫泉度假村",
      badge: "1/26 - 1/27",
      badgeStyle: "background:rgba(34,197,94,0.22); border-color:var(--leaf-green); color:#86efac;",
      cardBorder: "var(--leaf-green)",
      desc: "📍 〒598-0048 大阪府泉佐野市りんくう往来北 1-23<br/><span style=\"color:var(--ink-muted);\">Henn na Resort & Spa Kansai Airport｜TEL: +81-50-5210-5300</span>",
      jpName: "変なリゾート＆スパ 関西空港",
      jpAddr: "〒598-0048 大阪府泉佐野市りんくう往来北 1-23",
      tel: "050-5210-5300",
      mapUrl: "https://www.google.com/maps/dir/?api=1&destination=Henn+na+Resort+%26+Spa+Kansai+Airport&travelmode=transit",
      btnLabel: "♨️ Google Maps 帶我回臨空城飯店",
      btnClass: "sdv-btn-gold"
    },
    {
      title: "🚉 南海難波車站 (Nankai Namba Sta.)",
      badge: "大阪交通樞紐",
      badgeStyle: "",
      desc: "往返關西機場、臨空城、勝尾寺紅線地鐵與日本橋公寓最近大站（南口步行 7 分鐘回公寓）",
      jpName: "南海なんば駅（南海難波駅）",
      jpAddr: "大阪府大阪市中央区難波 5-1-60",
      mapUrl: "https://www.google.com/maps/dir/?api=1&destination=Nankai+Namba+Station+Osaka&travelmode=transit",
      btnLabel: "🚆 導航去南海難波車站",
      btnClass: "sdv-btn-green"
    },
    {
      title: "🚉 近鐵日本橋站 ＆ 7-ELEVEN 大阪日本橋站東店",
      badge: "1/25 集合/USJ 搭車點",
      badgeStyle: "background:rgba(249,115,22,0.22); border-color:#fb923c; color:#fed7aa;",
      desc: "1/25 劉慶華京都小團 08:00 集合點（日本橋 1-4-12）＆ 環球影城搭阪神難波線起點",
      jpName: "セブン-イレブン 大阪日本橋駅東店（近鉄日本橋駅）",
      jpAddr: "〒542-0073 大阪府大阪市中央区日本橋 1-4-12",
      mapUrl: "https://www.google.com/maps/dir/?api=1&destination=7-Eleven+Osaka+Nipponbashi+Station+East&travelmode=walking",
      btnLabel: "🚶 導航去日本橋站 / 7-11集合點",
      btnClass: "sdv-btn-green"
    },
    {
      title: "🚉 大阪梅田車站 (Osaka-Umeda Sta.)",
      badge: "Day 4 會合點",
      badgeStyle: "",
      desc: "1/24 12:15 全員會合點、大丸梅田 13F 寶可夢/任天堂旗艦店、阪急電車總站",
      jpName: "大阪梅田駅（梅田駅）",
      jpAddr: "大阪府大阪市北区芝田 1-1-2",
      mapUrl: "https://www.google.com/maps/dir/?api=1&destination=Osaka-Umeda+Station&travelmode=transit",
      btnLabel: "🚆 導航去大阪梅田車站",
      btnClass: "sdv-btn-blue"
    },
    {
      title: "🚉 臨空城車站 (Rinku Town Sta.)",
      badge: "Day 6 & 7 樞紐",
      badgeStyle: "",
      desc: "臨空城 Outlet、岸和田城(11分)、土偶專線(JR) 與 1/27 去關西機場（僅 1 站 6 分鐘）",
      jpName: "りんくうタウン駅（臨空城站）",
      jpAddr: "大阪府泉佐野市りんくう往来北 1",
      mapUrl: "https://www.google.com/maps/dir/?api=1&destination=Rinku+Town+Station+Osaka&travelmode=transit",
      btnLabel: "🚆 導航去臨空城車站",
      btnClass: "sdv-btn-blue"
    }
  ],

  // 8. ✈️ 退稅頁航班與訂位摘要
  flightNotes: [
    "<b>1/21 去程</b>：全體華航 <b>CI176</b>（15:25 高雄 ➔ 19:10 關西 T1）",
    "<b>1/27 回程（高雄組 6 人）</b>：華航 <b>CI167</b>（11:45 關西 ➔ 14:25 高雄）",
    "<b>1/27 回程（桃園組 1 人：劉晏廷）</b>：華航 <b>CI157</b>（12:45 關西 ➔ 15:00 桃園 T2，可託運 2 件 23kg）",
    "<b>1/23 京都奈良包車（已開票）</b>：Klook <code>FGX082651</code>（憑證 <code>KLK6832233516</code>）｜09:00 日本橋公寓出發・10 人座含過路費＆停車費（超時 ¥5,000/h 現場付現）",
    "<b>1/23 11:30 伏見午餐「炭焼鰻 土井活鰻」（7人已訂妥）</b>：Rakuten GURUNAVI（劉晏廷）｜4 名 <code>PL797230739034037</code> ＋ 3 名 <code>PL797230859341037</code>",
    "<b>1/25 環球影城票券（已開票 6 人份）</b>：KKday <code>26KK228734858</code>｜一日門票 × 6 張 ＋ 快速通關 5（礦車＆賽車）× 6 張（10:50 保證進瑪利歐）",
    "<b>1/25 劉慶華京都嵐山＆三千院小團（已開票 1 人）</b>：Klook <code>HUJ524510</code>（憑證 <code>KLK4978515444</code>）｜08:00 7-ELEVEN 大阪日本橋站東店集合・18:00 返回"
  ]
};
