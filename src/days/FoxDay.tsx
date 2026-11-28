import { DayTopAlerts } from "../components/ConfirmableStatus";
import { AlternativeActivity, AlternativeSlots, DaySchedule } from "../components/Alternatives";
import { MustBuy, RestaurantCardBody } from "../components/MustBuy";
import { DayPanel } from "../components/DayPanel";
import { ShareLinks } from "../components/ShareLinks";
import { SourceList } from "../components/SourceList";
import { TextLink } from "../components/TextLink";
import { TimeList } from "../components/TimeList";
import { Timeline, TimelinePeriods } from "../components/Timeline";
import { days } from "../data/pages";
import { foodPhotos } from "../data/foodPhotos";
import { refs } from "../data/refs";

const day = days[2];

export function FoxDay() {
  return (
    <DayPanel day={day}>
      <DayTopAlerts ids={["fox-transport"]} />
      <DaySchedule
        alternatives={
          <AlternativeSlots
            visitModes={[
              {
                attractionId: "fox-village",
                defaultMode: "self",
                periods: [
                  {
                    label: "早上",
                    self: {
                      id: "fox-self-transit",
                      children: (
                        <Timeline
                    items={[
                      {
                title: "酒店 5F 出發",
                description: "09:10–09:15（估算）",
                detail: (
                  <TimeList
                    times={[
                      "走仙台站西口（官方徒步 3 分）",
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
                price: "自由席片道約 1,690 日圓",
                detail: (
                  <TimeList
                    selectable
                    listId="fox:main:shinkansen-outbound"
                    defaultSelectedId="09:41"
                    intro="現行平日表，趕 10:15 巴士第 1 便（出發前再對 2027年1月）："
                    times={[
                      { id: "08:07", label: "08:07 開、08:20 到，やまびこ 126號" },
                      { id: "08:40", label: "08:40 開、08:53 到，やまびこ 128號" },
                      { id: "09:41", label: "09:41 開、09:55 到，やまびこ 132號" },
                    ]}
                    note="仙台 14番線開，白石蔵王駅 2番線到。不要乘不停白石蔵王駅的はやぶさ／こまち。指定席用えきねっと再查。自由席價為第三方報價，出發前再對。"
                  />
                ),
                link: { href: refs.mapsShiroishiZao.href, label: "Google 地圖：白石蔵王駅" },
              },
                {
                title: "循環巴士往狐狸村",
                description: "10:15–10:49",
                price: "大人 1,000 日圓",
                detail: (
                  <TimeList
                    selectable
                    listId="fox:main:bus-to-village"
                    defaultSelectedId="10:15"
                    intro="タケヤ交通 白石蔵王山麓循環線；官方只標便數。1/12 平日不能用山麓アクセス線："
                    times={[
                      { id: "10:15", label: "10:15 開、10:49 到（第 1 便）" },
                      { id: "13:05", label: "13:05 開、13:39 到（第 2 便）" },
                    ]}
                    note="白石蔵王駅前上車，在站前等車。不定預約。錯過或滿員 10:15 可改乘 13:05 第 2 便，或改乘白石蔵王駅前的士。"
                  />
                ),
              },
                {
                title: "狐狸村",
                description: "10:49–15:00",
                price: "入場 1,500 日圓，現場現金",
                detail: (
                  <TimeList
                    times={[
                      "無前售票",
                      "冬季營業 9:00–16:00，最終入場 15:30",
                      "暴風雪可縮短；雨天照常",
                      "園內官方賣店有キツネグッズ，15:00 離場前買；售價出發前再對",
                      "15:00 必須離場趕末班",
                      "自備午餐",
                    ]}
                  />
                ),
                link: { href: refs.mapsFoxVillage.href, label: "Google 地圖：宮城蔵王キツネ村" },
              },
                    ]}
                    idScope="fox:早上"
                  />
                      ),
                    },
                    tour: {
                      id: "fox-morning-kkday-23981",
                      children: (
                        <>
                          <Timeline
                        items={[
                          {
                            kind: "transport",
                            title: "酒店或仙台駅接送出發",
                            description: "08:00–13:00 自選",
                            detail: (
                              <TimeList
                                times={[
                                  "JR仙台站或附近酒店接送，本酒店可用",
                                  "只去狐狸村，不是松島或樹冰團",
                                  "單程車程約 90 分；園內約 90 分",
                                  "日文司機、無導遊。按車計費",
                                  "約 4.5 小時，送回出發點。最少 1 人",
                                  "尚未下訂（2026-11-14 查）",
                                ]}
                              />
                            ),
                            link: { href: refs.mapsHotelSendaiWalk.href, label: "Google 地圖：酒店步行至仙台駅" },
                          },
                        ]}
                      />
                      <p className="text-base">
                        <TextLink href={refs.kkdayFoxPrivate.href}>KKday 23981</TextLink>
                      </p>
                        </>
                      ),
                    },
                  },
                  {
                    label: "下午",
                    self: {
                      id: "fox-self-transit",
                      children: (
                        <Timeline
                    items={[
                      {
                title: "循環巴士回白石蔵王駅",
                description: "15:00–15:36",
                price: "大人 1,000 日圓",
                detail: (
                  <TimeList
                    selectable
                    listId="fox:main:bus-from-village"
                    defaultSelectedId="15:00"
                    times={[
                      { id: "12:10", label: "12:10 開、12:46 到（第 1 便；惡天提早關門時）" },
                      { id: "15:00", label: "15:00 開、15:36 到（第 2 便／末班）" },
                    ]}
                    note="惡天提早關門可改乘 12:10 回白石蔵王駅；錯過 15:00 末班請職員叫的士回白石蔵王駅。"
                  />
                ),
              },
                {
                title: "新幹線回仙台",
                description: "16:51–17:05",
                price: "自由席片道約 1,690 日圓",
                detail: (
                  <TimeList
                    selectable
                    listId="fox:main:shinkansen-return"
                    defaultSelectedId="16:51"
                    intro="現行平日表。末班循環巴士 15:36 到白石蔵王駅（出發前再對 2027年1月）："
                    times={[
                      { id: "15:51", label: "15:51 開、16:05 到，やまびこ 141號（較緊）" },
                      { id: "16:51", label: "16:51 開、17:05 到，やまびこ 143號（較穩）" },
                      { id: "17:24", label: "17:24 開、17:39 到，やまびこ 67號（盛岡行；平日表標時刻變更）" },
                      { id: "17:51", label: "17:51 開、18:06 到，やまびこ 145號" },
                      { id: "18:49", label: "18:49 開、19:03 到，やまびこ 149號" },
                      { id: "19:50", label: "19:50 開、20:04 到，やまびこ 153號" },
                      { id: "21:09", label: "21:09 開、21:23 到，やまびこ 157號" },
                      { id: "21:28", label: "21:28 開、21:42 到，やまびこ 219號" },
                      { id: "23:13", label: "23:13 開、23:27 到，やまびこ 223號（末班）" },
                    ]}
                    note="白石蔵王駅 1番線開。走西口回酒店。指定席用えきねっと再查。"
                  />
                ),
              },
                    ]}
                    idScope="fox:下午"
                  />
                      ),
                    },
                    tour: {
                      id: "fox-morning-kkday-23981",
                      children: (
                        <>
                          <TimeList
                      times={[
                        "JR仙台站或附近酒店接送，本酒店可用",
                        "約 4.5 小時，送回出發點",
                      ]}
                    />
                    <p className="text-base">
                      <TextLink href={refs.kkdayFoxPrivate.href}>KKday 23981</TextLink>
                    </p>
                        </>
                      ),
                    },
                  },
                ],
              },
            ]}
            supplements={[
              {
                label: "晚上",
                children: (
                  <>
                    <AlternativeActivity
                      kind="restaurant"
                      id="fox-evening-zenjiro"
                      title="せり草庵滿座或未預約到，改去たんや善治郎駅前本店"
                      link={{ href: refs.mapsHotelZenjiro.href, label: "Google 地圖：酒店步行至善治郎駅前本店" }}
                    >
                      <RestaurantCardBody
                        name="たんや善治郎 仙台駅前本店"
                        hours="11:00–23:00，LO 22:30"
                        share={[{ href: refs.zenjiroReview.href, label: refs.zenjiroReview.title }]}
                      >
                        <TimeList
                          times={[
                            "平日 15:00–19:00 可致電預約（022-723-1877）",
                            "由酒店走西口約 5–8 分（估算）",
                          ]}
                        />
                      </RestaurantCardBody>
                    </AlternativeActivity>
                  </>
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
                items: [],
              },
              {
                label: "下午",
                items: [],
              },
              {
                label: "晚上",
                items: [
                  {
                    title: "せり草庵吃芹鍋",
                    description: "約 17:20 回酒店後；17:00–22:00，料理 LO 21:30",
                    detail: (
                      <>
                        <TimeList
                          times={[
                            "一月是根芹當季。宮城縣官方推薦此店的合鴨仙台せり鍋",
                            "官方：仙台駅徒歩 3 分；由酒店約 6–10 分（估算，含 5F）",
                            "平日 17:00–22:00，料理 LO 21:30；1/12 星期二有開",
                            "味太助本店這天定休",
                            "四人可先致電預約 022-217-1660；官方未標鍋物價格，出發前再對",
                          ]}
                        />
                        <ShareLinks
                          links={[
                            { href: refs.seriNabeOfficial.href, label: refs.seriNabeOfficial.title },
                            { href: refs.seriNabeFeature.href, label: refs.seriNabeFeature.title },
                            { href: refs.serisoan.href, label: refs.serisoan.title },
                          ]}
                        />
                      </>
                    ),
                    image: foodPhotos.seriNabe,
                    link: { href: refs.mapsHotelSerisoan.href, label: "Google 地圖：酒店步行至せり草庵" },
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
                id: "fox-goods",
                kind: "goods",
                periods: ["下午"],
                item: "狐狸村官方賣店グッズ",
                shop: { href: refs.mapsFoxVillage.href, label: "宮城蔵王キツネ村" },
                walk: "園內賣店",
                hours: "跟村落冬季營業 9:00–16:00；須 15:00 離場趕末班巴士",
                price: "售價出發前再對",
              },
            ]}
          />
        }
      />
      <SourceList
        links={[
          refs.foxHome,
          refs.foxCalendar,
          refs.takeya,
          refs.accessLine,
          refs.yamabiko132,
          refs.yamabiko141,
          refs.yamabiko143,
          refs.shiroishiDown,
          refs.foxAccess,
          refs.kkdayFoxPrivate,
          refs.mapsHotelSendaiWalk,
          refs.mapsHotelSendaiEast,
          refs.mapsShiroishiZao,
          refs.mapsFoxVillage,
          refs.foxFacilities,
          refs.serisoan,
          refs.seriNabeOfficial,
          refs.seriNabeFeature,
          refs.mapsHotelSerisoan,
          refs.zenjiroShops,
          refs.zenjiroReview,
          refs.mapsHotelZenjiro,
        ]}
      />
    </DayPanel>
  );
}
