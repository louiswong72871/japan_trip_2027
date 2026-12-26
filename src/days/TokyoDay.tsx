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
import { sightPhotos } from "../data/sightPhotos";
import { foodPhotos } from "../data/foodPhotos";
import { foodPlaces } from "../data/foodPlaces";
import { supportPhotos } from "../data/supportPhotos";

const day = days[5];

export function TokyoDay() {
  return (
    <DayPanel day={day}>
      <DaySchedule
        alternatives={
          <AlternativeSlots
            mainTabLabels={{
              下午: "teamLab",
              晚上: "丸の内燈飾",
            }}
            mainTabDetails={{
              下午: "teamLab Planets",
              晚上: "東京駅丸の内南口、丸の内仲通り、KITTEガーデン",
            }}
            mainTabImages={{
              下午: supportPhotos.teamlabPlanets,
              晚上: supportPhotos.marunouchi,
            }}
            supplements={[
              {
                label: "早上",
                children: (
                  <>
                    <AlternativeActivity kind="trip" id="tokyo-morning-outlet-bus" tabLabel="巴士" tabDetail="仙台駅前50番 仙台港線" title="改乘宮城交通巴士往 outlet">
                      <Timeline
                        items={[
                          {
                            kind: "transport",
                            title: "仙台駅前 50 番のりば乘仙台港線",
                            description: "平日 09:50 開；約 40 分",
                            price: "單程 630 日圓",
                            detail: (
                              <TimeList
                                times={[
                                  "50 番のりば在仙台駅西口、リッチモンドホテルプレミア前",
                                  "往「仙台港フェリー」，在「アウトレット仙台港」下車",
                                  "平日由仙台駅前開出：08:29、09:50、12:55、15:42",
                                ]}
                              />
                            ),
                            link: { href: refs.miyagiBusSendaiPortWd.href, label: "仙台駅前50番 發車時刻" },
                          },
                          {
                            kind: "transport",
                            title: "回程巴士往仙台駅前",
                            description: "仙台港フェリーターミナル 10:20 或 12:25 開",
                            detail: (
                              <TimeList
                                times={[
                                  "回程經「アウトレット仙台港」，比渡輪碼頭遲幾分開出",
                                  "平日回仙台駅前：10:20、12:25、15:00、17:20（渡輪碼頭開出）",
                                  "乘 12:25 回程約 13:08 到仙台駅前，趕不上 12:31 はやぶさ16號，要改乘 13:31 はやぶさ18號（15:04 到東京）",
                                  "乘 10:20 回程只可逛約 10 分鐘",
                                ]}
                              />
                            ),
                            link: { href: refs.miyagiBusSendaiPortReturnWd.href, label: "仙台港フェリーターミナル 回程時刻" },
                          },
                        ]}
                      />
                    </AlternativeActivity>
                    <AlternativeActivity kind="trip" id="tokyo-morning-outlet-taxi" tabLabel="的士" tabDetail="2525タクシー 定額" title="仙石線停駛或天氣差，改乘定額的士">
                      <Timeline
                        items={[
                          {
                            kind: "transport",
                            title: "2525タクシー 仙台駅↔三井アウトレットパーク 仙台港",
                            description: "單程定額 3,000 日圓",
                            detail: (
                              <TimeList
                                times={[
                                  <>
                                    <TextLink href={refs.mopSendaiAccess.href}>公式アクセス</TextLink>
                                    ：仙台駅與 outlet 之間定額 3,000 日圓
                                  </>,
                                  "outlet 的士站在觀覽車側入口前",
                                  "回程約 12:00 前到仙台駅 3 樓取行李，仍可趕 12:31 はやぶさ16號",
                                ]}
                              />
                            ),
                            link: { href: refs.mapsOutletSendaiStation.href, label: "Google 地圖：outlet 至仙台駅" },
                          },
                        ]}
                      />
                    </AlternativeActivity>
                    <AlternativeActivity kind="trip" id="tokyo-morning-skip-outlet" tabLabel="不去 outlet" tabDetail="直接乘新幹線" title="outlet 不順或太累，取消早上行程">
                      <Timeline
                        items={[
                          {
                            title: "留在仙台駅一帶，照乘 12:31 はやぶさ16號",
                            description: "12:31–14:08",
                            detail: (
                              <TimeList
                                times={[
                                  "行李寄仙台駅 BAGGAGE STORAGE+，或帶行李直接乘車",
                                  "之後行程不變：東京駅 → 大山住宿放行李 → teamLab → 丸の内燈飾",
                                ]}
                              />
                            ),
                            link: { href: refs.mapsSendaiTokyo.href, label: "Google 地圖：仙台駅至東京駅" },
                          },
                          {
                            kind: "transport",
                            title: "錯過 12:31 的下一班",
                            description: "13:31 はやぶさ18號 → 15:04 到東京",
                            detail: (
                              <TimeList
                                times={[
                                  "13:25 やまびこ56號 → 15:24 到東京",
                                  "15:04 到東京，約 16:00–16:15 到大山住宿（估算）",
                                  "teamLab 入場時段改選 17:00 或之後；晚上丸の内燈飾照去",
                                ]}
                              />
                            ),
                          },
                        ]}
                      />
                    </AlternativeActivity>
                  </>
                ),
              },
              {
                label: "下午",
                children: (
                  <>
                    <AlternativeActivity kind="trip" id="tokyo-afternoon-kitte-garden" tabLabel="KITTE" tabDetail="KITTEガーデン" tabImage={supportPhotos.kitteGarden} title="入住後改走 KITTEガーデン，再接晚上丸の内">
                      <Timeline
                        items={[
                          {
                            kind: "transport",
                            title: "由大山駅出發往東京駅",
                            description: "車上約 29–30 分；門到門約 50–70 分（估算）",
                            detail: (
                              <TimeList
                                times={[
                                  "南口步行約 3 分，東武東上線至池袋，轉丸ノ內線至東京",
                                  "急行、快速、川越特急、準急都不停大山，須乘普通",
                                ]}
                              />
                            ),
                            link: { href: refs.mapsOyamaMarunouchi.href, label: "Google 地圖：大山駅至東京駅" },
                          },
                          {
                            title: "KITTEガーデン",
                            image: supportPhotos.kitteGarden,
                            description: "平日 11:00–23:00",
                            price: "免費",
                            detail: (
                              <>
                                <TimeNotice
                                  items={[
                                    { time: "23:00", role: "開至", note: "1/15（五）；惡劣天氣可能關閉" },
                                  ]}
                                />
                                <TimeList
                                  times={[
                                    "6 樓屋頂，JR 東京駅步行約 1 分",
                                    "之後步行接丸の内仲通り（16:00 後點燈）",
                                  ]}
                                />
                              </>
                            ),
                            link: { href: refs.mapsKitteGarden.href, label: "Google 地圖：KITTEガーデン" },
                          },
                        ]}
                      />
                    </AlternativeActivity>
                    <AlternativeActivity kind="trip" id="tokyo-afternoon-tokyo-tower" tabLabel="東京鐵塔" tabDetail="港區・増上寺／芝公園" tabImage={supportPhotos.tokyoTower} title="入住後睇東京鐵塔（港區），再接晚上丸の内">
                      <Timeline
                        items={[
                          {
                            kind: "transport",
                            title: "由大山駅出發往浜松町",
                            description: "車上約 44 分一例；門到門約 60–75 分（估算）",
                            detail: (
                              <>
                                <TimeList
                                  times={[
                                    "南口步行約 3 分，東武東上線至池袋，轉 JR 山手線外回り至浜松町（乗換 1 次）",
                                    "駅探 2026-12-05 一例：大山 07:00 開、浜松町 07:44 到，IC 510 日圓",
                                    "亦可池袋轉丸ノ內線至東京再轉 JR 至浜松町",
                                  ]}
                                />
                              </>
                            ),
                            link: { href: refs.mapsOyamaHamamatsu.href, label: "Google 地圖：大山駅至浜松町駅" },
                          },
                          {
                            kind: "transport",
                            title: "浜松町駅北口步行",
                            description: "公式約 15 分至東京鐵塔",
                            detail: (
                              <TimeList
                                times={[
                                  <>
                                    <TextLink href={refs.tokyoTowerAccess.href}>東京鐵塔アクセス</TextLink>
                                    ：JR 浜松町北口徒歩約 15 分；都營大門 A6 約 10 分、御成門 A1 約 6 分
                                  </>,
                                  "沿途可經芝公園／増上寺再上鐵塔；不要繞商店街清單",
                                ]}
                              />
                            ),
                            link: { href: refs.mapsHamamatsuTokyoTower.href, label: "Google 地圖：浜松町駅至東京鐵塔" },
                          },
                          {
                            title: "増上寺／芝公園（順路）",
                            description: "大殿現行 6:00–17:30",
                            price: "境內免費；堂內另計",
                            detail: (
                              <TimeList
                                times={[
                                  <>
                                    <TextLink href={refs.zojoji.href}>増上寺</TextLink>
                                    大殿本堂現行 6:00–17:30；安國殿 9:00–17:00
                                  </>,
                                  "芝公園在鐵塔腳下，可拍照後續上行",
                                ]}
                              />
                            ),
                          },
                          {
                            title: "東京鐵塔 Main Deck",
                            image: supportPhotos.tokyoTower,
                            description: "9:00–23:00；最終入場 22:30",
                            price: "大人 1,500 日圓（現行）",
                            detail: (
                              <>
                                <TimeNotice
                                  items={[
                                    { time: "22:30 前", role: "要到櫃位", note: "Main Deck 最終入場" },
                                    { time: "22:15 前", role: "要到櫃位", note: "Top Deck Tour 最終入場；WEB 大人 3,300 日圓" },
                                    { time: "16:00 前", role: "要離開", note: "下午主線建議此時前離開，改往東京駅接晚上丸の内" },
                                  ]}
                                />
                                <TimeList
                                  times={[
                                    <>
                                      票種與價目見
                                      <TextLink href={refs.tokyoTowerFees.href}>公式料金・營業時間</TextLink>
                                    </>,
                                    "下午主線只需 Main Deck 即可；Top Deck 視時間與天氣",
                                  ]}
                                />
                              </>
                            ),
                            link: { href: refs.mapsOyamaTokyoTower.href, label: "Google 地圖：大山駅至東京鐵塔" },
                          },
                          {
                            kind: "transport",
                            title: "往東京駅丸の内接燈飾",
                            description: "JR 浜松町至東京約 6–10 分",
                            detail: (
                              <TimeList
                                times={[
                                  "鐵塔步行回浜松町北口，乘 JR 山手線或京浜東北線至東京駅（現行約 6–10 分）",
                                  "出丸の内南口接仲通り；16:00 後點燈",
                                  "門到門另加步行",
                                ]}
                              />
                            ),
                            link: { href: refs.mapsTokyoTowerMarunouchi.href, label: "Google 地圖：東京鐵塔至東京駅丸の内" },
                          },
                        ]}
                      />
                    </AlternativeActivity>
                  </>
                ),
              },
              {
                label: "晚上",
                children: (
                  <>
                    <AlternativeActivity kind="trip" id="tokyo-evening-shibuya-sky" tabLabel="SHIBUYA SKY" tabDetail="SHIBUYA SKY" tabImage={supportPhotos.shibuyaSky} title="改看 SHIBUYA SKY（與 1/16 同一晚間備選）">
                      <Timeline
                        items={[
                          {
                            kind: "transport",
                            title: "由下午所在地往渋谷",
                            description: "15:00 後時段",
                            ticket: {
                              price: "¥3,400",
                              hours: "10:00–22:30（最終入場 21:20）",
                              location: "渋谷スクランブルスクエア",
                              sale: "2027-01-02 00:00（日本時間）開賣 1/15 票；前一日可免費取消",
                              link: { href: refs.skyTickets.href, label: "日時指定券" },
                            },
                            detail: (
                              <>
                                <TimeList
                                  times={[
                                    "若下午在豐洲：豊洲至渋谷",
                                    "若下午在東京駅／KITTE：JR 山手線至渋谷",
                                    "若下午在東京鐵塔／浜松町：JR 至渋谷",
                                    "強風或關屋頂",
                                  ]}
                                />
                              </>
                            ),
                            link: { href: refs.mapsTokyoSky.href, label: "Google 地圖：東京駅至 SHIBUYA SKY" },
                          },
                          {
                            kind: "transport",
                            title: "回大山",
                            description: "SKY 後；現行池袋普通末班 00:35",
                            detail: (
                              <TimeList
                                times={[
                                  "渋谷駅乘東京メトロ副都心線或 JR 山手線至池袋，轉東武東上線普通至大山（急行、快速、川越特急、準急都不停大山）",
                                  "南口步行約 3 分",
                                  "現行末班一例：渋谷 00:08 副都心線池袋行，池袋轉 00:35 東武普通，00:40 到大山。",
                                ]}
                              />
                            ),
                            link: { href: refs.mapsShibuyaOyama.href, label: "Google 地圖：渋谷駅至大山駅" },
                          },
                        ]}
                      />
                    </AlternativeActivity>
                    <AlternativeActivity kind="trip" id="tokyo-evening-illumilia" tabLabel="ILLUMILIA" tabDetail="TOKYO ILLUMILIA" tabImage={supportPhotos.tokyoStation} title="改看八重洲側 TOKYO ILLUMILIA">
                      <Timeline
                        items={[
                          {
                            kind: "transport",
                            title: "由下午所在地往日本橋さくら通り",
                            description: "16:30–23:30",
                            detail: (
                              <>
                                <TimeNotice
                                  items={[
                                    { time: "23:00", role: "開至", note: "KITTEガーデン 1/15（五）；可先或後再上看" },
                                  ]}
                                />
                                <TimeList
                                  times={[
                                    <>
                                      <TextLink href={refs.tokyoIllumilia.href}>TOKYO ILLUMILIA</TextLink>
                                      點至 2027-02-14；16:30–23:30（現行）
                                    </>,
                                    "若已在丸の内／東京駅：八重洲側步行前往",
                                    "若下午在東京鐵塔：JR 浜松町至東京後步行八重洲側",
                                    "若下午在豐洲：有樂町線至有樂町或東京，再步行",
                                    "看完後由東京駅丸ノ內線至池袋，轉東武東上線普通至大山（急行、快速、川越特急、準急都不停大山）；車上約 29–30 分，IC 370 日圓。南口步行約 3 分。現行末班一例：東京駅 00:13 丸ノ內線池袋行，池袋轉 00:35 東武普通，00:40 到大山（駅探 2026-12-04）。",
                                  ]}
                                />
                              </>
                            ),
                            link: { href: refs.mapsIllumilia.href, label: "Google 地圖：TOKYO ILLUMILIA" },
                          },
                        ]}
                      />
                    </AlternativeActivity>
                    <AlternativeActivity kind="trip" id="tokyo-evening-tokyo-tower" tabLabel="鐵塔夜景" tabDetail="東京鐵塔 Main Deck" tabImage={supportPhotos.tokyoTowerNight} title="改登東京鐵塔夜景">
                      <Timeline
                        items={[
                          {
                            kind: "transport",
                            title: "由下午所在地往東京鐵塔",
                            description: "Main Deck 開至 23:00；最終入場 22:30",
                            price: "大人 1,500 日圓（現行）",
                            detail: (
                              <>
                                <TimeNotice
                                  items={[
                                    { time: "22:30", role: "最終入場", note: "Main Deck；Top Deck 最終 22:15" },
                                  ]}
                                />
                                <TimeList
                                  times={[
                                    <>
                                      票種見
                                      <TextLink href={refs.tokyoTowerFees.href}>公式料金・營業時間</TextLink>
                                    </>,
                                    "若下午已在港區：步行或短程續登夜景",
                                    "若在東京駅／丸の内：JR 至浜松町（約 6–10 分）再徒歩約 15 分",
                                    "若在豐洲：先至有樂町或浜松町再轉",
                                    "回程：徒歩浜松町→JR／地鐵至池袋→東武普通至大山。須趕上池袋現行普通末班約 00:35",
                                  ]}
                                />
                              </>
                            ),
                            link: { href: refs.mapsOyamaTokyoTower.href, label: "Google 地圖：大山駅至東京鐵塔" },
                          },
                        ]}
                      />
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
                items: [
                {
                title: "酒店退房，行李寄仙台駅",
                description: "約 09:10–09:45（估算）",
                detail: (
                  <TimeList
                    times={[
                      "11:00 前退房；帶行李由西口步行至仙台駅",
                      <>
                        <TextLink href={refs.jrSendaiBaggageStorage.href}>仙台駅 3 樓 BAGGAGE STORAGE+</TextLink>
                        （指定席券売機橫）：每日 9:30–19:00
                      </>,
                      "可寄大型行李；L 三邊合計 ≤160cm ¥1,000／件・日，LL 超過 160cm ¥2,000／件・日（均 ≤30kg）",
                      "9:30 開門後寄放；連步行、站內移動與排隊約 09:40–09:45 完成（估算）",
                      <>
                        備選：
                        <TextLink href={refs.richmondSendaiLuggage.href}>酒店前台</TextLink>
                        當日免費寄存；西口 LW 櫃偏細，29 吋以站內有人櫃為準
                      </>,
                    ]}
                  />
                ),
                link: { href: refs.mapsHotelSendaiWalk.href, label: "Google 地圖：酒店步行至仙台駅" },
              },
                {
                kind: "transport",
                title: "仙石線往中野栄",
                description: "あおば通 09:48 開 → 中野栄 10:09 到",
                detail: (
                  <TimeList
                    times={[
                      "寄完行李後由站內前往あおば通，出口 1 入仙石線",
                      "仙石線普通、松島海岸・石巻方面，車上約 21 分",
                      <>
                        平日班次見{" "}
                        <TextLink href={refs.jrAobaSensekiDownWd.href}>あおば通駅 仙石線時刻表</TextLink>
                      </>,
                      "連步行、候車與站內移動，門到門約 30–35 分（估算，含冬季緩衝）",
                    ]}
                    note="錯過 09:48 可乘 09:56（中野栄 10:17 到）或下一班；9:30 前不能寄站內有人櫃。"
                  />
                ),
                link: { href: refs.mapsAobaNakanosakae.href, label: "Google 地圖：あおば通駅至中野栄駅" },
              },
                {
                kind: "transport",
                title: "中野栄駅步行至三井アウトレットパーク 仙台港",
                description: "約 10:10 出站 → 約 10:20 到",
                detail: (
                  <TimeList
                    times={[
                      <>
                        <TextLink href={refs.mopSendaiAccess.href}>公式アクセス</TextLink>
                        ：中野栄駅徒歩約 8 分
                      </>,
                      "冬天路面濕滑，預留約 10 分",
                    ]}
                  />
                ),
                link: { href: refs.mapsNakanosakaeOutletWalk.href, label: "Google 地圖：中野栄駅步行至 outlet" },
              },
                {
                title: "三井アウトレットパーク 仙台港",
                description: "約 10:20–11:10",
                detail: (
                  <>
                    <TimeNotice
                      items={[
                        { time: "11:10", role: "要離開", note: "步行回中野栄駅趕 11:21" },
                      ]}
                    />
                    <TimeList
                      times={[
                        "可逛約 1 小時",
                        "サウスモール 2 樓 LL 櫃最大，官方沒公布尺寸，不帶 29 吋入內",
                      ]}
                    />
                  </>
                ),
                link: { href: refs.mapsNakanosakaeOutletWalk.href, label: "Google 地圖：三井アウトレットパーク 仙台港" },
              },
                {
                kind: "transport",
                title: "仙石線回あおば通",
                description: "中野栄 11:21 開 → あおば通 11:42 到",
                detail: (
                  <TimeList
                    times={[
                      "outlet 步行約 8–10 分回中野栄駅",
                      "仙石線普通、あおば通方面，車上約 21 分",
                      <>
                        平日班次見{" "}
                        <TextLink href={refs.jrNakanosakaeUpWd.href}>中野栄駅 仙石線時刻表</TextLink>
                      </>,
                      "到あおば通後前往 3 樓 BAGGAGE STORAGE+ 取行李",
                    ]}
                    note="錯過 11:21 可乘 11:31（あおば通 11:52 到）或 11:41（12:02 到）。"
                  />
                ),
                link: { href: refs.mapsOutletSendaiStation.href, label: "Google 地圖：outlet 至仙台駅" },
              },
                {
                title: "BAGGAGE STORAGE+ 取回行李，往新幹線月台",
                description: "約 11:50–12:10（估算）",
                detail: (
                  <TimeList
                    times={[
                      <>
                        <TextLink href={refs.jrSendaiBaggageStorage.href}>仙台駅 3 樓 BAGGAGE STORAGE+</TextLink>
                        取回行李（19:00 前；當日須於營業結束前取）
                      </>,
                      "櫃位在指定席券売機橫，靠近新幹線驗票口",
                      "冬天建議發車前 20–25 分已到月台",
                    ]}
                  />
                ),
                link: { href: refs.jrSendaiBaggageStorage.href, label: "仙台駅 BAGGAGE STORAGE+" },
              },
                {
                title: "はやぶさ16號",
                description: "12:31–14:08",
                ticket: {
                  price: "約 ¥11,430",
                  location: "仙台駅 13 番線乘車，東京駅 21 番線下車",
                  link: { href: refs.seatSale.href, label: "指定席開賣說明" },
                },
                detail: (
                  <TimeList
                    times={[
                      <>
                        仙台至東京，約 1 小時 37 分；13 番線發車，東京 21 番線到（
                        <TextLink href={refs.hayabusa16.href}>列車時刻</TextLink>）
                      </>,
                      "用えきねっと e票，普通車全車指定席",
                      <>
                        座位預計{" "}
                        <TextLink href={refs.seatSale.href}>2026-12-15 10:00（日本時間）開賣</TextLink>
                      </>,
                      "東北新幹線不需預訂超大型行李位；三邊合計 250cm 以內、每件 30kg 以下、最多 2 件免費，置物處先到先用",
                    ]}
                    note="錯過 12:31 可改 13:25 やまびこ56號（15:24 到）或 13:31 はやぶさ18號（15:04 到）。"
                  />
                ),
                link: { href: refs.mapsSendaiTokyo.href, label: "Google 地圖：仙台駅至東京駅" },
              },
                {
                title: "抵達東京駅",
                description: "14:08",
                detail: (
                  <TimeList
                    times={[
                      "出新幹線後轉丸ノ內線至池袋，再轉東武東上線至大山",
                    ]}
                  />
                ),
              },
                {
                title: "赴大山駅放行李",
                description: "車上約 29–30 分；約 15:05–15:20 到（估算）",
                mustPay: mustPayItem("tokyo", "main", "東京駅至大山（IC）"),
                detail: (
                  <TimeList
                    times={[
                      "東京駅丸ノ內線至池袋，轉東武東上線至大山",
                      "車上約 29–30 分，轉乘 1 次（駅探 2026-11-07 表）",
                      "連出閘、轉乘與南口步行，門到門約 50–70 分（估算，帶行李）",
                    ]}
                  />
                ),
                link: { href: refs.mapsTokyoOyama.href, label: "Google 地圖：東京駅至大山駅" },
              },
                {
                title: "南口步行至住宿，放行李",
                description: "約 15:05–15:20 到（估算）；南口步行約 3 分",
                detail: (
                  <TimeList
                    times={[
                      "大山駅南口步行約 3 分",
                      <>
                        住宿：Airbnb 福田，東京都板橋區大山町14-10（14-10 Ōyamachō），〒173-0023{" "}
                        <TextLink href={refs.mapsTokyoStay.href}>Google 地圖：住宿地址</TextLink>
                      </>,
                      "板橋區整棟屋，4 人，1/15 入住、1/18 退房",
                      <>
                        自助開鎖，密碼見
                        <TextLink href={refs.hostCheckinGuide.href}>房東簡報</TextLink>
                      </>,
                      <>
                        頁面未顯示入住與退房時刻
                        <TextLink href={refs.airbnbTokyo.href}>Airbnb 房源</TextLink>
                      </>,
                    ]}
                  />
                ),
                link: { href: refs.mapsOyamaSouth.href, label: "Google 地圖：大山駅南口" },
              },
                ],
              },
              {
                label: "下午",
                items: [
                {
                title: "teamLab Planets（豐洲）",
                image: supportPhotos.teamlabPlanets,
                description: "約 15:35 由大山出發；入場時段選 16:30 或之後",
                ticket: {
                  price: "$~",
                  hours: "8:00–22:00（最終入場為閉館前 1 小時）；會期至 2027 年底",
                  location: "東京都江東區豐洲6-1-16 teamLab Planets TOKYO",
                  link: { href: refs.teamlabTickets.href, label: "官網日時指定預購" },
                },
                detail: (
                  <>
                    <TimeList
                      times={[
                        "放好行李後約 15:35 由大山出發，約 16:30–16:45 到（估算）",
                        "東武東上線至池袋（約 6 分），轉有樂町線至豐洲（池袋至豐洲車上約 27 分，不含轉乘）",
                        "豐洲 7 番出口步行約 10 分，或轉ゆりかもめ一站至新豐洲再步行約 1 分",
                        "門到門約 55–70 分（估算）",
                      ]}
                    />
                  </>
                ),
                link: {
                  href: refs.mapsOyamaTeamlab.href,
                  label: "Google 地圖：大山駅至 teamLab Planets",
                },
              },
                ],
              },
              {
                label: "晚上",
                items: [
                {
                title: "前往東京駅丸の内",
                description: "約 18:30 離場後",
                price: "約 340 日圓",
                detail: (
                  <>
                    <TimeNotice
                      items={[
                        { time: "16:00 後", role: "建議到達", note: "點燈後抵達即可" },
                      ]}
                    />
                    <TimeList
                      times={[
                        "先到豐洲駅（7 番出口步行約 10 分），或新豐洲駅（步行約 1 分）",
                        "駅探 2026-11-21 表：有樂町線至有樂町，轉山手線至東京駅，車上約 19 分，乘換 1 次，約 340 日圓",
                        "連場館步行與出閘，門到門另加時間（估算）",
                      ]}
                    />
                  </>
                ),
                link: {
                  href: refs.mapsTeamlabMarunouchi.href,
                  label: "Google 地圖：teamLab Planets 至東京駅丸の内南口",
                },
              },
                {
                title: "東京駅丸の内南口",
                description: "先看站舍",
                detail: (
                  <TimeList
                    times={[
                      "紅磚站舍夜間長亮，不是季節燈",
                      "GO TOKYO：由此步行約 1 分接仲通り",
                    ]}
                  />
                ),
                image: sightPhotos.tokyoStationMarunouchiSouth,
                link: { href: refs.mapsMarunouchiSouth.href, label: "Google 地圖：東京駅丸の内南口" },
              },
                {
                title: "丸の内仲通り",
                description: "16:00–23:00",
                price: "免費",
                detail: (
                  <>
                    <TimeNotice
                      items={[
                        { time: "16:00–23:00", role: "點燈", note: "丸の内仲通り；會期約 2026-11-12～2027-02-14" },
                        { time: "16:30–23:30", role: "開至", note: "TOKYO ILLUMILIA（日本橋さくら通り）點至 2027-02-14；若還有時間可看八重洲側。ILLUMILIA 2026–27 確切期未公布" },
                      ]}
                    />
                    <TimeList
                      times={[
                        "官方約 1.2 公里，香檳金街路樹由大手町仲通り至有樂町東京交通会館",
                        "最精華在站舍正面交叉口一帶（丸ビル、新丸ビル前）",
                        "聖誕市集與行幸通り裝飾 12/25 已結束，中旬只剩仲通り的燈",
                        <>
                          若還有時間，八重洲側{" "}
                          <TextLink href={refs.tokyoIllumilia.href}>TOKYO ILLUMILIA</TextLink>
                        </>,
                      ]}
                    />
                  </>
                ),
                image: sightPhotos.marunouchiNakadori,
                link: { href: refs.mapsNakadori.href, label: "Google 地圖：丸の内仲通り" },
              },
                {
                title: "KITTEガーデン",
                description: "11:00–23:00",
                price: "免費",
                detail: (
                  <>
                    <TimeNotice
                      items={[
                        { time: "23:00", role: "開至", note: "1/15（五）；惡劣天氣可能關閉" },
                        { time: "22:00 前", role: "要買完", note: "まい泉（グランスタ東京 B1 ヒレかつサンド）；1/15 金曜現行至 22:00，日・祝至 21:00" },
                      ]}
                    />
                    <TimeList
                      times={[
                        "6 樓屋頂，JR 東京駅步行約 1 分",
                        "燈飾時段可入 JR 東京駅改札內 グランスタ東京 B1 まい泉買ヒレかつサンド。入改札可用交通 IC。",
                      ]}
                    />
                  </>
                ),
                image: sightPhotos.kitteGarden,
                link: { href: refs.mapsKitteGarden.href, label: "Google 地圖：KITTEガーデン" },
              },
                {
                title: "返回大山駅",
                description: "車上約 29–30 分；現行末班一例 00:13 開、00:40 到",
                price: "IC 370 日圓",
                detail: (
                  <TimeList
                    times={[
                      "東京駅丸ノ內線至池袋，轉東武東上線普通至大山（急行、快速、川越特急、準急都不停大山）",
                      "車上約 29–30 分，轉乘 1 次（駅探 2026-11-07 表）",
                      "南口步行約 3 分",
                      "現行末班一例：東京駅 00:13 丸ノ內線池袋行，池袋 00:30 到、00:35 東武普通成増行，00:40 到大山（駅探 2026-12-04；IC 370 日圓）。",
                    ]}
                  />
                ),
                link: { href: refs.mapsTokyoOyama.href, label: "Google 地圖：東京駅至大山駅" },
              },
                ],
              }
            ]}
          />
        }
        mustBuy={
          <MustBuy
            items={[
              {
                id: "tokyo-maisen-hirekatsu",
                kind: "goods",
                periods: ["晚上"],
                item: "ヒレかつサンド",
                order: "要點",
                image: foodPhotos.maisenHirekatsu,
                shop: { href: foodPlaces.maisenGransta.mapsHref, label: "とんかつ まい泉 グランスタ東京店" },
                address: foodPlaces.maisenGransta.address,
                walk: "JR東京駅改札內 B1；入改札可用交通 IC",
                hours: "1/15（五）要在 22:00 前買完",
                when: "丸の内燈飾時段可買。",
                share: [
                  { href: refs.maisenGransta.href, label: refs.maisenGransta.title },
                  { href: refs.maisenShopOfficial.href, label: refs.maisenShopOfficial.title },
                ],
              },
            ]}
          />
        }
      />
      <SourceList
        links={[
          refs.ekiTicket,
          refs.seatSale,
          refs.hayabusa2,
          refs.luggage,
          refs.mapsHotelSendaiWalk,
          refs.mapsSendaiTokyo,
          refs.airbnbTokyo,
          refs.hostCheckinGuide,
          refs.mapsTokyoOyama,
          refs.mapsOyamaSouth,
          refs.ekitanTokyoOyamaLast,
          refs.teamlabTickets,
          refs.teamlabAccess,
          refs.mapsOyamaTeamlab,
          refs.mapsTokyoTeamlab,
          refs.mapsTeamlabMarunouchi,
          refs.ekitanToyosuTokyo,
          refs.marunouchiIllumi,
          refs.marunouchiIllumiPdf,
          refs.marunouchiIllumiEvent,
          refs.visitChiyodaIllumi,
          refs.mapsMarunouchiSouth,
          refs.mapsNakadori,
          refs.kitteGarden,
          refs.kitteAccess,
          refs.mapsKitteGarden,
          refs.tokyoIllumilia,
          refs.mapsIllumilia,
          refs.hotelBreakfast,
          refs.richmondSendaiLuggage,
          refs.jrSendaiBaggageStorage,
          refs.jrAobaSensekiDownWd,
          refs.jrNakanosakaeUpWd,
          refs.mapsHotelAoba,
          refs.mapsAobaNakanosakae,
          refs.mapsNakanosakaeOutletWalk,
          refs.mapsOutletSendaiStation,
          refs.mopSendaiHours,
          refs.mopSendaiNewYear,
          refs.mopSendaiAccess,
          refs.mopSendaiLockers,
          refs.miyagiBusSendaiPortWd,
          refs.miyagiBusSendaiPortReturnWd,
          refs.hayabusa16,
          refs.jrTimetable,
          refs.jrBaggageTokyo,
          refs.maisenGransta,
          refs.maisenShopOfficial,
          refs.mapsMaisenGransta,
        ]}
      />
    </DayPanel>
  );
}
