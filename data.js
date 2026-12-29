// 海辺おでかけチェック — 地点データ（ビーチプリセット＋沿岸）
// tide は tide736 の最寄り港（港リストから距離計算で選定, 2026-12-04）
const PLACES = {
 "beaches": [
  {
   "name": "イタンキ浜海水浴場",
   "type": "beach",
   "pref": "北海道",
   "prefCode": "01",
   "lat": 42.313,
   "lon": 140.974,
   "zone": "北海道太平洋沿岸西部",
   "tide": {
    "pc": 1,
    "hc": 52,
    "name": "室蘭",
    "distKm": 4.6
   }
  },
  {
   "name": "浄土ヶ浜海水浴場",
   "type": "beach",
   "pref": "岩手県",
   "prefCode": "03",
   "lat": 39.65,
   "lon": 141.984,
   "zone": "岩手県",
   "tide": {
    "pc": 3,
    "hc": 2,
    "name": "宮古",
    "distKm": 1.9
   }
  },
  {
   "name": "浅虫海水浴場",
   "type": "beach",
   "pref": "青森県",
   "prefCode": "02",
   "lat": 40.893,
   "lon": 140.862,
   "zone": "陸奥湾",
   "tide": {
    "pc": 2,
    "hc": 21,
    "name": "浅虫",
    "distKm": 0.9
   }
  },
  {
   "name": "菖蒲田海水浴場",
   "type": "beach",
   "pref": "宮城県",
   "prefCode": "04",
   "lat": 38.301,
   "lon": 141.069,
   "zone": "宮城県",
   "tide": {
    "pc": 4,
    "hc": 10,
    "name": "花淵浜",
    "distKm": 1.3
   }
  },
  {
   "name": "薄磯海水浴場",
   "type": "beach",
   "pref": "福島県",
   "prefCode": "07",
   "lat": 36.927,
   "lon": 140.908,
   "zone": "福島県",
   "tide": {
    "pc": 7,
    "hc": 6,
    "name": "小名浜",
    "distKm": 1.0
   }
  },
  {
   "name": "大洗サンビーチ",
   "type": "beach",
   "pref": "茨城県",
   "prefCode": "08",
   "lat": 36.304,
   "lon": 140.604,
   "zone": "茨城県",
   "tide": {
    "pc": 8,
    "hc": 5,
    "name": "大洗",
    "distKm": 2.3
   }
  },
  {
   "name": "片貝海水浴場",
   "type": "beach",
   "pref": "千葉県",
   "prefCode": "12",
   "lat": 35.542,
   "lon": 140.327,
   "zone": "千葉県九十九里・外房",
   "tide": {
    "pc": 12,
    "hc": 14,
    "name": "市原",
    "distKm": 19.1
   }
  },
  {
   "name": "北条海岸",
   "type": "beach",
   "pref": "千葉県",
   "prefCode": "12",
   "lat": 34.992,
   "lon": 139.863,
   "zone": "千葉県内房",
   "tide": {
    "pc": 12,
    "hc": 19,
    "name": "館山",
    "distKm": 1.5
   }
  },
  {
   "name": "由比ヶ浜海水浴場",
   "type": "beach",
   "pref": "神奈川県",
   "prefCode": "14",
   "lat": 35.309,
   "lon": 139.539,
   "zone": "相模湾・三浦半島",
   "tide": {
    "pc": 14,
    "hc": 18,
    "name": "新宿湾",
    "distKm": 3.8
   }
  },
  {
   "name": "片瀬西浜・鵠沼海水浴場",
   "type": "beach",
   "pref": "神奈川県",
   "prefCode": "14",
   "lat": 35.309,
   "lon": 139.476,
   "zone": "相模湾・三浦半島",
   "tide": {
    "pc": 14,
    "hc": 19,
    "name": "江ノ島",
    "distKm": 1.2
   }
  },
  {
   "name": "熱海サンビーチ",
   "type": "beach",
   "pref": "静岡県",
   "prefCode": "22",
   "lat": 35.093,
   "lon": 139.075,
   "zone": "静岡県",
   "tide": {
    "pc": 22,
    "hc": 19,
    "name": "熱海",
    "distKm": 1.3
   }
  },
  {
   "name": "白浜大浜海水浴場",
   "type": "beach",
   "pref": "静岡県",
   "prefCode": "22",
   "lat": 34.686,
   "lon": 138.939,
   "zone": "静岡県",
   "tide": {
    "pc": 22,
    "hc": 5,
    "name": "下田",
    "distKm": 2.4
   }
  },
  {
   "name": "千里浜なぎさドライブウェイ",
   "type": "beach",
   "pref": "石川県",
   "prefCode": "17",
   "lat": 36.895,
   "lon": 136.768,
   "zone": "石川県能登",
   "tide": {
    "pc": 17,
    "hc": 2,
    "name": "滝",
    "distKm": 4.3
   }
  },
  {
   "name": "若狭和田海水浴場",
   "type": "beach",
   "pref": "福井県",
   "prefCode": "18",
   "lat": 35.425,
   "lon": 135.594,
   "zone": "福井県",
   "tide": {
    "pc": 18,
    "hc": 2,
    "name": "和田",
    "distKm": 8.4
   }
  },
  {
   "name": "内海海水浴場",
   "type": "beach",
   "pref": "愛知県",
   "prefCode": "23",
   "lat": 34.705,
   "lon": 136.875,
   "zone": "伊勢・三河湾",
   "tide": {
    "pc": 23,
    "hc": 14,
    "name": "師崎",
    "distKm": 9.9
   }
  },
  {
   "name": "御座白浜海水浴場",
   "type": "beach",
   "pref": "三重県",
   "prefCode": "24",
   "lat": 34.29,
   "lon": 136.805,
   "zone": "三重県南部",
   "tide": {
    "pc": 24,
    "hc": 7,
    "name": "浜島",
    "distKm": 3.7
   }
  },
  {
   "name": "白良浜",
   "type": "beach",
   "pref": "和歌山県",
   "prefCode": "30",
   "lat": 33.682,
   "lon": 135.347,
   "zone": "和歌山県",
   "tide": {
    "pc": 30,
    "hc": 13,
    "name": "田辺",
    "distKm": 3.4
   }
  },
  {
   "name": "竹野浜海水浴場",
   "type": "beach",
   "pref": "兵庫県",
   "prefCode": "28",
   "lat": 35.657,
   "lon": 134.765,
   "zone": "兵庫県日本海沿岸",
   "tide": {
    "pc": 28,
    "hc": 23,
    "name": "津居山",
    "distKm": 6.2
   }
  },
  {
   "name": "須磨海水浴場",
   "type": "beach",
   "pref": "兵庫県",
   "prefCode": "28",
   "lat": 34.643,
   "lon": 135.122,
   "zone": "兵庫県瀬戸内海沿岸",
   "tide": {
    "pc": 28,
    "hc": 8,
    "name": "苅藻島",
    "distKm": 4.2
   }
  },
  {
   "name": "二色の浜海水浴場",
   "type": "beach",
   "pref": "大阪府",
   "prefCode": "27",
   "lat": 34.435,
   "lon": 135.335,
   "zone": "大阪府",
   "tide": {
    "pc": 27,
    "hc": 3,
    "name": "岸和田",
    "distKm": 4.6
   }
  },
  {
   "name": "白兎海岸",
   "type": "beach",
   "pref": "鳥取県",
   "prefCode": "31",
   "lat": 35.523,
   "lon": 134.115,
   "zone": "鳥取県",
   "tide": {
    "pc": 31,
    "hc": 5,
    "name": "因幡網代",
    "distKm": 18.0
   }
  },
  {
   "name": "稲佐の浜",
   "type": "beach",
   "pref": "島根県",
   "prefCode": "32",
   "lat": 35.401,
   "lon": 132.672,
   "zone": "島根県出雲・石見",
   "tide": {
    "pc": 32,
    "hc": 4,
    "name": "大社",
    "distKm": 0.5
   }
  },
  {
   "name": "渋川海水浴場",
   "type": "beach",
   "pref": "岡山県",
   "prefCode": "33",
   "lat": 34.452,
   "lon": 133.893,
   "zone": "岡山県",
   "tide": {
    "pc": 37,
    "hc": 6,
    "name": "宮ノ浦",
    "distKm": 6.8
   }
  },
  {
   "name": "桂浜",
   "type": "beach",
   "pref": "高知県",
   "prefCode": "39",
   "lat": 33.497,
   "lon": 133.574,
   "zone": "高知県",
   "tide": {
    "pc": 39,
    "hc": 4,
    "name": "高知",
    "distKm": 0.8
   }
  },
  {
   "name": "父母ヶ浜",
   "type": "beach",
   "pref": "香川県",
   "prefCode": "37",
   "lat": 34.204,
   "lon": 133.646,
   "zone": "香川県",
   "tide": {
    "pc": 37,
    "hc": 15,
    "name": "粟島",
    "distKm": 7.1
   }
  },
  {
   "name": "百道浜",
   "type": "beach",
   "pref": "福岡県",
   "prefCode": "40",
   "lat": 33.594,
   "lon": 130.352,
   "zone": "福岡県日本海沿岸",
   "tide": {
    "pc": 40,
    "hc": 21,
    "name": "福岡船だまり",
    "distKm": 3.0
   }
  },
  {
   "name": "青島海水浴場",
   "type": "beach",
   "pref": "宮崎県",
   "prefCode": "45",
   "lat": 31.803,
   "lon": 131.472,
   "zone": "宮崎県",
   "tide": {
    "pc": 45,
    "hc": 5,
    "name": "折生迫",
    "distKm": 2.2
   }
  },
  {
   "name": "磯海水浴場",
   "type": "beach",
   "pref": "鹿児島県",
   "prefCode": "46",
   "lat": 31.612,
   "lon": 130.578,
   "zone": "鹿児島県東部",
   "tide": {
    "pc": 46,
    "hc": 10,
    "name": "鹿児島",
    "distKm": 1.7
   }
  },
  {
   "name": "エメラルドビーチ",
   "type": "beach",
   "pref": "沖縄県",
   "prefCode": "47",
   "lat": 26.694,
   "lon": 127.877,
   "zone": "沖縄本島地方",
   "tide": {
    "pc": 47,
    "hc": 4,
    "name": "渡久地",
    "distKm": 5.4
   }
  },
  {
   "name": "波の上ビーチ",
   "type": "beach",
   "pref": "沖縄県",
   "prefCode": "47",
   "lat": 26.222,
   "lon": 127.673,
   "zone": "沖縄本島地方",
   "tide": {
    "pc": 47,
    "hc": 5,
    "name": "那覇",
    "distKm": 0.9
   }
  }
 ],
 "coasts": [
  {
   "name": "釧路沿岸",
   "type": "coast",
   "pref": "北海道",
   "prefCode": "01",
   "lat": 42.984,
   "lon": 144.382,
   "zone": "北海道太平洋沿岸東部",
   "tide": {
    "pc": 1,
    "hc": 64,
    "name": "釧路",
    "distKm": 1.9
   }
  },
  {
   "name": "八戸沿岸",
   "type": "coast",
   "pref": "青森県",
   "prefCode": "02",
   "lat": 40.508,
   "lon": 141.488,
   "zone": "青森県太平洋沿岸",
   "tide": {
    "pc": 2,
    "hc": 15,
    "name": "八戸",
    "distKm": 4.8
   }
  },
  {
   "name": "釜石沿岸",
   "type": "coast",
   "pref": "岩手県",
   "prefCode": "03",
   "lat": 39.269,
   "lon": 141.876,
   "zone": "岩手県",
   "tide": {
    "pc": 3,
    "hc": 4,
    "name": "釜石",
    "distKm": 2.1
   }
  },
  {
   "name": "石巻沿岸",
   "type": "coast",
   "pref": "宮城県",
   "prefCode": "04",
   "lat": 38.417,
   "lon": 141.31,
   "zone": "宮城県",
   "tide": {
    "pc": 4,
    "hc": 6,
    "name": "石巻",
    "distKm": 0.6
   }
  },
  {
   "name": "秋田沿岸",
   "type": "coast",
   "pref": "秋田県",
   "prefCode": "05",
   "lat": 39.727,
   "lon": 140.064,
   "zone": "秋田県",
   "tide": {
    "pc": 5,
    "hc": 2,
    "name": "秋田",
    "distKm": 2.6
   }
  },
  {
   "name": "酒田沿岸",
   "type": "coast",
   "pref": "山形県",
   "prefCode": "06",
   "lat": 38.931,
   "lon": 139.827,
   "zone": "山形県",
   "tide": {
    "pc": 6,
    "hc": 4,
    "name": "酒田",
    "distKm": 1.7
   }
  },
  {
   "name": "相馬沿岸",
   "type": "coast",
   "pref": "福島県",
   "prefCode": "07",
   "lat": 37.797,
   "lon": 140.926,
   "zone": "福島県",
   "tide": {
    "pc": 7,
    "hc": 1,
    "name": "相馬",
    "distKm": 5.4
   }
  },
  {
   "name": "日立沿岸",
   "type": "coast",
   "pref": "茨城県",
   "prefCode": "08",
   "lat": 36.599,
   "lon": 140.653,
   "zone": "茨城県",
   "tide": {
    "pc": 8,
    "hc": 2,
    "name": "日立",
    "distKm": 11.1
   }
  },
  {
   "name": "勝浦沿岸",
   "type": "coast",
   "pref": "千葉県",
   "prefCode": "12",
   "lat": 35.148,
   "lon": 140.321,
   "zone": "千葉県九十九里・外房",
   "tide": {
    "pc": 12,
    "hc": 5,
    "name": "上総勝浦",
    "distKm": 6.7
   }
  },
  {
   "name": "八丈島沿岸",
   "type": "coast",
   "pref": "東京都",
   "prefCode": "13",
   "lat": 33.109,
   "lon": 139.789,
   "zone": "伊豆諸島",
   "tide": {
    "pc": 13,
    "hc": 15,
    "name": "八重根",
    "distKm": 2.3
   }
  },
  {
   "name": "小田原沿岸",
   "type": "coast",
   "pref": "神奈川県",
   "prefCode": "14",
   "lat": 35.243,
   "lon": 139.154,
   "zone": "相模湾・三浦半島",
   "tide": {
    "pc": 14,
    "hc": 20,
    "name": "真鶴",
    "distKm": 10.3
   }
  },
  {
   "name": "新潟沿岸",
   "type": "coast",
   "pref": "新潟県",
   "prefCode": "15",
   "lat": 37.926,
   "lon": 139.036,
   "zone": "新潟県上中下越",
   "tide": {
    "pc": 15,
    "hc": 6,
    "name": "新潟西港",
    "distKm": 2.8
   }
  },
  {
   "name": "富山沿岸",
   "type": "coast",
   "pref": "富山県",
   "prefCode": "16",
   "lat": 36.703,
   "lon": 137.213,
   "zone": "富山県",
   "tide": {
    "pc": 16,
    "hc": 3,
    "name": "富山",
    "distKm": 7.3
   }
  },
  {
   "name": "輪島沿岸",
   "type": "coast",
   "pref": "石川県",
   "prefCode": "17",
   "lat": 37.394,
   "lon": 136.899,
   "zone": "石川県能登",
   "tide": {
    "pc": 17,
    "hc": 4,
    "name": "輪島",
    "distKm": 0.7
   }
  },
  {
   "name": "敦賀沿岸",
   "type": "coast",
   "pref": "福井県",
   "prefCode": "18",
   "lat": 35.645,
   "lon": 136.076,
   "zone": "福井県",
   "tide": {
    "pc": 18,
    "hc": 5,
    "name": "敦賀",
    "distKm": 2.6
   }
  },
  {
   "name": "沼津沿岸",
   "type": "coast",
   "pref": "静岡県",
   "prefCode": "22",
   "lat": 35.083,
   "lon": 138.855,
   "zone": "静岡県",
   "tide": {
    "pc": 22,
    "hc": 10,
    "name": "三津",
    "distKm": 8.4
   }
  },
  {
   "name": "蒲郡沿岸",
   "type": "coast",
   "pref": "愛知県",
   "prefCode": "23",
   "lat": 34.822,
   "lon": 137.214,
   "zone": "伊勢・三河湾",
   "tide": {
    "pc": 23,
    "hc": 9,
    "name": "蒲郡",
    "distKm": 1.9
   }
  },
  {
   "name": "尾鷲沿岸",
   "type": "coast",
   "pref": "三重県",
   "prefCode": "24",
   "lat": 34.07,
   "lon": 136.189,
   "zone": "三重県南部",
   "tide": {
    "pc": 24,
    "hc": 11,
    "name": "尾鷲",
    "distKm": 2.6
   }
  },
  {
   "name": "舞鶴沿岸",
   "type": "coast",
   "pref": "京都府",
   "prefCode": "26",
   "lat": 35.479,
   "lon": 135.385,
   "zone": "京都府",
   "tide": {
    "pc": 26,
    "hc": 5,
    "name": "舞鶴東港",
    "distKm": 1.4
   }
  },
  {
   "name": "岬町沿岸",
   "type": "coast",
   "pref": "大阪府",
   "prefCode": "27",
   "lat": 34.317,
   "lon": 135.142,
   "zone": "大阪府",
   "tide": {
    "pc": 27,
    "hc": 1,
    "name": "深日",
    "distKm": 0.8
   }
  },
  {
   "name": "香住沿岸",
   "type": "coast",
   "pref": "兵庫県",
   "prefCode": "28",
   "lat": 35.654,
   "lon": 134.628,
   "zone": "兵庫県日本海沿岸",
   "tide": {
    "pc": 28,
    "hc": 21,
    "name": "香住",
    "distKm": 0.7
   }
  },
  {
   "name": "串本沿岸",
   "type": "coast",
   "pref": "和歌山県",
   "prefCode": "30",
   "lat": 33.472,
   "lon": 135.776,
   "zone": "和歌山県",
   "tide": {
    "pc": 30,
    "hc": 3,
    "name": "串本",
    "distKm": 0.9
   }
  },
  {
   "name": "境港沿岸",
   "type": "coast",
   "pref": "鳥取県",
   "prefCode": "31",
   "lat": 35.545,
   "lon": 133.243,
   "zone": "鳥取県",
   "tide": {
    "pc": 31,
    "hc": 2,
    "name": "境",
    "distKm": 0.8
   }
  },
  {
   "name": "浜田沿岸",
   "type": "coast",
   "pref": "島根県",
   "prefCode": "32",
   "lat": 34.899,
   "lon": 132.072,
   "zone": "島根県出雲・石見",
   "tide": {
    "pc": 32,
    "hc": 1,
    "name": "外ノ浦",
    "distKm": 0.5
   }
  },
  {
   "name": "水島沿岸",
   "type": "coast",
   "pref": "岡山県",
   "prefCode": "33",
   "lat": 34.527,
   "lon": 133.737,
   "zone": "岡山県",
   "tide": {
    "pc": 33,
    "hc": 8,
    "name": "水島",
    "distKm": 1.7
   }
  },
  {
   "name": "呉沿岸",
   "type": "coast",
   "pref": "広島県",
   "prefCode": "34",
   "lat": 34.233,
   "lon": 132.549,
   "zone": "広島県",
   "tide": {
    "pc": 34,
    "hc": 20,
    "name": "呉",
    "distKm": 0.1
   }
  },
  {
   "name": "萩沿岸",
   "type": "coast",
   "pref": "山口県",
   "prefCode": "35",
   "lat": 34.414,
   "lon": 131.401,
   "zone": "山口県日本海沿岸",
   "tide": {
    "pc": 35,
    "hc": 29,
    "name": "萩",
    "distKm": 2.6
   }
  },
  {
   "name": "阿南沿岸",
   "type": "coast",
   "pref": "徳島県",
   "prefCode": "36",
   "lat": 33.921,
   "lon": 134.654,
   "zone": "徳島県",
   "tide": {
    "pc": 36,
    "hc": 3,
    "name": "富岡",
    "distKm": 4.3
   }
  },
  {
   "name": "高松沿岸",
   "type": "coast",
   "pref": "香川県",
   "prefCode": "37",
   "lat": 34.35,
   "lon": 134.047,
   "zone": "香川県",
   "tide": {
    "pc": 37,
    "hc": 8,
    "name": "高松",
    "distKm": 0.3
   }
  },
  {
   "name": "宇和島沿岸",
   "type": "coast",
   "pref": "愛媛県",
   "prefCode": "38",
   "lat": 33.223,
   "lon": 132.566,
   "zone": "愛媛県宇和海沿岸",
   "tide": {
    "pc": 38,
    "hc": 21,
    "name": "宇和島",
    "distKm": 1.9
   }
  },
  {
   "name": "室戸沿岸",
   "type": "coast",
   "pref": "高知県",
   "prefCode": "39",
   "lat": 33.247,
   "lon": 134.151,
   "zone": "高知県",
   "tide": {
    "pc": 39,
    "hc": 2,
    "name": "室戸岬",
    "distKm": 2.6
   }
  },
  {
   "name": "宗像沿岸",
   "type": "coast",
   "pref": "福岡県",
   "prefCode": "40",
   "lat": 33.807,
   "lon": 130.541,
   "zone": "福岡県日本海沿岸",
   "tide": {
    "pc": 40,
    "hc": 17,
    "name": "神湊",
    "distKm": 7.2
   }
  },
  {
   "name": "玄海沿岸",
   "type": "coast",
   "pref": "佐賀県",
   "prefCode": "41",
   "lat": 33.468,
   "lon": 129.857,
   "zone": "佐賀県北部",
   "tide": {
    "pc": 41,
    "hc": 4,
    "name": "仮屋",
    "distKm": 0.7
   }
  },
  {
   "name": "佐世保沿岸",
   "type": "coast",
   "pref": "長崎県",
   "prefCode": "42",
   "lat": 33.159,
   "lon": 129.723,
   "zone": "長崎県西方",
   "tide": {
    "pc": 42,
    "hc": 40,
    "name": "佐世保",
    "distKm": 1.4
   }
  },
  {
   "name": "牛深沿岸",
   "type": "coast",
   "pref": "熊本県",
   "prefCode": "43",
   "lat": 32.194,
   "lon": 130.034,
   "zone": "熊本県天草灘沿岸",
   "tide": {
    "pc": 43,
    "hc": 14,
    "name": "牛深",
    "distKm": 1.8
   }
  },
  {
   "name": "佐伯沿岸",
   "type": "coast",
   "pref": "大分県",
   "prefCode": "44",
   "lat": 32.959,
   "lon": 131.901,
   "zone": "大分県豊後水道沿岸",
   "tide": {
    "pc": 44,
    "hc": 14,
    "name": "長島",
    "distKm": 1.7
   }
  },
  {
   "name": "日向沿岸",
   "type": "coast",
   "pref": "宮崎県",
   "prefCode": "45",
   "lat": 32.421,
   "lon": 131.631,
   "zone": "宮崎県",
   "tide": {
    "pc": 45,
    "hc": 6,
    "name": "細島",
    "distKm": 3.6
   }
  },
  {
   "name": "阿久根沿岸",
   "type": "coast",
   "pref": "鹿児島県",
   "prefCode": "46",
   "lat": 32.025,
   "lon": 130.194,
   "zone": "鹿児島県西部",
   "tide": {
    "pc": 46,
    "hc": 1,
    "name": "阿久根",
    "distKm": 1.1
   }
  },
  {
   "name": "名護沿岸",
   "type": "coast",
   "pref": "沖縄県",
   "prefCode": "47",
   "lat": 26.591,
   "lon": 127.977,
   "zone": "沖縄本島地方",
   "tide": {
    "pc": 47,
    "hc": 9,
    "name": "楚久",
    "distKm": 7.2
   }
  }
 ]
};
