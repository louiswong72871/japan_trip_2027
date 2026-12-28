import { SignatureFood, type MustBuyEntry } from "../components/MustBuy";
import { TextLink } from "../components/TextLink";
import { TimeList } from "../components/TimeList";
import { Timeline, type TimelineEntry } from "../components/Timeline";
import { mustPayItem } from "../data/dayMustPay";
import { foodPlaces } from "../data/foodPlaces";
import { refs } from "../data/refs";
import { sightPhotos } from "../data/sightPhotos";
import { supportPhotos } from "../data/supportPhotos";
import { foodPhotos } from "../data/foodPhotos";

/**
 * Shared 樹冰 daytime plan (1/13 main line), reused by the 1/14 樹冰 alternative.
 * 1/14 (Thu) and 1/13 (Wed) are both weekdays, so the weekday timetables are the same.
 */

const onsenTownHighlights = (
  <>
    <div className="signature-food-list">
      <SignatureFood
        name="午餐：蔵王カフェ＆バル Chotto"
        photoPlaceholder="蔵王カフェ＆バル Chotto"
        address={foodPlaces.chotto.address}
        mapsHref={foodPlaces.chotto.mapsHref}
      />
      <SignatureFood
        name="備選輕食：すのこの湯 かわらや"
        image={foodPhotos.kawarayaExterior}
        address={foodPlaces.kawaraya.address}
        mapsHref={foodPlaces.kawaraya.mapsHref}
      >
        <p>先致電 023-694-9007 確認營業。</p>
      </SignatureFood>
    </div>
    <TimeList
      times={[
        <>
          沿
          <TextLink href={refs.mapsTakayuDori.href}>高湯通り</TextLink>
          。觀光案內所逢星期二、三休息。
        </>,
        <>
          小食：
          <TextLink href={refs.mapsShirakaba.href}>白樺商店</TextLink>
          、
          <TextLink href={refs.mapsTakayuParlor.href}>TAKAYU温泉パーラー</TextLink>
        </>,
      ]}
    />
  </>
);

export function JuhyoDayGuide() {
  return (
      <section className="day-guide" aria-label="樹冰當日要點">
        <section>
          <h3 className="day-guide-heading">出發前要查</h3>
          <ol className="day-guide-steps">
            <li>
              <p className="day-guide-step-title">前一晚查<TextLink href={refs.tenkiZaoRopeway.href}>山腳天氣</TextLink>，出門前再查山頂</p>
              <ul className="day-guide-list">
                <li><TextLink href={refs.zaoResortStatus.href}>兩段纜車運行狀態</TextLink> · <TextLink href={refs.ropewayLiveCam.href}>山頂即時影像</TextLink></li>
                <li>兩條路線都要轉乘山麓線和山頂線，兩段可分開停駛。未公布時到山形駅再查，到山麓駅購票前再確認。</li>
              </ul>
            </li>
            <li>
              <p className="day-guide-step-title">兩段纜車運行、山頂視野清楚，早上上山看樹冰</p>
              <p className="day-guide-step-detail">乘蔵王ロープウェイ。不要搭中央纜車，也不要用澄川代替。</p>
            </li>
            <li>
              <p className="day-guide-step-title">停駛或山頂視野差・改行温泉街</p>
              <p className="day-guide-step-detail">出發前遇封路或巴士停駛就留在仙台駅。已到山形遇 Z90 停駛就從駅前 1 番回仙台。已到蔵王就從午餐接續，已訂直達車按原訂班次回程。</p>
            </li>
          </ol>
        </section>
      </section>
  );
}

export function JuhyoTicketExtras() {
  return (
  <section className="day-guide" aria-label="纜車票">
    <section>
      <h3 className="day-guide-heading">先決定是否預購優先票</h3>
      <ul className="day-guide-list">
        <li>要縮短上山排隊時間，先查<TextLink href={refs.ropewayTicket.href}>官網時段及餘票</TextLink>。只限山麓線上行。</li>
        <li>山頂線與回程照常排隊。只用官方購票連結，勿掃來歷不明的 QR 碼。</li>
        <li>預約時間只供參考，擠迫時可取消優先列。</li>
        <li>付款前核對日期及兩段纜車運行狀態。</li>
      </ul>
    </section>
    <section>
      <h3 className="day-guide-heading">天氣未定・到站確認運行再買一般票</h3>
      <ul className="day-guide-list">
        <li><TextLink href={refs.ropewayGuide.href}>地蔵山頂駅往復觀光票</TextLink>，成人 4,400 日圓，當日售票情況待確認。</li>
        <li>來回共 4 段，每段限乘 1 次。只到樹氷高原駅往復 2,200 日圓。</li>
      </ul>
    </section>
  </section>
  );
}

export function JuhyoEastDirectPlan({ day = 13 }: { day?: 13 | 14 }) {
  return (
    <>
      <JuhyoTicketExtras />
      <Timeline
        items={[
          {
            kind: "transport",
            title: "酒店出發（東口直達）",
            description: "約 07:40",
            detail: (
              <TimeList
                times={[
                  "酒店在西口；直達巴士在仙台駅東口 76番上車",
                  "徒歩約 15 分至東口 76番（含 5F）",
                  "平日表；07:00 去程與 10:30 回程只土日祝及 12/28–1/5，當日不開",
                  "座席指定預約制",
                ]}
              />
            ),
            link: { href: refs.mapsHotelEast76.href, label: "Google 地圖：酒店步行至仙台駅東口 76番" },
          },
          {
            kind: "transport",
            title: "蔵王温泉總站",
            description: "08:00–09:25 · 85 分 · 冬季直達巴士",
            mustPay: mustPayItem("juhyo", "direct", "冬季直達巴士來回（仙台東口↔蔵王温泉）"),
            detail: (
              <TimeList referenceTime="08:00"
                intro="仙台駅東口 76番 → 蔵王温泉バスターミナル"
                times={[
                  "08:00–09:25（85 分）",
                  "09:00–10:25",
                  "10:00–11:25",
                  "大人片道 2,800 日圓、小孩 1,400 日圓；無往復割引",
                  `2026-12-${day} 09:00起可致電宮城交通 022-261-5333（09:00–19:00），亦可網上預約。`,
                  `網上預約翌日起 7 日內付款，最遲 2027-01-0${day - 7}。已過付款期限先致電確認。`,
                  "往蔵王最遲前一天預約。無預約只可候補空位。",
                ]}
                note="冬季班次 2026-12-19 至 2027-03-14。未訂到座位，改由西口經山形轉車。"
              />
            ),
            link: { href: refs.directBus.href, label: refs.directBus.title },
            image: sightPhotos.zaoOnsenBusTerminal,
          },
          {
            highlight: true,
            title: "地蔵山頂看樹冰",
            description: "步行至纜車山麓駅 · 山麓線 08:30–17:00，最終上行 16:00",
            mustPay: mustPayItem("juhyo", "direct", "蔵王ロープウェイ 地蔵山頂往復（大人）"),
            image: supportPhotos.juhyo,
            detail: (
              <TimeList
                times={[
                  "由バスターミナル步行約 10–15 分至蔵王ロープウェイ山麓駅",
                  "山麓線 7 分至樹氷高原駅，轉山頂線 10 分至地蔵山頂駅，另計排隊。",
                  "強風停駛就留在温泉街。上山後沿原路轉車下山，預留排隊時間。",
                  "趕 15:30 直達車，最遲 14:55 從山麓駅步行回總站。",
                ]}
              />
            ),
            link: { href: refs.mapsZaoWalk.href, label: "Google 地圖：巴士總站步行至山麓駅" },
          },
          {
            highlight: true,
            title: "下山後午餐（温泉街）",
            description: "時間足夠才到高湯通り午餐，回程開車前 20 分到總站。",
            detail: onsenTownHighlights,
            link: { href: refs.mapsTakayuDori.href, label: "Google 地圖：蔵王温泉 高湯通り" },
          },
          {
            kind: "transport",
            title: "仙台駅",
            description: "15:30–16:55 · 85 分 · 冬季直達巴士",
            detail: (
              <TimeList referenceTime="15:30"
                intro="蔵王温泉バスターミナル → 仙台駅東口"
                times={[
                  "15:30–16:55",
                  "16:30–17:55",
                  "17:30–18:55（末班）",
                  "回酒店：東口徒歩約 15 分（含 5F）",
                ]}
                note="回仙台須於當日 12:00 前預約，未訂位只可候補。"
              />
            ),
            link: { href: refs.mapsZaoBusTerminal.href, label: "Google 地圖：蔵王温泉バスターミナル" },
          },
        ]}
        idScope="juhyo:早上:東口直達"
      />
    </>
  );
}

export const juhyoEastDirectMeta = {
  id: "juhyo-weather-east-direct",
  tabLabel: "直達巴士・轉纜車",
  tabDetail: "07:40 出門・東口 76 番須預約",
  title: "仙台駅東口直達蔵王温泉",
};

export function JuhyoOnsenTownPlan() {
  return (
    <>
<Timeline
  items={[
    {
      kind: "transport",
      title: "酒店出發（壞天）",
      description: "08:05 出門，步行約 4–5 分至西口 22 番",
      detail: (
        <TimeList
          times={[
            "沿青葉通り往旧エデン前，預留買票及排隊時間。",
            "壞天改温泉街，不必趕首班纜車",
          ]}
        />
      ),
      link: { href: refs.mapsHotelBus22.href, label: "Google 地圖：酒店步行至 22番" },
    },
    {
      kind: "transport",
      title: "山形駅前",
      description: "08:30–09:37 · 67 分 · 高速巴士",
      mustPay: mustPayItem("juhyo", "onsen", "高速巴士來回（仙台↔山形）"),
      detail: (
        <TimeList referenceTime="08:30"
          intro="仙台駅前 22 番 → 山交ビル → 山形駅前（約 67 分）"
          times={[
            "08:30–09:37 · 10:20 Z90，43 分",
            "08:45–09:52 · 10:20 Z90",
            "09:00–10:07 · 10:20 Z90，僅 13 分",
            "09:20–10:27 · 11:20 Z90",
            "09:30–10:37 · 11:20 Z90",
            "09:40–10:47 · 11:20 Z90",
          ]}
          note="山交ビル後一站下車，往 1 番候車。"
        />
      ),
    },
    {
      kind: "transport",
      title: "蔵王温泉總站",
      description: "10:20–10:57 · 37 分 · Z90",
      mustPay: mustPayItem("juhyo", "onsen", "蔵王巴士來回（去 Z90／回 C2）"),
      detail: (
        <TimeList referenceTime="10:20"
          intro="山形駅前 1 番 → 表蔵王口 → 樹氷橋 → 蔵王温泉總站（約 37 分）"
          times={[
            "10:20–10:57（接 8:30／8:45 高速巴士）",
            "11:20–11:57（接 9:00 起的班次）",
            "12:20–12:57",
            "13:20–13:57",
          ]}
          note="滿員可等下一班。路況安全才考慮的士（約 7,000 日圓）。Z90 停駛就從山形駅前 1 番乘高速巴士回仙台，末班 21:33。"
        />
      ),
      link: { href: refs.mapsYamagataBus1.href, label: "Google 地圖：山形駅前 1番" },
      image: sightPhotos.zaoOnsenBusTerminal,
    },
    {
      highlight: true,
      title: "高湯通り午餐、共同浴場",
      description: "11:00–12:30 午餐 90 分，下午浸温泉或提早回程",
      image: sightPhotos.zaoOnsenTownWinter,
      detail: (
        <>
          {onsenTownHighlights}
          <TimeList
            times={[
              <>13:00–14:00 可到<TextLink href="https://zaomountainresort.com/about/">上湯共同浴場</TextLink>，成人備 300 日圓零錢，帶毛巾。當日開放待確認。</>,
              "風雪加劇就提早折返。建議開車前 20 分回總站排隊，滿員須等下一班。",
            ]}
          />
        </>
      ),
      link: { href: refs.mapsTakayuDori.href, label: "Google 地圖：蔵王温泉 高湯通り" },
    },
    {
      kind: "transport",
      title: "山形駅前",
      description: "16:20–17:05 · 45 分 · C2",
      detail: (
        <TimeList referenceTime="16:20"
          intro="蔵王温泉總站 → 表蔵王口 → 山交ビル → 山形駅前（約 45 分）"
          times={[
            "15:20–16:05 · 16:13 轉乘僅 8 分，16:23 有 18 分",
            "16:20–17:05",
            "17:20–18:05",
            "18:40–19:25 · 19:33 轉乘僅 8 分，19:48 有 23 分",
            "19:50–20:27（末班；接 20:58，或末班高速巴士 21:33）",
          ]}
          note="備選 17:20。19:50 末班後乘的士往山形駅前（約 ¥7,000），接 21:33 高速巴士。"
        />
      ),
      link: { href: refs.mapsZaoBusTerminal.href, label: "Google 地圖：蔵王温泉バスターミナル" },
    },
    {
      kind: "transport",
      title: "仙台駅",
      description: "17:18–18:26 · 68 分 · 高速巴士",
      detail: (
        <TimeList referenceTime="17:18"
          intro="山形駅前 1 番 → 仙台駅前"
          times={[
            "16:23–17:31 · 轉乘 18 分",
            "17:18–18:26 · 轉乘 13 分",
            "18:18–19:26 · 轉乘 13 分",
            "19:33–20:41 · 轉乘僅 8 分",
            "19:48–20:56 · 轉乘 23 分",
            "20:58–22:06 · 轉乘 31 分",
            "21:33–22:41（末班）",
          ]}
          note="仙台駅西口步行約 3 分回酒店，再上 5 樓。21:33 末班後須另找車回仙台。"
        />
      ),
      link: { href: refs.mapsYamagataBus1.href, label: "Google 地圖：山形駅前 1番" },
    },
  ]}
/>
    </>
  );
}

export const juhyoOnsenTownMeta = {
  id: "juhyo-weather-onsen-town",
  tabLabel: "壞天・温泉街",
  tabDetail: "08:05 出門・午餐及浸温泉",
  tabImage: supportPhotos.zaoOnsenTown,
  title: "蔵王温泉街・巴士正常運行才出發",
};

export const juhyoMainMorningItems: TimelineEntry[] = [
                {
                  title: "酒店出發",
                  description: "05:45–05:50 · 5 分",
                  detail: (
                    <TimeList
                      times={[
                        "由酒店步行約 4–5 分至仙台站前 22番（青葉通り旧エデン）",
                        "西口出發，預留排隊及買票時間。",
                      ]}
                    />
                  ),
                  link: { href: refs.mapsHotelBus22.href, label: "Google 地圖：酒店步行至 22番" },
                },
                {
                  title: "山形駅前",
                  description: "06:10–07:17 · 67 分 · 高速巴士",
                  mustPay: mustPayItem("juhyo", "main", "高速巴士來回（仙台↔山形）"),
                  detail: (
                    <TimeList
                      selectable
                      listId="juhyo:main:highway-to-yamagata"
                      defaultSelectedId="06:10"
                      intro="仙台駅前 22 番 → 広瀬通一番町 → 山形県庁前 → 南高前 → 山交ビル → 山形駅前（67 分）"
                      times={[
                        { id: "06:10", label: "06:10–07:17 · 07:40 Z90，23 分" },
                        { id: "06:25", label: "06:25–07:32 · 07:40 Z90，僅 8 分" },
                        { id: "06:40", label: "06:40–07:47 · 08:40 Z90" },
                        { id: "07:00", label: "07:00–08:07 · 08:40 Z90" },
                        { id: "07:12", label: "07:12–08:19 · 08:40 Z90" },
                        { id: "07:30", label: "07:30–08:37 · 09:20 Z90" },
                      ]}
                      note="山交ビル後一站下車，往 1 番排隊。"
                    />
                  ),
                },
                {
                  title: "蔵王温泉總站",
                  description: "07:40–08:20 · 40 分 · Z90",
                  mustPay: mustPayItem("juhyo", "main", "蔵王巴士來回（去 Z90／回 C2）"),
                  detail: (
                    <TimeList
                      selectable
                      listId="juhyo:main:z90-to-zao"
                      defaultSelectedId="07:40"
                      intro="山形駅前 1 番 → 表蔵王口 → 樹氷橋 → 蔵王養鱒場前 → 蔵王温泉總站（首選班次 40 分）"
                      times={[
                        { id: "07:40", label: "07:40–08:20" },
                        { id: "08:40", label: "08:40–09:17" },
                        { id: "09:20", label: "09:20–09:57" },
                        { id: "10:20", label: "10:20–10:57" },
                        { id: "11:20", label: "11:20–11:57" },
                        { id: "12:20", label: "12:20–12:57" },
                        { id: "13:20", label: "13:20–13:57" },
                        { id: "14:20", label: "14:20–14:57" },
                      ]}
                      note="滿員改搭下一班或的士（約 7,000 日圓）。延誤時先查纜車及回程，巴士停駛就從山形駅前 1 番回仙台。"
                    />
                  ),
                  link: { href: refs.mapsYamagataBus1.href, label: "Google 地圖：山形駅前 1番" },
                },
                {
                  highlight: true,
                  guideTime: "約 08:30",
                  title: "地藏山頂看樹冰",
                  description: "步行至纜車山麓駅 · 山麓線 08:30–17:00，最終上行 16:00",
                  mustPay: mustPayItem("juhyo", "main", "蔵王ロープウェイ 地蔵山頂往復（大人）"),
                  image: supportPhotos.juhyo,
                  detail: (
                    <>
                      <TimeList
                        times={[
                          "由バスターミナル步行約 10–15 分至蔵王ロープウェイ山麓駅",
                          "山麓線 7 分至樹氷高原駅，轉山頂線 10 分至地蔵山頂駅，另計排隊。",
                          "山頂看樹冰後，原路轉纜車回山麓駅。強風停駛就改行温泉街。",
                          "建議最遲 14:30 到山頂站排隊下山，候車時間長就再提早。",
                        ]}
                      />
                    </>
                  ),
                  link: { href: refs.mapsZaoWalk.href, label: "Google 地圖：巴士總站步行至山麓駅" },
                },
                {
                  title: "山麓駅 36SHOP",
                  description: "下山買手信。時間緊就步行約 10–15 分回總站。",
                  link: { href: refs.mapsZaoRopeway.href, label: "蔵王ロープウェイ山麓駅" },
                },
];

export const juhyoMainAfternoonItems: TimelineEntry[] = [
                {
                  highlight: true,
                  title: "高湯通り午餐",
                  description: "15:40 前離開温泉街，預留約 20 分回總站。下山晚就改買外帶。",
                  detail: onsenTownHighlights,
                  link: { href: refs.mapsTakayuDori.href, label: "高湯通り" },
                },
                {
                  title: "山形駅前",
                  description: "16:20–17:05 · 45 分 · C2",
                  detail: (
                    <TimeList
                      selectable
                      listId="juhyo:main:c2-to-yamagata"
                      defaultSelectedId="16:20"
                      intro="蔵王温泉總站 → 表蔵王口 → 山交ビル → 山形駅前（約 45 分）"
                      times={[
                        { id: "14:20", label: "14:20–15:05" },
                        { id: "15:20", label: "15:20–16:05" },
                        { id: "16:20", label: "16:20–17:05" },
                        { id: "17:20", label: "17:20–18:05" },
                        { id: "18:40", label: "18:40–19:25" },
                        { id: "19:50", label: "19:50–20:27（末班）" },
                      ]}
                      note="16:00 前到總站排隊。16:20 滿員改乘 17:20。19:50 末班後請職員協助叫的士往山形駅（約 7,000 日圓）。"
                    />
                  ),
                  link: { href: refs.mapsZaoBusTerminal.href, label: "Google 地圖：蔵王温泉バスターミナル" },
                },
                {
                  title: "仙台駅",
                  description: "17:18–18:26 · 68 分 · 高速巴士",
                  detail: (
                    <TimeList
                      selectable
                      listId="juhyo:main:highway-to-sendai"
                      defaultSelectedId="17:18"
                      intro="山形駅前 1 番 → 仙台駅前（68 分）。"
                      times={[
                        { id: "17:18", label: "17:18–18:26 · 轉乘 13 分" },
                        { id: "18:18", label: "18:18–19:26 · 轉乘 13 分" },
                        { id: "19:33", label: "19:33–20:41 · 轉乘僅 8 分" },
                        { id: "19:48", label: "19:48–20:56 · 轉乘 23 分" },
                        { id: "20:58", label: "20:58–22:06 · 轉乘 31 分" },
                        { id: "21:33", label: "21:33–22:41（末班）" },
                      ]}
                      note="走西口回酒店，徒歩約 3 分，另加 5F。"
                    />
                  ),
                  link: { href: refs.mapsYamagataBus1.href, label: "Google 地圖：山形駅前 1番" },
                },
];

export const juhyoGoodsItems: MustBuyEntry[] = [
              {
                id: "juhyo-zao-shop",
                kind: "goods",
                periods: ["下午"],
                item: "蔵王ロープウェイ原創／山形伴手禮",
                image: foodPhotos.shop36,
                shop: { href: refs.mapsZaoRopeway.href, label: "山麓駅売店 36SHOP" },
                walk: "在蔵王ロープウェイ山麓駅；其後步行約 10–15 分至巴士總站",
                hours: "營業時間待確認。",
              },
];
