/** Public shop street addresses for food cards (official / tourism listings). */
export type FoodPlace = {
  /** Visible street / station address under the shop or dish name. */
  address: string;
  /** Google Maps place pin (not a hotel walking-route dir). */
  mapsHref: string;
  /** Short source note for maintainers; not shown in UI. */
  source: string;
};

function mapsSearch(query: string) {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
}

/** Place pins used by food cards. Prefer these over hotel→shop walking dirs. */
export const foodPlaces = {
  zundaKomichi: {
    address: "仙台市青葉区中央1-1-1 仙台駅3F",
    mapsHref: mapsSearch("ずんだ茶寮 仙台駅ずんだ小径店"),
    source: "ずんだ茶寮公式店舗一覧",
  },
  zundaExpress: {
    address: "仙台市青葉区中央1-1-1 仙台駅2F",
    mapsHref: mapsSearch("ずんだ茶寮 仙台駅 ずんだシェイクエクスプレス"),
    source: "ずんだ茶寮公式店舗一覧",
  },
  zundaMatsushima: {
    address: "宮城郡松島町松島字浪打浜 松島海岸駅2階",
    mapsHref: mapsSearch("ずんだ茶寮 松島海岸駅店"),
    source: "ずんだ茶寮公式店舗一覧",
  },
  abeHonten: {
    address: "仙台市青葉区中央2-3-18",
    mapsHref: mapsSearch("阿部蒲鉾店 本店"),
    source: "阿部蒲鉾店公式店舗一覧",
  },
  abeMatsushima: {
    address: "宮城郡松島町松島町内58",
    mapsHref: mapsSearch("阿部蒲鉾店 松島寺町店"),
    source: "阿部蒲鉾店公式店舗一覧",
  },
  ajiTasuke: {
    address: "仙台市青葉区一番町四丁目4-13",
    mapsHref: mapsSearch("味太助本店"),
    source: "味太助公式アクセス",
  },
  zenjiroEkimae: {
    address: "仙台市青葉区中央1-8-38 AKビル 3F",
    mapsHref: mapsSearch("たんや善治郎 仙台駅前本店"),
    source: "GOOD LUCK TRIP 公式確認掲載／食べログ公開住所",
  },
  kisukeEkimae: {
    address: "仙台市青葉区中央2-1-27 エバーアイ3F",
    mapsHref: mapsSearch("味の牛たん喜助 駅前中央本店"),
    source: "せんだい旅日和／ぐるなび公開住所",
  },
  serisoan: {
    address: "仙台市青葉区中央3-6-12号 仙台南町通りビル2F",
    mapsHref: mapsSearch("せり草庵 仙台駅前"),
    source: "食彩公式店舗一覧",
  },
  kakuBrandome: {
    address: "仙台市青葉区一番町3丁目8-14 スズキアバンティビルB1F",
    mapsHref: mapsSearch("牛たん料理 閣 ブランドーム本店"),
    source: "閣公式店舗案内",
  },
  kikufukuSendai: {
    address: "仙台市青葉区中央1-1-1 仙台駅2F北側",
    mapsHref: mapsSearch("喜久水庵 仙台駅"),
    source: "既有 Google 地圖 place／駅構内公開表記",
  },
  sanzenOmayage1: {
    address: "仙台市青葉区中央1-1-1 仙台駅2階",
    mapsHref: mapsSearch("菓匠三全 おみやげ処せんだい1号店"),
    source: "菓匠三全公式店舗一覧",
  },
  matsu: {
    address: "宮城県宮城郡松島町松島字普賢堂13-13",
    mapsHref: mapsSearch("松島かき小屋 MATSU 宮城県宮城郡松島町松島字普賢堂13-13"),
    source: "松島かき小屋 MATSU 公式",
  },
  chotto: {
    address: "山形県山形市蔵王温泉11-1",
    mapsHref: mapsSearch("蔵王カフェ＆バル Chotto"),
    source: "山形蔵王觀光 feel-the-zao 公式案内",
  },
  kawaraya: {
    address: "山形県山形市蔵王温泉川原43番地",
    mapsHref: mapsSearch("すのこの湯 かわらや"),
    source: "VISIT YAMAGATA 公開住所",
  },
  izunohana: {
    address: "山形県尾花沢市大字銀山新畑440",
    mapsHref: mapsSearch("伊豆の華 銀山温泉"),
    source: "伊豆の華公式",
  },
  edoya: {
    address: "山形県尾花沢市銀山新畑410",
    mapsHref: mapsSearch("江戸屋 銀山温泉"),
    source: "江戸屋公式",
  },
  spalTanno: {
    address: "山形県山形市香澄町1-1-1 山形駅ビル内2F",
    mapsHref: mapsSearch("丹野こんにゃく エスパル山形店"),
    source: "丹野こんにゃく公式店舗紹介",
  },
  rikyuNishiguchi: {
    address: "仙台市青葉区中央1-6-1 ハーブ仙台ビル5F",
    mapsHref: mapsSearch("牛たん炭焼 利久 西口本店"),
    source: "利久西口本店公式 OWST",
  },
  maisenGransta: {
    address: "東京都千代田区丸の内1-9-1 グランスタ東京 B1F",
    mapsHref: mapsSearch("とんかつ まい泉 グランスタ東京店"),
    source: "まい泉公式店舗案内",
  },
  umonToki: {
    address: "埼玉県川越市幸町15-13",
    mapsHref: mapsSearch("菓匠右門 時の鐘店"),
    source: "菓匠右門公式会社案内",
  },
  funawaNakamise: {
    address: "東京都台東区浅草1-20-1",
    mapsHref: mapsSearch("舟和 浅草 仲見世1号店"),
    source: "浅草商店聯合會／食べログ公開住所",
  },
  daikokuya: {
    address: "東京都台東区浅草1丁目38番10号",
    mapsHref: mapsSearch("大黒家天麩羅 本店 浅草"),
    source: "Wikipedia／公開店舗案内（本店）",
  },
  matsueScsq: {
    address: "東京都渋谷区渋谷2-24-12 渋谷スクランブルスクエア 12F",
    mapsHref: mapsSearch("松栄 渋谷スクランブルスクエア店"),
    source: "松栄公式店舗ページ",
  },
} as const satisfies Record<string, FoodPlace>;

export type FoodPlaceId = keyof typeof foodPlaces;
