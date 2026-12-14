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
import { foodPlaces } from "../data/foodPlaces";
import { refs } from "../data/refs";
import { supportPhotos } from "../data/supportPhotos";

const day = days[6];

export function HarryDay() {
  return (
    <DayPanel day={day}>
      <DaySchedule
        alternatives={
          <AlternativeSlots
            mainTabLabels={{
              早上: "哈利波特",
              下午: "轉往渋谷",
              晚上: "SHIBUYA SKY",
            }}
            mainTabDetails={{
              早上: "スタジオツアー東京（豊島園／練馬）",
              下午: "豊島園至渋谷，接晚上 SKY",
              晚上: "SHIBUYA SKY",
            }}
            mainTabImages={{
              早上: supportPhotos.toshimaen,
              下午: supportPhotos.shibuyaSky,
              晚上: supportPhotos.shibuyaSky,
            }}
            supplements={[
              {
                label: "早上",
                children: (
                  <>
                    <AlternativeActivity kind="trip" id="harry-morning-standard-17" tabLabel="1/17 Standard" tabDetail="スタジオツアー東京（豊島園／練馬）" tabImage={supportPhotos.toshimaen} title="改 1/17 上午同一官方 Standard 場">
                      <Timeline
                        items={[
                          {
                            kind: "transport",
                            title: "由大山住宿出發",
                            description: "約 08:00–08:15（估算）",
                            mustPay: mustPayItem("harry", "main", "大山至豊島園（IC）"),
                            detail: (
                              <TimeList
                                times={[
                                  "趕 09:00–11:00 入場帶",
                                  "南口步行約 3 分，東武東上線至池袋再轉西武至豊島園",
                                  "門到門約 35–45 分（估算，出發前再對）",
                                  "西武段不在 Tokyo Subway Ticket 內",
                                  "不要帶大型或多件行李入館；大箱先留在住宿",
                                ]}
                              />
                            ),
                            link: { href: refs.mapsOyamaStudio.href, label: "Google 地圖：大山駅至影城" },
                          },
                          {
                            kind: "transport",
                            title: "豊島園駅步行至影城",
                            description: "約 2 分",
                            link: { href: refs.mapsIkebukuroStudio.href, label: "Google 地圖：池袋駅至影城" },
                          },
                          {
                            title: "入場參觀",
                            description: "09:00–11:00 入場帶",
                            mustPay: mustPayItem("harry", "main", "哈利波特影城 Standard（大人）"),
                            detail: (
                              <>
                                <TimeNotice
                                  items={[
                                    { time: "提前 1 小時", role: "入館", note: "第一輪為 30 分前" },
                                  ]}
                                />
                                <TimeList
                                  times={[
                                    "依入場日浮動，先日曆哪天較便宜還有位",
                                    "參觀約 3–4 小時",
                                    "票不可退，改期手續費 1,500 日圓",
                                    <>
                                      授權通路僅作比價：高於官價則買
                                      <TextLink href={refs.studioTickets.href}>官方 Standard 票</TextLink>
                                      ；可比
                                      <TextLink href={refs.kkdayHP.href}>KKday 144383</TextLink>
                                      、
                                      <TextLink href={refs.klookHP.href}>Klook 84374</TextLink>
                                    </>,
                                  ]}
                                />
                              </>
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
                    <AlternativeActivity kind="trip" id="harry-afternoon-tokyo-tower" tabLabel="東京鐵塔" tabDetail="港區・増上寺／芝公園" tabImage={supportPhotos.tokyoTower} title="影城早場結束後睇東京鐵塔，再接晚上 SKY 或燈飾">
                      <Timeline
                        items={[
                          {
                            kind: "transport",
                            title: "由豊島園出發往浜松町／東京鐵塔",
                            description: "門到門約 55–70 分（估算）",
                            detail: (
                              <TimeList
                                times={[
                                  "須較早入場帶（約 09:00）並約 3–4 小時內結束；11:00 入場帶再接鐵塔會偏趕",
                                  "西武／都營至池袋或適當轉乘後，JR 山手線至浜松町，北口徒歩約 15 分",
                                  "出發前再對",
                                ]}
                              />
                            ),
                            link: { href: refs.mapsStudioTokyoTower.href, label: "Google 地圖：影城至東京鐵塔" },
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
                                  "芝公園在鐵塔腳下",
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
                              <TimeList
                                times={[
                                  <>
                                    票種見
                                    <TextLink href={refs.tokyoTowerFees.href}>公式料金・營業時間</TextLink>
                                  </>,
                                  "若晚上仍看 SKY：建議 15:30 前離開鐵塔往渋谷",
                                  "若晚上改丸の内／ILLUMILIA：JR 浜松町至東京約 6–10 分再接燈飾",
                                ]}
                              />
                            ),
                            link: { href: refs.mapsTokyoTowerSky.href, label: "Google 地圖：東京鐵塔至 SHIBUYA SKY" },
                          },
                        ]}
                      />
                    </AlternativeActivity>
                    <AlternativeActivity kind="trip" id="harry-afternoon-kitte" tabLabel="KITTE" tabDetail="KITTEガーデン" tabImage={supportPhotos.kitteGarden} title="影城結束後到 KITTE，再接晚上丸の内備選">
                      <Timeline
                        items={[
                          {
                            kind: "transport",
                            title: "由豊島園往東京駅 KITTE",
                            description: "門到門約 45–60 分（估算）",
                            detail: (
                              <>
                                <TimeNotice
                                  items={[
                                    { time: "11:00–22:00", role: "開至", note: "KITTEガーデン 1/16（六）；惡劣天氣可能關閉" },
                                  ]}
                                />
                                <TimeList
                                  times={[
                                    "參觀約 3–4 小時後出發；門到門出發前再對",
                                    "之後可接晚上丸の内燈飾或 ILLUMILIA；若仍要 SKY 則東京駅至渋谷再對時刻",
                                  ]}
                                />
                              </>
                            ),
                            link: { href: refs.mapsStudioKitte.href, label: "Google 地圖：影城至 KITTEガーデン" },
                          },
                          {
                            title: "KITTEガーデン",
                            image: supportPhotos.kitteGarden,
                            description: "週六 11:00–22:00",
                            price: "免費",
                            detail: (
                              <TimeList
                                times={[
                                  "6 樓屋頂，JR 東京駅步行約 1 分",
                                ]}
                              />
                            ),
                            link: { href: refs.mapsKitteGarden.href, label: "Google 地圖：KITTEガーデン" },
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
                    <AlternativeActivity kind="trip" id="harry-evening-marunouchi" tabLabel="丸の内燈飾" tabDetail="丸の内" tabImage={supportPhotos.marunouchi} title="改看丸の内燈飾（與 1/15 同一晚間備選）">
                      <Timeline
                        items={[
                          {
                            kind: "transport",
                            title: "由豊島園、渋谷或大山前往東京駅丸の内",
                            description: "16:00–23:00",
                            price: "免費",
                            detail: (
                              <>
                                <TimeNotice
                                  items={[
                                    { time: "11:00–22:00", role: "開至", note: "KITTEガーデン週六；免費。惡劣天氣可能關閉" },
                                  ]}
                                />
                                <TimeList
                                  times={[
                                    "丸の内仲通り點至 2027-02-14",
                                    "若下午在 KITTE／東京駅：步行接仲通り",
                                    "若下午在東京鐵塔：JR 浜松町至東京約 6–10 分",
                                    "若人已在渋谷：轉往東京駅；門到門出發前再對",
                                    "若已回大山：東武東上線至池袋轉丸ノ內線至東京；車上約 29–30 分，IC 370 日圓；門到門另加步行（估算）",
                                    "看完後由東京駅丸ノ內線至池袋，轉東武東上線普通至大山（急行、快速、川越特急、準急都不停大山）；車上約 29–30 分，IC 370 日圓。南口步行約 3 分。現行末班一例：東京駅 00:13 丸ノ內線池袋行，池袋轉 00:35 東武普通，00:40 到大山（駅探 2026-12-04）。2027 時刻出發前再對",
                                  ]}
                                />
                              </>
                            ),
                            link: { href: refs.mapsShibuyaMarunouchi.href, label: "Google 地圖：SHIBUYA SKY 至丸の内" },
                          },
                        ]}
                      />
                      <p className="mt-3 text-base">
                        <TextLink href={refs.mapsOyamaMarunouchi.href}>大山駅至東京駅</TextLink>
                        {" · "}
                        <TextLink href={refs.mapsNakadori.href}>丸の内仲通り</TextLink>
                        {" · "}
                        <TextLink href={refs.mapsKitteGarden.href}>KITTEガーデン</TextLink>
                      </p>
                    </AlternativeActivity>
                    <AlternativeActivity kind="trip" id="harry-evening-illumilia" tabLabel="ILLUMILIA" tabDetail="TOKYO ILLUMILIA" tabImage={supportPhotos.tokyoStation} title="改看八重洲側 TOKYO ILLUMILIA">
                      <Timeline
                        items={[
                          {
                            kind: "transport",
                            title: "由豊島園、渋谷、鐵塔或大山往日本橋さくら通り",
                            description: "16:30–23:30",
                            detail: (
                              <TimeList
                                times={[
                                  <>
                                    <TextLink href={refs.tokyoIllumilia.href}>TOKYO ILLUMILIA</TextLink>
                                    點至 2027-02-14；16:30–23:30（現行）
                                  </>,
                                  "東京駅八重洲側或日本橋駅步行；步行分鐘出發前再對",
                                  "看完後由東京駅丸ノ內線至池袋，轉東武東上線普通至大山。現行末班一例：東京駅 00:13 開、00:40 到大山。2027 時刻出發前再對",
                                ]}
                              />
                            ),
                            link: { href: refs.mapsIllumilia.href, label: "Google 地圖：TOKYO ILLUMILIA" },
                          },
                        ]}
                      />
                    </AlternativeActivity>
                    <AlternativeActivity kind="trip" id="harry-evening-tokyo-tower" tabLabel="鐵塔夜景" tabDetail="東京鐵塔 Main Deck" tabImage={supportPhotos.tokyoTowerNight} title="改登東京鐵塔夜景">
                      <Timeline
                        items={[
                          {
                            kind: "transport",
                            title: "由豊島園、渋谷或大山往東京鐵塔",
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
                                    "若下午已在港區：續登夜景",
                                    "若在渋谷：JR／地鐵至浜松町或神谷町再徒歩；門到門出發前再對",
                                    "若在大山：東武至池袋轉 JR 山手線至浜松町，北口徒歩約 15 分",
                                    "回程須趕上池袋現行普通末班約 00:35；2027 時刻出發前再對",
                                  ]}
                                />
                              </>
                            ),
                            link: { href: refs.mapsStudioTokyoTower.href, label: "Google 地圖：影城至東京鐵塔" },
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
                title: "由大山住宿出發",
                description: "約 08:00–08:15（估算）",
                mustPay: mustPayItem("harry", "main", "大山至豊島園（IC）"),
                detail: (
                  <TimeList
                    times={[
                      "趕 09:00–11:00 入場帶",
                      "南口步行約 3 分，東武東上線至池袋再轉西武至豊島園",
                      "門到門約 35–45 分（估算，出發前再對）",
                      "西武段不在 Tokyo Subway Ticket 內",
                      "不要帶大型或多件行李入館；大箱先留在住宿",
                      "戶外 locker 開口約 350×930×555mm，大行李箱不一定放得進",
                    ]}
                  />
                ),
                link: { href: refs.mapsOyamaStudio.href, label: "Google 地圖：大山駅至影城" },
              },
                {
                title: "豊島園駅步行至影城",
                description: "約 2 分",
                detail: "出駅後徒步約 2 分。",
                link: { href: refs.mapsIkebukuroStudio.href, label: "Google 地圖：池袋駅至影城" },
              },
                {
                title: "入場參觀",
                description: "09:00–11:00 入場帶",
                mustPay: mustPayItem("harry", "main", "哈利波特影城 Standard（大人）"),
                detail: (
                  <>
                    <TimeNotice
                      items={[
                        { time: "提前 1 小時", role: "入館", note: "第一輪為 30 分前" },
                      ]}
                    />
                    <TimeList
                      times={[
                        "依入場日浮動，先日曆",
                        "參觀約 3–4 小時（官方建議；館內不限時）；連店＋餐可以更長",
                        <>
                          <TextLink href={refs.studioMagicalWinter.href}>マジカルウィンター</TextLink>
                          會期至 2027-01-11；1/16 不在會期，為一般 Standard 參觀
                        </>,
                        "票不可退，改期手續費 1,500 日圓",
                        <>
                          <TextLink href={refs.studioTickets.href}>官方 Standard 票</TextLink>
                          已開放至 2027-03-31 入場；日曆可選不等於有位
                        </>,
                        "結束後轉下午主線往渋谷，或改下午備選",
                      ]}
                    />
                  </>
                ),
              },
                {
                title: "Studio Tour Shop／Railway Shop",
                description: "參觀結束前",
                price: "官方導覽手冊當日 2,500 日圓",
                detail: (
                  <TimeList
                    times={[
                      "持票者才能入園內商店",
                      "Studio Shop 有東京限定商品；Railway Shop 在 9¾ 月台，賣 Hogwarts Express 限定品",
                      "其他商品價格出發前再對",
                      "商店時刻跟影城開放時間",
                    ]}
                  />
                ),
              },
                ],
              },
              {
                label: "下午",
                items: [
                {
                kind: "transport",
                title: "影城結束後往渋谷",
                description: "門到門約 40–55 分（估算）",
                detail: (
                  <TimeList
                    times={[
                      "參觀約 3–4 小時；09:00 入場帶約 12:00–13:00 可出發（估算）",
                      "豊島園駅至渋谷：西武／都營轉乘後至渋谷；門到門出發前再對",
                      "亦可先回大山休息再出發晚上 SKY",
                    ]}
                  />
                ),
                link: { href: refs.mapsStudioSky.href, label: "Google 地圖：影城至 SHIBUYA SKY" },
              },
                ],
              },
              {
                label: "晚上",
                items: [
                {
                title: "SHIBUYA SKY",
                image: supportPhotos.shibuyaSky,
                description: "15:00 後時段",
                price: "WEB 大人 3,400 日圓",
                detail: (
                  <>
                    <TimeNotice
                      items={[
                        { time: "2027-01-02 00:00（日本時間）", role: "開賣", note: "1/16 票；前一日可免費取消" },
                        { time: "21:30", role: "LO", note: "同棟 12F 松栄 フード LO；不定休，準施設" },
                      ]}
                    />
                    <TimeList
                      times={[
                        <>
                          須
                          <TextLink href={refs.skyTickets.href}>日時指定券</TextLink>
                        </>,
                        "10:00–14:59 為 2,700 日圓；窗口各貴 300 日圓",
                        "WEB 完售則窗口也不能買該時段",
                        "強風或關屋頂",
                        "購買時再對官網",
                      ]}
                    />
                  </>
                ),
                link: { href: refs.mapsStudioSky.href, label: "Google 地圖：影城至 SHIBUYA SKY" },
              },
                {
                kind: "transport",
                title: "回大山",
                description: "SKY 或晚餐後；現行池袋普通末班 00:35",
                detail: (
                  <TimeList
                    times={[
                      "渋谷駅乘東京メトロ副都心線或JR山手線至池袋，轉東武東上線普通至大山（急行、快速、川越特急、準急都不停大山）",
                      "南口步行約 3 分",
                      "現行末班一例：渋谷 00:08 副都心線池袋行，池袋 00:24 到、00:35 東武普通，00:40 到大山（Yahoo!乗換案内，2027-01-16 終電指定，查閲 2026-12-05）。2027 時刻出發前再對",
                    ]}
                  />
                ),
                link: { href: refs.mapsShibuyaOyama.href, label: "Google 地圖：渋谷駅至大山駅" },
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
                id: "harry-studio-shop",
                kind: "goods",
                periods: ["早上"],
                item: "影城限定商品／官方導覽手冊",
                shop: { href: refs.mapsIkebukuroStudio.href, label: "Studio Tour Shop／Railway Shop" },
                walk: "在影城園內，持票者才能入；Railway Shop 在 9¾ 月台",
                hours: "跟影城開放時間",
                price: "官方導覽手冊當日 2,500 日圓；其他售價出發前再對",
              },
              {
                id: "harry-matsue-sushi",
                kind: "restaurant",
                periods: ["晚上"],
                item: "壽司",
                shop: { href: foodPlaces.matsueScsq.mapsHref, label: "松栄 渋谷スクランブルスクエア店" },
                address: foodPlaces.matsueScsq.address,
                walk: "同棟 12F，SHIBUYA SKY 結束後",
                hours: "17:00 起；フード LO 21:30；不定休，準施設",
                price: "售價出發前再對",
                when: "15:00 後時段看完 SKY，晚餐 17:00 起。",
                share: [{ href: refs.matsueScsq.href, label: refs.matsueScsq.title }],
              },
            ]}
          />
        }
      />
      <SourceList
        links={[
          refs.studioTickets,
          refs.studioHours,
          refs.studioLocation,
          refs.studioArrival,
          refs.kkdayHP,
          refs.klookHP,
          refs.mapsOyamaStudio,
          refs.mapsIkebukuroStudio,
          refs.skyTickets,
          refs.mapsStudioSky,
          refs.mapsShibuyaOyama,
          refs.yahooShibuyaOyamaLast,
          refs.ekitanTokyoOyamaLast,
          refs.mapsShibuyaMarunouchi,
          refs.mapsOyamaMarunouchi,
          refs.mapsNakadori,
          refs.kitteGarden,
          refs.mapsKitteGarden,
          refs.marunouchiIllumi,
          refs.studioShop,
          refs.studioFacilities,
          refs.matsueScsq,
          refs.mapsMatsueScsq,
        ]}
      />
    </DayPanel>
  );
}
