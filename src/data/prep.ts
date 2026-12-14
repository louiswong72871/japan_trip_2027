export const PREP_STORAGE_KEY = "sendai-2027-prep-checklist";

export type PrepItem = {
  id: string;
  label: string;
  qty?: number;
  qtyLabel?: string;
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
      { id: "base-layer", label: "高領發熱衣", qty: 3 },
      { id: "base-pants", label: "發熱褲", qty: 2 },
      { id: "mid-layer", label: "毛衣或厚帽 T", qty: 2 },
      { id: "insulation", label: "輕羽絨或同等保暖層", qty: 1 },
      { id: "shell", label: "防風防水外套", qty: 1 },
      { id: "wind-pants", label: "防風內刷毛褲", qty: 1 },
      { id: "daily-pants", label: "長褲（東京、室內用）", qty: 2 },
      { id: "underwear", label: "內衣", qty: 10 },
      { id: "sleepwear", label: "睡衣", qty: 1 },
      { id: "hat-gloves", label: "防水保暖帽", qty: 1 },
      { id: "gloves", label: "防水手套（一副弄濕可換）", qty: 2 },
      { id: "face-cover", label: "面罩", qty: 1 },
      { id: "sunglasses", label: "墨鏡", qty: 1 },
      { id: "warm-socks", label: "厚毛襪或羊毛襪", qty: 6 },
    ],
  },
  {
    id: "footwear",
    title: "鞋與防滑",
    items: [
      { id: "boots", label: "防水防滑雪靴", qty: 1 },
      { id: "ice-cleats", label: "防滑雪爪（只放寄艙喼，室內、車上要拆）", qty: 1 },
      {
        id: "waterproof-spray",
        label: "防水噴霧（四人共用）；出發前先噴好，若帶罐則放寄艙喼",
        qty: 1,
      },
    ],
  },
  {
    id: "carry",
    title: "攜帶用品（每人）",
    items: [
      {
        id: "power-bank",
        label: "移動電源（不超過 100Wh，只放登機背包前座下，不可寄艙）",
        qty: 1,
      },
      { id: "cables", label: "充電線", qty: 1 },
      {
        id: "warmers",
        label: "暖包（銀山夜、狐狸村、樹冰各用；不夠可在當地便利店補）",
        qty: 10,
      },
      { id: "hand-cream", label: "護手霜", qty: 1 },
      { id: "face-cream", label: "面霜", qty: 1 },
      { id: "lip-balm", label: "護唇膏", qty: 1 },
      { id: "sunscreen", label: "防曬乳（樹冰雪地反光）", qty: 1 },
      { id: "meds", label: "常用藥（常服藥，另備感冒、腸胃、止痛、膠布）", qty: 1 },
      { id: "toiletries", label: "盥洗用品（牙刷等）", qty: 1 },
      { id: "compression-bags", label: "壓縮袋（去程收冬衣，回程騰位放伴手禮）", qty: 2 },
      { id: "foldable-bag", label: "摺疊袋（放伴手禮）", qty: 1 },
      { id: "wet-bags", label: "濕衣袋或塑膠袋（濕襪、濕手套）", qty: 3 },
    ],
  },
  {
    id: "packing-place",
    title: "寄艙喼／登機背包",
    items: [
      { id: "checked-sharps", label: "冰爪、剪刀、刀片等利器只放寄艙喼，不要放背包" },
      {
        id: "checked-liquids",
        label: "超過 100ml 的面霜、防曬、護手霜放寄艙喼；100ml 或以下可放背包透明袋",
      },
      { id: "checked-clothes", label: "冬衣和壓縮袋放寄艙喼" },
      { id: "carry-essentials", label: "護照、證件、常用藥放登機背包，不要寄艙" },
    ],
  },
  {
    id: "local-buy",
    title: "當地要買",
    items: [
      {
        id: "nerunoda",
        label: "House ネルノダ 睡眠＋疲労感ケア（便利店、藥妝）",
      },
    ],
  },
  {
    id: "camera",
    title: "若帶相機",
    items: [
      { id: "camera-body", label: "相機機身（放登機背包，不要寄艙）", qty: 1 },
      {
        id: "camera-batteries",
        label: "備用相機電池（只放背包，電極遮好；上山放外套內層保暖）",
        qtyLabel: "2–3",
      },
      { id: "camera-cards", label: "記憶卡", qty: 2 },
      { id: "lens-cloth", label: "擦鏡布", qty: 1 },
      { id: "camera-cover", label: "簡易防水袋或塑膠袋", qty: 1 },
      {
        id: "camera-condensation",
        label: "由雪地進入暖室前，先把相機放入密封袋，等回溫再開",
      },
    ],
  },
];

export const prepItemIds = prepGroups.flatMap((group) =>
  group.items.map((item) => item.id),
);

export function prepQtyText(item: PrepItem): string | undefined {
  if (item.qtyLabel) {
    return item.qtyLabel;
  }
  if (item.qty != null) {
    return String(item.qty);
  }
  return undefined;
}
