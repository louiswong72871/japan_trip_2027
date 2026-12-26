import type { DayId } from "./pages";

export type TravelogueLink = {
  title: string;
  note: string;
  href: string;
};

export type TravelogueGroup = {
  /** Present when the group maps to one trip day (for jump). */
  dayId?: DayId;
  label: string;
  links: TravelogueLink[];
};

/** 繁中遊記／攻略參考（2026-12-05 整理）；非必做清單。 */
export const travelogueGroups: TravelogueGroup[] = [
  {
    label: "總覽",
    links: [
      {
        title: "日本東北旅遊攻略｜銀山・樹冰・狐狸村・松島",
        note: "台繁；票價班次約 2026-10 查證",
        href: "https://337123.com.tw/tohoku-winter-travel-guide/",
      },
    ],
  },
  {
    dayId: "ginzan",
    label: "1/11 銀山",
    links: [
      {
        title: "銀山溫泉 2027｜冬季管制・一日遊",
        note: "2026-12-01 更新",
        href: "https://heywakeup.com.tw/ginzan-onsen/",
      },
    ],
  },
  {
    dayId: "fox",
    label: "1/12 吃蠔・せり草庵",
    links: [
      {
        title: "東北 松島海岸半日遊，牡蠣吃到飽",
        note: "2025-01 實訪",
        href: "https://pttfoodtravel.com/Japan_Travel/1ft6dD3N",
      },
    ],
  },
  {
    dayId: "juhyo",
    label: "1/13 樹冰",
    links: [
      {
        title: "蔵王樹冰 2026-27 攻略",
        note: "對過纜車同雪場官網",
        href: "https://dishtsai.com/zao-snow-monsters/",
      },
      {
        title: "蔵王樹冰點燈 2026-27",
        note: "整理上山市同纜車資料",
        href: "https://the-frequent-traveler.com.tw/zao-juhyo-snow-monsters-light-up-2026-27/",
      },
    ],
  },
  {
    dayId: "donto",
    label: "1/14 狐狸村・松焚祭",
    links: [
      {
        title: "宮城蔵王狐狸村攻略【2026-27冬季】",
        note: "LIVE JAPAN 繁中，2026-12-03",
        href: "https://livejapan.com/zh-tw/in-tohoku/in-pref-miyagi/in-miyagi-suburbs/article-a3000044/",
      },
      {
        title: "松焚祭（大崎八幡宮）",
        note: "活動指南",
        href: "https://www.sparkle.travel/tw/events/fest-osaki-hachimangu-donto-matsuri/guide",
      },
    ],
  },
  {
    dayId: "harry",
    label: "1/16 影城",
    links: [
      {
        title: "東京哈利波特影城｜我逛了 6.5 小時",
        note: "2025-11 實訪",
        href: "https://www.ryansdaily.com/harry-potter-studio-tour-tokyo/",
      },
    ],
  },
  {
    dayId: "tokyo17",
    label: "1/17 川越",
    links: [
      {
        title: "川越一日遊",
        note: "港繁",
        href: "https://flyday.hk/kawagoe/",
      },
    ],
  },
  {
    dayId: "depart",
    label: "1/18 酒々井",
    links: [
      {
        title: "酒々井 Outlet 攻略",
        note: "適合成田起飛日",
        href: "https://ajunfun.tw/shisui-outlet-guide/",
      },
    ],
  },
];
