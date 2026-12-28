import { tokyoReturn, towerReturn } from "./oyamaReturns";
import { AlternativeActivity, AlternativeSlots, DaySchedule } from "../components/Alternatives";
import { MustBuy } from "../components/MustBuy";
import { DayPanel } from "../components/DayPanel";
import { TextLink } from "../components/TextLink";
import { TimeList } from "../components/TimeList";
import { TimeNotice } from "../components/TimeNotice";
import { type TimelineEntry, Timeline, TimelinePeriods } from "../components/Timeline";
import { mustPayItem } from "../data/dayMustPay";
import { days } from "../data/pages";
import { refs } from "../data/refs";
import { sightPhotos } from "../data/sightPhotos";
import { foodPhotos } from "../data/foodPhotos";
import { foodPlaces } from "../data/foodPlaces";
import { supportPhotos } from "../data/supportPhotos";
import { useSelectedOptions } from "../hooks/useSelectedOptions";

const day = days[5];

const checkout: TimelineEntry[] = [
  {
    title: "酒店退房，行李寄仙台駅",
    description: "09:10–09:45 · 約 35 分",
    detail: (
      <TimeList
        times={[
          "11:00 前仙台駅西口",
          <>
            <TextLink href={refs.jrSendaiBaggageStorage.href}>仙台駅 3 樓 BAGGAGE STORAGE+</TextLink>
            （指定席售票機旁）09:30–19:00
          </>,
          "每件限 30 kg，三邊合計 160 cm 內 ¥1,000，超過 ¥2,000",

          <>
            備選：
            <TextLink href={refs.richmondSendaiLuggage.href}>酒店前台</TextLink>
            當日免費寄存，另計來回步行時間。29 吋行李用有人櫃，Outlet LL 櫃尺寸待確認。
          </>,
        ]}
      />
    ),
    link: { href: refs.mapsHotelSendaiWalk.href, label: "Google 地圖：酒店步行至仙台駅" },
  },
];

const returnTrain: TimelineEntry[] = [
  {
    kind: "transport" as const,
    title: "仙台駅",
    description: "11:21–11:39 · 中野栄駅乘仙石線 · 8 站 18 分",
    detail: (
      <>
      <TimeNotice items={[{ time: "11:05", role: "離開 Outlet", note: "距開車 16 分" }]} />
      <TimeList
        times={[
          "步行 8–10 分至中野栄駅，候車 6–8 分",
          "普通車往あおば通，仙台駅 9 番線下車。",
          <>
            平日班次見{" "}
            <TextLink href={refs.jrNakanosakaeUpWd.href}>中野栄駅 仙石線時刻表</TextLink>
          </>,
        ]}
        note="11:31–11:49（+10 分）· 取件及轉乘 21 分。"
      />
      </>
    ),
    link: { href: refs.mapsOutletSendaiStation.href, label: "Google 地圖：outlet 至仙台駅" },
  },
];

function collectBags(arrival: "11:39" | "12:00"): TimelineEntry {
  return {
    title: "仙台駅 3 樓取行李，往新幹線月台",
    description: arrival === "11:39"
      ? "11:39–12:10 · 取件及轉乘 31 分"
      : "若 12:00 到站，至 12:10 上月台只剩 10 分",
    link: { href: refs.jrSendaiBaggageStorage.href, label: "BAGGAGE STORAGE+" },
  };
}

const toTokyo: TimelineEntry[] = [
  {
    highlight: true,
    kind: "transport" as const,
    title: "東京駅",
    description: "12:31–14:08 · 仙台駅乘はやぶさ16號 · 3 站 97 分",
    ticket: {
      confirmationId: "hayabusa",
      price: "約 ¥11,430",
      location: "仙台駅 13 番線 → 東京駅 21 番線",
      link: { href: refs.seatSale.href, label: "指定席開賣說明" },
    },
    detail: (
      <TimeList
        times={[
          <>
            途中停大宮 13:39、上野 14:02（
            <TextLink href={refs.hayabusa16.href}>列車時刻</TextLink>）
          </>,
          "えきねっと電子票，全車指定席",
          <>
            指定席於{" "}
            <TextLink href={refs.seatSale.href}>2026-12-15 10:00開賣</TextLink>，待確認
          </>,
          "免費帶 2 件行李，每件限 30 kg、三邊合計 ≤250 cm。行李位免預約，先到先用。",
        ]}
        note="備選：13:25 やまびこ56號（15:24 到）或 13:31 はやぶさ18號（15:04 到）。"
      />
    ),
    link: { href: refs.mapsSendaiTokyo.href, label: "Google 地圖：仙台駅至東京駅" },
  },
  {
    kind: "transport" as const,
    title: "大山駅",
    description: "14:08 東京駅轉車 · 車程約 29–30 分，至住宿約 50–70 分",
    mustPay: mustPayItem("tokyo", "main", "東京駅至大山（IC）"),
    detail: (
      <TimeList
        times={[
          "丸ノ內線搭 8 站至池袋，轉東武東上線普通搭 3 站至大山。急行、快速、川越特急、準急不停大山。",

        ]}
      />
    ),
    link: { href: refs.mapsTokyoOyama.href, label: "Google 地圖：東京駅至大山駅" },
  },
  {
    kind: "transport" as const,
    title: "大山住宿放行李",
    description: "約 15:05–15:20 · 大山駅南口步行約 3 分",
    detail: (
      <TimeList
        times={[
          <>
            Airbnb 福田{" "}
            <TextLink href={refs.mapsTokyoStay.href}>住宿地圖</TextLink>
          </>,
          <>
            自助開鎖，密碼見
            <TextLink href={refs.hostCheckinGuide.href}>房東簡報</TextLink>
          </>,
          <>
            入住及退房時刻待確認{" "}
            <TextLink href={refs.airbnbTokyo.href}>Airbnb 房源</TextLink>
          </>,
        ]}
      />
    ),
    link: { href: refs.mapsOyamaSouth.href, label: "Google 地圖：大山駅南口" },
  },
];

export function TokyoDay() {
  const afternoon = useSelectedOptions().selectedId(day.id, "下午");
  const fromTeamlab = afternoon !== "tokyo-afternoon-kitte-garden" && afternoon !== "tokyo-afternoon-tokyo-tower";
  const fromTower = afternoon === "tokyo-afternoon-tokyo-tower";
  const origin = fromTeamlab ? "teamLab" : fromTower ? "東京鐵塔" : "東京駅";
  return (
    <DayPanel day={day}>
      <DaySchedule
        alternatives={
          <AlternativeSlots
            mainTabLabels={{
              早上: "仙石線往仙台港",
              下午: "teamLab Planets",
              晚上: "丸の内燈飾",
            }}
            mainTabDetails={{
              早上: "中野栄下車步行約 10 分",
              下午: "豐洲・預約 17:00 或之後",
              晚上: "東京駅南口・仲通り",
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
                    <AlternativeActivity kind="trip" id="tokyo-morning-outlet-bus" tabLabel="巴士" tabDetail="去程巴士・回程仙石線" title="改乘宮城交通巴士往 outlet">
                      <Timeline
                        items={[
                          ...checkout,
                          {
                            kind: "transport" as const,
                            title: "アウトレット仙台港巴士站",
                            description: "09:50–10:30 · 仙台駅前 50 番乘仙台港線 · 約 40 分",
                            price: "單程 630 日圓",
                            detail: (
                              <TimeList
                                times={[
                                  "50 番のりば在仙台駅西口、リッチモンドホテルプレミア前",
                                  "往「仙台港フェリー」，在「アウトレット仙台港」下車",
                                  "09:45 寄存後僅 5 分上車。",
                                ]}
                              />
                            ),
                            link: { href: refs.miyagiBusSendaiPortWd.href, label: "仙台駅前50番 發車時刻" },
                          },
                          {
                            highlight: true,
                            title: "三井アウトレットパーク 仙台港",
                            description: "10:30–11:05 · 購物約 35 分",
                            detail: <TimeList times={["回程限搭仙石線，12:25 巴士距新幹線開車僅 6 分。"]} />,
                            link: { href: refs.miyagiBusSendaiPortReturnWd.href, label: "回程巴士時刻" },
                          },
                          ...returnTrain, collectBags("11:39"), ...toTokyo,
                        ]}
                      />
                    </AlternativeActivity>
                    <AlternativeActivity kind="trip" id="tokyo-morning-outlet-taxi" tabLabel="的士" tabDetail="停駛或天氣差時" title="仙石線停駛或天氣差，改乘定額的士">
                      <Timeline
                        items={[
                          ...checkout,
                          {
                            kind: "transport" as const,
                            title: "三井アウトレットパーク 仙台港",
                            description: "仙台駅乘 2525タクシー · 單程定額 3,000 日圓",
                            detail: (
                              <TimeList
                                times={[
                                  <>
                                    <TextLink href={refs.mopSendaiAccess.href}>公式アクセス</TextLink>
                                    確認上車點及車程（待確認）
                                  </>,
                                  "outlet 的士站在觀覽車側入口前",
                                  "先約回程，最遲 12:00 回到仙台駅，取件時間緊。",
                                ]}
                              />
                            ),
                            link: { href: refs.mapsOutletSendaiStation.href, label: "Google 地圖：outlet 至仙台駅" },
                          },
                          collectBags("12:00"), ...toTokyo,
                        ]}
                      />
                    </AlternativeActivity>
                    <AlternativeActivity kind="trip" id="tokyo-morning-skip-outlet" tabLabel="直往仙台駅" tabDetail="帶行李乘新幹線" title="退房後直往仙台駅">
                      <Timeline
                        items={[
                          {
                            title: "退房，步行至仙台駅西口",
                            description: "11:00 前退房步行至車站，至 12:10 上月台有 70 分",
                            link: { href: refs.mapsHotelSendaiWalk.href, label: "酒店至仙台駅" },
                            },
                            ...toTokyo,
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
                            kind: "transport" as const,
                            title: "東京駅",
                            description: "大山駅出發 · 車程約 29–30 分，全程約 50–70 分",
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
                            highlight: true,
                            guideTime: "23:00 前",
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
                            kind: "transport" as const,
                            title: "浜松町駅",
                            description: "大山駅出發 · 車程約 44 分，全程約 60–75 分",
                            detail: (
                              <>
                                <TimeList
                                  times={[
                                    "南口步行約 3 分，東武東上線至池袋，轉 JR 山手線外回り至浜松町（乗換 1 次）",
                                    "亦可池袋轉丸ノ內線至東京再轉 JR 至浜松町",
                                  ]}
                                />
                              </>
                            ),
                            link: { href: refs.mapsOyamaHamamatsu.href, label: "Google 地圖：大山駅至浜松町駅" },
                          },
                          {
                            kind: "transport" as const,
                            title: "東京鐵塔",
                            description: "浜松町駅北口步行約 15 分",
                            detail: (
                              <TimeList
                                times={[
                                  <>
                                    <TextLink href={refs.tokyoTowerAccess.href}>東京鐵塔アクセス</TextLink>
                                    ：JR 浜松町北口徒歩約 15 分；都營大門 A6 約 10 分、御成門 A1 約 6 分
                                  </>,
                                ]}
                              />
                            ),
                            link: { href: refs.mapsHamamatsuTokyoTower.href, label: "Google 地圖：浜松町駅至東京鐵塔" },
                          },
                          {
                            title: "増上寺／芝公園",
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
                            highlight: true,
                            guideTime: "22:30 前",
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
                                  ]}
                                />
                                <TimeList
                                  times={[
                                    <>
                                      票種與價目見
                                      <TextLink href={refs.tokyoTowerFees.href}>公式料金・營業時間</TextLink>
                                    </>,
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
              {
                label: "晚上",
                children: (
                  <>
                    <AlternativeActivity kind="trip" id="tokyo-evening-shibuya-sky" tabLabel="SHIBUYA SKY" tabDetail="SHIBUYA SKY" tabImage={supportPhotos.shibuyaSky} title="改看 SHIBUYA SKY">
                      <Timeline
                        items={[
                          {
                            kind: "transport" as const,
                            title: "SHIBUYA SKY",
                            description: origin + "出發 · 15:00 後時段",
                            ticket: {
                              confirmationId: "sky-tokyo",
                              price: "¥3,400",
                              hours: "10:00–22:30（最終入場 21:20）",
                              location: "渋谷スクランブルスクエア",
                              sale: "2027-01-02 00:00開賣 1/15 票",
                              link: { href: refs.skyTickets.href, label: "日時指定券" },
                            },
                            detail: (
                              <>
                                <TimeList
                                  times={[
                                    fromTeamlab ? "步行約 10 分至豊洲，乘有樂町線至有樂町，轉 JR 山手線至渋谷。" : fromTower ? "步行約 15 分至浜松町，乘 JR 山手線 8 站至渋谷。" : "東京駅乘 JR 山手線 11 站至渋谷。",
                                    "強風或關屋頂",
                                  ]}
                                />
                              </>
                            ),
                            link: fromTeamlab ? undefined : { href: fromTower ? refs.mapsTokyoTowerSky.href : refs.mapsTokyoSky.href, label: origin + "至 SHIBUYA SKY" },
                          },
                          {
                            kind: "transport" as const,
                            title: "回大山",
                            description: "SKY 後回程 · 池袋普通車末班現為 00:35",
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
                            kind: "transport" as const,
                            title: "日本橋さくら通り",
                            description: origin + "出發 · 點燈 16:30–23:30",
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
                                      2026–27 會期待確認
                                    </>,
                                    fromTeamlab ? "豊洲乘有樂町線至有樂町，轉 JR 山手線 1 站至東京，從八重洲口步行。" : fromTower ? "步行約 15 分至浜松町，乘 JR 山手線 3 站至東京，從八重洲口步行。" : "從八重洲口步行。",
                                  ]}
                                />
                              </>
                            ),
                            link: { href: refs.mapsIllumilia.href, label: "Google 地圖：TOKYO ILLUMILIA" },
                          },
                          tokyoReturn,
                        ]}
                      />
                    </AlternativeActivity>
                    <AlternativeActivity kind="trip" id="tokyo-evening-tokyo-tower" tabLabel="鐵塔夜景" tabDetail="東京鐵塔 Main Deck" tabImage={supportPhotos.tokyoTowerNight} title="改登東京鐵塔夜景">
                      <Timeline
                        items={[
                          {
                            kind: "transport" as const,
                            title: "東京鐵塔夜景",
                            description: (fromTower ? "" : origin + "出發 · ") + "Main Deck 至 23:00，最終入場 22:30",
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
                                    fromTower ? "在塔內續看夜景。" : fromTeamlab ? "豊洲乘有樂町線至有樂町，轉 JR 山手線 2 站至浜松町，北口步行約 15 分。" : "JR 山手線 3 站至浜松町（約 6–10 分），北口步行約 15 分。",
                                  ]}
                                />
                              </>
                            ),
                            link: { href: refs.tokyoTowerFees.href, label: "東京鐵塔票價" },
                          },
                          towerReturn,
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
                  ...checkout,
                {
                kind: "transport" as const,
                title: "中野栄駅",
                description: "09:58–10:16 · 仙台駅乘仙石線 · 8 站 18 分",
                detail: (
                  <TimeList
                    times={[
                      "09:45 寄存完，有 13 分步行至地下 10 番線。",
                      "普通車往高城町，陸前高砂下一站下車。",
                      <>
                        <TextLink href="https://timetables.jreast.co.jp/2701/train/030/031821.html">931S 停站及月台</TextLink>
                      </>,
                    ]}
                    note="最遲 09:58 出發。"
                  />
                ),
              },
                {
                  highlight: true,
                  title: "三井アウトレットパーク 仙台港",
                  description: "10:16–10:26 · 中野栄駅步行 10 分",
                  detail: <TimeList times={["10:26–11:05 · 購物約 39 分。冬季路滑。", <TextLink href={refs.mopSendaiAccess.href}>交通指引</TextLink>]} />,
                  link: { href: refs.mapsNakanosakaeOutletWalk.href, label: "Google 地圖：三井アウトレットパーク 仙台港" },
              },
                  ...returnTrain, collectBags("11:39"), ...toTokyo,
                ],
              },
              {
                label: "下午",
                items: [
                {
                highlight: true,
                guideTime: "建議 17:00",
                title: "teamLab Planets（豐洲）",
                image: supportPhotos.teamlabPlanets,
                description: "15:35 大山出發 · 全程約 55–70 分 · 17:00 入場前有 15–30 分。",
                ticket: {
                  confirmationId: "teamlab",
                  price: "票價按場次，待確認",
                  hours: "8:00–22:00（最終入場為閉館前 1 小時）；會期至 2027 年底",
                  location: "東京都江東區豐洲6-1-16 teamLab Planets TOKYO",
                  link: { href: refs.teamlabTickets.href, label: "官網日時指定預購" },
                },
                detail: (
                  <>
                    <TimeList
                      times={[
                        "步行約 3 分至大山駅，東武東上線普通至池袋（約 6 分）。",
                        "轉有樂町線往新木場，經飯田橋、有樂町、月島至豊洲（約 27–32 分）。",
                        "7 號出口步行約 10 分，或搭ゆりかもめ一站至新豊洲再步行約 1 分。",
                        <>現場不售票。先買指定時段，入場出示 <TextLink href="https://teamlabplanets.dmm.com/en/help">QR 電子票</TextLink>。</>,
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
                  ...(fromTeamlab ? [{
                kind: "transport" as const,
                title: "東京駅丸の内",
                description: "約 18:30 由 teamLab 出發",
                price: "約 340 日圓",
                detail: (
                  <>
                    <TimeList
                      times={[
                        "先到豐洲駅（7 番出口步行約 10 分），或新豐洲駅（步行約 1 分）",
                        "有樂町線至有樂町，轉 JR 山手線至東京駅，車上約 19 分。",
                      ]}
                    />
                  </>
                ),
                link: {
                  href: refs.mapsTeamlabMarunouchi.href,
                  label: "Google 地圖：teamLab Planets 至東京駅丸の内南口",
                },
                  }] : fromTower ? [{
                    kind: "transport" as const,
                    title: "東京駅",
                    description: "東京鐵塔步行約 15 分至浜松町駅 · JR 山手線 3 站約 6–10 分",
                    link: { href: refs.mapsTokyoTowerMarunouchi.href, label: "東京鐵塔至東京駅" },
                  }] : []),
                {
                title: "東京駅丸の内南口",
                description: "看站舍後步行約 1 分至仲通り",
                image: sightPhotos.tokyoStationMarunouchiSouth,
                link: { href: refs.mapsMarunouchiSouth.href, label: "Google 地圖：東京駅丸の内南口" },
              },
                {
                highlight: true,
                title: "丸の内仲通り",
                description: "沿仲通り步行看燈飾",
                price: "免費",
                detail: (
                  <>
                    <TimeNotice
                      items={[
                        { time: "16:00–23:00", role: "點燈", note: "丸の内仲通り；會期約 2026-11-12～2027-02-14" },
                      ]}
                    />
                  </>
                ),
                image: sightPhotos.marunouchiNakadori,
                link: { href: refs.mapsNakadori.href, label: "Google 地圖：丸の内仲通り" },
              },
                ...(afternoon === "tokyo-afternoon-kitte-garden" ? [] : [{
                  highlight: true,
                  guideTime: "23:00 前",
                  title: "KITTEガーデン",
                description: "營業時間 11:00–23:00",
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
                      ]}
                    />
                  </>
                ),
                image: sightPhotos.kitteGarden,
                link: { href: refs.mapsKitteGarden.href, label: "Google 地圖：KITTEガーデン" },
              }]),
              {
                highlight: true,
                title: "東京駅改札內 グランスタ東京 B1 まい泉",
                description: "22:00 前買ヒレかつサンド，入閘可用交通 IC。",
              },
                tokyoReturn,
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
              },
            ]}
          />
        }
      />
    </DayPanel>
  );
}
