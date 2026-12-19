/**
 * Germany & Austria Christmas Travel Companion 2026 - 全局行程資料庫
 */

window.tripMeta = {
  title: "GERMANY & AUSTRIA 2026",
  subtitle: "倫敦出發・慕尼黑・紐倫堡・薩爾斯堡・國王湖・維也納 4 人聖誕冬遊",
  startDate: "2026.12.19",
  endDate: "2026.12.26",
  datesText: "12/19 (六) – 12/26 (六)",
  travelerCount: 4,
  stats: {
    days: 8,
    countries: 2,
    cities: 5, // Munich, Nuremberg, Salzburg, Berchtesgaden/Königssee, Vienna
    markets: 10
  },

  transitLegs: [
    {
      id: "leg-1-flight",
      day: "Day 1 • 12/19 (六)",
      title: "倫敦 ➔ 梅明根機場 (FMM)",
      time: "07:05 ➔ 09:45",
      type: "flight",
      note: "英國飛德國非申根區，落地需過護照查驗＋領行李，再搭接駁公車 (Bus 2/810/811，約 10-15 分) 至梅明根火車站。"
    },
    {
      id: "leg-1-train",
      day: "Day 1 • 12/19 (六)",
      title: "梅明根 ➔ 慕尼黑中央車站 (München Hbf)",
      time: "12:01 ➔ 13:05",
      type: "train",
      note: "約 1 小時 4 分直達慕尼黑市中心。抵達後立刻前往飯店寄放行李展開老城週六採買！"
    },
    {
      id: "leg-3-train",
      day: "Day 3 • 12/21 (一)",
      title: "慕尼黑 ➔ 紐倫堡 (Nürnberg Hbf)",
      time: "10:56 ➔ 12:02",
      type: "train",
      note: "直達約 1 小時 6 分。抵達後先至飯店寄放行李，輕裝從國王塔一路上皇帝堡再進聖誕市集。"
    },
    {
      id: "leg-4-train",
      day: "Day 4 • 12/22 (二)",
      title: "紐倫堡 ➔ 薩爾斯堡 (Salzburg Hbf)",
      time: "10:25 ➔ 13:21",
      type: "train",
      note: "約 2 小時 56 分（建議車上先吃輕食午餐）。抵達後放行李搭公車直衝老城與霍恩薩爾斯堡要塞趕 16:20 日落！"
    },
    {
      id: "leg-5-bus",
      day: "Day 5 • 12/23 (三)",
      title: "薩爾斯堡 ⇄ 國王湖 ⇄ 貝希特斯加登 (840 巴士)",
      time: "08:10 出發 / 17:45 回程",
      type: "bus",
      note: "07:45 抵達 Salzburg Hbf J 月台！因 08:10 早於平日邦票 09:00 限制，直接上車買 RVO 區域日票 (Tagesticket) 最划算。"
    },
    {
      id: "leg-6-train",
      day: "Day 6 • 12/24 (四・平安夜)",
      title: "薩爾斯堡 ➔ 維也納 (Wien)",
      time: "12:11 ➔ 14:56",
      type: "train",
      note: "⚠️ 務必趁上午 11:30 前在薩爾斯堡超市買齊 12/25 聖誕大餐食材！14:56 到維也納時一般超市已於 13:00 打烊。"
    },
    {
      id: "leg-8-train",
      day: "Day 8 • 12/26 (六)",
      title: "維也納 ➔ 捷克 🇨🇿",
      time: "16:00 發車",
      type: "train",
      note: "德奧聖誕篇完美收尾！建議最晚 15:25 抵達維也納中央車站 (Wien Hbf) 確認月台，展開下一段捷克跨年旅程。"
    }
  ],

  emergencyContacts: [
    { country: "歐盟統一緊急救援", tel: "112", note: "警察、救護車、消防通用 (德奧皆適用)" },
    { country: "德國 / 奧地利報警", tel: "110 / 133", note: "德國報警 110 • 奧地利報警 133" },
    { country: "駐德國台北代表處慕尼黑辦事處", tel: "+49-89-5126-790", emergencyTel: "+49-175-576-3056", note: "巴伐利亞急難救助專線" },
    { country: "駐奧地利台北經濟文化代表處", tel: "+43-1-212-4720", emergencyTel: "+43-664-345-0455", note: "維也納・薩爾斯堡急難救助專線" }
  ]
};

window.christmasMarkets = [
  {
    name: "瑪利亞廣場聖誕市集 (Christkindlmarkt am Marienplatz)",
    city: "慕尼黑",
    day: "Day 1 (12/19)",
    hours: "10:00 – 21:00",
    highlight: "新市政廳巨型聖誕樹點燈、傳統薑餅屋與熱紅酒",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Marienplatz+Munich"
  },
  {
    name: "王宮庭院聖誕村 (Weihnachtsdorf im Kaiserhof)",
    city: "慕尼黑",
    day: "Day 2 (12/20)",
    hours: "11:00 – 21:00",
    highlight: "藏在慕尼黑王宮中庭的童話木屋村，有會動的童話人偶與火鉗酒 (Feuerzangenbowle)",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Weihnachtsdorf+Residenz+Munich"
  },
  {
    name: "中世紀聖誕市集 (Mittelaltermarkt Wittelsbacherplatz)",
    city: "慕尼黑",
    day: "Day 2 (12/20)",
    hours: "11:00 – 20:00",
    highlight: "攤主穿中古世紀服裝、陶杯熱蜂蜜酒 (Met)、火盆現烤肉串",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Wittelsbacherplatz+Munich"
  },
  {
    name: "Tollwood 冬季藝術節 (Tollwood Winter Festival)",
    city: "慕尼黑",
    day: "Day 2 (12/20)",
    hours: "11:00 – 22:30 (週日)",
    highlight: "啤酒節場地超大暖氣帳篷！異國美食、文創手作與音樂演出，不怕冷",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Theresienwiese+Tollwood+Munich"
  },
  {
    name: "紐倫堡聖誕市集 (Nürnberger Christkindlesmarkt)",
    city: "紐倫堡",
    day: "Day 3 (12/21)",
    hours: "10:00 – 21:00",
    highlight: "德國最具代表性古老市集！紅白條紋棚頂、必吃三根小香腸麵包與紐倫堡薑餅 (Lebkuchen)",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Hauptmarkt+Nuremberg"
  },
  {
    name: "薩爾斯堡聖誕市集 (Salzburger Christkindlmarkt)",
    city: "薩爾斯堡",
    day: "Day 4 (12/22)",
    hours: "10:00 – 20:30 (週二) / 12/24 至 15:00",
    highlight: "位於大教堂廣場與主教宮廣場，頭頂星海燈飾與霍恩薩爾斯堡要塞夜景同框",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Domplatz+Salzburg"
  },
  {
    name: "Sternadvent 隱藏版庭院市集",
    city: "薩爾斯堡",
    day: "Day 4 (12/22)",
    hours: "11:00 – 19:00 (⚠️ 準時收攤)",
    highlight: "藏在糧食胡同旁 Sternarkaden 拱廊庭院，手作質感極高、氣氛靜謐浪漫",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Sternarkaden+Salzburg"
  },
  {
    name: "貝希特斯加登聖誕市集 (Berchtesgadener Advent)",
    city: "貝希特斯加登",
    day: "Day 5 (12/23)",
    hours: "12:00 – 20:00 (12/23)",
    highlight: "阿爾卑斯山腳下的夢幻小鎮老城、手作木雕工藝與巴伐利亞道地熱點心",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Schlossplatz+Berchtesgaden"
  },
  {
    name: "市政廳廣場聖誕市集 (Wiener Christkindlmarkt Rathausplatz)",
    city: "維也納",
    day: "Day 6 (12/24)",
    hours: "12/24 10:00 – 18:30 ⚠️ / 12/25–26 至 22:00",
    highlight: "維也納規模最盛大！超人氣愛心樹 (Herzerlbaum)、哥德式市政廳點燈、巨型花環拱門",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Rathausplatz+Vienna"
  },
  {
    name: "美泉宮聖誕市集 (Weihnachtsmarkt Schloss Schönbrunn)",
    city: "維也納",
    day: "Day 7 (12/25)",
    hours: "12/25 10:00 – 19:00 (全年節期無休)",
    highlight: "巴洛克皇宮前廣場！必吃奧地利煎餅 Kaiserschmarrn、熱潘趣酒 (Punsch) 與精緻馬克杯",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Schloss+Schoenbrunn+Vienna"
  }
];
