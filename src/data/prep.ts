export const PREP_STORAGE_KEY = "sendai-2027-prep-checklist";

export type PrepItem = {
  id: string;
  label: string;
};

export type PrepGroup = {
  id: string;
  title: string;
  items: PrepItem[];
};

export const prepGroups: PrepGroup[] = [
  {
    id: "docs",
    title: "文件與支付",
    items: [
      { id: "passport", label: "護照" },
      { id: "tickets", label: "機票與酒店確認（存入手機）" },
      { id: "cash-card", label: "信用卡、日元現金" },
      { id: "ic-card", label: "交通 IC 或手機交通卡" },
      { id: "adapter", label: "日本 A 型插頭轉接器" },
      { id: "sim", label: "電話漫遊或日本 eSIM" },
    ],
  },
  {
    id: "clothes",
    title: "衣著（每人）",
    items: [
      { id: "base-layer", label: "高領發熱衣 3 件、發熱褲 2 條" },
      { id: "mid-layer", label: "毛衣或厚帽 T 2 件" },
      { id: "insulation", label: "輕羽絨或同等保暖層 1 件" },
      { id: "shell", label: "防風防水外套 1 件" },
      { id: "wind-pants", label: "防風內刷毛褲 1 條" },
      { id: "daily-pants", label: "長褲 2 條（東京、室內用）" },
      { id: "underwear", label: "內衣 10 件" },
      { id: "sleepwear", label: "睡衣 1 套" },
      { id: "hat-gloves", label: "防水保暖帽 1 頂、防水手套 2 副（一副弄濕可換）、面罩 1 件" },
      { id: "sunglasses", label: "墨鏡 1 副" },
      { id: "warm-socks", label: "厚毛襪或羊毛襪 6 雙" },
    ],
  },
  {
    id: "footwear",
    title: "鞋與防滑",
    items: [
      { id: "boots", label: "防水防滑雪靴 1 雙；若帶防滑雪爪則 1 副（冰爪只放寄艙喼，不要放背包；室內、車上要拆）" },
      { id: "waterproof-spray", label: "防水噴霧 1 支（四人共用）；出發前先噴好，若帶罐則放寄艙喼" },
    ],
  },
  {
    id: "carry",
    title: "攜帶用品（每人）",
    items: [
      { id: "power-bank", label: "移動電源 1 個（不超過 100Wh，只放登機背包前座下，不可寄艙）、充電線" },
      { id: "warmers", label: "暖包 10 片（銀山夜、狐狸村、樹冰各用；不夠可在當地便利店補）" },
      { id: "hand-cream", label: "護手霜 1 支、面霜 1 支、護唇膏 1 支" },
      { id: "sunscreen", label: "防曬乳 1 支（樹冰雪地反光）" },
      { id: "meds", label: "常用藥 1 份（常服藥，另備感冒、腸胃、止痛、膠布）" },
      { id: "toiletries", label: "盥洗用品 1 份（牙刷等）" },
      { id: "compression-bags", label: "壓縮袋 2 個（去程收冬衣，回程騰位放伴手禮）" },
      { id: "foldable-bag", label: "摺疊袋 1 個（放伴手禮）" },
      { id: "wet-bags", label: "濕衣袋或塑膠袋 3 個（濕襪、濕手套）" },
    ],
  },
  {
    id: "packing-place",
    title: "寄艙喼／登機背包",
    items: [
      { id: "checked-sharps", label: "冰爪、剪刀、刀片等利器只放寄艙喼，不要放背包" },
      { id: "checked-liquids", label: "超過 100ml 的面霜、防曬、護手霜放寄艙喼；100ml 或以下可放背包透明袋" },
      { id: "checked-clothes", label: "冬衣和壓縮袋放寄艙喼" },
      { id: "carry-essentials", label: "護照、證件、常用藥放登機背包，不要寄艙" },
    ],
  },
  {
    id: "camera",
    title: "若帶相機",
    items: [
      { id: "camera-body", label: "相機機身放登機背包，不要寄艙" },
      { id: "camera-batteries", label: "備用相機電池 2–3 塊（只放背包，電極遮好）；上山放外套內層保暖" },
      { id: "camera-cards", label: "記憶卡 2 張、擦鏡布、簡易防水袋或塑膠袋" },
      { id: "camera-condensation", label: "由雪地進入暖室前，先把相機放入密封袋，等回溫再開" },
    ],
  },
];

export const prepItemIds = prepGroups.flatMap((group) =>
  group.items.map((item) => item.id),
);
