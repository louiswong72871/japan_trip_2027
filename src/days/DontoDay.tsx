import { AlternativeActivity, AlternativeSlots, DaySchedule } from "../components/Alternatives";
import { MustBuy } from "../components/MustBuy";
import { DayPanel } from "../components/DayPanel";
import { SourceList } from "../components/SourceList";
import { TextLink } from "../components/TextLink";
import { TimeList } from "../components/TimeList";
import { TimeNotice } from "../components/TimeNotice";
import { Timeline, TimelinePeriods } from "../components/Timeline";
import { mustPayItem } from "../data/dayMustPay";
import { days } from "../data/pages";
import { refs } from "../data/refs";
import { supportPhotos } from "../data/supportPhotos";
import { useSelectedOptions } from "../hooks/useSelectedOptions";
import { FOX_JUHYO_ID, FoxJuhyoAlternative } from "./FoxJuhyoAlternative";

const day = days[4];
const EARLY_HOTEL_ID = "donto-afternoon-early-hotel";

export function DontoDay() {
  const options = useSelectedOptions();
  const juhyoSelected = options.selectedId("donto", "早上") === FOX_JUHYO_ID;
  const earlyHotel = options.selectedId("donto", "下午") === EARLY_HOTEL_ID;
  return (
    <DayPanel day={day}>
      <DaySchedule
        alternatives={
          <AlternativeSlots
            mainTabLabels={{ 早上: "新幹線＋循環巴士", 下午: "15:00 末班→直去松焚祭" }}
            mainTabDetails={{ 早上: "白石蔵王駅、循環巴士", 下午: "15:51 やまびこ141、西口巴士池" }}
            supplements={[
              {
                label: "早上",
                children: (
                  <AlternativeActivity
                    kind="trip"
                    id={FOX_JUHYO_ID}
                    tabLabel="樹冰"
                    tabDetail="沿用 1/13 日間"
                    tabImage={supportPhotos.juhyo}
                    title="改去樹冰（沿用 1/13 樹冰日間安排）"
                  >
                    <FoxJuhyoAlternative />
                  </AlternativeActivity>
                ),
              },
              {
                label: "下午",
                children: (
                  <AlternativeActivity
                    kind="trip"
                    id={EARLY_HOTEL_ID}
                    tabLabel="12:10 提早回酒店"
                    tabDetail="村內約 1 小時 20 分"
                    title="12:10 提早回程，回酒店再出發松焚祭"
                  >
                    <Timeline
                      items={[
                        {
                          title: "循環巴士回白石蔵王駅",
                          description: "12:10–12:46",
                          detail: (
                            <TimeList
                              times={[
                                "村內停留約 10:49–12:10（約 1 小時 20 分）",
                                "タケヤ交通白石蔵王山麓循環線；PDF 時刻表 2024-10-01 更新仍列 12:10／15:00",
                              ]}
                            />
                          ),
                        },
                        {
                          title: "新幹線回仙台",
                          description: "13:51–14:04",
                          detail: (
                            <TimeList
                              times={[
                                "12:46 到白石蔵王後乘 13:51 やまびこ 137號（12:51 やまびこ 135號只餘約 5 分，偏緊）",
                                "14:04 到仙台；西口徒歩約 3 分回酒店（另加 5F）",
                              ]}
                            />
                          ),
                          link: { href: refs.mapsHotelSendaiWalk.href, label: "Google 地圖：酒店步行至仙台駅" },
                        },
                        {
                          title: "酒店休息",
                          description: "約 14:20 後；16:20–16:40 再出門趕松焚祭",
                          detail: (
                            <TimeList
                              times={[
                                "盒裝伴手禮已改在 1/12 回程買",
                                "傍晚由酒店步行至西口巴士池，接晚上松焚祭",
                              ]}
                            />
                          ),
                        },
                      ]}
                    />
                  </AlternativeActivity>
                ),
              },
            ]}
          />
        }
        timeline={
          <TimelinePeriods
            periods={[
              {
                label: "早上",
                items: [
                  {
                    title: "酒店 5F 出發",
                    description: "09:10–09:15（估算）",
                    detail: (
                      <TimeList
                        times={[
                          "走仙台站西口（徒歩約 3 分）",
                          "入站轉 3 樓新幹線改札、4 樓 14 番線",
                          "發車前 20–25 分到月台",
                        ]}
                      />
                    ),
                    link: { href: refs.mapsHotelSendaiWalk.href, label: "Google 地圖：酒店步行至仙台駅" },
                  },
                  {
                    title: "新幹線往白石蔵王駅",
                    description: "09:41–09:55",
                    mustPay: mustPayItem("donto", "main", "新幹線自由席來回（仙台↔白石蔵王）"),
                    detail: (
                      <TimeList
                        selectable
                        listId="donto:main:shinkansen-outbound"
                        defaultSelectedId="09:41"
                        intro="趕 10:15 巴士"
                        times={[
                          { id: "08:07", label: "08:07 開、08:20 到，やまびこ 126號" },
                          { id: "08:40", label: "08:40 開、08:53 到，やまびこ 128號" },
                          { id: "09:41", label: "09:41 開、09:55 到，やまびこ 132號" },
                        ]}
                        note="仙台 14番線開，白石蔵王駅 2番線到。不要乘不停白石蔵王駅的はやぶさ／こまち。指定席用えきねっと再查。自由席價為第三方報價。"
                      />
                    ),
                    link: { href: refs.mapsShiroishiZao.href, label: "Google 地圖：白石蔵王駅" },
                  },
                  {
                    title: "循環巴士往狐狸村",
                    description: "10:15–10:49",
                    mustPay: mustPayItem("donto", "main", "循環巴士來回（白石蔵王↔狐狸村）（大人）"),
                    detail: (
                      <TimeList
                        selectable
                        listId="donto:main:bus-to-village"
                        defaultSelectedId="10:15"
                        intro={
                          <>
                            白石蔵王山麓循環線，對
                            <TextLink href={refs.takeya.href}>循環巴士時刻</TextLink>
                            。1/14 平日不能用山麓アクセス線
                          </>
                        }
                        times={[
                          { id: "10:15", label: "10:15 開、10:49 到" },
                          { id: "13:05", label: "13:05 開、13:39 到" },
                        ]}
                        note="白石蔵王駅前上車。錯過或滿員 10:15 可改乘 13:05，或改乘白石蔵王駅前的士。"
                      />
                    ),
                  },
                  {
                    title: "狐狸村",
                    description: "10:49–15:00",
                    mustPay: mustPayItem("donto", "main", "狐狸村入場"),
                    detail: (
                      <>
                        <TimeNotice
                          items={[
                            { time: "15:30", role: "最終入場" },
                            { time: "水曜", role: "定休" },
                            { time: "15:00 前", role: "要離開", note: "必須離場趕末班；園內官方賣店有キツネグッズ，離場前買" },
                          ]}
                        />
                        <TimeList
                          times={[
                            <>
                              無前售票，個人不用預約；詳見
                              <TextLink href={refs.foxHome.href}>宮城蔵王キツネ村官網</TextLink>
                            </>,
                            "暴風雪可縮短；雨天照常",
                            "公車班次疏",
                            "不要亂摸、追、手餵；用園方飼料",
                            "自備午餐",
                            "傍晚接松焚祭：主線乘 15:00 末班巴士→15:51 新幹線，到仙台後不回酒店，直去西口巴士池",
                          ]}
                        />
                      </>
                    ),
                    link: { href: refs.mapsFoxVillage.href, label: "Google 地圖：宮城蔵王キツネ村" },
                  },
                ],
              },
              {
                label: "下午",
                continueMainFrom: "早上",
                continueMainWhenIds: [FOX_JUHYO_ID],
                items: [
                  {
                    title: "循環巴士回白石蔵王駅",
                    description: "15:00–15:36",
                    detail: (
                      <TimeList
                        selectable
                        listId="donto:main:bus-from-village"
                        defaultSelectedId="15:00"
                        times={[
                          { id: "12:10", label: "12:10 開、12:46 到（惡天／改提早回酒店備選）" },
                          { id: "15:00", label: "15:00 開、15:36 到（末班；主線）" },
                        ]}
                        note="主線乘 15:00 趕 15:51 新幹線直去松焚祭。惡天提早關門或想回酒店再出發，改乘 12:10，並改選下午備選「12:10 提早回酒店」。錯過 15:00 末班請職員叫的士回白石蔵王駅。"
                      />
                    ),
                  },
                  {
                    title: "新幹線回仙台",
                    description: "15:51–16:05",
                    detail: (
                      <TimeList
                        selectable
                        listId="donto:main:shinkansen-return"
                        defaultSelectedId="15:51"
                        intro="末班循環巴士 15:36 到白石蔵王駅；主線趕松焚祭"
                        times={[
                          { id: "15:51", label: "15:51 開、16:05 到，やまびこ 141號（主線；轉乘約 15 分）" },
                          { id: "16:51", label: "16:51 開、17:05 到，やまびこ 143號（較穩，但傍晚到祭場偏晚）" },
                          { id: "13:51", label: "13:51 開、14:04 到，やまびこ 137號（配合 12:10 巴士）" },
                          { id: "12:51", label: "12:51 開、13:04 到，やまびこ 135號（12:46 到站後偏緊）" },
                          { id: "17:24", label: "17:24 開、17:39 到，やまびこ 67號（盛岡行；平日表標時刻變更）" },
                          { id: "17:51", label: "17:51 開、18:06 到，やまびこ 145號" },
                        ]}
                        note="白石蔵王駅 1番線開。主線 16:05 到仙台後不回酒店，西口出往巴士池趕松焚祭。指定席用えきねっと再查。"
                      />
                    ),
                  },
                  {
                    kind: "transport",
                    title: "仙台駅西口至巴士池（不回酒店）",
                    description: "約 16:05–16:20（估算）",
                    detail: (
                      <TimeList
                        times={[
                          "16:05 到仙台後由西口出，步行至西口巴士池（約 5–8 分）",
                          "盒裝伴手禮已改在 1/12 回程買，此段不停留購物",
                          "若改乘 16:51，到站約 17:05，巴士＋步行後約 17:40–18:00 到祭場",
                        ]}
                      />
                    ),
                    link: { href: refs.mapsHotelWestBusPool.href, label: "Google 地圖：酒店步行至西口巴士池" },
                  },
                ],
              },
              {
                label: "晚上",
                items: [
                  {
                    kind: "transport",
                    title: juhyoSelected
                      ? "回仙台後往西口巴士池"
                      : earlyHotel
                        ? "酒店出發，步行至西口巴士池"
                        : "西口巴士池出發",
                    description: juhyoSelected
                      ? "樹冰主線約 18:26 到仙台後出發；到祭場比狐狸村主線晚"
                      : earlyHotel
                        ? "16:20–16:40 出門（估算；趕 18:00 後到）"
                        : "約 16:15–16:30（接 15:51 新幹線；趕 18:00 前後到）",
                    detail: juhyoSelected
                      ? "樹冰主線高速巴士 17:18 開、18:26 到仙台，趕不上 16:20–16:40 由酒店出門。到站後往西口巴士池乘巴士。不要走路去大崎八幡宮（約 4.7 公里）"
                      : earlyHotel
                        ? "步行約 5–8 分。不要由酒店走路去（約 4.7 公里）；乘巴士"
                        : "主線不回酒店。不要走路去大崎八幡宮（約 4.7 公里）；乘巴士",
                    link: { href: refs.mapsHotelWestBusPool.href, label: "Google 地圖：酒店步行至西口巴士池" },
                  },
                  {
                    kind: "transport",
                    title: "乘巴士至龍宝寺入口",
                    description: "平時約 20–25 分",
                    detail: (
                      <TimeList
                        times={[
                          "平時由西口巴士池 13・14 番乘仙台市營巴士",
                          "當日交通規制，用大眾交通",
                          "臨時便與站位 2027 年未公布",
                          "規制時段預留 60–90 分",
                        ]}
                      />
                    ),
                    link: { href: refs.mapsRyuoji.href, label: "Google 地圖：龍宝寺入口" },
                  },
                  {
                    kind: "transport",
                    title: "步行至大崎八幡宮",
                    description: "約 8–10 分",
                    link: { href: refs.mapsOsakiHachimangu.href, label: "Google 地圖：大崎八幡宮" },
                  },
                  {
                    title: "大崎八幡宮松焚祭",
                    image: supportPhotos.dontosai,
                    description: "18:00 後到達（建議）；主線約 17:30–18:00 可到",
                    price: "參觀免費",
                    detail: (
                      <>
                        <TimeNotice
                          lead="2027 時刻未公布，以下按 2026 模式"
                          items={[
                            { time: "9:00–21:00", role: "受付", note: "御祈願受付" },
                            { time: "夕方／日沒頃", role: "點火", note: "2026 報道約 17:00 點火；2027 未公布" },
                            { time: "18:00 後", role: "建議到達", note: "點火後到；裸参り盡量此時段到" },
                            { time: "15 日未明", role: "開至", note: "火可燃至此時；不要把 15 日早晨當正場" },
                          ]}
                        />
                        <TimeList
                          times={[
                            <>
                              臨時交通見<TextLink href={refs.matsutaki.href}>松焚祭</TextLink>
                            </>,
                            "裸参り須事前向神社申請，旅客不要當日臨時加入",
                          ]}
                        />
                      </>
                    ),
                  },
                  {
                    kind: "transport",
                    title: "回酒店",
                    description: "祭後；現行平日末班約 21:52–21:59",
                    detail: (
                      <TimeList
                        times={[
                          "龍宝寺入口乘仙台市營巴士往仙台駅：S831–S866（県庁市役所経由）、S870–S880（晩翠通経由）",
                          "現行平日夜間仍有班，約 10–20 分一班至 20 時前後，其後較疏，末班約 21:52–21:59（2026-04-01 改正）",
                          "2027 祭當日臨時便尚未公布",
                        ]}
                      />
                    ),
                    link: { href: refs.mapsRyuoji.href, label: "Google 地圖：龍宝寺入口" },
                  },
                ],
              },
            ]}
          />
        }
        mustBuy={
          <MustBuy
            items={[
              {
                id: "donto-fox-goods",
                kind: "goods",
                periods: ["下午"],
                item: "狐狸村官方賣店グッズ",
                shop: { href: refs.mapsFoxVillage.href, label: "宮城蔵王キツネ村" },
                walk: "園內賣店",
                hours: "須 15:00 前離場趕末班巴士",
              },
            ]}
          />
        }
      />
      <SourceList
        links={[
          refs.foxHome,
          refs.foxCalendar,
          refs.foxAccess,
          refs.foxFacilities,
          refs.takeya,
          refs.takeyaLoopPdf,
          refs.accessLine,
          refs.sendaiShinkansenUpWd,
          refs.yamabiko126,
          refs.yamabiko132,
          refs.yamabiko141,
          refs.yamabiko143,
          refs.hotel,
          refs.mapsHotelSendaiWalk,
          refs.mapsShiroishiZao,
          refs.mapsFoxVillage,
          refs.matsutaki,
          refs.matutaki,
          refs.shrineTraffic,
          refs.sendaiBusRyuoji,
          refs.mapsHotelWestBusPool,
          refs.mapsRyuoji,
          refs.mapsOsakiHachimangu,
          refs.kkdayFoxPrivate,
        ]}
      />
    </DayPanel>
  );
}
