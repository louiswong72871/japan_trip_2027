import type { TimelinePhoto } from "../components/Timeline";
import type { DayId } from "./pages";
import { foodPhotos } from "./foodPhotos";
import { foodPlaces } from "./foodPlaces";

export type FoodOverviewDay = {
  dayId: DayId;
  /** Date text, e.g. 1/10. */
  date: string;
  /** True when the shop only appears in that day's alternatives. */
  alternative?: boolean;
};

export type FoodOverviewItem = {
  id: string;
  shop: string;
  location: string;
  /** Signature dish as written on the day page; omitted when the day page names none. */
  mustEat?: string;
  image?: TimelinePhoto;
  /** Day the link opens (main-line day when the shop appears on several days). */
  dayId: DayId;
  days: FoodOverviewDay[];
};

export type FoodOverviewGroup = {
  id: "sendai" | "tokyo";
  label: string;
  items: FoodOverviewItem[];
};

/**
 * Food overview: only shops already written on the day pages
 * (timeline, alternatives, or the day's food list).
 */
export const foodOverviewGroups: FoodOverviewGroup[] = [
  {
    id: "sendai",
    label: "仙台",
    items: [
      {
        id: "zunda-komichi",
        shop: "ずんだ茶寮 仙台駅ずんだ小径店",
        location: foodPlaces.zundaKomichi.address,
        mustEat: "ずんだシェイク",
        image: foodPhotos.zundaMochi,
        dayId: "arrive",
        days: [{ dayId: "arrive", date: "1/10" }],
      },
      {
        id: "abe-honten",
        shop: "阿部蒲鉾店本店",
        location: foodPlaces.abeHonten.address,
        mustEat: "笹かま／ひょうたん揚げ",
        image: foodPhotos.sasaKamaboko,
        dayId: "arrive",
        days: [{ dayId: "arrive", date: "1/10" }],
      },
      {
        id: "aji-tasuke",
        shop: "味太助本店",
        location: foodPlaces.ajiTasuke.address,
        mustEat: "厚切牛舌定食",
        image: foodPhotos.sendaiGyutan,
        dayId: "arrive",
        days: [{ dayId: "arrive", date: "1/10" }],
      },
      {
        id: "kikufuku",
        shop: "喜久水庵 仙台駅2F北側",
        location: foodPlaces.kikufukuSendai.address,
        mustEat: "喜久福",
        image: foodPhotos.daifuku,
        dayId: "arrive",
        days: [
          { dayId: "arrive", date: "1/10" },
          { dayId: "fox", date: "1/12" },
        ],
      },
      {
        id: "hagi-no-tsuki",
        shop: "菓匠三全 おみやげ処せんだい1號店",
        location: foodPlaces.sanzenOmayage1.address,
        mustEat: "萩の月",
        image: foodPhotos.hagiNoTsuki,
        dayId: "arrive",
        days: [
          { dayId: "arrive", date: "1/10" },
          { dayId: "fox", date: "1/12" },
        ],
      },
      {
        id: "kisuke",
        shop: "味の牛たん喜助 駅前中央本店",
        location: foodPlaces.kisukeEkimae.address,
        mustEat: "牛たん焼定食",
        image: foodPhotos.kisukeGyutan,
        dayId: "arrive",
        days: [{ dayId: "arrive", date: "1/10", alternative: true }],
      },
      {
        id: "tanno",
        shop: "丹野こんにゃく エスパル山形店",
        location: foodPlaces.spalTanno.address,
        mustEat: "玉こんにゃく",
        image: foodPhotos.tamaKonnyaku,
        dayId: "ginzan",
        days: [{ dayId: "ginzan", date: "1/11" }],
      },
      {
        id: "izunohana",
        shop: "伊豆の華",
        location: foodPlaces.izunohana.address,
        mustEat: "揚げ茄子おろしそば／蕎麦ソフト",
        image: foodPhotos.oroshiSoba,
        dayId: "ginzan",
        days: [{ dayId: "ginzan", date: "1/11" }],
      },
      {
        id: "edoya",
        shop: "おみやげの店 江戸屋",
        location: foodPlaces.edoya.address,
        mustEat: "胡桃餅菓子／山形漬物",
        image: foodPhotos.kurumiMochi,
        dayId: "ginzan",
        days: [{ dayId: "ginzan", date: "1/11" }],
      },
      {
        id: "rikyu",
        shop: "牛たん炭焼 利久 西口本店",
        location: foodPlaces.rikyuNishiguchi.address,
        mustEat: "炭焼牛たん／極定食",
        image: foodPhotos.rikyuGyutan,
        dayId: "ginzan",
        days: [{ dayId: "ginzan", date: "1/11" }],
      },
      {
        id: "serisoan",
        shop: "せり草庵",
        location: foodPlaces.serisoan.address,
        mustEat: "合鴨仙台せり鍋",
        image: foodPhotos.seriNabe,
        dayId: "fox",
        days: [{ dayId: "fox", date: "1/12" }],
      },
      {
        id: "kaku",
        shop: "牛たん料理 閣 ブランドーム本店",
        location: foodPlaces.kakuBrandome.address,
        mustEat: "たんタタキ",
        image: foodPhotos.kakuEntrance,
        dayId: "fox",
        days: [{ dayId: "fox", date: "1/12", alternative: true }],
      },
      {
        id: "zenjiro",
        shop: "たんや善治郎 仙台駅前本店",
        image: foodPhotos.zenjiroGyutan,
        location: foodPlaces.zenjiroEkimae.address,
        mustEat: "厚切鹽燒定食",
        dayId: "juhyo",
        days: [
          { dayId: "juhyo", date: "1/13" },
          { dayId: "arrive", date: "1/10", alternative: true },
          { dayId: "fox", date: "1/12", alternative: true },
        ],
      },
      {
        id: "chotto",
        shop: "蔵王カフェ＆バル Chotto",
        location: foodPlaces.chotto.address,
        dayId: "juhyo",
        days: [{ dayId: "juhyo", date: "1/13" }],
      },
      {
        id: "kawaraya",
        shop: "すのこの湯 かわらや",
        image: foodPhotos.kawarayaExterior,
        location: foodPlaces.kawaraya.address,
        dayId: "juhyo",
        days: [{ dayId: "juhyo", date: "1/13", alternative: true }],
      },
      {
        id: "koha",
        shop: "かき松島こうは 松島海岸駅前店",
        location: foodPlaces.koha.address,
        mustEat: "生蠔／烤蠔",
        image: foodPhotos.yakiGaki,
        dayId: "fox",
        days: [{ dayId: "fox", date: "1/12" }],
      },
      {
        id: "abe-matsushima",
        shop: "阿部蒲鉾店 松島寺町店",
        location: foodPlaces.abeMatsushima.address,
        mustEat: "手焼き笹かま／現成笹かま",
        image: foodPhotos.sasaKamaboko,
        dayId: "fox",
        days: [{ dayId: "fox", date: "1/12" }],
      },
      {
        id: "zunda-matsushima",
        shop: "ずんだ茶寮 松島海岸駅店",
        location: foodPlaces.zundaMatsushima.address,
        mustEat: "ずんだシェイク",
        image: foodPhotos.zundaMochi,
        dayId: "fox",
        days: [{ dayId: "fox", date: "1/12" }],
      },
    ],
  },
  {
    id: "tokyo",
    label: "東京",
    items: [
      {
        id: "maisen",
        shop: "とんかつ まい泉 グランスタ東京店",
        location: foodPlaces.maisenGransta.address,
        mustEat: "ヒレかつサンド",
        image: foodPhotos.maisenHirekatsu,
        dayId: "tokyo",
        days: [{ dayId: "tokyo", date: "1/15" }],
      },
      {
        id: "matsue",
        shop: "松栄 渋谷スクランブルスクエア店",
        image: foodPhotos.matsueScsq,
        location: foodPlaces.matsueScsq.address,
        mustEat: "壽司",
        dayId: "harry",
        days: [{ dayId: "harry", date: "1/16" }],
      },
      {
        id: "umon",
        shop: "菓匠右門 時の鐘店",
        image: foodPhotos.imokoi,
        location: foodPlaces.umonToki.address,
        mustEat: "いも恋",
        dayId: "tokyo17",
        days: [{ dayId: "tokyo17", date: "1/17" }],
      },
      {
        id: "funawa",
        shop: "舟和 浅草 仲見世１號店",
        image: foodPhotos.funawaImoYokan,
        location: foodPlaces.funawaNakamise.address,
        mustEat: "芋ようかん等仲見世點心",
        dayId: "depart",
        days: [{ dayId: "depart", date: "1/18" }],
      },
      {
        id: "daikokuya",
        shop: "大黒家天麩羅 本店",
        image: foodPhotos.daikokuyaTendon,
        location: foodPlaces.daikokuya.address,
        mustEat: "海老天丼",
        dayId: "depart",
        days: [{ dayId: "depart", date: "1/18" }],
      },
    ],
  },
];
