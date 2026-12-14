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
                                  "出發前再對",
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
                                    "駅探 2026-12-05 一例：大山 07:00 開、浜松町 07:44 到，IC 510 日圓；其他時段出發前再對",
                                    "亦可池袋轉丸ノ內線至東京再轉 JR 至浜松町，出發前再對",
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
                            price: "境內免費；堂內另計出發前再對",
                            detail: (
                              <TimeList
                                times={[
                                  <>
                                    <TextLink href={refs.zojoji.href}>増上寺</TextLink>
                                    大殿本堂現行 6:00–17:30；安國殿 9:00–17:00（出發前再對）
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
                                      ；2027 年中旬價目出發前再對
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
                                  "門到門另加步行，出發前再對",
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
                            price: "WEB 大人 3,400 日圓",
                            detail: (
                              <>
                                <TimeNotice
                                  items={[
                                    { time: "2027-01-02 00:00（日本時間）", role: "開賣", note: "1/15 票；前一日可免費取消" },
                                  ]}
                                />
                                <TimeList
                                  times={[
                                    <>
                                      須
                                      <TextLink href={refs.skyTickets.href}>日時指定券</TextLink>
                                    </>,
                                    "若下午在豐洲：豊洲至渋谷門到門出發前再對",
                                    "若下午在東京駅／KITTE：JR 山手線至渋谷，門到門出發前再對",
                                    "若下午在東京鐵塔／浜松町：JR 至渋谷，門到門出發前再對",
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
                                  "現行末班一例：渋谷 00:08 副都心線池袋行，池袋轉 00:35 東武普通，00:40 到大山。2027 時刻出發前再對",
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
                                    "若已在丸の内／東京駅：八重洲側步行前往；步行分鐘出發前再對",
                                    "若下午在東京鐵塔：JR 浜松町至東京後步行八重洲側",
                                    "若下午在豐洲：有樂町線至有樂町或東京，再步行；門到門出發前再對",
                                    "看完後由東京駅丸ノ內線至池袋，轉東武東上線普通至大山（急行、快速、川越特急、準急都不停大山）；車上約 29–30 分，IC 370 日圓。南口步行約 3 分。現行末班一例：東京駅 00:13 丸ノ內線池袋行，池袋轉 00:35 東武普通，00:40 到大山（駅探 2026-12-04）。2027 時刻出發前再對",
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
                                    "若在豐洲：先至有樂町或浜松町再轉；門到門出發前再對",
                                    "回程：徒歩浜松町→JR／地鐵至池袋→東武普通至大山。須趕上池袋現行普通末班約 00:35；2027 時刻出發前再對",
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
                title: "酒店出發",
                description: "約 06:40（估算）",
                detail: (
                  <TimeList
                    times={[
                      "11:00 前退房，可更早離開",
                      "清晨交鑰匙或寄行李須向酒店確認",
                      "走西口至仙台駅新幹線改札",
                      "徒歩約 3 分，另加站內移動；冬天建議發車前 20–25 分已到月台",
                    ]}
                  />
                ),
                link: { href: refs.mapsHotelSendaiWalk.href, label: "Google 地圖：酒店步行至仙台駅" },
              },
                {
                title: "はやぶさ102號",
                description: "07:21–08:56",
                mustPay: mustPayItem("tokyo", "main", "はやぶさ指定席（大人）"),
                detail: (
                  <>
                    <TimeList
                      times={[
                        "仙台至東京，約 1 小時 35 分",
                        "用えきねっと e票，全車指定席",
                        <>
                          座位預計
                          <TextLink href={refs.seatSale.href}>2026-12-15 10:00（日本時間）開賣</TextLink>
                        </>,
                        "東北新幹線不需預訂超大型行李位；三邊合計 250cm 以內、每件 30kg 以下、最多 2 件免費，置物處先到先用",
                      ]}
                      note="錯過 07:21 可改乘較後はやぶさ4號／6號或 104號；較早有 06:35 はやぶさ2號。"
                    />
                  </>
                ),
                link: { href: refs.mapsSendaiTokyo.href, label: "Google 地圖：仙台駅至東京駅" },
              },
                {
                title: "抵達東京駅",
                description: "08:56",
                detail: (
                  <TimeList
                    times={[
                      "出新幹線後轉丸ノ內線至池袋，再轉東武東上線至大山",
                    ]}
                  />
                ),
              },
                {
                title: "赴大山駅入住",
                description: "車上約 29–30 分；約 10:00–11:00 到（估算）",
                mustPay: mustPayItem("tokyo", "main", "東京駅至大山（IC）"),
                detail: (
                  <TimeList
                    times={[
                      "東京駅丸ノ內線至池袋，轉東武東上線至大山",
                      "車上約 29–30 分，轉乘 1 次（駅探 2026-11-07 表）",
                      "連出閘、轉乘與南口步行，門到門約 50–70 分（估算，帶行李，出發前再對）",
                    ]}
                  />
                ),
                link: { href: refs.mapsTokyoOyama.href, label: "Google 地圖：東京駅至大山駅" },
              },
                {
                title: "南口步行至住宿",
                description: "約 10:00–11:00 到（估算）；南口步行約 3 分",
                detail: (
                  <>
                    <TimeList
                      times={[
                        "約 10:00–11:00 到（估算，已在上一段門到門）",
                        "大山駅南口步行約 3 分",
                        "板橋區整棟屋，4 人，1/15 入住、1/18 退房",
                        <>
                          自助開鎖，密碼見
                          <TextLink href={refs.hostCheckinGuide.href}>房東簡報</TextLink>
                        </>,
                        <>
                          頁面未顯示入住與退房時刻，出發前再對
                          <TextLink href={refs.airbnbTokyo.href}>Airbnb 房源</TextLink>
                        </>,
                        "電郵尚未找到訂房確認",
                      ]}
                    />
                  </>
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
                description: "下午",
                detail: (
                  <>
                    <TimeList
                      times={[
                        <>
                          須
                          <TextLink href={refs.teamlabTickets.href}>官網日時指定預購</TextLink>
                          QR 票，現場窗口不賣
                        </>,
                        "會期至 2027 年底",
                        "入住後先休息，下午出發",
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
                description: "下午場結束後",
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
                        { time: "16:00–23:00", role: "點燈", note: "丸の内仲通り；會期約 2026-11-12～2027-02-14（出發前再對）" },
                        { time: "16:30–23:30", role: "開至", note: "TOKYO ILLUMILIA（日本橋さくら通り）點至 2027-02-14；若還有時間可看八重洲側。ILLUMILIA 2026–27 確切期出發前再對官方" },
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
                        "燈飾時段可入 JR 東京駅改札內 グランスタ東京 B1 まい泉買ヒレかつサンド。入改札可用交通 IC。售價出發前再對",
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
                      "現行末班一例：東京駅 00:13 丸ノ內線池袋行，池袋 00:30 到、00:35 東武普通成増行，00:40 到大山（駅探 2026-12-04；IC 370 日圓）。2027 時刻出發前再對",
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
                price: "售價出發前再對",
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
