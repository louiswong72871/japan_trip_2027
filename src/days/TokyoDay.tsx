import { ConfirmableStatus, DayTopAlerts } from "../components/ConfirmableStatus";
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
import { supportPhotos } from "../data/supportPhotos";

const day = days[5];

export function TokyoDay() {
  return (
    <DayPanel day={day}>
      <DayTopAlerts ids={["tokyo-airbnb", "hayabusa"]} />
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
            mainExtras={{
              下午: <ConfirmableStatus id="teamlab" />,
            }}
            supplements={[
              {
                label: "下午",
                children: (
                  <>
                    <AlternativeActivity kind="trip" id="tokyo-afternoon-luggage-teamlab" tabLabel="先寄行李" tabDetail="東京駅、teamLab Planets" tabImage={supportPhotos.tokyoStation} title="先在東京駅寄行李，再去 teamLab">
                      <ConfirmableStatus id="teamlab" />
                      <Timeline
                        items={[
                          {
                            title: "東京駅手荷物一時預かり",
                            image: supportPhotos.tokyoStation,
                            description: "八重洲南口改札外、グランスタ地下北口改札內",
                            price: "S 500 日圓、M 1,000 日圓、L 2,000 日圓（三邊合計）",
                            detail: (
                              <>
                                <TimeNotice
                                  items={[
                                    { time: "9:30–20:00", role: "營業", note: "以上兩處每日；營業時間外不能取回" },
                                  ]}
                                />
                                <TimeList
                                  times={[
                                    "若乘 07:21 或 06:35 はやぶさ，到站早於 9:30，或須等候開窗",
                                    "可寄至最長 30 日，按件按日計",
                                    "寄好後下午由東京駅出發往 teamLab Planets，再回大山入住",
                                  ]}
                                />
                              </>
                            ),
                            link: { href: refs.mapsTokyoTeamlab.href, label: "Google 地圖：東京駅至 teamLab Planets" },
                          },
                          {
                            title: "teamLab Planets（豐洲）",
                            image: supportPhotos.teamlabPlanets,
                            description: "須官網日時指定預購",
                            detail: (
                              <>
                                <TimeList
                                  times={[
                                    <>
                                      現場窗口不賣。會期至 2027 年底；須
                                      <TextLink href={refs.teamlabTickets.href}>官網日時指定預購</TextLink>
                                    </>,
                                    "較早或較後入場帶以官網當日可購時段為準，不虛構具體窗口",
                                    "東京駅出發的門到門時間出發前再對",
                                  ]}
                                />
                              </>
                            ),
                          },
                        ]}
                      />
                    </AlternativeActivity>
                    <AlternativeActivity kind="trip" id="tokyo-afternoon-kitte-garden" tabLabel="KITTE" tabDetail="KITTEガーデン" tabImage={supportPhotos.kitteGarden} title="Planets 售罄：先到 KITTEガーデン，再接晚上丸の内">
                      <Timeline
                        items={[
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
                    <AlternativeActivity kind="trip" id="tokyo-afternoon-teamlab-17" tabLabel="改 1/17" tabDetail="teamLab Planets" tabImage={supportPhotos.teamlabPlanets} title="改在 1/17 下午去 teamLab Planets">
                      <ConfirmableStatus id="teamlab" />
                      <Timeline
                        items={[
                          {
                            kind: "transport",
                            title: "由大山駅出發",
                            description: "門到門約 55–70 分（估算）",
                            detail: (
                              <>
                                <TimeList
                                  times={[
                                    <>
                                      仍須
                                      <TextLink href={refs.teamlabTickets.href}>官網日時指定預購</TextLink>
                                      QR 票，現場窗口不賣
                                    </>,
                                    "東武東上線至池袋（約 6 分），轉有樂町線至豐洲（池袋至豐洲車上約 27 分，不含轉乘）",
                                    "豐洲 7 番出口步行約 10 分，或轉ゆりかもめ一站至新豐洲再步行約 1 分",
                                  ]}
                                />
                                {" "}
                                <TextLink href={refs.mapsOyamaTeamlab.href}>大山駅至 teamLab Planets</TextLink>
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
                label: "晚上",
                children: (
                  <>
                    <AlternativeActivity kind="trip" id="tokyo-evening-illumilia" tabLabel="ILLUMILIA" tabDetail="TOKYO ILLUMILIA" title="加看八重洲側 TOKYO ILLUMILIA">
                    <Timeline
                      items={[
                        {
                          kind: "transport",
                          title: "由丸の内或東京駅改往日本橋さくら通り",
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
                                    點至 2027-02-14
                                  </>,
                                  "由丸の内南口或東京駅八重洲側步行前往；步行分鐘出發前再對",
                                  "收費以官方為準，出發前再對",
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
                        "不買 JR EAST PASS、JR TOKYO Wide Pass、全國 Japan Rail Pass",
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
                description: "房源標示約 3 分",
                detail: (
                  <>
                    <TimeList
                      times={[
                        "板橋區整棟屋，4 人，1/15 入住、1/18 退房",
                        "出南口、左轉、沿拱廊商店街向麥當勞",
                        "麥當勞右轉入巷、直行、Come On 店前左轉、再直行",
                        "右手邊白色兩層屋（外置樓梯）",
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
                        { time: "16:30–23:30", role: "開至", note: "TOKYO ILLUMILIA（日本橋さくら通り）點至 2027-02-14；若還有時間可看八重洲側" },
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
                        { time: "8:00–22:00", role: "營業", note: "まい泉（グランスタ東京 B1 ヒレかつサンド）月～土；日・祝 8:00–21:00。1/15 金曜現行至 22:00" },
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
                shop: { href: refs.mapsMaisenGransta.href, label: "とんかつ まい泉 グランスタ東京店" },
                walk: "JR東京駅改札內 B1；入改札可用交通 IC",
                hours: "月～土 8:00–22:00，日・祝 8:00–21:00；1/15 金曜現行至 22:00",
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
