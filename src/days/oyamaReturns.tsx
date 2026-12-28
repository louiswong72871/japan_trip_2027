import type { TimelineEntry } from "../components/Timeline";
import { TimeList } from "../components/TimeList";
import { refs } from "../data/refs";

export const tokyoReturn: TimelineEntry = {
  kind: "transport",
  title: "大山住宿",
  description: "東京駅出發 · 車程約 29–30 分，南口步行約 3 分",
  price: "IC 370 日圓",
  detail: <TimeList times={["丸ノ內線至池袋，轉東武東上線普通搭 3 站至大山。急行、快速、川越特急、準急不停大山。"]} note="現行末班接駁 00:13–00:30 東京駅至池袋 · 轉乘僅 5 分 · 00:35–00:40 普通至大山。" />,
  link: { href: refs.mapsTokyoOyama.href, label: "東京駅至大山駅" },
};

export const towerReturn: TimelineEntry = {
  kind: "transport",
  title: "大山住宿",
  description: "東京鐵塔步行約 15 分至浜松町駅，乘 JR 山手線至池袋",
  detail: <TimeList times={["池袋轉東武東上線普通搭 3 站至大山，南口步行約 3 分。"]} note="池袋現行普通末班 00:35–00:40。" />,
};
